// FSRS-4.5 scheduler (Free Spaced Repetition Scheduler).
// Model: Ye, Su & Cao (2022), "A Stochastic Shortest Path Algorithm for Optimizing Spaced
// Repetition Scheduling", KDD '22; formulas follow the open-spaced-repetition FSRS-4.5 spec.
// Memory state per item: stability S (days until R falls to 90%) and difficulty D (1–10).

export const DEFAULT_W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5;
const FACTOR = 19 / 81; // makes R(S, S) = 0.9
const DAY = 86400000;
const MIN = 60000;

export const Rating = { Again: 1, Hard: 2, Good: 3, Easy: 4 };

export function retrievability(elapsedDays, stability) {
  if (!stability || stability <= 0) return 0;
  return Math.pow(1 + FACTOR * Math.max(0, elapsedDays) / stability, DECAY);
}

export function nextInterval(stability, requestRetention = 0.9, maxInterval = 36500) {
  const i = (stability / FACTOR) * (Math.pow(requestRetention, 1 / DECAY) - 1);
  return Math.min(Math.max(1, Math.round(i)), maxInterval);
}

const clampD = d => Math.min(10, Math.max(1, d));
export function initDifficulty(g, w = DEFAULT_W) { return clampD(w[4] - (g - 3) * w[5]); }
export function initStability(g, w = DEFAULT_W) { return Math.max(0.1, w[g - 1]); }

export function nextDifficulty(d, g, w = DEFAULT_W) {
  const next = d - w[6] * (g - 3);
  return clampD(w[7] * initDifficulty(3, w) + (1 - w[7]) * next); // mean reversion
}

export function recallStability(d, s, r, g, w = DEFAULT_W) {
  const hard = g === Rating.Hard ? w[15] : 1;
  const easy = g === Rating.Easy ? w[16] : 1;
  return s * (1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp((1 - r) * w[10]) - 1) * hard * easy);
}

export function forgetStability(d, s, r, w = DEFAULT_W) {
  const f = w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]);
  return Math.min(f, s);
}

export function newCard(now = Date.now()) {
  return { state: 'new', s: 0, d: 0, reps: 0, lapses: 0, due: now, last: 0 };
}

/**
 * Apply a review. Returns a NEW card object (pure).
 * Short-term (same-day) learning steps: 1 min (Again), 5 min (Hard), 10 min (Good) before graduating.
 */
export function review(card, g, now = Date.now(), opts = {}) {
  const w = opts.w || DEFAULT_W;
  const retention = opts.retention || 0.9;
  const c = { ...card, reps: card.reps + 1 };
  const prevLast = card.last;
  c.last = now;

  if (card.state === 'new') {
    c.s = initStability(g, w);
    c.d = initDifficulty(g, w);
    if (g === Rating.Easy) { c.state = 'review'; c.due = now + nextInterval(c.s, retention) * DAY; }
    else { c.state = 'learning'; c.due = now + (g === 1 ? 1 : g === 2 ? 5 : 10) * MIN; }
    return c;
  }

  if (card.state === 'learning' || card.state === 'relearning') {
    c.d = nextDifficulty(card.d, g, w);
    if (g === Rating.Again) { c.due = now + (card.state === 'relearning' ? 10 : 1) * MIN; }
    else if (g === Rating.Hard) { c.due = now + 5 * MIN; }
    else {
      c.state = 'review';
      const s = g === Rating.Easy ? card.s * (1 + w[16] * 0.25) : card.s;
      c.s = s;
      c.due = now + nextInterval(s, retention) * DAY;
    }
    return c;
  }

  // review state
  const elapsed = (now - prevLast) / DAY;
  const r = retrievability(elapsed, card.s);
  c.d = nextDifficulty(card.d, g, w);
  if (g === Rating.Again) {
    c.lapses = card.lapses + 1;
    c.s = Math.max(0.1, forgetStability(card.d, card.s, r, w));
    c.state = 'relearning';
    c.due = now + 10 * MIN;
  } else {
    c.s = recallStability(card.d, card.s, r, g, w);
    c.due = now + nextInterval(c.s, retention) * DAY;
  }
  return c;
}

/** Current probability of recall for a card (0..1); new cards → null (no evidence). */
export function currentR(card, now = Date.now()) {
  if (!card || card.state === 'new' || !card.last) return null;
  return retrievability((now - card.last) / DAY, card.s);
}

export function isDue(card, now = Date.now()) { return card.state !== 'new' && card.due <= now; }

/** Mastery label from stability — used to fade hints (active recall with gradual hint removal). */
export function masteryStage(card) {
  if (!card || card.state === 'new') return 0;            // unseen
  if (card.state !== 'review' || card.s < 2) return 1;    // learning
  if (card.s < 10) return 2;                               // familiar
  if (card.s < 45) return 3;                               // solid
  return 4;                                                // long-term
}
export const STAGE_LABEL = ['New', 'Learning', 'Familiar', 'Solid', 'Long-term'];
