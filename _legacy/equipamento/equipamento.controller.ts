import { Controller, Get, Post, Body } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipamento } from './equipamento.entity';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CreateEquipamentoDto } from './dto/create-equipamento.dto';

@ApiTags('Equipamentos')
@Controller('equipamentos')
export class EquipamentoController {
  constructor(@InjectRepository(Equipamento) private readonly repo: Repository<Equipamento>) {}

  @Get()
  @ApiOperation({ summary: 'Listar equipamentos' })
  async list() {
    return this.repo.find({ take: 50 });
  }

  @Post()
  @ApiOperation({ summary: 'Criar equipamento' })
  async create(@Body() dto: CreateEquipamentoDto) {
    const e = this.repo.create(dto);
    return this.repo.save(e);
  }
}
