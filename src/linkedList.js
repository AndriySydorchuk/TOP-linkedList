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

    return this;
  }

  prepend(data) {
    this.#head = new Node(data, this.#head);
    return this;
  }

  size() {
    if (this.#head === null) {
      return 0;
    }

    let size = 1;

    let temp = this.#head;

    while (temp.next !== null) {
      size += 1;
      temp = temp.next;
    }

    return size;
  }

  head() {
    if (!this.#head) return undefined;

    return this.#head.data;
  }

  tail() {
    if (this.#head === null) return undefined;

    let temp = this.#head;

    while (temp.next !== null) {
      temp = temp.next;
    }

    return temp.data;
  }

  at(index) {
    if (this.#head === null) return undefined;

    let indexCount = 0;

    let temp = this.#head;

    while (temp !== null) {
      if (indexCount === index) return temp.data;

      indexCount++;
      temp = temp.next;
    }

    return undefined;
  }

  pop() {
    if (this.#head === null) return undefined;

    const headData = this.#head.data;

    const temp = this.#head;

    this.#head = this.#head.next;
    temp.next = null;

    return headData;
  }

  contains(value) {
    let temp = this.#head;

    while (temp !== null) {
      if (temp.data === value) return true;

      temp = temp.next;
    }

    return false;
  }

  findIndex(value) {
    let index = 0;

    let temp = this.#head;

    while (temp !== null) {
      if (temp.data === value) return index;

      index++;
      temp = temp.next;
    }

    return -1;
  }

  toString() {
    if (this.#head === null) return "";

    let str = "";

    let temp = this.#head;

    while (temp !== null) {
      str += `(${temp.data}) -> `;
      temp = temp.next;
    }
    str += temp;

    return str;
  }

  insertAt(index, ...values) {
    if (index < 0 || index > this.size())
      throw RangeError("Invalid index input");

    let indexCount = 0;

    let prev = null;
    let curr = this.#head;

    while (curr !== null) {
      if (indexCount === index) break;

      indexCount++;
      prev = curr;
      curr = curr.next;
    }

    if (prev === null) {
      values = values.toReversed();
    }

    values.forEach((value) => {
      if (prev === null) {
        this.prepend(value);
        return;
      }

      prev.next = new Node(value, curr);
      prev = prev.next;
    });

    return this;
  }

  removeAt(index) {
    if (index < 0 || index >= this.size()) throw RangeError("Invalid index");

    let currIndex = 0;

    let prev = null;
    let curr = this.#head;

    while (curr !== null) {
      if (currIndex === index) break;

      prev = curr;
      curr = curr.next;

      currIndex++;
    }

    if (prev === null) {
      this.pop();
      return curr.data;
    }

    prev.next = curr.next;
    curr.next = null;

    return curr.data;
  }
}
