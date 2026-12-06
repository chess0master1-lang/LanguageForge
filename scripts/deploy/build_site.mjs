// Build the published site: node scripts/deploy/build_site.mjs <out dir>
// Copies what the app serves, gzips every data/<kind>/…json (js/core/gunzip.js reads it back), marks index.html, and
// fails above LIMIT: GitHub Pages allows at most 1 GB. The repository itself keeps plain JSON.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

export const LIMIT = 950e6;
const root = fileURLToPath(new URL('../../', import.meta.url));
export const isPacked = p => /^data\/[^/]+\/.+\.json$/.test(p);
export const markIndex = html => html.replace('<head>', '<head>\n<meta name="lf-data" content="gz">');

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = process.argv[2];
  if (!out) throw new Error('usage: build_site.mjs <out dir>');
  if (existsSync(out) && readdirSync(out).length) throw new Error(`${out} is not empty`);
  let bytes = 0, files = 0;
  const put = (p, b) => { const f = join(out, p); mkdirSync(dirname(f), { recursive: true }); if (b) writeFileSync(f, b); else copyFileSync(join(root, p), f); bytes += statSync(f).size; files++; };
  const walk = p => {
    for (const e of readdirSync(join(root, p), { withFileTypes: true })) {
      const q = `${p}/${e.name}`;
      if (e.isDirectory()) { if (q !== 'data/culture/_cache') walk(q); }
      else if (isPacked(q)) put(`${q}.gz`, gzipSync(readFileSync(join(root, q)), { level: 9 }));
      else put(q);
    }
  };
  for (const d of ['assets', 'css', 'js', 'data', 'docs']) walk(d);
  for (const f of ['manifest.webmanifest', 'sw.js', 'README.md', '.nojekyll']) put(f);
  const html = readFileSync(join(root, 'index.html'), 'utf8'), marked = markIndex(html);
  if (marked === html) throw new Error('index.html has no <head> to mark');
  put('index.html', marked);
  console.log(`${files} files, ${Math.round(bytes / 1e6)} MB`);
  if (bytes > LIMIT) { console.error(`over the ${LIMIT / 1e6} MB limit`); process.exit(1); }
}
