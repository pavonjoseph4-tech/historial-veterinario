import type { Pool } from '../shared/db.ts';
import type { Owner } from './owner.model.ts';

export function createOwnerRepository(_pool: Pool) {
  return {
    async list(): Promise<Owner[]> {
      return [];
    },
  };
}

export type OwnerRepository = ReturnType<typeof createOwnerRepository>;