import { IsBoolean, IsDateString, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateCicloDto {
  @IsString()
  descricao: string;

  @IsInt()
  @Min(1)
  periodicidade_dias: number;

  @IsOptional()
  @IsDateString()
  dt_ultima_execucao?: string;

  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}
