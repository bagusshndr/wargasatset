import { Module } from '@nestjs/common';
import { FileService } from '../../../libs/services/src/files/providers/file.service';
import { FileValidationService } from '../../../libs/services/src/files/providers/file-validation.service';
import { LocalStorageService } from './infrastructure/local-storage.service';

@Module({
  providers: [FileService, FileValidationService, LocalStorageService],
  exports: [FileService, FileValidationService]
})
export class FilesModule {}
