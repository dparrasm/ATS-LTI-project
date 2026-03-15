import pg from "pg";
import { databaseConfig } from "../config/database.js";

const { Pool } = pg;

let pool: pg.Pool | null = null;

export function getPool(): pg.Pool {
  if (!pool) {
    if (!databaseConfig.connectionString) {
      throw new Error("DATABASE_URL is not set; cannot create pool");
    }
    pool = new Pool({
      connectionString: databaseConfig.connectionString,
    });
  }
  return pool;
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
