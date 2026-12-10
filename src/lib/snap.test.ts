import { describe, it, expect } from "vitest";
import { snapIndex } from "./snap";

describe("snapIndex", () => {
  it("sem arrasto fica onde está", () => expect(snapIndex(0, 2, 100, 6)).toBe(2));
  it("arrastar para a esquerda avança", () => expect(snapIndex(-140, 2, 100, 6)).toBe(3));
  it("menos de meio passo não muda", () => expect(snapIndex(40, 2, 100, 6)).toBe(2));
  it("limita no fim", () => expect(snapIndex(-9999, 0, 100, 6)).toBe(5));
  it("limita no começo", () => expect(snapIndex(9999, 5, 100, 6)).toBe(0));
});
