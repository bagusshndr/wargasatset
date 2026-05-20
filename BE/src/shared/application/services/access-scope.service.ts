import { Injectable } from '@nestjs/common';
import { AuthenticatedUser } from '../interfaces/authenticated-user.interface';

export interface ScopeOptions {
  tenantScoped?: boolean;
  areaFields?: Array<'villageId' | 'rwId' | 'rtId' | 'citizenId'>;
}

@Injectable()
export class AccessScopeService {
  buildWhere(user: AuthenticatedUser | undefined, options: ScopeOptions = {}) {
    const activeAccess = user?.activeAccess;
    if (!options.tenantScoped || activeAccess?.roleCode === 'SUPER_ADMIN') {
      return {};
    }

    const where: Record<string, unknown> = {};
    if (activeAccess?.tenantId) {
      where.tenantId = activeAccess.tenantId;
    }

    for (const field of options.areaFields ?? []) {
      const value = activeAccess?.[field];
      if (value) {
        where[field] = value;
      }
    }

    return where;
  }

  applyCreateScope<T extends Record<string, unknown>>(data: T, user: AuthenticatedUser | undefined, options: ScopeOptions = {}): T {
    const activeAccess = user?.activeAccess;
    if (!options.tenantScoped || activeAccess?.roleCode === 'SUPER_ADMIN') {
      return data;
    }

    const scoped: Record<string, unknown> = { ...data };
    if (activeAccess?.tenantId) {
      scoped.tenantId = activeAccess.tenantId;
    }
    for (const field of options.areaFields ?? []) {
      if (activeAccess?.[field]) {
        scoped[field] = activeAccess[field] as string;
      }
    }
    return scoped as T;
  }
}
