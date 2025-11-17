import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('ciclos')
export class Ciclo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  descricao: string;

  @Column({ type: 'int' })
  periodicidade_dias: number;

  @Column({ type: 'timestamp' })
  dt_proxima_execucao: Date;

  @Column({ type: 'timestamp', nullable: true })
  dt_ultima_execucao: Date | null;

  @Column({ type: 'boolean', default: true })
  ativo: boolean;
}
