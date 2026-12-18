import { actionHistory } from '../shared/history.ts';
import { petApi } from './pet.api.ts';
import type { Pet, PetInput } from './pet.model.ts';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No existe el elemento #${id}`);
  return element as T;
}

function toPetInput(pet: Pet): PetInput {
  return {
    ownerId: pet.ownerId,
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    sex: pet.sex,
    birthDate: pet.birthDate,
    weightKg: pet.weightKg,
    allergies: pet.allergies,
  };
}

export function startPetView(): void {
  const list = document.getElementById('pet-list');
  const count = document.getElementById('pet-count');
  const emptyState = document.getElementById('empty-state');
  const statusMessage = document.getElementById('status-message');

  if (!list || !count || !emptyState) return;

  const setStatus = (message: string): void => {
    if (statusMessage) statusMessage.textContent = message;
  };

  const loadPets = async (): Promise<void> => {
    try {
      const pets = await petApi.list();
      list.replaceChildren(
        ...pets.map((pet) => {
          const item = document.createElement('li');
          item.className = 'task';

          const label = document.createElement('span');
          label.textContent = `${pet.name} (${pet.species} · ${pet.breed}) `;

          const editButton = document.createElement('button');
          editButton.type = 'button';
          editButton.textContent = 'Editar';
          editButton.addEventListener('click', () => {
            void renamePet(pet);
          });

          const deleteButton = document.createElement('button');
          deleteButton.type = 'button';
          deleteButton.textContent = 'Eliminar';
          deleteButton.addEventListener('click', () => {
            void removePet(pet);
          });

          item.append(label, editButton, ' ', deleteButton);
          return item;
        }),
      );
      count.textContent = `(${pets.length})`;
      emptyState.hidden = pets.length > 0;
    } catch {
      setStatus('API de VetCare lista. Ejecuta las migraciones SQL para poblar pacientes.');
    }
  };

  const renamePet = async (pet: Pet): Promise<void> => {
    const input = window.prompt('Nuevo nombre del paciente:', pet.name);
    if (input === null) return;

    const newName = input.trim();
    if (!newName || newName === pet.name) return;

    const previousName = pet.name;

    try {
      await petApi.update(pet.id, { name: newName });
      await loadPets();
      setStatus(`Actualizado: ${previousName} → ${newName}. Pulsa Ctrl+Z para deshacer.`);

      actionHistory.record({
        description: `renombrar "${previousName}" a "${newName}"`,
        undo: async () => {
          await petApi.update(pet.id, { name: previousName });
          await loadPets();
        },
        redo: async () => {
          await petApi.update(pet.id, { name: newName });
          await loadPets();
        },
      });
    } catch {
      setStatus(`No se pudo actualizar a ${previousName}.`);
    }
  };

  const removePet = async (pet: Pet): Promise<void> => {
    const snapshot = toPetInput(pet);
    let currentId = pet.id;

    try {
      await petApi.remove(currentId);
      await loadPets();
      setStatus(`Eliminado: ${pet.name}. Pulsa Ctrl+Z para deshacer.`);

      actionHistory.record({
        description: `eliminar a ${pet.name}`,
        undo: async () => {
          const recreated = await petApi.create(snapshot);
          currentId = recreated.id;
          await loadPets();
        },
        redo: async () => {
          await petApi.remove(currentId);
          await loadPets();
        },
      });
    } catch {
      setStatus(
        `No se pudo eliminar a ${pet.name} (puede tener consultas, vacunas o citas asociadas).`,
      );
    }
  };

  void loadPets();
}

export { byId };