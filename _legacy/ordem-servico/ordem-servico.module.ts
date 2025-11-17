import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdemServico } from './ordem-servico.entity';
import { Equipamento } from '../equipamento/equipamento.entity';
import { OrdemServicoController } from './ordem-servico.controller';

@Module({
  imports: [TypeOrmModule.forFeature([OrdemServico, Equipamento])],
  controllers: [OrdemServicoController],
  exports: [TypeOrmModule],
})
export class OrdemServicoModule {}
