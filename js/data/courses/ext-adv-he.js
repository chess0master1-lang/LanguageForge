import { advBlock } from './_adv.js';

// Hebrew (Modern) B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HE = advBlock('he', 29, [
 {
  "level": "B1",
  "title": "חייב, מותר, אסור: rules and advice",
  "goal": "Say what someone must, may, must not and had better do, using חייב, מותר, אסור, כדאי and אמור.",
  "can": [
   "Say what you must do with חייב / חייבים / מוכרח + infinitive",
   "Ask for and refuse permission with מותר לי …? and אסור ל-",
   "Give advice with כדאי לך + infinitive and say what is expected with אמור"
  ],
  "words": [
   [
    "חייב",
    "must, have to",
    "adj",
    "khayav"
   ],
   [
    "חייבים",
    "must, have to (plural)",
    "adj",
    "khayavim"
   ],
   [
    "מוכרח",
    "must, have to",
    "adj",
    "mukhrakh"
   ],
   [
    "מותר",
    "allowed, permitted",
    "adj",
    "mutar"
   ],
   [
    "אסור",
    "forbidden, not allowed",
    "adj",
    "asur"
   ],
   [
    "כדאי",
    "worthwhile; you'd better",
    "adv",
    "kedai"
   ],
   [
    "אמור",
    "supposed to",
    "adj",
    "amur"
   ],
   [
    "לעשן",
    "to smoke",
    "v",
    "le'ashen"
   ],
   [
    "לנוח",
    "to rest",
    "v",
    "lanu'akh"
   ],
   [
    "הכללים",
    "the rules",
    "n",
    "ha-klalim"
   ],
   [
    "להיכנס",
    "to enter, to come in",
    "v",
    "lehikanes"
   ],
   [
    "רשיון",
    "permit, licence",
    "n",
    "rishayon"
   ],
   [
    "לקום",
    "to get up",
    "v",
    "lakum"
   ],
   [
    "מוקדם",
    "early",
    "adv",
    "mukdam"
   ]
  ],
  "grammar": {
   "title": "Must, may and had better",
   "summary": "Hebrew states obligation with an adjective-like word plus an infinitive: אני חייב לנוח (ani khayav lanu'akh) means “I must rest”.",
   "body": [
    "**חייב** (khayav, “must”) behaves like an adjective: it agrees with its subject and is followed by an infinitive. Compare **אני חייב לדעת** “I must know” with the plural **אנו חייבים לנסות** “We must try”. With no subject at all, **חייבים לעשות משהו** means “Something has to be done”. **מוכרח** works the same way: **אני מוכרח להמשיך?** “Must I go on?”. You already know **צריך** + infinitive from A2; these words sit beside it.",
    "**מותר** (“allowed”) and **אסור** (“forbidden”) do not take a subject pronoun. The person who is allowed or forbidden comes after them with **ל-**: **מותר לי לדבר עכשיו?** “Am I allowed to talk now?”, **אסור לך לפתוח את הדלת** “You must not open the door”. Leave out the ל- phrase and you state a general rule: **אסור לעשן במסעדה** “Smoking is not allowed in the restaurant”.",
    "**כדאי** gives advice or says that something is worth doing. Add **ל-** + person for personal advice: **כדאי לך לקום מוקדם** “You'd better get up early”; leave it out for a general recommendation: **כדאי לראות את הסרט הזה** “This movie is worth watching”. A softer version adds **אולי**: **אולי כדאי לך לשאול את תום** “You might try asking Tom”.",
    "**אמור** (“supposed to”) also agrees with its subject and takes an infinitive: **הוא אמור להיות בבית היום** “He is supposed to be at home today”. Put **היה** before it for an expectation in the past: **תום היה אמור להיות כאן היום** “Tom was supposed to be here today”."
   ],
   "ex": [
    [
     "אתה חייב לפעול לפי הכללים.",
     "ata khayav lif'ol lefi ha-klalim — You have to follow the rules."
    ],
    [
     "מותר לי לדבר עכשיו?",
     "mutar li ledaber akhshav? — Am I allowed to talk now?"
    ],
    [
     "אסור לעשן במסעדה.",
     "asur le'ashen ba-mis'ada — Smoking is not allowed in the restaurant."
    ],
    [
     "כדאי לך לקום מוקדם.",
     "kedai lekha lakum mukdam — You'd better get up early."
    ],
    [
     "הוא אמור להיות בבית היום.",
     "hu amur lihyot ba-bayit hayom — He is supposed to be at home today."
    ],
    [
     "אסור לך לעשות את זה בלי רשיון.",
     "asur lekha la'asot et ze bli rishayon — You aren't allowed to do that without a permit."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew, with חייבים: “We must try.”",
     [
      "אנו חייבים לנסות.",
      "אנחנו חייבים לנסות."
     ]
    ],
    [
     "Ask in Hebrew: “May I smoke here?”",
     [
      "מותר לי לעשן כאן?"
     ]
    ],
    [
     "Say in Hebrew, with אסור: “You must not open the door.”",
     [
      "אסור לך לפתוח את הדלת."
     ]
    ],
    [
     "Say in Hebrew, with כדאי: “This movie is worth watching.”",
     [
      "כדאי לראות את הסרט הזה."
     ]
    ],
    [
     "Say in Hebrew: “Tom was supposed to be here today.”",
     [
      "תום היה אמור להיות כאן היום."
     ]
    ],
    [
     "Ask in Hebrew, with מוכרח: “Must I go on?”",
     [
      "אני מוכרח להמשיך?"
     ]
    ]
   ],
   "mistake": [
    "אני מותר לעשן כאן?",
    "מותר לי לעשן כאן?",
    "מותר and אסור do not take a subject pronoun; the person comes after them with ל-: מותר לי, אסור לך."
   ]
  },
  "dialogue": {
   "title": "In the office",
   "lines": [
    [
     "A",
     "מותר לי לעשן כאן?",
     "mutar li le'ashen kan? — May I smoke here?"
    ],
    [
     "B",
     "אסור לך לעשן בחדר הזה.",
     "asur lekha le'ashen ba-kheder ha-ze — You're not allowed to smoke in this room."
    ],
    [
     "A",
     "מותר לנו להיכנס?",
     "mutar lanu lehikanes? — May we enter?"
    ],
    [
     "B",
     "כן, אבל אתה חייב לפעול לפי הכללים.",
     "ken, aval ata khayav lif'ol lefi ha-klalim — Yes, but you have to follow the rules."
    ],
    [
     "A",
     "מה עוד תום אמור לעשות?",
     "ma od tom amur la'asot? — What else does Tom need to do?"
    ],
    [
     "B",
     "אולי כדאי לך לשאול את תום.",
     "ulay kedai lekha lish'ol et tom — You might try asking Tom."
    ],
    [
     "A",
     "אנו חייבים לעשות את זה עכשיו?",
     "anu khayavim la'asot et ze akhshav? — Do we have to do this now?"
    ],
    [
     "B",
     "אפשר לעשות את זה אחר כך.",
     "efshar la'asot et ze akhar kakh — We can do this later."
    ]
   ],
   "qs": [
    {
     "q": "Is A allowed to smoke in the room?",
     "a": [
      "No",
      "No, it is not allowed"
     ]
    },
    {
     "q": "Who does B suggest asking?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "כבר ראיתי: already, not yet, ever",
  "goal": "Talk about experiences and results so far with כבר, עוד לא, אף פעם, אי פעם and כבר לא.",
  "can": [
   "Say what has already happened with כבר + past tense",
   "Say what has not happened yet with עוד לא and what never happened with אף פעם לא",
   "Ask about experiences with אי פעם"
  ],
  "words": [
   [
    "כבר",
    "already; (in questions) yet",
    "adv",
    "kvar"
   ],
   [
    "עוד לא",
    "not yet",
    "adv",
    "od lo"
   ],
   [
    "עדיין",
    "still",
    "adv",
    "adayin"
   ],
   [
    "אף פעם",
    "never (with לא)",
    "adv",
    "af pa'am"
   ],
   [
    "אי פעם",
    "ever",
    "adv",
    "ei pa'am"
   ],
   [
    "ראיתי",
    "I saw, I have seen",
    "v",
    "ra'iti"
   ],
   [
    "הגיע",
    "arrived, has come",
    "v",
    "higi'a"
   ],
   [
    "סיימתי",
    "I finished",
    "v",
    "siyamti"
   ],
   [
    "פגשתי",
    "I met",
    "v",
    "pagashti"
   ],
   [
    "התחלתי",
    "I started",
    "v",
    "hitkhalti"
   ],
   [
    "ביקר",
    "visited",
    "v",
    "biker"
   ],
   [
    "בעבר",
    "before, in the past",
    "adv",
    "ba-avar"
   ],
   [
    "לפני כן",
    "before that",
    "adv",
    "lifnei khen"
   ]
  ],
  "grammar": {
   "title": "Already, not yet and ever",
   "summary": "Hebrew has no separate perfect tense: the past tense with כבר gives “already”, as in כבר ראיתי את כל זה (kvar ra'iti et kol ze) “I've seen it all”.",
   "body": [
    "Hebrew has one past tense, with no separate form for English “have done” (the course's documented features: perfective and imperfective are not marked grammatically). **ראיתי** can mean “I saw” or “I have seen”. To say that something has already happened, put **כבר** before the verb: **כבר עשיתי זאת בעבר** “I've done this before”. In a question, **כבר** means “yet”: **האם הוא כבר הגיע?** “Has he come yet?”.",
    "**עוד לא** + past tense means “not yet”: **הוא עוד לא הגיע** “He hasn't come yet”, **עוד לא התחלתי** “I've not started yet”. The negative particle comes before the verb, as in all Hebrew negation.",
    "**אף פעם לא** + past tense means “never”: **אף פעם לא פגשתי אותו** “I've never met him”. With the present tense it describes a habit: **אנחנו אף פעם לא עובדים ביום ראשון** “We never work on Sunday”.",
    "**אי פעם** asks about any experience in your life: **אכלת אוכל יפני אי פעם?** “Have you ever eaten Japanese food?”, **תום ביקר אי פעם באוסטרליה?** “Has Tom ever visited Australia?”. It can stand after the verb or at the end of the question.",
    "Two related pairs: **כבר לא** + present means “no longer” (**אני כבר לא גר פה** “I no longer live here”), and **עדיין** means “still” (**אני עדיין עובד** “I still work”)."
   ],
   "ex": [
    [
     "כבר ראיתי את כל זה.",
     "kvar ra'iti et kol ze — I've seen it all."
    ],
    [
     "הוא עוד לא הגיע.",
     "hu od lo higi'a — He hasn't come yet."
    ],
    [
     "אף פעם לא פגשתי אותו.",
     "af pa'am lo pagashti oto — I've never met him."
    ],
    [
     "אכלת אוכל יפני אי פעם?",
     "akhalta okhel yapani ei pa'am? — Have you ever eaten Japanese food?"
    ],
    [
     "אני כבר לא גר פה.",
     "ani kvar lo gar po — I no longer live here."
    ],
    [
     "עוד לא סיימתי לאכול את ארוחת הבוקר.",
     "od lo siyamti le'ekhol et arukhat ha-boker — I have not finished breakfast yet."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: “He hasn't come yet.”",
     [
      "הוא עוד לא הגיע."
     ]
    ],
    [
     "Say in Hebrew, with כבר and בעבר: “I've done this before.”",
     [
      "כבר עשיתי זאת בעבר."
     ]
    ],
    [
     "Say in Hebrew: “I've never met him.”",
     [
      "אף פעם לא פגשתי אותו."
     ]
    ],
    [
     "Ask in Hebrew: “Has Tom ever visited Australia?”",
     [
      "תום ביקר אי פעם באוסטרליה?"
     ]
    ],
    [
     "Say in Hebrew: “I no longer live here.”",
     [
      "אני כבר לא גר פה.",
      "אני כבר לא גרה פה."
     ]
    ],
    [
     "Say in Hebrew: “I've not started yet.”",
     [
      "עוד לא התחלתי."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Waiting for a friend",
   "lines": [
    [
     "A",
     "האם הוא כבר הגיע?",
     "ha'im hu kvar higi'a? — Has he come yet?"
    ],
    [
     "B",
     "הוא עוד לא הגיע.",
     "hu od lo higi'a — He hasn't come yet."
    ],
    [
     "A",
     "אתה מכיר אותו?",
     "ata makir oto? — Do you know him?"
    ],
    [
     "B",
     "לא, אף פעם לא פגשתי אותו.",
     "lo, af pa'am lo pagashti oto — No, I've never met him."
    ],
    [
     "A",
     "כבר ראיתם את הסרט?",
     "kvar re'item et ha-seret? — Have you already seen the film?"
    ],
    [
     "B",
     "כן, כבר ראיתי אותו לפני כן.",
     "ken, kvar ra'iti oto lifnei khen — Yes, I've seen it before."
    ],
    [
     "A",
     "אכלת אוכל יפני אי פעם?",
     "akhalta okhel yapani ei pa'am? — Have you ever eaten Japanese food?"
    ],
    [
     "B",
     "עוד לא, אבל אני רוצה לנסות.",
     "od lo, aval ani rotse lenasot — Not yet, but I want to try."
    ]
   ],
   "qs": [
    {
     "q": "Has the friend arrived yet?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Has B seen the film?",
     "a": [
      "Yes",
      "Yes, before"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "בהתחלה, ואז, לבסוף: telling a story in order",
  "goal": "Tell what happened in order with בהתחלה, קודם כל, אחר כך, ואז, אחרי ש-, לפני ש- and לבסוף.",
  "can": [
   "Open and close a story with בהתחלה, קודם כל, לבסוף and בסופו של דבר",
   "Link steps with ואז and ואחר כך",
   "Order two events with אחרי ש-, לפני ש- and מאז ש- + a full clause"
  ],
  "words": [
   [
    "בהתחלה",
    "at first",
    "adv",
    "ba-hatkhala"
   ],
   [
    "קודם כל",
    "first of all",
    "adv",
    "kodem kol"
   ],
   [
    "אחר כך",
    "afterwards, later",
    "adv",
    "akhar kakh"
   ],
   [
    "ואז",
    "and then",
    "conj",
    "ve-az"
   ],
   [
    "לבסוף",
    "finally, at last",
    "adv",
    "levasof"
   ],
   [
    "בסופו של דבר",
    "in the end",
    "adv",
    "be-sofo shel davar"
   ],
   [
    "אחרי ש-",
    "after (+ clause)",
    "conj",
    "akharei she-"
   ],
   [
    "לפני ש-",
    "before (+ clause)",
    "conj",
    "lifnei she-"
   ],
   [
    "מאז ש-",
    "since, from the moment that",
    "conj",
    "me'az she-"
   ],
   [
    "קמתי",
    "I got up",
    "v",
    "kamti"
   ],
   [
    "ארוחת בוקר",
    "breakfast",
    "n",
    "arukhat boker"
   ],
   [
    "שיעורי הבית",
    "homework",
    "n",
    "shi'urei ha-bayit"
   ],
   [
    "נרדמה",
    "(she) fell asleep",
    "v",
    "nirdema"
   ]
  ],
  "grammar": {
   "title": "Telling events in sequence",
   "summary": "Link past events with ואז (ve-az, “and then”): קמתי בשש, אכלתי ארוחת בוקר, ואז הלכתי לבית הספר “I got up at six, ate breakfast and then went to school”.",
   "body": [
    "Open a story with **בהתחלה** (“at first”) or **קודם כל** (“first of all”) at the start of the sentence: **בהתחלה לא האמנתי לכם** “At first, I didn't believe you”; **קודם כל אני רוחץ פנים וידיים** “First I wash my face and my hands”.",
    "Join the next step with **ואז** or **ואחר כך**. The ו- (“and”) is written joined to the next word: **הוא למד אנגלית ואחר כך מתמטיקה** “He studied English and then math”; **קמתי בשש, אכלתי ארוחת בוקר, ואז הלכתי לבית הספר**.",
    "To put one event before or after another inside a single sentence, use **אחרי ש-** or **לפני ש-** followed by a full clause with its own subject and verb; ש- is written joined to the next word. **אחרי שהוא גמר את שיעורי הבית, הוא צפה בטלוויזיה** “After he had done his homework, he watched TV”; **תום מת לפני שמרי נולדה** “Tom died before Mary was born”. **מאז ש-** marks the starting point of a change: **מאז שהוא הגיע הכל השתנה**.",
    "Close the story with **לבסוף** or **בסופו של דבר** (“in the end”): **היא נרדמה לבסוף** “She finally fell asleep”; **חיכינו לו עד שעה שתיים, ואז בסופו של דבר הלכנו לישון** “We waited up for him until two o'clock and then finally went to bed”."
   ],
   "ex": [
    [
     "קמתי בשש, אכלתי ארוחת בוקר, ואז הלכתי לבית הספר.",
     "kamti be-shesh, akhalti arukhat boker, ve-az halakhti le-veit ha-sefer — I got up at six, ate breakfast and then went to school."
    ],
    [
     "אחרי שהוא גמר את שיעורי הבית, הוא צפה בטלוויזיה.",
     "akharei she-hu gamar et shi'urei ha-bayit, hu tsafa ba-televizya — After he had done his homework, he watched TV."
    ],
    [
     "בהתחלה לא האמנתי לכם.",
     "ba-hatkhala lo he'emanti lakhem — At first, I didn't believe you."
    ],
    [
     "תום מת לפני שמרי נולדה.",
     "tom met lifnei she-meri nolda — Tom died before Mary was born."
    ],
    [
     "מאז שהוא הגיע הכל השתנה.",
     "me'az she-hu higi'a ha-kol hishtana — From the moment he arrived, everything changed."
    ],
    [
     "היא נרדמה לבסוף.",
     "hi nirdema levasof — She finally fell asleep."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew, with ואחר כך: “He studied English and then math.”",
     [
      "הוא למד אנגלית ואחר כך מתמטיקה."
     ]
    ],
    [
     "Say in Hebrew, starting with בהתחלה: “At first, I couldn't play the guitar.”",
     [
      "בהתחלה, לא ידעתי לנגן בגיטרה.",
      "בהתחלה לא ידעתי לנגן בגיטרה."
     ]
    ],
    [
     "Say in Hebrew: “He left after he had lunch.”",
     [
      "הוא יצא אחרי שסיים את ארוחת הצהריים."
     ]
    ],
    [
     "Say in Hebrew (a woman speaking to one person): “I'll see you before I go.”",
     [
      "אראה אותך לפני שאני הולכת."
     ]
    ],
    [
     "Say in Hebrew, with לבסוף: “She finally fell asleep.”",
     [
      "היא נרדמה לבסוף."
     ]
    ],
    [
     "Say in Hebrew: “From the moment he arrived, everything changed.”",
     [
      "מאז שהוא הגיע הכל השתנה."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened yesterday?",
   "lines": [
    [
     "A",
     "מה קרה אתמול?",
     "ma kara etmol? — What happened yesterday?"
    ],
    [
     "B",
     "קמתי בשש, אכלתי ארוחת בוקר, ואז הלכתי לבית הספר.",
     "kamti be-shesh, akhalti arukhat boker, ve-az halakhti le-veit ha-sefer — I got up at six, ate breakfast and then went to school."
    ],
    [
     "A",
     "ואחר כך?",
     "ve-akhar kakh? — And then?"
    ],
    [
     "B",
     "אחרי שגמרתי את שיעורי הבית, צפיתי בכדור בסיס בטלוויזיה.",
     "akharei she-gamarti et shi'urei ha-bayit, tsafiti be-kadur basis ba-televizya — After I finished my homework, I watched baseball on TV."
    ],
    [
     "A",
     "ומה עם תום?",
     "u-ma im tom? — And what about Tom?"
    ],
    [
     "B",
     "חיכינו לו עד שעה שתיים, ואז בסופו של דבר הלכנו לישון.",
     "khikinu lo ad sha'a shtayim, ve-az be-sofo shel davar halakhnu lishon — We waited up for him until two o'clock and then finally went to bed."
    ]
   ],
   "qs": [
    {
     "q": "What did B do after the homework?",
     "a": [
      "Watched baseball on TV",
      "watched TV"
     ]
    },
    {
     "q": "Until what time did they wait for Tom?",
     "a": [
      "Two o'clock",
      "until two"
     ]
    }
   ]
  },
  "text": {
   "title": "יום ארוך",
   "kind": "Story",
   "paras": [
    [
     "אתמול היה יום ארוך. קמתי בשש, אכלתי ארוחת בוקר, ואז הלכתי לבית הספר.",
     "etmol haya yom arokh. kamti be-shesh, akhalti arukhat boker, ve-az halakhti le-veit ha-sefer — Yesterday was a long day. I got up at six, ate breakfast and then went to school."
    ],
    [
     "אחרי שגמרתי את שיעורי הבית, צפיתי בכדור בסיס בטלוויזיה. אבא שלי עוד לא הגיע הביתה.",
     "akharei she-gamarti et shi'urei ha-bayit, tsafiti be-kadur basis ba-televizya. aba sheli od lo higi'a ha-bayta — After I finished my homework, I watched baseball on TV. My father had not come home yet."
    ],
    [
     "חיכינו לו עד שעה שתיים, ואז בסופו של דבר הלכנו לישון. לבסוף הוא הגיע הביתה.",
     "khikinu lo ad sha'a shtayim, ve-az be-sofo shel davar halakhnu lishon. levasof hu higi'a ha-bayta — We waited up for him until two o'clock and then finally went to bed. At last he came home."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer do before going to school?",
     "a": [
      "Got up at six and ate breakfast",
      "ate breakfast"
     ]
    },
    {
     "q": "Who had not come home?",
     "a": [
      "The father",
      "the writer's father"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "מתכנן, מתכוון, עומד ל-: plans and intentions",
  "goal": "Talk about plans, intentions and arrangements with מתכנן ל-, מתכוון ל-, עומד ל- and the present tense for fixed arrangements.",
  "can": [
   "Say what you plan to do with מתכנן + infinitive",
   "Say what you intend or are about to do with מתכוון and עומד + infinitive",
   "State arrangements with the present tense (תום עוזב מחר) and with הפגישה אורגנה ל-"
  ],
  "words": [
   [
    "מתכנן",
    "plans (to)",
    "v",
    "metakhnen"
   ],
   [
    "מתכוון",
    "intends, is going to; means",
    "v",
    "mitkaven"
   ],
   [
    "עומד",
    "is about to (+ infinitive); stands",
    "v",
    "omed"
   ],
   [
    "לעזוב",
    "to leave",
    "v",
    "la'azov"
   ],
   [
    "לחזור",
    "to go back, to return",
    "v",
    "lakhzor"
   ],
   [
    "בחודש הבא",
    "next month",
    "adv",
    "ba-khodesh ha-ba"
   ],
   [
    "הפגישה",
    "the meeting",
    "n",
    "ha-pgisha"
   ],
   [
    "אורגנה",
    "was arranged",
    "v",
    "organa"
   ],
   [
    "לתפוס",
    "to catch",
    "v",
    "litfos"
   ],
   [
    "בעתיד",
    "in the future",
    "adv",
    "ba-atid"
   ],
   [
    "זהיר",
    "careful",
    "adj",
    "zahir"
   ],
   [
    "אשוב",
    "I'll come back",
    "v",
    "ashuv"
   ],
   [
    "בקרוב",
    "soon",
    "adv",
    "be-karov"
   ]
  ],
  "grammar": {
   "title": "Talking about plans and intentions",
   "summary": "Use מתכנן + infinitive for plans: אני מתכנן לכתוב מכתב לתום (ani metakhnen likhtov mikhtav le-tom) “I plan to write Tom a letter”.",
   "body": [
    "**מתכנן** (“plans”) is a present-tense verb followed by an infinitive: **אני מתכנן לתפוס את הרכבת של 10:30** “I plan to catch the 10:30 train”. Add **עדיין** to check that a plan still stands: **אתה עדיין מתכנן להישאר ער כל הלילה?** “Are you still planning to stay up all night?”. The formal negative **אינני** also works: **אינני מתכנן לחזור לשם שוב** “I don't plan on going back there again”.",
    "**מתכוון** + infinitive states an intention, like English “going to”: **תום מתכוון לנסוע לבוסטון במכונית** “Tom is going to go to Boston by car”; **אני לא מתכוון לעזור להם** “I'm not going to help them”. On its own with **ל-** + noun it means “to mean”: **אני מתכוון לזה!** “I mean it!”.",
    "**עומד** + infinitive means something is about to happen: **טום עומד לעזוב** “Tom is about to go”; **מתי אתה עומד לעזוב?** “When are you going to leave?”. Without an infinitive, **עומד** keeps its basic meaning “stands”: **תום עומד לפני הדלת** “Tom is standing in front of the door”.",
    "Fixed arrangements often use the plain present tense with a time word: **תום עוזב מחר** “Tom leaves tomorrow”. An arrangement already made can be reported with a passive verb: **הפגישה אורגנה ליום ראשון הבא** “The meeting was arranged for next Sunday”. A promise uses the future: **אשוב ליצור קשר בקרוב** “I'll be back in touch soon”."
   ],
   "ex": [
    [
     "אני מתכנן לתפוס את הרכבת של 10:30.",
     "ani metakhnen litfos et ha-rakevet shel eser va-khetsi — I plan to catch the 10:30 train."
    ],
    [
     "תום מתכוון לנסוע לבוסטון במכונית.",
     "tom mitkaven linso'a le-boston bi-mkhonit — Tom is going to go to Boston by car."
    ],
    [
     "מתי אתה עומד לעזוב?",
     "matai ata omed la'azov? — When are you going to leave?"
    ],
    [
     "הפגישה אורגנה ליום ראשון הבא.",
     "ha-pgisha organa le-yom rishon ha-ba — The meeting was arranged for next Sunday."
    ],
    [
     "תום מתכנן להיות זהיר יותר בעתיד.",
     "tom metakhnen lihyot zahir yoter ba-atid — Tom plans to be more careful in the future."
    ],
    [
     "אשוב ליצור קשר בקרוב.",
     "ashuv litsor kesher be-karov — I'll be back in touch soon."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: “I plan to write Tom a letter.”",
     [
      "אני מתכנן לכתוב מכתב לתום."
     ]
    ],
    [
     "Ask in Hebrew: “Do you plan to go overseas?”",
     [
      "אתה מתכנן לנסוע לחוץ לארץ?"
     ]
    ],
    [
     "Say in Hebrew, with מתכוון: “I'm not going to help them.”",
     [
      "אני לא מתכוון לעזור להם."
     ]
    ],
    [
     "Say in Hebrew, with עומד: “Tom is about to go.”",
     [
      "טום עומד לעזוב.",
      "תום עומד לעזוב."
     ]
    ],
    [
     "Say in Hebrew, with the present tense: “Tom leaves tomorrow.”",
     [
      "תום עוזב מחר."
     ]
    ],
    [
     "Say in Hebrew, with אינני: “I don't plan on going back there again.”",
     [
      "אינני מתכנן לחזור לשם שוב."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Plans for next month",
   "lines": [
    [
     "A",
     "מה אתה מתכנן לעשות לאחר שכל זה ייגמר?",
     "ma ata metakhnen la'asot le'akhar she-kol ze yigamer? — What are you planning to do after this is over?"
    ],
    [
     "B",
     "באחד הימים בחודש הבא אני מתכנן לנסוע לקיוטו.",
     "be-ekhad ha-yamim ba-khodesh ha-ba ani metakhnen linso'a le-kyoto — Some day next month I plan to go to Kyoto."
    ],
    [
     "A",
     "תום עדיין מתכנן לבוא איתנו לבוסטון?",
     "tom adayin metakhnen lavo itanu le-boston? — Is Tom still planning to go to Boston with us?"
    ],
    [
     "B",
     "תום מתכוון לנסוע לבוסטון במכונית.",
     "tom mitkaven linso'a le-boston bi-mkhonit — Tom is going to go to Boston by car."
    ],
    [
     "A",
     "מתי אתה עומד לעזוב?",
     "matai ata omed la'azov? — When are you going to leave?"
    ],
    [
     "B",
     "אני מתכנן לתפוס את הרכבת של 10:30.",
     "ani metakhnen litfos et ha-rakevet shel eser va-khetsi — I plan to catch the 10:30 train."
    ]
   ],
   "qs": [
    {
     "q": "Where does B plan to go next month?",
     "a": [
      "Kyoto",
      "To Kyoto"
     ]
    },
    {
     "q": "How is Tom going to get to Boston?",
     "a": [
      "By car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short email to a friend (80–150 words) about your plans for next month: where you plan to go, how you intend to travel, and what is about to happen before you leave.",
   "sub": "A good answer uses מתכנן + infinitive for the plan, מתכוון + infinitive for an intention, עומד + infinitive for something about to happen, and a time phrase such as בחודש הבא or מחר.",
   "use": [
    "מתכנן",
    "מתכוון",
    "עומד"
   ],
   "model": [
    "היי דנה, מה שלומך? רציתי לספר לך על התוכניות שלי. בחודש הבא אני מתכנן לנסוע לקיוטו לשבוע. אני לא מתכוון לנסוע במכונית, כי הדרך ארוכה והחניה יקרה. אני מתכנן לתפוס את הרכבת של 10:30 ולהגיע לפני הערב. גם תום מתכנן לבוא איתי, כי הוא עומד לצאת לחופשה. לפני הנסיעה יש לי עוד הרבה עבודה. מחר אני עומד להזמין מלון, וביום חמישי אני עומד לסיים פרויקט גדול במשרד. בקיוטו אני מתכוון ללכת הרבה ברגל, לאכול אוכל טוב ולצלם תמונות. אולי גם את רוצה לבוא? תכתבי לי מה את חושבת. אשוב ליצור קשר בקרוב. להתראות, יונתן",
    "The model moves from the plan (מתכנן) to an intention (מתכוון) to an imminent event (עומד), and closes with a future-tense promise."
   ]
  }
 },
 {
  "level": "B2",
  "title": "האמת היא ש…: emphasis and clefts",
  "goal": "Put the focus on one part of a sentence with clefts such as X הוא ש-, האמת היא ש- and מה ש… הוא.",
  "can": [
   "Frame a point with האמת היא ש-, הבעיה היא ש- and העובדה היא ש-",
   "Use pseudo-clefts with מה ש… הוא and כל מה ש… הוא",
   "Single out a person with X הוא ש- and אני הוא זה ש-"
  ],
  "words": [
   [
    "האמת",
    "the truth",
    "n",
    "ha-emet"
   ],
   [
    "הבעיה",
    "the problem",
    "n",
    "ha-be'aya"
   ],
   [
    "העובדה",
    "the fact",
    "n",
    "ha-uvda"
   ],
   [
    "השאלה",
    "the question",
    "n",
    "ha-she'ela"
   ],
   [
    "הדבר היחיד",
    "the only thing",
    "phrase",
    "ha-davar ha-yakhid"
   ],
   [
    "כל מה ש-",
    "all that, everything that",
    "phrase",
    "kol ma she-"
   ],
   [
    "שיקרתי",
    "I lied",
    "v",
    "shikarti"
   ],
   [
    "הנחש",
    "the snake, the serpent",
    "n",
    "ha-nakhash"
   ],
   [
    "התפקיד",
    "the job, the position",
    "n",
    "ha-tafkid"
   ],
   [
    "מתנדבים",
    "volunteers",
    "n",
    "mitnadvim"
   ],
   [
    "מוטיבציה",
    "motivation",
    "n",
    "motivatsya"
   ],
   [
    "בלתי חוקי",
    "illegal",
    "adj",
    "bilti khuki"
   ],
   [
    "להתנדב",
    "to volunteer",
    "v",
    "lehitnadev"
   ]
  ],
  "grammar": {
   "title": "Focus and cleft sentences",
   "summary": "Hebrew highlights a point with a noun + היא + ש-: האמת היא ששיקרתי (ha-emet hi she-shikarti) “The truth is that I lied”.",
   "body": [
    "A framing noun followed by **הוא / היא** and a **ש-** clause announces what matters: **האמת היא ששיקרתי** “The truth is that I lied”, **הבעיה היא שאתה צעיר מדי** “The trouble is that you are too young”, **העובדה היא שהוא הסכים לקבל את הכסף** “The fact remains that he accepted the money”. Hebrew has two genders, and the linking pronoun matches the framing noun: **האמת**, **הבעיה**, **העובדה** and **השאלה** are feminine, so they take **היא**.",
    "A pseudo-cleft starts with **מה ש-** (“what”) or **כל מה ש-** (“all that”), then links the focus with **הוא**: **מה שהוא עושה הוא בלתי חוקי** “What he's doing is illegal”; **כל מה שאנו צריכים הוא כמה מתנדבים נוספים** “All we need is a few more volunteers”. The first part is a relative clause, which in Hebrew always follows what it describes.",
    "To single out a person, put the person first, then **הוא ש-** or **הוא זה ש-**: **הנחש הוא שפיתה את חוה** “It's the serpent who tempted Eve”; **אני הוא זה שקיבל את התפקיד** “I'm the one who has the job”.",
    "Moving the object to the front puts contrast on the subject: **את זה לא אנחנו עשינו** “We weren't the ones who did that”. The normal order is subject–verb–object, so the fronted **את זה** and the negated **לא אנחנו** stand out.",
    "The same frame works with **הדבר היחיד ש-**: **הדבר היחיד שמשנה הוא שאתה בטוח עכשיו** “The only thing that really matters is that you're safe now”."
   ],
   "ex": [
    [
     "האמת היא ששיקרתי.",
     "ha-emet hi she-shikarti — The truth is that I lied."
    ],
    [
     "הבעיה היא שאתה צעיר מדי.",
     "ha-be'aya hi she-ata tsa'ir midai — The trouble is that you are too young."
    ],
    [
     "הנחש הוא שפיתה את חוה.",
     "ha-nakhash hu she-pita et khava — It's the serpent who tempted Eve."
    ],
    [
     "כל מה שאנו צריכים הוא כמה מתנדבים נוספים.",
     "kol ma she-anu tsrikhim hu kama mitnadvim nosafim — All we need is a few more volunteers."
    ],
    [
     "מה שהוא עושה הוא בלתי חוקי.",
     "ma she-hu ose hu bilti khuki — What he's doing is illegal."
    ],
    [
     "את זה לא אנחנו עשינו.",
     "et ze lo anakhnu asinu — We weren't the ones who did that."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: “The truth is that I love you.”",
     [
      "האמת היא שאני אוהב אותך.",
      "האמת היא שאני אוהבת אותך."
     ]
    ],
    [
     "Say in Hebrew: “The problem is we don't know anything.”",
     [
      "הבעיה היא שאנו לא יודעים דבר."
     ]
    ],
    [
     "Say in Hebrew: “I'm the one who has the job.”",
     [
      "אני הוא זה שקיבל את התפקיד."
     ]
    ],
    [
     "Say in Hebrew, as a pseudo-cleft: “What she's saying isn't true.”",
     [
      "מה שהיא אומרת הוא לא נכון."
     ]
    ],
    [
     "Say in Hebrew: “The question is whether he will come on time.”",
     [
      "השאלה היא האם הוא יגיע בזמן."
     ]
    ],
    [
     "Say in Hebrew: “The only thing that really matters is that you're safe now.”",
     [
      "הדבר היחיד שמשנה הוא שאתה בטוח עכשיו."
     ]
    ]
   ],
   "mistake": [
    "הבעיה הוא שאתה צעיר מדי.",
    "הבעיה היא שאתה צעיר מדי.",
    "הבעיה is feminine, so the linking pronoun must be היא, not הוא."
   ]
  },
  "dialogue": {
   "title": "The broken window",
   "lines": [
    [
     "A",
     "מי שבר את החלון?",
     "mi shavar et ha-khalon? — Who broke the window?"
    ],
    [
     "B",
     "את זה לא אנחנו עשינו.",
     "et ze lo anakhnu asinu — We weren't the ones who did that."
    ],
    [
     "A",
     "הבעיה היא שאנו לא יודעים דבר.",
     "ha-be'aya hi she-anu lo yod'im davar — The problem is we don't know anything."
    ],
    [
     "B",
     "תום הוא שעשה את זה.",
     "tom hu she-asa et ze — It was Tom who did it."
    ],
    [
     "A",
     "מה שהוא עושה הוא בלתי חוקי.",
     "ma she-hu ose hu bilti khuki — What he's doing is illegal."
    ],
    [
     "B",
     "הדבר היחיד שמשנה הוא שאתה בטוח עכשיו.",
     "ha-davar ha-yakhid she-meshane hu she-ata batu'akh akhshav — The only thing that really matters is that you're safe now."
    ]
   ],
   "qs": [
    {
     "q": "According to B, who broke the window?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does B say really matters?",
     "a": [
      "That A is safe now",
      "that he is safe"
     ]
    }
   ]
  },
  "text": {
   "title": "מה שאנו מחפשים",
   "kind": "Opinion",
   "paras": [
    [
     "אנחנו לא כלום; מה שאנו מחפשים הוא הכל. כל מה שאנו צריכים הוא כמה מתנדבים נוספים.",
     "anakhnu lo klum; ma she-anu mekhapsim hu ha-kol. kol ma she-anu tsrikhim hu kama mitnadvim nosafim — We are nothing; what we are looking for is everything. All we need is a few more volunteers."
    ],
    [
     "להתנדב בזמן שאתם מטיילים זו דרך נהדרת לחולל שינוי, אך זה לא קשור רק לנתינה. הבעיה היא שאין לך מוטיבציה.",
     "lehitnadev bi-zman she-atem metaylim zo derekh nehederet lekholel shinui, akh ze lo kashur rak li-ntina. ha-be'aya hi she-ein lekha motivatsya — Volunteering while travelling is a great way to make a difference, but it's not just about giving. Your problem is you're not motivated."
    ],
    [
     "מה שאני רוצה יותר מכל, הוא שתהיה מאושר. תקווה היא הדבר היחידי החזק יותר מפחד.",
     "ma she-ani rotse yoter mi-kol, hu she-tihye me'ushar. tikva hi ha-davar ha-yekhidi he-khazak yoter mi-pakhad — What I want, more than anything else, is for you to be happy. Hope is the only thing stronger than fear."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, what is a great way to make a difference?",
     "a": [
      "Volunteering while travelling",
      "volunteering"
     ]
    },
    {
     "q": "What is the only thing stronger than fear?",
     "a": [
      "Hope"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion piece (80–150 words) about a community project that needs help. Use cleft sentences to put the focus on the real problem and on what is needed.",
   "sub": "A good answer opens with הבעיה היא ש-, uses a pseudo-cleft with מה ש… הוא or כל מה ש… הוא, and ends with האמת היא ש- or הדבר היחיד ש-.",
   "use": [
    "הבעיה",
    "מתנדבים",
    "האמת"
   ],
   "model": [
    "הבעיה היא שהגינה הקהילתית בשכונה שלנו הולכת ונעלמת. לא הכסף חסר לנו, אלא הידיים. לפני שנה עבדו בה עשרים איש, והיום נשארו רק ארבעה. מה שמדאיג אותי יותר מכול הוא שהילדים כבר לא באים לשחק שם. יש אנשים שאומרים שהעירייה צריכה לטפל בגינה, אבל התושבים הם שהקימו אותה, והם שיכולים להציל אותה. כל מה שאנו צריכים הוא כמה מתנדבים נוספים, שעתיים בשבוע. מי שלא יכול לעבוד בגינה יכול להביא כלים, פרחים או קפה. להתנדב זו דרך נהדרת לחולל שינוי וגם להכיר את השכנים. הדבר היחיד שאסור לנו לעשות הוא לחכות שמישהו אחר יתחיל. האמת היא שגינה טובה לא גדלה לבד.",
    "Each key idea stands in focus position: a framing noun with היא ש-, contrast with לא… אלא, pseudo-clefts with מה ש… הוא and כל מה ש… הוא, הדבר היחיד ש-, and a closing האמת היא ש-."
   ]
  }
 },
 {
  "level": "C2",
  "title": "לדברי העיתון: attribution in news Hebrew",
  "goal": "Read and write news-style sentences that attribute claims to sources with לדברי, לפי, לכאורה, הודיע ש- and בישר ש-.",
  "can": [
   "Name the source first with לדברי and לפי",
   "Report announcements with הודיעה ש- and בישר ש- and mark unproven claims with לכאורה",
   "Use the formal event verb אירע and agentless passives such as נעצר"
  ],
  "words": [
   [
    "לדברי",
    "according to (someone's words)",
    "prep",
    "le-divrei"
   ],
   [
    "לפי",
    "according to",
    "prep",
    "lefi"
   ],
   [
    "העיתון",
    "the newspaper",
    "n",
    "ha-iton"
   ],
   [
    "לכאורה",
    "allegedly",
    "adv",
    "lekhora"
   ],
   [
    "הודיעה",
    "(she, it) announced",
    "v",
    "hodi'a"
   ],
   [
    "בישר",
    "reported, announced",
    "v",
    "bisher"
   ],
   [
    "אירע",
    "happened, took place",
    "v",
    "ira"
   ],
   [
    "הרצח",
    "the murder",
    "n",
    "ha-retsakh"
   ],
   [
    "נעצר",
    "was arrested",
    "v",
    "ne'etsar"
   ],
   [
    "החשוד",
    "the suspect",
    "n",
    "ha-khashud"
   ],
   [
    "משרות",
    "jobs, positions",
    "n",
    "misrot"
   ],
   [
    "תאונות דרכים",
    "traffic accidents",
    "n",
    "te'unot drakhim"
   ],
   [
    "התמוטטה",
    "collapsed",
    "v",
    "hitmotteta"
   ],
   [
    "לדווח",
    "to report",
    "v",
    "ledave'akh"
   ]
  ],
  "grammar": {
   "title": "Attributing claims in news reports",
   "summary": "News Hebrew names the source before the claim: לדברי העיתון, הוא התאבד (le-divrei ha-iton, hu hit'abed) “The newspaper says that he committed suicide”.",
   "body": [
    "A report often opens with the source: **לדברי** + source (“according to the words of”) or **לפי** + source, then a comma and the claim: **לדברי העיתון, הוא התאבד**; **לפי העיתון, נראה שהייתה שריפה גדולה בבוסטון** “According to the paper, there was a big fire in Boston”. The claim belongs to the source, not to the reporter.",
    "Reporting verbs introduce the content with **ש-**: **חברת טויוטה הודיעה שהיא תבטל אלף משרות השנה** “Toyota Corporation announced that it would cut 1,000 positions this year”; **העיתון בישר שעוד מלחמה פרצה באפריקה** “The newspaper said another war broke out in Africa”. The verb agrees with the head noun of the organisation: **חברת** is feminine, so **הודיעה**. Inside the clause the future **תבטל** keeps the time viewpoint of the announcement, as in reported speech.",
    "**לכאורה** (“allegedly”) marks a claim that has not been proven. It can open the sentence, follow the subject, or close it: **לכאורה, היא הרגה אותו** / **היא, לכאורה, רצחה אותו** / **היא הרגה אותו, לכאורה**. It also qualifies the facts of an event: **הרצח אירע לכאורה בחדר נעול** “Apparently, the murder happened in a locked room”.",
    "News prose prefers the formal **אירע** (“took place”) to everyday verbs: **מתי אירעה התאונה?**, **לאחרונה אירעו מספר תאונות דרכים**; like any verb it agrees with its subject. Agentless passives report what happened to someone without naming who did it: **אדם חף מפשע נעצר בטעות** “An innocent man was arrested by mistake”."
   ],
   "ex": [
    [
     "לדברי העיתון, הוא התאבד.",
     "le-divrei ha-iton, hu hit'abed — The newspaper says that he committed suicide."
    ],
    [
     "חברת טויוטה הודיעה שהיא תבטל אלף משרות השנה.",
     "khevrat toyota hodi'a she-hi tevatel elef misrot ha-shana — Toyota Corporation announced that it would cut 1,000 positions this year."
    ],
    [
     "העיתון בישר שעוד מלחמה פרצה באפריקה.",
     "ha-iton bisher she-od milkhama partsa be-afrika — The newspaper said another war broke out in Africa."
    ],
    [
     "הרצח אירע לכאורה בחדר נעול.",
     "ha-retsakh ira lekhora be-kheder na'ul — Apparently, the murder happened in a locked room."
    ],
    [
     "היא, לכאורה, רצחה אותו.",
     "hi, lekhora, ratskha oto — She allegedly murdered him."
    ],
    [
     "המשטרה עצרה את החשוד.",
     "ha-mishtara atsra et ha-khashud — The police arrested the suspect."
    ]
   ],
   "drills": [
    [
     "Write as a news sentence with לדברי, source first: “The newspaper says that he committed suicide.”",
     [
      "לדברי העיתון, הוא התאבד."
     ]
    ],
    [
     "Say in Hebrew, putting לכאורה first: “She allegedly killed him.”",
     [
      "לכאורה, היא הרגה אותו."
     ]
    ],
    [
     "Say in Hebrew, with לפי: “According to the paper, there was a big fire in Boston.”",
     [
      "לפי העיתון, נראה שהייתה שריפה גדולה בבוסטון."
     ]
    ],
    [
     "Ask in Hebrew, with the formal verb אירע: “When did the accident take place?”",
     [
      "מתי אירעה התאונה?"
     ]
    ],
    [
     "Say in Hebrew: “An innocent man was arrested by mistake.”",
     [
      "אדם חף מפשע נעצר בטעות."
     ]
    ],
    [
     "Say in Hebrew, with אירעו: “A number of traffic accidents have happened recently.”",
     [
      "לאחרונה אירעו מספר תאונות דרכים."
     ]
    ]
   ],
   "mistake": [
    "היא רצחה אותו.",
    "היא, לכאורה, רצחה אותו.",
    "In a report about someone who has not been convicted, the bare past tense states the killing as fact; לכאורה presents it as an allegation."
   ]
  },
  "dialogue": {
   "title": "In the newsroom",
   "lines": [
    [
     "A",
     "מה בישר העיתון?",
     "ma bisher ha-iton? — What did the newspaper report?"
    ],
    [
     "B",
     "לפי העיתון, נראה שהייתה שריפה גדולה בבוסטון.",
     "lefi ha-iton, nir'e she-hayta srefa gdola be-boston — According to the paper, there was a big fire in Boston."
    ],
    [
     "A",
     "מתי זה אירע?",
     "matai ze ira? — When did this happen?"
    ],
    [
     "B",
     "אין לי דבר לדווח עליו.",
     "ein li davar ledave'akh alav — I've got nothing to report."
    ],
    [
     "A",
     "ומה עם טויוטה?",
     "u-ma im toyota? — And what about Toyota?"
    ],
    [
     "B",
     "חברת טויוטה הודיעה שהיא תבטל אלף משרות השנה.",
     "khevrat toyota hodi'a she-hi tevatel elef misrot ha-shana — Toyota Corporation announced that it would cut 1,000 positions this year."
    ],
    [
     "A",
     "אנא, תמשיך לדווח לנו.",
     "ana, tamshikh ledave'akh lanu — Please keep us updated."
    ]
   ],
   "qs": [
    {
     "q": "According to the paper, where was there a big fire?",
     "a": [
      "Boston",
      "In Boston"
     ]
    },
    {
     "q": "How many positions will Toyota cut?",
     "a": [
      "1,000",
      "a thousand"
     ]
    }
   ]
  },
  "text": {
   "title": "מהעיתון",
   "kind": "Article",
   "paras": [
    [
     "לאחרונה אירעו מספר תאונות דרכים. ההתנגשות הנוראה אירעה כאשר אחת המכוניות סטתה לצד הלא נכון של הכביש.",
     "la-akharona ir'u mispar te'unot drakhim. ha-hitnagshut ha-nora'a ir'a ka'asher akhat ha-mekhoniyot satta la-tsad ha-lo nakhon shel ha-kvish — A number of traffic accidents have happened recently. The horror crash happened when one of the cars veered onto the wrong side of the road."
    ],
    [
     "הרצח אירע לכאורה בחדר נעול. המשטרה עצרה את החשוד. הוא נעצר באשמת רצח.",
     "ha-retsakh ira lekhora be-kheder na'ul. ha-mishtara atsra et ha-khashud. hu ne'etsar be-ashmat retsakh — Apparently, the murder happened in a locked room. The police arrested the suspect. He was arrested for murder."
    ],
    [
     "חברת טויוטה הודיעה שהיא תבטל אלף משרות השנה. חברת התוכנה התמוטטה בזמן המיתון.",
     "khevrat toyota hodi'a she-hi tevatel elef misrot ha-shana. khevrat ha-tokhna hitmotteta bi-zman ha-mitun — Toyota Corporation announced that it would cut 1,000 positions this year. The software company collapsed during the recession."
    ]
   ],
   "qs": [
    {
     "q": "What caused the crash?",
     "a": [
      "One of the cars veered onto the wrong side of the road",
      "a car went onto the wrong side of the road"
     ]
    },
    {
     "q": "Why was the suspect arrested?",
     "a": [
      "For murder"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "לחקר התופעה: the nominal style of science writing",
  "goal": "Recognise and use the noun-heavy style of academic Hebrew: verbal nouns in construct, long noun phrases as subjects, formal כי and agentless passives.",
  "can": [
   "Express actions as verbal nouns in construct: לחקר התופעה, בקריאת הרומן",
   "Report findings with קובע כי, הגיעו למסקנה ש- and מבססת … על",
   "Use agentless and על ידי passives such as נגרמת על ידי"
  ],
  "words": [
   [
    "מחקר",
    "research, a study",
    "n",
    "mekhkar"
   ],
   [
    "התופעה",
    "the phenomenon",
    "n",
    "ha-tofa'a"
   ],
   [
    "נתונים",
    "data",
    "n",
    "netunim"
   ],
   [
    "ראיות",
    "evidence",
    "n",
    "re'ayot"
   ],
   [
    "המדענים",
    "the scientists",
    "n",
    "ha-mad'anim"
   ],
   [
    "תוצאות",
    "results",
    "n",
    "totsa'ot"
   ],
   [
    "הסקר",
    "the survey",
    "n",
    "ha-seker"
   ],
   [
    "מבססת",
    "(she) bases",
    "v",
    "mevaseset"
   ],
   [
    "ריכוז",
    "concentration",
    "n",
    "rikuz"
   ],
   [
    "נגרמת",
    "is caused",
    "v",
    "nigremet"
   ],
   [
    "קובע",
    "states, determines",
    "v",
    "kove'a"
   ],
   [
    "השימוש",
    "the use",
    "n",
    "ha-shimush"
   ],
   [
    "התאוריה",
    "the theory",
    "n",
    "ha-te'orya"
   ],
   [
    "בקריאת",
    "in reading (of)",
    "n",
    "bi-kri'at"
   ]
  ],
  "grammar": {
   "title": "The nominal style of academic Hebrew",
   "summary": "Academic Hebrew packs actions into nouns: תום הקדיש את חייו לחקר התופעה הזאת (tom hikdish et khayav le-kheker ha-tofa'a ha-zot) “Tom devoted his life to the study of this phenomenon”.",
   "body": [
    "Where everyday Hebrew uses a verb, academic prose often uses a verbal noun in construct with its object, after a preposition: **לחקר התופעה** “to the study of the phenomenon”, **בקריאת הרומן** in **ביליתי את כל היום בקריאת הרומן ההוא** “I spent the whole day reading that novel”, **במציאת** in **תיאוריות תוכן מתרכזות במציאת אותו גורם שמניע אנשים**. The possessor follows the noun, and the construct state you learned at B1 becomes the engine of the style.",
    "Long noun phrases become subjects. In **השימוש בדקדוק ואיות לקויים במכתב … העידו שזאת היתה הונאה** the whole phrase “the use of bad grammar and spelling in the letter” is the subject; in **מחקר החברה קובע ש…** “the company's analysis shows that …” the research itself is the agent.",
    "Findings are introduced by verbs of stating with **ש-** or the formal **כי**: **החוק הראשון של ניוטון קובע כי כל גוף יתמיד במצב מנוחה …**; **המדענים הגיעו למסקנה שחומצות ביין נותנות לו טעם רע** “The scientists concluded that acids in wine make it taste bad”; **היא מבססת את מחקרה על תוצאות הסקר** “She is basing her research on the results of the survey”.",
    "Causes are reported with passives, with or without **על ידי**: **גאות אדומה נגרמת על ידי ריכוז גבוה מהרגיל של Karenia brevis** “Red tide is caused by a higher than normal concentration of Karenia brevis”. Evidence is weighed in noun phrases too: **הראיות כמעט לא הותירו מקום לספק** “The evidence left little room for doubt”."
   ],
   "ex": [
    [
     "תום הקדיש את חייו לחקר התופעה הזאת.",
     "tom hikdish et khayav le-kheker ha-tofa'a ha-zot — Tom devoted his life to the study of this phenomenon."
    ],
    [
     "היא מבססת את מחקרה על תוצאות הסקר.",
     "hi mevaseset et mekhkara al totsa'ot ha-seker — She is basing her research on the results of the survey."
    ],
    [
     "המדענים הגיעו למסקנה שחומצות ביין נותנות לו טעם רע.",
     "ha-mad'anim higi'u la-maskana she-khumtsot ba-yayin notnot lo ta'am ra — The scientists concluded that acids in wine make it taste bad."
    ],
    [
     "הראיות כמעט לא הותירו מקום לספק.",
     "ha-re'ayot kim'at lo hotiru makom le-safek — The evidence left little room for doubt."
    ],
    [
     "גאות אדומה נגרמת על ידי ריכוז גבוה מהרגיל של Karenia brevis, אורגניזם ימי חד-תאי טבעי.",
     "ge'ut aduma nigremet al yedei rikuz gavoha me-ha-ragil shel karenia brevis, organizm yami khad-ta'i tiv'i — Red tide is caused by a higher than normal concentration of Karenia brevis, a naturally-occurring single-celled marine organism."
    ],
    [
     "נתונים נוירוביולוגיים מספקים ראיות פיזיות לגישה תאורטית לחקר ההכרה.",
     "netunim neyrobiyologiyim mesapkim re'ayot fiziyot le-gisha te'oretit le-kheker ha-hakara — Neurobiological data provide physical evidence for a theoretical approach to the investigation of cognition."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew, with the verbal noun חקר: “Tom devoted his life to the study of this phenomenon.”",
     [
      "תום הקדיש את חייו לחקר התופעה הזאת."
     ]
    ],
    [
     "Say in academic Hebrew: “She is basing her research on the results of the survey.”",
     [
      "היא מבססת את מחקרה על תוצאות הסקר."
     ]
    ],
    [
     "Say in Hebrew: “The evidence left little room for doubt.”",
     [
      "הראיות כמעט לא הותירו מקום לספק."
     ]
    ],
    [
     "Say in Hebrew, with a verbal noun after ב-: “I spent the whole day reading that novel.”",
     [
      "ביליתי את כל היום בקריאת הרומן ההוא."
     ]
    ],
    [
     "Say in Hebrew: “Other scientists are debating his theory about the disappearance of dinosaurs.”",
     [
      "מדענים אחרים מתווכחים על התאוריה שלו לגבי הכחדת הדינוזאורים."
     ]
    ]
   ],
   "mistake": [
    "היא מבססת את מחקרה על התוצאות הסקר.",
    "היא מבססת את מחקרה על תוצאות הסקר.",
    "In a construct chain the definite article ה- goes on the last noun only: תוצאות הסקר “the results of the survey”, as in שיעורי הבית and בית הספר."
   ]
  },
  "dialogue": {
   "title": "Two researchers",
   "lines": [
    [
     "A",
     "על מה את מבססת את המחקר?",
     "al ma at mevaseset et ha-mekhkar? — What are you basing the research on?"
    ],
    [
     "B",
     "על תוצאות הסקר.",
     "al totsa'ot ha-seker — On the results of the survey."
    ],
    [
     "A",
     "מה המדענים אומרים?",
     "ma ha-mad'anim omrim? — What do the scientists say?"
    ],
    [
     "B",
     "המדענים הגיעו למסקנה שחומצות ביין נותנות לו טעם רע.",
     "ha-mad'anim higi'u la-maskana she-khumtsot ba-yayin notnot lo ta'am ra — The scientists concluded that acids in wine make it taste bad."
    ],
    [
     "A",
     "אילו ידענו מה אנחנו עושים, זה לא היה נקרא מחקר, נכון?",
     "ilu yada'nu ma anakhnu osim, ze lo haya nikra mekhkar, nakhon? — If we knew what we were doing, it wouldn't be called research, would it?"
    ],
    [
     "B",
     "הראיות כמעט לא הותירו מקום לספק.",
     "ha-re'ayot kim'at lo hotiru makom le-safek — The evidence left little room for doubt."
    ]
   ],
   "qs": [
    {
     "q": "What is B's research based on?",
     "a": [
      "The results of the survey",
      "the survey results"
     ]
    },
    {
     "q": "What did the scientists conclude?",
     "a": [
      "That acids in wine make it taste bad",
      "acids make wine taste bad"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "אתגר לא קטן: understatement and double negation",
  "goal": "Use and interpret understatement (לא קטן, לא רע, לא רב, לא מעט, לא פחות) and emphatic double negatives such as אין איש שאינו.",
  "can": [
   "Praise or warn through litotes: אתגר לא קטן, רושם לא רע, לפני זמן לא רב",
   "Strengthen or compare with לא רע בכלל and לא פחות … מ-",
   "Make general claims with double negatives: אין איש שאינו, איש אינו … עד שאינו"
  ],
  "words": [
   [
    "אתגר",
    "challenge",
    "n",
    "etgar"
   ],
   [
    "לא קטן",
    "considerable (literally “not small”)",
    "phrase",
    "lo katan"
   ],
   [
    "לא רב",
    "not much, not long",
    "phrase",
    "lo rav"
   ],
   [
    "לא מעט",
    "quite a lot (literally “not a little”)",
    "phrase",
    "lo me'at"
   ],
   [
    "רושם",
    "impression",
    "n",
    "roshem"
   ],
   [
    "בכלל",
    "at all",
    "adv",
    "bikhlal"
   ],
   [
    "למעשה",
    "actually, in fact",
    "adv",
    "le-ma'ase"
   ],
   [
    "אין איש",
    "there is no one",
    "phrase",
    "ein ish"
   ],
   [
    "שאינו",
    "who is not, that does not",
    "particle",
    "she-eino"
   ],
   [
    "זקן",
    "old",
    "adj",
    "zaken"
   ],
   [
    "כמעט",
    "almost",
    "adv",
    "kim'at"
   ],
   [
    "מקובל",
    "acceptable",
    "adj",
    "mekubal"
   ],
   [
    "לא פחות",
    "no less",
    "phrase",
    "lo pakhot"
   ],
   [
    "מסוגל",
    "able, capable",
    "adj",
    "mesugal"
   ]
  ],
  "grammar": {
   "title": "Litotes and emphatic double negation",
   "summary": "Hebrew often praises or warns by denying the opposite: הבעיה הזאת היא אתגר לא קטן (ha-be'aya ha-zot hi etgar lo katan) “This problem is a real challenge”.",
   "body": [
    "Litotes denies the opposite adjective. Because adjectives follow their noun, **לא** sits between noun and adjective: **אתגר לא קטן** “a real challenge”, **עשית רושם לא רע** “You've made quite an impression”, **לפני זמן לא רב** “recently” (in **אני יודעת שיצאת לגימלאות לפני זמן לא רב** “I know you recently retired”), **לא מעט זמן** “quite a while”. The English glosses show what the understatement really means: a positive or a large quantity.",
    "**בכלל** after a litotes makes it firmer: **למעשה, הרעיון הזה לא רע בכלל** “This idea is actually pretty good”. **לא פחות … מ-** praises two people at once by denying a difference: **היא לא פחות יפה מאמה** “She is no less beautiful than her mother”.",
    "Rhetorical double negation makes a sweeping positive claim. **אין איש שאינו** + present means “there is no one who does not”, i.e. everyone: **אין איש שאינו כמה לשלום עולמי** “There is no one that does not long for world peace”. The proverb-like **איש אינו זקן מדי עד שאינו יכול ללמוד** “No man is so old he cannot learn” uses the formal present negative **אינו** twice.",
    "Understatement also softens criticism. **זה לא מקובל** “That's not acceptable” is a restrained, formal objection, and **כמעט שאינו** means “hardly”: **זה כמעט שאינו קורה** “That rarely happens”, **תום כמעט שאינו מסוגל ללכת** “Tom is almost unable to walk”."
   ],
   "ex": [
    [
     "הבעיה הזאת היא אתגר לא קטן.",
     "ha-be'aya ha-zot hi etgar lo katan — This problem is a real challenge."
    ],
    [
     "עשית רושם לא רע.",
     "asita roshem lo ra — You've made quite an impression."
    ],
    [
     "אני יודעת שיצאת לגימלאות לפני זמן לא רב.",
     "ani yoda'at she-yatsata le-gimla'ot lifnei zman lo rav — I know you recently retired."
    ],
    [
     "אין איש שאינו כמה לשלום עולמי.",
     "ein ish she-eino kame le-shalom olami — There is no one that does not long for world peace."
    ],
    [
     "איש אינו זקן מדי עד שאינו יכול ללמוד.",
     "ish eino zaken midai ad she-eino yakhol lilmod — No man is so old he cannot learn."
    ],
    [
     "היא לא פחות יפה מאמה.",
     "hi lo pakhot yafa me-ima — She is no less beautiful than her mother."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew with understatement (“not small”): “This problem is a real challenge.”",
     [
      "הבעיה הזאת היא אתגר לא קטן."
     ]
    ],
    [
     "Say in Hebrew, with לא רע בכלל: “This idea is actually pretty good.”",
     [
      "למעשה, הרעיון הזה לא רע בכלל."
     ]
    ],
    [
     "Say in Hebrew, with a double negative: “There is no one that does not long for world peace.”",
     [
      "אין איש שאינו כמה לשלום עולמי."
     ]
    ],
    [
     "Object formally in Hebrew: “That's not acceptable.”",
     [
      "זה לא מקובל."
     ]
    ],
    [
     "Say in Hebrew, with כמעט שאינו: “That rarely happens.”",
     [
      "זה כמעט שאינו קורה."
     ]
    ],
    [
     "Say in Hebrew, with לא מעט: “He's already been in the toilet for quite a while.”",
     [
      "הוא נמצא בשירותים כבר לא מעט זמן."
     ]
    ]
   ],
   "mistake": [
    "הבעיה הזאת היא אתגר קטן.",
    "הבעיה הזאת היא אתגר לא קטן.",
    "To say “a real challenge” the understatement needs לא: אתגר קטן means “a small challenge”, the opposite of the intended praise or warning."
   ]
  },
  "dialogue": {
   "title": "After retirement",
   "lines": [
    [
     "A",
     "אני יודעת שיצאת לגימלאות לפני זמן לא רב.",
     "ani yoda'at she-yatsata le-gimla'ot lifnei zman lo rav — I know you recently retired."
    ],
    [
     "B",
     "נכון. איש אינו זקן מדי עד שאינו יכול ללמוד.",
     "nakhon. ish eino zaken midai ad she-eino yakhol lilmod — Right. No man is so old he cannot learn."
    ],
    [
     "A",
     "אתה לומד שפה זרה?",
     "ata lomed safa zara? — Are you learning a foreign language?"
    ],
    [
     "B",
     "כן. זה אתגר לא קטן.",
     "ken. ze etgar lo katan — Yes. It's quite a challenge."
    ],
    [
     "A",
     "למעשה, הרעיון הזה לא רע בכלל.",
     "le-ma'ase, ha-ra'ayon ha-ze lo ra bikhlal — This idea is actually pretty good."
    ],
    [
     "B",
     "אף על פי כן, אני גאה באופן קיצוני.",
     "af al pi khen, ani ge'e be-ofen kitsoni — Nevertheless, I'm extremely proud."
    ]
   ],
   "qs": [
    {
     "q": "What did B do recently?",
     "a": [
      "Retired",
      "He retired"
     ]
    },
    {
     "q": "How does B describe learning a foreign language?",
     "a": [
      "Quite a challenge",
      "a real challenge"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short speech (80–150 words) for a colleague's retirement. Praise them through understatement rather than superlatives, and include one general truth phrased as a double negative.",
   "sub": "A good answer uses at least two litotes (לא קטן, לא רע, לא רב, לא מעט), one double negative with אין … שאינו or אינו … עד שאינו, and lets the understatement carry the praise.",
   "use": [
    "אתגר",
    "רושם",
    "זקן"
   ],
   "model": [
    "אורי היקר, חברים יקרים, ביקשו ממני לדבר בקצרה, וזה אתגר לא קטן כשמדובר באדם שעבד כאן שלושים שנה. אני זוכרת את היום הראשון שלי במשרד. לא ידעתי דבר, ואתה ישבת לידי עד הערב והסברת הכול מההתחלה. כבר אז עשית עליי רושם לא רע. מאז למדתי ממך לא מעט: להקשיב לפני שעונים, להודות בטעות ולצאת להפסקת קפה בזמן. גם הלקוחות, יש לומר, לא התלוננו על כך שענית להם תמיד בסבלנות. אומרים שאתה יוצא לגמלאות כדי לנוח, ואני מרשה לעצמי לפקפק בכך. שמעתי שכבר נרשמת לקורס באיטלקית, ובצדק: אין אדם זקן כל כך שאינו יכול ללמוד דבר חדש. המשרד ימשיך לעבוד גם בלעדיך, אבל יהיה כאן קצת פחות נעים. ואם תבוא לבקר מדי פעם, לא נצטער. תודה, אורי, ובהצלחה.",
    "The model praises through litotes (לא קטן, לא רע, לא מעט, לא נצטער), states a general truth with a double negative (אין אדם… שאינו), and never uses a superlative."
   ]
  }
 }
]);
