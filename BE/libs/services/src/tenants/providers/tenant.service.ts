import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { LicenseService } from '../../licenses/providers/license.service';

@Injectable()
export class TenantService extends BaseCrudService {
  constructor(
    prisma: PrismaService,
    scope: AccessScopeService,
    private readonly licenses: LicenseService
  ) {
    super(prisma, scope, 'tenant', { tenantScoped: false });
  }

  async findOne(id: string, user?: AuthenticatedUser) {
    const data = await this.prisma.tenant.findFirst({
      where: { id },
      include: { province: true, city: true, district: true, village: true, licenses: true }
    });
    if (!data) {
      throw new NotFoundException('Tenant not found');
    }
    return data;
  }

  async updateStatus(id: string, status: string, user: AuthenticatedUser) {
    await this.findOne(id, user);
    if (!['ACTIVE', 'INACTIVE', 'SUSPENDED'].includes(status)) {
      throw new BadRequestException('Invalid tenant status');
    }
    if (status === 'ACTIVE' && !(await this.licenses.canActivateTenant(id))) {
      throw new BadRequestException('Tenant can only be ACTIVE when it has an ACTIVE license placeholder');
    }
    return this.prisma.tenant.update({ where: { id }, data: { status: status as never } });
  }
}
