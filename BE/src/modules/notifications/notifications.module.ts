import { Module } from '@nestjs/common';
import { NotificationService } from '../../../libs/services/src/notifications/providers/notification.service';

@Module({
  providers: [NotificationService],
  exports: [NotificationService]
})
export class NotificationsModule {}
