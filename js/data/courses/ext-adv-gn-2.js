import { advBlock } from './_adv.js';

// Guarani B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GN_2 = advBlock('gn', 42, [
 {
  "level": "B1",
  "title": "Addressing one person or several: e- and pe-",
  "goal": "Address one person or a group correctly when you give a command or say what someone must do.",
  "can": [
   "I can tell one person Ehendúke añe'ẽvo and several people Pehendúke añe'ẽvo.",
   "I can say what one person has to do with Rehendu arã and Rehendu va'erã.",
   "I can say I know you need to do it with Aikuaa rejapo va'erãha upéva."
  ],
  "words": [
   [
    "ehendúke",
    "listen! (to one person)",
    "v"
   ],
   [
    "pehendúke",
    "listen! (to several people)",
    "v"
   ],
   [
    "añe'ẽvo",
    "while I talk",
    "v"
   ],
   [
    "rehendu",
    "you listen",
    "v"
   ],
   [
    "arã",
    "must (you have to)",
    "particle"
   ],
   [
    "rejapo",
    "you do, you make",
    "v"
   ],
   [
    "nde",
    "you (one person)",
    "pron"
   ],
   [
    "-ha",
    "that (linking a reported clause)",
    "particle"
   ],
   [
    "rehendu va'erã",
    "you have to listen",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "One person or several: e- and pe-, re- and nde",
   "summary": "Say Ehendúke añe'ẽvo to one person and Pehendúke añe'ẽvo to several (Listen while I talk).",
   "body": [
    "Guarani has no separate polite word for you: the documented feature is no politeness distinction in pronouns. You choose the form by how many people you speak to. To one person the command begins with **e-**: **Ehendúke añe'ẽvo** (listen while I talk).",
    "To several people the command begins with **pe-**, the prefix of you (many) that you learned with the verb prefixes: **Pehendúke añe'ẽvo**. The English gloss is the same, because English has one word for you.",
    "In statements about one person the prefix is **re-**: **Rehendu arã** and **Rehendu va'erã** both mean you have to listen. The two obligation words **arã** and **va'erã** give the same meaning here.",
    "The pronoun **nde** is optional. **Che aikuaa nde rejapo va'erãha upéva** and **Aikuaa rejapo va'erãha upéva** both say I know you need to do that; the second leaves out **che** and **nde** because the verb prefixes show who is meant. Being polite in Guarani also means softening a command, as you learned in the polite-requests unit."
   ],
   "ex": [
    [
     "Ehendúke añe'ẽvo.",
     "Listen while I talk."
    ],
    [
     "Pehendúke añe'ẽvo.",
     "Listen while I talk."
    ],
    [
     "Rehendu arã.",
     "You have to listen."
    ],
    [
     "Rehendu va'erã.",
     "You have to listen."
    ],
    [
     "Che aikuaa nde rejapo va'erãha upéva.",
     "I know you need to do that."
    ],
    [
     "Aikuaa rejapo va'erãha upéva.",
     "I know you need to do that."
    ]
   ],
   "drills": [
    [
     "Say in Guarani to one person: Listen while I talk.",
     [
      "Ehendúke añe'ẽvo."
     ]
    ],
    [
     "Say in Guarani to several people: Listen while I talk.",
     [
      "Pehendúke añe'ẽvo."
     ]
    ],
    [
     "Say in Guarani with arã: You have to listen.",
     [
      "Rehendu arã."
     ]
    ],
    [
     "Say in Guarani with va'erã: You have to listen.",
     [
      "Rehendu va'erã."
     ]
    ],
    [
     "Say in Guarani, with the pronoun nde: I know you need to do that.",
     [
      "Che aikuaa nde rejapo va'erãha upéva."
     ]
    ],
    [
     "Say in Guarani, without che and nde: I know you need to do that.",
     [
      "Aikuaa rejapo va'erãha upéva."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Listening to one or many",
   "lines": [
    [
     "A",
     "Pehendúke añe'ẽvo.",
     "Listen while I talk."
    ],
    [
     "B",
     "Rehendu va'erã.",
     "You have to listen."
    ],
    [
     "A",
     "Aikuaa rejapo va'erãha upéva.",
     "I know you need to do that."
    ],
    [
     "B",
     "Che aikuaa nde rejapo va'erãha upéva.",
     "I know you need to do that."
    ],
    [
     "A",
     "Ehendúke añe'ẽvo.",
     "Listen while I talk."
    ],
    [
     "B",
     "Rehendu arã.",
     "You have to listen."
    ]
   ],
   "qs": [
    {
     "q": "What does speaker A ask the group to do?",
     "a": [
      "Listen while A talks",
      "listen"
     ]
    },
    {
     "q": "What does B say A has to do in the last line?",
     "a": [
      "Listen",
      "you have to listen"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite register: requests and titles with -mi, -kena and karai",
  "goal": "Make a request or address someone politely, with a softened command or a title.",
  "can": [
   "I can soften a command with -mi and -kena: Ehendumíkena!",
   "I can add please with ikatúrõ or ikatumína.",
   "I can address someone with the title karai."
  ],
  "words": [
   [
    "ehendumi",
    "listen (softened)",
    "v"
   ],
   [
    "ehendumíkena",
    "please listen",
    "v"
   ],
   [
    "eme'ẽmíkena",
    "please give",
    "v"
   ],
   [
    "karai",
    "Mr, gentleman",
    "n"
   ],
   [
    "maitei",
    "hello",
    "phrase"
   ],
   [
    "ha'umirã",
    "something to eat",
    "n"
   ],
   [
    "ejapomíkena",
    "please do",
    "v"
   ],
   [
    "víno",
    "wine",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite register: -mi, -kena and karai",
   "summary": "Say Ehendumíkena! (Please listen!) to make a polite request.",
   "body": [
    "A bare command is softened by the ending **-mi** and made more courteous with **-kena**: **Ehendumíkena!** and **Ejapomíkena pya'e** are both glossed with please. The same verb appears with only **-mi** in **Ehendumi, ikatúrõ** (listen, please), where the separate word **ikatúrõ** carries the please.",
    "A request can end with a please-word instead of changing the verb: **Víno pytã, ikatumína** (red wine, please) uses **ikatumína**. For several people the command starts with **pe-**: **Pehendumíkena!**",
    "A request for something uses **chéve** (to me): **Eme'ẽmíkena chéve che ha'umirã** (please give me something to drink).",
    "People are addressed with the title **karai**: **Maitei, oĩpa Karai Freeman?** (hello, is Mr Freeman in?) puts it before the name, and **Ehendumi, karai** (listen, gentlemen) uses it alone to address men politely."
   ],
   "ex": [
    [
     "Ehendumi, ikatúrõ.",
     "Listen, please."
    ],
    [
     "Ehendumíkena!",
     "Please listen!"
    ],
    [
     "Pehendumíkena!",
     "Please listen!"
    ],
    [
     "Eme'ẽmíkena chéve che ha'umirã.",
     "Please give me something to drink."
    ],
    [
     "Maitei, oĩpa Karai Freeman?",
     "Hello, is Mr Freeman in?"
    ],
    [
     "Ehendumi, karai.",
     "Listen, gentlemen."
    ]
   ],
   "drills": [
    [
     "Say in Guarani: Please listen! (to one person)",
     [
      "Ehendumíkena!"
     ]
    ],
    [
     "Say in Guarani: Please listen! (to several people)",
     [
      "Pehendumíkena!"
     ]
    ],
    [
     "Say in Guarani: Please give me something to drink.",
     [
      "Eme'ẽmíkena chéve che ha'umirã."
     ]
    ],
    [
     "Say in Guarani: Hello, is Mr Freeman in?",
     [
      "Maitei, oĩpa Karai Freeman?"
     ]
    ],
    [
     "Say in Guarani: Red wine, please.",
     [
      "Víno pytã, ikatumína."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Polite requests",
   "lines": [
    [
     "A",
     "Maitei, oĩpa Karai Freeman?",
     "Hello, is Mr Freeman in?"
    ],
    [
     "B",
     "Ehendumi, ikatúrõ.",
     "Listen, please."
    ],
    [
     "A",
     "Víno pytã, ikatumína.",
     "Red wine, please."
    ],
    [
     "B",
     "Eme'ẽmíkena chéve che ha'umirã.",
     "Please give me something to drink."
    ],
    [
     "A",
     "Ejapomíkena pya'e.",
     "Please do it quickly."
    ],
    [
     "B",
     "Ehendumi, karai.",
     "Listen, gentlemen."
    ]
   ],
   "qs": [
    {
     "q": "Who does speaker A ask for?",
     "a": [
      "Mr Freeman"
     ]
    },
    {
     "q": "What drink is ordered?",
     "a": [
      "Red wine"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a guest in someone's home and are thirsty. Politely ask your host to give you something to drink.",
    "criteria": [
     "Uses the polite ending -mi plus -kena on the command",
     "Includes chéve (to me) to say who receives",
     "Asks for something to drink"
    ],
    "model": [
     "Eme'ẽmíkena chéve che ha'umirã.",
     "Please give me something to drink."
    ],
    "evidence": [
     "Eme'ẽmíkena chéve che ha'umirã.",
     "Please give me something to drink."
    ]
   },
   {
    "prompt": "You are at a front door and want to ask whether a visitor's host, a man you do not know, is in. Greet politely and ask for him by his title and name, Freeman.",
    "criteria": [
     "Greets with Maitei",
     "Uses the title Karai before the name",
     "Asks whether he is in with oĩpa"
    ],
    "model": [
     "Maitei, oĩpa Karai Freeman?",
     "Hello, is Mr Freeman in?"
    ],
    "evidence": [
     "Maitei, oĩpa Karai Freeman?",
     "Hello, is Mr Freeman in?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: news style with -háicha",
  "goal": "Read and use the formal reporting style of news and academic writing.",
  "can": [
   "I can report what the press says with Marandu he'iháicha and Oñemomaranduháicha.",
   "I can say this is called with Kóva héra.",
   "I can use the impersonal passive in formal sentences such as Oñemi umi kuatia ñongatupyre."
  ],
  "words": [
   [
    "marandu",
    "news, report",
    "n"
   ],
   [
    "he'iháicha",
    "as it says, according to",
    "conj"
   ],
   [
    "oñemomaranduháicha",
    "reportedly",
    "adv"
   ],
   [
    "kóva",
    "this",
    "pron"
   ],
   [
    "héra",
    "is called (its name)",
    "v"
   ],
   [
    "ojesareko",
    "was studied",
    "v"
   ],
   [
    "oñemi",
    "was hidden",
    "v"
   ],
   [
    "ñongatupyre",
    "classified, kept",
    "adj"
   ],
   [
    "presidente",
    "president",
    "n"
   ],
   [
    "hóga",
    "his or her house",
    "n"
   ],
   [
    "oĩporã",
    "is well",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal register: -háicha, héra and the impersonal",
   "summary": "Say Marandu he'iháicha … (According to the news …).",
   "body": [
    "In everyday speech you report with **he'i** (says, said), as in **Tom he'i chéve aguapy arã** (Tom told me to sit down). News and formal writing add **-háicha** (as, according to): **Marandu he'iháicha, ova aja peteĩ tren-gui ambuépe Boston-pe, pe prisionero ojepokuáva ojerure peteĩ cigarrillo Bogart-pe** (while changing trains in Boston, the handcuffed prisoner reportedly asked Bogart for a cigarette).",
    "The same ending gives **Oñemomaranduháicha, Llóys oma'ẽvévo ohóvo Davis rehe…** (reportedly, the more Lloyd watched Davis…). Both sentences have the glosses reportedly or according to, which mark the report as a second-hand source.",
    "A name is introduced with **héra**: **Kóva héra performance art** (this is called performance art). A study is reported with the passive **ojesareko**: **Kóva rehe ojesareko kuri Jacob L. Moreno** (this was studied by Jacob L. Moreno). A fact with no doer uses **oñe-/oñemi**: **Oñemi umi kuatia ñongatupyre** (the classified documents were hidden).",
    "An official statement about a person is plain and short: **Presidente oĩporã, jepéramo upeícha opytáta oñemoha’eño hóga** (the president is stable, though he will be isolated at home). Use these forms for news, reports and academic writing, and **he'i** for speech."
   ],
   "ex": [
    [
     "Marandu he'iháicha, ova aja peteĩ tren-gui ambuépe Boston-pe, pe prisionero ojepokuáva ojerure peteĩ cigarrillo Bogart-pe.",
     "While changing trains in Boston, the handcuffed prisoner reportedly asked Bogart for a cigarette."
    ],
    [
     "Oñemomaranduháicha, Llóys oma'ẽvévo ohóvo Davis rehe, oguerohoryve avei ohóvo",
     "Reportedly, the more Lloyd watched Davis the more he liked her."
    ],
    [
     "Kóva rehe ojesareko kuri Jacob L. Moreno.",
     "This was studied by Jacob L. Moreno."
    ],
    [
     "Kóva héra performance art.",
     "This is called Performance art."
    ],
    [
     "Oñemi umi kuatia ñongatupyre.",
     "The classified documents were hidden."
    ],
    [
     "Presidente oĩporã, jepéramo upeícha opytáta oñemoha’eño hóga ko’ã ára oúvape.",
     "The president's condition is stable, though he will be isolated at home for several days."
    ]
   ],
   "drills": [
    [
     "Say in Guarani: While changing trains in Boston, the handcuffed prisoner reportedly asked Bogart for a cigarette.",
     [
      "Marandu he'iháicha, ova aja peteĩ tren-gui ambuépe Boston-pe, pe prisionero ojepokuáva ojerure peteĩ cigarrillo Bogart-pe."
     ]
    ],
    [
     "Say in Guarani: This was studied by Jacob L. Moreno.",
     [
      "Kóva rehe ojesareko kuri Jacob L. Moreno."
     ]
    ],
    [
     "Say in Guarani: This is called Performance art.",
     [
      "Kóva héra performance art."
     ]
    ],
    [
     "Say in Guarani: The classified documents were hidden.",
     [
      "Oñemi umi kuatia ñongatupyre."
     ]
    ],
    [
     "Say in Guarani: The president's condition is stable, though he will be isolated at home for several days.",
     [
      "Presidente oĩporã, jepéramo upeícha opytáta oñemoha’eño hóga ko’ã ára oúvape."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The news",
   "lines": [
    [
     "A",
     "Marandu he'iháicha, ova aja peteĩ tren-gui ambuépe Boston-pe, pe prisionero ojepokuáva ojerure peteĩ cigarrillo Bogart-pe.",
     "While changing trains in Boston, the handcuffed prisoner reportedly asked Bogart for a cigarette."
    ],
    [
     "B",
     "Kóva héra performance art.",
     "This is called Performance art."
    ],
    [
     "A",
     "Kóva rehe ojesareko kuri Jacob L. Moreno.",
     "This was studied by Jacob L. Moreno."
    ],
    [
     "B",
     "Oñemi umi kuatia ñongatupyre.",
     "The classified documents were hidden."
    ],
    [
     "A",
     "Oñemomaranduháicha, Llóys oma'ẽvévo ohóvo Davis rehe, oguerohoryve avei ohóvo",
     "Reportedly, the more Lloyd watched Davis the more he liked her."
    ],
    [
     "B",
     "Presidente oĩporã, jepéramo upeícha opytáta oñemoha’eño hóga ko’ã ára oúvape.",
     "The president's condition is stable, though he will be isolated at home for several days."
    ]
   ],
   "qs": [
    {
     "q": "What was hidden?",
     "a": [
      "The classified documents",
      "the documents"
     ]
    },
    {
     "q": "Who studied this?",
     "a": [
      "Jacob L. Moreno",
      "Moreno"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news item and want to say that, according to the news, a handcuffed prisoner asked someone for a cigarette on a train. Report it in news style.",
    "criteria": [
     "Uses Marandu he'iháicha to mark the second-hand source",
     "Does not use the spoken he'i alone",
     "Reports the prisoner asking for a cigarette"
    ],
    "model": [
     "Marandu he'iháicha, ova aja peteĩ tren-gui ambuépe Boston-pe, pe prisionero ojepokuáva ojerure peteĩ cigarrillo Bogart-pe.",
     "While changing trains in Boston, the handcuffed prisoner reportedly asked Bogart for a cigarette."
    ],
    "evidence": [
     "Marandu he'iháicha, ova aja peteĩ tren-gui ambuépe Boston-pe, pe prisionero ojepokuáva ojerure peteĩ cigarrillo Bogart-pe.",
     "While changing trains in Boston, the handcuffed prisoner reportedly asked Bogart for a cigarette."
    ]
   },
   {
    "prompt": "In an academic report, state that a study of this topic was carried out by Jacob L. Moreno, using the impersonal written style rather than speech.",
    "criteria": [
     "Uses the passive ojesareko",
     "Names Jacob L. Moreno as the researcher",
     "Uses kuri to place it in the past"
    ],
    "model": [
     "Kóva rehe ojesareko kuri Jacob L. Moreno.",
     "This was studied by Jacob L. Moreno."
    ],
    "evidence": [
     "Kóva rehe ojesareko kuri Jacob L. Moreno.",
     "This was studied by Jacob L. Moreno."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Summarising and paraphrasing: ambueháicha, ipahaitépe, upéicha",
  "goal": "Rephrase, add a point, close and summarise a text with the right signposts.",
  "can": [
   "I can rephrase with Ambueháicha.",
   "I can close a text with Ipahaitépe and summarise with Upéicha.",
   "I can add a point with Avei."
  ],
  "words": [
   [
    "ambueháicha",
    "in other words",
    "adv"
   ],
   [
    "ipahaitépe",
    "finally",
    "adv"
   ],
   [
    "upéicha",
    "thus, in short",
    "adv"
   ],
   [
    "pragmática",
    "pragmatics",
    "n"
   ],
   [
    "ombojoaju",
    "links, joins",
    "v"
   ],
   [
    "jejapo",
    "action, doing",
    "n"
   ],
   [
    "ipahapegua",
    "the latter",
    "adj"
   ],
   [
    "mba'eguasu",
    "important thing",
    "n"
   ],
   [
    "jehupytyrã",
    "goal",
    "n"
   ],
   [
    "estructura",
    "structure",
    "n"
   ]
  ],
  "grammar": {
   "title": "Summarising: ambueháicha, ipahaitépe and upéicha",
   "summary": "Say Ambueháicha, pragmática ombojoaju lenguaje jejapo rehe (In other words, pragmatics link language to action).",
   "body": [
    "To say the same thing in other words begin with **Ambueháicha** (in other words): **Ambueháicha, pragmática ombojoaju lenguaje jejapo rehe** (in other words, pragmatics link language to action).",
    "To close a point use **Ipahaitépe** (finally): **Ipahaitépe, ojejuhuva'ekue ambue protista-kuéra ndoguerekóiva mitocondria** (finally, some protists lacking mitochondria were discovered) and **Ipahaitépe, ko ipahapegua mba'eguasu hína oñeikumby hag̃ua arapy estructura tuichaháicha** (finally, the latter is important for the understanding of the large-scale structure of the cosmos). The time word **hasypeve** also means finally: **Hasypeve Gladys ohupyty peteĩ papel secundario**.",
    "To sum up use **Upéicha** (in short, thus): **Upéicha, ne mba'yrumýi jeiporu hína oikoite ojejapo ojeho haguã viaje-pe tapére…** (in short, using your car is a great way to take a road trip). To add one more point use **Avei**: **Avei, umi aty oguerekóva jehupytyrã rendimineto yvate heta mba'e ohupyty raka'e hikuái** (furthermore, groups with high performance goals were extremely productive)."
   ],
   "ex": [
    [
     "Ambueháicha, pragmática ombojoaju lenguaje jejapo rehe.",
     "In other words, pragmatics link language to action."
    ],
    [
     "Ipahaitépe, ojejuhuva'ekue ambue protista-kuéra ndoguerekóiva mitocondria.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "Hasypeve Gladys ohupyty peteĩ papel secundario peteĩ tembiapópe Broadway-pe 1907 arýpe, hérava'ekue The Warrens of Virginia.",
     "Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia."
    ],
    [
     "Upéicha, ne mba'yrumýi jeiporu hína oikoite ojejapo ojeho haguã viaje-pe tapére, katu ndojejapói jepi upéva peteĩ camping apóramo.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "Ipahaitépe, ko ipahapegua mba'eguasu hína oñeikumby hag̃ua arapy estructura tuichaháicha.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "Avei, umi aty oguerekóva jehupytyrã rendimineto yvate heta mba'e ohupyty raka'e hikuái.",
     "Furthermore, groups with high performance goals were extremely productive."
    ]
   ],
   "drills": [
    [
     "Say in Guarani: In other words, pragmatics link language to action.",
     [
      "Ambueháicha, pragmática ombojoaju lenguaje jejapo rehe."
     ]
    ],
    [
     "Say in Guarani: Finally, some protists lacking mitochondria were discovered.",
     [
      "Ipahaitépe, ojejuhuva'ekue ambue protista-kuéra ndoguerekóiva mitocondria."
     ]
    ],
    [
     "Say in Guarani: Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia.",
     [
      "Hasypeve Gladys ohupyty peteĩ papel secundario peteĩ tembiapópe Broadway-pe 1907 arýpe, hérava'ekue The Warrens of Virginia."
     ]
    ],
    [
     "Say in Guarani: Furthermore, groups with high performance goals were extremely productive.",
     [
      "Avei, umi aty oguerekóva jehupytyrã rendimineto yvate heta mba'e ohupyty raka'e hikuái."
     ]
    ],
    [
     "Say in Guarani: Finally, the latter is important for the understanding of the large-scale structure of the cosmos.",
     [
      "Ipahaitépe, ko ipahapegua mba'eguasu hína oñeikumby hag̃ua arapy estructura tuichaháicha."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Summary",
   "lines": [
    [
     "A",
     "Ambueháicha, pragmática ombojoaju lenguaje jejapo rehe.",
     "In other words, pragmatics link language to action."
    ],
    [
     "B",
     "Avei, umi aty oguerekóva jehupytyrã rendimineto yvate heta mba'e ohupyty raka'e hikuái.",
     "Furthermore, groups with high performance goals were extremely productive."
    ],
    [
     "A",
     "Ipahaitépe, ojejuhuva'ekue ambue protista-kuéra ndoguerekóiva mitocondria.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "B",
     "Ipahaitépe, ko ipahapegua mba'eguasu hína oñeikumby hag̃ua arapy estructura tuichaháicha.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "A",
     "Hasypeve Gladys ohupyty peteĩ papel secundario peteĩ tembiapópe Broadway-pe 1907 arýpe, hérava'ekue The Warrens of Virginia.",
     "Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia."
    ],
    [
     "B",
     "Upéicha, ne mba'yrumýi jeiporu hína oikoite ojejapo ojeho haguã viaje-pe tapére, katu ndojejapói jepi upéva peteĩ camping apóramo.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ]
   ],
   "qs": [
    {
     "q": "Which word begins the first line?",
     "a": [
      "Ambueháicha",
      "In other words"
     ]
    },
    {
     "q": "Which groups were productive?",
     "a": [
      "Groups with high performance goals",
      "groups with high goals"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences that summarise an argument: say it in other words, add one more point, and close with a short summary. Use ambueháicha, ipahaitépe and upéicha as signposts, and keep to the patterns practised in this unit.",
   "sub": "A good answer rephrases with ambueháicha, adds a point with avei, and closes with ipahaitépe or upéicha.",
   "use": [
    "ambueháicha",
    "ipahaitépe",
    "upéicha"
   ],
   "model": [
    "Ambueháicha, pragmática ombojoaju lenguaje jejapo rehe. Avei, umi aty oguerekóva jehupytyrã rendimineto yvate heta mba'e ohupyty raka'e hikuái. Ipahaitépe, ko ipahapegua mba'eguasu hína oñeikumby hag̃ua arapy estructura tuichaháicha. Upéicha, ne mba'yrumýi jeiporu hína oikoite ojejapo ojeho haguã viaje-pe tapére, katu ndojejapói jepi upéva peteĩ camping apóramo.",
    "The model rephrases, adds a point, closes with ipahaitépe and ends with upéicha."
   ]
  }
 }
]);
