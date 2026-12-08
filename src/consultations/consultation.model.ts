import { z } from 'zod';

export const ConsultationDiagnosisInput = z.object({
  diagnosisId: z.coerce.number().int().positive('El diagnóstico es obligatorio'),
  isPrimary: z.boolean().default(false),
  clinicalNotes: z.string().trim().max(500).nullable().optional().default(null),
});

export type ConsultationDiagnosisInput = z.infer<typeof ConsultationDiagnosisInput>;

export type ConsultationDiagnosis = {
  id: number;
  consultationId: number;
  diagnosisId: number;
  isPrimary: boolean;
  clinicalNotes: string | null;
};

export const ConsultationInput = z.object({
  petId: z.coerce.number().int().positive('La mascota es obligatoria'),
  consultationDate: z.string().trim().min(1).optional(),
  reason: z.string().trim().min(3, 'El motivo de consulta es obligatorio').max(300),
  currentWeightKg: z.coerce
    .number()
    .positive('El peso debe ser mayor a 0')
    .max(1500, 'El peso máximo permitido es 1500 kg')
    .nullable()
    .optional()
    .default(null),
  notes: z.string().trim().max(1000).nullable().optional().default(null),
  diagnoses: z.array(ConsultationDiagnosisInput).optional().default([]),
});

export type ConsultationInput = z.infer<typeof ConsultationInput>;

export type Consultation = {
  id: number;
  petId: number;
  consultationDate: string;
  reason: string;
  currentWeightKg: number | null;
  notes: string | null;
};