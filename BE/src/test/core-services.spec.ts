import * as bcrypt from 'bcryptjs';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthService } from '../../libs/services/src/auth/providers/auth.service';
import { TenantService } from '../../libs/services/src/tenants/providers/tenant.service';
import { RegionService } from '../../libs/services/src/regions/providers/region.service';
import { CitizenService } from '../../libs/services/src/citizens/providers/citizen.service';
import { CitizenImportValidationService } from '../../libs/services/src/citizens/providers/citizen-import-validation.service';
import { DueBillGenerationService } from '../../libs/services/src/dues/providers/due-bill-generation.service';
import { DuePaymentService } from '../../libs/services/src/dues/providers/due-payment.service';
import { CashTransactionService } from '../../libs/services/src/cash-flow/providers/cash-transaction.service';
import { ReportStatusService } from '../../libs/services/src/reports/providers/report-status.service';
import { OrganizationService } from '../../libs/services/src/organization/providers/organization.service';
import { FileValidationService } from '../../libs/services/src/files/providers/file-validation.service';
import { LetterService } from '../../libs/services/src/letters/providers/letter.service';
import { RolesGuard } from '../shared/presentation/guards/roles.guard';
import { AreaAccessGuard } from '../shared/presentation/guards/area-access.guard';
import { AccessScopeService } from '../shared/application/services/access-scope.service';
import { CsvService } from '../shared/application/services/csv.service';

const user = {
  sub: 'user-1',
  activeAccess: {
    roleCode: 'RT_ADMIN',
    tenantId: 'tenant-1',
    villageId: 'village-1',
    rwId: 'rw-1',
    rtId: 'rt-1'
  }
};

