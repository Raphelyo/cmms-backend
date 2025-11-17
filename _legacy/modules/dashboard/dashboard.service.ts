import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { OrdemServico, StatusOrdem } from '../ordens/entities/ordem-servico.entity';
import { Ciclo } from '../ciclos/entities/ciclo.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(OrdemServico)
    private readonly ordemRepo: Repository<OrdemServico>,
    @InjectRepository(Ciclo)
    private readonly cicloRepo: Repository<Ciclo>,
  ) {}

  async getResumo() {
    const totalOrdens = await this.ordemRepo.count();
    const abertas = await this.ordemRepo.count({ where: { status: StatusOrdem.ABERTA } });
    const emAndamento = await this.ordemRepo.count({ where: { status: StatusOrdem.EM_ANDAMENTO } });
    const fechadas = await this.ordemRepo.count({ where: { status: StatusOrdem.FECHADA } });

    const proximos30dias = await this.cicloRepo.count({
      where: { dt_proxima_execucao: Between(new Date(), this.addDays(30)) },
    });

    const proximos90dias = await this.cicloRepo.count({
      where: { dt_proxima_execucao: Between(new Date(), this.addDays(90)) },
    });

    return {
      ordens: { total: totalOrdens, abertas, emAndamento, fechadas },
      ciclos: { proximos30dias, proximos90dias },
    };
  }

  private addDays(days: number) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d;
  }
}
