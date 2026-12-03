import { advBlock } from './_adv.js';

// Krio B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KRI = advBlock('kri', 25, [
 {
  "level": "A1",
  "title": "Time and daily routine: Tide, Tumara, Mɔnin tɛm",
  "goal": "Say when something happens with time words such as tide, tumara, mɔnin tɛm and ivintɛm.",
  "can": [
   "Open a sentence with a time word: Tumara a go go Bo.",
   "Describe a routine with Mɔnin tɛm ... and Ivintɛm ... plus de."
  ],
  "words": [
   [
    "mɔnin tɛm",
    "in the morning",
    "phrase"
   ],
   [
    "ivintɛm",
    "in the evening",
    "phrase"
   ],
   [
    "Sɔnde",
    "Sunday",
    "n"
   ],
   [
    "ti",
    "tea",
    "n"
   ],
   [
    "kuk",
    "to cook",
    "v"
   ],
   [
    "wach",
    "to watch",
    "v"
   ],
   [
    "TV",
    "television",
    "n"
   ],
   [
    "tek",
    "to take",
    "v"
   ],
   [
    "ali",
    "early",
    "adv"
   ],
   [
    "wek",
    "to wake up, get up",
    "v"
   ],
   [
    "let",
    "late",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Time words and daily routine",
   "summary": "Open with a time word: Tumara a go go Bo. (Tomorrow I’ll go to Bo.)",
   "body": [
    "A time word usually opens the sentence and says when: **Tumara a go go Bo** (tomorrow I’ll go to Bo), **Sɔnde wi de go bich** (on Sunday we’re going to the beach) and **Tide ren de kam** (today it’s raining). The rest of the sentence follows as usual.",
    "The past time word **yɛstade** (yesterday) sits further along in **A bin go makit yɛstade wit mi padi** (I went to the market yesterday with my friend), so it does not have to come first.",
    "Parts of the day work like the other time words. **Mɔnin tɛm** (in the morning) opens **Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok** (in the morning I drink tea, then I take a poda-poda to work), and **Ivintɛm** (in the evening) opens **Ivintɛm a de kuk ɛn wach TV wit mi famili** (in the evening I cook and watch TV with my family). Both use **de** for what you do regularly.",
    "You can also give a time of waking: **A de wek ali mek a nɔ let** (I get up early so that I won’t be late) uses **ali** (early) and **let** (late). (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok.",
     "In the morning I drink tea, then I take a poda-poda (minibus) to work."
    ],
    [
     "Ivintɛm a de kuk ɛn wach TV wit mi famili.",
     "In the evening I cook and watch TV with my family."
    ],
    [
     "Tumara a go go Bo.",
     "Tomorrow I’ll go to Bo."
    ],
    [
     "Tide ren de kam.",
     "Today it’s raining."
    ],
    [
     "Sɔnde wi de go bich.",
     "On Sunday we’re going to the beach."
    ],
    [
     "A bin go makit yɛstade wit mi padi.",
     "I went to the market yesterday with my friend."
    ]
   ],
   "drills": [
    [
     "Say in Krio: In the morning I drink tea, then I take a poda-poda (minibus) to work.",
     [
      "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok."
     ]
    ],
    [
     "Say in Krio: In the evening I cook and watch TV with my family.",
     [
      "Ivintɛm a de kuk ɛn wach TV wit mi famili."
     ]
    ],
    [
     "Say in Krio: Tomorrow I’ll go to Bo.",
     [
      "Tumara a go go Bo."
     ]
    ],
    [
     "Say in Krio: On Sunday we’re going to the beach.",
     [
      "Sɔnde wi de go bich."
     ]
    ],
    [
     "Say in Krio: I went to the market yesterday with my friend.",
     [
      "A bin go makit yɛstade wit mi padi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "My day",
   "lines": [
    [
     "A",
     "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok.",
     "In the morning I drink tea, then I take a poda-poda (minibus) to work."
    ],
    [
     "B",
     "Ivintɛm a de kuk ɛn wach TV wit mi famili.",
     "In the evening I cook and watch TV with my family."
    ],
    [
     "A",
     "Tide ren de kam.",
     "Today it’s raining."
    ],
    [
     "B",
     "Tumara a go go Bo.",
     "Tomorrow I’ll go to Bo."
    ],
    [
     "A",
     "Sɔnde wi de go bich.",
     "On Sunday we’re going to the beach."
    ],
    [
     "B",
     "A bin go makit yɛstade wit mi padi.",
     "I went to the market yesterday with my friend."
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker do in the morning?",
     "a": [
      "Drinks tea, then takes a poda-poda to work",
      "Drinks tea"
     ]
    },
    {
     "q": "What happens on Sunday?",
     "a": [
      "We are going to the beach",
      "They go to the beach"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 80 words) about your day and your plans. Start sentences with mɔnin tɛm, ivintɛm, tumara or Sɔnde.",
   "sub": "At least three different time words; one sentence about a routine and one about a plan.",
   "use": [
    "mɔnin tɛm",
    "ivintɛm"
   ],
   "model": [
    "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok. Ivintɛm a de kuk ɛn wach TV wit mi famili. Tumara a go go Bo. Sɔnde wi de go bich.",
    "The model opens each of four sentences with a different time word: a routine in the morning, a routine in the evening, tomorrow and Sunday."
   ]
  }
 },
 {
  "level": "A1",
  "title": "Asking simple questions: wetin, usay, omɔs",
  "goal": "Ask what, where and how much with wetin, usay and na omɔs.",
  "can": [
   "Ask Wetin yu want? and Wetin na yu nem?",
   "Ask Usay ... de? and Na omɔs?"
  ],
  "words": [
   [
    "usay",
    "where",
    "adv"
   ],
   [
    "omɔs",
    "how much",
    "pron"
   ],
   [
    "tawzin",
    "thousand",
    "num"
   ],
   [
    "tɛn",
    "ten",
    "num"
   ],
   [
    "ustɛm",
    "when",
    "adv"
   ],
   [
    "udat",
    "who",
    "pron"
   ],
   [
    "ɛn",
    "and",
    "conj"
   ],
   [
    "poda poda",
    "minibus",
    "n"
   ]
  ],
  "grammar": {
   "title": "Asking simple questions",
   "summary": "Ask what someone wants: Wetin yu want? (What do you want?)",
   "body": [
    "A question word opens the question. **Wetin** is “what”: **Wetin yu want?** (what do you want?) and **Kushɛ! Wetin na yu nem?** (hello! what’s your name?). The answer to the first is **A want fish** (I want fish).",
    "**Usay** is “where”, and it also comes first: **Mi nem na Fatmata. Usay yu de liv?** (my name is Fatmata; where do you live?), **Usay dis poda-poda de go?** (where is this poda-poda going?) and **Padi, usay di bank de?** (friend, where is the bank?). The last one starts by addressing the person with **padi** (friend).",
    "To ask a price, use **Na omɔs?** (how much is it?) as in **A want fish. Na omɔs?** The reply gives the amount: **Na tɛn tawzin** (it’s ten thousand). **Ɛn yu?** (and you?) turns the question back, as in **Mi nem na Mohamed. Ɛn yu?**",
    "The core-word list also gives **ustɛm** (when) and **udat** (who) as question words. No sentence in the course corpus shows them in use, so only their meanings are listed here; use the sentences above as your models. (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Wetin yu want?",
     "What do you want?"
    ],
    [
     "Mi nem na Fatmata. Usay yu de liv?",
     "My name is Fatmata. Where do you live?"
    ],
    [
     "Usay dis poda-poda de go?",
     "Where is this poda-poda going?"
    ],
    [
     "Padi, usay di bank de?",
     "Friend, where is the bank?"
    ],
    [
     "Kushɛ! Wetin na yu nem?",
     "Hello! What’s your name?"
    ],
    [
     "A want fish. Na omɔs?",
     "I want fish. How much is it?"
    ]
   ],
   "drills": [
    [
     "Say in Krio: What do you want?",
     [
      "Wetin yu want?"
     ]
    ],
    [
     "Say in Krio: My name is Fatmata. Where do you live?",
     [
      "Mi nem na Fatmata. Usay yu de liv?"
     ]
    ],
    [
     "Say in Krio: Where is this poda-poda going?",
     [
      "Usay dis poda-poda de go?"
     ]
    ],
    [
     "Say in Krio: Friend, where is the bank?",
     [
      "Padi, usay di bank de?"
     ]
    ],
    [
     "Say in Krio: Hello! What’s your name?",
     [
      "Kushɛ! Wetin na yu nem?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Questions at the market",
   "lines": [
    [
     "A",
     "Kushɛ! Wetin na yu nem?",
     "Hello! What’s your name?"
    ],
    [
     "B",
     "Mi nem na Mohamed. Ɛn yu?",
     "My name is Mohamed. And you?"
    ],
    [
     "A",
     "Mi nem na Fatmata. Usay yu de liv?",
     "My name is Fatmata. Where do you live?"
    ],
    [
     "B",
     "A de liv na Bo.",
     "I live in Bo."
    ],
    [
     "A",
     "Wetin yu want?",
     "What do you want?"
    ],
    [
     "B",
     "A want fish. Na omɔs?",
     "I want fish. How much is it?"
    ],
    [
     "A",
     "Na tɛn tawzin.",
     "It’s ten thousand."
    ]
   ],
   "qs": [
    {
     "q": "Where does Fatmata live in the dialogue?",
     "a": [
      "Bo",
      "In Bo"
     ]
    },
    {
     "q": "How much is the fish?",
     "a": [
      "Ten thousand",
      "It is ten thousand"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal register: greetings and address",
  "goal": "Greet and address people in a friendly, informal way with kushɛ and padi, and recognise the other greeting words in the word list.",
  "can": [
   "Greet with Kushɛ! and address a friend with Padi.",
   "Recognise kusheh, kabɔ and wɛlkɔm as greeting words and ask for help with Ɛp mi."
  ],
  "words": [
   [
    "kusheh",
    "hi (friendly, informal greeting)",
    "phrase"
   ],
   [
    "kabɔ",
    "welcome, hello",
    "phrase"
   ],
   [
    "wɛlkɔm",
    "welcome",
    "phrase"
   ],
   [
    "alaafia",
    "good health, peace",
    "n"
   ],
   [
    "alafia",
    "peace of mind, freedom from worry",
    "n"
   ],
   [
    "ɛp",
    "to help",
    "v"
   ],
   [
    "lɔs",
    "lost",
    "adj"
   ],
   [
    "kɔl",
    "to call",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite and informal address: greetings and padi",
   "summary": "Greet and give your name: Kushɛ! Mi nem na Fatmata, a de liv na Fritɔŋ. (Hello! My name is Fatmata, and I live in Freetown.)",
   "body": [
    "The everyday opening is **Kushɛ!** (hello): **Kushɛ! Wetin na yu nem?** (hello! what’s your name?) and **Kushɛ! Mi nem na Fatmata, a de liv na Fritɔŋ** (hello! my name is Fatmata and I live in Freetown). The word list also gives the spelling **kusheh**, glossed as a friendly, informal greeting, and **kabɔ** and **wɛlkɔm** for welcome.",
    "To speak to a friend or someone you want to approach in a friendly way, start with **padi** (friend): **Padi, usay di bank de?** (friend, where is the bank?). To close politely, use **tɛnki** and the farewell **a go si yu**: **A de dɔn ya, tɛnki** (I’m getting off here, thanks).",
    "To ask for help, the sentence is direct: **Ɛp mi, a dɔn lɔs!** (help me, I’m lost!). The word list gives **duya** as “please”, but no sentence shows its position, so it is listed here by meaning only.",
    "So far the corpus shows one informal pattern: friendly address with **padi** and the greeting **kushɛ / kusheh**. Which form suits a very formal occasion is not shown in these sentences, so ask a Krio speaker before using them with elders or officials. (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Kushɛ! Wetin na yu nem?",
     "Hello! What’s your name?"
    ],
    [
     "Kushɛ! Mi nem na Fatmata, a de liv na Fritɔŋ.",
     "Hello! My name is Fatmata, and I live in Freetown."
    ],
    [
     "Padi, usay di bank de?",
     "Friend, where is the bank?"
    ],
    [
     "A de dɔn ya, tɛnki.",
     "I’m getting off here, thanks."
    ],
    [
     "Ɛp mi, a dɔn lɔs!",
     "Help me, I’m lost!"
    ],
    [
     "a go si yu",
     "see you later"
    ]
   ],
   "drills": [
    [
     "Say in Krio: Hello! What’s your name?",
     [
      "Kushɛ! Wetin na yu nem?"
     ]
    ],
    [
     "Say in Krio: Hello! My name is Fatmata, and I live in Freetown.",
     [
      "Kushɛ! Mi nem na Fatmata, a de liv na Fritɔŋ."
     ]
    ],
    [
     "Say in Krio: Friend, where is the bank?",
     [
      "Padi, usay di bank de?"
     ]
    ],
    [
     "Say in Krio: I’m getting off here, thanks.",
     [
      "A de dɔn ya, tɛnki."
     ]
    ],
    [
     "Say in Krio: Help me, I’m lost!",
     [
      "Ɛp mi, a dɔn lɔs!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting and thanking",
   "lines": [
    [
     "A",
     "Kushɛ! Wetin na yu nem?",
     "Hello! What’s your name?"
    ],
    [
     "B",
     "Mi nem na Mohamed. Ɛn yu?",
     "My name is Mohamed. And you?"
    ],
    [
     "A",
     "Mi nem na Fatmata. Usay yu de liv?",
     "My name is Fatmata. Where do you live?"
    ],
    [
     "B",
     "Padi, usay di bank de?",
     "Friend, where is the bank?"
    ],
    [
     "A",
     "A de liv na Bo.",
     "I live in Bo."
    ],
    [
     "B",
     "A de dɔn ya, tɛnki.",
     "I’m getting off here, thanks."
    ]
   ],
   "qs": [
    {
     "q": "What does Mohamed say after giving his name?",
     "a": [
      "And you?"
     ]
    },
    {
     "q": "How does the speaker ask where the bank is?",
     "a": [
      "Friend, where is the bank?",
      "By addressing the person as friend"
     ]
    }
   ]
  },
  "text": {
   "title": "A day in Freetown",
   "kind": "Story",
   "paras": [
    [
     "Kushɛ! Mi nem na Fatmata, a de liv na Fritɔŋ. A de liv na Fritɔŋ ɛn a de wok na skul.",
     "Hello! My name is Fatmata, and I live in Freetown. I live in Freetown and I work at a school."
    ],
    [
     "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok. Ivintɛm a de kuk ɛn wach TV wit mi famili.",
     "In the morning I drink tea, then I take a poda-poda (minibus) to work. In the evening I cook and watch TV with my family."
    ],
    [
     "Padi, usay di bank de? A de dɔn ya, tɛnki.",
     "Friend, where is the bank? I’m getting off here, thanks."
    ]
   ],
   "qs": [
    {
     "q": "Where does Fatmata live?",
     "a": [
      "In Freetown",
      "Freetown"
     ]
    },
    {
     "q": "What does the speaker say at the end?",
     "a": [
      "Thanks, I’m getting off here",
      "Thanks"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 80 words) in which you greet someone, give your name and where you live, ask for help, and thank them.",
   "sub": "Starts with a greeting; gives name and home; includes Ɛp mi and a thank-you.",
   "use": [
    "ɛp",
    "lɔs"
   ],
   "model": [
    "Mi nem na Isata ɛn a de liv na Fritɔŋ. Padi, usay di bank de? Ɛp mi, a dɔn lɔs! A de dɔn ya, tɛnki.",
    "The model greets, names, asks politely for the way and for help, and thanks the helper."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Doing things in order: bifo, dɔn, ɛn",
  "goal": "Put actions in order with bifo (before), dɔn (then) and ɛn (and).",
  "can": [
   "Say what to do first with bifo.",
   "Join two actions with ɛn and a following step with dɔn."
  ],
  "words": [
   [
    "bifo",
    "before",
    "prep"
   ],
   [
    "apin",
    "to happen",
    "v"
   ],
   [
    "pɔda",
    "poda (minibus)",
    "n"
   ],
   [
    "drink",
    "to drink",
    "v"
   ],
   [
    "waka",
    "to walk",
    "v"
   ],
   [
    "kem",
    "to come",
    "v"
   ],
   [
    "luk",
    "to look, see",
    "v"
   ],
   [
    "tɛm",
    "time",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequence: bifo, dɔn and ɛn",
   "summary": "Say what comes before: Was yu an bifo yu it. (Wash your hands before you eat.)",
   "body": [
    "**Bifo** (before) puts one action ahead of another: **Was yu an bifo yu it** (wash your hands before you eat). The action that must come first is the first one named.",
    "To list steps in order, the sentence can follow the order of events. **Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok** (in the morning I drink tea, then I take a poda-poda to work) names drinking tea first and travelling second, and **dɔn** links them as “then”. You already know **dɔn** meaning “already”; this is the same word in a new position between two steps.",
    "Two actions of equal weight are joined with **ɛn** (and): **A de liv na Fritɔŋ ɛn a de wok na skul** (I live in Freetown and I work at a school) and **Ivintɛm a de kuk ɛn wach TV wit mi famili** (in the evening I cook and watch TV with my family).",
    "For an event that has just happened, **dɔn** is used before the verb: **Aksidɛnt dɔn apin, kɔl ambyulans!** (there’s been an accident; call an ambulance!) — first the event, then the action to take. (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Was yu an bifo yu it.",
     "Wash your hands before you eat."
    ],
    [
     "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok.",
     "In the morning I drink tea, then I take a poda-poda (minibus) to work."
    ],
    [
     "Aksidɛnt dɔn apin, kɔl ambyulans!",
     "There’s been an accident; call an ambulance!"
    ],
    [
     "Ivintɛm a de kuk ɛn wach TV wit mi famili.",
     "In the evening I cook and watch TV with my family."
    ],
    [
     "A de liv na Fritɔŋ ɛn a de wok na skul.",
     "I live in Freetown and I work at a school."
    ],
    [
     "A bin go makit yɛstade wit mi padi.",
     "I went to the market yesterday with my friend."
    ]
   ],
   "drills": [
    [
     "Say in Krio: Wash your hands before you eat.",
     [
      "Was yu an bifo yu it."
     ]
    ],
    [
     "Say in Krio: In the morning I drink tea, then I take a poda-poda (minibus) to work.",
     [
      "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok."
     ]
    ],
    [
     "Say in Krio: There’s been an accident; call an ambulance!",
     [
      "Aksidɛnt dɔn apin, kɔl ambyulans!"
     ]
    ],
    [
     "Say in Krio: In the evening I cook and watch TV with my family.",
     [
      "Ivintɛm a de kuk ɛn wach TV wit mi famili."
     ]
    ],
    [
     "Say in Krio: I live in Freetown and I work at a school.",
     [
      "A de liv na Fritɔŋ ɛn a de wok na skul."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "First this, then that",
   "lines": [
    [
     "A",
     "Was yu an bifo yu it.",
     "Wash your hands before you eat."
    ],
    [
     "B",
     "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok.",
     "In the morning I drink tea, then I take a poda-poda (minibus) to work."
    ],
    [
     "A",
     "Ivintɛm a de kuk ɛn wach TV wit mi famili.",
     "In the evening I cook and watch TV with my family."
    ],
    [
     "B",
     "Aksidɛnt dɔn apin, kɔl ambyulans!",
     "There’s been an accident; call an ambulance!"
    ],
    [
     "A",
     "A de liv na Fritɔŋ ɛn a de wok na skul.",
     "I live in Freetown and I work at a school."
    ],
    [
     "B",
     "A bin go makit yɛstade wit mi padi.",
     "I went to the market yesterday with my friend."
    ]
   ],
   "qs": [
    {
     "q": "When should you wash your hands?",
     "a": [
      "Before you eat",
      "Before eating"
     ]
    },
    {
     "q": "What does the speaker do after drinking tea?",
     "a": [
      "Takes a poda-poda to work",
      "Goes to work by poda-poda"
     ]
    }
   ]
  },
  "text": {
   "title": "My week",
   "kind": "Story",
   "paras": [
    [
     "Mɔnin tɛm a de drink ti, dɔn a de tek pɔda pɔda go wok. Ivintɛm a de kuk ɛn wach TV wit mi famili.",
     "In the morning I drink tea, then I take a poda-poda (minibus) to work. In the evening I cook and watch TV with my family."
    ],
    [
     "A de liv na Fritɔŋ ɛn a de wok na skul.",
     "I live in Freetown and I work at a school."
    ],
    [
     "A bin go makit yɛstade wit mi padi. Tumara a go go Bo.",
     "I went to the market yesterday with my friend. Tomorrow I’ll go to Bo."
    ]
   ],
   "qs": [
    {
     "q": "What did the speaker do yesterday?",
     "a": [
      "Went to the market with a friend",
      "Went to the market"
     ]
    },
    {
     "q": "Where will the speaker go tomorrow?",
     "a": [
      "Bo",
      "To Bo"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Plural and “they”: dɛn and dɛm",
  "goal": "Mark a group with dɛn or dɛm after a noun and use dɛn as “they”.",
  "can": [
   "Say my friends with mi padi dɛm and children with pikin dɛn.",
   "Use dɛn before a verb for “they”."
  ],
  "words": [
   [
    "dɛn",
    "they; plural marker",
    "pron"
   ],
   [
    "dɛm",
    "plural marker (variant spelling)",
    "pron"
   ],
   [
    "pul",
    "to pull, to move",
    "v"
   ],
   [
    "mitin",
    "meeting",
    "n"
   ],
   [
    "stil",
    "still",
    "adv"
   ],
   [
    "bɔl",
    "ball",
    "n"
   ],
   [
    "provins",
    "province",
    "n"
   ],
   [
    "intanɛt",
    "internet",
    "n"
   ],
   [
    "gi",
    "to give",
    "v"
   ]
  ],
  "grammar": {
   "title": "Plural nouns and “they”",
   "summary": "Mark a group with dɛm: A lɛk fɔ ple futbɔl wit mi padi dɛm. (I like playing football with my friends.)",
   "body": [
    "After a noun, **dɛn** or **dɛm** marks a group. **A lɛk fɔ ple futbɔl wit mi padi dɛm** has **padi dɛm** (friends), and **skul na intanɛt gi pikin dɛn na provins chans fɔ lan** has **pikin dɛn** (children). Both spellings occur.",
    "After a number, the noun stays plain: **A gɛt tri pikin** (I have three children) and **A gɛt wan brɔda ɛn tu sista** (I have one brother and two sisters). So the group marker is not needed when a number already shows how many.",
    "Before a verb, **dɛn** means “they”: **I lɛk se dɛn go pul di mitin pan ɔda de** (it seems they will move the meeting to another day) and **Ivin tu so ren bin de kam, dɛn stil ple di bɔl** (even though it was raining, they still played the match).",
    "The same shape does both jobs; the position tells you which: after a noun it marks the group, before a verb it is the subject “they”. The core-word list also shows the phrase **Dɛn se dis chɔch dɔn ol wan tawzin ia** (they say this church is a thousand years old) with dɛn as “they”. (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "A lɛk fɔ ple futbɔl wit mi padi dɛm.",
     "I like playing football with my friends."
    ],
    [
     "Na wan sayd, skul na intanɛt gi pikin dɛn na provins chans fɔ lan; na di ɔda sayd, nɔto ɔl os gɛt gud intanɛt.",
     "On the one hand, school over the internet gave children in the provinces a chance to learn; on the other, not every house has good internet."
    ],
    [
     "A gɛt tri pikin.",
     "I have three children."
    ],
    [
     "I lɛk se dɛn go pul di mitin pan ɔda de.",
     "It seems they will move the meeting to another day."
    ],
    [
     "Ivin tu so ren bin de kam, dɛn stil ple di bɔl.",
     "Even though it was raining, they still played the match."
    ],
    [
     "Dɛn se dis chɔch dɔn ol wan tawzin ia.",
     "They say this church is a thousand years old."
    ]
   ],
   "drills": [
    [
     "Say in Krio: I like playing football with my friends.",
     [
      "A lɛk fɔ ple futbɔl wit mi padi dɛm."
     ]
    ],
    [
     "Say in Krio: I have three children.",
     [
      "A gɛt tri pikin."
     ]
    ],
    [
     "Say in Krio: It seems they will move the meeting to another day.",
     [
      "I lɛk se dɛn go pul di mitin pan ɔda de."
     ]
    ],
    [
     "Say in Krio: Even though it was raining, they still played the match.",
     [
      "Ivin tu so ren bin de kam, dɛn stil ple di bɔl."
     ]
    ],
    [
     "Say in Krio: They say this church is a thousand years old.",
     [
      "Dɛn se dis chɔch dɔn ol wan tawzin ia."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Friends and plans",
   "lines": [
    [
     "A",
     "A lɛk fɔ ple futbɔl wit mi padi dɛm.",
     "I like playing football with my friends."
    ],
    [
     "B",
     "A gɛt tri pikin.",
     "I have three children."
    ],
    [
     "A",
     "I lɛk se dɛn go pul di mitin pan ɔda de.",
     "It seems they will move the meeting to another day."
    ],
    [
     "B",
     "Ivin tu so ren bin de kam, dɛn stil ple di bɔl.",
     "Even though it was raining, they still played the match."
    ],
    [
     "A",
     "A gɛt wan brɔda ɛn tu sista.",
     "I have one brother and two sisters."
    ],
    [
     "B",
     "Dɛn se dis chɔch dɔn ol wan tawzin ia.",
     "They say this church is a thousand years old."
    ]
   ],
   "qs": [
    {
     "q": "Who does the speaker play football with?",
     "a": [
      "Friends",
      "My friends"
     ]
    },
    {
     "q": "What is said to be a thousand years old?",
     "a": [
      "This church",
      "The church"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Saying what you like to do: fɔ + verb",
  "goal": "Use fɔ before a verb for “to do” after lɛk, na and chans.",
  "can": [
   "Say A lɛk fɔ ple ... for what you like doing.",
   "Say what the best thing is with na fɔ and a chance with chans fɔ."
  ],
  "words": [
   [
    "lɛk",
    "to like",
    "v"
   ],
   [
    "join",
    "to join, combine",
    "v"
   ],
   [
    "lan",
    "to learn",
    "v"
   ],
   [
    "chans",
    "chance",
    "n"
   ],
   [
    "bɛst",
    "best",
    "adj"
   ],
   [
    "gud",
    "good",
    "adj"
   ],
   [
    "nɔto",
    "not (nɔto ɔl = not every)",
    "particle"
   ],
   [
    "ɔl",
    "all, every",
    "adj"
   ]
  ],
  "grammar": {
   "title": "The infinitive: fɔ + verb",
   "summary": "Say what you like doing: A lɛk fɔ ple futbɔl wit mi padi dɛm. (I like playing football with my friends.)",
   "body": [
    "**Fɔ** before a verb gives “to do”: **A lɛk fɔ ple futbɔl wit mi padi dɛm** (I like playing football with my friends). The verb of liking comes first and **fɔ ple** follows.",
    "**Na fɔ** is used to say what something is: **So, to mi, di bɛst na fɔ join di tu** (so, in my view, the best thing is to combine the two). Here fɔ + verb stands where a noun could stand.",
    "After a noun, **fɔ** gives the purpose: **skul na intanɛt gi pikin dɛn na provins chans fɔ lan** (school over the internet gave children in the provinces a chance to learn). The phrase **chans fɔ lan** means “a chance to learn”.",
    "You already know a different **fɔ** right after the subject, meaning “have to”: **A nɔ de wok tide, bɔt a fɔ go makit** (I’m not working today, but I have to go to the market). So **a fɔ go** is “I must go”, while **lɛk fɔ ple**, **na fɔ join** and **chans fɔ lan** are “to ...”. (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "A lɛk fɔ ple futbɔl wit mi padi dɛm.",
     "I like playing football with my friends."
    ],
    [
     "So, to mi, di bɛst na fɔ join di tu.",
     "So, in my view, the best thing is to combine the two."
    ],
    [
     "Na wan sayd, skul na intanɛt gi pikin dɛn na provins chans fɔ lan; na di ɔda sayd, nɔto ɔl os gɛt gud intanɛt.",
     "On the one hand, school over the internet gave children in the provinces a chance to learn; on the other, not every house has good internet."
    ],
    [
     "A nɔ de wok tide, bɔt a fɔ go makit.",
     "I’m not working today, but I have to go to the market."
    ],
    [
     "A de wek ali mek a nɔ let.",
     "I get up early so that I won’t be late."
    ]
   ],
   "drills": [
    [
     "Say in Krio: I like playing football with my friends.",
     [
      "A lɛk fɔ ple futbɔl wit mi padi dɛm."
     ]
    ],
    [
     "Say in Krio: So, in my view, the best thing is to combine the two.",
     [
      "So, to mi, di bɛst na fɔ join di tu."
     ]
    ],
    [
     "Say in Krio: On the one hand, school over the internet gave children in the provinces a chance to learn; on the other, not every house has good internet.",
     [
      "Na wan sayd, skul na intanɛt gi pikin dɛn na provins chans fɔ lan; na di ɔda sayd, nɔto ɔl os gɛt gud intanɛt."
     ]
    ],
    [
     "Say in Krio: I’m not working today, but I have to go to the market.",
     [
      "A nɔ de wok tide, bɔt a fɔ go makit."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What do you like to do?",
   "lines": [
    [
     "A",
     "A lɛk fɔ ple futbɔl wit mi padi dɛm.",
     "I like playing football with my friends."
    ],
    [
     "B",
     "So, to mi, di bɛst na fɔ join di tu.",
     "So, in my view, the best thing is to combine the two."
    ],
    [
     "A",
     "A nɔ de wok tide, bɔt a fɔ go makit.",
     "I’m not working today, but I have to go to the market."
    ],
    [
     "B",
     "Sɔnde wi de go bich.",
     "On Sunday we’re going to the beach."
    ],
    [
     "A",
     "Wi tim win!",
     "Our team won!"
    ],
    [
     "B",
     "A de wek ali mek a nɔ let.",
     "I get up early so that I won’t be late."
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker like to do?",
     "a": [
      "Play football with friends",
      "Play football"
     ]
    },
    {
     "q": "Why does the speaker get up early?",
     "a": [
      "So as not to be late",
      "So that they won’t be late"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 80 words) about what you like to do and what you think is best. Use lɛk fɔ for a liking and na fɔ for what is best.",
   "sub": "Uses lɛk fɔ; uses na fɔ; one plan or routine.",
   "use": [
    "lɛk",
    "join"
   ],
   "model": [
    "A lɛk fɔ ple futbɔl wit mi padi dɛm. Sɔnde wi de go bich. So, to mi, di bɛst na fɔ join di tu. Wi tim win!",
    "The model states a liking with lɛk fɔ, a Sunday plan, an opinion with na fɔ, and a short cheer."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and polite requests: commands, Ɛp mi and padi",
  "goal": "Give plain commands and urgent requests, and soften or address a request with padi.",
  "can": [
   "Give a plain command with the bare verb: Go si dɔkta.",
   "Make a negative command with nɔ and ask for help with Ɛp mi."
  ],
  "words": [
   [
    "duya",
    "please",
    "phrase"
   ],
   [
    "plaba",
    "trouble, argument",
    "n"
   ],
   [
    "si",
    "to see",
    "v"
   ],
   [
    "was",
    "to wash",
    "v"
   ],
   [
    "alagba",
    "VIP, important man",
    "n"
   ],
   [
    "mek",
    "to make, to cause",
    "v"
   ],
   [
    "mekes",
    "hurry up",
    "v"
   ],
   [
    "timap",
    "stand up",
    "v"
   ],
   [
    "sidɔm",
    "sit down",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal and polite requests: register in commands",
   "summary": "Give a plain command: Go si dɔkta. (Go and see a doctor.)",
   "body": [
    "A plain command is the bare verb: **Go si dɔkta** (go and see a doctor) and **Was yu an bifo yu it** (wash your hands before you eat). No extra word is needed. The core-word list gives other bare commands by meaning: **mekes** (hurry up), **timap** (stand up) and **sidɔm** (sit down).",
    "A negative command puts **nɔ** before the verb: **Nɔ̀ mêk plábà!** (don’t cause trouble!). This spelling carries tone marks in its source; the words are **nɔ mek plaba**.",
    "Requests for urgent help are also short and direct: **Ɛp mi, a dɔn lɔs!** (help me, I’m lost!) and **Aksidɛnt dɔn apin, kɔl ambyulans!** (there’s been an accident; call an ambulance!). To ask a person for information, begin by addressing them: **Padi, usay di bank de?** (friend, where is the bank?).",
    "The word list gives **duya** as “please” and **alagba** as “VIP, important man”, which suggests a way to soften a request and a respectful label. No sentence in the corpus shows either in use, so their placement is not taught here; ask a Krio speaker how to use them. (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Go si dɔkta.",
     "Go and see a doctor."
    ],
    [
     "Was yu an bifo yu it.",
     "Wash your hands before you eat."
    ],
    [
     "Nɔ̀ mêk plábà!",
     "Don’t cause trouble!"
    ],
    [
     "Ɛp mi, a dɔn lɔs!",
     "Help me, I’m lost!"
    ],
    [
     "Aksidɛnt dɔn apin, kɔl ambyulans!",
     "There’s been an accident; call an ambulance!"
    ],
    [
     "Padi, usay di bank de?",
     "Friend, where is the bank?"
    ]
   ],
   "drills": [
    [
     "Say in Krio: Go and see a doctor.",
     [
      "Go si dɔkta."
     ]
    ],
    [
     "Say in Krio: Wash your hands before you eat.",
     [
      "Was yu an bifo yu it."
     ]
    ],
    [
     "Say in Krio: Don’t cause trouble!",
     [
      "Nɔ̀ mêk plábà!"
     ]
    ],
    [
     "Say in Krio: Help me, I’m lost!",
     [
      "Ɛp mi, a dɔn lɔs!"
     ]
    ],
    [
     "Say in Krio: There’s been an accident; call an ambulance!",
     [
      "Aksidɛnt dɔn apin, kɔl ambyulans!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking for help",
   "lines": [
    [
     "A",
     "Padi, usay di bank de?",
     "Friend, where is the bank?"
    ],
    [
     "B",
     "Ɛp mi, a dɔn lɔs!",
     "Help me, I’m lost!"
    ],
    [
     "A",
     "Go si dɔkta.",
     "Go and see a doctor."
    ],
    [
     "B",
     "Aksidɛnt dɔn apin, kɔl ambyulans!",
     "There’s been an accident; call an ambulance!"
    ],
    [
     "A",
     "Was yu an bifo yu it.",
     "Wash your hands before you eat."
    ],
    [
     "B",
     "Nɔ̀ mêk plábà!",
     "Don’t cause trouble!"
    ]
   ],
   "qs": [
    {
     "q": "What does the lost speaker say?",
     "a": [
      "Help me, I’m lost",
      "Help me"
     ]
    },
    {
     "q": "What should you do to avoid trouble, according to the last line?",
     "a": [
      "Don’t cause trouble",
      "Not cause trouble"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Emphasis and degree: bad, kpatakpata, pas",
  "goal": "Strengthen a statement with bad, kpatakpata, pas, stil and ɔltogɛda.",
  "can": [
   "Say very happy with gladi bad and tasty with swit pas.",
   "Use kpatakpata (completely), stil (still) and ɔltogɛda (entirely)."
  ],
  "words": [
   [
    "bad",
    "very (after an adjective)",
    "adv"
   ],
   [
    "kpatakpata",
    "completely",
    "adv"
   ],
   [
    "bɔku",
    "many, a lot of",
    "adj"
   ],
   [
    "ɔltogɛda",
    "entirely",
    "adv"
   ],
   [
    "vidio",
    "video",
    "n"
   ],
   [
    "natin",
    "nothing",
    "pron"
   ],
   [
    "kin",
    "can",
    "particle"
   ],
   [
    "ples",
    "place",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and degree",
   "summary": "Say very happy: Tide a gladi bad. (Today I’m very happy.)",
   "body": [
    "**Bad** after an adjective makes it stronger: **Tide a gladi bad** (today I’m very happy). **Pas** can do a similar job: **Di chɔp swit pas!** (the food is really tasty!). You know **pas** as “more than” from comparisons like **Fritɔŋ big pas Bo**; here it follows the adjective with no second term.",
    "**Kpatakpata** means “completely”: **Dì rên wê kám tìdê dɔ̀n sôk mî kpátákpátá** (the rain that came today got me completely soaked). The source writes tone marks; the adverb comes at the end of the sentence.",
    "**Bɔku** marks a large amount: **Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples** (even though you can learn many things from videos, nothing can take a teacher’s place). **Stil** (still) appears in **Ivin tu so ren bin de kam, dɛn stil ple di bɔl** (even though it was raining, they still played the match).",
    "To soften a disagreement, **ɔltogɛda** (entirely) follows the negated verb: **A nɔ gri wit yu ɔltogɛda** (I don’t entirely agree with you). (Authored explanation from the course’s own sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Tide a gladi bad.",
     "Today I’m very happy."
    ],
    [
     "Dì rên wê kám tìdê dɔ̀n sôk mî kpátákpátá.",
     "The rain that came today got me completely soaked."
    ],
    [
     "Di chɔp swit pas!",
     "The food is really tasty!"
    ],
    [
     "Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples.",
     "Even though you can learn many things from videos, nothing can take a teacher’s place."
    ],
    [
     "Ivin tu so ren bin de kam, dɛn stil ple di bɔl.",
     "Even though it was raining, they still played the match."
    ],
    [
     "A nɔ gri wit yu ɔltogɛda.",
     "I don’t entirely agree with you."
    ]
   ],
   "drills": [
    [
     "Say in Krio: Today I’m very happy.",
     [
      "Tide a gladi bad."
     ]
    ],
    [
     "Say in Krio: The rain that came today got me completely soaked.",
     [
      "Dì rên wê kám tìdê dɔ̀n sôk mî kpátákpátá."
     ]
    ],
    [
     "Say in Krio: The food is really tasty!",
     [
      "Di chɔp swit pas!"
     ]
    ],
    [
     "Say in Krio: Even though it was raining, they still played the match.",
     [
      "Ivin tu so ren bin de kam, dɛn stil ple di bɔl."
     ]
    ],
    [
     "Say in Krio: I don’t entirely agree with you.",
     [
      "A nɔ gri wit yu ɔltogɛda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the match",
   "lines": [
    [
     "A",
     "Ivin tu so ren bin de kam, dɛn stil ple di bɔl.",
     "Even though it was raining, they still played the match."
    ],
    [
     "B",
     "Wi tim win!",
     "Our team won!"
    ],
    [
     "A",
     "Tide a gladi bad.",
     "Today I’m very happy."
    ],
    [
     "B",
     "Di chɔp swit pas!",
     "The food is really tasty!"
    ],
    [
     "A",
     "A nɔ gri wit yu ɔltogɛda.",
     "I don’t entirely agree with you."
    ],
    [
     "B",
     "Tide ren de kam.",
     "Today it’s raining."
    ]
   ],
   "qs": [
    {
     "q": "Did the rain stop the match?",
     "a": [
      "No, they still played",
      "No"
     ]
    },
    {
     "q": "How does the speaker feel today?",
     "a": [
      "Very happy",
      "Happy"
     ]
    }
   ]
  },
  "text": {
   "title": "A rainy match day",
   "kind": "Story",
   "paras": [
    [
     "Tide ren de kam. Ivin tu so ren bin de kam, dɛn stil ple di bɔl.",
     "Today it’s raining. Even though it was raining, they still played the match."
    ],
    [
     "Wi tim win! Tide a gladi bad.",
     "Our team won! Today I’m very happy."
    ],
    [
     "Di chɔp swit pas! A nɔ gri wit yu ɔltogɛda.",
     "The food is really tasty! I don’t entirely agree with you."
    ]
   ],
   "qs": [
    {
     "q": "What happened despite the rain?",
     "a": [
      "They still played the match",
      "The match was still played"
     ]
    },
    {
     "q": "What is said about the food?",
     "a": [
      "It is really tasty",
      "Really tasty"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register: exclamations and measured statements",
  "goal": "Tell short, lively exclamations (Wi tim win!, Astafulay!) from measured written-style statements (Na tru se i dia, bɔt i wɔt am).",
  "can": [
   "Recognise exclamations with !: Wi tim win! Di chɔp swit pas!",
   "Make a measured statement with Na tru se ... bɔt ... and a reported one with Dɛn se ..."
  ],
  "words": [
   [
    "astafulay",
    "God forbid! oh my goodness!",
    "intj"
   ],
   [
    "dia",
    "expensive",
    "adj"
   ],
   [
    "wɔt",
    "worth",
    "adj"
   ],
   [
    "ol",
    "old",
    "adj"
   ],
   [
    "ia",
    "year",
    "n"
   ],
   [
    "ɔlman",
    "everyone",
    "pron"
   ],
   [
    "tru",
    "true",
    "adj"
   ],
   [
    "ilɛk",
    "although (ilɛk se)",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: exclamations and measured statements",
   "summary": "Cheer informally: Wi tim win! (Our team won!)",
   "body": [
    "Short exclamations are lively and informal in the course’s sentences: **Wi tim win!** (our team won!) and **Di chɔp swit pas!** (the food is really tasty!). They are one clause, they end with an exclamation mark and they carry feeling rather than information.",
    "The interjection **astafulay** (“God forbid! It can’t be so!”) opens an even more emotional one: **Àstáfùlây! Yù dɔ̀n sɛ̂l dì ôs wìtâwt tɛ̂l mî?** (oh my goodness! you sold the house without telling me?). The source gives tone marks.",
    "Measured statements, as in a report or an essay, weigh two sides and name their source: **Na tru se i dia, bɔt i wɔt am** (it’s true it’s expensive, but it’s worth it), **Dɛn se dis chɔch dɔn ol wan tawzin ia** (they say this church is a thousand years old) and **Ilɛk se di wok bɔku, ɔlman de ɛp ɛn ɔda** (although there is a lot of work, everyone is helping each other).",
    "So you can choose the register: an exclamation for a reaction among friends, a longer statement with **na tru se ... bɔt**, **dɛn se** or **ilɛk se** when you want to sound measured. This contrast is drawn from these sentences; awaiting native-speaker review."
   ],
   "ex": [
    [
     "Wi tim win!",
     "Our team won!"
    ],
    [
     "Di chɔp swit pas!",
     "The food is really tasty!"
    ],
    [
     "Àstáfùlây! Yù dɔ̀n sɛ̂l dì ôs wìtâwt tɛ̂l mî?",
     "Oh my goodness! You sold the house without telling me?"
    ],
    [
     "Na tru se i dia, bɔt i wɔt am.",
     "It’s true it’s expensive, but it’s worth it."
    ],
    [
     "Dɛn se dis chɔch dɔn ol wan tawzin ia.",
     "They say this church is a thousand years old."
    ],
    [
     "Ilɛk se di wok bɔku, ɔlman de ɛp ɛn ɔda.",
     "Although there is a lot of work, everyone is helping each other."
    ]
   ],
   "drills": [
    [
     "Say in Krio: Our team won!",
     [
      "Wi tim win!"
     ]
    ],
    [
     "Say in Krio: The food is really tasty!",
     [
      "Di chɔp swit pas!"
     ]
    ],
    [
     "Say in Krio: It’s true it’s expensive, but it’s worth it.",
     [
      "Na tru se i dia, bɔt i wɔt am."
     ]
    ],
    [
     "Say in Krio: They say this church is a thousand years old.",
     [
      "Dɛn se dis chɔch dɔn ol wan tawzin ia."
     ]
    ],
    [
     "Say in Krio: Although there is a lot of work, everyone is helping each other.",
     [
      "Ilɛk se di wok bɔku, ɔlman de ɛp ɛn ɔda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cheering and weighing",
   "lines": [
    [
     "A",
     "Wi tim win!",
     "Our team won!"
    ],
    [
     "B",
     "Di chɔp swit pas!",
     "The food is really tasty!"
    ],
    [
     "A",
     "Na tru se i dia, bɔt i wɔt am.",
     "It’s true it’s expensive, but it’s worth it."
    ],
    [
     "B",
     "Dɛn se dis chɔch dɔn ol wan tawzin ia.",
     "They say this church is a thousand years old."
    ],
    [
     "A",
     "Ilɛk se di wok bɔku, ɔlman de ɛp ɛn ɔda.",
     "Although there is a lot of work, everyone is helping each other."
    ],
    [
     "B",
     "Àstáfùlây! Yù dɔ̀n sɛ̂l dì ôs wìtâwt tɛ̂l mî?",
     "Oh my goodness! You sold the house without telling me?"
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker say about the price?",
     "a": [
      "It is expensive but worth it",
      "Expensive, but worth it"
     ]
    },
    {
     "q": "Who is helping each other?",
     "a": [
      "Everyone",
      "Everybody"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 100 words): first a short cheerful exclamation, then two measured statements that weigh a cost against a benefit or say what is reported.",
   "sub": "One exclamation; one Na tru se ... bɔt ...; one Dɛn se ... or Ilɛk se ...",
   "use": [
    "dia",
    "wɔt"
   ],
   "model": [
    "Wi tim win! Di chɔp swit pas! Na tru se i dia, bɔt i wɔt am. Dɛn se dis chɔch dɔn ol wan tawzin ia.",
    "The model moves from two informal exclamations to a measured concession and a reported statement."
   ]
  },
  "situations": [
   {
    "prompt": "Your team has just won and you shout to your friends in a lively, feeling-filled reaction.",
    "criteria": [
     "Uses a short one-clause exclamation",
     "Says the team won"
    ],
    "model": [
     "Wi tim win!",
     "Our team won!"
    ],
    "evidence": [
     "Wi tim win!",
     "Our team won!"
    ]
   },
   {
    "prompt": "You are writing a measured essay sentence that weighs two sides: something is expensive, but it is worth it.",
    "criteria": [
     "Opens by granting the first side",
     "Contrasts it with the second side using a but-word"
    ],
    "model": [
     "Na tru se i dia, bɔt i wɔt am.",
     "It’s true it’s expensive, but it’s worth it."
    ],
    "evidence": [
     "Na tru se i dia, bɔt i wɔt am.",
     "It’s true it’s expensive, but it’s worth it."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Cohesion across sentences: di tu, ɔda, so",
  "goal": "Refer back with di tu and ɔda and close an argument with so.",
  "can": [
   "Use di tu to point back to two things already named.",
   "Use wan ... ɔda and so to organise and conclude a paragraph."
  ],
  "words": [
   [
    "ɔda",
    "other, another",
    "adj"
   ],
   [
    "sayd",
    "side",
    "n"
   ],
   [
    "layf",
    "life",
    "n"
   ],
   [
    "pre",
    "expensive (of life)",
    "adj"
   ],
   [
    "men",
    "main",
    "adj"
   ],
   [
    "tin",
    "thing",
    "n"
   ],
   [
    "siti",
    "city",
    "n"
   ],
   [
    "ɛdyukeshɔn",
    "education",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cohesion across sentences: referring back",
   "summary": "Refer back to two things: So, to mi, di bɛst na fɔ join di tu. (So, in my view, the best thing is to combine the two.)",
   "body": [
    "Look at how the closing sentence refers back: **So, to mi, di bɛst na fɔ join di tu** (so, in my view, the best thing is to combine the two). **Di tu** (the two) stands for the two things named just before, school over the internet and the teacher: **Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples** (even though you can learn many things from videos, nothing can take a teacher’s place).",
    "The word **ɔda** carries several kinds of reference. In **Na wan sayd, di big siti gɛt wok; na di ɔda sayd, layf na de pre** (on the one hand the big city has work; on the other, life there is expensive) it points to the second of two sides. In **ɔlman de ɛp ɛn ɔda** (everyone is helping each other) it is “each other”, and in **pan ɔda de** (on another day) it is “another”.",
    "The pair **na wan sayd ... na di ɔda sayd** is the frame that holds two sentences together, and **de** in **layf na de pre** refers back to the big city (“there”). The opening phrase **So** and **to mi** then give the conclusion.",
    "To build a paragraph in this way: set out two sides with **na wan sayd ... na di ɔda sayd**, point back with **di tu**, and finish with **so, to mi ...**. (Authored explanation from the course’s sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "So, to mi, di bɛst na fɔ join di tu.",
     "So, in my view, the best thing is to combine the two."
    ],
    [
     "Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples.",
     "Even though you can learn many things from videos, nothing can take a teacher’s place."
    ],
    [
     "Na wan sayd, di big siti gɛt wok; na di ɔda sayd, layf na de pre.",
     "On the one hand the big city has work; on the other, life there is expensive."
    ],
    [
     "Ilɛk se di wok bɔku, ɔlman de ɛp ɛn ɔda.",
     "Although there is a lot of work, everyone is helping each other."
    ],
    [
     "I lɛk se dɛn go pul di mitin pan ɔda de.",
     "It seems they will move the meeting to another day."
    ],
    [
     "To mi, ɛdyukeshɔn na di men tin.",
     "In my view, education is the main thing."
    ]
   ],
   "drills": [
    [
     "Say in Krio: So, in my view, the best thing is to combine the two.",
     [
      "So, to mi, di bɛst na fɔ join di tu."
     ]
    ],
    [
     "Say in Krio: Even though you can learn many things from videos, nothing can take a teacher’s place.",
     [
      "Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples."
     ]
    ],
    [
     "Say in Krio: On the one hand the big city has work; on the other, life there is expensive.",
     [
      "Na wan sayd, di big siti gɛt wok; na di ɔda sayd, layf na de pre."
     ]
    ],
    [
     "Say in Krio: Although there is a lot of work, everyone is helping each other.",
     [
      "Ilɛk se di wok bɔku, ɔlman de ɛp ɛn ɔda."
     ]
    ],
    [
     "Say in Krio: It seems they will move the meeting to another day.",
     [
      "I lɛk se dɛn go pul di mitin pan ɔda de."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two sides of the question",
   "lines": [
    [
     "A",
     "Na wan sayd, di big siti gɛt wok; na di ɔda sayd, layf na de pre.",
     "On the one hand the big city has work; on the other, life there is expensive."
    ],
    [
     "B",
     "To mi, ɛdyukeshɔn na di men tin.",
     "In my view, education is the main thing."
    ],
    [
     "A",
     "Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples.",
     "Even though you can learn many things from videos, nothing can take a teacher’s place."
    ],
    [
     "B",
     "Ilɛk se di wok bɔku, ɔlman de ɛp ɛn ɔda.",
     "Although there is a lot of work, everyone is helping each other."
    ],
    [
     "A",
     "So, to mi, di bɛst na fɔ join di tu.",
     "So, in my view, the best thing is to combine the two."
    ],
    [
     "B",
     "I lɛk se dɛn go pul di mitin pan ɔda de.",
     "It seems they will move the meeting to another day."
    ]
   ],
   "qs": [
    {
     "q": "What is the speaker’s conclusion?",
     "a": [
      "The best thing is to combine the two",
      "Combine the two"
     ]
    },
    {
     "q": "What does the big city have, and what is life there like?",
     "a": [
      "Work; life there is expensive",
      "It has work but life is expensive"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 100 words) that set out two sides of a question with na wan sayd ... na di ɔda sayd, add your view with to mi, and close with so.",
   "sub": "Uses na wan sayd ... na di ɔda sayd; gives a view with to mi; ends with so and a reference such as di tu.",
   "use": [
    "ɔda",
    "sayd"
   ],
   "model": [
    "Na wan sayd, di big siti gɛt wok; na di ɔda sayd, layf na de pre. Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples. To mi, ɛdyukeshɔn na di men tin. So, to mi, di bɛst na fɔ join di tu.",
    "The model sets out a side, adds a contrast and a view, and closes with so and di tu referring back."
   ]
  }
 }
]);
