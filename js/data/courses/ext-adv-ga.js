import { advBlock } from './_adv.js';

// Irish B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GA = advBlock('ga', 47, [
 {
  "level": "A1",
  "title": "Teastaíonn uaim, níl uaim: needing and not wanting",
  "goal": "Say what you need or want and what you do not want.",
  "can": [
   "Say what you need with Teastaíonn … uaim: Teastaíonn ríomhaire uaim.",
   "Say what you want with Tá … uaim and Is mian liom …: Tá carr nua uaim.",
   "Say what you do not want with Níl … uaim and Ní theastaíonn … uaim: Níl tae uaim."
  ],
  "words": [
   [
    "teastaíonn",
    "is needed, is wanted",
    "v"
   ],
   [
    "ní theastaíonn",
    "is not wanted",
    "v"
   ],
   [
    "uaim",
    "from me (with need and want)",
    "prep"
   ],
   [
    "uainn",
    "from us (with need and want)",
    "prep"
   ],
   [
    "níl … uaim",
    "I do not want",
    "phrase"
   ],
   [
    "is mian liom",
    "I want",
    "phrase"
   ],
   [
    "feoil",
    "meat",
    "n"
   ],
   [
    "foclóir maith",
    "a good dictionary",
    "phrase"
   ],
   [
    "carr nua",
    "a new car",
    "phrase"
   ],
   [
    "lón",
    "lunch",
    "n"
   ],
   [
    "páistí",
    "children, kids",
    "n"
   ]
  ],
  "grammar": {
   "title": "Needing and not wanting: teastaíonn uaim, níl uaim",
   "summary": "To say what you need, put the thing after teastaíonn and finish with uaim: Teastaíonn ríomhaire uaim. (I need a computer.)",
   "body": [
    "To say you **need** something, use **Teastaíonn … uaim**: **Teastaíonn ríomhaire uaim.** (I need a computer.) For “we”, **uaim** becomes **uainn**: **Teastaíonn níos mó uainn.** (We need more.)",
    "To say you **want** something use **Tá … uaim**: **Tá carr nua uaim.** (I want a new car.) Another way is **Is mian liom …**: **Is mian liom foclóir maith.** (I want a good dictionary.)",
    "To say you **do not want** something, use **Níl … uaim**: **Níl tae uaim.** (I don't want tea.) or **Ní theastaíonn … uaim**: **Ní theastaíonn feoil uaim.** (I don't want meat.) The thing wanted stays in the middle of the phrase.",
    "With a verb, the same pattern gives **Níl uaim dul ar scoil.** (I don't want to go to school.) and **Níl sé seo uaim.** (I don't want this.)"
   ],
   "ex": [
    [
     "Teastaíonn ríomhaire uaim.",
     "I need a computer."
    ],
    [
     "Teastaíonn níos mó uainn.",
     "We need more."
    ],
    [
     "Tá carr nua uaim.",
     "I want a new car."
    ],
    [
     "Is mian liom foclóir maith.",
     "I want a good dictionary."
    ],
    [
     "Níl tae uaim.",
     "I don't want tea."
    ],
    [
     "Ní theastaíonn feoil uaim.",
     "I don't want meat."
    ]
   ],
   "drills": [
    [
     "Say in Irish: I need a computer.",
     [
      "Teastaíonn ríomhaire uaim."
     ]
    ],
    [
     "Say in Irish: We need more.",
     [
      "Teastaíonn níos mó uainn."
     ]
    ],
    [
     "Say in Irish: I want a new car.",
     [
      "Tá carr nua uaim."
     ]
    ],
    [
     "Say in Irish: I want a good dictionary.",
     [
      "Is mian liom foclóir maith."
     ]
    ],
    [
     "Say in Irish: I don't want tea.",
     [
      "Níl tae uaim."
     ]
    ],
    [
     "Say in Irish: I don't want meat.",
     [
      "Ní theastaíonn feoil uaim."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cad atá uaim?",
   "lines": [
    [
     "A",
     "Tá lón uaim.",
     "I want lunch."
    ],
    [
     "B",
     "Níl tae uaim.",
     "I don't want tea."
    ],
    [
     "A",
     "Ní theastaíonn feoil uaim.",
     "I don't want meat."
    ],
    [
     "B",
     "Teastaíonn ríomhaire uaim.",
     "I need a computer."
    ],
    [
     "A",
     "Teastaíonn níos mó uainn.",
     "We need more."
    ],
    [
     "B",
     "Níl sé seo uaim.",
     "I don't want this."
    ]
   ],
   "qs": [
    {
     "q": "What does B need?",
     "a": [
      "a computer"
     ]
    },
    {
     "q": "What does A not want?",
     "a": [
      "meat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences saying what you need, what you want and what you do not want. Use Teastaíonn … uaim, Tá … uaim and Níl … uaim or Ní theastaíonn … uaim.",
   "sub": "A good answer names each thing before uaim and uses both a positive and a negative form.",
   "use": [
    "teastaíonn",
    "ní theastaíonn"
   ],
   "model": [
    "Teastaíonn ríomhaire uaim. Tá carr nua uaim. Níl tae uaim. Ní theastaíonn feoil uaim. Is mian liom foclóir maith.",
    "The model uses teastaíonn and ní theastaíonn with uaim, plus is mian liom."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and plain requests: le do thoil, más é do thoil é, an bhféadfainn",
  "goal": "Make a request politely instead of giving a bare command.",
  "can": [
   "Soften a command with le do thoil: Lorg an focal seo san fhoclóir, le do thoil.",
   "Say please formally with más é do thoil é, and to several people le bhur dtoil.",
   "Ask politely with an bhféadfainn: Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?"
  ],
  "words": [
   [
    "le bhur dtoil",
    "please (to several people)",
    "phrase"
   ],
   [
    "más é do thoil é",
    "if you please",
    "phrase"
   ],
   [
    "gabh mo leithscéal",
    "excuse me",
    "phrase"
   ],
   [
    "an bhféadfainn",
    "could I",
    "phrase"
   ],
   [
    "go príobháideach",
    "in private",
    "adv"
   ],
   [
    "bhur n-aird",
    "your attention (several people)",
    "phrase"
   ],
   [
    "masc",
    "mask",
    "n"
   ],
   [
    "oighear",
    "ice",
    "n"
   ],
   [
    "deoch",
    "drink",
    "n"
   ],
   [
    "foclóir",
    "dictionary",
    "n"
   ],
   [
    "labhairt",
    "speaking",
    "n"
   ],
   [
    "focal",
    "word",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite and plain: le do thoil, más é do thoil é, an bhféadfainn",
   "summary": "The plain command Suí síos anois. (Sit down now.) becomes polite by adding le do thoil: Lorg an focal seo san fhoclóir, le do thoil. (Please look up this word in a dictionary.)",
   "body": [
    "A plain command is short and direct: **Suí síos anois.** (Sit down now.) and **Scríobh chugam.** (Write me.) With friends this is natural; with a stranger it is blunt.",
    "To make a request polite add **le do thoil** (please) at the end: **Cuir masc ort, le do thoil.** (Please wear a mask.) and **Lorg an focal seo san fhoclóir, le do thoil.** For several people use **le bhur dtoil**: **Ba mhaith liom bhur n-aird, le bhur dtoil.** (I would like your attention, please.) A fuller formal phrase is **más é do thoil é**: **Seacht ndollar, más é do thoil é.** (Seven dollars, please.)",
    "To get attention or say sorry use **Gabh mo leithscéal.** (Excuse me.)",
    "The politest form is a question with **an bhféadfainn** (could I): **Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?** (Could I speak to you, in private, please?) With a negative command, **le do thoil** can come first: **Le do thoil ná cuir oighear i mo dheoch.** (Please, don't put ice in my drink.)"
   ],
   "ex": [
    [
     "Suí síos anois.",
     "Sit down now."
    ],
    [
     "Cuir masc ort, le do thoil.",
     "Please wear a mask."
    ],
    [
     "Lorg an focal seo san fhoclóir, le do thoil.",
     "Please look up this word in a dictionary."
    ],
    [
     "Seacht ndollar, más é do thoil é.",
     "Seven dollars, please."
    ],
    [
     "Ba mhaith liom bhur n-aird, le bhur dtoil.",
     "I would like your attention, please."
    ],
    [
     "Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?",
     "Could I speak to you, in private, please?"
    ]
   ],
   "drills": [
    [
     "Say the plain command: Sit down now.",
     [
      "Suí síos anois."
     ]
    ],
    [
     "Say politely: Please wear a mask.",
     [
      "Cuir masc ort, le do thoil."
     ]
    ],
    [
     "Say politely: Please look up this word in a dictionary.",
     [
      "Lorg an focal seo san fhoclóir, le do thoil."
     ]
    ],
    [
     "Say formally: Seven dollars, please.",
     [
      "Seacht ndollar, más é do thoil é."
     ]
    ],
    [
     "Ask for the attention of several people politely: I would like your attention, please.",
     [
      "Ba mhaith liom bhur n-aird, le bhur dtoil."
     ]
    ],
    [
     "Ask very politely: Could I speak to you, in private, please?",
     [
      "Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Le do thoil: a polite classroom",
   "lines": [
    [
     "A",
     "Ba mhaith liom bhur n-aird, le bhur dtoil.",
     "I would like your attention, please."
    ],
    [
     "B",
     "Tá.",
     "Yes."
    ],
    [
     "A",
     "Lorg an focal seo san fhoclóir, le do thoil.",
     "Please look up this word in a dictionary."
    ],
    [
     "B",
     "Tá sé ceart go leor.",
     "It's all right."
    ],
    [
     "A",
     "Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?",
     "Could I speak to you, in private, please?"
    ],
    [
     "B",
     "Tá. Suí síos anois.",
     "Yes. Sit down now."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the class to do?",
     "a": [
      "look up a word in a dictionary"
     ]
    },
    {
     "q": "How does A ask to speak in private?",
     "a": [
      "with an bhféadfainn and le do thoil",
      "politely"
     ]
    }
   ]
  },
  "text": {
   "title": "Gabh mo leithscéal",
   "kind": "Story",
   "paras": [
    [
     "Gabh mo leithscéal. Ba mhaith liom bhur n-aird, le bhur dtoil.",
     "Excuse me. I would like your attention, please."
    ],
    [
     "Lorg an focal seo san fhoclóir, le do thoil. Cuir masc ort, le do thoil.",
     "Please look up this word in a dictionary. Please wear a mask."
    ],
    [
     "Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?",
     "Could I speak to you, in private, please?"
    ]
   ],
   "qs": [
    {
     "q": "What is the speaker asking for first?",
     "a": [
      "attention",
      "everyone's attention"
     ]
    },
    {
     "q": "What does the speaker ask to do in private?",
     "a": [
      "speak to someone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences asking someone for help. Begin with an apology, then ask politely for something with le do thoil, and end with a very polite question with an bhféadfainn.",
   "sub": "A good answer opens with gabh mo leithscéal, uses le do thoil in at least two requests and ends with an bhféadfainn.",
   "use": [
    "gabh mo leithscéal"
   ],
   "model": [
    "Gabh mo leithscéal. Lorg an focal seo san fhoclóir, le do thoil. Cuir masc ort, le do thoil. Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?",
    "The model apologises first, softens two commands with le do thoil and ends with an bhféadfainn."
   ]
  },
  "situations": [
   {
    "prompt": "You are a shop assistant asking a customer you do not know to put on a mask.",
    "criteria": [
     "Adds le do thoil",
     "Does not give a bare command"
    ],
    "model": [
     "Cuir masc ort, le do thoil.",
     "Please wear a mask."
    ],
    "evidence": [
     "Cuir masc ort, le do thoil.",
     "Please wear a mask."
    ]
   },
   {
    "prompt": "You want a private word with your manager and ask as politely as possible.",
    "criteria": [
     "Uses the question with an bhféadfainn",
     "Includes le do thoil"
    ],
    "model": [
     "Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?",
     "Could I speak to you, in private, please?"
    ],
    "evidence": [
     "Meas tú an bhféadfainn labhairt leat, go príobháideach, le do thoil?",
     "Could I speak to you, in private, please?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Nuair a, tar éis, go dtí: time clauses",
  "goal": "Say when, after and until something happens.",
  "can": [
   "Say when with nuair a: Phós sí é nuair a bhí sí 20 d'aois.",
   "Say after with tar éis: Tar éis an dinnéir, siúlaim ar an dtrá.",
   "Say until with go dtí: Ní bheidh a fhios againn go dtí an bhliain seo chugainn."
  ],
  "words": [
   [
    "nuair a",
    "when",
    "conj"
   ],
   [
    "tar éis",
    "after",
    "prep"
   ],
   [
    "go dtí",
    "until, to",
    "prep"
   ],
   [
    "roimh ré",
    "in advance",
    "adv"
   ],
   [
    "an dinnéar",
    "dinner",
    "n"
   ],
   [
    "siúlaim",
    "I walk",
    "v"
   ],
   [
    "an trá",
    "the beach",
    "n"
   ],
   [
    "staidéar",
    "study",
    "n"
   ],
   [
    "abhaile",
    "home (to)",
    "adv"
   ],
   [
    "an bhliain seo chugainn",
    "next year",
    "phrase"
   ],
   [
    "go tobann",
    "suddenly",
    "adv"
   ],
   [
    "luch",
    "mouse, rat",
    "n"
   ],
   [
    "ag rince",
    "dancing",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Time clauses: nuair a, tar éis, go dtí",
   "summary": "Nuair a joins two events: Phós sí é nuair a bhí sí 20 d'aois. (She married him when she was 20.)",
   "body": [
    "To say **when** something happened or happens, use **nuair a** and a full clause: **Phós sí é nuair a bhí sí 20 d'aois.** (She married him when she was 20.) and **Fuair Dick bás nuair a bhí sé deich mbliana d'aois.** (Dick died when he was ten years old.) The clause can come first: **Nuair a chuaigh Mary isteach sa seomra, stop Jack ag caint go tobann.** (When Mary entered the room, Jack suddenly stopped talking.)",
    "For habits use the habitual form: **Nuair a bhíonn an cat amuigh, bíonn an luch ag rince.** (When the cat leaves, the rat dances.)",
    "To say **after**, use **tar éis** with a noun or a verbal noun: **Tar éis an dinnéir, siúlaim ar an dtrá.** (After dinner, I walk on the beach.) and **Déanfaidh mé staidéar tar éis teacht abhaile dom.** (I'll study after I come home.)",
    "To say **until**, use **go dtí**: **Ní bheidh a fhios againn go dtí an bhliain seo chugainn.** (We won't know until next year.) For before, **roimh ré** means in advance: **Ba cheart duit do thicéad a cheannach roimh ré.** (You should buy your ticket in advance.)"
   ],
   "ex": [
    [
     "Phós sí é nuair a bhí sí 20 d'aois.",
     "She married him when she was 20."
    ],
    [
     "Nuair a chuaigh Mary isteach sa seomra, stop Jack ag caint go tobann.",
     "When Mary entered the room, Jack suddenly stopped talking."
    ],
    [
     "Nuair a bhíonn an cat amuigh, bíonn an luch ag rince.",
     "When the cat leaves, the rat dances."
    ],
    [
     "Tar éis an dinnéir, siúlaim ar an dtrá.",
     "After dinner, I walk on the beach."
    ],
    [
     "Déanfaidh mé staidéar tar éis teacht abhaile dom.",
     "I'll study after I come home."
    ],
    [
     "Ní bheidh a fhios againn go dtí an bhliain seo chugainn.",
     "We won't know until next year."
    ]
   ],
   "drills": [
    [
     "Say in Irish: She married him when she was 20.",
     [
      "Phós sí é nuair a bhí sí 20 d'aois."
     ]
    ],
    [
     "Say in Irish: When Mary entered the room, Jack suddenly stopped talking.",
     [
      "Nuair a chuaigh Mary isteach sa seomra, stop Jack ag caint go tobann."
     ]
    ],
    [
     "Say in Irish: After dinner, I walk on the beach.",
     [
      "Tar éis an dinnéir, siúlaim ar an dtrá."
     ]
    ],
    [
     "Say in Irish: I'll study after I come home.",
     [
      "Déanfaidh mé staidéar tar éis teacht abhaile dom."
     ]
    ],
    [
     "Say in Irish: We won't know until next year.",
     [
      "Ní bheidh a fhios againn go dtí an bhliain seo chugainn."
     ]
    ],
    [
     "Say in Irish: You should buy your ticket in advance.",
     [
      "Ba cheart duit do thicéad a cheannach roimh ré."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cathain?",
   "lines": [
    [
     "A",
     "Cathain a bhí sé anseo cheana?",
     "When was he here before?"
    ],
    [
     "B",
     "Ní bheidh a fhios againn go dtí an bhliain seo chugainn.",
     "We won't know until next year."
    ],
    [
     "A",
     "Cad a dhéanann tú tar éis an dinnéir?",
     "What do you do after dinner?"
    ],
    [
     "B",
     "Tar éis an dinnéir, siúlaim ar an dtrá.",
     "After dinner, I walk on the beach."
    ],
    [
     "A",
     "Déanfaidh mé staidéar tar éis teacht abhaile dom.",
     "I'll study after I come home."
    ],
    [
     "B",
     "Ba cheart duit do thicéad a cheannach roimh ré.",
     "You should buy your ticket in advance."
    ]
   ],
   "qs": [
    {
     "q": "What does B do after dinner?",
     "a": [
      "walks on the beach"
     ]
    },
    {
     "q": "When will they know?",
     "a": [
      "next year"
     ]
    }
   ]
  },
  "text": {
   "title": "Nuair a, tar éis",
   "kind": "Story",
   "paras": [
    [
     "Nuair a bhíonn an cat amuigh, bíonn an luch ag rince. Phós sí é nuair a bhí sí 20 d'aois.",
     "When the cat leaves, the rat dances. She married him when she was 20."
    ],
    [
     "Tar éis an dinnéir, siúlaim ar an dtrá. Déanfaidh mé staidéar tar éis teacht abhaile dom.",
     "After dinner, I walk on the beach. I'll study after I come home."
    ],
    [
     "Ní bheidh a fhios againn go dtí an bhliain seo chugainn.",
     "We won't know until next year."
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker do after dinner?",
     "a": [
      "walks on the beach"
     ]
    },
    {
     "q": "When will we know?",
     "a": [
      "next year"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short account (80–100 words) of your day in order. Say what you do after dinner, what you do after you come home, and what will not be known until next year. Use tar éis, nuair a and go dtí.",
   "sub": "A good answer uses tar éis with a noun and a verbal noun, nuair a with a full clause, and go dtí for until.",
   "use": [
    "tar éis",
    "go dtí"
   ],
   "model": [
    "Éirím ar a seacht a chlog gach maidin. Nuair a bhíonn an aimsir go maith, siúlaim ar scoil. Bím ar scoil go dtí a ceathair a chlog. Tar éis teacht abhaile dom, ólaim cupán tae agus léim leabhar. Nuair a thagann mo dheirfiúr abhaile, ithimid an dinnéar le chéile. Tar éis an dinnéir, siúlaim ar an trá leis an madra. Anocht, déanfaidh mé staidéar go dtí a deich a chlog, mar tá scrúdú agam amárach. Ba mhaith liom dul go dtí an ollscoil. An éireoidh liom? Ní bheidh a fhios againn go dtí an bhliain seo chugainn.",
    "The model uses tar éis with a noun (tar éis an dinnéir) and with a verbal noun (tar éis teacht abhaile dom), nuair a with a full clause, and go dtí for until."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Is dócha, b'fhéidir, is cinnte: probability and certainty",
  "goal": "Say how likely or certain something is.",
  "can": [
   "Say what is probable with Is dócha go … and Seans maith nach …",
   "Say what is possible with B'fhéidir go … and B'fhéidir gur …",
   "Say what is certain with go cinnte and is cinnte nach …"
  ],
  "words": [
   [
    "is dócha go",
    "it is probable that",
    "phrase"
   ],
   [
    "seans maith",
    "a good chance",
    "phrase"
   ],
   [
    "b'fhéidir go",
    "perhaps",
    "phrase"
   ],
   [
    "go cinnte",
    "certainly",
    "adv"
   ],
   [
    "is cinnte",
    "it is certain",
    "phrase"
   ],
   [
    "tréatúir",
    "traitor",
    "n"
   ],
   [
    "róshásta",
    "too happy, very pleased",
    "adj"
   ],
   [
    "pictiúir",
    "pictures",
    "n"
   ],
   [
    "moilliú",
    "slowing down",
    "n"
   ],
   [
    "seans ar bith",
    "any chance",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Probability and certainty: is dócha, b'fhéidir, is cinnte",
   "summary": "Is dócha go mbuafaidh Tom. (Tom is the one most likely to win.)",
   "body": [
    "To say something is **probable**, use **Is dócha go …**: **Is dócha go mbuafaidh Tom.** (Tom is the one most likely to win.) and **Is dócha gur chóir duit moilliú.** (You may want to slow down a bit.) A negative uses **nach**: **Seans maith nach mbeidh sé róshásta le na pictiúir.** (He probably won't be happy with the pictures.)",
    "To say something is **possible**, use **B'fhéidir go …** or **B'fhéidir gur …**: **B'fhéidir gur tréatúir é Tomás.** (Tom may be a traitor.) and **B'fhéidir go mbuailfeá le Tom má théann tú chuig an leabharlann.** (You might meet Tom if you go to the library.)",
    "To say something is **certain**, use **go cinnte** or **is cinnte**: **Tá go leor ann do thosaitheoirí ansin, go cinnte.** (There's enough for beginners there, certainly.) and **Ní fhaca mise aon chiall ann, is cinnte nach raibh sé cóir.** (That didn't seem to make sense to me; it certainly wasn't fair.)",
    "To ask about chance, use **seans ar bith**: **An bhfuil seans ar bith ann go dteastóidh ó Thomás é sin a dhéanamh?** (Is there any chance that Tom will want to do that?)"
   ],
   "ex": [
    [
     "Is dócha go mbuafaidh Tom.",
     "Tom is the one most likely to win."
    ],
    [
     "Seans maith nach mbeidh sé róshásta le na pictiúir.",
     "He probably won't be happy with the pictures."
    ],
    [
     "B'fhéidir gur tréatúir é Tomás.",
     "Tom may be a traitor."
    ],
    [
     "B'fhéidir go mbuailfeá le Tom má théann tú chuig an leabharlann.",
     "You might meet Tom if you go to the library."
    ],
    [
     "Tá go leor ann do thosaitheoirí ansin, go cinnte.",
     "There's enough for beginners there, certainly."
    ],
    [
     "An bhfuil seans ar bith ann go dteastóidh ó Thomás é sin a dhéanamh?",
     "Is there any chance that Tom will want to do that?"
    ]
   ],
   "drills": [
    [
     "Say in Irish: Tom is the one most likely to win.",
     [
      "Is dócha go mbuafaidh Tom."
     ]
    ],
    [
     "Say in Irish: He probably won't be happy with the pictures.",
     [
      "Seans maith nach mbeidh sé róshásta le na pictiúir."
     ]
    ],
    [
     "Say in Irish: Tom may be a traitor.",
     [
      "B'fhéidir gur tréatúir é Tomás."
     ]
    ],
    [
     "Say in Irish: You might meet Tom if you go to the library.",
     [
      "B'fhéidir go mbuailfeá le Tom má théann tú chuig an leabharlann."
     ]
    ],
    [
     "Say in Irish: There's enough for beginners there, certainly.",
     [
      "Tá go leor ann do thosaitheoirí ansin, go cinnte."
     ]
    ],
    [
     "Ask in Irish: Is there any chance that Tom will want to do that?",
     [
      "An bhfuil seans ar bith ann go dteastóidh ó Thomás é sin a dhéanamh?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An mbuafaidh Tom?",
   "lines": [
    [
     "A",
     "An mbuafaidh Tom?",
     "Will Tom win?"
    ],
    [
     "B",
     "Is dócha go mbuafaidh Tom.",
     "Tom is the one most likely to win."
    ],
    [
     "A",
     "An bhfuil seans ar bith ann go dteastóidh ó Thomás é sin a dhéanamh?",
     "Is there any chance that Tom will want to do that?"
    ],
    [
     "B",
     "Seans maith nach mbeidh sé róshásta le na pictiúir.",
     "He probably won't be happy with the pictures."
    ],
    [
     "A",
     "B'fhéidir gur tréatúir é Tomás.",
     "Tom may be a traitor."
    ],
    [
     "B",
     "Tá go leor ann do thosaitheoirí ansin, go cinnte.",
     "There's enough for beginners there, certainly."
    ]
   ],
   "qs": [
    {
     "q": "Who is likely to win?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who might be a traitor?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (100–130 words) about a future event. Say what is probable, what is only possible and what is certain, using is dócha go, b'fhéidir go and go cinnte.",
   "sub": "A good answer grades each claim with a different expression and keeps go or gur after each opening.",
   "use": [
    "go cinnte"
   ],
   "model": [
    "Beidh cluiche mór ag foireann na scoile Dé Sathairn seo chugainn. Is dócha go mbuafaidh siad, mar d'imir siad go han-mhaith an mhí seo caite. Is dócha freisin go mbeidh slua mór ann, mar tá an cluiche ar siúl inár mbaile féin. B'fhéidir go mbeidh sé ag cur báistí, áfach, agus b'fhéidir nach mbeidh an captaen ábalta imirt, mar ghortaigh sé a chos Dé Luain. Seans maith nach mbeidh sé róshásta má bhíonn air fanacht sa bhaile. B'fhéidir gurb é seo an cluiche deireanach a imreoidh sé don scoil. Tá rud amháin cinnte: beidh mé ann, mar tá an ticéad ceannaithe agam cheana. Má bhuann siad, beidh ceol agus damhsa ann an oíche sin, go cinnte. Má chailleann siad, beidh brón orainn, ach beidh lá maith againn mar sin féin.",
    "The model grades its claims: is dócha go for the probable, b'fhéidir go, nach and gurb é for the possible, and go cinnte for the certain."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Is cosúil go, feictear dom go, tuairiscíodh gur: hedging and reporting",
  "goal": "Hedge a claim or report it without vouching for it.",
  "can": [
   "Hedge with Is cosúil go … and Feictear dom go …",
   "Report an unconfirmed claim with Tuairiscíodh gur … and Líomhnaítear gur …",
   "Mark a probable source with de réir cosúlachta."
  ],
  "words": [
   [
    "is cosúil go",
    "it seems that",
    "phrase"
   ],
   [
    "feictear dom go",
    "it seems to me that",
    "phrase"
   ],
   [
    "líomhnaítear gur",
    "it is alleged that",
    "phrase"
   ],
   [
    "tuairiscíodh gur",
    "it was reported that",
    "phrase"
   ],
   [
    "de réir cosúlachta",
    "apparently",
    "phrase"
   ],
   [
    "creachadóireacht",
    "looting",
    "n"
   ],
   [
    "forleathan",
    "widespread",
    "adj"
   ],
   [
    "oifigigh",
    "officers",
    "n"
   ],
   [
    "sráideanna",
    "streets",
    "n"
   ],
   [
    "feithicil",
    "vehicle",
    "n"
   ],
   [
    "slua",
    "crowd",
    "n"
   ],
   [
    "tuismitheoirí",
    "parents",
    "n"
   ]
  ],
  "grammar": {
   "title": "Hedging and reporting: is cosúil go, tuairiscíodh gur",
   "summary": "Is cosúil go bhfuil Tomás ina chodladh. (It appears that Thomas is sleeping.)",
   "body": [
    "To hedge, open with **Is cosúil go …** (it seems that): **Is cosúil go bhfuil Tomás ina chodladh.** (It appears that Thomas is sleeping.) A personal hedge is **Feictear dom go …**: **Feictear dom go mbeidh siad mall.** (It seems to me that they will be late.)",
    "To report an unconfirmed claim, use the impersonal past **Tuairiscíodh gur …** (it was reported that): **Tuairiscíodh gur lean creachadóireacht ar aghaidh go forleathan thar oíche, toisc nach raibh oifigigh forfheidhmithe dlí i láthair ar shráideanna Bishkek.** (Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets.)",
    "For an allegation use **Líomhnaítear gur …**: **Líomhnaítear gur thiomáin an fear feithicil trí roth lán d'ábhair phléascach isteach i slua.** (The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd.)",
    "**Is cosúil gur …** hedges a past event: **Is cosúil gur smaoinigh siad ar rud éigin eile.** (They seem to have thought of something else.) None of these forms says who is speaking, which keeps the claim at a distance."
   ],
   "ex": [
    [
     "Is cosúil go bhfuil Tomás ina chodladh.",
     "It appears that Thomas is sleeping."
    ],
    [
     "Feictear dom go mbeidh siad mall.",
     "It seems to me that they will be late."
    ],
    [
     "Is cosúil gur smaoinigh siad ar rud éigin eile.",
     "They seem to have thought of something else."
    ],
    [
     "Líomhnaítear gur thiomáin an fear feithicil trí roth lán d'ábhair phléascach isteach i slua.",
     "The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd."
    ],
    [
     "Tuairiscíodh gur lean creachadóireacht ar aghaidh go forleathan thar oíche, toisc nach raibh oifigigh forfheidhmithe dlí i láthair ar shráideanna Bishkek.",
     "Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets."
    ]
   ],
   "drills": [
    [
     "Hedge in Irish: It appears that Thomas is sleeping.",
     [
      "Is cosúil go bhfuil Tomás ina chodladh."
     ]
    ],
    [
     "Hedge personally: It seems to me that they will be late.",
     [
      "Feictear dom go mbeidh siad mall."
     ]
    ],
    [
     "Hedge a past event: They seem to have thought of something else.",
     [
      "Is cosúil gur smaoinigh siad ar rud éigin eile."
     ]
    ],
    [
     "Report an allegation: The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd.",
     [
      "Líomhnaítear gur thiomáin an fear feithicil trí roth lán d'ábhair phléascach isteach i slua."
     ]
    ],
    [
     "Report with tuairiscíodh gur: Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets.",
     [
      "Tuairiscíodh gur lean creachadóireacht ar aghaidh go forleathan thar oíche, toisc nach raibh oifigigh forfheidhmithe dlí i láthair ar shráideanna Bishkek."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An fíor é?",
   "lines": [
    [
     "A",
     "Cá bhfuil Tomás?",
     "Where is Thomas?"
    ],
    [
     "B",
     "Is cosúil go bhfuil Tomás ina chodladh.",
     "It appears that Thomas is sleeping."
    ],
    [
     "A",
     "An mbeidh siad mall?",
     "Will they be late?"
    ],
    [
     "B",
     "Feictear dom go mbeidh siad mall.",
     "It seems to me that they will be late."
    ],
    [
     "A",
     "An bhfuil a fhios agat?",
     "Do you know?"
    ],
    [
     "B",
     "Níl a fhios agam.",
     "I don't know."
    ]
   ],
   "qs": [
    {
     "q": "What does B say Thomas is doing?",
     "a": [
      "sleeping"
     ]
    },
    {
     "q": "Does B know for sure?",
     "a": [
      "no",
      "B does not know"
     ]
    }
   ]
  },
  "text": {
   "title": "Tuairisc",
   "kind": "Article",
   "paras": [
    [
     "Tuairiscíodh gur lean creachadóireacht ar aghaidh go forleathan thar oíche, toisc nach raibh oifigigh forfheidhmithe dlí i láthair ar shráideanna Bishkek.",
     "Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets."
    ],
    [
     "Líomhnaítear gur thiomáin an fear feithicil trí roth lán d'ábhair phléascach isteach i slua.",
     "The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd."
    ],
    [
     "Is cosúil go bhfuil Tomás ina chodladh. Feictear dom go mbeidh siad mall.",
     "It appears that Thomas is sleeping. It seems to me that they will be late."
    ]
   ],
   "qs": [
    {
     "q": "What was reported to continue overnight?",
     "a": [
      "looting"
     ]
    },
    {
     "q": "Which verb form marks the allegation?",
     "a": [
      "líomhnaítear",
      "líomhnaítear gur"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dá bharr sin, dá réir sin, mar sin: results and consequences",
  "goal": "Link a result to its cause across sentences in formal Irish.",
  "can": [
   "Introduce a result with Dá bharr sin and Dá réir sin.",
   "Conclude with Mar sin and As sin a thagann …",
   "Link a result inside a sentence with agus mar sin."
  ],
  "words": [
   [
    "dá réir sin",
    "accordingly, as a result",
    "phrase"
   ],
   [
    "mar sin",
    "thus, so",
    "adv"
   ],
   [
    "as sin a thagann",
    "from that come",
    "phrase"
   ],
   [
    "agus mar sin",
    "and so",
    "phrase"
   ],
   [
    "speiceas",
    "species",
    "n"
   ],
   [
    "i mbaol",
    "endangered",
    "adv"
   ],
   [
    "criptithe",
    "encrypted",
    "adj"
   ],
   [
    "spiaireacht",
    "spying",
    "n"
   ],
   [
    "taibheoirí",
    "performers",
    "n"
   ],
   [
    "lucht féachana",
    "audience",
    "n"
   ],
   [
    "stáitse",
    "stage",
    "n"
   ]
  ],
  "grammar": {
   "title": "Results and consequences: dá bharr sin, dá réir sin, mar sin",
   "summary": "Dá bharr sin, tá dhá speiceas d'éisc atá díofa anois. (As a result, two fish species have become extinct.)",
   "body": [
    "Formal Irish links a result to its cause with a connector at the start of the next sentence. **Dá bharr sin** (as a result) opens: **Dá bharr sin, tá dhá speiceas d'éisc atá díofa anois, agus dhá cheann eile atá i mbaol, an plobán dronnach san áireamh.** (As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub.)",
    "**Dá réir sin** has the same sense: **Dá réir sin, caitheann na taibheoirí toitíní cannabais ar stáitse, agus is é an téatar féin a mholann don lucht féachana déanamh amhlaidh.** (As a result, the performers smoke cannabis joints on stage, and the theatre itself is encouraging the audience to join in.)",
    "**Mar sin** (thus) introduces a conclusion: **Mar sin, tagann cead cúltíre d’aon dáta tosaigh i mí na Bealtaine chun bheith ar fáil ar an 1 Eanáir.** (Thus, a backcountry permit for any start date in May becomes available on 1 Jan.) A related phrase is **As sin a thagann …**: **As sin a thagann sciúrse Deilí Belly, Mallacht an Fharó, Díoltas Montezuma, agus lucht a bpáirte.** (Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends.)",
    "Inside one sentence, **agus mar sin** gives a result: **Tá siad criptithe agus mar sin tá sé níos deacra spiaireacht a dhéanamh orthu.** (They are encrypted and thus harder to spy on.)"
   ],
   "ex": [
    [
     "Dá bharr sin, tá dhá speiceas d'éisc atá díofa anois, agus dhá cheann eile atá i mbaol, an plobán dronnach san áireamh.",
     "As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub."
    ],
    [
     "Dá réir sin, caitheann na taibheoirí toitíní cannabais ar stáitse, agus is é an téatar féin a mholann don lucht féachana déanamh amhlaidh.",
     "As a result, the performers smoke cannabis joints on stage, and the theatre itself is encouraging the audience to join in."
    ],
    [
     "Mar sin, tagann cead cúltíre d’aon dáta tosaigh i mí na Bealtaine chun bheith ar fáil ar an 1 Eanáir.",
     "Thus, a backcountry permit for any start date in May becomes available on 1 Jan."
    ],
    [
     "As sin a thagann sciúrse Deilí Belly, Mallacht an Fharó, Díoltas Montezuma, agus lucht a bpáirte.",
     "Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends."
    ]
   ],
   "drills": [
    [
     "Say with dá bharr sin: As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub.",
     [
      "Dá bharr sin, tá dhá speiceas d'éisc atá díofa anois, agus dhá cheann eile atá i mbaol, an plobán dronnach san áireamh."
     ]
    ],
    [
     "Say with dá réir sin: As a result, the performers smoke cannabis joints on stage, and the theatre itself is encouraging the audience to join in.",
     [
      "Dá réir sin, caitheann na taibheoirí toitíní cannabais ar stáitse, agus is é an téatar féin a mholann don lucht féachana déanamh amhlaidh."
     ]
    ],
    [
     "Say with mar sin: Thus, a backcountry permit for any start date in May becomes available on 1 Jan.",
     [
      "Mar sin, tagann cead cúltíre d’aon dáta tosaigh i mí na Bealtaine chun bheith ar fáil ar an 1 Eanáir."
     ]
    ],
    [
     "Say with as sin a thagann: Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends.",
     [
      "As sin a thagann sciúrse Deilí Belly, Mallacht an Fharó, Díoltas Montezuma, agus lucht a bpáirte."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cén toradh?",
   "lines": [
    [
     "A",
     "Tá siad criptithe.",
     "They are encrypted."
    ],
    [
     "B",
     "Tá siad criptithe agus mar sin tá sé níos deacra spiaireacht a dhéanamh orthu.",
     "They are encrypted and thus harder to spy on."
    ],
    [
     "A",
     "Cad a tharla do na speicis?",
     "What happened to the species?"
    ],
    [
     "B",
     "Dá bharr sin, tá dhá speiceas d'éisc atá díofa anois, agus dhá cheann eile atá i mbaol, an plobán dronnach san áireamh.",
     "As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub."
    ],
    [
     "A",
     "Mar sin, tá siad i mbaol.",
     "Thus, they are endangered."
    ],
    [
     "B",
     "Tá.",
     "Yes."
    ]
   ],
   "qs": [
    {
     "q": "Why is spying harder?",
     "a": [
      "because they are encrypted"
     ]
    },
    {
     "q": "How many species have become extinct?",
     "a": [
      "two"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal paragraph (120–150 words) about a problem in an invented town, in which each step is a result of the one before. Use dá bharr sin, dá réir sin, mar sin and agus mar sin. Label the text as practice.",
   "sub": "A good answer places a connector with a comma at the start of each result sentence and uses agus mar sin once inside a sentence.",
   "use": [
    "mar sin"
   ],
   "model": [
    "Cleachtadh: níl an baile seo ann i ndáiríre. Dúnadh an siopa deireanach sa bhaile anuraidh, agus mar sin bhí ar na daoine dul go dtí an chathair chun bia a cheannach. Dá bharr sin, tháinig méadú mór ar líon na gcarranna ar an mbóthar agus bhí an trácht an-mhall gach maidin. Dá réir sin, bhí páistí agus múinteoirí déanach ar scoil go minic, agus rinne na tuismitheoirí gearán leis an gcomhairle. Mar sin, shocraigh an chomhairle bus nua a chur ar fáil do mhuintir na háite. Thaitin an tseirbhís nua go mór leis na daoine, agus tá an bóthar níos ciúine anois. Níl an fhadhb réitithe go hiomlán, áfach, mar níl bus ar bith ann tar éis a sé a chlog. Dá bharr sin, bíonn ar dhaoine a oibríonn go déanach carr a úsáid fós. Ba chóir bus a chur ar fáil san oíche freisin.",
    "An invented practice text. The model chains results with agus mar sin inside a sentence and with dá bharr sin, dá réir sin and mar sin, each with a comma, at the start of a sentence."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ó tharla go, de bharr, in ainneoin go: cause and concession",
  "goal": "Give a cause or admit a contrary fact in formal written Irish.",
  "can": [
   "Give a reason with Ó tharla go … and De bharr + noun.",
   "Admit a contrary fact with in ainneoin go … and mar gheall ar.",
   "Contrast with Cé go …"
  ],
  "words": [
   [
    "ó tharla go",
    "since, given that",
    "conj"
   ],
   [
    "de bharr",
    "because of",
    "prep"
   ],
   [
    "in ainneoin go",
    "despite the fact that",
    "conj"
   ],
   [
    "mar gheall ar",
    "because of",
    "prep"
   ],
   [
    "an taobh theas",
    "the south side",
    "phrase"
   ],
   [
    "an Meánchiorcal",
    "the Equator",
    "n"
   ],
   [
    "rabhaidh",
    "warnings",
    "n"
   ],
   [
    "gearáin",
    "complaints",
    "n"
   ],
   [
    "amhras",
    "doubt",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and concession: ó tharla go, de bharr, in ainneoin go",
   "summary": "Ó tharla go bhfuil Montevideo ar an taobh theas den Meánchiorcal … (Since Montevideo is south of the Equator …)",
   "body": [
    "To give a cause with a full clause use **Ó tharla go …** (since): **Ó tharla go bhfuil Montevideo ar an taobh theas den Meánchiorcal, bíonn sé ina shamhradh ann nuair a bhíonn sé ina gheimhreadh sa Leathsféar Thuaidh, agus a mhalairt.** (Since Montevideo is south of the Equator, it is summer there when it's winter in the Northern Hemisphere and vice versa.)",
    "To give a cause with a noun use **De bharr** (because of): **De bharr na toipeolaíochta faoi uisce, bíonn an sreabhadh fillte dírithe ar roinnt codanna atá níos doimhne, agus is féidir go gcruthófar ann sruth mear chuig uisce domhain.** (Due to the underwater topology the return flow is concentrated at a few deeper sections, and a fast current may develop.) **Mar gheall ar** also gives a cause: **… ach mar gheall ar a ghearáin bhí a chorpacmhainneacht faoi amhras.** (… but because of his complaints his fitness was in doubt.)",
    "To admit a contrary fact use **in ainneoin go** (despite the fact that): **Bhí ceithre scoil déag suite cois cósta, nó gar don chósta, i Haváí dúnta ar feadh an lae Dé Céadaoin in ainneoin go raibh deireadh curtha leis na rabhaidh.** (Fourteen schools in Hawaii located on or near coastlines were closed all of Wednesday despite the warnings being lifted.)",
    "Choose the cause words by what follows: **ó tharla go** takes a clause, **de bharr** and **mar gheall ar** take a noun, and **in ainneoin go** admits a fact that did not prevent the result."
   ],
   "ex": [
    [
     "Ó tharla go bhfuil Montevideo ar an taobh theas den Meánchiorcal, bíonn sé ina shamhradh ann nuair a bhíonn sé ina gheimhreadh sa Leathsféar Thuaidh, agus a mhalairt.",
     "Since Montevideo is south of the Equator, it is summer there when it's winter in the Northern Hemisphere and vice versa."
    ],
    [
     "De bharr na toipeolaíochta faoi uisce, bíonn an sreabhadh fillte dírithe ar roinnt codanna atá níos doimhne, agus is féidir go gcruthófar ann sruth mear chuig uisce domhain.",
     "Due to the underwater topology the return flow is concentrated at a few deeper sections, and a fast current to deep water may develop."
    ],
    [
     "Bhí ceithre scoil déag suite cois cósta, nó gar don chósta, i Haváí dúnta ar feadh an lae Dé Céadaoin in ainneoin go raibh deireadh curtha leis na rabhaidh.",
     "Fourteen schools in Hawaii located on or near coastlines were closed all of Wednesday despite the warnings being lifted."
    ],
    [
     "Bhí buaiteoir an bhoinn óir Oilimpigh le snámh sa chomórtas saorstíle 100m agus 200m agus i dtrí rás sealaíochta Cluichí an Chomhlathais, ach mar gheall ar a ghearáin bhí a chorpacmhainneacht faoi amhras.",
     "The Olympic gold medalist was due to swim in the 100m and 200m freestyle and in three relays at the Commonwealth Games, but because of his complaints his fitness was in doubt."
    ]
   ],
   "drills": [
    [
     "Give a cause with ó tharla go: Since Montevideo is south of the Equator, it is summer there when it's winter in the Northern Hemisphere and vice versa.",
     [
      "Ó tharla go bhfuil Montevideo ar an taobh theas den Meánchiorcal, bíonn sé ina shamhradh ann nuair a bhíonn sé ina gheimhreadh sa Leathsféar Thuaidh, agus a mhalairt."
     ]
    ],
    [
     "Give a cause with de bharr: Due to the underwater topology the return flow is concentrated at a few deeper sections, and a fast current to deep water may develop.",
     [
      "De bharr na toipeolaíochta faoi uisce, bíonn an sreabhadh fillte dírithe ar roinnt codanna atá níos doimhne, agus is féidir go gcruthófar ann sruth mear chuig uisce domhain."
     ]
    ],
    [
     "Admit a contrary fact with in ainneoin go: Fourteen schools in Hawaii located on or near coastlines were closed all of Wednesday despite the warnings being lifted.",
     [
      "Bhí ceithre scoil déag suite cois cósta, nó gar don chósta, i Haváí dúnta ar feadh an lae Dé Céadaoin in ainneoin go raibh deireadh curtha leis na rabhaidh."
     ]
    ],
    [
     "Give a cause with mar gheall ar: The Olympic gold medalist was due to swim in the 100m and 200m freestyle and in three relays at the Commonwealth Games, but because of his complaints his fitness was in doubt.",
     [
      "Bhí buaiteoir an bhoinn óir Oilimpigh le snámh sa chomórtas saorstíle 100m agus 200m agus i dtrí rás sealaíochta Cluichí an Chomhlathais, ach mar gheall ar a ghearáin bhí a chorpacmhainneacht faoi amhras."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cén fáth?",
   "lines": [
    [
     "A",
     "Cén fáth a mbíonn sé ina shamhradh ann?",
     "Why is it summer there?"
    ],
    [
     "B",
     "Ó tharla go bhfuil Montevideo ar an taobh theas den Meánchiorcal.",
     "Since Montevideo is south of the Equator."
    ],
    [
     "A",
     "Cén fáth a bhfuil an sreabhadh fillte dírithe ar roinnt codanna?",
     "Why is the return flow concentrated in some sections?"
    ],
    [
     "B",
     "De bharr na toipeolaíochta faoi uisce.",
     "Due to the underwater topology."
    ],
    [
     "A",
     "An raibh na scoileanna dúnta?",
     "Were the schools closed?"
    ],
    [
     "B",
     "Bhí, in ainneoin go raibh deireadh curtha leis na rabhaidh.",
     "Yes, despite the warnings being lifted."
    ]
   ],
   "qs": [
    {
     "q": "Why does it have summer when the north has winter?",
     "a": [
      "Montevideo is south of the Equator"
     ]
    },
    {
     "q": "Were the schools closed despite the warnings being lifted?",
     "a": [
      "yes"
     ]
    }
   ]
  }
 }
]);
