import axios from 'axios';
import { getToken } from './auth';

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errors: unknown[] | null;
}

export const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  const access = localStorage.getItem('wss-active-access');
  if (access) {
    const parsed = JSON.parse(access);
    if (parsed?.tenantId) {
      config.headers['x-tenant-id'] = parsed.tenantId;
    }
  }
  return config;
});

api.interceptors.response.use((response) => response.data);
