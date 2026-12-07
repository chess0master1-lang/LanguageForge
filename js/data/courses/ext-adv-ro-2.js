import { advBlock } from './_adv.js';

// Romanian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RO_2 = advBlock('ro', 34, [
 {
  "level": "A1",
  "title": "Nu, nimeni, nimic, nici: saying no",
  "goal": "Say no with nu, and say “no one”, “nothing” and “neither” with nimeni, nimic and nici.",
  "can": [
   "I can say what I do not want or like: Nu vreau să lucrez; Nu-mi place asta.",
   "I can say that no one or nothing does something: Nimeni nu m-a învățat; Nimic nu este decis încă.",
   "I can say “neither do I”: Nici eu nu sunt sigur de asta."
  ],
  "words": [
   [
    "nimeni",
    "no one, nobody",
    "pron"
   ],
   [
    "nimic",
    "nothing",
    "pron"
   ],
   [
    "nici",
    "neither, nor, not even",
    "adv"
   ],
   [
    "decis",
    "decided",
    "adj"
   ],
   [
    "învățat",
    "taught",
    "verb"
   ],
   [
    "crede",
    "to believe",
    "verb"
   ],
   [
    "sigur",
    "sure",
    "adj"
   ],
   [
    "lucrez",
    "I work",
    "verb"
   ],
   [
    "mănânc",
    "I eat",
    "verb"
   ],
   [
    "adevărat",
    "true",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Saying no: nu, nimeni, nimic, nici",
   "summary": "Nu vreau să lucrez means “I don’t want to work”, and Nimeni nu m-a învățat means “Nobody taught me”.",
   "body": [
    "Put **nu** before the verb to say no: **Nu vreau să lucrez.** (“I don’t want to work.”), **Nu vreau să mănânc asta.** (“I don’t want to eat that.”), **Nu-mi place asta.** (“I don’t like that.”).",
    "**Nimeni** (“no one”) and **nimic** (“nothing”) stand at the front of the sentence, and the verb still keeps its **nu**: **Nimeni nu m-a învățat.** (“Nobody taught me.”), **Nimeni nu mă va crede.** (“No one will believe me.”), **Nimic nu este decis încă.** (“Nothing is decided yet.”), **Nimic din asta nu era adevărat.** (“None of that was true.”).",
    "**Nici** means “neither” or “not even”: **Nici eu.** (“Me neither.”), **Nici eu nu sunt sigur de asta.** (“I’m not sure of it either.”), **Nici Tom nu ne place.** (“Tom doesn’t like us either.”). In the exclamation **Nici o problemă!** (“No problem!”) it means “not a single”."
   ],
   "ex": [
    [
     "Nu vreau să lucrez.",
     "I don't want to work."
    ],
    [
     "Nu-mi place asta.",
     "I don't like that."
    ],
    [
     "Nimeni nu m-a învățat.",
     "Nobody taught me."
    ],
    [
     "Nimeni nu mă va crede.",
     "No one will believe me."
    ],
    [
     "Nimic nu este decis încă.",
     "Nothing is decided yet."
    ],
    [
     "Nici eu nu sunt sigur de asta.",
     "I'm not sure of it either."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: I don’t want to work.",
     [
      "Nu vreau să lucrez."
     ]
    ],
    [
     "Say in Romanian: I don’t like that.",
     [
      "Nu-mi place asta."
     ]
    ],
    [
     "Say in Romanian: Nobody taught me.",
     [
      "Nimeni nu m-a învățat."
     ]
    ],
    [
     "Say in Romanian: No one will believe me.",
     [
      "Nimeni nu mă va crede."
     ]
    ],
    [
     "Say in Romanian: Nothing is decided yet.",
     [
      "Nimic nu este decis încă."
     ]
    ],
    [
     "Say in Romanian: I’m not sure of it either.",
     [
      "Nici eu nu sunt sigur de asta."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Nu, nimeni, nimic",
   "lines": [
    [
     "A",
     "Vrei să mergi cu mine?",
     "Do you want to go with me?"
    ],
    [
     "B",
     "Nu vreau să lucrez.",
     "I don't want to work."
    ],
    [
     "A",
     "Nimeni nu mă va crede.",
     "No one will believe me."
    ],
    [
     "B",
     "Nici eu nu sunt sigur de asta.",
     "I'm not sure of it either."
    ],
    [
     "A",
     "Nimeni nu m-a învățat.",
     "Nobody taught me."
    ],
    [
     "B",
     "Nu-mi place asta.",
     "I don't like that."
    ],
    [
     "A",
     "Nimic nu este decis încă.",
     "Nothing is decided yet."
    ],
    [
     "B",
     "Nici o problemă!",
     "No problem!"
    ]
   ],
   "qs": [
    {
     "q": "What does B not want to do?",
     "a": [
      "work"
     ]
    },
    {
     "q": "What is not decided yet?",
     "a": [
      "nothing",
      "anything"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short negative sentences in Romanian: say what you do not want or like, that nobody taught you something, that nothing is decided and that you are not sure either. Use nu, nimeni and nimic at least once each.",
   "sub": "Each sentence is negative; nimeni and nimic stand first and the verb keeps nu.",
   "use": [
    "nimeni",
    "nimic",
    "nici"
   ],
   "model": [
    "Nu vreau să lucrez. Nu-mi place asta. Nimeni nu m-a învățat. Nimic nu este decis încă. Nici eu nu sunt sigur de asta.",
    "Every sentence is negative; nimeni and nimic open their sentences and the verb keeps nu."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Telefon, mesaj, număr: phone and messages",
  "goal": "Talk about phone calls, numbers and messages: say that you called, ask for a number, and report a message.",
  "can": [
   "I can say I called someone: L-am sunat azi dimineață.",
   "I can ask Care e numărul tău de telefon? and Pot folosi telefonul tău?",
   "I can report a message: E un mesaj pentru tine; Nu am primit niciun mesaj ieri."
  ],
  "words": [
   [
    "telefon",
    "phone",
    "n"
   ],
   [
    "număr",
    "number",
    "n"
   ],
   [
    "mesaj",
    "message",
    "n"
   ],
   [
    "a suna",
    "to call, to ring",
    "verb"
   ],
   [
    "am sunat",
    "I called",
    "verb"
   ],
   [
    "a primit",
    "received",
    "verb"
   ],
   [
    "niciun",
    "no, not a single",
    "det"
   ],
   [
    "a folosi",
    "to use",
    "verb"
   ],
   [
    "dimineață",
    "morning",
    "n"
   ],
   [
    "oră",
    "hour, time",
    "n"
   ],
   [
    "a răspuns",
    "answered",
    "verb"
   ],
   [
    "nou",
    "new",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Phone calls, numbers and messages",
   "summary": "L-am sunat azi dimineață means “I called him this morning”.",
   "body": [
    "To say you called someone, use **a suna** in the past with a pronoun in front: **L-am sunat azi dimineață.** (“I called him this morning.”), **L-ai sunat?** (“Did you telephone him?”), **El m-a sunat.** (“He has phoned me.”). To pass a message on: **Spune-i doar că am sunat.** (“Just tell him I called.”).",
    "To ask about the phone, use the question words you know: **Care e numărul tău de telefon?** (“What is your phone number?”), **La ce oră a sunat Tom?** (“What time did Tom call?”), **Pot folosi telefonul tău?** (“May I use your phone?”). To ask for a number, **Dă-mi numărul.** (“Give me the number.”).",
    "A message is **un mesaj**: **E un mesaj pentru tine.** (“There’s a message for you.”). “No message” is **niciun mesaj** and the verb is negative: **Ieri nu am primit niciun mesaj.** and **Nu am primit niciun mesaj ieri.** both mean “I didn’t get any messages yesterday”; the time word can open or close the sentence."
   ],
   "ex": [
    [
     "L-am sunat azi dimineață.",
     "I called him this morning."
    ],
    [
     "El m-a sunat.",
     "He has phoned me."
    ],
    [
     "Spune-i doar că am sunat.",
     "Just tell him I called."
    ],
    [
     "Care e numărul tău de telefon?",
     "What is your phone number?"
    ],
    [
     "Pot folosi telefonul tău?",
     "May I use your phone?"
    ],
    [
     "Nu am primit niciun mesaj ieri.",
     "I didn't get any messages yesterday."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: I called him this morning.",
     [
      "L-am sunat azi dimineață."
     ]
    ],
    [
     "Say in Romanian: He has phoned me.",
     [
      "El m-a sunat."
     ]
    ],
    [
     "Say in Romanian: What is your phone number?",
     [
      "Care e numărul tău de telefon?"
     ]
    ],
    [
     "Say in Romanian: May I use your phone?",
     [
      "Pot folosi telefonul tău?"
     ]
    ],
    [
     "Say in Romanian: There’s a message for you.",
     [
      "E un mesaj pentru tine."
     ]
    ],
    [
     "Say in Romanian: I didn’t get any messages yesterday.",
     [
      "Nu am primit niciun mesaj ieri.",
      "Ieri nu am primit niciun mesaj."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "La telefon",
   "lines": [
    [
     "A",
     "Pot folosi telefonul tău?",
     "May I use your phone?"
    ],
    [
     "B",
     "Tom nu știe unde este telefonul lui.",
     "Tom doesn't know where his phone is."
    ],
    [
     "A",
     "La ce oră a sunat Tom?",
     "What time did Tom call?"
    ],
    [
     "B",
     "L-am sunat azi dimineață.",
     "I called him this morning."
    ],
    [
     "A",
     "E un mesaj pentru tine.",
     "There's a message for you."
    ],
    [
     "B",
     "Nu am primit niciun mesaj ieri.",
     "I didn't get any messages yesterday."
    ],
    [
     "A",
     "Spune-i doar că am sunat.",
     "Just tell him I called."
    ],
    [
     "B",
     "El m-a sunat.",
     "He has phoned me."
    ]
   ],
   "qs": [
    {
     "q": "When did B call him?",
     "a": [
      "this morning"
     ]
    },
    {
     "q": "What is there for B?",
     "a": [
      "a message"
     ]
    }
   ]
  },
  "text": {
   "title": "Un telefon nou",
   "kind": "Story",
   "paras": [
    [
     "Am un telefon nou. Care e numărul tău de telefon?",
     "I've got a new phone. What is your phone number?"
    ],
    [
     "L-am sunat azi dimineață. La ce oră a sunat Tom?",
     "I called him this morning. What time did Tom call?"
    ],
    [
     "E un mesaj pentru tine. Nu am primit niciun mesaj ieri.",
     "There's a message for you. I didn't get any messages yesterday."
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker have?",
     "a": [
      "a new phone"
     ]
    },
    {
     "q": "What did the speaker not get yesterday?",
     "a": [
      "any message",
      "a message"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Romanian about phone calls: say that you have a new phone, ask for someone’s number, say that you called someone this morning and that you got no message yesterday.",
   "sub": "Includes a past-tense call (L-am sunat), a question about the number, and niciun mesaj with a negative verb.",
   "use": [
    "telefon",
    "număr",
    "mesaj"
   ],
   "model": [
    "Am un telefon nou. Care e numărul tău de telefon? L-am sunat azi dimineață. Spune-i doar că am sunat. Nu am primit niciun mesaj ieri.",
    "The sentences cover the new phone, the number question, the past-tense call and the missing message."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and formal register: tu and dumneavoastră",
  "goal": "Choose between informal te / ai / ta and formal vă / ați / dumneavoastră when speaking to one person.",
  "can": [
   "I can say Îmi pare bine să te cunosc! to a friend and Îmi pare bine să vă cunosc! to a stranger.",
   "I can match verbs: ai / ați, ai dreptate / aveți dreptate.",
   "I can use tău or dumneavoastră after a noun."
  ],
  "words": [
   [
    "te",
    "you (informal object)",
    "pron"
   ],
   [
    "vă",
    "you (formal or plural object)",
    "pron"
   ],
   [
    "ai",
    "you have (informal)",
    "verb"
   ],
   [
    "ați",
    "you have (formal, past)",
    "verb"
   ],
   [
    "aveți",
    "you have (formal)",
    "verb"
   ],
   [
    "dumneavoastră",
    "you, your (formal)",
    "pron"
   ],
   [
    "dreptate",
    "right, justice",
    "n"
   ],
   [
    "cunosc",
    "I know (a person)",
    "verb"
   ],
   [
    "observat",
    "noticed",
    "verb"
   ],
   [
    "vocabularul",
    "the vocabulary",
    "n"
   ],
   [
    "limitat",
    "limited",
    "adj"
   ],
   [
    "domnule",
    "sir",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: te and vă, tu and dumneavoastră",
   "summary": "Îmi pare bine să te cunosc! and Îmi pare bine să vă cunosc! both mean “Nice to meet you”: te is informal, vă formal.",
   "body": [
    "Romanian has an informal “you” (**tu**) and a formal “you” (**dumneavoastră**, with the verb in the plural). The corpus gives exact pairs. The object pronoun is **te** or **vă**: **Îmi pare bine să te cunosc!** and **Îmi pare bine să vă cunosc!** (“Nice to meet you.”), **Trebuie să îți spun totul?** and **Trebuie să vă spun totul?** (“Do I have to tell you everything?”).",
    "The verb has its own forms. **Când ai observat asta?** and **Când ați observat asta?** (“When did you notice that?”), **De fapt, ai dreptate.** and **De fapt, aveți dreptate.** (“You’re actually right.”), **Îți mulțumesc că ai venit!** and **Vă mulțumesc că ați venit!** (“Thanks for coming!”). After a noun, “your” is **tău** or **dumneavoastră**: **Vocabularul tău este prea limitat.** and **Vocabularul dumneavoastră este prea limitat.** (“Your vocabulary is too small.”).",
    "The formal plural form can address one person, as the singular adjectives show: **Ați fost obosit.** and **Ați fost obosită.** (“You were tired.”, to a man and to a woman), **Sunteți crud.** (“You’re cruel.”), and **Scuzați-mă, care e numele dumneavoastră?** (“Excuse me, what is your name?”). Use te / ai / tău with a friend and vă / ați / dumneavoastră with a stranger."
   ],
   "ex": [
    [
     "Îmi pare bine să te cunosc!",
     "Nice to meet you."
    ],
    [
     "Îmi pare bine să vă cunosc!",
     "Nice to meet you."
    ],
    [
     "Când ai observat asta?",
     "When did you notice that?"
    ],
    [
     "Când ați observat asta?",
     "When did you notice that?"
    ],
    [
     "De fapt, ai dreptate.",
     "You're actually right."
    ],
    [
     "De fapt, aveți dreptate.",
     "You're actually right."
    ]
   ],
   "drills": [
    [
     "Say in Romanian, to a friend: Nice to meet you.",
     [
      "Îmi pare bine să te cunosc!"
     ]
    ],
    [
     "Say in Romanian, to a stranger: Nice to meet you.",
     [
      "Îmi pare bine să vă cunosc!"
     ]
    ],
    [
     "Say in Romanian, to a friend: When did you notice that?",
     [
      "Când ai observat asta?"
     ]
    ],
    [
     "Say in Romanian, to a stranger: When did you notice that?",
     [
      "Când ați observat asta?"
     ]
    ],
    [
     "Say in Romanian, to a friend: You’re actually right.",
     [
      "De fapt, ai dreptate."
     ]
    ],
    [
     "Say in Romanian, to a stranger: You’re actually right.",
     [
      "De fapt, aveți dreptate."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Tu sau dumneavoastră?",
   "lines": [
    [
     "A",
     "Îmi pare bine să vă cunosc!",
     "Nice to meet you."
    ],
    [
     "B",
     "Îmi pare bine să te cunosc!",
     "Nice to meet you."
    ],
    [
     "A",
     "Când ați observat asta?",
     "When did you notice that?"
    ],
    [
     "B",
     "Când ai observat asta?",
     "When did you notice that?"
    ],
    [
     "A",
     "De fapt, aveți dreptate.",
     "You're actually right."
    ],
    [
     "B",
     "De fapt, ai dreptate.",
     "You're actually right."
    ],
    [
     "A",
     "Vă mulțumesc că ați venit!",
     "Thanks for coming!"
    ],
    [
     "B",
     "Îți mulțumesc că ai venit!",
     "Thanks for coming!"
    ]
   ],
   "qs": [
    {
     "q": "Which form does A use throughout?",
     "a": [
      "vă",
      "dumneavoastră",
      "formal"
     ]
    },
    {
     "q": "What does B thank A for?",
     "a": [
      "coming"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet a classmate of your own age for the first time and want to say it is nice to meet him or her. Use the informal form.",
    "criteria": [
     "Uses te, not vă",
     "Says îmi pare bine",
     "Writes a complete short sentence"
    ],
    "model": [
     "Îmi pare bine să te cunosc!",
     "Nice to meet you."
    ],
    "evidence": [
     "Îmi pare bine să te cunosc!",
     "Nice to meet you."
    ]
   },
   {
    "prompt": "You meet an older stranger at a meeting for the first time and want to say it is nice to meet him or her. Use the formal form.",
    "criteria": [
     "Uses vă, not te",
     "Says îmi pare bine",
     "Writes a complete short sentence"
    ],
    "model": [
     "Îmi pare bine să vă cunosc!",
     "Nice to meet you."
    ],
    "evidence": [
     "Îmi pare bine să vă cunosc!",
     "Nice to meet you."
    ]
   },
   {
    "prompt": "You want to ask a stranger when he or she noticed something. Use the formal verb form.",
    "criteria": [
     "Uses ați, not ai",
     "Starts with când",
     "Phrases it as a question"
    ],
    "model": [
     "Când ați observat asta?",
     "When did you notice that?"
    ],
    "evidence": [
     "Când ați observat asta?",
     "When did you notice that?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite register: vă rog, ați putea, aș dori",
  "goal": "Make polite requests to one person with vă rog, ați putea and aș dori, and recognise the informal te rog forms.",
  "can": [
   "I can ask politely: Aș dori o cafea, vă rog.",
   "I can ask for something to be done: Ați putea vorbi mai încet?",
   "I can make the informal request: Vreau niște cafea, te rog; Vorbește mai tare, te rog."
  ],
  "words": [
   [
    "te rog",
    "please (informal)",
    "phrase"
   ],
   [
    "ați putea",
    "could you (formal)",
    "verb"
   ],
   [
    "puteți",
    "you can (formal)",
    "verb"
   ],
   [
    "poți",
    "you can (informal)",
    "verb"
   ],
   [
    "aș dori",
    "I would like",
    "verb"
   ],
   [
    "mai încet",
    "more slowly",
    "adv"
   ],
   [
    "mai tare",
    "louder",
    "adv"
   ],
   [
    "scuzați",
    "excuse (formal)",
    "verb"
   ],
   [
    "imediat",
    "right away",
    "adv"
   ],
   [
    "atent",
    "attentive",
    "adj"
   ],
   [
    "a scrie",
    "to write",
    "verb"
   ],
   [
    "înghețată",
    "ice cream",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: polite requests with vă rog and ați putea",
   "summary": "Aș dori o cafea, vă rog is the polite order, while Vreau niște cafea, te rog is the informal one.",
   "body": [
    "The informal request uses **te rog** after or before what you ask: **Vreau niște cafea, te rog.** (“I want some coffee, please.”), **Vorbește mai tare, te rog.** (“Could you speak a little louder please?”), **Închide ușa, te rog.** (“Close the door, please.”). The formal request uses **vă rog**: **Aș dori o cafea, vă rog.** (“I would like a cup of coffee, please.”), **Vorbiți puțin mai tare vă rog.** (same meaning), **Vin roșu, vă rog.** (“Red wine, please.”), **Așteptați cinci minute, vă rog.**.",
    "Questions use **poți** for the informal and **puteți** for the formal: **Poți fi te rog atentă?** and **Puteți fi atent, vă rog?** both mean “Can you pay attention, please?” The conditional **ați putea** makes the request still more polite: **Ați putea vorbi mai încet?** (“Could you speak a bit more slowly?”), **Ați putea scrie asta?** (“Could you write that down?”), **Ați mai vrea puțină înghețată?** (“Would you like some more ice cream?”).",
    "Attention words are also formal: **Scuzați!** (“Excuse me!”), **Scuzați-mă, care e numele dumneavoastră?** (“Excuse me, what is your name?”), **Imediat, domnule.** (“Coming right up, sir.”). The informal question is **Spune-mi cum te cheamă, te rog.** (“What’s your name, please?”)."
   ],
   "ex": [
    [
     "Vreau niște cafea, te rog.",
     "I want some coffee, please."
    ],
    [
     "Aș dori o cafea, vă rog.",
     "I would like a cup of coffee, please."
    ],
    [
     "Poți fi te rog atentă?",
     "Can you pay attention, please?"
    ],
    [
     "Puteți fi atent, vă rog?",
     "Can you pay attention, please?"
    ],
    [
     "Ați putea vorbi mai încet?",
     "Could you speak a bit more slowly?"
    ],
    [
     "Vorbește mai tare, te rog.",
     "Could you speak a little louder please?"
    ]
   ],
   "drills": [
    [
     "Say in Romanian, politely: I would like a cup of coffee, please.",
     [
      "Aș dori o cafea, vă rog."
     ]
    ],
    [
     "Say in Romanian, informally: I want some coffee, please.",
     [
      "Vreau niște cafea, te rog."
     ]
    ],
    [
     "Say in Romanian, informally: Can you pay attention, please?",
     [
      "Poți fi te rog atentă?"
     ]
    ],
    [
     "Say in Romanian, formally: Can you pay attention, please?",
     [
      "Puteți fi atent, vă rog?"
     ]
    ],
    [
     "Say in Romanian, formally: Could you speak a bit more slowly?",
     [
      "Ați putea vorbi mai încet?"
     ]
    ],
    [
     "Say in Romanian, informally: Could you speak a little louder please?",
     [
      "Vorbește mai tare, te rog."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Vă rog",
   "lines": [
    [
     "A",
     "Scuzați!",
     "Excuse me!"
    ],
    [
     "B",
     "Imediat, domnule.",
     "Coming right up, sir."
    ],
    [
     "A",
     "Aș dori o cafea, vă rog.",
     "I would like a cup of coffee, please."
    ],
    [
     "B",
     "Ați mai vrea puțină înghețată?",
     "Would you like some more ice cream?"
    ],
    [
     "A",
     "Ați putea vorbi mai încet?",
     "Could you speak a bit more slowly?"
    ],
    [
     "B",
     "Ați putea scrie asta?",
     "Could you write that down?"
    ],
    [
     "A",
     "Vin roșu, vă rog.",
     "Red wine, please."
    ],
    [
     "B",
     "Așteptați cinci minute, vă rog.",
     "Wait five minutes, please."
    ]
   ],
   "qs": [
    {
     "q": "What does A order?",
     "a": [
      "coffee",
      "a cup of coffee"
     ]
    },
    {
     "q": "How does B address A at the start?",
     "a": [
      "sir",
      "domnule"
     ]
    }
   ]
  },
  "text": {
   "title": "Ați putea?",
   "kind": "Story",
   "paras": [
    [
     "Scuzați! Imediat, domnule.",
     "Excuse me! Coming right up, sir."
    ],
    [
     "Aș dori o cafea, vă rog. Ați putea vorbi mai încet?",
     "I would like a cup of coffee, please. Could you speak a bit more slowly?"
    ],
    [
     "Vorbește mai tare, te rog. Închide ușa, te rog.",
     "Could you speak a little louder please? Close the door, please."
    ]
   ],
   "qs": [
    {
     "q": "Which phrase does the customer use to order?",
     "a": [
      "aș dori",
      "vă rog"
     ]
    },
    {
     "q": "Which paragraph uses the informal te rog?",
     "a": [
      "the last"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write what you say, politely, during a visit to a café (100–130 words in Romanian): call the waiter, order a drink with aș dori and vă rog, and ask the waiter politely to speak more slowly or to write something down.",
   "sub": "Uses the formal forms: aș dori, vă rog and ați putea, with no te rog.",
   "use": [
    "aș dori",
    "ați putea"
   ],
   "model": [
    "Bună ziua! Scuzați-mă, masa de lângă fereastră este liberă? Mulțumesc. Aș dori să văd meniul, vă rog. Îmi pare rău, nu am înțeles tot ce ați spus, pentru că învăț limba română de puțin timp. Ați putea vorbi puțin mai încet, vă rog? Acum am înțeles, vă mulțumesc. Aș dori o cafea cu lapte, fără zahăr, și un pahar cu apă rece. Prietena mea ajunge în zece minute și ar dori un ceai. Ce prăjitură ne recomandați? Numele acesta este nou pentru mine. Ați putea să-l scrieți pe o bucată de hârtie, vă rog? Sună foarte bine, aș dori două, vă rog. La sfârșit, ați putea să ne aduceți nota de plată? Aș vrea să plătesc cu cardul, dacă se poate. Vă mulțumesc pentru răbdare!",
    "One side of a whole café visit; every request uses the formal vă rog, aș dori or ați putea."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a café and want to order a cup of coffee from the waiter. Ask politely.",
    "criteria": [
     "Uses aș dori, not vreau",
     "Ends with vă rog",
     "Names the coffee (o cafea)"
    ],
    "model": [
     "Aș dori o cafea, vă rog.",
     "I would like a cup of coffee, please."
    ],
    "evidence": [
     "Aș dori o cafea, vă rog.",
     "I would like a cup of coffee, please."
    ]
   },
   {
    "prompt": "A friend of your own age is making coffee and you want some. Ask informally.",
    "criteria": [
     "Uses vreau and te rog, not vă rog",
     "Names the coffee (cafea)",
     "Writes a complete short sentence"
    ],
    "model": [
     "Vreau niște cafea, te rog.",
     "I want some coffee, please."
    ],
    "evidence": [
     "Vreau niște cafea, te rog.",
     "I want some coffee, please."
    ]
   },
   {
    "prompt": "A stranger speaks quickly and you want to ask politely if he or she could speak more slowly.",
    "criteria": [
     "Uses ați putea",
     "Includes mai încet",
     "Phrases it as a question"
    ],
    "model": [
     "Ați putea vorbi mai încet?",
     "Could you speak a bit more slowly?"
    ],
    "evidence": [
     "Ați putea scrie asta?",
     "Could you write that down?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "În primul rând, în plus, în sfârșit: ordering points",
  "goal": "Order an argument with în primul rând, în al doilea rând, în plus, cu alte cuvinte and în sfârșit.",
  "can": [
   "I can list points: În primul rând, nu am bani. În al doilea rând, nu am timp.",
   "I can add one: Vremea era rece. În plus, a plouat mult.",
   "I can restate and close: Cu alte cuvinte …; În sfârșit …"
  ],
  "words": [
   [
    "în primul rând",
    "first of all",
    "phrase"
   ],
   [
    "în al doilea rând",
    "second",
    "phrase"
   ],
   [
    "în plus",
    "furthermore",
    "phrase"
   ],
   [
    "cu alte cuvinte",
    "in other words",
    "phrase"
   ],
   [
    "în sfârșit",
    "finally",
    "phrase"
   ],
   [
    "de asemenea",
    "also, likewise",
    "phrase"
   ],
   [
    "ospitalitate",
    "hospitality",
    "n"
   ],
   [
    "comoara",
    "the treasure",
    "n"
   ],
   [
    "adevărata",
    "the real",
    "adj"
   ],
   [
    "față",
    "face",
    "n"
   ],
   [
    "a plouat",
    "it rained",
    "verb"
   ],
   [
    "timp",
    "time",
    "n"
   ],
   [
    "bani",
    "money",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ordering points: în primul rând, în plus, în sfârșit",
   "summary": "În primul rând, nu am bani. În al doilea rând, nu am timp. lists two points in order.",
   "body": [
    "Open a list with **în primul rând** and continue with **în al doilea rând**: **În primul rând, nu am bani. În al doilea rând, nu am timp.** (“First, I don’t have any money. Second, I don’t have time.”). It also opens a polite statement: **În primul rând, vreau să vă mulțumesc pentru ospitalitate.** (“First of all, I would like to thank you for your hospitality.”).",
    "Add a point with **în plus**: **Vremea era rece. În plus, a plouat mult.** (“The weather was cold. Furthermore, it rained a lot.”). Restate with **cu alte cuvinte**: **Cu alte cuvinte, ești proastă.** (“In other words, you’re stupid.”). **De asemenea** adds the same kind of thing: **De asemenea, predau și cursuri de portugheză braziliană.** (“I also teach Brazilian Portuguese classes.”).",
    "Close with **în sfârșit**, which may stand at the start, in the middle or at the end: **În sfârșit, și-a arătat adevărata față.** (“He finally showed his true colours.”), **Comoara este în sfârșit în mâinile mele.** (“The treasure is finally in my hands!”), **Mă bucur să fiu în sfârșit acasă.** (“I’m glad to be home at last.”)."
   ],
   "ex": [
    [
     "În primul rând, nu am bani. În al doilea rând, nu am timp.",
     "First, I don't have any money. Second, I don't have the time."
    ],
    [
     "Vremea era rece. În plus, a plouat mult.",
     "The weather was cold. Furthermore, it rained a lot."
    ],
    [
     "Cu alte cuvinte, ești proastă.",
     "In other words, you're stupid."
    ],
    [
     "În sfârșit, și-a arătat adevărata față.",
     "He finally showed his true colours."
    ],
    [
     "Comoara este în sfârșit în mâinile mele.",
     "The treasure is finally in my hands!"
    ],
    [
     "Mă bucur să fiu în sfârșit acasă.",
     "I'm glad to be home at last."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: First, I don’t have any money. Second, I don’t have time.",
     [
      "În primul rând, nu am bani. În al doilea rând, nu am timp."
     ]
    ],
    [
     "Say in Romanian: The weather was cold. Furthermore, it rained a lot.",
     [
      "Vremea era rece. În plus, a plouat mult."
     ]
    ],
    [
     "Say in Romanian: In other words, you’re stupid.",
     [
      "Cu alte cuvinte, ești proastă."
     ]
    ],
    [
     "Say in Romanian: He finally showed his true colours.",
     [
      "În sfârșit, și-a arătat adevărata față."
     ]
    ],
    [
     "Say in Romanian: The treasure is finally in my hands!",
     [
      "Comoara este în sfârșit în mâinile mele."
     ]
    ],
    [
     "Say in Romanian: I’m glad to be home at last.",
     [
      "Mă bucur să fiu în sfârșit acasă."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "În primul rând",
   "lines": [
    [
     "A",
     "În primul rând, vreau să vă mulțumesc pentru ospitalitate.",
     "First of all, I would like to thank you for your hospitality."
    ],
    [
     "B",
     "Vremea era rece. În plus, a plouat mult.",
     "The weather was cold. Furthermore, it rained a lot."
    ],
    [
     "A",
     "Cu alte cuvinte, ești proastă.",
     "In other words, you're stupid."
    ],
    [
     "B",
     "De asemenea, predau și cursuri de portugheză braziliană.",
     "I also teach Brazilian Portuguese classes."
    ],
    [
     "A",
     "În sfârșit, și-a arătat adevărata față.",
     "He finally showed his true colours."
    ],
    [
     "B",
     "Comoara este în sfârșit în mâinile mele.",
     "The treasure is finally in my hands!"
    ]
   ],
   "qs": [
    {
     "q": "What does A thank B for?",
     "a": [
      "hospitality"
     ]
    },
    {
     "q": "What was the weather like?",
     "a": [
      "cold and rainy",
      "cold"
     ]
    }
   ]
  },
  "text": {
   "title": "În sfârșit",
   "kind": "Story",
   "paras": [
    [
     "În primul rând, nu am bani. În al doilea rând, nu am timp.",
     "First, I don't have any money. Second, I don't have the time."
    ],
    [
     "Vremea era rece. În plus, a plouat mult.",
     "The weather was cold. Furthermore, it rained a lot."
    ],
    [
     "În sfârșit, și-a arătat adevărata față. Mă bucur să fiu în sfârșit acasă.",
     "He finally showed his true colours. I'm glad to be home at last."
    ]
   ],
   "qs": [
    {
     "q": "What are the two reasons in the first paragraph?",
     "a": [
      "no money and no time"
     ]
    },
    {
     "q": "What did the weather do in addition to being cold?",
     "a": [
      "rained a lot",
      "it rained"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a text of 120–150 words in Romanian, for example about a decision you made, in which you give two reasons in order, add a further point, restate it and close with a relieved sentence. Use în primul rând, în al doilea rând, în plus and în sfârșit.",
   "sub": "The two reasons are ordered, the further point is marked with în plus, and the closing sentence uses în sfârșit.",
   "use": [
    "în plus",
    "în sfârșit",
    "în primul rând"
   ],
   "model": [
    "Prietenii mei m-au întrebat de ce nu am mers cu ei la munte săptămâna trecută. Decizia nu a fost ușoară, dar am avut motive serioase. În primul rând, nu aveam destui bani: tocmai plătisem chiria, iar hotelul pe care îl aleseseră era foarte scump. În al doilea rând, nu aveam timp, deoarece trebuia să termin un proiect important până luni dimineață. În plus, vremea era rece și se anunța ploaie pentru toată săptămâna, așa că nu am fi putut face nicio drumeție. Cu alte cuvinte, aș fi cheltuit bani pe care nu îi aveam ca să stau într-o cameră de hotel și să mă gândesc la serviciu. Am rămas deci în oraș și am lucrat în liniște. Duminică seara am trimis proiectul, am închis calculatorul și mi-am făcut un ceai. În sfârșit, eram liber!",
    "The reasons are ordered, în plus adds a point, cu alte cuvinte restates the argument and în sfârșit closes the text with relief."
   ]
  }
 }
]);
