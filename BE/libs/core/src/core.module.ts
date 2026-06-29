import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '../../../src/shared/infrastructure/database/prisma/prisma.module';
import { SharedModule } from '../../../src/shared/shared.module';
import { DatabaseService } from './database/database.service';
import { AppLoggerService } from './logger/logger.service';

@Global()
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, SharedModule],
  providers: [DatabaseService, AppLoggerService],
  exports: [ConfigModule, PrismaModule, SharedModule, DatabaseService, AppLoggerService]
})
export class CoreModule {}

