import { advBlock } from './_adv.js';

// Low German B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NDS = advBlock('nds', 15, [
 {
  "level": "A1",
  "title": "Saying no with nich, keen and nix",
  "goal": "I can say no with nich, keen, nix, nüms and nienich and answer Jo or Nee.",
  "can": [
   "I can negate a clause with nich: Se is nich hier.",
   "I can negate a noun with keen: Ik bün keen Dokter.",
   "I can say nothing, nobody and never with nix, nüms and nienich."
  ],
  "words": [
   [
    "nich",
    "not",
    "adv"
   ],
   [
    "keen",
    "no, not a",
    "det"
   ],
   [
    "nix",
    "nothing",
    "pron"
   ],
   [
    "nüms",
    "nobody",
    "pron"
   ],
   [
    "nienich",
    "never",
    "adv"
   ],
   [
    "Tied",
    "time",
    "n"
   ],
   [
    "Fleesch",
    "meat",
    "n"
   ],
   [
    "Eier",
    "eggs",
    "n"
   ],
   [
    "Probleem",
    "problem",
    "n"
   ],
   [
    "Engelsch",
    "English",
    "n"
   ],
   [
    "Speel",
    "game",
    "n"
   ]
  ],
  "grammar": {
   "title": "Negation: nich, keen, nix",
   "summary": "Se is nich hier. means She's not here, and Ik bün keen Dokter. means I'm not a doctor.",
   "body": [
    "To negate a verb or a whole clause put **nich** after it: **Se is nich hier.** (She's not here.) and **Do dat nich.** (Do not do that.)",
    "To negate a noun use **keen** before it, like English \"no\" or \"not a\": **Ik bün keen Dokter.** (I'm not a doctor.), **Ik mag keen Eier.** (I don't care for eggs.) and **Tom hett keen Huus.** (Tom doesn't have a house.)",
    "Use **nix** for nothing or anything: **Ik heff nix to seggen.** (I have nothing to say.) Use **nüms** for nobody: **Nüms snackt mit mi.** (Nobody speaks to me.) Use **nienich** for never: **Een Spraak is nienich noog.** (One language is never enough.)",
    "To answer a question, **Jo** is yes and **Nee** is no: **Jo, dat is mien Huus.** (Yes, that's my house.) and **Nee, sett di dal.** (No, sit down.)"
   ],
   "ex": [
    [
     "Se is nich hier.",
     "She's not here."
    ],
    [
     "Ik bün keen Dokter.",
     "I'm not a doctor."
    ],
    [
     "Ik mag keen Eier.",
     "I don't care for eggs."
    ],
    [
     "Ik heff nix to seggen.",
     "I have nothing to say."
    ],
    [
     "Nüms snackt mit mi.",
     "Nobody speaks to me."
    ],
    [
     "Een Spraak is nienich noog.",
     "One language is never enough."
    ]
   ],
   "drills": [
    [
     "Say in Low German: She's not here.",
     [
      "Se is nich hier."
     ]
    ],
    [
     "Say in Low German: I'm not a doctor.",
     [
      "Ik bün keen Dokter."
     ]
    ],
    [
     "Say in Low German: I don't care for eggs.",
     [
      "Ik mag keen Eier."
     ]
    ],
    [
     "Say in Low German: I have nothing to say.",
     [
      "Ik heff nix to seggen."
     ]
    ],
    [
     "Say in Low German: Nobody speaks to me.",
     [
      "Nüms snackt mit mi."
     ]
    ],
    [
     "Say in Low German: One language is never enough.",
     [
      "Een Spraak is nienich noog."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Saying no",
   "lines": [
    [
     "A",
     "Wat is dat?",
     "What is that?"
    ],
    [
     "B",
     "Dat is keen Speel!",
     "It's not a game."
    ],
    [
     "A",
     "Is dat dien?",
     "Is it yours?"
    ],
    [
     "B",
     "Nee.",
     "No."
    ],
    [
     "A",
     "Woneem is dien Broder?",
     "Where is your brother?"
    ],
    [
     "B",
     "He is nich hier.",
     "He is not here."
    ]
   ],
   "qs": [
    {
     "q": "What does the second speaker say it is not?",
     "a": [
      "a game"
     ]
    },
    {
     "q": "Is the brother there?",
     "a": [
      "no",
      "he is not here"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Questions: ’keen, woneem, worüm, woveel",
  "goal": "I can ask who, where, why, how many, when and how with the question words.",
  "can": [
   "I can ask who and where: ’Keen hett dit Book schreven? Woneem is dien Broder?",
   "I can ask why and how many: Worüm hest du dat seggt? Woveel wullt du?",
   "I can ask when and how: Wannehr hest du swemmen lehrt? Woans sütt se ut?"
  ],
  "words": [
   [
    "’keen",
    "who",
    "pron"
   ],
   [
    "woneem",
    "where",
    "adv"
   ],
   [
    "worüm",
    "why",
    "adv"
   ],
   [
    "woveel",
    "how many, how much",
    "adv"
   ],
   [
    "wannehr",
    "when",
    "adv"
   ],
   [
    "woans",
    "how",
    "adv"
   ],
   [
    "schreven",
    "written",
    "v"
   ],
   [
    "seggt",
    "said",
    "v"
   ],
   [
    "swemmen",
    "to swim",
    "v"
   ],
   [
    "lehrt",
    "learned",
    "v"
   ],
   [
    "utsehn",
    "to look like",
    "v"
   ]
  ],
  "grammar": {
   "title": "Question words: ’keen, woneem, worüm, woveel",
   "summary": "’Keen hett dit Book schreven? means Who wrote this book?",
   "body": [
    "A question word comes first and the verb follows it: **’Keen hett dit Book schreven?** (Who wrote this book?) and **’Keen is he?** (Who is he?)",
    "Ask where with **woneem**: **Woneem is dien Broder?** (Where is your brother?) Ask why with **worüm**: **Worüm hest du dat seggt?** (Why did you say that?)",
    "Ask how many or how much with **woveel**: **Woveel wullt du?** (How many do you want?) Ask when with **wannehr**: **Wannehr hest du swemmen lehrt?** (When did you learn to swim?)",
    "Ask how with **woans**: **Woans sütt se ut?** (What does she look like?) The same pattern works for all of them: question word, verb, subject."
   ],
   "ex": [
    [
     "’Keen hett dit Book schreven?",
     "Who wrote this book?"
    ],
    [
     "Woneem is dien Broder?",
     "Where is your brother?"
    ],
    [
     "Worüm hest du dat seggt?",
     "Why did you say that?"
    ],
    [
     "Woveel wullt du?",
     "How many do you want?"
    ],
    [
     "Wannehr hest du swemmen lehrt?",
     "When did you learn to swim?"
    ],
    [
     "Woans sütt se ut?",
     "What does she look like?"
    ]
   ],
   "drills": [
    [
     "Say in Low German: Who wrote this book?",
     [
      "’Keen hett dit Book schreven?"
     ]
    ],
    [
     "Say in Low German: Where is your brother?",
     [
      "Woneem is dien Broder?"
     ]
    ],
    [
     "Say in Low German: Why did you say that?",
     [
      "Worüm hest du dat seggt?"
     ]
    ],
    [
     "Say in Low German: How many do you want?",
     [
      "Woveel wullt du?"
     ]
    ],
    [
     "Say in Low German: When did you learn to swim?",
     [
      "Wannehr hest du swemmen lehrt?"
     ]
    ],
    [
     "Say in Low German: What does she look like?",
     [
      "Woans sütt se ut?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking questions",
   "lines": [
    [
     "A",
     "’Keen is he?",
     "Who is he?"
    ],
    [
     "B",
     "He is mien Unkel.",
     "He is my uncle."
    ],
    [
     "A",
     "Woneem is dien Broder?",
     "Where is your brother?"
    ],
    [
     "B",
     "He is nich hier.",
     "He is not here."
    ],
    [
     "A",
     "Worüm kummt he nich trügg?",
     "Why doesn't he come back?"
    ],
    [
     "B",
     "Ik weet dat.",
     "I know that."
    ]
   ],
   "qs": [
    {
     "q": "Who is he?",
     "a": [
      "the speaker's uncle",
      "uncle"
     ]
    },
    {
     "q": "What does A ask about the brother?",
     "a": [
      "where he is"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to five questions in Low German about a new person you have just met: who they are, where their brother is, why they do not come back, how many things they want and when they learned to swim.",
   "sub": "A good answer starts every question with a question word and keeps the verb second.",
   "use": [
    "woneem",
    "worüm",
    "woveel"
   ],
   "model": [
    "’Keen is he? Woneem is dien Broder? Worüm kummt he nich trügg? Woveel wullt du? Wannehr hest du swemmen lehrt?",
    "The model asks who, where, why, how many and when in five attested questions."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Requests and suggestions: Laat uns, bitte, Kannst du …?",
  "goal": "I can make a request with bitte or Kannst du, and suggest something with Laat uns.",
  "can": [
   "I can suggest with Laat uns: Laat uns trügggahn.",
   "I can ask for more with bitte: Noch mehr Kaffe, bitte.",
   "I can ask for help with Kannst du: Kannst du mi helpen?"
  ],
  "words": [
   [
    "laat uns",
    "let us",
    "phrase"
   ],
   [
    "trügggahn",
    "to go back",
    "v"
   ],
   [
    "Teehuus",
    "teahouse",
    "n"
   ],
   [
    "noch mehr",
    "some more",
    "phrase"
   ],
   [
    "wiesen",
    "to show",
    "v"
   ],
   [
    "langsamer",
    "more slowly",
    "adv"
   ],
   [
    "en beten",
    "a little",
    "phrase"
   ],
   [
    "bedüdt",
    "means",
    "v"
   ],
   [
    "helpen",
    "to help",
    "v"
   ],
   [
    "Woort",
    "word",
    "n"
   ],
   [
    "wedder",
    "again",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Requests and suggestions",
   "summary": "Laat uns trügggahn. means Let's turn back, and Kannst du mi helpen? means Can you help me?",
   "body": [
    "To suggest something to a group that includes you use **Laat uns** and the infinitive at the end: **Laat uns trügggahn.** (Let's turn back.) and **Laat uns na ’t Teehuus gahn!** (Let's go to the teahouse!)",
    "To order something add **bitte**: **Noch mehr Kaffe, bitte.** (More coffee, please.)",
    "To ask someone to do something use **Kannst du** and the infinitive: **Kannst du mi helpen?** (Can you help me?) and **Kannst du en beten langsamer snacken?** (Can you speak more slowly?)",
    "A request can contain a question: **Kannst du mi seggen, wat dit Woort bedüdt?** (Can you tell me what this word means?) The verb that says what you want comes last."
   ],
   "ex": [
    [
     "Laat uns trügggahn.",
     "Let's turn back."
    ],
    [
     "Noch mehr Kaffe, bitte.",
     "More coffee, please."
    ],
    [
     "Laat uns na ’t Teehuus gahn!",
     "Let's go to the teahouse!"
    ],
    [
     "Kannst du mi helpen?",
     "Can you help me?"
    ],
    [
     "Kannst du en beten langsamer snacken?",
     "Can you speak more slowly?"
    ],
    [
     "Kannst du mi seggen, wat dit Woort bedüdt?",
     "Can you tell me what this word means?"
    ]
   ],
   "drills": [
    [
     "Say in Low German: Let's turn back.",
     [
      "Laat uns trügggahn."
     ]
    ],
    [
     "Say in Low German: More coffee, please.",
     [
      "Noch mehr Kaffe, bitte."
     ]
    ],
    [
     "Say in Low German: Let's go to the teahouse!",
     [
      "Laat uns na ’t Teehuus gahn!"
     ]
    ],
    [
     "Say in Low German: Can you help me?",
     [
      "Kannst du mi helpen?"
     ]
    ],
    [
     "Say in Low German: Can you speak more slowly?",
     [
      "Kannst du en beten langsamer snacken?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the teahouse",
   "lines": [
    [
     "A",
     "Laat uns na ’t Teehuus gahn!",
     "Let's go to the teahouse!"
    ],
    [
     "B",
     "Jo.",
     "Yes."
    ],
    [
     "A",
     "Wullt du Kaffe oder Tee?",
     "Would you like coffee or tea?"
    ],
    [
     "B",
     "Noch mehr Kaffe, bitte.",
     "More coffee, please."
    ],
    [
     "A",
     "Kannst du en beten langsamer snacken?",
     "Can you speak more slowly?"
    ],
    [
     "B",
     "Jo.",
     "Yes."
    ]
   ],
   "qs": [
    {
     "q": "Where do they suggest going?",
     "a": [
      "to the teahouse"
     ]
    },
    {
     "q": "What does B order?",
     "a": [
      "more coffee"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite you: du, ji and Se",
  "goal": "I can address one friend with du, di and dien and a stranger with Se, Jem and Ehr.",
  "can": [
   "I can address a friend with du: Kannst du mi helpen?",
   "I can address a stranger with Se: Wat doot Se?",
   "I can use Jem and Ehr for polite you: Ik weet, wo ik Jem helpen kann. Ehr Huus is groot."
  ],
  "words": [
   [
    "Se",
    "you (polite)",
    "pron"
   ],
   [
    "Jem",
    "you (polite, object)",
    "pron"
   ],
   [
    "Ehr",
    "your (polite)",
    "det"
   ],
   [
    "doot",
    "do",
    "v"
   ],
   [
    "hebbt",
    "have",
    "v"
   ],
   [
    "Fransch",
    "French",
    "n"
   ],
   [
    "snackt",
    "spoken, speaks",
    "v"
   ],
   [
    "Stünnen",
    "hours",
    "n"
   ],
   [
    "Week",
    "week",
    "n"
   ],
   [
    "arbeidt",
    "worked",
    "v"
   ],
   [
    "Spaß",
    "fun",
    "n"
   ],
   [
    "deist",
    "you do (informal)",
    "v"
   ],
   [
    "Auto",
    "car",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal and polite address",
   "summary": "Wat doot Se? is polite (What are you doing?), while Wenn di dat keen Spaß mookt, worüm deist du dat denn? is informal (If you don't enjoy it, why are you doing it?).",
   "body": [
    "To a friend use **du**, **di** (to you) and **dien** (your): **Kannst du mi helpen?** (Can you help me?) and **Wannehr hest du dien Auto köfft?** (When did you buy your car?).",
    "To a stranger use **Se** (written with a capital letter), **Jem** and **Ehr**: **Wat doot Se?** (What are you doing?), **Ik weet, wo ik Jem helpen kann.** (I know how to help you.) and **Ehr Huus is groot.** (Your house is big.)",
    "The polite Se takes the plural verb, as in **Wat doot Se?** and **Woveel Stünnen hebbt Se düsse Week arbeidt?** (How many hours did you work this week?). Compare lower-case **ehr** meaning her, as in Ik heff ehren Naam vergeten (I forgot her name).",
    "The same sentence can be said both ways: **Wenn Jem dat keen Spaß mookt, worüm deit Se dat denn?** is the polite version and **Wenn di dat keen Spaß mookt, worüm deist du dat denn?** is the informal version of \"If you don't enjoy it, why are you doing it?\""
   ],
   "ex": [
    [
     "Wat doot Se?",
     "What are you doing?"
    ],
    [
     "Ik weet, wo ik Jem helpen kann.",
     "I know how to help you."
    ],
    [
     "Ehr Huus is groot.",
     "Your house is big."
    ],
    [
     "Wenn Jem dat keen Spaß mookt, worüm deit Se dat denn?",
     "If you don't enjoy it, why are you doing it?"
    ],
    [
     "Wenn di dat keen Spaß mookt, worüm deist du dat denn?",
     "If you don't enjoy it, why are you doing it?"
    ],
    [
     "Kannst du mi helpen?",
     "Can you help me?"
    ]
   ],
   "drills": [
    [
     "Say in Low German (polite): What are you doing?",
     [
      "Wat doot Se?"
     ]
    ],
    [
     "Say in Low German (polite): I know how to help you.",
     [
      "Ik weet, wo ik Jem helpen kann."
     ]
    ],
    [
     "Say in Low German (polite): Your house is big.",
     [
      "Ehr Huus is groot."
     ]
    ],
    [
     "Say in Low German (polite): How many hours did you work this week?",
     [
      "Woveel Stünnen hebbt Se düsse Week arbeidt?"
     ]
    ],
    [
     "Say in Low German (informal): If you don't enjoy it, why are you doing it?",
     [
      "Wenn di dat keen Spaß mookt, worüm deist du dat denn?"
     ]
    ],
    [
     "Say in Low German (informal): Can you help me?",
     [
      "Kannst du mi helpen?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting a stranger",
   "lines": [
    [
     "A",
     "Wat doot Se?",
     "What are you doing?"
    ],
    [
     "B",
     "Ik arbeid.",
     "I am working."
    ],
    [
     "A",
     "Hebbt Se Fransch snackt?",
     "Were you speaking French?"
    ],
    [
     "B",
     "Jo, ik snack Spaansch.",
     "Yes, I speak Spanish."
    ],
    [
     "A",
     "Ehr Huus is groot.",
     "Your house is big."
    ],
    [
     "B",
     "Jo, dat is mien Huus.",
     "Yes, that's my house."
    ]
   ],
   "qs": [
    {
     "q": "Which word shows polite you in the first line?",
     "a": [
      "Se"
     ]
    },
    {
     "q": "Which language does B speak?",
     "a": [
      "Spanish"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are speaking to an older stranger at your door and ask what the stranger is doing. Use the polite form of you.",
    "criteria": [
     "Uses the capital-letter polite Se",
     "Uses the plural verb form doot",
     "Asks what the person is doing"
    ],
    "model": [
     "Wat doot Se?",
     "What are you doing?"
    ],
    "evidence": [
     "Wat doot Se?",
     "What are you doing?"
    ]
   },
   {
    "prompt": "You are talking to a friend and ask whether the friend can help you.",
    "criteria": [
     "Uses the informal du",
     "Uses mi for to me",
     "Asks whether the friend can help"
    ],
    "model": [
     "Kannst du mi helpen?",
     "Can you help me?"
    ],
    "evidence": [
     "Kannst du mi helpen?",
     "Can you help me?"
    ]
   }
  ]
 },
 {
  "level": "A2",
  "title": "Health and weather: Mi is koold, deit weh",
  "goal": "I can say how I feel and what hurts with Mi is koold and deit weh.",
  "can": [
   "I can say I am cold with Mi is koold.",
   "I can ask what hurts with Deit di dien Kopp weh?",
   "I can talk about yesterday's weather with Dat weer koold."
  ],
  "words": [
   [
    "koold",
    "cold",
    "adj"
   ],
   [
    "hitt",
    "hot",
    "adj"
   ],
   [
    "weh",
    "sore, hurting",
    "adj"
   ],
   [
    "Kopp",
    "head",
    "n"
   ],
   [
    "Ogen",
    "eyes",
    "n"
   ],
   [
    "Fever",
    "fever",
    "n"
   ],
   [
    "Koppwehdaag",
    "headache",
    "n"
   ],
   [
    "ropen",
    "to call",
    "v"
   ],
   [
    "vondaag",
    "today",
    "adv"
   ],
   [
    "temlich",
    "fairly, very",
    "adv"
   ],
   [
    "Dochter",
    "daughter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying how you feel and what hurts",
   "summary": "Mi is koold. means I feel cold, and Deit di dien Kopp weh? means Does your head hurt?",
   "body": [
    "To say how you feel use **mi is** and an adjective: **Mi is koold.** (I feel cold.) The weather uses **dat**: **Dat is to hitt.** (It is too hot.) and **Güstern weer ’t hitt.** (Yesterday was hot.)",
    "To say what hurts use **deit … weh** with the body part: **Deit di dien Kopp weh?** (Does your head hurt?) and **Mien Kopp deit nich mehr weh.** (My headache has gone.) With a plural body part the verb is **doot**: **Miene Ogen doot weh!** (My eyes hurt!)",
    "For an illness use **hett**: **Miene Dochter hett Fever. Schall ik en Dokter ropen?** (My daughter has fever. Should I call the doctor?)",
    "For the past use **weer**: **Dat weer güstern koold.** (It was cold yesterday.) and **He harr Koppwehdaag.** (He had a headache.)"
   ],
   "ex": [
    [
     "Mi is koold.",
     "I feel cold."
    ],
    [
     "Deit di dien Kopp weh?",
     "Does your head hurt?"
    ],
    [
     "Mien Kopp deit nich mehr weh.",
     "My headache has gone."
    ],
    [
     "Miene Ogen doot weh!",
     "My eyes hurt!"
    ],
    [
     "Dat weer güstern koold.",
     "It was cold yesterday."
    ],
    [
     "He harr Koppwehdaag.",
     "He had a headache."
    ]
   ],
   "drills": [
    [
     "Say in Low German: I feel cold.",
     [
      "Mi is koold."
     ]
    ],
    [
     "Say in Low German: Does your head hurt?",
     [
      "Deit di dien Kopp weh?"
     ]
    ],
    [
     "Say in Low German: My headache has gone.",
     [
      "Mien Kopp deit nich mehr weh."
     ]
    ],
    [
     "Say in Low German: My eyes hurt!",
     [
      "Miene Ogen doot weh!"
     ]
    ],
    [
     "Say in Low German: It was cold yesterday.",
     [
      "Dat weer güstern koold."
     ]
    ],
    [
     "Say in Low German: It's pretty cold today.",
     [
      "Vondaag is dat temlich koold."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the doctor",
   "lines": [
    [
     "A",
     "Mi is koold.",
     "I feel cold."
    ],
    [
     "B",
     "Deit di dien Kopp weh?",
     "Does your head hurt?"
    ],
    [
     "A",
     "Nee, mien Kopp deit nich mehr weh.",
     "No, my headache has gone."
    ],
    [
     "B",
     "Miene Dochter hett Fever. Schall ik en Dokter ropen?",
     "My daughter has fever. Should I call the doctor?"
    ],
    [
     "A",
     "Jo.",
     "Yes."
    ],
    [
     "B",
     "Dat weer güstern koold.",
     "It was cold yesterday."
    ]
   ],
   "qs": [
    {
     "q": "How does the first speaker feel?",
     "a": [
      "cold"
     ]
    },
    {
     "q": "Who has a fever?",
     "a": [
      "the daughter",
      "my daughter"
     ]
    }
   ]
  },
  "text": {
   "title": "A cold day",
   "kind": "Story",
   "paras": [
    [
     "Dat weer güstern koold. Dat weer temlich koold güstern avend.",
     "It was cold yesterday. It was very cold yesterday evening."
    ],
    [
     "Mi is koold. Deit di dien Kopp weh?",
     "I feel cold. Does your head hurt?"
    ],
    [
     "Mien Kopp deit nich mehr weh. Miene Dochter hett Fever. Schall ik en Dokter ropen?",
     "My headache has gone. My daughter has fever. Should I call the doctor?"
    ]
   ],
   "qs": [
    {
     "q": "What was the weather yesterday?",
     "a": [
      "cold"
     ]
    },
    {
     "q": "What question is asked about the head?",
     "a": [
      "whether it hurts"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Habits and frequency: jümmer, elk Dag, meist nie",
  "goal": "I can say how often I do things with jümmer, elk Dag, jeden Dag and meist nie.",
  "can": [
   "I can say every day with elk Dag and jeden Dag.",
   "I can say always with jümmer.",
   "I can say hardly ever with meist nie."
  ],
  "words": [
   [
    "jümmer",
    "always",
    "adv"
   ],
   [
    "elk Dag",
    "every day",
    "phrase"
   ],
   [
    "jeden Dag",
    "every day",
    "phrase"
   ],
   [
    "meist",
    "almost",
    "adv"
   ],
   [
    "nie",
    "never",
    "adv"
   ],
   [
    "regent",
    "rains",
    "v"
   ],
   [
    "slecht",
    "badly",
    "adv"
   ],
   [
    "annere",
    "others",
    "pron"
   ],
   [
    "Tiedschriften",
    "magazines",
    "n"
   ],
   [
    "lees",
    "read",
    "v"
   ],
   [
    "Maand",
    "month",
    "n"
   ],
   [
    "kummst",
    "you come",
    "v"
   ]
  ],
  "grammar": {
   "title": "How often: jümmer, elk Dag, meist nie",
   "summary": "Wi seht em elk Dag. means We see him every day.",
   "body": [
    "To say every day put **elk Dag** or **jeden Dag** in the sentence: **Wi seht em elk Dag.** (We see him every day.) and **Ik snack jeden Dag engelsch.** (I speak English every day.)",
    "To say always use **jümmer**: **Se snackt jümmer slecht von annere.** (She always speaks ill of others.)",
    "To say almost never use **meist nie**: **Dat regent hier meist nie.** (It hardly ever rains there.)",
    "The same pattern works for months: **Ik lees elk Maand fiev verscheden Tiedschriften.** (I read five different magazines each month.) In a question the time word comes after the verb: **Kummst du hier elk Dag her?** (Do you come here every day?)"
   ],
   "ex": [
    [
     "Wi seht em elk Dag.",
     "We see him every day."
    ],
    [
     "Ik snack jeden Dag engelsch.",
     "I speak English every day."
    ],
    [
     "Se snackt jümmer slecht von annere.",
     "She always speaks ill of others."
    ],
    [
     "Dat regent hier meist nie.",
     "It hardly ever rains there."
    ],
    [
     "Kummst du hier elk Dag her?",
     "Do you come here every day?"
    ],
    [
     "Ik lees elk Maand fiev verscheden Tiedschriften.",
     "I read five different magazines each month."
    ]
   ],
   "drills": [
    [
     "Say in Low German: We see him every day.",
     [
      "Wi seht em elk Dag."
     ]
    ],
    [
     "Say in Low German: I speak English every day.",
     [
      "Ik snack jeden Dag engelsch."
     ]
    ],
    [
     "Say in Low German: She always speaks ill of others.",
     [
      "Se snackt jümmer slecht von annere."
     ]
    ],
    [
     "Say in Low German: It hardly ever rains there.",
     [
      "Dat regent hier meist nie."
     ]
    ],
    [
     "Say in Low German: Do you come here every day?",
     [
      "Kummst du hier elk Dag her?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How often?",
   "lines": [
    [
     "A",
     "Kummst du hier elk Dag her?",
     "Do you come here every day?"
    ],
    [
     "B",
     "Jo.",
     "Yes."
    ],
    [
     "A",
     "Dat regent hier meist nie.",
     "It hardly ever rains there."
    ],
    [
     "B",
     "Wi seht em elk Dag.",
     "We see him every day."
    ],
    [
     "A",
     "Drinkt ji jümmer veel Beer?",
     "Do you usually drink a lot of beer?"
    ],
    [
     "B",
     "Nee.",
     "No."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B?",
     "a": [
      "whether B comes here every day"
     ]
    },
    {
     "q": "How often does it rain there?",
     "a": [
      "hardly ever"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to five sentences in Low German about your habits: what you do every day, what someone always does, what hardly ever happens and what you do each month.",
   "sub": "A good answer uses a frequency word in every sentence: elk Dag, jeden Dag, jümmer, meist nie, elk Maand.",
   "use": [
    "jümmer",
    "elk Dag",
    "meist"
   ],
   "model": [
    "Ik snack jeden Dag engelsch. Wi seht em elk Dag. Se snackt jümmer slecht von annere. Dat regent hier meist nie. Ik lees elk Maand fiev verscheden Tiedschriften.",
    "The model uses every frequency word of the unit in five attested sentences."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Real conditions: wenn … denn",
  "goal": "I can state a real condition with wenn and its result, optionally with denn.",
  "can": [
   "I can state a condition with wenn: Wenn Water freert, warrt dat Ies.",
   "I can add denn before the result: Wenn du dissen Satz lesen kannst, denn kannst du lesen.",
   "I can offer help with a condition: Wenn du en Bleesticken bruukst, lehn ik di een."
  ],
  "words": [
   [
    "freert",
    "freezes",
    "v"
   ],
   [
    "Ies",
    "ice",
    "n"
   ],
   [
    "Bleesticken",
    "pencil",
    "n"
   ],
   [
    "lehn",
    "lend",
    "v"
   ],
   [
    "söcht",
    "looked for",
    "v"
   ],
   [
    "luut",
    "loud",
    "adj"
   ],
   [
    "oolt",
    "old",
    "adj"
   ],
   [
    "Wohrheid",
    "truth",
    "n"
   ],
   [
    "Satz",
    "sentence",
    "n"
   ],
   [
    "Katt",
    "cat",
    "n"
   ],
   [
    "Bild",
    "picture",
    "n"
   ],
   [
    "bruukst",
    "you need",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions with wenn",
   "summary": "Wenn Water freert, warrt dat Ies. means When water freezes it becomes ice.",
   "body": [
    "A real condition starts with **wenn** and the verb goes to the end of that clause: **Wenn Water freert, warrt dat Ies.** (When water freezes it becomes ice.)",
    "The result follows after a comma, sometimes with **denn** (then): **Wenn du dissen Satz lesen kannst, denn kannst du lesen.** (If you can read this sentence, then you're able to read.) and **Wenn du de Katt op dit Bild süst, denn roop an.** (If you see the cat in this picture, please call us.)",
    "The result can be a promise or an offer: **Wenn du en Bleesticken bruukst, lehn ik di een.** (If you want a pencil, I'll lend you one.) and **Wenn ik Tom seh, segg ik em, dat du em söcht hest.** (If I see Tom, I'll tell him you were looking for him.)",
    "A condition can also describe a state: **Wenn dat to luut warrt, büst du to oolt.** (If it gets too loud, you're too old.) The unreal condition with harr and wörr is a different unit."
   ],
   "ex": [
    [
     "Wenn Water freert, warrt dat Ies.",
     "When water freezes it becomes ice."
    ],
    [
     "Wenn du en Bleesticken bruukst, lehn ik di een.",
     "If you want a pencil, I'll lend you one."
    ],
    [
     "Wenn ik Tom seh, segg ik em, dat du em söcht hest.",
     "If I see Tom, I’ll tell him you were looking for him."
    ],
    [
     "Wenn du dissen Satz lesen kannst, denn kannst du lesen.",
     "If you can read this sentence, then you're able to read."
    ],
    [
     "Wenn dat to luut warrt, büst du to oolt.",
     "If it gets too loud, you're too old."
    ],
    [
     "Wenn du de Katt op dit Bild süst, denn roop an.",
     "If you see the cat in this picture, please call us."
    ]
   ],
   "drills": [
    [
     "Say in Low German: When water freezes it becomes ice.",
     [
      "Wenn Water freert, warrt dat Ies."
     ]
    ],
    [
     "Say in Low German: If you want a pencil, I'll lend you one.",
     [
      "Wenn du en Bleesticken bruukst, lehn ik di een."
     ]
    ],
    [
     "Say in Low German: If I see Tom, I’ll tell him you were looking for him.",
     [
      "Wenn ik Tom seh, segg ik em, dat du em söcht hest."
     ]
    ],
    [
     "Say in Low German: If you can read this sentence, then you're able to read.",
     [
      "Wenn du dissen Satz lesen kannst, denn kannst du lesen."
     ]
    ],
    [
     "Say in Low German: If it gets too loud, you're too old.",
     [
      "Wenn dat to luut warrt, büst du to oolt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Offering help",
   "lines": [
    [
     "A",
     "Wenn du en Bleesticken bruukst, lehn ik di een.",
     "If you want a pencil, I'll lend you one."
    ],
    [
     "B",
     "Dank.",
     "Thanks."
    ],
    [
     "A",
     "Wenn ik Tom seh, segg ik em, dat du em söcht hest.",
     "If I see Tom, I’ll tell him you were looking for him."
    ],
    [
     "B",
     "Jo.",
     "Yes."
    ],
    [
     "A",
     "Wenn dat to luut warrt, büst du to oolt.",
     "If it gets too loud, you're too old."
    ],
    [
     "B",
     "Nee.",
     "No."
    ]
   ],
   "qs": [
    {
     "q": "What does A offer to lend?",
     "a": [
      "a pencil"
     ]
    },
    {
     "q": "Whom will A tell about the search?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Reporting speech: seggt, dat and of",
  "goal": "I can report what someone said with seggt or seed and dat, and a question with froogt and of.",
  "can": [
   "I can report a statement: He seggt, dat he nich kummt.",
   "I can report in the past: Se seed, dat se in Osaka leevt.",
   "I can report a question with of: Ik heff Tom froogt, of he se goot kenn."
  ],
  "words": [
   [
    "seed",
    "said",
    "v"
   ],
   [
    "froogt",
    "asked",
    "v"
   ],
   [
    "of",
    "whether",
    "conj"
   ],
   [
    "meud",
    "tired",
    "adj"
   ],
   [
    "leevt",
    "lives",
    "v"
   ],
   [
    "recht",
    "right",
    "adj"
   ],
   [
    "jedereen",
    "everyone",
    "pron"
   ],
   [
    "kenn",
    "knew",
    "v"
   ],
   [
    "Osaka",
    "Osaka",
    "n"
   ],
   [
    "blond",
    "blonde",
    "adj"
   ],
   [
    "daan",
    "done",
    "v"
   ],
   [
    "kummt",
    "comes",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting what people say",
   "summary": "He seggt, dat he nich kummt. means He says he won't come.",
   "body": [
    "A reported statement uses **seggt** (says) or **seed** (said), then a comma and **dat** with the verb at the end: **He seggt, dat he nich kummt.** (He says he won't come.) and **Se seed, dat se in Osaka leevt.** (She said that she's living in Osaka.)",
    "The listener comes right after the verb: **He seed ehr, dat se recht harr.** (He told her that she was right.) and **Ik heff Tom seggt, dat ik meud bün.** (I told Tom that I was tired.)",
    "A reported question uses **froogt** and **of**: **Ik heff Tom froogt, of he se goot kenn.** (I asked Tom if he knew her well.)",
    "What the reported person says can be general: **Tom seggt, dat jedereen, den he kennt, dat deit.** (Tom says everyone he knows does that.) The result of speaking can be told too: **He seed, dat he kummt, un he hett dat daan.** (He said he'd come and he did.)"
   ],
   "ex": [
    [
     "He seggt, dat he nich kummt.",
     "He says he won't come."
    ],
    [
     "Se seed, dat se in Osaka leevt.",
     "She said that she's living in Osaka."
    ],
    [
     "He seed ehr, dat se recht harr.",
     "He told her that she was right."
    ],
    [
     "Ik heff Tom seggt, dat ik meud bün.",
     "I told Tom that I was tired."
    ],
    [
     "Ik heff Tom froogt, of he se goot kenn.",
     "I asked Tom if he knew her well."
    ],
    [
     "Tom seggt, dat jedereen, den he kennt, dat deit.",
     "Tom says everyone he knows does that."
    ]
   ],
   "drills": [
    [
     "Say in Low German: He says he won't come.",
     [
      "He seggt, dat he nich kummt."
     ]
    ],
    [
     "Say in Low German: She said that she's living in Osaka.",
     [
      "Se seed, dat se in Osaka leevt."
     ]
    ],
    [
     "Say in Low German: He told her that she was right.",
     [
      "He seed ehr, dat se recht harr."
     ]
    ],
    [
     "Say in Low German: I told Tom that I was tired.",
     [
      "Ik heff Tom seggt, dat ik meud bün."
     ]
    ],
    [
     "Say in Low German: I asked Tom if he knew her well.",
     [
      "Ik heff Tom froogt, of he se goot kenn."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did he say?",
   "lines": [
    [
     "A",
     "Wat hett he seggt?",
     "What did he say?"
    ],
    [
     "B",
     "He seggt, dat he nich kummt.",
     "He says he won't come."
    ],
    [
     "A",
     "Ik heff Tom seggt, dat ik meud bün.",
     "I told Tom that I was tired."
    ],
    [
     "B",
     "He seed ehr, dat se recht harr.",
     "He told her that she was right."
    ],
    [
     "A",
     "Se seed, dat se in Osaka leevt.",
     "She said that she's living in Osaka."
    ],
    [
     "B",
     "Jo.",
     "Yes."
    ]
   ],
   "qs": [
    {
     "q": "What does he say?",
     "a": [
      "that he will not come",
      "he won't come"
     ]
    },
    {
     "q": "Where does she say she lives?",
     "a": [
      "Osaka",
      "in Osaka"
     ]
    }
   ]
  },
  "text": {
   "title": "Said and asked",
   "kind": "Story",
   "paras": [
    [
     "He seggt, dat he nich kummt. He seed, dat he kummt, un he hett dat daan.",
     "He says he won't come. He said he'd come and he did."
    ],
    [
     "Se seed, dat se in Osaka leevt. Ik heff di seggt, dat se blond is.",
     "She said that she's living in Osaka. I told you that she was blonde."
    ],
    [
     "Ik heff Tom seggt, dat ik meud bün. Ik heff Tom froogt, of he se goot kenn.",
     "I told Tom that I was tired. I asked Tom if he knew her well."
    ]
   ],
   "qs": [
    {
     "q": "Where does she live?",
     "a": [
      "Osaka",
      "in Osaka"
     ]
    },
    {
     "q": "What did the speaker ask Tom?",
     "a": [
      "whether he knew her well"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal address: Herr + name and first names",
  "goal": "I can ask for a person with Herr and a surname, and greet a friend by first name.",
  "can": [
   "I can ask for a person respectfully: Is Herr Johnson dor?",
   "I can greet a friend by first name: Goden Morgen, Mike.",
   "I can use Goden Dag! and Moin. as greetings."
  ],
  "words": [
   [
    "Herr",
    "Mr.",
    "n"
   ],
   [
    "dor",
    "there, present",
    "adv"
   ],
   [
    "Chinees",
    "Chinese man",
    "n"
   ],
   [
    "Goden",
    "good (accusative)",
    "adj"
   ],
   [
    "Dag",
    "day",
    "n"
   ],
   [
    "gode",
    "good (plural)",
    "adj"
   ],
   [
    "Nacht",
    "night",
    "n"
   ],
   [
    "Johnson",
    "Johnson (surname)",
    "n"
   ],
   [
    "Parker",
    "Parker (surname)",
    "n"
   ],
   [
    "Wang",
    "Wang (surname)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address: Herr and first names",
   "summary": "Is Herr Johnson dor? asks for a man respectfully (Is Mr Johnson in?), while Goden Morgen, Mike. greets a friend by first name.",
   "body": [
    "To speak of a man respectfully put **Herr** before his surname: **Is Herr Johnson dor?** (Is Mr Johnson in?), **Is Herr Parker vondaag dor?** (Is Mr Parker in today?) and **Herr Wang is en Chinees.** (Mr. Wang is Chinese.)",
    "To greet someone you know well use the first name: **Goden Morgen, Mike.** (Good morning, Mike.) The full greetings are **Goden Dag!** (Good day!) and **Goden Morgen.** (Good morning.), and **Gode Nacht.** is good night.",
    "The short greeting is **Moin.** (Hello!) Use Herr plus surname when you ask for someone in an office or speak about a man you do not know well, and a first name with friends.",
    "This unit complements the previous register unit: the title goes with the surname and the polite Se, the first name goes with du."
   ],
   "ex": [
    [
     "Is Herr Johnson dor?",
     "Is Mr Johnson in?"
    ],
    [
     "Is Herr Parker vondaag dor?",
     "Is Mr Parker in today?"
    ],
    [
     "Herr Wang is en Chinees.",
     "Mr. Wang is Chinese."
    ],
    [
     "Goden Morgen, Mike.",
     "Good morning, Mike."
    ],
    [
     "Goden Dag!",
     "Good day!"
    ],
    [
     "Moin.",
     "Hello!"
    ]
   ],
   "drills": [
    [
     "Say in Low German (formal): Is Mr Johnson in?",
     [
      "Is Herr Johnson dor?"
     ]
    ],
    [
     "Say in Low German (formal): Is Mr Parker in today?",
     [
      "Is Herr Parker vondaag dor?"
     ]
    ],
    [
     "Say in Low German (formal): Mr. Wang is Chinese.",
     [
      "Herr Wang is en Chinees."
     ]
    ],
    [
     "Say in Low German (to a friend): Good morning, Mike.",
     [
      "Goden Morgen, Mike."
     ]
    ],
    [
     "Say in Low German: Good day!",
     [
      "Goden Dag!"
     ]
    ],
    [
     "Say in Low German: Good night!",
     [
      "Gode Nacht."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking for Mr Johnson",
   "lines": [
    [
     "A",
     "Goden Dag!",
     "Good day!"
    ],
    [
     "B",
     "Goden Dag!",
     "Good day!"
    ],
    [
     "A",
     "Is Herr Johnson dor?",
     "Is Mr Johnson in?"
    ],
    [
     "B",
     "Nee, he is nich hier.",
     "No, he is not here."
    ],
    [
     "A",
     "Is Herr Parker vondaag dor?",
     "Is Mr Parker in today?"
    ],
    [
     "B",
     "Jo, he is dor.",
     "Yes, he is in."
    ]
   ],
   "qs": [
    {
     "q": "Who is not there?",
     "a": [
      "Mr Johnson"
     ]
    },
    {
     "q": "Who is in today?",
     "a": [
      "Mr Parker"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You phone an office and ask whether a man you do not know well, Mr Johnson, is in.",
    "criteria": [
     "Uses Herr before the surname",
     "Does not use a first name",
     "Asks whether he is in"
    ],
    "model": [
     "Is Herr Johnson dor?",
     "Is Mr Johnson in?"
    ],
    "evidence": [
     "Is Herr Johnson dor?",
     "Is Mr Johnson in?"
    ]
   },
   {
    "prompt": "You meet your friend Mike in the morning and greet him with his first name.",
    "criteria": [
     "Greets with Goden Morgen",
     "Uses the first name Mike",
     "Does not use Herr"
    ],
    "model": [
     "Goden Morgen, Mike.",
     "Good morning, Mike."
    ],
    "evidence": [
     "Goden Morgen, Mike.",
     "Good morning, Mike."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Time clauses: ehrdat, nadem, as, siet and later",
  "goal": "I can order events with ehrdat, nadem, as, siet, vör … Johr and later.",
  "can": [
   "I can say before and after with ehrdat and nadem.",
   "I can say when I was young with as.",
   "I can say since and ago with siet and vör."
  ],
  "words": [
   [
    "ehrdat",
    "before (conjunction)",
    "conj"
   ],
   [
    "nadem",
    "after (conjunction)",
    "conj"
   ],
   [
    "siet",
    "since",
    "prep"
   ],
   [
    "vör",
    "ago, before",
    "prep"
   ],
   [
    "later",
    "later",
    "adv"
   ],
   [
    "boren",
    "born",
    "v"
   ],
   [
    "starven",
    "died",
    "v"
   ],
   [
    "anropen",
    "to call",
    "v"
   ],
   [
    "Minuten",
    "minutes",
    "n"
   ],
   [
    "Tennis",
    "tennis",
    "n"
   ],
   [
    "loosflagen",
    "took off",
    "v"
   ],
   [
    "Breev",
    "letter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses and sequence",
   "summary": "Ria is starven, ehrdat Tom boren was. means Mary died before Tom was born.",
   "body": [
    "To say before use **ehrdat** with the verb at the end: **Ria is starven, ehrdat Tom boren was.** (Mary died before Tom was born.) To say after use **nadem**: **Se keem dree Minuten, nadem ik ehr anropen harr.** (She came three minutes after I called.)",
    "To say when you were young use **as**: **Ik heff faken Tennis speelt, as ik jung weer.** (I often played tennis when I was young.)",
    "To say since use **siet**: **Tom is al siet dree Johren in Australien.** (Tom has been in Australia for three years.) To say ago use **vör**: **Vör twee Johr bün ik na China gahn.** (Two years ago I went to China.) and **De Fleger is vör teihn Minuten loosflagen.** (The airplane took off ten minutes ago.)",
    "To say later put **later** after the time: **Ik heff dree Maand later en Breev kregen.** (I received a letter three months later.) and **He is dree Daag later doodbleven.** (He died three days later.)"
   ],
   "ex": [
    [
     "Ria is starven, ehrdat Tom boren was.",
     "Mary died before Tom was born."
    ],
    [
     "Se keem dree Minuten, nadem ik ehr anropen harr.",
     "She came three minutes after I called."
    ],
    [
     "Ik heff faken Tennis speelt, as ik jung weer.",
     "I often played tennis when I was young."
    ],
    [
     "Tom is al siet dree Johren in Australien.",
     "Tom has been in Australia for three years."
    ],
    [
     "Vör twee Johr bün ik na China gahn.",
     "Two years ago I went to China."
    ],
    [
     "Ik heff dree Maand later en Breev kregen.",
     "I received a letter three months later."
    ]
   ],
   "drills": [
    [
     "Say in Low German: Mary died before Tom was born.",
     [
      "Ria is starven, ehrdat Tom boren was."
     ]
    ],
    [
     "Say in Low German: She came three minutes after I called.",
     [
      "Se keem dree Minuten, nadem ik ehr anropen harr."
     ]
    ],
    [
     "Say in Low German: I often played tennis when I was young.",
     [
      "Ik heff faken Tennis speelt, as ik jung weer."
     ]
    ],
    [
     "Say in Low German: Tom has been in Australia for three years.",
     [
      "Tom is al siet dree Johren in Australien."
     ]
    ],
    [
     "Say in Low German: Two years ago I went to China.",
     [
      "Vör twee Johr bün ik na China gahn."
     ]
    ],
    [
     "Say in Low German: I received a letter three months later.",
     [
      "Ik heff dree Maand later en Breev kregen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "When did it happen?",
   "lines": [
    [
     "A",
     "Wannehr büst du na China gahn?",
     "When did you go to China?"
    ],
    [
     "B",
     "Vör twee Johr bün ik na China gahn.",
     "Two years ago I went to China."
    ],
    [
     "A",
     "Wannehr hest du swemmen lehrt?",
     "When did you learn to swim?"
    ],
    [
     "B",
     "Ik heff faken Tennis speelt, as ik jung weer.",
     "I often played tennis when I was young."
    ],
    [
     "A",
     "Tom is al siet dree Johren in Australien.",
     "Tom has been in Australia for three years."
    ],
    [
     "B",
     "Ik heff dree Maand later en Breev kregen.",
     "I received a letter three months later."
    ]
   ],
   "qs": [
    {
     "q": "When did the speaker go to China?",
     "a": [
      "two years ago"
     ]
    },
    {
     "q": "How long has Tom been in Australia?",
     "a": [
      "three years"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to five sentences in Low German about events in a life in order: something two years ago, something that lasted until now, something when you were young, one event after another and a letter that came later.",
   "sub": "A good answer links events with vör, siet, as, nadem and later.",
   "use": [
    "siet",
    "later",
    "nadem"
   ],
   "model": [
    "Vör twee Johr bün ik na China gahn. Tom is al siet dree Johren in Australien. Ik heff faken Tennis speelt, as ik jung weer. Se keem dree Minuten, nadem ik ehr anropen harr. Ik heff dree Maand later en Breev kregen.",
    "The model orders events with vör, siet, as, nadem and later in five attested sentences."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Emphasis and focus: bloot and jüst",
  "goal": "I can narrow a statement with bloot and mark the exact moment or likeness with jüst.",
  "can": [
   "I can say only or just with bloot: Se is bloot en Kind.",
   "I can say just now with jüst: Ik eet jüst.",
   "I can say exactly like with jüst as: He is jüst as sien Grootvader."
  ],
  "words": [
   [
    "bloot",
    "only, just",
    "adv"
   ],
   [
    "jüst",
    "just, exactly",
    "adv"
   ],
   [
    "Kunn",
    "customer",
    "n"
   ],
   [
    "Soort",
    "kind, sort",
    "n"
   ],
   [
    "Hunnen",
    "dogs",
    "n"
   ],
   [
    "Grootvader",
    "grandfather",
    "n"
   ],
   [
    "anfungen",
    "begun",
    "v"
   ],
   [
    "wüssen",
    "knew",
    "v"
   ],
   [
    "Reis",
    "journey",
    "n"
   ],
   [
    "Esperanto",
    "Esperanto",
    "n"
   ],
   [
    "gifft",
    "exists, there is",
    "v"
   ],
   [
    "kennenlehrt",
    "got to know",
    "v"
   ]
  ],
  "grammar": {
   "title": "Emphasis with bloot and jüst",
   "summary": "Se is bloot en Kind. means She is just a child.",
   "body": [
    "**bloot** limits the statement to what follows: **Se is bloot en Kind.** (She is just a child.), **Ik kiek mi bloot üm.** (I'm just looking around.) and **Disse Soort Hunnen gifft dat bloot in Japan.** (This kind of dog exists only in Japan.)",
    "**bloot** can also mean except: **All wüssen se ’t, bloot ik nich.** (Everyone except me knew it.)",
    "**jüst** marks the exact moment: **Ik heff jüst anfungen, Esperanto to lehren.** (I just started to learn Esperanto.) and **De Reis hett jüst anfungen.** (The journey has just begun.)",
    "**jüst** also marks exactness: **Jüst dat heff ik bruukt.** (I needed just that.) and **He is jüst as sien Grootvader.** (He's just like his grandfather.)"
   ],
   "ex": [
    [
     "Se is bloot en Kind.",
     "She is just a child."
    ],
    [
     "Ik kiek mi bloot üm.",
     "I'm just looking around."
    ],
    [
     "Disse Soort Hunnen gifft dat bloot in Japan.",
     "This kind of dog exists only in Japan."
    ],
    [
     "All wüssen se ’t, bloot ik nich.",
     "Everyone except me knew it."
    ],
    [
     "Ik heff jüst anfungen, Esperanto to lehren.",
     "I’ve started learning Esperanto."
    ],
    [
     "He is jüst as sien Grootvader.",
     "He's just like his grandfather."
    ]
   ],
   "drills": [
    [
     "Say in Low German: She is just a child.",
     [
      "Se is bloot en Kind."
     ]
    ],
    [
     "Say in Low German: I'm just looking around.",
     [
      "Ik kiek mi bloot üm."
     ]
    ],
    [
     "Say in Low German: This kind of dog exists only in Japan.",
     [
      "Disse Soort Hunnen gifft dat bloot in Japan."
     ]
    ],
    [
     "Say in Low German: Everyone except me knew it.",
     [
      "All wüssen se ’t, bloot ik nich."
     ]
    ],
    [
     "Say in Low German: I’ve started learning Esperanto.",
     [
      "Ik heff jüst anfungen, Esperanto to lehren."
     ]
    ],
    [
     "Say in Low German: He's just like his grandfather.",
     [
      "He is jüst as sien Grootvader."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the shop",
   "lines": [
    [
     "A",
     "Kann ik helpen?",
     "Can I help?"
    ],
    [
     "B",
     "Ik kiek mi bloot üm.",
     "I'm just looking around."
    ],
    [
     "A",
     "Ik bün bloot en Kunn.",
     "I'm only a customer."
    ],
    [
     "B",
     "Jüst dat heff ik bruukt.",
     "I needed just that."
    ],
    [
     "A",
     "He is jüst as sien Grootvader.",
     "He's just like his grandfather."
    ],
    [
     "B",
     "All wüssen se ’t, bloot ik nich.",
     "Everyone except me knew it."
    ]
   ],
   "qs": [
    {
     "q": "Why does B say they are in the shop?",
     "a": [
      "just looking around"
     ]
    },
    {
     "q": "Who did not know?",
     "a": [
      "the last speaker",
      "I did not"
     ]
    }
   ]
  },
  "text": {
   "title": "Just and only",
   "kind": "Opinion",
   "paras": [
    [
     "Se is bloot en Kind. He is bloot en Kind.",
     "She is just a child. He is just a child."
    ],
    [
     "Ik heff jüst anfungen, Esperanto to lehren. De Reis hett jüst anfungen.",
     "I’ve started learning Esperanto. The journey has just begun."
    ],
    [
     "Jüst dat heff ik bruukt. He is jüst as sien Grootvader.",
     "I needed just that. He's just like his grandfather."
    ]
   ],
   "qs": [
    {
     "q": "What has just begun?",
     "a": [
      "the journey"
     ]
    },
    {
     "q": "What is the speaker just learning?",
     "a": [
      "Esperanto"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register: polite requests, thanks and speeches",
  "goal": "I can soften a request with kunnst and harr … geern, thank in formal and informal ways, and recognise formal speech.",
  "can": [
   "I can ask politely with Kunnst du mi … wiesen?",
   "I can order politely with harr ik geern.",
   "I can thank formally with Velen Dank! and informally with Bedankt!"
  ],
  "words": [
   [
    "kunnst",
    "could you",
    "v"
   ],
   [
    "geern",
    "gladly",
    "adv"
   ],
   [
    "harr",
    "would have",
    "v"
   ],
   [
    "Haven",
    "port",
    "n"
   ],
   [
    "Weg",
    "way",
    "n"
   ],
   [
    "Dank",
    "thanks",
    "n"
   ],
   [
    "bedankt",
    "thanked",
    "adj"
   ],
   [
    "Hülp",
    "help",
    "n"
   ],
   [
    "Präsident",
    "president",
    "n"
   ],
   [
    "Tequila",
    "tequila",
    "n"
   ],
   [
    "Beer",
    "beer",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: requests, thanks and speeches",
   "summary": "Kunnst du mi den Weg na ’n Haven wiesen? is a softened request (Could you show me the way to the port?), while Kannst du mi helpen? is the plain one.",
   "body": [
    "A plain request uses **Kannst du**: **Kannst du mi helpen?** (Can you help me?) A softer request uses **Kunnst du**: **Kunnst du mi den Weg na ’n Haven wiesen?** (Could you show me the way to the port?) The same form also refers to past time, as in Kunnst du gistern mit Tom kören? (Were you able to talk to Tom yesterday?), so the context decides.",
    "An order can be softened with **harr ik geern** (I would like): **Dree Beer un en Tequila harr ik geern.** (Three beers and a tequila, please.) The plain **Noch mehr Kaffe, bitte.** (More coffee, please.) is the everyday form.",
    "Thanks has a short and a full form. The short, everyday form is **Bedankt!** (Thank you!) and **Ik dank di.** (I thank you.) The full form is **Velen Dank!** (Many thanks.) and **Wees bedankt för dien Hülp.** (Thank you for your cooperation.)",
    "A formal speech uses a full clause with dat: **Dat is för mi en grote Ehr, dat vondaag de Präsident dor is.** (I am highly honored by the presence of the president.) Everyday speech uses short replies such as **Bedankt!**"
   ],
   "ex": [
    [
     "Kunnst du mi den Weg na ’n Haven wiesen?",
     "Could you show me the way to the port?"
    ],
    [
     "Kannst du mi helpen?",
     "Can you help me?"
    ],
    [
     "Dree Beer un en Tequila harr ik geern.",
     "Three beers and a tequila, please."
    ],
    [
     "Velen Dank!",
     "Many thanks."
    ],
    [
     "Bedankt!",
     "Thank you!"
    ],
    [
     "Dat is för mi en grote Ehr, dat vondaag de Präsident dor is.",
     "I am highly honored by the presence of the president."
    ]
   ],
   "drills": [
    [
     "Say in Low German (softened request): Could you show me the way to the port?",
     [
      "Kunnst du mi den Weg na ’n Haven wiesen?"
     ]
    ],
    [
     "Say in Low German (plain request): Can you help me?",
     [
      "Kannst du mi helpen?"
     ]
    ],
    [
     "Say in Low German (polite order): Three beers and a tequila, please.",
     [
      "Dree Beer un en Tequila harr ik geern."
     ]
    ],
    [
     "Say in Low German (formal thanks): Many thanks.",
     [
      "Velen Dank!"
     ]
    ],
    [
     "Say in Low German (everyday thanks): Thank you!",
     [
      "Bedankt!"
     ]
    ],
    [
     "Say in Low German (formal speech): I am highly honored by the presence of the president.",
     [
      "Dat is för mi en grote Ehr, dat vondaag de Präsident dor is."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking the way and saying thanks",
   "lines": [
    [
     "A",
     "Kunnst du mi den Weg na ’n Haven wiesen?",
     "Could you show me the way to the port?"
    ],
    [
     "B",
     "Jo.",
     "Yes."
    ],
    [
     "A",
     "Velen Dank!",
     "Many thanks."
    ],
    [
     "B",
     "Nix to danken.",
     "You are welcome."
    ],
    [
     "A",
     "Dree Beer un en Tequila harr ik geern.",
     "Three beers and a tequila, please."
    ],
    [
     "B",
     "Noch mehr Kaffe, bitte.",
     "More coffee, please."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the way to?",
     "a": [
      "the port"
     ]
    },
    {
     "q": "Which phrase means many thanks?",
     "a": [
      "Velen Dank"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to five sentences in Low German for a trip: ask someone politely for the way to the port, thank them formally for their help, order three beers politely and thank a friend in an everyday way.",
   "sub": "A good answer softens each request (kunnst, harr … geern) and separates formal thanks (Velen Dank, Wees bedankt) from everyday thanks (Bedankt).",
   "use": [
    "Dank",
    "Hülp",
    "Haven"
   ],
   "model": [
    "Kunnst du mi den Weg na ’n Haven wiesen? Velen Dank! Wees bedankt för dien Hülp. Dree Beer un en Tequila harr ik geern. Bedankt!",
    "The model separates a softened request, formal thanks, a polite order and everyday thanks in five attested sentences."
   ]
  },
  "situations": [
   {
    "prompt": "You stop a passer-by and ask in a softened way whether the person could show you the way to the port.",
    "criteria": [
     "Uses the softer Kunnst du",
     "Includes mi for to me",
     "Asks about the way to the port"
    ],
    "model": [
     "Kunnst du mi den Weg na ’n Haven wiesen?",
     "Could you show me the way to the port?"
    ],
    "evidence": [
     "Kunnst du mi den Weg na ’n Haven wiesen?",
     "Could you show me the way to the port?"
    ]
   },
   {
    "prompt": "You are giving a formal speech at an event and want to say that you are highly honoured that the president is present today.",
    "criteria": [
     "Uses a full clause with dat",
     "Uses the word Ehr for honour",
     "Mentions the president"
    ],
    "model": [
     "Dat is för mi en grote Ehr, dat vondaag de Präsident dor is.",
     "I am highly honored by the presence of the president."
    ],
    "evidence": [
     "Dat is för mi en grote Ehr, dat vondaag de Präsident dor is.",
     "I am highly honored by the presence of the president."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Fixed expressions and general sayings",
  "goal": "I can use attested sayings and comparisons such as Lever laat as nie and Beter as nix to round off an argument.",
  "can": [
   "I can use X as Y sayings: Lever laat as nie! Beter as nix.",
   "I can use too … to sayings: Dat Leven is to kort üm sik to argern.",
   "I can write a closing paragraph from general statements."
  ],
  "words": [
   [
    "lever",
    "better, rather",
    "adv"
   ],
   [
    "laat",
    "late",
    "adj"
   ],
   [
    "Sünndag",
    "Sunday",
    "n"
   ],
   [
    "jung",
    "young",
    "adj"
   ],
   [
    "Maal",
    "time (occasion)",
    "n"
   ],
   [
    "flütt",
    "flows",
    "v"
   ],
   [
    "steiht still",
    "stands still",
    "phrase"
   ],
   [
    "Leven",
    "life",
    "n"
   ],
   [
    "argern",
    "to be annoyed",
    "v"
   ],
   [
    "Saken",
    "things",
    "n"
   ],
   [
    "opmaal",
    "at once",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions and general sayings",
   "summary": "Lever laat as nie! means Better late than never.",
   "body": [
    "A comparison with **as** can make a saying: **Lever laat as nie!** (Better late than never.) and **Beter as nix.** (Better than nothing.)",
    "A negated frequency makes a general statement: **Is nich jeden Dag Sünndag.** (Not every day is Sunday.) and **Een is bloot een Maal jung.** (Youth comes but once in life.)",
    "Contrasting images can sum up a view: **Allens flütt, nix steiht still.** (Everything flows, nothing stands still.) and **De Tied is de Vader von de Wohrheid.** (Time is the father of truth.)",
    "A statement about life often uses **to … üm … to**: **Dat Leven is to kort üm sik to argern.** (Life is too short to be mad.) and **Kort seggt: Dat Leven is kort.** (In a word, life is short.) Use such sayings to close an argument."
   ],
   "ex": [
    [
     "Lever laat as nie!",
     "Better late than never."
    ],
    [
     "Beter as nix.",
     "Better than nothing."
    ],
    [
     "Is nich jeden Dag Sünndag.",
     "Not every day is Sunday."
    ],
    [
     "Een is bloot een Maal jung.",
     "Youth comes but once in life."
    ],
    [
     "Allens flütt, nix steiht still.",
     "Everything flows, nothing stands still."
    ],
    [
     "De Tied is de Vader von de Wohrheid.",
     "Time is the father of truth."
    ]
   ],
   "drills": [
    [
     "Say in Low German: Better late than never.",
     [
      "Lever laat as nie!"
     ]
    ],
    [
     "Say in Low German: Better than nothing.",
     [
      "Beter as nix."
     ]
    ],
    [
     "Say in Low German: Not every day is Sunday.",
     [
      "Is nich jeden Dag Sünndag."
     ]
    ],
    [
     "Say in Low German: Youth comes but once in life.",
     [
      "Een is bloot een Maal jung."
     ]
    ],
    [
     "Say in Low German: Everything flows, nothing stands still.",
     [
      "Allens flütt, nix steiht still."
     ]
    ],
    [
     "Say in Low German: Life is too short to be mad.",
     [
      "Dat Leven is to kort üm sik to argern."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Closing an argument",
   "lines": [
    [
     "A",
     "Dat Leven is to kort üm sik to argern.",
     "Life is too short to be mad."
    ],
    [
     "B",
     "Lever laat as nie!",
     "Better late than never."
    ],
    [
     "A",
     "Beter as nix.",
     "Better than nothing."
    ],
    [
     "B",
     "Is nich jeden Dag Sünndag.",
     "Not every day is Sunday."
    ],
    [
     "A",
     "Allens flütt, nix steiht still.",
     "Everything flows, nothing stands still."
    ],
    [
     "B",
     "Kort seggt: Dat Leven is kort.",
     "In a word, life is short."
    ]
   ],
   "qs": [
    {
     "q": "What does the first line say life is too short for?",
     "a": [
      "to be mad",
      "being annoyed"
     ]
    },
    {
     "q": "Which line means \"Better late than never\"?",
     "a": [
      "the second line",
      "Lever laat as nie"
     ]
    }
   ]
  },
  "text": {
   "title": "A few general statements",
   "kind": "Opinion",
   "paras": [
    [
     "Dat Leven is hart. Dat Leven is to kort üm sik to argern.",
     "Life is hard. Life is too short to be mad."
    ],
    [
     "Lever laat as nie! Beter as nix.",
     "Better late than never. Better than nothing."
    ],
    [
     "Allens flütt, nix steiht still. Kort seggt: Dat Leven is kort.",
     "Everything flows, nothing stands still. In a word, life is short."
    ]
   ],
   "qs": [
    {
     "q": "How does the text describe life?",
     "a": [
      "hard and short"
     ]
    },
    {
     "q": "What does it say about time and things?",
     "a": [
      "everything flows, nothing stands still"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short closing paragraph of four to five sentences in Low German that sums up a view of life using sayings: better late than never, better than nothing, not every day is Sunday, life is too short to be mad.",
   "sub": "A good answer chains the sayings and ends with a summary such as Kort seggt.",
   "use": [
    "Leven",
    "lever",
    "Sünndag"
   ],
   "model": [
    "Lever laat as nie! Beter as nix. Is nich jeden Dag Sünndag. Dat Leven is to kort üm sik to argern. Kort seggt: Dat Leven is kort.",
    "The model chains five attested sayings and closes with a summary."
   ]
  }
 }
]);
