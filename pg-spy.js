const pg = require('pg');
const orig = pg.Client.prototype.connect;

pg.Client.prototype.connect = function connectSpy(cb) {
  // Nem tudo é público; connectionParameters tem os campos
  const p = this.connectionParameters || {};
  const snap = {
    host: p.host,
    port: p.port,
    user: p.user,
    database: p.database,
    password: p.password ? '<definida>' : '<vazia>',
    ssl: !!p.ssl,
    connectionString: p.connectionString ? '<usando URL>' : '<sem URL>'
  };
  console.error('[pg-spy] tentando conectar com:', snap);
  return orig.apply(this, arguments);
};
