import { Module } from '@nestjs/common';
import { UserService } from './application/user.service';
import { UsersController } from './presentation/controllers/users.controller';

@Module({
  providers: [UserService],
  controllers: [UsersController],
  exports: [UserService]
})
export class UsersModule {}
