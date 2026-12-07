import { advBlock } from './_adv.js';

// Uzbek B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UZ_3 = advBlock('uz', 39, [
 {
  "level": "C1",
  "title": "Informal and polite register under pressure: friend, public notice and stranger",
  "goal": "Choose between the informal sen / senga / seni forms for a friend and the polite siz / sizga / sizni forms for strangers, and switch between them within one task.",
  "can": [
   "Say Seni kutaman. to a friend and Sizni tushunmayman. to a stranger",
   "Use Sizning tilingizni o'rganmoqchi emasman. and Diqqatingiz uchun rahmat. with polite possessives",
   "Switch between Iltimos kel. to a friend and Iltimos, niqob taqing. to a public, inside one task"
  ],
  "words": [
   [
    "qoidani",
    "the rule (object)",
    "n"
   ],
   [
    "tushunmayman",
    "I do not understand",
    "v"
   ],
   [
    "kutaman",
    "I wait",
    "v"
   ],
   [
    "tilingizni",
    "your language (polite, object)",
    "n"
   ],
   [
    "o'rganmoqchi",
    "wanting to learn",
    "adj"
   ],
   [
    "diqqatingiz",
    "your attention (polite)",
    "n"
   ],
   [
    "niqob",
    "mask",
    "n"
   ],
   [
    "taqing",
    "wear (polite request)",
    "v"
   ],
   [
    "butilkasini",
    "the bottle (object)",
    "n"
   ],
   [
    "yagona",
    "only; single",
    "adj"
   ],
   [
    "imkoniyating",
    "your chance (informal)",
    "n"
   ],
   [
    "qo'ying",
    "put (request)",
    "v"
   ]
  ],
  "grammar": {
   "title": "The same message to a friend and to a stranger",
   "summary": "A friend gets Seni kutaman. (I'll wait for you) and Iltimos kel.; a stranger or a public notice gets Sizni tushunmayman. and Iltimos, niqob taqing.",
   "body": [
    "The course teaches the pair **sen** and **siz** with matching endings: **Sening uying bormi?** to a friend and **Sizning uyingiz bormi?** to someone you respect (both: Do you have a house?); **Pivo ichasanmi?** against **Pivo ichasizmi?** The informal endings are **-ing / -san**, the polite ones **-ingiz / -siz**.",
    "Objects and datives show the pair as well: **Seni kutaman.** (I'll wait for you) has **seni**, **Sizni tushunmayman.** (I don't understand you) has **sizni**; **Senga qoidani tuşuntirolmayman.** and **Sizga qoidani tuşuntirolmayman.** both mean 'I can't explain the rule to you' (informal and polite). The polite possessive is in **Sizning tilingizni o'rganmoqchi emasman.** (I don't want to learn your language) and **Diqqatingiz uchun rahmat.** (Thank you for your attention), whereas **Bu sening yagona imkoniyating.** (This is your only chance) is informal.",
    "Requests carry **iltimos** (please) in both registers, but the verb differs. To a friend the bare stem follows: **Iltimos kel.** (Please come!). In a notice to the public the verb carries an ending: **Iltimos, niqob taqing.** (Please wear a mask.) and **Bu suv butilkasini to'ldirip qo'ying, iltimos!** (Fill up this water bottle, please!). In the earlier unit the course calls the bare command the informal one and the -ingiz ending the polite one.",
    "A harder task changes listeners within one turn: say **Seni kutaman.** to the friend, then turn to the stranger with **Sizni tushunmayman.** Do not mix endings: pronoun, possessive and verb all follow the same choice."
   ],
   "ex": [
    [
     "Sening uying bormi?",
     "Do you have a house? (informal)"
    ],
    [
     "Sizning uyingiz bormi?",
     "Do you have a house? (polite)"
    ],
    [
     "Seni kutaman.",
     "I'll wait for you. (informal seni)"
    ],
    [
     "Sizni tushunmayman.",
     "I don't understand you. (polite sizni)"
    ],
    [
     "Iltimos kel.",
     "Please come! (bare stem, to a friend)"
    ],
    [
     "Iltimos, niqob taqing.",
     "Please wear a mask."
    ]
   ],
   "drills": [
    [
     "Say to a friend: I'll wait for you.",
     [
      "Seni kutaman."
     ]
    ],
    [
     "Say to a stranger: I don't understand you.",
     [
      "Sizni tushunmayman."
     ]
    ],
    [
     "Say to a friend: I can't explain the rule to you.",
     [
      "Senga qoidani tuşuntirolmayman."
     ]
    ],
    [
     "Say politely: I can't explain the rule to you.",
     [
      "Sizga qoidani tuşuntirolmayman."
     ]
    ],
    [
     "Say politely: Thank you for your attention.",
     [
      "Diqqatingiz uchun rahmat."
     ]
    ],
    [
     "Say to a friend: Please come!",
     [
      "Iltimos kel."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a stranger",
   "lines": [
    [
     "A",
     "Pivo ichasanmi?",
     "Do you drink beer? (informal)"
    ],
    [
     "B",
     "Seni kutaman.",
     "I'll wait for you. (informal seni)"
    ],
    [
     "A",
     "Pivo ichasizmi?",
     "Do you drink beer? (polite)"
    ],
    [
     "B",
     "Sizni tushunmayman.",
     "I don't understand you. (polite sizni)"
    ],
    [
     "A",
     "Iltimos kel.",
     "Please come! (bare stem, to a friend)"
    ],
    [
     "B",
     "Iltimos, niqob taqing.",
     "Please wear a mask."
    ]
   ],
   "qs": [
    {
     "q": "Which line is polite and says 'I don't understand you'?",
     "a": [
      "Sizni tushunmayman",
      "I don't understand you"
     ]
    },
    {
     "q": "Which line is a bare request to a friend?",
     "a": [
      "Iltimos kel",
      "Please come"
     ]
    }
   ]
  },
  "text": {
   "title": "Sen and siz",
   "kind": "Article",
   "paras": [
    [
     "Sening uying bormi? Sizning uyingiz bormi?",
     "Do you have a house? (informal) Do you have a house? (polite)"
    ],
    [
     "Senga qoidani tuşuntirolmayman. Sizga qoidani tuşuntirolmayman.",
     "I can't explain the rule to you. (informal senga) I can't explain the rule to you. (polite sizga)"
    ],
    [
     "Iltimos kel. Iltimos, niqob taqing.",
     "Please come! (bare stem, to a friend) Please wear a mask."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph contrasts informal and polite 'I can't explain the rule to you'?",
     "a": [
      "the second"
     ]
    },
    {
     "q": "Which paragraph contrasts a request to a friend and a request in a notice?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short scene with two parts (120–150 words). First tell a friend you will wait for him and ask him politely to come. Then speak to a stranger: say you do not understand him and thank the audience for their attention. Keep informal and polite forms apart.",
   "sub": "A good answer uses seni and Iltimos kel for the friend, and sizni and -ingiz for the stranger.",
   "use": [
    "kutaman",
    "tushunmayman"
   ],
   "model": [
    "1) Telefonda. Salom, Tom! Nima gap? Bugun men kutubxonada yangi kitob haqida nutq so'zlayman. Men ozgina qo'rqyapman, shuning uchun menga sening yordaming kerak. Iltimos kel. Sen birinchi savolni berasan, keyin boshqalar uchun ham oson bo'ladi. Seni eshik yonida kutaman. Kech qolma! 2) Kutubxonada. Hurmatli mehmonlar, endi savollar uchun vaqt bor. Marhamat! Kechirasiz, men sizni tushunmayman. Bu yerda ovoz juda past. Iltimos, buni yana bir marta ayting. Rahmat, endi tushunaman. Siz mutlaqo haqsiz: bu kitobni o'qish oson emas. Men uni uch marta o'qidim va hali ham hamma narsani tushunmayman. Siz uchun bir maslahat bor: avval faqat birinchi qismini o'qing. Keyin boshqa qismlarini o'qish ancha oson bo'ladi. Bu savolingizga javob berdimi? Juda yaxshi. Kitob kutubxonada bor, uni bugun olish mumkin. Boshqa savollar bo'lsa, men yana yarim soat shu yerda bo'laman. Sizlar bilan gaplashish men uchun katta baxt edi. Diqqatingiz uchun rahmat!",
    "The model uses seni, sening and the bare request kel for the friend, and sizni, haqsiz and -ingiz for the stranger and the audience."
   ]
  },
  "situations": [
   {
    "prompt": "A friend is late. Tell him in informal speech that you will wait for him.",
    "criteria": [
     "Uses seni",
     "Does not use siz forms"
    ],
    "model": [
     "Seni kutaman.",
     "I'll wait for you. (informal seni)"
    ],
    "evidence": [
     "Seni kutaman.",
     "I'll wait for you. (informal seni)"
    ]
   },
   {
    "prompt": "A stranger speaks to you quickly. Say politely that you do not understand him.",
    "criteria": [
     "Uses sizni",
     "Uses a polite form"
    ],
    "model": [
     "Sizni tushunmayman.",
     "I don't understand you. (polite sizni)"
    ],
    "evidence": [
     "Sizni tushunmayman.",
     "I don't understand you. (polite sizni)"
    ]
   },
   {
    "prompt": "You close a talk to an audience. Thank them for their attention politely.",
    "criteria": [
     "Uses diqqatingiz",
     "Uses the polite possessive -ingiz"
    ],
    "model": [
     "Diqqatingiz uchun rahmat.",
     "Thank you for your attention. (polite -ingiz)"
    ],
    "evidence": [
     "Diqqatingiz uchun rahmat.",
     "Thank you for your attention. (polite -ingiz)"
    ]
   },
   {
    "prompt": "Your friend and a stranger are both at the door. Tell your friend you will wait for him, then tell the stranger politely you do not understand him.",
    "criteria": [
     "Uses seni for the friend",
     "Uses sizni for the stranger",
     "Switches register inside one task"
    ],
    "model": [
     "Seni kutaman. Sizni tushunmayman.",
     "I'll wait for you. (informal seni) I don't understand you. (polite sizni)"
    ],
    "evidence": [
     "Seni kutaman. Sizni tushunmayman.",
     "I'll wait for you. (informal seni) I don't understand you. (polite sizni)"
    ]
   }
  ]
 }
]);
