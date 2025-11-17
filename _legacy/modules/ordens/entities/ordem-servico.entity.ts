import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Equipamento } from '../../equipamentos/entities/equipamento.entity';

export enum StatusOrdem {
  ABERTA = 'aberta',
  EM_ANDAMENTO = 'em_andamento',
  AGUARDANDO = 'aguardando',
  FECHADA = 'fechada',
  CANCELADA = 'cancelada',
}

@Entity('ordens_servico')
export class OrdemServico {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'codigo_os', type: 'varchar', length: 30, unique: true })
  codigo_os: string;

  @Column({ type: 'text' })
  descricao: string;

  @Column({
    type: 'enum',
    enum: StatusOrdem,
    default: StatusOrdem.ABERTA,
  })
  status: StatusOrdem;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dt_criacao: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  dt_atualizacao: Date;

  @ManyToOne(() => Equipamento, { nullable: true })
  @JoinColumn({ name: 'equipamento_id' })
  equipamento: Equipamento;
}
