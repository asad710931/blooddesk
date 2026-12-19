import 'server-only';
import mysql from 'mysql2/promise';




const globalForDb = globalThis as typeof globalThis & {
  mysqlPool?: ReturnType<typeof mysql.createPool>;
};
const pool = globalForDb.mysqlPool || mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
    ssl: {
    rejectUnauthorized: false, // enforce SSL — required for RDS
  },
  waitForConnections: true,
  connectionLimit: 10, // Keep low for serverless functions
  queueLimit: 0,
  connectTimeout: 10000, // 10 seconds timeout
  enableKeepAlive: true,
});

if (process.env.NODE_ENV !== 'production') {
  globalForDb.mysqlPool = pool;
}

export default pool;
