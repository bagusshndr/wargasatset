import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { LicenseValidator } from '../../../../../src/modules/licenses/domain/services/license-validator.interface';

@Injectable()
export class LicenseService extends BaseCrudService implements LicenseValidator {
  constructor(prisma: PrismaService, scope: AccessScopeService) {
    super(prisma, scope, 'license', { tenantScoped: false });
  }

  async canActivateTenant(tenantId: string) {
    const activeLicense = await this.prisma.license.findFirst({
      where: {
        tenantId,
        status: 'ACTIVE',
        startDate: { lte: new Date() },
        endDate: { gte: new Date() }
      }
    });
    return Boolean(activeLicense);
  }

  async updateStatus(id: string, status: string, user: AuthenticatedUser) {
    await this.findOne(id, user);
    if (!['ACTIVE', 'INACTIVE', 'EXPIRED'].includes(status)) {
      throw new BadRequestException('Invalid license status');
    }
    return this.prisma.license.update({ where: { id }, data: { status: status as never } });
  }

  async findOne(id: string, user?: AuthenticatedUser) {
    const data = await this.prisma.license.findFirst({
      where: { id },
      include: { tenant: true }
    });
    if (!data) {
      throw new NotFoundException('License not found');
    }
    return data;
  }
}
