# Continuation checkpoint

## State, 22 December 2026: read this first

D = C:/Users/chess/LanguageForge-data, L = C:/Users/chess/LanguageForge-downloads.
- **In work, 23 Dec (stopped at the usage limit):** 0.10.1244 is pushed. (1) Workflow wf_422054ba-2cd (conversations bn, tl with danger.json; skills mr, ka, az) was stopped: look at D/talk/<id> and D/skills/<id>, run the checks, finish and have a second editor read whatever has no edit yet, then install (`talk.mjs`, `danger.mjs`, `skills.mjs`). (2) More recordings chosen from descriptions only: D/speech/{fr,es,de,it,ru,pt}-picks2.tsv (115). Next: append to scripts/speech/picks.tsv (leave out ru «Непростая работа почтальона», doubtful licence), `cpu.sh fr es pt de it ru`, two readers for the transcripts (review format as in D/speech/ru-review.json), key words in words.json, `build_picks.mjs`. Gaps: fr A2 4/5 and C1 37/45, es C1 41/45, ru A2 0/5, B1 7/20, B2 20/30. Six Italian recordings already transcribed are unread; data/speech/it.json is the old version on purpose. Still without conversations: bn gu ne ta te kn ml ha ky uz ga oc yue my th jv tl mn zu xh lg. Graphics card held for StudioForge until its session says it is free (`workforce.py release`).
- **0.10.1240 (22 Dec):** conversations be, hy, lb; skills fa, sw, af. Skills for be, hy, lb in work (workflow skills-blocks-be-hy-lb, files in D/skills/<id>). Conversations still missing in 26 of the 67. Next conversations: he, cy, ur (briefs written; strongest word checks), then mr, ka, az. The word check now reads Swahili verbs.
- **0.10.1239 (22 Dec):** second review fixed, all topic words judged, skills blocks lt, id, vi in; skills for fa, sw, af in work (workflow skills-blocks-fa-sw-af, files in D/skills/<id>). Next talks: hy be lb and the rest of the 67.
- **0.10.1238 (22 Dec):** review fixes, topic meanings repaired (after rebuilding data/topics: `fix_topics.mjs --list D/topics`, judge, `--take D/topics`, then `build_holdback.mjs`), conversations for fa, sw, af. Next: skills blocks for lt, id, vi (briefs in D/skills/<id>/PROMPT.md). StudioForge freed the graphics card on 22 Dec; the StoryEngine app may load a large model every 15 minutes, so check `workforce.py status` first.
- **0.10.1237 (22 Dec):** Serbian Cyrillic reading (js/core/cyrillic.js); conversations for lt, id, vi installed.
- **0.10.1236 (22 Dec):** free writing checked without AI (data/words; `build_words.mjs <ids>` then `spelling.mjs --prune`).
- **0.10.1235 (22 Dec):** own texts: EPUB, word sets, base words (data/forms: `extract_forms.py --dict` then `build_forms.mjs`); Serbian and Uzbek data in Latin letters (after rebuilding them: `latin_script.mjs`, `pin_ease.mjs`, `build_holdback.mjs sr uz`).
- **0.10.1234 (22 Dec):** exam sentences really unseen (data/holdback; run `node scripts/curriculum/build_holdback.mjs` again after packs, patterns, passages or word lists change, `--check` tells), more recordings held back (PROGRESS). Local sentence checks read for est slv vie npi epo cat; the queue is empty.
- **0.10.1233 (22 Dec):** shown level (proof.js), goals in the quick start (PROGRESS). Exams scored 0 in 0.10.1231–1232 and are fixed.
- **0.10.1232 (22 Dec):** sound pairs and conversations as unit steps, goals.js, memory.js, letters by hand (PROGRESS). Next: BACKLOG section 00, first open item. Publish in one push: a second push soon after cancels the first deployment.
- **0.10.1231 (22 Dec):** own texts page; before it, 0.10.1230: five strengths per word (facets.js), one next step and memory checks (next.js), local workforce (docs/LOCAL_WORKFORCE.md: read before using a local model; the graphics card is reserved for StudioForge while `status` or the hold says so). Queue: benchmarks of 9B models per language, then `check` jobs; review `flags.jsonl`.
- **0.10.1228 (22 Dec):** lazy course registry, strict marking, three-tap start (PROGRESS). After changing js/data/courses/index.js or a course file run `node scripts/dev/course_parts.mjs` (attest --install does). Test server: scripts/dev/serve.py (Python's own http.server cuts files off under load). 0.10.1229: Explain panel, say-it stack, own-computer model (`ai.provider` pc). Next: BACKLOG section 00, first open item.
- Resumed 22 Dec with the "Ultimate objective" directive (MISSION, first section). Still to restart: authors for skills is, talk lt, skills gl; `bash D/speech/cpu.sh it pt es` (6 of 30 Italian tapes done); `bash D/llm/batch.sh` with WebLLM 0.2.86 set locally.
- Live: check the live sw.js. Nobody passes speaking: the partner must pass inside the app. No 8 Dec model test has run: D/llm/batch.sh waits until the owner's graphics card is free for ten minutes (results D/llm/e-<model>.log, six models, es fr de it pt zh). It needs js/core/localai.js set to WebLLM 0.2.86 locally; `git checkout -- js/core/localai.js` (0.2.79) before every commit until a batch has passed. 0.2.87 to 0.2.89 talk nonsense. Then: offer the best with `tested`/`passed`, confirm passes with DRILLS=120, test more languages.
- Conversations in 32 languages (latest mk is gl). No author is running. Catalan talks cast the learner as a man 11 times, as a woman 3 times: even out. Next talks: lb af be hy fa ur bn gu mr ne ta te kn ml he and the rest of the 67, each followed by its skills block. Arabic talks address the learner as a man only: add women. Word check is weak for te ml ur bn ta: extend it first.
- Listening: course tapes are transcribed phrase by phrase (D/speech/cpu.sh on the processor; French done, A2 still 1 minute short; now 30 Italian, 30 Brazilian, 38 Spanish). Read the text, title the good ones in scripts/speech/tapes.json, correct misheard words in heard.json, then `node scripts/speech/build_picks.mjs D/speech fr it pt es`; after that `cpu.sh de` (15 new picks). German has no A2 or B1 speech yet: no spoken Klexikon or other easy German on Commons, DLI Headstart German exists as text only. Japanese: DLI Headstart tapes on archive.org (DLIJapaneseHeadstartModule9A, public domain, 26 tapes of about 25 minutes; dialogues between drills) are the next A2 source. Left out: Greek, Hungarian, Swahili tapes (recogniser errors), German FSI (drills).
- Sentence typos: scripts/tatoeba/typos.mjs finds, typos/<id>.tsv lists the reviewed ones, apply_typos.mjs writes; then mark_gone.mjs and pin_ease.mjs, or the exam reserve moves. Not judged yet: lt ka gl be lb af. Bad and still in: el s960000554, nb s960001153, is s960001373. Sentence and English disagree: de s13929634 (the German itself is odd); the others are corrected (fixes/english.json).
- Literature: pt and it installed. Russian brief in D/lit/ru-ws (12 candidates); nl pl being matched (L/librivox-lit/ws2.log).
- Literature from Wikisource: log L/librivox-lit/ws.log (pt ru it nl pl).
- Partner, next test: Qwen3.5-9B (D/llm/Q9B.gguf; also exists for browsers), on the graphics card after the transcription. Same pass line.
- Melody: `measure_melody.mjs L/tatoeba-melody 32 <ids>` (log D/speech/melody.log), resumable.
- Partner: D/llm, Qwen3.5-4B on port 8099; partner_eval.mjs takes ids separated by commas (log D/llm/eval_q4b4.log). No small model is good enough outside Spanish so far: try a larger one on the graphics card when it is free.
- Korean, Turkish and Arabic word checks understand endings (scripts/curriculum/affix.mjs). Before briefing fi hu uz az ky ka ta te ml kn zu xh sw, calibrate them too, or authors flatten their text.

**Resume here (7 Dec 2026, night): speaking first.** MISSION "Educational re-evaluation" governs; catalogue expansion is suspended.
Gate: `node scripts/report/readiness.mjs` (docs/READINESS.md): 0 of 67 filled languages pass. Order of work:
1. Conversation blocks, three authors at a time: `talk.mjs brief <id> C:/Users/chess/LanguageForge-data/talk/<id>`, author, read a sample (`talk/show.py`), `talk.mjs install`.
   In: fr es ja. Being written: de it arz. Briefed: pt ru zh ko. Then the rest of the 67.
2. Reading and listening at length: LibriVox list in downloads/librivox.json (2,772 public-domain recordings with texts; de es fr nl pt it ru ja el pl zh he …);
   natural speech is Wikitongues only (data/speech, 109 languages, 1-20 minutes each). Find more: FSI/DLI dialogues, VOA's own material.
3. Free conversation partner: `partner_eval.mjs` (model runner and models in LanguageForge-data/llm, CPU only, the GPU belongs to the owner's own server). gemma-4-E2B passes
   Spanish so far. js/core/localai.js still offers older models; change it only after loading the new one in a browser.
4. Model dialogues (8 per level), full writing models (4 per level), C1 words to 7,500.
Parked, not lost: C:/Users/chess/LanguageForge-data/suspended (Amharic listening patch and scripts, Khmer units, FLEURS fragments).
Speaking Studio (js/views/speaking.js, docs/SPEAKING.md) was built in the side chat; sound-by-sound scoring was measured and rejected.

Latest (7 Dec 2026): listening packs sw ha ga sl, depth blocks and culture units gu xh te sw ha, and full-length writing models are in. Every complete language now has full-length
writing models (models.mjs; never lower a B1+ prompt's word figure). Wrong-language words removed from 237 core-word lists (PROGRESS, 7 Dec; raw Wiktionary in LanguageForge-downloads/kaikki, extracts in LanguageForge-data/kaikki and /forms). German core words have their nouns (fix_nouns.py). Depth blocks for ga sl bg ro sk are in; listening packs bg ro sk lt uz are in (build_studio.py); lt depth is in. uz depth is in; Welsh pack, passages and depth are in. Core-word meanings were reviewed for 21 languages (review_brief.py → override.tsv → apply_overrides.py); next: the languages close to complete; the Shona list is rebuilt
(extend_words.py); the other PanLex tails (largest near-complete: lg 4,038 of 4,997 words) remain. Croatian is complete and deep (ParlaSpeech-HR clips). Next: other beginner listening sources (be mk el hi mt az et ka oc lv id ms ceb mn lack only that); Serbian has ParlaSpeech-RS (CC BY 4.0) but also lacks B1 pronunciation; sources and rejections are in docs/BLOCKERS.md (Estonian needs the owner to accept a licence form).
oc, sr and id now have listening packs, depth blocks, culture units and writing models (PROGRESS, 7 Dec). az ka mn are complete with Peace Corps (A1, A2) and FLEURS (B1) clips. Method: faster-whisper in LanguageForge-data/asr (run.sh, pieces.sh, verify.sh) with cut_sentences.py, transcribe_pieces.py, verify_clips.py; one GPU job at a time. el, he (FSI), be (DLI), zu, mk and ky (Peace Corps, FLEURS) and lg (FSI) are complete; am lacks only recordings (fsi/am tapes: Whisper cannot read Amharic, use sw as a sound check and align by place with fsi/am_text) and sq has A1 clips. Next the same way: Amharic, Kyrgyz (sources in docs/BLOCKERS.md). Still lacking only A1–B1 listening: ceb et hi lv ms mt. Near: as he mi bos lg zu. Alphabets per language are in js/data/alphabets.js; bump sw.js VERSION by hand when only app code changes. Good search method: Zenodo API and DataCite by language and licence.
Reviewed corrections to Tatoeba packs: scripts/tatoeba/fix_pack.py with fixes/<code>.json (guj done).

Resume here (6 Dec 2026, night, Phase II): state in numbers is data/progress.json (scripts/report/progress.mjs, run by refresh.mjs).
Depth blocks and culture units in: sv nb da uk vi yue is ta lb ur ko af ne ml tl fa kn gu xh te sw ha.
Extra clips: scripts/listening/append_picks.py, more_fleurs.py. Storybooks: scripts/corpus/build_stories.py (downloads/storybooks; every sentence judged in
scripts/corpus/stories/<id>.tsv first); done ta ml kn fa ur ko tl gu te zu xh; next the other ids in scripts/corpus/stories.json.
Open repair: most writing models were excerpts, shorter than their task asks (the old brief said 4-6 sentences). New blocks are refused if the model is short (scripts/curriculum/model_length.mjs); old ones are extended per language with scripts/curriculum/models.mjs export|check|install (done: es fr it de nl sv pt ca gl da nb is af lb; docs/DEPTH.md counts full models). Beginner listening is the only gap of about 25 languages: sources checked in docs/BLOCKERS.md (WAXAL: sw ha in; build_studio.py: ga in, sl being chosen). NCHLT speech corpora for zu xh nso
st tn ts ss nr ve (SADiLaR repository, CC BY 3.0, direct download, 4.5 GB each) hold 3-5 word prompts, mostly fragments: pick whole sentences by hand.
Passages for languages without Belebele: scripts/listening/flores_passages.py (gl lb yue done; next oc ast cy ga bos).
Do not use globalstorybooks.net (blocked by the owner’s antivirus); the GitHub/GitLab repositories are the source.

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (3 December 2026, later)

- Matrix (languages covering the cell; A1 register covered by design): culture A1–C1 146/155/163/155/130; register
  A2–C1 155/150/138/107 (was 94/59/47/38 before register situation tasks; the rest is deferred with reasons in data/register-deferred.json); writing A1–C1 125/117/161/159/153; listening A1–B1 23/26/24 (Tatoeba audio is
  fully used: 28 languages; more needs Common Voice, owner blocker); pronunciation A2–C1 168/130/112/98 after the IPA rebuild (was C1 57; top
  3,000 words; IPA now 8,000 words + taught words, lang_code bug fixed, in C:/Users/chess/LanguageForge-data/ipa (old: ipa-3k-old);
  9 stale prosody files from leaked homographs removed).
- Gates: culture_attest requires register quotes on address/politeness, reads swapped sign-table rows as their target,
  and --merge appends new units (register pass); data/register-deferred.json defers register for corpora without a
  register contrast (tpi fy yue ckb sn).
- ~170 languages have culture units. No usable culture source: san shi ber br min nah nv haw hmn ts tt ug zgh abk ava
  ba bo bua csb yua zza sgs xal yi arg ban bjn fon lad mni (Bashkir set removed: it taught Russian customs).
  Thin corpora (no cell blocks): gcf mfe jam nv hil to tet hmn afb haw aeb apd ars acw; yue/ckb need transliteration.

## Completion count (5 December 2026, later)

Governing directive: docs/MISSION.md "Absolute mastery … (5 December 2026)". Queue: `node scripts/dev/tasks.mjs`
(data/tasks.json, stable ids, states); reports in one go: `node scripts/dev/refresh.mjs` (registry, depth, journeys,
dossiers in docs/dossiers/, tasks). Complete A0–C1 matrices: 20 (es fr it pt gl de nl ca ru pl cs bn mr tr fi hu my ja th
jv). Depth blocks installed this session: es-4 it-3 ru-3 jv-3 fr-4 pt-3 ja-3 de-4; in flight: km nl ne (agents, scratch
deep/<id>, three at a time). zh: A0 script now from Unihan (js/data/han.js via scripts/curriculum/build_han.py, 60
characters); only B1 listening assessment left (Common Voice zh-CN, or THCHS-30 SLR18 Apache-2.0 6.4 GB stream with a
character-aware band estimate). ne: SLR54 added to its OpenSLR sources for A1 clips; af A1 listening waits for Common Voice.
Depth: `node scripts/report/depth.mjs [complete|all|ids]` → docs/DEPTH.md; the complete languages are thin at B2–C1
(units, grammar, words), have one writing model per level and one shown culture task per unit. Depth briefs
(brief.mjs now targets 6 units / 8 grammar topics / 2 writing models per level) live in the scratchpad `deep/<id>`;
install each PASSing block with `node scripts/curriculum/attest.mjs <id> <dir>/sections.json --install --block auto`,
then `node scripts/report/depth.mjs complete`.
Dictation (OpenSLR slr_<id>, Common Voice cv_<id>): bands are estimates (scripts/listening/bands.py: length + core-word
frequency); `python -I scripts/listening/reband.py [codes]` re-estimates; `node scripts/listening/reindex.mjs` or the builders
rebuild data/packs/dictation-index.json; then `python -I scripts/tatoeba/make_index.py`, bump sw.js VERSION, registry.
Still blocked by data: zh A0 script (logographic), sr B1 pronunciation (no WALS profile), km register (deferred in
data/register-deferred.json) and B1/C1 pronunciation (no stress data), kab/eo culture source, as/ne/jv/kn C1 vocabulary
(core lists stop early — jv depth block asks 16 words/unit at B2–C1), ta/ml/kn A1–A2 reading (< 100 sentences per band).
When Common Voice archives land: `python -I scripts/listening/build_commonvoice.py C:/Users/chess/LanguageForge-downloads/commonvoice <ids>`,
make_index, sw.js, registry, commit (data/packs/cv_*.json, data/audio/cv/, index).
Real-app journey (4 Dec, Italian, browser pane incl. 375px mobile) OK; `node scripts/report/simulate.mjs <ids,comma>`
(comma-separated, second arg = generated units per level) for the 19 complete: all exams pass; C1 exam lacks a grammar
section for af bn ja th (pattern-unit cloze material), hu A1/A2 too.

Listening beyond dictation (6 Dec): `python -I scripts/listening/build_passages.py <ids|all> [B1 B2 C1]` joins FLEURS
recordings of every sentence of Belebele passages (taken from the END of each level, so reading units keep their numbers)
into data/audio/fleurs-pass/<id>/ + data/belebele-audio/<id>.json; packs.js turns them into "Listening <level>" units
(transcript after answering) and exam.js adds a held-back "listening comprehension" section at B1–C1; depth.mjs requires
≥3 lesson passages per B1–C1 level. es done (30 passages, 4 MB); a background run covers fr…lb (59 ids; streams ~2.3 GB
of FLEURS per language, keeps ~4 MB). Then commit data/belebele-audio + data/audio/fleurs-pass, bump sw.js, refresh.
Culture top-ups (one new unit per level, ≥3 tasks) installed es fr cs fi; ca th agents in flight (scratch cul2/<id>,
existing.txt lists the course's current culture quotes). ne C1 vocabulary closed (ext-adv-ne-4); ne/gl/bn/jv now hinge on
the OpenSLR rebuild under strict bands (A1/A2 clip counts). Preview server caches modules: after editing JS, refetch with
`fetch(url,{cache:'reload'})` before reloading the page.
Complete: 22 (hy, ne added; commit 4ee06b10). OpenSLR: hy SLR160 full; ko Zeroth gives no A1/A2 clips (blocked);
zh THCHS-30 yields only 28 distinct sentences (6 B1), pack not shipped, zh B1 listening waits on Common Voice (owner:
"not now", do not re-ask). Nearest by matrix gaps: af ml ta (1 each), then ko. Passage build done (52 languages, committed). Culture top-ups ja ru tr installed; next culture: pl mr ko.

## Omega state (6 December 2026)

- Depth closing blocks (`brief.mjs <id> S/omega/<id> --close`, then attest --install --block auto):
  arb es fr it pt gl de lb nl af sv nb da is ro ca ru uk be pl cs sk sl bg mk sr hr el hy fa ur bn gu mr ne ta te kn ml he ha tr az ky uz fi hu ka cy ga oc lt zh yue my ja ko vi th id jv tl mn sw zu xh lg meet every depth quantity A1–C1. All 23 complete courses have closing blocks; next: languages missing only listening cells. FLEURS packs of
  ca mr my ja zh arb now have 80 clips (C1 recordings 18 → 24).
- Clip grading fixed (`bands.py` gradable, `build_openslr.py` usable_clip): beginner-length clips no longer count as B1+;
  `regrade.py` applied to all packs. Nepali SLR54 was clipped fragments, so ne was never truly complete; rebuilt from SLR43.
- New curated packs: arb from SLR46 (`build_tunisian.py`), zh B1 from AISHELL-3 (`build_aishell3.py`, log in
  LanguageForge-downloads/openslr/zh.log). Untried next: Icelandic SLR112/116 (CC BY 4.0), Kazakh SLR102, Faroese SLR125.
- After the builds: reindex.mjs, make_index.py, bump sw.js, refresh.mjs, ship (only mp3s the packs reference), then
  `git push origin HEAD:development`. Push `main` only after Pages uses GitHub Actions (BLOCKERS).

- LIVE 6 Dec: lf-v0.10.1079 (8a9fd9a1), uncompressed. Our workflow and the branch build deployed at the same moment and both
  failed; pages.yml now waits for the branch build. Check after each push to main: sw.js version, lf-data meta tag, .json.gz.
- IN FLIGHT: meaning review of the top 700 words (it es fr ja done; then de pt ru nl ca pl cs tr fi hu arb hy bn mr th my jv gl,
  sv nb da uk vi lb is ko); listening packs sv nb da uk vi is lb (run taught.mjs, then the builder with LF_TAUGHT; read every
  sentence, make_index.py, refresh, ship). Icelandic also lacks B2 register.

## In flight (3 December 2026, later)

Scratch root S = C:/Users/chess/AppData/Local/Temp/claude/0b418fb2f1290b1f/eaeb4de2-2b37-4085-8632-3218f9187427/scratchpad
- Cell-gap queue S/cells-ids.txt and register-gap queue S/regqueue.ids (114 ids) are done: consolidation units installed
  or levels deferred with reasons via S/defer.mjs (titles that only identify people in news, duty grammar, evidentials
  and number are never register).
  Thin corpora parked: en ayl hyw kri (0 attested sentences in the brief). ln needs a C1 non-register unit with writing.
- Register situation backfill (S/sit/<id>): done for all 102 languages with ext-adv register units; rerun
  `node scripts/curriculum/situations.mjs list <id>` after new blocks. Largest remaining gaps: listening A1–B1 (23/26/24), pronunciation C1 (97).
- Register pass done for 85 languages (S/regpass). Culture queue S/culture-rest.txt is exhausted except minority-in-
  country sources (skip).

## Next actions, in order

0. Close A0–C1 matrix cells (BACKLOG §0), largest first: situational-judgement assessment for culture and register in
   exam.js plus factory competencies for them; reserved recorded-audio listening; A1/C1 writing with model answers.
   Re-run `node scripts/report/registry.mjs` and compare `summary.matrixCells`.
1. `node scripts/curriculum/install_pending.mjs <scratchpad>/factory` → installs every passing block not yet in the app.
   Then `node --test tests/`, `node scripts/report/registry.mjs`, commit (own paths only).
2. For courses whose gate failed twice: read `report.json`, re-run with a Claude subagent given PROMPT.md plus the
   error list (the subagent loop of write → gate → fix reaches PASS reliably).
3. Re-run `brief.mjs` for every installed course: if gaps remain (for example C1 still short), run the factory again;
   the brief only plans what is still missing.
4. Foundation mode for the 68 pack-only languages with ≥1,500 sentences (list: registry, status "resources acquired"
   or "generated pathway", `sentences >= 1500`), then their B1–C1 blocks; then the 110 thin ones after resource
   acquisition.
5. Whole-catalogue journey simulation: `node scripts/report/simulate.mjs all` → docs/SIMULATION-ALL.md; fix every
   empty lesson, failed paper and missing skill it reports.
6. Backlog blocks 4–7 (docs/BACKLOG.md): multilingual instruction, on-device conversation partner and pronunciation
   scoring (free, no API key), Native-like Mastery pathway, certification preparation, competitive benchmark refresh.

## Gotchas

- Token efficiency rules: CLAUDE.md. Quiet tests: `node scripts/dev/check.mjs [files]`. Generated datasets are
  excluded from search by `.ignore`. Briefs list attested sentences only for the plan's levels.

- `js/data/courses/index.js` uses CRLF line endings; the installer handles it.
- Tool calls time out at 10 minutes: run long batches detached (PowerShell `Start-Process`), never in a foreground call.
- The browser pane caches the service worker: unregister it and clear caches before checking new content.
- Japanese and other unspaced scripts are attested with character bigrams (`CHAR_SCRIPTS` in attest.mjs).
