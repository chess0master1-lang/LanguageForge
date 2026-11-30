# LanguageForge — development progress

_Last updated: 2026-11-30_

This document records what is built, what is verified, what is limited, and what comes next. It is deliberately candid: nothing listed as "done" is a placeholder.

## 2026-11-30 — sections, units and lessons; mistakes; feedback; placement; habit

- **Bigger packs.** Sentence packs were rebuilt from the local Tatoeba export with larger quotas: 561,512 → 970,466 sentences across 304 packs. Every sentence that was already in a pack is still there with the same text and band, so existing review cards stay valid. The 13 biggest languages have 26,000–28,000 sentences each.
- **Course structure** (`js/core/lessons.js`). Every course is now sections → units → lessons. Sentence packs are split into units of about 25 sentences per difficulty band, named after the most frequent words they introduce. Each unit has lessons: learn (5 sentences or 6 words each), words in context, listening, speaking, a hands-free audio lesson, writing (with free writing), reading, review (with the learner’s mistakes) and a unit test (80% completes the unit). Written units add a lesson per grammar topic, dialogue, role-play and text. Totals: 300 courses, 40,379 units, 517,510 lessons; Spanish 1,138 units and 14,741 lessons. New views: course map (`#/course/<id>`), unit lessons (`#/lesson/<id>/U<lesson>`), audio lessons (`#/audio/…`).
- **Mistake notebook** (`js/core/mistakes.js`). Every miss is stored with what was answered; it comes back in daily lessons, unit reviews and practice until answered correctly three times in a row on at least two different days (a new miss resets it). Shown on the course map and Today.
- **Feedback** (`js/core/feedback.js`). Wrong answers are explained from the course’s own data: which person or tense a wrong verb form is, the noun’s gender behind an article, what a wrongly chosen option means, which grammar topic to review, and how often the item was missed.
- **Placement** (`js/core/diagnostic.js`). Bayesian adaptive estimate per skill with a balanced sample of items per level; simulated learners are placed within about 0.6 of a level after six items per skill (real learners: not yet measured).
- **Progress and personalisation** (`js/core/report.js`). Weekly report, recommendations aimed at the weakest skill, new-material pace set by recent accuracy.
- **Habit and social** (`js/core/social.js`, `#/social`). XP from real activity, three daily quests, weekly goal, friend codes and a private weekly leaderboard, all without a server (codes are self-reported).
- **More written content (same day):** Egyptian Arabic units 18–41 (A1–C1, everyday topics, storytelling, complaints, social media, discourse particles, regional accents); Levantine units 14–25; new written courses for Iraqi, Moroccan, Tunisian and Gulf Arabic (A1–B1 each, from scratch, with real reference grammars cited); Classical Syriac units 4–11 (grammar with Peshitta examples); Sahidic units 8–12 and Bohairic units 9–13 (possessives, existence, optative, conjunctive, circumstantial). Unit grammar lessons now open with the explanation. Later the same day: new written courses for Hijazi, Najdi and Sudanese Arabic (A1–A2), and core-grammar units for Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Mandarin, Modern Standard Arabic, Dutch, Swedish, Indonesian, Hindi, Hebrew and Persian (possessives, negation, imperatives, comparisons, moods and the other A1–B1 staples each course lacked). Totals: 305 courses, 40,546 units, 518,934 lessons.
- **Core grammar in every written course (rest of the day):** a pass over all written courses added the A1–B1 staples each one lacked, in about 350 new written units: questions and question words (with “why … because”) in about 90 courses; commands, “don’t” and “let’s” (with politeness levels); possessives (including reflexive *svoj / sin / suus / oma / savo / sia*); telling the time and dates in 100+ courses, with the systems that differ from English (Swahili and Ethiopian hours from sunrise, the Thai six-hour clock, Catalan quarters, “half four” = 3:30 in Germanic, Finnic and Slavic languages, Cantonese clock-face minutes, Roman hours and Kalends); comparison; plus Spanish periphrases, the accidental *se*, diminutives and the subjunctive after *cuando*; French numbers 60–100, *depuis* and *lequel*; German two-way prepositions and *wo(r)- / da(r)-*; Japanese potential, volitional and quoting; Korean must / may and experience; Mandarin duration and directions; Russian prefixed verbs of motion; Egyptian Arabic participles, counting with the dual and the passive; Levantine participles, *illi* and the passive; Syriac imperative and infinitive; Coptic linking particles. Totals at the midday recount: 305 courses, 40,915 units (1,753 of them written, in 119 courses), 521,634 lessons. All new units are authored for LanguageForge and pending native-speaker review; the Arabic varieties Hijazi, Najdi and Sudanese stay at A1–A2 on purpose.
- **Everyday topics and 29 new written courses (afternoon):** topic units filled the gaps a scan found across about 120 written courses: health, weather, clothes, home, travel and directions, free time, feelings, work, shopping and family, then school, nature, colours, describing people, phone and internet, celebrations, numbers and age, and days of the week, each with words, a grammar note, two original examples and self-grading drills (Tunisian, Moroccan, Gulf and Iraqi Arabic, Cantonese, Sinhala, Odia, Assamese, Bhojpuri, Turkmen, Uyghur, Quechua, Welsh, Irish, Swahili, Catalan, Zulu, Haitian Creole and many more). New written A1–C1 courses (core grammar units, dialogues, graded texts and topic units): Scottish Gaelic, Hawaiian, Guarani, Māori, Breton, Kinyarwanda, Kirundi, Wolof, Lingala, Twi, Setswana, Sesotho, Sepedi, siSwati, Samoan, Tongan, Fijian, Hmong, Tetum, Ilocano, Hiligaynon, Nigerian Pidgin, Papiamento, Jamaican Patois, Mauritian Creole, Antillean Creole, Krio and Cape Verdean Creole, with catalogue entries for those that had none; Navajo got an A1–A2 phrase course only, because its verb system cannot be written reliably without a native speaker. Duolingo languages that were thinnest here grew: Hawaiian 6 → 35 units, Navajo 7 → 15, Zulu 19 → 36, Haitian Creole 23 → 40, Scottish Gaelic and Guarani 39 → 62. Totals at the afternoon recount: 318 courses, 42,308 units (3,147 of them written, in 148 courses), 532,378 lessons. All of it is authored for LanguageForge and pending native-speaker review; the newest courses are thinner than the older written ones and are not counted as complete routes.
- **Offline fix:** the service worker now precaches with `cache: 'reload'`, so a new version can no longer store a stale copy of a module from the browser’s HTTP cache (this caused a one-off “does not provide an export named knownTokens” error on the dev profile).
- **Not done:** the thinnest courses (fewer than 30 English-linked Tatoeba sentences, or only a few hundred) cannot grow without new open data; downloading more corpora needs the owner’s go-ahead. Sentence units are ordered automatically, not by a teacher.

