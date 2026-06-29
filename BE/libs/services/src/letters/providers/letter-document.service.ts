import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash, randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import { join } from 'path';
import PDFDocument = require('pdfkit');
import QRCode = require('qrcode');
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class LetterDocumentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService
  ) {}

  async generateFinalDocument(letterRequestId: string, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    const rtId = user.activeAccess?.rtId;
    if (!tenantId || !rtId) {
      throw new BadRequestException('Active RT access is required');
    }
    const request = await this.prisma.letterRequest.findFirst({
      where: {
        id: letterRequestId,
        tenantId,
        rtId
      },
      include: {
        citizen: true,
        letterType: true,
        rt: true,
        rw: true,
        village: true
      }
    });
    if (!request) {
      throw new NotFoundException('Letter request not found');
    }
    if (request.status !== 'APPROVED') {
      throw new BadRequestException('Only approved letters can be signed');
    }

    const signer = await this.prisma.letterSignerProfile.findFirst({
      where: {
        tenantId: request.tenantId,
        rtId: request.rtId,
        userId: user.sub,
        isActive: true
      }
    });
    if (!signer) {
      throw new BadRequestException('Active RT signer profile is required');
    }

    const now = new Date();
    const officialLetterNumber = await this.createOfficialLetterNumber(request.tenantId, request.rtId, request.letterType.code, request.rt.number, request.rw.number, now);
    const verificationToken = randomUUID().replace(/-/g, '');
    const downloadToken = randomUUID().replace(/-/g, '');
    const publicAppUrl = String(this.config.get('PUBLIC_APP_URL') ?? 'http://localhost:5173').replace(/\/$/, '');
    const signatureUrl = `${publicAppUrl}/verify/signatures/${signer.verificationToken}`;

    const pdfBuffer = await this.renderPdf({
      letterType: request.letterType.name,
      officialLetterNumber,
      citizenName: request.citizen.fullName,
      nik: request.citizen.nik,
      familyCardNumber: request.citizen.familyCardNumber,
      birthPlace: request.citizen.birthPlace,
      birthDate: request.citizen.birthDate,
      address: request.citizen.address,
      purpose: request.purpose,
      rtNumber: request.rt.number,
      rwNumber: request.rw.number,
      villageName: request.village.name,
      signerName: signer.fullName,
      signerPosition: signer.position,
      issueDate: now,
      signatureUrl
    });

    const documentHash = createHash('sha256').update(pdfBuffer).digest('hex');
    const uploadDir = this.config.get('UPLOAD_DIR') ?? './uploads';
    await fs.mkdir(uploadDir, { recursive: true });
    const fileName = `letter-${randomUUID()}.pdf`;
    const path = join(uploadDir, fileName);
    await fs.writeFile(path, pdfBuffer);

    const fileAsset = await this.prisma.fileAsset.create({
      data: {
        tenantId: request.tenantId,
        originalName: `${sanitizeFileName(request.letterType.name)}-${officialLetterNumber.replace(/\//g, '-')}.pdf`,
        fileName,
        mimeType: 'application/pdf',
        size: pdfBuffer.length,
        path,
        url: `/api/letters/public/download/${downloadToken}`,
        module: 'letters',
        uploadedByUserId: user.sub
      }
    });

    return this.prisma.$transaction(async (tx) => {
      await tx.letterRequestHistory.create({
        data: {
          letterRequestId: request.id,
          status: 'SIGNED',
          notes: `Ditandatangani secara digital oleh ${signer.fullName}`,
          actorUserId: user.sub
        }
      });
      await tx.letterRequestHistory.create({
        data: {
          letterRequestId: request.id,
          status: 'COMPLETED',
          notes: 'Dokumen PDF final tersedia',
          actorUserId: user.sub
        }
      });
      return tx.letterRequest.update({
        where: { id: request.id },
        data: {
          status: 'COMPLETED',
          signerProfileId: signer.id,
          signedByUserId: user.sub,
          officialLetterNumber,
          verificationToken,
          downloadToken,
          documentHash,
          finalFileAssetId: fileAsset.id,
          signedAt: now,
          completedAt: now
        },
        include: {
          citizen: true,
          letterType: true,
          signerProfile: true,
          finalFile: true
        }
      });
    });
  }

  private async createOfficialLetterNumber(tenantId: string, rtId: string, typeCode: string | null, rtNumber: string, rwNumber: string, date: Date) {
    const yearStart = new Date(date.getFullYear(), 0, 1);
    const yearEnd = new Date(date.getFullYear() + 1, 0, 1);
    const count = await this.prisma.letterRequest.count({
      where: {
        tenantId,
        rtId,
        officialLetterNumber: { not: null },
        completedAt: { gte: yearStart, lt: yearEnd }
      }
    });
    const sequence = String(count + 1).padStart(3, '0');
    const code = typeCode || 'SURAT';
    return `${sequence}/${code}/RT-${rtNumber}/RW-${rwNumber}/${toRoman(date.getMonth() + 1)}/${date.getFullYear()}`;
  }

  private async renderPdf(input: {
    letterType: string;
    officialLetterNumber: string;
    citizenName: string;
    nik: string;
    familyCardNumber: string;
    birthPlace: string | null;
    birthDate: Date | null;
    address: string;
    purpose: string;
    rtNumber: string;
    rwNumber: string;
    villageName: string;
    signerName: string;
    signerPosition: string;
    issueDate: Date;
    signatureUrl: string;
  }) {
    const signatureQr = await QRCode.toBuffer(input.signatureUrl, { width: 220, margin: 1, errorCorrectionLevel: 'M' });

    return new Promise<Buffer>((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4', margins: { top: 42, left: 58, right: 58, bottom: 42 } });
      const chunks: Buffer[] = [];
      doc.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      doc.font('Helvetica-Bold').fontSize(15).text(`RUKUN TETANGGA ${input.rtNumber} / RUKUN WARGA ${input.rwNumber}`, { align: 'center' });
      doc.fontSize(12).text(`KELURAHAN ${input.villageName.toUpperCase()}`, { align: 'center' });
      doc.moveDown(0.4);
      doc.moveTo(58, doc.y).lineTo(537, doc.y).lineWidth(1.5).stroke();
      doc.moveDown(1.2);

      doc.font('Helvetica-Bold').fontSize(14).text(input.letterType.toUpperCase(), { align: 'center', underline: true });
      doc.font('Helvetica').fontSize(10).text(`Nomor: ${input.officialLetterNumber}`, { align: 'center' });
      doc.moveDown(1.4);

      doc.fontSize(11).text('Yang bertanda tangan di bawah ini:');
      doc.moveDown(0.5);
      drawIdentity(doc, [
        ['Nama', input.signerName],
        ['Jabatan', input.signerPosition],
        ['Wilayah', `RT ${input.rtNumber} / RW ${input.rwNumber}, Kelurahan ${input.villageName}`]
      ]);
      doc.moveDown(0.8);
      doc.text('Dengan ini menerangkan bahwa:');
      doc.moveDown(0.5);
      drawIdentity(doc, [
        ['Nama', input.citizenName],
        ['NIK', input.nik],
        ['Nomor Kartu Keluarga', input.familyCardNumber],
        ['Tempat/Tanggal Lahir', `${input.birthPlace ?? '-'}, ${formatIndonesianDate(input.birthDate)}`],
        ['Alamat', input.address]
      ]);
      doc.moveDown(0.9);
      doc.text(
        `Berdasarkan data administrasi warga yang tercatat pada wilayah kami, nama tersebut di atas benar merupakan warga RT ${input.rtNumber} / RW ${input.rwNumber}, Kelurahan ${input.villageName}.`,
        { align: 'justify', lineGap: 2 }
      );
      doc.moveDown(0.7);
      doc.text(`${input.letterType} ini dibuat untuk keperluan:`, { align: 'justify' });
      doc.moveDown(0.5);
      doc.font('Helvetica-Bold').text(input.purpose, { align: 'center' });
      doc.moveDown(0.8);
      doc.font('Helvetica').text('Demikian surat ini dibuat dengan sebenarnya agar dapat dipergunakan sebagaimana mestinya.', {
        align: 'justify',
        lineGap: 2
      });

      const qrY = Math.max(doc.y + 24, 610);
      doc.fontSize(10).text(`${input.villageName}, ${formatIndonesianDate(input.issueDate)}`, 330, qrY - 25, { width: 205, align: 'center' });
      doc.image(signatureQr, 390, qrY, { width: 86 });
      doc.font('Helvetica-Bold').fontSize(8).text('QR Tanda Tangan RT', 380, qrY + 90, { width: 105, align: 'center' });
      doc.font('Helvetica').fontSize(9).text(input.signerName, 380, qrY + 106, { width: 105, align: 'center' });

      doc.end();
    });
  }
}

function drawIdentity(doc: PDFKit.PDFDocument, rows: Array<[string, string]>) {
  for (const [label, value] of rows) {
    const y = doc.y;
    doc.text(label, 72, y, { width: 128 });
    doc.text(':', 200, y, { width: 10 });
    doc.text(value || '-', 215, y, { width: 310 });
  }
}

function formatIndonesianDate(value: Date | null) {
  if (!value) return '-';
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(value);
}

function toRoman(month: number) {
  return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][month - 1];
}

function sanitizeFileName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
