import type { Pool } from '../shared/db.ts';
import type { Pet } from './pet.model.ts';

export function createPetRepository(_pool: Pool) {
  return {
    async list(): Promise<Pet[]> {
      return [];
    },
  };
}

export type PetRepository = ReturnType<typeof createPetRepository>;