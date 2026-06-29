import { Module } from '@nestjs/common';
import { OrganizationService } from '../../../libs/services/src/organization/providers/organization.service';

@Module({
  providers: [OrganizationService],
  exports: [OrganizationService]
})
export class OrganizationModule {}
