import { advBlock } from './_adv.js';

// Bulgarian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BG_2 = advBlock('bg', 36, [
 {
  "level": "A1",
  "title": "Не, никой, никога: saying no",
  "goal": "Say no and negate sentences with не, никой, никога and нищо.",
  "can": [
   "Put не before the verb: Не съм сляп",
   "Use никой не and никога не for no one and never",
   "Answer a question with Не, не е"
  ],
  "words": [
   [
    "никой",
    "nobody, no one",
    "pron",
    "nikoj"
   ],
   [
    "нищо",
    "nothing",
    "pron",
    "ništo"
   ],
   [
    "никакви",
    "no, not any",
    "adj",
    "nikakvi"
   ],
   [
    "лесно",
    "easy, easily",
    "adv",
    "lesno"
   ],
   [
    "сляп",
    "blind",
    "adj",
    "sljap"
   ],
   [
    "зает",
    "busy",
    "adj",
    "zaet"
   ],
   [
    "смел",
    "brave",
    "adj",
    "smel"
   ],
   [
    "сладко",
    "sweet",
    "adv",
    "sládko"
   ],
   [
    "знае",
    "knows",
    "v",
    "znae"
   ],
   [
    "отказвай",
    "give up (imperative)",
    "v",
    "otkazvay"
   ],
   [
    "казал",
    "said (participle)",
    "v",
    "kazal"
   ],
   [
    "най-малко",
    "least",
    "adv",
    "naj-malko"
   ],
   [
    "Ни най-малко",
    "not at all",
    "phrase",
    "Ni nay-malko"
   ]
  ],
  "grammar": {
   "title": "Negation with не, никой and никога",
   "summary": "Bulgarian negates with the particle не before the verb: Не съм сляп means “I’m not blind.”",
   "body": [
    "The negative particle **не** stands directly before the verb or before the form of съм: **Не съм** сляп (“I’m not blind”) and Том **не е** зает (“Tom’s not busy”). In the past it works the same way: **Не беше** лесно (“It hasn’t been easy”).",
    "As a short answer, **Не** can be followed by the same verb: **Не, не е.** (“No, it’s not.”). Bulgarian does not remove the verb negation when a negative word is present.",
    "Words such as **никой** (no one), **никога** (never) and **нищо** (nothing) are used together with **не**: **Никой не знае** (“No one knows”), **Никога не** се отказвай! (“Never give up!”) and **Не** съм казал **нищо** (“I didn’t say anything”). Say the negative word and keep не before the verb.",
    "To say “not at all” use the fixed phrase **Ни най-малко**; to soften an adjective put не before it: **Не много** сладко (“Not too sweet”)."
   ],
   "ex": [
    [
     "Не, не е.",
     "Ne, ne e. — No, it's not."
    ],
    [
     "Не съм сляп.",
     "Ne sam slyap. — I'm not blind."
    ],
    [
     "Том не е зает.",
     "Tom ne e zaet. — Tom's not busy."
    ],
    [
     "Никой не знае.",
     "Nikoy ne znae. — No one knows."
    ],
    [
     "Никога не се отказвай!",
     "Nikoga ne se otkazvay! — Never give up!"
    ],
    [
     "Не съм казал нищо.",
     "Ne sam kazal nishto. — I didn't say anything."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: No one knows.",
     [
      "Никой не знае."
     ]
    ],
    [
     "Say in Bulgarian: Never give up!",
     [
      "Никога не се отказвай!",
      "Не се отказвайте никога!"
     ]
    ],
    [
     "Say in Bulgarian: I’m not blind.",
     [
      "Не съм сляп."
     ]
    ],
    [
     "Say in Bulgarian: Tom’s not busy.",
     [
      "Том не е зает."
     ]
    ],
    [
     "Say in Bulgarian: I didn’t say anything.",
     [
      "Не съм казал нищо."
     ]
    ],
    [
     "Say in Bulgarian: It hasn’t been easy.",
     [
      "Не беше лесно."
     ]
    ]
   ],
   "mistake": [
    "Никой знае.",
    "Никой не знае.",
    "With никой you still need не before the verb: никой не знае."
   ]
  },
  "dialogue": {
   "title": "Приключи ли?",
   "lines": [
    [
     "A",
     "Приключи ли?",
     "Priklyuchi li? — Are you done?"
    ],
    [
     "B",
     "Не, не е лесно.",
     "Ne, ne e lesno. — No, it isn't easy."
    ],
    [
     "A",
     "Том зает ли е?",
     "Tom zaet li e? — Is Tom busy?"
    ],
    [
     "B",
     "Не, Том не е зает.",
     "Ne, Tom ne e zaet. — No, Tom isn't busy."
    ],
    [
     "A",
     "Никога не се отказвай!",
     "Nikoga ne se otkazvay! — Never give up!"
    ],
    [
     "B",
     "Не съм казал нищо.",
     "Ne sam kazal nishto. — I didn't say anything."
    ]
   ],
   "qs": [
    {
     "q": "Is it easy for B?",
     "a": [
      "No",
      "No, it is not easy"
     ]
    },
    {
     "q": "Is Tom busy?",
     "a": [
      "No",
      "No, he is not busy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences saying what you are not and what no one does. Use не, никой and никога, as in the unit.",
   "sub": "A good answer uses не before the verb in every sentence and at least one of никой, никога or нищо.",
   "use": [
    "никой",
    "нищо"
   ],
   "model": [
    "Днес не съм зает, но никой не е вкъщи. Том не е тук и аз не знам къде е. Мери никога не идва рано. Никой не говори с мен. Не правя нищо. Не е лесно!",
    "The model describes one lonely day, puts не before the verb in every sentence and uses никой, никога and нищо with it."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal ти or polite вие: Моля те, моля ви",
  "goal": "Choose between the informal ти and the polite вие forms when you ask for something.",
  "can": [
   "Use Моля те with an imperative in -й for a friend",
   "Use Моля ви / Моля with a -те imperative for a stranger or several people",
   "Add ако обичате to a polite request"
  ],
  "words": [
   [
    "обичате",
    "you like (polite)",
    "v",
    "obichate"
   ],
   [
    "кажете",
    "tell (polite)",
    "v",
    "kazhete"
   ],
   [
    "говорете",
    "speak (polite)",
    "v",
    "govorete"
   ],
   [
    "говори",
    "speak (informal)",
    "v",
    "govori"
   ],
   [
    "изчакайте",
    "wait (polite)",
    "v",
    "izchakayte"
   ],
   [
    "покажи",
    "show (informal)",
    "v",
    "pokazhi"
   ],
   [
    "бавно",
    "slowly",
    "adv",
    "bavno"
   ],
   [
    "чаша",
    "glass, cup",
    "n",
    "čaša"
   ],
   [
    "сляза",
    "get off (a bus)",
    "v",
    "slyaza"
   ],
   [
    "прочети",
    "read (informal)",
    "v",
    "procheti"
   ]
  ],
  "grammar": {
   "title": "Informal ти and polite вие in requests",
   "summary": "To a friend say Моля те, кажи истината; to a stranger say Моля ви, кажете истината (both mean “Please tell the truth”).",
   "body": [
    "Bulgarian has an informal “you” (**ти**) and a polite “you” (**вие**). The pronoun that follows моля shows which one you choose: **Моля те**, кажи истината (informal) and **Моля ви**, кажете истината (polite) both mean “Please tell the truth.”",
    "The imperative changes with the address form. With **ти** the verb is short: **кажи**, **говори**, **покажи**, **прочети**. With **вие** the ending **-те** is added: **кажете**, **говорете**, **изчакайте**. Compare **Моля те, покажи** ми как се прави with **Моля, говорете** по-бавно.",
    "The polite wording often drops the pronoun and keeps only **Моля** and the -те imperative: **Моля, изчакайте тук** (“Please wait here”). To order something politely, add **ако обичате** (“if you please”): **Една чаша вода, ако обичате.**",
    "Do not mix the two sets. Use **те** with кажи and **ви** with кажете. In writing, polite **Ви** is often capitalised: **Моля Ви.**"
   ],
   "ex": [
    [
     "Моля те, кажи истината.",
     "Molya te, kazhi istinata. — Please tell the truth."
    ],
    [
     "Моля ви, кажете истината.",
     "Molya vi, kazhete istinata. — Please tell the truth."
    ],
    [
     "Моля те, говори ми на френски.",
     "Molya te, govori mi na frenski. — Please speak to me in French."
    ],
    [
     "Моля, говорете по-бавно.",
     "Molya, govorete po-bavno. — Please speak more slowly."
    ],
    [
     "Една чаша вода, ако обичате.",
     "Edna chasha voda, ako obichate. — A glass of water, please."
    ],
    [
     "Моля, изчакайте тук.",
     "Molya, izchakayte tuk. — Please wait here."
    ]
   ],
   "drills": [
    [
     "To a friend, say in Bulgarian: Please tell the truth.",
     [
      "Моля те, кажи истината."
     ]
    ],
    [
     "To a stranger, say in Bulgarian: Please tell the truth.",
     [
      "Моля ви, кажете истината."
     ]
    ],
    [
     "To a clerk (polite), say: Please speak more slowly.",
     [
      "Моля, говорете по-бавно."
     ]
    ],
    [
     "To a friend, say: Please show me how to do it.",
     [
      "Моля те, покажи ми как се прави."
     ]
    ],
    [
     "Politely ask in a café: A glass of water, please.",
     [
      "Една чаша вода, ако обичате."
     ]
    ],
    [
     "To guests (polite), say: Please wait here.",
     [
      "Моля, изчакайте тук."
     ]
    ]
   ],
   "mistake": [
    "Моля те, кажете истината.",
    "Моля те, кажи истината.",
    "Моля те goes with the informal imperative кажи; the polite кажете goes with Моля ви."
   ]
  },
  "dialogue": {
   "title": "В автобуса",
   "lines": [
    [
     "A",
     "Извинете, автобус седем две спира ли тук?",
     "Izvinete, avtobus sedem dve spira li tuk? — Excuse me, does bus number seven two stop here?"
    ],
    [
     "B",
     "Да, спира тук.",
     "Da, spira tuk. — Yes, it stops here."
    ],
    [
     "A",
     "Моля, кажете ми, когато трябва да сляза.",
     "Molya, kazhete mi, kogato tryabva da slyaza. — Please let me know when I should get off."
    ],
    [
     "B",
     "Добре. Къде отивате?",
     "Dobre. Kade otivate? — All right. Where are you going?"
    ],
    [
     "A",
     "Моля, говорете по-бавно.",
     "Molya, govorete po-bavno. — Please speak more slowly."
    ],
    [
     "B",
     "Моля, изчакайте тук.",
     "Molya, izchakayte tuk. — Please wait here."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to tell them?",
     "a": [
      "when to get off",
      "when they should get off"
     ]
    },
    {
     "q": "Do A and B use ти or вие?",
     "a": [
      "вие",
      "polite вие",
      "the polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are on a bus and ask a stranger driver to tell you when to get off. Use the polite form.",
    "criteria": [
     "Uses the polite -те imperative кажете",
     "Does not use informal те",
     "Keeps the request short and polite"
    ],
    "model": [
     "Моля, кажете ми, когато трябва да сляза.",
     "Molya, kazhete mi, kogato tryabva da slyaza. — Please let me know when I should get off."
    ],
    "evidence": [
     "Моля, кажете ми, когато трябва да сляза.",
     "Molya, kazhete mi, kogato tryabva da slyaza. — Please let me know when I should get off."
    ]
   },
   {
    "prompt": "You ask a close friend to show you how something is done. Use the informal form.",
    "criteria": [
     "Uses Моля те",
     "Uses the short imperative покажи",
     "Does not use the polite -те ending"
    ],
    "model": [
     "Моля те, покажи ми как се прави.",
     "Molya te, pokazhi mi kak se pravi. — Please show me how to do it."
    ],
    "evidence": [
     "Моля те, покажи ми как се прави.",
     "Molya te, pokazhi mi kak se pravi. — Please show me how to do it."
    ]
   },
   {
    "prompt": "In a café you order a glass of water from the waiter. Be polite.",
    "criteria": [
     "Uses ако обичате",
     "Names the item without an informal imperative"
    ],
    "model": [
     "Една чаша вода, ако обичате.",
     "Edna chasha voda, ako obichate. — A glass of water, please."
    ],
    "evidence": [
     "Една чаша вода, ако обичате.",
     "Edna chasha voda, ako obichate. — A glass of water, please."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal and informal requests: Би ли and Бихте ли",
  "goal": "Make polite requests with Бихте ли and informal ones with Би ли, matching the person you address.",
  "can": [
   "Ask a friend with Би ли … ако обичаш",
   "Ask a stranger with Бихте ли … ако обичате",
   "Use Ваша / Вашата for polite and твоя for informal"
  ],
  "words": [
   [
    "прочел",
    "read (past participle, masculine)",
    "v",
    "prochel"
   ],
   [
    "прочели",
    "read (past participle, plural)",
    "v",
    "procheli"
   ],
   [
    "любезна",
    "kind, polite",
    "adj",
    "lyubezna"
   ],
   [
    "извикала",
    "called (past participle, feminine)",
    "v",
    "izvikala"
   ],
   [
    "оставили",
    "left (past participle, plural)",
    "v",
    "ostavili"
   ],
   [
    "мира",
    "peace",
    "n",
    "mira"
   ],
   [
    "прекъсвам",
    "I interrupt",
    "v",
    "prekăsvam"
   ],
   [
    "номера",
    "the number",
    "n",
    "nomera"
   ],
   [
    "затворите",
    "you close (polite)",
    "v",
    "zatvorite"
   ],
   [
    "отвориш",
    "you open (informal)",
    "v",
    "otvorish"
   ],
   [
    "прозореца",
    "the window",
    "n",
    "prozoretsa"
   ],
   [
    "проверили",
    "checked (past participle, plural)",
    "v",
    "proverili"
   ]
  ],
  "grammar": {
   "title": "Би ли for friends, Бихте ли for strangers",
   "summary": "Би ли ми го прочел? is informal and Бихте ли ми прочели това? is polite; both mean “Could you read this for me?”",
   "body": [
    "To make a request, Bulgarian uses the question **Би ли …?** with an informal addressee and **Бихте ли …?** with a polite one. The two sentences **Би ли ми го прочел?** and **Бихте ли ми прочели това?** both mean “Could you read this for me?” The first uses ти, the second вие.",
    "The participle changes with the form. The informal request has a singular participle that agrees with the person: **прочел**, **извикала** (feminine). The polite request uses the plural **-ли**: **прочели**, **оставили**. A woman addressed politely can still be called **любезна**: **Бихте ли били така любезна …**",
    "The closing phrase follows the same rule: **ако обичаш** for a friend and **ако обичате** for a stranger: **Би ли ни оставил на мира, ако обичаш.** with a friend, but **Бихте ли ни оставили на мира, ако обичате** with a stranger.",
    "The polite possessive is capitalised **Вашата** and the informal one is **твоя**: **Може ли да ми кажете номера на Вашата стая?** is polite; **Може ли да отвориш прозореца?** is informal."
   ],
   "ex": [
    [
     "Би ли ми го прочел?",
     "Bi li mi go prochel? — Could you read this for me?"
    ],
    [
     "Бихте ли ми прочели това?",
     "Bihte li mi procheli tova? — Could you read this for me?"
    ],
    [
     "Би ли ни оставил на мира, ако обичаш.",
     "Bi li ni ostavil na mira, ako obichash. — Leave us alone, please."
    ],
    [
     "Бихте ли ни оставили на мира, ако обичате.",
     "Bihte li ni ostavili na mira, ako obichate. — Leave us alone, please."
    ],
    [
     "Може ли да отвориш прозореца?",
     "Mozhe li da otvorish prozoretsa? — Can you open the window?"
    ],
    [
     "Може ли да ми кажете номера на Вашата стая?",
     "Mozhe li da mi kazhete nomera na Vashata staya? — May I have your room number?"
    ]
   ],
   "drills": [
    [
     "Politely ask a stranger: Could you read this for me?",
     [
      "Бихте ли ми прочели това?"
     ]
    ],
    [
     "Ask a friend: Could you read this for me?",
     [
      "Би ли ми го прочел?"
     ]
    ],
    [
     "Ask a friend: Leave us alone, please.",
     [
      "Би ли ни оставил на мира, ако обичаш."
     ]
    ],
    [
     "Politely ask a stranger: Leave us alone, please.",
     [
      "Бихте ли ни оставили на мира, ако обичате."
     ]
    ],
    [
     "Politely ask a guest: May I have your room number?",
     [
      "Може ли да ми кажете номера на Вашата стая?"
     ]
    ],
    [
     "Ask a friend: Can you open the window?",
     [
      "Може ли да отвориш прозореца?"
     ]
    ]
   ],
   "mistake": [
    "Бихте ли ми го прочел?",
    "Бихте ли ми прочели това?",
    "Бихте is the polite form and takes the plural participle прочели; Би ли goes with прочел."
   ]
  },
  "dialogue": {
   "title": "В офиса",
   "lines": [
    [
     "A",
     "Извинете, че Ви прекъсвам.",
     "Izvinete, che Vi prekasvam. — Excuse me for interrupting you."
    ],
    [
     "B",
     "Моля, кажете.",
     "Molya, kazhete. — Please, go ahead."
    ],
    [
     "A",
     "Бихте ли ми прочели това?",
     "Bihte li mi procheli tova? — Could you read this for me?"
    ],
    [
     "B",
     "Да, разбира се.",
     "Da, razbira se. — Yes, of course."
    ],
    [
     "A",
     "Може ли да ми кажете номера на Вашата стая?",
     "Mozhe li da mi kazhete nomera na Vashata staya? — May I have your room number?"
    ],
    [
     "B",
     "Много ви благодаря!",
     "Mnogo vi blagodarya! — Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "How does A open the conversation?",
     "a": [
      "by excusing the interruption",
      "Excuse me for interrupting you"
     ]
    },
    {
     "q": "What does A ask B to read?",
     "a": [
      "this",
      "something"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At a hotel reception you ask a guest politely for their room number.",
    "criteria": [
     "Uses the polite Може ли да ми кажете",
     "Uses the capitalised Вашата",
     "Does not use informal ти forms"
    ],
    "model": [
     "Може ли да ми кажете номера на Вашата стая?",
     "Mozhe li da mi kazhete nomera na Vashata staya? — May I have your room number?"
    ],
    "evidence": [
     "Може ли да ми кажете номера на Вашата стая?",
     "Mozhe li da mi kazhete nomera na Vashata staya? — May I have your room number?"
    ]
   },
   {
    "prompt": "You ask a close friend to read something aloud for you. Use the informal form.",
    "criteria": [
     "Uses Би ли, not Бихте ли",
     "Uses the singular participle прочел"
    ],
    "model": [
     "Би ли ми го прочел?",
     "Bi li mi go prochel? — Could you read this for me?"
    ],
    "evidence": [
     "Би ли ми го прочел?",
     "Bi li mi go prochel? — Could you read this for me?"
    ]
   },
   {
    "prompt": "A stranger next to you keeps talking and you ask them politely to leave you alone.",
    "criteria": [
     "Uses Бихте ли",
     "Uses ако обичате",
     "Does not use the informal ако обичаш"
    ],
    "model": [
     "Бихте ли ни оставили на мира, ако обичате.",
     "Bihte li ni ostavili na mira, ako obichate. — Leave us alone, please."
    ],
    "evidence": [
     "Бихте ли ни оставили на мира, ако обичате.",
     "Bihte li ni ostavili na mira, ako obichate. — Leave us alone, please."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite address and titles: господин, госпожо, Извинете",
  "goal": "Address people with господин and госпожо and choose Извинете or Извинявай to match the situation.",
  "can": [
   "Greet a woman with Добър ден, госпожо",
   "Address a man with господине or господин + surname",
   "Use Извинете, че Ви прекъсвам politely and Извинявай, че те прекъсвам informally"
  ],
  "words": [
   [
    "госпожо",
    "madam (vocative)",
    "n",
    "gospozho"
   ],
   [
    "госпожа",
    "Mrs, Miss",
    "n",
    "gospozha"
   ],
   [
    "господине",
    "sir (vocative)",
    "n",
    "gospodine"
   ],
   [
    "господин",
    "Mr, sir",
    "n",
    "gospodín"
   ],
   [
    "рестото",
    "the change (money)",
    "n",
    "restoto"
   ],
   [
    "забравихте",
    "you forgot (polite)",
    "v",
    "zabravihte"
   ],
   [
    "извинявайте",
    "excuse me (polite)",
    "v",
    "izvinyavayte"
   ],
   [
    "извинявай",
    "sorry (informal)",
    "v",
    "izvinjavaj"
   ],
   [
    "бихте",
    "you would (polite)",
    "v",
    "bihte"
   ],
   [
    "маслото",
    "the oil, the butter",
    "n",
    "masloto"
   ],
   [
    "телефонът",
    "the telephone",
    "n",
    "telefonat"
   ],
   [
    "работи",
    "works",
    "v",
    "raboti"
   ],
   [
    "медът",
    "the honey",
    "n",
    "medat"
   ]
  ],
  "grammar": {
   "title": "Titles and polite address",
   "summary": "Polite Bulgarian uses a title and the вие form: Забравихте си рестото, господине! (“You forgot your change, mister!”)",
   "body": [
    "Titles are used with the polite вие form. A man is addressed as **господине** and a woman as **госпожо**: **Добър ден, госпожо!** and **Забравихте си рестото, господине!** In the second sentence the verb **забравихте** is the polite вие form.",
    "Before a surname the title is **господин** or **госпожа**: **Телефонът не работи, господин Тамори.** and **Госпожа Уайт е харесвана от всички.**",
    "Apologies change with the address too. **Извинявай** is informal: **Извинявай, че те прекъсвам.** **Извинете** and **Извинявайте** are polite: **Извинете, че Ви прекъсвам.** and **Извинявайте, бихте ли проверили маслото.** Notice **те** with the informal and **Ви** with the polite.",
    "With friends and family Bulgarian uses first names and ти. Choose a title only for someone you do not know well or want to respect."
   ],
   "ex": [
    [
     "Добър ден, госпожо!",
     "Dobar den, gospozho! — Good day Miss!"
    ],
    [
     "Забравихте си рестото, господине!",
     "Zabravihte si restoto, gospodine! — You forgot your change, mister!"
    ],
    [
     "Телефонът не работи, господин Тамори.",
     "Telefonat ne raboti, gospodin Tamori. — The telephone does not work mister Tamori."
    ],
    [
     "Извинявай, че те прекъсвам.",
     "Izvinyavay, che te prekasvam. — Excuse me for interrupting you."
    ],
    [
     "Извинете, че Ви прекъсвам.",
     "Izvinete, che Vi prekasvam. — Excuse me for interrupting you."
    ],
    [
     "Извинявайте, бихте ли проверили маслото.",
     "Izvinyavayte, bihte li proverili masloto. — Excuse me, please check the oil."
    ]
   ],
   "drills": [
    [
     "Greet a woman politely: Good day Miss!",
     [
      "Добър ден, госпожо!"
     ]
    ],
    [
     "Tell a customer politely: You forgot your change, mister!",
     [
      "Забравихте си рестото, господине!"
     ]
    ],
    [
     "Say to Mr Tamori: The telephone does not work.",
     [
      "Телефонът не работи, господин Тамори."
     ]
    ],
    [
     "To a friend, say: Sorry for interrupting you.",
     [
      "Извинявай, че те прекъсвам."
     ]
    ],
    [
     "To a stranger, say: Excuse me for interrupting you.",
     [
      "Извинете, че Ви прекъсвам."
     ]
    ],
    [
     "Politely ask a mechanic to check the oil.",
     [
      "Извинявайте, бихте ли проверили маслото."
     ]
    ]
   ],
   "mistake": [
    "Извинявай, че Ви прекъсвам.",
    "Извинете, че Ви прекъсвам.",
    "Ви is polite and goes with Извинете; Извинявай goes with те."
   ]
  },
  "dialogue": {
   "title": "В магазина",
   "lines": [
    [
     "A",
     "Добър ден, госпожо!",
     "Dobar den, gospozho! — Good day Miss!"
    ],
    [
     "B",
     "Добър ден! Извинете, къде е медът?",
     "Dobar den! Izvinete, kade e medat? — Good day! Excuse me, where is the honey?"
    ],
    [
     "A",
     "Тук е, госпожо.",
     "Tuk e, gospozho. — It is here, madam."
    ],
    [
     "B",
     "Благодаря. Колко струва това?",
     "Blagodarya. Kolko struva tova? — Thank you. How much does this cost?"
    ],
    [
     "A",
     "Забравихте си рестото, господине!",
     "Zabravihte si restoto, gospodine! — You forgot your change, mister!"
    ],
    [
     "B",
     "Много ви благодаря!",
     "Mnogo vi blagodarya! — Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask about?",
     "a": [
      "the honey",
      "where the honey is"
     ]
    },
    {
     "q": "How does the clerk address B at the end?",
     "a": [
      "господине",
      "sir",
      "mister"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You enter a shop and greet a woman clerk politely.",
    "criteria": [
     "Uses a title",
     "Uses госпожо in the vocative"
    ],
    "model": [
     "Добър ден, госпожо!",
     "Dobar den, gospozho! — Good day Miss!"
    ],
    "evidence": [
     "Добър ден, госпожо!",
     "Dobar den, gospozho! — Good day Miss!"
    ]
   },
   {
    "prompt": "A customer walks away and leaves his change. Call after him politely.",
    "criteria": [
     "Uses the polite verb забравихте",
     "Addresses him as господине"
    ],
    "model": [
     "Забравихте си рестото, господине!",
     "Zabravihte si restoto, gospodine! — You forgot your change, mister!"
    ],
    "evidence": [
     "Забравихте си рестото, господине!",
     "Zabravihte si restoto, gospodine! — You forgot your change, mister!"
    ]
   },
   {
    "prompt": "You report to Mr Tamori at work that the telephone is broken.",
    "criteria": [
     "Uses the title господин",
     "Uses the surname after the title"
    ],
    "model": [
     "Телефонът не работи, господин Тамори.",
     "Telefonat ne raboti, gospodin Tamori. — The telephone does not work mister Tamori."
    ],
    "evidence": [
     "Телефонът не работи, господин Тамори.",
     "Telefonat ne raboti, gospodin Tamori. — The telephone does not work mister Tamori."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Emphasis and focus: е този, който and не … а",
  "goal": "Put a word in focus with е този, който and contrast ideas with не … а and не толкова … колкото.",
  "can": [
   "Say Аз съм този, който … to stress the doer",
   "Contrast with не какво … а как",
   "Use не толкова … колкото"
  ],
  "words": [
   [
    "този",
    "this one, the one",
    "pron",
    "tózi"
   ],
   [
    "значение",
    "importance, meaning",
    "n",
    "značénie"
   ],
   [
    "мързелът",
    "laziness (with article)",
    "n",
    "marzelat"
   ],
   [
    "болестта",
    "the illness",
    "n",
    "bolestta"
   ],
   [
    "повали",
    "knocked down",
    "v",
    "povali"
   ],
   [
    "сигурно",
    "certain, surely",
    "adv",
    "sígurno"
   ],
   [
    "спомним",
    "we remember",
    "v",
    "spomnim"
   ],
   [
    "гладни",
    "hungry (plural)",
    "adj",
    "gladni"
   ],
   [
    "посетих",
    "I visited",
    "v",
    "posetih"
   ],
   [
    "омъжи",
    "marries",
    "v",
    "omazhi"
   ],
   [
    "спаси",
    "saved",
    "v",
    "spasi"
   ],
   [
    "четеш",
    "you read",
    "v",
    "chetesh"
   ]
  ],
  "grammar": {
   "title": "Focus with е този, който and не … а",
   "summary": "To stress who did something, say Аз съм този, който спаси Том (“I’m the one who saved Tom”).",
   "body": [
    "To put the doer in focus, use **е този, който** (“is the one who”): **Алистър е този, който уби Барбара** (“It was Alister who killed Barbara”) and **Аз съм този, който спаси Том.** The relative word **който** introduces what the focused person did.",
    "To focus on a contrast, use **не … а** (“not … but”): **От значение е не какво четеш, а как четеш.** The focus word comes right after **не** and after **а**.",
    "Use **не толкова … колкото** for “not so much … as”: **Не толкова болестта го повали, колкото мързелът.**",
    "A short opening can stress a fact. **Сигурно е, че** Луси ще се омъжи… and **Добре е да** си спомним… put the judgement first and the content after."
   ],
   "ex": [
    [
     "Алистър е този, който уби Барбара.",
     "Alistar e tozi, koyto ubi Barbara. — It was Alister who killed Barbara."
    ],
    [
     "Аз съм този, който спаси Том.",
     "Az sam tozi, koyto spasi Tom. — I'm the one who saved Tom."
    ],
    [
     "От значение е не какво четеш, а как четеш.",
     "Ot znachenie e ne kakvo chetesh, a kak chetesh. — It is not what you read but how you read that matters."
    ],
    [
     "Не толкова болестта го повали, колкото мързелът.",
     "Ne tolkova bolestta go povali, kolkoto marzelat. — It is not his illness that ruined him so much as his idleness."
    ],
    [
     "Тогава посетих музея за първи път.",
     "Togava posetih muzeya za parvi pat. — It was the first time that I visited the museum."
    ],
    [
     "Добре е да си спомним за онези, които си лягат гладни.",
     "Dobre e da si spomnim za onezi, koito si lyagat gladni. — It is good to remember those who go to bed hungry."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: It was Alister who killed Barbara.",
     [
      "Алистър е този, който уби Барбара."
     ]
    ],
    [
     "Say in Bulgarian: I’m the one who saved Tom.",
     [
      "Аз съм този, който спаси Том."
     ]
    ],
    [
     "Say in Bulgarian: It is not what you read but how you read that matters.",
     [
      "От значение е не какво четеш, а как четеш."
     ]
    ],
    [
     "Say in Bulgarian: It is not his illness that ruined him so much as his idleness.",
     [
      "Не толкова болестта го повали, колкото мързелът."
     ]
    ],
    [
     "Say in Bulgarian: It was the first time that I visited the museum.",
     [
      "Тогава посетих музея за първи път."
     ]
    ]
   ],
   "mistake": [
    "Аз съм този, които спаси Том.",
    "Аз съм този, който спаси Том.",
    "Here the speaker is one person, so the relative word is the singular който; които is plural (онези, които)."
   ]
  },
  "dialogue": {
   "title": "Кой спаси Том?",
   "lines": [
    [
     "A",
     "Кой спаси Том?",
     "Koy spasi Tom? — Who saved Tom?"
    ],
    [
     "B",
     "Аз съм този, който спаси Том.",
     "Az sam tozi, koyto spasi Tom. — I'm the one who saved Tom."
    ],
    [
     "A",
     "Алистър е този, който уби Барбара.",
     "Alistar e tozi, koyto ubi Barbara. — It was Alister who killed Barbara."
    ],
    [
     "B",
     "Сигурно е, че никой не знае.",
     "Sigurno e, che nikoy ne znae. — It is certain that no one knows."
    ],
    [
     "A",
     "Добре е да си спомним за онези, които си лягат гладни.",
     "Dobre e da si spomnim za onezi, koito si lyagat gladni. — It is good to remember those who go to bed hungry."
    ],
    [
     "B",
     "От значение е не какво четеш, а как четеш.",
     "Ot znachenie e ne kakvo chetesh, a kak chetesh. — It is not what you read but how you read that matters."
    ]
   ],
   "qs": [
    {
     "q": "Who says they saved Tom?",
     "a": [
      "B",
      "speaker B"
     ]
    },
    {
     "q": "What matters according to the last line?",
     "a": [
      "how you read",
      "how you read, not what you read"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences about who did something and what matters most. Use е този, който, не … а and не толкова … колкото. Aim for 80 to 150 words if you can add your own attested sentences.",
   "sub": "A good answer uses е този, който at least once and one не … а contrast.",
   "use": [
    "този",
    "значение"
   ],
   "model": [
    "Миналата зима в нашата къща избухна пожар и всички казваха, че баща ми е този, който ни е спасил. Той обаче винаги повтаря, че не той, а малката ми сестра е тази, която първа е забелязала дима и е събудила цялото семейство. Аз съм този, който се обади на пожарната, но признавам, че треперех не толкова от студ, колкото от страх. По-късно разбрахме, че причината за пожара е била не старата печка, а една забравена свещ в хола. Изгубихме много вещи, но от значение е не какво сме изгубили, а че всички сме живи и здрави. Оттогава смятам, че в труден момент на човек му помага не толкова силата, колкото спокойствието.",
    "The model tells one story in six connected sentences, focuses the doer with е този, който and е тази, която, and contrasts ideas with не … а and не толкова … колкото."
   ]
  }
 }
]);
