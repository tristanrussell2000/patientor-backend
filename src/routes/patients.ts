import express from 'express';
import { SanitizedPatient } from '../types/patient';
import { newPatientSchema } from '../schemas/patientSchema';
import { NotFoundError } from '../errors/NotFoundError';
import { NewEntrySchema } from '../schemas/entrySchema';
import { NewEntry, Entry } from '../types/entry';
import {Response} from 'express';
import patientService from '../services/patientService';
import z from 'zod';

const router = express.Router();

router.get('/', (_req, res: Response<SanitizedPatient[]>) => {
    res.send(patientService.getEntries());
});

router.get('/:id', (req, res) => {
    try {
        const id = req.params.id;
        const entry = patientService.getEntryById(id);
        res.json(entry); 
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            res.status(404).send(error.message);
        } else if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("An unknown error occurred.");
        }
    }
    
});

router.post('/:id/entries', (req, res) => {
    try {
        const id = req.params.id;
        const newEntry: NewEntry = NewEntrySchema.parse(req.body);
        const entry: Entry = patientService.addEntry(newEntry, id);
        res.json(entry); 
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            res.status(404).send(error.message);
        } else if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("An unknown error occurred.");
        }
    }
});

router.post('/', (req, res) => {
    try {
        const newPatient = newPatientSchema.parse(req.body);
        const createdPatient = patientService.addPatient(newPatient);
        res.json(createdPatient);
    } catch (error: unknown) {
        if (error instanceof z.ZodError) {
            res.status(400).send({error: error.issues});
        } else {
            res.status(400).send("Something went wrong");
        }
    }
    
});

export default router;
