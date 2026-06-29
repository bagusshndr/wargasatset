import { Module } from '@nestjs/common';
import { AuditLogService } from '../../../libs/services/src/audit-logs/providers/audit-log.service';

@Module({
  providers: [AuditLogService],
  exports: [AuditLogService]
})
export class AuditLogsModule {}
