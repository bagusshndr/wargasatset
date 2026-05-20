import { api, type ApiEnvelope } from '../../../lib/api';
import { setSession } from '../../../lib/auth';
import type { Access, UserProfile } from '../../../types';
import type { LoginInput, RegisterInput } from '../schemas/authSchemas';

interface LoginResponse {
  token: string;
  user: UserProfile;
  accesses: Access[];
  activeAccess: Access;
}

export const authService = {
  async login(input: LoginInput) {
    const response = await api.post<unknown, ApiEnvelope<LoginResponse>>('/auth/login', input);
    setSession(response.data);
    return response.data;
  },
  async register(input: RegisterInput) {
    return api.post('/auth/register', input);
  },
  async selectAccess(accessId: string) {
    const response = await api.post<unknown, ApiEnvelope<{ token: string; activeAccess: Access; accesses: Access[] }>>('/auth/select-access', { accessId });
    setSession(response.data);
    return response.data;
  }
};
