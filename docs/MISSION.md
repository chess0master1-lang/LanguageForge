# LanguageForge mission

This file is the standing instruction for every development session. Read it before doing anything else. The
**Ultimate mission directive** (2 December 2026) below supersedes earlier priorities wherever they conflict; the
earlier directives that follow it remain in force where they do not.

## Ultimate objective: zero to C1, research and reuse first (owner, 22 December 2026) — active; every session and agent inherits it

- **A complete beginner with no knowledge of a language reaches genuine C1 in as many languages as possible, and C2 in select ones, with
  LanguageForge as the primary platform.** Every decision serves this. The success metric is a learner who functions independently, confidently,
  spontaneously and accurately, not coverage, XP or lesson counts. Duolingo is the reference for efficiency and experience, never the ceiling.
- Road: Pre-A1 (sounds, script, first words), A1, A2, B1, B2, C1, C2. Hints and game elements fade as the learner rises; from B2 the work is
  authentic: unscripted talk, native-speed listening, literature, debate, essays with corrections, presentations, humour and implied meaning,
  professional and academic situations, summaries, instruction in the target language.
- Order of building: reuse what LanguageForge has, then what is on the owner's PC, then mature open-source libraries, then adapted components;
  custom code only for what is left. Licences, attribution and security are checked first (docs/DEPENDENCIES.md).
- Clean room: study only public behaviour of other apps; no private endpoints, no bypassed limits, none of their code, courses, art or audio.
  Mark findings as documented, observed or inferred. Our identity stays our own.
- The learner model keeps skills apart: knowing a word's meaning is not saying, spelling, hearing or using it. Every wrong answer can be explained,
  questioned and practised again. No energy, ads, paywalls or waiting. Dialects are separate targets and never mixed silently.
- No level is shown for finished lessons or XP: only unseen, delayed, per-skill assessment, worded as an estimate and never as certification.
- Local models: optional, free, one at a time, never against the owner's running work; deterministic checks first; generated teaching is validated.
- Living documents: state and next session docs/CHECKPOINT.md; feature matrix docs/COMPARISON.md; research docs/RESEARCH_FINDINGS.md; queue
  docs/BACKLOG.md; dependencies docs/DEPENDENCIES.md; test results docs/PROGRESS.md. Do not create second copies.
- Speaking first (below) still decides which gap closes first. Interface and engagement work is allowed again where it helps people learn.

## Educational re-evaluation, speaking first (owner, 7 December 2026) — active; governs before everything below

- The question for every language: could someone who knows nothing, using only LanguageForge, realistically reach advanced
  fluency in speaking, listening, reading and writing? Filled cells, passing tests, unit and word counts do not answer it.
- **Speaking is the first priority**: original sentences, unexpected questions, extended unscripted conversation, repair,
  opinions, pronunciation, rhythm and intonation, at every level from A0 to C1, then C2. A prompt, a sentence read aloud, a
  repeated recording, a transcription, a prerecorded dialogue, a self-rating or a model answer is not by itself speaking education.
- A language is comprehensive only when speaking, listening, reading and writing each pass on their own in
  `scripts/report/readiness.mjs` (docs/READINESS.md). Strong reading never makes up for weak speaking. Withdraw the designation
  where it fails; keep the content. Five genuinely comprehensive languages are worth more than a hundred filled matrices.
- Report apart: structural coverage, instructional depth, speaking readiness, comprehensive readiness, technical validation,
  linguistic review, independent assessment, human outcomes.
- Catalogue expansion, cosmetics, gamification and secondary features wait until the framework can give this education.
- Free conversation partner, pronunciation feedback and speech models are used only where measured good enough for that language
  (data/speech-support.json), must work on an iPhone, cost nothing, and say plainly where they are missing. No invented scores.
- Oral examinations use unseen situations; what software cannot judge, a person does (js/data/oral.js).
- Historical, liturgical and sign languages get adapted requirements, never invented modern conversation.

## Project Omega Phase II (owner, 6 December 2026, evening) — active; supplements Project Omega below

