import { Body, Controller, Get, Param, Post, Put, Query, StreamableFile } from '@nestjs/common';
import { HouseholdService } from '../../../../libs/services/src/households/providers/household.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN')
@Controller('households')
export class HouseholdsController {
  constructor(private readonly service: HouseholdService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Roles('RT_ADMIN')
  @Post()
  create(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(body, user);
  }

  @Get('export')
  async exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    const csv = await this.service.exportCsv(query, user);
    return new StreamableFile(Buffer.from(csv), {
      type: 'text/csv',
      disposition: 'attachment; filename="households.csv"'
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.findOne(id, user);
  }

  @Roles('RT_ADMIN')
  @Put(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.update(id, body, user);
  }

  @Roles('RT_ADMIN')
  @Post(':id/citizens/:citizenId')
  link(@Param('id') id: string, @Param('citizenId') citizenId: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.linkCitizen(id, citizenId, user);
  }
}
