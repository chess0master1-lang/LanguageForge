import { advBlock } from './_adv.js';

// Macedonian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MK_2 = advBlock('mk', 35, [
 {
  "level": "A1",
  "title": "Saying no: не, нема да, никој, ништо",
  "goal": "Negate a statement with не, say what will not happen with нема да, and say nobody or nothing with никој and ништо.",
  "can": [
   "Say Не е тешко. (It's not difficult.) and Не сум на работа денес. (I am off duty today.)",
   "Say Нема да се вратам. (I'm not coming back.)",
   "Say Никој не може да влезе. (No one can get in.) and Ништо не може да се направи. (Nothing can be done.)"
  ],
  "words": [
   [
    "безбедно",
    "safe",
    "adj",
    "bezbedno"
   ],
   [
    "никој",
    "nobody, no one",
    "pron",
    "nikoj"
   ],
   [
    "ништо",
    "nothing",
    "pron",
    "ništo"
   ],
   [
    "вратам",
    "I return, I come back",
    "v",
    "vratam"
   ],
   [
    "избор",
    "choice",
    "n",
    "izbor"
   ],
   [
    "шанса",
    "chance",
    "n",
    "šansa"
   ],
   [
    "одговор",
    "answer",
    "n",
    "odgovor"
   ],
   [
    "проблем",
    "problem",
    "n",
    "próblem"
   ],
   [
    "музика",
    "music",
    "n",
    "muzika"
   ],
   [
    "влезе",
    "to enter",
    "v",
    "vleze"
   ],
   [
    "најде",
    "to find",
    "v",
    "najde"
   ]
  ],
  "grammar": {
   "title": "Negation: не before the verb, нема да for will not, никој and ништо",
   "summary": "Macedonian puts не before the verb (Не е тешко., “It's not difficult.”), нема да for the future (Нема да се вратам., “I'm not coming back.”), and pairs никој and ништо with не.",
   "body": [
    "The basic negative is **не** placed directly before the verb: **Не** е тешко. (It's not difficult.), Таа **не** сака да работи. (She doesn't like to work.), **Не** сум на работа денес. (I am off duty today.). With сум the не stands before the form of сум.",
    "For what will not happen use **нема да** plus the verb: **Нема да** се вратам. (I'm not coming back.) and Нема да биде во ред. (It will not be fine.). The ќе of the positive future is replaced by нема.",
    "**Никој** (nobody) and **ништо** (nothing) are used together with не before the verb, so the sentence has a double negative: Никој **не** може да влезе. (No one can get in.), Ништо **не** може да се направи. (Nothing can be done.).",
    "Remember the three patterns: не + verb for ordinary denial, нема да + verb for the future, and никој / ништо + не for nobody and nothing."
   ],
   "ex": [
    [
     "Не е тешко.",
     "ne e teško. — It's not difficult."
    ],
    [
     "Не сум на работа денес.",
     "ne sum na rabota denes. — I am off duty today."
    ],
    [
     "Таа не сака да работи.",
     "taa ne saka da raboti. — She doesn't like to work."
    ],
    [
     "Нема да се вратам.",
     "nema da se vratam. — I'm not coming back."
    ],
    [
     "Никој не може да влезе.",
     "nikoj ne može da vleze. — No one can get in."
    ],
    [
     "Ништо не може да се направи.",
     "ništo ne može da se napravi. — Nothing can be done."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: It's not difficult.",
     [
      "Не е тешко."
     ]
    ],
    [
     "Say in Macedonian: I am off duty today.",
     [
      "Не сум на работа денес."
     ]
    ],
    [
     "Say in Macedonian: She doesn't like to work.",
     [
      "Таа не сака да работи."
     ]
    ],
    [
     "Say in Macedonian: I'm not coming back.",
     [
      "Нема да се вратам."
     ]
    ],
    [
     "Say in Macedonian: No one can get in.",
     [
      "Никој не може да влезе."
     ]
    ],
    [
     "Say in Macedonian: Nothing can be done.",
     [
      "Ништо не може да се направи."
     ]
    ]
   ],
   "mistake": [
    "Никој може да влезе.",
    "Никој не може да влезе.",
    "Никој and ништо are always used with не before the verb in Macedonian; without не the sentence is wrong."
   ]
  },
  "dialogue": {
   "title": "Не е тешко",
   "lines": [
    [
     "A",
     "Тешко ли е?",
     "teško li e? — Is it difficult?"
    ],
    [
     "B",
     "Не е тешко.",
     "ne e teško. — It's not difficult."
    ],
    [
     "A",
     "Никој ли е таму?",
     "nikoj li e tamu? — Is anyone there?"
    ],
    [
     "B",
     "Нема никој таму.",
     "nema nikoj tamu. — There's nobody there."
    ],
    [
     "A",
     "Што ќе правиме?",
     "što ḱe pravime? — What shall we do?"
    ],
    [
     "B",
     "Ништо не може да се направи.",
     "ništo ne može da se napravi. — Nothing can be done."
    ]
   ],
   "qs": [
    {
     "q": "Is it difficult?",
     "a": [
      "No",
      "It is not difficult"
     ]
    },
    {
     "q": "Is anyone there?",
     "a": [
      "No",
      "Nobody is there"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short sentences saying what is not so: something that is not difficult, something that will not happen, and that nobody or nothing is involved. Use не, нема да and никој or ништо.",
   "sub": "A good answer uses не before the verb, нема да for the future, and никој or ништо together with не.",
   "use": [
    "никој",
    "ништо"
   ],
   "model": [
    "Не е тешко. Нема да се вратам. Никој не може да влезе. Ништо не може да се направи.",
    "The model uses не, нема да, никој and ништо in four short sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: Ти and Вие in thanks and apologies (Ти благодарам, Ви благодарам, извини, извинете)",
  "goal": "Thank and apologise in the informal ти form to a friend and in the polite Вие form to a stranger.",
  "can": [
   "Say Ти благодарам за тоа. to a friend and Многу Ви благодарам. politely",
   "Say Извини, … to a friend and Извинете, … to a stranger",
   "Use те for “you” informally and Ве / Ви politely"
  ],
  "words": [
   [
    "извини",
    "sorry (to one friend)",
    "phrase",
    "izvini"
   ],
   [
    "извинете",
    "excuse me (polite)",
    "phrase",
    "izvinete"
   ],
   [
    "прекинав",
    "I interrupted",
    "v",
    "prekinav"
   ],
   [
    "затворени",
    "closed",
    "adj",
    "zatvoreni"
   ],
   [
    "морам",
    "I have to",
    "v",
    "moram"
   ],
   [
    "одам",
    "I go",
    "v",
    "odam"
   ],
   [
    "дома",
    "home",
    "adv",
    "doma"
   ],
   [
    "учителот",
    "the teacher",
    "n",
    "učitelot"
   ],
   [
    "слушам",
    "I hear, listen",
    "v",
    "slušam"
   ],
   [
    "поканивте",
    "you invited",
    "v",
    "pokanivte"
   ]
  ],
  "grammar": {
   "title": "Ти or Вие: thanks and apologies",
   "summary": "Macedonian has an informal ти and a polite Вие: Ти благодарам за тоа. and Многу Ви благодарам. both mean “Thank you”, and Извини … (to a friend) becomes Извинете … (to a stranger).",
   "body": [
    "For one friend, use the **ти** forms: Ти **благодарам** за тоа. (Thank you for that.), **Извини** што те прекинав. (I'm sorry I interrupted you.), **Извини**, но морам да си одам дома. (I'm sorry, but I have to go home.). The object forms are **ти** (to you) and **те** (you).",
    "For a stranger or someone you respect use **Вие**, whose object forms are **Ви** and **Ве**, written with a capital: Многу **Ви** благодарам. (Thank you very much.) and **Извинете** ме накратко. (Excuse me a minute.). The imperative takes the ending -ете.",
    "The polite form can be used to one person: in B1 you will see Вие сте љубезна жена. (You're a kind woman) said to a single woman. The same ending -те shows up in the past tense: Ви благодарам што ме **поканивте** тука. (Thank you for inviting me here.).",
    "So choose by who you are speaking to: ти for a friend or child, Вие for a stranger, an older person or a customer. For example, a shopkeeper says Извинете, но затворени сме. (I'm sorry, but we're closed.)."
   ],
   "ex": [
    [
     "Ти благодарам за тоа.",
     "ti blagodaram za toa. — Thank you for that."
    ],
    [
     "Многу Ви благодарам.",
     "mnogu vi blagodaram. — Thank you very much."
    ],
    [
     "Извини, но морам да си одам дома.",
     "izvini, no moram da si odam doma. — I'm sorry, but I have to go home."
    ],
    [
     "Извинете ме накратко.",
     "izvinete me nakratko. — Excuse me a minute."
    ],
    [
     "Извини што те прекинав.",
     "izvini što te prekinav. — I'm sorry I interrupted you."
    ],
    [
     "Извинете, но затворени сме.",
     "izvinete, no zatvoreni sme. — I'm sorry, but we're closed."
    ]
   ],
   "drills": [
    [
     "Thank a friend: Thank you for that.",
     [
      "Ти благодарам за тоа."
     ]
    ],
    [
     "Thank a stranger politely: Thank you very much.",
     [
      "Многу Ви благодарам."
     ]
    ],
    [
     "Say to a friend: I'm sorry, but I have to go home.",
     [
      "Извини, но морам да си одам дома."
     ]
    ],
    [
     "Say politely to a stranger: Excuse me a minute.",
     [
      "Извинете ме накратко."
     ]
    ],
    [
     "Say to a friend: I'm sorry I interrupted you.",
     [
      "Извини што те прекинав."
     ]
    ],
    [
     "Say politely as a shopkeeper: I'm sorry, but we're closed.",
     [
      "Извинете, но затворени сме."
     ]
    ]
   ],
   "mistake": [
    "Многу ти благодарам на господинот.",
    "Многу Ви благодарам.",
    "To a stranger use the polite Ви (capital В); the informal ти is for a friend."
   ]
  },
  "dialogue": {
   "title": "Ученик и учител",
   "lines": [
    [
     "A",
     "Извинете ме накратко.",
     "izvinete me nakratko. — Excuse me a minute. (pupil to teacher)"
    ],
    [
     "B",
     "Те слушам.",
     "te slušam. — I hear you. (teacher to pupil)"
    ],
    [
     "A",
     "Извинете, но морам да си одам дома.",
     "izvinete, no moram da si odam doma. — I'm sorry, but I have to go home."
    ],
    [
     "B",
     "Те молам, не си оди.",
     "te molam, ne si odi. — Please don't go away."
    ],
    [
     "A",
     "Многу Ви благодарам.",
     "mnogu vi blagodaram. — Thank you very much."
    ],
    [
     "B",
     "Ти си дел од нашиот тим.",
     "ti si del od našiot tim. — You're part of our team."
    ]
   ],
   "qs": [
    {
     "q": "Which form of “you” does the pupil use to the teacher?",
     "a": [
      "Ви",
      "Вие",
      "The polite form"
     ]
    },
    {
     "q": "What does the pupil need to do?",
     "a": [
      "Go home",
      "Leave"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "An older shopkeeper you do not know has helped you. Thank them politely.",
    "criteria": [
     "Uses Ви, not ти",
     "Says Многу Ви благодарам"
    ],
    "model": [
     "Многу Ви благодарам.",
     "mnogu vi blagodaram. — Thank you very much."
    ],
    "evidence": [
     "Многу Ви благодарам.",
     "mnogu vi blagodaram. — Thank you very much."
    ]
   },
   {
    "prompt": "Held back: you have just interrupted a close friend who was speaking. Apologise.",
    "criteria": [
     "Uses извини, not извинете",
     "Uses те for “you”"
    ],
    "model": [
     "Извини што те прекинав.",
     "izvini što te prekinav. — I'm sorry I interrupted you."
    ],
    "evidence": [
     "Извини што те прекинав.",
     "izvini što te prekinav. — I'm sorry I interrupted you."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: Ти си and Вие сте, твој and Ваш",
  "goal": "Choose between ти си … and Вие сте …, and between твој and Ваш, when you talk to one person or several.",
  "can": [
   "Say Ти си добар. to a friend and Вие сте љубезна жена. to a stranger",
   "Say Твојата тајна … informally and Вашата веб-страница … politely",
   "Use Вие сте with a plural noun: Вие сте експертите."
  ],
  "words": [
   [
    "љубезна",
    "kind",
    "adj",
    "ljubezna"
   ],
   [
    "експертите",
    "the experts",
    "n",
    "ekspertite"
   ],
   [
    "управник",
    "manager",
    "n",
    "upravnik"
   ],
   [
    "тајна",
    "secret",
    "n",
    "tajna"
   ],
   [
    "веб-страница",
    "website",
    "n",
    "veb-stranica"
   ],
   [
    "пријателство",
    "friendship",
    "n",
    "prijatelstvo"
   ],
   [
    "бесценето",
    "priceless",
    "adj",
    "bescenet"
   ],
   [
    "придонесот",
    "the contribution",
    "n",
    "pridonesot"
   ],
   [
    "рековте",
    "you said",
    "v",
    "rekovte"
   ],
   [
    "дечки",
    "guys",
    "n",
    "dečki"
   ],
   [
    "јавил",
    "I called (m.)",
    "v",
    "javil"
   ],
   [
    "грешен",
    "wrong",
    "adj",
    "grešen"
   ]
  ],
  "grammar": {
   "title": "Ти си, Вие сте: the verb and the possessive",
   "summary": "Macedonian changes both the verb and the possessive with the politeness of “you”: Ти си добар. and Вие сте љубезна жена. both say “You're …”, and твојата tajna becomes Вашата веб-страница.",
   "body": [
    "With the informal **ти** the verb is си: Ти **си** добар. (You're good.) and Ти **си** учителот. (You're the teacher.). With the polite **Вие** it is **сте**: Вие **сте** љубезна жена. (You're a kind woman.).",
    "Вие is not only plural. The adjective љубезна is the singular feminine form, so in Вие сте љубезна жена the polite Вие refers to one woman. For several people the adjective is plural: Вие сте чудни, дечки. (You guys are weird.) and Вие сте експертите. (You're the experts.).",
    "The possessive also changes. Informal твој: **Твојата** тајна ќе умре заедно со мене. (Your secret will die with me.). Polite Ваш, written with a capital: Дајте ми да разговарам со **Вашиот** управник. (Let me talk to your manager.), Многу ми се допаѓа **Вашата** веб-страница. (I really like your website.).",
    "In the past tense the polite form ends in -те: Извинете, што **рековте**? (Excuse me, what did you say?). Use the whole polite set together: Вие, Ви, Ве, Ваш, -те."
   ],
   "ex": [
    [
     "Ти си добар.",
     "ti si dobar. — You're good."
    ],
    [
     "Вие сте љубезна жена.",
     "vie ste ljubezna žena. — You're a kind woman."
    ],
    [
     "Ти си учителот.",
     "ti si učitelot. — You're the teacher."
    ],
    [
     "Вие сте експертите.",
     "vie ste ekspertite. — You're the experts."
    ],
    [
     "Твојата тајна ќе умре заедно со мене.",
     "tvojata tajna ḱe umre zaedno so mene. — Your secret will die with me."
    ],
    [
     "Дајте ми да разговарам со Вашиот управник.",
     "dajte mi da razgovaram so vašiot upravnik. — Let me talk to your manager."
    ]
   ],
   "drills": [
    [
     "Say to a friend: You're good.",
     [
      "Ти си добар."
     ]
    ],
    [
     "Say politely to a woman you do not know: You're a kind woman.",
     [
      "Вие сте љубезна жена."
     ]
    ],
    [
     "Say to a friend: You're the teacher.",
     [
      "Ти си учителот."
     ]
    ],
    [
     "Say to a group of people: You're the experts.",
     [
      "Вие сте експертите."
     ]
    ],
    [
     "Say to a friend: Your secret will die with me.",
     [
      "Твојата тајна ќе умре заедно со мене."
     ]
    ],
    [
     "Say politely: Let me talk to your manager.",
     [
      "Дајте ми да разговарам со Вашиот управник."
     ]
    ]
   ],
   "mistake": [
    "Вие си љубезна жена.",
    "Вие сте љубезна жена.",
    "Вие always takes сте, even when it refers to one person; си goes only with ти."
   ]
  },
  "dialogue": {
   "title": "На телефон",
   "lines": [
    [
     "A",
     "Извинете, сум се јавил на грешен број.",
     "izvinete, sum se javil na grešen broj. — Sorry, I think I have the wrong number."
    ],
    [
     "B",
     "Нема проблем.",
     "nema problem. — No problem."
    ],
    [
     "A",
     "Вие сте љубезна жена.",
     "vie ste ljubezna žena. — You're a kind woman."
    ],
    [
     "B",
     "Многу Ви благодарам.",
     "mnogu vi blagodaram. — Thank you very much."
    ],
    [
     "A",
     "Многу ми се допаѓа Вашата веб-страница.",
     "mnogu mi se dopaǵa vašata veb-stranica. — I really like your website."
    ],
    [
     "B",
     "Извинете, но затворени сме.",
     "izvinete, no zatvoreni sme. — I'm sorry, but we're closed."
    ]
   ],
   "qs": [
    {
     "q": "What does A call B?",
     "a": [
      "A kind woman",
      "Љубезна жена"
     ]
    },
    {
     "q": "What does A like?",
     "a": [
      "B's website",
      "The website"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A woman you have never met has helped you on the phone. Tell her that she is a kind woman, using the polite form.",
    "criteria": [
     "Uses Вие сте",
     "Does not use ти си"
    ],
    "model": [
     "Вие сте љубезна жена.",
     "vie ste ljubezna žena. — You're a kind woman."
    ],
    "evidence": [
     "Вие сте љубезна жена.",
     "vie ste ljubezna žena. — You're a kind woman."
    ]
   },
   {
    "prompt": "Held back: tell a friend your own age that he is good, using the informal form.",
    "criteria": [
     "Uses ти си",
     "Does not use Вие сте"
    ],
    "model": [
     "Ти си добар.",
     "ti si dobar. — You're good."
    ],
    "evidence": [
     "Ти си добар.",
     "ti si dobar. — You're good."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: Те молам versus Ве молам and the polite command",
  "goal": "Make a request to a friend with Те молам and to a stranger or a customer with Ве молам, Ве молиме or ќе Ве молам.",
  "can": [
   "Say Те молам, отвори ја вратата. to a friend",
   "Say Ве молам исправајте ми го изговорот. or Потпишете се доле, Ве молам. politely",
   "Order with Два сладоледа од ванила, Ве молам."
  ],
  "words": [
   [
    "исправајте",
    "correct (polite command)",
    "v",
    "ispravajte"
   ],
   [
    "изговорот",
    "the pronunciation",
    "n",
    "izgovorot"
   ],
   [
    "потпишете",
    "sign (polite command)",
    "v",
    "potpišete"
   ],
   [
    "платете",
    "pay (polite command)",
    "v",
    "platete"
   ],
   [
    "внесете",
    "enter, type in (polite)",
    "v",
    "vnesete"
   ],
   [
    "лозинката",
    "the password",
    "n",
    "lozinkata"
   ],
   [
    "сладоледа",
    "ice creams",
    "n",
    "sladoleda"
   ],
   [
    "ванила",
    "vanilla",
    "n",
    "vanila"
   ],
   [
    "услуга",
    "service",
    "n",
    "usluga"
   ],
   [
    "вратете",
    "go back (polite)",
    "v",
    "vratete"
   ],
   [
    "места",
    "seats, places",
    "n",
    "mesta"
   ],
   [
    "крај",
    "end",
    "n",
    "kraj"
   ],
   [
    "мени",
    "menu",
    "n",
    "meni"
   ],
   [
    "соблечете",
    "take off (polite)",
    "v",
    "soblečete"
   ]
  ],
  "grammar": {
   "title": "Asking politely: Те молам, Ве молам and Ве молиме",
   "summary": "Macedonian marks the register of a request twice: the pronoun (Те молам to a friend, Ве молам to a stranger) and the command ending (отвори against потпишете).",
   "body": [
    "To a friend you say **Те молам** and the command stays short: **Те молам**, отвори ја вратата. (Please open the door.), **Те молам**, кажи ми уште. (Please tell me more.). The command is the bare imperative.",
    "To a stranger or a customer you say **Ве молам** and the command ends in **-ете** or **-јте**: Потпишете се доле, **Ве молам.** (Sign at the bottom, please.), **Ве молам** исправајте ми го изговорот. (Please correct my pronunciation.), Внесете си ја лозинката, **Ве молиме.** (Enter your password, please.).",
    "**Ве молиме** (we ask you) appears in notices and instructions: **Ве молиме** платете на крај. (Please pay at the end.), **Ве молиме,** вратете се на своите места. (Please go back to your seats.). When ordering, **ќе Ве молам** follows the item: Два сладоледа од ванила, **ќе Ве молам.**",
    "A polite reply to thanks is На Ваша услуга. (At your service.), with the capital Ваша. Mix the set consistently: Ве молам goes with -ете commands, Те молам with the bare imperative."
   ],
   "ex": [
    [
     "Те молам, отвори ја вратата.",
     "te molam, otvori ja vratata. — Please open the door."
    ],
    [
     "Ве молам исправајте ми го изговорот.",
     "ve molam ispravajte mi go izgovorot. — Please correct my pronunciation."
    ],
    [
     "Потпишете се доле, Ве молам.",
     "potpišete se dole, ve molam. — Sign at the bottom, please."
    ],
    [
     "Ве молиме платете на крај.",
     "ve molime platete na kraj. — Please pay at the end."
    ],
    [
     "Внесете си ја лозинката, Ве молиме.",
     "vnesete si ja lozinkata, ve molime. — Enter your password, please."
    ],
    [
     "Два сладоледа од ванила, Ве молам.",
     "dva sladoleda od vanila, ve molam. — Two vanilla ice creams, please."
    ]
   ],
   "drills": [
    [
     "Say to a friend: Please open the door.",
     [
      "Те молам, отвори ја вратата."
     ]
    ],
    [
     "Say politely to a stranger: Please correct my pronunciation.",
     [
      "Ве молам исправајте ми го изговорот."
     ]
    ],
    [
     "Say politely to a guest: Sign at the bottom, please.",
     [
      "Потпишете се доле, Ве молам."
     ]
    ],
    [
     "Write a notice for customers: Please pay at the end.",
     [
      "Ве молиме платете на крај."
     ]
    ],
    [
     "Write on a screen: Enter your password, please.",
     [
      "Внесете си ја лозинката, Ве молиме."
     ]
    ],
    [
     "Order politely: Two vanilla ice creams, please.",
     [
      "Два сладоледа од ванила, Ве молам."
     ]
    ]
   ],
   "mistake": [
    "Ве молам отвори ја вратата.",
    "Ве молам отворете ја вратата.",
    "Ве молам needs the polite command ending -ете; the bare отвори belongs with Те молам."
   ]
  },
  "dialogue": {
   "title": "Во ресторан",
   "lines": [
    [
     "A",
     "Мени, ќе Ве молам.",
     "meni, ḱe ve molam. — Can we have a menu, please?"
    ],
    [
     "B",
     "Извинете, што рековте?",
     "izvinete, što rekovte? — Excuse me, what did you say?"
    ],
    [
     "A",
     "Два сладоледа од ванила, Ве молам.",
     "dva sladoleda od vanila, ve molam. — Two vanilla ice creams, please."
    ],
    [
     "B",
     "Ве молиме платете на крај.",
     "ve molime platete na kraj. — Please pay at the end."
    ],
    [
     "A",
     "Многу Ви благодарам.",
     "mnogu vi blagodaram. — Thank you very much."
    ],
    [
     "B",
     "На Ваша услуга.",
     "na vaša usluga. — At your service."
    ]
   ],
   "qs": [
    {
     "q": "What does A order?",
     "a": [
      "Two vanilla ice creams"
     ]
    },
    {
     "q": "When should A pay?",
     "a": [
      "At the end"
     ]
    }
   ]
  },
  "text": {
   "title": "Известувања",
   "kind": "Article",
   "paras": [
    [
     "Ве молиме платете на крај. Потпишете се доле, Ве молам.",
     "ve molime platete na kraj. potpišete se dole, ve molam. — Please pay at the end. Sign at the bottom, please."
    ],
    [
     "Внесете си ја лозинката, Ве молиме. Ве молиме, вратете се на своите места.",
     "vnesete si ja lozinkata, ve molime. ve molime, vratete se na svoite mesta. — Enter your password, please. Please go back to your seats."
    ],
    [
     "Два сладоледа од ванила, Ве молам. Мени, ќе Ве молам.",
     "dva sladoleda od vanila, ve molam. meni, ḱe ve molam. — Two vanilla ice creams, please. Can we have a menu, please?"
    ]
   ],
   "qs": [
    {
     "q": "What must you do at the end?",
     "a": [
      "Pay"
     ]
    },
    {
     "q": "What should you enter?",
     "a": [
      "The password"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a hotel clerk and a guest you do not know must sign the form. Ask the guest politely to sign at the bottom.",
    "criteria": [
     "Uses the polite Ве молам",
     "Uses the polite command потпишете"
    ],
    "model": [
     "Потпишете се доле, Ве молам.",
     "potpišete se dole, ve molam. — Sign at the bottom, please."
    ],
    "evidence": [
     "Потпишете се доле, Ве молам.",
     "potpišete se dole, ve molam. — Sign at the bottom, please."
    ]
   },
   {
    "prompt": "You ask a close friend to open the door.",
    "criteria": [
     "Uses Те молам",
     "Uses the bare command отвори"
    ],
    "model": [
     "Те молам, отвори ја вратата.",
     "te molam, otvori ja vratata. — Please open the door."
    ],
    "evidence": [
     "Те молам, отвори ја вратата.",
     "te molam, otvori ja vratata. — Please open the door."
    ]
   },
   {
    "prompt": "Held back: you write a notice for customers asking them to pay at the end.",
    "criteria": [
     "Uses Ве молиме",
     "Uses the polite command платете"
    ],
    "model": [
     "Ве молиме платете на крај.",
     "ve molime platete na kraj. — Please pay at the end."
    ],
    "evidence": [
     "Ве молиме платете на крај.",
     "ve molime platete na kraj. — Please pay at the end."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Drawing conclusions: така, како последица на тоа, со други зборови, конечно",
  "goal": "Conclude and restate with така, како последица на тоа, со други зборови and конечно.",
  "can": [
   "Open a result with Така, … or И така …",
   "Say what follows with како последица на тоа",
   "Restate with Со други зборови, … and close with Конечно …"
  ],
  "words": [
   [
    "последица",
    "consequence",
    "n",
    "posledica"
   ],
   [
    "потврдува",
    "confirms",
    "v",
    "potvrduva"
   ],
   [
    "бескорисна",
    "useless",
    "adj",
    "beskorisna"
   ],
   [
    "нетолерантен",
    "intolerant",
    "adj",
    "netolerantan"
   ],
   [
    "неприспособлив",
    "inflexible",
    "adj",
    "neprisposobliv"
   ],
   [
    "врвот",
    "the summit",
    "n",
    "vrvot"
   ],
   [
    "достигнавме",
    "we reached",
    "v",
    "dostignavme"
   ],
   [
    "моливот",
    "the pencil",
    "n",
    "molivot"
   ],
   [
    "многумина",
    "many people",
    "pron",
    "mnogumina"
   ],
   [
    "прости",
    "forgave",
    "v",
    "prosti"
   ],
   [
    "црно-бело",
    "black and white",
    "adj",
    "crno-belo"
   ],
   [
    "зборови",
    "words",
    "n",
    "zborovi"
   ]
  ],
  "grammar": {
   "title": "Concluding: така, како последица на тоа, со други зборови, конечно",
   "summary": "Formal Macedonian concludes with Така, … (thus), shows result with како последица на тоа, restates with Со други зборови, … and closes with Конечно …",
   "body": [
    "**Така** and **И така** open a conclusion: **Така**, моливот стана добар другар на многумина кога се појави. (Thus, the pencil became a good friend to many people when it appeared.) and **И така** ни се потврдува стара вистина: војната е секогаш бескорисна. (Thus we see an old truth confirmed: war is always useless.).",
    "**Како последица на тоа** adds a result inside the sentence: Татко му на Том ги гледа работите во црно-бело и **како последица на тоа** е многу нетолерантен и неприспособлив. (Tom's father sees every situation in black and white and is, as a result, very intolerant and inflexible.).",
    "**Со други зборови** restates what came before: **Со други зборови,** мрзлив. (In other words, he is lazy.).",
    "**Конечно** marks the end of a process: Том **конечно** ми прости. (Tom has finally forgiven me.) and **Конечно** го достигнавме врвот. (We've finally reached the summit.). Place a conclusion word first, then the consequence, then the restatement."
   ],
   "ex": [
    [
     "И така ни се потврдува стара вистина: војната е секогаш бескорисна.",
     "i taka ni se potvrduva stara vistina: vojnata e sekogaš beskorisna. — Thus we see an old truth confirmed: war is always useless."
    ],
    [
     "Така, моливот стана добар другар на многумина кога се појави.",
     "taka, molivot stana dobar drugar na mnogumina koga se pojavi. — Thus, the pencil became a good friend to many people when it appeared."
    ],
    [
     "Татко му на Том ги гледа работите во црно-бело и како последица на тоа е многу нетолерантен и неприспособлив.",
     "tatko mu na tom gi gleda rabotite vo crno-belo i kako posledica na toa e mnogu netolerantan i neprisposobliv. — Tom's father sees every situation in black and white and is, as a result, very intolerant and inflexible."
    ],
    [
     "Со други зборови, мрзлив.",
     "so drugi zborovi, mrzliv. — In other words, he is lazy."
    ],
    [
     "Том конечно ми прости.",
     "tom konečno mi prosti. — Tom has finally forgiven me."
    ],
    [
     "Конечно го достигнавме врвот.",
     "konečno go dostignavme vrvot. — We've finally reached the summit."
    ]
   ],
   "drills": [
    [
     "Write the opening word meaning “Thus,” in: ___, моливот стана добар другар на многумина кога се појави.",
     [
      "Така"
     ]
    ],
    [
     "Write the phrase meaning “as a result” that continues: ... и ___ е многу нетолерантен и неприспособлив.",
     [
      "како последица на тоа"
     ]
    ],
    [
     "Write the phrase meaning “In other words”: ___, мрзлив.",
     [
      "Со други зборови"
     ]
    ],
    [
     "Write in Macedonian: Tom has finally forgiven me.",
     [
      "Том конечно ми прости."
     ]
    ],
    [
     "Write in Macedonian: We've finally reached the summit.",
     [
      "Конечно го достигнавме врвот."
     ]
    ],
    [
     "Write in Macedonian: In other words, he is lazy.",
     [
      "Со други зборови, мрзлив."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Заклучок",
   "lines": [
    [
     "A",
     "Татко му на Том ги гледа работите во црно-бело.",
     "tatko mu na tom gi gleda rabotite vo crno-belo. — Tom's father sees things in black and white."
    ],
    [
     "B",
     "И како последица на тоа е многу нетолерантен и неприспособлив.",
     "i kako posledica na toa e mnogu netolerantan i neprisposobliv. — And as a result he is very intolerant and inflexible."
    ],
    [
     "A",
     "Со други зборови, нема друг одговор.",
     "so drugi zborovi, nema drug odgovor. — In other words, there is no other answer."
    ],
    [
     "B",
     "Нема проблем.",
     "nema problem. — No problem."
    ],
    [
     "A",
     "Том конечно ми прости.",
     "tom konečno mi prosti. — Tom has finally forgiven me."
    ],
    [
     "B",
     "Конечно!",
     "konečno! — Finally!"
    ]
   ],
   "qs": [
    {
     "q": "How does Tom's father see things?",
     "a": [
      "In black and white"
     ]
    },
    {
     "q": "What has Tom finally done?",
     "a": [
      "Forgiven A",
      "He forgave A"
     ]
    }
   ]
  },
  "text": {
   "title": "Заклучоци",
   "kind": "Article",
   "paras": [
    [
     "Така, моливот стана добар другар на многумина кога се појави. И така ни се потврдува стара вистина: војната е секогаш бескорисна.",
     "taka, molivot stana dobar drugar na mnogumina koga se pojavi. i taka ni se potvrduva stara vistina: vojnata e sekogaš beskorisna. — Thus, the pencil became a good friend to many people when it appeared. Thus we see an old truth confirmed: war is always useless."
    ],
    [
     "Татко му на Том ги гледа работите во црно-бело и како последица на тоа е многу нетолерантен и неприспособлив. Со други зборови, мрзлив.",
     "tatko mu na tom gi gleda rabotite vo crno-belo i kako posledica na toa e mnogu netolerantan i neprisposobliv. so drugi zborovi, mrzliv. — Tom's father sees every situation in black and white and is, as a result, very intolerant and inflexible. In other words, he is lazy."
    ],
    [
     "Том конечно ми прости. Конечно го достигнавме врвот.",
     "tom konečno mi prosti. konečno go dostignavme vrvot. — Tom has finally forgiven me. We've finally reached the summit."
    ]
   ],
   "qs": [
    {
     "q": "What did the pencil become?",
     "a": [
      "A good friend to many people"
     ]
    },
    {
     "q": "What have they finally reached?",
     "a": [
      "The summit"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text (120–150 words) in which you state a fact, give its consequence with така or како последица на тоа, restate it with со други зборови and close with конечно.",
   "sub": "A good answer uses Така or како последица на тоа for the result, Со други зборови for the restatement and Конечно for the close.",
   "use": [
    "последица",
    "зборови"
   ],
   "model": [
    "Минатата година во нашата зграда се расипа лифтот. Никој не сакаше да плати за поправката, туку секој чекаше некој друг да почне прв. Така, лифтот не работеше цели шест месеци. Соседката од петтиот кат е стара и тешко се качува по скали; како последица на тоа, таа речиси не излегуваше од дома. Ние, помладите, ѝ носевме леб и лекови, но тоа не беше вистинско решение. Со други зборови, проблемот не беше само во лифтот, туку и во нас. Еден ден таа нè покани сите на кафе и мирно ни објасни како живее. Никого не обвини, и токму затоа ни беше срам. Уште истата вечер се договоривме секој да плати колку што може, па парите беа собрани за една недела. Конечно, лифтот проработе, а соседката прва се спушти со него во дворот.",
    "The model gives a result with така and како последица на тоа, restates with со други зборови and closes with конечно."
   ]
  }
 }
]);
