import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { OrdemServico } from '../ordem-servico/ordem-servico.entity';

@Entity({ name: 'equipamento' })
export class Equipamento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  nome: string;

  @OneToMany(() => OrdemServico, (os) => os.equipamento)
  ordens: OrdemServico[];
}
