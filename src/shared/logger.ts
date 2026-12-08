// Registro por niveles (historia H2.2).
// Equivalente moderno de #ifdef DEBUG en C: `debug` solo escribe en entornos
// distintos de producción cuando DEBUG=true. En producción nunca emite salida.

export function isDebugEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.NODE_ENV !== 'production' && env.DEBUG === 'true';
}

function stamp(): string {
  return new Date().toISOString();
}

export const logger = {
  info(message: string): void {
    console.log(`${stamp()} INFO  ${message}`);
  },
  error(message: string, error?: unknown): void {
    console.error(`${stamp()} ERROR ${message}`, error ?? '');
  },
  debug(message: string): void {
    if (isDebugEnabled()) {
      console.log(`${stamp()} DEBUG ${message}`);
    }
  },
};