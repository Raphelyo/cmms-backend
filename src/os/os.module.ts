import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OS } from './os.entity';
import { OSService } from './os.service';
import { OSController } from './os.controller';
import { Equipamento } from '../equipamentos/equipamento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OS, Equipamento])],
  providers: [OSService],
  controllers: [OSController],
})
export class OSModule {}
