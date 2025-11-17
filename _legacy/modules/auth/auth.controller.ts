import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly users: UsersService,
  ) {}

  // Registro básico (depois restringimos por role Admin)
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.users.create(dto.nome, dto.email, dto.senha, dto.role_id);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto.email, dto.senha);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async profile(@Req() req: any) {
    // req.user vem do JWT Strategy: { sub, email, role }
    const u = await this.users.findById(req.user.sub, true);
    return this.users.sanitize(u!);
  }
}
