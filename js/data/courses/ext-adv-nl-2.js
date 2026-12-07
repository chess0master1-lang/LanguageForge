import { advBlock } from './_adv.js';

// Dutch B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NL_2 = advBlock('nl', 38, [
 {
  "level": "A1",
  "title": "Familie: vader, moeder, broer, zus",
  "goal": "Name the people in your family and say who they are.",
  "can": [
   "I can say who someone is: Hij is mijn vader.",
   "I can say what a relative is like: Mijn moeder is mooi.",
   "I can ask about someone's family: Hoe heet je zus?"
  ],
  "words": [
   [
    "vader",
    "father",
    "n"
   ],
   [
    "moeder",
    "mother",
    "n"
   ],
   [
    "broer",
    "brother",
    "n"
   ],
   [
    "zus",
    "sister",
    "n"
   ],
   [
    "zoon",
    "son",
    "n"
   ],
   [
    "ouders",
    "parents",
    "n"
   ],
   [
    "familie",
    "family",
    "n"
   ],
   [
    "jongen",
    "boy",
    "n"
   ],
   [
    "groot",
    "big, tall",
    "adj"
   ],
   [
    "dood",
    "dead",
    "adj"
   ],
   [
    "dokter",
    "doctor",
    "n"
   ]
  ],
  "grammar": {
   "title": "Family words with mijn, je and heeft",
   "summary": "Dutch names a relative with a possessive and a noun: Hij is mijn vader (“He is my father”).",
   "body": [
    "To say who someone is, use **is** with a possessive and the family word: **Hij is mijn vader** (“He is my father”), **Dit is mijn zus** (“This is my sister”), **Tom is mijn vader** (“Tom is my father”). The possessive comes first, then the noun.",
    "To describe a relative, put the adjective after **is**: **Mijn vader is groot** (“My father is tall”), **Mijn moeder is mooi** (“My mother is beautiful”). The noun is plural when there are several: **Mijn ouders zijn dood** (“My parents are dead”).",
    "To ask about someone's family, use **je** or **jouw** before the noun: **Hoe heet je zus?** (“What's your sister's name?”), **Hoe oud is je zoon?** (“How old is your son?”), **Is dat je moeder?** (“Is that your mother?”).",
    "To say what a person has, use **heeft**: **Hij heeft een zoon** (“He has a son”). With **geen** you say there is none: **Ik heb geen broer** (“I don't have any brothers”)."
   ],
   "ex": [
    [
     "Hij is mijn vader.",
     "He is my father."
    ],
    [
     "Dit is mijn zus.",
     "This is my sister."
    ],
    [
     "Mijn moeder is mooi.",
     "My mother is beautiful."
    ],
    [
     "Hoe heet je zus?",
     "What's your sister's name?"
    ],
    [
     "Hij heeft een zoon.",
     "He has a son."
    ],
    [
     "Ik heb geen broer.",
     "I don't have any brothers."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: He is my father.",
     [
      "Hij is mijn vader."
     ]
    ],
    [
     "Say in Dutch: This is my sister.",
     [
      "Dit is mijn zus."
     ]
    ],
    [
     "Say in Dutch: My mother is beautiful.",
     [
      "Mijn moeder is mooi."
     ]
    ],
    [
     "Say in Dutch: What's your sister's name?",
     [
      "Hoe heet je zus?"
     ]
    ],
    [
     "Say in Dutch: He has a son.",
     [
      "Hij heeft een zoon."
     ]
    ],
    [
     "Say in Dutch: I don't have any brothers.",
     [
      "Ik heb geen broer."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wie is dat?",
   "lines": [
    [
     "A",
     "Wie is hij?",
     "Who is he?"
    ],
    [
     "B",
     "Hij is mijn vader.",
     "He is my father."
    ],
    [
     "A",
     "Is dat je moeder?",
     "Is that your mother?"
    ],
    [
     "B",
     "Ja, mijn moeder is mooi.",
     "Yes, my mother is beautiful."
    ],
    [
     "A",
     "Heb je een broer?",
     "Do you have a brother?"
    ],
    [
     "B",
     "Ik heb geen broer. Dit is mijn zus.",
     "I don't have any brothers. This is my sister."
    ],
    [
     "A",
     "Hoe heet je zus?",
     "What's your sister's name?"
    ],
    [
     "B",
     "Ken je mijn zoon?",
     "Do you know my son?"
    ]
   ],
   "qs": [
    {
     "q": "Who is the man?",
     "a": [
      "her father",
      "my father"
     ]
    },
    {
     "q": "Does B have a brother?",
     "a": [
      "no",
      "no brother"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Dutch about your family: who your father and mother are, whether you have a brother or a sister, and what one of them is like.",
   "sub": "Uses mijn with family words, is with an adjective, and heb / heeft or geen.",
   "use": [
    "vader",
    "moeder",
    "broer",
    "zus"
   ],
   "model": [
    "Mijn vader is groot. Mijn moeder is mooi. Ik heb geen broer. Dit is mijn zus. Mijn zoon is tien jaar oud.",
    "The model names the relatives with mijn, describes two of them and uses geen for the missing brother."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: informal je and polite u",
  "goal": "Choose je or u, and the matching verb, possessive and please-word, for the person you address.",
  "can": [
   "I can ask a friend Heb je tijd? and a stranger Heeft u tijd?",
   "I can use uw with a polite u and je with a friend: Bel uw broer, Bel je broer.",
   "I can choose alsjeblieft or alstublieft."
  ],
  "words": [
   [
    "uw",
    "your (polite)",
    "pron"
   ],
   [
    "alsjeblieft",
    "please (informal)",
    "adv"
   ],
   [
    "alstublieft",
    "please (polite)",
    "adv"
   ],
   [
    "kinderen",
    "children",
    "n"
   ],
   [
    "tijd",
    "time",
    "n"
   ],
   [
    "honger",
    "hunger",
    "n"
   ],
   [
    "getrouwd",
    "married",
    "adj"
   ],
   [
    "antwoord",
    "answer",
    "n"
   ],
   [
    "vragen",
    "questions",
    "n"
   ],
   [
    "zitten",
    "sit",
    "v"
   ],
   [
    "foto",
    "photo",
    "n"
   ],
   [
    "naam",
    "name",
    "n"
   ],
   [
    "wijn",
    "wine",
    "n"
   ]
  ],
  "grammar": {
   "title": "Choosing je or u: verb, possessive and please",
   "summary": "Dutch addresses a friend with je and a polite stranger with u: Heb je tijd? against Heeft u tijd?",
   "body": [
    "The informal “you” is **je**; the polite “you” is **u**. The pronoun changes the verb: with **u** the verb ends in -t even in a question, so you find **Heeft u tijd?** (“Do you have some time?”) against **Heb je tijd?**, and **Bent u getrouwd?** against **Ben je getrouwd?**.",
    "The same happens with other verbs: **Wilt u wijn?** (“Do you want wine?”) against **Wil je wijn?**, and **Spreekt u Engels?** (“Can you speak English?”) against **Spreek je Engels?** (“Do you speak English?”). Compare **Heeft u kinderen?** with **Heb je een hond?**.",
    "The possessive changes too: polite **uw** against informal **je**. Compare **Hoe oud is uw zoon?** (“How old is your son?”) with **Hoe oud is je zoon?**, and **Bel uw broer** with **Bel je broer**. **Bedankt voor uw antwoord** (“Thanks for your reply”) uses uw.",
    "The politeness word changes as well: **alsjeblieft** goes with je and **alstublieft** with u: **Vis, alsjeblieft** against **Thee, alstublieft**, and **Wilt u alstublieft mijn foto nemen?** (“Would you please take my picture?”). Choose the form by whom you address: a stranger or a person you treat politely gets u, a friend gets je."
   ],
   "ex": [
    [
     "Heeft u tijd?",
     "Do you have some time?"
    ],
    [
     "Heb je tijd?",
     "Do you have some time?"
    ],
    [
     "Bent u getrouwd?",
     "Are you married?"
    ],
    [
     "Ben je getrouwd?",
     "Are you married?"
    ],
    [
     "Hoe oud is uw zoon?",
     "How old is your son?"
    ],
    [
     "Hoe oud is je zoon?",
     "How old is your son?"
    ],
    [
     "Thee, alstublieft.",
     "Tea, please."
    ],
    [
     "Vis, alsjeblieft.",
     "Fish, please."
    ]
   ],
   "drills": [
    [
     "Ask a stranger politely in Dutch: Do you have some time?",
     [
      "Heeft u tijd?"
     ]
    ],
    [
     "Ask a friend in Dutch: Do you have some time?",
     [
      "Heb je tijd?"
     ]
    ],
    [
     "Ask a stranger politely in Dutch: Are you married?",
     [
      "Bent u getrouwd?"
     ]
    ],
    [
     "Ask a friend in Dutch: Do you want wine?",
     [
      "Wil je wijn?"
     ]
    ],
    [
     "Ask a stranger politely in Dutch: How old is your son?",
     [
      "Hoe oud is uw zoon?"
     ]
    ],
    [
     "Order politely in Dutch from a waiter you do not know: Tea, please.",
     [
      "Thee, alstublieft."
     ]
    ]
   ],
   "mistake": [
    "Heeft je tijd?",
    "Heb je tijd?",
    "With je the verb has no -t in a question (Heb je, Ben je); the -t form Heeft, Bent goes with u."
   ]
  },
  "dialogue": {
   "title": "Met u of met je",
   "lines": [
    [
     "A",
     "Heeft u tijd?",
     "Do you have some time?"
    ],
    [
     "B",
     "Ja. Wilt u thee of koffie?",
     "Yes. Do you want tea or coffee?"
    ],
    [
     "A",
     "Thee, alstublieft.",
     "Tea, please."
    ],
    [
     "B",
     "Heeft u kinderen?",
     "Do you have any children?"
    ],
    [
     "A",
     "Ja, ik heb een zoon.",
     "Yes, I have a son."
    ],
    [
     "B",
     "Hoe oud is uw zoon?",
     "How old is your son?"
    ],
    [
     "A",
     "Mijn zoon is tien jaar oud.",
     "My son is ten years old."
    ],
    [
     "B",
     "Bedankt voor uw antwoord.",
     "Thanks for your reply."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does B use for A?",
     "a": [
      "u"
     ]
    },
    {
     "q": "What does A order?",
     "a": [
      "tea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short questions in Dutch: two to a friend (using je) and two to a stranger you treat politely (using u and uw), for example about time, children and wine.",
   "sub": "Uses je with heb / ben / wil and u with heeft / bent / wilt, and uw for the polite possessive.",
   "use": [
    "tijd",
    "kinderen",
    "wijn"
   ],
   "model": [
    "Heb je tijd? Wil je wijn? Heeft u kinderen? Bent u getrouwd? Hoe oud is uw zoon? Spreekt u Engels?",
    "The model asks two friend questions with je and four polite questions with u and uw."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a station kiosk and an older customer you do not know asks for the time. Ask politely whether she has children (use the polite form).",
    "criteria": [
     "Uses u, not je",
     "Puts the -t verb form Heeft before u"
    ],
    "model": [
     "Heeft u kinderen?",
     "Do you have any children?"
    ],
    "evidence": [
     "Heeft u een dokter nodig?",
     "Do you need a doctor?"
    ]
   },
   {
    "prompt": "You are talking with a classmate you know well. Ask whether she wants wine.",
    "criteria": [
     "Uses je, not u",
     "Uses the verb form Wil without -t"
    ],
    "model": [
     "Wil je wijn?",
     "Do you want wine?"
    ],
    "evidence": [
     "Wil je weten wat ik zie?",
     "Do you want to know what I see?"
    ]
   },
   {
    "prompt": "You are at a restaurant and want tea from a waiter you do not know. Order with the polite please-word.",
    "criteria": [
     "Uses alstublieft, not alsjeblieft",
     "Names the drink"
    ],
    "model": [
     "Thee, alstublieft.",
     "Tea, please."
    ],
    "evidence": [
     "Wat water, alstublieft.",
     "Some water, please."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Laten: let, show and drop",
  "goal": "Use laten to let someone do something, to show, to let know and to drop.",
  "can": [
   "I can say Laat me slapen and Ik liet hen gaan.",
   "I can use laten zien and laten weten: We laten het u weten.",
   "I can say Tom liet zijn glas vallen."
  ],
  "words": [
   [
    "laten",
    "let, make, have",
    "v"
   ],
   [
    "liet",
    "let (past)",
    "v"
   ],
   [
    "laat",
    "let (imperative)",
    "v"
   ],
   [
    "zien",
    "see, show",
    "v"
   ],
   [
    "vallen",
    "fall",
    "v"
   ],
   [
    "uitspreken",
    "finish speaking",
    "v"
   ],
   [
    "uitleggen",
    "explain",
    "v"
   ],
   [
    "slapen",
    "sleep",
    "v"
   ],
   [
    "voorbeeld",
    "example",
    "n"
   ],
   [
    "telefoon",
    "phone",
    "n"
   ],
   [
    "ongeluk",
    "accident, bad luck",
    "n"
   ],
   [
    "glas",
    "glass",
    "n"
   ]
  ],
  "grammar": {
   "title": "Laten with an infinitive",
   "summary": "Dutch laten lets or has someone do something and joins an infinitive: Laat me slapen (“Let me sleep”).",
   "body": [
    "In the imperative, **laat** plus a person and an infinitive means “let”: **Laat me slapen** (“Let me sleep”), **Laat me uitspreken** (“Let me finish”), **Laat me het uitleggen** (“Let me explain”). The infinitive stands last.",
    "The past is **liet** or **lieten**: **Ik liet hen gaan** (“I let them go”), **Ze lieten mij gaan** (“They let me go”). In the present, **laten** after a subject has the same pattern: **We laten het u weten** (“We'll let you know”).",
    "**Laten zien** means “show”: **Misschien kan ik het je laten zien** (“Maybe I can show you”), **Laat me eens zien** (“Let me see”), **Ik ga je laten zien waar** (“I'll show you where”). The infinitive **zien** closes the clause.",
    "**Laten vallen** means “drop”: **Tom liet zijn glas vallen** (“Tom dropped his glass”), **Ik liet per ongeluk mijn telefoon vallen** (“I accidentally dropped my phone”). With **laten we** at the start you suggest something together: **Laten we gaan!** (“Let's go!”)."
   ],
   "ex": [
    [
     "Laat me slapen.",
     "Let me sleep."
    ],
    [
     "Laat me uitspreken.",
     "Let me finish."
    ],
    [
     "Ik liet hen gaan.",
     "I let them go."
    ],
    [
     "We laten het u weten.",
     "We'll let you know."
    ],
    [
     "Misschien kan ik het je laten zien.",
     "Maybe I can show you."
    ],
    [
     "Tom liet zijn glas vallen.",
     "Tom dropped his glass."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: Let me sleep.",
     [
      "Laat me slapen."
     ]
    ],
    [
     "Say in Dutch: I let them go.",
     [
      "Ik liet hen gaan."
     ]
    ],
    [
     "Say in Dutch: We'll let you know.",
     [
      "We laten het u weten."
     ]
    ],
    [
     "Say in Dutch: Maybe I can show you.",
     [
      "Misschien kan ik het je laten zien."
     ]
    ],
    [
     "Say in Dutch: Tom dropped his glass.",
     [
      "Tom liet zijn glas vallen."
     ]
    ],
    [
     "Say in Dutch: Let me explain.",
     [
      "Laat me het uitleggen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Laat me even kijken",
   "lines": [
    [
     "A",
     "Laat me eens zien.",
     "Let me see."
    ],
    [
     "B",
     "Misschien kan ik het je laten zien.",
     "Maybe I can show you."
    ],
    [
     "A",
     "Laat me het uitleggen.",
     "Let me explain."
    ],
    [
     "B",
     "Laat me uitspreken.",
     "Let me finish."
    ],
    [
     "A",
     "Tom liet zijn glas vallen.",
     "Tom dropped his glass."
    ],
    [
     "B",
     "Ik liet per ongeluk mijn telefoon vallen.",
     "I accidentally dropped my phone."
    ],
    [
     "A",
     "We laten het u weten.",
     "We'll let you know."
    ],
    [
     "B",
     "Laten we gaan!",
     "Let's go!"
    ]
   ],
   "qs": [
    {
     "q": "What did B drop by accident?",
     "a": [
      "phone",
      "the phone",
      "a phone"
     ]
    },
    {
     "q": "Who dropped a glass?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Per ongeluk",
   "kind": "Story",
   "paras": [
    [
     "Ik liet per ongeluk mijn telefoon vallen. Tom liet zijn glas vallen.",
     "I accidentally dropped my phone. Tom dropped his glass."
    ],
    [
     "Laat me het uitleggen. Laat me uitspreken.",
     "Let me explain. Let me finish."
    ],
    [
     "We laten het u weten. Laten we gaan!",
     "We'll let you know. Let's go!"
    ]
   ],
   "qs": [
    {
     "q": "What did Tom drop?",
     "a": [
      "glass",
      "his glass"
     ]
    },
    {
     "q": "How does the story end?",
     "a": [
      "let's go",
      "they go"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message or story in Dutch (70–100 words) using laten: let someone do something, show someone something and say that something was dropped by accident.",
   "sub": "Uses laat, liet or laten with an infinitive: laten zien, laten vallen and laten gaan.",
   "use": [
    "laat",
    "zien",
    "vallen"
   ],
   "model": [
    "Hoi Anna, gisteren was Tom bij ons. Ik wilde hem mijn nieuwe camera laten zien. \"Laat mij eens kijken\", zei hij, en ik liet hem een paar foto's maken. Dat had ik beter niet kunnen doen, want even later liet hij de camera vallen. Het was natuurlijk een ongeluk, dus ik was niet boos. Hij wilde hem meteen laten repareren, maar ik liet hem eerst naar huis gaan, want het was al laat. Morgen breng ik de camera naar de winkel. Ik laat je weten wat het kost!",
    "The model uses laten for letting (liet hem foto's maken, liet hem gaan), showing (laten zien), dropping (liet vallen), having something done (laten repareren) and letting someone know (laat je weten)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Het is de liefde die: emphasis with clefts",
  "goal": "Put one element in focus with Het is … die / dat and Tom was degene die ….",
  "can": [
   "I can say Het is de liefde die de wereld regeert.",
   "I can say Tom was degene die vroeg wegging.",
   "I can choose die or dat after the focused noun."
  ],
  "words": [
   [
    "liefde",
    "love",
    "n"
   ],
   [
    "karakter",
    "character",
    "n"
   ],
   [
    "verschil",
    "difference",
    "n"
   ],
   [
    "degene",
    "the one",
    "pron"
   ],
   [
    "schuld",
    "fault, blame",
    "n"
   ],
   [
    "geheim",
    "secret",
    "n"
   ],
   [
    "bedoeling",
    "intention, purpose",
    "n"
   ],
   [
    "eetlust",
    "appetite",
    "n"
   ],
   [
    "regeert",
    "rules",
    "v"
   ],
   [
    "noodzakelijk",
    "necessary",
    "adj"
   ],
   [
    "eeuwig",
    "forever, eternal",
    "adj"
   ],
   [
    "pas",
    "only then, not until",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Clefts: Het is … die / dat",
   "summary": "Dutch puts one element in focus with het is and a relative clause: Het is de liefde die de wereld regeert (“It is love that rules the world”).",
   "body": [
    "To stress one element, start with **Het is** (or **Het was**), name the element, and follow with a clause that begins with **die** or **dat**: **Het is de liefde die de wereld regeert** (“It is love that rules the world”). The clause tells what the focused element does.",
    "After a **de** noun the clause uses **die** (**de liefde die**); after a **het** noun it uses **dat** (**het karakter dat**): **Het is het karakter dat het verschil maakt** (“It is the character that makes the difference”).",
    "For a person, **degene die** works as “the one who”: **Tom was degene die vroeg wegging** (“It was Tom who left early”). The verb of the relative clause comes late, as in any subordinate clause.",
    "Another way to give weight is **het is … dat**: **Het is jouw schuld dat ik mijn eetlust kwijt ben** (“Thanks to you I've lost my appetite”) and **Het is geen geheim dat Tom het niet met je eens is** (“It's no secret that Tom doesn't agree with you”). With **pas** you stress time: **Hij kwam pas toen ik belde** (“It was not until I called that he came”)."
   ],
   "ex": [
    [
     "Het is de liefde die de wereld regeert.",
     "It is love that rules the world."
    ],
    [
     "Het is het karakter dat het verschil maakt.",
     "It is the character that makes the difference."
    ],
    [
     "Tom was degene die vroeg wegging.",
     "It was Tom who left early."
    ],
    [
     "Het is jouw schuld dat ik mijn eetlust kwijt ben.",
     "Thanks to you I've lost my appetite."
    ],
    [
     "Het is geen geheim dat Tom het niet met je eens is.",
     "It's no secret that Tom doesn't agree with you."
    ],
    [
     "Hij kwam pas toen ik belde.",
     "It was not until I called that he came."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: It is love that rules the world.",
     [
      "Het is de liefde die de wereld regeert."
     ]
    ],
    [
     "Say in Dutch: It is the character that makes the difference.",
     [
      "Het is het karakter dat het verschil maakt."
     ]
    ],
    [
     "Say in Dutch: It was Tom who left early.",
     [
      "Tom was degene die vroeg wegging."
     ]
    ],
    [
     "Say in Dutch: It's no secret that Tom doesn't agree with you.",
     [
      "Het is geen geheim dat Tom het niet met je eens is."
     ]
    ],
    [
     "Say in Dutch: It was not until I called that he came.",
     [
      "Hij kwam pas toen ik belde."
     ]
    ]
   ],
   "mistake": [
    "Het is de liefde dat de wereld regeert.",
    "Het is de liefde die de wereld regeert.",
    "After a de noun the clause begins with die; dat follows a het noun such as het karakter."
   ]
  },
  "dialogue": {
   "title": "Wie maakt het verschil?",
   "lines": [
    [
     "A",
     "Het is jouw schuld dat ik mijn eetlust kwijt ben.",
     "Thanks to you I've lost my appetite."
    ],
    [
     "B",
     "Tom was degene die vroeg wegging.",
     "It was Tom who left early."
    ],
    [
     "A",
     "Het is geen geheim dat Tom het niet met je eens is.",
     "It's no secret that Tom doesn't agree with you."
    ],
    [
     "B",
     "Hij kwam pas toen ik belde.",
     "It was not until I called that he came."
    ],
    [
     "A",
     "Het is het karakter dat het verschil maakt.",
     "It is the character that makes the difference."
    ],
    [
     "B",
     "Het is de liefde die de wereld regeert.",
     "It is love that rules the world."
    ]
   ],
   "qs": [
    {
     "q": "Who left early?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What makes the difference?",
     "a": [
      "character",
      "the character"
     ]
    }
   ]
  },
  "text": {
   "title": "Wat telt",
   "kind": "Opinion",
   "paras": [
    [
     "Het is de liefde die de wereld regeert. Het is het karakter dat het verschil maakt.",
     "It is love that rules the world. It is the character that makes the difference."
    ],
    [
     "Het was nooit de bedoeling dat mensen eeuwig zouden leven.",
     "Humans were never meant to live forever."
    ],
    [
     "Het is niet noodzakelijk dat nu te doen.",
     "It isn't necessary to do that now."
    ]
   ],
   "qs": [
    {
     "q": "What rules the world?",
     "a": [
      "love"
     ]
    },
    {
     "q": "What was never meant?",
     "a": [
      "to live forever",
      "that people live forever"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short reflection in Dutch (100–130 words) that puts one thing at a time in focus with a cleft: what rules the world, what makes the difference and who left early.",
   "sub": "Uses Het is … die / dat and degene die, with die after a de noun and dat after a het noun.",
   "use": [
    "liefde",
    "karakter",
    "verschil"
   ],
   "model": [
    "Men zegt vaak dat geld de wereld regeert. Ik geloof dat niet. Het is de liefde die de wereld regeert, ook al zie je dat niet elke dag in de krant. Vorige week vierde mijn oma haar negentigste verjaardag. Het was mijn broer die de dure cadeaus had gekocht, maar hij was ook degene die vroeg wegging, omdat hij nog moest werken. Het was mijn nichtje van zes dat de hele avond naast oma bleef zitten en haar hand vasthield. Toen ik oma later vroeg wat ze het mooiste cadeau vond, hoefde ze niet lang na te denken. Het zijn niet de dingen die we ons herinneren, zei ze, maar de mensen. Uiteindelijk is het dus het karakter dat het verschil maakt, en niet de prijs.",
    "The model builds its argument on clefts, with die after de words and plurals (de liefde die, de dingen die), dat after het words (het karakter dat, mijn nichtje dat) and degene die for a person."
   ]
  }
 }
]);
