import patients from '../../data/patients';
import diagnoses from '../../data/diagnoses';
import { NewPatient, SanitizedPatient, Patient } from '../types/patient';
import { Entry, NewEntry } from '../types/entry';
import { NotFoundError } from '../errors/NotFoundError';
import { v1 as uuid } from 'uuid';

function getEntries(): SanitizedPatient[] {
    return patients.map(({id, name, dateOfBirth, gender, occupation}) => {
        return {
            id, name, dateOfBirth, gender, occupation
        };
    });
}

function getEntryById(id: string): Patient {
    const foundEntry = patients.find(patient => {
        return patient.id === id;
    });
    if (!foundEntry) {
        throw new NotFoundError(`No patient record exists for id: ${id}`);
    }
    return foundEntry;
}

function addPatient(newPatient: NewPatient): Patient {
    const patientWithId: Patient = {
        id: uuid(),
        entries: [],
        ...newPatient
    };

    patients.push(patientWithId);

    return patientWithId;
}

function addEntry(newEntry: NewEntry, patientId: string): Entry {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) throw new NotFoundError(`Patient with id ${patientId} not found.`);
    
    const allDiagnosisCodes = new Set(diagnoses.map(d => d.code));
    const allDiagnosisCodesExist = !newEntry.diagnosisCodes || newEntry.diagnosisCodes.every(code => {
        return allDiagnosisCodes.has(code);
    });
    if (!allDiagnosisCodesExist) throw new Error(`One or more diagnosis codes in the entry don't exist.`);

    const createdEntry: Entry = {
        ...newEntry,
        id: uuid()
    };
    patient.entries.push(createdEntry);
    return createdEntry;
}

export default {
    getEntries, getEntryById, addPatient, addEntry
};
