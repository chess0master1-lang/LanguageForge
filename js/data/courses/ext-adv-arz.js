import { advBlock } from './_adv.js';

// Egyptian Arabic B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ARZ = advBlock('arz', 46, [
 {
  "level": "A1",
  "title": "اللغات والبلد: languages and where you are from",
  "goal": "Say which language you speak, ask someone else, and say where you are from.",
  "can": [
   "I can ask بتتكلم انجليزي؟ of a man and بتتكلمي انجليزي؟ of a woman.",
   "I can say أنا من مصر and أنا مش من تونس.",
   "I can say أنا مابتكلمش ياباني."
  ],
  "words": [
   [
    "ياباني",
    "Japanese",
    "adj",
    "yabāni"
   ],
   [
    "انجليزي",
    "English",
    "adj",
    "ingilīzi"
   ],
   [
    "بتتكلم",
    "you speak (to a man)",
    "v",
    "bititkallim"
   ],
   [
    "صيني",
    "Chinese",
    "adj",
    "ṣīni"
   ],
   [
    "مصر",
    "Egypt",
    "n",
    "maṣr"
   ],
   [
    "تونس",
    "Tunisia",
    "n",
    "tūnis"
   ],
   [
    "كندا",
    "Canada",
    "n",
    "kanada"
   ],
   [
    "طالبة",
    "student (f)",
    "n",
    "ṭāliba"
   ],
   [
    "مجرية",
    "Hungarian (f)",
    "adj",
    "magariyya"
   ],
   [
    "الفرنسية",
    "the French (f)",
    "adj",
    "il-faransiyya"
   ],
   [
    "مخبز",
    "bakery",
    "n",
    "makhbaz"
   ],
   [
    "شغال",
    "working",
    "adj",
    "šaḡḡāl"
   ]
  ],
  "grammar": {
   "title": "Languages and origin: بتتكلم, من, and مابـ…ـش",
   "summary": "Egyptian Arabic asks about a language with بتتكلم and about origin with من فين: بتتكلم انجليزي؟",
   "body": [
    "To ask whether someone speaks a language, use **بتتكلم** for a man and **بتتكلمي** for a woman, then the language: **بتتكلم انجليزي؟** (“Do you speak English?”), **بتتكلمي انجليزي؟** (“Do you speak English?”, to a woman). To ask about nationality: **انت ياباني؟** (“Are you Japanese?”).",
    "To say where you are from, use **من**: **أنا من مصر** and, for a denial, **مش** before it: **أنا مش من تونس** (“I'm not Tunisian”). To ask where, use **من فين**: **انت من فين ف كندا؟** (“Where in Canada are you from?”). You can also say what you are: **أنا صيني وبحب الصين** (“I am Chinese and I love China”).",
    "To say you do not speak a language, wrap the verb in **ma-…-sh**: **أنا مابتكلمش ياباني** (“I don't speak Japanese”), **هو مابيتكلمش ياباني في البيت** (“He doesn't speak Japanese at home”). The positive pattern is **بيعرف يتكلم ياباني كويس** (“He speaks Japanese well”).",
    "A feminine noun takes a feminine adjective: **ماري طالبة مجرية** (“Mary is a Hungarian student”), and **بحب الأفلام الفرنسية** (“I love French movies”) has the adjective after the plural noun."
   ],
   "ex": [
    [
     "بتتكلم انجليزي؟",
     "bititkallim ingilīzi? — Do you speak English?"
    ],
    [
     "بتتكلمي انجليزي؟",
     "bititkallimi ingilīzi? — Do you speak English?"
    ],
    [
     "انت ياباني؟",
     "inta yabāni? — Are you Japanese?"
    ],
    [
     "انت من فين ف كندا؟",
     "inta min fēn fi kanada? — Where in Canada are you from?"
    ],
    [
     "أنا مش من تونس.",
     "ana mish min tūnis. — I'm not Tunisian."
    ],
    [
     "أنا مابتكلمش ياباني.",
     "ana ma-batkallimsh yabāni. — I don't speak Japanese."
    ]
   ],
   "drills": [
    [
     "Ask a man in Egyptian Arabic: Do you speak English?",
     [
      "بتتكلم انجليزي؟"
     ]
    ],
    [
     "Ask a woman in Egyptian Arabic: Do you speak English?",
     [
      "بتتكلمي انجليزي؟"
     ]
    ],
    [
     "Say in Egyptian Arabic: Are you Japanese?",
     [
      "انت ياباني؟"
     ]
    ],
    [
     "Say in Egyptian Arabic: Where in Canada are you from?",
     [
      "انت من فين ف كندا؟"
     ]
    ],
    [
     "Say in Egyptian Arabic: I'm not Tunisian.",
     [
      "أنا مش من تونس."
     ]
    ],
    [
     "Say in Egyptian Arabic: I don't speak Japanese.",
     [
      "أنا مابتكلمش ياباني."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "انت من فين؟",
   "lines": [
    [
     "A",
     "انت ياباني؟",
     "inta yabāni? — Are you Japanese?"
    ],
    [
     "B",
     "أنا مش من تونس.",
     "ana mish min tūnis. — I'm not Tunisian."
    ],
    [
     "A",
     "انت من فين ف كندا؟",
     "inta min fēn fi kanada? — Where in Canada are you from?"
    ],
    [
     "B",
     "أنا من مصر.",
     "ana min maṣr. — I'm from Egypt."
    ],
    [
     "A",
     "بتتكلم انجليزي؟",
     "bititkallim ingilīzi? — Do you speak English?"
    ],
    [
     "B",
     "أنا مابتكلمش ياباني.",
     "ana ma-batkallimsh yabāni. — I don't speak Japanese."
    ],
    [
     "A",
     "بتتكلمي انجليزي؟",
     "bititkallimi ingilīzi? — Do you speak English?"
    ],
    [
     "B",
     "أنا صيني وبحب الصين.",
     "ana ṣīni w-baḥibb iṣ-ṣīn. — I am Chinese and I love China."
    ]
   ],
   "qs": [
    {
     "q": "Where is B from?",
     "a": [
      "Egypt",
      "from Egypt"
     ]
    },
    {
     "q": "Which language does B not speak?",
     "a": [
      "Japanese"
     ]
    }
   ]
  },
  "text": {
   "title": "مين بيتكلم إيه",
   "kind": "Story",
   "paras": [
    [
     "انت ياباني؟ أنا مش من تونس. أنا من مصر.",
     "inta yabāni? ana mish min tūnis. ana min maṣr. — Are you Japanese? I'm not Tunisian. I'm from Egypt."
    ],
    [
     "أنا صيني وبحب الصين. بحب الأفلام الفرنسية.",
     "ana ṣīni w-baḥibb iṣ-ṣīn. baḥibb il-aflām il-faransiyya. — I am Chinese and I love China. I love French movies."
    ],
    [
     "ماري طالبة مجرية. أنا شغال في مخبز.",
     "māri ṭāliba maggariyya. ana shaghghāl fi makhbaz. — Mary is a Hungarian student. I work at a bakery."
    ]
   ],
   "qs": [
    {
     "q": "What does Mary study?",
     "a": [
      "she is a student",
      "nothing is said"
     ]
    },
    {
     "q": "Where does the speaker work?",
     "a": [
      "at a bakery",
      "a bakery"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Egyptian Arabic: ask someone whether they speak English, say which language you do not speak, and say where you are from.",
   "sub": "Uses بتتكلم, ma-…-sh and من with a country.",
   "use": [
    "بتتكلم",
    "ياباني",
    "مصر"
   ],
   "model": [
    "بتتكلم انجليزي؟ أنا مابتكلمش ياباني. أنا مش من تونس. أنا من مصر. انت ياباني؟ انت من فين ف كندا؟",
    "The model asks a language question, denies one language with ma-…-sh, denies and states a country, and asks about nationality."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: polite requests with لو سمحت and من فضلك",
  "goal": "Make a request politely with لو سمحت or من فضلك, in the form that matches the person you ask.",
  "can": [
   "I can say ساعدني لو سمحت to a man, ساعديني لو سمحتي to a woman and ساعدوني لو سمحتوا to a group.",
   "I can say من فضلك ساعدني and من فضلكوا ساعدوني.",
   "I can order with ممكن كوباية قهوة لو سمحت؟"
  ],
  "words": [
   [
    "سمحت",
    "you allow (in لو سمحت)",
    "v",
    "samaḥt"
   ],
   [
    "سمحتي",
    "you allow, to a woman",
    "v",
    "samaḥti"
   ],
   [
    "سمحتوا",
    "you allow, to a group",
    "v",
    "samaḥtu"
   ],
   [
    "فضلك",
    "your favour (in من فضلك)",
    "n",
    "faḍlak"
   ],
   [
    "ساعدني",
    "help me",
    "v",
    "sāʿidni"
   ],
   [
    "نزّلني",
    "drop me off",
    "v",
    "nazzilni"
   ],
   [
    "المحطة",
    "the station",
    "n",
    "il-maḥaṭṭa"
   ],
   [
    "كوباية",
    "glass, cup",
    "n",
    "kubbāya"
   ],
   [
    "الزبدة",
    "the butter",
    "n",
    "iz-zibda"
   ],
   [
    "النور",
    "the light",
    "n",
    "in-nūr"
   ],
   [
    "لحظة",
    "moment",
    "n",
    "laḥẓa"
   ],
   [
    "المشكلة",
    "the problem",
    "n",
    "il-mushkila"
   ]
  ],
  "grammar": {
   "title": "Asking politely: لو سمحت, من فضلك and ممكن",
   "summary": "Egyptian Arabic makes a command polite with لو سمحت or من فضلك, and the ending shows whom you ask: ساعدني لو سمحت.",
   "body": [
    "A bare command is plain: **استنى لحظة** (“Wait just a moment”). To make a request polite, add **لو سمحت**: **إفتح النور لو سمحت** (“Turn on the light, please”), **لو سمحت نزّلني عند المحطة** (“Please drop me off at the station”), **إدّيني الزبدة لو سمحت** (“Pass me the butter, please”). The phrase can come before or after the request.",
    "The endings follow the person you ask. To a man: **ساعدني لو سمحت** (“Please help me”). To a woman both parts change: **ساعديني لو سمحتي**. To a group: **ساعدوني لو سمحتوا**.",
    "**من فضلك** works the same way: **من فضلك ساعدني** (“Please help me”) to a man, **من فضلك ساعديني** to a woman, **من فضلكوا ساعدوني** to a group.",
    "Another polite request uses **ممكن** and a verb or a noun: **ممكن تحل المشكلة؟** (“Could you solve the problem?”), **ممكن كوباية قهوة لو سمحت؟** (“May I have a cup of coffee, please?”). To get a man's attention, use **يا استاذ**: **يا استاذ! استنى لحظة** (“Hey you! Please wait”)."
   ],
   "ex": [
    [
     "استنى لحظة.",
     "istanna laḥẓa. — Wait just a moment."
    ],
    [
     "إفتح النور لو سمحت.",
     "iftaḥ in-nūr law samaḥt. — Turn on the light, please."
    ],
    [
     "ساعدني لو سمحت.",
     "sāʿidni law samaḥt. — Please help me."
    ],
    [
     "ساعديني لو سمحتي.",
     "sāʿidīni law samaḥti. — Please help me."
    ],
    [
     "ساعدوني لو سمحتوا.",
     "sāʿidūni law samaḥtu. — Please help me."
    ],
    [
     "من فضلكوا ساعدوني.",
     "min faḍlukū sāʿidūni. — Please help me."
    ],
    [
     "ممكن كوباية قهوة لو سمحت؟",
     "mumkin kubbāyit ʾahwa law samaḥt? — May I have a cup of coffee, please?"
    ]
   ],
   "drills": [
    [
     "Ask a man politely in Egyptian Arabic: Please help me.",
     [
      "ساعدني لو سمحت."
     ]
    ],
    [
     "Ask a woman politely in Egyptian Arabic: Please help me.",
     [
      "ساعديني لو سمحتي."
     ]
    ],
    [
     "Ask a group politely in Egyptian Arabic: Please help me.",
     [
      "ساعدوني لو سمحتوا."
     ]
    ],
    [
     "Ask a group politely in Egyptian Arabic (من فضلكوا): Please help me.",
     [
      "من فضلكوا ساعدوني."
     ]
    ],
    [
     "Ask politely in Egyptian Arabic: Turn on the light, please.",
     [
      "إفتح النور لو سمحت."
     ]
    ],
    [
     "Ask politely in Egyptian Arabic: May I have a cup of coffee, please?",
     [
      "ممكن كوباية قهوة لو سمحت؟"
     ]
    ]
   ],
   "mistake": [
    "ساعدني لو سمحتي.",
    "ساعديني لو سمحتي.",
    "Both the command and لو سمحت agree with the person you ask: ساعدني … سمحت to a man, ساعديني … سمحتي to a woman."
   ]
  },
  "dialogue": {
   "title": "لو سمحت",
   "lines": [
    [
     "A",
     "يا استاذ! استنى لحظة.",
     "yā ustāz! istanna laḥẓa. — Hey you! Please wait."
    ],
    [
     "B",
     "اتفضل ادخل.",
     "itfaḍḍal udkhul. — Please come in."
    ],
    [
     "A",
     "ممكن كوباية قهوة لو سمحت؟",
     "mumkin kubbāyit ʾahwa law samaḥt? — May I have a cup of coffee, please?"
    ],
    [
     "B",
     "إدّيني الزبدة لو سمحت.",
     "iddīni iz-zibda law samaḥt. — Pass me the butter, please."
    ],
    [
     "A",
     "ساعديني لو سمحتي.",
     "sāʿidīni law samaḥti. — Please help me."
    ],
    [
     "B",
     "من فضلك ساعدني.",
     "min faḍlak sāʿidni. — Please help me."
    ],
    [
     "A",
     "لو سمحت نزّلني عند المحطة.",
     "law samaḥt nazzilni ʿand il-maḥaṭṭa. — Please drop me off at the station."
    ],
    [
     "B",
     "ممكن تحل المشكلة؟",
     "mumkin tiḥill il-mushkila? — Could you solve the problem?"
    ]
   ],
   "qs": [
    {
     "q": "What does A order?",
     "a": [
      "a cup of coffee",
      "coffee"
     ]
    },
    {
     "q": "Where does A want to be dropped off?",
     "a": [
      "at the station",
      "the station"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short polite requests in Egyptian Arabic: ask a man, a woman and a group for help, and ask for a cup of coffee.",
   "sub": "Uses لو سمحت, لو سمحتي and لو سمحتوا with the matching command forms.",
   "use": [
    "سمحت",
    "ساعدني",
    "كوباية"
   ],
   "model": [
    "ساعدني لو سمحت. ساعديني لو سمحتي. ساعدوني لو سمحتوا. إفتح النور لو سمحت. ممكن كوباية قهوة لو سمحت؟",
    "The model gives the man, woman and group forms of the same request, then a light request and an order."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a taxi with a male driver you do not know. Ask him politely to drop you off at the station.",
    "criteria": [
     "Uses لو سمحت",
     "Uses the command نزّلني for one man"
    ],
    "model": [
     "لو سمحت نزّلني عند المحطة.",
     "law samaḥt nazzilni ʿand il-maḥaṭṭa. — Please drop me off at the station."
    ],
    "evidence": [
     "ساعدني لو سمحت.",
     "sāʿidni law samaḥt. — Please help me."
    ]
   },
   {
    "prompt": "A woman neighbour is carrying shopping. Ask her politely to help you.",
    "criteria": [
     "Uses لو سمحتي",
     "Uses the feminine command ساعديني"
    ],
    "model": [
     "ساعديني لو سمحتي.",
     "sāʿidīni law samaḥti. — Please help me."
    ],
    "evidence": [
     "عايزه تذكرة لباريس، لو سمحتي.",
     "ʿayza tazkara li-bārīs, law samaḥti. — I'd like a ticket to Paris, please."
    ]
   },
   {
    "prompt": "You are with a group of colleagues and need help. Ask them politely.",
    "criteria": [
     "Uses لو سمحتوا",
     "Uses the group command ساعدوني"
    ],
    "model": [
     "ساعدوني لو سمحتوا.",
     "sāʿidūni law samaḥtu. — Please help me."
    ],
    "evidence": [
     "من فضلكوا ساعدوني.",
     "min faḍlukū sāʿidūni. — Please help me."
    ]
   },
   {
    "prompt": "You are in a café and want a cup of coffee. Order it politely.",
    "criteria": [
     "Uses ممكن",
     "Adds لو سمحت"
    ],
    "model": [
     "ممكن كوباية قهوة لو سمحت؟",
     "mumkin kubbāyit ʾahwa law samaḥt? — May I have a cup of coffee, please?"
    ],
    "evidence": [
     "ممكن تحل المشكلة؟",
     "mumkin tiḥill il-mushkila? — Could you solve the problem?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: حضرتك and the informal ـك",
  "goal": "Ask for a name and promise a message in the polite form with حضرتك and in the informal form with ـك.",
  "can": [
   "I can ask a stranger اسم حضرتك ايه؟ and a friend اسمك إيه؟",
   "I can say مين حضرتك؟ to someone I do not know.",
   "I can say هبعت لحضرتك رسالة politely and هبعتلك رسالة to a friend."
  ],
  "words": [
   [
    "اسم",
    "name",
    "n",
    "esm"
   ],
   [
    "المطار",
    "the airport",
    "n",
    "il-maṭār"
   ],
   [
    "أوصل",
    "I arrive",
    "v",
    "awṣal"
   ],
   [
    "تليفونك",
    "your phone",
    "n",
    "tilifōnak"
   ],
   [
    "عنوان",
    "address",
    "n",
    "ʕinwān"
   ],
   [
    "سكنك",
    "your home",
    "n",
    "sakanak"
   ],
   [
    "ضيعت",
    "I lost",
    "v",
    "ḍayyaʿt"
   ],
   [
    "سابت",
    "she left",
    "v",
    "sabit"
   ],
   [
    "هبعت",
    "I will send",
    "v",
    "habʿat"
   ]
  ],
  "grammar": {
   "title": "Choosing حضرتك or ـك: names, messages and phone numbers",
   "summary": "Egyptian Arabic asks a stranger اسم حضرتك ايه؟ and a friend اسمك إيه؟",
   "body": [
    "With a friend the “your” ending is attached to the noun: **اسمك إيه؟** (“What is your name?”), **إنت اسمك إيه؟** (“What's your name?”), **ضيعت رقم تليفونك** (“I lost your phone number”), **ايه عنوان سكنك؟** (“What's your home address?”).",
    "To a person you treat politely, the noun is followed by **حضرتك** instead: **اسم حضرتك؟** (“What is your name?”), **اسم حضرتك ايه؟** (“What is your name?”). The question “who are you?” has a polite form too: **مين حضرتك؟** (“Who are you?”).",
    "The same split shows after a verb. The informal form is **هبعتلك رسالة أول ما أوصل المطار** (“I'll send you a text as soon as I arrive at the airport”) with the ending ـلك. The polite form is **هبعت لحضرتك رسالة أول ما أوصل المطار**, with **لـ** and حضرتك.",
    "The informal ending shows up in other verbs of giving, too: **هي سابت لك رسالة** (“She left you a message”). Choose حضرتك for a stranger, a customer or a person you respect, and ـك for a friend."
   ],
   "ex": [
    [
     "اسمك إيه؟",
     "ismak ēh? — What is your name?"
    ],
    [
     "اسم حضرتك ايه؟",
     "ism ḥaḍritak ēh? — What is your name?"
    ],
    [
     "مين حضرتك؟",
     "mīn ḥaḍritak? — Who are you?"
    ],
    [
     "ضيعت رقم تليفونك.",
     "ḍayyaʿt raqm tilifōnak. — I lost your phone number."
    ],
    [
     "هبعتلك رسالة أول ما أوصل المطار.",
     "habʿatlak risāla awwil ma awṣal il-maṭār. — I'll send you a text as soon as I arrive at the airport."
    ],
    [
     "هبعت لحضرتك رسالة أول ما أوصل المطار.",
     "habʿat li-ḥaḍritak risāla awwil ma awṣal il-maṭār. — I'll send you a text as soon as I arrive at the airport."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Egyptian Arabic: What is your name?",
     [
      "اسمك إيه؟"
     ]
    ],
    [
     "Ask a stranger politely in Egyptian Arabic: What is your name?",
     [
      "اسم حضرتك ايه؟"
     ]
    ],
    [
     "Ask a stranger politely in Egyptian Arabic: Who are you?",
     [
      "مين حضرتك؟"
     ]
    ],
    [
     "Tell a friend in Egyptian Arabic: I lost your phone number.",
     [
      "ضيعت رقم تليفونك."
     ]
    ],
    [
     "Promise a friend in Egyptian Arabic: I'll send you a text as soon as I arrive at the airport.",
     [
      "هبعتلك رسالة أول ما أوصل المطار."
     ]
    ],
    [
     "Promise a person you respect in Egyptian Arabic: I'll send you a text as soon as I arrive at the airport.",
     [
      "هبعت لحضرتك رسالة أول ما أوصل المطار."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "اسم حضرتك ايه؟",
   "lines": [
    [
     "A",
     "اسم حضرتك ايه؟",
     "ism ḥaḍritak ēh? — What is your name?"
    ],
    [
     "B",
     "هبعت لحضرتك رسالة أول ما أوصل المطار.",
     "habʿat li-ḥaḍritak risāla awwil ma awṣal il-maṭār. — I'll send you a text as soon as I arrive at the airport."
    ],
    [
     "A",
     "مين حضرتك؟",
     "mīn ḥaḍritak? — Who are you?"
    ],
    [
     "B",
     "اسمك إيه؟",
     "ismak ēh? — What is your name?"
    ],
    [
     "A",
     "هبعتلك رسالة أول ما أوصل المطار.",
     "habʿatlak risāla awwil ma awṣal il-maṭār. — I'll send you a text as soon as I arrive at the airport."
    ],
    [
     "B",
     "ضيعت رقم تليفونك.",
     "ḍayyaʿt raqm tilifōnak. — I lost your phone number."
    ],
    [
     "A",
     "ايه عنوان سكنك؟",
     "ēh ʿinwān sakanak? — What's your home address?"
    ],
    [
     "B",
     "هي سابت لك رسالة.",
     "hiyya sabit lak risāla. — She left you a message."
    ]
   ],
   "qs": [
    {
     "q": "Which line asks a name politely?",
     "a": [
      "اسم حضرتك ايه",
      "ism ḥaḍritak ēh"
     ]
    },
    {
     "q": "What did B lose?",
     "a": [
      "your phone number",
      "the phone number"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Egyptian Arabic: ask a stranger politely for a name, ask a friend for a name, and promise a message to each.",
   "sub": "Uses حضرتك with the stranger and the ـك ending with the friend.",
   "use": [
    "اسم",
    "هبعت",
    "المطار"
   ],
   "model": [
    "اسم حضرتك ايه؟ مين حضرتك؟ هبعت لحضرتك رسالة أول ما أوصل المطار. اسمك إيه؟ هبعتلك رسالة أول ما أوصل المطار.",
    "The model asks and promises politely first, then asks and promises in the informal form."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a reception desk and a visitor you do not know arrives. Ask politely for his name.",
    "criteria": [
     "Uses حضرتك",
     "Does not use the informal ـك ending"
    ],
    "model": [
     "اسم حضرتك ايه؟",
     "ism ḥaḍritak ēh? — What is your name?"
    ],
    "evidence": [
     "اسم حضرتك؟",
     "ism ḥaḍritak? — What is your name?"
    ]
   },
   {
    "prompt": "You meet a friend of a friend at a party. Ask informally for his name.",
    "criteria": [
     "Uses اسمك",
     "Does not use حضرتك"
    ],
    "model": [
     "اسمك إيه؟",
     "ismak ēh? — What is your name?"
    ],
    "evidence": [
     "إنت اسمك إيه؟",
     "inta ismak ēh? — What's your name?"
    ]
   },
   {
    "prompt": "You promise your professor to send a message once you arrive at the airport. Use the polite form.",
    "criteria": [
     "Uses لحضرتك",
     "Promises a message at the airport"
    ],
    "model": [
     "هبعت لحضرتك رسالة أول ما أوصل المطار.",
     "habʿat li-ḥaḍritak risāla awwil ma awṣal il-maṭār. — I'll send you a text as soon as I arrive at the airport."
    ],
    "evidence": [
     "هبعتلك رسالة أول ما أوصل المطار.",
     "habʿatlak risāla awwil ma awṣal il-maṭār. — I'll send you a text as soon as I arrive at the airport."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "وعلى كده ونتيجة ده: cause and result across sentences",
  "goal": "Link a result to what came before with وعلى كده, نتيجة ده, وبالطريقة دي and زيادة على كدا.",
  "can": [
   "I can open a result with وعلى كده and نتيجة ده.",
   "I can say وبالطريقة دي to describe how something followed.",
   "I can add a point with زيادة على كدا."
  ],
  "words": [
   [
    "نتيجة",
    "result",
    "n",
    "natīga"
   ],
   [
    "الطريقة",
    "the way, the method",
    "n",
    "iṭ-ṭarīʾa"
   ],
   [
    "زيادة",
    "in addition",
    "n",
    "ziyāda"
   ],
   [
    "الأعداد",
    "the numbers",
    "n",
    "il-aʿdād"
   ],
   [
    "مجموعة",
    "group, set",
    "n",
    "magmūʿa"
   ],
   [
    "النباتات",
    "plants",
    "n",
    "in-nabātāt"
   ],
   [
    "البيئات",
    "environments",
    "n",
    "il-bīʾāt"
   ],
   [
    "أهداف",
    "goals",
    "n",
    "ahdāf"
   ],
   [
    "الشغل",
    "work",
    "n",
    "ish-shughl"
   ],
   [
    "الرياضة",
    "mathematics (the maths)",
    "n",
    "ir-riyāḍa"
   ],
   [
    "اتعلموا",
    "they learned",
    "v",
    "itʿallimū"
   ]
  ],
  "grammar": {
   "title": "Cause and result across sentences: وعلى كده, نتيجة ده, وبالطريقة دي",
   "summary": "Egyptian Arabic links a result to a previous sentence with وعلى كده or نتيجة ده: نتيجة ده، بتسمح البيئات الرطبة للنباتات إنها تكبر.",
   "body": [
    "**وعلى كده** (“thus”) opens a sentence that follows from an earlier point: **وعلى كده فالأعداد الحقيقية عبارة عن مجموعة فرعية من الأعداد المركبة** (“Thus the real numbers are a subset of the complex numbers”). The conclusion comes after فـ.",
    "**نتيجة ده** (“as a result”) names the earlier sentence as the cause: **نتيجة ده، بتسمح البيئات الرطبة للنباتات اللي ليها ورق إنها تكبر** (“As a result, wet environments allow for lush vegetation to grow”).",
    "**وبالطريقة دي** (“thus, in this way”) describes how something came about: **وبالطريقة دي اتعلموا الرياضة والفيزيا والكيميا والأحياء والميكانيكا** (“Thus they studied mathematics, physics, chemistry, biology and mechanics”).",
    "**زيادة على كدا** (“furthermore”) adds a point to the previous one: **زيادة على كدا، كانت المجموعات اللي ليها أهداف عالية للشغل بتنتج جداً** (“Furthermore, groups with high performance goals were extremely productive”). A comma follows the connector in every example."
   ],
   "ex": [
    [
     "وعلى كده فالأعداد الحقيقية عبارة عن مجموعة فرعية من الأعداد المركبة.",
     "wi-ʿala kida fil-aʿdād il-ḥaqīqiyya ʿibāra ʿan magmūʿa farʿiyya min il-aʿdād il-murakkaba. — Thus the real numbers are a subset of the complex numbers."
    ],
    [
     "نتيجة ده، بتسمح البيئات الرطبة للنباتات اللي ليها ورق إنها تكبر.",
     "natīgit da, bitismaḥ il-bīʾāt ir-raṭba lin-nabātāt illi līha waraʾ innaha tikbar. — As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "وبالطريقة دي اتعلموا الرياضة والفيزيا والكيميا والأحياء والميكانيكا.",
     "wi-biṭ-ṭarīʾa di itʿallimū ir-riyāḍa wil-fizya wil-kimya wil-aḥyāʾ wil-mikanīka. — Thus they studied mathematics, physics, chemistry, biology and mechanics."
    ],
    [
     "زيادة على كدا، كانت المجموعات اللي ليها أهداف عالية للشغل بتنتج جداً",
     "ziyāda ʿala kida, kānit il-magmūʿāt illi līha ahdāf ʿāliya lish-shughl bitintig giddan — Furthermore, groups with high performance goals were extremely productive."
    ]
   ],
   "drills": [
    [
     "Say in Egyptian Arabic: Thus the real numbers are a subset of the complex numbers.",
     [
      "وعلى كده فالأعداد الحقيقية عبارة عن مجموعة فرعية من الأعداد المركبة."
     ]
    ],
    [
     "Say in Egyptian Arabic: As a result, wet environments allow for lush vegetation to grow.",
     [
      "نتيجة ده، بتسمح البيئات الرطبة للنباتات اللي ليها ورق إنها تكبر."
     ]
    ],
    [
     "Say in Egyptian Arabic: Thus they studied mathematics, physics, chemistry, biology and mechanics.",
     [
      "وبالطريقة دي اتعلموا الرياضة والفيزيا والكيميا والأحياء والميكانيكا."
     ]
    ],
    [
     "Say in Egyptian Arabic: Furthermore, groups with high performance goals were extremely productive.",
     [
      "زيادة على كدا، كانت المجموعات اللي ليها أهداف عالية للشغل بتنتج جداً"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "نتيجة ده",
   "lines": [
    [
     "A",
     "نتيجة ده، بتسمح البيئات الرطبة للنباتات اللي ليها ورق إنها تكبر.",
     "natīgit da, bitismaḥ il-bīʾāt ir-raṭba lin-nabātāt illi līha waraʾ innaha tikbar. — As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "B",
     "وبالطريقة دي اتعلموا الرياضة والفيزيا والكيميا والأحياء والميكانيكا.",
     "wi-biṭ-ṭarīʾa di itʿallimū ir-riyāḍa wil-fizya wil-kimya wil-aḥyāʾ wil-mikanīka. — Thus they studied mathematics, physics, chemistry, biology and mechanics."
    ],
    [
     "A",
     "زيادة على كدا، كانت المجموعات اللي ليها أهداف عالية للشغل بتنتج جداً",
     "ziyāda ʿala kida, kānit il-magmūʿāt illi līha ahdāf ʿāliya lish-shughl bitintig giddan — Furthermore, groups with high performance goals were extremely productive."
    ],
    [
     "B",
     "وعلى كده فالأعداد الحقيقية عبارة عن مجموعة فرعية من الأعداد المركبة.",
     "wi-ʿala kida fil-aʿdād il-ḥaqīqiyya ʿibāra ʿan magmūʿa farʿiyya min il-aʿdād il-murakkaba. — Thus the real numbers are a subset of the complex numbers."
    ],
    [
     "A",
     "ممكن تحل المشكلة؟",
     "mumkin tiḥill il-mushkila? — Could you solve the problem?"
    ],
    [
     "B",
     "استنى لحظة.",
     "istanna laḥẓa. — Wait just a moment."
    ]
   ],
   "qs": [
    {
     "q": "What do wet environments allow?",
     "a": [
      "vegetation to grow",
      "lush vegetation to grow"
     ]
    },
    {
     "q": "Which connector introduces a further point?",
     "a": [
      "زيادة على كدا",
      "ziyada ala kida"
     ]
    }
   ]
  },
  "text": {
   "title": "من السبب للنتيجة",
   "kind": "Article",
   "paras": [
    [
     "نتيجة ده، بتسمح البيئات الرطبة للنباتات اللي ليها ورق إنها تكبر.",
     "natīgit da, bitismaḥ il-bīʾāt ir-raṭba lin-nabātāt illi līha waraʾ innaha tikbar. — As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "وبالطريقة دي اتعلموا الرياضة والفيزيا والكيميا والأحياء والميكانيكا.",
     "wi-biṭ-ṭarīʾa di itʿallimū ir-riyāḍa wil-fizya wil-kimya wil-aḥyāʾ wil-mikanīka. — Thus they studied mathematics, physics, chemistry, biology and mechanics."
    ],
    [
     "وعلى كده فالأعداد الحقيقية عبارة عن مجموعة فرعية من الأعداد المركبة.",
     "wi-ʿala kida fil-aʿdād il-ḥaqīqiyya ʿibāra ʿan magmūʿa farʿiyya min il-aʿdād il-murakkaba. — Thus the real numbers are a subset of the complex numbers."
    ]
   ],
   "qs": [
    {
     "q": "What did they study?",
     "a": [
      "mathematics, physics, chemistry, biology and mechanics",
      "maths and the sciences"
     ]
    },
    {
     "q": "What are the real numbers?",
     "a": [
      "a subset of the complex numbers",
      "a subset"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Egyptian Arabic that link a result to a cause: use نتيجة ده, وبالطريقة دي, زيادة على كدا and وعلى كده once each.",
   "sub": "Uses each connector at the start of a sentence, followed by a comma where the examples have one.",
   "use": [
    "نتيجة",
    "الطريقة",
    "زيادة"
   ],
   "model": [
    "نتيجة ده، بتسمح البيئات الرطبة للنباتات اللي ليها ورق إنها تكبر. وبالطريقة دي اتعلموا الرياضة والفيزيا والكيميا والأحياء والميكانيكا. زيادة على كدا، كانت المجموعات اللي ليها أهداف عالية للشغل بتنتج جداً",
    "The model chains three connectors, each opening a sentence that follows from the one before."
   ]
  }
 },
 {
  "level": "C1",
  "title": "في الآخر وبمعنى تاني: organising what you say",
  "goal": "Close a list with في الآخر, restate with بمعنى تاني and sum up with باختصار.",
  "can": [
   "I can restate a point with بمعنى تاني.",
   "I can close a series with في الآخر.",
   "I can sum up with باختصار."
  ],
  "words": [
   [
    "بمعنى",
    "in the sense of",
    "phrase",
    "bi-maʿna"
   ],
   [
    "تاني",
    "another, second",
    "adj",
    "tāni"
   ],
   [
    "الآخر",
    "the end, the last",
    "n",
    "il-ākhir"
   ],
   [
    "باختصار",
    "in short",
    "adv",
    "bi-ikhtiṣār"
   ],
   [
    "اكتشاف",
    "discovery",
    "n",
    "iktishāf"
   ],
   [
    "اللغة",
    "language",
    "n",
    "il-lugha"
   ],
   [
    "وسيلة",
    "means, way",
    "n",
    "wasīla"
   ],
   [
    "رحلة",
    "trip",
    "n",
    "reḥla"
   ],
   [
    "البنية",
    "the structure",
    "n",
    "il-binya"
   ],
   [
    "الأخير",
    "the last (one)",
    "adj",
    "il-akhīr"
   ],
   [
    "مهم",
    "important",
    "adj",
    "muhimm"
   ],
   [
    "تتفهم",
    "you understand",
    "v",
    "titfaham"
   ]
  ],
  "grammar": {
   "title": "Organising a text: في الآخر, بمعنى تاني, باختصار",
   "summary": "Egyptian Arabic marks the end of a list with في الآخر, a restatement with بمعنى تاني and a summary with باختصار.",
   "body": [
    "**بمعنى تاني** (“in other words”) restates the previous point: **بمعنى تاني، بتربط البراغماتية اللغة بالفعل** (“In other words, pragmatics link language to action”). It opens the sentence and a comma follows.",
    "**في الآخر** (“finally”) introduces the last item in a series: **في الآخر، حصل اكتشاف لشوية طلائعيات اللي ما عندهاش ميتوكوندريا** (“Finally, some protists lacking mitochondria were discovered”). The phrase **في الآخر الأخير ده** points back to the last item: **في الآخر الأخير ده مهم عشان تتفهم البنية واسعة المجال للكون** (“Finally, the latter is important for the understanding of the large-scale structure of the cosmos”).",
    "**باختصار** (“in short”) sums up before a qualification: **باختصار، عربيتك وسيلة حلوة عشان تقوم برحلة برية، ولكن نادر ما تكون في حد ذاتها وسيلة \"عشان التخييم\"** (“In short, using your car is a great way to take a road trip but seldom in itself a way to ‘camp’”). A **ولكن** clause follows the summary.",
    "In writing, use these markers in order: بمعنى تاني to clarify, في الآخر for the last point, باختصار for the summary."
   ],
   "ex": [
    [
     "بمعنى تاني، بتربط البراغماتية اللغة بالفعل.",
     "bi-maʿna tāni, bitirbiṭ il-bragmatiyya il-lugha bil-fiʿl. — In other words, pragmatics link language to action."
    ],
    [
     "في الآخر، حصل اكتشاف لشوية طلائعيات اللي ما عندهاش ميتوكوندريا.",
     "fil-ākhir, ḥaṣal iktishāf li-shiwayyit ṭalāʾiʿiyyāt illi ma-ʿandahāsh mitōkondrya. — Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "في الآخر الأخير ده مهم عشان تتفهم البنية واسعة المجال للكون.",
     "fil-ākhir il-akhīr da muhimm ʿashān titfaham il-binya wāsiʿit il-magāl lil-kōn. — Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "باختصار، عربيتك وسيلة حلوة عشان تقوم برحلة برية، ولكن نادر ما تكون في حد ذاتها وسيلة \"عشان التخييم\".",
     "bi-ikhtiṣār, ʿarabiyyitak wasīla ḥilwa ʿashān tiʾūm bi-riḥla barriyya, wi-lākin nādir ma tikūn fi ḥadd zātaha wasīla \"ʿashān it-takhyīm\". — In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ]
   ],
   "drills": [
    [
     "Say in Egyptian Arabic: In other words, pragmatics link language to action.",
     [
      "بمعنى تاني، بتربط البراغماتية اللغة بالفعل."
     ]
    ],
    [
     "Say in Egyptian Arabic: Finally, some protists lacking mitochondria were discovered.",
     [
      "في الآخر، حصل اكتشاف لشوية طلائعيات اللي ما عندهاش ميتوكوندريا."
     ]
    ],
    [
     "Say in Egyptian Arabic: Finally, the latter is important for the understanding of the large-scale structure of the cosmos.",
     [
      "في الآخر الأخير ده مهم عشان تتفهم البنية واسعة المجال للكون."
     ]
    ],
    [
     "Say in Egyptian Arabic: In short, using your car is a great way to take a road trip but seldom in itself a way to camp.",
     [
      "باختصار، عربيتك وسيلة حلوة عشان تقوم برحلة برية، ولكن نادر ما تكون في حد ذاتها وسيلة \"عشان التخييم\"."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "في الآخر",
   "lines": [
    [
     "A",
     "بمعنى تاني، بتربط البراغماتية اللغة بالفعل.",
     "bi-maʿna tāni, bitirbiṭ il-bragmatiyya il-lugha bil-fiʿl. — In other words, pragmatics link language to action."
    ],
    [
     "B",
     "في الآخر، حصل اكتشاف لشوية طلائعيات اللي ما عندهاش ميتوكوندريا.",
     "fil-ākhir, ḥaṣal iktishāf li-shiwayyit ṭalāʾiʿiyyāt illi ma-ʿandahāsh mitōkondrya. — Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "A",
     "في الآخر الأخير ده مهم عشان تتفهم البنية واسعة المجال للكون.",
     "fil-ākhir il-akhīr da muhimm ʿashān titfaham il-binya wāsiʿit il-magāl lil-kōn. — Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "B",
     "استنى لحظة.",
     "istanna laḥẓa. — Wait just a moment."
    ],
    [
     "A",
     "باختصار، عربيتك وسيلة حلوة عشان تقوم برحلة برية، ولكن نادر ما تكون في حد ذاتها وسيلة \"عشان التخييم\".",
     "bi-ikhtiṣār, ʿarabiyyitak wasīla ḥilwa ʿashān tiʾūm bi-riḥla barriyya, wi-lākin nādir ma tikūn fi ḥadd zātaha wasīla \"ʿashān it-takhyīm\". — In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ],
    [
     "B",
     "ممكن تحل المشكلة؟",
     "mumkin tiḥill il-mushkila? — Could you solve the problem?"
    ]
   ],
   "qs": [
    {
     "q": "Which marker restates a point?",
     "a": [
      "بمعنى تاني",
      "bi-maʿna tāni"
     ]
    },
    {
     "q": "What does the summary say a car is?",
     "a": [
      "a great way to take a road trip",
      "a good means for a road trip"
     ]
    }
   ]
  },
  "text": {
   "title": "ترتيب الكلام",
   "kind": "Opinion",
   "paras": [
    [
     "بمعنى تاني، بتربط البراغماتية اللغة بالفعل.",
     "bi-maʿna tāni, bitirbiṭ il-bragmatiyya il-lugha bil-fiʿl. — In other words, pragmatics link language to action."
    ],
    [
     "في الآخر، حصل اكتشاف لشوية طلائعيات اللي ما عندهاش ميتوكوندريا.",
     "fil-ākhir, ḥaṣal iktishāf li-shiwayyit ṭalāʾiʿiyyāt illi ma-ʿandahāsh mitōkondrya. — Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "في الآخر الأخير ده مهم عشان تتفهم البنية واسعة المجال للكون.",
     "fil-ākhir il-akhīr da muhimm ʿashān titfaham il-binya wāsiʿit il-magāl lil-kōn. — Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ]
   ],
   "qs": [
    {
     "q": "What was discovered?",
     "a": [
      "protists without mitochondria",
      "some protists"
     ]
    },
    {
     "q": "Which paragraph restates a point?",
     "a": [
      "the first"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Egyptian Arabic that organise a short argument: restate one point with بمعنى تاني, close the list with في الآخر and sum up with باختصار.",
   "sub": "Uses the three markers at the start of sentences, in the order restate, close, sum up.",
   "use": [
    "بمعنى",
    "الآخر",
    "باختصار"
   ],
   "model": [
    "بمعنى تاني، بتربط البراغماتية اللغة بالفعل. في الآخر، حصل اكتشاف لشوية طلائعيات اللي ما عندهاش ميتوكوندريا. باختصار، عربيتك وسيلة حلوة عشان تقوم برحلة برية، ولكن نادر ما تكون في حد ذاتها وسيلة \"عشان التخييم\".",
    "The model restates, closes the list and sums up, each with its own marker."
   ]
  }
 }
]);
