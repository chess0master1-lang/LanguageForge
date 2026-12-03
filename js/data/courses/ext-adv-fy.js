import { advBlock } from './_adv.js';

// West Frisian B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FY = advBlock('fy', 25, [
 {
  "level": "A1",
  "title": "Myn, dyn, syn: family and people",
  "goal": "I can name family members and friends and say whose they are.",
  "can": [
   "I can say Hy is myn broer and Sy is syn freon.",
   "I can ask Is dyn mem thús?"
  ],
  "words": [
   [
    "held",
    "hero",
    "n"
   ],
   [
    "pake",
    "grandpa",
    "n"
   ],
   [
    "beppe",
    "grandma",
    "n"
   ],
   [
    "âldomke",
    "great-uncle",
    "n"
   ],
   [
    "bêste",
    "best",
    "adj"
   ],
   [
    "Rus",
    "Russian man",
    "n"
   ],
   [
    "thús",
    "at home",
    "adv"
   ],
   [
    "leave",
    "darling",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Possessives: myn, dyn, syn",
   "summary": "Hy is myn broer means He is my brother.",
   "body": [
    "The words **myn** (my), **dyn** (your, to one person you know well) and **syn** (his) stand in front of the noun they belong to: **Hy is myn broer** (He is my brother).",
    "The same order holds in questions. **Is dyn mem thús?** (Is your mum at home?) starts with the verb, and **dyn mem** stays together.",
    "**Syn** points to a man: **Sy is syn freon** (She is his friend). **Myn** points to the speaker: **Tom is myn held** (Tom is my hero).",
    "An adjective goes between the possessive and the noun: **Myn bêste freon is in Rus** (My best friend is a Russian)."
   ],
   "ex": [
    [
     "Hy is myn broer.",
     "He is my brother."
    ],
    [
     "Sy is syn freon.",
     "She is his friend."
    ],
    [
     "Is dyn mem thús?",
     "Is your mum at home?"
    ],
    [
     "Tom is myn held.",
     "Tom is my hero."
    ],
    [
     "Myn mem hâldt fan muzyk.",
     "My mother loves music."
    ],
    [
     "Myn bêste freon is in Rus.",
     "My best friend is a Russian."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: He is my brother.",
     [
      "Hy is myn broer."
     ]
    ],
    [
     "Say in West Frisian: She is his friend.",
     [
      "Sy is syn freon."
     ]
    ],
    [
     "Say in West Frisian: Is your mum at home?",
     [
      "Is dyn mem thús?"
     ]
    ],
    [
     "Say in West Frisian: Tom is my hero.",
     [
      "Tom is myn held."
     ]
    ],
    [
     "Say in West Frisian: My mother loves music.",
     [
      "Myn mem hâldt fan muzyk."
     ]
    ],
    [
     "Say in West Frisian: My best friend is a Russian.",
     [
      "Myn bêste freon is in Rus."
     ]
    ]
   ],
   "mistake": [
    "Hy is broer myn.",
    "Hy is myn broer.",
    "The possessive goes before the noun, never after it."
   ]
  },
  "dialogue": {
   "title": "Wa is dat?",
   "lines": [
    [
     "A",
     "Wat is dyn namme?",
     "What is your name?"
    ],
    [
     "B",
     "Myn namme is Hopkins.",
     "My name is Hopkins."
    ],
    [
     "A",
     "Hy is myn broer.",
     "He is my brother."
    ],
    [
     "B",
     "Sy is syn freon.",
     "She is his friend."
    ],
    [
     "A",
     "Is dyn mem thús?",
     "Is your mum at home?"
    ],
    [
     "B",
     "Nee, ik wit it net.",
     "No, I don't know."
    ]
   ],
   "qs": [
    {
     "q": "What is B's name?",
     "a": [
      "Hopkins"
     ]
    },
    {
     "q": "Does B know if the mum is at home?",
     "a": [
      "No",
      "No, B does not know"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 6 short sentences in West Frisian about your family and friends: give your name and say who is your brother, friend or mother. Aim for about 80 words if you can.",
   "sub": "A good answer gives a name and uses myn, dyn or syn before each noun.",
   "use": [
    "held"
   ],
   "model": [
    "Myn namme is Hopkins. Tom is myn held. Sy is syn freon. Myn mem hâldt fan muzyk. Ik haw fjouwer bern.",
    "The model introduces a name, then names family and friends with myn and syn before the noun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Haadstêden en lannen: capitals and origin",
  "goal": "I can say where I come from and name capital cities.",
  "can": [
   "I can say Ik kom út Fryslân.",
   "I can say Oslo is de haadstêd fan Noarwegen."
  ],
  "words": [
   [
    "Sina",
    "China",
    "n"
   ],
   [
    "Kanada",
    "Canada",
    "n"
   ],
   [
    "Noarwegen",
    "Norway",
    "n"
   ],
   [
    "Frankryk",
    "France",
    "n"
   ],
   [
    "Yslân",
    "Iceland",
    "n"
   ],
   [
    "Nederlân",
    "the Netherlands",
    "n"
   ],
   [
    "Afganistan",
    "Afghanistan",
    "n"
   ],
   [
    "Spanje",
    "Spain",
    "n"
   ],
   [
    "Jeropeesk",
    "European",
    "adj"
   ],
   [
    "Sambia",
    "Zambia",
    "n"
   ],
   [
    "Fryslân",
    "Friesland",
    "n"
   ],
   [
    "Ljouwert",
    "Leeuwarden",
    "n"
   ],
   [
    "Utert",
    "Utrecht",
    "n"
   ]
  ],
  "grammar": {
   "title": "Capitals and origin: de haadstêd fan, kom út",
   "summary": "Peking is de haadstêd fan Sina means Beijing is the capital of China.",
   "body": [
    "To name a capital, say the city, **is de haadstêd fan** and the country: **Peking is de haadstêd fan Sina** (Beijing is the capital of China).",
    "To say where you come from, use **Ik kom út** and the place: **Ik kom út Fryslân** (I'm from Friesland), **Ik kom út Utert** (I'm from Utrecht).",
    "To say what kind of country it is, put **in** and the adjective before the noun: **Spanje is in Jeropeesk lân** (Spain is a European country)."
   ],
   "ex": [
    [
     "Peking is de haadstêd fan Sina.",
     "Beijing is the capital of China."
    ],
    [
     "Ottawa is de haadstêd fan Kanada.",
     "Ottawa is the capital of Canada."
    ],
    [
     "Oslo is de haadstêd fan Noarwegen.",
     "Oslo is the capital of Norway."
    ],
    [
     "Ik kom út Fryslân.",
     "I'm from Friesland."
    ],
    [
     "Ik kom út Utert.",
     "I'm from Utrecht."
    ],
    [
     "Spanje is in Jeropeesk lân.",
     "Spain is a European country."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: Beijing is the capital of China.",
     [
      "Peking is de haadstêd fan Sina."
     ]
    ],
    [
     "Say in West Frisian: Ottawa is the capital of Canada.",
     [
      "Ottawa is de haadstêd fan Kanada."
     ]
    ],
    [
     "Say in West Frisian: Oslo is the capital of Norway.",
     [
      "Oslo is de haadstêd fan Noarwegen."
     ]
    ],
    [
     "Say in West Frisian: I'm from Friesland.",
     [
      "Ik kom út Fryslân."
     ]
    ],
    [
     "Say in West Frisian: I'm from Utrecht.",
     [
      "Ik kom út Utert."
     ]
    ],
    [
     "Say in West Frisian: Spain is a European country.",
     [
      "Spanje is in Jeropeesk lân."
     ]
    ]
   ],
   "mistake": [
    "Ik kom fan Fryslân.",
    "Ik kom út Fryslân.",
    "To say where you come from, the examples use út, not fan."
   ]
  },
  "dialogue": {
   "title": "Wêr komst wei?",
   "lines": [
    [
     "A",
     "Hoi.",
     "Hi."
    ],
    [
     "B",
     "Goeie.",
     "Hello!"
    ],
    [
     "A",
     "Ik kom út Ljouwert.",
     "I'm from Leeuwarden."
    ],
    [
     "B",
     "Ik kom út Utert.",
     "I'm from Utrecht."
    ],
    [
     "A",
     "Amsterdam is de haadstêd fan Nederlân.",
     "Amsterdam is the capital of the Netherlands."
    ],
    [
     "B",
     "Parys is de haadstêd fan Frankryk.",
     "Paris is the capital of France."
    ]
   ],
   "qs": [
    {
     "q": "Where does A come from?",
     "a": [
      "Leeuwarden"
     ]
    },
    {
     "q": "What is the capital of France?",
     "a": [
      "Paris"
     ]
    }
   ]
  },
  "text": {
   "title": "Haadstêden",
   "kind": "Article",
   "paras": [
    [
     "Peking is de haadstêd fan Sina. Ottawa is de haadstêd fan Kanada.",
     "Beijing is the capital of China. Ottawa is the capital of Canada."
    ],
    [
     "Oslo is de haadstêd fan Noarwegen. Reykjavik is de haadstêd fan Yslân.",
     "Oslo is the capital of Norway. Reykjavík is the capital of Iceland."
    ],
    [
     "Parys is de haadstêd fan Frankryk. Amsterdam is de haadstêd fan Nederlân.",
     "Paris is the capital of France. Amsterdam is the capital of the Netherlands."
    ]
   ],
   "qs": [
    {
     "q": "What is the capital of Norway?",
     "a": [
      "Oslo"
     ]
    },
    {
     "q": "Which city is the capital of Canada?",
     "a": [
      "Ottawa"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 6 sentences in West Frisian saying where you come from and naming a capital city and a country. About 80 words if you can.",
   "sub": "A good answer uses Ik kom út and is de haadstêd fan correctly.",
   "use": [
    "Fryslân",
    "Nederlân",
    "Spanje"
   ],
   "model": [
    "Ik kom út Fryslân. Ik wenje yn Grins. Amsterdam is de haadstêd fan Nederlân. Spanje is in Jeropeesk lân. Ik hâld fan Kalifornje.",
    "The model says origin and residence, then names a capital and a country."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Doe't: telling what happened",
  "goal": "I can tell what happened in the past, using doe't for when and mar for contrast.",
  "can": [
   "I can say when with doe't and a past-tense clause.",
   "I can set two facts against each other with mar."
  ],
  "words": [
   [
    "buorman",
    "neighbour",
    "n"
   ],
   [
    "nimmen",
    "nobody",
    "pron"
   ],
   [
    "piano",
    "piano",
    "n"
   ],
   [
    "stie",
    "stood",
    "v"
   ],
   [
    "spile",
    "played",
    "v"
   ],
   [
    "dûnset",
    "dances",
    "v"
   ],
   [
    "laket",
    "laughs",
    "v"
   ],
   [
    "dan",
    "then",
    "adv"
   ],
   [
    "fochtige",
    "humid",
    "adj"
   ],
   [
    "simmerdei",
    "summer day",
    "n"
   ],
   [
    "opmakke",
    "made (of a bed)",
    "adj"
   ],
   [
    "bêden",
    "beds",
    "n"
   ],
   [
    "noait",
    "never",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Doe't, past forms and mar",
   "summary": "Myn buorman wie net yn 'e hûs doe't de kat kaam means My neighbor wasn't at home when the cat came.",
   "body": [
    "**Doe't** (when, in the past) opens a clause that says when something happened: **Myn buorman wie net yn 'e hûs doe't de kat kaam** (My neighbor wasn't at home when the cat came). In the example the verb **kaam** stands last in the doe't clause.",
    "The past forms in these examples are **wie** (was), **stie** (stood), **spile** (played) and **kaam** (came): **Yn 'e keamer stie in piano, mar der wie nimmen dy't derop spile.**",
    "**Mar** (but) sets two facts against each other: the piano stood there, but nobody played it. **Boppe stienen fjouwer opmakke bêden, mar op trije waard noait sliept.**",
    "To tell events in order, the example joins verbs with **en** and uses **dan** (then): **It famke sjongt en dûnset en laket dan nei my.**"
   ],
   "ex": [
    [
     "Myn buorman wie net yn 'e hûs doe't de kat kaam.",
     "My neighbor wasn't at home when the cat came."
    ],
    [
     "Yn 'e keamer stie in piano, mar der wie nimmen dy't derop spile.",
     "In the room there was a piano, but there was nobody who played it."
    ],
    [
     "It famke sjongt en dûnset en laket dan nei my.",
     "The girl sings and dances and then laughs at me."
    ],
    [
     "It wie in fochtige, graue simmerdei oan de ein fan Juny.",
     "It was a humid, grey summer day at the end of June."
    ],
    [
     "Boppe stienen fjouwer opmakke bêden, mar op trije waard noait sliept.",
     "Upstairs there were four made beds, but on three nobody ever slept."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: My neighbor wasn't at home when the cat came.",
     [
      "Myn buorman wie net yn 'e hûs doe't de kat kaam."
     ]
    ],
    [
     "Say in West Frisian: In the room there was a piano, but there was nobody who played it.",
     [
      "Yn 'e keamer stie in piano, mar der wie nimmen dy't derop spile."
     ]
    ],
    [
     "Say in West Frisian: The girl sings and dances and then laughs at me.",
     [
      "It famke sjongt en dûnset en laket dan nei my."
     ]
    ],
    [
     "Say in West Frisian: It was a humid, grey summer day at the end of June.",
     [
      "It wie in fochtige, graue simmerdei oan de ein fan Juny."
     ]
    ],
    [
     "Say in West Frisian: Upstairs there were four made beds, but on three nobody ever slept.",
     [
      "Boppe stienen fjouwer opmakke bêden, mar op trije waard noait sliept."
     ]
    ]
   ],
   "mistake": [
    "Doe't de kat kaam wie net myn buorman yn 'e hûs.",
    "Myn buorman wie net yn 'e hûs doe't de kat kaam.",
    "In the example the doe't clause follows the main clause and keeps its verb at the end."
   ]
  },
  "dialogue": {
   "title": "Wat is der bard?",
   "lines": [
    [
     "A",
     "Wêrom?",
     "Why?"
    ],
    [
     "B",
     "Myn buorman wie net yn 'e hûs doe't de kat kaam.",
     "My neighbor wasn't at home when the cat came."
    ],
    [
     "A",
     "Hy seach gjinien.",
     "He saw nobody."
    ],
    [
     "B",
     "Yn 'e keamer stie in piano, mar der wie nimmen dy't derop spile.",
     "In the room there was a piano, but there was nobody who played it."
    ],
    [
     "A",
     "It famke sjongt en dûnset en laket dan nei my.",
     "The girl sings and dances and then laughs at me."
    ],
    [
     "B",
     "It wie in mûs.",
     "It was a mouse."
    ]
   ],
   "qs": [
    {
     "q": "Where was the neighbour when the cat came?",
     "a": [
      "not at home",
      "He was not in the house"
     ]
    },
    {
     "q": "Who played the piano?",
     "a": [
      "nobody"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dat: saying what someone said or hopes",
  "goal": "I can report speech and hopes with dat.",
  "can": [
   "I can report with Se sei dat ...",
   "I can say Ik hoopje dat ... and Ik wit net wat ..."
  ],
  "words": [
   [
    "sei",
    "said",
    "v"
   ],
   [
    "ynteressearre",
    "interested",
    "adj"
   ],
   [
    "treffen",
    "to meet",
    "v"
   ],
   [
    "reint",
    "rains",
    "v"
   ],
   [
    "seist",
    "you say",
    "v"
   ],
   [
    "tsjin",
    "to, against",
    "prep"
   ],
   [
    "sizze",
    "to say",
    "v"
   ],
   [
    "Ingelsk",
    "English",
    "n"
   ],
   [
    "Frânsk",
    "French",
    "n"
   ],
   [
    "Dútsk",
    "German",
    "n"
   ],
   [
    "sinneskynwaar",
    "sunny weather",
    "n"
   ],
   [
    "wykein",
    "weekend",
    "n"
   ]
  ],
  "grammar": {
   "title": "Dat after sizze and hoopje",
   "summary": "Se sei dat se net ynteressearre wie om him te treffen means She said that she wasn't interested in meeting him.",
   "body": [
    "To report what someone said, use **sei dat** and then a full clause: **Se sei dat se net ynteressearre wie om him te treffen** (She said that she wasn't interested in meeting him).",
    "The same **dat** follows **hoopje** (hope): **Ik hoopje dat it moarn net reint** (I hope it does not rain tomorrow).",
    "To hope for something that is a thing, not a clause, the example uses **op**: **Ik hoopje ek op sinneskynwaar yn it wykein.**",
    "**Wat** can introduce a reported question: **Ik wit net wat it is** (I don't know what it is). **Wat er no praat, is dat Ingelsk, Frânsk of Dútsk?**"
   ],
   "ex": [
    [
     "Se sei dat se net ynteressearre wie om him te treffen.",
     "She said that she wasn't interested in meeting him."
    ],
    [
     "Ik hoopje dat it moarn net reint.",
     "I hope it does not rain tomorrow."
    ],
    [
     "Ik wit net wat it is.",
     "I don't know what it is."
    ],
    [
     "Wat er no praat, is dat Ingelsk, Frânsk of Dútsk?",
     "The language he's speaking now, is that English, French, or German?"
    ],
    [
     "Ik hoopje ek op sinneskynwaar yn it wykein.",
     "I also hope for sunny weather at the weekend."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: She said that she wasn't interested in meeting him.",
     [
      "Se sei dat se net ynteressearre wie om him te treffen."
     ]
    ],
    [
     "Say in West Frisian: I hope it does not rain tomorrow.",
     [
      "Ik hoopje dat it moarn net reint."
     ]
    ],
    [
     "Say in West Frisian: I don't know what it is.",
     [
      "Ik wit net wat it is."
     ]
    ],
    [
     "Say in West Frisian: The language he's speaking now, is that English, French, or German?",
     [
      "Wat er no praat, is dat Ingelsk, Frânsk of Dútsk?"
     ]
    ],
    [
     "Say in West Frisian: I also hope for sunny weather at the weekend.",
     [
      "Ik hoopje ek op sinneskynwaar yn it wykein."
     ]
    ]
   ],
   "mistake": [
    "Ik hoopje it moarn net reint.",
    "Ik hoopje dat it moarn net reint.",
    "After hoopje the example introduces the clause with dat."
   ]
  },
  "dialogue": {
   "title": "Wat sei se?",
   "lines": [
    [
     "A",
     "Wat is der te rêden?",
     "What's the matter?"
    ],
    [
     "B",
     "Ik wit net wat it is.",
     "I don't know what it is."
    ],
    [
     "A",
     "Wat er no praat, is dat Ingelsk, Frânsk of Dútsk?",
     "The language he's speaking now, is that English, French, or German?"
    ],
    [
     "B",
     "Se sei dat se net ynteressearre wie om him te treffen.",
     "She said that she wasn't interested in meeting him."
    ],
    [
     "A",
     "Ik hoopje dat it moarn net reint.",
     "I hope it does not rain tomorrow."
    ],
    [
     "B",
     "Ik hoopje ek op sinneskynwaar yn it wykein.",
     "I also hope for sunny weather at the weekend."
    ]
   ],
   "qs": [
    {
     "q": "What does B hope about tomorrow?",
     "a": [
      "that it does not rain"
     ]
    },
    {
     "q": "What does B hope for at the weekend?",
     "a": [
      "sunny weather"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Altyd, nea, noch: how often",
  "goal": "I can say what I always, never or still do.",
  "can": [
   "I can use altyd and nea.",
   "I can say Ik wit it noch net."
  ],
  "words": [
   [
    "altyd",
    "always",
    "adv"
   ],
   [
    "nea",
    "never",
    "adv"
   ],
   [
    "noch",
    "still",
    "adv"
   ],
   [
    "wekker",
    "awake",
    "adj"
   ],
   [
    "hinne",
    "around",
    "adv"
   ],
   [
    "jûns",
    "in the evening",
    "adv"
   ],
   [
    "reizen",
    "journeys",
    "n"
   ],
   [
    "frjemde",
    "foreign",
    "adj"
   ],
   [
    "earder",
    "before",
    "adv"
   ],
   [
    "ferjitte",
    "to forget",
    "v"
   ],
   [
    "sân",
    "seven",
    "num"
   ]
  ],
  "grammar": {
   "title": "Frequency: altyd, nea, noch",
   "summary": "Moarns wurd ik altyd om sân oere hinne wekker means In the morning I always wake up around seven o'clock.",
   "body": [
    "**Altyd** (always) stands after the verb and subject: **Moarns wurd ik altyd om sân oere hinne wekker** (In the morning I always wake up around seven o'clock).",
    "**Nea** (never) is used the same way: **Ik sil dy nea ferjitte** (I'll never forget you), **Ien taal is nea genôch**.",
    "**Noch net** means not yet: **Ik wit it noch net** (I don't know yet).",
    "Time words such as **moarns** and **jûns** open the sentence: **Jûns gean ik om tsien oere op bêd.**"
   ],
   "ex": [
    [
     "Moarns wurd ik altyd om sân oere hinne wekker.",
     "In the morning I always wake up around seven o'clock."
    ],
    [
     "Jûns gean ik om tsien oere op bêd.",
     "In the evening, I go to bed at ten."
    ],
    [
     "Ik sil dy nea ferjitte.",
     "I'll never forget you."
    ],
    [
     "Ien taal is nea genôch.",
     "One language is never enough."
    ],
    [
     "Ik wit it noch net.",
     "I don't know yet."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: In the morning I always wake up around seven o'clock.",
     [
      "Moarns wurd ik altyd om sân oere hinne wekker."
     ]
    ],
    [
     "Say in West Frisian: In the evening, I go to bed at ten.",
     [
      "Jûns gean ik om tsien oere op bêd."
     ]
    ],
    [
     "Say in West Frisian: I'll never forget you.",
     [
      "Ik sil dy nea ferjitte."
     ]
    ],
    [
     "Say in West Frisian: One language is never enough.",
     [
      "Ien taal is nea genôch."
     ]
    ],
    [
     "Say in West Frisian: I don't know yet.",
     [
      "Ik wit it noch net."
     ]
    ]
   ],
   "mistake": [
    "Ik wit it net noch.",
    "Ik wit it noch net.",
    "In the example noch comes before net."
   ]
  },
  "dialogue": {
   "title": "Hoe let?",
   "lines": [
    [
     "A",
     "Hoe let is it no yn Londen?",
     "What time is it in London now?"
    ],
    [
     "B",
     "Moarns wurd ik altyd om sân oere hinne wekker.",
     "In the morning I always wake up around seven o'clock."
    ],
    [
     "A",
     "Wolst wat sinesapelsop?",
     "Would you like some orange juice?"
    ],
    [
     "B",
     "Jûns gean ik om tsien oere op bêd.",
     "In the evening, I go to bed at ten."
    ],
    [
     "A",
     "Wit jo it seker, Tom?",
     "Are you sure, Tom?"
    ],
    [
     "B",
     "Ik wit it noch net.",
     "I don't know yet."
    ]
   ],
   "qs": [
    {
     "q": "When does B always wake up?",
     "a": [
      "around seven o'clock in the morning"
     ]
    },
    {
     "q": "What time does B go to bed?",
     "a": [
      "at ten"
     ]
    }
   ]
  },
  "text": {
   "title": "Myn dei",
   "kind": "Article",
   "paras": [
    [
     "Moarns wurd ik altyd om sân oere hinne wekker. Jûns gean ik om tsien oere op bêd.",
     "In the morning I always wake up around seven o'clock. In the evening, I go to bed at ten."
    ],
    [
     "Ik meitsje fiere reizen, sjoch frjemde lannen, doch dingen dy'k nea earder die.",
     "I'm making far journeys, seeing foreign countries, doing things I never did before."
    ],
    [
     "Ien taal is nea genôch. Ik sil dy nea ferjitte.",
     "One language is never enough. I'll never forget you."
    ]
   ],
   "qs": [
    {
     "q": "When does the writer go to bed?",
     "a": [
      "at ten in the evening"
     ]
    },
    {
     "q": "What does the writer see on journeys?",
     "a": [
      "foreign countries"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dagen, moannen en getallen",
  "goal": "I can say the days, months and numbers in order.",
  "can": [
   "I can recite the weekdays and months.",
   "I can count to ten and say Twa plus twa is fjouwer."
  ],
  "words": [
   [
    "wykdagen",
    "weekdays",
    "n"
   ],
   [
    "jannewaris",
    "January",
    "n"
   ],
   [
    "febrewaris",
    "February",
    "n"
   ],
   [
    "maart",
    "March",
    "n"
   ],
   [
    "april",
    "April",
    "n"
   ],
   [
    "maaie",
    "May",
    "n"
   ],
   [
    "july",
    "July",
    "n"
   ],
   [
    "augustus",
    "August",
    "n"
   ],
   [
    "septimber",
    "September",
    "n"
   ],
   [
    "oktober",
    "October",
    "n"
   ],
   [
    "novimber",
    "November",
    "n"
   ],
   [
    "desimber",
    "December",
    "n"
   ]
  ],
  "grammar": {
   "title": "Calendar: days, months and numbers",
   "summary": "Ien, twa, trije, fjouwer counts one, two, three, four.",
   "body": [
    "The weekdays are given in order, beginning with **moandei**: **moandei, tiisdei, woansdei, tongersdei, freed, sneon en snein**.",
    "The months follow the same pattern of a plain list, from **jannewaris** to **desimber**.",
    "Numbers count **ien, twa, trije, fjouwer ... tsien**, and sums use **plus**: **Twa plus twa is fjouwer** (Two plus two makes four).",
    "To place a date, the example uses **oan de ein fan** (at the end of) with a month: **It wie in fochtige, graue simmerdei oan de ein fan Juny.**"
   ],
   "ex": [
    [
     "De wykdagen binne: moandei, tiisdei, woansdei, tongersdei, freed, sneon en snein.",
     "The weekdays are: Monday, Tuesday, Wednesday, Thursday, and Friday."
    ],
    [
     "Jannewaris, febrewaris, maart, april, maaie, juny, july, augustus, septimber, oktober, novimber, desimber.",
     "January, February, March, April, May, June, July, August, September, October, November, December."
    ],
    [
     "Ien, twa, trije, fjouwer, fiif, seis, sân, acht, njoggen, tsien.",
     "One, two, three, four, five, six, seven, eight, nine, ten."
    ],
    [
     "Twa plus twa is fjouwer.",
     "Two plus two makes four."
    ],
    [
     "It wie in fochtige, graue simmerdei oan de ein fan Juny.",
     "It was a humid, grey summer day at the end of June."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: The weekdays are: Monday, Tuesday, Wednesday, Thursday, and Friday.",
     [
      "De wykdagen binne: moandei, tiisdei, woansdei, tongersdei, freed, sneon en snein."
     ]
    ],
    [
     "Say in West Frisian: January, February, March, April, May, June, July, August, September, October, November, December.",
     [
      "Jannewaris, febrewaris, maart, april, maaie, juny, july, augustus, septimber, oktober, novimber, desimber."
     ]
    ],
    [
     "Say in West Frisian: One, two, three, four, five, six, seven, eight, nine, ten.",
     [
      "Ien, twa, trije, fjouwer, fiif, seis, sân, acht, njoggen, tsien."
     ]
    ],
    [
     "Say in West Frisian: Two plus two makes four.",
     [
      "Twa plus twa is fjouwer."
     ]
    ],
    [
     "Say in West Frisian: It was a humid, grey summer day at the end of June.",
     [
      "It wie in fochtige, graue simmerdei oan de ein fan Juny."
     ]
    ]
   ],
   "mistake": [
    "Twa en twa is fjouwer.",
    "Twa plus twa is fjouwer.",
    "The example uses plus for addition."
   ]
  },
  "dialogue": {
   "title": "Tel mei my",
   "lines": [
    [
     "A",
     "Kin jo my helpe?",
     "Can you help me?"
    ],
    [
     "B",
     "Ien, twa, trije, fjouwer, fiif, seis, sân, acht, njoggen, tsien.",
     "One, two, three, four, five, six, seven, eight, nine, ten."
    ],
    [
     "A",
     "Wit jo it seker, Tom?",
     "Are you sure, Tom?"
    ],
    [
     "B",
     "Twa plus twa is fjouwer.",
     "Two plus two makes four."
    ],
    [
     "A",
     "Hoe giet it?",
     "How are you?"
    ],
    [
     "B",
     "De wykdagen binne: moandei, tiisdei, woansdei, tongersdei, freed, sneon en snein.",
     "The weekdays are: Monday, Tuesday, Wednesday, Thursday, and Friday."
    ]
   ],
   "qs": [
    {
     "q": "What is two plus two?",
     "a": [
      "four"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note in West Frisian that counts to ten, names the weekdays and says one sum. About 80 words if you can.",
   "sub": "A good answer keeps the lists in order and uses plus for the sum.",
   "use": [
    "wykdagen",
    "jannewaris",
    "desimber"
   ],
   "model": [
    "Twa plus twa is fjouwer. Ien, twa, trije, fjouwer, fiif, seis, sân, acht, njoggen, tsien. De wykdagen binne: moandei, tiisdei, woansdei, tongersdei, freed, sneon en snein. Jannewaris, febrewaris, maart, april, maaie, juny, july, augustus, septimber, oktober, novimber, desimber. It wie in fochtige, graue simmerdei oan de ein fan Juny.",
    "The model gives a sum, the numbers, the weekdays and one dated sentence."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Wa't en wat: whoever and whatever",
  "goal": "I can use wa't and wat clauses as subjects.",
  "can": [
   "I can say wa't dat net sizze kin ...",
   "I can use Wat men net wit, dat ..."
  ],
  "words": [
   [
    "wa't",
    "whoever",
    "pron"
   ],
   [
    "oprjochte",
    "upright",
    "adj"
   ],
   [
    "Fries",
    "Frisian person",
    "n"
   ],
   [
    "deart",
    "harms",
    "v"
   ],
   [
    "jin",
    "one",
    "pron"
   ],
   [
    "men",
    "one, people",
    "pron"
   ],
   [
    "bûter",
    "butter",
    "n"
   ],
   [
    "tsiis",
    "cheese",
    "n"
   ],
   [
    "griene",
    "green",
    "adj"
   ],
   [
    "syk",
    "search",
    "n"
   ]
  ],
  "grammar": {
   "title": "Free relatives: wa't, wat",
   "summary": "Wat men net wit, dat deart jin net means Ignorance is bliss.",
   "body": [
    "A clause with **wa't** (whoever) can be the subject of the sentence: **Bûter, brea, en griene tsiis; wa't dat net sizze kin, is gjin oprjochte Fries**.",
    "**Wat** (what, whatever) works the same way, and the main clause often resumes it with **dat**: **Wat men net wit, dat deart jin net**.",
    "A wat clause can also stand first as a question topic: **Wat er no praat, is dat Ingelsk, Frânsk of Dútsk?**",
    "After a noun-like word, **wat** points back to it: **Ik wie op syk nei eat wat der net wie**."
   ],
   "ex": [
    [
     "Bûter, brea, en griene tsiis; wa't dat net sizze kin, is gjin oprjochte Fries.",
     "Butter, bread and green cheese; whoever can't say that is not an upright Frisian."
    ],
    [
     "Wat men net wit, dat deart jin net.",
     "Ignorance is bliss."
    ],
    [
     "Wat er no praat, is dat Ingelsk, Frânsk of Dútsk?",
     "The language he's speaking now, is that English, French, or German?"
    ],
    [
     "Ik wit net wat it is.",
     "I don't know what it is."
    ],
    [
     "Ik wie op syk nei eat wat der net wie.",
     "I was searching for something that didn't exist."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: Butter, bread and green cheese; whoever can't say that is not an upright Frisian.",
     [
      "Bûter, brea, en griene tsiis; wa't dat net sizze kin, is gjin oprjochte Fries."
     ]
    ],
    [
     "Say in West Frisian: Ignorance is bliss.",
     [
      "Wat men net wit, dat deart jin net."
     ]
    ],
    [
     "Say in West Frisian: The language he's speaking now, is that English, French, or German?",
     [
      "Wat er no praat, is dat Ingelsk, Frânsk of Dútsk?"
     ]
    ],
    [
     "Say in West Frisian: I don't know what it is.",
     [
      "Ik wit net wat it is."
     ]
    ],
    [
     "Say in West Frisian: I was searching for something that didn't exist.",
     [
      "Ik wie op syk nei eat wat der net wie."
     ]
    ]
   ],
   "mistake": [
    "Wat men net wit, deart jin net.",
    "Wat men net wit, dat deart jin net.",
    "In the example the wat clause is resumed by dat."
   ]
  },
  "dialogue": {
   "title": "Sprekwurden",
   "lines": [
    [
     "A",
     "Is dat wol goed?",
     "Is that okay?"
    ],
    [
     "B",
     "Wat men net wit, dat deart jin net.",
     "Ignorance is bliss."
    ],
    [
     "A",
     "Hokker ferskil is der tusken in doarp en in stêd?",
     "What's the difference between a village and a town?"
    ],
    [
     "B",
     "Bûter, brea, en griene tsiis; wa't dat net sizze kin, is gjin oprjochte Fries.",
     "Butter, bread and green cheese; whoever can't say that is not an upright Frisian."
    ],
    [
     "A",
     "Wat is der te rêden?",
     "What's the matter?"
    ],
    [
     "B",
     "Ik wit net wat it is.",
     "I don't know what it is."
    ]
   ],
   "qs": [
    {
     "q": "What proverb does B quote first?",
     "a": [
      "ignorance is bliss"
     ]
    }
   ]
  },
  "text": {
   "title": "Wa't en wat",
   "kind": "Article",
   "paras": [
    [
     "Bûter, brea, en griene tsiis; wa't dat net sizze kin, is gjin oprjochte Fries.",
     "Butter, bread and green cheese; whoever can't say that is not an upright Frisian."
    ],
    [
     "Wat men net wit, dat deart jin net. Ik wit net wat it is.",
     "Ignorance is bliss. I don't know what it is."
    ],
    [
     "Ik wie op syk nei eat wat der net wie.",
     "I was searching for something that didn't exist."
    ]
   ],
   "qs": [
    {
     "q": "Who is not an upright Frisian?",
     "a": [
      "whoever cannot say the butter, bread and green cheese rhyme"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Yn 2017: facts with time and measure",
  "goal": "I can state dated facts and quantities.",
  "can": [
   "I can date a fact with Yn 2017 ...",
   "I can say hast, mear as and alle jierren."
  ],
  "words": [
   [
    "ekonomy",
    "economy",
    "n"
   ],
   [
    "resesje",
    "recession",
    "n"
   ],
   [
    "groei",
    "growth",
    "n"
   ],
   [
    "hast",
    "nearly",
    "adv"
   ],
   [
    "wolkekliuwer",
    "skyscraper",
    "n"
   ],
   [
    "heechste",
    "tallest",
    "adj"
   ],
   [
    "wrâld",
    "world",
    "n"
   ],
   [
    "hannel",
    "trade",
    "n"
   ],
   [
    "behearskjen",
    "to master",
    "v"
   ],
   [
    "organisaasje",
    "organisation",
    "n"
   ],
   [
    "frijwilligers",
    "volunteers",
    "n"
   ],
   [
    "jierren",
    "years",
    "n"
   ],
   [
    "Argentynske",
    "Argentine",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Dated facts: yn, hast, mear as, alle jierren",
   "summary": "Yn 2017 kaam de Argentynske ekonomy út 'e resesje means In 2017 Argentina's economy emerged from recession.",
   "body": [
    "A year follows **yn**: **Yn 2017 kaam de Argentynske ekonomy út 'e resesje mei BYP-groei fan hast 3.0%** (In 2017, Argentina's economy emerged from recession with growth of nearly 3.0%). **Hast** means nearly.",
    "**No** says the fact is true now: **De Burj Khalifa is no de heechste wolkekliuwer op de wrâld**.",
    "**Mear as** compares amounts: **It duorret mear as in dei om in hannel te behearskjen**.",
    "**Alle jierren** (every year) states a repeated fact: **De organisaasje organisearret alle jierren in stik as wat moetingen fan frijwilligers**."
   ],
   "ex": [
    [
     "Yn 2017 kaam de Argentynske ekonomy út 'e resesje mei BYP-groei fan hast 3.0%.",
     "In 2017, Argentina's economy emerged from recession with GDP growth of nearly 3.0%."
    ],
    [
     "De Burj Khalifa is no de heechste wolkekliuwer op de wrâld.",
     "Burj Khalifa is currently the tallest skyscraper in the world."
    ],
    [
     "It duorret mear as in dei om in hannel te behearskjen.",
     "It takes more than a day to master a trade."
    ],
    [
     "De organisaasje organisearret alle jierren in stik as wat moetingen fan frijwilligers dy't de doarren bylâns geane om Fryske boeken te ferkeapjen.",
     "Every year, the organisation organises a number of meetings of volunteers who go door-to-door to sell Frisian books."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: In 2017, Argentina's economy emerged from recession with GDP growth of nearly 3.0%.",
     [
      "Yn 2017 kaam de Argentynske ekonomy út 'e resesje mei BYP-groei fan hast 3.0%."
     ]
    ],
    [
     "Say in West Frisian: Burj Khalifa is currently the tallest skyscraper in the world.",
     [
      "De Burj Khalifa is no de heechste wolkekliuwer op de wrâld."
     ]
    ],
    [
     "Say in West Frisian: It takes more than a day to master a trade.",
     [
      "It duorret mear as in dei om in hannel te behearskjen."
     ]
    ],
    [
     "Say in West Frisian: Every year, the organisation organises a number of meetings of volunteers who go door-to-door to sell Frisian books.",
     [
      "De organisaasje organisearret alle jierren in stik as wat moetingen fan frijwilligers dy't de doarren bylâns geane om Fryske boeken te ferkeapjen."
     ]
    ]
   ],
   "mistake": [
    "De Burj Khalifa is de heechste wolkekliuwer no op de wrâld.",
    "De Burj Khalifa is no de heechste wolkekliuwer op de wrâld.",
    "In the example no follows the verb."
   ]
  },
  "dialogue": {
   "title": "Nijs en feiten",
   "lines": [
    [
     "A",
     "Wit jo it seker, Tom?",
     "Are you sure, Tom?"
    ],
    [
     "B",
     "De Burj Khalifa is no de heechste wolkekliuwer op de wrâld.",
     "Burj Khalifa is currently the tallest skyscraper in the world."
    ],
    [
     "A",
     "Is dat wol goed?",
     "Is that okay?"
    ],
    [
     "B",
     "It duorret mear as in dei om in hannel te behearskjen.",
     "It takes more than a day to master a trade."
    ],
    [
     "A",
     "Hoe giet it?",
     "How are you?"
    ],
    [
     "B",
     "Yn 2017 kaam de Argentynske ekonomy út 'e resesje mei BYP-groei fan hast 3.0%.",
     "In 2017, Argentina's economy emerged from recession with GDP growth of nearly 3.0%."
    ]
   ],
   "qs": [
    {
     "q": "What is the tallest skyscraper according to B?",
     "a": [
      "Burj Khalifa"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 6 sentences in West Frisian stating two facts, one with a year and one with mear as or no. About 80 words if you can.",
   "sub": "A good answer places the year after yn and keeps no after the verb.",
   "use": [
    "wrâld",
    "ekonomy",
    "hast"
   ],
   "model": [
    "Yn 2017 kaam de Argentynske ekonomy út 'e resesje mei BYP-groei fan hast 3.0%. De Burj Khalifa is no de heechste wolkekliuwer op de wrâld. It duorret mear as in dei om in hannel te behearskjen.",
    "The model states a dated fact, a present fact and a comparison."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Foarhinne en doe: telling a story with habit and event",
  "goal": "I can tell a story that mixes a repeated habit with one event.",
  "can": [
   "I can set the scene with Doe't ik lyts wie ...",
   "I can mark a one-off event with Op in dei ..."
  ],
  "words": [
   [
    "kamen",
    "came",
    "v"
   ],
   [
    "lies",
    "read",
    "v"
   ],
   [
    "fertelde",
    "told",
    "v"
   ],
   [
    "ferhaal",
    "story",
    "n"
   ],
   [
    "brievebus",
    "mailbox",
    "n"
   ],
   [
    "paad",
    "path",
    "n"
   ],
   [
    "spannende",
    "exciting",
    "adj"
   ],
   [
    "lei",
    "lay",
    "v"
   ],
   [
    "túnman",
    "gardener",
    "n"
   ],
   [
    "lizze",
    "to lie",
    "v"
   ],
   [
    "meanen",
    "to mow",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrative: habitual past and single events",
   "summary": "Doe't ik lyts wie, kamen pake en beppe noch om op te passen means When I was little, grandpa and grandma would come to baby-sit.",
   "body": [
    "A story can begin with **doe't** and a time of life, then give what used to happen: **Doe't ik lyts wie, kamen pake en beppe noch om op te passen. Jûns op bêd lies beppe my foar. Of pake fertelde in ferhaal.**",
    "A repeated event is placed with a frequency: **Twa kear yn 'e wike kaam de túnman om it gers te meanen, dêrom koe ik nea yn it lange gers lizze.** **Dêrom** gives the result.",
    "A single event begins with **Op in dei** (one day): **Op in dei lei der in spannende brief yn en dy wie foar my.**",
    "The same present-tense pattern can state a general case: **As ik de earmen wat te iten jou, neame se my in hillige.**"
   ],
   "ex": [
    [
     "Doe't ik lyts wie, kamen pake en beppe noch om op te passen. Jûns op bêd lies beppe my foar. Of pake fertelde in ferhaal.",
     "When I was little, grandpa and grandma would come to baby-sit. At night in bed grandma would read to me. Or grandpa would tell a story."
    ],
    [
     "Oan de ein fan it paad stie in brievebus. Op in dei lei der in spannende brief yn en dy wie foar my.",
     "At the end of the path there was a mailbox. One day, there was an exciting letter in it, and it was for me."
    ],
    [
     "Twa kear yn 'e wike kaam de túnman om it gers te meanen, dêrom koe ik nea yn it lange gers lizze.",
     "Twice a week, the gardener would come to mow the lawn, so I could never lie down in the tall grass."
    ],
    [
     "As ik de earmen wat te iten jou, neame se my in hillige. As ik se freegje wêrom't de earmen neat te iten hawwe, neame se my in kommunist.",
     "When I give food to the poor, they call me a saint. When I ask why the poor have no food, they call me a communist."
    ]
   ],
   "drills": [
    [
     "Say in West Frisian: When I was little, grandpa and grandma would come to baby-sit. At night in bed grandma would read to me. Or grandpa would tell a story.",
     [
      "Doe't ik lyts wie, kamen pake en beppe noch om op te passen. Jûns op bêd lies beppe my foar. Of pake fertelde in ferhaal."
     ]
    ],
    [
     "Say in West Frisian: At the end of the path there was a mailbox. One day, there was an exciting letter in it, and it was for me.",
     [
      "Oan de ein fan it paad stie in brievebus. Op in dei lei der in spannende brief yn en dy wie foar my."
     ]
    ],
    [
     "Say in West Frisian: Twice a week, the gardener would come to mow the lawn, so I could never lie down in the tall grass.",
     [
      "Twa kear yn 'e wike kaam de túnman om it gers te meanen, dêrom koe ik nea yn it lange gers lizze."
     ]
    ],
    [
     "Say in West Frisian: When I give food to the poor, they call me a saint. When I ask why the poor have no food, they call me a communist.",
     [
      "As ik de earmen wat te iten jou, neame se my in hillige. As ik se freegje wêrom't de earmen neat te iten hawwe, neame se my in kommunist."
     ]
    ]
   ],
   "mistake": [
    "Op in dei de brief lei der yn.",
    "Op in dei lei der in spannende brief yn en dy wie foar my.",
    "In the example the verb comes right after the time phrase Op in dei."
   ]
  },
  "dialogue": {
   "title": "Mei pake en beppe",
   "lines": [
    [
     "A",
     "Wêrom?",
     "Why?"
    ],
    [
     "B",
     "Twa kear yn 'e wike kaam de túnman om it gers te meanen, dêrom koe ik nea yn it lange gers lizze.",
     "Twice a week, the gardener would come to mow the lawn, so I could never lie down in the tall grass."
    ],
    [
     "A",
     "Is dat wol goed?",
     "Is that okay?"
    ],
    [
     "B",
     "Doe't ik lyts wie, kamen pake en beppe noch om op te passen. Jûns op bêd lies beppe my foar. Of pake fertelde in ferhaal.",
     "When I was little, grandpa and grandma would come to baby-sit. At night in bed grandma would read to me. Or grandpa would tell a story."
    ],
    [
     "A",
     "Wat is der te rêden?",
     "What's the matter?"
    ],
    [
     "B",
     "Oan de ein fan it paad stie in brievebus. Op in dei lei der in spannende brief yn en dy wie foar my.",
     "At the end of the path there was a mailbox. One day, there was an exciting letter in it, and it was for me."
    ]
   ],
   "qs": [
    {
     "q": "Why could the writer never lie in the tall grass?",
     "a": [
      "the gardener came to mow it twice a week"
     ]
    }
   ]
  },
  "text": {
   "title": "Trije stikken",
   "kind": "Article",
   "paras": [
    [
     "Alle minsken wurde frij en gelyk yn weardigens en rjochten berne. Hja hawwe ferstân en gewisse meikrigen en hearre har foar inoar oer yn in geast fan bruorskip te hâlden en te dragen.",
     "All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood."
    ],
    [
     "De organisaasje organisearret alle jierren in stik as wat moetingen fan frijwilligers dy't de doarren bylâns geane om Fryske boeken te ferkeapjen.",
     "Every year, the organisation organises a number of meetings of volunteers who go door-to-door to sell Frisian books."
    ],
    [
     "Hy wurket by in wittenskiplik ynstitút dêr't taalkundigen, letterkundigen, histoarisy, sosjologen, ekonomen en oare wittenskippers ûndersyk dogge nei alles wat mei kabouters te krijen hat.",
     "He works at a scientific institute where linguists, literature scholars, historians, sociologists, economists, and other scholars investigate everything that has to do with gnomes."
    ]
   ],
   "qs": [
    {
     "q": "What do the volunteers sell?",
     "a": [
      "Frisian books"
     ]
    },
    {
     "q": "Who works at the institute?",
     "a": [
      "linguists, historians, economists and other scholars"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 6 sentences in West Frisian about your childhood: a habit, then one event. About 80 words if you can.",
   "sub": "A good answer sets the scene with doe't and marks the event with Op in dei.",
   "use": [
    "ferhaal",
    "paad",
    "brievebus"
   ],
   "model": [
    "Doe't ik lyts wie, kamen pake en beppe noch om op te passen. Jûns op bêd lies beppe my foar. Of pake fertelde in ferhaal. Oan de ein fan it paad stie in brievebus. Op in dei lei der in spannende brief yn en dy wie foar my.",
    "The model gives the habit first, then the single event."
   ]
  }
 }
]);
