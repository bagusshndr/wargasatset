import { Module } from '@nestjs/common';
import { CitizenService } from './application/citizen.service';
import { CitizenImportValidationService } from './application/citizen-import-validation.service';
import { CitizensController } from './presentation/controllers/citizens.controller';

@Module({
  providers: [CitizenService, CitizenImportValidationService],
  controllers: [CitizensController],
  exports: [CitizenService, CitizenImportValidationService]
})
export class CitizensModule {}
