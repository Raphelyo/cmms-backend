import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Equipamento } from './equipamento.entity';
import { EquipamentosService } from './equipamentos.service';
import { EquipamentosController } from './equipamentos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Equipamento])],
  providers: [EquipamentosService],
  controllers: [EquipamentosController],
  exports: [TypeOrmModule],
})
export class EquipamentosModule {}
