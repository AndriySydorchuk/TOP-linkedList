import { LinkedList } from "../src/linkedList";

describe("Testing LinkedList behavior", () => {
  test("head method returns the data of the first node", () => {
    const list = new LinkedList(1);
    expect(list.head()).toBeDefined();
  });

  test("head method returns undefined for empty list", () => {
    const list = new LinkedList();
    expect(list.head()).toBeUndefined();
  });

  test("append method adds a new node containing data to the end of the list", () => {
    const list = new LinkedList();
    list.append(1);
    expect(list.head()).toBe(1);
  });

  test("prepend method adds a new node containing data to the start of the list", () => {
    const list = new LinkedList(2);
    list.prepend(1);
    expect(list.head()).toBe(1);
  });

  test("size method returns the total number of nodes for the list", () => {
    const list = new LinkedList(1, 2, 3, 4);
    expect(list.size()).toEqual(4);
  });

  test("size method returns zero for an empty list", () => {
    const list = new LinkedList();
    expect(list.size()).toEqual(0);
  });

  test("tail method returns the value of the final node", () => {
    const list = new LinkedList(1, 2, 3);
    expect(list.tail()).toEqual(3);
  });

  test("tail method returns undefined for an empty list", () => {
    const list = new LinkedList();
    expect(list.tail()).toBeUndefined();
  });

  test("at(index) method returns the of the node at the given index", () => {
    const list = new LinkedList(1, 2, 3, 4);
    expect(list.at(2)).toEqual(3);
  });

  test("at(index) method returns undefined if no node was found at the given index", () => {
    const list = new LinkedList(1, 2, 3, 4);
    expect(list.at(10)).toBeUndefined();
  });

  test("at(index) method returns the of the node at the given index for anonymous instance", () => {
    expect(new LinkedList(1, 2, 3).at(2)).toBe(3);
  });

  test("at(index) method returns undefined if no node was found at the given index for anonymous instance", () => {
    expect(new LinkedList().at(0)).toBeUndefined();
  });

  test("pop method removes the head node from the list and returns it's value", () => {
    const list = new LinkedList(1, 2, 3);
    const initialListSize = list.size();

    expect(list.pop()).toEqual(1);
    expect(list.size()).toBeLessThan(initialListSize);
  });

  test("pop method returns undefined for an empty list", () => {
    const list = new LinkedList();
    expect(list.pop()).toBeUndefined();
  });

  test("contains method returns true if the given value is in the list", () => {
    const list = new LinkedList(1, 2, 3, 4);
    expect(list.contains(3)).toBeTruthy();
  });

  test("contains method returns true for the last element in the list", () => {
    const list = new LinkedList(1, 2, 3, 4);
    expect(list.contains(4)).toBeTruthy();
  });

  test("contains method returns false if the given value isn't in the list", () => {
    const list = new LinkedList(1, 2, 4);
    expect(list.contains(3)).toBeFalsy();
  });

  test("findIndex method returns the index of the node containing the given value", () => {
    const list = new LinkedList(1, 2, 3, 4);
    expect(list.findIndex(3)).toEqual(2);
  });

  test("findIndex method returns -1 if the value can't be found in the list", () => {
    const list = new LinkedList(1, 2, 4);
    expect(list.findIndex(3)).toEqual(-1);
  });

  test("toString returns list as string", () => {
    const list = new LinkedList(1, 2, 3);
    expect(list.toString()).toBe("(1) -> (2) -> (3) -> null");
  });

  test("toString returns an empty string for empty list", () => {
    const list = new LinkedList();
    expect(list.toString()).toBe("");
  });

  test("isertAt method inserts new nodes with the given values at the given index", () => {
    const list = new LinkedList(1, 2, 3);
    expect(list.insertAt(1, 10, 11).toString()).toBe(
      "(1) -> (10) -> (11) -> (2) -> (3) -> null",
    );
  });

  test("isertAt method inserts new nodes with the given values at the last index", () => {
    const list = new LinkedList(1, 2, 3);
    expect(list.insertAt(3, 10, 11).toString()).toBe(
      "(1) -> (2) -> (3) -> (10) -> (11) -> null",
    );
  });

  test("isertAt method inserts new nodes with the given values at zero index", () => {
    const list = new LinkedList(1, 2, 3);
    expect(list.insertAt(0, 10, 11).toString()).toBe(
      "(10) -> (11) -> (1) -> (2) -> (3) -> null",
    );
  });

  test("insertAt method throws an RangeError for invalid index", () => {
    const list = new LinkedList(1, 2, 3);
    expect(() => list.insertAt(-3, 10, 11)).toThrow(RangeError);
    expect(() => list.insertAt(10, 10, 11)).toThrow(RangeError);
  });

  test("removeAt removes the node at the given index and returns removed element", () => {
    const list = new LinkedList(1, 2, 3);
    const initialSize = list.size();

    expect(list.removeAt(1)).toEqual(2);
    expect(list.size()).toBeLessThan(initialSize);
  });

  test("removeAt removes the node at zero index and returns removed element", () => {
    const list = new LinkedList(1, 2, 3);
    const initialSize = list.size();

    expect(list.removeAt(0)).toEqual(1);
    expect(list.size()).toBeLessThan(initialSize);
  });

  test("removeAt throws an RangeError on invalid index input", () => {
    const list = new LinkedList(1, 2, 3);

    expect(() => list.removeAt(-3)).toThrow(RangeError);
    expect(() => list.removeAt(10)).toThrow(RangeError);
  });
});
