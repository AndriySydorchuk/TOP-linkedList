import { Node } from "./node";

export class LinkedList {
  #head;

  constructor(...values) {
    this.#head = null;

    if (values) {
      values.forEach((value) => this.append(value));
    }
  }

  append(data) {
    if (this.#head === null) {
      this.#head = new Node(data);
    } else {
      let tmp = this.#head;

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
