import { Module } from '@nestjs/common';
import { FileService } from './application/file.service';
import { FileValidationService } from './application/file-validation.service';
import { LocalStorageService } from './infrastructure/local-storage.service';
import { FilesController } from './presentation/controllers/files.controller';

@Module({
  providers: [FileService, FileValidationService, LocalStorageService],
  controllers: [FilesController],
  exports: [FileService, FileValidationService]
})
export class FilesModule {}
