import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class SupervisorGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest();
    const header = req.headers['x-supervisor-password'];
    if (!header || header !== process.env.SUPERVISOR_PASSWORD) {
      throw new UnauthorizedException('Supervisor password missing or invalid');
    }
    return true;
  }
}
