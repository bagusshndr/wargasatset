import { Module } from '@nestjs/common';
import { LicensesModule } from '../licenses/licenses.module';
import { TenantService } from './application/tenant.service';
import { TenantsController } from './presentation/controllers/tenants.controller';

@Module({
  imports: [LicensesModule],
  providers: [TenantService],
  controllers: [TenantsController],
  exports: [TenantService]
})
export class TenantsModule {}
