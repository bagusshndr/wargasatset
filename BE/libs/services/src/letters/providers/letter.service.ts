import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { CsvService } from '../../../../../src/shared/application/services/csv.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { AuditLogService } from '../../audit-logs/providers/audit-log.service';
import { LetterDocumentService } from './letter-document.service';

const REVIEW_ACTIONS = ['UNDER_REVIEW', 'REVISION_REQUIRED', 'APPROVED', 'REJECTED'] as const;

@Injectable()
export class LetterService {
  private readonly types: BaseCrudService;

  constructor(
    private readonly prisma: PrismaService,
    private readonly scope: AccessScopeService,
    private readonly csv: CsvService,
    private readonly audit: AuditLogService,
    private readonly documents: LetterDocumentService
  ) {
    this.types = new BaseCrudService(prisma, scope, 'letterType', { tenantScoped: true });
  }

  async listTypes(query: Record<string, unknown>, user: AuthenticatedUser) {
    return this.types.list({ ...query, isActive: query.includeInactive ? undefined : true }, user);
  }

  async createType(body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.types.create(
      {
        name: String(body.name ?? '').trim(),
        code: normalizeLetterCode(String(body.code ?? body.name ?? 'SURAT')),
        description: body.description ? String(body.description) : null,
        isActive: body.isActive !== false
      },
      user
    );
  }

  async updateType(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.types.update(
      id,
      {
        name: String(body.name ?? '').trim(),
        code: normalizeLetterCode(String(body.code ?? body.name ?? 'SURAT')),
        description: body.description ? String(body.description) : null,
        isActive: body.isActive !== false
      },
      user
    );
  }

  async previewRequest(body: Record<string, unknown>, user: AuthenticatedUser) {
    const citizen = await this.requireActiveCitizen(user);
    const letterType = await this.requireLetterType(String(body.letterTypeId ?? ''), citizen.tenantId);
    const purpose = requireText(body.purpose, 'Alasan atau keperluan wajib diisi');
    return {
      templateVersion: 1,
      letterType: letterType.name,
      purpose,
      citizen: {
        fullName: citizen.fullName,
        nik: citizen.nik,
        familyCardNumber: citizen.familyCardNumber,
        birthPlace: citizen.birthPlace,
        birthDate: citizen.birthDate,
        address: citizen.address,
        rtNumber: citizen.rt.number,
        rwNumber: citizen.rw.number,
        villageName: citizen.village.name
      },
      statement: `${letterType.name} ini dibuat untuk keperluan ${purpose}.`
    };
  }

  async createRequest(body: Record<string, unknown>, user: AuthenticatedUser) {
    const citizen = await this.requireActiveCitizen(user);
    const letterType = await this.requireLetterType(String(body.letterTypeId ?? ''), citizen.tenantId);
    const purpose = requireText(body.purpose, 'Alasan atau keperluan wajib diisi');
    const requestNumber = `WSS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${randomUUID().slice(0, 8).toUpperCase()}`;

    const request = await this.prisma.$transaction(async (tx) => {
      const created = await tx.letterRequest.create({
        data: {
          tenantId: citizen.tenantId,
          citizenId: citizen.id,
          letterTypeId: letterType.id,
          requestNumber,
          purpose,
          status: 'SUBMITTED',
          submittedByUserId: user.sub,
          rtId: citizen.rtId,
          rwId: citizen.rwId,
          villageId: citizen.villageId
        },
        include: { citizen: true, letterType: true }
      });
      await tx.letterRequestHistory.create({
        data: {
          letterRequestId: created.id,
          status: 'SUBMITTED',
          notes: 'Permohonan dikirim oleh warga',
          actorUserId: user.sub
        }
      });
      return created;
    });

    await this.notifyRtAdmins(request.tenantId, citizen.rtId, {
      title: 'Permohonan surat baru',
      message: `${citizen.fullName} mengajukan ${letterType.name}.`,
      type: 'LETTER_SUBMITTED',
      link: `/letters/requests/${request.id}`
    });
    await this.audit.record({ action: 'CREATE', module: 'letters', entityId: request.id, newValue: request }, user);
    return this.toListItem(request);
  }

