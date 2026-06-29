import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { FileValidationService } from './file-validation.service';
import { LocalStorageService } from '../../../../../src/modules/files/infrastructure/local-storage.service';

@Injectable()
export class FileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly validator: FileValidationService,
    private readonly storage: LocalStorageService
  ) {}

  async upload(file: Express.Multer.File, module: string, user?: AuthenticatedUser) {
    this.validator.validate(file);
    const stored = await this.storage.save(file);
    return this.prisma.fileAsset.create({
      data: {
        tenantId: user?.activeAccess?.tenantId ?? null,
        originalName: file.originalname,
        fileName: stored.fileName,
        mimeType: file.mimetype,
        size: file.size,
        path: stored.path,
        url: stored.url,
        module,
        uploadedByUserId: user?.sub ?? null
      }
    });
  }

  async findByFileName(fileName: string) {
    const asset = await this.prisma.fileAsset.findFirst({ where: { fileName } });
    if (!asset) {
      throw new NotFoundException('File not found');
    }
    return asset;
  }

  async list(query: Record<string, unknown>, user: AuthenticatedUser) {
    return this.prisma.fileAsset.findMany({
      where: {
        tenantId: user.activeAccess?.roleCode === 'SUPER_ADMIN' ? (query.tenantId as string | undefined) : user.activeAccess?.tenantId,
        ...(query.module ? { module: String(query.module) } : {})
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}
