import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async list(user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    if (!tenantId) {
      return { items: [], unreadCount: 0 };
    }
    const items = await this.prisma.notification.findMany({
      where: { tenantId, userId: user.sub },
      orderBy: { createdAt: 'desc' },
      take: 50
    });
    return {
      items,
      unreadCount: items.filter((item) => !item.readAt).length
    };
  }

  async markRead(id: string, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    if (!tenantId) {
      throw new NotFoundException('Notification not found');
    }
    const notification = await this.prisma.notification.findFirst({
      where: { id, tenantId, userId: user.sub }
    });
    if (!notification) {
      throw new NotFoundException('Notification not found');
    }
    return this.prisma.notification.update({ where: { id }, data: { readAt: notification.readAt ?? new Date() } });
  }

  markAllRead(user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    if (!tenantId) {
      return { count: 0 };
    }
    return this.prisma.notification.updateMany({
      where: { tenantId, userId: user.sub, readAt: null },
      data: { readAt: new Date() }
    });
  }
}
