import { Router } from 'express';
import type { VaccinationRepository } from './vaccination.repository.ts';

export function createVaccinationRouter(vaccinations: VaccinationRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await vaccinations.list());
  });

  return router;
}