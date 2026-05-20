import { Global, Module } from '@nestjs/common';
import { AccessScopeService } from './application/services/access-scope.service';
import { CsvService } from './application/services/csv.service';

@Global()
@Module({
  providers: [AccessScopeService, CsvService],
  exports: [AccessScopeService, CsvService]
})
export class SharedModule {}
