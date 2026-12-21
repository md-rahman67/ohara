import { Router } from 'express';
import { allUniversities } from './university.controller.js';

const router = Router();

router.get("/universities", allUniversities);


export default router;