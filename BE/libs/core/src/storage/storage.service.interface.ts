export interface StoredFile {
  fileName: string;
  path: string;
  url?: string | null;
}

export interface StorageService {
  save(file: Express.Multer.File): Promise<StoredFile>;
  delete?(path: string): Promise<void>;
}

export const StorageService = Symbol('StorageService');

