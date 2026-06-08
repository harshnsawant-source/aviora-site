import { describe, it, expect } from "vitest";
import { typewriterStep, type TwState } from "../useTypewriter";

const lines = ["AB", "C"];

describe("typewriterStep", () => {
  it("types one char at a time within a line", () => {
    const s0: TwState = { line: 0, char: 0, done: false };
    const s1 = typewriterStep(s0, lines);
    expect(s1).toEqual({ line: 0, char: 1, done: false });
  });
  it("advances to the next line after finishing one", () => {
    const s: TwState = { line: 0, char: 2, done: false }; // "AB" complete
    expect(typewriterStep(s, lines)).toEqual({ line: 1, char: 0, done: false });
  });
  it("sets done after the last line completes", () => {
    const s: TwState = { line: 1, char: 1, done: false }; // "C" complete
    expect(typewriterStep(s, lines)).toEqual({ line: 1, char: 1, done: true });
  });
});
