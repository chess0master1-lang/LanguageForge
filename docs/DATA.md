# Data sources and licences

LanguageForge only ships original content or openly licensed data, with attribution.

## Bundled

| Data | Source | Licence | Where |
|---|---|---|---|
| Authored courses (vocabulary, grammar, dialogues, stories) | Written for LanguageForge | Project content | `js/data/courses/` |
| Sentence packs for 296 languages | [Tatoeba](https://tatoeba.org) per-language exports of 2026-11-28 (sentences + English links) | **CC BY 2.0 FR** — sentences by Tatoeba contributors | `data/packs/*.json` |
| Coptic sentence packs (Bohairic 3,496 · Sahidic 4,000 sentences) with English translations, morpheme segmentation, lemmas and POS | [Coptic SCRIPTORIUM](https://copticscriptorium.org) corpora (GitHub `CopticScriptorium/corpora`) | Per text: **CC BY 4.0**, **CC BY-SA** (3.0/4.0), or public-domain text with CC BY 4.0 annotations. **Excluded:** Sahidica NT (academic use only), CC BY-NC texts, texts without a licence. Source text, sentence ID and licence are stored with every sentence. | `data/packs/cop_boh.json`, `data/packs/cop_sah.json` |
| Scripture packs, verse-aligned with the Berean Standard Bible (English, **CC0**) | [scrollmapper/bible_databases](https://github.com/scrollmapper/bible_databases) CSVs | Westminster Leningrad Codex (Hebrew), Peshitta (Syriac), Clementine Vulgate (Latin), Wulfila (Gothic), Elizabeth Bible (Church Slavonic): **public domain**; STEPBible Statistical Restoration GNT (Koine Greek): **CC BY 4.0**. Excluded: Byzantine text and Textus Receptus (CC BY-NC-SA). Reference and licence stored per verse. | `data/packs/bib_*.json` |
| Glottocodes, language families, countries | [Glottolog](https://glottolog.org) languoid table (2025 release) | **CC BY 4.0** — Hammarström, Forkel, Haspelmath & Bank, *Glottolog*, Max Planck Institute for Evolutionary Anthropology | `js/data/glotto.js` |
| Language names, ISO 639-1 equivalents, language type | [SIL ISO 639-3 code table](https://iso639-3.sil.org) | Free to use per SIL terms | `js/data/pack-index.js` |

Each sentence keeps its Tatoeba ID (`s[i][0]`), so attribution to the individual sentence page (`https://tatoeba.org/sentences/show/<id>`) is always possible.

**Difficulty bands (A1–C1) in packs are automatic estimates** from sentence length and corpus word-frequency rank — not expert levelling.

## Linked, not bundled (fetched at runtime)

| Data | Source | Licence |
|---|---|---|
| Native-speaker sentence audio | Tatoeba audio (`https://tatoeba.org/audio/download/<id>`) | Per recording — the contributor and licence (e.g. CC BY 4.0, CC BY-NC 4.0, CC BY-NC-ND 3.0) are stored with each sentence and shown in the app. Recordings without a stated licence are not used. |
| Authentic reading (Advanced Lab) | Wikipedia via the MediaWiki API | CC BY-SA 4.0 — each article links to its source |
| Dictionary look-ups | Wiktionary REST API | CC BY-SA 4.0 — each definition links to its entry |

## Rebuilding packs

```powershell
python -I scripts/tatoeba/build_packs.py <download_dir> data/packs
python -I scripts/tatoeba/make_index.py <download_dir>/iso6393.tab
```

`<download_dir>` must contain `sent/`, `links/`, `audio/` (Tatoeba per-language exports), `counts.tsv` and `iso6393.tab`; see the header of `build_packs.py`.
