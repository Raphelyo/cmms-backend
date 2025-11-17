import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateCustoDto {
  @IsEnum(['mao_obra','peca','terceiro','outros'] as any)
  tipo: 'mao_obra'|'peca'|'terceiro'|'outros';

  @IsOptional() @IsString()
  descricao?: string;

  @IsNumber() @Min(0.01)
  quantidade: number;

  @IsNumber() @Min(0.0)
  valor_unit: number;

  @IsOptional() @IsNumber()
  impostos?: number;
}
