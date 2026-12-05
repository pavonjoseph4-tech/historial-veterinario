import { z } from 'zod';

export const AppointmentStatus = z.enum(['Programada', 'Confirmada', 'Completada', 'Cancelada']);
export type AppointmentStatus = z.infer<typeof AppointmentStatus>;

export const AppointmentInput = z.object({
  petId: z.coerce.number().int().positive(),
  scheduledAt: z.string().trim().min(1),
  reason: z.string().trim().min(1).max(200),
  status: AppointmentStatus.default('Programada'),
});

export type AppointmentInput = z.infer<typeof AppointmentInput>;

export type Appointment = {
  id: number;
  petId: number;
  scheduledAt: string;
  reason: string;
  status: AppointmentStatus;
};