- The loop: read docs/CHECKPOINT.md, take the highest-value task, build, validate, commit, publish, checkpoint, take the next. A
  finished task, language, test run, release or report is not a stopping point. Stop only for the owner, a real usage, permission or
  legal limit, or no independent work left; then leave exact continuation notes. Never claim work continues after a session ends.
- Finish whole languages first. Milestones are counted on the DEPTH standard (25, 30, 40, 50, 75, 100, 150, 200, … 1,000+);
  structural coverage, depth, technical validation, linguistic review, assessment validity and learner outcomes stay separate.
- Meeting a count is not enough: explanations must teach, tasks must need original language, levels follow real demands, not length.
- Beginner drills carry no slurs, obscenity or explicit words; advanced, labelled, optional teaching about them is allowed.
- Agents save partial work; recover it before restarting. Search for further legitimate sources per gap; one blocked source never
  stops the rest. Then C2, the near-native pathway and the benchmark against Duolingo and Rosetta Stone, claims only with evidence.
- data/progress.json is the machine-readable progress record (scripts/report/progress.mjs). 200 GB ceiling, no mandatory costs.

## Project Omega (owner, 6 December 2026) — permanent execution mandate, active until completed or stopped by the owner

Confirms and extends the 5 December directive below; condensed from the owner's text.

1. **Never stop at a milestone.** A commit, a passing suite, a finished language or a report returns to the loop: load state
   → rank gaps → source → author → validate → test → integrate → registry → checkpoint → next. Stop only for an owner
   instruction, a usage or technical limit, or a missing permission with no independent work left. Never claim background
   activity that is not happening; never work around limits, gates or access controls.
2. **Vertical completion first.** Finish whole languages, nearest first; 25 → 50 → 75 → 100 → 150 → 200 → 250 → 300 → the
   catalogue → 500 → 750 → 1,000+. Shared work only when it serves named languages. No new metrics in place of fixing gaps.
3. **Six separate measures, one definition each, never merged:**
   structural coverage (`data/registry.json` `matrix.complete`: every level × skill cell has instruction, practice and
   assessment); substantive depth (`data/depth.json` `deep`: every A1–C1 level meets every quantity of
   `scripts/report/depth.mjs`; quantities are necessary, not proof of quality); technical validation (test suite and
   `docs/SIMULATION.md`); linguistic review (qualified native reviewers; none yet); assessment validity (exam results
   checked against external measures; none yet); learner outcomes (real learners, independently assessed; none yet).
4. **Report education first:** languages structurally complete, substantively deep, C2, near-native, reviewed; then what
   changed for learners, remaining blockers, and whether work is local, committed, pushed or live.
5. **Sources are not limited to what is here.** Research each language; judge a source by whether it teaches (a clip that
   passes a length estimate but is a text fragment is not beginner listening). Log rejected sources in `docs/BLOCKERS.md`.
6. **C2 and the near-native academy** stay in scope after the C1 foundation; the competitive benchmark against Duolingo
   (Super, Max) and Rosetta Stone must rest on current evidence.
7. **Publish** validated commits to GitHub; a local commit is not visible to learners. The site must fit GitHub Pages
   (1 GB): `scripts/deploy/build_site.mjs`.

## Absolute mastery and autonomous execution directive (owner, 5 December 2026) — the governing directive

Supersedes earlier directives where they conflict (user data, security and legal duties preserved). Condensed faithfully
from the owner's text; every clause below is a requirement.

1. **Mission.** A comprehensive language-education ecosystem: from zero knowledge to genuine proficiency and, ultimately,
   near-native mastery, with no textbook or other platform needed. Immediate target: comprehensive A0–C1 in every language
   with reliable resources; next: C2 for major and supportable languages; then an internal near-native mastery pathway
   (never presented as a CEFR level). Never guarantee outcomes.
2. **Success is not** catalogue size, record counts, imported sentences, dictionaries, level tabs, a chatbot, tests passing
   or a filled matrix. Explanations must teach, exercises must develop the skill, assessments must give credible
   independent evidence. A course missing depth in any skill is incomplete; never lower the meaning of completion.
