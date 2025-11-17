import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, RoleUsuario } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<RoleUsuario[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required || required.length === 0) return true;

    // Placeholder: usa header simples até termos sessão/usuário real.
    const req = context.switchToHttp().getRequest();
    const role = (req.headers['x-user-role'] as string | undefined) as RoleUsuario | undefined;

    if (!role || !required.includes(role)) {
      throw new ForbiddenException('Role não autorizada para esta ação.');
    }
    return true;
  }
}
