import 'dotenv/config';
import { AppDataSource } from '../dist/data-source.js';
import { DataSource } from 'typeorm';
const ds = AppDataSource?.options ? new DataSource(AppDataSource.options) : AppDataSource;
await ds.initialize();
console.log('== ENTIDADES CARREGADAS ==');
for (const m of ds.entityMetadatas) console.log(`- ${m.name} :: ${m.tableName}`);
await ds.destroy();