3. **Recovery and resumability.** Interruptions pause work, never reset it: verify state, recover agent outputs, gate
   and integrate valid work, restart only unfinished work, rebuild only what is needed. Keep a durable task queue
   (`data/tasks.json`: stable id, language, levels, skill, gap, sources, state pending/active/interrupted/awaiting
   validation/validation failed/blocked/integrated/completed, worker, next action). Workers save incremental output;
   bounded retries; integrate each success as it lands.
4. **Execution.** Finish whole languages vertically (nearest first, in parallel) while fixing shared bottlenecks
   horizontally only when they serve named languages. Milestones 5→10→25→50→100→200→all→500→750→1,000+ are not stops.
   Size agent batches by measured throughput (nine at once exhausted the limit on 4 Dec; three at a time now).
5. **Levels.** A0 = absolute zero (script direction and units, sound–symbol, basic phonetics, survival phrases, numbers,
   first sentences, listening discrimination), adapted per language. A1–A2 production from the start, not recognition
   only; targeted remediation after failed tests. B1–B2: extended speaking and multi-paragraph reading/writing,
   repair and reformulation strategies, varied speakers, register and idiom. C1: demanding texts and recordings that
   need interpretation, extended discourse (debates, presentations, negotiations; essays, reports, proposals), detailed
   feedback. Difficulty is never set by length or rarity alone.
6. **Skills.** Speaking: progressive reduction of scaffolding; honest per-language assessment of speech recognition;
   no confidence score presented as a pronunciation score. Listening: beyond dictation — main idea, detail, inference,
   tone, relations, summary, response; multiple speakers and genres; language-aware difficulty estimation; substantial
   reserved assessment audio. Reading: decoding to authentic literacy; coherent passages, not adjacent corpus lines;
   intensive and extensive reading with lookup. Writing: original expression with instruction first, models that are
   not the only right answer, feedback that explains, revision, recurring-error tracking; no claim that keyword matching
   measures advanced writing. Grammar: a sourced language-specific inventory with prerequisites. Vocabulary: breadth and
   depth, productive use, distinct lexemes counted honestly. Pronunciation: a continuous pathway (contrasts, stress,
   tone, intonation, connected speech, optional target accents). Culture/register/pragmatics: sourced, non-homogeneous,
   assessed by production and interpretation, not only multiple choice.
7. **Learning experience.** Teach before testing, measured functionally; prerequisite graph with remediation; unlimited
   adaptive practice without unverified generated claims; diagnostics and realistic personalised schedules.
8. **Resources.** Use every legitimate source (Wiktionary, Tatoeba, OPUS, UD, Common Voice, OpenSLR, WALS, Grambank,
   Gutenberg, open textbooks, university and government courses, language-specific archives); verify licences, keep
   provenance; YouTube embedded or linked with real learning activities, never downloaded; record blockers needing the
   owner and continue elsewhere. Storage ceiling 200 GB (a maximum, not a target); phones never download everything;
   no mandatory paid services.
9. **Factory.** Inventory → progression → audit gaps → evidence → author → validate → integrate → test journey →
   re-audit, until complete. Never translate an English curriculum wholesale; flag thin evidence for review.
   Remove arbitrary architectural limits only where they block education; preserve learner data.
10. **Standards and assessment.** Keep the strict matrix and the depth audit (`scripts/report/depth.mjs`); count
    authored, generated, authentic, practice and assessment material separately; detect near-duplicates. Independent
    exams on unseen material with skill-specific rubrics; internal certificates labelled internal. Test real journeys
    (fresh profile, A0 upward, desktop and iPhone); simulations are not learning evidence.
11. **Classification and reporting.** Separate resource availability, structural coverage, substantive completeness,
    technical validation, linguistic review, assessment validity and learner outcomes. Report completed languages,
    remaining gaps by language and skill, next-nearest languages; a passing depth block is not a complete course.
    Maintain per-language completion dossiers generated from the registry and audits (`docs/dossiers/<id>.md`).
12. **Beyond.** 1,000+ pathways including dialects and historical/liturgical languages with appropriate frameworks; no
    invented material for low-resource languages; C2 and mastery pathways after the C1 foundation; an honest, sourced
    competitive benchmark against Duolingo (incl. premium) and Rosetta Stone; usability work when it affects learning.
