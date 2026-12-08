import { z } from 'zod';

export const TreatmentInput = z.object({
  consultationId: z.coerce.number().int().positive('La consulta asociada es obligatoria'),
  medication: z.string().trim().min(2, 'El medicamento es obligatorio').max(150),
  dosage: z.string().trim().min(1, 'La dosis es obligatoria').max(100),
  frequency: z.string().trim().min(2, 'La frecuencia es obligatoria').max(100),
  durationDays: z.coerce
    .number()
    .int()
    .min(1, 'La duración mínima es 1 día')
    .max(365, 'La duración máxima es 365 días'),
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