import { advBlock } from './_adv.js';

// Bulgarian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BG = advBlock('bg', 29, [
 {
  "level": "A2",
  "title": "Прилича на майка си: describing people",
  "goal": "Describe what a person looks like and say whom they resemble.",
  "can": [
   "Say whom someone resembles with прилича на: Сестра ми прилича на баба ми",
   "Describe hair, height and features with има and е с: Том има дълга коса, Той е с руса коса",
   "Make adjectives agree with the noun: дълъг нос, дълга коса"
  ],
  "words": [
   [
    "прилича на",
    "looks like, resembles",
    "phrase",
    "prilicha na"
   ],
   [
    "коса",
    "hair",
    "n",
    "kosa"
   ],
   [
    "дълъг",
    "long",
    "adj",
    "dalag"
   ],
   [
    "нос",
    "nose",
    "n",
    "nos"
   ],
   [
    "руса",
    "blond (feminine form)",
    "adj",
    "rusa"
   ],
   [
    "висок",
    "tall",
    "adj",
    "visok"
   ],
   [
    "красив",
    "handsome, beautiful",
    "adj",
    "krasiv"
   ],
   [
    "млада",
    "young (feminine form)",
    "adj",
    "mlada"
   ],
   [
    "баба",
    "grandmother",
    "n",
    "baba"
   ],
   [
    "младеж",
    "young man",
    "n",
    "mladezh"
   ],
   [
    "очи",
    "eyes",
    "n",
    "ochi"
   ],
   [
    "ръст",
    "height, stature",
    "n",
    "rast"
   ]
  ],
  "grammar": {
   "title": "Describing people: прилича на, има and е с",
   "summary": "Use прилича на to say whom someone resembles: Сестра ми прилича на баба ми (My sister resembles my grandmother).",
   "body": [
    "To say that one person looks like another, use **прилича на** followed by the person: **Сестра ми прилича на баба ми.** (My sister resembles my grandmother.) The verb takes the normal present endings, so to a friend you say **приличаш**: **Мисля, че приличаш на Том.** (I think you look like Tom.) Put **не** in front for the negative: **Том не прилича много на брат си.**",
    "For a feature such as hair or a nose, use **има** (has) with an adjective and a noun: **Том има дълга коса.** (Tom's hair is long.) **Тя има дълъг нос.** (She has a long nose.) The adjective comes before the noun and agrees with it: **нос** is masculine, so **дълъг**; **коса** is feminine, so **дълга**.",
    "A second pattern is **е с** (is with) plus the feature: **Той е с руса коса.** (He has blond hair.) Here **руса** is feminine because it agrees with **коса**, not with the man.",
    "For build and age, use **съм** with an adjective. Feminine adjectives end in **-а**: **Том е красив младеж.** (Tom is a handsome guy.) but **Мария е млада и красива.** (Mary is young and beautiful.) Height uses **висок** (tall) and the noun **ръст**: **Мъжът беше среден на ръст.** (The man was of normal height.)"
   ],
   "ex": [
    [
     "Сестра ми прилича на баба ми.",
     "Sestra mi prilicha na baba mi. — My sister resembles my grandmother."
    ],
    [
     "Том не прилича много на брат си.",
     "Tom ne prilicha mnogo na brat si. — Tom doesn't look much like his brother."
    ],
    [
     "Том има дълга коса.",
     "Tom ima dalga kosa. — Tom's hair is long."
    ],
    [
     "Тя има дълъг нос.",
     "Tya ima dalag nos. — She has a long nose."
    ],
    [
     "Той е с руса коса.",
     "Toy e s rusa kosa. — He has blond hair."
    ],
    [
     "Мария е млада и красива.",
     "Mariya e mlada i krasiva. — Mary is young and beautiful."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: My sister resembles my mother.",
     [
      "Сестра ми прилича на майка ми."
     ]
    ],
    [
     "Say in Bulgarian, using има: Tom's hair is long.",
     [
      "Том има дълга коса."
     ]
    ],
    [
     "Say in Bulgarian, using е с: He has blond hair.",
     [
      "Той е с руса коса."
     ]
    ],
    [
     "Say in Bulgarian: She has a long nose.",
     [
      "Тя има дълъг нос."
     ]
    ],
    [
     "Say in Bulgarian: Mary is young and beautiful.",
     [
      "Мария е млада и красива."
     ]
    ],
    [
     "Say in Bulgarian: I think you look like Tom.",
     [
      "Мисля, че приличаш на Том."
     ]
    ]
   ],
   "mistake": [
    "Том има дълъг коса.",
    "Том има дълга коса.",
    "коса is feminine, so the adjective must take the feminine ending: дълга, not дълъг."
   ]
  },
  "dialogue": {
   "title": "Семейна снимка",
   "lines": [
    [
     "A",
     "Кой е този младеж?",
     "Koy e tozi mladezh? — Who is this young man?"
    ],
    [
     "B",
     "Това е брат ми.",
     "Tova e brat mi. — This is my brother."
    ],
    [
     "A",
     "Не прилича много на теб.",
     "Ne prilicha mnogo na teb. — He doesn't look much like you."
    ],
    [
     "B",
     "Да, той е висок и е с руса коса.",
     "Da, toy e visok i e s rusa kosa. — Yes, he is tall and has blond hair."
    ],
    [
     "A",
     "А сестра ти?",
     "A sestra ti? — And your sister?"
    ],
    [
     "B",
     "Сестра ми прилича на баба ми. Тя има дълга коса.",
     "Sestra mi prilicha na baba mi. Tya ima dalga kosa. — My sister resembles my grandmother. She has long hair."
    ],
    [
     "A",
     "Тя е много красива.",
     "Tya e mnogo krasiva. — She is very beautiful."
    ],
    [
     "B",
     "Благодаря!",
     "Blagodarya! — Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Whom does the sister resemble?",
     "a": [
      "her grandmother",
      "the grandmother",
      "grandmother"
     ]
    },
    {
     "q": "What colour is the brother's hair?",
     "a": [
      "blond",
      "blonde"
     ]
    }
   ]
  },
  "text": {
   "title": "Моето семейство",
   "kind": "Story",
   "paras": [
    [
     "Моята майка е красива. Сестра ми прилича на майка ми. Тя има дълга коса.",
     "Moyata mayka e krasiva. Sestra mi prilicha na mayka mi. Tya ima dalga kosa. — My mother is beautiful. My sister resembles my mother. She has long hair."
    ],
    [
     "Брат ми е висок и е с руса коса. Той прилича на баща ми.",
     "Brat mi e visok i e s rusa kosa. Toy prilicha na bashta mi. — My brother is tall and has blond hair. He looks like my father."
    ],
    [
     "Баба ми не е млада, но е много красива. Всички казват, че сестра ми прилича на нея.",
     "Baba mi ne e mlada, no e mnogo krasiva. Vsichki kazvat, che sestra mi prilicha na neya. — My grandmother is not young, but she is very beautiful. Everyone says that my sister looks like her."
    ]
   ],
   "qs": [
    {
     "q": "Whom does the sister look like in the first paragraph?",
     "a": [
      "her mother",
      "the mother",
      "mother"
     ]
    },
    {
     "q": "What does the brother look like?",
     "a": [
      "tall with blond hair",
      "tall and blond"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe two members of your family: whom they look like, their hair and their height.",
   "sub": "A good answer uses прилича на at least once, describes hair with има or е с, and makes each adjective agree with its noun.",
   "use": [
    "прилича на",
    "коса",
    "висок"
   ],
   "model": [
    "Сестра ми прилича на баба ми. Тя има дълга коса. Брат ми е висок и е с руса коса. Той не прилича много на нея. Мисля, че приличам на баща ми.",
    "The model uses both има and е с, and keeps дълга and руса feminine to agree with коса."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Първо, после, накрая: telling events in order",
  "goal": "Tell a short story about the past with the events in a clear order.",
  "can": [
   "Order events with първо, после, тогава and накрая / най-накрая",
   "Link two actions with преди да and след като",
   "Say that something happened за първи път"
  ],
  "words": [
   [
    "първо",
    "first, firstly",
    "adv",
    "parvo"
   ],
   [
    "после",
    "then, afterwards, later",
    "adv",
    "posle"
   ],
   [
    "накрая",
    "in the end, finally",
    "adv",
    "nakraya"
   ],
   [
    "най-накрая",
    "at last",
    "adv",
    "nay-nakraya"
   ],
   [
    "тогава",
    "then, at that time",
    "adv",
    "togava"
   ],
   [
    "преди да",
    "before (doing)",
    "conj",
    "predi da"
   ],
   [
    "след като",
    "after (something happened)",
    "conj",
    "sled kato"
   ],
   [
    "за първи път",
    "for the first time",
    "phrase",
    "za parvi pat"
   ],
   [
    "лампата",
    "the lamp, the light",
    "n",
    "lampata"
   ],
   [
    "музея",
    "the museum",
    "n",
    "muzeya"
   ],
   [
    "свърша",
    "to finish (perfective)",
    "v",
    "svarsha"
   ],
   [
    "спечелих",
    "I won",
    "v",
    "spechelih"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: първо, после, преди да, след като",
   "summary": "Put events in order with first and then: Пиша, а после чета (I write and then I read).",
   "body": [
    "The simplest sequence words are adverbs: **първо** (first), **после** (then, afterwards) and **накрая** (in the end). They usually open the sentence or clause: **Първо трябва да свърша нещо.** (I have something to do first.) **Пиша, а после чета.** (I write and then I read.) **Накрая спечелих.** (I ended up winning.)",
    "**Най-накрая** means \"at last\", after waiting: **Най-накрая, автобусът спря.** (At last, the bus stopped.) **Тогава** means \"then, at that time\" and points back to a moment already mentioned: **Тогава посетих музея за първи път.** (It was the first time that I visited the museum.) Note **за първи път**, \"for the first time\".",
    "To say one action comes before another, use **преди да** with the verb in its present form, even when the story is in the past: **Изключи лампата, преди да си легнеш.** (Turn off the light before you go to bed.) and **Родителите ми се бяха нахранили, преди да се прибера.** (My parents had already eaten by the time I got home.) In the second example the story is past, but the verb after **преди да** is still **се прибера**.",
    "To say one action comes after another, use **след като** with a past verb: **След като го обясни на френски, Том каза същото и на английски.** (After Tom explained it in French, he said the same thing in English.) A comma separates the two clauses."
   ],
   "ex": [
    [
     "Първо трябва да свърша нещо.",
     "Parvo tryabva da svarsha neshto. — I have something to do first."
    ],
    [
     "Пиша, а после чета.",
     "Pisha, a posle cheta. — I write and then I read."
    ],
    [
     "Тогава посетих музея за първи път.",
     "Togava posetih muzeya za parvi pat. — It was the first time that I visited the museum."
    ],
    [
     "Изключи лампата, преди да си легнеш.",
     "Izklyuchi lampata, predi da si legnesh. — Turn off the light before you go to bed."
    ],
    [
     "След като го обясни на френски, Том каза същото и на английски.",
     "Sled kato go obyasni na frenski, Tom kaza sashtoto i na angliyski. — After Tom explained it in French, he said the same thing in English."
    ],
    [
     "Най-накрая, автобусът спря.",
     "Nay-nakraya, avtobusat sprya. — At last, the bus stopped."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: I write and then I read.",
     [
      "Пиша, а после чета.",
      "Пиша и после чета."
     ]
    ],
    [
     "Say in Bulgarian, starting with най-накрая: At last, the bus stopped.",
     [
      "Най-накрая, автобусът спря.",
      "Най-накрая автобусът спря."
     ]
    ],
    [
     "Say in Bulgarian: Turn off the light before you go to bed.",
     [
      "Изключи лампата, преди да си легнеш.",
      "Изключи лампата преди да си легнеш."
     ]
    ],
    [
     "Say in Bulgarian, using накрая: I ended up winning.",
     [
      "Накрая спечелих."
     ]
    ],
    [
     "Say in Bulgarian, starting with първо: I have something to do first.",
     [
      "Първо трябва да свърша нещо."
     ]
    ],
    [
     "Say in Bulgarian: Raise your hand before you answer.",
     [
      "Вдигни ръка преди да отговориш.",
      "Вдигни ръка, преди да отговориш."
     ]
    ]
   ],
   "mistake": [
    "Родителите ми се бяха нахранили, преди да се прибрах.",
    "Родителите ми се бяха нахранили, преди да се прибера.",
    "After преди да the verb keeps its present form (се прибера), even in a story about the past."
   ]
  },
  "dialogue": {
   "title": "Как мина денят?",
   "lines": [
    [
     "A",
     "Как мина вчера?",
     "Kak mina vchera? — How did yesterday go?"
    ],
    [
     "B",
     "Добре. Първо отидох до библиотеката с Том.",
     "Dobre. Parvo otidoh do bibliotekata s Tom. — Fine. First I went to the library with Tom."
    ],
    [
     "A",
     "А после?",
     "A posle? — And then?"
    ],
    [
     "B",
     "После отидохме в музея. Тогава го видях за първи път.",
     "Posle otidohme v muzeya. Togava go vidyah za parvi pat. — Then we went to the museum. That was the first time I saw it."
    ],
    [
     "A",
     "Хареса ли ти?",
     "Haresa li ti? — Did you like it?"
    ],
    [
     "B",
     "Много! След като излязохме от музея, отидохме на кино.",
     "Mnogo! Sled kato izlyazohme ot muzeya, otidohme na kino. — Very much! After we came out of the museum, we went to the cinema."
    ],
    [
     "A",
     "Кога се прибра?",
     "Koga se pribra? — When did you get home?"
    ],
    [
     "B",
     "Най-накрая се прибрах много късно.",
     "Nay-nakraya se pribrah mnogo kasno. — In the end I got home very late."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "to the library",
      "the library",
      "library"
     ]
    },
    {
     "q": "What did they do after the museum?",
     "a": [
      "went to the cinema",
      "the cinema",
      "cinema"
     ]
    }
   ]
  },
  "text": {
   "title": "Един летен следобед",
   "kind": "Story",
   "paras": [
    [
     "Един горещ летен следобед тя реши да заведе приятеля си в една ферма извън града. Първо отидоха до гарата.",
     "Edin goresht leten sledobed tya reshi da zavede priyatelya si v edna ferma izvan grada. Parvo otidoha do garata. — One hot summer afternoon she decided to take her boyfriend to a farm outside the town. First they went to the station."
    ],
    [
     "Пристигнаха там преди обяд. Тогава той видя ферма за първи път.",
     "Pristignaha tam predi obyad. Togava toy vidya ferma za parvi pat. — They arrived there before noon. That was the first time he saw a farm."
    ],
    [
     "След като се нахраниха, те се разходиха. Най-накрая се прибраха много късно.",
     "Sled kato se nahraniha, te se razhodiha. Nay-nakraya se pribraha mnogo kasno. — After they had eaten, they went for a walk. At last they got home very late."
    ]
   ],
   "qs": [
    {
     "q": "Where did she take her boyfriend?",
     "a": [
      "to a farm",
      "a farm outside the town",
      "a farm"
     ]
    },
    {
     "q": "When did they arrive?",
     "a": [
      "before noon",
      "before midday"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Трябва да, можеш да: obligation and advice",
  "goal": "Say what you or others must, should, may and must not do, and give advice.",
  "can": [
   "Express obligation and advice with трябва да + verb: Трябва да учиш повече",
   "Say what someone must not do with не трябва да",
   "Give permission with можеш да and recommend with по-добре е да"
  ],
  "words": [
   [
    "трябва да",
    "must, have to, should",
    "phrase",
    "tryabva da"
   ],
   [
    "не трябва да",
    "must not, should not",
    "phrase",
    "ne tryabva da"
   ],
   [
    "по-добре",
    "better",
    "adv",
    "po-dobre"
   ],
   [
    "отново",
    "again",
    "adv",
    "otnovo"
   ],
   [
    "зеленчуци",
    "vegetables",
    "n",
    "zelenchutsi"
   ],
   [
    "истината",
    "the truth",
    "n",
    "istinata"
   ],
   [
    "почивам",
    "to rest (with си)",
    "v",
    "pochivam"
   ],
   [
    "спиш",
    "you sleep",
    "v",
    "spish"
   ],
   [
    "уча",
    "to study, to learn",
    "v",
    "ucha"
   ],
   [
    "тръгваш",
    "you leave, you set off",
    "v",
    "tragvash"
   ],
   [
    "откажеш",
    "you give up (with се)",
    "v",
    "otkazhesh"
   ],
   [
    "помислиш",
    "you think (it over)",
    "v",
    "pomislish"
   ]
  ],
  "grammar": {
   "title": "Obligation and advice: трябва да, не трябва да, можеш да",
   "summary": "Трябва да + a verb expresses obligation or advice: Трябва да учиш повече (You must study more).",
   "body": [
    "**Трябва** (it is necessary) never changes. The person is shown by the verb after **да**: **Трябва да уча френски.** (I have to study French.) **Трябва да учиш повече.** (You must study more.) **Том трябва да си отиде.** (Tom has to go.) Bulgarian has no infinitive, so **да** + a present form does that job.",
    "The same pattern gives advice: **Трябва да ядеш повече зеленчуци.** (You should eat more vegetables.) Start with **мисля, че** to sound less direct: **Мисля, че трябва да си помислиш отново.** (I think you should reconsider that.)",
    "Put **не** before **трябва** to say that something should not be done: **Не трябва да ходиш.** (You shouldn't go.) **Не трябва да се предавате.** (You must not give up.)",
    "To give permission, use **можеш да** (you may): **Можеш да отидеш.** and **Можеш да тръгваш.** (You may go.) To recommend one option, use **по-добре е да**: **Мисля, че е по-добре да се откажеш.** (I think you'd better give up.)"
   ],
   "ex": [
    [
     "Трябва да учиш повече.",
     "Tryabva da uchish poveche. — You must study more."
    ],
    [
     "Трябва да ядеш повече зеленчуци.",
     "Tryabva da yadesh poveche zelenchutsi. — You should eat more vegetables."
    ],
    [
     "Не трябва да ходиш.",
     "Ne tryabva da hodish. — You shouldn't go."
    ],
    [
     "Можеш да тръгваш.",
     "Mozhesh da tragvash. — You may go."
    ],
    [
     "Мисля, че е по-добре да се откажеш.",
     "Mislya, che e po-dobre da se otkazhesh. — I think you'd better give up."
    ],
    [
     "Мисля, че трябва да си помислиш отново.",
     "Mislya, che tryabva da si pomislish otnovo. — I think you should reconsider that."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: I have to study French.",
     [
      "Трябва да уча френски."
     ]
    ],
    [
     "Say in Bulgarian: You should sleep.",
     [
      "Трябва да спиш."
     ]
    ],
    [
     "Say in Bulgarian: You shouldn't go.",
     [
      "Не трябва да ходиш."
     ]
    ],
    [
     "Say in Bulgarian, using можеш да and отидеш: You may go.",
     [
      "Можеш да отидеш."
     ]
    ],
    [
     "Say in Bulgarian, using почивам: I have to rest.",
     [
      "Трябва да си почивам."
     ]
    ],
    [
     "Say in Bulgarian: I have to know the truth.",
     [
      "Трябва да знам истината."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Какво да правя?",
   "lines": [
    [
     "A",
     "Много съм уморен. Какво да правя?",
     "Mnogo sam umoren. Kakvo da pravya? — I'm very tired. What should I do?"
    ],
    [
     "B",
     "Трябва да спиш повече.",
     "Tryabva da spish poveche. — You should sleep more."
    ],
    [
     "A",
     "Но трябва да уча френски.",
     "No tryabva da ucha frenski. — But I have to study French."
    ],
    [
     "B",
     "Не трябва да учиш толкова много.",
     "Ne tryabva da uchish tolkova mnogo. — You shouldn't study so much."
    ],
    [
     "A",
     "А утре мога ли да отида на работа?",
     "A utre moga li da otida na rabota? — And can I go to work tomorrow?"
    ],
    [
     "B",
     "Можеш да отидеш, но първо трябва да си почиваш.",
     "Mozhesh da otidesh, no parvo tryabva da si pochivash. — You may go, but first you have to rest."
    ],
    [
     "A",
     "Мисля, че си абсолютно прав.",
     "Mislya, che si absolyutno prav. — I think you're absolutely right."
    ]
   ],
   "qs": [
    {
     "q": "What does B advise A to do?",
     "a": [
      "sleep more",
      "to sleep more",
      "rest"
     ]
    },
    {
     "q": "What does A have to study?",
     "a": [
      "French"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is tired and stressed before an exam. Write a note of advice of 80–100 words: what they must do, what they should not do and what they may do.",
   "sub": "A good answer uses трябва да with the right verb endings, at least one не трябва да, one можеш да, and a softer recommendation with по-добре е да.",
   "use": [
    "трябва да",
    "не трябва да",
    "по-добре"
   ],
   "model": [
    "Здравей, Мария! Знам, че изпитът е в петък и че си много уморена. Първо, трябва да спиш повече, защото без сън не можеш да учиш добре. Не трябва да учиш цяла нощ и не трябва да пиеш толкова много кафе. Трябва да ядеш повече зеленчуци и да пиеш вода. Тази вечер можеш да отидеш на кино с приятели или да слушаш музика. Ако имаш въпроси, можеш да ми звъннеш утре сутринта. Мисля, че е по-добре да си почиваш малко всеки ден, отколкото да учиш без почивка. Не се притеснявай, ще се справиш!",
    "The model moves from obligation to prohibition, permission and a gentle recommendation, always with да + the \"you\" form."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Бил ли си някога…? experiences",
  "goal": "Ask and answer questions about life experiences and things not done yet.",
  "can": [
   "Ask about experience with някога: Бил ли си някога в Кобе?",
   "Say never and not yet with никога не съм and още не съм + participle",
   "Talk about the time up to now with досега"
  ],
  "words": [
   [
    "някога",
    "ever",
    "adv",
    "nyakoga"
   ],
   [
    "никога",
    "never",
    "adv",
    "nikoga"
   ],
   [
    "досега",
    "until now, so far",
    "adv",
    "dosega"
   ],
   [
    "още не",
    "not yet",
    "phrase",
    "oshte ne"
   ],
   [
    "чужбина",
    "abroad, foreign countries",
    "n",
    "chuzhbina"
   ],
   [
    "дъга",
    "rainbow",
    "n",
    "daga"
   ],
   [
    "пътувал",
    "travelled (participle)",
    "v",
    "patuval"
   ],
   [
    "опитвала",
    "tried (feminine participle)",
    "v",
    "opitvala"
   ],
   [
    "започнала",
    "started (feminine participle)",
    "v",
    "zapochnala"
   ],
   [
    "всъщност",
    "actually",
    "adv",
    "vsashtnost"
   ],
   [
    "пътешествия",
    "trips, journeys",
    "n",
    "pateshestviya"
   ],
   [
    "красиво",
    "beautiful (neuter form)",
    "adj",
    "krasivo"
   ]
  ],
  "grammar": {
   "title": "Experiences: някога, никога не съм, още не съм, досега",
   "summary": "Ask about experiences with the perfect and някога: Бил ли си някога в Кобе? (Have you ever been to Kobe?)",
   "body": [
    "Life experience uses the perfect, **съм** + past participle, which you met at A2. To ask \"have you ever\", add **някога** (ever) and put **ли** after the participle: **Бил ли си някога в Кобе?** (Have you ever been to Kobe?) A woman is asked with a feminine participle: **Опитвала ли си всъщност?** (Have you actually ever tried it?)",
    "For \"never\", Bulgarian uses **никога** and also **не** before the verb; the negation is doubled: **Никога не съм виждал дъга.** (I've never seen a rainbow.) A woman says **виждала**: **Никога не съм виждала нещо толкова красиво.** (I've never seen anything so beautiful.)",
    "For \"not yet\", use **още не съм** + participle: **Още не съм започнала.** (I haven't started yet.) A short object pronoun goes between **съм** and the participle: **Трябва да си призная, че още не съм я чел.** (I must confess I haven't read it yet.)",
    "**Досега** means \"until now, so far\": **Аз досега винаги съм пътувал с влак.** (Until now, I've always traveled by train.) It also works with a negative: **Такова растение досега не съм виждал.** (I haven't seen this kind of plant before.)"
   ],
   "ex": [
    [
     "Като стана дума за пътешествия, бил ли си някога в Кобе?",
     "Kato stana duma za pateshestviya, bil li si nyakoga v Kobe? — Speaking about trips, have you ever been to Kobe?"
    ],
    [
     "Никога не съм виждал дъга.",
     "Nikoga ne sam vizhdal daga. — I've never seen a rainbow."
    ],
    [
     "Никога не съм виждала нещо толкова красиво.",
     "Nikoga ne sam vizhdala neshto tolkova krasivo. — I've never seen anything so beautiful."
    ],
    [
     "Трябва да си призная, че още не съм я чел.",
     "Tryabva da si priznaya, che oshte ne sam ya chel. — I must confess I haven't read it yet."
    ],
    [
     "Аз досега винаги съм пътувал с влак.",
     "Az dosega vinagi sam patuval s vlak. — Until now, I've always traveled by train."
    ],
    [
     "Още не съм започнала.",
     "Oshte ne sam zapochnala. — I haven't started yet."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian (a man speaking): I've never seen a rainbow.",
     [
      "Никога не съм виждал дъга."
     ]
    ],
    [
     "Say in Bulgarian (a woman speaking): I haven't started yet.",
     [
      "Още не съм започнала."
     ]
    ],
    [
     "Say in Bulgarian (a man speaking): Until now, I've always traveled by train.",
     [
      "Аз досега винаги съм пътувал с влак.",
      "Досега винаги съм пътувал с влак."
     ]
    ],
    [
     "Ask a woman in Bulgarian, using всъщност: Have you actually ever tried it?",
     [
      "Опитвала ли си всъщност?"
     ]
    ],
    [
     "Say in Bulgarian (a man speaking): I've never lied to you.",
     [
      "Никога не съм те лъгал."
     ]
    ],
    [
     "Say in Bulgarian: He has never been abroad.",
     [
      "Никога не е ходил в чужбина."
     ]
    ]
   ],
   "mistake": [
    "Никога съм виждал дъга.",
    "Никога не съм виждал дъга.",
    "Bulgarian keeps не before the verb as well as никога: the negation is doubled."
   ]
  },
  "dialogue": {
   "title": "Пътешествия",
   "lines": [
    [
     "A",
     "Бил ли си някога в Япония?",
     "Bil li si nyakoga v Yaponiya? — Have you ever been to Japan?"
    ],
    [
     "B",
     "Не, никога не съм ходил в чужбина. А ти?",
     "Ne, nikoga ne sam hodil v chuzhbina. A ti? — No, I've never been abroad. And you?"
    ],
    [
     "A",
     "Аз бях в Кобе миналата година.",
     "Az byah v Kobe minalata godina. — I was in Kobe last year."
    ],
    [
     "B",
     "Харесва ли ти Япония?",
     "Haresva li ti Yaponiya? — How do you like Japan?"
    ],
    [
     "A",
     "Много! Никога не съм виждал нещо толкова красиво.",
     "Mnogo! Nikoga ne sam vizhdal neshto tolkova krasivo. — Very much! I've never seen anything so beautiful."
    ],
    [
     "B",
     "Аз досега винаги съм пътувал с влак.",
     "Az dosega vinagi sam patuval s vlak. — Until now, I've always traveled by train."
    ],
    [
     "A",
     "Трябва да отидеш!",
     "Tryabva da otidesh! — You have to go!"
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been abroad?",
     "a": [
      "no",
      "never"
     ]
    },
    {
     "q": "Where was A last year?",
     "a": [
      "in Kobe",
      "Kobe",
      "Japan"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Каза, че…: reporting what people said",
  "goal": "Report what someone said, asked or promised.",
  "can": [
   "Report statements with каза, че and ми каза, че, keeping the original tense",
   "Report yes/no questions with дали or with ли: Питай Том дали говори френски",
   "Talk about promises with обещавам да and обещай ми, че"
  ],
  "words": [
   [
    "каза",
    "said, told",
    "v",
    "kaza"
   ],
   [
    "попита",
    "asked",
    "v",
    "popita"
   ],
   [
    "дали",
    "whether, if",
    "conj",
    "dali"
   ],
   [
    "обещавам",
    "I promise",
    "v",
    "obeshtavam"
   ],
   [
    "обещанията",
    "the promises",
    "n",
    "obeshtaniyata"
   ],
   [
    "съжалявам",
    "I'm sorry",
    "v",
    "sazhalyavam"
   ],
   [
    "бърза",
    "is in a hurry",
    "v",
    "barza"
   ],
   [
    "заминава",
    "is leaving, is going away",
    "v",
    "zaminava"
   ],
   [
    "свободен",
    "free",
    "adj",
    "svoboden"
   ],
   [
    "идната",
    "next (feminine form)",
    "adj",
    "idnata"
   ],
   [
    "неделя",
    "Sunday",
    "n",
    "nedelya"
   ],
   [
    "съгласна",
    "willing, in agreement (feminine form)",
    "adj",
    "saglasna"
   ]
  ],
  "grammar": {
   "title": "Reported speech: каза, че and попита дали",
   "summary": "Report a statement with каза, че: Том каза, че бърза (Tom said that he was in a hurry).",
   "body": [
    "Report a statement with **каза, че** (said that). Bulgarian keeps the tense the speaker used, where English shifts it into the past: **Том каза, че бърза.** (Tom said that he was in a hurry.) Here **бърза** is present. A future stays future: **Том каза, че ще дойдеш.** (Tom said you'd come.)",
    "To say whom they told, add a short pronoun: **ми каза** (told me): **Той ми каза, че заминава във Франция през юни.** (He told me that he would go to France in June.) **Мери ми каза, че вече не обича съпруга си.** Again the reported verb is present.",
    "Report a yes/no question with **дали** (whether, if): **Питай Том дали говори френски.** (Ask Tom if he can speak French.) You can also keep the question particle **ли** after the questioned word: **Тя ме попита ще бъда ли свободен идната неделя.** (She asked me if I would be free next Sunday.)",
    "Promises use **обещавам да** + verb, or **обещай ми, че** + clause: **Обещавам да го донеса обратно.** (I promise I'll bring it right back.) **Обещай ми, че няма да му кажеш за това!** (Promise me that you won't tell him about this!)"
   ],
   "ex": [
    [
     "Том каза, че бърза.",
     "Tom kaza, che barza. — Tom said that he was in a hurry."
    ],
    [
     "Той ми каза, че заминава във Франция през юни.",
     "Toy mi kaza, che zaminava vav Frantsiya prez yuni. — He told me that he would go to France in June."
    ],
    [
     "Мери ми каза, че вече не обича съпруга си.",
     "Meri mi kaza, che veche ne obicha sapruga si. — Mary told me that she didn't love her husband anymore."
    ],
    [
     "Питай Том дали говори френски.",
     "Pitay Tom dali govori frenski. — Ask Tom if he can speak French."
    ],
    [
     "Тя ме попита ще бъда ли свободен идната неделя.",
     "Tya me popita shte bada li svoboden idnata nedelya. — She asked me if I would be free next Sunday."
    ],
    [
     "Обещай ми, че няма да му кажеш за това!",
     "Obeshtay mi, che nyama da mu kazhesh za tova! — Promise me that you won't tell him about this!"
    ]
   ],
   "drills": [
    [
     "Report in Bulgarian: Tom said that he was in a hurry.",
     [
      "Том каза, че бърза."
     ]
    ],
    [
     "Report in Bulgarian (you = ти): Tom said you'd come.",
     [
      "Том каза, че ще дойдеш."
     ]
    ],
    [
     "Say in Bulgarian, using дали: Ask Tom if he can speak French.",
     [
      "Питай Том дали говори френски."
     ]
    ],
    [
     "Say in Bulgarian: I promise I'll bring it right back.",
     [
      "Обещавам да го донеса обратно."
     ]
    ],
    [
     "Say in Bulgarian: I'm sorry I asked.",
     [
      "Съжалявам, че попитах."
     ]
    ],
    [
     "Report in Bulgarian: Mary said she was willing to do the driving.",
     [
      "Мери каза, че е съгласна да шофира."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Какво каза Том?",
   "lines": [
    [
     "A",
     "Говори ли с Том?",
     "Govori li s Tom? — Did you talk to Tom?"
    ],
    [
     "B",
     "Да. Той ми каза, че заминава във Франция през юни.",
     "Da. Toy mi kaza, che zaminava vav Frantsiya prez yuni. — Yes. He told me that he was going to France in June."
    ],
    [
     "A",
     "Наистина ли? Попита ли го дали Мери ще ходи с него?",
     "Naistina li? Popita li go dali Meri shte hodi s nego? — Really? Did you ask him whether Mary would go with him?"
    ],
    [
     "B",
     "Да. Той каза, че още не знае.",
     "Da. Toy kaza, che oshte ne znae. — Yes. He said that he didn't know yet."
    ],
    [
     "A",
     "А каза ли нещо за мен?",
     "A kaza li neshto za men? — And did he say anything about me?"
    ],
    [
     "B",
     "Каза, че ще дойде да те види.",
     "Kaza, che shte doyde da te vidi. — He said that he would come to see you."
    ],
    [
     "A",
     "Обеща ли?",
     "Obeshta li? — Did he promise?"
    ],
    [
     "B",
     "Да. Но Том често не спазва обещанията си.",
     "Da. No Tom chesto ne spazva obeshtaniyata si. — Yes. But Tom often doesn't keep his promises."
    ]
   ],
   "qs": [
    {
     "q": "When is Tom going to France?",
     "a": [
      "in June",
      "June"
     ]
    },
    {
     "q": "Does Tom always keep his promises?",
     "a": [
      "no",
      "not often",
      "he often does not"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Иска ми се да бях…: wishes and regrets",
  "goal": "Express wishes about the present, regrets about the past and imagined results.",
  "can": [
   "Wish for something unreal with иска ми се да + past form: Иска ми се да бях богат",
   "Regret the past with иска ми се да бях + participle and де да",
   "Describe an unreal past result with щях да: Без твоята помощ щях да потъна"
  ],
  "words": [
   [
    "иска ми се",
    "I wish, I would like",
    "phrase",
    "iska mi se"
   ],
   [
    "де да",
    "if only",
    "phrase",
    "de da"
   ],
   [
    "щях да",
    "I would have (unreal result)",
    "phrase",
    "shtyah da"
   ],
   [
    "богат",
    "rich",
    "adj",
    "bogat"
   ],
   [
    "речник",
    "dictionary",
    "n",
    "rechnik"
   ],
   [
    "вярно",
    "true",
    "adj",
    "vyarno"
   ],
   [
    "потъна",
    "to drown, to sink",
    "v",
    "potana"
   ],
   [
    "забелязал",
    "noticed (participle)",
    "v",
    "zabelyazal"
   ],
   [
    "загазил",
    "got into trouble (participle)",
    "v",
    "zagazil"
   ],
   [
    "нещата",
    "things",
    "n",
    "neshtata"
   ],
   [
    "можех",
    "I could, I was able",
    "v",
    "mozheh"
   ],
   [
    "желание",
    "wish",
    "n",
    "zhelanie"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal situations: иска ми се да, де да, щях да",
   "summary": "Wish for something that is not true with иска ми се да + a past form: Иска ми се да бях богат (I wish I were rich).",
   "body": [
    "To wish that the present were different, use **иска ми се да** with a past form of the verb, which here refers to now: **Иска ми се да бях богат.** (I wish I were rich.) **Иска ми се да имах добър френски речник.** (I wish I had a good French dictionary.) The past form **бях**, **имах** signals that the wish is unreal.",
    "To regret the past, use **иска ми се да бях** + past participle: **Иска ми се да го бях знаел.** (I wish I'd known.) A woman uses the feminine participle: **Иска ми се да бях говорила повече на френски.** (I wish I could have spoken more French.)",
    "**Де да** (if only) is a short, emotional way to say the same: **Де да беше вярно!** (If only it were true!) Like **иска ми се да**, it takes the past form.",
    "For an imagined result that did not happen, use **щях да** + verb: **Без твоята помощ щях да потъна.** (Without your help, I would have drowned.) The unreal condition uses **ако** + **бях** + participle: **Ако не бях забелязал, щях да ти кажа.** (If I hadn't noticed, I would have told you.) The negative result uses **нямаше да**: **Ако тогава можех да говоря френски, нямаше да съм загазил.**"
   ],
   "ex": [
    [
     "Иска ми се да бях богат.",
     "Iska mi se da byah bogat. — I wish I were rich."
    ],
    [
     "Иска ми се да имах добър френски речник.",
     "Iska mi se da imah dobar frenski rechnik. — I wish I had a good French dictionary."
    ],
    [
     "Иска ми се да го бях знаел.",
     "Iska mi se da go byah znael. — I wish I'd known."
    ],
    [
     "Де да беше вярно!",
     "De da beshe vyarno! — If only it were true!"
    ],
    [
     "Без твоята помощ щях да потъна.",
     "Bez tvoyata pomosht shtyah da potana. — Without your help, I would have drowned."
    ],
    [
     "Ако тогава можех да говоря френски, нямаше да съм загазил.",
     "Ako togava mozheh da govorya frenski, nyamashe da sam zagazil. — If I'd been able to speak French then, I wouldn't have gotten into trouble."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian (a man speaking): I wish I were rich.",
     [
      "Иска ми се да бях богат."
     ]
    ],
    [
     "Say in Bulgarian (a man speaking): I wish I'd known.",
     [
      "Иска ми се да го бях знаел."
     ]
    ],
    [
     "Say in Bulgarian, using де да: If only it were true!",
     [
      "Де да беше вярно!"
     ]
    ],
    [
     "Say in Bulgarian: Without your help, I would have drowned.",
     [
      "Без твоята помощ щях да потъна."
     ]
    ],
    [
     "Say in Bulgarian: I wish things could get back to normal.",
     [
      "Иска ми се нещата да са пак както си бяха."
     ]
    ],
    [
     "Say in Bulgarian: I wish I had a good French dictionary.",
     [
      "Иска ми се да имах добър френски речник."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Де да можех!",
   "lines": [
    [
     "A",
     "Том заминава за Бостън утре.",
     "Tom zaminava za Bostan utre. — Tom is leaving for Boston tomorrow."
    ],
    [
     "B",
     "Наистина ли? Иска ми се да го бях знаел.",
     "Naistina li? Iska mi se da go byah znael. — Really? I wish I'd known."
    ],
    [
     "A",
     "Щях да ти кажа, но и аз разбрах днес.",
     "Shtyah da ti kazha, no i az razbrah dnes. — I would have told you, but I only found out today too."
    ],
    [
     "B",
     "Де да можех и аз да отида!",
     "De da mozheh i az da otida! — If only I could go too!"
    ],
    [
     "A",
     "Защо не отидеш?",
     "Zashto ne otidesh? — Why don't you go?"
    ],
    [
     "B",
     "Нямам пари. Иска ми се да бях богат.",
     "Nyamam pari. Iska mi se da byah bogat. — I don't have money. I wish I were rich."
    ],
    [
     "A",
     "Може да измислим нещо.",
     "Mozhe da izmislim neshto. — We can work something out."
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom going?",
     "a": [
      "to Boston",
      "Boston"
     ]
    },
    {
     "q": "Why can't B go?",
     "a": [
      "he has no money",
      "no money"
     ]
    }
   ]
  },
  "text": {
   "title": "Де да бях започнал по-рано",
   "kind": "Opinion",
   "paras": [
    [
     "Иска ми се да бях говорил повече на френски в училище. Тогава не учех и мислех, че нямам нужда от него.",
     "Iska mi se da byah govoril poveche na frenski v uchilishte. Togava ne ucheh i misleh, che nyamam nuzhda ot nego. — I wish I had spoken more French at school. I wasn't studying then, and I thought I didn't need it."
    ],
    [
     "Ако тогава можех да говоря френски, нямаше да съм загазил. Без помощта на един приятел щях да потъна.",
     "Ako togava mozheh da govorya frenski, nyamashe da sam zagazil. Bez pomoshtta na edin priyatel shtyah da potana. — If I'd been able to speak French then, I wouldn't have gotten into trouble. Without a friend's help I would have gone under."
    ],
    [
     "Сега уча френски всеки ден. Де да бях започнал по-рано!",
     "Sega ucha frenski vseki den. De da byah zapochnal po-rano! — Now I study French every day. If only I had started earlier!"
    ]
   ],
   "qs": [
    {
     "q": "What does the writer regret?",
     "a": [
      "not speaking more French at school",
      "not studying French at school",
      "not speaking more French"
     ]
    },
    {
     "q": "What does the writer do now?",
     "a": [
      "studies French every day",
      "studies French"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Помоли ме да…: requests and warnings",
  "goal": "Ask others to act, report requests and warnings, and offer help politely.",
  "can": [
   "Say what you want someone else to do: Искам да си оправиш стаята",
   "Report requests and warnings with помоли … да and предупреди … да не",
   "Offer and ask leave with нека and позволи ми да"
  ],
  "words": [
   [
    "помоли",
    "asked (someone to do something)",
    "v",
    "pomoli"
   ],
   [
    "нека",
    "let (me, us)",
    "particle",
    "neka"
   ],
   [
    "позволи ми",
    "allow me",
    "phrase",
    "pozvoli mi"
   ],
   [
    "предупреди",
    "warned",
    "v",
    "predupredi"
   ],
   [
    "доклад",
    "report",
    "n",
    "doklad"
   ],
   [
    "блуза",
    "blouse, shirt",
    "n",
    "bluza"
   ],
   [
    "преведеш",
    "you translate",
    "v",
    "prevedesh"
   ],
   [
    "представя",
    "to introduce (present)",
    "v",
    "predstavya"
   ],
   [
    "оправиш",
    "you tidy, you fix",
    "v",
    "opravish"
   ],
   [
    "обясня",
    "I explain",
    "v",
    "obyasnya"
   ]
  ],
  "grammar": {
   "title": "Requests and advice: искам да си, помоли … да, нека",
   "summary": "To want someone else to act, change the verb after да: Искам да си оправиш стаята (I want you to clean your room).",
   "body": [
    "English says \"I want **you** to…\", but Bulgarian shows the other person only through the verb ending after **да**: **Искам да си оправиш стаята.** (I want you to clean your room.) Compare **Искам да отида.** (I want to go.) A politer form is **бих искала да**: **Бих искала да преведеш този доклад на френски.** (I'd like you to translate this report into French.)",
    "To report a request, use **помоли** + the person + **да** + verb: **Помоли Том да ти обясни.** (Ask Tom to explain it.) The person asked can be a short pronoun: **Сестра ми ме помоли да ѝ купя една китайска блуза, когато отида в Пекин.**",
    "A warning is reported with **предупреди** + person + **да не**: **Майка ми ме предупреди да не се омъжвам за теб.** (My mother warned me not to marry you.) The **не** comes after **да**.",
    "**Нека** offers your help or suggests something: **Нека помогна.** (Let me help.) **Нека те представя на Том.** (Let me introduce you to Tom.) **Нека не говорим повече за това.** (Let's not talk about it anymore.) A more formal way to ask leave is **позволи ми да**: **Позволи ми да обясня.** (Allow me to explain.)"
   ],
   "ex": [
    [
     "Искам да си оправиш стаята.",
     "Iskam da si opravish stayata. — I want you to clean your room."
    ],
    [
     "Бих искала да преведеш този доклад на френски.",
     "Bih iskala da prevedesh tozi doklad na frenski. — I'd like you to translate this report into French."
    ],
    [
     "Сестра ми ме помоли да ѝ купя една китайска блуза, когато отида в Пекин.",
     "Sestra mi me pomoli da i kupya edna kitayska bluza, kogato otida v Pekin. — My sister asked me to buy her one Chinese shirt when I go to Beijing."
    ],
    [
     "Майка ми ме предупреди да не се омъжвам за теб.",
     "Mayka mi me predupredi da ne se omazhvam za teb. — My mother warned me not to marry you."
    ],
    [
     "Нека те представя на Том.",
     "Neka te predstavya na Tom. — Let me introduce you to Tom."
    ],
    [
     "Позволи ми да обясня.",
     "Pozvoli mi da obyasnya. — Allow me to explain."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: I want you to clean your room.",
     [
      "Искам да си оправиш стаята."
     ]
    ],
    [
     "Say in Bulgarian, using помоли: Ask Tom to explain it.",
     [
      "Помоли Том да ти обясни."
     ]
    ],
    [
     "Say in Bulgarian, using нека: Let me help.",
     [
      "Нека помогна."
     ]
    ],
    [
     "Say in Bulgarian, to one person: Allow me to explain.",
     [
      "Позволи ми да обясня."
     ]
    ],
    [
     "Say in Bulgarian, using нека: Let's not talk about it anymore.",
     [
      "Нека не говорим повече за това."
     ]
    ],
    [
     "Say in Bulgarian: I want you to tell me everything you know about what's happening.",
     [
      "Искам да ми кажеш всичко, което знаеш за станалото."
     ]
    ]
   ],
   "mistake": [
    "Искам ти да си оправиш стаята.",
    "Искам да си оправиш стаята.",
    "Bulgarian does not add a pronoun for \"you\" after искам; the ending -иш on the verb after да already shows who should act."
   ]
  },
  "dialogue": {
   "title": "Докладът",
   "lines": [
    [
     "A",
     "Бих искала да преведеш този доклад на френски.",
     "Bih iskala da prevedesh tozi doklad na frenski. — I'd like you to translate this report into French."
    ],
    [
     "B",
     "Добре. Кога трябва да е готов?",
     "Dobre. Koga tryabva da e gotov? — All right. When does it have to be ready?"
    ],
    [
     "A",
     "Утре. Шефът ме помоли да му го дам преди обяд.",
     "Utre. Shefat me pomoli da mu go dam predi obyad. — Tomorrow. The boss asked me to give it to him before noon."
    ],
    [
     "B",
     "Нека първо прочета доклада.",
     "Neka parvo procheta doklada. — Let me read the report first."
    ],
    [
     "A",
     "Разбира се. Ако ти трябва помощ, питай.",
     "Razbira se. Ako ti tryabva pomosht, pitay. — Of course. If you need help, just ask."
    ],
    [
     "B",
     "Позволи ми да ти задам един въпрос.",
     "Pozvoli mi da ti zadam edin vapros. — Allow me to ask you one question."
    ],
    [
     "A",
     "Да, разбира се.",
     "Da, razbira se. — Yes, of course."
    ]
   ],
   "qs": [
    {
     "q": "What does A want B to do?",
     "a": [
      "translate the report into French",
      "translate the report",
      "translate a report"
     ]
    },
    {
     "q": "When does the boss want the report?",
     "a": [
      "tomorrow before noon",
      "tomorrow",
      "before noon"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 100–130 words to a colleague passing on what your boss asked you both to do and what she warned you against, and offer to help.",
   "sub": "A good answer reports a request with помоли … да, a warning with предупреди … да не, and offers help with нека or позволи ми да.",
   "use": [
    "помоли",
    "предупреди",
    "нека"
   ],
   "model": [
    "Здравей, Иван! Днес те нямаше на срещата, затова ти пиша накратко какво стана. Шефката ни помоли да преведем доклада на френски до петък. Помоли ме също да ти кажа, че новите данни трябва да бъдат в първата част. Предупреди ни да не закъсняваме, защото клиентите чакат превода в понеделник сутринта. Освен това ни предупреди да не променяме нищо в текста, без да я питаме. Знам, че тази седмица си много зает. Нека ти помогна с първата част, а ти можеш да започнеш с втората. Ако нещо не е ясно, позволи ми да обясня какво точно трябва да направим. Свободен съм утре следобед и можем да поработим заедно един час. Искам да ми кажеш, ако имаш други въпроси. До утре! Том",
    "The model reports a request and a warning, then moves to нека and позволи ми да to offer help politely."
   ]
  }
 }
]);
