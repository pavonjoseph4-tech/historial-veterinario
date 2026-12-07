import { request } from '../shared/http-client.ts';
import type { Pet, PetInput, PetUpdateInput } from './pet.model.ts';

export const petApi = {
  list: (params?: { search?: string; ownerId?: number }) => {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.ownerId !== undefined) query.set('ownerId', String(params.ownerId));
    const qs = query.toString();
    return request<Pet[]>(qs ? `/pets?${qs}` : '/pets');
  },
  getById: (id: number) => request<Pet>(`/pets/${id}`),
  create: (input: PetInput) =>
    request<Pet>('/pets', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
  update: (id: number, input: PetUpdateInput) =>
    request<Pet>(`/pets/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    }),
  remove: (id: number) =>
    request<void>(`/pets/${id}`, {
      method: 'DELETE',
    }),
};