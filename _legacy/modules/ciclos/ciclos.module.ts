import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CiclosService } from './ciclos.service';
import { CiclosController } from './ciclos.controller';
import { Ciclo } from './entities/ciclo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ciclo])],
  controllers: [CiclosController],
  providers: [CiclosService],
})
export class CiclosModule {
  constructor() {
    console.log('>>> CiclosModule carregado');
  }
}
