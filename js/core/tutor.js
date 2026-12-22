// Tutor. Two clearly separated layers:
//  1. Reference tutor (always available, offline): answers from verified course content only.
//  2. AI tutor (optional): calls Claude with the learner's OWN API key, stored only on this device.
//     It is off by default, labelled “AI-generated” everywhere, and can incur charges on the learner's
//     Anthropic account — the Settings page says so before it can be enabled.
import { goalsOf, goalNames } from './goals.js';
import { fixesOf, talksOf } from './memory.js';
import { nextLesson } from './lessons.js';
import { normalize, normalizeGloss } from './grading.js';
import { PAIRS } from '../data/comparisons.js';

export function referenceAnswer(course, query) {
  const q = normalizeGloss(query);
  const words = q.split(' ').filter(w => w.length > 2);
  const score = text => { const t = normalizeGloss(text); return words.reduce((a, w) => a + (t.includes(w) ? 1 : 0), 0); };
  const hits = [];
  for (const g of course.grammar) {
    const s = score(`${g.title} ${g.summary} ${(g.body || []).join(' ')}`) * 2;
    if (s) hits.push({ kind: 'grammar', score: s, title: g.title, text: g.summary, body: g.body, id: g.id });
  }
  const nq = normalize(query, course.script);
  for (const v of course.vocab) {
    const direct = nq && (normalize(v.t, course.script) === nq || (v.tr && normalizeGloss(v.tr) === q));
    const s = direct ? 10 : score(v.g);
    if (s && !v.reserved) hits.push({ kind: v.sentence ? 'sentence' : 'vocab', score: v.sentence ? s * 0.9 : s, title: v.t, text: v.sentence ? `${v.en.join(' · ')}${v.src ? ` — ${v.src}` : v.tatoeba ? ` — Tatoeba #${v.tatoeba}` : ''}` : `${v.tr ? v.tr + ' — ' : ''}${v.g}${v.note ? `. ${v.note}` : ''}`, item: v });
  }
  for (const p of PAIRS.filter(p => p.a === course.id || p.b === course.id)) {
    const s = score(`${p.title} ${p.history} ${p.grammar.map(r => r.join(' ')).join(' ')}`);
    if (s) hits.push({ kind: 'compare', score: s, title: p.title, text: p.history, id: p.id });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 8);
}

export const MODES = {
  patient: 'Patient beginner instructor: simple language, one idea at a time, lots of encouragement, always give an example.',
  strict: 'Strict language teacher: point out every error precisely, insist on correct forms, keep praise brief.',
  casual: 'Casual conversation partner: relaxed and friendly, keep corrections light unless asked.',
  grammar: 'Advanced grammar specialist: precise terminology, explain the system behind each rule, mention exceptions.',
  pronunciation: 'Pronunciation coach: describe articulation (tongue, lips, airflow), use IPA, give minimal pairs.',
  native: 'Native-style conversation partner: speak naturally in the target language as a native speaker would, at the learner’s level.',
  historical: 'Historical language specialist: discuss attestation, manuscripts, competing scholarly views; label reconstructions clearly.',
  immersion: 'Immersion instructor: answer mostly in the target language, simplifying to the learner’s level, with brief English only when needed.',
};

export function systemPrompt({ course, levelLabel, mode = 'patient', mistakes = [], extra = '' }) {
  const lowResource = ['cop-boh', 'cop-sah', 'syc', 'grc', 'hbo'].includes(course.id) || course.framework === 'textual';
  return [
    `You are the tutor inside LanguageForge, a language-learning app. The learner is studying ${course.name} (${course.variety}). Their estimated level is ${levelLabel} (an internal estimate, not a certification).`,
    `Teaching style: ${MODES[mode] || MODES.patient}`,
    'Rules:',
    '- Be accurate above all. If you are not confident a form, word, rule, pronunciation or dialect usage is correct, say so plainly and suggest a reference to check. Never invent vocabulary, grammar rules, attestations or citations.',
    `- Keep ${course.name} distinct from related varieties; when you mention another variety (e.g. MSA vs Egyptian, Bohairic vs Sahidic), label it.`,
    lowResource ? `- ${course.name} is a low-resource / historical language. Prefer forms from standard references (for Coptic: Crum's dictionary, Lambdin/Layton for Sahidic; for Syriac: Payne Smith, Muraoka). Clearly mark reconstructed pronunciations and competing scholarly interpretations.` : '- When dialect or register matters, say which.',
    '- Keep answers concise (under ~200 words unless asked for more). Use the target script with transliteration where helpful.',
    mistakes.length ? `Recent mistakes by this learner (use them to personalise): ${mistakes.slice(0, 8).join('; ')}` : '',
    extra,
  ].filter(Boolean).join('\n');
}

let sdkPromise = null;
async function loadSDK() {
  // Loaded only when the learner has enabled the AI tutor. Pinned version; requires network.
  sdkPromise = sdkPromise || import('https://esm.sh/@anthropic-ai/sdk@0.39.0');
  return (await sdkPromise).default;
}

/**
 * Call Claude with the learner's own key. Returns { text, usage } or throws with a readable message.
 * messages: [{ role: 'user'|'assistant', content: string }]
 */
export async function askClaude({ apiKey, model = 'claude-opus-5-5', system, messages, maxTokens = 8000, effort = 'low' }) {
  if (!apiKey) throw new Error('No API key configured. Add your own Anthropic API key in Settings → AI tutor.');
  const Anthropic = await loadSDK();
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  let res;
  try {
    res = await client.beta.messages.create({
      model, max_tokens: maxTokens, system, messages,
      output_config: { effort },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
    });
  } catch (e) {
    const status = e?.status;
    if (status === 401) throw new Error('The API key was rejected (401). Check it in Settings.');
    if (status === 429) throw new Error('Rate limited by the API (429). Wait a moment and try again.');
    if (status === 400) throw new Error(`The API rejected the request: ${e?.error?.error?.message || e.message}`);
    if (status >= 500) throw new Error('The AI service is temporarily unavailable. Try again shortly.');
    throw new Error(navigator.onLine === false ? 'You are offline — the AI tutor needs a connection. The reference tutor still works.' : `AI request failed: ${e.message}`);
  }
  if (res.stop_reason === 'refusal') throw new Error('The model declined to answer this request.');
  const text = res.content.filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
  return { text: text || '(no text returned)', usage: res.usage, truncated: res.stop_reason === 'max_tokens' };
}

/** Is an AI backend configured? Cloud needs the learner's key; on-device needs a chosen model (and WebGPU at call time). */
export const aiReady = ai => !!ai?.enabled && (ai.provider === 'pc' ? !!(ai.pcUrl && ai.pcModel) : ai.provider === 'local' ? !!ai.localModel : !!ai.apiKey);

/** The address of an OpenAI-compatible server (Ollama, LM Studio, llama.cpp) without a trailing /v1. */
export const pcBase = url => String(url || '').trim().replace(/\/+$/, '').replace(/\/v1$/, '');
async function pcFetch(url, path, body = null, ms = 180000) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), ms);
  try {
    const r = await fetch(`${pcBase(url)}/v1/${path}`, { signal: stop.signal, ...(body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}) });
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error(`The model server answered with an error (${r.status}): ${j?.error?.message || j?.error || 'no details'}`);
    return j;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('The model took too long to answer. A smaller model may fit your computer better.');
    if (e instanceof TypeError) throw new Error('No answer from the model server. Check that it is running and that it accepts requests from this page (Settings explains how).');
    throw e;
  } finally { clearTimeout(timer); }
}
/** The models the learner's own server offers. */
export const pcModels = async url => ((await pcFetch(url, 'models', null, 8000))?.data || []).map(m => m.id).filter(id => !/embed/i.test(id)).sort();
/** Ask a model on the learner's own computer. Its private reasoning, when it writes any, is left out. */
export async function askPC({ url, model, system, messages, maxTokens = 1500 }) {
  const body = { model, stream: false, max_tokens: maxTokens, messages: [...(system ? [{ role: 'system', content: system }] : []), ...messages] };
  // Without this, a reasoning model can spend the whole budget thinking and leave the answer cut off. Servers that do not know it get the plain request.
  const j = await pcFetch(url, 'chat/completions', { ...body, reasoning_effort: 'none' }).catch(e => { if (/\((400|422)\)/.test(e.message)) return pcFetch(url, 'chat/completions', body); throw e; });
  const c = j?.choices?.[0], text = String(c?.message?.content || '').replace(/<think>[\s\S]*?(<\/think>|$)/g, '').trim();
  if (!text) throw new Error('The model returned no answer. Try again or choose another model.');
  return { text, truncated: c.finish_reason === 'length' };
}

