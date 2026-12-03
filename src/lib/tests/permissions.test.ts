import { describe,expect,it } from "vitest";
import { supervisorCelluleId } from "@/lib/permissions";
describe("Permissions",()=>{const admin={id:"1",role:"ADMIN_IEF",celluleId:null} as any;const sup={id:"2",role:"SUPERVISOR",celluleId:"c1"} as any;
it("limite le superviseur à sa cellule",()=>{expect(supervisorCelluleId(sup)).toBe("c1");expect(supervisorCelluleId(admin)).toBeNull()})});