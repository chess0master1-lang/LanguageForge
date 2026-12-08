import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../', import.meta.url);
const P = await import('../js/data/packs.js'), { tokenCheck } = await import('../scripts/curriculum/talk.mjs');

test('attestation without spaces: natural Mandarin passes, made-up words are caught', async () => {
  P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
  const t = tokenCheck('zh', await P.ensureCourse('zh'));
  for (const s of ['真多，很贵。', '我今天不想去超市，太累了。', '你昨天晚上几点睡觉？']) assert.deepEqual(t.missing(s), [], s);
  for (const s of ['我买了一个饭窗。', '他是一个鱼笔。', '我喜欢吃墙鞋。']) assert.ok(t.missing(s).length, s);
});
