import { Diagnosis } from '../types/diagnosis';
import { getDb } from '../db/db';

export async function getEntries() {
    const db = await getDb();
    const diagnoses: Diagnosis[] = await db.all("SELECT * FROM Diagnoses");
    return diagnoses;
}
