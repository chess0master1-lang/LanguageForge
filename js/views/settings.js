import { html, icon, toast } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { MODES } from '../core/tutor.js';
import { DAILY } from '../core/curriculum.js';
import { COURSES } from '../data/courses/registry.js';
import { voiceFor } from '../core/speech.js';
import { LOCAL_MODELS, localSupported } from '../core/localai.js';
import { CATALOG } from '../data/catalog.js';

const MODELS = [['claude-opus-5-5', 'Claude Opus 5.5 — most capable (default)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 — faster, lower cost'], ['claude-haiku-5-5', 'Claude Haiku 5.5 — fastest, lowest cost']];

export default function settings(el) {
  const draw = () => {
    const s = S(); const p = s.profile;
    const sw = 'serviceWorker' in navigator ? (navigator.serviceWorker.controller ? 'Active — the app works offline' : 'Installing… reload once to enable offline use') : 'Not supported in this browser';
    el.innerHTML = html`<div class="page narrow">
      <div class="page-head"><div><h1>Settings</h1><p>Everything is stored on this device.</p></div></div>

      <h2 style="margin:8px 0 10px">Study</h2>
      <div class="card">
        <div class="setting"><div class="txt"><strong>Daily study time</strong><small>Total across all languages; split by each language’s focus.</small></div>
          <select class="input" style="max-width:160px" data-p="dailyGoal">${[...new Set([...DAILY, p.dailyGoal])].sort((a, b) => a - b).map(m => html`<option value="${m}" ${p.dailyGoal === m ? 'selected' : ''}>${m} min</option>`)}</select></div>
        <div class="setting"><div class="txt"><strong>Default conversation correction</strong></div>
          <select class="input" style="max-width:240px" data-p="correction">${[['every', 'Every mistake'], ['significant', 'Significant mistakes'], ['after', 'After the conversation'], ['immersion', 'Full immersion']].map(([k, l]) => html`<option value="${k}" ${p.correction === k ? 'selected' : ''}>${l}</option>`)}</select></div>
        <div class="setting"><div class="txt"><strong>Tutor style</strong></div>
          <select class="input" style="max-width:280px" data-p="tutorMode">${Object.entries(MODES).map(([k, d]) => html`<option value="${k}" ${p.tutorMode === k ? 'selected' : ''}>${d.split(':')[0]}</option>`)}</select></div>
        <div class="setting"><div class="txt"><strong>Interface immersion</strong><small>Replace interface labels with your active language where translations exist.</small></div>
          <select class="input" style="max-width:180px" data-p="immersion">${['Off', 'Navigation', '+ Buttons', 'Maximum'].map((l, i) => html`<option value="${i}" ${p.immersion === i ? 'selected' : ''}>${l}</option>`)}</select></div>
        <div class="setting"><div class="txt"><strong>Languages I already know</strong><small>${p.known.map(k => k.id).join(', ') || 'none'}</small></div><button class="btn sm" id="known">Edit</button></div>
      </div>

      <h2 style="margin:26px 0 10px">Appearance & accessibility</h2>
      <div class="card">
        <div class="setting"><div class="txt"><strong>Theme</strong></div><div class="seg">${['system', 'light', 'dark'].map(t => html`<button data-theme="${t}" aria-pressed="${p.theme === t}">${t[0].toUpperCase() + t.slice(1)}</button>`)}</div></div>
        <div class="setting"><div class="txt"><strong>Reduce motion</strong><small>Also follows your system setting automatically.</small></div><label class="switch"><input type="checkbox" data-p="reducedMotion" ${p.reducedMotion ? 'checked' : ''} aria-label="Reduce motion"><span></span></label></div>
        <div class="setting"><div class="txt"><strong>Text size</strong></div><div class="seg">${[[0.9, 'S'], [1, 'M'], [1.12, 'L'], [1.25, 'XL']].map(([v, l]) => html`<button data-fs="${v}" aria-pressed="${p.fontScale === v}">${l}</button>`)}</div></div>
      </div>

      <h2 style="margin:26px 0 10px">Reminders</h2>
      <div class="card">
        <p class="small muted">A web app can’t reliably wake your phone without a push server, and LanguageForge doesn’t run one. The dependable option is a calendar reminder — it works on iPhone with the app closed.</p>
        <div class="row" style="margin-top:10px"><input class="input" type="time" id="rt" value="${p.reminderTime}" style="max-width:140px"><button class="btn" id="ics">${icon('calendar', 18)} Add daily reminder to my calendar (.ics)</button></div>
        <p class="tiny faint" style="margin-top:8px">No manipulative notifications: one calm reminder at the time you choose, and you can delete it any time in your calendar.</p>
      </div>

      <h2 style="margin:26px 0 10px">AI tutor <span class="tag ai">optional</span></h2>
      <div class="card">
        <p class="small">LanguageForge works fully without AI. For open conversation, corrections of your writing and talks, and a chat tutor, choose a <strong>model on your own computer</strong> (Ollama or LM Studio, free and private), a <strong>free on-device model</strong> (runs in this browser, private, no key; a one-time download of several GB and a computer with a recent GPU work best) or <strong>your own</strong> Anthropic API key (strongest, especially for smaller languages).</p>
        <ul class="small muted" style="padding-left:18px"><li>The key is stored only in this browser’s local storage and sent only to Anthropic’s API. It is never included in backups.</li>
          <li><strong>Usage is billed to your Anthropic account.</strong> Nothing is called unless you use an AI feature.</li>
          <li>AI answers are always labelled. They can be wrong, especially for Coptic, Aramaic and other low-resource languages.</li>
          <li>Keep keys private — anyone with access to this device and browser profile could read it.</li></ul>
        <div class="setting"><div class="txt"><strong>Enable AI features</strong></div><label class="switch"><input type="checkbox" id="ai-on" ${s.ai.enabled ? 'checked' : ''} aria-label="Enable AI"><span></span></label></div>
        <div class="field" style="margin-top:8px"><label for="ai-provider">AI source</label><select class="input" id="ai-provider"><option value="pc" ${s.ai.provider === 'pc' ? 'selected' : ''}>On my computer: Ollama, LM Studio or similar (free)</option><option value="local" ${s.ai.provider === 'local' ? 'selected' : ''}>On this device — free and private (WebGPU)</option><option value="claude" ${s.ai.provider === 'claude' ? 'selected' : ''}>Claude — your own Anthropic API key (billed to you)</option></select></div>
        <div class="card flat" style="margin-top:10px"><div class="field"><label for="ai-pc-url">Model on my computer: server address</label><input class="input" id="ai-pc-url" inputmode="url" autocomplete="off" value="${s.ai.pcUrl}"></div>
          <div class="field" style="margin-top:8px"><label for="ai-pc-model">Model</label><select class="input" id="ai-pc-model">${s.ai.pcModel ? html`<option selected>${s.ai.pcModel}</option>` : html`<option value="">Press “Find models”</option>`}</select></div>
          <div class="row" style="margin-top:8px"><button class="btn" id="ai-pc-find">Find models</button><span id="ai-pc-res" class="small" role="status"></span></div>
          <details class="small muted" style="margin-top:8px"><summary>If it does not connect</summary><p style="margin-top:6px">The server must allow this page. For Ollama, set the environment variable <code>OLLAMA_ORIGINS</code> to <code>${location.origin}</code> and restart Ollama. For LM Studio, turn on CORS in the server settings. This works in a browser on the same computer; a phone cannot reach it from the published site.</p><p>These models are not tested by LanguageForge for your language: expect mistakes.</p></details></div>
        <div class="field" style="margin-top:8px"><label for="ai-local">On-device model</label><select class="input" id="ai-local">${LOCAL_MODELS.map(m => html`<option value="${m.id}" ${s.ai.localModel === m.id ? 'selected' : ''}>${m.label}</option>`)}</select>
          <p class="tiny faint" style="margin-top:6px">${localSupported() ? 'WebGPU is available in this browser.' : 'This browser has no WebGPU, so the on-device model can’t run here. Try current Chrome or Edge on a computer, or use an API key.'} ${LOCAL_MODELS.some(m => m.passed?.length) ? `Passed our conversation test: ${LOCAL_MODELS.filter(m => m.passed?.length).map(m => `${m.label.split(' — ')[0]} in ${m.passed.map(id => CATALOG.find(l => l.id === id)?.name || id).join(', ')}`).join('; ')}. Elsewhere expect more mistakes.` : 'None of these has passed our conversation test in any language yet: expect mistakes and false corrections.'} Answers are labelled AI-generated.</p>
          <div class="row" style="margin-top:6px"><button class="btn" id="ai-local-load">Download &amp; test on-device model</button><span id="ai-local-res" class="small"></span></div></div>
        <div class="field" style="margin-top:8px"><label for="ai-key">Anthropic API key</label><input class="input" id="ai-key" type="password" autocomplete="off" placeholder="sk-ant-…" value="${s.ai.apiKey}"></div>
        <div class="field" style="margin-top:10px"><label for="ai-model">Model</label><select class="input" id="ai-model">${MODELS.map(([k, l]) => html`<option value="${k}" ${s.ai.model === k ? 'selected' : ''}>${l}</option>`)}</select></div>
        <div class="row" style="margin-top:12px"><button class="btn primary" id="ai-save">Save</button><button class="btn" id="ai-test">Test connection</button><span id="ai-res" class="small"></span></div>
      </div>

      <h2 style="margin:26px 0 10px">Your data</h2>
      <div class="card">
        <div class="setting"><div class="txt"><strong>Export backup</strong><small>All progress, cards, plans and settings as a JSON file (API key excluded). Use it to move devices or keep a copy.</small></div><button class="btn sm" id="exp">${icon('download', 16)} Export</button></div>
        <div class="setting"><div class="txt"><strong>Import backup</strong><small>Replaces current progress on this device.</small></div><label class="btn sm">${icon('upload', 16)} Import<input type="file" id="imp" accept="application/json,.json" hidden></label></div>
        <div class="setting"><div class="txt"><strong>Sync</strong><small>There is no cloud sync server (to avoid accounts and recurring costs). To sync, export here and import on the other device — e.g. via iCloud Drive or AirDrop.</small></div></div>
        <div class="setting"><div class="txt"><strong>Offline</strong><small>${sw}. All lessons, content and progress work offline; fonts are cached after first use. AI features need a connection.</small></div></div>
        <div class="setting"><div class="txt"><strong>Language packs offline</strong><small id="packstat">Checking…</small></div><button class="btn sm" id="dlpacks">${icon('download', 16)} Download all</button></div>
        <div class="setting"><div class="txt"><strong>Voices on this device</strong><small>${Object.keys(S().courses).map(id => COURSES[id]).filter(Boolean).map(c => `${c.name}: ${voiceFor(c) ? voiceFor(c).lang : c.tts.length ? 'none installed' : 'not supported'}`).join(' · ')}</small></div></div>
        <div class="setting"><div class="txt"><strong style="color:var(--bad)">Reset all progress</strong><small>Deletes all learning data on this device. Export first if unsure.</small></div><button class="btn sm danger" id="reset">Reset…</button></div>
      </div>
      <p class="tiny faint" style="margin-top:18px">Sentences for 296 languages: <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> contributors, CC BY 2.0 FR. Native audio: individual Tatoeba contributors under the licence shown with each recording. Authentic reading: Wikipedia, and definitions: Wiktionary (CC BY-SA 4.0). <a href="docs/DATA.md" target="_blank" rel="noopener">Data sources & licences</a>.</p>
      <p class="tiny faint">LanguageForge <span id="ver"></span> · local-first PWA · <a href="#/science">How it teaches</a> · <a href="docs/PROGRESS.md" target="_blank" rel="noopener">Development progress</a></p>
    </div>`;
  };
  const packStatus = async () => {
    const box = el.querySelector('#packstat'); if (!box) return;
    const { packFor } = await import('../data/packs.js');
    const codes = [...new Set(Object.keys(S().courses).map(id => packFor(id)?.code).filter(Boolean))];
    if (!codes.length || typeof caches === 'undefined') { box.textContent = codes.length ? 'Offline storage not available in this browser.' : 'None of your languages use a downloadable pack.'; return; }
    const have = await Promise.all(codes.map(c => caches.match(`data/packs/${c}.json`, { ignoreSearch: true }).then(Boolean).catch(() => false)));
    box.textContent = `${have.filter(Boolean).length} of ${codes.length} packs for your languages are stored on this device. Native-speaker audio streams from Tatoeba and needs a connection.`;
  };
  setTimeout(packStatus, 50);
  if (typeof caches !== 'undefined') caches.keys().then(ks => { const v = ks.filter(k => k.startsWith('lf-v')).pop(), out = el.querySelector('#ver'); if (v && out) out.textContent = v.slice(3); }).catch(() => {});
  el.onchange = e => {
    const t = e.target;
    if (t.dataset.p) store.update(s => { s.profile[t.dataset.p] = t.type === 'checkbox' ? t.checked : isNaN(Number(t.value)) ? t.value : Number(t.value); });
    if (t.id === 'imp' && t.files[0]) {
      const r = new FileReader();
      r.onload = () => { try { if (!confirm('Replace all progress on this device with this backup?')) return; store.importJSON(r.result); toast('Backup imported.'); draw(); } catch (err) { toast(err.message, 'error'); } };
      r.readAsText(t.files[0]);
    }
    if (t.id === 'rt') store.update(s => { s.profile.reminderTime = t.value; });
  };
  el.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.theme) { store.update(s => { s.profile.theme = b.dataset.theme; }); draw(); }
    if (b.dataset.fs) { store.update(s => { s.profile.fontScale = Number(b.dataset.fs); }); draw(); }
    if (b.id === 'known') go('#/welcome');
    if (b.id === 'exp') { const blob = new Blob([store.exportJSON()], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `languageforge-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); }
    if (b.id === 'reset' && confirm('Permanently delete all LanguageForge progress on this device? This cannot be undone.')) { store.reset(); toast('Progress reset.'); go('#/welcome'); }
    if (b.id === 'ics') downloadICS(S().profile.reminderTime);
    if (b.id === 'dlpacks') {
      b.disabled = true; b.textContent = 'Downloading…';
      const { ensureCourses } = await import('../data/packs.js'), { keepOffline } = await import('../core/offline.js');
      await ensureCourses(Object.keys(S().courses));
      const r = await keepOffline();
      toast(r.failed ? `${r.failed} file${r.failed === 1 ? '' : 's'} could not be saved. Check your connection and try again.` : 'Your languages are saved for offline use.'); b.disabled = false; b.textContent = 'Download all'; packStatus();
    }
    if (b.id === 'ai-local-load') {
      const model = el.querySelector('#ai-local').value;
      store.update(s => { s.ai.localModel = model; });
      const out = el.querySelector('#ai-local-res'); b.disabled = true;
      try {
        const { askLocal } = await import('../core/localai.js');
        const r = await askLocal({ model, system: 'Reply with the single word OK.', messages: [{ role: 'user', content: 'ping' }], maxTokens: 10, onProgress: p => { out.textContent = `${Math.round((p.progress || 0) * 100)}% · ${p.text.slice(0, 60)}`; } });
        out.textContent = `Ready on this device ✓ (${r.text.slice(0, 20)})`;
      } catch (err) { out.textContent = err.message; }
      b.disabled = false;
      return;
    }
    if (b.id === 'ai-pc-find') {
      const out = el.querySelector('#ai-pc-res'), box = el.querySelector('#ai-pc-model'), url = el.querySelector('#ai-pc-url').value; b.disabled = true; out.textContent = 'Looking…';
      try {
        const { pcModels } = await import('../core/tutor.js'), list = await pcModels(url), was = S().ai.pcModel;
        box.innerHTML = list.map(m => html`<option ${m === was ? 'selected' : ''}>${m}</option>`.toString()).join('') || '<option value="">No models installed</option>';
        if (list.length) el.querySelector('#ai-provider').value = 'pc';
        out.textContent = list.length ? `${list.length} model${list.length === 1 ? '' : 's'} found. Choose one, turn on “Enable AI features” and save.` : 'The server is running but has no models.';
      } catch (err) { out.textContent = err.message; }
      b.disabled = false; return;
    }
    if (b.id === 'ai-save' || b.id === 'ai-test') {
      const key = el.querySelector('#ai-key').value.trim();
      store.update(s => { s.ai.enabled = el.querySelector('#ai-on').checked; s.ai.apiKey = key; s.ai.model = el.querySelector('#ai-model').value; s.ai.provider = el.querySelector('#ai-provider').value; s.ai.pcUrl = el.querySelector('#ai-pc-url').value.trim(); s.ai.pcModel = el.querySelector('#ai-pc-model').value; s.ai.localModel = el.querySelector('#ai-local').value; });
      if (b.id === 'ai-save') { toast('AI settings saved.'); return; }
      const out = el.querySelector('#ai-res'); out.textContent = 'Testing…';
      try { const { askAI } = await import('../core/tutor.js'); const r = await askAI(S().ai, { system: 'Reply with the single word OK.', messages: [{ role: 'user', content: 'ping' }], maxTokens: 2000 }); out.textContent = `Connected ✓ (${r.text.slice(0, 20)})`; }
      catch (err) { out.textContent = err.message; }
    }
  };
  draw();
}

function downloadICS(time = '08:00') {
  const [h, m] = time.split(':');
  const d = new Date(); d.setDate(d.getDate() + 1);
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const url = location.href.split('#')[0];
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LanguageForge//Reminder//EN', 'BEGIN:VEVENT', `UID:lf-daily-${Date.now()}@languageforge`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${ymd}T${h}${m}00`, 'DURATION:PT15M', 'RRULE:FREQ=DAILY', 'SUMMARY:LanguageForge — daily lesson', `DESCRIPTION:Open ${url}`, `URL:${url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time for your LanguageForge lesson', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'languageforge-reminder.ics'; a.click();
}
