import test from 'node:test';
import assert from 'node:assert/strict';
import { checkMeaning, checkTarget, smartGrade, englishTokens } from '../js/core/checker.js';
import { COURSES } from '../js/data/courses/index.js';

const es = COURSES.es, fr = COURSES.fr, arz = COURSES.arz;
const T = (input, answers, course = es) => smartGrade(input, { mode: 'target', answer: answers }, course);
const M = (input, answers) => smartGrade(input, { mode: 'gloss', answer: answers }, es);

test('English meaning: contractions, articles, synonyms, punctuation', () => {
  assert.equal(M("I don't know", ['I do not know.']).verdict, 'correct');
  assert.equal(M('Do you want kids?', ['Do you want children?']).verdict, 'correct');
  assert.equal(M('the house', ['house; home']).verdict, 'correct');
  assert.equal(M('eat', ['to eat']).verdict, 'correct');
  assert.equal(englishTokens("We're going to the movies").join(' '), 'we are going to the films');
});

test('English meaning: paraphrase accepted, negation and wrong meaning rejected', () => {
  assert.equal(M('I want to buy a big house', ['I want to buy a large house.']).verdict, 'correct');
  assert.ok(['close', 'correct'].includes(M('She is at home now', ['She is home now.']).verdict));
  assert.equal(M('I like coffee', ["I don't like coffee."]).verdict, 'wrong');
  assert.match(M('I like coffee', ["I don't like coffee."]).note, /negation/i);
  assert.equal(M('The cat sleeps', ['The dog is eating.']).verdict, 'wrong');
});

test('Target: optional subject pronouns are accepted in pro-drop languages', () => {
  assert.equal(T('Yo hablo español', ['Hablo español.']).verdict, 'correct');
  assert.equal(T('Hablo español', ['Yo hablo español.']).verdict, 'correct');
});

test('Target: diagnosis of verb form, article, word order, missing and extra words', () => {
  const inf = T('Nosotros hablan español', ['Nosotros hablamos español']);
  assert.equal(inf.verdict, 'wrong'); assert.equal(inf.category, 'inflection'); assert.match(inf.note, /wrong form/);
  const art = T('el casa es grande', ['la casa es grande']);
  assert.equal(art.category, 'article');
  const ord = T('español hablo', ['hablo español']);
  assert.equal(ord.category, 'order'); assert.match(ord.note, /order/);
  const miss = T('Quiero café', ['Quiero un café']);
  assert.equal(miss.category, 'missing'); assert.match(miss.note, /Missing word: “un”/);
  const extra = T('Quiero un el café', ['Quiero un café']);
  assert.equal(extra.category, 'extra');
});

test('Target: typos and accents in long sentences are tolerated, but not in short words', () => {
  assert.equal(T('Mañana voy a viajar con mi hermano a Sevila', ['Mañana voy a viajar con mi hermano a Sevilla']).verdict, 'close');
  assert.equal(T('Manana voy a viajar', ['Mañana voy a viajar']).verdict, 'accent');
  assert.equal(T('perro', ['pero']).verdict, 'wrong');
});

test('Target: other scripts and languages', () => {
  assert.equal(T('je suis fatigue', ['Je suis fatigué.'], fr).verdict, 'accent');
  assert.equal(T('ana mish taʿbān', ['ana mish taʿbān'], arz).verdict, 'correct');
  const r = checkTarget('أنا مش تعبانة', ['أنا مش تعبان'], arz);
  assert.ok(['inflection', 'typo', 'word'].includes(r.category));
  assert.ok(r.diff.length >= 3);
});

test('Target: a wrong article or case form is wrong, not close (German, Spanish)', async () => {
  const de = COURSES.de;
  const r = T('Ich möchte ein Kaffee', ['Ich möchte einen Kaffee'], de);
  assert.equal(r.verdict, 'wrong'); assert.equal(r.category, 'article');
  assert.equal(T('el casa es grande', ['la casa es grande']).verdict, 'wrong');
  assert.equal(T('Ich möchte einen Kaffee', ['Ich möchte einen Kaffee.'], de).verdict, 'correct');
});

test('Target: suffixing languages treat a different ending as an inflection error', () => {
  const tr = COURSES.tr;
  const r = T('Okulda gidiyorum', ['Okula gidiyorum'], tr);
  assert.equal(r.verdict, 'wrong'); assert.equal(r.category, 'inflection');
  assert.equal(T('Mañana voy a viajar con mi hermano a Sevila', ['Mañana voy a viajar con mi hermano a Sevilla']).verdict, 'close');
});

test('Spoken replies: overlap with model replies, honest about many valid answers', async () => {
  const { checkResponse } = await import('../js/core/checker.js');
  const r = checkResponse('me llamo Alex mucho gusto', ['Me llamo Alex. Mucho gusto.'], es);
  assert.equal(r.verdict, 'correct');
  assert.equal(checkResponse('quiero pizza', ['Me llamo Alex. Mucho gusto.'], es).verdict, 'wrong');
  assert.match(r.note, /Many replies are possible/);
});
