import { advBlock } from './_adv.js';

// Quechua (Southern) B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_QU_2 = advBlock('qu', 32, [
 {
  "level": "A2",
  "title": "Polite register: allichu, -man questions and plain commands",
  "goal": "I can ask for help politely with allichu and a -man question, and tell it from a plain command.",
  "can": [
   "I can say please with allichu: Allichu yanapawankikumanchu?",
   "I can ask permission with a -man question: Yaykuymanchu?",
   "I can tell the plain command Yanapaway! from a polite request."
  ],
  "words": [
   [
    "allichu",
    "please",
    "particle"
   ],
   [
    "yanapawankikumanchu",
    "could you help me?",
    "v"
   ],
   [
    "tapuykuykimanchu",
    "could I ask you?",
    "v"
   ],
   [
    "allillanmanta",
    "slowly, gently",
    "adv"
   ],
   [
    "rimaykuychis",
    "speak (to several people, polite)",
    "v"
   ],
   [
    "yaykuymanchu",
    "may I come in?",
    "v"
   ],
   [
    "lluqsiymanchu",
    "may I leave?",
    "v"
   ],
   [
    "yanapawayku",
    "help us",
    "v"
   ],
   [
    "rimaykullayki",
    "hello (greeting)",
    "phrase"
   ],
   [
    "qurpachaytan",
    "to stay as a guest",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite requests with allichu and -man",
   "summary": "Allichu yanapawankikumanchu? means Could you please help me?, a polite request, while Yanapaway! is the plain command Please help me.",
   "body": [
    "The shortest request is a plain command: **Yanapaway!** (Please help me) and **Yanapawayku!** (Help us!). These are direct and brief, the kind of thing you say in an emergency or to a friend.",
    "A polite request adds **allichu** (please) and often turns the request into a question with **-man** and **-chu**: **Allichu yanapawankikumanchu?** (Could you please help me?) The same -man ... -chu question asks permission: **Yaykuymanchu?** (Can I come in?) and **Lluqsiymanchu?** (Can I leave?).",
    "You can also place allichu after a plain request to soften it: **Pisillata qoyamuway allichu.** (Please, just give me a little bit.) For a longer, more formal request the corpus gives **Tapuykuykimanchu? Allichu, allillanmanta rimaykuychis!** (Could you be so kind as to speak more slowly, please?), where **rimaykuychis** has the plural ending -chis.",
    "Between friends a greeting can be informal, as in **Allillanchu, Mike?** (How are you, Mike?), and with courtesy to a guest you say **Sulpayki, wasiykipi qurpachaytan munayman.** (Thank you, I'd like to stay in your house.). Choose the plain command with people you know well and allichu with -man questions with everyone else."
   ],
   "ex": [
    [
     "Yanapaway!",
     "Please help me."
    ],
    [
     "Allichu yanapawankikumanchu?",
     "Could you please help me?"
    ],
    [
     "Yaykuymanchu?",
     "Can I come in?"
    ],
    [
     "Pisillata qoyamuway allichu.",
     "Please, just give me a little bit."
    ],
    [
     "Tapuykuykimanchu? Allichu, allillanmanta rimaykuychis!",
     "Could you be so kind as to speak more slowly, please?"
    ],
    [
     "Sulpayki, wasiykipi qurpachaytan munayman.",
     "Thank you, I'd like to stay in your house."
    ]
   ],
   "drills": [
    [
     "Say in Quechua (plain command): Please help me.",
     [
      "Yanapaway!"
     ]
    ],
    [
     "Say in Quechua (polite request): Could you please help me?",
     [
      "Allichu yanapawankikumanchu?"
     ]
    ],
    [
     "Say in Quechua (asking permission): Can I come in?",
     [
      "Yaykuymanchu?"
     ]
    ],
    [
     "Say in Quechua (asking permission): Can I leave?",
     [
      "Lluqsiymanchu?"
     ]
    ],
    [
     "Say in Quechua (polite request): Please, just give me a little bit.",
     [
      "Pisillata qoyamuway allichu."
     ]
    ],
    [
     "Say in Quechua (formal request): Could you be so kind as to speak more slowly, please?",
     [
      "Tapuykuykimanchu? Allichu, allillanmanta rimaykuychis!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking politely",
   "lines": [
    [
     "A",
     "Yaykuymanchu?",
     "Can I come in?"
    ],
    [
     "B",
     "Rimaykullayki, John! Allillanchu?",
     "Hello, John! How are you?"
    ],
    [
     "A",
     "Sulpayki, wasiykipi qurpachaytan munayman.",
     "Thank you, I'd like to stay in your house."
    ],
    [
     "B",
     "Tapuykuykimanchu? Allichu, allillanmanta rimaykuychis!",
     "Could you be so kind as to speak more slowly, please?"
    ],
    [
     "A",
     "Pisillata qoyamuway allichu.",
     "Please, just give me a little bit."
    ],
    [
     "B",
     "Tupananchis.",
     "We will come together."
    ]
   ],
   "qs": [
    {
     "q": "Which word means please in this unit?",
     "a": [
      "allichu"
     ]
    },
    {
     "q": "What does the first speaker ask permission to do?",
     "a": [
      "to come in",
      "come in"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet a stranger on the street and need help. Ask the stranger politely whether they could help you.",
    "criteria": [
     "Uses allichu",
     "Turns the request into a -man ... -chu question",
     "Asks for help"
    ],
    "model": [
     "Allichu yanapawankikumanchu?",
     "Could you please help me?"
    ],
    "evidence": [
     "Allichu yanapawankikumanchu?",
     "Could you please help me?"
    ]
   },
   {
    "prompt": "A close friend of yours is about to fall in an emergency. Call out a brief plain command for help to your friend.",
    "criteria": [
     "Uses the plain command ending -way",
     "Does not use allichu",
     "Asks for help"
    ],
    "model": [
     "Yanapaway!",
     "Please help me."
    ],
    "evidence": [
     "Yanapaway!",
     "Please help me."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal and informal address: qan, qankuna and Tayta",
  "goal": "I can address one person or several with the right verb ending and use Tayta before a name as a mark of respect.",
  "can": [
   "I can address one person with -nki: Qan tusunki.",
   "I can address several people with -nkichis or -kichiq: Qankuna Tusunkichis.",
   "I can use Tayta before a name: Tayta Wayllaqawaqa karpintirus."
  ],
  "words": [
   [
    "qan",
    "you (one person)",
    "pron"
   ],
   [
    "qankuna",
    "you (several people)",
    "pron"
   ],
   [
    "tusunki",
    "you dance",
    "v"
   ],
   [
    "Tusunkichis",
    "you (all) dance",
    "v"
   ],
   [
    "kankichiq",
    "you (all) are",
    "v"
   ],
   [
    "hamunki",
    "you come",
    "v"
   ],
   [
    "karpintirus",
    "carpenter (reported)",
    "n"
   ],
   [
    "sutiyki",
    "your name",
    "n"
   ],
   [
    "maymanta",
    "from where",
    "adv"
   ],
   [
    "imamantataq",
    "from where, then?",
    "adv"
   ],
   [
    "mamayki",
    "your mother",
    "n"
   ],
   [
    "kankichu",
    "are you?",
    "v"
   ],
   [
    "wiraquchakunata",
    "the dignitaries (object)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Addressing one person, several people and showing respect",
   "summary": "Qan tusunki. speaks to one person (You dance.) while Qankuna Tusunkichis. speaks to several (You dance.).",
   "body": [
    "To address one person use **qan** and the ending **-nki**: **Qan tusunki.** (You dance.) and **Imamantataq hamunki?** (Where are you from?). The possessive for one person ends in **-yki**: **Imataq sutiyki?** (What is your name?) and **Maypitaq mamayki kashan?** (Where is your mother?).",
    "To address several people use **qankuna** and the plural ending **-nkichis** (or the variant **-nkichiq**): **Qankuna Tusunkichis.** (You dance.) and **Qankuna maymanta kankichiq?** (Where are you from?). The English glosses are the same, so the plural is only visible in the Quechua form.",
    "Respect is shown by a title before the name: **Tayta Wayllaqawaqa karpintirus.** (I've heard that Mr. Huayllacahua is a carpenter.) The word **wiraquchakunata** names dignitaries in a formal context, as in the sentence about hostels receiving visiting heads of state and other dignitaries.",
    "Use the -nki forms with one person you know, the -nkichis forms for a group, and a title such as **Tayta** with a name you wish to honour. A direct question to a stranger can also be softened with the -man question of the previous unit."
   ],
   "ex": [
    [
     "Qan tusunki.",
     "You dance."
    ],
    [
     "Qankuna Tusunkichis.",
     "You dance."
    ],
    [
     "Imamantataq hamunki?",
     "Where are you from?"
    ],
    [
     "Qankuna maymanta kankichiq?",
     "Where are you from?"
    ],
    [
     "Imataq sutiyki?",
     "What is your name?"
    ],
    [
     "Tayta Wayllaqawaqa karpintirus.",
     "I've heard that Mr. Huayllacahua is a carpenter."
    ]
   ],
   "drills": [
    [
     "Say in Quechua (to one person): You dance.",
     [
      "Qan tusunki."
     ]
    ],
    [
     "Say in Quechua (to several people): You dance.",
     [
      "Qankuna Tusunkichis."
     ]
    ],
    [
     "Say in Quechua (to one person): Where are you from?",
     [
      "Imamantataq hamunki?"
     ]
    ],
    [
     "Say in Quechua (to several people): Where are you from?",
     [
      "Qankuna maymanta kankichiq?"
     ]
    ],
    [
     "Say in Quechua: What is your name?",
     [
      "Imataq sutiyki?"
     ]
    ],
    [
     "Say in Quechua (with a title): I've heard that Mr. Huayllacahua is a carpenter.",
     [
      "Tayta Wayllaqawaqa karpintirus."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking where someone is from",
   "lines": [
    [
     "A",
     "Rimaykullayki, John! Allillanchu?",
     "Hello, John! How are you?"
    ],
    [
     "B",
     "Imataq sutiyki?",
     "What is your name?"
    ],
    [
     "A",
     "Imamantataq hamunki?",
     "Where are you from?"
    ],
    [
     "B",
     "Maypitaq mamayki kashan?",
     "Where is your mother?"
    ],
    [
     "A",
     "Qankuna maymanta kankichiq?",
     "Where are you from?"
    ],
    [
     "B",
     "Pitaq kankichu?",
     "Who are you?"
    ]
   ],
   "qs": [
    {
     "q": "Which line is addressed to several people?",
     "a": [
      "Qankuna maymanta kankichiq?",
      "the fifth line"
     ]
    },
    {
     "q": "Which ending marks your (one person) in sutiyki?",
     "a": [
      "-yki"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are telling a newcomer that a man you respect, Huayllacahua, is a carpenter. Show respect with a title before his name.",
    "criteria": [
     "Puts Tayta before the name",
     "Says he is a carpenter",
     "Uses the reported form of the statement"
    ],
    "model": [
     "Tayta Wayllaqawaqa karpintirus.",
     "I've heard that Mr. Huayllacahua is a carpenter."
    ],
    "evidence": [
     "Tayta Wayllaqawaqa karpintirus.",
     "I've heard that Mr. Huayllacahua is a carpenter."
    ]
   },
   {
    "prompt": "You are speaking with a classmate you know well and ask for the name of this one person.",
    "criteria": [
     "Uses the possessive -yki for one person",
     "Asks with imataq",
     "Asks for a name"
    ],
    "model": [
     "Imataq sutiyki?",
     "What is your name?"
    ],
    "evidence": [
     "Imataq sutiyki?",
     "What is your name?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: official statements and everyday talk",
  "goal": "I can recognise an official statement that names its source with nispa and a speech verb, and contrast it with everyday questions.",
  "can": [
   "I can report an official statement with nispa nimun, nispa nin and willakamunku.",
   "I can contrast it with everyday questions: Imataq sutiyki?",
   "I can read a short news-style text and name its sources."
  ],
  "words": [
   [
    "nispa",
    "saying, quoted as",
    "conj"
   ],
   [
    "nimun",
    "says",
    "v"
   ],
   [
    "willakamunku",
    "they report",
    "v"
   ],
   [
    "rimarirqan",
    "said, suggested",
    "v"
   ],
   [
    "allichakunqachu",
    "will not improve",
    "v"
   ],
   [
    "puririchiq",
    "head, one who runs",
    "n"
   ],
   [
    "huñunakunman",
    "to the union, gathering",
    "n"
   ],
   [
    "kuskichkanku",
    "they are investigating",
    "v"
   ],
   [
    "sasachakuytaqa",
    "the problem (topic)",
    "n"
   ],
   [
    "ninmi",
    "he says (certain)",
    "v"
   ],
   [
    "ukman",
    "to another, to someone else",
    "n"
   ],
   [
    "chiqayta",
    "a case, a bit",
    "n"
   ],
   [
    "ninkun",
    "they say",
    "v"
   ]
  ],
  "grammar": {
   "title": "Official and everyday register",
   "summary": "Arias qusqa pisi chiñi kuruq chiqayta, nispa nimun Ministro Presidencial Rodrigo Arias. names the speaker and quotes him, an official style, while Imataq sutiyki? is everyday talk.",
   "body": [
    "An official or news statement names who said it and closes the quotation with **nispa** and a speech verb: **Arias qusqa pisi chiñi kuruq chiqayta, nispa nimun Ministro Presidencial Rodrigo Arias.** (Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said.) and **Pittman rimarirqan manan hamuq siqikama imapas allichakunqachu nispa.** (Pittman suggested that conditions wouldn't improve until sometime next week.)",
    "The speech verb changes with the source: **willakamunku** (they report) in **La Marina nisqapi wallakuna estados Unidos suyumanta willakamunku chay sasachakuytaqa kuskichkanku nispa.** (The US Navy also said they were investigating the incident.), or **nin** in the Disney sentence. The name of the institution or person comes first, then the statement.",
    "Everyday speech has no such frame. It uses direct questions with -taq and the possessive -yki: **Imataq sutiyki?** (What is your name?) and **Maypitaq mamayki kashan?** (Where is your mother?). The speaker talks to the listener, not about a source.",
    "So choose the formal pattern when you report what an official body said, and the direct question pattern in conversation. The formal pattern also works for a rule: **Ima sanpa ruraypi kachkanki hinapas, Disney mana ninmi: boleto nisqakunaqa manan ukman qunapaqchu, nispa nin.** (While this is a very common activity, it is prohibited by Disney: the tickets are non-transferable.)"
   ],
   "ex": [
    [
     "Arias qusqa pisi chiñi kuruq chiqayta, nispa nimun Ministro Presidencial Rodrigo Arias.",
     "Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said."
    ],
    [
     "Pittman rimarirqan manan hamuq siqikama imapas allichakunqachu nispa.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "La Marina nisqapi wallakuna estados Unidos suyumanta willakamunku chay sasachakuytaqa kuskichkanku nispa.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "UA qatuy llamkay wasikuna puririchiq Albert Muchanga, Benin huñunakunman nispa.",
     "AU trade and industry commissioner Albert Muchanga announced Benin was to join."
    ],
    [
     "Imataq sutiyki?",
     "What is your name?"
    ],
    [
     "Maypitaq mamayki kashan?",
     "Where is your mother?"
    ]
   ],
   "drills": [
    [
     "Say in Quechua (official statement): Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said.",
     [
      "Arias qusqa pisi chiñi kuruq chiqayta, nispa nimun Ministro Presidencial Rodrigo Arias."
     ]
    ],
    [
     "Say in Quechua (official statement): Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "Pittman rimarirqan manan hamuq siqikama imapas allichakunqachu nispa."
     ]
    ],
    [
     "Say in Quechua (official statement): The US Navy also said they were investigating the incident.",
     [
      "La Marina nisqapi wallakuna estados Unidos suyumanta willakamunku chay sasachakuytaqa kuskichkanku nispa."
     ]
    ],
    [
     "Say in Quechua (official statement): AU trade and industry commissioner Albert Muchanga announced Benin was to join.",
     [
      "UA qatuy llamkay wasikuna puririchiq Albert Muchanga, Benin huñunakunman nispa."
     ]
    ],
    [
     "Say in Quechua (everyday question): What is your name?",
     [
      "Imataq sutiyki?"
     ]
    ],
    [
     "Say in Quechua (everyday question): Where is your mother?",
     [
      "Maypitaq mamayki kashan?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A statement and a question",
   "lines": [
    [
     "A",
     "Pittman rimarirqan manan hamuq siqikama imapas allichakunqachu nispa.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "B",
     "Arias qusqa pisi chiñi kuruq chiqayta, nispa nimun Ministro Presidencial Rodrigo Arias.",
     "Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said."
    ],
    [
     "A",
     "La Marina nisqapi wallakuna estados Unidos suyumanta willakamunku chay sasachakuytaqa kuskichkanku nispa.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "B",
     "Imataq sutiyki?",
     "What is your name?"
    ],
    [
     "A",
     "Maypitaq mamayki kashan?",
     "Where is your mother?"
    ],
    [
     "B",
     "Pitaq kankichu?",
     "Who are you?"
    ]
   ],
   "qs": [
    {
     "q": "Which word closes the quoted statement in the first line?",
     "a": [
      "nispa"
     ]
    },
    {
     "q": "Which lines are everyday questions?",
     "a": [
      "the last three",
      "lines 4 to 6"
     ]
    }
   ]
  },
  "text": {
   "title": "News and rules",
   "kind": "Article",
   "paras": [
    [
     "Pittman rimarirqan manan hamuq siqikama imapas allichakunqachu nispa. Arias qusqa pisi chiñi kuruq chiqayta, nispa nimun Ministro Presidencial Rodrigo Arias.",
     "Pittman suggested that conditions wouldn't improve until sometime next week. Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said."
    ],
    [
     "La Marina nisqapi wallakuna estados Unidos suyumanta willakamunku chay sasachakuytaqa kuskichkanku nispa. UA qatuy llamkay wasikuna puririchiq Albert Muchanga, Benin huñunakunman nispa.",
     "The US Navy also said they were investigating the incident. AU trade and industry commissioner Albert Muchanga announced Benin was to join."
    ],
    [
     "Ima sanpa ruraypi kachkanki hinapas, Disney mana ninmi: boleto nisqakunaqa manan ukman qunapaqchu, nispa nin. Chunka pisqayuq kay rumikuna, ninkun palaq quyllurmantan nispa qayna anta situwa killamanta.",
     "While this is a very common activity, it is prohibited by Disney: the tickets are non-transferable. Fifteen of these rocks are attributed to the meteorite shower last July."
    ]
   ],
   "qs": [
    {
     "q": "Who suggested that conditions would not improve?",
     "a": [
      "Pittman"
     ]
    },
    {
     "q": "Who prohibits the transfer of tickets?",
     "a": [
      "Disney"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news item reporting that the US Navy said it was investigating the incident. Use the official reporting frame with nispa.",
    "criteria": [
     "Names the source first",
     "Closes the quotation with nispa",
     "Uses a speech verb for the report"
    ],
    "model": [
     "La Marina nisqapi wallakuna estados Unidos suyumanta willakamunku chay sasachakuytaqa kuskichkanku nispa.",
     "The US Navy also said they were investigating the incident."
    ],
    "evidence": [
     "La Marina nisqapi wallakuna estados Unidos suyumanta willakamunku chay sasachakuytaqa kuskichkanku nispa.",
     "The US Navy also said they were investigating the incident."
    ]
   },
   {
    "prompt": "You are chatting with a friend and want to ask where the friend's mother is, in everyday talk.",
    "criteria": [
     "Uses a direct question with -taq",
     "Uses the possessive -yki",
     "Asks where"
    ],
    "model": [
     "Maypitaq mamayki kashan?",
     "Where is your mother?"
    ],
    "evidence": [
     "Maypitaq mamayki kashan?",
     "Where is your mother?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures: yaqa, kuraq and kuti",
  "goal": "I can report numbers precisely, saying about, more than, how many times and what percent.",
  "can": [
   "I can give an approximate number with yaqa or yaqapas.",
   "I can say more than with kuraq and a multiple with kuti.",
   "I can write a short factual report with a model answer."
  ],
  "words": [
   [
    "yaqa",
    "about, nearly",
    "adv"
   ],
   [
    "yaqapas",
    "about, approximately",
    "adv"
   ],
   [
    "kuraq",
    "more than",
    "adj"
   ],
   [
    "pachak",
    "hundred, percent",
    "num"
   ],
   [
    "llaqtayuqkuna",
    "residents",
    "n"
   ],
   [
    "apasqa",
    "taken away, evacuated",
    "adj"
   ],
   [
    "hapisqakuna",
    "arrested people",
    "n"
   ],
   [
    "qispichisqa",
    "released",
    "adj"
   ],
   [
    "llallirusqa",
    "came out ahead",
    "v"
   ],
   [
    "millaspin",
    "in miles",
    "n"
   ],
   [
    "kanchaynin",
    "its light",
    "n"
   ],
   [
    "chayasqanta",
    "that it reached",
    "v"
   ],
   [
    "qurip",
    "of gold",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise description of figures",
   "summary": "Chay pachapi, chay kitimanta yaqa 100 llaqtayuqkuna apasqa karanku. means At the time, nearly 100 residents were evacuated.",
   "body": [
    "An approximate figure is marked by **yaqa** or **yaqapas** before the number: **Chay pachapi, chay kitimanta yaqa 100 llaqtayuqkuna apasqa karanku.** (At the time, nearly 100 residents were evacuated.) and **Tormentaqa yaqapas 3.000 millaspin Miami Floridamanta rikuchikuchkan, yaqapas 40 mph (64 kph) wayrayuqmi kachkan.** (The storm, located approximately 3,000 miles from Miami, Florida, has maximum sustained winds of 40 mph (64 kph).)",
    "More than a number uses **kuraq**: **Kay 3 killa qipamanta, yaqa kuraq 80 hapisqakuna qispichisqa karqanku recerva central nisqamanta, mana allin tunpasqa kasqankupi.** (In the last 3 months, over 80 arrestees were released from the Central Booking facility without being formally charged.)",
    "A multiple uses **kuti** after the number, with kuraq for the comparison: **chunka kuti kuraq qurip chaninmanta** means about ten times more than the cost of gold, in **Rumikunaqa kay pachapi imaymana taqan, qatukuntaqmi 11, 000 inallataq 22, 500 dólar nisqaman, chunka kuti kuraq qurip chaninmanta.**",
    "A share is written with a number and **pachak**: **Ñawpaq Umalliqninqa Estados Unidospi iskayñiqipi 32 pachak pachakwan llallirusqa.** (Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent.) A percent sign can stand in for it: **Encelado nisqankus ... yaqa 90% intipa kanchaynin chayasqanta.**"
   ],
   "ex": [
    [
     "Chay pachapi, chay kitimanta yaqa 100 llaqtayuqkuna apasqa karanku.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "Tormentaqa yaqapas 3.000 millaspin Miami Floridamanta rikuchikuchkan, yaqapas 40 mph (64 kph) wayrayuqmi kachkan.",
     "The storm, located approximately 3,000 miles from Miami, Florida, has maximum sustained winds of 40 mph (64 kph)."
    ],
    [
     "Kay 3 killa qipamanta, yaqa kuraq 80 hapisqakuna qispichisqa karqanku recerva central nisqamanta, mana allin tunpasqa kasqankupi.",
     "In the last 3 months, over 80 arrestees were released from the Central Booking facility without being formally charged."
    ],
    [
     "Rumikunaqa kay pachapi imaymana taqan, qatukuntaqmi 11, 000 inallataq 22, 500 dólar nisqaman, chunka kuti kuraq qurip chaninmanta.",
     "Some of the rocks, which are very rare on Earth, are being sold from US$11,000 to $22,500 per ounce, which is about ten times more than the cost of gold."
    ],
    [
     "Ñawpaq Umalliqninqa Estados Unidospi iskayñiqipi 32 pachak pachakwan llallirusqa.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "Encelado nisqankus ancha kanchariqnin intipa muyuqninpi, kancharispa yaqa 90% intipa kanchaynin chayasqanta.",
     "Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it."
    ]
   ],
   "drills": [
    [
     "Say in Quechua: At the time, nearly 100 residents were evacuated from the area.",
     [
      "Chay pachapi, chay kitimanta yaqa 100 llaqtayuqkuna apasqa karanku."
     ]
    ],
    [
     "Say in Quechua: The storm, located approximately 3,000 miles from Miami, Florida, has maximum sustained winds of 40 mph (64 kph).",
     [
      "Tormentaqa yaqapas 3.000 millaspin Miami Floridamanta rikuchikuchkan, yaqapas 40 mph (64 kph) wayrayuqmi kachkan."
     ]
    ],
    [
     "Say in Quechua: In the last 3 months, over 80 arrestees were released from the Central Booking facility without being formally charged.",
     [
      "Kay 3 killa qipamanta, yaqa kuraq 80 hapisqakuna qispichisqa karqanku recerva central nisqamanta, mana allin tunpasqa kasqankupi."
     ]
    ],
    [
     "Say in Quechua: Some of the rocks, which are very rare on Earth, are being sold from US$11,000 to $22,500 per ounce, which is about ten times more than the cost of gold.",
     [
      "Rumikunaqa kay pachapi imaymana taqan, qatukuntaqmi 11, 000 inallataq 22, 500 dólar nisqaman, chunka kuti kuraq qurip chaninmanta."
     ]
    ],
    [
     "Say in Quechua: Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent.",
     [
      "Ñawpaq Umalliqninqa Estados Unidospi iskayñiqipi 32 pachak pachakwan llallirusqa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading out the figures",
   "lines": [
    [
     "A",
     "Chay pachapi, chay kitimanta yaqa 100 llaqtayuqkuna apasqa karanku.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "B",
     "Kay 3 killa qipamanta, yaqa kuraq 80 hapisqakuna qispichisqa karqanku recerva central nisqamanta, mana allin tunpasqa kasqankupi.",
     "In the last 3 months, over 80 arrestees were released from the Central Booking facility without being formally charged."
    ],
    [
     "A",
     "Rumikunaqa kay pachapi imaymana taqan, qatukuntaqmi 11, 000 inallataq 22, 500 dólar nisqaman, chunka kuti kuraq qurip chaninmanta.",
     "Some of the rocks, which are very rare on Earth, are being sold from US$11,000 to $22,500 per ounce, which is about ten times more than the cost of gold."
    ],
    [
     "B",
     "Ñawpaq Umalliqninqa Estados Unidospi iskayñiqipi 32 pachak pachakwan llallirusqa.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "A",
     "Encelado nisqankus ancha kanchariqnin intipa muyuqninpi, kancharispa yaqa 90% intipa kanchaynin chayasqanta.",
     "Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it."
    ],
    [
     "B",
     "Tormentaqa yaqapas 3.000 millaspin Miami Floridamanta rikuchikuchkan, yaqapas 40 mph (64 kph) wayrayuqmi kachkan.",
     "The storm, located approximately 3,000 miles from Miami, Florida, has maximum sustained winds of 40 mph (64 kph)."
    ]
   ],
   "qs": [
    {
     "q": "Which word marks an approximate number in the first line?",
     "a": [
      "yaqa",
      "about"
     ]
    },
    {
     "q": "Which word means a multiple in the third line?",
     "a": [
      "kuti",
      "times"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Chay pachapi, chay kitimanta yaqa 100 llaqtayuqkuna apasqa karanku. Kay 3 killa qipamanta, yaqa kuraq 80 hapisqakuna qispichisqa karqanku recerva central nisqamanta, mana allin tunpasqa kasqankupi.",
     "At the time, nearly 100 residents were evacuated from the area. In the last 3 months, over 80 arrestees were released from the Central Booking facility without being formally charged."
    ],
    [
     "Rumikunaqa kay pachapi imaymana taqan, qatukuntaqmi 11, 000 inallataq 22, 500 dólar nisqaman, chunka kuti kuraq qurip chaninmanta. Ñawpaq Umalliqninqa Estados Unidospi iskayñiqipi 32 pachak pachakwan llallirusqa.",
     "Some of the rocks, which are very rare on Earth, are being sold from US$11,000 to $22,500 per ounce, which is about ten times more than the cost of gold. Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "Encelado nisqankus ancha kanchariqnin intipa muyuqninpi, kancharispa yaqa 90% intipa kanchaynin chayasqanta. Tormentaqa yaqapas 3.000 millaspin Miami Floridamanta rikuchikuchkan, yaqapas 40 mph (64 kph) wayrayuqmi kachkan.",
     "Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it. The storm, located approximately 3,000 miles from Miami, Florida, has maximum sustained winds of 40 mph (64 kph)."
    ]
   ],
   "qs": [
    {
     "q": "How many residents were evacuated?",
     "a": [
      "nearly 100",
      "100"
     ]
    },
    {
     "q": "How far from Miami was the storm?",
     "a": [
      "approximately 3,000 miles",
      "3,000 miles"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual report of four to five sentences in Quechua that gives figures: an approximate number with yaqa, a number over a limit with kuraq, a multiple with kuti and a share with pachak. Use only the patterns practised in this unit.",
   "sub": "A good answer states each number with its marker and says who or what the number describes.",
   "use": [
    "yaqa",
    "kuraq"
   ],
   "model": [
    "Chay pachapi, chay kitimanta yaqa 100 llaqtayuqkuna apasqa karanku. Kay 3 killa qipamanta, yaqa kuraq 80 hapisqakuna qispichisqa karqanku recerva central nisqamanta, mana allin tunpasqa kasqankupi. Rumikunaqa kay pachapi imaymana taqan, qatukuntaqmi 11, 000 inallataq 22, 500 dólar nisqaman, chunka kuti kuraq qurip chaninmanta. Ñawpaq Umalliqninqa Estados Unidospi iskayñiqipi 32 pachak pachakwan llallirusqa. Tormentaqa yaqapas 3.000 millaspin Miami Floridamanta rikuchikuchkan, yaqapas 40 mph (64 kph) wayrayuqmi kachkan.",
    "The model gives an approximate number, a limit, a multiple and a share in five attested sentences."
   ]
  }
 }
]);
