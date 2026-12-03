import { Pool } from "@neondatabase/serverless";
import "dotenv/config";
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
try {
  const r = await pool.query("SELECT current_database() AS database, version() AS version");
  console.log("Connexion Neon PostgreSQL réussie.");
  console.log("Base :", r.rows[0].database);
} catch (e) { console.error("Échec :", e.message); process.exitCode = 1; }
finally { await pool.end(); }