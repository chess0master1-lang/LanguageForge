import { advBlock } from './_adv.js';

// Swahili B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SW_4 = advBlock('sw', 56, [
 {
  "level": "A1",
  "title": "Sitaki, sipendi: saying what you do not do",
  "goal": "Say what you do not want, like, use or do, and that there is not enough of something.",
  "can": [
   "Say Sitaki … and Sipendi … about yourself",
   "Say hapendi and hatumii about a friend",
   "Say Chai haitoshi and Maziwa hayatoshi"
  ],
  "words": [
   [
    "sukari",
    "sugar",
    "n"
   ],
   [
    "maziwa",
    "milk",
    "n"
   ],
   [
    "kahawa",
    "coffee",
    "n"
   ],
   [
    "kunywa",
    "to drink",
    "v"
   ],
   [
    "kutumia",
    "to use",
    "v"
   ],
   [
    "kutosha",
    "to be enough",
    "v"
   ],
   [
    "mwanafunzi",
    "student, pupil",
    "n"
   ],
   [
    "muziki",
    "music",
    "n"
   ],
   [
    "wikendi",
    "weekend",
    "n"
   ],
   [
    "lakini",
    "but",
    "conj"
   ],
   [
    "uvuvi",
    "fishing",
    "n"
   ],
   [
    "si",
    "am not, is not, are not",
    "particle"
   ]
  ],
  "grammar": {
   "title": "The present negative: si-, ha- and the ending -i",
   "summary": "Swap the subject prefix and end the verb in -i: Sitaki kwenda shule means I do not want to go to school.",
   "body": [
    "To say **I do not …**, start the verb with **si-** and change its last **-a** to **-i**. The **-na-** of the present disappears: ninataka becomes **sitaki**, as in **Sitaki kwenda shule.**",
    "For **he** or **she**, start with **ha-**: anapenda becomes **hapendi**, anatumia becomes **hatumii**. See **Hamisi hapendi sukari.** and **Rafiki yangu hatumii sukari.**",
    "With things, **ha-** goes in front of the prefix of the noun. Tea takes **i-**, so **Chai haitoshi.** Milk takes **ya-**, so **Maziwa hayatoshi.**",
    "To say that somebody **is not** something, no verb is needed: use **si** alone, as in **Mimi si daktari.**"
   ],
   "ex": [
    [
     "Sitaki kwenda shule.",
     "I don’t want to go to school."
    ],
    [
     "Hamisi hapendi sukari.",
     "Hamisi doesn’t like sugar."
    ],
    [
     "Rafiki yangu hatumii maziwa.",
     "My friend doesn’t use milk."
    ],
    [
     "Chai haitoshi.",
     "There is not enough tea."
    ],
    [
     "Mimi si daktari.",
     "I’m not a doctor."
    ],
    [
     "Sipendi uvuvi, lakini baba yangu anapenda.",
     "I don’t like fishing, but my father does."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: I don’t want to go to school.",
     [
      "Sitaki kwenda shule.",
      "Mimi sitaki kwenda shule."
     ]
    ],
    [
     "Say in Swahili: My friend doesn’t use sugar.",
     [
      "Rafiki yangu hatumii sukari."
     ]
    ],
    [
     "Say in Swahili: There is not enough milk.",
     [
      "Maziwa hayatoshi."
     ]
    ],
    [
     "Say in Swahili: I’m not a doctor.",
     [
      "Mimi si daktari."
     ]
    ],
    [
     "Say in Swahili: I don’t work on weekends. (Begin with the verb.)",
     [
      "Sifanyi kazi wikendi.",
      "Mimi sifanyi kazi wikendi."
     ]
    ],
    [
     "Say in Swahili: There is not enough tea.",
     [
      "Chai haitoshi."
     ]
    ]
   ],
   "mistake": [
    "Sinataka kahawa.",
    "Sitaki kahawa.",
    "The negative drops -na- and ends in -i."
   ]
  },
  "dialogue": {
   "title": "Chai au kahawa?",
   "lines": [
    [
     "A",
     "Habari za asubuhi?",
     "How are you this morning?"
    ],
    [
     "B",
     "Nzuri, asante.",
     "Fine, thank you."
    ],
    [
     "A",
     "Ungependa kahawa?",
     "Would you like coffee?"
    ],
    [
     "B",
     "Hapana, asante. Sipendi kahawa. Ninataka kunywa chai.",
     "No, thank you. I don’t like coffee. I want to drink tea."
    ],
    [
     "A",
     "Na maziwa na sukari?",
     "With milk and sugar?"
    ],
    [
     "B",
     "Na maziwa, tafadhali, lakini sitaki sukari.",
     "With milk, please, but I don’t want sugar."
    ],
    [
     "A",
     "Samahani, maziwa hayatoshi.",
     "Sorry, there is not enough milk."
    ],
    [
     "B",
     "Hakuna matata.",
     "No problem."
    ]
   ],
   "qs": [
    {
     "q": "What does B want to drink?",
     "a": [
      "tea"
     ]
    },
    {
     "q": "What does B not want in it?",
     "a": [
      "sugar"
     ]
    },
    {
     "q": "What is there not enough of?",
     "a": [
      "milk"
     ]
    }
   ]
  },
  "text": {
   "title": "Hamisi na Aisha",
   "kind": "Story",
   "paras": [
    [
     "Huyu ni Hamisi. Yeye ni mwanafunzi, si mwalimu. Anatoka Mombasa.",
     "This is Hamisi. He is a student, not a teacher. He comes from Mombasa."
    ],
    [
     "Hamisi anapenda kahawa na maziwa, lakini hapendi sukari. Rafiki yake Aisha hapendi kahawa. Anataka chai.",
     "Hamisi likes coffee with milk, but he does not like sugar. His friend Aisha does not like coffee. She wants tea."
    ],
    [
     "Leo ni Jumamosi. Hamisi hafanyi kazi na haendi shuleni. Anasikiliza muziki nyumbani.",
     "Today is Saturday. Hamisi is not working and is not going to school. He is listening to music at home."
    ]
   ],
   "qs": [
    {
     "q": "Is Hamisi a teacher?",
     "a": [
      "no",
      "no, he is a student"
     ]
    },
    {
     "q": "What does Aisha want?",
     "a": [
      "tea"
     ]
    },
    {
     "q": "What is Hamisi doing on Saturday?",
     "a": [
      "listening to music",
      "he is listening to music at home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about yourself: who you are, what you like to drink or eat, and what you do not like or want.",
   "sub": "A good answer gives your name, uses si once, and has at least two negative verbs such as sipendi or sitaki.",
   "use": [
    "sukari",
    "lakini",
    "mwanafunzi"
   ],
   "model": [
    "Jina langu ni Neema. Mimi ni mwanafunzi, si mwalimu. Ninapenda chai na maziwa, lakini sipendi kahawa. Sitaki sukari. Napenda samaki na ndizi. Sifanyi kazi wikendi.",
    "Short sentences that set what Neema likes against what she does not like, with si, sipendi, sitaki and sifanyi."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Kila wiki: what people usually do",
  "goal": "Describe your week and other people’s habits with hu-.",
  "can": [
   "Say Mimi hutembea kila siku",
   "Say what people do on each day: huenda, hula, hulala",
   "Name an exception with isipokuwa"
  ],
  "words": [
   [
    "kila wiki",
    "every week",
    "phrase"
   ],
   [
    "Jumanne",
    "Tuesday",
    "n"
   ],
   [
    "Jumatano",
    "Wednesday",
    "n"
   ],
   [
    "Alhamisi",
    "Thursday",
    "n"
   ],
   [
    "Ijumaa",
    "Friday",
    "n"
   ],
   [
    "Jumapili",
    "Sunday",
    "n"
   ],
   [
    "kusali",
    "to pray",
    "v"
   ],
   [
    "kijiji",
    "village",
    "n"
   ],
   [
    "kusafiri",
    "to travel",
    "v"
   ],
   [
    "kutembea",
    "to walk",
    "v"
   ],
   [
    "kulala",
    "to sleep",
    "v"
   ],
   [
    "isipokuwa",
    "except",
    "conj"
   ],
   [
    "shamba",
    "farm, field",
    "n"
   ],
   [
    "mahindi",
    "maize",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits with hu-",
   "summary": "Put hu- in front of the verb, with no subject prefix: Mimi hutembea kila siku means I take a walk every day.",
   "body": [
    "For something that happens again and again, put **hu-** straight in front of the verb stem: **hutembea**, **hulala**, **husafiri**. See **Mimi hutembea kila siku.**",
    "**Hu-** replaces both the subject prefix and the tense, so the verb is the same for everybody: **Mimi huenda mjini kila siku isipokuwa siku ya Jumatano.** and **Wakristo huenda kanisani kila Jumapili.** Use a noun or a pronoun when the listener needs to know who.",
    "Time words often go with it: **kila siku**, **kila Ijumaa**, **siku ya Jumanne**. See **Wanafunzi hupendelea kufanya mitihani siku ya Jumanne.**",
    "Do not confuse it with **hu-** for “you do not”. There the verb ends in **-i**: **hupendi** in **Kwa nini hupendi kuvaa shati ya rangi nyeupe?** asks why you do not like something, while **hupenda** means “usually likes”."
   ],
   "ex": [
    [
     "Mimi hutembea kila siku.",
     "I take a walk every day."
    ],
    [
     "Waislamu huenda msikitini kila Ijumaa kusali.",
     "Muslims go to the mosque every Friday to pray."
    ],
    [
     "Mimi huenda mjini kila siku isipokuwa siku ya Jumatano.",
     "I go to town every day except Wednesday."
    ],
    [
     "Watu wengi husafiri vijijini kwao mwezi Desemba.",
     "Many people travel to their home villages in December."
    ],
    [
     "Wanafunzi hupendelea kufanya mitihani siku ya Jumanne.",
     "Students prefer to do exams on Tuesday."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: I take a walk every day. (Use mimi and hu-.)",
     [
      "Mimi hutembea kila siku."
     ]
    ],
    [
     "Say in Swahili: Christians go to church every Sunday.",
     [
      "Wakristo huenda kanisani kila Jumapili."
     ]
    ],
    [
     "Say in Swahili: Muslims go to the mosque every Friday to pray.",
     [
      "Waislamu huenda msikitini kila Ijumaa kusali."
     ]
    ],
    [
     "Say in Swahili: Many people travel to their home villages in December.",
     [
      "Watu wengi husafiri vijijini kwao mwezi Desemba."
     ]
    ],
    [
     "Say in Swahili: I go to town every day except Wednesday. (Use mimi and hu-.)",
     [
      "Mimi huenda mjini kila siku isipokuwa siku ya Jumatano.",
      "Mimi huenda mjini kila siku isipokuwa Jumatano."
     ]
    ]
   ],
   "mistake": [
    "Mimi nahutembea kila siku.",
    "Mimi hutembea kila siku.",
    "hu- stands alone: no subject prefix and no -na-."
   ]
  },
  "dialogue": {
   "title": "Tukutane lini?",
   "lines": [
    [
     "A",
     "Tunaweza kukutana lini tena?",
     "When can we meet again?"
    ],
    [
     "B",
     "Jumatatu?",
     "Monday?"
    ],
    [
     "A",
     "Tafuta siku nyingine! Jumatatu huwa na mambo mengi.",
     "Find another day! Mondays are always busy."
    ],
    [
     "B",
     "Sawa. Siku ya Jumatano je?",
     "OK. What about Wednesday?"
    ],
    [
     "A",
     "Jumatano mimi hucheza mpira. Alhamisi ni bora.",
     "On Wednesdays I play football. Thursday is better."
    ],
    [
     "B",
     "Mimi huenda sokoni kila Alhamisi asubuhi, lakini jioni nina muda.",
     "I go to the market every Thursday morning, but in the evening I have time."
    ],
    [
     "A",
     "Vizuri! Alhamisi jioni, basi.",
     "Good! Thursday evening, then."
    ]
   ],
   "qs": [
    {
     "q": "Why is Monday not possible?",
     "a": [
      "Mondays are always busy",
      "it is always busy"
     ]
    },
    {
     "q": "What does A do on Wednesdays?",
     "a": [
      "plays football",
      "football"
     ]
    },
    {
     "q": "When will they meet?",
     "a": [
      "Thursday evening",
      "on Thursday evening"
     ]
    }
   ]
  },
  "text": {
   "title": "Wiki ya Juma",
   "kind": "Story",
   "paras": [
    [
     "Juma hufanya kazi mjini. Jumatatu huwa na mambo mengi, kwa hiyo hutoka nyumbani saa moja asubuhi.",
     "Juma works in town. Mondays are always busy, so he leaves home at seven in the morning."
    ],
    [
     "Siku ya Jumatano hucheza mpira na marafiki zake. Kila Ijumaa yeye na Aisha huenda msikitini kusali.",
     "On Wednesdays he plays football with his friends. Every Friday he and Aisha go to the mosque to pray."
    ],
    [
     "Jumamosi familia yote huenda shambani kuvuna mahindi. Mwezi Desemba hawafanyi kazi: husafiri kijijini kwao na kukaa na bibi.",
     "On Saturday the whole family goes to the farm to harvest maize. In December they do not work: they travel to their home village and stay with Grandmother."
    ]
   ],
   "qs": [
    {
     "q": "What time does Juma leave home on Mondays?",
     "a": [
      "seven",
      "at seven in the morning",
      "7 am"
     ]
    },
    {
     "q": "Where do Juma and Aisha go every Friday?",
     "a": [
      "to the mosque",
      "the mosque"
     ]
    },
    {
     "q": "Where does the family go in December?",
     "a": [
      "to their home village",
      "the village",
      "to their village"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 sentences about your normal week: what you usually do on different days, and one day that is different.",
   "sub": "A good answer names at least three days, uses hu- verbs and has one exception with isipokuwa or lakini.",
   "use": [
    "Jumapili",
    "isipokuwa",
    "shamba"
   ],
   "model": [
    "Mimi hutoka nyumbani saa moja asubuhi. Jumatatu huwa na mambo mengi. Kila Jumatano hucheza mpira na marafiki zangu. Siku ya Ijumaa rafiki yangu Juma huenda msikitini kusali. Jumamosi mimi na baba yangu huenda kwenye shamba letu. Mimi hutembea kila siku, isipokuwa Jumapili. Siku hiyo hulala sana na kusoma kitabu.",
    "Seven sentences, one habit each, with a day in front; hu- throughout and isipokuwa for the exception."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite: invitations, thanks and goodbyes",
  "goal": "Choose between friendly and polite ways to invite, thank, excuse yourself and say goodbye, and switch between them.",
  "can": [
   "Invite a friend with Njoo, tutembee",
   "Thank an older man or an official with Asante, bwana, kwa fadhili zako",
   "Switch from informal to polite when the listener changes"
  ],
  "words": [
   [
    "Mambo vipi?",
    "How are things? (informal)",
    "phrase"
   ],
   [
    "poa",
    "cool, fine (informal)",
    "adj"
   ],
   [
    "marahaba",
    "reply to shikamoo",
    "phrase"
   ],
   [
    "fadhili",
    "kindness",
    "n"
   ],
   [
    "hisani",
    "kindness, favour",
    "n"
   ],
   [
    "safiri salama",
    "travel safely",
    "phrase"
   ],
   [
    "mazoezi",
    "exercise, training",
    "n"
   ],
   [
    "tutembee",
    "let’s walk",
    "v"
   ],
   [
    "tule",
    "let’s eat",
    "v"
   ],
   [
    "tukale",
    "(let’s go) and eat",
    "v"
   ],
   [
    "kwaheri",
    "goodbye",
    "phrase"
   ],
   [
    "wacha",
    "let, allow (informal in wacha tu-)",
    "v"
   ],
   [
    "mabibi na mabwana",
    "ladies and gentlemen",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Friendly and polite ways to invite, thank and leave",
   "summary": "Swahili has one word for “you”, so politeness sits in the words around it: Njoo, tutembee to a friend, Asante, bwana, kwa fadhili zako to an older man.",
   "body": [
    "Swahili does not have a polite word for “you”. You show respect with a title such as **bwana** or **mama**, with **tafadhali** and **samahani**, and with the greeting you choose.",
    "With friends, invitations are short. **Njoo** plus a verb with **tu-** means “come on, let’s …”: **Njoo, tutembee.** The form **wacha tu-** is colloquial: **Njoo, wacha tule kitu!**",
    "Polite thanks name the favour after **kwa**: **Asante kwa hisani yako.** Adding the title makes it warmer and more respectful: **Asante, bwana, kwa fadhili zako.** To a friend **Asante kwa kuja.** is enough.",
    "When you leave, **Tutaonana kesho!** is for people you know well. To a man you treat with respect, say **Kwaheri bwana. Safiri salama!** if he is travelling. To a whole audience, a speaker says **Mabibi na mabwana**."
   ],
   "ex": [
    [
     "Njoo, tutembee.",
     "Come on, let’s take a walk."
    ],
    [
     "Njoo, wacha tule kitu!",
     "Come on, let’s eat something! (informal)"
    ],
    [
     "Asante, bwana, kwa fadhili zako.",
     "Thank you, sir, for your kindness."
    ],
    [
     "Asante kwa hisani yako.",
     "I thank you for your courtesy."
    ],
    [
     "Kwaheri bwana. Safiri salama!",
     "Goodbye, sir. Travel safely!"
    ],
    [
     "Mabibi na mabwana, karibuni tuwe pamoja.",
     "Ladies and gentlemen, welcome, let us be together."
    ]
   ],
   "drills": [
    [
     "To a friend: Come on, let’s take a walk.",
     [
      "Njoo, tutembee."
     ]
    ],
    [
     "To an older man who helped you: Thank you, sir, for your kindness. (Use fadhili.)",
     [
      "Asante, bwana, kwa fadhili zako."
     ]
    ],
    [
     "To a friend: Let’s go and eat at the restaurant. (Use twende.)",
     [
      "Twende tukale kwenye mgahawa."
     ]
    ],
    [
     "To a man you respect who is leaving on a journey: Goodbye, sir. Travel safely!",
     [
      "Kwaheri bwana. Safiri salama!"
     ]
    ],
    [
     "Polite excuse: Sorry, but I have to go to training.",
     [
      "Samahani, lakini lazima niende kwenye mazoezi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Juma, Ali na baba yake Ali",
   "lines": [
    [
     "Juma",
     "Mambo vipi, Ali?",
     "How are things, Ali?"
    ],
    [
     "Ali",
     "Poa! Njoo, wacha tule kitu!",
     "Cool! Come on, let’s eat something!"
    ],
    [
     "Juma",
     "Samahani, lakini lazima niende kwenye mazoezi.",
     "Sorry, but I have to go to training."
    ],
    [
     "Baba",
     "Hujambo, Juma? Karibu chai.",
     "How are you, Juma? Come and have tea."
    ],
    [
     "Juma",
     "Shikamoo, bwana. Asante kwa hisani yako.",
     "My respects, sir. Thank you for your courtesy."
    ],
    [
     "Baba",
     "Marahaba. Mimi ninaenda Arusha leo.",
     "Thank you. I am going to Arusha today."
    ],
    [
     "Juma",
     "Kwaheri bwana. Safiri salama!",
     "Goodbye, sir. Travel safely!"
    ],
    [
     "Juma",
     "Ali, tutaonana kesho!",
     "Ali, see you tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "Why can’t Juma eat with Ali?",
     "a": [
      "he has to go to training",
      "training"
     ]
    },
    {
     "q": "Which greeting does Juma use with Ali’s father?",
     "a": [
      "shikamoo"
     ]
    },
    {
     "q": "Where is the father going?",
     "a": [
      "Arusha",
      "to Arusha"
     ]
    }
   ]
  },
  "text": {
   "title": "Barua mbili",
   "kind": "Letter",
   "paras": [
    [
     "Mambo vipi, Ali! Leo jioni sina kazi. Njoo, twende tukale kwenye mgahawa. Baadaye tunaweza kutembea kidogo.",
     "How are things, Ali! I have no work this evening. Come on, let’s go and eat at the restaurant. Later we can take a little walk."
    ],
    [
     "Shikamoo, Mama Neema. Asante, mama, kwa fadhili zako na kwa chakula kitamu cha jana.",
     "My respects, Mama Neema. Thank you, mother, for your kindness and for yesterday’s delicious food."
    ],
    [
     "Ningependa kuja tena Jumapili, tafadhali. Samahani, lakini Jumamosi lazima niende kwenye mazoezi.",
     "I would like to come again on Sunday, please. I am sorry, but on Saturday I have to go to training."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer suggest to Ali?",
     "a": [
      "eating at a restaurant",
      "going to the restaurant",
      "to eat at the restaurant"
     ]
    },
    {
     "q": "What does the writer thank Mama Neema for?",
     "a": [
      "her kindness and the food",
      "kindness and food"
     ]
    },
    {
     "q": "When would the writer like to visit again?",
     "a": [
      "Sunday",
      "on Sunday"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "An older man you do not know carries your heavy bag up to the hotel door. Thank him respectfully for his kindness.",
    "criteria": [
     "Uses a title such as bwana",
     "Names the kindness after kwa",
     "Does not use poa or other informal words"
    ],
    "model": [
     "Asante, bwana, kwa fadhili zako.",
     "Thank you, sir, for your kindness."
    ],
    "evidence": [
     "Asante kwa hisani yako.",
     "I thank you for your courtesy."
    ]
   },
   {
    "prompt": "Your classmate and good friend is bored at home on a sunny afternoon. Call in through the door and suggest a walk.",
    "criteria": [
     "Uses a short friendly invitation with njoo",
     "Uses a tu- verb for “let’s”",
     "Uses no title"
    ],
    "model": [
     "Njoo, tutembee.",
     "Come on, let’s take a walk."
    ],
    "evidence": [
     "Njoo, wacha tule kitu!",
     "Come on, let’s eat something!"
    ]
   },
   {
    "prompt": "At the bus station your friend’s father is about to leave on a long journey and your friend stands beside him. Say goodbye to the father, then turn to your friend and say you will meet tomorrow.",
    "criteria": [
     "Says goodbye to the father with the title bwana",
     "Wishes the father a safe journey",
     "Switches to a short informal goodbye for the friend"
    ],
    "model": [
     "Kwaheri bwana. Safiri salama! Ali, tutaonana kesho!",
     "Goodbye, sir. Travel safely! Ali, see you tomorrow!"
    ],
    "evidence": [
     "Kwaheri bwana. Safiri salama!",
     "Goodbye, sir. Travel safely!"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Laiti, bora, afadhali: regrets and unreal wishes",
  "goal": "Express regret about the past and wishes that cannot come true, with the positive and negative forms of -nge- and -ngali-.",
  "can": [
   "Say Kama ningejua, nisingekuja about a decision you regret",
   "Say Bora usingekwenda hapo to judge a past action",
   "Open a wish with laiti or afadhali"
  ],
  "words": [
   [
    "laiti",
    "if only, would that",
    "conj"
   ],
   [
    "afadhali",
    "better, preferably; rather",
    "adv"
   ],
   [
    "taabu",
    "trouble, hardship",
    "n"
   ],
   [
    "hai",
    "alive",
    "adj"
   ],
   [
    "nafasi",
    "chance; time; space",
    "n"
   ],
   [
    "kukomesha",
    "to put a stop to",
    "v"
   ],
   [
    "mwenyewe",
    "myself, yourself, himself, herself",
    "adj"
   ],
   [
    "bahati",
    "luck",
    "n"
   ],
   [
    "maombi",
    "application, requests",
    "n"
   ],
   [
    "kuchelewa",
    "to be late",
    "v"
   ],
   [
    "mamangu",
    "my mother (short for mama yangu)",
    "n"
   ],
   [
    "kudhibiti",
    "to control",
    "v"
   ],
   [
    "hamu",
    "appetite, desire",
    "n"
   ],
   [
    "kutamani",
    "to long for, wish",
    "v"
   ]
  ],
  "grammar": {
   "title": "Regrets and unreal wishes with -nge- and -ngali-",
   "summary": "The unreal marker stands in both halves: Kama ningejua, nisingekuja means If I had known, I would not have come.",
   "body": [
    "In an unreal condition the marker **-nge-** stands in **both** verbs, not only in the second as English “would” does: **Kama ningejua, ningekwenda.** The same form serves for the present and the past; the context decides, and here the English is “If I had known, I would have gone there”.",
    "The negative puts **-si-** between the subject prefix and **-nge-**: ni-si-nge-kuja gives **nisingekuja**, a-si-nge-pata gives **asingepata**. See **Kama angekaa nyumbani, asingepata taabu.** A second negative puts the negative prefix first: **Singeweza kufanya chochote.**",
    "**-ngali-** points clearly to a past that can no longer be changed: **Angalikuwa na nafasi angalikwenda.** Notice that **kama** can be left out, because the marker already says “if”. Speakers also combine the two markers: **Angalikuwa hai, mamangu angenisaidia.** (Had my mother been alive, she would have helped me.)",
    "To regret or criticise without an if-clause, put a judging word in front of a -nge- verb: **Afadhali ningeandika mwenyewe.** (I wish I had written it myself) and **Bora usingekwenda hapo.** (You ought not to have gone there). **Laiti** opens a wish that the speaker knows is not true: **Laiti ningelikuwa na nguvu ya kukomesha vyakula vya kunonesha.** In the same sense you can say **natamani**: **Natamani kujua vile ningeweza kudhibiti hamu yangu ya kula.**"
   ],
   "ex": [
    [
     "Kama ningejua, nisingekuja.",
     "If I had known, I would not have come."
    ],
    [
     "Kama angekaa nyumbani, asingepata taabu.",
     "If he had stayed at home, he would not have met with trouble."
    ],
    [
     "Angalikuwa na nafasi angalikwenda.",
     "If he had had time, he would have gone."
    ],
    [
     "Afadhali ningeandika mwenyewe.",
     "I wish I had written it myself."
    ],
    [
     "Bora usingekwenda hapo.",
     "It would have been better if you had not gone there."
    ],
    [
     "Laiti ningelikuwa na nguvu ya kukomesha vyakula vya kunonesha.",
     "I wish I had the will power to stop eating junk food."
    ]
   ],
   "drills": [
    [
     "Say in Swahili with kama and -nge-: If I had known, I would not have come.",
     [
      "Kama ningejua, nisingekuja."
     ]
    ],
    [
     "Say in Swahili with kama and -nge-: If I had known, I would have gone.",
     [
      "Kama ningejua, ningekwenda.",
      "Kama ningejua, ningeenda."
     ]
    ],
    [
     "Say in Swahili with afadhali: I wish I had written it myself.",
     [
      "Afadhali ningeandika mwenyewe."
     ]
    ],
    [
     "Say in Swahili with bora: It would have been better if you had not gone there.",
     [
      "Bora usingekwenda hapo."
     ]
    ],
    [
     "Complete with the negative -singe- form of kupata: Kama angekaa nyumbani, ___ taabu.",
     [
      "asingepata"
     ]
    ],
    [
     "Say in Swahili with -ngali- in both verbs and no kama: If he had had time, he would have gone.",
     [
      "Angalikuwa na nafasi angalikwenda."
     ]
    ]
   ],
   "mistake": [
    "Kama nilijua, nisingekuja.",
    "Kama ningejua, nisingekuja.",
    "An unreal condition needs -nge- in the if-half as well."
   ]
  },
  "dialogue": {
   "title": "Nafasi iliyopotea",
   "lines": [
    [
     "Neema",
     "Una nini, Ali?",
     "What is the matter, Ali?"
    ],
    [
     "Ali",
     "Nimepoteza nafasi nzuri ya kazi kwa sababu ya kuchelewa kutuma maombi.",
     "I have lost a good job opportunity because I was late in sending the application."
    ],
    [
     "Neema",
     "Mbona hukuniambia? Kama ningejua, ningeandika maombi hayo pamoja nawe.",
     "Why didn’t you tell me? If I had known, I would have written that application with you."
    ],
    [
     "Ali",
     "Ingekuwa bora ikiwa ungenisaidia kidogo.",
     "It would have been nice if you had helped me a little."
    ],
    [
     "Neema",
     "Na rafiki yako Juma je?",
     "And what about your friend Juma?"
    ],
    [
     "Ali",
     "Juma alisema ataniandikia, lakini bado hajafanya hivyo. Afadhali ningeandika mwenyewe.",
     "Juma said he would write it for me, but he still hasn’t done so. I wish I had written it myself."
    ],
    [
     "Neema",
     "Usijali. Siku moja utapata nafasi nyingine.",
     "Don’t worry. One day you will get another chance."
    ],
    [
     "Ali",
     "Laiti ningelikuwa na bahati kama yako!",
     "If only I had luck like yours!"
    ]
   ],
   "qs": [
    {
     "q": "Why did Ali lose the opportunity?",
     "a": [
      "he sent the application late",
      "he was late sending the application"
     ]
    },
    {
     "q": "What would Neema have done if she had known?",
     "a": [
      "written the application with him",
      "helped him write the application"
     ]
    },
    {
     "q": "What does Ali regret?",
     "a": [
      "not writing it himself",
      "that he did not write it himself"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ingawa, licha ya, pamoja na: conceding a point",
  "goal": "Set an obstacle against a result with ingawa, licha ya, pamoja na and hata hivyo, and write a balanced opinion.",
  "can": [
   "Put a full clause after ingawa and a noun after licha ya",
   "Say Pamoja na kila kitu, bado …",
   "Write a short opinion that admits difficulties before it concludes"
  ],
  "words": [
   [
    "licha ya",
    "despite",
    "prep"
   ],
   [
    "ingawaje",
    "although (variant of ingawa)",
    "conj"
   ],
   [
    "pamoja na",
    "together with; in spite of",
    "prep"
   ],
   [
    "mwangalifu",
    "careful person, careful",
    "adj"
   ],
   [
    "ujasiri",
    "courage",
    "n"
   ],
   [
    "changamoto",
    "challenge",
    "n"
   ],
   [
    "mradi",
    "project",
    "n"
   ],
   [
    "kutoroka",
    "to escape",
    "v"
   ],
   [
    "pango",
    "cave",
    "n"
   ],
   [
    "gharama",
    "cost, costs",
    "n"
   ],
   [
    "kuunga mkono",
    "to support",
    "phrase"
   ],
   [
    "uvumilivu",
    "patience, endurance",
    "n"
   ],
   [
    "matumaini",
    "hope",
    "n"
   ],
   [
    "thamani",
    "value",
    "n"
   ]
  ],
  "grammar": {
   "title": "Concession: clause after ingawa, noun after licha ya",
   "summary": "Ingawa takes a clause and licha ya takes a noun: Licha ya changamoto, mradi utaendelea means Despite the challenges, the project will continue.",
   "body": [
    "**Ingawa** (also **ingawaje**) is followed by a complete clause with its own verb: **Ingawaje ni mdogo, ni mwangalifu sana.** The concession may come second, as in **Nilizaliwa siku ya Ijumaa ingawa sikumbuki tarehe na mwaka.**",
    "**Licha ya** is followed by a noun or an infinitive, never by a tensed verb: **Licha ya changamoto, mradi utaendelea.** It belongs to news and formal writing.",
    "**Pamoja na** usually means “together with”, but before something unfavourable it means “in spite of”. **Bado** in the main clause makes the contrast clear: **Pamoja na kila kitu, bado tuliweza kutoroka kutoka kwenye pango.**",
    "**Hata hivyo** starts a new sentence and looks back at the one before it: **Ilikuwa inanyesha. Hata hivyo, walienda safari yao ya shule.** Choose it when the obstacle deserves a sentence of its own."
   ],
   "ex": [
    [
     "Ingawa alikuwa mtoto, alikuwa na ujasiri sana.",
     "Though he was a child, he was very brave."
    ],
    [
     "Ingawaje ni mdogo, ni mwangalifu sana.",
     "Although he is young, he is very careful."
    ],
    [
     "Licha ya changamoto, mradi utaendelea.",
     "Despite the challenges, the project will continue."
    ],
    [
     "Pamoja na kila kitu, bado tuliweza kutoroka kutoka kwenye pango.",
     "Despite everything, we still managed to escape from the cave."
    ],
    [
     "Ilikuwa inanyesha. Hata hivyo, walienda safari yao ya shule.",
     "It was raining. However, they still went on their school trip."
    ]
   ],
   "drills": [
    [
     "Say in Swahili with ingawaje: Although he is young, he is very careful.",
     [
      "Ingawaje ni mdogo, ni mwangalifu sana.",
      "Ingawa ni mdogo, ni mwangalifu sana."
     ]
    ],
    [
     "Say in Swahili with licha ya: Despite the challenges, the project will continue.",
     [
      "Licha ya changamoto, mradi utaendelea."
     ]
    ],
    [
     "Join with ingawa, concession first: He was a child. He was very brave. (Use ujasiri.)",
     [
      "Ingawa alikuwa mtoto, alikuwa na ujasiri sana."
     ]
    ],
    [
     "Choose licha ya or ingawa: ___ mvua kubwa, mkutano utaendelea.",
     [
      "Licha ya"
     ]
    ],
    [
     "Choose licha ya or ingawa: ___ mvua inanyesha, watoto wanacheza.",
     [
      "Ingawa"
     ]
    ]
   ],
   "mistake": [
    "Licha ya alikuwa mtoto, alikuwa na ujasiri sana.",
    "Ingawa alikuwa mtoto, alikuwa na ujasiri sana.",
    "licha ya needs a noun after it; a clause needs ingawa."
   ]
  },
  "dialogue": {
   "title": "Mradi wa kisima",
   "lines": [
    [
     "Asha",
     "Je, mradi wa kisima utaendelea?",
     "Will the well project continue?"
    ],
    [
     "Musa",
     "Licha ya changamoto, mradi utaendelea.",
     "Despite the challenges, the project will continue."
    ],
    [
     "Asha",
     "Lakini gharama zimepanda, na serikali haikutoa pesa za kutosha.",
     "But the costs have risen, and the government did not give enough money."
    ],
    [
     "Musa",
     "Ni kweli. Hata hivyo, watu wengi wanataka kuunga mkono kazi hii.",
     "That is true. However, many people want to support this work."
    ],
    [
     "Asha",
     "Na kiongozi wetu mpya? Ni kijana sana.",
     "And our new leader? He is very young."
    ],
    [
     "Musa",
     "Ingawaje ni mdogo, ni mwangalifu sana.",
     "Although he is young, he is very careful."
    ],
    [
     "Asha",
     "Basi, pamoja na wasiwasi wangu, nitakuja kwenye mkutano.",
     "Well then, in spite of my worries, I will come to the meeting."
    ]
   ],
   "qs": [
    {
     "q": "What two problems does Asha mention first?",
     "a": [
      "rising costs and not enough government money",
      "costs have risen and the government did not give enough money"
     ]
    },
    {
     "q": "How does Musa describe the new leader?",
     "a": [
      "young but very careful",
      "careful"
     ]
    },
    {
     "q": "What will Asha do in spite of her worries?",
     "a": [
      "come to the meeting",
      "go to the meeting"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 70–100 words about a local project, real or invented, that had problems but was worth doing. Admit the difficulties and then give your opinion.",
   "sub": "A good answer uses ingawa with a clause, licha ya with a noun and hata hivyo between sentences, and ends with a clear opinion.",
   "use": [
    "licha ya",
    "changamoto",
    "matumaini"
   ],
   "model": [
    "Mwaka jana watu wa kijiji chetu walianza mradi wa maji. Ingawa wakulima wengi walitaka kuunga mkono mradi huo, serikali haikutoa pesa za kutosha. Licha ya changamoto hiyo, watu walifanya kazi kwa bidii na uvumilivu. Hata hivyo, gharama ziliongezeka, na mradi ulichelewa kwa miezi mitatu. Pamoja na hayo, leo kila familia ina maji safi karibu na nyumba. Kwa maoni yangu, kazi hii ilikuwa ngumu lakini yenye thamani kubwa. Ingawa tuna mengi ya kufanya, nina matumaini kwamba vijiji vingine vinaweza kufanya hivyo pia.",
    "Each difficulty is admitted with a different connector (ingawa + clause, licha ya + noun, hata hivyo, pamoja na hayo) before the opinion is stated."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kutokana na, kusababisha: cause and effect",
  "goal": "Explain why things happen across several sentences, and turn actions into noun phrases with ku-.",
  "can": [
   "Say what something results from: hutokana na, yalitokana na",
   "Say what something causes: kulisababisha",
   "Use an infinitive as a subject: Kukosa mazoezi kunaweza …"
  ],
  "words": [
   [
    "kutokana na",
    "to result from; because of",
    "phrase"
   ],
   [
    "kusababisha",
    "to cause",
    "v"
   ],
   [
    "usingizi",
    "sleep",
    "n"
   ],
   [
    "ukosefu",
    "lack",
    "n"
   ],
   [
    "uwezo",
    "ability",
    "n"
   ],
   [
    "bidii",
    "effort, diligence",
    "n"
   ],
   [
    "ulisitishwa",
    "was called off (m- class subject)",
    "v"
   ],
   [
    "mafuriko",
    "floods",
    "n"
   ],
   [
    "kudhuru",
    "to harm",
    "v"
   ],
   [
    "kupanda na kushuka",
    "rise and fall",
    "phrase"
   ],
   [
    "dharura ya kifedha",
    "financial emergency",
    "phrase"
   ],
   [
    "kuharibu",
    "to destroy, damage",
    "v"
   ],
   [
    "kuzuia",
    "to prevent, block",
    "v"
   ],
   [
    "mazao",
    "crops",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: -tokana na and -sababisha",
   "summary": "The effect takes -tokana na, the cause takes -sababisha: Mafanikio yake yalitokana na uwezo na bidii means His success came from ability and hard work.",
   "body": [
    "There are two directions. Start from the **effect** with **-tokana na**, “result from”: **Katika hali nyingi, ajali za gari hutokana na ukosefu wa usingizi.** Start from the **cause** with **-sababisha**: **Kupanda na kushuka kwa bei kulisababisha dharura ya kifedha.**",
    "An infinitive can be the subject of a sentence, and then the verb takes **ku-**: **Kukosa mazoezi kunaweza kudhuru afya yako.** The same happens with **kupanda na kushuka … kulisababisha**. This lets you pack a whole event into one noun phrase.",
    "Before a noun, use **kwa sababu ya** or **kutokana na**: **Mkutano wa kukimbia ulisitishwa kwa sababu ya mvua kubwa.** Before a new clause that gives the consequence, use **kwa hivyo**: **Nilikuwa na maumivu ya kichwa, kwa hivyo sikuweza kufanya hivyo.**",
    "**Hadi** with a **-ka-** verb shows how far something went: **Mvua ilinyesha zaidi hadi mafuriko yakatokea.** The rain went on until floods were the result."
   ],
   "ex": [
    [
     "Katika hali nyingi, ajali za gari hutokana na ukosefu wa usingizi.",
     "In most cases, car accidents result from lack of sleep."
    ],
    [
     "Mafanikio yake yalitokana na uwezo na bidii.",
     "He owed his success to both ability and industry."
    ],
    [
     "Kupanda na kushuka kwa bei kulisababisha dharura ya kifedha.",
     "The rise and fall of prices caused a financial crisis."
    ],
    [
     "Kukosa mazoezi kunaweza kudhuru afya yako.",
     "Lack of exercise may harm your health."
    ],
    [
     "Mkutano wa kukimbia ulisitishwa kwa sababu ya mvua kubwa.",
     "The track meet was called off on account of the heavy rain."
    ],
    [
     "Mvua ilinyesha zaidi hadi mafuriko yakatokea.",
     "It rained even more, until floods occurred."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: His success came from ability and hard work. (Use -tokana na.)",
     [
      "Mafanikio yake yalitokana na uwezo na bidii."
     ]
    ],
    [
     "Say in Swahili: Lack of exercise may harm your health. (Begin with kukosa.)",
     [
      "Kukosa mazoezi kunaweza kudhuru afya yako."
     ]
    ],
    [
     "Complete with the past of kusababisha: Kupanda na kushuka kwa bei ___ dharura ya kifedha.",
     [
      "kulisababisha"
     ]
    ],
    [
     "Say in Swahili: It rained even more, until floods occurred.",
     [
      "Mvua ilinyesha zaidi hadi mafuriko yakatokea."
     ]
    ],
    [
     "Complete with “because of”: Mkutano wa kukimbia ulisitishwa ___ mvua kubwa.",
     [
      "kwa sababu ya",
      "kutokana na"
     ]
    ]
   ],
   "mistake": [
    "Kukosa mazoezi anaweza kudhuru afya yako.",
    "Kukosa mazoezi kunaweza kudhuru afya yako.",
    "When the subject is an infinitive, the verb takes ku-."
   ]
  },
  "dialogue": {
   "title": "Kwa nini daraja limefungwa?",
   "lines": [
    [
     "Dereva",
     "Samahani, kwa nini barabara imefungwa?",
     "Excuse me, why is the road closed?"
    ],
    [
     "Polisi",
     "Mvua ilinyesha zaidi hadi mafuriko yakatokea.",
     "It rained even more, until floods occurred."
    ],
    [
     "Dereva",
     "Je, daraja ni salama?",
     "Is the bridge safe?"
    ],
    [
     "Polisi",
     "Hapana. Maji yalikuwa na nguvu ya kuharibu sehemu moja ya daraja.",
     "No. The water had the strength to damage one part of the bridge."
    ],
    [
     "Dereva",
     "Na ajali ile ilitokana na mvua pia?",
     "And did that accident result from the rain too?"
    ],
    [
     "Polisi",
     "La. Katika hali nyingi, ajali za gari hutokana na ukosefu wa usingizi.",
     "No. In most cases, car accidents result from lack of sleep."
    ],
    [
     "Dereva",
     "Asante. Kwa hivyo ni bora kulala kidogo kabla ya kuendelea na safari.",
     "Thank you. So it is better to sleep a little before going on with the journey."
    ]
   ],
   "qs": [
    {
     "q": "What happened after the heavy rain?",
     "a": [
      "floods",
      "there were floods"
     ]
    },
    {
     "q": "According to the officer, what do most car accidents result from?",
     "a": [
      "lack of sleep"
     ]
    },
    {
     "q": "What does the driver decide is better before going on?",
     "a": [
      "to sleep a little",
      "sleep a little",
      "sleep"
     ]
    }
   ]
  },
  "text": {
   "title": "Mvua, miti na mazao",
   "kind": "Article",
   "paras": [
    [
     "Katika vijiji vingi, mafuriko hutokea kila mwaka. Watu wengi wanadhani kwamba mafuriko hayo hutokana na mvua kubwa tu.",
     "In many villages, floods happen every year. Many people think that these floods result only from heavy rain."
    ],
    [
     "Hata hivyo, kuna sababu nyingine. Kukata miti mingi kunaweza kusababisha ardhi kupoteza nguvu ya kuzuia maji. Kwa hivyo maji huharibu mazao, barabara na nyumba.",
     "However, there is another cause. Cutting down many trees can cause the land to lose its strength to hold back water. So the water destroys crops, roads and houses."
    ],
    [
     "Ukosefu wa mazao husababisha bei za chakula kupanda. Kupanda miti ni kazi ya polepole, lakini kunaweza kusaidia kuzuia matatizo haya.",
     "A lack of crops causes food prices to rise. Planting trees is slow work, but it can help to prevent these problems."
    ]
   ],
   "qs": [
    {
     "q": "What do many people think is the only cause of the floods?",
     "a": [
      "heavy rain",
      "rain"
     ]
    },
    {
     "q": "What other cause does the writer give?",
     "a": [
      "cutting down trees",
      "cutting many trees"
     ]
    },
    {
     "q": "What happens to food prices when there are few crops?",
     "a": [
      "they rise",
      "they go up"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ndiye, ndilo, ndipo: saying exactly which one",
  "goal": "Single out one person, thing or place with ndi- and the right class ending.",
  "can": [
   "Say Simba ndiye mfalme wa msitu",
   "Match ndiye, ndio, ndilo, ndivyo and ndipo to the noun",
   "Correct somebody by stressing the right answer"
  ],
  "words": [
   [
    "ndiye",
    "is the very one (person, animal)",
    "particle"
   ],
   [
    "ndilo",
    "is the very one (ji- class)",
    "particle"
   ],
   [
    "ndivyo",
    "are the very ones (vi- class); that is how",
    "particle"
   ],
   [
    "ndipo",
    "is the very place or moment",
    "particle"
   ],
   [
    "ziwa",
    "lake",
    "n"
   ],
   [
    "bara",
    "continent",
    "n"
   ],
   [
    "msitu",
    "forest",
    "n"
   ],
   [
    "mfalme",
    "king",
    "n"
   ],
   [
    "wali",
    "cooked rice",
    "n"
   ],
   [
    "maharage",
    "beans",
    "n"
   ],
   [
    "pendwa",
    "favourite, loved",
    "adj"
   ],
   [
    "chanzo",
    "source",
    "n"
   ],
   [
    "mji mkuu",
    "capital city",
    "n"
   ],
   [
    "mshindi",
    "winner",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis with ndi- and the class ending",
   "summary": "Ndi- plus a class ending means “is the very one”: Ziwa Victoria ndilo ziwa kubwa zaidi barani Afrika.",
   "body": [
    "Plain **ni** only links two nouns. **Ndi-** adds “this one and no other”, where English uses stress or “it is … that”. People and animals take **ndiye**: **Simba ndiye mfalme wa msitu.**",
    "The ending follows the class of the noun in front. **Mlima** takes **ndio**: **Mlima Kilimanjaro ndio mlima mrefu zaidi barani Afrika.** **Ziwa** takes **ndilo**: **Ziwa Victoria ndilo ziwa kubwa zaidi barani Afrika.** **Vyakula** takes **ndivyo**: **Wali na maharage ndivyo vyakula pendwa zaidi nchini Tanzania.**",
    "A place takes **ndipo**, and the verb after it carries **-po-** as well: **Nchini Uganda ndipo kinapopatikana chanzo cha mto Nile.** Literally: in Uganda, that is where the source of the Nile is found.",
    "**Ndivyo** also refers to manner: **Hivyo ndivyo ninavyofikiri pia!** The verb answers with **-vyo-**. Ndi- is natural with superlatives, because only one thing can be the biggest."
   ],
   "ex": [
    [
     "Simba ndiye mfalme wa msitu.",
     "The lion is the king of the jungle."
    ],
    [
     "Mlima Kilimanjaro ndio mlima mrefu zaidi barani Afrika.",
     "Mount Kilimanjaro is the highest mountain in Africa."
    ],
    [
     "Ziwa Victoria ndilo ziwa kubwa zaidi barani Afrika.",
     "Lake Victoria is the largest lake in Africa."
    ],
    [
     "Wali na maharage ndivyo vyakula pendwa zaidi nchini Tanzania.",
     "Rice and beans are the favourite foods in Tanzania."
    ],
    [
     "Nchini Uganda ndipo kinapopatikana chanzo cha mto Nile.",
     "It is in Uganda that the source of the River Nile is found."
    ],
    [
     "Hivyo ndivyo ninavyofikiri pia!",
     "That’s what I think, too."
    ]
   ],
   "drills": [
    [
     "Say in Swahili with ndi-: The lion is the king of the forest.",
     [
      "Simba ndiye mfalme wa msitu."
     ]
    ],
    [
     "Complete with the right ndi- form: Ziwa Victoria ___ ziwa kubwa zaidi barani Afrika.",
     [
      "ndilo"
     ]
    ],
    [
     "Complete with the right ndi- form: Nchini Uganda ___ kinapopatikana chanzo cha mto Nile.",
     [
      "ndipo"
     ]
    ],
    [
     "Complete with the right ndi- form: Wali na maharage ___ vyakula pendwa zaidi nchini Tanzania.",
     [
      "ndivyo"
     ]
    ],
    [
     "Say in Swahili: That’s what I think, too. (Begin with hivyo.)",
     [
      "Hivyo ndivyo ninavyofikiri pia!"
     ]
    ]
   ],
   "mistake": [
    "Ziwa Victoria ndiye ziwa kubwa zaidi barani Afrika.",
    "Ziwa Victoria ndilo ziwa kubwa zaidi barani Afrika.",
    "ndiye is for people and animals; ziwa needs the ji- class form ndilo."
   ]
  },
  "dialogue": {
   "title": "Maswali darasani",
   "lines": [
    [
     "Mwalimu",
     "Mlima mrefu zaidi barani Afrika ni upi?",
     "Which is the highest mountain in Africa?"
    ],
    [
     "Neema",
     "Mlima Kilimanjaro ndio mlima mrefu zaidi barani Afrika.",
     "Mount Kilimanjaro is the highest mountain in Africa."
    ],
    [
     "Mwalimu",
     "Vizuri! Na mji mkuu wa Uganda?",
     "Good! And the capital of Uganda?"
    ],
    [
     "Juma",
     "Kampala ni mji mkuu wa Uganda.",
     "Kampala is the capital of Uganda."
    ],
    [
     "Mwalimu",
     "Chanzo cha mto Nile kinapatikana Kenya, sivyo?",
     "The source of the River Nile is found in Kenya, isn’t it?"
    ],
    [
     "Juma",
     "Hapana. Nchini Uganda ndipo kinapopatikana chanzo cha mto Nile.",
     "No. It is in Uganda that the source of the River Nile is found."
    ],
    [
     "Neema",
     "Hivyo ndivyo ninavyofikiri pia!",
     "That’s what I think, too!"
    ],
    [
     "Mwalimu",
     "Sawa. Leo Juma ndiye mshindi!",
     "Right. Today Juma is the winner!"
    ]
   ],
   "qs": [
    {
     "q": "Which country does Juma give as the place of the Nile’s source?",
     "a": [
      "Uganda"
     ]
    },
    {
     "q": "Who does the teacher name as the winner?",
     "a": [
      "Juma"
     ]
    },
    {
     "q": "Does Neema agree with Juma?",
     "a": [
      "yes",
      "yes, she thinks so too"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Si … bali: persuading with contrast",
  "goal": "Build persuasive statements by denying one idea and replacing it with another, and recognise the same shape in maxims.",
  "can": [
   "Correct an idea with si … bali …",
   "Add a second quality with si … tu, lakini … pia",
   "Use bila to show that one thing is empty without another"
  ],
  "words": [
   [
    "bali",
    "but rather, but instead",
    "conj"
   ],
   [
    "vurugu",
    "violence, disorder",
    "n"
   ],
   [
    "uwepo",
    "presence",
    "n"
   ],
   [
    "haki",
    "justice; right",
    "n"
   ],
   [
    "mwaminifu",
    "faithful, honest",
    "adj"
   ],
   [
    "dhamiri",
    "conscience",
    "n"
   ],
   [
    "uharibifu",
    "destruction, ruin",
    "n"
   ],
   [
    "ladha",
    "taste, flavour",
    "n"
   ],
   [
    "maarifa",
    "knowledge",
    "n"
   ],
   [
    "baraka",
    "blessing, blessings",
    "n"
   ],
   [
    "kutambua",
    "to recognise, realise",
    "v"
   ],
   [
    "umoja",
    "unity",
    "n"
   ],
   [
    "ahadi",
    "promise",
    "n"
   ],
   [
    "deni",
    "debt",
    "n"
   ]
  ],
  "grammar": {
   "title": "Persuasive contrast: si … bali and bila",
   "summary": "Deny first, then replace: Amani sio ukosefu wa vurugu bali uwepo wa haki.",
   "body": [
    "**Bali** is stronger than **lakini**. It follows a negative and puts the right idea in the place of the wrong one: **Amani sio ukosefu wa vurugu bali uwepo wa haki.** Peace is **not** this **but** that. After a positive statement use lakini, not bali.",
    "To add instead of replace, put **tu** after the first quality and **pia** after the second: **Yeye si mwenye fadhili tu, lakini mwaminifu pia.** The first idea stays true and the second goes beyond it.",
    "**Bila** (without) makes short, memorable claims, because it shows what is lost: **Furaha haina ladha bila huzuni.** and **Sayansi bila dhamiri ni uharibifu wa roho tu.** Speakers like to end on such a sentence.",
    "A delayed admission is persuasive too: **Sio hadi tupoteze afya zetu ndio tutambue baraka zake.** The negative opening **sio hadi** holds back the point until the end."
   ],
   "ex": [
    [
     "Amani sio ukosefu wa vurugu bali uwepo wa haki.",
     "Peace is not the absence of violence but the presence of justice."
    ],
    [
     "Yeye si mwenye fadhili tu, lakini mwaminifu pia.",
     "He is not just kind, but honest too."
    ],
    [
     "Furaha haina ladha bila huzuni.",
     "Happiness has no taste without sadness."
    ],
    [
     "Sayansi bila dhamiri ni uharibifu wa roho tu.",
     "Science without conscience is only the ruin of the soul."
    ],
    [
     "Maarifa bila akili hayatakufikisha popote.",
     "Knowledge without common sense will lead you nowhere."
    ],
    [
     "Sio hadi tupoteze afya zetu ndio tutambue baraka zake.",
     "It is not until we lose our health that we recognise its blessing."
    ]
   ],
   "drills": [
    [
     "Say in Swahili with bali: Peace is not the absence of violence but the presence of justice.",
     [
      "Amani sio ukosefu wa vurugu bali uwepo wa haki.",
      "Amani si ukosefu wa vurugu bali uwepo wa haki."
     ]
    ],
    [
     "Say in Swahili with tu … pia: He is not just kind, but honest too.",
     [
      "Yeye si mwenye fadhili tu, lakini mwaminifu pia.",
      "Yeye si mwenye fadhili tu, bali mwaminifu pia."
     ]
    ],
    [
     "Say in Swahili: Happiness has no taste without sadness.",
     [
      "Furaha haina ladha bila huzuni."
     ]
    ],
    [
     "Say in Swahili: Knowledge without common sense will lead you nowhere.",
     [
      "Maarifa bila akili hayatakufikisha popote."
     ]
    ],
    [
     "Say the saying in Swahili: A promise is a debt.",
     [
      "Ahadi ni deni."
     ]
    ]
   ],
   "mistake": [
    "Amani ni nzuri bali ni ngumu.",
    "Amani ni nzuri lakini ni ngumu.",
    "bali needs a negative before it; after a positive statement use lakini."
   ]
  },
  "dialogue": {
   "title": "Kabla ya hotuba",
   "lines": [
    [
     "Asha",
     "Hotuba yangu inaanza hivi: “Tunataka amani.” Unafikiri nini?",
     "My speech begins like this: “We want peace.” What do you think?"
    ],
    [
     "Musa",
     "Ni nzuri, lakini haina nguvu. Amani ni nini?",
     "It is good, but it has no force. What is peace?"
    ],
    [
     "Asha",
     "Amani sio ukosefu wa vurugu bali uwepo wa haki.",
     "Peace is not the absence of violence but the presence of justice."
    ],
    [
     "Musa",
     "Vizuri sana! Na kuhusu viongozi wetu?",
     "Very good! And about our leaders?"
    ],
    [
     "Asha",
     "Tunahitaji viongozi ambao si hodari tu, lakini waaminifu pia.",
     "We need leaders who are not only capable, but honest too."
    ],
    [
     "Musa",
     "Na ahadi zao?",
     "And their promises?"
    ],
    [
     "Asha",
     "Ahadi ni deni.",
     "A promise is a debt."
    ],
    [
     "Musa",
     "Hayo ndiyo maneno ya mwisho ya hotuba yako!",
     "Those are the last words of your speech!"
    ]
   ],
   "qs": [
    {
     "q": "What does Musa find weak in the first version?",
     "a": [
      "it has no force",
      "no force"
     ]
    },
    {
     "q": "What two qualities should leaders have?",
     "a": [
      "capable and honest",
      "ability and honesty"
     ]
    },
    {
     "q": "Which saying will end the speech?",
     "a": [
      "Ahadi ni deni",
      "a promise is a debt"
     ]
    }
   ]
  },
  "text": {
   "title": "Hotuba ya Asha",
   "kind": "Opinion",
   "paras": [
    [
     "Ndugu zangu, hatuko hapa kupigana bali kuzungumza. Amani sio ukosefu wa vurugu bali uwepo wa haki.",
     "My brothers and sisters, we are not here to fight but to talk. Peace is not the absence of violence but the presence of justice."
    ],
    [
     "Umoja si neno tu; ni kazi ya kila siku. Umoja bila haki hauna ladha, na haki bila umoja haina nguvu.",
     "Unity is not just a word; it is everyday work. Unity without justice has no taste, and justice without unity has no strength."
    ],
    [
     "Viongozi wetu walitoa ahadi nyingi kabla ya uchaguzi. Sisi hatutaki maneno mapya, bali tunataka kazi ianze. Ahadi ni deni.",
     "Our leaders made many promises before the election. We do not want new words; rather, we want the work to begin. A promise is a debt."
    ]
   ],
   "qs": [
    {
     "q": "According to Asha, why are the people gathered?",
     "a": [
      "to talk, not to fight",
      "to talk"
     ]
    },
    {
     "q": "What does justice lack without unity?",
     "a": [
      "strength",
      "it has no strength"
     ]
    },
    {
     "q": "When did the leaders make their promises?",
     "a": [
      "before the election"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Malalamiko rasmi: a formal complaint that gets an answer",
  "goal": "Write a formal letter of complaint that states the facts, the loss and the remedy you ask for.",
  "can": [
   "Open with Nataka kuweka malalamiko rasmi or a fuller written form",
   "Refer to a letter by its date: barua yako ya tarehe …",
   "Close with Ninakushukuru mapema kwa msaada wako"
  ],
  "words": [
   [
    "malalamiko",
    "complaint, complaints",
    "n"
   ],
   [
    "rasmi",
    "official, formal",
    "adj"
   ],
   [
    "tarehe",
    "date",
    "n"
   ],
   [
    "mapema",
    "early; in advance",
    "adv"
   ],
   [
    "kujibu",
    "to answer",
    "v"
   ],
   [
    "ombi",
    "request",
    "n"
   ],
   [
    "kuharibika",
    "to break down, be spoiled",
    "v"
   ],
   [
    "meneja",
    "manager",
    "n"
   ],
   [
    "kutazamia",
    "to look forward to",
    "v"
   ],
   [
    "malipo",
    "payment",
    "n"
   ],
   [
    "nakala",
    "copy",
    "n"
   ],
   [
    "maelezo",
    "explanation, details",
    "n"
   ],
   [
    "mteja",
    "customer, client",
    "n"
   ],
   [
    "pesa taslimu",
    "cash",
    "n"
   ],
   [
    "sampuli",
    "sample",
    "n"
   ]
  ],
  "grammar": {
   "title": "The moves of a formal complaint",
   "summary": "Name the purpose first, as in Nataka kuweka malalamiko rasmi, and thank in advance at the end.",
   "body": [
    "A formal letter names its purpose at once: **Nataka kuweka malalamiko rasmi.** In speech at a counter this is already firm. If you answer a letter, identify it by date: **Asante kwa barua yako ya tarehe saba Januari.**",
    "State facts without blaming a person. A verb in **-ika** describes what went wrong and leaves out who did it: **Gari limeharibika.** Compare kuharibu, to damage something, with **kuharibika**, to break down. Keep the agreement correct in writing: gari takes li-, as in gari limeharibika, not imeharibika.",
    "Link the parts of the correspondence with nouns: **Walinitumia sampuli katika kujibu ombi langu.** Here **katika kujibu** (in answer to) and **ombi** (request) replace a whole clause.",
    "End with what you expect and with thanks. **Tunatazamia kupokea nukuu yako kwa barua ya kurudi.** states the expectation, and **Ninakushukuru mapema kwa msaada wako.** makes it courteous. To a company write **-wa-** and **wenu**: ninawashukuru, msaada wenu."
   ],
   "ex": [
    [
     "Nataka kuweka malalamiko rasmi.",
     "I want to lodge a formal complaint."
    ],
    [
     "Asante kwa barua yako ya tarehe saba Januari.",
     "Thank you for your letter of the seventh of January."
    ],
    [
     "Gari limeharibika.",
     "The car is out of order."
    ],
    [
     "Walinitumia sampuli katika kujibu ombi langu.",
     "They sent me a sample in answer to my request."
    ],
    [
     "Malipo yanaweza kufanywa na kadi ya mkopo au pesa taslimu.",
     "Payment can be made by credit card or in cash."
    ],
    [
     "Ninakushukuru mapema kwa msaada wako.",
     "I thank you in advance for your assistance."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: I want to lodge a formal complaint.",
     [
      "Nataka kuweka malalamiko rasmi.",
      "Ninataka kuweka malalamiko rasmi."
     ]
    ],
    [
     "Say in Swahili, to one person: I thank you in advance for your assistance.",
     [
      "Ninakushukuru mapema kwa msaada wako.",
      "Nakushukuru mapema kwa msaada wako."
     ]
    ],
    [
     "Say in Swahili: Thank you for your letter of the seventh of January.",
     [
      "Asante kwa barua yako ya tarehe saba Januari."
     ]
    ],
    [
     "Say in Swahili: They sent me a sample in answer to my request.",
     [
      "Walinitumia sampuli katika kujibu ombi langu."
     ]
    ],
    [
     "Choose kuharibu or kuharibika for a car that breaks down by itself:",
     [
      "kuharibika"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kwenye ofisi ya huduma",
   "lines": [
    [
     "Karani",
     "Habari za asubuhi. Naweza kukusaidia?",
     "Good morning. Can I help you?"
    ],
    [
     "Mteja",
     "Nzuri, asante. Nataka kuweka malalamiko rasmi.",
     "Fine, thank you. I want to lodge a formal complaint."
    ],
    [
     "Karani",
     "Samahani sana. Tatizo ni nini?",
     "I am very sorry. What is the problem?"
    ],
    [
     "Mteja",
     "Gari mlilonipa liliharibika wakati wa safari.",
     "The car you gave me broke down during the journey."
    ],
    [
     "Karani",
     "Je, ulilipa kwa kadi au kwa pesa taslimu?",
     "Did you pay by card or in cash?"
    ],
    [
     "Mteja",
     "Kwa pesa taslimu. Hii ni nakala ya malipo.",
     "In cash. This is a copy of the payment."
    ],
    [
     "Karani",
     "Asante. Meneja anaweza kujibu ombi lako kabla ya Ijumaa.",
     "Thank you. The manager can answer your request before Friday."
    ],
    [
     "Mteja",
     "Vizuri. Ninakushukuru mapema kwa msaada wako.",
     "Good. I thank you in advance for your assistance."
    ]
   ],
   "qs": [
    {
     "q": "What is the complaint about?",
     "a": [
      "a car that broke down",
      "the car broke down"
     ]
    },
    {
     "q": "How did the customer pay?",
     "a": [
      "in cash",
      "cash"
     ]
    },
    {
     "q": "By when can the manager answer?",
     "a": [
      "before Friday",
      "Friday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal letter of complaint of 100–130 words to a company that rented you a car. Say what happened, what it cost you and what you want the company to do.",
   "sub": "A good answer has a subject line, gives dates and facts in order, asks for one clear remedy, sets a time for the reply and thanks the reader in advance.",
   "use": [
    "malalamiko",
    "nakala",
    "malipo"
   ],
   "model": [
    "YAH: MALALAMIKO KUHUSU GARI. Ndugu Meneja, ninaandika barua hii ili kuweka malalamiko rasmi kuhusu gari ambalo kampuni yenu ilinipa tarehe saba Januari. Gari hilo liliharibika wakati wa safari, siku ya kwanza. Nilipiga simu ofisini mara tatu, lakini hakuna mtu aliyenisaidia. Kwa hiyo familia yangu ilisubiri barabarani kwa saa nne, na nililipa shilingi elfu hamsini kwa ajili ya teksi. Naomba kampuni yenu irudishe malipo ya siku hiyo pamoja na gharama za teksi. Aidha, ningependa kupata maelezo rasmi kuhusu sababu za tatizo hili. Nimeambatisha nakala ya malipo na picha za gari. Natazamia kupokea jibu lenu kabla ya mwisho wa mwezi huu. Ninawashukuru mapema kwa msaada wenu. Wako mtiifu, Neema Juma.",
    "Subject line, facts in time order, the loss in figures, one clear remedy, a deadline and courteous thanks; the company is addressed throughout as yenu, lenu and wenu."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Asilimia na mwenendo: describing data and trends",
  "goal": "Describe rises, falls and shares precisely, keeping the size of a change apart from its end point.",
  "can": [
   "Say ilipungua kwa asilimia mbili for the size of a change",
   "Say lilishuka hadi nyuzi tano for the end point",
   "Describe a share: asilimia kumi na nane ya …"
  ],
  "words": [
   [
    "asilimia",
    "per cent",
    "n"
   ],
   [
    "kupungua",
    "to decrease",
    "v"
   ],
   [
    "kuongezeka",
    "to increase",
    "v"
   ],
   [
    "kuzidi",
    "to exceed; to do more and more",
    "v"
   ],
   [
    "nyuzi",
    "degrees (temperature)",
    "n"
   ],
   [
    "sifuri",
    "zero",
    "n"
   ],
   [
    "mauzo",
    "sales",
    "n"
   ],
   [
    "soko la hisa",
    "stock market",
    "n"
   ],
   [
    "ajira",
    "employment",
    "n"
   ],
   [
    "uhalifu",
    "crime",
    "n"
   ],
   [
    "mwenendo",
    "trend; conduct",
    "n"
   ],
   [
    "idadi",
    "number, quantity",
    "n"
   ],
   [
    "wastani",
    "average",
    "n"
   ],
   [
    "theluthi",
    "a third",
    "n"
   ],
   [
    "ongezeko",
    "an increase",
    "n"
   ]
  ],
  "grammar": {
   "title": "Change by an amount, change to a level: kwa and hadi",
   "summary": "Kwa gives the size of the change and hadi gives where it ended: ulipungua kwa asilimia mbili, lilishuka hadi nyuzi tano.",
   "body": [
    "**Kwa** answers “by how much?”: **Mwaka jana ukosefu wa ajira ulipungua kwa asilimia mbili.** **Hadi** answers “to what level?”: **Joto lilishuka hadi nyuzi tano chini ya sifuri.** A report that mixes the two gives a false figure.",
    "For a share, put the percentage first and link it with **ya**: **Asilimia kumi na nane ya Wavenezuela hawana ajira, na wengi wa wale walioajiriwa hufanya kazi katika sekta isiyo rasmi.** The verb agrees with the people, not with asilimia.",
    "For a trend that is still growing, use **-zidi** with an infinitive: **Uhalifu unazidi kuongezeka katika miji yetu mingi.** It means “more and more”. For a result still felt now, use **-me-**: **Uuzaji umepungua katika duka kubwa la idara.**",
    "Give the period: **Ndani ya mwaka mmoja, soko la hisa lilishuka.** With **kufikia** (by) and a date, the verb is in the past perfect: **Kufikia mwaka wa 1976, asilimia thelathini ya Machu Picchu ilikuwa imerejeshwa na urejesho unaendelea hadi leo.**"
   ],
   "ex": [
    [
     "Mwaka jana ukosefu wa ajira ulipungua kwa asilimia mbili.",
     "Last year unemployment fell by two per cent."
    ],
    [
     "Joto lilishuka hadi nyuzi tano chini ya sifuri.",
     "The temperature fell to five degrees below zero."
    ],
    [
     "Uhalifu unazidi kuongezeka katika miji yetu mingi.",
     "Crime is more and more on the increase in many of our cities."
    ],
    [
     "Ndani ya mwaka mmoja, soko la hisa lilishuka.",
     "Within one year, the stock market fell."
    ],
    [
     "Asilimia kumi na nane ya Wavenezuela hawana ajira, na wengi wa wale walioajiriwa hufanya kazi katika sekta isiyo rasmi.",
     "Eighteen per cent of Venezuelans are unemployed, and most of those who are employed work in the informal sector. (from an undated source text)"
    ]
   ],
   "drills": [
    [
     "Say in Swahili: The temperature fell to five degrees below zero.",
     [
      "Joto lilishuka hadi nyuzi tano chini ya sifuri."
     ]
    ],
    [
     "Say in Swahili: Last year unemployment fell by two per cent.",
     [
      "Mwaka jana ukosefu wa ajira ulipungua kwa asilimia mbili."
     ]
    ],
    [
     "Choose kwa or hadi (the size of the change): Mauzo yaliongezeka ___ asilimia kumi.",
     [
      "kwa"
     ]
    ],
    [
     "Choose kwa or hadi (the final level): Joto lilishuka ___ nyuzi tano.",
     [
      "hadi"
     ]
    ],
    [
     "Say in Swahili with -zidi: Crime is more and more on the increase in many of our cities.",
     [
      "Uhalifu unazidi kuongezeka katika miji yetu mingi."
     ]
    ],
    [
     "Say in Swahili: Within one year, the stock market fell.",
     [
      "Ndani ya mwaka mmoja, soko la hisa lilishuka."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ripoti ya mauzo",
   "lines": [
    [
     "Meneja",
     "Mauzo ya mwezi huu yalikuwaje?",
     "How were this month’s sales?"
    ],
    [
     "Asha",
     "Katika kanda ya Kusini, mauzo yaliongezeka kwa asilimia kumi.",
     "In the southern region, sales increased by ten per cent."
    ],
    [
     "Meneja",
     "Vizuri! Na kaskazini?",
     "Good! And in the north?"
    ],
    [
     "Asha",
     "Huko mwenendo ni tofauti. Idadi ya wateja ilipungua kutoka mia tatu hadi mia mbili.",
     "There the trend is different. The number of customers fell from three hundred to two hundred."
    ],
    [
     "Meneja",
     "Kwa hiyo tumepoteza theluthi moja ya wateja.",
     "So we have lost one third of the customers."
    ],
    [
     "Asha",
     "Ndiyo. Na gharama zinazidi kuongezeka.",
     "Yes. And costs keep on increasing."
    ],
    [
     "Meneja",
     "Je, wastani wa mauzo kwa siku ni upi?",
     "What is the average of sales per day?"
    ],
    [
     "Asha",
     "Ni kumi na tano, kama mwezi uliopita.",
     "It is fifteen, like last month."
    ]
   ],
   "qs": [
    {
     "q": "By how much did sales rise in the south?",
     "a": [
      "ten per cent",
      "10%",
      "10 percent",
      "by ten per cent"
     ]
    },
    {
     "q": "What share of customers was lost in the north?",
     "a": [
      "a third",
      "one third"
     ]
    },
    {
     "q": "Did the daily average change?",
     "a": [
      "no",
      "no, it is the same as last month"
     ]
    }
   ]
  },
  "text": {
   "title": "Ripoti ya shule ya kijiji (mfano)",
   "kind": "Article",
   "paras": [
    [
     "Ripoti hii ya mfano inaonyesha mwenendo wa shule moja ya kijiji. Mwaka wa kwanza, idadi ya wanafunzi ilikuwa mia mbili; mwaka wa pili iliongezeka hadi mia mbili na hamsini.",
     "This sample report shows the trend at one village school. In the first year the number of pupils was two hundred; in the second year it rose to two hundred and fifty."
    ],
    [
     "Hilo ni ongezeko la asilimia ishirini na tano. Hata hivyo, idadi ya walimu ilibaki kumi. Kwa hiyo, wastani wa wanafunzi kwa kila mwalimu uliongezeka kutoka ishirini hadi ishirini na tano.",
     "That is an increase of twenty-five per cent. However, the number of teachers remained ten. So the average number of pupils for each teacher rose from twenty to twenty-five."
    ],
    [
     "Asilimia arobaini ya wanafunzi wote hutembea zaidi ya saa moja kila siku. Ikiwa mwenendo huu utaendelea, shule itahitaji walimu zaidi.",
     "Forty per cent of all the pupils walk for more than an hour every day. If this trend continues, the school will need more teachers."
    ]
   ],
   "qs": [
    {
     "q": "By what percentage did the number of pupils rise?",
     "a": [
      "25",
      "25%",
      "twenty-five per cent",
      "25 per cent",
      "25 percent"
     ]
    },
    {
     "q": "How many teachers were there in the second year?",
     "a": [
      "ten",
      "10"
     ]
    },
    {
     "q": "What share of pupils walk for more than an hour a day?",
     "a": [
      "forty per cent",
      "40%",
      "40 per cent",
      "40 percent"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Aliyeshiba, usichotaka: relatives inside the verb",
  "goal": "Understand and form dense sentences in which the relative marker sits inside the verb, including the negative -si-.",
  "can": [
   "Turn a whole clause into a subject: Aliyeshiba anadhani …",
   "Say whatever and whichever: chochote unachotaka",
   "Form the negative relative: swali asiloweza kujibu"
  ],
  "words": [
   [
    "aliyeshiba",
    "one who has eaten enough",
    "v"
   ],
   [
    "chochote",
    "anything, whatever (ki- class)",
    "adj"
   ],
   [
    "unachotaka",
    "(thing) that you want",
    "v"
   ],
   [
    "unachopenda",
    "(thing) that you like",
    "v"
   ],
   [
    "usichotaka",
    "(thing) that you do not want",
    "v"
   ],
   [
    "asiloweza",
    "(ji- class thing) that he or she cannot",
    "v"
   ],
   [
    "kufanyiwa",
    "to have (something) done to you",
    "v"
   ],
   [
    "mchinjaji",
    "butcher",
    "n"
   ],
   [
    "aliyeniuzia",
    "who sold (it) to me",
    "v"
   ],
   [
    "watendeeni",
    "do to them (to several people)",
    "v"
   ],
   [
    "mema",
    "good deeds, good things",
    "n"
   ],
   [
    "kuchukia",
    "to hate",
    "v"
   ],
   [
    "mwenye njaa",
    "hungry person",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The relative marker inside the verb",
   "summary": "A class marker after the tense does the work of amba-: Nitakupa chochote unachotaka means I will give you anything you want.",
   "body": [
    "Instead of a separate **ambaye** or **ambacho**, Swahili can put a short marker after **-li-** or **-na-**: **-ye-** for a person, **-cho-** for a ki- class thing, **-lo-** for a ji- class thing. So the person who sold to me is **aliyeniuzia**, as in **Mchinjaji aliyeniuzia nyama hii ni rafiki kila wakati.**",
    "The noun may be left out, and then the verb alone is the subject: **Aliyeshiba anadhani hakuna mtu aliye na njaa.** One who is full thinks that nobody is hungry. Proverbs and laws like this compact form. With several people the marker is **-o-**: **wanaowachukia**, those who hate you.",
    "With **chochote** or **kitabu chochote** the form means “whatever” or “whichever”: **Nitakupa chochote unachotaka.** and **Unaweza kuchukua kitabu chochote unachopenda.**",
    "The negative relative has no tense. Put **-si-** after the subject prefix, then the marker, then the verb: u-si-cho-taka gives **usichotaka**, a-si-lo-weza gives **asiloweza**. See **Usiwafanyie wengine usichotaka kufanyiwa.** and **Alimuuliza swali asiloweza kujibu.** Only the context tells you whether it is past or present."
   ],
   "ex": [
    [
     "Aliyeshiba anadhani hakuna mtu aliye na njaa.",
     "A man with a full belly thinks no one is hungry."
    ],
    [
     "Nitakupa chochote unachotaka.",
     "I’ll give you anything you want."
    ],
    [
     "Unaweza kuchukua kitabu chochote unachopenda.",
     "You can pick out any book you like."
    ],
    [
     "Alimuuliza swali asiloweza kujibu.",
     "She asked him a question that he couldn’t answer."
    ],
    [
     "Usiwafanyie wengine usichotaka kufanyiwa.",
     "Do not do to others what you do not want done to you."
    ],
    [
     "Watendeeni mema wanaowachukia.",
     "Do good to those who hate you."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: I’ll give you anything you want.",
     [
      "Nitakupa chochote unachotaka."
     ]
    ],
    [
     "Say in Swahili: You can pick out any book you like. (Use kuchukua.)",
     [
      "Unaweza kuchukua kitabu chochote unachopenda."
     ]
    ],
    [
     "Give one verb form of kutaka, said to one person: (the ki- class thing) that you do not want.",
     [
      "usichotaka"
     ]
    ],
    [
     "Say in Swahili: Do not do to others what you do not want done to you.",
     [
      "Usiwafanyie wengine usichotaka kufanyiwa."
     ]
    ],
    [
     "Complete with the relative of kuuza (who sold to me): Mchinjaji ___ nyama hii ni rafiki kila wakati.",
     [
      "aliyeniuzia"
     ]
    ],
    [
     "Say in Swahili: She asked him a question that he couldn’t answer.",
     [
      "Alimuuliza swali asiloweza kujibu."
     ]
    ]
   ],
   "mistake": [
    "Nitakupa chochote unayotaka.",
    "Nitakupa chochote unachotaka.",
    "chochote is ki- class, so the marker inside the verb is -cho-."
   ]
  },
  "dialogue": {
   "title": "Zawadi kwa mwalimu",
   "lines": [
    [
     "Neema",
     "Mwalimu wetu anaondoka. Tumpe zawadi gani?",
     "Our teacher is leaving. What present should we give her?"
    ],
    [
     "Ali",
     "Kitabu. Katika duka lile unaweza kuchukua kitabu chochote unachopenda.",
     "A book. In that shop you can pick out any book you like."
    ],
    [
     "Neema",
     "Lakini sijui anachopenda kusoma.",
     "But I don’t know what she likes to read."
    ],
    [
     "Ali",
     "Muulize dada yake, yule aliyeniuzia kalamu hii.",
     "Ask her sister, the one who sold me this pen."
    ],
    [
     "Neema",
     "Na Juma? Hakumpenda mwalimu. Alisema kwamba alimuuliza swali asiloweza kujibu.",
     "And Juma? He didn’t like the teacher. He said that she asked him a question he couldn’t answer."
    ],
    [
     "Ali",
     "Mwambie Juma: “Usiwafanyie wengine usichotaka kufanyiwa.”",
     "Tell Juma: “Do not do to others what you do not want done to you.”"
    ],
    [
     "Neema",
     "Kweli. Hata anayetuuliza maswali magumu anatusaidia.",
     "True. Even somebody who asks us hard questions is helping us."
    ]
   ],
   "qs": [
    {
     "q": "What present does Ali suggest?",
     "a": [
      "a book"
     ]
    },
    {
     "q": "Who should Neema ask about the teacher’s taste?",
     "a": [
      "her sister",
      "the teacher’s sister"
     ]
    },
    {
     "q": "Why didn’t Juma like the teacher?",
     "a": [
      "she asked him a question he could not answer",
      "a question he couldn’t answer"
     ]
    }
   ]
  },
  "text": {
   "title": "Aliyeshiba na mwenye njaa",
   "kind": "Opinion",
   "paras": [
    [
     "Aliyeshiba anadhani hakuna mtu aliye na njaa. Maneno haya ni mafupi, lakini yanaeleza tatizo kubwa la jamii yetu.",
     "One who is full thinks that nobody is hungry. These words are short, but they explain a big problem of our society."
    ],
    [
     "Mtu anayeishi katika nyumba kubwa haoni anayelala nje. Anayesafiri kwa gari lake hajui shida za anayetembea.",
     "A person who lives in a big house does not see the one who sleeps outside. One who travels in his own car does not know the troubles of one who walks."
    ],
    [
     "Kwa hiyo, kabla ya kutoa maoni kuhusu maisha ya wengine, tuwaulize wanachohitaji. Asiyeuliza hawezi kujua, na usichotaka kufanyiwa usiwafanyie wengine.",
     "So before giving opinions about the lives of others, let us ask them what they need. One who does not ask cannot know, and what you do not want done to you, do not do to others."
    ]
   ],
   "qs": [
    {
     "q": "Who thinks that nobody is hungry?",
     "a": [
      "someone who is full",
      "one who has eaten enough",
      "a full person"
     ]
    },
    {
     "q": "What does the car owner not know?",
     "a": [
      "the troubles of people who walk",
      "the problems of those who walk"
     ]
    },
    {
     "q": "What should we do before giving opinions about others?",
     "a": [
      "ask them what they need",
      "ask what they need"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Nakubali, hata hivyo: disagreeing without breaking the peace",
  "goal": "Grant the other side’s point, limit your own claim, and move a discussion toward a compromise.",
  "can": [
   "Grant a point for the sake of argument: Wacha tuchukulie … kwamba uko sahihi",
   "Soften a refusal with Sidhani kama …",
   "Propose a middle way: upatanisho, jaribio la muda"
  ],
  "words": [
   [
    "tuchukulie",
    "let us suppose",
    "v"
   ],
   [
    "mjadala",
    "debate, discussion",
    "n"
   ],
   [
    "pendekezo",
    "proposal, suggestion",
    "n"
   ],
   [
    "kuzingatiwa",
    "to be considered",
    "v"
   ],
   [
    "upatanisho",
    "compromise, reconciliation",
    "n"
   ],
   [
    "hatimaye",
    "finally, in the end",
    "adv"
   ],
   [
    "makubaliano",
    "agreement",
    "n"
   ],
   [
    "uhalisia",
    "reality, practice",
    "n"
   ],
   [
    "adimu",
    "rare",
    "adj"
   ],
   [
    "kusisitiza",
    "to insist, stress",
    "v"
   ],
   [
    "hapo awali",
    "earlier, originally",
    "adv"
   ],
   [
    "tukio",
    "event, incident",
    "n"
   ],
   [
    "maoni",
    "opinion, opinions",
    "n"
   ],
   [
    "masharti",
    "conditions, terms",
    "n"
   ],
   [
    "kujadili",
    "to discuss, negotiate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Granting a point before you disagree",
   "summary": "Grant first, then limit: Naelewa hoja yako, hata hivyo sikubaliani nawe means I understand your point; however, I do not agree with you.",
   "body": [
    "Show that you have heard the other person before you disagree: **Naelewa hoja yako, hata hivyo sikubaliani nawe.** In a meeting this keeps the argument about the hoja, not about the person.",
    "To test an argument without accepting it, suppose that it is true: **Wacha tuchukulie, kwa sababu ya mjadala, kwamba uko sahihi.** Afterwards you can show where it leads.",
    "Negate your own thinking and not the other person’s claim. **Sidhani kama tukio hilo linahitaji maelezo zaidi.** sounds milder than a flat “it needs no explanation”. For approval with reserve, **kufaa** with a passive infinitive is useful: **Nafikiri pendekezo lake linafaa kuzingatiwa.** The proposal deserves to be considered, which does not yet mean accepted. To hold your ground, say what you insisted on: **Nilisisitiza tubadilishe mpango wetu wa hapo awali.** (I insisted that we change our original plan.)",
    "End with a shared result. **Pande zote mbili hatimaye zilikubaliana kuhusu upatanisho.** reports it, and **Walitaka kujadili mkataba kwa masharti sawa.** shows the condition for it: equal terms."
   ],
   "ex": [
    [
     "Naelewa hoja yako, hata hivyo sikubaliani nawe.",
     "I understand your point; however, I don’t agree with you."
    ],
    [
     "Wacha tuchukulie, kwa sababu ya mjadala, kwamba uko sahihi.",
     "Let’s suppose, for the sake of argument, that you’re right."
    ],
    [
     "Nafikiri pendekezo lake linafaa kuzingatiwa.",
     "I think his suggestion is worth considering."
    ],
    [
     "Sidhani kama tukio hilo linahitaji maelezo zaidi.",
     "I don’t think that incident requires any further explanation."
    ],
    [
     "Pande zote mbili hatimaye zilikubaliana kuhusu upatanisho.",
     "The two sides finally agreed on a compromise."
    ],
    [
     "Makubaliano kamili kati ya nadharia na uhalisia ni hali adimu.",
     "Complete agreement between theory and practice is a rare case."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: I understand your point; however, I don’t agree with you.",
     [
      "Naelewa hoja yako, hata hivyo sikubaliani nawe.",
      "Ninaelewa hoja yako, hata hivyo sikubaliani nawe."
     ]
    ],
    [
     "Say in Swahili: I think his suggestion is worth considering.",
     [
      "Nafikiri pendekezo lake linafaa kuzingatiwa.",
      "Ninafikiri pendekezo lake linafaa kuzingatiwa."
     ]
    ],
    [
     "Say in Swahili: Let’s suppose, for the sake of argument, that you’re right.",
     [
      "Wacha tuchukulie, kwa sababu ya mjadala, kwamba uko sahihi."
     ]
    ],
    [
     "Say in Swahili: The two sides finally agreed on a compromise.",
     [
      "Pande zote mbili hatimaye zilikubaliana kuhusu upatanisho."
     ]
    ],
    [
     "Say in Swahili: I’m open to new ideas. (Use maoni.)",
     [
      "Niko wazi kwa maoni mapya."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mkutano wa shule",
   "lines": [
    [
     "Mama Asha",
     "Ninapendekeza shule ianze saa moja asubuhi.",
     "I propose that school should start at seven in the morning."
    ],
    [
     "Bwana Musa",
     "Naelewa hoja yako, hata hivyo sikubaliani nawe. Watoto wengi hutembea mbali.",
     "I understand your point; however, I don’t agree with you. Many children walk a long way."
    ],
    [
     "Mama Asha",
     "Sidhani kama hilo ni tatizo kubwa.",
     "I don’t think that is a big problem."
    ],
    [
     "Bwana Musa",
     "Wacha tuchukulie, kwa sababu ya mjadala, kwamba uko sahihi. Na wakati wa mvua je?",
     "Let’s suppose, for the sake of argument, that you’re right. And what about the rainy season?"
    ],
    [
     "Mama Asha",
     "Hiyo ni hoja nzuri. Niko wazi kwa maoni mapya.",
     "That is a good point. I’m open to new ideas."
    ],
    [
     "Bwana Musa",
     "Basi tufanye jaribio la mwezi mmoja, kuanzia saa moja na nusu.",
     "Then let us do a trial for one month, starting at half past seven."
    ],
    [
     "Mwenyekiti",
     "Nafikiri pendekezo hilo linafaa kuzingatiwa.",
     "I think that proposal is worth considering."
    ],
    [
     "Mama Asha",
     "Sawa. Nakubali kwa sharti kwamba tutazungumza tena mwezi ujao.",
     "All right. I agree on condition that we talk again next month."
    ]
   ],
   "qs": [
    {
     "q": "Why does Bwana Musa disagree at first?",
     "a": [
      "many children walk a long way",
      "children walk far"
     ]
    },
    {
     "q": "What compromise does he propose?",
     "a": [
      "a one-month trial starting at half past seven",
      "a trial month at 7:30",
      "a one-month trial"
     ]
    },
    {
     "q": "On what condition does Mama Asha agree?",
     "a": [
      "that they talk again next month",
      "talking again next month"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Inasemekana, inakadiriwa, yaani: reporting and summing up",
  "goal": "Report what others say without vouching for it, and restate or generalise it in your own words.",
  "can": [
   "Attribute with kwa mujibu wa, inasemekana and inaaminika",
   "Report an estimate with inakadiriwa and kinakadiriwa",
   "Restate with yaani and generalise with kwa ujumla"
  ],
  "words": [
   [
    "inasemekana",
    "it is said, reportedly",
    "v"
   ],
   [
    "inaaminika",
    "it is believed",
    "v"
   ],
   [
    "inakadiriwa",
    "it is estimated",
    "v"
   ],
   [
    "makadirio",
    "estimates",
    "n"
   ],
   [
    "yaani",
    "that is, in other words",
    "conj"
   ],
   [
    "kwa ujumla",
    "in general, on the whole",
    "adv"
   ],
   [
    "kwa maneno mengine",
    "in other words",
    "phrase"
   ],
   [
    "kutofautiana",
    "to differ from one another",
    "v"
   ],
   [
    "utamaduni",
    "tradition, culture",
    "n"
   ],
   [
    "kipofu",
    "blind person",
    "n"
   ],
   [
    "ngome",
    "fortress",
    "n"
   ],
   [
    "ushindi",
    "victory",
    "n"
   ],
   [
    "kimbunga",
    "hurricane, typhoon",
    "n"
   ],
   [
    "kasi",
    "speed",
    "n"
   ],
   [
    "msemaji",
    "spokesperson, speaker",
    "n"
   ]
  ],
  "grammar": {
   "title": "Impersonal reporting verbs and restating",
   "summary": "The i- passive or stative leaves out the source: Inasemekana kwamba … means It is said that …",
   "body": [
    "When the source is known, name it with **kwa mujibu wa**: **Kwa mujibu wa utamaduni, Homer alikuwa kipofu.** The claim belongs to the tradition, not to the writer.",
    "When nobody is named, use an impersonal verb with **i-**. **Inasemekana kwamba** (it is said that) passes on a story and **inaaminika** (it is believed) a common belief. See **Kishindo hicho kilitokea juu zaidi kwenye milima, na inaaminika kilikuwa matokeo ya shambulizi la adui.** Neither form says that the writer agrees.",
    "For figures use **inakadiriwa kuwa**: **Kuna makadirio yanayotofautiana kuhusu idadi ya watu wanaozungumza Kihindi. Inakadiriwa kuwa kati ya lugha nambari mbili na nne inayozungumzwa zaidi duniani.** The verb can also agree with the thing that is measured: **Kimbunga hicho kinakadiriwa kusonga kuelekea Uchina kwa kasi ya kilomita kumi na moja kwa saa.**",
    "To sum up, restate with **yaani** or **kwa maneno mengine** and generalise with **kwa ujumla**: **Kwa ujumla, kukaa kwenye nchi ya kigeni kwa muda mrefu zaidi kunahitaji upate visa mapema.** Yaani gives the same content in plainer words; kwa ujumla leaves room for exceptions."
   ],
   "ex": [
    [
     "Kwa mujibu wa utamaduni, Homer alikuwa kipofu.",
     "According to the tradition, Homer was blind."
    ],
    [
     "Inasemekana kwamba mnamo 1649, Zhabdrung Ngawang Namgyel aliunda ngome hiyo kama ukumbusho wa ushindi wake dhidi ya vikosi vya Tibeti na Mongoli.",
     "It is said that in 1649 Zhabdrung Ngawang Namgyel created the fortress to commemorate his victory against the Tibetan-Mongol forces."
    ],
    [
     "Kimbunga hicho kinakadiriwa kusonga kuelekea Uchina kwa kasi ya kilomita kumi na moja kwa saa.",
     "The typhoon is estimated to be moving toward China at eleven kilometres per hour."
    ],
    [
     "Kishindo hicho kilitokea juu zaidi kwenye milima, na inaaminika kilikuwa matokeo ya shambulizi la adui.",
     "The crash occurred high up in the mountains, and is believed to have been the result of an enemy attack."
    ],
    [
     "Kwa ujumla, kukaa kwenye nchi ya kigeni kwa muda mrefu zaidi kunahitaji upate visa mapema.",
     "In general, staying in a foreign country for a longer time requires you to get a visa in advance."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: According to the tradition, Homer was blind.",
     [
      "Kwa mujibu wa utamaduni, Homer alikuwa kipofu."
     ]
    ],
    [
     "One word: it is estimated (i- subject).",
     [
      "inakadiriwa"
     ]
    ],
    [
     "One word: it is said, with no source named (i- subject).",
     [
      "inasemekana"
     ]
    ],
    [
     "Complete with “in general”: ___, kukaa kwenye nchi ya kigeni kwa muda mrefu zaidi kunahitaji upate visa mapema.",
     [
      "Kwa ujumla"
     ]
    ],
    [
     "Complete so that the verb agrees with kimbunga (is estimated): Kimbunga hicho ___ kusonga kuelekea Uchina.",
     [
      "kinakadiriwa"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Chumba cha habari",
   "lines": [
    [
     "Mhariri",
     "Tuna habari gani kuhusu kimbunga?",
     "What news do we have about the hurricane?"
    ],
    [
     "Neema",
     "Inasemekana kwamba nyumba nyingi ziliharibika.",
     "It is said that many houses were damaged."
    ],
    [
     "Mhariri",
     "Nani anasema hivyo?",
     "Who says so?"
    ],
    [
     "Neema",
     "Msemaji wa polisi. Makadirio yanatofautiana: kati ya nyumba mia moja na mia mbili.",
     "The police spokesperson. Estimates differ: between one hundred and two hundred houses."
    ],
    [
     "Mhariri",
     "Basi andika hivi: “Kwa mujibu wa polisi, inakadiriwa kuwa kati ya nyumba mia moja na mia mbili ziliharibika.”",
     "Then write this: “According to the police, it is estimated that between one hundred and two hundred houses were damaged.”"
    ],
    [
     "Neema",
     "Na watu?",
     "And people?"
    ],
    [
     "Mhariri",
     "Inaaminika wote wako salama, lakini hatujui kwa hakika.",
     "It is believed that they are all safe, but we do not know for certain."
    ],
    [
     "Neema",
     "Yaani tusubiri kabla ya kuandika.",
     "That is, we should wait before writing."
    ]
   ],
   "qs": [
    {
     "q": "Who is the source of the report?",
     "a": [
      "the police spokesperson",
      "a police spokesperson",
      "the police"
     ]
    },
    {
     "q": "How many houses are estimated to be damaged?",
     "a": [
      "between 100 and 200",
      "one hundred to two hundred",
      "100 to 200"
     ]
    },
    {
     "q": "What does Neema conclude about the people?",
     "a": [
      "they should wait before writing",
      "wait before writing"
     ]
    }
   ]
  }
 }
]);
