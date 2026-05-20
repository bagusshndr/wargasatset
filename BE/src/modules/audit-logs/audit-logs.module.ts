import { Module } from '@nestjs/common';
import { AuditLogService } from './application/audit-log.service';
import { AuditLogsController } from './presentation/controllers/audit-logs.controller';

@Module({
  providers: [AuditLogService],
  controllers: [AuditLogsController],
  exports: [AuditLogService]
})
export class AuditLogsModule {}
