import { advBlock } from './_adv.js';

// Armenian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HY_2 = advBlock('hy', 33, [
 {
  "level": "A1",
  "title": "Family and friends: Հայրս իրավաբան է",
  "goal": "Talk about your family and friends: who they are, what they do and how many you have.",
  "can": [
   "Name family members: հայրս, մայրս, քույր, եղբայր, ընկերս",
   "Say what someone does: Հայրս իրավաբան է",
   "Say how many brothers or sisters someone has with ունի"
  ],
  "words": [
   [
    "հայրս",
    "my father",
    "n",
    "hayrs"
   ],
   [
    "մայրս",
    "my mother",
    "n",
    "mayrs"
   ],
   [
    "ընկերս",
    "my friend",
    "n",
    "ynkers"
   ],
   [
    "ընտանիք",
    "family",
    "n",
    "əntanikʻ"
   ],
   [
    "իրավաբան",
    "lawyer",
    "n",
    "iravaban"
   ],
   [
    "ունի",
    "has",
    "v",
    "uni"
   ],
   [
    "ընթրիք",
    "dinner",
    "n",
    "əntʻrikʻ"
   ],
   [
    "պատրաստում",
    "preparing",
    "v",
    "patrastum"
   ],
   [
    "ապրում",
    "living",
    "v",
    "aprum"
   ],
   [
    "երեք",
    "three",
    "adj",
    "erekʻ"
   ],
   [
    "Մեքսիկայում",
    "in Mexico",
    "n",
    "Meksikayum"
   ]
  ],
  "grammar": {
   "title": "Talking about your family: ունի and the ending -ս",
   "summary": "Say who someone is and what they do: Հայրս իրավաբան է means My father is a lawyer.",
   "body": [
    "Family words often end in **-ս** when they mean my: **Հայրս իրավաբան է։** (My father is a lawyer.) and **Մայրս ընթրիք է պատրաստում։** (My mother is preparing supper.) The sentence is built with **է** after the person or the job.",
    "To say how many relatives someone has, use **ունի** (has) with a number: **Թոմը երեք քույր ունի։** (Tom has three sisters.) and **Նա ունի երեք եղբայր։** (She has three brothers.) The number comes before the noun, and the noun stays in the singular.",
    "Friends and the family as a whole: **Ընկերս ապրում է Մեքսիկայում։** (My friend lives in Mexico.) and **Մենք ընտանիք ենք։** (We are family.)"
   ],
   "ex": [
    [
     "Հայրս իրավաբան է։",
     "Hayrs iravaban e. — My father is a lawyer."
    ],
    [
     "Թոմը երեք քույր ունի։",
     "Tomy yerek kuyr uni. — Tom has three sisters."
    ],
    [
     "Նա ունի երեք եղբայր։",
     "Na uni yerek yeghbayr. — She has three brothers."
    ],
    [
     "Ընկերս ապրում է Մեքսիկայում։",
     "Ynkers aprum e Meksikayum. — My friend lives in Mexico."
    ],
    [
     "Մենք ընտանիք ենք։",
     "Menk yntanik enk. — We are family."
    ]
   ],
   "drills": [
    [
     "Say in Armenian: My father is a lawyer.",
     [
      "Հայրս իրավաբան է։"
     ]
    ],
    [
     "Say in Armenian: Tom has three sisters.",
     [
      "Թոմը երեք քույր ունի։"
     ]
    ],
    [
     "Say in Armenian: She has three brothers.",
     [
      "Նա ունի երեք եղբայր։"
     ]
    ],
    [
     "Say in Armenian: My friend lives in Mexico.",
     [
      "Ընկերս ապրում է Մեքսիկայում։"
     ]
    ],
    [
     "Say in Armenian: My mother is preparing supper.",
     [
      "Մայրս ընթրիք է պատրաստում։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking about family",
   "lines": [
    [
     "A",
     "Ընտանիք ունե՞ս։",
     "Yntanik unes? — Do you have family?"
    ],
    [
     "B",
     "Այո, ես երեք քույր ունեմ։",
     "Ayo, yes yerek kuyr unem. — Yes, I have three sisters."
    ],
    [
     "A",
     "Իսկ հայրդ ի՞նչ է անում։",
     "Isk hayrd inch e anum? — And what does your father do?"
    ],
    [
     "B",
     "Հայրս իրավաբան է։",
     "Hayrs iravaban e. — My father is a lawyer."
    ],
    [
     "A",
     "Իսկ մայրդ ի՞նչ է անում։",
     "Isk mayrd inch e anum? — And what does your mother do?"
    ],
    [
     "B",
     "Մայրս ընթրիք է պատրաստում։",
     "Mayrs yntrik e patrastum. — My mother is preparing supper."
    ]
   ],
   "qs": [
    {
     "q": "How many sisters does B have?",
     "a": [
      "Three",
      "three sisters"
     ]
    },
    {
     "q": "What is B's father?",
     "a": [
      "A lawyer",
      "lawyer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about your family or a friend: who they are, what they do and where they live.",
   "sub": "A good answer names the person with a family word, says what they do with է, and uses ունի or ապրում.",
   "use": [
    "հայրս",
    "ընտանիք"
   ],
   "model": [
    "Հայրս իրավաբան է։ Մայրս ընթրիք է պատրաստում։ Ընկերս ապրում է Մեքսիկայում։ Թոմը երեք քույր ունի։ Մենք ընտանիք ենք։",
    "The model names family members, says what they do and where they live, using only attested sentences."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Register: informal դու and polite դուք",
  "goal": "Choose between informal դու and polite դուք, with the matching verb and object forms.",
  "can": [
   "Say Դու շատ արագ ես to a friend and Դուք շատ արագ եք politely",
   "Ask Կարո՞ղ ես սպասել (informal) or Կարո՞ղ եք սպասել (polite)",
   "Use քեզ and քո informally, ձեզ and ձեր politely"
  ],
  "words": [
   [
    "դուք",
    "you (polite or plural)",
    "pron",
    "dukʻ"
   ],
   [
    "դու",
    "you (informal)",
    "pron",
    "du"
   ],
   [
    "քեզ",
    "you (object, informal)",
    "pron",
    "kez"
   ],
   [
    "ձեզ",
    "you (object, polite or plural)",
    "pron",
    "dzez"
   ],
   [
    "ձեր",
    "your (polite or plural)",
    "pron",
    "jer"
   ],
   [
    "քո",
    "your (informal)",
    "pron",
    "kʻo"
   ],
   [
    "արագ",
    "fast",
    "adj",
    "arag"
   ],
   [
    "սպասել",
    "to wait",
    "v",
    "spasel"
   ],
   [
    "գտնել",
    "to find",
    "v",
    "gtnel"
   ],
   [
    "հավատում",
    "believing",
    "v",
    "havatum"
   ],
   [
    "ծնողները",
    "the parents",
    "n",
    "tsnoghnery"
   ],
   [
    "տարօրինակ",
    "strange",
    "adj",
    "tarōrinak"
   ]
  ],
  "grammar": {
   "title": "Register: informal դու and polite դուք",
   "summary": "Armenian pairs դու with ես and դուք with եք: Դու շատ արագ ես versus Դուք շատ արագ եք.",
   "body": [
    "Armenian has two words for you. **դու** is informal and goes with **ես**: **Դու շատ արագ ես։** (You're very fast.) **դուք** is polite, and it is also the word for several people; it goes with **եք**: **Դուք շատ արագ եք։** The pronoun can be dropped, and the verb still shows the choice: **Կարո՞ղ ես սպասել։** (informal) and **Կարո՞ղ եք սպասել։** (polite) both mean Can you wait?",
    "The object and possessive forms follow the same split: **քեզ** and **քո** are informal, **ձեզ** and **ձեր** are polite. **Ես հավատում եմ քեզ։** and **Ես հավատում եմ ձեզ։** both mean I believe you; **Որտե՞ղ են հիմա քո ծնողները։** and **Որտե՞ղ են հիմա ձեր ծնողները։** both mean Where are your parents now?",
    "The polite form really addresses one person, not just a group: **Աննա, եղբայր ունե՞ք։** asks Ana, one person, with **ունե՞ք**, while **Լյուսիա, քույր ունե՞ս։** asks Lucia with the informal **ունե՞ս**. Likewise **Որտե՞ղ եք ապրում, Թոմ։** uses **եք** to Tom."
   ],
   "ex": [
    [
     "Դու շատ արագ ես։",
     "Du shat arag es. — You're very fast (informal)."
    ],
    [
     "Դուք շատ արագ եք։",
     "Duk shat arag ek. — You're very fast (polite or plural)."
    ],
    [
     "Դու կարո՞ղ ես գտնել Թոմին։",
     "Du karogh es gtnel Tomin? — Can you find Tom? (informal)"
    ],
    [
     "Դուք կարո՞ղ եք գտնել Թոմին։",
     "Duk karogh ek gtnel Tomin? — Can you find Tom? (polite)"
    ],
    [
     "Լյուսիա, քույր ունե՞ս։",
     "Lyusia, kuyr unes? — Do you have a sister, Lucia?"
    ],
    [
     "Աննա, եղբայր ունե՞ք։",
     "Anna, yeghbayr unek? — Do you have a brother, Ana?"
    ]
   ],
   "drills": [
    [
     "Say to a friend in Armenian: You're very fast.",
     [
      "Դու շատ արագ ես։"
     ]
    ],
    [
     "Say politely to one stranger in Armenian: You're very fast.",
     [
      "Դուք շատ արագ եք։"
     ]
    ],
    [
     "Ask a friend in Armenian: Can you find Tom?",
     [
      "Դու կարո՞ղ ես գտնել Թոմին։",
      "Կարո՞ղ ես գտնել Թոմին։"
     ]
    ],
    [
     "Ask a stranger politely in Armenian: Can you find Tom?",
     [
      "Դուք կարո՞ղ եք գտնել Թոմին։",
      "Կարո՞ղ եք գտնել Թոմին։"
     ]
    ],
    [
     "Tell a friend in Armenian: I believe you.",
     [
      "Ես հավատում եմ քեզ։"
     ]
    ],
    [
     "Tell an older stranger politely in Armenian: I believe you.",
     [
      "Ես հավատում եմ ձեզ։"
     ]
    ]
   ],
   "mistake": [
    "Դու շատ արագ եք։",
    "Դու շատ արագ ես։",
    "The informal դու takes ես, and the polite դուք takes եք; do not mix them."
   ]
  },
  "dialogue": {
   "title": "Talking to a stranger",
   "lines": [
    [
     "A",
     "Դուք կարո՞ղ եք սպասել։",
     "Duk karogh ek spasel? — Can you wait?"
    ],
    [
     "B",
     "Այո, ես կարող եմ սպասել։",
     "Ayo, yes karogh em spasel. — Yes, I can wait."
    ],
    [
     "A",
     "Ե՞րբ եք եկել։",
     "Yerb ek yekel? — When did you come?"
    ],
    [
     "B",
     "Երեկ եմ եկել։",
     "Yerek em yekel. — I came yesterday."
    ],
    [
     "A",
     "Որտե՞ղ եք ապրում։",
     "Vortegh ek aprum? — Where do you live?"
    ],
    [
     "B",
     "Ես ապրում եմ Մեքսիկայում։",
     "Yes aprum em Meksikayum. — I live in Mexico."
    ]
   ],
   "qs": [
    {
     "q": "Does A use դու or դուք?",
     "a": [
      "դուք",
      "duk, the polite form"
     ]
    },
    {
     "q": "Where does B live?",
     "a": [
      "Mexico",
      "in Mexico"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet a close friend at a bus stop and ask whether she can wait a moment. Ask her in the informal way.",
    "criteria": [
     "Uses the informal ես",
     "Does not use եք"
    ],
    "model": [
     "Կարո՞ղ ես սպասել։",
     "Karogh es spasel? — Can you wait?"
    ],
    "evidence": [
     "Դու կարո՞ղ ես սպասել։",
     "Du karogh es spasel? — Can you wait?"
    ]
   },
   {
    "prompt": "You are at a clinic and the receptionist is a stranger. Politely ask whether she can wait.",
    "criteria": [
     "Uses the polite եք",
     "Does not use ես"
    ],
    "model": [
     "Դուք կարո՞ղ եք սպասել։",
     "Duk karogh ek spasel? — Can you wait?"
    ],
    "evidence": [
     "Կարո՞ղ եք սպասել։",
     "Karogh ek spasel? — Can you wait?"
    ]
   },
   {
    "prompt": "You are speaking to your friend's mother, whom you have just met. Tell her politely that you believe her.",
    "criteria": [
     "Uses the polite object ձեզ",
     "Does not use քեզ"
    ],
    "model": [
     "Ես հավատում եմ ձեզ։",
     "Yes havatum em dzez. — I believe you."
    ],
    "evidence": [
     "Ես հավատում եմ ձեզ։",
     "Yes havatum em dzez. — I believe you."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: informal and polite requests",
  "goal": "Make requests and excuses in the informal or the polite register: Մնա տանը versus Մնացեք տանը.",
  "can": [
   "Use the informal imperative with a friend: Մնա տանը, Շարունակիր խաղալ",
   "Use the polite or plural imperative: Մնացեք տանը, Շարունակեք խաղալ",
   "Open a polite question with Կներեք"
  ],
  "words": [
   [
    "մնա",
    "stay (informal)",
    "v",
    "mna"
   ],
   [
    "մնացեք",
    "stay (polite or plural)",
    "v",
    "mnatsek"
   ],
   [
    "տուր",
    "give (informal)",
    "v",
    "tur"
   ],
   [
    "տվեք",
    "give (polite or plural)",
    "v",
    "tvek"
   ],
   [
    "շարունակիր",
    "continue (informal)",
    "v",
    "sharunakir"
   ],
   [
    "շարունակեք",
    "continue (polite or plural)",
    "v",
    "sharunakek"
   ],
   [
    "ասա",
    "tell (informal)",
    "v",
    "asa"
   ],
   [
    "ասեք",
    "tell (polite or plural)",
    "v",
    "asek"
   ],
   [
    "կներեք",
    "excuse me",
    "v",
    "knerekʻ"
   ],
   [
    "տանը",
    "at home",
    "adv",
    "tanə"
   ],
   [
    "հեռախոսը",
    "the phone",
    "n",
    "herakhosy"
   ],
   [
    "խնդրում",
    "asking, please",
    "v",
    "khndrum"
   ]
  ],
  "grammar": {
   "title": "Register in requests: informal and polite imperatives",
   "summary": "Choose the imperative by register: Մնա տանը to a friend, Մնացեք տանը politely.",
   "body": [
    "With a friend the imperative is short: **Մնա տանը։** (Stay at home.) **Ցույց տուր ինձ դա։** (Show me it.) **Շարունակիր խաղալ։** (Keep playing.) With a stranger, an elder or several people, it ends in **-եք**: **Մնացեք տանը։**, **Ցույց տվեք ինձ դա։**, **Շարունակեք խաղալ։**",
    "Possessives follow the same split inside a request: **Տուր ինձ քո հեռախոսը։** (informal) and **Տվեք ինձ ձեր հեռախոսը։** (polite) both mean Give me your phone.",
    "To get attention politely, start with **Կներեք**, which has the polite ending -եք: **Կներեք, դուք տեսե՞լ եք Թոմին։** (Excuse me, have you seen Tom?) To ask for something, add **Խնդրում եմ**: **Խնդրում եմ, մեզ ասեք։** (Please tell us.) The informal version of telling is **Մեզ ինչ-որ բան ասա։**"
   ],
   "ex": [
    [
     "Մնա տանը։",
     "Mna tany. — Stay at home."
    ],
    [
     "Մնացեք տանը։",
     "Mnatsek tany. — Stay at home (polite or plural)."
    ],
    [
     "Ցույց տուր ինձ դա։",
     "Tsuyts tur indz da. — Show me it."
    ],
    [
     "Ցույց տվեք ինձ դա։",
     "Tsuyts tvek indz da. — Show me it (polite or plural)."
    ],
    [
     "Կներեք, դուք տեսե՞լ եք Թոմին։",
     "Knerek, duk tesel ek Tomin? — Excuse me, have you seen Tom?"
    ],
    [
     "Խնդրում եմ, մեզ ասեք։",
     "Khndrum em, mez asek. — Please tell us."
    ]
   ],
   "drills": [
    [
     "Say to a friend in Armenian: Stay at home.",
     [
      "Մնա տանը։"
     ]
    ],
    [
     "Say politely or to several people in Armenian: Stay at home.",
     [
      "Մնացեք տանը։"
     ]
    ],
    [
     "Say to a friend in Armenian: Show me it.",
     [
      "Ցույց տուր ինձ դա։"
     ]
    ],
    [
     "Say politely in Armenian: Show me it.",
     [
      "Ցույց տվեք ինձ դա։"
     ]
    ],
    [
     "Say to a friend in Armenian: Keep playing.",
     [
      "Շարունակիր խաղալ։"
     ]
    ],
    [
     "Stop a stranger politely and ask: Excuse me, have you seen Tom?",
     [
      "Կներեք, դուք տեսե՞լ եք Թոմին։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking a stranger",
   "lines": [
    [
     "A",
     "Կներեք, դուք տեսե՞լ եք Թոմին։",
     "Knerek, duk tesel ek Tomin? — Excuse me, have you seen Tom?"
    ],
    [
     "B",
     "Ոչ, ես չեմ տեսել նրան։",
     "Voch, yes chem tesel nran. — No, I haven't seen him."
    ],
    [
     "A",
     "Խնդրում եմ, մեզ ասեք։",
     "Khndrum em, mez asek. — Please tell us."
    ],
    [
     "B",
     "Մնացեք տանը։",
     "Mnatsek tany. — Stay at home."
    ],
    [
     "A",
     "Շնորհակալություն։",
     "Shnorhakalutyun. — Thank you."
    ],
    [
     "B",
     "Խնդրեմ։",
     "Khndrem. — You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the stranger?",
     "a": [
      "Whether he has seen Tom",
      "if he saw Tom"
     ]
    },
    {
     "q": "Does A address the stranger with the polite form?",
     "a": [
      "Yes",
      "yes, with Կներեք and եք"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your younger brother is about to leave the flat, but you want him to stay. Tell him in the informal way to stay at home.",
    "criteria": [
     "Uses the informal imperative մնա",
     "Does not use the ending -եք"
    ],
    "model": [
     "Մնա տանը։",
     "Mna tany. — Stay at home."
    ],
    "evidence": [
     "Մնա տանը։",
     "Mna tany. — Stay at home."
    ]
   },
   {
    "prompt": "Your elderly neighbours are about to go out in a storm. Tell them politely to stay at home.",
    "criteria": [
     "Uses the polite imperative մնացեք",
     "Does not use the informal մնա"
    ],
    "model": [
     "Մնացեք տանը։",
     "Mnatsek tany. — Stay at home."
    ],
    "evidence": [
     "Մնացեք տանը։",
     "Mnatsek tany. — Stay at home."
    ]
   },
   {
    "prompt": "You stop a stranger on the street and want to know whether he has seen Tom. Open politely and ask.",
    "criteria": [
     "Opens with the polite Կներեք",
     "Uses the polite եք in the question"
    ],
    "model": [
     "Կներեք, դուք տեսե՞լ եք Թոմին։",
     "Knerek, duk tesel ek Tomin? — Excuse me, have you seen Tom?"
    ],
    "evidence": [
     "Կներեք, դուք տեսե՞լ եք Թոմին։",
     "Knerek, duk tesel ek Tomin? — Excuse me, have you seen Tom?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing a place: գտնվող, ապրում եմ",
  "goal": "Describe where a place is and what it is: Սերբիան Բալկանյան թերակղզում գտնվող երկիր է։",
  "can": [
   "Say where a country is with -ում and գտնվող",
   "Define a thing with է: Ֆիզիոլոգիան գիտություն է",
   "Say where you live and what we built"
  ],
  "words": [
   [
    "գտնվող",
    "located",
    "adj",
    "gtnvogh"
   ],
   [
    "երկիր",
    "country",
    "n",
    "erkir"
   ],
   [
    "թերակղզում",
    "on the peninsula",
    "n",
    "terakghzum"
   ],
   [
    "Բալկանյան",
    "Balkan",
    "adj",
    "Balkanyan"
   ],
   [
    "քաղաքը",
    "the city",
    "n",
    "kaghaky"
   ],
   [
    "կառուցեցինք",
    "we built",
    "v",
    "karutsetsink"
   ],
   [
    "գիտություն",
    "science",
    "n",
    "gitutʻyun"
   ],
   [
    "Կոլումբիայում",
    "in Colombia",
    "n",
    "Kolumbiayum"
   ],
   [
    "ֆիզիոլոգիան",
    "physiology",
    "n",
    "fiziologian"
   ],
   [
    "կղզին",
    "the island",
    "n",
    "kghzin"
   ],
   [
    "բնակեցված",
    "inhabited",
    "adj",
    "bnaketsvats"
   ],
   [
    "Սերբիան",
    "Serbia",
    "n",
    "Serbian"
   ]
  ],
  "grammar": {
   "title": "Describing a place and defining a thing",
   "summary": "Say where a country is with գտնվող: Սերբիան Բալկանյան թերակղզում գտնվող երկիր է։",
   "body": [
    "To say what a place is and where, put the location with **-ում** and **գտնվող** (located) before the noun: **Սերբիան Բալկանյան թերակղզում գտնվող երկիր է։** (Serbia is a country on the Balkan Peninsula.) The whole description stands before **երկիր** and the sentence closes with **է**.",
    "To say where you live, use **-ում** on the place: **Ես ապրում եմ Կոլումբիայում։** (I live in Colombia.) To say what a group did, use the past in **-եցինք**: **Մենք կառուցեցինք այս քաղաքը։** (We built this city.)",
    "To define a thing, say its name and then what it is with **է**: **Ֆիզիոլոգիան գիտություն է։** (Physiology is a science.)"
   ],
   "ex": [
    [
     "Սերբիան Բալկանյան թերակղզում գտնվող երկիր է։",
     "Serbian Balkanyan terakghzum gtnvogh yerkir e. — Serbia is a country on the Balkan Peninsula."
    ],
    [
     "Ես ապրում եմ Կոլումբիայում:",
     "Yes aprum em Kolumbiayum. — I live in Colombia."
    ],
    [
     "Մենք կառուցեցինք այս քաղաքը։",
     "Menk karutsetsink ays kaghaky. — We built this city."
    ],
    [
     "Ֆիզիոլոգիան գիտություն է։",
     "Fiziologian gitutyun e. — Physiology is a science."
    ]
   ],
   "drills": [
    [
     "Say in Armenian: Serbia is a country on the Balkan Peninsula.",
     [
      "Սերբիան Բալկանյան թերակղզում գտնվող երկիր է։"
     ]
    ],
    [
     "Say in Armenian: I live in Colombia.",
     [
      "Ես ապրում եմ Կոլումբիայում։"
     ]
    ],
    [
     "Say in Armenian: We built this city.",
     [
      "Մենք կառուցեցինք այս քաղաքը։"
     ]
    ],
    [
     "Say in Armenian: Physiology is a science.",
     [
      "Ֆիզիոլոգիան գիտություն է։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What and where",
   "lines": [
    [
     "A",
     "Որտե՞ղ ես ապրում։",
     "Vortegh es aprum? — Where do you live?"
    ],
    [
     "B",
     "Ես ապրում եմ Կոլումբիայում։",
     "Yes aprum em Kolumbiayum. — I live in Colombia."
    ],
    [
     "A",
     "Ի՞նչ է Սերբիան։",
     "Inch e Serbian? — What is Serbia?"
    ],
    [
     "B",
     "Սերբիան Բալկանյան թերակղզում գտնվող երկիր է։",
     "Serbian Balkanyan terakghzum gtnvogh yerkir e. — Serbia is a country on the Balkan Peninsula."
    ],
    [
     "A",
     "Իսկ ի՞նչ է ֆիզիոլոգիան։",
     "Isk inch e fiziologian? — And what is physiology?"
    ],
    [
     "B",
     "Ֆիզիոլոգիան գիտություն է։",
     "Fiziologian gitutyun e. — Physiology is a science."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live?",
     "a": [
      "Colombia",
      "in Colombia"
     ]
    },
    {
     "q": "What is Serbia?",
     "a": [
      "A country on the Balkan Peninsula",
      "a country"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words describing a country or a city: where you live, where the country is and what it is, with one definition using է.",
   "sub": "A good answer says where you live with -ում, describes a place with գտնվող and defines a thing with է.",
   "use": [
    "երկիր",
    "գիտություն"
   ],
   "model": [
    "Ես ապրում եմ Երևանում։ Երևանը Հայաստանի մայրաքաղաքն է։ Հայաստանը Հարավային Կովկասում գտնվող փոքր երկիր է։ Այն ծով չունի, բայց ունի բարձր լեռներ և մի մեծ լիճ՝ Սևանը։ Քաղաքի կենտրոնում գտնվող հրապարակում երեկոյան միշտ շատ մարդ կա։ Մեր տունը գտնվում է համալսարանի մոտ, և պարզ օրերին պատուհանից երևում է Արարատ լեռը։ Ես սովորում եմ երկրաբանություն։ Երկրաբանությունը գիտություն է, որն ուսումնասիրում է Երկիր մոլորակը, նրա լեռներն ու քարերը։ Այս գիտությունը մեզ համար շատ կարևոր է, որովհետև մեր երկրում երբեմն երկրաշարժեր են լինում։ Ամռանը քաղաքում շատ շոգ է, և մենք հաճախ գնում ենք Սևան։ Ձմռանը ցուրտ է, և երբեմն ձյուն է գալիս։ Իմ կարծիքով, Երևանը ամենից գեղեցիկ է աշնանը, երբ այգիների ծառերը դեղին են։ Եթե մի օր այստեղ գաք, ես սիրով ցույց կտամ ձեզ իմ սիրելի փողոցները։",
    "The model says where its writer lives with -ում, places a country and a square with գտնվող, and defines geology with գիտություն է, որն … . The writer is invented."
   ]
  }
 }
]);
