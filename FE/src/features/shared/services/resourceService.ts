import { api, type ApiEnvelope } from '../../../lib/api';
import type { Paginated, ResourceRecord } from '../../../types';

function asPaginated(data: Paginated<ResourceRecord> | ResourceRecord[]): Paginated<ResourceRecord> {
  if (Array.isArray(data)) {
    return { items: data, meta: { page: 1, limit: data.length, total: data.length, totalPages: 1 } };
  }
  return data;
}

export const resourceService = {
  async list(endpoint: string, params?: Record<string, unknown>) {
    const response = await api.get<unknown, ApiEnvelope<Paginated<ResourceRecord> | ResourceRecord[]>>(endpoint, { params });
    return asPaginated(response.data);
  },
  async detail(endpoint: string, id: string) {
    const response = await api.get<unknown, ApiEnvelope<ResourceRecord>>(`${endpoint}/${id}`);
    return response.data;
  },
  async create(endpoint: string, body: ResourceRecord) {
    const response = await api.post<unknown, ApiEnvelope<ResourceRecord>>(endpoint, body);
    return response.data;
  },
  async update(endpoint: string, id: string, body: ResourceRecord) {
    const response = await api.put<unknown, ApiEnvelope<ResourceRecord>>(`${endpoint}/${id}`, body);
    return response.data;
  },
  async patch(endpoint: string, id: string, suffix: string, body: ResourceRecord) {
    const response = await api.patch<unknown, ApiEnvelope<ResourceRecord>>(`${endpoint}/${id}/${suffix}`, body);
    return response.data;
  },
  async upload(endpoint: string, file: File, module?: string) {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post<unknown, ApiEnvelope<ResourceRecord>>(endpoint, formData, {
      params: module ? { module } : undefined,
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};

export function endpointService(endpoint: string) {
  return {
    list: (params?: Record<string, unknown>) => resourceService.list(endpoint, params),
    detail: (id: string) => resourceService.detail(endpoint, id),
    create: (body: ResourceRecord) => resourceService.create(endpoint, body),
    update: (id: string, body: ResourceRecord) => resourceService.update(endpoint, id, body)
  };
}
