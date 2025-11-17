import { IsEmail, IsOptional, IsString, Length } from 'class-validator';

export class RegisterDto {
  @IsString() @Length(2, 120)
  nome: string;

  @IsEmail()
  email: string;

  @IsString() @Length(6, 100)
  senha: string;

  @IsOptional()
  role_id?: string | number;
}
