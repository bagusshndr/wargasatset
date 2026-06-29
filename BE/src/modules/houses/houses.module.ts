import { Module } from '@nestjs/common';
import { HouseService } from '../../../libs/services/src/houses/providers/house.service';

@Module({
  providers: [HouseService],
  exports: [HouseService]
})
export class HousesModule {}
