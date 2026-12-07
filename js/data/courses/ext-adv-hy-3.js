import { advBlock } from './_adv.js';

// Armenian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HY_3 = advBlock('hy', 37, [
 {
  "level": "C1",
  "title": "Register at C1: Դու and քեզ against Դուք and ձեզ with permission, trust and talking with",
  "goal": "Keep Դու and քեզ with a friend and Դուք and ձեզ with a stranger through statements about what may be done, trust, and talking with someone, and switch between them in one task.",
  "can": [
   "I can tell a friend Դու կարող ես մնալ այստեղ։ and a stranger Դուք կարող եք սպասել այս սենյակում։",
   "I can say Դու չես կարող այնտեղ գնալ։ to a friend and Այստեղ դուք չեք կարող երգել: politely.",
   "I can say Ես վստահում էի քեզ, Թոմ։ to a friend and Ես հավատում եմ ձեզ: or Մենք ուզում ենք խոսել ձեզ հետ: politely."
  ],
  "words": [
   [
    "վստահում",
    "trust (I trust, you trust)",
    "v",
    "vstahum"
   ],
   [
    "սենյակում",
    "in the room",
    "n",
    "senyakum"
   ],
   [
    "երգել",
    "to sing",
    "v",
    "ergel"
   ],
   [
    "հասցեն",
    "the address",
    "n",
    "hastsen"
   ],
   [
    "ծնողներին",
    "the parents (to)",
    "n",
    "tsnoghnerin"
   ],
   [
    "այստեղ",
    "here",
    "adv",
    "aysteġ"
   ],
   [
    "այնտեղ",
    "there",
    "adv",
    "aynteġ"
   ],
   [
    "մնալ",
    "to stay",
    "v",
    "mnal"
   ],
   [
    "բացատրել",
    "to explain",
    "v",
    "bacʻatrel"
   ],
   [
    "կտեղեկացնեմ",
    "I will let know",
    "v",
    "kteghekatsnem"
   ]
  ],
  "grammar": {
   "title": "Register at C1: Դու and Դուք through permission, belief and talking with",
   "summary": "The friend forms Դու կարող ես մնալ այստեղ։ and Ես վստահում էի քեզ։ have polite partners Դուք կարող եք սպասել այս սենյակում։ and Ես հավատում եմ ձեզ։",
   "body": [
    "The A2 units taught Դու with the ending -ես and Դուք with -եք, and the objects քեզ and ձեզ. At C1 the demand is to keep that match through statements about permission, prohibition and belief, and to choose the level from the listener. Compare **Դու կարող ես մնալ այստեղ։** (You may stay here.) with **Դուք կարող եք սպասել այս սենյակում։** (You can wait in this room.). The pronoun and the verb ending change together: կարող ես and կարող եք.",
    "Prohibitions work the same way: **Դու չես կարող այնտեղ գնալ։** (You can't go there.) to a friend and **Այստեղ դուք չեք կարող երգել:** (You can't sing here.) to a stranger. The negative chես against չեք shows the level, and the object form shows it too in **Ես վստահում էի քեզ, Թոմ։** (I trusted you, Tom.) against **Ես հավատում եմ ձեզ:** (I believe you.).",
    "With a postposition the object form stays the same: **Ես քեզ հետ էի խոսում։** (I was speaking to you.) to a friend, **Մենք ուզում ենք խոսել ձեզ հետ:** (We want to talk to you.) to a stranger. A capital Ձեզ in some sentences marks the same polite pronoun.",
    "Do not mix the two sets inside one sentence. In a task with two listeners, such as your friend Tom and a visitor, choose Դու and քեզ for the first and Դուք and ձեզ for the second."
   ],
   "ex": [
    [
     "Դու կարող ես մնալ այստեղ։",
     "Du karogh es mnal aystegh. — You may stay here."
    ],
    [
     "Դուք կարող եք սպասել այս սենյակում։",
     "Duk karogh ek spasel ays senyakum. — You can wait in this room."
    ],
    [
     "Դու չես կարող այնտեղ գնալ։",
     "Du ches karogh ayntegh gnal. — You can't go there."
    ],
    [
     "Այստեղ դուք չեք կարող երգել:",
     "Aystegh duk chek karogh yergel. — You can't sing here."
    ],
    [
     "Ես վստահում էի քեզ, Թոմ։",
     "Yes vstahum ei kez, Tom. — I trusted you, Tom."
    ],
    [
     "Ես հավատում եմ ձեզ:",
     "Yes havatum em dzez. — I believe you."
    ]
   ],
   "drills": [
    [
     "Tell a friend that he may stay here.",
     [
      "Դու կարող ես մնալ այստեղ։"
     ]
    ],
    [
     "Tell a stranger that he can wait in this room.",
     [
      "Դուք կարող եք սպասել այս սենյակում։"
     ]
    ],
    [
     "Tell a friend that he can't go there.",
     [
      "Դու չես կարող այնտեղ գնալ։"
     ]
    ],
    [
     "Tell a stranger that he can't sing here.",
     [
      "Այստեղ դուք չեք կարող երգել:"
     ]
    ],
    [
     "Tell your friend Tom that you trusted him.",
     [
      "Ես վստահում էի քեզ, Թոմ։"
     ]
    ],
    [
     "Tell a stranger politely that you believe him.",
     [
      "Ես հավատում եմ ձեզ:"
     ]
    ]
   ],
   "mistake": [
    "Դու կարող ես սպասել այս սենյակում։ (to a stranger)",
    "Դուք կարող եք սպասել այս սենյակում։",
    "Դու is for a friend; a stranger is addressed with Դուք and the verb ending -եք."
   ]
  },
  "dialogue": {
   "title": "A host, a guest and a friend",
   "lines": [
    [
     "A",
     "Դուք կարող եք սպասել այս սենյակում։",
     "Duk karogh ek spasel ays senyakum. — You can wait in this room."
    ],
    [
     "B",
     "Մենք ուզում ենք խոսել ձեզ հետ:",
     "Menk uzum enk khosel dzez het. — We want to talk to you."
    ],
    [
     "A",
     "Դուք գտա՞ք ձեր ծնողներին:",
     "Duk gtak dzer tsnoghnerin? — Did you find your parents?"
    ],
    [
     "B",
     "Ես ձեզ հասցեն կտամ։",
     "Yes dzez hastsen ktam. — I'll give you the address."
    ],
    [
     "A",
     "Այստեղ դուք չեք կարող երգել:",
     "Aystegh duk chek karogh yergel. — You can't sing here."
    ],
    [
     "B",
     "Ես վստահում էի քեզ, Թոմ։",
     "Yes vstahum ei kez, Tom. — I trusted you, Tom."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use for the guest?",
     "a": [
      "Դուք",
      "duk",
      "the polite one"
     ]
    },
    {
     "q": "Whom does B address with քեզ in the last line?",
     "a": [
      "Tom",
      "a friend"
     ]
    }
   ]
  },
  "text": {
   "title": "Notes to a visitor and to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Դուք կարող եք սպասել այս սենյակում։ Այստեղ դուք չեք կարող երգել:",
     "Duk karogh ek spasel ays senyakum. Aystegh duk chek karogh yergel. — You can wait in this room. You can't sing here."
    ],
    [
     "Դու կարող ես մնալ այստեղ։ Դու չես կարող այնտեղ գնալ։",
     "Du karogh es mnal aystegh. Du ches karogh ayntegh gnal. — You may stay here. You can't go there."
    ],
    [
     "Մենք ուզում ենք խոսել ձեզ հետ: Ես քեզ հետ էի խոսում։",
     "Menk uzum enk khosel dzez het. Yes kez het ei khosum. — We want to talk to you. I was speaking to you."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph addresses a friend with Դու?",
     "a": [
      "the second",
      "second"
     ]
    },
    {
     "q": "Which pronoun form does the third paragraph use first?",
     "a": [
      "ձեզ",
      "dzez",
      "the polite one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a note in two parts (120–150 words in all). First write to a visitor you do not know: tell him he can wait in this room and that you will give him the address, using Դուք and ձեզ. Then write to your friend Tom with Դու and քեզ: tell him he may stay here and that you trusted him. Keep Դուք and ձեզ for the visitor and Դու and քեզ for Tom, and do not mix them inside one sentence. Use frames from this unit and the examples. A good answer chooses the frame from the listener.",
   "sub": "Uses Դուք կարող եք and ձեզ for the visitor and Դու կարող ես and քեզ for Tom.",
   "use": [
    "սենյակում",
    "հասցեն"
   ],
   "model": [
    "Բարև ձեզ և բարի գալուստ։ Տնօրենը մի փոքր ուշանում է, որովհետև կարևոր հանդիպում ունի։ Դուք կարող եք սպասել այս սենյակում։ Սեղանի վրա ջուր, սուրճ և թերթեր կան։ Եթե ձեզ որևէ բան պետք լինի, խնդրում եմ, ասեք ինձ։ Հանդիպումից հետո դուք պետք է գնաք մեր մյուս գրասենյակը։ Ես ձեզ հասցեն կտամ և կբացատրեմ, թե որ ավտոբուսն է այնտեղ գնում։ Շնորհակալ եմ, որ սպասում եք։\nԲարև, Թոմ։ Դու կարող ես մնալ այստեղ մինչև կիրակի։ Բանալին սեղանի վրա է, իսկ ուտելիքը սառնարանում է։ Երեկ դու ինձ ասացիր, որ կորցրել ես իմ գիրքը։ Ես վստահում էի քեզ, Թոմ, և հիմա էլ վստահում եմ։ Լավ է, որ դու ինձ ճիշտն ասացիր։ Գիրքը թանկ չէր, և ես բարկացած չեմ։ Երեկոյան ես քեզ կզանգեմ, և մենք միասին կընթրենք։ Եթե ուզում ես, քո եղբորն էլ հրավիրիր։",
    "The model uses Դուք and ձեզ for the visitor and Դու and քեզ for Tom."
   ]
  },
  "situations": [
   {
    "prompt": "A visitor you do not know arrives early. Tell him politely that he can wait in this room.",
    "criteria": [
     "Uses Դուք",
     "Uses the polite ending -եք (կարող եք)"
    ],
    "model": [
     "Դուք կարող եք սպասել այս սենյակում։",
     "Duk karogh ek spasel ays senyakum. — You can wait in this room."
    ],
    "evidence": [
     "Դուք կարող եք սպասել այս սենյակում։",
     "Duk karogh ek spasel ays senyakum. — You can wait in this room."
    ]
   },
   {
    "prompt": "A stranger starts singing in a quiet hall. Tell him politely that he can't sing here.",
    "criteria": [
     "Uses դուք and չեք",
     "Mentions singing (երգել)"
    ],
    "model": [
     "Այստեղ դուք չեք կարող երգել:",
     "Aystegh duk chek karogh yergel. — You can't sing here."
    ],
    "evidence": [
     "Այստեղ դուք չեք կարող երգել:",
     "Aystegh duk chek karogh yergel. — You can't sing here."
    ]
   },
   {
    "prompt": "Your friend Tom arrives and a visitor you do not know arrives with him. Tell Tom he may stay here, then tell the visitor he can wait in this room.",
    "criteria": [
     "Uses Դու and կարող ես for Tom",
     "Uses Դուք and կարող եք for the visitor",
     "Switches pronoun and ending between the two sentences"
    ],
    "model": [
     "Դու կարող ես մնալ այստեղ։ Դուք կարող եք սպասել այս սենյակում։",
     "Du karogh es mnal aystegh. Duk karogh ek spasel ays senyakum. — You may stay here. You can wait in this room."
    ],
    "evidence": [
     "Դուք կարող եք սպասել այս սենյակում։",
     "Duk karogh ek spasel ays senyakum. — You can wait in this room."
    ]
   }
  ]
 }
]);
