import { advBlock } from './_adv.js';

// Slovenian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SL_2 = advBlock('sl', 34, [
 {
  "level": "A1",
  "title": "Saying no: ne, nisem and nikogar ni",
  "goal": "Say that something is not so, that you do not do something and that nobody is there.",
  "can": [
   "Say I am not with nisem (Nisem utrujen)",
   "Negate a verb with ne (Ne govorim kazaško)",
   "Say nobody with nikogar (Ne potrebujem nikogar, Nikogar ni v sobi)"
  ],
  "words": [
   [
    "nisem",
    "I am not",
    "v"
   ],
   [
    "ni",
    "is not",
    "v"
   ],
   [
    "pevka",
    "singer (f.)",
    "n"
   ],
   [
    "kazaško",
    "in Kazakh",
    "adv"
   ],
   [
    "kitajsko",
    "in Chinese",
    "adv"
   ],
   [
    "potrebujem",
    "I need",
    "v"
   ],
   [
    "govorim",
    "I speak",
    "v"
   ],
   [
    "sobi",
    "room (locative)",
    "n"
   ],
   [
    "vesel",
    "happy (m.)",
    "adj"
   ],
   [
    "ničesar",
    "nothing",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Saying no: ne, nisem and nikogar ni",
   "summary": "Slovene negates I am with nisem and other verbs with ne: Nisem utrujen means “I am not tired”.",
   "body": [
    "The negative of **sem** (“I am”) is **nisem**, written as one word: **Nisem utrujen** (“I am not tired”), **Nisem vesel** (“I am not happy”) and **Jaz nisem zdravnik** (“I'm not a doctor”). A woman says **Nisem pevka** (“I'm not a singer”).",
    "Other verbs take **ne** before them: **Ne govorim kazaško** (“I don't speak Kazakh”), **Ne govorim kitajsko** (“I do not speak Chinese”) and **Ne naredim ničesar** (“I do nothing”).",
    "A word like **nikogar** (“nobody”) goes with a negative verb: **Ne potrebujem nikogar** (“I don't need anybody”) and **Nikogar ni v sobi** (“There's no one in the room”), where **ni** is the negative of **je**.",
    "The short answer is **Ne** or **Ne, hvala** (“No, thank you”)."
   ],
   "ex": [
    [
     "Nisem utrujen.",
     "I am not tired."
    ],
    [
     "Jaz nisem zdravnik.",
     "I'm not a doctor."
    ],
    [
     "Nisem pevka.",
     "I'm not a singer."
    ],
    [
     "Ne govorim kazaško.",
     "I don't speak Kazakh."
    ],
    [
     "Ne potrebujem nikogar.",
     "I don't need anybody."
    ],
    [
     "Nikogar ni v sobi.",
     "There's no one in the room."
    ]
   ],
   "drills": [
    [
     "Say in Slovene (a man): I am not tired.",
     [
      "Nisem utrujen."
     ]
    ],
    [
     "Say in Slovene: I'm not a doctor.",
     [
      "Jaz nisem zdravnik."
     ]
    ],
    [
     "Say in Slovene (a woman): I'm not a singer.",
     [
      "Nisem pevka."
     ]
    ],
    [
     "Say in Slovene: I don't speak Kazakh.",
     [
      "Ne govorim kazaško."
     ]
    ],
    [
     "Say in Slovene: I don't need anybody.",
     [
      "Ne potrebujem nikogar."
     ]
    ],
    [
     "Say in Slovene: There's no one in the room.",
     [
      "Nikogar ni v sobi."
     ]
    ]
   ],
   "mistake": [
    "Ne sem utrujen.",
    "Nisem utrujen.",
    "Sem becomes nisem in one word; ne goes before other verbs."
   ]
  },
  "dialogue": {
   "title": "No, thank you",
   "lines": [
    [
     "A",
     "Ali si utrujen?",
     "Are you tired?"
    ],
    [
     "B",
     "Nisem utrujen.",
     "I am not tired."
    ],
    [
     "A",
     "Ali govoriš kazaško?",
     "Do you speak Kazakh?"
    ],
    [
     "B",
     "Ne govorim kazaško.",
     "I don't speak Kazakh."
    ],
    [
     "A",
     "Imaš vprašanje?",
     "Do you have a question?"
    ],
    [
     "B",
     "Ne, hvala.",
     "No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "Is B tired?",
     "a": [
      "No",
      "B is not tired"
     ]
    },
    {
     "q": "Does B speak Kazakh?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences saying what you are not and what you do not do: a state you are not in, a profession you do not have, a language you do not speak and something you do not need.",
   "sub": "A good answer uses nisem for what you are not and ne before other verbs.",
   "use": [
    "nisem",
    "kazaško",
    "potrebujem"
   ],
   "model": [
    "Nisem utrujen. Jaz nisem zdravnik. Ne govorim kazaško. Ne govorim kitajsko. Ne potrebujem nikogar.",
    "The model uses nisem twice, ne before a verb and a negative pronoun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and formal you: ti and vi",
  "goal": "Choose between the informal ti and the formal vi in greetings and questions.",
  "can": [
   "Ask Kako si? (informal) and Kako ste? (formal)",
   "Ask Ali govoriš …? with ti and Ali govorite …? with vi",
   "Ask When will you get married? with Kdaj se boš poročila? and Kdaj se boste poročili?"
  ],
  "words": [
   [
    "ti",
    "you (informal)",
    "pron"
   ],
   [
    "vi",
    "you (formal or plural)",
    "pron"
   ],
   [
    "si",
    "you are (informal)",
    "v"
   ],
   [
    "ste",
    "you are (formal)",
    "v"
   ],
   [
    "govoriš",
    "you speak (informal)",
    "v"
   ],
   [
    "govorite",
    "you speak (formal)",
    "v"
   ],
   [
    "boš",
    "you will (informal)",
    "v"
   ],
   [
    "boste",
    "you will (formal)",
    "v"
   ],
   [
    "poročila",
    "married (f.)",
    "v"
   ],
   [
    "poročili",
    "married (pl.)",
    "v"
   ],
   [
    "živiš",
    "you live (informal)",
    "v"
   ],
   [
    "živite",
    "you live (formal)",
    "v"
   ],
   [
    "Američanka",
    "American (f.)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal and formal you: ti and vi",
   "summary": "Slovene has an informal ti and a formal vi: Kako si? to a friend and Kako ste? to someone you respect.",
   "body": [
    "The two ways to ask “How are you?” differ only in the verb: **Kako si?** with informal **si**, and **Kako ste?** with formal **ste**. The formal form is the same as the plural.",
    "Questions with **Ali govoriš …?** and **Ali govorite …?** work the same: **Ali govoriš kazaško?** and **Ali govorite kazaško?** (“Do you speak Kazakh?”). Informal verbs end in **-š** (**govoriš**, **živiš**), formal ones in **-te** (**govorite**, **živite**): **Kje živiš?** and **Kje živite?** (“Where do you live?”).",
    "The future shows the same: **Kdaj se boš poročila?** (informal, to a woman) and **Kdaj se boste poročili?** (formal) both mean “When will you get married?”. Note that the formal past participle is plural (**poročili**) even for one person.",
    "Use ti with friends, family and children; use vi with strangers, elders and in offices. **Ali ste Američanka?** (“Are you American?”) is a formal question to a woman."
   ],
   "ex": [
    [
     "Kako si?",
     "How are you? (informal)"
    ],
    [
     "Kako ste?",
     "How are you? (formal)"
    ],
    [
     "Ali govoriš kazaško?",
     "Do you speak Kazakh? (informal)"
    ],
    [
     "Ali govorite kazaško?",
     "Do you speak Kazakh? (formal)"
    ],
    [
     "Kdaj se boš poročila?",
     "When will you get married? (informal)"
    ],
    [
     "Kdaj se boste poročili?",
     "When will you get married? (formal)"
    ]
   ],
   "drills": [
    [
     "Say in Slovene to a friend: How are you?",
     [
      "Kako si?"
     ]
    ],
    [
     "Say in Slovene to an elder: How are you?",
     [
      "Kako ste?"
     ]
    ],
    [
     "Say in Slovene to a friend: Do you speak Kazakh?",
     [
      "Ali govoriš kazaško?"
     ]
    ],
    [
     "Say in Slovene to a stranger: Do you speak Kazakh?",
     [
      "Ali govorite kazaško?"
     ]
    ],
    [
     "Say in Slovene to a friend (woman): When will you get married?",
     [
      "Kdaj se boš poročila?"
     ]
    ],
    [
     "Say in Slovene to a stranger: When will you get married?",
     [
      "Kdaj se boste poročili?"
     ]
    ]
   ],
   "mistake": [
    "Kako ste si?",
    "Kako ste?",
    "One verb carries the register: si for ti, ste for vi."
   ]
  },
  "dialogue": {
   "title": "A friend and a teacher",
   "lines": [
    [
     "A",
     "Kako si?",
     "How are you? (to a friend)"
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ],
    [
     "A",
     "Ali govoriš kazaško?",
     "Do you speak Kazakh? (to a friend)"
    ],
    [
     "B",
     "Ne govorim kazaško.",
     "I don't speak Kazakh."
    ],
    [
     "A",
     "Ali govorite kazaško?",
     "Do you speak Kazakh? (to the teacher)"
    ],
    [
     "B",
     "Govorim nemško.",
     "I speak German."
    ]
   ],
   "qs": [
    {
     "q": "How does A address the teacher?",
     "a": [
      "With vi",
      "Formally, with govorite"
     ]
    },
    {
     "q": "Which language does B speak?",
     "a": [
      "German"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short questions: two informal ones to a friend and two formal ones to a stranger. Ask how they are and whether they speak Kazakh.",
   "sub": "A good answer keeps si and govoriš for the friend and ste and govorite for the stranger.",
   "use": [
    "govoriš",
    "govorite",
    "ste"
   ],
   "model": [
    "Kako si? Ali govoriš kazaško? Kako ste? Ali govorite kazaško? Kje živiš? Kje živite?",
    "The model asks the same two questions in the informal and then the formal register."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger at a conference and ask him how he is.",
    "criteria": [
     "Uses ste, not si",
     "Does not use informal endings"
    ],
    "model": [
     "Kako ste?",
     "How are you?"
    ],
    "evidence": [
     "Ali ste Američanka?",
     "Are you American?"
    ]
   },
   {
    "prompt": "You ask a close friend whether she speaks Kazakh.",
    "criteria": [
     "Uses govoriš, not govorite",
     "Keeps ali at the start"
    ],
    "model": [
     "Ali govoriš kazaško?",
     "Do you speak Kazakh?"
    ],
    "evidence": [
     "Ali govorite kazaško?",
     "Do you speak Kazakh?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and informal requests: prosim, lahko, ali bi lahko",
  "goal": "Make requests and invitations in a polite and in an informal register.",
  "can": [
   "Invite with Prosim, vstopite (polite) and Vstopi, prosim (informal)",
   "Ask for help with Mi lahko pomagaš? and Mi lahko pomagate?",
   "Ask politely with Ali lahko ponovite, prosim? and Ali bi lahko …?"
  ],
  "words": [
   [
    "vstopite",
    "step in (polite)",
    "v"
   ],
   [
    "vstopi",
    "step in (informal)",
    "v"
   ],
   [
    "pomagaš",
    "you help (informal)",
    "v"
   ],
   [
    "pomagate",
    "you help (formal)",
    "v"
   ],
   [
    "ponovite",
    "repeat (polite)",
    "v"
   ],
   [
    "glasneje",
    "louder",
    "adv"
   ],
   [
    "kumarico",
    "pickle (accusative)",
    "n"
   ],
   [
    "pohiti",
    "hurry up (informal)",
    "v"
   ],
   [
    "najlepša",
    "most beautiful, kindest",
    "adj"
   ],
   [
    "kliknite",
    "click (polite)",
    "v"
   ],
   [
    "tukaj",
    "here",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Polite and informal requests",
   "summary": "Add -te for the polite form: Prosim, vstopite versus Vstopi, prosim.",
   "body": [
    "An invitation uses **prosim** and an imperative. To a friend: **Vstopi, prosim** (“Please step inside”) and **Prosim, pohiti!** (“Please hurry up!”). To a stranger or several people the imperative takes **-te**: **Prosim, vstopite** (“Please step inside”) and **Prosim kliknite tukaj** (“Please click here”).",
    "A request for help uses **lahko** (“can, may”) and the present tense: **Mi lahko pomagaš?** (informal) and **Mi lahko pomagate?** (polite) both mean “Could you help me?”. **Lahko govorite glasneje?** (“Could you speak up?”) is the polite version of a request.",
    "To be extra polite, add the question word and prosim: **Ali lahko ponovite, prosim?** (“Would you repeat that, please?”), or use **bi lahko**: **Ali bi lahko eno kumarico?** (“May I have a pickle?”).",
    "The difference to a bare command is politeness: **Pazi.** (“Watch out.”) is a plain imperative, while the lahko questions ask permission and are used with strangers and in shops."
   ],
   "ex": [
    [
     "Vstopi, prosim.",
     "Please step inside. (informal)"
    ],
    [
     "Prosim, vstopite.",
     "Please step inside. (polite)"
    ],
    [
     "Mi lahko pomagaš?",
     "Could you help me? (informal)"
    ],
    [
     "Mi lahko pomagate?",
     "Could you help me? (polite)"
    ],
    [
     "Ali lahko ponovite, prosim?",
     "Would you repeat that, please?"
    ],
    [
     "Ali bi lahko eno kumarico?",
     "May I have a pickle?"
    ]
   ],
   "drills": [
    [
     "Say in Slovene to a friend: Please step inside.",
     [
      "Vstopi, prosim."
     ]
    ],
    [
     "Say in Slovene to a stranger: Please step inside.",
     [
      "Prosim, vstopite."
     ]
    ],
    [
     "Say in Slovene to a friend: Could you help me?",
     [
      "Mi lahko pomagaš?"
     ]
    ],
    [
     "Say in Slovene to a shop assistant: Could you help me?",
     [
      "Mi lahko pomagate?"
     ]
    ],
    [
     "Say in Slovene to a stranger: Would you repeat that, please?",
     [
      "Ali lahko ponovite, prosim?"
     ]
    ],
    [
     "Say in Slovene to a waiter, very politely: May I have a pickle?",
     [
      "Ali bi lahko eno kumarico?"
     ]
    ]
   ],
   "mistake": [
    "Prosim, vstopi.",
    "Prosim, vstopite.",
    "To a stranger or several people use the -te form; the bare vstopi is for one friend."
   ]
  },
  "dialogue": {
   "title": "Visitors",
   "lines": [
    [
     "A",
     "Vstopi, prosim.",
     "Please step inside. (to a friend)"
    ],
    [
     "B",
     "Hvala. Mi lahko pomagaš?",
     "Thank you. Could you help me?"
    ],
    [
     "A",
     "Da, prosim.",
     "Yes, please."
    ],
    [
     "B",
     "Prosim, vstopite.",
     "Please step inside. (to a guest)"
    ],
    [
     "A",
     "Lahko govorite glasneje?",
     "Could you speak up?"
    ],
    [
     "B",
     "Ali lahko ponovite, prosim?",
     "Would you repeat that, please?"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the guest to do?",
     "a": [
      "Speak up",
      "Speak louder"
     ]
    },
    {
     "q": "What does B ask at the end?",
     "a": [
      "To repeat",
      "To repeat it, please"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short scenes (80–100 words in all) with at least four requests: two to a friend and two to a stranger. Include an invitation to come in and a request for help.",
   "sub": "A good answer uses the bare imperative and pomagaš for the friend and the -te forms and pomagate for the stranger.",
   "use": [
    "vstopi",
    "vstopite",
    "pomagate"
   ],
   "model": [
    "Prijatelju: Živjo, Marko! Vstopi, prosim. Sedi k mizi. Mi lahko pomagaš? Jutri se selim in imam preveč stvari. Prosim, pridi ob devetih in prinesi kavo. Pokliči me, če ne moreš priti. Hvala, res si prijazen! Neznanki: Dober dan, gospa. Prosim, vstopite, zunaj dežuje. Ali lahko ponovite svoje ime, prosim? Nisem vas dobro slišal. Mi lahko pomagate? Dobil sem to pismo, ampak ne razumem vsega, saj slovenščine še ne govorim dobro. Ali bi mi lahko razložili drugi stavek? Prosim, govorite počasi. Najlepša hvala za vašo pomoč!",
    "The model makes the same two requests, to come in and to help, in the informal and the polite register, and adds one with ali bi lahko for the stranger."
   ]
  },
  "situations": [
   {
    "prompt": "You are a hotel clerk. Invite an unfamiliar guest to come in.",
    "criteria": [
     "Uses the -te form",
     "Includes prosim"
    ],
    "model": [
     "Prosim, vstopite.",
     "Please step inside."
    ],
    "evidence": [
     "Ali lahko ponovite, prosim?",
     "Would you repeat that, please?"
    ]
   },
   {
    "prompt": "You ask your sister to help you.",
    "criteria": [
     "Uses the informal -š form",
     "Uses lahko"
    ],
    "model": [
     "Mi lahko pomagaš?",
     "Could you help me?"
    ],
    "evidence": [
     "Mi lahko pomagate?",
     "Could you help me?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register in written guidance: vi and če ste versus ti",
  "goal": "Recognise the formal register that guides and notices use to address the reader and contrast it with informal ti.",
  "can": [
   "Open a condition to the reader with Če ste … and Če niste …",
   "Use vaš and za vas for formal your and for you",
   "Contrast with informal ti ni treba and imaš"
  ],
  "words": [
   [
    "niste",
    "you are not (formal)",
    "v"
   ],
   [
    "rezervirali",
    "you booked (formal)",
    "v"
   ],
   [
    "diplomat",
    "diplomat",
    "n"
   ],
   [
    "vaša",
    "your (formal, f.)",
    "det"
   ],
   [
    "vas",
    "you (formal, genitive)",
    "pron"
   ],
   [
    "nočeš",
    "you do not want (informal)",
    "v"
   ],
   [
    "morali",
    "had to, must",
    "v"
   ],
   [
    "položaju",
    "position (locative)",
    "n"
   ],
   [
    "preložitvijo",
    "postponement",
    "n"
   ],
   [
    "davek",
    "tax",
    "n"
   ],
   [
    "sreča",
    "happiness, luck",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal register in written guidance: vi and če ste",
   "summary": "Guides address the reader with vi: Če ste rezervirali lete, ste lahko v težavnem položaju.",
   "body": [
    "Travel and tax guides address the reader as **vi** and open conditions with **če ste**: **Če ste rezervirali lete in nastanitev za 2020 še pred preložitvijo, ste lahko v težavnem položaju** (“If you booked your flights and accommodation for 2020 before the postponement was announced, you may be in a difficult position”). The negative is **če niste**: **Če niste diplomat, delo na drugi strani oceana običajno pomeni, da boste morali vložiti davek od dohodka v državi, v kateri ste**.",
    "The formal your and of you are **vaš** and **vas**: **Je vaša žena še vedno v Ameriki?** (“Is your wife still in America?”) and **Kaj je za vas sreča?** (“What is happiness to you?”). **Nisem vas videl** (“I didn't see you”) uses **vas** as the object.",
    "Informal speech uses ti, with **-š** verbs and the dative **ti**: **Če nočeš odgovoriti, ti ni treba** (“If you don't want to answer, you don't have to”) and **Imaš vprašanje?** (“Do you have a question?”).",
    "So the register changes the whole sentence: pronoun, verb ending (**ste** versus **si**) and possessive (**vaša** versus **tvoja**)."
   ],
   "ex": [
    [
     "Če ste rezervirali lete in nastanitev za 2020 še pred preložitvijo, ste lahko v težavnem položaju.",
     "If you booked your flights and accommodation for 2020 before the postponement was announced, you may be in a difficult position. (formal)"
    ],
    [
     "Če niste diplomat, delo na drugi strani oceana običajno pomeni, da boste morali vložiti davek od dohodka v državi, v kateri ste.",
     "Unless you are a diplomat, working overseas generally means that you have to file taxes in the country you are in. (formal)"
    ],
    [
     "Je vaša žena še vedno v Ameriki?",
     "Is your wife still in America? (formal)"
    ],
    [
     "Kaj je za vas sreča?",
     "What is happiness to you? (formal)"
    ],
    [
     "Če nočeš odgovoriti, ti ni treba.",
     "If you don't want to answer, you don't have to. (informal)"
    ],
    [
     "Imaš vprašanje?",
     "Do you have a question? (informal)"
    ]
   ],
   "drills": [
    [
     "Say in Slovene to a formal reader: Is your wife still in America?",
     [
      "Je vaša žena še vedno v Ameriki?"
     ]
    ],
    [
     "Say in Slovene to a formal reader: What is happiness to you?",
     [
      "Kaj je za vas sreča?"
     ]
    ],
    [
     "Say in Slovene to a friend: If you don't want to answer, you don't have to.",
     [
      "Če nočeš odgovoriti, ti ni treba."
     ]
    ],
    [
     "Say in Slovene to a friend: Do you have a question?",
     [
      "Imaš vprašanje?"
     ]
    ],
    [
     "Say in Slovene in a guide: If you booked your flights and accommodation for 2020 before the postponement was announced, you may be in a difficult position.",
     [
      "Če ste rezervirali lete in nastanitev za 2020 še pred preložitvijo, ste lahko v težavnem položaju."
     ]
    ]
   ],
   "mistake": [
    "Če nočeš odgovoriti, vam ni treba.",
    "Če nočeš odgovoriti, ti ni treba.",
    "Keep one register: ti goes with nočeš and ti, vi with ste and vam."
   ]
  },
  "dialogue": {
   "title": "A guide and a friend",
   "lines": [
    [
     "A",
     "Je vaša žena še vedno v Ameriki?",
     "Is your wife still in America? (to a stranger)"
    ],
    [
     "B",
     "Hvala. Kaj je za vas sreča?",
     "Thank you. What is happiness to you?"
    ],
    [
     "A",
     "Nisem vas videl.",
     "I didn't see you."
    ],
    [
     "B",
     "Imaš vprašanje?",
     "Do you have a question? (to a friend)"
    ],
    [
     "A",
     "Če nočeš odgovoriti, ti ni treba.",
     "If you don't want to answer, you don't have to."
    ],
    [
     "B",
     "Ne, hvala.",
     "No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "How does A ask the stranger about his wife?",
     "a": [
      "Formally, with vaša"
     ]
    },
    {
     "q": "What does A tell the friend?",
     "a": [
      "He doesn't have to answer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short texts (100–130 words in all): part of a formal guide addressing the reader with vi, and an informal message to a friend about the same thing.",
   "sub": "A good answer keeps ste and vaš in the formal sentences and nočeš and ti in the informal one.",
   "use": [
    "vaša",
    "nočeš"
   ],
   "model": [
    "Vodnik za nove člane knjižnice: Če ste v naši knjižnici prvič, najprej preberite ta vodnik. S seboj imejte osebni dokument. Vaša izkaznica bo pripravljena v nekaj minutah. Z njo si lahko izposodite knjige, revije in filme. Če ste izkaznico izgubili, nas čim prej obvestite, da je ne bo mogel uporabiti nihče drug. Prosimo vas, da knjige vrnete pravočasno. Če potrebujete pomoč, vam bomo z veseljem pomagali. Sporočilo prijatelju: Živjo, Luka! Danes sem se vpisal v knjižnico. Pojdi jutri z mano in ti bom vse pokazal. Ne pozabi osebne izkaznice, drugače te ne bodo vpisali. Če nočeš brati knjig, ti ni treba, saj imajo tudi filme. Če si jutri zaposlen, mi piši in greva v soboto.",
    "The model keeps ste, vaša and vam in the guide, and nočeš, si and ti in the message to a friend. Greva is the dual: the two of us."
   ]
  },
  "situations": [
   {
    "prompt": "You write a travel guide sentence telling readers who booked flights before a postponement that they may be in a difficult position.",
    "criteria": [
     "Opens with Če ste",
     "Addresses the reader formally"
    ],
    "model": [
     "Če ste rezervirali lete in nastanitev za 2020 še pred preložitvijo, ste lahko v težavnem položaju.",
     "If you booked your flights and accommodation for 2020 before the postponement was announced, you may be in a difficult position."
    ],
    "evidence": [
     "Je vaša žena še vedno v Ameriki?",
     "Is your wife still in America?"
    ]
   },
   {
    "prompt": "You tell a friend he does not have to answer if he does not want to.",
    "criteria": [
     "Uses nočeš",
     "Uses ti ni treba"
    ],
    "model": [
     "Če nočeš odgovoriti, ti ni treba.",
     "If you don't want to answer, you don't have to."
    ],
    "evidence": [
     "Če ste rezervirali lete in nastanitev za 2020 še pred preložitvijo, ste lahko v težavnem položaju.",
     "If you booked your flights and accommodation for 2020 before the postponement was announced, you may be in a difficult position."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: odstotkov, vsaj, naraslo za",
  "goal": "Report percentages, minimum figures and totals precisely in the way news Slovene does.",
  "can": [
   "Report a percentage with … odstotkov",
   "State a minimum with vsaj",
   "Report growth with naraslo za …"
  ],
  "words": [
   [
    "odstotkov",
    "percent (genitive plural)",
    "n"
   ],
   [
    "odstotki",
    "percent (instrumental)",
    "n"
   ],
   [
    "vsaj",
    "at least",
    "adv"
   ],
   [
    "naraslo",
    "has grown",
    "v"
   ],
   [
    "potrjenih",
    "confirmed (genitive)",
    "adj"
   ],
   [
    "mrtvih",
    "dead (genitive)",
    "adj"
   ],
   [
    "talcev",
    "hostages (genitive)",
    "n"
   ],
   [
    "rešili",
    "they rescued",
    "v"
   ],
   [
    "tekmah",
    "matches (locative)",
    "n"
   ],
   [
    "golov",
    "goals (genitive)",
    "n"
   ],
   [
    "odbije",
    "reflects",
    "v"
   ],
   [
    "svetlobe",
    "light (genitive)",
    "n"
   ],
   [
    "anketiranci",
    "respondents",
    "n"
   ],
   [
    "približno",
    "approximately",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends in news Slovene",
   "summary": "Percentages and totals follow the number: z 32 odstotki, vsaj šest mrtvih, naraslo za 8 odstotkov.",
   "body": [
    "A minimum is marked with **vsaj** (“at least”): **Nekaj talcev so rešili in do zdaj je potrjenih vsaj šest mrtvih** (“Several hostages have been rescued and least six have been confirmed dead so far”). **Do zdaj** (“so far”) frames the count.",
    "A percentage takes **odstotkov** after a number: **Enkelad je najbolj odbojno telo v osončju, saj odbije približno 90 odstotkov sončne svetlobe, ki ga obsije** (“Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it”). With a preposition the instrumental **odstotki** is used: **Newt Gingrich je bil z 32 odstotki na drugem mestu** (“came in second with 32 percent”).",
    "Growth is stated with **naraslo za** and a figure: **… je število tistih, ki nasprotujejo temu, da bi Avstralija postala republika, od leta 2008 naraslo za 8 odstotkov** (“those who oppose Australia becoming a republic grew by 8 per cent since 2008”).",
    "A running total uses the preposition **v** and the plural locative: **Od takrat je Brazilec za klub igral v 53 tekmah v vseh tekmovanjih in dal 24 golov** (“Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals”)."
   ],
   "ex": [
    [
     "Nekaj talcev so rešili in do zdaj je potrjenih vsaj šest mrtvih.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ],
    [
     "Nekdanji govorec predstavniškega doma ZDA, Newt Gingrich, je bil z 32 odstotki na drugem mestu.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "Enkelad je najbolj odbojno telo v osončju, saj odbije približno 90 odstotkov sončne svetlobe, ki ga obsije.",
     "Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it."
    ],
    [
     "Od takrat je Brazilec za klub igral v 53 tekmah v vseh tekmovanjih in dal 24 golov.",
     "Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals."
    ]
   ],
   "drills": [
    [
     "Say in Slovene: Several hostages have been rescued and least six have been confirmed dead so far.",
     [
      "Nekaj talcev so rešili in do zdaj je potrjenih vsaj šest mrtvih."
     ]
    ],
    [
     "Say in Slovene: Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent.",
     [
      "Nekdanji govorec predstavniškega doma ZDA, Newt Gingrich, je bil z 32 odstotki na drugem mestu."
     ]
    ],
    [
     "Say in Slovene: Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it.",
     [
      "Enkelad je najbolj odbojno telo v osončju, saj odbije približno 90 odstotkov sončne svetlobe, ki ga obsije."
     ]
    ],
    [
     "Say in Slovene: Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals.",
     [
      "Od takrat je Brazilec za klub igral v 53 tekmah v vseh tekmovanjih in dal 24 golov."
     ]
    ]
   ],
   "mistake": [
    "Z 32 odstotkov je bil na drugem mestu.",
    "Je bil z 32 odstotki na drugem mestu.",
    "After z (with) the instrumental odstotki is used; odstotkov follows a bare number."
   ]
  },
  "dialogue": {
   "title": "A news exchange",
   "lines": [
    [
     "A",
     "Koliko je mrtvih?",
     "How many are dead?"
    ],
    [
     "B",
     "Nekaj talcev so rešili in do zdaj je potrjenih vsaj šest mrtvih.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ],
    [
     "A",
     "Kaj je Enkelad?",
     "What is Enceladus?"
    ],
    [
     "B",
     "Enkelad je najbolj odbojno telo v osončju, saj odbije približno 90 odstotkov sončne svetlobe, ki ga obsije.",
     "Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it."
    ],
    [
     "A",
     "Od takrat je Brazilec za klub igral v 53 tekmah v vseh tekmovanjih in dal 24 golov.",
     "Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals."
    ]
   ],
   "qs": [
    {
     "q": "How many are confirmed dead so far?",
     "a": [
      "At least six"
     ]
    },
    {
     "q": "How much sunlight does Enceladus reflect?",
     "a": [
      "About 90 percent"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Nekaj talcev so rešili in do zdaj je potrjenih vsaj šest mrtvih.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ],
    [
     "Nekdanji govorec predstavniškega doma ZDA, Newt Gingrich, je bil z 32 odstotki na drugem mestu.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "Od takrat je Brazilec za klub igral v 53 tekmah v vseh tekmovanjih in dal 24 golov.",
     "Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals."
    ]
   ],
   "qs": [
    {
     "q": "How many goals did the Brazilian score?",
     "a": [
      "24"
     ]
    },
    {
     "q": "Who came in second with 32 percent?",
     "a": [
      "Newt Gingrich"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style summary (120–150 words) giving a minimum figure, a percentage and a running total. Invent the events and figures and label the text as practice.",
   "sub": "A good answer uses vsaj, odstotkov or odstotki and a total with v … tekmah.",
   "use": [
    "vsaj",
    "odstotki",
    "tekmah"
   ],
   "model": [
    "Izmišljena novica za vajo. Nogometni klub iz našega mesta je v soboto zvečer zmagal z 2 : 1. Tekmo si je ogledalo vsaj tri tisoč gledalcev, kar je največ v tej sezoni. Število gledalcev je v primerjavi z lani naraslo za dvajset odstotkov, zato klub razmišlja o novi tribuni. Oba gola je dosegel mladi napadalec, ki je v klub prišel pred dvema letoma. Od takrat je za klub igral v 53 tekmah in dosegel 24 golov. Na spletni strani kluba so navijači izbirali najboljšega igralca meseca. Napadalec je bil z 32 odstotki glasov na drugem mestu, zmagal pa je vratar, ki je dobil 41 odstotkov glasov. Trener je po tekmi povedal, da je z rezultatom zadovoljen, vendar je opozoril, da sta do konca sezone ostali še dve težki tekmi. Če bo ekipa dobila vsaj eno od njiju, bo končala med prvimi tremi.",
    "An invented practice report. The model gives a minimum with vsaj, a rise with naraslo za, shares with odstotki and odstotkov, and a total with v 53 tekmah. Two remaining matches take the dual: sta ostali dve težki tekmi."
   ]
  }
 }
]);
