import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OrdemServico } from '../../ordens/entities/ordem-servico.entity';

@Entity({ name: 'anexos_os' })
export class Anexo {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @ManyToOne(() => OrdemServico, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'os_id' })
  os: OrdemServico;

  @Column({ name: 'nome_arquivo', type: 'varchar', length: 255 })
  nome_arquivo: string;

  @Column({ type: 'text' })
  caminho: string;

  @Column({ name: 'tipo_mime', type: 'varchar', length: 100 })
  tipo_mime: string;

  @Column({ name: 'tamanho_bytes', type: 'bigint', nullable: true })
  tamanho_bytes?: string;

  @Column({ type: 'varchar', length: 128, nullable: true })
  hash?: string;

  @Column({
    name: 'categoria',
    type: 'enum',
    enum: ['nf_servico','nf_peca','laudo','foto','outro'],
    nullable: true,
  })
  categoria?: 'nf_servico' | 'nf_peca' | 'laudo' | 'foto' | 'outro';
}