## Architecture

- **No build step, no runtime dependencies.** Vanilla ES modules + one CSS file. Deploys to any static host (GitHub Pages, Netlify, Cloudflare Pages) for free.
- **Local-first.** All progress lives in `localStorage` (`js/core/store.js`) with schema migration, JSON export/import, and `navigator.storage.persist()` to reduce eviction.
- **Offline PWA.** `sw.js` precaches every app file (a test enforces this), uses network-first with a 3.5 s timeout so updates arrive immediately and the app still works offline. `manifest.webmanifest` + PNG icons for Add to Home Screen; safe-area insets for iPhone.
- **Modules**
  - `js/core/fsrs.js` — FSRS-4.5 scheduler (pure functions).
  - `js/core/grading.js` — script-aware grading (Latin accents, Arabic alef/diacritic folding, Arabizi/transliteration, Coptic jinkim/supralinear strokes), edit distance with transpositions, transcript alignment.
  - `js/core/curriculum.js` — hour estimates, difficulty/transfer factors, plan generation (weeks, months, realistic notes), Four-Strands mix, multi-language time allocation.
  - `js/core/learner.js` — per-skill Elo-style proficiency with uncertainty, answer recording, study time, streaks (rest days, recoveries), retention, achievements.
  - `js/core/session.js` — daily lesson composer and unlimited practice generator.
  - `js/core/diagnostic.js` — adaptive per-skill placement / monthly assessment with ceiling detection.
  - `js/core/exercises.js` — 20 exercise generators, all built from course entries.
  - `js/core/speech.js` — Web Speech TTS, speech recognition (where supported), MediaRecorder with pause/voicing measurements.
  - `js/core/tutor.js` — reference tutor (verified content search) + optional Claude tutor using the learner's own key.
  - `js/data/` — catalogue (155 entries, ISO 639-3), courses, scripts, comparisons, learning-science references.
  - `js/views/` — one module per screen; `js/ui/` — runner, charts, tracing canvas, tutor panel.

