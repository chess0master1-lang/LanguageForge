# Speaking: what the app does, and what was tested and left out

The standard is `scripts/report/readiness.mjs` (docs/READINESS.md). This file records the Speaking Studio and one negative result.

## Speaking Studio (`#/speaking/<course>`, every living-language course)

- **Interview**: real questions from the course's own sentences and dialogues, heard before they are seen, answered against the clock. Courses with too few questions are topped up with English cues.
- **Live dialogue**: either part of an authored dialogue, from meaning only.
- **Say it three times**: the same talk with less time each round (4/3/2).
- **Match the melody**: pitch, pace and pauses beside a bundled native recording. Tatoeba's server does not let other sites read its audio, so those recordings can be played but not compared.
- **Talk with a person**: a 30-minute session plan.

Speaking lessons and the daily lesson also ask such questions. The optional AI partner has a hands-free voice mode where the device has a voice and a recogniser.

## No automatic sound-by-sound score

Tested 7 December 2026: wav2vec2-lv-60-espeak-cv-ft (Apache-2.0, int8 ONNX), 25 FLEURS dev sentences per language, each read by two native speakers. Share of sounds on which the two readings disagreed, and the same after a fifth of one reading's sounds were replaced at random:

| Language | Native against native | With a fifth of sounds wrong |
|---|---|---|
| Spanish | 24% | 39% |
| Russian | 33% | 45% |
| Swahili | 40% | 54% |
| Hindi | 43% | 56% |
| Vietnamese | 67% | 74% |

The ranges overlap, so it would mark native speakers wrong. It is not in the app. Test any other model the same way first (script: LanguageForge-data/phoneme-eval/eval.py).
