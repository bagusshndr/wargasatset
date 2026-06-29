import { Announcement } from '@prisma/client';
import { AnnouncementListItemModel, AnnouncementModel } from '../models/announcement.model';

export interface AnnouncementCreatorModel {
  id: string;
  fullName: string;
  email: string;
}

export function mapAnnouncement(entity: Announcement): AnnouncementModel {
  return {
    id: entity.id,
    tenantId: entity.tenantId,
    title: entity.title,
    content: entity.content,
    targetLevel: entity.targetLevel,
    villageId: entity.villageId,
    rwId: entity.rwId,
    rtId: entity.rtId,
    attachmentFileAssetId: entity.attachmentFileAssetId,
    createdByUserId: entity.createdByUserId,
    publishedAt: entity.publishedAt,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt
  };
}

export function mapAnnouncementListItem(entity: Announcement, creator?: AnnouncementCreatorModel): AnnouncementListItemModel {
  return {
    ...mapAnnouncement(entity),
    createdByName: creator?.fullName ?? '-',
    createdByEmail: creator?.email ?? '-'
  };
}

