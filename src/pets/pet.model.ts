import { z } from 'zod';

export const PetSpecies = z.enum(['Canino', 'Felino', 'Ave', 'Exótico', 'Otro']);
export type PetSpecies = z.infer<typeof PetSpecies>;

export const PetSex = z.enum(['Macho', 'Hembra']);
export type PetSex = z.infer<typeof PetSex>;

export const PetInput = z.object({
  ownerId: z.coerce.number().int().positive('El propietario es obligatorio'),
  name: z.string().trim().min(1, 'El nombre de la mascota es obligatorio').max(80),
  species: PetSpecies,
  breed: z.string().trim().min(1, 'La raza es obligatoria').max(80),
  sex: PetSex,
  birthDate: z.string().trim().min(1, 'La fecha de nacimiento es obligatoria'),
  weightKg: z.coerce.number().positive('El peso debe ser mayor a 0'),
  allergies: z.string().trim().max(250).default('Ninguna'),
});

export type PetInput = z.infer<typeof PetInput>;

export type Pet = {
  id: number;
  ownerId: number;
  name: string;
  species: PetSpecies;
  breed: string;
  sex: PetSex;
  birthDate: string;
  weightKg: number;
  allergies: string;
  createdAt: string;
};