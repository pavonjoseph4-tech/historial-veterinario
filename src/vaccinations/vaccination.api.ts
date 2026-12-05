import { request } from '../shared/http-client.ts';
import type { Vaccination } from './vaccination.model.ts';

export const vaccinationApi = {
  list: () => request<Vaccination[]>('/vaccinations'),
};