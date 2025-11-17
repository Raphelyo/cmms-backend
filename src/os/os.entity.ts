import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { OSPrioridade } from './enums/os-prioridade.enum';
import { Equipamento } from '../equipamentos/equipamento.entity';

@Entity('os')
export class OS {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Equipamento, { nullable: false })
  @JoinColumn({ name: 'equipamento_id' })
  equipamento!: Equipamento;

  @Column({ length: 255 })
  titulo!: string;

  @Column({ type: 'text', nullable: true })
  descricao!: string | null;

  @Column({
    type: 'enum',
    enum: OSPrioridade,
    enumName: 'os_prioridade_enum',
    default: OSPrioridade.MEDIA,
  })
  prioridade!: OSPrioridade;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm!: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm!: Date;
}
