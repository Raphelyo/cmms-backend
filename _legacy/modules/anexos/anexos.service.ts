import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { promises as fs } from 'fs';
import * as path from 'path';

import { Anexo } from './entities/anexo.entity';
import { OrdemServico } from '../ordens/entities/ordem-servico.entity';

@Injectable()
export class AnexosService {
  private baseDir = process.env.UPLOAD_DIR || 'uploads/anexos';

  constructor(
    @InjectRepository(Anexo) private repo: Repository<Anexo>,
    @InjectRepository(OrdemServico) private osRepo: Repository<OrdemServico>,
  ) {}

  private async ensureDir(dir: string) {
    await fs.mkdir(dir, { recursive: true });
  }

  async add(osId: number, file: Express.Multer.File, categoria?: Anexo['categoria']) {
    if (!file) throw new BadRequestException('Arquivo é obrigatório');

    const os = await this.osRepo.findOne({ where: { id: osId } });
    if (!os) throw new NotFoundException('OS não encontrada');

    const folderName = os.codigo_os || String(osId);
    const destFolder = path.join(this.baseDir, folderName);
    await this.ensureDir(destFolder);

    const safeName = file.originalname.replace(/[^\w.\-]+/g, '_');
    const finalName = `${Date.now()}_${safeName}`;
    const finalPath = path.join(destFolder, finalName);
    const relPath = path.relative(process.cwd(), finalPath);

    if ((file as any).buffer) {
      await fs.writeFile(finalPath, (file as any).buffer);
    } else if ((file as any).path) {
      await fs.rename((file as any).path, finalPath);
    } else {
      throw new BadRequestException('Arquivo inválido (sem buffer ou caminho)');
    }

    const anexo = this.repo.create({
      os,
      nome_arquivo: file.originalname,
      caminho: relPath.replace(/\\/g, '/'),
      tipo_mime: file.mimetype,
      tamanho_bytes: String(file.size),
      categoria,
    });
    return this.repo.save(anexo);
  }

  async list(osId: number) {
    const os = await this.osRepo.findOne({ where: { id: osId } });
    if (!os) throw new NotFoundException('OS não encontrada');
    return this.repo.find({ where: { os: { id: osId } } });
  }

  async getFile(osId: number, id: number) {
    const anexo = await this.repo.findOne({ where: { id }, relations: ['os'] });
    if (!anexo || anexo.os.id !== osId) throw new NotFoundException('Anexo não encontrado para esta OS');
    const abs = path.isAbsolute(anexo.caminho)
      ? anexo.caminho
      : path.join(process.cwd(), anexo.caminho);
    return { anexo, abs };
  }

  async remove(osId: number, id: number) {
    const { anexo, abs } = await this.getFile(osId, id);
    try {
      await fs.unlink(abs);
    } catch {}
    await this.repo.remove(anexo);
    return { deleted: true };
  }

  // === Suporte ao viewer: busca por ID sem exigir osId ===
  async getFileForViewer(id: number) {
    const anexo = await this.repo.findOne({ where: { id }, relations: ['os'] });
    if (!anexo) throw new NotFoundException('Anexo não encontrado');
    const abs = path.isAbsolute(anexo.caminho)
      ? anexo.caminho
      : path.join(process.cwd(), anexo.caminho);
    return { anexo, abs };
  }
}
