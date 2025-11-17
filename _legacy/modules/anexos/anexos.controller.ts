import {
  Controller, Post, Get, Delete, Param, ParseIntPipe, UploadedFile,
  UseInterceptors, Body, Res, HttpStatus, BadRequestException
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import type { Response } from 'express';
import * as path from 'path';
import { AnexosService } from './anexos.service';

const allowedMimes = ['application/pdf', 'image/png', 'image/jpeg'];
function fileFilter(req: any, file: Express.Multer.File, cb: (error: any, acceptFile: boolean) => void) {
  if (!allowedMimes.includes(file.mimetype)) {
    return cb(new BadRequestException('Tipo de arquivo não permitido (PDF, PNG, JPG)'), false);
  }
  cb(null, true);
}

const upload = {
  storage: memoryStorage(),
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
};

@Controller('ordens/:osId/anexos')
export class AnexosController {
  constructor(private readonly service: AnexosService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', upload))
  async upload(
    @Param('osId', ParseIntPipe) osId: number,
    @UploadedFile() file: Express.Multer.File,
    @Body('categoria') categoria?: 'nf_servico'|'nf_peca'|'laudo'|'foto'|'outro',
  ) {
    return this.service.add(osId, file, categoria);
  }

  @Get()
  list(@Param('osId', ParseIntPipe) osId: number) {
    return this.service.list(osId);
  }

  @Get(':id/download')
  async download(
    @Param('osId', ParseIntPipe) osId: number,
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    const { anexo, abs } = await this.service.getFile(osId, id);
    res.setHeader('Content-Type', anexo.tipo_mime);
    res.setHeader('Content-Disposition', `attachment; filename="${path.basename(anexo.nome_arquivo)}"`);
    return res.status(HttpStatus.OK).sendFile(abs);
  }

  @Delete(':id')
  remove(@Param('osId', ParseIntPipe) osId: number, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(osId, id);
  }
}
