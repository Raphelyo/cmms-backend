import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
export type RoleUsuario = 'Operacional' | 'Gestão' | 'Terceiro';

export const Roles = (...roles: RoleUsuario[]) => SetMetadata(ROLES_KEY, roles);
