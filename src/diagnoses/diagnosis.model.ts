import { z } from 'zod';

export const DiagnosisInput = z.object({
  code: z.string().trim().min(2, 'El código debe tener al menos 2 caracteres').max(20),
  name: z.string().trim().min(2, 'El nombre del diagnóstico es obligatorio').max(150),
  category: z.string().trim().min(2, 'La categoría es obligatoria').max(80),
  description: z.string().trim().max(500).nullable().optional().default(null),
});

export type DiagnosisInput = z.infer<typeof DiagnosisInput>;

export type Diagnosis = {
  id: number;
  code: string;
  name: string;
  category: string;
  description: string | null;
};