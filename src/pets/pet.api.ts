import { request } from '../shared/http-client.ts';
import type { Pet } from './pet.model.ts';

export const petApi = {
  list: () => request<Pet[]>('/pets'),
};