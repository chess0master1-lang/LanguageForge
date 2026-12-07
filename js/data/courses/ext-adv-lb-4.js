import { advBlock } from './_adv.js';

// Luxembourgish B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LB_4 = advBlock('lb', 36, [
 {
  "level": "A1",
  "title": "Meng Famill: mäi, mäin and meng",
  "goal": "Say who is in your family and what is yours with mäi, mäin and meng.",
  "can": [
   "Say Mäi Mann ass … and Meng Fra ass … about your family",
   "Choose mäi or mäin by the next sound: Mäi Bus, but Mäin Zuch"
  ],
  "words": [
   [
    "mäi",
    "my (before a masculine or neuter noun)",
    "particle"
   ],
   [
    "mäin",
    "my (the same word before a vowel, h, n, d, t or z)",
    "particle"
   ],
   [
    "meng",
    "my (before a feminine or plural noun)",
    "particle"
   ],
   [
    "Mann",
    "man; husband",
    "n"
   ],
   [
    "Elteren",
    "parents",
    "n"
   ],
   [
    "Kanner",
    "children",
    "n"
   ],
   [
    "Tatta",
    "aunt",
    "n"
   ],
   [
    "Monni",
    "uncle",
    "n"
   ],
   [
    "Schwoer",
    "brother-in-law",
    "n"
   ],
   [
    "Noper",
    "neighbour",
    "n"
   ],
   [
    "Hond",
    "dog",
    "n"
   ],
   [
    "Kaz",
    "cat",
    "n"
   ],
   [
    "Bus",
    "bus",
    "n"
   ],
   [
    "Zuch",
    "train",
    "n"
   ]
  ],
  "grammar": {
   "title": "My: mäi, mäin and meng",
   "summary": "Mäi or mäin goes with masculine and neuter nouns, meng with feminine and plural nouns: Mäi Mann ass Lëtzebuerger (My husband is a Luxembourger).",
   "body": [
    "Use **mäi** or **mäin** with a masculine noun: **Mäi Mann** ass Lëtzebuerger. Use it with a neuter noun too: **Mäi Buch** ass hei.",
    "Use **meng** with a feminine noun: **Meng Tatta** lieft zu New York. Use it with every plural noun: **Meng Eltere** schwätzen net Hollännesch.",
    "**Mäi** and **mäin** are the same word. The n stays before a vowel and before h, n, d, t and z: **Mäin Auto**, **Mäin Hond**, **Mäin Noper**, **Mäin Zuch**. Before other consonants it disappears: **Mäi Bus** ass do, **Mäi Papp** lieft a schafft zu Tokio.",
    "After some little words **meng** becomes **mengen** in the plural: Ech wunnen nach **bei mengen Elteren**. Learn that as one phrase for now."
   ],
   "ex": [
    [
     "Mäi Mann ass Lëtzebuerger.",
     "My husband is a Luxembourger."
    ],
    [
     "Meng Fra ass Lëtzebuergerin.",
     "My wife is a Luxembourger."
    ],
    [
     "Mäin Hond bäisst net.",
     "My dog doesn't bite."
    ],
    [
     "Mäi Bus ass do.",
     "My bus is here."
    ],
    [
     "Meng Tatta lieft zu New York.",
     "My aunt lives in New York."
    ],
    [
     "Mäi Schwoer ass Belsch.",
     "My brother-in-law is Belgian."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: My bus is here. (use do)",
     [
      "Mäi Bus ass do."
     ]
    ],
    [
     "Say in Luxembourgish: My uncle lives in New York. (use lieft)",
     [
      "Mäi Monni lieft zu New York."
     ]
    ],
    [
     "Say in Luxembourgish: My aunt lives in New York. (use lieft)",
     [
      "Meng Tatta lieft zu New York."
     ]
    ],
    [
     "Say in Luxembourgish: My dog doesn't bite.",
     [
      "Mäin Hond bäisst net."
     ]
    ],
    [
     "Say in Luxembourgish: My wife is a Luxembourger.",
     [
      "Meng Fra ass Lëtzebuergerin."
     ]
    ],
    [
     "Say in Luxembourgish: My book is here. (use hei)",
     [
      "Mäi Buch ass hei."
     ]
    ]
   ],
   "mistake": [
    "Mäin Bus ass do.",
    "Mäi Bus ass do.",
    "In standard spelling the final n drops before b: mäin Auto, but mäi Bus."
   ]
  },
  "dialogue": {
   "title": "Two new neighbours",
   "lines": [
    [
     "A",
     "Hues du Kanner?",
     "Do you have any children?"
    ],
    [
     "B",
     "Ech hu véier Kanner. Meng Fra ass Lëtzebuergerin.",
     "I have four children. My wife is a Luxembourger."
    ],
    [
     "A",
     "Wou schafft däi Papp?",
     "Where does your father work?"
    ],
    [
     "B",
     "Mäi Papp lieft a schafft zu Tokio.",
     "My father lives and works in Tokyo."
    ],
    [
     "A",
     "Hues du en Hond oder eng Kaz?",
     "Do you have a dog or a cat?"
    ],
    [
     "B",
     "Mir hunn en Hond an eng Kaz.",
     "We have a dog and a cat."
    ],
    [
     "B",
     "Mäin Hond bäisst net.",
     "My dog doesn't bite."
    ]
   ],
   "qs": [
    {
     "q": "How many children does B have?",
     "a": [
      "four",
      "4"
     ]
    },
    {
     "q": "Where does B's father live and work?",
     "a": [
      "Tokyo",
      "in Tokyo"
     ]
    }
   ]
  },
  "text": {
   "title": "Meng Famill",
   "kind": "Story",
   "paras": [
    [
     "Ech heeschen Anne. Ech wunnen zu Lëtzebuerg. Mäi Mann ass Lëtzebuerger.",
     "My name is Anne. I live in Luxembourg. My husband is a Luxembourger."
    ],
    [
     "Meng Mamm wunnt zu Diddeleng. Mäi Monni lieft zu New York.",
     "My mother lives in Dudelange. My uncle lives in New York."
    ],
    [
     "Mir hunn en Hond an eng Kaz. Mäin Hond bäisst net. D'Kaz schléift op dem Dësch.",
     "We have a dog and a cat. My dog doesn't bite. The cat sleeps on the table."
    ]
   ],
   "qs": [
    {
     "q": "Where does Anne's mother live?",
     "a": [
      "Dudelange",
      "in Dudelange",
      "Diddeleng"
     ]
    },
    {
     "q": "Who lives in New York?",
     "a": [
      "her uncle",
      "the uncle"
     ]
    },
    {
     "q": "Where does the cat sleep?",
     "a": [
      "on the table",
      "the table"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about your family. Say where you live, where two relatives live, and whether you have a pet.",
   "sub": "Uses mäi, mäin and meng with the right nouns, and puts zu before the name of a town.",
   "use": [
    "meng",
    "mäin"
   ],
   "model": [
    "Ech wunnen zu Lëtzebuerg. Meng Mamm wunnt zu Diddeleng. Mäi Papp schafft an der Stad. Mir hunn en Hond an eng Kaz. Mäin Hond bäisst net.",
    "Short, complete sentences; meng with Mamm, mäi before P and mäin before H."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Mam Bus, mam Tram, zu Fouss: getting around",
  "goal": "Say how you travel and where you are going, and buy a ticket.",
  "can": [
   "Say how you travel: mam Bus, mam Tram, zu Fouss",
   "Choose op, an or zu: Ech ginn op Paräis, Ech fueren an Däitschland, Ech wunnen zu Lëtzebuerg",
   "Ask for a ticket: Ech hätt gär e Billjee fir op Tréier"
  ],
  "words": [
   [
    "fueren",
    "to go by vehicle, to drive",
    "v"
   ],
   [
    "fiert",
    "goes, drives, leaves (he, she, it)",
    "v"
   ],
   [
    "mam",
    "with the, by the (mat dem)",
    "prep"
   ],
   [
    "zu Fouss",
    "on foot",
    "phrase"
   ],
   [
    "Tram",
    "tram",
    "n"
   ],
   [
    "Billjee",
    "ticket",
    "n"
   ],
   [
    "Gare",
    "train station",
    "n"
   ],
   [
    "Fluchhafen",
    "airport",
    "n"
   ],
   [
    "ëmsteigen",
    "to change (trains or buses)",
    "v"
   ],
   [
    "wouhi",
    "where to",
    "adv"
   ],
   [
    "d'nächst Woch",
    "next week",
    "phrase"
   ],
   [
    "d'Belsch",
    "Belgium",
    "n"
   ],
   [
    "Däitschland",
    "Germany",
    "n"
   ],
   [
    "d'Schwäiz",
    "Switzerland",
    "n"
   ]
  ],
  "grammar": {
   "title": "Going to and being in: op, an and zu",
   "summary": "Op takes you to a town, an to a country, and zu says you are in a town: Ech ginn op Paräis (I am going to Paris).",
   "body": [
    "To go **to a town**, use **op**: Ech ginn **op Paräis**. The ticket phrase adds fir: Ech hätt gär e Billjee **fir op Tréier**.",
    "To go **to a country**, use **an**: Ech fueren **an Däitschland**. Some countries carry an article: Fiers du **an d'Belsch**?",
    "To say you **are or live in a town**, use **zu**: Ech wunnen **zu Lëtzebuerg**. For a country with an article, the article changes when you are already there: Ech schaffen **an der Schwäiz**.",
    "How you travel: **mam** (mat dem) plus the vehicle, as in Ech fuere **mam Tram**, or **zu Fouss**, as in Ech ginn **zu Fouss**. Luxembourgish says **fueren** for travel by vehicle and **goen** for going in general."
   ],
   "ex": [
    [
     "Ech ginn op Paräis.",
     "I'm going to Paris."
    ],
    [
     "Ech fueren an Däitschland.",
     "I'm going to Germany."
    ],
    [
     "Ech fueren d'nächst Woch an d'Belsch.",
     "I'm going to Belgium next week."
    ],
    [
     "Ech schaffen an der Schwäiz.",
     "I work in Switzerland."
    ],
    [
     "Ech fuere mam Tram.",
     "I take the tram."
    ],
    [
     "Ech hätt gär e Billjee fir op Tréier.",
     "I would like a ticket to Trier."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: I go by tram. (use fueren)",
     [
      "Ech fuere mam Tram."
     ]
    ],
    [
     "Say in Luxembourgish: I'm going to Paris. (use goen)",
     [
      "Ech ginn op Paräis."
     ]
    ],
    [
     "Say in Luxembourgish: I live in Luxembourg. (use wunnen)",
     [
      "Ech wunnen zu Lëtzebuerg."
     ]
    ],
    [
     "Say in Luxembourgish: I work in Switzerland.",
     [
      "Ech schaffen an der Schwäiz."
     ]
    ],
    [
     "Say in Luxembourgish: I would like a ticket to Trier.",
     [
      "Ech hätt gär e Billjee fir op Tréier."
     ]
    ],
    [
     "Say in Luxembourgish: I go on foot.",
     [
      "Ech ginn zu Fouss."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Op der Gare",
   "lines": [
    [
     "A",
     "Gudde Moien. Wéi kann ech Iech hëllefen?",
     "Good morning. How can I help you?"
    ],
    [
     "B",
     "Ech hätt gär e Billjee fir op Tréier.",
     "I would like a ticket to Trier."
    ],
    [
     "A",
     "Hutt Dir eng Kreditkaart?",
     "Do you have a credit card?"
    ],
    [
     "B",
     "Jo. Wou musse mir ëmsteigen?",
     "Yes. Where do we need to change?"
    ],
    [
     "A",
     "Dir musst net ëmsteigen.",
     "You don't have to change."
    ],
    [
     "B",
     "Merci! Mäin Zuch fiert an zéng Minutten.",
     "Thanks! My train leaves in ten minutes."
    ]
   ],
   "qs": [
    {
     "q": "Where does B want to go?",
     "a": [
      "Trier",
      "to Trier",
      "Tréier"
     ]
    },
    {
     "q": "When does B's train leave?",
     "a": [
      "in ten minutes",
      "ten minutes",
      "in 10 minutes"
     ]
    }
   ]
  },
  "text": {
   "title": "Ënnerwee",
   "kind": "Story",
   "paras": [
    [
     "Meng Schwëster fiert mam Bus an d'Schoul. Ech fuere mam Tram.",
     "My sister goes to school by bus. I take the tram."
    ],
    [
     "Haut sinn ech op der Gare. Ech hunn e Billjee fir op Tréier. Mäin Zuch fiert an zéng Minutten.",
     "Today I'm at the station. I have a ticket to Trier. My train leaves in ten minutes."
    ],
    [
     "Ech fueren d'nächst Woch an d'Belsch. Meng Frëndin wunnt zu Bréissel.",
     "Next week I am going to Belgium. My girlfriend lives in Brussels."
    ]
   ],
   "qs": [
    {
     "q": "How does the sister go to school?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "Where is the writer today?",
     "a": [
      "at the station",
      "at the train station",
      "the station"
     ]
    },
    {
     "q": "Where does the writer's girlfriend live?",
     "a": [
      "Brussels",
      "in Brussels"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal or informal? Hues du …? Hutt Dir …?",
  "goal": "Ask everyday questions with the right verb form for a friend and for someone you address politely.",
  "can": [
   "Ask a friend with du: Hues du en Termin? Kënns du mat?",
   "Ask politely with Dir: Hutt Dir …? Kommt Dir mat?",
   "Switch from one to the other when you turn to someone else"
  ],
  "words": [
   [
    "hues du",
    "do you have (informal, one person)",
    "phrase"
   ],
   [
    "hutt Dir",
    "do you have (formal)",
    "phrase"
   ],
   [
    "bass du",
    "are you (informal, one person)",
    "phrase"
   ],
   [
    "sidd Dir",
    "are you (formal)",
    "phrase"
   ],
   [
    "kënns du",
    "are you coming (informal, one person)",
    "phrase"
   ],
   [
    "kommt Dir",
    "are you coming (formal)",
    "phrase"
   ],
   [
    "gees du",
    "are you going (informal, one person)",
    "phrase"
   ],
   [
    "gitt Dir",
    "are you going (formal)",
    "phrase"
   ],
   [
    "Termin",
    "appointment",
    "n"
   ],
   [
    "Rendez-vous",
    "appointment",
    "n"
   ],
   [
    "Kreditkaart",
    "credit card",
    "n"
   ],
   [
    "d'Rechnung",
    "the bill",
    "n"
   ],
   [
    "bis geschwënn",
    "see you soon",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Informal du and formal Dir: hues, bass, kënns, gees",
   "summary": "Common verbs change shape when you go from du to formal Dir: Kënns du mat? and Kommt Dir mat? both ask whether someone is coming along.",
   "body": [
    "With one friend, use **du** and a verb that ends in s: **Hues du** en Hond? **Bass du** scho fäerdeg? **Kënns du** mat?",
    "With a stranger, a customer or someone you would call Madame, use **Dir** with a capital letter and a verb that usually ends in t: **Hutt Dir** en Hond? **Kommt Dir** mat?",
    "The common verbs change inside as well, so learn them in pairs: **hues / hutt**, **bass / sidd**, **kënns / kommt**, **gees / gitt**, **weess / wësst**. Compare **Wouhi gees du?** and **Wouhi gitt Dir?**",
    "Written with a small d, **dir** speaks to several friends: **Hutt dir en Termin?** The verb is the same as with formal **Dir**; in writing the capital letter shows the respect."
   ],
   "ex": [
    [
     "Kënns du mat?",
     "Will you come with us? (informal)"
    ],
    [
     "Kommt Dir mat?",
     "Are you coming along? (formal)"
    ],
    [
     "Bass du scho fäerdeg?",
     "Are you already done? (informal)"
    ],
    [
     "Sidd Dir scho fäerdeg?",
     "Have you finished yet? (formal)"
    ],
    [
     "Weess du, wou hien ass?",
     "Do you know where he is? (informal)"
    ],
    [
     "Wësst Dir, wou hien ass?",
     "Do you know where he is? (formal)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Are you coming along? (use kommen)",
     [
      "Kënns du mat?"
     ]
    ],
    [
     "Ask an older customer formally: Are you coming along? (use kommen)",
     [
      "Kommt Dir mat?"
     ]
    ],
    [
     "Ask a friend: Do you have an appointment? (use Termin)",
     [
      "Hues du en Termin?"
     ]
    ],
    [
     "Ask a customer formally: Do you have a credit card?",
     [
      "Hutt Dir eng Kreditkaart?"
     ]
    ],
    [
     "Ask a stranger formally: Do you know where he is?",
     [
      "Wësst Dir, wou hien ass?"
     ]
    ],
    [
     "Ask a friend: Are you already done? (use scho)",
     [
      "Bass du scho fäerdeg?"
     ]
    ]
   ],
   "mistake": [
    "Hues Dir eng Kreditkaart?",
    "Hutt Dir eng Kreditkaart?",
    "Hues belongs to du. With formal Dir the form is hutt."
   ]
  },
  "dialogue": {
   "title": "At the reception desk",
   "lines": [
    [
     "A",
     "Moie Madame Schneider, wéi geet et Iech?",
     "Hello Madame Schneider, how are you?"
    ],
    [
     "B",
     "Gutt, merci. Ech hunn haut e Rendez-vous.",
     "Fine, thank you. I have an appointment today."
    ],
    [
     "A",
     "Huelt Iech Plaz. Braucht Dir Hëllef?",
     "Have a seat. Do you need help?"
    ],
    [
     "B",
     "Nee, merci.",
     "No, thank you."
    ],
    [
     "A",
     "Moien Tom! Hues du och en Termin?",
     "Hi Tom! Do you have an appointment too?"
    ],
    [
     "C",
     "Nee. Mir ginn an de Kino. Kënns du mat?",
     "No. We're going to the cinema. Are you coming along?"
    ],
    [
     "A",
     "Jo, firwat net?",
     "Yes, why not?"
    ]
   ],
   "qs": [
    {
     "q": "Who has an appointment today?",
     "a": [
      "Madame Schneider",
      "Mrs Schneider",
      "Schneider"
     ]
    },
    {
     "q": "Where is Tom going?",
     "a": [
      "to the cinema",
      "the cinema",
      "cinema"
     ]
    },
    {
     "q": "Does A use du or Dir with Tom?",
     "a": [
      "du"
     ]
    }
   ]
  },
  "text": {
   "title": "Two messages",
   "kind": "Letter",
   "paras": [
    [
     "Moien Tom! Mir ginn an de Kino. Kënns du mat? Ech hoffen, datt du komme kanns.",
     "Hi Tom! We're going to the cinema. Are you coming along? I hope you can come."
    ],
    [
     "Moie Madame Schneider, wéi geet et Iech? Wéini hutt Dir Zäit?",
     "Hello Madame Schneider, how are you? When do you have time?"
    ],
    [
     "Villmools Merci am Viraus! Merci a bis geschwënn!",
     "Many thanks in advance! Thanks and see you soon!"
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom invited?",
     "a": [
      "to the cinema",
      "the cinema",
      "cinema"
     ]
    },
    {
     "q": "What does the writer ask Madame Schneider, besides how she is?",
     "a": [
      "when she has time",
      "when does she have time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short messages. Invite a friend to the cinema and ask whether he has time. Then write to Madame Schneider, greet her politely and ask when she has time.",
   "sub": "Keeps du and its verb forms in the first message and Dir with Iech in the second.",
   "use": [
    "hues du",
    "hutt Dir",
    "bis geschwënn"
   ],
   "model": [
    "Moien Tom! Mir ginn an de Kino. Hues du Zäit? Ech hoffen, datt du komme kanns. Moie Madame Schneider, wéi geet et Iech? Wéini hutt Dir Zäit? Merci a bis geschwënn!",
    "Each message keeps one register from greeting to question."
   ]
  },
  "situations": [
   {
    "prompt": "You work in a shop. Ask an older customer you do not know whether she has a credit card.",
    "criteria": [
     "Uses the formal verb form hutt with Dir",
     "Asks about a credit card"
    ],
    "model": [
     "Hutt Dir eng Kreditkaart?",
     "Do you have a credit card?"
    ],
    "evidence": [
     "Hutt Dir eng Kreditkaart?",
     "Do you have a credit card?"
    ]
   },
   {
    "prompt": "Your friend Tom is sitting in the waiting room. Ask him whether he has an appointment.",
    "criteria": [
     "Uses hues with du",
     "Does not use Dir"
    ],
    "model": [
     "Hues du en Termin?",
     "Do you have an appointment?"
    ],
    "evidence": [
     "Hues du en Termin?",
     "Do you have an appointment?"
    ]
   },
   {
    "prompt": "You are leaving for the cinema. First ask your friend, then an older colleague you address politely, whether they are coming along.",
    "criteria": [
     "Uses kënns du with the friend",
     "Switches to kommt Dir with the older colleague"
    ],
    "model": [
     "Kënns du mat? Kommt Dir mat?",
     "Are you coming along? (informal, then formal)"
    ],
    "evidence": [
     "Kommt Dir mat?",
     "Are you coming along? (formal)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite requests, formal and informal: Kéints du …? Kënnt Dir …?",
  "goal": "Ask for help, information and favours politely, and choose the right register.",
  "can": [
   "Soften a request with kéints du or kéint Dir",
   "Ask an indirect question: Kënnt Dir mir soen, wou d'Gare ass?",
   "Suggest switching to du: Kënne mir eis duzen?"
  ],
  "words": [
   [
    "widderhuelen",
    "to repeat",
    "v"
   ],
   [
    "ausfëllen",
    "to fill in (a form)",
    "v"
   ],
   [
    "duzen",
    "to address with du",
    "v"
   ],
   [
    "kéints du",
    "could you (informal)",
    "phrase"
   ],
   [
    "kéint Dir",
    "could you (formal)",
    "phrase"
   ],
   [
    "wannechgelift",
    "please (written as one word)",
    "phrase"
   ],
   [
    "villmools merci",
    "thank you very much",
    "phrase"
   ],
   [
    "gär geschitt",
    "you're welcome",
    "phrase"
   ],
   [
    "huelt Iech Plaz",
    "have a seat (formal)",
    "phrase"
   ],
   [
    "et deet mir leed",
    "I'm sorry",
    "phrase"
   ],
   [
    "sech entschëllegen",
    "to apologise",
    "v"
   ],
   [
    "d'Verspéidung",
    "the delay",
    "n"
   ],
   [
    "matbréngen",
    "to bring along",
    "v"
   ],
   [
    "ofhuelen",
    "to pick up, collect",
    "v"
   ],
   [
    "Mëtsch",
    "a sweet pastry",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite requests with kënnen and kéint",
   "summary": "A question with kënnen is polite, and kéint is softer still: Kéints du dat widderhuelen? (Could you repeat that?)",
   "body": [
    "The everyday polite request is a question with **kënnen**. Formal: **Kënnt Dir** mir soen, wou d'Gare ass? Informal: **Kanns du** mir soen, wou d'Gare ass?",
    "**Kéint** is the conditional, like English could. With a friend it is **kéints du**: **Kéints du** dat widderhuelen? With formal Dir it is **kéint Dir**.",
    "What you want to know comes after a comma, and its verb goes to the end: Kënnt Dir mir soen, **wou d'Gare ass**?",
    "In quick speech **du** often shrinks to **de**: **Kanns de** mir e Becher Viz erausschëdden, wannechgelift? It is still informal; formal Dir does not become de.",
    "Two adults who have been saying Dir may agree to change: **Kënne mir eis duzen?** After a yes, every verb and pronoun changes to the du forms."
   ],
   "ex": [
    [
     "Kënnt Dir mir soen, wou d'Gare ass?",
     "Can you tell me where the train station is? (formal)"
    ],
    [
     "Kanns du mir soen, wou d'Gare ass?",
     "Can you tell me where the train station is? (informal)"
    ],
    [
     "Kéints du dat widderhuelen?",
     "Could you repeat that? (informal)"
    ],
    [
     "Kanns de mir e Becher Viz erausschëdden, wannechgelift?",
     "Can you pour me a cup of cider, please? (informal)"
    ],
    [
     "Kënne mir eis duzen?",
     "Can we use du with each other?"
    ],
    [
     "Mir entschëllegen eis fir d'Verspéidung.",
     "We apologize for the delay."
    ]
   ],
   "drills": [
    [
     "Ask a friend: Could you repeat that? (use kéints)",
     [
      "Kéints du dat widderhuelen?"
     ]
    ],
    [
     "Ask a stranger formally: Can you tell me where the train station is?",
     [
      "Kënnt Dir mir soen, wou d'Gare ass?"
     ]
    ],
    [
     "Ask a friend: Can you tell me where the train station is?",
     [
      "Kanns du mir soen, wou d'Gare ass?"
     ]
    ],
    [
     "Suggest that you both say du from now on.",
     [
      "Kënne mir eis duzen?"
     ]
    ],
    [
     "Say in Luxembourgish: We apologize for the delay.",
     [
      "Mir entschëllegen eis fir d'Verspéidung."
     ]
    ],
    [
     "Invite a visitor formally to sit down. (use Plaz)",
     [
      "Huelt Iech Plaz."
     ]
    ]
   ],
   "mistake": [
    "Kanns du mir soen, wou ass d'Gare?",
    "Kanns du mir soen, wou d'Gare ass?",
    "Inside a longer question the verb of the second part goes to the end."
   ]
  },
  "dialogue": {
   "title": "First day at the office",
   "lines": [
    [
     "A",
     "Gudde Moien. Huelt Iech Plaz.",
     "Good morning. Have a seat."
    ],
    [
     "B",
     "Merci. Et deet mir leed, ech verstinn net. Kënnt Dir dat widderhuelen?",
     "Thank you. I'm sorry, I don't understand. Can you repeat that? (formal)"
    ],
    [
     "A",
     "Huelt Iech Plaz. Kéint Dir dat ausfëllen, wannechgelift?",
     "Have a seat. Could you fill this in, please? (formal)"
    ],
    [
     "B",
     "Jo. Ech sinn de Ricardo.",
     "Yes. I'm Ricardo."
    ],
    [
     "A",
     "Kënne mir eis duzen?",
     "Can we use du with each other?"
    ],
    [
     "B",
     "Jo, dat ass eng gutt Iddi!",
     "Yes, that's a good idea!"
    ],
    [
     "A",
     "Häerzlech wëllkomm!",
     "Welcome!"
    ],
    [
     "B",
     "Villmools merci!",
     "Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A to do first?",
     "a": [
      "repeat it",
      "repeat",
      "repeat what he said"
     ]
    },
    {
     "q": "What do they agree to do?",
     "a": [
      "use du",
      "say du",
      "use du with each other"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short messages (80–150 words in all). Ask a garage politely when you can pick up the car and whether they could repeat the price. Then ask a colleague you call du to bring pastries tomorrow.",
   "sub": "Makes each request with kënnen or kéint, keeps Dir and du apart and thanks the reader.",
   "use": [
    "kéint Dir",
    "kéints du",
    "wannechgelift"
   ],
   "model": [
    "Gudde Moien, ech hunn eng Fro. Mäin Auto ass zanter gëschter bei Iech. Wéini kann ech en ofhuelen? Kéint Dir och de Präis widderhuelen, wannechgelift? Ech hunn en net gutt verstanen. Villmools Merci am Viraus! Moien Tom, mir hu muer de Moien eng Reunioun. Kéints du wannechgelift Mëtsche matbréngen? Mir si fënnef Leit. Ech bréngen de Kaffi mat. Hues du keng Zäit? Da ruff mech haut den Owend un. Da kafen ech selwer eppes um Wee. Merci a bis geschwënn!",
    "The garage is addressed with kéint Dir, the colleague with kéints du."
   ]
  },
  "situations": [
   {
    "prompt": "At a counter, an official you do not know says something too fast. Ask her politely to repeat it.",
    "criteria": [
     "Uses kënnt Dir or kéint Dir",
     "Uses widderhuelen at the end",
     "Does not use du"
    ],
    "model": [
     "Kënnt Dir dat widderhuelen?",
     "Can you repeat that? (formal)"
    ],
    "evidence": [
     "Kënnt Dir mir soen, wou d'Gare ass?",
     "Can you tell me where the train station is? (formal)"
    ]
   },
   {
    "prompt": "On the phone with a close friend you miss a sentence. Ask your friend to repeat it.",
    "criteria": [
     "Uses kéints du or kanns du",
     "Does not use Dir"
    ],
    "model": [
     "Kéints du dat widderhuelen?",
     "Could you repeat that? (informal)"
    ],
    "evidence": [
     "Kéints du dat widderhuelen?",
     "Could you repeat that? (informal)"
    ]
   },
   {
    "prompt": "You have said Dir to a colleague of your own age for months. Ask politely where the station is, then suggest that you both switch to du.",
    "criteria": [
     "Asks the first question with kënnt Dir",
     "Suggests the switch with duzen"
    ],
    "model": [
     "Kënnt Dir mir soen, wou d'Gare ass? Kënne mir eis duzen?",
     "Can you tell me where the station is? Can we use du with each other?"
    ],
    "evidence": [
     "Kënne mir eis duzen?",
     "Can we use du with each other?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal advice: du muss, ee soll, et gëtt empfuel",
  "goal": "Give the same advice bluntly to a friend, neutrally to anyone, and formally in writing.",
  "can": [
   "Advise a friend directly: Du muss méi lues fueren!",
   "State a general rule with een: soll ee bei den Dokter goen",
   "Write formal advice with et gëtt empfuel and Dir sollt"
  ],
  "words": [
   [
    "empfuel",
    "recommended",
    "v"
   ],
   [
    "oppassen",
    "to be careful, to pay attention",
    "v"
   ],
   [
    "lues",
    "slow, slowly",
    "adj"
   ],
   [
    "am Viraus",
    "in advance",
    "phrase"
   ],
   [
    "op d'mannst",
    "at least",
    "phrase"
   ],
   [
    "Ofstand",
    "distance",
    "n"
   ],
   [
    "Diskussioun",
    "discussion, argument",
    "n"
   ],
   [
    "Strooss",
    "street, road",
    "n"
   ],
   [
    "lénks",
    "left, to the left",
    "adv"
   ],
   [
    "riets",
    "right, to the right",
    "adv"
   ],
   [
    "optrieden",
    "to occur, to appear",
    "v"
   ],
   [
    "onerwënscht",
    "unwanted",
    "adj"
   ],
   [
    "eng zweet Meenung",
    "a second opinion",
    "phrase"
   ],
   [
    "reeg dech net op",
    "don't get worked up (informal)",
    "phrase"
   ],
   [
    "Identitéitskaart",
    "identity card",
    "n"
   ]
  ],
  "grammar": {
   "title": "Three registers for giving advice",
   "summary": "A friend hears Du muss, a general rule uses een, and a formal notice says et gëtt empfuel: Du muss méi lues fueren! (You must drive more slowly!)",
   "body": [
    "Between friends, advice is a command or **du muss**: **Du muss méi lues fueren!** **Reeg dech net op**, eleng kanns de d'Welt net änneren! These sound natural with a friend and rude to a stranger.",
    "A general rule uses **een** (one). It speaks to nobody in particular, so it offends nobody. It is written **ee** where the n drops, as before b: Esoubal onerwënscht Niewewierkunge bei engem Medikament optrieden, **soll ee** bei den Dokter goen.",
    "**Sollt een** is milder than soll een: Laut de Parkautoritéite **sollt een** op d'mannst 100 Meter Ofstand … halen.",
    "Formal notices drop the person altogether with the passive: **gëtt empfuel**, e puer Deeg am Viraus en Ticket ze kafen. If a notice speaks to the reader, it uses **Dir sollt**: **Dir sollt** eng gülteg Identitéitskaart bei Iech hunn."
   ],
   "ex": [
    [
     "Du muss méi lues fueren!",
     "You must drive more slowly!"
    ],
    [
     "Reeg dech net op, eleng kanns de d'Welt net änneren!",
     "Don't get worked up, you can't change the world on your own!"
    ],
    [
     "Ier een iwwer d'Strooss geet, kuckt ee fir d'éischt no lénks an dann no riets.",
     "Before crossing the street, one looks first left and then right."
    ],
    [
     "Esoubal onerwënscht Niewewierkunge bei engem Medikament optrieden, soll ee bei den Dokter goen.",
     "As soon as a medicine causes unwanted side effects, one should go to the doctor."
    ],
    [
     "Well d'distriktiwwergräifend Busser dacks voll sinn, gëtt empfuel, e puer Deeg am Viraus en Ticket ze kafen.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ],
    [
     "Laut de Parkautoritéite sollt een op d'mannst 100 Meter Ofstand vu Bieren a Wëllef a 25 Meter vun allen anere Wëlddéieren halen.",
     "According to the park authorities, one should stay at least 100 metres away from bears and wolves and 25 metres from all other wild animals."
    ]
   ],
   "drills": [
    [
     "Tell a friend bluntly: You must drive more slowly!",
     [
      "Du muss méi lues fueren!"
     ]
    ],
    [
     "Complete the general rule with two words: Esoubal onerwënscht Niewewierkunge optrieden, … bei den Dokter goen. (one should)",
     [
      "soll ee"
     ]
    ],
    [
     "Complete the formal notice with two words: Et …, e puer Deeg am Viraus en Ticket ze kafen. (is recommended)",
     [
      "gëtt empfuel"
     ]
    ],
    [
     "Say to a friend: Don't get worked up!",
     [
      "Reeg dech net op!"
     ]
    ],
    [
     "Say in Luxembourgish: in advance",
     [
      "am Viraus"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the car with a friend",
   "lines": [
    [
     "A",
     "Du muss méi lues fueren!",
     "You must drive more slowly!"
    ],
    [
     "B",
     "Reeg dech net op!",
     "Don't get worked up!"
    ],
    [
     "A",
     "Hues du en Ticket?",
     "Do you have a ticket?"
    ],
    [
     "B",
     "Nee. Wou läit de Problem?",
     "No. What's the problem?"
    ],
    [
     "A",
     "Et gëtt empfuel, am Viraus en Ticket ze kafen!",
     "It is recommended to buy a ticket in advance!"
    ],
    [
     "B",
     "Abee gutt, da maache mer dat esou!",
     "All right then, let's do it like that!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want B to do first?",
     "a": [
      "drive more slowly",
      "slow down"
     ]
    },
    {
     "q": "What does B not have?",
     "a": [
      "a ticket",
      "ticket"
     ]
    },
    {
     "q": "Which of A's lines sounds like an official notice: the first or the last?",
     "a": [
      "the last",
      "last"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You help run a small museum. Write a formal notice for visitors (80–150 words) with three pieces of advice, then add a short informal message to a friend who is coming too.",
   "sub": "Uses et gëtt empfuel, Dir sollt or een in the notice, and du with a direct command in the message.",
   "use": [
    "empfuel",
    "am Viraus",
    "lues"
   ],
   "model": [
    "De Musée ass all Dag vun zéng bis fënnef Auer op. Et gëtt empfuel, e puer Deeg am Viraus en Ticket ze kafen. Wann Dir Student sidd, sollt Dir eng gülteg Kaart bei Iech hunn. Am Musée soll een net iessen an net ze haart schwätzen. Mir wënschen Iech e schéine Besuch! Moien Tom, komm mam Bus, well et hei keng Parkplaz gëtt! Wann dat net geet, muss du lues fueren, well d'Strooss ganz kleng ass. Kaf keen Ticket, ech hu schonn ee fir dech. Bis muer!",
    "The notice stays impersonal or uses Dir; the last lines change completely to du."
   ]
  },
  "situations": [
   {
    "prompt": "Your close friend is driving you home much too fast. Tell your friend what to do.",
    "criteria": [
     "Addresses the friend with du",
     "Uses a direct form with muss or a command"
    ],
    "model": [
     "Du muss méi lues fueren!",
     "You must drive more slowly!"
    ],
    "evidence": [
     "Du muss méi lues fueren!",
     "You must drive more slowly!"
    ]
   },
   {
    "prompt": "Write one sentence for the official website of a bus company, advising passengers to buy a ticket a few days ahead.",
    "criteria": [
     "Uses the impersonal gëtt empfuel or Dir sollt",
     "Does not use du",
     "Uses am Viraus"
    ],
    "model": [
     "Et gëtt empfuel, e puer Deeg am Viraus en Ticket ze kafen.",
     "It is recommended to buy a ticket a few days in advance."
    ],
    "evidence": [
     "Well d'distriktiwwergräifend Busser dacks voll sinn, gëtt empfuel, e puer Deeg am Viraus en Ticket ze kafen.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ]
   },
   {
    "prompt": "Calm a close friend who is upset about a side effect, then write the general rule for a health leaflet: with unwanted side effects one should see a doctor.",
    "criteria": [
     "Speaks to the friend with a du command",
     "Switches to the impersonal soll ee for the leaflet"
    ],
    "model": [
     "Reeg dech net op! Esoubal onerwënscht Niewewierkunge bei engem Medikament optrieden, soll ee bei den Dokter goen.",
     "Don't get worked up! As soon as a medicine causes unwanted side effects, one should go to the doctor."
    ],
    "evidence": [
     "Esoubal onerwënscht Niewewierkunge bei engem Medikament optrieden, soll ee bei den Dokter goen.",
     "As soon as a medicine causes unwanted side effects, one should go to the doctor."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Dat weess ech leider net: putting the point first",
  "goal": "Give a sentence emphasis by moving the important part to the front.",
  "can": [
   "Pick up what someone said with Dat first: Dat kann ech mer net virstellen",
   "Put a person or an object first for emphasis: Iech soen ech besonnesch Merci!"
  ],
  "words": [
   [
    "virstellen",
    "to imagine (with mer: to myself)",
    "v"
   ],
   [
    "leider",
    "unfortunately",
    "adv"
   ],
   [
    "besonnesch",
    "particularly, especially",
    "adv"
   ],
   [
    "soen",
    "to say, to tell",
    "v"
   ],
   [
    "bereien",
    "to regret",
    "v"
   ],
   [
    "Decisioun",
    "decision",
    "n"
   ],
   [
    "erfonnt",
    "invented, made up",
    "adj"
   ],
   [
    "scho laang net méi",
    "not for a long time",
    "phrase"
   ],
   [
    "Zeitung",
    "newspaper",
    "n"
   ],
   [
    "geeschteg",
    "mental, intellectual",
    "adj"
   ],
   [
    "kierperlech",
    "physical",
    "adj"
   ],
   [
    "Gediechtnes",
    "memory",
    "n"
   ],
   [
    "Duercherneen",
    "mess, confusion",
    "n"
   ],
   [
    "ausstoen",
    "to stand, to bear",
    "v"
   ],
   [
    "klassesch",
    "classical",
    "adj"
   ],
   [
    "onuerdentlecht",
    "untidy (before a neuter noun)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Emphasis by word order: the first place in the sentence",
   "summary": "Whatever stands first gets the weight, and the verb stays second: Dat weess ech leider net (That I unfortunately do not know).",
   "body": [
    "A statement has one place before the verb. The subject usually fills it, but other parts can. The verb stays second and the subject moves behind it: **Dat weess ech** leider net.",
    "Starting with **Dat** links your answer to what was just said: **Dat kann ech** mer net virstellen. **Dat froen ech** mech och.",
    "Moving a person or thing to the front singles it out from others. **Iech soen ech** besonnesch Merci! means thanks to you above all.",
    "A long object can go first too. It makes the complaint stronger: **Esou en onuerdentlecht Zëmmer hunn ech** scho laang net méi gesinn.",
    "The front place also frames a point of view or a moment: **Fir mech ass dat** eng erfonnte Geschicht. **Elo bereien ech** meng Decisioun."
   ],
   "ex": [
    [
     "Dat weess ech leider net.",
     "Unfortunately, I don't know."
    ],
    [
     "Dat kann ech mer net virstellen.",
     "I can't imagine that."
    ],
    [
     "Iech soen ech besonnesch Merci!",
     "I thank you in particular!"
    ],
    [
     "Esou en onuerdentlecht Zëmmer hunn ech scho laang net méi gesinn.",
     "I haven't seen such an untidy room for a long time."
    ],
    [
     "Fir mech ass dat eng erfonnte Geschicht.",
     "To me that is a made-up story."
    ],
    [
     "Elo bereien ech meng Decisioun.",
     "I now regret my decision."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish, starting with Dat: Unfortunately, I don't know that.",
     [
      "Dat weess ech leider net."
     ]
    ],
    [
     "Say in Luxembourgish, starting with Dat: I can't imagine that.",
     [
      "Dat kann ech mer net virstellen.",
      "Dat kann ech mir net virstellen."
     ]
    ],
    [
     "Thank someone formally above all the others, starting with Iech.",
     [
      "Iech soen ech besonnesch Merci!"
     ]
    ],
    [
     "Say in Luxembourgish, starting with Fir mech: To me that is a made-up story.",
     [
      "Fir mech ass dat eng erfonnte Geschicht."
     ]
    ],
    [
     "Say in Luxembourgish, starting with Elo: I now regret my decision.",
     [
      "Elo bereien ech meng Decisioun."
     ]
    ]
   ],
   "mistake": [
    "Dat ech weess leider net.",
    "Dat weess ech leider net.",
    "Only one part may stand before the verb. When Dat is first, the subject goes behind the verb."
   ]
  },
  "dialogue": {
   "title": "A room and a story",
   "lines": [
    [
     "A",
     "O jee, wat ass hei en Duercherneen!",
     "Oh dear, what a mess in here!"
    ],
    [
     "A",
     "Esou en onuerdentlecht Zëmmer hunn ech scho laang net méi gesinn.",
     "I haven't seen such an untidy room for a long time."
    ],
    [
     "B",
     "O, esou schlëmm ass dat och erëm net!",
     "Oh, it's not as bad as all that!"
    ],
    [
     "A",
     "Wou ass d'Zeitung?",
     "Where's the newspaper?"
    ],
    [
     "B",
     "Dat weess ech leider net. Vläicht huet den Hond d'Zeitung.",
     "Unfortunately, I don't know. Maybe the dog has the newspaper."
    ],
    [
     "A",
     "Fir mech ass dat eng erfonnte Geschicht.",
     "To me that is a made-up story."
    ],
    [
     "B",
     "Nee, ech mengen et.",
     "No, I mean it."
    ],
    [
     "A",
     "Dat kann ech mer net virstellen.",
     "I can't imagine that."
    ]
   ],
   "qs": [
    {
     "q": "What is A looking for?",
     "a": [
      "the newspaper",
      "a newspaper",
      "newspaper"
     ]
    },
    {
     "q": "Does A believe B's story?",
     "a": [
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ier, esoubal, esoulaang, zënterdeem: exact time links",
  "goal": "Connect two events precisely: before, as soon as, as long as, ever since.",
  "can": [
   "Link events with ier or éier, esoubal and esoulaang and put the verb at the end",
   "Add the small s before du: zënterdeem s de opgehal hues"
  ],
  "words": [
   [
    "ier",
    "before (also written éier)",
    "conj"
   ],
   [
    "esoubal",
    "as soon as",
    "conj"
   ],
   [
    "esoulaang",
    "as long as",
    "conj"
   ],
   [
    "zënterdeem",
    "ever since",
    "conj"
   ],
   [
    "opgehal",
    "stopped",
    "v"
   ],
   [
    "fëmmen",
    "to smoke",
    "v"
   ],
   [
    "schlofen",
    "to sleep",
    "v"
   ],
   [
    "Luucht",
    "light; traffic light",
    "n"
   ],
   [
    "gréng",
    "green",
    "adj"
   ],
   [
    "eriwwer",
    "across, over to the other side",
    "adv"
   ],
   [
    "Ëmwee",
    "detour",
    "n"
   ],
   [
    "d'Landstrooss",
    "the country road",
    "n"
   ],
   [
    "Nuecht",
    "night",
    "n"
   ],
   [
    "Motor",
    "engine",
    "n"
   ],
   [
    "riicht",
    "straight",
    "adj"
   ],
   [
    "Stréimung",
    "current (in water)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time conjunctions with the verb at the end",
   "summary": "Ier, esoubal, esoulaang and zënterdeem send the verb to the end: Géi eriwwer, esoulaang d'Luucht nach gréng ass (Cross while the light is still green).",
   "body": [
    "**Ier** or **éier** means before: **Ier een iwwer d'Strooss geet**, kuckt ee fir d'éischt no lénks. The verb **geet** closes its clause, and the main clause begins with its own verb, **kuckt**.",
    "**Esoubal** marks the moment something starts: **Esoubal** Dir aus der Stréimung erauskommt, … **Esoulaang** covers the whole time something lasts: Géi eriwwer, **esoulaang** d'Luucht nach gréng ass.",
    "**Zënterdeem** means ever since, from a past event until now. The main clause here is in the present because the effect continues: **Du bass** vill manner nervös, **zënterdeem** s de opgehal hues mat fëmmen.",
    "Notice the small **s** before **de** (short for du): zënterdeem **s de** opgehal hues. It has no meaning of its own. It belongs only to du; with other persons there is none: ier **ech**, esoulaang **Dir**.",
    "**Loossen** with an infinitive means to have something done: Ier ech mech **operéiere loossen**, froen ech bei engem aneren Dokter eng zweet Meenung."
   ],
   "ex": [
    [
     "Ier een iwwer d'Strooss geet, kuckt ee fir d'éischt no lénks an dann no riets.",
     "Before crossing the street, one looks first left and then right."
    ],
    [
     "Géi eriwwer, esoulaang d'Luucht nach gréng ass.",
     "Cross while the light is still green."
    ],
    [
     "Du bass vill manner nervös, zënterdeem s de opgehal hues mat fëmmen.",
     "You are much less nervous since you stopped smoking."
    ],
    [
     "Ier ech mech operéiere loossen, froen ech bei engem aneren Dokter eng zweet Meenung.",
     "Before I have surgery, I ask another doctor for a second opinion."
    ],
    [
     "Esoubal Dir aus der Stréimung erauskommt, ass d'Zeréckschwammen net méi schwiereg ewéi normalerweis.",
     "As soon as you get out of the current, swimming back is no more difficult than normally."
    ],
    [
     "Esoulaang un der Autobunnsbréck geschafft gëtt, muss een den Ëmwee iwwer d'Landstrooss maachen.",
     "As long as work is being done on the motorway bridge, one has to take the detour along the country road."
    ]
   ],
   "drills": [
    [
     "Complete with one word: Géi eriwwer, … d'Luucht nach gréng ass. (as long as)",
     [
      "esoulaang"
     ]
    ],
    [
     "Complete with one word: … ech mech operéiere loossen, froen ech bei engem aneren Dokter eng zweet Meenung. (Before)",
     [
      "Ier",
      "Éier"
     ]
    ],
    [
     "Complete with the small s and the short form of du: Du bass vill manner nervös, zënterdeem … opgehal hues mat fëmmen.",
     [
      "s de"
     ]
    ],
    [
     "Tell a friend to cross while the light is still green. (start with Géi)",
     [
      "Géi eriwwer, esoulaang d'Luucht nach gréng ass."
     ]
    ],
    [
     "Say to a friend: You are much less nervous since you stopped smoking. (use zënterdeem)",
     [
      "Du bass vill manner nervös, zënterdeem s de opgehal hues mat fëmmen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the operation",
   "lines": [
    [
     "A",
     "Du gesäis midd aus.",
     "You look tired."
    ],
    [
     "B",
     "Ech konnt déi ganz Nuecht net schlofen.",
     "I couldn't sleep all night."
    ],
    [
     "A",
     "Wat ass lass?",
     "What's the matter?"
    ],
    [
     "B",
     "Den Dokter wëll mech operéieren.",
     "The doctor wants to operate on me."
    ],
    [
     "A",
     "Ier ech mech operéiere loossen, froen ech bei engem aneren Dokter eng zweet Meenung.",
     "Before I have surgery, I ask another doctor for a second opinion."
    ],
    [
     "B",
     "Dat ass eng gutt Iddi.",
     "That is a good idea."
    ],
    [
     "A",
     "Du bass vill manner nervös, zënterdeem s de opgehal hues mat fëmmen.",
     "You are much less nervous since you stopped smoking."
    ],
    [
     "B",
     "Jo, dat stëmmt.",
     "Yes, that's true."
    ]
   ],
   "qs": [
    {
     "q": "What does A do before having surgery?",
     "a": [
      "ask another doctor for a second opinion",
      "get a second opinion",
      "a second opinion"
     ]
    },
    {
     "q": "What has B given up?",
     "a": [
      "smoking"
     ]
    }
   ]
  },
  "text": {
   "title": "De Wee op d'Aarbecht",
   "kind": "Story",
   "paras": [
    [
     "Esoulaang un der Autobunnsbréck geschafft gëtt, muss een den Ëmwee iwwer d'Landstrooss maachen. Déi laang riicht Strooss ass eng richteg Rennstreck.",
     "As long as work is being done on the motorway bridge, one has to take the detour along the country road. That long straight road is a real racetrack."
    ],
    [
     "Wann et kal ass, kréien ech de Motor heiansdo net gestart. Da ginn ech zu Fouss.",
     "When it is cold, I sometimes can't get the engine started. Then I go on foot."
    ],
    [
     "Ier een iwwer d'Strooss geet, kuckt ee fir d'éischt no lénks an dann no riets. Géi eriwwer, esoulaang d'Luucht nach gréng ass.",
     "Before crossing the street, one looks first left and then right. Cross while the light is still green."
    ]
   ],
   "qs": [
    {
     "q": "Why is the detour necessary?",
     "a": [
      "work on the motorway bridge",
      "the motorway bridge is being worked on",
      "bridge work"
     ]
    },
    {
     "q": "What sometimes happens when it is cold?",
     "a": [
      "the engine won't start",
      "the engine doesn't start",
      "the car will not start"
     ]
    },
    {
     "q": "Which way should one look first?",
     "a": [
      "left",
      "to the left"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Fräiheet, Wëssenschaft, Demissioun: abstract nouns",
  "goal": "Pack a whole idea into one noun, as news and formal Luxembourgish do.",
  "can": [
   "Recognise abstract nouns in -heet, -keet, -schaft, -ung and -ioun",
   "Use them with the right article: Trotz der Demissioun …",
   "Turn a verb into a noun: d'Fotograféiere vun der Déierewelt"
  ],
  "words": [
   [
    "Fräiheet",
    "freedom",
    "n"
   ],
   [
    "Gerechtegkeet",
    "justice",
    "n"
   ],
   [
    "Opmierksamkeet",
    "attention",
    "n"
   ],
   [
    "d'Ongewëssheet",
    "the uncertainty",
    "n"
   ],
   [
    "d'Wëssenschaft",
    "science",
    "n"
   ],
   [
    "d'Bereetschaft",
    "the willingness",
    "n"
   ],
   [
    "Bildung",
    "education",
    "n"
   ],
   [
    "Demissioun",
    "resignation",
    "n"
   ],
   [
    "d'Situatioun",
    "the situation",
    "n"
   ],
   [
    "Kommitee",
    "committee",
    "n"
   ],
   [
    "Veräin",
    "club, association",
    "n"
   ],
   [
    "variéiert",
    "varies",
    "v"
   ],
   [
    "verbesseren",
    "to improve",
    "v"
   ],
   [
    "opgereegt",
    "upset, worked up",
    "v"
   ],
   [
    "Wënzer",
    "winegrower, winegrowers",
    "n"
   ],
   [
    "Kooperativ",
    "cooperative",
    "n"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns and verbs used as nouns",
   "summary": "Nouns in -heet, -keet, -schaft, -ung and -ioun name ideas and are feminine: Mir fuerdere Gerechtegkeet (We demand justice).",
   "body": [
    "**-heet** and **-keet** turn a quality into a thing. Fräi (free) gives **Fräiheet**: Wat ass **Fräiheet**? The ending -keet is in **Gerechtegkeet**: Mir fuerdere Gerechtegkeet.",
    "**-schaft**, **-ung** and **-ioun** also form nouns for ideas and actions: **d'Wëssenschaft**, **Bildung**, **Demissioun**. Nouns with these endings are feminine, so the dative article is **der**: an **der Bildung**, trotz **der Demissioun**.",
    "An abstract noun can replace a whole clause. Instead of saying that the committee resigned, the sentence can open with **Trotz der Demissioun vum ganze Kommitee** besteet de Veräi weider. The style becomes denser and more formal.",
    "An infinitive can also be a noun. **D'Fotograféiere vun der Déierewelt** gëtt dacks als selbstverständlech ugesinn. What would be the object follows with **vun**."
   ],
   "ex": [
    [
     "Mir fuerdere Gerechtegkeet.",
     "We demand justice."
    ],
    [
     "Trotz der Demissioun vum ganze Kommitee besteet de Veräi weider.",
     "Despite the resignation of the whole committee, the club continues to exist."
    ],
    [
     "D'Ongewëssheet nom Accident huet déi ganz Famill opgereegt.",
     "The uncertainty after the accident upset the whole family."
    ],
    [
     "Dës Internetsitten hu vill Opmierksamkeet kritt, virun allem an der Bildung.",
     "These websites have gotten a lot of attention, especially in education."
    ],
    [
     "D'Bereetschaft vun auslännesche Regierungen dës Dokumenter unzeerkennen, variéiert staark.",
     "The willingness of foreign governments to recognise these documents varies widely."
    ],
    [
     "D'Wëssenschaft fuerscht ëmmer nach no engem Heelmëttel géint Aids.",
     "Science is still searching for a cure for AIDS."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: We demand justice.",
     [
      "Mir fuerdere Gerechtegkeet."
     ]
    ],
    [
     "Ask in Luxembourgish: What is freedom?",
     [
      "Wat ass Fräiheet?"
     ]
    ],
    [
     "Complete with two words: Trotz … vum ganze Kommitee besteet de Veräi weider. (the resignation)",
     [
      "der Demissioun"
     ]
    ],
    [
     "Complete with one word: Dës Internetsitten hu vill … kritt. (attention)",
     [
      "Opmierksamkeet"
     ]
    ],
    [
     "Say in Luxembourgish, starting with Trotz: Despite the resignation of the whole committee, the club continues to exist.",
     [
      "Trotz der Demissioun vum ganze Kommitee besteet de Veräi weider."
     ]
    ]
   ],
   "mistake": [
    "Trotz dem Demissioun besteet de Veräi weider.",
    "Trotz der Demissioun besteet de Veräi weider.",
    "Nouns in -ioun are feminine, so the dative article is der."
   ]
  },
  "dialogue": {
   "title": "What happens to the club?",
   "lines": [
    [
     "A",
     "Wat gëtt et Neits?",
     "What's new?"
    ],
    [
     "B",
     "Trotz der Demissioun vum ganze Kommitee besteet de Veräi weider.",
     "Despite the resignation of the whole committee, the club continues to exist."
    ],
    [
     "A",
     "Wéi ass d'Situatioun elo?",
     "What is the situation now?"
    ],
    [
     "B",
     "Déi Saach ass nach an der Maach.",
     "The matter is still in the works."
    ],
    [
     "A",
     "A wat maacht Dir e Sonndeg?",
     "And what are you doing on Sunday?"
    ],
    [
     "B",
     "Den nächste Sonndeg organiséiert eise Veräin eng musikalesch Matinée.",
     "Next Sunday our club is organising a musical matinée."
    ]
   ],
   "qs": [
    {
     "q": "Who resigned?",
     "a": [
      "the whole committee",
      "the committee"
     ]
    },
    {
     "q": "What is planned for next Sunday?",
     "a": [
      "a musical matinée",
      "a musical matinee",
      "a matinée",
      "a matinee"
     ]
    }
   ]
  },
  "text": {
   "title": "E Veräin am Duerf",
   "kind": "Article",
   "paras": [
    [
     "E puer Wënzer aus dem Duerf hu sech an enger Kooperativ zesummegedoen. Dat huet vill Opmierksamkeet kritt.",
     "A few winegrowers from the village have joined together in a cooperative. That has attracted a lot of attention."
    ],
    [
     "Trotz der Demissioun vum ganze Kommitee besteet de Veräi weider. D'Ongewëssheet war grouss, mee d'Bereetschaft war nach méi grouss.",
     "Despite the resignation of the whole committee, the club continues to exist. The uncertainty was great, but the willingness was greater still."
    ],
    [
     "Den nächste Sonndeg organiséiert eise Veräin eng musikalesch Matinée. Et ass net all Dag Kiermes.",
     "Next Sunday our club is organising a musical matinée. Not every day is a funfair."
    ]
   ],
   "qs": [
    {
     "q": "Who joined together in a cooperative?",
     "a": [
      "a few winegrowers",
      "winegrowers",
      "winegrowers from the village"
     ]
    },
    {
     "q": "What was greater than the uncertainty?",
     "a": [
      "the willingness",
      "willingness"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Näischt iwwer de Knéi briechen: idioms",
  "goal": "Understand and use common idioms about haste, people, trust and indifference.",
  "can": [
   "Warn against haste with näischt iwwer de Knéi briechen",
   "Describe people with idioms: sech verdroen ewéi Hond a Kaz",
   "Voice distrust with Déi ganz Affär ass mir net geheier"
  ],
  "words": [
   [
    "iwwer de Knéi briechen",
    "to rush (a decision)",
    "phrase"
   ],
   [
    "ewéi Hond a Kaz",
    "like cat and dog",
    "phrase"
   ],
   [
    "engem ënner d'Haut goen",
    "to get under one's skin, to move one deeply",
    "phrase"
   ],
   [
    "kee gutt Hoer",
    "not a good word (literally: no good hair)",
    "phrase"
   ],
   [
    "op déi falsch Kaart",
    "on the wrong card; on the wrong option",
    "phrase"
   ],
   [
    "net vun hei bis duer",
    "(to think) not an inch ahead",
    "phrase"
   ],
   [
    "net geheier",
    "suspicious, uncanny",
    "phrase"
   ],
   [
    "op en Hoer",
    "by a hair's breadth, very nearly",
    "phrase"
   ],
   [
    "net hannen ewéi vir",
    "all the same, of no interest",
    "phrase"
   ],
   [
    "all Hänn voll ze doen",
    "more than enough to do",
    "phrase"
   ],
   [
    "Spatz",
    "sparrow",
    "n"
   ],
   [
    "Dauf",
    "pigeon, dove",
    "n"
   ],
   [
    "Affär",
    "affair, business",
    "n"
   ],
   [
    "Daach",
    "roof",
    "n"
   ],
   [
    "Saach",
    "matter, thing",
    "n"
   ]
  ],
  "grammar": {
   "title": "Idioms: fixed words, moving verb",
   "summary": "The picture in an idiom is fixed, while its verb and person follow normal grammar: Mir däerfen näischt iwwer de Knéi briechen (We must not rush anything).",
   "body": [
    "An idiom has a fixed core and a moving verb. In Mir däerfen näischt **iwwer de Knéi briechen** the core stays the same, while däerfen agrees with mir and the infinitive closes the sentence.",
    "Some idioms name the person affected in the dative. Déi Musek geet **engem** ënner d'Haut speaks about anybody. Déi ganz Affär ass **mir** net geheier speaks about me.",
    "Idioms that judge other people are strong. **Si hu kee gutt Hoer un him gelooss** means they criticised everything about him. **Hatt denkt net vun hei bis duer** calls someone thoughtless. Use such idioms with care.",
    "**Si verdroe sech ewéi Hond a Kaz** is ironic: sech verdroen means to get along, so the comparison turns the meaning round.",
    "**Op en Hoer** names a hair, but it means very nearly. The conditional **wier** shows that the thing did not happen: **Op en Hoer wier ech** ënner e Camion geroden!"
   ],
   "ex": [
    [
     "Mir däerfen näischt iwwer de Knéi briechen.",
     "We must not rush anything."
    ],
    [
     "Si verdroe sech ewéi Hond a Kaz.",
     "They get along like cat and dog."
    ],
    [
     "Déi Musek geet engem ënner d'Haut.",
     "That music gets under one's skin."
    ],
    [
     "Si hu kee gutt Hoer un him gelooss.",
     "They did not have a good word to say about him."
    ],
    [
     "Déi ganz Affär ass mir net geheier!",
     "I have a bad feeling about the whole business!"
    ],
    [
     "Op en Hoer wier ech ënner e Camion geroden!",
     "I very nearly ended up under a lorry!"
    ]
   ],
   "drills": [
    [
     "Warn your team with an idiom: We must not rush anything.",
     [
      "Mir däerfen näischt iwwer de Knéi briechen."
     ]
    ],
    [
     "Say with the animal idiom: They get along like cat and dog.",
     [
      "Si verdroe sech ewéi Hond a Kaz."
     ]
    ],
    [
     "Say with an idiom: He backed the wrong option. (use Kaart)",
     [
      "Hien huet op déi falsch Kaart gesat."
     ]
    ],
    [
     "Say with an idiom: That music gets under one's skin.",
     [
      "Déi Musek geet engem ënner d'Haut."
     ]
    ],
    [
     "Say with an idiom that the whole business seems suspicious to you. (start with Déi ganz Affär)",
     [
      "Déi ganz Affär ass mir net geheier!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A quick decision?",
   "lines": [
    [
     "A",
     "Den Tom wëll haut en neit Haus kafen.",
     "Tom wants to buy a new house today."
    ],
    [
     "B",
     "Mir däerfen näischt iwwer de Knéi briechen.",
     "We must not rush anything."
    ],
    [
     "A",
     "De Präis ass niddereg.",
     "The price is low."
    ],
    [
     "B",
     "De Präis ass niddereg, awer d'Qualitéit ass net ganz gutt.",
     "The price is low, but the quality isn't very good."
    ],
    [
     "A",
     "Hien denkt net vun hei bis duer.",
     "He doesn't think an inch ahead."
    ],
    [
     "B",
     "Déi ganz Affär ass mir net geheier!",
     "I have a bad feeling about the whole business!"
    ],
    [
     "A",
     "E Spatz a der Hand ass besser wéi eng Dauf um Daach.",
     "A bird in the hand is worth two in the bush."
    ],
    [
     "B",
     "Jo, du hues Recht.",
     "Yes, you're right."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom want to buy?",
     "a": [
      "a new house",
      "a house"
     ]
    },
    {
     "q": "What is wrong with the offer, according to B?",
     "a": [
      "the quality",
      "the quality is not very good"
     ]
    },
    {
     "q": "Does B want to decide quickly?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Zwee Kolleegen",
   "kind": "Story",
   "paras": [
    [
     "Si verdroe sech ewéi Hond a Kaz. Hien huet op déi falsch Kaart gesat.",
     "They get along like cat and dog. He backed the wrong option."
    ],
    [
     "Si hu kee gutt Hoer un him gelooss. Et ass mer net hannen ewéi vir.",
     "They did not have a good word to say about him. It is all the same to me."
    ],
    [
     "Kommt, mer bréngen déi Saach hanner eis! Mee mir däerfen näischt iwwer de Knéi briechen.",
     "Come on, let's put this matter behind us! But we must not rush anything."
    ]
   ],
   "qs": [
    {
     "q": "Do the two colleagues get on well?",
     "a": [
      "no"
     ]
    },
    {
     "q": "How does the writer feel about the criticism?",
     "a": [
      "indifferent",
      "doesn't care",
      "it is all the same"
     ]
    },
    {
     "q": "What should be avoided at the end?",
     "a": [
      "rushing",
      "rushing things",
      "haste"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Hien hätt Recht gehat: reporting at a distance",
  "goal": "Report what others said without vouching for it, using hätt, wier, géif and wéilt.",
  "can": [
   "Report a claim with hätt, wier or géif",
   "Leave out datt and keep normal word order: hatt wéilt net an deem Restaurant iessen",
   "Report a complaint formally: sech beschwéieren, datt … kritt hätten"
  ],
  "words": [
   [
    "hätt",
    "would have; had (reported)",
    "v"
   ],
   [
    "wier",
    "would be; was (reported)",
    "v"
   ],
   [
    "wéilt",
    "would want; wanted (reported)",
    "v"
   ],
   [
    "sot",
    "said (simple past of soen)",
    "v"
   ],
   [
    "gemengt",
    "thought, was of the opinion",
    "v"
   ],
   [
    "argumentéiert",
    "argued",
    "v"
   ],
   [
    "higewisen",
    "pointed out (with dorop)",
    "v"
   ],
   [
    "beschwéieren",
    "to complain (with sech)",
    "v"
   ],
   [
    "Recht",
    "right (in: to be right)",
    "n"
   ],
   [
    "Géigendeel",
    "opposite",
    "n"
   ],
   [
    "d'Bedéngungen",
    "the conditions",
    "n"
   ],
   [
    "ausgaangen",
    "assumed (with vun); gone out",
    "v"
   ],
   [
    "reegelméisseg",
    "regular, regularly",
    "adj"
   ],
   [
    "eréischt",
    "only, not until",
    "adv"
   ],
   [
    "Restaurant",
    "restaurant",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech with the conditional forms",
   "summary": "Hätt, wier, géif and wéilt can mark words as somebody else's claim: D'Mary sot, hatt wéilt net an deem Restaurant iessen (Mary said she did not want to eat at that restaurant).",
   "body": [
    "To report a claim without taking responsibility for it, Luxembourgish can use the conditional form of the verb: hunn gives **hätt**, sinn gives **wier**, wëllen gives **wéilt**. D'Mary sot, hatt **wéilt** net an deem Restaurant iessen.",
    "There are two patterns. Without datt, the report keeps main-clause order: E puer Leit hu gemengt, **hien hätt Recht gehat**. With **datt**, the conjugated verb goes to the end: …, datt de Sonnesystem sech ëm d'Äerd **beweege géif**.",
    "For something already finished, combine the participle with **hätt** or **wier**: …, datt se hir … Neijooschkaarten net **kritt hätten**. Verbs that take sinn use wier: datt d'Exporter … **gefall wieren**.",
    "Other verbs use **géif** plus the infinitive: datt sech d'Bedéngungen … **verbessere géifen**. Be careful: **géif** can also be the conditional of ginn itself, as in **et géif keen Unzeeche** (there was said to be no sign).",
    "The ordinary verb form is also possible. News texts often use it after datt: … huet gesot, datt am ganze Land keng Schied **gemellt goufen**."
   ],
   "ex": [
    [
     "D'Mary sot, hatt wéilt net an deem Restaurant iessen.",
     "Mary said she didn't want to eat at that restaurant."
    ],
    [
     "De Pacific Tsunami Warning Center huet gesot, et géif keen Unzeeche fir en Tsunami.",
     "The Pacific Tsunami Warning Center said that there was no indication of a tsunami."
    ],
    [
     "D'Pittman huet dorop higewisen, datt sech d'Bedéngungen eréischt am Laf vun der nächster Woch verbessere géifen.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "De Problem ass den 1. Januar ugaang, wéi Dose vun Awunner ugefaangen hunn, sech bei der Postfilial vun Obanazawa ze beschwéieren, datt se hir traditionell a reegelméisseg Neijooschkaarten net kritt hätten.",
     "The issue started on January 1st when dozens of local residents started complaining to the Obanazawa Post Office that they hadn't received their traditional and regular New Year cards."
    ],
    [
     "E puer Leit hu gemengt, hien hätt Recht gehat, awer sëlleg Leit si vum Géigendeel ausgaangen; datt de Sonnesystem sech ëm d'Äerd beweege géif, inklusiv der Sonn (an esouguer den anere Stären).",
     "Some people thought he was right but many people believed the opposite: that the Solar System moved around the Earth, including the Sun (and even the other stars)."
    ]
   ],
   "drills": [
    [
     "Report without datt: Mary said she didn't want to eat at that restaurant. (start with D'Mary sot and use hatt and wéilt)",
     [
      "D'Mary sot, hatt wéilt net an deem Restaurant iessen."
     ]
    ],
    [
     "Complete with one word: E puer Leit hu gemengt, hien … Recht gehat. (conditional of hunn)",
     [
      "hätt"
     ]
    ],
    [
     "Complete with one word: De Center huet gesot, et … keen Unzeeche fir en Tsunami. (conditional of ginn)",
     [
      "géif"
     ]
    ],
    [
     "Complete with two words, the infinitive first: D'Pittman huet dorop higewisen, datt sech d'Bedéngungen … . (would improve)",
     [
      "verbessere géifen"
     ]
    ],
    [
     "Complete with two words, the participle first: Si hunn ugefaangen, sech ze beschwéieren, datt se hir Neijooschkaarten net … . (had received, as a reported claim)",
     [
      "kritt hätten"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Mary say?",
   "lines": [
    [
     "A",
     "Wou ass d'Mary?",
     "Where is Mary?"
    ],
    [
     "B",
     "Hatt ass doheem.",
     "She is at home."
    ],
    [
     "A",
     "Firwat kënnt hatt net mat?",
     "Why isn't she coming along?"
    ],
    [
     "B",
     "D'Mary sot, hatt wéilt net an deem Restaurant iessen.",
     "Mary said she didn't want to eat at that restaurant."
    ],
    [
     "A",
     "An den Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Den Tom sot, hien hätt keng Zäit.",
     "Tom said he had no time."
    ],
    [
     "A",
     "Stëmmt dat?",
     "Is that true?"
    ],
    [
     "B",
     "Ech weess et net. Duerno sot hien, hie wier krank.",
     "I don't know. Afterwards he said he was ill."
    ]
   ],
   "qs": [
    {
     "q": "What is Mary's reason for not coming?",
     "a": [
      "she doesn't want to eat at that restaurant",
      "she didn't want to eat at that restaurant",
      "the restaurant"
     ]
    },
    {
     "q": "Which reason did Tom give first?",
     "a": [
      "no time",
      "he had no time"
     ]
    },
    {
     "q": "Which reason did Tom give afterwards?",
     "a": [
      "he was ill",
      "illness",
      "he was sick"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You manage a post office. Write a short formal report (100–130 words) on a complaint: what residents said they had not received, what your colleague replied, and what you will do.",
   "sub": "Reports claims with hätt, wier or géif, and keeps the ordinary verb form for what is certain.",
   "use": [
    "beschwéieren",
    "hätt",
    "reegelméisseg"
   ],
   "model": [
    "De Problem ass den 1. Januar ugaang. Dose vun Awunner hunn ugefaangen, sech bei eiser Postfilial ze beschwéieren, datt se hir traditionell a reegelméisseg Neijooschkaarten net kritt hätten. Eng Fra sot, si hätt keng eenzeg Kaart kritt, obwuel hir Schwëster all Joer eng schécke géif. E Mann huet gesot, hien hätt zweemol ugeruff, mee et wier keen do gewiescht. Mäi Kolleg huet geäntwert, dat wier net schlëmm an d'Kaarte géife geschwënn kommen. Dës Äntwert war net richteg. Mir mussen elo erausfannen, wou d'Kaarte sinn. Ech schwätzen haut mat de Bréifdréier. Duerno ruffen ech all Awunner un, déi sech beschwéiert hunn. Wa mir d'Kaarte fonnt hunn, gi se nach de selwechten Dag verdeelt. Mir entschëllegen eis fir d'Verspéidung.",
    "Claims stand in the conditional; the date, the plan and the apology stand in the ordinary form. The people and their statements are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Knapp, ronn, Prozent: describing figures and trends",
  "goal": "Describe shares, estimates and developments precisely.",
  "can": [
   "Give a share: 20 Prozent vum Waasser, een Drëttel",
   "Mark an estimate with knapp, ronn, iwwer or ongeféier",
   "Describe a trend with wuessen, klammen and an d'Luucht goen"
  ],
  "words": [
   [
    "Prozent",
    "per cent",
    "n"
   ],
   [
    "Drëttel",
    "third (one of three parts)",
    "n"
   ],
   [
    "d'Zuel",
    "the number",
    "n"
   ],
   [
    "knapp",
    "just under, barely",
    "adv"
   ],
   [
    "ronn",
    "around, roughly; round",
    "adj"
   ],
   [
    "mindestens",
    "at least",
    "adv"
   ],
   [
    "gewuess",
    "grown",
    "v"
   ],
   [
    "klammen",
    "to climb, to rise",
    "v"
   ],
   [
    "massiv",
    "massive, massively",
    "adj"
   ],
   [
    "an d'Luucht goen",
    "to go up sharply, to shoot up",
    "phrase"
   ],
   [
    "Gehälter",
    "salaries",
    "n"
   ],
   [
    "d'Forschett",
    "the range, the spread; the fork",
    "n"
   ],
   [
    "weltwäit",
    "worldwide",
    "adj"
   ],
   [
    "plazeweis",
    "in places",
    "adv"
   ],
   [
    "dramatesch",
    "dramatic, dramatically",
    "adj"
   ],
   [
    "obdachlos",
    "homeless",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Shares, estimates and developments",
   "summary": "Figures need a share, a degree of exactness and a direction: D'Forschett vun de Gehälter ass méi grouss ginn (The range of salaries has widened).",
   "body": [
    "A share is **Prozent** or **een Drëttel** followed by **vun** or **vum**. The verb can be singular, as in Ganz 20 **Prozent vum Waasser** … **kënnt** aus dem Amazonas, or plural, as in drësseg Prozent vu Machu Picchu **waren** restauréiert.",
    "Small words say how exact the figure is. **Knapp** is slightly below: **knapp** 9,7 Kilometer breet. **Iwwer** is above: **Iwwer** 4 Millioune Mënschen. **Ronn** and **ongeféier** allow either: Vun de **ronn** 24 000 bekannte Meteoriten …",
    "For growth over a period, **wuessen** takes **sinn**: An de leschten 20 Joer **ass** d'Zuel vun de kannerfrëndlechen Optiounen … **exponentiell gewuess**.",
    "For the result of a change, use **méi** plus an adjective and **ginn**: D'Forschett vun de Gehälter **ass méi grouss ginn**.",
    "**An d'Luucht goen** paints a sharp rise: Wann d'Loyere weider esou massiv **an d'Luucht ginn**, riskéiere vill Leit, obdachlos ze ginn. **Klammen** is the neutral verb: eng Zuel, déi nach **klamme** wäert."
   ],
   "ex": [
    [
     "D'Forschett vun de Gehälter ass méi grouss ginn.",
     "The range of salaries has widened."
    ],
    [
     "Ganz 20 Prozent vum Waasser, dat vun de Flëss weltwäit an d'Ozeaner fléisst, kënnt aus dem Amazonas.",
     "A full 20 percent of the water that flows from the world's rivers into the oceans comes from the Amazon."
    ],
    [
     "An de leschten 20 Joer ass d'Zuel vun de kannerfrëndlechen Optiounen an Uptown Charlotte exponentiell gewuess.",
     "In the past 20 years, the number of child-friendly options in Uptown Charlotte has grown exponentially."
    ],
    [
     "Den Amazonas ass de breetste Floss op der Äerd, plazeweis knapp 9,7 Kilometer breet.",
     "The Amazon is the widest river on Earth, in places just under 9.7 kilometres wide."
    ],
    [
     "Wann d'Loyere weider esou massiv an d'Luucht ginn, riskéiere vill Leit, obdachlos ze ginn.",
     "If rents keep shooting up so massively, many people risk becoming homeless."
    ],
    [
     "Am Joer 1976 waren drësseg Prozent vu Machu Picchu restauréiert an d'Restauréierung geet bis haut weider.",
     "By 1976, thirty percent of Machu Picchu had been restored, and restoration continues to this day."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: The range of salaries has widened. (use Forschett and méi grouss)",
     [
      "D'Forschett vun de Gehälter ass méi grouss ginn."
     ]
    ],
    [
     "Complete with one word: Den Amazonas ass plazeweis … 9,7 Kilometer breet. (just under)",
     [
      "knapp"
     ]
    ],
    [
     "Complete with one word: An de leschten 20 Joer ass d'Zuel exponentiell … . (grown)",
     [
      "gewuess"
     ]
    ],
    [
     "Complete with the idiom for shooting up: Wann d'Loyere weider esou massiv … , riskéiere vill Leit, obdachlos ze ginn.",
     [
      "an d'Luucht ginn"
     ]
    ],
    [
     "Complete with two words: Am Joer 1976 waren … vu Machu Picchu restauréiert. (thirty percent)",
     [
      "drësseg Prozent"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rents in the city",
   "lines": [
    [
     "A",
     "Wou läit de Problem?",
     "What's the problem?"
    ],
    [
     "B",
     "D'Loyere ginn an d'Luucht.",
     "Rents are shooting up."
    ],
    [
     "A",
     "A wéi ass et mat de Gehälter?",
     "And what about salaries?"
    ],
    [
     "B",
     "D'Forschett vun de Gehälter ass méi grouss ginn.",
     "The range of salaries has widened."
    ],
    [
     "A",
     "Wat bedeit dat?",
     "What does that mean?"
    ],
    [
     "B",
     "Wann d'Loyere weider esou massiv an d'Luucht ginn, riskéiere vill Leit, obdachlos ze ginn.",
     "If rents keep shooting up so massively, many people risk becoming homeless."
    ]
   ],
   "qs": [
    {
     "q": "What is rising sharply?",
     "a": [
      "rents",
      "the rents",
      "rent"
     ]
    },
    {
     "q": "What has happened to the range of salaries?",
     "a": [
      "it has widened",
      "it has become bigger",
      "it has grown"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Esouwuel … ewéi och, net nëmmen … mee och: paired connectors",
  "goal": "Balance ideas across a sentence with pairs of connectors.",
  "can": [
   "Add two equal points with esouwuel … ewéi och",
   "Strengthen a point with net nëmmen … mee och",
   "Give alternatives with entweeder … oder and a proportion with wat … wat"
  ],
  "words": [
   [
    "esouwuel",
    "both (with ewéi och)",
    "conj"
   ],
   [
    "ewéi och",
    "and also (after esouwuel)",
    "conj"
   ],
   [
    "net nëmmen",
    "not only",
    "phrase"
   ],
   [
    "mee och",
    "but also",
    "phrase"
   ],
   [
    "entweeder",
    "either",
    "conj"
   ],
   [
    "dréchen",
    "dry",
    "adj"
   ],
   [
    "voller Waasser",
    "full of water",
    "phrase"
   ],
   [
    "Spiller",
    "games; players",
    "n"
   ],
   [
    "d'Blieder",
    "the leaves",
    "n"
   ],
   [
    "Wuerzelen",
    "roots",
    "n"
   ],
   [
    "Äscht",
    "branches",
    "n"
   ],
   [
    "Grond",
    "bottom, ground; reason",
    "n"
   ],
   [
    "Schlucht",
    "canyon, gorge",
    "n"
   ],
   [
    "Stär",
    "star",
    "n"
   ],
   [
    "aktiv",
    "active",
    "adj"
   ],
   [
    "aggressiv",
    "aggressive",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Paired connectors and wat … wat",
   "summary": "Esouwuel … ewéi och joins two equal points: Esouwuel Golf ewéi och Rugby ginn erëm Disziplinne vun den Olympesche Spiller (Both golf and rugby are becoming Olympic disciplines again).",
   "body": [
    "**Esouwuel … ewéi och** gives two points the same weight. With two subjects the verb here is plural: **Esouwuel Golf ewéi och Rugby ginn** erëm Disziplinne vun den Olympesche Spiller.",
    "**Net nëmmen … mee och** makes the second point the more striking one: **net nëmmen** d'Blieder, **mee och** déi ganz zéi Äscht a Wuerzelen. Put each half directly before the words it compares.",
    "**Entweeder … oder** offers alternatives. It stands before the first of them: … vun enger Schlucht ze goen, déi **entweeder** dréchen **oder** voller Waasser ass.",
    "For the more …, the more …, Luxembourgish repeats **wat**. In this sentence both halves put the verb at the end: **Wat** d'Rossby-Zuel **méi kleng ass**, **wat** de Stär … **manner aktiv ass**."
   ],
   "ex": [
    [
     "Esouwuel Golf ewéi och Rugby ginn erëm Disziplinne vun den Olympesche Spiller.",
     "Both golf and rugby are becoming disciplines of the Olympic Games again."
    ],
    [
     "D'Zänn vun engem Triceratops wieren an der Lag gewiescht, net nëmmen d'Blieder, mee och déi ganz zéi Äscht a Wuerzelen ze zermalmen.",
     "A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "Bei Canyoning geet et dorëm op de Grond vun enger Schlucht ze goen, déi entweeder dréchen oder voller Waasser ass.",
     "Canyoning is about going to the bottom of a canyon that is either dry or full of water."
    ],
    [
     "Wat d'Rossby-Zuel méi kleng ass, wat de Stär a Bezuch op d'magnéitesch Ëmkéierunge manner aktiv ass.",
     "The smaller the Rossby number, the less active the star with respect to magnetic reversals."
    ],
    [
     "All Déieren, déi ursprénglech op d'Insel komm sinn, sinn entweeder geschwomm, geflunn oder um Waasser gedriwwen.",
     "All animals that originally came to the island swam, flew or floated there."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: Both golf and rugby are becoming disciplines of the Olympic Games again. (start with Esouwuel)",
     [
      "Esouwuel Golf ewéi och Rugby ginn erëm Disziplinne vun den Olympesche Spiller."
     ]
    ],
    [
     "Complete with two words: net nëmmen d'Blieder, … déi ganz zéi Äscht (but also)",
     [
      "mee och"
     ]
    ],
    [
     "Say in Luxembourgish: either dry or full of water",
     [
      "entweeder dréchen oder voller Waasser"
     ]
    ],
    [
     "Complete with one word: Wat d'Rossby-Zuel méi kleng ass, … de Stär manner aktiv ass. (the less)",
     [
      "wat"
     ]
    ],
    [
     "Complete with one word: … Golf ewéi och Rugby ginn erëm Disziplinne vun den Olympesche Spiller. (both)",
     [
      "Esouwuel"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a holiday",
   "lines": [
    [
     "A",
     "Mir fueren dëst Joer an den Norden an d'Vakanz.",
     "This year we're going north on holiday."
    ],
    [
     "B",
     "Wat kënne mir do maachen?",
     "What can we do there?"
    ],
    [
     "A",
     "Net nëmme wanderen, mee och schwammen.",
     "Not only hike but also swim."
    ],
    [
     "B",
     "Wat d'Waasser méi kal ass, wat ech manner gär schwammen.",
     "The colder the water is, the less I like swimming."
    ],
    [
     "A",
     "Wat wëllst du dann?",
     "What do you want, then?"
    ],
    [
     "B",
     "Mir fueren entweeder op Roum oder op Paräis!",
     "We go either to Rome or to Paris!"
    ],
    [
     "A",
     "Abee gutt, da maache mer dat esou!",
     "All right then, let's do it like that!"
    ]
   ],
   "qs": [
    {
     "q": "What puts B off swimming?",
     "a": [
      "cold water",
      "the cold water"
     ]
    },
    {
     "q": "Which two cities does B suggest?",
     "a": [
      "Rome and Paris",
      "Rome or Paris",
      "Paris and Rome"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dorop, dovun, wouduerch: holding a text together",
  "goal": "Link sentences tightly with da-words and wou-words.",
  "can": [
   "Announce a clause with dovun or dorop: hänkt dovun of, wéi …",
   "Comment on a whole sentence with wouduerch or woubäi",
   "Give examples from a group with dorënner"
  ],
  "words": [
   [
    "dovun",
    "of it, on it, from it",
    "adv"
   ],
   [
    "dorop",
    "on it, to it; after that",
    "adv"
   ],
   [
    "dorënner",
    "among them, including",
    "adv"
   ],
   [
    "wouduerch",
    "as a result of which",
    "adv"
   ],
   [
    "woubäi",
    "with; whereby",
    "adv"
   ],
   [
    "woufir",
    "for which, what for",
    "adv"
   ],
   [
    "ofhänken",
    "to depend (with dovun or vun)",
    "v"
   ],
   [
    "Stress",
    "stress",
    "n"
   ],
   [
    "Krall",
    "claw",
    "n"
   ],
   [
    "d'Auswierkung",
    "the effect, the impact",
    "n"
   ],
   [
    "Gehier",
    "brain",
    "n"
   ],
   [
    "hiweist",
    "points, indicates (with dorop)",
    "v"
   ],
   [
    "derbäi",
    "in addition; present",
    "adv"
   ],
   [
    "niewent",
    "beside; in addition to",
    "prep"
   ],
   [
    "enthalen",
    "to contain",
    "v"
   ],
   [
    "geféierlech",
    "dangerous",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Da-words and wou-words for cohesion",
   "summary": "A da-word can point to a clause that follows, and a wou-word looks back at what was said: D'Auswierkung hänkt dovun of, wéi dacks … (The effect depends on how often …).",
   "body": [
    "When a verb needs a preposition but a whole clause follows, a da-word holds the place. Ofhänken needs vun, so: D'Auswierkung **hänkt dovun of, wéi dacks** Äert Gehier … versicht, luzid ze dreemen.",
    "**Dorop** does the same for verbs with op: dann **uecht dorop, datt** Dir e Boomerang hutt, deen dofir gemaach ass, zeréckzekommen. At the start of a sentence dorop can mean after that: **Dorop** sinn néng weider Gurue gefollegt.",
    "**Wouduerch** looks back at what was said and gives the result. The verb goes to the end: Seng zweet Krall war méi grouss, **wouduerch hien den Numm Hesperonychus kritt huet**.",
    "**Woubäi** adds a detail: …, **woubäi** typesch Ticketen ongeféier 7.000 ¥ **kaschten**. **Woufir** belongs to a verb with fir: Et ass näischt, **woufir** ee sech schumme sollt.",
    "**Dorënner** picks examples out of a group: geféierlech Veronrengegungen, **dorënner Methanol**. **Derbäi** adds one more point: kënnt elo nach **derbäi, datt** d'Kanner krank sinn."
   ],
   "ex": [
    [
     "D'Auswierkung hänkt dovun of, wéi dacks Äert Gehier pro Nuecht versicht, luzid ze dreemen.",
     "The effect depends on how often your brain tries to dream lucidly per night."
    ],
    [
     "Dës Ufuerderunge kënnen dacks dovun ofhänken, wéi eng Länner e Reesende besicht huet oder besiche wëll.",
     "These requirements may often depend on what countries a traveller has visited or intends to visit."
    ],
    [
     "Seng zweet Krall war méi grouss, wouduerch hien den Numm Hesperonychus kritt huet, wat \"westlech Krall\" bedeit.",
     "Its second claw was larger, which is how it got the name Hesperonychus, meaning \"western claw\"."
    ],
    [
     "Niewent deem ganze Stress op der Aarbecht kënnt elo nach derbäi, datt d'Kanner krank sinn.",
     "On top of all the stress at work, the children are now ill as well."
    ],
    [
     "Illegal Drëppe kënne verschidde geféierlech Veronrengegungen enthalen, dorënner Methanol, deen och a klengen Dosissen blann maachen oder zum Doud féiere kann.",
     "Illegal spirits can contain various dangerous impurities, including methanol, which can cause blindness or death even in small doses."
    ],
    [
     "Et gëtt erwaart, datt déi meescht Veranstaltungsticketen tëschent 2.500 ¥ an 130.000 ¥ kaschten, woubäi typesch Ticketen ongeféier 7.000 ¥ kaschten.",
     "It is expected that most event tickets will cost between ¥2,500 and ¥130,000, with typical tickets costing around ¥7,000."
    ]
   ],
   "drills": [
    [
     "Complete with two words: D'Auswierkung hänkt … , wéi dacks Dir dat maacht. (the da-word, then the separated part of ofhänken)",
     [
      "dovun of"
     ]
    ],
    [
     "Complete with one wou-word: Seng zweet Krall war méi grouss, … hien den Numm Hesperonychus kritt huet. (as a result of which)",
     [
      "wouduerch"
     ]
    ],
    [
     "Complete with one word: geféierlech Veronrengegungen, … Methanol (including)",
     [
      "dorënner"
     ]
    ],
    [
     "Complete with one wou-word: Et ass näischt, … ee sech schumme sollt. (for which)",
     [
      "woufir"
     ]
    ],
    [
     "Say in Luxembourgish: On top of all the stress at work, the children are now ill as well. (start with Niewent deem ganze Stress and use derbäi)",
     [
      "Niewent deem ganze Stress op der Aarbecht kënnt elo nach derbäi, datt d'Kanner krank sinn."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Too much at once",
   "lines": [
    [
     "A",
     "Dir gesitt midd aus.",
     "You look tired. (formal)"
    ],
    [
     "B",
     "Niewent deem ganze Stress op der Aarbecht kënnt elo nach derbäi, datt d'Kanner krank sinn.",
     "On top of all the stress at work, the children are now ill as well."
    ],
    [
     "A",
     "Et ass näischt, woufir ee sech schumme sollt. Braucht Dir méi Zäit?",
     "It is nothing to be ashamed of. Do you need more time?"
    ],
    [
     "B",
     "Dat hänkt dovun of, wéi vill Zäit mir hunn.",
     "That depends on how much time we have."
    ],
    [
     "A",
     "Mir hunn dräi Wochen.",
     "We have three weeks."
    ],
    [
     "B",
     "Iech soen ech besonnesch Merci!",
     "I thank you in particular!"
    ]
   ],
   "qs": [
    {
     "q": "What has been added to B's stress at work?",
     "a": [
      "the children are ill",
      "the children are sick",
      "sick children"
     ]
    },
    {
     "q": "How long do they have?",
     "a": [
      "three weeks",
      "3 weeks"
     ]
    }
   ]
  },
  "text": {
   "title": "Virun der Rees",
   "kind": "Article",
   "paras": [
    [
     "Et gëtt vill Saachen, déi Dir berücksichtege musst, éier a wann Dir anzwousch hi reest. Dës Ufuerderunge kënnen dacks dovun ofhänken, wéi eng Länner e Reesende besicht huet oder besiche wëll.",
     "There are many things you have to take into consideration before and when you travel somewhere. These requirements may often depend on what countries a traveller has visited or intends to visit."
    ],
    [
     "Uecht dorop, datt Äre Pass gülteg ass. Dir braucht och e puer aner Saachen, dorënner eng Kreditkaart.",
     "Make sure that your passport is valid. You also need a few other things, including a credit card."
    ],
    [
     "Well d'distriktiwwergräifend Busser dacks voll sinn, gëtt empfuel, e puer Deeg am Viraus en Ticket ze kafen. De Präis hänkt dovun of, wéini Dir fuert.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance. The price depends on when you travel."
    ]
   ],
   "qs": [
    {
     "q": "What may travel requirements depend on?",
     "a": [
      "the countries visited",
      "what countries a traveller has visited",
      "which countries you have visited or want to visit"
     ]
    },
    {
     "q": "What must be valid?",
     "a": [
      "the passport",
      "your passport",
      "passport"
     ]
    },
    {
     "q": "What does the price depend on?",
     "a": [
      "when you travel",
      "the time of travel"
     ]
    }
   ]
  }
 }
]);
