# Backlog

Prioritised work for the curriculum factory (docs/MISSION.md). Items are in execution order within each block; the top
block is always the one being worked. Checkpoints are recorded in docs/PROGRESS.md; things only the owner can do are in
docs/BLOCKERS.md. Nothing here lowers an audit standard or claims a learner reaches a level.

## 00. Learning experience (owner's directive, 22 December: worked first)

Full list with fixes: docs/COMPARISON.md, "Feature matrix, audit of 22 December 2026". High-impact gaps still open, in order:

- [x] Explain my answer: examples, other accepted answers and a follow-up exercise, for every course; words in the feedback open on tap.
- [x] Tap a word in the question itself (counts as a hint); dictionary fallback for words the course lacks.
- [x] Say-it-from-memory stack at the end of vocabulary lessons.
- [x] Pronunciation pairs (139 languages, data/pairs) and conversations as steps of the unit.
- [x] Each word tracked apart for reading, recall, spelling, listening and saying; exercise chosen by the weakest (js/core/facets.js).
- [x] One explained next step on Today; memory check of words not seen for 7, 30 or 90 days (js/core/next.js).
- [x] Goals that change words, scenarios, texts and sound work (js/core/goals.js).
- [x] Shown level beside the estimate (js/core/proof.js: two passes on fresh questions a week apart, per skill); optional goals question in the quick start.
- [x] More recordings kept for examinations: 268 of 335 levels now have the 12 questions a shown listening level needs (78 before); 188 for a learner who has done every lesson.
- [ ] Listening still cannot be shown at 28 A1, 20 A2, 18 B1 and 1 B2 levels: too few recordings exist (openly licensed sources searched, BLOCKERS).
- [ ] Shown writing rests on single sentences and shown speaking on a person's rating: a longer writing task judged against criteria.
- [x] Own articles, books, subtitles and audio (`#/own/<course>`, js/core/own.js), tap to review.
- [x] Own material: EPUB, words of a page as a review set, inflected forms found through their base word (0.10.1235).
- [ ] Published site: 905 MB of the 950 MB guard on 23 Dec 2026 (GitHub allows 1 GB). Text data adds only a few MB a batch. Largest: data/audio/fleurs-pass, 336 MB at 24 kbit/s; at the 16 kbit/s that data/audio/fleurs already uses it would be about 224 MB (about 112 MB less, some loss of sound quality; encode from the originals, not from the mp3 files). Do this before the next large set of recordings, not earlier.
- [ ] Own material: PDF (needs a reader library; none vendored yet).
- [x] Serbian: reading Cyrillic in five steps, texts in both alphabets (0.10.1237). Writing Cyrillic is not taught.
- [x] Connect a model on the learner's own PC (tried with qwen3.5:9b through Ollama: 3 to 4 s an answer).
- [x] A tutor that remembers past conversations; conversation levels and saved corrections (js/core/memory.js).
- [x] Letters: tracing them, hearing a word's first letter, building words from known letters.
- [x] Feedback on free writing without AI: length, sentences, spelling in 32 languages (0.10.1236). Open: grammar patterns; spelling for the other languages needs larger word lists.
- [ ] Stroke order. Sound pairs for Hebrew and Persian need better transcriptions (too few match the accent taught).

## 0. A0–C1 completion across all skills (owner's directive, 2 December night: top priority)

- [x] Level × skill audit in the registry (`r.matrix`, REGISTRY.md matrix table). First run, 2 December: **0 of 359**
  languages A0–C1 complete. Weakest cells (languages covered): culture 0 at every level and register 0 from A2 (no
  assessment exists); listening 15–99 (assessment needs ≥4 reserved sentences with recorded audio); writing A1 26 and
  C1 23 (no course writing task with a model answer); pronunciation B1 1, B2 24, C1 45 (no level-specific prosody
  instruction).
- [~] Culture and register: Wikivoyage data (226 languages), quote-anchored gate (culture_attest.mjs), units with
  checks, phrases and situation tasks; the last task of each unit is held back for the exam (self-scored production).
  Installed: fr. Remaining: author the other 225 (agents/Codex `--kind culture`); register beyond tu/vous-type address
  needs better sources (B2/C1 register cells stay open where the source is silent).
- [x] Listening assessment from reserved recordings (Tatoeba audio, FLEURS by length at B2/C1, OpenSLR); TTS only as
  labelled practice estimate. Remaining: A1–B1 listening needs more recorded sentences (Common Voice, LinguaLibre).
- [ ] Writing with model answers at A1 and C1 for every course (factory plans one per level).
- [~] Pronunciation A2–C1 units (stress statistics from Wiktionary IPA, WALS facts, shadowing, held-back stress items in
  exams) for 150 languages. Open: rhythm/connected speech data, question-vs-statement listening kind (UI), and the
  IPA extraction bug (scripts/vocab/extract_ipa.py takes the first lang_code in a line, leaking English homographs).
- [ ] A0 for every course: script, sound system, survival phrases before A1 (letters and Sounds units exist for many;
  measure and fill the rest).
