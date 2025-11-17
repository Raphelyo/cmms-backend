import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CustosService } from './custos.service';
import { CreateCustoDto } from './dto/create-custo.dto';

@Controller('ordens/:osId/custos')
export class CustosController {
  constructor(private readonly service: CustosService) {}

  @Post()
  add(@Param('osId', ParseIntPipe) osId: number, @Body() dto: CreateCustoDto) {
    return this.service.add(osId, dto);
  }

  @Get()
  list(@Param('osId', ParseIntPipe) osId: number) {
    return this.service.list(osId);
  }

  @Delete(':id')
  remove(@Param('osId', ParseIntPipe) osId: number, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(osId, id);
  }
}