  async listRequests(query: Record<string, unknown>, user: AuthenticatedUser) {
    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(query.limit ?? 20), 1), 100);
    const where = this.requestWhere(user);
    if (query.status) {
      where.status = String(query.status);
    }
    if (query.letterTypeId) {
      where.letterTypeId = String(query.letterTypeId);
    }

    const [items, total] = await this.prisma.$transaction([
      this.prisma.letterRequest.findMany({
        where,
        include: { citizen: true, letterType: true, signerProfile: true, finalFile: true },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      this.prisma.letterRequest.count({ where })
    ]);
    return {
      items: items.map((item) => this.toListItem(item)),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) }
    };
  }

  async findRequest(id: string, user: AuthenticatedUser) {
    const request = await this.prisma.letterRequest.findFirst({
      where: { id, ...this.requestWhere(user) },
      include: {
        citizen: true,
        letterType: true,
        signerProfile: true,
        finalFile: true,
        histories: { orderBy: { createdAt: 'asc' } }
      }
    });
    if (!request) {
      throw new NotFoundException('Letter request not found');
    }
    return this.toListItem(request);
  }

  async updateRequest(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    if (user.activeAccess?.roleCode !== 'CITIZEN') {
      throw new ForbiddenException('Only citizens can revise their letter request');
    }
    const request = await this.findOwnedRequest(id, user);
    if (!['SUBMITTED', 'REVISION_REQUIRED'].includes(request.status)) {
      throw new BadRequestException('This letter request can no longer be edited');
    }
    const letterType = await this.requireLetterType(String(body.letterTypeId ?? request.letterTypeId), request.tenantId);
    const purpose = requireText(body.purpose ?? request.purpose, 'Alasan atau keperluan wajib diisi');
    const updated = await this.prisma.$transaction(async (tx) => {
      const result = await tx.letterRequest.update({
        where: { id },
        data: {
          letterTypeId: letterType.id,
          purpose,
          status: 'SUBMITTED',
          revisionNotes: null,
          notes: null
        },
        include: { citizen: true, letterType: true, signerProfile: true, finalFile: true }
      });
      await tx.letterRequestHistory.create({
        data: {
          letterRequestId: id,
          status: 'SUBMITTED',
          notes: request.status === 'REVISION_REQUIRED' ? 'Revisi dikirim kembali oleh warga' : 'Permohonan diperbarui oleh warga',
          actorUserId: user.sub
        }
      });
      return result;
    });
    await this.notifyRtAdmins(request.tenantId, request.rtId, {
      title: request.status === 'REVISION_REQUIRED' ? 'Revisi permohonan surat' : 'Permohonan surat diperbarui',
      message: `${request.citizen.fullName} memperbarui ${letterType.name}.`,
      type: 'LETTER_UPDATED',
      link: `/letters/requests/${id}`
    });
    await this.audit.record({ action: 'UPDATE', module: 'letters', entityId: id, oldValue: request, newValue: updated }, user);
    return this.toListItem(updated);
  }

  async reviewRequest(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    this.requireRtAdmin(user);
    const action = String(body.status ?? '') as (typeof REVIEW_ACTIONS)[number];
    if (!REVIEW_ACTIONS.includes(action)) {
      throw new BadRequestException('Invalid RT review action');
    }
    const request = await this.findRtRequest(id, user);
    this.assertReviewTransition(request.status, action);
    const notes = body.notes ? String(body.notes).trim() : '';
    if (['REVISION_REQUIRED', 'REJECTED'].includes(action) && !notes) {
      throw new BadRequestException('Catatan wajib diisi untuk revisi atau penolakan');
    }
    const now = new Date();
    const updated = await this.prisma.$transaction(async (tx) => {
      const result = await tx.letterRequest.update({
        where: { id },
        data: {
          status: action,
          reviewedByUserId: user.sub,
          approvedByUserId: action === 'APPROVED' ? user.sub : request.approvedByUserId,
          approvedAt: action === 'APPROVED' ? now : request.approvedAt,
          revisionNotes: action === 'REVISION_REQUIRED' ? notes : null,
          rejectionReason: action === 'REJECTED' ? notes : null,
          notes: notes || null
        },
        include: { citizen: true, letterType: true, signerProfile: true, finalFile: true }
      });
      await tx.letterRequestHistory.create({
        data: { letterRequestId: id, status: action, notes: notes || statusLabel(action), actorUserId: user.sub }
      });
      return result;
    });
    await this.notifyCitizen(request.submittedByUserId, request.tenantId, {
      title: notificationTitle(action),
      message: notes || `${request.letterType.name}: ${statusLabel(action)}.`,
      type: `LETTER_${action}`,
      link: `/letters/requests/${id}`
    });
    await this.audit.record({ action, module: 'letters', entityId: id, oldValue: request, newValue: updated }, user);
    return this.toListItem(updated);
  }

  async signRequest(id: string, user: AuthenticatedUser) {
    this.requireRtAdmin(user);
    const completed = await this.documents.generateFinalDocument(id, user);
    await this.notifyCitizen(completed.submittedByUserId, completed.tenantId, {
      title: 'Surat selesai',
      message: `${completed.letterType.name} sudah ditandatangani dan dapat diunduh.`,
      type: 'LETTER_COMPLETED',
      link: `/letters/requests/${id}`
    });
    await this.audit.record(
      {
        action: 'SIGN',
        module: 'letters',
        entityId: id,
        newValue: { officialLetterNumber: completed.officialLetterNumber, documentHash: completed.documentHash }
      },
      user
    );
    return this.toListItem(completed);
  }

  async revokeRequest(id: string, reason: string, user: AuthenticatedUser) {
    this.requireRtAdmin(user);
    const request = await this.findRtRequest(id, user);
    if (request.status !== 'COMPLETED') {
      throw new BadRequestException('Only completed letters can be revoked');
    }
    const revocationReason = requireText(reason, 'Alasan pencabutan wajib diisi');
    const updated = await this.prisma.$transaction(async (tx) => {
      const result = await tx.letterRequest.update({
        where: { id },
        data: { status: 'REVOKED', revocationReason, revokedAt: new Date() },
        include: { citizen: true, letterType: true, signerProfile: true, finalFile: true }
      });
      await tx.letterRequestHistory.create({
        data: { letterRequestId: id, status: 'REVOKED', notes: revocationReason, actorUserId: user.sub }
      });
      return result;
    });
    await this.notifyCitizen(request.submittedByUserId, request.tenantId, {
      title: 'Surat dicabut',
      message: revocationReason,
      type: 'LETTER_REVOKED',
      link: `/letters/requests/${id}`
    });
    await this.audit.record({ action: 'REVOKE', module: 'letters', entityId: id, oldValue: request, newValue: updated }, user);
    return this.toListItem(updated);
  }

  async getSignerProfile(user: AuthenticatedUser) {
    this.requireRtAdmin(user);
    const tenantId = user.activeAccess!.tenantId as string;
    const rtId = user.activeAccess!.rtId as string;
    return this.prisma.letterSignerProfile.findFirst({
      where: { tenantId, rtId }
    });
  }

  async upsertSignerProfile(body: Record<string, unknown>, user: AuthenticatedUser) {
    this.requireRtAdmin(user);
    const tenantId = user.activeAccess?.tenantId as string;
    const rtId = user.activeAccess?.rtId as string;
    const currentUser = await this.prisma.user.findUniqueOrThrow({ where: { id: user.sub } });
    const data = {
      userId: user.sub,
      fullName: String(body.fullName ?? currentUser.fullName).trim(),
      position: String(body.position ?? 'Ketua RT').trim(),
      isActive: body.isActive !== false
    };
    const existing = await this.prisma.letterSignerProfile.findUnique({ where: { tenantId_rtId: { tenantId, rtId } } });
    const profile = existing
      ? await this.prisma.letterSignerProfile.update({ where: { id: existing.id }, data })
      : await this.prisma.letterSignerProfile.create({
          data: { tenantId, rtId, verificationToken: randomUUID().replace(/-/g, ''), ...data }
        });
    await this.audit.record({ action: existing ? 'UPDATE_SIGNER' : 'CREATE_SIGNER', module: 'letters', entityId: profile.id, newValue: profile }, user);
    return profile;
  }

  async verifyLetter(token: string) {
    const request = await this.prisma.letterRequest.findUnique({
      where: { verificationToken: token },
      include: { citizen: true, letterType: true, rt: true, rw: true, village: true, signerProfile: true }
    });
    if (!request || !['COMPLETED', 'REVOKED'].includes(request.status)) {
      throw new NotFoundException('Letter verification not found');
    }
    return {
      valid: request.status === 'COMPLETED',
      status: request.status,
      officialLetterNumber: request.officialLetterNumber,
      letterType: request.letterType.name,
      issueDate: request.completedAt,
      issuingArea: `RT ${request.rt.number} / RW ${request.rw.number}, Kelurahan ${request.village.name}`,
      citizenName: maskName(request.citizen.fullName),
      signerName: request.signerProfile?.fullName,
      signerPosition: request.signerProfile?.position,
      templateVersion: request.templateVersion,
      documentHash: request.documentHash,
      revocationReason: request.revocationReason
    };
  }

  async verifySignature(token: string) {
    const signer = await this.prisma.letterSignerProfile.findUnique({
      where: { verificationToken: token },
      include: { rt: { include: { rw: true } }, user: true }
    });
    if (!signer) {
      throw new NotFoundException('Signature verification not found');
    }
    return {
      valid: signer.isActive,
      status: signer.isActive ? 'VALID' : 'INACTIVE',
      signerName: signer.fullName,
      position: signer.position,
      area: `RT ${signer.rt.number} / RW ${signer.rt.rw.number}`,
      profileId: signer.id,
      updatedAt: signer.updatedAt
    };
  }

  async resolveDownload(token: string) {
    const request = await this.prisma.letterRequest.findUnique({
      where: { downloadToken: token },
      include: { finalFile: true }
    });
    if (!request || request.status !== 'COMPLETED' || !request.finalFile) {
      throw new NotFoundException('Letter download is unavailable');
    }
    return request.finalFile;
  }

  async exportCsv(query: Record<string, unknown>, user: AuthenticatedUser) {
    const result = await this.listRequests({ ...query, limit: 1000 }, user);
    const rows = result.items.map(({ downloadToken: _downloadToken, verificationToken: _verificationToken, ...item }) => item);
    return this.csv.stringify(rows as never);
  }

  private requestWhere(user: AuthenticatedUser): Record<string, any> {
    const access = user.activeAccess;
    if (access?.roleCode === 'CITIZEN') {
      if (!access.citizenId) {
        return { id: '__no-citizen-access__' };
      }
      return { tenantId: access.tenantId, citizenId: access.citizenId };
    }
    return this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['villageId', 'rwId', 'rtId'] });
  }

  private async findOwnedRequest(id: string, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    const citizenId = user.activeAccess?.citizenId;
    if (!tenantId || !citizenId) {
      throw new ForbiddenException('Active citizen access is required');
    }
    const request = await this.prisma.letterRequest.findFirst({
      where: { id, tenantId, citizenId },
      include: { citizen: true, letterType: true }
    });
    if (!request) {
      throw new NotFoundException('Letter request not found');
    }
    return request;
  }

  private async findRtRequest(id: string, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    const rtId = user.activeAccess?.rtId;
    if (!tenantId || !rtId) {
      throw new ForbiddenException('Active RT admin access is required');
    }
    const request = await this.prisma.letterRequest.findFirst({
      where: { id, tenantId, rtId },
      include: { citizen: true, letterType: true }
    });
    if (!request) {
      throw new NotFoundException('Letter request not found');
    }
    return request;
  }

  private async requireActiveCitizen(user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    const citizenId = user.activeAccess?.citizenId;
    if (user.activeAccess?.roleCode !== 'CITIZEN' || !tenantId || !citizenId) {
      throw new ForbiddenException('Active citizen access is required');
    }
    const citizen = await this.prisma.citizen.findFirst({
      where: { id: citizenId, tenantId, status: 'ACTIVE' },
      include: { rt: true, rw: true, village: true }
    });
    if (!citizen) {
      throw new BadRequestException('Verified citizen data is required before requesting a letter');
    }
    return citizen;
  }

  private async requireLetterType(id: string, tenantId: string) {
    const letterType = await this.prisma.letterType.findFirst({
      where: { id, isActive: true, OR: [{ tenantId }, { tenantId: null }] }
    });
    if (!letterType) {
      throw new BadRequestException('Active letter type not found');
    }
    return letterType;
  }

  private requireRtAdmin(user: AuthenticatedUser) {
    if (user.activeAccess?.roleCode !== 'RT_ADMIN' || !user.activeAccess.tenantId || !user.activeAccess.rtId) {
      throw new ForbiddenException('Active RT admin access is required');
    }
  }

  private assertReviewTransition(current: string, next: string) {
    const allowed: Record<string, string[]> = {
      SUBMITTED: ['UNDER_REVIEW', 'REVISION_REQUIRED', 'APPROVED', 'REJECTED'],
      UNDER_REVIEW: ['REVISION_REQUIRED', 'APPROVED', 'REJECTED']
    };
    if (!allowed[current]?.includes(next)) {
      throw new BadRequestException(`Cannot change letter status from ${current} to ${next}`);
    }
  }

  private async notifyRtAdmins(tenantId: string, rtId: string, input: NotificationInput) {
    const accesses = await this.prisma.userAccess.findMany({
      where: { tenantId, rtId, role: { code: 'RT_ADMIN' } },
      select: { userId: true }
    });
    const userIds = [...new Set(accesses.map((item) => item.userId))];
    if (!userIds.length) return;
    await this.prisma.notification.createMany({
      data: userIds.map((userId) => ({ tenantId, userId, ...input }))
    });
  }

  private async notifyCitizen(userId: string, tenantId: string, input: NotificationInput) {
    await this.prisma.notification.create({ data: { tenantId, userId, ...input } });
  }

  private toListItem(item: any) {
    const {
      citizen,
      letterType,
      signerProfile,
      finalFile: _finalFile,
      downloadToken,
      verificationToken,
      ...safeItem
    } = item;
    return {
      ...safeItem,
      citizenName: citizen?.fullName,
      familyCardNumber: citizen?.familyCardNumber,
      nik: citizen?.nik,
      citizenAddress: citizen?.address,
      birthPlace: citizen?.birthPlace,
      birthDate: citizen?.birthDate,
      letterTypeName: letterType?.name,
      signerName: signerProfile?.fullName,
      downloadUrl: downloadToken ? `/api/letters/public/download/${downloadToken}` : null,
      verificationPath: verificationToken ? `/verify/letters/${verificationToken}` : null
    };
  }
}

