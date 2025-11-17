import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipamento } from './entities/equipamento.entity';
import { CreateEquipamentoDto } from './dto/create-equipamento.dto';
import { UpdateEquipamentoDto } from './dto/update-equipamento.dto';

@Injectable()
export class EquipamentosService {
  constructor(@InjectRepository(Equipamento) private repo: Repository<Equipamento>) {}

  create(dto: CreateEquipamentoDto) {
    const e = this.repo.create(dto);
    return this.repo.save(e);
  }

  findAll() { return this.repo.find(); }

  async findOne(id: number) {
    const e = await this.repo.findOne({ where: { id } });
    if (!e) throw new NotFoundException('Equipamento não encontrado');
    return e;
  }

  async update(id: number, dto: UpdateEquipamentoDto) {
    const e = await this.findOne(id);
    Object.assign(e, dto);
    return this.repo.save(e);
  }

  async remove(id: number) {
    const e = await this.findOne(id);
    await this.repo.remove(e);
    return { deleted: true };
  }
}




