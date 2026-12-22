// Historia H3.4 · Tabla hash con manejo de colisiones. Escríbela a mano.
// NO uses Map ni objetos como diccionario por dentro: el punto es construir la tuya.
//
// Pasos sugeridos:
//   1. Un arreglo de "cubetas" (buckets) de tamaño fijo, por ejemplo 64.
//   2. Una función hash que convierta la clave (texto) en un índice de ese arreglo.
//   3. Colisiones por encadenamiento: cada cubeta guarda una lista de pares [clave, valor].
//   4. Cuando el factor de carga (elementos / cubetas) pase de 0.75, duplica el arreglo
//      y reubica todo (rehash).
//
// Criterio de aceptación: búsqueda en tiempo constante promedio con 10.000 registros.

export class HashTable<V> {
  private buckets: [string, V][][] = Array.from({ length: 64 }, () => []);
  private count = 0;

  private hash(key: string): number {
    let total = 0;
    for (let i = 0; i < key.length; i += 1) {
      total = (total * 31 + key.charCodeAt(i)) % this.buckets.length;
    }
    return total;
  }

  private rehash(): void {
    const old = this.buckets;
    this.buckets = Array.from({ length: old.length * 2 }, () => []);
    this.count = 0;
    for (const bucket of old) {
      for (const [k, v] of bucket) this.set(k, v);
    }
  }

  set(key: string, value: V): void {
    if ((this.count + 1) / this.buckets.length > 0.75) this.rehash();
    const bucket = this.buckets[this.hash(key)];
    const found = bucket.find(([k]) => k === key);
    if (found) {
      found[1] = value;
      return;
    }
    bucket.push([key, value]);
    this.count += 1;
  }

  get(key: string): V | undefined {
    const found = this.buckets[this.hash(key)].find(([k]) => k === key);
    return found?.[1];
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): boolean {
    const bucket = this.buckets[this.hash(key)];
    const idx = bucket.findIndex(([k]) => k === key);
    if (idx === -1) return false;
    bucket.splice(idx, 1);
    this.count -= 1;
    return true;
  }

  get size(): number {
    return this.count;
  }
}