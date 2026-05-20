import { Controller, Get, Query } from '@nestjs/common';
import { AuditLogService } from '../../application/audit-log.service';
import { Roles } from '../../../../shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Roles('SUPER_ADMIN', 'VILLAGE_ADMIN')
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly service: AuditLogService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }
}
