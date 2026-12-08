import { z } from 'zod';

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const VaccinationInput = z
  .object({
    petId: z.coerce.number().int().positive('La mascota es obligatoria'),
    vaccineName: z.string().trim().min(2, 'El nombre de la vacuna es obligatorio').max(120),
    appliedDate: z.string().trim().regex(dateRegex, 'La fecha de aplicación debe tener formato YYYY-MM-DD'),
    nextBoosterDate: z
      .string()
      .trim()
      .regex(dateRegex, 'La fecha de próximo refuerzo debe tener formato YYYY-MM-DD')
      .nullable()
      .optional()
      .default(null),
    batchNumber: z.string().trim().min(2, 'El número de lote es obligatorio').max(60),
  })
  .refine(
    (data) => !data.nextBoosterDate || data.nextBoosterDate >= data.appliedDate,
    {
      message: 'La fecha de próximo refuerzo no puede ser anterior a la de aplicación',
      path: ['nextBoosterDate'],
    },
  );

export type VaccinationInput = z.infer<typeof VaccinationInput>;

export type Vaccination = {
  id: number;
  petId: number;
  vaccineName: string;
  appliedDate: string;
  nextBoosterDate: string | null;
  batchNumber: string;
};