13. **Authority.** Proceed without routine confirmation; ask only for terms, credentials, expenses, human review or
    consequential out-of-scope decisions. Spend resources on implementation, not restating the mission.

## A0–C1 completion directive (owner, 2 December 2026, night; reaffirmed 4 December 2026)

**4 December 2026 — Complete languages now.** The primary performance metric is the number of languages whose whole
A0–C1 pathway satisfies the strengthened level-by-skill audit (`node scripts/report/registry.mjs`, `matrix.complete`),
not exercise or lesson counts. Milestones 5 → 10 → 25 → 50 → 100 → 200 → every language that can support C1 → 500 → 750
→ 1,000+ are progression marks, never stopping points. Complete the languages nearest to the standard first (reliable
resources permitting), make them reference curricula, replicate the architecture. A blocker on one language or one
competency (Common Voice terms, native review, a failed agent) never halts the rest: work the other languages and skills
in parallel. Use the internet for legitimate open resources (dictionaries, grammars, open textbooks, recordings, corpora,
open models) when the repository's data is insufficient; respect licences; zero mandatory cost; ≤200 GB. Test whole
learner journeys in the real app (including mobile), keeping curriculum completeness, technical validation, linguistic
review, assessment validity and demonstrated human outcomes as separate classifications. No cosmetic work, redesigns or
secondary features until pathways are complete. Implement, complete, validate, repeat; do not stop at a milestone.


Immediate priority: every language with sufficient reliable resources gets a comprehensive, uninterrupted pathway from
zero knowledge to genuine C1, across all skills. C1 is the minimum target wherever realistically achievable; C2 and
near-native mastery remain the ultimate objectives.

- **Levels:** A0 (absolute beginner: script, sounds, survival phrases), A1, A2, B1, B2, C1 — every one, in order.
- **Skills at every level:** speaking and spontaneous conversation; listening and native-speed comprehension; reading;
  writing and original composition; grammar, syntax and morphology; vocabulary, idioms and expressions; pronunciation,
  accent, rhythm and intonation; cultural understanding and natural communication; formal, informal, academic and
  professional registers where appropriate. Instruction, guided practice, independent practice and assessment for each.
- **Never assume untaught knowledge:** a learner must never meet something the app has not taught or given the chance
  to master.
- **Per-language procedure:** audit every level and skill; identify every missing competency; acquire legitimate
  resources; author instruction; provide practice; build independent assessments; test the whole A0–C1 path in the app;
  fix every deficiency; validate accuracy and coverage; repeat until rigorous completion requirements are met.
- **Not complete** because of C1 lessons, exercise counts, a dictionary or passing tests. Strong reading with weak
  speaking, rich vocabulary with weak grammar, or advanced lessons without beginner instruction are all incomplete.
- **Order:** first complete A0–C1 for every existing language with sufficient resources (not only majors); then expand
  toward 1,000+ languages while extending majors and well-documented languages to C2 and near-native. Preserve existing
  advanced content. For thinly documented languages, exhaust alternatives, state the limits, and give the highest
  reliable coverage possible.
- **Unchanged:** no weakened audits, no fabricated linguistic information, no inflated statistics; software validation,
  curriculum completeness, linguistic review and human proficiency stay separate; storage up to 200 GB; parallel agents,
  automated production, persistent queues; checkpoint and resume; no unrelated features.

## Ultimate mission directive (owner, 2 December 2026)

**1. Objective.** LanguageForge is to be the most comprehensive, effective and educationally complete language-learning
platform possible: a complete language-education ecosystem. A user creates an account, picks virtually any language,
starts from zero and progresses toward genuine near-native mastery with LanguageForge as the sole platform, in speaking,
listening, reading, writing, pronunciation, vocabulary, grammar, cultural understanding and natural communication.
C1 is not the final objective; C2 is not necessarily the final objective; complete mastery is. LanguageForge must
substantially outperform Duolingo, Super Duolingo, Duolingo Max and Rosetta Stone Premium in every meaningful aspect:
identify their weaknesses and build superior alternatives.

