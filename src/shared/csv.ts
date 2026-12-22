// Historia H5.3 · Importar y exportar CSV (Sprint 3).
// Importa hasta 1.000+ filas reportando errores línea por línea y exporta registros a CSV.

export type CsvRecord = {
  cedula: string;
  nombre: string;
  mascota: string;
  especie: string;
};

export type CsvError = {
  line: number;
  message: string;
};

export type CsvImportResult = {
  records: CsvRecord[];
  errors: CsvError[];
};

const HEADER = 'cedula,nombre,mascota,especie';

export function exportCsv(records: CsvRecord[]): string {
  const rows = records.map(
    (r) => `${r.cedula},${r.nombre},${r.mascota},${r.especie}`,
  );
  return [HEADER, ...rows].join('\n');
}

export function importCsv(content: string): CsvImportResult {
  const lines = content
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const records: CsvRecord[] = [];
  const errors: CsvError[] = [];

  // Empezamos en índice 1 para saltar la cabecera (línea 1)
  for (let i = 1; i < lines.length; i += 1) {
    const lineNumber = i + 1;
    const parts = lines[i].split(',').map((p) => p.trim());

    if (parts.length !== 4) {
      errors.push({
        line: lineNumber,
        message: 'La fila debe tener exactamente 4 columnas (cedula,nombre,mascota,especie)',
      });
      continue;
    }

    const [cedula, nombre, mascota, especie] = parts;

    if (!cedula || !nombre || !mascota || !especie) {
      errors.push({
        line: lineNumber,
        message: 'Ningún campo puede estar vacío',
      });
      continue;
    }

    records.push({ cedula, nombre, mascota, especie });
  }

  return { records, errors };
}