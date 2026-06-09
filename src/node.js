export class Node {
  #data;
  #next;

  constructor(data = null, next = null) {
    this.#data = data;
    this.#next = next;
  }

  get data() {
    return this.#data;
  }

  get next() {
    return this.#next;
  }

  set data(newData) {
    this.#data = newData;
  }

  set next(newNext) {
    this.#next = newNext;
  }
}
