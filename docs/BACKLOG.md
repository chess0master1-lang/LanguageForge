# Backlog

Prioritised work for the curriculum factory (docs/MISSION.md). Items are in execution order within each block; the top
block is always the one being worked. Checkpoints are recorded in docs/PROGRESS.md; things only the owner can do are in
docs/BLOCKERS.md. Nothing here lowers an audit standard or claims a learner reaches a level.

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
- [ ] Simulation over the whole catalogue (first units of every course, A1 exam) as a nightly regression.
- [ ] Explanations for Core words, Real sentences and Listening/Dictation units. Their first lesson already presents
  the material before practice (the "learn" lesson shows each word or sentence with its meaning, source and word
  structure), so they pass the instruction-first audit; a short orientation (what a frequency band is, how to read a
  corpus sentence, how dictation is scored) would still help and is cheap.

## 2. Genuinely advanced B1–C2 (next)

- [ ] Authored grammar topics with explanations for the ~150 courses whose B1–B2 depth audit fails: generate candidate
  topics from UD treebank statistics (clause types, subordinators, aspect/mood markers that appear only at B1+) and
  Wiktionary inflection tables; every topic marked "awaiting native-speaker review".
- [ ] Discourse-level reading and writing at B2–C1: longer FLORES/Wikipedia passages chained by topic; writing tasks that
  ask for summary, argument and register shift, scored with the shared rubrics.
- [ ] C2 pathways for all 25 majors (English done at C1–C2): academic/literary register, idiom and collocation sets
  from Wiktionary usage examples, long-form listening where native audio exists.
- [ ] Reserved assessment material: hold back a fixed share of every pack's B1–C1 sentences and Belebele passages from
  lessons so examinations draw only from material never shown (currently "unseen by this learner", which a learner who
  studies everything exhausts).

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

## 4. Multilingual instruction architecture (product scope, needs the owner's decision)

- The interface, glosses and explanations are English. A learner with no English cannot start.
- Design: an `instruction language` setting; UI strings extracted to a table and translated (start with Spanish, French,
  Arabic, Mandarin, Hindi, Russian, Portuguese); glosses from the course's dictionary pivoted through English to the
  instruction language where a verified translation exists, otherwise shown in English and flagged; explanations
  (WALS facts, pattern descriptions) templated so they can be translated once per instruction language; onboarding in
  the instruction language ("I speak Spanish and want to learn English").
- First concrete step once approved: Spanish-medium English A0–A2 using the English course vocabulary and the Spanish
  dictionary as the pivot.

## 5. Model-assisted authoring with validation (not started)

- Draft grammar explanations, dialogues and role-plays per competency from verified references (the WALS/Grambank
  profile, treebank sentences, dictionary entries) with a local or free model; keep only drafts whose every target-
  language sentence is attested in a licensed corpus or built from attested forms; mark all of it "awaiting native-speaker
  review"; never publish a draft that fails the attestation check. No paid API.

## 6. Continuous validation

- [x] Tests (111 → 112), sweep of every lesson of every course, registry audit, simulation.
- [ ] Duplicate and misclassification audit: same sentence in two units, word taught twice at different levels, passage
  level disagreeing with its sentence bands.
- [ ] Skill-specific rubrics attached to every writing/speaking task kind (shared rubrics exist; per-task-type criteria for
  summary, argument, narrative, formal letter do not).
- [ ] In-app manual walkthroughs of the 13 named courses with screenshots (started: Spanish, Swahili, Coptic lesson
  pages render; the remaining ten still to be opened in the browser).
