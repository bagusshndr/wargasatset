import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { promises as fs } from 'fs';
import { extname, join } from 'path';
import { randomUUID } from 'crypto';
import { StorageService, StoredFile } from '../domain/services/storage.service.interface';

@Injectable()
export class LocalStorageService implements StorageService {
  constructor(private readonly config: ConfigService) {}

  async save(file: Express.Multer.File): Promise<StoredFile> {
    const uploadDir = this.config.get('UPLOAD_DIR') ?? './uploads';
    await fs.mkdir(uploadDir, { recursive: true });
    const fileName = `${randomUUID()}${extname(file.originalname)}`;
    const path = join(uploadDir, fileName);
    await fs.writeFile(path, file.buffer);
    return { fileName, path, url: `/api/v1/files/download/${fileName}` };
  }
}
