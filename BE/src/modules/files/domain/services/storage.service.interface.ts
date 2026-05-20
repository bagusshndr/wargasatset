export interface StoredFile {
  fileName: string;
  path: string;
  url?: string | null;
}

export interface StorageService {
  save(file: Express.Multer.File): Promise<StoredFile>;
}
