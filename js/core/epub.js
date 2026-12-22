// Text of an EPUB book, read on the device: a zip archive with XHTML chapters in the order its package file gives.
// Books with copy protection are refused, not opened.
import { inflateSync } from './gunzip.js';

export const EPUB_TEXT = 12e6;   // characters of chapters, unpacked: longer than any novel, and a guard against malicious archives
const fail = m => { throw Object.assign(new Error(m), { say: m }); };

/** Zip archive (Uint8Array) → Map name → async () => bytes. */
export function unzip(b) {
  const d = new DataView(b.buffer, b.byteOffset, b.length), files = new Map(); let e = b.length - 22;
  while (e >= 0 && e > b.length - 65558 && d.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0 || d.getUint32(e, true) !== 0x06054b50) fail('This file is not an EPUB book, or it is damaged.');
  let p = d.getUint32(e + 16, true);
  for (let i = d.getUint16(e + 10, true); i > 0 && p + 46 <= b.length && d.getUint32(p, true) === 0x02014b50; i--) {
    const flags = d.getUint16(p + 8, true), method = d.getUint16(p + 10, true), packed = d.getUint32(p + 20, true), size = d.getUint32(p + 24, true), n = d.getUint16(p + 28, true), at = d.getUint32(p + 42, true);
    files.set(new TextDecoder().decode(b.subarray(p + 46, p + 46 + n)), { size, read: async () => {
      if (flags & 1) fail('This book is copy-protected, so it cannot be opened here.');
      const start = at + 30 + d.getUint16(at + 26, true) + d.getUint16(at + 28, true), raw = b.subarray(start, start + packed);
      if (raw.length > EPUB_TEXT) fail('This book is too long to open in one piece.'); if (method === 0) return raw; if (method !== 8) fail('This book uses a compression this app cannot read.');
      if (size > EPUB_TEXT) fail('This book is too long to open in one piece.');
      return inflateSync(raw, 0, size);
    } });
    p += 46 + n + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
  }
  return files;
}

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', shy: '' };
const named = n => { if (n in NAMED) return NAMED[n]; if (!globalThis.document) return `&${n};`; const t = document.createElement('textarea'); t.innerHTML = `&${n};`; return t.value; };   // n is letters and digits only
const decode = s => s.replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z][a-z0-9]{1,30}));/gi, (m, h, n, w) => { if (w) return named(w); const c = h ? Number.parseInt(h, 16) : +n; return c && c <= 0x10ffff ? String.fromCodePoint(c) : ''; });
const DROP = new Set(['head', 'script', 'style', 'rt', 'rp', 'svg', 'nav']), BLOCK = new Set(['p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'ul', 'ol', 'blockquote', 'section', 'article', 'tr', 'table', 'td', 'th', 'dd', 'dt', 'dl', 'figure', 'figcaption', 'hr', 'body', 'pre']);
const NOTE = /^\s*[[(]?(?:\d{1,4}|[*†‡§]{1,3})[\])]?\s*$/;   // “1”, “[12]”, “*”: a reference to a note
/** XHTML → plain text, a blank line between blocks, without note references and reading aids over characters (ruby). One pass, so that broken or hostile markup cannot hang the page. */
export function htmlText(x) {
  const low = x.toLowerCase(), out = [], none = new Set(); let i = 0;
  const past = (what, from) => { const at = none.has(what) ? -1 : low.indexOf(what, from); if (at < 0) none.add(what); return at; };
  while (i < x.length) {
    const a = x.indexOf('<', i); if (a < 0) { out.push(x.slice(i)); break; }
    out.push(x.slice(i, a));
    if (low.startsWith('<!--', a)) { const e = past('-->', a + 4); if (e < 0) break; i = e + 3; continue; }
    const e = past('>', a); if (e < 0) break;
    i = e + 1; const [, close, name] = /^<(\/?)(?:\w+:)?(\w+)/.exec(low.slice(a, Math.min(e, a + 40))) || []; if (!name) continue;
    if (BLOCK.has(name)) out.push('\n\n'); else if (name === 'br') out.push(' ');
    if (close || x[e - 1] === '/') continue;
    if (DROP.has(name)) { const z = past(`</${name}`, i), g = z < 0 ? -1 : low.indexOf('>', z); if (g >= 0) i = g + 1; }
    else if (name === 'sup' || name === 'a') { const part = low.slice(i, i + 300), z = part.indexOf(`</${name}`), g = z < 0 ? -1 : part.indexOf('>', z); if (g >= 0 && NOTE.test(part.slice(0, z).replace(/<[^<>]*>/g, ''))) i += g + 1; }
  }
  return decode(out.join('')).split(/\n[^\S\n]*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n\n');
}
/** The start tags with a name, whatever their prefix, in order. */
function tagsOf(x, name) {
  const out = [], re = new RegExp(`^<(?:[\\w.-]+:)?${name}[\\s/>]`, 'i');
  for (let a = x.indexOf('<'); a >= 0;) { const e = x.indexOf('>', a); if (e < 0) break; if (re.test(x.slice(a, Math.min(e + 1, a + 60)))) out.push(x.slice(a, e + 1)); a = x.indexOf('<', e); }
  return out;
}
const attr = (tag, name) => decode(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag)?.slice(1).find(x => x != null) ?? '');
const resolve = (dir, href) => { const out = []; let h = href.split('#')[0]; try { h = decodeURIComponent(h); } catch { /* a bare % in a file name */ } for (const s of `${dir}${h}`.split('/')) { if (s === '..') out.pop(); else if (s && s !== '.') out.push(s); } return out.join('/'); };

/** { title, text } of a book. Errors carry a sentence for the reader in `say`. */
export async function readEpub(bytes) {
  const files = unzip(bytes), text = async n => { const f = files.get(n); return f ? new TextDecoder().decode(await f.read()) : ''; };
  const opfPath = attr(tagsOf(await text('META-INF/container.xml'), 'rootfile')[0] || '', 'full-path'), opf = await text(opfPath);
  if (!opf) fail('This file is not an EPUB book, or it is damaged.');
  const dir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '', items = new Map();
  for (const t of tagsOf(opf, 'item')) items.set(attr(t, 'id'), { path: resolve(dir, attr(t, 'href')), type: attr(t, 'media-type'), nav: /\bnav\b/.test(attr(t, 'properties')) });
  const chapters = tagsOf(opf, 'itemref').map(t => items.get(attr(t, 'idref'))).filter(x => x && !x.nav && /html/i.test(x.type)).map(x => x.path);
  // fonts may be scrambled in any book; chapters are only in a protected one
  const locked = new Set(tagsOf(await text('META-INF/encryption.xml'), 'CipherReference').map(t => resolve('', attr(t, 'URI'))));
  if (files.has('META-INF/rights.xml') || chapters.some(c => locked.has(c))) fail('This book is copy-protected, so it cannot be opened here.');
  if (chapters.reduce((n, c) => n + (files.get(c)?.size || 0), 0) > EPUB_TEXT) fail('This book is too long to open in one piece.');
  const parts = []; for (const c of chapters) parts.push(htmlText(await text(c)));
  const a = opf.search(/<dc:title[\s>]/i), z = a < 0 ? -1 : opf.indexOf('</dc:title', a);
  return { title: z < 0 ? '' : htmlText(opf.slice(a, Math.min(z, a + 2000))).replace(/\s+/g, ' '), text: parts.filter(Boolean).join('\n\n') };
}
