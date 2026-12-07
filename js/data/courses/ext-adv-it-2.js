import { advBlock } from './_adv.js';

// Italian B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IT_2 = advBlock('it', 36, [
 {
  "level": "A1",
  "title": "Saying no: non, niente, mai",
  "goal": "I can say what is not true or what I do not have with non.",
  "can": [
   "I can say Non sono giovane and Non sono povero.",
   "I can say what I lack with Non ho tempo and Non ho paura.",
   "I can say nothing with non ... nulla."
  ],
  "words": [
   [
    "giovane",
    "young",
    "adj"
   ],
   [
    "povero",
    "poor",
    "adj"
   ],
   [
    "brutto",
    "ugly",
    "adj"
   ],
   [
    "paura",
    "fear",
    "n"
   ],
   [
    "sonno",
    "sleepiness",
    "n"
   ],
   [
    "tempo",
    "time",
    "n"
   ],
   [
    "idea",
    "idea",
    "n"
   ],
   [
    "nulla",
    "nothing",
    "adv"
   ],
   [
    "niente",
    "nothing",
    "adv"
   ],
   [
    "mai",
    "never",
    "adv"
   ],
   [
    "sicuro",
    "sure",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Negation with non",
   "summary": "Put non before the verb: Non ho tempo. (I have no time.)",
   "body": [
    "Italian makes a sentence negative with the particle **non**, placed directly before the verb. Compare Non sono brutto. (I'm not ugly.) and Non sono povero. (I'm not poor.)",
    "With **avere** many everyday needs and feelings are said without an article, so the negative is short: Non ho tempo. (I have no time.), Non ho paura. (I'm not afraid.), Non ho sonno. (I'm not sleepy.)",
    "Words like **nulla**, **niente** and **mai** come after the verb, and non stays before it: Noi non abbiamo fatto nulla. (We've done nothing.) and Non sono mai andata a dormire. (I never went to sleep.)",
    "A question needs no special word: Sei occupato? (Are you busy?) only changes the intonation, and the answer Non ho tempo. is negative."
   ],
   "ex": [
    [
     "Non sono brutto.",
     "I'm not ugly."
    ],
    [
     "Non sono povero.",
     "I'm not poor."
    ],
    [
     "Non sono giovane.",
     "I'm not young."
    ],
    [
     "Non ho paura.",
     "I'm not afraid."
    ],
    [
     "Non ho sonno.",
     "I'm not sleepy."
    ],
    [
     "Noi non abbiamo fatto nulla.",
     "We've done nothing."
    ]
   ],
   "drills": [
    [
     "Say in Italian: I'm not afraid.",
     [
      "Non ho paura."
     ]
    ],
    [
     "Say in Italian: I have no time.",
     [
      "Non ho tempo."
     ]
    ],
    [
     "Say in Italian: I'm not young.",
     [
      "Non sono giovane."
     ]
    ],
    [
     "Say in Italian: I'm not sleepy.",
     [
      "Non ho sonno."
     ]
    ],
    [
     "Say in Italian: I have no idea.",
     [
      "Non ne ho idea."
     ]
    ],
    [
     "Say in Italian: We've done nothing.",
     [
      "Noi non abbiamo fatto nulla."
     ]
    ]
   ],
   "mistake": [
    "Ho non tempo.",
    "Non ho tempo.",
    "Non goes directly before the verb, so the verb comes after it: Non ho tempo."
   ]
  },
  "dialogue": {
   "title": "Non ho tempo",
   "lines": [
    [
     "A",
     "Sei occupato?",
     "Are you busy?"
    ],
    [
     "B",
     "Non ho tempo.",
     "I have no time."
    ],
    [
     "A",
     "Hai paura?",
     "Are you afraid?"
    ],
    [
     "B",
     "Non ho paura.",
     "I'm not afraid."
    ],
    [
     "A",
     "Hai sonno?",
     "Are you sleepy?"
    ],
    [
     "B",
     "Non ho sonno.",
     "I'm not sleepy."
    ]
   ],
   "qs": [
    {
     "q": "Is B busy?",
     "a": [
      "Yes, he has no time",
      "He is busy"
     ]
    },
    {
     "q": "Is B sleepy?",
     "a": [
      "No",
      "He is not sleepy"
     ]
    }
   ]
  },
  "text": {
   "title": "Non è facile",
   "kind": "Story",
   "paras": [
    [
     "Ho un buon insegnante. Non sono giovane. Non sono povero.",
     "I have a good teacher. I'm not young. I'm not poor."
    ],
    [
     "Non ho tempo. Non ho sonno. Non ho paura.",
     "I have no time. I'm not sleepy. I'm not afraid."
    ],
    [
     "So che questo non è facile. Non ne ho idea. Noi non abbiamo fatto nulla.",
     "I know this isn't easy. I have no idea. We've done nothing."
    ]
   ],
   "qs": [
    {
     "q": "Is the speaker young?",
     "a": [
      "No",
      "He is not young"
     ]
    },
    {
     "q": "What has the group done?",
     "a": [
      "Nothing",
      "They have done nothing"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about yourself, saying what you are not and what you do not have. Use non before the verb each time.",
   "sub": "Each sentence is negative, with non before the verb, and uses words from this unit.",
   "use": [
    "giovane",
    "paura",
    "tempo"
   ],
   "model": [
    "Non sono giovane. Non sono povero, ma non ho una macchina. Non ho fratelli. Oggi non ho tempo. Non ho paura dei cani. La sera non ho mai sonno.",
    "Every sentence puts non before the verb, and the last one adds mai after it."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Can and know how: potere and sapere",
  "goal": "I can say what I can do, what I am allowed to do, and what I know how to do.",
  "can": [
   "I can ask Posso mangiare qualcosa?",
   "I can say Non posso parlare and Lo puoi fare.",
   "I can say Lui sa leggere for a learned skill."
  ],
  "words": [
   [
    "volare",
    "to fly",
    "v"
   ],
   [
    "nuotare",
    "to swim",
    "v"
   ],
   [
    "lavorare",
    "to work",
    "v"
   ],
   [
    "aiutare",
    "to help",
    "v"
   ],
   [
    "leggere",
    "to read",
    "v"
   ],
   [
    "qualcosa",
    "something",
    "n"
   ],
   [
    "parola",
    "word",
    "n"
   ],
   [
    "piovere",
    "to rain",
    "v"
   ],
   [
    "francese",
    "French",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ability and permission",
   "summary": "Use posso, puoi, possono with an infinitive: Posso lavorare qui? (Can I work here?)",
   "body": [
    "The verb **potere** is followed directly by an infinitive, with no preposition: Posso lavorare qui? (Can I work here?) and Posso mangiare qualcosa? (May I eat something?) ask for permission.",
    "The same pattern states what is possible or impossible: Lo puoi fare. (You can do it.) and I cani possono nuotare. (Dogs can swim.) The negative puts non first: Non posso parlare. (I can't talk.)",
    "A pronoun can come before the verb or join the infinitive: Lo puoi fare. and Puoi farlo. both mean You can do it.",
    "For a learned skill use **sapere** with an infinitive: Lui sa leggere. (He can read.) and Non so volare. (I can't fly.)"
   ],
   "ex": [
    [
     "Posso aiutare?",
     "Can I help?"
    ],
    [
     "Posso lavorare qui?",
     "Can I work here?"
    ],
    [
     "Posso mangiare qualcosa?",
     "May I eat something?"
    ],
    [
     "Lo puoi fare.",
     "You can do it."
    ],
    [
     "Puoi farlo.",
     "You can do it."
    ],
    [
     "I cani possono nuotare.",
     "Dogs can swim."
    ]
   ],
   "drills": [
    [
     "Say in Italian: Can I help?",
     [
      "Posso aiutare?"
     ]
    ],
    [
     "Say in Italian: Can I work here?",
     [
      "Posso lavorare qui?"
     ]
    ],
    [
     "Say in Italian: May I eat something?",
     [
      "Posso mangiare qualcosa?"
     ]
    ],
    [
     "Say in Italian: Dogs can swim.",
     [
      "I cani possono nuotare."
     ]
    ],
    [
     "Say in Italian: He can read (he knows how).",
     [
      "Lui sa leggere."
     ]
    ],
    [
     "Say in Italian: I can't talk.",
     [
      "Non posso parlare."
     ]
    ]
   ],
   "mistake": [
    "Posso a lavorare qui?",
    "Posso lavorare qui?",
    "Potere takes the infinitive directly, with no a: Posso lavorare qui?"
   ]
  },
  "dialogue": {
   "title": "Posso lavorare qui?",
   "lines": [
    [
     "A",
     "Posso lavorare qui?",
     "Can I work here?"
    ],
    [
     "B",
     "Sì, puoi lavorare qui.",
     "Yes, you can work here."
    ],
    [
     "A",
     "Posso mangiare qualcosa?",
     "May I eat something?"
    ],
    [
     "B",
     "Sì, puoi mangiare qualcosa.",
     "Yes, you can eat something."
    ],
    [
     "A",
     "Lo puoi fare?",
     "Can you do it?"
    ],
    [
     "B",
     "Sì, lo posso fare.",
     "Yes, I can do it."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to do first?",
     "a": [
      "Work here",
      "Work"
     ]
    },
    {
     "q": "What does A ask to eat?",
     "a": [
      "Something",
      "Anything"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write six to eight short sentences about what you can and cannot do, and ask one polite question with posso.",
   "sub": "Uses posso, puoi or possono with an infinitive, and non for what is not possible.",
   "use": [
    "volare",
    "nuotare",
    "qualcosa"
   ],
   "model": [
    "So nuotare bene, ma non so cucinare. Oggi non posso nuotare, perché la piscina è chiusa. Anche i miei cani possono nuotare. Gli uccelli possono volare, ma io non posso volare. Stasera posso lavorare a casa. Se vuoi, puoi venire da me. Ho fame: posso mangiare qualcosa?",
    "The model uses potere with an infinitive for what is possible, sapere for a skill (so nuotare), one question for permission, and non for a limit."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Formal and informal register: tu or Lei, polite request or command",
  "goal": "I can choose tu or Lei, and a polite request or a bare command, to fit who I address, and switch within one task.",
  "can": [
   "I can tell tu (Sai che cosa dire?) from Lei (Lei sa cosa dire?) with the same question.",
   "I can ask politely with Mi potrebbe dire ..., per piacere? and Mi scusi, rather than a bare command like Aiutami.",
   "I can switch register inside one task: Mi scusi, può aiutarmi? to a stranger, Sai che cosa dire? to a friend."
  ],
  "words": [
   [
    "scusami",
    "excuse me (tu form)",
    "phrase"
   ],
   [
    "potrebbe",
    "could (polite request)",
    "v"
   ],
   [
    "piacere",
    "please, pleasure (per piacere)",
    "n"
   ],
   [
    "password",
    "password",
    "n"
   ],
   [
    "dica",
    "tell (Lei imperative)",
    "v"
   ],
   [
    "venga",
    "come (Lei imperative)",
    "v"
   ],
   [
    "aiutami",
    "help me (tu imperative)",
    "v"
   ],
   [
    "aiutarmi",
    "to help me",
    "v"
   ],
   [
    "bagno",
    "bathroom",
    "n"
   ],
   [
    "mercato",
    "market",
    "n"
   ],
   [
    "esattamente",
    "exactly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: tu or Lei, request or command",
   "summary": "Same question, two registers: Sai che cosa dire? (to a friend) and Lei sa cosa dire? (to a stranger). Both mean Do you know what to say?",
   "body": [
    "The course already teaches tu and Lei. At this level the task is to keep the choice consistent and to switch it deliberately. Informal address uses tu: **Sai che cosa dire?** (Do you know what to say?) and **Scusami, dov'è il mercato?** (Excuse me, where is the market?). Formal address uses Lei with the third-person verb: **Lei sa cosa dire?** (Do you know what to say?) and **Mi scusi, dov'è il bagno degli uomini?** (Excuse me, where's the Gents?)",
    "A request to someone you address as Lei is softened: **Mi scusi, può aiutarmi?** (Excuse me, can you help me?) and **Mi potrebbe dire la password del Wi-Fi, per piacere?** (Could you please tell me the Wi-Fi password?). Note potrebbe, the conditional, and per piacere.",
    "Among friends a bare command is normal: **Aiutami ad aprire questa bottiglia di champagne.** (Help me open this bottle of champagne.) With Lei the command takes the Lei form and per favore: **Mi dica l'ora esatta, per favore.** (Tell me the right time, please.)",
    "In one task, keep each person in their own register: a clerk gets Mi scusi, può aiutarmi?, a friend next to you gets Sai che cosa dire? Do not mix forms for the same person."
   ],
   "ex": [
    [
     "Sai che cosa dire?",
     "Do you know what to say? (tu, to a friend)"
    ],
    [
     "Lei sa cosa dire?",
     "Do you know what to say? (Lei, to a stranger)"
    ],
    [
     "Scusami, dov'è il mercato?",
     "Excuse me, where is the market? (tu)"
    ],
    [
     "Mi scusi, dov'è il bagno degli uomini?",
     "Excuse me, where's the Gents? (Lei)"
    ],
    [
     "Aiutami ad aprire questa bottiglia di champagne.",
     "Help me open this bottle of champagne. (tu, bare command)"
    ],
    [
     "Mi potrebbe dire la password del Wi-Fi, per piacere?",
     "Could you please tell me the Wi-Fi password? (Lei, polite request)"
    ]
   ],
   "drills": [
    [
     "To a friend (tu), say: Do you know what to say?",
     [
      "Sai che cosa dire?"
     ]
    ],
    [
     "To a stranger (Lei), say: Do you know what to say?",
     [
      "Lei sa cosa dire?"
     ]
    ],
    [
     "To a stranger (Lei), say: Excuse me, where's the Gents?",
     [
      "Mi scusi, dov'è il bagno degli uomini?"
     ]
    ],
    [
     "To a friend (tu), say: Excuse me, where is the market?",
     [
      "Scusami, dov'è il mercato?"
     ]
    ],
    [
     "Politely, to a stranger (Lei), say: Could you please tell me the Wi-Fi password?",
     [
      "Mi potrebbe dire la password del Wi-Fi, per piacere?"
     ]
    ],
    [
     "To a friend, as a plain command, say: Help me open this bottle of champagne.",
     [
      "Aiutami ad aprire questa bottiglia di champagne."
     ]
    ]
   ],
   "mistake": [
    "Scusami, dov'è il bagno degli uomini?",
    "Mi scusi, dov'è il bagno degli uomini?",
    "Scusami is the tu form for a friend; to a stranger use the Lei form Mi scusi."
   ]
  },
  "dialogue": {
   "title": "Allo sportello",
   "lines": [
    [
     "A",
     "Mi scusi, può aiutarmi?",
     "Excuse me, can you help me?"
    ],
    [
     "B",
     "Mi dica.",
     "Tell me."
    ],
    [
     "A",
     "Mi potrebbe dire la password del Wi-Fi, per piacere?",
     "Could you please tell me the Wi-Fi password?"
    ],
    [
     "B",
     "Lei ha bisogno di aiuto?",
     "Do you need help?"
    ],
    [
     "A",
     "Mi dica esattamente cosa sta succedendo.",
     "Tell me exactly what's going on."
    ],
    [
     "B",
     "Venga domani.",
     "Come tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Which register do A and B use with each other?",
     "a": [
      "Formal (Lei)",
      "Lei"
     ]
    },
    {
     "q": "How does A ask for the password?",
     "a": [
      "With potrebbe and per piacere",
      "Politely"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are making a formal complaint at the hotel desk. You address the manager, a stranger, as Lei. Demand an explanation without using tu.",
    "criteria": [
     "Uses the Lei imperative mi dica, not dimmi",
     "Does not use tu forms",
     "Stays direct but formal"
    ],
    "model": [
     "Mi dica esattamente cosa sta succedendo.",
     "Tell me exactly what's going on."
    ],
    "evidence": [
     "Mi dica esattamente cosa sta succedendo.",
     "Tell me exactly what's going on."
    ]
   },
   {
    "prompt": "You are with a close friend and need a hand with a bottle. Ask informally with a plain command, as friends do.",
    "criteria": [
     "Uses the tu command aiutami",
     "Does not use Lei or potrebbe",
     "Keeps the tone casual"
    ],
    "model": [
     "Aiutami ad aprire questa bottiglia di champagne.",
     "Help me open this bottle of champagne."
    ],
    "evidence": [
     "Aiutami ad aprire questa bottiglia di champagne.",
     "Help me open this bottle of champagne."
    ]
   },
   {
    "prompt": "Held-back task. At a station you first ask a stranger (Lei) for help, then you turn to your friend (tu) and ask whether he knows what to say. Switch register between the two.",
    "criteria": [
     "Uses Lei with the stranger: mi scusi, può",
     "Uses tu with the friend: sai",
     "Switches register cleanly in one task"
    ],
    "model": [
     "Mi scusi, può aiutarmi? Sai che cosa dire?",
     "Excuse me, can you help me? Do you know what to say?"
    ],
    "evidence": [
     "Mi scusi, può aiutarmi?",
     "Excuse me, can you help me?"
    ]
   }
  ]
 }
]);
