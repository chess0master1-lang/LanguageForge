# LanguageForge vs Rosetta Stone and Duolingo (premium tiers): an honest audit

Last reviewed: 2026-11-29. This compares what LanguageForge actually ships against what those products publicly offer. No claims below are about their internal data.

**Short answer: LanguageForge does not beat them in every aspect for every language.** It is ahead in several areas, level in some, and behind in a few that need paid recordings, trained speech models or human authors. These are listed so nobody is misled.

## Where LanguageForge is ahead

| Area | LanguageForge |
|---|---|
| Language coverage | 313 studiable languages and varieties (living, classical, liturgical, endangered), including Coptic (Bohairic and Sahidic), Classical Syriac, Gothic, Church Slavonic, Biblical Hebrew and Koine Greek. Rosetta Stone lists about 25, Duolingo about 40. |
| Several languages at once | Daily minutes are split across every language you study, with a warning when you spread yourself too thin. |
| Price and privacy | Free, no ads, no account. Progress stays on your device. Works offline as a PWA. |
| Answer feedback | The checker aligns your answer word by word and names the error: wrong verb form, article, word order, missing or extra word, accent, typo, negation. Optional pronouns are accepted in pro-drop languages. English answers are graded on meaning, so paraphrases are accepted. |
| Adaptive lessons | Each lesson re-queues missed items, adds a targeted block for your most frequent recent error type, introduces real sentences i+1 (one new word at a time, most frequent first), reduces new material when reviews pile up, and ends with a harder retrieval of the day's new items. |
| Scheduling | FSRS-4.5, a modern spaced-repetition algorithm. |
| Transparency | Every sentence shows its source and licence. Course tiers and the highest level with graded material ("Material to C1") are stated per language. Sentence difficulty bands are labelled as estimates. |
| Advanced learners | Wikipedia reading, Wiktionary lookups, C-tests, grammar reference and corpus tools (frequency lists, concordance) for B2 and above. |
| Time to next level | A plain estimate per language ("A1 → A2 = N days at M min/day") from published guided-learning-hour figures. |

## Where it is level or partly behind

| Area | Gap |
|---|---|
| Structured, authored curricula | Full hand-built courses exist for the major languages, some reaching C1. Most others are sentence courses built from Tatoeba with estimated bands. They are real, human-translated sentences, but they have not been reviewed by a teacher the way commercial courses are. |
| Gamification | Streaks, XP and achievements exist. There are no leagues, friends or social features, by design, because no data leaves the device. |
| AI conversation | Optional. It needs your own API key, whereas Duolingo Max includes it in the subscription. Without a key, conversation practice uses scripted dialogues. |

## Where it is behind

| Area | Why it cannot be closed honestly right now |
|---|---|
| Native audio for every item | Native recordings come from Tatoeba, with a licence per recording. They cover only part of the sentences in some languages and none in many. Everything else uses the device's text-to-speech, which is missing or poor for many languages. Professional voice talent costs money. |
| Pronunciation scoring | Rosetta Stone's TruAccent and Duolingo's speech grading use trained acoustic models. LanguageForge compares the browser's speech-recognition transcript with the target, which is only available in some browsers and languages. |
| Expert review of every course | Commercial courses are written and tested by paid teams. Producing reviewed C1–C2 material for 300+ languages needs human experts and licensed texts. |
| Native mobile apps | LanguageForge is an installable PWA. It works on iPhone and Android, but it is not a native app. |

## What would close the remaining gaps

1. Licensed or volunteer native recordings, per language, with a licence on each.
2. An open, on-device speech model (for example a Whisper-class model run in WebAssembly) for pronunciation feedback without a server.
3. Teacher review of the sentence-course bands and authored units, language by language.
4. More openly licensed graded readers and dialogues at B2–C2.
