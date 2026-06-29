import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../../../src/shared/presentation/guards/jwt-auth.guard';

export function UseAuth() {
  return applyDecorators(UseGuards(JwtAuthGuard));
}

export { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
export { Public } from '../../../../src/shared/presentation/decorators/public.decorator';
