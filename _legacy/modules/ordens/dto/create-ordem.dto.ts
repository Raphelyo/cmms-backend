import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { StatusOrdem } from '../entities/ordem-servico.entity';

export class CreateOrdemDto {
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @IsEnum(StatusOrdem)
  @IsOptional()
  status?: StatusOrdem;

  @IsOptional()
  equipamento_id?: number;
}
