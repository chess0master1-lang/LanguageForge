import { advBlock } from './_adv.js';

// Armenian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HY = advBlock('hy', 26, [
 {
  "level": "A2",
  "title": "Զանգիր ինձ: calls, messages and letters",
  "goal": "Say who you called, what you sent and what you received, and arrange to call someone back.",
  "can": [
   "Say who you called with զանգել and the person in -ին: Նա զանգեց իր ծնողներին",
   "Say what you sent and received: Նա մեզ նամակ ուղարկեց, Ես ստացա ձեր նամակը",
   "Ask for a phone number and promise to call later: Ունե՞ս նրա հեռախոսահամարը, Ես քեզ ավելի ուշ կզանգեմ"
  ],
  "words": [
   [
    "զանգել",
    "to call (on the phone)",
    "v",
    "zangel"
   ],
   [
    "զանգահարել",
    "to phone, to ring",
    "v",
    "zangaharel"
   ],
   [
    "նամակ",
    "letter",
    "n",
    "namak"
   ],
   [
    "հեռախոսահամար",
    "phone number",
    "n",
    "herakhosahamar"
   ],
   [
    "ուղարկել",
    "to send",
    "v",
    "ugharkel"
   ],
   [
    "ստանալ",
    "to receive, to get",
    "v",
    "stanal"
   ],
   [
    "բջջային հեռախոս",
    "mobile phone",
    "phrase",
    "bjjayin herakhos"
   ],
   [
    "նորից",
    "again",
    "adv",
    "norits"
   ],
   [
    "ավելի ուշ",
    "later",
    "phrase",
    "aveli ush"
   ],
   [
    "ծնողներ",
    "parents",
    "n",
    "tsnoghner"
   ],
   [
    "հետ զանգել",
    "to call back",
    "phrase",
    "het zangel"
   ],
   [
    "ինչ-որ մեկը",
    "someone, anyone",
    "phrase",
    "inch-vor meky"
   ]
  ],
  "grammar": {
   "title": "Calling, sending and receiving",
   "summary": "The person you call takes -ին: Նա զանգեց իր ծնողներին (He called his parents).",
   "body": [
    "**զանգել** (to call) and its longer synonym **զանգահարել** (to phone) put the person you call in the dative, which for nouns ends in **-ին**: *Նա զանգեց իր ծնողներին* (He called his parents), *Ես զանգեցի Թոմի ծնողներին* (I called Tom’s parents), *Զանգիր բժշկին* (Call the doctor). With pronouns use **ինձ, քեզ, նրան, մեզ, ձեզ**: *Ո՞վ է նրան զանգել* (Who rang her?).",
    "**ուղարկել** (to send): the thing sent stays plain, the person who gets it is in the dative: *Նա մեզ նամակ ուղարկեց* (She sent us a letter), *Նա նամակ ուղարկեց նրանց* (He sent them a letter). A country you send to needs no ending: *Կարո՞ղ ես այս նամակը ուղարկել Ճապոնիա* (Can you send this letter to Japan?).",
    "**ստանալ** (to receive) has the past **ստացա** (I received) and the perfect **ստացել եմ**: *Երեկ ստացա նրա նամակը* (Yesterday I received his letter), *Ես նամակ եմ ստացել* (I’ve received a letter). A particular letter takes the article: **նամակը**.",
    "On the phone you will need the future with **կ-** and a few fixed phrases: *Ես քեզ ավելի ուշ կզանգեմ* (I’ll call you later), *Ունե՞ս նրա հեռախոսահամարը* (Do you have his number?), *Կարո՞ղ ես նրան ասել, որ հետ զանգի* (Can you tell her to call back?). Learn **որ հետ զանգի** as a phrase for now; the form after **որ** is the subjunctive."
   ],
   "ex": [
    [
     "Նա զանգեց իր ծնողներին։",
     "Na zangets ir tsnoghnerin. — He called his parents."
    ],
    [
     "Նա մեզ նամակ ուղարկեց։",
     "Na mez namak ugharkets. — She sent us a letter."
    ],
    [
     "Երեկ ստացա նրա նամակը։",
     "Yerek statsa nra namaky. — Yesterday I received his letter."
    ],
    [
     "Ես քեզ ավելի ուշ կզանգեմ։",
     "Yes kez aveli ush kzangem. — I’ll call you later."
    ],
    [
     "Կարո՞ղ ես նրան ասել, որ հետ զանգի։",
     "Karogh es nran asel, vor het zangi? — Can you tell her to call back?"
    ],
    [
     "Ինչ-որ մեկը զանգե՞լ է:",
     "Inch-vor meky zangel e? — Did anyone call?"
    ]
   ],
   "drills": [
    [
     "Say in Armenian: He called his parents.",
     [
      "Նա զանգեց իր ծնողներին։"
     ]
    ],
    [
     "Say in Armenian: She sent us a letter.",
     [
      "Նա մեզ նամակ ուղարկեց։"
     ]
    ],
    [
     "Say in Armenian (polite “your”): I received your letter.",
     [
      "Ես ստացա ձեր նամակը։"
     ]
    ],
    [
     "Say in Armenian (informal “you”): I’ll call you later.",
     [
      "Ես քեզ ավելի ուշ կզանգեմ։",
      "Քեզ ավելի ուշ կզանգեմ։"
     ]
    ],
    [
     "Ask a friend in Armenian: Do you have his number?",
     [
      "Ունե՞ս նրա հեռախոսահամարը։"
     ]
    ],
    [
     "Ask in Armenian: Did anyone call?",
     [
      "Ինչ-որ մեկը զանգե՞լ է:"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Did anyone call?",
   "lines": [
    [
     "A",
     "Ինչ-որ մեկը զանգե՞լ է:",
     "Inch-vor meky zangel e? — Did anyone call?"
    ],
    [
     "B",
     "Այո, Թոմը նորից զանգեց։",
     "Ayo, Tomy norits zangets. — Yes, Tom called again."
    ],
    [
     "A",
     "Ես ուզում եմ զանգել նրան։ Ունե՞ս նրա հեռախոսահամարը։",
     "Yes uzum em zangel nran. Unes nra herakhosahamary? — I want to call him. Do you have his number?"
    ],
    [
     "B",
     "Այո, ես քեզ կտամ նրա հեռախոսահամարը։",
     "Ayo, yes kez ktam nra herakhosahamary. — Yes, I’ll give you his number."
    ],
    [
     "A",
     "Նա նաև նամակ ուղարկե՞ց։",
     "Na naev namak ugharkets? — Did he also send a letter?"
    ],
    [
     "B",
     "Այո, երեկ ստացա նրա նամակը։",
     "Ayo, yerek statsa nra namaky. — Yes, I received his letter yesterday."
    ],
    [
     "A",
     "Լավ, ես նրան ավելի ուշ կզանգեմ։",
     "Lav, yes nran aveli ush kzangem. — OK, I’ll call him later."
    ]
   ],
   "qs": [
    {
     "q": "Who called again?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When did B receive the letter?",
     "a": [
      "Yesterday"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Ինչպե՞ս եք, սիրելիս։ Երեկ ես ստացա ձեր նամակը։ Ես ձեզ անընդհատ կարոտում եմ։",
     "Inchpes ek, sirelis? Yerek es statsa dzer namaky. Yes dzez anyndhat karotum em. — How are you, my dear? Yesterday I received your letter. I miss you all the time."
    ],
    [
     "Թոմը նոր բջջային հեռախոս գնեց։ Ես խնդրեցի Թոմին զանգել ձեզ։",
     "Tomy nor bjjayin herakhos gnets. Yes khndretsi Tomin zangel dzez. — Tom bought a new mobile phone. I asked Tom to call you."
    ],
    [
     "Ես ձեզ կտամ իմ նոր հեռախոսահամարը։ Ես կզանգահարեմ ձեզ վաղը առավոտյան:",
     "Yes dzez ktam im nor herakhosahamary. Yes kzangaharem dzez vaghy aravotyan. — I’ll give you my new phone number. I’ll phone you tomorrow morning."
    ]
   ],
   "qs": [
    {
     "q": "When did the writer receive the letter?",
     "a": [
      "Yesterday"
     ]
    },
    {
     "q": "What did Tom buy?",
     "a": [
      "A new mobile phone",
      "A mobile phone",
      "A new phone"
     ]
    },
    {
     "q": "When will the writer phone?",
     "a": [
      "Tomorrow morning"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend (6–8 sentences): say who called, what you received and when you will call back.",
   "sub": "A good answer uses զանգել with a person, a past form such as ստացա, and a future with կ-.",
   "use": [
    "նորից",
    "զանգել",
    "ավելի ուշ"
   ],
   "model": [
    "Բարև, Աննա։ Այսօր Թոմը նորից զանգեց։ Երեկ ես ստացա նրա նամակը։ Նա գրում է, որ շուտով գալու է Երևան։ Ես ուզում եմ զանգել նրան, բայց հիմա շատ զբաղված եմ։ Ես նոր հեռախոս ունեմ և քեզ կտամ իմ հեռախոսահամարը։ Ես քեզ ավելի ուշ կզանգեմ։",
    "The model reports a call and a letter in the past, then promises a call with the կ- future."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ի՞նչ էիր անում: the imperfect past and telling a story",
  "goal": "Tell a story in order, separating what was going on (-ում էի) from what happened (aorist).",
  "can": [
   "Describe background and past habits with -ում էի: Ես ապրում էի ծնողներիս հետ",
   "Set an event against a background with երբ: Ես քնեցի, երբ ես վարում էի",
   "Order a story with սկզբում, ավելի ուշ, վերջապես and -ուց հետո"
  ],
  "words": [
   [
    "սկզբում",
    "at first",
    "adv",
    "skzbum"
   ],
   [
    "վերջապես",
    "finally, at last",
    "adv",
    "verjapes"
   ],
   [
    "երիտասարդ",
    "young",
    "adj",
    "yeritasard"
   ],
   [
    "հեծանիվ",
    "bicycle",
    "n",
    "hetsaniv"
   ],
   [
    "քշել",
    "to ride, to drive",
    "v",
    "kshel"
   ],
   [
    "մութ",
    "dark",
    "adj",
    "mut"
   ],
   [
    "հասնել",
    "to arrive, to reach",
    "v",
    "hasnel"
   ],
   [
    "քնել",
    "to sleep, to fall asleep",
    "v",
    "knel"
   ],
   [
    "վարել",
    "to drive",
    "v",
    "varel"
   ],
   [
    "հիվանդանոց",
    "hospital",
    "n",
    "hivandanots"
   ],
   [
    "բանկ",
    "bank",
    "n",
    "bank"
   ],
   [
    "պարապել",
    "to study, to practise",
    "v",
    "parapel"
   ],
   [
    "նպատակ",
    "goal",
    "n",
    "npatak"
   ],
   [
    "ճաշել",
    "to have lunch",
    "v",
    "chashel"
   ]
  ],
  "grammar": {
   "title": "The imperfect past and narrative order",
   "summary": "The imperfect past is the -ում form plus էի, էիր, էր…: Դու պարապում էիր (You were studying).",
   "body": [
    "To say what was going on, or what used to happen, take the **-ում** form you know from the present and put the auxiliary in the past: **էի, էիր, էր, էինք, էիք, էին**. *Դու պարապում էիր* (You were studying), *Մենք ապրում էինք Թոմի հետ* (We lived with Tom). The auxiliary may also stand before the verb: *Նա մենակ էր խաղում* (He played alone). Armenian marks this perfective/imperfective difference grammatically (WALS: Perfective / imperfective).",
    "The aorist you learned at A2 (**գնացի, խոսեցի**) reports one completed event. Combine the two to set an event against a background: *Ես քնեցի, երբ ես վարում էի* (I fell asleep while I was driving), *Արդեն մութ էր, երբ տուն հասա* (It was already dark when I got home).",
    "The imperfect also paints how life used to be: *Երբ նա երիտասարդ էր, սիրում էր հեծանիվ քշել* (When he was young, he liked to ride a bike), *Ապրում էր ծնողների հետ* (He lived with his parents).",
    "Order the events with **սկզբում** (at first), **ավելի ուշ** (later), **վերջապես** (finally) and **-ուց հետո** (after …ing): *Սկզբում մտածեցի, որ նա քո եղբայրն է* (At first I thought he was your brother), *Թոմն ու Մերին գնացին ճաշելուց հետո* (Tom and Mary left after they had lunch), *Վերջապես Թոմը հասավ իր նպատակին* (Finally Tom reached his goal)."
   ],
   "ex": [
    [
     "Դու պարապում էիր։",
     "Du parapum eir. — You were studying."
    ],
    [
     "Մենք ապրում էինք Թոմի հետ։",
     "Menk aprum eink Tomi het. — We lived with Tom."
    ],
    [
     "Ես քնեցի, երբ ես վարում էի:",
     "Yes knetsi, yerb yes varum ei. — I fell asleep while I was driving."
    ],
    [
     "Արդեն մութ էր, երբ տուն հասա։",
     "Arden mut er, yerb tun hasa. — It was already dark when I got home."
    ],
    [
     "Երբ նա երիտասարդ էր, սիրում էր հեծանիվ քշել։",
     "Yerb na yeritasard er, sirum er hetsaniv kshel. — When he was young, he liked to ride a bike."
    ],
    [
     "Թոմն ու Մերին գնացին ճաշելուց հետո։",
     "Tomn u Merin gnatsin chasheluts heto. — Tom and Mary left after they had lunch."
    ]
   ],
   "drills": [
    [
     "Say in Armenian (informal “you”): You were studying.",
     [
      "Դու պարապում էիր։",
      "Պարապում էիր։"
     ]
    ],
    [
     "Say in Armenian: We lived with Tom.",
     [
      "Մենք ապրում էինք Թոմի հետ։"
     ]
    ],
    [
     "Say in Armenian: I fell asleep while I was driving.",
     [
      "Ես քնեցի, երբ ես վարում էի:",
      "Ես քնեցի, երբ վարում էի։"
     ]
    ],
    [
     "Say in Armenian: It was already dark when I got home.",
     [
      "Արդեն մութ էր, երբ տուն հասա։"
     ]
    ],
    [
     "Say in Armenian: At first I thought he was your brother.",
     [
      "Սկզբում մտածեցի, որ նա քո եղբայրն է:",
      "Սկզբում մտածեցի, որ նա եղբայրդ է:"
     ]
    ],
    [
     "Say in Armenian: Finally Tom reached his goal.",
     [
      "Վերջապես Թոմը հասավ իր նպատակին։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where were you?",
   "lines": [
    [
     "A",
     "Ո՞ւր էիր։ Բոլորը քեզ են ման գալիս։",
     "Ur eir? Bolory kez en man galis. — Where were you? Everyone is looking for you."
    ],
    [
     "B",
     "Ես հենց նոր եկա հիվանդանոցից։",
     "Yes hents nor yeka hivandanotsits. — I’ve just come from the hospital."
    ],
    [
     "A",
     "Ի՞նչ է պատահել։",
     "Inch e patahel? — What happened?"
    ],
    [
     "B",
     "Արդեն մութ էր, և ես շատ հոգնած էի։",
     "Arden mut er, yev yes shat hognats ei. — It was already dark, and I was very tired."
    ],
    [
     "A",
     "Իսկ հետո՞։",
     "Isk heto? — And then?"
    ],
    [
     "B",
     "Ես քնեցի, երբ ես վարում էի:",
     "Yes knetsi, yerb yes varum ei. — I fell asleep while I was driving."
    ],
    [
     "A",
     "Զգույշ եղիր։",
     "Zguysh yeghir. — Be careful."
    ]
   ],
   "qs": [
    {
     "q": "Where has B just come from?",
     "a": [
      "The hospital",
      "From the hospital"
     ]
    },
    {
     "q": "What happened while B was driving?",
     "a": [
      "B fell asleep",
      "They fell asleep",
      "He fell asleep",
      "She fell asleep"
     ]
    }
   ]
  },
  "text": {
   "title": "When I was young",
   "kind": "Story",
   "paras": [
    [
     "Երբ ես երիտասարդ էի, ուզում էի ապրել Բոստոնում։ Այն ժամանակ ես ապրում էի ծնողներիս հետ։",
     "Yerb yes yeritasard ei, uzum ei aprel Bostonum. Ayn zhamanak es aprum ei tsnoghneris het. — When I was young, I wanted to live in Boston. At that time I lived with my parents."
    ],
    [
     "Սկզբում ես աշխատում էի բանկում։ Ավելի ուշ ես աշխատում էի հիվանդանոցում։",
     "Skzbum es ashkhatum ei bankum. Aveli ush es ashkhatum ei hivandanotsum. — At first I worked in a bank. Later I worked in a hospital."
    ],
    [
     "Վերջապես ես գնացի Բոստոն։ Ես երբեք չեմ մոռանա այն օրը։",
     "Verjapes es gnatsi Boston. Yes yerbek chem morana ayn ory. — Finally I went to Boston. I will never forget that day."
    ]
   ],
   "qs": [
    {
     "q": "Where did the narrator want to live?",
     "a": [
      "In Boston",
      "Boston"
     ]
    },
    {
     "q": "Where did the narrator work at first?",
     "a": [
      "In a bank",
      "At a bank",
      "A bank"
     ]
    },
    {
     "q": "Who did the narrator live with when young?",
     "a": [
      "Their parents",
      "With their parents",
      "Parents",
      "His parents",
      "Her parents"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Արդեն, դեռ, երբևէ: experiences and results",
  "goal": "Talk about experiences and results with the perfect: what you have already done, never done, or not done yet.",
  "can": [
   "Form the perfect, a participle in -ել plus եմ, ես, է…: Ես արդեն կերել եմ",
   "Ask about experiences with երբևէ: Դու երբևէ եղե՞լ ես Հունաստանում",
   "Say not yet and never with the negative auxiliary: նա դեռ չի գնացել, Ես երբեք չեմ տեսել նրան"
  ],
  "words": [
   [
    "արդեն",
    "already",
    "adv",
    "arden"
   ],
   [
    "դեռ",
    "still; (with a negative) yet",
    "adv",
    "der"
   ],
   [
    "երբևէ",
    "ever",
    "adv",
    "yerbeve"
   ],
   [
    "մոռանալ",
    "to forget",
    "v",
    "moranal"
   ],
   [
    "ստուգել",
    "to check",
    "v",
    "stugel"
   ],
   [
    "հանդիպել",
    "to meet",
    "v",
    "handipel"
   ],
   [
    "ճանապարհորդել",
    "to travel",
    "v",
    "chanaparhordel"
   ],
   [
    "ինքնաթիռ",
    "aeroplane",
    "n",
    "inknatir"
   ],
   [
    "նախկինում",
    "before, previously",
    "adv",
    "nakhkinum"
   ],
   [
    "փորձել",
    "to try",
    "v",
    "pordzel"
   ],
   [
    "թողնել",
    "to leave; to give up",
    "v",
    "toghnel"
   ],
   [
    "ծխել",
    "to smoke",
    "v",
    "tskhel"
   ],
   [
    "եղել",
    "been (participle of լինել)",
    "v",
    "yeghel"
   ],
   [
    "շուտով",
    "soon",
    "adv",
    "shutov"
   ]
  ],
  "grammar": {
   "title": "The perfect: experiences and results",
   "summary": "The perfect is a participle in -ել plus the present auxiliary: Ես արդեն կերել եմ (I’ve already eaten).",
   "body": [
    "The perfect joins a participle ending in **-ել** to the present auxiliary **եմ, ես, է, ենք, եք, են**: *Ես արդեն կերել եմ* (I’ve already eaten), *Մենք ստուգել ենք* (We have checked), *Թոմը հրաժարվել է* (Tom has refused). It looks at a past action from now: the result still matters.",
    "Ask about experience with **երբևէ** (ever). In the question the mark ՞ sits on the participle: *Դու երբևէ եղե՞լ ես Հունաստանում* (Have you ever been to Greece?), *Դուք երբևէ ճանապարհորդե՞լ եք ինքնաթիռով* (Have you ever traveled by plane?). **եղել** is the participle of **լինել** (to be).",
    "To negate, put **չ-** on the auxiliary, not on the participle: *Ես ձեզ չեմ մոռացել* (I haven’t forgotten you), *Որքան գիտեմ, նա դեռ չի գնացել* (As far as I know, she hasn’t left yet). With **երբեք** (never) the auxiliary is negative too: *Ես երբեք չեմ տեսել նրան նախկինում* (I have never seen her before).",
    "**արդեն** (already) and **դեռ** (still, yet) frame the result: *Դու արդեն դա բացատրել ես* (You’ve already explained that). A starting point in time takes **-ից**: *Այդ ժամանակվանից ես նրան չեմ տեսել* (I haven’t seen her since then)."
   ],
   "ex": [
    [
     "Ես արդեն կերել եմ։",
     "Yes arden kerel em. — I’ve already eaten."
    ],
    [
     "Դու երբևէ եղե՞լ ես Հունաստանում։",
     "Du yerbeve yeghel es Hunastanum? — Have you ever been to Greece?"
    ],
    [
     "Ես ձեզ չեմ մոռացել։",
     "Yes dzez chem moratsel. — I haven’t forgotten you."
    ],
    [
     "Որքան գիտեմ, նա դեռ չի գնացել։",
     "Vorkan gitem, na der chi gnatsel. — As far as I know, she hasn’t left yet."
    ],
    [
     "Դուք երբևէ ճանապարհորդե՞լ եք ինքնաթիռով։",
     "Duk yerbeve chanaparhordel ek inknatirov? — Have you ever traveled by plane?"
    ],
    [
     "Այդ ժամանակվանից ես նրան չեմ տեսել:",
     "Ayd zhamanakvanits es nran chem tesel. — I haven’t seen her since then."
    ]
   ],
   "drills": [
    [
     "Say in Armenian: I’ve already eaten.",
     [
      "Ես արդեն կերել եմ։",
      "Արդեն կերել եմ։"
     ]
    ],
    [
     "Ask a friend in Armenian: Have you ever been to Greece?",
     [
      "Դու երբևէ եղե՞լ ես Հունաստանում։",
      "Երբևէ եղե՞լ ես Հունաստանում։"
     ]
    ],
    [
     "Say in Armenian (polite “you”): I haven’t forgotten you.",
     [
      "Ես ձեզ չեմ մոռացել։"
     ]
    ],
    [
     "Say in Armenian: We have checked.",
     [
      "Մենք ստուգել ենք։"
     ]
    ],
    [
     "Ask a friend in Armenian: Have you ever tried to quit smoking?",
     [
      "Դու երբևէ փորձե՞լ ես թողնել ծխելը։"
     ]
    ],
    [
     "Say in Armenian: I haven’t seen her since then.",
     [
      "Այդ ժամանակվանից ես նրան չեմ տեսել:"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Have you ever been there?",
   "lines": [
    [
     "A",
     "Դու երբևէ եղե՞լ ես Ավստրալիայում։",
     "Du yerbeve yeghel es Avstraliayum? — Have you ever been to Australia?"
    ],
    [
     "B",
     "Ոչ, դեռ չեմ եղել։ Իսկ դու՞։",
     "Voch, der chem yeghel. Isk du? — No, not yet. And you?"
    ],
    [
     "A",
     "Այո, ես աշխատել եմ այնտեղ։",
     "Ayo, yes ashkhatel em ayntegh. — Yes, I’ve worked there."
    ],
    [
     "B",
     "Այնտեղ երբևէ հանդիպե՞լ ես Թոմին։",
     "Ayntegh yerbeve handipel es Tomin? — Did you ever meet Tom there?"
    ],
    [
     "A",
     "Ոչ, ես նրան երբեք չեմ տեսել։",
     "Voch, yes nran yerbek chem tesel. — No, I’ve never seen him."
    ],
    [
     "B",
     "Ես արդեն զանգել եմ Թոմին։ Նա շուտով կգա։",
     "Yes arden zangel em Tomin. Na shutov kga. — I’ve already called Tom. He’ll come soon."
    ]
   ],
   "qs": [
    {
     "q": "Has B been to Australia?",
     "a": [
      "No",
      "No, not yet",
      "Not yet"
     ]
    },
    {
     "q": "What did A do in Australia?",
     "a": [
      "Worked there",
      "Worked",
      "A worked there"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Կարծում եմ, որ…: opinions and reasons",
  "goal": "Give and ask for opinions, say how sure you are, and back your view up with a reason.",
  "can": [
   "Give an opinion with Կարծում եմ, որ … or Կարծում եմ՝ … and deny one with Չեմ կարծում, որ …",
   "Ask Ի՞նչ ես կարծում, … and say how sure you are with վստահ եմ, համոզված եմ",
   "Give a reason with որովհետև or քանի որ"
  ],
  "words": [
   [
    "կարծել",
    "to think, to believe",
    "v",
    "kartsel"
   ],
   [
    "վստահ",
    "sure",
    "adj",
    "vstah"
   ],
   [
    "համոզված",
    "convinced, certain",
    "adj",
    "hamozvats"
   ],
   [
    "կարծիք",
    "opinion",
    "n",
    "kartsik"
   ],
   [
    "արժե",
    "it is worth",
    "v",
    "arzhe"
   ],
   [
    "պարզ",
    "clear",
    "adj",
    "parz"
   ],
   [
    "բավականին",
    "quite, fairly",
    "adv",
    "bavakanin"
   ],
   [
    "քանի որ",
    "because, since",
    "conj",
    "kani vor"
   ],
   [
    "միտումնավոր",
    "intentional",
    "adj",
    "mitumnavor"
   ],
   [
    "համոզել",
    "to convince",
    "v",
    "hamozel"
   ],
   [
    "գոհ",
    "satisfied, pleased",
    "adj",
    "goh"
   ],
   [
    "պատրաստ",
    "ready",
    "adj",
    "patrast"
   ]
  ],
  "grammar": {
   "title": "Giving opinions with reasons",
   "summary": "Կարծում եմ, որ + a clause gives your opinion: Կարծում եմ, որ Թոմը դեռ քաղցած է (I think that Tom is still hungry).",
   "body": [
    "**Կարծում եմ** (I think) introduces an opinion. Join the clause with **որ** (that) — *Կարծում եմ, որ Թոմը դեռ քաղցած է* (I think that Tom is still hungry) — or, in writing, with the mark **՝**: *Կարծում եմ՝ դու լավ վարորդ ես* (I think you’re a good driver).",
    "To deny an opinion, negate **կարծել** itself: *Չեմ կարծում, որ դուք պատրաստ եք* (I don’t think that you’re ready), *Չեմ կարծում, որ դա Թոմի մեղքն էր* (I don’t think it was Tom’s fault). To ask, put **Ի՞նչ ես կարծում** (polite **Ի՞նչ եք կարծում**) before the question: *Ի՞նչ ես կարծում, Թոմը լավ ժամանակ անցկացրեց Ավստրալիայում* (Do you think Tom had a good time in Australia?).",
    "Say how sure you are with **վստահ եմ** (I’m sure) or **համոզված եմ** (I’m convinced), again followed by **որ**: *Վստահ եմ, որ դու կգտնես Թոմին* (I’m sure that you’ll find Tom), *Համոզված եմ, որ Թոմը սիրում է ձեզ* (I’m sure Tom loves you).",
    "Back the opinion up with **որովհետև** (because) or **քանի որ** (because, since): *Թոմը պառկած է անկողնում, քանի որ նա իրեն լավ չի զգում* (Tom is in bed because he isn’t feeling well), *Ես սա քեզ ասում եմ, որովհետև սիրում եմ քեզ* (I tell you this because I love you). A short verdict: *Կարծում եմ՝ արժե փորձել* (I think it’s worth trying)."
   ],
   "ex": [
    [
     "Կարծում եմ, որ Թոմը դեռ քաղցած է։",
     "Kartsum em, vor Tomy der kaghtsats e. — I think that Tom is still hungry."
    ],
    [
     "Չեմ կարծում, որ դուք պատրաստ եք։",
     "Chem kartsum, vor duk patrast ek. — I don’t think that you’re ready."
    ],
    [
     "Ի՞նչ ես կարծում, Թոմը լավ ժամանակ անցկացրեց Ավստրալիայում:",
     "Inch es kartsum, Tomy lav zhamanak antskatsrets Avstraliayum? — Do you think Tom had a good time in Australia?"
    ],
    [
     "Վստահ եմ, որ դու կգտնես Թոմին։",
     "Vstah em, vor du kgtnes Tomin. — I’m sure that you’ll find Tom."
    ],
    [
     "Թոմը պառկած է անկողնում, քանի որ նա իրեն լավ չի զգում:",
     "Tomy parkats e ankoghnum, kani vor na iren lav chi zgum. — Tom is in bed because he isn’t feeling well."
    ],
    [
     "Կարծում եմ՝ արժե փորձել։",
     "Kartsum em, arzhe pordzel. — I think it’s worth trying."
    ]
   ],
   "drills": [
    [
     "Say in Armenian: I think it’s worth trying.",
     [
      "Կարծում եմ՝ արժե փորձել։",
      "Կարծում եմ, որ արժե փորձել։"
     ]
    ],
    [
     "Say in Armenian (polite “you”): I don’t think that you’re ready.",
     [
      "Չեմ կարծում, որ դուք պատրաստ եք։"
     ]
    ],
    [
     "Say in Armenian (informal “you”): I’m sure that you’ll find Tom.",
     [
      "Վստահ եմ, որ դու կգտնես Թոմին։",
      "Վստահ եմ, որ կգտնես Թոմին։"
     ]
    ],
    [
     "Say in Armenian: I think his opinion is very important.",
     [
      "Կարծում եմ՝ նրա կարծիքը շատ կարևոր է։",
      "Կարծում եմ, որ նրա կարծիքը շատ կարևոր է։"
     ]
    ],
    [
     "Say in Armenian, using քանի որ: Tom is in bed because he isn’t feeling well.",
     [
      "Թոմը պառկած է անկողնում, քանի որ նա իրեն լավ չի զգում:",
      "Թոմը պառկած է անկողնում, քանի որ իրեն լավ չի զգում:"
     ]
    ],
    [
     "Say in Armenian: I don’t think it was Tom’s fault.",
     [
      "Չեմ կարծում, որ դա Թոմի մեղքն էր։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What do you think?",
   "lines": [
    [
     "A",
     "Ի՞նչ ես կարծում, Թոմը լավ ժամանակ անցկացրեց Ավստրալիայում:",
     "Inch es kartsum, Tomy lav zhamanak antskatsrets Avstraliayum? — Do you think Tom had a good time in Australia?"
    ],
    [
     "B",
     "Կարծում եմ՝ այո, որովհետև Թոմը սիրում է Ավստրալիան։",
     "Kartsum em, ayo, vorovhetev Tomy sirum e Avstralian. — I think so, because Tom loves Australia."
    ],
    [
     "A",
     "Իսկ Մերի՞ն։",
     "Isk Merin? — And Mary?"
    ],
    [
     "B",
     "Չեմ կարծում, որ Մերին ուրախ էր։",
     "Chem kartsum, vor Merin urakh er. — I don’t think Mary was happy."
    ],
    [
     "A",
     "Ինչո՞ւ։",
     "Inchu? — Why?"
    ],
    [
     "B",
     "Որովհետև նա իրեն լավ չէր զգում։",
     "Vorovhetev na iren lav cher zgum. — Because she wasn’t feeling well."
    ],
    [
     "A",
     "Չեմ կարծում, որ դա Թոմի մեղքն էր։",
     "Chem kartsum, vor da Tomi meghkn er. — I don’t think it was Tom’s fault."
    ],
    [
     "B",
     "Համոզված եմ, որ Թոմը սիրում է նրան։",
     "Hamozvats em, vor Tomy sirum e nran. — I’m sure Tom loves her."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think Tom had a good time?",
     "a": [
      "Because Tom loves Australia",
      "He loves Australia",
      "Tom loves Australia"
     ]
    },
    {
     "q": "Why wasn’t Mary happy?",
     "a": [
      "She wasn’t feeling well",
      "Because she wasn’t feeling well",
      "She was not feeling well"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend wants to start learning a new language but is not sure. In 80–150 words give your opinion, two reasons for it, and say how sure you are.",
   "sub": "A good answer uses Կարծում եմ, որ / Կարծում եմ՝, one Չեմ կարծում, որ …, a reason with որովհետև or քանի որ, and վստահ եմ.",
   "use": [
    "արժե",
    "պարզ",
    "վստահ"
   ],
   "model": [
    "Բարև, Թոմ։ Դու ուզում ես իսպաներեն սովորել, բայց դեռ չես որոշել։ Կարծում եմ՝ արժե փորձել։ Նոր լեզուն քեզ կօգնի ճանապարհորդել և նոր ընկերներ գտնել։ Բացի այդ, դու շատ ես սիրում իսպանական երգեր և շուտով կհասկանաս դրանք։ Չեմ կարծում, որ դա չափազանց դժվար է, քանի որ դու արդեն ֆրանսերեն գիտես։ Իհարկե, պարզ է, որ սկզբում սխալներ կանես, բայց բոլորն էլ սխալներ են անում։ Ամեն օր սովորիր քսան րոպե։ Ես սա քեզ ասում եմ, որովհետև կարծում եմ, որ դու կարող ես դա անել։ Վստահ եմ, որ մի քանի ամիս հետո դու գոհ կլինես։",
    "The model states a view, gives two reasons, denies an objection with Չեմ կարծում, որ, supports it with քանի որ and որովհետև, and ends with a confident վստահ եմ, որ."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ավելի մեծ, ամենամեծ: comparing people, places and things",
  "goal": "Compare two people, places or things and pick out the biggest, best or worst of a group.",
  "can": [
   "Compare with ավելի … քան: Կանադան ավելի մեծ է, քան Ճապոնիան",
   "Compare with the -ից form: Կատուները սովորաբար շներից փոքր են",
   "Form superlatives with ամենա-: Ո՞րն է Հունաստանի ամենամեծ քաղաքը"
  ],
  "words": [
   [
    "ավելի",
    "more",
    "adv",
    "aveli"
   ],
   [
    "քան",
    "than",
    "conj",
    "kan"
   ],
   [
    "ամենամեծ",
    "biggest",
    "adj",
    "amenamets"
   ],
   [
    "ամենավատ",
    "worst",
    "adj",
    "amenavat"
   ],
   [
    "ամենաերկար",
    "longest",
    "adj",
    "amenaerkar"
   ],
   [
    "ամենասիրելի",
    "favourite",
    "adj",
    "amenasireli"
   ],
   [
    "խիզախ",
    "brave",
    "adj",
    "khizakh"
   ],
   [
    "ուժեղ",
    "strong",
    "adj",
    "uzhegh"
   ],
   [
    "խելացի",
    "clever, smart",
    "adj",
    "khelatsi"
   ],
   [
    "թիմ",
    "team",
    "n",
    "tim"
   ],
   [
    "կյանք",
    "life",
    "n",
    "kyank"
   ],
   [
    "աշխարհ",
    "world",
    "n",
    "ashkharh"
   ],
   [
    "գետ",
    "river",
    "n",
    "get"
   ],
   [
    "այնքան … որքան",
    "as … as",
    "phrase",
    "aynkan … vorkan"
   ]
  ],
  "grammar": {
   "title": "Comparatives and superlatives",
   "summary": "ավելի + adjective + քան compares: Կանադան ավելի մեծ է, քան Ճապոնիան (Canada is bigger than Japan).",
   "body": [
    "The adjective itself does not change. Put **ավելի** (more) before it and introduce the second item with **քան** (than), usually after a comma: *Կանադան ավելի մեծ է, քան Ճապոնիան* (Canada is bigger than Japan), *Քո թիմն ավելի ուժեղ է, քան մերը* (Your team is stronger than ours).",
    "The second way puts the thing you compare against in the **-ից** form (the “from” case): *Կատուները սովորաբար շներից փոքր են* (Cats are usually smaller than dogs), *Դու ինձնից ավելի խիզախ ես* (You’re braver than I am); **ինձնից** means “than me”. With **լավ** the adjective often takes the article: *Ձեր հեծանիվն իմից լավն է* (Your bike is better than mine).",
    "For the superlative, prefix **ամենա-**: **ամենամեծ** (biggest), **ամենավատ** (worst), **ամենաերկար** (longest). The group comes first, in the genitive: *Ո՞րն է Հունաստանի ամենամեծ քաղաքը* (What is the biggest city in Greece?), *Դա կյանքիս ամենավատ օրն էր* (That was the worst day of my life). “One of the …” uses **-ներից**: *Փարիզը աշխարհի ամենամեծ քաղաքներից է* (Paris is one of the biggest cities in the world).",
    "For “as … as” use **այնքան … որքան**: *Դու այնքան երիտասարդ չես, որքան ես* (You’re not as young as I am), *Այս խնդիրն այնքան էլ բարդ չէ, որքան թվում է* (This problem is not as difficult as it seems)."
   ],
   "ex": [
    [
     "Կանադան ավելի մեծ է, քան Ճապոնիան։",
     "Kanadan aveli mets e, kan Chaponian. — Canada is bigger than Japan."
    ],
    [
     "Կատուները սովորաբար շներից փոքր են։",
     "Katunery sovorabar shnerits pokr en. — Cats are usually smaller than dogs."
    ],
    [
     "Դու ինձնից ավելի խիզախ ես:",
     "Du indznits aveli khizakh es. — You’re braver than I am."
    ],
    [
     "Ո՞րն է Հունաստանի ամենամեծ քաղաքը:",
     "Vorn e Hunastani amenamets kaghaky? — What is the biggest city in Greece?"
    ],
    [
     "Դա կյանքիս ամենավատ օրն էր։",
     "Da kyankis amenavat orn er. — That was the worst day of my life."
    ],
    [
     "Դու այնքան երիտասարդ չես, որքան ես:",
     "Du aynkan yeritasard ches, vorkan yes. — You’re not as young as I am."
    ]
   ],
   "drills": [
    [
     "Say in Armenian with ավելի … քան: Canada is bigger than Japan.",
     [
      "Կանադան ավելի մեծ է, քան Ճապոնիան։"
     ]
    ],
    [
     "Say in Armenian with the -ից form: Cats are usually smaller than dogs.",
     [
      "Կատուները սովորաբար շներից փոքր են։"
     ]
    ],
    [
     "Say in Armenian (informal “you”): You’re braver than I am.",
     [
      "Դու ինձնից ավելի խիզախ ես:",
      "Դու ինձնից խիզախ ես։"
     ]
    ],
    [
     "Ask in Armenian: What is the biggest city in Greece?",
     [
      "Ո՞րն է Հունաստանի ամենամեծ քաղաքը:"
     ]
    ],
    [
     "Ask in Armenian: What’s the longest river in Australia?",
     [
      "Ո՞րն է Ավստրալիայի ամենաերկար գետը։"
     ]
    ],
    [
     "Say in Armenian: That was the worst day of my life.",
     [
      "Դա կյանքիս ամենավատ օրն էր։",
      "Դա իմ կյանքի ամենավատ օրն էր։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Whose team is stronger?",
   "lines": [
    [
     "A",
     "Քո թիմն ավելի ուժեղ է, քան մերը։",
     "Ko timn aveli uzhegh e, kan mery. — Your team is stronger than ours."
    ],
    [
     "B",
     "Չեմ կարծում։ Ձեր թիմը մերից լավն է։",
     "Chem kartsum. Dzer timy merits lavn e. — I don’t think so. Your team is better than ours."
    ],
    [
     "A",
     "Բայց քո նետումը շատ ավելի լավն է, քան իմը:",
     "Bayts ko netumy shat aveli lavn e, kan imy. — But your pitching is far better than mine."
    ],
    [
     "B",
     "Դու ինձնից ավելի խիզախ ես:",
     "Du indznits aveli khizakh es. — You’re braver than I am."
    ],
    [
     "A",
     "Ո՞վ է մեր թիմի ամենաարագ վազորդը։",
     "Ov e mer timi amenaarag vazordy? — Who is the fastest runner on our team?"
    ],
    [
     "B",
     "Ես ամենաարագ վազորդն եմ։",
     "Yes amenaarag vazordn em. — I’m the fastest runner."
    ],
    [
     "A",
     "Թոմն ավելի արագ է, քան դու։",
     "Tomn aveli arag e, kan du. — Tom is faster than you."
    ]
   ],
   "qs": [
    {
     "q": "Who does A say is faster than B?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Whose team does B say is better?",
     "a": [
      "A’s team",
      "A's team",
      "The other team",
      "Your team"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Եթե ես քո տեղը լինեի: unreal conditions and wishes",
  "goal": "Talk about situations that are not real, give advice with “if I were you”, and express wishes and regrets.",
  "can": [
   "Build unreal conditions: եթե + -եի / -այի, and կ- + the same endings in the result: Եթե կարողանայի, կանեի",
   "Give advice with Եթե ես քո տեղը լինեի, … and say “wouldn’t” with չէի: չէի ստորագրի",
   "Express wishes with Երանի … and Կցանկանայի, որ …"
  ],
  "words": [
   [
    "պայմանագիր",
    "contract",
    "n",
    "paymanagir"
   ],
   [
    "ստորագրել",
    "to sign",
    "v",
    "storagrel"
   ],
   [
    "առաջարկ",
    "offer, proposal",
    "n",
    "arajark"
   ],
   [
    "խորհուրդ",
    "advice",
    "n",
    "khorhurd"
   ],
   [
    "ընդունել",
    "to accept",
    "v",
    "yndunel"
   ],
   [
    "հետևել",
    "to follow",
    "v",
    "hetevel"
   ],
   [
    "ներել",
    "to forgive",
    "v",
    "nerel"
   ],
   [
    "երանի",
    "if only, I wish",
    "particle",
    "yerani"
   ],
   [
    "որոշում",
    "decision",
    "n",
    "voroshum"
   ],
   [
    "կայացնել",
    "to make (a decision)",
    "v",
    "kayatsnel"
   ],
   [
    "ցանկանալ",
    "to wish, to want",
    "v",
    "tsankanal"
   ],
   [
    "հրավիրել",
    "to invite",
    "v",
    "hravirel"
   ],
   [
    "փող",
    "money",
    "n",
    "pogh"
   ],
   [
    "պատահել",
    "to happen",
    "v",
    "patahel"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes",
   "summary": "Եթե + the past subjunctive, then կ- + the same form: Եթե կարողանայի, կանեի (If I could, I would).",
   "body": [
    "An unreal condition has two halves with matching endings. The **եթե** (if) clause uses the past subjunctive: **լինեի** (I were), **իմանայի** (I knew), **ունենայի** (I had); **-եիր** for “you” (**հարցնեիր**), **-եր** for “he/she” (**լիներ**). The result adds **կ-** to the same kind of form: **կանեի** (I would do), **կասեի** (I would tell), **կգնեի** (I would buy). *Եթե կարողանայի, կանեի* (If I could, I would); *Եթե ավելի շատ փող ունենայի, Ձեզ համար դա կգնեի* (If I had more money, I’d buy that for you).",
    "Advice: **Եթե ես քո տեղը լինեի** (if I were you, literally “if I were in your place”), polite **ձեր տեղը**: *Եթե ես քո տեղը լինեի, կընդունեի նրա առաջարկը* (If I were you, I would accept his offer). The halves can swap: *Ես կգնայի Ավստրալիա, եթե ձեր տեղը լինեի* (I’d go to Australia if I were you).",
    "For “wouldn’t”, the negative auxiliary **չէի** comes before the form without **կ-**: *Եթե ես քո տեղը լինեի, այդ պայմանագիրը չէի ստորագրի* (If I were you, I wouldn’t sign that contract). Other persons work the same way: *Եթե Թոմը այստեղ լիներ, նա կարող էր օգնել ձեզ* (If Tom were here, he could help you); *Մերին քեզ կօգներ, եթե դու խնդրեիր նրան* (Mary would help you if you asked her to).",
    "For a past that did not happen, the result can be **ասած կլինեի**: *Եթե իմանայի, քեզ ասած կլինեի* (If I’d known it, I’d have told you). Wishes use the same past subjunctive: *Երանի Թոմին չխփեի* (I wish I hadn’t hit Tom); **կցանկանայի** is the conditional of **ցանկանալ**: *Ես կցանկանայի, որ դու դա անեիր* (I wish you’d do that)."
   ],
   "ex": [
    [
     "Եթե կարողանայի, կանեի։",
     "Yete karoghanayi, kanei. — If I could, I would."
    ],
    [
     "Եթե ես քո տեղը լինեի, կընդունեի նրա առաջարկը։",
     "Yete yes ko teghy linei, kyndunei nra arajarky. — If I were you, I would accept his offer."
    ],
    [
     "Եթե ես քո տեղը լինեի, այդ պայմանագիրը չէի ստորագրի։",
     "Yete yes ko teghy linei, ayd paymanagiry chei storagri. — If I were you, I wouldn’t sign that contract."
    ],
    [
     "Մերին քեզ կօգներ, եթե դու խնդրեիր նրան։",
     "Merin kez kogner, yete du khndreir nran. — Mary would help you if you asked her to."
    ],
    [
     "Եթե իմանայի, քեզ ասած կլինեի։",
     "Yete imanayi, kez asats klinei. — If I’d known it, I’d have told you."
    ],
    [
     "Երանի Թոմին չխփեի։",
     "Yerani Tomin chkhpei. — I wish I hadn’t hit Tom."
    ]
   ],
   "drills": [
    [
     "Say in Armenian: If I could, I would.",
     [
      "Եթե կարողանայի, կանեի։"
     ]
    ],
    [
     "Advise a friend (informal) in Armenian: If I were you, I’d follow his advice.",
     [
      "Եթե ես քո տեղը լինեի, կհետևեի նրա խորհրդին։",
      "Եթե քո տեղը լինեի, կհետևեի նրա խորհրդին։"
     ]
    ],
    [
     "Advise someone politely in Armenian, result first: I’d forgive Tom if I were you.",
     [
      "Ես կներեի Թոմին, եթե ես ձեր տեղը լինեի:",
      "Ես կներեի Թոմին, եթե ձեր տեղը լինեի։"
     ]
    ],
    [
     "Say in Armenian (informal): If I were you, I wouldn’t sign that contract.",
     [
      "Եթե ես քո տեղը լինեի, այդ պայմանագիրը չէի ստորագրի։",
      "Եթե քո տեղը լինեի, այդ պայմանագիրը չէի ստորագրի։"
     ]
    ],
    [
     "Say in Armenian (polite “you”): If I knew where Tom and Mary were, I’d tell you.",
     [
      "Եթե իմանայի, թե որտեղ են Թոմն ու Մերին, կասեի ձեզ։"
     ]
    ],
    [
     "Say in Armenian: I wish I hadn’t hit Tom.",
     [
      "Երանի Թոմին չխփեի։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What would you do in my place?",
   "lines": [
    [
     "A",
     "Ի՞նչ կանեիր իմ տեղը։",
     "Inch kaneir im teghy? — What would you do in my place?"
    ],
    [
     "B",
     "Եթե ես քո տեղը լինեի, կընդունեի նրա առաջարկը։",
     "Yete yes ko teghy linei, kyndunei nra arajarky. — If I were you, I’d accept his offer."
    ],
    [
     "A",
     "Բայց ես նրան չեմ վստահում։",
     "Bayts yes nran chem vstahum. — But I don’t trust him."
    ],
    [
     "B",
     "Ես արագ որոշում կկայացնեի, եթե քո տեղը լինեի։",
     "Yes arag voroshum kkayatsnei, yete ko teghy linei. — I’d make a decision quickly if I were you."
    ],
    [
     "A",
     "Երանի իմանայի, թե ինչ անել։",
     "Yerani imanayi, te inch anel. — If only I knew what to do."
    ],
    [
     "B",
     "Ես կցանկանայի, որ դու դա անեիր։",
     "Yes ktsankanayi, vor du da aneir. — I’d like you to do it."
    ],
    [
     "A",
     "Լավ, կփորձեմ։",
     "Lav, kpordzem. — OK, I’ll try."
    ]
   ],
   "qs": [
    {
     "q": "What does B advise A to do?",
     "a": [
      "Accept his offer",
      "Accept the offer",
      "To accept the offer"
     ]
    },
    {
     "q": "Why does A hesitate?",
     "a": [
      "A doesn’t trust him",
      "Because A doesn’t trust him",
      "A does not trust him"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has been offered a job abroad and asks for your advice. In 80–150 words say what you would do in their place, how quickly you would decide, and who could help them.",
   "sub": "A good answer uses Եթե ես քո տեղը լինեի with կ- forms, a condition about money or time with ունենայի, and a wish with կցանկանայի, որ.",
   "use": [
    "առաջարկ",
    "որոշում"
   ],
   "model": [
    "Սիրելի Աննա, շնորհակալություն նամակի համար։ Եթե ես քո տեղը լինեի, կընդունեի այդ առաջարկը։ Նման հնարավորություն ամեն օր չի լինում։ Բայց նախ կհարցնեի, թե որքան է աշխատավարձը և որտեղ եմ ապրելու։ Ես արագ որոշում կկայացնեի, եթե քո տեղը լինեի. մեկ շաբաթը բավական է մտածելու համար։ Մերին երեք տարի ապրել է Ավստրալիայում։ Նա քեզ կօգներ, եթե դու խնդրեիր նրան։ Գիտեմ, որ դժվար է ընտանիքից հեռու ապրել։ Եթե ավելի շատ փող ունենայի, ես էլ քեզ հետ կգնայի Ավստրալիա և մի ամիս կմնայի այնտեղ։ Ես կցանկանայի, որ դու դա անեիր և հաճախ ինձ գրեիր։",
    "The model keeps the endings matched in both halves of every condition and ends with a wish."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Թոմն է կոտրել: focus and clefts",
  "goal": "Highlight who or what you mean by placing the auxiliary after the focused word, and build “it was X who …” sentences.",
  "can": [
   "Focus a word by putting the auxiliary right after it: Թոմն է կոտրել ծաղկամանը",
   "Build clefts with ով: Թոմը չէր, ով գողացավ իմ դրամապանակը",
   "Point at exactly the thing meant with հենց: Դա հենց այն էր, ինչ Յաննին ուզում էր"
  ],
  "words": [
   [
    "կոտրել",
    "to break",
    "v",
    "kotrel"
   ],
   [
    "գողանալ",
    "to steal",
    "v",
    "goghanal"
   ],
   [
    "դրամապանակ",
    "wallet",
    "n",
    "dramapanak"
   ],
   [
    "հերոս",
    "hero",
    "n",
    "heros"
   ],
   [
    "փրկել",
    "to save, to rescue",
    "v",
    "prkel"
   ],
   [
    "նապաստակ",
    "rabbit",
    "n",
    "napastak"
   ],
   [
    "հենց",
    "exactly, right, just",
    "adv",
    "hents"
   ],
   [
    "ման գալ",
    "to look for",
    "phrase",
    "man gal"
   ],
   [
    "այն մեկը",
    "the one (who)",
    "phrase",
    "ayn meky"
   ],
   [
    "ուղեբեռ",
    "luggage",
    "n",
    "ugheber"
   ],
   [
    "պատճեն",
    "copy",
    "n",
    "patchen"
   ],
   [
    "տարածված",
    "common, widespread",
    "adj",
    "taratsvats"
   ],
   [
    "ապահովագրական",
    "insurance (adj.)",
    "adj",
    "apahovagrakan"
   ]
  ],
  "grammar": {
   "title": "Focus with the moving auxiliary",
   "summary": "The auxiliary follows the focused word: Թոմն է կոտրել ծաղկամանը (Tom was the one who broke the vase).",
   "body": [
    "Armenian has no dominant word order (WALS), and it uses that freedom for focus. In a plain statement the auxiliary follows the verb form: *Թոմը ստուգել է* (Tom has checked). Move **է** to stand right after a word and that word becomes the point of the sentence: *Թոմն է կոտրել ծաղկամանը* (Tom was the one who broke the vase). English needs a cleft; Armenian just moves the auxiliary.",
    "The word that carries the auxiliary is the one that answers the question. *Ի՞նչն է քեզ մոտիվացնում* (What motivates you?) puts **է** after the question word; in *Ես թռչուն եմ նկարում* (I’m drawing a bird) the answer to “what are you drawing?” carries **եմ**; in *Բոլորը քեզ են ման գալիս* (Everyone is looking for you) it is **քեզ**. Reported speech keeps the focus: *Վստահ եմ՝ Թոմն է ձեզ ասել* (I’m sure it was Tom who told you).",
    "For a full cleft, follow the focused part with a clause in **ով** (who): *Թոմը չէր, ով գողացավ իմ դրամապանակը* (Tom wasn’t the one who stole my wallet), *Նա այն հերոսն է, ով փրկեց նրա նապաստակին* (He’s the hero who rescued her rabbit), *Ես այն մեկն եմ, ով պետք է գնայի Բոստոն* (I’m the one who should’ve gone to Boston). Formal writing clefts a time with **էր, որ**: *Այդ ժամանակ էր, որ նորաձևության մայրաքաղաքը Կոնստանդնուպոլսից դարձավ Փարիզը* (It was at this time that the capital of fashion moved from Constantinople to Paris).",
    "**հենց** (exactly, right) sharpens the focus: *Դա հենց այն էր, ինչ Յաննին ուզում էր* (That’s exactly what Yanni wanted), *Դուք պետք է դա անեք հենց հիմա* (You must do it right now)."
   ],
   "ex": [
    [
     "Թոմն է կոտրել ծաղկամանը։",
     "Tomn e kotrel tsaghkamany. — It was Tom who broke the vase."
    ],
    [
     "Բոլորը քեզ են ման գալիս։",
     "Bolory kez en man galis. — Everyone is looking for you."
    ],
    [
     "Թոմը չէր, ով գողացավ իմ դրամապանակը:",
     "Tomy cher, ov goghatsav im dramapanaky. — Tom wasn’t the one who stole my wallet."
    ],
    [
     "Նա այն հերոսն է, ով փրկեց նրա նապաստակին:",
     "Na ayn herosn e, ov prkets nra napastakin. — He’s the hero who rescued her rabbit."
    ],
    [
     "Դա հենց այն էր, ինչ Յաննին ուզում էր։",
     "Da hents ayn er, inch Yannin uzum er. — That’s exactly what Yanni wanted."
    ],
    [
     "Վստահ եմ՝ Թոմն է ձեզ ասել։",
     "Vstah em, Tomn e dzez asel. — I’m sure it was Tom who told you."
    ]
   ],
   "drills": [
    [
     "Say in Armenian, focusing on Tom: It was Tom who broke the vase.",
     [
      "Թոմն է կոտրել ծաղկամանը։"
     ]
    ],
    [
     "Say in Armenian: Tom wasn’t the one who stole my wallet.",
     [
      "Թոմը չէր, ով գողացավ իմ դրամապանակը:"
     ]
    ],
    [
     "Say in Armenian: He’s the hero who rescued her rabbit.",
     [
      "Նա այն հերոսն է, ով փրկեց նրա նապաստակին:"
     ]
    ],
    [
     "Say in Armenian (polite “you”): I’m sure it was Tom who told you.",
     [
      "Վստահ եմ՝ Թոմն է ձեզ ասել։",
      "Վստահ եմ, որ Թոմն է ձեզ ասել։"
     ]
    ],
    [
     "Say in Armenian: That’s exactly what Yanni wanted.",
     [
      "Դա հենց այն էր, ինչ Յաննին ուզում էր։"
     ]
    ],
    [
     "Ask in Armenian (informal): What motivates you?",
     [
      "Ի՞նչն է քեզ մոտիվացնում։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who broke the vase?",
   "lines": [
    [
     "A",
     "Ո՞վ է կոտրել ծաղկամանը։",
     "Ov e kotrel tsaghkamany? — Who broke the vase?"
    ],
    [
     "B",
     "Թոմն է կոտրել ծաղկամանը։",
     "Tomn e kotrel tsaghkamany. — It was Tom who broke the vase."
    ],
    [
     "A",
     "Իսկ ո՞վ գողացավ իմ դրամապանակը։",
     "Isk ov goghatsav im dramapanaky? — And who stole my wallet?"
    ],
    [
     "B",
     "Թոմը չէր, ով գողացավ քո դրամապանակը։",
     "Tomy cher, ov goghatsav ko dramapanaky. — Tom wasn’t the one who stole your wallet."
    ],
    [
     "A",
     "Վստահ ե՞ս։",
     "Vstah es? — Are you sure?"
    ],
    [
     "B",
     "Այո։ Ես գիտեմ, թե ով է դա արել։",
     "Ayo. Yes gitem, te ov e da arel. — Yes. I know who did it."
    ],
    [
     "A",
     "Ո՞վ։",
     "Ov? — Who?"
    ],
    [
     "B",
     "Ես եմ դա արել։",
     "Yes em da arel. — I’m the one who did it."
    ]
   ],
   "qs": [
    {
     "q": "Who broke the vase?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who took the wallet, according to B?",
     "a": [
      "B",
      "B did",
      "Speaker B",
      "B himself",
      "B herself"
     ]
    }
   ]
  },
  "text": {
   "title": "Before you travel",
   "kind": "Article",
   "paras": [
    [
     "Եթե ցանկանում եք տեսնել աշխարհը մատչելի տարբերակով անհրաժեշտությունից, ապրելակերպից կամ մարտահրավերից դրդված, դա անելու մի շարք ուղիներ կան: Առաջին կամ բիզնես դասում թռչելու ակնհայտ եղանակն այդ արտոնության համար շատ գումար ծախսելն է (կամ ավելի լավ է համոզել, որ ձեր ընկերությունը դա անի ձեր փոխարեն)։",
     "Yete tsankanum ek tesnel ashkharhy matcheli tarberakov anhrazheshtutyunits, aprelakerpits kam martahraverits drdvats, da anelu mi shark ughiner kan. Arajin kam biznes dasum trchelu aknhayt yeghanakn ayd artonutyan hamar shat gumar tsakhseln e (kam aveli lav e hamozel, vor dzer ynkerutyuny da ani dzer pokharen). — If you want to see the world cheaply, out of necessity, as a way of life or as a challenge, there are a number of ways to do it. The obvious way to fly first or business class is to spend a lot of money on the privilege (or, better, to persuade your company to do it for you)."
    ],
    [
     "Պատրաստեք և ձեզ մոտ պահեք ձեր ապահովագրական վկայականի պատճենները և ձեր ապահովադրի կոնտակտային տվյալները: Ձեր ուղեբեռում և առցանց մեկ այլ օրինակ էլ պահեք (ուղարկեք ինքներդ ձեզ էլ. փոստով կցվող ֆայլի տեսքով կամ պահեք «ամպի» մեջ):",
     "Patrastek yev dzez mot pahek dzer apahovagrakan vkayakani patchennery yev dzer apahovadri kontaktayin tvyalnery. Dzer ugheberum yev artsants mek ayl orinak el pahek (ugharkek inknerd dzez el. postov ktsvogh fayli teskov kam pahek \"ampi\" mej). — Make copies of your insurance policy and your insurer’s contact details and keep them with you. Keep another copy in your luggage and online (e-mail it to yourself as an attachment or store it in the “cloud”)."
    ],
    [
     "Թեև քարտերի մեծամասնությունը հարմար է ցանկացած վայր զանգահարելու համար, որոշները մասնագիտացած են երկրների առանձին խմբերի զանգերի համար շահավետ սակագներ տրամադրելու գործում: Ինչպես շնչառական խնդիրներն են տարածված ցուրտ կլիմայական պայմաններին, այնպես էլ աղիքային խնդիրները բնորոշ են շոգ կլիմայական պայմաններին և մեծամասամբ շատ նյարդայնացնող են, բայց ոչ վտանգավոր:",
     "Teev karteri metsamasnutyuny harmar e tsankatsats vayr zangaharelu hamar, voroshnery masnagitatsats en yerkrneri arandzin khmberi zangeri hamar shahavet sakagner tramadrelu gortsum. Inchpes shncharakan khndirnern en taratsvats tsurt klimayakan paymannerin, aynpes el aghikayin khndirnery bnorosh en shog klimayakan paymannerin yev metsamasamb shat nyardaynatsnogh en, bayts voch vtangavor. — Although most phone cards are fine for calling anywhere, some specialise in offering good rates for calls to particular groups of countries. Just as breathing problems are common in cold climates, stomach and gut problems are typical of hot climates; they are mostly very annoying but not dangerous."
    ]
   ],
   "qs": [
    {
     "q": "What should you carry copies of?",
     "a": [
      "Your insurance policy",
      "Your insurance policy and your insurer’s contact details",
      "Insurance documents"
     ]
    },
    {
     "q": "Where should you keep another copy?",
     "a": [
      "In your luggage and online",
      "In your luggage",
      "Online",
      "In the cloud"
     ]
    },
    {
     "q": "Which health problems are typical of hot climates?",
     "a": [
      "Intestinal problems",
      "Stomach problems",
      "Gut problems",
      "Stomach and gut problems"
     ]
    }
   ]
  }
 }
]);
