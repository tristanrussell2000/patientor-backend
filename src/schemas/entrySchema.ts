import z from "zod";
import { HealthCheckRating } from "../types/common";

export const BaseEntrySchema = z.object({
    id: z.string(),
    description: z.string(),
    date: z.iso.date(),
    specialist: z.string(),
    diagnosisCodes: z.array(z.string()).optional()
});

const newEntryFieldsToOmit = {
    id: true
} as const;

export const HealthCheckEntrySchema = BaseEntrySchema.extend({
    type: z.literal("HealthCheck"),
    healthCheckRating: z.enum(HealthCheckRating)
});

export const NewHealthCheckEntrySchema = HealthCheckEntrySchema.omit(newEntryFieldsToOmit);

export const SickLeaveSchema = z.object({
    startDate: z.iso.date(),
    endDate: z.iso.date()
});

export const OccupationalHealthcareEntrySchema = BaseEntrySchema.extend({
    type: z.literal("OccupationalHealthcare"),
    employerName: z.string(),
    sickLeave: SickLeaveSchema.optional()
});

export const NewOccupationalHealthcareEntrySchema = OccupationalHealthcareEntrySchema.omit(newEntryFieldsToOmit);

export const DischargeSchema = z.object({
    date: z.iso.date(),
    criteria: z.string()
});

export const HospitalEntrySchema = BaseEntrySchema.extend({
    type: z.literal("Hospital"),
    discharge: DischargeSchema
});

export const NewHospitalEntrySchema = HospitalEntrySchema.omit(newEntryFieldsToOmit);

export const EntrySchema = z.union([
    HealthCheckEntrySchema,
    OccupationalHealthcareEntrySchema,
    HospitalEntrySchema
]);

export const NewEntrySchema = z.union([
    NewHealthCheckEntrySchema,
    NewOccupationalHealthcareEntrySchema,
    NewHospitalEntrySchema
]);