/** What the tutor should know about this learner: goals, weak skills and the unit they are on. */
export function learnerBrief(state, course) {
  const cs = state.courses?.[course.id]; if (!cs) return '';
  const weak = Object.entries(cs.skills || {}).filter(([, s]) => s.n >= 8).sort((a, b) => a[1].est - b[1].est).slice(0, 2).map(([k]) => k);
  const goals = goalsOf(cs), nl = nextLesson(state, course), unit = nl && course.units.find(u => u.n === nl.unit), fixes = fixesOf(state, course.id).slice(-5), talks = talksOf(state, course.id).slice(-3);
  return [weak.length ? `Weakest measured skills: ${weak.join(', ')}.` : '', goals.length ? `Learning goals: ${goalNames(goals)}.` : '', unit ? `Current course unit: ${unit.level} “${unit.title}”.` : '',
    fixes.length ? `Corrections from earlier conversations (check whether these come up again): ${fixes.map(f => `“${f.said.slice(0, 80)}” → ${f.fix.slice(0, 120)}`).join('; ')}.` : '',
    talks.length ? `Earlier conversations were about: ${talks.map(t => t.topic).join('; ')}.` : ''].filter(Boolean).join(' ');
}

/** One entry point for every AI feature: the learner's own Claude key, the on-device model, or a model on their own computer. */
export async function askAI(ai, { system, messages, maxTokens = 8000, effort = 'low', onProgress = null }) {
  if (ai?.provider === 'pc') return askPC({ url: ai.pcUrl, model: ai.pcModel, system, messages, maxTokens: Math.min(maxTokens, 3000) });
  if (ai?.provider === 'local') {
    const { askLocal } = await import('./localai.js');
    return askLocal({ model: ai.localModel, system, messages, maxTokens: Math.min(maxTokens, 2000), onProgress });
  }
  return askClaude({ apiKey: ai?.apiKey, model: ai?.model, system, messages, maxTokens, effort });
}
