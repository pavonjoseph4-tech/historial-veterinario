import { Router } from 'express';
import type { PetRepository } from './pet.repository.ts';

export function createPetRouter(pets: PetRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await pets.list());
  });

  return router;
}