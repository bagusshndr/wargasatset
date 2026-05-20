import { Body, Controller, Get, Header, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { LetterService } from '../../application/letter.service';
import { Roles } from '../../../../shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN')
@Controller('letters')
export class LettersController {
  constructor(private readonly service: LetterService) {}

  @Get('types')
  types(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.letterType().list(query, user);
  }

  @Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Post('types')
  createType(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.letterType().create(body, user);
  }

  @Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Put('types/:id')
  updateType(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateType(id, body, user);
  }

  @Get('requests')
  requests(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listRequests(query, user);
  }

  @Post('requests')
  createRequest(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createRequest(body, user);
  }

  @Put('requests/:id')
  updateRequest(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateRequest(id, body, user);
  }

  @Roles('RT_ADMIN')
  @Patch('requests/:id/status')
  status(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateStatus(id, String(body.status), body.notes as string, user);
  }

  @Get('export')
  @Header('Content-Type', 'text/csv')
  @Header('Content-Disposition', 'attachment; filename="letters.csv"')
  exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.exportCsv(query, user);
  }
}
