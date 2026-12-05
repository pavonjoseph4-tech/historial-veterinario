import { petApi } from './pet.api.ts';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No existe el elemento #${id}`);
  return element as T;
}

export function startPetView(): void {
  const list = document.getElementById('pet-list');
  const count = document.getElementById('pet-count');
  const emptyState = document.getElementById('empty-state');
  const statusMessage = document.getElementById('status-message');

  if (!list || !count || !emptyState) return;

  petApi
    .list()
    .then((pets) => {
      list.replaceChildren(
        ...pets.map((pet) => {
          const item = document.createElement('li');
          item.className = 'task';
          item.textContent = `${pet.name} (${pet.species} · ${pet.breed})`;
          return item;
        }),
      );
      count.textContent = `(${pets.length})`;
      emptyState.hidden = pets.length > 0;
    })
    .catch(() => {
      if (statusMessage) {
        statusMessage.textContent = 'API de VetCare lista. Ejecuta las migraciones SQL para poblar pacientes.';
      }
    });
}

export { byId };