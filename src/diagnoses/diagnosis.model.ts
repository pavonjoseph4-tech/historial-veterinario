import { z } from 'zod';

export const DiagnosisInput = z.object({
  code: z.string().trim().min(2).max(20),
  name: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(80),
  description: z.string().trim().max(500).default(''),
});

export type DiagnosisInput = z.infer<typeof DiagnosisInput>;

export type Diagnosis = {
  id: number;
  code: string;
  name: string;
  category: string;
  description: string;
};