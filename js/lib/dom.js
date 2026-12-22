// Tiny DOM helpers. No framework: views return HTML strings and wire events after mount.

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Tagged template that escapes interpolations unless wrapped with raw(). Arrays are joined. */
export function html(strings, ...vals) {
  let out = '';
  strings.forEach((s, i) => {
    out += s;
    if (i < vals.length) out += typeof vals[i] === 'boolean' && /\saria-[a-z]+="$/.test(s) ? String(vals[i]) : render(vals[i]);   // aria-pressed="false" says something, an empty value does not
  });
  return new Raw(out);
}
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
export const raw = s => new Raw(String(s ?? ''));
function render(v) {
  if (v == null || v === false) return '';
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(render).join('');
  return esc(v);
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Delegate events: on(root, 'click', '[data-act]', handler) */
export function on(root, type, sel, fn) {
  const h = e => {
    const t = e.target.closest(sel);
    if (t && root.contains(t)) fn(e, t);
  };
  root.addEventListener(type, h);
  return () => root.removeEventListener(type, h);
}

export function dirAttr(dir) { return dir === 'rtl' ? 'rtl' : 'ltr'; }

/** Wrap target-language text with lang/dir so RTL and mixed-direction text render correctly. */
export function tl(text, course, cls = '') {
  if (!course) return html`<span class="${cls}">${text}</span>`;
  return html`<bdi class="tl ${cls} script-${course.script}" lang="${course.bcp47 || ''}" dir="${dirAttr(course.dir)}">${text}</bdi>`;
}

export function shuffle(arr, rnd = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Deterministic PRNG (mulberry32) — used where tests need reproducibility. */
export function rng(seed = 1) {
  let t = seed >>> 0;
  return () => {
    t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function fmtMin(m) {
  m = Math.round(m);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

export function dayKey(d = new Date()) {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}

export function toast(msg, kind = 'info') {
  if (typeof document === 'undefined') return;
  let host = document.getElementById('toasts');
  if (!host) return;
  const el = document.createElement('div');
  el.className = `toast toast-${kind}`;
  el.setAttribute('role', 'status');
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2600);
}

export const icon = (name, size = 20) => raw(`<svg class="ic" width="${size}" height="${size}" aria-hidden="true"><use href="#i-${name}"/></svg>`);
