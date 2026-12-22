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

test('attestation by stem and ending: ordinary Korean and Turkish forms pass, made-up words are caught', async () => {
  P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
  for (const [id, good, bad] of [['ko', ['김치도 맛있고 고기는 비싸요', '비빔밥은 정말 싸게 팔아요'], ['저는 쿄뱜을 먹어요', '그 섭뷸이 예뻐요']], ['tr', ['evlerinden geliyorlar', 'kitaplarınızı okuyorum'], ['bugün çok blorpan yedim', 'zıkvurun nerede']]]) {
    const t = tokenCheck(id, await P.ensureCourse(id));
    for (const s of good) assert.deepEqual(t.missing(s), [], s);
    for (const s of bad) assert.ok(t.missing(s).length, s);
  }
});

test('Swahili verbs are read as prefixes, stem and ending: right forms pass, impossible ones are caught', async () => {
  const { affixCheck } = await import('../scripts/curriculum/affix.mjs'), a = affixCheck('sw', new Set());   // nothing attested: the rules alone
  for (const w of ['nitakuletea', 'nikaanguka', 'atakayepoteza', 'hamkuniambia', 'tulibishana', 'haihitaji', 'asiowajua', 'kuwaondoa']) assert.ok(a.ok(w), w);
  for (const w of ['niliaenda', 'watakakuja', 'nilikuwenda', 'sinakwenda', 'hajua', 'hawajua', 'wanasomi', 'utalipi', 'niliandiki']) assert.ok(!a.ok(w), w);
});