interface NotificationInput {
  title: string;
  message: string;
  type: string;
  link?: string;
}

function requireText(value: unknown, message: string) {
  const text = String(value ?? '').trim();
  if (!text) {
    throw new BadRequestException(message);
  }
  return text;
}

function normalizeLetterCode(value: string) {
  const normalized = value
    .toUpperCase()
    .replace(/^SURAT\s+/i, '')
    .replace(/KETERANGAN/g, 'KET')
    .replace(/PENGANTAR/g, 'PENG')
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return normalized.slice(0, 20) || 'SURAT';
}

function maskName(value: string) {
  return value
    .split(/\s+/)
    .map((part) => (part.length <= 2 ? `${part[0] ?? ''}*` : `${part.slice(0, 2)}${'*'.repeat(Math.min(part.length - 2, 4))}`))
    .join(' ');
}

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    UNDER_REVIEW: 'Sedang diperiksa RT',
    REVISION_REQUIRED: 'Perlu diperbaiki oleh warga',
    APPROVED: 'Disetujui RT dan menunggu tanda tangan',
    REJECTED: 'Ditolak RT'
  };
  return labels[status] ?? status;
}

function notificationTitle(status: string) {
  const labels: Record<string, string> = {
    UNDER_REVIEW: 'Permohonan sedang diperiksa',
    REVISION_REQUIRED: 'Permohonan perlu revisi',
    APPROVED: 'Permohonan disetujui',
    REJECTED: 'Permohonan ditolak'
  };
  return labels[status] ?? 'Pembaruan permohonan surat';
}
