# Continuation checkpoint

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (2 December 2026, 11:50)

- Registry: 61 technically validated (24 of the 25 majors; English is the one missing, it needs instruction in the
  learner's own language), 116 partially functional, 566 model-assisted units in 82 courses.
- Every installed block is js/data/courses/ext-adv-<id>.js (second blocks: ext-adv-<id>-2.js); lfn.js is the first
  foundation-mode course.
- Usage limits: Claude subagents and Codex both hit 5-hour limits during the day; both reset around 11:40.

## In flight

- Claude subagents: as or kab ti bho. Briefs ready, not started: om ba (factory dirs exist).
- Codex: foundation batch (factory/batchD-foundation.txt, 24 pack-only languages), started 11:45, --no-install.
- Factory dirs: C:/Users/chess/AppData/Local/Temp/claude/7167be6a35e9a50d/eaeb4de2-2b37-4085-8632-3218f9187427/scratchpad/factory
- Remaining partially functional courses without a block: run the registry and list status "partially functional"
  minus js/data/courses/ext-adv-*.js; write briefs with brief.mjs and author them the same way.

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

- `js/data/courses/index.js` uses CRLF line endings; the installer handles it.
- Tool calls time out at 10 minutes: run long batches detached (PowerShell `Start-Process`), never in a foreground call.
- The browser pane caches the service worker: unregister it and clear caches before checking new content.
- Japanese and other unspaced scripts are attested with character bigrams (`CHAR_SCRIPTS` in attest.mjs).
