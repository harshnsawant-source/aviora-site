import { describe, it, expect } from "vitest";
import { scramble } from "../glitch";

describe("scramble", () => {
  it("preserves length", () => {
    expect(scramble("AIVORA", 1).length).toBe(6);
  });
  it("at progress 1 returns the target unchanged", () => {
    expect(scramble("AIVORA", 1)).toBe("AIVORA");
  });
  it("at progress 0 preserves spaces and keeps full length", () => {
    const out = scramble("AI VORA", 0);
    expect(out.length).toBe(7);
    expect(out[2]).toBe(" "); // spaces are preserved
  });
});
