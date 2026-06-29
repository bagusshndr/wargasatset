import { Module } from '@nestjs/common';
import { CashFlowService } from '../../../libs/services/src/cash-flow/providers/cash-flow.service';
import { CashTransactionService } from '../../../libs/services/src/cash-flow/providers/cash-transaction.service';

@Module({
  providers: [CashFlowService, CashTransactionService],
  exports: [CashFlowService, CashTransactionService]
})
export class CashFlowModule {}
