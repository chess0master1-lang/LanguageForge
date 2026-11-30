import { html, icon, tl, toast, dayKey, fmtMin } from '../lib/dom.js';
import { store, S, activeCourse, sheet } from '../app.js';
import { COURSES, levelLabel } from '../data/courses/index.js';
import { wikiCode, fetchArticle, fetchCandidates, textCoverage, wiktionary, wiktionaryCodes, makeCTest, scoreCTest } from '../core/web.js';
import { knownTokens, normWord } from '../core/session.js';
import { overall, updateSkill, addStudyTime, ensureCourse } from '../core/learner.js';
import { levelTimeline, fmtDays } from '../core/curriculum.js';
import { hasTTS, speak } from '../core/speech.js';

const MONTH_TARGET = 40000; // words of extensive reading per month (default; adjustable)

function readingStats(s, id) { return s.reading?.[id] || { words: 0, articles: 0, minutes: 0, months: {} }; }

export default function advanced(el, [courseId]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/library">Open the Language Library</a></div></div>`; return; }
  store.update(s => { ensureCourse(s, course.id); s.reading = s.reading || {}; });
  const wiki = wikiCode(course);
  let article = null, t0 = 0;
  const draw = () => {
    const s = S(); const cs = s.courses[course.id];
    const o = overall(cs.skills, course.framework);
    const rs = readingStats(s, course.id);
    const month = dayKey().slice(0, 7);
    const monthWords = rs.months?.[month] || 0;
    const target = s.profile.readingTarget || MONTH_TARGET;
    const tl0 = levelTimeline(course.id, Math.max(o.est, 0), cs.path?.minutes || 30, s.profile.known);
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><div class="eyebrow">${course.name}</div><h1 style="margin-top:6px">Advanced Lab · B2 → C2</h1>
        <p>C1 and C2 are built on volume: thousands of hours of authentic reading and listening, plus precise production with feedback. This lab gives you unlimited authentic text with a dictionary, C-tests to measure progress, and summary writing.</p></div></div>
      <div class="grid g3">
        <div class="card"><div class="stat"><div class="v">${levelLabel(course, o.est)}</div><div class="k">current estimate · ±${o.range.toFixed(1)}</div></div></div>
        <div class="card"><div class="stat"><div class="v">${monthWords.toLocaleString()}</div><div class="k">words read this month · target ${target.toLocaleString()}</div></div><div class="bar" style="margin-top:10px"><i style="width:${Math.min(100, (monthWords / target) * 100)}%"></i></div></div>
        <div class="card"><div class="stat"><div class="v">${rs.words.toLocaleString()}</div><div class="k">authentic words read in total · ${rs.articles} articles</div></div></div>
      </div>
      <div class="card" style="margin-top:16px"><h3>Your route to C2</h3>
        ${tl0.length ? html`<div class="table-wrap" style="margin-top:8px"><table class="t"><thead><tr><th>Level</th><th>At ${cs.path?.minutes || 30} min/day</th><th>What gets you there</th></tr></thead><tbody>${tl0.map(r => html`<tr><td>${levelLabel(course, r.from)} → ${levelLabel(course, r.to)}</td><td>${fmtDays(r.days)}</td><td class="small">${r.to <= 2 ? 'Daily lessons: authored units and A1–A2 sentence bands, script, core grammar, spaced review.' : r.to === 3 ? 'B1 sentences, graded stories and dialogues, conversation scenarios, timed speaking.' : r.to === 4 ? 'B2 sentence band, opinion texts, start extensive reading here; C-tests to track progress.' : r.to === 5 ? 'Daily authentic reading with dictionary, C-tests monthly, summary writing, debates with a partner.' : 'Very large volumes of authentic input (literature, academic text, media), stylistic writing with expert feedback, native-level discussion.'}</td></tr>`)}</tbody></table></div>` : html`<p class="muted">You are at the top of the scale.</p>`}
        <p class="tiny faint" style="margin-top:8px">Honest note: no app alone has been shown to produce C2. LanguageForge supplies unlimited authentic input, measurement and structured practice; C2 also needs extensive real-world use. The optional AI partner adds open-ended discussion and writing correction.</p></div>

      <div class="section-title"><h2>Authentic reading</h2><span class="small muted">${wiki ? `Wikipedia (${wiki}) · CC BY-SA 4.0` : 'No Wikipedia exists in this language'}</span></div>
      ${wiki ? html`<form id="tf" class="row nowrap"><input class="input" id="topic" placeholder="Topic (in ${course.name} or English) — or leave empty for a random article"><button class="btn primary">${icon('book')} Get article</button></form>
        <div class="row" style="margin-top:8px"><button class="btn" id="atlevel">${icon('spark', 16)} Find one at my level</button><span class="tiny faint">Finds substantial articles, scores each by how many of its words you know or are very frequent, then opens the best fit. This is an estimate.</span></div>
        <div id="art" style="margin-top:14px">${article ? articleHTML() : html`<p class="muted small">Tap any word in the article for its Wiktionary definition, then save it. Your reading volume is logged when you press “Finished reading”.</p>`}</div>`
      : html`<div class="callout">${icon('info')}<div>There is no Wikipedia edition in ${course.name}. Use the C1 real-sentence band in Practice and the texts in Immersion; for historical languages, read primary texts (e.g. Wikisource editions).</div></div>`}
    </div>`;
    el.querySelector('#atlevel')?.addEventListener('click', async () => {
      const out = el.querySelector('#art'); out.innerHTML = '<p class="muted">Scoring articles against your vocabulary…</p>';
      try {
        const s = S(); const est = overall(s.courses[course.id].skills, course.framework).est;
        const known = knownTokens(s, course);
        const freq = course.words || course.meta?.words || [];
        const topN = est >= 4 ? 2000 : est >= 3 ? 1200 : 600; // frequent words a learner at this level very likely knows
        freq.slice(0, topN).forEach(w => known.add(normWord(course, Array.isArray(w) ? w[0] : w)));
        const seeds = freq.slice(40, Math.min(freq.length, topN)).map(w => (Array.isArray(w) ? w[0] : w)).filter(w => [...w].length >= (course.charTokens ? 2 : 4));
        const cands = (await fetchCandidates(wiki, 10, seeds)).map(c => ({ ...c, cov: textCoverage(c.intro, known, { charTokens: course.charTokens, norm: w => normWord(course, w) }) })).sort((a, b) => b.cov - a.cov);
        if (!cands.length) throw new Error('No suitable articles came back. Try again.');
        // B2 and below: the easiest. C1+: a stretch (the median candidate).
        const pick = est >= 5 ? cands[Math.floor(cands.length / 2)] : cands[0];
        article = await fetchArticle(wiki, { title: pick.title }); article.coverage = pick.cov; t0 = Date.now(); draw();
      } catch (err) { out.innerHTML = html`<div class="callout warn">${icon('info')}<div>${err.message}</div></div>`.toString(); }
    });
    el.querySelector('#tf')?.addEventListener('submit', async e => {
      e.preventDefault();
      const out = el.querySelector('#art'); out.innerHTML = '<p class="muted">Loading…</p>';
      try { article = await fetchArticle(wiki, { topic: el.querySelector('#topic').value.trim() }); t0 = Date.now(); draw(); }
      catch (err) { out.innerHTML = html`<div class="callout warn">${icon('info')}<div>${err.message} ${navigator.onLine === false ? 'Authentic reading needs a connection.' : ''}</div></div>`.toString(); }
    });
  };
  const tokens = text => text.split(/(\s+|[.,!?;:()«»"“”—–\-、。！？，]+)/u).filter(x => x !== '');
  function articleHTML() {
    const words = article.paragraphs.join(' ').split(/\s+/).length;
    return html`<div class="card">
      <div class="row between"><h3>${article.title}</h3><a class="small" href="${article.url}" target="_blank" rel="noopener">Source · CC BY-SA 4.0</a></div>
      <p class="tiny faint">${words.toLocaleString()} words · authentic text (not graded)${article.coverage != null ? ` · estimated coverage ${Math.round(article.coverage * 100)}% of words known or very frequent` : ''}</p>
      <div class="reader" dir="${course.dir}" lang="${course.bcp47}" style="font-size:1.1rem;margin-top:10px">${article.paragraphs.map(p => html`<p class="${`script-${course.script}`}">${tokens(p).map(t => /^\s+$/.test(t) || !/\p{L}/u.test(t) ? t : html`<span class="w" data-w="${t}" tabindex="0">${t}</span>`)}</p>`)}</div>
      <div class="row" style="margin-top:14px"><button class="btn primary" data-a="done">${icon('check', 18)} Finished reading</button><button class="btn" data-a="ctest">C-test from this article</button><button class="btn" data-a="summary">Write a summary</button>${hasTTS(course) ? html`<button class="btn ghost" data-a="tts">${icon('volume', 18)} Read aloud</button>` : ''}</div>
      <div id="task" style="margin-top:14px"></div></div>`;
  }
  el.onclick = async e => {
    const w = e.target.closest('[data-w]'); if (w) return define(w.dataset.w, sentenceOf(w));
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'done') {
      const words = article.paragraphs.join(' ').split(/\s+/).length; const mins = Math.min(120, (Date.now() - t0) / 60000);
      store.update(s => { const r = s.reading[course.id] = readingStats(s, course.id); r.words += words; r.articles++; r.minutes += mins; const m = dayKey().slice(0, 7); r.months = r.months || {}; r.months[m] = (r.months[m] || 0) + words; addStudyTime(s, course.id, mins); s.log.push({ t: Date.now(), c: course.id, type: 'authentic-read', skill: 'reading', ok: 1, words, wpm: mins > 0.2 ? Math.round(words / mins) : null }); });
      toast(`${words.toLocaleString()} words logged${mins > 0.2 ? ` · ${Math.round(words / mins)} words/min` : ''}.`); draw();
    }
    if (a === 'tts') { for (const p of article.paragraphs.slice(0, 6)) if (!(await speak(p, course))) break; }
    if (a === 'ctest') ctest();
    if (a === 'summary') summary();
  };
  el.onkeydown = e => { const w = e.target.closest('[data-w]'); if (w && e.key === 'Enter') define(w.dataset.w, sentenceOf(w)); };

  /** The sentence of the article that contains the tapped word (kept with the saved word for in-context review). */
  function sentenceOf(w) {
    const para = w.closest('p')?.textContent || '';
    const sents = para.split(/(?<=[.!?。！？])\s*/u);
    const hit = sents.find(s => s.includes(w.dataset.w)) || '';
    return hit.length > 280 ? hit.slice(0, 280) + '…' : hit.trim();
  }

  async function define(word, ctx = '') {
    const clean = word.replace(/[^\p{L}\p{M}'’-]/gu, '');
    const { el: sh, close } = sheet(html`<div class="row between"><h2>${tl(clean, course)}</h2><button class="btn ghost icon sm" data-close>${icon('x')}</button></div><div id="def"><p class="muted">Looking up Wiktionary…</p></div>`.toString(), { label: 'Definition' });
    const res = await wiktionary(clean, wiktionaryCodes(course));
    const box = sh.querySelector('#def'); if (!box) return;
    if (!res) { box.innerHTML = html`<p class="muted">No Wiktionary entry found for this form (it may be inflected). Try the base form, or the tutor.</p><a class="small" href="https://en.wiktionary.org/w/index.php?search=${encodeURIComponent(clean)}" target="_blank" rel="noopener">Search Wiktionary</a>`.toString(); return; }
    box.innerHTML = html`${res.entries.map(en => html`<p style="margin-top:8px"><span class="tag">${en.pos}</span></p><ol class="small">${en.defs.map(d => html`<li>${d}</li>`)}</ol>`)}
      <p class="tiny faint">Wiktionary (${res.lang || 'entry'}) · CC BY-SA · <a href="${res.url}" target="_blank" rel="noopener">open</a></p>
      <div class="row" style="margin-top:10px"><button class="btn primary" id="save">Save to my vault</button></div>`.toString();
    sh.querySelector('#save').onclick = () => { store.update(s => { const k = `${course.id}:words`; (s.custom[k] = s.custom[k] || []).push({ t: res.word, g: res.entries[0].defs[0], form: clean !== res.word ? clean : undefined, ctx: ctx && ctx.includes(clean) ? ctx : undefined, src: `Wiktionary · ${article?.title ? `Wikipedia: ${article.title}` : ''}`, added: Date.now() }); }); toast('Saved. It will come up in your lessons for spaced review.'); close(); };
  }

  function ctest() {
    const box = el.querySelector('#task');
    if (course.charTokens) { box.innerHTML = html`<div class="callout">${icon('info')}<div>C-tests delete half of every second <em>word</em>, so they need a script that separates words with spaces. They aren’t meaningful for ${course.name}; use the C1 sentence band, summary writing and reading volume as your advanced evidence instead.</div></div>`.toString(); return; }
    const text = article.paragraphs.find(p => p.split(/\s+/).length >= 70) || article.paragraphs.slice(0, 3).join(' ');
    const { parts, blanks } = makeCTest(text, { charTokens: course.charTokens });
    box.innerHTML = html`<div class="card flat"><h3>C-test</h3><p class="small muted">The second half of every second word is missing. Complete each word. ${blanks} gaps. C-tests are an established general-proficiency format (Klein-Braley & Raatz, 1984) — useful for tracking progress at B2–C2.</p>
      <div class="reader" dir="${course.dir}" style="font-size:1.05rem;line-height:2.2;margin-top:10px">${parts.map((p, i) => p.answer == null ? p.text : html`<span style="white-space:nowrap">${p.keep}<input data-gap="${i}" class="input" style="display:inline-block;width:${Math.max(3, [...p.answer].length + 1)}ch;min-height:30px;padding:2px 4px;font-size:1rem" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Complete the word"></span>`)}</div>
      <div class="row" style="margin-top:12px"><button class="btn primary" id="score">Score</button></div><div id="cres"></div></div>`.toString();
    box.querySelector('#score').onclick = () => {
      const answers = {}; box.querySelectorAll('[data-gap]').forEach(i => { answers[i.dataset.gap] = i.value; });
      const r = scoreCTest(parts, answers);
      box.querySelectorAll('[data-gap]').forEach(i => { const p = parts[i.dataset.gap]; const ok = i.value.trim().toLowerCase() === p.answer.toLowerCase(); i.style.borderColor = ok ? 'var(--good)' : 'var(--bad)'; if (!ok) i.title = p.keep + p.answer; });
      store.update(s => {
        const cs = ensureCourse(s, course.id);
        for (const k of ['reading', 'grammar', 'vocabulary']) if (cs.skills[k]) cs.skills[k] = updateSkill(cs.skills[k], 4.5, r.pct);
        s.assessments.push({ t: Date.now(), courseId: course.id, kind: 'c-test', score: r.pct, n: r.n, source: article.url });
        s.log.push({ t: Date.now(), c: course.id, type: 'c-test', skill: 'reading', ok: r.pct >= 0.6 ? 1 : 0 });
      });
      box.querySelector('#cres').innerHTML = html`<p style="margin-top:10px"><strong>${r.ok}/${r.n} (${Math.round(r.pct * 100)}%).</strong> Hover or long-press a red gap to see the original word. Scores are tracked over time in Analytics and update your reading, grammar and vocabulary estimates as advanced-level evidence. Authentic articles vary in difficulty, so compare trends rather than single scores.</p>`.toString();
    };
  }

  function summary() {
    const box = el.querySelector('#task');
    const ai = S().ai.enabled && S().ai.apiKey;
    box.innerHTML = html`<div class="card flat"><h3>Summary writing</h3><p class="small muted">Summarise the article in ${course.name} in 80–150 words, in your own words. This trains the precise, condensed production that C1–C2 requires.</p>
      <textarea class="input" id="sum" rows="7" dir="auto" lang="${course.bcp47}"></textarea>
      <div class="row" style="margin-top:10px"><span id="wc" class="tiny faint">0 words</span><span class="spacer"></span>${ai ? html`<button class="btn" id="aifb">${icon('spark', 16)} AI feedback</button>` : ''}<button class="btn primary" id="savesum">Save</button></div><div id="sres"></div></div>`.toString();
    const ta = box.querySelector('#sum');
    ta.oninput = () => { box.querySelector('#wc').textContent = `${ta.value.trim().split(/\s+/).filter(Boolean).length} words`; };
    box.querySelector('#savesum').onclick = () => { if (!ta.value.trim()) return; store.update(s => { s.log.push({ t: Date.now(), c: course.id, type: 'summary', skill: 'writing', ok: 1 }); addStudyTime(s, course.id, 5); }); toast('Summary saved to your log.'); };
    box.querySelector('#aifb')?.addEventListener('click', async ev => {
      ev.target.disabled = true; const out = box.querySelector('#sres'); out.textContent = 'Asking…';
      try {
        const { askClaude, systemPrompt } = await import('../core/tutor.js');
        const res = await askClaude({ apiKey: S().ai.apiKey, model: S().ai.model, system: systemPrompt({ course, levelLabel: 'C1–C2 candidate', mode: 'strict' }), effort: 'medium',
          messages: [{ role: 'user', content: `Source article (first part):\n${article.paragraphs.slice(0, 6).join('\n')}\n\nMy summary in ${course.name}:\n${ta.value}\n\nAssess it as a C1–C2 examiner would: accuracy to the source, grammar, vocabulary range and precision, cohesion, register. Give a corrected version and 3 concrete improvements. Flag anything you are unsure about.` }] });
        out.innerHTML = html`<span class="tag ai">AI-generated — verify</span><div class="ai-note" style="margin-top:6px">${res.text}</div>`.toString();
      } catch (err) { out.textContent = err.message; }
    });
  }
  draw();
}
