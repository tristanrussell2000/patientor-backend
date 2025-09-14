import express from 'express';
import { Diagnosis } from '../types/diagnosis';
import {Response} from 'express';
import {getEntries} from '../services/diagService';

const router = express.Router();

router.get('/', async (_req, res: Response<Diagnosis[]>) => {
    const entries = await getEntries();
    res.send(entries);
});

router.post('/', (_req, res) => {
    res.send("Saving a diagnosis!");
});



export default router;