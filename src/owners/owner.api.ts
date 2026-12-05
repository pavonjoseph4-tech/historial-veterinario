import { request } from '../shared/http-client.ts';
import type { Owner } from './owner.model.ts';

export const ownerApi = {
  list: () => request<Owner[]>('/owners'),
};