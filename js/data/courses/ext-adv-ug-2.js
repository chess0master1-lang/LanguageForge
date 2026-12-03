import { advBlock } from './_adv.js';

// Uyghur B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UG_2 = advBlock('ug', 32, [
 {
  "level": "A1",
  "title": "چىرايلىق، ئېگىز، ئەقىللىق: describing people and things",
  "goal": "Describe a person or thing with an adjective, make it stronger or weaker, negate it and put it in the past.",
  "can": [
   "Say ئاچام چىرايلىق (my older sister is pretty) with the adjective on its own",
   "Use بەك (very) and خېلى (quite) before an adjective: ئۇ بەك چىرايلىق",
   "Negate with ئەمەس: بۇ ئۆي يېڭى ئەمەس; put it in the past with ئىدى: دادام ئالدىراش ئىدى"
  ],
  "words": [
   [
    "چىرايلىق",
    "pretty, beautiful",
    "adj",
    "chirayliq"
   ],
   [
    "ئېگىز",
    "tall, high",
    "adj",
    "ëgiz"
   ],
   [
    "ئەقىللىق",
    "intelligent, smart",
    "adj",
    "eqilliq"
   ],
   [
    "ئوماق",
    "cute",
    "adj",
    "omaq"
   ],
   [
    "قىزىل",
    "red",
    "adj",
    "qizil"
   ],
   [
    "ئاق",
    "white",
    "adj",
    "aq"
   ],
   [
    "ئالدىراش",
    "busy",
    "adj",
    "aldirash"
   ],
   [
    "ئوغۇل",
    "boy, son",
    "n",
    "oghul"
   ],
   [
    "بالا",
    "child",
    "n",
    "bala"
   ],
   [
    "بەك",
    "very",
    "adv",
    "bek"
   ],
   [
    "خېلى",
    "quite, fairly",
    "adv",
    "xëli"
   ],
   [
    "يېڭى",
    "new",
    "adj",
    "yë'ngi"
   ],
   [
    "ئىدى",
    "was (past of “to be”)",
    "particle",
    "idi"
   ]
  ],
  "grammar": {
   "title": "Describing with adjectives: بەك, خېلى, ئەمەس, ئىدى",
   "summary": "An adjective can be the whole sentence: ئاچام چىرايلىق (acham chirayliq) — My older sister is pretty.",
   "body": [
    "In Uyghur an adjective can stand as the predicate with no separate word for “is”. You name the person or thing and then give the adjective: **ئاچام چىرايلىق.** (My sister is pretty.) and **بۇ كىتاب كىچىك.** (This book is small.) Word order is subject first, adjective last, as in every example below.",
    "To make the adjective stronger or weaker, put a degree word in front of it. **بەك** means “very”: **ئۇ بەك چىرايلىق.** (She is very pretty.) and **بۇ ئالما بەك قىزىل.** (This apple is very red.) **خېلى** means “quite”: **سىلەر خېلى ئەقىللىق.** (You’re quite smart.)",
    "To say something is not so, put **ئەمەس** after the adjective: **بۇ ئۆي يېڭى ئەمەس.** (This house is not new.) The negative word closes the sentence; the adjective stays in front of it.",
    "To talk about the past, add **ئىدى** after the adjective: **دادام ئالدىراش ئىدى.** (My father was busy.) The adjective itself does not change; ئىدى carries the past meaning.",
    "When an adjective describes a noun inside a sentence, it comes before the noun, as the course corpus shows in **ئۇنىڭ بىر ئاق مۈشۈكى بار** (She has a white cat), where ئاق (white) stands before مۈشۈك (cat), and in **بىر قىزىل قېرىنداش** (a red pencil)."
   ],
   "ex": [
    [
     "ئاچام چىرايلىق.",
     "acham chirayliq. — My sister is pretty."
    ],
    [
     "ئۇ بەك چىرايلىق.",
     "u bek chirayliq. — She is very pretty."
    ],
    [
     "سىلەر خېلى ئەقىللىق.",
     "siler xéli eqilliq. — You’re quite smart."
    ],
    [
     "بۇ ئۆي يېڭى ئەمەس.",
     "bu öy yéngi emes. — This house is not new."
    ],
    [
     "دادام ئالدىراش ئىدى.",
     "dadam aldirash idi. — My father was busy."
    ],
    [
     "بۇ ئالما بەك قىزىل.",
     "bu alma bek qizil. — This apple is very red."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: This book is small.",
     [
      "بۇ كىتاب كىچىك."
     ]
    ],
    [
     "Say in Uyghur: This apple is very red.",
     [
      "بۇ ئالما بەك قىزىل."
     ]
    ],
    [
     "Say in Uyghur: This house is not new.",
     [
      "بۇ ئۆي يېڭى ئەمەس."
     ]
    ],
    [
     "Say in Uyghur: My father was busy.",
     [
      "دادام ئالدىراش ئىدى.",
      "ئاتام ئالدىراش ئىدى."
     ]
    ],
    [
     "Say in Uyghur: That boy is intelligent.",
     [
      "ئۇ ئوغۇل بالا ئەقىللىق."
     ]
    ],
    [
     "Say in Uyghur: She is very pretty.",
     [
      "ئۇ بەك چىرايلىق."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ئالما: an apple",
   "lines": [
    [
     "A",
     "بۇ ئالما بەك قىزىل.",
     "bu alma bek qizil. — This apple is very red."
    ],
    [
     "B",
     "ئالما ياخشى كۆرەمسەن؟",
     "alma yaxshi köremsen? — Do you like apples?"
    ],
    [
     "A",
     "ھەئە، ياخشى كۆرىمەن.",
     "he'e, yaxshi körimen. — Yes, I like them."
    ],
    [
     "B",
     "بۇ ئالما كىچىك.",
     "bu alma kichik. — This apple is small."
    ],
    [
     "A",
     "ياق، بەك كىچىك ئەمەس.",
     "yaq, bek kichik emes. — No, it is not too small."
    ],
    [
     "B",
     "توغرا. بۇ ئالما ياخشى.",
     "toghra. bu alma yaxshi. — True. This apple is good."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the apple?",
     "a": [
      "red",
      "very red"
     ]
    },
    {
     "q": "Does A like apples?",
     "a": [
      "yes",
      "yes, A likes apples"
     ]
    },
    {
     "q": "Does A agree that the apple is too small?",
     "a": [
      "no",
      "no, it is not too small"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your sister, a friend or someone in your family in four to six short sentences. Say what the person is like with an adjective, make one adjective stronger with بەك or خېلى, and say one thing that is not so with ئەمەس. You can add one sentence about the past with ئىدى.",
   "sub": "Short sentences with the adjective at the end, at least one degree word, one ئەمەس sentence, and ئىدى used correctly in the past.",
   "use": [
    "چىرايلىق",
    "ئەقىللىق",
    "ئالدىراش"
   ],
   "model": [
    "ئاچام چىرايلىق. ئۇ بەك چىرايلىق. ئۇ خېلى ئەقىللىق. دادام ئالدىراش ئىدى. بۇ ئۆي يېڭى ئەمەس.",
    "Model: each sentence is one adjective sentence; بەك and خېلى sit before the adjective, ئەمەس closes the negative and ئىدى marks the past."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: سەن، سىز، سىلەر — informal, polite and plural “you”",
  "goal": "Choose between informal, polite and plural “you” and keep pronoun, ending and case form in agreement.",
  "can": [
   "Tell apart informal سەن, polite سىز and plural سىلەر",
   "Match the ending: بايسەن / بايسىز / بايسىلەر and كۆرەمسەن / كۆرەمسىز / كۆرەمسىلەر",
   "Say “to you” with ساڭا / سىزگە / سىلەرگە and “yours” with سېنىڭ / سىزنىڭ"
  ],
  "words": [
   [
    "ساڭا",
    "to you (informal)",
    "pron",
    "sanga"
   ],
   [
    "سىزگە",
    "to you (polite)",
    "pron",
    "sizge"
   ],
   [
    "سىلەرگە",
    "to you (plural)",
    "pron",
    "silerge"
   ],
   [
    "سېنىڭ",
    "your, yours (informal)",
    "pron",
    "séning"
   ],
   [
    "سىزنىڭ",
    "your, yours (polite)",
    "pron",
    "sizning"
   ],
   [
    "سىلەرنىڭ",
    "your, yours (plural)",
    "pron",
    "silerning"
   ],
   [
    "كۆرەمسەن",
    "do you like (informal)",
    "v",
    "köremsen"
   ],
   [
    "كۆرەمسىز",
    "do you like (polite)",
    "v",
    "köremsiz"
   ],
   [
    "كۆرەمسىلەر",
    "do you like (plural)",
    "v",
    "köremsiler"
   ],
   [
    "بايسەن",
    "you are rich (informal)",
    "adj",
    "baysen"
   ],
   [
    "بايسىز",
    "you are rich (polite)",
    "adj",
    "baysiz"
   ],
   [
    "بايسىلەر",
    "you are rich (plural)",
    "adj",
    "baysiler"
   ],
   [
    "بەردىم",
    "I gave",
    "v",
    "berdim"
   ],
   [
    "ئەرزىمەيدۇ",
    "you are welcome",
    "phrase",
    "erzimeydu"
   ]
  ],
  "grammar": {
   "title": "Register: informal سەن, polite سىز, plural سىلەر",
   "summary": "Uyghur has three “you” forms: ساڭا بىر كىتاب بەردىم (informal), سىزگە بىر كىتاب بەردىم (polite), سىلەرگە بىر كىتاب بەردىم (plural) — I gave you a book.",
   "body": [
    "English has one word “you”; Uyghur has three, and the choice is a register choice. **سەن** is the plain, familiar form for one person. **سىز** is the polite form for one person (the dictionary labels it the second-person singular polite pronoun). **سىلەر** addresses more than one person. The course corpus gives the same sentence in all three, for example **سەن بىزدىن بايسەن.** / **سىز بىزدىن بايسىز.** / **سىلەر بىزدىن بايسىلەر.** (You’re richer than us.)",
    "The ending on the verb or predicate agrees with the pronoun: **-سەن** goes with سەن, **-سىز** with سىز and **-سىلەر** with سىلەر. Questions show it too: **ئالما ياخشى كۆرەمسەن؟** (informal) and **ئالما ياخشى كۆرەمسىز؟** (polite) both mean “Do you like apples?”, and **بېلىق يېيىشنى ياخشى كۆرەمسىلەر؟** asks the same of a group.",
    "The same three-way choice shows up in the case forms. “To you” is **ساڭا** (informal), **سىزگە** (polite) or **سىلەرگە** (plural): **ساڭا بىر كىتاب بەردىم.** / **سىزگە بىر كىتاب بەردىم.** / **سىلەرگە بىر كىتاب بەردىم.** (I gave you a book.) All three glosses read “you” in English, so the register lives only in the Uyghur form.",
    "“Your” follows the pattern too: **سېنىڭ** (informal) and **سىزنىڭ** (polite), as in **قايسى كىتاب سېنىڭ؟** and **قايسى كىتاب سىزنىڭ؟** (Which is your book?). In the plural the form is **سىلەرنىڭ**.",
    "As a practical guide, use **سىز** with people you do not know well, with elders and in shops and offices, and **سەن** with close friends and family; use **سىلەر** whenever you speak to a group. Pick one form for the whole conversation and keep the pronoun, ending and case form matching. Native-speaker review of the social boundaries between سەن and سىز is still pending."
   ],
   "ex": [
    [
     "ساڭا بىر كىتاب بەردىم.",
     "sanga bir kitab berdim. — I gave you a book (informal)."
    ],
    [
     "سىزگە بىر كىتاب بەردىم.",
     "sizge bir kitab berdim. — I gave you a book (polite)."
    ],
    [
     "سىلەرگە بىر كىتاب بەردىم.",
     "silerge bir kitab berdim. — I gave you a book (plural)."
    ],
    [
     "ئالما ياخشى كۆرەمسەن؟",
     "alma yaxshi köremsen? — Do you like apples? (informal)"
    ],
    [
     "ئالما ياخشى كۆرەمسىز؟",
     "alma yaxshi köremsiz? — Do you like apples? (polite)"
    ],
    [
     "سەن بىزدىن بايسەن.",
     "sen bizdin baysen. — You’re richer than us (informal)."
    ]
   ],
   "drills": [
    [
     "To a close friend, say in Uyghur: I gave you a book.",
     [
      "ساڭا بىر كىتاب بەردىم."
     ]
    ],
    [
     "To a customer you do not know (polite), say in Uyghur: I gave you a book.",
     [
      "سىزگە بىر كىتاب بەردىم."
     ]
    ],
    [
     "To a group of people, say in Uyghur: I gave you a book.",
     [
      "سىلەرگە بىر كىتاب بەردىم."
     ]
    ],
    [
     "Politely ask one person: Do you like apples?",
     [
      "ئالما ياخشى كۆرەمسىز؟"
     ]
    ],
    [
     "Politely ask one person: Which is your book?",
     [
      "قايسى كىتاب سىزنىڭ؟"
     ]
    ],
    [
     "To a group of people, say in Uyghur: You’re richer than us.",
     [
      "سىلەر بىزدىن بايسىلەر."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Polite “you” at the shop",
   "lines": [
    [
     "A",
     "ياخشىمۇسىز؟",
     "yaxshimusiz? — How are you? (polite)"
    ],
    [
     "B",
     "ياخشى، رەھمەت.",
     "yaxshi, rehmet. — Fine, thank you."
    ],
    [
     "A",
     "ئالما ياخشى كۆرەمسىز؟",
     "alma yaxshi köremsiz? — Do you like apples? (polite)"
    ],
    [
     "B",
     "ھەئە، ياخشى كۆرىمەن.",
     "he'e, yaxshi körimen. — Yes, I like them."
    ],
    [
     "A",
     "سىزگە بىر كىتاب بەردىم.",
     "sizge bir kitab berdim. — I gave you a book. (polite)"
    ],
    [
     "B",
     "رەھمەت سىزگە.",
     "rehmet sizge. — Thank you. (polite)"
    ],
    [
     "A",
     "ئەرزىمەيدۇ.",
     "erzimeydu. — You’re welcome."
    ]
   ],
   "qs": [
    {
     "q": "Which “you” form does A use with the stranger?",
     "a": [
      "siz",
      "سىز",
      "the polite form"
     ]
    },
    {
     "q": "What does A give B?",
     "a": [
      "a book"
     ]
    },
    {
     "q": "Which word for “to you” would A use with a close friend instead of سىزگە?",
     "a": [
      "ساڭا",
      "sagha"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences in which you give something to a friend and then to a stranger. First speak to a close friend with the informal forms, then to a polite stranger with the polite forms, and then to a group. Keep pronoun, ending and case form in agreement in each sentence, and label which register each sentence belongs to in English if you like.",
   "sub": "The same message in three registers: ساڭا, سىزگە and سىلەرگە used correctly, with matching question endings.",
   "use": [
    "ساڭا",
    "سىزگە",
    "سىلەرگە"
   ],
   "model": [
    "ساڭا بىر كىتاب بەردىم. سىزگە بىر كىتاب بەردىم. سىلەرگە بىر كىتاب بەردىم. ئالما ياخشى كۆرەمسەن؟ ئالما ياخشى كۆرەمسىز؟",
    "Model: the same sentence appears once for each register, and the question is asked in the informal and the polite form."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a shop and ask an elderly customer you do not know whether the customer likes apples. Use the polite form.",
    "criteria": [
     "Uses the polite ending -مسىز",
     "Does not use -مسەن",
     "Asks about liking apples"
    ],
    "model": [
     "ئالما ياخشى كۆرەمسىز؟",
     "Do you like apples? (polite)"
    ],
    "evidence": [
     "ئالما ياخشى كۆرەمسىز؟",
     "Do you like apples? (polite)"
    ]
   },
   {
    "prompt": "You are with your closest friend and ask whether he likes apples.",
    "criteria": [
     "Uses the informal ending -مسەن",
     "Does not use -مسىز",
     "Asks about liking apples"
    ],
    "model": [
     "ئالما ياخشى كۆرەمسەن؟",
     "Do you like apples? (informal)"
    ],
    "evidence": [
     "ئالما ياخشى كۆرەمسەن؟",
     "Do you like apples? (informal)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: ئىسمىڭ، ئىسمىڭىز، ئىسمىڭلار — informal, polite and plural “your”",
  "goal": "Ask about someone’s name, mood, family and life with the possessive ending that matches the register you chose.",
  "can": [
   "Add -ىڭ (informal), -ىڭىز (polite) or -ىڭلار (plural) to say “your”",
   "Ask كەيپىياتىڭ / كەيپىياتىڭىز / كەيپىياتىڭلار ياخشىمۇ؟ in the right register",
   "Match the possessive ending to the pronoun: سېنىڭ … ئىسمىڭ, سىزنىڭ … ئىسمىڭىز"
  ],
  "words": [
   [
    "ئىسمىڭ",
    "your name (informal)",
    "n",
    "isming"
   ],
   [
    "ئىسمىڭىز",
    "your name (polite)",
    "n",
    "ismingiz"
   ],
   [
    "ئىسمىڭلار",
    "your names (plural)",
    "n",
    "isminglar"
   ],
   [
    "كەيپىياتىڭ",
    "your mood (informal)",
    "n",
    "keypiyating"
   ],
   [
    "كەيپىياتىڭىز",
    "your mood (polite)",
    "n",
    "keypiyatingiz"
   ],
   [
    "كەيپىياتىڭلار",
    "your mood (plural)",
    "n",
    "keypiyatinglar"
   ],
   [
    "ئۆيدىكىلىرىڭ",
    "your family (informal)",
    "n",
    "öydikiliring"
   ],
   [
    "ئۆيدىكىلىرىڭىز",
    "your family (polite)",
    "n",
    "öydikiliringiz"
   ],
   [
    "تۇرمۇشۇڭ",
    "your life (informal)",
    "n",
    "turmushung"
   ],
   [
    "تۇرمۇشۇڭلار",
    "your life (plural)",
    "n",
    "turmushunglar"
   ],
   [
    "ئوقۇشۇڭلار",
    "your studies (plural)",
    "n",
    "oqushunglar"
   ],
   [
    "قانداقراق",
    "how (is it)?",
    "adv",
    "qandaqraq"
   ],
   [
    "دوستىڭىز",
    "your friend (polite)",
    "n",
    "dostingiz"
   ]
  ],
  "grammar": {
   "title": "Register: possessive endings -ىڭ, -ىڭىز, -ىڭلار (informal, polite, plural “your”)",
   "summary": "Uyghur marks “your” with an ending that carries the register: كەيپىياتىڭ ياخشىمۇ؟ (informal), كەيپىياتىڭىز ياخشىمۇ؟ (polite), كەيپىياتىڭلار ياخشىمۇ؟ (plural) — Are you in a good mood?",
   "body": [
    "A noun takes a possessive ending that says whose it is, and for “your” there are three endings, one for each “you”: **-ىڭ** (informal, one person), **-ىڭىز** (polite, one person) and **-ىڭلار** (a group). The corpus shows all three on one noun: **كەيپىياتىڭ ياخشىمۇ؟** / **كەيپىياتىڭىز ياخشىمۇ؟** / **كەيپىياتىڭلار ياخشىمۇ؟** (Are you in a good mood?)",
    "The ending agrees with the register of the pronoun, not with the noun. With the genitive pronoun written out you get matching pairs: **سېنىڭ بوسنىيەچە ئىسمىڭ نېمە؟** (informal) and **سىزنىڭ بوسنىيەچە ئىسمىڭىز نېمە؟** (polite) both ask “What’s your Bosnian name?”, and **سىلەرنىڭ ئوقۇشۇڭلار قانداقراق؟** (How are your studies?) pairs the plural pronoun with **-ىڭلار**.",
    "The vowel in the ending follows vowel harmony: **ئىسمىڭ** and **كەيپىياتىڭ** take **-ىڭ**, while **تۇرمۇشۇڭ** (How’s life? **تۇرمۇشۇڭ قانداقراق؟**) takes the rounded **-ۇڭ** after the back vowel. The polite and plural endings keep their shape: **ئۆيدىكىلىرىڭىز**, **تۇرمۇشۇڭلار**.",
    "These are the standard small-talk questions. **قانداقراق** asks “how is …?”: **ئۆيدىكىلىرىڭ قانداقراق؟** (informal) against **ئۆيدىكىلىرىڭىز قانداقراق؟** (polite) — “How is your family?” Choose the register once, as you did with سەن / سىز / سىلەر, and keep it in every ending.",
    "Do not mix the sets: a polite pronoun goes with **-ىڭىز**, an informal pronoun with **-ىڭ**, a plural pronoun with **-ىڭلار**. The English gloss is the same in all three, so only the Uyghur ending tells the listener how formal you are being. Native-speaker review of how strictly speakers keep these sets apart is still pending."
   ],
   "ex": [
    [
     "كەيپىياتىڭ ياخشىمۇ؟",
     "keypiyating yaxshimu? — Are you in a good mood? (informal)"
    ],
    [
     "كەيپىياتىڭىز ياخشىمۇ؟",
     "keypiyatingiz yaxshimu? — Are you in a good mood? (polite)"
    ],
    [
     "كەيپىياتىڭلار ياخشىمۇ؟",
     "keypiyatinglar yaxshimu? — Are you in a good mood? (plural)"
    ],
    [
     "ئۆيدىكىلىرىڭىز قانداقراق؟",
     "öydikiliringiz qandaqraq? — How is your family? (polite)"
    ],
    [
     "سىلەرنىڭ ئوقۇشۇڭلار قانداقراق؟",
     "silerning oqushunglar qandaqraq? — How are your studies? (plural)"
    ],
    [
     "سىزنىڭ بوسنىيەچە ئىسمىڭىز نېمە؟",
     "sizning bosniyeche ismingiz néme? — What’s your Bosnian name? (polite)"
    ]
   ],
   "drills": [
    [
     "To a close friend: Are you in a good mood?",
     [
      "كەيپىياتىڭ ياخشىمۇ؟"
     ]
    ],
    [
     "Politely, to one person: Are you in a good mood?",
     [
      "كەيپىياتىڭىز ياخشىمۇ؟"
     ]
    ],
    [
     "To a group: Are you in a good mood?",
     [
      "كەيپىياتىڭلار ياخشىمۇ؟"
     ]
    ],
    [
     "Politely, to one person: How is your family?",
     [
      "ئۆيدىكىلىرىڭىز قانداقراق؟"
     ]
    ],
    [
     "To a close friend: How is your family?",
     [
      "ئۆيدىكىلىرىڭ قانداقراق؟"
     ]
    ],
    [
     "To a close friend: How’s life?",
     [
      "تۇرمۇشۇڭ قانداقراق؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting politely: ئىسمىڭىز نېمە؟",
   "lines": [
    [
     "A",
     "ئىسمىڭىز نېمە؟",
     "ismingiz néme? — What is your name? (polite)"
    ],
    [
     "B",
     "مېنىڭ ئىسمىم ئەمەتجان.",
     "méning ismim emetjan. — My name is Emetjan."
    ],
    [
     "A",
     "بۈگۈن كەيپىياتىڭىز قانداقراق؟",
     "bügün keypiyatingiz qandaqraq? — How are you feeling today? (polite)"
    ],
    [
     "B",
     "ياخشى، رەھمەت.",
     "yaxshi, rehmet. — Fine, thank you."
    ],
    [
     "A",
     "ئۆيدىكىلىرىڭىز قانداقراق؟",
     "öydikiliringiz qandaqraq? — How is your family? (polite)"
    ],
    [
     "B",
     "ئۇلار ياخشى.",
     "ular yaxshi. — They are well."
    ]
   ],
   "qs": [
    {
     "q": "Does A use the informal or the polite “your”?",
     "a": [
      "polite",
      "the polite form",
      "-ىڭىز"
     ]
    },
    {
     "q": "What is B’s name?",
     "a": [
      "Emetjan",
      "ئەمەتجان"
     ]
    },
    {
     "q": "How is B’s family?",
     "a": [
      "well",
      "they are well"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short greeting exchange in which you first ask a close friend how things are and then ask a polite stranger the same questions. Use the informal -ىڭ endings with the friend and the polite -ىڭىز endings with the stranger. Ask about mood, family and life, and keep every ending in the right register.",
   "sub": "The same questions in two registers, each ending matching its pronoun: -ىڭ for the friend, -ىڭىز for the stranger.",
   "use": [
    "كەيپىياتىڭ",
    "كەيپىياتىڭىز",
    "ئۆيدىكىلىرىڭ"
   ],
   "model": [
    "كەيپىياتىڭ ياخشىمۇ؟ ئۆيدىكىلىرىڭ قانداقراق؟ تۇرمۇشۇڭ قانداقراق؟ كەيپىياتىڭىز ياخشىمۇ؟ ئۆيدىكىلىرىڭىز قانداقراق؟",
    "Model: the first three questions are informal for a friend, the last two are the polite versions for a stranger."
   ]
  },
  "situations": [
   {
    "prompt": "You greet an older neighbour you do not know well and ask how her family is, using the polite ending.",
    "criteria": [
     "Uses the polite possessive -ىڭىز",
     "Does not use the informal -ىڭ",
     "Asks how the family is"
    ],
    "model": [
     "ئۆيدىكىلىرىڭىز قانداقراق؟",
     "How is your family? (polite)"
    ],
    "evidence": [
     "ئۆيدىكىلىرىڭىز قانداقراق؟",
     "How is your family? (polite)"
    ]
   },
   {
    "prompt": "You ask a close friend whether he is in a good mood, using the informal ending.",
    "criteria": [
     "Uses the informal possessive -ىڭ",
     "Does not use -ىڭىز",
     "Asks about his mood"
    ],
    "model": [
     "كەيپىياتىڭ ياخشىمۇ؟",
     "Are you in a good mood? (informal)"
    ],
    "evidence": [
     "كەيپىياتىڭ ياخشىمۇ؟",
     "Are you in a good mood? (informal)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: ئەپەندى، خانىم، -جان — formal titles and familiar names",
  "goal": "Address and talk about people formally with a title or familiarly with a given name plus -جان.",
  "can": [
   "Put ئەپەندى (Mr) or خانىم (Miss, Mrs) after a name: ۋايت ئەپەندى, سىمىس خانىم",
   "Address a person politely with سىز and ئەپەندىم: ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟",
   "Recognise familiar given names with -جان: ئەمەتجان, مۇساجان, تۇرسۇنجان"
  ],
  "words": [
   [
    "ئەپەندى",
    "Mr, sir",
    "n",
    "ependi"
   ],
   [
    "خانىم",
    "Miss, Mrs, lady",
    "n",
    "xanim"
   ],
   [
    "ئەپەندىم",
    "my dear sir (polite address)",
    "n",
    "ependim"
   ],
   [
    "بولامسىز",
    "are you (polite question)",
    "v",
    "bolamsiz"
   ],
   [
    "تونۇغىلى",
    "since knowing",
    "adv",
    "tonughili"
   ],
   [
    "تونۇيدۇ",
    "he/she knows (a person)",
    "v",
    "tonuydu"
   ],
   [
    "توققۇز",
    "nine",
    "num",
    "toqquz"
   ],
   [
    "ئەمەتجان",
    "Emetjan (name with -jan)",
    "n",
    "emetjan"
   ],
   [
    "مۇساجان",
    "Musajan (name with -jan)",
    "n",
    "musajan"
   ],
   [
    "تۇرسۇنجان",
    "Tursunjan (name with -jan)",
    "n",
    "tursunjan"
   ],
   [
    "قىزىقلا",
    "really interesting",
    "adj",
    "qiziqla"
   ]
  ],
  "grammar": {
   "title": "Register: titles ئەپەندى and خانىم against familiar names with -جان",
   "summary": "A title makes a name formal: ۋايت ئەپەندى كانادىغا بارغان (Mr White has gone to Canada); the suffix -جان makes it familiar: مۇساجان بىر قىزىقلا ئادەم (Musa is a really interesting guy).",
   "body": [
    "Uyghur marks respect in how you name a person. For a formal or professional tone, put the title after the name: **ۋايت ئەپەندى** (Mr White) and **سىمىس خانىم** (Miss Smith). The titles take the usual endings, so you find **ئۇ دېۋىدسون ئەپەندىنى ياخشى تونۇيدۇ.** (He knows Mr. Davidson well.) and **مەن سىمىس خانىمنى تونۇغىلى توققۇز يىل بولدى.** (I have known Miss Smith for nine years.)",
    "When you speak to the person, the formal title goes together with the polite pronoun and ending: **ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟** (Hello, are you Mr Ogawa?) uses **-مسىز** (polite) and **ئەپەندىم**, and the reply asks back **سىز ناكانو ئەپەندىمۇ؟** (Are you Mr Nakano?). A worker can also call out **ئەپەندى** on its own, as in **خاپا بولماڭ، ئەپەندى!** (Please don’t get mad, sir!), with the polite imperative ending **-ماڭ**.",
    "The familiar counterpart is the given name with the suffix **-جان**: **ئەمەتجان**, **مۇساجان**, **تۇرسۇنجان**. In the corpus it appears in friendly talk, as in **ئەمەتجان، بىزگە كۆپرەك گۆش لازىم!** (Emet, we need more meat!) and **مۇساجان بىر قىزىقلا ئادەم.** (Musa is a really interesting guy.). A title is not added to a name that already carries -جان.",
    "So the register contrast is: title + سىز (formal, professional, to a stranger) against name + -جان (friendly, among people who know each other). The same man could be **ۋايت ئەپەندى** in an office and a -جان name at home. Native-speaker review of where speakers draw this line is still pending."
   ],
   "ex": [
    [
     "ۋايت ئەپەندى كانادىغا بارغان.",
     "wayt ependi kanadigha barghan. — Mr White has gone to Canada."
    ],
    [
     "مەن سىمىس خانىمنى تونۇغىلى توققۇز يىل بولدى.",
     "men simis xanimni tonughili toqquz yil boldi. — I have known Miss Smith for nine years."
    ],
    [
     "ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟",
     "yaxshimusiz, ogawa ependim bolamsiz? — Hello, are you Mr Ogawa?"
    ],
    [
     "ئەمەتجان، بىزگە كۆپرەك گۆش لازىم!",
     "emetjan, bizge köprek gösh lazim! — Emet, we need more meat!"
    ],
    [
     "مۇساجان بىر قىزىقلا ئادەم.",
     "musajan bir qiziqla adem. — Musa is a really interesting guy."
    ],
    [
     "ئۇ دېۋىدسون ئەپەندىنى ياخشى تونۇيدۇ.",
     "u déwidson ependini yaxshi tonuydu. — He knows Mr. Davidson well."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: Mr White has gone to Canada.",
     [
      "ۋايت ئەپەندى كانادىغا بارغان."
     ]
    ],
    [
     "Say in Uyghur: I have known Miss Smith for nine years.",
     [
      "مەن سىمىس خانىمنى تونۇغىلى توققۇز يىل بولدى."
     ]
    ],
    [
     "Politely greet a man and ask whether he is Mr Ogawa.",
     [
      "ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟"
     ]
    ],
    [
     "Say in Uyghur, using the title Mr: He knows Mr. Davidson well.",
     [
      "ئۇ دېۋىدسون ئەپەندىنى ياخشى تونۇيدۇ."
     ]
    ],
    [
     "Say in Uyghur, with the familiar name: Musa is a really interesting guy.",
     [
      "مۇساجان بىر قىزىقلا ئادەم."
     ]
    ],
    [
     "Call out to a friend by a familiar name: Emet, we need more meat!",
     [
      "ئەمەتجان، بىزگە كۆپرەك گۆش لازىم!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Introductions at work",
   "lines": [
    [
     "A",
     "ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟",
     "yaxshimusiz, ogawa ependim bolamsiz? — Hello, are you Mr Ogawa?"
    ],
    [
     "B",
     "ھەئە. بولىمەن. سىز ناكانو ئەپەندىمۇ؟",
     "he'e. bolimen. siz nakano ependimu? — Yes, I am. Are you Mr Nakano?"
    ],
    [
     "A",
     "ھەئە، مەن ناكانو.",
     "he'e, men nakano. — Yes, I am Nakano."
    ],
    [
     "B",
     "ۋايت ئەپەندى كانادىغا بارغان.",
     "wayt ependi kanadigha barghan. — Mr White has gone to Canada."
    ],
    [
     "A",
     "ئۇ دېۋىدسون ئەپەندىنى ياخشى تونۇيدۇ.",
     "u déwidson ependini yaxshi tonuydu. — He knows Mr. Davidson well."
    ],
    [
     "B",
     "مەن سىمىس خانىمنى تونۇغىلى توققۇز يىل بولدى.",
     "men simis xanimni tonughili toqquz yil boldi. — I have known Miss Smith for nine years."
    ]
   ],
   "qs": [
    {
     "q": "Which title do the speakers use for the men?",
     "a": [
      "ئەپەندى",
      "Mr",
      "epende"
     ]
    },
    {
     "q": "Who has gone to Canada?",
     "a": [
      "Mr White"
     ]
    },
    {
     "q": "How long has B known Miss Smith?",
     "a": [
      "nine years"
     ]
    }
   ]
  },
  "text": {
   "title": "ئەپەندى and -جان",
   "kind": "Story",
   "paras": [
    [
     "ۋايت ئەپەندى كانادىغا بارغان. ئۇ دېۋىدسون ئەپەندىنى ياخشى تونۇيدۇ.",
     "wayt ependi kanadigha barghan. u déwidson ependini yaxshi tonuydu. — Mr White has gone to Canada. He knows Mr. Davidson well."
    ],
    [
     "مەن سىمىس خانىمنى تونۇغىلى توققۇز يىل بولدى. ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟",
     "men simis xanimni tonughili toqquz yil boldi. yaxshimusiz, ogawa ependim bolamsiz? — I have known Miss Smith for nine years. Hello, are you Mr Ogawa?"
    ],
    [
     "ئەمەتجان، بىزگە كۆپرەك گۆش لازىم! مۇساجان بىر قىزىقلا ئادەم.",
     "emetjan, bizge köprek gösh lazim! musajan bir qiziqla adem. — Emet, we need more meat! Musa is a really interesting guy."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses names with -جان?",
     "a": [
      "the third",
      "the last"
     ]
    },
    {
     "q": "Which polite word does the second paragraph use to address Mr Ogawa?",
     "a": [
      "ئەپەندىم",
      "ependim",
      "ياخشىمۇسىز"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences about a workplace in which you are introduced to two colleagues. Talk about one colleague formally with a title (ئەپەندى or خانىم) and about another, a friend, with a familiar name ending in -جان. Greet one of them politely with ياخشىمۇسىز and keep the endings polite for the formal person.",
   "sub": "A formal sentence with a title and a polite greeting, a friendly sentence with a -جان name, and the register difference between them.",
   "use": [
    "ئەپەندى",
    "خانىم",
    "مۇساجان"
   ],
   "model": [
    "ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟ مەن سىمىس خانىمنى تونۇغىلى توققۇز يىل بولدى. ۋايت ئەپەندى كانادىغا بارغان. مۇساجان بىر قىزىقلا ئادەم.",
    "Model: a polite greeting to a titled man, two formal sentences with ئەپەندى and خانىم, and one friendly sentence with a -جان name."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a man at the office whom you have not met and ask politely whether he is Mr Ogawa.",
    "criteria": [
     "Uses the title ئەپەندىم",
     "Uses the polite ending -مسىز",
     "Greets with ياخشىمۇسىز"
    ],
    "model": [
     "ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟",
     "Hello, are you Mr Ogawa?"
    ],
    "evidence": [
     "ياخشىمۇسىز، ئوگاۋا ئەپەندىم بولامسىز؟",
     "Hello, are you Mr Ogawa?"
    ]
   },
   {
    "prompt": "You are among friends and call out to your friend Emet that you need more meat. Use the familiar form of his name.",
    "criteria": [
     "Uses the familiar suffix -جان",
     "Does not add a title",
     "Says that more meat is needed"
    ],
    "model": [
     "ئەمەتجان، بىزگە كۆپرەك گۆش لازىم!",
     "Emet, we need more meat!"
    ],
    "evidence": [
     "ئەمەتجان، بىزگە كۆپرەك گۆش لازىم!",
     "Emet, we need more meat!"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Attributing information: دېيىشىچە, قارىشىچە, بىلىشىمچە (according to)",
  "goal": "Attribute a claim to a source, a group or yourself, and say how sure the report is, in news-style Uyghur.",
  "can": [
   "Name the source with genitive + دېيىشىچە: خادىملارنىڭ دېيىشىچە (officials said)",
   "Give a view with ئۇلارنىڭ قارىشىچە (in their view) and your knowledge with بىلىشىمچە (as far as I know)",
   "Report impersonally with دوكلات قىلىنىشىچە and ئېيتىلىشىچە (it is reported, it is said)"
  ],
  "words": [
   [
    "دېيىشىچە",
    "according to (what someone says)",
    "adv",
    "déyishiche"
   ],
   [
    "قارىشىچە",
    "in (their) view, according to",
    "adv",
    "qarishiche"
   ],
   [
    "بىلىشىمچە",
    "as far as I know",
    "adv",
    "bilishimche"
   ],
   [
    "ئېيتىلىشىچە",
    "it is said, reportedly",
    "adv",
    "éytilishiche"
   ],
   [
    "دوكلات",
    "report",
    "n",
    "doklat"
   ],
   [
    "قىلىنىشىچە",
    "as it is done (دوكلات قىلىنىشىچە: reportedly)",
    "adv",
    "qilinishiche"
   ],
   [
    "خادىملارنىڭ",
    "of the officials, staff",
    "n",
    "xadimlarning"
   ],
   [
    "رەسمىي",
    "official, formal",
    "adj",
    "resmiy"
   ],
   [
    "تەھدىت",
    "threat",
    "n",
    "tehdit"
   ],
   [
    "زىيان",
    "harm, damage",
    "n",
    "ziyan"
   ],
   [
    "نۆۋەتتە",
    "at present",
    "adv",
    "nöwette"
   ],
   [
    "مەلۇم",
    "known, reported",
    "adj",
    "melum"
   ],
   [
    "ھۇرۇن",
    "lazy",
    "adj",
    "hurun"
   ]
  ],
  "grammar": {
   "title": "Attributing a claim: -ىشىچە “according to”",
   "summary": "A source plus -ىشىچە introduces a claim: خادىملارنىڭ دېيىشىچە، رەسمىي تەبرىكلەش پائالىيىتى كېيىنكى ئورۇنلاشتۇرۇلغان (officials said a formal anniversary event was scheduled for a later date).",
   "body": [
    "News-style Uyghur puts the source first with an “according to” phrase ending in **-چە**. The phrase **دېيىشىچە** (according to what … say) follows the source in the genitive: **خادىملارنىڭ دېيىشىچە** (officials said) and **دۆلەتلىك بوران مەركىزى (NHC) نىڭ دېيىشىچە** (the National Hurricane Center says). A comma closes the phrase and the claim follows, as in **خادىملارنىڭ دېيىشىچە، رەسمىي تەبرىكلەش پائالىيىتى كېيىنكى ئورۇنلاشتۇرۇلغان.**",
    "To give a view or opinion instead of a statement, use **قارىشىچە**: **ئەمما، ئۇلارنىڭ قارىشىچە، بۇ توشۇغۇچىغا ھېچقانداق زىيان يەتكۈزمىگەن.** (However, they are not thought to have caused any damage to the shuttle.) The genitive **ئۇلارنىڭ** names whose view it is. For your own knowledge the possessive sits inside the word: **بىلىشىمچە، ئۇ ھۇرۇن ئەمەس.** (So far as I know, he is not lazy.)",
    "When the source is not named, the verb is made impersonal and passive before **-شىچە**: **ئېيتىلىشىچە** (it is said) in the sentence about detecting lies from micro-expressions below, and **دوكلات قىلىنىشىچە** (it is reported) in the corpus sentence about Allen, one of the world’s richest people. These phrases signal that the writer does not vouch for the claim.",
    "The claim itself often carries a report ending that agrees with the attribution: **-ىدىكەن** in **نۆۋەتتە جېررىي قۇرۇقلۇققا تەھدىت كەلتۈرمەيدىكەن** (apparently poses no threat to land) or **-غان** for completed facts. Together, the source phrase and the report ending tell the reader who said it and how far to trust it. Native-speaker review of the full range of these frames is still pending."
   ],
   "ex": [
    [
     "خادىملارنىڭ دېيىشىچە، رەسمىي تەبرىكلەش پائالىيىتى كېيىنكى ئورۇنلاشتۇرۇلغان.",
     "xadimlarning déyishiche, resmiy tebriklesh pa'aliyiti kéyinki orunlashturulghan. — A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "دۆلەتلىك بوران مەركىزى (NHC) نىڭ دېيىشىچە، نۆۋەتتە جېررىي قۇرۇقلۇققا تەھدىت كەلتۈرمەيدىكەن.",
     "döletlik boran merkizi (NHC) ning déyishiche, nöwette jérriy quruqluqqa tehdit keltürmeydiken. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "ئەمما، ئۇلارنىڭ قارىشىچە، بۇ توشۇغۇچىغا ھېچقانداق زىيان يەتكۈزمىگەن.",
     "emma, ularning qarishiche, bu toshughuchigha héchqandaq ziyan yetküzmigen. — However, they are not thought to have caused any damage to the shuttle."
    ],
    [
     "بىلىشىمچە، ئۇ ھۇرۇن ئەمەس.",
     "bilishimche, u hurun emes. — So far as I know, he is not lazy."
    ],
    [
     "بولۇپمۇ، ئېيتىلىشىچە بىر كىشىنىڭ مىكرو چىراي ئىپادىسىنى توغرا تەھلىل قىلىش ئارقىلىق ئۇ كىشىنىڭ يالغان سۆزلىگەن-سۆزلىمىگەنلىكىنى بىلگىلى بولىدىكەن.",
     "bolupmu, éytilishiche bir kishining mikro chiray ipadisini toghra tehlil qilish arqiliq u kishining yalghan sözligen-sözlimigenlikini bilgili bolidiken. — In particular, it is claimed that one can detect whether a person is lying by interpreting micro-expressions correctly."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: So far as I know, he is not lazy.",
     [
      "بىلىشىمچە، ئۇ ھۇرۇن ئەمەس."
     ]
    ],
    [
     "Say in Uyghur, naming officials as the source: A formal anniversary event was scheduled for a later date, officials said.",
     [
      "خادىملارنىڭ دېيىشىچە، رەسمىي تەبرىكلەش پائالىيىتى كېيىنكى ئورۇنلاشتۇرۇلغان."
     ]
    ],
    [
     "Say in Uyghur, giving their view: However, they are not thought to have caused any damage to the shuttle.",
     [
      "ئەمما، ئۇلارنىڭ قارىشىچە، بۇ توشۇغۇچىغا ھېچقانداق زىيان يەتكۈزمىگەن."
     ]
    ],
    [
     "Say in Uyghur, naming the National Hurricane Center as the source: at this point Jerry poses no threat to land.",
     [
      "دۆلەتلىك بوران مەركىزى (NHC) نىڭ دېيىشىچە، نۆۋەتتە جېررىي قۇرۇقلۇققا تەھدىت كەلتۈرمەيدىكەن."
     ]
    ],
    [
     "Say in Uyghur, with the impersonal “it is claimed”: one can detect whether a person is lying by interpreting micro-expressions correctly.",
     [
      "بولۇپمۇ، ئېيتىلىشىچە بىر كىشىنىڭ مىكرو چىراي ئىپادىسىنى توغرا تەھلىل قىلىش ئارقىلىق ئۇ كىشىنىڭ يالغان سۆزلىگەن-سۆزلىمىگەنلىكىنى بىلگىلى بولىدىكەن."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who says so?",
   "lines": [
    [
     "A",
     "ئەتە ھاۋا قانداق بولىدۇ؟",
     "ete hawa qandaq bolidu? — How will the weather be tomorrow?"
    ],
    [
     "B",
     "قارىغاندا ئەتە يامغۇر ياغىدۇ.",
     "qarighanda ete yamghur yaghidu. — It seems it’ll rain tomorrow."
    ],
    [
     "A",
     "كىمنىڭ دېيىشىچە؟",
     "kimning déyishiche? — According to whom?"
    ],
    [
     "B",
     "دۆلەتلىك بوران مەركىزى (NHC) نىڭ دېيىشىچە، نۆۋەتتە جېررىي قۇرۇقلۇققا تەھدىت كەلتۈرمەيدىكەن.",
     "döletlik boran merkizi (NHC) ning déyishiche, nöwette jérriy quruqluqqa tehdit keltürmeydiken. — The National Hurricane Center says that at this point Jerry poses no threat to land."
    ],
    [
     "A",
     "ئۇلارنىڭ قارىشىچە زىيان يوق.",
     "ularning qarishiche ziyan yoq. — In their view there is no damage."
    ],
    [
     "B",
     "بىلىشىمچە، ئۇ ھۇرۇن ئەمەس.",
     "bilishimche, u hurun emes. — So far as I know, he is not lazy."
    ]
   ],
   "qs": [
    {
     "q": "Which source does B name?",
     "a": [
      "the National Hurricane Center",
      "NHC"
     ]
    },
    {
     "q": "Which phrase does A use to ask for the source?",
     "a": [
      "كىمنىڭ دېيىشىچە",
      "according to whom"
     ]
    },
    {
     "q": "Which phrase marks B’s own knowledge?",
     "a": [
      "بىلىشىمچە",
      "as far as I know"
     ]
    }
   ]
  },
  "text": {
   "title": "خەۋەر: a short news item",
   "kind": "Article",
   "paras": [
    [
     "خادىملارنىڭ دېيىشىچە، رەسمىي تەبرىكلەش پائالىيىتى كېيىنكى ئورۇنلاشتۇرۇلغان.",
     "xadimlarning déyishiche, resmiy tebriklesh pa'aliyiti kéyinki orunlashturulghan. — A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "دۆلەتلىك بوران مەركىزى (NHC) نىڭ دېيىشىچە، نۆۋەتتە جېررىي قۇرۇقلۇققا تەھدىت كەلتۈرمەيدىكەن.",
     "döletlik boran merkizi (NHC) ning déyishiche, nöwette jérriy quruqluqqa tehdit keltürmeydiken. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "ئەمما، ئۇلارنىڭ قارىشىچە، بۇ توشۇغۇچىغا ھېچقانداق زىيان يەتكۈزمىگەن.",
     "emma, ularning qarishiche, bu toshughuchigha héchqandaq ziyan yetküzmigen. — However, they are not thought to have caused any damage to the shuttle."
    ]
   ],
   "qs": [
    {
     "q": "Who is the source of the first report?",
     "a": [
      "officials"
     ]
    },
    {
     "q": "What threat does the second report rule out?",
     "a": [
      "a threat to land",
      "Jerry threatening land"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style report of four to six sentences. Attribute each claim to a source: name officials or an agency with genitive + دېيىشىچە, give a group’s view with قارىشىچە, and add one sentence of your own knowledge with بىلىشىمچە. Keep the claims neutral and let the attribution phrase carry the distance between you and the claim.",
   "sub": "Each claim opens with an attribution phrase, at least three different -شىچە forms, a comma after each phrase, and neutral claims.",
   "use": [
    "دېيىشىچە",
    "قارىشىچە",
    "بىلىشىمچە"
   ],
   "model": [
    "خادىملارنىڭ دېيىشىچە، رەسمىي تەبرىكلەش پائالىيىتى كېيىنكى ئورۇنلاشتۇرۇلغان. ئەمما، ئۇلارنىڭ قارىشىچە، بۇ توشۇغۇچىغا ھېچقانداق زىيان يەتكۈزمىگەن. بىلىشىمچە، ئۇ ھۇرۇن ئەمەس.",
    "Model: a source phrase with دېيىشىچە, a group’s view with قارىشىچە and the writer’s own knowledge with بىلىشىمچە, each followed by a comma."
   ]
  }
 }
]);
