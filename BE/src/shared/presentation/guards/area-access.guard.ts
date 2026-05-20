import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class AreaAccessGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if (!user?.activeAccess) {
      return true;
    }

    const query = request.query ?? {};
    const body = request.body ?? {};
    const roleCode = user.activeAccess.roleCode;
    if (roleCode === 'SUPER_ADMIN') {
      return true;
    }

    for (const field of ['villageId', 'rwId', 'rtId']) {
      const requested = query[field] ?? body[field];
      const allowed = user.activeAccess[field];
      if (requested && allowed && requested !== allowed) {
        throw new ForbiddenException(`Area access denied for ${field}`);
      }
    }
    return true;
  }
}
