import { advBlock } from './_adv.js';

// Slovak B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SK_2 = advBlock('sk', 36, [
 {
  "level": "A1",
  "title": "Nie, nemám, nikdy: saying no",
  "goal": "Say no, say you do not have or do not know something, and say nothing, nobody or never in Slovak.",
  "can": [
   "Put ne- on the verb: Neviem, Nemám",
   "Use nie before byť: Nie som chorý",
   "Add nič, nikto or nikdy to a negative verb"
  ],
  "words": [
   [
    "nemám",
    "I do not have",
    "v"
   ],
   [
    "neviem",
    "I do not know",
    "v"
   ],
   [
    "nechcem",
    "I do not want",
    "v"
   ],
   [
    "nič",
    "nothing",
    "pron"
   ],
   [
    "nikto",
    "nobody",
    "pron"
   ],
   [
    "nikdy",
    "never",
    "adv"
   ],
   [
    "anglicky",
    "in English",
    "adv"
   ],
   [
    "mačku",
    "cat (accusative)",
    "n"
   ],
   [
    "deti",
    "children",
    "n"
   ],
   [
    "chorý",
    "sick",
    "adj"
   ],
   [
    "meno",
    "name",
    "n"
   ],
   [
    "pravda",
    "truth",
    "n"
   ],
   [
    "nevie",
    "he or she does not know",
    "v"
   ]
  ],
  "grammar": {
   "title": "Saying no: negation",
   "summary": "Slovak glues ne- to the verb: Neviem anglicky means I don't know English.",
   "body": [
    "Most verbs are made negative by writing **ne-** at the front of the verb: **Neviem anglicky.** (I don't know English.), **Nemám mačku.** (I don't have a cat.) and **Nemám deti.** (I have no children.). The same happens with môcť and chcieť: **Nemôžem to urobiť.** (I can't do it.) and **Nechcem sa naučiť váš jazyk.** (I don't want to learn your language.).",
    "The verb byť is the exception: it takes the separate word **nie**: **Nie som chorý.** (I'm not sick.) and **Nie si môj brat.** (You are not my brother.). On its own, **nie** is the answer no, as in **Nie znamená nie.** (No means no.).",
    "For nothing, nobody and never, Slovak keeps the verb negative as well: **Nič nemám.** (I have nothing.), **Nikto nevie, ako sa volá.** (No one knows his name.) and **Nikdy tu nie je.** (He's never here.).",
    "The word order can change but the negative verb stays: **Neviem nič.** (I know nothing.) and **Nič nevie.** (She knows nothing.)."
   ],
   "ex": [
    [
     "Neviem anglicky.",
     "I don't know English."
    ],
    [
     "Nemám mačku.",
     "I don't have a cat."
    ],
    [
     "Nemám deti.",
     "I have no children."
    ],
    [
     "Nie som chorý.",
     "I'm not sick."
    ],
    [
     "Nič nemám.",
     "I have nothing."
    ],
    [
     "Nikdy tu nie je.",
     "He's never here."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: I don't know English.",
     [
      "Neviem anglicky."
     ]
    ],
    [
     "Say in Slovak: I don't have a cat.",
     [
      "Nemám mačku."
     ]
    ],
    [
     "Say in Slovak: I have no children.",
     [
      "Nemám deti."
     ]
    ],
    [
     "Say in Slovak: I'm not sick (a man speaking).",
     [
      "Nie som chorý."
     ]
    ],
    [
     "Say in Slovak: I have nothing.",
     [
      "Nič nemám."
     ]
    ],
    [
     "Say in Slovak: No means no.",
     [
      "Nie znamená nie."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nemám, neviem",
   "lines": [
    [
     "A",
     "Máš mačku?",
     "Do you have a cat?"
    ],
    [
     "B",
     "Nemám mačku.",
     "I don't have a cat."
    ],
    [
     "A",
     "Máš deti?",
     "Do you have children?"
    ],
    [
     "B",
     "Nemám deti.",
     "I have no children."
    ],
    [
     "A",
     "Vieš anglicky?",
     "Do you know English?"
    ],
    [
     "B",
     "Neviem anglicky.",
     "I don't know English."
    ],
    [
     "A",
     "Si chorý?",
     "Are you sick?"
    ],
    [
     "B",
     "Nie som chorý.",
     "I'm not sick."
    ]
   ],
   "qs": [
    {
     "q": "Does B have a cat?",
     "a": [
      "No",
      "No, B has no cat"
     ]
    },
    {
     "q": "Is B sick?",
     "a": [
      "No",
      "No, B is not sick"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 to 6 short sentences about what you do not have, do not know and are not. Use ne- on the verb or nie with byť in every sentence.",
   "sub": "Every sentence is negative; verbs carry ne-; byť takes nie; at least one sentence uses nič or nikdy.",
   "use": [
    "nemám",
    "neviem",
    "nič"
   ],
   "model": [
    "Nemám deti a nemám ani mačku. Nie som učiteľ. Neviem dobre anglicky. Nepijem kávu a nejem mäso. Nikdy nie som chorý. Dnes nič nerobím.",
    "The model glues ne- to the verbs, uses nie with som, and keeps the verb negative after nič and nikdy."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ty or vy: informal and polite questions",
  "goal": "Choose between informal ty and polite vy when you ask how someone is, what they want and where they want to go.",
  "can": [
   "Ask Ako sa máš? to a friend and Ako sa máte? politely",
   "Choose chceš or chcete, môžeš or môžete",
   "Make rád agree with the person you address"
  ],
  "words": [
   [
    "máš",
    "you have (informal)",
    "v"
   ],
   [
    "máte",
    "you have (polite)",
    "v"
   ],
   [
    "chceš",
    "you want (informal)",
    "v"
   ],
   [
    "chcete",
    "you want (polite)",
    "v"
   ],
   [
    "si",
    "you are (informal)",
    "v"
   ],
   [
    "ste",
    "you are (polite)",
    "v"
   ],
   [
    "hladný",
    "hungry",
    "adj"
   ],
   [
    "rád",
    "glad, fond of (masculine)",
    "adj"
   ],
   [
    "rada",
    "glad, fond of (feminine)",
    "adj"
   ],
   [
    "rady",
    "glad, fond of (plural)",
    "adj"
   ],
   [
    "kávu",
    "coffee (accusative)",
    "n"
   ],
   [
    "čaj",
    "tea",
    "n"
   ],
   [
    "domov",
    "home",
    "adv"
   ],
   [
    "syr",
    "cheese",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ty and vy: informal and polite questions",
   "summary": "Informal ty takes máš, chceš; polite vy takes máte, chcete: Ako sa máš? to a friend, Ako sa máte? politely.",
   "body": [
    "The earlier unit introduced vy. With a friend the verb ends in -š: **Ako sa máš?** (How are you?). With someone you address politely it ends in -te: **Ako sa máte?** (How are you?). The meaning in English is the same; the register changes.",
    "Other verbs follow the same pairs. **Chceš kávu alebo čaj?** is informal and **Chcete kávu alebo čaj?** is polite (Do you want coffee or tea?). In the same way **Kde chceš ísť?** and **Kde chcete ísť?** (Where do you want to go?) show -š against -te.",
    "The verb byť changes as well: informal **Si hladná.** (You are hungry.) against polite **Ste hladný?** (Are you hungry?). The vy form is also the plural you, but it addresses one person politely, as the singular adjective shows in **Ste hladný?**.",
    "Adjectives agree with the person you address, even when you use vy: **Máš rád syr?** and **Máte rád mlieko?** (a man), **Máš rada syr?** and **Máte rada syr?** (a woman), and **Máte radi ryby?** or **Máte rady kávu?** (several people)."
   ],
   "ex": [
    [
     "Ako sa máš?",
     "How are you?"
    ],
    [
     "Ako sa máte?",
     "How are you? (polite)"
    ],
    [
     "Chceš kávu alebo čaj?",
     "Do you want coffee or tea?"
    ],
    [
     "Chcete kávu alebo čaj?",
     "Do you want coffee or tea? (polite)"
    ],
    [
     "Kde chceš ísť?",
     "Where do you want to go?"
    ],
    [
     "Kde chcete ísť?",
     "Where do you want to go? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: How are you?",
     [
      "Ako sa máš?"
     ]
    ],
    [
     "Ask someone politely: How are you?",
     [
      "Ako sa máte?"
     ]
    ],
    [
     "Ask a friend: Do you want coffee or tea?",
     [
      "Chceš kávu alebo čaj?"
     ]
    ],
    [
     "Ask someone politely: Do you want coffee or tea?",
     [
      "Chcete kávu alebo čaj?"
     ]
    ],
    [
     "Ask a friend: Where do you want to go?",
     [
      "Kde chceš ísť?"
     ]
    ],
    [
     "Ask someone politely: Where do you want to go?",
     [
      "Kde chcete ísť?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Káva alebo čaj",
   "lines": [
    [
     "A",
     "Ako sa máte?",
     "How are you?"
    ],
    [
     "B",
     "Mám sa dobre. A vy?",
     "I'm fine. And you?"
    ],
    [
     "A",
     "Mám sa dobre. Chcete kávu alebo čaj?",
     "I'm fine. Do you want coffee or tea?"
    ],
    [
     "B",
     "Čaj, prosím.",
     "Tea, please."
    ],
    [
     "A",
     "Tu máte.",
     "Here you go."
    ],
    [
     "B",
     "Ďakujem.",
     "Thank you."
    ],
    [
     "A",
     "Kde chcete ísť?",
     "Where do you want to go?"
    ],
    [
     "B",
     "Domov.",
     "Home."
    ]
   ],
   "qs": [
    {
     "q": "What does B choose to drink?",
     "a": [
      "Tea",
      "Čaj, tea"
     ]
    },
    {
     "q": "Does A use ty or vy?",
     "a": [
      "Vy",
      "The polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older neighbour you do not know well in the stairwell. Ask politely how they are.",
    "criteria": [
     "Uses the polite ending -te: máte",
     "Does not use máš"
    ],
    "model": [
     "Ako sa máte?",
     "How are you?"
    ],
    "evidence": [
     "Ako sa máte?",
     "How are you? (polite)"
    ]
   },
   {
    "prompt": "You are at a cafe with your friend, whom you address as ty. Ask whether your friend wants coffee or tea.",
    "criteria": [
     "Uses the informal ending -š: chceš",
     "Does not use chcete"
    ],
    "model": [
     "Chceš kávu alebo čaj?",
     "Do you want coffee or tea?"
    ],
    "evidence": [
     "Chceš kávu alebo čaj?",
     "Do you want coffee or tea?"
    ]
   },
   {
    "prompt": "A customer you address politely is leaving your shop. Ask where they want to go.",
    "criteria": [
     "Uses the polite chcete",
     "Uses kde"
    ],
    "model": [
     "Kde chcete ísť?",
     "Where do you want to go?"
    ],
    "evidence": [
     "Kde chcete ísť?",
     "Where do you want to go? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Ťa or vás: informal and polite you after the verb",
  "goal": "Use the right form of you as object, as dative and as possessive in informal and polite Slovak.",
  "can": [
   "Say Rád ťa vidím and Rád vás vidím",
   "Say Ďakujem ti za pomoc and Ďakujem vám za pomoc",
   "Ask Toto je tvoj názor? or Toto je váš názor?"
  ],
  "words": [
   [
    "ťa",
    "you (informal object)",
    "pron"
   ],
   [
    "vás",
    "you (polite object)",
    "pron"
   ],
   [
    "ti",
    "to you (informal)",
    "pron"
   ],
   [
    "vám",
    "to you (polite)",
    "pron"
   ],
   [
    "váš",
    "your (polite)",
    "pron"
   ],
   [
    "tvoja",
    "your (informal, feminine)",
    "pron"
   ],
   [
    "vaša",
    "your (polite, feminine)",
    "pron"
   ],
   [
    "názor",
    "opinion",
    "n"
   ],
   [
    "vidím",
    "I see",
    "v"
   ],
   [
    "pozná",
    "he or she knows",
    "v"
   ],
   [
    "žena",
    "wife, woman",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ta and vas: you after the verb",
   "summary": "Informal ťa, ti, tvoj and polite vás, vám, váš: Rád ťa vidím to a friend, Rád vás vidím politely.",
   "body": [
    "After the verb, the informal object pronoun is **ťa** and the polite one is **vás**: **Rád ťa vidím.** and **Rád vás vidím.** (Nice to see you.). The same pair shows in **Tom ťa pozná.** and **Tom vás pozná.** (Tom knows you.).",
    "The dative pronoun follows: **ti** for a friend and **vám** for someone you address politely. **Ďakujem ti za pomoc.** and **Ďakujem vám za pomoc.** both mean I thank you for your help. Offers show it too: **Môžeme ti pomôcť?** and **Môžeme vám pomôcť?** (Can we help you?).",
    "Possessives are **tvoj** (informal) and **váš** (polite): **Toto je tvoj názor?** and **Toto je váš názor?** (Is this your opinion?). The ending changes with gender: **Ako sa má tvoja sestra?** (How is your sister?) and **Ako sa má vaša žena?** (How is your wife?).",
    "Keep one register through the whole sentence and the whole conversation. If the verb is -te, the pronoun is vás or vám and the possessive is váš; if the verb is -š, use ťa, ti and tvoj."
   ],
   "ex": [
    [
     "Rád ťa vidím.",
     "Nice to see you."
    ],
    [
     "Rád vás vidím.",
     "Nice to see you. (polite)"
    ],
    [
     "Ďakujem ti za pomoc.",
     "I thank you for your help."
    ],
    [
     "Ďakujem vám za pomoc.",
     "I thank you for your help. (polite)"
    ],
    [
     "Toto je tvoj názor?",
     "Is this your opinion?"
    ],
    [
     "Toto je váš názor?",
     "Is this your opinion? (polite)"
    ]
   ],
   "drills": [
    [
     "Tell a friend: Nice to see you.",
     [
      "Rád ťa vidím."
     ]
    ],
    [
     "Tell someone politely: Nice to see you.",
     [
      "Rád vás vidím."
     ]
    ],
    [
     "Thank a friend: I thank you for your help.",
     [
      "Ďakujem ti za pomoc."
     ]
    ],
    [
     "Thank someone politely: I thank you for your help.",
     [
      "Ďakujem vám za pomoc."
     ]
    ],
    [
     "Ask a friend: Is this your opinion?",
     [
      "Toto je tvoj názor?"
     ]
    ],
    [
     "Ask someone politely: Is this your opinion?",
     [
      "Toto je váš názor?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ďakujem vám",
   "lines": [
    [
     "A",
     "Rád vás vidím.",
     "Nice to see you."
    ],
    [
     "B",
     "Ako sa má vaša žena?",
     "How is your wife?"
    ],
    [
     "A",
     "Mám sa dobre. Čo vás bolí?",
     "I'm fine. What hurts you?"
    ],
    [
     "B",
     "Nič.",
     "Nothing."
    ],
    [
     "A",
     "Môžem vám pomôcť?",
     "Can I help you?"
    ],
    [
     "B",
     "Ďakujem vám za pomoc.",
     "I thank you for your help."
    ]
   ],
   "qs": [
    {
     "q": "Does A use ťa or vás?",
     "a": [
      "Vás",
      "The polite form"
     ]
    },
    {
     "q": "What does B thank A for?",
     "a": [
      "The help",
      "His help"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A regular customer you address politely walks into your shop. Say that you are glad to see them.",
    "criteria": [
     "Uses the polite object pronoun vás",
     "Does not use ťa"
    ],
    "model": [
     "Rád vás vidím.",
     "Nice to see you."
    ],
    "evidence": [
     "Rád vás vidím.",
     "Nice to see you. (polite)"
    ]
   },
   {
    "prompt": "Your friend, whom you address as ty, has helped you move. Thank your friend for the help.",
    "criteria": [
     "Uses the informal dative ti",
     "Does not use vám"
    ],
    "model": [
     "Ďakujem ti za pomoc.",
     "I thank you for your help."
    ],
    "evidence": [
     "Ďakujem ti za pomoc.",
     "I thank you for your help."
    ]
   },
   {
    "prompt": "A visitor you address politely has just given you an opinion in a meeting. Ask whether this is their opinion.",
    "criteria": [
     "Uses the polite possessive váš",
     "Does not use tvoj"
    ],
    "model": [
     "Toto je váš názor?",
     "Is this your opinion?"
    ],
    "evidence": [
     "Toto je váš názor?",
     "Is this your opinion? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: offers, permission and requests",
  "goal": "Keep informal or polite address consistent in offers, permission and requests, and read a short polite exchange.",
  "can": [
   "Offer help with Môžem ti pomôcť? or Môžem vám pomôcť?",
   "Give permission with Môžeš ísť or Môžete ísť domov",
   "Ask a polite request: Môžete mi pomôcť, prosím?"
  ],
  "words": [
   [
    "môžem",
    "I can, may I",
    "v"
   ],
   [
    "môžeš",
    "you can (informal)",
    "v"
   ],
   [
    "môžete",
    "you can (polite)",
    "v"
   ],
   [
    "môžeme",
    "we can",
    "v"
   ],
   [
    "pomôcť",
    "to help",
    "v"
   ],
   [
    "kúpiť",
    "to buy",
    "v"
   ],
   [
    "nápoj",
    "drink",
    "n"
   ],
   [
    "pravdu",
    "truth (accusative)",
    "n"
   ],
   [
    "povedali",
    "you told (plural form)",
    "v"
   ],
   [
    "pozvanie",
    "invitation",
    "n"
   ],
   [
    "radu",
    "advice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: offers and permission",
   "summary": "Môžem ti pomôcť? to a friend and Môžem vám pomôcť? politely; permission is Môžeš ísť or Môžete ísť domov.",
   "body": [
    "Offers of help carry the register in the pronoun: **Môžem ti s tým pomôcť?** (Can I help you with that?) is informal and **Môžem vám pomôcť?** (Can I help you?) is polite. The same holds for **Môžeme ti pomôcť?** and **Môžeme vám pomôcť?** (Can we help you?).",
    "Permission shows it in the verb ending: **Môžeš ísť domov, ak chceš.** (You can go home if you like.) is informal and **Môžete ísť domov, ak chcete.** is polite. Note that ak chceš and ak chcete change together.",
    "A polite request keeps vy and the polite pronouns: **Môžete mi pomôcť, prosím?** (Can you help me, please?). Past forms with vy use ste and a plural participle: **Ďakujem, že ste mi povedali pravdu.** (Thank you for telling me the truth.).",
    "Do not mix registers inside one sentence. If the verb ends in -te, use vám or vás and váš; if it ends in -š, use ti or ťa and tvoj."
   ],
   "ex": [
    [
     "Môžem ti s tým pomôcť?",
     "Can I help you with that?"
    ],
    [
     "Môžem vám pomôcť?",
     "Can I help you? (polite)"
    ],
    [
     "Môžeme ti pomôcť?",
     "Can we help you?"
    ],
    [
     "Môžeme vám pomôcť?",
     "Can we help you? (polite)"
    ],
    [
     "Môžeš ísť domov, ak chceš.",
     "You can go home if you like."
    ],
    [
     "Môžete ísť domov, ak chcete.",
     "You can go home if you like. (polite)"
    ]
   ],
   "drills": [
    [
     "Offer a friend help with that: Can I help you with that?",
     [
      "Môžem ti s tým pomôcť?"
     ]
    ],
    [
     "Offer someone politely help: Can I help you?",
     [
      "Môžem vám pomôcť?"
     ]
    ],
    [
     "Ask politely: Can we help you?",
     [
      "Môžeme vám pomôcť?"
     ]
    ],
    [
     "Tell a friend: You can go home if you like.",
     [
      "Môžeš ísť domov, ak chceš."
     ]
    ],
    [
     "Tell someone politely: You can go home if you like.",
     [
      "Môžete ísť domov, ak chcete."
     ]
    ],
    [
     "Ask politely: Can you help me, please?",
     [
      "Môžete mi pomôcť, prosím?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "V obchode",
   "lines": [
    [
     "A",
     "Môžem vám pomôcť?",
     "Can I help you?"
    ],
    [
     "B",
     "Môžete mi pomôcť, prosím?",
     "Can you help me, please?"
    ],
    [
     "A",
     "Áno, máte pravdu.",
     "Yes, you're right."
    ],
    [
     "B",
     "Ďakujem, že ste mi povedali pravdu.",
     "Thank you for telling me the truth."
    ],
    [
     "A",
     "Môžete ísť domov, ak chcete.",
     "You can go home if you like."
    ],
    [
     "B",
     "Ďakujem vám za pomoc.",
     "I thank you for your help."
    ]
   ],
   "qs": [
    {
     "q": "Does A use ty or vy?",
     "a": [
      "Vy",
      "The polite form"
     ]
    },
    {
     "q": "What does B thank A for?",
     "a": [
      "The help",
      "His help"
     ]
    }
   ]
  },
  "text": {
   "title": "Pozvanie",
   "kind": "Letter",
   "paras": [
    [
     "Ďakujem vám za pozvanie. Môžem vám pomôcť?",
     "Thank you for the invitation. Can I help you?"
    ],
    [
     "Môžete mi pomôcť, prosím? Ďakujem vám za radu.",
     "Can you help me, please? Thank you for your advice."
    ],
    [
     "Môžete ísť domov, ak chcete. Ďakujem vám za pomoc.",
     "You can go home if you like. I thank you for your help."
    ]
   ],
   "qs": [
    {
     "q": "Does the letter use ty or vy?",
     "a": [
      "Vy",
      "The polite form"
     ]
    },
    {
     "q": "What does the writer thank the reader for?",
     "a": [
      "The invitation",
      "The invitation, the advice and the help"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A customer you do not know is looking lost in your shop. Offer help politely.",
    "criteria": [
     "Uses the polite pronoun vám",
     "Does not use ti"
    ],
    "model": [
     "Môžem vám pomôcť?",
     "Can I help you?"
    ],
    "evidence": [
     "Môžem vám pomôcť?",
     "Can I help you? (polite)"
    ]
   },
   {
    "prompt": "Your friend, whom you address as ty, is carrying a heavy box. Offer your friend help with it.",
    "criteria": [
     "Uses the informal pronoun ti",
     "Does not use vám"
    ],
    "model": [
     "Môžem ti s tým pomôcť?",
     "Can I help you with that?"
    ],
    "evidence": [
     "Môžem ti s tým pomôcť?",
     "Can I help you with that?"
    ]
   },
   {
    "prompt": "A guest you address politely has finished the meeting. Tell the guest that they can go home if they like.",
    "criteria": [
     "Uses môžete and chcete",
     "Does not use môžeš or chceš"
    ],
    "model": [
     "Môžete ísť domov, ak chcete.",
     "You can go home if you like."
    ],
    "evidence": [
     "Môžete ísť domov, ak chcete.",
     "You can go home if you like. (polite)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal correspondence: thanks and polite requests",
  "goal": "Write a short formal message that thanks, asks politely and agrees, using vy throughout.",
  "can": [
   "Thank with Ďakujem vám za … and Ďakujem za …",
   "Ask politely: Môžete mi pomôcť, prosím?",
   "Thank for what someone said with Ďakujem, že ste mi povedali pravdu"
  ],
  "words": [
   [
    "za pomoc",
    "for the help",
    "phrase"
   ],
   [
    "za pozvanie",
    "for the invitation",
    "phrase"
   ],
   [
    "za radu",
    "for the advice",
    "phrase"
   ],
   [
    "za vysvetlenie",
    "for the explanation",
    "phrase"
   ],
   [
    "za pozornosť",
    "for the attention",
    "phrase"
   ],
   [
    "ste mi povedali",
    "you told me",
    "phrase"
   ],
   [
    "máte pravdu",
    "you are right",
    "phrase"
   ],
   [
    "niečo",
    "something",
    "pron"
   ],
   [
    "tým",
    "by that",
    "pron"
   ],
   [
    "chcete povedať",
    "you want to say",
    "phrase"
   ],
   [
    "ďakujem vám",
    "I thank you",
    "phrase"
   ],
   [
    "pre vás",
    "for you",
    "phrase"
   ],
   [
    "vysvetlenie",
    "explanation",
    "n"
   ],
   [
    "pozornosť",
    "attention",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal correspondence",
   "summary": "A polite message thanks with Ďakujem vám za … and asks with Môžete mi pomôcť, prosím?",
   "body": [
    "To thank someone formally, use **Ďakujem vám za …** with the thing in the accusative after za: **Ďakujem vám za pomoc.** (I thank you for your help.). Without the pronoun it is just as correct: **Ďakujem za pozvanie.** (Thank you for inviting me.), **Ďakujem za radu.** (Thank you for your advice.), **Ďakujem za vysvetlenie.** (Thank you for the explanation.) and **Ďakujem za pozornosť!** (Thank you for your attention!).",
    "To thank for what someone did or said, use **Ďakujem, že ste …** and the plural participle: **Ďakujem, že ste mi povedali pravdu.** (Thank you for telling me the truth.). The ste marks vy.",
    "To ask politely, put môcť in the vy form and add prosím: **Môžete mi pomôcť, prosím?** (Can you help me, please?). To ask what someone means, use **Čo tým chcete povedať?** (What do you mean by that?).",
    "To agree or to offer something, use **Áno, máte pravdu.** (Yes, you're right.) and **Mám pre vás niečo.** (I have something to give you.). Keep vy, vám and vás through the whole message."
   ],
   "ex": [
    [
     "Ďakujem vám za pomoc.",
     "I thank you for your help."
    ],
    [
     "Ďakujem za pozvanie.",
     "Thank you for inviting me."
    ],
    [
     "Ďakujem, že ste mi povedali pravdu.",
     "Thank you for telling me the truth."
    ],
    [
     "Môžete mi pomôcť, prosím?",
     "Can you help me, please?"
    ],
    [
     "Čo tým chcete povedať?",
     "What do you mean by that?"
    ],
    [
     "Mám pre vás niečo.",
     "I have something to give you."
    ]
   ],
   "drills": [
    [
     "Thank someone politely for their help.",
     [
      "Ďakujem vám za pomoc."
     ]
    ],
    [
     "Thank someone for the invitation.",
     [
      "Ďakujem za pozvanie."
     ]
    ],
    [
     "Thank someone politely for telling you the truth.",
     [
      "Ďakujem, že ste mi povedali pravdu."
     ]
    ],
    [
     "Ask politely: Can you help me, please?",
     [
      "Môžete mi pomôcť, prosím?"
     ]
    ],
    [
     "Ask politely: What do you mean by that?",
     [
      "Čo tým chcete povedať?"
     ]
    ],
    [
     "Tell someone politely: I have something to give you.",
     [
      "Mám pre vás niečo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Po schôdzi",
   "lines": [
    [
     "A",
     "Ďakujem za pozornosť!",
     "Thank you for your attention!"
    ],
    [
     "B",
     "Čo tým chcete povedať?",
     "What do you mean by that?"
    ],
    [
     "A",
     "Môžete mi pomôcť, prosím?",
     "Can you help me, please?"
    ],
    [
     "B",
     "Áno, máte pravdu.",
     "Yes, you're right."
    ],
    [
     "A",
     "Ďakujem, že ste mi povedali pravdu.",
     "Thank you for telling me the truth."
    ],
    [
     "B",
     "Mám pre vás niečo.",
     "I have something to give you."
    ]
   ],
   "qs": [
    {
     "q": "What does A thank B for in the last exchange?",
     "a": [
      "Telling the truth",
      "For telling him the truth"
     ]
    },
    {
     "q": "Do A and B use ty or vy?",
     "a": [
      "Vy",
      "The polite form"
     ]
    }
   ]
  },
  "text": {
   "title": "Poďakovanie",
   "kind": "Letter",
   "paras": [
    [
     "Ďakujem vám za pomoc. Ďakujem za pozvanie.",
     "I thank you for your help. Thank you for inviting me."
    ],
    [
     "Môžete mi pomôcť, prosím? Čo tým chcete povedať?",
     "Can you help me, please? What do you mean by that?"
    ],
    [
     "Ďakujem, že ste mi povedali pravdu. Mám pre vás niečo.",
     "Thank you for telling me the truth. I have something to give you."
    ]
   ],
   "qs": [
    {
     "q": "Who does the writer thank?",
     "a": [
      "The reader",
      "The person addressed as vy"
     ]
    },
    {
     "q": "What does the writer have for the reader?",
     "a": [
      "Something",
      "Mám pre vás niečo"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal message to someone you address as vy. Thank them, ask for help politely, and agree with them. Aim for 80 to 150 words if you can add more.",
   "sub": "The message uses vy forms throughout, thanks with za, asks with Môžete mi pomôcť, prosím? and agrees with máte pravdu.",
   "use": [
    "za pomoc",
    "za pozvanie",
    "máte pravdu"
   ],
   "model": [
    "Vážená pani Kováčová, ďakujem vám za pozvanie na jesenné stretnutie učiteľov. Veľmi rada prídem. Ďakujem vám aj za pomoc s mojou prednáškou. Minulý týždeň ste mi povedali, že text je príliš dlhý a že v ňom chýbajú príklady. Prečítala som si ho ešte raz a musím priznať, že máte pravdu. Ďakujem, že ste mi to povedali tak úprimne. Prvú časť som už skrátila a pridala som dva príklady z našej školy. Stále však neviem, ako mám prednášku zakončiť. Môžete mi pomôcť, prosím? Nový text vám posielam spolu s týmto listom a budem vďačná za každú radu. Ak tento týždeň nemáte čas, môžeme sa stretnúť aj neskôr. Teším sa na vašu odpoveď. S pozdravom Jana Nováková",
    "The message thanks with za, agrees with máte pravdu, gives the background before it asks with Môžete mi pomôcť, prosím?, and keeps vy forms throughout."
   ]
  }
 }
]);
