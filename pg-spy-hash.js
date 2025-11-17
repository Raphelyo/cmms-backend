const crypto = require('crypto');
const pg = require('pg');
const orig = pg.Client.prototype.connect;
function sha256(s){ if(!s) return '<vazia>'; return crypto.createHash('sha256').update(String(s)).digest('hex'); }
pg.Client.prototype.connect = function connectSpy(cb) {
  const p = this.connectionParameters || {};
  const snap = {
    host: p.host, port: p.port, user: p.user, database: p.database,
    password_sha256: sha256(p.password),
    ssl: !!p.ssl, url: p.connectionString ? true : false
  };
  console.error('[pg-spy]', snap);
  return orig.apply(this, arguments);
};
