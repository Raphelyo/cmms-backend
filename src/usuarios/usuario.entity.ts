import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

export type Role = 'Operacional' | 'Gestão' | 'Terceiro';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120, nullable: true })
  nome!: string;

  @Index()
  @Column({ length: 20, default: 'Gestão' })
  role!: Role;

  @Column({ length: 120, nullable: true })
  empresaTerceira!: string;
}
