import { advBlock } from './_adv.js';

// Latin B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LAT = advBlock('lat', 25, [
 {
  "level": "B1",
  "title": "Fuistine umquam…? Experiences and results",
  "goal": "Ask and tell what you have ever done, what has already or not yet happened, and what is still the case.",
  "can": [
   "Ask Fuistine umquam …? and answer with numquam, semel, bis",
   "Use iam, nondum and adhuc with the perfect and present: Iamne advenit? Maria nondum venit. Adhuc vivunt.",
   "State a present result with the perfect: Nihil mutatum est, Coquere didici"
  ],
  "words": [
   [
    "iam",
    "already, now, by now",
    "adv"
   ],
   [
    "nondum",
    "not yet",
    "adv"
   ],
   [
    "adhuc",
    "still",
    "adv"
   ],
   [
    "umquam",
    "ever (in questions)",
    "adv"
   ],
   [
    "numquam",
    "never",
    "adv"
   ],
   [
    "semel",
    "once",
    "adv"
   ],
   [
    "bis",
    "twice",
    "adv"
   ],
   [
    "saepe",
    "often",
    "adv"
   ],
   [
    "iam diu",
    "for a long time now",
    "phrase"
   ],
   [
    "redire",
    "to go back, return",
    "v"
   ],
   [
    "oblivisci",
    "to forget",
    "v"
   ],
   [
    "discere",
    "to learn",
    "v"
   ],
   [
    "cenare",
    "to dine, have dinner",
    "v"
   ],
   [
    "leo",
    "lion",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: iam, nondum, adhuc, umquam",
   "summary": "The perfect covers English 'have done', and adverbs add the nuance: Hunc librum iam legi (I have already read this book).",
   "body": [
    "Latin has no separate 'have done' tense: the perfect does both jobs. **Hunc librum iam legi** is 'I've already read this book', **Felem edi** 'I have eaten a cat', **In carcere fui** 'I've been in jail'. Whether English says 'I read' or 'I have read' is decided by context, and the little adverbs in this unit carry most of that meaning.",
    "To ask about experience ('have you ever …?') add **umquam** (also spelled **unquam**) and the question particle **-ne** on the verb: **Fuisti-ne umquam in America?** 'Have you ever been to America?', **Vidistine umquam leonem?** 'Have you ever seen a lion?'. The negative answer uses **numquam** 'never': **Thomas numquam hoc fecit** 'Tom has never done that'. Count the times with **semel** 'once' and **bis** 'twice', as in **plus quam semel** 'more than once'.",
    "**Iam** with the perfect is 'already': **Iam coepimus** 'We've already begun', **Iam cum ea locutus sum** 'I already spoke to her'. In a question it is English 'yet': **Iamne advenit?** 'Has he arrived yet?'. The negative is **nondum** 'not yet', again with the perfect: **Maria nondum venit** 'Mary hasn't come yet', **Ego ibi nondum fui** 'I haven't been there yet', **Thomas tabernam nondum aperuit**.",
    "'Still' is **adhuc** with a present tense: **Adhuc vivunt** 'They're still alive', **Omnes adhuc ibi sunt** 'Everybody's still there', and **Etiamnunc pluit** 'It's still raining'. **Adhuc non** means the same as nondum: **Adhuc non est parata** 'It isn't ready yet'. **Iam** with a present means 'now, by now': **Iam valeo** 'I'm fine now', and **iam non** is 'no longer': **Iam non ridet Marcus**.",
    "A present result of a past event is also expressed by the perfect, often the perfect passive (participle + **est**): **Nihil mutatum est** 'Nothing has changed', **Deletum est** 'It's been destroyed'. With verbs of learning the result is a present ability: **Coquere didici** 'I've learned to cook'. For a state that began in the past and continues, Latin uses the present with **iam diu**: **Iam diu illum quaero** 'I've been looking for that for a long time'."
   ],
   "ex": [
    [
     "Fuistine umquam in America?",
     "Have you ever been to America?"
    ],
    [
     "Vidistine umquam leonem?",
     "Have you ever seen a lion?"
    ],
    [
     "Hunc librum iam legi.",
     "I've already read this book."
    ],
    [
     "Maria nondum venit.",
     "Mary hasn't come yet."
    ],
    [
     "Adhuc vivunt.",
     "They're still alive."
    ],
    [
     "Nihil mutatum est.",
     "Nothing has changed."
    ]
   ],
   "drills": [
    [
     "Ask in Latin: Have you ever been to America?",
     [
      "Fuistine umquam in America?",
      "Fuistine unquam in America?"
     ]
    ],
    [
     "Say in Latin: Mary hasn't come yet.",
     [
      "Maria nondum venit."
     ]
    ],
    [
     "Say in Latin: I've already read this book.",
     [
      "Hunc librum iam legi."
     ]
    ],
    [
     "Say in Latin: They're still alive.",
     [
      "Adhuc vivunt."
     ]
    ],
    [
     "Say in Latin: Nothing has changed.",
     [
      "Nihil mutatum est."
     ]
    ],
    [
     "Say in Latin: Tom has never done that.",
     [
      "Thomas numquam hoc fecit."
     ]
    ]
   ],
   "mistake": [
    "Maria nondum non venit.",
    "Maria nondum venit.",
    "nondum already contains the negative ('not yet'); adding a second non is wrong."
   ]
  },
  "dialogue": {
   "title": "Fuistine umquam in America?",
   "lines": [
    [
     "A",
     "Fuistine umquam in America?",
     "Have you ever been to America?"
    ],
    [
     "B",
     "Minime, ego ibi nondum fui. Et tu?",
     "No, I haven't been there yet. And you?"
    ],
    [
     "A",
     "Ita, bis ibi fui. Vidistine umquam leonem?",
     "Yes, I've been there twice. Have you ever seen a lion?"
    ],
    [
     "B",
     "Numquam. Sed felem edi.",
     "Never. But I have eaten a cat."
    ],
    [
     "A",
     "Hui! Iamne cenavisti?",
     "Wow! Have you had your dinner yet?"
    ],
    [
     "B",
     "Nondum. Adhuc laboro.",
     "Not yet. I'm still working."
    ],
    [
     "A",
     "Iam satis est! Veni mecum.",
     "Enough already! Come with me."
    ],
    [
     "B",
     "Iam venio. Nihil mutatum est.",
     "I'm coming now. Nothing has changed."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been to America?",
     "a": [
      "no",
      "not yet",
      "no, not yet"
     ]
    },
    {
     "q": "How many times has A been to America?",
     "a": [
      "twice",
      "two times",
      "2"
     ]
    },
    {
     "q": "Why has B not had dinner yet?",
     "a": [
      "still working",
      "B is still working",
      "work"
     ]
    }
   ]
  },
  "text": {
   "title": "Epistula ad Thomam",
   "kind": "Letter",
   "paras": [
    [
     "Thomas, iam diu te non vidi. Fuistine umquam in America? Ego ibi bis fui.",
     "Tom, I haven't seen you for a long time. Have you ever been to America? I have been there twice."
    ],
    [
     "Hic nihil mutatum est. Pater meus adhuc in taberna laborat, et mater nondum valet. Ego coquere didici.",
     "Here nothing has changed. My father still works in the shop, and my mother is not well yet. I have learned to cook."
    ],
    [
     "Veni ad nos cras! Iam satis laboravisti. Vale.",
     "Come to us tomorrow! You have already worked enough. Farewell."
    ]
   ],
   "qs": [
    {
     "q": "How many times has the writer been to America?",
     "a": [
      "twice",
      "two times"
     ]
    },
    {
     "q": "What has the writer learned to do?",
     "a": [
      "cook",
      "to cook",
      "cooking"
     ]
    },
    {
     "q": "Who still works in the shop?",
     "a": [
      "the writer's father",
      "the father",
      "father"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Si pluet, quid facturus es? Real conditions",
  "goal": "State real conditions about the present and future with si and nisi, and ask Quid si …?",
  "can": [
   "Use si + indicative for a real condition: Si Thomas sanus est, problema non est",
   "Put a future condition in the future or future perfect: Si venies, veniemus; Si dederis, legam",
   "Use nisi (unless) and ask Quid si errat?"
  ],
  "words": [
   [
    "nisi",
    "unless, if not",
    "conj"
   ],
   [
    "quid si",
    "what if",
    "phrase"
   ],
   [
    "manere",
    "to stay, wait",
    "v"
   ],
   [
    "vincere",
    "to win",
    "v"
   ],
   [
    "pati",
    "to suffer, endure",
    "v"
   ],
   [
    "bellum",
    "war",
    "n"
   ],
   [
    "para",
    "prepare! get ready!",
    "v"
   ],
   [
    "sanus",
    "healthy, sound",
    "adj"
   ],
   [
    "problema",
    "problem",
    "n"
   ],
   [
    "tutus",
    "safe",
    "adj"
   ],
   [
    "foras",
    "outside, out of doors",
    "adv"
   ],
   [
    "mori",
    "to die",
    "v"
   ],
   [
    "auxilium",
    "help",
    "n"
   ],
   [
    "voca me",
    "call me",
    "phrase"
   ],
   [
    "profecto",
    "certainly, for sure",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Real conditions with si and nisi",
   "summary": "A real condition keeps the indicative in both halves: Si Thomas sanus est, problema non est (If Tom is healthy, there's no problem).",
   "body": [
    "A real condition states a fact about the present or the future, so both halves stay in the indicative, just as in English: **Si Thomas sanus est, problema non est** 'If Tom is healthy, there's no problem'; **Tuta es, si tecum sum** 'You're safe if I'm with you'; **Si in solo sum, tectum statim video**. The **si**-clause may come first or second.",
    "For the future Latin is stricter than English. Where English keeps a present ('if it rains'), Latin puts the condition in the future too: **Si pluet, quid facturus es?** 'What are you going to do if it rains?'; **Profecto laetus ero, si te videbo** 'I will be very happy if I see you'; **Si venies, etiam nos veniemus** 'If you come, we will come as well'.",
    "When the condition has to be completed before the main event happens, Latin uses the future perfect (**dederis**, **feceris**, **quaesieris**): **Si librum mihi dederis, eum legam** 'If you give me a book, I'll read it'; **Si id feceris, trecenta dollaria tibi dabo** 'If you do that, I'll give you 300 dollars'; **Si bene quaesieris, invenies** 'If you search well, you will find'.",
    "The main clause is often a command or a piece of advice: **Si vis pacem, para bellum** 'If you wish for peace, prepare for war'; **Si amici mei estis, venite mecum**; **Voca me, si auxilium meum requiris** 'Call me if you need my help'; **Disce pati, si vincere voles** 'Learn to suffer if you want to win'; **Si non intellegis, oportet te dicere**.",
    "**Nisi** is 'unless, if not': **Nisi nunc, quando igitur?** 'If not now, then when?'; **Nemo de te curat, nisi sis pulcher, dives, aut mortuus** (a generalising nisi takes the subjunctive sis). **Quid si …?** asks 'what if': **Quid si errat?** 'What if he's wrong?', **Quid si nolit dare tibi?**. Note that the English 'if' meaning 'whether' is not si but **an**: **Nescio an venturus sit** 'I don't know if he'll come'."
   ],
   "ex": [
    [
     "Si Thomas sanus est, problema non est.",
     "If Tom is healthy, there's no problem."
    ],
    [
     "Si pluet, quid facturus es?",
     "What are you going to do if it rains?"
    ],
    [
     "Si librum mihi dederis, eum legam.",
     "If you give me a book, I'll read it."
    ],
    [
     "Si vis pacem, para bellum.",
     "If you wish for peace, prepare for war."
    ],
    [
     "Nisi nunc, quando igitur?",
     "If not now, then when?"
    ],
    [
     "Quid si errat?",
     "What if he's wrong?"
    ]
   ],
   "drills": [
    [
     "Say in Latin: If you come, we will come as well.",
     [
      "Si venies, etiam nos veniemus."
     ]
    ],
    [
     "Say in Latin: If you give me a book, I'll read it.",
     [
      "Si librum mihi dederis, eum legam."
     ]
    ],
    [
     "Say in Latin: Call me if you need my help.",
     [
      "Voca me, si auxilium meum requiris."
     ]
    ],
    [
     "Say in Latin: If not now, then when?",
     [
      "Nisi nunc, quando igitur?"
     ]
    ],
    [
     "Ask in Latin: What if he's wrong?",
     [
      "Quid si errat?"
     ]
    ],
    [
     "Say in Latin: If you don't eat, you will die.",
     [
      "Si non manducas, morieris."
     ]
    ]
   ],
   "mistake": [
    "Si venis, nos veniemus.",
    "Si venies, etiam nos veniemus.",
    "When the main clause is future, the si-clause is future too (venies); Latin does not keep the present as English does."
   ]
  },
  "dialogue": {
   "title": "Si pluet",
   "lines": [
    [
     "A",
     "Cras ad mare imus. Si pluet, quid facturus es?",
     "Tomorrow we're going to the sea. If it rains, what will you do?"
    ],
    [
     "B",
     "Si pluet, domi manebo et legam.",
     "If it rains, I'll stay at home and read."
    ],
    [
     "A",
     "Si venies, etiam Maria veniet.",
     "If you come, Mary will come too."
    ],
    [
     "B",
     "Veniam, si Thomas sanus est. Heri aegrotus erat.",
     "I'll come if Tom is healthy. Yesterday he was ill."
    ],
    [
     "A",
     "Si auxilium requiris, voca me.",
     "If you need help, call me."
    ],
    [
     "B",
     "Gratias. Quid si Thomas nolit venire?",
     "Thanks. What if Tom doesn't want to come?"
    ],
    [
     "A",
     "Nisi veniet, soli ibimus.",
     "If he doesn't come, we'll go alone."
    ],
    [
     "B",
     "Bene. Profecto laeta ero, si te videbo.",
     "Fine. I'll certainly be happy if I see you."
    ]
   ],
   "qs": [
    {
     "q": "What will B do if it rains?",
     "a": [
      "stay at home and read",
      "stay home and read",
      "stay at home"
     ]
    },
    {
     "q": "What was wrong with Tom yesterday?",
     "a": [
      "he was ill",
      "ill",
      "sick",
      "he was sick"
     ]
    },
    {
     "q": "What will they do if Tom does not come?",
     "a": [
      "go alone",
      "they'll go alone",
      "go without him"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Venturus sum: plans and intentions",
  "goal": "Say what you are going to do, how long you will stay and what you intend, and report a promise or a plan.",
  "can": [
   "Use the future participle with sum: Venturus sum, Thoman inventura sum, Quid acturus es?",
   "Say what you intend with in animo habere: Quid in animo habes?",
   "Report a plan or promise: Polliceor me hoc facturum esse; Non dubito quin venturus sit"
  ],
  "words": [
   [
    "in animo habere",
    "to intend, have in mind",
    "phrase"
   ],
   [
    "venturus",
    "going to come, about to come",
    "adj"
   ],
   [
    "facturus",
    "going to do",
    "adj"
   ],
   [
    "iturus",
    "going to go",
    "adj"
   ],
   [
    "mansurus",
    "going to stay",
    "adj"
   ],
   [
    "proficisci",
    "to set out, leave",
    "v"
   ],
   [
    "polliceor",
    "I promise",
    "v"
   ],
   [
    "conari",
    "to try",
    "v"
   ],
   [
    "dies",
    "day",
    "n"
   ],
   [
    "ientaculum",
    "breakfast",
    "n"
   ],
   [
    "cena",
    "dinner",
    "n"
   ],
   [
    "epistula",
    "letter",
    "n"
   ],
   [
    "propositum",
    "plan, purpose",
    "n"
   ],
   [
    "quin",
    "that (after non dubito)",
    "conj"
   ],
   [
    "velim",
    "I would like",
    "v"
   ]
  ],
  "grammar": {
   "title": "Plans and intentions: -urus sum and in animo habere",
   "summary": "The future participle with sum says what you are about to do: Venturus sum (I'm going to come).",
   "body": [
    "Latin builds a 'going to' form from the future active participle, which ends in **-urus, -ura, -urum** and agrees with the subject like an adjective, plus **sum**: **Venturus sum** 'I'm going to come'; **Quid acturus es?** 'What do you intend to do?'; **Thomas puniturus est** 'Tom will be punished'. A woman speaking says **Thoman inventura sum** 'I'm going to find Tom', a man **Thoman inventurus sum**; the sense is 'about to, intending to, having to'.",
    "Arrangements add a length of time in the accusative: **Novi Eboraci quinque dies mansura sum** 'I'll remain in New York for five days'; **Athenis novem dies mansurus sum** 'I'll stay in Athens for nine days'. A purpose follows with **ut** and the subjunctive: **Ad Bostoniam iturus sum ut Thomam videam** 'I'm going to go to Boston to see Tom'. Ask about departure with **Quando profecturus es?** 'When will you leave?'.",
    "An intention is 'something you have in mind': **in animo habere**. **Quid in animo habes?** 'What do you have in mind?'; **Quid amplius in animo habes?** 'What else do you plan to do?'; the negative is **Te necare non in animo habeo** 'I don't intend to kill you'.",
    "To report a plan or promise, the participle goes with **esse** inside an indirect statement: **Polliceor me hoc facturum esse** 'I promise I'll do that'; **Se mansurum esse dicit** 'He says that he'll wait'; **Eum numquam rediturum esse credo** 'I don't think he's ever coming back'. After **non dubito quin** 'I don't doubt that, I'm sure' the participle takes **sit**: **Non dubito quin venturus sit** 'I'm sure he's coming'.",
    "Softer plans use a plain future or a wish: **Cum Didymo laborabo** 'I'll work with Tom'; **Conabor id Anglice dicere** 'I'll try to say it in English'; **Domum conducere velim** 'I'd like to rent a house'. When you are unsure, say **Nescio an venturus sit** 'I don't know if he'll come' or **Nescio quid facturus sim** 'I don't know what to do'."
   ],
   "ex": [
    [
     "Venturus sum.",
     "I'm going to come."
    ],
    [
     "Quid acturus es?",
     "What do you intend to do?"
    ],
    [
     "Novi Eboraci quinque dies mansurus sum.",
     "I will stay in New York for five days."
    ],
    [
     "Quid in animo habes?",
     "What do you have in mind?"
    ],
    [
     "Te necare non in animo habeo.",
     "I don't intend to kill you."
    ],
    [
     "Polliceor me hoc facturum esse.",
     "I promise I'll do that."
    ]
   ],
   "drills": [
    [
     "Say in Latin (a man speaking): I'm going to come.",
     [
      "Venturus sum."
     ]
    ],
    [
     "Ask a man in Latin: What do you intend to do?",
     [
      "Quid acturus es?",
      "Quid facturus es?"
     ]
    ],
    [
     "Ask in Latin: What do you have in mind?",
     [
      "Quid in animo habes?"
     ]
    ],
    [
     "Say in Latin (a man speaking): I'll stay in Athens for nine days.",
     [
      "Athenis novem dies mansurus sum."
     ]
    ],
    [
     "Say in Latin (a man speaking): I promise I'll do that.",
     [
      "Polliceor me hoc facturum esse."
     ]
    ],
    [
     "Say in Latin: I'm sure he's coming.",
     [
      "Non dubito quin venturus sit."
     ]
    ]
   ],
   "mistake": [
    "Thoman inventurus sum. (said by a woman)",
    "Thoman inventura sum.",
    "The future participle is an adjective and agrees with the speaker: a woman says inventura, a man inventurus."
   ]
  },
  "dialogue": {
   "title": "Quid in animo habes?",
   "lines": [
    [
     "A",
     "Quid cras facturus es?",
     "What are you going to do tomorrow?"
    ],
    [
     "B",
     "Ad Bostoniam iturus sum ut Thomam videam.",
     "I'm going to go to Boston to see Tom."
    ],
    [
     "A",
     "Quot dies ibi mansurus es?",
     "How many days are you going to stay there?"
    ],
    [
     "B",
     "Quinque dies mansurus sum. Et tu, quid in animo habes?",
     "I'll stay five days. And you, what do you have in mind?"
    ],
    [
     "A",
     "Epistulam scriptura sum, deinde cenam paratura sum.",
     "I'm going to write a letter, then I'm going to make dinner."
    ],
    [
     "B",
     "Visne mecum venire?",
     "Do you want to come with me?"
    ],
    [
     "A",
     "Nescio an venire possim. Conabor.",
     "I don't know if I can come. I'll try."
    ],
    [
     "B",
     "Polliceor me hoc facturum esse.",
     "I promise I'll do that."
    ]
   ],
   "qs": [
    {
     "q": "Where is B going tomorrow?",
     "a": [
      "Boston",
      "to Boston",
      "to Boston to see Tom"
     ]
    },
    {
     "q": "How long will B stay there?",
     "a": [
      "five days",
      "5 days"
     ]
    },
    {
     "q": "What is A going to do first?",
     "a": [
      "write a letter",
      "a letter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend about your plans for the coming week: where you are going, how many days you will stay, what you intend to do there and one thing you promise to do. 80 to 150 words.",
   "sub": "Future participles with sum in the right gender (iturus sum, mansura sum), a length of time in the accusative (quinque dies), in animo habere for an intention, and a reported promise with facturum esse.",
   "use": [
    "iturus",
    "mansurus",
    "propositum"
   ],
   "model": [
    "Cras ad Bostoniam iturus sum ut Thomam videam. Ibi quinque dies mansurus sum. Thomas quoque venturus est, et in animo habemus ad mare ire. Deinde epistulam scripturus sum et cenam paraturus sum. Hoc est propositum meum. Polliceor me omnia tibi dicturum esse. Non dubito quin laetus futurus sim.",
    "Uses -urus sum consistently in the speaker's gender, a duration in the accusative, in animo habere and a reported promise."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Scire cupio quid sit: indirect questions and requests",
  "goal": "Report a question or a request inside another sentence, with the right mood and tense.",
  "can": [
   "Report a question with the subjunctive: Nescio quid sit, Dic mihi quis vicerit",
   "Report a yes/no question with num or an: Nescio an venturus sit",
   "Report a request with ut / ne or a bare subjunctive: Rogavit ne id faceret; Volo intellegas"
  ],
  "words": [
   [
    "num",
    "whether (in an indirect question)",
    "particle"
   ],
   [
    "an",
    "whether, if",
    "conj"
   ],
   [
    "utrum",
    "whether (first of two alternatives)",
    "conj"
   ],
   [
    "interrogare",
    "to ask, question",
    "v"
   ],
   [
    "rogare",
    "to ask, request",
    "v"
   ],
   [
    "dubitare",
    "to doubt",
    "v"
   ],
   [
    "significat",
    "it means",
    "v"
   ],
   [
    "accidere",
    "to happen",
    "v"
   ],
   [
    "adiuvare",
    "to help",
    "v"
   ],
   [
    "explicare",
    "to explain",
    "v"
   ],
   [
    "cupio",
    "I want, I desire",
    "v"
   ],
   [
    "quomodo",
    "how",
    "adv"
   ],
   [
    "unde",
    "where from",
    "adv"
   ],
   [
    "cur",
    "why",
    "adv"
   ],
   [
    "secretum",
    "secret",
    "n"
   ]
  ],
  "grammar": {
   "title": "Indirect questions and indirect commands",
   "summary": "A reported question goes into the subjunctive: Nescio quid sit (I don't know what that is).",
   "body": [
    "After verbs of knowing, asking and telling, a question becomes an indirect question and its verb moves into the subjunctive. The direct **Quid est?** 'What is it?' becomes **Nescio quid sit** 'I don't know what that is', **Dic mihi quid sit** 'Tell me what this is', **Scio ubi sit** 'I know where she is'. The question word stays: **quid**, **ubi**, **quis**, **cur**, **quomodo**, **unde**, as in **Nescio cur non veniat** and **Nescio unde oriundae sint**.",
    "The tense of the subjunctive shows the time. Present for now: **Nescio ubi habitet** 'I don't know where he lives'. Perfect for the past: **Dic mihi quis vicerit** 'Tell me who won', **Nescio quid ei acciderit** 'I don't know what happened to him'. The future participle with **sit** for the future: **Scio quid Thomas acturus sit** 'I know what Tom is going to do'. After a past main verb the subjunctive shifts back: **Non scivi unde veniret** 'I didn't know where it came from', **Thomas rogavit num aliquis Mariam vidisset** 'Tom asked if anyone had seen Mary'.",
    "A yes/no question is reported with **num** or **an** 'whether, if': **Nescio an venturus sit** 'I don't know if he'll come', **Dubito num Thomas te amet** 'I doubt Tom loves you', **Thomas Mariam interrogavit num hoc plus quam semel fecisset** 'Tom asked Mary if she had done it more than once'. Two alternatives use **utrum … an**: **vide, utrum tunica talaris filii tui sit an non** 'see whether it is your son's coat or not'. This 'if' is never **si**.",
    "A request or command is reported with **ut** (positive) or **ne** (negative) and the subjunctive: **Quis eum rogavit ut veniret?** 'Who asked him to come?', **Thomas Mariam rogavit ne id faceret** 'Tom asked Mary not to do that'. After **volo**, **fac** and, in speech, **rogo**, the **ut** is often dropped: **Volo intellegas** 'I want you to understand', **Fac sciam** 'Let me know', **Me rogavisti te iuvem** 'You asked me to help you'.",
    "Certainty is expressed by **non dubito quin** 'I don't doubt that, I'm sure' with the subjunctive: **Non dubito quin timeas** 'I don't doubt that you're afraid', **Non dubito quin Thomas solus esse nolit** 'I'm sure Tom doesn't want to be alone'. A polite request can itself be a question with **-ne** on the subjunctive: **Quaero, faciasne mihi pergratum?** 'Would you do me a favour?'."
   ],
   "ex": [
    [
     "Nescio quid sit.",
     "I don't know what that is."
    ],
    [
     "Dic mihi quis vicerit.",
     "Tell me who won."
    ],
    [
     "Thomas rogavit num aliquis Mariam vidisset.",
     "Tom asked if anyone had seen Mary."
    ],
    [
     "Quis eum rogavit ut veniret?",
     "Who asked him to come?"
    ],
    [
     "Volo intellegas.",
     "I want you to understand."
    ],
    [
     "Non dubito quin timeas.",
     "I don't doubt that you're afraid."
    ]
   ],
   "drills": [
    [
     "Say in Latin: I don't know where he lives.",
     [
      "Nescio ubi habitet."
     ]
    ],
    [
     "Say in Latin: Tell me who won.",
     [
      "Dic mihi quis vicerit."
     ]
    ],
    [
     "Say in Latin: I don't know if he'll come.",
     [
      "Nescio an venturus sit."
     ]
    ],
    [
     "Say in Latin: Tom asked Mary not to do that.",
     [
      "Thomas Mariam rogavit ne id faceret."
     ]
    ],
    [
     "Say in Latin: I want you to understand.",
     [
      "Volo intellegas."
     ]
    ],
    [
     "Say in Latin: I don't doubt that you're afraid.",
     [
      "Non dubito quin timeas."
     ]
    ]
   ],
   "mistake": [
    "Nescio si venturus sit.",
    "Nescio an venturus sit.",
    "In an indirect yes/no question the English 'if' is an or num; si only introduces conditions."
   ]
  },
  "dialogue": {
   "title": "Fac sciam",
   "lines": [
    [
     "A",
     "Scin ubi Thomas sit?",
     "Do you know where Tom is?"
    ],
    [
     "B",
     "Nescio ubi sit. Rogavi eum ut veniret, sed nondum venit.",
     "I don't know where he is. I asked him to come, but he hasn't come yet."
    ],
    [
     "A",
     "Scire cupio quid ei acciderit.",
     "I want to know what has happened to him."
    ],
    [
     "B",
     "Fortasse aegrotus est. Dubito num veniat.",
     "Perhaps he is ill. I doubt he'll come."
    ],
    [
     "A",
     "Potesne secretum servare?",
     "Can you keep a secret?"
    ],
    [
     "B",
     "Non dubito quin possim. Dic mihi quid sit.",
     "I'm sure I can. Tell me what it is."
    ],
    [
     "A",
     "Non ausus sum cuiquam narrare. Volo intellegas.",
     "I didn't dare tell anyone. I want you to understand."
    ],
    [
     "B",
     "Bene. Fac sciam, si quid novi audieris.",
     "Fine. Let me know if you hear anything new."
    ]
   ],
   "qs": [
    {
     "q": "Does B know where Tom is?",
     "a": [
      "no",
      "no, B doesn't know"
     ]
    },
    {
     "q": "Why does B think Tom may not come?",
     "a": [
      "he may be ill",
      "perhaps he is ill",
      "ill",
      "sick"
     ]
    },
    {
     "q": "What does A ask B to do with the secret?",
     "a": [
      "keep it",
      "keep the secret",
      "understand"
     ]
    }
   ]
  },
  "text": {
   "title": "Secretum Thomae",
   "kind": "Story",
   "paras": [
    [
     "Thomas Mariam interrogavit num hoc plus quam semel fecisset. Maria se iratam esse dixit et nihil respondit. Thomas nesciebat quid faceret.",
     "Tom asked Mary whether she had done it more than once. Mary said she was angry and answered nothing. Tom did not know what to do."
    ],
    [
     "Postea Thomas amicum rogavit ut veniret. Amicus dixit se scire quis vicisset, sed non ausus est cuiquam narrare.",
     "Afterwards Tom asked a friend to come. The friend said he knew who had won, but he did not dare tell anyone."
    ],
    [
     "Tandem Maria Thomae dixit: Volo intellegas. Nescio quid illud verbum significet, sed non dubito quin verum sit.",
     "At last Mary said to Tom: I want you to understand. I don't know what that word means, but I don't doubt that it is true."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom ask Mary?",
     "a": [
      "whether she had done it more than once",
      "if she had done it more than once",
      "more than once"
     ]
    },
    {
     "q": "Why did the friend say nothing?",
     "a": [
      "he did not dare tell anyone",
      "he didn't dare",
      "he was afraid to tell"
     ]
    },
    {
     "q": "What does Mary not know?",
     "a": [
      "what the word means",
      "the meaning of the word"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Scientia potentia est: abstract nouns and nominalisation",
  "goal": "Talk about ideas and general truths with abstract nouns, and use the infinitive and gerund as nouns.",
  "can": [
   "Use abstract nouns as subjects and in other cases: Scientia potentia est; Nihil pretiosius valetudine",
   "Use the infinitive as a noun with a neuter adjective: Gallice loqui difficile est",
   "Use the gerund: Tempus est loquendi; Tempus mihi deest ad legendum"
  ],
  "words": [
   [
    "scientia",
    "knowledge",
    "n"
   ],
   [
    "sapientia",
    "wisdom",
    "n"
   ],
   [
    "veritas",
    "truth",
    "n"
   ],
   [
    "amor",
    "love",
    "n"
   ],
   [
    "pax",
    "peace",
    "n"
   ],
   [
    "iustitia",
    "justice",
    "n"
   ],
   [
    "vita",
    "life",
    "n"
   ],
   [
    "potentia",
    "power",
    "n"
   ],
   [
    "repetitio",
    "repetition",
    "n"
   ],
   [
    "amicitia",
    "friendship",
    "n"
   ],
   [
    "ars",
    "art, skill",
    "n"
   ],
   [
    "valetudo",
    "health",
    "n"
   ],
   [
    "ira",
    "anger",
    "n"
   ],
   [
    "avaritia",
    "greed",
    "n"
   ],
   [
    "pretiosa",
    "precious, valuable",
    "adj"
   ],
   [
    "loquendi",
    "of speaking (gerund)",
    "v"
   ],
   [
    "ad legendum",
    "for reading, to read (gerund)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: abstract nouns, the infinitive and the gerund as nouns",
   "summary": "Ideas are named by abstract nouns or by a verb used as a noun: Scientia potentia est (Knowledge is power), Gallice loqui difficile est (Speaking French is hard).",
   "body": [
    "Latin names ideas with abstract nouns, most of them feminine and ending in **-ia**, **-tia**, **-tas**, **-tio** or **-tudo**: **scientia**, **sapientia**, **veritas**, **repetitio**, **valetudo**. They stand as subjects without any article: **Scientia potentia est** 'Knowledge is power', **Ira et avaritia sunt periculosa** 'Fury and avarice are dangerous', **Amor caecus est** 'Love is blind'.",
    "These nouns take the ordinary cases. Ablative of comparison: **Nihil pretiosius valetudine** 'Nothing is more valuable than health'. Genitive: **Timor Domini est principium scientiae** 'The fear of the Lord is the beginning of knowledge'. After a preposition: **Pax sine iustitia non pax est, sed indutiae** 'Peace without justice is a ceasefire', **Sapientia nisi in veritate non invenitur** 'Wisdom is only found in truth'.",
    "A verb can also be a noun. Where English uses '-ing' as a subject, Latin uses the bare infinitive, and any adjective describing it is neuter: **Gallice loqui difficile est** 'Speaking French is hard', **Aquam bibere bonum est** 'Water is good to drink', **Mori naturale est** 'Death is natural', **Difficile est cogitare** 'Thinking is hard'. The infinitive can be the subject of placet too: **Nartis prolabi maxime Mariae placet** 'Mary likes skiing the best of all'.",
    "For the other cases the verb takes the gerund in **-ndi**, **-ndum**. The genitive gerund depends on a noun: **Tempus est loquendi** 'It's time to talk', **Ars scribendi est utilis** 'The art of writing is useful', **Libertatem loquendi libertatemque cogitationis habemus** 'We have freedom of speech and freedom of thought'. **Ad** with the accusative gerund gives a purpose: **Tempus mihi deest ad legendum** 'I have no time to read'.",
    "An abstract subject with a concrete verb is the favourite Latin shape for a generalisation or a proverb: **Amor omnia mutat** 'Love changes everything', **Labor omnia vincit** 'Work conquers all', **Veritas odium parit** 'The truth bears hatred', **Repetitio est mater studiorum** 'Repetition is the mother of learning', **Historia est magistra vitae**, **Pecunia mundum gubernat**."
   ],
   "ex": [
    [
     "Scientia potentia est.",
     "Knowledge is power."
    ],
    [
     "Ira et avaritia sunt periculosa.",
     "Fury and avarice are dangerous."
    ],
    [
     "Nihil pretiosius valetudine.",
     "Nothing is more valuable than health."
    ],
    [
     "Gallice loqui difficile est.",
     "Speaking French is hard."
    ],
    [
     "Tempus est loquendi.",
     "It's time to talk."
    ],
    [
     "Repetitio est mater studiorum.",
     "Repetition is the mother of learning."
    ]
   ],
   "drills": [
    [
     "Say in Latin: Knowledge is power.",
     [
      "Scientia potentia est.",
      "Scientia est potentia."
     ]
    ],
    [
     "Say in Latin: Nothing is more valuable than health.",
     [
      "Nihil pretiosius valetudine."
     ]
    ],
    [
     "Say in Latin: Speaking French is hard.",
     [
      "Gallice loqui difficile est."
     ]
    ],
    [
     "Say in Latin: It's time to talk.",
     [
      "Tempus est loquendi."
     ]
    ],
    [
     "Say in Latin: I have no time to read.",
     [
      "Tempus mihi deest ad legendum."
     ]
    ],
    [
     "Say in Latin: Love changes everything.",
     [
      "Amor omnia mutat."
     ]
    ]
   ],
   "mistake": [
    "Gallice loqui difficilis est.",
    "Gallice loqui difficile est.",
    "An infinitive used as a noun counts as neuter, so the predicate adjective is neuter difficile, not masculine or feminine difficilis."
   ]
  },
  "dialogue": {
   "title": "De scientia",
   "lines": [
    [
     "A",
     "Scientia potentia est, nonne?",
     "Knowledge is power, isn't it?"
    ],
    [
     "B",
     "Ita. Sed sapientia nisi in veritate non invenitur.",
     "Yes. But wisdom is only found in truth."
    ],
    [
     "A",
     "Difficile est cogitare! Mihi tempus deest ad legendum.",
     "Thinking is hard! I have no time to read."
    ],
    [
     "B",
     "Repetitio est mater studiorum. Ars scribendi quoque est utilis.",
     "Repetition is the mother of learning. The art of writing is useful too."
    ],
    [
     "A",
     "Interpretari mihi est taediosum.",
     "Translating is tedious to me."
    ],
    [
     "B",
     "Nihil pretiosius valetudine. Quiesce, si placet.",
     "Nothing is more valuable than health. Please rest."
    ],
    [
     "A",
     "Vita dura est, sed amor omnia mutat.",
     "Life is hard, but love changes everything."
    ]
   ],
   "qs": [
    {
     "q": "According to B, where alone is wisdom found?",
     "a": [
      "in truth",
      "truth"
     ]
    },
    {
     "q": "What does B call the mother of learning?",
     "a": [
      "repetition"
     ]
    },
    {
     "q": "What does A find tedious?",
     "a": [
      "translating",
      "translation",
      "to translate"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion piece (80 to 150 words) on what matters most in life: health, knowledge, money or friendship. Give a reason for your view, using abstract nouns as subjects, at least one infinitive used as a noun and one gerund.",
   "sub": "Abstract nouns in several cases (subject, ablative of comparison, genitive), an infinitive subject with a neuter adjective, a gerund with ad or in the genitive, and a clear reason for the opinion.",
   "use": [
    "scientia",
    "valetudo",
    "amicitia"
   ],
   "model": [
    "Mea sententia nihil pretiosius valetudine est. Scientia potentia est, sed sapientia nisi in veritate non invenitur. Amicitia est rerum pretiosissima, et amor omnia mutat. Pecunia mundum gubernat, sed pecunia non est amicitia. Difficile est cogitare sine otio; itaque tempus mihi deest ad legendum. Tandem satis pecuniae habeo, et omne otium quo egeo.",
    "Opens with an opinion, then supports it with abstract nouns in different cases, an infinitive subject with a neuter adjective and a gerund of purpose."
   ]
  }
 }
]);
