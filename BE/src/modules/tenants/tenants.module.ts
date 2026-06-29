import { Module } from '@nestjs/common';
import { LicensesModule } from '../licenses/licenses.module';
import { TenantService } from '../../../libs/services/src/tenants/providers/tenant.service';

@Module({
  imports: [LicensesModule],
  providers: [TenantService],
  exports: [TenantService]
})
export class TenantsModule {}
