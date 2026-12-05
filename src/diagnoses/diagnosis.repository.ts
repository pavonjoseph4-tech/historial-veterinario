import type { Pool } from '../shared/db.ts';
import type { Diagnosis } from './diagnosis.model.ts';

export function createDiagnosisRepository(_pool: Pool) {
  return {
    async list(): Promise<Diagnosis[]> {
      return [];
    },
  };
}

export type DiagnosisRepository = ReturnType<typeof createDiagnosisRepository>;