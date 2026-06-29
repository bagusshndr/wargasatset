import { Module } from '@nestjs/common';
import { UserService } from '../../../libs/services/src/users/providers/user.service';

@Module({
  providers: [UserService],
  exports: [UserService]
})
export class UsersModule {}
