import { AnnouncementTargetLevel } from '@prisma/client';
import { ListParam } from '../../common/params/list.param';

export interface AnnouncementListParam extends ListParam {
  tenantId?: string;
  targetLevel?: AnnouncementTargetLevel | string;
  villageId?: string;
  rwId?: string;
  rtId?: string;
  createdByUserId?: string;
}

export interface CreateAnnouncementParam {
  title: string;
  content: string;
  targetLevel: AnnouncementTargetLevel | string;
  villageId?: string | null;
  rwId?: string | null;
  rtId?: string | null;
  attachmentFileAssetId?: string | null;
  publishedAt?: string | Date | null;
}

export type UpdateAnnouncementParam = Partial<CreateAnnouncementParam>;

