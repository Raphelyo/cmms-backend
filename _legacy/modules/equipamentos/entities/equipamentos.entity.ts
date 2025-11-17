import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'equipamentos' })
export class Equipamento {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  patrimonio: string;

  @Column({ type: 'text' })
  descricao: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  modelo?: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  num_serie?: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  fabricante?: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  localizacao?: string;

  // enum 'criticidade' existe no banco; mapear como enum string
  @Column({ type: 'enum', enum: ['baixa','média','alta'], default: 'média' })
  criticidade: 'baixa'|'média'|'alta';

  @Column({ type: 'boolean', default: true })
  status: boolean;

  @Column({ type: 'date', nullable: true })
  dt_aquisicao?: string; // YYYY-MM-DD
}