describe('Core backend services', () => {
  it('logs in a user and returns JWT plus access list', async () => {
    const passwordHash = await bcrypt.hash('password123', 4);
    const prisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'user-1',
          tenantId: 'tenant-1',
          fullName: 'RT Admin',
          email: 'rtadmin@wargasatset.test',
          phoneNumber: null,
          status: 'ACTIVE',
          passwordHash,
          accesses: [
            {
              id: 'access-1',
              tenantId: 'tenant-1',
              role: { code: 'RT_ADMIN', name: 'Admin RT' },
              provinceId: null,
              cityId: null,
              districtId: null,
              villageId: 'village-1',
              rwId: 'rw-1',
              rtId: 'rt-1',
              citizenId: null,
              isDefault: true
            }
          ]
        })
      }
    };
    const service = new AuthService(prisma as never, { sign: jest.fn().mockReturnValue('token') } as never, { get: jest.fn() } as never);
    const result = await service.login({ email: 'rtadmin@wargasatset.test', password: 'password123' });
    expect(result.data.token).toBe('token');
    expect(result.data.accesses[0].roleCode).toBe('RT_ADMIN');
  });

  it('blocks tenant activation when active license placeholder is missing', async () => {
    const prisma = {
      tenant: {
        findFirst: jest.fn().mockResolvedValue({ id: 'tenant-1' })
      }
    };
    const licenses = { canActivateTenant: jest.fn().mockResolvedValue(false) };
    const service = new TenantService(prisma as never, new AccessScopeService(), licenses as never);
    await expect(service.updateStatus('tenant-1', 'ACTIVE', { sub: 'super', activeAccess: { roleCode: 'SUPER_ADMIN' } } as never)).rejects.toThrow(
      BadRequestException
    );
  });

  it('lists cascading region data', async () => {
    const prisma = {
      city: { findMany: jest.fn().mockResolvedValue([{ id: 'city-1', provinceId: 'province-1' }]) }
    };
    const service = new RegionService(prisma as never);
    await expect(service.list('cities', { provinceId: 'province-1' })).resolves.toHaveLength(1);
    expect(prisma.city.findMany).toHaveBeenCalledWith({ where: { provinceId: 'province-1' }, orderBy: { id: 'asc' } });
  });

  it('rejects duplicate citizen NIK on create', async () => {
    const prisma = {
      citizen: {
        findFirst: jest.fn().mockResolvedValue({ id: 'citizen-1' })
      }
    };
    const service = new CitizenService(prisma as never, new AccessScopeService(), new CsvService(), {} as never);
    await expect(service.create({ nik: '3271' }, user as never)).rejects.toThrow(BadRequestException);
  });

  it('validates citizen import required columns', async () => {
    const service = new CitizenImportValidationService({ citizen: { findMany: jest.fn().mockResolvedValue([]) } } as never);
    await expect(service.validate([{ nik: '3271' }], 'tenant-1')).rejects.toThrow(BadRequestException);
  });

  it('generates due bills and skips duplicates', async () => {
    const prisma = {
      dueType: { findMany: jest.fn().mockResolvedValue([{ id: 'due-1', defaultAmount: 50000 }]) },
      household: { findMany: jest.fn().mockResolvedValue([{ id: 'household-1' }]) },
      dueBill: {
        findFirst: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({ id: 'bill-1' })
      }
    };
    const service = new DueBillGenerationService(prisma as never);
    const result = await service.generateMonthlyBills({ month: 5, year: 2026 }, user as never);
    expect(result.created).toBe(1);
  });

  it('records a due payment and marks bill paid', async () => {
    const prisma = {
      dueBill: {
        findFirst: jest.fn().mockResolvedValue({ id: 'bill-1', tenantId: 'tenant-1', amount: 100000, payments: [] }),
        update: jest.fn().mockResolvedValue({ id: 'bill-1', status: 'PAID' })
      },
      duePayment: { create: jest.fn().mockResolvedValue({ id: 'payment-1' }) }
    };
    const service = new DuePaymentService(prisma as never);
    await service.recordPayment({ dueBillId: 'bill-1', amountPaid: 100000 }, user as never);
    expect(prisma.dueBill.update).toHaveBeenCalledWith({ where: { id: 'bill-1' }, data: { status: 'PAID' } });
  });

  it('creates a cash transaction scoped to active RT', async () => {
    const prisma = { cashTransaction: { create: jest.fn().mockResolvedValue({ id: 'cash-1' }) } };
    const service = new CashTransactionService(prisma as never);
    await service.create({ categoryId: 'cat-1', amount: 10000, description: 'Kas', transactionType: 'INCOME' }, user as never);
    expect(prisma.cashTransaction.create.mock.calls[0][0].data.rtId).toBe('rt-1');
  });

  it('updates report status with handler and resolution notes', async () => {
    const prisma = {
      report: {
        findFirst: jest.fn().mockResolvedValue({ id: 'report-1', resolutionNotes: null }),
        update: jest.fn().mockResolvedValue({ id: 'report-1', status: 'RESOLVED' })
      }
    };
    const service = new ReportStatusService(prisma as never);
    await service.updateStatus('report-1', { status: 'RESOLVED', resolutionNotes: 'Selesai' }, user as never);
    expect(prisma.report.update.mock.calls[0][0].data.handledByUserId).toBe('user-1');
  });

  it('creates organization members through the member service', async () => {
    const prisma = {
      organizationMember: {
        create: jest.fn().mockResolvedValue({ id: 'member-1' })
      }
    };
    const service = new OrganizationService(prisma as never, new AccessScopeService());
    await service.create('members', { fullName: 'Pak RT' }, user as never);
    expect(prisma.organizationMember.create).toHaveBeenCalled();
  });

  it('validates file upload mime type and size', () => {
    const service = new FileValidationService();
    expect(() =>
      service.validate({
        mimetype: 'application/x-msdownload',
        size: 10,
        originalname: 'bad.exe'
      } as Express.Multer.File)
    ).toThrow(BadRequestException);
  });

  it('enforces role guard decisions', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValueOnce(false).mockReturnValueOnce(['RT_ADMIN']) } as unknown as Reflector;
    const guard = new RolesGuard(reflector);
    const context = {
      getHandler: jest.fn(),
      getClass: jest.fn(),
      switchToHttp: () => ({ getRequest: () => ({ user }) })
    };
    expect(guard.canActivate(context as never)).toBe(true);
  });

  it('blocks mismatched area access', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue(false) } as unknown as Reflector;
    const guard = new AreaAccessGuard(reflector);
    const context = {
      getHandler: jest.fn(),
      getClass: jest.fn(),
      switchToHttp: () => ({ getRequest: () => ({ user, query: { rtId: 'rt-other' }, body: {} }) })
    };
    expect(() => guard.canActivate(context as never)).toThrow(ForbiddenException);
  });

  it('creates a letter request from the authenticated citizen data', async () => {
    const citizenUser = {
      sub: 'citizen-user-1',
      activeAccess: {
        roleCode: 'CITIZEN',
        tenantId: 'tenant-1',
        villageId: 'village-1',
        rwId: 'rw-1',
        rtId: 'rt-1',
        citizenId: 'citizen-1'
      }
    };
    const created = {
      id: 'letter-1',
      tenantId: 'tenant-1',
      citizenId: 'citizen-1',
      letterTypeId: 'type-1',
      requestNumber: 'WSS-1',
      purpose: 'Pengajuan pinjaman',
      status: 'SUBMITTED',
      submittedByUserId: 'citizen-user-1',
      rtId: 'rt-1',
      rwId: 'rw-1',
      villageId: 'village-1',
      citizen: { id: 'citizen-1', fullName: 'Budi Santoso', nik: '3271', familyCardNumber: '3272', address: 'Bogor' },
      letterType: { id: 'type-1', name: 'Surat Keterangan Domisili' }
    };
    const tx = {
      letterRequest: { create: jest.fn().mockResolvedValue(created) },
      letterRequestHistory: { create: jest.fn().mockResolvedValue({ id: 'history-1' }) }
    };
    const prisma = {
      citizen: {
        findFirst: jest.fn().mockResolvedValue({
          id: 'citizen-1',
          tenantId: 'tenant-1',
          status: 'ACTIVE',
          fullName: 'Budi Santoso',
          nik: '3271',
          familyCardNumber: '3272',
          address: 'Bogor',
          rtId: 'rt-1',
          rwId: 'rw-1',
          villageId: 'village-1',
          rt: { number: '03' },
          rw: { number: '05' },
          village: { name: 'Kedung Badak' }
        })
      },
      letterType: {
        findFirst: jest.fn().mockResolvedValue({ id: 'type-1', tenantId: 'tenant-1', name: 'Surat Keterangan Domisili', isActive: true })
      },
      userAccess: { findMany: jest.fn().mockResolvedValue([{ userId: 'rt-user-1' }]) },
      notification: { createMany: jest.fn().mockResolvedValue({ count: 1 }) },
      $transaction: jest.fn((callback) => callback(tx))
    };
    const audit = { record: jest.fn().mockResolvedValue({ id: 'audit-1' }) };
    const service = new LetterService(prisma as never, new AccessScopeService(), new CsvService(), audit as never, {} as never);
    const result = await service.createRequest({ citizenId: 'other-citizen', letterTypeId: 'type-1', purpose: 'Pengajuan pinjaman' }, citizenUser as never);

    expect(tx.letterRequest.create.mock.calls[0][0].data.citizenId).toBe('citizen-1');
    expect(tx.letterRequest.create.mock.calls[0][0].data.status).toBe('SUBMITTED');
    expect(result.citizenName).toBe('Budi Santoso');
    expect(prisma.notification.createMany).toHaveBeenCalled();
  });

  it('requires a reason when RT rejects a letter request', async () => {
    const prisma = {
      letterRequest: {
        findFirst: jest.fn().mockResolvedValue({
          id: 'letter-1',
          tenantId: 'tenant-1',
          rtId: 'rt-1',
          status: 'SUBMITTED',
          submittedByUserId: 'citizen-user-1',
          citizen: { fullName: 'Budi Santoso' },
          letterType: { name: 'Surat Keterangan Domisili' }
        })
      }
    };
    const service = new LetterService(prisma as never, new AccessScopeService(), new CsvService(), {} as never, {} as never);
    await expect(service.reviewRequest('letter-1', { status: 'REJECTED' }, user as never)).rejects.toThrow(BadRequestException);
  });
});
