import { Controller, Get, UseGuards } from '@nestjs/common';
import { SupervisorGuard } from '../common/guards/supervisor.guard';

@Controller('usuarios/roles')
@UseGuards(SupervisorGuard)
export class RolesController {
  @Get()
  list() {
    return ['Operacional','Gestão','Terceiro'];
  }
}
