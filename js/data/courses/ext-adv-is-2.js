import { advBlock } from './_adv.js';

// Icelandic B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IS_2 = advBlock('is', 34, [
 {
  "level": "A1",
  "title": "Ekki: saying no",
  "goal": "Say that something is not so with ekki, and use ekkert and enginn for “nothing” and “no one”.",
  "can": [
   "I can negate a statement with ekki: Ég er ekki hér.",
   "I can say nothing or no one with ekkert and enginn: Ég sá ekkert; Enginn veit.",
   "I can forbid with ekki: Ekki tala svona hratt."
  ],
  "words": [
   [
    "ekki",
    "not",
    "adv"
   ],
   [
    "ekkert",
    "nothing, no",
    "pron"
   ],
   [
    "enginn",
    "no one, nobody",
    "pron"
   ],
   [
    "aldrei",
    "never",
    "adv"
   ],
   [
    "hér",
    "here",
    "adv"
   ],
   [
    "tilbúinn",
    "ready",
    "adj"
   ],
   [
    "viss",
    "sure",
    "adj"
   ],
   [
    "bókina",
    "the book (accusative)",
    "n"
   ],
   [
    "hratt",
    "fast",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Negation with ekki",
   "summary": "Icelandic puts ekki after the verb: Ég er ekki hér means “I am not here”.",
   "body": [
    "Use **ekki** after the verb to negate a statement: **Ég er ekki hér** (“I’m not here”), **Hann er ekki hér** (“He is not here”), **Ég kem ekki í dag** (“I am not coming today”). The word order is the ordinary one with ekki placed straight after the verb.",
    "When the sentence has an infinitive, ekki still follows the first verb: **Ég vil ekki lesa bókina** (“I don’t want to read the book”). With a pronoun object ekki can end the clause: **Mér líkar þetta ekki** (“I don’t like this”).",
    "For “nothing” and “no one” use **ekkert** and **enginn**: **Ég sá ekkert** (“I saw nothing”), **Enginn veit** (“No one knows”). Negative commands begin with ekki: **Ekki tala svona hratt** (“Don’t speak so fast”).",
    "The answer “no” is **nei**, as in **Já eða nei?** (“Yes or no?”)."
   ],
   "ex": [
    [
     "Ég er ekki hér.",
     "I'm not here."
    ],
    [
     "Hann er ekki hér.",
     "He is not here."
    ],
    [
     "Ég kem ekki í dag.",
     "I am not coming today."
    ],
    [
     "Ég vil ekki lesa bókina.",
     "I don't want to read the book."
    ],
    [
     "Ég sá ekkert.",
     "I saw nothing."
    ],
    [
     "Enginn veit.",
     "No one knows."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I’m not here.",
     [
      "Ég er ekki hér."
     ]
    ],
    [
     "Say in Icelandic: He is not here.",
     [
      "Hann er ekki hér."
     ]
    ],
    [
     "Say in Icelandic: I am not coming today.",
     [
      "Ég kem ekki í dag."
     ]
    ],
    [
     "Say in Icelandic: I don’t want to read the book.",
     [
      "Ég vil ekki lesa bókina."
     ]
    ],
    [
     "Say in Icelandic: I saw nothing.",
     [
      "Ég sá ekkert."
     ]
    ],
    [
     "Say in Icelandic: Don’t speak so fast.",
     [
      "Ekki tala svona hratt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ég kem ekki",
   "lines": [
    [
     "A",
     "Ertu tilbúinn?",
     "Are you ready?"
    ],
    [
     "B",
     "Ég er ekki tilbúinn.",
     "I am not ready."
    ],
    [
     "A",
     "Af hverju geturðu ekki komið?",
     "Why can’t you come?"
    ],
    [
     "B",
     "Ég kem ekki í dag.",
     "I am not coming today."
    ],
    [
     "A",
     "Er hann hér?",
     "Is he here?"
    ],
    [
     "B",
     "Hann er ekki hér.",
     "He is not here."
    ],
    [
     "A",
     "Sástu eitthvað?",
     "Did you see anything?"
    ],
    [
     "B",
     "Ég sá ekkert.",
     "I saw nothing."
    ]
   ],
   "qs": [
    {
     "q": "Is B ready?",
     "a": [
      "no",
      "not ready"
     ]
    },
    {
     "q": "What did B see?",
     "a": [
      "nothing"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Icelandic saying where you are not, that you are not coming today, what you do not know and that you saw nothing. Place ekki after the verb.",
   "sub": "Each sentence is negative; ekki follows the verb and ekkert or enginn appears at least once.",
   "use": [
    "ekki",
    "ekkert",
    "enginn"
   ],
   "model": [
    "Ég er ekki hér. Ég kem ekki í dag. Ég er ekki viss um þetta. Ég sá ekkert. Enginn veit.",
    "Every negation is built with ekki after the verb, ending with ekkert and enginn."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and informal you: Gjörið svo vel",
  "goal": "Welcome, offer and take leave politely with the courtesy forms gjörið, verið and afsakið.",
  "can": [
   "I can invite someone politely: Gjörið svo vel að fá yður sæti.",
   "I can say goodbye with Verið þið blessuð.",
   "I can offer and apologise: Má ég bjóða þér …?; Afsakið með það."
  ],
  "words": [
   [
    "gjörið",
    "please (formal, plural)",
    "verb"
   ],
   [
    "yður",
    "you (formal)",
    "pron"
   ],
   [
    "ykkur",
    "you (plural)",
    "pron"
   ],
   [
    "sæti",
    "seat",
    "n"
   ],
   [
    "verið",
    "be (plural or polite)",
    "verb"
   ],
   [
    "blessuð",
    "blessed (as in goodbye)",
    "adj"
   ],
   [
    "afsakið",
    "excuse, sorry (polite)",
    "verb"
   ],
   [
    "bjóða",
    "to offer",
    "verb"
   ],
   [
    "bita",
    "piece (accusative)",
    "n"
   ],
   [
    "kökunni",
    "the cake (dative)",
    "n"
   ],
   [
    "líður",
    "feels",
    "verb"
   ],
   [
    "klaufaskapinn",
    "clumsiness",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: polite forms and plural imperatives",
   "summary": "For courtesy Icelandic uses plural-looking forms: Gjörið svo vel að fá yður sæti.",
   "body": [
    "The informal way to address one person is **þú** (with commands such as **Komdu þér niður!**, “Get down!”). Polite requests and farewells use the plural imperative ending **-ið**: **Gjörið svo vel að fá yður sæti** (“Please have a seat”), **Afsakið með það** (“Sorry about that”), **Verið þið blessuð** (“Goodbye!”).",
    "The formal pronoun is **yður**. The corpus has a matched pair with the same English gloss: **Gjörið svo vel að fá yður sæti** and **Gjörið svo vel að fá ykkur sæti** (“Please have a seat”). With ykkur the host speaks to several people; with yður the formal singular is meant. The pronoun list calls **þér** the V-form of “you”.",
    "Everyday politeness with a friendly tone uses **þér** as an ordinary dative: **Hvernig líður þér?** (“How are you?”) and **Má ég bjóða þér annan bita af kökunni?** (“Can I offer you another piece of cake?”).",
    "Use the -ið forms with guests, customers and groups, and the plain imperative with friends and children."
   ],
   "ex": [
    [
     "Gjörið svo vel að fá yður sæti.",
     "Please have a seat."
    ],
    [
     "Gjörið svo vel að fá ykkur sæti.",
     "Please have a seat."
    ],
    [
     "Verið þið blessuð.",
     "Goodbye!"
    ],
    [
     "Afsakið með það.",
     "Sorry about that."
    ],
    [
     "Hvernig líður þér?",
     "How are you?"
    ],
    [
     "Má ég bjóða þér annan bita af kökunni?",
     "Can I offer you another piece of cake?"
    ]
   ],
   "drills": [
    [
     "Politely say in Icelandic: Please have a seat.",
     [
      "Gjörið svo vel að fá yður sæti.",
      "Gjörið svo vel að fá ykkur sæti."
     ]
    ],
    [
     "Say goodbye to a group in Icelandic.",
     [
      "Verið þið blessuð."
     ]
    ],
    [
     "Say in Icelandic: Sorry about that.",
     [
      "Afsakið með það."
     ]
    ],
    [
     "Ask in Icelandic: How are you?",
     [
      "Hvernig líður þér?"
     ]
    ],
    [
     "Offer cake in Icelandic: Can I offer you another piece of cake?",
     [
      "Má ég bjóða þér annan bita af kökunni?"
     ]
    ],
    [
     "Say in Icelandic: Excuse my clumsiness.",
     [
      "Afsakið klaufaskapinn í mér."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Í heimsókn",
   "lines": [
    [
     "A",
     "Góðan daginn, hvað má bjóða þér?",
     "Good day, what can I offer you?"
    ],
    [
     "B",
     "Get ég fengið kaffi og kleinu?",
     "Can I have a coffee and a kleina?"
    ],
    [
     "A",
     "Gjörið svo vel að fá yður sæti.",
     "Please have a seat."
    ],
    [
     "B",
     "Takk.",
     "Thank you."
    ],
    [
     "A",
     "Eitthvað fleira?",
     "Anything else?"
    ],
    [
     "B",
     "Nei takk.",
     "No thanks."
    ],
    [
     "A",
     "Verið þið blessuð.",
     "Goodbye!"
    ],
    [
     "B",
     "Verið þið blessuð.",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does B order?",
     "a": [
      "a coffee and a kleina"
     ]
    },
    {
     "q": "How does A invite B to sit?",
     "a": [
      "gjörið svo vel að fá yður sæti",
      "politely"
     ]
    }
   ]
  },
  "text": {
   "title": "Gestir heima",
   "kind": "Story",
   "paras": [
    [
     "Góðan daginn, hvað má bjóða þér? Gjörið svo vel að fá yður sæti.",
     "Good day, what can I offer you? Please have a seat."
    ],
    [
     "Má ég bjóða þér annan bita af kökunni? Afsakið klaufaskapinn í mér.",
     "Can I offer you another piece of cake? Excuse my clumsiness."
    ],
    [
     "Ég hlakka til að heyra frá þér bráðlega. Verið þið blessuð.",
     "I look forward to hearing from you soon. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does the host offer?",
     "a": [
      "another piece of cake"
     ]
    },
    {
     "q": "How does the story end?",
     "a": [
      "with goodbye",
      "verið þið blessuð"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note in Icelandic to guests who are leaving. Welcome them politely to sit, offer more cake, apologise for any clumsiness, say you hope to hear from them soon and say goodbye.",
   "sub": "Uses the polite forms gjörið, afsakið and verið and the offer Má ég bjóða þér.",
   "use": [
    "gjörið",
    "afsakið",
    "verið"
   ],
   "model": [
    "Gjörið svo vel að fá yður sæti. Má ég bjóða þér annan bita af kökunni? Afsakið klaufaskapinn í mér. Ég hlakka til að heyra frá þér bráðlega. Verið þið blessuð.",
    "The note uses the polite -ið forms for welcome, apology and farewell."
   ]
  },
  "situations": [
   {
    "prompt": "You welcome one elderly guest into your home and ask them politely to sit down.",
    "criteria": [
     "Uses Gjörið svo vel",
     "Uses the formal pronoun yður"
    ],
    "model": [
     "Gjörið svo vel að fá yður sæti.",
     "Please have a seat."
    ],
    "evidence": [
     "Gjörið svo vel að fá ykkur sæti.",
     "Please have a seat."
    ]
   },
   {
    "prompt": "You are leaving a room full of guests and say goodbye to all of them.",
    "criteria": [
     "Uses the plural form Verið",
     "Includes þið"
    ],
    "model": [
     "Verið þið blessuð.",
     "Goodbye!"
    ],
    "evidence": [
     "Verið þið blessuð.",
     "Goodbye!"
    ]
   },
   {
    "prompt": "You bump into a stranger and apologise politely.",
    "criteria": [
     "Uses afsakið",
     "Does not use an informal command"
    ],
    "model": [
     "Afsakið með það.",
     "Sorry about that."
    ],
    "evidence": [
     "Afsakið með það.",
     "Sorry about that."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite requests: informal and formal wording",
  "goal": "Soften a command with vinsamlegast and polite offers, and recognise the blunt informal command.",
  "can": [
   "I can write Vinsamlegast mundu að póstleggja bréfin.",
   "I can ask politely: Hringdu vinsamlegast í hann.",
   "I can offer politely with Má ég bjóða þér …?"
  ],
  "words": [
   [
    "vinsamlegast",
    "please (formal)",
    "adv"
   ],
   [
    "mundu",
    "remember",
    "verb"
   ],
   [
    "póstleggja",
    "to mail",
    "verb"
   ],
   [
    "bréfin",
    "the letters",
    "n"
   ],
   [
    "hringdu",
    "call (phone)",
    "verb"
   ],
   [
    "hlakka",
    "look forward",
    "verb"
   ],
   [
    "heyra",
    "to hear",
    "verb"
   ],
   [
    "bráðlega",
    "soon",
    "adv"
   ],
   [
    "annan",
    "another (accusative)",
    "pron"
   ],
   [
    "hátt",
    "loud",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: blunt commands and polite requests",
   "summary": "A bare imperative is blunt; vinsamlegast turns it into a polite written request.",
   "body": [
    "Between friends or in anger the bare imperative stands alone: **Komdu þér niður!** (“Get down!”) and **Ekki hafa svona hátt** (“Don’t make so much noise”). Nothing in the sentence softens the order.",
    "The adverb **vinsamlegast** (“please”) makes the same imperative a polite, often written request: **Vinsamlegast mundu að póstleggja bréfin** (“Please remember to mail the letters”) and **Hringdu vinsamlegast í hann** (“Please phone him”). It can open the sentence or follow the verb.",
    "A polite offer is a question with má: **Má ég bjóða þér annan bita af kökunni?** (“Can I offer you another piece of cake?”). An apology uses the plural form **Afsakið klaufaskapinn í mér** (“Excuse my clumsiness”), and a letter closes with **Ég hlakka til að heyra frá þér bráðlega** (“I look forward to hearing from you soon”).",
    "Choose vinsamlegast and the question forms with colleagues, customers and in writing; keep the bare imperative for close friends."
   ],
   "ex": [
    [
     "Komdu þér niður!",
     "Get down!"
    ],
    [
     "Ekki hafa svona hátt.",
     "Don't make so much noise."
    ],
    [
     "Vinsamlegast mundu að póstleggja bréfin.",
     "Please remember to mail the letters."
    ],
    [
     "Hringdu vinsamlegast í hann.",
     "Please phone him."
    ],
    [
     "Má ég bjóða þér annan bita af kökunni?",
     "Can I offer you another piece of cake?"
    ],
    [
     "Afsakið klaufaskapinn í mér.",
     "Excuse my clumsiness."
    ]
   ],
   "drills": [
    [
     "Say politely in Icelandic: Please remember to mail the letters.",
     [
      "Vinsamlegast mundu að póstleggja bréfin."
     ]
    ],
    [
     "Say politely in Icelandic: Please phone him.",
     [
      "Hringdu vinsamlegast í hann."
     ]
    ],
    [
     "Offer politely in Icelandic: Can I offer you another piece of cake?",
     [
      "Má ég bjóða þér annan bita af kökunni?"
     ]
    ],
    [
     "Say in Icelandic: Excuse my clumsiness.",
     [
      "Afsakið klaufaskapinn í mér."
     ]
    ],
    [
     "Say bluntly in Icelandic: Get down!",
     [
      "Komdu þér niður!"
     ]
    ],
    [
     "Say in Icelandic: Don’t make so much noise.",
     [
      "Ekki hafa svona hátt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Á skrifstofunni",
   "lines": [
    [
     "A",
     "Hvernig líður þér?",
     "How are you?"
    ],
    [
     "B",
     "Ég hef verið upptekinn.",
     "I have been busy."
    ],
    [
     "A",
     "Vinsamlegast mundu að póstleggja bréfin.",
     "Please remember to mail the letters."
    ],
    [
     "B",
     "Afsakið klaufaskapinn í mér.",
     "Excuse my clumsiness."
    ],
    [
     "A",
     "Hringdu vinsamlegast í hann.",
     "Please phone him."
    ],
    [
     "B",
     "Ég hlakka til að heyra frá þér bráðlega.",
     "I look forward to hearing from you soon."
    ],
    [
     "A",
     "Má ég bjóða þér annan bita af kökunni?",
     "Can I offer you another piece of cake?"
    ],
    [
     "B",
     "Takk.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to mail?",
     "a": [
      "the letters"
     ]
    },
    {
     "q": "Who is to be phoned?",
     "a": [
      "him"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write a note to a colleague you do not know well asking them to mail the letters.",
    "criteria": [
     "Uses vinsamlegast",
     "Uses the verb póstleggja"
    ],
    "model": [
     "Vinsamlegast mundu að póstleggja bréfin.",
     "Please remember to mail the letters."
    ],
    "evidence": [
     "Vinsamlegast mundu að póstleggja bréfin.",
     "Please remember to mail the letters."
    ]
   },
   {
    "prompt": "You leave a polite written message asking a customer to phone a man.",
    "criteria": [
     "Uses vinsamlegast",
     "Keeps the imperative hringdu"
    ],
    "model": [
     "Hringdu vinsamlegast í hann.",
     "Please phone him."
    ],
    "evidence": [
     "Hringdu vinsamlegast í hann.",
     "Please phone him."
    ]
   },
   {
    "prompt": "You offer a visitor more cake.",
    "criteria": [
     "Uses Má ég bjóða þér",
     "Does not use a bare command"
    ],
    "model": [
     "Má ég bjóða þér annan bita af kökunni?",
     "Can I offer you another piece of cake?"
    ],
    "evidence": [
     "Komdu þér niður!",
     "Get down!"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Aldrei hef ég séð: emphasis and inversion",
  "goal": "Open with aldrei for emphasis and comment on behaviour with Það er … af …",
  "can": [
   "I can front aldrei: Aldrei hef ég heyrt svo hrikalega sögu.",
   "I can judge behaviour: Það var barnalegt af honum að haga sér þannig.",
   "I can say Það er engin furða að …"
  ],
  "words": [
   [
    "hefi",
    "have (formal, old form)",
    "verb"
   ],
   [
    "séð",
    "seen",
    "verb"
   ],
   [
    "slíkt",
    "such a thing",
    "pron"
   ],
   [
    "hrikalega",
    "terribly",
    "adv"
   ],
   [
    "sögu",
    "story (accusative)",
    "n"
   ],
   [
    "kjánalegt",
    "foolish",
    "adj"
   ],
   [
    "barnalegt",
    "childish",
    "adj"
   ],
   [
    "furða",
    "wonder",
    "n"
   ],
   [
    "verðlaunin",
    "the prize",
    "n"
   ],
   [
    "haga",
    "to behave",
    "verb"
   ]
  ],
  "grammar": {
   "title": "Emphasis: fronted aldrei and Það er … af …",
   "summary": "Fronting aldrei puts the verb before the subject: Aldrei hef ég heyrt svo hrikalega sögu.",
   "body": [
    "When **aldrei** (“never”) opens the sentence, the verb comes next and the subject follows it: **Aldrei hef ég heyrt svo hrikalega sögu** (“Never have I heard so terrible a story”), **Aldrei hefi ég séð slíkt** (“Never have I seen such a thing”). The ordinary order would put ég first; moving aldrei forward is emphatic.",
    "A longer version adds an intensifier: **Aldrei hefi ég séð slíkt og annað eins** (“Never have I seen such a thing”). The form hefi is the older, more literary variant of hef.",
    "To judge behaviour, use an adjective with **af** and the person: **Það er kjánalegt af mér að hugsa ekki fyrir því** (“It is foolish of me not to think of that”) and **Það var barnalegt af honum að haga sér þannig** (“It was childish of him to behave like that”).",
    "To say a result is unsurprising use **Það er engin furða að …** with a subjunctive: **Það er engin furða að hún hafi fengið verðlaunin** (“It is no wonder that she was given the prize”)."
   ],
   "ex": [
    [
     "Aldrei hefi ég séð slíkt.",
     "Never have I seen such a thing."
    ],
    [
     "Aldrei hef ég heyrt svo hrikalega sögu.",
     "Never have I heard so terrible a story."
    ],
    [
     "Það er kjánalegt af mér að hugsa ekki fyrir því.",
     "It is foolish of me not to think of that."
    ],
    [
     "Það var barnalegt af honum að haga sér þannig.",
     "It was childish of him to behave like that."
    ],
    [
     "Það er engin furða að hún hafi fengið verðlaunin.",
     "It is no wonder that she was given the prize."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: Never have I seen such a thing.",
     [
      "Aldrei hefi ég séð slíkt."
     ]
    ],
    [
     "Say in Icelandic: Never have I heard so terrible a story.",
     [
      "Aldrei hef ég heyrt svo hrikalega sögu."
     ]
    ],
    [
     "Say in Icelandic: It is foolish of me not to think of that.",
     [
      "Það er kjánalegt af mér að hugsa ekki fyrir því."
     ]
    ],
    [
     "Say in Icelandic: It was childish of him to behave like that.",
     [
      "Það var barnalegt af honum að haga sér þannig."
     ]
    ],
    [
     "Say in Icelandic: It is no wonder that she was given the prize.",
     [
      "Það er engin furða að hún hafi fengið verðlaunin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aldrei áður",
   "lines": [
    [
     "A",
     "Aldrei hef ég heyrt svo hrikalega sögu.",
     "Never have I heard so terrible a story."
    ],
    [
     "B",
     "Hvað gerðist?",
     "What happened?"
    ],
    [
     "A",
     "Það var barnalegt af honum að haga sér þannig.",
     "It was childish of him to behave like that."
    ],
    [
     "B",
     "Það er kjánalegt af mér að hugsa ekki fyrir því.",
     "It is foolish of me not to think of that."
    ],
    [
     "A",
     "Aldrei hefi ég séð slíkt og annað eins.",
     "Never have I seen such a thing."
    ],
    [
     "B",
     "Það er engin furða að hún hafi fengið verðlaunin.",
     "It is no wonder that she was given the prize."
    ]
   ],
   "qs": [
    {
     "q": "What does A say about his behaviour?",
     "a": [
      "it was childish"
     ]
    },
    {
     "q": "What is no wonder?",
     "a": [
      "that she got the prize"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text (100–130 words) in Icelandic reacting to a shocking story. Open two sentences with aldrei, judge someone’s behaviour with Það var … af …, and finish by saying it is no wonder that someone won a prize.",
   "sub": "Aldrei opens two sentences with the verb next; one sentence uses adjective + af; the last uses Það er engin furða að.",
   "use": [
    "kjánalegt",
    "furða"
   ],
   "model": [
    "Í gær sagði vinkona mín mér frá því sem gerðist við höfnina. Maður nokkur skildi son sinn eftir einan við sjóinn á meðan hann keypti sér kaffi. Drengurinn datt út í. Aldrei hef ég heyrt svo hrikalega sögu. Það var kærulaust af föðurnum að skilja barnið eftir, og það var barnalegt af honum að segja að þetta væri ekki honum að kenna. Gömul kona heyrði í drengnum, stökk út í kaldan sjóinn og bjargaði honum. Aldrei hef ég heyrt um svo hugrakka konu. Fyrst hélt ég að vinkona mín væri að grínast. Það var kjánalegt af mér að trúa henni ekki. Nú líður drengnum vel og allir í bænum tala um konuna. Það er engin furða að hún hafi fengið verðlaunin.",
    "The model fronts aldrei twice with the verb next, judges behaviour with af and ends with the unsurprising result. The story is invented."
   ]
  }
 }
]);
