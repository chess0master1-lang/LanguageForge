# Continuation checkpoint

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (2 December 2026, night; commit 6d9f7b75)

- Registry: 9 technically validated (eo, es, fr, de, it, hi, sw, ca, lat or similar; see docs/REGISTRY.md), 167 partially
  functional, 175 resources acquired; 72 model-assisted units in 12 courses; 0 human-validated.
- Installed factory blocks: sw fr de es hi ja it ca ht lat pap (depth) and lfn (new A1–A2 foundation course).
- Codex hit its usage limit at about 19:00 (resets 20:56); the factory now stops a batch on a usage limit. Authoring
  continues with Claude subagents (Agent tool), each given PROMPT.md and told to loop write → gate → fix.

## In flight

- Claude subagents authoring: apc ary grc acm aeb san ko pt zh tr el ru arb he.
- Briefs ready, not yet started: pl sv nb da uk vi th id nl fa (scratchpad/factory/<id>/PROMPT.md).
- After 20:56: Codex batch B can resume, detached, with
  `node scripts/curriculum/factory.mjs @<scratchpad>/factory/batchB-codex.txt --workers 2 --dir <scratchpad>/factory --no-install`;
  courses already installed get no plan from `brief.mjs` and are skipped.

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
