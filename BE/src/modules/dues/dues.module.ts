import { Module } from '@nestjs/common';
import { DueService } from '../../../libs/services/src/dues/providers/due.service';
import { DueBillGenerationService } from '../../../libs/services/src/dues/providers/due-bill-generation.service';
import { DuePaymentService } from '../../../libs/services/src/dues/providers/due-payment.service';

@Module({
  providers: [DueService, DueBillGenerationService, DuePaymentService],
  exports: [DueService, DueBillGenerationService, DuePaymentService]
})
export class DuesModule {}
