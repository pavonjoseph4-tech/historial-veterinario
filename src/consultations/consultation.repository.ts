import type { Pool } from '../shared/db.ts';
import type { Consultation } from './consultation.model.ts';

export function createConsultationRepository(_pool: Pool) {
  return {
    async list(): Promise<Consultation[]> {
      return [];
    },
  };
}

export type ConsultationRepository = ReturnType<typeof createConsultationRepository>;