import { Module } from '@nestjs/common';
import { HouseService } from './application/house.service';
import { HousesController } from './presentation/controllers/houses.controller';

@Module({
  providers: [HouseService],
  controllers: [HousesController]
})
export class HousesModule {}
