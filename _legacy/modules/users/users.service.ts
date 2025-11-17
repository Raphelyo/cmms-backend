import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Usuario) private readonly users: Repository<Usuario>,
  ) {}

  async findByEmail(email: string, withRole = false) {
    return this.users.findOne({ where: { email }, relations: withRole ? ['role'] : [] });
  }

  async findById(id: string, withRole = false) {
    return this.users.findOne({ where: { id }, relations: withRole ? ['role'] : [] });
  }

  sanitize(user: Usuario) {
    const { hash_senha, ...safe } = user as any;
    return safe;
  }

  async create(nome: string, email: string, senha: string, role_id?: string | number | null) {
    const exists = await this.findByEmail(email);
    if (exists) throw new ConflictException('E-mail já cadastrado');

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(senha, salt);

    const u = this.users.create({
      nome,
      email,
      hash_senha: hash,
      ativo: true,
      role_id: role_id ? String(role_id) : null,
    });
    const saved = await this.users.save(u);
    return this.sanitize(saved);
  }

  async checkPassword(plain: string, hash: string) {
    return bcrypt.compare(plain, hash);
  }
}
