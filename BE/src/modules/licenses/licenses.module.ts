import { Module } from '@nestjs/common';
import { LicenseService } from './application/license.service';
import { LicensesController } from './presentation/controllers/licenses.controller';

@Module({
  providers: [LicenseService],
  controllers: [LicensesController],
  exports: [LicenseService]
})
export class LicensesModule {}
