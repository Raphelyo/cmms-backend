import 'dotenv/config';
import pg from 'pg';

function mask(s){ if(!s) return '<vazio>'; return s.replace(/.(?=.{0,3}$)/g,'*'); }

const env = process.env;
const url = env.DATABASE_URL;
const cfgFromUrl = url ? { connectionString: url } : null;
const cfgFromParts = (!url) ? {
  host: env.DB_HOST || env.POSTGRES_HOST || '127.0.0.1',
  port: Number(env.DB_PORT || env.POSTGRES_PORT || 5432),
  user: env.DB_USER || env.POSTGRES_USER || 'cmms',
  password: env.DB_PASSWORD || env.POSTGRES_PASSWORD || '',
  database: env.DB_NAME || env.POSTGRES_DB || 'cmms',
} : null;

console.log('==[ PROBE CONFIG ]==');
console.log('DATABASE_URL =', mask(url));
console.log('parts =', {
  host: cfgFromParts?.host, port: cfgFromParts?.port,
  user: cfgFromParts?.user, password: mask(cfgFromParts?.password),
  database: cfgFromParts?.database
});

const client = new pg.Client(cfgFromUrl ?? cfgFromParts);
try {
  await client.connect();
  const r = await client.query('select current_user, current_database()');
  console.log('OK ->', r.rows[0]);
  process.exit(0);
} catch (e) {
  console.error('FALHA ->', e.message);
  process.exit(2);
} finally {
  try { await client.end(); } catch {}
}
