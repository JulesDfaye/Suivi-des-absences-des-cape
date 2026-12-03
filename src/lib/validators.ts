import { z } from "zod";
export const celluleSchema=z.object({nom:z.string().min(2).max(120),responsable:z.string().max(120).optional().or(z.literal("")),zone:z.string().max(120).optional().or(z.literal(""))});
export const ecoleSchema=z.object({nom:z.string().min(2).max(160),celluleId:z.string().min(1),localite:z.string().max(160).optional().or(z.literal(""))});
export const enseignantSchema=z.object({matricule:z.string().max(50).optional().or(z.literal("")),prenom:z.string().min(2).max(80),nom:z.string().min(2).max(80),ecoleId:z.string().min(1),celluleId:z.string().min(1)});
export const absenceSchema=z.object({enseignantId:z.string().min(1),anneeScolaireId:z.string().min(1),dateAbsence:z.string().min(1),motif:z.string().max(255).optional().or(z.literal(""))});
export const userSchema=z.object({email:z.string().email(),name:z.string().min(2),role:z.enum(["ADMIN_IEF","SUPERVISOR"]),celluleId:z.string().optional().or(z.literal("")),password:z.string().min(8).optional().or(z.literal(""))});
export const anneeSchema=z.object({libelle:z.string().regex(/^\d{4}-\d{4}$/),anneeDebut:z.coerce.number().int().min(2000),active:z.coerce.boolean().optional()});