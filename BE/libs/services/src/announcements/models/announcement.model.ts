import { AnnouncementTargetLevel } from '@prisma/client';
import { PaginatedModel } from '../../common/models/pagination.model';

export interface AnnouncementModel {
  id: string;
  tenantId: string;
  title: string;
  content: string;
  targetLevel: AnnouncementTargetLevel;
  villageId: string | null;
  rwId: string | null;
  rtId: string | null;
  attachmentFileAssetId: string | null;
  createdByUserId: string;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AnnouncementListItemModel extends AnnouncementModel {
  createdByName: string;
  createdByEmail: string;
}

export type AnnouncementListModel = PaginatedModel<AnnouncementListItemModel>;

