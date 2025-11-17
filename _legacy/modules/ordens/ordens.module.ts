import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdensService } from './ordens.service';
import { OrdensController } from './ordens.controller';
import { OrdemServico } from './entities/ordem-servico.entity';
import { Custo } from '../custos/entities/custo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrdemServico, Custo])],
  controllers: [OrdensController],
  providers: [OrdensService],
})
export class OrdensModule {}
