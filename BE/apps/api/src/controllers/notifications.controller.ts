import { Controller, Get, Param, Patch } from '@nestjs/common';
import { NotificationService } from '../../../../libs/services/src/notifications/providers/notification.service';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationService) {}

  @Get()
  list(@CurrentUser() user: AuthenticatedUser) {
    return this.service.list(user);
  }

  @Patch('read-all')
  markAllRead(@CurrentUser() user: AuthenticatedUser) {
    return this.service.markAllRead(user);
  }

  @Patch(':id/read')
  markRead(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.markRead(id, user);
  }
}
