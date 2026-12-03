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

## In flight (3 December 2026, early morning)

Scratch root S = C:/Users/chess/AppData/Local/Temp/claude/0b418fb2f1290b1f/eaeb4de2-2b37-4085-8632-3218f9187427/scratchpad
- Cell-gap blocks (writing with model answers, register units): briefs in S/factory2/<id> (list S/cells-ids.txt, 187
  courses). Codex hit its limit after sat, gos. Claude agents: fur crh fao sc · vec ile tok bm · sd war ts scn · ast lfn hyw.
  Install a passing dir with `node scripts/curriculum/attest.mjs <id> S/factory2/<id>/sections.json --install --block auto`.
- Culture units: briefs S/culture/<id>/CULTURE.md (226 languages); installed: fr. Agents: es de it pt zh · ja ko ru arb hi
  · tr fa nl el pl · sv nb da uk he. Install with `node scripts/curriculum/culture_attest.mjs <id> S/culture/<id>/culture.json --install`.
  Batch with Codex when its limit resets: `node scripts/curriculum/factory.mjs @ids --kind culture --dir S/culture`.
- IPA source for `build_prosody.mjs` kept outside the repo: C:/Users/chess/LanguageForge-data/ipa.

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
