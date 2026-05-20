import { Body, Controller, Get, Header, Param, Patch, Post, Put, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CitizenService } from '../../application/citizen.service';
import { Roles } from '../../../../shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN')
@Controller('citizens')
export class CitizensController {
  constructor(private readonly service: CitizenService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Roles('RT_ADMIN')
  @Post()
  create(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(body, user);
  }

  @Roles('RT_ADMIN')
  @Post('import')
  @UseInterceptors(FileInterceptor('file'))
  importCsv(@UploadedFile() file: Express.Multer.File, @CurrentUser() user: AuthenticatedUser) {
    return this.service.importCsv(file, user);
  }

  @Get('export')
  @Header('Content-Type', 'text/csv')
  @Header('Content-Disposition', 'attachment; filename="citizens.csv"')
  exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.exportCsv(query, user);
  }

  @Get(':id')
  detail(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.findOne(id, user);
  }

  @Roles('RT_ADMIN')
  @Put(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.update(id, body, user);
  }

  @Roles('RT_ADMIN')
  @Patch(':id/approve')
  approve(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.verify(id, 'ACTIVE', user);
  }

  @Roles('RT_ADMIN')
  @Patch(':id/reject')
  reject(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.verify(id, 'REJECTED', user);
  }

  @Roles('RT_ADMIN')
  @Patch(':id/deactivate')
  deactivate(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.deactivate(id, user);
  }
}
