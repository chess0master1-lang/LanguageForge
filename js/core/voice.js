// Voice comparison on the device: melody (pitch), rhythm and pausing of the learner's recording beside a native
// recording of the same sentence. Signal measurements only: they work in any language, they say nothing about whether
// single sounds were right, and no score is made out of them.
const RATE = 16000, HOP = 160, WIN = 640;   // 10 ms steps, 40 ms windows

/** Decode an audio blob or same-origin URL to 16 kHz mono samples. */
export async function decode(src) {
  const buf = typeof src === 'string' ? await (await fetch(src)).arrayBuffer() : await src.arrayBuffer();
  const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
  try {
    const a = await ctx.decodeAudioData(buf);
    const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(a.duration * RATE)), RATE);
    const n = off.createBufferSource(); n.buffer = a; n.connect(off.destination); n.start();
    return (await off.startRendering()).getChannelData(0);
  } finally { ctx.close?.(); }
}

/** Pitch of one window in Hz, or 0 when unvoiced (normalised autocorrelation, 70–400 Hz). */
function pitchAt(x, s) {
  const lo = Math.floor(RATE / 400), hi = Math.floor(RATE / 70), n = WIN;
  if (s + n + hi >= x.length) return 0;
  const r = [];
  let top = 0;
  for (let lag = lo; lag <= hi; lag++) {
    let a = 0, b = 0, c = 0;
    for (let i = s; i < s + n; i += 2) { const p = x[i], q = x[i + lag]; a += p * q; b += p * p; c += q * q; }
    const v = a / (Math.sqrt(b * c) || 1);
    r.push(v); if (v > top) top = v;
  }
  if (top < 0.6) return 0;
  // the first peak close to the best one: later peaks are the same pitch an octave lower
  for (let i = 1; i < r.length - 1; i++) if (r[i] >= top * 0.92 && r[i] >= r[i - 1] && r[i] >= r[i + 1]) return RATE / (lo + i);
  return 0;
}
const median = a => { const s = [...a].sort((p, q) => p - q); return s.length ? s[s.length >> 1] : 0; };

/** Samples → { seconds, pauses, pauseSeconds, range, curve }. curve: pitch in semitones around the speaker's own middle, null where unvoiced. */
export function analyse(x) {
  const frames = Math.max(0, Math.floor((x.length - WIN) / HOP)), rms = [];
  for (let f = 0; f < frames; f++) { let s = 0; for (let i = f * HOP; i < f * HOP + WIN; i++) s += x[i] * x[i]; rms.push(Math.sqrt(s / WIN)); }
  const loud = [...rms].sort((a, b) => a - b)[Math.floor(rms.length * 0.95)] || 0;
  const on = rms.map(v => v > loud * 0.12);
  const first = on.indexOf(true), last = on.lastIndexOf(true);
  if (loud < 0.002 || first < 0 || last - first < 15) return null;
  let pauses = 0, pauseFrames = 0, run = 0;
  for (let f = first; f <= last; f++) { if (!on[f]) run++; else { if (run >= 25) { pauses++; pauseFrames += run; } run = 0; } }
  const hz = []; for (let f = first; f <= last; f++) hz.push(on[f] ? pitchAt(x, f * HOP) : 0);
  const mid = median(hz.filter(Boolean));
  const semis = hz.map(h => (h && mid ? 12 * Math.log2(h / mid) : null));
  // smooth over 5 frames and drop octave slips
  const curve = semis.map((v, i) => { if (v == null || Math.abs(v) > 14) return null; const w = semis.slice(Math.max(0, i - 2), i + 3).filter(y => y != null && Math.abs(y) <= 14); return w.length >= 3 ? median(w) : null; });
  const vals = curve.filter(v => v != null).sort((a, b) => a - b);
  return { seconds: (last - first + 1) * HOP / RATE, pauses, pauseSeconds: pauseFrames * HOP / RATE, range: vals.length ? vals[Math.floor(vals.length * 0.95)] - vals[Math.floor(vals.length * 0.05)] : 0, curve };
}

/** A stored measurement (scripts/speech/measure_melody.mjs) in the shape analyse() returns. */
export const measured = r => r && ({ seconds: r[0], pauses: r[1], pauseSeconds: r[2], range: r[3], curve: r[4].split(',').map(x => (x === '' ? null : x / 2)) });

/** Plain observations from two analyses. Thresholds are wide: native speakers differ from each other too. */
export function observations(me, model) {
  const out = [], ratio = me.seconds / model.seconds;
  if (ratio > 1.5) out.push(`You took ${ratio.toFixed(1)} times as long as the recording. Try it again in longer stretches.`);
  else if (ratio < 0.6) out.push('You were much faster than the recording. Check that no word was dropped.');
  else out.push('Your pace is close to the recording.');
  if (me.pauses > model.pauses) out.push(`You paused ${me.pauses} time${me.pauses === 1 ? '' : 's'}; the recording pauses ${model.pauses || 'not once'}${model.pauses ? (model.pauses === 1 ? ' time' : ' times') : ''}.`);
  if (model.range >= 4 && me.range < model.range * 0.5) out.push('Your voice stays flatter than the recording. Follow its rises and falls.');
  return out;
}

/** Two pitch curves drawn over the same width, as an SVG string. */
export function melodySVG(model, me) {
  const W = 600, H = 150, y = v => H / 2 - Math.max(-12, Math.min(12, v)) * (H / 2 - 8) / 12;
  const path = c => { let d = '', pen = false; c.forEach((v, i) => { if (v == null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${(i / Math.max(1, c.length - 1) * W).toFixed(1)} ${y(v).toFixed(1)}`; pen = true; }); return d; };
  const line = (c, color, dash) => `<path d="${path(c)}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"${dash ? ' stroke-dasharray="1 6"' : ''}/>`;
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="Melody of the recording and of your voice"><line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="var(--ink-3)" stroke-opacity=".3"/>${line(model.curve, 'var(--ink-3)')}${me ? line(me.curve, 'var(--accent)') : ''}</svg>`;
}
