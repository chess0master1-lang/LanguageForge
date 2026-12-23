# LanguageForge — development progress

_Last updated: 2026-12-03_

This document records what is built, what is verified, what is limited, and what comes next. It is deliberately candid: nothing listed as "done" is a placeholder.

## 2026-12-23 — Conversations for Cantonese; texts for Thai and Gujarati (next release)

- 25 conversations with danger phrases for Cantonese (54 languages have conversations, 14 of the 67 do not: ne ta te kn ml ky uz oc my jv mn zu xh lg); dialogues, graded texts and writing models for Thai and Gujarati. Second editor for each; no native speaker has read any of it. Checked in the browser with simulated speech.
- Not installed: Nepali conversations (gate passes, no second editor yet) and Uzbek (draft, 94.9 % attested, 37 of 40 C1 questions, no danger phrases). Both agents were stopped by the weekly usage limit.
- scripts/speech/unread.py writes out the transcripts nobody has read; French (32) and Russian (37 of 39) are waiting for two readers.

## 2026-12-23 — Conversations for Thai and Gujarati; texts for Bengali, Irish and Hausa (0.10.1246)

- 25 conversations each with danger phrases for Thai and Gujarati (53 languages have conversations, 15 of the 67 do not: ne ta te kn ml ky uz oc yue my jv mn zu xh lg); dialogues, graded texts and writing models for Bengali, Irish and Hausa. Second editor for each; no native speaker has read any of it.
- Thai เจ็บอก (chest pain or heartache) calls for help only at a doctor’s or chemist’s (`med`). Checked in the browser with simulated speech, never with a real voice.
- 52 public-domain course tapes (FSI, US Department of State) chosen for French, German and Russian; the first three French ones hold whole everyday dialogues without English.

## 2026-12-23 — French listening reaches C1 (0.10.1245)

- Eight more French recordings after two readers (nine left out: mostly silence, broken transcripts, coarse words, an unfounded claim about autistic children, a doubtful speaker); 91 mishearings corrected. C1 has 64 of 45 minutes; A2 4 of 5 minutes is the only French listening gap left. Nobody has listened to the recordings.
- scripts/speech/apply_review.py applies a transcript review (left-out recordings are moved, not deleted). A fifth column “unread” in picks.tsv keeps a recording out of the app until its transcript has been read: one had slipped in.

## 2026-12-23 — Conversations for Bengali, Irish, Hausa; texts for Tagalog and Georgian (0.10.1245)

- 25 conversations each with danger phrases (51 courses now); dialogues, graded texts and writing models for tl and ka (ka exactly at the 97 % word gate). Corrected by a second editor; awaiting native-speaker review.
- Correction: the note below that the Devanagari full stop is ignored when answers are compared was wrong (it held only for danger phrases). Now true for the Indic, Burmese, Khmer, Ethiopic and Tibetan full stops, with a test.

## 2026-12-23 — Conversations for Tagalog; texts for Marathi and Azerbaijani (0.10.1245)

- Tagalog: 25 conversations with danger phrases (48 courses now). Marathi and Azerbaijani: dialogues, graded texts, writing models; both sit exactly at the 97 % word gate. All corrected by a second editor; awaiting native-speaker review.

## 2026-12-23 — Real Russian speech, with key words first (0.10.1244)

- 28 recordings from Wikimedia Commons (107 minutes: B1 7, B2 20, C1 80), transcribed on the processor, all transcripts read by two readers (116 mishearings corrected; 10 of 38 recordings dropped: politics, coarse language, broken transcripts, doubtful Russian). Nobody has listened to them. C1 listening now has its 45 minutes; A2 0/5, B1 7/20, B2 20/30 are still short.
- Up to 12 key words with meanings stand above a recording (scripts/speech/words.json). They count as known when its level is set, because the learner has just met them.
- Level of a recording: another form of a word the course has shown counts one level later (data/forms). Before, each new case ending counted as an unknown word. The 90 % line is unchanged. de, es, fr, pt rebuilt: 28 recordings one level lower. Italian waits: six new recordings there are unread.
- `NEED=1 build_picks.mjs` lists the fewest words that would open each recording.

## 2026-12-23 — Conversations for Urdu, Marathi, Georgian, Azerbaijani; Russian C1 stories (0.10.1243)

- 25 conversations each for ur, mr, ka, az (47 courses now), with danger phrases, tried in the app with simulated speech; Urdu dialogues, graded texts and writing models. Written, then corrected by a second editor; awaiting native-speaker review. Georgian is only just above the word gate (97.0 %) and some lines use full forms where speech is shorter.
- Russian: 9 public-domain stories (Pushkin, Turgenev, Saltykov-Shchedrin; 29,349 words, with recordings), 13 scanning misprints corrected (`fix` in literature.mjs). Russian reading now passes A1–C1; open: natural speech for listening A2–C1.
- Two stories were left out for antisemitic wording.
- A danger phrase that contains a denial (“the chest pain won’t stop”) is heard.

## 2026-12-23 — Hebrew and Welsh dialogues, graded texts and writing models (0.10.1243)

- Hebrew: 9 dialogues, 35 texts, 10 writing models; Welsh: 13, 29 and 10. Written, then corrected by a second editor (22 and 23 entries changed); awaiting native-speaker review.
- The Urdu and Devanagari full stops (۔ ।) no longer count as part of a word when answers are compared.

## 2026-12-23 — Every conversation hears a danger sign (0.10.1242)

- Chest pain, no breath, heavy bleeding or fainting, said at any step, now comes before the story: the partner calls for help, or the story’s own emergency path opens. Denials (“no chest pain”) do not trigger it; each part of a sentence is read by itself, since “No, me duele el pecho” is not a denial. In stories at a doctor’s or chemist’s “my heart hurts” counts too (14 languages). Phrases for all 43 conversation courses: `danger` in data/talk/<id>.json, made and checked with scripts/curriculum/danger.mjs, read by a second reader, awaiting native-speaker review.
- Works where the browser transcribes speech; elsewhere the learner chooses the reply from a list as before. Tried in the app with simulated speech input, not with a real microphone.
- Known limits: only listed wordings are heard; harmless exaggeration can trigger it.
- Armenian full stop, question, stress and exclamation marks no longer count as part of a word when answers are compared.

## 2026-12-23 — Conversations for Hebrew and Welsh; texts for Belarusian, Armenian, Luxembourgish and Russian (0.10.1241)

- Model dialogues, graded texts and writing models (data/skills/be, hy). A second editor changed 48 and 25 entries; Belarusian clock times then brought to the form the course teaches (а шостай гадзіне). Awaiting native-speaker review.
- Hebrew and Welsh: 25 branching conversations each, A1–C1 (43 courses now have them); the editors changed 55 and 104 lines. Luxembourgish: dialogues, texts and writing models (36 changes). Awaiting native-speaker review.
- Found while testing: the matcher adds up keyword lengths, so “since yesterday, and it is hard to breathe” was answered as “since yesterday” in the Hebrew clinic. Fixed there. Most older medical conversations have no answer at all to a danger sign: a safeguard for all languages is next.
- Russian: six B1 texts, 1,616 words (written, then edited: 25 changes); reading now passes at A1, A2 and B1. `skills.mjs add` appends a later block without moving finished lessons.
- Wikimedia counts all requests from one address together: the Wikisource and Commons searches now run one language at a time, and long Cyrillic title lists are split (HTTP 414).

## 2026-12-22 — The word check reads Swahili verbs

- scripts/curriculum/affix.mjs takes a Swahili verb apart (closed rows of prefixes, a listed stem, regular endings; 3,173 stems in lexicon/sw.txt from Wiktionary, CC BY-SA 4.0, and the course’s own lists). Real forms seen once and hidden from it: 66% accepted (many of the rest are foreign names); the same forms with one letter changed: 7%. It judges single words, not agreement between them. The installed Swahili texts: 97.0% → 100% known; conversations 99.9%.

## 2026-12-22 — Conversations for Belarusian, Armenian and Luxembourgish; texts for Persian, Swahili and Afrikaans (0.10.1240)

- 25 branching conversations and 89 to 95 phrases each, A1–C1 (data/talk/be, hy, lb): 41 courses now have them. A second editor changed 63, 47 and 47 entries. Sentences such as "my chest hurts" and "I cannot breathe", typed at the start of the medical conversations, were run through the app’s matcher: each leads to emergency help or to a question about it. Awaiting native-speaker review.

- Model dialogues, graded texts and writing models A1–C1 for fa, sw, af (data/skills), corrected by a second editor (38, 104, 24 entries). All three now meet the writing gate at all five levels; at A1 speaking they lack only questions asked by a native voice. Awaiting native-speaker review.
- Swahili passes the word check with nothing to spare (97.0 %): correct verb forms such as aliyejibu are missing from the sources, so authors choose plainer wording than they would like.

## 2026-12-22 — Second review, the remaining topic words, texts for Lithuanian, Indonesian and Vietnamese (0.10.1239)

- A second independent review of 0.10.1238 found 13 faults that were reproduced, several caused by the first fixes; all are fixed with tests: Urdu sentence marks, Dutch 's and Afrikaans 'n taken for missing capitals, sentences ending in a short word or a number, missing accents passed over (aqui, tambien, tambem), a false statement about words that do exist, Enter leaving a text unrated, introductions still teaching removed topic words, removed words shifting others into finished lessons, old mistakes that could never be cleared, Serbian names left in Latin letters.
- Topic words that no other entry of the course explains (2,138) were judged one by one by agents, not by native speakers: 1,559 kept, 405 replaced, 174 taken out. With 0.10.1238 every topic word is now either in agreement with the course's own meaning or judged (`fix_topics.mjs --check`).
- Writing check measured again: mean 0.25 false alarms per 1,000 correct words, 83 % of single slips questioned, 188 of 325 real typing errors corrected.
- Model dialogues, graded texts and writing models A1–C1 for lt, id, vi (data/skills), each corrected by a second editor (84, 70, 44 entries). Awaiting native-speaker review.

## 2026-12-22 — Review fixes, wrong topic meanings, conversations for Persian, Swahili and Afrikaans (0.10.1238)

- An independent review of 0.10.1236 and 0.10.1237 found 20 faults that a second reader reproduced; all are fixed with tests. The gravest: a written answer in an examination could be rated twice, which could turn a fail into a pass. Each question now counts once, with its first rating.
- Writing check: letter openings, lists, direct speech, dots and addresses are no longer called sentences without a capital; Greek, Burmese, Tibetan and Ethiopic sentence marks count; Greek double accents and capitals are left alone; German nouns are suggested with their capital, Serbian words in the alphabet used. Words in no list are named instead of passing as right. Measured again (`spelling.mjs`): no language over 1.0 false alarm per 1,000 correct words, 72–89 % of single slips questioned.
- Cyrillic: another letter is a wrong answer (ć for č), dj counts for đ, foreign names and abbreviations stay in Latin letters, study time is counted once a round.
- Monthly assessment: met material is left out before the sample is drawn, so a skill no longer runs out of questions while new sentences remain; examination sentences count as met.
- Topic units (numbers, family, body …) taught wrong meanings, because a dictionary's first translation had been taken: Spanish ir as "head", German man as "one". Of 26,100 topic words 1,301 contradicted the course's own meaning. Each was judged by an agent that knows the language, not by a native speaker: 720 replaced, 215 taken out, 366 right as they were (data/topic-decisions.json; `fix_topics.mjs --check`). Words whose meaning the course does not give elsewhere were not examined.
- Conversations for fa, sw, af: 25 each, A1–C1; 38 courses now have them. Awaiting native-speaker review.

