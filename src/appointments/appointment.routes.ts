import { Router } from 'express';
import type { AppointmentRepository } from './appointment.repository.ts';

export function createAppointmentRouter(appointments: AppointmentRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await appointments.list());
  });

  return router;
}