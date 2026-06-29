import { Module } from '@nestjs/common';
import { AnnouncementService } from '../../../libs/services/src/announcements/providers/announcement.service';

@Module({
  providers: [AnnouncementService],
  exports: [AnnouncementService]
})
export class AnnouncementsModule {}
