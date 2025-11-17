import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { OS } from './os.entity';
import { Equipamento } from '../equipamentos/equipamento.entity';
import { OSPrioridade } from './enums/os-prioridade.enum';

@Injectable()
export class OSService {
  constructor(
    @InjectRepository(OS) private osRepo: Repository<OS>,
    @InjectRepository(Equipamento) private eqRepo: Repository<Equipamento>,
  ) {}

  async criarPorTag(input: { tag: string; descricao?: string; solicitante?: string; prioridade?: string }) {
    const tag = (input.tag || '').trim();
    if (!tag) throw new NotFoundException('TAG não informada');

    const eq = await this.eqRepo.findOne({ where: { tag: ILike(tag) } });
    if (!eq) throw new NotFoundException(`Equipamento com TAG '${tag}' não encontrado`);

    const prioridadeConvertida =
      (input.prioridade?.toUpperCase() as OSPrioridade) || OSPrioridade.MEDIA;

    const os = this.osRepo.create({
      equipamento: eq,
      descricao: input.descricao ?? null,
      prioridade: prioridadeConvertida,
      titulo: `OS para ${eq.nome}`,
    });

    return this.osRepo.save(os);
  }
}
