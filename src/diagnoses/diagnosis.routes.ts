import { Router } from 'express';
import type { DiagnosisRepository } from './diagnosis.repository.ts';

export function createDiagnosisRouter(diagnoses: DiagnosisRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await diagnoses.list());
  });

  return router;
}