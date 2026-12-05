import { existsSync } from 'node:fs';
import path from 'node:path';
import express, { type ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { createAppointmentRepository } from '../appointments/appointment.repository.ts';
import { createAppointmentRouter } from '../appointments/appointment.routes.ts';
import { createConsultationRepository } from '../consultations/consultation.repository.ts';
import { createConsultationRouter } from '../consultations/consultation.routes.ts';
import { createDiagnosisRepository } from '../diagnoses/diagnosis.repository.ts';
import { createDiagnosisRouter } from '../diagnoses/diagnosis.routes.ts';
import { createOwnerRepository } from '../owners/owner.repository.ts';
import { createOwnerRouter } from '../owners/owner.routes.ts';
import { createPetRepository } from '../pets/pet.repository.ts';
import { createPetRouter } from '../pets/pet.routes.ts';
import type { Pool } from '../shared/db.ts';
import { logger } from '../shared/logger.ts';
import { createTreatmentRepository } from '../treatments/treatment.repository.ts';
import { createTreatmentRouter } from '../treatments/treatment.routes.ts';
import { createVaccinationRepository } from '../vaccinations/vaccination.repository.ts';
import { createVaccinationRouter } from '../vaccinations/vaccination.routes.ts';

const webDist = path.resolve(import.meta.dirname, '../../dist/web');

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({ error: 'Datos no válidos', issues: error.issues });
    return;
  }
  logger.error('Error no controlado', error);
  res.status(500).json({ error: 'Error interno del servidor' });
};

export function createApp({ pool }: { pool: Pool }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  app.use((req, _res, next) => {
    logger.debug(`${req.method} ${req.url}`);
    next();
  });

  app.get('/api/health', async (_req, res) => {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  });

  // Funcionalidades clínicas de VetCare (Screaming Architecture)
  app.use('/api/owners', createOwnerRouter(createOwnerRepository(pool)));
  app.use('/api/pets', createPetRouter(createPetRepository(pool)));
  app.use('/api/consultations', createConsultationRouter(createConsultationRepository(pool)));
  app.use('/api/diagnoses', createDiagnosisRouter(createDiagnosisRepository(pool)));
  app.use('/api/treatments', createTreatmentRouter(createTreatmentRepository(pool)));
  app.use('/api/vaccinations', createVaccinationRouter(createVaccinationRepository(pool)));
  app.use('/api/appointments', createAppointmentRouter(createAppointmentRepository(pool)));

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
  });

  if (existsSync(webDist)) {
    app.use(express.static(webDist));
    app.get(/^\/(?!api\/).*/, (_req, res) => {
      res.sendFile(path.join(webDist, 'index.html'));
    });
  }

  app.use(errorHandler);
  return app;
}