## Feature status

| Area | Status | Notes |
|---|---|---|
| Language library | ✅ | 155 languages/varieties, searchable by name, endonym, ISO code, region, family, script, type, support tier. Tiers are enforced by tests against real content. |
| Courses | ✅ partial content | **Full courses (9):** Spanish (12 units, A1–B1), French (10), Egyptian Arabic (10), Modern Standard Arabic (8), Levantine Arabic (5), Bohairic Coptic (7), Sahidic Coptic (6), Italian (6), Portuguese (6). **Core courses (6):** Classical Syriac, Ancient Greek, Biblical Hebrew, Russian, Japanese, Korean. No tier is labelled experimental. 140 more languages can be added and tracked but have no lessons. |
| Language Library | ✅ | Dedicated page: browse every language grouped by family/region/support/A–Z, filter, tick several and add them at once. Languages without lessons are *tracked* (self-assessment, time estimates, daily-minutes setting). |
| Diagnostics for every language | ✅ | Adaptive placement test for every course language; a can-do self-assessment (listening, reading, speaking, writing, + script; textual variant for classical languages) for **every** catalogue language. Self-report never overrides measured evidence. |
| Time to next level | ✅ | Plain figures everywhere (My languages, Today, path setup, Learning Path, catalogue pages), e.g. “A1 → A2 ≈ 7 months at 30 min/day”, with a full per-level table. |
| Onboarding & add-language flow | ✅ | Start from scratch / placement / manual per-skill levels / resume (skip units) / improve / focus on weaknesses. |
| Adaptive diagnostic | ✅ | Separate staircase per skill (vocabulary, grammar, reading, listening*, writing, script). Ceiling flag when the learner exceeds authored content. Speaking is explicitly reported as not machine-measured. |
| Learning paths | ✅ | 30 d → 24 m, custom, self-paced; daily minutes; 11 objectives; weekly objectives, monthly milestones, realistic feasibility notes with required minutes/day; recalculated from measured level; "Accelerate" skips ahead. |
| Daily lessons | ✅ | Review → script → new words → grammar → input text → output → fluency sprint; budget scales with minutes; extra time for weakest skills; end-of-lesson report (accuracy, graduated items, new vocab, retention, progress, mistakes table, recommended practice, keep going). |
| Spaced repetition | ✅ | FSRS-4.5 per item (vocab, grammar drills, error-fix, conjugation, letters, sentences, minimal pairs). Hints fade with stability. |
| Practice library | ✅ | 27 practice modes incl. dictation, conjugation, word order, error correction, cloze, idioms/slang/formal/informal, dialect identification, shadowing, timed speaking, speed reading (wpm), handwriting tracing, free writing, picture description. Unavailable modes say why. |
| Tutor | ✅ | Reference tutor works offline from verified content; optional AI tutor (8 modes) with the user's own Anthropic key; "Ask" available inside every exercise. AI output always labelled. |
| Conversation | ✅ | Guided scenarios (verified model replies, 4 correction styles, post-conversation report). Open conversation and custom scenarios need the optional AI. |
| Pronunciation lab | ✅ (bounded) | IPA, schematic articulation diagram, minimal pairs, adjustable speed, record & compare, recognition-based intelligibility check where supported. Coptic tradition panel (Greco-Bohairic, Old Bohairic, reconstruction). **No phoneme scores** — none are faked. |
| Reading & writing | ✅ | 9 script modules with contextual Arabic/Syriac forms via the browser's shaping engine; special-character keyboards; RTL & mixed-direction rendering with `<bdi dir lang>`; tracing with measured overlap. |
| Immersion | ✅ | Graded texts & dialogues, tap-to-define (lemma + inflected forms), dialect notes, one-tap save to reviews, personal entries for unknown words (never auto-translated), comprehension checks, progressive UI immersion (es, fr, arz, arb). |
| Grammar Academy | ✅ | All topics unlocked; explanation, tables, interactive conjugation tables with audio, examples, common mistakes, exceptions, comparisons ranked by languages you know, guided / independent / mastery practice. |
| Vocabulary Vault | ✅ | Learned vs full glossary, categories, mastery stage, live recall probability, next review, custom decks, personal entries, CSV export. |
| Comparison lab | ✅ | Egyptian vs MSA, Egyptian vs Levantine, Bohairic vs Sahidic, Classical Syriac vs Neo-Aramaic (structural only), Spanish vs Italian, Portuguese vs Spanish; false friends; dialect-ID quiz. Dialect vocab rows are derived from verified course entries. |
| Analytics | ✅ | Per-language skills with uncertainty bands and evidence labels, radar, retention, stage distribution, weekly time, 30-day consistency, ETA to next level from recent pace, can-do evidence, monthly assessments, assessment history. |
| Motivation | ✅ | Global & per-language streaks, rest days, earned streak recoveries, calendar heatmap, weekly goal, monthly challenges, personal records, evidence-based milestones. No XP, hearts or energy. |
| Multilingual management | ✅ | Unlimited languages; statuses primary/secondary/casual/maintenance/paused/mastered; scheduler splits daily time with maintenance minimums. |
| Settings | ✅ | Theme (light/dark/system), reduced motion, text size, immersion, tutor style, correction default, AI key/model/test, export/import/reset, .ics calendar reminder, voice availability report. |
| Learning Science page | ✅ | 13 methods with evidence ratings, limits and 17 real references. |

