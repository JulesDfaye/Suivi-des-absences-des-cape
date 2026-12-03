import { describe,expect,it } from "vitest";
import { absencePeriod,civilYearForSchoolYear,isSchoolMonth } from "@/lib/absences";
describe("Comptabilisation",()=>{it("accepte octobre à juillet",()=>{expect(isSchoolMonth(10)).toBe(true);expect(isSchoolMonth(7)).toBe(true);expect(isSchoolMonth(8)).toBe(false)});
it("rattache octobre-décembre à l'année de début",()=>{expect(civilYearForSchoolYear(2026,10)).toBe(2026);expect(civilYearForSchoolYear(2026,12)).toBe(2026)});
it("rattache janvier-juillet à l'année suivante",()=>{expect(civilYearForSchoolYear(2026,1)).toBe(2027);expect(civilYearForSchoolYear(2026,7)).toBe(2027)});
it("calcule la période",()=>{expect(absencePeriod("2026-10-15",2026)).toEqual({month:10,year:2026});expect(absencePeriod("2027-03-04",2026)).toEqual({month:3,year:2027})});
it("refuse une date hors période",()=>{expect(()=>absencePeriod("2026-08-10",2026)).toThrow()})});