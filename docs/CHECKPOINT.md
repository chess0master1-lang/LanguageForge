# Continuation checkpoint

Read this first in every session, after docs/MISSION.md. It says exactly where work stands and what to do next.
Update it whenever a batch finishes or a session may end.

## State (3 December 2026)

- Registry: 1,108+ model-assisted units; 0 human-validated. Matrix (languages covering the cell; A1 register is
  covered by design): culture A1–C1 114/122/126/120/109, register A2–C1 74/16/5/0 (the weakest cells), listening
  A1–B1 23/26/24, pronunciation C1 57. Re-run the registry after each install batch (figures above predate ~35 sets).
- Culture gate (culture_attest.mjs): verbatim quotes, fidelity, and (new) a register unit must quote the source on
  address/politeness/titles; 11 mislabelled register units were relabelled culture. Briefs now spread register A2–C1.
- 141 languages have culture units (data/culture-units). Skipped for no usable source: san shi ber br min nah nv haw
  hmn ts tt ug zgh abk ava ba bo bua csb yua zza sgs xal yi arg ban bjn fon lad mni (country-wide text only, or none). Thin corpora (no cell blocks): gcf mfe jam nv hil to tet hmn.

## In flight (3 December 2026)

Scratch root S = C:/Users/chess/AppData/Local/Temp/claude/0b418fb2f1290b1f/eaeb4de2-2b37-4085-8632-3218f9187427/scratchpad
- Cell-gap blocks: briefs S/factory2/<id> (order S/cells-ids.txt). Agents: wo rw br mi gn · haw gd mt ary aeb ·
  afb acm apd ars acw. Done through nso/sm. Install: `node scripts/curriculum/attest.mjs <id> S/factory2/<id>/sections.json --install --block auto`.
- Culture: agents yo yue zgh zu abk · arq ava ay bar bem · bis bo bua cbk cha · crk csb div dyu dz. Remaining queue
  S/culture-rest.txt (skip apc-*, index, _failures, _skipped; yi arg ban bjn have no source text). Install:
  `node scripts/curriculum/culture_attest.mjs <id> S/culture/<id>/culture.json --install`.
- Then a register pass B1–C1 for languages whose source has register content (phrasebook register: 40 languages).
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
