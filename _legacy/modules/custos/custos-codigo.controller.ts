import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CustosService } from './custos.service';
import { CreateCustoDto } from './dto/create-custo.dto';

@Controller('custos')
export class CustosCodigoController {
  constructor(private readonly service: CustosService) {}

  @Post('por-codigo/:codigo_os')
  addByCodigo(@Param('codigo_os') codigo_os: string, @Body() dto: CreateCustoDto) {
    return this.service.addByCodigo(codigo_os, dto);
  }

  @Get('por-codigo/:codigo_os')
  listByCodigo(@Param('codigo_os') codigo_os: string) {
    return this.service.listByCodigo(codigo_os);
  }

  @Delete('por-codigo/:codigo_os/:id')
  removeByCodigo(@Param('codigo_os') codigo_os: string, @Param('id', ParseIntPipe) id: number) {
    return this.service.removeByCodigo(codigo_os, id);
  }
}
