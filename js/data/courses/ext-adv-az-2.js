import { advBlock } from './_adv.js';

// Azerbaijani B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AZ_2 = advBlock('az', 34, [
 {
  "level": "A1",
  "title": "Describing family: atam, anam, qardaşım",
  "goal": "Talk about your family and friends: who they are, where they work and live, and what they are like.",
  "can": [
   "Name family members: atam, anam, qardaşım, dostum",
   "Describe someone with -dır / -dur: Mənim atam cavandır",
   "Say where they work or live with -da / -də: Mənim atam fabrikdə işləyir"
  ],
  "words": [
   [
    "atam",
    "my father",
    "n"
   ],
   [
    "anam",
    "my mother",
    "n"
   ],
   [
    "qardaşım",
    "my brother",
    "n"
   ],
   [
    "dostum",
    "my friend",
    "n"
   ],
   [
    "ailə",
    "family",
    "n"
   ],
   [
    "valideynlərim",
    "my parents",
    "n"
   ],
   [
    "cavandır",
    "is young",
    "adj"
   ],
   [
    "yorğundur",
    "is tired",
    "adj"
   ],
   [
    "fabrikdə",
    "at a factory",
    "n"
   ],
   [
    "iş adamıdır",
    "is a businessman",
    "n"
   ],
   [
    "yaxşı qadındır",
    "is a good woman",
    "n"
   ],
   [
    "Tokioda",
    "in Tokyo",
    "n"
   ],
   [
    "təmizləyir",
    "cleans",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing family: atam, anam and the ending -dır",
   "summary": "Name a relative and say what they are or do: Mənim atam cavandır means My father is young.",
   "body": [
    "Family words take an ending that means my: **atam** (my father), **anam** (my mother), **qardaşım** (my brother), **dostum** (my friend). You can add **mənim** in front, as in **Mənim qardaşım Tokioda yaşayır.** (My brother lives in Tokyo.)",
    "To say what a person is like or what they are, put **-dır / -dur** after the describing word: **Mənim atam cavandır.** (My father is young.) **Atam çox yorğundur.** (My father is very tired.) **Mənim atam iş adamıdır.** (My father is a businessman.) **Mənim anam yaxşı qadındır.** (My mother is a good woman.)",
    "To say where they work or live, use **-da / -də**: **Mənim atam fabrikdə işləyir.** (My father works at a factory.) For what they do, the present ends in -ir: **Anam otağı təmizləyir.** (My mother cleans the room.)"
   ],
   "ex": [
    [
     "Mənim atam cavandır.",
     "My father is young."
    ],
    [
     "Atam çox yorğundur.",
     "My father is very tired."
    ],
    [
     "Mənim anam yaxşı qadındır.",
     "My mother is a good woman."
    ],
    [
     "Mənim atam fabrikdə işləyir.",
     "My father works at a factory."
    ],
    [
     "Mənim qardaşım Tokioda yaşayır.",
     "My brother lives in Tokyo."
    ],
    [
     "Anam otağı təmizləyir.",
     "My mother cleans the room."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: My father is young.",
     [
      "Mənim atam cavandır."
     ]
    ],
    [
     "Say in Azerbaijani: My father works at a factory.",
     [
      "Mənim atam fabrikdə işləyir."
     ]
    ],
    [
     "Say in Azerbaijani: My mother is a good woman.",
     [
      "Mənim anam yaxşı qadındır."
     ]
    ],
    [
     "Say in Azerbaijani: My brother lives in Tokyo.",
     [
      "Mənim qardaşım Tokioda yaşayır."
     ]
    ],
    [
     "Say in Azerbaijani: My mother cleans the room.",
     [
      "Anam otağı təmizləyir."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking about family",
   "lines": [
    [
     "A",
     "Mənim ailəm var.",
     "I have a family."
    ],
    [
     "B",
     "Sənin atan nə işləyir?",
     "What does your father do?"
    ],
    [
     "A",
     "Mənim atam fabrikdə işləyir.",
     "My father works at a factory."
    ],
    [
     "B",
     "Bəs anan?",
     "And your mother?"
    ],
    [
     "A",
     "Anam otağı təmizləyir.",
     "My mother cleans the room."
    ],
    [
     "B",
     "Bəs qardaşın?",
     "And your brother?"
    ],
    [
     "A",
     "Mənim qardaşım Tokioda yaşayır.",
     "My brother lives in Tokyo."
    ]
   ],
   "qs": [
    {
     "q": "Where does A's father work?",
     "a": [
      "At a factory",
      "factory"
     ]
    },
    {
     "q": "Where does A's brother live?",
     "a": [
      "In Tokyo",
      "Tokyo"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about your family: who they are, what they are like, and where they work or live.",
   "sub": "A good answer names relatives (atam, anam, qardaşım), describes one with -dır and says where one works or lives with -da.",
   "use": [
    "atam",
    "qardaşım"
   ],
   "model": [
    "Mənim atam cavandır. Mənim atam fabrikdə işləyir. Mənim anam yaxşı qadındır. Mənim qardaşım Tokioda yaşayır.",
    "The model names relatives, describes them and says where they work and live, using only attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: sən or siz, informal and polite you",
  "goal": "Choose between informal sən and polite siz, with the matching personal endings.",
  "can": [
   "Say Sən çox gözəlsən to a friend and Siz çox gözəlsiniz politely",
   "Ask Sən Tom deyilsən? or Siz Tom deyilsiz?",
   "Say Qalib gəldin or Qalib gəldiniz"
  ],
  "words": [
   [
    "sən",
    "you (informal, one person)",
    "pron"
   ],
   [
    "siz",
    "you (polite, or several people)",
    "pron"
   ],
   [
    "gözəlsən",
    "you are beautiful (with sən)",
    "adj"
   ],
   [
    "gözəlsiniz",
    "you are beautiful (with siz)",
    "adj"
   ],
   [
    "deyilsən",
    "you are not (with sən)",
    "v"
   ],
   [
    "deyilsiz",
    "you are not (with siz)",
    "v"
   ],
   [
    "bilirsən",
    "you know (with sən)",
    "v"
   ],
   [
    "bilirsiniz",
    "you know (with siz)",
    "v"
   ],
   [
    "gəldin",
    "you came (with sən)",
    "v"
   ],
   [
    "gəldiniz",
    "you came (with siz)",
    "v"
   ],
   [
    "qalib",
    "winner",
    "n"
   ],
   [
    "birinci",
    "first",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal sən and polite siz",
   "summary": "Use sən with friends and siz to be polite: Sən çox gözəlsən versus Siz çox gözəlsiniz.",
   "body": [
    "Azerbaijani has two words for you. **sən** is informal and the personal ending is **-sən**: **Sən çox gözəlsən.** (You are very beautiful.) **Sən Tom deyilsən?** (Aren't you Tom?) **Sən bilirsən!** (You know!)",
    "**siz** is polite and the ending is **-siniz**, often shortened to **-siz**: **Siz çox gözəlsiniz.** **Siz Tom deyilsiz?** **Bilirsiniz!** or **Bilirsiz!** In the past the pair is **Qalib gəldin.** (informal) and **Qalib gəldiniz.** (polite): You won.",
    "**siz** is also the word for several people, but it addresses one person too: **Siz Tom deyilsiz?** asks about one man, Tom. Compare the pair **Birinci sən.** and **Birinci siz.** (You're first.)"
   ],
   "ex": [
    [
     "Sən çox gözəlsən.",
     "You are very beautiful."
    ],
    [
     "Siz çox gözəlsiniz.",
     "You are very beautiful."
    ],
    [
     "Sən Tom deyilsən?",
     "Aren't you Tom?"
    ],
    [
     "Siz Tom deyilsiz?",
     "Aren't you Tom?"
    ],
    [
     "Birinci sən.",
     "You're first."
    ],
    [
     "Birinci siz.",
     "You're first."
    ]
   ],
   "drills": [
    [
     "Tell a friend in Azerbaijani: You are very beautiful.",
     [
      "Sən çox gözəlsən."
     ]
    ],
    [
     "Tell a stranger politely in Azerbaijani: You are very beautiful.",
     [
      "Siz çox gözəlsiniz."
     ]
    ],
    [
     "Ask a friend in Azerbaijani: Aren't you Tom?",
     [
      "Sən Tom deyilsən?"
     ]
    ],
    [
     "Ask a stranger politely in Azerbaijani: Aren't you Tom?",
     [
      "Siz Tom deyilsiz?"
     ]
    ],
    [
     "Tell a friend in Azerbaijani: You won.",
     [
      "Qalib gəldin."
     ]
    ],
    [
     "Tell an older stranger politely in Azerbaijani: You won.",
     [
      "Qalib gəldiniz."
     ]
    ]
   ],
   "mistake": [
    "Siz çox gözəlsən.",
    "Siz çox gözəlsiniz.",
    "With the polite siz the ending is -siniz (or -siz), not the sən ending -sən."
   ]
  },
  "dialogue": {
   "title": "At a competition",
   "lines": [
    [
     "A",
     "Siz Tom deyilsiz?",
     "Aren't you Tom?"
    ],
    [
     "B",
     "Bəli, mən Tomam.",
     "Yes, I am Tom."
    ],
    [
     "A",
     "Mən hazıram. Bəs siz?",
     "I'm ready. And you?"
    ],
    [
     "B",
     "Mən də hazıram.",
     "I am ready too."
    ],
    [
     "A",
     "Birinci siz.",
     "You're first."
    ],
    [
     "B",
     "Sağ ol.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Does A use sən or siz to Tom?",
     "a": [
      "siz",
      "siz, the polite form"
     ]
    },
    {
     "q": "Who goes first?",
     "a": [
      "Tom",
      "B"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are with a close friend and you see that she has won a race. Tell her in the informal way that she won.",
    "criteria": [
     "Uses the informal gəldin",
     "Does not use the polite ending -iniz"
    ],
    "model": [
     "Qalib gəldin.",
     "You won."
    ],
    "evidence": [
     "Qalib gəldin.",
     "You won."
    ]
   },
   {
    "prompt": "You are at a conference and meet a man you do not know who looks like Tom. Politely ask whether he is Tom.",
    "criteria": [
     "Uses the polite siz",
     "Uses the polite ending in deyilsiz"
    ],
    "model": [
     "Siz Tom deyilsiz?",
     "Aren't you Tom?"
    ],
    "evidence": [
     "Siz Tom deyilsiz?",
     "Aren't you Tom?"
    ]
   },
   {
    "prompt": "You are letting an older guest go through the door first. Politely tell her that she is first.",
    "criteria": [
     "Uses the polite siz",
     "Does not use sən"
    ],
    "model": [
     "Birinci siz.",
     "You're first."
    ],
    "evidence": [
     "Birinci siz.",
     "You're first."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register in cases and possessives: sənə or sizə",
  "goal": "Use the informal and polite forms of you in the dative, accusative, ablative and possessive: sənə, səni, səndən, sənin versus sizə, sizi, sizdən, sizin.",
  "can": [
   "Say Sənə ehtiyacım var to a friend and Sizə ehtiyacım var politely",
   "Ask Səni kim gördü? or Sizi kim gördü?",
   "Use sənin müəllimin or sizin müəlliminiz"
  ],
  "words": [
   [
    "sənə",
    "to you (informal)",
    "pron"
   ],
   [
    "sizə",
    "to you (polite or plural)",
    "pron"
   ],
   [
    "səni",
    "you (object, informal)",
    "pron"
   ],
   [
    "sizi",
    "you (object, polite or plural)",
    "pron"
   ],
   [
    "səndən",
    "from you (informal)",
    "pron"
   ],
   [
    "sizdən",
    "from you (polite or plural)",
    "pron"
   ],
   [
    "sənin",
    "your (informal)",
    "pron"
   ],
   [
    "sizin",
    "your (polite or plural)",
    "pron"
   ],
   [
    "ehtiyacım",
    "my need",
    "n"
   ],
   [
    "müəllimin",
    "your teacher (informal)",
    "n"
   ],
   [
    "müəlliminiz",
    "your teacher (polite)",
    "n"
   ],
   [
    "yenidən",
    "again",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register in cases and possessives: sənə or sizə",
   "summary": "Every case of sən has a polite partner from siz: Sənə ehtiyacım var and Sizə ehtiyacım var.",
   "body": [
    "The case forms follow the sən or siz choice. The dative: **Sənə ehtiyacım var.** and **Sizə ehtiyacım var.** (I need you.) The accusative: **Səni kim gördü?** and **Sizi kim gördü?** (Who saw you?) The ablative: **Səndən xoşum gəlir.** and **Sizdən xoşum gəlir.** (I like you.)",
    "The possessive changes both the pronoun and the ending on the noun: **Mən sənin müəllimin olacam.** and **Mən sizin müəlliminiz olacam.** (I'll be your teacher.) The noun takes -in for sən and -iniz for siz. Likewise **Problemin odur ki …** and **Probleminiz odur ki …**",
    "With a postposition the pair is **Sənlə yenidən danışmaq istərdim.** and **Sizinlə yenidən danışmaq istərdim.** (I'd like to talk to you again.)"
   ],
   "ex": [
    [
     "Sənə ehtiyacım var.",
     "I need you."
    ],
    [
     "Sizə ehtiyacım var.",
     "I need you."
    ],
    [
     "Səni kim gördü?",
     "Who saw you?"
    ],
    [
     "Sizi kim gördü?",
     "Who saw you?"
    ],
    [
     "Mən sizin müəlliminiz olacam.",
     "I'll be your teacher."
    ],
    [
     "Sizinlə yenidən danışmaq istərdim.",
     "I'd like to talk to you again."
    ]
   ],
   "drills": [
    [
     "Tell a friend in Azerbaijani: I need you.",
     [
      "Sənə ehtiyacım var."
     ]
    ],
    [
     "Tell a stranger politely in Azerbaijani: I need you.",
     [
      "Sizə ehtiyacım var."
     ]
    ],
    [
     "Ask a friend in Azerbaijani: Who saw you?",
     [
      "Səni kim gördü?"
     ]
    ],
    [
     "Ask a stranger politely in Azerbaijani: Who saw you?",
     [
      "Sizi kim gördü?"
     ]
    ],
    [
     "Tell a friend in Azerbaijani: I like you.",
     [
      "Səndən xoşum gəlir."
     ]
    ],
    [
     "Tell a student politely in Azerbaijani: I'll be your teacher.",
     [
      "Mən sizin müəlliminiz olacam."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting a teacher",
   "lines": [
    [
     "A",
     "Mən sizin müəlliminiz olacam.",
     "I'll be your teacher."
    ],
    [
     "B",
     "Sizinlə də tanış olmaq xoş oldu.",
     "It's nice to meet you too."
    ],
    [
     "A",
     "Sizə yardım edəcəm.",
     "I'll help you."
    ],
    [
     "B",
     "Sizə ehtiyacım var.",
     "I need you."
    ],
    [
     "A",
     "Sizinlə yenidən danışmaq istərdim.",
     "I'd like to talk to you again."
    ],
    [
     "B",
     "Sağ olun.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What will A be?",
     "a": [
      "B's teacher",
      "teacher"
     ]
    },
    {
     "q": "Do the speakers use sənə or sizə?",
     "a": [
      "sizə",
      "sizə, the polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are talking to your best friend and want him to know that you need him. Tell him in the informal way.",
    "criteria": [
     "Uses the informal sənə",
     "Does not use sizə"
    ],
    "model": [
     "Sənə ehtiyacım var.",
     "I need you."
    ],
    "evidence": [
     "Sənə ehtiyacım var.",
     "I need you."
    ]
   },
   {
    "prompt": "A stranger at a hotel tells you that something happened to them last night. Politely ask the stranger who saw them.",
    "criteria": [
     "Uses the polite sizi",
     "Does not use səni"
    ],
    "model": [
     "Sizi kim gördü?",
     "Who saw you?"
    ],
    "evidence": [
     "Sizi kim gördü?",
     "Who saw you?"
    ]
   },
   {
    "prompt": "You are meeting a new class and you are the teacher. Tell the students politely that you will be their teacher.",
    "criteria": [
     "Uses the polite sizin",
     "Uses the polite ending -iniz on müəllim"
    ],
    "model": [
     "Mən sizin müəlliminiz olacam.",
     "I'll be your teacher."
    ],
    "evidence": [
     "Mən sizin müəlliminiz olacam.",
     "I'll be your teacher."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register in requests: zəhmət olmasa, gözlə and gözləyin",
  "goal": "Make requests and apologies in the informal or the polite register: gözlə versus gözləyin, bağışla versus bağışlayın.",
  "can": [
   "Say Zəhmət olmasa, bir dəqiqə gözlə to a friend and gözləyin politely",
   "Say Bağışla məni or Bağışlayın məni",
   "Say don't to a friend with -ma and to a polite listener with -mayın: danışma, danışmayın"
  ],
  "words": [
   [
    "zəhmət olmasa",
    "please",
    "phrase"
   ],
   [
    "gözlə",
    "wait (informal)",
    "v"
   ],
   [
    "gözləyin",
    "wait (polite or plural)",
    "v"
   ],
   [
    "bağışla",
    "forgive (informal)",
    "v"
   ],
   [
    "bağışlayın",
    "forgive (polite or plural)",
    "v"
   ],
   [
    "danışma",
    "don't talk (informal)",
    "v"
   ],
   [
    "danışmayın",
    "don't talk (polite or plural)",
    "v"
   ],
   [
    "davam edin",
    "please continue",
    "phrase"
   ],
   [
    "üzr istəyirəm",
    "I apologise",
    "phrase"
   ],
   [
    "lütfən",
    "please",
    "adv"
   ],
   [
    "xahiş edirəm",
    "please",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register in requests: informal and polite imperatives",
   "summary": "Add zəhmət olmasa and choose the imperative by register: Zəhmət olmasa, bir dəqiqə gözlə versus Zəhmət olmasa, bir dəqiqə gözləyin.",
   "body": [
    "Please is **zəhmət olmasa**, **xahiş edirəm** or **lütfən**. With a friend, the imperative is the short stem: **Zəhmət olmasa, bir dəqiqə gözlə.** (Please wait a minute.) With a stranger or several people it ends in -in: **Zəhmət olmasa, bir dəqiqə gözləyin.** and **Zəhmət olmasa, davam edin.** (Please proceed.)",
    "Sorry follows the same split: **Bağışla məni.** (informal) and **Bağışlayın məni.** (polite) both mean Forgive me. **Üzr istəyirəm.** is a neutral apology.",
    "Negative orders also change: **Sənə dedim ki, onunla danışma.** (informal) and **Sizə dedim ki, onunla danışmayın.** (polite) both mean I told you not to talk to him. The informal negative ends in -ma and the polite one in -mayın."
   ],
   "ex": [
    [
     "Zəhmət olmasa, bir dəqiqə gözlə.",
     "Please wait a minute."
    ],
    [
     "Zəhmət olmasa, bir dəqiqə gözləyin.",
     "Please wait a minute."
    ],
    [
     "Zəhmət olmasa, davam edin.",
     "Please proceed."
    ],
    [
     "Bağışla məni.",
     "Forgive me."
    ],
    [
     "Bağışlayın məni.",
     "Forgive me."
    ],
    [
     "Sizə dedim ki, onunla danışmayın.",
     "I told you not to talk to him."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Azerbaijani: Please wait a minute.",
     [
      "Zəhmət olmasa, bir dəqiqə gözlə."
     ]
    ],
    [
     "Ask a stranger politely in Azerbaijani: Please wait a minute.",
     [
      "Zəhmət olmasa, bir dəqiqə gözləyin."
     ]
    ],
    [
     "Say politely in Azerbaijani: Please proceed.",
     [
      "Zəhmət olmasa, davam edin."
     ]
    ],
    [
     "Say to a friend in Azerbaijani: Forgive me.",
     [
      "Bağışla məni."
     ]
    ],
    [
     "Say politely in Azerbaijani: Forgive me.",
     [
      "Bağışlayın məni."
     ]
    ],
    [
     "Tell a friend in Azerbaijani: I told you not to talk to him.",
     [
      "Sənə dedim ki, onunla danışma."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a meeting",
   "lines": [
    [
     "A",
     "Bağışlayın məni.",
     "Forgive me."
    ],
    [
     "B",
     "Zəhmət olmasa, davam edin.",
     "Please proceed."
    ],
    [
     "A",
     "Zəhmət olmasa, bir dəqiqə gözləyin.",
     "Please wait a minute."
    ],
    [
     "B",
     "Sizə dedim ki, onunla danışmayın.",
     "I told you not to talk to him."
    ],
    [
     "A",
     "Üzr istəyirəm.",
     "Sorry."
    ],
    [
     "B",
     "Xahiş edirəm.",
     "Please."
    ]
   ],
   "qs": [
    {
     "q": "Does A say bağışla or bağışlayın?",
     "a": [
      "bağışlayın",
      "bağışlayın, the polite form"
     ]
    },
    {
     "q": "What does A ask B to do for a minute?",
     "a": [
      "Wait",
      "to wait"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A friend is on the phone in your flat and you need her to hold on. Tell her in the informal way to please wait a minute.",
    "criteria": [
     "Uses the informal gözlə",
     "Adds zəhmət olmasa"
    ],
    "model": [
     "Zəhmət olmasa, bir dəqiqə gözlə.",
     "Please wait a minute."
    ],
    "evidence": [
     "Zəhmət olmasa, bir dəqiqə gözlə.",
     "Please wait a minute."
    ]
   },
   {
    "prompt": "You work at a hotel desk and a guest you do not know needs to wait. Politely ask the guest to wait a minute.",
    "criteria": [
     "Uses the polite gözləyin",
     "Adds zəhmət olmasa"
    ],
    "model": [
     "Zəhmət olmasa, bir dəqiqə gözləyin.",
     "Please wait a minute."
    ],
    "evidence": [
     "Zəhmət olmasa, bir dəqiqə gözləyin.",
     "Please wait a minute."
    ]
   },
   {
    "prompt": "You have interrupted an older professor. Apologise to him politely.",
    "criteria": [
     "Uses the polite bağışlayın",
     "Does not use the informal bağışla"
    ],
    "model": [
     "Bağışlayın məni.",
     "Forgive me."
    ],
    "evidence": [
     "Bağışlayın məni.",
     "Forgive me."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Facts about places and people: yerləşir, anadan olub",
  "goal": "State facts about a place or a person: where it is, where and when someone was born, what a country is rich in.",
  "can": [
   "Say where a place is with -da and yerləşir: Sea Breeze Nardaranda yerləşir",
   "Say where and when someone was born with doğulub and anadan olub",
   "Say what a country is rich in with -lə and zəngindir"
  ],
  "words": [
   [
    "yerləşir",
    "is located",
    "v"
   ],
   [
    "Nardaranda",
    "in Nardaran",
    "n"
   ],
   [
    "anadan olub",
    "was born",
    "phrase"
   ],
   [
    "doğulub",
    "was born",
    "v"
   ],
   [
    "Novxanıda",
    "in Novxanı",
    "n"
   ],
   [
    "zəngindir",
    "is rich",
    "adj"
   ],
   [
    "neftlə",
    "with oil",
    "n"
   ],
   [
    "Miçiqanda",
    "in Michigan",
    "n"
   ],
   [
    "ildə",
    "in the year",
    "n"
   ],
   [
    "Amerika",
    "America",
    "n"
   ],
   [
    "düyü",
    "rice",
    "n"
   ],
   [
    "becərir",
    "grows (a crop)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Facts about places and people",
   "summary": "Say where something is with -da and yerləşir: Sea Breeze Nardaranda yerləşir.",
   "body": [
    "To say where a place is, put the place name in -da and add **yerləşir** (is located): **Sea Breeze Nardaranda yerləşir.** (Sea Breeze is located in Nardaran.)",
    "To say where and when someone was born, use the place in -da and **doğulub** or **anadan olub**: **Mənim atam Miçiqanda doğulub.** (My father was born in Michigan.) and **Məhəmməd Əmin Rəsulzadə 1884-cü ildə Novxanıda anadan olub.** (Mahammad Amin Rasulzade was born in Novxanı in 1884.) A year takes -cü ildə.",
    "To say what a country is rich in, add **-lə** to the thing: **Amerika neftlə zəngindir.** (America is rich in oil.) To say what a person does, use the present: **Mənim atam düyü becərir.** (My father grows rice.)"
   ],
   "ex": [
    [
     "Sea Breeze Nardaranda yerləşir.",
     "Sea Breeze is located in Nardaran."
    ],
    [
     "Məhəmməd Əmin Rəsulzadə 1884-cü ildə Novxanıda anadan olub.",
     "Mahammad Amin Rasulzade was born in Novxanı in 1884."
    ],
    [
     "Amerika neftlə zəngindir.",
     "America is rich in oil."
    ],
    [
     "Mənim atam Miçiqanda doğulub.",
     "My father was born in Michigan."
    ],
    [
     "Mənim atam düyü becərir.",
     "My father grows rice."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: Sea Breeze is located in Nardaran.",
     [
      "Sea Breeze Nardaranda yerləşir."
     ]
    ],
    [
     "Say in Azerbaijani: America is rich in oil.",
     [
      "Amerika neftlə zəngindir."
     ]
    ],
    [
     "Say in Azerbaijani: My father was born in Michigan.",
     [
      "Mənim atam Miçiqanda doğulub."
     ]
    ],
    [
     "Say in Azerbaijani: My father grows rice.",
     [
      "Mənim atam düyü becərir."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where and when",
   "lines": [
    [
     "A",
     "Sea Breeze harada yerləşir?",
     "Where is Sea Breeze located?"
    ],
    [
     "B",
     "Sea Breeze Nardaranda yerləşir.",
     "Sea Breeze is located in Nardaran."
    ],
    [
     "A",
     "Sənin atan harada doğulub?",
     "Where was your father born?"
    ],
    [
     "B",
     "Mənim atam Miçiqanda doğulub.",
     "My father was born in Michigan."
    ],
    [
     "A",
     "Amerika nə ilə zəngindir?",
     "What is America rich in?"
    ],
    [
     "B",
     "Amerika neftlə zəngindir.",
     "America is rich in oil."
    ]
   ],
   "qs": [
    {
     "q": "Where is Sea Breeze?",
     "a": [
      "In Nardaran",
      "Nardaran"
     ]
    },
    {
     "q": "What is America rich in?",
     "a": [
      "Oil",
      "oil"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words stating facts: where a place is, where someone was born, and what a country is rich in.",
   "sub": "A good answer uses yerləşir with a place in -da, doğulub or anadan olub, and zəngindir with -lə.",
   "use": [
    "yerləşir",
    "zəngindir"
   ],
   "model": [
    "Azərbaycan Cənubi Qafqazda, Xəzər dənizinin sahilində yerləşir. Ölkənin paytaxtı Bakı Abşeron yarımadasının cənub sahilindədir. Azərbaycan neft və qazla zəngindir, buna görə neft ölkənin iqtisadiyyatında mühüm rol oynayır. Abşeronda çoxlu kənd var. Onlardan biri Novxanıdır: Məhəmməd Əmin Rəsulzadə 1884-cü ildə orada anadan olub. Sea Breeze isə Nardaranda yerləşir. İndi başqa bir ölkəyə baxaq. Amerika Birləşmiş Ştatları Şimali Amerikada yerləşir. Bu ölkə təbii sərvətlərlə, o cümlədən neftlə zəngindir. Mənim atam da orada, Miçiqanda doğulub. Miçiqan ölkənin şimalında, böyük göllərin sahilində yerləşir. Atam gənc yaşlarında Bakıya gəlib və burada anamla tanış olub. Anam isə Gəncədə anadan olub. Gəncə Azərbaycanın qərbində yerləşir və məşhur şair Nizami Gəncəvinin vətəni kimi tanınır. Nənəm və babam hələ də həmin şəhərdə yaşayırlar. Mən özüm Bakıda doğulmuşam. Evimiz şəhərin mərkəzində, dənizdən bir az uzaqda yerləşir. Buna görə hər yay ailəmlə birlikdə sahilə gedirik.",
    "The model states where places are, what countries are rich in, and where several people were born; the family details belong to an imagined writer."
   ]
  }
 }
]);
