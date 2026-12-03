import { readFileSync } from "node:fs";
import { Pool } from "@neondatabase/serverless";
import "dotenv/config";
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
await pool.query(readFileSync("db/schema.sql", "utf8"));
console.log("Schéma Neon initialisé.");
await pool.end();