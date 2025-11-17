import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Equipamento } from '../equipamentos/equipamento.entity';
import { OS } from '../os/os.entity';
import { Usuario } from '../usuarios/usuario.entity';

export const ormconfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'cmms_user',
  password: process.env.DB_PASS || 'cmms_pass',
  database: process.env.DB_NAME || 'cmms',
  entities: [Equipamento, OS, Usuario],
  synchronize: false,
};