**2. No artificial limitations.** If unit numbering, lesson schemas, data structures, the authoring pipeline, the
assessment system or any component restricts the educational mission or cannot scale to thousands of languages,
redesign or replace it. Preserve existing user data, working features and unrelated projects while restructuring.

**3. Resources.** Use the internet and public knowledge extensively: complete dictionaries, reference grammars,
textbooks, university and government courses, OER, public-domain literature, linguistic research, native recordings,
speech and pronunciation datasets, phonetic and morphological databases, corpora, frequency dictionaries, educational
video, podcasts, audiobooks, authentic media, graded readers, exam-preparation material, open translation, speech and
language models, and language-specific archives. Investigate individual languages and dialects, not only multilingual
databases. When one resource fails, find alternatives; do not conclude impossibility after a first failure. Respect
copyright, licences, access restrictions, privacy and platform terms; link or embed where redistribution is not
permitted.

**4. Storage.** Ceiling raised to **200 GB** total (models, databases, downloads, caches and temporary files included).
It is a ceiling, not a target: keep the footprint as low as reasonably achievable without compromising the mission
(compression, deduplication, quantization, shared resources, optional language packs, efficient databases, authorised
streaming, dynamic generation). The app stays free with no mandatory paid APIs or services. An iPhone user is never
required to download the whole library.

**5. Coverage.** At least 1,000 languages and dialects wherever reliable resources exist, with no arbitrary upper limit
(1,500 or more if achievable): major, regional, minority, dialects, historical, endangered, Indigenous and liturgical.
Instruction follows each language's own writing system, phonology, morphology, syntax, vocabulary, dialects, cultural
conventions, registers, pronunciation, idiom and (where relevant) history; never a translated English curriculum.
Historical and liturgical languages get the most complete evidence-based pathway, without invented modern conversation.
A catalogue entry is not language support.

**6. Progression.** A0, A1, A2, B1, B2, C1, C2, then **Native-like Mastery**: an internal pathway beyond CEFR (never
presented as an official level, never promised as a guaranteed outcome) covering rhythm and intonation, accent
refinement, spontaneous conversation, thinking in the language, idiom, slang and colloquial speech, regional variation,
humour and sarcasm, implicature, cultural reference, social convention, professional and academic discourse, literary
comprehension, rhetoric, native-like writing and stylistic distinction.

**7. Everything needed for mastery** (language school, tutor, pronunciation coach, grammar academy, immersion platform,
dictionary, exam centre, personal assistant):
- *Speaking*: interactive conversation, role-play, spontaneous speech, storytelling, interviews, debates, presentations,
  everyday and professional communication, corrective feedback, pronunciation analysis, accent coaching, fluency
  measurement, phrasing correction. Learners regularly produce original language, not only repetition.
- *Listening*: clear beginner audio to native speed, multiple speakers, regional accents, dictation, interviews,
  podcasts, educational video, audiobooks, authentic media, fast informal speech.
- *Reading*: letters and first sentences to authentic advanced text (graded readers, stories, articles, essays,
  literature, academic and professional documents, argumentation) with contextual vocabulary, grammatical analysis,
  comprehension and interpretation.
- *Writing*: writing systems and handwriting, sentences, messages, journaling, formal correspondence, essays, creative,
  academic and professional writing, argumentation, style; feedback on grammar, vocabulary, clarity, naturalness,
  organisation, register and idiom.
- *Grammar*: language-specific academies teaching every significant concept progressively, including irregularities,
  exceptions, advanced constructions, contextual use and near-synonymous structures. Pattern collections are not grammar.
- *Vocabulary*: everyday, academic, professional, literary, colloquial and specialised; collocations, expressions,
  senses, synonyms and antonyms, word formation, idiom, register; prioritised by frequency, usefulness, goals and
  weaknesses.
- *Pronunciation*: the full sound system where documented: phonetics, minimal pairs, articulation, stress, rhythm,
  tone, intonation, connected speech, accent refinement, a selectable target accent where resources allow.
