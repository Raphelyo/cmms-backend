import { IsInt, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOsDto {
  @ApiProperty({ example: 'Troca de filtro' })
  @IsString() @Length(1,150)
  titulo: string;

  @ApiProperty({ example: 1, description: 'ID do equipamento' })
  @IsInt()
  equipamento_id: number;
}