\* Listening items require a device voice for the language.

## Verified (2026-11-29)

**Automated: `node --test tests/` → 33 tests, 33 pass.** (v0.2 adds: no experimental tier, a diagnostic for every catalogue language, per-level timeline maths.) Coverage:
- FSRS invariants (R(S,S)=0.9, interval monotonicity, Easy>Good>Hard, lapse behaviour, difficulty bounds).
- Grading: accents, articles, typos (incl. transpositions), gloss alternatives, Arabic folding, Arabizi/transliteration, Coptic marks, transcript alignment.
- Curriculum: hour monotonicity, plan structure, infeasible-timeline warnings, transfer, multi-language allocation, strand mix.
- Learner model: skill updates, streaks with rest days/freezes/per-language, store round trip, migration, **API key excluded from backups**.
- Content integrity for every course; every drill answer grades as correct against itself; every daily lesson composes for every course; every stored card can be rebuilt; practice generator variety; diagnostic adaptivity and skill separation.
- App: service worker precaches every file; manifest & icons; router modules exist; RTL markup for every RTL course; HTML escaping; catalogue tiers honest vs. content; text provenance; comparison pairs; citations exist.

**Manual in browser (Chromium preview, desktop + 375×812 mobile emulation, light + dark):** onboarding → add Egyptian Arabic → placement test → results profile → path setup → Today → full daily lesson to summary; all 23 main routes render at phone width with no console errors and no horizontal overflow; RTL Arabic reader with tap-to-define; Coptic grammar in dark mode.

Bugs found and fixed during verification: Enter key skipped the feedback screen; sheets persisted across navigation; misleading "strengths" when all answers were wrong; one Egyptian error-correction item that wasn't actually an error; Sahidic course didn't meet its own "structured" bar (added a demonstratives lesson and words).

