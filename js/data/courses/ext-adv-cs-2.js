import { advBlock } from './_adv.js';

// Czech B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CS_2 = advBlock('cs', 34, [
 {
  "level": "A1",
  "title": "Chci, potřebuji, mám rád: wanting, needing, liking",
  "goal": "Say what you want, need and like with chci, potřebuji and mám rád, and say no with nechci.",
  "can": [
   "I can say what I want: Chci jít; Chci jablko.",
   "I can say what I need: Potřebuji peníze; Potřebuji vědět, kde to je.",
   "I can say what I like: Mám rád kočky; Rád mluvím."
  ],
  "words": [
   [
    "chci",
    "I want",
    "verb"
   ],
   [
    "nechci",
    "I do not want",
    "verb"
   ],
   [
    "potřebuji",
    "I need",
    "verb"
   ],
   [
    "mám rád",
    "I like (a man says)",
    "phrase"
   ],
   [
    "ráda",
    "glad, fond (a woman says)",
    "adj"
   ],
   [
    "miluji",
    "I love",
    "verb"
   ],
   [
    "jablko",
    "apple",
    "n"
   ],
   [
    "peníze",
    "money",
    "n"
   ],
   [
    "kočky",
    "cats",
    "n"
   ],
   [
    "mléko",
    "milk",
    "n"
   ],
   [
    "vědět",
    "to know",
    "verb"
   ],
   [
    "čekat",
    "to wait",
    "verb"
   ],
   [
    "tak dlouho",
    "so long",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Wanting, needing and liking: chci, potřebuji, mám rád",
   "summary": "Chci jít means “I want to go”, Potřebuji peníze means “I need money” and Mám rád kočky means “I like cats”.",
   "body": [
    "**Chci** (“I want”) is followed by an infinitive or by a noun: **Chci jít.** (“I want to go.”), **Chci vědět, co se stalo.** (“I want to know what happened.”), **Chci jablko.** (“I want an apple.”). To say no, put **ne-** on the verb: **Nechci čekat tak dlouho.** (“I don’t want to wait that long.”).",
    "**Potřebuji** (“I need”) works the same way: **Potřebuji peníze.** (“I need money.”), **Potřebujeme peníze.** (“We need money.”), **Potřebuji vědět, kde to je.** (“I need to know where it is.”), **Potřebuji něco pro Toma.** (“I need something for Tom.”).",
    "To say you like something, use **mám rád** with a man’s ending: **Mám rád kočky.** (“I like cats.”), **Mám rád mléko.** (“I like milk.”). **Rád** can also go in front of a verb: **Rád mluvím.** (“I like to talk.”). A woman says **ráda**: **Ráda tě vidím.** (“Nice to see you.”). For love, use **miluji**: **Miluji tě.** (“I love you.”)."
   ],
   "ex": [
    [
     "Chci jít.",
     "I want to go."
    ],
    [
     "Chci jablko.",
     "I want an apple."
    ],
    [
     "Potřebuji peníze.",
     "I need money."
    ],
    [
     "Potřebuji vědět, kde to je.",
     "I need to know where it is."
    ],
    [
     "Mám rád kočky.",
     "I like cats."
    ],
    [
     "Nechci čekat tak dlouho.",
     "I don't want to wait that long."
    ]
   ],
   "drills": [
    [
     "Say in Czech: I want to go.",
     [
      "Chci jít."
     ]
    ],
    [
     "Say in Czech: I want an apple.",
     [
      "Chci jablko."
     ]
    ],
    [
     "Say in Czech: I need money.",
     [
      "Potřebuji peníze."
     ]
    ],
    [
     "Say in Czech: I like cats.",
     [
      "Mám rád kočky."
     ]
    ],
    [
     "Say in Czech: I like to talk.",
     [
      "Rád mluvím."
     ]
    ],
    [
     "Say in Czech: I don’t want to wait that long.",
     [
      "Nechci čekat tak dlouho."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Co chceš?",
   "lines": [
    [
     "A",
     "Chtěl bys přijít?",
     "Would you like to come?"
    ],
    [
     "B",
     "Chci jít.",
     "I want to go."
    ],
    [
     "A",
     "Chtěl bys jeden?",
     "Would you like one?"
    ],
    [
     "B",
     "Chci jablko.",
     "I want an apple."
    ],
    [
     "A",
     "Potřebuji peníze.",
     "I need money."
    ],
    [
     "B",
     "Potřebujeme peníze.",
     "We need money."
    ],
    [
     "A",
     "Mám rád mléko.",
     "I like milk."
    ],
    [
     "B",
     "Mám rád kočky.",
     "I like cats."
    ]
   ],
   "qs": [
    {
     "q": "What does B want to eat?",
     "a": [
      "an apple",
      "apple"
     ]
    },
    {
     "q": "What do they both need?",
     "a": [
      "money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Czech about what you want, what you need and what you like. Use chci, potřebuji and mám rád (or ráda) at least once, and say one thing you do not want with nechci.",
   "sub": "Chci, potřebuji and mám rád each appear with a noun or infinitive, and nechci once.",
   "use": [
    "chci",
    "potřebuji",
    "nechci"
   ],
   "model": [
    "Chci jít. Chci jablko. Potřebuji peníze. Mám rád mléko. Rád mluvím. Nechci čekat tak dlouho.",
    "Wants, needs and likes each have their own verb, and nechci gives the negative."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and formal register: tě or vás, tvůj or váš",
  "goal": "Choose between informal ty pronouns (tě, ti, tvůj) and formal vy pronouns (vás, vám, váš) when speaking to one person.",
  "can": [
   "I can say Rád tě vidím to a friend and Rád vás vidím to a stranger.",
   "I can say Nechci ti věřit and Nechci vám věřit.",
   "I can ask Kdo je tvůj učitel? and Kdo je váš učitel?"
  ],
  "words": [
   [
    "tě",
    "you (informal object)",
    "pron"
   ],
   [
    "vás",
    "you (formal or plural object)",
    "pron"
   ],
   [
    "ti",
    "to you (informal)",
    "pron"
   ],
   [
    "vám",
    "to you (formal or plural)",
    "pron"
   ],
   [
    "tebou",
    "with you (informal)",
    "pron"
   ],
   [
    "vámi",
    "with you (formal or plural)",
    "pron"
   ],
   [
    "váš",
    "your (formal or plural)",
    "pron"
   ],
   [
    "tvoje",
    "your (informal, feminine or plural)",
    "pron"
   ],
   [
    "vaše",
    "your (formal, feminine or plural)",
    "pron"
   ],
   [
    "věřit",
    "to believe",
    "verb"
   ],
   [
    "oblíbený",
    "favourite",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal and formal you in pronouns",
   "summary": "Rád tě vidím and Rád vás vidím both mean “Nice to see you”: tě is informal, vás formal.",
   "body": [
    "Czech has an informal “you” (**ty**) and a formal “you” (**vy**). The corpus gives exact pairs that differ only in the pronoun. The object form is **tě** or **vás**: **Rád tě vidím.** and **Rád vás vidím.** (“Nice to see you.”), **Mám tě hodně ráda.** and **Mám vás hodně ráda.** (“I like you very much.”).",
    "The “to you” form is **ti** or **vám**: **Nechci ti věřit.** and **Nechci vám věřit.** (“I don’t want to believe you.”), **Stalo se ti to?** and **Stalo se vám to?** (“Has that happened to you?”). After a preposition it is **tebou** or **vámi**, as in **Tohle s tebou nemá co dělat.** and **Tohle s vámi nemá co dělat.** (“This has nothing to do with you.”).",
    "“Your” is **tvůj** / **tvoje** or **váš** / **vaše**: **Kdo je tvůj učitel?** and **Kdo je váš učitel?** (“Who is your teacher?”), **Kde jsou tvoje tety?** and **Kde jsou vaše tety?** (“Where are your aunts?”), **Nejsem tvoje matka.** and **Nejsem vaše matka.** (“I’m not your mother.”). Use the tě / ti / tvůj set with a friend and the vás / vám / váš set with a stranger or several people."
   ],
   "ex": [
    [
     "Rád tě vidím.",
     "Nice to see you."
    ],
    [
     "Rád vás vidím.",
     "Nice to see you."
    ],
    [
     "Nechci ti věřit.",
     "I don't want to believe you."
    ],
    [
     "Nechci vám věřit.",
     "I don't want to believe you."
    ],
    [
     "Kdo je tvůj učitel?",
     "Who is your teacher?"
    ],
    [
     "Kdo je váš učitel?",
     "Who is your teacher?"
    ]
   ],
   "drills": [
    [
     "Say in Czech, to a friend: Nice to see you.",
     [
      "Rád tě vidím."
     ]
    ],
    [
     "Say in Czech, to a stranger: Nice to see you.",
     [
      "Rád vás vidím."
     ]
    ],
    [
     "Say in Czech, to a friend: I don’t want to believe you.",
     [
      "Nechci ti věřit."
     ]
    ],
    [
     "Say in Czech, to a stranger: I don’t want to believe you.",
     [
      "Nechci vám věřit."
     ]
    ],
    [
     "Say in Czech, to a friend: Who is your teacher?",
     [
      "Kdo je tvůj učitel?"
     ]
    ],
    [
     "Say in Czech, to a stranger: Who is your teacher?",
     [
      "Kdo je váš učitel?"
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Tě nebo vás?",
   "lines": [
    [
     "A",
     "Rád vás vidím.",
     "Nice to see you."
    ],
    [
     "B",
     "Rád tě vidím.",
     "Nice to see you."
    ],
    [
     "A",
     "Kdo je váš učitel?",
     "Who is your teacher?"
    ],
    [
     "B",
     "Kdo je tvůj učitel?",
     "Who is your teacher?"
    ],
    [
     "A",
     "Baví vás práce z domova?",
     "Do you enjoy working from home?"
    ],
    [
     "B",
     "Baví tě práce z domova?",
     "Do you enjoy working from home?"
    ],
    [
     "A",
     "Stalo se vám to?",
     "Has that happened to you?"
    ],
    [
     "B",
     "Stalo se ti to?",
     "Has that happened to you?"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use throughout?",
     "a": [
      "vás",
      "vy",
      "formal"
     ]
    },
    {
     "q": "Which pronoun does B use throughout?",
     "a": [
      "tě",
      "ty",
      "informal"
     ]
    }
   ]
  },
  "text": {
   "title": "Rád tě vidím",
   "kind": "Letter",
   "paras": [
    [
     "Rád tě vidím. Mám tě hodně ráda.",
     "Nice to see you. I like you very much."
    ],
    [
     "Rád vás vidím. Baví vás práce z domova?",
     "Nice to see you. Do you enjoy working from home?"
    ],
    [
     "Kde jsou vaše tety? Stalo se vám to?",
     "Where are your aunts? Has that happened to you?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses the informal pronoun tě?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "What does the second paragraph ask?",
     "a": [
      "whether working from home is enjoyable",
      "if they enjoy working from home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Czech: first greet a friend informally (tě, tvůj), then greet a stranger formally (vás, váš). Ask each one about their teacher.",
   "sub": "Informal sentences use tě and tvůj; formal sentences use vás and váš; the two registers are not mixed within one sentence.",
   "use": [
    "tě",
    "vás",
    "váš"
   ],
   "model": [
    "Rád tě vidím. Kdo je tvůj učitel? Rád vás vidím. Kdo je váš učitel? Baví vás práce z domova?",
    "The friend gets tě and tvůj, the stranger gets vás and váš."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a friend of your own age and want to say you are glad to see him. Use the informal form.",
    "criteria": [
     "Uses tě, not vás",
     "Says rád vidím",
     "Writes a complete short sentence"
    ],
    "model": [
     "Rád tě vidím.",
     "Nice to see you."
    ],
    "evidence": [
     "Rád tě vidím.",
     "Nice to see you."
    ]
   },
   {
    "prompt": "You meet an older stranger at a conference and want to say you are glad to see him or her. Use the formal form.",
    "criteria": [
     "Uses vás, not tě",
     "Says rád vidím",
     "Writes a complete short sentence"
    ],
    "model": [
     "Rád vás vidím.",
     "Nice to see you."
    ],
    "evidence": [
     "Rád vás vidím.",
     "Nice to see you."
    ]
   },
   {
    "prompt": "You ask an official you have just met who his or her teacher is. Use the formal form.",
    "criteria": [
     "Uses váš, not tvůj",
     "Starts with kdo je",
     "Phrases it as a question"
    ],
    "model": [
     "Kdo je váš učitel?",
     "Who is your teacher?"
    ],
    "evidence": [
     "Kdo je váš učitel?",
     "Who is your teacher?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: vy with the verb, to one person",
  "goal": "Match the formal vy verb forms (jste, budete, děláte) to the pronouns, and recognise vy used for one person.",
  "can": [
   "I can say Jsem rád, že jste tady to a stranger.",
   "I can ask Kdy budete mluvit s Tomem?",
   "I can tell from a singular participle that vy addresses one person: Jak jste získal …?"
  ],
  "words": [
   [
    "jsi",
    "you are (informal)",
    "verb"
   ],
   [
    "jste",
    "you are (formal or plural)",
    "verb"
   ],
   [
    "budeš",
    "you will (informal)",
    "verb"
   ],
   [
    "budete",
    "you will (formal or plural)",
    "verb"
   ],
   [
    "děláš",
    "you do (informal)",
    "verb"
   ],
   [
    "děláte",
    "you do (formal or plural)",
    "verb"
   ],
   [
    "získal",
    "obtained",
    "verb"
   ],
   [
    "přesně",
    "exactly",
    "adv"
   ],
   [
    "poštovní známky",
    "postage stamps",
    "phrase"
   ],
   [
    "znovu",
    "again",
    "adv"
   ],
   [
    "tady",
    "here",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: formal vy verb forms and one addressee",
   "summary": "Kdy budete mluvit s Tomem? is the formal question, Kdy budeš mluvit s Tomem? the informal one.",
   "body": [
    "With the informal **ty** the verb ends in -š or uses **jsi**: **Jsem rád, že jsi tady.** (“I’m glad that you’re here.”), **Kdy budeš mluvit s Tomem?** (“When are you going to talk with Tom?”), **Vím přesně, co děláš.** (“I know exactly what you’re doing.”). The formal **vy** uses **jste**, **budete** and **děláte** in the same sentences: **Jsem rád, že jste tady.**, **Kdy budete mluvit s Tomem?**, **Vím přesně, co děláte.**.",
    "Vy is also the plural: **Kde jste byly?** (“Where were you?”) asks several people. But a singular word shows that vy can address one person: **Jak jste získal tyto poštovní známky?** (“How did you obtain these old postage stamps?”) has the masculine singular **získal**, and **Znovu budete šťastný.** (“You’ll be happy again.”) has the singular **šťastný**. The informal question is **Jak jsi získal tyto poštovní známky?**.",
    "So the choice of register is made on the verb as well as on the pronoun. Do not mix: when you use **jste** for a stranger, use **vás**, **vám** and **váš** too, as in **Odkud jste?** (“Where are you from?”), and keep **jsi** with **tě**, **ti** and **tvůj** for a friend."
   ],
   "ex": [
    [
     "Jsem rád, že jsi tady.",
     "I'm glad that you're here."
    ],
    [
     "Jsem rád, že jste tady.",
     "I'm glad that you're here."
    ],
    [
     "Kdy budeš mluvit s Tomem?",
     "When are you going to talk with Tom?"
    ],
    [
     "Kdy budete mluvit s Tomem?",
     "When will you be talking to Tom?"
    ],
    [
     "Jak jsi získal tyto poštovní známky?",
     "How did you obtain these old postage stamps?"
    ],
    [
     "Jak jste získal tyto poštovní známky?",
     "How did you obtain these old postage stamps?"
    ]
   ],
   "drills": [
    [
     "Say in Czech, to a friend: I’m glad that you’re here.",
     [
      "Jsem rád, že jsi tady."
     ]
    ],
    [
     "Say in Czech, to a stranger: I’m glad that you’re here.",
     [
      "Jsem rád, že jste tady."
     ]
    ],
    [
     "Say in Czech, to a friend: When are you going to talk with Tom?",
     [
      "Kdy budeš mluvit s Tomem?"
     ]
    ],
    [
     "Say in Czech, to a stranger: When are you going to talk with Tom?",
     [
      "Kdy budete mluvit s Tomem?"
     ]
    ],
    [
     "Say in Czech, to a friend: I know exactly what you’re doing.",
     [
      "Vím přesně, co děláš."
     ]
    ],
    [
     "Say in Czech, to a stranger: I know exactly what you’re doing.",
     [
      "Vím přesně, co děláte."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Jsi nebo jste?",
   "lines": [
    [
     "A",
     "Jsem rád, že jste tady.",
     "I'm glad that you're here."
    ],
    [
     "B",
     "Jsem rád, že jsi tady.",
     "I'm glad that you're here."
    ],
    [
     "A",
     "Kdy budete mluvit s Tomem?",
     "When will you be talking to Tom?"
    ],
    [
     "B",
     "Kdy budeš mluvit s Tomem?",
     "When are you going to talk with Tom?"
    ],
    [
     "A",
     "Vím přesně, co děláte.",
     "I know exactly what you're doing."
    ],
    [
     "B",
     "Vím přesně, co děláš.",
     "I know exactly what you're doing."
    ],
    [
     "A",
     "Jak jste získal tyto poštovní známky?",
     "How did you obtain these old postage stamps?"
    ],
    [
     "B",
     "Jak jsi získal tyto poštovní známky?",
     "How did you obtain these old postage stamps?"
    ]
   ],
   "qs": [
    {
     "q": "Which verb form does A use for you?",
     "a": [
      "jste",
      "budete"
     ]
    },
    {
     "q": "What did the person obtain?",
     "a": [
      "postage stamps",
      "stamps"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You greet a friend and tell him you are glad he is here. Use the informal verb form.",
    "criteria": [
     "Uses jsi, not jste",
     "Says jsem rád",
     "Writes a complete short sentence"
    ],
    "model": [
     "Jsem rád, že jsi tady.",
     "I'm glad that you're here."
    ],
    "evidence": [
     "Jsem rád, že jsi tady.",
     "I'm glad that you're here."
    ]
   },
   {
    "prompt": "You greet a visiting stranger and tell him or her you are glad he or she is here. Use the formal verb form.",
    "criteria": [
     "Uses jste, not jsi",
     "Says jsem rád",
     "Writes a complete short sentence"
    ],
    "model": [
     "Jsem rád, že jste tady.",
     "I'm glad that you're here."
    ],
    "evidence": [
     "Jsem rád, že jste tady.",
     "I'm glad that you're here."
    ]
   },
   {
    "prompt": "You are asking a stranger when he or she will talk with Tom. Use the formal verb form.",
    "criteria": [
     "Uses the vy verb form budete",
     "Includes mluvit s Tomem",
     "Phrases it as a question"
    ],
    "model": [
     "Kdy budete mluvit s Tomem?",
     "When will you be talking to Tom?"
    ],
    "evidence": [
     "Kdy budete mluvit s Tomem?",
     "When will you be talking to Tom?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite register: -te imperatives and byste",
  "goal": "Make polite commands and requests to one person with the -te imperative, prosím and byste, and recognise the informal forms.",
  "can": [
   "I can give a polite command: Počkejte chvilku. Nevstávejte, prosím.",
   "I can give the informal version: Počkej chvilku. Nevstávej, prosím.",
   "I can ask politely: Aktualizoval byste moje programy?"
  ],
  "words": [
   [
    "počkejte",
    "wait (formal)",
    "verb"
   ],
   [
    "počkej",
    "wait (informal)",
    "verb"
   ],
   [
    "nevstávejte",
    "don’t get up (formal)",
    "verb"
   ],
   [
    "nevstávej",
    "don’t get up (informal)",
    "verb"
   ],
   [
    "dejte",
    "give (formal)",
    "verb"
   ],
   [
    "dej",
    "give (informal)",
    "verb"
   ],
   [
    "napište",
    "write (formal)",
    "verb"
   ],
   [
    "napiš",
    "write (informal)",
    "verb"
   ],
   [
    "byste",
    "you would (formal)",
    "verb"
   ],
   [
    "bys",
    "you would (informal)",
    "verb"
   ],
   [
    "chvilku",
    "a moment",
    "n"
   ],
   [
    "žetonů",
    "tokens",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: polite requests and commands",
   "summary": "Počkejte chvilku. is the formal “Hang on a second”, and Počkej chvilku. is the informal one.",
   "body": [
    "The formal imperative adds **-te** to the informal one: **Počkejte chvilku.** and **Počkej chvilku.** (“Hang on a second.”), **Napište nám.** and **Napiš nám.** (“Write to us.”), **Vzbuďte se!** and **Vzbuď se!** (“Wake up!”), **Nekřičte.** and **Nekřič.** (“Don’t shout.”).",
    "**Prosím** (“please”) softens the command, usually after the verb: **Dejte mi prosím pět žetonů.** and **Dej mi prosím pět žetonů.** (“Give me five tokens, please.”), **Nevstávejte, prosím.** and **Nevstávej, prosím.** (“Please don’t get up.”).",
    "For a polite question use the conditional with **byste** (formal) or **bys** (informal): **Aktualizoval byste moje programy?** and **Aktualizoval bys moje programy?** (“Would you update my software?”), **Neměl byste je nechávat tak dlouho čekat.** and **Neměl bys je nechávat tak dlouho čekat.** (“You shouldn’t keep them waiting so long.”). The singular participle (**aktualizoval**, **neměl**) shows that byste can address one person."
   ],
   "ex": [
    [
     "Počkejte chvilku.",
     "Hang on a second."
    ],
    [
     "Počkej chvilku.",
     "Hang on a second."
    ],
    [
     "Nevstávejte, prosím.",
     "Please don't get up."
    ],
    [
     "Nevstávej, prosím.",
     "Please don't get up."
    ],
    [
     "Aktualizoval byste moje programy?",
     "Would you update my software?"
    ],
    [
     "Aktualizoval bys moje programy?",
     "Would you update my software?"
    ]
   ],
   "drills": [
    [
     "Say in Czech, politely: Hang on a second.",
     [
      "Počkejte chvilku."
     ]
    ],
    [
     "Say in Czech, informally: Hang on a second.",
     [
      "Počkej chvilku."
     ]
    ],
    [
     "Say in Czech, politely: Please don’t get up.",
     [
      "Nevstávejte, prosím."
     ]
    ],
    [
     "Say in Czech, informally: Give me five tokens, please.",
     [
      "Dej mi prosím pět žetonů."
     ]
    ],
    [
     "Say in Czech, politely: Would you update my software?",
     [
      "Aktualizoval byste moje programy?"
     ]
    ],
    [
     "Say in Czech, informally: Would you update my software?",
     [
      "Aktualizoval bys moje programy?"
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Prosím",
   "lines": [
    [
     "A",
     "Počkejte chvilku.",
     "Hang on a second."
    ],
    [
     "B",
     "Počkej chvilku.",
     "Hang on a second."
    ],
    [
     "A",
     "Dejte mi prosím pět žetonů.",
     "Give me five tokens, please."
    ],
    [
     "B",
     "Dej mi prosím pět žetonů.",
     "Give me five tokens, please."
    ],
    [
     "A",
     "Nevstávejte, prosím.",
     "Please don't get up."
    ],
    [
     "B",
     "Nevstávej, prosím.",
     "Please don't get up."
    ],
    [
     "A",
     "Aktualizoval byste moje programy?",
     "Would you update my software?"
    ],
    [
     "B",
     "Aktualizoval bys moje programy?",
     "Would you update my software?"
    ]
   ],
   "qs": [
    {
     "q": "What does A want five of?",
     "a": [
      "tokens"
     ]
    },
    {
     "q": "Which speaker uses the formal forms?",
     "a": [
      "a"
     ]
    }
   ]
  },
  "text": {
   "title": "Počkejte chvilku",
   "kind": "Story",
   "paras": [
    [
     "Počkejte chvilku. Dejte mi prosím pět žetonů.",
     "Hang on a second. Give me five tokens, please."
    ],
    [
     "Napište nám. Nevstávejte, prosím.",
     "Write to us. Please don't get up."
    ],
    [
     "Aktualizoval byste moje programy? Nekřičte.",
     "Would you update my software? Don't shout."
    ]
   ],
   "qs": [
    {
     "q": "What is the speaker asking for in the first paragraph?",
     "a": [
      "five tokens",
      "tokens"
     ]
    },
    {
     "q": "Which request is about software?",
     "a": [
      "aktualizoval byste moje programy"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A shop assistant is busy and you want to ask a stranger politely to wait a moment. Use the formal command.",
    "criteria": [
     "Uses the -te imperative počkejte",
     "Includes chvilku",
     "Writes a complete short command"
    ],
    "model": [
     "Počkejte chvilku.",
     "Hang on a second."
    ],
    "evidence": [
     "Počkejte chvilku.",
     "Hang on a second."
    ]
   },
   {
    "prompt": "Your friend is about to get up while you are talking. Tell him informally not to get up, with please.",
    "criteria": [
     "Uses nevstávej, not nevstávejte",
     "Includes prosím",
     "Writes a complete short command"
    ],
    "model": [
     "Nevstávej, prosím.",
     "Please don't get up."
    ],
    "evidence": [
     "Nevstávejte, prosím.",
     "Please don't get up."
    ]
   },
   {
    "prompt": "You are at a counter and want to ask the cashier politely for five tokens. Use the formal command with prosím.",
    "criteria": [
     "Uses the -te imperative dejte",
     "Includes prosím",
     "Names pět žetonů"
    ],
    "model": [
     "Dejte mi prosím pět žetonů.",
     "Give me five tokens, please."
    ],
    "evidence": [
     "Dejte mi prosím pět žetonů.",
     "Give me five tokens, please."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Kromě, vedle, nakonec, konečně: adding and sequencing",
  "goal": "Add and exclude with vedle and kromě, and mark the end of a sequence with nakonec, konečně and především.",
  "can": [
   "I can add: Vedle angličtiny se učím i francouzsky.",
   "I can exclude: Kromě Toma tam nikdo nebyl.",
   "I can mark an ending: Nakonec se mu to podařilo; Konečně jsme se dostali do Kalifornie."
  ],
  "words": [
   [
    "vedle",
    "next to, in addition to",
    "prep"
   ],
   [
    "kromě",
    "except, besides",
    "prep"
   ],
   [
    "nakonec",
    "in the end",
    "adv"
   ],
   [
    "konečně",
    "at last",
    "adv"
   ],
   [
    "především",
    "above all",
    "adv"
   ],
   [
    "podařilo",
    "succeeded",
    "verb"
   ],
   [
    "angličtiny",
    "English (genitive)",
    "n"
   ],
   [
    "francouzsky",
    "in French",
    "adv"
   ],
   [
    "nikdo",
    "nobody",
    "pron"
   ],
   [
    "dostali",
    "got, reached",
    "verb"
   ],
   [
    "Kalifornie",
    "California",
    "n"
   ],
   [
    "prezidentem",
    "as president",
    "n"
   ],
   [
    "rozumím",
    "I understand",
    "verb"
   ]
  ],
  "grammar": {
   "title": "Adding, excluding and marking the end",
   "summary": "Kromě Toma tam nikdo nebyl means “No one was there but Tom”.",
   "body": [
    "**Vedle** and **kromě** both take a noun in the genitive. **Vedle** adds: **Vedle angličtiny se učím i francouzsky.** (“I study French in addition to English.”). **Kromě** excludes: **Kromě Toma tam nikdo nebyl.** (“No one was there but Tom.”), **Všichni něco dostali, kromě Toma.** (“Everyone got something except Tom.”), **Líbí se nám vaše šaty, kromě bot.** (“We like your clothes, except for your boots.”).",
    "**Nakonec** (“in the end”) and **konečně** (“at last”) mark the end of a sequence. **Nakonec se mu to podařilo.** (“He finally succeeded.”), **Nakonec jsme se s Tomem vzali.** (“Tom and I ended up getting married.”), **Konečně jsme se dostali do Kalifornie.** (“At last, we reached California.”), **Konečně se stal prezidentem IBM.** (“He finally became the president of IBM.”).",
    "**Konečně** can also express relief at a present moment: **Konečně rozumím, co říkáte.** (“At last I understand what you are saying.”). To put the main point first, use **především**: **A především nelži.** (“Above all, don’t tell a lie.”)."
   ],
   "ex": [
    [
     "Vedle angličtiny se učím i francouzsky.",
     "I study French in addition to English."
    ],
    [
     "Kromě Toma tam nikdo nebyl.",
     "No one was there but Tom."
    ],
    [
     "Nakonec se mu to podařilo.",
     "He finally succeeded."
    ],
    [
     "Konečně jsme se dostali do Kalifornie.",
     "At last, we reached California."
    ],
    [
     "Konečně rozumím, co říkáte.",
     "At last I understand what you are saying."
    ],
    [
     "A především nelži.",
     "Above all, don't tell a lie."
    ]
   ],
   "drills": [
    [
     "Say in Czech: I study French in addition to English.",
     [
      "Vedle angličtiny se učím i francouzsky."
     ]
    ],
    [
     "Say in Czech: No one was there but Tom.",
     [
      "Kromě Toma tam nikdo nebyl."
     ]
    ],
    [
     "Say in Czech: He finally succeeded.",
     [
      "Nakonec se mu to podařilo."
     ]
    ],
    [
     "Say in Czech: At last, we reached California.",
     [
      "Konečně jsme se dostali do Kalifornie."
     ]
    ],
    [
     "Say in Czech: At last I understand what you are saying.",
     [
      "Konečně rozumím, co říkáte."
     ]
    ],
    [
     "Say in Czech: Above all, don’t tell a lie.",
     [
      "A především nelži."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Nakonec",
   "lines": [
    [
     "A",
     "Vedle angličtiny se učím i francouzsky.",
     "I study French in addition to English."
    ],
    [
     "B",
     "Kromě Toma tam nikdo nebyl.",
     "No one was there but Tom."
    ],
    [
     "A",
     "Nakonec se mu to podařilo.",
     "He finally succeeded."
    ],
    [
     "B",
     "Konečně jsme se dostali do Kalifornie.",
     "At last, we reached California."
    ],
    [
     "A",
     "Nakonec jsme se s Tomem vzali.",
     "Tom and I ended up getting married."
    ],
    [
     "B",
     "Konečně rozumím, co říkáte.",
     "At last I understand what you are saying."
    ],
    [
     "A",
     "A především nelži.",
     "Above all, don't tell a lie."
    ],
    [
     "B",
     "Konečně se stal prezidentem IBM.",
     "He finally became the president of IBM."
    ]
   ],
   "qs": [
    {
     "q": "What does A study besides English?",
     "a": [
      "french"
     ]
    },
    {
     "q": "Where did they finally arrive?",
     "a": [
      "california"
     ]
    }
   ]
  },
  "text": {
   "title": "Konečně",
   "kind": "Story",
   "paras": [
    [
     "Vedle angličtiny se učím i francouzsky. Kromě Toma tam nikdo nebyl.",
     "I study French in addition to English. No one was there but Tom."
    ],
    [
     "Nakonec se mu to podařilo. Konečně jsme se dostali do Kalifornie.",
     "He finally succeeded. At last, we reached California."
    ],
    [
     "Konečně rozumím, co říkáte. A především nelži.",
     "At last I understand what you are saying. Above all, don't tell a lie."
    ]
   ],
   "qs": [
    {
     "q": "Who was the only one there?",
     "a": [
      "tom"
     ]
    },
    {
     "q": "Where did they finally get?",
     "a": [
      "california"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words in Czech about a long effort that ended well. Use vedle or kromě to add or exclude something, nakonec and konečně to mark the end, and finish with a piece of advice using především.",
   "sub": "Vedle or kromě once, nakonec and konečně once each, and a closing sentence with především.",
   "use": [
    "nakonec",
    "konečně",
    "kromě"
   ],
   "model": [
    "Před pěti lety se můj bratr rozhodl, že bude pracovat jako lékař ve Vídni. Vedle práce v nemocnici se proto každý večer učil německy. Kromě mě nikdo nevěřil, že to dokáže. První zkoušku neudělal, druhou také ne, a dokonce i rodiče mu říkali, aby toho nechal. On se však nevzdal a změnil způsob učení. Každý den mluvil hodinu s kolegyní z Rakouska a všechna nová slova si zapisoval. Nakonec se mu to podařilo a loni na jaře zkoušku udělal. Potom ještě půl roku čekal na potřebné dokumenty. V září jsme ho konečně odvezli do Vídně, kde teď pracuje v dětské nemocnici. Když se ho mladší kolegové ptají na radu, odpovídá vždycky stejně: učte se každý den, nebojte se chyb a především se nikdy nevzdávejte.",
    "Each marker has its role: vedle adds, kromě excludes, nakonec and konečně close the sequence, and především ends with advice."
   ]
  }
 }
]);
