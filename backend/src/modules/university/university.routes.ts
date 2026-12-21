import { Router } from 'express';
import { allUniversities, oneUniversity } from './university.controller.js';

const router = Router();

router.get("/universities", allUniversities);

router.get("/university/:id", oneUniversity);

export default router;