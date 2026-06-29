import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { CsvService } from '../../../../../src/shared/application/services/csv.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { CitizenImportValidationService } from './citizen-import-validation.service';

@Injectable()
export class CitizenService extends BaseCrudService {
  constructor(
    prisma: PrismaService,
    scope: AccessScopeService,
    private readonly csv: CsvService,
    private readonly importValidator: CitizenImportValidationService
  ) {
    super(prisma, scope, 'citizen', {
      tenantScoped: true,
      areaFields: ['villageId', 'rwId', 'rtId']
    });
  }

  async list(query: Record<string, unknown>, user?: AuthenticatedUser) {
    if (user?.activeAccess?.roleCode === 'CITIZEN' && user.activeAccess.citizenId) {
      const item = await this.prisma.citizen.findUnique({ where: { id: user.activeAccess.citizenId } });
      return { items: item ? [item] : [], meta: { page: 1, limit: 1, total: item ? 1 : 0, totalPages: item ? 1 : 0 } };
    }
    return super.list(query, user);
  }

  async create(data: Record<string, unknown>, user?: AuthenticatedUser) {
    const tenantId = (user?.activeAccess?.roleCode === 'SUPER_ADMIN' ? data.tenantId : user?.activeAccess?.tenantId) as string;
    if (tenantId && data.nik) {
      const duplicate = await this.prisma.citizen.findFirst({ where: { tenantId, nik: String(data.nik) } });
      if (duplicate) {
        throw new BadRequestException('Duplicate NIK');
      }
    }
    return super.create(data, user);
  }

  async verify(id: string, status: 'ACTIVE' | 'REJECTED', user: AuthenticatedUser) {
    await this.findOne(id, user);
    return this.prisma.citizen.update({ where: { id }, data: { status } });
  }

  async deactivate(id: string, user: AuthenticatedUser) {
    await this.findOne(id, user);
    return this.prisma.citizen.update({ where: { id }, data: { status: 'INACTIVE' } });
  }

  async importCsv(file: Express.Multer.File, user: AuthenticatedUser) {
    if (!file) {
      throw new BadRequestException('CSV file is required');
    }
    const tenantId = user.activeAccess?.tenantId;
    const rtId = user.activeAccess?.rtId;
    const rwId = user.activeAccess?.rwId;
    const villageId = user.activeAccess?.villageId;
    if (!tenantId || !rtId || !rwId || !villageId) {
      throw new BadRequestException('Active RT access is required for citizen import');
    }

    const rt = await this.prisma.rT.findUnique({
      where: { id: rtId },
      include: { rw: { include: { village: { include: { district: { include: { city: { include: { province: true } } } } } } } } }
    });
    if (!rt) {
      throw new NotFoundException('RT access not found');
    }

    const rows = await this.importValidator.validate(this.csv.parse(file.buffer), tenantId);
    const created: any[] = [];
    for (const row of rows) {
      created.push(
        await this.prisma.citizen.create({
          data: {
            tenantId,
            fullName: row.fullName,
            nik: row.nik,
            familyCardNumber: row.familyCardNumber,
            birthPlace: row.birthPlace || null,
            birthDate: row.birthDate ? new Date(row.birthDate) : null,
            gender: row.gender as never,
            religion: row.religion || null,
            maritalStatus: row.maritalStatus || null,
            occupation: row.occupation || null,
            phoneNumber: row.phoneNumber || null,
            email: row.email || null,
            address: row.address,
            houseNumber: row.houseNumber || null,
            block: row.block || null,
            citizenStatus: (row.citizenStatus || 'PERMANENT') as never,
            isFamilyHead: row.isFamilyHead === 'true' || row.isFamilyHead === '1',
            familyRelation: row.familyRelation || null,
            provinceId: rt.rw.village.district.city.province.id,
            cityId: rt.rw.village.district.city.id,
            districtId: rt.rw.village.district.id,
            villageId,
            rwId,
            rtId,
            status: 'PENDING_VERIFICATION'
          }
        })
      );
    }
    return { imported: created.length, items: created };
  }

  async exportCsv(query: Record<string, unknown>, user: AuthenticatedUser) {
    const result = await this.list({ ...query, limit: 1000 }, user);
    return this.csv.stringify(result.items as never);
  }
}
