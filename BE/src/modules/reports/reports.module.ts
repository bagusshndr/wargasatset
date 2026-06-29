import { Module } from '@nestjs/common';
import { ReportService } from '../../../libs/services/src/reports/providers/report.service';
import { ReportStatusService } from '../../../libs/services/src/reports/providers/report-status.service';

@Module({
  providers: [ReportService, ReportStatusService],
  exports: [ReportService, ReportStatusService]
})
export class ReportsModule {}
