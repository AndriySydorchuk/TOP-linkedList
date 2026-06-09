import { LinkedList } from "../src/linkedList";

describe("Testing LinkedList behavior", () => {
  const emptyList = new LinkedList();
  const list = new LinkedList(1);

  test("head method returns the data of the first node", () => {
    expect(list.head()).toBeDefined();
  });

  test("head method returns undefined for empty list", () => {
    expect(emptyList.head()).toBeUndefined();
  });
});
