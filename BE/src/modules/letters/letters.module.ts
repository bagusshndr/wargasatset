import { Module } from '@nestjs/common';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';
import { LetterService } from '../../../libs/services/src/letters/providers/letter.service';
import { LetterDocumentService } from '../../../libs/services/src/letters/providers/letter-document.service';

@Module({
  imports: [AuditLogsModule],
  providers: [LetterService, LetterDocumentService],
  exports: [LetterService]
})
export class LettersModule {}
