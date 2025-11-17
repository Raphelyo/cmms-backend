import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { OSService } from './os.service';
import { SupervisorGuard } from '../common/guards/supervisor.guard';

@UseGuards(SupervisorGuard)
@Controller('os')
export class OSController {
  constructor(private service: OSService) {}

  @Post('por-tag')
  criarPorTag(@Body() body: { tag: string; descricao?: string; solicitante?: string; prioridade?: string }) {
    return this.service.criarPorTag(body);
  }
}
