import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Usuario } from './usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(@InjectRepository(Usuario) private repo: Repository<Usuario>) {}

  findAll() {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  create(nome: string, role: Usuario['role']) {
    const u = this.repo.create({ nome, role });
    return this.repo.save(u);
  }
}
