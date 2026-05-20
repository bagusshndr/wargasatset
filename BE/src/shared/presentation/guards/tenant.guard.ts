import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const headerTenant = request.headers['x-tenant-id'] as string | undefined;
    const roleCode = user?.activeAccess?.roleCode;

    if (roleCode === 'SUPER_ADMIN') {
      request.tenantId = headerTenant ?? null;
      return true;
    }

    const tenantId = user?.activeAccess?.tenantId ?? user?.tenantId;
    if (!tenantId) {
      throw new ForbiddenException('Tenant access is required');
    }

    if (headerTenant && headerTenant !== tenantId) {
      throw new ForbiddenException('Tenant access mismatch');
    }

    request.tenantId = tenantId;
    return true;
  }
}
