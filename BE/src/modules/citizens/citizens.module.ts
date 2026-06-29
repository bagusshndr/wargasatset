import { Module } from '@nestjs/common';
import { CitizenService } from '../../../libs/services/src/citizens/providers/citizen.service';
import { CitizenImportValidationService } from '../../../libs/services/src/citizens/providers/citizen-import-validation.service';

@Module({
  providers: [CitizenService, CitizenImportValidationService],
  exports: [CitizenService, CitizenImportValidationService]
})
export class CitizensModule {}
