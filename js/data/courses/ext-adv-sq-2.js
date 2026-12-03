import { advBlock } from './_adv.js';

// Albanian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SQ_2 = advBlock('sq', 32, [
 {
  "level": "A1",
  "title": "Saying no: nuk, askush and asgjë",
  "goal": "Say that something is not so, that you do not do something and that nobody or nothing is involved.",
  "can": [
   "Say I am not with unë nuk jam (Unë nuk jam francez)",
   "Negate any verb with nuk (Nuk bëj asgjë)",
   "Use askush and asgjë with a negative verb (Askush nuk erdhi)"
  ],
  "words": [
   [
    "nuk",
    "not",
    "particle"
   ],
   [
    "askush",
    "nobody",
    "pron"
   ],
   [
    "asgjë",
    "nothing",
    "pron"
   ],
   [
    "francez",
    "French (man)",
    "adj"
   ],
   [
    "këngëtare",
    "singer (f.)",
    "n"
   ],
   [
    "student",
    "student",
    "n"
   ],
   [
    "përgjigje",
    "answers",
    "n"
   ],
   [
    "kemi",
    "we have",
    "v"
   ],
   [
    "është",
    "is",
    "v"
   ],
   [
    "jam",
    "I am",
    "v"
   ],
   [
    "unë",
    "I",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Saying no: nuk with verbs and askush, asgjë",
   "summary": "Put nuk before the verb: Unë nuk jam francez means “I am not French”.",
   "body": [
    "The negative word **nuk** goes directly before the verb. With “to be”: **Unë nuk jam francez** (“I am not French”), **Unë nuk jam mjek** (“I'm not a doctor”) and **Tomi nuk është student** (“Tom isn't a student”). The pronoun **unë** may be dropped: **Nuk jam këngëtare** (“I'm not a singer”).",
    "The same nuk negates other verbs: **Nuk bëj asgjë** (“I don't do anything”) and **Nuk kemi përgjigje** (“We don't have answers”).",
    "Words such as **askush** (“nobody”) and **asgjë** (“nothing”) are used with a negative verb: **Askush nuk erdhi** (“Nobody came”) and **Nuk bëj asgjë**. Albanian keeps nuk in these sentences.",
    "A short answer is simply **Jo**, or a full negative sentence."
   ],
   "ex": [
    [
     "Unë nuk jam francez.",
     "I am not French."
    ],
    [
     "Unë nuk jam mjek.",
     "I'm not a doctor."
    ],
    [
     "Nuk jam këngëtare.",
     "I'm not a singer."
    ],
    [
     "Tomi nuk është student.",
     "Tom isn't a student."
    ],
    [
     "Nuk bëj asgjë.",
     "I don't do anything."
    ],
    [
     "Askush nuk erdhi.",
     "Nobody came."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: I am not French.",
     [
      "Unë nuk jam francez."
     ]
    ],
    [
     "Say in Albanian: I'm not a doctor.",
     [
      "Unë nuk jam mjek."
     ]
    ],
    [
     "Say in Albanian (a woman): I'm not a singer.",
     [
      "Nuk jam këngëtare."
     ]
    ],
    [
     "Say in Albanian: Tom isn't a student.",
     [
      "Tomi nuk është student."
     ]
    ],
    [
     "Say in Albanian: I don't do anything.",
     [
      "Nuk bëj asgjë."
     ]
    ],
    [
     "Say in Albanian: Nobody came.",
     [
      "Askush nuk erdhi."
     ]
    ]
   ],
   "mistake": [
    "Unë jam nuk francez.",
    "Unë nuk jam francez.",
    "Nuk comes directly before the verb, not after it."
   ]
  },
  "dialogue": {
   "title": "Who is it?",
   "lines": [
    [
     "A",
     "Kush je ti?",
     "Who are you?"
    ],
    [
     "B",
     "Unë nuk jam francez.",
     "I am not French."
    ],
    [
     "A",
     "Tomi nuk është student.",
     "Tom isn't a student."
    ],
    [
     "B",
     "Nuk kemi përgjigje.",
     "We don't have answers."
    ],
    [
     "A",
     "Askush nuk erdhi.",
     "Nobody came."
    ],
    [
     "B",
     "Nuk bëj asgjë.",
     "I don't do anything."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about nationality?",
     "a": [
      "B is not French"
     ]
    },
    {
     "q": "Who came?",
     "a": [
      "Nobody"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences saying what you are not and what you do not do: a profession you do not have, a nationality you do not have, and something you do not do.",
   "sub": "A good answer uses unë nuk jam or nuk jam for what you are not and nuk before other verbs.",
   "use": [
    "francez",
    "asgjë"
   ],
   "model": [
    "Unë nuk jam francez. Unë nuk jam mjek. Nuk jam këngëtare. Tomi nuk është student. Nuk bëj asgjë.",
    "The model uses nuk jam three times and nuk with another verb plus asgjë."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and polite you: ti and ju",
  "goal": "Choose between the informal ti and the polite ju in questions, possessives and rules.",
  "can": [
   "Ask A flet shqip? (informal) and A flisni anglisht? (polite)",
   "Ask Si të quajnë? and Si ju quajnë?",
   "Use tënde and tuaja for your"
  ],
  "words": [
   [
    "ti",
    "you (informal)",
    "pron"
   ],
   [
    "ju",
    "you (polite or plural)",
    "pron"
   ],
   [
    "flet",
    "you speak (informal)",
    "v"
   ],
   [
    "flisni",
    "you speak (polite)",
    "v"
   ],
   [
    "quajnë",
    "they call",
    "v"
   ],
   [
    "tënde",
    "your (informal, f.)",
    "det"
   ],
   [
    "tuaja",
    "your (polite)",
    "det"
   ],
   [
    "jeni",
    "you are (polite)",
    "v"
   ],
   [
    "lejohet",
    "is allowed",
    "v"
   ],
   [
    "ankesen",
    "complaint (accusative)",
    "n"
   ],
   [
    "pikëpamjet",
    "views",
    "n"
   ],
   [
    "respektoj",
    "I respect",
    "v"
   ],
   [
    "gjuhën",
    "language (accusative)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal and polite you: ti and ju",
   "summary": "Albanian has an informal ti and a polite ju: A flet shqip? to a friend and A flisni anglisht? to someone you respect.",
   "body": [
    "The pronoun, the verb ending and the clitic all change. Informal: **A flet shqip?** and **Si të quajnë?** (“What's your name?”). Polite: **A flisni anglisht?** and **Si ju quajnë?**. Compare **flet** and **flisni**, **të** and **ju**.",
    "The pronoun appears for emphasis in either register: **Ti flet gjuhën time** (“You speak my language”) and **Flisni ju spanjisht?** (“Do you speak Spanish?”). **Kush je ti?** is informal and **Kush jeni ju?** is polite (“Who are you?”).",
    "The possessive differs too: **Nuk e kuptoj ankesen tende** (“I don't understand your complaint”) with informal **tende**, and **I respektoj pikëpamjet tuaja** (“I respect your views”) with polite **tuaja**.",
    "The same split appears in rules: **Nuk lejohesh të flasësh frëngjisht këtu** and **Nuk të lejohet të flasësh frëngjisht këtu** (“You're not allowed to speak French here”). Use ti with friends, family and children; use ju with strangers, elders and officials."
   ],
   "ex": [
    [
     "A flet shqip?",
     "Do you speak Albanian? (informal)"
    ],
    [
     "A flisni anglisht?",
     "Do you speak English? (polite)"
    ],
    [
     "Si të quajnë?",
     "What's your name? (informal)"
    ],
    [
     "Si ju quajnë?",
     "What's your name? (polite)"
    ],
    [
     "Nuk e kuptoj ankesen tende.",
     "I don't understand your complaint. (informal)"
    ],
    [
     "I respektoj pikëpamjet tuaja.",
     "I respect your views. (polite)"
    ]
   ],
   "drills": [
    [
     "Say in Albanian to a friend: Do you speak Albanian?",
     [
      "A flet shqip?"
     ]
    ],
    [
     "Say in Albanian to a stranger: Do you speak English?",
     [
      "A flisni anglisht?"
     ]
    ],
    [
     "Say in Albanian to a child: What's your name?",
     [
      "Si të quajnë?"
     ]
    ],
    [
     "Say in Albanian to an elder: What's your name?",
     [
      "Si ju quajnë?"
     ]
    ],
    [
     "Say in Albanian to a friend: Who are you?",
     [
      "Kush je ti?"
     ]
    ],
    [
     "Say in Albanian to a stranger: Who are you?",
     [
      "Kush jeni ju?"
     ]
    ]
   ],
   "mistake": [
    "A flisni shqip, ti?",
    "A flet shqip?",
    "Choose one register: flet goes with ti, flisni with ju."
   ]
  },
  "dialogue": {
   "title": "A stranger and a child",
   "lines": [
    [
     "A",
     "Si ju quajnë?",
     "What's your name? (to an adult stranger)"
    ],
    [
     "B",
     "Kush jeni ju?",
     "Who are you?"
    ],
    [
     "A",
     "A flisni anglisht?",
     "Do you speak English?"
    ],
    [
     "B",
     "Flisni ju spanjisht?",
     "Do you speak Spanish?"
    ],
    [
     "A",
     "Ti flet gjuhën time.",
     "You speak my language. (to a child)"
    ],
    [
     "B",
     "A flet shqip?",
     "Do you speak Albanian?"
    ]
   ],
   "qs": [
    {
     "q": "How does A ask the stranger’s name?",
     "a": [
      "Politely, with Si ju quajnë"
     ]
    },
    {
     "q": "Which language does B ask the stranger about?",
     "a": [
      "Spanish"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short questions: two polite questions to a stranger and two informal questions to a friend. Ask about a name and about languages.",
   "sub": "A good answer keeps ju with flisni and ti with flet.",
   "use": [
    "flet",
    "flisni",
    "quajnë"
   ],
   "model": [
    "Si ju quajnë? A flisni anglisht? Si të quajnë? A flet shqip? Kush jeni ju? Kush je ti?",
    "The model asks the same two questions in the polite and then the informal register."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger at a conference and ask his name.",
    "criteria": [
     "Uses ju, not ti",
     "Keeps the pronoun ju before quajnë"
    ],
    "model": [
     "Si ju quajnë?",
     "What's your name?"
    ],
    "evidence": [
     "Si të quajnë?",
     "What's your name? (informal)"
    ]
   },
   {
    "prompt": "You ask a close friend whether she speaks Albanian.",
    "criteria": [
     "Uses flet, not flisni",
     "Starts with a"
    ],
    "model": [
     "A flet shqip?",
     "Do you speak Albanian?"
    ],
    "evidence": [
     "A flisni anglisht?",
     "Do you speak English? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register in invitations and conditions: ejani, do të vini",
  "goal": "Choose the polite or informal form in invitations, requests and conditions.",
  "can": [
   "Invite informally with eja and politely with ejani",
   "Make a polite condition with nqs do të vini …, ejani",
   "Request politely with ju lutem and informally with të lutem"
  ],
  "words": [
   [
    "ejani",
    "come (polite)",
    "v"
   ],
   [
    "vini",
    "you come (polite)",
    "v"
   ],
   [
    "vizitoni",
    "visit (polite)",
    "v"
   ],
   [
    "ndonjehere",
    "ever",
    "adv"
   ],
   [
    "trajtoni",
    "treat (polite)",
    "v"
   ],
   [
    "lutem",
    "I beg",
    "v"
   ],
   [
    "menunë",
    "menu (accusative)",
    "n"
   ],
   [
    "gotë",
    "glass",
    "n"
   ],
   [
    "thuash",
    "you say (informal)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register in invitations and conditions",
   "summary": "The polite imperative ends in -ni: Eja këtu (informal) versus Nqs do te vini ndonjehere ne qytet, ejani te me vizitoni (polite).",
   "body": [
    "An invitation to one friend uses the bare imperative: **Eja këtu** (“Come here”) and **Të lutem eja** (“Please come”). To someone you address as ju, add **-ni**: **ejani**, as in **Nqs do te vini ndonjehere ne qytet, ejani te me vizitoni** (“If you ever come to town, come to see me”). Here **do të vini** is the polite future.",
    "Requests show the same pair of pronouns: informal **Të lutem hape dritaren** (“Please open the window”) and **Të lutem, më jep një gotë ujë** (“Please give me a glass of water”), polite **Ju lutem vendosni maskën** (“Please wear a mask”) and **Mund ta shoh menunë, ju lutem?** (“Can I see the menu, please?”).",
    "Informal conditions use ti: **Nëqoftëse ti nuk do të ma thuash, mirë është** (“If you don't want to tell me, that's fine”). Polite speech uses the -ni forms, as in **Njerëzve u them: Na trajtoni siç ju trajtojmë** (“All I say to people is you treat us the way we treat you”).",
    "A welcome to a guest is polite: **Mirë se vini** (“Welcome”), with the polite plural verb. Choose the register that fits the reader or listener."
   ],
   "ex": [
    [
     "Eja këtu.",
     "Come here. (informal)"
    ],
    [
     "Të lutem hape dritaren.",
     "Please open the window. (informal)"
    ],
    [
     "Nëqoftëse ti nuk do të ma thuash, mirë është.",
     "If you don't want to tell me, that's fine. (informal)"
    ],
    [
     "Nqs do te vini ndonjehere ne qytet, ejani te me vizitoni.",
     "If you ever come to town, come to see me. (polite)"
    ],
    [
     "Ju lutem vendosni maskën.",
     "Please wear a mask. (polite)"
    ],
    [
     "Mund ta shoh menunë, ju lutem?",
     "Can I see the menu, please? (polite)"
    ]
   ],
   "drills": [
    [
     "Say in Albanian to a friend: Come here.",
     [
      "Eja këtu."
     ]
    ],
    [
     "Say in Albanian to a friend: Please open the window.",
     [
      "Të lutem hape dritaren."
     ]
    ],
    [
     "Say in Albanian to a friend: If you don't want to tell me, that's fine.",
     [
      "Nëqoftëse ti nuk do të ma thuash, mirë është."
     ]
    ],
    [
     "Say in Albanian to a guest: If you ever come to town, come to see me.",
     [
      "Nqs do te vini ndonjehere ne qytet, ejani te me vizitoni."
     ]
    ],
    [
     "Say in Albanian on a notice: Please wear a mask.",
     [
      "Ju lutem vendosni maskën."
     ]
    ],
    [
     "Say in Albanian to a waiter: Can I see the menu, please?",
     [
      "Mund ta shoh menunë, ju lutem?"
     ]
    ]
   ],
   "mistake": [
    "Ju lutem hape dritaren.",
    "Të lutem hape dritaren.",
    "Ju lutem goes with the polite -ni imperative; të lutem goes with the bare imperative."
   ]
  },
  "dialogue": {
   "title": "A welcome and a request",
   "lines": [
    [
     "A",
     "Mirë se vini.",
     "Welcome."
    ],
    [
     "B",
     "Faleminderit!",
     "Thank you!"
    ],
    [
     "A",
     "Mund t'ju ndihmoj?",
     "Can I help you?"
    ],
    [
     "B",
     "Mund ta shoh menunë, ju lutem?",
     "Can I see the menu, please?"
    ],
    [
     "A",
     "Eja këtu.",
     "Come here. (to a child)"
    ],
    [
     "B",
     "Të lutem eja.",
     "Please come. (to a friend)"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask for?",
     "a": [
      "The menu"
     ]
    },
    {
     "q": "How does A welcome the guest?",
     "a": [
      "Mirë se vini",
      "Welcome"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short lines: an invitation to a friend, an invitation to a polite guest, and a polite request.",
   "sub": "A good answer uses eja for the friend, ejani or do të vini for the guest and ju lutem for the polite request.",
   "use": [
    "ejani",
    "lutem"
   ],
   "model": [
    "Të lutem eja. Nqs do te vini ndonjehere ne qytet, ejani te me vizitoni. Ju lutem vendosni maskën.",
    "The model gives one informal and two polite lines, each in its own register."
   ]
  },
  "situations": [
   {
    "prompt": "You invite a visiting professor to come and see you if he is ever in town.",
    "criteria": [
     "Uses the polite ejani",
     "Uses do të vini"
    ],
    "model": [
     "Nqs do te vini ndonjehere ne qytet, ejani te me vizitoni.",
     "If you ever come to town, come to see me."
    ],
    "evidence": [
     "Nqs do te vini ndonjehere ne qytet, ejani te me vizitoni.",
     "If you ever come to town, come to see me."
    ]
   },
   {
    "prompt": "You ask a close friend to open the window.",
    "criteria": [
     "Uses të lutem",
     "Uses the bare imperative hape"
    ],
    "model": [
     "Të lutem hape dritaren.",
     "Please open the window."
    ],
    "evidence": [
     "Të lutem eja.",
     "Please come."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: me 90 herë, të paktën, pritet",
  "goal": "Report growth, minimum figures and expectations precisely in the way news Albanian does.",
  "can": [
   "Report growth with është rritur me 90 herë",
   "State a minimum with të paktën",
   "Mark an expectation with që pritet të rritet"
  ],
  "words": [
   [
    "rritur",
    "grown",
    "v"
   ],
   [
    "herë",
    "times",
    "n"
   ],
   [
    "paktën",
    "at least",
    "adv"
   ],
   [
    "pritet",
    "is expected",
    "v"
   ],
   [
    "rritet",
    "grows",
    "v"
   ],
   [
    "viktimave",
    "victims (genitive)",
    "n"
   ],
   [
    "numri",
    "the number",
    "n"
   ],
   [
    "ekonomia",
    "the economy",
    "n"
   ],
   [
    "pacientëve",
    "patients (dative)",
    "n"
   ],
   [
    "virusi",
    "the virus",
    "n"
   ],
   [
    "spital",
    "hospital",
    "n"
   ],
   [
    "muaj",
    "months",
    "n"
   ],
   [
    "vlefshme",
    "valid",
    "adj"
   ],
   [
    "biletë",
    "ticket",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends in news Albanian",
   "summary": "Growth is reported with është rritur me and a multiplier: Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë.",
   "body": [
    "Growth uses the perfect **është rritur** with **me** and a figure: **Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë** (“Since then, China's economic size has grown by 90 times”). **Që nga ajo kohë** (“since then”) opens the sentence.",
    "A floor is marked with **të paktën** (“at least”): **Numri i viktimave është të paktën 15, një numër që pritet të rritet** (“The death toll is at least 15, a figure which is expected to rise”). The relative clause **që pritet të rritet** gives the forecast.",
    "The same phrase works for other quantities: **Disa pacientëve mund t'ju jetë ngjitur virusi në spital, - mendon dr. Molli, - dhe të paktën dy ishin punonjës shëndetësorë në spital** (“Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers”).",
    "Official notices use it for a minimum duration: **Pasaporta duhet të jetë e vlefshme për të paktën 6 muaj pas datave të udhëtimit** (“Your passport must be valid for at least 6 months beyond your travel dates”)."
   ],
   "ex": [
    [
     "Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Numri i viktimave është të paktën 15, një numër që pritet të rritet.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Disa pacientëve mund t'ju jetë ngjitur virusi në spital, - mendon dr. Molli, - dhe të paktën dy ishin punonjës shëndetësorë në spital.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "Pasaporta duhet të jetë e vlefshme për të paktën 6 muaj pas datave të udhëtimit. Ju duhet një biletë kthimi ose vajtje-ardhje për të vërtetuar se sa do të zgjasë qëndrimi juaj.",
     "Your passport must be valid for at least 6 months beyond your travel dates. A round/onward trip ticket is needed to prove how long you will stay."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: Since then, China's economic size has grown by 90 times.",
     [
      "Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë."
     ]
    ],
    [
     "Say in Albanian: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Numri i viktimave është të paktën 15, një numër që pritet të rritet."
     ]
    ],
    [
     "Say in Albanian: Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers.",
     [
      "Disa pacientëve mund t'ju jetë ngjitur virusi në spital, - mendon dr. Molli, - dhe të paktën dy ishin punonjës shëndetësorë në spital."
     ]
    ],
    [
     "Say in Albanian: Your passport must be valid for at least 6 months beyond your travel dates. A round/onward trip ticket is needed to prove how long you will stay.",
     [
      "Pasaporta duhet të jetë e vlefshme për të paktën 6 muaj pas datave të udhëtimit. Ju duhet një biletë kthimi ose vajtje-ardhje për të vërtetuar se sa do të zgjasë qëndrimi juaj."
     ]
    ]
   ],
   "mistake": [
    "Ekonomia e Kinës është rritur 90 herë pritet.",
    "Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë.",
    "Growth uses është rritur me; pritet marks an expectation in a relative clause."
   ]
  },
  "dialogue": {
   "title": "A news exchange",
   "lines": [
    [
     "A",
     "Kush je ti?",
     "Who are you?"
    ],
    [
     "B",
     "Numri i viktimave është të paktën 15, një numër që pritet të rritet.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "Faleminderit!",
     "Thank you!"
    ],
    [
     "B",
     "Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "A",
     "E mrekullueshme!",
     "Wonderful!"
    ]
   ],
   "qs": [
    {
     "q": "What is expected about the death toll?",
     "a": [
      "It will rise"
     ]
    },
    {
     "q": "By how much did China's economy grow?",
     "a": [
      "90 times"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Numri i viktimave është të paktën 15, një numër që pritet të rritet.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Disa pacientëve mund t'ju jetë ngjitur virusi në spital, - mendon dr. Molli, - dhe të paktën dy ishin punonjës shëndetësorë në spital.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ]
   ],
   "qs": [
    {
     "q": "How many hospital health workers were affected at least?",
     "a": [
      "Two"
     ]
    },
    {
     "q": "Who thinks patients might have contracted the virus in hospital?",
     "a": [
      "Dr. Moll"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style summary of three sentences: a growth with a multiplier, a minimum figure and an expected rise.",
   "sub": "A good answer uses është rritur me … herë, të paktën and që pritet të rritet.",
   "use": [
    "rritur",
    "paktën",
    "pritet"
   ],
   "model": [
    "Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë. Numri i viktimave është të paktën 15, një numër që pritet të rritet.",
    "The model reports a past growth and then a minimum with a forecast, in attested news patterns."
   ]
  }
 }
]);
