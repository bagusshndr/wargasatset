import { Body, Controller, Get, Param, Patch, Post, Put, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { LetterService } from '../../application/letter.service';
import { Roles } from '../../../../shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { Public } from '../../../../shared/presentation/decorators/public.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN')
@Controller('letters')
export class LettersController {
  constructor(private readonly service: LetterService) {}

  @Get('types')
  types(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listTypes(query, user);
  }

  @Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Post('types')
  createType(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createType(body, user);
  }

  @Roles('VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN')
  @Put('types/:id')
  updateType(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateType(id, body, user);
  }

  @Roles('CITIZEN')
  @Post('preview')
  preview(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.previewRequest(body, user);
  }

  @Roles('RT_ADMIN')
  @Get('signer-profile')
  signerProfile(@CurrentUser() user: AuthenticatedUser) {
    return this.service.getSignerProfile(user);
  }

  @Roles('RT_ADMIN')
  @Put('signer-profile')
  upsertSignerProfile(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.upsertSignerProfile(body, user);
  }

  @Get('requests')
  requests(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.listRequests(query, user);
  }

  @Get('requests/:id')
  request(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.findRequest(id, user);
  }

  @Roles('CITIZEN')
  @Post('requests')
  createRequest(@Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.createRequest(body, user);
  }

  @Roles('CITIZEN')
  @Put('requests/:id')
  updateRequest(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.updateRequest(id, body, user);
  }

  @Roles('RT_ADMIN')
  @Patch('requests/:id/review')
  review(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.reviewRequest(id, body, user);
  }

  @Roles('RT_ADMIN')
  @Post('requests/:id/sign')
  sign(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.signRequest(id, user);
  }

  @Roles('RT_ADMIN')
  @Post('requests/:id/revoke')
  revoke(@Param('id') id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    return this.service.revokeRequest(id, String(body.reason ?? ''), user);
  }

  @Get('export')
  async exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser, @Res() response: Response) {
    const csv = await this.service.exportCsv(query, user);
    response.setHeader('Content-Type', 'text/csv');
    response.setHeader('Content-Disposition', 'attachment; filename="letters.csv"');
    return response.send(csv);
  }

  @Public()
  @Get('public/verify/:token')
  verifyLetter(@Param('token') token: string) {
    return this.service.verifyLetter(token);
  }

  @Public()
  @Get('public/signatures/:token')
  verifySignature(@Param('token') token: string) {
    return this.service.verifySignature(token);
  }

  @Public()
  @Get('public/download/:token')
  async download(@Param('token') token: string, @Res() response: Response) {
    const file = await this.service.resolveDownload(token);
    return response.download(file.path, file.originalName);
  }
}
