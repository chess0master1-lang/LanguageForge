# Continuation checkpoint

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

## Completion count (4 December 2026)

Complete A0–C1 matrices (`matrix.complete`): 15 — es fr it pt de nl ca ru pl cs mr tr fi hu ja (was 9). Next nearest:
39 languages miss only A1–B1 recorded listening (Common Voice, owner downloading to C:/Users/chess/LanguageForge-downloads/commonvoice/);
zh misses A0 script (logographic: needs a radicals/strokes A0 unit) and B1 listening; th/sr miss B1 pronunciation (i);
kab and eo have no licensed culture source.
When Common Voice archives land: `python -I scripts/listening/build_commonvoice.py C:/Users/chess/LanguageForge-downloads/commonvoice <ids>`,
`python -I scripts/tatoeba/make_index.py`, bump sw.js VERSION, registry, commit (data/packs/cv_*.json, data/audio/cv/, index).
Scripts without sentence punctuation (th my lo) now get prosody levels from the English translation of each recording. Pronunciation B1–C1 (i) now also comes from FLEURS shadowing sentences
(build_prosody.mjs reads data/packs/lis_<id>.json, excluding the reserved exam sixth).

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
