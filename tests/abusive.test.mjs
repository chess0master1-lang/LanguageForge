// No slurs, strong obscenity or (at A1–B1) sexual violence in the sentences learners are drilled on (scripts/tatoeba/clean_abusive.py).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const any = /\b(nigger\w*|niggas?|kikes?|faggots?|fags?|trann(y|ies)|retards?|cunts?|\w*fuck\w*|whores?|sluts?|wetbacks?|ragheads?|towelheads?|gooks?)\b/i, early = /\brap(e|ed|es|ing|ists?)\b/i;
test('sentence packs hold no abusive lines', () => {
  const dir = new URL('../data/packs/', import.meta.url), bad = [];
  for (const f of readdirSync(dir).filter(n => n.endsWith('.json'))) {
    const p = JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
    for (const r of Array.isArray(p.s) ? p.s : []) { const en = (r[2] || []).join(' / '); if (any.test(en) || (r[3] < 'B2' && early.test(en))) bad.push(`${f} ${r[0]} ${en}`); }
  }
  assert.deepEqual(bad, []);
});
