import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../shared/application/services/base-crud.service';
import { AuthenticatedUser } from '../../../shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class AnnouncementService extends BaseCrudService {
  constructor(prisma: PrismaService, scope: AccessScopeService) {
    super(prisma, scope, 'announcement', {
      tenantScoped: true,
      areaFields: ['villageId', 'rwId', 'rtId']
    });
  }

  async create(body: Record<string, unknown>, user?: AuthenticatedUser) {
    return super.create(
      {
        ...body,
        createdByUserId: user?.sub,
        publishedAt: body.publishedAt ? new Date(String(body.publishedAt)) : new Date()
      },
      user
    );
  }

  async list(query: Record<string, unknown>, user?: AuthenticatedUser) {
    const result = await super.list(query, user);
    const userIds = [...new Set(result.items.map((item: any) => item.createdByUserId).filter(Boolean))] as string[];
    const users = await this.prisma.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, fullName: true, email: true }
    });
    const userMap = new Map(users.map((item) => [item.id, item]));
    return {
      ...result,
      items: result.items.map((item: any) => ({
        ...item,
        createdByName: userMap.get(item.createdByUserId)?.fullName ?? '-',
        createdByEmail: userMap.get(item.createdByUserId)?.email ?? '-'
      }))
    };
  }
}
