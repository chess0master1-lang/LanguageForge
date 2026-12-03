import { advBlock } from './_adv.js';

// Turkmen B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TK_2 = advBlock('tk', 32, [
 {
  "level": "A1",
  "title": "Hawa, ýok, däl: yes, no and negation",
  "goal": "Deny a statement with däl, say that something is missing with ýok, and give short yes and no answers.",
  "can": [
   "Say Men garry däl (I am not old) with däl after the adjective",
   "Say Habarym ýok (I have no clue) and Mende hiç hili pikir ýok (I have no idea) with ýok",
   "Answer briefly with Hawa, Elbetde ýok and Mümkin däl!"
  ],
  "words": [
   [
    "elbetde",
    "of course",
    "adv"
   ],
   [
    "dogry",
    "correct, true",
    "adj"
   ],
   [
    "ýalňyş",
    "wrong, false",
    "adj"
   ],
   [
    "habar",
    "news; knowledge",
    "n"
   ],
   [
    "umyt",
    "hope",
    "n"
   ],
   [
    "ýarawsyz",
    "unwell, sick",
    "adj"
   ],
   [
    "taýýar",
    "ready",
    "adj"
   ],
   [
    "mümkin",
    "possible",
    "adj"
   ],
   [
    "pikir",
    "idea, thought",
    "n"
   ],
   [
    "hiç hili",
    "no kind of, any",
    "phrase"
   ],
   [
    "däl",
    "not (after an adjective or noun)",
    "particle"
   ],
   [
    "ol",
    "he, she, it",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Saying no: däl and ýok",
   "summary": "Turkmen has two main negatives: däl after an adjective or noun, as in Men garry däl (I am not old), and ýok for “there is none”, as in Habarym ýok (I have no clue).",
   "body": [
    "To deny a description, put **däl** after the adjective or noun. The word before it does not change: **Men garry däl.** (I’m not old.), **Ol ýarawsyz däl.** (He’s not sick.) and **Bu dogry däl.** (This isn’t true.) The sentence keeps the Subject-Object-Verb order of Turkmen, with däl closing it where a verb would stand.",
    "To say that something is missing, use **ýok**, the opposite of bar. **Habarym ýok.** (I have no clue.) is literally “my news is none”, and **Mende hiç hili pikir ýok.** (I have no idea.) adds **hiç hili** (no kind of) to make the denial stronger. Elbetde ýok. (Of course not.) answers a question with the same word.",
    "Short answers need no verb: **Hawa.** (Yes.), **Dogry!** (Correct!), **Ýalňyş.** (False.) and **Mümkin däl!** (Impossible!) are complete replies. Use **Elbetde ýok.** for a firm “of course not”.",
    "A negative question puts the question ending after däl and joins them as **dälmi**: **Sen häzir ýeke dälmi?** (Aren’t you alone now?) An ordinary yes/no question uses -my instead, as in **Ol owadanmy?** (Is she beautiful?). Answer the first kind with Hawa or Ýok exactly as you would the second."
   ],
   "ex": [
    [
     "Men garry däl.",
     "I’m not old."
    ],
    [
     "Ol ýarawsyz däl.",
     "He’s not sick."
    ],
    [
     "Bu dogry däl.",
     "This isn’t true."
    ],
    [
     "Habarym ýok.",
     "I have no clue."
    ],
    [
     "Mende hiç hili pikir ýok.",
     "I have no idea."
    ],
    [
     "Elbetde ýok.",
     "Of course not."
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: I’m not old.",
     [
      "Men garry däl."
     ]
    ],
    [
     "Say in Turkmen: He’s not sick.",
     [
      "Ol ýarawsyz däl."
     ]
    ],
    [
     "Say in Turkmen: This isn’t true.",
     [
      "Bu dogry däl."
     ]
    ],
    [
     "Say in Turkmen: I have no clue.",
     [
      "Habarym ýok.",
      "Meniň habarym ýok."
     ]
    ],
    [
     "Say in Turkmen: I have no idea.",
     [
      "Mende hiç hili pikir ýok."
     ]
    ],
    [
     "Say in Turkmen: Of course not.",
     [
      "Elbetde ýok."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hawa ýa-da ýok?",
   "lines": [
    [
     "A",
     "Ol owadanmy?",
     "Is she beautiful?"
    ],
    [
     "B",
     "Hawa.",
     "Yes."
    ],
    [
     "A",
     "Sen häzir ýeke dälmi?",
     "Aren’t you alone now?"
    ],
    [
     "B",
     "Hawa, men häzir ýeke.",
     "Yes, I’m alone now."
    ],
    [
     "A",
     "Mende hiç hili pikir ýok.",
     "I have no idea."
    ],
    [
     "B",
     "Habarym ýok.",
     "I have no clue."
    ],
    [
     "A",
     "Mümkin däl!",
     "Impossible!"
    ],
    [
     "B",
     "Elbetde ýok.",
     "Of course not."
    ]
   ],
   "qs": [
    {
     "q": "Is the woman beautiful, according to B?",
     "a": [
      "yes"
     ]
    },
    {
     "q": "Is B alone now?",
     "a": [
      "yes",
      "yes, B is alone"
     ]
    },
    {
     "q": "What does A not have?",
     "a": [
      "an idea",
      "any idea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences in which you deny things. Say one thing you are not, say that you have no idea or no clue about something, and finish with a firm “of course not”. Use däl after the adjective and ýok for the missing idea, and do not add any other verb.",
   "sub": "One däl sentence, one or two ýok sentences with hiç hili or habarym, and a closing Elbetde ýok.",
   "use": [
    "däl",
    "pikir",
    "elbetde"
   ],
   "model": [
    "Men garry däl. Ol ýarawsyz däl. Habarym ýok. Mende hiç hili pikir ýok. Elbetde ýok.",
    "Model: däl closes the two description sentences, ýok closes the two sentences about knowledge, and the last line is the firm answer."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: sen and siz — informal and polite “you”",
  "goal": "Choose between informal sen and polite siz and keep the dative and genitive forms in the same register.",
  "can": [
   "Ask Sen nireden? to a friend and Siz nireden? to someone you address politely",
   "Say “to you” as saňa (informal) or size (polite)",
   "Say “your” and “for you” as seniň / siziň: Seniň üçin hiç hili umyt ýok"
  ],
  "words": [
   [
    "saňa",
    "to you (informal)",
    "pron"
   ],
   [
    "size",
    "to you (polite)",
    "pron"
   ],
   [
    "seniň",
    "your (informal)",
    "pron"
   ],
   [
    "siziň",
    "your (polite)",
    "pron"
   ],
   [
    "nireden",
    "where from",
    "adv"
   ],
   [
    "düzgüni",
    "the rule",
    "n"
   ],
   [
    "düşündirip",
    "explaining",
    "v"
   ],
   [
    "degişli",
    "belonging to",
    "adj"
   ],
   [
    "berip",
    "giving",
    "v"
   ],
   [
    "kömek",
    "help",
    "n"
   ],
   [
    "ýalta",
    "lazy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal sen and polite siz",
   "summary": "Turkmen has an informal and a polite “you”: Sen nireden? and Siz nireden? both ask “Where are you from?”",
   "body": [
    "Turkmen has two main words for “you”. The dictionary glosses **sen** as “you (singular, informal)” and **siz** as “you (second-person plural, second-person singular formal)”. So sen is for one person you know well, and siz is for one person you address politely and for several people. The corpus asks the same question both ways: **Sen nireden?** and **Siz nireden?** (Where are you from?).",
    "The choice carries into the case forms. “To you” is **saňa** for sen and **size** for siz. The corpus has the same sentence in both registers: **Men saňa düzgüni düşündirip bilmeýärin.** and **Men size düzgüni düşündirip bilmeýärin.** (I can’t explain the rule to you.), and **Tom häzir muny saňa berip bilmez.** with **Tom häzir muny size berip bilmez.** (Tom can’t give it to you now.)",
    "“Your” is **seniň** for sen and **siziň** for siz, and it stands before the word it belongs with or before a postposition like **üçin**: **Seniň üçin hiç hili umyt ýok.** and **Siziň üçin hiç hili umyt ýok.** (There’s no hope for you.) Turkmen postpositions follow the genitive, which is why üçin comes after seniň and siziň.",
    "Pick one register and keep it. With friends, family and people younger than you use sen; with strangers, elders, officials and in formal speech use siz. A third pair shows the idea again: **Bu maşyn saňa degişli, şeýle dälmi?** and **Bu maşyn size degişli, şeýle dälmi?** (This car belongs to you, doesn’t it?) Native-speaker review of where speakers draw the boundary between sen and siz is still pending."
   ],
   "ex": [
    [
     "Sen nireden?",
     "Where are you from? (informal)"
    ],
    [
     "Siz nireden?",
     "Where are you from? (polite)"
    ],
    [
     "Men saňa düzgüni düşündirip bilmeýärin.",
     "I can’t explain the rule to you. (informal)"
    ],
    [
     "Men size düzgüni düşündirip bilmeýärin.",
     "I can’t explain the rule to you. (polite)"
    ],
    [
     "Seniň üçin hiç hili umyt ýok.",
     "There’s no hope for you. (informal)"
    ],
    [
     "Siziň üçin hiç hili umyt ýok.",
     "There’s no hope for you. (polite)"
    ]
   ],
   "drills": [
    [
     "To a close friend, say in Turkmen: Where are you from?",
     [
      "Sen nireden?"
     ]
    ],
    [
     "Politely, say in Turkmen: Where are you from?",
     [
      "Siz nireden?"
     ]
    ],
    [
     "To a close friend: I can’t explain the rule to you.",
     [
      "Men saňa düzgüni düşündirip bilmeýärin."
     ]
    ],
    [
     "Politely: I can’t explain the rule to you.",
     [
      "Men size düzgüni düşündirip bilmeýärin."
     ]
    ],
    [
     "To a close friend: There’s no hope for you.",
     [
      "Seniň üçin hiç hili umyt ýok."
     ]
    ],
    [
     "Politely: There’s no hope for you.",
     [
      "Siziň üçin hiç hili umyt ýok."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Polite “you”",
   "lines": [
    [
     "A",
     "Siz nähili?",
     "How are you?"
    ],
    [
     "B",
     "Sag boluň, oňat.",
     "I’m doing well, thank you."
    ],
    [
     "A",
     "Bu maşyn size degişli, şeýle dälmi?",
     "This car belongs to you, doesn’t it?"
    ],
    [
     "B",
     "Hawa, elbetde.",
     "Yes, of course."
    ],
    [
     "A",
     "Men size kömek edip bilerin.",
     "I can help you."
    ],
    [
     "B",
     "Sag boluň!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Which word for “you” does A use?",
     "a": [
      "siz",
      "size",
      "the polite form"
     ]
    },
    {
     "q": "What belongs to B?",
     "a": [
      "the car",
      "a car"
     ]
    },
    {
     "q": "What would A say to a close friend instead of size?",
     "a": [
      "saňa"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences using both registers. First speak to a close friend: ask where they are from and say you cannot explain the rule to them. Then repeat the same two sentences for a stranger you address politely, and add the sentence about there being no hope for them in the polite form. Keep sen, saňa, seniň and siz, size, siziň apart.",
   "sub": "Each message appears once with sen / saňa / seniň and once with siz / size / siziň, with no mixing of the two sets.",
   "use": [
    "saňa",
    "size",
    "nireden"
   ],
   "model": [
    "Sen nireden? Men saňa düzgüni düşündirip bilmeýärin. Siz nireden? Men size düzgüni düşündirip bilmeýärin. Siziň üçin hiç hili umyt ýok.",
    "Model: the friend sentences use sen and saňa, the polite sentences use siz, size and siziň, and the two sets never mix."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger at the bus station and ask where the stranger is from. Use the polite form.",
    "criteria": [
     "Uses siz",
     "Does not use sen",
     "Asks where from"
    ],
    "model": [
     "Siz nireden?",
     "Where are you from? (polite)"
    ],
    "evidence": [
     "Siz nireden?",
     "Where are you from? (polite)"
    ]
   },
   {
    "prompt": "You are speaking with a close friend and tell him that you cannot explain the rule to him.",
    "criteria": [
     "Uses saňa, the informal form",
     "Does not use size",
     "Says you cannot explain the rule"
    ],
    "model": [
     "Men saňa düzgüni düşündirip bilmeýärin.",
     "I can’t explain the rule to you. (informal)"
    ],
    "evidence": [
     "Men saňa düzgüni düşündirip bilmeýärin.",
     "I can’t explain the rule to you. (informal)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: -ň and -ňyz — informal and polite endings on nouns and verbs",
  "goal": "Use the informal -ň ending or the polite -ňyz / -ňiz ending on nouns and past-tense verbs to match sen or siz.",
  "can": [
   "Say Seniň teoriýaň näme? to a friend and Siziň teoriýäňyz näme? politely",
   "Ask Sen haçan geldiň? or Siz haçan geldiňiz? with the matching past-tense ending",
   "Add the question ending to the same stem: Bu hatlary okadyňmy? / okadyňyzmy?"
  ],
  "words": [
   [
    "teoriýaň",
    "your theory (informal)",
    "n"
   ],
   [
    "teoriýäňyz",
    "your theory (polite)",
    "n"
   ],
   [
    "zadyň",
    "your thing (informal)",
    "n"
   ],
   [
    "zadyňyz",
    "your thing (polite)",
    "n"
   ],
   [
    "geldiň",
    "you came (informal)",
    "v"
   ],
   [
    "geldiňiz",
    "you came (polite)",
    "v"
   ],
   [
    "okadyňmy",
    "did you read? (informal)",
    "v"
   ],
   [
    "okadyňyzmy",
    "did you read? (polite)",
    "v"
   ],
   [
    "hatlary",
    "the letters",
    "n"
   ],
   [
    "bilemokdym",
    "I did not know",
    "v"
   ],
   [
    "işleriňiz",
    "your affairs (polite)",
    "n"
   ],
   [
    "gowymy",
    "is it good?",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: possessive and verb endings -ň and -ňyz",
   "summary": "The register of sen or siz returns as an ending on nouns and verbs: Seniň teoriýaň näme? (informal) and Siziň teoriýäňyz näme? (polite) — What’s your theory?",
   "body": [
    "In the last unit you chose between sen and siz. Turkmen repeats that choice as an ending on the noun or verb. For “your”, the informal ending is **-ň** and the polite ending is **-ňyz** (**-ňiz** after a front vowel). The corpus shows both on one noun: **Seniň teoriýaň näme?** and **Siziň teoriýäňyz näme?** (What’s your theory?) The polite ending follows vowel harmony, as **zadyňyz** (back vowel) and **geldiňiz** (front vowel) show.",
    "The pronoun can be dropped because the ending already says who is meant: **Isleýän zadyň näme?** (informal) and **Isleýän zadyňyz näme?** (polite) both ask “What is it that you want?”, and **Edere başga zadyň ýokmy?** with **Edere başga zadyňyz ýokmy?** asks “Don’t you have something else to do?” The same shape appears in greetings: **Işleriň gowymy?** (informal) against **Işleriňiz nähili?** (polite), both “How are you?”",
    "Past-tense verbs take the same endings: **Sen haçan geldiň?** and **Siz haçan geldiňiz?** (When did you come?) A question is made by adding **-my** after the ending: **Bu hatlary okadyňmy?** (informal) and **Bu hatlary okadyňyzmy?** (polite), both “Have you read these letters?”",
    "The ending also appears inside longer clauses: **Seniň romantikidigiňi bilemokdym.** and **Siziň romantikidigiňizi bilemokdym.** (I didn’t know you were a romantic.) Keep the pronoun and the ending in the same register: seniň with -ň, siziň with -ňyz or -ňiz. Native-speaker review of how strictly speakers keep the two sets apart is still pending."
   ],
   "ex": [
    [
     "Seniň teoriýaň näme?",
     "What’s your theory? (informal)"
    ],
    [
     "Siziň teoriýäňyz näme?",
     "What’s your theory? (polite)"
    ],
    [
     "Isleýän zadyň näme?",
     "What is it that you want? (informal)"
    ],
    [
     "Isleýän zadyňyz näme?",
     "What is it that you want? (polite)"
    ],
    [
     "Sen haçan geldiň?",
     "When did you come? (informal)"
    ],
    [
     "Siz haçan geldiňiz?",
     "When did you come? (polite)"
    ]
   ],
   "drills": [
    [
     "To a close friend: What’s your theory?",
     [
      "Seniň teoriýaň näme?"
     ]
    ],
    [
     "Politely: What’s your theory?",
     [
      "Siziň teoriýäňyz näme?"
     ]
    ],
    [
     "Politely: What is it that you want?",
     [
      "Isleýän zadyňyz näme?"
     ]
    ],
    [
     "To a close friend: Have you read these letters?",
     [
      "Bu hatlary okadyňmy?"
     ]
    ],
    [
     "Politely: Have you read these letters?",
     [
      "Bu hatlary okadyňyzmy?"
     ]
    ],
    [
     "Politely: When did you come?",
     [
      "Siz haçan geldiňiz?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Polite questions",
   "lines": [
    [
     "A",
     "Siz haçan geldiňiz?",
     "When did you come?"
    ],
    [
     "B",
     "Men düýn geldim.",
     "I came yesterday."
    ],
    [
     "A",
     "Bu hatlary okadyňyzmy?",
     "Have you read these letters?"
    ],
    [
     "B",
     "Hawa, okadym.",
     "Yes, I read them."
    ],
    [
     "A",
     "Isleýän zadyňyz näme?",
     "What is it that you want?"
    ],
    [
     "B",
     "Mende hiç hili pikir ýok.",
     "I have no idea."
    ]
   ],
   "qs": [
    {
     "q": "When did B come?",
     "a": [
      "yesterday"
     ]
    },
    {
     "q": "Which ending shows that A speaks politely?",
     "a": [
      "-ňiz",
      "-ňyz",
      "geldiňiz",
      "okadyňyzmy"
     ]
    },
    {
     "q": "Does B know what he wants?",
     "a": [
      "no",
      "no, he has no idea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six questions, first to a close friend and then to a person you address politely. Ask about their theory, about what they want and about when they came. Use the informal -ň endings with the friend and the polite -ňyz or -ňiz endings with the other person, and keep the pronoun in the same register.",
   "sub": "The same three questions in both registers, each with the matching ending and pronoun.",
   "use": [
    "teoriýaň",
    "zadyň",
    "geldiň"
   ],
   "model": [
    "Seniň teoriýaň näme? Isleýän zadyň näme? Sen haçan geldiň? Siziň teoriýäňyz näme? Isleýän zadyňyz näme? Siz haçan geldiňiz?",
    "Model: the first three questions use the informal -ň ending, the last three repeat them with -ňyz and -ňiz."
   ]
  },
  "situations": [
   {
    "prompt": "An official you do not know asks you to wait. You ask the official, politely, when he came.",
    "criteria": [
     "Uses the polite past ending -ňiz",
     "Uses siz",
     "Asks when"
    ],
    "model": [
     "Siz haçan geldiňiz?",
     "When did you come? (polite)"
    ],
    "evidence": [
     "Siz haçan geldiňiz?",
     "When did you come? (polite)"
    ]
   },
   {
    "prompt": "You ask a close friend what he wants, using the informal ending.",
    "criteria": [
     "Uses the informal ending -ň",
     "Does not use -ňyz",
     "Asks what he wants"
    ],
    "model": [
     "Isleýän zadyň näme?",
     "What is it that you want? (informal)"
    ],
    "evidence": [
     "Isleýän zadyň näme?",
     "What is it that you want? (informal)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: polite requests — Bagyşlaň and bilersiňizmi against Bagyşla and bilýäňmi",
  "goal": "Apologise and make requests in a polite or an informal register, and address a man with Jenap.",
  "can": [
   "Apologise politely with Bagyşlaň! and informally with Bagyşla!",
   "Ask “can you …?” politely with bilersiňizmi or bilermisiñiz and informally with bilýäñmi",
   "Soften a request with Haýyşt and address a man formally with Jenap"
  ],
  "words": [
   [
    "bagyşlaň",
    "excuse me, sorry (polite)",
    "phrase"
   ],
   [
    "bagyşla",
    "sorry (informal)",
    "phrase"
   ],
   [
    "haýyşt",
    "please",
    "particle"
   ],
   [
    "bilersiňizmi",
    "could you? (polite)",
    "v"
   ],
   [
    "bilýäñmi",
    "can you? (informal)",
    "v"
   ],
   [
    "bilermisiñiz",
    "can you? (polite)",
    "v"
   ],
   [
    "gaýtalap",
    "repeating",
    "v"
   ],
   [
    "haýalrak",
    "more slowly",
    "adv"
   ],
   [
    "gapyny",
    "the door",
    "n"
   ],
   [
    "açyp",
    "opening",
    "v"
   ],
   [
    "düşünemok",
    "I do not understand",
    "v"
   ],
   [
    "jenap",
    "Mr, sir",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: polite and informal requests",
   "summary": "Turkmen sets polite and informal requests apart by their endings: Bagyşlaň! (polite) and Bagyşla! (informal) both mean “Pardon!”",
   "body": [
    "Apologies come in two registers. **Bagyşlaň!** carries the polite -ň ending of siz commands, and **Bagyşla!** is the bare informal form; the corpus glosses both as “Pardon!” Use Bagyşlaň with strangers, elders and officials, and Bagyşla with friends and family.",
    "A request with “can you …?” also shows the register. The informal question uses **-ýäñmi** after the verb: **Sen gelip kömek edip bilýäñmi?** (Could you come and help?) The polite questions use **-ersiňizmi** or **-ermisiñiz**: **Haýyşt, gapyny açyp bilermisiñiz?** (Can you open the door, please?) and **Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi?** (I’m sorry, I do not understand. Can you repeat it a little slower?)",
    "**Haýyşt** (please) makes any request softer, and it comes at the start or the end, as the corpus shows in **Haýyşt, gapyny açyp bilermisiñiz?** An apology plus a request, as in the second example above, is the standard polite way to ask a stranger for help.",
    "For a formal address to a man, put **Jenap** before the name: **Jenap Bakir biziň bedenterbiýe mugallymymyzdy.** (Mr Bakir was our gym teacher.) Together these forms give the professional register: Jenap, Bagyşlaň, Haýyşt and the -ersiňizmi question, against Bagyşla and bilýäñmi among friends. Native-speaker review of how strictly speakers keep the two sets apart is still pending."
   ],
   "ex": [
    [
     "Bagyşlaň!",
     "Pardon! (polite)"
    ],
    [
     "Bagyşla!",
     "Pardon! (informal)"
    ],
    [
     "Sen gelip kömek edip bilýäñmi?",
     "Could you come and help? (informal)"
    ],
    [
     "Haýyşt, gapyny açyp bilermisiñiz?",
     "Can you open the door, please? (polite)"
    ],
    [
     "Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi?",
     "I’m sorry, I do not understand. Can you repeat it a little slower? (polite)"
    ],
    [
     "Jenap Bakir biziň bedenterbiýe mugallymymyzdy.",
     "Mr Bakir was our gym teacher."
    ]
   ],
   "drills": [
    [
     "Say “Pardon!” politely, to a stranger.",
     [
      "Bagyşlaň!"
     ]
    ],
    [
     "Say “Pardon!” informally, to a friend.",
     [
      "Bagyşla!"
     ]
    ],
    [
     "To a friend: Could you come and help?",
     [
      "Sen gelip kömek edip bilýäñmi?"
     ]
    ],
    [
     "Politely: Can you open the door, please?",
     [
      "Haýyşt, gapyny açyp bilermisiñiz?"
     ]
    ],
    [
     "Politely: I’m sorry, I do not understand. Can you repeat it a little slower?",
     [
      "Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi?"
     ]
    ],
    [
     "Say: Mr Bakir was our gym teacher.",
     [
      "Jenap Bakir biziň bedenterbiýe mugallymymyzdy."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking politely",
   "lines": [
    [
     "A",
     "Bagyşlaň!",
     "Pardon!"
    ],
    [
     "B",
     "Hawa.",
     "Yes."
    ],
    [
     "A",
     "Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi?",
     "I’m sorry, I do not understand. Can you repeat it a little slower?"
    ],
    [
     "B",
     "Hawa, elbetde.",
     "Yes, of course."
    ],
    [
     "A",
     "Haýyşt, gapyny açyp bilermisiñiz?",
     "Can you open the door, please?"
    ],
    [
     "B",
     "Hawa, elbetde.",
     "Yes, of course."
    ],
    [
     "A",
     "Sag boluň!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to do first?",
     "a": [
      "repeat more slowly",
      "repeat it a little slower"
     ]
    },
    {
     "q": "What does A ask B to do second?",
     "a": [
      "open the door"
     ]
    },
    {
     "q": "How would a friend say Bagyşlaň?",
     "a": [
      "Bagyşla"
     ]
    }
   ]
  },
  "text": {
   "title": "Haýyşt",
   "kind": "Letter",
   "paras": [
    [
     "Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi?",
     "I’m sorry, I do not understand. Can you repeat it a little slower?"
    ],
    [
     "Haýyşt, gapyny açyp bilermisiñiz? Sag boluň!",
     "Can you open the door, please? Thank you!"
    ],
    [
     "Sen gelip kömek edip bilýäñmi? Bagyşla!",
     "Could you come and help? Pardon!"
    ]
   ],
   "qs": [
    {
     "q": "Which two paragraphs are polite?",
     "a": [
      "the first two"
     ]
    },
    {
     "q": "Which paragraph uses the informal Bagyşla?",
     "a": [
      "the third",
      "the last"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences that ask for help in two registers. First speak politely to a stranger: apologise, say you do not understand, ask them to repeat more slowly and ask them to open the door, with Haýyşt. Then speak to a friend: ask whether they can come and help and say sorry informally.",
   "sub": "Polite lines with Bagyşlaň, Haýyşt and bilersiňizmi or bilermisiñiz, then informal lines with Bagyşla and bilýäñmi.",
   "use": [
    "bagyşlaň",
    "bagyşla",
    "haýyşt"
   ],
   "model": [
    "Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi? Haýyşt, gapyny açyp bilermisiñiz? Sen gelip kömek edip bilýäñmi? Bagyşla!",
    "Model: the first three sentences are polite, the last two are informal, and Haýyşt softens the request."
   ]
  },
  "situations": [
   {
    "prompt": "You are speaking to a stranger and want to excuse yourself, saying you do not understand, then politely ask the stranger to repeat it slower.",
    "criteria": [
     "Opens with the polite Bagyşlaň",
     "Uses the polite -ersiňizmi question",
     "Asks for repetition more slowly"
    ],
    "model": [
     "Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi?",
     "I’m sorry, I do not understand. Can you repeat it a little slower? (polite)"
    ],
    "evidence": [
     "Bagyşlaň, men düşünemok. Biraz haýalrak gaýtalap bilersiňizmi?",
     "I’m sorry, I do not understand. Can you repeat it a little slower? (polite)"
    ]
   },
   {
    "prompt": "You ask a close friend whether he could come and help you.",
    "criteria": [
     "Uses sen",
     "Uses the informal ending -ýäñmi",
     "Asks for help"
    ],
    "model": [
     "Sen gelip kömek edip bilýäñmi?",
     "Could you come and help? (informal)"
    ],
    "evidence": [
     "Sen gelip kömek edip bilýäñmi?",
     "Could you come and help? (informal)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "News attribution: aýtmagyna görä, habar berdi, öňe sürdi, tassyklandy",
  "goal": "Attribute a claim to a named source and show how firm the report is with the right reporting verb.",
  "can": [
   "Name a source with genitive + aýtmagyna görä: Polisiýanyň aýtmagyna görä",
   "Report with habar berdi and öňe sürdi after a -dygyny clause",
   "Report an unnamed fact with the passive tassyklandy (it was confirmed)"
  ],
  "words": [
   [
    "aýtmagyna görä",
    "according to (what X said)",
    "phrase"
   ],
   [
    "habar berdi",
    "reported, announced",
    "phrase"
   ],
   [
    "öňe sürdi",
    "suggested, put forward",
    "phrase"
   ],
   [
    "tassyklandy",
    "was confirmed",
    "v"
   ],
   [
    "polisiýanyň",
    "of the police",
    "n"
   ],
   [
    "şaýatlaryň",
    "of the witnesses",
    "n"
   ],
   [
    "gullugy",
    "service, office",
    "n"
   ],
   [
    "sebitinde",
    "in the area",
    "n"
   ],
   [
    "wepat",
    "death",
    "n"
   ],
   [
    "zamun",
    "hostage",
    "n"
   ],
   [
    "şertleriň",
    "of the conditions",
    "n"
   ],
   [
    "jenaýat",
    "crime",
    "n"
   ],
   [
    "derňewçileriniň",
    "of the investigators",
    "n"
   ]
  ],
  "grammar": {
   "title": "News attribution: aýtmagyna görä, habar berdi, öňe sürdi, tassyklandy",
   "summary": "A news sentence names its source first: Polisiýanyň aýtmagyna görä, … (According to police, …).",
   "body": [
    "Turkmen news puts the source at the front. A genitive noun plus **aýtmagyna görä** means “according to what X said”: **Polisiýanyň aýtmagyna görä, fotosuratçyny kakan awtoulagyň sürüjisi jenaýat jogapkärçiligine çekilmese gerek.** (According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges.) and **Şaýatlaryň aýtmagyna görä, …** (According to witnesses, …). A comma ends the phrase and the claim follows.",
    "When the report is the main verb, the claim becomes a noun clause ending in -dygyny or -andygyny and the reporting verb closes the sentence. **Islandiýanyň Meteorologiýa gullugy hem … ýer yranma işjeňliginiň bolmandygyny habar berdi.** (The Icelandic Meteorological Office also reported no earthquake activity …) and **Sinhua habarlar gullugy … tapandygyny habar berdi.** (Xinhua reported that investigators recovered …) You know -dygyny from the verb aýtdy; **habar berdi** is the news-register verb for it.",
    "The verb shows how firm the claim is. **habar berdi** is a plain report, **öňe sürdi** is “put forward, suggested”: **Pittman indiki hepdäniň belli bir wagtyna çenli şertleriň gowulanmajagyny öňe sürdi.** (Pittman suggested that conditions wouldn’t improve until sometime next week.) The unnamed, passive form **tassyklandy** (was confirmed) states a fact with no source: **Birnäçe zamun halas edildi we şu wagta çenli azyndan alty zamunyň wepat bolandygy tassyklandy.** (Several hostages have been rescued and at least six have been confirmed dead so far.)",
    "In your own writing choose the frame to match what you know: **aýtmagyna görä** when you can name a source, **habar berdi** for an agency’s announcement, **öňe sürdi** for a claim you do not vouch for, and **tassyklandy** only for something confirmed. Native-speaker review of the full set of reporting verbs is still pending."
   ],
   "ex": [
    [
     "Polisiýanyň aýtmagyna görä, fotosuratçyny kakan awtoulagyň sürüjisi jenaýat jogapkärçiligine çekilmese gerek.",
     "According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges."
    ],
    [
     "Şaýatlaryň aýtmagyna görä, şenbe güni gije 1:15-de awtobus ýaşyl yşykda geçip barýarka, bir awtoulag onuň öňüne sowlupdyr.",
     "At 1:15 a.m. Saturday, according to witnesses, the bus was going through a green light when the car made a turn in front of it."
    ],
    [
     "Islandiýanyň Meteorologiýa gullugy hem soňky 48 sagadyň dowamynda Hekla sebitinde ýer yranma işjeňliginiň bolmandygyny habar berdi.",
     "The Icelandic Meteorological Office also reported no earthquake activity in the Hekla area in the past 48 hours."
    ],
    [
     "Pittman indiki hepdäniň belli bir wagtyna çenli şertleriň gowulanmajagyny öňe sürdi.",
     "Pittman suggested that conditions wouldn’t improve until sometime next week."
    ],
    [
     "Birnäçe zamun halas edildi we şu wagta çenli azyndan alty zamunyň wepat bolandygy tassyklandy.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ]
   ],
   "drills": [
    [
     "Open a news sentence in Turkmen: According to police, …",
     [
      "Polisiýanyň aýtmagyna görä,"
     ]
    ],
    [
     "Open a news sentence in Turkmen: According to witnesses, …",
     [
      "Şaýatlaryň aýtmagyna görä,"
     ]
    ],
    [
     "Say in Turkmen that Pittman suggested conditions wouldn’t improve until sometime next week.",
     [
      "Pittman indiki hepdäniň belli bir wagtyna çenli şertleriň gowulanmajagyny öňe sürdi."
     ]
    ],
    [
     "Say in Turkmen, with the passive: At least six hostages have been confirmed dead.",
     [
      "Birnäçe zamun halas edildi we şu wagta çenli azyndan alty zamunyň wepat bolandygy tassyklandy."
     ]
    ],
    [
     "Say in Turkmen: The verb that means “was confirmed”.",
     [
      "tassyklandy"
     ]
    ],
    [
     "Say in Turkmen: The verb phrase that means “suggested, put forward”.",
     [
      "öňe sürdi"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Näme habar bar?",
   "lines": [
    [
     "A",
     "Näme habar bar?",
     "What news is there?"
    ],
    [
     "B",
     "Birnäçe zamun halas edildi we şu wagta çenli azyndan alty zamunyň wepat bolandygy tassyklandy.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ],
    [
     "A",
     "Polisiýa näme aýtdy?",
     "What did the police say?"
    ],
    [
     "B",
     "Polisiýanyň aýtmagyna görä, fotosuratçyny kakan awtoulagyň sürüjisi jenaýat jogapkärçiligine çekilmese gerek.",
     "According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges."
    ],
    [
     "A",
     "Kim habar berdi?",
     "Who reported it?"
    ],
    [
     "B",
     "Islandiýanyň Meteorologiýa gullugy hem soňky 48 sagadyň dowamynda Hekla sebitinde ýer yranma işjeňliginiň bolmandygyny habar berdi.",
     "The Icelandic Meteorological Office also reported no earthquake activity in the Hekla area in the past 48 hours."
    ],
    [
     "A",
     "Sag boluň!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "How many hostages are confirmed dead?",
     "a": [
      "at least six"
     ]
    },
    {
     "q": "Which phrase introduces the police statement?",
     "a": [
      "aýtmagyna görä",
      "according to police"
     ]
    },
    {
     "q": "Who reported no earthquake activity?",
     "a": [
      "the Icelandic Meteorological Office"
     ]
    }
   ]
  },
  "text": {
   "title": "Habarlar: a short news item",
   "kind": "Article",
   "paras": [
    [
     "Şaýatlaryň aýtmagyna görä, şenbe güni gije 1:15-de awtobus ýaşyl yşykda geçip barýarka, bir awtoulag onuň öňüne sowlupdyr.",
     "At 1:15 a.m. Saturday, according to witnesses, the bus was going through a green light when the car made a turn in front of it."
    ],
    [
     "Polisiýanyň aýtmagyna görä, fotosuratçyny kakan awtoulagyň sürüjisi jenaýat jogapkärçiligine çekilmese gerek.",
     "According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges."
    ],
    [
     "Birnäçe zamun halas edildi we şu wagta çenli azyndan alty zamunyň wepat bolandygy tassyklandy.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ]
   ],
   "qs": [
    {
     "q": "Who is the source of the first report?",
     "a": [
      "witnesses"
     ]
    },
    {
     "q": "Which report has no named source?",
     "a": [
      "the third",
      "the hostage report"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style report of four to six sentences. Open two sentences with a named source and aýtmagyna görä, include one claim that someone suggested with öňe sürdi, and finish with one fact that was confirmed with tassyklandy. Put the source first in every sentence and keep the claims neutral.",
   "sub": "Source first, aýtmagyna görä, öňe sürdi and tassyklandy each used once, and the choice of verb matching how firm the claim is.",
   "use": [
    "aýtmagyna görä",
    "öňe sürdi",
    "tassyklandy"
   ],
   "model": [
    "Polisiýanyň aýtmagyna görä, fotosuratçyny kakan awtoulagyň sürüjisi jenaýat jogapkärçiligine çekilmese gerek. Şaýatlaryň aýtmagyna görä, şenbe güni gije 1:15-de awtobus ýaşyl yşykda geçip barýarka, bir awtoulag onuň öňüne sowlupdyr. Pittman indiki hepdäniň belli bir wagtyna çenli şertleriň gowulanmajagyny öňe sürdi. Birnäçe zamun halas edildi we şu wagta çenli azyndan alty zamunyň wepat bolandygy tassyklandy.",
    "Model: two reports attributed with aýtmagyna görä, one suggestion with öňe sürdi and one confirmed fact with tassyklandy."
   ]
  }
 }
]);
