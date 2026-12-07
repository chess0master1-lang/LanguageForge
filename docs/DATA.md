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
| Reading packs (B1–C1), professionally translated sentences | [FLORES-200](https://github.com/facebookresearch/flores) dev/devtest and [NLLB-Seed](https://github.com/facebookresearch/flores/tree/main/nllb_seed) (NLLB Team, Meta AI, 2022) | **CC BY-SA 4.0**; packs are shared under the same licence; source line per sentence | `data/packs/flo_*.json`, `data/packs/seed_*.json` |
| Listening packs: 60 native-speaker recordings per language with transcript and English (97 courses) | [FLEURS](https://huggingface.co/datasets/google/fleurs) test split (Google, 2022), re-encoded to 16 kHz mono 20 kbit/s MP3 | **CC BY 4.0**; reader and licence stored per clip | `data/packs/lis_*.json`, `data/audio/fleurs/` |
| Nigerian Pidgin spoken corpus (7,878 sentences with English, A1–C1) | [UD_Naija-NSC](https://github.com/UniversalDependencies/UD_Naija-NSC) (NaijaSynCor project, Universal Dependencies) | **CC BY-SA 4.0**; sent_id kept per sentence | `data/packs/ud_pcm.json` |
| Breton treebank sentences (841, with English, A1–C1) | [UD_Breton-KEB](https://github.com/UniversalDependencies/UD_Breton-KEB) (Tyers & Ravishankar) | **CC BY-SA 4.0**; sent_id kept per sentence | `data/packs/ud_br.json` |
| Storybook sentences with English (ta ml kn fa ur ko tl), narrated pages for fa ur ko tl | [Pratham Books](https://github.com/global-asp/pb-source), [African Storybook](https://github.com/global-asp/asp-source), [Global ASP](https://github.com/global-asp/global-asp); recordings [gsn-audio](https://gitlab.com/global-asp/gsn-audio), [gasp-audio](https://github.com/global-asp/gasp-audio) | **CC BY** (4.0; African Storybook 3.0 or 4.0) or public domain; CC BY-NC stories excluded; author, translator and narrator on each row |
| Dictation: 60 native recordings each, transcript only (Sesotho, Setswana, Sinhala, Sundanese, Basque) | [OpenSLR](https://www.openslr.org) SLR32, SLR30, SLR44, SLR76 (Google crowdsourced speech) | **CC BY-SA 4.0**; speaker and resource stored per clip | `data/packs/slr_*.json`, `data/audio/openslr/` |
| Short A1 sentences added to the Nepali (22) and Afrikaans (18) dictation packs | [OpenSLR SLR54](https://www.openslr.org/54/) (Google) and the [NCHLT Afrikaans Speech Corpus](https://repo.sadilar.org) (CSIR Meraka Institute, SADiLaR) | **CC BY-SA 4.0** and **CC BY 3.0**; speaker and source stored per clip; sentences chosen by hand, awaiting native-speaker review | `scripts/listening/append_picks.py` |
| Dictation for Swahili and Hausa (A1–B1), and 46 more A1–A2 clips for isiXhosa | [WAXAL](https://huggingface.co/datasets/google/WaxalNLP) read speech (Google Research with Makerere University, Media Trust, Loud and Clear); [OpenSLR SLR32](https://www.openslr.org/32/) | **CC BY-SA 4.0**; speaker and source stored per clip; silence at the ends of WAXAL clips removed; sentences chosen by hand, awaiting native-speaker review | `scripts/listening/build_waxal.py`, `append_picks.py` |
| Dictation for Irish and Slovenian (A1–B1), one studio voice each | [Living Audio Dataset](https://github.com/Idlak/Living-Audio-Dataset) (Idlak project, Trinity College Dublin; script by Gaois, DCU); [Artur 1.0](http://hdl.handle.net/11356/1776) studio speech (CLARIN.SI) | **Apache-2.0** (Irish), **CC BY-SA 4.0** (Slovenian); sentences chosen by hand, capitals and final stops added, silence at the ends removed, awaiting native-speaker review; recordings Artur itself rejected are not used | `scripts/listening/build_studio.py`, `studio_picks.json` |
| Dictation for Bulgarian, Romanian, Slovak and Lithuanian (A1–B1), one voice each | [OHF-Voice voice datasets](https://github.com/OHF-Voice/voice-datasets) (Open Home Foundation and Nabu Casa; voices Dimitar, Mihai, Lili); [LIEPA speech](https://huggingface.co/datasets/meldynamics/liepa-tts) (Vilnius University and the LIEPA project; edition by MEL DYNAMICS; voice Regina; doi 10.5755/j01.sal.0.28.15130) | **CC0** (Bulgarian, Romanian, Slovak), **CC BY 4.0** (Lithuanian); sentences chosen by hand, punctuation and capitals added to the Lithuanian ones, silence at the ends removed, awaiting native-speaker review | `scripts/listening/build_studio.py`, `studio_picks.json` |
| Dictation for Uzbek (A1–B1), several volunteer readers | [Uzbek Speech Corpus](https://issai.nu.edu.kz/uzbek-asr/) (ISSAI, Nazarbayev University, and TUIT; doi 10.48342/drss-8q87) | **CC BY 4.0**; only its phrasebook sentences, chosen by hand, loudness evened and silence at the ends removed; reader numbers left out; levels awaiting native-speaker review | `scripts/listening/build_studio.py`, `studio_picks.json` |
| Uyghur dictation (builder ready, pack not yet built): 60 native recordings, transcript only | [THUYG-20](https://www.openslr.org/22/) (OpenSLR SLR22; CSLT, Tsinghua University & Xinjiang University); transcripts converted from the corpus’s ASCII letter code to Uyghur Arabic script with its own letter table | **Apache 2.0** | `data/packs/slr_ug.json`, `data/audio/openslr/ug/` |
| Word recordings for core words | [Lingua Libre](https://lingualibre.org) on Wikimedia Commons (transcoded MP3s) | Per file **CC0 / CC BY / CC BY-SA**, checked on Commons; speaker and licence stored per word | `data/audio/ll/` |
| English → language dictionary for every course (6,000 English entries, up to 3 words each) | English Wiktionary translation tables and the course’s core-word meanings (kaikki.org / wiktextract) | **CC BY-SA 4.0** and GFDL | `data/dict/*.json` (scripts/vocab/build_dict.py) |
| Graded reading passages (3–8 consecutive FLORES sentences of one article, with English; 190 languages) | FLORES-200 regrouped by source article using its metadata | **CC BY-SA 4.0** | `data/texts/*.json` (scripts/corpus/build_texts.py) |
| Pattern units (real sentences grouped by grammatical pattern via English cue words; 162 courses) | The course’s own sentence packs (Tatoeba, FLORES, NLLB-Seed, UD); each sentence keeps its source line | Per sentence, as in its pack | `data/patterns/*.json` (scripts/corpus/build_patterns.py) |
| “How the language works” profile unit (word order, gender, case, tense, negation, questions, sounds…) for 235 languages | [WALS Online](https://wals.info) (Dryer & Haspelmath 2013) and [Grambank](https://grambank.clld.org) (Skirgård et al. 2023), CLDF tables, matched by Glottocode | **CC BY 4.0** | `data/profile/*.json` (scripts/curriculum/build_profile.py) |
| Topic vocabulary units (numbers, family, food … argument, formal; 23 topics × levels) | English topic lists → the course dictionary (Wiktionary translation tables and core-word meanings) → example sentences from the packs | **CC BY-SA 4.0** | `data/topics/*.json` (scripts/curriculum/build_topics.py) |
| Inflection (“Forms”) units: Wiktionary paradigm tables of frequent verbs, nouns, adjectives, pronouns | English Wiktionary `forms` with tags, via kaikki.org, for headwords among the course’s core words | **CC BY-SA 4.0** and GFDL | `data/paradigms/*.json` (scripts/vocab/extract_forms.py → scripts/curriculum/build_paradigms.py) |
| “Sounds” units: IPA of the 48 most frequent words with read-the-transcription drills | English Wiktionary `sounds` (IPA with region tags), via kaikki.org | **CC BY-SA 4.0** and GFDL | `data/pronunciation/*.json` (scripts/vocab/extract_ipa.py → scripts/curriculum/build_sounds.py) |
| Reading comprehension: FLORES passages with four-option questions written in the language, 113 languages (~900 questions each) | [Belebele](https://huggingface.co/datasets/facebook/belebele) (Bandarkar et al., Meta AI, 2023) | **CC BY-SA 4.0** | `data/belebele/*.json` (scripts/corpus/build_belebele.py) |
| Everyday requests by situation (alarms, weather, transport, ordering food…) with English, 50 languages | [MASSIVE 1.1](https://github.com/alexa/massive) (FitzGerald et al., Amazon, 2022), localised by native speakers; annotator grammar score ≥ 3 | **CC BY 4.0** | `data/everyday/*.json` (scripts/corpus/build_massive.py) |
| Core vocabulary (up to 5,000 words per course) — meanings | English Wiktionary via [kaikki.org](https://kaikki.org) (wiktextract): entries and translation tables | **CC BY-SA 4.0** and GFDL | `data/vocab/*.json` |
| Core vocabulary — meanings for thinly covered languages | [PanLex](https://panlex.org) (Hugging Face mirror `cointegrated/panlex-meanings`) | **CC0 1.0** | `data/vocab/*.json` |
| Core vocabulary — South African languages | Autshumato Multilingual Word and Phrase Translations (CTexT, North-West University, via SADiLaR) | **CC BY 2.5 South Africa** | `data/vocab/*.json` |
| Core vocabulary — Toki Pona | [sona Linku](https://github.com/lipu-linku/sona) English definitions | **CC BY-SA 4.0** | `data/vocab/tok.json` |
| Core vocabulary — Nigerian Pidgin words no open dictionary covers | Authored for LanguageForge, **awaiting native-speaker review** | Project content | `scripts/vocab/authored/pcm.tsv` → `data/vocab/pcm.json` |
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
