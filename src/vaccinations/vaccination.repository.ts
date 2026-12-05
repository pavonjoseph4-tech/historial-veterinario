import type { Pool } from '../shared/db.ts';
import type { Vaccination } from './vaccination.model.ts';

export function createVaccinationRepository(_pool: Pool) {
  return {
    async list(): Promise<Vaccination[]> {
      return [];
    },
  };
}

export type VaccinationRepository = ReturnType<typeof createVaccinationRepository>;