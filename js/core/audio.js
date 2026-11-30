// Hands-free audio lessons: a unit's sentences (or words with their example sentences) as a spoken session, in two
// rounds. Round 1, listen and repeat: target, pause to repeat, English, target again slowly, pause. Round 2, say it
// from English: English, pause to answer aloud, target, pause to repeat. Native recordings are used where they exist,
// the device voice otherwise. Pauses grow with the length of the sentence.
import { unitItems } from './lessons.js';
import { audioUrlOf } from './exercises.js';

const meaning = v => String(v.en?.[0] ?? v.g ?? '').split(';')[0].trim();
const pauseFor = (t, factor = 1) => Math.round(Math.min(8000, 1600 + 85 * [...String(t)].length) * factor);

/** The items an audio lesson for this unit speaks: sentences, or words followed by their example sentence. */
export function audioItems(course, unit) {
  const items = unitItems(course, unit.n);
  const out = [];
  for (const v of items) {
    if (v.sentence) out.push({ t: v.t, en: meaning(v), url: audioUrlOf(v), credit: v.audio ? `${v.audio[1]} · ${v.audio[2]}` : null });
    else {
      out.push({ t: v.t, en: meaning(v), url: null });
      if (v.ex?.[0] && v.ex[1]) out.push({ t: v.ex[0], en: String(v.ex[1]).split(' — ').pop(), url: null });
    }
  }
  return out.filter(x => x.t && x.en);
}

/** Whether a course can play audio lessons on this device: native recordings, or a voice for the language. */
export function audioAvailable(items, hasVoice) { return hasVoice || items.some(x => x.url); }

/**
 * Steps: { kind: 'target' | 'en' | 'pause' | 'label', text, url, rate, ms, i }.
 * Items without a recording need a device voice; with `hasVoice` false they are left out.
 */
export function audioSteps(items, { hasVoice = true, rnd = Math.random, maxItems = 30 } = {}) {
  const usable = items.filter(x => x.url || hasVoice).slice(0, maxItems);
  const steps = [];
  steps.push({ kind: 'label', text: 'Round 1: listen and repeat each sentence aloud.' });
  usable.forEach((x, i) => {
    steps.push({ kind: 'target', text: x.t, url: x.url, i });
    steps.push({ kind: 'pause', ms: pauseFor(x.t), i, cue: 'Repeat' });
    steps.push({ kind: 'en', text: x.en, i });
    steps.push({ kind: 'target', text: x.t, url: x.url, rate: 0.85, i });
    steps.push({ kind: 'pause', ms: pauseFor(x.t, 0.9), i, cue: 'Repeat' });
  });
  const order = usable.map((x, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  steps.push({ kind: 'label', text: 'Round 2: hear the English, say it in the language, then check.' });
  for (const i of order) {
    const x = usable[i];
    steps.push({ kind: 'en', text: x.en, i });
    steps.push({ kind: 'pause', ms: pauseFor(x.t, 1.3), i, cue: 'Say it' });
    steps.push({ kind: 'target', text: x.t, url: x.url, i });
    steps.push({ kind: 'pause', ms: pauseFor(x.t, 0.8), i, cue: 'Repeat' });
  }
  return { steps, items: usable };
}

/** Rough length in minutes (speech at about 12 characters a second plus pauses). */
export function audioMinutes(steps) {
  const ms = steps.reduce((a, s) => a + (s.kind === 'pause' ? s.ms : s.text ? 600 + 85 * [...s.text].length : 0), 0);
  return Math.max(1, Math.round(ms / 60000));
}
