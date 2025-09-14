import z from 'zod';
import { DiagnosisSchema } from "../schemas/diagnosisSchema";

export type Diagnosis = z.infer<typeof DiagnosisSchema>;