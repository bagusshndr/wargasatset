import { Body, Controller, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { UserService } from '../../../../libs/services/src/users/providers/user.service';
import { CreateUserDto } from '../../../../src/modules/users/application/dto/create-user.dto';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

@Controller()
export class UsersController {
  constructor(private readonly service: UserService) {}

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN')
  @Get('users')
  list(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.list(query, user);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN')
  @Post('users')
  create(@Body() dto: CreateUserDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createUser(dto, user);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN')
  @Get('users/:id')
  findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.findOne(id, user);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN')
  @Put('users/:id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateUser(id, body, user);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN')
  @Patch('users/:id/status')
  status(@Param('id') id: string, @Body('status') status: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateStatus(id, status, user);
  }

  @Roles('SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN')
  @Post('users/:id/accesses')
  addAccess(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.addAccess(id, body, user);
  }

  @Get('roles')
  roles() {
    return this.service.roles();
  }
}
