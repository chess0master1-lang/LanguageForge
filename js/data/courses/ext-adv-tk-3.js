import { advBlock } from './_adv.js';

// Turkmen B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TK_3 = advBlock('tk', 37, [
 {
  "level": "C1",
  "title": "Register in practice: sen and siz across a whole exchange",
  "goal": "Keep sen or siz consistent in pronoun, verb ending and possessive through a whole exchange, and switch between them when the listener changes.",
  "can": [
   "I can ask Sen bu gün mekdepde näme etdiň? to a friend and Şu gün mekdepde näme öwrendiňiz? politely.",
   "I can ask Maňa kömek etmäge wagtyňyz barmy? and thank politely with Kömegiňiz üçin sag boluň.",
   "I can switch between sen and siz inside one task."
  ],
  "words": [
   [
    "haýyş",
    "please, request",
    "particle"
   ],
   [
    "tanaýaryn",
    "I know (a person)",
    "v"
   ],
   [
    "wagtyňyz",
    "your time (polite)",
    "n"
   ],
   [
    "kömegiňiz",
    "your help (polite)",
    "n"
   ],
   [
    "sag boluň",
    "thank you (polite)",
    "phrase"
   ],
   [
    "goýuň",
    "put (polite command)",
    "v"
   ],
   [
    "öwrendiňiz",
    "you learned (polite)",
    "v"
   ],
   [
    "etdiň",
    "you did (informal)",
    "v"
   ],
   [
    "okuwçy",
    "pupil, student",
    "n"
   ]
  ],
  "grammar": {
   "title": "Choosing sen or siz across a whole exchange",
   "summary": "Sen bu gün mekdepde näme etdiň? asks a friend, and Şu gün mekdepde näme öwrendiňiz? asks politely.",
   "body": [
    "The course already teaches informal **sen** and polite **siz**. This unit applies them to longer exchanges, where the pronoun, the verb ending and the possessive must all agree with the listener. Compare **Sen bu gün mekdepde näme etdiň?** (What did you do at school today?, to a friend) with **Şu gün mekdepde näme öwrendiňiz?** (What did you learn at school today?, polite): the past ending is -ň for a friend and -ňiz for the polite form.",
    "The polite possessive ending follows the same pattern: **Maňa kömek etmäge wagtyňyz barmy?** (Do you have time to help me?) has **wagtyňyz**, and **Kömegiňiz üçin sag boluň.** (Thank you for your help.) has **kömegiňiz**. The vowel of the ending changes with the word (-ňyz, -ňiz), the polite meaning stays.",
    "Polite requests combine these endings with softening words: **Gapyny açyp bilermisiñiz?** (Could you open the door?) uses **bilermisiñiz**, and **Haýyş, muny tapan ýeriňizde goýuň.** (Please put this back where you found it.) uses the polite command ending -ň in **goýuň**, as in **sag boluň**.",
    "When one task has two listeners, choose the form for each sentence. **Siz ol şarfy nireden aldyňyz?** (Where did you get that scarf?) is for someone you address politely; **Sen häzir näme etmekçi?** (What are you going to do now?) is for a friend. Do not mix them: siz needs -ňiz or -ňyz endings, sen needs -ň."
   ],
   "ex": [
    [
     "Sen bu gün mekdepde näme etdiň?",
     "What did you do at school today? (to a friend)"
    ],
    [
     "Şu gün mekdepde näme öwrendiňiz?",
     "What did you learn at school today? (polite)"
    ],
    [
     "Maňa kömek etmäge wagtyňyz barmy?",
     "Do you have time to help me? (polite)"
    ],
    [
     "Siz ol şarfy nireden aldyňyz?",
     "Where did you get that scarf? (polite)"
    ],
    [
     "Sen häzir näme etmekçi?",
     "What are you going to do now? (to a friend)"
    ],
    [
     "Kömegiňiz üçin sag boluň.",
     "Thank you for your help. (polite)"
    ]
   ],
   "drills": [
    [
     "Say to a friend: What are you going to do now?",
     [
      "Sen häzir näme etmekçi?"
     ]
    ],
    [
     "Ask a person you address politely: Do you have time to help me?",
     [
      "Maňa kömek etmäge wagtyňyz barmy?"
     ]
    ],
    [
     "Thank someone politely for their help.",
     [
      "Kömegiňiz üçin sag boluň."
     ]
    ],
    [
     "Ask politely where she got that scarf.",
     [
      "Siz ol şarfy nireden aldyňyz?"
     ]
    ],
    [
     "Ask a friend what he did at school today.",
     [
      "Sen bu gün mekdepde näme etdiň?"
     ]
    ],
    [
     "Say politely to a guest: Glad to see you.",
     [
      "Sizi görenime şat."
     ]
    ]
   ],
   "mistake": [
    "Siz haçan geldiň?",
    "Siz haçan geldiňiz?",
    "The verb ending must match the pronoun: siz takes -ňiz, only sen takes -ň."
   ]
  },
  "dialogue": {
   "title": "Asking a stranger for help",
   "lines": [
    [
     "A",
     "Bagyşlaň! Maňa kömek etmäge wagtyňyz barmy?",
     "Excuse me! Do you have time to help me?"
    ],
    [
     "B",
     "Hawa. Isleýän zadyňyz näme?",
     "Yes. What is it that you want?"
    ],
    [
     "A",
     "Gapyny açyp bilermisiñiz?",
     "Could you open the door?"
    ],
    [
     "B",
     "Bolýar.",
     "All right."
    ],
    [
     "A",
     "Kömegiňiz üçin sag boluň.",
     "Thank you for your help."
    ],
    [
     "B",
     "Işleriňiz nähili?",
     "How are things with you?"
    ],
    [
     "A",
     "Sag boluň, gowy.",
     "Thank you, fine."
    ]
   ],
   "qs": [
    {
     "q": "Which word shows that the first speaker is polite about time?",
     "a": [
      "wagtyňyz",
      "the ending -ňyz"
     ]
    },
    {
     "q": "What does the first speaker ask the other to do?",
     "a": [
      "open the door",
      "to open the door"
     ]
    }
   ]
  },
  "text": {
   "title": "Three short notes: a friend, a guest and a notice",
   "kind": "Letter",
   "paras": [
    [
     "Sen örän gowy adam. Geçen duşenbe güni seni gördüm.",
     "You are a very good person. I saw you last Monday. (to a friend)"
    ],
    [
     "Men sizi tanaýaryn. Sizi görenime şat.",
     "I know you. I am glad to see you. (polite)"
    ],
    [
     "Haýyş, muny tapan ýeriňizde goýuň. Kömegiňiz üçin sag boluň.",
     "Please put this back where you found it. Thank you for your help. (polite)"
    ]
   ],
   "qs": [
    {
     "q": "Which note is to a friend?",
     "a": [
      "the first",
      "the first note"
     ]
    },
    {
     "q": "Which ending marks the polite command in the third note?",
     "a": [
      "-ň",
      "goýuň"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences. First say something kind to a friend with sen forms, then speak politely to an older guest: say you know them, that you are glad to see them, and thank them for their help.",
   "sub": "A good answer keeps sen for the friend, uses siz forms (sizi, kömegiňiz, sag boluň) for the guest and does not mix endings.",
   "use": [
    "tanaýaryn",
    "kömegiňiz"
   ],
   "model": [
    "Sen örän gowy adam. Geçen duşenbe güni seni gördüm. Men sizi tanaýaryn. Sizi görenime şat. Kömegiňiz üçin sag boluň.",
    "It switches from the friend (sen, seni) to the polite guest (sizi, kömegiňiz, sag boluň) without mixing the forms."
   ]
  },
  "situations": [
   {
    "prompt": "You have just met an older neighbour. Ask her politely whether she has time to help you.",
    "criteria": [
     "Uses the polite possessive wagtyňyz",
     "Does not use an informal sen form"
    ],
    "model": [
     "Maňa kömek etmäge wagtyňyz barmy?",
     "Do you have time to help me?"
    ],
    "evidence": [
     "Maňa kömek etmäge wagtyňyz barmy?",
     "Do you have time to help me?"
    ]
   },
   {
    "prompt": "Your friend sits next to you. Ask him what he did at school today.",
    "criteria": [
     "Uses sen",
     "Uses the informal past ending -ň, not -ňiz"
    ],
    "model": [
     "Sen bu gün mekdepde näme etdiň?",
     "What did you do at school today?"
    ],
    "evidence": [
     "Sen bu gün mekdepde näme etdiň?",
     "What did you do at school today?"
    ]
   },
   {
    "prompt": "Politely thank an older helper for her help, then tell your friend that you saw him last Monday.",
    "criteria": [
     "Uses kömegiňiz and sag boluň for the helper",
     "Uses seni and a plain verb for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Kömegiňiz üçin sag boluň. Geçen duşenbe güni seni gördüm.",
     "Thank you for your help. I saw you last Monday."
    ],
    "evidence": [
     "Kömegiňiz üçin sag boluň. Geçen duşenbe güni seni gördüm.",
     "Thank you for your help. I saw you last Monday."
    ]
   }
  ]
 }
]);
