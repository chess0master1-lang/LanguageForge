import { advBlock } from './_adv.js';

// Nahuatl B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NAH = advBlock('nah', 20, [
 {
  "level": "A1",
  "title": "Hunger, tiredness and liking: Nimayana, Ticiahuic",
  "goal": "Say how you feel and what you like, and ask the same of someone else.",
  "can": [
   "Say Nimayana (I am hungry) and ask ¿Timayana?",
   "Say Aoc nimayana for “not any more”",
   "Say what you do not like with Amo nechpactiā …"
  ],
  "words": [
   [
    "nimayana",
    "I am hungry",
    "v"
   ],
   [
    "timayana",
    "you are hungry",
    "v"
   ],
   [
    "aoc",
    "no longer; not any more",
    "adv"
   ],
   [
    "ticiahuic",
    "you are tired",
    "v"
   ],
   [
    "nechpactiā",
    "it pleases me; I like it",
    "v"
   ],
   [
    "tlapōhualmatiliztli",
    "mathematics",
    "n"
   ],
   [
    "cocoā",
    "it hurts",
    "v"
   ],
   [
    "nicān",
    "here",
    "adv"
   ],
   [
    "niyez",
    "I will be",
    "v"
   ],
   [
    "titequipachinēci",
    "you look busy",
    "v"
   ],
   [
    "noaxillia",
    "I am free",
    "v"
   ]
  ],
  "grammar": {
   "title": "Feelings and likes: hungry, tired, pleased",
   "summary": "¡Nimayana! means “I’m hungry!” and ¿Timayana? means “Are you hungry?”",
   "body": [
    "A feeling is a single verb with the person prefix you already know. **Nimayana** (“I am hungry”) uses **ni-** for “I”, and **¿Timayana?** (“Are you hungry?”) uses **ti-** for “you”. The question needs no extra word, only the question mark and the voice.",
    "**Aoc** means “no longer”: **Aoc nimayana.** (“I’m not hungry anymore.”). It stands before the verb. The plain negative is **ahmo**, as in **Ahmo cocoā.** (“It doesn’t hurt.”).",
    "**¿Ticiahuic?** (“Aren’t you tired?”) and **Titequipachinēci.** (“You look busy.”) work in the same way: ti- plus a state, and you say it about the person you are speaking to.",
    "To say what does or does not please you, use **nech-** (“me”) in the verb: **Amo nechpactiā tlapōhualmatiliztli.** (“I don’t like math.”). The thing liked comes after the verb."
   ],
   "ex": [
    [
     "¡Nimayana!",
     "I’m hungry!"
    ],
    [
     "¿Timayana?",
     "Are you hungry?"
    ],
    [
     "Aoc nimayana.",
     "I’m not hungry anymore."
    ],
    [
     "¿Ticiahuic?",
     "Aren’t you tired?"
    ],
    [
     "Amo nechpactiā tlapōhualmatiliztli.",
     "I don’t like math."
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: I’m hungry!",
     [
      "¡Nimayana!"
     ]
    ],
    [
     "Say in Nahuatl: Are you hungry?",
     [
      "¿Timayana?"
     ]
    ],
    [
     "Say in Nahuatl: I’m not hungry anymore.",
     [
      "Aoc nimayana."
     ]
    ],
    [
     "Say in Nahuatl: Aren’t you tired?",
     [
      "¿Ticiahuic?"
     ]
    ],
    [
     "Say in Nahuatl: I don’t like math.",
     [
      "Amo nechpactiā tlapōhualmatiliztli."
     ]
    ],
    [
     "Say in Nahuatl: You look busy.",
     [
      "Titequipachinēci."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "¿Timayana?",
   "lines": [
    [
     "A",
     "¿Quen tinemi?",
     "How are you?"
    ],
    [
     "B",
     "Nicualli, tlazohcamati. ¿Timayana?",
     "I’m fine, thanks. Are you hungry?"
    ],
    [
     "A",
     "¡Nimayana!",
     "I’m hungry!"
    ],
    [
     "B",
     "Nicpia tlaxcalli ihuan etl.",
     "I have tortillas and beans."
    ],
    [
     "A",
     "Tlazohcamati! Aoc nimayana.",
     "Thank you! I’m not hungry anymore."
    ],
    [
     "B",
     "¿Ticiahuic?",
     "Aren’t you tired?"
    ]
   ],
   "qs": [
    {
     "q": "What does A say about being hungry?",
     "a": [
      "A is hungry",
      "he is hungry"
     ]
    },
    {
     "q": "What does B have?",
     "a": [
      "tortillas and beans"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about how you feel right now: say whether you are hungry, ask a friend whether he is tired, and say one thing you do not like. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer uses ni- for yourself and ti- for the other person, includes Aoc or Ahmo for a negative, and one nech- sentence.",
   "use": [
    "nimayana",
    "aoc",
    "ticiahuic"
   ],
   "model": [
    "¡Nimayana! Nicnequi tlaxcalli ihuan etl. Aoc nimayana. ¿Ticiahuic? Titequipachinēci. Amo nechpactiā tlapōhualmatiliztli.",
    "Uses the first and second person, the negative aoc and a nech- sentence."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite speech: sorry, hello and please",
  "goal": "Greet a friend, apologise, ask someone to repeat and answer thanks politely.",
  "can": [
   "Greet with ¡Niltze, nicniuh! ¿Quen tica?",
   "Apologise and ask for repetition with Xinechpohpolhuiā … Ma occepa xitlato",
   "Answer thanks with Ahmō intlā and wish a good day with Ma cualli tōnalli"
  ],
  "words": [
   [
    "xinechpohpolhuiā",
    "forgive me; I am sorry",
    "phrase"
   ],
   [
    "niltze",
    "hello (greeting)",
    "phrase"
   ],
   [
    "nicniuh",
    "my friend",
    "n"
   ],
   [
    "occepa",
    "again",
    "adv"
   ],
   [
    "xitlato",
    "say it!",
    "v"
   ],
   [
    "niccaqui",
    "I understand it",
    "v"
   ],
   [
    "ahmō intlā",
    "it was nothing",
    "phrase"
   ],
   [
    "tōnalli",
    "day",
    "n"
   ],
   [
    "quen tica",
    "how are you",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite speech: apologising, greeting and asking again",
   "summary": "Xinechpohpolhuiā, ahmō niccaqui. means “I’m sorry, I don’t understand.”",
   "body": [
    "A friendly greeting is **¡Niltze, nicniuh! ¿Quen tica?** (“Hello, my friend! How are you?”). You name the person you greet, **nicniuh** (“my friend”), then ask how he is.",
    "To apologise, begin with **Xinechpohpolhuiā** (“forgive me”), then give the reason: **Xinechpohpolhuiā, ahmō niccaqui.** (“I’m sorry, I don’t understand.”). The verb starts with **xi-**, the polite request form, and **nech-** means “me”.",
    "To ask someone to repeat, use **Ma occepa xitlato.** (“Please say that again.”). **Ma** softens the request and **occepa** means “again”.",
    "Thanks gets a short answer, **Ahmō intlā.** (“It was nothing.”), and a parting wish is **Ma cualli tōnalli!** (“Have a nice day!”). Polite speech here is made of these set phrases, not of extra words added to a sentence. This register note is model-assisted and awaits native-speaker review."
   ],
   "ex": [
    [
     "¡Niltze, nicniuh! ¿Quen tica?",
     "Hello, my friend! How are you?"
    ],
    [
     "Xinechpohpolhuiā, ahmō niccaqui.",
     "I’m sorry, I don’t understand."
    ],
    [
     "Ma occepa xitlato.",
     "Please say that again."
    ],
    [
     "Ahmō intlā.",
     "It was nothing."
    ],
    [
     "Ma cualli tōnalli!",
     "Have a nice day!"
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: Hello, my friend! How are you?",
     [
      "¡Niltze, nicniuh! ¿Quen tica?"
     ]
    ],
    [
     "Say in Nahuatl: I’m sorry, I don’t understand.",
     [
      "Xinechpohpolhuiā, ahmō niccaqui."
     ]
    ],
    [
     "Say in Nahuatl: Please say that again.",
     [
      "Ma occepa xitlato."
     ]
    ],
    [
     "Say in Nahuatl: It was nothing.",
     [
      "Ahmō intlā."
     ]
    ],
    [
     "Say in Nahuatl: Have a nice day!",
     [
      "Ma cualli tōnalli!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Niltze, nicniuh",
   "lines": [
    [
     "A",
     "¡Niltze, nicniuh! ¿Quen tica?",
     "Hello, my friend! How are you?"
    ],
    [
     "B",
     "Nicualli, tlazohcamati. Quen motoca?",
     "I’m fine, thanks. What’s your name?"
    ],
    [
     "A",
     "Nonotoca Xochitl.",
     "My name is Xochitl."
    ],
    [
     "B",
     "Xinechpohpolhuiā, ahmō niccaqui. Ma occepa xitlato.",
     "I’m sorry, I don’t understand. Please say that again."
    ],
    [
     "A",
     "Nonotoca Xochitl.",
     "My name is Xochitl."
    ],
    [
     "B",
     "Tlazohcamati!",
     "Thank you!"
    ],
    [
     "A",
     "Ahmō intlā. Ma cualli tōnalli!",
     "It was nothing. Have a nice day!"
    ]
   ],
   "qs": [
    {
     "q": "What is A’s name?",
     "a": [
      "Xochitl"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "say it again",
      "repeat his name"
     ]
    }
   ]
  },
  "text": {
   "title": "Tianquizco",
   "kind": "Story",
   "paras": [
    [
     "Nonotoca Xochitl. Āxcān niaz tianquizco.",
     "My name is Xochitl. Now I am going to the market."
    ],
    [
     "Nicnequi ahuacatl. Quezqui ipatiuh?",
     "I want an avocado. How much does it cost?"
    ],
    [
     "Xinechpohpolhuiā, ahmō niccaqui. Ma occepa xitlato. Macuilli pesoh. Tlazohcamati!",
     "I’m sorry, I don’t understand. Please say that again. Five pesos. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Where is Xochitl going?",
     "a": [
      "to the market"
     ]
    },
    {
     "q": "What does she want to buy?",
     "a": [
      "an avocado"
     ]
    },
    {
     "q": "How much does it cost?",
     "a": [
      "five pesos"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences to a new friend: greet him, say you are sorry that you did not understand, ask him to say it again, thank him and wish him a good day. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer opens with Niltze, apologises with Xinechpohpolhuiā, asks with Ma occepa xitlato and closes with thanks and a wish.",
   "use": [
    "niltze",
    "xinechpohpolhuiā",
    "occepa"
   ],
   "model": [
    "¡Niltze, nicniuh! ¿Quen tica? Xinechpohpolhuiā, ahmō niccaqui. Ma occepa xitlato. Tlazohcamati! Ma cualli tōnalli! Nonotoca Xochitl.",
    "Opens, apologises, asks for repetition and closes politely."
   ]
  },
  "situations": [
   {
    "prompt": "A seller speaks to you quickly in Nahuatl and you cannot follow. Apologise politely and say you do not understand.",
    "criteria": [
     "Opens with the apology verb Xinechpohpolhuiā",
     "Gives the reason that you do not understand"
    ],
    "model": [
     "Xinechpohpolhuiā, ahmō niccaqui.",
     "I’m sorry, I don’t understand."
    ],
    "evidence": [
     "Xinechpohpolhuiā, ahmō niccaqui.",
     "I’m sorry, I don’t understand."
    ]
   },
   {
    "prompt": "Someone has just told you a price, but you missed it. Ask them politely to say it once more.",
    "criteria": [
     "Uses the softener Ma",
     "Includes occepa for again"
    ],
    "model": [
     "Ma occepa xitlato.",
     "Please say that again."
    ],
    "evidence": [
     "Ma occepa xitlato.",
     "Please say that again."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Time and sequence: ihcuac and ye",
  "goal": "Tell what happened, and when, in the past.",
  "can": [
   "Say “when …” with in ihcuac",
   "Tell past events with the o- prefix and the -ya ending",
   "Give an age and an event with ye"
  ],
  "words": [
   [
    "ihcuac",
    "when",
    "conj"
   ],
   [
    "telpochcatl",
    "young man; youth",
    "n"
   ],
   [
    "aononacic",
    "he was poor",
    "v"
   ],
   [
    "tlahuel",
    "very; terribly",
    "adv"
   ],
   [
    "omic",
    "he died",
    "v"
   ],
   [
    "yeixiuhtl",
    "three years",
    "n"
   ],
   [
    "ninemi",
    "I live",
    "v"
   ],
   [
    "ehēcac",
    "the wind blew",
    "v"
   ],
   [
    "chicāhuac",
    "strong; hard",
    "adj"
   ],
   [
    "oquināmic",
    "he found",
    "v"
   ],
   [
    "otiyahqueh",
    "we went",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating the past: ihcuac and ye",
   "summary": "Yehuatl tlahuel aononacic in ihcuac telpochcatl. means “He was terribly poor when he was young.”",
   "body": [
    "**In ihcuac** introduces the time of an event, “when”. In **Yehuatl tlahuel aononacic in ihcuac telpochcatl.** the main statement comes first (he was terribly poor) and the time follows (when he was young).",
    "Events in the past often start with **o-**, which you met in the past tense: **oquināmic** (“he found”) in **Yehhuātl nopampa cualli tequitl oquināmic.** and **omic** (“he died”) in **Auh in yeixiuhtl ye ninemi omic nonan.**",
    "The second sentence gives an age and then the event: **Auh in yeixiuhtl ye ninemi omic nonan.** (“I was three years old when my mother died.”). **Yeixiuhtl** names the years, and **ye** marks that the situation already held.",
    "A background scene can use the ending **-ya** and **auh** (“but”): **Quiyahuiaya, auh otiyahqueh.** (“It was raining, but we went.”). A strong wind is described with **Huel chicāhuac ehēcac.**"
   ],
   "ex": [
    [
     "Yehuatl tlahuel aononacic in ihcuac telpochcatl.",
     "He was terribly poor when he was young."
    ],
    [
     "Auh in yeixiuhtl ye ninemi omic nonan.",
     "I was three years old when my mother died."
    ],
    [
     "Yehhuātl nopampa cualli tequitl oquināmic.",
     "He found me a good job."
    ],
    [
     "Quiyahuiaya, auh otiyahqueh.",
     "It was raining, but we went."
    ],
    [
     "Huel chicāhuac ehēcac.",
     "A strong wind was blowing."
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: He was terribly poor when he was young.",
     [
      "Yehuatl tlahuel aononacic in ihcuac telpochcatl."
     ]
    ],
    [
     "Say in Nahuatl: I was three years old when my mother died.",
     [
      "Auh in yeixiuhtl ye ninemi omic nonan."
     ]
    ],
    [
     "Say in Nahuatl: He found me a good job.",
     [
      "Yehhuātl nopampa cualli tequitl oquināmic."
     ]
    ],
    [
     "Say in Nahuatl: It was raining, but we went.",
     [
      "Quiyahuiaya, auh otiyahqueh."
     ]
    ],
    [
     "Say in Nahuatl: A strong wind was blowing.",
     [
      "Huel chicāhuac ehēcac."
     ]
    ],
    [
     "Say in Nahuatl: Yesterday I sang with my friend.",
     [
      "Yalhua onicuicac ihuan noicniuh."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ihcuac telpochcatl",
   "lines": [
    [
     "A",
     "¿Quen tinemi?",
     "How are you?"
    ],
    [
     "B",
     "Nicualli, tlazohcamati.",
     "I’m fine, thanks."
    ],
    [
     "A",
     "Yalhua onicuicac ihuan noicniuh.",
     "Yesterday I sang with my friend."
    ],
    [
     "B",
     "Quiyahuiaya, auh otiyahqueh.",
     "It was raining, but we went."
    ],
    [
     "A",
     "Huel chicāhuac ehēcac.",
     "A strong wind was blowing."
    ],
    [
     "B",
     "Yehhuātl nopampa cualli tequitl oquināmic.",
     "He found me a good job."
    ]
   ],
   "qs": [
    {
     "q": "What did A do yesterday?",
     "a": [
      "sang with a friend"
     ]
    },
    {
     "q": "What was the weather like?",
     "a": [
      "rainy and windy",
      "a strong wind"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Plans and wishes: nicnequi niāz",
  "goal": "Say what you will do and what you would like to do.",
  "can": [
   "Say what I will do with the -z future (niāz, niyez, nitequitiz)",
   "Say “I would like to go” with nicnequi niāz",
   "Recognise -z + -nequi in namechittaznequi (I want to see you)"
  ],
  "words": [
   [
    "niāz",
    "I will go",
    "v"
   ],
   [
    "timomachtiz",
    "you will learn",
    "v"
   ],
   [
    "nitequitiz",
    "I will work",
    "v"
   ],
   [
    "xihuitl",
    "year",
    "n"
   ],
   [
    "īpan",
    "on; in; at",
    "prep"
   ],
   [
    "miac",
    "a lot; many",
    "adv"
   ],
   [
    "namechittaznequi",
    "I want to see you",
    "v"
   ],
   [
    "nicmahuizoznequi",
    "I wish to marvel at it",
    "v"
   ],
   [
    "ihuēyitenānco",
    "at its great wall",
    "n"
   ]
  ],
  "grammar": {
   "title": "Plans and wishes with -z",
   "summary": "Inīn xihuitl nicnequi niāz īpan in China ihuēyitenānco. means “I would like to visit the Great Wall this year.”",
   "body": [
    "A plan is a verb with the future ending **-z**: **niāz** (“I will go”), **niyez** (“I will be”) and **nitequitiz** (“I will work”). In **¡Chicāhuac nitequitiz!** (“I will work hard.”) the hard-work adverb comes first.",
    "**Nicān niyez.** (“I’ll be here.”) and **Timomachtiz miac nicān.** (“You’ll learn a lot here.”) use the same ending with ni- and ti-, and **nicān** (“here”) can stand before or after the verb.",
    "A wish puts **nicnequi** (“I want it”) before a future verb: **Inīn xihuitl nicnequi niāz īpan in China ihuēyitenānco.** The time, **inīn xihuitl** (“this year”), opens the sentence.",
    "Wanting can also be joined to the verb itself: the corpus shows **namechittaznequi** (“I want to see you”) and **nicmahuizoznequi** (“I wish to marvel at it”), where the future stem ends in -z and -nequi follows."
   ],
   "ex": [
    [
     "Inīn xihuitl nicnequi niāz īpan in China ihuēyitenānco.",
     "I would like to visit the Great Wall this year."
    ],
    [
     "Timomachtiz miac nicān.",
     "You’ll learn a lot here."
    ],
    [
     "Nicān niyez.",
     "I’ll be here."
    ],
    [
     "¡Chicāhuac nitequitiz!",
     "I will work hard."
    ],
    [
     "Moztla nicuicaz ipan ilhuitl.",
     "Tomorrow I’ll sing at the festival."
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: I would like to visit the Great Wall this year.",
     [
      "Inīn xihuitl nicnequi niāz īpan in China ihuēyitenānco."
     ]
    ],
    [
     "Say in Nahuatl: You’ll learn a lot here.",
     [
      "Timomachtiz miac nicān."
     ]
    ],
    [
     "Say in Nahuatl: I’ll be here.",
     [
      "Nicān niyez."
     ]
    ],
    [
     "Say in Nahuatl: I will work hard.",
     [
      "¡Chicāhuac nitequitiz!"
     ]
    ],
    [
     "Say in Nahuatl: Tomorrow I’ll sing at the festival.",
     [
      "Moztla nicuicaz ipan ilhuitl."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "¿Tlen ticchihuaz?",
   "lines": [
    [
     "A",
     "¿Quen tinemi?",
     "How are you?"
    ],
    [
     "B",
     "Nicualli, tlazohcamati.",
     "I’m fine, thanks."
    ],
    [
     "A",
     "Moztla nicuicaz ipan ilhuitl.",
     "Tomorrow I’ll sing at the festival."
    ],
    [
     "B",
     "¡Chicāhuac nitequitiz!",
     "I will work hard!"
    ],
    [
     "A",
     "Timomachtiz miac nicān.",
     "You’ll learn a lot here."
    ],
    [
     "B",
     "Nicān niyez.",
     "I’ll be here."
    ]
   ],
   "qs": [
    {
     "q": "What will A do tomorrow?",
     "a": [
      "sing at the festival"
     ]
    },
    {
     "q": "Where will B be?",
     "a": [
      "here"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences about your plans: what you would like to do this year, what you will do tomorrow, and where you will be. Use verbs ending in -z. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer has at least two -z verbs, one nicnequi sentence and a time word such as moztla or inīn xihuitl.",
   "use": [
    "niāz",
    "nitequitiz"
   ],
   "model": [
    "Inīn xihuitl nicnequi niāz īpan in China ihuēyitenānco. ¡Chicāhuac nitequitiz! Moztla nicuicaz ipan ilhuitl. Nicān niyez.",
    "Combines a wish with nicnequi and several -z future verbs."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Groups and quantities: nochi, nochtin, cequintin, miac",
  "goal": "Say “all”, “some” and “a lot” about people and things.",
  "can": [
   "Say “all” with nochi and nochtin",
   "Say “some of” with cequintin",
   "Say “a lot of” with miac and miequitlātlāca"
  ],
  "words": [
   [
    "nochi",
    "all; every",
    "adj"
   ],
   [
    "nochtin",
    "everyone; all of them",
    "pron"
   ],
   [
    "cequintin",
    "some; others",
    "pron"
   ],
   [
    "miequitlātlāca",
    "many people",
    "n"
   ],
   [
    "hueli",
    "it can; it is possible",
    "v"
   ],
   [
    "cuetzpalin",
    "lizard",
    "n"
   ],
   [
    "atetlaza",
    "it lays eggs",
    "v"
   ],
   [
    "tēlpocatzālan",
    "among the boys",
    "adv"
   ],
   [
    "niquinīxmati",
    "I know them",
    "v"
   ],
   [
    "totēpalēhuiliz",
    "our help",
    "n"
   ],
   [
    "nochipān",
    "always",
    "adv"
   ],
   [
    "quicualtlahtohqueh",
    "they speak well of him",
    "v"
   ]
  ],
  "grammar": {
   "title": "Groups and quantities",
   "summary": "Nochi cuetzpalin hueli atetlaza. means “All lizards can lay eggs.”",
   "body": [
    "**Nochi** (“all”) comes before the noun it covers: **Nochi cuetzpalin hueli atetlaza.** (“All lizards can lay eggs.”). The verb **hueli** means “can”, and **atetlaza** means “lays eggs”.",
    "**Nochtin** (“everyone”) can stand after the verb: **Ipān Tony nochipān quicualtlahtohqueh nochtin.** (“Everyone always speaks well of Tony.”). The verb has the plural ending **-queh**, and **nochipān** means “always”.",
    "**Cequintin** (“some”) names part of a group: **Tēlpocatzālan niquinīxmati in cequintin.** (“I know some of the boys.”). The word **tēlpocatzālan** means “among the boys”.",
    "A large number is **miac** or **miequitlātlāca** (“many people”): **Monequi miequitlātlāca in totēpalēhuiliz.** (“A lot of people need our help.”). Compare **Timomachtiz miac nicān.** (“You’ll learn a lot here.”)"
   ],
   "ex": [
    [
     "Nochi cuetzpalin hueli atetlaza.",
     "All lizards can lay eggs."
    ],
    [
     "Ipān Tony nochipān quicualtlahtohqueh nochtin.",
     "Everyone always speaks well of Tony."
    ],
    [
     "Tēlpocatzālan niquinīxmati in cequintin.",
     "I know some of the boys."
    ],
    [
     "Monequi miequitlātlāca in totēpalēhuiliz.",
     "A lot of people need our help."
    ],
    [
     "Timomachtiz miac nicān.",
     "You’ll learn a lot here."
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: All lizards can lay eggs.",
     [
      "Nochi cuetzpalin hueli atetlaza."
     ]
    ],
    [
     "Say in Nahuatl: Everyone always speaks well of Tony.",
     [
      "Ipān Tony nochipān quicualtlahtohqueh nochtin."
     ]
    ],
    [
     "Say in Nahuatl: I know some of the boys.",
     [
      "Tēlpocatzālan niquinīxmati in cequintin."
     ]
    ],
    [
     "Say in Nahuatl: A lot of people need our help.",
     [
      "Monequi miequitlātlāca in totēpalēhuiliz."
     ]
    ],
    [
     "Say in Nahuatl: You’ll learn a lot here.",
     [
      "Timomachtiz miac nicān."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Miac tlācatl",
   "lines": [
    [
     "A",
     "¿Quen tinemi?",
     "How are you?"
    ],
    [
     "B",
     "Nicualli, tlazohcamati.",
     "I’m fine, thanks."
    ],
    [
     "A",
     "Tēlpocatzālan niquinīxmati in cequintin.",
     "I know some of the boys."
    ],
    [
     "B",
     "Ipān Tony nochipān quicualtlahtohqueh nochtin.",
     "Everyone always speaks well of Tony."
    ],
    [
     "A",
     "Monequi miequitlātlāca in totēpalēhuiliz.",
     "A lot of people need our help."
    ],
    [
     "B",
     "Timomachtiz miac nicān.",
     "You’ll learn a lot here."
    ]
   ],
   "qs": [
    {
     "q": "Who speaks well of Tony?",
     "a": [
      "everyone"
     ]
    },
    {
     "q": "What do many people need?",
     "a": [
      "our help"
     ]
    }
   ]
  },
  "text": {
   "title": "Totēpalēhuiliz",
   "kind": "Article",
   "paras": [
    [
     "Ipān Tony nochipān quicualtlahtohqueh nochtin.",
     "Everyone always speaks well of Tony."
    ],
    [
     "Tēlpocatzālan niquinīxmati in cequintin. Monequi miequitlātlāca in totēpalēhuiliz.",
     "I know some of the boys. A lot of people need our help."
    ],
    [
     "Timomachtiz miac nicān. Nicān niyez.",
     "You’ll learn a lot here. I’ll be here."
    ]
   ],
   "qs": [
    {
     "q": "What do people say about Tony?",
     "a": [
      "they speak well of him",
      "everyone speaks well of him"
     ]
    },
    {
     "q": "What do many people need?",
     "a": [
      "help",
      "our help"
     ]
    },
    {
     "q": "What will you learn here?",
     "a": [
      "a lot"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Respectful forms: -tzin and register",
  "goal": "Recognise the respectful -tzin ending and choose between plain and respectful forms.",
  "can": [
   "Recognise yehhuātzin as a respectful form beside yehhuātl",
   "Recognise -tzin on nocnīuhtzin",
   "Use a polite greeting with Niltze when speaking to a friend or elder"
  ],
  "words": [
   [
    "yehhuātzin",
    "he, she (respectful)",
    "pron"
   ],
   [
    "yehhuātl",
    "he, she",
    "pron"
   ],
   [
    "noyōllō",
    "my heart",
    "n"
   ],
   [
    "nocihuātl",
    "my wife",
    "n"
   ],
   [
    "nocnīuhtzin",
    "my dear brother or friend",
    "n"
   ],
   [
    "nopampa",
    "for me; on my behalf",
    "adv"
   ],
   [
    "nimitztlazohtla",
    "I love you",
    "phrase"
   ],
   [
    "nictlazohtla",
    "I esteem him; I love it",
    "v"
   ]
  ],
  "grammar": {
   "title": "Respectful forms: -tzin and register",
   "summary": "Yehhuātzin noyōllō. means “He is my heart”; the ending -tzin marks affection and respect.",
   "body": [
    "The ending **-tzin** marks respect or affection. Compare **Yehhuātzin noyōllō.** (“He is my heart.”) with **Yehhuātl nopampa cualli tequitl oquināmic.** (“He found me a good job.”): the first has **yehhuātzin**, the second the plain **yehhuātl**.",
    "The same ending appears on a noun in the long sentence you will read at C1: **nocnīuhtzin** (“my dear brother, my dear friend”) is built on **nocnīuh**. The no- prefix means “my”.",
    "Plain statements about relatives need no ending: **Nocihuātl.** (“She’s my wife.”). Greetings to a friend use **¡Niltze, nicniuh! ¿Quen tica?** This register note is model-assisted and awaits native-speaker review.",
    "Use the respectful form for someone you honour or love, and the plain form for ordinary reporting. The corpus gives both forms of the pronoun, and the verb **nictlazohtla** (“I esteem him”) belongs with the respectful tone."
   ],
   "ex": [
    [
     "Yehhuātzin noyōllō.",
     "He is my heart."
    ],
    [
     "Yehhuātl nopampa cualli tequitl oquināmic.",
     "He found me a good job."
    ],
    [
     "Nocihuātl.",
     "She’s my wife."
    ],
    [
     "¡Niltze, nicniuh! ¿Quen tica?",
     "Hello, my friend! How are you?"
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: He is my heart. (respectful pronoun)",
     [
      "Yehhuātzin noyōllō."
     ]
    ],
    [
     "Say in Nahuatl: He found me a good job. (plain pronoun)",
     [
      "Yehhuātl nopampa cualli tequitl oquināmic."
     ]
    ],
    [
     "Say in Nahuatl: She’s my wife.",
     [
      "Nocihuātl."
     ]
    ],
    [
     "Say in Nahuatl: Hello, my friend! How are you?",
     [
      "¡Niltze, nicniuh! ¿Quen tica?"
     ]
    ],
    [
     "Say in Nahuatl: respectful he or she",
     [
      "yehhuātzin"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yehhuātzin",
   "lines": [
    [
     "A",
     "¡Niltze, nicniuh! ¿Quen tica?",
     "Hello, my friend! How are you?"
    ],
    [
     "B",
     "Nicualli, tlazohcamati.",
     "I’m fine, thanks."
    ],
    [
     "A",
     "Yehhuātzin noyōllō.",
     "He is my heart."
    ],
    [
     "B",
     "Yehhuātl nopampa cualli tequitl oquināmic.",
     "He found me a good job."
    ],
    [
     "A",
     "Nocihuātl.",
     "She’s my wife."
    ],
    [
     "B",
     "Tlazohcamati!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A say about “him” with the respectful form?",
     "a": [
      "he is my heart"
     ]
    },
    {
     "q": "What did he do for B?",
     "a": [
      "found him a good job"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You want to say, with affection and respect, that a beloved person is your heart.",
    "criteria": [
     "Uses the respectful pronoun yehhuātzin",
     "Says the person is your heart"
    ],
    "model": [
     "Yehhuātzin noyōllō.",
     "He is my heart."
    ],
    "evidence": [
     "Yehhuātzin noyōllō.",
     "He is my heart."
    ]
   },
   {
    "prompt": "In ordinary reporting, with no special honour, say that a man found you a good job.",
    "criteria": [
     "Uses the plain pronoun yehhuātl, not -tzin",
     "States that he found you a good job"
    ],
    "model": [
     "Yehhuātl nopampa cualli tequitl oquināmic.",
     "He found me a good job."
    ],
    "evidence": [
     "Yehhuātl nopampa cualli tequitl oquināmic.",
     "He found me a good job."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Emphasis and focus: Ca … in",
  "goal": "Put the topic or the focus first, and build “it is X that …” sentences.",
  "can": [
   "Put the topic first with In pilli quicuā nacatl",
   "Add in before a definite object",
   "Focus a word with Ca … in …"
  ],
  "words": [
   [
    "quicuā",
    "he eats it",
    "v"
   ],
   [
    "pilli",
    "child",
    "n"
   ],
   [
    "nacatl",
    "meat",
    "n"
   ],
   [
    "quipia",
    "he has",
    "v"
   ],
   [
    "ipilhuān",
    "his children",
    "n"
   ],
   [
    "yei",
    "three",
    "num"
   ],
   [
    "quichiya",
    "he waits for",
    "v"
   ],
   [
    "huēhuētzotzona",
    "he plays the drums",
    "v"
   ],
   [
    "tzotzona",
    "he plays; he beats",
    "v"
   ],
   [
    "ēhuatlapitzaluēhuētl",
    "organ (instrument)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis, topic and focus: Ca … in",
   "summary": "Ca pilli in quicuā nacatl. means “It’s a child that is eating meat.”",
   "body": [
    "The plain order is verb, object, subject: **Quicuā nacatl in pilli.** (“The child is eating meat.”). Putting the subject first makes it the topic: **In pilli quicuā nacatl.** (“As for the child, he is eating meat.”).",
    "**In** marks something as definite. Adding it before the object gives “the meat”: **In pilli quicuā in nacatl.** (“As for the child, he is eating the meat.”). Without it, **nacatl** is just “meat”.",
    "**Ca** … **in** builds a focused sentence: the word right after **ca** is the one in focus. **Ca pilli in quicuā nacatl.** (“It’s a child that is eating meat.”) focuses on the child, and **Ca nacatl in quicuā in pilli.** (“It’s meat that the child is eating.”) focuses on the meat.",
    "The other attested sentences follow the same patterns of verb and noun: **Tom quipia yei ipilhuān.** (“Tom has three children.”) and **Tom huēhuētzotzona auh tzotzona in ēhuatlapitzaluēhuētl.** (“Tom plays the drums as well as the organ.”)."
   ],
   "ex": [
    [
     "Quicuā nacatl in pilli.",
     "The child is eating meat."
    ],
    [
     "In pilli quicuā nacatl.",
     "As for the child, he is eating meat."
    ],
    [
     "In pilli quicuā in nacatl.",
     "As for the child, he is eating the meat."
    ],
    [
     "Ca pilli in quicuā nacatl.",
     "It’s a child that is eating meat."
    ],
    [
     "Ca pilli in quicuā in nacatl.",
     "It’s a child that is eating the meat."
    ],
    [
     "Ca nacatl in quicuā in pilli.",
     "It’s meat that the child is eating."
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: The child is eating meat.",
     [
      "Quicuā nacatl in pilli."
     ]
    ],
    [
     "Say in Nahuatl: As for the child, he is eating meat.",
     [
      "In pilli quicuā nacatl."
     ]
    ],
    [
     "Say in Nahuatl: It’s a child that is eating meat.",
     [
      "Ca pilli in quicuā nacatl."
     ]
    ],
    [
     "Say in Nahuatl: It’s meat that the child is eating.",
     [
      "Ca nacatl in quicuā in pilli."
     ]
    ],
    [
     "Say in Nahuatl: It’s a child that is eating the meat.",
     [
      "Ca pilli in quicuā in nacatl."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "¿Tlen quicuā in pilli?",
   "lines": [
    [
     "A",
     "¿Tlen quicuā in pilli?",
     "What is the child eating?"
    ],
    [
     "B",
     "Quicuā nacatl in pilli.",
     "The child is eating meat."
    ],
    [
     "A",
     "¿Ca chichi in quicuā nacatl?",
     "Is it a dog that is eating meat?"
    ],
    [
     "B",
     "Amo. Ca pilli in quicuā nacatl.",
     "No. It’s a child that is eating meat."
    ],
    [
     "A",
     "¿Ca nacatl in quicuā in pilli?",
     "Is it meat that the child is eating?"
    ],
    [
     "B",
     "Quema, ca nacatl in quicuā in pilli.",
     "Yes, it’s meat that the child is eating."
    ]
   ],
   "qs": [
    {
     "q": "What is the child eating?",
     "a": [
      "meat"
     ]
    },
    {
     "q": "Is it a dog that eats the meat?",
     "a": [
      "no",
      "no, a child"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom",
   "kind": "Story",
   "paras": [
    [
     "Tom quipia yei ipilhuān.",
     "Tom has three children."
    ],
    [
     "Tom huēhuētzotzona auh tzotzona in ēhuatlapitzaluēhuētl.",
     "Tom plays the drums as well as the organ."
    ],
    [
     "In pilli quicuā nacatl. Ca pilli in quicuā in nacatl.",
     "The child is eating meat. It’s a child that is eating the meat."
    ]
   ],
   "qs": [
    {
     "q": "How many children does Tom have?",
     "a": [
      "three"
     ]
    },
    {
     "q": "What does Tom play?",
     "a": [
      "the drums and the organ"
     ]
    },
    {
     "q": "What is the child eating?",
     "a": [
      "meat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences about a family meal. Say who is eating what, once in the plain order, once with the topic first and once with Ca … in to focus on one word. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer contains a plain verb-object-subject sentence, a topic-first sentence and at least one Ca … in focus sentence.",
   "use": [
    "quicuā",
    "pilli",
    "nacatl"
   ],
   "model": [
    "Tom quipia yei ipilhuān. Quicuā nacatl in pilli. In pilli quicuā in nacatl. Ca pilli in quicuā in nacatl. Ca nacatl in quicuā in pilli.",
    "Shows the plain order, the topic-first order and two Ca … in focus sentences."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Register and spelling: news style and variant orthographies",
  "goal": "Recognise a news-style sentence and read the same words in different spellings.",
  "can": [
   "Read a news sentence with a list and a number",
   "Match variant spellings such as cenca and senka, miac and miak, xihuitl and xiuitl",
   "Say a feeling in the k-spelling, as in Nimomachilik senka tlaokoya"
  ],
  "words": [
   [
    "tlakokolistli",
    "virus; disease",
    "n"
   ],
   [
    "omiktik",
    "it killed",
    "v"
   ],
   [
    "tlakaj",
    "people",
    "n"
   ],
   [
    "nochintin",
    "all of them",
    "pron"
   ],
   [
    "uan",
    "and",
    "conj"
   ],
   [
    "miak",
    "a lot; many",
    "adv"
   ],
   [
    "senka",
    "very; much",
    "adv"
   ],
   [
    "tlaokoya",
    "sad; sadness",
    "adj"
   ],
   [
    "iknelia",
    "to love; to be thankful",
    "v"
   ],
   [
    "nimomachilik",
    "I felt",
    "v"
   ],
   [
    "xiuitl",
    "year",
    "n"
   ],
   [
    "tijmati",
    "you know it",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register and spelling: news style and variant orthographies",
   "summary": "Nahuatl is written in more than one spelling: Timomachtiz miac nicān uses miac, while the news sentence uses miak.",
   "body": [
    "A news sentence reports facts and figures: **In tlakokolistli omiktik 17 (Kaxtolme) tlakaj, nochintin ipan uan inauak Wuhan, uan tekokolij 600 miak.** (“The virus has killed at least 17 people, all in and around Wuhan, and infected nearly 600 others.”). It joins parts with **uan** (“and”) and gives a number.",
    "Personal statements about feelings are short and direct: **Nimomachilik senka tlaokoya** (“I felt a lot of sadness”) and **Tlahuel ni kin iknelia āxōlōmeh.** (“I love axolotls so much.”). These two use the k-spelling.",
    "Spelling varies between writers. Compare **miac** (in **Timomachtiz miac nicān.**) with **miak**, **cenca** with **senka**, and **xihuitl** (**Inīn xihuitl …**) with **xiuitl** (**Yeuatl makuilli xiuitl**, “She’s five”). They are the same words in different orthographies.",
    "Learn to read both. The choice of spelling and the news style depend on the writer, publisher and variety, and this register note is model-assisted and awaits native-speaker review."
   ],
   "ex": [
    [
     "In tlakokolistli omiktik 17 (Kaxtolme) tlakaj, nochintin ipan uan inauak Wuhan, uan tekokolij 600 miak.",
     "The virus has killed at least 17 people, all in and around Wuhan, and infected nearly 600 others."
    ],
    [
     "Nimomachilik senka tlaokoya",
     "I felt a lot of sadness."
    ],
    [
     "Tlahuel ni kin iknelia āxōlōmeh.",
     "I love axolotls so much."
    ],
    [
     "Yeuatl makuilli xiuitl",
     "She’s five."
    ],
    [
     "Timomachtiz miac nicān.",
     "You’ll learn a lot here."
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: I felt a lot of sadness.",
     [
      "Nimomachilik senka tlaokoya"
     ]
    ],
    [
     "Say in Nahuatl: I love axolotls so much.",
     [
      "Tlahuel ni kin iknelia āxōlōmeh."
     ]
    ],
    [
     "Say in Nahuatl: She’s five.",
     [
      "Yeuatl makuilli xiuitl"
     ]
    ],
    [
     "Say in Nahuatl: You’ll learn a lot here.",
     [
      "Timomachtiz miac nicān."
     ]
    ],
    [
     "Say in Nahuatl: The virus has killed at least 17 people, all in and around Wuhan, and infected nearly 600 others.",
     [
      "In tlakokolistli omiktik 17 (Kaxtolme) tlakaj, nochintin ipan uan inauak Wuhan, uan tekokolij 600 miak."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tlaokoya",
   "lines": [
    [
     "A",
     "¿Quen tica?",
     "How are you?"
    ],
    [
     "B",
     "Nimomachilik senka tlaokoya",
     "I felt a lot of sadness."
    ],
    [
     "A",
     "Xinechpohpolhuiā, ahmō niccaqui.",
     "I’m sorry, I don’t understand."
    ],
    [
     "B",
     "Tlahuel ni kin iknelia āxōlōmeh.",
     "I love axolotls so much."
    ],
    [
     "A",
     "¿Tlen?",
     "What?"
    ],
    [
     "B",
     "Yeuatl makuilli xiuitl",
     "She’s five."
    ]
   ],
   "qs": [
    {
     "q": "How does B say he felt?",
     "a": [
      "very sad",
      "a lot of sadness"
     ]
    },
    {
     "q": "What does B love?",
     "a": [
      "axolotls"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write a news item reporting that a virus has killed at least 17 people around Wuhan and infected nearly 600 others.",
    "criteria": [
     "Reports facts and figures in news style",
     "Includes the numbers 17 and 600"
    ],
    "model": [
     "In tlakokolistli omiktik 17 (Kaxtolme) tlakaj, nochintin ipan uan inauak Wuhan, uan tekokolij 600 miak.",
     "The virus has killed at least 17 people, all in and around Wuhan, and infected nearly 600 others."
    ],
    "evidence": [
     "In tlakokolistli omiktik 17 (Kaxtolme) tlakaj, nochintin ipan uan inauak Wuhan, uan tekokolij 600 miak.",
     "The virus has killed at least 17 people, all in and around Wuhan, and infected nearly 600 others."
    ]
   },
   {
    "prompt": "In a personal message, say briefly and directly that you felt great sadness.",
    "criteria": [
     "Short direct personal statement",
     "Uses the k-spelling (senka)"
    ],
    "model": [
     "Nimomachilik senka tlaokoya",
     "I felt a lot of sadness."
    ],
    "evidence": [
     "Nimomachilik senka tlaokoya",
     "I felt a lot of sadness."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Persuasion: building to the main point with zan oc cencah",
  "goal": "Build an argument that lists points and ends on the one that matters most.",
  "can": [
   "State a view with Nehhuatl nicnemilia ca …",
   "List things with a repeated verb and ihuan",
   "Close on the main point with zan oc cencah"
  ],
  "words": [
   [
    "centzontōtōtl",
    "mockingbird (bird of four hundred voices)",
    "n"
   ],
   [
    "īcuīcauh",
    "its song",
    "n"
   ],
   [
    "chālchihuitl",
    "jade",
    "n"
   ],
   [
    "ītlapaliz",
    "its colour",
    "n"
   ],
   [
    "ahhuiyācmeh",
    "sweet perfumes",
    "n"
   ],
   [
    "xōchimeh",
    "flowers",
    "n"
   ],
   [
    "tlācatl",
    "person; man",
    "n"
   ],
   [
    "cencah",
    "very; most of all",
    "adv"
   ],
   [
    "tlamachtiliztli",
    "teaching; education",
    "n"
   ]
  ],
  "grammar": {
   "title": "Persuasion: listing and the climax with zan oc cencah",
   "summary": "Nehhuātl nictlazohtla … zan oc cencah nocnīuhtzin in tlācatl lists what the speaker loves and ends on the most important item.",
   "body": [
    "The long C1 sentence is built by repetition. **Nehhuātl nictlazohtla in centzontōtōtl īcuīcauh.** (“I love the song of the mockingbird”) names a first thing, and the same verb **nictlazohtla** opens the second, **in chālchihuitl ītlapaliz īhuān in ahhuiyācmeh xōchimeh** (“the color of jade, and the perfume of flowers”).",
    "**Īhuān** (“and”) joins two items under one verb, so the list can grow without repeating the verb. The semicolon then opens the final point.",
    "**Zan oc cencah** (“but most of all”) marks the climax: **zan oc cencah nocnīuhtzin in tlācatl, nehhuātl nictlazohtla.** The person who is loved most comes after it, and the verb returns at the end for emphasis.",
    "A view is stated more plainly with **Nehhuatl nicnemilia ca in tlamachtiliztli cenca monequi.** (“I think that teaching is very much needed.”). A persuasive paragraph states a view, concedes with **Melahuac, auh amo nicnemilia ca yuhqui.** and then builds to its main point."
   ],
   "ex": [
    [
     "Nehhuātl nictlazohtla in centzontōtōtl īcuīcauh. Nehhuātl nictlazohtla in chālchihuitl ītlapaliz īhuān in ahhuiyācmeh xōchimeh; zan oc cencah nocnīuhtzin in tlācatl, nehhuātl nictlazohtla.",
     "I love the song of the mockingbird, the bird of four hundred voices. I love the color of jade, and the enervating perfume of flowers, but most of all, I love my brother, Man."
    ],
    [
     "Nehhuatl nicnemilia ca in tlamachtiliztli cenca monequi.",
     "I think that teaching is very much needed."
    ],
    [
     "Melahuac, auh amo nicnemilia ca yuhqui.",
     "That is true, but I don’t think it is so."
    ],
    [
     "Macihui amo cenca nicmati, nitlahtoa nahuatl ihuan nonan.",
     "Although I don’t know it very well, I speak Nahuatl with my mother."
    ]
   ],
   "drills": [
    [
     "Say in Nahuatl: I think that teaching is very much needed.",
     [
      "Nehhuatl nicnemilia ca in tlamachtiliztli cenca monequi."
     ]
    ],
    [
     "Say in Nahuatl: That is true, but I don’t think it is so.",
     [
      "Melahuac, auh amo nicnemilia ca yuhqui."
     ]
    ],
    [
     "Say in Nahuatl: Although I don’t know it very well, I speak Nahuatl with my mother.",
     [
      "Macihui amo cenca nicmati, nitlahtoa nahuatl ihuan nonan."
     ]
    ],
    [
     "Say in Nahuatl: Hello, my friend! How are you?",
     [
      "¡Niltze, nicniuh! ¿Quen tica?"
     ]
    ],
    [
     "Say in Nahuatl: I want tortillas and beans.",
     [
      "Nicnequi tlaxcalli ihuan etl."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tlamachtiliztli",
   "lines": [
    [
     "A",
     "Nehhuatl nicnemilia ca in tlamachtiliztli cenca monequi.",
     "I think that teaching is very much needed."
    ],
    [
     "B",
     "Amo nicnemilia ca yuhqui.",
     "I don’t think it is so."
    ],
    [
     "A",
     "Macihui amo cenca nicmati, nitlahtoa nahuatl ihuan nonan.",
     "Although I don’t know it very well, I speak Nahuatl with my mother."
    ],
    [
     "B",
     "Melahuac.",
     "It is true."
    ],
    [
     "A",
     "Zan oc cencah nocnīuhtzin in tlācatl.",
     "Most of all, the person is my dear brother."
    ],
    [
     "B",
     "Tlazohcamati.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A think is needed?",
     "a": [
      "teaching",
      "education"
     ]
    },
    {
     "q": "How does B first respond?",
     "a": [
      "disagrees",
      "says he does not think so"
     ]
    }
   ]
  },
  "text": {
   "title": "Nehhuātl nictlazohtla",
   "kind": "Opinion",
   "paras": [
    [
     "Nehhuatl nicnemilia ca in tlamachtiliztli cenca monequi.",
     "I think that teaching is very much needed."
    ],
    [
     "Macihui amo cenca nicmati, nitlahtoa nahuatl ihuan nonan.",
     "Although I don’t know it very well, I speak Nahuatl with my mother."
    ],
    [
     "Zan oc cencah nocnīuhtzin in tlācatl, nehhuātl nictlazohtla.",
     "But most of all, I love my dear brother, Man."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer think is needed?",
     "a": [
      "teaching"
     ]
    },
    {
     "q": "Who does the writer speak Nahuatl with?",
     "a": [
      "his mother",
      "with his mother"
     ]
    },
    {
     "q": "Who does the writer love most?",
     "a": [
      "his dear brother, Man",
      "people"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short persuasive paragraph of four to six sentences: state a view about teaching or language, list two things you value with the same verb, and end with the thing you value most using zan oc cencah. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer states a view with nicnemilia ca, lists with ihuan, and ends on zan oc cencah.",
   "use": [
    "cencah",
    "tlācatl"
   ],
   "model": [
    "Nehhuatl nicnemilia ca in tlamachtiliztli cenca monequi. Nehhuātl nictlazohtla in tlahtolli ihuan in xochitl. Zan oc cencah nocnīuhtzin in tlācatl, nehhuātl nictlazohtla. Macihui amo cenca nicmati, nitlahtoa nahuatl ihuan nonan.",
    "States a view, lists two valued things and closes on the main point."
   ]
  }
 }
]);
