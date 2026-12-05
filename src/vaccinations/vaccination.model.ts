import { z } from 'zod';

export const VaccinationInput = z.object({
  petId: z.coerce.number().int().positive(),
  vaccineName: z.string().trim().min(1).max(120),
  appliedDate: z.string().trim().min(1),
  nextBoosterDate: z.string().trim().min(1),
  batchNumber: z.string().trim().min(1).max(60),
});

export type VaccinationInput = z.infer<typeof VaccinationInput>;

export type Vaccination = {
  id: number;
  petId: number;
  vaccineName: string;
  appliedDate: string;
  nextBoosterDate: string;
  batchNumber: string;
};