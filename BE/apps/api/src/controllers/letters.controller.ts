import { Body, Controller, Get, Param, Patch, Post, Put, Query, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'fs';
import { LetterService } from '../../../../libs/services/src/letters/providers/letter.service';
import { Roles } from '../../../../src/shared/presentation/decorators/roles.decorator';
import { CurrentUser } from '../../../../src/shared/presentation/decorators/current-user.decorator';
import { Public } from '../../../../src/shared/presentation/decorators/public.decorator';
import { AuthenticatedUser } from '../../../../src/shared/application/interfaces/authenticated-user.interface';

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
  async exportCsv(@Query() query: Record<string, unknown>, @CurrentUser() user: AuthenticatedUser) {
    const csv = await this.service.exportCsv(query, user);
    return new StreamableFile(Buffer.from(csv), {
      type: 'text/csv',
      disposition: 'attachment; filename="letters.csv"'
    });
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
  async download(@Param('token') token: string) {
    const file = await this.service.resolveDownload(token);
    return new StreamableFile(createReadStream(file.path), {
      type: file.mimeType,
      disposition: `attachment; filename="${encodeURIComponent(file.originalName)}"`
    });
  }
}
