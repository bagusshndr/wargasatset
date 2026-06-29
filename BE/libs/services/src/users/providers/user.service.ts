import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { CreateUserDto } from '../../../../../src/modules/users/application/dto/create-user.dto';

@Injectable()
export class UserService extends BaseCrudService {
  constructor(prisma: PrismaService, scope: AccessScopeService) {
    super(prisma, scope, 'user', { tenantScoped: true });
  }

  async list(query: Record<string, unknown>, user?: AuthenticatedUser) {
    const result = await super.list(query, user);
    return {
      ...result,
      items: result.items.map(({ passwordHash: _passwordHash, ...item }) => item)
    };
  }

  async findOne(id: string, user?: AuthenticatedUser) {
    const data = await this.prisma.user.findFirst({
      where: { id, ...this.scope.buildWhere(user, this.scopeOptions) },
      include: { accesses: { include: { role: true, village: true, rw: true, rt: true } } }
    });
    if (!data) {
      throw new NotFoundException('User not found');
    }
    const { passwordHash: _passwordHash, ...safe } = data;
    return safe;
  }

  async createUser(dto: CreateUserDto, user: AuthenticatedUser) {
    this.assertCanCreateRole(dto.roleCode, user);
    const role = await this.prisma.role.findUnique({ where: { code: dto.roleCode as never } });
    if (!role) {
      throw new BadRequestException('Role not found');
    }
    if (dto.roleCode === 'SUPER_ADMIN') {
      throw new ForbiddenException('SUPER_ADMIN can only be created by seed or internal CLI');
    }

    const scopedTenantId = user.activeAccess?.roleCode === 'SUPER_ADMIN' ? dto.tenantId : user.activeAccess?.tenantId;
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const created = await this.prisma.user.create({
      data: {
        fullName: dto.fullName,
        email: dto.email,
        phoneNumber: dto.phoneNumber,
        passwordHash,
        tenantId: scopedTenantId,
        status: 'ACTIVE',
        accesses: {
          create: {
            roleId: role.id,
            tenantId: scopedTenantId,
            villageId: dto.villageId ?? user.activeAccess?.villageId ?? undefined,
            rwId: dto.rwId ?? user.activeAccess?.rwId ?? undefined,
            rtId: dto.rtId,
            isDefault: true
          }
        }
      },
      include: { accesses: { include: { role: true } } }
    });
    const { passwordHash: _passwordHash, ...safe } = created;
    return safe;
  }

  async updateUser(id: string, data: Record<string, unknown>, user: AuthenticatedUser) {
    delete data.passwordHash;
    delete data.password;
    delete data.roleCode;
    return this.update(id, data, user);
  }

  async updateStatus(id: string, status: string, user: AuthenticatedUser) {
    await this.findOne(id, user);
    if (!['ACTIVE', 'INACTIVE', 'PENDING_VERIFICATION'].includes(status)) {
      throw new BadRequestException('Invalid user status');
    }
    return this.prisma.user.update({ where: { id }, data: { status: status as never } });
  }

  async addAccess(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    await this.findOne(id, user);
    const roleCode = String(body.roleCode ?? '');
    this.assertCanCreateRole(roleCode, user);
    if (roleCode === 'SUPER_ADMIN') {
      throw new ForbiddenException('SUPER_ADMIN access cannot be assigned from API');
    }
    const role = await this.prisma.role.findUniqueOrThrow({ where: { code: roleCode as never } });
    return this.prisma.userAccess.create({
      data: {
        userId: id,
        roleId: role.id,
        tenantId: (body.tenantId as string) ?? user.activeAccess?.tenantId ?? null,
        villageId: (body.villageId as string) ?? user.activeAccess?.villageId ?? null,
        rwId: (body.rwId as string) ?? user.activeAccess?.rwId ?? null,
        rtId: (body.rtId as string) ?? null,
        citizenId: (body.citizenId as string) ?? null,
        isDefault: Boolean(body.isDefault)
      }
    });
  }

  async roles() {
    return this.prisma.role.findMany({ orderBy: { code: 'asc' } });
  }

  private assertCanCreateRole(targetRole: string, user: AuthenticatedUser) {
    const actorRole = user.activeAccess?.roleCode;
    if (targetRole === 'SUPER_ADMIN') {
      throw new ForbiddenException('SUPER_ADMIN cannot be created through API');
    }
    if (actorRole === 'SUPER_ADMIN') {
      if (targetRole !== 'VILLAGE_ADMIN' && targetRole !== 'CITIZEN') {
        throw new ForbiddenException('SUPER_ADMIN can create Village Admin or Citizen users from this API');
      }
      return;
    }
    if (actorRole === 'VILLAGE_ADMIN' && ['RW_ADMIN', 'RT_ADMIN', 'CITIZEN'].includes(targetRole)) {
      return;
    }
    if (actorRole === 'RW_ADMIN' && ['RT_ADMIN', 'CITIZEN'].includes(targetRole)) {
      return;
    }
    throw new ForbiddenException('User creation is not allowed for this role');
  }
}
