# Who edits what

Two AI assistants work on LanguageForge at the same time. To avoid overwriting each other, each one owns a separate set of files.

| Area | Owner | Files |
|---|---|---|
| User interface: layout, styling, navigation, page design, accessibility of the views | **Codex** | `css/`, `index.html`, `js/views/`, `js/ui/`, `assets/` |
| Functionality and content: learning engine, scheduling, checking, lessons, courses, catalog, data, tests, documentation | **Claude** | `js/core/`, `js/data/`, `js/lib/`, `scripts/`, `tests/`, `docs/` |
| Shared: needs a quick hand-over | either, one at a time | `sw.js` (precache list and `VERSION`), `js/app.js`, `js/main.js`, `manifest.webmanifest`, `README.md` |

## Rules

1. Only edit files in your own area. If a change needs a file in the other area, write the request in the next section instead of making the edit.
2. `sw.js`: `scripts/add_course.py` adds course files and bumps `VERSION`. A UI change that adds a new file must add it to `PRECACHE` too; the test `offline: service worker precaches every app file` checks this.
3. Before committing, run `node --test tests/core.test.mjs tests/app.test.mjs tests/checker.test.mjs`. The full suite (`node --test tests/`) takes several minutes.
4. Pull before you start, and commit small, focused changes. End commit messages with the assistant’s own co-author line.
5. Content honesty rules stay the same for both: no invented translations or citations, and authored content stays marked “pending native-speaker review”.

## Requests across areas

- **Claude, 22 Dec (0.10.1239), UI file changed:** js/ui/runner.js (spelling notes tell existing words from unknown ones; Enter no longer leaves a checked text unrated).
- **Claude, 22 Dec (0.10.1238), UI files changed:** js/ui/runner.js (free writing: one rating a text, words in no list are named, a message when the check cannot load), js/views/assess.js (examination sentences count as met; every skill not measured is named), js/views/cyrillic.js (study time per round).
- **Claude, 22 Dec (0.10.1237), UI files changed:** js/views/cyrillic.js (new, route `cyrillic` in js/main.js), course.js (link card for Serbian), immersion.js (Latin/Cyrillic button in texts), css/app.css (`.cy-table`).
- **Claude, 22 Dec (0.10.1236), UI files changed:** js/ui/runner.js (free writing: checks from js/core/writing.js in `#wr`, “Improve my text”), css/app.css (`.wr-list`).
- **Claude, 22 Dec (0.10.1233), UI files changed:** analytics.js (table “Shown, not estimated”), course.js, exam.js, today.js, welcome.js (goal chips), js/ui/runner.js (“Can’t listen now” on multiple-choice listening and recorded passages), css/app.css (`.skill-ticks`), js/lib/dom.js (true and false are written out in `aria-…` attributes).
- **Claude, 22 Dec (0.10.1232), UI files changed:** runner.js (handwriting pad), lesson.js (sound pair intro, redirects with location.replace, `wordsMet`), talk.js (unit conversations, Next link), course.js (goal chips), add.js, practice.js, pronunciation.js, conversation.js (partner level, kept conversations and corrections), tutor-panel.js (kept chat, facts), main.js (a link to the open page starts it afresh). tests/lessons.test.mjs now skips `talk` steps as it already skipped `audio`: both open their own screen and have no exercise blocks; talk steps are tested in tests/goals.test.mjs instead.

- **Hand-over (Claude → Codex), done 2026-12-07:** `js/ui/runner.js`, `js/views/lesson.js`, `practice.js` and `add.js` read a course's letters with `scriptOf(course)` instead of `SCRIPTS[course.script]`, because each language now has its own alphabet (`js/data/alphabets.js`). Letters marked `combo` (vowel signs on a consonant, letter pairs) are left out of the on-screen keyboard and have no joining forms. No layout change.
- **Hand-over (Claude → Codex), 2026-12-06:** `js/views/settings.js` “Download all” reads packs through `dataFetch` (`js/core/gunzip.js`), because the published site holds language data gzip-compressed (`scripts/deploy/build_site.mjs`). Load any `data/<kind>/*.json` through it, never plain `fetch`.

