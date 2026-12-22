// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, it, expect } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Queue } from '../../src/shared/structures/queue.js';
import { HashTable } from '../../src/shared/structures/hash-table.js';

describe('DoublyLinkedList (H3.1)', () => {
  it ('append y prepend agregan al final y al inicio', () => {
    const list = new DoublyLinkedList<string>();
    list.append('b');
    list.prepend('a');
    list.append('c');
    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual(['a', 'b', 'c']);
  })

  it ('removeAt elimina por posición y reconecta los vecinos', () => {
    const list = new DoublyLinkedList<string>();
    list.append('A');
    list.append('B');
    list.append('C');
    list.append('D');
    expect(list.removeAt(-1)).toBeUndefined();
    expect(list.removeAt(1)).toBe('B');
    expect(list.removeAt(0)).toBe('A');
    expect(list.removeAt(1)).toBe('D');
    expect(list.removeAt(0)).toBe('C');
    expect(list.size).toBe(0);
    expect(list.toArray()).toEqual([]);
  });

  it ('toArray recorre de inicio a fin', () => {
const list = new DoublyLinkedList<number>();
expect (list.toArray()).toEqual([]);
list.append(10);
list.append(20);
list.prepend(5);
expect(list.toArray()).toEqual([5, 10, 20]);
  });
});

describe('Queue (H3.3)', () => {
  it('dequeue devuelve en el mismo orden en que entraron (FIFO)', () => {
    const queue = new Queue<string>();
    expect(queue.size).toBe(0);
    expect(queue.peek()).toBeUndefined();
    expect(queue.dequeue()).toBeUndefined();

    queue.enqueue('A');
    queue.enqueue('B');
    queue.enqueue('C');
    expect(queue.size).toBe(3);
    expect(queue.peek()).toBe('A');

    expect(queue.dequeue()).toBe('A');
    expect(queue.dequeue()).toBe('B');
    expect(queue.dequeue()).toBe('C');
    expect(queue.size).toBe(0);
    expect(queue.dequeue()).toBeUndefined();

    queue.enqueue('D');
    expect(queue.peek()).toBe('D');
    expect(queue.dequeue()).toBe('D');
  });

  it('dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    const total = 100_000;

    for (let i = 0; i < total; i += 1) {
      queue.enqueue(i);
    }

    const start = performance.now();
    for (let i = 0; i < total; i += 1) {
      queue.dequeue();
    }
    const elapsed = performance.now() - start;

    expect(queue.size).toBe(0);
    expect(elapsed).toBeLessThan(500);
  });
});

describe('HashTable (H3.4)', () => {
  it('set y get guardan y recuperan por clave', () => {
    const table = new HashTable<string>();
    table.set('V-12345678', 'Juan');
    table.set('V-87654321', 'Maria');

    expect(table.size).toBe(2);
    expect(table.get('V-12345678')).toBe('Juan');
    expect(table.has('V-87654321')).toBe(true);
    expect(table.get('V-00000000')).toBeUndefined();
    expect(table.delete('V-12345678')).toBe(true);
    expect(table.size).toBe(1);
  });

  it('resuelve colisiones sin perder datos', () => {
    const table = new HashTable<number>();
    table.set('ab', 1);
    table.set('ba', 2);
    table.set('cd', 3);
    table.set('dc', 4);

    expect(table.get('ab')).toBe(1);
    expect(table.get('ba')).toBe(2);
    expect(table.get('cd')).toBe(3);
    expect(table.get('dc')).toBe(4);
    expect(table.size).toBe(4);
  });

  it('crece (rehash) al superar el factor de carga', () => {
    const table = new HashTable<number>();
    for (let i = 0; i < 100; i += 1) {
      table.set(`clave-${i}`, i);
    }

    expect(table.size).toBe(100);
    for (let i = 0; i < 100; i += 1) {
      expect(table.get(`clave-${i}`)).toBe(i);
    }
  });

  it('busca en tiempo constante promedio con 10.000 claves', () => {
    const table = new HashTable<number>();
    const total = 10_000;

    for (let i = 0; i < total; i += 1) {
      table.set(`V-${i}`, i);
    }

    const start = performance.now();
    for (let i = 0; i < total; i += 1) {
      expect(table.get(`V-${i}`)).toBe(i);
    }
    const elapsed = performance.now() - start;

    expect(table.size).toBe(total);
    expect(elapsed).toBeLessThan(500);
  });
});
