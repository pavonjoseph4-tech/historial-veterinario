import { request } from '../shared/http-client.ts';
import type { Consultation } from './consultation.model.ts';

export const consultationApi = {
  list: () => request<Consultation[]>('/consultations'),
};