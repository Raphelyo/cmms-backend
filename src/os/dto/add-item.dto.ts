import { IsEnum, IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength } from 'class-validator';
import { TipoItem } from '../os-item.entity';

export class AddItemDto {
  @IsEnum(TipoItem) tipo!: TipoItem;
  @IsString() @IsNotEmpty() @MaxLength(240) descricao!: string;
  @IsNumber({ maxDecimalPlaces: 3 }) @IsPositive() qtd!: number;
  @IsNumber({ maxDecimalPlaces: 2 }) @IsPositive() valorUnit!: number;
}
