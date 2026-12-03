import { Pool } from "@neondatabase/serverless";
const g = globalThis as unknown as { pool?: Pool };
export const pool = g.pool ?? new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
if (process.env.NODE_ENV !== "production") g.pool = pool;
export async function query<T=any>(text:string,params:unknown[]=[]):Promise<T[]>{const r=await pool.query(text,params);return r.rows as T[]}
export async function queryOne<T=any>(text:string,params:unknown[]=[]):Promise<T|null>{const rows=await query<T>(text,params);return rows[0]??null}
export async function execute(text:string,params:unknown[]=[]){const r=await pool.query(text,params);return r.rowCount??0}