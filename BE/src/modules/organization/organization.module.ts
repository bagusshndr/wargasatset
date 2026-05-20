import { Module } from '@nestjs/common';
import { OrganizationService } from './application/organization.service';
import { OrganizationController } from './presentation/controllers/organization.controller';

@Module({
  providers: [OrganizationService],
  controllers: [OrganizationController]
})
export class OrganizationModule {}
