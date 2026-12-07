import { advBlock } from './_adv.js';

// Croatian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HR_2 = advBlock('hr', 36, [
 {
  "level": "A1",
  "title": "Ne, nemam, nikad: saying no",
  "goal": "Say no, say you do not have or do not know something, and say never or nothing in Croatian.",
  "can": [
   "Put ne before the verb: Ne znam",
   "Use the fused forms nemam and nisam",
   "Add nikad or ništa to say never or nothing"
  ],
  "words": [
   [
    "ništa",
    "nothing",
    "pron"
   ],
   [
    "nitko",
    "nobody",
    "pron"
   ],
   [
    "novca",
    "of money, any money",
    "n"
   ],
   [
    "meso",
    "meat",
    "n"
   ],
   [
    "riječ",
    "word",
    "n"
   ],
   [
    "razumijem",
    "I understand",
    "v"
   ],
   [
    "mogu",
    "I can",
    "v"
   ],
   [
    "želim",
    "I want",
    "v"
   ],
   [
    "znam",
    "I know",
    "v"
   ],
   [
    "nisam",
    "I am not",
    "v"
   ],
   [
    "nemam",
    "I do not have",
    "v"
   ],
   [
    "umro",
    "died",
    "v"
   ],
   [
    "prije",
    "before",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Saying no: negation",
   "summary": "Croatian puts ne before the verb: Ne znam means I don't know.",
   "body": [
    "The negative particle is **ne** and it goes directly before the verb: **Ne znam.** (I don't know.), **Ne želim meso.** (I don't want meat.) and **Ne mogu.** (I can't.). A bare **ne** is also the short answer no.",
    "Two very common verbs fuse with ne into one word. Imam becomes **nemam**: **Nemam ništa.** (I have nothing.). The verb sam becomes **nisam**: **Nisam to ja učinio.** (I didn't do it.). After nemam the thing you lack is in the genitive, as in **Nemam novca.** (I have no money.).",
    "To say nothing or never, add **ništa** or **nikad** and keep the verb negative: **Nemam ništa.** and **Nikad je prije nisam vidio.** (I've never seen her before in my life.). Croatian uses the negative word together with a negative verb; the same holds for **Nitko nije umro.** (Nobody died.).",
    "The negative stays in front of the verb even in a longer clause: **Ne znam što znači ta riječ.** (I don't know what this word means.)."
   ],
   "ex": [
    [
     "Ne znam.",
     "I don't know."
    ],
    [
     "Ne želim meso.",
     "I don't want meat."
    ],
    [
     "Nemam novca.",
     "I have no money."
    ],
    [
     "Nisam to ja učinio.",
     "I didn't do it."
    ],
    [
     "Nemam ništa.",
     "I have nothing."
    ],
    [
     "Nikad je prije nisam vidio.",
     "I've never seen her before in my life."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: I don't know.",
     [
      "Ne znam."
     ]
    ],
    [
     "Say in Croatian: I don't want meat.",
     [
      "Ne želim meso."
     ]
    ],
    [
     "Say in Croatian: I have no money.",
     [
      "Nemam novca."
     ]
    ],
    [
     "Say in Croatian: I have nothing.",
     [
      "Nemam ništa."
     ]
    ],
    [
     "Say in Croatian: I can't.",
     [
      "Ne mogu."
     ]
    ],
    [
     "Say in Croatian: Nobody died.",
     [
      "Nitko nije umro."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ne znam",
   "lines": [
    [
     "A",
     "Znaš li što znači ta riječ?",
     "Do you know what this word means?"
    ],
    [
     "B",
     "Ne znam što znači ta riječ.",
     "I don't know what this word means."
    ],
    [
     "A",
     "Želiš li meso?",
     "Do you want meat?"
    ],
    [
     "B",
     "Ne želim meso.",
     "I don't want meat."
    ],
    [
     "A",
     "Imaš li novaca?",
     "Do you have any money?"
    ],
    [
     "B",
     "Nemam novca.",
     "I have no money."
    ],
    [
     "A",
     "Možeš li doći?",
     "Can you come?"
    ],
    [
     "B",
     "Ne mogu.",
     "I can't."
    ]
   ],
   "qs": [
    {
     "q": "What does B not know?",
     "a": [
      "What the word means"
     ]
    },
    {
     "q": "Can B come?",
     "a": [
      "No",
      "No, B can't"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you do not know, do not want, do not have and cannot do. Put ne, nemam or nisam in every sentence.",
   "sub": "Every sentence is negative; at least one uses nemam; one uses ništa or nikad; sentences are short and complete.",
   "use": [
    "nemam",
    "ništa"
   ],
   "model": [
    "Ne znam koliko je sati. Ne želim meso. Nemam novca. Nemam ništa. Ne mogu ići u školu. Nikad nisam vidio more.",
    "The model uses ne before the verb, the fused nemam, and ništa and nikad with a negative verb."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ti or vi: informal and polite you",
  "goal": "Choose between informal ti and polite vi when you ask, request and give a command.",
  "can": [
   "Ask Tko si ti? to a friend and Tko ste vi? politely",
   "Use the endings -š and -te: Možeš li, Možete li",
   "Choose sjedni or sjednite and oprosti or oprostite by who you address"
  ],
  "words": [
   [
    "vi",
    "you (polite, or plural)",
    "pron"
   ],
   [
    "ti",
    "you (informal)",
    "pron"
   ],
   [
    "gospodine",
    "sir",
    "n"
   ],
   [
    "oprostite",
    "excuse me (polite)",
    "v"
   ],
   [
    "oprosti",
    "excuse me (informal)",
    "v"
   ],
   [
    "zovete",
    "you are called (polite)",
    "v"
   ],
   [
    "zoveš",
    "you are called (informal)",
    "v"
   ],
   [
    "sjednite",
    "sit down (polite)",
    "v"
   ],
   [
    "sjedni",
    "sit down (informal)",
    "v"
   ],
   [
    "možete",
    "you can (polite)",
    "v"
   ],
   [
    "možeš",
    "you can (informal)",
    "v"
   ],
   [
    "imate",
    "you have (polite)",
    "v"
   ],
   [
    "trenutak",
    "moment",
    "n"
   ],
   [
    "ponoviti",
    "to repeat",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ti and vi: informal and polite you",
   "summary": "Croatian has informal ti and polite vi: Tko si ti? to a friend, Tko ste vi? to someone you address politely.",
   "body": [
    "To one friend you say **ti** and use the second-person singular verb: **Tko si ti?** (Who are you?) and **Kako se zoveš?** (What's your name?). To someone you address politely you say **vi** and use the plural verb: **Tko ste vi?** and **Kako se zovete?** The English meaning is the same; the register changes.",
    "The same switch happens in questions. The informal question is **Možeš li doći?** and the polite one is **Možete li doći?** (Can you come?). Likewise **Imaš li vremena doći sutra?** is informal while **Imate li slobodnih soba?** (Do you have any vacancies?) is addressed politely. The verb ending is -š for ti and -te for vi.",
    "Commands show the same split: **Sjedni.** (Sit down.) is informal and **Sjednite na trenutak, molim.** (Please sit down for a moment.) is polite. Excuse me works the same way: **Oprosti, tko je ova žena?** against **Oprostite, tko je ova žena?** (Excuse me, who is this woman?). With a title you use vi, as in **Izvolite, gospodine!** (Here you go, sir!).",
    "Vi is also the plural you, as in **Vi ste dobra ekipa.** (You guys make a great team.). So the same forms address one person politely or several people, and context tells you which."
   ],
   "ex": [
    [
     "Tko si ti?",
     "Who are you?"
    ],
    [
     "Tko ste vi?",
     "Who are you? (polite)"
    ],
    [
     "Možeš li doći?",
     "Can you come?"
    ],
    [
     "Možete li doći?",
     "Can you come? (polite)"
    ],
    [
     "Kako se zoveš?",
     "What's your name?"
    ],
    [
     "Kako se zovete?",
     "What is your name? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Who are you?",
     [
      "Tko si ti?"
     ]
    ],
    [
     "Ask someone you address politely: Who are you?",
     [
      "Tko ste vi?"
     ]
    ],
    [
     "Ask a friend: Can you come?",
     [
      "Možeš li doći?"
     ]
    ],
    [
     "Ask someone politely: Can you come?",
     [
      "Možete li doći?"
     ]
    ],
    [
     "Ask a friend: What's your name?",
     [
      "Kako se zoveš?"
     ]
    ],
    [
     "Ask someone politely: What is your name?",
     [
      "Kako se zovete?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kod doktora",
   "lines": [
    [
     "A",
     "Oprostite, možete li mi reći gdje živite?",
     "Excuse me, can you tell me where you live?"
    ],
    [
     "B",
     "Živim u Zagrebu.",
     "I live in Zagreb."
    ],
    [
     "A",
     "Imate li vremena da mi pomognete?",
     "Do you have time to help me?"
    ],
    [
     "B",
     "Ne znam imam li vremena.",
     "I don't know if I have time."
    ],
    [
     "A",
     "Možete li doći sutra?",
     "Can you come tomorrow?"
    ],
    [
     "B",
     "Ne mogu.",
     "I can't."
    ],
    [
     "A",
     "Hvala na informaciji.",
     "Thank you for the information."
    ]
   ],
   "qs": [
    {
     "q": "Does A use ti or vi?",
     "a": [
      "Vi",
      "The polite form"
     ]
    },
    {
     "q": "Can B come tomorrow?",
     "a": [
      "No",
      "No, B can't"
     ]
    }
   ]
  },
  "text": {
   "title": "Gospodin Itoh",
   "kind": "Story",
   "paras": [
    [
     "Neki gospodin Itoh želi vas vidjeti. Sjednite na trenutak, molim.",
     "A Mr Itoh wants to see you. Please sit down for a moment."
    ],
    [
     "Oprostite, tko je ova žena? Tko ste vi?",
     "Excuse me, who is this woman? Who are you?"
    ],
    [
     "Možete li to ponoviti? Hvala na informaciji.",
     "Can you repeat that? Thank you for the information."
    ]
   ],
   "qs": [
    {
     "q": "Who wants to see the visitor?",
     "a": [
      "A Mr Itoh",
      "Mr Itoh"
     ]
    },
    {
     "q": "Does the story use ti or vi?",
     "a": [
      "Vi",
      "The polite form"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange with a stranger you address politely, then one line for a friend: 6–8 sentences in all. Use vi forms with the stranger and ti forms with the friend.",
   "sub": "The exchange with the stranger uses vi, ste, možete or oprostite; the friend's line uses ti, si or možeš.",
   "use": [
    "oprostite",
    "možete",
    "možeš"
   ],
   "model": [
    "– Oprostite, možete li mi reći gdje je kolodvor? – Idite ravno, a zatim lijevo. – Možete li to ponoviti, molim vas? – Naravno. Ravno, pa lijevo. – Hvala vam, vi ste vrlo ljubazni. – Bok, Marko, možeš li me čekati na kolodvoru?",
    "The model uses oprostite, možete, molim vas and vi ste with the stranger, and bok and možeš with the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a man you do not know at a reception and want to know who he is. Ask him politely.",
    "criteria": [
     "Uses vi, not ti",
     "Uses ste, not si"
    ],
    "model": [
     "Tko ste vi?",
     "Who are you?"
    ],
    "evidence": [
     "Tko ste vi?",
     "Who are you? (polite)"
    ]
   },
   {
    "prompt": "Your friend, whom you address as ti, might join you for lunch. Ask whether your friend can come.",
    "criteria": [
     "Uses the informal ending -š: možeš",
     "Does not use možete"
    ],
    "model": [
     "Možeš li doći?",
     "Can you come?"
    ],
    "evidence": [
     "Možeš li doći?",
     "Can you come?"
    ]
   },
   {
    "prompt": "You ask a hotel receptionist you address politely whether they can come to your room to help. Ask politely.",
    "criteria": [
     "Uses the polite ending -te: možete",
     "Does not use možeš"
    ],
    "model": [
     "Možete li doći?",
     "Can you come?"
    ],
    "evidence": [
     "Možete li doći?",
     "Can you come? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: te and vas, tvoj and vaš",
  "goal": "Keep informal or polite address consistent in object pronouns, dative pronouns and possessives, and read a short polite letter.",
  "can": [
   "Choose te or vas, ti or vam after the verb",
   "Choose s tobom or s vama after a preposition",
   "Choose tvoja or vaša for your"
  ],
  "words": [
   [
    "vas",
    "you (polite object)",
    "pron"
   ],
   [
    "te",
    "you (informal object)",
    "pron"
   ],
   [
    "vam",
    "to you (polite)",
    "pron"
   ],
   [
    "vama",
    "you (polite, after a preposition)",
    "pron"
   ],
   [
    "tobom",
    "you (informal, after s)",
    "pron"
   ],
   [
    "vaša",
    "your (polite)",
    "adj"
   ],
   [
    "vašu",
    "your (polite, accusative)",
    "adj"
   ],
   [
    "tvoju",
    "your (informal, accusative)",
    "adj"
   ],
   [
    "tajna",
    "secret",
    "n"
   ],
   [
    "adresu",
    "address",
    "n"
   ],
   [
    "nogomet",
    "football",
    "n"
   ],
   [
    "čokoladi",
    "chocolate",
    "n"
   ],
   [
    "vašoj",
    "your (polite, after na)",
    "adj"
   ],
   [
    "gospodin",
    "Mr, gentleman",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: te and vas, tvoj and vaš",
   "summary": "Polite vi shows in every form of the sentence: Želi vas vidjeti neki gospodin Itoh, but Želi te vidjeti neki gospodin Itoh.",
   "body": [
    "Register is chosen once and kept through the whole sentence. The object pronoun is **te** for a friend and **vas** for someone you address politely: **Želi te vidjeti neki gospodin Itoh.** and **Želi vas vidjeti neki gospodin Itoh.** (A Mr. Itoh wants to see you.).",
    "The dative pronoun follows the same choice: **Sviđa li ti se nogomet?** (informal) against **Sviđa li vam se nogomet?** (polite). After a preposition you use **tobom** or **vama**: **Sretna sam kad sam s tobom.** (I'm happy when I'm with you.) and **Slažem se s vama.** (I agree with you.).",
    "The possessive for you is **tvoj** for ti and **vaš** for vi: **Tvoja kuća je velika.** and **Vaša kuća je velika.** (Your house is big.), and in the accusative **Dao sam im tvoju adresu.** and **Dao sam im vašu adresu.** (I gave them your address.). The polite possessive also takes case endings, as in **Hvala na vašoj čokoladi.** (Thank you for your chocolate.), which is also written with a capital as **Vašoj**.",
    "Because vi is also the plural you (Vi ste dobra ekipa, You guys make a great team), a sentence with vas, vam or vaš can be addressed to one person politely or to a group. Do not mix tvoj or te into a polite exchange."
   ],
   "ex": [
    [
     "Želi te vidjeti neki gospodin Itoh.",
     "A Mr. Itoh wants to see you."
    ],
    [
     "Želi vas vidjeti neki gospodin Itoh.",
     "A Mr. Itoh wants to see you. (polite)"
    ],
    [
     "Sviđa li ti se nogomet?",
     "Do you like soccer?"
    ],
    [
     "Sviđa li vam se nogomet?",
     "Do you like soccer? (polite)"
    ],
    [
     "Tvoja kuća je velika.",
     "Your house is big."
    ],
    [
     "Vaša kuća je velika.",
     "Your house is big. (polite)"
    ]
   ],
   "drills": [
    [
     "Tell a friend: A Mr. Itoh wants to see you.",
     [
      "Želi te vidjeti neki gospodin Itoh."
     ]
    ],
    [
     "Tell someone politely: A Mr. Itoh wants to see you.",
     [
      "Želi vas vidjeti neki gospodin Itoh."
     ]
    ],
    [
     "Ask a friend: Do you like soccer?",
     [
      "Sviđa li ti se nogomet?"
     ]
    ],
    [
     "Ask someone politely: Do you like soccer?",
     [
      "Sviđa li vam se nogomet?"
     ]
    ],
    [
     "Tell someone politely: Your house is big.",
     [
      "Vaša kuća je velika."
     ]
    ],
    [
     "Tell someone politely: I agree with you.",
     [
      "Slažem se s vama."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kod prijatelja",
   "lines": [
    [
     "A",
     "Dobro. A vi?",
     "Fine. And you?"
    ],
    [
     "B",
     "Dobro.",
     "Fine."
    ],
    [
     "A",
     "Sviđa li vam se nogomet?",
     "Do you like soccer?"
    ],
    [
     "B",
     "Da, sviđa mi se.",
     "Yes, I like it."
    ],
    [
     "A",
     "Neki gospodin Itoh želi vas vidjeti.",
     "A Mr. Itoh wants to see you."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Who wants to see B?",
     "a": [
      "A Mr Itoh",
      "Mr Itoh"
     ]
    },
    {
     "q": "Does A use ti or vi?",
     "a": [
      "Vi",
      "The polite form"
     ]
    }
   ]
  },
  "text": {
   "title": "Pismo",
   "kind": "Letter",
   "paras": [
    [
     "Hvala na vašoj čokoladi. Dao sam im vašu adresu.",
     "Thank you for your chocolate. I gave them your address."
    ],
    [
     "Vaša kuća je velika. Vaša tajna je sigurna s nama.",
     "Your house is big. Your secret is safe with us."
    ],
    [
     "Slažem se s vama. Sviđa li vam se nogomet?",
     "I agree with you. Do you like soccer?"
    ]
   ],
   "qs": [
    {
     "q": "What does the writer thank the reader for?",
     "a": [
      "The chocolate",
      "For the chocolate"
     ]
    },
    {
     "q": "Does the letter use tvoj or vaš?",
     "a": [
      "Vaš",
      "The polite form, vaš"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A friend you address as ti is visiting. Ask whether your friend likes soccer.",
    "criteria": [
     "Uses the informal dative ti",
     "Does not use vam"
    ],
    "model": [
     "Sviđa li ti se nogomet?",
     "Do you like soccer?"
    ],
    "evidence": [
     "Sviđa li ti se nogomet?",
     "Do you like soccer?"
    ]
   },
   {
    "prompt": "A guest you address as vi is in your hall. Tell the guest that Mr. Itoh wants to see them.",
    "criteria": [
     "Uses the polite object pronoun vas",
     "Does not use te"
    ],
    "model": [
     "Želi vas vidjeti neki gospodin Itoh.",
     "A Mr. Itoh wants to see you."
    ],
    "evidence": [
     "Želi vas vidjeti neki gospodin Itoh.",
     "A Mr. Itoh wants to see you. (polite)"
    ]
   },
   {
    "prompt": "A neighbour you address as vi has given you some chocolate. Thank them for it.",
    "criteria": [
     "Uses the polite possessive vašoj",
     "Uses hvala na with the locative"
    ],
    "model": [
     "Hvala na vašoj čokoladi.",
     "Thank you for your chocolate."
    ],
    "evidence": [
     "Hvala na vašoj čokoladi.",
     "Thank you for your chocolate."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal correspondence: writing as vi",
  "goal": "Write a polite request, thanks and apology in the formal register, using molim vas, the polite imperative and Vas.",
  "can": [
   "Make a request with molim vas and a polite command in -ite",
   "Ask Možete li mi …? in writing",
   "Thank with Hvala na … and apologise with Ispričavam se"
  ],
  "words": [
   [
    "cjenik",
    "price list",
    "n"
   ],
   [
    "pokažite",
    "show (polite command)",
    "v"
   ],
   [
    "stavite",
    "put on (polite command)",
    "v"
   ],
   [
    "dajte",
    "give (polite command)",
    "v"
   ],
   [
    "isključite",
    "switch off (polite command)",
    "v"
   ],
   [
    "informaciji",
    "information",
    "n"
   ],
   [
    "ispričavam se",
    "I apologise",
    "phrase"
   ],
   [
    "unajmiti",
    "to rent",
    "v"
   ],
   [
    "pismo",
    "letter",
    "n"
   ],
   [
    "masku",
    "mask",
    "n"
   ],
   [
    "motor",
    "engine",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal correspondence",
   "summary": "A polite written request combines molim vas with a command in -ite: Molim vas stavite masku.",
   "body": [
    "A formal request often states the need and then gives a polite command: **Želim unajmiti auto, pokažite mi molim Vas cjenik.** (I want to rent a car, please show me a price list.). The polite command ends in **-ite**, and **molim vas** (please) can sit before or inside it. The pronoun is often written with a capital, **Vas**, but the lower-case form is also attested.",
    "More polite commands show the same ending: **Molim vas stavite masku.** (Please wear a mask.), **Molim vas, dajte mi tanjur krumpira.** (Please give me the plate of potatoes.) and **Isključite molim vas Vaš motor.** (Please shut off your engine.). The informal commands such as Sjedni end differently; the -ite ending marks the polite form.",
    "Questions are asked with the polite **Možete li …?**: **Možete li mi poslati brošuru?** (Could you send me a brochure?) and **Možete li mi, molim vas, reći što se događa?** (Can you please tell me what's happening?).",
    "Close a message with thanks and, where needed, an apology: **Hvala na informaciji.** (Thank you for the information.) and **Ispričavam se.** (Excuse me. I apologise.)."
   ],
   "ex": [
    [
     "Želim unajmiti auto, pokažite mi molim Vas cjenik.",
     "I want to rent a car, please show me a price list."
    ],
    [
     "Molim vas stavite masku.",
     "Please wear a mask."
    ],
    [
     "Isključite molim vas Vaš motor.",
     "Please shut off your engine."
    ],
    [
     "Možete li mi poslati brošuru?",
     "Could you send me a brochure?"
    ],
    [
     "Hvala na informaciji.",
     "Thank you for the information."
    ],
    [
     "Ispričavam se.",
     "I apologise."
    ]
   ],
   "drills": [
    [
     "Politely ask: Could you send me a brochure?",
     [
      "Možete li mi poslati brošuru?"
     ]
    ],
    [
     "Politely request: Please wear a mask.",
     [
      "Molim vas stavite masku."
     ]
    ],
    [
     "Say: Thank you for the information.",
     [
      "Hvala na informaciji."
     ]
    ],
    [
     "Say: I apologise.",
     [
      "Ispričavam se."
     ]
    ],
    [
     "Politely: Can you please tell me what's happening?",
     [
      "Možete li mi, molim vas, reći što se događa?"
     ]
    ],
    [
     "Say: Please show me a price list (I want to rent a car).",
     [
      "Želim unajmiti auto, pokažite mi molim Vas cjenik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "U hotelu",
   "lines": [
    [
     "A",
     "Imate li slobodnih soba?",
     "Do you have any vacancies?"
    ],
    [
     "B",
     "Izvolite sjesti.",
     "Please sit down."
    ],
    [
     "A",
     "Možete li mi poslati brošuru?",
     "Could you send me a brochure?"
    ],
    [
     "B",
     "Izvolite, gospodine!",
     "Here you go, sir!"
    ],
    [
     "A",
     "Hvala na informaciji.",
     "Thank you for the information."
    ],
    [
     "B",
     "Molim vas.",
     "You are welcome."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the hotel to send?",
     "a": [
      "A brochure"
     ]
    },
    {
     "q": "How does B address A?",
     "a": [
      "As gospodine, sir",
      "Politely"
     ]
    }
   ]
  },
  "text": {
   "title": "Pismo hotelu",
   "kind": "Letter",
   "paras": [
    [
     "Dobio sam pismo od Toma. Hvala na informaciji.",
     "I received a letter from Tom. Thank you for the information."
    ],
    [
     "Želim unajmiti auto, pokažite mi molim Vas cjenik. Možete li mi poslati brošuru?",
     "I want to rent a car, please show me a price list. Could you send me a brochure?"
    ],
    [
     "Hvala na vašoj čokoladi. Ispričavam se.",
     "Thank you for your chocolate. I apologise."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer want to rent?",
     "a": [
      "A car"
     ]
    },
    {
     "q": "What does the writer ask to be sent?",
     "a": [
      "A brochure"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal note to a hotel. State what you want, ask for something politely, thank them and apologise. Use vi forms and molim vas. Aim for 80 to 150 words if you can add more.",
   "sub": "The note uses a polite command in -ite or Možete li, molim vas, and ends with a thanks and an apology.",
   "use": [
    "cjenik",
    "informaciji"
   ],
   "model": [
    "Poštovani, od 12. do 15. svibnja boravit ću u Vašem hotelu. Soba je rezervirana na ime Ana Horvat. Tijekom boravka želim unajmiti auto na dva dana. Pošaljite mi, molim Vas, cjenik i uvjete najma. Možete li mi poslati i brošuru s izletima? Molim Vas i da mi javite je li doručak uključen u cijenu sobe te gdje mogu parkirati. Hvala na informaciji da je recepcija otvorena cijelu noć, jer moj vlak stiže tek oko ponoći. Ispričavam se zbog tako kasnog dolaska. Žao mi je i što Vam pišem u zadnjem trenutku, ali datum putovanja saznala sam tek jučer. Ako trebate dodatne informacije, možete mi odgovoriti na ovu adresu. Unaprijed zahvaljujem na pomoći. S poštovanjem, Ana Horvat",
    "The model states the need, asks politely with -ite, Možete li and molim Vas da, thanks the hotel and apologises, with Vi capitalised throughout as in a letter to one reader."
   ]
  }
 }
]);
