import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Equipamento } from './equipamento.entity';
import { EquipamentoController } from './equipamento.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Equipamento])],
  controllers: [EquipamentoController],
  exports: [TypeOrmModule],
})
export class EquipamentoModule {}
