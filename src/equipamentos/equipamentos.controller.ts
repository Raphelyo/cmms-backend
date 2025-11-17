import { Controller, Get, Query } from '@nestjs/common';
import { EquipamentosService } from './equipamentos.service';

@Controller('equipamentos')
export class EquipamentosController {
  constructor(private readonly service: EquipamentosService) {}

  @Get()
  async search(@Query('q') q?: string, @Query('limit') limitStr?: string) {
    const limit = Math.max(1, Math.min(parseInt(limitStr || '10', 10) || 10, 50));
    return this.service.search((q || '').trim(), limit);
  }
}
