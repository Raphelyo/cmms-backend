export class CreateUsuarioDto {
  nome!: string;
  role!: 'Operacional' | 'Gestão' | 'Terceiro';
}