## 2026-12-22 — Conversations for Lithuanian, Indonesian and Vietnamese (0.10.1237)

- 25 branching conversations, 90 or more phrases and the missing open questions each, A1–C1 (data/talk/lt, id, vi): 35 courses now have them. Written by one agent, read line by line by a second that changed 78, 60 and 59 entries; gate PASS (97.8 %, 99.8 %, 100 % of words attested). Awaiting native-speaker review.
- Speaking gate still not met at A1 in the three: model conversations (3–4 of 8) and questions asked by a native voice (0 of 10).
- The monthly assessment leaves out sentences and texts already met (it said so before without doing it).

## 2026-12-22 — Serbian: reading Cyrillic (0.10.1237)

- `#/cyrillic/sr`: 30 letters in five steps, words made only of letters already met, then whole sentences; the texts in Immersion switch between Latin and Cyrillic letters (js/core/cyrillic.js).
- The conversion was measured on the course's original Cyrillic passages and texts: 2 of 16,798 different words came out otherwise, both Roman numerals. The step words are chosen by letters and level only.

## 2026-12-22 — Free writing is checked without AI (0.10.1236)

- After a free text: words and sentences against the task's range, sentences without a capital, words written twice, and words that look misspelled with the word probably meant; "Improve my text" opens the same text again and the next check says what changed (js/core/writing.js).
- A word is questioned only when no source knows it and a common course word is one letter or its marks away. Known words: data/words (32 languages, 9 MB, Bloom filters built from Wiktionary forms and FrequencyWords by scripts/vocab/build_words.mjs).
- Measured with `scripts/report/spelling.mjs` on the reading passages, with those passages and their sentences taken out of the lists: mean 0.26 false alarms per 1,000 correct words; 83 % of single slips questioned, 79 % with the right word; of 325 typing errors real people made, 189 corrected as an editor did. Languages over 1.0 per 1,000 (18 of 50 with a list) get no spelling check, and the app says so.
- Not checked: grammar, word choice, style. The self-rating stays.

## 2026-12-22 — Own texts: books, base words, word sets; Serbian and Uzbek in one script (0.10.1235)

- My texts opens EPUB books on the device (js/core/epub.js; copy-protected ones are refused, not opened), and "New words on this page" makes a review set with the sentence each word stood in.
- An inflected word is explained through its base word (data/forms, 209 languages, from the Wiktionary tables already on disk, at most 4 MB a language). Words of real passages explained for certain: 62 % before, 71 % now, mean of 67 courses (Belebele passages); weakest xh 29, ml 32, kn 34, zu 35 (no usable tables). Forms with several possible base words are shown as possibilities and never enter a set by themselves. Grammar labels are not shown: the Turkish table is shifted by one person, Arabic carries internal tags.
- Serbian passages (488) and texts (293 paragraphs), and 145 Uzbek sentences, were in Cyrillic although both courses teach Latin letters; rewritten by the official letter rules (scripts/curriculum/latin_script.mjs, `--check`). Cyrillic texts a learner adds are looked up too.
- A lost connection is no longer remembered as "no dictionary".
- Reviewed by two independent reviewers; all 13 findings reproduced and fixed with tests.

## 2026-12-22 — Examination sentences are really unseen; recordings for a second paper (0.10.1234)

- Measured: part of the examination reserve also stood in lessons as a duplicate in a second pack, a word's example, a pattern sentence or inside a reading passage (Spanish: about 850 of 3,019). exam.js `metTexts` now leaves out every sentence the learner has met in another place, and scripts/curriculum/build_holdback.mjs takes the twins of protected sentences out of the lessons (data/holdback, 67 courses; usually a few dozen items each, none in seven large courses).
- More recordings held back (packs.js pass 3): FLEURS ten each for B2 and C1, dictation twelve (B1 eleven or ten) where that is at most 40 % of the band. Nothing held back before returned to a lesson; unit numbers unchanged. Small pools are halved over two papers and are not used up as reading text.
- Levels where listening can be shown: 78 of 335 before, 268 now by count; 188 for a learner who has done every lesson, counted strictly (graded texts, daily lessons and copies of a sentence included).
- An independent review found more ways a sentence could be known already; all fixed with tests (tests/holdback.test.mjs): sentences answered in daily lessons, graded texts, wrong options in lessons and papers, the Vault's word examples, copies under a second id, passages already read (wrong lesson id, an old fault), grammar gaps in sentences read minutes before. Learners who began before this release keep what they had met on record.
- Learners keep their place: a sentence or passage held back later no longer moves the others into another lesson; review cards whose sentence left the course no longer fill the daily review.
- fix_english.py also corrects copies in patterns, everyday units and word examples (8 found).
- Shadowing sentences (data/prosody) chosen again so that none is an examination clip (`SHADOWING=1`, build_prosody.mjs).
- Sentence checks by the local model read for est, slv, vie, npi, epo, cat: 200 each; 20 English sides corrected, awaiting native-speaker review.

## 2026-12-22 — A level shown, apart from the level estimated (0.10.1233)

- js/core/proof.js: reading, listening, writing and speaking each hold a level only after two passes at least seven days apart on at least twelve fresh questions, with no fail since. Listening counts only from recordings kept for examinations; speaking only from an oral examination held by a person. The whole language gets the lowest of the four, or nothing.
- **Fault fixed:** since the release of 11:03 the same day (aba8ce4b) every paper taken in the app was scored 0, because the screen handed copies of the questions to the runner and scoring compared them by identity. Questions are matched by number now, the tests use copies as the screen does, and the zero papers count for nothing. Found by the independent review.
- A section with listening or speaking left out is neither passed nor failed; “Can’t listen now” is offered on every listening question and covers recorded passages too; the questions of a paper left half-way no longer count as unseen. Where a course has too few recordings to confirm a level (76 of the 145 level papers measured in 29 courses), the app says so and does not suggest another paper.
- Examination papers now remember what they asked: a retake takes other questions first, and repeated ones do not count as proof.
- Recommendations and the tutor suggest the confirming paper, or a paper for the level the exercises suggest.
- Quick start: optional "What for?" (no extra tap needed). Analytics no longer wider than a phone; buttons that are off now say so to screen readers.
- Six English sides corrected (scripts/tatoeba/fix_english.py, fixes/english.json; run again after a pack is rebuilt).

## 2026-12-22 — Sound pairs and conversations in the units, goals that count, a tutor that remembers, letters by hand (0.10.1232)

- **Fixed, in the app since 30 November:** every lesson of the Letters kind stopped after its last question ("Continue" did nothing, the lesson was never recorded). Found in the browser, not by the tests; `wordsMet` in lessons.js is now tested.
- Sound pairs: 3,554 pairs of words that differ in one sound, 139 languages, from Wiktionary transcriptions (scripts/curriculum/build_pairs.py, CC BY-SA). An independent review of the first version found wrong accents, mixed readings and vulgar words; the rules now demand the accent the course teaches, one reading, and agreement with the romanization. Model-free, not checked by native speakers.
- Conversations are steps of a unit. Sound and conversation steps are extra: a unit already finished stays finished.
- Goals bring forward words, texts, role plays and sound work; at least one new item is always the current unit's, and texts above the level come last.
- Tutor chat, corrections and the last ten AI conversations stay on the device, each with a delete button. AI conversations saved after every reply.
- Checked in the browser at phone size; AI parts with a stand-in reply, not a real model. Not tried: a real microphone, an iPhone.

## 2026-12-22 — Your own texts; words in questions open on tap

- `#/own/<course>`: paste or open text, .srt or .vtt, optionally with sound; subtitles play line by line; share of learned words per page. Kept in IndexedDB on the device, not in the backup.
- Words the course lacks are looked up backwards in the bundled dictionary (exact spelling). In a question a tapped word counts as a hint; tests have none.
- First real job of the local models: qwen3.5:9b on German beginner sentences. Of 16 flags in 130 sentences one was a real flaw. See docs/LOCAL_WORKFORCE.md before using flags.

## 2026-12-22 — Local workforce, five strengths per word, one next step, memory checks

- The owner authorised the local models for development. AI Command Center stays the orchestrator (coding tasks: its own queue); scripts/local/workforce.py adds only bulk language data on top of its scheduler: resumable queue, strict answer check, quarantine, pause/resume/stop, no start while another program uses the graphics card or another model is loaded. How to use it and measured results: docs/LOCAL_WORKFORCE.md.
- Words: reading, recall, spelling, listening and saying are kept apart on the card (`f`), the weakest is practised most, and the word page shows them. The review schedule itself is unchanged.
- Today shows one next step with its reason. Memory check: 10 to 15 words not seen for 7, 30 or 90 days, no help; results in Analytics.
- "On my computer" tried with a real model (qwen3.5:9b): the first try spent its budget on hidden reasoning (31 s, answer cut off); now asks for a direct answer (3.7 s).

## 2026-12-22 — Explain, words you can tap, say it from memory, a model on your own computer

- Explain (after right and wrong answers, not in examinations): the learner's answer, other accepted answers, each word with its meaning, the rule, further examples with the missed word, and a similar exercise outside the score. From course data only (js/core/feedback.js `explainParts`); tests/explain.test.mjs tries six languages.
- Words in the feedback open their entry when tapped. New-words lessons end with a say-it-from-memory stack; a miss returns at the end.
- AI source "On my computer" (Ollama, LM Studio or similar). Tested against a stand-in server only: the graphics card was busy, so no real model has answered yet. The AI tutor is now told the actual recent mistakes, weak skills and goals.
- The slowest test runs in six parts at once (tests/languages-*.test.mjs), same coverage.

## 2026-12-22 — starts in seconds, stricter marking, three taps to the first lesson

