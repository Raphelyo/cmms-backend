import { IsString } from 'class-validator';

export class ChangeStatusDto {
  @IsString()
  status!: string; // aceitamos string; validação fina fica no service
}
