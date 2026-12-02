import { advBlock } from './_adv.js';

// Turkish B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TR_2 = advBlock('tr', 36, [
 {
  "level": "A1",
  "title": "Hayır, değil: yes, no and negation",
  "goal": "Say no, deny that something is so, and say that you do not do something or that nobody does it.",
  "can": [
   "Negate descriptions with değil and its endings: şişman değilim, ilginç değilsin, ilgili değildi",
   "Negate verbs with -mi- / -mı- before -yor: sevmiyorum, anlamıyor",
   "Use kimse, hiç and asla with a negative, and check facts with değil mi?"
  ],
  "words": [
   [
    "değil",
    "not (negates a noun or adjective)",
    "particle"
   ],
   [
    "değilim",
    "I am not",
    "v"
   ],
   [
    "değilsin",
    "you are not",
    "v"
   ],
   [
    "değildi",
    "he, she or it was not",
    "v"
   ],
   [
    "değil mi",
    "isn't it?, right?",
    "phrase"
   ],
   [
    "kimse",
    "nobody, anybody (with a negative verb)",
    "n"
   ],
   [
    "hiç",
    "at all, never",
    "adv"
   ],
   [
    "asla",
    "never",
    "adv"
   ],
   [
    "sevmiyorum",
    "I don't like",
    "v"
   ],
   [
    "anlamıyor",
    "does not understand",
    "v"
   ],
   [
    "ilgili",
    "interested",
    "adj"
   ],
   [
    "şişman",
    "fat",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Saying no: değil, the negative verb and kimse",
   "summary": "Turkish puts değil after a description and adds the personal ending to it: Ben şişman değilim! means I'm not fat!",
   "body": [
    "To say that someone or something is **not** a thing or does **not** have a quality, put **değil** after the noun or adjective. The personal ending that would normally go on the adjective moves onto **değil**: **Ben şişman değilim!** (I'm not fat!), **Sen ilginç değilsin.** (You're uninteresting.), **Ben sen değilim.** (I'm not you.). For he, she or it there is no ending: **Bu oyun kötü değil.** (This game is not bad.)",
    "**değil** also takes the past ending, giving **değildi** (was not): **O ilgili değildi.** (He wasn't interested.). Compare **Ben onun için yeterince iyi değilim.** (I'm not good enough for him.), where **değilim** comes at the very end, because Turkish puts the verb-like part last (SOV order).",
    "Verbs are negated differently: a negative syllable goes inside the verb, and with the present continuous it appears as **-mi-** or **-mı-** right before **-yor**: **Peyniri sevmiyorum.** (I don't like cheese.), **Tom buna inanmıyor.** (Tom doesn't believe it.), **Bilmiyorum.** (I don't know.). In the past it appears as **-me-** or **-ma-** before the past ending: **Seni hiç görmedim.** (I never saw you.), **Onlar oraya gitmedi.** (They did not go there.)",
    "**kimse** means nobody when the verb is negative: **Seni kimse anlamıyor.** (Nobody understands you.), **Neden kimse bunu yapmıyor?** (Why is no one doing that?). With **yok** it says nobody is there: **Arabada kimse yoktu.** (No one was in the car.). **hiç** (at all, never) and **asla** (never) also go with a negative: **O hiç mutlu değil.** (He isn't happy at all.), **Tom asla yalan söylemez.** (Tom never lies.)",
    "For yes and no, use **evet** and **hayır**: **Lütfen evet de.** (Please say yes.), **Tom hayır derse ne olur?** (What if Tom says no?). To check a fact, add **değil mi?** at the end: **Bu sabah hava çok soğuk, değil mi?** (It's very cold this morning, isn't it?) and **Tom evde değil, değil mi?** (Tom isn't at home, is he?)"
   ],
   "ex": [
    [
     "Ben şişman değilim!",
     "I'm not fat!"
    ],
    [
     "Sen ilginç değilsin.",
     "You're uninteresting."
    ],
    [
     "O ilgili değildi.",
     "He wasn't interested."
    ],
    [
     "Peyniri sevmiyorum.",
     "I don't like cheese."
    ],
    [
     "Seni kimse anlamıyor.",
     "Nobody understands you."
    ],
    [
     "Tom evde değil, değil mi?",
     "Tom isn't at home, is he?"
    ]
   ],
   "drills": [
    [
     "Say in Turkish: I'm not fat!",
     [
      "Ben şişman değilim!",
      "Şişman değilim!"
     ]
    ],
    [
     "Say in Turkish: I don't like cheese.",
     [
      "Peyniri sevmiyorum."
     ]
    ],
    [
     "Say in Turkish: Nobody understands you.",
     [
      "Seni kimse anlamıyor.",
      "Kimse seni anlamıyor."
     ]
    ],
    [
     "Say in Turkish: He wasn't interested.",
     [
      "O ilgili değildi."
     ]
    ],
    [
     "Say in Turkish: I never saw you.",
     [
      "Seni hiç görmedim."
     ]
    ],
    [
     "Say in Turkish: Tom isn't at home, is he?",
     [
      "Tom evde değil, değil mi?"
     ]
    ]
   ],
   "mistake": [
    "Ben değil şişman.",
    "Ben şişman değilim!",
    "değil comes after the adjective, not before it, and it carries the personal ending -im (compare Ben sen değilim.)."
   ]
  },
  "dialogue": {
   "title": "Evde kimse yok",
   "lines": [
    [
     "A",
     "Sen yeni misin?",
     "Are you new?"
    ],
    [
     "B",
     "Hayır, ben yeni değilim. Şimdi burada çalışıyorum.",
     "No, I'm not new. I work here now."
    ],
    [
     "A",
     "Tom evde değil, değil mi?",
     "Tom isn't at home, is he?"
    ],
    [
     "B",
     "Hayır, Tom evde değil.",
     "No, Tom isn't at home."
    ],
    [
     "A",
     "Tom bir şey biliyor mu?",
     "Does Tom know anything?"
    ],
    [
     "B",
     "Bilmiyorum. O ilgili değildi.",
     "I don't know. He wasn't interested."
    ],
    [
     "A",
     "Neden kimse bunu yapmıyor?",
     "Why is no one doing that?"
    ],
    [
     "B",
     "Bu iyi bir zaman değil.",
     "This isn't a good time."
    ]
   ],
   "qs": [
    {
     "q": "Is speaker B new?",
     "a": [
      "No",
      "No, B is not new"
     ]
    },
    {
     "q": "Is Tom at home?",
     "a": [
      "No",
      "No, he isn't"
     ]
    },
    {
     "q": "Was Tom interested?",
     "a": [
      "No",
      "No, he wasn't"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note about yourself using only negatives: say something you are not, something you do not like, and that nobody is at home today. Use değil with a personal ending, a negative verb with -mi- / -mı- and kimse.",
   "sub": "A good answer uses değilim at least once, one negative verb such as sevmiyorum, and kimse with yok or a negative verb.",
   "use": [
    "değilim",
    "sevmiyorum",
    "kimse"
   ],
   "model": [
    "Ben şişman değilim! Peyniri sevmiyorum. Bugün evde kimse yok. Tom evde değil. Asla aç değilim.",
    "The model negates an adjective with değilim, a verb with sevmiyorum, and uses kimse with yok to say nobody is home."
   ]
  }
 }
]);
