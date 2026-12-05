import { Router } from 'express';
import type { ConsultationRepository } from './consultation.repository.ts';

export function createConsultationRouter(consultations: ConsultationRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await consultations.list());
  });

  return router;
}