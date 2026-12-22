// Language data on the published site is gzip-compressed (scripts/deploy/build_site.mjs): GitHub Pages caps a site at 1 GB.
// dataFetch(path) returns a Response with the plain JSON whichever form the site holds. DecompressionStream needs
// Safari 16.4; older iPhones use the small inflater below (RFC 1951/1952).
const LEN = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const LEX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DST = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
const DEX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
const ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

function table(lengths) {
  const count = new Uint16Array(16), offs = new Uint16Array(16), symbols = new Uint16Array(lengths.length);
  for (const l of lengths) count[l]++;
  count[0] = 0;
  for (let i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1];
  lengths.forEach((l, s) => { if (l) symbols[offs[l]++] = s; });
  return { count, symbols };
}

/** Decompress one gzip member (Uint8Array → Uint8Array). */
export function gunzipSync(b) {
  if (b[0] !== 0x1f || b[1] !== 0x8b || b[2] !== 8) throw new Error('not gzip data');
  const flags = b[3]; let p = 10;
  if (flags & 4) p += 2 + b[p] + (b[p + 1] << 8);
  if (flags & 8) while (b[p++]);
  if (flags & 16) while (b[p++]);
  if (flags & 2) p += 2;
  return inflateSync(b, p, new DataView(b.buffer, b.byteOffset, b.length).getUint32(b.length - 4, true));
}
/** Raw deflate data from byte `p` on, `size` bytes when unpacked. */
export function inflateSync(b, p, size) {
  const n = b.length, out = new Uint8Array(size);
  let o = 0, hold = 0, have = 0, last = 0;
  const bits = k => { while (have < k) { if (p >= n) throw new Error('truncated gzip data'); hold |= b[p++] << have; have += 8; } const v = hold & ((1 << k) - 1); hold >>>= k; have -= k; return v; };
  const symbol = t => { let code = 0, first = 0, at = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.count[l]; if (code - first < c) return t.symbols[at + code - first]; at += c; first = (first + c) << 1; code <<= 1; } throw new Error('bad gzip code'); };
  while (!last) {
    last = bits(1); const type = bits(2);
    if (type === 3) throw new Error('bad gzip block');
    if (type === 0) { hold = have = 0; const l = b[p] | (b[p + 1] << 8); p += 4; out.set(b.subarray(p, p + l), o); p += l; o += l; continue; }
    let lit, dist;
    if (type === 1) { lit = table(Array.from({ length: 288 }, (_, i) => (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8))); dist = table(Array(30).fill(5)); }
    else {
      const nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = Array(19).fill(0), ls = [];
      for (let i = 0; i < nc; i++) cl[ORDER[i]] = bits(3);
      const ct = table(cl);
      while (ls.length < nl + nd) {
        const s = symbol(ct);
        if (s < 16) ls.push(s);
        else { const v = s === 16 ? ls[ls.length - 1] : 0; for (let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); r--;) ls.push(v); }
      }
      lit = table(ls.slice(0, nl)); dist = table(ls.slice(nl, nl + nd));
    }
    for (let s; (s = symbol(lit)) !== 256;) {
      if (o >= size) throw new Error('more data than declared');
      if (s < 256) { out[o++] = s; continue; }
      s -= 257; let l = LEN[s] + bits(LEX[s]); const d = symbol(dist), back = DST[d] + bits(DEX[d]);
      while (l--) { out[o] = out[o - back]; o++; }
    }
  }
  if (o !== size) throw new Error('gzip length mismatch');
  return out;
}

async function plain(r) {
  const b = new Uint8Array(await r.arrayBuffer()), headers = { 'Content-Type': 'application/json' };
  if (b[0] !== 0x1f || b[1] !== 0x8b) return new Response(b, { headers });   // the server already decompressed it
  if (typeof DecompressionStream === 'function') return new Response(new Response(b).body.pipeThrough(new DecompressionStream('gzip')), { headers });
  return new Response(gunzipSync(b), { headers });
}

/** Fetch a data/<kind>/<id>.json file. Offline, a pack saved under its plain name (Settings → Download all) still answers. */
export async function dataFetch(path, { get = fetch, gz = !!globalThis.document?.querySelector?.('meta[name="lf-data"][content="gz"]') } = {}) {
  if (gz) {
    let r; try { r = await get(`${path}.gz`); } catch { return get(path); }
    return r.ok ? plain(r) : r;
  }
  const r = await get(path);
  if (r.status !== 404 || /^(localhost|127\.0\.0\.1)$/.test(globalThis.location?.hostname || '')) return r;
  const z = await get(`${path}.gz`);   // an older cached index.html on a compressed site
  return z.ok ? plain(z) : r;
}
