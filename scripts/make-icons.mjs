// Rasterises the LanguageForge mark to PNG (no dependencies). Run: node scripts/make-icons.mjs
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

function crc32(buf) { let c, crc = ~0; for (let n = 0; n < buf.length; n++) { c = (crc ^ buf[n]) & 0xff; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; } return ~crc >>> 0; }
function chunk(type, data) { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); }

function render(size, { full = false } = {}) {
  const S = size / 512, px = Buffer.alloc(size * size * 4);
  const ss = 3; // supersampling
  const inRR = (x, y) => { if (full) return true; const r = 112, w = 512; const cx = Math.min(Math.max(x, r), w - r), cy = Math.min(Math.max(y, r), w - r); return (x - cx) ** 2 + (y - cy) ** 2 <= r * r; };
  const seg = (x, y, x1, y1, x2, y2, w) => { const dx = x2 - x1, dy = y2 - y1; const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy))); return (x - x1 - t * dx) ** 2 + (y - y1 - t * dy) ** 2 <= (w / 2) ** 2; };
  const mark = (x, y) => seg(x, y, 150, 372, 150, 140, 40) || seg(x, y, 150, 140, 310, 140, 40) || seg(x, y, 150, 256, 262, 256, 40) || (x - 356) ** 2 + (y - 340) ** 2 <= 46 * 46;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
      const x = (i + (sx + 0.5) / ss) / S, y = (j + (sy + 0.5) / ss) / S;
      if (!inRR(x, y)) continue;
      a++;
      if (mark(x, y)) { r += 255; g += 246; b += 238; }
      else { const t = (x + y) / 1024; r += 224 + (156 - 224) * t; g += 112 + (52 - 112) * t; b += 58 + (18 - 58) * t; }
    }
    const k = (j * size + i) * 4, n = ss * ss;
    if (a) { px[k] = r / a; px[k + 1] = g / a; px[k + 2] = b / a; }
    px[k + 3] = (a / n) * 255;
  }
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let j = 0; j < size; j++) { raw[j * (size * 4 + 1)] = 0; px.copy(raw, j * (size * 4 + 1) + 1, j * size * 4, (j + 1) * size * 4); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

mkdirSync(new URL('../assets/', import.meta.url), { recursive: true });
writeFileSync(new URL('../assets/icon-192.png', import.meta.url), render(192));
writeFileSync(new URL('../assets/icon-512.png', import.meta.url), render(512, { full: true }));
writeFileSync(new URL('../assets/apple-touch-icon.png', import.meta.url), render(180, { full: true }));
console.log('icons written');
