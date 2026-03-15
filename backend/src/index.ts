import { app } from "./app.js";
import { env } from "./config/env.js";
import { getPool } from "./db/connection.js";

const port = Number(env.PORT) || 3001;

async function start() {
  if (env.DATABASE_URL) {
    const pool = getPool();
    try {
      await pool.query("SELECT 1");
      console.info("Database connection OK");
    } catch (err) {
      console.warn("Database not available:", (err as Error).message);
    }
  }

  app.listen(port, () => {
    console.info(`Server listening on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start:", err);
  process.exit(1);
});
