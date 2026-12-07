import type { Pool } from '../shared/db.ts';
import type { Pet, PetInput, PetUpdateInput } from './pet.model.ts';

const PET_COLUMNS = `
  id,
  owner_id AS "ownerId",
  name,
  species,
  breed,
  sex,
  to_char(birth_date, 'YYYY-MM-DD') AS "birthDate",
  weight_kg::float8 AS "weightKg",
  allergies,
  created_at::text AS "createdAt"
`;

export function createPetRepository(pool: Pool) {
  return {
    async list(filters?: { search?: string; ownerId?: number }): Promise<Pet[]> {
      const conditions: string[] = [];
      const params: unknown[] = [];

      if (filters?.ownerId !== undefined) {
        params.push(filters.ownerId);
        conditions.push(`owner_id = $${params.length}`);
      }

      if (filters?.search) {
        params.push(`%${filters.search}%`);
        conditions.push(`(name ILIKE $${params.length} OR breed ILIKE $${params.length})`);
      }

      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const { rows } = await pool.query<Pet>(
        `SELECT ${PET_COLUMNS}
         FROM pets
         ${whereClause}
         ORDER BY id DESC
         LIMIT 100`,
        params,
      );
      return rows;
    },

    async findById(id: number): Promise<Pet | null> {
      const { rows } = await pool.query<Pet>(
        `SELECT ${PET_COLUMNS}
         FROM pets
         WHERE id = $1`,
        [id],
      );
      return rows[0] ?? null;
    },

    async create(input: PetInput): Promise<Pet> {
      const { rows } = await pool.query<Pet>(
        `INSERT INTO pets (owner_id, name, species, breed, sex, birth_date, weight_kg, allergies)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING ${PET_COLUMNS}`,
        [
          input.ownerId,
          input.name,
          input.species,
          input.breed,
          input.sex,
          input.birthDate ?? null,
          input.weightKg,
          input.allergies ?? null,
        ],
      );
      return rows[0]!;
    },

    async update(id: number, input: PetUpdateInput): Promise<Pet | null> {
      const fields: string[] = [];
      const params: unknown[] = [];

      if (input.ownerId !== undefined) {
        params.push(input.ownerId);
        fields.push(`owner_id = $${params.length}`);
      }
      if (input.name !== undefined) {
        params.push(input.name);
        fields.push(`name = $${params.length}`);
      }
      if (input.species !== undefined) {
        params.push(input.species);
        fields.push(`species = $${params.length}`);
      }
      if (input.breed !== undefined) {
        params.push(input.breed);
        fields.push(`breed = $${params.length}`);
      }
      if (input.sex !== undefined) {
        params.push(input.sex);
        fields.push(`sex = $${params.length}`);
      }
      if (input.birthDate !== undefined) {
        params.push(input.birthDate);
        fields.push(`birth_date = $${params.length}`);
      }
      if (input.weightKg !== undefined) {
        params.push(input.weightKg);
        fields.push(`weight_kg = $${params.length}`);
      }
      if (input.allergies !== undefined) {
        params.push(input.allergies);
        fields.push(`allergies = $${params.length}`);
      }

      if (fields.length === 0) {
        return this.findById(id);
      }

      params.push(id);
      const { rows } = await pool.query<Pet>(
        `UPDATE pets
         SET ${fields.join(', ')}
         WHERE id = $${params.length}
         RETURNING ${PET_COLUMNS}`,
        params,
      );
      return rows[0] ?? null;
    },

    async remove(id: number): Promise<boolean> {
      const { rowCount } = await pool.query(
        `DELETE FROM pets
         WHERE id = $1`,
        [id],
      );
      return (rowCount ?? 0) > 0;
    },
  };
}

export type PetRepository = ReturnType<typeof createPetRepository>;