import { api, type ApiEnvelope } from '../../../lib/api';
import type { Paginated, ResourceRecord } from '../../../types';

export interface LetterPreview extends ResourceRecord {
  templateVersion: number;
  letterType: string;
  purpose: string;
  statement: string;
  citizen: ResourceRecord;
}

export const letterService = {
  async types() {
    const response = await api.get<unknown, ApiEnvelope<Paginated<ResourceRecord>>>('/letters/types');
    return response.data.items;
  },
  async list(params?: Record<string, unknown>) {
    const response = await api.get<unknown, ApiEnvelope<Paginated<ResourceRecord>>>('/letters/requests', { params });
    return response.data;
  },
  async detail(id: string) {
    const response = await api.get<unknown, ApiEnvelope<ResourceRecord>>(`/letters/requests/${id}`);
    return response.data;
  },
  async preview(body: ResourceRecord) {
    const response = await api.post<unknown, ApiEnvelope<LetterPreview>>('/letters/preview', body);
    return response.data;
  },
  async create(body: ResourceRecord) {
    const response = await api.post<unknown, ApiEnvelope<ResourceRecord>>('/letters/requests', body);
    return response.data;
  },
  async update(id: string, body: ResourceRecord) {
    const response = await api.put<unknown, ApiEnvelope<ResourceRecord>>(`/letters/requests/${id}`, body);
    return response.data;
  },
  async review(id: string, body: ResourceRecord) {
    const response = await api.patch<unknown, ApiEnvelope<ResourceRecord>>(`/letters/requests/${id}/review`, body);
    return response.data;
  },
  async sign(id: string) {
    const response = await api.post<unknown, ApiEnvelope<ResourceRecord>>(`/letters/requests/${id}/sign`);
    return response.data;
  },
  async revoke(id: string, reason: string) {
    const response = await api.post<unknown, ApiEnvelope<ResourceRecord>>(`/letters/requests/${id}/revoke`, { reason });
    return response.data;
  },
  async signerProfile() {
    const response = await api.get<unknown, ApiEnvelope<ResourceRecord | null>>('/letters/signer-profile');
    return response.data;
  },
  async saveSignerProfile(body: ResourceRecord) {
    const response = await api.put<unknown, ApiEnvelope<ResourceRecord>>('/letters/signer-profile', body);
    return response.data;
  },
  async verifyLetter(token: string) {
    const response = await api.get<unknown, ApiEnvelope<ResourceRecord>>(`/letters/public/verify/${token}`);
    return response.data;
  },
  async verifySignature(token: string) {
    const response = await api.get<unknown, ApiEnvelope<ResourceRecord>>(`/letters/public/signatures/${token}`);
    return response.data;
  }
};

export function publicDownloadUrl(downloadUrl: unknown) {
  if (!downloadUrl) return '';
  const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';
  return `${baseUrl}${String(downloadUrl)}`;
}
