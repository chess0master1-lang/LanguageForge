// Compressed language data on the published site (js/core/gunzip.js, scripts/deploy/build_site.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync, constants } from 'node:zlib';
import { randomBytes } from 'node:crypto';
import { gunzipSync, dataFetch } from '../js/core/gunzip.js';
import { isPacked, markIndex } from '../scripts/deploy/build_site.mjs';
const root = new URL('../', import.meta.url);

test('the built-in inflater matches zlib on stored, fixed and dynamic blocks and real packs', () => {
  const same = (b, o) => assert.ok(Buffer.from(gunzipSync(new Uint8Array(gzipSync(b, o)))).equals(b));
  same(Buffer.from('')); same(Buffer.from('aaaaaaaaaaaa'), { strategy: constants.Z_FIXED });
  same(randomBytes(200000)); same(Buffer.from('x'.repeat(70000)), { level: 0 });
  for (const f of ['data/packs/tam.json', 'data/vocab/ja.json']) same(readFileSync(new URL(f, root)), { level: 9 });
  assert.throws(() => gunzipSync(new Uint8Array([1, 2, 3])));
});

test('dataFetch reads compressed and plain sites, with and without DecompressionStream, and saved packs offline', async () => {
  const json = { a: 'தமிழ்' }, raw = JSON.stringify(json), zip = gzipSync(raw);
  const site = files => async p => { if (files === null) throw new TypeError('offline'); return p in files ? new Response(files[p]) : new Response('', { status: 404 }); };
  const read = async (files, gz) => (await dataFetch('d.json', { get: site(files), gz })).json();
  assert.deepEqual(await read({ 'd.json.gz': zip }, true), json);
  assert.deepEqual(await read({ 'd.json.gz': raw }, true), json, 'server already decompressed');
  assert.deepEqual(await read({ 'd.json': raw }, false), json);
  assert.deepEqual(await read({ 'd.json.gz': zip }, false), json, 'old index.html on a compressed site');
  assert.equal((await dataFetch('d.json', { get: site({}), gz: true })).status, 404);
  assert.deepEqual(await (await dataFetch('d.json', { gz: true, get: async p => { if (p.endsWith('.gz')) throw new TypeError('offline'); return new Response(raw); } })).json(), json);
  const D = globalThis.DecompressionStream; globalThis.DecompressionStream = undefined;
  try { assert.deepEqual(await read({ 'd.json.gz': zip }, true), json, 'older iPhone'); } finally { globalThis.DecompressionStream = D; }
});

test('the builder compresses language data only and marks index.html', () => {
  assert.ok(isPacked('data/packs/tam.json') && !isPacked('data/registry.json') && !isPacked('data/audio/x/1.mp3'));
  assert.match(markIndex(readFileSync(new URL('index.html', root), 'utf8')), /<meta name="lf-data" content="gz">/);
});
