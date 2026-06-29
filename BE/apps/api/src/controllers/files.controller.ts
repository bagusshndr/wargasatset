import { Controller, Get, Param, Post, Query, Req, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'fs';
import { FileService } from '../../../../libs/services/src/files/providers/file.service';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';
import { MultipartRequest, readMultipartFile } from './multipart-file.util';

@Controller('files')
export class FilesController {
  constructor(private readonly service: FileService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Post('upload')
  async upload(@Req() request: MultipartRequest, @Query('module') module = 'general', @CurrentUser() user: AuthenticatedUser) {
    const file = await readMultipartFile(request);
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
