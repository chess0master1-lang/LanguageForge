import { advBlock } from './_adv.js';

// Kyrgyz B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KY_2 = advBlock('ky', 32, [
 {
  "level": "A1",
  "title": "Мага керек, мага жагат: liking, wanting, needing",
  "goal": "Say what you like, what you need and what someone else wants.",
  "can": [
   "Say what you need with Мага … керек: Мага сөздүк керек.",
   "Say what you like with Мага … жагат and … жакшы көрөм: Мага алма жагат.",
   "Say what someone wants or does not want with каалайт and каалабайт: Менин досум сүт каалайт."
  ],
  "words": [
   [
    "жагат",
    "is pleasing, is liked (with мага)",
    "v",
    "jagat"
   ],
   [
    "каалайт",
    "wants",
    "v",
    "kaalayt"
   ],
   [
    "каалабайт",
    "does not want",
    "v",
    "kaalabayt"
   ],
   [
    "жакшы көрөм",
    "I like, I love",
    "phrase",
    "jakşı köröm"
   ],
   [
    "алма",
    "apple",
    "n",
    "alma"
   ],
   [
    "ачкычтарым",
    "my keys",
    "n",
    "achkychtarym"
   ],
   [
    "кант",
    "sugar",
    "n",
    "kant"
   ],
   [
    "сүт",
    "milk",
    "n",
    "süt"
   ],
   [
    "досум",
    "my friend",
    "n",
    "dosum"
   ],
   [
    "аялымды",
    "my wife (object)",
    "n",
    "ayalymdy"
   ],
   [
    "баргым келбейт",
    "I do not want to go",
    "phrase",
    "bargym kelbeyt"
   ]
  ],
  "grammar": {
   "title": "Liking, wanting, needing: мага керек, жагат, каалайт",
   "summary": "To say what you need, put the thing before керек: Мага сөздүк керек. (I need a dictionary.)",
   "body": [
    "To say you **need** something, use **Мага … керек**. **Мага** means “to me”, the thing needed comes next and **керек** closes the sentence: **Мага сөздүк керек.** (I need a dictionary.) With a possessive the thing is simply named, as in **Мага ачкычтарым керек.** (I need my keys.)",
    "To say you **like** a thing, use **Мага … жагат**: **Мага алма жагат.** (I like apples.) The thing liked is the subject, so it stays in its plain form and the verb **жагат** follows it.",
    "To say you **love or like** a person or activity, use **жакшы көрөм** (I) or **жакшы көрөт** (he, she). The person or activity takes an ending such as **-ды**: **Аялымды жакшы көрөм.** (I love my wife.) and **Том сүзгөндү жакшы көрөт.** (Tom likes swimming.) Compare **Мен китеп окуганды жакшы көрөм.** (I like to read books.)",
    "To say what someone **wants**, use **каалайт**: **Менин досум сүт каалайт.** (My friend wants milk.) The negative adds **-ба-**: **Хамиси кант каалабайт.** (Hamisi doesn’t want sugar.) Wanting to go is shown differently: **Мектепке баргым келбейт.** (I don’t want to go to school.)"
   ],
   "ex": [
    [
     "Мага алма жагат.",
     "Maga alma jagat. — I like apples."
    ],
    [
     "Мага сөздүк керек.",
     "Maga sözdük kerek. — I need a dictionary."
    ],
    [
     "Аялымды жакшы көрөм.",
     "Ayalymdy jakshy köröm. — I love my wife."
    ],
    [
     "Том сүзгөндү жакшы көрөт.",
     "Tom süzgöndü jakshy köröt. — Tom likes swimming."
    ],
    [
     "Менин досум сүт каалайт.",
     "Menin dosum süt kaalayt. — My friend wants milk."
    ],
    [
     "Хамиси кант каалабайт.",
     "Khamisi kant kaalabayt. — Hamisi doesn't want sugar."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: I like apples.",
     [
      "Мага алма жагат."
     ]
    ],
    [
     "Say in Kyrgyz: I need a dictionary.",
     [
      "Мага сөздүк керек."
     ]
    ],
    [
     "Say in Kyrgyz: My friend wants milk.",
     [
      "Менин досум сүт каалайт."
     ]
    ],
    [
     "Say in Kyrgyz: Hamisi doesn't want sugar.",
     [
      "Хамиси кант каалабайт."
     ]
    ],
    [
     "Say in Kyrgyz: I need my keys.",
     [
      "Мага ачкычтарым керек."
     ]
    ],
    [
     "Say in Kyrgyz: I don't want to go to school.",
     [
      "Мектепке баргым келбейт."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Алма жана сүт",
   "lines": [
    [
     "A",
     "Бул эмне?",
     "Bul emne? — What's this?"
    ],
    [
     "B",
     "Бул алма. Сага алма жагабы?",
     "Bul alma. Saga alma jagaby? — This is an apple. Do you like apples?"
    ],
    [
     "A",
     "Мага алма жагат. Менин досум сүт каалайт.",
     "Maga alma jagat. Menin dosum süt kaalayt. — I like apples. My friend wants milk."
    ],
    [
     "B",
     "Сенде сүт барбы?",
     "Sende süt barby? — Do you have milk?"
    ],
    [
     "A",
     "Жок. Мага сүт керек.",
     "Jok. Maga süt kerek. — No. I need milk."
    ],
    [
     "B",
     "Мага кант керек.",
     "Maga kant kerek. — I need sugar."
    ]
   ],
   "qs": [
    {
     "q": "What does A's friend want?",
     "a": [
      "milk"
     ]
    },
    {
     "q": "What does B need?",
     "a": [
      "sugar"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences about yourself and a friend. Say one thing you like, one thing you need and one thing your friend wants. Use only the patterns of this unit: Мага … жагат, Мага … керек and … каалайт.",
   "sub": "A good answer has one sentence each with жагат, керек and каалайт, and every thing named in its plain form before the verb.",
   "use": [
    "жагат",
    "каалайт"
   ],
   "model": [
    "Мага алма жагат. Мага сөздүк керек. Менин досум сүт каалайт. Мен китеп окуганды жакшы көрөм.",
    "The model uses жагат, керек and каалайт once each and adds жакшы көрөм with an activity."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Сен or сиз: informal and polite questions",
  "goal": "Choose the informal (сен) or polite (сиз) ending when you ask someone a question.",
  "can": [
   "Ask an informal question with -сың / -дуңбу: Германияга качан барасың?",
   "Ask a polite question with -сыз / -дуңузбу: Германияга качан барасыз?",
   "Keep the pronoun and ending in the same register: Сенин үйүң барбы? / Сиздин үйүңүз барбы?"
  ],
  "words": [
   [
    "барасың",
    "you go (informal)",
    "v",
    "barasyng"
   ],
   [
    "барасыз",
    "you go (polite)",
    "v",
    "barasyz"
   ],
   [
    "көрдүңбү",
    "did you see? (informal)",
    "v",
    "kördüngbü"
   ],
   [
    "көрөсүңбү",
    "do you watch? (informal)",
    "v",
    "körösüngbü"
   ],
   [
    "көрөсүзбү",
    "do you watch? (polite)",
    "v",
    "körösüzbü"
   ],
   [
    "жаңылыктарды",
    "the news (object)",
    "n",
    "jangylyktardy"
   ],
   [
    "Германияга",
    "to Germany",
    "n",
    "Germaniyaga"
   ],
   [
    "кишисиң",
    "you are a person (informal)",
    "n",
    "kishising"
   ],
   [
    "кишисиз",
    "you are a person (polite)",
    "n",
    "kishisiz"
   ]
  ],
  "grammar": {
   "title": "Informal and polite “you” in questions: сен and сиз",
   "summary": "The informal question Германияга качан барасың? becomes polite as Германияга качан барасыз? (When will you go to Germany?)",
   "body": [
    "Kyrgyz has an informal “you”, **сен**, and a polite “you”, **сиз**; the dictionary glosses **сиз** as the polite second-person form. The ending on the verb shows which one you are using. Compare **Германияга качан барасың?** (informal) and **Германияга качан барасыз?** (polite): both mean “When will you go to Germany?”",
    "The same split appears in yes/no questions with **-бы**. Informal: **Жаңылыктарды көрөсүңбү?** Polite: **Жаңылыктарды көрөсүзбү?** In the past tense: **Кызымды көрдүңбү?** (informal) and **Кызымды көрдүңүзбү?** (polite).",
    "Possession follows the same rule. Informal: **Сенин үйүң барбы?** (Do you have a house?) Polite: **Сиздин үйүңүз барбы?** The informal ending is **-ың / -үң**, the polite one is **-ыңыз / -үңүз**.",
    "The same applies to “you are”. Informal: **Сен азыр чоң кишисиң.** Polite: **Сиз азыр чоң кишисиз.** (Now you’re an adult.) Do not mix: the pronoun and the ending must belong to the same register."
   ],
   "ex": [
    [
     "Германияга качан барасың?",
     "Germaniyaga kachan barasyng? — When will you go to Germany?"
    ],
    [
     "Германияга качан барасыз?",
     "Germaniyaga kachan barasyz? — When will you go to Germany?"
    ],
    [
     "Кызымды көрдүңбү?",
     "Kyzymdy kördüngbü? — Did you see my daughter?"
    ],
    [
     "Кызымды көрдүңүзбү?",
     "Kyzymdy kördüngüzbü? — Did you see my daughter?"
    ],
    [
     "Сенин үйүң барбы?",
     "Senin üyüng barby? — Do you have a house?"
    ],
    [
     "Сиздин үйүңүз барбы?",
     "Sizdin üyüngüz barby? — Do you have a house?"
    ]
   ],
   "drills": [
    [
     "Ask a friend (informal): When will you go to Germany?",
     [
      "Германияга качан барасың?"
     ]
    ],
    [
     "Ask politely (siz): When will you go to Germany?",
     [
      "Германияга качан барасыз?"
     ]
    ],
    [
     "Ask a friend (informal): Did you see my daughter?",
     [
      "Кызымды көрдүңбү?"
     ]
    ],
    [
     "Ask politely (siz): Did you see my daughter?",
     [
      "Кызымды көрдүңүзбү?"
     ]
    ],
    [
     "Ask a friend (informal): Do you watch the news?",
     [
      "Жаңылыктарды көрөсүңбү?"
     ]
    ],
    [
     "Ask politely (siz): Do you watch the news?",
     [
      "Жаңылыктарды көрөсүзбү?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Сиз, сураныч: a polite exchange",
   "lines": [
    [
     "A",
     "Германияга качан барасыз?",
     "Germaniyaga kachan barasyz? — When will you go to Germany?"
    ],
    [
     "B",
     "Мен бара баштайм.",
     "Men bara bashtaym. — I'm going to go."
    ],
    [
     "A",
     "Жаңылыктарды көрөсүзбү?",
     "Jangylyktardy körösüzbü? — Do you watch the news?"
    ],
    [
     "B",
     "Жаңылыктарды көрөм. Кызымды көрдүңүзбү?",
     "Jangylyktardy köröm. Kyzymdy kördüngüzbü? — I watch the news. Did you see my daughter?"
    ],
    [
     "A",
     "Жок. Сиздин үйүңүз барбы?",
     "Jok. Sizdin üyüngüz barby? — No. Do you have a house?"
    ],
    [
     "B",
     "Менин үйүм бар.",
     "Menin üyüm bar. — I have a house."
    ],
    [
     "A",
     "Чоң рахмат!",
     "Chong rakhmat! — Thank you very much!"
    ],
    [
     "B",
     "Сизге ыракмат!",
     "Sizge yrakmat! — Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Does A address B informally or politely?",
     "a": [
      "politely",
      "with siz"
     ]
    },
    {
     "q": "Which ending shows the polite register in 'көрөсүзбү'?",
     "a": [
      "-сүз",
      "the siz ending"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at an airport and ask an older stranger when they will travel to Germany.",
    "criteria": [
     "Uses the polite verb ending -сыз",
     "Does not use -сың"
    ],
    "model": [
     "Германияга качан барасыз?",
     "When will you go to Germany?"
    ],
    "evidence": [
     "Германияга качан барасыз?",
     "When will you go to Germany?"
    ]
   },
   {
    "prompt": "You ask your close friend, a classmate, whether they have a house.",
    "criteria": [
     "Uses сенин and the informal ending -үң",
     "Does not use сиздин or -үңүз"
    ],
    "model": [
     "Сенин үйүң барбы?",
     "Do you have a house?"
    ],
    "evidence": [
     "Сенин үйүң барбы?",
     "Do you have a house?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite advice: -шуң керек (sen) and -шыңыз керек (siz)",
  "goal": "Give advice and say what someone must do in the informal or the polite register.",
  "can": [
   "Say what a friend must do with a sen ending: ойгонушуң керек.",
   "Say what a polite “you” must do with a siz ending: тандашыңыз керек, коюшуңуз керек.",
   "Say what you want someone to understand in either register: Түшүнүшүңдү / Түшүнүшүңүздү каалайм."
  ],
  "words": [
   [
    "эрте",
    "early",
    "adv",
    "erte"
   ],
   [
    "эртең менен",
    "tomorrow morning",
    "phrase",
    "erteŋ menen"
   ],
   [
    "ойгонушуң",
    "your waking up (informal)",
    "n",
    "oygonushung"
   ],
   [
    "тандашыңыз",
    "your choosing (polite)",
    "n",
    "tandashyngyz"
   ],
   [
    "коюшуңуз",
    "your putting (polite)",
    "n",
    "koyushunguz"
   ],
   [
    "кылдаттык менен",
    "carefully",
    "phrase",
    "kyldattyk menen"
   ],
   [
    "түздөн-түз",
    "directly",
    "adv",
    "tüzdön-tüz"
   ],
   [
    "телефон аркылуу",
    "by phone",
    "phrase",
    "telefon arkyluu"
   ],
   [
    "авиакомпания",
    "airline",
    "n",
    "aviakompaniya"
   ],
   [
    "жагдай",
    "situation",
    "n",
    "jagday"
   ],
   [
    "түшүнүшүңдү",
    "that you understand (informal, object)",
    "n",
    "tüshünüshüngdü"
   ],
   [
    "түшүнүшүңүздү",
    "that you understand (polite, object)",
    "n",
    "tüshünüshüngüzdü"
   ]
  ],
  "grammar": {
   "title": "Advice and obligation in two registers: сен and сиз",
   "summary": "Эртең менен эрте ойгонушуң керек. (You have to wake up early tomorrow morning.) is informal; the polite ending is -ыңыз / -уңуз.",
   "body": [
    "To say that someone must do something, put a possessive ending on the action and close with **керек**. The ending shows who must act. For “I” it is **-уум**: **Мен ажатканага баруум керек.** (I have to go to the toilet.) For an informal “you” it is **-уң**: **Эртең менен эрте ойгонушуң керек.** (You have to wake up early tomorrow morning.)",
    "For a polite “you” the ending is **-уңуз / -ыңыз**. Written advice to travellers uses it: **Бул альянста тез-тез учкан аба каттамыңызды кылдаттык менен тандашыңыз керек.** (You should choose your Frequent Flyer airline in an alliance carefully.) Compare **… орун ээлеп коюшуңуз керек.** (… you must book.)",
    "The same two endings appear when you say what you want someone to do. Informal: **Түшүнүшүңдү каалайм.** Polite: **Түшүнүшүңүздү каалайм.** (I want you to understand.) The only difference is the register of “you”.",
    "Choose one register and keep it. A friend gets **-уң** (**ойгонушуң керек**); a traveller or a stranger addressed politely gets **-уңуз / -ыңыз** (**тандашыңыз керек**, **коюшуңуз керек**)."
   ],
   "ex": [
    [
     "Мен ажатканага баруум керек.",
     "Men ajatkanaga baruum kerek. — I have to go to the toilet."
    ],
    [
     "Эртең менен эрте ойгонушуң керек.",
     "Erteng menen erte oygonushung kerek. — You have to wake up early tomorrow morning."
    ],
    [
     "Бул альянста тез-тез учкан аба каттамыңызды кылдаттык менен тандашыңыз керек.",
     "Bul alyansta tez-tez uchkan aba kattamyngyzdy kyldattyk menen tandashyngyz kerek. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "Кандай гана жагдай болбосун, телефон аркылуу түздөн-түз авиакомпания менен орун ээлеп коюшуңуз керек.",
     "Kanday gana jagday bolbosun, telefon arkyluu tüzdön-tüz aviakompaniya menen orun eelep koyushunguz kerek. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "Түшүнүшүңдү каалайм.",
     "Tüshünüshüngdü kaalaym. — I want you to understand."
    ],
    [
     "Түшүнүшүңүздү каалайм.",
     "Tüshünüshüngüzdü kaalaym. — I want you to understand."
    ]
   ],
   "drills": [
    [
     "Tell a friend (informal): You have to wake up early tomorrow morning.",
     [
      "Эртең менен эрте ойгонушуң керек."
     ]
    ],
    [
     "Say politely (siz): You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Бул альянста тез-тез учкан аба каттамыңызды кылдаттык менен тандашыңыз керек."
     ]
    ],
    [
     "Say to a friend (informal): I want you to understand.",
     [
      "Түшүнүшүңдү каалайм."
     ]
    ],
    [
     "Say politely (siz): I want you to understand.",
     [
      "Түшүнүшүңүздү каалайм."
     ]
    ],
    [
     "Say in Kyrgyz: I have to go to the toilet.",
     [
      "Мен ажатканага баруум керек."
     ]
    ],
    [
     "Say politely (siz): In all cases, you must book by phone directly with the airline.",
     [
      "Кандай гана жагдай болбосун, телефон аркылуу түздөн-түз авиакомпания менен орун ээлеп коюшуңуз керек."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Билет алуу: booking politely",
   "lines": [
    [
     "A",
     "Германияга качан барасыз?",
     "Germaniyaga kachan barasyz? — When will you go to Germany?"
    ],
    [
     "B",
     "Эртең менен. Мага жардам керек.",
     "Erteng menen. Maga jardam kerek. — Tomorrow morning. I need help."
    ],
    [
     "A",
     "Сиз орун ээлеп коюшуңуз керек.",
     "Siz orun eelep koyushunguz kerek. — You must book a seat."
    ],
    [
     "B",
     "Телефон аркылуу?",
     "Telefon arkyluu? — By phone?"
    ],
    [
     "A",
     "Туура. Түшүнүшүңүздү каалайм.",
     "Tuura. Tüshünüshüngüzdü kaalaym. — Right. I want you to understand."
    ],
    [
     "B",
     "Чоң рахмат!",
     "Chong rakhmat! — Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "What does A say B must do?",
     "a": [
      "book a seat",
      "reserve a place"
     ]
    },
    {
     "q": "Which register does A use?",
     "a": [
      "polite",
      "siz"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a travel agent writing advice to a customer you do not know, telling them they must book by phone.",
    "criteria": [
     "Uses the polite ending -уңуз with керек",
     "Does not use the informal -уң"
    ],
    "model": [
     "Сиз орун ээлеп коюшуңуз керек.",
     "You must book a seat."
    ],
    "evidence": [
     "Сиз орун ээлеп коюшуңуз керек.",
     "You must book a seat."
    ]
   },
   {
    "prompt": "You tell your younger brother that he has to wake up early tomorrow morning.",
    "criteria": [
     "Uses the informal ending -уң with керек",
     "Does not use -уңуз"
    ],
    "model": [
     "Эртең менен эрте ойгонушуң керек.",
     "You have to wake up early tomorrow morning."
    ],
    "evidence": [
     "Эртең менен эрте ойгонушуң керек.",
     "You have to wake up early tomorrow morning."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ылайык, боюнча, жараша: citing sources and dependence",
  "goal": "Name a source and say what something depends on in formal written Kyrgyz.",
  "can": [
   "Cite information with ылайык: Берилген маалыматтарга ылайык, …",
   "Cite a person or body with боюнча: Питтмандын божомолу боюнча, …",
   "Say what something depends on with жараша: Суюктуктун өлчөмүнө жараша …"
  ],
  "words": [
   [
    "ылайык",
    "according to, in line with",
    "postp",
    "ylayyk"
   ],
   [
    "боюнча",
    "according to, regarding",
    "postp",
    "boyuncha"
   ],
   [
    "жараша",
    "depending on",
    "postp",
    "jarasha"
   ],
   [
    "баалоолорго ылайык",
    "according to estimates",
    "phrase",
    "baaloolorgo ylayyk"
   ],
   [
    "маалыматтарга ылайык",
    "according to the information",
    "phrase",
    "maalymattarga ylayyk"
   ],
   [
    "айтымы боюнча",
    "according to (what someone said)",
    "phrase",
    "aytymy boyuncha"
   ],
   [
    "божомолу боюнча",
    "according to his forecast",
    "phrase",
    "bojomolu boyuncha"
   ],
   [
    "өлчөмүнө жараша",
    "depending on the amount",
    "phrase",
    "ölchömünö jarasha"
   ],
   [
    "талаптарына жараша",
    "depending on the requirements",
    "phrase",
    "talaptaryna jarasha"
   ],
   [
    "жетекчилик",
    "leadership, authorities",
    "n",
    "jetekchilik"
   ]
  ],
  "grammar": {
   "title": "Citing sources and dependence: ылайык, боюнча, жараша",
   "summary": "Баалоолорго ылайык, … (According to estimates, …) names a source; … өлчөмүнө жараша … says what something depends on.",
   "body": [
    "Formal writing names its source before the claim. **ылайык** follows a noun in the dative and opens the sentence: **Баалоолорго ылайык, дүйнөдө кеңири колдонулган тилдердин арасынан ал экинчи менен төртүнчү орундун ортосунда турат.** (It is estimated to be between the second and fourth most commonly spoken language in the world.) Another example: **Берилген маалыматтарга ылайык, …** (According to the information provided, …).",
    "**боюнча** also names a source, but it follows a possessive noun that points to a person or body: **Питтмандын божомолу боюнча, жагдайлар кийинки аптага чейин жакшырмак эмес.** (Pittman suggested that conditions wouldn’t improve until sometime next week.) With an official body: **Парктын жетекчилигинин айтымы боюнча …** (According to park authorities …).",
    "**жараша** says what something depends on. It follows a noun with the dative ending: **Суюктуктун өлчөмүнө жараша карри \"суюк\" же \"кургак\" боло алат.** (A curry can be either “dry” or “wet” depending on the amount of liquid.) And: **Организмдин талаптарына жараша …** (depending on the requirements of the organism).",
    "Use **ылайык** and **боюнча** to say where a claim comes from, and **жараша** to say what a result varies with. In all three the phrase usually stands first, set off by a comma, and the main claim follows."
   ],
   "ex": [
    [
     "Баалоолорго ылайык, дүйнөдө кеңири колдонулган тилдердин арасынан ал экинчи менен төртүнчү орундун ортосунда турат.",
     "Baaloolorgo ylayyk, düynödö kengiri koldonulgan tilderdin arasynan al ekinchi menen törtünchü orundun ortosunda turat. — It is estimated to be between the second and fourth most commonly spoken language in the world."
    ],
    [
     "Берилген маалыматтарга ылайык, Макбет көчөсүндөгү батир газ чыкканынан улам жарылды.",
     "Berilgen maalymattarga ylayyk, Makbet köchösündögü batir gaz chykkanynan ulam jaryldy. — According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Питтмандын божомолу боюнча, жагдайлар кийинки аптага чейин жакшырмак эмес.",
     "Pittmandyn bojomolu boyuncha, jagdaylar kiyinki aptaga cheyin jakshyrmak emes. — Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Парктын жетекчилигинин айтымы боюнча аюулардан жана карышкырлардан эң аз дегенде 100 ярд/метр жана башка бардык жапайы жаныбарлардан 25 ярд/метр алыс туруу керек.",
     "Parktyn jetekchiliginin aytymy boyuncha ayuulardan jana karyshkyrlardan eng az degende 100 yard/metr jana bashka bardyk japayy janybarlardan 25 yard/metr alys turuu kerek. — According to park authorities, stay at least 100 yards/meters away from bears and wolves and 25 yards/meters from all other wild animals."
    ],
    [
     "Суюктуктун өлчөмүнө жараша карри \"суюк\" же \"кургак\" боло алат.",
     "Suyuktuktun ölchömünö jarasha karri \"suyuk\" je \"kurgak\" bolo alat. — A curry can be either \"dry\" or \"wet\" depending on the amount of liquid."
    ],
    [
     "Организмдин талаптарына жараша көздүн ар түрдүү татаалдыктагы көптөгөн түзүлүштөрү бар.",
     "Organizmdin talaptaryna jarasha közdün ar türdüü tataaldyktagy köptögön tüzülüshtörü bar. — There are many different constructions of eyes, ranging in complexity depending on the requirements of the organism."
    ]
   ],
   "drills": [
    [
     "Cite a source with ылайык: According to the information provided, an apartment on Macbeth Street exploded due to a gas leak.",
     [
      "Берилген маалыматтарга ылайык, Макбет көчөсүндөгү батир газ чыкканынан улам жарылды."
     ]
    ],
    [
     "Cite a source with ылайык: It is estimated to be between the second and fourth most commonly spoken language in the world.",
     [
      "Баалоолорго ылайык, дүйнөдө кеңири колдонулган тилдердин арасынан ал экинчи менен төртүнчү орундун ортосунда турат."
     ]
    ],
    [
     "Cite a person with боюнча: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "Питтмандын божомолу боюнча, жагдайлар кийинки аптага чейин жакшырмак эмес."
     ]
    ],
    [
     "Say with жараша: A curry can be either dry or wet depending on the amount of liquid.",
     [
      "Суюктуктун өлчөмүнө жараша карри \"суюк\" же \"кургак\" боло алат."
     ]
    ],
    [
     "Say with жараша: There are many different constructions of eyes, depending on the requirements of the organism.",
     [
      "Организмдин талаптарына жараша көздүн ар түрдүү татаалдыктагы көптөгөн түзүлүштөрү бар."
     ]
    ],
    [
     "Cite the authorities with боюнча: stay at least 100 yards/meters away from bears and wolves and 25 yards/meters from all other wild animals.",
     [
      "Парктын жетекчилигинин айтымы боюнча аюулардан жана карышкырлардан эң аз дегенде 100 ярд/метр жана башка бардык жапайы жаныбарлардан 25 ярд/метр алыс туруу керек."
     ]
    ]
   ],
   "mistake": [
    "Баалоолорго жараша, ал экинчи орунда турат.",
    "Баалоолорго ылайык, дүйнөдө кеңири колдонулган тилдердин арасынан ал экинчи менен төртүнчү орундун ортосунда турат.",
    "жараша means “depending on” and shows what a result varies with; to name the source of a claim, use ылайык or боюнча."
   ]
  },
  "dialogue": {
   "title": "Бул маалымат кайдан?",
   "lines": [
    [
     "A",
     "Бул жерде аюулар барбы?",
     "Bul jerde ayuular barby? — Are there bears here?"
    ],
    [
     "B",
     "Парктын жетекчилигинин айтымы боюнча аюулардан жана карышкырлардан эң аз дегенде 100 ярд/метр жана башка бардык жапайы жаныбарлардан 25 ярд/метр алыс туруу керек.",
     "Parktyn jetekchiliginin aytymy boyuncha ayuulardan jana karyshkyrlardan eng az degende 100 yard/metr jana bashka bardyk japayy janybarlardan 25 yard/metr alys turuu kerek. — According to park authorities, stay at least 100 yards/meters away from bears and wolves and 25 yards/meters from all other wild animals."
    ],
    [
     "A",
     "Бул маалымат кайдан?",
     "Bul maalymat kaydan? — Where is this information from?"
    ],
    [
     "B",
     "Парктын жетекчилигинин айтымы боюнча.",
     "Parktyn jetekchiliginin aytymy boyuncha. — According to the park authorities."
    ],
    [
     "A",
     "Туура, бул маалымат маанилүү.",
     "Tuura, bul maalymat maanilüü. — Right, this information is important."
    ],
    [
     "B",
     "Эң аз дегенде 100 ярд/метр алыс туруу керек.",
     "Eng az degende 100 yard/metr alys turuu kerek. — You must stay at least 100 yards/meters away."
    ]
   ],
   "qs": [
    {
     "q": "Who is the source of the advice about bears?",
     "a": [
      "the park authorities",
      "the park management"
     ]
    },
    {
     "q": "What is the minimum distance from bears and wolves?",
     "a": [
      "100 yards/meters"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual news digest of 120–150 words in formal Kyrgyz. Each sentence must name its source with ылайык or боюнча, or say what something depends on with жараша. Use the patterns of this unit and facts you have read in this course.",
   "sub": "A good answer places a source phrase with ылайык or боюнча at the start of a sentence, uses жараша for a dependency, and ends each phrase with a comma before the claim.",
   "use": [
    "ылайык",
    "боюнча",
    "жараша"
   ],
   "model": [
    "Берилген маалыматтарга ылайык, Макбет көчөсүндөгү батир газ чыкканынан улам жарылды. Деңиздеги муздун абалы тууралуу Питтмандын божомолу боюнча, жагдайлар кийинки аптага чейин жакшырмак эмес. География, топография жана атмосфералык шарттарга жараша, катаал аба ырайы дүйнөнүн ар кайсы жеринде ар кандай болушу мүмкүн. Жалпы эреже боюнча, башка өлкөдө узак убакыт туруу үчүн алдын ала виза алып коюу керек. Жүргүнчүнүн кайсы өлкөдөн келгенине жараша, визанын талаптары жана баалары да ар кандай болот. Авиокомпаниянын эрежелерине ылайык, багажды жүргүнчүсүз жөнөтүүгө болбойт. Баалоолорго ылайык, хинди тили дүйнөдө кеңири колдонулган тилдердин арасынан экинчи менен төртүнчү орундун ортосунда турат. Жакын диалекттердин саналганына же саналбаганына жараша, бул тилде сүйлөгөн адамдардын саны өзгөрөт. Суюктуктун өлчөмүнө жараша, карри \"суюк\" же \"кургак\" боло алат. Организмдин талаптарына жараша, көздүн ар түрдүү татаалдыктагы көптөгөн түзүлүштөрү бар.",
    "The model opens sentences with ылайык and боюнча to name sources, uses жараша to show dependence, and sets off each phrase with a comma."
   ]
  }
 }
]);
