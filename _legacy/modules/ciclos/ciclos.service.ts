import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Ciclo } from './entities/ciclo.entity';
import { CreateCicloDto } from './dto/create-ciclo.dto';
import { UpdateCicloDto } from './dto/update-ciclo.dto';

@Injectable()
export class CiclosService {
  constructor(@InjectRepository(Ciclo) private readonly repo: Repository<Ciclo>) {}

  private addDays(base: Date, days: number): Date {
    const d = new Date(base);
    d.setDate(d.getDate() + days);
    return d;
  }

  private calcProxima(ultima: Date | null, periodDias: number): Date {
    const base = ultima ?? new Date();
    return this.addDays(base, periodDias);
  }

  async create(dto: CreateCicloDto) {
    const ultima: Date | null = dto.dt_ultima_execucao ? new Date(dto.dt_ultima_execucao) : null;
    const proxima: Date = this.calcProxima(ultima, dto.periodicidade_dias);

    const ciclo = this.repo.create({
      descricao: dto.descricao,
      periodicidade_dias: dto.periodicidade_dias,
      dt_ultima_execucao: ultima,
      dt_proxima_execucao: proxima,
      ativo: dto.ativo ?? true,
    });

    return this.repo.save(ciclo);
  }

  findAll() {
    return this.repo.find({ order: { dt_proxima_execucao: 'ASC' } });
  }

  async findOne(id: number) {
    const c = await this.repo.findOne({ where: { id } });
    if (!c) throw new NotFoundException('Ciclo não encontrado');
    return c;
  }

  async proximos(dias = 30) {
    const now = new Date();
    const fim = this.addDays(now, dias);
    return this.repo.find({
      where: { ativo: true, dt_proxima_execucao: Between(now, fim) },
      order: { dt_proxima_execucao: 'ASC' },
    });
  }

  async update(id: number, dto: UpdateCicloDto) {
    const ciclo = await this.findOne(id);

    if (dto.descricao !== undefined) ciclo.descricao = dto.descricao;
    if (dto.periodicidade_dias !== undefined) ciclo.periodicidade_dias = dto.periodicidade_dias;
    if (dto.ativo !== undefined) ciclo.ativo = dto.ativo;

    if (dto.dt_ultima_execucao !== undefined) {
      ciclo.dt_ultima_execucao = dto.dt_ultima_execucao ? new Date(dto.dt_ultima_execucao) : null;
    }

    if (dto.dt_ultima_execucao !== undefined || dto.periodicidade_dias !== undefined) {
      const ultima = ciclo.dt_ultima_execucao ?? null;
      const period = ciclo.periodicidade_dias;
      ciclo.dt_proxima_execucao = this.calcProxima(ultima, period);
    }

    return this.repo.save(ciclo);
  }

  async remove(id: number) {
    const ciclo = await this.findOne(id);
    await this.repo.remove(ciclo);
    return { ok: true };
  }

  async executar(id: number, data?: string) {
    const ciclo = await this.findOne(id);
    const efetiva: Date = data ? new Date(data) : new Date();
    ciclo.dt_ultima_execucao = efetiva;
    ciclo.dt_proxima_execucao = this.calcProxima(efetiva, ciclo.periodicidade_dias);
    return this.repo.save(ciclo);
  }
}
