import { Module } from '@nestjs/common';
import { LicenseService } from '../../../libs/services/src/licenses/providers/license.service';

@Module({
  providers: [LicenseService],
  exports: [LicenseService]
})
export class LicensesModule {}
