import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { AnnouncementListModel, AnnouncementModel } from '../models/announcement.model';
import { mapAnnouncement, mapAnnouncementListItem } from '../mappers/announcement.mapper';
import { AnnouncementListParam, CreateAnnouncementParam, UpdateAnnouncementParam } from '../params/announcement.param';

@Injectable()
export class AnnouncementService {
  private readonly crud: BaseCrudService;

  constructor(
    private readonly prisma: PrismaService,
    scope: AccessScopeService
  ) {
    this.crud = new BaseCrudService(prisma, scope, 'announcement', {
      tenantScoped: true,
      areaFields: ['villageId', 'rwId', 'rtId']
    });
  }

  async create(param: CreateAnnouncementParam, user?: AuthenticatedUser): Promise<AnnouncementModel> {
    const entity = await this.crud.create(
      {
        ...param,
        createdByUserId: user?.sub,
        publishedAt: param.publishedAt ? new Date(String(param.publishedAt)) : new Date()
      },
      user
    );
    return mapAnnouncement(entity);
  }

  async update(id: string, param: UpdateAnnouncementParam, user?: AuthenticatedUser): Promise<AnnouncementModel> {
    const entity = await this.crud.update(
      id,
      {
        ...param,
        ...(param.publishedAt ? { publishedAt: new Date(String(param.publishedAt)) } : {})
      },
      user
    );
    return mapAnnouncement(entity);
  }

  async findOne(id: string, user?: AuthenticatedUser): Promise<AnnouncementListModel['items'][number]> {
    const entity = await this.crud.findOne(id, user);
    const creator = entity.createdByUserId
      ? await this.prisma.user.findUnique({
          where: { id: entity.createdByUserId },
          select: { id: true, fullName: true, email: true }
        })
      : null;
    return mapAnnouncementListItem(entity, creator ?? undefined);
  }

  async list(param: AnnouncementListParam, user?: AuthenticatedUser): Promise<AnnouncementListModel> {
    const result = await this.crud.list(param, user);
    const userIds = [...new Set(result.items.map((item: any) => item.createdByUserId).filter(Boolean))] as string[];
    const users = await this.prisma.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, fullName: true, email: true }
    });
    const userMap = new Map(users.map((item) => [item.id, item]));
    return {
      ...result,
      items: result.items.map((item: any) => mapAnnouncementListItem(item, userMap.get(item.createdByUserId)))
    };
  }
}
