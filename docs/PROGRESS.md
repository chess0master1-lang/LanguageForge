# LanguageForge — development progress

_Last updated: 2026-11-29 · version 0.1.0_

This document records what is built, what is verified, what is limited, and what comes next. It is deliberately candid: nothing listed as "done" is a placeholder.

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
| Courses | ✅ partial content | Structured: Spanish, French, Egyptian Arabic, Bohairic Coptic, Sahidic Coptic. Starter: MSA, Levantine, Italian, Portuguese. Experimental script modules: Classical Syriac, Ancient Greek, Biblical Hebrew, Russian, Japanese (hiragana), Korean (Hangul). |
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

**Automated: `node --test tests/` → 31 tests, 31 pass.** Coverage:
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
- Authored content currently reaches about A2–B1 for the structured modern courses. Plans beyond that say so explicitly.
- Glottolog codes are not filled in (they must be imported from Glottolog data, not typed).
- Open conversation, free-writing correction and AI tutoring require the optional, user-paid Anthropic API key.

## Deployment

See `README.md`. The app must be served over HTTPS (or `localhost`) for the service worker, microphone and speech features.

## Next steps (prioritised)

1. **Content verification pass** with native/specialist reviewers; add a per-item "report an error" flow and a `verified` flag per entry.
2. **Integrate licensed corpora**: Tatoeba sentences (CC BY 2.0 FR) for es/fr/ar, Coptic Scriptorium (CC BY) for Sahidic/Bohairic, Kaikki/Wiktionary extracts (CC BY-SA) for inflections, Common Voice (CC0) audio clips with speaker region.
3. Extend structured courses to B1–B2 (Spanish, French, Egyptian Arabic) and expand MSA/Levantine to structured.
4. FSRS parameter optimisation per learner after ~500 reviews.
5. Optional cloud sync (e.g. user-owned storage) without accounts.
6. Stroke-order data (KanjiVG CC BY-SA) for kana/kanji; Hangul syllable composition keyboard.
7. Playwright end-to-end tests for touch interactions and offline mode on WebKit.