- Start: the first page loaded all 187 courses (1,043 files, 32 MB) and stayed blank when one file failed. It now loads summaries and then only the learner's own course (js/data/courses/registry.js, parts.js; 38 files, 0.76 MB measured). tests/registry.test.mjs proves every course is identical either way. A failed start shows a message with "Try again".
- Offline: the service worker keeps the shell plus the languages opened; the old version kept every course. Tested with the server stopped: next lesson opened.
- Marking: a wrong word in a sentence passed as a "small slip" ("Yo tengo hambre" for "No tengo hambre"). Sentences are now judged word by word; languages without spaces sign by sign (tests/strict.test.mjs). The old test "precaches every app file" was changed because course files are now cached on use; it still checks every file is one or the other.
- Lessons: "hear it, choose the meaning"; a beginner produces only taught words; Japanese, Lao, Khmer and Burmese get word order and gap exercises; tests, placement and examinations give no help and no second tries; reserved exam sentences no longer appear in practice, Immersion, the vault or the tutor.
- First visit: language, start, lesson (three taps). A whole Spanish lesson was completed in the browser and 23 pages opened without an error.
- Audit of 89 features, each checked twice, with research: docs/COMPARISON.md (matrix), docs/RESEARCH_FINDINGS.md, docs/DEPENDENCIES.md. Conversations for Icelandic and Galician and Macedonian texts are published with this release.
- Not tested: real microphone, iPhone, a device with a Spanish voice (the test browser's voice support was not checked).

## 2026-12-08 — slurs behind neutral English removed; Macedonian conversations; French C1 listening complete

- The abuse filter read only the English side. A search of the original text in about 45 languages with a list of well-known slurs found 12 sentences and 5 accepted answers (hu fr mk ar tl uk); removed. About 20 word entries whose meaning is a slur or sexual insult went too, and about 20 glosses or examples were corrected (several were simply wrong: Serbian picu is pizza, Urdu کلو is kilo). The list covers only the best-known words.
- Conversations for Macedonian (30 languages now). Await native-speaker review.
- French: ten more repaired dialogues and two interviews; C1 speech 56 of 45 minutes, A2 4 of 5. Misheard words are corrected in scripts/speech/heard.json.

## 2026-12-08 — Italian literature and listening, five more conversation blocks, sentence corrections

- Conversations for Bulgarian, Slovenian, Serbian, Danish, Norwegian and Catalan (29 languages now); four-skills texts for Hungarian, Croatian, Bulgarian, Slovenian, Serbian, Danish, Norwegian and Catalan. Await native-speaker review.
- Italian: seven stories by Pirandello and Verga with LibriVox narration (184 minutes), and real speech with transcripts. More real speech for French, Spanish, German and Portuguese.
- 881 corrections to sentences (typing errors, Latin letters inside Cyrillic and Greek words, doubled quotation marks) and seven broken ones removed. The corrections were judged by a model, not by native speakers. Corrected sentences keep their old difficulty rank (pin_ease.mjs), so none moves between lessons and examinations.
- No AI partner was tested: the graphics card was in use.

## 2026-12-08 — four more conversation blocks; French and Portuguese reading complete

- Conversations for Finnish, Slovak, Hungarian and Croatian (23 languages now); four-skills texts for Czech, Romanian, Finnish and Slovak. Await native-speaker review.
- Six stories close the last reading gaps of French and Portuguese. French lacks 2 minutes of A2 speech, 11 of C1 speech and a partner.
- 0.10.1224 never went live: both GitHub Pages deployments hit their ten-minute limit. The branch build deploys 1.49 GB uncompressed; owner action: Settings → Pages → Source: GitHub Actions.

## 2026-12-08 — French listening, Portuguese literature, four more conversation blocks

- French: about 2 h 20 min of real speech with transcripts (Commons interviews and talks; 28 everyday dialogues from the public-domain FSI tapes, cut to the conversation and titled by hand in scripts/speech/tapes.json). Still short: 2 minutes at A2, 11 at C1, about 400 words of B1–B2 reading.
- Portuguese: nine whole stories by Machado de Assis and Artur de Azevedo with LibriVox narration (Wikisource text; spelling slips corrected, two missing street names marked […]). Questions await native-speaker review.
- Conversations for Greek, Ukrainian, Czech and Romanian; four-skills texts for Greek and Ukrainian. Await native-speaker review.
- The check on authored text also knows film-subtitle word counts (FrequencyWords, CC BY-SA 4.0, build data only): Slovak forms recognised 16% → 71%, Hungarian 47% → 83%; one-letter errors let through 1–4% (Hebrew 8%).
- No language passes speaking yet: no conversation partner has passed inside the app.

## 2026-12-08 — what the conversation-partner test really measured

- Withdrawn: the Spanish speaking and writing pass of this morning. It counted on-device models that the app did not offer, measured in another runner (llama.cpp). In the browser, Qwen3.5-9B answered with invented words and loops; so did every model under WebLLM 0.2.89, which was live for about half an hour (0.10.1222) before 0.2.79 was restored. The gate now counts only models that the app offers, measured through the app in Chrome (scripts/report/browser_model.mjs). Passing all requirements of speaking: 0 languages; Spanish, French and German meet them except for the partner.
- Form drills in about 200 languages (js/core/forms.js): the headword is never the answer (13,306 were), dictionary stress marks are not demanded (Italian, Lithuanian, Slovene, Croatian, Serbian, Cyrillic), wrong or colloquial table cells are out (있는다, мавши as "past", schwomm). Cyrillic answers without stress marks count as correct everywhere.
- Conversations for Korean, Dutch, Standard Arabic, Turkish and Polish; four-skills blocks for Korean, Dutch, Standard Arabic and Turkish. Authored text is checked against Wiktionary inflections too (wiktforms.mjs; 1-2% of altered forms slip through).

## 2026-12-07 — speaking-first re-evaluation

- The 67 languages with a filled A0–C1 matrix were measured again by what a learner needs to speak, understand, read and write (docs/READINESS.md): **none passes**. They are no longer called comprehensive; nothing was removed.
- Worst findings: guided conversation at every level in 4 languages and the same next line whatever was said; the exam's speaking section is translation aloud; under 100 words of connected A1 text; no natural conversation to listen to.
- Built: branching conversations (fr, es, ja: 25 each), conversation phrases as units, oral examination with a human examiner, 109 languages with videos of people talking freely, a measured test for free conversation models.

## 2026-12-07 — every language taught its own alphabet

- Ukrainian, Belarusian, Bulgarian, Macedonian, Kazakh, Kyrgyz, Mongolian, Tajik, Tatar and Bashkir were taught the Russian alphabet, and Persian, Urdu, Punjabi (Shahmukhi), Pashto, Sindhi, Sorani, Uyghur and Yiddish the Arabic or Hebrew one. Each now has its own (`js/data/alphabets.js`, `scriptOf`); model-assisted, awaiting native-speaker review.
- Added: vowel signs for the Indic scripts, Thai, Lao, Khmer, Burmese; hamza forms and short vowels (Arabic); final letters and vowel points (Hebrew); katakana and sound marks (Japanese); compound letters and blocks (Korean); letter pairs (Greek).
- Letter answers typed without special characters count (ka for kā); a multiple-choice letter question no longer has two right options. Test: tests/alphabets.test.mjs.

## 2026-12-07 — Luganda word list

- 522 frequent words of the sentences added (model-assisted, awaiting native-speaker review), 1,621 second spellings and entries without a meaning merged or dropped (`extend_words.py --keep`): 3,898 words.

## 2026-12-07 — Occitan, Serbian and Indonesian: recordings, depth blocks, culture units and writing models

- Occitan: 89 clips (ReVoc Corpus, Lo Congrès, CC BY 4.0), 21 recorded passages; the culture set, which was all about Spain, replaced with France and the Aran Valley; unit 30 moved from Gascon to the course's Languedocien forms.
- Serbian: 92 clips (AI-SPEAK, CC BY 4.0), 30 recorded passages; sentences, words, topics and drills are now all in Latin script (`scripts/tatoeba/latinise_sr.py`), the longer texts stay in Cyrillic; 690 words added from Wiktionary.
- Croatian, Serbian and Bosnian: about 400 dialect, archaic or other-standard words removed from each list (`clean_sh.py`); stress drills now come from the pitch-accent marks of standard words.
- Indonesian: beginner clips from the ID2 Indonesian Dataset (CC BY 4.0), speakers from several regions.
- Core-word meanings reviewed for oc sr id (model-assisted, awaiting native-speaker review).

## 2026-12-07 — Shona word list rebuilt

- 4,549 scanned-dictionary entries that occur in no sentence dropped, 1,510 frequent words added from the translated sentences (model-assisted, awaiting native-speaker review), 211 meanings corrected: 1,955 words (A1–B1). B2 and C1 vocabulary stay open.

## 2026-12-07 — Croatian complete on the structural audit and deep

- Croatian: short everyday sentences recorded in the Croatian parliament (ParlaSpeech-HR, CLARIN.SI, CC BY-SA 4.0; pause on both sides, names left out), depth block, culture and register units, full-length writing models, 4 more C1 clips, core-word meanings reviewed.

## 2026-12-07 — Welsh complete on the structural audit; core-word meanings reviewed

- Core-word meanings read row by row (most frequent 1,200 or so per language, model-assisted, awaiting native-speaker review) for ha xh sw tl ga te ta kn uz lt sl ml gu ne ur fa af bg ro sk cy: wrong homographs no longer lead (Tagalog nakita “handsaw”, Irish don “misfortune”). `scripts/vocab/review_brief.py`, `authored/<id>.override.tsv`.
- Hausa: 3,253 obscure words from an old scanned dictionary dropped, 1,313 frequent words of the sentences added, hooked letters (ɓ ɗ ƙ) corrected; answers typed without hooks count as an accent slip.
- 446 sexually explicit sentences removed from 75 packs; 484 beginner words taught with a killing or an insult got another example (`new_example.py --grim`).
- Welsh: 75 clips of natural conversation (Lleisiau ARFOR, CC0), 25 recorded passages with questions, 4 more C1 clips, depth block, culture units and writing models. Uzbek: depth block, culture units, writing models.

## 2026-12-07 — Uzbek complete on the structural audit; Lithuanian deep

- Uzbek: 68 beginner recordings from the Uzbek Speech Corpus's phrasebook (clips checked for cut-off ends), 4 more C1 clips. Lithuanian: depth block, culture units, full-length writing models.

## 2026-12-07 — other languages' words taken out of the core data

- The Wiktionary extractors read the first lang_code in a line, which can belong to a descendant or translation: French “agir” was a Haitian Creole
  core word, Japanese 日曜 meant “bright, well lit”, Māori drilled English verbs. Fixed in extract_language.py and extract_forms.py.
  scripts/vocab/fix_leaks.py removed 11,317 words and corrected 476 meanings in 237 languages (words met in sentences reviewed one by one:
  scripts/vocab/authored/leaks.tsv, awaiting native-speaker review), then their dictionary rows and topic words.
- Forms units rebuilt: 201 languages (248 before; 48 had only other languages' tables, English is new); common words the bug had hidden are back (dar, boire, hän).
- Mandarin pack, core words, dictionary, topics and two course blocks are in simplified characters (scripts/tatoeba/simplify_cmn.py); the Sounds
  units pair each IPA with the word's own pinyin (scripts/vocab/ipa_zh.py; 有 had been given as yòu).
- Closing depth blocks and culture units for Slovenian and Irish.
- The German core words had 21 nouns in 5,000 (the builder took capitalised words for names); fix_nouns.py added them with articles (about 1,700) and gave
  some 8,700 Luxembourgish, Low German, Alemannic, Bavarian, Pennsylvania German, Hunsrik and Saterland nouns their capital.
- Recorded listening passages for Irish (25; questions translated with model assistance, awaiting native-speaker review).

## 2026-12-07 (later) — Bulgarian, Romanian, Slovak and Lithuanian listening

- Beginner recordings for bg ro sk (OHF-Voice, CC0) and lt (LIEPA, CC BY 4.0): 69–71 clips each, chosen by reading; 51 languages complete on the structural audit.
- Closing depth blocks, culture units and full-length writing models for bg ro sk; four more C1 recordings for bg ro sk lt. Model-assisted, awaiting native-speaker review.

## 2026-12-06 (evening) — storybooks, recorded passages, Phase II depth

- Storybook packs (Pratham Books, African Storybook; CC BY or public domain, never NC) for ta ml kn fa ur ko tl: each sentence pair was read
  and banded or rejected (about half rejected) with model assistance; fa ur ko tl also have the narrators’ recordings, cut at clear pauses.
- Recorded listening passages for da is (Belebele), yue (FLEURS text, Belebele’s Traditional Chinese questions), gl lb (questions translated
  for the course, awaiting native-speaker review; items without one clear answer left out). Extra clips chosen by hand: lb A1, is B2.
- Depth blocks sv nb da uk vi; culture units sv nb da uk; everyday meanings nb lb ko. All model-assisted, awaiting native-speaker review.
- data/progress.json: machine-readable state, coverage and depth counted apart.

## 2026-12-06 — abusive lines removed; passages graded; Chinese comprehension

- Core-word meanings: the lists took Wiktionary's first sense, so Mandarin taught 喝 as "to shout" and 太 as "soybean", Cantonese
  日 with an obscene sense, Italian alla as "-style". zh and yue rebuilt from CC-CEDICT (CC BY-SA 4.0, `fix_han_glosses.py`) plus
  authored overrides; the 700 most frequent words reviewed for it es fr ja (`scripts/vocab/authored`, `apply_overrides.py`,
  model-assisted, awaiting native-speaker review). Other languages follow.
- Cantonese: Sounds unit (IPA and Jyutping, `ipa_yue.py`), two A2 culture units. Danish: C1 register unit.
- Recordings under open licences found for sv nb da (NST, CC0), uk (Lada, Apache-2.0), vi (FOSD, CC BY 4.0), is (SLR116), lb (LOD
  female voice, CC0): `build_nst.py`, `build_more.py`; packs not shipped until read through.
- 1,010 Tatoeba rows with slurs, strong obscenity or (A1–B1) sexual violence removed from 120 packs, 299 word and topic
  examples emptied (scripts/tatoeba/clean_abusive.py, tests/abusive.test.mjs). It reads the English side, so a slur hidden by
  a mild translation can remain.
- Belebele passages of 14 languages had fallen back to B2 (sentence splitting on Western marks only); they now carry the
  median level of the same passage in the graded languages (scripts/corpus/grade_belebele.py), an estimate. Chinese gained
  488 passages. build_passages.py matches sentences by letters only, so Thai, Burmese and Chinese passages can be recorded.

## 2026-12-06 — Mandarin readings repaired

- Wiktionary's "Chinese" tables mix Southern Min, Cantonese and Dungan into Mandarin: topic lessons taught 一 as "chi̍t" and
  the dictionary gave bread as "мәмә". scripts/vocab/fix_zh_readings.py checks every reading against Unihan (about 200 words
  corrected or dropped); "zh-min-nan" is no longer shown as a Southern Min reading. tests/zh-readings.test.mjs.
- Croatian and Bosnian topic and dictionary words in Cyrillic converted to Latin (and known ekavian forms dropped), Serbian
  topics put into Cyrillic, Gurmukhi rows removed from Western Punjabi (scripts/vocab/fix_scripts.py).
- The placement bank samples grammar and error-correction items per level (Spanish had outgrown the 2,000-item cap).

## 2026-12-06 — closing depth blocks; Arabic and Chinese listening; honest clip grading

- arb es fr it pt gl de lb nl af sv nb da is ro ca ru uk be pl cs sk sl bg mk sr hr el hy fa ur bn gu mr ne ta te kn ml he ha tr az ky uz fi hu ka cy ga oc lt zh yue my ja ko vi th id jv tl mn sw zu xh lg now meet every quantity in docs/DEPTH.md at A1–C1 (none did before). Quantity only: the content is
  authored, corpus-attested and awaiting native-speaker review.
- Arabic pack from SLR46 (107 hand-selected clips, A1–B1) and Chinese B1 pack from AISHELL-3 (39 clips), both Apache-2.0:
  arb and zh are structurally complete.
- Clip grading: beginner-length clips are no longer estimated B1 or higher; English prompts and bylines dropped. Nepali had
  counted as complete on SLR54 fragments; it now uses SLR43, limited to clips that end in a finite verb: only 3 at A1, so Nepali leaves the complete list (23 complete).

## 2026-12-06 — listening comprehension from recorded passages; culture top-ups

- Belebele passages whose every FLORES sentence is recorded in FLEURS become recorded listening passages
  (scripts/listening/build_passages.py; train+dev+test streamed, only used clips kept). Spanish: 436 of 488 passages are
  fully recorded; 30 taken (B1 6, B2 12, C1 12; 4 MB). They leave the reading pool (taken from the end of each level so
  reading units keep their numbers), form "Listening <level>" units with a listening-strategy lesson, and supply a
  held-back B1–C1 exam section; the transcript appears only after answering. Verified in the browser pane (desktop and
  375 px). tests/passages.test.mjs.
- Depth standard gains "≥3 recorded listening passages per B1–C1 level" (scripts/report/depth.mjs).
- Recorded listening passages built for 52 languages (199 MB; gl zh be cy ga oc yue lb have no FLEURS config or Belebele
  match). Culture top-ups ja ru tr (5 units each). af/xh A1 clips: SLR32 exhausted, wait on Common Voice. Depth: levels
  meeting every quantity 32/110 (was 29).
- OpenSLR: Armenian (SLR160, CC BY 4.0) and Korean (Zeroth) packs; per-archive band calibration fixed Bengali A1.
  Chinese THCHS-30 gives 28 distinct sentences (6 B1): not shipped. Complete languages 22 (hy, ne added).
- Nepali depth block ext-adv-ne-4 (10 sections, 63 new C1 words): C1 vocabulary closed.
- Culture top-ups, one new unit per level with ≥3 situation tasks, gate PASS: es fr cs fi ca.

## 2026-12-05 — depth audit, dictation bands, OpenSLR recovery

- Owner directive (4 Dec, second message): verify that "complete" languages are comprehensive; sentence length alone must
  not set CEFR difficulty; recover interrupted builds; keep parallel work going. All three acted on below.
- `scripts/report/depth.mjs` → docs/DEPTH.md, data/depth.json: per level × skill quantities against the internal depth
  standard (≥6 units, ≥8 grammar topics/24 drills, ≥3 dialogues, texts 2/3/8/8/8, ≥2 writing models, taught words
  150/150/120/120/120, ≥20 recordings, culture ≥2 shown tasks, register ≥2, exam sections). Result for the complete
  languages: 0 of 95 levels meet every quantity; systematic shortfalls are writing models (1 per level everywhere), culture
  tasks (1 shown per unit), B2–C1 grammar topics (4–7) and taught words (30–90), A1–A2 reading texts (1). A quantity
  standard, not a CEFR claim.
- Factory targets raised to the depth standard: brief.mjs DEPTH 6 units / 8 grammar topics at every level, ≥2 writing
  models, texts 2/3/8/8/8, 12–16 words per unit from B1; culture_brief/culture_attest ≥3 situation tasks per unit (two
  shown, one held). Depth briefs for the 18 complete languages + km jv in the session scratchpad; authoring agents run
  one course each (es it ru ja km jv fr de pt first).
- Dictation bands: `scripts/listening/bands.py` estimates a clip's band as the higher of a length estimate and a word-
  frequency estimate from the course's core-word list (85th-percentile band of listed words; lists used only where they
  cover ≥50% of a corpus's tokens), both builders use it, `reband.py` re-estimated the built packs, pack notes say
  "estimates … not a CEFR measurement". Consequence: gl/af/ne A1 clips fell under 24, so their A1 listening assessment
  failed; gl rebuilt to 40 A1 clips, af (11) and ne (2) corpora have too few short frequent-word sentences and wait for Common Voice.
- OpenSLR builder: bounded retries (4) alternating openslr.trmal.net and www.openslr.org (the mirror resets long range
  streams); km jv xh my recovered (150/150/137/135 clips). Complete count stays 19: my joined, af left (honest consequence of the better estimate).

## 2026-12-04 — first complete languages under the strict matrix

- Owner directive (4 Dec): completion count is the metric; persisted in docs/MISSION.md and CLAUDE.md/AGENTS.md.
- Complete A0–C1 matrices 9 → 15: it pt (A1 reading text + writing models, C2 register), nl (B2–C2 register), pl (C1–C2
  register), mr ja (C1 pronunciation from FLEURS shadowing sentences + WALS facts). el C1 register; culture units sk A1,
  hr A2, mt C1, uz A1/C1, tl A2/C1, th A2/C1 (Wikivoyage, quote-anchored).
- Common Voice ingestion ready (scripts/listening/build_commonvoice.py → cv_<id> dictation packs, CC0, bands estimated by
  length, reserved exam sixth; `commonvoice` source recognised by packs.js, registry, brief, make_index); th/my/lo
  prosody levels via English-translation sentence kinds.
- build_prosody.mjs: FLEURS clips (not the reserved exam sixth) feed B1–C1 shadowing; pronunciation B1/C1 130/97 → 151/121.

## 2026-12-03 (night) — register consolidation across the queue

- Register queue (114 languages) finished: consolidation units (C1, some C2) applying taught address and politeness contrasts to new
  attested sentences, each with a held-back switching task. Register A2–C1 now 155/150/138/107 (C1 was 42).
- Deferred with reasons where the corpus offers no register evidence: news titles that only identify people (fj sm wo),
  duty grammar (rw), evidentials (gn), number (gd), no attested sentences (nan nah), long news sentences only (om st tn).

## 2026-12-03 (evening) — cell blocks for the major languages; honest register deferrals

- Cell blocks installed for 60+ courses (incl. es fr de zh tr nl pl el arz arb fi hu he cs ro vi id ur bn hi uk fa sw).
  Register A2–C1 139/124/112/42 → 149/141/130/42; writing C1 → 153.
- brief.mjs: register counts as taught only where the level has a held-back register task (registry's test), so
  "Academic writing" titles no longer hide a missing register unit. Agents now stop rather than present number,
  person, gender, impersonal wording or unmarked variants as register; such levels are deferred with the reason in
  data/register-deferred.json (C1 register is mostly unattested in the corpora: that cell stays open).
- packs.js vocabUnits: a core-words tail under 10 words joins the previous unit.

## 2026-12-03 (later) — register assessment from depth blocks

- Register units in depth blocks now carry situation tasks (`situations`: prompt, 2–4 criteria, attested model and
  evidence sharing a word); the last is held back for the level exam (js/data/courses/_adv.js, js/core/exam.js). The gate
  and brief require them; `scripts/curriculum/situations.mjs` backfilled 94 languages' installed register units
  (units marking only number, or teaching grammar under a register-like title, skipped).
- Register A2–C1: 94/59/47/38 → 139/124/112/42. Cell blocks added: km mg si tt my yo tg ht ig ceb so xh zu ps am jv ml
  kn gu te kk uz sl sq ka gl is be af. Register deferred (only number or distribution evidence): xh zu B2, ps B1–B2, is B2.
- tests/scripts.test.mjs: every script must pass `node --check` (registry.mjs had shipped with a syntax error).

## 2026-12-03 — culture, register and pronunciation cells

- Culture units (Wikivoyage, quote-anchored) for ~170 languages; register B1–C1 pass: matrix register A2–C1 94/59/47/38
  (was 74/16/5/0). Culture gate: register units must quote address/politeness; swapped sign-table rows read correctly;
  --merge for added units. Misattributed sets removed (Bashkir taught Russian customs).
- Cell-gap blocks (writing with model answers, register) for ~60 more courses; register deferred where the corpus
  shows no contrast (data/register-deferred.json); transliterations taken from Wiktionary where data/dict has them.
- IPA extractor fixed (entry lang_code; 8,000 words + taught words; ISO 639-3→Wiktionary codes): C1 pronunciation
  57 → 98 languages; stale stress drills built from leaked homographs removed.
- Still blocked: A1–B1 recorded listening (Common Voice needs the owner's account); thin corpora listed in BACKLOG.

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
- **Material at every level to C1 for almost every language that can support it (evening; thin above A2, see COMPARISON “What the C1 check means”):** B1–C1 speaking role-plays (a faulty purchase, a plan that depends on conditions, an argued opinion at a public meeting) for all 37 newer written courses that stopped at A2; new written A1–C1 courses with role-plays at every level for Norwegian Nynorsk, Bosnian, Interlingua, Ido, Interlingue, Toki Pona, Scots, Asturian, Venetian, Sicilian, Sardinian, Waray, Xitsonga, Sindhi, Bambara, Western Panjabi (Shahmukhi), Faroese, Crimean Tatar, Sanskrit, Friulian and Western Armenian; Ancient Greek extended from A2 to C1 (ten grammar units, Attic dialogues and role-plays), and Moroccan Darija, Iraqi and Tunisian Arabic from B1 to C1. With the FLORES-200 reading packs added the same evening, entries passing the C1 material check rose from 101 to 158 catalogue entries (155 distinct courses), and 169 courses now had written units to C1 (175 after the Arabic dialects below). Still course-only for lack of open C1 reading: Sa'idi, Levantine, Iraqi and Tunisian Arabic (and the dialects below), Koine Greek (its reading is in the Ancient Greek entry), Nigerian Pidgin, Jamaican, Mauritian, Antillean, Krio, Hmong, Hiligaynon, Tetum, Hawaiian, Tongan and Nahuatl. All new content is pending native-speaker review.
- **Everyday topics and 38 new written courses (afternoon):** topic units filled the gaps a scan found across about 120 written courses: health, weather, clothes, home, travel and directions, free time, feelings, work, shopping and family, then school, nature, colours, describing people, phone and internet, celebrations, numbers and age, and days of the week, each with words, a grammar note, two original examples and self-grading drills (Tunisian, Moroccan, Gulf and Iraqi Arabic, Cantonese, Sinhala, Odia, Assamese, Bhojpuri, Turkmen, Uyghur, Quechua, Welsh, Irish, Swahili, Catalan, Zulu, Haitian Creole and many more). New written A1–C1 courses (core grammar units, dialogues, graded texts and topic units): Scottish Gaelic, Hawaiian, Guarani, Māori, Breton, Kinyarwanda, Kirundi, Wolof, Lingala, Twi, Setswana, Sesotho, Sepedi, siSwati, Samoan, Tongan, Fijian, Hmong, Tetum, Ilocano, Hiligaynon, Nigerian Pidgin, Papiamento, Jamaican Patois, Mauritian Creole, Antillean Creole, Krio, Cape Verdean Creole, Luganda, Oromo, Tigrinya (Ethiopic script with romanization), Maithili (Devanagari with romanization), Occitan, Minangkabau, Kabyle, Nahuatl and Taiwanese Hokkien (Ministry of Education characters with Tâi-lô), with catalogue entries for those that had none; Navajo got an A1–A2 phrase course only, because its verb system cannot be written reliably without a native speaker. Duolingo languages that were thinnest here grew: Hawaiian 6 → 44 units, Navajo 7 → 16, Zulu 19 → 52, Haitian Creole 23 → 56, Guarani 39 → 67, Scottish Gaelic 39 → 79; Esperanto (21 → 51 written units), Yiddish (22 → 43), Welsh, Irish and Swahili (30 → 46 each) and Catalan (31 → 45) gained getting-around, body, eating-out, emergency, places and sport units, plus B1 units on travelling abroad, news, the environment, politics, computers and the arts, and B2 units on debate, science, history and the economy (Esperanto also got C1 units on philosophy, law, medicine and linguistics). The newest written courses each gained body, places, eating-out, emergency and sport units where they could be written reliably. Totals at the final recount: 320 courses, 42,779 units (3,618 of them written, in 157 courses), 535,803 lessons. All of it is authored for LanguageForge and pending native-speaker review; the newest courses are thinner than the older written ones and were not yet counted as passing the C1 material check.
- **Writing and speaking path for every course (late evening):** `js/data/skill-path.js` holds 60 writing and 50 speaking tasks (12 and 10 per level, A1–C1) with plans, functions and CEFR-based checklists; `freeWriteExercise` and `talkExercise` use them whenever a course has no authored task at that level, unit writing/speaking lessons and daily lessons of 15+ minutes include one, `recordAnswer` stores done tasks in `courses[id].production`, practice has a `talk` type, the Path page shows per-level progress, and AI feedback (optional key) now checks the checklist, estimates the CEFR level shown and names next steps. NLLB-Seed packs (`scripts/flores/build_seed.py`, `data/packs/seed_*.json`, 29 languages, about 6,000 sentences each, CC BY-SA 4.0) added about 247 reading units per language. Totals: 357 courses, 61,618 units, 779,450 lessons.
- **Arabic dialects to C1 (evening):** at the owner’s request the remaining Arabic varieties were written up to C1 instead of using FLORES dialect text: Najdi, Hijazi and Sudanese (A2 → C1, `ext-ars-c1.js`, `ext-acw-c1.js`, `ext-apd-c1.js`), Gulf (B1 → C1, `ext-afb-c1.js`), and new A1–C1 courses for South Levantine (Palestinian/Jordanian, `ajp.js`) and Libyan (`ayl.js`). Each has must/can, the progressive, conditionals, relative clauses, arguing and register units, role-plays at B1–C1 and a C1 opinion text. These are the least certain written courses in the app and need native review; they have written units at every level to C1 but do not pass the C1 material check, because there is no large Wikipedia or open C1 sentence set for them. Taʿizzi-Adeni (Yemeni) was not written: I could not do it reliably.
- **FLORES-200 reading packs (evening):** with the owner’s go-ahead, the FLORES-200 dataset (Meta AI, CC BY-SA 4.0, 25.6 MB) was downloaded and `scripts/flores/build_flores.py` built 142 packs (`data/packs/flo_*.json`, about 2,000 English-aligned sentences each, every sentence with its source line). 106 courses under 300 units gain about 80 reading units each (Zulu 52 → 132, Haitian Creole 56 → 136, Guarani 67 → 147, Scottish Gaelic 79 → 159); 36 catalogue languages with nothing to study (Sindhi, Aymara, Ewe, Bambara, Xitsonga, Tamazight and others) get a reading-only course. Bands are B1–C1 estimates ranked within each language. Left out: FLORES Arabic dialects and Cantonese (lean on the standard written language), and languages where FLORES uses another script or variety than the course (Kashmiri, Santali, Quechua). Not in FLORES: Hawaiian, Navajo, Tongan, Tetum, Hiligaynon, Hmong, Nigerian Pidgin, Jamaican, Mauritian and Antillean Creoles, Krio, Nahuatl. Totals: 356 courses, 54,191 units, 684,408 lessons.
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
- **C1 readiness per language** (library and language cards) checks four things: written units, graded B2–C1 sentences, Wikipedia size (from wikistats) and native audio. It then reported 98 courses passing the check (101 catalog entries, because Classical and Quranic Arabic use the Modern Standard Arabic course and Ecclesiastical Latin uses the Latin course), 10 course-only routes (Sa'idi Arabic, Levantine Arabic, Bhojpuri, Maltese, Turkmen, Uyghur, Lao, Tok Pisin, Xhosa and Chichewa) and 3 self-study routes. The rest are honestly marked as not yet reaching C1 from open material.
- **Advanced Lab for every Wikipedia language.** "Find one at my level" scores substantial articles by coverage of known and frequent words. Saved words keep their sentence and come back in lessons as gap-fills.
- **155 languages pass the C1 material check (written units, role-plays at every level and C1 reading all exist), as of the evening of 30 November; this is not enough material to reach C1 (median 21 written units, 2 at B2–C1):** Modern Standard Arabic, Egyptian Arabic, Moroccan Darija, Ancient Greek (Attic), Latin, Sanskrit, Spanish, French, Haitian Creole, Papiamento, Cape Verdean Creole, Italian, Portuguese, Galician, German, Luxembourgish, Dutch, West Frisian, Low German, Afrikaans, Swedish, Norwegian (Bokmål), Danish, Icelandic, Yiddish, Romanian, Catalan, Russian, Ukrainian, Belarusian, Polish, Czech, Slovak, Slovenian, Bulgarian, Macedonian, Serbian, Croatian, Greek (Modern), Armenian, Persian (Farsi), Tajik, Central Kurdish (Sorani), Northern Kurdish (Kurmanji), Pashto, Hindi, Urdu, Bengali, Punjabi, Gujarati, Odia, Assamese, Bhojpuri, Maithili, Marathi, Nepali, Sinhala, Tamil, Telugu, Kannada, Malayalam, Hebrew (Modern), Amharic, Oromo, Tigrinya, Maltese, Somali, Hausa, Kabyle, Turkish, Azerbaijani, Kazakh, Kyrgyz, Tatar, Bashkir, Turkmen, Uyghur, Uzbek, Finnish, Estonian, Hungarian, Georgian, Basque, Welsh, Irish, Scottish Gaelic, Breton, Occitan, Lithuanian, Latvian, Albanian, Mandarin Chinese, Cantonese, Hokkien (Southern Min), Burmese, Japanese, Korean, Vietnamese, Khmer, Thai, Lao, Indonesian, Javanese, Sundanese, Malay, Minangkabau, Tagalog, Cebuano, Ilocano, Tok Pisin, Māori, Samoan, Fijian, Malagasy, Mongolian, Swahili, Yoruba, Igbo, Zulu, Xhosa, Shona, Chichewa, Wolof, Lingala, Twi (Akan), Setswana, Sesotho, Sepedi (Northern Sotho), siSwati, Kinyarwanda, Kirundi, Luganda, Quechua (Southern), Guarani (Paraguayan), Esperanto, Bambara, Friulian, Sicilian, Sindhi, Sardinian, Xitsonga, Toki Pona, Interlingua (IALA), Norwegian Nynorsk, Ido, Interlingue, Waray (Philippines), Bosnian, Faroese, Asturian, Scots, Venetian, Crimean Tatar, Western Armenian, Western Panjabi.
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

## B2–C1 depth pass (2026-11-30 → 12-01)

Every one of the 175 courses that passes the C1 material check now has at least four written B2–C1 units
(was: median 2). The new units come from `js/data/courses/ext-depth-*.js`, built with the shared
`_depth.js` builder: connectors (concession, purpose, contrast), structuring an argument, hedging and
hearsay (including evidentials such as Quechua -si/-chá, Turkish -miş, Basque omen, Tagalog daw), polite
disagreement, often reported speech, and a C1 opinion text. All examples are original and marked as
awaiting native-speaker review.

Measured after the pass (175 courses): written B2–C1 units min 4 / median 6 / max 14; taught words
min 60 / median 141 / max 563; Tatoeba sentences median 789 (30 courses ≥ 10,000; 92 courses < 1,000);
FLORES/NLLB-Seed reading sentences median 2,007.

What this does **not** do: C1 needs several thousand word families plus extensive listening. Taught vocabulary
(median 141 words) is still far short of that, and 92 courses have under 1,000 corpus sentences. The app
therefore still cannot be said to take a learner from zero to C1 on its own; the next priority is
vocabulary breadth (frequency-ranked words drawn from the openly licensed corpora already in the app, with
real example sentences) and listening material for the thin courses.

## Core vocabulary for all 175 courses (2026-12-01)

Every course now loads a **Core words** section after its authored units (`data/vocab/<id>.json`, built by
`scripts/vocab/build_vocab.py`; loaded and turned into units by `js/data/packs.js`). Words are ranked by frequency in
the course’s own real sentences (Tatoeba, FLORES-200, NLLB-Seed, scripture packs). Meanings come from English
Wiktionary (entries plus translation tables, streamed from the kaikki.org wiktextract dump, CC BY-SA 4.0 / GFDL).
For languages Wiktionary covers thinly, meanings come from PanLex (CC0 snapshot, Hugging Face mirror
`cointegrated/panlex-meanings`; PanLex’s own licence page also mentions CC BY-NC-SA, so commercial use should be
checked with PanLex). Each word has a real example sentence when the corpus or Wiktionary provides one, a lemma
link for inflected forms, and a romanisation where the translation tables give one. Words the authored course
already teaches are skipped. Courses short of corpus words are topped up to 5,000 with their own dictionary
headwords, most basic meanings first (`freq = 0` in the data). Close relatives fill gaps only with labelled glosses
(e.g. “(Hindi)” for Bhojpuri, “(MSA)” for Arabic dialects). Nothing is guessed: a word with no dictionary entry is
left out.

Measured (after the quality filters of the same day, and with the Autshumato word lists from SADiLaR, CC BY 2.5 ZA, for Xitsonga, Sepedi, Setswana, siSwati, Sesotho, Xhosa and Zulu): 700,430 glossed words across the 175 courses; median 5,000 per course; 116 courses ≥ 4,000, 142 ≥ 2,500. Five courses with a close relative (Minangkabau→Indonesian, Antillean and Mauritian Creole→French, Cape Verdean→Portuguese, Waray→Tagalog) may borrow a labelled meaning from it, but only for words of four or more letters with no entry of their own, because short function words are false friends (Antillean *an* "I" vs French *an* "year"). Toki Pona’s 115 core words come from the sona Linku dataset (CC BY-SA 4.0), because Wiktionary’s extract has no Toki Pona entries. Each vocabulary file now names its own sources and licences (Wiktionary, PanLex, Autshumato, Linku), and the app shows that credit on every word. “Misspelling of …” senses are dropped. Nigerian Pidgin gained a spoken-corpus reading pack: 7,878 real sentences from UD_Naija-NSC with the treebank’s English translations (CC BY-SA 4.0), banded A1–C1. Its core words grew from 211 to 424, using a 262-word list authored for LanguageForge that is awaiting native-speaker review and is used only where no open dictionary has the word.
Still thin (< 1,000): Sudanese, Najdi, Libyan, Iraqi and Tunisian Arabic, Gulf Arabic, Krio, Nigerian Pidgin,
Minangkabau, Antillean Creole and Hmong; Toki Pona needs none (its ~130-word lexicon is taught in full).

Known limits: glosses are dictionary senses, not context-checked, so the first sense shown is sometimes a
secondary one; frequency bands are automatic estimates; names in non-Latin scripts can slip through.
Also fixed: the pack builders split Indic words at vowel signs (`[\w]` excludes combining marks); the word lists
of the 39 affected Indic-script packs were recounted (`scripts/vocab/fix_pack_words.py`).

## Native listening for 97 courses (2026-12-01)

`scripts/listening/build_fleurs.py` streams the FLEURS test split (Google, CC BY 4.0; native speakers reading
FLORES sentences) from the Hugging Face mirror and keeps 60 recordings per language. Each recording is a distinct
sentence with an English FLEURS transcript, converted to 16 kHz mono MP3 at 20 kbit/s. Clips live in
`data/audio/fleurs/<course>/`, packs in `data/packs/lis_<course>.json`, indexed through `listen-index.json` into
`FLORES_PACKS` with `src: 'fleurs'`. They attach as “Listening” units to 97 courses, and `audioUrlOf` plays bundled
`data/` paths and credits FLEURS. Total size is about 145 MB.

The core-vocabulary builder also gained quality filters: letter-name, initialism and usage-note glosses are demoted
or dropped; Wiktionary link markup is cleaned; names are judged by mid-sentence capitalisation; and dictionary
top-up words must use only letters found in the language’s own texts, which removes phonetic transcriptions and
rare-script glosses. Some typos from older dictionaries in PanLex (seen in Shona) remain.

## Closing reading and listening gaps (2026-12-01, later)

**Southern Quechua and Cantonese now have real B1–C1 text.** `flo_quy` (Ayacucho, the Southern Quechua of the `qu`
course) and `flo_yue` add about 2,000 professionally translated FLORES-200 sentences each. Quechua had 535 real
sentences before, and Cantonese had 649 at B2–C1.

**Arabic varieties: shipped on the owner's approval (1 December).** On 30 November the owner had chosen authored
dialect courses over FLORES dialect text. After seeing these measurements, the owner approved shipping FLORES packs
for MSA, Egyptian, Iraqi, Tunisian, South and North Levantine and Moroccan, plus NLLB-Seed Egyptian. Each course gains
80 B1–C1 reading units, and core words rose (Iraqi 308 → 1,352, Tunisian 759 → 2,068); courses under 1,000 core words
fell from 11 to 9. Najdi stays without FLORES text. The measurements:
- FLORES Najdi: 67% of lines are identical to the MSA line, so it is unusable as Najdi.
- NLLB-Seed Moroccan: 1% of sentences contain Darija markers (ديال, دابا, بزاف, غادي…) and 39% contain MSA markers,
  so it is MSA.
- The other dialect sets differ from MSA in 31% (Iraqi) to 63% (Moroccan) of words per sentence. FLORES Moroccan
  has 60% Darija markers and 2% MSA markers; Egyptian (FLORES and Seed) has about 50% Egyptian markers. They are
  formal written news and encyclopaedia text; each pack's note says so.

**Dictation (native read speech, transcript only).** `scripts/listening/build_openslr.py` takes 60 clips each from
Google’s crowdsourced OpenSLR corpora (CC BY-SA 4.0): Sesotho and Setswana (SLR32), Sinhala (SLR30), Sundanese (SLR44)
and Basque (SLR76). Clips are spread across speakers. The SLR32 corpora mix in English prompts, so a sentence is kept
only if more of its words are found in the language’s FLORES text than in English. These sources have no English
translations, so nothing is invented: the rows carry `en: []`. The exercise engine treats them as “Type what you
hear” only, keeps them out of translation, speaking-prompt and placement pools, and gives their units only
learn / listen / audio / review / test lessons (`js/core/exercises.js`, `lessons.js`, `session.js`, `diagnostic.js`).

**Native word recordings.** `scripts/listening/build_lingualibre.py` matches Lingua Libre recordings on Wikimedia Commons
(per-file CC0 / CC BY / CC BY-SA, checked on Commons) to core words. It downloads Commons’ transcoded MP3s one at a time
and backs off on HTTP 429, as Wikimedia asks. Core words with a recording play it in “What does this mean?”,
“Type the meaning” and “Type what you hear”, but never in “Write in …”, where it would give the answer away.

**Nigerian Pidgin** gained the UD_Naija-NSC spoken corpus (see the vocabulary section). **Breton** gained 841 treebank sentences with English (UD_Breton-KEB, CC BY-SA 4.0; `build_ud.py` now also reads the `text[eng]` field), lifting it to about 400 B2–C1 sentences. Western Armenian and Scottish Gaelic treebanks were checked too but ship no English, so they were not used. **MorisienMT** (Mauritian Creole–English, labelled MIT) was checked and **rejected**: it contains Bible passages and extracts from *Animal Farm* that the label cannot license, and some pairs are misaligned.

**Chinese, Cantonese, Japanese and Korean core words corrected.** The first Mandarin extract had lost the main senses of
common words. 有 was “alternative form of 又”, and Simplified forms such as 对 and 什么 had no entry, so meanings came
from English-side translation tables (很 “be”, 什么 “pardon”). Mandarin was re-extracted from kaikki’s Chinese file:
- senses tagged as other varieties, Classical or obsolete are skipped;
- Simplified soft-redirect pages take their Traditional entry;
- pinyin comes with every entry, so 4,965 of the 5,000 Mandarin core words now show it.

Translation tables are no longer used for Chinese, Cantonese or Japanese. Short authored override lists (awaiting
native-speaker review, `scripts/vocab/authored/<id>.override.tsv`) fix the grammar words whose dictionary entries lead
with a rare reading: Japanese particles, Chinese 他/和/就/都/會, Cantonese 咗/係/喺/冇, and Korean particles and
contractions such as 나는 and 거야. Japanese verb-ending fragments from segmentation (れ, る, った) are marked and left out.

**Dictionary re-extracted for 160 languages.** The first English-Wiktionary extract had lost entries. Where a page has
two etymologies with the same part of speech, one was dropped: Arabic حرب “war”, Hebrew טוב “good”, Russian деньги
“money” (shown as “genitive singular”), French poulet “chicken” (shown as slang “copper”). That affected 12% of Hebrew's
top 2,000 words. Every course language was re-extracted in one pass over kaikki's raw dump with every etymology kept
(senses tagged obsolete or archaic skipped). Each new file was accepted only if its headwords covered at least half of
the old file's. 160 languages passed and were merged in front of the old rows. Twelve kept their old file, either
because the dump files them under another code (Hokkien, Western Armenian, Western Panjabi…) or because they fell just
under the bar (Afrikaans 50%, Javanese 48%). Chinese and Arabic had been re-extracted from their own kaikki files
earlier. Total core words: 699,054 (median 5,000).

**Top-word audit across all 175 courses.** Each course's most frequent core words were read, plus random samples at
A1–A2 in a dozen large languages. The general fixes in `build_vocab.py`:
- A token that appears almost only in sentences whose English names a Tatoeba character (Tom, Mary, Sami, Layla, Fadil…)
  is treated as that name.
- Latin tokens are skipped in non-Latin courses, with the script taken from the course's taught words.
- Kana-syllable, “(Greek letter)” and bare hanja/kanji-spelling senses are dropped.
- “denotes …” / “expresses …” senses rank after plain meanings.
- Short forms of “to be” / “to have” lead (French *est* “is”, not “east”).
- “X form of Y” pointers resolve to Y's meaning, even when Y is written with tone marks or vowel signs (bare pointers
  314 → 182).

About 35 courses also have a short authored override file (`scripts/vocab/authored/<id>.override.tsv`, awaiting
native-speaker review) for very common words whose dictionary entry leads with a wrong or rare sense: Persian است “is”
(not “bone”), Serbo-Croatian/Czech *je* “is”, Indonesian *bisa* “can” (not “venom”), Kyrgyz *болот* “will be”, Estonian
*või* “or” and others. After every rebuild, a sweep builds the first core-words, listening, dictation and reading lessons
of all 175 courses (758 lessons, 13,945 exercises) and checks that each has a prompt and non-empty answers.

**Exercises on core words.**
- Multiple-choice options show each gloss's first sense, with the full gloss after answering. Options must differ in
  meaning, so Turkish *mu* and *mı* can't both appear as "Used to form interrogatives".
- "Type the meaning" accepts the senses a learner would type: *est* accepts "to be", "be" or "east", where before only
  the whole dictionary line counted.
- Words glossed only "a form of — être: to be" are never asked as "write it in French", because several forms would fit.
- Swahili concords show their stem's meaning: *ya* = "n class inflected form of -a — -a: of".

**Homographs in Arabic, Persian and Urdu.** Senses rank first when they start with an English word that the word is listed
as translating in Wiktionary's translation tables, with the same part of speech. Examples: MSA وقت “time” (not “to time”),
حركة “movement”, خط “line”. Hebrew was tried and left out, because some common words got worse (חג, הן).

**More dictation (next step).** `scripts/listening/build_thuyg.py` builds a Uyghur dictation pack from THUYG-20 (Apache 2.0),
with the corpus's own letter table converting to Arabic script. Its archive puts 2 GB of audio before the transcripts, and
the stream didn't finish in today's session, so the pack is **not shipped yet**. Run the script to add it. A Faroese corpus (SLR125, CC BY 4.0, 28 GB of long recordings with TextGrid transcripts) is a candidate
for later.

**A dictionary for every course.** The Vocabulary Vault has a **Dictionary** button.
- **English → language:** for all 175 courses, 6,000 English entries each with up to 3 words. Built from Wiktionary
  translation tables plus the course's own core-word meanings. Words the course teaches come first, then words whose
  main meaning it is (Hindi water → पानी; French water → eau, not pleurer).
- **Language → English:** searches all the course's words, accent-insensitive, and looks anything else up live on
  Wiktionary.

The files total 68 MB and load only when searched.

**Native-speaker videos for every course.** The Immersion page lists YouTube searches written in the language itself,
using the course dictionary's words for news, story, cartoon, song, interview and cooking (Swahili habari, hadithi,
katuni…), plus lessons in English. Courses without those words in the dictionary fall back to English searches. Videos
are not downloaded or embedded (YouTube's terms forbid downloading), and only the search words leave the device. This
gives every course, including the 45 without bundled native audio, a route to unlimited native listening at every
level. It is not graded or checked like the bundled packs.

## Curriculum factory in production: 23 of 25 major languages pass the depth audit (2 December)

The factory ran all day with Codex (until its usage limit) and Claude subagents in parallel, each authoring from a brief
of attested material and looping write → gate → fix until `attest.mjs` passed. Installed B1–C2 (and missing A1–A2)
blocks, every target-language string attested in the course's licensed corpora, model-assisted and awaiting native
review:

- Major languages: Spanish, French, German, Italian, Portuguese, Japanese, Korean, Mandarin, Russian, Ukrainian, Polish,
  Dutch, Swedish, Norwegian, Danish, Greek, Hebrew, Hindi, Turkish (+A1), Persian, Arabic, Vietnamese, Thai, Indonesian
  (+A1–A2).
- Others: Swahili, Catalan, Galician, Romanian, Afrikaans, Icelandic, Luxembourgish, Yiddish, Latin, Haitian Creole,
  Papiamento, Tunisian, Moroccan, Iraqi and South Levantine Arabic, Urdu, Bengali, Marathi, Tamil, Czech, Slovak,
  Hungarian, Finnish, Bulgarian, Croatian.
- Lingua Franca Nova went from a sentence pack to a written A1–C1 course (foundation mode: 12 units; depth: 14 units).

Measured result (registry): technically validated courses 1 → 38 in two days (9 this morning); 23 of the 25 major
languages now pass the depth audit A1–C1 with C2 units; 333 model-assisted units in 48 courses; partially functional
175 → 139. Still short among the majors: Arabic (one A1 unit, in progress) and English (A0–B2 needs instruction in the
learner's own language, backlog §4). Whole-catalogue journey simulation: 359 courses walked, 0 empty lessons, 0 errors,
0 failed papers; 142 courses lack enough unseen sentences for a paper at some level.

What this does not show: that the explanations are correct (native review), that learners learn (trials), or that the
corpora themselves are error-free — agents found and avoided several corpus errors, now a backlog item.

## Curriculum factory and reserved examinations (2 December, evening)

Owner's permanent authorization recorded in docs/MISSION.md: the metric is complete curricula, not infrastructure.

**Curriculum factory (model-assisted authoring with validation).** `scripts/curriculum/brief.mjs` measures a course's
B1–C2 gaps against the depth audit and writes an authoring brief: topics already taught, a competency menu, the
language's WALS features, attested sentences from the course's licensed corpora (by level and by construction) and
core words. An authoring agent — Codex CLI (`codex exec`, sandboxed to the brief's directory) or a Claude subagent —
writes `sections.json` (data only; no model-written code is ever imported). `scripts/curriculum/attest.mjs` is the
gate: structure and quantities against the plan, every token of every target-language string attested in the course's
corpora (sentence packs, core words, dictionary, topic/paradigm/pattern/everyday data, FLORES and Belebele text, the
existing course), drills that grade against themselves, taught words dropped, writing targets used in the model answer;
on PASS and `--install` it writes `js/data/courses/ext-adv-<id>.js` through `_adv.js` and registers it.
`scripts/curriculum/factory.mjs` drives batches with parallel workers and one retry that feeds the gate's errors back.
Units carry `authoring: 'model-assisted'`; like all authored content they await native-speaker review. The gate proves
every word and sentence is attested in licensed material; it cannot prove a grammar explanation is right, which is why
the review flag stays.

First blocks installed: Swahili (4 units, B1 obligation; C1 certainty, cohesion, narrative), French (6 units, B1 real
conditions → C2 journalistic and specialist registers), German (6 units, B2 concession and deduction → C2 rhetoric),
each 100% attested at the first or second gate run. Codex batches over the 20 majors and 118 further courses, and Claude
subagents over Spanish, Hindi, Levantine, Darija, Iraqi, Tunisian, Ancient Greek and Latin, are running; results are
recorded as they install.

**Reserved examination material.** A tenth of every sentence band (a fifth of small bands; a systematic sample across
difficulty) and every sixth Belebele passage are held back from all lessons (`u: -1, reserved: true`). Examinations
draw from the reserve first, so a learner who has studied everything still sits an unseen paper; a paper with 12–19
items is labelled a short paper. The registry reports reserved sentences per level and flags levels with fewer than 12.
Classical Syriac A1 stays flagged: the Peshitta has 11 A1-band verses, so A1 examination material needs more licensed
beginner text or a factory reserve mode (docs/BACKLOG.md).

**Whole-journey simulation.** `scripts/report/simulate.mjs` now walks every authored unit and the first generated units
of each level, sits each level's paper after finishing the level, and reports skills practised per level, rising item
length, teach-first units and reserved material (docs/SIMULATION.md; `all` writes docs/SIMULATION-ALL.md). Software
only; not evidence of learning.

## Teach before test: explanation lessons and teaching order (2 December)

Every generated unit now opens with an explanation lesson before any practice (docs/MISSION.md, curriculum factory):
Patterns and Everyday units explain the construction or situation, quote the language's documented features from WALS
for that construction (negation, questions, tense, possession, adpositions, imperatives…), show worked examples and
give two guided drills; Topics units present the word set with the language's noun or verb facts (gender, plural,
articles, person marking) and examples from real sentences; Comprehension units open with a reading strategy and two
guided questions on the first passage; Forms, Sounds and Profile units were already explanation-first. The entries live
in `course.grammar` flagged `intro` and are counted apart from authored grammar topics everywhere (registry, depth audit,
Grammar Academy, which lists them collapsed as “Unit explanations”, 230 for Spanish).

Within each level the generated pathway now follows a teaching order — language profile → topic words → everyday
situations → patterns → forms → sounds → core words → real sentences → reading → comprehension → listening — instead
of the order the data happened to be attached in.

Audit: the registry measures instruction-before-assessment (share of units whose first lesson teaches; a depth gap
“assess before teaching” when any unit of a level starts with a test), explained generated units, and where each
generated pathway starts. Result: 359/359 courses at 100%, 33,401/33,401 generated units explained, 230 pathways begin
with the profile. Statuses unchanged (175 partially functional, 2 generated pathway, 1 technically validated): an
explanation makes a unit teachable, not a language complete.

Validation: tests 112/112 (new: explanation-first and teaching-order test over es/sw/zh/kri); sweep of 359 courses,
3,580 first lessons, 54,724 exercises, 0 problems; `scripts/report/simulate.mjs` walks the first authored and generated
units of the 13 named courses as a software learner and sits the A1/A2 examinations (docs/SIMULATION.md) — this proves
the pathway runs end to end, not that anyone learns (Classical Syriac has too few A1 sentences left unseen after the walk for an A1 paper, which is the reserved-assessment-material item on the backlog). Checked in the app: Spanish “Words: Numbers 1–20” and “Reading
strategy” lessons render and their drills run. docs/BACKLOG.md holds the prioritised list that follows.

## Everyday spoken requests: MASSIVE (2 December)

MASSIVE (Amazon, CC BY 4.0) has 16,500 everyday utterances — alarms, weather, transport, ordering food, calendar,
small talk — localised by native speakers in 51 locales, with the same ids across languages, so each has its English.
Kept where annotators rated the grammar ≥ 3 of 4: 900 “Everyday” units, 27,000 utterances, for 50 courses (A1–A2),
each unit one situation with the usual sentence exercises. This is the closest open resource to spoken functional language
for beginners; it is not a dialogue, and the registry counts it with the generated units.

## Reading comprehension in the language: Belebele (2 December)

Belebele (Meta AI, CC BY-SA 4.0) gives FLORES passages with four-option questions written in the language itself —
no translation, the way a real reading examination works. Built for 113 catalogue languages: 54,650 passage groups,
100,512 questions, as “Comprehension” units (B1–C1, three passages per unit, each passage a lesson) and as the
“comprehension” section of the level examinations, drawn from passages the learner has not opened.

## The pipeline over every catalogue language (2 December)

One more Wiktionary pass (`scripts/vocab/extract_language.py`) covered the 184 languages that had only sentence packs:
154 got dictionary entries, 160 translation tables, 131 inflection sets, 141 IPA sets. After the rebuild, 335 of 359
courses have core words, dictionaries hold 1.03 million English entries, and the generated units stand at 5,869
patterns, 4,854 topics, 2,452 forms, 770 sounds, 11,370 passages and 235 profiles (25,547 units in all). Tests 108/108;
sweep of 359 courses, 50,446 exercises, 0 problems.

**Honest reading of the registry rungs.** Only 2 pack-only languages qualify as a “generated pathway” (profile, ≥10 topic
and ≥10 pattern units, ≥2,500 core words, B2–C1 reading). Of the other 176: 57 have ≥1,000 core words, 82 have ≥500
real sentences, 15 have ≥2,500 core words. The bar stays where it is; most of these languages are thin because their
open resources are thin (small Tatoeba packs, little Wiktionary coverage), which is the next resource-acquisition task.

## Curriculum production pipeline, version 1 (2 December, early)

Per the owner's directive, course material is now produced by scripts from verified data, for every language that has
the data, and attached to courses in a fixed prerequisite order (`docs/COMPETENCIES.md`). Everything generated is
labelled in the app and counted apart from authored lessons in the registry; it never raises a language's status.

| Generator | Source (licence) | Output |
|---|---|---|
| `scripts/curriculum/build_profile.py` | WALS + Grambank CLDF tables (CC BY 4.0), matched by Glottocode | “How *language* works”: ~40 typological facts (word order, adpositions, gender, case, plural, articles, tense, negation, questions, pronouns, sounds) with a grammar lesson and drills — 235 languages |
| `scripts/curriculum/build_topics.py` | English topic lists → course dictionary (Wiktionary, CC BY-SA) → pack examples | 3,528 Topic units (23 topics, A1–C1), 57,346 words — 173 courses |
| `scripts/vocab/extract_forms.py` + `scripts/curriculum/build_paradigms.py` | Wiktionary inflection tables (CC BY-SA / GFDL), headwords among the course's core words | 1,558 “Forms” units: 10,559 verbs, nouns, adjectives and pronouns with their recorded forms and produce-the-form drills — 141 courses |
| `scripts/corpus/build_patterns.py` | the course's translated sentences | 3,756 Pattern units (28 patterns, A1–C1) |
| `scripts/corpus/build_texts.py` | FLORES-200 by source article | 11,370 reading passages with comprehension checks |

**Independent level examinations** (`js/core/exam.js`, `#/exam/<course>/<level>`): for A1–C1, a paper drawn only from
sentences the learner has never studied, with sections for reading, listening (where audio exists), writing, speaking and
grammar (cloze on unseen pattern sentences); pass mark 80% in every section; a retake draws a different paper; answers
never feed the review scheduler. A pass is recorded as LanguageForge's own estimate and labelled as not accredited.
Course pages link the five levels.

What the pipeline cannot produce honestly, and therefore does not: prose grammar explanations in a language I have no
reliable source for, dialogues and role-plays in the language, and native audio where no open corpus exists. Those remain
authored or blocked (see `docs/BLOCKERS.md`).

**English from zero.** The owner asked for a complete A0–C2 English pathway. The app's interface and every explanation
are in English, so a learner with no English cannot use it; an A0–B2 English course would need the interface and
instruction in the learner's own language. That is a product decision beyond this pipeline and is recorded as a
limitation, not hidden.

## English course and Commons word audio (1 December, late night)

- **English (C1–C2)**: 12 units, 120 words with plain-English paraphrases, 24 grammar topics with drills and common
  mistakes, 6 original texts, 5 dialogues, 4 role-plays, 6 writing tasks with model answers. C1–C2 only, because the
  app's interface is English; the catalogue says so. All 25 major languages now have C2 units (1–2 each; far from the
  70-unit planning benchmark).
- **Word recordings** from Wikimedia Commons pronunciation sets (licence checked per file): Latin 20, Wolof 20, Ancient
  Greek 4. `build_lingualibre.py` now handles any Commons category.
- **Next, in mission order**: B1–B2 written units and grammar topics for the ~150 courses whose depth audit fails there
  (the largest deficiency), then the 178 pack-only languages. Both are authoring work per language, batch by batch, with
  the depth builder pattern in `js/data/courses/_depth.js`.

## Depth audit, reading passages, pattern units (1 December, night)

**The audit now measures depth.** For each level A1–C1 a language needs a minimum of written units and grammar topics
(A1/A2/B1: 6 units, 5 topics; B2/C1: 4 and 3), a role-play, a reading text (A2: a dialogue counts) and no thin units
(fewer than 6 words and no grammar). Under that rule **no language is “technically validated”**: 175 are “partially
functional”, 179 have depth failures somewhere, and the median written course is 25 units against the 280-unit planning
table. That is the honest baseline; the earlier 98 came from a presence check.

**FLORES reading for every language that has it.** 39 more FLORES packs (the major languages had been skipped because
they already had many units): 190 packs now. `scripts/corpus/build_texts.py` regroups each pack's sentences by source
article into 11,370 short passages (3–8 translated sentences, median band as level, two comprehension checks), attached to
written units of the same level as “Reading: …” lessons and listed in Immersion.

**Pattern units.** `scripts/corpus/build_patterns.py` selects real translated sentences by English cue words for 28
grammatical and functional patterns (negation, questions, past, conditionals, reported speech, passive, concession,
hedging…), levelled A1–C1: 3,756 units with 103,799 sentences across 162 courses, as “Patterns” units with the usual
sentence exercises and English guidance on what to notice. They are inductive practice, labelled as such, and the registry
counts them separately from authored lessons.

## Mission, registry and status dashboard (1 December, evening)

The owner's directive is now `docs/MISSION.md` (read it first in every session). `scripts/report/registry.mjs` audits
**every** catalogue language, not only the 175 that pass the C1 material check, and writes `data/registry.json` plus
`docs/REGISTRY.md`; the app shows the same data at `#/status`. First run: 379 languages (plus 13 varieties studied through
a related course); 22 not started, 177 with only a sentence pack or dictionary, 5 with written lessons below C1, 77
written to C1 with measured gaps, 98 written to C1 with no measured gap and passing the tests and lesson sweep
(“technically validated”); 0 linguistically reviewed or educationally validated, because those need people. Major
languages with C2 units: 24 of 25 (English has no course: it is the interface language). Language data on disk: 0.7 GB.

**Correction.** The FLEURS `ar_eg` clips had been attached to the Egyptian Arabic course, but their transcripts are MSA (FLORES `arb`) read by speakers from Egypt: 17 of 60 contain MSA markers and none contain Egyptian ones. They now belong to the Modern Standard Arabic course (`lis_arb`), and Egyptian Arabic has no native sentence audio.

**Still missing (honest list).** About 65 courses still have no native sentence-level listening: most Arabic
dialects, Latin, Ancient Greek, Sanskrit, the Caribbean and Atlantic creoles, Frisian, Low German, Yiddish, Kurmanji,
Tatar, Bashkir, Turkmen, Uyghur, Scottish Gaelic, Breton, Albanian, Tigrinya, Malagasy, Kinyarwanda, Kirundi, Quechua,
Guarani, Nahuatl, the Pacific languages and others. The largest open source that would cover many of them is Mozilla
Common Voice (CC0). Its downloads now need an account and acceptance of its terms, so getting it is a decision for the
project owner. Learners in those courses get device text-to-speech where a voice exists, and word recordings where
Lingua Libre has them.
- 7 Dec 2026: Azerbaijani, Georgian and Mongolian complete (60 languages): Peace Corps lesson sentences for A1 and A2, cut with a speech recogniser and heard again; everyday FLEURS sentences for B1, none met earlier in the course. Macedonian has A1 and B1 clips. Mongolian has 30 recorded passages.
- 7 Dec 2026: Greek complete (61 languages): FSI Greek Basic Course sentences for A1 and A2, FLEURS for B1. Azerbaijani, Georgian and Mongolian meet the depth standard (units, culture tasks, full-length writing models). Albanian has 42 A1 clips from the Peace Corps lessons. More US Government courses with audio found for Belarusian, Amharic, Lao and about twelve African languages (BLOCKERS).
- 7 Dec 2026: Hebrew complete (62 languages), all at the depth standard: FSI Hebrew Basic Course for A1 and A2, FLEURS for B1, 30 recorded passages, depth block, culture units, full-length models. Greek depth block in.
- 7 Dec 2026: Belarusian complete (63 languages, all at the depth standard): Defense Language Institute tapes for A1 and A2, FLEURS for B1, 27 recorded passages with translated questions, depth block, culture units, full-length models.
- 7 Dec 2026: Zulu complete (64 languages, all at the depth standard): Peace Corps lessons for A1 and A2 (phrases matched to the published lesson text, heard again with the recogniser), FLEURS for B1, 30 recorded passages, depth block, culture and register units, full-length models.
- 7 Dec 2026: Luganda complete and at the depth standard: FSI Luganda Basic Course tapes for A1 and A2, FLEURS for B1 (spelling standardised), 30 recorded passages, two pronunciation units from the course’s tone synopsis, culture and register units, full-length models. Macedonian complete (66 languages): its A2 clips are short sentences cut out of longer FLEURS readings. The same method can fill A2 and B1 for et lv ms mt ceb hi bos ky; their A1 cells still need everyday speech.
- 7 Dec 2026 (later): Macedonian at the depth standard. Kyrgyz complete and at the depth standard (67 languages): Peace Corps lessons 1–4 for A1, FLEURS parts for A2, FLEURS for B1, depth block, culture units, full-length models. New short-sentence packs (scripts/corpus/build_short.py, scripts/corpus/short/<id>.tsv) fill A2 reading for Kyrgyz and Amharic. Amharic depth block, culture units and models in; recordings next. Texts and dialogues of the model-assisted blocks now credit Tatoeba and FLORES-200 (CC BY-SA 4.0) instead of “Original work”. Two faulty Wikivoyage phrases removed from Kyrgyz.
- 7 Dec 2026 (night): whole stories (African Storybook, CC BY) for 53 languages, 29 each for about 30, with one shared question set. Conversation blocks German and Italian. The level exam names its spoken section “sentences aloud” and a level needs the oral examination too. Status page shows the per-skill gate. `skills.mjs` briefs the missing dialogues, graded texts and writing models.
- 7 Dec 2026 (late): conversation blocks Portuguese, Egyptian Arabic, Russian; four-skills blocks Spanish and French. The gate counts word families, not forms (Spanish taught 3,700, not 5,885); `add_words.py` adds up to 3,800 new families with real sentences (data/vocab-more). 8 languages reach 7,500.
  Attestation for scripts without spaces was measuring the wrong thing (licensed Mandarin sentences scored 66–88%); it now segments by licensed word lists, with the 97% line kept: native text 95–99.6%, coined words caught 97–99%.
- 8 Dec 2026: Spanish is the first language to pass the speaking gate (and the writing gate). Four-skills blocks for de it pt ru ja zh; Mandarin conversations; whole works of Spanish literature with LibriVox narration (scripts/corpus/literature.mjs), also for French and German; hand-picked connected speech with transcripts (scripts/speech/build_picks.mjs). Gate tightened: 40 of the 100 native sentences to compare with must be A1-A2; the large courses had none, so the melody of streamed Tatoeba recordings is measured once and stored (scripts/speech/measure_melody.mjs), no audio hosted.
- 8 Dec 2026: attestation understands stems and endings in Korean and Turkish (scripts/curriculum/affix.mjs): forms seen once in the sources and judged without themselves are accepted 71% of the time (before: never); the same forms with one syllable or letter changed are caught 86% and 95%. Standard Arabic (vowel marks ignored; attached particles, article, pronouns and verb forms understood): 87% of held-out forms accepted, 74% of changed forms caught (many changed forms are real Arabic words). The 97% line is unchanged.
- 8 Dec 2026: conversation partner: gemma-4-E2B tested in 67 languages, Spanish passes. Qwen3.5-4B: Spanish passes, French, German (grammar 70%), Portuguese (68%), Italian (40%) and Russian (15%) fail; the rest are being tested.
