import { z } from 'zod';

export const TreatmentInput = z.object({
  consultationId: z.coerce.number().int().positive(),
  medication: z.string().trim().min(1).max(120),
  dosage: z.string().trim().min(1).max(80),
  frequency: z.string().trim().min(1).max(80),
  durationDays: z.coerce.number().int().positive(),
});

export type TreatmentInput = z.infer<typeof TreatmentInput>;

export type Treatment = {
  id: number;
  consultationId: number;
  medication: string;
  dosage: string;
  frequency: string;
  durationDays: number;
};