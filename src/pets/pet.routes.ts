import { Router } from 'express';
import { z } from 'zod';
import { PetInput, PetUpdateInput } from './pet.model.ts';
import type { PetRepository } from './pet.repository.ts';

const IdParam = z.coerce.number().int().positive('El ID debe ser un entero positivo');

function isPgError(error: unknown, code: string): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === code;
}

export function createPetRouter(pets: PetRepository): Router {
  const router = Router();

  // GET /api/pets (listar y filtrar opcionalmente)
  router.get('/', async (req, res) => {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;
    const ownerId =
      typeof req.query.ownerId === 'string' && req.query.ownerId !== ''
        ? IdParam.parse(req.query.ownerId)
        : undefined;

    const list = await pets.list({ search, ownerId });
    res.json(list);
  });

  // GET /api/pets/:id (ver detalle)
  router.get('/:id', async (req, res) => {
    const id = IdParam.parse(req.params.id);
    const pet = await pets.findById(id);
    if (!pet) {
      res.status(404).json({ error: 'Mascota no encontrada' });
      return;
    }
    res.json(pet);
  });

  // POST /api/pets (crear)
  router.post('/', async (req, res) => {
    const input = PetInput.parse(req.body);
    try {
      const created = await pets.create(input);
      res.status(201).json(created);
    } catch (error) {
      if (isPgError(error, '23503')) {
        res.status(400).json({ error: 'El propietario indicado no existe' });
        return;
      }
      if (isPgError(error, '23514')) {
        res.status(400).json({ error: 'Los datos incumplen una restricción de dominio' });
        return;
      }
      throw error;
    }
  });

  // PATCH /api/pets/:id (editar)
  router.patch('/:id', async (req, res) => {
    const id = IdParam.parse(req.params.id);
    const input = PetUpdateInput.parse(req.body);
    try {
      const updated = await pets.update(id, input);
      if (!updated) {
        res.status(404).json({ error: 'Mascota no encontrada' });
        return;
      }
      res.json(updated);
    } catch (error) {
      if (isPgError(error, '23503')) {
        res.status(400).json({ error: 'El propietario indicado no existe' });
        return;
      }
      if (isPgError(error, '23514')) {
        res.status(400).json({ error: 'Los datos incumplen una restricción de dominio' });
        return;
      }
      throw error;
    }
  });

  // DELETE /api/pets/:id (borrar)
  router.delete('/:id', async (req, res) => {
    const id = IdParam.parse(req.params.id);
    try {
      const deleted = await pets.remove(id);
      if (!deleted) {
        res.status(404).json({ error: 'Mascota no encontrada' });
        return;
      }
      res.status(204).end();
    } catch (error) {
      if (isPgError(error, '23503')) {
        res.status(409).json({
          error: 'No se puede eliminar la mascota porque tiene historial clínico o citas asociadas',
        });
        return;
      }
      throw error;
    }
  });

  return router;
}