import { Controller, Get, Post, Body, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdemServico } from './ordem-servico.entity';
import { Equipamento } from '../equipamento/equipamento.entity';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CreateOsDto } from './dto/create-os.dto';

@ApiTags('Ordem de Serviço')
@Controller('os')
export class OrdemServicoController {
  constructor(
    @InjectRepository(OrdemServico) private readonly repo: Repository<OrdemServico>,
    @InjectRepository(Equipamento) private readonly eqRepo: Repository<Equipamento>,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Listar ordens de serviço' })
  async list() {
    return this.repo.find({ relations: ['equipamento'], take: 50 });
  }

  @Post()
  @ApiOperation({ summary: 'Criar ordem de serviço' })
  async create(@Body() dto: CreateOsDto) {
    const equipamento = await this.eqRepo.findOneBy({ id: dto.equipamento_id as any });
    if (!equipamento) throw new BadRequestException('Equipamento não encontrado');
    const os = this.repo.create({ titulo: dto.titulo, equipamento });
    return this.repo.save(os);
  }
}
