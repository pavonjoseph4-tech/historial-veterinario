import { Router } from 'express';
import type { TreatmentRepository } from './treatment.repository.ts';

export function createTreatmentRouter(treatments: TreatmentRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await treatments.list());
  });

  return router;
}