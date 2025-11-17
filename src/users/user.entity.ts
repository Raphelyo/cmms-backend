import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid') id!: string;

  @Column({ length: 160, unique: true }) email!: string;

  @Column({ length: 120 }) nome!: string;

  @Column({ name: 'password_hash' }) passwordHash!: string;

  @Column({ default: true }) ativo!: boolean;

  @CreateDateColumn({ name: 'criado_em', type: 'timestamptz' }) criadoEm!: Date;

  @UpdateDateColumn({ name: 'atualizado_em', type: 'timestamptz' }) atualizadoEm!: Date;
}
