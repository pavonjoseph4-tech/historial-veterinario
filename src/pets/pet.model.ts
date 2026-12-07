import { z } from 'zod';

export const PetSpecies = z.enum(['perro', 'gato', 'ave', 'roedor', 'otro']);
export type PetSpecies = z.infer<typeof PetSpecies>;

export const PetSex = z.enum(['M', 'H']);
export type PetSex = z.infer<typeof PetSex>;

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const PetInput = z.object({
  ownerId: z.coerce.number().int().positive('El propietario es obligatorio'),
  name: z.string().trim().min(1, 'El nombre de la mascota es obligatorio').max(80),
  species: PetSpecies,
  breed: z.string().trim().min(1, 'La raza es obligatoria').max(80).default('Mestizo'),
  sex: PetSex,
  birthDate: z
    .string()
    .trim()
    .regex(dateRegex, 'La fecha de nacimiento debe tener formato YYYY-MM-DD')
    .nullable()
    .optional()
    .default(null),
  weightKg: z.coerce
    .number()
    .positive('El peso debe ser mayor a 0')
    .max(1500, 'El peso máximo permitido es 1500 kg'),
  allergies: z.string().trim().max(250).nullable().optional().default(null),
});

export type PetInput = z.infer<typeof PetInput>;

export const PetUpdateInput = PetInput.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Debes enviar al menos un campo para actualizar' },
);

export type PetUpdateInput = z.infer<typeof PetUpdateInput>;

export type Pet = {
  id: number;
  ownerId: number;
  name: string;
  species: PetSpecies;
  breed: string;
  sex: PetSex;
  birthDate: string | null;
  weightKg: number;
  allergies: string | null;
  createdAt: string;
};