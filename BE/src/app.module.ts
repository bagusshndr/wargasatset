import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { LicensesModule } from './modules/licenses/licenses.module';
import { RegionsModule } from './modules/regions/regions.module';
import { OrganizationModule } from './modules/organization/organization.module';
import { CitizensModule } from './modules/citizens/citizens.module';
import { HouseholdsModule } from './modules/households/households.module';
import { HousesModule } from './modules/houses/houses.module';
import { DuesModule } from './modules/dues/dues.module';
import { CashFlowModule } from './modules/cash-flow/cash-flow.module';
import { ReportsModule } from './modules/reports/reports.module';
import { AnnouncementsModule } from './modules/announcements/announcements.module';
import { LettersModule } from './modules/letters/letters.module';
import { FilesModule } from './modules/files/files.module';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { PrismaModule } from './shared/infrastructure/database/prisma/prisma.module';
import { SharedModule } from './shared/shared.module';
import { JwtAuthGuard } from './shared/presentation/guards/jwt-auth.guard';
import { RolesGuard } from './shared/presentation/guards/roles.guard';
import { TenantGuard } from './shared/presentation/guards/tenant.guard';
import { AreaAccessGuard } from './shared/presentation/guards/area-access.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    SharedModule,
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
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_GUARD, useClass: TenantGuard },
    { provide: APP_GUARD, useClass: AreaAccessGuard }
  ]
})
export class AppModule {}
