// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, it, expect } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Queue } from '../../src/shared/structures/queue.js';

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
  it.todo('set y get guardan y recuperan por clave');
  it.todo('resuelve colisiones sin perder datos');
  it.todo('crece (rehash) al superar el factor de carga');
  it.todo('busca en tiempo constante promedio con 10.000 claves');
});
