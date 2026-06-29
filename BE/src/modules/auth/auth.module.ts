import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from '../../../libs/services/src/auth/providers/auth.service';

@Module({
  imports: [JwtModule.register({})],
  providers: [AuthService],
  exports: [AuthService, JwtModule]
})
export class AuthModule {}
