import { advBlock } from './_adv.js';

// Tatar B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TT_2 = advBlock('tt', 32, [
 {
  "level": "A1",
  "title": "Saying no: юк, түгел, -мый and беркем дә",
  "goal": "Refuse, deny and say that nobody does something, with юк, түгел, the verb ending -мый and беркем дә.",
  "can": [
   "Refuse with Юк, рәхмәт",
   "Deny a quality or a fact with түгел: Мин ач түгел",
   "Negate a verb with -м / -мый and say nobody with Беркем дә …"
  ],
  "words": [
   [
    "түгел",
    "is not, not (after a noun or adjective)",
    "particle",
    "tügel"
   ],
   [
    "явыз",
    "mean, evil",
    "adj",
    "yawız"
   ],
   [
    "алай",
    "so, like that",
    "adv",
    "alay"
   ],
   [
    "белмим",
    "I do not know",
    "v",
    "belmim"
   ],
   [
    "бармыйм",
    "I am not going",
    "v",
    "barmıym"
   ],
   [
    "белми",
    "does not know",
    "v",
    "belmi"
   ],
   [
    "беркем",
    "nobody",
    "pron",
    "berkem"
   ],
   [
    "тормады",
    "did not get up",
    "v",
    "tormadı"
   ],
   [
    "нигә",
    "why",
    "adv",
    "nigä"
   ],
   [
    "бергә",
    "together",
    "adv",
    "bergä"
   ]
  ],
  "grammar": {
   "title": "Saying no: юк, түгел, -мый and беркем дә",
   "summary": "Put **түгел** after an adjective or noun to deny it: **Мин ач түгел** (I am not hungry).",
   "body": [
    "A plain refusal is **Юк, рәхмәт** (No, thank you), and **Юк, мин арыдым** (No, I'm tired) gives a reason. Here **юк** stands at the front of the answer.",
    "To deny a quality or a statement, put **түгел** after it: **Мин ач түгел** (I am not hungry), **Мин явыз түгел** (I am not mean). The same word works after a clause: **Мин ышанам, бу алай түгел** (I'm certain that that's not the case).",
    "A verb is negated with its own ending, written in the examples as **-м / -мый**: **Белмим** (I don't know) and **Бармыйм** (I'm not going), with **белми** for \"he/she/they don't know\".",
    "**Беркем дә** means \"nobody\" and goes with the negative verb: **Беркем дә белми** (Nobody knows), and with the past: **Беркем дә тормады** (Nobody got up)."
   ],
   "ex": [
    [
     "Мин явыз түгел.",
     "Min yawız tügel — I am not mean."
    ],
    [
     "Мин ач түгел.",
     "Min aç tügel — I'm not hungry."
    ],
    [
     "Мин ышанам, бу алай түгел.",
     "Min ışanam bu alay tügel — I'm certain that that's not the case."
    ],
    [
     "Белмим.",
     "Belmim — I don't know."
    ],
    [
     "Бармыйм.",
     "Barmıym — I'm not going."
    ],
    [
     "Беркем дә белми.",
     "Berkem dä belmi — Nobody knows."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: No, thank you.",
     [
      "Юк, рәхмәт."
     ]
    ],
    [
     "Say in Tatar: I am not hungry.",
     [
      "Мин ач түгел."
     ]
    ],
    [
     "Say in Tatar: I am not mean.",
     [
      "Мин явыз түгел."
     ]
    ],
    [
     "Say in Tatar: I don't know.",
     [
      "Белмим."
     ]
    ],
    [
     "Say in Tatar: I'm not going.",
     [
      "Бармыйм."
     ]
    ],
    [
     "Say in Tatar: Nobody knows.",
     [
      "Беркем дә белми."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I'm not going",
   "lines": [
    [
     "A",
     "Әйдә, безнең белән бергә.",
     "Äydä bezneñ belän bergä — Come along with us."
    ],
    [
     "B",
     "Бармыйм.",
     "Barmıym — I'm not going."
    ],
    [
     "A",
     "Нигә?",
     "Nigä — Why?"
    ],
    [
     "B",
     "Юк, мин арыдым.",
     "Yük min arıdım — No, I'm tired."
    ],
    [
     "A",
     "Бик яхшы. Рәхмәт.",
     "Bik yaxşı Räxmät — Very good. Thank you."
    ],
    [
     "B",
     "Зинһар өчен.",
     "Zinhar öçen — Please."
    ]
   ],
   "qs": [
    {
     "q": "What does B answer to the invitation?",
     "a": [
      "I'm not going",
      "Бармыйм"
     ]
    },
    {
     "q": "Why does B refuse?",
     "a": [
      "B is tired",
      "I'm tired"
     ]
    },
    {
     "q": "How does A say \"Why?\"",
     "a": [
      "Нигә"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences in Tatar in which you say what you are not, what you do not know and that you are not going, and refuse politely. Use only the patterns shown in this unit: түгел, -мый and юк.",
   "sub": "A good answer uses түгел after an adjective, one negated verb such as белмим or бармыйм, беркем дә with a negative verb, and a polite refusal with юк.",
   "use": [
    "түгел",
    "беркем"
   ],
   "model": [
    "Мин ач түгел. Мин явыз түгел. Мин ышанам, бу алай түгел. Белмим. Бармыйм. Беркем дә белми. Юк, рәхмәт.",
    "The model chains seven attested sentences: three with түгел, two negated verbs, беркем дә with a negative verb and a polite refusal."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and formal “you”: син and сез",
  "goal": "Address one close person with син and a respected person or several people with сез, with the matching verb endings and case forms.",
  "can": [
   "Choose between син and сез",
   "Use the matching case forms: сиңа / сезгә (to you), сине / сезне (you, object)",
   "Use the matching verb endings: -сың / -сең with син and -сыз / -сез with сез"
  ],
  "words": [
   [
    "син",
    "you (informal, one person)",
    "pron",
    "sin"
   ],
   [
    "сез",
    "you (polite, or several people)",
    "pron",
    "sez"
   ],
   [
    "сиңа",
    "to you (informal)",
    "pron",
    "siña"
   ],
   [
    "сезгә",
    "to you (polite or plural)",
    "pron",
    "sezgä"
   ],
   [
    "сине",
    "you (informal, object)",
    "pron",
    "sine"
   ],
   [
    "сезне",
    "you (polite or plural, object)",
    "pron",
    "sezne"
   ],
   [
    "синең",
    "your (informal)",
    "pron",
    "sineñ"
   ],
   [
    "ял",
    "rest",
    "n",
    "yal"
   ],
   [
    "күбрәк",
    "more",
    "adv",
    "kübräk"
   ],
   [
    "ашарга",
    "to eat",
    "v",
    "aşarğa"
   ],
   [
    "аласызмы",
    "can you (polite)?",
    "v",
    "alasızmı"
   ],
   [
    "алмыйсың",
    "you (informal) cannot",
    "v",
    "almıysıñ"
   ]
  ],
  "grammar": {
   "title": "Informal and formal address: син and сез",
   "summary": "**Син кем?** and **Сез кем?** both mean \"Who are you?\", the first to one familiar person, the second politely or to several people.",
   "body": [
    "Tatar has two words for \"you\". **Син** is the informal one for a single person: **Син кем?** (Who are you?). **Сез** is the polite one, and it is also the plural: **Сез кем?** (Who are you?). In the corpus **сез** is even used to translate the German polite **Sie**, which shows that it is the respectful form.",
    "The case forms follow the pronoun. To you: **сиңа** against **сезгә**, as in **Сиңа ял кирәк** (You need rest) and **Сезгә күбрәк ашарга кирәк** (You should eat more). As object: **сине** against **сезне**, as in **Мин сине яратам** (I love you) and **Мин сезне күрдем** (I saw you). Your: **синең**, as in **Мин синең кебек бай түгел** (I'm not as rich as you are).",
    "The verb takes its own ending: with **син** it ends in **-сың / -сең**, with **сез** in **-сыз / -сез**. Compare **Син моны эшли алмыйсың** (You cannot do this) with **Сез моны тәрҗемә итә аласызмы?** (Can you translate this?), and **Сез ничек уйлыйсыз?** (What do you think?), **Син тагын барырга телисеңме?** (Do you even want to go anymore?).",
    "Keep one register through the whole sentence: **син** with **сиңа / сине / синең** and **-сың / -сең**, **сез** with **сезгә / сезне** and **-сыз / -сез**."
   ],
   "ex": [
    [
     "Син кем?",
     "Sin kem — Who are you?"
    ],
    [
     "Сез кем?",
     "Sez kem — Who are you?"
    ],
    [
     "Сиңа ял кирәк.",
     "Siña yäl kiräk — You need rest."
    ],
    [
     "Сезгә күбрәк ашарга кирәк.",
     "Sezgä kübräk aşarğa kiräk — You should eat more."
    ],
    [
     "Син моны эшли алмыйсың.",
     "Sin monı eşli almıysıñ — You cannot do this."
    ],
    [
     "Сез моны тәрҗемә итә аласызмы?",
     "Sez monı tärcemä itä alasızmı — Can you translate this?"
    ]
   ],
   "drills": [
    [
     "Say in Tatar, informally: Who are you?",
     [
      "Син кем?"
     ]
    ],
    [
     "Say in Tatar, politely: Who are you?",
     [
      "Сез кем?"
     ]
    ],
    [
     "Say in Tatar, informally: You need rest.",
     [
      "Сиңа ял кирәк."
     ]
    ],
    [
     "Say in Tatar, politely: You should eat more.",
     [
      "Сезгә күбрәк ашарга кирәк."
     ]
    ],
    [
     "Say in Tatar, informally: I love you.",
     [
      "Мин сине яратам."
     ]
    ],
    [
     "Say in Tatar, politely: I saw you.",
     [
      "Мин сезне күрдем."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Син and сез side by side",
   "lines": [
    [
     "A",
     "Син кем?",
     "Sin kem — Who are you?"
    ],
    [
     "B",
     "Сез кем?",
     "Sez kem — Who are you?"
    ],
    [
     "A",
     "Сиңа ял кирәк.",
     "Siña yäl kiräk — You need rest."
    ],
    [
     "B",
     "Сезгә күбрәк ашарга кирәк.",
     "Sezgä kübräk aşarğa kiräk — You should eat more."
    ],
    [
     "A",
     "Мин сине яратам.",
     "Min sine yaratam — I love you."
    ],
    [
     "B",
     "Мин сезне күрдем.",
     "Min sezne kürdem — I saw you."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use in the first line?",
     "a": [
      "син"
     ]
    },
    {
     "q": "Which pronoun does B use in the second line?",
     "a": [
      "сез"
     ]
    },
    {
     "q": "How does B say \"I saw you\" politely?",
     "a": [
      "Мин сезне күрдем"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger on a bus who looks tired and you want to tell them they should eat more.",
    "criteria": [
     "Uses the polite pronoun form (сезгә)",
     "Does not use сиңа"
    ],
    "model": [
     "Сезгә күбрәк ашарга кирәк.",
     "You should eat more."
    ],
    "evidence": [
     "Сезгә күбрәк ашарга кирәк.",
     "You should eat more."
    ]
   },
   {
    "prompt": "At a conference you ask a visiting professor whether they are able to translate a text for you.",
    "criteria": [
     "Uses сез with the verb ending -сыз",
     "Does not use син or -сың"
    ],
    "model": [
     "Сез моны тәрҗемә итә аласызмы?",
     "Can you translate this?"
    ],
    "evidence": [
     "Сез моны тәрҗемә итә аласызмы?",
     "Can you translate this?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Organising what you say: гомумән алганда, ниһаять, ахыр чиктә",
  "goal": "Mark the structure of a spoken or written text with connectors for the general view, the final step and the further consequence.",
  "can": [
   "Sum up with Гомумән алганда and open with Barınnan da elek (first of all)",
   "Mark the last step with ниһаять or ахыр чиктә",
   "Add a further consequence with Ул гына түгел"
  ],
  "words": [
   [
    "гомумән алганда",
    "on the whole",
    "phrase",
    "ğomumän alğanda"
   ],
   [
    "ниһаять",
    "finally",
    "adv",
    "nihayät"
   ],
   [
    "ахыр чиктә",
    "in the end, ultimately",
    "phrase",
    "axır çiktä"
   ],
   [
    "ул гына түгел",
    "moreover, not only that",
    "phrase",
    "ul ğına tügel"
   ],
   [
    "кискен",
    "sharp, severe",
    "adj",
    "kisken"
   ],
   [
    "нәтиҗә",
    "result, consequence",
    "n",
    "näticä"
   ],
   [
    "тырыша",
    "tries",
    "v",
    "tırışa"
   ],
   [
    "һәрвакытта",
    "always",
    "adv",
    "härwaqıtta"
   ],
   [
    "элемтә",
    "connection, contact",
    "n",
    "elemtä"
   ],
   [
    "үлем",
    "death",
    "n",
    "ülem"
   ],
   [
    "элек",
    "first, earlier",
    "adv",
    "elek"
   ]
  ],
  "grammar": {
   "title": "Organising a text: general view, last step and further consequence",
   "summary": "Open with **Гомумән алганда** (on the whole) to give the general view, then qualify it.",
   "body": [
    "**Гомумән алганда** means \"on the whole\". It opens the sentence and is followed by a comma: **Гомумән алганда, кешеләр яхшы булырга тырыша, ләкин артык яхшы һәм һәрвакытта да түгел** (On the whole human beings want to be good, but not too good and not quite all the time). Notice that the general statement is then qualified with **ләкин** (but).",
    "**Ниһаять** and **ахыр чиктә** both mark the last step: **Ниһаять, мин элемтә урнаштырдым** (I finally made the connection) and, in Latin letters in the corpus, **Tom axır çiktä eş taptı** (Tom finally found a job). **Ахыр чиктә** also ends a list of consequences in the third example: \"… and ultimately death\".",
    "**Ул гына түгел** (literally \"not only that\") adds a further point: **Ул гына түгел, алай эшли алмау кискен нәтиҗәләргә китерә …** (Moreover, failure to do so has serious consequences …). It uses **түгел**, which you learned for denial.",
    "To start an argument, the corpus has **Barınnan da elek, min menä närsä äytergä tieş** (First of all, I must say this), again with a comma after the connector."
   ],
   "ex": [
    [
     "Гомумән алганда, кешеләр яхшы булырга тырыша, ләкин артык яхшы һәм һәрвакытта да түгел.",
     "Ğomumän alğanda keşelär yaxşı bulırğa tırışa läkin artıq yaxşı häm härwaqıtta da tügel — On the whole human beings want to be good, but not too good and not quite all the time."
    ],
    [
     "Ниһаять, мин элемтә урнаштырдым.",
     "Nihayät min elemtä urnaştırdım — I finally made the connection."
    ],
    [
     "Ул гына түгел, алай эшли алмау кискен нәтиҗәләргә китерә: үсеш тоткарлыгы, ачлы-туклы яшәү һәм ахыр чиктә үлем.",
     "Ul ğına tügel alay eşli almaw kisken näticälärgä kiterä üseş totqarlığı açlı-tuqlı yäşäw häm axır çiktä ülem — Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Tom axır çiktä eş taptı",
     "Tom axır çiktä eş taptı — Tom finally found a job."
    ],
    [
     "Barınnan da elek, min menä närsä äytergä tieş.",
     "Barınnan da elek, min menä närsä äytergä tieş — First of all, I must say this."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: \"On the whole\" (opening the general view).",
     [
      "Гомумән алганда"
     ]
    ],
    [
     "Say in Tatar: \"Finally\" (the last step).",
     [
      "Ниһаять"
     ]
    ],
    [
     "Say in Tatar: \"In the end, ultimately\".",
     [
      "ахыр чиктә"
     ]
    ],
    [
     "Say in Tatar: \"Moreover, not only that\".",
     [
      "Ул гына түгел"
     ]
    ],
    [
     "Say in Tatar, in Latin letters: \"First of all\".",
     [
      "Barınnan da elek"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two colleagues rehearse a talk",
   "lines": [
    [
     "A",
     "Barınnan da elek, min menä närsä äytergä tieş.",
     "Barınnan da elek, min menä närsä äytergä tieş — First of all, I must say this."
    ],
    [
     "B",
     "Гомумән алганда, кешеләр яхшы булырга тырыша, ләкин артык яхшы һәм һәрвакытта да түгел.",
     "Ğomumän alğanda keşelär yaxşı bulırğa tırışa läkin artıq yaxşı häm härwaqıtta da tügel — On the whole human beings want to be good, but not too good and not quite all the time."
    ],
    [
     "A",
     "Ул гына түгел, алай эшли алмау кискен нәтиҗәләргә китерә: үсеш тоткарлыгы, ачлы-туклы яшәү һәм ахыр чиктә үлем.",
     "Ul ğına tügel alay eşli almaw kisken näticälärgä kiterä üseş totqarlığı açlı-tuqlı yäşäw häm axır çiktä ülem — Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "B",
     "Ниһаять, мин элемтә урнаштырдым.",
     "Nihayät min elemtä urnaştırdım — I finally made the connection."
    ],
    [
     "A",
     "Tom axır çiktä eş taptı",
     "Tom axır çiktä eş taptı — Tom finally found a job."
    ],
    [
     "B",
     "Tom nihayät eş taptı.",
     "Tom nihayät eş taptı — Tom finally found a job."
    ]
   ],
   "qs": [
    {
     "q": "Which phrase opens the first line?",
     "a": [
      "Barınnan da elek",
      "First of all"
     ]
    },
    {
     "q": "Which phrase does B use for the general view?",
     "a": [
      "Гомумән алганда",
      "On the whole"
     ]
    },
    {
     "q": "Which phrase means \"not only that\"?",
     "a": [
      "Ул гына түгел",
      "moreover"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short talk outline in Tatar of four sentences in which you open with the general view (Гомумән алганда), add a further point (Ул гына түгел) and close with the last step (Ниһаять or ахыр чиктә). Keep to the forms shown in the examples.",
   "sub": "A good answer puts each connector first in its own sentence, followed by a comma, in the order general view, further point, last step.",
   "use": [
    "ниһаять",
    "ахыр чиктә"
   ],
   "model": [
    "Гомумән алганда, кешеләр яхшы булырга тырыша, ләкин артык яхшы һәм һәрвакытта да түгел. Ул гына түгел, алай эшли алмау кискен нәтиҗәләргә китерә: үсеш тоткарлыгы, ачлы-туклы яшәү һәм ахыр чиктә үлем. Ниһаять, мин элемтә урнаштырдым. Tom axır çiktä eş taptı",
    "The model joins attested sentences, each opened by its connector: on the whole, moreover, finally, and in the end."
   ]
  }
 }
]);
