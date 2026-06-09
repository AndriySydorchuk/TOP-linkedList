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

  head() {
    if (!this.#head) return undefined;

    return this.#head.data;
  }
}
