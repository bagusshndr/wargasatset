import { Body, Controller, Get, Param, Patch, Post, Put, Query, StreamableFile } from '@nestjs/common';
import { ReportService } from '../../../../libs/services/src/reports/providers/report.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN')
@Controller('reports')
export class ReportsController {
  constructor(private readonly service: ReportService) {}

  @Get('categories')
  categories(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.reportCategory().list(query, user);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Post('categories')
  createCategory(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.reportCategory().create(body, user);
  }

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listReports(query, user);
  }

  @Post()
  create(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createReport(body, user);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateReport(id, body, user);
  }

  @Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Patch(':id/status')
  status(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateStatus(id, body, user);
  }

  @Get('export')
  async exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    const csv = await this.service.exportCsv(query, user);
    return new StreamableFile(Buffer.from(csv), {
      type: 'text/csv',
      disposition: 'attachment; filename="reports.csv"'
    });
  }
}
