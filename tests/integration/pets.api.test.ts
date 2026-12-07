import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
  process.loadEnvFile('.env');
} catch {
  // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

let defaultOwnerId: number;

beforeEach(async () => {
  await pool.query(`
    TRUNCATE TABLE
      consultation_diagnoses,
      treatments,
      vaccinations,
      appointments,
      consultations,
      diagnoses,
      pets,
      owners
    RESTART IDENTITY CASCADE
  `);

  const { rows } = await pool.query<{ id: number }>(
    `INSERT INTO owners (full_name, document_id, phone, email)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
    ['Carlos Pérez', 'V-12345678', '+58-412-1234567', 'carlos@vetcare.local'],
  );
  defaultOwnerId = rows[0]!.id;
});

afterAll(async () => {
  await pool.end();
});

describe('API REST /api/pets (CRUD completo)', () => {
  it('POST /api/pets crea una mascota válida y responde 201', async () => {
    const res = await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: 'Max',
      species: 'perro',
      breed: 'Labrador',
      sex: 'M',
      birthDate: '2023-05-10',
      weightKg: 24.5,
      allergies: 'Ninguna',
    });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: 1,
      ownerId: defaultOwnerId,
      name: 'Max',
      species: 'perro',
      breed: 'Labrador',
      sex: 'M',
      birthDate: '2023-05-10',
      weightKg: 24.5,
      allergies: 'Ninguna',
    });
    expect(typeof res.body.createdAt).toBe('string');
  });

  it('POST /api/pets rechaza payload inválido con 400 y propietario inexistente con 400', async () => {
    const invalidPayload = await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: '',
      species: 'dragon',
      sex: 'M',
      weightKg: -5,
    });
    expect(invalidPayload.status).toBe(400);

    const missingOwner = await request(app).post('/api/pets').send({
      ownerId: 9999,
      name: 'Luna',
      species: 'gato',
      breed: 'Siamés',
      sex: 'H',
      weightKg: 4.2,
    });
    expect(missingOwner.status).toBe(400);
    expect(missingOwner.body.error).toMatch(/propietario/i);
  });

  it('GET /api/pets lista mascotas y filtra por search y ownerId', async () => {
    await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: 'Rocky',
      species: 'perro',
      breed: 'Poodle',
      sex: 'M',
      weightKg: 8.4,
    });
    await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: 'Nala',
      species: 'gato',
      breed: 'Persa',
      sex: 'H',
      weightKg: 3.9,
    });

    const allRes = await request(app).get('/api/pets');
    expect(allRes.status).toBe(200);
    expect(allRes.body).toHaveLength(2);

    const searchRes = await request(app).get('/api/pets?search=nala');
    expect(searchRes.status).toBe(200);
    expect(searchRes.body).toHaveLength(1);
    expect(searchRes.body[0].name).toBe('Nala');

    const byOwnerRes = await request(app).get(`/api/pets?ownerId=${defaultOwnerId}`);
    expect(byOwnerRes.status).toBe(200);
    expect(byOwnerRes.body).toHaveLength(2);
  });

  it('GET /api/pets/:id devuelve el detalle o 404 si no existe', async () => {
    const created = await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: 'Kira',
      species: 'gato',
      breed: 'Criollo',
      sex: 'H',
      weightKg: 4.1,
    });

    const found = await request(app).get(`/api/pets/${created.body.id}`);
    expect(found.status).toBe(200);
    expect(found.body.name).toBe('Kira');

    const notFound = await request(app).get('/api/pets/9999');
    expect(notFound.status).toBe(404);
  });

  it('PATCH /api/pets/:id actualiza campos parcialmente y responde 404 si no existe', async () => {
    const created = await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: 'Toby',
      species: 'perro',
      breed: 'Mestizo',
      sex: 'M',
      weightKg: 12.0,
    });

    const updated = await request(app)
      .patch(`/api/pets/${created.body.id}`)
      .send({ weightKg: 13.4, allergies: 'Polen' });

    expect(updated.status).toBe(200);
    expect(updated.body.weightKg).toBe(13.4);
    expect(updated.body.allergies).toBe('Polen');
    expect(updated.body.name).toBe('Toby');

    const notFound = await request(app).patch('/api/pets/9999').send({ weightKg: 10 });
    expect(notFound.status).toBe(404);
  });

  it('DELETE /api/pets/:id elimina mascota sin historial (204) y bloquea con 409 si tiene consultas', async () => {
    const freePet = await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: 'Milo',
      species: 'roedor',
      breed: 'Hámster',
      sex: 'M',
      weightKg: 0.15,
    });

    const delRes = await request(app).delete(`/api/pets/${freePet.body.id}`);
    expect(delRes.status).toBe(204);

    const afterDel = await request(app).get(`/api/pets/${freePet.body.id}`);
    expect(afterDel.status).toBe(404);

    // Mascota con consulta asociada -> debe devolver 409 Conflict por ON DELETE RESTRICT
    const busyPet = await request(app).post('/api/pets').send({
      ownerId: defaultOwnerId,
      name: 'Simba',
      species: 'perro',
      breed: 'Golden Retriever',
      sex: 'M',
      weightKg: 29.0,
    });
    await pool.query(
      `INSERT INTO consultations (pet_id, reason, current_weight_kg)
       VALUES ($1, $2, $3)`,
      [busyPet.body.id, 'Control general', 29.0],
    );

    const conflictRes = await request(app).delete(`/api/pets/${busyPet.body.id}`);
    expect(conflictRes.status).toBe(409);
  });
});