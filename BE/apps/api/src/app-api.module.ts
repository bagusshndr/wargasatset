import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AnnouncementsModule } from '../../../src/modules/announcements/announcements.module';
import { AuditLogsModule } from '../../../src/modules/audit-logs/audit-logs.module';
import { AuthModule } from '../../../src/modules/auth/auth.module';
import { CashFlowModule } from '../../../src/modules/cash-flow/cash-flow.module';
import { CitizensModule } from '../../../src/modules/citizens/citizens.module';
import { DuesModule } from '../../../src/modules/dues/dues.module';
import { FilesModule } from '../../../src/modules/files/files.module';
import { HouseholdsModule } from '../../../src/modules/households/households.module';
import { HousesModule } from '../../../src/modules/houses/houses.module';
import { LettersModule } from '../../../src/modules/letters/letters.module';
import { LicensesModule } from '../../../src/modules/licenses/licenses.module';
import { NotificationsModule } from '../../../src/modules/notifications/notifications.module';
import { OrganizationModule } from '../../../src/modules/organization/organization.module';
import { RegionsModule } from '../../../src/modules/regions/regions.module';
import { ReportsModule } from '../../../src/modules/reports/reports.module';
import { TenantsModule } from '../../../src/modules/tenants/tenants.module';
import { UsersModule } from '../../../src/modules/users/users.module';
import { AreaAccessGuard } from '../../../src/shared/presentation/guards/area-access.guard';
import { JwtAuthGuard } from '../../../src/shared/presentation/guards/jwt-auth.guard';
import { RolesGuard } from '../../../src/shared/presentation/guards/roles.guard';
import { TenantGuard } from '../../../src/shared/presentation/guards/tenant.guard';
import { CoreModule } from '../../../libs/core/src/core.module';
import { AnnouncementsController } from './controllers/announcements.controller';
import { AuditLogsController } from './controllers/audit-logs.controller';
import { AuthController } from './controllers/auth.controller';
import { CashFlowController } from './controllers/cash-flow.controller';
import { CitizensController } from './controllers/citizens.controller';
import { DuesController } from './controllers/dues.controller';
import { FilesController } from './controllers/files.controller';
import { HealthController } from './controllers/health.controller';
import { HouseholdsController } from './controllers/households.controller';
import { HousesController } from './controllers/houses.controller';
import { LettersController } from './controllers/letters.controller';
import { LicensesController } from './controllers/licenses.controller';
import { NotificationsController } from './controllers/notifications.controller';
import { OrganizationController } from './controllers/organization.controller';
import { RegionsController } from './controllers/regions.controller';
import { ReportsController } from './controllers/reports.controller';
import { TenantsController } from './controllers/tenants.controller';
import { UsersController } from './controllers/users.controller';

@Module({
  imports: [
    CoreModule,
    AuthModule,
    UsersModule,
    TenantsModule,
    LicensesModule,
    RegionsModule,
    OrganizationModule,
    CitizensModule,
    HouseholdsModule,
    HousesModule,
    DuesModule,
    CashFlowModule,
    ReportsModule,
    AnnouncementsModule,
    LettersModule,
    FilesModule,
    AuditLogsModule,
    NotificationsModule
  ],
  controllers: [
    HealthController,
    AuthController,
    UsersController,
    TenantsController,
    LicensesController,
    RegionsController,
    OrganizationController,
    CitizensController,
    HouseholdsController,
    HousesController,
    DuesController,
    CashFlowController,
    ReportsController,
    AnnouncementsController,
    LettersController,
    FilesController,
    AuditLogsController,
    NotificationsController
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_GUARD, useClass: TenantGuard },
    { provide: APP_GUARD, useClass: AreaAccessGuard }
  ]
})
export class AppApiModule {}
