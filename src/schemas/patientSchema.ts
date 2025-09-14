import z from "zod";
import { Gender } from "../types/common";

export const newPatientSchema = z.object({
    name: z.string(),
    dateOfBirth: z.iso.date(),
    gender: z.enum(Gender),
    ssn: z.string(),
    occupation: z.string()
});
