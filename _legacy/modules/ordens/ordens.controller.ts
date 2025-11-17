import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { OrdensService } from './ordens.service';
import { CreateOrdemDto } from './dto/create-ordem.dto';
import { UpdateOrdemDto } from './dto/update-ordem.dto';

@Controller('ordens')
export class OrdensController {
  constructor(private readonly service: OrdensService) {}

  @Post()
  create(@Body() dto: CreateOrdemDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOrdemDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Get('resumo/id/:id')
  resumoById(@Param('id', ParseIntPipe) id: number) {
    return this.service.resumoById(id);
  }

  @Get('resumo/codigo/:codigo_os')
  resumoByCodigo(@Param('codigo_os') codigo_os: string) {
    return this.service.resumoByCodigo(codigo_os);
  }
}
