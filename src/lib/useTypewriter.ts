"use client";
import { useEffect, useReducer } from "react";

export type TwState = { line: number; char: number; done: boolean };

/** Pure transition: advance one character, wrapping lines, marking done at the end. */
export function typewriterStep(s: TwState, lines: string[]): TwState {
  if (s.done) return s;
  const current = lines[s.line] ?? "";
  if (s.char < current.length) return { ...s, char: s.char + 1 };
  if (s.line < lines.length - 1) return { line: s.line + 1, char: 0, done: false };
  return { ...s, done: true };
}

/** Drives typewriterStep on an interval. Returns the visible lines so far. */
export function useTypewriter(lines: string[], speedMs = 45, enabled = true): string[] {
  const [state, dispatch] = useReducer(
    (s: TwState) => typewriterStep(s, lines),
    { line: 0, char: 0, done: false }
  );
  useEffect(() => {
    if (!enabled || state.done) return;
    const id = setInterval(() => dispatch(), speedMs);
    return () => clearInterval(id);
  }, [enabled, speedMs, state.done]);

  if (!enabled) return lines; // reduced-motion: show everything immediately
  return lines.map((l, i) => (i < state.line ? l : i === state.line ? l.slice(0, state.char) : ""));
}
