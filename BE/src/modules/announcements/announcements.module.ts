import { Module } from '@nestjs/common';
import { AnnouncementService } from './application/announcement.service';
import { AnnouncementsController } from './presentation/controllers/announcements.controller';

@Module({
  providers: [AnnouncementService],
  controllers: [AnnouncementsController]
})
export class AnnouncementsModule {}