- [ ] Factory "skill gap" mode: briefs that plan the missing cells (pronunciation, culture, register, listening
  instruction) rather than only unit and grammar counts.
- [ ] Remaining partially functional courses: finish their depth blocks (Claude agents and Codex batch E).
- [ ] Pack-only languages: foundation (A1–A2) then depth (B1–C1) blocks, as done for Lingua Franca Nova.
- [ ] Corpus too thin for cell-gap blocks (agents stopped rather than invent, 3 Dec): gcf (166 sentences, none B2+),
  mfe and jam (no attested sentences), nv (115, almost all A1; polysynthetic), hil and to (no attested sentences), tet (58, none B2+), hmn (86, none B2+), afb (80, mostly MSA, none B2+), haw (115, mostly A1), aeb (no short A1–A2 sentences); yue and ckb (blocks need jyutping / Latin transliteration for every word; no verified source covers the corpus); transliterated blocks now take Wiktionary transliterations where data/dict has them (attest dictTranslit); blocks installed before 3 Dec (e.g. ary) still carry author-written ones; acm installed with A1–A2 units quoting B1–B2 sentences (no easier corpus). Need licensed text/sentence sources first.
- [ ] Languages without a corpus (Najdi, Hijazi, Sudanese, Libyan Arabic, Jamaican, Krio, Mauritian, Hiligaynon,
  Tongan and others): acquire licensed text first; state the limit until then.

## 1. Teach before test (in progress, 2 December)

- [x] Explanation lesson first in every generated unit: Patterns and Everyday (the pattern's description, the language's
  WALS facts for that construction, worked examples, two guided drills), Topics (the word set, the noun/verb facts for the
  language, examples from real sentences, three guided drills), Comprehension (reading strategy, source, two guided
  questions), Forms, Sounds and Profile (already grammar-only).
- [x] Teaching order within each level: Profile → Topics → Everyday → Patterns → Forms → Sounds → Core words → Real
  sentences → Reading → Comprehension → Listening/Dictation; Scripture last.
- [x] Audit metrics: share of units whose first lesson teaches, generated units with an explanation, pathway start;
  a depth gap "assess before teaching" when any unit of a level starts with a test.
- [x] Learner simulation (`scripts/report/simulate.mjs`, docs/SIMULATION.md) over the 13 named courses.
- [x] Simulation walks whole journeys (every authored unit + first generated units per level, a paper after each level);
  `node scripts/report/simulate.mjs all` writes docs/SIMULATION-ALL.md for the catalogue.
- [ ] Explanations for Core words, Real sentences and Listening/Dictation units. Their first lesson already presents
  the material before practice (the "learn" lesson shows each word or sentence with its meaning, source and word
  structure), so they pass the instruction-first audit; a short orientation (what a frequency band is, how to read a
  corpus sentence, how dictation is scored) would still help and is cheap.

## 2. Genuinely advanced B1–C2 (in progress: the curriculum factory)

- [x] Curriculum factory: `scripts/curriculum/brief.mjs` (measured gaps, attested sentences by level and construction,
  core words, competency menu, already-taught list) → authoring agent (Codex CLI `codex exec`, or a Claude subagent)
  writes `sections.json` → `scripts/curriculum/attest.mjs` gate (structure, every target-language token attested against
  the course's licensed corpora, drills self-grade, taught words dropped) → `js/data/courses/ext-adv-<id>.js` installed
  through `_adv.js`. Units carry `authoring: 'model-assisted'` and await native-speaker review. First block: Swahili
  (4 units, 100% attested).
- [ ] Run the factory over the 175 partially functional courses (batch A: 20 majors; batch B: the rest), review the
  gate reports, install, re-audit.
- [x] Reserved assessment material: a tenth of every sentence band (a fifth of small bands) and every sixth Belebele
  passage are held back from all lessons; examinations draw from them first; short papers (12–19 items) are labelled;
  the registry flags levels with fewer than 12 reserved sentences.
- [ ] Levels without an independent paper (whole-catalogue simulation, 2 December: 359 courses walked, 0 empty lessons,
  0 failed papers, but 142 courses have a level with fewer than 12 unseen sentences: A1 13, A2 60, B1 82, B2 92, C1 69).
  Fix by acquiring licensed sentences for those levels (Tatoeba growth, OPUS, FLORES where missing) or by authoring
  attested examination items in a factory "reserve" mode; never by reusing studied material.
- [ ] Reserved A1 material for tiny-corpus languages (Classical Syriac has 11 A1 sentences): a factory "reserve" mode
  authoring attested A1–A2 examination sentences, flagged model-assisted; or more licensed beginner text.

- [ ] Authored grammar topics with explanations for the ~150 courses whose B1–B2 depth audit fails: generate candidate
  topics from UD treebank statistics (clause types, subordinators, aspect/mood markers that appear only at B1+) and
  Wiktionary inflection tables; every topic marked "awaiting native-speaker review".
- [ ] Discourse-level reading and writing at B2–C1: longer FLORES/Wikipedia passages chained by topic; writing tasks that
  ask for summary, argument and register shift, scored with the shared rubrics.
- [ ] C2 pathways for all 25 majors (English done at C1–C2): academic/literary register, idiom and collocation sets
  from Wiktionary usage examples, long-form listening where native audio exists.

## 3. Resources for the 176 thin languages

- [ ] Public-domain and open textbooks and reference grammars (Internet Archive, Wikibooks, Wikisource, Project
  Gutenberg, HathiTrust full-view, language-documentation archives such as ELAR/PARADISEC/AILLA where licences allow):
  index per language, extract example sentences with glosses, cite each.
- [ ] Frequency dictionaries and word lists (OpenSubtitles, Leipzig Corpora Collection, wordfreq, Wikipedia dumps) for
  the languages whose core-word list is under 1,000.
- [ ] Graded readers and children's literature with open licences (African Storybook, Global Storybooks, Bloom Library,
  StoryWeaver): a manual export is on docs/BLOCKERS.md; the loader exists for text + audio pairs.
