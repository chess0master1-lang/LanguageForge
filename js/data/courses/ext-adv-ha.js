import { advBlock } from './_adv.js';

// Hausa B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HA = advBlock('ha', 25, [
 {
  "level": "A2",
  "title": "Wanne ka fi so? Comparing and preferring",
  "goal": "Compare two things with fi, say which you prefer with fi son and gara, and name the best or nearest with mafi.",
  "can": [
   "Say that one thing is bigger or more valuable than another: Talo-talo ya fi kaza girma",
   "Say what you prefer with na fi son … maimakon / fiye da …",
   "Pick out the most or best with mafi: tauraruwa mafi kusa"
  ],
  "words": [
   [
    "fiye da",
    "more than, than",
    "prep"
   ],
   [
    "mafi",
    "most, the most (before a quality)",
    "particle"
   ],
   [
    "gara",
    "it is better; would rather",
    "particle"
   ],
   [
    "maimakon",
    "instead of",
    "prep"
   ],
   [
    "daraja",
    "value, worth",
    "n"
   ],
   [
    "talo-talo",
    "turkey",
    "n"
   ],
   [
    "kaza",
    "chicken",
    "n"
   ],
   [
    "zinare",
    "gold",
    "n"
   ],
   [
    "azurfa",
    "silver",
    "n"
   ],
   [
    "hikima",
    "wisdom",
    "n"
   ],
   [
    "tauraruwa",
    "star",
    "n"
   ],
   [
    "wanne",
    "which one",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Comparing with fi, fiye da and mafi",
   "summary": "Hausa compares with the verb fi (surpass): Talo-talo ya fi kaza girma (a turkey is bigger than a chicken).",
   "body": [
    "Hausa has no comparative ending on adjectives. Instead the verb **fi** (surpass, be more than) comes after the subject pronoun, then the thing being compared with, then a noun naming the quality: **Talo-talo ya fi kaza girma** is literally \"turkey it-surpasses chicken in size\", that is, a turkey is bigger than a chicken.",
    "The quality is a noun such as **girma** (size) or **daraja** (value): **Zinare ya fi azurfa daraja** (gold is more precious than silver). The pronoun before fi agrees with the subject: masculine **ya fi**, feminine **ta fi**, as in **Hikima ta fi zinariya ko azurfa** (wisdom is better than gold or silver). With no quality noun, fi simply means better than.",
    "To say what you prefer, use **fi son** (like more): **Na fi son shan coke maimakon kofi** (I prefer to drink coke instead of coffee). Before a second activity, \"than\" is **fiye da**: **Na fi son yin ƙwallon ƙafa fiye da yin iyo** (I'd rather play football than go swimming). To ask, use **wanne**: **Wanne ki ka fi so, shayi ko kofi?**",
    "**Gara** opens a sentence meaning it is better that, I'd rather: **Gara in yi hakan yau fiye da gobe** (I'd rather do that today than tomorrow). Note the subjunctive **in** after gara.",
    "For the most or the best, put **mafi** before the quality, after the noun: **Rana ita ce tauraruwa mafi kusa da Duniya** (the Sun is the star nearest to Earth)."
   ],
   "ex": [
    [
     "Talo-talo ya fi kaza girma.",
     "A turkey is bigger than a chicken."
    ],
    [
     "Zinare ya fi azurfa daraja.",
     "Gold is more precious than silver."
    ],
    [
     "Hikima ta fi zinariya ko azurfa.",
     "Wisdom is better than gold or silver."
    ],
    [
     "Na fi son shan coke maimakon kofi.",
     "I prefer to drink coke instead of coffee."
    ],
    [
     "Gara in yi hakan yau fiye da gobe.",
     "I'd rather do that today than tomorrow."
    ],
    [
     "Rana ita ce tauraruwa mafi kusa da Duniya.",
     "The Sun is the star that's nearest to Earth."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: A turkey is bigger than a chicken.",
     [
      "Talo-talo ya fi kaza girma."
     ]
    ],
    [
     "Say in Hausa: Gold is more precious than silver.",
     [
      "Zinare ya fi azurfa daraja."
     ]
    ],
    [
     "Say in Hausa: I prefer to drink coke instead of coffee.",
     [
      "Na fi son shan coke maimakon kofi."
     ]
    ],
    [
     "Say in Hausa: I'd rather do that today than tomorrow (start with gara).",
     [
      "Gara in yi hakan yau fiye da gobe."
     ]
    ],
    [
     "Say in Hausa: The Sun is the star that's nearest to Earth.",
     [
      "Rana ita ce tauraruwa mafi kusa da Duniya."
     ]
    ],
    [
     "Ask a woman in Hausa: Which do you prefer, tea or coffee?",
     [
      "Wanne ki ka fi so, shayi ko kofi?"
     ]
    ]
   ],
   "mistake": [
    "Talo-talo fi kaza girma.",
    "Talo-talo ya fi kaza girma.",
    "Fi is a verb, so it needs the subject pronoun ya (or ta for a feminine subject) in front of it."
   ]
  },
  "dialogue": {
   "title": "Shayi ko kofi?",
   "lines": [
    [
     "A",
     "Wanne ki ka fi so, shayi ko kofi?",
     "Which do you prefer, tea or coffee?"
    ],
    [
     "B",
     "Na fi son shan coke maimakon kofi.",
     "I prefer to drink coke instead of coffee."
    ],
    [
     "A",
     "Ni kuma na fi son shayi.",
     "And I prefer tea."
    ],
    [
     "B",
     "Ka fi son karatu da yin wasan karta?",
     "Do you prefer reading to cards?"
    ],
    [
     "A",
     "Na fi son karatu.",
     "I prefer reading."
    ],
    [
     "B",
     "Ni kuma na fi son yin ƙwallon ƙafa fiye da yin iyo.",
     "And I'd rather play football than go swimming."
    ]
   ],
   "qs": [
    {
     "q": "What does B prefer to coffee?",
     "a": [
      "Coke",
      "Drinking coke"
     ]
    },
    {
     "q": "Which does A prefer, tea or coffee?",
     "a": [
      "Tea"
     ]
    },
    {
     "q": "What would B rather do than go swimming?",
     "a": [
      "Play football",
      "Football"
     ]
    }
   ]
  },
  "text": {
   "title": "Wanne ya fi?",
   "kind": "Article",
   "paras": [
    [
     "Talo-talo ya fi kaza girma. Leɓen ƙasa ya fi na sama girma.",
     "A turkey is bigger than a chicken. The lower lip is bigger than the upper lip."
    ],
    [
     "Zinare ya fi azurfa daraja. Amma hikima ta fi zinariya ko azurfa. Gado na katako ya fi akwatin gawa na gol.",
     "Gold is more precious than silver. But wisdom is better than gold or silver. A wooden bed is better than a golden coffin."
    ],
    [
     "Rana ita ce tauraruwa mafi kusa da Duniya. A lokutan rashin lafiya, samun isasshen bacci shine mafi kyawun magani.",
     "The Sun is the star that's nearest to Earth. At times of poor health, getting plenty of sleep is the best medicine."
    ]
   ],
   "qs": [
    {
     "q": "Which is bigger, a turkey or a chicken?",
     "a": [
      "A turkey",
      "The turkey"
     ]
    },
    {
     "q": "What is better than gold or silver?",
     "a": [
      "Wisdom"
     ]
    },
    {
     "q": "What is the best medicine at times of poor health?",
     "a": [
      "Sleep",
      "Plenty of sleep",
      "Getting plenty of sleep"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend comparing things you like: drinks, sports or pastimes. Say what you prefer, what you would rather do, and ask your friend which they prefer.",
   "sub": "A good answer uses na fi son … maimakon …, fiye da before a second activity, gara for what you would rather do, and a question with wanne.",
   "use": [
    "fiye da",
    "maimakon",
    "gara"
   ],
   "model": [
    "Na fi son shan coke maimakon kofi. Na fi son yin ƙwallon ƙafa fiye da yin iyo. Gara in yi hakan yau fiye da gobe. Wanne ki ka fi so, shayi ko kofi?",
    "The model states two preferences with fi son, uses fiye da and gara correctly, and ends with a question to the reader."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Da farko … sannan … daga ƙarshe: telling a story in order",
  "goal": "Narrate past events in sequence with da farko, sannan, bayan haka, daga baya and a ƙarshe.",
  "can": [
   "Order events with da farko, sannan, bayan haka and a ƙarshe",
   "Use muka / suka for the later events of a story: mun je … sannan muka je …",
   "Say later with daga baya"
  ],
  "words": [
   [
    "da farko",
    "at first",
    "adv"
   ],
   [
    "sannan",
    "then, and then",
    "conj"
   ],
   [
    "bayan haka",
    "after that, afterwards",
    "adv"
   ],
   [
    "daga baya",
    "later",
    "adv"
   ],
   [
    "a ƙarshe",
    "finally, in the end",
    "adv"
   ],
   [
    "daga ƙarshe",
    "finally, at last",
    "adv"
   ],
   [
    "kallon fim",
    "watching a film",
    "phrase"
   ],
   [
    "gidan cin abinci",
    "restaurant",
    "n"
   ],
   [
    "kwanta",
    "lie down, go to bed",
    "v"
   ],
   [
    "haƙa",
    "dig",
    "v"
   ],
   [
    "rami",
    "tunnel, hole",
    "n"
   ],
   [
    "fahimci",
    "realised, understood",
    "v"
   ],
   [
    "koyi",
    "learned",
    "v"
   ],
   [
    "ganguna",
    "drums",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Join events with sannan (then): Ranar Asabar, mun je kallon fim sannan muka je gidan cin abinci (on Saturday we went to the movies and then to a restaurant).",
   "body": [
    "**Da farko** means at first and sets the scene: **Mutane suna adawa da Uwar Teresa da farko, amma ba ta taɓa gajiyawa ba** (people were against Mother Teresa at first, but she never gave up).",
    "**Sannan** (then) links the next event. Look at the pronouns: the first event uses the ordinary completive **mun**, and the event after sannan uses **muka**: **Ranar Asabar, mun je kallon fim sannan muka je gidan cin abinci**. The same happens with they: **Sun haƙa tsaunin dutsen sannan kuma suka gina rami** (they dug through the mountain and built a tunnel).",
    "**Bayan haka** (after that) and **daga baya** (later) move the story forward in time: **Bayan haka na fahimci cewa Charles ba shine mafi mahimmanci a lokacin ba** (afterwards I realised that Charles was not the most important at that time); **Da yawa daga baya, ya koyi kaɗa ganguna** (much later, he learned to play the drums).",
    "**A ƙarshe** and **daga ƙarshe** (finally) close the story, again often with muka / suka: **Mun jira shi har zuwa ƙarfe biyu sannan a ƙarshe muka kwanta** (we waited up for him until two o'clock and then finally went to bed); **Daga ƙarshe alƙalan kotun suka dawo tare da yanke hukunci** (the jury finally came back with a verdict)."
   ],
   "ex": [
    [
     "Ranar Asabar, mun je kallon fim sannan muka je gidan cin abinci.",
     "On Saturday, we went to the movies and then to a restaurant."
    ],
    [
     "Mun jira shi har zuwa ƙarfe biyu sannan a ƙarshe muka kwanta.",
     "We waited up for him until two o'clock and then finally went to bed."
    ],
    [
     "Sun haƙa tsaunin dutsen sannan kuma suka gina rami.",
     "They dug through the mountain and built a tunnel."
    ],
    [
     "Mutane suna adawa da Uwar Teresa da farko, amma ba ta taɓa gajiyawa ba.",
     "People were against Mother Teresa at first, but she never gave up."
    ],
    [
     "Bayan haka na fahimci cewa Charles ba shine mafi mahimmanci a lokacin ba.",
     "Afterwards I realised that Charles was not the most important at that time."
    ],
    [
     "Daga ƙarshe alƙalan kotun suka dawo tare da yanke hukunci.",
     "The jury finally came back with a verdict."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: On Saturday, we went to the movies and then to a restaurant.",
     [
      "Ranar Asabar, mun je kallon fim sannan muka je gidan cin abinci."
     ]
    ],
    [
     "Say in Hausa: We waited up for him until two o'clock and then finally went to bed.",
     [
      "Mun jira shi har zuwa ƙarfe biyu sannan a ƙarshe muka kwanta."
     ]
    ],
    [
     "Say in Hausa: They dug through the mountain and built a tunnel.",
     [
      "Sun haƙa tsaunin dutsen sannan kuma suka gina rami."
     ]
    ],
    [
     "Say in Hausa: The jury finally came back with a verdict.",
     [
      "Daga ƙarshe alƙalan kotun suka dawo tare da yanke hukunci."
     ]
    ],
    [
     "Say in Hausa: I'll come back later.",
     [
      "Zan dawo daga baya."
     ]
    ]
   ],
   "mistake": [
    "Mun je kallon fim sannan mun je gidan cin abinci.",
    "Ranar Asabar, mun je kallon fim sannan muka je gidan cin abinci.",
    "In the course's examples the event that follows sannan takes muka, not mun."
   ]
  },
  "dialogue": {
   "title": "Ranar Asabar",
   "lines": [
    [
     "A",
     "Me kuka yi ranar Asabar?",
     "What did you do on Saturday?"
    ],
    [
     "B",
     "Ranar Asabar, mun je kallon fim sannan muka je gidan cin abinci.",
     "On Saturday, we went to the movies and then to a restaurant."
    ],
    [
     "A",
     "Sannan me kuka yi?",
     "Then what did you do?"
    ],
    [
     "B",
     "Mun jira shi har zuwa ƙarfe biyu sannan a ƙarshe muka kwanta.",
     "We waited up for him until two o'clock and then finally went to bed."
    ],
    [
     "A",
     "Ya zo daga baya?",
     "Did he come later?"
    ],
    [
     "B",
     "Eh, ya zo da safe.",
     "Yes, he came in the morning."
    ]
   ],
   "qs": [
    {
     "q": "Where did they go after the movies?",
     "a": [
      "To a restaurant",
      "A restaurant"
     ]
    },
    {
     "q": "Until what time did they wait?",
     "a": [
      "Two o'clock",
      "Until two"
     ]
    },
    {
     "q": "When did he come?",
     "a": [
      "In the morning"
     ]
    }
   ]
  },
  "text": {
   "title": "Da farko, sannan, daga baya",
   "kind": "Story",
   "paras": [
    [
     "Ranar Asabar, mun je kallon fim sannan muka je gidan cin abinci. Mun jira shi har zuwa ƙarfe biyu sannan a ƙarshe muka kwanta.",
     "On Saturday, we went to the movies and then to a restaurant. We waited up for him until two o'clock and then finally went to bed."
    ],
    [
     "Roger Miller ya koyi kaɗa garaya da goge. Da yawa daga baya, ya koyi kaɗa ganguna.",
     "Roger Miller learned to play the guitar and the violin. Much later, he learned to play the drums."
    ],
    [
     "Mutane suna adawa da Uwar Teresa da farko, amma ba ta taɓa gajiyawa ba. Sun haƙa tsaunin dutsen sannan kuma suka gina rami.",
     "People were against Mother Teresa at first, but she never gave up. They dug through the mountain and built a tunnel."
    ]
   ],
   "qs": [
    {
     "q": "What did Roger Miller learn much later?",
     "a": [
      "The drums",
      "To play the drums"
     ]
    },
    {
     "q": "How did people treat Mother Teresa at first?",
     "a": [
      "They were against her",
      "Against her"
     ]
    },
    {
     "q": "What did they build after digging through the mountain?",
     "a": [
      "A tunnel"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ka taɓa …? Ever, already and not yet",
  "goal": "Talk about experiences and results with taɓa (ever, never), riga (already) and tukuna (yet).",
  "can": [
   "Ask Ka taɓa …? and answer Ban taɓa … ba",
   "Say already with Na riga na …",
   "Say not yet with … ba tukuna"
  ],
  "words": [
   [
    "taɓa",
    "ever (before a verb)",
    "particle"
   ],
   [
    "tukuna",
    "yet, not yet",
    "adv"
   ],
   [
    "jirgin ruwa",
    "ship, boat",
    "n"
   ],
   [
    "wasiƙar",
    "the letter",
    "n"
   ],
   [
    "tattauna",
    "discuss",
    "v"
   ],
   [
    "mazauni",
    "seat, place to sit",
    "n"
   ],
   [
    "hoton",
    "the photo",
    "n"
   ],
   [
    "gama",
    "finish",
    "v"
   ],
   [
    "tikiti",
    "ticket",
    "n"
   ],
   [
    "shirye",
    "ready (a shirye)",
    "adj"
   ],
   [
    "sanarwa",
    "announce",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ever, never, already and not yet",
   "summary": "Taɓa before a verb means ever: Kin taɓa shiga babban jirgin ruwa? (have you ever been on a cruise ship?).",
   "body": [
    "**Taɓa** comes between the subject pronoun and the verb and means ever: **Kin taɓa shiga babban jirgin ruwa?** (have you ever been on a cruise ship?); **Shin ka taɓa ganin mutumin da ke wannan hoton?** (have you ever seen the man in this photo?).",
    "With the negative frame **ba … ba** it means never: **Ba mu taɓa zuwa Boston ba** (we've never been to Boston). For I, the short form **ban** is used: **Ban taɓa yin wannan ba** (I have never done this).",
    "**Riga** means already. The subject pronoun is said twice, once before riga and once before the verb: **Na riga na rubuta wasiƙar** (I've written the letter already); **Mun riga mun tattauna shi** (we've already discussed it); **Ya riga ya amsa da eh** (he has already said yes).",
    "**Tukuna** (yet) goes at the end, after the closing ba of a negative: **Ban gama gina gidana ba tukuna** (I haven't finished building my house yet). In a question it asks whether something has happened yet: **Kuna da shi tukuna?** (do you have it yet?)."
   ],
   "ex": [
    [
     "Kin taɓa shiga babban jirgin ruwa?",
     "Have you ever been on a cruise ship?"
    ],
    [
     "Ba mu taɓa zuwa Boston ba.",
     "We've never been to Boston."
    ],
    [
     "Na riga na rubuta wasiƙar.",
     "I've written the letter already."
    ],
    [
     "Mun riga mun tattauna shi.",
     "We've already discussed it."
    ],
    [
     "Ban gama gina gidana ba tukuna.",
     "I haven't finished building my house yet."
    ],
    [
     "Shin ka taɓa ganin mutumin da ke wannan hoton?",
     "Have you ever seen the man in this photo?"
    ]
   ],
   "drills": [
    [
     "Ask a man in Hausa: Have you ever seen the man in this photo?",
     [
      "Shin ka taɓa ganin mutumin da ke wannan hoton?"
     ]
    ],
    [
     "Say in Hausa: We've never been to Boston.",
     [
      "Ba mu taɓa zuwa Boston ba."
     ]
    ],
    [
     "Say in Hausa: I've written the letter already.",
     [
      "Na riga na rubuta wasiƙar."
     ]
    ],
    [
     "Say in Hausa: We've already discussed it.",
     [
      "Mun riga mun tattauna shi."
     ]
    ],
    [
     "Say in Hausa: I haven't finished building my house yet.",
     [
      "Ban gama gina gidana ba tukuna."
     ]
    ],
    [
     "Say in Hausa: I have never done this.",
     [
      "Ban taɓa yin wannan ba."
     ]
    ]
   ],
   "mistake": [
    "Na riga rubuta wasiƙar.",
    "Na riga na rubuta wasiƙar.",
    "After riga the subject pronoun is repeated before the verb."
   ]
  },
  "dialogue": {
   "title": "Tafiya a jirgin ruwa",
   "lines": [
    [
     "A",
     "Kin taɓa shiga babban jirgin ruwa?",
     "Have you ever been on a cruise ship?"
    ],
    [
     "B",
     "A'a, ban taɓa yin wannan ba.",
     "No, I have never done this."
    ],
    [
     "A",
     "Shin kun riga kun kama mana mazauni a jirgin?",
     "Have you already booked our seats on the ship?"
    ],
    [
     "B",
     "Mun riga mun tattauna shi, amma babu wani abin da za mu iya sanarwa tukuna.",
     "We've already discussed it, but there's nothing we can announce yet."
    ],
    [
     "A",
     "Kuna da tikiti tukuna?",
     "Do you have tickets yet?"
    ],
    [
     "B",
     "A'a. Yana iya ba a shirye tukuna.",
     "No. It may not be ready yet."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been on a cruise ship?",
     "a": [
      "No",
      "Never"
     ]
    },
    {
     "q": "What have they already done about the seats?",
     "a": [
      "Discussed it",
      "They have discussed it"
     ]
    },
    {
     "q": "Do they have tickets yet?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yakan faru: habits and how often",
  "goal": "Describe habits and frequency with the habitual kan and with kullum, ko yaushe, wasu lokuta, yawanci and galibi.",
  "can": [
   "Say what usually happens with nakan, yakan, sukan",
   "Say always and every day with ko yaushe and kullum",
   "Say sometimes and usually with wasu lokuta, yawanci and galibi"
  ],
  "words": [
   [
    "yakan",
    "he often, he tends to",
    "particle"
   ],
   [
    "sukan",
    "they tend to",
    "particle"
   ],
   [
    "nakan",
    "I often, I usually",
    "particle"
   ],
   [
    "kullum",
    "every day, always",
    "adv"
   ],
   [
    "ko yaushe",
    "always",
    "adv"
   ],
   [
    "wasu lokuta",
    "sometimes",
    "adv"
   ],
   [
    "yawanci",
    "usually",
    "adv"
   ],
   [
    "galibi",
    "mostly, usually",
    "adv"
   ],
   [
    "matasa",
    "young people",
    "n"
   ],
   [
    "manoma",
    "farmers",
    "n"
   ],
   [
    "tuƙuru",
    "hard (work hard)",
    "adv"
   ],
   [
    "daddadaren",
    "on the night of",
    "adv"
   ],
   [
    "littattafan ban dariya",
    "comic books",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits with kan, kullum and wasu lokuta",
   "summary": "Kan after the pronoun marks a habit: Irin wannan abu yakan faru sau da yawa (this type of thing happens quite often).",
   "body": [
    "Hausa marks a habit with **kan** after the subject pronoun, often written together with it: **yakan** (he tends to), **sukan** (they tend to), **nakan** or **na kan** (I often). **Irin wannan abu yakan faru sau da yawa** (this type of thing happens quite often); **Matasa sukan ɗauki abubuwa da nisa sosai** (young people tend to take things too far).",
    "**Kullum** means every day or always, and is often used with the continuous: **Yana zuwa nan kusan kullum** (he comes here almost every day); **Kullum kuna dariya** (you're always laughing).",
    "**Ko yaushe** (also written **koyaushe**) means always: **Ko yaushe tana aiki tuƙuru** (she always works hard); **Manoma ko yaushe na kokawa kan yanayin** (farmers always complain about the weather).",
    "For sometimes use **wasu lokuta** or **wasu lokutan**: **Wasu lokutan maza ma na kuka** (men sometimes cry, too). **Yawanci** and **galibi** mean usually and combine well with kan: **Galibi yakan ci abinci a waje daddadaren Asabar** (he often eats out on Saturday nights)."
   ],
   "ex": [
    [
     "Irin wannan abu yakan faru sau da yawa.",
     "This type of thing happens quite often."
    ],
    [
     "Matasa sukan ɗauki abubuwa da nisa sosai.",
     "Young people tend to take things too far."
    ],
    [
     "Ko yaushe tana aiki tuƙuru.",
     "She always works hard."
    ],
    [
     "Yana zuwa nan kusan kullum.",
     "He comes here almost every day."
    ],
    [
     "Galibi yakan ci abinci a waje daddadaren Asabar.",
     "He often eats out on Saturday nights."
    ],
    [
     "Wasu lokutan maza ma na kuka.",
     "Men sometimes cry, too."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Young people tend to take things too far.",
     [
      "Matasa sukan ɗauki abubuwa da nisa sosai."
     ]
    ],
    [
     "Say in Hausa: She always works hard.",
     [
      "Ko yaushe tana aiki tuƙuru."
     ]
    ],
    [
     "Say in Hausa: He comes here almost every day.",
     [
      "Yana zuwa nan kusan kullum."
     ]
    ],
    [
     "Say in Hausa: He often eats out on Saturday nights.",
     [
      "Galibi yakan ci abinci a waje daddadaren Asabar."
     ]
    ],
    [
     "Say in Hausa: Men sometimes cry, too.",
     [
      "Wasu lokutan maza ma na kuka."
     ]
    ],
    [
     "Say in Hausa: Farmers always complain about the weather.",
     [
      "Manoma ko yaushe na kokawa kan yanayin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Daddadaren Asabar",
   "lines": [
    [
     "A",
     "Yawanci, me kake yi daddadaren Asabar?",
     "Usually, what do you do on Saturday nights?"
    ],
    [
     "B",
     "Galibi nakan ci abinci a waje.",
     "I usually eat out."
    ],
    [
     "A",
     "Kullum?",
     "Every time?"
    ],
    [
     "B",
     "A'a. Wasu lokuta ina hawan bas don zuwa ziyartan budurwa na.",
     "No. Sometimes I take a bus to visit my girlfriend."
    ],
    [
     "A",
     "Ni kuma, nakan karanta littattafan ban dariya.",
     "As for me, I usually read comic books."
    ],
    [
     "B",
     "Ko yaushe kana karatu!",
     "You're always reading!"
    ]
   ],
   "qs": [
    {
     "q": "What does B usually do on Saturday nights?",
     "a": [
      "Eats out",
      "He eats out"
     ]
    },
    {
     "q": "What does B sometimes do instead?",
     "a": [
      "Takes a bus to visit his girlfriend",
      "Visits his girlfriend"
     ]
    },
    {
     "q": "What does A usually read?",
     "a": [
      "Comic books"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ina shirin …: plans, intentions and decisions",
  "goal": "Talk about plans, intentions and decisions with ina shirin, shirya, yanke shawarar and niyyar.",
  "can": [
   "Say what you are planning with ina shirin + verbal noun",
   "Report a decision with na yanke shawarar …",
   "State an intention with ina da niyyar … and deny one with ban yi niyyar … ba"
  ],
  "words": [
   [
    "shirin",
    "plan; planning to",
    "n"
   ],
   [
    "yanke shawarar",
    "decide to",
    "v"
   ],
   [
    "niyyar",
    "intention to, intention of",
    "n"
   ],
   [
    "nazarin",
    "studying, study of",
    "n"
   ],
   [
    "ziyartar",
    "visiting",
    "v"
   ],
   [
    "lema",
    "umbrella",
    "n"
   ],
   [
    "Oktoba",
    "October",
    "n"
   ],
   [
    "gwadawa",
    "trying, to try",
    "v"
   ],
   [
    "masauki",
    "lodging, resort",
    "n"
   ],
   [
    "tsibirin",
    "the island",
    "n"
   ],
   [
    "da kansu",
    "by themselves",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Plans, intentions and decisions",
   "summary": "Ina shirin + verbal noun says what you are planning: Yau da yamma, ina shirin yin nazarin Turanci (this afternoon I am planning to study English).",
   "body": [
    "**Shirin** (plan) after a continuous pronoun says what someone is planning, followed by a verbal noun: **Yau da yamma, ina shirin yin nazarin Turanci** (this afternoon, I am planning to study English); **Suna shirin ziyartar birni a yammacin yau** (they're planning to visit the city late this afternoon).",
    "The verb **shirya** (arrange, plan) with a completive pronoun says a plan has been made: **Sun shirya tafiya da kansu** (they plan to go by themselves); **Dan ya shirya gina masauki a wannan tsibirin** (Dan planned to build a resort on that island).",
    "A decision is **yanke shawara**, and with the linker **-r** it takes a verbal noun: **Na yanke shawarar siyan sabuwar lema** (I decided to buy a new umbrella). It combines with riga: **Mun riga mun yanke shawarar zuwa Boston a watan Oktoba** (we've already decided that we'll go to Boston in October).",
    "An intention is **niyya**, used as **niyyar** + verbal noun: **Ina da niyyar gwadawa** (I intend to try). In the negative: **Ban yi niyyar yin haka ba** (I hadn't intended to do that)."
   ],
   "ex": [
    [
     "Yau da yamma, Ina shirin yin nazarin Turanci.",
     "This afternoon, I am planning to study English."
    ],
    [
     "Suna shirin ziyartar birni a yammacin yau.",
     "They're planning to visit the city late this afternoon."
    ],
    [
     "Sun shirya tafiya da kansu.",
     "They plan to go by themselves."
    ],
    [
     "Na yanke shawarar siyan sabuwar lema.",
     "I decided to buy a new umbrella."
    ],
    [
     "Mun riga mun yanke shawarar zuwa Boston a watan Oktoba.",
     "We've already decided that we'll go to Boston in October."
    ],
    [
     "Ina da niyyar gwadawa.",
     "I intend to try."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: I decided to buy a new umbrella.",
     [
      "Na yanke shawarar siyan sabuwar lema."
     ]
    ],
    [
     "Say in Hausa: I intend to try.",
     [
      "Ina da niyyar gwadawa."
     ]
    ],
    [
     "Say in Hausa: They're planning to visit the city late this afternoon.",
     [
      "Suna shirin ziyartar birni a yammacin yau."
     ]
    ],
    [
     "Say in Hausa: They plan to go by themselves (use shirya).",
     [
      "Sun shirya tafiya da kansu."
     ]
    ],
    [
     "Say in Hausa: I hadn't intended to do that.",
     [
      "Ban yi niyyar yin haka ba."
     ]
    ],
    [
     "Say in Hausa: Dan planned to build a resort on that island.",
     [
      "Dan ya shirya gina masauki a wannan tsibirin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zuwa Boston",
   "lines": [
    [
     "A",
     "Me kuke shirin yi a watan Oktoba?",
     "What are you planning to do in October?"
    ],
    [
     "B",
     "Mun riga mun yanke shawarar zuwa Boston a watan Oktoba.",
     "We've already decided that we'll go to Boston in October."
    ],
    [
     "A",
     "Ban san cewa kuna shirin zuwa Boston ba.",
     "I had no idea you were planning on going to Boston."
    ],
    [
     "B",
     "Eh. Na yanke shawarar siyan sabuwar lema!",
     "Yes. I decided to buy a new umbrella!"
    ],
    [
     "A",
     "Ni kuma, yau da yamma, ina shirin yin nazarin Turanci.",
     "As for me, this afternoon I am planning to study English."
    ],
    [
     "B",
     "Ya kamata in shirya.",
     "I should get ready."
    ]
   ],
   "qs": [
    {
     "q": "When are they going to Boston?",
     "a": [
      "In October",
      "October"
     ]
    },
    {
     "q": "What did B decide to buy?",
     "a": [
      "A new umbrella",
      "An umbrella"
     ]
    },
    {
     "q": "What is A planning to do this afternoon?",
     "a": [
      "Study English",
      "To study English"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 80–100 words to a friend about your plans: what you have already decided, what you are planning to do soon, and what you intend to try.",
   "sub": "A good answer reports a decision with yanke shawarar, a plan with ina shirin + verbal noun, and an intention with ina da niyyar.",
   "use": [
    "yanke shawarar",
    "shirin",
    "niyyar"
   ],
   "model": [
    "Assalamu alaikum, Musa. Ina fatan kana lafiya. Mun riga mun yanke shawarar zuwa Boston a watan Oktoba, ni da ƙanwata. Na kuma yanke shawarar siyan sabuwar lema, domin tsohuwar ta lalace. Yau da yamma, ina shirin yin nazarin Turanci. Gobe kuma ina shirin zuwa kasuwa, saboda muna buƙatar babbar jaka. Ban taɓa hawan jirgin sama ba, don haka ina ɗan jin tsoro. Duk da haka, ina da niyyar gwadawa. Ina kuma da niyyar rubuta maka wasiƙa kowane mako. Kai fa, me kake shirin yi a watan Oktoba? Ka gaida iyayenka. Sai an jima.",
    "The model separates a decision already made, a plan for today and an intention, each with its own construction."
   ]
  }
 },
 {
  "level": "B2",
  "title": "An gina shi: impersonal an, ana and aka",
  "goal": "Express passive meaning with the impersonal subject: an for completed events, ana for general or ongoing ones, aka in relative and focus clauses.",
  "can": [
   "Say something was done with an + verb: An gina fadar akan tsauni",
   "Say something is done in general with ana: Ana magana da faransanci a Switzerland",
   "Use aka after da and ne: gidan da aka gina a 2013"
  ],
  "words": [
   [
    "ana",
    "one does, it is done (impersonal continuous)",
    "particle"
   ],
   [
    "aka",
    "it was done (impersonal, in relative and focus clauses)",
    "particle"
   ],
   [
    "ake",
    "it is done (impersonal, in questions and relative clauses)",
    "particle"
   ],
   [
    "tilasta",
    "force, compel",
    "v"
   ],
   [
    "gyara",
    "repair, correct",
    "v"
   ],
   [
    "kuskuren",
    "the error, the bug",
    "n"
   ],
   [
    "fadar",
    "the palace",
    "n"
   ],
   [
    "tsauni",
    "hill, mountain",
    "n"
   ],
   [
    "mujallar kimiyya",
    "science journal",
    "n"
   ],
   [
    "gwaje-gwaje",
    "experiments, tests",
    "n"
   ],
   [
    "gudanar",
    "carry out, conduct",
    "v"
   ],
   [
    "faransanci",
    "French (language)",
    "n"
   ],
   [
    "katangar",
    "the wall",
    "n"
   ]
  ],
  "grammar": {
   "title": "Impersonal passive with an, ana and aka",
   "summary": "The impersonal subject an turns a sentence into a passive one: An gina fadar akan tsauni (the royal palace was built on a hill).",
   "body": [
    "Instead of a passive verb form, these sentences use an impersonal subject that means roughly \"one\" or \"they\", and leave the doer unnamed. For a completed event it is **an**: **An gina fadar akan tsauni** (the royal palace was built on a hill); **An buga binciken a cikin mujallar kimiyya** (the study was published in the journal Science).",
    "The person affected stays an object after the verb: **An tilasta min barin wajen** (I was forced to leave), literally \"one forced me to leave the place\". Compare **An tilasta mata barin aiki** (she was forced to resign).",
    "For what is done in general or regularly, use **ana** with a verbal noun or verb phrase: **Ana magana da faransanci a Switzerland** (French is spoken in Switzerland); **Ana gudanar da gwaje-gwaje a ɗakin gwaje-gwaje** (experiments are carried out in a laboratory). **Ana iya** means can be: **Ana iya ganin wannan hoton a matsayin agwagwa ko zomo** (this image can be seen as a duck or as a rabbit).",
    "After the relative **da** and in focus sentences with **ne**, completed an becomes **aka**: **Ina zaune a cikin gidan da aka gina a 2013** (I live in a house that was built in 2013); **A shekarar 1989 ne aka cire katangar Berlin** (it was in 1989 that the Berlin Wall was taken down). In a question the continuous form is **ake**: **Ina ake gudanar da gwaje-gwaje?**"
   ],
   "ex": [
    [
     "An gina fadar akan tsauni.",
     "The royal palace was built on a hill."
    ],
    [
     "An tilasta min barin wajen.",
     "I was forced to leave."
    ],
    [
     "Ana magana da faransanci a Switzerland.",
     "French is spoken in Switzerland."
    ],
    [
     "Ana gudanar da gwaje-gwaje a ɗakin gwaje-gwaje.",
     "Experiments are carried out in a laboratory."
    ],
    [
     "Ina zaune a cikin gidan da aka gina a 2013.",
     "I live in a house that was built in 2013."
    ],
    [
     "A shekarar 1989 ne aka cire katangar Berlin.",
     "It was in 1989 that the Berlin Wall was taken down."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: The royal palace was built on a hill.",
     [
      "An gina fadar akan tsauni."
     ]
    ],
    [
     "Say in Hausa: I was forced to leave.",
     [
      "An tilasta min barin wajen."
     ]
    ],
    [
     "Say in Hausa: French is spoken in Switzerland.",
     [
      "Ana magana da faransanci a Switzerland."
     ]
    ],
    [
     "Say in Hausa: I live in a house that was built in 2013.",
     [
      "Ina zaune a cikin gidan da aka gina a 2013."
     ]
    ],
    [
     "Say in Hausa: It was in 1989 that the Berlin Wall was taken down.",
     [
      "A shekarar 1989 ne aka cire katangar Berlin."
     ]
    ],
    [
     "Say in Hausa: The study was published in the journal Science.",
     [
      "An buga binciken a cikin mujallar kimiyya."
     ]
    ]
   ],
   "mistake": [
    "Gidan da an gina a 2013.",
    "Ina zaune a cikin gidan da aka gina a 2013.",
    "After the relative da the completed impersonal is aka, not an."
   ]
  },
  "dialogue": {
   "title": "An gyara kuskuren?",
   "lines": [
    [
     "A",
     "An gyara kuskuren?",
     "Has the bug been corrected?"
    ],
    [
     "B",
     "Eh, an gyara kuskuren, kuma an gina tsarin kariya cikin na'urar.",
     "Yes, the bug has been corrected, and a protection system has been built into the circuit."
    ],
    [
     "A",
     "Ina ake gudanar da gwaje-gwaje?",
     "Where are the experiments carried out?"
    ],
    [
     "B",
     "Ana gudanar da gwaje-gwaje a ɗakin gwaje-gwaje.",
     "Experiments are carried out in a laboratory."
    ],
    [
     "A",
     "Yaushe aka buga binciken?",
     "When was the study published?"
    ],
    [
     "B",
     "An buga binciken a cikin mujallar kimiyya a bara.",
     "The study was published in the journal Science last year."
    ]
   ],
   "qs": [
    {
     "q": "Has the bug been corrected?",
     "a": [
      "Yes"
     ]
    },
    {
     "q": "Where are the experiments carried out?",
     "a": [
      "In a laboratory",
      "A laboratory"
     ]
    },
    {
     "q": "Where was the study published?",
     "a": [
      "In the journal Science",
      "In a science journal"
     ]
    }
   ]
  },
  "text": {
   "title": "An gina, ana magana",
   "kind": "Article",
   "paras": [
    [
     "An gina fadar akan tsauni. A watan Afrilu 1905 aka gina makaranta a filin gidan kallo.",
     "The royal palace was built on a hill. It was April 1905 when a school was built on the site of the theatre."
    ],
    [
     "Ana magana da faransanci a Switzerland. Ana magana da harshe Spanish a Amurka ta kudu da ta tsakiya.",
     "French is spoken in Switzerland. Spanish is spoken in Central and South America."
    ],
    [
     "Ana kawo wasiƙun al'amuran cikin gida sau huɗu a rana. Ana gabatar da wasiƙu anan misalin azahar.",
     "Domestic mail was delivered four times a day. Letters are delivered here about noon."
    ]
   ],
   "qs": [
    {
     "q": "Where was the royal palace built?",
     "a": [
      "On a hill"
     ]
    },
    {
     "q": "What was built in April 1905?",
     "a": [
      "A school"
     ]
    },
    {
     "q": "How many times a day was domestic mail delivered?",
     "a": [
      "Four",
      "Four times"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Da na sani: unreal conditions and wishes",
  "goal": "Talk about what would have happened and what you wish with da … da …, idan da, da ma and ina ma.",
  "can": [
   "Build unreal conditions with da in both halves: Da ya ƙoƙarta kaɗan, da ya yi nasara",
   "Say what you would do in someone's place: Da nine kai, ba zan …",
   "Express wishes and regrets with da ma, dama, ina ma and ina fata"
  ],
  "words": [
   [
    "da ma",
    "if only, I wish",
    "phrase"
   ],
   [
    "ina ma",
    "I wish, if only",
    "phrase"
   ],
   [
    "ƙoƙarta",
    "try hard, make an effort",
    "v"
   ],
   [
    "kaɗan",
    "a little",
    "adv"
   ],
   [
    "haɗarin",
    "the risk",
    "n"
   ],
   [
    "mai kuɗi",
    "rich (person)",
    "adj"
   ],
   [
    "amsar",
    "the answer",
    "n"
   ],
   [
    "fata",
    "hope, wish",
    "n"
   ],
   [
    "dace",
    "be right, be fitting",
    "v"
   ],
   [
    "yadda zan yi",
    "how to do it",
    "phrase"
   ],
   [
    "idan da",
    "if (unreal)",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes with da and ina ma",
   "summary": "An unreal condition puts da in front of both clauses: Da ya ƙoƙarta kaɗan, da ya yi nasara (with a little more effort, he would have succeeded).",
   "body": [
    "For something that did not happen, Hausa marks both the condition and the result with **da**: **Da ya ƙoƙarta kaɗan, da ya yi nasara** (with a little more effort, he would have succeeded). The completive pronoun (ya, na) appears in both halves. With a future pronoun in the condition: **Da za ki zo yau, da zan ba ki franc dubu ɗaya** (if you had come today, I would have given you a thousand francs).",
    "The condition can also open with **idan da**: **Idan da zan sami lokacin, da na yi hakan** (if I'd had the time, I would have done that). The result clause can stand alone: **Da zan siye shi** (I would have bought it).",
    "For an unreal present, **da** + noun + **ne** sets up the condition: **Da ni mai kuɗi ne, da na yi hakan** (if I were rich, I would do so). To advise from someone else's place: **Da nine kai, ba zan ɗauki wannan haɗarin ba** (I wouldn't take that risk if I were you).",
    "Wishes and regrets use **da ma**, **dama** or **ina ma**: **Da ma ban fita da wuri ba** (I wish I hadn't left early); **Dama ina da amsar** (I wish I had the answer); **Ina ma ban aure shi ba** (I wish I hadn't married him). **Ina fata in** + subjunctive also expresses a wish: **Ina fata in yi abin da ya dace** (I wish I'd done the right thing)."
   ],
   "ex": [
    [
     "Da ya ƙoƙarta kaɗan, da ya yi nasara.",
     "With a little more effort, he would have succeeded."
    ],
    [
     "Idan da zan sami lokacin, da na yi hakan.",
     "If I'd had the time, I would have done that."
    ],
    [
     "Da ni mai kuɗi ne, da na yi hakan.",
     "If I were rich, I would do so."
    ],
    [
     "Da nine Kai, ba zan ɗauki wannan haɗarin ba.",
     "I wouldn't take that risk if I were you."
    ],
    [
     "Da ma ban fita da wuri ba.",
     "I wish I hadn't left early."
    ],
    [
     "Dama ina da amsar.",
     "I wish I had the answer."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: With a little more effort, he would have succeeded.",
     [
      "Da ya ƙoƙarta kaɗan, da ya yi nasara."
     ]
    ],
    [
     "Say in Hausa: If I'd had the time, I would have done that (start with idan da).",
     [
      "Idan da zan sami lokacin, da na yi hakan."
     ]
    ],
    [
     "Say in Hausa: I wouldn't take that risk if I were you.",
     [
      "Da nine Kai, ba zan ɗauki wannan haɗarin ba."
     ]
    ],
    [
     "Say in Hausa: I wish I hadn't left early (start with da ma).",
     [
      "Da ma ban fita da wuri ba."
     ]
    ],
    [
     "Say in Hausa: I would have bought it.",
     [
      "Da zan siye shi."
     ]
    ],
    [
     "Say in Hausa: I wish I hadn't married him (start with ina ma).",
     [
      "Ina ma ban aure shi ba."
     ]
    ]
   ],
   "mistake": [
    "Da ya ƙoƙarta kaɗan, ya yi nasara.",
    "Da ya ƙoƙarta kaɗan, da ya yi nasara.",
    "In an unreal condition the result clause is also introduced by da."
   ]
  },
  "dialogue": {
   "title": "Da ya ƙoƙarta kaɗan",
   "lines": [
    [
     "A",
     "Musa ya yi nasara?",
     "Did Musa succeed?"
    ],
    [
     "B",
     "A'a. Da ya ƙoƙarta kaɗan, da ya yi nasara.",
     "No. With a little more effort, he would have succeeded."
    ],
    [
     "A",
     "Ya kamata ka taimaka masa.",
     "You should help him."
    ],
    [
     "B",
     "Da na yi hakan da na san yadda zan yi.",
     "I would have done that if I'd known how."
    ],
    [
     "A",
     "Ina ma ina da abin da zan faɗa.",
     "I wish there was something I could say."
    ],
    [
     "B",
     "Ni ma. Ina fata in yi abin da ya dace.",
     "Me too. I wish I'd done the right thing."
    ]
   ],
   "qs": [
    {
     "q": "Did Musa succeed?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What did Musa lack?",
     "a": [
      "A little more effort",
      "Effort"
     ]
    },
    {
     "q": "Why didn't B help?",
     "a": [
      "He didn't know how",
      "He did not know how"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 100–130 words about a missed chance: say what would have happened under other conditions, and what you wish you had or hadn't done.",
   "sub": "A good answer uses da … da … for an unreal condition, idan da for a condition with a future pronoun, and da ma or ina ma for a wish or regret.",
   "use": [
    "da ma",
    "ina ma",
    "ƙoƙarta"
   ],
   "model": [
    "A makon da ya gabata, na rasa wata babbar dama. An gayyace ni hira don neman aiki a wani kamfani, amma na isa a makare. Da na tashi da wuri, da mota ba ta tafi ta bar ni ba. Da na kira ofishin, da sun jira ni. Abokina Sani ma bai samu aikin ba, domin bai shirya sosai ba. Da ya ƙoƙarta kaɗan, da ya yi nasara. Kamfanin yana neman wani ma'aikaci a wani gari mai nisa. Idan da zan sami lokacin, da na je can, amma ina kula da mahaifiyata. Da ma ban zauna ina kallon talabijin har tsakar dare ba. Jiya mahaifina ya tambaye ni dalili, sai na yi shiru. Ina ma ina da abin da zan faɗa masa! Daga yanzu, zan riƙa tashi da wuri.",
    "The model combines unreal conditions marked with da in both halves, one with idan da and a future pronoun, a regret with da ma and a wish with ina ma."
   ]
  }
 }
]);
