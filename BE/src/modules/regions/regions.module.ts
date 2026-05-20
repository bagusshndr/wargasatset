import { Module } from '@nestjs/common';
import { RegionService } from './application/region.service';
import { RegionsController } from './presentation/controllers/regions.controller';

@Module({
  providers: [RegionService],
  controllers: [RegionsController],
  exports: [RegionService]
})
export class RegionsModule {}
