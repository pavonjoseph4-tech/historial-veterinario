import { z } from 'zod';

export const OwnerInput = z.object({
  fullName: z.string().trim().min(2, 'El nombre del propietario es obligatorio').max(120),
  documentId: z.string().trim().min(5, 'La cédula o documento debe tener al menos 5 caracteres').max(30),
  phone: z.string().trim().min(7, 'El teléfono es obligatorio').max(30),
  email: z.string().trim().email('Correo electrónico no válido').max(120),
});

export type OwnerInput = z.infer<typeof OwnerInput>;

export const OwnerUpdateInput = OwnerInput.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Debes enviar al menos un campo para actualizar' },
);

export type OwnerUpdateInput = z.infer<typeof OwnerUpdateInput>;

export type Owner = {
  id: number;
  fullName: string;
  documentId: string;
  phone: string;
  email: string;
  createdAt: string;
};