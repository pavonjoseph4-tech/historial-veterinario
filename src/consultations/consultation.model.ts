import { z } from 'zod';

export const ConsultationInput = z.object({
  petId: z.coerce.number().int().positive(),
  reason: z.string().trim().min(1, 'El motivo de consulta es obligatorio').max(200),
  currentWeightKg: z.coerce.number().positive(),
  notes: z.string().trim().max(1000).default(''),
});

export type ConsultationInput = z.infer<typeof ConsultationInput>;

export type Consultation = {
  id: number;
  petId: number;
  consultationDate: string;
  reason: string;
  currentWeightKg: number;
  notes: string;
  createdAt: string;
};