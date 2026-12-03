import { query } from "@/lib/db";
export async function recordAudit(i:{userId:string;action:"CREATE"|"UPDATE"|"DELETE"|"LOGIN"|"EXPORT";entity:string;entityId?:string|null;before?:unknown;after?:unknown;ipAddress?:string|null;userAgent?:string|null}) {
  await query(`INSERT INTO audit_logs (user_id,action,entity,entity_id,before_data,after_data,ip_address,user_agent) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
  [i.userId,i.action,i.entity,i.entityId??null,i.before?JSON.stringify(i.before):null,i.after?JSON.stringify(i.after):null,i.ipAddress??null,i.userAgent??null]);
}