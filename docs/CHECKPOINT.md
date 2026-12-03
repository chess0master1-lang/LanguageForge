# Continuation checkpoint

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (2 December 2026, evening)

- Registry: 69 technically validated (24 of 25 majors; English needs instruction in the learner's language),
  108 partially functional, 10 curriculum under development (new foundation courses: lfn ber shi zgh gos sat and others),
  170 resources acquired; 840 model-assisted units in 115 courses; 0 human-validated.
- Gate (attest.mjs) now also requires 60% of grammar examples and 30% of all strings to be verbatim corpus sentences.
  Commit only through `node scripts/dev/ship.mjs "<msg>" <paths>` (full suite, quiet, own paths only).
- Codex: usage limit reached repeatedly (about 6 to 10 courses per window); batch E (46 courses, factory/batchE-codex.txt)
  waits for the limit and skips courses that already have a passing block.

## In flight

- Claude subagents: pa bos nno ina tok ido (factory dirs under the old scratchpad path below).
- Remaining partially functional courses with enough corpus: the rest of factory/batchE-codex.txt (Claude agents work it
  from the end, Codex from the front). Courses with no corpus (ars acw apd ayl jam kri mfe hil to and similar) need
  resource acquisition, not the factory.
- Factory dirs: C:/Users/chess/AppData/Local/Temp/claude/7167be6a35e9a50d/eaeb4de2-2b37-4085-8632-3218f9187427/scratchpad/factory

## Next actions, in order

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
