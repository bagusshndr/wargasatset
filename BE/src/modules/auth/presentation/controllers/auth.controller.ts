import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from '../../application/auth.service';
import { LoginDto } from '../../application/dto/login.dto';
import { RegisterDto } from '../../application/dto/register.dto';
import { SelectAccessDto } from '../../application/dto/select-access.dto';
import { Public } from '../../../../shared/presentation/decorators/public.decorator';
import { CurrentUser } from '../../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../../shared/application/interfaces/authenticated-user.interface';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get('me')
  me(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.me(user);
  }

  @Get('accesses')
  accesses(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.accesses(user);
  }

  @Post('select-access')
  selectAccess(@CurrentUser() user: AuthenticatedUser, @Body() dto: SelectAccessDto) {
    return this.authService.selectAccess(user, dto);
  }
}
