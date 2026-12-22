# Claude Code instructions for LanguageForge (same as AGENTS.md)

Every agent working in this repository (Claude Code, Codex, subagents) follows these instructions.

## Mission first

Read `docs/MISSION.md` (its directive sections; see Token efficiency) before doing anything. Its **Ultimate mission directive** (2 December 2026) is the standing
order: a free platform through which a learner can go from zero toward near-native mastery in as many languages as
reliable resources allow (target 1,000+), substantially better than Duolingo and Rosetta Stone. Start every session by
reading `docs/CHECKPOINT.md` and identifying the most significant unresolved deficiency; do not ask the owner which task
to do next.

## Ultimate objective (owner, 22 December 2026)

Zero to genuine C1 in as many languages as possible, C2 in select ones, with LanguageForge as the learner's primary platform. `docs/MISSION.md` →
"Ultimate objective" governs: research what works, reuse before building, implement the rest independently, verify in the running app.

## Speaking first (owner, 7 December 2026)

`docs/MISSION.md` → "Educational re-evaluation" governs. Speaking is the first priority; a language counts as comprehensive only when all
four skills pass `node scripts/report/readiness.mjs` (docs/READINESS.md). The matrix and depth figures below are inputs, not the goal, and
catalogue expansion waits. Conversation blocks: `scripts/curriculum/talk.mjs brief|check|install <id> <path>`.

## Project Omega (owner, 6 December 2026)

`docs/MISSION.md` → "Project Omega Phase II" and "Project Omega": a permanent mandate; milestones are never stopping points. Report structural coverage
and substantive depth separately. Closing briefs for measured depth gaps: `brief.mjs <id> <dir> --close`.

## Governing directive (owner, 5 December 2026)

`docs/MISSION.md` → "Absolute mastery and autonomous execution directive" governs. Comprehensive means depth, not a
filled matrix: track `scripts/report/depth.mjs` (docs/DEPTH.md) beside the matrix; keep the task queue
`data/tasks.json` current (`node scripts/dev/tasks.mjs`); per-language evidence in `docs/dossiers/`. Recover interrupted
work before starting new work; agent batches of about three.

## Completion metric (owner, 4 December 2026)

Progress is measured by the number of languages whose A0–C1 matrix is complete under the strict audit
(`data/registry.json` → `matrix.complete`). Finish the nearest languages first, in parallel; a blocker on one language or
skill never stops the others; never weaken a cell's requirements to close it.

## Non-negotiables

- Never fabricate linguistic information, translations, citations, scores, pronunciation guidance or learner outcomes.
  Authored and model-assisted content is marked "awaiting native-speaker review".
- Never claim certification or that a learner reaches a level; internal certificates are labelled as such.
- Never weaken an audit or a test because the app fails it; fix the deficiency.
- No mandatory paid APIs or services; storage ceiling 200 GB (aim far lower); iPhone users never download everything.
- Verify licences and attribute sources; YouTube and similar platforms are linked or embedded, never downloaded.
- Never run scripts shipped inside downloaded archives; downloaded data lives in its own directory and is read as data.
- Preserve user data. Do not open or modify the live deployed app's storage.
- Model-written content enters the app only as data that passes `scripts/curriculum/attest.mjs`; no model-written code
  is imported unreviewed.

## How work is done

- Curriculum factory: `node scripts/curriculum/brief.mjs <id> <dir>` → authoring agent writes `<dir>/sections.json`
  following `<dir>/PROMPT.md` → `node scripts/curriculum/attest.mjs <id> <dir>/sections.json [--install]`.
  Batches: `node scripts/curriculum/factory.mjs <ids|@file> --workers 3 --dir <dir>`.
- Audit: `node scripts/report/registry.mjs` (docs/REGISTRY.md, data/registry.json); journeys:
  `node scripts/report/simulate.mjs [ids|all]`.
- Tests: `node --test tests/` must pass before any commit. Commit only your own paths (never `git add -A`).
- UI files (`js/ui`, `js/views`, `js/app.js`, `js/main.js`) change only with a hand-over note in
  `docs/COLLABORATION.md`.
- Keep `docs/BACKLOG.md`, `docs/BLOCKERS.md`, `docs/PROGRESS.md` and `docs/CHECKPOINT.md` current.

## Token efficiency (owner, 2 December 2026)

Maximum completed work per token, never at the cost of testing, security, accuracy, functionality or the mission.

- **Start lean:** read `docs/CHECKPOINT.md` in full; read `docs/MISSION.md` only through the end of its first two
  directive sections (stop at "## Directive of 1 December 2026"; the 5 December directive is first) unless a task needs more. Do not reread unchanged files.
- **Read narrowly:** open only files and line ranges the task needs; prefer targeted Grep/Glob over scanning. Generated
  datasets (`data/packs`, `data/vocab`, `data/dict`, `data/belebele`, `data/audio`, `data/texts` and the others in
  `.ignore`), `js/data/pack-index.js`, binaries and `node_modules` are excluded from routine search; name the path
  explicitly only when the task is about that data. Installed course files (`js/data/courses/*.js`) are large: grep them,
  do not read them whole.
- **Scripts, not reasoning:** repetitive or mechanical work goes through deterministic scripts (factory, attest,
  install_pending, registry, simulate, `scripts/dev/*`); write a new script rather than repeating a manual procedure.
- **Quiet output:** `node scripts/dev/check.mjs [files]` prints only failures and the summary; filter other command
  output to errors, counts and the last lines (`| tail`, `| grep`). Long jobs run detached and are read once at the end.
- **Tests:** targeted test files while implementing; the full suite (`node scripts/dev/check.mjs`) at milestones and
  before every commit. Commit with `node scripts/dev/ship.mjs "<message>" <paths...>` (full suite, own paths only).
- **Agents:** one authoring agent per course, given its PROMPT.md and nothing redundant; no duplicate investigations, no
  subagent for what a few tool calls settle; resume an interrupted agent rather than starting a new one.
- **Reuse and restraint:** extend existing modules and infrastructure; do not rewrite working code without a measured
  defect; lowest reasoning effort that does the job.
- **Communicate briefly:** act instead of narrating; no restated plans, recaps of unchanged state or repeated reasoning.
- **Finish lines:** every task states a measurable done-criterion (gate PASS, test count, registry figure) and stops when
  it is met; no open-ended polishing loops.
- **Resumable state:** after each batch, update `docs/CHECKPOINT.md` (state, in flight, next actions) concisely; record
  durable facts in `docs/PROGRESS.md` as short dated entries, not narratives.
