import { z } from 'zod';

export const AppointmentStatus = z.enum(['pendiente', 'completada', 'cancelada']);
export type AppointmentStatus = z.infer<typeof AppointmentStatus>;

export const AppointmentInput = z.object({
  petId: z.coerce.number().int().positive('La mascota es obligatoria'),
  scheduledAt: z.string().trim().min(1, 'La fecha y hora programada son obligatorias'),
  reason: z.string().trim().min(3, 'El motivo de la cita es obligatorio').max(300),
  status: AppointmentStatus.default('pendiente'),
});

export type AppointmentInput = z.infer<typeof AppointmentInput>;

export type Appointment = {
  id: number;
  petId: number;
  scheduledAt: string;
  reason: string;
  status: AppointmentStatus;
};