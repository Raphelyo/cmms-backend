import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnexosService } from './anexos.service';
import { AnexosController } from './anexos.controller';
import { AnexosViewerController } from './anexos-viewer.controller';
import { Anexo } from './entities/anexo.entity';
import { OrdemServico } from '../ordens/entities/ordem-servico.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Anexo, OrdemServico])],
  controllers: [AnexosController, AnexosViewerController],
  providers: [AnexosService],
})
export class AnexosModule {}
