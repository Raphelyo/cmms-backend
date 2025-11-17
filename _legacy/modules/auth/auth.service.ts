import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async validateUser(email: string, senha: string) {
    const user = await this.users.findByEmail(email, true);
    if (!user || !user.ativo) throw new UnauthorizedException('Credenciais inválidas');

    const ok = await this.users.checkPassword(senha, user.hash_senha);
    if (!ok) throw new UnauthorizedException('Credenciais inválidas');

    return user;
  }

  async login(email: string, senha: string) {
    const user = await this.validateUser(email, senha);
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role?.nome ?? null,
    };
    const access_token = await this.jwt.signAsync(payload);
    return { access_token, user: this.users.sanitize(user) };
  }
}
