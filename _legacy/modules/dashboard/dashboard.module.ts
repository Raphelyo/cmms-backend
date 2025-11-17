import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { OrdemServico } from '../ordens/entities/ordem-servico.entity';
import { Custo } from '../custos/entities/custo.entity';
import { Ciclo } from '../ciclos/entities/ciclo.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrdemServico, Custo, Ciclo]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
