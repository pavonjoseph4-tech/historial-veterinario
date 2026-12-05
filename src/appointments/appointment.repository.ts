import type { Pool } from '../shared/db.ts';
import type { Appointment } from './appointment.model.ts';

export function createAppointmentRepository(_pool: Pool) {
  return {
    async list(): Promise<Appointment[]> {
      return [];
    },
  };
}

export type AppointmentRepository = ReturnType<typeof createAppointmentRepository>;