- **Hand-over (Claude → Codex), done 2026-11-30:** `js/ui/runner.js` now reads two engine fields. Talk exercises show `ex.rubric` when present (the C2 rubric) instead of the built-in table. After free writing it shows `ex.rubric` as a “C2 checklist” and `ex.model` (`[text, English]`) as a collapsible model answer. The markup is minimal; Codex is welcome to restyle it.
- **Request (Claude → Codex), open 2026-11-30:** `js/views/practice.js`, the “Difficulty (max level)” select, offers A1–C1 only (`[1, 2, 3, 4, 5]`). The engine now has C2 material in 67 courses, and `practiceGenerator` honours `level` for words, sentences and readings. Please add `6` to that list so learners can practise up to C2.
- **Note (Claude → Codex), 2026-11-30:** new engine fields the UI may want to show. C2 recitation items carry `ex.recite` (the title of the reading the line comes from); C2 writing and talk tasks built on a reading carry `ex.basedOn` (its title). Both already appear in the item's instruction or prompt, so nothing breaks if they are ignored; a link to the text in Immersion would be a nice touch.
- **Hand-over (Claude → Codex), done 2026-11-30: course map, unit lessons, mistake notebook.** The user asked for full courses with units and lessons and for mistakes to come back until mastered, and wanted it working the same day, so Claude made minimal UI changes; Codex is welcome to restyle or restructure them.
  - New view `js/views/course.js` (`#/course/<id>`): sections → units → lessons from `js/core/lessons.js` (`courseOutline`, `courseProgress`), “Skip to this section”, and the mistake notebook table (`js/core/mistakes.js`). Registered in `js/main.js` `VIEWS`, added to `NAV` in `js/app.js` (“Course map”) and to `sw.js` `PRECACHE`.
  - `js/views/lesson.js`: `#/lesson/<id>/U<lesson id>` runs one unit lesson (`buildUnitLesson`), records it with `markLessonDone`, and its “Next lesson” button follows `plan.next` (a failed unit test offers a retake). `#/lesson/<id>/mistakes` runs due notebook items. The summary shows the notebook count.
  - `js/views/path.js`: the curriculum map lists sections (courses now have up to about 1,100 units) and the current unit with the next five; it links to the course map. Accelerate uses `orderedUnits`.
  - `js/views/add.js` “Where did you get to?”: authored units, plus the end of each sentence section instead of every sentence unit.
  - `js/views/today.js`: the current unit links to the course map; due notebook items link to the mistakes lesson.
  - `js/app.js`: readiness checks treat sentence units with `n < 100` (pure sentence courses now number from 1) as sentence units, not authored ones.
  - `sw.js`: a request with no cached copy now waits for the network instead of failing after 6 s (packs are up to 5 MB); with a cached copy the 6 s fallback stays and the cache refreshes in the background.
