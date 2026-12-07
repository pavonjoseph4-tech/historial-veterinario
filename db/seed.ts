// Datos de prueba para VetCare (historia H10.3).  Ejecuta:  npm run seed
//
// Genera más de 15.000 registros clínicos de prueba (incluyendo 3.000 mascotas
// y 3.000 consultas) mediante generate_series en PostgreSQL.
// El script es 100% reproducible: limpia las tablas en transacción y deja siempre
// exactamente los mismos datos.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL_OWNERS = 2_000;
const TOTAL_PETS = 3_000;
const TOTAL_CONSULTATIONS = 3_000;
const TOTAL_TREATMENTS = 1_500;
const TOTAL_VACCINATIONS = 1_500;
const TOTAL_APPOINTMENTS = 1_000;

const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');

  // Limpia todas las tablas en orden seguro y reinicia secuencias IDENTITY
  await client.query(`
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

  // 1. Catálogo de 20 diagnósticos clínicos estandarizados
  await client.query(`
    INSERT INTO diagnoses (code, name, category, description)
    VALUES
      ('DX-001', 'Gastroenteritis aguda', 'Digestivo', 'Inflamación gastrointestinal con vómitos o diarrea'),
      ('DX-002', 'Otitis externa bacteriana', 'Dermatología', 'Infección e inflamación del conducto auditivo externo'),
      ('DX-003', 'Dermatitis alérgica por pulgas', 'Dermatología', 'Reacción de hipersensibilidad a picadura de ectoparásitos'),
      ('DX-004', 'Enfermedad periodontal grado II', 'Odontología', 'Acumulación de sarro y gingivitis moderada'),
      ('DX-005', 'Traqueobronquitis infecciosa', 'Respiratorio', 'Tos seca persistente de vías respiratorias altas'),
      ('DX-006', 'Cistitis idiopática', 'Urinario', 'Inflamación vesical con disuria o polaquiuria'),
      ('DX-007', 'Conjuntivitis bilateral', 'Oftalmología', 'Inflamación de la mucosa conjuntival sin úlcera corneal'),
      ('DX-008', 'Parasitosis intestinal mixta', 'Parasitología', 'Presencia de nematodos o protozoarios entéricos'),
      ('DX-009', 'Insuficiencia renal crónica estadio II', 'Nefrología', 'Disminución progresiva de la tasa de filtración glomerular'),
      ('DX-010', 'Osteoartritis coxofemoral', 'Traumatología', 'Degeneración articular crónica con dolor al movimiento'),
      ('DX-011', 'Pioderma superficial', 'Dermatología', 'Infección bacteriana superficial de la epidermis'),
      ('DX-012', 'Pancreatitis aguda leve', 'Digestivo', 'Inflamación pancreática con dolor abdominal craneal'),
      ('DX-013', 'Ehrlichiosis canina', 'Infecciosas', 'Enfermedad hemoparasitaria transmitida por garrapatas'),
      ('DX-014', 'Rinotraqueítis viral felina', 'Respiratorio', 'Infección respiratoria superior por herpesvirus felino'),
      ('DX-015', 'Alergia alimentaria', 'Nutrición', 'Reacción adversa inmunomediada a proteínas de la dieta'),
      ('DX-016', 'Hipotiroidismo primario', 'Endocrinología', 'Deficiencia de producción de hormonas tiroideas'),
      ('DX-017', 'Cardiomiopatía dilatada', 'Cardiología', 'Dilatación ventricular con disminución de contractilidad'),
      ('DX-018', 'Úlcera corneal superficial', 'Oftalmología', 'Defecto epitelial de la córnea detectado con fluoresceína'),
      ('DX-019', 'Gingivoestomatitis crónica', 'Odontología', 'Inflamación severa de encías y mucosa oral'),
      ('DX-020', 'Control sano preventivo', 'Preventiva', 'Evaluación clínica general sin hallazgos patológicos')
  `);

  // 2. 2.000 Propietarios con cédula única determinista
  await client.query(
    `INSERT INTO owners (full_name, document_id, phone, email, created_at)
     SELECT
       (ARRAY['Carlos','María','José','Ana','Luis','Laura','Pedro','Sofía','Diego','Valeria'])[1 + (n % 10)]
       || ' ' ||
       (ARRAY['Pérez','Rodríguez','González','Martínez','López','Hernández','García','Sánchez','Ramírez','Torres'])[1 + ((n / 10) % 10)]
       || ' #' || n,
       'V-' || (10_000_000 + n)::text,
       '+58-412-' || lpad((1_000_000 + (n % 8_999_999))::text, 7, '0'),
       'propietario' || n || '@vetcare-demo.local',
       now() - ((n % 365) || ' days')::interval
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_OWNERS],
  );

  // 3. 3.000 Mascotas vinculadas a propietarios existentes
  await client.query(
    `INSERT INTO pets (owner_id, name, species, breed, sex, birth_date, weight_kg, allergies, created_at)
     SELECT
       1 + ((n - 1) % $1::int),
       (ARRAY['Max','Luna','Rocky','Bella','Toby','Nala','Simba','Kira','Coco','Milo','Thor','Lola'])[1 + (n % 12)] || ' ' || n,
       (ARRAY['perro','gato','perro','gato','ave','roedor','otro'])[1 + (n % 7)],
       (ARRAY['Mestizo','Labrador','Poodle','Siamés','Persa','Golden Retriever','Pastor Alemán','Criollo'])[1 + (n % 8)],
       CASE WHEN n % 2 = 0 THEN 'M' ELSE 'H' END,
       CURRENT_DATE - ((180 + (n % 3_000))::int),
       round((1.5 + ((n % 420) / 10.0))::numeric, 2),
       CASE WHEN n % 5 = 0 THEN 'Sensibilidad a penicilinas' ELSE NULL END,
       now() - ((n % 300) || ' days')::interval
     FROM generate_series(1, $2::int) AS n`,
    [TOTAL_OWNERS, TOTAL_PETS],
  );

  // 4. 3.000 Consultas médicas distribuidas entre las mascotas
  await client.query(
    `INSERT INTO consultations (pet_id, consultation_date, reason, current_weight_kg, notes)
     SELECT
       1 + ((n - 1) % $1::int),
       now() - ((n % 240) || ' days')::interval - ((n % 12) || ' hours')::interval,
       (ARRAY[
         'Control general y revisión de peso',
         'Decaimiento y pérdida de apetito desde ayer',
         'Prurito intenso y enrojecimiento cutáneo',
         'Revisión de esquema de vacunación anual',
         'Vómitos esporádicos tras cambio de alimento',
         'Cojera leve en extremidad posterior derecha'
       ])[1 + (n % 6)],
       round((2.0 + ((n % 400) / 10.0))::numeric, 2),
       'Paciente alerta, mucosas rosadas, hidratación adecuada. Seguimiento registrado #' || n
     FROM generate_series(1, $2::int) AS n`,
    [TOTAL_PETS, TOTAL_CONSULTATIONS],
  );

  // 5. 4.500 Asociaciones N:M en consultation_diagnoses (diagnóstico principal + secundario)
  await client.query(
    `INSERT INTO consultation_diagnoses (consultation_id, diagnosis_id, is_primary, clinical_notes)
     SELECT
       n,
       1 + ((n - 1) % 20),
       true,
       'Diagnóstico principal confirmado en consulta #' || n
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_CONSULTATIONS],
  );

  await client.query(
    `INSERT INTO consultation_diagnoses (consultation_id, diagnosis_id, is_primary, clinical_notes)
     SELECT
       n,
       1 + ((n + 4) % 20),
       false,
       'Hallazgo clínico secundario asociado #' || n
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_TREATMENTS],
  );

  // 6. 1.500 Tratamientos y prescripciones asociados a consultas
  await client.query(
    `INSERT INTO treatments (consultation_id, medication, dosage, frequency, duration_days)
     SELECT
       1 + ((n - 1) % $1::int),
       (ARRAY['Amoxicilina + Ácido Clavulánico','Meloxicam','Omeprazol','Prednisolona','Doxiciclina','Fenbendazol'])[1 + (n % 6)],
       (ARRAY['12.5 mg/kg','0.1 mg/kg','1 mg/kg','0.5 mg/kg','10 mg/kg','50 mg/kg'])[1 + (n % 6)],
       (ARRAY['Cada 12 horas','Cada 24 horas','Cada 8 horas'])[1 + (n % 3)],
       5 + (n % 10)
     FROM generate_series(1, $2::int) AS n`,
    [TOTAL_CONSULTATIONS, TOTAL_TREATMENTS],
  );

  // 7. 1.500 Vacunas registradas (incluyendo refuerzos próximos a vencer en 15 días)
  await client.query(
    `INSERT INTO vaccinations (pet_id, vaccine_name, applied_date, next_booster_date, batch_number)
     SELECT
       1 + ((n - 1) % $1::int),
       (ARRAY['Séxtuple Canina','Antirrábica','Triple Felina','Bordetella','Leucemia Felina'])[1 + (n % 5)],
       CURRENT_DATE - (350 + (n % 30)),
       CURRENT_DATE + ((n % 45) - 5),
       'LOTE-VC-' || lpad(n::text, 5, '0')
     FROM generate_series(1, $2::int) AS n`,
    [TOTAL_PETS, TOTAL_VACCINATIONS],
  );

  // 8. 1.000 Citas programadas y controles
  await client.query(
    `INSERT INTO appointments (pet_id, scheduled_at, reason, status)
     SELECT
       1 + ((n - 1) % $1::int),
       now() + (((n % 60) - 20) || ' days')::interval,
       (ARRAY['Control post-tratamiento','Refuerzo de vacuna anual','Limpieza dental preventiva','Evaluación clínica general'])[1 + (n % 4)],
       (ARRAY['pendiente','completada','cancelada'])[1 + (n % 3)]
     FROM generate_series(1, $2::int) AS n`,
    [TOTAL_PETS, TOTAL_APPOINTMENTS],
  );

  await client.query('COMMIT');

  const totalInserted =
    20 +
    TOTAL_OWNERS +
    TOTAL_PETS +
    TOTAL_CONSULTATIONS +
    TOTAL_CONSULTATIONS +
    TOTAL_TREATMENTS +
    TOTAL_TREATMENTS +
    TOTAL_VACCINATIONS +
    TOTAL_APPOINTMENTS;

  console.log(`Listo: ${totalInserted.toLocaleString('es-VE')} registros de prueba de VetCare insertados.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}