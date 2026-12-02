# Continuation checkpoint

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (2 December 2026, evening)

- Registry (`node scripts/report/registry.mjs`): 359 catalogue languages with data; 7 technically validated
  (eo, es, fr, de, it, hi, sw), 169 partially functional, 2 generated pathway, 176 resources acquired, 20 not started.
  0 linguistically reviewed, 0 educationally validated (need humans; docs/BLOCKERS.md).
- Curriculum factory in production (AGENTS.md "How work is done"). Installed model-assisted depth blocks: sw, fr, de,
  es, hi, ja, it (43 units). Each passed `attest.mjs` with 100% of target-language tokens attested.
- Reserved examination material in every pack (about 156,000 sentences held back from lessons).
- Storage: under 1 GB of the 200 GB ceiling.

## In flight (scratch directory `<scratchpad>/factory`, one sub-directory per course)

- Codex batch A (20 majors: it pt ja ko zh tr fa nl el pl sv nb da uk he vi th id arb ru), 3 workers, `--no-install`.
- Codex batch B (118 further partially functional courses, list in `factory/batchB-codex.txt`), 2 workers.
- Codex foundation run for Lingua Franca Nova (`lfn`, first pack-only language in foundation mode: A1×6 + A2×6).
- Claude subagents: apc, ary, grc, acm, aeb, lat, san, ht, pap.
- Results accumulate in `factory/results.jsonl`; each passing course has `sections.json` + `report.json`.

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
