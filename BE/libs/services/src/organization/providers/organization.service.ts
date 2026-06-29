import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class OrganizationService {
  private readonly decrees: BaseCrudService;
  private readonly structures: BaseCrudService;
  private readonly members: BaseCrudService;

  constructor(
    private readonly prisma: PrismaService,
    private readonly scope: AccessScopeService
  ) {
    this.decrees = new BaseCrudService(prisma, scope, 'organizationDecree', {
      tenantScoped: true,
      areaFields: ['rwId', 'rtId']
    });
    this.structures = new BaseCrudService(prisma, scope, 'organizationStructure', {
      tenantScoped: true,
      areaFields: ['rwId', 'rtId']
    });
    this.members = new BaseCrudService(prisma, scope, 'organizationMember', {
      tenantScoped: true
    });
  }

  service(resource: string) {
    if (resource === 'decrees') return this.decrees;
    if (resource === 'structures') return this.structures;
    if (resource === 'members') return this.members;
    throw new Error('Unsupported organization resource');
  }

  async list(resource: string, query: Record<string, unknown>, user: AuthenticatedUser) {
    if (resource === 'members') {
      const where = {
        ...this.scope.buildWhere(user, { tenantScoped: true }),
        ...Object.fromEntries(Object.entries(query).filter(([key, value]) => !['page', 'limit'].includes(key) && value))
      };
      return this.prisma.organizationMember.findMany({
        where,
        include: { structure: true, citizen: true },
        orderBy: { id: 'desc' }
      });
    }
    return this.service(resource).list(query, user);
  }

  async create(resource: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.service(resource).create(body, user);
  }

  async findOne(resource: string, id: string, user: AuthenticatedUser) {
    return this.service(resource).findOne(id, user);
  }

  async update(resource: string, id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.service(resource).update(id, body, user);
  }

  async remove(resource: string, id: string, user: AuthenticatedUser) {
    return this.service(resource).remove(id, user);
  }
}
