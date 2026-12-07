import { advBlock } from './_adv.js';

// Danish B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DA_2 = advBlock('da', 37, [
 {
  "level": "A1",
  "title": "Jeg elsker, jeg hader, jeg har brug for",
  "goal": "Say what you love, hate, like and need with elske, hade, kan godt lide and have brug for.",
  "can": [
   "Say Jeg elsker dig and Jeg hader mit arbejde",
   "Say what you need with Jeg har brug for tid",
   "Say Jeg kan godt lide skinke for a liking"
  ],
  "words": [
   [
    "elsker",
    "love (present)",
    "v"
   ],
   [
    "hader",
    "hate (present)",
    "v"
   ],
   [
    "kan godt lide",
    "like",
    "phrase"
   ],
   [
    "har brug for",
    "need",
    "phrase"
   ],
   [
    "havde brug for",
    "needed",
    "phrase"
   ],
   [
    "tid",
    "time",
    "n"
   ],
   [
    "penge",
    "money",
    "n"
   ],
   [
    "skinke",
    "ham",
    "n"
   ],
   [
    "dem",
    "them",
    "pron"
   ],
   [
    "dig",
    "you (object)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Loves, hates and needs",
   "summary": "Use a feeling verb and an object: Jeg elsker dig means I love you.",
   "body": [
    "Danish says what you love or hate with a verb in the present tense followed by the thing loved: **Jeg elsker dig** (I love you), **Jeg elsker dyr** (I love animals), **Jeg hader mit arbejde** (I hate my job). The object pronouns dig and dem stand after the verb: **Vi elsker dem**.",
    "A milder liking is the fixed phrase **kan godt lide**: **Jeg kan godt lide skinke** (I like ham). The thing liked comes after lide, and the negative is shown by **De kan ikke lide mig** (They don't like me).",
    "To say you need something use **have brug for**: **Jeg har brug for tid** (I need time). Brug for stays the same and only the form of have changes; the past is **Tom havde brug for penge** (Tom needed money)."
   ],
   "ex": [
    [
     "Jeg elsker dig.",
     "I love you."
    ],
    [
     "Jeg elsker dyr.",
     "I love animals."
    ],
    [
     "Jeg hader mit arbejde.",
     "I hate my job."
    ],
    [
     "Jeg kan godt lide skinke.",
     "I like ham."
    ],
    [
     "Jeg har brug for tid.",
     "I need time."
    ],
    [
     "Tom havde brug for penge.",
     "Tom needed money."
    ]
   ],
   "drills": [
    [
     "Say in Danish: I love you.",
     [
      "Jeg elsker dig."
     ]
    ],
    [
     "Say in Danish: I need time.",
     [
      "Jeg har brug for tid."
     ]
    ],
    [
     "Say in Danish: I love animals.",
     [
      "Jeg elsker dyr."
     ]
    ],
    [
     "Say in Danish: I like ham.",
     [
      "Jeg kan godt lide skinke."
     ]
    ],
    [
     "Say in Danish: I hate my job.",
     [
      "Jeg hader mit arbejde."
     ]
    ],
    [
     "Say in Danish: Tom needed money.",
     [
      "Tom havde brug for penge."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hvad har du brug for?",
   "lines": [
    [
     "A",
     "Jeg hader mit arbejde.",
     "I hate my job."
    ],
    [
     "B",
     "Har du brug for penge?",
     "Do you need money?"
    ],
    [
     "A",
     "Nej, jeg har brug for tid.",
     "No, I need time."
    ],
    [
     "B",
     "Jeg har brug for det.",
     "I need that."
    ],
    [
     "A",
     "Jeg elsker dig.",
     "I love you."
    ],
    [
     "B",
     "Jeg elsker dig også.",
     "I love you too."
    ]
   ],
   "qs": [
    {
     "q": "What does A hate?",
     "a": [
      "A's job",
      "work"
     ]
    },
    {
     "q": "What does A need?",
     "a": [
      "time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about what you love, hate and need. Use the verbs from this unit, for example about animals, work, time or money.",
   "sub": "A good answer uses elsker, hader or har brug for with a clear object in each sentence.",
   "use": [
    "elsker",
    "hader",
    "har brug for"
   ],
   "model": [
    "Jeg elsker dyr. Jeg elsker min hund. Jeg hader mit arbejde. Jeg hader regn. Jeg har brug for tid. Jeg har også brug for penge.",
    "Each sentence has a subject, a feeling or need verb and a clear object."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Hellere og bedre: preferences and 'had better'",
  "goal": "Say what you prefer, what you had better do and how you feel with hellere and bedre.",
  "can": [
   "Say Vi må hellere vente for 'we had better wait'",
   "Say Jeg kan bedre lide … for a preference",
   "Say Jeg har det bedre and Jeg arbejder bedre alene"
  ],
  "words": [
   [
    "hellere",
    "rather, had better",
    "adv"
   ],
   [
    "bedre",
    "better",
    "adv"
   ],
   [
    "bedre lide",
    "like better, prefer",
    "phrase"
   ],
   [
    "alene",
    "alone",
    "adv"
   ],
   [
    "vente",
    "wait",
    "v"
   ],
   [
    "tage afsted",
    "leave, set off",
    "phrase"
   ],
   [
    "ældre",
    "older",
    "adj"
   ],
   [
    "end",
    "than",
    "conj"
   ],
   [
    "sige til",
    "tell",
    "phrase"
   ],
   [
    "snart",
    "soon",
    "adv"
   ],
   [
    "hurtigt",
    "fast",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Preferences and 'had better'",
   "summary": "Use må hellere for 'had better' and bedre for 'better': Vi må hellere vente means We had better wait.",
   "body": [
    "To say what you had better do, put **må hellere** before the verb: **Vi må hellere vente** (We'd better wait) and **Jeg må hellere tage afsted** (I'd better leave).",
    "To say what you prefer, use **kan bedre lide**: **Jeg kan bedre lide Los Angeles** (I like L.A. better). The word bedre also describes how you do something, as in **Jeg arbejder bedre alene** (I work better alone), and how you feel, as in **Jeg har det bedre** (I am better).",
    "To compare two people use a comparative and **end**: **Tom er ældre end mig** (Tom is older than me). Note that mig, not jeg, follows end in this attested sentence."
   ],
   "ex": [
    [
     "Vi må hellere vente.",
     "We'd better wait."
    ],
    [
     "Jeg må hellere tage afsted.",
     "I'd better leave."
    ],
    [
     "Jeg kan bedre lide Los Angeles.",
     "I like L.A. better."
    ],
    [
     "Jeg arbejder bedre alene.",
     "I work better alone."
    ],
    [
     "Jeg har det bedre.",
     "I am better."
    ],
    [
     "Tom er ældre end mig.",
     "Tom is older than I."
    ]
   ],
   "drills": [
    [
     "Say in Danish: We'd better wait.",
     [
      "Vi må hellere vente."
     ]
    ],
    [
     "Say in Danish: I'd better leave.",
     [
      "Jeg må hellere tage afsted."
     ]
    ],
    [
     "Say in Danish: I like L.A. better.",
     [
      "Jeg kan bedre lide Los Angeles."
     ]
    ],
    [
     "Say in Danish: I work better alone.",
     [
      "Jeg arbejder bedre alene."
     ]
    ],
    [
     "Say in Danish: I am better (I feel better).",
     [
      "Jeg har det bedre."
     ]
    ],
    [
     "Say in Danish: Tom is older than me.",
     [
      "Tom er ældre end mig."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Vi må hellere vente",
   "lines": [
    [
     "A",
     "Hvor er Tom?",
     "Where is Tom?"
    ],
    [
     "B",
     "Tom er ældre end mig.",
     "Tom is older than I."
    ],
    [
     "A",
     "Vi må hellere vente.",
     "We'd better wait."
    ],
    [
     "B",
     "Jeg må hellere tage afsted.",
     "I'd better leave."
    ],
    [
     "A",
     "Jeg arbejder bedre alene.",
     "I work better alone."
    ],
    [
     "B",
     "Jeg har det bedre nu.",
     "I am better now."
    ]
   ],
   "qs": [
    {
     "q": "What does A say they had better do?",
     "a": [
      "wait"
     ]
    },
    {
     "q": "Who works better alone?",
     "a": [
      "A"
     ]
    }
   ]
  },
  "text": {
   "title": "Hjemme hos os",
   "kind": "Story",
   "paras": [
    [
     "Vi bor i et hus. Min far er i haven nu. Vi havde en kat.",
     "We live in a house. My father is in the garden now. We had a cat."
    ],
    [
     "Jeg arbejder bedre alene. Tom er ældre end mig. Jeg må hellere sige det til ham.",
     "I work better alone. Tom is older than me. I had better tell him."
    ],
    [
     "Det regner stadig. Vi må hellere vente. Jeg har det bedre.",
     "It is still raining. We had better wait. I am better."
    ]
   ],
   "qs": [
    {
     "q": "Where is the father?",
     "a": [
      "in the garden"
     ]
    },
    {
     "q": "What had they better do because it is raining?",
     "a": [
      "wait"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note of six to eight sentences to a friend about a rainy day. Say what you had better do, who is older and how you work best.",
   "sub": "A good answer uses må hellere, bedre and end in correct sentences.",
   "use": [
    "hellere",
    "bedre",
    "alene"
   ],
   "model": [
    "Hej Anna! Det regner i dag, så vi må hellere blive hjemme. Tom er her også. Han er ældre end mig, og han vil gerne hjælpe mig med mit arbejde. Men jeg arbejder bedre alene. Jeg må hellere sige det til ham. Vi kan gå en tur i morgen, hvis vejret er bedre. Vi ses!",
    "The model uses må hellere with an infinitive, bedre for how you work and for the weather, and ældre end for the comparison."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Gid jeg var rig: wishes and unreal situations",
  "goal": "Express wishes about the present and the past with gid and Jeg ville ønske.",
  "can": [
   "Say Gid jeg var rig! for a wish about now",
   "Say Jeg ville ønske jeg kunne hjælpe dig",
   "Use Jeg ville ønske at jeg havde holdt … for a wish about the past"
  ],
  "words": [
   [
    "gid",
    "if only",
    "particle"
   ],
   [
    "ønske",
    "wish",
    "v"
   ],
   [
    "rig",
    "rich",
    "adj"
   ],
   [
    "klog",
    "clever",
    "adj"
   ],
   [
    "ung",
    "young",
    "adj"
   ],
   [
    "igen",
    "again",
    "adv"
   ],
   [
    "boede",
    "lived",
    "v"
   ],
   [
    "hjælpe",
    "help",
    "v"
   ],
   [
    "holdt ved lige",
    "kept up",
    "phrase"
   ],
   [
    "bil",
    "car",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal situations",
   "summary": "Use gid or Jeg ville ønske with a past-tense verb: Gid jeg var rig! means I wish I were rich.",
   "body": [
    "To wish for something that is not true now, start with **Gid** and put the verb in the past form: **Gid jeg var rig!** (I wish I were rich), **Gid vi havde en bil!** (I wish we had a car), **Gid jeg boede alene** (I wish I lived alone). The past form var, havde, boede does not point to the past here; it marks the situation as unreal.",
    "The same meaning can be given with **Jeg ville ønske** and a clause: **Jeg ville ønske, jeg var klog** (I wish I were clever) and **Jeg ville ønske jeg kunne hjælpe dig** (I wish I could help you). In the attested sentences the word at after ønske is optional.",
    "For a regret about the past, the clause uses havde with a participle: **Jeg ville ønske at jeg havde holdt mit franske ved lige** (I wish I'd kept up my French). Compare Gid jeg var ung igen!, which is a wish about now."
   ],
   "ex": [
    [
     "Gid jeg var rig!",
     "I wish I were rich."
    ],
    [
     "Gid vi havde en bil!",
     "I wish we had a car."
    ],
    [
     "Gid jeg boede alene.",
     "I wish I lived alone."
    ],
    [
     "Jeg ville ønske, jeg var klog.",
     "I wish I were clever."
    ],
    [
     "Jeg ville ønske jeg kunne hjælpe dig.",
     "I wish I could help you."
    ],
    [
     "Jeg ville ønske at jeg havde holdt mit franske ved lige.",
     "I wish I'd kept up my French."
    ]
   ],
   "drills": [
    [
     "Say in Danish: I wish I were rich.",
     [
      "Gid jeg var rig!"
     ]
    ],
    [
     "Say in Danish: I wish we had a car.",
     [
      "Gid vi havde en bil!"
     ]
    ],
    [
     "Say in Danish: I wish I lived alone.",
     [
      "Gid jeg boede alene."
     ]
    ],
    [
     "Say in Danish: I wish I were clever (use Jeg ville ønske).",
     [
      "Jeg ville ønske, jeg var klog."
     ]
    ],
    [
     "Say in Danish: I wish I could help you (use Jeg ville ønske).",
     [
      "Jeg ville ønske jeg kunne hjælpe dig."
     ]
    ],
    [
     "Say in Danish: I wish I were young again.",
     [
      "Gid jeg var ung igen!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gid jeg var rig",
   "lines": [
    [
     "A",
     "Hvad er der galt?",
     "What is wrong?"
    ],
    [
     "B",
     "Gid jeg var rig!",
     "I wish I were rich."
    ],
    [
     "A",
     "Hvorfor?",
     "Why?"
    ],
    [
     "B",
     "Gid vi havde en bil!",
     "I wish we had a car."
    ],
    [
     "A",
     "Jeg ville ønske jeg kunne hjælpe dig.",
     "I wish I could help you."
    ],
    [
     "B",
     "Det vil ikke hjælpe mig.",
     "That won't help me."
    ]
   ],
   "qs": [
    {
     "q": "What does B wish for?",
     "a": [
      "to be rich",
      "a car"
     ]
    },
    {
     "q": "What does A wish?",
     "a": [
      "to be able to help B"
     ]
    }
   ]
  },
  "text": {
   "title": "Ønsker",
   "kind": "Opinion",
   "paras": [
    [
     "Jeg ville ønske, jeg var klog. Gid jeg var rig! Gid jeg var ung igen!",
     "I wish I were clever. I wish I were rich. I wish I were young again."
    ],
    [
     "Gid vi havde en bil! Jeg ville ønske jeg kunne hjælpe dig. Gid jeg boede alene.",
     "I wish we had a car. I wish I could help you. I wish I lived alone."
    ]
   ],
   "qs": [
    {
     "q": "Name one thing the writer wishes to be.",
     "a": [
      "clever",
      "rich",
      "young again"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about five wishes of your own, some about now and one about the past. Use gid for wishes about now and Jeg ville ønske for the others. Aim for about 80 words; short sentences are fine.",
   "sub": "A good answer uses gid and Jeg ville ønske with a past-tense verb, and one regret with havde and a participle.",
   "use": [
    "gid",
    "ønske",
    "rig"
   ],
   "model": [
    "Gid jeg var rig! Så ville jeg holde op med at arbejde og rejse jorden rundt. Gid vi i det mindste havde en bil, for bussen kommer næsten altid for sent. Nogle gange tænker jeg også: Gid jeg boede alene! Min bror spiller nemlig høj musik hele natten. Jeg ville ønske, at jeg var lige så tålmodig som min mor. Mest af alt ville jeg ønske, at jeg havde lært at spille klaver som barn. Det er ikke for sent endnu, men det havde været lettere dengang.",
    "The model gives every wish a past-tense verb, as in the unit, and the regret about childhood havde with a participle."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Det er mig der betaler: emphasis and negative commands",
  "goal": "Put a word in focus with det er … der / som and give strong warnings with aldrig.",
  "can": [
   "Say Det er mig der betaler to put mig in focus",
   "Use der or som after the focused word",
   "Warn with a verb first and aldrig: Lyv aldrig over for mig igen!"
  ],
  "words": [
   [
    "betaler",
    "pays",
    "v"
   ],
   [
    "slog",
    "mowed, hit",
    "v"
   ],
   [
    "græsplænen",
    "the lawn",
    "n"
   ],
   [
    "lyv",
    "lie (command)",
    "v"
   ],
   [
    "snak",
    "talk (command)",
    "v"
   ],
   [
    "dårligt",
    "badly",
    "adv"
   ],
   [
    "krise",
    "crisis",
    "n"
   ],
   [
    "spilde",
    "waste",
    "n"
   ],
   [
    "glemme",
    "forget",
    "v"
   ],
   [
    "let",
    "easy",
    "adj"
   ],
   [
    "aldrig",
    "never",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Emphasis with clefts and aldrig",
   "summary": "Start with Det er or Det var, name the focused word, then add der or som: Det er mig der betaler.",
   "body": [
    "To stress who does something, begin with **Det er** (or **Det var** for the past), then the focused person, then **der** and the verb: **Det er mig der betaler** (It is me who is paying) and **Det var Tom der slog græsplænen** (It was Tom who mowed the lawn).",
    "The attested pair **Det var Tom der slog græsplænen** and **Det var Tom som slog græsplænen** shows that som can replace der in this frame with the same meaning.",
    "For a strong warning, put the verb first and **aldrig** right after it: **Lyv aldrig over for mig igen!** (Never lie to me again!), **Snak aldrig dårligt om freeware** and **Lad aldrig en god krise gå til spilde**."
   ],
   "ex": [
    [
     "Det er mig der betaler.",
     "It is me who is paying."
    ],
    [
     "Det var Tom der slog græsplænen.",
     "It was Tom who mowed the lawn."
    ],
    [
     "Det var Tom som slog græsplænen.",
     "It was Tom who mowed the lawn."
    ],
    [
     "Lyv aldrig over for mig igen!",
     "Never lie to me again!"
    ],
    [
     "Snak aldrig dårligt om freeware.",
     "Never talk badly about freeware."
    ],
    [
     "Lad aldrig en god krise gå til spilde.",
     "Never let a good crisis go to waste."
    ]
   ],
   "drills": [
    [
     "Say in Danish: It is me who is paying.",
     [
      "Det er mig der betaler."
     ]
    ],
    [
     "Say in Danish: It was Tom who mowed the lawn.",
     [
      "Det var Tom der slog græsplænen.",
      "Det var Tom som slog græsplænen."
     ]
    ],
    [
     "Say in Danish: Never lie to me again!",
     [
      "Lyv aldrig over for mig igen!"
     ]
    ],
    [
     "Say in Danish: Never talk badly about freeware.",
     [
      "Snak aldrig dårligt om freeware."
     ]
    ],
    [
     "Say in Danish: Never let a good crisis go to waste.",
     [
      "Lad aldrig en god krise gå til spilde."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hvem gjorde det?",
   "lines": [
    [
     "A",
     "Hvem gjorde det?",
     "Who did it?"
    ],
    [
     "B",
     "Det var Tom der slog græsplænen.",
     "It was Tom who mowed the lawn."
    ],
    [
     "A",
     "Hvem siger det?",
     "Who says that?"
    ],
    [
     "B",
     "Det var Tom som slog græsplænen.",
     "It was Tom who mowed the lawn."
    ],
    [
     "A",
     "Og hvem betaler?",
     "And who pays?"
    ],
    [
     "B",
     "Det er mig der betaler.",
     "It is me who is paying."
    ]
   ],
   "qs": [
    {
     "q": "Who mowed the lawn?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who pays?",
     "a": [
      "B",
      "the speaker"
     ]
    }
   ]
  },
  "text": {
   "title": "Gode råd",
   "kind": "Opinion",
   "paras": [
    [
     "Lyv aldrig over for mig igen! Snak aldrig dårligt om freeware.",
     "Never lie to me again! Never talk badly about freeware."
    ],
    [
     "Lad aldrig en god krise gå til spilde. Det er mig der betaler.",
     "Never let a good crisis go to waste. It is me who is paying."
    ]
   ],
   "qs": [
    {
     "q": "Who is paying?",
     "a": [
      "the speaker"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message of 100–130 words to the people you live with. Put one person or thing in focus in at least five sentences and give two strong warnings. Use det er or det var with der or som, and aldrig in the warnings.",
   "sub": "A good answer uses a cleft with der or som and at least two commands with aldrig.",
   "use": [
    "aldrig",
    "betaler",
    "slog"
   ],
   "model": [
    "Kære alle sammen! Det var Tom, der slog græsplænen i lørdags, og det var Mary, der gjorde køkkenet rent. Det er mig, der betaler regningerne hver måned. Men hvem var det, der lod døren stå åben hele natten? Det var i hvert fald ikke katten, der gjorde det, selv om Peter påstår det. Det er ikke den åbne dør, der gør mig vred. Det er løgnen, som jeg ikke kan holde ud. Lyv aldrig over for mig igen, og lad aldrig døren stå åben, når I går i seng! Det er jo os alle sammen, der skal bo her. Lad os tale om det i aften, når I er kommet hjem. Man skal som bekendt aldrig lade en god krise gå til spilde.",
    "The model uses clefts with der for the doer and som for the object, and two warnings built with an imperative and aldrig."
   ]
  }
 }
]);
