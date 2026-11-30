// Higher-level authored grammar (B1–B2 and Coptic intermediate). Pending native/specialist review.
import { V } from './_make.js';

const es = {
  texts: [
    { title: 'El precio de la comodidad', level: 'B2', kind: 'Opinion article', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Hace apenas veinte años, nadie habría imaginado que pediríamos la cena con un solo gesto del dedo.', 'Barely twenty years ago, nobody would have imagined that we would order dinner with a single swipe of a finger.'], ['Las aplicaciones de reparto, cuya popularidad se disparó durante la pandemia, prometen ahorrarnos tiempo.', 'Delivery apps, whose popularity soared during the pandemic, promise to save us time.'], ['Sin embargo, si nos detuviéramos a pensar en quién pedalea bajo la lluvia para traernos la comida, quizá veríamos el asunto de otra manera.', 'However, if we stopped to think about who is pedalling in the rain to bring us our food, perhaps we would see the matter differently.'], ['No se trata de renunciar a la tecnología, sino de exigir que quienes la hacen posible trabajen en condiciones dignas.', 'It is not about giving up technology, but about demanding that those who make it possible work in decent conditions.'], ['Al fin y al cabo, la comodidad de unos no debería construirse sobre la precariedad de otros.', 'After all, the comfort of some should not be built on the precariousness of others.']],
      qs: [{ q: 'What does the author ask for? (short answer)', a: ['decent working conditions', 'decent conditions', 'better working conditions', 'fair conditions', 'condiciones dignas'] }, { q: 'Is the author against technology? (yes/no)', a: ['no'] }] },
  ],
  units: [
    { n: 13, level: 'B2', title: 'Hypotheses & the imperfect subjunctive', goal: 'Talk about unreal situations and past wishes.', can: ['Form the imperfect subjunctive', 'Build si-clauses (si tuviera…, …-ría)'] },
    { n: 14, level: 'B2', title: 'Formal & academic Spanish', goal: 'Read and write more formal texts.', can: ['Use passive and impersonal se', 'Use relative pronouns (que, quien, el cual, cuyo)'] },
  ],
  vocab: [
    V('si tuviera', 'if I had (hypothetical)', 'phrase', 'opinion', 13), V('ojalá que', 'I wish / hopefully', 'phrase', 'opinion', 13),
    V('como si', 'as if (+ imperfect subjunctive)', 'phrase', 'opinion', 13, { ex: ['Habla como si lo supiera todo.', 'He talks as if he knew everything.'] }),
    V('cuyo', 'whose', 'pron', 'school', 14, { forms: ['cuya', 'cuyos', 'cuyas'] }), V('el cual', 'which; who (formal relative)', 'pron', 'school', 14, { forms: ['la cual', 'los cuales', 'las cuales'] }),
    V('se dice que', 'it is said that', 'phrase', 'school', 14, { reg: 'formal' }), V('no obstante', 'nevertheless', 'adv', 'opinion', 14, { reg: 'formal' }), V('en cuanto a', 'as for; regarding', 'phrase', 'opinion', 14, { reg: 'formal' }),
  ],
  verbs: [
    { inf: 'hablar', tenses: { 'imperfect subjunctive': ['hablara', 'hablaras', 'hablara', 'habláramos', 'hablarais', 'hablaran'] } },
    { inf: 'tener', tenses: { 'imperfect subjunctive': ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'] } },
    { inf: 'ser', tenses: { 'imperfect subjunctive': ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'] } },
  ],
  grammar: [
    { id: 'imp-subj', u: 13, level: 'B2', title: 'Imperfect subjunctive', summary: 'Take the ellos-preterite, drop -ron, add -ra, -ras, -ra, -ramos, -rais, -ran.',
      body: ['Form: ellos preterite **hablaron → habla-** + **-ra**: *hablara, hablaras…*. Irregular preterites carry over: *tuvieron → tuviera*, *fueron → fuera*, *hicieron → hiciera*.', 'The nosotros form takes an accent: *habláramos, tuviéramos*.', 'An alternative set in **-se** (*hablase*) exists and is common in Spain and in writing.', 'Use it where the subjunctive is required in a past context: *Quería que vinieras* (I wanted you to come).'],
      verbTable: ['hablar', 'tener', 'ser'], tense: 'imperfect subjunctive',
      examples: [['Me pidió que lo ayudara.', 'He asked me to help him.'], ['Ojalá tuviera más tiempo.', 'I wish I had more time.']],
      mistakes: [{ wrong: 'Quería que vienes.', right: 'Quería que vinieras.', why: 'Past main verb → imperfect subjunctive.' }],
      drills: [{ p: 'Quería que tú ___ con ella. (hablar)', a: ['hablaras', 'hablases'] }, { p: 'Ojalá ___ más dinero. (yo, tener)', a: ['tuviera', 'tuviese'] }, { p: 'Si yo ___ tú… (ser)', a: ['fuera', 'fuese'] }] },
    { id: 'si-clauses', u: 13, level: 'B2', title: 'Si-clauses (conditionals)', summary: 'Real: si + present → present/future. Unreal: si + imperfect subjunctive → conditional.',
      body: ['**Likely**: *Si llueve, me quedo en casa.*', '**Unlikely / unreal present**: *Si tuviera tiempo, viajaría más.*', '**Unreal past**: *Si hubiera sabido, habría venido* (pluperfect subjunctive + conditional perfect).', 'Never use the present subjunctive after *si*.'],
      examples: [['Si ganara la lotería, compraría una casa.', 'If I won the lottery, I would buy a house.'], ['Si me llamas, voy.', 'If you call me, I’ll come.']],
      mistakes: [{ wrong: 'Si tendría tiempo…', right: 'Si tuviera tiempo…', why: 'No conditional after si; use the imperfect subjunctive.' }, { wrong: 'Si llueva…', right: 'Si llueve…', why: 'No present subjunctive after si.' }],
      drills: [{ p: 'Si ___ dinero, viajaría. (tener)', a: ['tuviera', 'tuviese'] }, { p: 'Si tuviera tiempo, ___ más. (leer — would)', a: ['leería'] }, { p: 'Si ___ mañana, no salgo. (llover)', a: ['llueve'] }] },
    { id: 'se-passive', u: 14, level: 'B2', title: 'Passive and impersonal se', summary: 'Se venden casas (houses are sold); se dice que… (it is said that…).',
      body: ['**Passive se**: the verb agrees with the thing: *Se vende piso* / *Se venden pisos*.', '**Impersonal se** (no specific subject): *Se vive bien aquí* (One lives well here).', 'The **ser + participle** passive (*fue construido por…*) exists but is mainly written and formal.'],
      examples: [['Aquí se habla español.', 'Spanish is spoken here.'], ['El puente fue construido en 1890.', 'The bridge was built in 1890.']],
      mistakes: [{ wrong: 'Se vende casas.', right: 'Se venden casas.', why: 'Passive se: verb agrees with the plural noun.' }],
      drills: [{ p: 'Se ___ coches usados. (vender)', a: ['venden'] }, { p: 'En este restaurante se ___ muy bien. (comer)', a: ['come'] }] },
    { id: 'relatives', u: 14, level: 'B2', title: 'Relative pronouns', summary: 'que (most common), quien (people, after prepositions), el/la cual (formal), cuyo (whose).',
      body: ['**que** introduces most relative clauses: *el libro que leí*.', 'After a preposition use **el que / el cual** (things or people) or **quien** (people): *la amiga con quien viajé*, *la razón por la cual…*.', '**cuyo** (whose) agrees with the thing possessed: *el autor cuya novela leí*.'],
      examples: [['La mujer con quien hablé es médica.', 'The woman I spoke with is a doctor.'], ['Es un país cuya historia me fascina.', 'It is a country whose history fascinates me.']],
      mistakes: [{ wrong: 'el autor cuyo novela', right: 'el autor cuya novela', why: 'cuyo agrees with the possessed noun (novela, f).' }],
      drills: [{ p: 'El chico ___ conocí ayer es simpático.', a: ['que'] }, { p: 'La ciudad ___ calles son estrechas… (whose)', a: ['cuyas'] }, { p: 'La amiga con ___ viajé… (person)', a: ['quien', 'la que', 'la cual'] }] },
  ],
};

const fr = {
  texts: [
    { title: 'Faut-il encore apprendre à écrire à la main ?', level: 'B2', kind: 'Opinion article', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['À l’heure où la plupart des élèves possèdent une tablette, certains se demandent s’il faut encore leur apprendre l’écriture manuscrite.', 'At a time when most pupils own a tablet, some wonder whether they should still be taught handwriting.'], ['Les partisans du numérique affirment que le clavier est plus rapide et que l’orthographe est corrigée automatiquement.', 'Supporters of digital tools argue that the keyboard is faster and that spelling is corrected automatically.'], ['Pourtant, plusieurs enseignants dont j’ai recueilli le témoignage observent que les élèves retiennent mieux ce qu’ils ont écrit eux-mêmes.', 'Yet several teachers whose accounts I gathered observe that pupils remember better what they have written themselves.'], ['Bien que le débat ne soit pas tranché, il serait dommage d’abandonner une compétence qui structure aussi la pensée.', 'Although the debate is not settled, it would be a pity to abandon a skill that also structures thinking.'], ['Si l’on devait choisir, ce serait sans doute un équilibre entre les deux qu’il faudrait viser.', 'If one had to choose, it would no doubt be a balance between the two that one should aim for.']],
      qs: [{ q: 'What do some teachers observe?', a: ['pupils remember better what they write by hand', 'they remember better', 'students remember better', 'better memory', 'remember better'] }, { q: 'What does the author recommend?', a: ['a balance', 'balance', 'a balance between the two', 'un équilibre'] }] },
  ],
  units: [
    { n: 11, level: 'B1', title: 'Wishes, feelings & the subjunctive', goal: 'Express necessity, wishes and emotions.', can: ['Form the present subjunctive', 'Use il faut que, je veux que, bien que'] },
    { n: 12, level: 'B2', title: 'Hypotheses & complex sentences', goal: 'Make hypotheses and link ideas precisely.', can: ['Use si + imparfait → conditionnel', 'Use dont, où, lequel', 'Use the plus-que-parfait'] },
  ],
  vocab: [
    V('il faut que', 'it is necessary that (+ subjunctive)', 'phrase', 'opinion', 11), V('bien que', 'although (+ subjunctive)', 'conj', 'opinion', 11, { reg: 'formal' }),
    V('pour que', 'so that (+ subjunctive)', 'conj', 'opinion', 11), V('avant que', 'before (+ subjunctive)', 'conj', 'opinion', 11),
    V('dont', 'of which; whose', 'pron', 'school', 12), V('lequel', 'which (after a preposition)', 'pron', 'school', 12, { forms: ['laquelle', 'lesquels', 'lesquelles'] }),
    V('cependant', 'however', 'adv', 'opinion', 12, { reg: 'formal' }), V('néanmoins', 'nevertheless', 'adv', 'opinion', 12, { reg: 'formal' }),
  ],
  verbs: [
    { inf: 'parler', tenses: { 'subjonctif présent': ['parle', 'parles', 'parle', 'parlions', 'parliez', 'parlent'], conditionnel: ['parlerais', 'parlerais', 'parlerait', 'parlerions', 'parleriez', 'parleraient'] } },
    { inf: 'être', tenses: { 'subjonctif présent': ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'], conditionnel: ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'] } },
    { inf: 'avoir', tenses: { 'subjonctif présent': ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], conditionnel: ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'] } },
    { inf: 'faire', tenses: { 'subjonctif présent': ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'] } },
  ],
  grammar: [
    { id: 'subjonctif', u: 11, level: 'B1', title: 'Present subjunctive', summary: 'ils-stem + e, es, e, ions, iez, ent — after il faut que, vouloir que, bien que…',
      body: ['Form: take **ils** present (*ils parlent → parl-*), add **-e, -es, -e, -ions, -iez, -ent**. Irregular: **être** (sois…), **avoir** (aie…), **faire** (fasse), **aller** (aille), **pouvoir** (puisse), **savoir** (sache).', 'Used after necessity (*il faut que*), will (*je veux que*), emotion (*je suis content que*), doubt, and some conjunctions (*bien que, pour que, avant que*) — when the subjects differ.'],
      verbTable: ['parler', 'être'], tense: 'subjonctif présent',
      examples: [['Il faut que tu viennes.', 'You have to come.'], ['Bien qu’il soit tard, je continue.', 'Although it’s late, I’m carrying on.']],
      mistakes: [{ wrong: 'Il faut que tu es là.', right: 'Il faut que tu sois là.', why: 'il faut que + subjunctive.' }],
      drills: [{ p: 'Il faut que tu ___ patient. (être)', a: ['sois'] }, { p: 'Je veux qu’il ___ ses devoirs. (faire)', a: ['fasse'] }, { p: 'Bien qu’elle ___ raison… (avoir)', a: ['ait'] }] },
    { id: 'si-hypothese', u: 12, level: 'B2', title: 'Hypotheses with si', summary: 'si + présent → futur; si + imparfait → conditionnel; si + plus-que-parfait → conditionnel passé.',
      body: ['*Si tu viens, on ira au cinéma.* (real)', '*Si j’avais le temps, je voyagerais.* (unreal present)', '*Si j’avais su, je serais venu.* (unreal past)', 'Never put the conditional directly after *si*.'],
      verbTable: ['parler', 'être'], tense: 'conditionnel',
      examples: [['Si j’étais riche, j’achèterais une maison à la mer.', 'If I were rich, I would buy a house by the sea.']],
      mistakes: [{ wrong: 'Si j’aurais le temps…', right: 'Si j’avais le temps…', why: 'No conditional after si.' }],
      drills: [{ p: 'Si j’___ le temps, je voyagerais. (avoir)', a: ['avais'] }, { p: 'Si tu venais, nous ___ contents. (être)', a: ['serions'] }] },
    { id: 'relatifs', u: 12, level: 'B2', title: 'Relative pronouns: qui, que, dont, où, lequel', summary: 'dont replaces de + noun; où for place and time; lequel after prepositions.',
      body: ['**qui** = subject, **que** = object: *le livre qui est là / le livre que je lis*.', '**dont** replaces *de* + noun: *le film dont je parle* (parler de), *l’homme dont la fille est médecin* (whose).', '**où** for place or time: *le jour où je suis arrivé*.', 'After other prepositions: **lequel** (agreeing): *la raison pour laquelle…*; with à/de it contracts: *auquel, duquel*.'],
      examples: [['C’est le livre dont j’ai besoin.', 'It’s the book I need.'], ['La ville où je suis né est petite.', 'The town where I was born is small.']],
      mistakes: [{ wrong: 'le film que je parle', right: 'le film dont je parle', why: 'parler de → dont.' }],
      drills: [{ p: 'Le livre ___ j’ai besoin. (avoir besoin de)', a: ['dont'] }, { p: 'Le jour ___ il est parti…', a: ['où'] }, { p: 'La raison pour ___ je suis venu…', a: ['laquelle'] }] },
    { id: 'pqp', u: 12, level: 'B2', title: 'Plus-que-parfait', summary: 'imparfait of avoir/être + participle — the past before the past.',
      body: ['*J’avais fini quand il est arrivé* — I had finished when he arrived. Same auxiliary choice and agreement rules as the passé composé.'],
      examples: [['Elle était déjà partie.', 'She had already left.']],
      drills: [{ p: 'Nous ___ déjà mangé. (avoir)', a: ['avions'] }, { p: 'Ils ___ partis avant midi. (être)', a: ['étaient'] }] },
  ],
};

const arz = {
  units: [{ n: 11, level: 'B1', title: 'Complex sentences', goal: 'Link ideas with relatives and conditionals.', can: ['Use illi (who/which/that)', 'Use iza / law for “if”', 'Use lissa (still / not yet)'] }],
  vocab: [
    V('اللي', 'who; which; that (relative)', 'pron', 'essentials', 11, { tr: 'illi', ex: ['الراجل اللي هناك أخويا', 'ir-rāgil illi hināk akhūya — The man (who is) over there is my brother'], dial: { MSA: 'الذي / التي alladhī / allatī', Levantine: 'اللي illi' } }),
    V('لو', 'if (hypothetical / unreal)', 'conj', 'opinion', 11, { tr: 'law', dial: { MSA: 'لو law' } }), V('إذا', 'if (possible)', 'conj', 'opinion', 11, { tr: 'iza', dial: { MSA: 'إذا idhā' } }),
    V('لسه', 'still; just; not yet (with negation)', 'adv', 'time', 11, { tr: 'lissa', ex: ['لسه ما أكلتش', 'lissa ma-kaltiš — I haven’t eaten yet'] }),
    V('خلاص كده', "that's settled then", 'phrase', 'idiom', 11, { tr: 'khalāṣ kida' }), V('بالرغم من', 'despite', 'prep', 'opinion', 11, { tr: 'bir-raghm min' }),
  ],
  grammar: [
    { id: 'illi', u: 11, level: 'B1', title: 'Relative clauses with illi', summary: 'illi joins a clause to a definite noun; indefinite nouns need no relative word.',
      body: ['After a **definite** noun use **illi**: *il-kitāb illi ištarētuh* — the book (that) I bought (note the resumptive *-uh* “it”).', 'After an **indefinite** noun, no relative word: *kitāb ištarētuh* — a book I bought.', 'illi does not change for gender or number.'],
      examples: [['البنت اللي بتشتغل معايا', 'il-bint illi bitištaghal maʿāya — the girl who works with me']],
      compare: { MSA: 'MSA alladhī / allatī / alladhīna agree in gender and number.' },
      drills: [{ p: 'the book that I read: il-kitāb ___ ʾarētuh', a: ['illi', 'اللي'] }] },
    { id: 'conditionals', u: 11, level: 'B1', title: 'Conditionals: iza and law', summary: 'iza for real possibilities; law for hypothetical or unreal ones.',
      body: ['**iza** + perfect for a real condition: *iza gīt bukra, nitkallim* — if you come tomorrow, we’ll talk.', '**law** for hypotheses and the unreal: *law kunt aʿraf, kunt giit* — if I had known, I would have come.', 'In practice *law* is also widely used for ordinary conditions.'],
      examples: [['لو عندي وقت، هسافر', 'law ʿandi waʾt, ḥasāfir — If I have time, I’ll travel']],
      drills: [{ p: 'Hypothetical “if”: ___ kunt aʿraf…', a: ['law', 'لو'] }, { p: 'Real “if”: ___ gīt bukra…', a: ['iza', 'إذا', 'law', 'لو'] }] },
    { id: 'lissa', u: 11, level: 'B1', title: 'lissa: still, just, not yet', summary: 'lissa + negative = not yet; lissa + perfect = just; lissa + participle = still.',
      body: ['*lissa ma-ġaš* — he hasn’t come yet. *lissa wāṣil* — I’ve just arrived. *lissa ṣāḥi* — still awake.'],
      examples: [['لسه ماجاش', 'lissa ma-gāš — He hasn’t come yet']],
      drills: [{ p: 'Not yet: ___ ma-kaltiš', a: ['lissa', 'لسه'] }] },
  ],
};

const copBoh = {
  units: [{ n: 8, level: 'B1', title: 'Future, negation & relatives', goal: 'Read future and negative tenses and relative clauses.', can: ['Form the future ϯⲛⲁⲥⲱⲧⲉⲙ', 'Recognise negative perfect ⲙ̀ⲡⲉϥⲥⲱⲧⲉⲙ', 'Read relative ⲉⲧ- / ⲉⲑ-'] }],
  vocab: [V('ⲛⲁ', 'future marker (after the Present I prefix)', 'part', 'essentials', 8, { id: 'na-future', tr: 'na', ex: ['ϯⲛⲁⲥⲱⲧⲉⲙ', 'I will hear'] }), V('ⲁⲛ', 'not (negative particle)', 'part', 'essentials', 8, { tr: 'an' })],
  verbs: [{ inf: 'ⲥⲱⲧⲉⲙ', tenses: { 'Future I': ['ϯⲛⲁⲥⲱⲧⲉⲙ', 'ⲭ̀ⲛⲁⲥⲱⲧⲉⲙ', 'ⲧⲉⲣⲉⲛⲁⲥⲱⲧⲉⲙ', 'ϥ̀ⲛⲁⲥⲱⲧⲉⲙ', 'ⲥ̀ⲛⲁⲥⲱⲧⲉⲙ', 'ⲧⲉⲛⲛⲁⲥⲱⲧⲉⲙ', 'ⲧⲉⲧⲉⲛⲛⲁⲥⲱⲧⲉⲙ', 'ⲥⲉⲛⲁⲥⲱⲧⲉⲙ'], 'Negative Perfect': ['ⲙ̀ⲡⲓⲥⲱⲧⲉⲙ', 'ⲙ̀ⲡⲉⲕⲥⲱⲧⲉⲙ', 'ⲙ̀ⲡⲉⲥⲱⲧⲉⲙ', 'ⲙ̀ⲡⲉϥⲥⲱⲧⲉⲙ', 'ⲙ̀ⲡⲉⲥⲥⲱⲧⲉⲙ', 'ⲙ̀ⲡⲉⲛⲥⲱⲧⲉⲙ', 'ⲙ̀ⲡⲉⲧⲉⲛⲥⲱⲧⲉⲙ', 'ⲙ̀ⲡⲟⲩⲥⲱⲧⲉⲙ'] } }],
  grammar: [
    { id: 'future', u: 8, level: 'B1', title: 'Future I: ⲛⲁ', summary: 'Insert ⲛⲁ after the Present I prefix: ϯⲛⲁⲥⲱⲧⲉⲙ “I will hear”.',
      body: ['The Future I is the Present I with **ⲛⲁ** inserted before the verb: ϯⲥⲱⲧⲉⲙ → **ϯⲛⲁⲥⲱⲧⲉⲙ**; ϥ̀ⲥⲱⲧⲉⲙ → **ϥ̀ⲛⲁⲥⲱⲧⲉⲙ**.', 'The 2nd person feminine singular has the longer prefix ⲧⲉⲣⲉ- before ⲛⲁ; spellings of this form vary between manuscripts, so check it against your edition.'],
      verbTable: ['ⲥⲱⲧⲉⲙ'], tense: 'Future I',
      examples: [['ϯⲛⲁⲥⲱⲧⲉⲙ', 'I will hear'], ['ⲥⲉⲛⲁⲥⲱⲧⲉⲙ', 'they will hear']],
      compare: { 'cop-sah': 'Sahidic: ϯⲛⲁⲥⲱⲧⲙ, ϥⲛⲁⲥⲱⲧⲙ — same pattern.' },
      drills: [{ p: 'he will hear: ϥ̀___ⲥⲱⲧⲉⲙ', a: ['ⲛⲁ', 'ϥⲛⲁⲥⲱⲧⲉⲙ', 'ϥ̀ⲛⲁⲥⲱⲧⲉⲙ'] }, { p: 'they will hear: ___ⲥⲱⲧⲉⲙ', a: ['ⲥⲉⲛⲁ', 'ⲥⲉⲛⲁⲥⲱⲧⲉⲙ'] }] },
    { id: 'negation', u: 8, level: 'B1', title: 'Negation', summary: 'Negative perfect ⲙ̀ⲡⲉ- ; Present negated with ⲛ̀ … ⲁⲛ.',
      body: ['The First Perfect is negated by a separate tense, the **Negative Perfect**: ⲙ̀ⲡⲉϥⲥⲱⲧⲉⲙ “he did not hear” (ⲙ̀ⲡⲓ- I, ⲙ̀ⲡⲉⲕ- you m, ⲙ̀ⲡⲉϥ- he, ⲙ̀ⲡⲟⲩ- they…).', 'The Present I and nominal sentences are negated with **ⲛ̀ … ⲁⲛ** framing the predicate: ⲛ̀ϥ̀ⲥⲱⲧⲉⲙ ⲁⲛ “he does not hear”; ⲛ̀ⲁⲛⲟⲕ ⲁⲛ ⲡⲉ “it is not I”. In Bohairic the ⲛ̀ is frequently omitted, leaving just ⲁⲛ.'],
      verbTable: ['ⲥⲱⲧⲉⲙ'], tense: 'Negative Perfect',
      examples: [['ⲙ̀ⲡⲟⲩⲥⲱⲧⲉⲙ', 'they did not hear']],
      drills: [{ p: 'he did not hear: ___ⲥⲱⲧⲉⲙ', a: ['ⲙ̀ⲡⲉϥ', 'ⲙⲡⲉϥ', 'ⲙ̀ⲡⲉϥⲥⲱⲧⲉⲙ', 'ⲙⲡⲉϥⲥⲱⲧⲉⲙ'] }, { p: 'Negative particle closing a negated present: ___', a: ['ⲁⲛ'] }] },
    { id: 'relative', u: 8, level: 'B1', title: 'Relative clauses: ⲉⲧ- / ⲉⲑ-', summary: 'ⲡⲓⲣⲱⲙⲓ ⲉⲧⲥⲱⲧⲉⲙ “the man who hears”; ⲉⲑⲟⲩⲁⲃ “which is holy”.',
      body: ['The relative converter **ⲉⲧ-** (Bohairic **ⲉⲑ-** before certain sounds, by the same aspiration rule as the article) turns a clause into a modifier of a definite noun: *ⲡⲓⲣⲱⲙⲓ ⲉⲧⲥⲱⲧⲉⲙ* — the man who hears.', 'Familiar liturgical example: *ⲡⲓⲡⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ* — the Spirit which is holy (= the Holy Spirit).', 'With the perfect, the relative form is **ⲉⲧⲁϥ-**: ⲡⲓⲣⲱⲙⲓ ⲉⲧⲁϥⲥⲱⲧⲉⲙ — the man who heard.'],
      examples: [['ⲡⲓⲡⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ', 'the Holy Spirit'], ['ⲡⲓⲣⲱⲙⲓ ⲉⲧⲁϥⲥⲱⲧⲉⲙ', 'the man who heard']],
      compare: { 'cop-sah': 'Sahidic ⲉⲧ- (ⲡⲉⲡⲛⲉⲩⲙⲁ ⲉⲧⲟⲩⲁⲁⲃ), perfect relative ⲛⲧⲁϥ-.' },
      drills: [{ p: 'the man who hears: ⲡⲓⲣⲱⲙⲓ ___ⲥⲱⲧⲉⲙ', a: ['ⲉⲧ', 'ⲉⲧⲥⲱⲧⲉⲙ'] }, { p: 'the man who heard: ⲡⲓⲣⲱⲙⲓ ___ⲥⲱⲧⲉⲙ', a: ['ⲉⲧⲁϥ', 'ⲉⲧⲁϥⲥⲱⲧⲉⲙ'] }] },
  ],
};

const copSah = {
  units: [{ n: 7, level: 'B1', title: 'Future, negation & relatives', goal: 'Read future and negative tenses and relative clauses.', can: ['Form ϯⲛⲁⲥⲱⲧⲙ', 'Recognise ⲙⲡⲉϥⲥⲱⲧⲙ', 'Read ⲉⲧ- and ⲛⲧⲁϥ- relatives'] }],
  vocab: [V('ⲁⲛ', 'not (negative particle)', 'part', 'essentials', 7, { tr: 'an' })],
  verbs: [{ inf: 'ⲥⲱⲧⲙ', tenses: { 'Future I': ['ϯⲛⲁⲥⲱⲧⲙ', 'ⲕⲛⲁⲥⲱⲧⲙ', 'ⲧⲉⲣⲛⲁⲥⲱⲧⲙ', 'ϥⲛⲁⲥⲱⲧⲙ', 'ⲥⲛⲁⲥⲱⲧⲙ', 'ⲧⲛⲛⲁⲥⲱⲧⲙ', 'ⲧⲉⲧⲛⲛⲁⲥⲱⲧⲙ', 'ⲥⲉⲛⲁⲥⲱⲧⲙ'], 'Negative Perfect': ['ⲙⲡⲓⲥⲱⲧⲙ', 'ⲙⲡⲉⲕⲥⲱⲧⲙ', 'ⲙⲡⲉⲥⲱⲧⲙ', 'ⲙⲡⲉϥⲥⲱⲧⲙ', 'ⲙⲡⲉⲥⲥⲱⲧⲙ', 'ⲙⲡⲉⲛⲥⲱⲧⲙ', 'ⲙⲡⲉⲧⲛⲥⲱⲧⲙ', 'ⲙⲡⲟⲩⲥⲱⲧⲙ'] } }],
  grammar: [
    { id: 'future', u: 7, level: 'B1', title: 'Future I', summary: 'Present I prefix + ⲛⲁ + verb: ϥⲛⲁⲥⲱⲧⲙ “he will hear”.', body: ['Insert **ⲛⲁ** after the Present I subject prefix: ϯⲛⲁⲥⲱⲧⲙ, ⲕⲛⲁⲥⲱⲧⲙ, ϥⲛⲁⲥⲱⲧⲙ… (2nd fem. sg. ⲧⲉⲣ-ⲛⲁ-).'], verbTable: ['ⲥⲱⲧⲙ'], tense: 'Future I', examples: [['ϯⲛⲁⲃⲱⲕ', 'I will go']], drills: [{ p: 'he will hear: ϥ___ⲥⲱⲧⲙ', a: ['ⲛⲁ', 'ϥⲛⲁⲥⲱⲧⲙ'] }, { p: 'we will hear: ⲧⲛ___ⲥⲱⲧⲙ', a: ['ⲛⲁ', 'ⲧⲛⲛⲁⲥⲱⲧⲙ'] }] },
    { id: 'negation', u: 7, level: 'B1', title: 'Negation', summary: 'Negative Perfect ⲙⲡⲉϥⲥⲱⲧⲙ; Present and nominal sentences with (ⲛ) … ⲁⲛ.', body: ['**Negative Perfect**: ⲙⲡⲉϥⲥⲱⲧⲙ “he did not hear”.', 'Present I and nominal sentences: **ⲛ … ⲁⲛ**: ⲛϥⲥⲱⲧⲙ ⲁⲛ “he does not hear”; ⲛⲁⲛⲟⲕ ⲁⲛ ⲡⲉ “it is not I”. The initial ⲛ is often omitted.'], verbTable: ['ⲥⲱⲧⲙ'], tense: 'Negative Perfect', examples: [['ⲙⲡⲟⲩⲥⲱⲧⲙ', 'they did not hear']], drills: [{ p: 'he did not hear: ___ⲥⲱⲧⲙ', a: ['ⲙⲡⲉϥ', 'ⲙⲡⲉϥⲥⲱⲧⲙ'] }] },
    { id: 'relative', u: 7, level: 'B1', title: 'Relative clauses', summary: 'ⲉⲧ- (present), ⲛⲧⲁϥ- (perfect): ⲡⲣⲱⲙⲉ ⲉⲧⲥⲱⲧⲙ, ⲡⲣⲱⲙⲉ ⲛⲧⲁϥⲥⲱⲧⲙ.', body: ['Present relative **ⲉⲧ-**: *ⲡⲣⲱⲙⲉ ⲉⲧⲥⲱⲧⲙ* — the man who hears; *ⲡⲉⲡⲛⲉⲩⲙⲁ ⲉⲧⲟⲩⲁⲁⲃ* — the Holy Spirit.', 'Perfect relative **ⲛⲧⲁϥ-**: *ⲡⲣⲱⲙⲉ ⲛⲧⲁϥⲥⲱⲧⲙ* — the man who heard.'], examples: [['ⲡⲉⲡⲛⲉⲩⲙⲁ ⲉⲧⲟⲩⲁⲁⲃ', 'the Holy Spirit']], compare: { 'cop-boh': 'Bohairic perfect relative ⲉⲧⲁϥ-.' }, drills: [{ p: 'the man who heard: ⲡⲣⲱⲙⲉ ___ⲥⲱⲧⲙ', a: ['ⲛⲧⲁϥ', 'ⲛⲧⲁϥⲥⲱⲧⲙ'] }] },
  ],
};

export const EXT_ADVANCED = { es, fr, arz, 'cop-boh': copBoh, 'cop-sah': copSah };
