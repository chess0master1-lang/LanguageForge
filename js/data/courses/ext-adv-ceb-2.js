import { advBlock } from './_adv.js';

// Cebuano B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CEB_2 = advBlock('ceb', 32, [
 {
  "level": "A1",
  "title": "Modagan ta, modagan mi: who and which one",
  "goal": "Say who will do something and point to one person or thing with ni, na and to.",
  "can": [
   "Use ta, mo, mi, sila and siya after the verb: Modagan ta, Modagan mi",
   "Point with ni, na and to: Modagan ni siya, Modagan na sila",
   "Use ning tawo and tong tawo for this person and that person yonder"
  ],
  "words": [
   [
    "modagan",
    "will run",
    "v"
   ],
   [
    "tawo",
    "person",
    "n"
   ],
   [
    "ta",
    "you and I",
    "pron"
   ],
   [
    "mo",
    "you and your companion",
    "pron"
   ],
   [
    "mi",
    "we",
    "pron"
   ],
   [
    "sila",
    "they",
    "pron"
   ],
   [
    "siya",
    "he, she",
    "pron"
   ],
   [
    "ni",
    "this",
    "dem"
   ],
   [
    "na",
    "that",
    "dem"
   ],
   [
    "to",
    "that (yonder)",
    "dem"
   ],
   [
    "kini",
    "this",
    "dem"
   ],
   [
    "kana",
    "that",
    "dem"
   ],
   [
    "tong",
    "that yonder (before a noun)",
    "dem"
   ],
   [
    "ning",
    "this (before a noun)",
    "dem"
   ]
  ],
  "grammar": {
   "title": "Who and which one: ta, mo, mi and ni, na, to",
   "summary": "Modagan ta means You and I will run: the verb comes first, then who.",
   "body": [
    "Cebuano puts the verb first, as the documented VSO order says, and the person after it: **Modagan ta** (You and I will run), **Modagan mo** (You and your companion will run), **Modagan mi** (We will run), **Modagan na sila** (They will run). The pronoun ta includes the listener; mo is \"you\" with a companion.",
    "A pointing word can stand for the runner. **Modagan ni** (This will run) and **Modagan na** (That will run) use ni for \"this\" and na for \"that\". Add **siya** or **sila** for one person or a group: **Modagan ni siya** (This one will run), **Modagan ni sila** (This group will run).",
    "Before a noun the pointing word joins with it: **Modagan ning tawo** (This person will run), **Modagan tong tawo** (That person yonder will run), **Modagan nang tawhana** (That particular person will run). The same pointing can come first: **Kana modagan** (That will run), **Kiri modagan** (This one nearer to me will run).",
    "A name can follow the pointing word: **Modagan ni si Joseph** (This Joseph will run)."
   ],
   "ex": [
    [
     "Modagan ta.",
     "You and I will run."
    ],
    [
     "Modagan mo.",
     "You and your companion will run."
    ],
    [
     "Modagan na sila.",
     "They will run."
    ],
    [
     "Modagan ni siya.",
     "This one will run."
    ],
    [
     "Modagan ni sila.",
     "This group will run."
    ],
    [
     "Modagan ning tawo.",
     "This person will run."
    ],
    [
     "Modagan tong tawo.",
     "That person yonder will run."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano: You and I will run.",
     [
      "Modagan ta."
     ]
    ],
    [
     "Say in Cebuano: You and your companion will run.",
     [
      "Modagan mo."
     ]
    ],
    [
     "Say in Cebuano: We will run.",
     [
      "Modagan mi."
     ]
    ],
    [
     "Say in Cebuano: They will run.",
     [
      "Modagan na sila."
     ]
    ],
    [
     "Say in Cebuano: This person will run.",
     [
      "Modagan ning tawo."
     ]
    ],
    [
     "Say in Cebuano: That person yonder will run.",
     [
      "Modagan tong tawo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kinsay modagan?",
   "lines": [
    [
     "A",
     "Kinsay modagan?",
     "Who will run?"
    ],
    [
     "B",
     "Modagan ni siya.",
     "This one will run."
    ],
    [
     "A",
     "Modagan mo?",
     "Will you and your companion run?"
    ],
    [
     "B",
     "Modagan mi.",
     "We will run."
    ],
    [
     "A",
     "Modagan na sila.",
     "They will run."
    ],
    [
     "B",
     "Modagan ta.",
     "You and I will run."
    ]
   ],
   "qs": [
    {
     "q": "Who will run, according to B at first?",
     "a": [
      "This one",
      "One person"
     ]
    },
    {
     "q": "Does B say they themselves will run?",
     "a": [
      "Yes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences saying who will run: you and a friend, your group, one person and a group you point to. Use ta, mi, sila and at least one of ni, ning or tong. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer puts modagan first, then the person, and uses ni, ning or tong to point.",
   "use": [
    "modagan"
   ],
   "model": [
    "Modagan mi. Modagan ta. Modagan mo. Modagan ni siya. Modagan ning tawo. Modagan tong tawo.",
    "The model keeps the verb first and varies the person and the pointing word."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: palihog, intawon and blunt commands",
  "goal": "Tell a blunt order from a polite request and ask for a name courteously.",
  "can": [
   "Say Palihog hawa and Palihog lingkod for polite requests",
   "Soften a request with intawon: Pagdali intawon",
   "Ask for a name politely with Kinsa to gani ka?"
  ],
  "words": [
   [
    "palihog",
    "please",
    "particle"
   ],
   [
    "intawon",
    "please (softener)",
    "particle"
   ],
   [
    "hilom",
    "quiet",
    "adj"
   ],
   [
    "pasagdi",
    "leave alone",
    "v"
   ],
   [
    "hawa",
    "leave",
    "v"
   ],
   [
    "duawa",
    "visit",
    "v"
   ],
   [
    "gani",
    "(softening particle)",
    "particle"
   ],
   [
    "pagdali",
    "hurry",
    "v"
   ],
   [
    "sibog",
    "move on",
    "v"
   ]
  ],
  "grammar": {
   "title": "Blunt orders and polite requests",
   "summary": "Hilom diha! is a blunt order; Palihog hawa is the polite version of a request.",
   "body": [
    "A blunt order in Cebuano is the verb or a short phrase, often with an exclamation mark: **Hilom diha!** (Shut up!), **Pasagdi ko!** (Leave me alone!). Use these only with someone who will not mind.",
    "The polite version adds **palihog** (please): **Palihog hawa** (Please just leave), **Palihog lingkod** (Please sit down), **Palihog nunot kanako** (Please join me), **Duawa ko palihog** (Please visit me). Palihog can come before or after the request.",
    "A second softener is **intawon**: **Pagdali intawon** (Please come quickly), **Sibog na intawon** (Please move on). With a negative the order is **Ayaw intawon hawa** (Please don't leave) or **Ayaw ug hawa palihog**.",
    "The same courtesy applies to questions. **Unsay imong ngalan?** (What is your name?) is direct; **Kinsa to gani ka?** (May I know your name again?) is the courteous way to ask again. To decline politely say **Salamat na lang** (Thanks anyway)."
   ],
   "ex": [
    [
     "Hilom diha!",
     "Shut up!"
    ],
    [
     "Pasagdi ko!",
     "Leave me alone!"
    ],
    [
     "Palihog hawa.",
     "Please just leave."
    ],
    [
     "Palihog lingkod.",
     "Please sit down."
    ],
    [
     "Pagdali intawon.",
     "Please come quickly."
    ],
    [
     "Ayaw intawon hawa.",
     "Please don't leave."
    ],
    [
     "Unsay imong ngalan?",
     "What is your name?"
    ],
    [
     "Kinsa to gani ka?",
     "May I know your name again?"
    ]
   ],
   "drills": [
    [
     "Say in Cebuano, as a blunt order: Shut up!",
     [
      "Hilom diha!"
     ]
    ],
    [
     "Say in Cebuano, politely: Please just leave.",
     [
      "Palihog hawa."
     ]
    ],
    [
     "Say in Cebuano, politely: Please sit down.",
     [
      "Palihog lingkod."
     ]
    ],
    [
     "Say in Cebuano, politely: Please don't leave.",
     [
      "Ayaw intawon hawa.",
      "Ayaw ug hawa palihog."
     ]
    ],
    [
     "Say in Cebuano, politely: Please come quickly.",
     [
      "Pagdali intawon."
     ]
    ],
    [
     "Ask politely for someone's name again.",
     [
      "Kinsa to gani ka?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Palihog lingkod",
   "lines": [
    [
     "A",
     "Maayong buntag!",
     "Good morning!"
    ],
    [
     "B",
     "Maayong buntag!",
     "Good morning!"
    ],
    [
     "A",
     "Palihog lingkod.",
     "Please sit down."
    ],
    [
     "B",
     "Salamat.",
     "Thanks."
    ],
    [
     "A",
     "Kinsa to gani ka?",
     "May I know your name again?"
    ],
    [
     "B",
     "Jack akong ngalan.",
     "My name is Jack."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to do?",
     "a": [
      "Sit down"
     ]
    },
    {
     "q": "What is B's name?",
     "a": [
      "Jack"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A visitor you have just met comes into your home office and is still standing. Politely invite them to take a seat.",
    "criteria": [
     "Includes the politeness word palihog",
     "Asks them to sit (lingkod) rather than barking a bare order"
    ],
    "model": [
     "Palihog lingkod.",
     "Please sit down."
    ],
    "evidence": [
     "Palihog lingkod.",
     "Please sit down."
    ]
   },
   {
    "prompt": "Your friend is walking away slowly and you are in a hurry. Ask them courteously to come quickly.",
    "criteria": [
     "Includes the softener intawon",
     "Asks them to hurry (pagdali) in a courteous, not blunt, way"
    ],
    "model": [
     "Pagdali intawon.",
     "Please come quickly."
    ],
    "evidence": [
     "Pagdali intawon.",
     "Please come quickly."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: nagpahibalo and official announcements",
  "goal": "Recognise formal announcement verbs and titles and tell them from the plain nag-ingon nga.",
  "can": [
   "Read nagpahibalo and gipahibalo as official announcing",
   "Read a title before si and a name",
   "Contrast Si Tom nag-ingon nga … with an official announcement"
  ],
  "words": [
   [
    "nagpahibalo",
    "announced",
    "v"
   ],
   [
    "gipahibalo",
    "was announced",
    "v"
   ],
   [
    "presidente",
    "president",
    "n"
   ],
   [
    "senador",
    "senator",
    "n"
   ],
   [
    "pamahayag",
    "statement",
    "n"
   ],
   [
    "sekretarya",
    "secretary",
    "n"
   ],
   [
    "kandidatura",
    "candidacy",
    "n"
   ],
   [
    "tropa",
    "troops",
    "n"
   ],
   [
    "naglaraw",
    "planned",
    "v"
   ],
   [
    "mobiya",
    "will leave",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal register: official announcements",
   "summary": "Si Tom nag-ingon nga … is plain; the Presidente … nagpahibalo nga … is an official announcement.",
   "body": [
    "In everyday reporting Cebuano uses **nag-ingon nga** (said that): **Si Tom nag-ingon nga gikapoy kaayo si Mary** (Tom said Mary is very tired). The speaker is a private person and the name follows **si**.",
    "Official announcements use **nagpahibalo** (announced): **Ang kasamtangang senador ug Unang Ginang sa Argentin nga si Cristina Fernandez de Kirchner nagpahibalo sa iyang kandidatura sa pagkapresidente kagahapon sa gabii sa La Plata.** The person is introduced with a title (senador, Unang Ginang) followed by **nga si** and the name.",
    "The passive **gipahibalo** announces what an institution did: **Kaniadto gipahibalo sa Nigeria nga naglaraw kini nga moapil sa AfCFTA** (Nigeria previously announced it planned to join the AfCFTA). The country is marked with sa and the plan follows nga.",
    "A full formal sentence also names the channel: **Ang Presidente sa Estados Unidos nga si Donald Trump, sa usa ka pamahayag nga gihatod pinaagi sa sekretarya sa prensa, nagpahibalo nga ang mga tropa sa Estados Unidos mobiya na sa Syria.** Compare it with the plain nag-ingon nga to feel the shift in register."
   ],
   "ex": [
    [
     "Si Tom nag-ingon nga gikapoy kaayo si Mary.",
     "Tom said Mary is very tired."
    ],
    [
     "Kaniadto gipahibalo sa Nigeria nga naglaraw kini nga moapil sa AfCFTA sa semana nga mosangput sa summit.",
     "Nigeria previously announced it planned to join the AfCFTA in the week leading up to the summit."
    ],
    [
     "Ang kasamtangang senador ug Unang Ginang sa Argentin nga si Cristina Fernandez de Kirchner nagpahibalo sa iyang kandidatura sa pagkapresidente kagahapon sa gabii sa La Plata, usa ka siyudad nga 50 kilometro (31 milya) ang layo gikan sa Buenos Aires.",
     "Current senator and Argentine First Lady Cristina Fernandez de Kirchner announced her candidacy for president yesterday evening in La Plata, a city 50 kilometres (31 miles) from Buenos Aires."
    ],
    [
     "Sa uwahing bahin sa Dominggo, ang Presidente sa Estados Unidos nga si Donald Trump, sa usa ka pamahayag nga gihatod pinaagi sa sekretarya sa prensa, nagpahibalo nga ang mga tropa sa Estados Unidos mobiya na sa Syria.",
     "Late on Sunday, the United States President Donald Trump announced in a statement through the press secretary that US troops would leave Syria."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano, in plain speech: Tom said Mary is very tired.",
     [
      "Si Tom nag-ingon nga gikapoy kaayo si Mary."
     ]
    ],
    [
     "Say in Cebuano, in official style: Nigeria previously announced it planned to join the AfCFTA in the week leading up to the summit.",
     [
      "Kaniadto gipahibalo sa Nigeria nga naglaraw kini nga moapil sa AfCFTA sa semana nga mosangput sa summit."
     ]
    ],
    [
     "Say in Cebuano: nagpahibalo sa iyang kandidatura (announced her candidacy).",
     [
      "nagpahibalo sa iyang kandidatura"
     ]
    ],
    [
     "Say in Cebuano: the President of the United States, Donald Trump.",
     [
      "ang Presidente sa Estados Unidos nga si Donald Trump"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Unsay gipahibalo?",
   "lines": [
    [
     "A",
     "Unsay gipahibalo?",
     "What was announced?"
    ],
    [
     "B",
     "Gipahibalo nga ang mga tropa mobiya na.",
     "It was announced that the troops will leave."
    ],
    [
     "A",
     "Kinsay nagpahibalo?",
     "Who announced it?"
    ],
    [
     "B",
     "Ang Presidente nga si Donald Trump nagpahibalo.",
     "President Donald Trump announced it."
    ],
    [
     "A",
     "Si Tom nag-ingon nga gikapoy kaayo si Mary.",
     "Tom said Mary is very tired."
    ],
    [
     "B",
     "Ayaw intawon!",
     "Oh no!"
    ]
   ],
   "qs": [
    {
     "q": "Who announced that the troops would leave?",
     "a": [
      "The President, Donald Trump"
     ]
    },
    {
     "q": "What did Tom say?",
     "a": [
      "That Mary is very tired"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Chatting with a friend, you pass on that Tom said Mary is very tired.",
    "criteria": [
     "Uses the plain reporting form nag-ingon nga",
     "Names Tom with si and says Mary is very tired"
    ],
    "model": [
     "Si Tom nag-ingon nga gikapoy kaayo si Mary.",
     "Tom said Mary is very tired."
    ],
    "evidence": [
     "Si Tom nag-ingon nga gikapoy kaayo si Mary.",
     "Tom said Mary is very tired."
    ]
   },
   {
    "prompt": "You are writing a news bulletin and must report that Nigeria had earlier announced its plan to join the AfCFTA.",
    "criteria": [
     "Uses the official announcing verb form gipahibalo, not nag-ingon",
     "Marks the country with sa and follows with nga for the plan"
    ],
    "model": [
     "Kaniadto gipahibalo sa Nigeria nga naglaraw kini nga moapil sa AfCFTA sa semana nga mosangput sa summit.",
     "Nigeria previously announced it planned to join the AfCFTA in the week leading up to the summit."
    ],
    "evidence": [
     "Kaniadto gipahibalo sa Nigeria nga naglaraw kini nga moapil sa AfCFTA sa semana nga mosangput sa summit.",
     "Nigeria previously announced it planned to join the AfCFTA in the week leading up to the summit."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal speech particles and formal written register",
  "goal": "Tell the short spoken particles oy, man, gyud and ra from written news and manual style.",
  "can": [
   "Read oy, man, gyud and raba in spoken lines",
   "Read a written sentence with nagpasabut nga and kinahanglan",
   "Choose between speech style and written style"
  ],
  "words": [
   [
    "oy",
    "hey (calling attention)",
    "particle"
   ],
   [
    "man",
    "(emphasis particle)",
    "particle"
   ],
   [
    "gyud",
    "for sure",
    "particle"
   ],
   [
    "gyod",
    "really",
    "particle"
   ],
   [
    "malas",
    "unfortunate",
    "adj"
   ],
   [
    "tambok",
    "fat",
    "adj"
   ],
   [
    "motoo",
    "believe",
    "v"
   ],
   [
    "nagpasabut",
    "means",
    "v"
   ],
   [
    "silot",
    "sanction",
    "n"
   ],
   [
    "mapalit",
    "can be bought",
    "v"
   ],
   [
    "eroplano",
    "aeroplane",
    "n"
   ],
   [
    "pag-uyon",
    "approval",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal speech and formal written register",
   "summary": "Dili oy, dili man tambok si Laurie is spoken; Ang mga internasyonal nga silot nagpasabut nga … is written.",
   "body": [
    "Spoken Cebuano is full of short particles. **Oy** and **man** appear in **Dili oy, dili man tambok si Laurie** (No, Laurie isn't fat). **Gyud** and **gyod** add emphasis: **Buhaton ko gyud na** (I'll do it for sure) and **Malas gyod kaayo!** (That is so unfortunate!).",
    "**Raba** appears in a challenge: **Hala dili raba motoo** (Uhuh, you do not believe it?). Short exclamations such as **Yawa ra!** (Is that really true!) belong to the same casual register.",
    "Written Cebuano, as in news or reports, leaves these particles out and builds longer sentences with **nga**: **Ang mga internasyonal nga silot nagpasabut nga dili mapalit ang bag-ong mga eroplano** (International sanctions have meant that new aircraft cannot be purchased).",
    "Formal workplace writing uses **kinahanglan** and abstract nouns: **Kinahanglan kanunay makuha sa mga trabahante ang pag-uyon sa ilang mga labaw alang sa bisan unsang desisyon nga ilang himuon** (Workers must often get their superiors' approval for any decisions they make). Use the particles with friends and the written pattern in reports."
   ],
   "ex": [
    [
     "Dili oy, dili man tambok si Laurie.",
     "No, Laurie isn't fat."
    ],
    [
     "Buhaton ko gyud na.",
     "I'll do it for sure."
    ],
    [
     "Malas gyod kaayo!",
     "That is so unfortunate!"
    ],
    [
     "Hala dili raba motoo.",
     "Uhuh, you do not believe it?"
    ],
    [
     "Ang mga internasyonal nga silot nagpasabut nga dili mapalit ang bag-ong mga eroplano.",
     "International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "Kinahanglan kanunay makuha sa mga trabahante ang pag-uyon sa ilang mga labaw alang sa bisan unsang desisyon nga ilang himuon, ug gilauman nga magtinumanon sila sa mga panudlo sa ilang labaw ug walay pagduhaduha.",
     "Workers must often get their superiors' approval for any decisions they make, and are expected to obey their superiors' instructions without question."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano, in speech: I'll do it for sure.",
     [
      "Buhaton ko gyud na."
     ]
    ],
    [
     "Say in Cebuano, in speech: That is so unfortunate!",
     [
      "Malas gyod kaayo!"
     ]
    ],
    [
     "Say in Cebuano, in speech: No, Laurie isn't fat.",
     [
      "Dili oy, dili man tambok si Laurie."
     ]
    ],
    [
     "Say in Cebuano, in writing: International sanctions have meant that new aircraft cannot be purchased.",
     [
      "Ang mga internasyonal nga silot nagpasabut nga dili mapalit ang bag-ong mga eroplano."
     ]
    ],
    [
     "Say in Cebuano, in speech: Uhuh, you do not believe it?",
     [
      "Hala dili raba motoo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sa suba ug sa opisina",
   "lines": [
    [
     "A",
     "Buhaton ko gyud na.",
     "I'll do it for sure."
    ],
    [
     "B",
     "Hala dili raba motoo.",
     "Uhuh, you do not believe it?"
    ],
    [
     "A",
     "Dili oy, dili man tambok si Laurie.",
     "No, Laurie isn't fat."
    ],
    [
     "B",
     "Malas gyod kaayo!",
     "That is so unfortunate!"
    ],
    [
     "A",
     "Ang mga internasyonal nga silot nagpasabut nga dili mapalit ang bag-ong mga eroplano.",
     "International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "B",
     "Yawa ra!",
     "Is that really true!"
    ]
   ],
   "qs": [
    {
     "q": "What does A say for sure?",
     "a": [
      "That they will do it"
     ]
    },
    {
     "q": "What do the sanctions mean?",
     "a": [
      "New aircraft cannot be purchased"
     ]
    }
   ]
  },
  "text": {
   "title": "Sa trabaho",
   "kind": "Article",
   "paras": [
    [
     "Ang mga internasyonal nga silot nagpasabut nga dili mapalit ang bag-ong mga eroplano.",
     "International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "Kinahanglan kanunay makuha sa mga trabahante ang pag-uyon sa ilang mga labaw alang sa bisan unsang desisyon nga ilang himuon, ug gilauman nga magtinumanon sila sa mga panudlo sa ilang labaw ug walay pagduhaduha.",
     "Workers must often get their superiors' approval for any decisions they make, and are expected to obey their superiors' instructions without question."
    ],
    [
     "Ayaw kalimot og butang og ekstra nga mga bayranan sa dungag nga mga visa, departure tax, ground transportation, ug uban pa sa tanan lugar gawas sa Africa.",
     "Don't forget to add in the extra costs of additional visas, departure taxes, ground transportation, etc. for all those places outside of Africa."
    ]
   ],
   "qs": [
    {
     "q": "What must workers get before a decision?",
     "a": [
      "Their superiors' approval"
     ]
    },
    {
     "q": "What should you not forget when travelling?",
     "a": [
      "The extra costs of visas and other fees"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Talking with a friend, you promise emphatically that you will certainly do the thing they asked.",
    "criteria": [
     "Uses the spoken emphasis particle gyud",
     "Promises to do it (buhaton ko)"
    ],
    "model": [
     "Buhaton ko gyud na.",
     "I'll do it for sure."
    ],
    "evidence": [
     "Buhaton ko gyud na.",
     "I'll do it for sure."
    ]
   },
   {
    "prompt": "You are writing a formal report and must state that international sanctions mean new aircraft cannot be purchased.",
    "criteria": [
     "Uses the written nga pattern with nagpasabut nga",
     "Has no spoken particles such as oy, gyud or raba"
    ],
    "model": [
     "Ang mga internasyonal nga silot nagpasabut nga dili mapalit ang bag-ong mga eroplano.",
     "International sanctions have meant that new aircraft cannot be purchased."
    ],
    "evidence": [
     "Ang mga internasyonal nga silot nagpasabut nga dili mapalit ang bag-ong mga eroplano.",
     "International sanctions have meant that new aircraft cannot be purchased."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Numbers and trends: ika-, tali sa … ngadto sa, porsyento",
  "goal": "Give ranks, centuries, ranges and shares with ordinal and figure patterns.",
  "can": [
   "Say ika-8 nga siglo and ikatulong pinakadako",
   "Give a range with tali sa … ngadto sa …",
   "Say a share with 3% and isa ka gatos ka porsyento"
  ],
  "words": [
   [
    "siglo",
    "century",
    "n"
   ],
   [
    "ika-",
    "ordinal prefix",
    "particle"
   ],
   [
    "ikatulong",
    "third",
    "adj"
   ],
   [
    "ikaduhang",
    "second",
    "adj"
   ],
   [
    "pinakadako",
    "biggest",
    "adj"
   ],
   [
    "populasyon",
    "population",
    "n"
   ],
   [
    "milyon",
    "million",
    "num"
   ],
   [
    "porsyento",
    "percent",
    "n"
   ],
   [
    "gatos",
    "hundred",
    "num"
   ],
   [
    "tali",
    "between",
    "prep"
   ],
   [
    "ngadto",
    "to, until",
    "prep"
   ],
   [
    "kopya",
    "copy",
    "n"
   ],
   [
    "pantalan",
    "port",
    "n"
   ],
   [
    "nasod",
    "country",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise description of numbers and ranks",
   "summary": "Ang Izmir ang ikatulong pinakadako nga siyudad names a rank with ika- and pinakadako.",
   "body": [
    "A rank is built from **ika-** and a number, plus **pinakadako** (biggest): **Ang Izmir ang ikatulong pinakadako nga siyudad sa Turkey nga adunay populasyon nga moabot og 3.7 milyon, ang ikaduhang pinakadako nga mga pantalan sunod sa Istanbul** (İzmir is the third largest city in Turkey with a population of around 3.7 million, the second biggest port after Istanbul).",
    "A century is **ika-** with a numeral and **nga siglo**: **sukad sa ika-8 nga siglo** (since the 8th century) in **Ang paglantaw sa cherry blossom, nga nailhang hanami, kay parte na sa kultura sa Hapon sukad sa ika-8 nga siglo**, and **Sa ika-18 nga siglo, nakita sa Cambodia nga naduot kini taliwala sa duha ka kusgang silingang mga nasod**. Note the linker **ka** after a number: **duha ka kusgang silingang mga nasod**.",
    "A range uses **tali sa … ngadto sa …**: **Tali sa 150 ngadto sa 200 ka mga kopya ang nahimo tibuok gabie** (Between 150 and 200 copies were made through the night). A share is the figure and **%** or **porsyento**: **nahilakip sa 3% sa nasod** (includes 3% of the country) and **isa ka gatos ka porsyento nga kasiguroan** (one-hundred percent certainty).",
    "The verbs of reaching are **moabot og** for an approximate size, as in the İzmir sentence. Combine these patterns when you describe a city, a period and a trend in one paragraph."
   ],
   "ex": [
    [
     "Ang Izmir ang ikatulong pinakadako nga siyudad sa Turkey nga adunay populasyon nga moabot og 3.7 milyon, ang ikaduhang pinakadako nga mga pantalan sunod sa Istanbul, ug maayo kini nga sentro sa transportasyon.",
     "İzmir is the third largest city in Turkey with a population of around 3.7 million, the second biggest port after Istanbul, and a very good transport hub."
    ],
    [
     "Ang paglantaw sa cherry blossom, nga nailhang hanami, kay parte na sa kultura sa Hapon sukad sa ika-8 nga siglo.",
     "Cherry blossom viewing, known as hanami, has been a part of Japanese culture since the 8th century."
    ],
    [
     "Sa ika-18 nga siglo, nakita sa Cambodia nga naduot kini taliwala sa duha ka kusgang silingang mga nasod, ang Thailand ug Vietnam.",
     "During the 18th century Cambodia found itself squeezed between two powerful neighbors, Thailand and Vietnam."
    ],
    [
     "Tali sa 150 ngadto sa 200 ka mga kopya ang nahimo tibuok gabie, nga nailhan na karong \"mga Dunlap broadside\".",
     "Through the night between 150 and 200 copies were made, now known as \"Dunlap broadsides\"."
    ],
    [
     "Ang Uropanhong Turko (sidlakang Thrace o Rumelia sa Balkanhong dawis) nahilakip sa 3% sa nasod.",
     "European Turkey (eastern Thrace or Rumelia in the Balkan peninsula) includes 3% of the country."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano: the third biggest city.",
     [
      "ikatulong pinakadako nga siyudad"
     ]
    ],
    [
     "Say in Cebuano: since the 8th century.",
     [
      "sukad sa ika-8 nga siglo"
     ]
    ],
    [
     "Say in Cebuano: between 150 and 200 copies.",
     [
      "Tali sa 150 ngadto sa 200 ka mga kopya"
     ]
    ],
    [
     "Say in Cebuano: includes 3% of the country.",
     [
      "nahilakip sa 3% sa nasod"
     ]
    ],
    [
     "Say in Cebuano: in the 18th century.",
     [
      "Sa ika-18 nga siglo"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mga numero sa siyudad",
   "lines": [
    [
     "A",
     "Unsa ang Izmir?",
     "What is İzmir?"
    ],
    [
     "B",
     "Ang Izmir ang ikatulong pinakadako nga siyudad sa Turkey.",
     "İzmir is the third largest city in Turkey."
    ],
    [
     "A",
     "Pila ang populasyon?",
     "How big is the population?"
    ],
    [
     "B",
     "Ang populasyon moabot og 3.7 milyon.",
     "The population is around 3.7 million."
    ],
    [
     "A",
     "Ang Cambodia sa unsang siglo naduot?",
     "In which century was Cambodia squeezed?"
    ],
    [
     "B",
     "Sa ika-18 nga siglo, naduot kini taliwala sa duha ka kusgang silingang mga nasod.",
     "In the 18th century it was squeezed between two powerful neighbours."
    ]
   ],
   "qs": [
    {
     "q": "What rank does İzmir hold among Turkish cities?",
     "a": [
      "Third largest"
     ]
    },
    {
     "q": "In which century was Cambodia squeezed between two neighbours?",
     "a": [
      "The 18th"
     ]
    }
   ]
  },
  "text": {
   "title": "Mga numero ug siglo",
   "kind": "Article",
   "paras": [
    [
     "Ang Izmir ang ikatulong pinakadako nga siyudad sa Turkey nga adunay populasyon nga moabot og 3.7 milyon, ang ikaduhang pinakadako nga mga pantalan sunod sa Istanbul, ug maayo kini nga sentro sa transportasyon.",
     "İzmir is the third largest city in Turkey with a population of around 3.7 million, the second biggest port after Istanbul, and a very good transport hub."
    ],
    [
     "Ang paglantaw sa cherry blossom, nga nailhang hanami, kay parte na sa kultura sa Hapon sukad sa ika-8 nga siglo.",
     "Cherry blossom viewing, known as hanami, has been a part of Japanese culture since the 8th century."
    ],
    [
     "Tali sa 150 ngadto sa 200 ka mga kopya ang nahimo tibuok gabie, nga nailhan na karong \"mga Dunlap broadside\".",
     "Through the night between 150 and 200 copies were made, now known as \"Dunlap broadsides\"."
    ]
   ],
   "qs": [
    {
     "q": "How many copies were made through the night?",
     "a": [
      "Between 150 and 200"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences describing a city or an event with a rank, a century, a range and a share. Use ika- or ikatulo, nga siglo and tali sa … ngadto sa …. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer gives a rank with ika- and pinakadako, a century with ika-… nga siglo, and a range or share with the attested patterns.",
   "use": [
    "siglo",
    "populasyon"
   ],
   "model": [
    "Ang Izmir ang ikatulong pinakadako nga siyudad sa Turkey nga adunay populasyon nga moabot og 3.7 milyon. Tali sa 150 ngadto sa 200 ka mga kopya ang nahimo tibuok gabie. Ang paglantaw sa cherry blossom kay parte na sa kultura sa Hapon sukad sa ika-8 nga siglo.",
    "The model combines a rank, a range and a century in attested patterns."
   ]
  }
 }
]);
