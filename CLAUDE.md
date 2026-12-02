# Claude Code instructions for LanguageForge (same as AGENTS.md)

Every agent working in this repository (Claude Code, Codex, subagents) follows these instructions.

## Mission first

Read `docs/MISSION.md` before doing anything. Its **Ultimate mission directive** (2 December 2026) is the standing
order: a free platform through which a learner can go from zero toward near-native mastery in as many languages as
reliable resources allow (target 1,000+), substantially better than Duolingo and Rosetta Stone. Start every session by
reading `docs/CHECKPOINT.md` and identifying the most significant unresolved deficiency; do not ask the owner which task
to do next.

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
