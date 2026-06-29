import { Controller, Get, Query } from '@nestjs/common';
import { AuditLogService } from '../../../../libs/services/src/audit-logs/providers/audit-log.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Roles('SUPER_ADMIN', 'VILLAGE_ADMIN')
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly service: AuditLogService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }
}