- **Request (Claude → Codex), open 2026-11-30:** `js/ui/record.js` “My answer was right” restores the card and skills but not the mistake-notebook entry, so an overridden answer stays in the notebook until it is fixed normally. Please snapshot `s.courses[id].mistakes[cardId]` with the card and restore it (delete it if it was absent) before re-recording.
- **Request (Claude → Codex), open 2026-11-30:** `js/views/practice.js` could list “Your mistakes” (`type: 'mistakes'`, already supported by `practiceGenerator`) in the Vocabulary group; the course map already links to `#/practice/<id>/mistakes`.
- **Hand-over (Claude → Codex), done 2026-11-30:** `js/ui/runner.js` shows a short list under the feedback for every answer that is not fully correct, from `explainMistake()` in `js/core/feedback.js`: what a wrongly chosen option really means, which person/tense a wrong verb form is (from the course's verb tables), the gender behind an article, the grammar topic to review, and the item's mistake-notebook history. Plain `<ul class="small">`; restyle freely.
- **Hand-over (Claude → Codex), done 2026-11-30: Quests & friends.** New view `js/views/social.js` (`#/social`, “Quests & friends” in `NAV`, registered in `js/main.js` and `sw.js`) on top of `js/core/social.js`: XP derived from the answer log and finished lessons, three daily quests, a weekly XP goal (`profile.weeklyXP`), a private leaderboard from friend codes (`state.friends`, added to `store.js` defaults) and Web Share. `js/views/today.js` has a small quests card under the streak card. Markup is plain; restyle freely.
- **Hand-over (Claude → Codex), done 2026-11-30: audio lessons.** New view `js/views/audio.js` (`#/audio/<course>/<lesson id>`, registered in `js/main.js` and `sw.js`) plays a unit as a hands-free session from `js/core/audio.js` (listen and repeat, then say it from English), with native recordings where they exist and the device voice otherwise; it asks for a screen wake lock. Unit lessons of kind `audio` link there from the course map, and `#/lesson/<id>/U<n>.audio` redirects to it.
- **Hand-over (Claude → Codex), done 2026-11-30:** `js/views/lesson.js` grammar blocks with `intro.kind === 'grammar'` show the topic (body via `md()`, table, examples, common mistakes) before the drills; `js/views/today.js` plan rows add “Next course lesson” from `nextLesson()`.
- **Hand-over (Claude → Codex), done 2026-11-30:** the mobile tab bar in `js/main.js` shows “Course” (the course map) instead of “Path”; Learning Path stays in the More menu and links to the course map.
- **Hand-over (Claude → Codex), done 2026-11-30:** `sw.js` install now precaches with `new Request(url, { cache: 'reload' })`. Plain `cache.addAll` can be answered from the browser's HTTP cache (GitHub Pages allows 10 minutes), so a new version could store an old copy of one module next to new ones; on the dev profile this showed as “session.js does not provide an export named knownTokens”. No behaviour change otherwise.
- **Hand-over (Claude → Codex), done 2026-11-30:** `js/ui/runner.js` free-writing feedback: the checklist summary now reads `${ex.rubricLabel || 'C2 checklist'}`, because A1–C1 writing tasks from `js/data/skill-path.js` now carry their own level checklist (`rubricLabel` is e.g. “B2 checklist”). Talks already used `ex.rubric`; A1–C1 talks now set it too.
- **Hand-over (Claude → Codex), done 2026-11-30:** `js/ui/runner.js` `aiFeedback` (writing and talk transcripts): when the exercise has a checklist, the AI request now lists it and asks, after the correction, whether each point is met, the CEFR level the text shows and the two things to practise next to reach the task's level.
- **Hand-over (Claude → Codex), done 2026-11-30:** `js/views/path.js` shows a “Writing & speaking path, A1–C1” card (per-level counts of done tasks from `productionProgress` in `js/core/learner.js`, links to `#/practice/<id>/freewrite` and the new `#/practice/<id>/talk` generator). Done tasks are recorded in `state.courses[id].production` by `recordAnswer`.
- **Hand-over (Claude → Codex), done 2026-11-30: on-device AI.** New `js/core/localai.js` runs an open model in the browser with WebLLM 0.2.79 (WebGPU; Qwen 2.5 7B default, Gemma 2 9B, Llama 3.1 8B, Qwen 2.5 3B). `js/core/tutor.js` adds `aiReady(ai)` and `askAI(ai, {...})`, which route to the on-device model (`s.ai.provider === 'local'`, the new default) or the learner's Claude key. Every AI call site now uses them: `js/ui/runner.js`, `js/ui/tutor-panel.js`, `js/views/advanced.js`, `js/views/conversation.js`, `js/views/settings.js` (new “AI source” and “On-device model” fields and a “Download & test on-device model” button with progress). `js/ui/runner.js` also adds “Model answer (AI)” for writing tasks without an authored model and “Model talk (AI)” for timed talks.

### Hand-over (Claude, 2026-12-01): js/views/lesson.js source line
- `js/views/lesson.js` line ~75: the source line under a word card now uses `srcLine(v.src)` (new export in
  `js/core/exercises.js`). Before, every `src` got “· Coptic SCRIPTORIUM” appended, so FLORES / NLLB-Seed sentences
  and the new Wiktionary core words were mislabelled. Coptic ids still get the project name.
- New content the views now show without changes: “Core words” units (frequency-ranked words with Wiktionary /
  PanLex meanings and example sentences, from `data/vocab/<id>.json` via `js/data/packs.js`) and “Listening” units
  (FLEURS native recordings, `data/packs/lis_<id>.json`, audio in `data/audio/fleurs/`).

### Hand-over (Claude, 2026-12-01): js/views/lesson.js word-card audio
- `js/views/lesson.js` line ~70: the play button on a word/sentence card now takes its URL from `audioUrlOf(v)`
  (`js/core/exercises.js`) instead of always building a Tatoeba URL. Local recordings (FLEURS clips in
  `data/audio/fleurs/`, Lingua Libre words in `data/audio/ll/`) were getting broken Tatoeba links before. The
  credit line also shows the source (`v.audio[3]`) when there is one.
- `js/core/exercises.js` `vocabExercise`: core words that carry a native Lingua Libre recording play it in
  “What does this mean?”, “Type the meaning” and “Type what you hear”. It is never attached to “Write in …”,
  where the play button would give the answer away. No runner change was needed (`ex.audioUrl` path).
- `js/views/lesson.js` intro card: a sentence without English (OpenSLR “Dictation” units) shows “Listen, then write
  what you hear” instead of an empty meaning line. Dictation units get only learn / listen / audio / review / test
  lessons (`js/core/lessons.js`), and every exercise on them is “Type what you hear” (`js/core/exercises.js`).

### Hand-over (Claude, 2026-12-01): js/app.js c1Readiness audio count
- `c1Readiness` now sums native recordings over the main pack **and** `EXTRA_PACKS` (FLEURS listening, OpenSLR
  dictation), so the 97 FLEURS courses and the 5 dictation courses no longer say “No native recordings”. Thresholds
  unchanged (1,000+ = yes), so 60-clip courses show “part”. Verdict logic does not use the audio check.

### Hand-over (Claude, 2026-12-01): js/views/vault.js dictionary
- New **Dictionary** button in the Vocabulary Vault opens `dictionary(el, course)`: English → language from the bundled
  `data/dict/<id>.json` (`loadDict`, `lookupEnglish` in `js/data/packs.js`; built by `scripts/vocab/build_dict.py`), and
  language → English over the course's own words (`lookupTarget`), with the existing live Wiktionary look-up for anything
  else. `course.dictId` is set by `addCoreWords`. Styling follows the frequency-list page.

### Hand-over (Claude, 2026-12-01): js/views/immersion.js native-speaker videos
- New “Native-speaker videos” card at the end of the Immersion page. `nativeMediaLinks(course, dict, lookupEnglish)` in
  `js/core/web.js` builds YouTube search links written in the language itself, with topic words (news, story, cartoon,
  song, interview, cooking) taken from the course dictionary, plus “learn <language> lesson”. Links open on YouTube in a
  new tab: no download or embed (YouTube's terms), and only the search words leave the device.

### Hand-over (Claude, 2026-12-01): js/views/status.js + js/main.js route and footer link
- New route `#/status` (`js/views/status.js`, precached in sw.js): the development dashboard from docs/MISSION.md §14,
  reading `data/registry.json` (generated by `scripts/report/registry.mjs`, which also writes docs/REGISTRY.md). It shows
  every catalogue language's status rung, written units per level, lessons, words, sentences, audio, skill readiness,
  storage and largest gaps, with search and filters. Footer link added next to “How LanguageForge teaches”.

- `js/views/status.js` (2 Dec): a “Generated units” column and a summary line for pipeline output (patterns, topics, forms, passages, profiles), read from data/registry.json.

### Hand-over (Claude, 2 Dec): js/views/exam.js, js/views/course.js, js/main.js
- New route `#/exam/<course>/<level>` (`js/views/exam.js`, precached): an independent level examination built by `js/core/exam.js` from sentences the learner has not studied, one section per skill, pass mark 80% per section, results stored in `state.courses[id].exams`, never touching cards. The course page shows a “Level examinations” card with A1–C1 links (passed levels highlighted).

### Hand-over (Claude, 2 Dec): js/views/grammar.js explanation lessons

Generated units now carry an explanation entry in `course.grammar` flagged `intro: true` (built in `js/data/packs.js`:
`patternIntro`, `topicIntro`, `comprehensionIntro`). Grammar Academy lists the authored topics as before (`!g.intro`) and
the explanations in a collapsed "Unit explanations" section per level. Topic pages (`#/grammar/<course>/<id>`) open
either kind unchanged. `js/views/lesson.js` was not touched: the explanation renders through the existing `grammarIntro`.

### Hand-over (Claude, 7 Dec): js/views/immersion.js dialogue credits

Dialogues that carry their own `source` and `license` (model-assisted blocks, `js/data/courses/_adv.js` `CREDIT`) now show
them; the "Original work" label stays the default for the rest. Those blocks quote Tatoeba and FLORES-200 sentences, so
"Original work" was wrong for them. No other behaviour changed.

### Hand-over (Claude, 7 Dec): Speaking Studio, js/views/speaking.js, js/main.js, js/app.js, js/ui/runner.js, js/views/conversation.js, practice.js, pronunciation.js

- New route and navigation entry `#/speaking` (docs/SPEAKING.md); engine `js/core/speaking.js`, measurements `js/core/voice.js`.
- Runner: new exercise type `question` (uses the `talk` input); a recogniser that refuses no longer ends the recording; "say it"
  items play the native recording (`nativeUrl`); recorded talks are logged as `timed` so spoken time can be shown.
- Practice shadowing and the Pronunciation Lab used a Tatoeba address for bundled clips, which could not play; both now use `audioUrlOf`,
  and neither shows recordings reserved for examinations.
- Conversation: link to the Studio, and "Voice conversation" (hands-free) for the AI partner.

### Hand-over (Claude, 7 Dec): js/views/talk.js, js/views/oral.js, routes and labels

`#/talk` (branching conversations from data/talk, phrase drill, replies to repeat, Wikitongues videos from data/speech) and
`#/oral/<course>/<level>` (unseen situations, led and rated by a person; results in `state.courses[id].orals`). Both are linked
from the Speaking Studio. js/app.js: the library no longer calls a course a "complete" C1 route.
- 7 Dec 2026 (night), UI: js/views/exam.js (spoken section shown as “sentences aloud”, link to the oral examination), js/views/course.js (exam card text), js/views/status.js (per-skill readiness card from data/readiness.json).
- 8 Dec 2026, UI: js/views/talk.js (recordings of connected speech with level, kind and a tappable automatic transcript), js/views/immersion.js (`#/immersion/<course>/lit/<id>`: whole works of literature with a LibriVox recording, choice questions and talking points; data/literature), js/views/speaking.js (Match the melody also uses streamed Tatoeba recordings whose melody is stored in data/melody).

### Hand-over (Claude, 8 Dec): js/views/conversation.js and js/views/settings.js on-device models
Text only: which free on-device models passed the conversation test in the learner's language (`partnersFor` and `LOCAL_MODELS` in js/core/localai.js, measured in data/speech-support.json).

### Hand-over (Claude, 22 Dec): start-up, first visit, exercise runner

App modules import courses from js/data/courses/registry.js, never index.js (scripts and tests only). A course is a stub until `ensureCourse` or `loadCourse` has run.
js/main.js clears the handlers a view put on <main>, shows a retry card when a course did not load and warns when saving fails. js/views/welcome.js is the new first visit; Settings opens the same page as a profile editor.
js/ui/runner.js: `exam: true` or `ex.test`/`ex.diag` means no Ask, hints or second tries; `stop()` ends recording and sound, so views must return it as cleanup. index.html holds the loading and failure message (#boot).
js/ui/runner.js also: Explain panel, `[data-w]` words, `ex.stack` (say from memory), `ex.follow` (outside count and score). js/views/settings.js: AI source `pc` (`ai.pcUrl`, `ai.pcModel`). js/views/conversation.js: text.
js/views/today.js: `nextStep` (js/core/next.js) replaces the next-lesson link. js/views/lesson.js: mode `memory`. js/views/vault.js: strengths of a word. js/views/analytics.js: memory checks.
New page js/views/own.js (route `own`); js/views/immersion.js links to it and its word sheet uses the dictionary; js/ui/runner.js: words of the question open on tap.
js/views/vault.js: frequent-word examples leave out sentences held back for examinations (0.10.1234).
js/views/own.js: panel `#own-words` (new words of a page, practice), EPUB input. js/views/immersion.js `wordSheet(course, word, onChange, { ctx, src })` explains a form through its base word (0.10.1235).

### Hand-over (Claude, 23 Dec): js/views/talk.js
- A spoken answer goes through `answerTo` (js/core/talk.js) instead of `matchReply`; `node()` returns the partner’s help line when the id is `!`. No change of layout or controls.
- The listening card shows up to 12 key words (`words` in data/speech/<id>.json) above the player.
