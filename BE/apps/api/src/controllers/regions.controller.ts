import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { RegionService } from '../../../../libs/services/src/regions/providers/region.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';

@Controller('regions')
export class RegionsController {
  constructor(private readonly service: RegionService) {}

  @Get('cities')
  cities(@Query() query: Record<string, unknown>) {
    return this.service.list('cities', query);
  }

  @Get('districts')
  districts(@Query() query: Record<string, unknown>) {
    return this.service.list('districts', query);
  }

  @Get('villages')
  villages(@Query() query: Record<string, unknown>) {
    return this.service.list('villages', query);
  }

  @Get('rws')
  rws(@Query() query: Record<string, unknown>) {
    return this.service.list('rws', query);
  }

  @Get('rts')
  rts(@Query() query: Record<string, unknown>) {
    return this.service.list('rts', query);
  }

  @Get(':resource')
  list(@Param('resource') resource: string, @Query() query: Record<string, unknown>) {
    return this.service.list(resource, query);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN')
  @Post(':resource')
  create(@Param('resource') resource: string, @Body() body: Record<string, unknown>) {
    return this.service.create(resource, body);
  }

  @Get(':resource/:id')
  findOne(@Param('resource') resource: string, @Param('id') id: string) {
    return this.service.findOne(resource, id);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN')
  @Put(':resource/:id')
  update(@Param('resource') resource: string, @Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.service.update(resource, id, body);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN')
  @Delete(':resource/:id')
  remove(@Param('resource') resource: string, @Param('id') id: string) {
    return this.service.remove(resource, id);
  }
}
