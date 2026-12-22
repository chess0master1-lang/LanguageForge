import { html, raw, icon, tl } from '../lib/dom.js';
import { S, activeCourse } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { hasTTS, hasSR, speak, canRecord, startRecording, recognize, voiceFor } from '../core/speech.js';
import { compareTranscript } from '../core/grading.js';
import { minimalPairExercise, pairSounds, audioUrlOf } from '../core/exercises.js';
import { createRunner } from '../ui/runner.js';
import { recorder } from '../ui/record.js';

// Schematic mid-sagittal section with articulation points (illustrative, not anatomical).
const POINTS = { labial: [52, 118], bilabial: [52, 118], dental: [66, 112], interdental: [62, 116], alveolar: [80, 102], postalveolar: [92, 96], palatal: [116, 88], velar: [146, 96], uvular: [162, 112], pharyngeal: [168, 150], glottal: [170, 186], vowel: [120, 118] };
export function mouth(place = '') {
  const key = Object.keys(POINTS).find(k => place.toLowerCase().includes(k)) || '';
  const pts = place.toLowerCase().split(/[\s/,+-]+/).map(w => POINTS[w]).filter(Boolean);
  const spots = (pts.length ? pts : key ? [POINTS[key]] : []);
  return raw(`<svg viewBox="0 0 220 220" role="img" aria-label="Place of articulation: ${place || 'n/a'}">
    <path d="M40 60 Q60 30 120 30 Q190 34 196 100 L196 210" fill="none" stroke="var(--ink-3)" stroke-width="2"/>
    <path d="M44 108 Q50 112 58 108 L70 106 Q90 96 118 82 Q150 78 160 100 Q166 112 162 124" fill="none" stroke="var(--ink-2)" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M44 128 Q50 124 58 128 L68 132 Q92 140 112 132 Q140 120 160 132 Q170 150 168 196" fill="color-mix(in srgb, var(--accent) 10%, transparent)" stroke="var(--ink-2)" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="60" y="104" width="10" height="9" rx="2" fill="var(--surface)" stroke="var(--ink-3)"/><rect x="60" y="126" width="10" height="8" rx="2" fill="var(--surface)" stroke="var(--ink-3)"/>
    <path d="M176 150 L176 210" stroke="var(--ink-3)" stroke-width="2"/>
    ${Object.entries({ lips: [36, 120], teeth: [62, 100], ridge: [82, 90], palate: [116, 76], velum: [150, 86], uvula: [170, 116], pharynx: [184, 150], glottis: [184, 190] }).map(([n, [x, y]]) => `<text x="${x}" y="${y}" font-size="8.5" fill="var(--ink-3)" text-anchor="middle">${n}</text>`).join('')}
    ${spots.map(([x, y]) => `<circle class="spot" cx="${x}" cy="${y}" r="8"><animate attributeName="r" values="7;10;7" dur="1.6s" repeatCount="indefinite"/></circle>`).join('')}
  </svg>`);
}

