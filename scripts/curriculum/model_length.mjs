// Is a writing model a full answer? It must reach the lower word count its own prompt asks for, and at least the floor of
// its level. Before 6 December 2026 the brief asked learners for 80–150 words but authors for "4–6 sentences", so most
// older models are excerpts; scripts/report/depth.mjs counts them apart (fullModels), attest.mjs refuses new ones.
const FLOOR = { B1: 50, B2: 70, C1: 100, C2: 100 };
const LETTERS_PER_WORD = 1.5;   // scripts written without spaces are counted in letters

// the lower figure of "80–150 words", "80 to 100 words" or "a 70–100-word account"; 0 when the prompt gives none
export const wordsAsked = prompt => +(String(prompt || '').match(/(\d+)\s*(?:(?:[–-]|to)\s*\d+)?[\s-]*words?\b/)?.[1] || 0);

export function modelLength(w, level, chars = false) {
  const text = String(w?.model?.[0] || ''), prompt = String(w?.prompt || '');
  const asked = wordsAsked(prompt);
  const need = Math.max(asked, FLOOR[level] || 0);
  const have = chars ? Math.floor((text.match(/[\p{L}\p{M}]/gu) || []).length / LETTERS_PER_WORD) : text.split(/\s+/).filter(x => /[\p{L}\p{N}]/u.test(x)).length;
  return { have, need, full: have >= need };
}
