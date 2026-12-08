import { advBlock } from './_adv.js';

// Zulu B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ZU_2 = advBlock('zu', 52, [
 {
  "level": "A1",
  "title": "Ngithanda and sidinga: liking, loving and needing",
  "goal": "Say what you like, love and need, and say what you do not want.",
  "can": [
   "Say Ngithanda isinkwa (I like bread) and Sidinga ufulawa noshukela (We need flour and sugar)",
   "Say Ngiyamthanda (I like him) and Ngiyakuthanda (I love you)",
   "Say Angifuni ukuya esikoleni (I don't want to go to school)"
  ],
  "words": [
   [
    "ngithanda",
    "I like",
    "v"
   ],
   [
    "ngiyamthanda",
    "I like him or her",
    "v"
   ],
   [
    "ngiyakuthanda",
    "I love you",
    "v"
   ],
   [
    "ngiyakuzonda",
    "I hate you",
    "v"
   ],
   [
    "sidinga",
    "we need",
    "v"
   ],
   [
    "angifuni",
    "I don't want",
    "v"
   ],
   [
    "ufulawa",
    "flour",
    "n"
   ],
   [
    "ukuthenga",
    "to buy",
    "v"
   ],
   [
    "ngilambile",
    "I am hungry",
    "adj"
   ],
   [
    "ngifuna",
    "I want",
    "v"
   ],
   [
    "esikoleni",
    "at school; to school",
    "n"
   ]
  ],
  "grammar": {
   "title": "Liking, loving and needing",
   "summary": "Ngithanda isinkwa means I like bread; Sidinga ufulawa noshukela means We need flour and sugar.",
   "body": [
    "**Ngithanda** means 'I like' and takes a thing straight after it: **Ngithanda isinkwa.** (I like bread). **Sidinga** means 'we need' and works the same way: **Sidinga ufulawa noshukela.** (We need flour and sugar).",
    "To say who you like or love, the object is put inside the verb. In **Ngiyamthanda.** (I like him) the part **-m-** means 'him or her', and in **Ngiyakuthanda.** (I love you) the part **-ku-** means 'you'. The negative-looking opposite is **Ngiyakuzonda.** (I hate you).",
    "With **ngifuna** you can add a verb: **Ngifuna ukuhamba.** (I want to go) and **Ngifuna ukuthenga incwadi.** (I want to buy a book). To say you do not want, use **angifuni**: **Angifuni ukuya esikoleni.** (I don't want to go to school)."
   ],
   "ex": [
    [
     "Ngithanda isinkwa.",
     "I like bread."
    ],
    [
     "Sidinga ufulawa noshukela.",
     "We need flour and sugar."
    ],
    [
     "Ngiyamthanda.",
     "I like him."
    ],
    [
     "Ngiyakuthanda.",
     "I love you."
    ],
    [
     "Ngifuna ukuthenga incwadi.",
     "I want to buy a book."
    ],
    [
     "Angifuni ukuya esikoleni.",
     "I don't want to go to school."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: I like bread.",
     [
      "Ngithanda isinkwa."
     ]
    ],
    [
     "Say in Zulu: We need flour and sugar.",
     [
      "Sidinga ufulawa noshukela."
     ]
    ],
    [
     "Say in Zulu: I love you.",
     [
      "Ngiyakuthanda."
     ]
    ],
    [
     "Say in Zulu: I like him.",
     [
      "Ngiyamthanda."
     ]
    ],
    [
     "Say in Zulu: I want to buy a book.",
     [
      "Ngifuna ukuthenga incwadi."
     ]
    ],
    [
     "Say in Zulu: I don't want to go to school.",
     [
      "Angifuni ukuya esikoleni."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ngilambile",
   "lines": [
    [
     "A",
     "Ngilambile.",
     "I am hungry."
    ],
    [
     "B",
     "Ngingakusiza?",
     "Can I help you?"
    ],
    [
     "A",
     "Ngithanda isinkwa.",
     "I like bread."
    ],
    [
     "B",
     "Sidinga ufulawa noshukela.",
     "We need flour and sugar."
    ],
    [
     "A",
     "Ngifuna ukuthenga isinkwa.",
     "I want to buy bread."
    ],
    [
     "B",
     "Ngiyakuthanda!",
     "I love you!"
    ]
   ],
   "qs": [
    {
     "q": "How does A feel?",
     "a": [
      "hungry"
     ]
    },
    {
     "q": "What do they need?",
     "a": [
      "flour and sugar"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Zulu about what you like, what you need and what you do not want. Say one thing you like, one thing you need, one thing you want to buy and one thing you do not want to do. Use only the patterns from this unit.",
   "sub": "A sentence with ngithanda, one with sidinga or ngifuna, and one with angifuni, each followed by a thing or an uku- verb.",
   "use": [
    "ngithanda",
    "sidinga",
    "angifuni"
   ],
   "model": [
    "Ngithanda isinkwa. Sidinga ufulawa noshukela. Ngifuna ukuthenga incwadi. Angifuni ukuya esikoleni. Ngiyakuthanda.",
    "The model uses ngithanda, sidinga, ngifuna and angifuni once each, each with a thing or an uku- verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal address: uMnu, Ngingakusiza? and blunt talk",
  "goal": "Tell a polite, formal offer or title from blunt informal speech, and greet and address someone politely.",
  "can": [
   "Offer help politely with Ngingakusiza? and welcome someone with Umbingelelo!",
   "Attach a title with uMnu in a quotation, as in kwasho uMnu Khostello",
   "Recognise blunt speech such as Wena ukhulumisa okwesilima"
  ],
  "words": [
   [
    "umnu",
    "Mr",
    "n"
   ],
   [
    "ngingakusiza",
    "can I help you",
    "v"
   ],
   [
    "umbingelelo",
    "welcome",
    "n"
   ],
   [
    "unjani",
    "how are you",
    "phrase"
   ],
   [
    "wena",
    "you (emphatic)",
    "pron"
   ],
   [
    "okwesilima",
    "like a fool",
    "adv"
   ],
   [
    "ukhulumisa",
    "you talk to; you speak",
    "v"
   ],
   [
    "ukusho",
    "to say; to mean",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address",
   "summary": "Ngingakusiza? is a polite offer (Can I help you?), while Wena ukhulumisa okwesilima is blunt (You are talking like a fool).",
   "body": [
    "Polite service language in the corpus is built from short, gentle forms: **Sawubona.** (Hello), **Umbingelelo!** (Welcome) and **Ngingakusiza?** (Can I help you?). The ending **-ku-** inside **ngingakusiza** means 'you'.",
    "A title marks formal address. In reports the corpus attaches a speaker with the title **uMnu** (Mr): **\"Uma ethengiswa, kumelwe sibe nawo. Okungukuthi, akukho ukwenqaba okuyisimiso amandla wenuzi\" kwasho uMnu Khostello.** (Mr Costello said ...). Compare **UMnu Costello ukusho lokho ...** (Mr Costello said that ...).",
    "Informal and blunt talk is shown by sentences like **Wena ukhulumisa okwesilima.** (You are talking like a fool), where **wena** is the emphatic 'you'. This is the opposite of the polite offer, and a learner should recognise it, not use it.",
    "The corpus does not tell us exactly how strongly each form is felt as formal; this unit is awaiting native-speaker review on that point."
   ],
   "ex": [
    [
     "Ngingakusiza?",
     "Can I help you?"
    ],
    [
     "Sawubona. Igama lami nginguJabu.",
     "Hello. My name is Jabu."
    ],
    [
     "Umbingelelo!",
     "Welcome."
    ],
    [
     "\"Uma ethengiswa, kumelwe sibe nawo. Okungukuthi, akukho ukwenqaba okuyisimiso amandla wenuzi\" kwasho uMnu Khostello.",
     "\"If it becomes commercial, we should have it. That is, there's no in-principle objection to nuclear energy\" Mr Costello said."
    ],
    [
     "Wena ukhulumisa okwesilima.",
     "You are talking like a fool."
    ],
    [
     "Unjani?",
     "How are you?"
    ]
   ],
   "drills": [
    [
     "Say in Zulu, politely offering help: Can I help you?",
     [
      "Ngingakusiza?"
     ]
    ],
    [
     "Say in Zulu: Hello. My name is Jabu.",
     [
      "Sawubona. Igama lami nginguJabu."
     ]
    ],
    [
     "Say in Zulu: Welcome.",
     [
      "Umbingelelo!"
     ]
    ],
    [
     "Say in Zulu, bluntly: You are talking like a fool.",
     [
      "Wena ukhulumisa okwesilima."
     ]
    ],
    [
     "Say in Zulu, asking one person: How are you?",
     [
      "Unjani?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Polite and blunt",
   "lines": [
    [
     "A",
     "Wena ukhulumisa okwesilima.",
     "You are talking like a fool."
    ],
    [
     "B",
     "Sawubona. Ngingakusiza?",
     "Hello. Can I help you?"
    ],
    [
     "A",
     "Ngifuna ukuthenga incwadi.",
     "I want to buy a book."
    ],
    [
     "B",
     "Umbingelelo!",
     "Welcome."
    ],
    [
     "A",
     "Unjani?",
     "How are you?"
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Which of A's first words is blunt?",
     "a": [
      "You are talking like a fool",
      "Wena ukhulumisa okwesilima"
     ]
    },
    {
     "q": "What does B offer?",
     "a": [
      "help"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a shop counter and a customer you have never met comes in; greet them and offer your help.",
    "criteria": [
     "Greets with Sawubona",
     "Offers help with Ngingakusiza"
    ],
    "model": [
     "Sawubona. Ngingakusiza?",
     "Hello. Can I help you?"
    ],
    "evidence": [
     "Sawubona. Ngingakusiza?",
     "Hello. Can I help you?"
    ]
   },
   {
    "prompt": "You are a host welcoming visitors who have just arrived at an event.",
    "criteria": [
     "Uses the welcoming word Umbingelelo",
     "Does not use blunt wena talk"
    ],
    "model": [
     "Umbingelelo!",
     "Welcome."
    ],
    "evidence": [
     "Umbingelelo!",
     "Welcome."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Official notices: kumelwe and passive verbs",
  "goal": "Read and write official notices and advice with kumelwe and passive verbs.",
  "can": [
   "Write a requirement with kumelwe, as in Izimvume kumelwe zitholwe kusengaphambili",
   "Use Noma kunjalo for still when giving advice, as in Noma kunjalo, thatha iseluleko seziphathimandla",
   "Read notices about permits, booking and signs"
  ],
  "words": [
   [
    "kumelwe",
    "must; is required",
    "v"
   ],
   [
    "izimvume",
    "permits",
    "n"
   ],
   [
    "iseluleko",
    "advice",
    "n"
   ],
   [
    "iziphathimandla",
    "the authorities",
    "n"
   ],
   [
    "izinkomba",
    "signs",
    "n"
   ],
   [
    "izixwayiso",
    "warnings",
    "n"
   ],
   [
    "kusengaphambili",
    "in advance",
    "adv"
   ],
   [
    "ngokwanele",
    "enough; sufficiently",
    "adv"
   ],
   [
    "ngokuqondile",
    "directly",
    "adv"
   ],
   [
    "noma kunjalo",
    "still; however",
    "phrase"
   ],
   [
    "ubhukhe",
    "book; reserve",
    "v"
   ],
   [
    "ithambe",
    "be soft",
    "v"
   ]
  ],
  "grammar": {
   "title": "Notices with kumelwe",
   "summary": "Izimvume kumelwe zitholwe kusengaphambili means Permits must be reserved in advance.",
   "body": [
    "Official notices and guidance use **kumelwe** ('must') with a subject that agrees with it. In **Izimvume kumelwe zitholwe kusengaphambili.** (Permits must be reserved in advance), the subject **izimvume** is plural and the verb **zitholwe** is a passive that agrees with it.",
    "The same frame gives a direct requirement to the reader: **Kuzo zonke izimo, kumelwe ubhukhe ngefoni ngokuqondile nenkampani yezindiza.** (In all cases, you must book by phone directly with the airline). Here **ubhukhe** is the verb and **ngokuqondile** means 'directly'.",
    "Official advice softens a warning with **Noma kunjalo** ('still'): **Noma kunjalo, thatha iseluleko seziphathimandla, ulandele zonke izinkomba futhi unakisise izixwayiso sokuphepha.** (Still, take advice from authorities, obey all signs, and pay close attention to safety warnings)."
   ],
   "ex": [
    [
     "Izimvume kumelwe zitholwe kusengaphambili. Kumelwe ube nemvume yokuhlala ubusuku bonke eSirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Kuzo zonke izimo, kumelwe ubhukhe ngefoni ngokuqondile nenkampani yezindiza.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Ukhetho kusamelwe luvunyelwe yi-IOC engcwele emhlanganweni wayo wango-Okthoba eCopenhagen.",
     "The vote must still be ratified by the full IOC at it's October meeting in Copenhagen."
    ],
    [
     "Noma kunjalo, thatha iseluleko seziphathimandla, ulandele zonke izinkomba futhi unakisise izixwayiso sokuphepha.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "drills": [
    [
     "Say in Zulu, as a formal notice: In all cases, you must book by phone directly with the airline.",
     [
      "Kuzo zonke izimo, kumelwe ubhukhe ngefoni ngokuqondile nenkampani yezindiza."
     ]
    ],
    [
     "Say in Zulu, as a formal notice: The vote must still be ratified by the full IOC at it's October meeting in Copenhagen.",
     [
      "Ukhetho kusamelwe luvunyelwe yi-IOC engcwele emhlanganweni wayo wango-Okthoba eCopenhagen."
     ]
    ],
    [
     "Say in Zulu, as official advice: Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "Noma kunjalo, thatha iseluleko seziphathimandla, ulandele zonke izinkomba futhi unakisise izixwayiso sokuphepha."
     ]
    ],
    [
     "Say in Zulu: Can I help you?",
     [
      "Ngingakusiza?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the information desk",
   "lines": [
    [
     "A",
     "Ngingakusiza?",
     "Can I help you?"
    ],
    [
     "B",
     "Ngifuna ukuhamba.",
     "I want to go."
    ],
    [
     "A",
     "Kuzo zonke izimo, kumelwe ubhukhe ngefoni ngokuqondile nenkampani yezindiza.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ],
    [
     "A",
     "Izimvume kumelwe zitholwe kusengaphambili.",
     "Permits must be reserved in advance."
    ],
    [
     "B",
     "Ngiyabonga kakhulu.",
     "Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "How must B book?",
     "a": [
      "by phone directly with the airline",
      "directly"
     ]
    },
    {
     "q": "When must permits be reserved?",
     "a": [
      "in advance"
     ]
    }
   ]
  },
  "text": {
   "title": "Notices for travellers",
   "kind": "Article",
   "paras": [
    [
     "Izimvume kumelwe zitholwe kusengaphambili. Kumelwe ube nemvume yokuhlala ubusuku bonke eSirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Kuzo zonke izimo, kumelwe ubhukhe ngefoni ngokuqondile nenkampani yezindiza.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Noma kunjalo, thatha iseluleko seziphathimandla, ulandele zonke izinkomba futhi unakisise izixwayiso sokuphepha.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "qs": [
    {
     "q": "What do you need to stay overnight at Sirena?",
     "a": [
      "a permit"
     ]
    },
    {
     "q": "Whose advice should you take?",
     "a": [
      "the authorities"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal notice of 100–130 words in Zulu for travellers. Say what must be arranged in advance, how to book, and what to obey. Use kumelwe at least twice and finish with a sentence that begins Noma kunjalo.",
   "sub": "At least two sentences with kumelwe and one with noma kunjalo, in a formal, impersonal style.",
   "use": [
    "kumelwe",
    "izimvume",
    "iseluleko"
   ],
   "model": [
    "Isaziso sezivakashi. Izimvume zokungena epaki kumelwe zitholwe kusengaphambili, ngoba inani lezimvume lincane. Izicelo kumelwe zifakwe okungenani inyanga eyodwa ngaphambi kosuku lokufika. Kuzo zonke izimo, kumelwe ubhukhe ngefoni ngokuqondile nenkampani yezindiza. Ukubhukha indawo yokulala kwenziwa ehhovisi lepaki. Lapho ubhukha, kumelwe unikeze igama eligcwele, inombolo yocingo kanye nosuku ozofika ngalo. Akuvunyelwe ukungena epaki ngaphandle kwemvume. Ngaphakathi epaki, kumelwe kulandelwe yonke imithetho. Akuvunyelwe ukunikeza izilwane ukudla, ukubasa umlilo noma ukushiya udoti. Izingane kumelwe zihambe nabantu abadala ngaso sonke isikhathi. Eminye imigwaqo ingavalwa uma isimo sezulu sisibi, ngakho-ke kuhle ukubuza ngaphambi kokuhamba. Abasebenzi bepaki bazozama ukusiza zonke izivakashi. Noma kunjalo, thatha iseluleko seziphathimandla, ulandele zonke izinkomba futhi unakisise izixwayiso zokuphepha.",
    "The model keeps an impersonal tone with kumelwe and passive verbs, and ends with advice introduced by noma kunjalo."
   ]
  }
 }
]);
