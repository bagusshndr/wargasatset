import { Module } from '@nestjs/common';
import { DueService } from './application/due.service';
import { DueBillGenerationService } from './application/due-bill-generation.service';
import { DuePaymentService } from './application/due-payment.service';
import { DuesController } from './presentation/controllers/dues.controller';

@Module({
  providers: [DueService, DueBillGenerationService, DuePaymentService],
  controllers: [DuesController],
  exports: [DueService, DueBillGenerationService, DuePaymentService]
})
export class DuesModule {}
