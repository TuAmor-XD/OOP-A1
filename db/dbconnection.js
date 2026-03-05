const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'assignment',
  password: '5502',
  port: 5432, 
});

module.exports = pool;