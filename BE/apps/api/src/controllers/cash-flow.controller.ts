import { Body, Controller, Get, Param, Post, Put, Query, StreamableFile } from '@nestjs/common';
import { CashFlowService } from '../../../../libs/services/src/cash-flow/providers/cash-flow.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
@Controller('cash-flow')
export class CashFlowController {
  constructor(private readonly service: CashFlowService) {}

  @Get('categories')
  categories(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.cashCategory().list(query, user);
  }

  @Roles('RT_ADMIN')
  @Post('categories')
  createCategory(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.cashCategory().create(body, user);
  }

  @Get('transactions')
  transactions(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listTransactions(query, user);
  }

  @Roles('RT_ADMIN')
  @Post('transactions')
  createTransaction(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createTransaction(body, user);
  }

  @Roles('RT_ADMIN')
  @Put('transactions/:id')
  updateTransaction(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateTransaction(id, body, user);
  }

  @Roles('RT_ADMIN')
  @Post('income')
  income(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createTransaction({ ...body, transactionType: 'INCOME' }, user);
  }

  @Get('income')
  incomeList(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listTransactions({ ...query, transactionType: 'INCOME' }, user);
  }

  @Roles('RT_ADMIN')
  @Put('income/:id')
  updateIncome(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateTransaction(id, { ...body, transactionType: 'INCOME' }, user);
  }

  @Roles('RT_ADMIN')
  @Post('expenses')
  expense(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createTransaction({ ...body, transactionType: 'EXPENSE' }, user);
  }

  @Get('expenses')
  expenseList(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listTransactions({ ...query, transactionType: 'EXPENSE' }, user);
  }

  @Roles('RT_ADMIN')
  @Put('expenses/:id')
  updateExpense(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateTransaction(id, { ...body, transactionType: 'EXPENSE' }, user);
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
      disposition: 'attachment; filename="cash-flow.csv"'
    });
  }
}
