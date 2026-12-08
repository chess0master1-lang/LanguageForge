import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { wordForms, plainForm } from '../js/core/forms.js';
import { grade } from '../js/core/grading.js';

test('dictionary stress marks are never demanded from the learner', () => {
  for (const [id, a, b] of [['it', 'piaciùto', 'piaciuto'], ['it', 'vedrò', 'vedrò'], ['lt', 'geležìnkelis', 'geležinkelis'], ['sl', 'híša', 'hiša'], ['hr', 'kȕća', 'kuća'], ['mk', 'ќе', 'ќе'], ['ru', 'твоё', 'твоё']]) assert.equal(plainForm(id, a), b);
  assert.equal(grade('телевизоры', ['телеви́зоры'], { script: 'cyrillic' }).verdict, 'correct');
  assert.equal(grade('телевизор', ['телеви́зоры'], { script: 'cyrillic' }).verdict, 'close');
});

test('form drills never ask for the headword itself, and wrong table labels stay out', () => {
  for (const f of readdirSync(new URL('../data/paradigms/', import.meta.url))) {
    const j = JSON.parse(readFileSync(new URL(`../data/paradigms/${f}`, import.meta.url), 'utf8'));
    for (const u of j.units) for (const w of u.words) for (const d of wordForms(j.id, u.pos, w)?.drills || []) assert.ok(!d.a.includes(w.w), `${f} ${d.p}`);
  }
  const of = (id, pos, w) => wordForms(id, pos, JSON.parse(readFileSync(new URL(`../data/paradigms/${id}.json`, import.meta.url), 'utf8')).units.filter(u => u.pos === pos).flatMap(u => u.words).find(x => x.w === w));
  assert.ok(!JSON.stringify(of('ko', 'verb', '있다')).includes('있는다'));
  assert.ok(of('uk', 'verb', 'мати').forms.every(([l, fs]) => l !== 'past' || !fs.join().includes('вши')));
  assert.ok(of('ja', 'verb', 'ある').drills.find(d => / negative /.test(d.p)).a.includes('ない'));
});
