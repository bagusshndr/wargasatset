import { Module } from '@nestjs/common';
import { CashFlowService } from './application/cash-flow.service';
import { CashTransactionService } from './application/cash-transaction.service';
import { CashFlowController } from './presentation/controllers/cash-flow.controller';

@Module({
  providers: [CashFlowService, CashTransactionService],
  controllers: [CashFlowController],
  exports: [CashFlowService, CashTransactionService]
})
export class CashFlowModule {}
