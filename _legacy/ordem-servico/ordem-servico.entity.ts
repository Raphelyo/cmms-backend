import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Equipamento } from '../equipamento/equipamento.entity';

@Entity({ name: 'ordem_servico' })
export class OrdemServico {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  titulo: string;

  @ManyToOne(() => Equipamento, (eq) => eq.ordens, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'equipamento_id' })
  equipamento: Equipamento;
}
