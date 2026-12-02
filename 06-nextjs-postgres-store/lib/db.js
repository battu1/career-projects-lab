import pg from 'pg';

const { Pool } = pg;
const globalForPool = globalThis;

export const pool = globalForPool.storePool || new Pool({
  connectionString: process.env.DATABASE_URL,
});

if (process.env.NODE_ENV !== 'production') {
  globalForPool.storePool = pool;
}
