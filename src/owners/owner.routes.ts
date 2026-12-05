import { Router } from 'express';
import type { OwnerRepository } from './owner.repository.ts';

export function createOwnerRouter(owners: OwnerRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await owners.list());
  });

  return router;
}