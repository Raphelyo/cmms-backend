import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { OS as OrdemServico } from './os.entity';

export enum TipoItem { PECA='PECA', SERVICO='SERVICO' }

@Entity('os_itens')
export class OSItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'os_id', type: 'uuid' })
  osId!: string;

  @ManyToOne(() => OrdemServico, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'os_id' })
  os!: OrdemServico;

  @Column({ type: 'enum', enum: TipoItem, enumName: 'tipo_item' })
  tipo!: TipoItem;

  @Column({ type: 'varchar', length: 240 })
  descricao!: string;

  @Column({ type: 'numeric', precision: 12, scale: 3 })
  qtd!: string; // manter string para precisão

  @Column({ name: 'valor_unit', type: 'numeric', precision: 12, scale: 2 })
  valorUnit!: string;

  @Column({ type: 'numeric', precision: 14, scale: 2 })
  total!: string; // coluna gerada
  @CreateDateColumn({ name: 'criado_em', type: 'timestamptz' })
  criadoEm!: Date;
}
