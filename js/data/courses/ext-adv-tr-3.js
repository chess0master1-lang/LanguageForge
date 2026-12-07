import { advBlock } from './_adv.js';

// Turkish B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TR_3 = advBlock('tr', 37, [
 {
  "level": "A2",
  "title": "Polite and informal questions: -siniz and -sin",
  "goal": "Ask one person a yes/no question with the siz endings or the sen endings.",
  "can": [
   "Ask a stranger with musunuz, misiniz, mısınız",
   "Ask a friend with musun, misin, mısın",
   "Tell the pairs apart: Fransızca konuşur musunuz? and Fransızca konuşur musun?"
  ],
  "words": [
   [
    "musunuz",
    "do you (siz, question ending)",
    "particle"
   ],
   [
    "musun",
    "do you (sen, question ending)",
    "particle"
   ],
   [
    "misiniz",
    "are you (siz, question ending)",
    "particle"
   ],
   [
    "misin",
    "are you (sen, question ending)",
    "particle"
   ],
   [
    "mısınız",
    "are you (siz, question ending)",
    "particle"
   ],
   [
    "mısın",
    "are you (sen, question ending)",
    "particle"
   ],
   [
    "siz",
    "you (siz)",
    "pron"
   ],
   [
    "sen",
    "you (sen)",
    "pron"
   ],
   [
    "Fransızca",
    "French",
    "n"
   ],
   [
    "konuşur",
    "speaks",
    "v"
   ],
   [
    "kalmak",
    "to stay",
    "v"
   ],
   [
    "yeni",
    "new",
    "adj"
   ],
   [
    "birlikte",
    "together",
    "adv"
   ],
   [
    "affedersiniz",
    "excuse me",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The question endings for siz and sen",
   "summary": "Fransızca konuşur musunuz? asks siz; Fransızca konuşur musun? asks sen.",
   "body": [
    "The pack gives each of these questions in two forms for the same English: **Fransızca konuşur musunuz?** and **Fransızca konuşur musun?** both mean Do you speak French? The second is the informal form for a friend, the first is the polite form for one person you do not know well.",
    "The question word follows the verb and carries the person: **musunuz** (siz) and **musun** (sen). With a noun or an adjective the same pattern gives **Siz yeni misiniz?** and **Sen yeni misin?** (Are you new?).",
    "The vowel changes with the word before it: **Tom'la birlikte misiniz?** / **Tom'la birlikte misin?** after birlikte, but **mısınız / mısın** and **musunuz / musun** after other vowels, as in **Pazar günleri çalışmak zorunda mısınız?** and **Burada kalmak istiyor musunuz?**",
    "Pick siz or sen once and keep it for the whole conversation. **Affedersiniz** (excuse me) is itself a siz form, so it goes with siz."
   ],
   "ex": [
    [
     "Fransızca konuşur musunuz?",
     "Do you speak French?"
    ],
    [
     "Fransızca konuşur musun?",
     "Do you speak French?"
    ],
    [
     "Burada kalmak istiyor musunuz?",
     "Do you want to stay here?"
    ],
    [
     "Burada kalmak istiyor musun?",
     "Do you want to stay here?"
    ],
    [
     "Siz yeni misiniz?",
     "Are you new?"
    ],
    [
     "Sen yeni misin?",
     "Are you new?"
    ]
   ],
   "drills": [
    [
     "To a stranger (siz), say in Turkish: Do you speak French?",
     [
      "Fransızca konuşur musunuz?"
     ]
    ],
    [
     "To a friend (sen), say in Turkish: Do you speak French?",
     [
      "Fransızca konuşur musun?"
     ]
    ],
    [
     "To a stranger (siz), say in Turkish: Do you want to stay here?",
     [
      "Burada kalmak istiyor musunuz?"
     ]
    ],
    [
     "To a friend (sen), say in Turkish: Do you want to stay here?",
     [
      "Burada kalmak istiyor musun?"
     ]
    ],
    [
     "To a stranger (siz), say in Turkish: Are you with Tom?",
     [
      "Tom'la birlikte misiniz?"
     ]
    ],
    [
     "To a friend (sen), say in Turkish: Are you new?",
     [
      "Sen yeni misin?",
      "Yeni misin?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a language class",
   "lines": [
    [
     "A",
     "Siz yeni misiniz?",
     "Are you new?"
    ],
    [
     "B",
     "Fransızca konuşur musunuz?",
     "Do you speak French?"
    ],
    [
     "A",
     "Affedersiniz, anlamıyorum.",
     "Excuse me, I don't understand."
    ],
    [
     "B",
     "Burada kalmak istiyor musunuz?",
     "Do you want to stay here?"
    ],
    [
     "A",
     "Tom'la birlikte misiniz?",
     "Are you with Tom?"
    ],
    [
     "B",
     "Siz Rus musunuz?",
     "You're Russian?"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask about French?",
     "a": [
      "Whether A speaks French",
      "If A speaks French"
     ]
    },
    {
     "q": "What does A say he does not do?",
     "a": [
      "Understand",
      "He does not understand"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You meet a new person at a course. Write 6 to 8 short questions to this person. Use the siz endings every time.",
   "sub": "A good answer uses musunuz, misiniz or mısınız in each question, and no sen endings.",
   "use": [
    "musunuz",
    "misiniz",
    "mısınız"
   ],
   "model": [
    "Merhaba! Siz yeni misiniz? Fransızca konuşur musunuz? Tom'la birlikte misiniz? Burada kalmak istiyor musunuz? Pazar günleri çalışmak zorunda mısınız? Dersten sonra bizimle kahve içmek ister misiniz? Yarın da gelecek misiniz?",
    "Every question ends in a siz form: musunuz, misiniz or mısınız."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an adult stranger at a class. Ask politely whether they speak French.",
    "criteria": [
     "Uses the siz form musunuz",
     "Does not use musun"
    ],
    "model": [
     "Fransızca konuşur musunuz?",
     "Do you speak French?"
    ],
    "evidence": [
     "Fransızca konuşur musunuz?",
     "Do you speak French?"
    ]
   },
   {
    "prompt": "You ask a close friend whether he speaks French.",
    "criteria": [
     "Uses the sen form musun",
     "Does not use musunuz"
    ],
    "model": [
     "Fransızca konuşur musun?",
     "Do you speak French?"
    ],
    "evidence": [
     "Fransızca konuşur musun?",
     "Do you speak French?"
    ]
   },
   {
    "prompt": "You ask a stranger whether they want to stay here. Use the polite form.",
    "criteria": [
     "Uses istiyor musunuz",
     "Does not use the sen form"
    ],
    "model": [
     "Burada kalmak istiyor musunuz?",
     "Do you want to stay here?"
    ],
    "evidence": [
     "Burada kalmak istiyor musunuz?",
     "Do you want to stay here?"
    ]
   },
   {
    "prompt": "You ask a friend whether he is new here.",
    "criteria": [
     "Uses the sen form misin",
     "Does not use misiniz"
    ],
    "model": [
     "Sen yeni misin?",
     "Are you new?"
    ],
    "evidence": [
     "Sen yeni misin?",
     "Are you new?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and informal: size, sizi, sizin and sana, seni, senin",
  "goal": "Choose the siz or sen pronoun when you help, please or give to one person.",
  "can": [
   "Say I want to help you with size or sana",
   "Say I want to make you happy with sizi or seni",
   "Say for you with sizin için or senin için"
  ],
  "words": [
   [
    "size",
    "to you (siz)",
    "pron"
   ],
   [
    "sana",
    "to you (sen)",
    "pron"
   ],
   [
    "sizi",
    "you (siz, object)",
    "pron"
   ],
   [
    "seni",
    "you (sen, object)",
    "pron"
   ],
   [
    "sizin",
    "your (siz)",
    "pron"
   ],
   [
    "senin",
    "your (sen)",
    "pron"
   ],
   [
    "yardım",
    "help",
    "n"
   ],
   [
    "etmek",
    "to do (with a noun)",
    "v"
   ],
   [
    "hediye",
    "gift",
    "n"
   ],
   [
    "bıraktı",
    "left",
    "v"
   ],
   [
    "çiçekler",
    "flowers",
    "n"
   ]
  ],
  "grammar": {
   "title": "siz and sen as object and as 'for you'",
   "summary": "Size yardım etmek istiyorum. is polite; Sana yardım etmek istiyorum. is informal.",
   "body": [
    "For the same English, the pack gives two Turkish versions. **Size yardım etmek istiyorum.** and **Sana yardım etmek istiyorum.** both mean I want to help you. Size is the polite form, sana the informal.",
    "The same split holds for the direct object: **Sizi mutlu etmek istiyorum.** (siz) and **Seni mutlu etmek istiyorum.** (sen) mean I want to make you happy.",
    "Before için the pronoun is **sizin** or **senin**: **Bu çiçekler sizin için değil.** and **Bu çiçekler senin için değil.** mean These flowers aren't for you.",
    "In **Tom size yardım edecek.** and **Tom sana yardım edecek.** only the pronoun changes. Pick one and keep it."
   ],
   "ex": [
    [
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ],
    [
     "Sana yardım etmek istiyorum.",
     "I want to help you."
    ],
    [
     "Sizi mutlu etmek istiyorum.",
     "I want to make you happy."
    ],
    [
     "Seni mutlu etmek istiyorum.",
     "I want to make you happy."
    ],
    [
     "Bu çiçekler sizin için değil.",
     "These flowers aren't for you."
    ],
    [
     "Bu çiçekler senin için değil.",
     "These flowers aren't for you."
    ]
   ],
   "drills": [
    [
     "To a stranger (siz), say in Turkish: I want to help you.",
     [
      "Size yardım etmek istiyorum."
     ]
    ],
    [
     "To a friend (sen), say in Turkish: I want to help you.",
     [
      "Sana yardım etmek istiyorum."
     ]
    ],
    [
     "To a stranger (siz), say in Turkish: I want to make you happy.",
     [
      "Sizi mutlu etmek istiyorum."
     ]
    ],
    [
     "To a friend (sen), say in Turkish: I want to make you happy.",
     [
      "Seni mutlu etmek istiyorum."
     ]
    ],
    [
     "To a stranger (siz), say in Turkish: These flowers aren't for you.",
     [
      "Bu çiçekler sizin için değil."
     ]
    ],
    [
     "To a friend (sen), say in Turkish: Tom will help you.",
     [
      "Tom sana yardım edecek."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A visit",
   "lines": [
    [
     "A",
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ],
    [
     "B",
     "Tom sizin için bir hediye bıraktı.",
     "Tom left a gift for you."
    ],
    [
     "A",
     "Bu çiçekler sizin için değil.",
     "These flowers aren't for you."
    ],
    [
     "B",
     "Sizi mutlu etmek istiyorum.",
     "I want to make you happy."
    ],
    [
     "A",
     "Tom size yardım edecek.",
     "Tom will help you."
    ],
    [
     "B",
     "Size inanıyorum.",
     "I believe you."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom leave?",
     "a": [
      "A gift"
     ]
    },
    {
     "q": "What will Tom do?",
     "a": [
      "Help A",
      "Help you"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You offer help to an older stranger. Use the polite pronoun.",
    "criteria": [
     "Uses size",
     "Does not use sana"
    ],
    "model": [
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ],
    "evidence": [
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ]
   },
   {
    "prompt": "You offer help to a close friend.",
    "criteria": [
     "Uses sana",
     "Does not use size"
    ],
    "model": [
     "Sana yardım etmek istiyorum.",
     "I want to help you."
    ],
    "evidence": [
     "Sana yardım etmek istiyorum.",
     "I want to help you."
    ]
   },
   {
    "prompt": "You tell a stranger that some flowers are not for them. Use the polite possessive pronoun.",
    "criteria": [
     "Uses sizin için",
     "Does not use senin"
    ],
    "model": [
     "Bu çiçekler sizin için değil.",
     "These flowers aren't for you."
    ],
    "evidence": [
     "Bu çiçekler sizin için değil.",
     "These flowers aren't for you."
    ]
   },
   {
    "prompt": "You tell a close friend that you want to make them happy.",
    "criteria": [
     "Uses the sen object form seni",
     "Does not use sizi"
    ],
    "model": [
     "Seni mutlu etmek istiyorum.",
     "I want to make you happy."
    ],
    "evidence": [
     "Seni mutlu etmek istiyorum.",
     "I want to make you happy."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite and informal possession: -iniz and -in",
  "goal": "Use the siz endings -iniz, -ınız or the sen endings -in, -ın after a noun or a verb noun.",
  "can": [
   "Say your house with eviniz (siz) or evin (sen)",
   "Say your ticket with biletinize or biletine",
   "Say what you are doing with yaptığınızı or yaptığını"
  ],
  "words": [
   [
    "eviniz",
    "your house (siz)",
    "n"
   ],
   [
    "evin",
    "your house (sen)",
    "n"
   ],
   [
    "biletinize",
    "to your ticket (siz)",
    "n"
   ],
   [
    "biletine",
    "to your ticket (sen)",
    "n"
   ],
   [
    "yaptığınızı",
    "what you do (siz, accusative)",
    "v"
   ],
   [
    "yaptığını",
    "what you do (sen, accusative)",
    "v"
   ],
   [
    "güzel",
    "beautiful",
    "adj"
   ],
   [
    "bakabilir",
    "can look",
    "v"
   ],
   [
    "biliyoruz",
    "we know",
    "v"
   ],
   [
    "köpeğiniz",
    "your dog (siz)",
    "n"
   ],
   [
    "televizyona",
    "to a television",
    "n"
   ],
   [
    "ihtiyacınız",
    "your need (siz)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Possessive endings for siz and sen",
   "summary": "Eviniz güzel. is polite; Evin güzel. is informal.",
   "body": [
    "The same noun takes different endings for siz and sen. **Eviniz güzel.** (siz) and **Evin güzel.** (sen) both mean Your house is beautiful.",
    "The same split works with case endings: **Biletinize bakabilir miyim?** (siz) and **Biletine bakabilir miyim?** (sen) both mean May I have a look at your ticket?",
    "It also works inside a noun clause: **Ne yaptığınızı biliyoruz.** (siz) and **Ne yaptığını biliyoruz.** (sen) mean We know what you're doing. The siz ending has the vowel -ınız after a back vowel, as in yaptığınız.",
    "With a separate pronoun you can write **İşte sizin köpeğiniz.** (Here is your dog), which pairs with **İşte senin köpeğin.**"
   ],
   "ex": [
    [
     "Eviniz güzel.",
     "Your house is beautiful."
    ],
    [
     "Evin güzel.",
     "Your house is beautiful."
    ],
    [
     "Biletinize bakabilir miyim?",
     "May I have a look at your ticket?"
    ],
    [
     "Biletine bakabilir miyim?",
     "May I have a look at your ticket?"
    ],
    [
     "Ne yaptığınızı biliyoruz.",
     "We know what you're doing."
    ],
    [
     "Ne yaptığını biliyoruz.",
     "We know what you're doing."
    ]
   ],
   "drills": [
    [
     "To a stranger (siz), say in Turkish: Your house is beautiful.",
     [
      "Eviniz güzel."
     ]
    ],
    [
     "To a friend (sen), say in Turkish: Your house is beautiful.",
     [
      "Evin güzel."
     ]
    ],
    [
     "To a stranger (siz), say in Turkish: May I have a look at your ticket?",
     [
      "Biletinize bakabilir miyim?"
     ]
    ],
    [
     "To a friend (sen), say in Turkish: May I have a look at your ticket?",
     [
      "Biletine bakabilir miyim?"
     ]
    ],
    [
     "To a stranger (siz), say in Turkish: We know what you're doing.",
     [
      "Ne yaptığınızı biliyoruz."
     ]
    ],
    [
     "To a friend (sen), say in Turkish: Here is your dog.",
     [
      "İşte senin köpeğin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "On a train",
   "lines": [
    [
     "A",
     "Biletinize bakabilir miyim?",
     "May I have a look at your ticket?"
    ],
    [
     "B",
     "Eviniz güzel.",
     "Your house is beautiful."
    ],
    [
     "A",
     "Ne yaptığınızı biliyoruz.",
     "We know what you're doing."
    ],
    [
     "B",
     "İşte sizin köpeğiniz.",
     "Here is your dog."
    ],
    [
     "A",
     "Neden yeni bir televizyona ihtiyacınız var?",
     "Why do you need a new television?"
    ],
    [
     "B",
     "Affedersiniz, anlamıyorum.",
     "Excuse me, I don't understand."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to look at first?",
     "a": [
      "B's ticket",
      "The ticket",
      "Your ticket"
     ]
    },
    {
     "q": "What does A ask about a television?",
     "a": [
      "Why B needs a new one",
      "Why B needs a new television"
     ]
    }
   ]
  },
  "text": {
   "title": "Two ways to say your",
   "kind": "Article",
   "paras": [
    [
     "Eviniz güzel. Biletinize bakabilir miyim?",
     "Your house is beautiful. May I have a look at your ticket?"
    ],
    [
     "Evin güzel. Biletine bakabilir miyim?",
     "Your house is beautiful. May I have a look at your ticket?"
    ],
    [
     "Ne yaptığınızı biliyoruz. Ne yaptığını biliyoruz.",
     "We know what you're doing. We know what you're doing."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses the sen forms?",
     "a": [
      "The second",
      "The second paragraph"
     ]
    },
    {
     "q": "What changes between the two versions of each sentence?",
     "a": [
      "The ending",
      "The possessive ending"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are an inspector on a train, talking to a traveller you do not know. Write what you say (80–150 words): the ticket, the luggage and any problem you notice. Use the siz possessive endings throughout.",
   "sub": "A good answer uses -iniz or -ınız forms and no sen endings.",
   "use": [
    "eviniz",
    "biletinize",
    "yaptığınızı"
   ],
   "model": [
    "İyi günler, efendim. Biletinize bakabilir miyim? Teşekkür ederim. Her şey tamam, ama sizin yeriniz burası değil. Bu köpek sizin köpeğiniz mi? Çok tatlı, fakat onun için de bilet almanız gerekiyor. Peki, bu büyük kutuda ne var? Yeni bir televizyon mu? Anlıyorum, eviniz için aldınız. Yalnız bu kutu kapının önünde duruyor ve diğer yolcular geçemiyor. Ayrıca üzerinde adınız ve telefon numaranız yok, lütfen onları da yazın. Biraz önce ne yaptığınızı da gördüm: Çantanızı yan koltuğa koydunuz. Orası boş değil, lütfen eşyalarınızı yukarı koyun. Yardımıma ihtiyacınız olursa beni çağırın. İyi yolculuklar!",
    "The possessions and needs carry a siz ending: biletinize, yeriniz, köpeğiniz, eviniz, adınız, ne yaptığınızı, eşyalarınızı."
   ]
  },
  "situations": [
   {
    "prompt": "You visit a stranger at home and want to compliment the house. Use the polite ending.",
    "criteria": [
     "Uses eviniz",
     "Does not use evin"
    ],
    "model": [
     "Eviniz güzel.",
     "Your house is beautiful."
    ],
    "evidence": [
     "Eviniz güzel.",
     "Your house is beautiful."
    ]
   },
   {
    "prompt": "You compliment your friend's house. Use the plain ending.",
    "criteria": [
     "Uses evin",
     "Does not use eviniz"
    ],
    "model": [
     "Evin güzel.",
     "Your house is beautiful."
    ],
    "evidence": [
     "Evin güzel.",
     "Your house is beautiful."
    ]
   },
   {
    "prompt": "You are a conductor and ask a stranger whether you may look at the ticket.",
    "criteria": [
     "Uses biletinize",
     "Uses bakabilir miyim"
    ],
    "model": [
     "Biletinize bakabilir miyim?",
     "May I have a look at your ticket?"
    ],
    "evidence": [
     "Biletinize bakabilir miyim?",
     "May I have a look at your ticket?"
    ]
   },
   {
    "prompt": "You tell a friend that you know what he is doing. Use the sen ending.",
    "criteria": [
     "Uses yaptığını",
     "Does not use yaptığınızı"
    ],
    "model": [
     "Ne yaptığını biliyoruz.",
     "We know what you're doing."
    ],
    "evidence": [
     "Ne yaptığını biliyoruz.",
     "We know what you're doing."
    ]
   }
  ]
 }
]);
