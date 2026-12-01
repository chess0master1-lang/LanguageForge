# Competency map: what teaches what (docs/MISSION.md §4–5)

Every course is assembled in this order by `js/data/packs.js` (`ensureCourse`). Generated material is built from verified
data by the scripts in `scripts/curriculum/`, `scripts/corpus/` and `scripts/vocab/`, and is labelled in the app; the
registry (`scripts/report/registry.mjs`) counts it apart from authored lessons and never lets it raise a status.

| Competency | Level | Authored (per language, awaiting native review) | Generated from verified data (all languages that have the data) | Still missing |
|---|---|---|---|---|
| Script and sounds | A0 | letter lessons for non-Latin scripts (`SCRIPTS`), pronunciation units | “How the language works” profile: consonant/vowel inventory, syllable structure, tone, stress (WALS); “Sounds” units: IPA of the most frequent words with read-the-IPA drills (Wiktionary); word recordings (Lingua Libre, Commons) | per-language pronunciation drills with native audio for most languages |
| How the grammar is organised | A0–A1 | — | profile unit: word order, adpositions, gender, case, plural, articles, tense, negation, questions (WALS + Grambank) | — |
| Core vocabulary | A1–C1 | course words with examples | Core words (frequency-ranked, glossed, with real sentences); Topic units (23 topics) | — |
| Grammar: forms | A1–B2 | grammar topics with drills | Forms units: Wiktionary inflection tables with drills | explanations of when to use each form |
| Grammar: patterns | A1–C1 | grammar topics | Pattern units: real sentences by negation, questions, past, conditionals, passive… (inductive) | explicit rules for most languages |
| Reading | A1–C1 | graded stories and texts | Real-sentence units (Tatoeba), Reading units (FLORES/NLLB-Seed), passages with comprehension checks; Comprehension units: Belebele passages with multiple-choice questions in the language (113 languages) | A1–A2 passages for languages without stories |
| Listening | A1–C1 | dialogues (device voice) | FLEURS clips, OpenSLR dictation, Tatoeba audio, word recordings | native sentence audio for ~45 courses (see BLOCKERS) |
| Speaking | A1–C1 | role-plays, say-it tasks | shared A1–C1 speaking path with rubrics; Everyday units: 18 situations of real spoken requests with English (MASSIVE, 50 languages) | role-plays at every level for pack-only languages |
| Writing | A1–C1 | writing tasks with models | shared A1–C1 writing path with rubrics; dictation | — |
| Assessment | per unit and per level | unit tests, level jump tests, placement | independent level examinations on unstudied sentences (reading, listening, writing, speaking, grammar) plus Belebele comprehension passages not yet opened, pass mark per section (`js/core/exam.js`) | external-exam-format mock papers for the major languages |

Prerequisite order inside a course: profile → A1 authored units (script first for non-Latin) → Topics A1 → Forms A1 →
Patterns A1 → Real sentences A1 → … per level; corpus units never precede the authored units of their level.
