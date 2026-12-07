import { advBlock } from './_adv.js';

// Marathi B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MR_4 = advBlock('mr', 39, [
 {
  "level": "A1",
  "title": "माझं कुटुंब: family and whose relative",
  "goal": "Introduce your family and say whose relative someone is with -चा, -ची, -चे.",
  "can": [
   "Name family members: बाबा, आजी, आजोबा, दादा, ताई, मुलगा, मुलगी",
   "Say whose relative someone is: ही टॉमची बहीण, ते टॉमचे वडील आहेत",
   "Say you have a relative: माझी एक बहीण आहे"
  ],
  "words": [
   [
    "बाबा",
    "dad, father",
    "n",
    "bābā"
   ],
   [
    "आजी",
    "grandmother",
    "n",
    "ājī"
   ],
   [
    "आजोबा",
    "grandfather",
    "n",
    "ājobā"
   ],
   [
    "मुलगा",
    "son, boy",
    "n",
    "mulgā"
   ],
   [
    "मुलगी",
    "daughter, girl",
    "n",
    "mulgī"
   ],
   [
    "बायको",
    "wife",
    "n",
    "bāyko"
   ],
   [
    "पती",
    "husband",
    "n",
    "patī"
   ],
   [
    "कुटुंब",
    "family",
    "n",
    "kuṭumba"
   ],
   [
    "दादा",
    "older brother",
    "n",
    "dādā"
   ],
   [
    "ताई",
    "older sister",
    "n",
    "tāī"
   ],
   [
    "छोटी",
    "little, younger (feminine)",
    "adj",
    "choṭī"
   ],
   [
    "इंजिनियर",
    "engineer",
    "n",
    "iñjiniyar"
   ],
   [
    "आजारी",
    "ill, sick",
    "adj",
    "āj̈ārī"
   ]
  ],
  "grammar": {
   "title": "Whose relative? -चा, -ची, -चे after a name",
   "summary": "Add -ची, -चा or -चे to the owner to say whose relative someone is: ही टॉमची बहीण. (This is Tom's sister.)",
   "body": [
    "Marathi puts the owner first and the relative second (genitive before noun), and joins a possessive ending to the owner: **ही टॉमची बहीण.** (This is Tom's sister.). The same works with any name: **बाया ही मेन्नादची आई आहे.** (Baya is Mennad's mother.)",
    "The ending matches the relative, not the owner, just like **माझा / माझी / माझे**: **-ची** before a feminine word such as बहीण or आई, **-चा** before a masculine word (**हा माझ्या आईचा संगणक आहे.** This is my mother's computer.), **-चे** before a plural. A father is spoken of with plural, respectful agreement: **ते टॉमचे वडील आहेत.** (That's Tom's father.) and **माझे वडील उंच आहेत.** (My father is tall.)",
    "When the owner is a phrase with माझ्या, the owner word changes its shape before the ending: आई becomes **आईचा**, वडील becomes **वडिलांचं**: **हे घर माझ्या वडिलांचं आहे.** (This house belongs to my father.)",
    "To say you have a relative, use **एक** with the possessive and **आहे**: **माझी एक बहीण आहे.** (I have a sister.). To show the whole family: **हे माझं कुटुंब आहे.** (This is my family.)"
   ],
   "ex": [
    [
     "ही टॉमची बहीण.",
     "hī ṭŏmchī bahīṇ. — This is Tom's sister."
    ],
    [
     "ते टॉमचे वडील आहेत.",
     "te ṭŏmche vaḍīl āhet. — That's Tom's father."
    ],
    [
     "हा माझ्या आईचा संगणक आहे.",
     "hā mājhyā āīchā saṅgaṇak āhe. — This is my mother's computer."
    ],
    [
     "हे घर माझ्या वडिलांचं आहे.",
     "he ghar mājhyā vaḍilānchaṃ āhe. — This house belongs to my father."
    ],
    [
     "माझी एक बहीण आहे.",
     "mājhī ek bahīṇ āhe. — I have a sister."
    ],
    [
     "बाया ही मेन्नादची आई आहे.",
     "bāyā hī mennādchī āī āhe. — Baya is Mennad's mother."
    ]
   ],
   "drills": [
    [
     "Say in Marathi: This is Tom's sister.",
     [
      "ही टॉमची बहीण.",
      "ही टॉमची बहीण आहे."
     ]
    ],
    [
     "Say in Marathi: That's Tom's father.",
     [
      "ते टॉमचे वडील आहेत."
     ]
    ],
    [
     "Say in Marathi: I have a sister.",
     [
      "माझी एक बहीण आहे."
     ]
    ],
    [
     "Say in Marathi: This is my mother's computer.",
     [
      "हा माझ्या आईचा संगणक आहे."
     ]
    ],
    [
     "Say in Marathi: This is my family.",
     [
      "हे माझं कुटुंब आहे."
     ]
    ],
    [
     "Ask a friend in Marathi: Where does your grandmother live?",
     [
      "तुझी आजी कुठे राहते?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "फोटो: हे माझं कुटुंब",
   "lines": [
    [
     "A",
     "हे माझं कुटुंब आहे.",
     "he mājhaṃ kuṭumb āhe. — This is my family."
    ],
    [
     "B",
     "ती तुझी बहीण आहे का?",
     "tī tujhī bahīṇ āhe kā? — Is she your sister?"
    ],
    [
     "A",
     "हो, ही माझी छोटी बहीण आहे.",
     "ho, hī mājhī chhoṭī bahīṇ āhe. — Yes, this is my younger sister."
    ],
    [
     "B",
     "आणि तो कोण आहे?",
     "āṇi to koṇ āhe? — And who is he?"
    ],
    [
     "A",
     "तो माझा दादा आहे.",
     "to mājhā dādā āhe. — He's my older brother."
    ],
    [
     "A",
     "माझा दादा इंजिनियर आहे.",
     "mājhā dādā injiniyar āhe. — My brother is an engineer."
    ],
    [
     "B",
     "तुझी आजी कुठे राहते?",
     "tujhī ājī kuṭhe rāhte? — Where does your grandmother live?"
    ]
   ],
   "qs": [
    {
     "q": "Who is the girl in the photo?",
     "a": [
      "His younger sister",
      "The younger sister",
      "A's younger sister"
     ]
    },
    {
     "q": "What is the older brother's job?",
     "a": [
      "Engineer",
      "He is an engineer"
     ]
    }
   ]
  },
  "text": {
   "title": "माझं कुटुंब",
   "kind": "Story",
   "paras": [
    [
     "हे माझं कुटुंब आहे. माझे वडील उंच आहेत. माझ्या वडिलांकडे गाडी आहे.",
     "he mājhaṃ kuṭumb āhe. mājhe vaḍīl unch āhet. mājhyā vaḍilāṅkaḍe gāḍī āhe. — This is my family. My father is tall. My father has a car."
    ],
    [
     "माझा दादा इंजिनियर आहे. दादाला संगीत आवडतं. माझा भाऊ गिटार वाजवतो.",
     "mājhā dādā injiniyar āhe. dādālā saṅgīt āvaḍtaṃ. mājhā bhāū giṭār vājavto. — My brother is an engineer. My brother likes music. My brother plays guitar."
    ],
    [
     "माझी एक बहीण आहे. माझ्या बहीणीकडे नोकरी आहे. आमचे आजोबा आजारी आहेत.",
     "mājhī ek bahīṇ āhe. mājhyā bahīṇīkḍe nokrī āhe. āmche ājobā ājārī āhet. — I have a sister. My sister has a job. Our grandfather is ill."
    ]
   ],
   "qs": [
    {
     "q": "What does the father have?",
     "a": [
      "A car",
      "car"
     ]
    },
    {
     "q": "What instrument does the brother play?",
     "a": [
      "Guitar",
      "The guitar"
     ]
    },
    {
     "q": "Who is ill?",
     "a": [
      "The grandfather",
      "Our grandfather",
      "Grandfather"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of your family (5–6 sentences): who is in it and one thing about each person.",
   "sub": "Opens with हे माझं कुटुंब आहे, uses माझी एक … आहे or माझा … आहे, and names at least three relatives with a fact about each.",
   "use": [
    "कुटुंब",
    "दादा",
    "आजोबा"
   ],
   "model": [
    "हे माझं कुटुंब आहे. माझे वडील उंच आहेत. माझा दादा इंजिनियर आहे. दादाला संगीत आवडतं. माझी एक बहीण आहे. आमचे आजोबा आजारी आहेत.",
    "The model introduces the family, then gives one attested fact about each relative with the right possessive (माझे वडील, माझा दादा, माझी बहीण)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "उद्या तू मोकळा आहेस का? Invitations and arrangements",
  "goal": "Invite someone, ask if they are free, decline politely and agree where to meet.",
  "can": [
   "Ask if someone is free: उद्या तू मोकळा आहेस का?, तुम्ही उद्या मोकळे आहात का?",
   "Invite with … आवडेल का? and suggest a time with उद्या चालेल का?",
   "Decline with मला उद्या यायला जमणार नाही and fix a place with आपण कुठे भेटू?"
  ],
  "words": [
   [
    "मोकळा",
    "free, not busy (masculine)",
    "adj",
    "mokḷā"
   ],
   [
    "मोकळी",
    "free, not busy (feminine)",
    "adj",
    "mokḷī"
   ],
   [
    "वेळ",
    "time",
    "n",
    "veḷ"
   ],
   [
    "वाढदिवस",
    "birthday",
    "n",
    "vāḍhdivas"
   ],
   [
    "पार्टी",
    "party",
    "n",
    "pārṭī"
   ],
   [
    "आवडेल",
    "would like",
    "v",
    "āvḍel"
   ],
   [
    "जमणार",
    "will manage (जमणार नाही: won't be able to)",
    "v",
    "jamṇār"
   ],
   [
    "परवा",
    "the day after tomorrow",
    "adv",
    "parvā"
   ],
   [
    "चालेल",
    "will do, is fine",
    "v",
    "chālel"
   ],
   [
    "चौकात",
    "in the square",
    "n",
    "chaukāt"
   ],
   [
    "भेटू",
    "(we) will meet",
    "v",
    "bheṭū"
   ],
   [
    "संध्याकाळी",
    "in the evening",
    "adv",
    "sandhyākāḷī"
   ],
   [
    "जेव",
    "eat, have a meal (command to a friend)",
    "v",
    "jev"
   ]
  ],
  "grammar": {
   "title": "Inviting: मोकळा आहेस का?, … आवडेल का?, जमणार नाही",
   "summary": "Ask if someone is free with मोकळा + आहे-form + का: उद्या तू मोकळा आहेस का? (Are you free tomorrow night?)",
   "body": [
    "To ask whether someone is free, use **मोकळा** (free) with the right form of आहे and the question particle **का** at the end: **उद्या तू मोकळा आहेस का?** to a friend, and **तुम्ही उद्या मोकळे आहात का?** to someone you address politely. **मोकळा** agrees like other describing words: a woman says **आज मी दुपारभर मोकळी आहे.** (I'm free all afternoon today.)",
    "Another way to ask is about time: **… कडे वेळ आहे का?** — **परवा तुझ्याकडे वेळ आहे का?** (Do you have time the day after tomorrow?). To say when you are free: **आज संध्याकाळी मी मोकळा आहे.** (I am free this evening.)",
    "Invite with the verb in -ायला and **आवडेल का?** (would you like): **तुला जपानला जायला आवडेल का?** (Would you like to go to Japan?). For food and drink the future with का is enough: **चहा घेशील का?** (Would you like tea?). Propose another time with **चालेल का?**: **उद्या चालेल का?** (How about tomorrow?)",
    "Decline with **जमणार नाही** (won't manage): **मला उद्या यायला जमणार नाही.** (I shall not be able to come tomorrow.). Then fix the place: **आपण कुठे भेटू?** (Where will we meet?) — **आपण चौकात भेटू शकतो.** (We can meet in the square.)"
   ],
   "ex": [
    [
     "उद्या तू मोकळा आहेस का?",
     "udyā tū mokḷā āhes kā? — Are you free tomorrow night?"
    ],
    [
     "तुम्ही उद्या मोकळे आहात का?",
     "tumhī udyā mokḷe āhāt kā? — Are you free tomorrow?"
    ],
    [
     "परवा तुझ्याकडे वेळ आहे का?",
     "parvā tujhyākḍe veḷ āhe kā? — Do you have time the day after tomorrow?"
    ],
    [
     "तुला जपानला जायला आवडेल का?",
     "tulā japānlā jāylā āvḍel kā? — Would you like to go to Japan?"
    ],
    [
     "मला उद्या यायला जमणार नाही.",
     "malā udyā yāylā jamṇār nāhī. — I shall not be able to come tomorrow."
    ],
    [
     "आज संध्याकाळी मी मोकळा आहे.",
     "āj sandhyākāḷī mī mokḷā āhe. — I am free this evening."
    ]
   ],
   "drills": [
    [
     "Ask a male friend in Marathi whether he is free tomorrow.",
     [
      "उद्या तू मोकळा आहेस का?",
      "तू उद्या मोकळा आहेस का?"
     ]
    ],
    [
     "Ask someone you address politely: Are you free tomorrow?",
     [
      "तुम्ही उद्या मोकळे आहात का?"
     ]
    ],
    [
     "Say in Marathi: I shall not be able to come tomorrow.",
     [
      "मला उद्या यायला जमणार नाही."
     ]
    ],
    [
     "Ask a friend in Marathi: Would you like tea?",
     [
      "चहा घेशील का?"
     ]
    ],
    [
     "Suggest another day in Marathi: How about tomorrow?",
     [
      "उद्या चालेल का?"
     ]
    ],
    [
     "Ask in Marathi: Where will we meet?",
     [
      "आपण कुठे भेटू?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "वाढदिवस",
   "lines": [
    [
     "A",
     "उद्या तू मोकळा आहेस का?",
     "udyā tū mokḷā āhes kā? — Are you free tomorrow night?"
    ],
    [
     "B",
     "का?",
     "kā? — Why?"
    ],
    [
     "A",
     "उद्या माझा वाढदिवस आहे.",
     "udyā mājhā vāḍhdivas āhe. — Tomorrow is my birthday."
    ],
    [
     "B",
     "मला उद्या यायला जमणार नाही.",
     "malā udyā yāylā jamṇār nāhī. — I shall not be able to come tomorrow."
    ],
    [
     "A",
     "परवा तुझ्याकडे वेळ आहे का?",
     "parvā tujhyākḍe veḷ āhe kā? — Do you have time the day after tomorrow?"
    ],
    [
     "B",
     "हो. आपण कुठे भेटू?",
     "ho. āpaṇ kuṭhe bheṭū? — Yes. Where will we meet?"
    ],
    [
     "A",
     "आपण चौकात भेटू शकतो.",
     "āpaṇ chaukāt bheṭū shakto. — We can meet in the square."
    ],
    [
     "B",
     "ठीक आहे.",
     "ṭhīk āhe. — OK."
    ]
   ],
   "qs": [
    {
     "q": "What is happening tomorrow?",
     "a": [
      "It is A's birthday",
      "A's birthday",
      "A birthday"
     ]
    },
    {
     "q": "When will they meet?",
     "a": [
      "The day after tomorrow",
      "Day after tomorrow"
     ]
    },
    {
     "q": "Where will they meet?",
     "a": [
      "In the square",
      "The square"
     ]
    }
   ]
  },
  "text": {
   "title": "एक निमंत्रण",
   "kind": "Letter",
   "paras": [
    [
     "उद्या माझा वाढदिवस आहे. तू उद्या मोकळा आहेस का? येऊन माझ्यासोबत जेव.",
     "udyā mājhā vāḍhdivas āhe. tū udyā mokḷā āhes kā? yeūn mājhyāsobat jev. — Tomorrow is my birthday. Are you free tomorrow? Come have dinner with me."
    ],
    [
     "आपण चौकात भेटू शकतो. तू आमच्याबरोबर येऊ शकतोस.",
     "āpaṇ chaukāt bheṭū shakto. tū āmchyābrobar yeū shaktos. — We can meet in the square. You can come with us."
    ],
    [
     "परवा तुझ्याकडे वेळ आहे का? तू उद्या फोन करशील का?",
     "parvā tujhyākḍe veḷ āhe kā? tū udyā phon karshīl kā? — Do you have time the day after tomorrow? Will you call tomorrow?"
    ]
   ],
   "qs": [
    {
     "q": "What is the occasion?",
     "a": [
      "A birthday",
      "The writer's birthday",
      "Birthday"
     ]
    },
    {
     "q": "Where can they meet?",
     "a": [
      "In the square",
      "The square"
     ]
    },
    {
     "q": "What does the writer ask the friend to do tomorrow?",
     "a": [
      "Call",
      "Phone",
      "To call"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (4–5 sentences) inviting a friend to your birthday: say what the occasion is, ask if they are free, invite them and suggest where to meet.",
   "sub": "Names the occasion, asks with मोकळा आहेस का?, invites with a tū command or … आवडेल का?, and proposes a meeting place with भेटू शकतो.",
   "use": [
    "मोकळा",
    "वाढदिवस",
    "जेव"
   ],
   "model": [
    "उद्या माझा वाढदिवस आहे. उद्या तू मोकळा आहेस का? येऊन माझ्यासोबत जेव. आपण चौकात भेटू शकतो. तू उद्या फोन करशील का?",
    "The model keeps the friendly tū register throughout (मोकळा आहेस, जेव, करशील) and covers occasion, availability, invitation and place."
   ]
  }
 },
 {
  "level": "B1",
  "title": "काय करणार आहेस? Plans, intentions and decisions",
  "goal": "Talk about plans with -णार आहे, decisions with -ायचं ठरवलं and intentions with -ायचा विचार आहे.",
  "can": [
   "Say what you are going to do: मी नवीन गाडी विकत घेणार आहे",
   "Report a decision: मी एक नवीन छत्री घ्यायचं ठरवलं",
   "Ask about intentions: तुमचा काय करायचा विचार आहे?"
  ],
  "words": [
   [
    "करणार",
    "going to do, will do",
    "v",
    "karṇār"
   ],
   [
    "जाणार",
    "going to go",
    "v",
    "jāṇār"
   ],
   [
    "असणार",
    "going to be",
    "v",
    "asṇār"
   ],
   [
    "ठरवलं",
    "decided",
    "v",
    "ṭharavlaṃ"
   ],
   [
    "ठरवलंय",
    "have decided",
    "v",
    "ṭharavlany"
   ],
   [
    "विचार",
    "thought, intention",
    "n",
    "vicār"
   ],
   [
    "रात्रभर",
    "all night",
    "adv",
    "rātrbhar"
   ],
   [
    "शुक्रवारी",
    "on Friday",
    "adv",
    "śukravārī"
   ],
   [
    "छत्री",
    "umbrella",
    "n",
    "chatrī"
   ],
   [
    "गणिताची",
    "maths (of mathematics)",
    "adj",
    "gaṇitāchī"
   ],
   [
    "थांबायचं",
    "to stay, to wait",
    "v",
    "thāmbāychaṃ"
   ],
   [
    "चर्चला",
    "to church",
    "n",
    "charchlā"
   ],
   [
    "नवीन",
    "new",
    "adj",
    "navīn"
   ]
  ],
  "grammar": {
   "title": "Plans and decisions: -णार आहे, -ायचं ठरवलं, -ायचा विचार आहे",
   "summary": "Verb + -णार with आहे says what you are going to do: मी नवीन गाडी विकत घेणार आहे. (I am going to buy a new car.)",
   "body": [
    "For a plan, add **-णार** to the verb stem and follow it with the right form of आहे: **मी नवीन गाडी विकत घेणार आहे.** The आहे-form changes with the subject — **आहात** with तुम्ही (**तुम्ही शुक्रवारी काय करणार आहात?** What will you do on Friday?) and **आहोत** with आम्ही (**आम्ही आज रात्री कुठे जाणार आहोत?** Where are we going tonight?).",
    "The -णार form itself stays the same for men and women: **मेरी उद्या आपली मदत करणार आहे.** and **टॉम आमची मदत करणार आहे.** both use करणार. For a plan you will not carry out, replace आहे with **नाहीये** or **नाही**: **मी तिला सांगणार नाहीये.** (I'm not going to tell her.)",
    "A decision already taken uses the verb in **-ायचं** + **ठरवलं** (decided): **मी एक नवीन छत्री घ्यायचं ठरवलं.** (I decided to buy a new umbrella.). With a named person you see the -ने ending on the decider: **टॉमने काही दिवस थांबायचं ठरवलं आहे.** (Tom has decided to stay a few days.). A short answer: **मी आधीच ठरवलंय.** (I've already decided.)",
    "To ask about intentions, Marathi says \"what is your thought of doing\": **तुझा काय करायचा विचार आहे?** to a friend and **तुमचा काय करायचा विचार आहे?** politely (What do you intend to do?)."
   ],
   "ex": [
    [
     "मी नवीन गाडी विकत घेणार आहे.",
     "mī navīn gāḍī vikat gheṇār āhe. — I am going to buy a new car."
    ],
    [
     "तुम्ही शुक्रवारी काय करणार आहात?",
     "tumhī shukrvārī kāy karṇār āhāt? — What will you do on Friday?"
    ],
    [
     "आम्ही आज रात्री कुठे जाणार आहोत?",
     "āmhī āj rātrī kuṭhe jāṇār āhot? — Where are we going tonight?"
    ],
    [
     "मी तिला सांगणार नाहीये.",
     "mī tilā sāṅgaṇār nāhīye. — I'm not going to tell her."
    ],
    [
     "मी एक नवीन छत्री घ्यायचं ठरवलं.",
     "mī ek navīn chhatrī ghyāychaṃ ṭharavlaṃ. — I decided to buy a new umbrella."
    ],
    [
     "तुमचा काय करायचा विचार आहे?",
     "tumchā kāy karāychā vichār āhe? — What do you intend to do?"
    ]
   ],
   "drills": [
    [
     "Say in Marathi: I am going to buy a new car.",
     [
      "मी नवीन गाडी विकत घेणार आहे."
     ]
    ],
    [
     "Ask politely in Marathi: What will you do on Friday?",
     [
      "तुम्ही शुक्रवारी काय करणार आहात?"
     ]
    ],
    [
     "Say in Marathi: I'm not going to tell her.",
     [
      "मी तिला सांगणार नाहीये.",
      "मी तिला सांगणार नाही."
     ]
    ],
    [
     "Say in Marathi: I decided to buy a new umbrella.",
     [
      "मी एक नवीन छत्री घ्यायचं ठरवलं."
     ]
    ],
    [
     "Ask a friend in Marathi: What do you intend to do?",
     [
      "तुझा काय करायचा विचार आहे?"
     ]
    ],
    [
     "Say in Marathi: Tom has decided to stay a few days.",
     [
      "टॉमने काही दिवस थांबायचं ठरवलं आहे."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "शुक्रवारचे बेत",
   "lines": [
    [
     "A",
     "तुम्ही शुक्रवारी काय करणार आहात?",
     "tumhī shukrvārī kāy karṇār āhāt? — What will you do on Friday?"
    ],
    [
     "B",
     "मी रात्रभर अभ्यास करणार आहे.",
     "mī rātrbhar abhyās karṇār āhe. — I'm going to study all night."
    ],
    [
     "A",
     "का?",
     "kā? — Why?"
    ],
    [
     "B",
     "उद्या गणिताची परीक्षा असणार आहे.",
     "udyā gaṇitāchī parīkṣā asṇār āhe. — There will be a math test tomorrow."
    ],
    [
     "B",
     "तुमचा काय करायचा विचार आहे?",
     "tumchā kāy karāychā vichār āhe? — What do you intend to do?"
    ],
    [
     "A",
     "मी नवीन गाडी विकत घेणार आहे.",
     "mī navīn gāḍī vikat gheṇār āhe. — I am going to buy a new car."
    ],
    [
     "A",
     "मी आधीच ठरवलंय.",
     "mī ādhīch ṭharavlany. — I've already decided."
    ]
   ],
   "qs": [
    {
     "q": "Why is B going to study all night?",
     "a": [
      "There is a maths test tomorrow",
      "There will be a math test tomorrow",
      "A math test"
     ]
    },
    {
     "q": "What is A going to buy?",
     "a": [
      "A new car",
      "A car"
     ]
    }
   ]
  },
  "text": {
   "title": "या आठवड्याचे बेत",
   "kind": "Story",
   "paras": [
    [
     "टॉमने काही दिवस थांबायचं ठरवलं आहे. मेरी उद्या आपली मदत करणार आहे.",
     "ṭŏmne kāhī divas thāmbāychaṃ ṭharavlaṃ āhe. merī udyā āplī madat karṇār āhe. — Tom has decided to stay a few days. Mary is going to help us tomorrow."
    ],
    [
     "आज रात्री आपण चर्चला जाणार आहोत. उद्या गणिताची परीक्षा असणार आहे. मी रात्रभर अभ्यास करणार आहे.",
     "āj rātrī āpaṇ charchlā jāṇār āhot. udyā gaṇitāchī parīkṣā asṇār āhe. mī rātrbhar abhyās karṇār āhe. — Tonight we're going to church. There will be a math test tomorrow. I'm going to study all night."
    ],
    [
     "मी एक नवीन छत्री घ्यायचं ठरवलं. मी नवीन गाडी विकत घेणार नाही.",
     "mī ek navīn chhatrī ghyāychaṃ ṭharavlaṃ. mī navīn gāḍī vikat gheṇār nāhī. — I decided to buy a new umbrella. I will not buy a new car."
    ]
   ],
   "qs": [
    {
     "q": "How long has Tom decided to stay?",
     "a": [
      "A few days",
      "Some days"
     ]
    },
    {
     "q": "Who is going to help tomorrow?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "What has the writer decided to buy?",
     "a": [
      "A new umbrella",
      "An umbrella"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about your plans for the coming days: what you are going to do, one thing you are not going to do, and a decision you have taken.",
   "sub": "Uses -णार आहे with the right आहे-form, one negative -णार नाही(ये), and one -ायचं ठरवलं.",
   "use": [
    "रात्रभर",
    "ठरवलं",
    "शुक्रवारी"
   ],
   "model": [
    "या आठवड्यात मला खूप काम आहे. शनिवारी गणिताची परीक्षा असणार आहे, म्हणून मी शुक्रवारी रात्रभर अभ्यास करणार आहे. माझा मित्र टॉमही माझ्यासोबत अभ्यास करणार आहे. परीक्षेनंतर आम्ही दोघं बाहेर जेवायला जाणार आहोत. रविवारी सकाळी मी उशिरापर्यंत झोपणार आहे, आणि संध्याकाळी आजीला भेटायला जाणार आहे. मी यावर्षी नवीन गाडी विकत घेणार नाही, कारण माझ्याकडे तेवढे पैसे नाहीत. पण मी एक नवीन छत्री घ्यायचं ठरवलं आहे, कारण पावसाळा लवकरच सुरू होणार आहे. मी रोज सकाळी लवकर उठायचंही ठरवलं आहे. बघूया, किती दिवस जमतं!",
    "The model mixes plans (-णार आहे / आहोत), a negative plan (-णार नाही) and decisions (-ायचं ठरवलं आहे), and gives a reason for each with म्हणून or कारण."
   ]
  }
 },
 {
  "level": "B2",
  "title": "मला जाऊ दे: letting and making someone do something",
  "goal": "Ask for and give permission with -ऊ दे / द्या and -ायला दे, and say who made whom do something with -ायला लावणे.",
  "can": [
   "Ask to be allowed: मला जाऊ दे!, मला थोड्या वेळ विचार करू द्या",
   "Allow or forbid: मी तिला माझी गाडी चालवायला देतो, त्याला पळून जायला देऊ नकोस",
   "Say who made whom act: मेरीने मला तिची खोली साफ करायला लावली, त्याने मला रडवलं"
  ],
  "words": [
   [
    "दे",
    "let, give (to a friend)",
    "v",
    "de"
   ],
   [
    "द्या",
    "let, give (polite)",
    "v",
    "dyā"
   ],
   [
    "देणार",
    "will let, will give",
    "v",
    "deṇār"
   ],
   [
    "लावलं",
    "made (someone do)",
    "v",
    "lāvlaṃ"
   ],
   [
    "लावली",
    "made (someone do), with a feminine object",
    "v",
    "lāvlī"
   ],
   [
    "रडवलं",
    "made (someone) cry",
    "v",
    "raḍavlaṃ"
   ],
   [
    "हसवलंस",
    "you made (someone) laugh",
    "v",
    "hasavlans"
   ],
   [
    "वापरू",
    "use (with दे / द्या)",
    "v",
    "vāprū"
   ],
   [
    "चालवायला",
    "to drive",
    "v",
    "chālvāylā"
   ],
   [
    "पळून",
    "running away",
    "adv",
    "paḷūn"
   ],
   [
    "सुटू",
    "escape (with दे / देणार)",
    "v",
    "suṭū"
   ],
   [
    "वाक्य",
    "sentence",
    "n",
    "vākya"
   ],
   [
    "पूर्ण",
    "complete, finished",
    "adj",
    "pūrṇa"
   ],
   [
    "कम्प्यूटर",
    "computer",
    "n",
    "kampyūṭar"
   ]
  ],
  "grammar": {
   "title": "Letting and making: -ऊ दे, -ायला दे, -ायला लावणे",
   "summary": "Verb in -ऊ + दे asks to be allowed: मला जाऊ दे! (Let me go!)",
   "body": [
    "To ask for permission, the person allowed takes **-ला** and the verb takes the **-ऊ** form followed by **दे** (to a friend) or **द्या** (polite): **मला जाऊ दे!** (Let me go!), **मला थोड्या वेळ विचार करू द्या.** (Let me think for a while.)",
    "The same idea can use the verb in **-ायला** with a form of देणे: **मी तिला माझी गाडी चालवायला देतो.** (I let her drive my car.). Negative commands use **देऊ नकोस / देऊ नका**: **त्याला पळून जायला देऊ नकोस.** (Don't let him run away.); a refusal uses **देणार नाही**: **आम्ही त्यांना सुटू देणार नाही.** (We won't let them escape.)",
    "To make someone do something, use the verb in **-ायला** + **लावणे**. The causer takes **-ने**, the person made to act takes **-ला**, and लावणे agrees with the thing done: **मेरीने मला तिची खोली साफ करायला लावली.** (खोली is feminine, so लावली), but **मार्टिनोने रिमाला मास्क लावायला लावला.** (मास्क, so लावला) and **टॉमने आम्हाला निघायला लावलं.** (Tom made us leave.)",
    "Some verbs have their own causative form with **-व-**: रडणे (cry) gives **त्याने मला रडवलं.** (He made me cry.), हसणे (laugh) gives **तू मला हसवलंस.** (You made me laugh.)"
   ],
   "ex": [
    [
     "मला जाऊ दे!",
     "malā jāū de! — Let me go!"
    ],
    [
     "मला थोड्या वेळ विचार करू द्या.",
     "malā thoḍyā veḷ vichār karū dyā. — Let me think for a while."
    ],
    [
     "मी तिला माझी गाडी चालवायला देतो.",
     "mī tilā mājhī gāḍī chālvāylā deto. — I let her drive my car."
    ],
    [
     "त्याला पळून जायला देऊ नकोस.",
     "tyālā paḷūn jāylā deū nakos. — Don't let him run away."
    ],
    [
     "मेरीने मला तिची खोली साफ करायला लावली.",
     "merīne malā tichī kholī sāph karāylā lāvlī. — Mary made me clean her room."
    ],
    [
     "त्याने मला रडवलं.",
     "tyāne malā raḍavlaṃ. — He made me cry."
    ]
   ],
   "drills": [
    [
     "Say to a friend in Marathi: Let me go!",
     [
      "मला जाऊ दे!"
     ]
    ],
    [
     "Say politely in Marathi: Let me think for a while.",
     [
      "मला थोड्या वेळ विचार करू द्या."
     ]
    ],
    [
     "Say in Marathi: I let her drive my car.",
     [
      "मी तिला माझी गाडी चालवायला देतो."
     ]
    ],
    [
     "Tell a friend in Marathi: Don't let him run away.",
     [
      "त्याला पळून जायला देऊ नकोस."
     ]
    ],
    [
     "Say in Marathi: Tom made us leave.",
     [
      "टॉमने आम्हाला निघायला लावलं."
     ]
    ],
    [
     "Say in Marathi: You made me laugh. (to a friend)",
     [
      "तू मला हसवलंस."
     ]
    ]
   ],
   "mistake": [
    "मला जा दे!",
    "मला जाऊ दे!",
    "Before दे / द्या the verb takes its -ऊ form (जाऊ, करू, बघू), not the bare command जा."
   ]
  },
  "dialogue": {
   "title": "मला तुमचा कम्प्यूटर वापरू द्या",
   "lines": [
    [
     "A",
     "मला तुमचा कम्प्यूटर वापरू द्या.",
     "malā tumchā kampyūṭar vāprū dyā. — Let me use your computer."
    ],
    [
     "B",
     "मला थोड्या वेळ विचार करू द्या.",
     "malā thoḍyā veḷ vichār karū dyā. — Let me think for a while."
    ],
    [
     "A",
     "मी तुम्हाला एक सोपा प्रश्न विचारतो.",
     "mī tumhālā ek sopā prashna vichārto. — Let me ask you a simple question."
    ],
    [
     "B",
     "मला माझं वाक्य पूर्ण करू द्या.",
     "malā mājhaṃ vākya pūrṇa karū dyā. — Let me finish my sentence."
    ],
    [
     "B",
     "मी तुम्हाला कधीच तसं करायला देणार नाही.",
     "mī tumhālā kadhīch tasaṃ karāylā deṇār nāhī. — I'll never allow you to do that."
    ],
    [
     "A",
     "मला वाट बघायला लावू नका.",
     "malā vāṭ baghāylā lāvū nakā. — Don't make me wait!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want to use?",
     "a": [
      "B's computer",
      "The computer",
      "A computer"
     ]
    },
    {
     "q": "Does B allow it?",
     "a": [
      "No",
      "No, never"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "शिकणं सोपं नसतं: verbs as nouns",
  "goal": "Use a verb as a noun (-णं / -णे) as subject or object, and build purpose and decision phrases with -ण्यासाठी and -ण्याचा निर्णय.",
  "can": [
   "Make an action the subject: या तलावात पोहणं धोकादायक आहे",
   "Say in order to / for with -ण्यासाठी: फ्रेंच शिकण्यासाठी ही एक उत्तम साईट आहे",
   "Report a formal decision with -ण्याचा निर्णय घेतला"
  ],
  "words": [
   [
    "पोहणं",
    "swimming, to swim",
    "n",
    "pohṇaṃ"
   ],
   [
    "शिकणं",
    "learning, to learn",
    "n",
    "shikṇaṃ"
   ],
   [
    "शिकणे",
    "learning, to learn (written form)",
    "n",
    "śikṇe"
   ],
   [
    "करणं",
    "doing, to do",
    "n",
    "karṇaṃ"
   ],
   [
    "धोकादायक",
    "dangerous",
    "adj",
    "dhokādāyak"
   ],
   [
    "अशक्य",
    "impossible",
    "adj",
    "aśakya"
   ],
   [
    "निर्णय",
    "decision",
    "n",
    "nirṇay"
   ],
   [
    "शिकण्यासाठी",
    "in order to learn, for learning",
    "v",
    "shikṇyāsāṭhī"
   ],
   [
    "अनुवाद",
    "translation",
    "n",
    "anuvād"
   ],
   [
    "भाषांतर",
    "translation",
    "n",
    "bhāṣāntar"
   ],
   [
    "संदर्भ",
    "context",
    "n",
    "sandarbha"
   ],
   [
    "उत्तम",
    "excellent",
    "adj",
    "uttam"
   ],
   [
    "संकेतस्थळं",
    "websites",
    "n",
    "saṅketasthḷaṃ"
   ]
  ],
  "grammar": {
   "title": "Verbs as nouns: -णं / -णे, -ण्यासाठी, -ण्याचा निर्णय",
   "summary": "Verb + -णं names the action and can be a subject: या तलावात पोहणं धोकादायक आहे. (It's dangerous to swim in this lake.)",
   "body": [
    "Add **-णं** (or the written spelling **-णे**) to a verb stem and you have a noun for the action, which can be the subject of आहे: **या तलावात पोहणं धोकादायक आहे.** and **आइसलँडिक शिकणे हे माझं एक स्वप्न आहे.** (One of my dreams is to learn Icelandic.). Where English says \"It is … to …\", Marathi simply puts the action first.",
    "The action keeps its own object and place words in front of it: **तुझ्यावर विश्वास ठेवणं कठीण आहे.** (It's hard to believe you.), **एवढ्या आवाजात अभ्यास करणं अशक्य आहे.** (It's impossible to study in such noise.). It can also be an object: **त्याने इंग्रजी शिकणं सुरू केलं.** (He began to learn English.)",
    "Before a postposition the verbal noun changes to **-ण्या-**: **-ण्यासाठी** means \"in order to\" or \"for\": **तो ओपेराचा अभ्यास करण्यासाठी युरोपमध्ये राहिला.** (He stayed in Europe to study opera.), **माझ्या वाक्यांचं भाषांतर करण्यासाठी धन्यवाद.** (Thanks for translating my sentences.)",
    "With **-ण्याचा निर्णय घेतला** you report a decision in a more formal style than -ायचं ठरवलं: **तिने बेल्जियमला जाण्याचा निर्णय घेतला.** (She decided to move to Belgium.). A negative decision puts **न** before the verbal noun: **आपण तसं पुन्हा न करण्याचा निर्णय घेतला आहे.** (We've decided not to do that again.)"
   ],
   "ex": [
    [
     "या तलावात पोहणं धोकादायक आहे.",
     "yā talāvāt pohṇaṃ dhokādāyak āhe. — It's dangerous to swim in this lake."
    ],
    [
     "तुझ्यावर विश्वास ठेवणं कठीण आहे.",
     "tujhyāvar vishvās ṭhevṇaṃ kaṭhīṇ āhe. — It's hard to believe you."
    ],
    [
     "आइसलँडिक शिकणे हे माझं एक स्वप्न आहे.",
     "āislaṇḍik shikṇe he mājhaṃ ek svapna āhe. — One of my dreams is to learn Icelandic."
    ],
    [
     "तो ओपेराचा अभ्यास करण्यासाठी युरोपमध्ये राहिला.",
     "to operāchā abhyās karṇyāsāṭhī yuropamdhye rāhilā. — He stayed in Europe to study opera."
    ],
    [
     "तिने बेल्जियमला जाण्याचा निर्णय घेतला.",
     "tine beljiyamlā jāṇyāchā nirṇay ghetlā. — She decided to move to Belgium."
    ],
    [
     "आपण तसं पुन्हा न करण्याचा निर्णय घेतला आहे.",
     "āpaṇ tasaṃ punhā na karṇyāchā nirṇay ghetlā āhe. — We've decided not to do that again."
    ]
   ],
   "drills": [
    [
     "Say in Marathi: It's dangerous to swim in this lake.",
     [
      "या तलावात पोहणं धोकादायक आहे."
     ]
    ],
    [
     "Say in Marathi: It's impossible to study in such noise.",
     [
      "एवढ्या आवाजात अभ्यास करणं अशक्य आहे."
     ]
    ],
    [
     "Say in Marathi: He began to learn English.",
     [
      "त्याने इंग्रजी शिकणं सुरू केलं."
     ]
    ],
    [
     "Say in Marathi: Thanks for translating my sentences.",
     [
      "माझ्या वाक्यांचं भाषांतर करण्यासाठी धन्यवाद."
     ]
    ],
    [
     "Say in Marathi: She decided to move to Belgium.",
     [
      "तिने बेल्जियमला जाण्याचा निर्णय घेतला."
     ]
    ],
    [
     "Say in Marathi: This is an excellent site for learning French.",
     [
      "फ्रेंच शिकण्यासाठी ही एक उत्तम साईट आहे."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "नवीन भाषा",
   "lines": [
    [
     "A",
     "तुम्ही एस्पेरांतो शिकणं सुरू केलं आहे.",
     "tumhī esperānto shikṇaṃ surū kelaṃ āhe. — You've started learning Esperanto."
    ],
    [
     "B",
     "हो. आइसलँडिक शिकणे हे माझं एक स्वप्न आहे.",
     "ho. āislaṇḍik shikṇe he mājhaṃ ek svapna āhe. — Yes. One of my dreams is to learn Icelandic."
    ],
    [
     "A",
     "माझ्या मते इंडोनेशियनचा अभ्यास करणं सोपं असतं.",
     "mājhyā mate iṇḍoneshiyanchā abhyās karṇaṃ sopaṃ astaṃ. — In my opinion, studying Indonesian is easy."
    ],
    [
     "B",
     "एखाद्या कवितेचा विदेशी भाषेत अनुवाद करणं सोपं नसतं.",
     "ekhādyā kavitechā videshī bhāṣet anuvād karṇaṃ sopaṃ nastaṃ. — It's not easy to translate a poem in a foreign language."
    ],
    [
     "A",
     "फ्रेंच शिकण्यासाठी ही एक उत्तम साईट आहे.",
     "phrench shikṇyāsāṭhī hī ek uttam sāīṭ āhe. — This is an excellent site for learning French."
    ],
    [
     "B",
     "चिनी शिकण्यासाठी पुष्कळ संकेतस्थळं आहेत.",
     "chinī shikṇyāsāṭhī puṣkaḷ saṅketasthḷaṃ āhet. — There are many websites to learn Chinese."
    ]
   ],
   "qs": [
    {
     "q": "What is one of B's dreams?",
     "a": [
      "To learn Icelandic",
      "Learning Icelandic"
     ]
    },
    {
     "q": "What does B say is not easy?",
     "a": [
      "Translating a poem into a foreign language",
      "To translate a poem",
      "Translating poetry"
     ]
    }
   ]
  },
  "text": {
   "title": "भाषा शिकणं",
   "kind": "Opinion",
   "paras": [
    [
     "इंग्रजीचा अभ्यास करणं आजच्या तरुणांसाठी महत्त्वाचं आहे. मी तेरा वर्षांचा असताना फ्रेंच शिकणं सुरू केलं.",
     "iṅgrajīchā abhyās karṇaṃ ājchyā taruṇānsāṭhī mahttvāchaṃ āhe. mī terā varṣānchā astānā phrench shikṇaṃ surū kelaṃ. — To study English is important for today's young people. I started studying French when I was thirteen."
    ],
    [
     "एखाद्या कवितेचा विदेशी भाषेत अनुवाद करणं सोपं नसतं. योग्य भाषांतर करण्यासाठी संदर्भ महत्त्वाचा असतो.",
     "ekhādyā kavitechā videshī bhāṣet anuvād karṇaṃ sopaṃ nastaṃ. yogya bhāṣāntar karṇyāsāṭhī sandarbha mahttvāchā asto. — It's not easy to translate a poem in a foreign language. Context is important for the right translation."
    ],
    [
     "मी इंग्रजीत लिहणं बंद करण्याचा निर्णय घेतला आहे. आइसलँडिक शिकणे हे माझं एक स्वप्न आहे.",
     "mī iṅgrajīt lihṇaṃ band karṇyāchā nirṇay ghetlā āhe. āislaṇḍik shikṇe he mājhaṃ ek svapna āhe. — I have decided to stop writing in English. One of my dreams is to learn Icelandic."
    ]
   ],
   "qs": [
    {
     "q": "At what age did the writer start French?",
     "a": [
      "Thirteen",
      "At thirteen",
      "13"
     ]
    },
    {
     "q": "What is important for the right translation?",
     "a": [
      "Context",
      "The context"
     ]
    },
    {
     "q": "What has the writer decided to stop?",
     "a": [
      "Writing in English",
      "To stop writing in English"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ायला सांगितलं: reporting requests and advice",
  "goal": "Report what someone told or asked another person to do, and what advice they gave.",
  "can": [
   "Report a request or order: मी त्याला घरी जायला सांगितलं",
   "Report advice: तिने त्याला धुम्रपान सोडून द्यायचा सल्ला दिला",
   "Ask who gave an instruction: तिला तसं करायला कोणी सांगितलं?"
  ],
  "words": [
   [
    "सांगितलं",
    "told, asked (to do)",
    "v",
    "sāṅgitlaṃ"
   ],
   [
    "सल्ला",
    "advice",
    "n",
    "sallā"
   ],
   [
    "धुम्रपान",
    "smoking",
    "n",
    "dhumrpān"
   ],
   [
    "सोडून",
    "giving up, leaving",
    "v",
    "soḍūn"
   ],
   [
    "दुरुस्त",
    "repaired (दुरुस्त करणे: to fix)",
    "adj",
    "durusta"
   ],
   [
    "दार",
    "door",
    "n",
    "dār"
   ],
   [
    "भरवायला",
    "to feed",
    "v",
    "bharvāylā"
   ],
   [
    "ऑफिसला",
    "to the office",
    "n",
    "ŏphislā"
   ],
   [
    "भेटायला",
    "to meet",
    "v",
    "bheṭāylā"
   ],
   [
    "दूर",
    "far, away",
    "adv",
    "dūr"
   ],
   [
    "राहायला",
    "to stay, to live",
    "v",
    "rāhāylā"
   ],
   [
    "उत्तरं",
    "answers",
    "n",
    "uttraṃ"
   ],
   [
    "निघायला",
    "to leave",
    "v",
    "nighāylā"
   ]
  ],
  "grammar": {
   "title": "Reported requests and advice: -ायला सांगितलं, -ायचा सल्ला दिला",
   "summary": "The verb in -ायला + सांगितलं reports an instruction: मी त्याला घरी जायला सांगितलं. (I told him to go home.)",
   "body": [
    "To report an order or request, the person told takes **-ला**, the action takes the **-ायला** form, and the reporting verb is **सांगितलं**: **मी त्याला घरी जायला सांगितलं.** (I told him to go home.). The direct command would have been just \"घरी जा\".",
    "A named or third-person teller takes **-ने** in the past: **टॉमच्या आईने त्याला कुत्र्याला भरवायला सांगितलं.** (Tom's mother told him to feed the dog.). The same pattern covers a polite request, which English renders with \"asked\": **टॉमने मेरीला त्याच्या ऑफिसला यायला सांगितलं.** (Tom asked Mary to come to his office.)",
    "Advice uses **-ायचा सल्ला दिला** (gave the advice to …): **तिने त्याला धुम्रपान सोडून द्यायचा सल्ला दिला.** (She advised him to give up smoking.). To say advice is pointless: **त्याला सल्ला देण्यात काही अर्थ नाही.** (There is no point in giving him advice.)",
    "Combine the pattern with जे … ते to talk about the task itself: **मी त्याला जे करायला सांगितलं ते त्याने केलं.** (He did what I asked him to do.). Ask who gave the instruction with **कोणी**: **तिला तसं करायला कोणी सांगितलं?** (Who told her to do that?)"
   ],
   "ex": [
    [
     "मी त्याला घरी जायला सांगितलं.",
     "mī tyālā gharī jāylā sāṅgitlaṃ. — I told him to go home."
    ],
    [
     "टॉमच्या आईने त्याला कुत्र्याला भरवायला सांगितलं.",
     "ṭŏmchyā āīne tyālā kutryālā bharvāylā sāṅgitlaṃ. — Tom's mother told him to feed the dog."
    ],
    [
     "टॉमने मेरीला त्याच्या ऑफिसला यायला सांगितलं.",
     "ṭŏmne merīlā tyāchyā ŏphislā yāylā sāṅgitlaṃ. — Tom asked Mary to come to his office."
    ],
    [
     "तिने त्याला धुम्रपान सोडून द्यायचा सल्ला दिला.",
     "tine tyālā dhumrpān soḍūn dyāychā sallā dilā. — She advised him to give up smoking."
    ],
    [
     "मी त्याला जे करायला सांगितलं ते त्याने केलं.",
     "mī tyālā je karāylā sāṅgitlaṃ te tyāne kelaṃ. — He did what I asked him to do."
    ],
    [
     "तिला तसं करायला कोणी सांगितलं?",
     "tilā tasaṃ karāylā koṇī sāṅgitlaṃ? — Who told her to do that?"
    ]
   ],
   "drills": [
    [
     "Say in Marathi: I told him to go home.",
     [
      "मी त्याला घरी जायला सांगितलं."
     ]
    ],
    [
     "Say in Marathi: Tom told Mary to leave.",
     [
      "टॉमने मेरीला निघायला सांगितलं."
     ]
    ],
    [
     "Say in Marathi: I told my son to fix the door.",
     [
      "मी माझ्या मुलाला दार दुरुस्त करायला सांगितलं."
     ]
    ],
    [
     "Say in Marathi: She advised him to give up smoking.",
     [
      "तिने त्याला धुम्रपान सोडून द्यायचा सल्ला दिला."
     ]
    ],
    [
     "Ask in Marathi: Who told her to do that?",
     [
      "तिला तसं करायला कोणी सांगितलं?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "टॉमने काय सांगितलं?",
   "lines": [
    [
     "A",
     "तिला तसं करायला कोणी सांगितलं?",
     "tilā tasaṃ karāylā koṇī sāṅgitlaṃ? — Who told her to do that?"
    ],
    [
     "B",
     "टॉमने मेरीला त्याच्या ऑफिसला यायला सांगितलं.",
     "ṭŏmne merīlā tyāchyā ŏphislā yāylā sāṅgitlaṃ. — Tom asked Mary to come to his office."
    ],
    [
     "A",
     "आणि तू?",
     "āṇi tū? — And you?"
    ],
    [
     "B",
     "टॉमने मला सांगितलं तुमच्या प्रश्नांची उत्तरं द्यायला.",
     "ṭŏmne malā sāṅgitlaṃ tumchyā prashnānchī uttraṃ dyāylā. — Tom told me to answer your questions."
    ],
    [
     "A",
     "टॉमने मला त्याच्या घरी भेटायला सांगितलं.",
     "ṭŏmne malā tyāchyā gharī bheṭāylā sāṅgitlaṃ. — Tom told me to meet him at his house."
    ],
    [
     "B",
     "मी टॉमला मेरीपासून दूर राहायला सांगितलं.",
     "mī ṭŏmlā merīpāsūn dūr rāhāylā sāṅgitlaṃ. — I told Tom to stay away from Mary."
    ],
    [
     "A",
     "त्याला सल्ला देण्यात काही अर्थ नाही.",
     "tyālā sallā deṇyāt kāhī artha nāhī. — There is no point in giving him advice."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom ask Mary to do?",
     "a": [
      "To come to his office",
      "Come to his office"
     ]
    },
    {
     "q": "What did B tell Tom?",
     "a": [
      "To stay away from Mary",
      "Stay away from Mary"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words reporting instructions and advice people gave recently: who told whom to do what, and one piece of advice.",
   "sub": "Uses -ला for the person told, the -ायला form with सांगितलं at least twice, -ने on a past teller, and one -ायचा सल्ला दिला.",
   "use": [
    "सांगितलं",
    "सल्ला",
    "दार"
   ],
   "model": [
    "गेल्या आठवड्यात सगळेच एकमेकांना काहीतरी सांगत होते. सोमवारी टॉमच्या आईने त्याला कुत्र्याला भरवायला सांगितलं, पण तो विसरला. मंगळवारी मी माझ्या मुलाला दार दुरुस्त करायला सांगितलं. मी त्याला जे करायला सांगितलं ते त्याने केलं, आणि आता दार नीट बंद होतं. बुधवारी माझ्या बॉसने मला एक अहवाल पुन्हा लिहायला सांगितलं, कारण त्यात काही चुका होत्या. मी माझ्या मैत्रिणीला मदत करायला सांगितलं, आणि आम्ही ते काम संध्याकाळपर्यंत पूर्ण केलं. गुरुवारी डॉक्टरांनी माझ्या भावाला रोज अर्धा तास चालायला सांगितलं. त्यांनी त्याला धूम्रपान सोडून द्यायचा सल्लाही दिला. पहिल्या दिवशी तो चालायला गेला, पण दुसऱ्या दिवशी पाऊस पडत होता. मी त्याला छत्री घेऊन जायला सांगितलं, तेव्हा तो फक्त हसला. कधीकधी मला वाटतं, त्याला सल्ला देण्यात काही अर्थ नाही. तरीही मी त्याला रोज आठवण करून देणार आहे.",
    "The model reports several instructions with -ायला सांगितलं, links one to its result with जे … ते, reports advice with -ायचा सल्ला दिला and tells what happened afterwards."
   ]
  }
 },
 {
  "level": "C1",
  "title": "म्हणजे, याचा अर्थ, अर्थात: defining and paraphrasing",
  "goal": "Define terms, explain what a word means, restate an idea and give examples in formal Marathi.",
  "can": [
   "Define with X म्हणजे Y: माझी भाची म्हणजे माझ्या बहिणीची मुलगी",
   "Explain a word with … चा अर्थ … असा आहे / पडतो",
   "Restate and illustrate with म्हणजेच, अर्थात and उदाहरणार्थ"
  ],
  "words": [
   [
    "म्हणजे",
    "that is, means",
    "conj",
    "mhaṇje"
   ],
   [
    "म्हणजेच",
    "that is to say, in other words",
    "conj",
    "mhaṇjech"
   ],
   [
    "अर्थ",
    "meaning",
    "n",
    "artha"
   ],
   [
    "अर्थात",
    "that is; therefore",
    "conj",
    "arthāt"
   ],
   [
    "उदाहरणार्थ",
    "for example",
    "adv",
    "udāharṇārtha"
   ],
   [
    "शब्द",
    "word",
    "n",
    "śabda"
   ],
   [
    "भाची",
    "niece",
    "n",
    "bhāchī"
   ],
   [
    "लिपी",
    "script, writing system",
    "n",
    "lipī"
   ],
   [
    "शब्दसंग्रह",
    "vocabulary",
    "n",
    "śabdasaṅgrah"
   ],
   [
    "जन्य",
    "daughter (language), derived",
    "adj",
    "janya"
   ],
   [
    "वंशज",
    "descendant",
    "n",
    "vanshaj"
   ],
   [
    "स्पेलिंग",
    "spelling",
    "n",
    "speliṅg"
   ],
   [
    "द्वीप",
    "island",
    "n",
    "dvīp"
   ],
   [
    "ग्रीक",
    "Greek",
    "adj",
    "grīk"
   ]
  ],
  "grammar": {
   "title": "Defining and paraphrasing: म्हणजे(च), … चा अर्थ … असा, अर्थात, उदाहरणार्थ",
   "summary": "X म्हणजे Y defines a term: माझी भाची म्हणजे माझ्या बहिणीची मुलगी. (My niece is my sister's daughter.)",
   "body": [
    "The simplest definition puts **म्हणजे** between the term and its explanation, with no verb at all: **माझी भाची म्हणजे माझ्या बहिणीची मुलगी.** (My niece is my sister's daughter.). The explanation can grow into a relative clause: **चतुष्पाद म्हणजे असे प्राणी ज्यांना चार पाय असतात.** (Quadrupeds are animals that have four feet.)",
    "To give a word's meaning, put **या** before the quoted word and use **-चा अर्थ … आहे**: **\"soleil\" या फ्रेंच शब्दाचा अर्थ \"सूर्य\" आहे.** In longer formal sentences the meaning is framed with **असा** and **आहे** or **पडतो**: **\"पॉलिनेशिया\" हा एक ग्रीक शब्द आहे ज्याचा अर्थ \"अनेक द्वीप\" असा पडतो.**",
    "To restate something in the middle of a sentence, use **म्हणजेच** or **अर्थात** (\"that is\"): **मी ते काम आठवड्याभरात संपवेन, म्हणजेच, मे पाचपर्यंत.** and **मला आमच्या कंपनीचं संकेतस्थळ स्थानिक भाषेत, अर्थात इंग्रजीत अनुवाद करायचा आहे.** In an argument **अर्थात** draws the conclusion (\"therefore\"): **सर्व माणसं मर्त्य असतात, सर्व ग्रीक लोकं ही माणसं आहेत, अर्थात सर्व ग्रीक लोकं मर्त्य आहेत.**",
    "Illustrate with **उदाहरणार्थ** after a dash or comma: **काही इंग्रजी शब्दांचे दोन स्पेलिंग असतात - उदाहरणार्थ \"gray\" व \"grey\".** To rule out a reading, negate the frame with **असा नव्हे**: **याचा अर्थ फक्त भाषा, इतिहास वा भूगोलाचा अभ्यास करणे असा नव्हे.** (This does not mean only the study of language, history or geography.)"
   ],
   "ex": [
    [
     "माझी भाची म्हणजे माझ्या बहिणीची मुलगी.",
     "mājhī bhāchī mhaṇje mājhyā bahiṇīchī mulgī. — My niece is my sister's daughter."
    ],
    [
     "\"soleil\" या फ्रेंच शब्दाचा अर्थ \"सूर्य\" आहे.",
     "\"soleil\" yā phrench shabdāchā artha \"sūrya\" āhe. — The French word \"soleil\" means \"sun\"."
    ],
    [
     "\"पॉलिनेशिया\" हा एक ग्रीक शब्द आहे ज्याचा अर्थ \"अनेक द्वीप\" असा पडतो.",
     "\"pŏlineshiyā\" hā ek grīk shabda āhe jyāchā artha \"anek dvīp\" asā paḍto. — 'Polynesia' is a Greek word that means 'many islands'."
    ],
    [
     "मी ते काम आठवड्याभरात संपवेन, म्हणजेच, मे पाचपर्यंत.",
     "mī te kām āṭhavḍyābhrāt sampaven, mhaṇjech, me pāchapryant. — I'll finish the work in a week, that is, on May fifth."
    ],
    [
     "सर्व माणसं मर्त्य असतात, सर्व ग्रीक लोकं ही माणसं आहेत, अर्थात सर्व ग्रीक लोकं मर्त्य आहेत.",
     "sarva māṇsaṃ martya astāt, sarva grīk lokaṃ hī māṇsaṃ āhet, arthāt sarva grīk lokaṃ martya āhet. — All men are mortal, all Greeks are men, therefore all Greeks are mortal."
    ],
    [
     "याचा अर्थ फक्त भाषा, इतिहास वा भूगोलाचा अभ्यास करणे असा नव्हे.",
     "yāchā artha phakta bhāṣā, itihās vā bhūgolāchā abhyās karṇe asā navhe. — This does not mean only the study of language, history or geography."
    ]
   ],
   "drills": [
    [
     "Say in Marathi: My niece is my sister's daughter.",
     [
      "माझी भाची म्हणजे माझ्या बहिणीची मुलगी."
     ]
    ],
    [
     "Say in Marathi: The French word \"soleil\" means \"sun\".",
     [
      "\"soleil\" या फ्रेंच शब्दाचा अर्थ \"सूर्य\" आहे.",
      "\"सोलेय\" या फ्रेंच शब्दाचा अर्थ \"सूर्य\" आहे."
     ]
    ],
    [
     "Say in Marathi: I'll finish the work in a week, that is, on May fifth.",
     [
      "मी ते काम आठवड्याभरात संपवेन, म्हणजेच, मे पाचपर्यंत."
     ]
    ],
    [
     "Say in Marathi: Yes, both words have the same meaning.",
     [
      "होय, दोन्ही शब्दांचा एकच अर्थ आहे."
     ]
    ],
    [
     "Ask in Marathi: What does the word \"Tatoeba\" mean?",
     [
      "\"तातोएबा\" या शब्दाचा अर्थ काय आहे?"
     ]
    ],
    [
     "Say in Marathi: This does not mean only the study of language, history or geography.",
     [
      "याचा अर्थ फक्त भाषा, इतिहास वा भूगोलाचा अभ्यास करणे असा नव्हे."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "या शब्दाचा अर्थ काय?",
   "lines": [
    [
     "A",
     "\"तातोएबा\" या शब्दाचा अर्थ काय आहे?",
     "\"tātoebā\" yā shabdāchā artha kāy āhe? — What does the word \"Tatoeba\" mean?"
    ],
    [
     "B",
     "\"तातोएबा\"चा अर्थ जपानीमध्ये \"उदाहरणार्थ\" आहे.",
     "\"tātoebā\"chā artha japānīmdhye \"udāharṇārtha\" āhe. — \"Tatoeba\" means \"for example\" in Japanese."
    ],
    [
     "A",
     "\"पॉलिनेशिया\" हा एक ग्रीक शब्द आहे ज्याचा अर्थ \"अनेक द्वीप\" असा पडतो.",
     "\"pŏlineshiyā\" hā ek grīk shabda āhe jyāchā artha \"anek dvīp\" asā paḍto. — 'Polynesia' is a Greek word that means 'many islands'."
    ],
    [
     "B",
     "\"रूक\" हा शब्द संस्कृतपासून येतो, व त्याचा अर्थ \"रथ\" असा आहे.",
     "\"rūk\" hā shabda sanskṛtpāsūn yeto, va tyāchā artha \"rath\" asā āhe. — The word \"rook\" comes from Sanskrit and means \"chariot\"."
    ],
    [
     "A",
     "\"अशक्य\" ह्या शब्दाचा अर्थ मला माहीत नाहीये.",
     "\"ashkya\" hyā shabdāchā artha malā māhīt nāhīye. — I don't know what the word 'impossible' means."
    ],
    [
     "B",
     "मला त्याचा अर्थ माहीत आहे.",
     "malā tyāchā artha māhīt āhe. — I know what that means."
    ]
   ],
   "qs": [
    {
     "q": "What does \"Tatoeba\" mean in Japanese?",
     "a": [
      "For example"
     ]
    },
    {
     "q": "Which language does the word \"rook\" come from?",
     "a": [
      "Sanskrit"
     ]
    }
   ]
  },
  "text": {
   "title": "शब्द आणि त्यांचे अर्थ",
   "kind": "Article",
   "paras": [
    [
     "संसार हा एक संस्कृत शब्द आहे ज्याचा अर्थ \"सतत फिरणारं आयुष्याचं चक्र\" असा आहे. \"रूक\" हा शब्द संस्कृतपासून येतो, व त्याचा अर्थ \"रथ\" असा आहे.",
     "sansār hā ek sanskṛt shabda āhe jyāchā artha \"satat phirṇāraṃ āyuṣyāchaṃ chakra\" asā āhe. \"rūk\" hā shabda sanskṛtpāsūn yeto, va tyāchā artha \"rath\" asā āhe. — Samsara is a Sanskrit word that means “the ever turning wheel of life”. The word \"rook\" comes from Sanskrit and means \"chariot\"."
    ],
    [
     "जन्य भाषा एका दुसर्‍या भाषेची वंशज असते - उदाहरणार्थ, हिंदी ही संस्कृतची एक जन्य भाषा आहे. हिंदी आणि उर्दू यांचा शब्दसंग्रह सारखा आहे पण लिपी वेगळी आहे; दैनंदिन जीवनातील संभाषणांमध्ये, या दोन भाषा बोलणारे लोक एकमेकांचे बोलणे समजू शकतात.",
     "janya bhāṣā ekā dusryā bhāṣechī vanshaj aste - udāharṇārtha, hindī hī sanskṛtchī ek janya bhāṣā āhe. hindī āṇi urdū yānchā shabdsaṅgrah sārkhā āhe paṇ lipī vegḷī āhe; dainandin jīvnātīl sambhāṣṇāmmadhye, yā don bhāṣā bolṇāre lok ekmekānche bolṇe samjū shaktāt. — A daughter language descends from another language - for example, Hindi is a daughter language of Sanskrit. Hindi and Urdu are similar in vocabulary but different in script; in everyday conversations, speakers of both languages can usually understand each other."
    ],
    [
     "काही इंग्रजी शब्दांचे दोन स्पेलिंग असतात - उदाहरणार्थ \"gray\" व \"grey\". इंग्रजी बोलणार्‍या व्यक्तीसाठी काही जर्मन शब्द उच्चारायला अतिशय कठीण पडू शकतात, उदाहरणार्थ \"Streichholzschächtelchen\".",
     "kāhī iṅgrajī shabdānche don speliṅg astāt - udāharṇārtha \"gray\" va \"grey\". iṅgrajī bolṇāryā vyaktīsāṭhī kāhī jarman shabda uchchārāylā atishay kaṭhīṇ paḍū shaktāt, udāharṇārtha \"Streichholzschächtelchen\". — Some English words have two spellings - \"gray\" and \"grey\", for example. Some German words are extremely difficult for an English speaker to pronounce, for example \"Streichholzschächtelchen\"."
    ]
   ],
   "qs": [
    {
     "q": "What does \"samsara\" mean?",
     "a": [
      "The ever turning wheel of life",
      "The ever-turning wheel of life"
     ]
    },
    {
     "q": "Hindi is a daughter language of which language?",
     "a": [
      "Sanskrit"
     ]
    },
    {
     "q": "How do Hindi and Urdu differ?",
     "a": [
      "In script",
      "Their script is different",
      "The script"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "परतताना, जुळवून घेतलेले: building long sentences",
  "goal": "Read and build long formal sentences with participles (-णारा, -लेला), -ताना (while) and -ल्याने (because of).",
  "can": [
   "Describe a noun with a participle in front: गिटार वाजवणारा मुलगा, गावाजवळ भेटलेल्या पहिल्या व्यक्तीला",
   "Set a time frame with -ताना: वादळ चालू असताना, घरी परतताना",
   "Give a cause with -ल्याने / नसल्याने: योगासन केल्याने शरीर लवचिक व सुधृढ बनते"
  ],
  "words": [
   [
    "वाजवणारा",
    "who plays, playing (an instrument)",
    "adj",
    "vājavṇārā"
   ],
   [
    "पोहणारा",
    "who swims, swimming",
    "adj",
    "pohṇārā"
   ],
   [
    "राहणारा",
    "who lives, living",
    "adj",
    "rāhṇārā"
   ],
   [
    "भेटलेल्या",
    "met (whom one met)",
    "adj",
    "bheṭlelyā"
   ],
   [
    "परतताना",
    "while returning",
    "adv",
    "parattānā"
   ],
   [
    "केल्याने",
    "by doing, because of doing",
    "adv",
    "kelyāne"
   ],
   [
    "नसल्याने",
    "since … not, for lack of",
    "adv",
    "naslyāne"
   ],
   [
    "परदेशात",
    "abroad",
    "adv",
    "pardeshāt"
   ],
   [
    "संस्कृती",
    "culture",
    "n",
    "sauskrutī"
   ],
   [
    "प्रवासी",
    "traveller",
    "n",
    "pravāsī"
   ],
   [
    "सवयी",
    "habits",
    "n",
    "savyī"
   ],
   [
    "जुळवून",
    "adjusting (जुळवून घेणे: to adapt)",
    "v",
    "juḷvūn"
   ],
   [
    "समजूतदार",
    "understanding",
    "adj",
    "samjūtdār"
   ],
   [
    "संयम",
    "patience",
    "n",
    "saiyam"
   ],
   [
    "धक्का",
    "shock",
    "n",
    "dhakkā"
   ],
   [
    "गंभीर",
    "serious, severe",
    "adj",
    "gambhīr"
   ]
  ],
  "grammar": {
   "title": "Long sentences: -णारा and -लेला participles, -ताना, -ल्याने",
   "summary": "A participle in -णारा before a noun describes it: गिटार वाजवणारा मुलगा केन आहे. (The boy playing the guitar is Ken.)",
   "body": [
    "Marathi places a relative clause before its noun (Relative clause–Noun order). The commonest way is a participle in **-णारा / -णारी / -णारे** (\"who does\"), which agrees with the noun: **गिटार वाजवणारा मुलगा केन आहे.** (The boy playing the guitar is Ken.), **न्यूयॉर्कला जाणारी ट्रेन किती वाजता सुटते?** (What time does the train for New York depart?). In the reading text: **घरी परतणाऱ्या प्रवाशांसाठी** (for travellers returning home).",
    "For a completed action the participle ends in **-लेला / -लेल्या**: **गावाजवळ भेटलेल्या पहिल्या व्यक्तीला त्याने विचारले.** (He asked the first person he met near the village.). With असते it describes a resulting state: **तुम्ही नवीन संस्कृतीशी जुळवून घेतलेले असते** (you have adapted to the new culture).",
    "**-ताना** sets the time frame \"while / when\": **वादळ चालू असताना डोंगर चढणं धोकादायक आहे.** (It's dangerous to climb mountains during a storm.). It combines with **-ऊन** (\"having done\"): **परदेशात राहून घरी परतताना** (When returning home after living abroad).",
    "**-ल्याने** gives a cause (\"because of / by doing\"): **योगासन केल्याने शरीर लवचिक व सुधृढ बनते.** (Doing yoga makes the body flexible and healthy.). Its negative **नसल्याने** means \"since … not\": **बिश्केकच्या रस्त्यावर कायदा अंमलबजावणी करणारे अधिकारी उपस्थित नसल्याने रात्रभर मोठ्याप्रमाणावर लूट सुरू होती.** Read such sentences from the end: the main verb comes last (SOV), and each participle or -ताना / -ल्याने clause stands before the word it modifies."
   ],
   "ex": [
    [
     "गिटार वाजवणारा मुलगा केन आहे.",
     "giṭār vājavṇārā mulgā ken āhe. — The boy playing the guitar is Ken."
    ],
    [
     "तो नदीत पोहणारा माणूस माझा मित्र आहे.",
     "to nadīt pohṇārā māṇūs mājhā mitra āhe. — The man swimming in the river is my friend."
    ],
    [
     "गावाजवळ भेटलेल्या पहिल्या व्यक्तीला त्याने विचारले.",
     "gāvājvaḷ bheṭlelyā pahilyā vyaktīlā tyāne vichārle. — He asked the first person he met near the village."
    ],
    [
     "वादळ चालू असताना डोंगर चढणं धोकादायक आहे.",
     "vādaḷ chālū astānā ḍoṅgar chaḍhṇaṃ dhokādāyak āhe. — It's dangerous to climb mountains during a storm."
    ],
    [
     "योगासन केल्याने शरीर लवचिक व सुधृढ बनते.",
     "yogāsan kelyāne sharīr lavchik va sudhṛḍh bante. — Doing yoga makes the body flexible and healthy."
    ],
    [
     "बिश्केकच्या रस्त्यावर कायदा अंमलबजावणी करणारे अधिकारी उपस्थित नसल्याने रात्रभर मोठ्याप्रमाणावर लूट सुरू होती.",
     "bishkekchyā rastyāvar kāydā ammalabjāvṇī karṇāre adhikārī upsthit naslyāne rātrbhar moṭhyāprmāṇāvar lūṭ surū hotī. — Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets."
    ]
   ],
   "drills": [
    [
     "Say in Marathi: The boy playing the guitar is Ken.",
     [
      "गिटार वाजवणारा मुलगा केन आहे."
     ]
    ],
    [
     "Say in Marathi: The man swimming in the river is my friend.",
     [
      "तो नदीत पोहणारा माणूस माझा मित्र आहे."
     ]
    ],
    [
     "Say in Marathi: It's dangerous to climb mountains during a storm.",
     [
      "वादळ चालू असताना डोंगर चढणं धोकादायक आहे."
     ]
    ],
    [
     "Say in Marathi: Doing yoga makes the body flexible and healthy.",
     [
      "योगासन केल्याने शरीर लवचिक व सुधृढ बनते."
     ]
    ],
    [
     "Say in Marathi: I have an older brother who lives in Kyoto.",
     [
      "माझा एक क्योतोमध्ये राहणारा एक मोठा भाऊ आहे."
     ]
    ],
    [
     "Ask in Marathi: What time does the train for New York depart?",
     [
      "न्यूयॉर्कला जाणारी ट्रेन किती वाजता सुटते?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "फोटोतली माणसं",
   "lines": [
    [
     "A",
     "गिटार वाजवणारा मुलगा केन आहे.",
     "giṭār vājavṇārā mulgā ken āhe. — The boy playing the guitar is Ken."
    ],
    [
     "B",
     "आणि तो नदीत पोहणारा माणूस?",
     "āṇi to nadīt pohṇārā māṇūs? — And the man swimming in the river?"
    ],
    [
     "A",
     "तो नदीत पोहणारा माणूस माझा मित्र आहे.",
     "to nadīt pohṇārā māṇūs mājhā mitra āhe. — The man swimming in the river is my friend."
    ],
    [
     "B",
     "माझा एक क्योतोमध्ये राहणारा एक मोठा भाऊ आहे.",
     "mājhā ek kyotomdhye rāhṇārā ek moṭhā bhāū āhe. — I have an older brother who lives in Kyoto."
    ],
    [
     "A",
     "मी परदेशात दहा वर्ष राहिलो आहे.",
     "mī pardeshāt dahā varṣa rāhilo āhe. — I lived abroad for ten years."
    ],
    [
     "B",
     "मी पुढच्या वर्षी परदेशी जाण्याचा विचार करतेय.",
     "mī puḍhchyā varṣī pardeshī jāṇyāchā vichār kartey. — I'm thinking of going abroad next year."
    ]
   ],
   "qs": [
    {
     "q": "Who is the boy playing the guitar?",
     "a": [
      "Ken"
     ]
    },
    {
     "q": "How long did A live abroad?",
     "a": [
      "Ten years",
      "10 years"
     ]
    },
    {
     "q": "What is B thinking of doing next year?",
     "a": [
      "Going abroad",
      "To go abroad"
     ]
    }
   ]
  },
  "text": {
   "title": "परत घरी येण्याचा धक्का",
   "kind": "Article",
   "paras": [
    [
     "पुन्हा प्रवेशाचा धक्का संस्कृतीच्या धक्क्यापेक्षा लवकर येतो (हनीमूनचा टप्पा कमी असतो), जास्त काळ टिकतो आणि अधिक गंभीर असू शकतो. प्रवासी ज्यांना नव्या संस्कृतीशी जुळवून सहज घेता आले त्यांना कधी तरी त्यांच्या स्थानिक संस्कृतीशी पुन्हा जुळवून घेणे अवघड होऊ लागते.",
     "punhā praveshāchā dhakkā sanskṛtīchyā dhakkyāpekṣā lavkar yeto (hanīmūnchā ṭappā kamī asto), jāsta kāḷ ṭikto āṇi adhik gambhīr asū shakto. pravāsī jyānnā navyā sanskṛtīshī juḷvūn sahaj ghetā āle tyānnā kadhī tarī tyānchyā sthānik sanskṛtīshī punhā juḷvūn gheṇe avghaḍ hoū lāgte. — Re-entry shock comes on sooner than culture shock (there's less of a honeymoon phase), lasts longer, and can be more severe. Travellers who had an easy time adjusting to the new culture sometimes have a particularly hard time readjusting to their native culture."
    ],
    [
     "परदेशात राहून घरी परतताना, तुम्ही नवीन संस्कृतीशी जुळवून घेतलेले असते आणि तुमच्या घरच्या संस्कृतीतील काही सवयी विसरलेल्या असतात. तुम्ही जेव्हा पहिल्यांदा परदेशी गेला होता तेव्हा लोक कदाचित सहनशील आणि समजूतदार असतील, हे जाणून की नव्या देशात प्रवाशांनी अनुकूलन करण्यास वेळ लागतो.",
     "pardeshāt rāhūn gharī parattānā, tumhī navīn sanskṛtīshī juḷvūn ghetlele aste āṇi tumchyā gharchyā sanskṛtītīl kāhī savyī visarlelyā astāt. tumhī jevhā pahilyāndā pardeshī gelā hotā tevhā lok kadāchit sahanshīl āṇi samjūtdār astīl, he jāṇūn kī navyā deshāt pravāshānnī anukūlan karṇyās veḷ lāgto. — When returning home after living abroad, you've adapted to the new culture and lost some of your habits from your home culture. When you went abroad at first, people were probably patient and understanding, knowing that travellers in a new country need to adapt."
    ],
    [
     "घरी परतणाऱ्या प्रवाशांसाठी संयम आणि समजूतदारपणादेखील आवश्यक असतो हे लोकांना कदाचित समजत नाही.",
     "gharī paratṇāryā pravāshānsāṭhī sanyam āṇi samjūtdārapṇādekhīl āvshyak asto he lokānnā kadāchit samjat nāhī. — People may not anticipate that patience and understanding are also necessary for travellers returning home."
    ]
   ],
   "qs": [
    {
     "q": "How does re-entry shock compare with culture shock?",
     "a": [
      "It comes sooner, lasts longer and can be more severe",
      "Sooner, longer and more severe"
     ]
    },
    {
     "q": "What have returning travellers lost?",
     "a": [
      "Some of their habits from their home culture",
      "Some habits from home"
     ]
    },
    {
     "q": "What may people at home not anticipate?",
     "a": [
      "That returning travellers also need patience and understanding",
      "That patience and understanding are needed"
     ]
    }
   ]
  }
 }
]);
