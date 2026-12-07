import { advBlock } from './_adv.js';

// Hausa B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HA_2 = advBlock('ha', 32, [
 {
  "level": "A1",
  "title": "Babu: nobody, nothing and not here",
  "goal": "Say that nobody, nothing or no one is there, and that a person is not here, using babu and ba ... nan.",
  "can": [
   "Say Babu wanda ya gan ni. (Nobody saw me.)",
   "Say Ba ta nan. (She is not here.)",
   "Say Babu komai nawa anan. (There is nothing for me here.)"
  ],
  "words": [
   [
    "komai",
    "anything, nothing, everything",
    "pron"
   ],
   [
    "kowa",
    "anyone, nobody (with babu)",
    "pron"
   ],
   [
    "buƙatar",
    "need of",
    "n"
   ],
   [
    "wahala",
    "difficulty, trouble",
    "n"
   ],
   [
    "laifin",
    "the crime, the fault",
    "n"
   ],
   [
    "hana",
    "to prevent",
    "v"
   ],
   [
    "tabbacin",
    "the proof, the certainty",
    "n"
   ],
   [
    "shakka",
    "doubt",
    "n"
   ],
   [
    "iyaka",
    "limit",
    "n"
   ],
   [
    "anan",
    "here",
    "adv"
   ],
   [
    "taimaka",
    "to help",
    "v"
   ],
   [
    "hotuna",
    "pictures",
    "n"
   ],
   [
    "gani",
    "to see",
    "v"
   ]
  ],
  "grammar": {
   "title": "Babu and ba ... nan: saying that no one or nothing is there",
   "summary": "Hausa puts Babu before what does not exist (Babu wanda ya gan ni., “Nobody saw me.”) and uses Ba ta nan. to say a person is not here.",
   "body": [
    "**Babu** starts a sentence that says nothing or nobody exists: **Babu** wanda ya gan ni. (Nobody saw me.), **Babu** abin da zai taimaka. (Nothing will help.), **Babu** komai nawa anan. (There is nothing for me here.). It works like an opposite of akwai (there is).",
    "With **kowa** (anyone) babu says the place is empty: **Babu kowa** yanzu a gidan. (The house is not occupied now.). With a noun it says there is none of it: **Babu** wahala yin magana da Faransanci. (It isn't difficult to speak French.) and **Babu** buƙatar kiran suna. (There's no need for name calling.).",
    "To say a particular person is not here, use ba plus the subject pronoun plus nan: **Ba ta nan.** (She's not here.). The pronoun agrees with the person (ta for a woman, ya for a man).",
    "So the two patterns differ: babu names the missing thing after it, while ba … nan denies the presence of a named person. The word order stays subject first in both."
   ],
   "ex": [
    [
     "Babu wanda ya gan ni.",
     "Nobody saw me."
    ],
    [
     "Babu kowa yanzu a gidan.",
     "The house is not occupied now."
    ],
    [
     "Babu komai nawa anan.",
     "There is nothing for me here."
    ],
    [
     "Ba ta nan.",
     "She's not here."
    ],
    [
     "Babu abin da zai taimaka.",
     "Nothing will help."
    ],
    [
     "Babu buƙatar kiran suna.",
     "There's no need for name calling."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Nobody saw me.",
     [
      "Babu wanda ya gan ni."
     ]
    ],
    [
     "Say in Hausa: There is nothing for me here.",
     [
      "Babu komai nawa anan."
     ]
    ],
    [
     "Say in Hausa: She is not here.",
     [
      "Ba ta nan."
     ]
    ],
    [
     "Say in Hausa: Nothing will help.",
     [
      "Babu abin da zai taimaka."
     ]
    ],
    [
     "Say in Hausa: The house is not occupied now.",
     [
      "Babu kowa yanzu a gidan."
     ]
    ],
    [
     "Say in Hausa: There's no need for name calling.",
     [
      "Babu buƙatar kiran suna."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A gida",
   "lines": [
    [
     "A",
     "Akwai kowa a gidan?",
     "Is there anyone in the house?"
    ],
    [
     "B",
     "Babu kowa yanzu a gidan.",
     "There is nobody in the house now."
    ],
    [
     "A",
     "A ina ne yaro na?",
     "Where is my son?"
    ],
    [
     "B",
     "Ba ya nan.",
     "He is not here."
    ],
    [
     "A",
     "Akwai abun da zan iya taimaka da shi?",
     "Is there anything I can do to help out?"
    ],
    [
     "B",
     "Babu abin da zai taimaka.",
     "Nothing will help."
    ]
   ],
   "qs": [
    {
     "q": "Is anyone in the house now?",
     "a": [
      "No",
      "Nobody is in the house"
     ]
    },
    {
     "q": "Is the boy here?",
     "a": [
      "No",
      "He is not here"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short sentences about an empty place, such as a house or a shop. Say that nobody is there, that a person is not here, and that there is nothing you need. Use babu and ba ... nan.",
   "sub": "A good answer uses Babu at the start of at least two sentences and Ba ... nan once for a person.",
   "use": [
    "komai",
    "kowa",
    "wahala"
   ],
   "model": [
    "Babu komai nawa anan. Ba ta nan. Babu kowa yanzu a gidan. Babu wahala yin magana da Faransanci.",
    "The model uses babu for nothing and nobody and ba ta nan for one person."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: don Allah and yi haƙuri",
  "goal": "Make a request or a refusal polite with don Allah (please) and yi haƙuri (sorry).",
  "can": [
   "Start a request with Don Allah …",
   "Start an apology or refusal with Yi haƙuri, …",
   "Tell a polite request from a bare command such as Ka latsa hoton …"
  ],
  "words": [
   [
    "daina",
    "to stop",
    "v"
   ],
   [
    "hira",
    "chatter, chat",
    "n"
   ],
   [
    "sauti",
    "sound, volume",
    "n"
   ],
   [
    "talabijin",
    "television",
    "n"
   ],
   [
    "saki",
    "to free, release",
    "v"
   ],
   [
    "tsuntsayen",
    "the birds",
    "n"
   ],
   [
    "karɓar",
    "accepting",
    "v"
   ],
   [
    "katunan",
    "cards",
    "n"
   ],
   [
    "haƙuri",
    "patience, sorry",
    "n"
   ],
   [
    "latsa",
    "to press, click",
    "v"
   ],
   [
    "dabbobi",
    "animals",
    "n"
   ],
   [
    "lokaci",
    "time",
    "n"
   ]
  ],
  "grammar": {
   "title": "Politeness words: don Allah and yi haƙuri",
   "summary": "Hausa has no polite or impolite “you”, so politeness is carried by words: Don Allah a daina yin hira! means “Please stop chattering!” and Yi haƙuri, … means “Sorry, …”.",
   "body": [
    "Hausa pronouns do not change with politeness, so the polite register lives in set words. **Don Allah** (please) opens a request: **Don Allah** a daina yin hira! (Please stop chattering!), **Don Allah** saki tsuntsayen da aka kama. (Please free the captured birds.).",
    "A negative request keeps kar after don Allah: **Don Allah kar** a ƙara sauti a talabijin. (Please don't turn up the volume on the television.). The a in these requests does not name the listener.",
    "**Yi haƙuri** (sorry) opens an apology or a polite refusal: **Yi haƙuri,** ba mu karɓar katunan kuɗi. (Sorry, we don't accept credit cards.) and **Yi haƙuri,** amma ba mu da lokaci da yawa. (I'm sorry, but we don't have much time.).",
    "A bare command has no such word: Ka latsa hoton domin jin sautin dabbobi. (Click the image to hear animal's sound.). When you ask a favour from a stranger, add don Allah; use the bare command for instructions."
   ],
   "ex": [
    [
     "Don Allah a daina yin hira!",
     "Please stop chattering!"
    ],
    [
     "Don Allah kar a ƙara sauti a talabijin.",
     "Please don't turn up the volume on the television."
    ],
    [
     "Don Allah saki tsuntsayen da aka kama.",
     "Please free the captured birds."
    ],
    [
     "Yi haƙuri, ba mu karɓar katunan kuɗi.",
     "Sorry, we don't accept credit cards."
    ],
    [
     "Yi haƙuri, amma ba mu da lokaci da yawa.",
     "I'm sorry, but we don't have much time."
    ],
    [
     "Ka latsa hoton domin jin sautin dabbobi.",
     "Click the image to hear animal's sound."
    ]
   ],
   "drills": [
    [
     "Say politely to a stranger: Please stop chattering!",
     [
      "Don Allah a daina yin hira!"
     ]
    ],
    [
     "Say politely: Please don't turn up the volume on the television.",
     [
      "Don Allah kar a ƙara sauti a talabijin."
     ]
    ],
    [
     "Say politely: Please free the captured birds.",
     [
      "Don Allah saki tsuntsayen da aka kama."
     ]
    ],
    [
     "Refuse politely as a shop worker: Sorry, we don't accept credit cards.",
     [
      "Yi haƙuri, ba mu karɓar katunan kuɗi."
     ]
    ],
    [
     "Apologise and say: I'm sorry, but we don't have much time.",
     [
      "Yi haƙuri, amma ba mu da lokaci da yawa."
     ]
    ],
    [
     "Give a plain instruction with no politeness word: Click the image to hear animal's sound.",
     [
      "Ka latsa hoton domin jin sautin dabbobi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A ɗaki",
   "lines": [
    [
     "A",
     "Barka da yamma.",
     "Good evening."
    ],
    [
     "B",
     "Barka da yamma.",
     "Good evening."
    ],
    [
     "A",
     "Don Allah kar a ƙara sauti a talabijin.",
     "Please don't turn up the volume on the television."
    ],
    [
     "B",
     "Yi haƙuri.",
     "Sorry."
    ],
    [
     "A",
     "Don Allah a daina yin hira!",
     "Please stop chattering!"
    ],
    [
     "B",
     "Yi haƙuri, amma ba mu da lokaci da yawa.",
     "I'm sorry, but we don't have much time."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B not to do with the television?",
     "a": [
      "Turn up the volume",
      "Not to turn up the volume"
     ]
    },
    {
     "q": "Which word for please does A use?",
     "a": [
      "Don Allah"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a waiting room with strangers who are chatting loudly. Ask them politely to stop.",
    "criteria": [
     "Starts with Don Allah",
     "Does not use a bare command"
    ],
    "model": [
     "Don Allah a daina yin hira!",
     "Please stop chattering!"
    ],
    "evidence": [
     "Don Allah a daina yin hira!",
     "Please stop chattering!"
    ]
   },
   {
    "prompt": "Held back: you work in a shop and a customer wants to pay by card, but the shop does not accept cards. Refuse politely.",
    "criteria": [
     "Starts with Yi haƙuri",
     "States that cards are not accepted"
    ],
    "model": [
     "Yi haƙuri, ba mu karɓar katunan kuɗi.",
     "Sorry, we don't accept credit cards."
    ],
    "evidence": [
     "Yi haƙuri, ba mu karɓar katunan kuɗi.",
     "Sorry, we don't accept credit cards."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite address: yallaɓai, malama, Mista and plain sannu, yaro (register)",
  "goal": "Address a man, a woman or a child with the right form of address.",
  "can": [
   "Add yallaɓai when you speak to a man you address as sir",
   "Use malama for a woman and -ki in taimakonki",
   "Greet a child with Sannu, yaro"
  ],
  "words": [
   [
    "yallaɓai",
    "sir",
    "n"
   ],
   [
    "malama",
    "ma'am, madam",
    "n"
   ],
   [
    "Mista",
    "Mr.",
    "n"
   ],
   [
    "yaro",
    "boy, son",
    "n"
   ],
   [
    "taron",
    "the meeting",
    "n"
   ],
   [
    "karewa",
    "to end",
    "v"
   ],
   [
    "canje-canje",
    "changes, small change",
    "n"
   ],
   [
    "kiyaye",
    "to keep, spare",
    "v"
   ],
   [
    "hanyar",
    "the way, this way",
    "n"
   ],
   [
    "warke",
    "to heal, recover",
    "v"
   ],
   [
    "kusan",
    "almost",
    "adv"
   ],
   [
    "yara",
    "children, boys",
    "n"
   ]
  ],
  "grammar": {
   "title": "Forms of address: yallaɓai, malama, Mista and yaro",
   "summary": "The word you add to a sentence shows whom you are addressing: Taron ya kusan karewa, yallaɓai. (The conference is already over, sir.) and Zan iya taimakonki malama? (May I help you, ma'am?).",
   "body": [
    "Hausa pronouns carry no politeness, so the title does the work. To a man you address with respect, add **yallaɓai**: Taron ya kusan karewa, **yallaɓai.** (The conference is already over, sir.). The same word can open a request: **Yallaɓai** Ji mana, ko za ka iya kiyaye wasu canje-canje? (Excuse me sir, could you spare some change?).",
    "To a woman, use **malama**: Wannan hanyar, don Allah, **malama.** (This way, please, ma'am.). The word taimakonki carries the feminine -ki: Zan iya taimako**nki** malama? (May I help you ma'am?).",
    "A foreign title is written before the name: **Mista** Brown na da yara guda huɗu. (Mr. Brown has four children.). Barka. Zan iya magana da Mr. Jackson? uses Mr. on the phone.",
    "A child is greeted with the plain form: Sannu, **yaro.** Na yarda kana warke mai kyau. (Hello, son. I trust you're healing well.) and Sannu ku, **yara!** (Hey there, boys!). So choose the address word to match the person: yallaɓai, malama, or yaro."
   ],
   "ex": [
    [
     "Taron ya kusan karewa, yallaɓai.",
     "The conference is already over, sir."
    ],
    [
     "Wannan hanyar, don Allah, malama.",
     "This way, please, ma'am."
    ],
    [
     "Zan iya taimakonki malama?",
     "May I help you ma'am?"
    ],
    [
     "Yallaɓai Ji mana, ko za ka iya kiyaye wasu canje-canje?",
     "Excuse me sir, could you spare some change?"
    ],
    [
     "Sannu, yaro. Na yarda kana warke mai kyau.",
     "Hello, son. I trust you're healing well."
    ],
    [
     "Mista Brown na da yara guda huɗu.",
     "Mr. Brown has four children."
    ]
   ],
   "drills": [
    [
     "Tell a man you address as sir: The conference is already over, sir.",
     [
      "Taron ya kusan karewa, yallaɓai."
     ]
    ],
    [
     "Offer help politely to a woman you address as ma'am: May I help you ma'am?",
     [
      "Zan iya taimakonki malama?"
     ]
    ],
    [
     "Show a woman the way politely: This way, please, ma'am.",
     [
      "Wannan hanyar, don Allah, malama."
     ]
    ],
    [
     "Greet a boy kindly: Hello, son. I trust you're healing well.",
     [
      "Sannu, yaro. Na yarda kana warke mai kyau."
     ]
    ],
    [
     "Say: Mr. Brown has four children.",
     [
      "Mista Brown na da yara guda huɗu."
     ]
    ],
    [
     "Stop a man you do not know and ask him politely for change.",
     [
      "Yallaɓai Ji mana, ko za ka iya kiyaye wasu canje-canje?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A ofis",
   "lines": [
    [
     "A",
     "Barka da yamma, malama.",
     "Good evening, ma'am."
    ],
    [
     "B",
     "Barka da yamma.",
     "Good evening."
    ],
    [
     "A",
     "Zan iya taimakonki malama?",
     "May I help you ma'am?"
    ],
    [
     "B",
     "Barka. Zan iya magana da Mr. Jackson?",
     "Hello. Could I speak to Mr. Jackson?"
    ],
    [
     "A",
     "Wannan hanyar, don Allah, malama.",
     "This way, please, ma'am."
    ],
    [
     "B",
     "Na gode.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Whom does B want to speak to?",
     "a": [
      "Mr. Jackson"
     ]
    },
    {
     "q": "How does A address B?",
     "a": [
      "With malama",
      "As ma'am"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You tell a man you must address with respect that the conference is almost over.",
    "criteria": [
     "Ends the sentence with yallaɓai",
     "States that the conference is almost over"
    ],
    "model": [
     "Taron ya kusan karewa, yallaɓai.",
     "The conference is already over, sir."
    ],
    "evidence": [
     "Taron ya kusan karewa, yallaɓai.",
     "The conference is already over, sir."
    ]
   },
   {
    "prompt": "Held back: you offer help to a woman you do not know, addressing her respectfully.",
    "criteria": [
     "Uses malama",
     "Uses the feminine -ki in taimakonki"
    ],
    "model": [
     "Zan iya taimakonki malama?",
     "May I help you ma'am?"
    ],
    "evidence": [
     "Zan iya taimakonki malama?",
     "May I help you ma'am?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite requests to strangers: za a iya … don Allah and za ka iya (register)",
  "goal": "Ask a favour with za a iya, za ka iya or zan iya in the way the situation calls for.",
  "can": [
   "Ask Don Allah za a iya canja min zuwa wurin Mista Smith?",
   "Ask a man or a woman directly with za ka iya or za ki iya",
   "Ask permission with Zan iya magana da …?"
  ],
  "words": [
   [
    "canja",
    "to change, transfer",
    "v"
   ],
   [
    "wurin",
    "the place",
    "n"
   ],
   [
    "tashar",
    "the station",
    "n"
   ],
   [
    "jirgin",
    "the train, the plane",
    "n"
   ],
   [
    "ƙarƙashin",
    "under",
    "prep"
   ],
   [
    "kusa",
    "near",
    "adv"
   ],
   [
    "shawarar",
    "the advice",
    "n"
   ],
   [
    "kyakkyawan",
    "good, beautiful",
    "adj"
   ],
   [
    "malamin",
    "the teacher",
    "n"
   ],
   [
    "Larabci",
    "Arabic",
    "n"
   ],
   [
    "fassara",
    "to translate",
    "v"
   ],
   [
    "jimlar",
    "the sentence",
    "n"
   ],
   [
    "hannu",
    "hand",
    "n"
   ]
  ],
  "grammar": {
   "title": "Requests: za a iya, za ka iya, zan iya",
   "summary": "Hausa asks a favour with za a iya (the doer is not named), za ka or za ki iya (the doer is named) or zan iya (may I): Don Allah za a iya canja min zuwa wurin Mista Smith?",
   "body": [
    "**Za a iya** with a verb asks someone to do something without naming them. In the corpus it appears in office and street settings and usually with don Allah, either first or last: **Don Allah za a iya** canja min zuwa wurin Mista Smith? (Could you please transfer me to Mr. Smith?), **Za a iya** sa hannu a nan kawai, **don Allah**? (Could you just sign right here, please?).",
    "**Za ka iya** and **za ki iya** name the listener: ka for a man and ki for a woman. Za ka iya ba ni shawarar kyakkyawan malamin Larabci ga ɗana? (Could you recommend a good Arabic teacher for my son?), Shin ko **za ki iya** fassara min wannan jimlar? (Could you translate this sentence for me?).",
    "**Zan iya** asks for permission for yourself: Barka. **Zan iya** magana da Mr. Jackson? (Hello. Could I speak to Mr. Jackson?).",
    "So the set forms are not interchangeable. If you ask a stranger for a service, use za a iya with don Allah; if you address a person whose gender you know, use za ka iya or za ki iya."
   ],
   "ex": [
    [
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ],
    [
     "Za a iya sa hannu a nan kawai, don Allah?",
     "Could you just sign right here, please?"
    ],
    [
     "Za a iya nuna mani tashar jirgin ƙarƙashin kasa mafi kusa, don Allah?",
     "Would you show me to the nearest underground station, please?"
    ],
    [
     "Barka. Zan iya magana da Mr. Jackson?",
     "Hello. Could I speak to Mr. Jackson?"
    ],
    [
     "Za ka iya ba ni shawarar kyakkyawan malamin Larabci ga ɗana?",
     "Could you recommend a good Arabic teacher for my son?"
    ],
    [
     "Shin ko za ki iya fassara min wannan jimlar?",
     "Could you translate this sentence for me?"
    ]
   ],
   "drills": [
    [
     "Ask on the phone, politely: Could you please transfer me to Mr. Smith?",
     [
      "Don Allah za a iya canja min zuwa wurin Mista Smith?"
     ]
    ],
    [
     "Ask politely: Could you just sign right here, please?",
     [
      "Za a iya sa hannu a nan kawai, don Allah?"
     ]
    ],
    [
     "Ask a stranger politely: Would you show me to the nearest underground station, please?",
     [
      "Za a iya nuna mani tashar jirgin ƙarƙashin kasa mafi kusa, don Allah?"
     ]
    ],
    [
     "Ask permission on the phone: Hello. Could I speak to Mr. Jackson?",
     [
      "Barka. Zan iya magana da Mr. Jackson?"
     ]
    ],
    [
     "Ask a man you know: Could you recommend a good Arabic teacher for my son?",
     [
      "Za ka iya ba ni shawarar kyakkyawan malamin Larabci ga ɗana?"
     ]
    ],
    [
     "Ask a woman you know: Could you translate this sentence for me?",
     [
      "Shin ko za ki iya fassara min wannan jimlar?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A waya",
   "lines": [
    [
     "A",
     "Barka. Zan iya magana da Mr. Jackson?",
     "Hello. Could I speak to Mr. Jackson?"
    ],
    [
     "B",
     "Yi haƙuri, ba ya nan.",
     "Sorry, he is not here."
    ],
    [
     "A",
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ],
    [
     "B",
     "Za a iya sa hannu a nan kawai, don Allah?",
     "Could you just sign right here, please?"
    ],
    [
     "A",
     "Na gode.",
     "Thank you."
    ],
    [
     "B",
     "Sannu.",
     "You are welcome."
    ]
   ],
   "qs": [
    {
     "q": "Who does A first ask to speak to?",
     "a": [
      "Mr. Jackson"
     ]
    },
    {
     "q": "Where does A ask to be transferred?",
     "a": [
      "To Mr. Smith",
      "To Mista Smith"
     ]
    }
   ]
  },
  "text": {
   "title": "Wata rana a ofis",
   "kind": "Story",
   "paras": [
    [
     "Barka da yamma. Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Good evening. Could you please transfer me to Mr. Smith?"
    ],
    [
     "Yi haƙuri, amma ba mu da lokaci da yawa. Za a iya sa hannu a nan kawai, don Allah?",
     "I'm sorry, but we don't have much time. Could you just sign right here, please?"
    ],
    [
     "Za a iya nuna mani tashar jirgin ƙarƙashin kasa mafi kusa, don Allah? Na gode.",
     "Would you show me to the nearest underground station, please? Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Whom does the caller want to be transferred to?",
     "a": [
      "Mr. Smith",
      "Mista Smith"
     ]
    },
    {
     "q": "What is the caller asked to do here?",
     "a": [
      "Sign",
      "Sign here"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You call an office and ask the person who answers to transfer you to Mr. Smith. Be polite.",
    "criteria": [
     "Uses don Allah",
     "Uses the impersonal za a iya"
    ],
    "model": [
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ],
    "evidence": [
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ]
   },
   {
    "prompt": "You ask a woman you know to translate a sentence for you.",
    "criteria": [
     "Uses za ki iya (feminine)",
     "Does not use za ka iya"
    ],
    "model": [
     "Shin ko za ki iya fassara min wannan jimlar?",
     "Could you translate this sentence for me?"
    ],
    "evidence": [
     "Shin ko za ki iya fassara min wannan jimlar?",
     "Could you translate this sentence for me?"
    ]
   },
   {
    "prompt": "Held back: you ask a stranger in the street to show you the nearest underground station, politely.",
    "criteria": [
     "Uses za a iya",
     "Includes don Allah"
    ],
    "model": [
     "Za a iya nuna mani tashar jirgin ƙarƙashin kasa mafi kusa, don Allah?",
     "Would you show me to the nearest underground station, please?"
    ],
    "evidence": [
     "Za a iya nuna mani tashar jirgin ƙarƙashin kasa mafi kusa, don Allah?",
     "Would you show me to the nearest underground station, please?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Adding and concluding: baya ga, bugu da ƙari, don haka",
  "goal": "Add a point with baya ga or bugu da ƙari and conclude with don haka.",
  "can": [
   "Say Baya ga kuɗin, … (Apart from the cost, …)",
   "Add a sentence with Bugu da ƙari, …",
   "Conclude with Don haka …"
  ],
  "words": [
   [
    "baya ga",
    "apart from, in addition to",
    "phrase"
   ],
   [
    "bugu da ƙari",
    "in addition",
    "phrase"
   ],
   [
    "don haka",
    "so, therefore",
    "phrase"
   ],
   [
    "ƙwararren",
    "expert, excellent",
    "adj"
   ],
   [
    "fiyano",
    "piano",
    "n"
   ],
   [
    "lalace",
    "to break, spoil",
    "v"
   ],
   [
    "kuɗin",
    "the cost, the money",
    "n"
   ],
   [
    "kalar",
    "the colour of",
    "n"
   ],
   [
    "maɗaurin",
    "the strap of",
    "n"
   ],
   [
    "hazo",
    "fog",
    "n"
   ],
   [
    "kumburi",
    "swell",
    "n"
   ],
   [
    "nauyi",
    "heavy, weight",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adding and concluding in writing: baya ga, bugu da ƙari, don haka",
   "summary": "Hausa writing adds with Baya ga … (apart from) or Bugu da ƙari, … (in addition), and concludes with Don haka … (so).",
   "body": [
    "**Baya ga** is followed by a noun and opens the sentence: **Baya ga** kuɗin, kalar maɗaurin wuyan bai dace da ni ba. (Apart from the cost, the color of the tie doesn't suit me.) and **Baya ga** wata gawurtaccen hazo, akwai kumburi mai nauyi. (In addition to a thick fog, there was a heavy swell.).",
    "**Bugu da ƙari** begins a new sentence that adds one more fact: Shi ƙwararren makidin fiyano ne. **Bugu da ƙari,** ya iya waƙa da kuma rawa sosai. (He is an excellent piano player. In addition, he is a good singer and a very good dancer.).",
    "**Don haka** draws a conclusion from the earlier sentence: Ina da kwamfutoci guda biyu, amma duk sun lalace. **Don haka** yanzu ina amfani da 'yar uwata yayin da ba ta nan. (I have two computers, but they're both broken. So now I'm using my sister's while she's away.). It can also open a question: **Don haka** ku da Hanna kuna shirin yin aure? (So are you and Hanna planning on getting married?).",
    "In an essay add with baya ga or bugu da ƙari first, then conclude with don haka; the order shows how the points connect."
   ],
   "ex": [
    [
     "Baya ga kuɗin, kalar maɗaurin wuyan bai dace da ni ba.",
     "Apart from the cost, the color of the tie doesn't suit me."
    ],
    [
     "Baya ga wata gawurtaccen hazo, akwai kumburi mai nauyi.",
     "In addition to a thick fog, there was a heavy swell."
    ],
    [
     "Shi ƙwararren makidin fiyano ne. Bugu da ƙari, ya iya waƙa da kuma rawa sosai.",
     "He is an excellent piano player. In addition, he is a good singer and a very good dancer."
    ],
    [
     "Ina da kwamfutoci guda biyu, amma duk sun lalace. Don haka yanzu ina amfani da 'yar uwata yayin da ba ta nan.",
     "I have two computers, but they're both broken. So now I'm using my sister's while she's away."
    ],
    [
     "Don haka ku da Hanna kuna shirin yin aure?",
     "So are you and Hanna planning on getting married?"
    ]
   ],
   "drills": [
    [
     "Write the phrase that opens a sentence before a noun and means “apart from”: ___ kuɗin, kalar maɗaurin wuyan bai dace da ni ba.",
     [
      "Baya ga"
     ]
    ],
    [
     "Write the sentence-opening phrase meaning “In addition,” in: Shi ƙwararren makidin fiyano ne. ___, ya iya waƙa da kuma rawa sosai.",
     [
      "Bugu da ƙari"
     ]
    ],
    [
     "Write the phrase meaning “So” that concludes: Ina da kwamfutoci guda biyu, amma duk sun lalace. ___ yanzu ina amfani da 'yar uwata.",
     [
      "Don haka"
     ]
    ],
    [
     "Write in Hausa: Apart from the cost, the color of the tie doesn't suit me.",
     [
      "Baya ga kuɗin, kalar maɗaurin wuyan bai dace da ni ba."
     ]
    ],
    [
     "Write in Hausa: In addition to a thick fog, there was a heavy swell.",
     [
      "Baya ga wata gawurtaccen hazo, akwai kumburi mai nauyi."
     ]
    ],
    [
     "Write in Hausa: So are you and Hanna planning on getting married?",
     [
      "Don haka ku da Hanna kuna shirin yin aure?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Maɗaurin wuya",
   "lines": [
    [
     "A",
     "Nawa ne wannan maɗaurin wuyan?",
     "How much is this tie?"
    ],
    [
     "B",
     "Naira dubu biyar.",
     "Five thousand naira."
    ],
    [
     "A",
     "Baya ga kuɗin, kalar maɗaurin wuyan bai dace da ni ba.",
     "Apart from the cost, the color of the tie doesn't suit me."
    ],
    [
     "B",
     "Don haka za ka iya duba wani?",
     "So could you look at another one?"
    ],
    [
     "A",
     "Yi haƙuri, ba ni da lokaci da yawa.",
     "I'm sorry, I don't have much time."
    ],
    [
     "B",
     "To, na gode.",
     "OK, thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the tie, apart from the price?",
     "a": [
      "The colour does not suit A",
      "Its colour"
     ]
    },
    {
     "q": "How much does the tie cost?",
     "a": [
      "Five thousand naira"
     ]
    }
   ]
  },
  "text": {
   "title": "Abubuwa uku",
   "kind": "Article",
   "paras": [
    [
     "Shi ƙwararren makidin fiyano ne. Bugu da ƙari, ya iya waƙa da kuma rawa sosai.",
     "He is an excellent piano player. In addition, he is a good singer and a very good dancer."
    ],
    [
     "Baya ga kuɗin, kalar maɗaurin wuyan bai dace da ni ba. Baya ga wata gawurtaccen hazo, akwai kumburi mai nauyi.",
     "Apart from the cost, the color of the tie doesn't suit me. In addition to a thick fog, there was a heavy swell."
    ],
    [
     "Ina da kwamfutoci guda biyu, amma duk sun lalace. Don haka yanzu ina amfani da 'yar uwata yayin da ba ta nan.",
     "I have two computers, but they're both broken. So now I'm using my sister's while she's away."
    ]
   ],
   "qs": [
    {
     "q": "Which connector adds the singing and dancing?",
     "a": [
      "Bugu da ƙari",
      "In addition"
     ]
    },
    {
     "q": "Why is the writer using a sister's computer?",
     "a": [
      "Both of their own computers are broken",
      "Their computers broke"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 120–150 words about a person and a problem. Add a second fact with bugu da ƙari and draw a conclusion with don haka. Keep each sentence short and put the connector at the start.",
   "sub": "A good answer adds a fact with bugu da ƙari and ends with a conclusion introduced by Don haka.",
   "use": [
    "bugu da ƙari",
    "don haka",
    "lalace"
   ],
   "model": [
    "Yayana Bala ƙwararren makaɗin fiyano ne. Bugu da ƙari, ya iya waƙa da kuma rawa sosai. Baya ga haka, yana koya wa yaran unguwarmu kiɗa kowace Asabar. A watan gobe zai yi wasa a wani babban biki. Don haka ya roƙe ni in taimaka masa. Ina rubuta wasiƙun gayyata a kwamfuta. Yanzu kuma akwai matsala. Ina da kwamfutoci guda biyu, amma duk sun lalace. Ta farko ta faɗi ƙasa, ta biyun kuma ba ta aiki. Bugu da ƙari, mai gyara ya ce aikin zai ɗauki makonni biyu. Don haka yanzu ina amfani da ta 'yar uwata yayin da ba ta nan. Za ta dawo ranar Juma'a, kuma za ta buƙaci kwamfutarta. Saboda haka, dole ne in gama wasiƙun kafin ta dawo. Na koyi darasi daga wannan matsala. Kada mutum ya ajiye muhimmin aiki a wuri ɗaya kawai.",
    "The model adds facts with bugu da ƙari and baya ga haka, and concludes with don haka and saboda haka."
   ]
  }
 }
]);
