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

## Completion count (5 December 2026)

Complete A0–C1 matrices (`matrix.complete`): 19 at the last run — es fr it pt gl de nl ca ru pl cs bn mr tr fi hu my ja
th. af and ne fail "A1 listening (a)": under the length + word-frequency band estimate their OpenSLR corpora hold only
11 / 2 clips estimated A1 (< 24 needed for 4 reserved), so they wait for Common Voice or another A1-level recorded source.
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
