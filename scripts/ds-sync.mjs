import 'dotenv/config';
import { DataSource } from 'typeorm';
import { join } from 'path';

const ds = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || 'cmms',
  password: (process.env.DB_PASS ?? process.env.DB_PASSWORD) || '192837',
  database: process.env.DB_NAME || 'cmms',
  entities: [ join(__dirname, '..', 'dist', '**', '*.entity.js') ],
  synchronize: true,   // <- só aqui, uma vez
  logging: true,
});
await ds.initialize();
console.log('✔️  Schema sincronizado.');
await ds.destroy();
