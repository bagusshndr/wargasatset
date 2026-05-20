import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { AnnouncementService } from '../../application/announcement.service';
import { Roles } from '../../../../shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN')
@Controller('announcements')
export class AnnouncementsController {
  constructor(private readonly service: AnnouncementService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Post()
  create(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(body, user);
  }

  @Get(':id')
  detail(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.findOne(id, user);
  }

  @Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Put(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.update(id, body, user);
  }
}
