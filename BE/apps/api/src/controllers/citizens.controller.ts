import { Body, Controller, Get, Param, Patch, Post, Put, Query, Req, StreamableFile } from '@nestjs/common';
import { CitizenService } from '../../../../libs/services/src/citizens/providers/citizen.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';
import { MultipartRequest, readMultipartFile } from './multipart-file.util';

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
  async importCsv(@Req() request: MultipartRequest, @CurrentUser() user: AuthenticatedUser) {
    const file = await readMultipartFile(request);
    return this.service.importCsv(file, user);
  }

  @Get('export')
  async exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    const csv = await this.service.exportCsv(query, user);
    return new StreamableFile(Buffer.from(csv), {
      type: 'text/csv',
      disposition: 'attachment; filename="citizens.csv"'
    });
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
