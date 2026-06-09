import { Node } from "./node";

export class LinkedList {
  #head;

  constructor(value) {
    if (!value) {
      this.#head = null;
    } else {
      this.#head = new Node(value);
    }
  }

  append(data) {
    if (this.#head === null) {
      this.#head = new Node(data);
    } else {
      const tmp = this.#head;

      while (tmp.next !== null) {
        tmp = tmp.next;
      }

      tmp.next = new Node(data);
    }
  }

  prepend(data) {
    this.#head = new Node(data, this.#head);
  }

  head() {
    if (!this.#head) return undefined;

    return this.#head.data;
  }
}