- *Culture*: references, etiquette, humour, politeness, social expectations, history, regional difference,
  conversational convention; no culture or dialect presented as monolithic.

**8. Efficiency.** Minimise the realistic time to mastery, not time in the app. Use evidence-informed methods (spaced
repetition, active recall, retrieval practice, comprehensible input, extensive reading, deliberate practice,
interleaving, corrective feedback, adaptive difficulty, task-based learning, progressive immersion, contextual learning,
mastery-based progression, phonetic discrimination, frequency-based instruction, productive practice) and a personal
learner model of what each learner knows, remembers, struggles with and should learn next. Keep optional diagnostics and
customisable paths; unlimited progress beyond daily goals; no forced repetition of mastered material; no unrealistic
timelines or overstated evidence.

**9. Competitors.** Recurring, documented comparison with Duolingo, Duolingo Max, Super Duolingo and Rosetta Stone
Premium (legitimate public information and authorised access) across curriculum completeness, languages, dialects,
teaching effectiveness, speaking, pronunciation feedback, listening, reading, writing, grammar, vocabulary, immersion,
personalisation, adaptivity, efficiency, engagement, motivation, accessibility, mobile, reliability, performance, ease
of use, progress tracking, assessment quality, certification preparation, retention and overall experience. Keep a
benchmark of behind, comparable and superior; every deficiency becomes a task. Counts of languages, units or features
never prove superiority; functionality, educational quality, usability testing and learner outcomes do.

**10. Autonomous production.** Use and improve the production infrastructure aggressively: resource discovery and
acquisition, knowledge extraction, curriculum construction, explanation authoring, lesson, exercise, conversation and
assessment generation, linguistic validation, auditing, missing-competency detection, targeted remediation. Use parallel
agents, batch processing, Codex, local models and deterministic algorithms; depend on no single model or method; bounded
retries and fallbacks for failing agents; stalled commands never halt development; production is resumable across
sessions. Generated content is grounded in language-specific evidence and validated.

**11. Quality control.** No fabricated rules, unreliable translations, misleading pronunciation guidance, wrong
assessments, meaningless exercises, broken resources, placeholders or inflated counts. Audit each language for
prerequisites, accuracy, progression, instruction before assessment, productive practice, vocabulary breadth and depth,
grammar completeness, speaking, listening, reading, writing, pronunciation, cultural accuracy, assessment reliability,
independent exam material, advanced depth and mobile function. Challenge the audits; never weaken a test because the app
fails it. Keep curriculum completeness, software function, linguistic validation, assessment validity and human outcomes
separate; build the infrastructure for native review and learner trials and document what is unverified.

**12. Complete journeys.** Test as a brand-new learner: fresh account, zero knowledge, every level, every kind of
activity and exam; find missing instruction, broken progressions, missing competencies and anything learned elsewhere;
fix them; repeat across diverse languages and then the whole catalogue, on desktop and mobile (iPhone-compatible).
Simulations are never presented as proof of fluency.

**13. Certification and real proficiency.** Prepare for recognised examinations where applicable (research the real
requirements); independent assessments on unfamiliar material and realistic tasks, each skill separately; advanced
evaluations of spontaneous speech, authentic listening, sophisticated reading, extended writing and natural expression;
blinded native-speaker evaluation where appropriate. Internal certificates are clearly labelled and never presented as
accredited.

**14. Persistence.** Keep this directive here and in the repository's agent instructions (CLAUDE.md, AGENTS.md); keep a
current backlog (docs/BACKLOG.md), competency registry (docs/REGISTRY.md, docs/COMPETENCIES.md), resource manifest
(docs/DATA.md), competitive benchmark (docs/COMPARISON.md), blocker registry (docs/BLOCKERS.md) and checkpoint
(docs/CHECKPOINT.md). Every session starts by identifying the most significant unresolved deficiency. Do not ask the
owner to choose between mandatory tasks; do not stop at a milestone or a commit; save an exact checkpoint if a session is
interrupted. Ask the owner only for credentials, permissions, money, human review or decisions outside these
capabilities.

