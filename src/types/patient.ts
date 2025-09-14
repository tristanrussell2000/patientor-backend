import { z } from "zod";
import { newPatientSchema } from "../schemas/patientSchema";
import { Entry } from "./entry";

export type NewPatient = z.infer<typeof newPatientSchema>;

export interface Patient extends NewPatient {
    id: string,
    entries: Array<Entry>
}

export type SanitizedPatient = Omit<Patient, 'ssn' | 'entries'>;
