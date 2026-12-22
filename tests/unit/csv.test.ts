import { describe, expect, it } from 'vitest';
import { exportCsv, importCsv, type CsvRecord } from '../../src/shared/csv.js';

describe('CSV (H5.3)', () => {
  it('exporta registros a formato CSV con cabecera', () => {
    const data: CsvRecord[] = [
      { cedula: 'V-123', nombre: 'Ana', mascota: 'Luna', especie: 'Perro' },
      { cedula: 'V-456', nombre: 'Luis', mascota: 'Milo', especie: 'Gato' },
    ];

    const csv = exportCsv(data);
    expect(csv).toBe(
      'cedula,nombre,mascota,especie\nV-123,Ana,Luna,Perro\nV-456,Luis,Milo,Gato',
    );
  });

  it('importa 1.000 filas y reporta errores línea por línea', () => {
    const rows = ['cedula,nombre,mascota,especie'];
    for (let i = 1; i <= 1000; i += 1) {
      if (i === 10) {
        rows.push(`V-${i},SinCampos`); // Error en línea 11 (faltan columnas)
      } else if (i === 500) {
        rows.push(`V-${i},Carlos,,Gato`); // Error en línea 501 (campo vacío)
      } else {
        rows.push(`V-${i},Dueño ${i},Mascota ${i},Perro`);
      }
    }

    const result = importCsv(rows.join('\n'));

    expect(result.records).toHaveLength(998);
    expect(result.errors).toHaveLength(2);
    expect(result.errors[0].line).toBe(11);
    expect(result.errors[1].line).toBe(501);
  });
});