- [ ] Parallel corpora beyond Tatoeba (OPUS: Bible, GNOME/KDE/Ubuntu, GlobalVoices, QED, TED, Tanzil) screened for
  licence and sentence quality.
- [ ] Speech: VoxPopuli (CC0, 16 EU languages) for sentence audio; Mozilla Common Voice once the account blocker is
  cleared; open TTS models (Piper, MMS-TTS) for synthetic audio, always labelled synthetic.

## 4. Multilingual instruction (authorised by the Ultimate directive, 2 December: in scope now)

- The interface, glosses and explanations are English. A learner with no English cannot start: this is the largest
  structural gap for English A0–B2 and for every learner whose first language is not English.
- Build: an `instruction language` setting; UI strings extracted to a table and translated (Spanish, French, Arabic,
  Mandarin, Hindi, Russian, Portuguese first); glosses pivoted through the course dictionaries to the instruction
  language where a verified translation exists, otherwise shown in English and flagged; explanations templated so they
  can be translated once per instruction language; onboarding in the instruction language.
- First pathway: Spanish-medium English A0–A2 (factory foundation mode with Spanish as the instruction language,
  attested against the English–Spanish Tatoeba pairs).

## 5. Free conversation partner, writing feedback and pronunciation scoring (no API key)

Duolingo wins today on speech scoring, conversation and free-writing feedback (docs/COMPARISON.md). Free alternatives:
- On-device language model in the browser (WebLLM / transformers.js, open-licence weights, optional download, cached
  per device) for role-play conversation and writing feedback; falls back to the existing rule-based checker; never
  required on iPhone; clearly labelled as machine feedback.
- On-device speech recognition (Whisper via transformers.js, optional) for dictation of free speech and word-level
  pronunciation comparison against native recordings; phoneme-level scoring where an open phoneme recogniser covers the
  language (for example wav2vec2 phoneme models), documented per language.
- Model-assisted authoring with validation is done (curriculum factory, section 2).

## 6. Native-like Mastery pathway and certification preparation

- Internal "Native-like Mastery" level after C2 (never presented as CEFR): rhythm and intonation, connected speech,
  idiom and slang, regional variation, humour and implicature, cultural reference, literary and academic style. Built per
  language from attested corpora (subtitles where licensed, literature, Wiktionary idiom and register labels).
- Certification preparation for majors: research each recognised examination's format (DELE, DELF/DALF, Goethe,
  TestDaF, CILS/CELI, CAPLE, HSK, JLPT, TOPIK, TORFL, YDS, Hindi certifications, etc.) and add realistic mock papers on
  reserved material, each skill separately. Internal certificates only, clearly labelled.

## 7. Competitive benchmark

- Refresh docs/COMPARISON.md against Duolingo, Super Duolingo, Duolingo Max and Rosetta Stone Premium from current public
  sources; every "behind" becomes a task in this backlog.

## 8. Continuous validation

- [ ] Corpus error screening. Authoring agents found errors inside the licensed corpora the gate attests against: a
  Czech case error (Musím ji pomoci for jí), Tamil spelling slips, Urdu misspellings, a Hebrew sentence whose English
  translation does not match. Attestation proves a string occurs in the corpus, not that it is correct. Build a screen:
  open spell-check dictionaries (Hunspell, LibreOffice; check each licence), Wiktionary inflection tables (already
  extracted for 131+ languages) and translation-length/back-dictionary checks, flagging suspect corpus sentences so lessons
  and the gate skip them until reviewed.


- [x] Tests (111 → 112), sweep of every lesson of every course, registry audit, simulation.
- [ ] Duplicate and misclassification audit: same sentence in two units, word taught twice at different levels, passage
  level disagreeing with its sentence bands.
- [ ] Skill-specific rubrics attached to every writing/speaking task kind (shared rubrics exist; per-task-type criteria for
  summary, argument, narrative, formal letter do not).
- [ ] In-app manual walkthroughs of the 13 named courses with screenshots (started: Spanish, Swahili, Coptic lesson
  pages render; the remaining ten still to be opened in the browser).
