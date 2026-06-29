import { Module } from '@nestjs/common';
import { RegionService } from '../../../libs/services/src/regions/providers/region.service';

@Module({
  providers: [RegionService],
  exports: [RegionService]
})
export class RegionsModule {}
