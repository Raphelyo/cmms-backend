require('dotenv').config({ path: require('path').resolve(__dirname, '.env') });
console.log('[env-bootstrap] .env carregado. APP_PORT=', process.env.APP_PORT);
require('./dist/main.js');
