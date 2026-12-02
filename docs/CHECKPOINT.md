# Continuation checkpoint

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (2 December 2026, 07:05)

- Registry (last run): 25 technically validated (19 of the 25 majors), 152 partially functional; since then Arabic,
  Persian, Luxembourgish, Yiddish, Turkish A1 and Indonesian A1–A2 blocks were installed. Re-run the registry.
- Installed factory blocks (js/data/courses/ext-adv-*.js): sw fr de es hi ja it ca ht lat pap aeb pt ary da ko nl sv
  nb uk lfn(+lfn.js foundation) ro tr(+tr-2) zh gl af id(+id-2) vi el is ru th acm arb fa lb yi.
- Codex usage limit hit twice (resets 11:45 on 2 December); the factory stops a batch cleanly on the limit.
- Whole-catalogue journey simulation (docs/SIMULATION-ALL.md): 359 courses, 0 empty lessons, 0 errors, 0 failed
  papers; 142 courses lack enough unseen sentences for a paper at some level (backlog §2).

## In flight

- Claude subagents: ajp ur bn mr ta cs hu pl he (factory dirs under the old scratchpad:
  C:/Users/chess/AppData/Local/Temp/claude/7167be6a35e9a50d/eaeb4de2-2b37-4085-8632-3218f9187427/scratchpad/factory).
- Briefs ready, not started: te fi. Foundation briefs ready (24 pack-only languages, list in
  factory/batchD-foundation.txt). Codex batch C remainder: apc grc san (+ pl he if the Claude agents fail).
- After 11:45: resume Codex with batchD-foundation.txt, then the remaining partially functional courses (factory/next.txt).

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
