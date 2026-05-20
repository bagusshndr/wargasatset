import { Module } from '@nestjs/common';
import { ReportService } from './application/report.service';
import { ReportStatusService } from './application/report-status.service';
import { ReportsController } from './presentation/controllers/reports.controller';

@Module({
  providers: [ReportService, ReportStatusService],
  controllers: [ReportsController],
  exports: [ReportService, ReportStatusService]
})
export class ReportsModule {}
