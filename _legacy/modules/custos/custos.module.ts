import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustosService } from './custos.service';
import { CustosController } from './custos.controller';
import { CustosCodigoController } from './custos-codigo.controller';
import { Custo } from './entities/custo.entity';
import { OrdemServico } from '../ordens/entities/ordem-servico.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Custo, OrdemServico])],
  controllers: [CustosController, CustosCodigoController],
  providers: [CustosService],
})
export class CustosModule {}
