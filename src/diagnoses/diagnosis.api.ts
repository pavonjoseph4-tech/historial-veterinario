import { request } from '../shared/http-client.ts';
import type { Diagnosis } from './diagnosis.model.ts';

export const diagnosisApi = {
  list: () => request<Diagnosis[]>('/diagnoses'),
};