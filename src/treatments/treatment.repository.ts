import type { Pool } from '../shared/db.ts';
import type { Treatment } from './treatment.model.ts';

export function createTreatmentRepository(_pool: Pool) {
  return {
    async list(): Promise<Treatment[]> {
      return [];
    },
  };
}

export type TreatmentRepository = ReturnType<typeof createTreatmentRepository>;