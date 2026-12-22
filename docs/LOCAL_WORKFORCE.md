# Local models as helpers

Authorised by the owner on 22 December 2026, for development and as an option inside the app. Read this instead of rediscovering it.

## Who does what

| Work | Where |
|---|---|
| Code, tests, refactoring, code review | AI Command Center (`create_task`, `run_team`; project `languageforge`). Own worktrees; Claude approves every merge. |
| One-off summaries, extraction, log reading | `local-delegate` skill |
| Bulk language data | `scripts/local/workforce.py` (runs on the Command Center's scheduler) |
| Architecture, learning design, hard language questions, final approval | Claude |

Models, speeds and general scores: `get_benchmarks` of the Command Center (22 models installed on 22 December). Do not copy them here. Code by local models: about half of the approved work still failed a hidden test there, so good tests come first.

## Commands

`python scripts/local/workforce.py add bench|check <pack> [--model M] [--n N]`, then `run` (graphics card) or `run --cpu` (4 threads). `pause`, `resume`, `stop`, `status`, `report`. Every batch is saved; a stopped run continues where it was. State: `../LanguageForge-data/local`.

## Rules

- **The graphics card is shared; StudioForge has priority** (its session, on the owner's word, 22 December). A video job waiting for memory shows 0 % use, so an idle card is not proof that it is free. `hold "<reason>"` reserves the card for others, `release` ends that. Check `status` and the hold before a run.
- The runner starts nothing while another model is loaded or another program uses the card, and unloads only what it loaded.
- Nothing a model writes goes into the app by itself. Findings are quarantined in `flags.jsonl`. Content still needs `attest.mjs` / `talk.mjs` / `skills.mjs`, a review, and the label "awaiting native-speaker review". Two models agreeing is not proof.
- A malformed answer is rejected whole; two tries a batch, and three failed batches in a row end the job.

## Measured per language

Test `bench`: 40 pairs a language from Tatoeba. Half are a second human translation of the sentence, half are the human translation of a different, similar sentence. "Wrong caught" is therefore about real confusions and is easier than spotting a subtle slip; with 40 pairs a figure can be off by about 10 points.

<!-- results: python scripts/local/workforce.py report --write -->

Right accepted / wrong caught, in %.

| Language | Ornith-1.5-9B-uncensored-GGUF:Q8_0 | qwen3.5:9b |
|---|---|---|
| Arabic (Standard) |  | 90 / 100 |
| Bengali |  | 80 / 85 |
| Czech |  | 100 / 95 |
| Mandarin Chinese | 95 / 100 | 95 / 100 |
| Welsh |  | 90 / 100 |
| Danish |  | 85 / 95 |
| German | 80 / 100 | 95 / 100 |
| Finnish |  | 95 / 100 |
| French |  | 80 / 90 |
| Hebrew |  | 95 / 90 |
| Hungarian |  | 85 / 90 |
| Icelandic |  | 90 / 95 |
| Italian |  | 95 / 100 |
| Japanese | 90 / 85 | 95 / 95 |
| Dutch |  | 100 / 90 |
| Norwegian Bokmål |  | 100 / 95 |
| Polish |  | 90 / 90 |
| Portuguese |  | 85 / 95 |
| Romanian |  | 95 / 100 |
| Russian |  | 90 / 95 |
| Spanish | 85 / 100 | 85 / 100 |
| Swedish |  | 90 / 95 |
| Turkish |  | 75 / 100 |
| Ukrainian |  | 90 / 75 |

<!-- end -->

## Use

A model may flag pairs in a language only where it accepts at least 80 % of the right ones and catches at least 90 % of the wrong ones. Below that its flags are noise.

Even above it most flags are false, because our sentence pairs are already mostly right: in the first German check (qwen3.5:9b, 130 beginner sentences) 1 of 16 flags was a real flaw ("Sie liebt ihn": "She likes him"). So a flag is a reason to look, never a reason to change. Have a second model family judge the flags before Claude reads them.