export default function pronunciation(el, [courseId]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/library">Add a language</a></div></div>`; return; }
  const tts = hasTTS(course), sr = hasSR(course), rec = canRecord();
  const vf = voiceFor(course);
  let rate = 1, ctl = null;
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Pronunciation Lab</h1><p>Hear the contrast, learn where it’s made, then produce it and compare. ${course.name}.</p></div></div>
    <div class="grid g3" style="margin-bottom:18px">
      <div class="card flat"><strong>Reference audio</strong><p class="small muted">${tts ? `Device voice: ${vf.voice.name} (${vf.lang}). Synthetic, not a recording of a native speaker.` : `No ${course.name} voice available. ${course.ttsNote || ''}`}</p></div>
      <div class="card flat"><strong>Automatic checking</strong><p class="small muted">${sr ? `Browser recognition for ${course.sr}: checks whether your words are understood (intelligibility). It does not measure individual phonemes.` : 'Not supported for this language here — so no score is shown. Compare recordings by ear.'}</p></div>
      <div class="card flat"><strong>Your recordings</strong><p class="small muted">${rec ? 'Stay on this device; nothing is uploaded.' : 'Microphone recording isn’t available in this browser.'}</p></div>
    </div>
    ${tts || course.vocab.some(v => v.audio) ? html`<div class="card row" style="margin-bottom:18px"><label for="rate" class="label">Playback speed</label><input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="1" style="flex:1;max-width:320px"><span id="rate-v" class="small">1.00×</span>
      ${pairSounds(course).length ? html`<span class="spacer"></span><button class="btn primary" data-a="quiz">${icon('practice')} Minimal-pair test</button>` : ''}</div>` : ''}
    <div id="quiz"></div>
    ${(() => { const nat = course.vocab.filter(v => v.audio && !v.reserved).slice(0, 12); return nat.length ? html`<div class="section-title"><h2>Native-speaker recordings</h2><span class="small muted">${course.vocab.filter(v => v.audio).length} recorded sentences; each shows its source</span></div>
      <div class="stack">${nat.map(v => html`<div class="card flat"><div class="row nowrap"><button class="btn sm" data-native="${v.id}" aria-label="Play recording">${icon('play', 14)}</button><span class="${`script-${course.script}`}" dir="${course.dir}" style="flex:1">${v.t}</span>${rec ? html`<button class="btn sm ghost" data-rec="${v.t}">${icon('mic', 14)} Shadow</button>` : ''}</div><div class="tiny faint" style="margin-top:4px">${v.en[0]} · ${v.audio[1]} (${v.audio[2]})</div><div class="rec-out"></div></div>`)}</div>
      <p class="tiny faint" style="margin-top:6px">Real human recordings with their licences. They follow the speed slider.</p>` : ''; })()}
    ${course.traditions ? html`<div class="section-title"><h2>Pronunciation traditions</h2></div><div class="grid g3">${course.traditions.map(t => html`<div class="card"><span class="tag ${t.status.startsWith('Living') ? 'verified' : 'starter'}">${t.status}</span><h3 style="margin-top:8px">${t.name}</h3><p class="small muted" style="margin-top:6px">${t.desc}</p></div>`)}</div>` : ''}
    ${course.soundPairs?.length ? html`<div class="section-title"><h2>One sound apart</h2><span class="small muted">${course.soundPairs.reduce((a, s) => a + s.pairs.length, 0)} pairs of real words</span></div>
      <div class="stack">${course.soundPairs.map(s => html`<details class="card"><summary><strong>${s.name}</strong> <span class="small muted">${s.pairs.length} pairs</span></summary><div class="stack" style="margin-top:10px">${s.pairs.map(([a, b, ga, gb, ia, ib]) => html`<div class="row" style="flex-wrap:wrap">${[[a, ga, ia], [b, gb, ib]].map(([w, g, i]) => html`<span class="row nowrap" style="flex:1 1 220px">${tts ? html`<button class="btn sm" data-say="${w}">${icon('volume', 14)} ${tl(w, course)}</button>` : html`<strong>${tl(w, course)}</strong>`}<span class="tiny muted">${i} ${g}</span></span>`)}</div>`)}</div></details>`)}</div>
      <p class="tiny faint" style="margin-top:6px">Words, meanings and transcriptions: English Wiktionary (CC BY-SA). Accents differ: some speakers may not make every one of these distinctions.</p>` : ''}
    <div class="section-title"><h2>Sounds</h2><span class="small muted">${course.sounds.length} focus sound${course.sounds.length === 1 ? '' : 's'}</span></div>
    ${course.sounds.length ? html`<div class="stack-lg">${course.sounds.map(s => html`<div class="card"><div class="sound-grid">
      <div><div class="row"><span style="font-size:2rem" class="${`script-${course.script}`}">${s.sym}</span><span class="tag">${s.ipa}</span><span class="tiny faint">${s.place} · ${s.manner}</span></div>
        <h3 style="margin-top:6px">${s.name}</h3><p class="small" style="margin-top:6px">${s.desc}</p>${s.tip ? html`<p class="small muted">Tip: ${s.tip}</p>` : ''}
        ${s.pairs?.length ? html`<div class="stack" style="margin-top:10px">${s.pairs.map(([a, b, ga, gb]) => html`<div class="row"><span class="tag">pair</span>
          <button class="btn sm" data-say="${a}">${tts ? icon('volume', 14) : ''} ${tl(a, course)}</button><span class="tiny faint">${ga}</span>
          <button class="btn sm" data-say="${b}">${tts ? icon('volume', 14) : ''} ${tl(b, course)}</button><span class="tiny faint">${gb}</span>
          ${rec ? html`<button class="btn sm ghost" data-rec="${a}">${icon('mic', 14)} Try “${a}”</button>` : ''}</div>`)}</div>` : ''}
        <div class="rec-out" data-out="${s.id}"></div></div>
      <div class="mouth">${mouth(s.place)}<p class="tiny faint" style="text-align:center">Schematic — place: ${s.place}</p></div></div></div>`)}</div>`
    : html`<div class="card empty"><p>No pronunciation focus sounds authored for ${course.name} yet.</p></div>`}
    <div class="callout" style="margin-top:20px">${icon('info')}<div>Rhythm, stress and intonation: use <a href="#/practice/${course.id}/shadow">Shadowing</a> and <a href="#/practice/${course.id}/timed">Timed speaking</a>. To see your melody beside a native recording, open the <a href="#/speaking/${course.id}">Speaking Studio</a>.</div></div>
  </div>`;
  el.oninput = e => { if (e.target.id === 'rate') { rate = Number(e.target.value); el.querySelector('#rate-v').textContent = `${rate.toFixed(2)}×`; } };
  el.onclick = async e => {
    const say = e.target.closest('[data-say]'); if (say) { speak(say.dataset.say, course, { rate }); return; }
    const nat = e.target.closest('[data-native]'); if (nat) { const v = course.byVocabId[nat.dataset.native]; const a = new Audio(audioUrlOf(v)); a.playbackRate = rate; a.play().catch(() => {}); return; }
    const r = e.target.closest('[data-rec]');
    if (r) {
      const out = r.closest('.card').querySelector('.rec-out');
      if (sr) {
        r.disabled = true; out.innerHTML = '<p class="small muted">Listening…</p>';
        try { const res = await recognize(course); const cmp = compareTranscript(res.transcript, r.dataset.rec, course); out.innerHTML = html`<p class="small">Heard: <strong>${res.transcript || '—'}</strong> · ${cmp.accuracy === 1 ? 'understood as the target word ✓' : 'not recognised as the target word'}</p><p class="tiny faint">Intelligibility check only.</p>`.toString(); }
        catch (err) { out.innerHTML = `<p class="small">${err.message}</p>`; }
        r.disabled = false;
      } else if (!ctl) { try { ctl = await startRecording(); r.innerHTML = `${icon('stop', 14)} Stop`; } catch { out.innerHTML = '<p class="small">Microphone unavailable.</p>'; } }
      else { const res = await ctl.stop(); ctl = null; r.innerHTML = `${icon('mic', 14)} Try again`; out.innerHTML = html`<div class="row" style="margin-top:8px"><audio controls src="${res.url}"></audio>${tts ? html`<button class="btn sm" data-say="${r.dataset.rec}">Model</button>` : ''}</div>`.toString(); }
      return;
    }
    if (e.target.closest('[data-a=quiz]')) {
      const items = pairSounds(course).flatMap(s => s.pairs.map((_, i) => minimalPairExercise(course, s, i, Math.random, tts))).filter(Boolean).sort(() => Math.random() - 0.5).slice(0, 20);
      const host = el.querySelector('#quiz'); const rc = recorder();
      createRunner(host, { course, items, onAnswer: rc.onAnswer, onOverride: rc.onOverride, onFinish: sm => { host.innerHTML = html`<div class="card" style="margin-bottom:18px"><h3>Discrimination: ${sm.correct}/${sm.total}</h3><p class="small muted">Perception usually improves before production. Note: only one synthetic voice is available, so this is low-variability training.</p></div>`.toString(); } });
    }
  };
  return () => { try { ctl?.stop(); } catch { /* */ } };
}
