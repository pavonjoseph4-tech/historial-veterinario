// Historia H3.1 · Lista doblemente enlazada. Escríbela a mano (sin IA que la genere).
// Cada nodo conoce a su anterior y a su siguiente. Úsala para el historial o la
// secuencia de tu producto (ej.: cola de reproducción, historial de un paciente).
//
// Pista: guarda referencias a `head` (primero) y `tail` (último) y un contador.
// Completa los métodos y activa las pruebas en tests/unit/structures.test.ts.
class ListNode<T>{
   value: T;
   next: ListNode<T> | null = null;
   prev: ListNode<T> | null = null; 
   constructor(value: T) { this.value = value}
}
export class DoublyLinkedList<T> {
  private head: ListNode<T> | null = null;
  private tail: ListNode<T> | null = null;
  private count = 0; 

  append(value: T):void {
    const node = new ListNode(value);
    if (!this.tail){
      this.head = node;
      this.tail = node;
    }
     
    else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }
  this.count++;   
  }

  prepend(value: T): void {
    const node = new ListNode(value);
    if (!this.head) {
      this.head = node;
      this.tail = node;
    }

    else {
      node.next = this.head;
      this.head.prev = node;
      this.head = node;
    }
    this.count++;
  }

  removeAt(index: number): T | undefined {
    // Caso 1: Si la posición no existe o está fuera de rango
    if (index < 0 || index >= this.count){
      return undefined;
    }
    // Caso 2: Se elimina el primero
    if (index === 0) {
      const removed = this.head!;
      this.head = removed.next;
      if (!this.head) {
        this.tail = null;
      } else {
        this.head.prev = null;
      }  
    this.count--;
    return removed.value;
    }
    // Caso 3: Cuando se elimina el ultimo
    if (index === this.count -1) {
      const removed = this.tail!;
      this.tail = removed.prev;
      this.tail!.next = null;
      this.count--;
      return removed.value;
    }
    // Caso 4: se elimina uno del medio
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current!.next;
    }
    current!.prev!.next = current!.next;
    current!.next!.prev = current!.prev;
    this.count--;
    return current!.value;
    }

  get size(): number {
   return this.count;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    while (current) {
    result.push (current.value);
    current = current.next; 
  }
  return result;
  }
}
 