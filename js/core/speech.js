// Browser speech: text-to-speech (SpeechSynthesis), speech recognition (where the browser supports
// it for the language), and microphone recording with simple, honest signal measurements.
// No server, no fake scores: if a capability is missing, callers get `false` and must say so.

let voices = [];
function loadVoices() { try { voices = window.speechSynthesis?.getVoices() || []; } catch { voices = []; } }
if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

export function voiceFor(course) {
  if (!course?.tts?.length || typeof window === 'undefined' || !window.speechSynthesis) return null;
  if (!voices.length) loadVoices();
  for (let i = 0; i < course.tts.length; i++) {
    const want = course.tts[i].toLowerCase();
    const v = voices.find(x => x.lang?.toLowerCase().replace('_', '-') === want) || (want.length === 2 && voices.find(x => x.lang?.toLowerCase().startsWith(want)));
    if (v) return { voice: v, lang: v.lang, exact: i === 0 || want.length > 2 && i < 2, preferred: course.tts[0] };
  }
  return null;
}
export const hasTTS = course => !!voiceFor(course);

export function speak(text, course, { rate = 1 } = {}) {
  return new Promise(resolve => {
    const vf = voiceFor(course);
    if (!vf) return resolve(false);
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = vf.voice; u.lang = vf.lang; u.rate = rate;
      u.onend = () => resolve(true); u.onerror = () => resolve(false);
      window.speechSynthesis.speak(u);
    } catch { resolve(false); }
  });
}

const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
export const hasSR = course => !!(SR && course?.sr);

export function recognize(course, { timeout = 8000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!hasSR(course)) return reject(new Error('Speech recognition is not available for this language in this browser.'));
    const rec = new SR();
    rec.lang = course.sr; rec.interimResults = false; rec.maxAlternatives = 3; rec.continuous = false;
    let done = false;
    const t = setTimeout(() => { try { rec.stop(); } catch { /* */ } }, timeout);
    rec.onresult = e => {
      done = true; clearTimeout(t);
      const alts = [...e.results[0]].map(a => ({ transcript: a.transcript, confidence: a.confidence }));
      resolve({ transcript: alts[0]?.transcript || '', alternatives: alts });
    };
    rec.onerror = e => { clearTimeout(t); if (!done) reject(new Error(e.error === 'not-allowed' ? 'Microphone permission was denied.' : `Recognition error: ${e.error}`)); };
    rec.onend = () => { clearTimeout(t); if (!done) resolve({ transcript: '', alternatives: [] }); };
    try { rec.start(); } catch (err) { reject(err); }
  });
}

/** Continuous recognition until stopWhen() resolves. Returns the concatenated final transcript. */
export function recognizeLong(course, { stopWhen } = {}) {
  return new Promise((resolve, reject) => {
    if (!hasSR(course)) return reject(new Error('Speech recognition is not available for this language in this browser.'));
    const rec = new SR();
    rec.lang = course.sr; rec.interimResults = false; rec.continuous = true; rec.maxAlternatives = 1;
    const parts = []; let stopped = false;
    rec.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) parts.push(e.results[i][0].transcript); };
    rec.onerror = e => { if (e.error === 'not-allowed') { stopped = true; reject(new Error('Microphone permission was denied.')); } };
    rec.onend = () => { if (!stopped) { try { rec.start(); } catch { /* restart after silence */ } } else resolve({ transcript: parts.join(' ').trim() }); };
    try { rec.start(); } catch (err) { reject(err); return; }
    Promise.resolve(stopWhen?.()).then(() => { stopped = true; try { rec.stop(); } catch { resolve({ transcript: parts.join(' ').trim() }); } });
  });
}

export const canRecord = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';

/** Record from the microphone. Returns a controller; stop() resolves to { url, blob, duration, envelope, voicedRatio }. */
export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', ''].find(m => !m || MediaRecorder.isTypeSupported?.(m));
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks = [];
  rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = AC ? new AC() : null;
  const env = [];
  let raf;
  if (ctx) {
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an);
    const buf = new Float32Array(an.fftSize);
    const tick = () => { an.getFloatTimeDomainData(buf); let s = 0; for (const x of buf) s += x * x; env.push(Math.sqrt(s / buf.length)); raf = requestAnimationFrame(tick); };
    tick();
  }
  const t0 = performance.now();
  rec.start();
  return {
    stop: () => new Promise(resolve => {
      rec.onstop = () => {
        cancelAnimationFrame(raf);
        stream.getTracks().forEach(t => t.stop());
        ctx?.close?.();
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
        const peak = Math.max(...env, 0.0001);
        const voiced = env.filter(v => v > peak * 0.18).length;
        resolve({ blob, url: URL.createObjectURL(blob), duration: (performance.now() - t0) / 1000, envelope: env, voicedRatio: env.length ? voiced / env.length : 0 });
      };
      rec.stop();
    }),
  };
}

/** Count pauses longer than minMs in an RMS envelope sampled at ~60 Hz. */
export function pauseStats(envelope, minMs = 350) {
  if (!envelope.length) return { pauses: 0, longest: 0 };
  const peak = Math.max(...envelope);
  const frame = 1000 / 60;
  let run = 0, pauses = 0, longest = 0;
  const start = envelope.findIndex(v => v > peak * 0.18), end = envelope.length - 1 - [...envelope].reverse().findIndex(v => v > peak * 0.18);
  for (let i = Math.max(0, start); i <= end; i++) {
    if (envelope[i] < peak * 0.1) run++;
    else { if (run * frame >= minMs) { pauses++; longest = Math.max(longest, run * frame); } run = 0; }
  }
  return { pauses, longest: Math.round(longest) };
}
