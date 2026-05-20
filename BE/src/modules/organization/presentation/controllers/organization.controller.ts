import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { OrganizationService } from '../../application/organization.service';
import { Roles } from '../../../../shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
@Controller('organization')
export class OrganizationController {
  constructor(private readonly service: OrganizationService) {}

  @Get(':resource')
  list(@Param('resource') resource: string, @Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(resource, query, user);
  }

  @Post(':resource')
  create(@Param('resource') resource: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(resource, body, user);
  }

  @Get(':resource/:id')
  findOne(@Param('resource') resource: string, @Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.findOne(resource, id, user);
  }

  @Put(':resource/:id')
  update(@Param('resource') resource: string, @Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.update(resource, id, body, user);
  }

  @Delete(':resource/:id')
  remove(@Param('resource') resource: string, @Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.remove(resource, id, user);
  }
}
