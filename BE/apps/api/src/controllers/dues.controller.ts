import { Body, Controller, Get, Param, Patch, Post, Put, Query, StreamableFile } from '@nestjs/common';
import { DueService } from '../../../../libs/services/src/dues/providers/due.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN')
@Controller('dues')
export class DuesController {
  constructor(private readonly service: DueService) {}

  @Get('due-types')
  dueTypes(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.dueType().list(query, user);
  }

  @Roles('RT_ADMIN')
  @Post('due-types')
  createDueType(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.dueType().create(body, user);
  }

  @Roles('RT_ADMIN')
  @Put('due-types/:id')
  updateDueType(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.dueType().update(id, body, user);
  }

  @Get('bills')
  bills(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listBills(query, user);
  }

  @Roles('RT_ADMIN')
  @Patch('bills/:id/status')
  updateBillStatus(@Param('id') id: string, @Body('status') status: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateBillStatus(id, status, user);
  }

  @Roles('RT_ADMIN')
  @Post('generate-monthly')
  generate(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.generateMonthlyBills(body, user);
  }

  @Roles('RT_ADMIN')
  @Post('payments')
  pay(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.recordPayment(body, user);
  }

  @Roles('RT_ADMIN')
  @Put('payments/:id')
  updatePayment(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updatePayment(id, body, user);
  }

  @Get('payments')
  payments(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listPayments(query, user);
  }

  @Get('paid-unpaid')
  paidUnpaid(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.paidUnpaid(query, user);
  }

  @Get('summary')
  summary(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.monthlySummary(query, user);
  }

  @Get('export')
  async exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    const csv = await this.service.exportCsv(query, user);
    return new StreamableFile(Buffer.from(csv), {
      type: 'text/csv',
      disposition: 'attachment; filename="dues.csv"'
    });
  }
}
