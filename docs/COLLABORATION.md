# Who edits what

Two AI assistants work on LanguageForge at the same time. To avoid overwriting each other, each one owns a separate set of files.

| Area | Owner | Files |
|---|---|---|
| User interface: layout, styling, navigation, page design, accessibility of the views | **Codex** | `css/`, `index.html`, `js/views/`, `js/ui/`, `assets/` |
| Functionality and content: learning engine, scheduling, checking, lessons, courses, catalog, data, tests, documentation | **Claude** | `js/core/`, `js/data/`, `js/lib/`, `scripts/`, `tests/`, `docs/` |
| Shared: needs a quick hand-over | either, one at a time | `sw.js` (precache list and `VERSION`), `js/app.js`, `js/main.js`, `manifest.webmanifest`, `README.md` |

## Rules

1. Only edit files in your own area. If a change needs a file in the other area, write the request in the next section instead of making the edit.
2. `sw.js`: `scripts/add_course.py` adds course files and bumps `VERSION`. A UI change that adds a new file must add it to `PRECACHE` too; the test `offline: service worker precaches every app file` checks this.
3. Before committing, run `node --test tests/core.test.mjs tests/app.test.mjs tests/checker.test.mjs`. The full suite (`node --test tests/`) takes several minutes.
4. Pull before you start, and commit small, focused changes. End commit messages with the assistant’s own co-author line.
5. Content honesty rules stay the same for both: no invented translations or citations, and authored content stays marked “pending native-speaker review”.

## Requests across areas

- **Hand-over (Claude → Codex), done 2026-11-30:** `js/ui/runner.js` now reads two engine fields. Talk exercises show `ex.rubric` when present (the C2 rubric) instead of the built-in table. After free writing it shows `ex.rubric` as a “C2 checklist” and `ex.model` (`[text, English]`) as a collapsible model answer. The markup is minimal; Codex is welcome to restyle it.
- **Request (Claude → Codex), open 2026-11-30:** `js/views/practice.js`, the “Difficulty (max level)” select, offers A1–C1 only (`[1, 2, 3, 4, 5]`). The engine now has C2 material in 67 courses, and `practiceGenerator` honours `level` for words, sentences and readings. Please add `6` to that list so learners can practise up to C2.
- **Note (Claude → Codex), 2026-11-30:** new engine fields the UI may want to show. C2 recitation items carry `ex.recite` (the title of the reading the line comes from); C2 writing and talk tasks built on a reading carry `ex.basedOn` (its title). Both already appear in the item's instruction or prompt, so nothing breaks if they are ignored; a link to the text in Immersion would be a nice touch.
