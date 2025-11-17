import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Custo } from './entities/custo.entity';
import { CreateCustoDto } from './dto/create-custo.dto';
import { OrdemServico } from '../ordens/entities/ordem-servico.entity';

@Injectable()
export class CustosService {
  constructor(
    @InjectRepository(Custo) private repo: Repository<Custo>,
    @InjectRepository(OrdemServico) private osRepo: Repository<OrdemServico>,
  ) {}

  // ============================
  // MÉTODOS POR ID (rotas aninhadas /ordens/:osId/custos)
  // ============================
  async add(osId: number, dto: CreateCustoDto) {
    const os = await this.osRepo.findOne({ where: { id: osId } });
    if (!os) throw new NotFoundException('OS não encontrada');

    if (dto.quantidade <= 0) throw new BadRequestException('quantidade deve ser > 0');
    if (dto.valor_unit < 0) throw new BadRequestException('valor_unit não pode ser negativo');

    const c = this.repo.create({
      os,
      tipo: dto.tipo,
      descricao: dto.descricao,
      quantidade: String(dto.quantidade),
      valor_unit: String(dto.valor_unit),
      impostos: dto.impostos !== undefined ? String(dto.impostos) : undefined,
    });
    return this.repo.save(c);
  }

  async list(osId: number) {
    const os = await this.osRepo.findOne({ where: { id: osId } });
    if (!os) throw new NotFoundException('OS não encontrada');
    return this.repo.find({ where: { os: { id: osId } } });
  }

  async remove(osId: number, id: number) {
    const c = await this.repo.findOne({ where: { id }, relations: ['os'] });
    if (!c || c.os.id !== osId) throw new NotFoundException('Custo não encontrado para esta OS');
    await this.repo.remove(c);
    return { deleted: true };
  }

  // ============================
  // MÉTODOS POR codigo_os (rotas /custos/por-codigo/:codigo_os)
  // ============================
  private async findOsByCodigo(codigo_os: string) {
    const os = await this.osRepo.findOne({ where: { codigo_os } });
    if (!os) throw new NotFoundException('OS não encontrada (codigo_os)');
    return os;
  }

  async addByCodigo(codigo_os: string, dto: CreateCustoDto) {
    const os = await this.findOsByCodigo(codigo_os);

    if (dto.quantidade <= 0) throw new BadRequestException('quantidade deve ser > 0');
    if (dto.valor_unit < 0) throw new BadRequestException('valor_unit não pode ser negativo');

    const c = this.repo.create({
      os,
      tipo: dto.tipo,
      descricao: dto.descricao,
      quantidade: String(dto.quantidade),
      valor_unit: String(dto.valor_unit),
      impostos: dto.impostos !== undefined ? String(dto.impostos) : undefined,
    });
    return this.repo.save(c);
  }

  async listByCodigo(codigo_os: string) {
    const os = await this.findOsByCodigo(codigo_os);
    return this.repo.find({ where: { os: { id: os.id } } });
  }

  async removeByCodigo(codigo_os: string, id: number) {
    const os = await this.findOsByCodigo(codigo_os);
    const c = await this.repo.findOne({ where: { id }, relations: ['os'] });
    if (!c || c.os.id !== os.id) throw new NotFoundException('Custo não encontrado para esta OS (codigo_os)');
    await this.repo.remove(c);
    return { deleted: true };
  }
}
