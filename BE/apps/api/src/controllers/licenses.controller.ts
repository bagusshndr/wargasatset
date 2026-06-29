import { Body, Controller, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { LicenseService } from '../../../../libs/services/src/licenses/providers/license.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Roles('SUPER_ADMIN')
@Controller('licenses')
export class LicensesController {
  constructor(private readonly service: LicenseService) {}

  @Get()
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Post()
  create(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(body, user);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.findOne(id, user);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.update(id, body, user);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateStatus(id, status, user);
  }
}
