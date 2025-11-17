import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { OS as OrdemServico } from './os.entity';

@Entity('os_anexos')
export class OSAnexo {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'os_id', type: 'uuid' })
  osId!: string;

  @ManyToOne(() => OrdemServico, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'os_id' })
  os!: OrdemServico;

  @Column({ name: 'original_name', type: 'varchar', length: 255 })
  originalName!: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 128 })
  mimeType!: string;

  @Column({ name: 'file_path', type: 'text' })
  filePath!: string;

  @Column({ name: 'file_size', type: 'bigint' })
  fileSize!: string;

  @CreateDateColumn({ name: 'criado_em', type: 'timestamptz' })
  criadoEm!: Date;
}
