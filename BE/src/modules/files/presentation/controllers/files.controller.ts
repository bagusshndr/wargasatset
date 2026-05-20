import { Controller, Get, Param, Post, Query, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { FileService } from '../../application/file.service';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Controller('files')
export class FilesController {
  constructor(private readonly service: FileService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  upload(@UploadedFile() file: Express.Multer.File, @Query('module') module = 'general', @CurrentUser() user: AuthenticatedUser) {
    return this.service.upload(file, module, user);
  }

  @Get('download/:fileName')
  async download(@Param('fileName') fileName: string, @Res() response: Response) {
    const asset = await this.service.findByFileName(fileName);
    return response.download(asset.path, asset.originalName);
  }
}
