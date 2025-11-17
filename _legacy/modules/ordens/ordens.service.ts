import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdemServico } from './entities/ordem-servico.entity';
import { CreateOrdemDto } from './dto/create-ordem.dto';
import { UpdateOrdemDto } from './dto/update-ordem.dto';

@Injectable()
export class OrdensService {
  constructor(
    @InjectRepository(OrdemServico)
    private readonly repo: Repository<OrdemServico>,
  ) {}

  async create(dto: CreateOrdemDto) {
    const ordem = this.repo.create(dto);
    return this.repo.save(ordem);
  }

  async findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const ordem = await this.repo.findOne({ where: { id } });
    if (!ordem) throw new NotFoundException(`Ordem ${id} não encontrada`);
    return ordem;
  }

  async update(id: number, dto: UpdateOrdemDto) {
    const ordem = await this.findOne(id);
    Object.assign(ordem, dto);
    return this.repo.save(ordem);
  }

  async remove(id: number) {
    const ordem = await this.findOne(id);
    return this.repo.remove(ordem);
  }

  async resumoById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  async resumoByCodigo(codigo_os: string) {
    return this.repo.findOne({ where: { codigo_os } });
  }
}
