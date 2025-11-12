const mysql = require('mysql2/promise');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

// Load environment file based on NODE_ENV, fallback to .env.local
const envName = process.env.NODE_ENV || 'local';
const candidate = path.resolve(__dirname, `../.env.${envName}`);
const fallback = path.resolve(__dirname, '../.env.local');
if (fs.existsSync(candidate)) {
  dotenv.config({ path: candidate });
} else if (fs.existsSync(fallback)) {
  dotenv.config({ path: fallback });
} else {
  dotenv.config();
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '12345',
  database: process.env.DB_NAME || 'minimal_app',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;