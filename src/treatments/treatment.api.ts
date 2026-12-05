import { request } from '../shared/http-client.ts';
import type { Treatment } from './treatment.model.ts';

export const treatmentApi = {
  list: () => request<Treatment[]>('/treatments'),
};