**15. Priorities until comprehensive pathways exist:** (1) complete beginner-to-advanced curricula; (2) linguistic
accuracy and depth; (3) speaking, listening, reading and writing mastery; (4) advanced pronunciation and natural
communication; (5) independent proficiency assessment; (6) resource acquisition; (7) scalable language-specific
production; (8) personalised efficiency; (9) expansion toward 1,000+ languages; (10) near-native mastery pathways. Then
improve the rest of the platform to meet the competitive objectives, never neglecting usability, accessibility,
privacy, security and reliability.

**16. Success** is not a count of languages, lessons, sentences, tests or dictionaries, an interface or a chatbot. It is
a comprehensive, accurate, coherent, efficient pathway through which a person can pursue genuine mastery without another
platform filling essential gaps, substantially better than the leading competitors, with every reasonably addressable
deficiency resolved. Do not fabricate success, inflate progress or settle for superficial completeness; exhaust every
legitimate, feasible approach before declaring a requirement unachievable. Implement, test, improve, continue.

---

# Earlier directives (still in force where not superseded)

## Directive of 1 December 2026

## The one objective

A person who knows nothing of a language should be able to open LanguageForge, choose that language, and receive every
lesson, explanation, exercise, assessment and practice opportunity needed to reach genuine advanced ability in speaking,
listening, reading and writing — without textbooks, other apps, tutors or building their own curriculum. The target is
the standard of a recognised external C1 examination where one exists, and C2 for major languages.

Nothing else is more important. No cosmetic work, gamification, settings, redesigns or secondary features until the
core mission is fulfilled.

## Targets

- At least **200 languages** with pathways to C1 or an equivalent (the minimum milestone), aiming for **1,000+**.
- **C2 pathways** for major languages: English, Spanish, French, German, Italian, Portuguese, Mandarin, Japanese,
  Korean, Russian, Arabic, Hindi, Turkish, Persian, Dutch, Greek, Polish, Swedish, Norwegian, Danish, Ukrainian, Hebrew,
  Vietnamese, Thai, Indonesian.
- Serious support for dialects (Arabic varieties, Coptic dialects, Syriac, Aramaic, Kurdish…) and for historical,
  liturgical, endangered and Indigenous languages, adapted to the evidence that exists.
- Planning depth for a major language: A0 10 units / 100 lessons, A1 20/200, A2 30/300, B1 40/400, B2 50/500,
  C1 60/600, C2 70/700 — benchmarks against shallowness, never a licence to pad.

## Hard constraints

- No mandatory paid APIs, subscriptions or services.
- Total storage attributable to LanguageForge ≤ **200 GB** (hard ceiling, raised from 150 GB on 2 December 2026); aim as low as reasonably achievable.
- Full iPhone compatibility.
- No fabricated linguistic information; no placeholder content; no misleading proficiency claims.
- No unauthorised acquisition: verify licences and redistribution rights; YouTube is linked or embedded, never
  downloaded.
- Preserve user data.

## What “complete” means

A language is **not** complete because it is in the selector, has level tabs, a few hundred words, generated outlines,
a chatbot, video links, thousands of repetitive exercises, or passing tests. It is curriculum-complete only when it
offers a coherent, comprehensive, linguistically validated pathway covering every applicable competency through its
target level, each competency taught, practised, reinforced and independently assessed.

Status ladder for every language (see `docs/REGISTRY.md`, generated by `scripts/report/registry.mjs`):
not started → resources acquired → generated pathway (no authored lessons; a levelled sequence of generated units from
verified data) → curriculum under development → partially functional → curriculum complete →
technically validated → linguistically reviewed → educationally validated.
The last two require native speakers and real learners; software alone cannot grant them.

## The loop every session follows

1. Audit every language (`node scripts/report/registry.mjs`).
2. Identify the largest missing competencies.
3. Discover and acquire reliable free resources (verify licence first).
4. Implement the missing instruction.
5. Validate linguistic accuracy; flag what is unverified.
6. Test the complete progression (`node --test tests/`, the lesson sweep).
7. Record progress in `docs/PROGRESS.md` and this registry; commit.
8. Repeat from 1.

