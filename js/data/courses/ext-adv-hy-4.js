import { advBlock } from './_adv.js';

// Armenian B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HY_4 = advBlock('hy', 38, [
 {
  "level": "A1",
  "title": "Ի՞նչ գույնի է: colours and describing things",
  "goal": "Say and ask what colour something is, and describe things as big, small, new or old.",
  "can": [
   "Ask Ի՞նչ գույնի է …",
   "Describe things with կարմիր, կանաչ, կապույտ, սպիտակ, սև, մեծ, փոքր, նոր, հին",
   "Name a favourite colour: Կարմիրը իմ սիրելի գույնն է"
  ],
  "words": [
   [
    "գույն",
    "colour",
    "n",
    "guyn"
   ],
   [
    "կարմիր",
    "red",
    "adj",
    "karmir"
   ],
   [
    "կանաչ",
    "green",
    "adj",
    "kanačʻ"
   ],
   [
    "կապույտ",
    "blue",
    "adj",
    "kapuyt"
   ],
   [
    "սպիտակ",
    "white",
    "adj",
    "spitak"
   ],
   [
    "սև",
    "black",
    "adj",
    "sew"
   ],
   [
    "դեղին",
    "yellow",
    "adj",
    "deġin"
   ],
   [
    "մեքենա",
    "car",
    "n",
    "mekʻena"
   ],
   [
    "մեծ",
    "big",
    "adj",
    "mec"
   ],
   [
    "փոքր",
    "small",
    "adj",
    "pʻokʻr"
   ],
   [
    "նոր",
    "new",
    "adj",
    "nor"
   ],
   [
    "հին",
    "old (of things)",
    "adj",
    "hin"
   ],
   [
    "սիրելի",
    "favourite; dear",
    "adj",
    "sireli"
   ],
   [
    "խնձոր",
    "apple",
    "n",
    "xnjor"
   ]
  ],
  "grammar": {
   "title": "Colours, sizes and adjectives that never change",
   "summary": "An Armenian adjective keeps one form: Այս խնձորները կանաչ են։ (These apples are green.)",
   "body": [
    "In a full sentence the colour stands before **է** or **են** and does not change. One apple: **Այս խնձորը կանաչ է։** (This apple is green.) Several apples: **Այս խնձորները կանաչ են։** (These apples are green.) The noun and the verb become plural; **կանաչ** stays the same.",
    "Before a noun the adjective also stays the same: **Ես նոր մեքենա եմ ուզում։** (I want a new car.) **Դա հին ամսագիր է։** (That’s an old magazine.)",
    "To ask about a colour, say **Ի՞նչ գույնի է** (literally “of what colour is”) and then the thing: **Ի՞նչ գույնի է ձեր տունը։** (What color is your house?)",
    "When a colour is itself the thing you talk about, it takes the article **-ը** or **-ն**: **Դեղինը իմ սիրելի գույնն է։** (Yellow is my favorite color.) **Իմ սիրելի գույնը կանաչն է։** (My favorite color is green.)"
   ],
   "ex": [
    [
     "Այս խնձորը կանաչ է։",
     "Ays khndzory kanach e. — This apple is green."
    ],
    [
     "Այս խնձորները կանաչ են։",
     "Ays khndzornery kanach en. — These apples are green."
    ],
    [
     "Ի՞նչ գույնի է ձեր տունը։",
     "Inch guyni e dzer tuny? — What color is your house? (polite or plural)"
    ],
    [
     "Ես նոր մեքենա եմ ուզում։",
     "Yes nor mekena em uzum. — I want a new car."
    ],
    [
     "Դա հին ամսագիր է։",
     "Da hin amsagir e. — That’s an old magazine."
    ],
    [
     "Դեղինը իմ սիրելի գույնն է։",
     "Deghiny im sireli guynn e. — Yellow is my favorite color."
    ]
   ],
   "drills": [
    [
     "Say in Armenian: This cat is white.",
     [
      "Այս կատուն սպիտակ է։"
     ]
    ],
    [
     "Say in Armenian: These apples are green.",
     [
      "Այս խնձորները կանաչ են։"
     ]
    ],
    [
     "Say in Armenian: I want a new car.",
     [
      "Ես նոր մեքենա եմ ուզում։",
      "Նոր մեքենա եմ ուզում։"
     ]
    ],
    [
     "Ask a friend (use քո): What color is your house?",
     [
      "Ի՞նչ գույնի է քո տունը։"
     ]
    ],
    [
     "Say in Armenian: Tom’s bike is blue.",
     [
      "Թոմի հեծանիվը կապույտ է։"
     ]
    ],
    [
     "Say in Armenian: My favorite color is green.",
     [
      "Իմ սիրելի գույնը կանաչն է։",
      "Կանաչը իմ սիրելի գույնն է։"
     ]
    ]
   ],
   "mistake": [
    "Այս խնձորները կանաչներ են։",
    "Այս խնձորները կանաչ են։",
    "The adjective does not take the plural ending; only the noun and the verb are plural."
   ]
  },
  "dialogue": {
   "title": "What colour is it?",
   "lines": [
    [
     "A",
     "Ի՞նչ գույնի է քո տունը։",
     "Inch guyni e ko tuny? — What color is your house?"
    ],
    [
     "B",
     "Իմ տունը սպիտակ է։",
     "Im tuny spitak e. — My house is white."
    ],
    [
     "A",
     "Ի՞նչ գույնի է Թոմի հեծանիվը։",
     "Inch guyni e Tomi hetsanivy? — What color is Tom’s bicycle?"
    ],
    [
     "B",
     "Թոմի հեծանիվը կապույտ է։",
     "Tomi hetsanivy kapuyt e. — Tom’s bike is blue."
    ],
    [
     "A",
     "Կարմիրը իմ սիրելի գույնն է։ Ո՞րն է քոնը։",
     "Karmiry im sireli guynn e. Vorn e kony? — Red is my favorite color. What’s yours?"
    ],
    [
     "B",
     "Իմ սիրելի գույնը կանաչն է։",
     "Im sireli guyny kanachn e. — My favorite color is green."
    ],
    [
     "A",
     "Մեքենա ունե՞ս։",
     "Mekena unes? — Do you have a car?"
    ],
    [
     "B",
     "Այո, բայց այն հին է։ Ես նոր մեքենա եմ ուզում։",
     "Ayo, bayts ayn hin e. Yes nor mekena em uzum. — Yes, but it is old. I want a new car."
    ]
   ],
   "qs": [
    {
     "q": "What colour is Tom’s bike?",
     "a": [
      "blue",
      "It is blue"
     ]
    },
    {
     "q": "What is wrong with B’s car?",
     "a": [
      "it is old",
      "old"
     ]
    }
   ]
  },
  "text": {
   "title": "Իմ տունը",
   "kind": "Story",
   "paras": [
    [
     "Իմ անունը Մերի է։ Իմ տունը փոքր է, բայց ես շատ եմ սիրում այն։ Տունը սպիտակ է, իսկ դուռը կարմիր է։",
     "Im anuny Meri e. Im tuny pokr e, bayts yes shat em sirum ayn. Tuny spitak e, isk dury karmir e. — My name is Mary. My house is small, but I like it very much. The house is white and the door is red."
    ],
    [
     "Ես երկու կատու ունեմ։ Մեկը սպիտակ է, իսկ մյուսը սև է։ Նրանք շատ գեղեցիկ են։",
     "Yes yerku katu unem. Meky spitak e, isk myusy sev e. Nrank shat geghetsik en. — I have two cats. One is white and the other is black. They are very beautiful."
    ],
    [
     "Ես կապույտ մեքենա ունեմ։ Այն մեծ է, բայց հին է։ Ես նոր մեքենա եմ ուզում։",
     "Yes kapuyt mekena unem. Ayn mets e, bayts hin e. Yes nor mekena em uzum. — I have a blue car. It is big, but it is old. I want a new car."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the door?",
     "a": [
      "red"
     ]
    },
    {
     "q": "How many cats does Mary have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What does Mary want?",
     "a": [
      "a new car",
      "new car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and three things you have: their colour, their size, and whether they are new or old. Then name your favourite colour. Write 5–6 short sentences.",
   "sub": "A good answer uses at least three colours, մեծ or փոքր, and նոր or հին, keeps each adjective unchanged, and ends each sentence with the right form of է or են.",
   "use": [
    "սպիտակ",
    "փոքր",
    "նոր"
   ],
   "model": [
    "Իմ տունը սպիտակ է։ Այն փոքր է, բայց շատ գեղեցիկ է։ Իմ նոր մեքենան մեծ է և կապույտ։ Իմ հին սեղանը փոքր է և սև։ Իմ նոր պայուսակը փոքր է և կարմիր։ Իմ սիրելի գույնը կանաչն է։",
    "Short, correct sentences: each adjective keeps one form, and the favourite colour takes the article (կանաչն)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Կցանկանա՞ս գալ: invitations and arrangements",
  "goal": "Invite a friend, accept or decline, and agree on a day and a time.",
  "can": [
   "Invite with Կցանկանա՞ս … and Չե՞ս ուզում …",
   "Accept, or say Ես վաղը զբաղված եմ",
   "Fix a time: Արի ժամը երկուսին"
  ],
  "words": [
   [
    "երեկույթ",
    "party",
    "n",
    "erekuytʻ"
   ],
   [
    "հյուր",
    "guest",
    "n",
    "hyur"
   ],
   [
    "հրավիրված",
    "invited",
    "adj",
    "hravirvats"
   ],
   [
    "զբաղված",
    "busy",
    "adj",
    "zbaġvac"
   ],
   [
    "ազատ",
    "free, available",
    "adj",
    "azat"
   ],
   [
    "կիրակի",
    "Sunday",
    "n",
    "kiraki"
   ],
   [
    "կեսօր",
    "noon",
    "n",
    "kesōr"
   ],
   [
    "երեկոյան",
    "in the evening",
    "adv",
    "erekoyan"
   ],
   [
    "շուտ",
    "early; soon",
    "adv",
    "šut"
   ],
   [
    "միասին",
    "together",
    "adv",
    "miasin"
   ],
   [
    "երաժշտություն",
    "music",
    "n",
    "eražštutʻyun"
   ],
   [
    "սիրով",
    "with pleasure, gladly",
    "adv",
    "sirov"
   ],
   [
    "իհարկե",
    "of course",
    "adv",
    "iharke"
   ]
  ],
  "grammar": {
   "title": "Inviting with ցանկանալ and ուզել",
   "summary": "Put the plain infinitive after the inviting verb: Կցանկանա՞ս մնալ մեզ հետ: (Would you like to stay with us?)",
   "body": [
    "To invite a friend, use **Կցանկանա՞ս** (would you like) and the infinitive: **Կցանկանա՞ս մնալ մեզ հետ:** (Would you like to stay with us?) The polite or plural invitation can be softer still: **Կցանկանայի՞ք գալ։** (Would you like to come?)",
    "A negative question also invites: **Չե՞ս ուզում գալ։** (Don’t you want to come?) to a friend, and **Չե՞ք ուզում միանալ մեզ։** (Don’t you want to join us?) politely or to several people.",
    "Check whether the person is free first: **Դու զբաղվա՞ծ ես կիրակի կեսօրին:** (Are you busy on Sunday afternoon?) The question mark ՞ sits on the word you ask about. The answer can be **Ես վաղը զբաղված եմ։** (I’m busy tomorrow.)",
    "Give the time with **ժամը** and the ending **-ին**: **Արի ժամը երկուսին։** (Come at two.)"
   ],
   "ex": [
    [
     "Կցանկանա՞ս մնալ մեզ հետ:",
     "Ktsankanas mnal mez het? — Would you like to stay with us?"
    ],
    [
     "Կցանկանայի՞ք գալ։",
     "Ktsankanayik gal? — Would you like to come? (polite or plural)"
    ],
    [
     "Չե՞ս ուզում գալ։",
     "Ches uzum gal? — Don’t you want to come?"
    ],
    [
     "Դու զբաղվա՞ծ ես կիրակի կեսօրին:",
     "Du zbaghvats es kiraki kesorin? — Are you busy on Sunday afternoon?"
    ],
    [
     "Ես վաղը զբաղված եմ։",
     "Yes vaghy zbaghvats em. — I’m busy tomorrow."
    ],
    [
     "Արի ժամը երկուսին։",
     "Ari zhamy yerkusin. — Come at two."
    ]
   ],
   "drills": [
    [
     "Ask a friend: Would you like to stay with us?",
     [
      "Կցանկանա՞ս մնալ մեզ հետ:"
     ]
    ],
    [
     "Ask a friend: Don’t you want to come?",
     [
      "Չե՞ս ուզում գալ։"
     ]
    ],
    [
     "Say in Armenian: I’m busy tomorrow.",
     [
      "Ես վաղը զբաղված եմ։",
      "Վաղը զբաղված եմ։"
     ]
    ],
    [
     "Tell a friend: Come at two.",
     [
      "Արի ժամը երկուսին։",
      "Ժամը երկուսին արի։"
     ]
    ],
    [
     "Say in Armenian: We’ll come tomorrow.",
     [
      "Մենք վաղը կգանք։",
      "Վաղը կգանք։"
     ]
    ],
    [
     "Ask a friend: Are you busy on Sunday afternoon?",
     [
      "Դու զբաղվա՞ծ ես կիրակի կեսօրին:",
      "Զբաղվա՞ծ ես կիրակի կեսօրին:"
     ]
    ]
   ],
   "mistake": [
    "Կցանկանա՞ս մնում մեզ հետ:",
    "Կցանկանա՞ս մնալ մեզ հետ:",
    "After ցանկանալ the second verb is the infinitive (մնալ), not the form in -ում."
   ]
  },
  "dialogue": {
   "title": "A party on Sunday",
   "lines": [
    [
     "A",
     "Դու զբաղվա՞ծ ես կիրակի կեսօրին:",
     "Du zbaghvats es kiraki kesorin? — Are you busy on Sunday afternoon?"
    ],
    [
     "B",
     "Ոչ, ազատ եմ։",
     "Voch, azat em. — No, I’m free."
    ],
    [
     "A",
     "Մենք երեկույթ ունենք։ Չե՞ս ուզում գալ։",
     "Menk yerekuyt unenk. Ches uzum gal? — We’re having a party. Don’t you want to come?"
    ],
    [
     "B",
     "Սիրով կգամ։",
     "Sirov kgam. — I’ll gladly come."
    ],
    [
     "A",
     "Արի ժամը երկուսին։",
     "Ari zhamy yerkusin. — Come at two."
    ],
    [
     "B",
     "Լավ։ Կարո՞ղ եմ եղբորս հետ գալ։",
     "Lav. Karogh em yeghbors het gal? — OK. Can I come with my brother?"
    ],
    [
     "A",
     "Իհարկե։ Նա էլ է հրավիրված։",
     "Iharke. Na el e hravirvats. — Of course. He is invited too."
    ],
    [
     "B",
     "Շնորհակալություն։",
     "Shnorhakalutyun. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is happening on Sunday?",
     "a": [
      "a party",
      "party"
     ]
    },
    {
     "q": "Who is B bringing?",
     "a": [
      "his or her brother",
      "brother",
      "a brother"
     ]
    }
   ]
  },
  "text": {
   "title": "Հրավեր",
   "kind": "Letter",
   "paras": [
    [
     "Սիրելի Մերի, կիրակի օրը մենք երեկույթ ունենք մեր տանը։ Դու հրավիրված ես։",
     "Sireli Meri, kiraki ory menk yerekuyt unenk mer tany. Du hravirvats es. — Dear Mary, on Sunday we are having a party at our home. You are invited."
    ],
    [
     "Մենք ուզում ենք միասին թեյ խմել և երաժշտություն լսել։ Հյուրերը կգան ժամը երկուսին, բայց դու կարող ես շուտ գալ։",
     "Menk uzum enk miasin tey khmel yev yerazhshtutyun lsel. Hyurery kgan zhamy yerkusin, bayts du karogh es shut gal. — We want to drink tea and listen to music together. The guests will come at two, but you can come early."
    ],
    [
     "Եթե զբաղված ես, զանգիր ինձ վաղը երեկոյան։ Ես շատ եմ ուզում քեզ տեսնել։ Թոմ",
     "Yete zbaghvats es, zangir indz vaghy yerekoyan. Yes shat em uzum kez tesnel. Tom — If you are busy, call me tomorrow evening. I very much want to see you. Tom"
    ]
   ],
   "qs": [
    {
     "q": "When do the guests arrive?",
     "a": [
      "at two",
      "two",
      "two o’clock",
      "2"
     ]
    },
    {
     "q": "What should Mary do if she is busy?",
     "a": [
      "call tomorrow evening",
      "call Tom",
      "phone him"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to a party on Sunday. Write a reply of 6–8 sentences: say thank you, accept, explain that you will come later than the others and why, ask whether you can bring someone, and ask your friend to call you.",
   "sub": "A good answer thanks, accepts with սիրով, gives a reason with որովհետև, asks one question, and uses the informal դու forms throughout.",
   "use": [
    "երեկույթ",
    "կեսօր",
    "սիրով"
   ],
   "model": [
    "Բարև, Թոմ։ Շնորհակալություն, որ ինձ հրավիրել ես։ Կիրակի օրը ես ազատ եմ և սիրով կգամ։ Բայց ես մի քիչ ուշ կգամ, որովհետև մինչև կեսօր պետք է օգնեմ ծնողներիս։ Կարո՞ղ եմ եղբորս հետ գալ։ Նա շատ է սիրում երաժշտություն և լավ երգում է։ Մենք տորթ կբերենք։ Զանգիր ինձ վաղը երեկոյան և ասա, թե որտեղ է երեկույթը։",
    "Thanks, acceptance, reason, question and request in a natural order, with դու forms (հրավիրել ես, զանգիր, ասա) from start to finish."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal “you” in the past and future: տեսա՞ր, տեսա՞ք",
  "goal": "Ask the same question about yesterday or tomorrow informally and formally, and switch between the two in one conversation.",
  "can": [
   "Use the informal past endings -իր / -ար and the formal -իք / -աք",
   "Ask Կպատմե՞ս ինձ (informal) or Կպատմե՞ք ինձ (formal)",
   "Switch register when you turn from a stranger to a friend"
  ],
  "words": [
   [
    "վերադառնալ",
    "to return, to come back",
    "v",
    "veradaṙnal"
   ],
   [
    "տեսախցիկ",
    "camera",
    "n",
    "tesaxcʻik"
   ],
   [
    "բանալի",
    "key",
    "n",
    "banali"
   ],
   [
    "հավանել",
    "to like (on trying or seeing)",
    "v",
    "havanel"
   ],
   [
    "լսել",
    "to hear; to listen",
    "v",
    "lsel"
   ],
   [
    "պատմել",
    "to tell (a story)",
    "v",
    "patmel"
   ],
   [
    "որոշել",
    "to decide",
    "v",
    "orošel"
   ],
   [
    "պարոն",
    "Mr; sir",
    "n",
    "paron"
   ],
   [
    "առաջ",
    "ago; before",
    "adv",
    "aṙaǰ"
   ],
   [
    "տեսնել",
    "to see",
    "v",
    "tesnel"
   ],
   [
    "վերցնել",
    "to take, to pick up",
    "v",
    "vercʻnel"
   ]
  ],
  "grammar": {
   "title": "Formal and informal endings in the past and future",
   "summary": "The ending alone shows the register: Երեկ տեսա՞ր Թոմին։ (informal) and Երեկ տեսա՞ք Թոմին։ (formal) both mean “Did you see Tom yesterday?”",
   "body": [
    "You already choose between **ես** and **եք** in the present. The simple past makes the same choice with its own ending. To a friend it ends in **-իր** or **-ար**: **Ի՞նչ լսեցիր։** (What did you hear?) **Ե՞րբ վերադարձար։** (When did you return?)",
    "To a stranger, an elder or several people it ends in **-իք** or **-աք**: **Ի՞նչ լսեցիք։** **Ե՞րբ վերադարձաք։** The meaning is the same; only the relationship changes.",
    "The future with **կ-** works in the same way: **Կպատմե՞ս ինձ։** is for a friend and **Կպատմե՞ք ինձ։** is formal. Both mean “Will you tell me?”",
    "Since the ending carries the register, you can leave out դու and դուք. When you do say them, they must match: **Դու հավանեցի՞ր շամպայնը։** but **Դուք հավանեցի՞ք շամպայնը։** (Did you like the champagne?)"
   ],
   "ex": [
    [
     "Երեկ տեսա՞ր Թոմին։",
     "Yerek tesar Tomin? — Did you see Tom yesterday? (informal)"
    ],
    [
     "Երեկ տեսա՞ք Թոմին։",
     "Yerek tesak Tomin? — Did you see Tom yesterday? (formal or plural)"
    ],
    [
     "Ե՞րբ վերադարձար։",
     "Yerb veradardzar? — When did you return? (informal)"
    ],
    [
     "Ե՞րբ վերադարձաք։",
     "Yerb veradardzak? — When did you return? (formal or plural)"
    ],
    [
     "Կպատմե՞ս ինձ։",
     "Kpatmes indz? — Will you tell me? (informal)"
    ],
    [
     "Կպատմե՞ք ինձ։",
     "Kpatmek indz? — Will you tell me? (formal or plural)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: When did you return?",
     [
      "Ե՞րբ վերադարձար։"
     ]
    ],
    [
     "Ask an older stranger: When did you return?",
     [
      "Ե՞րբ վերադարձաք։"
     ]
    ],
    [
     "Ask your boss: Will you tell me?",
     [
      "Կպատմե՞ք ինձ։"
     ]
    ],
    [
     "Ask your brother: What did you hear?",
     [
      "Ի՞նչ լսեցիր։"
     ]
    ],
    [
     "Ask two visitors: What did you decide?",
     [
      "Ի՞նչ որոշեցիք։"
     ]
    ],
    [
     "Ask your neighbour, an elderly man you address formally: Did you see Tom yesterday?",
     [
      "Երեկ տեսա՞ք Թոմին։"
     ]
    ]
   ],
   "mistake": [
    "Դուք հավանեցի՞ր շամպայնը։",
    "Դուք հավանեցի՞ք շամպայնը։",
    "Դուք needs the ending -իք; -իր belongs to դու."
   ]
  },
  "dialogue": {
   "title": "At the hotel desk",
   "lines": [
    [
     "Clerk",
     "Բարև ձեզ։ Ե՞րբ վերադարձաք։",
     "Barev dzez. Yerb veradardzak? — Hello. When did you return?"
    ],
    [
     "Mary",
     "Մեկ ժամ առաջ։ Գտա՞ք տեսախցիկս։",
     "Mek zham araj. Gtak tesakhtsiks? — An hour ago. Did you find my camera?"
    ],
    [
     "Clerk",
     "Այո, այն այստեղ է։",
     "Ayo, ayn aystegh e. — Yes, it’s here."
    ],
    [
     "Mary",
     "Շնորհակալություն։ Այսօր տեսա՞ք Թոմին։",
     "Shnorhakalutyun. Aysor tesak Tomin? — Thank you. Did you see Tom today?"
    ],
    [
     "Clerk",
     "Այո, նա հիմա վերադարձավ։",
     "Ayo, na hima veradardzav. — Yes, he came back just now."
    ],
    [
     "Mary",
     "Թոմ, որտե՞ղ էիր։",
     "Tom, vortegh eir? — Tom, where were you?"
    ],
    [
     "Tom",
     "Բանալիներս էի փնտրում։ Դու չտեսա՞ր։",
     "Banaliners ei pntrum. Du chtesar? — I was looking for my keys. Didn’t you see them?"
    ],
    [
     "Mary",
     "Տեսա։ Սենյակում են։",
     "Tesa. Senyakum en. — I did. They’re in the room."
    ]
   ],
   "qs": [
    {
     "q": "Whom does Mary address formally?",
     "a": [
      "the clerk",
      "the hotel clerk"
     ]
    },
    {
     "q": "What was Tom looking for?",
     "a": [
      "his keys",
      "keys"
     ]
    }
   ]
  },
  "text": {
   "title": "Երկու նամակ",
   "kind": "Letter",
   "paras": [
    [
     "Բարև ձեզ, պարոն Սմիթ։ Ես երեկ ձեր հյուրանոցում էի և այնտեղ մոռացա իմ տեսախցիկը։ Գտա՞ք այն։ Ե՞րբ կարող եմ գալ և վերցնել։",
     "Barev dzez, paron Smit. Yes yerek dzer hyuranotsum ei yev ayntegh moratsa im tesakhtsiky. Gtak ayn? Yerb karogh em gal yev vertsnel? — Hello, Mr Smith. I was in your hotel yesterday and forgot my camera there. Did you find it? When can I come and pick it up?"
    ],
    [
     "Բարև, Թոմ։ Ե՞րբ վերադարձար։ Երեկ տեսա՞ր Մերիին։ Կպատմե՞ս ինձ, թե ինչ որոշեցիք։",
     "Barev, Tom. Yerb veradardzar? Yerek tesar Meriin? Kpatmes indz, te inch voroshetsik? — Hi, Tom. When did you get back? Did you see Mary yesterday? Will you tell me what you two decided?"
    ],
    [
     "Բարև ձեզ, Աննա։ Այո, մենք գտանք ձեր տեսախցիկը։ Դուք այն մոռացել էիք սենյակում։ Մենք ձեզ կսպասենք վաղը։",
     "Barev dzez, Anna. Ayo, menk gtank dzer tesakhtsiky. Duk ayn moratsel eik senyakum. Menk dzez kspasenk vaghy. — Hello, Anna. Yes, we found your camera. You had forgotten it in the room. We’ll be expecting you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Which of the first two letters is informal?",
     "a": [
      "the second",
      "second",
      "the letter to Tom"
     ]
    },
    {
     "q": "Why does the letter to Tom use որոշեցիք?",
     "a": [
      "it means Tom and Mary together",
      "plural",
      "two people"
     ]
    },
    {
     "q": "Where was the camera?",
     "a": [
      "in the room",
      "in her room"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in the street with your friend Mary. First ask an elderly man you do not know whether he saw anything; then turn to Mary and ask her whether she saw Tom yesterday.",
    "criteria": [
     "Asks the stranger with the formal ending -աք (տեսա՞ք)",
     "Asks Mary with the informal ending -ար (տեսա՞ր)",
     "Does not mix the two registers in one question"
    ],
    "model": [
     "Տեսա՞ք ինչ-որ բան։ Մերի, երեկ տեսա՞ր Թոմին։",
     "Tesak inch-vor ban? Meri, yerek tesar Tomin? — Did you see anything? Mary, did you see Tom yesterday?"
    ],
    "evidence": [
     "Երեկ տեսա՞ք Թոմին։",
     "Yerek tesak Tomin? — Did you see Tom yesterday? (formal or plural)"
    ]
   },
   {
    "prompt": "At a hotel desk, ask the receptionist, whom you do not know, whether they found your camera. Then your friend Tom walks in: ask him when he came back.",
    "criteria": [
     "Asks the receptionist with գտա՞ք",
     "Asks Tom with վերադարձար",
     "Each question keeps one register"
    ],
    "model": [
     "Գտա՞ք տեսախցիկս։ Թոմ, ե՞րբ վերադարձար։",
     "Gtak tesakhtsiks? Tom, yerb veradardzar? — Did you find my camera? Tom, when did you get back?"
    ],
    "evidence": [
     "Ե՞րբ վերադարձար։",
     "Yerb veradardzar? — When did you return? (informal)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Մեկնելու եմ, մտադիր եմ: plans and intentions",
  "goal": "Talk about what is settled, what you intend and what you have decided not to do, and ask others about their plans.",
  "can": [
   "Say what is settled with the -ելու / -ալու future: Ես մեկնելու եմ տաս րոպեից",
   "State an intention with պատրաստվում եմ or մտադիր եմ and an infinitive",
   "Say what will not happen: Թոմը չի սպասելու քեզ"
  ],
  "words": [
   [
    "մեկնել",
    "to depart, to leave for",
    "v",
    "meknel"
   ],
   [
    "մտադիր",
    "intending; resolved",
    "adj",
    "mtadir"
   ],
   [
    "պատրաստվել",
    "to get ready; to be going to",
    "v",
    "patrastvel"
   ],
   [
    "պլան",
    "plan",
    "n",
    "plan"
   ],
   [
    "պլանավորել",
    "to plan",
    "v",
    "planavorel"
   ],
   [
    "զվարճանալ",
    "to have fun",
    "v",
    "zvarčanal"
   ],
   [
    "ամուսնանալ",
    "to get married",
    "v",
    "amusnanal"
   ],
   [
    "ավարտել",
    "to finish",
    "v",
    "avartel"
   ],
   [
    "այլևս",
    "(not) any more",
    "adv",
    "aylews"
   ],
   [
    "հաջորդ",
    "next",
    "adj",
    "haǰord"
   ],
   [
    "գործերով",
    "on business",
    "adv",
    "gortserov"
   ],
   [
    "շաբաթ",
    "week; Saturday",
    "n",
    "šabatʻ"
   ],
   [
    "րոպե",
    "minute",
    "n",
    "rope"
   ],
   [
    "հանգստանալ",
    "to rest, to relax",
    "v",
    "hangstanal"
   ],
   [
    "հենց որ",
    "as soon as",
    "conj",
    "hents vor"
   ],
   [
    "վաղը մյուս օրը",
    "the day after tomorrow",
    "phrase",
    "vaghy myus ory"
   ]
  ],
  "grammar": {
   "title": "Settled plans and intentions: -լու եմ, պատրաստվում եմ, մտադիր եմ",
   "summary": "Add -ու to the infinitive and use եմ, ես, է… for a settled plan: Ես մեկնելու եմ տաս րոպեից։ (I’m leaving in ten minutes.)",
   "body": [
    "You know the future with **կ-** (կգնամ). For something already settled or expected, Armenian can use the infinitive plus **-ու** with the auxiliary: մեկնել → **Ես մեկնելու եմ տաս րոպեից։** (I’m leaving in ten minutes.) The same form is used for what is coming anyway: **Վաղը անձրև է գալու։** (It’s going to rain tomorrow.) In the second sentence the auxiliary **է** stands after **անձրև**, before **գալու**.",
    "In a question the auxiliary follows the question word: **Ի՞նչ ես անելու վաղը մյուս օրը:** (What’ll you do the day after tomorrow?) In a negative sentence **չ-** joins the auxiliary, which stands before the verb: **Թոմը չի սպասելու քեզ։** (Tom won’t wait for you.)",
    "For an intention, use **պատրաստվում եմ** (I am going to) or **մտադիր եմ** (I intend to) with the plain infinitive: **Մենք պատրաստվում ենք զվարճանալ:** (We’re going to have fun.) **Ես մտադիր եմ սա ձեզ տալ:** (I intend to give this to you.)",
    "A decision not to do something puts **չ-** on the infinitive itself: **Ես որոշել եմ այլևս չօգնել քեզ։** (I’ve decided not to help you anymore.) Compare **Ես չեմ պատրաստվում սպասել նրան։** (I’m not going to wait for him.), where the intention itself is denied."
   ],
   "ex": [
    [
     "Ես մեկնելու եմ տաս րոպեից։",
     "Yes meknelu em tas ropeits. — I’m leaving in ten minutes."
    ],
    [
     "Ի՞նչ ես անելու վաղը մյուս օրը:",
     "Inch es anelu vaghy myus ory? — What’ll you do the day after tomorrow?"
    ],
    [
     "Թոմը չի սպասելու քեզ։",
     "Tomy chi spaselu kez. — Tom won’t wait for you."
    ],
    [
     "Մենք պատրաստվում ենք զվարճանալ:",
     "Menk patrastvum enk zvarchanal. — We’re going to have fun."
    ],
    [
     "Ես մտադիր եմ սա ձեզ տալ:",
     "Yes mtadir em sa dzez tal. — I intend to give this to you."
    ],
    [
     "Ես որոշել եմ այլևս չօգնել քեզ։",
     "Yes voroshel em aylevs chognel kez. — I’ve decided not to help you anymore."
    ]
   ],
   "drills": [
    [
     "Say with մեկնել and -լու: I’m leaving in ten minutes.",
     [
      "Ես մեկնելու եմ տաս րոպեից։",
      "Մեկնելու եմ տաս րոպեից։",
      "Տաս րոպեից մեկնելու եմ։"
     ]
    ],
    [
     "Say with պատրաստվել: I’m not going to wait for him.",
     [
      "Ես չեմ պատրաստվում սպասել նրան։",
      "Չեմ պատրաստվում սպասել նրան։",
      "Ես չեմ պատրաստվում նրան սպասել։"
     ]
    ],
    [
     "Ask a friend with մտադիր: What do you intend to do?",
     [
      "Ի՞նչ ես մտադիր անել։"
     ]
    ],
    [
     "Say with -լու: Tom won’t sing.",
     [
      "Թոմը չի երգելու։"
     ]
    ],
    [
     "Say with պատրաստվել: We’re going to have fun.",
     [
      "Մենք պատրաստվում ենք զվարճանալ:",
      "Պատրաստվում ենք զվարճանալ:"
     ]
    ],
    [
     "Say with -լու: It’s going to rain tomorrow.",
     [
      "Վաղը անձրև է գալու։"
     ]
    ]
   ],
   "mistake": [
    "Ես մեկնելու տաս րոպեից։",
    "Ես մեկնելու եմ տաս րոպեից։",
    "The form in -լու needs its auxiliary (եմ, ես, է…) to make a full sentence."
   ]
  },
  "dialogue": {
   "title": "Before the trip",
   "lines": [
    [
     "A",
     "Ի՞նչ ես անելու վաղը մյուս օրը:",
     "Inch es anelu vaghy myus ory? — What are you going to do the day after tomorrow?"
    ],
    [
     "B",
     "Մեկնելու եմ Ավստրալիա։",
     "Meknelu em Avstralia. — I’m leaving for Australia."
    ],
    [
     "A",
     "Ո՞ւմ հետ ես պլանավորում մնալ Ավստրալիայում:",
     "Um het es planavorum mnal Avstraliayum? — Who do you plan to stay with in Australia?"
    ],
    [
     "B",
     "Քրոջս հետ։ Նա այնտեղ է ապրում։",
     "Krojs het. Na ayntegh e aprum. — With my sister. She lives there."
    ],
    [
     "A",
     "Իսկ ի՞նչ ես մտադիր անել այնտեղ։",
     "Isk inch es mtadir anel ayntegh? — And what do you intend to do there?"
    ],
    [
     "B",
     "Պատրաստվում եմ հանգստանալ և անգլերեն սովորել։",
     "Patrastvum em hangstanal yev angleren sovorel. — I’m going to relax and study English."
    ],
    [
     "A",
     "Ե՞րբ ես վերադառնալու։",
     "Yerb es veradarnalu? — When are you coming back?"
    ],
    [
     "B",
     "Դեռ չեմ որոշել։ Կզանգեմ քեզ, հենց որ իմանամ։",
     "Der chem voroshel. Kzangem kez, hents vor imanam. — I haven’t decided yet. I’ll call you as soon as I know."
    ]
   ],
   "qs": [
    {
     "q": "Who will B stay with?",
     "a": [
      "B’s sister",
      "his sister",
      "her sister",
      "a sister"
     ]
    },
    {
     "q": "What has B not decided yet?",
     "a": [
      "when to come back",
      "the return date",
      "when to return"
     ]
    }
   ]
  },
  "text": {
   "title": "Թոմի պլանները",
   "kind": "Story",
   "paras": [
    [
     "Հաջորդ շաբաթ Թոմը պատրաստվում է գործերով մեկնել Ավստրալիա։ Նա մտադիր է այնտեղ մնալ երկու շաբաթ։",
     "Hajord shabat Tomy patrastvum e gortserov meknel Avstralia. Na mtadir e ayntegh mnal yerku shabat. — Next week Tom is going to leave for Australia on business. He intends to stay there for two weeks."
    ],
    [
     "Մերին նույնպես ուզում էր գնալ, բայց նա դեռ չի ավարտել իր աշխատանքը։ Այդ պատճառով նա որոշել է մնալ տանը։",
     "Merin nuynpes uzum er gnal, bayts na der chi avartel ir ashkhatanky. Ayd patcharov na voroshel e mnal tany. — Mary wanted to go too, but she has not finished her work yet. For that reason she has decided to stay at home."
    ],
    [
     "Թոմն ու Մերին մտադիր են շուտով ամուսնանալ։ Նրանք դեռ ոչ մեկին չեն ասել, բայց երբ Թոմը վերադառնա, բոլորն իմանալու են։",
     "Tomn u Merin mtadir en shutov amusnanal. Nrank der voch mekin chen asel, bayts yerb Tomy veradarna, bolorn imanalu en. — Tom and Mary intend to get married soon. They have not told anyone yet, but when Tom comes back, everyone is going to know."
    ]
   ],
   "qs": [
    {
     "q": "Why is Tom going to Australia?",
     "a": [
      "on business",
      "business",
      "for work"
     ]
    },
    {
     "q": "Why is Mary staying at home?",
     "a": [
      "she has not finished her work",
      "her work is not finished"
     ]
    },
    {
     "q": "What do Tom and Mary intend to do soon?",
     "a": [
      "get married",
      "marry"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an e-mail of 80–150 words to a friend about your plans for next week: one thing that is settled, one thing you intend to do, one thing you have decided not to do, and one thing you do not know yet. End by asking about your friend’s plans.",
   "sub": "A good answer uses the -լու future for what is settled, մտադիր եմ or պատրաստվում եմ for an intention, a negative infinitive (չգնալ, չօգնել …) for the decision, and դու forms throughout.",
   "use": [
    "հաջորդ",
    "մեկնել",
    "մտադիր"
   ],
   "model": [
    "Բարև, Մերի։ Հաջորդ շաբաթ ես պատրաստվում եմ գործերով մեկնել Բոստոն և մտադիր եմ այնտեղ մնալ երեք օր։ Երկուշաբթի օրը խոսելու եմ նոր հաճախորդի հետ, իսկ երեկոյան գնալու եմ համերգի։ Եթե ժամանակ ունենամ, երեքշաբթի օրը կայցելեմ քաղաքի թանգարանը։ Որոշել եմ այս անգամ մեքենայով չգնալ, որովհետև գնացքով ավելի էժան է։ Բացի այդ, գնացքում կարող եմ կարդալ կամ մի քիչ քնել։ Դեռ չգիտեմ, թե որ հյուրանոցում եմ մնալու։ Կզանգեմ քեզ, հենց որ իմանամ։ Կիրակի օրը տանն եմ լինելու և շատ կուզեի քեզ տեսնել։ Իսկ դու ի՞նչ պլաններ ունես հաջորդ շաբաթվա համար։",
    "Separates settled plans (խոսելու եմ, գնալու եմ), intentions (պատրաստվում եմ, մտադիր եմ) and a decision against something (չգնալ), and asks about the friend’s plans at the end."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Խնդրեց, զգուշացրեց, պնդեց: reporting requests, advice and claims",
  "goal": "Report what people asked, advised, demanded, promised and claimed, choosing between an infinitive and an որ clause.",
  "can": [
   "Report a request with խնդրել, a dative person and an infinitive",
   "Report a warning or demand with որ and the subjunctive: որ չվստահես նրան",
   "Report a claim with պնդել, որ … while keeping your distance"
  ],
  "words": [
   [
    "խնդրել",
    "to ask, to request",
    "v",
    "xndrel"
   ],
   [
    "զգուշացնել",
    "to warn",
    "v",
    "zgušacʻnel"
   ],
   [
    "առաջարկել",
    "to suggest, to offer",
    "v",
    "aṙaǰarkel"
   ],
   [
    "հրամայել",
    "to order, to command",
    "v",
    "hramayel"
   ],
   [
    "պնդել",
    "to insist, to claim",
    "v",
    "pndel"
   ],
   [
    "պահանջել",
    "to demand, to require",
    "v",
    "pahanǰel"
   ],
   [
    "խորհուրդ տալ",
    "to advise, to recommend",
    "phrase",
    "xorhurd tal"
   ],
   [
    "խոստանալ",
    "to promise",
    "v",
    "xostanal"
   ],
   [
    "հրաժարվել",
    "to refuse",
    "v",
    "hražarvel"
   ],
   [
    "հերքել",
    "to deny",
    "v",
    "herkʻel"
   ],
   [
    "վեպ",
    "novel",
    "n",
    "vep"
   ],
   [
    "դրսում",
    "outside",
    "adv",
    "drsum"
   ],
   [
    "լուծում",
    "solution",
    "n",
    "lucum"
   ],
   [
    "հանդիպում",
    "meeting",
    "n",
    "handipum"
   ],
   [
    "մեղավոր",
    "guilty; at fault",
    "adj",
    "meġavor"
   ]
  ],
  "grammar": {
   "title": "Reporting requests, advice and claims",
   "summary": "The person asked takes -ին and the action is an infinitive: Թոմը խնդրեց Մերիին դրսում սպասել։ (Tom asked Mary to wait outside.)",
   "body": [
    "After **խնդրել**, **առաջարկել**, **հրամայել** and **խորհուրդ տալ** the person stands in the form in -ին (or ինձ, քեզ, ձեզ, նրան) and the action can be an infinitive: **Թոմը խնդրեց Մերիին դրսում սպասել։** (Tom asked Mary to wait outside.) **Ես առաջարկեցի նրան մնալ։** (I suggested he stay.) **Խորհուրդ եմ տալիս ձեզ կարդալ այս վեպը։** (I recommend you read this novel.) Note that **եմ** splits the phrase խորհուրդ տալ.",
    "**խնդրել** also allows **որ** and the subjunctive: **Ես խնդրել եմ Թոմին, որ դա քեզ համար գնի։** (I’ve asked Tom to buy that for you.) Here **գնի** agrees with Tom, the person who is to act.",
    "A warning against something uses **որ** and a subjunctive with **չ-**: **Ես քեզ զգուշացրել էի, որ չվստահես նրան։** (I warned you not to trust him.) The verb after որ stays in the same subjunctive form (չվստահես) although the warning lies in the past.",
    "**պնդել, որ** reports a claim without accepting it: **Թոմը պնդում է, որ չի արել դա։** (Tom claims he didn’t do that.) **Նա հերքեց, որ դա արել է։** (He denied having done it.) The reported verb keeps the tense the speaker would have used: “չեմ արել” (I have not done it) becomes **չի արել**."
   ],
   "ex": [
    [
     "Թոմը խնդրեց Մերիին դրսում սպասել։",
     "Tomy khndrets Meriin drsum spasel. — Tom asked Mary to wait outside."
    ],
    [
     "Ես առաջարկեցի նրան մնալ։",
     "Yes arajarketsi nran mnal. — I suggested he stay."
    ],
    [
     "Խորհուրդ եմ տալիս ձեզ կարդալ այս վեպը։",
     "Khorhurd em talis dzez kardal ays vepy. — I recommend you read this novel."
    ],
    [
     "Ես խնդրել եմ Թոմին, որ դա քեզ համար գնի։",
     "Yes khndrel em Tomin, vor da kez hamar gni. — I’ve asked Tom to buy that for you."
    ],
    [
     "Ես քեզ զգուշացրել էի, որ չվստահես նրան։",
     "Yes kez zgushatsrel ei, vor chvstahes nran. — I warned you not to trust him."
    ],
    [
     "Թոմը պնդում է, որ չի արել դա։",
     "Tomy pndum e, vor chi arel da. — Tom claims he didn’t do that."
    ]
   ],
   "drills": [
    [
     "Report with an infinitive: Tom asked Mary to stay.",
     [
      "Թոմը խնդրեց Մերիին մնալ։"
     ]
    ],
    [
     "Report with առաջարկել: I suggested he stay.",
     [
      "Ես առաջարկեցի նրան մնալ։",
      "Առաջարկեցի նրան մնալ։"
     ]
    ],
    [
     "Tell a friend, with որ: I warned you not to trust him.",
     [
      "Ես քեզ զգուշացրել էի, որ չվստահես նրան։",
      "Քեզ զգուշացրել էի, որ չվստահես նրան։"
     ]
    ],
    [
     "Report with պնդել: Tom claims he was drunk.",
     [
      "Թոմը պնդում է, որ հարբած էր։"
     ]
    ],
    [
     "Ask: What did Tom suggest?",
     [
      "Ի՞նչ առաջարկեց Թոմը։"
     ]
    ],
    [
     "Report with հրամայել: Tom ordered Mary to do that.",
     [
      "Թոմը հրամայեց Մերիին դա անել։"
     ]
    ]
   ],
   "mistake": [
    "Ես քեզ զգուշացրել էի, որ չես վստահում նրան։",
    "Ես քեզ զգուշացրել էի, որ չվստահես նրան։",
    "A warning about what not to do takes the subjunctive with չ-; “որ չես վստահում” would state a fact (“that you do not trust him”)."
   ]
  },
  "dialogue": {
   "title": "After the meeting",
   "lines": [
    [
     "A",
     "Ի՞նչ առաջարկեց Թոմը։",
     "Inch arajarkets Tomy? — What did Tom suggest?"
    ],
    [
     "B",
     "Նա առաջարկեց հետաձգել հանդիպումը։",
     "Na arajarkets hetadzgel handipumy. — He suggested postponing the meeting."
    ],
    [
     "A",
     "Իսկ Մերին ի՞նչ ասաց։",
     "Isk Merin inch asats? — And what did Mary say?"
    ],
    [
     "B",
     "Նա հրաժարվեց և պահանջեց, որ ղեկավարն այսօր որոշի։",
     "Na hrazharvets yev pahanjets, vor ghekavarn aysor voroshi. — She refused and demanded that the manager decide today."
    ],
    [
     "A",
     "Թոմը նորից ուշացել էր, այնպես չէ՞։",
     "Tomy norits ushatsel er, aynpes che? — Tom had been late again, hadn’t he?"
    ],
    [
     "B",
     "Այո, բայց նա պնդում է, որ ինքը մեղավոր չէ։",
     "Ayo, bayts na pndum e, vor inky meghavor che. — Yes, but he claims that he is not to blame."
    ],
    [
     "A",
     "Ես նրան զգուշացրել էի, որ այլևս չուշանա։",
     "Yes nran zgushatsrel ei, vor aylevs chushana. — I had warned him not to be late again."
    ],
    [
     "B",
     "Նա խոստացավ, որ դա այլևս չի անի։",
     "Na khostatsav, vor da aylevs chi ani. — He promised that he won’t do it again."
    ]
   ],
   "qs": [
    {
     "q": "What did Mary demand?",
     "a": [
      "a decision today",
      "that the manager decide today"
     ]
    },
    {
     "q": "What does Tom claim?",
     "a": [
      "that he is not to blame",
      "he is not at fault",
      "it is not his fault"
     ]
    }
   ]
  },
  "text": {
   "title": "Ո՞վ էր մեղավոր",
   "kind": "Story",
   "paras": [
    [
     "Երեկ ղեկավարը խնդրեց մեզ լուծում առաջարկել։ Ես առաջարկեցի հետաձգել հանդիպումը, իսկ Մերին պահանջեց, որ նա նույն օրը որոշի։",
     "Yerek ghekavary khndrets mez lutsum arajarkel. Yes arajarketsi hetadzgel handipumy, isk Merin pahanjets, vor na nuyn ory voroshi. — Yesterday the manager asked us to propose a solution. I suggested postponing the meeting, while Mary demanded that he decide the same day."
    ],
    [
     "Թոմը պնդում էր, որ ինձ զգուշացրել է խնդրի մասին։ Ես ասացի, որ դա ճիշտ չէ, որովհետև նման բան չէի հիշում։",
     "Tomy pndum er, vor indz zgushatsrel e khndri masin. Yes asatsi, vor da chisht che, vorovhetev nman ban chei hishum. — Tom claimed that he had warned me about the problem. I said that it was not true, because I did not remember any such thing."
    ],
    [
     "Վերջում ղեկավարը մեզ խորհուրդ տվեց ավելի ուշադիր լսել իրար։ Թոմը ներողություն խնդրեց և խոստացավ, որ նույն սխալն այլևս չի անի։",
     "Verjum ghekavary mez khorhurd tvets aveli ushadir lsel irar. Tomy neroghutyun khndrets yev khostatsav, vor nuyn skhaln aylevs chi ani. — In the end the manager advised us to listen to each other more carefully. Tom apologised and promised that he would not make the same mistake again."
    ]
   ],
   "qs": [
    {
     "q": "What did the narrator suggest?",
     "a": [
      "postponing the meeting",
      "to postpone the meeting"
     ]
    },
    {
     "q": "Does the narrator accept Tom’s claim?",
     "a": [
      "no",
      "no, the narrator says it is not true"
     ]
    },
    {
     "q": "What did the manager advise?",
     "a": [
      "to listen to each other more carefully",
      "listening to each other"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You were at a difficult meeting with two colleagues. In 80–150 words, report to a friend what each person requested, suggested, demanded and claimed, and how it ended. Do not quote anyone directly.",
   "sub": "A good answer uses at least four different reporting verbs, both the infinitive and the որ pattern, and shows with պնդել which claim the writer does not simply accept.",
   "use": [
    "առաջարկել",
    "պնդել",
    "լուծում"
   ],
   "model": [
    "Երեկ մենք երկար խոսեցինք նոր պայմանագրի մասին։ Ղեկավարը խնդրեց մեզ լուծում առաջարկել և զգուշացրեց, որ սխալը շատ թանկ կարող է լինել։ Մերին խորհուրդ տվեց սպասել մինչև հաջորդ շաբաթ, բայց Թոմը սկսեց պնդել, որ ժամանակ չկա, և պահանջեց, որ ղեկավարը նույն օրը ստորագրի։ Մերին պատասխանեց, որ պայմանագիրը դեռ ոչ ոք մինչև վերջ չի կարդացել։ Ես Թոմին խնդրել էի, որ սպասի, բայց նա ինձ չլսեց։ Նա նույնիսկ պնդեց, որ բոլոր հաճախորդները համաձայն են, թեև ոչ մի նամակ ցույց չտվեց։ Ի վերջո ղեկավարը որոշեց հետաձգել հանդիպումը։ Թոմը խոստացավ, որ մինչև այդ ավելի լավ առաջարկ կգտնի։",
    "Varies the reporting verbs, keeps the order of events clear, and uses պնդել to distance the writer from Tom’s claim."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ծխելը, աշխատելուն, ուտելուց: verbs and qualities as nouns",
  "goal": "Turn actions and qualities into nouns so that you can state general opinions and connect ideas more tightly.",
  "can": [
   "Make an action the subject: Բողոքելն անիմաստ է",
   "Use the action in other cases: սխալներ անելուց, աշխատելուն",
   "Use abstract nouns in -ություն and their genitive in -ության"
  ],
  "words": [
   [
    "վնասակար",
    "harmful",
    "adj",
    "vnasakar"
   ],
   [
    "առողջություն",
    "health",
    "n",
    "aṙoġǰutʻyun"
   ],
   [
    "երջանկություն",
    "happiness",
    "n",
    "erǰankutʻyun"
   ],
   [
    "հնարավորություն",
    "opportunity, possibility",
    "n",
    "hnaravorutʻyun"
   ],
   [
    "ազատություն",
    "freedom",
    "n",
    "azatutʻyun"
   ],
   [
    "սխալ",
    "mistake; wrong",
    "n",
    "sxal"
   ],
   [
    "կոպիտ",
    "rude; rough",
    "adj",
    "kopit"
   ],
   [
    "պայման",
    "condition",
    "n",
    "payman"
   ],
   [
    "անհրաժեշտ",
    "necessary",
    "adj",
    "anhražešt"
   ],
   [
    "հետաձգել",
    "to postpone",
    "v",
    "hetajgel"
   ],
   [
    "արգելված",
    "forbidden",
    "adj",
    "argelvac"
   ],
   [
    "հաճույք",
    "pleasure",
    "n",
    "hačuykʻ"
   ],
   [
    "անիմաստ",
    "pointless, meaningless",
    "adj",
    "animast"
   ],
   [
    "համերգ",
    "concert",
    "n",
    "hamerg"
   ],
   [
    "վախենալ",
    "to be afraid",
    "v",
    "vaxenal"
   ],
   [
    "բողոքել",
    "to complain",
    "v",
    "boġokʻel"
   ]
  ],
  "grammar": {
   "title": "Nominalised verbs and abstract nouns",
   "summary": "An infinitive with the article is a noun: Համերգի ժամանակ խոսելը կոպիտ է: (It’s rude to talk during a concert.)",
   "body": [
    "Add the article to an infinitive and the whole action becomes the subject: **Համերգի ժամանակ խոսելը կոպիտ է:** (It’s rude to talk during a concert.) Its object and its time phrase stay in front of it: **Ֆիններեն սովորելը ժամանակ է պահանջում։** (Learning Finnish takes time.) Before a vowel the article can be **-ն**: **Բողոքելն անիմաստ է:** (It’s no use complaining.)",
    "The same noun can be declined. After a verb of fearing it takes **-ուց**: **Մի՛ վախեցեք սխալներ թույլ տալուց։** (Don’t be afraid of making mistakes.) With **հետո** and **առաջ** it has the same form: **Ուտելուց հետո ատամները մաքրե՛ք։** (Brush your teeth after eating.)",
    "With **դեմ** (against) it takes the dative **-ուն**: **Մենք դեմ ենք կիրակի օրերին աշխատելուն։** (We are against working on Sundays.)",
    "Qualities become nouns in **-ություն**: ազատ → **ազատություն**, առողջ → **առողջություն**. Their genitive ends in **-ության**: **Առողջությունը երջանկության անհրաժեշտ պայման է։** (Health is a necessary condition for happiness.)"
   ],
   "ex": [
    [
     "Համերգի ժամանակ խոսելը կոպիտ է:",
     "Hamergi zhamanak khosely kopit e. — It’s rude to talk during a concert."
    ],
    [
     "Ֆիններեն սովորելը ժամանակ է պահանջում։",
     "Finneren sovorely zhamanak e pahanjum. — Learning Finnish takes time."
    ],
    [
     "Մի՛ վախեցեք սխալներ թույլ տալուց։",
     "Mi vakhetsek skhalner tuyl taluts. — Don’t be afraid of making mistakes."
    ],
    [
     "Մենք դեմ ենք կիրակի օրերին աշխատելուն։",
     "Menk dem enk kiraki orerin ashkhatelun. — We are against working on Sundays."
    ],
    [
     "Հանդիպումը հետաձգելը խնդիր չէ։",
     "Handipumy hetadzgely khndir che. — It isn’t a problem to postpone the meeting."
    ],
    [
     "Առողջությունը երջանկության անհրաժեշտ պայման է։",
     "Aroghjutyuny yerjankutyan anhrazhesht payman e. — Health is a necessary condition for happiness."
    ]
   ],
   "drills": [
    [
     "Say with a nominalised verb: It’s rude to talk during a concert.",
     [
      "Համերգի ժամանակ խոսելը կոպիտ է:"
     ]
    ],
    [
     "Say: Swimming at night is dangerous. (Use գիշերով.)",
     [
      "Գիշերով լողալը վտանգավոր է։"
     ]
    ],
    [
     "Say: Playing the guitar is easy.",
     [
      "Կիթառ նվագելը հեշտ է։"
     ]
    ],
    [
     "Tell a friend (with անել): Don’t be afraid of making mistakes.",
     [
      "Մի՛ վախեցիր սխալներ անելուց։"
     ]
    ],
    [
     "Say: We are against working on Sundays.",
     [
      "Մենք դեմ ենք կիրակի օրերին աշխատելուն։",
      "Դեմ ենք կիրակի օրերին աշխատելուն։"
     ]
    ],
    [
     "Say with պայման: Health is a necessary condition for happiness.",
     [
      "Առողջությունը երջանկության անհրաժեշտ պայման է։"
     ]
    ]
   ],
   "mistake": [
    "Մենք դեմ ենք կիրակի օրերին աշխատելը։",
    "Մենք դեմ ենք կիրակի օրերին աշխատելուն։",
    "դեմ governs the dative, so the nominalised verb ends in -ուն here."
   ]
  },
  "dialogue": {
   "title": "Giving up and starting again",
   "lines": [
    [
     "A",
     "Ծխելն այստեղ արգելված է։",
     "Tskheln aystegh argelvats e. — Smoking is forbidden in here."
    ],
    [
     "B",
     "Ներողություն, ես չգիտեի։",
     "Neroghutyun, yes chgitei. — Sorry, I didn’t know."
    ],
    [
     "A",
     "Դու երբևէ փորձե՞լ ես թողնել ծխելը։",
     "Du yerbeve pordzel es toghnel tskhely? — Have you ever tried to quit smoking?"
    ],
    [
     "B",
     "Այո, բայց թողնելը հեշտ չէ։",
     "Ayo, bayts toghnely hesht che. — Yes, but quitting isn’t easy."
    ],
    [
     "A",
     "Գիտեմ, բայց ծխելը վնասակար է քո առողջությանը։",
     "Gitem, bayts tskhely vnasakar e ko aroghjutyany. — I know, but smoking is harmful to your health."
    ],
    [
     "B",
     "Ճիշտ ես ասում, բայց ես վախենում եմ նորից փորձել։",
     "Chisht es asum, bayts yes vakhenum em norits pordzel. — You’re right, but I’m afraid to try again."
    ],
    [
     "A",
     "Մի՛ վախեցիր սխալներ անելուց։",
     "Mi vakhetsir skhalner aneluts. — Don’t be afraid of making mistakes."
    ],
    [
     "B",
     "Լավ, կփորձեմ ևս մեկ անգամ։",
     "Lav, kpordzem yevs mek angam. — All right, I’ll try once more."
    ]
   ],
   "qs": [
    {
     "q": "What is forbidden there?",
     "a": [
      "smoking"
     ]
    },
    {
     "q": "What is B afraid to do?",
     "a": [
      "try again",
      "to try again",
      "try to quit again"
     ]
    }
   ]
  },
  "text": {
   "title": "Սխալներ անելու մասին",
   "kind": "Opinion",
   "paras": [
    [
     "Նոր լեզու սովորելը ժամանակ է պահանջում։ Սակայն դա մեզ նոր հնարավորություններ է տալիս։",
     "Nor lezu sovorely zhamanak e pahanjum. Sakayn da mez nor hnaravorutyunner e talis. — Learning a new language takes time. However, it gives us new opportunities."
    ],
    [
     "Շատերը վախենում են սխալներ անելուց և այդ պատճառով քիչ են խոսում։ Իմ կարծիքով, դա անիմաստ է. առանց սխալ անելու հնարավոր չէ խոսել սովորել։",
     "Shatery vakhenum en skhalner aneluts yev ayd patcharov kich en khosum. Im kartsikov, da animast e. arants skhal anelu hnaravor che khosel sovorel. — Many people are afraid of making mistakes and therefore speak little. In my opinion, that is pointless: it is not possible to learn to speak without making a mistake."
    ],
    [
     "Ամեն օր կարդալը կարևոր է, բայց դա բավարար չէ։ Պետք է նաև մեզ ազատություն տալ և հաճույք ստանալ այլ մարդկանց հետ ժամանակ անցկացնելուց։",
     "Amen or kardaly karevor e, bayts da bavarar che. Petk e naev mez azatutyun tal yev hachuyk stanal ayl mardkants het zhamanak antskatsneluts. — Reading every day is important, but it is not enough. We must also give ourselves freedom and get pleasure from spending time with other people."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, why do many learners speak little?",
     "a": [
      "they are afraid of making mistakes",
      "fear of mistakes"
     ]
    },
    {
     "q": "Is daily reading enough for the writer?",
     "a": [
      "no",
      "no, it is not enough"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Անձրևի պատճառով, վթարի հետևանքով: causes, effects and making things happen",
  "goal": "Explain why something happened and who or what made it happen, with postpositions and causative verbs.",
  "can": [
   "Name a cause with a genitive noun and պատճառով, հետևանքով or շնորհիվ",
   "Use causative verbs in -ացնել: ուրախացնել, անհանգստացնել",
   "Say who forced or allowed whom with ստիպել and թույլ տալ"
  ],
  "words": [
   [
    "չեղարկել",
    "to cancel",
    "v",
    "čʻeġarkel"
   ],
   [
    "վթար",
    "accident, crash",
    "n",
    "vtʻar"
   ],
   [
    "հետևանքով",
    "as a result of (after a genitive)",
    "prep",
    "hetevankov"
   ],
   [
    "պատճառով",
    "because of (after a genitive)",
    "prep",
    "patčaṙov"
   ],
   [
    "շնորհիվ",
    "thanks to (after a genitive)",
    "prep",
    "šnorhiv"
   ],
   [
    "ուրախացրեց",
    "made (someone) happy",
    "v",
    "urakhatsrets"
   ],
   [
    "զարմացնել",
    "to surprise",
    "v",
    "zarmacʻnel"
   ],
   [
    "անհանգստացնել",
    "to worry, to disturb (someone)",
    "v",
    "anhangstacʻnel"
   ],
   [
    "արթնացնել",
    "to wake (someone) up",
    "v",
    "artʻnacʻnel"
   ],
   [
    "տաքացնում է",
    "heats, warms (something)",
    "v",
    "takatsnum e"
   ],
   [
    "խենթացնում է",
    "drives (someone) crazy",
    "v",
    "khentatsnum e"
   ],
   [
    "ստիպել",
    "to force, to make (someone do)",
    "v",
    "stipel"
   ],
   [
    "թույլ տալ",
    "to allow, to let",
    "phrase",
    "tʻuyl tal"
   ],
   [
    "վիրավորվել",
    "to be injured",
    "v",
    "viravorvel"
   ],
   [
    "երթևեկություն",
    "traffic",
    "n",
    "ertʻewekutʻyun"
   ],
   [
    "փոթորիկ",
    "storm",
    "n",
    "pʻotʻorik"
   ]
  ],
  "grammar": {
   "title": "Causes, results and causative verbs",
   "summary": "The cause stands in the genitive before its postposition: Խաղը չեղարկվեց անձրևի պատճառով։ (The game was canceled due to rain.)",
   "body": [
    "Put the cause in the genitive and add the postposition. **պատճառով** is the general “because of”: **Խաղը չեղարկվեց անձրևի պատճառով։** (The game was canceled due to rain.) **հետևանքով** presents the event as the consequence of what went before: **Վթարի հետևանքով վիրավորվել է տաս մարդ։** (Ten people were injured in the accident.) **շնորհիվ** fits a welcome cause: **Մենք հաղթեցինք քո շնորհիվ։** (We won, thanks to you.)",
    "A causative verb in **-ացնել** turns “be or become X” into “make someone or something X”: ուրախ → **Ձեր նամակը ինձ ուրախացրեց։** (Your letter made me happy.) տաք → **Արևը տաքացնում է մթնոլորտը։** (The Sun heats the atmosphere.) The subject can be a thing; in the simple past “he, she or it” has **-ացրեց**.",
    "For compulsion use **ստիպել** with the person (մեզ, Թոմին) and an infinitive: **Նրանք մեզ ստիպեցին ամբողջ գիշեր աշխատել։** (They made us work all night.)",
    "For permission use **թույլ տալ** in the same way: **Թոմը թույլ տվեց մեզ անել դա։** (Tom let us do that.)"
   ],
   "ex": [
    [
     "Խաղը չեղարկվեց անձրևի պատճառով։",
     "Khaghy chegharkvets andzrevi patcharov. — The game was canceled due to rain."
    ],
    [
     "Վթարի հետևանքով վիրավորվել է տաս մարդ։",
     "Vtari hetevankov viravorvel e tas mard. — Ten people were injured in the accident."
    ],
    [
     "Մենք հաղթեցինք քո շնորհիվ։",
     "Menk haghtetsink ko shnorhiv. — We won, thanks to you."
    ],
    [
     "Ձեր նամակը ինձ ուրախացրեց։",
     "Dzer namaky indz urakhatsrets. — Your letter made me happy. (polite or plural)"
    ],
    [
     "Նրանք մեզ ստիպեցին ամբողջ գիշեր աշխատել։",
     "Nrank mez stipetsin amboghj gisher ashkhatel. — They made us work all night."
    ],
    [
     "Թոմը թույլ տվեց մեզ անել դա։",
     "Tomy tuyl tvets mez anel da. — Tom let us do that."
    ]
   ],
   "drills": [
    [
     "Say with պատճառով: The game was canceled due to rain.",
     [
      "Խաղը չեղարկվեց անձրևի պատճառով։",
      "Խաղն անձրևի պատճառով չեղարկվեց։",
      "Անձրևի պատճառով խաղը չեղարկվեց։"
     ]
    ],
    [
     "Tell a friend, with շնորհիվ: We won, thanks to you.",
     [
      "Մենք հաղթեցինք քո շնորհիվ։",
      "Քո շնորհիվ մենք հաղթեցինք։",
      "Քո շնորհիվ հաղթեցինք։"
     ]
    ],
    [
     "Tell a friend, with ուրախացնել: Your letter made me happy.",
     [
      "Քո նամակը ինձ ուրախացրեց։",
      "Քո նամակն ինձ ուրախացրեց։"
     ]
    ],
    [
     "Say with ստիպել: They made us work all night.",
     [
      "Նրանք մեզ ստիպեցին ամբողջ գիշեր աշխատել։"
     ]
    ],
    [
     "Say with զարմացնել: Tom always surprises me.",
     [
      "Թոմը միշտ զարմացնում է ինձ։",
      "Թոմը միշտ ինձ զարմացնում է։"
     ]
    ],
    [
     "Say with թույլ տալ: Tom let us do that.",
     [
      "Թոմը թույլ տվեց մեզ անել դա։",
      "Թոմը մեզ թույլ տվեց անել դա։",
      "Թոմը մեզ թույլ տվեց դա անել։"
     ]
    ]
   ],
   "mistake": [
    "Խաղը չեղարկվեց անձրև պատճառով։",
    "Խաղը չեղարկվեց անձրևի պատճառով։",
    "The noun before պատճառով must be in the genitive: անձրևի."
   ]
  },
  "dialogue": {
   "title": "A bad morning",
   "lines": [
    [
     "A",
     "Ինչո՞ւ ուշացար այսօր առավոտյան։",
     "Inchu ushatsar aysor aravotyan? — Why were you late this morning?"
    ],
    [
     "B",
     "Վթարի պատճառով։ Ճանապարհը փակ էր։",
     "Vtari patcharov. Chanaparhy pak er. — Because of an accident. The road was closed."
    ],
    [
     "A",
     "Այս քաղաքի երթևեկությունն ինձ խենթացնում է։",
     "Ays kaghaki yertevekutyunn indz khentatsnum e. — The traffic in this city drives me crazy."
    ],
    [
     "B",
     "Ինձ էլ։ Ոստիկանները մեզ ստիպեցին մեկ ժամ սպասել։",
     "Indz el. Vostikannery mez stipetsin mek zham spasel. — Me too. The police officers made us wait an hour."
    ],
    [
     "A",
     "Ի՞նչ էր պատահել։",
     "Inch er patahel? — What had happened?"
    ],
    [
     "B",
     "Երկու մեքենա էր բախվել։ Վթարի հետևանքով երկու մարդ է վիրավորվել։",
     "Yerku mekena er bakhvel. Vtari hetevankov yerku mard e viravorvel. — Two cars had collided. Two people were injured in the accident."
    ],
    [
     "A",
     "Դա ինձ անհանգստացնում է։ Եղբայրս էլ պետք է այսօր խաղին գա։",
     "Da indz anhangstatsnum e. Yeghbayrs el petk e aysor khaghin ga. — That worries me. My brother has to come to the game today too."
    ],
    [
     "B",
     "Զանգիր նրան։ Խաղը չեղարկվեց անձրևի պատճառով։",
     "Zangir nran. Khaghy chegharkvets andzrevi patcharov. — Call him. The game was canceled due to rain."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "because of an accident",
      "an accident",
      "the road was closed"
     ]
    },
    {
     "q": "Why does A’s brother not need to come?",
     "a": [
      "the game was canceled",
      "the game is canceled because of rain"
     ]
    }
   ]
  },
  "text": {
   "title": "Փոթորկի գիշերը",
   "kind": "Story",
   "paras": [
    [
     "Գիշերը մեզ արթնացրեց քամու ձայնը։ Փոթորկի հետևանքով մենք մնացել էինք առանց էլեկտրաէներգիայի։",
     "Gishery mez artnatsrets kamu dzayny. Potorki hetevankov menk mnatsel eink arants elektraenergiayi. — In the night the sound of the wind woke us. As a result of the storm we had been left without electricity."
    ],
    [
     "Առավոտյան օդանավակայանը փակ էր, և մեր թռիչքը չեղարկվեց։ Դա մեզ շատ էր անհանգստացնում, որովհետև նույն օրը պետք է Բոստոնում լինեինք։",
     "Aravotyan odanavakayany pak er, yev mer trichky chegharkvets. Da mez shat er anhangstatsnum, vorovhetev nuyn ory petk e Bostonum lineink. — In the morning the airport was closed and our flight was canceled. That worried us a lot, because we had to be in Boston the same day."
    ],
    [
     "Մեր հարևանը թույլ տվեց մեզ օգտվել իր մեքենայից։ Նրա շնորհիվ մենք երեկոյան արդեն Բոստոնում էինք։",
     "Mer harevany tuyl tvets mez ogtvel ir mekenayits. Nra shnorhiv menk yerekoyan arden Bostonum eink. — Our neighbour let us use his car. Thanks to him, we were already in Boston in the evening."
    ]
   ],
   "qs": [
    {
     "q": "What woke the family?",
     "a": [
      "the sound of the wind",
      "the wind"
     ]
    },
    {
     "q": "Why were they worried?",
     "a": [
      "they had to be in Boston the same day",
      "their flight was canceled"
     ]
    },
    {
     "q": "Who helped them, and how?",
     "a": [
      "the neighbour let them use his car",
      "the neighbour",
      "a neighbour lent them his car"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Տոկոս, թիվ, փոփոխություն: describing data and trends precisely",
  "goal": "Report shares, changes and approximate figures accurately, and say how far the figures support a conclusion.",
  "can": [
   "State a share of a whole: the whole in the genitive, then տոկոսը",
   "Measure a difference or a change with -ով: 27.5%-ով ցածր",
   "Mark a figure as approximate, minimal or estimated with մոտավորապես, առնվազն, ավելի քան and ըստ հաշվարկների"
  ],
  "words": [
   [
    "տոկոս",
    "per cent",
    "n",
    "tokos"
   ],
   [
    "թիվ",
    "number, figure",
    "n",
    "tʻiv"
   ],
   [
    "գին",
    "price",
    "n",
    "gin"
   ],
   [
    "նվազել",
    "to decrease, to decline",
    "v",
    "nvazel"
   ],
   [
    "իջնել",
    "to go down, to fall",
    "v",
    "iǰnel"
   ],
   [
    "հարցում",
    "survey, poll",
    "n",
    "harcʻum"
   ],
   [
    "մոտավորապես",
    "approximately",
    "adv",
    "motavorapes"
   ],
   [
    "առնվազն",
    "at least",
    "adv",
    "aṙnvazn"
   ],
   [
    "ավելի քան",
    "more than, over (with a figure)",
    "phrase",
    "aveli kan"
   ],
   [
    "տնտեսություն",
    "economy",
    "n",
    "tntesutʻyun"
   ],
   [
    "գործազուրկ",
    "unemployed",
    "adj",
    "gorcazurk"
   ],
   [
    "հաշվարկ",
    "calculation, estimate",
    "n",
    "hašvark"
   ],
   [
    "միջին",
    "average; middle",
    "adj",
    "miǰin"
   ],
   [
    "փոփոխություն",
    "change",
    "n",
    "pʻopʻoxutʻyun"
   ],
   [
    "եզրակացություն",
    "conclusion",
    "n",
    "ezrakacʻutʻyun"
   ],
   [
    "ընդամենը",
    "only, in all",
    "adv",
    "əndamenə"
   ]
  ],
  "grammar": {
   "title": "Shares, changes and approximate figures",
   "summary": "The whole comes first, in the genitive: Վենեսուելացիների տասնութ տոկոսը գործազուրկ է… (Eighteen percent of Venezuelans are unemployed…)",
   "body": [
    "**A share.** The whole stands in the genitive, the percentage follows and takes the article: “Վենեսուելացիների **տասնութ տոկոսը գործազուրկ է**” (eighteen percent of Venezuelans are unemployed). The verb agrees with the percentage and is singular here (**է**), although many people are meant. If “only” limits the share, the auxiliary moves next to it, as in any focused sentence: “դպրոցների **միայն 36 տոկոսն էր** գերմաներեն դասավանդում” (only 36 per cent of the schools were teaching German).",
    "**A difference.** The size of a difference takes **-ով**, and the point of comparison takes **-ից**: “**27.5%-ով ցածր էր** 1989 թվականի **ցուցանիշից**” (was 27.5% below the 1989 figure). Read the symbol aloud as տոկոսով. Keep the two endings apart: -ով answers “by how much?”, -ից answers “than what?”",
    "**Movement or result.** The present shows a trend still under way: **Բրդի գները նվազում են։** (Wool prices are falling.) The perfect shows where things now stand: **Բանջարեղենի գները իջել են։** (The prices of vegetables are down.) In a report the choice decides whether the reader expects the movement to go on.",
    "**Precision.** Say how exact a figure is. **ըստ հաշվարկների** attributes it to estimates, **340 միլիոնից մինչև 500 միլիոն** gives a range with -ից մինչև, and **ավելի քան** sets a lower limit: all three occur in one sentence in the examples. **առնվազն** (at least) and **մոտավորապես** (approximately) do similar work before a number: **Պարոն Ուայթը մոտավորապես իմ տարիքի է:** (Mr White is about my age.)"
   ],
   "ex": [
    [
     "Անգլիայի միջնակարգ դպրոցների միայն 36 տոկոսն էր գերմաներեն դասավանդում 2021 թվականին:",
     "Angliayi mijnakarg dprotsneri miayn 36 tokosn er germaneren dasavandum 2021 tvakanin. — Only 36 per cent of secondary schools in England were teaching German in 2021."
    ],
    [
     "2015 թվականին Սերբիայի ՀՆԱ-ն 27.5%-ով ցածր էր 1989 թվականի ցուցանիշից։",
     "2015 tvakanin Serbiayi Hna-n 27.5%-ov tsatsr er 1989 tvakani tsutsanishits. — In 2015, Serbia’s GDP was 27.5% below where it was in 1989."
    ],
    [
     "Վենեսուելացիների տասնութ տոկոսը գործազուրկ է, և զբաղվածություն ունեցողներից շատերն աշխատում են ոչ պաշտոնական տնտեսությունում:",
     "Venesuelatsineri tasnut tokosy gortsazurk e, yev zbaghvatsutyun unetsoghnerits shatern ashkhatum en voch pashtonakan tntesutyunum. — Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "Ըստ հաշվարկների խոսողների թիվը 340 միլիոնից մինչև 500 միլիոն է և ավելի քան 800 միլիոն մարդ կարող է հասկանալ լեզուն:",
     "Yst hashvarkneri khosoghneri tivy 340 milionits minchev 500 milion e yev aveli kan 800 milion mard karogh e haskanal lezun. — Estimates range from 340 million to 500 million speakers, and more than 800 million people can understand the language."
    ],
    [
     "Բրդի գները նվազում են։",
     "Brdi gnery nvazum en. — Wool prices are falling."
    ],
    [
     "Բանջարեղենի գները իջել են։",
     "Banjaregheni gnery ijel en. — The prices of vegetables are down."
    ]
   ],
   "drills": [
    [
     "State the trend as still under way (նվազել): Wool prices are falling.",
     [
      "Բրդի գները նվազում են։"
     ]
    ],
    [
     "State the result (իջնել): The prices of vegetables are down.",
     [
      "Բանջարեղենի գները իջել են։",
      "Բանջարեղենի գներն իջել են։"
     ]
    ],
    [
     "Write out, with the auxiliary next to the limited share: Only 36 per cent of secondary schools in England were teaching German in 2021.",
     [
      "Անգլիայի միջնակարգ դպրոցների միայն 36 տոկոսն էր գերմաներեն դասավանդում 2021 թվականին:",
      "2021 թվականին Անգլիայի միջնակարգ դպրոցների միայն 36 տոկոսն էր գերմաներեն դասավանդում:"
     ]
    ],
    [
     "Say with մոտավորապես: Mr White is about my age.",
     [
      "Պարոն Ուայթը մոտավորապես իմ տարիքի է:"
     ]
    ],
    [
     "Say with տոկոս: I’m not one hundred percent convinced that’s true.",
     [
      "Ես հարյուր տոկոսով համոզված չեմ, որ դա ճիշտ է:",
      "Հարյուր տոկոսով համոզված չեմ, որ դա ճիշտ է:"
     ]
    ]
   ],
   "mistake": [
    "2015 թվականին Սերբիայի ՀՆԱ-ն 27.5%-ից ցածր էր 1989 թվականի ցուցանիշով։",
    "2015 թվականին Սերբիայի ՀՆԱ-ն 27.5%-ով ցածր էր 1989 թվականի ցուցանիշից։",
    "The two endings are swapped: the size of the difference takes -ով, the point of comparison takes -ից."
   ]
  },
  "dialogue": {
   "title": "Reading the survey",
   "lines": [
    [
     "A",
     "Ի՞նչ են ցույց տալիս արդյունքները։",
     "Inch en tsuyts talis ardyunknery? — What do the results show?"
    ],
    [
     "B",
     "Մասնակիցների մոտավորապես կեսը գոհ է, իսկ տասնութ տոկոսը դժգոհ է։",
     "Masnakitsneri motavorapes kesy goh e, isk tasnut tokosy dzhgoh e. — About half of the participants are satisfied, and eighteen per cent are dissatisfied."
    ],
    [
     "A",
     "Իսկ ի՞նչ փոփոխություն կա նախորդ տարվա համեմատ։",
     "Isk inch popokhutyun ka nakhord tarva hamemat? — And what change is there compared with the previous year?"
    ],
    [
     "B",
     "Դժգոհ մարդկանց թիվը նվազել է երեք տոկոսով։",
     "Dzhgoh mardkants tivy nvazel e yerek tokosov. — The number of dissatisfied people has decreased by three per cent."
    ],
    [
     "A",
     "Դուք վստա՞հ եք, որ թվերը ճիշտ են։",
     "Duk vstah ek, vor tvery chisht en? — Are you sure the figures are right?"
    ],
    [
     "B",
     "Այո, բայց հարցմանը մասնակցել է ընդամենը երեք հարյուր մարդ։",
     "Ayo, bayts hartsmany masnaktsel e yndameny yerek haryur mard. — Yes, but only three hundred people in all took part in the survey."
    ],
    [
     "A",
     "Ուրեմն վերջնական եզրակացության համար դեռ շուտ է։",
     "Uremn verjnakan yezrakatsutyan hamar der shut e. — Then it is still too early for a final conclusion."
    ],
    [
     "B",
     "Համաձայն եմ։ Մեզ առնվազն հազար մասնակից է պետք։",
     "Hamadzayn em. Mez arnvazn hazar masnakits e petk. — I agree. We need at least a thousand participants."
    ]
   ],
   "qs": [
    {
     "q": "What share of the participants is satisfied?",
     "a": [
      "about half",
      "approximately half",
      "half"
     ]
    },
    {
     "q": "Why does A hesitate to draw a conclusion?",
     "a": [
      "only three hundred people took part",
      "the survey is too small",
      "too few participants"
     ]
    }
   ]
  },
  "text": {
   "title": "Ավտոբուս, թե մեքենա (an invented survey)",
   "kind": "Article",
   "paras": [
    [
     "Հարցմանը մասնակցել է քաղաքի ավելի քան հազար բնակիչ։ Նրանց 45 տոկոսն ամեն օր օգտվում է ավտոբուսից, իսկ մեքենայով աշխատանքի է գնում միայն 20 տոկոսը։",
     "Hartsmany masnaktsel e kaghaki aveli kan hazar bnakich. Nrants 45 tokosn amen or ogtvum e avtobusits, isk mekenayov ashkhatanki e gnum miayn 20 tokosy. — More than a thousand residents of the city took part in the survey. 45 per cent of them use the bus every day, while only 20 per cent go to work by car."
    ],
    [
     "Երկու տարի առաջ պատկերն այլ էր. ավտոբուսի ուղևորների թիվը առնվազն 8 տոկոսով ցածր էր այսօրվա ցուցանիշից։ Այդ ընթացքում տոմսի միջին գինը իջել է, մինչդեռ մեքենաների գները շարունակում են բարձրանալ։",
     "Yerku tari araj patkern ayl er. avtobusi ughevorneri tivy arnvazn 8 tokosov tsatsr er aysorva tsutsanishits. Ayd yntatskum tomsi mijin giny ijel e, minchder mekenaneri gnery sharunakum en bardzranal. — Two years ago the picture was different: the number of bus passengers was at least 8 per cent below today’s figure. In that time the average ticket price has gone down, whereas car prices continue to rise."
    ],
    [
     "Այս թվերը, սակայն, չեն ապացուցում, որ մարդիկ ավտոբուսն ընտրում են միայն գնի պատճառով։ Դա հավանական բացատրություն է, բայց ոչ միակը, և վերջնական եզրակացության համար ավելի մեծ հարցում է անհրաժեշտ։",
     "Ays tvery, sakayn, chen apatsutsum, vor mardik avtobusn yntrum en miayn gni patcharov. Da havanakan batsatrutyun e, bayts voch miaky, yev verjnakan yezrakatsutyan hamar aveli mets hartsum e anhrazhesht. — These figures, however, do not prove that people choose the bus only because of the price. That is a likely explanation, but not the only one, and a larger survey is needed for a final conclusion."
    ]
   ],
   "qs": [
    {
     "q": "What proportion goes to work by car?",
     "a": [
      "20 per cent",
      "20%",
      "twenty per cent",
      "a fifth"
     ]
    },
    {
     "q": "Which price movement is finished and which is still going on, according to the verb forms?",
     "a": [
      "ticket price has fallen, car prices are still rising",
      "tickets fell, cars are still rising"
     ]
    },
    {
     "q": "What do the figures fail to prove?",
     "a": [
      "that people choose the bus only because of the price",
      "that price is the only reason"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (120–150 words) on these invented survey figures: 800 people asked; 60 per cent read every day; the number of people who read newspapers has fallen by 15 per cent in two years. Describe the share, the change and its size, mention one possible explanation, and say clearly why no final conclusion can be drawn yet.",
   "sub": "A good answer puts the whole in the genitive before the percentage, uses -ով for the size of the change, chooses between the present and the perfect deliberately, and separates the figures from their interpretation.",
   "use": [
    "տոկոս",
    "հարցում",
    "եզրակացություն"
   ],
   "model": [
    "Հարցմանը մասնակցել է 800 մարդ։ Նրանց 60 տոկոսն ամեն օր կարդում է։ Դա 480 մարդ է, այսինքն՝ կեսից ավելին։ Սակայն այն մարդկանց թիվը, ովքեր թերթ են կարդում, երկու տարվա ընթացքում նվազել է 15 տոկոսով։ Այս երկու թվերը տարբեր բաների մասին են. մարդը կարող է ամեն օր կարդալ, բայց թերթ չգնել։ Հնարավոր է, որ նվազման պատճառը թերթերի գինն է, բայց այս տվյալները դա չեն ապացուցում։ 15 տոկոսը մեծ փոփոխություն է, սակայն մենք չգիտենք, թե ովքեր են այս 800 մարդիկ, քանի տարեկան են և որտեղ են ապրում։ Եթե նրանք բոլորը մեծ քաղաքից են, այս թվերը գյուղերի մասին ոչինչ չեն ասում։ Այդ պատճառով վերջնական եզրակացություն անել դեռ չի կարելի։ Իմ կարծիքով, անհրաժեշտ է անցկացնել նոր հարցում, որին կմասնակցեն տարբեր տարիքի մարդիկ երկրի բոլոր մասերից։",
    "Moves from share to change to interpretation, marks the explanation as only possible (հնարավոր է, որ), and names what is not known about the sample before refusing a conclusion. All figures are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ըստ…, …համաձայն, ենթադրվում է, որ…: attributing claims in academic and news style",
  "goal": "Show exactly whose claim you are reporting and how far you accept it, as academic and news writing does.",
  "can": [
   "Attribute information with ըստ before, or համաձայն after, a genitive",
   "Use impersonal ենթադրվում է, որ and հաղորդվում է, որ when the source stays unnamed",
   "Contrast հաստատել, հերքել, հակասել and ապացուցել when you weigh a claim"
  ],
  "words": [
   [
    "ենթադրվում է, որ",
    "it is assumed that, it is believed that",
    "phrase",
    "yentadrvum e, vor"
   ],
   [
    "համարվում է",
    "is considered",
    "v",
    "hamarvum e"
   ],
   [
    "ըստ",
    "according to (before a genitive)",
    "prep",
    "əst"
   ],
   [
    "տեսություն",
    "theory",
    "n",
    "tesutʻyun"
   ],
   [
    "պնդում",
    "claim, assertion",
    "n",
    "pndum"
   ],
   [
    "հակասում է",
    "contradicts (with the dative)",
    "v",
    "hakasum e"
   ],
   [
    "գիտնական",
    "scientist, scholar",
    "n",
    "gitnakan"
   ],
   [
    "տնտեսագետ",
    "economist",
    "n",
    "tntesaget"
   ],
   [
    "ապացուցել",
    "to prove",
    "v",
    "apacʻucʻel"
   ],
   [
    "հաստատել",
    "to confirm",
    "v",
    "hastatel"
   ],
   [
    "տեղեկություն",
    "information, report",
    "n",
    "teġekutʻyun"
   ],
   [
    "ամբողջովին",
    "entirely",
    "adv",
    "amboġǰovin"
   ],
   [
    "աղբյուր",
    "source",
    "n",
    "aġbyur"
   ],
   [
    "վկա",
    "witness",
    "n",
    "vka"
   ],
   [
    "ըստ ամենայնի",
    "by all appearances, apparently",
    "phrase",
    "yst amenayni"
   ],
   [
    "երկրաբանական",
    "geological",
    "adj",
    "yerkrabanakan"
   ]
  ],
  "grammar": {
   "title": "Attribution in academic and news style",
   "summary": "Name the source first, then the claim: Այս տեսության համաձայն՝ … (According to this theory, …)",
   "body": [
    "**A named source.** **ըստ** stands before its noun, **համաձայն** after it; both take the genitive, and the mark **՝** usually separates the source from the claim. Compare “**Ըստ գիտնականների՝** այս կենդանու փետուրները… շագանակագույն են եղել” and “**Այս տեսության համաձայն՝** գալակտիկայի շուրջ մութ մատերիայի մեծ մասը…”. You know **համաձայն եմ** (I agree); as a postposition the same word does not say that the writer agrees.",
    "**An unnamed source.** The impersonal passive in **-վում է, որ** removes the source altogether: “**ենթադրվում է, որ** թշնամական կրակի արդյունք է եղել” (it is believed to have been the result of hostile fire). In the same sentence “Վթարը տեղի ունեցավ” is stated as a fact and only the cause is assumed. Keeping that border inside one sentence is the skill to practise.",
    "**What others consider true.** **համարվում է** links a thing to what people take it to be, and the second noun stays in the nominative: “տաճար, որը **համարվում էր աստծու տունը**” (a temple that was considered the home of the god).",
    "**Weighing the claim.** **Փորձը հաստատեց նրա տեսությունը։** (The experiment confirmed his theory.) **Թոմը հակառակն ապացուցեց։** (Tom proved otherwise.) **հակասում է** takes the dative: “Այս տեսությունը **հակասում է այն պնդմանը, թե** լուսինն ամբողջովին զերծ է…”. Here the rejected claim is introduced by **թե**, not որ. A polite way to doubt is a negative conditional: **Որոշ տնտեսագետներ չէին համաձայնի այս պնդման հետ։** (Some economists wouldn’t agree with that statement.)"
   ],
   "ex": [
    [
     "Ըստ գիտնականների՝ այս կենդանու փետուրները վերևի հատվածում շագանակագույն են եղել, իսկ ներքևի մասում՝ գունատ կամ դեղնավուն:",
     "Yst gitnakanneri, ays kendanu peturnery verevi hatvatsum shaganakaguyn en yeghel, isk nerkevi masum, gunat kam deghnavun. — According to scientists, this animal’s feathers were brown on the upper part and pale or yellowish on the lower part."
    ],
    [
     "Այս տեսության համաձայն՝ գալակտիկայի շուրջ մութ մատերիայի մեծ մասը լուսապսակի տեսքով շրջապատում է գալակտիկան և կազմված է բազմաթիվ փոքր մասնիկներից:",
     "Ays tesutyan hamadzayn, galaktikayi shurj mut materiayi mets masy lusapsaki teskov shrjapatum e galaktikan yev kazmvats e bazmativ pokr masniknerits. — According to this theory, most of the dark matter around a galaxy surrounds the galaxy as a kind of halo and is made of many small particles."
    ],
    [
     "Վթարը տեղի ունեցավ բարձր լեռնային տեղանքում, և ենթադրվում է, որ թշնամական կրակի արդյունք է եղել։",
     "Vtary teghi unetsav bardzr lernayin teghankum, yev yentadrvum e, vor tshnamakan kraki ardyunk e yeghel. — The crash occurred high up in mountainous terrain, and is believed to have been the result of hostile fire."
    ],
    [
     "Բաբելոնի բնակիչներն իրենց յուրաքանչյուր աստծու համար կառուցում էին գլխավոր տաճար, որը համարվում էր աստծու տունը:",
     "Babeloni bnakichnern irents yurakanchyur asttsu hamar karutsum ein glkhavor tachar, vory hamarvum er asttsu tuny. — The Babylonians built each of their gods a primary temple that was considered the home of the god."
    ],
    [
     "Որոշ տնտեսագետներ չէին համաձայնի այս պնդման հետ։",
     "Vorosh tntesagetner chein hamadzayni ays pndman het. — Some economists wouldn’t agree with that statement."
    ],
    [
     "Փորձը հաստատեց նրա տեսությունը։",
     "Pordzy hastatets nra tesutyuny. — The experiment confirmed his theory."
    ]
   ],
   "drills": [
    [
     "Say with հաստատել: The experiment confirmed his theory.",
     [
      "Փորձը հաստատեց նրա տեսությունը։"
     ]
    ],
    [
     "Distance yourself politely: Some economists wouldn’t agree with that statement.",
     [
      "Որոշ տնտեսագետներ չէին համաձայնի այս պնդման հետ։"
     ]
    ],
    [
     "Challenge a speaker formally: Can you prove your claims?",
     [
      "Կարո՞ղ եք ապացուցել ձեր պնդումները:"
     ]
    ],
    [
     "Report with հերքել: He denied having done it.",
     [
      "Նա հերքեց, որ դա արել է։"
     ]
    ],
    [
     "Say with հակառակն: Tom proved otherwise.",
     [
      "Թոմը հակառակն ապացուցեց։"
     ]
    ],
    [
     "Report an unattributed expectation with ենթադրվում է: He is believed to be going to fight for the post of president in 2016.",
     [
      "Ենթադրվում է, որ 2016 թվականին նա կպայքարի նախագահի պաշտոնի համար:"
     ]
    ]
   ],
   "mistake": [
    "Համաձայն այս տեսությունը՝ լուսինն ամբողջովին զերծ չէ երկրաբանական գործողություններից:",
    "Այս տեսության համաձայն՝ լուսինն ամբողջովին զերծ չէ երկրաբանական գործողություններից:",
    "The source must be in the genitive (տեսության), and in the model of this unit համաձայն follows it."
   ]
  },
  "dialogue": {
   "title": "An editor and a reporter",
   "lines": [
    [
     "Editor",
     "Դուք գրել եք, որ վթարի պատճառը եղանակն էր։ Կարո՞ղ եք դա ապացուցել։",
     "Duk grel ek, vor vtari patchary yeghanakn er. Karogh ek da apatsutsel? — You have written that the weather was the cause of the accident. Can you prove that?"
    ],
    [
     "Reporter",
     "Դեռ ոչ, բայց ըստ վկաների՝ քամին շատ ուժեղ էր։",
     "Der voch, bayts yst vkaneri, kamin shat uzhegh er. — Not yet, but according to witnesses the wind was very strong."
    ],
    [
     "Editor",
     "Այդ դեպքում գրեք, որ դա միայն ենթադրվում է։",
     "Ayd depkum grek, vor da miayn yentadrvum e. — In that case, write that this is only assumed."
    ],
    [
     "Reporter",
     "Լավ։ Ոստիկանությունը դա չի հաստատել, բայց չի էլ հերքել։",
     "Lav. Vostikanutyuny da chi hastatel, bayts chi el herkel. — All right. The police have not confirmed it, but they have not denied it either."
    ],
    [
     "Editor",
     "Դա էլ պետք է նշել։ Իսկ քանի՞ մարդ է վիրավորվել։",
     "Da el petk e nshel. Isk kani mard e viravorvel? — That must be mentioned too. And how many people were injured?"
    ],
    [
     "Reporter",
     "Որոշ տեղեկությունների համաձայն՝ երկու մարդ է վիրավորվել։",
     "Vorosh teghekutyunneri hamadzayn, yerku mard e viravorvel. — According to some reports, two people were injured."
    ],
    [
     "Editor",
     "Ո՞րն է ձեր աղբյուրը։",
     "Vorn e dzer aghbyury? — What is your source?"
    ],
    [
     "Reporter",
     "Մի տեղական թերթ։ Ավելի լավ է՝ նախ զանգեմ հիվանդանոց։",
     "Mi teghakan tert. Aveli lav e, nakh zangem hivandanots. — A local newspaper. I had better call the hospital first."
    ]
   ],
   "qs": [
    {
     "q": "Who says that the wind was strong?",
     "a": [
      "witnesses",
      "the witnesses"
     ]
    },
    {
     "q": "What is the position of the police?",
     "a": [
      "they have neither confirmed nor denied it",
      "neither confirmed nor denied"
     ]
    },
    {
     "q": "Why does the reporter want to call the hospital?",
     "a": [
      "to check the number of injured",
      "to verify the report",
      "the source is only a local newspaper"
     ]
    }
   ]
  },
  "text": {
   "title": "Լուսինը նեղանո՞ւմ է",
   "kind": "Article",
   "paras": [
    [
     "Գիտնականները հայտնաբերել են լուսնի ողջ մակերեսի վրա ձգվող կլորավուն թեքալանջերի ռելիեֆներ, որոնք ակնհայտորեն առաջացել են լուսնի շատ դանդաղ նեղանալու արդյունքում:",
     "Gitnakannery haytnaberel en lusni voghj makeresi vra dzgvogh kloravun tekalanjeri reliefner, voronk aknhaytoren arajatsel en lusni shat dandagh neghanalu ardyunkum. — Scientists have discovered landforms, rounded scarps, stretching across the whole surface of the moon, which have apparently resulted from the moon’s shrinking very slowly."
    ],
    [
     "Դրանք գտնվել էին ամբողջ լուսնի վրա և, ըստ ամենայնի, նվազագույն չափով են հողմահարվել՝ մատնանշելով, որ դրանք ստեղծող երկրաբանական իրադարձությունները բավականին վերջերս էին տեղի ունեցել։",
     "Drank gtnvel ein amboghj lusni vra yev, yst amenayni, nvazaguyn chapov en hoghmaharvel, matnanshelov, vor drank steghtsogh yerkrabanakan iradardzutyunnery bavakanin verjers ein teghi unetsel. — They had been found all over the moon and appear to be minimally weathered, indicating that the geological events that created them had taken place fairly recently."
    ],
    [
     "Այս տեսությունը հակասում է այն պնդմանը, թե լուսինն ամբողջովին զերծ է երկրաբանական գործողություններից:",
     "Ays tesutyuny hakasum e ayn pndmany, te lusinn amboghjovin zerts e yerkrabanakan gortsoghutyunnerits. — This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ]
   ],
   "qs": [
    {
     "q": "What process is said to have produced the landforms?",
     "a": [
      "the moon’s very slow shrinking",
      "the moon is shrinking",
      "shrinking of the moon"
     ]
    },
    {
     "q": "Which observation suggests that the events were recent?",
     "a": [
      "the landforms are only minimally weathered",
      "little weathering",
      "they are hardly weathered"
     ]
    },
    {
     "q": "Which claim does the theory contradict?",
     "a": [
      "that the moon has no geological activity",
      "the moon is geologically inactive"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ձեր գնած տեսախցիկը: participles and long noun phrases",
  "goal": "Read and build the long noun phrases of written Armenian, in which a whole clause stands before the noun.",
  "can": [
   "Replace an որ / որը clause with a participle in -ող or -ած before the noun",
   "Put the doer before the participle in the genitive: ձեր գնած, իրենց առաջարկած",
   "Turn a participle itself into a noun: տեղի ունեցածը, ունեցողներ"
  ],
  "words": [
   [
    "եկամուտ",
    "income",
    "n",
    "ekamut"
   ],
   [
    "հսկողություն",
    "supervision, control",
    "n",
    "hskoghutyun"
   ],
   [
    "գրավել",
    "to attract; to occupy",
    "v",
    "gravel"
   ],
   [
    "բախում",
    "collision",
    "n",
    "bakhum"
   ],
   [
    "պայթյուն",
    "explosion",
    "n",
    "paytʻyun"
   ],
   [
    "առաջանալ",
    "to arise, to originate",
    "v",
    "arajanal"
   ],
   [
    "հսկայական",
    "huge",
    "adj",
    "hskayakan"
   ],
   [
    "վիճակախաղ",
    "lottery",
    "n",
    "vičakaxaġ"
   ],
   [
    "գումար",
    "sum of money",
    "n",
    "gumar"
   ],
   [
    "պայուսակ",
    "bag",
    "n",
    "payusak"
   ],
   [
    "իրականում",
    "in reality, actually",
    "adv",
    "irakanum"
   ],
   [
    "իրեր",
    "things, belongings",
    "n",
    "irer"
   ],
   [
    "լեռ",
    "mountain",
    "n",
    "leṙ"
   ],
   [
    "աթոռ",
    "chair",
    "n",
    "atʻoṙ"
   ]
  ],
  "grammar": {
   "title": "Clauses before the noun: -ող, -ած and the genitive doer",
   "summary": "“The camera that you bought” becomes one noun phrase: ձեր գնած տեսախցիկը.",
   "body": [
    "**-ող: the noun does the action.** The participle closes its clause and stands right before the noun: **Լեռան վրա գտնվող շենքը մեր դպրոցն է։** (The building on the mountain is our school.) In the same way “ցածր եկամուտ **ունեցող** երկրներում” means “in countries that have a low income”.",
    "**-ած: the action is complete.** The noun may have undergone it, as in “առանց հսկողության **թողնված** պայուսակները” (bags left without supervision), or may have come about through it, as in “բախման արդյունքում **առաջացած** պայթյունը” (the explosion caused by the collision). To read such a phrase, find the noun first, then the participle before it, and only then work back to the left.",
    "**The doer stands in the genitive.** If someone else performs the action, that person comes first as a possessor: **Ձեր գնած տեսախցիկը ավելի լավն է, քան իմը:** (The camera that you bought is better than mine.) **Թոմն ընդունեց իրենց առաջարկած աշխատանքը։** (Tom accepted the job they offered him.) Here an active participle, not a passive one, is used: գնած, առաջարկած.",
    "**Without a noun.** The participle can itself take article, plural and case: **Մենք շատ քիչ բան գիտենք իրականում տեղի ունեցածի մասին։** (We know very little about what actually happened.) You met another case in the data unit: “զբաղվածություն **ունեցողներից** շատերը” (many of those who have employment)."
   ],
   "ex": [
    [
     "Լեռան վրա գտնվող շենքը մեր դպրոցն է։",
     "Leran vra gtnvogh shenky mer dprotsn e. — The building on the mountain is our school."
    ],
    [
     "Ձեր գնած տեսախցիկը ավելի լավն է, քան իմը:",
     "Dzer gnats tesakhtsiky aveli lavn e, kan imy. — The camera that you bought is better than mine."
    ],
    [
     "Թոմն ընդունեց իրենց առաջարկած աշխատանքը։",
     "Tomn yndunets irents arajarkats ashkhatanky. — Tom accepted the job they offered him."
    ],
    [
     "Գիտնականներն ասում են, որ բախման արդյունքում առաջացած պայթյունը հսկայական էր:",
     "Gitnakannern asum en, vor bakhman ardyunkum arajatsats paytyuny hskayakan er. — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "Ակնոցները կարող են ավելի էժան լինել օտար երկրում, հատկապես ցածր եկամուտ ունեցող երկրներում, որտեղ աշխատուժի գներն ավելի ցածր են:",
     "Aknotsnery karogh en aveli ezhan linel otar yerkrum, hatkapes tsatsr yekamut unetsogh yerkrnerum, vortegh ashkhatuzhi gnern aveli tsatsr en. — Eyeglasses can be cheaper in a foreign country, especially in low-income countries where labour costs are lower."
    ],
    [
     "Մենք շատ քիչ բան գիտենք իրականում տեղի ունեցածի մասին։",
     "Menk shat kich ban gitenk irakanum teghi unetsatsi masin. — We know very little about what actually happened."
    ]
   ],
   "drills": [
    [
     "Use a participle, not որը, and address the person politely: The camera that you bought is better than mine.",
     [
      "Ձեր գնած տեսախցիկը ավելի լավն է, քան իմը:",
      "Ձեր գնած տեսախցիկն ավելի լավն է, քան իմը:"
     ]
    ],
    [
     "Use a participle: Tom accepted the job they offered him.",
     [
      "Թոմն ընդունեց իրենց առաջարկած աշխատանքը։"
     ]
    ],
    [
     "Use գտնվող: The building on the mountain is our school.",
     [
      "Լեռան վրա գտնվող շենքը մեր դպրոցն է։"
     ]
    ],
    [
     "Use a participle, polite: I’d be glad to sing the song you wrote.",
     [
      "Ուրախ կլինեմ երգել ձեր գրած երգը։"
     ]
    ],
    [
     "Use a participle as a noun: We know very little about what actually happened.",
     [
      "Մենք շատ քիչ բան գիտենք իրականում տեղի ունեցածի մասին։"
     ]
    ],
    [
     "Use շահած: Tom bought a new car with the money he won in the lottery.",
     [
      "Թոմը վիճակախաղով շահած գումարով նոր մեքենա է գնել։"
     ]
    ]
   ],
   "mistake": [
    "Դուք գնած տեսախցիկը ավելի լավն է, քան իմը:",
    "Ձեր գնած տեսախցիկը ավելի լավն է, քան իմը:",
    "The doer before a participle in -ած is a genitive (ձեր), not a nominative subject (դուք)."
   ]
  },
  "dialogue": {
   "title": "At the lost property desk",
   "lines": [
    [
     "A",
     "Ներողություն, ես կորցրել եմ իմ պայուսակը։",
     "Neroghutyun, yes kortsrel em im payusaky. — Excuse me, I have lost my bag."
    ],
    [
     "B",
     "Կարո՞ղ եք նկարագրել այն։",
     "Karogh ek nkaragrel ayn? — Can you describe it?"
    ],
    [
     "A",
     "Մեծ, սև պայուսակ է։ Այնտեղ իմ գնած տոմսերն էին և Մերիի գրած գիրքը։",
     "Mets, sev payusak e. Ayntegh im gnats tomsern ein yev Merii grats girky. — It’s a big black bag. The tickets I bought and the book Mary wrote were in it."
    ],
    [
     "B",
     "Որտե՞ղ եք այն թողել։",
     "Vortegh ek ayn toghel? — Where did you leave it?"
    ],
    [
     "A",
     "Պատուհանի մոտ դրված աթոռին։",
     "Patuhani mot drvats atorin. — On the chair placed by the window."
    ],
    [
     "B",
     "Առանց հսկողության թողնված իրերն այստեղ են։ Ձեր ասած պայուսակը սա՞ է։",
     "Arants hskoghutyan toghnvats irern aystegh en. Dzer asats payusaky sa e? — Things left unattended are here. Is this the bag you mean?"
    ],
    [
     "A",
     "Այո, իմն է։ Ներսում եղած գումարը նույնպես այստեղ է։",
     "Ayo, imn e. Nersum yeghats gumary nuynpes aystegh e. — Yes, it’s mine. The money that was inside is here too."
    ],
    [
     "B",
     "Ուրեմն ձեր բախտը բերել է։ Այլևս մի՛ թողեք այն։",
     "Uremn dzer bakhty berel e. Aylevs mi toghek ayn. — Then you have been lucky. Don’t leave it again."
    ]
   ],
   "qs": [
    {
     "q": "Who wrote the book in the bag?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "Where had the bag been left?",
     "a": [
      "on the chair by the window",
      "on a chair near the window"
     ]
    }
   ]
  },
  "text": {
   "title": "Պատուհանի մոտ թողնված պայուսակը",
   "kind": "Story",
   "paras": [
    [
     "Առանց հսկողության թողնված պայուսակը գրավում է բոլորի ուշադրությունը։ Երեկ օդանավակայանում տեղի ունեցած մի դեպք դա լավ ցույց տվեց։",
     "Arants hskoghutyan toghnvats payusaky gravum e bolori ushadrutyuny. Yerek odanavakayanum teghi unetsats mi depk da lav tsuyts tvets. — A bag left unattended attracts everyone’s attention. Something that happened at the airport yesterday showed this well."
    ],
    [
     "Պատուհանի մոտ նստած մի ծեր մարդ իր պայուսակը թողել էր աթոռին և գնացել էր կնոջ ուզած թերթը գնելու։ Տասը րոպե հետո դրա շուրջ կանգնած մարդիկ արդեն սպասում էին ոստիկաններին։",
     "Patuhani mot nstats mi tser mard ir payusaky toghel er atorin yev gnatsel er knoj uzats terty gnelu. Tasy rope heto dra shurj kangnats mardik arden spasum ein vostikannerin. — An old man sitting by the window had left his bag on the chair and gone to buy the newspaper his wife wanted. Ten minutes later, the people standing around it were already waiting for the police."
    ],
    [
     "Պայուսակը բացեցին։ Ներսում եղած միակ վտանգավոր բանը, ինչպես ասաց մի ոստիկան, ծեր մարդու գրած գիրքն էր։",
     "Payusaky batsetsin. Nersum yeghats miak vtangavor bany, inchpes asats mi vostikan, tser mardu grats girkn er. — They opened the bag. The only dangerous thing inside, as one police officer put it, was the book the old man had written."
    ]
   ],
   "qs": [
    {
     "q": "Why had the man left his bag?",
     "a": [
      "to buy the newspaper his wife wanted",
      "to buy a newspaper",
      "to buy a paper for his wife"
     ]
    },
    {
     "q": "Who was waiting for the police?",
     "a": [
      "the people standing around the bag",
      "people around the bag"
     ]
    },
    {
     "q": "What is the joke in the last sentence?",
     "a": [
      "the only dangerous thing was the book he had written",
      "his book",
      "the book is so bad it is dangerous"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ինչը, այդպիսի, մինչդեռ: holding a text together",
  "goal": "Link sentences and paragraphs without repeating yourself, by pointing back, contrasting and leaving out what the reader can supply.",
  "can": [
   "Comment on a whole clause with … , ինչը …",
   "Point back with այդպիսի, նույնը and դրանք, and rephrase with այլ կերպ ասած",
   "Contrast with մինչդեռ and leave out a repeated verb with ՝"
  ],
  "words": [
   [
    "ինչը",
    "which (referring to a whole clause)",
    "conj",
    "inchy"
   ],
   [
    "մինչդեռ",
    "whereas, while",
    "conj",
    "minchder"
   ],
   [
    "այդպիսի",
    "such, of that kind",
    "adj",
    "aydpisi"
   ],
   [
    "նույնը",
    "the same (thing)",
    "n",
    "nuynə"
   ],
   [
    "այլ կերպ ասած",
    "in other words",
    "phrase",
    "ayl kerp asac"
   ],
   [
    "նշանակել",
    "to mean",
    "v",
    "nšanakel"
   ],
   [
    "օրենք",
    "law",
    "n",
    "ōrenkʻ"
   ],
   [
    "ենթարկվել",
    "to obey, to submit (with the dative)",
    "v",
    "entʻarkvel"
   ],
   [
    "պարտավոր",
    "obliged",
    "adj",
    "partavor"
   ],
   [
    "դրական",
    "positive",
    "adj",
    "drakan"
   ],
   [
    "բացասական",
    "negative",
    "adj",
    "bacʻasakan"
   ],
   [
    "լիցք",
    "charge",
    "n",
    "litsk"
   ],
   [
    "մասամբ",
    "partly",
    "adv",
    "masamb"
   ],
   [
    "լռություն",
    "silence",
    "n",
    "lṙutʻyun"
   ],
   [
    "ոմանք",
    "some (people)",
    "n",
    "omankʻ"
   ],
   [
    "վեճ",
    "argument, quarrel",
    "n",
    "več"
   ]
  ],
  "grammar": {
   "title": "Reference, contrast and ellipsis across sentences",
   "summary": "ինչը picks up the whole preceding clause: … կտեսնեք բևեռային գիշերը, ինչը նշանակում է, որ արևը հորիզոնից վեր չի բարձրանում: (… you will see the polar night, which means that the sun does not rise above the horizon.)",
   "body": [
    "**A whole clause: ինչը.** The relative word որը refers to a noun. **ինչը** refers to everything just said: “կտեսնեք բևեռային գիշերը, **ինչը նշանակում է, որ** արևը հորիզոնից վեր չի բարձրանում”. It lets you state a fact and interpret it in one sentence.",
    "**Pointing back: այդպիսի and նույնը.** **այդպիսի** classifies what was mentioned and often judges it: **Դու պարտավոր չես ենթարկվել այդպիսի օրենքի։** (You don’t have to obey such a law.) **նույնը** replaces a whole action: **Ես նույնը կանեի, եթե քո տեղը լինեի։** (I would’ve done the same if I were you.) To rephrase instead of repeating, use **այլ կերպ** (in another way): the linking phrase is **այլ կերպ ասած**, “in other words”.",
    "**Contrast: մինչդեռ.** It sets two statements of equal weight against each other: “Պրոտոններն ունեն դրական էլեկտրական լիցք, **մինչդեռ** նեյտրոնները չունեն որևէ լիցք”. Unlike չնայած, it does not say that the second fact is surprising.",
    "**Leaving out: իսկ … ՝.** When the second half repeats the verb, drop it and write **՝** after the new subject or place: **Թոմը ձախ ձեռքում պահում էր դանակ, իսկ աջում՝ բեյսբոլի մահակ։** (Tom was holding a knife in his left hand and a baseball bat in his right.) If the second half is negative, **ոչ** alone is enough: **Նրանցից ոմանք առողջ են, իսկ ուրիշները՝ ոչ։** (Some of them are healthy, but others are not.)"
   ],
   "ex": [
    [
     "Եթե ձմռանն այցելեք Արկտիկական կամ Անտարկտիկական շրջանները, կտեսնեք բևեռային գիշերը, ինչը նշանակում է, որ արևը հորիզոնից վեր չի բարձրանում:",
     "Yete dzmrann aytselek Arktikakan kam Antarktikakan shrjannery, ktesnek beverayin gishery, inchy nshanakum e, vor arevy horizonits ver chi bardzranum. — If you visit the Arctic or Antarctic areas in the winter you will see the polar night, which means that the sun doesn’t rise above the horizon."
    ],
    [
     "Դու պարտավոր չես ենթարկվել այդպիսի օրենքի։",
     "Du partavor ches yentarkvel aydpisi orenki. — You don’t have to obey such a law."
    ],
    [
     "Ես նույնը կանեի, եթե քո տեղը լինեի։",
     "Yes nuyny kanei, yete ko teghy linei. — I would’ve done the same if I were you."
    ],
    [
     "Պրոտոններն ունեն դրական էլեկտրական լիցք, մինչդեռ նեյտրոնները չունեն որևէ լիցք: Էլեկտրոններն ունեն բացասական էլեկտրական լիցք:",
     "Protonnern unen drakan elektrakan litsk, minchder neytronnery chunen voreve litsk. Elektronnern unen batsasakan elektrakan litsk. — Protons have a positive electric charge while neutrons have no charge. Electrons have a negative electric charge."
    ],
    [
     "Թոմը ձախ ձեռքում պահում էր դանակ, իսկ աջում՝ բեյսբոլի մահակ։",
     "Tomy dzakh dzerkum pahum er danak, isk ajum, beysboli mahak. — Tom was holding a knife in his left hand and a baseball bat in his right."
    ],
    [
     "Նրանցից ոմանք առողջ են, իսկ ուրիշները՝ ոչ։",
     "Nrantsits vomank aroghj en, isk urishnery, voch. — Some of them are healthy, but others are not."
    ]
   ],
   "drills": [
    [
     "Leave out the repeated verb: Some of them are healthy, but others are not.",
     [
      "Նրանցից ոմանք առողջ են, իսկ ուրիշները՝ ոչ։"
     ]
    ],
    [
     "Tell a friend, with այդպիսի: You don’t have to obey such a law.",
     [
      "Դու պարտավոր չես ենթարկվել այդպիսի օրենքի։",
      "Պարտավոր չես ենթարկվել այդպիսի օրենքի։"
     ]
    ],
    [
     "Tell a friend, with նույնը: I would’ve done the same if I were you.",
     [
      "Ես նույնը կանեի, եթե քո տեղը լինեի։",
      "Նույնը կանեի, եթե քո տեղը լինեի։",
      "Եթե քո տեղը լինեի, ես նույնը կանեի։",
      "Եթե քո տեղը լինեի, նույնը կանեի։"
     ]
    ],
    [
     "Say with նույնը: I’ll eat the same thing Tom eats.",
     [
      "Ես կուտեմ նույնը, ինչ Թոմն է ուտում։",
      "Կուտեմ նույնը, ինչ Թոմն է ուտում։"
     ]
    ],
    [
     "Say with այդպիսի: I can’t do anything like that.",
     [
      "Ես չեմ կարող այդպիսի բան անել։",
      "Չեմ կարող այդպիսի բան անել։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two flats",
   "lines": [
    [
     "A",
     "Տեսա՞ր այն երկու բնակարանը։",
     "Tesar ayn yerku bnakarany? — Did you see those two flats?"
    ],
    [
     "B",
     "Այո։ Առաջինը մեծ է, բայց հին, իսկ մյուսը՝ նոր, բայց փոքր։",
     "Ayo. Arajiny mets e, bayts hin, isk myusy, nor, bayts pokr. — Yes. The first is big but old, and the other is new but small."
    ],
    [
     "A",
     "Իսկ ո՞րն է ավելի էժան։",
     "Isk vorn e aveli ezhan? — And which is cheaper?"
    ],
    [
     "B",
     "Առաջինը, ինչը տարօրինակ է։",
     "Arajiny, inchy tarorinak e. — The first, which is strange."
    ],
    [
     "A",
     "Ինչո՞ւ։ Հին բնակարանը հաճախ էժան է լինում։",
     "Inchu? Hin bnakarany hachakh ezhan e linum. — Why? An old flat is often cheap."
    ],
    [
     "B",
     "Այո, բայց այն քաղաքի կենտրոնում է, մինչդեռ մյուսը քաղաքից շատ հեռու է։",
     "Ayo, bayts ayn kaghaki kentronum e, minchder myusy kaghakits shat heru e. — Yes, but it is in the centre of the city, whereas the other is very far from the city."
    ],
    [
     "A",
     "Այլ կերպ ասած՝ դու առաջինն ես ուզում։",
     "Ayl kerp asats, du arajinn es uzum. — In other words, you want the first one."
    ],
    [
     "B",
     "Ես՝ այո, իսկ կինս՝ ոչ։",
     "Yes, ayo, isk kins, voch. — I do, but my wife doesn’t."
    ]
   ],
   "qs": [
    {
     "q": "What does B find strange?",
     "a": [
      "that the first flat is cheaper",
      "the first flat is cheaper although it is in the centre",
      "the flat in the centre is cheaper"
     ]
    },
    {
     "q": "Do B and his wife agree?",
     "a": [
      "no",
      "no, she does not want the first flat"
     ]
    }
   ]
  },
  "text": {
   "title": "Գիրք, թե ֆիլմ",
   "kind": "Opinion",
   "paras": [
    [
     "Ընկերներիս մի մասը միայն գրքեր է կարդում, մինչդեռ մյուսները միայն ֆիլմեր են դիտում։ Առաջին խումբը կարծում է, որ ֆիլմ դիտելը ժամանակի կորուստ է, իսկ երկրորդն ասում է նույնը գրքերի մասին։",
     "Ynkerneris mi masy miayn grker e kardum, minchder myusnery miayn filmer en ditum. Arajin khumby kartsum e, vor film ditely zhamanaki korust e, isk yerkrordn asum e nuyny grkeri masin. — Some of my friends only read books, whereas the others only watch films. The first group thinks that watching films is a waste of time, and the second says the same about books."
    ],
    [
     "Երկուսն էլ մասամբ ճիշտ են, ինչը վեճը միայն ավելի երկար է դարձնում։ Այդպիսի վեճը հաղթող չունի, որովհետև յուրաքանչյուրը խոսում է իր փորձի մասին և կարծում է, որ խոսում է բոլորի մասին։",
     "Yerkusn el masamb chisht en, inchy vechy miayn aveli yerkar e dardznum. Aydpisi vechy haghtogh chuni, vorovhetev yurakanchyury khosum e ir pordzi masin yev kartsum e, vor khosum e bolori masin. — Both are partly right, which only makes the argument longer. An argument of that kind has no winner, because each speaks about his own experience and thinks that he is speaking about everyone."
    ],
    [
     "Այլ կերպ ասած՝ սա վեճ է ոչ թե գրքերի և ֆիլմերի, այլ մարդկանց մասին։ Ոմանք սիրում են լռությունը, ուրիշները՝ ոչ, և դա լավ է. հակառակ դեպքում ո՞ւմ հետ պետք է խոսեի ֆիլմերի մասին։",
     "Ayl kerp asats, sa vech e voch te grkeri yev filmeri, ayl mardkants masin. Vomank sirum en lrutyuny, urishnery, voch, yev da lav e. hakarak depkum um het petk e khosei filmeri masin? — In other words, this is an argument not about books and films but about people. Some like silence, others do not, and that is good: otherwise, whom would I have to talk to about films?"
    ]
   ],
   "qs": [
    {
     "q": "What does ինչը refer to in the second paragraph?",
     "a": [
      "the fact that both are partly right",
      "both being partly right"
     ]
    },
    {
     "q": "According to the writer, what is the argument really about?",
     "a": [
      "people",
      "people, not books and films"
     ]
    },
    {
     "q": "Which group does the last sentence suggest the writer belongs to, or at least enjoys talking with?",
     "a": [
      "those who watch films",
      "the film group",
      "film lovers"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Հաշվի առնել, կրակին յուղ լցնել: collocations and idioms",
  "goal": "Use fixed verb phrases and a few idioms as whole units, with the auxiliary and the negative in the right place.",
  "can": [
   "Split a fixed phrase with the auxiliary: տեղի է ունեցել, ձեռք է բերել",
   "Choose the right case or postposition: հույս դնել … վրա, կախված է …-ից",
   "Use idioms such as կրակին յուղ լցնել, երկար-բարակ խոսել and վաղ թե ուշ in the right setting"
  ],
  "words": [
   [
    "տեղի ունենալ",
    "to take place, to happen",
    "phrase",
    "teġi unenal"
   ],
   [
    "ձեռք բերել",
    "to obtain, to acquire",
    "phrase",
    "dzerk berel"
   ],
   [
    "հաշվի առնել",
    "to take into account",
    "phrase",
    "hašvi aṙnel"
   ],
   [
    "ուշադրություն դարձնել",
    "to pay attention",
    "phrase",
    "ušadrutʻyun darjnel"
   ],
   [
    "դեր խաղալ",
    "to play a role, to matter",
    "phrase",
    "der khaghal"
   ],
   [
    "նկատի ունենալ",
    "to mean, to have in mind",
    "phrase",
    "nkati unenal"
   ],
   [
    "հույս դնել",
    "to count on, to pin hopes on (with վրա)",
    "phrase",
    "huys dnel"
   ],
   [
    "ներողություն խնդրել",
    "to apologise (with -ից)",
    "phrase",
    "neroġutʻyun xndrel"
   ],
   [
    "գործի անցնել",
    "to get down to business",
    "phrase",
    "gortsi antsnel"
   ],
   [
    "երկար-բարակ",
    "at great length, beating about the bush",
    "adv",
    "yerkar-barak"
   ],
   [
    "վաղ թե ուշ",
    "sooner or later",
    "phrase",
    "vaġ tʻe uš"
   ],
   [
    "կրակին յուղ լցնել",
    "to add fuel to the fire",
    "phrase",
    "krakin yugh ltsnel"
   ],
   [
    "կախված է",
    "depends (with -ից)",
    "v",
    "kakhvats e"
   ],
   [
    "անկախություն",
    "independence",
    "n",
    "ankaxutʻyun"
   ],
   [
    "խաղաղություն",
    "peace",
    "n",
    "xaġaġutʻyun"
   ]
  ],
  "grammar": {
   "title": "Fixed verb phrases and idioms as units",
   "summary": "The auxiliary goes inside the phrase: Դեպքը տեղի է ունեցել կեսգիշերին։ (The incident took place at midnight.)",
   "body": [
    "**The auxiliary goes inside.** In these phrases the first word carries the focus, so the auxiliary follows it directly: **Դեպքը տեղի է ունեցել կեսգիշերին։** (The incident took place at midnight.) “իր անկախությունը **ձեռք է բերել** 1839 թվականին” (it gained its independence in 1839). **Ամեն ինչ դեր է խաղում:** (Everything matters.)",
    "**The negative goes on the verb.** The simple past takes **չ-** on the verb part: **Թոմը ուշադրություն չդարձրեց Մերիի դիտողությանը։** (Tom didn’t pay attention to Mary’s remark.) In a prohibition **մի** also stands before the verb part: **Թոմի վրա ուշադրություն մի դարձրու:** (Ignore Tom.)",
    "**Each phrase governs its own case.** հույս դնել takes a genitive with **վրա**: **Դու հույս դրեցիր եղբորդ վրա:** (You counted on your brother.) ուշադրություն դարձնել takes the dative (դիտողությանը) or **վրա**, as the two sentences above show. կախված է takes **-ից**, and a clause needs the pronoun նրանից as its support: **Կախված է նրանից, թե ինչ նկատի ունեք։** (It depends on what you mean.)",
    "**Idioms are conversational.** **Կրակին յուղ մի՛ լցրու։** (Don’t add fuel to the fire.) **Արի երկար-բարակ չխոսենք ու գործի անցնենք:** (Let’s stop beating around the bush and cut to the chase.) Both examples speak to a friend. In a report, say what you mean directly and keep the neutral phrases of the first paragraph, such as տեղի ունենալ and ձեռք բերել."
   ],
   "ex": [
    [
     "Դեպքը տեղի է ունեցել կեսգիշերին։",
     "Depky teghi e unetsel kesgisherin. — The incident took place at midnight."
    ],
    [
     "Լյուքսեմբուրգը երկարամյա պատմություն ունի, սակայն իր անկախությունը ձեռք է բերել 1839 թվականին:",
     "Lyuksemburgy yerkaramya patmutyun uni, sakayn ir ankakhutyuny dzerk e berel 1839 tvakanin. — Luxembourg has a long history, but it gained its independence in 1839."
    ],
    [
     "Թոմը ուշադրություն չդարձրեց Մերիի դիտողությանը։",
     "Tomy ushadrutyun chdardzrets Merii ditoghutyany. — Tom didn’t pay attention to Mary’s remark."
    ],
    [
     "Դու հույս դրեցիր եղբորդ վրա:",
     "Du huys dretsir yeghbord vra. — You counted on your brother."
    ],
    [
     "Կախված է նրանից, թե ինչ նկատի ունեք։",
     "Kakhvats e nranits, te inch nkati unek. — It depends on what you mean."
    ],
    [
     "Արի երկար-բարակ չխոսենք ու գործի անցնենք:",
     "Ari yerkar-barak chkhosenk u gortsi antsnenk. — Let’s stop beating around the bush and cut to the chase."
    ]
   ],
   "drills": [
    [
     "Say with տեղի ունենալ: The incident took place at midnight.",
     [
      "Դեպքը տեղի է ունեցել կեսգիշերին։"
     ]
    ],
    [
     "Tell a friend, with հույս դնել: You counted on your brother.",
     [
      "Դու հույս դրեցիր եղբորդ վրա:",
      "Հույս դրեցիր եղբորդ վրա:"
     ]
    ],
    [
     "Answer evasively but politely: It depends on what you mean.",
     [
      "Կախված է նրանից, թե ինչ նկատի ունեք։",
      "Դա կախված է նրանից, թե ինչ նկատի ունեք։"
     ]
    ],
    [
     "Warn a friend with an idiom: Don’t add fuel to the fire.",
     [
      "Կրակին յուղ մի՛ լցրու։"
     ]
    ],
    [
     "Say with դեր խաղալ: Religion played an important role during the Middle Ages.",
     [
      "Կրոնը կարևոր դեր խաղաց միջնադարում։",
      "Միջնադարում կրոնը կարևոր դեր խաղաց։"
     ]
    ],
    [
     "Tell a friend, with վաղ թե ուշ: I knew you’d come sooner or later.",
     [
      "Ես գիտեի, որ վաղ թե ուշ կգաս:",
      "Գիտեի, որ վաղ թե ուշ կգաս:"
     ]
    ]
   ],
   "mistake": [
    "Դեպքը տեղի ունեցել է կեսգիշերին։",
    "Դեպքը տեղի է ունեցել կեսգիշերին։",
    "In a neutral statement the auxiliary follows the first word of the phrase: տեղի է ունեցել."
   ]
  },
  "dialogue": {
   "title": "Between two friends",
   "lines": [
    [
     "A",
     "Լսե՞լ ես, թե ինչ է տեղի ունեցել այստեղ այսօր կեսօրին:",
     "Lsel es, te inch e teghi unetsel aystegh aysor kesorin? — Did you hear about what happened here this afternoon?"
    ],
    [
     "B",
     "Այո, Թոմն ու Մերին նորից վիճել են։",
     "Ayo, Tomn u Merin norits vichel en. — Yes, Tom and Mary have quarrelled again."
    ],
    [
     "A",
     "Եվ ո՞վ է մեղավոր։",
     "Yev ov e meghavor? — And who is to blame?"
    ],
    [
     "B",
     "Կախված է նրանից, թե ում կհարցնես։",
     "Kakhvats e nranits, te um khartsnes. — It depends on who you ask."
    ],
    [
     "A",
     "Չեմ հասկանում, թե ինչ նկատի ունես։",
     "Chem haskanum, te inch nkati unes. — I don’t understand what you mean."
    ],
    [
     "B",
     "Թոմը հաշվի չի առնում ուրիշների կարծիքը, իսկ Մերին ամեն բառի ուշադրություն է դարձնում։",
     "Tomy hashvi chi arnum urishneri kartsiky, isk Merin amen bari ushadrutyun e dardznum. — Tom doesn’t take other people’s opinions into account, and Mary pays attention to every word."
    ],
    [
     "A",
     "Գուցե ես խոսեմ նրանց հետ։",
     "Gutse yes khosem nrants het. — Maybe I should talk to them."
    ],
    [
     "B",
     "Ոչ, կրակին յուղ մի՛ լցրու։ Վաղ թե ուշ նրանցից մեկը ներողություն կխնդրի։",
     "Voch, krakin yugh mi ltsru. Vagh te ush nrantsits meky neroghutyun kkhndri. — No, don’t add fuel to the fire. Sooner or later one of them will apologise."
    ]
   ],
   "qs": [
    {
     "q": "What, according to B, is Tom’s fault?",
     "a": [
      "he does not take others’ opinions into account",
      "he ignores other people’s opinions"
     ]
    },
    {
     "q": "Why should A stay out of it?",
     "a": [
      "it would add fuel to the fire",
      "one of them will apologise sooner or later",
      "it would make things worse"
     ]
    }
   ]
  },
  "text": {
   "title": "Վեճի մասին",
   "kind": "Opinion",
   "paras": [
    [
     "Վեճը հաճախ տեղի է ունենում ոչ թե մեծ խնդրի, այլ մեկ կոպիտ բառի պատճառով։ Մենք միայն այդ բառի վրա ենք ուշադրություն դարձնում և մոռանում ենք հարցնել, թե ինչ նկատի ուներ մեր ընկերը։",
     "Vechy hachakh teghi e unenum voch te mets khndri, ayl mek kopit bari patcharov. Menk miayn ayd bari vra enk ushadrutyun dardznum yev moranum enk hartsnel, te inch nkati uner mer ynkery. — A quarrel often takes place not because of a big problem but because of one rude word. We pay attention only to that word and forget to ask what our friend meant."
    ],
    [
     "Լավ ընկերը կրակին յուղ չի լցնում։ Նա հաշվի է առնում, որ հոգնած մարդը երբեմն ասում է այն, ինչ չի մտածում։",
     "Lav ynkery krakin yugh chi ltsnum. Na hashvi e arnum, vor hognats mardy yerbemn asum e ayn, inch chi mtatsum. — A good friend does not add fuel to the fire. He takes into account that a tired person sometimes says what he does not think."
    ],
    [
     "Իհարկե, միայն ժամանակի վրա հույս դնել չի կարելի։ Խաղաղություն ձեռք բերելու համար մեկը պետք է առաջինը ներողություն խնդրի։ Տարօրինակ է, բայց դա հաճախ անում է հենց նա, ով մեղավոր չէ։",
     "Iharke, miayn zhamanaki vra huys dnel chi kareli. Khaghaghutyun dzerk berelu hamar meky petk e arajiny neroghutyun khndri. Tarorinak e, bayts da hachakh anum e hents na, ov meghavor che. — Of course, one cannot count on time alone. To obtain peace, someone has to be the first to apologise. Strangely, it is often the very person who is not to blame who does so."
    ]
   ],
   "qs": [
    {
     "q": "What usually sets off a quarrel, according to the writer?",
     "a": [
      "one rude word",
      "a rude word"
     ]
    },
    {
     "q": "What does a good friend take into account?",
     "a": [
      "that a tired person sometimes says what he does not think",
      "tired people say things they do not mean"
     ]
    },
    {
     "q": "What irony does the writer see in apologies?",
     "a": [
      "the one who apologises first is often not to blame",
      "the innocent one often apologises"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Մինչ, նախքան, երազանք էր մնալու: narrative with shifting time",
  "goal": "Tell a story that moves back and forward in time, and let the reader see events through the eyes of the people in it.",
  "can": [
   "Step back in time with the pluperfect: խոստացել էինք, կորցրել էր",
   "Look ahead from a past moment with -լու էր and with կ- forms after գիտեի, որ",
   "Overlap and order events with մինչ, նախքան, -լիս and հենց որ"
  ],
  "words": [
   [
    "կորցնել",
    "to lose",
    "v",
    "korcʻnel"
   ],
   [
    "նախքան",
    "before (with a verb in -ելը)",
    "prep",
    "nakhkan"
   ],
   [
    "մինչ",
    "while",
    "conj",
    "minčʻ"
   ],
   [
    "երազանք",
    "dream, aspiration",
    "n",
    "yerazank"
   ],
   [
    "նվիրատվություն",
    "donation",
    "n",
    "nviratvutyun"
   ],
   [
    "միջոցներ",
    "means, resources; measures",
    "n",
    "mijotsner"
   ],
   [
    "հրդեհ",
    "fire, blaze",
    "n",
    "hrdeh"
   ],
   [
    "մարել",
    "to put out, to extinguish",
    "v",
    "marel"
   ],
   [
    "կեսգիշեր",
    "midnight",
    "n",
    "kesgišer"
   ],
   [
    "ներսում",
    "inside",
    "adv",
    "nersum"
   ],
   [
    "պարզապես",
    "simply, just",
    "adv",
    "parzapes"
   ],
   [
    "նիհարել",
    "to lose weight",
    "v",
    "niharel"
   ]
  ],
  "grammar": {
   "title": "Looking back and looking ahead from a past moment",
   "summary": "The pluperfect steps back from the story line: Մենք արեցինք այն, ինչ խոստացել էինք անել ձեզ համար։ (We did what we promised to do for you.)",
   "body": [
    "**Back: the pluperfect.** The story line runs in the simple past (**արեցինք**). What was already complete at that moment takes the participle in -ել with **էի, էր, էինք…**: **Մենք արեցինք այն, ինչ խոստացել էինք անել ձեզ համար։** English often leaves this unmarked (“what we promised”); Armenian can show it. In **Մերին կորցրել էր ականջօղը։** (Mary had lost an earring.) the form alone tells you that the scene itself comes later.",
    "**Ahead: -լու էր.** The future in -լու with a past auxiliary looks forward from a past moment: “դա պարզապես **երազանք էր մնալու**” (it was simply going to remain a dream). In the full example the donation did come, so the form names the future that was avoided. Note that **էր** stands before մնալու, after the word in focus.",
    "**Ahead, inside someone’s head.** After a past verb of knowing or expecting, Armenian keeps the form the person would have thought at the time: **Ես գիտեի, որ դու կծիծաղես:** (I knew you’d laugh.) The thought was “դու կծիծաղես”, and it stays so. English shifts “will” to “would”; here nothing shifts, and the reader stands beside the character.",
    "**Overlap and order.** **մինչ** with a past verb sets two lines side by side: **Մինչ նա հիվանդ էր, նա շատ նիհարեց։** (While he was sick, he lost a lot of weight.) The form in **-լիս** does the same inside one clause: “մեքենա վարելիս” (while driving). **նախքան** takes the verbal noun: **Նա ամուսնացել է Կանադայում, նախքան Ալժիր մեկնելը։** (He got married in Canada before going to Algeria.)"
   ],
   "ex": [
    [
     "Մենք արեցինք այն, ինչ խոստացել էինք անել ձեզ համար։",
     "Menk aretsink ayn, inch khostatsel eink anel dzez hamar. — We did what we promised to do for you."
    ],
    [
     "Մերին կորցրել էր ականջօղը։",
     "Merin kortsrel er akanjoghy. — Mary had lost an earring."
    ],
    [
     "Առանց իր նվիրատվության մեր այն ժամանակվա սուղ միջոցներով դա պարզապես երազանք էր մնալու։",
     "Arants ir nviratvutyan mer ayn zhamanakva sugh mijotsnerov da parzapes yerazank er mnalu. — Without his or her donation, with our scarce means of that time, it was simply going to remain a dream."
    ],
    [
     "Ես գիտեի, որ դու կծիծաղես:",
     "Yes gitei, vor du ktsitsaghes. — I knew you’d laugh."
    ],
    [
     "Մինչ նա հիվանդ էր, նա շատ նիհարեց։",
     "Minch na hivand er, na shat niharets. — While he was sick, he lost a lot of weight."
    ],
    [
     "Նա ամուսնացել է Կանադայում, նախքան Ալժիր մեկնելը։",
     "Na amusnatsel e Kanadayum, nakhkan Alzhir meknely. — He got married in Canada before going to Algeria."
    ]
   ],
   "drills": [
    [
     "Keep both time levels (polite): We did what we had promised to do for you.",
     [
      "Մենք արեցինք այն, ինչ խոստացել էինք անել ձեզ համար։",
      "Արեցինք այն, ինչ խոստացել էինք անել ձեզ համար։"
     ]
    ],
    [
     "Tell a friend, without shifting the future: I knew you’d wait for me.",
     [
      "Ես գիտեի, որ դու ինձ կսպասես:",
      "Գիտեի, որ ինձ կսպասես:",
      "Գիտեի, որ դու ինձ կսպասես:",
      "Ես գիտեի, որ ինձ կսպասես:"
     ]
    ],
    [
     "Say with մինչ: While he was sick, he lost a lot of weight.",
     [
      "Մինչ նա հիվանդ էր, նա շատ նիհարեց։",
      "Մինչ նա հիվանդ էր, շատ նիհարեց։"
     ]
    ],
    [
     "Say with նախքան: He got married in Canada before going to Algeria.",
     [
      "Նա ամուսնացել է Կանադայում, նախքան Ալժիր մեկնելը։",
      "Նախքան Ալժիր մեկնելը նա ամուսնացել է Կանադայում։"
     ]
    ],
    [
     "Say with հենց որ (formal you): As soon as they return, I will telephone you.",
     [
      "Հենց որ նրանք վերադառնան, ես ձեզ կզանգահարեմ։",
      "Հենց որ նրանք վերադառնան, ձեզ կզանգահարեմ։"
     ]
    ],
    [
     "Step back from the scene: Mary had lost an earring.",
     [
      "Մերին կորցրել էր ականջօղը։"
     ]
    ]
   ],
   "mistake": [
    "Նա ամուսնացել է Կանադայում, նախքան Ալժիր մեկնել։",
    "Նա ամուսնացել է Կանադայում, նախքան Ալժիր մեկնելը։",
    "After նախքան the verb is a noun and takes the article: մեկնելը."
   ]
  },
  "dialogue": {
   "title": "What the neighbour saw",
   "lines": [
    [
     "A",
     "Ի՞նչ էր պատահել, երբ դուք եկաք։",
     "Inch er patahel, yerb duk yekak? — What had happened when you came?"
    ],
    [
     "B",
     "Հրդեհը սկսվել էր իմ գալուց առաջ, բայց մարդիկ դեռ ներսում էին։",
     "Hrdehy sksvel er im galuts araj, bayts mardik der nersum ein. — The fire had started before I came, but people were still inside."
    ],
    [
     "A",
     "Դուք գիտեի՞ք, որ ներսում մարդ կա։",
     "Duk giteik, vor nersum mard ka? — Did you know that there was someone inside?"
    ],
    [
     "B",
     "Ոչ։ Ինձ ասել էին, որ բոլորը դուրս են եկել։",
     "Voch. Indz asel ein, vor bolory durs en yekel. — No. I had been told that everyone had come out."
    ],
    [
     "A",
     "Եվ ե՞րբ իմացաք, որ դա ճիշտ չէ։",
     "Yev yerb imatsak, vor da chisht che? — And when did you find out that it wasn’t true?"
    ],
    [
     "B",
     "Մինչ ես զանգահարում էի, պատուհանից մի ձայն լսեցի։",
     "Minch yes zangaharum ei, patuhanits mi dzayn lsetsi. — While I was phoning, I heard a voice from the window."
    ],
    [
     "A",
     "Ե՞րբ մարեցին հրդեհը։",
     "Yerb maretsin hrdehy? — When did they put out the fire?"
    ],
    [
     "B",
     "Կեսգիշերին։ Ես գիտեի, որ այդ գիշեր չեմ քնելու։",
     "Kesgisherin. Yes gitei, vor ayd gisher chem knelu. — At midnight. I knew that I was not going to sleep that night."
    ]
   ],
   "qs": [
    {
     "q": "What had B been told?",
     "a": [
      "that everyone had come out",
      "everyone was out"
     ]
    },
    {
     "q": "How did B learn that someone was still inside?",
     "a": [
      "B heard a voice from the window",
      "a voice from the window",
      "heard a voice while phoning"
     ]
    }
   ]
  },
  "text": {
   "title": "Սեղանին թողնված նամակը",
   "kind": "Story",
   "paras": [
    [
     "Երբ Մերին մտավ սենյակ, Թոմն արդեն գնացել էր։ Սեղանին մի նամակ կար, որը նա գրել էր նախքան մեկնելը։",
     "Yerb Merin mtav senyak, Tomn arden gnatsel er. Seghanin mi namak kar, vory na grel er nakhkan meknely. — When Mary entered the room, Tom had already gone. On the table there was a letter, which he had written before leaving."
    ],
    [
     "«Գիտեմ, որ դու կծիծաղես», գրել էր Թոմը։ Տարիներ առաջ նրանք խոստացել էին միասին ճանապարհորդել, բայց Մերին միշտ կարծել էր, որ դա պարզապես երազանք է մնալու։",
     "\"Gitem, vor du ktsitsaghes\", grel er Tomy. Tariner araj nrank khostatsel ein miasin chanaparhordel, bayts Merin misht kartsel er, vor da parzapes yerazank e mnalu. — “I know you will laugh,” Tom had written. Years ago they had promised to travel together, but Mary had always thought that it was simply going to remain a dream."
    ],
    [
     "Բայց Մերին չէր ծիծաղում։ Մինչ նա նայում էր նամակին, հեռախոսը զանգեց։ Նա դեռ չգիտեր, որ մեկ ժամ հետո ինքն էլ օդանավակայանում է լինելու։",
     "Bayts Merin cher tsitsaghum. Minch na nayum er namakin, herakhosy zangets. Na der chgiter, vor mek zham heto inkn el odanavakayanum e linelu. — But Mary was not laughing. While she was looking at the letter, the phone rang. She did not yet know that an hour later she too was going to be at the airport."
    ]
   ],
   "qs": [
    {
     "q": "When had Tom written the letter?",
     "a": [
      "before leaving",
      "before he left"
     ]
    },
    {
     "q": "What had Mary always thought about the promise?",
     "a": [
      "that it would remain a dream",
      "it would stay a dream"
     ]
    },
    {
     "q": "What does the reader learn before Mary does?",
     "a": [
      "that she will be at the airport in an hour",
      "she will be at the airport",
      "she is going to the airport"
     ]
    }
   ]
  }
 }
]);
