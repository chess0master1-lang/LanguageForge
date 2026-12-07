import { advBlock } from './_adv.js';

// Luxembourgish B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LB = advBlock('lb', 25, [
 {
  "level": "B1",
  "title": "Ech weess, datt …: reporting what people know and say",
  "goal": "Report what you know, believe or have heard, using datt-clauses with the verb at the end and reporting verbs like bericht and gesot.",
  "can": [
   "Say what you know or don't believe with Ech weess, datt … and Ech gleewen … net",
   "Report news with huet bericht, datt … and huet bestätegt, datt …",
   "Ask and say where someone is with an indirect question: erausfannen, wou hien ass"
  ],
  "words": [
   [
    "weess",
    "know, knows (I/he/she form of to know)",
    "v"
   ],
   [
    "datt",
    "that (introducing a clause)",
    "conj"
   ],
   [
    "dass",
    "that (spelling variant of datt)",
    "conj"
   ],
   [
    "gleewen",
    "to believe; (we/they) believe",
    "v"
   ],
   [
    "bericht",
    "reported (participle)",
    "v"
   ],
   [
    "bestätegt",
    "confirmed (participle)",
    "v"
   ],
   [
    "informéieren",
    "to inform; (they) report",
    "v"
   ],
   [
    "Geschicht",
    "story; history",
    "n"
   ],
   [
    "Noriichtenagentur",
    "news agency",
    "n"
   ],
   [
    "Erklärung",
    "statement, declaration",
    "n"
   ],
   [
    "Behaaptung",
    "claim, assertion",
    "n"
   ],
   [
    "erausfannen",
    "to find out",
    "v"
   ],
   [
    "nach ëmmer",
    "still",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reporting with datt: verb to the end",
   "summary": "After datt the verb goes last: Ech weess, datt den Tom daf ass. means I know that Tom is deaf.",
   "body": [
    "To say what you know, think or have heard, join a second clause with **datt** (also written **dass**). In that clause the conjugated verb moves to the very end: **Ech weess, datt den Tom daf ass.** \"I know that Tom is deaf.\" The verb **ass** closes the clause instead of following the subject. The corpus shows both spellings: **Ech weess, dass den Tom daf ass.**",
    "News and official statements use the perfect of a reporting verb, then the datt-clause: **D'Hamilton huet bestätegt, datt d'Howard University Hospital de Patient an engem stabillen Zoustand opgeholl huet.** The first **huet** belongs to the reporting verb (second position); the last **huet** closes the datt-clause. With the pluperfect: **Virdrun hat d'chineesesch Noriichtenagentur Xinhua bericht, datt e Fliger entféiert gouf.** Here **entféiert gouf** (was hijacked) stands at the end.",
    "In the present tense the pattern is the same: **Wëssenschaftler informéieren, datt d'Kollisioun zu enger gewalteger Explosioun geféiert huet.** A noun can also introduce the datt-clause: **Dës Theorie widdersprécht der Behaaptung, datt de Mound ganz fräi vu geologescher Aktivitéit ass.**",
    "Indirect questions work like datt-clauses: the question word starts the clause and the verb goes last. **Mir mussen erausfannen, wou hien ass.** \"We have to find out where he is.\" Compare the direct question pattern with the verb first: **Kenns du dee Mann?**",
    "To express belief or disbelief, use **gleewen** with **net** after the object: **Ech gleewen déi Geschicht net.** \"I don't believe that story.\" Add **nach ëmmer** for \"still\": **Ech gleewen et nach ëmmer net.** In news writing you will also meet reported words in the form **wier** (would be): **De Riichter huet dem Blake gesot, et wier \"bal onvermeidlech\", datt hien an de Prisong geschéckt géif.**"
   ],
   "ex": [
    [
     "Ech weess, datt den Tom daf ass.",
     "I know that Tom is deaf."
    ],
    [
     "Hie weess dat.",
     "He knows that."
    ],
    [
     "Ech gleewen déi Geschicht net.",
     "I don't believe that story."
    ],
    [
     "Virdrun hat d'chineesesch Noriichtenagentur Xinhua bericht, datt e Fliger entféiert gouf.",
     "Earlier the Chinese news agency Xinhua had reported that a plane had been hijacked."
    ],
    [
     "Wëssenschaftler informéieren, datt d'Kollisioun zu enger gewalteger Explosioun geféiert huet.",
     "Scientists report that the collision led to a violent explosion."
    ],
    [
     "Mir mussen erausfannen, wou hien ass.",
     "We have to find out where he is."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: I know that Tom is deaf.",
     [
      "Ech weess, datt den Tom daf ass.",
      "Ech weess, dass den Tom daf ass."
     ]
    ],
    [
     "Say in Luxembourgish: He knows that.",
     [
      "Hie weess dat."
     ]
    ],
    [
     "Say in Luxembourgish: I don't believe that story.",
     [
      "Ech gleewen déi Geschicht net."
     ]
    ],
    [
     "Say in Luxembourgish: I still don't believe it.",
     [
      "Ech gleewen et nach ëmmer net."
     ]
    ],
    [
     "Say in Luxembourgish: We have to find out where he is.",
     [
      "Mir mussen erausfannen, wou hien ass."
     ]
    ],
    [
     "Ask one friend (du) in Luxembourgish: Do you know that man?",
     [
      "Kenns du dee Mann?"
     ]
    ]
   ],
   "mistake": [
    "Ech weess, datt den Tom ass daf.",
    "Ech weess, datt den Tom daf ass.",
    "In a datt-clause the conjugated verb goes to the end of the clause."
   ]
  },
  "dialogue": {
   "title": "Have you read this?",
   "lines": [
    [
     "A",
     "Hutt Dir dat scho gelies?",
     "Have you read this yet?"
    ],
    [
     "B",
     "Nee. Wat ass lass?",
     "No. What's the matter?"
    ],
    [
     "A",
     "Virdrun hat d'chineesesch Noriichtenagentur Xinhua bericht, datt e Fliger entféiert gouf.",
     "Earlier the Chinese news agency Xinhua had reported that a plane had been hijacked."
    ],
    [
     "B",
     "Ech gleewen déi Geschicht net.",
     "I don't believe that story."
    ],
    [
     "A",
     "Mir mussen erausfannen, wou de Fliger ass.",
     "We have to find out where the plane is."
    ],
    [
     "B",
     "Jo, mir mussen et elo maachen.",
     "Yes, we must do it now."
    ]
   ],
   "qs": [
    {
     "q": "What had the news agency reported?",
     "a": [
      "That a plane had been hijacked",
      "A plane was hijacked"
     ]
    },
    {
     "q": "Does B believe the story?",
     "a": [
      "No",
      "No, B doesn't believe it"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wann Dir …, da …: real conditions",
  "goal": "Give advice and state real conditions with wann-clauses, putting the verb at the end of the wann-clause and first in the main clause that follows.",
  "can": [
   "Build a condition with wann and the verb at the end: wann Dir e bëssen héiflech sidd",
   "Start the main clause with da or dann and the verb: da braucht Dir kee separate Visa",
   "Apply the n-rule to wann: Wann Dir but Wa schonn"
  ],
  "words": [
   [
    "héiflech",
    "polite",
    "adj"
   ],
   [
    "da",
    "then (after a condition)",
    "adv"
   ],
   [
    "dann",
    "then",
    "adv"
   ],
   [
    "Visa",
    "visa",
    "n"
   ],
   [
    "separate",
    "separate (inflected)",
    "adj"
   ],
   [
    "u Land",
    "ashore",
    "phrase"
   ],
   [
    "Schëffausflich",
    "ship excursions",
    "n"
   ],
   [
    "romanesch",
    "Romance (of languages)",
    "adj"
   ],
   [
    "einfach",
    "easy; simple",
    "adj"
   ],
   [
    "Reeszäit",
    "travel time",
    "n"
   ],
   [
    "zousätzlech",
    "additional, extra",
    "adj"
   ],
   [
    "iwwerpréift",
    "check (polite imperative)",
    "v"
   ],
   [
    "Geleeënheet",
    "opportunity",
    "n"
   ],
   [
    "Vakanz",
    "holiday, vacation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Real conditions with wann",
   "summary": "The verb ends the wann-clause: wann Dir e bëssen héiflech sidd means if you are a little polite.",
   "body": [
    "A real (open) condition is introduced by **wann** \"if\". Like a datt-clause, the wann-clause sends its conjugated verb to the end: **wann Dir e bëssen héiflech sidd** (\"if you are a little polite\"), **wann Dir eng romanesch Sprooch kennt** (\"if you know a Romance language\").",
    "When the wann-clause comes first, the whole clause counts as the first element, so the main clause starts with its verb. Often **da** or **dann** (\"then\") marks the start: **Wann Dir nëmme mat Schëffausflich u Land gitt, da braucht Dir kee separate Visa (ab 2009).** Without da, the verb still comes first: **Onnéideg ze soen, wann Dir eng romanesch Sprooch kennt, gëtt et méi einfach Portugisesch ze léieren.** (gëtt before et).",
    "When the main clause comes first, it keeps normal word order and the wann-clause follows: **Dat abrupt Optriede vun de Paräiser verflitt séier, wann Dir e bëssen héiflech sidd.**",
    "Advice often puts a polite command after **dann**: **Wann Dir zousätzlech Reeszäit hutt, dann iwwerpréift, wéi Äre Gesamttarif fir Afrika géint e Weltreestarif ofschneit.** Here **iwwerpréift** is the polite imperative \"check\".",
    "The n-rule you learned for verbs also affects **wann**: it keeps its n before a vowel or d, t, z, h, n (**Wann Dir**), but drops it before most other consonants: **Wa schonn eleng d'Fotograféiere vun eppes net erlaabt ass, da sollt een net emol drun denken, e Video dovun ze maachen.**"
   ],
   "ex": [
    [
     "Dat abrupt Optriede vun de Paräiser verflitt séier, wann Dir e bëssen héiflech sidd.",
     "Parisians' abrupt manner quickly disappears if you are a little polite."
    ],
    [
     "Wann Dir nëmme mat Schëffausflich u Land gitt, da braucht Dir kee separate Visa (ab 2009).",
     "If you only go ashore on ship excursions, you don't need a separate visa (as of 2009)."
    ],
    [
     "Onnéideg ze soen, wann Dir eng romanesch Sprooch kennt, gëtt et méi einfach Portugisesch ze léieren.",
     "Needless to say, if you know a Romance language, it is easier to learn Portuguese."
    ],
    [
     "Wann Dir zousätzlech Reeszäit hutt, dann iwwerpréift, wéi Äre Gesamttarif fir Afrika géint e Weltreestarif ofschneit.",
     "If you have additional travel time, check how your total fare to Africa compares with a round-the-world fare."
    ],
    [
     "Wa schonn eleng d'Fotograféiere vun eppes net erlaabt ass, da sollt een net emol drun denken, e Video dovun ze maachen.",
     "If just taking a photo of something isn't allowed, then you shouldn't even think of making a video of it."
    ]
   ],
   "drills": [
    [
     "Say with polite Dir, verb at the end: if you are a little polite",
     [
      "wann Dir e bëssen héiflech sidd"
     ]
    ],
    [
     "Say with polite Dir, verb at the end: if you know a Romance language",
     [
      "wann Dir eng romanesch Sprooch kennt"
     ]
    ],
    [
     "Say with polite Dir, verb at the end: if you have additional travel time",
     [
      "wann Dir zousätzlech Reeszäit hutt"
     ]
    ],
    [
     "After a wann-clause, say with da and polite Dir: then you don't need a separate visa",
     [
      "da braucht Dir kee separate Visa"
     ]
    ],
    [
     "After a wann-clause, with the verb first: it is easier to learn Portuguese",
     [
      "gëtt et méi einfach Portugisesch ze léieren"
     ]
    ],
    [
     "Write wann followed by schonn, applying the n-rule.",
     [
      "wa schonn"
     ]
    ]
   ],
   "mistake": [
    "wann Dir sidd e bëssen héiflech",
    "wann Dir e bëssen héiflech sidd",
    "In a wann-clause the conjugated verb goes to the end."
   ]
  },
  "dialogue": {
   "title": "Before the trip",
   "lines": [
    [
     "A",
     "Ech kann elo net krank ginn, meng Vakanz fänkt muer op!",
     "I can't get sick now, my holiday starts tomorrow!"
    ],
    [
     "B",
     "Hutt Dir Är Kofferen scho gepaakt?",
     "Have you packed your bags yet?"
    ],
    [
     "A",
     "Jo. Brauch ech e Visa?",
     "Yes. Do I need a visa?"
    ],
    [
     "B",
     "Wann Dir nëmme mat Schëffausflich u Land gitt, da braucht Dir kee separate Visa (ab 2009).",
     "If you only go ashore on ship excursions, you don't need a separate visa (as of 2009)."
    ],
    [
     "A",
     "A wann ech zousätzlech Reeszäit hunn?",
     "And if I have additional travel time?"
    ],
    [
     "B",
     "Wann Dir zousätzlech Reeszäit hutt, dann iwwerpréift, wéi Äre Gesamttarif fir Afrika géint e Weltreestarif ofschneit.",
     "If you have additional travel time, check how your total fare to Africa compares with a round-the-world fare."
    ]
   ],
   "qs": [
    {
     "q": "When does A's holiday start?",
     "a": [
      "Tomorrow"
     ]
    },
    {
     "q": "Does A need a separate visa for ship excursions?",
     "a": [
      "No",
      "No, not if A only goes ashore on ship excursions"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague is about to travel abroad for the first time. Write them a short note of practical advice (80–150 words) in polite Dir, using at least three wann-clauses with the verb at the end and at least one main clause that starts with da or dann.",
   "sub": "A good answer uses polite Dir throughout, puts the verb last in every wann-clause, starts the following main clause with its verb (often after da/dann), and gives concrete advice about visas, languages, manners or fares.",
   "use": [
    "héiflech",
    "zousätzlech",
    "Reeszäit"
   ],
   "model": [
    "Moie Madame Schneider! Wann Dir laang an engem frieme Land bleiwe wëllt, da musst Dir am Viraus e Visa ufroen. Vergiesst net, Äre Pass matzebréngen! Wann Dir bëlleg reese wëllt, da vergläicht d'Präisser, ier Dir en Ticket kaaft. Wann Dir e bëssen héiflech sidd, da sinn d'Leit och héiflech mat Iech. Wann Dir zousätzlech Reeszäit hutt, da besicht och eng zweet Stad. Wann Dir eppes net verstitt, da frot d'Leit am Hotel. Wann Dir Hëllef braucht, da rufft mech un. Gutt Rees!",
    "Each piece of advice is a real condition: the verb closes every wann-clause and the main clause starts with da and its verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Hutt Dir dat scho gelies? Experiences and results",
  "goal": "Talk about what has already happened and what is still going on, using the perfect with scho and the present with scho säit.",
  "can": [
   "Ask whether something has happened yet: Hutt Dir dat scho gelies?",
   "Report a result that matters now: Ech hunn d'App geläscht",
   "Say how long a situation has lasted with scho säit: Mir wunne scho säit dräi Joer an dëser Stad"
  ],
  "words": [
   [
    "scho",
    "already; yet (in questions)",
    "adv"
   ],
   [
    "säit",
    "since; for (a period up to now)",
    "prep"
   ],
   [
    "genuch",
    "enough",
    "adv"
   ],
   [
    "fäerdeg",
    "finished, ready",
    "adj"
   ],
   [
    "gelies",
    "read (participle)",
    "v"
   ],
   [
    "geläscht",
    "deleted; put out (participle)",
    "v"
   ],
   [
    "gepaakt",
    "packed (participle)",
    "v"
   ],
   [
    "Kofferen",
    "suitcases, bags",
    "n"
   ],
   [
    "kritt",
    "received, got (participle)",
    "v"
   ],
   [
    "Mail",
    "e-mail",
    "n"
   ],
   [
    "opgehuewen",
    "lifted, cancelled (participle)",
    "v"
   ],
   [
    "D’Ausgangsspär",
    "the curfew",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: scho and scho säit",
   "summary": "Hutt Dir dat scho gelies? means Have you read this yet?: the perfect with scho asks whether something has happened by now.",
   "body": [
    "For experiences and for results that matter now, Luxembourgish uses the perfect: a form of **hunn** or **sinn** in second position and the participle at the end. **Ech hunn den Hond gesinn.** \"I've seen the dog.\" **Ech hunn d'App geläscht.** \"I've deleted the app\" (and it is gone now).",
    "**scho** means \"already\" in statements and \"yet\" in questions. It stands in the middle of the clause, before the participle: **Hutt Dir dat scho gelies?** \"Have you read this yet?\" **Hues du mäi Mail scho kritt?** \"Have you got my e-mail yet?\" With an adjective it comes before the adjective: **Sidd Dir scho fäerdeg?** \"Have you finished yet?\" (literally: are you already finished?).",
    "A situation that began in the past and still continues takes the present tense with **scho säit**: **Mir wunne scho säit dräi Joer an dëser Stad.** \"We've already lived in this city for three years.\" English uses the perfect here; Luxembourgish uses the present (**wunne**, with the n-rule dropping the n before s).",
    "A resulting state can be stated with **sinn** and a participle: **D’Ausgangsspär ass opgehuewen!** \"The curfew has been lifted!\" Remember the n-rule in the perfect too: **Mir hu genuch gesinn.** (hu before g)."
   ],
   "ex": [
    [
     "Ech hunn den Hond gesinn.",
     "I've seen the dog."
    ],
    [
     "Mir hu genuch gesinn.",
     "We've seen enough."
    ],
    [
     "Hutt Dir dat scho gelies?",
     "Have you read this yet?"
    ],
    [
     "Sidd Dir scho fäerdeg?",
     "Have you finished yet?"
    ],
    [
     "Mir wunne scho säit dräi Joer an dëser Stad.",
     "We've already lived in this city for three years."
    ],
    [
     "D’Ausgangsspär ass opgehuewen!",
     "The curfew has been lifted!"
    ]
   ],
   "drills": [
    [
     "Ask politely (Dir) in Luxembourgish: Have you read this yet?",
     [
      "Hutt Dir dat scho gelies?"
     ]
    ],
    [
     "Ask politely (Dir) in Luxembourgish: Have you finished yet?",
     [
      "Sidd Dir scho fäerdeg?"
     ]
    ],
    [
     "Ask a friend (du) in Luxembourgish: Have you got my e-mail yet?",
     [
      "Hues du mäi Mail scho kritt?"
     ]
    ],
    [
     "Say in Luxembourgish: I've deleted the app.",
     [
      "Ech hunn d'App geläscht."
     ]
    ],
    [
     "Say in Luxembourgish: We've already lived in this city for three years.",
     [
      "Mir wunne scho säit dräi Joer an dëser Stad."
     ]
    ],
    [
     "Say in Luxembourgish: We've seen enough.",
     [
      "Mir hu genuch gesinn."
     ]
    ]
   ],
   "mistake": [
    "Mir hu scho säit dräi Joer an dëser Stad gewunnt.",
    "Mir wunne scho säit dräi Joer an dëser Stad.",
    "For a situation that still continues, use the present tense with scho säit, not the perfect."
   ]
  },
  "dialogue": {
   "title": "Ready to go?",
   "lines": [
    [
     "A",
     "Hutt Dir Är Kofferen scho gepaakt?",
     "Have you packed your bags yet?"
    ],
    [
     "B",
     "Jo, ech si scho fäerdeg. Hutt Dir mäi Mail scho kritt?",
     "Yes, I'm already finished. Have you got my e-mail yet?"
    ],
    [
     "A",
     "Jo, ech hunn et gelies.",
     "Yes, I've read it."
    ],
    [
     "B",
     "D’Ausgangsspär ass opgehuewen!",
     "The curfew has been lifted!"
    ],
    [
     "A",
     "Ech gleewen et nach ëmmer net.",
     "I still don't believe it."
    ],
    [
     "B",
     "Mir mussen elo goen.",
     "We must go now."
    ]
   ],
   "qs": [
    {
     "q": "Has B finished packing?",
     "a": [
      "Yes",
      "Yes, B is already finished"
     ]
    },
    {
     "q": "What news was in B's e-mail?",
     "a": [
      "The curfew has been lifted",
      "That the curfew was lifted"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Fir d'éischt …, schlussendlech: telling events in order",
  "goal": "Narrate past events in sequence with fir d'éischt, duerno, schlussendlech, wéi-clauses and virun / no.",
  "can": [
   "Order events with fir d'éischt, duerno, virdrun, säitdeem and schlussendlech",
   "Say when something happened with wéi and the verb at the end: wéi de Beamten ukomm ass",
   "Use virum and nom (virun dem, no dem) before a noun: virum Examen, nom Grousse Präis"
  ],
  "words": [
   [
    "fir d'éischt",
    "first, at first",
    "phrase"
   ],
   [
    "duerno",
    "afterwards, then",
    "adv"
   ],
   [
    "schlussendlech",
    "in the end, eventually",
    "adv"
   ],
   [
    "säitdeem",
    "since then",
    "adv"
   ],
   [
    "virdrun",
    "before that, earlier",
    "adv"
   ],
   [
    "virum",
    "before the (virun + dem)",
    "prep"
   ],
   [
    "nom",
    "after the (no + dem)",
    "prep"
   ],
   [
    "Zäitpunkt",
    "point in time, moment",
    "n"
   ],
   [
    "Examen",
    "exam",
    "n"
   ],
   [
    "Wunneng",
    "flat, apartment",
    "n"
   ],
   [
    "Pompjee",
    "firefighters",
    "n"
   ],
   [
    "Feier",
    "fire",
    "n"
   ],
   [
    "Awunner",
    "residents, inhabitants",
    "n"
   ],
   [
    "Untersuchung",
    "inquiry, investigation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "D'Wunneng ass explodéiert, wéi de Beamten ukomm ass. means The flat exploded when the official arrived: wéi with the verb at the end for a single past event.",
   "body": [
    "To open a sequence, use **fir d'éischt** \"first, at first\". When it starts the sentence, the verb follows straight after it: **Fir d'éischt muss de Schalter fir d'Luuchthalterung ausgeschalt oder de Kabel getrennt ginn.** Inside a sentence it works the same way: **Hie gouf fir d'éischt am James Paget Hospital zu Great Yarmouth ageliwwert.**",
    "For a single event in the past, \"when\" is **wéi**, and the verb goes to the end of the wéi-clause: **D'Wunneng ass explodéiert, wéi de Beamten ukomm ass.** \"The flat exploded when the official arrived.\" For conditions and general situations, the previous unit used **wann** instead.",
    "Before a noun, \"before\" is **virun** and \"after\" is **no**; with dem they contract to **virum** and **nom**: **Ech war nervös virum Examen.** \"I was nervous before the exam.\" **De Piquet Jr. gouf nom Grousse Präis vun Ungarn 2009 entlooss.** \"Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.\" With a feminine noun: **Ongeféier 10 Minutte virun der geplangter Landung ass e beim zweete Versuch verschwonnen.**",
    "Linking adverbs take first position and the verb comes next: **virdrun** \"earlier\" (**Virdrun hat d'chineesesch Noriichtenagentur Xinhua bericht, ...**), **säitdeem** \"since then\" (**Säitdeem ass d'wirtschaftlech Gréisst vu China ëm dat 90-facht vergréissert.**), and **schlussendlech** \"in the end\", which can also sit mid-sentence: **D'Rettungsmannschafte vun de Pompjee hunn d'Feier schlussendlech géint 23.35 Auer geläscht.** A simple span of time uses dates with **bis**: **Hien ass 1945 bäigetrueden a bis 1958 bliwwen.**"
   ],
   "ex": [
    [
     "D'Wunneng ass explodéiert, wéi de Beamten ukomm ass.",
     "The flat exploded when the official arrived."
    ],
    [
     "Ech war nervös virum Examen.",
     "I was nervous before the exam."
    ],
    [
     "De Piquet Jr. gouf nom Grousse Präis vun Ungarn 2009 entlooss.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Hien ass 1945 bäigetrueden a bis 1958 bliwwen.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "D'Rettungsmannschafte vun de Pompjee hunn d'Feier schlussendlech géint 23.35 Auer geläscht.",
     "The fire brigade's rescue crews eventually put out the fire by 23:35."
    ],
    [
     "Säitdeem ass d'wirtschaftlech Gréisst vu China ëm dat 90-facht vergréissert.",
     "Since then, China's economic size has grown ninetyfold."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: I was nervous before the exam.",
     [
      "Ech war nervös virum Examen."
     ]
    ],
    [
     "Say in Luxembourgish: The flat exploded when the official arrived.",
     [
      "D'Wunneng ass explodéiert, wéi de Beamten ukomm ass."
     ]
    ],
    [
     "Say in Luxembourgish: He joined them in 1945 and stayed until 1958.",
     [
      "Hien ass 1945 bäigetrueden a bis 1958 bliwwen."
     ]
    ],
    [
     "Say in Luxembourgish: No one was in the flat.",
     [
      "Et war keen an der Wunneng."
     ]
    ],
    [
     "Write the contraction of virun + dem, as in 'before the exam'.",
     [
      "virum"
     ]
    ],
    [
     "Write the contraction of no + dem, as in 'after the Grand Prix'.",
     [
      "nom"
     ]
    ]
   ],
   "mistake": [
    "D'Wunneng ass explodéiert, wéi de Beamten ass ukomm.",
    "D'Wunneng ass explodéiert, wéi de Beamten ukomm ass.",
    "In a wéi-clause the conjugated verb goes to the very end, after the participle."
   ]
  },
  "dialogue": {
   "title": "After the exam",
   "lines": [
    [
     "A",
     "Wéi war den Examen?",
     "How was the exam?"
    ],
    [
     "B",
     "Ech war nervös virum Examen.",
     "I was nervous before the exam."
    ],
    [
     "A",
     "An duerno?",
     "And afterwards?"
    ],
    [
     "B",
     "Fir d'éischt war et schwéier, mee duerno war et einfach.",
     "At first it was hard, but afterwards it was easy."
    ],
    [
     "A",
     "Hues du d'Resultat scho kritt?",
     "Have you got the result yet?"
    ],
    [
     "B",
     "Nee, nach net.",
     "No, not yet."
    ]
   ],
   "qs": [
    {
     "q": "How did B feel before the exam?",
     "a": [
      "Nervous"
     ]
    },
    {
     "q": "Has B got the result?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  },
  "text": {
   "title": "Explosion on Macbeth Street",
   "kind": "Article",
   "paras": [
    [
     "Laut Berichter ass en Appartement op der Macbeth Street wéinst enger Gasfuite explodéiert. Et war keen an der Wunneng.",
     "According to reports, an apartment on Macbeth Street exploded because of a gas leak. No one was inside the apartment."
    ],
    [
     "D'Wunneng ass explodéiert, wéi de Beamten ukomm ass. D'Rettungsmannschafte vun de Pompjee hunn d'Feier schlussendlech géint 23.35 Auer geläscht.",
     "The flat exploded when the official arrived. The fire brigade's rescue crews eventually put out the fire by 23:35."
    ],
    [
     "Zu deem Zäitpunkt goufe bal 100 Awunner aus dem Gebitt evakuéiert. Et gouf eng Untersuchung ageleet.",
     "At that point nearly 100 residents were evacuated from the area. An inquiry was opened."
    ]
   ],
   "qs": [
    {
     "q": "Why did the apartment explode?",
     "a": [
      "Because of a gas leak",
      "A gas leak"
     ]
    },
    {
     "q": "Was anyone inside the apartment?",
     "a": [
      "No",
      "No one"
     ]
    },
    {
     "q": "Around what time was the fire put out?",
     "a": [
      "23:35",
      "Around 11:35 pm"
     ]
    },
    {
     "q": "How many residents were evacuated?",
     "a": [
      "Nearly 100",
      "About 100"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Wéinst, opgrond vun, deemno: cause and effect",
  "goal": "Explain causes and consequences across sentences with wéinst, opgrond vun, well, deemno, doduerch, domat and zu … féieren.",
  "can": [
   "Name a cause with wéinst or opgrond vun plus the dative: wéinst enger Gasfuite",
   "Draw a consequence with deemno, doduerch, domat or als Folleg dovu and the verb next",
   "Say what something led to or caused with zu … geféiert and verursaacht"
  ],
  "words": [
   [
    "wéinst",
    "because of",
    "prep"
   ],
   [
    "opgrond vun",
    "on account of, due to",
    "phrase"
   ],
   [
    "deemno",
    "so, accordingly",
    "adv"
   ],
   [
    "doduerch",
    "as a result, thereby",
    "adv"
   ],
   [
    "domat",
    "thus, with that",
    "adv"
   ],
   [
    "als Folleg dovu",
    "as a result of this",
    "phrase"
   ],
   [
    "Follgen",
    "consequences",
    "n"
   ],
   [
    "verursaacht",
    "caused (participle)",
    "v"
   ],
   [
    "geféiert",
    "led (participle of féieren; zu … féieren: to lead to)",
    "v"
   ],
   [
    "Holz",
    "wood",
    "n"
   ],
   [
    "Bëscher",
    "forests",
    "n"
   ],
   [
    "Klima",
    "climate",
    "n"
   ],
   [
    "Uewerflächespannung",
    "surface tension",
    "n"
   ],
   [
    "verschlësselt",
    "encrypted",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Et gouf keng grouss Bëscher a Kanaan, deemno war Holz extreem deier. means There were no large forests in Canaan, so wood was extremely expensive.",
   "body": [
    "A cause can be packed into a noun phrase after **wéinst** \"because of\" or **opgrond vun** \"on account of\"; both take the dative: **Laut Berichter ass en Appartement op der Macbeth Street wéinst enger Gasfuite explodéiert.** (wéinst enger) and **D'Stolnol schwëmmt opgrond vun der Uewerflächespannung um Waasser.** (vun der). This is typical of written, compact style.",
    "A full cause clause starts with **well**, which sends the verb to the end. If the well-clause comes first, the main clause opens with its verb: **Well Montevideo südlech vum Äquator läit, ass et do Summer, wann et Wanter op der nërdlecher Hemisphär ass an ëmgekéiert.** (läit at the end, then ass et).",
    "To draw a consequence in the next clause or sentence, put a linking adverb first and the verb straight after it: **deemno war Holz extreem deier**; **Doduerch konnte Zoomobjektiver Biller an enger Qualitéit schafen, ...**; **Als Folleg dovu sinn zwou Fëschaarten ausgestuerwen ...** **domat** can also follow **an**: **Se si verschlësselt an domat méi schwiereg auszespionéieren.**",
    "Verbs of causing: **zu eppes féieren** \"to lead to something\": **Wëssenschaftler informéieren, datt d'Kollisioun zu enger gewalteger Explosioun geféiert huet.** and **verursaachen** \"to cause\": **Seng Iwwerreschter hunn um gréissten Deel vun den Insele Schauere verursaacht, ...** Serious results are **gravéierend Follgen**: **Ausserdeem huet et gravéierend Follgen, wann Dir dat net maacht: Wuesstemdepressioun, Mangelernärung a schlussendlech den Doud.**"
   ],
   "ex": [
    [
     "Et gouf keng grouss Bëscher a Kanaan, deemno war Holz extreem deier.",
     "There were no large forests in Canaan, so wood was extremely expensive."
    ],
    [
     "D'Stolnol schwëmmt opgrond vun der Uewerflächespannung um Waasser.",
     "The steel needle floats on the water because of surface tension."
    ],
    [
     "Well Montevideo südlech vum Äquator läit, ass et do Summer, wann et Wanter op der nërdlecher Hemisphär ass an ëmgekéiert.",
     "Because Montevideo lies south of the Equator, it is summer there when it is winter in the Northern Hemisphere, and vice versa."
    ],
    [
     "Als Folleg dovu sinn zwou Fëschaarten ausgestuerwen an zwou anerer sinn op der rouder Lëscht gelant, ënner anerem de Gila cypha.",
     "As a result, two fish species have died out and two others have landed on the red list, among them the Gila cypha."
    ],
    [
     "Se si verschlësselt an domat méi schwiereg auszespionéieren.",
     "They are encrypted and thus harder to spy on."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish (dative after wéinst): because of a gas leak",
     [
      "wéinst enger Gasfuite"
     ]
    ],
    [
     "Say in Luxembourgish: on account of the surface tension",
     [
      "opgrond vun der Uewerflächespannung"
     ]
    ],
    [
     "Say in Luxembourgish, using deemno: There were no large forests in Canaan, so wood was extremely expensive.",
     [
      "Et gouf keng grouss Bëscher a Kanaan, deemno war Holz extreem deier."
     ]
    ],
    [
     "Say in Luxembourgish: The steel needle floats on the water because of surface tension.",
     [
      "D'Stolnol schwëmmt opgrond vun der Uewerflächespannung um Waasser."
     ]
    ],
    [
     "Say in Luxembourgish, using domat: They are encrypted and thus harder to spy on.",
     [
      "Se si verschlësselt an domat méi schwiereg auszespionéieren."
     ]
    ],
    [
     "Write the three-word connector meaning 'as a result of this'.",
     [
      "als Folleg dovu"
     ]
    ]
   ],
   "mistake": [
    "Deemno Holz war extreem deier.",
    "deemno war Holz extreem deier",
    "A linking adverb in first position is followed directly by the verb."
   ]
  },
  "dialogue": {
   "title": "Why is that?",
   "lines": [
    [
     "A",
     "Firwat schwëmmt d'Stolnol?",
     "Why does the steel needle float?"
    ],
    [
     "B",
     "D'Stolnol schwëmmt opgrond vun der Uewerflächespannung um Waasser.",
     "The steel needle floats on the water because of surface tension."
    ],
    [
     "A",
     "A firwat ass et zu Montevideo elo Summer?",
     "And why is it summer in Montevideo now?"
    ],
    [
     "B",
     "Well Montevideo südlech vum Äquator läit, ass et do Summer, wann et Wanter op der nërdlecher Hemisphär ass an ëmgekéiert.",
     "Because Montevideo lies south of the Equator, it is summer there when it is winter in the Northern Hemisphere, and vice versa."
    ],
    [
     "A",
     "Firwat war Holz a Kanaan esou deier?",
     "Why was wood so expensive in Canaan?"
    ],
    [
     "B",
     "Et gouf keng grouss Bëscher a Kanaan, deemno war Holz extreem deier.",
     "There were no large forests in Canaan, so wood was extremely expensive."
    ],
    [
     "A",
     "Dat schéngt vernünfteg.",
     "That seems sensible."
    ]
   ],
   "qs": [
    {
     "q": "Why does the steel needle float?",
     "a": [
      "Because of surface tension",
      "Surface tension"
     ]
    },
    {
     "q": "Why was wood expensive in Canaan?",
     "a": [
      "There were no large forests",
      "Because there were no large forests"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an explanatory paragraph (80–150 words) about how climate and natural resources shaped life in an ancient region. Link at least two causes to their consequences with well, wéinst, deemno, doduerch or als Folleg dovu.",
   "sub": "A good answer names concrete causes (climate, missing resources), states their consequences in the next clause or sentence with a linking adverb followed by the verb, and stays factual and impersonal.",
   "use": [
    "deemno",
    "Holz",
    "Klima"
   ],
   "model": [
    "Am waarme Klima vum Noen Oste waren Haiser net esou wichteg. Doduerch huet sech de gréissten Deel vum Liewe vun der hebräescher Famill am Fräien ofgespillt. Et gouf keng grouss Bëscher a Kanaan, deemno war Holz extreem deier. Well Holz esou deier war, war Steen e wichtegt Material fir d'Haiser. Am alen Ägypten war de Nil wichteg, well de Reen do rar war. D'Iwwerschwemmunge vum Nil hunn all Joer fruchtbar Äerd op d'Felder bruecht. Als Folleg dovu konnten d'Baueren do Liewensmëttel fir vill Leit produzéieren.",
    "It moves from causes (climate, lack of forests, the Nile floods) to consequences, with doduerch, deemno and als Folleg dovu followed directly by the verb."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Du, dir oder Dir? Register and polite address",
  "goal": "Choose between du, dir and polite Dir, with matching verb endings, possessives (Är, Äre, Ärem) and object forms (Iech), and recognise formal written advice.",
  "can": [
   "Switch verb forms between du and Dir: Kenns du …? / Kennt Dir …?",
   "Use the polite possessives and object form: Äre Pass, no Ärem Reesdatum, Iech",
   "Recognise impersonal een and polite commands in formal advice texts"
  ],
  "words": [
   [
    "Dir",
    "you (polite, one or more people)",
    "pron"
   ],
   [
    "Är",
    "your (polite, feminine and plural)",
    "det"
   ],
   [
    "Äre",
    "your (polite, masculine)",
    "det"
   ],
   [
    "Ärem",
    "your (polite, dative)",
    "det"
   ],
   [
    "Iech",
    "you, yourself (polite object form)",
    "pron"
   ],
   [
    "kenns",
    "(you, du) know",
    "v"
   ],
   [
    "Pass",
    "passport",
    "n"
   ],
   [
    "gülteg",
    "valid",
    "adj"
   ],
   [
    "Reesdatum",
    "travel date",
    "n"
   ],
   [
    "Suelen",
    "soles (of shoes)",
    "n"
   ],
   [
    "rutscheg",
    "slippery",
    "adj"
   ],
   [
    "erlaabt",
    "allowed",
    "adj"
   ],
   [
    "Gaart",
    "garden",
    "n"
   ],
   [
    "léif",
    "kind, nice",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address: du, dir and Dir",
   "summary": "Kenns du dee Mann? and Kennt Dir dee Mann? both mean Do you know that man?: du for one friend, polite Dir with the -t form.",
   "body": [
    "Luxembourgish has three words for \"you\": **du** for one person you know well, **dir** for several people you know well, and **Dir** (written with a capital) as the polite form for one or more people. The verb changes with them: **Kenns du dee Mann?** versus **Kennt Dir dee Mann?** and, informally to a group, **Kennt dir dee Mann?**",
    "The same split runs through common verbs: **Wéini hues du Gebuertsdag?** versus **Wéini hutt Dir Gebuertsdag?**; with the modal: **Du muss mir net hëllefen.** versus **Dir musst mir net hëllefen.** Polite Dir always takes the same verb form as the plural.",
    "The possessive and object forms of polite Dir are capitalised too: **Äre**, **Ärem**, **Är**, **Iech**. **Äre Pass muss op d'mannst 6 Méint no Ärem Reesdatum gülteg sinn.** (Äre Pass, no Ärem Reesdatum); **Hutt Dir Är Kofferen scho gepaakt?**; **Wann Dir zu Balkonie sidd, hutt Dir Zäit, Iech selwer ze verwinnen, ...** (Iech = yourself).",
    "Guidebooks and notices address the reader as **Dir** and give advice with polite imperatives ending in -t: **iwwerpréift am Viraus mat de Proprietairen, wat eng akzeptabel Bezuelmethod ass.** For general rules they also use impersonal **een** (\"one\"): **Wa schonn eleng d'Fotograféiere vun eppes net erlaabt ass, da sollt een net emol drun denken, e Video dovun ze maachen.**"
   ],
   "ex": [
    [
     "Kenns du dee Mann?",
     "Do you know that man? (to one friend)"
    ],
    [
     "Kennt Dir dee Mann?",
     "Do you know that man? (polite)"
    ],
    [
     "Wéini hues du Gebuertsdag?",
     "When is your birthday? (to a friend)"
    ],
    [
     "Wéini hutt Dir Gebuertsdag?",
     "When is your birthday? (polite)"
    ],
    [
     "Dir musst mir net hëllefen.",
     "You don't have to help me. (polite or plural)"
    ],
    [
     "Äre Pass muss op d'mannst 6 Méint no Ärem Reesdatum gülteg sinn.",
     "Your passport must be valid for at least 6 months after your travel date."
    ]
   ],
   "drills": [
    [
     "Ask a friend (du) in Luxembourgish: When is your birthday?",
     [
      "Wéini hues du Gebuertsdag?"
     ]
    ],
    [
     "Ask your manager politely (Dir) in Luxembourgish: When is your birthday?",
     [
      "Wéini hutt Dir Gebuertsdag?"
     ]
    ],
    [
     "Tell a friend (du) in Luxembourgish: You don't have to help me.",
     [
      "Du muss mir net hëllefen."
     ]
    ],
    [
     "Tell an older neighbour politely (Dir) in Luxembourgish: You don't have to help me.",
     [
      "Dir musst mir net hëllefen."
     ]
    ],
    [
     "Ask one friend (du) in Luxembourgish: Do you know that man?",
     [
      "Kenns du dee Mann?"
     ]
    ],
    [
     "Write the polite form of 'your passport'.",
     [
      "Äre Pass"
     ]
    ]
   ],
   "mistake": [
    "Kenns Dir dee Mann?",
    "Kennt Dir dee Mann?",
    "Polite Dir takes the plural verb form ending in -t, not the du form."
   ]
  },
  "dialogue": {
   "title": "At the cruise desk",
   "lines": [
    [
     "A",
     "Moien. Hutt Dir Äre Pass?",
     "Hello. Do you have your passport?"
    ],
    [
     "B",
     "Jo. Brauch ech e Visa?",
     "Yes. Do I need a visa?"
    ],
    [
     "A",
     "Croisièrespassagéier si vun der Visasflicht befreit.",
     "Cruise passengers are exempt from the visa requirement."
    ],
    [
     "B",
     "Merci. Wat brauch ech nach?",
     "Thank you. What else do I need?"
    ],
    [
     "A",
     "Dir braucht op d'mannst Schong mat gëeegente Suelen. Summerschong sinn op Äis a Schnéi normalerweis ganz rutscheg.",
     "At a minimum you need shoes with suitable soles. Summer shoes are usually very slippery on ice and snow."
    ],
    [
     "B",
     "Merci. Dir sidd ganz léif.",
     "Thank you. You are very kind."
    ]
   ],
   "qs": [
    {
     "q": "Do cruise passengers need a visa?",
     "a": [
      "No",
      "No, they are exempt"
     ]
    },
    {
     "q": "Why are summer shoes a problem?",
     "a": [
      "They are very slippery on ice and snow",
      "They are slippery"
     ]
    },
    {
     "q": "Which form of 'you' do the speakers use?",
     "a": [
      "Dir",
      "Polite Dir"
     ]
    }
   ]
  },
  "text": {
   "title": "Before you travel",
   "kind": "Article",
   "paras": [
    [
     "Et gëtt vill Saachen, déi Dir berücksichtege musst, éier a wann Dir anzwousch hi reest. Äre Pass muss op d'mannst 6 Méint no Ärem Reesdatum gülteg sinn.",
     "There are many things you have to consider before and when you travel somewhere. Your passport must be valid for at least 6 months after your travel date."
    ],
    [
     "Op den ofgeleeënen Insele gi Kreditkaarte warscheinlech net akzeptéiert, obwuel d'brittesch an d'US-Wärung ugeholl ginn; iwwerpréift am Viraus mat de Proprietairen, wat eng akzeptabel Bezuelmethod ass.",
     "On the outlying islands credit cards will probably not be accepted, although British and US currency may be taken; check in advance with the owners what an acceptable payment method is."
    ],
    [
     "Wann Dir e formell ugeluechte Gaart besicht, da gitt Dir och ouni Diskussioun erausgehäit, wann Dir \"Exemplare\" sammelt. Wa schonn eleng d'Fotograféiere vun eppes net erlaabt ass, da sollt een net emol drun denken, e Video dovun ze maachen.",
     "If you visit a formally laid-out garden, you will be thrown out without discussion if you collect \"specimens\". If just taking a photo of something isn't allowed, then one shouldn't even think of making a video of it."
    ]
   ],
   "qs": [
    {
     "q": "How long must your passport be valid?",
     "a": [
      "At least 6 months after your travel date",
      "6 months"
     ]
    },
    {
     "q": "What should you check with the owners in advance?",
     "a": [
      "What payment method is acceptable",
      "Which payment method they accept"
     ]
    },
    {
     "q": "What happens if you collect specimens in a formal garden?",
     "a": [
      "You are thrown out",
      "You get thrown out without discussion"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask two colleagues you address politely whether they know a certain man.",
    "criteria": [
     "Uses the polite Dir",
     "Uses the verb form kennt",
     "Asks about knowing that man"
    ],
    "model": [
     "Kennt Dir dee Mann?",
     "Do you know that man? (polite)"
    ],
    "evidence": [
     "Kennt Dir dee Mann?",
     "Do you know that man? (polite)"
    ]
   },
   {
    "prompt": "You ask a close friend, whom you call du, when his birthday is.",
    "criteria": [
     "Uses the informal pronoun du",
     "Uses the verb form hues",
     "Asks when his birthday is"
    ],
    "model": [
     "Wéini hues du Gebuertsdag?",
     "When is your birthday? (to a friend)"
    ],
    "evidence": [
     "Wéini hues du Gebuertsdag?",
     "When is your birthday? (to a friend)"
    ]
   }
  ]
 }
]);
