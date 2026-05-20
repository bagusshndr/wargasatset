import { Module } from '@nestjs/common';
import { HouseholdService } from './application/household.service';
import { HouseholdsController } from './presentation/controllers/households.controller';

@Module({
  providers: [HouseholdService],
  controllers: [HouseholdsController],
  exports: [HouseholdService]
})
export class HouseholdsModule {}
