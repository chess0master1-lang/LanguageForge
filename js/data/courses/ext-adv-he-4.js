import { advBlock } from './_adv.js';

// Hebrew (Modern) B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HE_4 = advBlock('he', 43, [
 {
  "level": "A1",
  "title": "הבית הגדול: describing things",
  "goal": "Describe things and places with colours and sizes.",
  "can": [
   "Put the adjective after the noun: כובע אדום",
   "Match the adjective to the noun: חתול שחור, מכונית שחורה",
   "Say “the black car” with ה- twice: המכונית השחורה"
  ],
  "words": [
   [
    "גדול",
    "big",
    "adj",
    "gadol"
   ],
   [
    "קטן",
    "small",
    "adj",
    "katán"
   ],
   [
    "חדש",
    "new",
    "adj",
    "khadash"
   ],
   [
    "בית ישן",
    "an old house",
    "phrase",
    "bayit yashan"
   ],
   [
    "יפה",
    "beautiful, nice",
    "adj",
    "yafé"
   ],
   [
    "אדום",
    "red",
    "adj",
    "adom"
   ],
   [
    "כחולה",
    "blue (feminine; masculine כחול, kakhol)",
    "adj",
    "kekhula"
   ],
   [
    "לבן",
    "white",
    "adj",
    "laván"
   ],
   [
    "שחור",
    "black",
    "adj",
    "shakhor"
   ],
   [
    "עיר",
    "city (feminine)",
    "n",
    "ir"
   ],
   [
    "תפוח",
    "apple",
    "n",
    "tapúakh"
   ],
   [
    "חתול",
    "cat",
    "n",
    "khatul"
   ],
   [
    "משפחה",
    "family",
    "n",
    "mishpakha"
   ],
   [
    "שולחן",
    "table",
    "n",
    "shulkhán"
   ]
  ],
  "grammar": {
   "title": "Adjectives after the noun",
   "summary": "The adjective follows the noun and matches its gender: כובע אדום means “a red hat”.",
   "body": [
    "In Hebrew the adjective comes **after** the noun: **כובע אדום** (kova adom) is “a red hat”, literally “hat red”. See the example *ראיתי אדם עם כובע אדום*.",
    "A feminine noun takes a feminine adjective, usually with **-ה** at the end: **גדול → גדולה**, **שחור → שחורה**, **כחול → כחולה**. The word עיר (city) is feminine, so a big city is **עיר גדולה**, as in *בוסטון עיר גדולה?*",
    "To say “the black car”, put **ה-** on both words: **המכונית השחורה**, as in *הוא התחבא מאחורי המכונית השחורה*.",
    "With **ה-** on the noun only, you have a whole sentence: **התפוח אדום** means “The apple **is** red.” Hebrew needs no word for “is” here."
   ],
   "ex": [
    [
     "התפוח אדום.",
     "ha-tapuakh adom — The apple is red."
    ],
    [
     "המכונית כחולה.",
     "ha-mekhonit kekhula — The car is blue."
    ],
    [
     "ראיתי אדם עם כובע אדום.",
     "ra'iti adam im kova adom — I saw a man with a red hat."
    ],
    [
     "בוסטון עיר גדולה?",
     "boston ir gdola? — Is Boston a big city?"
    ],
    [
     "הוא התחבא מאחורי המכונית השחורה.",
     "hu hitkhabe me'akhorei ha-mekhonit ha-shkhora — He hid behind the black car."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: The apple is red.",
     [
      "התפוח אדום."
     ]
    ],
    [
     "Say in Hebrew: The car is blue.",
     [
      "המכונית כחולה."
     ]
    ],
    [
     "Say in Hebrew: a red hat",
     [
      "כובע אדום"
     ]
    ],
    [
     "Say in Hebrew: a big city",
     [
      "עיר גדולה"
     ]
    ],
    [
     "Say in Hebrew: the black car",
     [
      "המכונית השחורה"
     ]
    ],
    [
     "Say in Hebrew: Is Boston a big city?",
     [
      "בוסטון עיר גדולה?",
      "האם בוסטון עיר גדולה?"
     ]
    ]
   ],
   "mistake": [
    "מכונית השחורה",
    "המכונית השחורה",
    "In “the black car” both the noun and the adjective take ה-."
   ]
  },
  "dialogue": {
   "title": "הבית שלך?",
   "lines": [
    [
     "A",
     "זה הבית שלך?",
     "ze ha-bayit shelakh? — Is this your house? (to a woman)"
    ],
    [
     "B",
     "כן, זה הבית שלי. הוא קטן ויפה.",
     "ken, ze ha-bayit sheli. hu katan ve-yafe — Yes, this is my house. It's small and beautiful."
    ],
    [
     "A",
     "המכונית הכחולה שלך?",
     "ha-mekhonit ha-kekhula shelakh? — Is the blue car yours?"
    ],
    [
     "B",
     "לא, היא של אבא שלי.",
     "lo, hi shel aba sheli — No, it's my father's."
    ],
    [
     "A",
     "ושל מי החתול השחור?",
     "ve-shel mi ha-khatul ha-shakhor? — And whose is the black cat?"
    ],
    [
     "B",
     "החתול השחור שלי.",
     "ha-khatul ha-shakhor sheli — The black cat is mine."
    ],
    [
     "A",
     "איזה חתול יפה!",
     "eize khatul yafe! — What a beautiful cat!"
    ]
   ],
   "qs": [
    {
     "q": "What is the house like?",
     "a": [
      "small and beautiful",
      "small",
      "small and nice"
     ]
    },
    {
     "q": "Whose is the blue car?",
     "a": [
      "her father's",
      "the father's",
      "dad's"
     ]
    }
   ]
  },
  "text": {
   "title": "הבית שלנו",
   "kind": "Story",
   "paras": [
    [
     "יש לי משפחה גדולה. אנחנו גרים בעיר קטנה. הבית שלנו ישן, אבל הוא יפה.",
     "yesh li mishpakha gdola. anakhnu garim be-ir ktana. ha-bayit shelanu yashan, aval hu yafe — I have a big family. We live in a small city. Our house is old, but it is beautiful."
    ],
    [
     "החדר שלי קטן. יש לי שולחן לבן. על השולחן יש תפוח אדום.",
     "ha-kheder sheli katan. yesh li shulkhan lavan. al ha-shulkhan yesh tapuakh adom — My room is small. I have a white table. On the table there is a red apple."
    ],
    [
     "יש לנו מכונית חדשה. המכונית כחולה. יש לנו גם חתול שחור.",
     "yesh lanu mekhonit khadasha. ha-mekhonit kekhula. yesh lanu gam khatul shakhor — We have a new car. The car is blue. We also have a black cat."
    ]
   ],
   "qs": [
    {
     "q": "What is on the table?",
     "a": [
      "a red apple",
      "an apple"
     ]
    },
    {
     "q": "What colour is the new car?",
     "a": [
      "blue"
     ]
    },
    {
     "q": "Is the house new or old?",
     "a": [
      "old"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and your things. Write 5–6 short sentences.",
   "sub": "Say what you have (יש לי) and describe at least three things with a size, age or colour.",
   "use": [
    "קטן",
    "חדש",
    "שחור"
   ],
   "model": [
    "הבית שלי קטן ויפה. יש לי חדר גדול. השולחן שלי חדש והוא לבן. יש לי חתול שחור. המכונית שלנו ישנה. אבא שלי אוהב את המכונית הישנה!",
    "Short sentences; each adjective follows its noun and matches it (מכונית ישנה), and ה- stands on both words in המכונית הישנה."
   ]
  }
 },
 {
  "level": "A2",
  "title": "מתחת לשולחן: where things are at home",
  "goal": "Say where things are in a room and describe a home.",
  "can": [
   "Say what is in the kitchen: יש חלב במקרר",
   "Use מתחת ל-, מאחורי, ליד, מול and בתוך",
   "Describe a house and its rooms"
  ],
  "words": [
   [
    "מטבח",
    "kitchen",
    "n",
    "mitbakh"
   ],
   [
    "במקרר",
    "in the refrigerator",
    "phrase",
    "ba-mekarer"
   ],
   [
    "מיטה",
    "bed",
    "n",
    "mitá"
   ],
   [
    "הספה",
    "the sofa",
    "n",
    "ha-sapa"
   ],
   [
    "ארון",
    "cupboard, closet",
    "n",
    "arón"
   ],
   [
    "קיר",
    "wall",
    "n",
    "kir"
   ],
   [
    "חלון",
    "window",
    "n",
    "khalon"
   ],
   [
    "תמונה",
    "picture",
    "n",
    "tmuná"
   ],
   [
    "גינה",
    "garden",
    "n",
    "gina"
   ],
   [
    "מתחת",
    "under (with ל-)",
    "prep",
    "mitakhat"
   ],
   [
    "מאחורי",
    "behind",
    "prep",
    "me'akhoréi"
   ],
   [
    "ליד הים",
    "by the sea",
    "phrase",
    "leyad ha-yam"
   ],
   [
    "מול",
    "opposite, facing",
    "prep",
    "mul"
   ],
   [
    "בתוך",
    "inside",
    "prep",
    "b'tókh"
   ]
  ],
  "grammar": {
   "title": "Place words: מתחת ל-, מאחורי, ליד, בתוך",
   "summary": "Place words come before the noun, and only מתחת needs ל-: מתחת לשולחן means “under the table”.",
   "body": [
    "The short words **ב-** (in) and **ל-** (to) join the noun. When they meet **ה-** (the), the ה disappears: “in **the** refrigerator” is **במקרר** (ba-mekarer), as in *יש חלב במקרר*.",
    "**מתחת** (under) is followed by **ל-**: **מתחת לשולחן**, **מתחת למיטה**. See *התחבאתי מתחת לשולחן*.",
    "**על** (on), **מאחורי** (behind), **ליד** (next to), **מול** (opposite) and **בתוך** (inside) stand alone, and the noun keeps its ה-: **על הקיר**, **מאחורי הקיר**, **ליד המיטה**, **בתוך התיק**."
   ],
   "ex": [
    [
     "יש חלב במקרר.",
     "yesh khalav ba-mekarer — There is milk in the refrigerator."
    ],
    [
     "התמונה על הקיר.",
     "ha-tmuna al ha-kir — The picture is on the wall."
    ],
    [
     "התחבאתי מתחת לשולחן.",
     "hitkhabeti mitakhat la-shulkhan — I hid under the table."
    ],
    [
     "מישהו עומד מאחורי הקיר.",
     "mishehu omed me'akhorei ha-kir — Someone is standing behind the wall."
    ],
    [
     "הכלב של טום ישן ליד המיטה של טום.",
     "ha-kelev shel tom yashen leyad ha-mita shel tom — Tom's dog sleeps next to Tom's bed."
    ],
    [
     "שימי את הכסף בתוך התיק.",
     "simi et ha-kesef betokh ha-tik — Put the money in the bag. (to a woman)"
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: There is milk in the refrigerator.",
     [
      "יש חלב במקרר.",
      "במקרר יש חלב."
     ]
    ],
    [
     "Say in Hebrew: The picture is on the wall.",
     [
      "התמונה על הקיר.",
      "התמונה נמצאת על הקיר."
     ]
    ],
    [
     "Say in Hebrew: I hid under the table.",
     [
      "התחבאתי מתחת לשולחן."
     ]
    ],
    [
     "Say in Hebrew: I hid under the bed.",
     [
      "התחבאתי מתחת למיטה."
     ]
    ],
    [
     "Say in Hebrew: Someone is standing behind the wall.",
     [
      "מישהו עומד מאחורי הקיר."
     ]
    ]
   ],
   "mistake": [
    "יש חלב בהמקרר.",
    "יש חלב במקרר.",
    "ב- and ה- melt together: ב + המקרר becomes במקרר (ba-mekarer)."
   ]
  },
  "dialogue": {
   "title": "איפה הכובע שלי?",
   "lines": [
    [
     "A",
     "איפה הכובע שלי?",
     "eifo ha-kova sheli? — Where is my hat?"
    ],
    [
     "B",
     "אולי הוא בארון.",
     "ulai hu ba-aron — Maybe it's in the closet."
    ],
    [
     "A",
     "לא, הוא לא בארון.",
     "lo, hu lo ba-aron — No, it isn't in the closet."
    ],
    [
     "B",
     "הוא מתחת למיטה?",
     "hu mitakhat la-mita? — Is it under the bed?"
    ],
    [
     "A",
     "לא. הוא גם לא ליד הספה.",
     "lo. hu gam lo leyad ha-sapa — No. It isn't next to the sofa either."
    ],
    [
     "B",
     "ומה יש מאחורי הספה?",
     "u-ma yesh me'akhorei ha-sapa? — And what is behind the sofa?"
    ],
    [
     "A",
     "הנה הכובע! והחתול בתוך הכובע.",
     "hine ha-kova! ve-ha-khatul betokh ha-kova — Here's the hat! And the cat is inside the hat."
    ]
   ],
   "qs": [
    {
     "q": "Where was the hat?",
     "a": [
      "behind the sofa"
     ]
    },
    {
     "q": "What was inside the hat?",
     "a": [
      "the cat",
      "a cat"
     ]
    }
   ]
  },
  "text": {
   "title": "בית חדש ליד הים",
   "kind": "Letter",
   "paras": [
    [
     "סוף סוף יש לנו בית חדש! הבית נמצא ליד הים. יש לנו גם גינה קטנה.",
     "sof sof yesh lanu bayit khadash! ha-bayit nimtsa leyad ha-yam. yesh lanu gam gina ktana — At last we have a new house! The house is by the sea. We also have a small garden."
    ],
    [
     "המטבח גדול, ויש בו חלון גדול. ליד המקרר יש שולחן, ועל הקיר יש תמונה של המשפחה.",
     "ha-mitbakh gadol, ve-yesh bo khalon gadol. leyad ha-mekarer yesh shulkhan, ve-al ha-kir yesh tmuna shel ha-mishpakha — The kitchen is big, and there is a big window in it. Next to the refrigerator there is a table, and on the wall there is a picture of the family."
    ],
    [
     "החדר שלי קטן, אבל אני אוהב אותו. המיטה נמצאת מול החלון, ואני רואה את הים בבוקר. הכלב שלי ישן מתחת למיטה.",
     "ha-kheder sheli katan, aval ani ohev oto. ha-mita nimtset mul ha-khalon, ve-ani ro'e et ha-yam ba-boker. ha-kelev sheli yashen mitakhat la-mita — My room is small, but I love it. The bed is opposite the window, and I see the sea in the morning. My dog sleeps under the bed."
    ]
   ],
   "qs": [
    {
     "q": "Where is the new house?",
     "a": [
      "by the sea",
      "next to the sea",
      "near the sea"
     ]
    },
    {
     "q": "What is on the kitchen wall?",
     "a": [
      "a picture of the family",
      "a family picture"
     ]
    },
    {
     "q": "Where does the dog sleep?",
     "a": [
      "under the bed"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "בוא נלך לסרט: invitations",
  "goal": "Invite someone, suggest a plan and accept.",
  "can": [
   "Suggest a plan with בוא / בואי / בואו + the “we” future: בואו נלך לסרט",
   "Accept gladly with אשמח + infinitive",
   "Write a short invitation to a party"
  ],
  "words": [
   [
    "מסיבה",
    "party",
    "n",
    "m'sibá"
   ],
   [
    "סרט",
    "film, movie",
    "n",
    "séret"
   ],
   [
    "קולנוע",
    "cinema",
    "n",
    "kolnóa'"
   ],
   [
    "יום הולדת",
    "birthday",
    "n",
    "yom huledet"
   ],
   [
    "הערב",
    "this evening",
    "adv",
    "haerev"
   ],
   [
    "יחד",
    "together",
    "adv",
    "yakhad"
   ],
   [
    "רעיון טוב",
    "a good idea",
    "phrase",
    "ra'ayon tov"
   ],
   [
    "מזמין",
    "invites (masculine)",
    "v",
    "mazmin"
   ],
   [
    "להצטרף",
    "to join",
    "v",
    "lehitstaref"
   ],
   [
    "לטייל",
    "to go for a walk, to travel",
    "v",
    "letayel"
   ],
   [
    "ניפגש",
    "we will meet",
    "v",
    "nipagesh"
   ],
   [
    "עוגה",
    "cake",
    "n",
    "ugá"
   ]
  ],
  "grammar": {
   "title": "Let’s: בוא + the “we” future",
   "summary": "“Let’s” is בוא, בואי or בואו plus a future verb that begins with נ-: בוא נלך means “let’s go”.",
   "body": [
    "To suggest something, say **בוא** to a man, **בואי** to a woman and **בואו** to a group. Then use the future form for “we”, which begins with **נ-**: **בוא נלך הביתה**, **בואו נלך לסרט**.",
    "Some “we” forms to learn whole: **נלך** (nelekh, we will go), **נאכל** (nokhal, we will eat), **נצא** (netse, we will go out), **ניפגש** (nipagesh, we will meet), **נתחיל** (natkhil, we will begin). The example *בוא ניפגש שוב בקרוב* ends a meeting in a friendly way.",
    "To accept, say **אשמח** (esmakh, “I will be glad”) and an infinitive: *אשמח להצטרף אליך*. The verb “invite” takes **את** for the person invited: *הזמנתי אותה ללכת לקולנוע*."
   ],
   "ex": [
    [
     "בוא נלך הביתה.",
     "bo nelekh ha-baita — Let's go home. (to a man)"
    ],
    [
     "בואו נלך לסרט.",
     "bo'u nelekh le-seret — Let's go to a movie. (to a group)"
    ],
    [
     "בוא ניפגש שוב בקרוב.",
     "bo nipagesh shuv be-karov — Let's get together again sometime soon."
    ],
    [
     "הזמנתי אותה ללכת לקולנוע.",
     "hizmanti ota lalekhet la-kolno'a — I invited her to go to the movies."
    ],
    [
     "אשמח להצטרף אליך.",
     "esmakh lehitstaref eleikha — I'd be happy to join you."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (to one man) Let's go home.",
     [
      "בוא נלך הביתה."
     ]
    ],
    [
     "Say in Hebrew (to a group) Let's go to a movie.",
     [
      "בואו נלך לסרט."
     ]
    ],
    [
     "Say in Hebrew (to one man) Let's eat out.",
     [
      "בוא נאכל בחוץ."
     ]
    ],
    [
     "Say in Hebrew (to a group) Let's begin!",
     [
      "בואו נתחיל!"
     ]
    ],
    [
     "Say in Hebrew: I'd be happy to join you.",
     [
      "אשמח להצטרף אליך."
     ]
    ],
    [
     "Say in Hebrew: I invited her to go to the movies.",
     [
      "הזמנתי אותה ללכת לקולנוע."
     ]
    ]
   ],
   "mistake": [
    "בוא ללכת הביתה.",
    "בוא נלך הביתה.",
    "After בוא meaning “let’s”, use the future “we” form, not the infinitive."
   ]
  },
  "dialogue": {
   "title": "מה עושים הערב?",
   "lines": [
    [
     "A",
     "יש לך זמן הערב?",
     "yesh lekha zman ha-erev? — Do you have time this evening? (to a man)"
    ],
    [
     "B",
     "כן. למה?",
     "ken. lama? — Yes. Why?"
    ],
    [
     "A",
     "בוא נלך לסרט.",
     "bo nelekh le-seret — Let's go to a movie."
    ],
    [
     "B",
     "רעיון טוב! איפה ניפגש?",
     "ra'ayon tov! eifo nipagesh? — Good idea! Where shall we meet?"
    ],
    [
     "A",
     "ליד הקולנוע, בשעה שמונה.",
     "leyad ha-kolno'a, be-sha'a shmone — By the cinema, at eight o'clock."
    ],
    [
     "B",
     "מה נעשה אחרי הסרט?",
     "ma na'ase akharei ha-seret? — What shall we do after the film?"
    ],
    [
     "A",
     "בוא נאכל בחוץ.",
     "bo nokhal ba-khuts — Let's eat out."
    ],
    [
     "B",
     "בסדר. אשמח!",
     "be-seder. esmakh! — All right. I'd be glad to!"
    ]
   ],
   "qs": [
    {
     "q": "Where will they meet?",
     "a": [
      "by the cinema",
      "at the cinema",
      "next to the cinema"
     ]
    },
    {
     "q": "What will they do after the film?",
     "a": [
      "eat out",
      "eat"
     ]
    }
   ]
  },
  "text": {
   "title": "הזמנה למסיבה",
   "kind": "Letter",
   "paras": [
    [
     "שלום דן! מחר יש לי יום הולדת, ואני עושה מסיבה בבית. אני מזמין אותך!",
     "shalom dan! makhar yesh li yom huledet, ve-ani ose mesiba ba-bayit. ani mazmin otkha! — Hello Dan! Tomorrow is my birthday, and I'm having a party at home. I'm inviting you!"
    ],
    [
     "המסיבה מתחילה בשעה שמונה בערב. בוא מוקדם, ונאכל עוגה יחד. אם אתה רוצה, תביא חבר.",
     "ha-mesiba matkhila be-sha'a shmone ba-erev. bo mukdam, ve-nokhal uga yakhad. im ata rotse, tavi khaver — The party starts at eight in the evening. Come early, and we'll eat cake together. If you want, bring a friend."
    ],
    [
     "אחרי המסיבה נצא לטייל ליד הים. אני מקווה שתבוא! תום",
     "akharei ha-mesiba netse letayel leyad ha-yam. ani mekave she-tavo! tom — After the party we'll go for a walk by the sea. I hope you'll come! Tom"
    ]
   ],
   "qs": [
    {
     "q": "Why is Tom having a party?",
     "a": [
      "it is his birthday",
      "his birthday",
      "birthday"
     ]
    },
    {
     "q": "When does the party start?",
     "a": [
      "at eight in the evening",
      "at eight",
      "8"
     ]
    },
    {
     "q": "What will they do after the party?",
     "a": [
      "go for a walk by the sea",
      "go for a walk",
      "walk by the sea"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "הבית שאני גר בו: clauses that keep a pronoun",
  "goal": "Describe people and places with relative clauses that need a preposition.",
  "can": [
   "Keep the preposition and add a pronoun: הבית שאני גר בו",
   "Start the clause with שבו or שבה: העיר שבה נולדתי",
   "Describe a person you trust: אדם שאפשר לסמוך עליו"
  ],
  "words": [
   [
    "שבו",
    "in which (masculine)",
    "conj",
    "she-bo"
   ],
   [
    "שבה",
    "in which (feminine)",
    "conj",
    "she-ba"
   ],
   [
    "אדם",
    "person",
    "n",
    "adam"
   ],
   [
    "מקום",
    "place",
    "n",
    "makóm"
   ],
   [
    "דירה",
    "apartment",
    "n",
    "dirá"
   ],
   [
    "מחיר",
    "price",
    "n",
    "mekhír"
   ],
   [
    "היחיד",
    "the only (one)",
    "adj",
    "ha-yakhid"
   ],
   [
    "לבטוח",
    "to trust (with ב-)",
    "v",
    "livto'akh"
   ],
   [
    "לסמוך",
    "to rely (with על)",
    "v",
    "lismokh"
   ],
   [
    "זקוק",
    "in need (with ל-)",
    "adj",
    "zakuk"
   ],
   [
    "מחכה",
    "waits (with ל-)",
    "v",
    "mekhake"
   ],
   [
    "נולדתי",
    "I was born",
    "v",
    "noladeti"
   ],
   [
    "התגוררתי",
    "I lived, resided",
    "v",
    "hitgorarti"
   ],
   [
    "בצעירותי",
    "in my youth",
    "adv",
    "bi-tse'iruti"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with בו, לו, עליו",
   "summary": "When the verb needs a preposition, the clause keeps it with a pronoun: הבית שאני גר בו means “the house I live in”.",
   "body": [
    "After **ש-**, a verb that needs a preposition keeps it, and the preposition takes a pronoun ending that points back to the noun. “Live **in**” is **גר ב-**, so “the house I live in” is **הבית שאני גר בו**, literally “the house that I live in it”.",
    "Learn each verb with its preposition: **לבטוח ב-** gives *אתה האדם היחיד שאני יכול לבטוח בו*; **מחכה ל-** gives *תום הוא זה שאני מחכה לו*; **לסמוך על** gives *אדם שאפשר לסמוך עליו*.",
    "The pronoun agrees with the **noun it points back to**. In *היא אדם שאפשר לסמוך עליו* the speaker talks about a woman, but the pronoun is masculine because **אדם** is masculine.",
    "In careful Hebrew the preposition and pronoun often move to the front: **הבית שבו התגוררתי** (בית is masculine), **העיר שבה נולדתי** (עיר is feminine). Both orders are correct."
   ],
   "ex": [
    [
     "הבית שאני גר בו כבר ישן.",
     "ha-bayit she-ani gar bo kvar yashan — The house that I live in is old."
    ],
    [
     "אתה האדם היחיד שאני יכול לבטוח בו.",
     "ata ha-adam ha-yakhid she-ani yakhol livto'akh bo — You're the only person I can trust."
    ],
    [
     "תום הוא זה שאני מחכה לו.",
     "tom hu ze she-ani mekhake lo — Tom is the one I'm waiting for."
    ],
    [
     "קח את מה שאתה זקוק לו.",
     "kakh et ma she-ata zakuk lo — Take what you need."
    ],
    [
     "היא אדם שאפשר לסמוך עליו.",
     "hi adam she-efshar lismokh alav — She is a person you can rely on."
    ],
    [
     "זה הבית שבו התגוררתי בצעירותי.",
     "ze ha-bayit she-bo hitgorarti bi-tse'iruti — This is the house I lived in when I was young."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (a man speaking, about his old house) The house that I live in is old.",
     [
      "הבית שאני גר בו כבר ישן.",
      "הבית שאני גר בו ישן.",
      "הבית שבו אני גר ישן.",
      "הבית שבו אני גר כבר ישן."
     ]
    ],
    [
     "Say in Hebrew (man to man) You're the only person I can trust.",
     [
      "אתה האדם היחיד שאני יכול לבטוח בו."
     ]
    ],
    [
     "Say in Hebrew (a man speaking, with מחכה) Tom is the one I'm waiting for.",
     [
      "תום הוא זה שאני מחכה לו."
     ]
    ],
    [
     "Say in Hebrew (to a man, with זקוק) Take what you need.",
     [
      "קח את מה שאתה זקוק לו."
     ]
    ],
    [
     "Say in Hebrew (with לסמוך) She is a person you can rely on.",
     [
      "היא אדם שאפשר לסמוך עליו."
     ]
    ]
   ],
   "mistake": [
    "הבית שאני גר כבר ישן.",
    "הבית שאני גר בו כבר ישן.",
    "גר needs ב-, and the clause must keep it: בו refers back to הבית."
   ]
  },
  "dialogue": {
   "title": "מצאת דירה?",
   "lines": [
    [
     "A",
     "מצאת דירה?",
     "matsata dira? — Have you found an apartment? (to a man)"
    ],
    [
     "B",
     "כן, מצאתי דירה יפה ליד הים.",
     "ken, matsati dira yafa leyad ha-yam — Yes, I found a nice apartment by the sea."
    ],
    [
     "A",
     "ומה המחיר?",
     "u-ma ha-mekhir? — And what is the price?"
    ],
    [
     "B",
     "זה נראה מחיר שאפשר לעמוד בו.",
     "ze nir'e mekhir she-efshar la'amod bo — That seems like an affordable price."
    ],
    [
     "A",
     "באיזה רחוב הדירה?",
     "be-eize rekhov ha-dira? — What street is the apartment on?"
    ],
    [
     "B",
     "ברחוב שבו התגוררתי בצעירותי.",
     "ba-rekhov she-bo hitgorarti bi-tse'iruti — On the street where I lived when I was young."
    ],
    [
     "A",
     "יש שם מישהו שאפשר לסמוך עליו?",
     "yesh sham mishehu she-efshar lismokh alav? — Is there someone there you can rely on?"
    ],
    [
     "B",
     "כן. אחותי גרה שם.",
     "ken. akhoti gara sham — Yes. My sister lives there."
    ]
   ],
   "qs": [
    {
     "q": "What does he say about the price?",
     "a": [
      "it is affordable",
      "affordable",
      "he can afford it"
     ]
    },
    {
     "q": "Why does he know the street?",
     "a": [
      "he lived there when he was young",
      "he lived there in his youth",
      "he used to live there"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about the place where you grew up and one person there who mattered to you.",
   "sub": "Use at least three relative clauses with a pronoun (בו, בה, עליו, לו) or with שבו / שבה, and say what has changed since then.",
   "use": [
    "שבה",
    "לסמוך",
    "זקוק"
   ],
   "model": [
    "העיר שבה נולדתי היא עיר קטנה ליד הים. הבית שבו התגוררתי בצעירותי כבר ישן, אבל אני אוהב אותו מאוד. ליד הבית הייתה גינה שבה שיחקתי עם החברים שלי כל יום. אמא שלי הייתה מורה, ואבא שלי עבד במשרד. האדם שאני זוכר היטב הוא הדוד שלי. הוא היה אדם שאפשר לסמוך עליו, והוא היה היחיד שסיפרתי לו הכל. היום אני גר בעיר אחרת. הדירה שאני גר בה חדשה ויפה, ויש לי כל מה שאני זקוק לו. אבל לפעמים אני חוזר לרחוב שבו גרתי, יושב ליד הים וחושב על הימים הטובים.",
    "Each pronoun agrees with its noun (העיר שבה, הבית שבו, הדירה שאני גר בה), and the text moves from then to now."
   ]
  }
 },
 {
  "level": "B2",
  "title": "הלוואי שהיית בא: wishes and regrets",
  "goal": "Express wishes about what is not so and regrets about what you did.",
  "can": [
   "Wish for something unreal with הלוואי ש- + היה + participle",
   "Say what someone should have done: היית צריך לקבל את ההצעה",
   "Express regret with חבל ש- and מתחרט על"
  ],
  "words": [
   [
    "הלוואי",
    "if only, I wish",
    "particle",
    "hal'váy"
   ],
   [
    "מתחרט",
    "regrets (with על)",
    "v",
    "mitkharet"
   ],
   [
    "חבל",
    "a pity, too bad",
    "adv",
    "khaval"
   ],
   [
    "חרטה",
    "regret, remorse",
    "n",
    "kharatá"
   ],
   [
    "הצעה",
    "offer, proposal",
    "n",
    "hatsa'á"
   ],
   [
    "הזדמנות",
    "opportunity",
    "n",
    "hizdamnút"
   ],
   [
    "לשקר",
    "to lie",
    "v",
    "leshaker"
   ],
   [
    "לוותר",
    "to give up (with על)",
    "v",
    "levater"
   ],
   [
    "להאמין",
    "to believe (with ל- or ב-)",
    "v",
    "leha'amin"
   ],
   [
    "לחסוך",
    "to save (money)",
    "v",
    "lakhsokh"
   ],
   [
    "בזבזתי",
    "I wasted",
    "v",
    "bizbazti"
   ],
   [
    "טעיתי",
    "I was wrong",
    "v",
    "ta'iti"
   ],
   [
    "חברה גדולה",
    "a big company",
    "phrase",
    "khevra gdola"
   ],
   [
    "עצות",
    "pieces of advice",
    "n",
    "etsot"
   ]
  ],
  "grammar": {
   "title": "Wishes with הלוואי and “should have” with היית צריך",
   "summary": "הלוואי ש- plus a past form expresses an unreal wish: הלוואי שהיה לי חבר כמוך means “I wish I had a friend like you”.",
   "body": [
    "**הלוואי ש-** introduces a wish. For something that is not so, or did not happen, use the past: **היה** and its forms, usually with a participle: *הלוואי שהיה לי חבר כמוך* (now), *הלוואי שהיית בא איתנו* (then). Only the context tells you whether the wish is about now or about the past.",
    "With a **future** verb the wish can still come true: *הלוואי שאוכל ללכת לקונצרט*.",
    "**היית צריך** + infinitive means “you should have”: *היית צריך לקבל את ההצעה שלהם*. Both verbs of “be” and “need” agree with the person, so a woman says *לא הייתי צריכה לשקר לתום*. Be careful: the same form can also mean plain “had to”, as in *הייתי צריך להשאר במיטה יומיים* (I had to stay in bed for two days).",
    "For regret, use **חבל ש-** with the past (*חבל שבזבזתי כל כך הרבה כסף*) or **מתחרט על** with a noun or **כך**: *הוא עתיד להתחרט על כך*."
   ],
   "ex": [
    [
     "הלוואי שהיה לי חבר כמוך.",
     "halevai she-haya li khaver kamokha — I wish I had a friend like you."
    ],
    [
     "הלוואי שהיית בא איתנו.",
     "halevai she-hayita ba itanu — I wish you had come with us."
    ],
    [
     "הלוואי שאוכל ללכת לקונצרט.",
     "halevai she-ukhal lalekhet la-kontsert — I wish I could go to the concert."
    ],
    [
     "היית צריך לקבל את ההצעה שלהם.",
     "hayita tsarikh lekabel et ha-hatsa'a shelahem — You should've taken their offer."
    ],
    [
     "לא הייתי צריכה לשקר לתום.",
     "lo hayiti tsrikha leshaker le-tom — I shouldn't have lied to Tom. (a woman speaking)"
    ],
    [
     "חבל שבזבזתי כל כך הרבה כסף.",
     "khaval she-bizbazti kol kakh harbe kesef — Too bad I wasted so much money."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (to a man) I wish I had a friend like you.",
     [
      "הלוואי שהיה לי חבר כמוך."
     ]
    ],
    [
     "Say in Hebrew (to a man) I wish you had come with us.",
     [
      "הלוואי שהיית בא איתנו.",
      "הלוואי שהיית בא אתנו."
     ]
    ],
    [
     "Say in Hebrew (to a man) You should have taken their offer.",
     [
      "היית צריך לקבל את ההצעה שלהם."
     ]
    ],
    [
     "Say in Hebrew (a woman speaking) I shouldn't have lied to Tom.",
     [
      "לא הייתי צריכה לשקר לתום."
     ]
    ],
    [
     "Say in Hebrew (with חבל) Too bad I wasted so much money.",
     [
      "חבל שבזבזתי כל כך הרבה כסף."
     ]
    ],
    [
     "Say in Hebrew: Tom should have known.",
     [
      "תום היה צריך לדעת."
     ]
    ]
   ],
   "mistake": [
    "הלוואי שאני נסיך.",
    "הלוואי שהייתי נסיך.",
    "An unreal wish needs the past form הייתי, not a present-tense clause."
   ]
  },
  "dialogue": {
   "title": "הזדמנות כזאת",
   "lines": [
    [
     "A",
     "קיבלת את התפקיד?",
     "kibalta et ha-tafkid? — Did you get the job? (to a man)"
    ],
    [
     "B",
     "הם הציעו לי תפקיד, אבל אמרתי לא.",
     "hem hetsi'u li tafkid, aval amarti lo — They offered me a job, but I said no."
    ],
    [
     "A",
     "היית צריך לקבל את ההצעה שלהם!",
     "hayita tsarikh lekabel et ha-hatsa'a shelahem! — You should've taken their offer!"
    ],
    [
     "B",
     "אני יודע שטעיתי.",
     "ani yode'a she-ta'iti — I know I was wrong."
    ],
    [
     "A",
     "אז למה עשית את זה?",
     "az lama asita et ze? — So why did you do it?"
    ],
    [
     "B",
     "פחדתי לעזוב את המשפחה. הלוואי שהייתי חושב על העתיד.",
     "pakhadeti la'azov et ha-mishpakha. halevai she-hayiti khoshev al ha-atid — I was afraid to leave the family. I wish I had thought about the future."
    ],
    [
     "A",
     "אל תדאג. תהיה לך עוד הזדמנות.",
     "al tid'ag. tihye lekha od hizdamnut — Don't worry. You'll have another opportunity."
    ]
   ],
   "qs": [
    {
     "q": "What did he do with the offer?",
     "a": [
      "he said no",
      "he refused it",
      "he turned it down"
     ]
    },
    {
     "q": "What does he wish he had done?",
     "a": [
      "thought about the future",
      "think about the future"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words about a decision you regret: what happened, what you should have done and what you want now.",
   "sub": "Use הלוואי ש- at least twice (once for the past, once for the future), היית/הייתי צריך + infinitive, and חבל ש- or מתחרט על.",
   "use": [
    "הלוואי",
    "מתחרט",
    "הזדמנות"
   ],
   "model": [
    "לפני שלוש שנים קיבלתי הצעה לעבוד בחברה גדולה בלונדון. המשכורת הייתה טובה והעבודה הייתה מעניינת, אבל פחדתי לעזוב את המשפחה ואת החברים שלי. אמרתי לא, והיום אני מתחרט על כך. אני מבין שטעיתי. הייתי צריך לחשוב על העתיד, ולא רק על הפחד. הייתי צריך גם לדבר עם אנשים שעבדו שם. הלוואי שמישהו היה אומר לי אז שהזדמנות כזאת לא חוזרת. חבל שלא שאלתי את אחותי, כי היא תמיד נותנת לי עצות טובות. אבל אני לא כועס על עצמי. מאז למדתי אנגלית והתחלתי לחסוך כסף. אם תהיה לי עוד הזדמנות, לא אוותר עליה. הלוואי שזה יקרה בקרוב! ולכל מי ששואל אותי מה לעשות, אני אומר: אל תפחד לנסות.",
    "Separates the unreal wish about the past (הלוואי שמישהו היה אומר) from the open wish about the future (הלוואי שזה יקרה)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "לא ייתכן! Deduction: ייתכן, עשוי, עלול, בטח",
  "goal": "Say how likely something is and draw conclusions from what you see.",
  "can": [
   "Choose עשוי for welcome and עלול for unwelcome possibilities",
   "Rule something out with לא ייתכן ש-",
   "Conclude with בטח, בוודאי and סביר להניח ש-"
  ],
  "words": [
   [
    "ייתכן",
    "it is possible (with ש-)",
    "adv",
    "yitakhen"
   ],
   [
    "לא ייתכן",
    "it cannot be (with ש-)",
    "phrase",
    "lo yitakhen"
   ],
   [
    "עשוי",
    "may, might (neutral or welcome)",
    "adj",
    "asúy"
   ],
   [
    "עלול",
    "may, might (something unwelcome)",
    "adj",
    "'alúl"
   ],
   [
    "סביר",
    "likely, reasonable",
    "adj",
    "savír"
   ],
   [
    "סביר להניח",
    "it's reasonable to assume",
    "phrase",
    "savir lehani'akh"
   ],
   [
    "בוודאי",
    "surely, certainly",
    "adv",
    "b'vadáy"
   ],
   [
    "קרוב לוודאי",
    "most probably",
    "phrase",
    "karov le-vadai"
   ],
   [
    "מן הסתם",
    "presumably, probably",
    "phrase",
    "min ha-stam"
   ],
   [
    "בכל רגע",
    "at any moment",
    "phrase",
    "be-khol rega"
   ],
   [
    "לפגוע",
    "to hurt, to hit (with ב-)",
    "v",
    "lifgo'a"
   ],
   [
    "מסוכן",
    "dangerous",
    "adj",
    "m'sukán"
   ],
   [
    "מלכודת",
    "trap",
    "n",
    "malkodet"
   ]
  ],
  "grammar": {
   "title": "Possibility and deduction: ייתכן, עשוי / עלול, בטח",
   "summary": "עלול warns and עשוי does not: טום עלול להגיע בכל רגע, “Tom may come at any time”, sounds like a worry.",
   "body": [
    "**ייתכן ש-** (also spelled **יתכן**) opens a full clause: *כן, יתכן שאתה צודק*. Its negative **לא ייתכן ש-** rules something out: *לא ייתכן שזה נכון*, “That cannot be true.”",
    "**עשוי** and **עלול** are followed by an infinitive and agree with the subject: **עלול, עלולה, עלולים**; **עשוי, עשויה, עשויים**. Careful Hebrew keeps **עלול** for something unwelcome (*את עלולה למצוא את עצמך בסכנה מוחשית*) and **עשוי** for something neutral or welcome (*הם עשויים לבוא*). In everyday speech you will hear עלול for both.",
    "To conclude from evidence, put **בטח** or **בוודאי** next to the verb: *זה בטח היה קשה*, “That must have been hard.” Hebrew uses no verb like “must” here.",
    "**סביר להניח ש-** is a careful “probably”: *סביר להניח שהוא ישן*. **קרוב לוודאי** is stronger: *קרוב לוודאי, הוא יבוא*."
   ],
   "ex": [
    [
     "כן, יתכן שאתה צודק.",
     "ken, yitakhen she-ata tsodek — Yeah, you could be right."
    ],
    [
     "לא ייתכן שזה נכון.",
     "lo yitakhen she-ze nakhon — That cannot be true."
    ],
    [
     "הם עשויים לבוא.",
     "hem asuyim lavo — They might come."
    ],
    [
     "טום עלול להגיע בכל רגע.",
     "tom alul lehagi'a be-khol rega — Tom may come at any time."
    ],
    [
     "זה בטח היה קשה.",
     "ze betakh haya kashe — That must've been hard."
    ],
    [
     "סביר להניח שהוא ישן.",
     "savir lehani'akh she-hu yashen — He's probably sleeping."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (with ייתכן) That cannot be true.",
     [
      "לא ייתכן שזה נכון.",
      "לא יתכן שזה נכון.",
      "לא ייתכן שזאת האמת.",
      "לא יתכן שזאת האמת."
     ]
    ],
    [
     "Say in Hebrew (you would like them to) They might come.",
     [
      "הם עשויים לבוא."
     ]
    ],
    [
     "Say in Hebrew (with בטח) That must have been hard.",
     [
      "זה בטח היה קשה."
     ]
    ],
    [
     "Say in Hebrew (with סביר) He's probably sleeping.",
     [
      "סביר להניח שהוא ישן.",
      "סביר שהוא ישן."
     ]
    ],
    [
     "Say in Hebrew (as a warning, to a woman) You might meet him.",
     [
      "את עלולה לפגוש בו.",
      "את עלולה לפגוש אותו."
     ]
    ],
    [
     "Say in Hebrew (with קרוב לוודאי) Most probably, he'll come.",
     [
      "קרוב לוודאי, הוא יבוא.",
      "קרוב לוודאי שהוא יבוא."
     ]
    ]
   ],
   "mistake": [
    "את עלול לפגוש בו.",
    "את עלולה לפגוש בו.",
    "עלול agrees with its subject, so a woman is עלולה."
   ]
  },
  "dialogue": {
   "title": "איפה תום?",
   "lines": [
    [
     "A",
     "תום עוד לא הגיע.",
     "tom od lo higi'a — Tom hasn't arrived yet."
    ],
    [
     "B",
     "סביר להניח שהוא ישן.",
     "savir lehani'akh she-hu yashen — He's probably sleeping."
    ],
    [
     "A",
     "לא ייתכן! הוא תמיד קם מוקדם.",
     "lo yitakhen! hu tamid kam mukdam — That can't be! He always gets up early."
    ],
    [
     "B",
     "אז הוא בוודאי בדרך.",
     "az hu be-vadai ba-derekh — Then he's surely on his way."
    ],
    [
     "A",
     "הכביש הזה מסוכן. הוא עלול לפגוע במישהו.",
     "ha-kvish ha-ze mesukan. hu alul lifgo'a be-mishehu — That road is dangerous. He might hit someone."
    ],
    [
     "B",
     "אל תדאג. הוא נוהג לאט.",
     "al tid'ag. hu noheg le'at — Don't worry. He drives slowly."
    ],
    [
     "A",
     "כן, יתכן שאתה צודק.",
     "ken, yitakhen she-ata tsodek — Yeah, you could be right."
    ]
   ],
   "qs": [
    {
     "q": "Why can't Tom be sleeping?",
     "a": [
      "he always gets up early",
      "he gets up early"
     ]
    },
    {
     "q": "What is A worried about?",
     "a": [
      "Tom might hit someone",
      "the road is dangerous",
      "a dangerous road"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "היא רוצה שתבוא: reporting requests and advice",
  "goal": "Report what people asked, advised, promised and wanted others to do.",
  "can": [
   "Use the right link after each verb: ביקש מ-, יעץ ל-, שכנע את",
   "Say “want someone to …” with ש- + future",
   "Make a report negative: לא + infinitive or שלא + future"
  ],
  "words": [
   [
    "ביקש",
    "asked for, requested",
    "v",
    "bikésh"
   ],
   [
    "יעץ",
    "advised (with ל-)",
    "v",
    "ya'áts"
   ],
   [
    "הבטיח",
    "promised (with ל-)",
    "v",
    "hivtíakh"
   ],
   [
    "הזהיר",
    "warned (with את)",
    "v",
    "hiz'hír"
   ],
   [
    "שכנע",
    "convinced (with את)",
    "v",
    "shikhnéa"
   ],
   [
    "מציע",
    "suggests, offers",
    "v",
    "matsi'a"
   ],
   [
    "דרש",
    "demanded",
    "v",
    "darásh"
   ],
   [
    "להתערב",
    "to interfere, intervene",
    "v",
    "lehit'arev"
   ],
   [
    "להפסיק",
    "to stop",
    "v",
    "lehafsik"
   ],
   [
    "לסלוח",
    "to forgive (with ל-)",
    "v",
    "lislo'akh"
   ],
   [
    "מכתב",
    "letter",
    "n",
    "mikhtav"
   ],
   [
    "לשיר",
    "to sing",
    "v",
    "lashir"
   ],
   [
    "בשקט",
    "quietly, in peace",
    "adv",
    "be-sheket"
   ]
  ],
  "grammar": {
   "title": "Requests, advice and wishes: infinitive or ש- + future",
   "summary": "“Want someone to do something” is רוצה ש- plus the future: היא לא רוצה שאתה תדע, “She doesn’t want you to know.”",
   "body": [
    "After **רוצה** with a second person, English uses an infinitive but Hebrew uses **ש- + future**: *היא לא רוצה שאתה תדע*. The future stays even when the main verb is past: *היא רצתה שהוא יגיד שהוא אוהב אותה*.",
    "Verbs of asking and advising allow an infinitive, and each has its own link: **ביקש מ-** (*תום ביקש ממרי לשיר חזק יותר*), **יעץ ל-** (*הוא יעץ לי ללכת לשם*), **שכנע את** and **הזהיר את**. In speech you will also hear **ביקש את** with the person; ביקש מ- is the careful form.",
    "ביקש can also take **ש- + future**: *ביקשתי ממנה שתשלח לנו את הספר*.",
    "To report “not to”, put **לא** before the infinitive (*הוא הבטיח לא לעשן*) or use **שלא** + future (*אני מציע שלא תדברו כל כך חזק*)."
   ],
   "ex": [
    [
     "היא לא רוצה שאתה תדע.",
     "hi lo rotsa she-ata teda — She doesn't want you to know."
    ],
    [
     "היא רצתה שהוא יגיד שהוא אוהב אותה.",
     "hi ratsta she-hu yagid she-hu ohev ota — She wanted him to say that he loved her."
    ],
    [
     "תום ביקש ממרי לשיר חזק יותר.",
     "tom bikesh mi-meri lashir khazak yoter — Tom asked Mary to sing louder."
    ],
    [
     "ביקשתי ממנה שתשלח לנו את הספר.",
     "bikashti mimena she-tishlakh lanu et ha-sefer — I asked her to send us the book."
    ],
    [
     "הוא יעץ לי ללכת לשם.",
     "hu ya'ats li lalekhet le-sham — He advised me to go there."
    ],
    [
     "הוא הבטיח לא לעשן.",
     "hu hivti'akh lo le'ashen — He promised not to smoke."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (to a man) She doesn't want you to know.",
     [
      "היא לא רוצה שאתה תדע.",
      "היא לא רוצה שתדע."
     ]
    ],
    [
     "Say in Hebrew: He advised me to go there.",
     [
      "הוא יעץ לי ללכת לשם."
     ]
    ],
    [
     "Say in Hebrew: He promised not to smoke.",
     [
      "הוא הבטיח לא לעשן.",
      "הוא הבטיח שלא לעשן."
     ]
    ],
    [
     "Say in Hebrew: I asked Tom not to interfere.",
     [
      "ביקשתי מתום לא להתערב.",
      "ביקשתי מתום שלא להתערב."
     ]
    ],
    [
     "Say in Hebrew: They asked us to leave them alone.",
     [
      "הם ביקשו מאתנו לעזוב אותם בשקט.",
      "הם ביקשו מאיתנו לעזוב אותם בשקט."
     ]
    ],
    [
     "Say in Hebrew: She wanted him to say that he loved her.",
     [
      "היא רצתה שהוא יגיד שהוא אוהב אותה."
     ]
    ]
   ],
   "mistake": [
    "היא רצתה אותו להגיד.",
    "היא רצתה שהוא יגיד.",
    "“Want someone to” needs ש- + future; the person is the subject of the second clause, not an object with את."
   ]
  },
  "dialogue": {
   "title": "מה אמר הרופא?",
   "lines": [
    [
     "A",
     "מה אמר הרופא?",
     "ma amar ha-rofe? — What did the doctor say?"
    ],
    [
     "B",
     "הוא יעץ לי לנוח.",
     "hu ya'ats li lanu'akh — He advised me to rest."
    ],
    [
     "A",
     "ומה עם הסיגריות?",
     "u-ma im ha-sigaryot? — And what about the cigarettes?"
    ],
    [
     "B",
     "הוא ביקש ממני להפסיק לעשן.",
     "hu bikesh mimeni lehafsik le'ashen — He asked me to stop smoking."
    ],
    [
     "A",
     "ומה אמרת לו?",
     "u-ma amarta lo? — And what did you tell him?"
    ],
    [
     "B",
     "הבטחתי לו לא לעשן.",
     "hivtakhti lo lo le'ashen — I promised him not to smoke."
    ],
    [
     "A",
     "אשתך בטח שמחה. היא תמיד רצתה שתפסיק.",
     "ishtekha betakh smekha. hi tamid ratsta she-tafsik — Your wife must be happy. She always wanted you to stop."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise?",
     "a": [
      "to rest",
      "rest"
     ]
    },
    {
     "q": "What did the man promise?",
     "a": [
      "not to smoke",
      "to stop smoking"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "בגלל או בזכות? Cause and effect",
  "goal": "Explain causes and results and show whether the cause was good or bad.",
  "can": [
   "Blame with בגלל and give credit with בזכות or הודות ל-",
   "Say what caused something with גרם ל-",
   "Use בשל and נובע מ- in writing"
  ],
  "words": [
   [
    "בגלל",
    "because of",
    "prep",
    "biglál"
   ],
   [
    "בזכות",
    "thanks to",
    "prep",
    "bizkhút"
   ],
   [
    "הודות",
    "thanks to (with ל-)",
    "prep",
    "hodot"
   ],
   [
    "בשל מחלתו",
    "due to his illness (written)",
    "phrase",
    "beshel makhalato"
   ],
   [
    "מרוב",
    "out of so much (joy, fear …)",
    "prep",
    "me-rov"
   ],
   [
    "גרם",
    "caused (with ל-)",
    "v",
    "garám"
   ],
   [
    "נובעות",
    "result, stem (feminine plural, with מ-)",
    "v",
    "nov'ot"
   ],
   [
    "ערפל",
    "fog",
    "n",
    "arafél"
   ],
   [
    "הטיסה",
    "the flight",
    "n",
    "ha-tisa"
   ],
   [
    "בוטלה",
    "was cancelled (feminine)",
    "v",
    "butla"
   ],
   [
    "פקק תנועה",
    "traffic jam",
    "n",
    "pkak tnu'a"
   ],
   [
    "מחלות",
    "diseases, illnesses",
    "n",
    "makhalot"
   ],
   [
    "עוני",
    "poverty",
    "n",
    "oni"
   ],
   [
    "נוסעים",
    "passengers, travellers",
    "n",
    "nos'im"
   ]
  ],
  "grammar": {
   "title": "Cause: בגלל, בזכות, בשל and גרם ל-",
   "summary": "בגלל gives a reason and בזכות gives credit: בזכות עזרתך, הצלחתי, “Thanks to your help, I was successful.”",
   "body": [
    "**בגלל** + noun gives a cause, often an unwelcome one: *הטיסה בוטלה בגלל ערפל סמיך*. Before a full clause, speech uses **בגלל ש-**; careful writing prefers **משום ש-** or **מפני ש-**.",
    "**בזכות** and **הודות ל-** give credit for something good: *בזכות עזרתך, הצלחתי*; *ניצלנו הודות לצלצול*. Using them for a bad result sounds ironic.",
    "**בשל** is the written “due to”: *הוא נעדר בשל מחלתו*.",
    "The verb **גרם ל-** takes the result with ל-: *התאונה גרמה לפקק תנועה*. With a person and an infinitive it means “make someone do”: *זה גרם לי לצחוק*. **נובע מ-** looks from the result back to the cause: *הרבה מחלות נובעות מעוני*."
   ],
   "ex": [
    [
     "הטיסה בוטלה בגלל ערפל סמיך.",
     "ha-tisa butla biglal arafel samikh — The flight was canceled because of the thick fog."
    ],
    [
     "בזכות עזרתך, הצלחתי.",
     "bi-zkhut ezratkha, hitslakhti — Thanks to your help, I was successful."
    ],
    [
     "הוא נעדר בשל מחלתו.",
     "hu ne'edar beshel makhalato — He is absent because of illness."
    ],
    [
     "התאונה גרמה לפקק תנועה.",
     "ha-te'una garma li-fkak tnu'a — The accident caused a traffic jam."
    ],
    [
     "זה גרם לי לצחוק.",
     "ze garam li litskhok — That made me laugh."
    ],
    [
     "הרבה מחלות נובעות מעוני.",
     "harbe makhalot nov'ot me-oni — Many diseases result from poverty."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: The flight was cancelled because of the thick fog.",
     [
      "הטיסה בוטלה בגלל ערפל סמיך."
     ]
    ],
    [
     "Say in Hebrew (with בזכות) Thanks to your help, I was successful.",
     [
      "בזכות עזרתך, הצלחתי.",
      "הצלחתי בזכות עזרתך."
     ]
    ],
    [
     "Say in Hebrew: The accident caused a traffic jam.",
     [
      "התאונה גרמה לפקק תנועה."
     ]
    ],
    [
     "Say in Hebrew (with גרם) That made me laugh.",
     [
      "זה גרם לי לצחוק."
     ]
    ],
    [
     "Say in Hebrew (with נובעות) Many diseases result from poverty.",
     [
      "הרבה מחלות נובעות מעוני.",
      "מחלות רבות נובעות מעוני."
     ]
    ]
   ],
   "mistake": [
    "התאונה גרמה את פקק תנועה.",
    "התאונה גרמה לפקק תנועה.",
    "גרם takes ל- before its result, not את."
   ]
  },
  "dialogue": {
   "title": "למה איחרת?",
   "lines": [
    [
     "A",
     "למה איחרת?",
     "lama ikharta? — Why were you late? (to a man)"
    ],
    [
     "B",
     "היה פקק תנועה בגלל תאונה.",
     "haya pkak tnu'a biglal te'una — There was a traffic jam because of an accident."
    ],
    [
     "A",
     "מה גרם לתאונה?",
     "ma garam la-te'una? — What caused the accident?"
    ],
    [
     "B",
     "כנראה הערפל.",
     "kanir'e ha-arafel — Probably the fog."
    ],
    [
     "A",
     "מישהו נפצע?",
     "mishehu niftsa? — Was anyone injured?"
    ],
    [
     "B",
     "לא, בזכות חגורת הבטיחות.",
     "lo, bi-zkhut khagorat ha-betikhut — No, thanks to the seat belt."
    ],
    [
     "A",
     "הפגישה בוטלה בשל מחלתו של המנהל.",
     "ha-pgisha butla beshel makhalato shel ha-menahel — The meeting was cancelled because of the manager's illness."
    ],
    [
     "B",
     "אז לא איחרתי!",
     "az lo ikharti! — So I wasn't late!"
    ]
   ],
   "qs": [
    {
     "q": "What probably caused the accident?",
     "a": [
      "the fog",
      "fog"
     ]
    },
    {
     "q": "Why was the meeting cancelled?",
     "a": [
      "the manager is ill",
      "the manager's illness",
      "the manager was sick"
     ]
    }
   ]
  },
  "text": {
   "title": "בוקר של ערפל",
   "kind": "Story",
   "paras": [
    [
     "הבוקר היה ערפל סמיך בעיר. בגלל הערפל בוטלה הטיסה ללונדון, והנוסעים נשארו בשדה התעופה.",
     "ha-boker haya arafel samikh ba-ir. biglal ha-arafel butla ha-tisa le-london, ve-ha-nos'im nish'aru bi-sde ha-te'ufa — This morning there was thick fog in the city. Because of the fog the flight to London was cancelled, and the passengers stayed at the airport."
    ],
    [
     "הערפל גרם גם לתאונה. התאונה גרמה לפקק תנועה, ואנשים רבים הגיעו מאוחר לעבודה. בזכות חגורת הבטיחות איש לא נפצע.",
     "ha-arafel garam gam le-te'una. ha-te'una garma li-fkak tnu'a, va-anashim rabim higi'u me'ukhar la-avoda. bi-zkhut khagorat ha-betikhut ish lo niftsa — The fog also caused an accident. The accident caused a traffic jam, and many people were late for work. Thanks to the seat belt, no one was injured."
    ],
    [
     "אחר הצהריים זרחה השמש, והמטוס יצא סוף סוף לדרך. אחד הנוסעים בכה מרוב שמחה. הודות לערפל הוא פגש בשדה התעופה חבר טוב, אחרי שנים רבות.",
     "akhar ha-tsohorayim zarkha ha-shemesh, ve-ha-matos yatsa sof sof la-derekh. ekhad ha-nos'im bakha me-rov simkha. hodot la-arafel hu pagash bi-sde ha-te'ufa khaver tov, akharei shanim rabot — In the afternoon the sun shone, and the plane finally set off. One of the passengers cried for joy. Thanks to the fog he had met a good friend at the airport, after many years."
    ]
   ],
   "qs": [
    {
     "q": "Why did the passengers stay at the airport?",
     "a": [
      "the flight was cancelled",
      "because of the fog",
      "the fog"
     ]
    },
    {
     "q": "What happened because of the accident?",
     "a": [
      "a traffic jam",
      "people were late for work",
      "there was a traffic jam"
     ]
    },
    {
     "q": "Why did one passenger cry for joy?",
     "a": [
      "he met a good friend",
      "he met an old friend",
      "he met a friend at the airport"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ברצוני, אבקש, אודה: formal letters and complaints",
  "goal": "Write a formal letter of complaint or request and keep it apart from informal speech.",
  "can": [
   "Open formally with ברצוני + infinitive instead of אני רוצה",
   "Make formal requests with אבקש, אודה על and אשמח אם",
   "Choose the formal or informal register to suit the person you address"
  ],
  "words": [
   [
    "ברצוני",
    "I would like, I wish (formal)",
    "phrase",
    "bi-rtsoni"
   ],
   [
    "אבקש",
    "I request (formal)",
    "v",
    "avakesh"
   ],
   [
    "אודה",
    "I would be grateful (with ל- and על)",
    "v",
    "ode"
   ],
   [
    "אשמח",
    "I would be glad",
    "v",
    "esmakh"
   ],
   [
    "לצערי",
    "unfortunately, to my regret",
    "adv",
    "le-tsa'ari"
   ],
   [
    "בהקדם",
    "soon, promptly",
    "adv",
    "b'hekdém"
   ],
   [
    "בהקדם האפשרי",
    "as soon as possible",
    "phrase",
    "ba-hekdem ha-efshari"
   ],
   [
    "מתנצל",
    "apologizes (with על)",
    "v",
    "mitnatsel"
   ],
   [
    "להתלונן",
    "to complain (with על)",
    "v",
    "lehitlonen"
   ],
   [
    "החזר כספי",
    "refund",
    "phrase",
    "hekhzer kaspi"
   ],
   [
    "פיצוי",
    "compensation",
    "n",
    "pitsui"
   ],
   [
    "תשובה",
    "answer, reply",
    "n",
    "tshuva"
   ],
   [
    "איחור",
    "delay, lateness",
    "n",
    "ikhur"
   ],
   [
    "מזוודה",
    "suitcase",
    "n",
    "mizvadá"
   ],
   [
    "המנהל",
    "the manager",
    "n",
    "ha-menahel"
   ]
  ],
  "grammar": {
   "title": "Formal register in letters: ברצוני, אבקש, אודה",
   "summary": "Formal letters replace אני רוצה with ברצוני: ברצוני להתחיל, “I would like to start.”",
   "body": [
    "**ברצוני** + infinitive (literally “in my will”) is the formal “I would like to”: *ברצוני להודות לך על מה שעשית היום*. To a friend you would simply say **אני רוצה**.",
    "Formal requests use the **first-person future** without אני: **אבקש** (I request), **אודה** (I would be grateful), **אשמח** (I would be glad). The usual closing line is *אודה על תשובה בהקדם האפשרי*. אשמח is also friendly: *אשמח אם תפתח חלון* suits a stranger as well as a colleague.",
    "**לצערי** softens bad news (*לצערי, החנות הייתה סגורה*). The formal apology is **מתנצל / מתנצלת על** + noun: *אני מאוד מתנצלת על האיחור*. Among friends, **סליחה** is enough.",
    "Hebrew has one “you” for friends and strangers, so politeness in a letter comes from these verbs, not from a special pronoun. **אבקש החזר כספי** is firm and polite; **תן לי את הכסף** in a letter is rude."
   ],
   "ex": [
    [
     "ברצוני להודות לך על מה שעשית היום.",
     "bi-rtsoni lehodot lekha al ma she-asita ha-yom — I want to thank you for what you did today."
    ],
    [
     "אודה על תשובה בהקדם האפשרי.",
     "ode al tshuva ba-hekdem ha-efshari — Thanks for responding as early as possible."
    ],
    [
     "אשמח אם תפתח חלון.",
     "esmakh im tiftakh khalon — I'd appreciate it if you would open a window."
    ],
    [
     "לצערי, החנות הייתה סגורה.",
     "le-tsa'ari, ha-khanut hayta sgura — Unfortunately the store was closed."
    ],
    [
     "אני מאוד מתנצלת על האיחור.",
     "ani me'od mitnatselet al ha-ikhur — I'm very sorry for being late. (a woman speaking)"
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (formal) I would like to start.",
     [
      "ברצוני להתחיל."
     ]
    ],
    [
     "Say in Hebrew (formal closing line) Thanks for responding as early as possible.",
     [
      "אודה על תשובה בהקדם האפשרי."
     ]
    ],
    [
     "Say in Hebrew (with לצערי) Unfortunately the store was closed.",
     [
      "לצערי, החנות הייתה סגורה."
     ]
    ],
    [
     "Say in Hebrew (formal, a woman speaking) I'm very sorry for being late.",
     [
      "אני מאוד מתנצלת על האיחור.",
      "אני מתנצלת מאוד על האיחור."
     ]
    ],
    [
     "Say in Hebrew (to a man, with אשמח) I'd appreciate it if you would open a window.",
     [
      "אשמח אם תפתח חלון."
     ]
    ]
   ],
   "mistake": [
    "לכבוד המנהל, תן לי את הכסף שלי.",
    "לכבוד המנהל, אבקש החזר כספי.",
    "A letter to a manager needs the formal register: אבקש + noun, not a bare command."
   ]
  },
  "dialogue": {
   "title": "המזוודה השבורה",
   "lines": [
    [
     "A",
     "שלום, גברתי. ברצוני להתלונן.",
     "shalom, gvirti. bi-rtsoni lehitlonen — Hello, madam. I would like to make a complaint."
    ],
    [
     "B",
     "כן, אדוני. מה קרה?",
     "ken, adoni. ma kara? — Yes, sir. What happened?"
    ],
    [
     "A",
     "קיבלתי את המזוודה שלי באיחור, והיא שבורה.",
     "kibalti et ha-mizvada sheli be-ikhur, ve-hi shvura — I got my suitcase late, and it is broken."
    ],
    [
     "B",
     "אני מאוד מתנצלת. יש לך קבלה?",
     "ani me'od mitnatselet. yesh lekha kabala? — I'm very sorry. Do you have a receipt?"
    ],
    [
     "A",
     "איבדתי את הקבלה. האם אוכל לקבל החזר כספי בכל זאת?",
     "ibadeti et ha-kabala. ha-im ukhal lekabel hekhzer kaspi be-khol zot? — I lost my receipt. Can I still get a refund?"
    ],
    [
     "B",
     "אבקש מהמנהל לטפל בזה.",
     "avakesh me-ha-menahel letapel be-ze — I'll ask the manager to take care of it."
    ],
    [
     "A",
     "תודה. אודה על תשובה בהקדם האפשרי.",
     "toda. ode al tshuva ba-hekdem ha-efshari — Thank you. I would be grateful for an answer as soon as possible."
    ]
   ],
   "qs": [
    {
     "q": "What is the complaint about?",
     "a": [
      "a suitcase",
      "a broken suitcase",
      "his suitcase"
     ]
    },
    {
     "q": "What has the man lost?",
     "a": [
      "the receipt",
      "his receipt"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal letter of complaint (120–150 words) to an airline about a late flight and a damaged suitcase.",
   "sub": "Say who you are, describe the events in order, ask for a refund and compensation with אבקש, and close with אודה על. Keep slang and bare commands out.",
   "use": [
    "ברצוני",
    "לצערי",
    "אודה"
   ],
   "model": [
    "לכבוד המנהל, שלום רב. שמי דן לוי, ובשבוע שעבר נסעתי עם משפחתי במטוס ללונדון. ברצוני להתלונן על השירות שקיבלנו. לצערי, הטיסה יצאה באיחור של חמש שעות, ואיש לא הסביר לנו מה קרה. כשהגענו ללונדון, ראיתי שהמזוודה שלי שבורה. פניתי מיד לאחת העובדות בשדה התעופה, אך היא אמרה לי שאין לה זמן לטפל בבעיה. ביקשתי לדבר עם המנהל, אבל הוא לא היה שם. אני מבין שדברים כאלה קורים, ואני יודע שלא תמיד אפשר למנוע איחור. אולם לדעתי, השירות היה צריך להיות טוב יותר. בנוסף לכך, המזוודה הייתה חדשה, ועכשיו אני צריך לקנות מזוודה אחרת. לפיכך, אבקש החזר כספי עבור המזוודה ופיצוי על האיחור. הקבלה נמצאת אצלי, ואשמח לשלוח אותה. אם יש צורך במידע נוסף, אני מוכן לענות על כל שאלה. אודה על תשובה בהקדם האפשרי. בכבוד רב, דן לוי",
    "Facts come first and in order; the requests use אבקש, אשמח and אודה, and אולם and לפיכך link the argument formally."
   ]
  },
  "situations": [
   {
    "prompt": "You write to the director of a museum, whom you have never met, to thank her for her help. Write the opening line of the letter.",
    "criteria": [
     "Uses ברצוני + infinitive rather than אני רוצה",
     "Names what you are thankful for with על"
    ],
    "model": [
     "ברצוני להודות לך על העזרה.",
     "bi-rtsoni lehodot lakh al ha-ezra — I would like to thank you for the help."
    ],
    "evidence": [
     "ברצוני להודות לך על מה שעשית היום.",
     "bi-rtsoni lehodot lekha al ma she-asita ha-yom — I want to thank you for what you did today."
    ]
   },
   {
    "prompt": "You arrive late at a meeting with clients you do not know well. Apologise formally to everyone.",
    "criteria": [
     "Uses מתנצל or מתנצלת, not just סליחה",
     "Adds על + the thing you are sorry for"
    ],
    "model": [
     "אני מאוד מתנצל על האיחור.",
     "ani me'od mitnatsel al ha-ikhur — I am very sorry for the delay. (a man speaking)"
    ],
    "evidence": [
     "אני מאוד מתנצלת על האיחור.",
     "ani me'od mitnatselet al ha-ikhur — I'm very sorry for being late. (a woman speaking)"
    ]
   },
   {
    "prompt": "You finish a letter to a government office and need an answer soon. Write the closing request.",
    "criteria": [
     "Uses the formal future אודה or אבקש",
     "Asks for a reply without a bare command",
     "Says that it is urgent with בהקדם"
    ],
    "model": [
     "אודה לך על תשובה בהקדם.",
     "ode lekha al tshuva be-hekdem — I would be grateful to you for a prompt reply."
    ],
    "evidence": [
     "אודה על תשובה בהקדם האפשרי.",
     "ode al tshuva ba-hekdem ha-efshari — Thanks for responding as early as possible."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "שם לב, הרים ידיים: verbs with fixed partners",
  "goal": "Use common fixed expressions made of a verb and a noun.",
  "can": [
   "Use שם לב ל-, קיבל החלטה and העמיד פנים with the right link",
   "Say what you like with מצא חן בעיני",
   "Describe failure and giving up with עלו בתוהו and הרים ידיים"
  ],
  "words": [
   [
    "שם לב",
    "noticed, paid attention (with ל-)",
    "phrase",
    "sam lev"
   ],
   [
    "קיבל החלטה",
    "made a decision",
    "phrase",
    "kibel hakhlata"
   ],
   [
    "העמיד פנים",
    "pretended (with ש-)",
    "phrase",
    "he'emid panim"
   ],
   [
    "הרים ידיים",
    "gave up",
    "phrase",
    "herim yadayim"
   ],
   [
    "מוצא חן",
    "is pleasing (with בעיני)",
    "phrase",
    "motse khen"
   ],
   [
    "בעיניי",
    "in my eyes, to me",
    "phrase",
    "be-einai"
   ],
   [
    "עלו בתוהו",
    "came to nothing (plural)",
    "phrase",
    "alu ba-tohu"
   ],
   [
    "עלה באש",
    "went up in flames",
    "phrase",
    "ala ba-esh"
   ],
   [
    "יצא לאור",
    "was published",
    "phrase",
    "yatsa la-or"
   ],
   [
    "פרץ בבכי",
    "burst into tears",
    "phrase",
    "parats be-vekhi"
   ],
   [
    "תשומת לב",
    "attention",
    "phrase",
    "tsumet lev"
   ],
   [
    "קור רוח",
    "calm, composure",
    "phrase",
    "kor ru'akh"
   ],
   [
    "ידיים שמאליות",
    "(two) left hands, clumsiness",
    "phrase",
    "yadayim smaliyot"
   ],
   [
    "מאמצים",
    "efforts",
    "n",
    "ma'amatsim"
   ],
   [
    "הרומן",
    "the novel",
    "n",
    "ha-roman"
   ]
  ],
  "grammar": {
   "title": "Fixed verb + noun expressions",
   "summary": "In fixed expressions the verb changes but the noun does not: איש לא שם לב אליו, “No one noticed him.”",
   "body": [
    "In expressions such as **שם לב**, **קיבל החלטה**, **הרים ידיים** and **העמיד פנים**, the verb takes tense and person, while the noun usually stands without ה-: *טום קיבל החלטה להיות מורה*, *תום עדיין לא מרים ידיים*. In the same way, a clumsy person says *יש לי שתי ידיים שמאליות*.",
    "The whole expression has its own link. **שם לב** takes **ל-** or **אל**: *איש לא שם לב אליו*. **העמיד פנים** is followed by **ש-**: *התלמידים העמידו פנים שאינם שומעים את המורה*.",
    "**מצא חן בעיני** turns the English sentence round: the thing liked is the subject, and the person is in **בעיני**: *השמלה החדשה מצאה חן בעיניה* is literally “The new dress found favour in her eyes.” The verb is feminine because שמלה is.",
    "Several expressions are built on **עלה** (go up): **עלה באש** (went up in flames, *הבית שלי עלה באש*) and **עלה בתוהו** (came to nothing, *כל המאמצים עלו בתוהו*). **פרץ ב-** (burst into) works the same way: *תום פרץ לפתע בבכי*."
   ],
   "ex": [
    [
     "איש לא שם לב אליו.",
     "ish lo sam lev elav — No one noticed him."
    ],
    [
     "טום קיבל החלטה להיות מורה.",
     "tom kibel hakhlata lihyot more — Tom made up his mind to become a teacher."
    ],
    [
     "התלמידים העמידו פנים שאינם שומעים את המורה.",
     "ha-talmidim he'emidu panim she-einam shom'im et ha-more — The pupils pretended not to hear the teacher."
    ],
    [
     "תום עדיין לא מרים ידיים.",
     "tom adayin lo merim yadayim — Tom isn't giving up yet."
    ],
    [
     "השמלה החדשה מצאה חן בעיניה.",
     "ha-simla ha-khadasha mats'a khen be-eineha — She liked the new dress."
    ],
    [
     "כל המאמצים עלו בתוהו.",
     "kol ha-ma'amatsim alu ba-tohu — All the efforts came to nothing."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (with איש) No one noticed him.",
     [
      "איש לא שם לב אליו."
     ]
    ],
    [
     "Say in Hebrew: Tom isn't giving up yet.",
     [
      "תום עדיין לא מרים ידיים.",
      "תום עוד לא מרים ידיים."
     ]
    ],
    [
     "Say in Hebrew (with החלטה) You made a good decision.",
     [
      "קיבלת החלטה טובה."
     ]
    ],
    [
     "Say in Hebrew (with חן) She liked the new dress.",
     [
      "השמלה החדשה מצאה חן בעיניה."
     ]
    ],
    [
     "Say in Hebrew (with אש) My house went up in flames.",
     [
      "הבית שלי עלה באש."
     ]
    ],
    [
     "Say in Hebrew (with פנים) He pretended not to see me.",
     [
      "הוא העמיד פנים שהוא לא רואה אותי.",
      "הוא העמיד פנים שאינו רואה אותי."
     ]
    ]
   ],
   "mistake": [
    "היא מצאה חן את השמלה.",
    "השמלה מצאה חן בעיניה.",
    "The thing liked is the subject; the person who likes it goes into בעיני."
   ]
  },
  "dialogue": {
   "title": "הרומן החדש",
   "lines": [
    [
     "A",
     "הרומן שלך כבר יצא לאור?",
     "ha-roman shelkha kvar yatsa la-or? — Has your novel been published yet? (to a man)"
    ],
    [
     "B",
     "עדיין לא. כל המאמצים עלו בתוהו.",
     "adayin lo. kol ha-ma'amatsim alu ba-tohu — Not yet. All the efforts came to nothing."
    ],
    [
     "A",
     "אז אתה מרים ידיים?",
     "az ata merim yadayim? — So you're giving up?"
    ],
    [
     "B",
     "אולי. איש לא שם לב אליו.",
     "ulai. ish lo sam lev elav — Maybe. No one noticed it."
    ],
    [
     "A",
     "אני קראתי אותו, והוא מוצא חן בעיניי.",
     "ani karati oto, ve-hu motse khen be-einai — I've read it, and I like it."
    ],
    [
     "B",
     "אתה לא מעמיד פנים?",
     "ata lo ma'amid panim? — You're not pretending?"
    ],
    [
     "A",
     "בכלל לא. קיבלתי החלטה: אני אעזור לך.",
     "bikhlal lo. kibalti hakhlata: ani a'azor lekha — Not at all. I've made a decision: I'll help you."
    ]
   ],
   "qs": [
    {
     "q": "Has the novel been published?",
     "a": [
      "no",
      "not yet"
     ]
    },
    {
     "q": "What has A decided?",
     "a": [
      "to help him",
      "to help",
      "he will help"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "על כך, דברים כאלה: pointing back in a text",
  "goal": "Link sentences smoothly by referring back to ideas instead of repeating them.",
  "can": [
   "Refer to a whole idea with בכך, לכך, על כך and מכך",
   "Use כזה, כזאת and כאלה after the noun",
   "Restate with כלומר, במילים אחרות and בקיצור"
  ],
  "words": [
   [
    "בכך",
    "in that, in this",
    "phrase",
    "be-khakh"
   ],
   [
    "לכך",
    "to that, for this",
    "phrase",
    "le-khakh"
   ],
   [
    "על כך",
    "about that",
    "phrase",
    "al kakh"
   ],
   [
    "מכך",
    "from that, by that",
    "phrase",
    "mi-kakh"
   ],
   [
    "כזה",
    "such, like this (masculine)",
    "adj",
    "kazé"
   ],
   [
    "כזאת",
    "such, like this (feminine)",
    "adj",
    "kazot"
   ],
   [
    "כאלה",
    "such, like these (plural)",
    "adj",
    "ka'ele"
   ],
   [
    "הללו",
    "these (formal)",
    "adj",
    "halalu"
   ],
   [
    "כלומר",
    "that is, meaning",
    "conj",
    "k'lomár"
   ],
   [
    "במילים אחרות",
    "in other words",
    "phrase",
    "be-milim akherot"
   ],
   [
    "בקיצור",
    "in short",
    "adv",
    "b'kitsúr"
   ],
   [
    "סיכון",
    "risk",
    "n",
    "sikún"
   ],
   [
    "נסיבות",
    "circumstances",
    "n",
    "nesibot"
   ],
   [
    "נחוצים",
    "needed, necessary (plural)",
    "adj",
    "nekhutsim"
   ],
   [
    "מפקפק",
    "doubts (with ב-)",
    "v",
    "mefakpek"
   ]
  ],
  "grammar": {
   "title": "Reference across sentences: על כך, כזה, הללו",
   "summary": "כך with a preposition points back to a whole idea: יש בכך סיכון, literally “there is a risk in that”.",
   "body": [
    "To refer to a whole idea rather than a thing, written Hebrew joins a preposition to **כך**: **בכך, לכך, מכך, על כך**. The verb decides which one: **להתחרט על** gives *הוא עתיד להתחרט על כך*, **לדאוג ל-** gives *אני אדאג לכך*. In speech you will hear **על זה** and **לזה** in the same places.",
    "**כזה** (such, like this) normally follows its noun and agrees with it: **דבר כזה**, **בצורה כזאת**, **דברים כאלה**, **נסיבות כאלה**: *אנשים טועים בנסיבות כאלה*. The noun takes no ה-.",
    "**הללו** is the formal “these”. Its noun **does** take ה-: *הדברים הללו לא נחוצים יותר*.",
    "To say the same thing again more clearly, use **כלומר** (*כלומר אתה יודע את התשובה?*), **במילים אחרות** (*במילים אחרות, הוא עצלן*) or, to close, **בקיצור** (*בקיצור, אני לא מסכים*)."
   ],
   "ex": [
    [
     "יש בכך סיכון.",
     "yesh be-khakh sikun — It's risky."
    ],
    [
     "הוא עתיד להתחרט על כך.",
     "hu atid lehitkharet al kakh — He's going to regret this."
    ],
    [
     "אנשים טועים בנסיבות כאלה.",
     "anashim to'im bi-nsibot ka'ele — People make mistakes in a situation like this."
    ],
    [
     "הדברים הללו לא נחוצים יותר.",
     "ha-dvarim halalu lo nekhutsim yoter — These things aren't needed anymore."
    ],
    [
     "כלומר אתה יודע את התשובה?",
     "klomar ata yode'a et ha-tshuva? — You mean to say that you know the answer?"
    ],
    [
     "בקיצור, אני לא מסכים.",
     "be-kitsur, ani lo maskim — To put it briefly, I do not agree."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (with סיכון) It's risky.",
     [
      "יש בכך סיכון."
     ]
    ],
    [
     "Say in Hebrew: Things like that happen.",
     [
      "דברים כאלה קורים."
     ]
    ],
    [
     "Say in Hebrew (to a group) Don't say things like that.",
     [
      "אל תגידו דברים כאלה."
     ]
    ],
    [
     "Say in Hebrew (with הללו) These things aren't needed anymore.",
     [
      "הדברים הללו לא נחוצים יותר."
     ]
    ],
    [
     "Say in Hebrew (a woman speaking, with מפקפקת) I don't doubt it.",
     [
      "אני לא מפקפקת בכך."
     ]
    ],
    [
     "Say in Hebrew (a man speaking) To put it briefly, I do not agree.",
     [
      "בקיצור, אני לא מסכים."
     ]
    ]
   ],
   "mistake": [
    "דברים כזה קורים.",
    "דברים כאלה קורים.",
    "כזה agrees with its noun, and the plural is כאלה."
   ]
  },
  "dialogue": {
   "title": "מי סיפר לך על כך?",
   "lines": [
    [
     "A",
     "שמעתי שאתה עוזב את העבודה.",
     "shamati she-ata ozev et ha-avoda — I heard that you're leaving your job."
    ],
    [
     "B",
     "מי סיפר לך על כך?",
     "mi siper lekha al kakh? — Who told you about that?"
    ],
    [
     "A",
     "כולם יודעים. כלומר, זה נכון?",
     "kulam yod'im. klomar, ze nakhon? — Everyone knows. So, you mean it's true?"
    ],
    [
     "B",
     "כן. הזדמנות כזאת לא חוזרת.",
     "ken. hizdamnut kazot lo khozeret — Yes. An opportunity like this doesn't come back."
    ],
    [
     "A",
     "יש בכך סיכון.",
     "yesh be-khakh sikun — It's risky."
    ],
    [
     "B",
     "אני לא מפקפק בכך, אבל אני לא מתחרט על כך.",
     "ani lo mefakpek be-khakh, aval ani lo mitkharet al kakh — I don't doubt it, but I don't regret it."
    ],
    [
     "A",
     "בקיצור, כבר קיבלת החלטה.",
     "be-kitsur, kvar kibalta hakhlata — In short, you've already made a decision."
    ]
   ],
   "qs": [
    {
     "q": "What has A heard?",
     "a": [
      "B is leaving his job",
      "he is leaving his job",
      "he is leaving work"
     ]
    },
    {
     "q": "Does B deny that there is a risk?",
     "a": [
      "no",
      "no, he agrees it is risky",
      "he agrees"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "עלה, ירד, פי שלושה: describing figures and trends",
  "goal": "Describe figures, changes and proportions precisely.",
  "can": [
   "Report a rise or fall with עלה, ירד and ב- for the amount",
   "Compare with פי שניים and פי שלושה",
   "Summarise with רוב, בממוצע and לאחרונה"
  ],
  "words": [
   [
    "פי שלושה",
    "three times as much",
    "phrase",
    "pi shlosha"
   ],
   [
    "פי שניים",
    "twice as much",
    "phrase",
    "pi shnayim"
   ],
   [
    "אחוזים",
    "percent (plural)",
    "n",
    "akhuzim"
   ],
   [
    "בממוצע",
    "on average",
    "adv",
    "bi-memutsa"
   ],
   [
    "לאחרונה",
    "lately, recently",
    "adv",
    "la'akharoná"
   ],
   [
    "בשנים האחרונות",
    "in recent years",
    "phrase",
    "ba-shanim ha-akharonot"
   ],
   [
    "רוב האנשים",
    "most people",
    "phrase",
    "rov ha-anashim"
   ],
   [
    "הטמפרטורה",
    "the temperature",
    "n",
    "ha-temperatura"
   ],
   [
    "הנפט",
    "the oil",
    "n",
    "ha-neft"
   ],
   [
    "משתכר",
    "earns",
    "v",
    "mistaker"
   ],
   [
    "גבוהים",
    "high (plural)",
    "adj",
    "gvohim"
   ],
   [
    "הנחה",
    "discount",
    "n",
    "hanakhá"
   ],
   [
    "לקוחות",
    "customers",
    "n",
    "lakokhot"
   ],
   [
    "רווחי",
    "profits of … (construct form)",
    "n",
    "rivkhei"
   ],
   [
    "תיירים",
    "tourists",
    "n",
    "tayarim"
   ]
  ],
  "grammar": {
   "title": "Figures and change: עלה ב-, פי, רוב",
   "summary": "עלה and ירד report a rise and a fall: מחיר הנפט ירד, “The price of oil went down.”",
   "body": [
    "**עלה** (rose) and **ירד** (fell) agree with the first noun of a chain, not the last. In *מספר תאונות הדרכים עלה בשנים האחרונות* the verb is masculine singular because of **מספר**, although תאונות is feminine plural. In *הטמפרטורה עלתה כל יום במשך שבוע* the subject is feminine.",
    "The **size** of the change takes **ב-**: a survey report says that the number of opponents **עלה ב-8 אחוזים**, rose **by** 8 per cent.",
    "**פי** + number means “times as much”, and the comparison takes **מ-**: *הוא משתכר פי שלושה ממני*. The numbers after פי have the masculine form: **פי שניים**, **פי שלושה**.",
    "**רוב** (most) is followed by a definite plural noun, and the verb is plural: **רוב האנשים**, as in *כך עושים את זה רוב האנשים*. **בממוצע** (on average) often opens the sentence: *בממוצע אני מבקר בקולנוע שלוש פעמים בשבוע*."
   ],
   "ex": [
    [
     "מספר תאונות הדרכים עלה בשנים האחרונות.",
     "mispar te'unot ha-drakhim ala ba-shanim ha-akharonot — The number of traffic accidents has increased in recent years."
    ],
    [
     "מחיר הנפט ירד.",
     "mekhir ha-neft yarad — The price of oil went down."
    ],
    [
     "הטמפרטורה עלתה כל יום במשך שבוע.",
     "ha-temperatura alta kol yom be-meshekh shavu'a — The temperature rose every day for a week."
    ],
    [
     "הוא משתכר פי שלושה ממני.",
     "hu mistaker pi shlosha mimeni — He earns three times as much as I do."
    ],
    [
     "בממוצע אני מבקר בקולנוע שלוש פעמים בשבוע.",
     "bi-memutsa ani mevaker ba-kolno'a shalosh pe'amim be-shavu'a — On average I go to the movies three times a week."
    ],
    [
     "כך עושים את זה רוב האנשים.",
     "kakh osim et ze rov ha-anashim — That's how most people do it."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: The price of oil went down.",
     [
      "מחיר הנפט ירד."
     ]
    ],
    [
     "Say in Hebrew: The number of traffic accidents has increased in recent years.",
     [
      "מספר תאונות הדרכים עלה בשנים האחרונות.",
      "בשנים האחרונות עלה מספר תאונות הדרכים."
     ]
    ],
    [
     "Say in Hebrew (with משתכר) He earns three times as much as I do.",
     [
      "הוא משתכר פי שלושה ממני."
     ]
    ],
    [
     "Say in Hebrew: The temperature rose every day for a week.",
     [
      "הטמפרטורה עלתה כל יום במשך שבוע.",
      "במשך שבוע עלתה הטמפרטורה כל יום."
     ]
    ],
    [
     "Say in Hebrew (with כך) That's how most people do it.",
     [
      "כך עושים את זה רוב האנשים.",
      "כך רוב האנשים עושים את זה."
     ]
    ]
   ],
   "mistake": [
    "מספר תאונות הדרכים עלו.",
    "מספר תאונות הדרכים עלה.",
    "The verb agrees with מספר (masculine singular), not with תאונות."
   ]
  },
  "dialogue": {
   "title": "ראית את הנתונים?",
   "lines": [
    [
     "A",
     "ראית את הנתונים?",
     "ra'ita et ha-netunim? — Have you seen the data? (to a man)"
    ],
    [
     "B",
     "כן. מספר תאונות הדרכים עלה בשנים האחרונות.",
     "ken. mispar te'unot ha-drakhim ala ba-shanim ha-akharonot — Yes. The number of traffic accidents has increased in recent years."
    ],
    [
     "A",
     "בכמה?",
     "be-khama? — By how much?"
    ],
    [
     "B",
     "בעשרה אחוזים.",
     "ba-asara akhuzim — By ten percent."
    ],
    [
     "A",
     "ומה עם המחירים?",
     "u-ma im ha-mekhirim? — And what about prices?"
    ],
    [
     "B",
     "מחיר הנפט ירד, אבל רוב המחירים עדיין גבוהים.",
     "mekhir ha-neft yarad, aval rov ha-mekhirim adayin gvohim — The price of oil went down, but most prices are still high."
    ],
    [
     "A",
     "ומה עם המשכורת שלך?",
     "u-ma im ha-maskoret shelkha? — And what about your salary?"
    ],
    [
     "B",
     "המנהל משתכר פי שלושה ממני!",
     "ha-menahel mistaker pi shlosha mimeni! — The manager earns three times as much as I do!"
    ]
   ],
   "qs": [
    {
     "q": "By how much did the accidents increase?",
     "a": [
      "ten percent",
      "by ten percent",
      "10%"
     ]
    },
    {
     "q": "Which price went down?",
     "a": [
      "oil",
      "the price of oil"
     ]
    }
   ]
  },
  "text": {
   "title": "חנות קטנה במספרים",
   "kind": "Story",
   "paras": [
    [
     "החנות של דן נמצאת ברחוב קטן ליד הים. לפני שנה עלו המחירים, ומספר הלקוחות ירד בעשרים אחוזים. דן היה מודאג מאוד.",
     "ha-khanut shel dan nimtset bi-rkhov katan leyad ha-yam. lifnei shana alu ha-mekhirim, u-mispar ha-lakokhot yarad be-esrim akhuzim. dan haya mud'ag me'od — Dan's shop is on a small street by the sea. A year ago prices rose, and the number of customers fell by twenty percent. Dan was very worried."
    ],
    [
     "הוא החליט לתת ללקוחות הנחה בכל יום ראשון. מאז גדל מספר הלקוחות ביום ראשון פי שניים. בממוצע, כל אחד מהם בא לחנות פעמיים בשבוע.",
     "hu hekhlit latet la-lakokhot hanakha be-khol yom rishon. me-az gadal mispar ha-lakokhot be-yom rishon pi shnayim. bi-memutsa, kol ekhad me-hem ba la-khanut pa'amayim be-shavu'a — He decided to give the customers a discount every Sunday. Since then the number of customers on Sundays has doubled. On average, each of them comes to the shop twice a week."
    ],
    [
     "לאחרונה באים גם תיירים, ורווחי החנות עלו. דן עדיין לא משתכר הרבה כסף, אבל רוב האנשים ברחוב מכירים אותו, והוא מאושר.",
     "la-akharona ba'im gam tayarim, ve-rivkhei ha-khanut alu. dan adayin lo mistaker harbe kesef, aval rov ha-anashim ba-rekhov makirim oto, ve-hu me'ushar — Lately tourists have been coming too, and the shop's profits have risen. Dan still doesn't earn much money, but most people on the street know him, and he is happy."
    ]
   ],
   "qs": [
    {
     "q": "By how much did the number of customers fall?",
     "a": [
      "twenty percent",
      "by twenty percent",
      "20%"
     ]
    },
    {
     "q": "What did the Sunday discount do?",
     "a": [
      "it doubled the number of customers",
      "twice as many customers",
      "the number of customers doubled"
     ]
    },
    {
     "q": "Who has started coming to the shop lately?",
     "a": [
      "tourists",
      "tourists too"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "אלא אם כן, בתנאי ש-: fine conditions",
  "goal": "Set exact conditions, exceptions and precautions in long sentences.",
  "can": [
   "State an exception with אלא אם כן and a condition with בתנאי ש-",
   "Plan for trouble with למקרה ש- and פן",
   "Say what would have happened without something: אלמלא, לולא"
  ],
  "words": [
   [
    "אלא אם כן",
    "unless",
    "conj",
    "ela im ken"
   ],
   [
    "בתנאי",
    "on condition (with ש-)",
    "conj",
    "bi-tnai"
   ],
   [
    "כל עוד",
    "as long as",
    "conj",
    "kol od"
   ],
   [
    "למקרה",
    "in case (with ש-)",
    "conj",
    "la-mikre"
   ],
   [
    "אלמלא",
    "if … had not, were it not for",
    "conj",
    "'ilmalé"
   ],
   [
    "לולא",
    "if not for, if … had not",
    "conj",
    "lulé"
   ],
   [
    "פן",
    "lest (literary)",
    "conj",
    "pen"
   ],
   [
    "על מנת",
    "in order (with ל-)",
    "conj",
    "'al menát"
   ],
   [
    "רשאי",
    "allowed, permitted",
    "adj",
    "rashai"
   ],
   [
    "מטרייה",
    "umbrella",
    "n",
    "mitriyá"
   ],
   [
    "חגורת הבטיחות",
    "the seat belt",
    "n",
    "khagorat ha-betikhut"
   ],
   [
    "תקווה",
    "hope",
    "n",
    "tikvá"
   ],
   [
    "בזהירות",
    "carefully",
    "adv",
    "biz'hirút"
   ],
   [
    "חרוץ",
    "hard-working",
    "adj",
    "kharúts"
   ],
   [
    "להגשים",
    "to fulfil, to achieve",
    "v",
    "lehagshim"
   ]
  ],
  "grammar": {
   "title": "Unless, provided that, in case, were it not for",
   "summary": "בתנאי ש- sets a condition: אתה רשאי ללכת בתנאי שתחזור עד חמש, “You may go on condition that you return by five.”",
   "body": [
    "**בתנאי ש-** (provided that) sets a condition, usually with the future: *אתה רשאי ללכת בתנאי שתחזור עד חמש*. **כל עוד** (as long as) links two things that last together: *כל עוד יש חיים, יש תקווה*.",
    "**אלא אם כן** (unless) already contains the exception, so the clause after it stays positive: *הוא עלול להיכשל במיזם החדש שלו אלא אם כן הוא יהיה חרוץ* (he might fail in his new project unless he is hard-working).",
    "**למקרה ש-** prepares for something that may happen: *קח מטרייה למקרה שירד גשם*. The literary **פן** (lest) + future warns against a bad result: *תמהר, פן תאחר*. Neither needs לא. The written **על מנת** + infinitive states a goal: *הוא יעשה כל מה שאפשר על מנת להגשים את מטרתו*.",
    "**אלמלא** and **לולא** mean “if … had not”. In modern Hebrew the negative is inside the word, so do not add לא: *הייתי בא גם אלמלא הזמנת אותי*. With a noun they mean “if it hadn’t been for”: *לולא חגורת הבטיחות היום כבר לא הייתי בין החיים*."
   ],
   "ex": [
    [
     "אתה רשאי ללכת בתנאי שתחזור עד חמש.",
     "ata rashai lalekhet bi-tnai she-takhzor ad khamesh — You may go on condition that you return by five."
    ],
    [
     "אל תגידי שום דבר אלא אם כן מישהו שאל.",
     "al tagidi shum davar ela im ken mishehu sha'al — Don't say anything unless someone asks you a question. (to a woman)"
    ],
    [
     "כל עוד יש חיים, יש תקווה.",
     "kol od yesh khayim, yesh tikva — Where there's life, there's hope."
    ],
    [
     "קח מטרייה למקרה שירד גשם.",
     "kakh mitriya la-mikre she-yered geshem — Take an umbrella with you in case it rains."
    ],
    [
     "תמהר, פן תאחר.",
     "temaher, pen te'akher — Hurry up, or you'll be late."
    ],
    [
     "הייתי בא גם אלמלא הזמנת אותי.",
     "hayiti ba gam ilmale hizmanta oti — I would've come even if you hadn't invited me."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (to a man, with רשאי) You may go on condition that you return by five.",
     [
      "אתה רשאי ללכת בתנאי שתחזור עד חמש."
     ]
    ],
    [
     "Say in Hebrew (to a woman) Don't say anything unless someone has asked.",
     [
      "אל תגידי שום דבר אלא אם כן מישהו שאל."
     ]
    ],
    [
     "Say in Hebrew: As long as there is life, there is hope.",
     [
      "כל עוד יש חיים, יש תקווה."
     ]
    ],
    [
     "Say in Hebrew (to a man) Take an umbrella in case it rains.",
     [
      "קח מטרייה למקרה שירד גשם.",
      "קח מטרייה למקרה שיירד גשם."
     ]
    ],
    [
     "Say in Hebrew (to a man, with פן) Hurry up, lest you be late.",
     [
      "תמהר, פן תאחר."
     ]
    ],
    [
     "Say in Hebrew (a man speaking, with אלמלא) I would have come even if you hadn't invited me.",
     [
      "הייתי בא גם אלמלא הזמנת אותי."
     ]
    ]
   ],
   "mistake": [
    "הייתי בא גם אלמלא לא הזמנת אותי.",
    "הייתי בא גם אלמלא הזמנת אותי.",
    "אלמלא already means “if … had not”, so לא must not be added."
   ]
  },
  "dialogue": {
   "title": "המכונית של אבא",
   "lines": [
    [
     "A",
     "אבא, אני יכול לקחת את המכונית?",
     "aba, ani yakhol lakakhat et ha-mekhonit? — Dad, can I take the car?"
    ],
    [
     "B",
     "אתה רשאי, בתנאי שתחזור עד חמש.",
     "ata rashai, bi-tnai she-takhzor ad khamesh — You may, on condition that you return by five."
    ],
    [
     "A",
     "אחזור בזמן, אלא אם כן יהיה פקק תנועה.",
     "ekhzor ba-zman, ela im ken yihye pkak tnu'a — I'll be back on time, unless there's a traffic jam."
    ],
    [
     "B",
     "וקח מטרייה למקרה שירד גשם.",
     "ve-kakh mitriya la-mikre she-yered geshem — And take an umbrella in case it rains."
    ],
    [
     "A",
     "בסדר. עוד משהו?",
     "be-seder. od mashehu? — All right. Anything else?"
    ],
    [
     "B",
     "כן. סע בזהירות! לולא חגורת הבטיחות היום כבר לא הייתי בין החיים.",
     "ken. sa bi-zhirut! lule khagorat ha-betikhut ha-yom kvar lo hayiti bein ha-khayim — Yes. Drive carefully! If it hadn't been for the seat belt, I wouldn't be alive today."
    ],
    [
     "A",
     "אני יודע, אבא.",
     "ani yode'a, aba — I know, Dad."
    ]
   ],
   "qs": [
    {
     "q": "By when must the son return?",
     "a": [
      "by five",
      "five",
      "five o'clock"
     ]
    },
    {
     "q": "What saved the father's life?",
     "a": [
      "the seat belt",
      "a seat belt"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "בהיותי ילד: moving through time in a story",
  "goal": "Tell a story that moves between past habits, single events and earlier events.",
  "can": [
   "Set a time with בהיותו / בהיותי instead of a כש- clause",
   "Describe past habits with נהג ל- and היה + participle",
   "Mark turns with לפתע, כעבור, זה עתה and טרם"
  ],
  "words": [
   [
    "בהיותי",
    "when I was (literary)",
    "phrase",
    "bi-hyoti"
   ],
   [
    "בהיותו",
    "when he was (literary)",
    "phrase",
    "bi-hyoto"
   ],
   [
    "נהגתי",
    "I used to (with ל-)",
    "v",
    "nahagti"
   ],
   [
    "תוך כדי",
    "while, in the course of",
    "prep",
    "tokh kedei"
   ],
   [
    "הליכה",
    "walking",
    "n",
    "halikhá"
   ],
   [
    "כעבור",
    "after (a period of time)",
    "prep",
    "ka'avor"
   ],
   [
    "לפתע",
    "suddenly",
    "adv",
    "le-feta"
   ],
   [
    "זה עתה",
    "just now",
    "phrase",
    "ze ata"
   ],
   [
    "טרם",
    "not yet (formal)",
    "adv",
    "térem"
   ],
   [
    "עיירה",
    "small town",
    "n",
    "ayará"
   ],
   [
    "ילדותי",
    "my childhood",
    "n",
    "yalduti"
   ],
   [
    "האחרון",
    "the last",
    "adj",
    "ha-akharon"
   ],
   [
    "חוף הים",
    "the seaside, the beach",
    "phrase",
    "khof ha-yam"
   ],
   [
    "התנצל",
    "apologized",
    "v",
    "hitnatsél"
   ],
   [
    "הנהר",
    "the river",
    "n",
    "ha-nahar"
   ]
  ],
  "grammar": {
   "title": "Narrative time: בהיותי, נהג ל-, היה + participle, טרם",
   "summary": "Written stories set the scene with בהיותו: בהיותו ילד, הוא גר בעיירה, “When he was a child, he lived in a small town.”",
   "body": [
    "**בהיותו** is ב- + the verbal noun of “be” + a personal ending: **בהיותי** (when I was), **בהיותו** (when he was), **בהיותה** (when she was). It replaces a clause with כש-: *בהיותו ילד, הוא גר בעיירה*. It belongs to writing; in speech say **כשהייתי ילד**.",
    "For past habits use **נהג ל-** + infinitive (*נהגתי לספר להם הכל*) or **היה** + participle: *כילד, הוא היה נוסע לחוף הים כל קיץ*.",
    "Hebrew has no special form for “had done”. An earlier event is marked by **כבר** and the context: *כשמרי הגיעה לתחנה, האוטובוס האחרון כבר עזב*. The formal **טרם** + past means “has not yet”, with no לא: *טום טרם התנצל בפני מרי*.",
    "To move the story on, use **כעבור** + a period (*כעבור שבוע*), **לפתע** (*הגשר התמוטט לפתע*) and **זה עתה** (*מרי הגיעה הביתה זה עתה*). **תוך כדי** + noun runs two actions together: *תוך כדי הליכה קראתי ספר*."
   ],
   "ex": [
    [
     "בהיותו ילד, הוא גר בעיירה.",
     "bi-hyoto yeled, hu gar ba-ayara — When he was a child, he lived in a small town."
    ],
    [
     "נהגתי לספר להם הכל.",
     "nahagti lesaper lahem ha-kol — I used to tell them everything."
    ],
    [
     "כילד, הוא היה נוסע לחוף הים כל קיץ.",
     "ke-yeled, hu haya nose'a le-khof ha-yam kol kayits — As a boy, he would go to the seaside every summer."
    ],
    [
     "תוך כדי הליכה קראתי ספר.",
     "tokh kedei halikha karati sefer — As I walked, I read a book."
    ],
    [
     "כשמרי הגיעה לתחנה, האוטובוס האחרון כבר עזב.",
     "kshe-meri higi'a la-takhana, ha-otobus ha-akharon kvar azav — When Mary reached the bus stop, the last bus had already left."
    ],
    [
     "טום טרם התנצל בפני מרי.",
     "tom terem hitnatsel bifnei meri — Tom hasn't apologized to Mary yet."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew (with בהיותו) When he was a child, he lived in a small town.",
     [
      "בהיותו ילד, הוא גר בעיירה.",
      "בהיותו ילד, הוא גר בעיירה קטנה."
     ]
    ],
    [
     "Say in Hebrew (with נהגתי) I used to tell them everything.",
     [
      "נהגתי לספר להם הכל.",
      "נהגתי לספר להם הכול."
     ]
    ],
    [
     "Say in Hebrew (with הליכה) As I walked, I read a book.",
     [
      "תוך כדי הליכה קראתי ספר.",
      "קראתי ספר תוך כדי הליכה."
     ]
    ],
    [
     "Say in Hebrew: When Mary reached the bus stop, the last bus had already left.",
     [
      "כשמרי הגיעה לתחנה, האוטובוס האחרון כבר עזב."
     ]
    ],
    [
     "Say in Hebrew (with טרם) Tom hasn't apologized to Mary yet.",
     [
      "טום טרם התנצל בפני מרי.",
      "תום טרם התנצל בפני מרי."
     ]
    ]
   ],
   "mistake": [
    "טום טרם לא התנצל בפני מרי.",
    "טום טרם התנצל בפני מרי.",
    "טרם already means “not yet”, so לא is not added."
   ]
  },
  "dialogue": {
   "title": "איפה גרת?",
   "lines": [
    [
     "A",
     "איפה גרת כשהיית ילד?",
     "eifo garta kshe-hayita yeled? — Where did you live when you were a child? (to a man)"
    ],
    [
     "B",
     "בהיותי ילד, גרתי בעיירה ליד הנהר.",
     "bi-hyoti yeled, garti ba-ayara leyad ha-nahar — When I was a child, I lived in a small town by the river."
    ],
    [
     "A",
     "ואיך הגעת לבית הספר?",
     "ve-eikh higata le-veit ha-sefer? — And how did you get to school?"
    ],
    [
     "B",
     "נהגתי ללכת ברגל. תוך כדי הליכה קראתי ספר.",
     "nahagti lalekhet ba-regel. tokh kedei halikha karati sefer — I used to walk. As I walked, I read a book."
    ],
    [
     "A",
     "ומה קרה אחר כך?",
     "u-ma kara akhar kakh? — And what happened after that?"
    ],
    [
     "B",
     "כעבור שנתיים, לפתע, עברנו לעיר גדולה.",
     "ka'avor shnatayim, le-feta, avarnu le-ir gdola — Two years later, suddenly, we moved to a big city."
    ],
    [
     "A",
     "חזרת לשם מאז?",
     "khazarta le-sham me-az? — Have you gone back there since?"
    ],
    [
     "B",
     "טרם חזרתי.",
     "terem khazarti — I haven't gone back yet."
    ]
   ],
   "qs": [
    {
     "q": "What did he do on the way to school?",
     "a": [
      "he read a book",
      "read a book",
      "read"
     ]
    },
    {
     "q": "Has he gone back to the town?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  },
  "text": {
   "title": "החלון",
   "kind": "Story",
   "paras": [
    [
     "בהיותי ילד, גרתי בעיירה קטנה ליד הנהר. אבי נהג לקום מוקדם ולצאת לעבודה, ובכל ערב הייתי יושב ליד החלון ומחכה לו.",
     "bi-hyoti yeled, garti ba-ayara ktana leyad ha-nahar. avi nahag lakum mukdam ve-latset la-avoda, u-ve-khol erev hayiti yoshev leyad ha-khalon u-mekhake lo — When I was a child, I lived in a small town by the river. My father used to get up early and go out to work, and every evening I would sit by the window and wait for him."
    ],
    [
     "ערב אחד הוא לא חזר. השעה הייתה עשר, והאוטובוס האחרון כבר עזב. לפתע שמעתי קול מוכר ברחוב: אבי הלך ברגל, ובידיו כלב קטן. \"מצאתי אותו בדרך\", הוא אמר.",
     "erev ekhad hu lo khazar. ha-sha'a hayta eser, ve-ha-otobus ha-akharon kvar azav. le-feta shamati kol mukar ba-rekhov: avi halakh ba-regel, u-ve-yadav kelev katan. matsati oto ba-derekh, hu amar — One evening he did not come back. It was ten o'clock, and the last bus had already left. Suddenly I heard a familiar voice in the street: my father was walking, with a small dog in his arms. “I found him on the way,” he said."
    ],
    [
     "כעבור שנים רבות חזרתי לבית ילדותי. הבית היה ריק, אך החלון לא השתנה. עמדתי שם, ולרגע אחד חיכיתי לו שוב.",
     "ka'avor shanim rabot khazarti le-veit yalduti. ha-bayit haya reik, akh ha-khalon lo hishtana. amadeti sham, u-le-rega ekhad khikiti lo shuv — Many years later I went back to my childhood home. The house was empty, but the window had not changed. I stood there, and for one moment I waited for him again."
    ]
   ],
   "qs": [
    {
     "q": "What did the boy do every evening?",
     "a": [
      "he sat by the window and waited for his father",
      "waited for his father",
      "he waited by the window"
     ]
    },
    {
     "q": "Why did the father walk home that evening?",
     "a": [
      "the last bus had left",
      "he missed the last bus",
      "there was no bus"
     ]
    },
    {
     "q": "What was the father carrying?",
     "a": [
      "a small dog",
      "a dog"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "לא רק… אלא גם: building a persuasive case",
  "goal": "Build a persuasive argument with paired connectors and firm advice.",
  "can": [
   "Pair ideas with לא רק … אלא גם and ככל ש- … כך",
   "Recommend with מוטב ש- and עדיף ש- + future",
   "Appeal to what the listener already knows with הרי"
  ],
  "words": [
   [
    "לא רק",
    "not only",
    "phrase",
    "lo rak"
   ],
   [
    "אלא גם",
    "but also",
    "phrase",
    "ela gam"
   ],
   [
    "ככל",
    "the more …, as much as (with ש-)",
    "conj",
    "ke-khol"
   ],
   [
    "מוטב",
    "it would be better (formal)",
    "adv",
    "mutáv"
   ],
   [
    "עדיף",
    "preferable",
    "adj",
    "adíf"
   ],
   [
    "הרי",
    "after all, as you know",
    "particle",
    "harei"
   ],
   [
    "אם כן",
    "if so, in that case",
    "phrase",
    "im ken"
   ],
   [
    "ובכן",
    "well then",
    "adv",
    "uvkhén"
   ],
   [
    "לשכנע",
    "to persuade",
    "v",
    "leshakhne'a"
   ],
   [
    "אין ספק",
    "there is no doubt",
    "phrase",
    "en safék"
   ],
   [
    "פתרון",
    "solution",
    "n",
    "pitrón"
   ],
   [
    "פתרונות",
    "solutions",
    "n",
    "pitronot"
   ],
   [
    "תועלת",
    "use, benefit",
    "n",
    "to'élet"
   ],
   [
    "להתכונן",
    "to prepare (with ל-)",
    "v",
    "lehitkonen"
   ],
   [
    "אנשי רצון טוב",
    "people of good will",
    "phrase",
    "anshei ratson tov"
   ]
  ],
  "grammar": {
   "title": "Persuading: לא רק … אלא גם, ככל ש- … כך, מוטב ש-",
   "summary": "לא רק … אלא גם adds a stronger point: מאריקו למדה לא רק אנגלית אלא גם גרמנית, “Mariko studied not only English but also German.”",
   "body": [
    "**לא רק … אלא גם** stands directly before the two things it compares, and both have the same form: *מאריקו למדה לא רק אנגלית אלא גם גרמנית*. When “but” corrects a negative, it is **אלא**, not אבל: *בין אנשי רצון טוב לא קיימות בעיות אלא רק פתרונות*.",
    "**ככל ש- … כך** means “the more …, the more …”. Each half has its own verb, and after **כך** the verb may come before its subject: *ככל שאתה מטפס גבוה יותר, כך יורדת הטמפרטורה*.",
    "**מוטב ש-** and **עדיף ש-** + future give firm advice without a command: *מוטב שנתחיל להתכונן לבחינה*, *עדיף שתלך*. מוטב is the more formal of the two. The “we” form brings the listener to your side.",
    "**הרי** reminds listeners of something they already accept: *אבל את הרי יודעת את זה!* **אם כן** draws the next step from it: *אם כן, מה עלינו לעשות?*"
   ],
   "ex": [
    [
     "מאריקו למדה לא רק אנגלית אלא גם גרמנית.",
     "mariko lamda lo rak anglit ela gam germanit — Mariko studied not only English but also German."
    ],
    [
     "בין אנשי רצון טוב לא קיימות בעיות אלא רק פתרונות.",
     "bein anshei ratson tov lo kayamot be'ayot ela rak pitronot — Between people of good will, there are no problems, only solutions."
    ],
    [
     "ככל שאתה מטפס גבוה יותר, כך יורדת הטמפרטורה.",
     "ke-khol she-ata metapes gavoha yoter, kakh yoredet ha-temperatura — The higher you climb, the lower the temperature gets."
    ],
    [
     "מוטב שנתחיל להתכונן לבחינה.",
     "mutav she-natkhil lehitkonen la-bkhina — We'd better begin to prepare for the test."
    ],
    [
     "אבל את הרי יודעת את זה!",
     "aval at harei yoda'at et ze! — But you know that! (to a woman)"
    ],
    [
     "אם כן, מה עלינו לעשות?",
     "im ken, ma aleinu la'asot? — If so, what should we do?"
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: Mariko studied not only English but also German.",
     [
      "מאריקו למדה לא רק אנגלית אלא גם גרמנית."
     ]
    ],
    [
     "Say in Hebrew (with מוטב) We'd better begin to prepare for the test.",
     [
      "מוטב שנתחיל להתכונן לבחינה."
     ]
    ],
    [
     "Say in Hebrew (to a man) The higher you climb, the lower the temperature gets.",
     [
      "ככל שאתה מטפס גבוה יותר, כך יורדת הטמפרטורה."
     ]
    ],
    [
     "Say in Hebrew (to a woman, with הרי) But you know that!",
     [
      "אבל את הרי יודעת את זה!"
     ]
    ],
    [
     "Say in Hebrew (with אם כן) If so, what should we do?",
     [
      "אם כן, מה עלינו לעשות?"
     ]
    ],
    [
     "Say in Hebrew (to a man, with עדיף) You'd better go.",
     [
      "עדיף שתלך."
     ]
    ]
   ],
   "mistake": [
    "מאריקו למדה לא רק אנגלית אבל גם גרמנית.",
    "מאריקו למדה לא רק אנגלית אלא גם גרמנית.",
    "After לא רק, “but” is אלא, not אבל."
   ]
  },
  "dialogue": {
   "title": "איך לשכנע את המנהל?",
   "lines": [
    [
     "A",
     "ובכן, איך נוכל לשכנע את המנהל?",
     "u-vekhen, eikh nukhal leshakhne'a et ha-menahel? — Well then, how can we persuade the manager?"
    ],
    [
     "B",
     "הוא הרי יודע שיש בעיה.",
     "hu harei yode'a she-yesh be'aya — After all, he knows there's a problem."
    ],
    [
     "A",
     "אם כן, מה עלינו לעשות?",
     "im ken, ma aleinu la'asot? — If so, what should we do?"
    ],
    [
     "B",
     "להביא לו לא רק בעיות אלא גם פתרונות.",
     "lehavi lo lo rak be'ayot ela gam pitronot — Bring him not only problems but also solutions."
    ],
    [
     "A",
     "יש לזה תועלת?",
     "yesh la-ze to'elet? — Is it any good?"
    ],
    [
     "B",
     "אין ספק. ככל שיהיו לנו יותר פתרונות, כך יהיה לו קשה יותר לומר לא.",
     "ein safek. ke-khol she-yihyu lanu yoter pitronot, kakh yihye lo kashe yoter lomar lo — No doubt. The more solutions we have, the harder it will be for him to say no."
    ],
    [
     "A",
     "מוטב שנתחיל עכשיו.",
     "mutav she-natkhil akhshav — We'd better start now."
    ]
   ],
   "qs": [
    {
     "q": "What should they bring the manager besides problems?",
     "a": [
      "solutions"
     ]
    },
    {
     "q": "When should they start, according to A?",
     "a": [
      "now",
      "right now"
     ]
    }
   ]
  }
 }
]);