## Honesty rules

Report measured coverage, never “you can reach C1 here”. Distinguish curriculum completeness, technical testing,
linguistic validation and real-world effectiveness. When something cannot be done, write down what was tried, the
exact limitation and the remaining work.

## Standing authorization (owner, 1 December 2026, evening)

Every task that advances this mission is already authorized within the financial (free only), legal (verified
licences), storage (≤ 200 GB since 2 December; 0.7 GB used at the time, so quality is not to be sacrificed for a small footprint) and technical
constraints. Do not ask which task to do next; proceed from one milestone to the next, committing meaningful
improvements with passing regression tests, and resume unfinished work at the start of every session.

Order of execution:
1. Deepen the languages written to C1 that still have measured gaps until every applicable competency through C1 is covered.
2. Re-audit the languages classified as written to C1 with an audit that measures educational depth, not the presence of content.
3. Finish C2 pathways for every major language, including English.
4. Build beginner-to-C1 curricula for the languages that have only sentence packs and dictionaries.
5. Complete the languages not yet started.
6. Reconcile every registry discrepancy.
7. Expand beyond the current catalogue toward 1,000+ languages, acquiring legitimate resources.
8. Extend every language to the highest level its reliable resources support.
9. Complete speaking, listening, reading, writing, pronunciation, grammar and independent examination systems.
10. Audit, test, validate and correct, continuously.

Rules added: one inaccessible resource (for example Common Voice needing an account) must not halt work on other
languages; keep the list of genuine blockers that need the owner in `docs/BLOCKERS.md` and keep going. Challenge the
audit itself: passing software tests never shows that a person can reach C1, and a language is not complete because
the audit finds no gaps.

## Permanent authorization and execution priorities (owner, 2 December 2026)

Permanent authorization to proceed through every remaining milestone in docs/BACKLOG.md and this file without
requesting confirmation for routine development. Infrastructure is built; the primary performance metric from now on
is the number of genuinely comprehensive, validated beginner-to-C1 or C2 curricula. Immediate priorities, in order:

1. Resolve the B1–C2 instructional deficiencies in all 175 partially functional courses.
2. Complete comprehensive A0–C2 pathways for all 25 major languages.
3. Resolve missing beginner instruction, grammar explanations, dialogues and advanced material.
4. Fix insufficient reserved assessment material (including Classical Syriac).
5. Transform every resource-only language into a structured, comprehensive course.
6. Complete multilingual instruction so learners need not already understand English.
7. Resolve missing speaking, listening, pronunciation, reading and writing instruction.
8. Expand the catalogue toward 1,000+ languages wherever reliable resources exist.

Method: parallel agents (Codex CLI and Claude subagents), automated resource acquisition, batch processing and
validated model-assisted authoring. Never spend a session hand-authoring a few units when a reliable system can produce
hundreds; improve the factory only to resolve a demonstrated educational bottleneck. Research and acquire legitimate
material (open textbooks, dictionaries, university courses, grammars, educational video, literature, audio datasets,
linguistic research) whenever existing resources are insufficient. Expand the learner simulation to entire A0–C1/C2
journeys and verify, per language: prerequisite coverage, language-specific instruction, practice across all four
skills, progressive difficulty, advanced productive abilities, independent examinations on reserved material,
alignment with proficiency frameworks, and progression through the actual app. Software simulation is never proof of
human fluency; educational and linguistic validation stay separate requirements. Do not ask whether to continue, which
language next, whether to acquire a free legal resource, or stop after a commit; identify the next deficiency, resolve,
test, commit, continue. Ask only for credentials, permissions, money or decisions that cannot be made safely alone. If a
session limit interrupts, leave an exact continuation checkpoint and update persistent instructions. Reports emphasise
complete curricula delivered, competencies resolved and measurable educational progress, not generators or tests.
Constraints unchanged: 1,000+ pathways, C1 minimum where achievable, C2 where resources support it, zero mandatory
costs, ≤200 GB, iPhone compatibility, scientifically grounded methods, no fabricated linguistic information, no inflated
lesson counts, no weakened audits, no unrelated or cosmetic work.
