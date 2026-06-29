import { api, type ApiEnvelope } from '../../../lib/api';
import type { ResourceRecord } from '../../../types';

export const notificationService = {
  async list() {
    const response = await api.get<unknown, ApiEnvelope<{ items: ResourceRecord[]; unreadCount: number }>>('/notifications');
    return response.data;
  },
  async markRead(id: string) {
    const response = await api.patch<unknown, ApiEnvelope<ResourceRecord>>(`/notifications/${id}/read`);
    return response.data;
  },
  async markAllRead() {
    const response = await api.patch<unknown, ApiEnvelope<{ count: number }>>('/notifications/read-all');
    return response.data;
  }
};
