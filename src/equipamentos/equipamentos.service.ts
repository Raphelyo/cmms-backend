import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Equipamento } from './equipamento.entity';

@Injectable()
export class EquipamentosService {
  constructor(
    @InjectRepository(Equipamento) private readonly repo: Repository<Equipamento>,
  ) {}

  async search(q: string, limit: number) {
    if (!q) return [];
    return this.repo.find({
      where: [
        { tag: ILike(`%${q}%`) },
        { nome: ILike(`%${q}%`) },
        { setor: ILike(`%${q}%`) },
      ],
      take: Math.max(1, Math.min(limit || 10, 50)),
      order: { nome: 'ASC' },
    });
  }
}
