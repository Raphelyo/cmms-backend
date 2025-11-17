import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OrdemServico } from '../../ordens/entities/ordem-servico.entity';

@Entity({ name: 'custos_os' })
export class Custo {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @ManyToOne(() => OrdemServico, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'os_id' })
  os: OrdemServico;

  @Column({ type: 'enum', enum: ['mao_obra','peca','terceiro','outros'] })
  tipo: 'mao_obra'|'peca'|'terceiro'|'outros';

  @Column({ type: 'text', nullable: true })
  descricao?: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, default: 1 })
  quantidade: string;

  @Column({ type: 'numeric', precision: 14, scale: 2 })
  valor_unit: string;

  @Column({ type: 'numeric', precision: 14, scale: 2, nullable: true })
  impostos?: string;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  dt_lancamento: string;
}
