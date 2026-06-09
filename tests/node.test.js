import { Node } from "../src/node";

describe("Testing node behavior", () => {
  const node = new Node(1, null);
  const node2 = new Node(2, null);
  const emptyNode = new Node();

  test("Returns null for empty node data", () => {
    expect(emptyNode.data).toBeNull();
  });

  test("Returns null for empty node next reference", () => {
    expect(emptyNode.next).toBeNull();
  });

  test("Returns node data", () => {
    expect(node.data).toBe(1);
  });

  test("Returns node next reference", () => {
    expect(node.next).toBe(null);
  });

  test("Reassigns node data", () => {
    node.data = 0;
    expect(node.data).toBe(0);
  });

  test("Reassigns node next reference", () => {
    node.next = node2;
    expect(node.next).toBe(node2);
  });
});
