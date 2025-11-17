import { IsIn, IsOptional, IsString } from 'class-validator';

export const CRITICIDADES = ['P1','P2','P3'] as const;
export type Criticidade = typeof CRITICIDADES[number];

export class CreateEquipamentoDto {
  @IsString()
  nome!: string;

  @IsString()
  tag!: string;

  @IsOptional()
  @IsString()
  setor?: string;

  @IsOptional()
  @IsIn(CRITICIDADES as readonly string[])
  criticidade?: Criticidade;
}
