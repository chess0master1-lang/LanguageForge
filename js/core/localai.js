// On-device AI (optional). Runs an open-weight model in the browser with WebLLM (Apache-2.0, github.com/mlc-ai/web-llm)
// on the device's GPU via WebGPU: no account, no key, no charges, and nothing the learner writes leaves the device.
// The model is downloaded once (several GB, only when the learner chooses it in Settings) and cached by the browser.
// Small open models are good in widely used languages and much weaker in low-resource ones; every answer is labelled
// AI-generated, exactly like the cloud tutor.

// 0.2.89 answered with invented words and loops with every model tried (8 December 2026): change the version only after
// reading real replies in several languages through scripts/report/browser_model.mjs.
const WEBLLM_URL = 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.79/+esm';

// `tested` is the model's name in data/speech-support.json. It counts only when measured here, in the browser
// (scripts/report/browser_model.mjs with partner_eval.mjs): Qwen 3.5 9B did well in another runner and talked nonsense in this one;
// `passed` lists the languages in which it met the whole standard (tests/corpus.test.mjs keeps the two equal).
export const LOCAL_MODELS = [
  { id: 'Qwen2.5-7B-Instruct-q4f16_1-MLC', label: 'Qwen 2.5 7B — best balance (about 5 GB of GPU memory and a similar download)', gb: 5.1 },
  { id: 'gemma-2-9b-it-q4f16_1-MLC', label: 'Gemma 2 9B — strongest, slowest (about 6.4 GB)', gb: 6.4 },
  { id: 'Llama-3.1-8B-Instruct-q4f16_1-MLC', label: 'Llama 3.1 8B (about 5 GB)', gb: 5.0 },
  { id: 'Qwen2.5-3B-Instruct-q4f16_1-MLC', label: 'Qwen 2.5 3B — for smaller GPUs and phones (about 2.5 GB, weaker)', gb: 2.5 },
];
/** The offered models that met the conversation standard in a language, lightest first. */
export const partnersFor = id => LOCAL_MODELS.filter(m => m.passed?.includes(id)).sort((a, b) => a.gb - b.gb);
export const DEFAULT_LOCAL_MODEL = LOCAL_MODELS[0].id;

/** WebGPU is required (current Chrome and Edge on desktop and Android; Safari where WebGPU is enabled). */
export function localSupported() {
  return typeof navigator !== 'undefined' && !!navigator.gpu;
}

let lib = null, engine = null, engineModel = null, loading = null;

/** Load (and on first use, download) a model. onProgress receives { progress: 0–1, text }. */
export async function loadLocal(model = DEFAULT_LOCAL_MODEL, onProgress = null) {
  if (!localSupported()) throw new Error('This browser has no WebGPU, so the on-device AI can’t run here. Try current Chrome or Edge on a computer, or use the cloud AI tutor.');
  if (engine && engineModel === model) return engine;
  if (loading && loading.model === model) return loading.promise;
  const promise = (async () => {
    lib = lib || await import(WEBLLM_URL);
    if (engine) { try { await engine.unload(); } catch { /* ignore */ } engine = null; }
    let e = null, top = 0;
    for (let stuck = 0; !e;) {   // a download of gigabytes breaks off now and then: what has arrived stays cached, so go on from there
      let best = top;
      try { e = await lib.CreateMLCEngine(model, { initProgressCallback: r => { best = Math.max(best, r.progress ?? 0); onProgress?.({ progress: r.progress ?? 0, text: r.text || '' }); } }); }
      catch (err) { if (!/cache|fetch|network/i.test(String(err)) || (stuck = best > top ? 0 : stuck + 1) > 3) throw err; top = best; await new Promise(r => setTimeout(r, 3000)); }
    }
    engine = e; engineModel = model;
    return e;
  })();
  loading = { model, promise };
  try { return await promise; } finally { loading = null; }
}

/** Has this model been downloaded to this device already? */
export async function localCached(model = DEFAULT_LOCAL_MODEL) {
  try { lib = lib || await import(WEBLLM_URL); return await lib.hasModelInCache(model); } catch { return false; }
}

/** Same contract as askClaude: returns { text, usage, truncated }. */
export async function askLocal({ model = DEFAULT_LOCAL_MODEL, system, messages, maxTokens = 1500, onProgress = null }) {
  const e = await loadLocal(model, onProgress);
  const res = await e.chat.completions.create({ messages: [{ role: 'system', content: system }, ...messages], max_tokens: maxTokens, temperature: 0.3, ...(/^Qwen3/.test(model) ? { extra_body: { enable_thinking: false } } : {}) });
  const choice = res.choices?.[0];
  const text = (choice?.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  return { text: text || '(no text returned)', usage: res.usage, truncated: choice?.finish_reason === 'length', local: true };
}
