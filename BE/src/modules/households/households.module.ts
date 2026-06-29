import { Module } from '@nestjs/common';
import { HouseholdService } from '../../../libs/services/src/households/providers/household.service';

@Module({
  providers: [HouseholdService],
  exports: [HouseholdService]
})
export class HouseholdsModule {}
