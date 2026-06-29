import { BadRequestException, Controller, Get, Param, Post, Query, Req, StreamableFile } from '@nestjs/common';
import { MultipartFile } from '@fastify/multipart';
import { FastifyRequest } from 'fastify';
import { createReadStream } from 'fs';
import { Readable } from 'stream';
import { FileService } from '../../application/file.service';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

type MultipartRequest = FastifyRequest & {
  file: () => Promise<MultipartFile | undefined>;
};

@Controller('files')
export class FilesController {
  constructor(private readonly service: FileService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Post('upload')
  async upload(@Req() request: MultipartRequest, @Query('module') module = 'general', @CurrentUser() user: AuthenticatedUser) {
    const multipartFile = await request.file();
    if (!multipartFile) {
      throw new BadRequestException('File is required');
    }

    const buffer = await multipartFile.toBuffer();
    const file = {
      buffer,
      size: buffer.length,
      originalname: multipartFile.filename,
      mimetype: multipartFile.mimetype,
      fieldname: multipartFile.fieldname,
      encoding: multipartFile.encoding,
      filename: multipartFile.filename,
      destination: '',
      path: '',
      stream: Readable.from(buffer)
    } as Express.Multer.File;

    return this.service.upload(file, module, user);
  }

  @Get('download/:fileName')
  async download(@Param('fileName') fileName: string) {
    const asset = await this.service.findByFileName(fileName);
    return new StreamableFile(createReadStream(asset.path), {
      type: asset.mimeType,
      disposition: `attachment; filename="${encodeURIComponent(asset.originalName)}"`
    });
  }
}
