import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

export type Criticidade = 'P1' | 'P2' | 'P3';

@Entity('equipamentos')
export class Equipamento {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column({ length: 120 })
  nome!: string;

  @Index({ unique: true })
  @Column({ length: 64 })
  tag!: string; // patrimônio

  @Index()
  @Column({ type: 'varchar', length: 80, nullable: true })
  setor!: string | null;

  @Column({ type: 'varchar', length: 2, default: 'P3' })
  criticidade!: Criticidade;
}
