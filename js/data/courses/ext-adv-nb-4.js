import { advBlock } from './_adv.js';

// Norwegian (Bokmål) B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NB_4 = advBlock('nb', 44, [
 {
  "level": "A1",
  "title": "Familien min: family and how many",
  "goal": "Talk about your family and say how many brothers, sisters and children someone has.",
  "can": [
   "Name close family: foreldre, bror, søster, sønn, datter",
   "Make plurals: sønner, barn, brødre, søstre, døtre",
   "Ask and answer Hvor mange barn har du?"
  ],
  "words": [
   [
    "foreldre",
    "parents",
    "n"
   ],
   [
    "en bror",
    "brother",
    "n"
   ],
   [
    "en søster",
    "sister",
    "n"
   ],
   [
    "søsken",
    "siblings, brothers and sisters",
    "n"
   ],
   [
    "en sønn",
    "son",
    "n"
   ],
   [
    "en datter",
    "daughter",
    "n"
   ],
   [
    "besteforeldre",
    "grandparents",
    "n"
   ],
   [
    "en tante",
    "aunt",
    "n"
   ],
   [
    "gift",
    "married",
    "adj"
   ],
   [
    "en hund",
    "dog",
    "n"
   ],
   [
    "en katt",
    "cat",
    "n"
   ],
   [
    "begge",
    "both",
    "pron"
   ],
   [
    "på landet",
    "in the country, in the countryside",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Plural nouns: sønner, barn, brødre",
   "summary": "Most nouns add -er for more than one, but some change or stay the same: Jeg har to døtre (I have two daughters).",
   "body": [
    "Most nouns add **-er** in the plural: **en sønn** (a son), **tre sønner** (three sons); **en katt**, **to katter**. A noun that already ends in -e only adds **-r**: **en tante**, **to tanter**. Example: **Han har tre sønner.**",
    "Many short **et** nouns do not change at all. **Et barn** is one child and **to barn** is two children: **Jeg er gift og har to barn.** The number tells you that it is plural.",
    "Three family words have their own plurals, so learn them as pairs: **en bror, to brødre** · **en søster, to søstre** · **en datter, to døtre**. Example: **Hun har to søstre; begge bor i Tokyo.**",
    "Use the plural after **hvor mange** (how many): **Hvor mange barn har du?** You can also use it after **ingen** (no, not any): **Hun har ingen brødre.** The words **foreldre** (parents) and **søsken** (siblings) are normally plural already: **Jeg har ingen søsken.**"
   ],
   "ex": [
    [
     "Han har tre sønner.",
     "He has three sons."
    ],
    [
     "Jeg har to døtre.",
     "I have two daughters."
    ],
    [
     "Jeg er gift og har to barn.",
     "I am married and have two children."
    ],
    [
     "Hun har ingen brødre.",
     "She has no brothers."
    ],
    [
     "Hun har to søstre; begge bor i Tokyo.",
     "She has two sisters; both live in Tokyo."
    ],
    [
     "Hvor mange barn har du?",
     "How many children do you have?"
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: He has three children.",
     [
      "Han har tre barn."
     ]
    ],
    [
     "Say in Norwegian: I have two daughters.",
     [
      "Jeg har to døtre."
     ]
    ],
    [
     "Say in Norwegian: She has no brothers. (use ingen)",
     [
      "Hun har ingen brødre."
     ]
    ],
    [
     "Say in Norwegian: I have no siblings. (use ingen)",
     [
      "Jeg har ingen søsken."
     ]
    ],
    [
     "Ask one person: How many children do you have?",
     [
      "Hvor mange barn har du?"
     ]
    ],
    [
     "Make it plural: Han har en sønn. → He has three sons.",
     [
      "Han har tre sønner."
     ]
    ]
   ],
   "mistake": [
    "Jeg har to brorer.",
    "Jeg har to brødre.",
    "Bror does not take -er; its plural is brødre."
   ]
  },
  "dialogue": {
   "title": "Har du søsken?",
   "lines": [
    [
     "A",
     "Fortell meg noe om familien din.",
     "Tell me something about your family."
    ],
    [
     "B",
     "Jeg er gift og har to barn.",
     "I am married and have two children."
    ],
    [
     "A",
     "Har du en sønn?",
     "Do you have a son?"
    ],
    [
     "B",
     "Ja, jeg har en sønn og en datter.",
     "Yes, I have a son and a daughter."
    ],
    [
     "A",
     "Har du søsken også?",
     "Do you have brothers and sisters too?"
    ],
    [
     "B",
     "Ja, jeg har to søstre, men jeg har ingen brødre.",
     "Yes, I have two sisters, but I have no brothers."
    ],
    [
     "A",
     "Hvor bor foreldrene dine?",
     "Where do your parents live?"
    ],
    [
     "B",
     "De bor på landet.",
     "They live in the country."
    ]
   ],
   "qs": [
    {
     "q": "How many sisters does B have?",
     "a": [
      "two",
      "2",
      "two sisters"
     ]
    },
    {
     "q": "Where do B’s parents live?",
     "a": [
      "in the country",
      "in the countryside",
      "the countryside"
     ]
    }
   ]
  },
  "text": {
   "title": "Familien til Ingrid",
   "kind": "Letter",
   "paras": [
    [
     "Jeg heter Ingrid, og jeg bor i Bergen. Jeg er gift og har tre barn: to døtre og en sønn.",
     "My name is Ingrid and I live in Bergen. I am married and have three children: two daughters and a son."
    ],
    [
     "Jeg har en bror og to søstre. Broren min bor i London, men søstrene mine bor i Bergen.",
     "I have a brother and two sisters. My brother lives in London, but my sisters live in Bergen."
    ],
    [
     "Foreldrene mine bor på landet. De har en katt og to hunder. Barna elsker besteforeldrene sine.",
     "My parents live in the country. They have a cat and two dogs. The children love their grandparents."
    ]
   ],
   "qs": [
    {
     "q": "How many daughters does Ingrid have?",
     "a": [
      "two",
      "2",
      "two daughters"
     ]
    },
    {
     "q": "Who lives in London?",
     "a": [
      "her brother",
      "the brother",
      "Ingrid’s brother",
      "brother"
     ]
    },
    {
     "q": "Which animals do her parents have?",
     "a": [
      "a cat and two dogs",
      "one cat and two dogs",
      "two dogs and a cat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce your family to a new friend in 35–60 words. Say how many brothers, sisters or children you have, where one or two of them live, and name one pet or say that you have none.",
   "sub": "Short main clauses, at least two plural nouns with a number or ingen, and a possessive after the noun (broren min, foreldrene mine).",
   "use": [
    "begge",
    "gift",
    "på landet"
   ],
   "model": [
    "Hei! Jeg heter Daniel. Jeg har to søstre og en bror. Begge søstrene mine er gift, og de har fire barn sammen med mennene sine. Broren min bor i Oslo. Foreldrene mine bor på landet, og de har en stor hund. Jeg har ingen barn, men jeg har to katter.",
    "Every family fact is one short clause; søstre, barn and katter show three different plural patterns, and ingen answers the question of children."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Har du et ledig rom? Hotels and holidays",
  "goal": "Book into a hotel and say how long you are staying, when you came and when you are leaving.",
  "can": [
   "Say when something happened with for … siden",
   "Say how soon something will happen with om",
   "Say how long something lasts with i",
   "Ask Har du et ledig rom?"
  ],
  "words": [
   [
    "et hotell",
    "hotel",
    "n"
   ],
   [
    "ledig",
    "free, vacant",
    "adj"
   ],
   [
    "en ferie",
    "holiday, vacation",
    "n"
   ],
   [
    "frokost",
    "breakfast",
    "n"
   ],
   [
    "utsikt",
    "view",
    "n"
   ],
   [
    "havet",
    "the sea, the ocean",
    "n"
   ],
   [
    "et badebasseng",
    "swimming pool",
    "n"
   ],
   [
    "et museum",
    "museum",
    "n"
   ],
   [
    "en strand",
    "beach",
    "n"
   ],
   [
    "en uke",
    "week",
    "n"
   ],
   [
    "en måned",
    "month",
    "n"
   ],
   [
    "klar",
    "ready",
    "adj"
   ],
   [
    "besøke",
    "to visit",
    "v"
   ]
  ],
  "grammar": {
   "title": "Time spans: for … siden, om and i",
   "summary": "Look back with for … siden, look ahead with om, and measure length with i: Vi sees om en måned (See you in a month).",
   "body": [
    "To say “ago”, put the time between **for** and **siden** and use the past tense: **Hun besøkte Kanazawa for to år siden.**",
    "To say how soon something will happen, use **om**: **Jeg er klar om ti minutter.** (I will be ready in ten minutes.) **Vi sees om en måned.** English has “in” here, but Norwegian does not use **i** for this meaning.",
    "To say how long something lasts, use **i**. If it is still going on, the verb is in the perfect: **Jeg har vært her i tre måneder.** (and I am still here). If it is finished, the verb is in the past, as in **Visste du at Tom bodde i Australia i tre år?**",
    "Put the three side by side: **for tre dager siden** (three days ago), **i tre dager** (for three days), **om tre dager** (three days from now). When you hear a number and **dager**, listen for the small word in front of it."
   ],
   "ex": [
    [
     "Hun besøkte Kanazawa for to år siden.",
     "She visited Kanazawa two years ago."
    ],
    [
     "Vi giftet oss for et par år siden.",
     "We got married a couple of years ago."
    ],
    [
     "Jeg er klar om ti minutter.",
     "I will be ready in ten minutes."
    ],
    [
     "Vi sees om en måned.",
     "See you in a month."
    ],
    [
     "Jeg har vært her i tre måneder.",
     "I have been here for three months."
    ],
    [
     "Broren min har bodd i London i mange år.",
     "My brother has lived in London for many years."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: See you in a month.",
     [
      "Vi sees om en måned.",
      "Vi ses om en måned."
     ]
    ],
    [
     "Say in Norwegian: I have been here for three months.",
     [
      "Jeg har vært her i tre måneder."
     ]
    ],
    [
     "Say in Norwegian: I will be ready in ten minutes. (use er klar)",
     [
      "Jeg er klar om ti minutter."
     ]
    ],
    [
     "Say in Norwegian: She visited Kanazawa two years ago.",
     [
      "Hun besøkte Kanazawa for to år siden."
     ]
    ],
    [
     "Ask at a hotel: Do you have a vacant room? (say du)",
     [
      "Har du et ledig rom?"
     ]
    ],
    [
     "Say in Norwegian: I am looking for a good hotel. (use leter etter and bra)",
     [
      "Jeg leter etter et bra hotell."
     ]
    ]
   ],
   "mistake": [
    "Jeg er klar i ti minutter.",
    "Jeg er klar om ti minutter.",
    "With i the sentence says how long you stay ready; om says how soon you will be ready."
   ]
  },
  "dialogue": {
   "title": "I resepsjonen",
   "lines": [
    [
     "A",
     "Hei! Kan jeg hjelpe deg?",
     "Hi! Can I help you?"
    ],
    [
     "B",
     "Ja, takk. Har du et ledig rom?",
     "Yes, please. Do you have a vacant room?"
    ],
    [
     "A",
     "Ja, det har vi. Hvor lenge skal dere være her?",
     "Yes, we do. How long are you staying?"
    ],
    [
     "B",
     "I tre dager. Vi vil gjerne ha et rom med utsikt over havet.",
     "For three days. We would like a room with a view of the sea."
    ],
    [
     "A",
     "Det går fint. Frokosten er fra klokka sju til klokka ti.",
     "That is fine. Breakfast is from seven to ten."
    ],
    [
     "B",
     "Takk. Når er rommet klart?",
     "Thank you. When will the room be ready?"
    ],
    [
     "A",
     "Det er klart om ti minutter.",
     "It will be ready in ten minutes."
    ],
    [
     "B",
     "Fint! Vi var her for to år siden også, og vi likte hotellet veldig godt.",
     "Great! We were here two years ago too, and we liked the hotel very much."
    ]
   ],
   "qs": [
    {
     "q": "How long are the guests staying?",
     "a": [
      "three days",
      "for three days",
      "3 days"
     ]
    },
    {
     "q": "When will the room be ready?",
     "a": [
      "in ten minutes",
      "ten minutes",
      "in 10 minutes"
     ]
    },
    {
     "q": "When were they at the hotel before?",
     "a": [
      "two years ago",
      "2 years ago"
     ]
    }
   ]
  },
  "text": {
   "title": "Hilsen fra Portugal",
   "kind": "Letter",
   "paras": [
    [
     "Hei, Kari! Vi er på ferie i Portugal. Vi kom hit for tre dager siden, og vi skal være her i to uker.",
     "Hi, Kari! We are on holiday in Portugal. We came here three days ago, and we are staying for two weeks."
    ],
    [
     "Hotellet ligger nær stranden og har et stort badebasseng. Vi spiser frokost klokka ni, og etterpå svømmer vi i havet. I går besøkte vi et museum i byen.",
     "The hotel is near the beach and has a big swimming pool. We have breakfast at nine, and afterwards we swim in the sea. Yesterday we visited a museum in the town."
    ],
    [
     "Det er varmt om dagen, men det blåser litt om kvelden. Vi kommer hjem om elleve dager. Vi sees snart! Klem fra Anne",
     "It is warm during the day, but a little windy in the evening. We are coming home in eleven days. See you soon! Love from Anne"
    ]
   ],
   "qs": [
    {
     "q": "When did Anne arrive in Portugal?",
     "a": [
      "three days ago",
      "3 days ago"
     ]
    },
    {
     "q": "What do they do after breakfast?",
     "a": [
      "swim in the sea",
      "they swim in the sea",
      "swim"
     ]
    },
    {
     "q": "When are they coming home?",
     "a": [
      "in eleven days",
      "in 11 days",
      "eleven days from now"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal or informal? Phone calls and messages",
  "goal": "Choose the right tone when you phone, apologise and write a short message to a friend or to an office.",
  "can": [
   "Ask for someone politely with Kan jeg få snakke med …?",
   "Apologise briefly (Beklager!) or fully (Beklager å ha latt deg vente)",
   "Close a message with Klem or Med vennlig hilsen"
  ],
  "words": [
   [
    "ringe tilbake",
    "to call back",
    "v"
   ],
   [
    "en beskjed",
    "message, note",
    "n"
   ],
   [
    "beklager",
    "sorry; I am sorry",
    "phrase"
   ],
   [
    "tusen takk",
    "thank you very much",
    "phrase"
   ],
   [
    "god dag",
    "good day, hello (rather formal)",
    "phrase"
   ],
   [
    "med vennlig hilsen",
    "yours sincerely, kind regards",
    "phrase"
   ],
   [
    "en klem",
    "hug; also closes a message to a close friend",
    "n"
   ],
   [
    "dessverre",
    "unfortunately",
    "adv"
   ],
   [
    "opptatt",
    "busy",
    "adj"
   ],
   [
    "en time",
    "hour; appointment (for example with a doctor)",
    "n"
   ],
   [
    "syk",
    "ill, sick",
    "adj"
   ],
   [
    "frisk",
    "well, healthy",
    "adj"
   ],
   [
    "snart",
    "soon",
    "adv"
   ],
   [
    "vi sees",
    "see you",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register on the phone and in messages",
   "summary": "Everyone is du, so the tone comes from the phrases around it: Kan jeg få snakke med Bill? (May I speak to Bill?)",
   "body": [
    "Norwegians today normally say **du** and **deg** to friends, doctors and customers alike. A company can say **Vi ringer deg gjerne tilbake.** to a person it has never met. There is therefore no polite pronoun to choose; you choose between a short, direct phrase and a longer, softer one.",
    "On the phone to an office, ask with **Kan jeg få** + infinitive: **Kan jeg få snakke med Bill?** To a friend or colleague you can be direct: **Ring meg på kontoret.** is a plain instruction, and to a stranger it could sound like an order.",
    "Apologies also come in two sizes. **Beklager!** alone is enough for something small. When you have caused trouble to somebody you do not know well, say what you are sorry for: **Beklager å ha latt deg vente så lenge.**",
    "In writing, **Hei** + name is a normal opening both to friends and to offices; **God dag** is more formal. The ending shows the difference: **Med vennlig hilsen** + your full name to an office, but **Klem** or **Vi sees!** to a friend. **Hils ham fra meg.** (Say hello to him from me) also belongs among people who know each other."
   ],
   "ex": [
    [
     "Kan jeg få snakke med Bill?",
     "May I speak to Bill?"
    ],
    [
     "Vi ringer deg gjerne tilbake.",
     "We will be happy to call you back."
    ],
    [
     "Beklager å ha latt deg vente så lenge.",
     "I am sorry to have kept you waiting so long."
    ],
    [
     "Kunne jeg få telefonnummeret ditt?",
     "Could I have your phone number?"
    ],
    [
     "Ring meg på kontoret.",
     "Call me at the office."
    ],
    [
     "Hils ham fra meg.",
     "Say hello to him from me."
    ]
   ],
   "drills": [
    [
     "You phone an office. Ask politely to speak to Bill. (Kan jeg få …)",
     [
      "Kan jeg få snakke med Bill?"
     ]
    ],
    [
     "You work for a company. Tell a customer: We will be happy to call you back.",
     [
      "Vi ringer deg gjerne tilbake."
     ]
    ],
    [
     "Apologise fully to a customer: Sorry to have kept you waiting so long.",
     [
      "Beklager å ha latt deg vente så lenge."
     ]
    ],
    [
     "Tell a friend directly: Call me at the office.",
     [
      "Ring meg på kontoret."
     ]
    ],
    [
     "Ask a friend to say hello to him from you.",
     [
      "Hils ham fra meg."
     ]
    ],
    [
     "Say to a friend: See you later!",
     [
      "Vi sees senere!",
      "Vi ses senere!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "To telefonsamtaler",
   "lines": [
    [
     "A",
     "God dag. Kan jeg få snakke med Tom Berg?",
     "Good day. May I speak to Tom Berg?"
    ],
    [
     "B",
     "Han er dessverre opptatt. Vil du legge igjen en beskjed?",
     "Unfortunately he is busy. Would you like to leave a message?"
    ],
    [
     "A",
     "Ja, takk. Kan du be ham om å ringe meg tilbake før klokka fire?",
     "Yes, please. Can you ask him to call me back before four?"
    ],
    [
     "B",
     "Ja. Kunne jeg få telefonnummeret ditt?",
     "Yes. Could I have your phone number?"
    ],
    [
     "C",
     "Hei, Tom! Hva gjør du i kveld?",
     "Hi, Tom! What are you doing tonight?"
    ],
    [
     "D",
     "Hei! Jeg er opptatt nå. Ring meg senere!",
     "Hi! I am busy now. Call me later!"
    ],
    [
     "C",
     "Ok. Vi sees!",
     "OK. See you!"
    ]
   ],
   "qs": [
    {
     "q": "Which of the two calls is informal: the first or the second?",
     "a": [
      "the second",
      "second",
      "the second one"
     ]
    },
    {
     "q": "When should Tom Berg call back?",
     "a": [
      "before four",
      "before four o’clock",
      "before 4"
     ]
    }
   ]
  },
  "text": {
   "title": "To beskjeder og et svar",
   "kind": "Letter",
   "paras": [
    [
     "Hei, Nina! Jeg er syk og kan ikke komme i kveld. Beklager! Vi sees til helgen. Klem, Sara",
     "Hi, Nina! I am ill and cannot come tonight. Sorry! See you at the weekend. Hugs, Sara"
    ],
    [
     "God dag. Jeg har time hos legen i morgen klokka ni, men jeg kan dessverre ikke komme. Kunne jeg få en ny time neste uke? Med vennlig hilsen Sara Lund",
     "Good day. I have an appointment with the doctor at nine tomorrow, but unfortunately I cannot come. Could I have a new appointment next week? Kind regards, Sara Lund"
    ],
    [
     "Hei, Sara. Takk for beskjeden. Du kan få en ny time på tirsdag klokka ti. Ring oss gjerne hvis du har noen spørsmål. Med vennlig hilsen legekontoret",
     "Hi, Sara. Thank you for your message. You can have a new appointment on Tuesday at ten. Please call us if you have any questions. Kind regards, the doctor’s office"
    ]
   ],
   "qs": [
    {
     "q": "Who gets the message that ends with Klem?",
     "a": [
      "Nina",
      "her friend Nina",
      "a friend"
     ]
    },
    {
     "q": "What does Sara ask the doctor’s office for?",
     "a": [
      "a new appointment",
      "a new appointment next week",
      "another appointment"
     ]
    },
    {
     "q": "When is her new appointment?",
     "a": [
      "Tuesday at ten",
      "on Tuesday at ten",
      "Tuesday at 10"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are ill today. Write two short messages (60–80 words together). 1) To your friend Ola: you cannot come to dinner; suggest another day. 2) To the office of your language school: you cannot come to class; ask them politely to send you the text for next time.",
   "sub": "The message to Ola is short and direct and ends with Klem or Vi sees; the one to the school has dessverre or a full apology, a Kan/Kunne question, and Med vennlig hilsen with your full name.",
   "use": [
    "syk",
    "dessverre",
    "med vennlig hilsen"
   ],
   "model": [
    "Hei, Ola! Jeg er syk og kan ikke komme på middag i kveld. Beklager! Kan du på fredag? Vi sees snart. Klem, Maria\n\nGod dag. Jeg heter Maria Santos og lærer norsk hos dere. Jeg er dessverre syk i dag og kan ikke komme på skolen. Kunne dere sende meg teksten vi skal lese til neste gang? Jeg håper jeg er frisk igjen på torsdag. Tusen takk for hjelpen! Med vennlig hilsen Maria Santos",
    "The same news is given twice: beklager and klem to Ola, but dessverre, a kunne-request and med vennlig hilsen to the school."
   ]
  },
  "situations": [
   {
    "prompt": "You phone a dentist’s office where nobody knows you. You want to speak to Bill, who works there. What do you say?",
    "criteria": [
     "Uses Kan jeg få + infinitive, not a command",
     "Names the person after snakke med"
    ],
    "model": [
     "Kan jeg få snakke med Bill?",
     "May I speak to Bill?"
    ],
    "evidence": [
     "Kan jeg få snakke med Bill?",
     "May I speak to Bill?"
    ]
   },
   {
    "prompt": "You are on the phone with your best friend, who is about to meet your old classmate Per. Ask your friend to greet him from you.",
    "criteria": [
     "Uses the short imperative Hils",
     "Does not add formal phrases such as God dag or vennligst"
    ],
    "model": [
     "Hils ham fra meg.",
     "Say hello to him from me."
    ],
    "evidence": [
     "Hils ham fra meg.",
     "Say hello to him from me."
    ]
   },
   {
    "prompt": "You work at a hotel desk. A guest you do not know has been waiting for twenty minutes because you were on the phone. Apologise properly before you help the guest.",
    "criteria": [
     "Gives a full apology, not only Beklager!",
     "Says what you are sorry for: the waiting",
     "Uses deg, which is also correct to a stranger"
    ],
    "model": [
     "Beklager å ha latt deg vente så lenge. Kan jeg hjelpe deg?",
     "I am sorry to have kept you waiting so long. Can I help you?"
    ],
    "evidence": [
     "Beklager å ha latt deg vente så lenge.",
     "I am sorry to have kept you waiting so long."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Hvis den ikke virker: problems and solutions",
  "goal": "Report a faulty product, agree on a solution and say what happens if it does not work.",
  "can": [
   "Say what is wrong: Noe er galt med …, den virker ikke",
   "Start with hvis and put the verb first in the main clause",
   "Ask for a repair, an exchange or your money back"
  ],
  "words": [
   [
    "en vaskemaskin",
    "washing machine",
    "n"
   ],
   [
    "en motor",
    "engine, motor",
    "n"
   ],
   [
    "ødelagt",
    "broken, out of order",
    "adj"
   ],
   [
    "reparere",
    "to repair",
    "v"
   ],
   [
    "fikse",
    "to fix (informal)",
    "v"
   ],
   [
    "galt",
    "wrong",
    "adj"
   ],
   [
    "virke",
    "to work, to function; to seem",
    "v"
   ],
   [
    "en kvittering",
    "receipt",
    "n"
   ],
   [
    "bytte",
    "to exchange, to change",
    "v"
   ],
   [
    "en løsning",
    "solution",
    "n"
   ],
   [
    "bråk",
    "noise, racket",
    "n"
   ],
   [
    "ta kontakt med",
    "to contact, to get in touch with",
    "phrase"
   ],
   [
    "klare seg",
    "to manage, to get by",
    "v"
   ],
   [
    "såre",
    "to hurt, to wound",
    "v"
   ],
   [
    "få pengene tilbake",
    "to get one’s money back",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Real conditions: hvis … and the verb that follows",
   "summary": "After a hvis-clause the main verb comes first: Hvis du ikke har penger, må du klare deg uten (If you have no money, you have to do without).",
   "body": [
    "A real condition is something that may well happen. Norwegian uses the present tense after **hvis**, also about the future: **Jeg drar ikke på piknik hvis det regner i morgen.** As in English, the weather clause needs no word for “will”.",
    "You can begin with either half. If the **hvis**-clause comes first, it fills the first place in the sentence, so the main verb comes before its subject: **Hvis du sårer andre, sårer du også deg selv.** Not “du sårer”, but **sårer du**.",
    "You may add **så** between the two halves. It means “then”, and the verb still comes before the subject: **Hvis det ikke finnes noen løsning, så er det ikke noe problem.**",
    "Inside the **hvis**-clause **ikke** stands before the verb, as in other subordinate clauses: **hvis du ikke har penger**. In the main clause it follows the verb: **Jeg drar ikke**.",
    "The main clause can also be a request. Then it is simply an imperative: **Ta kontakt med henne hvis du har noen spørsmål.** This is a useful last line in a message to a shop or an office."
   ],
   "ex": [
    [
     "Hvis du ikke har penger, må du klare deg uten.",
     "If you do not have money, you have to do without."
    ],
    [
     "Jeg drar ikke på piknik hvis det regner i morgen.",
     "I am not going on a picnic if it rains tomorrow."
    ],
    [
     "Hvis du sårer andre, sårer du også deg selv.",
     "If you hurt others, you also hurt yourself."
    ],
    [
     "Hvis det ikke finnes noen løsning, så er det ikke noe problem.",
     "If there is no solution, then there is no problem."
    ],
    [
     "Ta kontakt med henne hvis du har noen spørsmål.",
     "Contact her if you have any questions."
    ],
    [
     "Noe er galt med denne vaskemaskinen.",
     "Something is wrong with this washing machine."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: Something is wrong with the engine.",
     [
      "Noe er galt med motoren.",
      "Det er noe galt med motoren."
     ]
    ],
    [
     "Say in Norwegian: If you don’t have money, you have to do without. (start with Hvis)",
     [
      "Hvis du ikke har penger, må du klare deg uten."
     ]
    ],
    [
     "Say in Norwegian: Contact her if you have any questions. (use ta kontakt)",
     [
      "Ta kontakt med henne hvis du har noen spørsmål.",
      "Ta kontakt med henne hvis du har spørsmål."
     ]
    ],
    [
     "Say in Norwegian: You can use my computer if you want. (to one person)",
     [
      "Du kan bruke datamaskinen min hvis du vil."
     ]
    ],
    [
     "Turn it round, starting with Hvis: Jeg drar ikke på piknik hvis det regner i morgen.",
     [
      "Hvis det regner i morgen, drar jeg ikke på piknik."
     ]
    ],
    [
     "Ask one person: Can you repair the broken radio?",
     [
      "Kan du reparere den ødelagte radioen?"
     ]
    ]
   ],
   "mistake": [
    "Hvis det regner, vi blir hjemme.",
    "Hvis det regner, blir vi hjemme.",
    "The hvis-clause takes the first place, so the main verb must come next, before the subject."
   ]
  },
  "dialogue": {
   "title": "Radioen virker ikke",
   "lines": [
    [
     "A",
     "Hei! Kan jeg hjelpe deg?",
     "Hi! Can I help you?"
    ],
    [
     "B",
     "Ja. Jeg kjøpte denne radioen her for en uke siden, men den virker ikke.",
     "Yes. I bought this radio here a week ago, but it does not work."
    ],
    [
     "A",
     "Har du kvittering?",
     "Do you have a receipt?"
    ],
    [
     "B",
     "Ja, her er den. Kan dere reparere radioen?",
     "Yes, here it is. Can you repair the radio?"
    ],
    [
     "A",
     "Vi kan prøve. Hvis det ikke går, får du en ny.",
     "We can try. If that does not work, you will get a new one."
    ],
    [
     "B",
     "Hvor lang tid tar det?",
     "How long does it take?"
    ],
    [
     "A",
     "To eller tre dager. Vi ringer deg hvis det tar lengre tid.",
     "Two or three days. We will call you if it takes longer."
    ],
    [
     "B",
     "Fint. Og hvis dere ikke har en ny, vil jeg ha pengene tilbake.",
     "Good. And if you do not have a new one, I want my money back."
    ]
   ],
   "qs": [
    {
     "q": "When did B buy the radio?",
     "a": [
      "a week ago",
      "one week ago"
     ]
    },
    {
     "q": "What will the shop do if it cannot repair the radio?",
     "a": [
      "give B a new one",
      "give a new one",
      "replace it",
      "give a new radio"
     ]
    },
    {
     "q": "What does B want if there is no new radio?",
     "a": [
      "the money back",
      "money back",
      "a refund"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Something you bought two weeks ago has stopped working. Write an e-mail to the shop (80–120 words). Say what you bought and when, describe the problem, say what you have already tried, and explain what you want the shop to do, with a second solution if the first one is not possible.",
   "sub": "A clear time (for to uker siden), a description of the fault, at least two hvis-sentences with correct word order, and a polite closing.",
   "use": [
    "ødelagt",
    "reparere",
    "bytte"
   ],
   "model": [
    "Hei! Jeg kjøpte en vaskemaskin hos dere for to uker siden, men den er allerede ødelagt. Når jeg starter den, lager den mye bråk, og etter noen minutter stopper den. Jeg har prøvd å fikse den selv, men det gikk ikke. Kan dere sende noen hjem til meg for å reparere den? Jeg er hjemme etter klokka fire hver dag. Hvis det ikke går, vil jeg gjerne bytte maskinen i en ny. Hvis dere ikke har en ny maskin, vil jeg ha pengene tilbake. Jeg har kvittering. Ta gjerne kontakt med meg hvis dere har noen spørsmål. Med vennlig hilsen Maria Santos",
    "The e-mail moves from fault to attempt to solution, and two hvis-clauses set out plan B and plan C with the verb first in the main clause."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Han må ha mistet bussen: working out what happened",
  "goal": "Draw conclusions about the past, weigh possibilities and separate them from regret and rumour.",
  "can": [
   "Conclude with må ha + participle",
   "Keep a possibility open with kan ha + participle",
   "Tell skal ha (reportedly) from skulle ha (should have)"
  ],
  "words": [
   [
    "en lommebok",
    "wallet",
    "n"
   ],
   [
    "stjele",
    "to steal",
    "v"
   ],
   [
    "en tyv",
    "thief",
    "n"
   ],
   [
    "en koffert",
    "suitcase",
    "n"
   ],
   [
    "glemme",
    "to forget",
    "v"
   ],
   [
    "miste",
    "to lose; to miss (a bus or train)",
    "v"
   ],
   [
    "forutsett",
    "foreseen, predicted (from forutse)",
    "v"
   ],
   [
    "oppdage",
    "to discover",
    "v"
   ],
   [
    "passe på",
    "to take care, to watch out",
    "v"
   ],
   [
    "forsvinne",
    "to disappear",
    "v"
   ],
   [
    "en skade",
    "damage; injury",
    "n"
   ],
   [
    "sikker på",
    "sure of, certain about",
    "phrase"
   ],
   [
    "bevis",
    "proof, evidence",
    "n"
   ],
   [
    "med en gang",
    "at once, straight away",
    "phrase"
   ],
   [
    "mulig",
    "possible",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Deductions about the past: må ha, kan ha, skal ha",
   "summary": "A modal + ha + participle looks back from now: Han må ha mistet bussen (He must have missed the bus).",
   "body": [
    "**må ha** + participle is a conclusion drawn from evidence. In **Han har ikke kommet enda. Han må ha mistet bussen.** the first sentence is the evidence and the second is the deduction. The speaker did not see it happen but accepts no other explanation.",
    "**kan ha** + participle is only one possibility among several: **Laura kan ha vært syk.** Perhaps she was, perhaps not. The past form **kunne ha** describes what was possible then; with **ingen** it denies that anyone was able to do it: **Ingen kunne ha forutsett det.**",
    "**skal ha** + participle passes on what others say without vouching for it, and is therefore common in news: **De skal imidlertid ikke ha forårsaket skade på romfergen.** (they are not thought to have caused damage). It is not a deduction of your own.",
    "The past form **skulle ha** has quite another meaning, regret or blame: “should have”. **Du skulle ha snakket med meg.** says that you did not. Compare **Han skal ha sagt det** (he is said to have said it) with **Han skulle ha sagt det** (he ought to have said it).",
    "Look for a participle after **ha** before you translate. In **Jeg tror Tom kan ha rett.** there is none: **ha rett** simply means “be right”, so the sentence is about now, not about the past."
   ],
   "ex": [
    [
     "Han har ikke kommet enda. Han må ha mistet bussen.",
     "He has not come yet. He must have missed the bus."
    ],
    [
     "Tom må ha glemt noe.",
     "Tom must have forgotten something."
    ],
    [
     "Laura kan ha vært syk.",
     "Laura may have been ill."
    ],
    [
     "Ingen kunne ha forutsett det.",
     "No one could have foreseen it."
    ],
    [
     "De skal imidlertid ikke ha forårsaket skade på romfergen.",
     "However, they are not thought to have caused any damage to the space shuttle."
    ],
    [
     "Du skulle ha snakket med meg.",
     "You should have talked to me."
    ]
   ],
   "drills": [
    [
     "Conclude from the evidence: Tom must have forgotten something.",
     [
      "Tom må ha glemt noe."
     ]
    ],
    [
     "Keep it open: Laura may have been ill.",
     [
      "Laura kan ha vært syk."
     ]
    ],
    [
     "Say in Norwegian: No one could have foreseen it. (use forutsett)",
     [
      "Ingen kunne ha forutsett det.",
      "Ingen kunne ha forutsett dette."
     ]
    ],
    [
     "Express regret: I should have listened to Tom.",
     [
      "Jeg skulle ha hørt på Tom."
     ]
    ],
    [
     "Reproach a friend: You should have talked to me.",
     [
      "Du skulle ha snakket med meg."
     ]
    ],
    [
     "Someone is late. Conclude: He must have missed the bus.",
     [
      "Han må ha mistet bussen."
     ]
    ]
   ],
   "mistake": [
    "Han skal ha mistet bussen. (meaning: I conclude that he missed it)",
    "Han må ha mistet bussen.",
    "Skal ha reports what others say; your own conclusion needs må ha."
   ]
  },
  "dialogue": {
   "title": "Lommeboken er borte",
   "lines": [
    [
     "A",
     "Lommeboken min har forsvunnet! Noen må ha stjålet den.",
     "My wallet has disappeared! Someone must have stolen it."
    ],
    [
     "B",
     "Er du sikker på det? Du kan ha glemt den på kafeen.",
     "Are you sure? You may have forgotten it at the café."
    ],
    [
     "A",
     "Det er mulig. Jeg betalte der klokka to.",
     "That is possible. I paid there at two."
    ],
    [
     "B",
     "Da må du ha hatt den klokka to. Har du ringt til kafeen?",
     "Then you must have had it at two. Have you called the café?"
    ],
    [
     "A",
     "Nei, jeg skulle ha gjort det med en gang.",
     "No, I should have done it straight away."
    ],
    [
     "B",
     "Vent litt. Hva er det som ligger under avisen?",
     "Wait a moment. What is that lying under the newspaper?"
    ],
    [
     "A",
     "Lommeboken! Jeg må ha lagt den der da jeg kom hjem.",
     "The wallet! I must have put it there when I came home."
    ],
    [
     "B",
     "Så det var ingen tyv. Godt at du ikke ringte politiet!",
     "So there was no thief. A good thing you did not call the police!"
    ]
   ],
   "qs": [
    {
     "q": "What does B think may have happened?",
     "a": [
      "A forgot the wallet at the café",
      "A left it at the café",
      "it was left at the café"
     ]
    },
    {
     "q": "Where was the wallet?",
     "a": [
      "under the newspaper",
      "under a newspaper",
      "beneath the newspaper"
     ]
    },
    {
     "q": "What does A regret not doing at once?",
     "a": [
      "calling the café",
      "ringing the café",
      "phoning the café"
     ]
    }
   ]
  },
  "text": {
   "title": "Kofferten som forsvant",
   "kind": "Story",
   "paras": [
    [
     "Da Eva kom til hotellet, oppdaget hun at kofferten hennes var borte. «Den må ha blitt stjålet på toget», tenkte hun. Hun hadde sovet i nesten en time. «Jeg skulle ha passet bedre på.»",
     "When Eva arrived at the hotel, she discovered that her suitcase was gone. “It must have been stolen on the train,” she thought. She had slept for almost an hour. “I should have been more careful.”"
    ],
    [
     "Politiet var ikke like sikre. «En mann skal ha stjålet flere kofferter på stasjonen i går», sa de, «men vi har ikke noe bevis. Noen kan også ha tatt feil koffert.»",
     "The police were not as certain. “A man is said to have stolen several suitcases at the station yesterday,” they said, “but we have no proof. Someone may also have taken the wrong suitcase.”"
    ],
    [
     "Dagen etter ringte en eldre dame til hotellet. Hun hadde åpnet kofferten sin og funnet Evas klær. «Jeg skulle ha sett bedre etter», sa hun. Hennes egen koffert hadde blitt igjen på toget.",
     "The next day an elderly lady called the hotel. She had opened her suitcase and found Eva’s clothes. “I should have looked more carefully,” she said. Her own suitcase had been left behind on the train."
    ]
   ],
   "qs": [
    {
     "q": "What was Eva’s first conclusion?",
     "a": [
      "the suitcase was stolen on the train",
      "it had been stolen on the train",
      "it was stolen",
      "someone stole it on the train"
     ]
    },
    {
     "q": "Did the police have proof against the man at the station?",
     "a": [
      "no",
      "no, they had no proof"
     ]
    },
    {
     "q": "What had really happened?",
     "a": [
      "an old lady took the wrong suitcase",
      "a lady had taken the wrong suitcase",
      "someone took the wrong suitcase",
      "an elderly lady took it by mistake"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "På grunn av snøen: cause and effect",
  "goal": "Explain why something happened and what it led to, in a short report or in conversation.",
  "can": [
   "Give a cause with på grunn av + noun and grunnen til at",
   "Give a result with føre til, slik at and så … at",
   "Keep the verb second after a fronted cause"
  ],
  "words": [
   [
    "på grunn av",
    "because of, due to",
    "phrase"
   ],
   [
    "føre til",
    "to lead to, to result in",
    "v"
   ],
   [
    "slik at",
    "so that, with the result that",
    "conj"
   ],
   [
    "grunnen til",
    "the reason for",
    "phrase"
   ],
   [
    "skyldes",
    "to be due to, to be caused by",
    "v"
   ],
   [
    "forårsake",
    "to cause",
    "v"
   ],
   [
    "togtrafikken",
    "the train traffic",
    "n"
   ],
   [
    "avbrutt",
    "interrupted, broken off",
    "adj"
   ],
   [
    "en trafikkork",
    "traffic jam",
    "n"
   ],
   [
    "en oversvømmelse",
    "flood",
    "n"
   ],
   [
    "tannpine",
    "toothache",
    "n"
   ],
   [
    "skitten",
    "dirty",
    "adj"
   ],
   [
    "ødelegge",
    "to destroy, to ruin",
    "v"
   ],
   [
    "stengt",
    "closed",
    "adj"
   ],
   [
    "forlate",
    "to leave, to abandon",
    "v"
   ],
   [
    "langs",
    "along",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Cause and result: på grunn av, føre til, slik at, så … at",
   "summary": "A cause in first place puts the verb before the subject: På grunn av tannpine kunne jeg ikke sove (Because of toothache I could not sleep).",
   "body": [
    "**på grunn av** (“because of”) takes a noun, not a clause: **Vi kom for sent på grunn av trafikkorken.** With a whole clause you need **fordi**. If the phrase comes first, the verb follows directly: **På grunn av snøen har togtrafikken blitt avbrutt.**",
    "**grunnen til at** introduces a full clause and makes the reason the topic: **Du er grunnen til at jeg kom.** Keep the little word **til**, although English says “for” or nothing at all.",
    "**føre til** goes from cause to effect: **Det var noe som førte til en strøm med nye ideer.** Before a clause, add **at**: “dette førte til at toget ble forsinket”. The verb **skyldes** goes the other way, from effect to cause: “forsinkelsen skyldes snøen” means that the snow is the cause. **forårsake** (to cause) is more technical and takes a direct object: **De skal imidlertid ikke ha forårsaket skade på romfergen.**",
    "**så** + adjective or adverb + **at** measures how strong the cause was: **Det var så kaldt at jeg ble hjemme hele dagen.** The result clause after **at** has ordinary order: subject, then verb.",
    "**slik at** joins a result to a complete statement: **Hun snakket for fort, slik at jeg ikke forstod.** Note **ikke** before the verb, because this is a subordinate clause. The same words can express an aim: **Vi bør lese avisa slik at vi ikke henger etter.**"
   ],
   "ex": [
    [
     "Vi kom for sent på grunn av trafikkorken.",
     "We were late because of the traffic jam."
    ],
    [
     "På grunn av snøen har togtrafikken blitt avbrutt.",
     "Because of the snow, train traffic has been interrupted."
    ],
    [
     "Du er grunnen til at jeg kom.",
     "You are the reason I came."
    ],
    [
     "Hun snakket for fort, slik at jeg ikke forstod.",
     "She spoke too fast, so I did not understand."
    ],
    [
     "Han jobbet så hardt at han ødela helsen sin.",
     "He worked so hard that he ruined his health."
    ],
    [
     "Det var noe som førte til en strøm med nye ideer.",
     "It was something that led to a stream of new ideas."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: We were late because of the traffic jam.",
     [
      "Vi kom for sent på grunn av trafikkorken."
     ]
    ],
    [
     "Say in Norwegian: Because of toothache I could not sleep. (start with the cause)",
     [
      "På grunn av tannpine kunne jeg ikke sove."
     ]
    ],
    [
     "Say in Norwegian: It was so cold that I stayed at home all day.",
     [
      "Det var så kaldt at jeg ble hjemme hele dagen."
     ]
    ],
    [
     "Say in Norwegian: You are the reason I came. (use grunnen til)",
     [
      "Du er grunnen til at jeg kom."
     ]
    ],
    [
     "Join with slik at: Hun snakket for fort. Jeg forstod ikke.",
     [
      "Hun snakket for fort, slik at jeg ikke forstod.",
      "Hun snakket for fort, slik at jeg ikke forsto."
     ]
    ],
    [
     "Say in Norwegian: The floor is so dirty that it must be washed. (use vaskes)",
     [
      "Gulvet er så skittent at det må vaskes."
     ]
    ]
   ],
   "mistake": [
    "På grunn av jeg var syk, ble jeg hjemme.",
    "Fordi jeg var syk, ble jeg hjemme.",
    "På grunn av takes a noun; a clause with its own verb needs fordi."
   ]
  },
  "dialogue": {
   "title": "Hvorfor kom du for sent?",
   "lines": [
    [
     "A",
     "Møtet begynte klokka ni. Hva skjedde?",
     "The meeting began at nine. What happened?"
    ],
    [
     "B",
     "Vi kom for sent på grunn av trafikkorken.",
     "We were late because of the traffic jam."
    ],
    [
     "A",
     "Hvorfor tok dere ikke toget?",
     "Why did you not take the train?"
    ],
    [
     "B",
     "På grunn av snøen har togtrafikken blitt avbrutt.",
     "Because of the snow, train traffic has been interrupted."
    ],
    [
     "A",
     "Var det så vanskelig å kjøre?",
     "Was it that difficult to drive?"
    ],
    [
     "B",
     "Ja. Det snødde så mye at vi nesten ikke kunne se veien.",
     "Yes. It snowed so much that we could hardly see the road."
    ],
    [
     "A",
     "Da må vi flytte møtet til i morgen, slik at alle kan være med.",
     "Then we must move the meeting to tomorrow, so that everyone can take part."
    ],
    [
     "B",
     "Takk. Jeg er bare glad for at ingen ble skadet.",
     "Thank you. I am just glad that nobody was hurt."
    ]
   ],
   "qs": [
    {
     "q": "Why did B not take the train?",
     "a": [
      "train traffic was interrupted by snow",
      "because of the snow",
      "the snow stopped the trains",
      "snow"
     ]
    },
    {
     "q": "Why does A move the meeting?",
     "a": [
      "so that everyone can take part",
      "so everyone can come",
      "so that all can join"
     ]
    }
   ]
  },
  "text": {
   "title": "Oversvømmelsen som endret byen",
   "kind": "Article",
   "paras": [
    [
     "For ti år siden regnet det i fire dager uten stans. Elva steg så fort at mange måtte forlate husene sine midt på natten. Togtrafikken ble avbrutt, og skolene var stengt i to uker.",
     "Ten years ago it rained for four days without a break. The river rose so fast that many had to leave their houses in the middle of the night. Train traffic was interrupted, and the schools were closed for two weeks."
    ],
    [
     "Skadene skyldtes ikke bare regnet. Husene lå for nær elva, og trærne langs vannet var borte. Dette førte til at vannet rant rett inn i sentrum.",
     "The damage was not due to the rain alone. The houses lay too close to the river, and the trees along the water were gone. This led to the water running straight into the centre."
    ],
    [
     "I dag er det forbudt å bygge nær elva, og byen har plantet nye trær, slik at vannet renner saktere. Da det regnet like mye i fjor, ble ingen hus ødelagt. Oversvømmelsen var altså grunnen til at byen ble tryggere.",
     "Today it is forbidden to build near the river, and the town has planted new trees so that the water runs more slowly. When it rained just as much last year, no houses were destroyed. The flood was, in other words, the reason why the town became safer."
    ]
   ],
   "qs": [
    {
     "q": "Why did many people leave their houses at night?",
     "a": [
      "the river rose so fast",
      "the river rose fast",
      "because the river rose very quickly",
      "flooding"
     ]
    },
    {
     "q": "Name one cause of the damage other than the rain.",
     "a": [
      "the houses were too close to the river",
      "houses too near the river",
      "the trees were gone",
      "there were no trees along the water"
     ]
    },
    {
     "q": "What is the purpose of the new trees?",
     "a": [
      "to make the water run more slowly",
      "to slow the water",
      "so that the water runs more slowly"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (100–140 words) about a trip or an event that did not go as planned. Explain the first cause, at least two things it led to, and what you have learned from it.",
   "sub": "A chain of causes and effects that a reader can follow; at least one på grunn av with a noun, one så … at or slik at, and correct verb-second order when the cause comes first.",
   "use": [
    "på grunn av",
    "slik at",
    "togtrafikken"
   ],
   "model": [
    "I fjor vinter skulle klassen vår reise til Bergen for å se en konsert. Vi hadde planlagt turen i flere måneder, men det gikk ikke som vi hadde tenkt. På grunn av en storm i fjellet ble togtrafikken avbrutt, og vi måtte vente på stasjonen i sju timer. Det var så kaldt der at to av studentene ble syke. Ventetiden førte også til at vi kom fram etter midnatt, og da var konserten over for lenge siden. Vi fikk heller ikke pengene tilbake, fordi billettene bare gjaldt den kvelden. Grunnen til at det gikk så galt, var egentlig at vi reiste samme dag som konserten. Neste gang drar vi dagen før, slik at en forsinkelse ikke ødelegger alt.",
    "One cause (the storm) starts a clear chain: waiting, illness, a missed concert; the last two sentences step back to name the real reason and the lesson."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Få noen til å gjøre det: making, letting, persuading",
  "goal": "Say who made, let, forced or persuaded someone to do something, and what you have had done.",
  "can": [
   "Say who made someone act: få … til å",
   "Give or refuse permission with la + infinitive without å",
   "Say what you have had done: få håret klippet"
  ],
  "words": [
   [
    "overtale",
    "to persuade",
    "v"
   ],
   [
    "tvinge",
    "to force",
    "v"
   ],
   [
    "tvunget til",
    "forced to",
    "phrase"
   ],
   [
    "ombestemme seg",
    "to change one’s mind",
    "v"
   ],
   [
    "pusset opp",
    "renovated, redecorated (from pusse opp)",
    "v"
   ],
   [
    "male",
    "to paint",
    "v"
   ],
   [
    "klippe",
    "to cut (hair, grass)",
    "v"
   ],
   [
    "taket",
    "the roof; the ceiling",
    "n"
   ],
   [
    "låne",
    "to borrow; to lend",
    "v"
   ],
   [
    "klare å",
    "to manage to",
    "phrase"
   ],
   [
    "be om å",
    "to ask (someone) to",
    "phrase"
   ],
   [
    "en ekspert",
    "expert",
    "n"
   ],
   [
    "bestemme",
    "to decide",
    "v"
   ],
   [
    "lyve",
    "to lie, to tell a lie",
    "v"
   ],
   [
    "stå åpen",
    "to be (left) open",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Making, letting and having things done: få and la",
   "summary": "Få someone til å means to get them to do it: Jeg fikk ham til å male huset (I got him to paint the house).",
   "body": [
    "**få** + person + **til å** + infinitive means to make or get someone to do something: **Jeg fikk ham til å male huset.** The method is left open: you may have asked, paid or persuaded. The subject can also be a thing or an event: **Hva fikk deg til å ombestemme deg?**",
    "**la** + person + infinitive means to let or allow, and there is no **å**: **La meg hjelpe deg.** The forms are **lar, lot, har latt**: **Jeg lar deg bestemme.** · **Hun lot ham gå alene.** With things, **la** leaves them in a state: **Hun lot vinduet stå åpent.**",
    "**overtale** and **tvinge** say how it was done, and both take **til å**: **Jeg klarte ikke å overtale Tom til å gjøre det.** In the passive the person affected becomes the subject: **Jeg ble tvunget til å selge bilen min.**",
    "When somebody does a job for you, use **få** + the thing + participle: **Han fikk håret klippet.** He did not cut it himself. Compare “han klippet håret”, which does not tell us whether he had help. The same pattern gives “få bilen reparert” and “få huset malt”."
   ],
   "ex": [
    [
     "Jeg fikk ham til å male huset.",
     "I got him to paint the house."
    ],
    [
     "Hva fikk deg til å ombestemme deg?",
     "What made you change your mind?"
    ],
    [
     "Hun lot ham gå alene.",
     "She let him go alone."
    ],
    [
     "Jeg lar deg bestemme.",
     "I will let you decide."
    ],
    [
     "Jeg ble tvunget til å selge bilen min.",
     "I was forced to sell my car."
    ],
    [
     "Han fikk håret klippet.",
     "He had his hair cut."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: I got him to paint the house.",
     [
      "Jeg fikk ham til å male huset.",
      "Jeg fikk han til å male huset."
     ]
    ],
    [
     "Ask one person: What made you change your mind?",
     [
      "Hva fikk deg til å ombestemme deg?"
     ]
    ],
    [
     "Say in Norwegian: She let him go alone.",
     [
      "Hun lot ham gå alene.",
      "Hun lot han gå alene."
     ]
    ],
    [
     "Say in Norwegian: He had his hair cut.",
     [
      "Han fikk håret klippet.",
      "Han fikk klippet håret."
     ]
    ],
    [
     "Say in Norwegian: I was forced to lie.",
     [
      "Jeg ble tvunget til å lyve."
     ]
    ],
    [
     "Ask: Who left the door open? (use lot and stå)",
     [
      "Hvem lot døren stå åpen?",
      "Hvem lot døra stå åpen?"
     ]
    ]
   ],
   "mistake": [
    "Hun lot ham å gå alene.",
    "Hun lot ham gå alene.",
    "La takes a bare infinitive; å belongs to få … til å, overtale … til å and tvinge … til å."
   ]
  },
  "dialogue": {
   "title": "Huset skal males",
   "lines": [
    [
     "A",
     "Så fint huset ditt er blitt! Har du malt det selv?",
     "How nice your house looks! Did you paint it yourself?"
    ],
    [
     "B",
     "Nei, jeg fikk broren min til å male det.",
     "No, I got my brother to paint it."
    ],
    [
     "A",
     "Hvordan klarte du å overtale ham til det?",
     "How did you manage to persuade him to do that?"
    ],
    [
     "B",
     "Jeg lot ham låne bilen min hele sommeren.",
     "I let him borrow my car all summer."
    ],
    [
     "A",
     "Smart! Vi skal også pusse opp, men jeg får aldri mannen min til å begynne.",
     "Clever! We are going to renovate too, but I never get my husband to start."
    ],
    [
     "B",
     "La ham bestemme fargene. Det får folk til å ombestemme seg.",
     "Let him decide the colours. That makes people change their minds."
    ],
    [
     "A",
     "Og taket? Må vi få det reparert først?",
     "And the roof? Do we have to get it repaired first?"
    ],
    [
     "B",
     "Ja, men ikke gjør det selv. Det beste er å be en ekspert om å reparere det.",
     "Yes, but do not do it yourself. The best thing is to ask an expert to repair it."
    ]
   ],
   "qs": [
    {
     "q": "Who painted the house?",
     "a": [
      "B’s brother",
      "the brother",
      "his brother",
      "her brother"
     ]
    },
    {
     "q": "What did B offer in return?",
     "a": [
      "the car for the summer",
      "to lend him the car",
      "let him borrow the car all summer",
      "the car"
     ]
    },
    {
     "q": "Who should repair the roof?",
     "a": [
      "an expert",
      "a professional"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Eplet faller ikke langt fra stammen: idioms and proverbs",
  "goal": "Recognise common Norwegian idioms and proverbs, and use them without breaking their fixed form.",
  "can": [
   "Use verb idioms such as ta hånd om, krype til korset and være på nippet til å",
   "Quote proverbs in their fixed form",
   "Judge when an idiom suits the situation"
  ],
  "words": [
   [
    "eplet faller ikke langt fra stammen",
    "the apple does not fall far from the tree",
    "phrase"
   ],
   [
    "øving gjør mester",
    "practice makes perfect",
    "phrase"
   ],
   [
    "stille vann har dypest grunn",
    "still waters run deep",
    "phrase"
   ],
   [
    "lett som et plett",
    "a piece of cake, very easy",
    "phrase"
   ],
   [
    "på samme bølgelengde",
    "on the same wavelength",
    "phrase"
   ],
   [
    "på nippet til å",
    "on the point of, about to",
    "phrase"
   ],
   [
    "ta hånd om",
    "to take care of, to deal with",
    "phrase"
   ],
   [
    "krype til korset",
    "to eat humble pie, to come crawling back",
    "phrase"
   ],
   [
    "ha på tungen",
    "to have on the tip of one’s tongue",
    "phrase"
   ],
   [
    "falle i smak",
    "to be to someone’s taste, to go down well",
    "phrase"
   ],
   [
    "i det lange løp",
    "in the long run",
    "phrase"
   ],
   [
    "ha det på det rene",
    "to be clear about something, to have it established",
    "phrase"
   ],
   [
    "et ordtak",
    "proverb, saying",
    "n"
   ],
   [
    "ærlighet",
    "honesty",
    "n"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions: what may change and what may not",
   "summary": "In an idiom you inflect the verb and leave the rest alone: Jeg tar hånd om det (I will take care of it).",
   "body": [
    "An idiom has a meaning of its own that you cannot work out word by word. In a verb idiom the verb is conjugated as usual, but the noun is frozen. **ta hånd om** has no article, whoever is involved: **Jeg tar hånd om det.** · **Vil du at jeg tar hånd om hunden din?** The same goes for **krype til korset**, to admit humbly that you were wrong; a woman breaks up with someone, **men snart kom hun krypende til korset** (but soon she came crawling back).",
    "Some idioms need a certain frame. **være på nippet til** is followed by **å** + infinitive and often by a **da**-clause that interrupts: **Jeg var på nippet til å gi opp da jeg plutselig fant løsningen.** With **falle i smak** the thing is the subject and the person is optional: **Falt maten i smak?**",
    "Proverbs are complete sentences and are quoted as they stand, in the present tense: **Eplet faller ikke langt fra stammen.** · **Øving gjør mester.** An exception proves the point: **Roma ble ikke bygd på en dag.** keeps its past tense because it refers to history.",
    "Translation is a trap. **Stille vann har dypest grunn.** contains **grunn** in the sense “bottom”, not “reason”, and it is said about people who are quiet but have hidden depths. **lett som et plett** works only because the words rhyme; nobody sees a real stain (**plett**) in it.",
    "Register matters too. **Det er lett som et plett!** is cheerful and spoken. **i det lange løp** and **ha det på det rene** are neutral and fit a serious discussion: **La oss ha det på det rene.** announces that you are about to remove a misunderstanding, and it can sound sharp."
   ],
   "ex": [
    [
     "Eplet faller ikke langt fra stammen.",
     "The apple does not fall far from the tree."
    ],
    [
     "Jeg var på nippet til å gi opp da jeg plutselig fant løsningen.",
     "I was on the point of giving up when I suddenly found the solution."
    ],
    [
     "Vi pratet og jeg følte at vi var på samme bølgelengde.",
     "We talked, and I felt that we were on the same wavelength."
    ],
    [
     "Jeg har navnet hans på tungen.",
     "His name is on the tip of my tongue."
    ],
    [
     "Jeg kan forsikre deg om at ærlighet lønner seg i det lange løp.",
     "I can assure you that honesty pays in the long run."
    ],
    [
     "Stille vann har dypest grunn.",
     "Still waters run deep."
    ]
   ],
   "drills": [
    [
     "His daughter is just as stubborn as he is. Quote the proverb about the apple.",
     [
      "Eplet faller ikke langt fra stammen."
     ]
    ],
    [
     "A colleague worries about a problem. Say: I will take care of it. (use hånd)",
     [
      "Jeg tar hånd om det.",
      "Jeg skal ta hånd om det."
     ]
    ],
    [
     "Encourage a friend who is learning the guitar: Practice makes perfect.",
     [
      "Øving gjør mester.",
      "Øvelse gjør mester."
     ]
    ],
    [
     "You almost remember it. Say: His name is on the tip of my tongue.",
     [
      "Jeg har navnet hans på tungen."
     ]
    ],
    [
     "Ask whether the food was to somebody’s taste. (use smak)",
     [
      "Falt maten i smak?"
     ]
    ],
    [
     "Say cheerfully: It’s a piece of cake! (use plett)",
     [
      "Det er lett som et plett!"
     ]
    ]
   ],
   "mistake": [
    "Jeg tar en hånd om det.",
    "Jeg tar hånd om det.",
    "The noun in ta hånd om is frozen: no article, no plural, no adjective."
   ]
  },
  "dialogue": {
   "title": "Den nye kollegaen",
   "lines": [
    [
     "A",
     "Har du møtt den nye kollegaen vår? Jeg har navnet hennes på tungen …",
     "Have you met our new colleague? Her name is on the tip of my tongue …"
    ],
    [
     "B",
     "Maria. Vi pratet i går, og jeg følte at vi var på samme bølgelengde.",
     "Maria. We talked yesterday, and I felt that we were on the same wavelength."
    ],
    [
     "A",
     "Hun sier ikke så mye på møtene.",
     "She does not say much at the meetings."
    ],
    [
     "B",
     "Stille vann har dypest grunn. Hun fant feilen i programmet på ti minutter.",
     "Still waters run deep. She found the error in the program in ten minutes."
    ],
    [
     "A",
     "Virkelig? Jeg var på nippet til å gi opp etter tre dager!",
     "Really? I was on the point of giving up after three days!"
    ],
    [
     "B",
     "For henne var det lett som et plett. Moren hennes er også ingeniør.",
     "For her it was a piece of cake. Her mother is an engineer too."
    ],
    [
     "A",
     "Eplet faller ikke langt fra stammen, altså.",
     "So the apple does not fall far from the tree."
    ],
    [
     "B",
     "Nei. Men hun sier selv at øving gjør mester.",
     "No. But she says herself that practice makes perfect."
    ]
   ],
   "qs": [
    {
     "q": "What does B mean by “stille vann har dypest grunn” here?",
     "a": [
      "Maria is quiet but very able",
      "she is quiet but clever",
      "quiet people can have hidden abilities",
      "she has hidden depths"
     ]
    },
    {
     "q": "How long had A worked on the error?",
     "a": [
      "three days",
      "3 days"
     ]
    },
    {
     "q": "How does Maria herself explain her skill?",
     "a": [
      "practice",
      "practice makes perfect",
      "she has practised"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Knapt, så vidt, langt fra: nuance and understatement",
  "goal": "Grade a statement precisely, from an absolute no to a modest compliment.",
  "can": [
   "Say “hardly” and “only just” with knapt, nesten ikke and så vidt",
   "Praise by understatement: ikke så verst",
   "Strengthen a negative with rett og slett and i det hele tatt"
  ],
  "words": [
   [
    "knapt",
    "barely, hardly",
    "adv"
   ],
   [
    "så vidt",
    "only just, narrowly",
    "adv"
   ],
   [
    "ikke så verst",
    "not bad, quite good",
    "phrase"
   ],
   [
    "langt fra",
    "far from",
    "phrase"
   ],
   [
    "rett og slett",
    "simply, quite simply",
    "phrase"
   ],
   [
    "i det hele tatt",
    "at all; on the whole",
    "phrase"
   ],
   [
    "ikke særlig",
    "not particularly, not very",
    "phrase"
   ],
   [
    "med nød og neppe",
    "by the skin of one’s teeth, only just",
    "phrase"
   ],
   [
    "tilfredsstillende",
    "satisfactory",
    "adj"
   ],
   [
    "rom for tvil",
    "room for doubt",
    "phrase"
   ],
   [
    "flink",
    "good at something, clever",
    "adj"
   ],
   [
    "unnslippe",
    "to escape",
    "v"
   ],
   [
    "nære",
    "close (plural, of friends)",
    "adj"
   ],
   [
    "et råd",
    "piece of advice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Degrees of no: knapt, nesten ikke, så vidt, langt fra",
   "summary": "These words place a statement between yes and no: Tom spiste knapt (Tom hardly ate).",
   "body": [
    "**knapt** and **nesten ikke** both mean “hardly”: almost nothing happened. **Tom spiste knapt.** · **Det var så mørkt at de nesten ikke kunne se.** **Knapt** is already negative, so it is not combined with **ikke**. Before a noun, use **nesten ingen**: **Hun har nesten ingen nære venner.**",
    "**så vidt** looks from the other side: it did happen, but with no margin. In **Han unnslapp så vidt å bli påkjørt og drept av en bil.** the man is alive. The idiom **med nød og neppe** says the same with more drama: **Og det var bare med nød og neppe.** Do not confuse this with **så vidt jeg vet**, “as far as I know”.",
    "**langt fra** + adjective is a polite-looking but severe no: **Ditt arbeid er langt fra tilfredsstillende.** **ikke særlig** is milder in form, yet it is still criticism: **Du er ikke særlig flink i det.**",
    "Understatement can also praise. **Maten var ikke så verst.** literally says “not so bad”, but with a friendly voice it often means that the food was good. A learner who hears only the negative word misses the compliment.",
    "Two phrases remove all doubt. **i det hele tatt** after **ikke** means “at all”: **Toms råd hjalp ikke i det hele tatt.** **rett og slett** means “there is no more to say about it”: **Dette skjønner jeg rett og slett ikke.**"
   ],
   "ex": [
    [
     "Tom spiste knapt.",
     "Tom hardly ate."
    ],
    [
     "Hun har nesten ingen nære venner.",
     "She has almost no close friends."
    ],
    [
     "Han unnslapp så vidt å bli påkjørt og drept av en bil.",
     "He narrowly escaped being hit and killed by a car."
    ],
    [
     "Maten var ikke så verst.",
     "The food was not bad at all."
    ],
    [
     "Ditt arbeid er langt fra tilfredsstillende.",
     "Your work is far from satisfactory."
    ],
    [
     "Toms råd hjalp ikke i det hele tatt.",
     "Tom’s advice did not help at all."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian with one word for “hardly”: Tom hardly ate.",
     [
      "Tom spiste knapt."
     ]
    ],
    [
     "Say in Norwegian: She has almost no close friends.",
     [
      "Hun har nesten ingen nære venner."
     ]
    ],
    [
     "Praise by understatement: The food was not bad. (use verst)",
     [
      "Maten var ikke så verst.",
      "Maten var ikke verst."
     ]
    ],
    [
     "Say in Norwegian: Tom’s advice didn’t help at all.",
     [
      "Toms råd hjalp ikke i det hele tatt.",
      "Rådet til Tom hjalp ikke i det hele tatt."
     ]
    ],
    [
     "Say in Norwegian: There is little room for doubt.",
     [
      "Det er lite rom for tvil."
     ]
    ],
    [
     "Begin with Dette: I simply don’t understand this. (use skjønner and rett og slett)",
     [
      "Dette skjønner jeg rett og slett ikke."
     ]
    ]
   ],
   "mistake": [
    "Tom spiste ikke knapt.",
    "Tom spiste knapt.",
    "Knapt is already negative; a second negative word cancels or confuses the meaning."
   ]
  },
  "dialogue": {
   "title": "Etter eksamen",
   "lines": [
    [
     "A",
     "Hvordan gikk eksamen?",
     "How did the exam go?"
    ],
    [
     "B",
     "Ikke så verst, tror jeg. Men jeg ble så vidt ferdig.",
     "Not bad, I think. But I only just finished."
    ],
    [
     "A",
     "Jeg hadde knapt begynt på siste oppgave da tiden var ute.",
     "I had hardly begun the last task when time was up."
    ],
    [
     "B",
     "Den om økonomi? Den skjønte jeg rett og slett ikke.",
     "The one about economics? I simply did not understand it."
    ],
    [
     "A",
     "Ikke jeg heller. Rådet fra læreren hjalp ikke i det hele tatt.",
     "Neither did I. The teacher’s advice did not help at all."
    ],
    [
     "B",
     "«Les hele boka én gang til.» Det var ikke særlig nyttig kvelden før.",
     "“Read the whole book once more.” That was not very useful the evening before."
    ],
    [
     "A",
     "I fjor bestod jeg med nød og neppe. I år er jeg langt fra sikker.",
     "Last year I passed by the skin of my teeth. This year I am far from certain."
    ],
    [
     "B",
     "Du sier det hvert år, og hvert år går det bra.",
     "You say that every year, and every year it goes well."
    ]
   ],
   "qs": [
    {
     "q": "Did B finish the exam?",
     "a": [
      "yes, only just",
      "yes",
      "just barely",
      "yes, but only just"
     ]
    },
    {
     "q": "What did the teacher advise?",
     "a": [
      "to read the whole book again",
      "reading the whole book once more",
      "read the book again"
     ]
    },
    {
     "q": "How did A do last year?",
     "a": [
      "only just passed",
      "barely passed",
      "passed by the skin of their teeth",
      "passed, but only just"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Sunket med ti prosent: describing data and trends",
  "goal": "Describe figures precisely and draw careful conclusions from them.",
  "can": [
   "Say by how much and to what level: øke med, synke til",
   "Compare with dobbelt så … som and a fraction + av",
   "Report an average and limit a conclusion"
  ],
  "words": [
   [
    "prosent",
    "per cent",
    "n"
   ],
   [
    "øke",
    "to increase, to rise",
    "v"
   ],
   [
    "synke",
    "to sink, to fall, to decrease",
    "v"
   ],
   [
    "antall",
    "number (of)",
    "n"
   ],
   [
    "halvparten",
    "half, the half",
    "n"
   ],
   [
    "en femtedel",
    "a fifth",
    "n"
   ],
   [
    "to tredeler",
    "two thirds",
    "phrase"
   ],
   [
    "dobbelt så",
    "twice as",
    "phrase"
   ],
   [
    "i snitt",
    "on average",
    "phrase"
   ],
   [
    "inntekt",
    "income",
    "n"
   ],
   [
    "andel",
    "share, proportion",
    "n"
   ],
   [
    "omtrent",
    "approximately, about",
    "adv"
   ],
   [
    "flertallet",
    "the majority",
    "n"
   ],
   [
    "sammenlignet med",
    "compared with",
    "phrase"
   ],
   [
    "en undersøkelse",
    "survey; investigation",
    "n"
   ],
   [
    "konklusjon",
    "conclusion",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: med, til, på and av",
   "summary": "Med gives the size of a change: Inntekten min har sunket med ti prosent (My income has fallen by ten per cent).",
   "body": [
    "The preposition decides what a figure means. **med** gives the size of the change: **Inntekten min har sunket med ti prosent.** **til** gives the new level, and **fra … til** gives both ends: “prisen økte fra 40 til 50 kroner” is an increase “med 10 kroner”.",
    "For a level that is not changing, use **være på**: **Merverdiavgiften i Tyskland er på 19 prosent.** For an average, use **i snitt**; when it comes first, the verb follows at once: **I snitt sover vi sju timer hver natt.**",
    "Fractions take **av** + the whole group: **Halvparten av alle norske kvinner vet ingenting om sin pensjon.** · “to tredeler av elevene”, “en femtedel av landet”. For multiples use **dobbelt så** or **tre ganger så** + adjective + **som**: **Han er dobbelt så gammel som henne.**",
    "**antall** can stand without an article directly before a plural noun: **Antall mennesker med diabetes øker over hele verden.** Use **antall** for what you can count, and **andel** for a part of a whole. If a town grows, the number of cyclists may rise while their share falls.",
    "Careful writers limit their claims. **omtrent** marks a rounded figure: **Det er omtrent tre tusen moskéer i Istanbul.** **sammenlignet med** tells the reader what the figure is measured against: **Bilen min er liten sammenlignet med din.**"
   ],
   "ex": [
    [
     "Inntekten min har sunket med ti prosent.",
     "My income has fallen by ten per cent."
    ],
    [
     "Merverdiavgiften i Tyskland er på 19 prosent.",
     "VAT in Germany is 19 per cent."
    ],
    [
     "I snitt sover vi sju timer hver natt.",
     "On average we sleep seven hours every night."
    ],
    [
     "Halvparten av alle norske kvinner vet ingenting om sin pensjon.",
     "Half of all Norwegian women know nothing about their pension."
    ],
    [
     "Antall mennesker med diabetes øker over hele verden.",
     "The number of people with diabetes is rising all over the world."
    ],
    [
     "Han er dobbelt så gammel som henne.",
     "He is twice as old as she is."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: My income has fallen by ten per cent. (use synke)",
     [
      "Inntekten min har sunket med ti prosent.",
      "Inntekten min har sunket med 10 prosent."
     ]
    ],
    [
     "Start with the average: On average we sleep seven hours every night.",
     [
      "I snitt sover vi sju timer hver natt.",
      "I snitt sover vi syv timer hver natt."
     ]
    ],
    [
     "Say in Norwegian: He is twice as old as she is.",
     [
      "Han er dobbelt så gammel som henne.",
      "Han er dobbelt så gammel som hun er.",
      "Han er dobbelt så gammel som hun."
     ]
    ],
    [
     "Say in Norwegian: The number of people with diabetes is rising all over the world. (start with Antall)",
     [
      "Antall mennesker med diabetes øker over hele verden."
     ]
    ],
    [
     "Say in Norwegian: There are about three thousand mosques in Istanbul. (use Det er)",
     [
      "Det er omtrent tre tusen moskéer i Istanbul.",
      "Det er omtrent tre tusen moskeer i Istanbul."
     ]
    ],
    [
     "Say in Norwegian: My car is small compared with yours. (to one person)",
     [
      "Bilen min er liten sammenlignet med din."
     ]
    ]
   ],
   "mistake": [
    "Prisen økte til 10 kroner, fra 40 til 50 kroner.",
    "Prisen økte med 10 kroner, fra 40 til 50 kroner.",
    "Med gives the difference; til gives the level that is reached."
   ]
  },
  "dialogue": {
   "title": "Hva sier tallene?",
   "lines": [
    [
     "A",
     "Har du lest undersøkelsen om byen vår?",
     "Have you read the survey about our town?"
    ],
    [
     "B",
     "Ja. Antall mennesker som sykler til jobben, har økt med 20 prosent.",
     "Yes. The number of people who cycle to work has risen by 20 per cent."
    ],
    [
     "A",
     "Det høres bra ut. Men hvor mange er det egentlig?",
     "That sounds good. But how many is that, actually?"
    ],
    [
     "B",
     "Fra omtrent 500 til 600. Byen har 30 000 innbyggere.",
     "From about 500 to 600. The town has 30,000 inhabitants."
    ],
    [
     "A",
     "Så andelen er fortsatt veldig lav. Flertallet kjører bil?",
     "So the share is still very low. The majority drive?"
    ],
    [
     "B",
     "Ja, omtrent to tredeler av dem som jobber.",
     "Yes, about two thirds of those who work."
    ],
    [
     "A",
     "Da er ikke 20 prosent så mye sammenlignet med hele byen.",
     "Then 20 per cent is not that much compared with the whole town."
    ],
    [
     "B",
     "Nei. Man bør alltid spørre: prosent av hva?",
     "No. One should always ask: per cent of what?"
    ]
   ],
   "qs": [
    {
     "q": "How many people cycle to work now?",
     "a": [
      "about 600",
      "600",
      "around 600"
     ]
    },
    {
     "q": "What share of working people drive?",
     "a": [
      "about two thirds",
      "two thirds",
      "2/3"
     ]
    },
    {
     "q": "What question should one always ask?",
     "a": [
      "per cent of what",
      "percent of what?",
      "per cent of what?"
     ]
    }
   ]
  },
  "text": {
   "title": "Søvn og telefon: en tenkt undersøkelse",
   "kind": "Article",
   "paras": [
    [
     "Tenk deg at vi spør 200 elever ved en skole om søvn. I snitt sover de sju timer hver natt, en halv time mindre enn for fem år siden. Halvparten av elevene bruker telefonen etter klokka elleve om kvelden.",
     "Imagine that we ask 200 pupils at a school about sleep. On average they sleep seven hours every night, half an hour less than five years ago. Half of the pupils use their phone after eleven at night."
    ],
    [
     "Blant dem som bruker telefonen sent, er 60 av 100 trøtte på skolen. Blant de andre er det bare en femtedel. Det er altså tre ganger så mange trøtte elever i den første gruppen som i den andre.",
     "Among those who use their phone late, 60 out of 100 are tired at school. Among the others it is only a fifth. In other words, there are three times as many tired pupils in the first group as in the second."
    ],
    [
     "Så begynner skolen en time senere i en måned. Søvnen øker med tjue minutter, og andelen som kommer for sent, synker fra ti til fire prosent. Likevel bør man være forsiktig med å trekke en klar konklusjon: Én skole og én måned er ikke nok, og vi vet ikke om det er telefonen som gjør elevene trøtte.",
     "Then the school starts an hour later for a month. Sleep increases by twenty minutes, and the share who arrive late falls from ten to four per cent. Even so, one should be careful about drawing a clear conclusion: one school and one month are not enough, and we do not know whether it is the phone that makes the pupils tired."
    ]
   ],
   "qs": [
    {
     "q": "What proportion of the second group is tired at school?",
     "a": [
      "a fifth",
      "one fifth",
      "20 per cent",
      "1/5"
     ]
    },
    {
     "q": "By how much does sleep increase during the trial month?",
     "a": [
      "twenty minutes",
      "20 minutes",
      "by twenty minutes"
     ]
    },
    {
     "q": "Why does the writer warn against firm conclusions?",
     "a": [
      "one school and one month are not enough",
      "the data are too limited",
      "we do not know if the phone is the cause",
      "too little data"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Med mindre, enten … eller, uansett: complex sentences",
  "goal": "Set exact conditions and exceptions in long sentences without losing the word order.",
  "can": [
   "Make an exception with med mindre and a formal condition with dersom",
   "Rule out every alternative with enten … eller and uansett",
   "Choose correctly between hva and hva som after uansett"
  ],
  "words": [
   [
    "med mindre",
    "unless",
    "conj"
   ],
   [
    "dersom",
    "if (more formal than hvis)",
    "conj"
   ],
   [
    "enten",
    "either; whether (with eller)",
    "conj"
   ],
   [
    "uansett",
    "no matter, regardless; in any case",
    "adv"
   ],
   [
    "så snart",
    "as soon as",
    "conj"
   ],
   [
    "ettersom",
    "since, as (giving a reason)",
    "conj"
   ],
   [
    "mindreårig",
    "under age, a minor",
    "adj"
   ],
   [
    "for ikke å",
    "so as not to, in order not to",
    "phrase"
   ],
   [
    "uten å",
    "without (doing)",
    "phrase"
   ],
   [
    "en kontrakt",
    "contract",
    "n"
   ],
   [
    "signere",
    "to sign",
    "v"
   ],
   [
    "et tilbud",
    "offer",
    "n"
   ],
   [
    "takke nei til",
    "to decline, to say no thank you to",
    "phrase"
   ],
   [
    "reglene",
    "the rules",
    "n"
   ]
  ],
  "grammar": {
   "title": "Conditions without hvis: med mindre, dersom, enten, uansett",
   "summary": "One conjunction can carry an exception: Du trenger ikke gå med mindre du vil (You do not have to go unless you want to).",
   "body": [
    "**med mindre** means “unless” and already contains the negation, so the clause after it has no **ikke** of its own: **Du trenger ikke gå med mindre du vil.** The same thought with **hvis** needs one: “hvis du ikke vil”. Do not mix this up with **mindre** “less”, as in **Ikke nøy deg med mindre.**",
    "**dersom** has the same meaning as **hvis**, but belongs more to rules, contracts and careful prose: **I USA er du mindreårig dersom du er under 18 år gammel.** **ettersom** gives a reason the reader can accept as known, and is also more written than **fordi**: **Jeg skal bare bruke våtservietter, ettersom jeg egentlig ikke kan vaske hendene mine enda.** (I am just going to use wet wipes, since I cannot actually wash my hands yet.)",
    "**enten … eller ikke** says that the choice makes no difference: **Du må gjøre det, enten du vil eller ikke.** English “whether” is **om** in an indirect question, but **enten** here, because nobody is asking anything.",
    "**uansett** + question word covers every case. If the question word is the subject of its clause, add **som**: **Jeg vil alltid elske deg, uansett hva som skjer.** · **Det er ikke sant, uansett hvem som sier det.** If there is another subject, there is no **som**: **Uansett hva du gjør, ikke le!**",
    "Infinitives keep long sentences light when the subject is the same. **for ikke å** gives a negative purpose: **Jeg står opp tidlig for ikke å komme for sent.** **uten å** tells what was left undone: **Hvorfor stakk du uten å si noe?** In both, English often uses an -ing form or “so as not to”."
   ],
   "ex": [
    [
     "Du trenger ikke gå med mindre du vil.",
     "You do not have to go unless you want to."
    ],
    [
     "Du må gjøre det, enten du vil eller ikke.",
     "You have to do it, whether you want to or not."
    ],
    [
     "Jeg vil alltid elske deg, uansett hva som skjer.",
     "I will always love you, no matter what happens."
    ],
    [
     "I USA er du mindreårig dersom du er under 18 år gammel.",
     "In the USA you are a minor if you are under 18 years old."
    ],
    [
     "Vi starter så snart han kommer.",
     "We will start as soon as he comes."
    ],
    [
     "Jeg står opp tidlig for ikke å komme for sent.",
     "I get up early so as not to be late."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: You don’t have to go unless you want to. (to one person)",
     [
      "Du trenger ikke gå med mindre du vil.",
      "Du trenger ikke å gå med mindre du vil."
     ]
    ],
    [
     "Say in Norwegian: You have to do it, whether you want to or not. (to one person)",
     [
      "Du må gjøre det, enten du vil eller ikke."
     ]
    ],
    [
     "Say in Norwegian: It is not true, no matter who says it.",
     [
      "Det er ikke sant, uansett hvem som sier det."
     ]
    ],
    [
     "Say in Norwegian: We will start as soon as he comes. (use starter)",
     [
      "Vi starter så snart han kommer."
     ]
    ],
    [
     "Say in Norwegian: I get up early so as not to be late.",
     [
      "Jeg står opp tidlig for ikke å komme for sent."
     ]
    ],
    [
     "Warn a friend: No matter what you do, don’t laugh!",
     [
      "Uansett hva du gjør, ikke le!"
     ]
    ]
   ],
   "mistake": [
    "Jeg elsker deg, uansett hva skjer.",
    "Jeg elsker deg, uansett hva som skjer.",
    "When the question word is the subject of the subordinate clause, som is obligatory."
   ]
  },
  "dialogue": {
   "title": "Kontrakten",
   "lines": [
    [
     "A",
     "Har du signert kontrakten?",
     "Have you signed the contract?"
    ],
    [
     "B",
     "Nei, og jeg gjør det ikke med mindre de endrer reglene om ferie.",
     "No, and I will not do it unless they change the rules about holidays."
    ],
    [
     "A",
     "Man takker ikke nei til et slikt tilbud.",
     "One does not decline an offer like that."
    ],
    [
     "B",
     "Jo, dersom man må jobbe hver helg, enten man vil eller ikke.",
     "Yes, one does, if one has to work every weekend, whether one wants to or not."
    ],
    [
     "A",
     "Har du snakket med sjefen, eller gikk du uten å si noe?",
     "Have you talked to the boss, or did you leave without saying anything?"
    ],
    [
     "B",
     "Jeg ringer ham så snart han er tilbake fra London.",
     "I will call him as soon as he is back from London."
    ],
    [
     "A",
     "Fint. Uansett hva som skjer, må du være høflig.",
     "Good. Whatever happens, you must be polite."
    ],
    [
     "B",
     "Selvsagt. Jeg vil bare ha det på det rene før jeg begynner.",
     "Of course. I just want to have it clear before I start."
    ]
   ],
   "qs": [
    {
     "q": "On what condition will B sign?",
     "a": [
      "if they change the holiday rules",
      "the rules about holidays must change",
      "if the rules about holidays are changed"
     ]
    },
    {
     "q": "When will B call the boss?",
     "a": [
      "as soon as he is back from London",
      "when he is back from London",
      "when he returns from London"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal register: the same message twice",
  "goal": "Move a message between everyday speech and formal written Norwegian, and choose the version the situation calls for.",
  "can": [
   "Recognise formal choices: -s passive, finne sted, være til stede, innen",
   "Replace informal words: stikke → forlate, fikse → reparere",
   "Write a formal letter that states a view, gives reasons and makes a request"
  ],
  "words": [
   [
    "en søknad",
    "application",
    "n"
   ],
   [
    "kommunen",
    "the municipality, the local council",
    "n"
   ],
   [
    "innen",
    "by, no later than; within",
    "prep"
   ],
   [
    "finne sted",
    "to take place",
    "phrase"
   ],
   [
    "til stede",
    "present (at a meeting)",
    "phrase"
   ],
   [
    "et medlem",
    "member",
    "n"
   ],
   [
    "strengt forbudt",
    "strictly prohibited",
    "phrase"
   ],
   [
    "et skjema",
    "form (to fill in)",
    "n"
   ],
   [
    "fylle ut",
    "to fill in, to fill out",
    "v"
   ],
   [
    "stakk",
    "left, took off (informal, from stikke)",
    "v"
   ],
   [
    "en beslutning",
    "decision (formal)",
    "n"
   ],
   [
    "angående",
    "regarding, concerning",
    "prep"
   ],
   [
    "biblioteket",
    "the library",
    "n"
   ],
   [
    "innbyggere",
    "inhabitants, residents",
    "n"
   ],
   [
    "vurdere",
    "to consider, to assess",
    "v"
   ],
   [
    "på vegne av",
    "on behalf of",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register: from spoken to formal written Norwegian",
   "summary": "Formal prose hides the person and names the deadline: Søknaden sendes til kommunen innen 1. mars (The application is to be sent to the municipality by 1 March).",
   "body": [
    "Formal instructions often use the **-s** passive instead of **du må**: **Søknaden sendes til kommunen innen 1. mars.** To a friend you would say “du må sende søknaden før 1. mars”. Note the pair **før** and **innen**: with **innen** the deadline itself is still in time.",
    "Many everyday verbs have a formal partner. A meeting simply “var” yesterday in speech, but in a report **Møtet fant sted i går.** People “kom” in speech, but in the minutes **Ikke alle medlemmer var til stede på møtet i går.** You can say **Kan du fikse den ødelagte radioen?** to your brother and **Kan du reparere den ødelagte radioen?** to a shop.",
    "Some words are clearly informal and would look out of place in a letter. **Hvorfor stakk du uten å si noe?** is for friends. The neutral or written verb is **forlate**: **Plutselig reiste han seg og forlot hallen.**",
    "Formal does not mean long. **Røyking er strengt forbudt.** has four words. The formality comes from the noun in -ing, the missing person and the fixed phrase. Criticism works the same way: **Ditt arbeid er langt fra tilfredsstillende.** is cold because it judges the work and avoids **jeg** completely.",
    "Be consistent within a text. A formal letter that opens with **angående** and a reference to a **beslutning** should not end with **Ha det!** In the other direction, **angående** in a text message to a friend sounds either ironic or angry. You still write **du** or **dere** to the authorities; the pronoun **De** is old-fashioned today."
   ],
   "ex": [
    [
     "Søknaden sendes til kommunen innen 1. mars.",
     "The application is to be sent to the municipality by 1 March."
    ],
    [
     "Møtet fant sted i går.",
     "The meeting took place yesterday."
    ],
    [
     "Ikke alle medlemmer var til stede på møtet i går.",
     "Not all members were present at the meeting yesterday."
    ],
    [
     "Røyking er strengt forbudt.",
     "Smoking is strictly prohibited."
    ],
    [
     "Ditt arbeid er langt fra tilfredsstillende.",
     "Your work is far from satisfactory."
    ],
    [
     "Hvorfor stakk du uten å si noe?",
     "Why did you take off without saying anything?"
    ]
   ],
   "drills": [
    [
     "Formal notice: The application is to be sent to the municipality by 1 March. (-s passive)",
     [
      "Søknaden sendes til kommunen innen 1. mars.",
      "Søknaden sendes til kommunen innen 1 mars."
     ]
    ],
    [
     "Make it formal, using finne sted: Møtet var i går.",
     [
      "Møtet fant sted i går."
     ]
    ],
    [
     "Write for the minutes: Not all members were present at the meeting yesterday.",
     [
      "Ikke alle medlemmer var til stede på møtet i går.",
      "Ikke alle medlemmene var til stede på møtet i går."
     ]
    ],
    [
     "Write a sign: Smoking is strictly prohibited.",
     [
      "Røyking er strengt forbudt."
     ]
    ],
    [
     "Ask a close friend informally: Why did you take off without saying anything? (use stakk)",
     [
      "Hvorfor stakk du uten å si noe?"
     ]
    ],
    [
     "Instruction on a web page: Fill in the form below. (use under)",
     [
      "Fyll ut skjemaet under."
     ]
    ]
   ],
   "mistake": [
    "Møtet tok sted i går.",
    "Møtet fant sted i går.",
    "The formal expression is finne sted; ta sted is a word-for-word copy of English “take place”."
   ]
  },
  "dialogue": {
   "title": "Fra telefon til brev",
   "lines": [
    [
     "A",
     "Hva skriver du?",
     "What are you writing?"
    ],
    [
     "B",
     "Et brev til kommunen. De vil stenge biblioteket!",
     "A letter to the council. They want to close the library!"
    ],
    [
     "A",
     "Les det for meg.",
     "Read it to me."
    ],
    [
     "B",
     "«Hei! Dette er helt på trynet. Dere kan ikke bare stenge biblioteket!»",
     "“Hi! This is completely ridiculous. You can’t just close the library!”"
    ],
    [
     "A",
     "Det kan du si til meg, men ikke til kommunen. Skriv heller: «Vi ber kommunen vurdere beslutningen på nytt.»",
     "You can say that to me, but not to the council. Write instead: “We ask the council to reconsider the decision.”"
    ],
    [
     "B",
     "Og «møtet var i går»?",
     "And “møtet var i går”?"
    ],
    [
     "A",
     "«Møtet fant sted i går, og ikke alle medlemmer var til stede.»",
     "“The meeting took place yesterday, and not all members were present.”"
    ],
    [
     "B",
     "Det høres ut som en advokat. Perfekt!",
     "That sounds like a lawyer. Perfect!"
    ]
   ],
   "qs": [
    {
     "q": "What does the council want to do?",
     "a": [
      "close the library",
      "shut the library"
     ]
    },
    {
     "q": "Why does A reject B’s first version?",
     "a": [
      "it is too informal",
      "too informal for the council",
      "the tone is wrong for the council"
     ]
    },
    {
     "q": "What does the new version ask the council to do?",
     "a": [
      "reconsider the decision",
      "to consider the decision again",
      "reassess the decision"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your local council has decided to close the library in your part of town. Write a formal letter (160–220 words) on behalf of a group of residents. Refer to the decision, give at least two reasons against it, concede one point to the council, propose an alternative and make a clear request with a date.",
   "sub": "Consistent formal register, a logical order (matter, reasons, concession, proposal, request), precise connectors, and no informal words.",
   "use": [
    "angående",
    "biblioteket",
    "på vegne av"
   ],
   "model": [
    "Angående beslutningen om å stenge biblioteket\n\nJeg skriver på vegne av en gruppe innbyggere i bydelen. Møtet der beslutningen ble tatt, fant sted 3. mai, og ikke alle medlemmer var til stede. Vi ber derfor om at saken vurderes på nytt.\n\nFor det første er biblioteket det eneste stedet i bydelen der barn kan gjøre lekser gratis etter skoletid. For det andre brukes det av mange eldre som ikke har datamaskin hjemme, og som får hjelp der til å fylle ut skjemaer fra det offentlige. Dersom biblioteket stenges, må de reise til sentrum, noe som tar nesten en time med buss.\n\nVi forstår at kommunen må bruke mindre penger, og at det koster mye å holde åpent hver dag. Det finnes imidlertid andre løsninger enn å stenge helt. Vi foreslår at biblioteket holder åpent tre dager i uken i stedet for seks, og at frivillige tar ansvar for lørdagene. Flere av oss er villige til å hjelpe.\n\nVi ber om et svar innen 1. juni, og møter gjerne kommunen for å diskutere forslaget.\n\nMed vennlig hilsen\nMaria Santos",
    "The letter keeps one register throughout: matter, two reasons, a real concession with imidlertid, a cheaper alternative, and a request with a deadline (innen 1. juni)."
   ]
  },
  "situations": [
   {
    "prompt": "You were at a party with your best friend, who suddenly disappeared. The next day you send a text message and ask why. Choose the register that fits a close friend.",
    "criteria": [
     "Uses the informal verb stakk, not forlot",
     "Addresses the friend directly with du",
     "Contains no formal phrases such as angående"
    ],
    "model": [
     "Hvorfor stakk du uten å si noe?",
     "Why did you take off without saying anything?"
    ],
    "evidence": [
     "Hvorfor stakk du uten å si noe?",
     "Why did you take off without saying anything?"
    ]
   },
   {
    "prompt": "You work for the local authority and write the information page about a grant. Tell the public where the application goes and that 1 March is the last day.",
    "criteria": [
     "Uses the -s passive instead of du må",
     "Gives the deadline with innen"
    ],
    "model": [
     "Søknaden sendes til kommunen innen 1. mars.",
     "The application is to be sent to the municipality by 1 March."
    ],
    "evidence": [
     "Søknaden sendes til kommunen innen 1. mars.",
     "The application is to be sent to the municipality by 1 March."
    ]
   },
   {
    "prompt": "You are secretary of a housing association. A neighbour asks you in the stairwell how yesterday’s meeting was, and you answer that not everyone came. Then you write the same fact in the official minutes. Give both versions, the spoken one first.",
    "criteria": [
     "The spoken version uses everyday words such as kom",
     "The written version uses til stede and medlemmer",
     "The content is the same in both"
    ],
    "model": [
     "Ikke alle kom i går. – Ikke alle medlemmer var til stede på møtet i går.",
     "Not everyone came yesterday. – Not all members were present at the meeting yesterday."
    ],
    "evidence": [
     "Ikke alle medlemmer var til stede på møtet i går.",
     "Not all members were present at the meeting yesterday."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Hun ble stående: telling a story with shifting time",
  "goal": "Tell a story that moves between scenes, flashbacks and sudden turns.",
  "can": [
   "Paint movement and position with kom løpende, ble stående, fant ham liggende",
   "Cut into a scene with hadde akkurat … da",
   "Step back in time with hadde + participle and return to the past tense"
  ],
  "words": [
   [
    "kom løpende",
    "came running",
    "phrase"
   ],
   [
    "ble stående",
    "remained standing",
    "phrase"
   ],
   [
    "liggende",
    "lying",
    "adj"
   ],
   [
    "flygende",
    "flying",
    "adj"
   ],
   [
    "plutselig",
    "suddenly",
    "adv"
   ],
   [
    "reise seg",
    "to stand up, to get up",
    "v"
   ],
   [
    "forlot",
    "left (from forlate)",
    "v"
   ],
   [
    "snudde seg",
    "turned around",
    "v"
   ],
   [
    "smilte",
    "smiled",
    "v"
   ],
   [
    "banke på",
    "to knock on, to knock at",
    "v"
   ],
   [
    "forgjeves",
    "in vain",
    "adv"
   ],
   [
    "mørket",
    "the darkness",
    "n"
   ],
   [
    "en stemme",
    "voice; vote",
    "n"
   ],
   [
    "like etter",
    "right after, just after",
    "phrase"
   ],
   [
    "kjenne igjen",
    "to recognise",
    "v"
   ]
  ],
  "grammar": {
   "title": "Scenes and flashbacks: kom løpende, ble stående, hadde akkurat … da",
   "summary": "A verb of movement + -ende shows how someone arrived: Hunden min kom løpende etter meg (My dog came running after me).",
   "body": [
    "**komme** + participle in **-ende** shows arrival and manner in one picture: **Hunden min kom løpende etter meg.** · **En gigantisk fugl kom flygende mot ham.** Norwegian does not use this form for an ordinary “was running”; that is simply **løp**.",
    "**bli** + a position verb in **-ende** means that someone stays in the position, often from surprise or hesitation: **Hun ble stående.** After **finne** the participle describes the person found: **Jeg fant ham liggende i sengen.** For a normal ongoing scene, join two verbs with **og** instead: **Han ligger og sover.**",
    "To cut into a scene, start with what was just finished and let **da** bring the event: **Jeg hadde akkurat spist ferdig, da en venn ringte og inviterte meg på middag.** The first clause prepares; the news comes after **da**. The order “da … hadde” does the opposite and looks back.",
    "A flashback needs only a signal. In **Da jeg kom hjem, oppdaget jeg at jeg hadde mistet lommeboken min.** the discovery is in the past tense and the loss, which came earlier, has **hadde** + participle. Once the earlier time is established, return to the simple past for the main line.",
    "Adverbs control the pace. **Plutselig reiste han seg og forlot hallen.** speeds up, and the verb follows directly after **plutselig**. **Noen minutter senere ringte telefonen.** jumps forward. An adverb at the end can close a scene: **Vi banket på døren i fem minutter forgjeves.**"
   ],
   "ex": [
    [
     "Hunden min kom løpende etter meg.",
     "My dog came running after me."
    ],
    [
     "Hun ble stående.",
     "She remained standing."
    ],
    [
     "Jeg fant ham liggende i sengen.",
     "I found him lying in bed."
    ],
    [
     "Jeg hadde akkurat spist ferdig, da en venn ringte og inviterte meg på middag.",
     "I had just finished eating when a friend called and invited me to dinner."
    ],
    [
     "Da jeg kom hjem, oppdaget jeg at jeg hadde mistet lommeboken min.",
     "When I got home, I discovered that I had lost my wallet."
    ],
    [
     "Plutselig reiste han seg og forlot hallen.",
     "Suddenly he stood up and left the hall."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: My dog came running after me.",
     [
      "Hunden min kom løpende etter meg."
     ]
    ],
    [
     "Say in three words: She remained standing.",
     [
      "Hun ble stående."
     ]
    ],
    [
     "Say in Norwegian: I found him lying in bed. (use liggende)",
     [
      "Jeg fant ham liggende i sengen.",
      "Jeg fant ham liggende i senga.",
      "Jeg fant han liggende i senga."
     ]
    ],
    [
     "Start with Plutselig: Suddenly he stood up and left the hall.",
     [
      "Plutselig reiste han seg og forlot hallen."
     ]
    ],
    [
     "Jump forward: A few minutes later the telephone rang. (start with the time)",
     [
      "Noen minutter senere ringte telefonen.",
      "Noen få minutter senere ringte telefonen."
     ]
    ],
    [
     "Say in Norwegian: She turned around and smiled.",
     [
      "Hun snudde seg og smilte."
     ]
    ]
   ],
   "mistake": [
    "Plutselig han reiste seg og forlot hallen.",
    "Plutselig reiste han seg og forlot hallen.",
    "Even at the most dramatic moment the verb stays in second place."
   ]
  },
  "dialogue": {
   "title": "Hva skjedde i går kveld?",
   "lines": [
    [
     "A",
     "Du ser trøtt ut. Hva skjedde i går kveld?",
     "You look tired. What happened last night?"
    ],
    [
     "B",
     "Jeg hadde akkurat lagt meg da noen banket på døren.",
     "I had just gone to bed when somebody knocked on the door."
    ],
    [
     "A",
     "Hvem var det?",
     "Who was it?"
    ],
    [
     "B",
     "Først ingen. Jeg åpnet og ble stående og se ut i mørket.",
     "Nobody at first. I opened and stood there looking out into the darkness."
    ],
    [
     "A",
     "Var du ikke redd?",
     "Were you not afraid?"
    ],
    [
     "B",
     "Jo! Plutselig kom en stor hund løpende mot meg, og like etter hørte jeg en stemme.",
     "I was! Suddenly a big dog came running towards me, and right after that I heard a voice."
    ],
    [
     "A",
     "En stemme du kjente igjen?",
     "A voice that you recognised?"
    ],
    [
     "B",
     "Ja, naboen. Han hadde lett etter hunden i to timer.",
     "Yes, my neighbour. He had been looking for the dog for two hours."
    ]
   ],
   "qs": [
    {
     "q": "What had B just done when somebody knocked?",
     "a": [
      "gone to bed",
      "just gone to bed"
     ]
    },
    {
     "q": "What had the neighbour been doing for two hours?",
     "a": [
      "looking for his dog",
      "looking for the dog",
      "searching for the dog"
     ]
    }
   ]
  },
  "text": {
   "title": "Brevet i skogen",
   "kind": "Story",
   "paras": [
    [
     "Det var nesten mørkt da Anna kom til det lille huset i skogen. Hun banket på døren, først stille, så hardere, men forgjeves. Vinduet sto åpent. Innenfor brant det et lys, og ved siden av lyset lå det et brev med navnet hennes på.",
     "It was almost dark when Anna came to the little house in the forest. She knocked on the door, first quietly, then harder, but in vain. The window stood open. Inside a candle was burning, and next to the candle lay a letter with her name on it."
    ],
    [
     "Hun ble stående. Tretti år tidligere hadde bestefaren hennes forlatt familien uten å si noe. Han hadde bare reist seg fra middagsbordet, tatt på seg frakken og gått. Ingen hadde sett ham siden, og moren hennes hadde aldri villet snakke om det.",
     "She remained standing. Thirty years earlier her grandfather had left the family without saying anything. He had simply stood up from the dinner table, put on his coat and gone. Nobody had seen him since, and her mother had never wanted to talk about it."
    ],
    [
     "Anna hadde akkurat tatt brevet i hånden da en gammel hund kom løpende ut av mørket. Like etter hørte hun en stemme bak seg. «Du har øynene til moren din», sa den. Hun kjente den ikke igjen, men hun visste hvem det var. Hun snudde seg og smilte.",
     "Anna had just taken the letter in her hand when an old dog came running out of the darkness. Right after that she heard a voice behind her. “You have your mother’s eyes,” it said. She did not recognise it, but she knew who it was. She turned around and smiled."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is a flashback, and what happened then?",
     "a": [
      "the second; her grandfather left the family",
      "the second: the grandfather left",
      "paragraph two, when her grandfather left",
      "the second"
     ]
    },
    {
     "q": "What was lying next to the candle?",
     "a": [
      "a letter with her name on it",
      "a letter",
      "a letter to Anna"
     ]
    },
    {
     "q": "Who is most probably speaking at the end?",
     "a": [
      "her grandfather",
      "the grandfather",
      "Anna’s grandfather"
     ]
    }
   ]
  }
 }
]);
