import { PartialType, OmitType } from '@nestjs/mapped-types';
import { IsDateString, IsOptional } from 'class-validator';
import { CreateCicloDto } from './create-ciclo.dto';

export class UpdateCicloDto extends PartialType(
  OmitType(CreateCicloDto, ['dt_ultima_execucao'] as const),
) {
  @IsOptional()
  @IsDateString()
  dt_ultima_execucao?: string | null;
}
