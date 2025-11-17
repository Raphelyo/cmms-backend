import { IsBoolean, IsDateString, IsIn, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class CreateEquipamentoDto {
  @IsString() @Length(1,50)
  patrimonio: string;

  @IsString()
  descricao: string;

  @IsOptional() @IsString() @MaxLength(120)
  modelo?: string;

  @IsOptional() @IsString() @MaxLength(120)
  num_serie?: string;

  @IsOptional() @IsString() @MaxLength(120)
  fabricante?: string;

  @IsOptional() @IsString() @MaxLength(120)
  localizacao?: string;

  @IsOptional() @IsIn(['baixa','média','alta'])
  criticidade?: 'baixa'|'média'|'alta';

  @IsOptional() @IsBoolean()
  status?: boolean;

  @IsOptional() @IsDateString()
  dt_aquisicao?: string;
}

