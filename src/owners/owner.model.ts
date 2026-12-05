import { z } from 'zod';

export const OwnerInput = z.object({
  fullName: z.string().trim().min(1, 'El nombre del propietario es obligatorio').max(120),
  documentId: z.string().trim().min(4, 'La cédula o documento es obligatorio').max(30),
  phone: z.string().trim().min(7, 'El teléfono es obligatorio').max(30),
  email: z.string().trim().email('Correo electrónico no válido').max(120),
});

export type OwnerInput = z.infer<typeof OwnerInput>;

export type Owner = {
  id: number;
  fullName: string;
  documentId: string;
  phone: string;
  email: string;
  createdAt: string;
};