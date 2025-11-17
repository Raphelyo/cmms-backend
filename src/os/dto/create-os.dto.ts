import { Prioridade } from '../../common/enums/prioridade.enum';

export class CreateOSDto {
  equipamentoId!: string;
  titulo?: string;
  descricao?: string;
  prioridade?: Prioridade;
  previstaInicio?: string; // ISO
  previstaFim?: string;    // ISO
  custos?: Array<{ tipo: string; valor: number; obs?: string }>;
}
