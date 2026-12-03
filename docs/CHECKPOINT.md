# Continuation checkpoint

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (2 December 2026, night)

- Registry: 75 technically validated, 102 partially functional, 10 under development, 170 resources acquired;
  1,108 model-assisted units in 149 courses; 0 human-validated.
- **A0–C1 level × skill matrix** (registry `matrix`): 0 of 359 languages complete. Gaps by cell are listed in
  docs/BACKLOG.md §0 (culture/register assessment missing everywhere; recorded-audio listening assessment, A1/C1
  writing with model answers, pronunciation beyond A1).
- Gate (attest.mjs) requires 60% of grammar examples and 30% of all strings verbatim from the corpus.

## In flight

- Codex batch E (factory/batchE-codex.txt): remaining courses; skips any with a passing block.
- Remaining partially functional courses with enough corpus: the rest of factory/batchE-codex.txt (Claude agents work it
  from the end, Codex from the front). Courses with no corpus (ars acw apd ayl jam kri mfe hil to and similar) need
  resource acquisition, not the factory.
- Factory dirs: C:/Users/chess/AppData/Local/Temp/claude/7167be6a35e9a50d/eaeb4de2-2b37-4085-8632-3218f9187427/scratchpad/factory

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
