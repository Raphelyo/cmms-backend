import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('api/usuarios')
export class UsuariosController {
  constructor(private readonly service: UsuariosService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(
    @Body('nome') nome: string,
    @Body('role') role?: 'Operacional' | 'Gestão' | 'Terceiro',
  ) {
    return this.service.create(nome, role || 'Gestão');
  }
}