**Not yet verified on a physical iPhone.** Expected caveats: iOS Safari supports `webkitSpeechRecognition` and `MediaRecorder` (audio/mp4); available TTS voices depend on what's installed in iOS Settings → Accessibility → Spoken Content.

## Content limitations (read this)

- **All course content is authored in-app and is pending native-speaker / specialist review.** Every course states this. Reference works are listed per course; entries were not individually checked against them.
- Scripture passages (Coptic John 1:1 and Lord's Prayer openings, Koine John 1:1, Genesis 1:1) are public-domain ancient texts transcribed from memory of standard editions — **verify against Horner / critical editions** before relying on them.
- Coptic pronunciation: Greco-Bohairic values are given; Old Bohairic values vary in the literature and are deliberately not specified letter-by-letter.
- Egyptian Arabic has no standard orthography; common conventions are used.
- No native-speaker audio yet; audio is device TTS (synthetic) and is labelled as such. Coptic/Syriac/ancient languages have no audio at all.
- Authored content reaches C1 for 98 languages and includes C2 units for 68 of them. **No language can be taken to C2 by the app alone**: the C2 units give structured practice in register, idiom, style and extended writing and speaking, but C2 also needs thousands of hours, wide authentic input and feedback from people.
- Time estimates use Cambridge guided-learning hours with a language-difficulty factor that grows with level (the FSI gap is concentrated at higher levels). They are averages, not promises.
- Glottolog codes are not filled in (they must be imported from Glottolog data, not typed).
- Open conversation, free-writing correction and AI tutoring require the optional, user-paid Anthropic API key.

## Deployment

See `README.md`. The app must be served over HTTPS (or `localhost`) for the service worker, microphone and speech features.


## v0.3 — every language with real data is studiable

| Area | Status | Notes |
|---|---|---|
| Sentence courses | ✅ | **284 languages** get a full sentence course built from Tatoeba (CC BY 2.0 FR): up to 4,000 (8,000 for the ~35 largest languages) human-translated sentences per language in five estimated bands (A1–C1), alternative wordings accepted, native-speaker audio linked where a licensed recording exists. Small corpora (<300 sentences) are labelled *Phrasebook-size*. |
| Authored courses + corpus | ✅ | Spanish, French, Italian, Portuguese, MSA, Egyptian/Levantine Arabic, Russian, Japanese, Korean, Ancient Greek, Biblical Hebrew etc. continue into real-sentence bands after their authored units. |
| Library | ✅ | 344 entries; **313 studiable** (9 full, 6 core, 284 sentence courses, 13 sub-varieties via a related course); 31 remain “awaiting resources” because no reliable open data exists (e.g. Akkadian, Hittite, Turoyo, several Arabic dialects). Glottocodes, families and countries from Glottolog (CC BY 4.0). |
| Advanced Lab (B2→C2) | ✅ | Authentic Wikipedia reading in the learner’s language (any of ~300 Wikipedias), Wiktionary tap-to-define with save-to-vault, C-tests built from authentic text (tracked as advanced evidence), summary writing (AI feedback optional), monthly reading-volume target. |
| Grammar for every language | ✅ | Languages without authored grammar show the English Wikipedia reference article on their grammar, sectioned, with attribution. |
| Comparison of any two languages | ✅ | Parallel sentences for any pair of the 296 pack languages (joined on the shared English source sentence). |
| Native audio | ✅ | Lessons, practice (listening, dictation, shadowing), Immersion band reader and Pronunciation Lab use Tatoeba recordings with per-recording credit and licence. |

**Automated: 38 tests pass**, including one that builds a course for **every** pack language and runs a daily lesson, 25 practice items, card rebuilding and a placement test for each.

### Honest limits (unchanged in principle)
- Sentence-course bands are automatic estimates. Tatoeba sentences are short; C1-band sentences are long sentences, not C1 discourse.
- C1–C2 work relies on authentic Wikipedia text (encyclopaedic register only), C-tests and the optional AI partner. Literature, academic writing, media listening and expert feedback are still needed for C2.
- Sentence courses have no authored grammar lessons; the grammar reference is descriptive, not a teaching sequence.

### Coptic from real texts
Bohairic and Sahidic now continue past the authored units into **3,496 / 4,000 real sentences** from Coptic SCRIPTORIUM (Bible books, Shenoute, Apophthegmata Patrum, saints’ lives…), each with its English translation and an expert-annotated **word-structure breakdown** (morphemes, lemmas, parts of speech) shown in feedback. Built by `scripts/coptic/build_coptic.py`; licences checked per corpus (see DATA.md).

### Classical & liturgical languages from original texts
Verse-aligned scripture packs (original language + CC0 Berean Standard Bible English) now extend **Biblical Hebrew** (WLC), **Koine Greek** (STEPBible GNT, CC BY 4.0), **Classical Syriac** (Peshitta — the course grows from ~30 to 2,460 entries), **Latin** (Clementine Vulgate), **Gothic** (Wulfila) and make **Church Slavonic** studiable (Elizabeth Bible, labelled as the later recension). Built by `scripts/bible/build_bible.py`.

### This session’s other additions
Frequency word lists with Wiktionary look-up and a concordance of real example sentences; offline status + “download all packs”; a spread-thin warning with one-click fixes; simplest-first sentence ordering; alphabet units that stay current until the script is learned; reference tutor that returns labelled real example sentences; 8,000-sentence packs for the ~35 largest languages.

### Smarter lessons and answer checking
- **Answer checker** (`js/core/checker.js`): word-by-word alignment names the error (verb form, article, word order, missing/extra word, accent, typo) and shows a colour-coded diff. English answers are graded on meaning, accepting contractions, synonyms and paraphrase, while rejecting negation flips. Optional subject pronouns are accepted in pro-drop languages. Typo tolerance applies only to longer words that are not themselves real words, so *pero/perro* is not waved through.
- **Lessons**: missed items come back once later in the same lesson, and the hint opens after two misses in a row. A targeted block aims at your most frequent recent error type. Real sentences are introduced i+1 (one new word, most frequent first), with that word tagged **New**. New material is throttled when reviews pile up, and a closing *Consolidate* block retrieves today's new items in a harder format.
- **Path**: unit progress is mastery-based, from the average FSRS stage. A unit counts as *mastered* when 80% of its items are solid.
- **Content ceiling**: each language shows the highest level it has graded material for ("Material to C1"). Mid-size Tatoeba languages (10k+ pairs) now get larger B1–C1 bands.
- **Russian and Egyptian Arabic now reach C1.** Russian gets units 7–13 covering aspect, motion verbs, dative/instrumental, бы/чтобы/который, participles, formal register and particles. Egyptian Arabic gets units 13–16 covering habitual past and conditionals, reported speech and connectors, idioms and proverbs, and media register mixing. Both have graded texts up to C1 and are pending native-speaker review.
- **Italian, Portuguese and Modern Standard Arabic now reach C1.** Italian gets units 10–12 (periodo ipotetico, passive/si passivante/passato remoto, concordanza dei tempi). Portuguese gets units 10–12 (imperfect subjunctive, passive and formal connectors, clitic placement/mesoclisis/personal infinitive, with European and Brazilian texts). MSA gets units 12–14 (conditionals idhā/in/law, maṣdar, passive/ḥāl/exception, formal argument). Each has a B2 and a C1 text and is pending native-speaker review.
- **Zero to C1.** Full written courses from A1 to C1 now exist for Spanish, French, German, Italian, Portuguese, Dutch, Russian, Turkish, Mandarin, Japanese, Korean, Modern Standard Arabic and Egyptian Arabic. Levantine Arabic is also authored to C1, with little extra reading. From the first unit, lessons also bring in real graded sentences at the learner's level, so vocabulary grows into the thousands.
- **C1 readiness per language** (library and language cards) checks four things: written units, graded B2–C1 sentences, Wikipedia size (from wikistats) and native audio. It now reports 98 complete routes (101 catalog entries, because Classical and Quranic Arabic use the Modern Standard Arabic course and Ecclesiastical Latin uses the Latin course), 10 course-only routes (Sa'idi Arabic, Levantine Arabic, Bhojpuri, Maltese, Turkmen, Uyghur, Lao, Tok Pisin, Xhosa and Chichewa) and 3 self-study routes. The rest are honestly marked as not yet reaching C1 from open material.
- **Advanced Lab for every Wikipedia language.** "Find one at my level" scores substantial articles by coverage of known and frequent words. Saved words keep their sentence and come back in lessons as gap-fills.
- **98 languages with a complete zero-to-C1 route (speaking, reading, writing):** Modern Standard Arabic, Egyptian Arabic, Latin, Spanish, French, Haitian Creole, Italian, Portuguese, Galician, German, Luxembourgish, Dutch, West Frisian, Low German, Afrikaans, Swedish, Norwegian, Danish, Icelandic, Yiddish, Romanian, Catalan, Russian, Ukrainian, Belarusian, Polish, Czech, Slovak, Slovenian, Bulgarian, Macedonian, Serbian, Croatian, Greek, Armenian, Persian, Tajik, Central Kurdish (Sorani), Kurdish (Kurmanji), Pashto, Hindi, Urdu, Bengali, Punjabi, Gujarati, Odia, Assamese, Marathi, Nepali, Sinhala, Tamil, Telugu, Kannada, Malayalam, Hebrew, Amharic, Somali, Hausa, Turkish, Azerbaijani, Kazakh, Kyrgyz, Tatar, Bashkir, Uzbek, Finnish, Estonian, Hungarian, Georgian, Basque, Welsh, Irish, Lithuanian, Latvian, Albanian, Mandarin, Cantonese, Burmese, Japanese, Korean, Vietnamese, Khmer, Thai, Indonesian, Javanese, Sundanese, Malay, Tagalog, Cebuano, Malagasy, Mongolian, Swahili, Yoruba, Igbo, Zulu, Shona, Quechua and Esperanto. Each has written units A1→C1 with drills and common mistakes, role-plays at every level, graded texts, real sentence packs and Wikipedia reading. All new content is authored for LanguageForge and marked “pending native-speaker review”. Sa'idi Arabic, Levantine Arabic, Bhojpuri, Turkmen, Uyghur, Lao, Tok Pisin, Xhosa and Chichewa have the same written course but too little open reading material for C1 yet, so they are labelled course-only. Cebuano’s Wikipedia is large but mostly bot-generated; “Find one at my level” only offers substantial articles.
- **C2 material for 68 languages:** Afrikaans, Albanian, Azerbaijani, Belarusian, Bengali, Bulgarian, Cantonese, Catalan, Croatian, Czech, Danish, Dutch, Egyptian Arabic, Esperanto, Estonian, Finnish, French, Galician, German, Greek, Haitian Creole, Hebrew, Hindi, Hungarian, Icelandic, Indonesian, Irish, Italian, Japanese, Javanese, Kazakh, Korean, Latin, Latvian, Levantine Arabic, Lithuanian, Macedonian, Malay, Mandarin Chinese, Marathi, Modern Standard Arabic, Nepali, Norwegian, Persian, Polish, Portuguese, Punjabi, Romanian, Russian, Serbian, Slovak, Slovenian, Spanish, Sundanese, Swahili, Swedish, Tagalog, Tajik, Tamil, Thai, Tok Pisin, Turkish, Ukrainian, Urdu, Uzbek, Vietnamese, Welsh, Yiddish. Each has C2 units on register, irony and idiom and on formal or literary style (grammar with drills and common mistakes), a C2 dialogue and role-play, an essay or column plus a short story with inference questions, and two writing tasks with a model answer (one opinion piece, one rewrite of the same facts in two registers). Lessons for advanced learners include writing from 20 minutes, a 150-second talk with a C2 self-assessment rubric, and a C2 checklist and model answer after free writing. The target-word counter accepts inflected forms (daban abasto for no dar abasto). This is structured C2 practice, not a guarantee of C2: that still takes thousands of hours, wide authentic reading and listening, and feedback from people. All C2 content is original and pending native-speaker review.
- **Authentic C2 reading:** short public-domain classics, quoted exactly with original translations and questions, for 61 languages, from Cervantes, Proust, Kafka, Tolstoy, Dante, Machado de Assis and Sōseki to the Thirukkural, Kabir, Rumi, Saadi, Navoi, Abai, Ghalib, Tukaram, Bulleh Shah, Bhanubhakta, Nguyễn Du, Lu Xun, al-Mutanabbi, Seneca, Catullus, Kim So-wol, Ranggawarsita, the Kalevala, Malay pantun and national poems. Where only the opening lines are certain, only those are quoted. Four courses that stop at C1 (Luxembourgish, Telugu, Gujarati, Georgian) also get one such classic as advanced reading. Every C2 lesson has a line from them to recite after the model voice, and C2 talks and a quarter of C2 writing tasks build mediation tasks on them and on each course’s C2 columns and stories: retell or review a story, comment on a poem and say whether it still speaks to us, or answer a column by arguing the opposite case.
- **Writing feedback that understands idioms:** the target-phrase check after free writing now recognises phrases whose verb changes its stem (pūš miglu acīs), fronted or separated verbs (mache kein Hehl daraus), a small word changed or dropped (στον κόσμο μου), prefixed single words, Korean pattern endings and Cantonese verb–object idioms with an object inside (放佢飛機). A test checks that every authored writing task's model answer uses each phrase it asks for.
- **Letter modules for 26 scripts:** every non-Latin course now starts by teaching its alphabet or syllabary (letter cards in lessons, letter and tracing drills in practice). Abugida keyboards include vowel signs and virama, and the Arabic-script keyboard adds Persian, Urdu and Pashto letters. A test checks that every non-Latin course has a module.
- **Smarter distractors:** multiple-choice options now match the answer in kind, part of speech and length, so the right option can’t be spotted by its shape.
- **Progress migration:** languages first studied under an automatic pack id (for example `slk`, `jav`) move their cards, log and saved words to the new course id on load. Nothing is lost.
- **Speaking every day:** say-it-from-English, reply-out-loud role-plays, shadowing and timed talks (B1+) with fluency measures; “Can’t speak / listen now” pauses those items for an hour.
- **Daily streak:** streak card with week strip and milestones, automatic streak freezes, 5-minute rescue lesson, calendar reminder (.ics), sidebar badge and lesson-end celebration.
- Honest comparison with Duolingo Max, Rosetta Stone, Babbel, Busuu, Pimsleur, Memrise, LingQ and Anki, including the intelligence of answer checking and adaptivity: [`COMPARISON.md`](COMPARISON.md).

## Route to C2 (what it takes)

C2 requires several thousand hours and roughly 5,000+ word families, extensive authentic reading and listening, and production with feedback. To get there inside LanguageForge without inventing content, each language needs: (1) licensed sentence/audio corpora integrated (Tatoeba, Common Voice, Coptic Scriptorium, Wiktionary/Kaikki), (2) B2–C2 grammar and texts written or reviewed by specialists, (3) graded authentic material with rights cleared, and (4) the optional AI partner for open production practice. This is the work plan below, language by language.

## Next steps (prioritised)

1. **Content verification pass** with native/specialist reviewers; add a per-item "report an error" flow and a `verified` flag per entry.
2. **Integrate licensed corpora**: Tatoeba sentences (CC BY 2.0 FR) for es/fr/ar, Coptic Scriptorium (CC BY) for Sahidic/Bohairic, Kaikki/Wiktionary extracts (CC BY-SA) for inflections, Common Voice (CC0) audio clips with speaker region.
3. Extend structured courses to B1–B2 (Spanish, French, Egyptian Arabic) and expand MSA/Levantine to structured.
4. FSRS parameter optimisation per learner after ~500 reviews.
5. Optional cloud sync (e.g. user-owned storage) without accounts.
6. Stroke-order data (KanjiVG CC BY-SA) for kana/kanji; Hangul syllable composition keyboard.
7. Playwright end-to-end tests for touch interactions and offline mode on WebKit.
