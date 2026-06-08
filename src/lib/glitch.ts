const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}#%&";

/**
 * Returns `target` with a leading `progress` fraction revealed and the rest
 * replaced by random glyphs. Spaces are always preserved. progress in [0,1].
 */
export function scramble(target: string, progress: number): string {
  const revealCount = Math.floor(target.length * Math.min(Math.max(progress, 0), 1));
  let out = "";
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    if (ch === " ") { out += " "; continue; }
    out += i < revealCount ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }
  return out;
}
