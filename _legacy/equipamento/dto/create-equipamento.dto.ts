import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEquipamentoDto {
  @ApiProperty({ example: 'Autoclave A-12' })
  @IsString() @Length(1,120)
  nome: string;
}
