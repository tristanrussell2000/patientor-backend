import { z } from "zod";
import { HealthCheckEntrySchema, NewHealthCheckEntrySchema, OccupationalHealthcareEntrySchema, NewOccupationalHealthcareEntrySchema, HospitalEntrySchema, NewHospitalEntrySchema, EntrySchema, NewEntrySchema, SickLeaveSchema, DischargeSchema, BaseEntrySchema } from "../schemas/entrySchema";

export type HealthCheckEntry = z.infer<typeof HealthCheckEntrySchema>;
export type NewHealthCheckEntry = z.infer<typeof NewHealthCheckEntrySchema>;

export type SickLeave = z.infer<typeof SickLeaveSchema>;

export type OccupationalHealthcareEntry = z.infer<typeof OccupationalHealthcareEntrySchema>;
export type NewOccupationalHealthcareEntry = z.infer<typeof NewOccupationalHealthcareEntrySchema>;

export type Discharge = z.infer<typeof DischargeSchema>;

export type HospitalEntry = z.infer<typeof HospitalEntrySchema>;
export type NewHospitalEntry = z.infer<typeof NewHospitalEntrySchema>;

export type BaseEntry = z.infer<typeof BaseEntrySchema>;
export type Entry = z.infer<typeof EntrySchema>;
export type NewEntry = z.infer<typeof NewEntrySchema>;
