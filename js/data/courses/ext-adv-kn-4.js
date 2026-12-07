import { advBlock } from './_adv.js';

// Kannada B1–C2 depth block: 16 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KN_4 = advBlock('kn', 36, [
 {
  "level": "A1",
  "title": "ಪುಸ್ತಕ ಎಲ್ಲಿದೆ? On, under and inside",
  "goal": "Say where a thing is in a room, and where it is not.",
  "can": [
   "Put ಮೇಲೆ, ಕೆಳಗೆ and ಒಳಗೆ after a noun: ಮಂಚದ ಕೆಳಗೆ",
   "Say “not here either” with -ಊ ಇಲ್ಲ: ಇಲ್ಲೂ ಇಲ್ಲ"
  ],
  "words": [
   [
    "ಮೇಲೆ",
    "on, above",
    "adv",
    "mēle"
   ],
   [
    "ಕೆಳಗೆ",
    "under, below",
    "adv",
    "keḷage"
   ],
   [
    "ಒಳಗೆ",
    "inside",
    "adv",
    "oḷage"
   ],
   [
    "ಇಲ್ಲಿ",
    "here",
    "adv",
    "illi"
   ],
   [
    "ಅಲ್ಲಿ",
    "there",
    "adv",
    "alli"
   ],
   [
    "ಪೆಟ್ಟಿಗೆ",
    "box",
    "n",
    "peṭṭige"
   ],
   [
    "ನೆಲ",
    "floor, ground",
    "n",
    "nela"
   ],
   [
    "ನಾಯಿ",
    "dog",
    "n",
    "nāyi"
   ],
   [
    "ಬೆಕ್ಕು",
    "cat",
    "n",
    "bekku"
   ],
   [
    "ಹಸು",
    "cow",
    "n",
    "hasu"
   ],
   [
    "ಹುಲಿ",
    "tiger",
    "n",
    "huli"
   ],
   [
    "ನೋಡು",
    "look (to a friend or child)",
    "v",
    "nōḍu"
   ]
  ],
  "grammar": {
   "title": "Where things are: ಮೇಲೆ, ಕೆಳಗೆ, ಒಳಗೆ",
   "summary": "The place word comes after the noun: ಮಂಚದ ಕೆಳಗೆ means “under the cot”.",
   "body": [
    "English says “under the bed”. Kannada puts the place word last: **ಮಂಚದ ಕೆಳಗೆ**, literally “of-the-cot under”, as in **ನನ್ನ ಮಂಚದ ಕೆಳಗೆ ಒಂದು ಹುಲಿ.**",
    "Before a place word the noun takes its “of” form. **ಮಂಚ** becomes **ಮಂಚದ**, **ನೆಲ** becomes **ನೆಲದ** and **ಕುರ್ಚಿ** becomes **ಕುರ್ಚಿಯ**. See **ಮೋರು ನೆಲದ ಮೇಲೆ ಕುಳಿತುಕೊಂಡ.** (Moru sat on the floor.)",
    "A final **-ಊ** means “also”, and with **ಇಲ್ಲ** it means “not … either”: **ಇಲ್ಲೂ ಇಲ್ಲ, ಅಲ್ಲೂ ಇಲ್ಲ.** (Not here, not there.) In the same way **ಕೆಳಗೆ** becomes **ಕೆಳಗೂ** in **ಮಂಚದ ಕೆಳಗೂ ಇಲ್ಲ.**"
   ],
   "ex": [
    [
     "ಪುಸ್ತಕ ಎಲ್ಲಿದೆ?",
     "pustaka ellide? — Where is the book?"
    ],
    [
     "ನನ್ನ ಮಂಚದ ಕೆಳಗೆ ಒಂದು ಹುಲಿ.",
     "nanna mañcada keḷage ondu huli. — There is a tiger under my bed."
    ],
    [
     "ಮೋರು ನೆಲದ ಮೇಲೆ ಕುಳಿತುಕೊಂಡ.",
     "mōru nelada mēle kuḷitukoṇḍa. — Moru sat on the floor."
    ],
    [
     "ಇಲ್ಲೂ ಇಲ್ಲ, ಅಲ್ಲೂ ಇಲ್ಲ.",
     "illū illa, allū illa. — Not here, not there."
    ],
    [
     "ಸೋಫಾದ ಮೇಲೂ ಇಲ್ಲ.",
     "sōphāda mēlū illa. — Not on the sofa."
    ],
    [
     "ಮಂಚದ ಕೆಳಗೂ ಇಲ್ಲ.",
     "mañcada keḷagū illa. — Not under the cot."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: Where is the book?",
     [
      "ಪುಸ್ತಕ ಎಲ್ಲಿದೆ?"
     ]
    ],
    [
     "Say in Kannada: Not under the cot (either).",
     [
      "ಮಂಚದ ಕೆಳಗೂ ಇಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: Not on the sofa (either).",
     [
      "ಸೋಫಾದ ಮೇಲೂ ಇಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: Not inside the box (either).",
     [
      "ಪೆಟ್ಟಿಗೆ ಒಳಗೂ ಇಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: There is a tiger under my bed.",
     [
      "ನನ್ನ ಮಂಚದ ಕೆಳಗೆ ಒಂದು ಹುಲಿ.",
      "ನನ್ನ ಮಂಚದ ಕೆಳಗೆ ಒಂದು ಹುಲಿ ಇದೆ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The lost book",
   "lines": [
    [
     "A",
     "ಪುಸ್ತಕ ಎಲ್ಲಿದೆ?",
     "pustaka ellide? — Where is the book?"
    ],
    [
     "B",
     "ನನಗೆ ಗೊತ್ತಿಲ್ಲ.",
     "nanage gottilla. — I don't know."
    ],
    [
     "A",
     "ಸೋಫಾದ ಮೇಲೂ ಇಲ್ಲ.",
     "sōphāda mēlū illa. — Not on the sofa."
    ],
    [
     "B",
     "ಮಂಚದ ಕೆಳಗೂ ಇಲ್ಲ.",
     "mañcada keḷagū illa. — Not under the cot."
    ],
    [
     "A",
     "ಪೆಟ್ಟಿಗೆ ಒಳಗೂ ಇಲ್ಲ.",
     "peṭṭige oḷagū illa. — Not in the box."
    ],
    [
     "B",
     "ನೋಡು, ಕುರ್ಚಿಯ ಮೇಲೆ ಒಂದು ಪುಸ್ತಕ ಇದೆ!",
     "nōḍu, kurciya mēle ondu pustaka ide! — Look, there is a book on the chair!"
    ],
    [
     "A",
     "ಅದು ನನ್ನ ಪುಸ್ತಕ. ಧನ್ಯವಾದಗಳು!",
     "adu nanna pustaka. dhanyavādagaḷu! — That is my book. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What are they looking for?",
     "a": [
      "a book",
      "the book"
     ]
    },
    {
     "q": "Where is it?",
     "a": [
      "on the chair",
      "the chair"
     ]
    }
   ]
  },
  "text": {
   "title": "Who is in my house? (sentences from Pratham Books stories, CC BY 4.0)",
   "kind": "Story",
   "paras": [
    [
     "ಇದು ನನ್ನ ಮನೆ. ಇಲ್ಲಿ ನಾನು, ಅಮ್ಮ, ಅಪ್ಪ ಮತ್ತು ಚೀನ ವಾಸಿಸುತ್ತೇವೆ.",
     "idu nanna mane. illi nānu, amma, appa mattu cīna vāsisuttēve. — This is my house. I, Mum, Dad and Cheena live here."
    ],
    [
     "ನಾಯಿ ಇದೆ! ಬೆಕ್ಕು ಇದೆ. ಅಲ್ಲೊಂದು ಹಸು ಇದೆ.",
     "nāyi ide! bekku ide. allondu hasu ide. — There is a dog! There is a cat. There is a cow there."
    ],
    [
     "ನನ್ನ ಮಂಚದ ಕೆಳಗೆ ಒಂದು ಹುಲಿ. ಓ ದೇವರೇ! ಅಮ್ಮನನ್ನು ಕರೆಯಲೆ?",
     "nanna mañcada keḷage ondu huli. ō dēvarē! ammanannu kareyale? — There is a tiger under my bed. Oh my God! Should I call Ma?"
    ]
   ],
   "qs": [
    {
     "q": "Which animal is there (outside), as well as the dog and the cat?",
     "a": [
      "a cow",
      "cow"
     ]
    },
    {
     "q": "Where is the tiger?",
     "a": [
      "under the bed",
      "under my bed",
      "under the cot"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a room in your home: what is there, and what is on and under the furniture. Write 5 or 6 short sentences.",
   "sub": "ಇದೆ in each sentence; the noun in its “of” form before ಮೇಲೆ and ಕೆಳಗೆ",
   "use": [
    "ಮೇಲೆ",
    "ಕೆಳಗೆ",
    "ಬೆಕ್ಕು"
   ],
   "model": [
    "ಇದು ನನ್ನ ಮನೆ. ನನ್ನ ಕೋಣೆಯಲ್ಲಿ ಒಂದು ಮಂಚ ಇದೆ. ಮಂಚದ ಮೇಲೆ ಬೆಕ್ಕು ಇದೆ. ಮಂಚದ ಕೆಳಗೆ ನಾಯಿ ಇದೆ. ನನ್ನ ಪುಸ್ತಕ ಕುರ್ಚಿಯ ಮೇಲೆ ಇದೆ.",
    "Every place word follows its noun, and each sentence ends in ಇದೆ."
   ]
  }
 },
 {
  "level": "A2",
  "title": "ಹಾಡಬಲ್ಲೆ, ಇಳಿಯಲಾರೆ: I can and I cannot",
  "goal": "Say what you are able and unable to do.",
  "can": [
   "Say what you can do with -ಬಲ್ಲೆ: ನಾನು ಹಾಡಬಲ್ಲೆ",
   "Say what you cannot do with -ಲಾರೆ: ಕೆಳಗೆ ಇಳಿಯಲಾರೆ",
   "Say what someone could not do with -ಲು ಆಗಲಿಲ್ಲ"
  ],
  "words": [
   [
    "ಹಾಡಬಲ್ಲೆ",
    "I can sing",
    "v",
    "hāḍaballe"
   ],
   [
    "ಜಿಗಿಯಬಲ್ಲೆ",
    "I can jump",
    "v",
    "jigiyaballe"
   ],
   [
    "ಹತ್ತಬಲ್ಲೆ",
    "I can climb",
    "v",
    "hattaballe"
   ],
   [
    "ಇಳಿಯಲಾರೆ",
    "I cannot climb down",
    "v",
    "iḷiyalāre"
   ],
   [
    "ಮರಗಳನ್ನು",
    "trees (object)",
    "n",
    "maragaḷannu"
   ],
   [
    "ಮೆಟ್ಟಿಲುಗಳನ್ನು",
    "steps, stairs (object)",
    "n",
    "meṭṭilugaḷannu"
   ],
   [
    "ಇತರರಿಗೆ",
    "to other people",
    "n",
    "itararige"
   ],
   [
    "ಕಾಗದ",
    "paper",
    "n",
    "kāgada"
   ],
   [
    "ದೋಣಿ",
    "boat",
    "n",
    "dōṇi"
   ],
   [
    "ಚಿತ್ರ",
    "picture, drawing",
    "n",
    "citra"
   ],
   [
    "ಹುಡುಗಿ",
    "girl",
    "n",
    "huḍugi"
   ],
   [
    "ಕೊನೆಗೂ",
    "at last",
    "adv",
    "konegū"
   ]
  ],
  "grammar": {
   "title": "Ability: -ಬಲ್ಲೆ and -ಲಾರೆ",
   "summary": "Add -ಬಲ್ಲೆ for “I can” and -ಲಾರೆ for “I cannot”: ನಾನು ಹಾಡಬಲ್ಲೆ means “I can sing”.",
   "body": [
    "“I can” is one word with the verb. **ಹಾಡು** (sing) gives **ಹಾಡಬಲ್ಲೆ**, as in **ನಾನು ಹಾಡಬಲ್ಲೆ.** A verb like **ಜಿಗಿ** (jump) adds a **ಯ**: **ಜಿಗಿಯಬಲ್ಲೆ**.",
    "What you climb, hear or make is the object and takes **-ಅನ್ನು**: **ನಾನು ಮರಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ.** (I can climb trees.)",
    "“I cannot” is **-ಲಾರೆ**: **ಆದರೆ ಕೆಳಗೆ ಇಳಿಯಲಾರೆ.** (But I cannot climb down again.) There is no separate word for “not”.",
    "For something that did not work out in the past, use the person with **-ಗೆ**, the verb in **-ಲು** and **ಆಗಲಿಲ್ಲ**: **ಅವರಿಗೆ ಇನ್ನೂ ಮೇಲೆ ಹೋಗಲು ಆಗಲಿಲ್ಲ.** (He couldn’t go any higher.)"
   ],
   "ex": [
    [
     "ನಾನು ಹಾಡಬಲ್ಲೆ.",
     "nānu hāḍaballe. — I can sing."
    ],
    [
     "ನಾನು ಮರಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ.",
     "nānu maragaḷannu hattaballe. — I can climb trees."
    ],
    [
     "ನಾನು ಕುರ್ಚಿಯ ಮೇಲೆ ಹತ್ತಬಲ್ಲೆ.",
     "nānu kurciya mēle hattaballe. — I can climb on a chair."
    ],
    [
     "ಆದರೆ ಕೆಳಗೆ ಇಳಿಯಲಾರೆ.",
     "ādare keḷage iḷiyalāre. — But I cannot climb down again."
    ],
    [
     "ನಾನು ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
     "nānu itararige sahāya māḍaballe. — I can help other people."
    ],
    [
     "ಅವರಿಗೆ ಇನ್ನೂ ಮೇಲೆ ಹೋಗಲು ಆಗಲಿಲ್ಲ.",
     "avarige innū mēle hōgalu āgalilla. — He couldn't go any higher."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: I can sing.",
     [
      "ನಾನು ಹಾಡಬಲ್ಲೆ.",
      "ಹಾಡಬಲ್ಲೆ."
     ]
    ],
    [
     "Say in Kannada: I can jump.",
     [
      "ನಾನು ಜಿಗಿಯಬಲ್ಲೆ.",
      "ಜಿಗಿಯಬಲ್ಲೆ."
     ]
    ],
    [
     "Say in Kannada: I can climb trees.",
     [
      "ನಾನು ಮರಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ.",
      "ಮರಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ."
     ]
    ],
    [
     "Say in Kannada, with -ಲಾರೆ: But I cannot climb down.",
     [
      "ಆದರೆ ಕೆಳಗೆ ಇಳಿಯಲಾರೆ.",
      "ಆದರೆ ಕೆಳಗಿಳಿಯಲಾರೆ."
     ]
    ],
    [
     "Say in Kannada: I can help other people.",
     [
      "ನಾನು ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
      "ನಾನು ಬೇರೆಯವರಿಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ."
     ]
    ]
   ],
   "mistake": [
    "ನಾನು ಮರಗಳನ್ನು ಹತ್ತುತ್ತಾನೆ.",
    "ನಾನು ಮರಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ.",
    "ಹತ್ತುತ್ತಾನೆ has the “he” ending -ಆನೆ and cannot go with ನಾನು. “I can climb” is ಹತ್ತಬಲ್ಲೆ."
   ]
  },
  "dialogue": {
   "title": "What can you do?",
   "lines": [
    [
     "A",
     "ನೀವೇನು ಮಾಡಬಹುದು?",
     "nīvēnu māḍabahudu? — What can you do?"
    ],
    [
     "B",
     "ನಾನು ಹಾಡಬಲ್ಲೆ.",
     "nānu hāḍaballe. — I can sing."
    ],
    [
     "A",
     "ಚೆನ್ನಾಗಿದೆ! ನಾನು ಮರಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ.",
     "cennāgide! nānu maragaḷannu hattaballe. — That’s nice! I can climb trees."
    ],
    [
     "B",
     "ಮೆಟ್ಟಿಲುಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ. ಆದರೆ ಕೆಳಗೆ ಇಳಿಯಲಾರೆ.",
     "meṭṭilugaḷannu hattaballe. ādare keḷage iḷiyalāre. — I can climb up the steps. But I cannot climb down again."
    ],
    [
     "A",
     "ಯಾಕೆ?",
     "yāke? — Why?"
    ],
    [
     "B",
     "ನನಗೆ ಭಯವಾಗುತ್ತದೆ.",
     "nanage bhayavāguttade. — I am afraid."
    ],
    [
     "A",
     "ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
     "nānu nimage sahāya māḍaballe. — I can help you."
    ],
    [
     "B",
     "ಧನ್ಯವಾದಗಳು!",
     "dhanyavādagaḷu! — Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What can A climb?",
     "a": [
      "trees"
     ]
    },
    {
     "q": "What can B not do?",
     "a": [
      "climb down",
      "come down the steps"
     ]
    }
   ]
  },
  "text": {
   "title": "A big girl (sentences from Pratham Books stories, CC BY 4.0)",
   "kind": "Story",
   "paras": [
    [
     "ನಾನು ದೊಡ್ಡ ಹುಡುಗಿ. ನಾನು ಅನೇಕ ವಸ್ತುಗಳನ್ನು ಮಾಡಬಲ್ಲೆ. ನಾನು ಕಾಗದದಿಂದ ದೋಣಿಗಳನ್ನು, ಹಕ್ಕಿಗಳನ್ನು, ವಿಮಾನಗಳನ್ನು ಮಾಡುವೆ.",
     "nānu doḍḍa huḍugi. nānu anēka vastugaḷannu māḍaballe. nānu kāgadadinda dōṇigaḷannu, hakkigaḷannu, vimānagaḷannu māḍuve. — I am a big girl. I can make many things. I make paper boats, birds and planes."
    ],
    [
     "ಮೆಟ್ಟಿಲುಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ. ಆದರೆ ಕೆಳಗೆ ಇಳಿಯಲಾರೆ. ನನಗೆ ಭಯವಾಗುತ್ತದೆ. ಆದರೂ ನಾನು ಅಳುವುದಿಲ್ಲ.",
     "meṭṭilugaḷannu hattaballe. ādare keḷage iḷiyalāre. nanage bhayavāguttade. ādarū nānu aḷuvudilla. — I can climb up the steps. But I cannot climb down again. I am afraid. But I do not cry."
    ],
    [
     "ಕೊನೆಗೂ ನಾನು ಕೆಳಗೆ ಇಳಿಯುವುದನ್ನು ಕಲಿತೆ! ನಾನು ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
     "konegū nānu keḷage iḷiyuvudannu kalite! nānu itararige sahāya māḍaballe. — At last, I have learnt to climb down too! I can help other people."
    ]
   ],
   "qs": [
    {
     "q": "What does she make out of paper? Name one thing.",
     "a": [
      "boats",
      "birds",
      "planes"
     ]
    },
    {
     "q": "What has she learnt at last?",
     "a": [
      "to climb down",
      "climbing down"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a new language partner about what you can do, what you cannot do and how you help at home. Write 5 to 7 sentences.",
   "sub": "At least two verbs in -ಬಲ್ಲೆ and one in -ಲಾರೆ",
   "use": [
    "ಹಾಡಬಲ್ಲೆ",
    "ಚಿತ್ರ",
    "ಇತರರಿಗೆ"
   ],
   "model": [
    "ನಾನು ಹಾಡಬಲ್ಲೆ. ನನಗೆ ಚಿತ್ರ ಬಿಡಿಸಲು ಇಷ್ಟ. ನಾನು ಮರಗಳನ್ನು ಹತ್ತಬಲ್ಲೆ. ಆದರೆ ಕೆಳಗೆ ಇಳಿಯಲಾರೆ. ನಾನು ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಸಂಜೆ ಅಪ್ಪನಿಗೆ ಅಂಗಡಿ ಕೆಲಸದಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
    "Contrasts -ಬಲ್ಲೆ with -ಲಾರೆ through ಆದರೆ and ends with a habit in the present."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite or informal? ನೀವು and ನೀನು with their verbs",
  "goal": "Choose the polite or the informal verb to match the person you are talking to.",
  "can": [
   "Ask an elder or stranger politely: ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
   "Ask a friend informally: ನೀನು ಏನು ಮಾಡ್ತಿದ್ದೀಯ?",
   "Switch between ಒಳಗೆ ಬನ್ನಿ and ಒಳಗೆ ಬಾ"
  ],
  "words": [
   [
    "ನೀವು",
    "you (polite, or several people)",
    "n",
    "nīvu"
   ],
   [
    "ನೀನು",
    "you (informal, one person)",
    "n",
    "nīnu"
   ],
   [
    "ಮಾಡುತ್ತಿದ್ದೀರಿ",
    "you are doing (polite)",
    "v",
    "māḍuttiddīri"
   ],
   [
    "ಮಾಡ್ತಿದ್ದೀಯ",
    "you are doing (informal, spoken)",
    "v",
    "māḍtiddīya"
   ],
   [
    "ಇಷ್ಟಪಡುತ್ತೀರಾ",
    "do you like? (polite)",
    "v",
    "iṣṭapaḍuttīrā"
   ],
   [
    "ಇಷ್ಟಪಡ್ತಿಯಾ",
    "do you like? (informal, spoken)",
    "v",
    "iṣṭapaḍtiyā"
   ],
   [
    "ಮೊಸರು",
    "yogurt, curd",
    "n",
    "mosaru"
   ],
   [
    "ಹೇಗಿದ್ದೀರ",
    "how are you? (polite)",
    "phrase",
    "hēgiddīra"
   ],
   [
    "ಸರ್",
    "sir",
    "n",
    "sar"
   ],
   [
    "ಖಂಡಿತ",
    "sure, certainly",
    "adv",
    "khaṇḍita"
   ],
   [
    "ಮತ್ತೆ ಸಿಗೋಣ",
    "see you again",
    "phrase",
    "matte sigōṇa"
   ],
   [
    "ಹಾಯ್",
    "hi (informal)",
    "phrase",
    "hāy"
   ]
  ],
  "grammar": {
   "title": "Polite and informal verb endings",
   "summary": "The verb ending changes with the pronoun: ನೀವು … ಮಾಡುತ್ತಿದ್ದೀರಿ is polite, ನೀನು … ಮಾಡ್ತಿದ್ದೀಯ is informal.",
   "body": [
    "Kannada has two words for “you”, and the verb has to agree. With **ನೀವು** the ending has an **ರ**: **ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?** Use it with elders, strangers, teachers and officials.",
    "With **ನೀನು** the ending is **-ಈಯ** or **-ಇಯ**: **ನೀನು ಏನು ಮಾಡ್ತಿದ್ದೀಯ?** Use it with close friends and children. **ಮಾಡ್ತಿ-** is the spoken short form of **ಮಾಡುತ್ತಿ-**.",
    "The same question can be asked both ways: **ನೀವು ಮೊಸರು ಇಷ್ಟಪಡುತ್ತೀರಾ?** to a guest and **ನೀನು ಮೊಸರು ಇಷ್ಟಪಡ್ತಿಯಾ?** to a friend.",
    "Commands follow the same choice: **ಒಳಗೆ ಬನ್ನಿ.** is polite and **ಒಳಗೆ ಬಾ.** is informal. Adding **ಸರ್** makes a sentence more respectful: **ಧನ್ಯವಾದಗಳು ಸರ್.**"
   ],
   "ex": [
    [
     "ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
     "nīvu ēnu māḍuttiddīri? — What are you doing? (polite)"
    ],
    [
     "ನೀನು ಏನು ಮಾಡ್ತಿದ್ದೀಯ?",
     "nīnu ēnu māḍtiddīya? — What are you doing? (informal)"
    ],
    [
     "ನೀವು ಮೊಸರು ಇಷ್ಟಪಡುತ್ತೀರಾ?",
     "nīvu mosaru iṣṭapaḍuttīrā? — Do you like yogurt? (polite)"
    ],
    [
     "ನೀನು ಮೊಸರು ಇಷ್ಟಪಡ್ತಿಯಾ?",
     "nīnu mosaru iṣṭapaḍtiyā? — Do you like yogurt? (informal)"
    ],
    [
     "ಒಳಗೆ ಬನ್ನಿ.",
     "oḷage banni. — Come in. (polite)"
    ],
    [
     "ಒಳಗೆ ಬಾ.",
     "oḷage bā. — Come in. (informal)"
    ]
   ],
   "drills": [
    [
     "To an elderly neighbour: What are you doing?",
     [
      "ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
      "ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?"
     ]
    ],
    [
     "To a close friend: What are you doing?",
     [
      "ನೀನು ಏನು ಮಾಡ್ತಿದ್ದೀಯ?",
      "ಏನು ಮಾಡ್ತಿದ್ದೀಯ?"
     ]
    ],
    [
     "To a guest you have just met: Do you like yogurt?",
     [
      "ನೀವು ಮೊಸರು ಇಷ್ಟಪಡುತ್ತೀರಾ?",
      "ಮೊಸರು ಇಷ್ಟಪಡುತ್ತೀರಾ?"
     ]
    ],
    [
     "To your teacher, at your door: Come in.",
     [
      "ಒಳಗೆ ಬನ್ನಿ."
     ]
    ],
    [
     "To a child, at your door: Come in.",
     [
      "ಒಳಗೆ ಬಾ."
     ]
    ]
   ],
   "mistake": [
    "ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀಯ?",
    "ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
    "The informal ending -ಈಯ belongs to ನೀನು. ನೀವು needs -ಈರಿ."
   ]
  },
  "dialogue": {
   "title": "A guest at the door",
   "lines": [
    [
     "Mother",
     "ಒಳಗೆ ಬನ್ನಿ. ಕೂತುಕೊಳ್ಳಿ.",
     "oḷage banni. kūtukoḷḷi. — Come in. (polite) Sit down."
    ],
    [
     "Guest",
     "ನಮಸ್ಕಾರ. ಹೇಗಿದ್ದೀರ?",
     "namaskāra. hēgiddīra? — Hello. How are you? (polite)"
    ],
    [
     "Mother",
     "ಚೆನ್ನಾಗಿದ್ದೇನೆ. ನೀವು ಮೊಸರು ಇಷ್ಟಪಡುತ್ತೀರಾ?",
     "cennāgiddēne. nīvu mosaru iṣṭapaḍuttīrā? — I am well. Do you like yogurt? (polite)"
    ],
    [
     "Guest",
     "ಹೌದು, ನನಗೆ ಮೊಸರು ಇಷ್ಟ.",
     "haudu, nanage mosaru iṣṭa. — Yes, I like yogurt."
    ],
    [
     "Mother",
     "ರಾಜು, ನೀನು ಏನು ಮಾಡ್ತಿದ್ದೀಯ?",
     "rāju, nīnu ēnu māḍtiddīya? — Raju, what are you doing? (informal)"
    ],
    [
     "Raju",
     "ನಾನು ಪುಸ್ತಕ ಓದುತ್ತಿದ್ದೇನೆ, ಅಮ್ಮ.",
     "nānu pustaka ōduttiddēne, amma. — I am reading a book, Mum."
    ],
    [
     "Mother",
     "ಒಳಗೆ ಬಾ.",
     "oḷage bā. — Come in. (informal)"
    ]
   ],
   "qs": [
    {
     "q": "Who is addressed as ನೀನು?",
     "a": [
      "Raju",
      "the son"
     ]
    },
    {
     "q": "What does the guest like?",
     "a": [
      "yogurt",
      "curd"
     ]
    }
   ]
  },
  "text": {
   "title": "Two invitations and an answer",
   "kind": "Letter",
   "paras": [
    [
     "ನಮಸ್ಕಾರ ಸರ್. ಹೇಗಿದ್ದೀರ? ನಾಳೆ ನಮ್ಮ ಮನೆಗೆ ಬನ್ನಿ. ನೀವು ಮೊಸರು ಇಷ್ಟಪಡುತ್ತೀರಾ?",
     "namaskāra sar. hēgiddīra? nāḷe namma manege banni. nīvu mosaru iṣṭapaḍuttīrā? — Hello, sir. How are you? Please come to our house tomorrow. Do you like yogurt?"
    ],
    [
     "ಹಾಯ್! ನಾಳೆ ನೀನು ಏನು ಮಾಡ್ತಾ ಇದ್ದೀಯ? ನಮ್ಮ ಮನೆಗೆ ಬಾ.",
     "hāy! nāḷe nīnu ēnu māḍtā iddīya? namma manege bā. — Hi! What are you doing tomorrow? Come to our house."
    ],
    [
     "ಖಂಡಿತ! ನಾನು ನಾಳೆ ಬರುತ್ತೇನೆ. ಮತ್ತೆ ಸಿಗೋಣ!",
     "khaṇḍita! nānu nāḷe baruttēne. matte sigōṇa! — Sure! I will come tomorrow. See you!"
    ]
   ],
   "qs": [
    {
     "q": "Which invitation is polite: the first or the second?",
     "a": [
      "the first",
      "first"
     ]
    },
    {
     "q": "When is the invitation for?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "An elderly neighbour whom you do not know well is busy at his gate. Greet him and ask what he is doing.",
    "criteria": [
     "Greets with ನಮಸ್ಕಾರ, not ಹಾಯ್",
     "Uses ನೀವು with a verb in -ಈರಿ"
    ],
    "model": [
     "ನಮಸ್ಕಾರ. ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
     "namaskāra. nīvu ēnu māḍuttiddīri? — Hello. What are you doing? (polite)"
    ],
    "evidence": [
     "ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
     "nīvu ēnu māḍuttiddīri? — What are you doing? (polite)"
    ]
   },
   {
    "prompt": "You phone your best friend and want to know what he or she is doing tomorrow.",
    "criteria": [
     "Uses ನೀನು, not ನೀವು",
     "Ends the verb in the informal -ಈಯ"
    ],
    "model": [
     "ನಾಳೆ ನೀನು ಏನು ಮಾಡ್ತಾ ಇದ್ದೀಯ?",
     "nāḷe nīnu ēnu māḍtā iddīya? — What are you doing tomorrow? (informal)"
    ],
    "evidence": [
     "ನೀನು ಏನು ಮಾಡ್ತಿದ್ದೀಯ?",
     "nīnu ēnu māḍtiddīya? — What are you doing? (informal)"
    ]
   },
   {
    "prompt": "Your teacher arrives at your house with his small son. Invite the teacher in, then turn to the boy and invite him in too.",
    "criteria": [
     "Says ಬನ್ನಿ to the teacher",
     "Adds ಸರ್ for the teacher",
     "Switches to ಬಾ for the child"
    ],
    "model": [
     "ಒಳಗೆ ಬನ್ನಿ, ಸರ್. ಒಳಗೆ ಬಾ.",
     "oḷage banni, sar. oḷage bā. — Come in, sir. Come in. (informal)"
    ],
    "evidence": [
     "ಒಳಗೆ ಬನ್ನಿ.",
     "oḷage banni. — Come in. (polite)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "ಕುಡಿಯಲು, ಕಲಿಯಲು: purpose and plans",
  "goal": "Say what you do something for, and what you plan or begin to do.",
  "can": [
   "Give a purpose with -ಲು: ಕುಡಿಯಲು ನೀರು",
   "Say what you begin to do: ಕಲಿಯಲು ಆರಂಭಿಸುತ್ತೇವೆ",
   "Say what you did not want to do: ಕಾಯಲು ಇಷ್ಟವಿರಲಿಲ್ಲ"
  ],
  "words": [
   [
    "ಕುಡಿಯಲು",
    "(in order) to drink",
    "v",
    "kuḍiyalu"
   ],
   [
    "ಕಲಿಯಲು",
    "(in order) to learn",
    "v",
    "kaliyalu"
   ],
   [
    "ಮಲಗಲು",
    "to lie down, to go to sleep",
    "v",
    "malagalu"
   ],
   [
    "ಕಾಯಲು",
    "to wait",
    "v",
    "kāyalu"
   ],
   [
    "ಈಜಲು",
    "to swim",
    "v",
    "ījalu"
   ],
   [
    "ಕರೆದೊಯ್ಯಲು",
    "to take (someone) along",
    "v",
    "karedoyyalu"
   ],
   [
    "ಸಂಗ್ರಹಿಸಲು",
    "to collect, to store",
    "v",
    "saṅgrahisalu"
   ],
   [
    "ಎಚ್ಚರವಾಗಿರಲು",
    "to stay awake",
    "v",
    "eccaravāgiralu"
   ],
   [
    "ಬೇಕಿತ್ತು",
    "was needed, was wanted",
    "v",
    "bēkittu"
   ],
   [
    "ಹಬ್ಬ",
    "festival",
    "n",
    "habba"
   ],
   [
    "ಶಾಸ್ತ್ರೀಯ",
    "classical",
    "adj",
    "śāstrīya"
   ],
   [
    "ಸಂಗೀತ",
    "music",
    "n",
    "saṅgīta"
   ],
   [
    "ಮಾಮ",
    "uncle",
    "n",
    "māma"
   ],
   [
    "ರಜೆ",
    "holiday, day off",
    "n",
    "raje"
   ]
  ],
  "grammar": {
   "title": "Purpose and plans with -ಲು",
   "summary": "A verb in -ಲು says what something is for: ನನಗೆ ಕುಡಿಯಲು ನೀರು ಬೇಕಿತ್ತು means “I needed water to drink”.",
   "body": [
    "Add **-ಲು** to the verb to say “to” or “in order to”: **ಕುಡಿ** (drink) gives **ಕುಡಿಯಲು** in **ನನಗೆ ಕುಡಿಯಲು ನೀರು ಬೇಕಿತ್ತು.**",
    "The purpose comes before the main verb, and it keeps its own object: **ನಮ್ಮನ್ನು ಮನೆಗೆ ಕರೆದೊಯ್ಯಲು ಅಮ್ಮ ಬರುತ್ತಾರೆ.** (Mum comes to take us home.)",
    "The same form goes with verbs of beginning and with liking. **ಸಂಗೀತ ಕಲಿಯಲು ಆರಂಭಿಸುತ್ತೇವೆ** means “we begin to learn music”, and **ನನಗೆ ಕಾಯಲು ಇಷ್ಟವಿರಲಿಲ್ಲ** means “I did not want to wait”.",
    "The form never changes for person or tense; only the last verb does. Compare **ಮಲಗಲು ಹೋಗುತ್ತೇನೆ** (I go to sleep) with **ಕಾಯಲು ಇಷ್ಟವಿರಲಿಲ್ಲ**, which is about the past."
   ],
   "ex": [
    [
     "ನನಗೆ ಕುಡಿಯಲು ನೀರು ಬೇಕಿತ್ತು.",
     "nanage kuḍiyalu nīru bēkittu. — I needed water to drink."
    ],
    [
     "ನಮ್ಮನ್ನು ಮನೆಗೆ ಕರೆದೊಯ್ಯಲು ಅಮ್ಮ ಬರುತ್ತಾರೆ.",
     "nammannu manege karedoyyalu amma baruttāre. — Mum comes to take us home."
    ],
    [
     "ಈ ಹಬ್ಬದ ದಿನಗಳಲ್ಲಿ ನಾನು ಮತ್ತು ಮನು, ಶಾಸ್ತ್ರೀಯ ಸಂಗೀತ ಕಲಿಯಲು ಆರಂಭಿಸುತ್ತೇವೆ.",
     "ī habbada dinagaḷalli nānu mattu manu, śāstrīya saṅgīta kaliyalu ārambhisuttēve. — In these festival days Manu and I begin to learn classical music."
    ],
    [
     "ಆದರೆ, ನನಗೆ ಕಾಯಲು ಇಷ್ಟವಿರಲಿಲ್ಲ.",
     "ādare, nanage kāyalu iṣṭaviralilla. — But I did not want to wait any more."
    ],
    [
     "ನನ್ನ ಮಾಮ, ಮಳೆ ನೀರನ್ನು ಸಂಗ್ರಹಿಸಲು ಕೆಲವೆಡೆ ದೊಡ್ಡ ದೊಡ್ಡ ಡ್ರಮ್‌ಗಳನ್ನು ಇಟ್ಟಿದ್ದಾರೆ.",
     "nanna māma, maḷe nīrannu saṅgrahisalu kelaveḍe doḍḍa doḍḍa ḍramgaḷannu iṭṭiddāre. — My uncle has put big drums in some places to collect rain water."
    ],
    [
     "ಎಚ್ಚರವಾಗಿರಲು ನಾನು ಇನ್ನು ಸ್ವಲ್ಪ ಕಾಫಿ ಕುಡಿಯಬೇಕು ಅಂತ ಅನಿಸುತ್ತೆ.",
     "eccaravāgiralu nānu innu svalpa kāphi kuḍiyabēku anta anisutte. — In order to stay awake, I may have to drink more coffee."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: I needed water to drink.",
     [
      "ನನಗೆ ಕುಡಿಯಲು ನೀರು ಬೇಕಿತ್ತು."
     ]
    ],
    [
     "Say in Kannada: I go to sleep. (use ಮಲಗಲು)",
     [
      "ನಾನು ಮಲಗಲು ಹೋಗುತ್ತೇನೆ.",
      "ಮಲಗಲು ಹೋಗುತ್ತೇನೆ."
     ]
    ],
    [
     "Say in Kannada: But I did not want to wait.",
     [
      "ಆದರೆ, ನನಗೆ ಕಾಯಲು ಇಷ್ಟವಿರಲಿಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: Mum comes to take us home.",
     [
      "ನಮ್ಮನ್ನು ಮನೆಗೆ ಕರೆದೊಯ್ಯಲು ಅಮ್ಮ ಬರುತ್ತಾರೆ."
     ]
    ],
    [
     "Say in Kannada, with -ಲು: I like swimming.",
     [
      "ನನಗೆ ಈಜಲು ಇಷ್ಟ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Holiday plans",
   "lines": [
    [
     "A",
     "ರಜೆಯಲ್ಲಿ ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ?",
     "rajeyalli nīvu ēnu māḍuttīri? — What will you do in the holidays?"
    ],
    [
     "B",
     "ನಾನು ಶಾಸ್ತ್ರೀಯ ಸಂಗೀತ ಕಲಿಯಲು ಹೋಗುತ್ತೇನೆ.",
     "nānu śāstrīya saṅgīta kaliyalu hōguttēne. — I am going to learn classical music."
    ],
    [
     "A",
     "ಚೆನ್ನಾಗಿದೆ! ನನಗೆ ಚಿತ್ರ ಬಿಡಿಸಲು ಇಷ್ಟ.",
     "cennāgide! nanage citra biḍisalu iṣṭa. — That’s nice! I like drawing."
    ],
    [
     "B",
     "ನಿಮ್ಮ ಅಮ್ಮ ಏನು ಮಾಡುತ್ತಾರೆ?",
     "nimma amma ēnu māḍuttāre? — What will your mother do?"
    ],
    [
     "A",
     "ಅಮ್ಮ, ಸ್ಕೂಟರ್ ಓಡಿಸುವುದನ್ನು ಕಲಿಯಬೇಕೆಂದುಕೊಂಡಿದ್ದಾರೆ!",
     "amma, skūṭar ōḍisuvudannu kaliyabēkendukoṇḍiddāre! — And Amma wants to learn to ride the scooter!"
    ],
    [
     "B",
     "ಕಾಫಿ ಕುಡಿಯಲು ಹೊರಗೆ ಹೋಗೋಣ.",
     "kāphi kuḍiyalu horage hōgōṇa. — Let’s go out to drink coffee."
    ],
    [
     "A",
     "ಖಂಡಿತ. ನನಗೆ ಕಾಯಲು ಇಷ್ಟವಿಲ್ಲ!",
     "khaṇḍita. nanage kāyalu iṣṭavilla! — Sure. I don’t like to wait!"
    ]
   ],
   "qs": [
    {
     "q": "What is B going to learn?",
     "a": [
      "classical music",
      "music"
     ]
    },
    {
     "q": "What does A’s mother want to learn?",
     "a": [
      "to ride the scooter",
      "riding a scooter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tomorrow is a holiday. Write to a friend about where you will go and what for (80–100 words).",
   "sub": "At least three purposes in -ಲು, each before the main verb, with time words",
   "use": [
    "ಕಲಿಯಲು",
    "ಕುಡಿಯಲು",
    "ರಜೆ"
   ],
   "model": [
    "ಪ್ರಿಯ ಗೆಳೆಯ, ನಾಳೆ ನಮಗೆ ರಜೆ. ಆದ್ದರಿಂದ ನಾನು ತುಂಬಾ ಸಂತೋಷವಾಗಿದ್ದೇನೆ. ಬೆಳಿಗ್ಗೆ ಏಳು ಗಂಟೆಗೆ ನಾನು ಸಂಗೀತ ಕಲಿಯಲು ಹೋಗುತ್ತೇನೆ. ನನ್ನ ಶಿಕ್ಷಕರು ನಮ್ಮ ಮನೆಯ ಹತ್ತಿರ ವಾಸಿಸುತ್ತಾರೆ. ನಂತರ ಪುಸ್ತಕ ಖರೀದಿಸಲು ಪೇಟೆಗೆ ಹೋಗುತ್ತೇನೆ. ನನ್ನ ತಂಗಿಗೆ ಕೊಡಲು ಒಂದು ಕಥೆ ಪುಸ್ತಕ ಬೇಕು, ಯಾಕೆಂದರೆ ಸೋಮವಾರ ಅವಳ ಹುಟ್ಟುಹಬ್ಬ. ಮಧ್ಯಾಹ್ನ ಊಟ ಮಾಡಲು ಮನೆಗೆ ಬರುತ್ತೇನೆ. ಊಟದ ನಂತರ ಸ್ವಲ್ಪ ಹೊತ್ತು ಮಲಗುತ್ತೇನೆ. ನಾಲ್ಕು ಗಂಟೆಗೆ ಅಜ್ಜಿಯನ್ನು ನೋಡಲು ಆಸ್ಪತ್ರೆಗೆ ಹೋಗುತ್ತೇನೆ. ಈಗ ಅವರು ಚೆನ್ನಾಗಿದ್ದಾರೆ. ಸಂಜೆ ಕಾಫಿ ಕುಡಿಯಲು ಸ್ನೇಹಿತನ ಮನೆಗೆ ಹೋಗುತ್ತೇನೆ. ಅಲ್ಲಿ ನಾವು ಒಂದು ಹೊಸ ಸಿನಿಮಾ ನೋಡುತ್ತೇವೆ. ರಜೆಯ ದಿನ ಬೇಗ ಮಲಗಲು ನನಗೆ ಇಷ್ಟವಿಲ್ಲ. ನೀನು ನಾಳೆ ಏನು ಮಾಡುತ್ತೀಯ? ನಿನಗೆ ಸಮಯ ಇದ್ದರೆ, ಸಿನಿಮಾ ನೋಡಲು ನೀನೂ ಬಾ. ಸಂಜೆ ಆರು ಗಂಟೆಗೆ ನಮ್ಮ ಮನೆಯ ಮುಂದೆ ಸಿಗೋಣ. ಇವತ್ತು ರಾತ್ರಿ ನನಗೆ ಫೋನ್ ಮಾಡು.",
    "Orders the day with time words, puts each purpose in -ಲು before its verb and closes with an invitation."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ವಿಮಾನದಂತೆ, ಜಗಲಿಯಷ್ಟು: like and as … as",
  "goal": "Describe things by comparing them with something familiar.",
  "can": [
   "Say “like” with -ಅಂತೆ: ವಿಮಾನದಂತೆ",
   "Say “as … as” with -ಅಷ್ಟು: ಜಗಲಿಯಷ್ಟು ಉದ್ದ"
  ],
  "words": [
   [
    "ವಿಮಾನ",
    "aeroplane",
    "n",
    "vimāna"
   ],
   [
    "ಆಕಾಶ",
    "sky",
    "n",
    "ākāśa"
   ],
   [
    "ಮೋಡ",
    "cloud",
    "n",
    "mōḍa"
   ],
   [
    "ಹತ್ತಿ",
    "cotton",
    "n",
    "hatti"
   ],
   [
    "ಉಂಡೆ",
    "ball, round lump",
    "n",
    "uṇḍe"
   ],
   [
    "ಜಗಲಿ",
    "verandah",
    "n",
    "jagali"
   ],
   [
    "ಉದ್ದ",
    "long; length",
    "adj",
    "udda"
   ],
   [
    "ಎತ್ತರ",
    "tall, high; height",
    "adj",
    "ettara"
   ],
   [
    "ಪೀಪಾಯಿ",
    "barrel",
    "n",
    "pīpāyi"
   ],
   [
    "ದುಂಡಗಿದ್ದನು",
    "he was round",
    "v",
    "duṇḍagiddanu"
   ],
   [
    "ಹಾರಲು",
    "to fly",
    "v",
    "hāralu"
   ],
   [
    "ಕಾಣಿಸುತ್ತಿವೆ",
    "they look, they appear",
    "v",
    "kāṇisuttive"
   ],
   [
    "ಮಾವಿನ ಮರ",
    "mango tree",
    "n",
    "māvina mara"
   ],
   [
    "ಇದರಷ್ಟು",
    "as much as this",
    "adv",
    "idaraṣṭu"
   ]
  ],
  "grammar": {
   "title": "Comparing with -ಅಂತೆ (like) and -ಅಷ್ಟು (as … as)",
   "summary": "Add -ಅಂತೆ for “like” and -ಅಷ್ಟು for “as … as”: ಜಗಲಿಯಷ್ಟು ಉದ್ದ means “as long as the verandah”.",
   "body": [
    "**-ಅಂತೆ** means “like”. It joins the “of” form of the noun: **ವಿಮಾನದ** gives **ವಿಮಾನದಂತೆ** in **ನನಗೆ ವಿಮಾನದಂತೆ ಆಕಾಶದ ಎತ್ತರಕ್ಕೆ ಹಾರಲು ಇಷ್ಟ.**",
    "It is often used with verbs of looking: **ಹತ್ತಿಯ ಉಂಡೆಗಳಂತೆ ಕಾಣಿಸುತ್ತಿವೆ** means “they look like balls of cotton”.",
    "**-ಅಷ್ಟು** measures: “as much as”. **ಜಗಲಿಯಷ್ಟು ಉದ್ದವಿತ್ತು** means “it was as long as the verandah”, and **ಇದರಷ್ಟು ದೊಡ್ಡದಾಗಿ** means “as big as this”.",
    "For “more than” you already know **-ಗಿಂತ**: **ನನ್ನ ಸಹೋದರನ ಕೋಣೆ ನನ್ನ ಕೋಣೆಗಿಂತ ಚಿಕ್ಕದಾಗಿದೆ.** (My brother’s room is smaller than mine.)"
   ],
   "ex": [
    [
     "ನನಗೆ ವಿಮಾನದಂತೆ ಆಕಾಶದ ಎತ್ತರಕ್ಕೆ ಹಾರಲು ಇಷ್ಟ.",
     "nanage vimānadante ākāśada ettarakke hāralu iṣṭa. — I love to fly up in the sky, like a plane."
    ],
    [
     "ಆಕಾಶದಲ್ಲಿನ ಬಿಳಿ ಮೋಡಗಳು ಹತ್ತಿಯ ಉಂಡೆಗಳಂತೆ ಕಾಣಿಸುತ್ತಿವೆ.",
     "ākāśadallina biḷi mōḍagaḷu hattiya uṇḍegaḷante kāṇisuttive. — The white clouds in the sky look like balls of cotton."
    ],
    [
     "ಅವನು ಪೀಪಾಯಿಯಂತೆ ದುಂಡಗಿದ್ದನು.",
     "avanu pīpāyiyante duṇḍagiddanu. — He was as round as a drum."
    ],
    [
     "ಅವಳ ರೈಲು ಜಗಲಿಯಷ್ಟು ಉದ್ದವಿತ್ತು!",
     "avaḷa railu jagaliyaṣṭu uddavittu! — Her train was as long as the verandah!"
    ],
    [
     "ನನ್ನ ಮಾವಿನಮರ ಇದರಷ್ಟು ದೊಡ್ಡದಾಗಿ ಬೆಳೆಯುವುದು ಯಾವಾಗ?",
     "nanna māvinamara idaraṣṭu doḍḍadāgi beḷeyuvudu yāvāga? — When will my mango tree grow as big as this one?"
    ],
    [
     "ನನ್ನ ಸಹೋದರನ ಕೋಣೆ ನನ್ನ ಕೋಣೆಗಿಂತ ಚಿಕ್ಕದಾಗಿದೆ.",
     "nanna sahōdarana kōṇe nanna kōṇeginta cikkadāgide. — My brother's room is smaller than mine."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: Her train was as long as the verandah!",
     [
      "ಅವಳ ರೈಲು ಜಗಲಿಯಷ್ಟು ಉದ್ದವಿತ್ತು!"
     ]
    ],
    [
     "Say in Kannada: He was as round as a barrel. (use -ಅಂತೆ)",
     [
      "ಅವನು ಪೀಪಾಯಿಯಂತೆ ದುಂಡಗಿದ್ದನು."
     ]
    ],
    [
     "Say in Kannada: My brother’s room is smaller than mine.",
     [
      "ನನ್ನ ಸಹೋದರನ ಕೋಣೆ ನನ್ನ ಕೋಣೆಗಿಂತ ಚಿಕ್ಕದಾಗಿದೆ."
     ]
    ],
    [
     "Complete with “like a plane”: ನನಗೆ ____ ಆಕಾಶದ ಎತ್ತರಕ್ಕೆ ಹಾರಲು ಇಷ್ಟ.",
     [
      "ವಿಮಾನದಂತೆ"
     ]
    ],
    [
     "Complete with “as (big) as this”: ನನ್ನ ಮಾವಿನಮರ ____ ದೊಡ್ಡದಾಗಿ ಬೆಳೆಯುವುದು ಯಾವಾಗ?",
     [
      "ಇದರಷ್ಟು"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Under the mango tree",
   "lines": [
    [
     "A",
     "ಆಕಾಶ ಈಗ ತುಂಬಾ ನೀಲಿಯಾಗಿ ಕಾಣಿಸುತ್ತಿದೆ.",
     "ākāśa īga tumbā nīliyāgi kāṇisuttide. — The sky is so blue now."
    ],
    [
     "B",
     "ಹೌದು. ಆಕಾಶದಲ್ಲಿನ ಬಿಳಿ ಮೋಡಗಳು ಹತ್ತಿಯ ಉಂಡೆಗಳಂತೆ ಕಾಣಿಸುತ್ತಿವೆ.",
     "haudu. ākāśadallina biḷi mōḍagaḷu hattiya uṇḍegaḷante kāṇisuttive. — Yes. The white clouds in the sky look like balls of cotton."
    ],
    [
     "A",
     "ನನಗೆ ವಿಮಾನದಂತೆ ಆಕಾಶದ ಎತ್ತರಕ್ಕೆ ಹಾರಲು ಇಷ್ಟ.",
     "nanage vimānadante ākāśada ettarakke hāralu iṣṭa. — I love to fly up in the sky, like a plane."
    ],
    [
     "B",
     "ನಿನ್ನ ಮಾವಿನ ಮರ ಎಲ್ಲಿದೆ?",
     "ninna māvina mara ellide? — Where is your mango tree?"
    ],
    [
     "A",
     "ನೋಡು, ಅಲ್ಲಿ! ಮಳೆಗಾಲದಲ್ಲಿ ನನ್ನ ಮಾವಿನ ಮರ ಎತ್ತರಕ್ಕೆ ಬೆಳೆದಿದೆ.",
     "nōḍu, alli! maḷegāladalli nanna māvina mara ettarakke beḷedide. — Look, there! My mango tree has grown tall in the rainy season."
    ],
    [
     "B",
     "ನನ್ನ ಮಾವಿನಮರ ಇದರಷ್ಟು ದೊಡ್ಡದಾಗಿ ಬೆಳೆಯುವುದು ಯಾವಾಗ?",
     "nanna māvinamara idaraṣṭu doḍḍadāgi beḷeyuvudu yāvāga? — When will my mango tree grow as big as this one?"
    ]
   ],
   "qs": [
    {
     "q": "What do the clouds look like?",
     "a": [
      "balls of cotton",
      "cotton balls",
      "cotton"
     ]
    },
    {
     "q": "When did A’s tree grow tall?",
     "a": [
      "in the rainy season",
      "the rainy season",
      "during the monsoon",
      "monsoon"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ಒಂದು ವೇಳೆ … ಇದ್ದಿದ್ದರೆ: imagining what is not so",
  "goal": "Talk about unreal situations and what would follow from them.",
  "can": [
   "Set up an unreal condition with ಒಂದು ವೇಳೆ … ಇದ್ದಿದ್ದರೆ",
   "Give the result with -ಉತ್ತಿತ್ತು, -ಉತ್ತಿರಲಿಲ್ಲ or -ಬಹುದಾಗಿತ್ತು"
  ],
  "words": [
   [
    "ಒಂದು ವೇಳೆ",
    "in case, supposing",
    "phrase",
    "ondu vēḷe"
   ],
   [
    "ಇದ್ದಿದ್ದರೆ",
    "if (it) were, if (it) had been",
    "v",
    "iddiddare"
   ],
   [
    "ಮರಗಳಂತೆ",
    "like trees",
    "n",
    "maragaḷante"
   ],
   [
    "ಎತ್ತುವುದು",
    "lifting",
    "n",
    "ettuvudu"
   ],
   [
    "ಕಷ್ಟವಾಗುತ್ತಿರಲಿಲ್ಲ",
    "would not be hard",
    "v",
    "kaṣṭavāguttiralilla"
   ],
   [
    "ಮೃದುವಾಗಿದ್ದರೆ",
    "if (it) were soft",
    "v",
    "mr̥duvāgiddare"
   ],
   [
    "ಕುಣಿದು",
    "having danced",
    "v",
    "kuṇidu"
   ],
   [
    "ಕುಪ್ಪಳಿಸಬಹುದಾಗಿತ್ತು",
    "could have hopped",
    "v",
    "kuppaḷisabahudāgittu"
   ],
   [
    "ಕೇಳಿಸುತ್ತಿತ್ತು",
    "would be heard; was audible",
    "v",
    "kēḷisuttittu"
   ],
   [
    "ಎಲ್ಲವೂ",
    "everything",
    "n",
    "ellavū"
   ],
   [
    "ಮಿತ್ರರು",
    "allies, friends",
    "n",
    "mitraru"
   ],
   [
    "ವಿಫಲವಾಗಿದ್ದರೆ",
    "if (they) had failed",
    "v",
    "viphalavāgiddare"
   ],
   [
    "ಗೆಲ್ಲಲು",
    "to win, to conquer",
    "v",
    "gellalu"
   ],
   [
    "ಸಾಧ್ಯವಾಗುತ್ತಿತ್ತು",
    "would have been possible",
    "v",
    "sādhyavāguttittu"
   ],
   [
    "ಕಬ್ಬಿನ ಜಲ್ಲೆ",
    "stick of sugarcane",
    "n",
    "kabbina jalle"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions: ಇದ್ದಿದ್ದರೆ … -ಉತ್ತಿತ್ತು",
   "summary": "ಇದ್ದಿದ್ದರೆ marks a condition that is not true: ಒಂದು ವೇಳೆ ನನ್ನ ಕಾಲುಗಳು ಮರಗಳಂತೆ ಎತ್ತರ ಇದ್ದಿದ್ದರೆ? means “What if my legs were as tall as trees?”",
   "body": [
    "**ಇದ್ದರೆ** is the ordinary “if there is”. Stretch it to **ಇದ್ದಿದ್ದರೆ** and the condition becomes unreal: **ಒಂದು ವೇಳೆ ನನ್ನ ಕಾಲುಗಳು ಮರಗಳಂತೆ ಎತ್ತರ ಇದ್ದಿದ್ದರೆ?** **ಒಂದು ವೇಳೆ** (supposing) announces the idea early.",
    "The result uses the form you know as the past continuous: **-ಉತ್ತಿತ್ತು** for “would” and **-ಉತ್ತಿರಲಿಲ್ಲ** for “would not”. **ಆಗ ಅಮ್ಮನನ್ನು ಎತ್ತುವುದು ಕಷ್ಟವಾಗುತ್ತಿರಲಿಲ್ಲ!** means “Then lifting Mum would not be hard!”",
    "For “could have”, use **-ಬಹುದಾಗಿತ್ತು**: **ಕುಪ್ಪಳಿಸಬಹುದಾಗಿತ್ತು** means “could have hopped”.",
    "History uses the same pattern with **-ಇದ್ದರೆ** on the condition: **ಮಿತ್ರರು ವಿಫಲವಾಗಿದ್ದರೆ … ಜರ್ಮನಿಗೆ ಸಾಧ್ಯವಾಗುತ್ತಿತ್ತು.** (Had the Allies failed, it would have been possible for Germany.) Here the verb at the end shows that it did not happen."
   ],
   "ex": [
    [
     "ಒಂದು ವೇಳೆ ನನ್ನ ಕಾಲುಗಳು ಮರಗಳಂತೆ ಎತ್ತರ ಇದ್ದಿದ್ದರೆ ?",
     "ondu vēḷe nanna kālugaḷu maragaḷante ettara iddiddare ? — What if my legs were as tall as trees?"
    ],
    [
     "ಆಗ ಅಮ್ಮನನ್ನು ಎತ್ತುವುದು ಕಷ್ಟವಾಗುತ್ತಿರಲಿಲ್ಲ!",
     "āga ammanannu ettuvudu kaṣṭavāguttiralilla! — Then lifting Mum would not be hard!"
    ],
    [
     "ಒಂದು ವೇಳೆ ಎಲ್ಲಾ ವಸ್ತುಗಳು ನನ್ನ ಹಲ್ಲುಗಳಿಗೆ ಮೃದುವಾಗಿದ್ದರೆ ?",
     "ondu vēḷe ellā vastugaḷu nanna hallugaḷige mr̥duvāgiddare ? — What if all things were soft for my teeth?"
    ],
    [
     "ನನ್ನ ಸ್ನೇಹಿತರೆಲ್ಲರೂ ಅದರ ಮೇಲೆ ಕುಣಿದು ಕುಪ್ಪಳಿಸಬಹುದಾಗಿತ್ತು!",
     "nanna snēhitarellarū adara mēle kuṇidu kuppaḷisabahudāgittu! — All my friends could have danced and hopped on it!"
    ],
    [
     "ದೂರದ್ದು, ಹತ್ತಿರದ್ದು ಎಲ್ಲವೂ ನನಗೆ ಕೇಳಿಸುತ್ತಿತ್ತು!",
     "dūraddu, hattiraddu ellavū nanage kēḷisuttittu! — I could have heard everything, far and near!"
    ],
    [
     "ಮಿತ್ರರು ವಿಫಲವಾಗಿದ್ದರೆ, ಇತರ ಯುರೋಪ್ ಅನ್ನು ಗೆದ್ದಂತೆಯೇ ಬ್ರಿಟನ್ ಅನ್ನೂ ಗೆಲ್ಲಲು ಜರ್ಮನಿಗೆ ಸಾಧ್ಯವಾಗುತ್ತಿತ್ತು.",
     "mitraru viphalavāgiddare, itara yurōp annu geddanteyē briṭan annū gellalu jarmanige sādhyavāguttittu. — Had the Allies failed, Germany probably would have been able to conquer Britain as it had the rest of Europe."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: What if my legs were as tall as trees?",
     [
      "ಒಂದು ವೇಳೆ ನನ್ನ ಕಾಲುಗಳು ಮರಗಳಂತೆ ಎತ್ತರ ಇದ್ದಿದ್ದರೆ ?"
     ]
    ],
    [
     "Say in Kannada: Then lifting Mum would not be hard!",
     [
      "ಆಗ ಅಮ್ಮನನ್ನು ಎತ್ತುವುದು ಕಷ್ಟವಾಗುತ್ತಿರಲಿಲ್ಲ!"
     ]
    ],
    [
     "Complete with “would have been possible”: ಬ್ರಿಟನ್ ಅನ್ನೂ ಗೆಲ್ಲಲು ಜರ್ಮನಿಗೆ ____.",
     [
      "ಸಾಧ್ಯವಾಗುತ್ತಿತ್ತು"
     ]
    ],
    [
     "Complete with “would be audible”: ದೂರದ್ದು, ಹತ್ತಿರದ್ದು ಎಲ್ಲವೂ ನನಗೆ ____!",
     [
      "ಕೇಳಿಸುತ್ತಿತ್ತು"
     ]
    ],
    [
     "Complete with “if they had failed”: ಮಿತ್ರರು ____, …",
     [
      "ವಿಫಲವಾಗಿದ್ದರೆ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What if …?",
   "lines": [
    [
     "A",
     "ಒಂದು ವೇಳೆ ನನ್ನ ಕಾಲುಗಳು ಮರಗಳಂತೆ ಎತ್ತರ ಇದ್ದಿದ್ದರೆ ?",
     "ondu vēḷe nanna kālugaḷu maragaḷante ettara iddiddare ? — What if my legs were as tall as trees?"
    ],
    [
     "B",
     "ಆಗ ಅಮ್ಮನನ್ನು ಎತ್ತುವುದು ಕಷ್ಟವಾಗುತ್ತಿರಲಿಲ್ಲ!",
     "āga ammanannu ettuvudu kaṣṭavāguttiralilla! — Then lifting Mum would not be hard!"
    ],
    [
     "A",
     "ಒಂದು ವೇಳೆ ಎಲ್ಲಾ ವಸ್ತುಗಳು ನನ್ನ ಹಲ್ಲುಗಳಿಗೆ ಮೃದುವಾಗಿದ್ದರೆ ?",
     "ondu vēḷe ellā vastugaḷu nanna hallugaḷige mr̥duvāgiddare ? — What if all things were soft for my teeth?"
    ],
    [
     "B",
     "ಆಗ ಕಬ್ಬಿನ ಜಲ್ಲೆ ತಿನ್ನುವುದು ಕಷ್ಟವಾಗುತ್ತಿರಲಿಲ್ಲ!",
     "āga kabbina jalle tinnuvudu kaṣṭavāguttiralilla! — Then eating sugarcane would not be hard!"
    ],
    [
     "A",
     "ಒಂದು ವೇಳೆ ನನ್ನ ಕಿವಿಗಳು ತುಂಬಾ ಉದ್ದ ಇದ್ದಿದ್ದರೆ?",
     "ondu vēḷe nanna kivigaḷu tumbā udda iddiddare? — What if my ears were very long?"
    ],
    [
     "B",
     "ದೂರದ್ದು, ಹತ್ತಿರದ್ದು ಎಲ್ಲವೂ ನಿನಗೆ ಕೇಳಿಸುತ್ತಿತ್ತು!",
     "dūraddu, hattiraddu ellavū ninage kēḷisuttittu! — You could hear everything, far and near!"
    ]
   ],
   "qs": [
    {
     "q": "What would be easy with long legs?",
     "a": [
      "lifting Mum",
      "lifting Amma",
      "lifting mother"
     ]
    },
    {
     "q": "What would long ears be good for?",
     "a": [
      "hearing everything",
      "hearing"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ಏ, -ಲೇ ಇಲ್ಲ, -ಏ ಬಿಟ್ಟ: emphasis and focus",
  "goal": "Put weight on the word that matters and make a statement stronger.",
  "can": [
   "Focus a word with -ಏ: ಕಲಿಯುವುದೇ ನನ್ನ ಗುರಿ",
   "Say “not at all” with -ಲೇ ಇಲ್ಲ",
   "Say “simply must” with -ಲೇ ಬೇಕು"
  ],
  "words": [
   [
    "ಮಾತಾಡಲೇ ಇಲ್ಲ",
    "did not talk at all",
    "phrase",
    "mātāḍalē illa"
   ],
   [
    "ಗದರಿಸಲೇ ಇಲ್ಲ",
    "did not scold at all",
    "phrase",
    "gadarisalē illa"
   ],
   [
    "ಹೇಳಲೇಬೇಕು",
    "simply must tell",
    "v",
    "hēḷalēbēku"
   ],
   [
    "ಹೋಗಲೇ",
    "go (stressed infinitive)",
    "v",
    "hōgalē"
   ],
   [
    "ಬೇಕಾಗುತ್ತದೆ",
    "will be necessary",
    "v",
    "bēkāguttade"
   ],
   [
    "ಹಿಡಿದೇ ಬಿಟ್ಟ",
    "he really did catch (it)",
    "phrase",
    "hiḍidē biṭṭa"
   ],
   [
    "ಓಡಿಯೇಬಿಟ್ಟಿತು",
    "it ran right away",
    "v",
    "ōḍiyēbiṭṭitu"
   ],
   [
    "ರಕ್ಷಿಸಿಕೊಳ್ಳಲು",
    "to save oneself",
    "v",
    "rakṣisikoḷḷalu"
   ],
   [
    "ಬೆನ್ನಟ್ಟಿದ",
    "who chased; he chased",
    "v",
    "bennaṭṭida"
   ],
   [
    "ರಾಜ",
    "king",
    "n",
    "rāja"
   ],
   [
    "ಭಾಷೆ",
    "language",
    "n",
    "bhāṣe"
   ],
   [
    "ಗುರಿ",
    "goal, aim",
    "n",
    "guri"
   ],
   [
    "ನಾನೇ",
    "I myself",
    "n",
    "nānē"
   ],
   [
    "ನಮ್ಮಲ್ಲಿ",
    "among us",
    "n",
    "nammalli"
   ],
   [
    "ಯೋಚನೆ",
    "thought",
    "n",
    "yōcane"
   ]
  ],
  "grammar": {
   "title": "Emphasis with -ಏ",
   "summary": "The ending -ಏ stresses the word it joins: ನಿನ್ನ ಭಾಷೆ ಕಲಿಯುವುದೇ ನನ್ನ ಗುರಿ means “Learning your language is my goal”.",
   "body": [
    "**-ಏ** joins the word you want to stress, where English uses its voice or “it is … that”. In **ನಿನ್ನ ಭಾಷೆ ಕಲಿಯುವುದೇ ನನ್ನ ಗುರಿ** the weight falls on the learning, and in **ಆಗ ನಾನೇ ಮನೆಯನ್ನು ಕಾಯಬೇಕು** it falls on “I myself”.",
    "Inside a negative it means “not at all”. **ಮಾತಾಡಲಿಲ್ಲ** is “did not talk”; **ಮಾತಾಡಲೇ ಇಲ್ಲ** is “never talked at all”: **ಸಾಮಿ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲೇ ಇಲ್ಲ.**",
    "With **ಬೇಕು** it leaves no way out: **ನೀವು ಟಾಮಿಗೆ ಹೇಳಲೇಬೇಕು.** (You simply have to tell Tom.)",
    "In stories, **-ಏ** plus **ಬಿಡು** (let go) shows a sudden or complete action: **ನಾಯಿಯನ್ನು ಹಿಡಿದೇ ಬಿಟ್ಟ** (he really did catch the dog) and **ಓಡಿಯೇಬಿಟ್ಟಿತು** (it ran right away)."
   ],
   "ex": [
    [
     "ನಿನ್ನ ಭಾಷೆ ಕಲಿಯುವುದೇ ನನ್ನ ಗುರಿ.",
     "ninna bhāṣe kaliyuvudē nanna guri. — Learning your language is my goal."
    ],
    [
     "ಆಗ ನಾನೇ ಮನೆಯನ್ನು ಕಾಯಬೇಕು.",
     "āga nānē maneyannu kāyabēku. — Then I myself have to guard the house."
    ],
    [
     "ಸಾಮಿ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲೇ ಇಲ್ಲ.",
     "sāmi nanna jote mātāḍalē illa. — Sami never talked to me at all."
    ],
    [
     "ಅವರು ಮಗುವನ್ನು ಗದರಿಸಲೇ ಇಲ್ಲ.",
     "avaru maguvannu gadarisalē illa. — They did not scold the baby at all."
    ],
    [
     "ನೀವು ಟಾಮಿಗೆ ಹೇಳಲೇಬೇಕು.",
     "nīvu ṭāmige hēḷalēbēku. — You simply have to tell Tom."
    ],
    [
     "ಬೆನ್ನಟ್ಟಿದ ರಾಜ ಕೊನೆಗೂ ನಾಯಿಯನ್ನು ಹಿಡಿದೇ ಬಿಟ್ಟ.",
     "bennaṭṭida rāja konegū nāyiyannu hiḍidē biṭṭa. — The king, who had given chase, finally caught the dog."
    ]
   ],
   "drills": [
    [
     "Say in Kannada, stressing “learning”: Learning your language is my goal.",
     [
      "ನಿನ್ನ ಭಾಷೆ ಕಲಿಯುವುದೇ ನನ್ನ ಗುರಿ."
     ]
    ],
    [
     "Say in Kannada: Sami never talked to me at all.",
     [
      "ಸಾಮಿ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲೇ ಇಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: They did not scold the baby at all.",
     [
      "ಅವರು ಮಗುವನ್ನು ಗದರಿಸಲೇ ಇಲ್ಲ."
     ]
    ],
    [
     "Say politely in Kannada: You simply have to tell Tom.",
     [
      "ನೀವು ಟಾಮಿಗೆ ಹೇಳಲೇಬೇಕು."
     ]
    ],
    [
     "Say in Kannada: One of us will simply have to go.",
     [
      "ನಮ್ಮಲ್ಲಿ ಒಬ್ಬರು ಹೋಗಲೇ ಬೇಕಾಗುತ್ತದೆ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Somebody has to tell Tom",
   "lines": [
    [
     "A",
     "ನೀವು ಟಾಮಿಗೆ ಹೇಳಲೇಬೇಕು.",
     "nīvu ṭāmige hēḷalēbēku. — You simply have to tell Tom."
    ],
    [
     "B",
     "ಹೇಗೆ? ಟಾಮ್ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲೇ ಇಲ್ಲ.",
     "hēge? ṭām nanna jote mātāḍalē illa. — How? Tom never talked to me at all."
    ],
    [
     "A",
     "ನಮ್ಮಲ್ಲಿ ಒಬ್ಬರು ಹೋಗಲೇ ಬೇಕಾಗುತ್ತದೆ.",
     "nammalli obbaru hōgalē bēkāguttade. — One of us will have to go."
    ],
    [
     "B",
     "ಅದು ಪರಿಹಾರ ಇಲ್ಲವೇ ಇಲ್ಲ.",
     "adu parihāra illavē illa. — That is no solution at all."
    ],
    [
     "A",
     "ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಯೋಚನೆ ಮಾಡೋಣ.",
     "bēre rītiyalli yōcane māḍōṇa. — We'll think of another way."
    ],
    [
     "B",
     "ಸರಿ, ನಾನೇ ಹೋಗುತ್ತೇನೆ.",
     "sari, nānē hōguttēne. — All right, I will go myself."
    ]
   ],
   "qs": [
    {
     "q": "Who has to be told?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who will go in the end?",
     "a": [
      "B",
      "B will go"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ಬಳಸಲಾಗುತ್ತದೆ: describing how things are done",
  "goal": "Describe a process in neutral, impersonal Kannada.",
  "can": [
   "Describe general practice with -ಲಾಗುತ್ತದೆ",
   "Report a finished step with -ಲಾಯಿತು or -ಲಾಗಿತ್ತು",
   "Order the steps with ನಂತರ and -ಇ / -ದು forms"
  ],
  "words": [
   [
    "ಬಳಸಲಾಗುತ್ತದೆ",
    "is used",
    "v",
    "baḷasalāguttade"
   ],
   [
    "ಕರೆಯಲಾಗುತ್ತದೆ",
    "is called",
    "v",
    "kareyalāguttade"
   ],
   [
    "ಇಡಲಾಯಿತು",
    "was put",
    "v",
    "iḍalāyitu"
   ],
   [
    "ಇಡಲಾಗಿತ್ತು",
    "had been put",
    "v",
    "iḍalāgittu"
   ],
   [
    "ಸಾಮಾನ್ಯವಾಗಿ",
    "generally",
    "adv",
    "sāmānyavāgi"
   ],
   [
    "ಸಾಂಪ್ರದಾಯಿಕ",
    "traditional",
    "adj",
    "sāmpradāyika"
   ],
   [
    "ಬೇಯಿಸಲು",
    "to cook",
    "v",
    "bēyisalu"
   ],
   [
    "ಭೋಜನವನ್ನು",
    "meal, dinner (object)",
    "n",
    "bhōjanavannu"
   ],
   [
    "ಬದಲಿಸಲು",
    "to change",
    "v",
    "badalisalu"
   ],
   [
    "ಇಂದಿನ ದಿನಗಳಲ್ಲಿ",
    "nowadays",
    "phrase",
    "indina dinagaḷalli"
   ],
   [
    "ಜೋಪಾನವಾಗಿ",
    "carefully",
    "adv",
    "jōpānavāgi"
   ],
   [
    "ಮೇಲ್ಛಾವಣಿಯಿಂದ",
    "from the roof",
    "n",
    "mēlchāvaṇiyinda"
   ],
   [
    "ಸುರಿದು",
    "having poured down",
    "v",
    "suridu"
   ],
   [
    "ಶೇಖರವಾಗುತ್ತದೆ",
    "collects, accumulates",
    "v",
    "śēkharavāguttade"
   ],
   [
    "ಮಡಿಸಿದ",
    "he folded",
    "v",
    "maḍisida"
   ],
   [
    "ಕತ್ತರಿಸಿ",
    "having cut",
    "v",
    "kattarisi"
   ]
  ],
  "grammar": {
   "title": "Processes: -ಲಾಗುತ್ತದೆ, -ಲಾಯಿತು, -ಲಾಗಿತ್ತು",
   "summary": "-ಲಾಗುತ್ತದೆ says what is generally done without naming who does it: ಕಂಪ್ಯೂಟರುಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ means “computers are used”.",
   "body": [
    "You have met **-ಲಾಯಿತು** (was done). For general practice, change the end to **-ಲಾಗುತ್ತದೆ**: **ಹ್ಯಾಂಗಿಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ** (the hangi is generally used).",
    "The thing that is used keeps its object ending **-ಅನ್ನು**, unlike the subject of an English passive: **ಕಂಪ್ಯೂಟರುಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.**",
    "Compare the two past forms. **ಚೀಲವನ್ನು … ಇಡಲಾಯಿತು** reports one step (the bag was put), while **ಡಬ್ಬಗಳನ್ನು ಇಡಲಾಗಿತ್ತು** describes a state that was already there (tins had been put).",
    "When you tell the steps yourself, use ordinary verbs. Link them with **ನಂತರ** and with “having done” forms: **ನಂತರ ಅದನ್ನು ಕರವಸ್ತ್ರ ಮಡಿಚುವಂತೆ ಮಡಿಸಿದ. ಅದರ ಮೂಲೆಯನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆದ.**"
   ],
   "ex": [
    [
     "ಸಾಂಪ್ರದಾಯಿಕ ಹುರಿದ ಭೋಜನವನ್ನು ಬೇಯಿಸಲು ಹ್ಯಾಂಗಿಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.",
     "sāmpradāyika hurida bhōjanavannu bēyisalu hyāṅgiyannu sāmānyavāgi baḷasalāguttade. — The hangi is generally used to cook a traditional roast dinner."
    ],
    [
     "ಚಿತ್ರಗಳು ಮತ್ತು ವೀಡಿಯೋಗಳನ್ನು ಬದಲಿಸಲು ಇಂದಿನ ದಿನಗಳಲ್ಲಿ ಕಂಪ್ಯೂಟರುಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.",
     "citragaḷu mattu vīḍiyōgaḷannu badalisalu indina dinagaḷalli kampyūṭarugaḷannu baḷasalāguttade. — Nowadays computers are used to change pictures and videos."
    ],
    [
     "ಅನಗತ್ಯ ಭಿತ್ತಿಚಿತ್ರಗಳು ಅಥವಾ ಗೀಚುಬರಹವನ್ನು ಗ್ರಾಫಿಟಿ ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ.",
     "anagatya bhitticitragaḷu athavā gīcubarahavannu grāphiṭi endu kareyalāguttade. — Unwanted murals or scribble is known as graffiti."
    ],
    [
     "ಶಾಲೆಯ ಒಳಗೆ, ಚೀಲವನ್ನು ಜೋಪಾನವಾಗಿ ಮೇಷ್ಟ್ರ ಮೇಜಿನ ಮೇಲೆ ಇಡಲಾಯಿತು.",
     "śāleya oḷage, cīlavannu jōpānavāgi mēṣṭra mējina mēle iḍalāyitu. — Inside the school, the bag was carefully put on the teacher’s desk."
    ],
    [
     "ಅಲ್ಲಿ ಎಲ್ಲೆಡೆ ಪೇಂಟ್‌ನ ಡಬ್ಬಗಳನ್ನು ಇಡಲಾಗಿತ್ತು.",
     "alli elleḍe pēṇṭna ḍabbagaḷannu iḍalāgittu. — Tins of paint had been put everywhere there."
    ],
    [
     "ನಂತರ ಅದನ್ನು ಕರವಸ್ತ್ರ ಮಡಿಚುವಂತೆ ಮಡಿಸಿದ.",
     "nantara adannu karavastra maḍicuvante maḍisida. — Then he folded it like a handkerchief."
    ]
   ],
   "drills": [
    [
     "Complete with “are used”: ಇಂದಿನ ದಿನಗಳಲ್ಲಿ ಕಂಪ್ಯೂಟರುಗಳನ್ನು ____.",
     [
      "ಬಳಸಲಾಗುತ್ತದೆ"
     ]
    ],
    [
     "Complete with “is called”: … ಗ್ರಾಫಿಟಿ ಎಂದು ____.",
     [
      "ಕರೆಯಲಾಗುತ್ತದೆ"
     ]
    ],
    [
     "Complete with “was put” (one step): ಚೀಲವನ್ನು ಜೋಪಾನವಾಗಿ ಮೇಷ್ಟ್ರ ಮೇಜಿನ ಮೇಲೆ ____.",
     [
      "ಇಡಲಾಯಿತು"
     ]
    ],
    [
     "Complete with “had been put” (a state): ಅಲ್ಲಿ ಎಲ್ಲೆಡೆ ಪೇಂಟ್‌ನ ಡಬ್ಬಗಳನ್ನು ____.",
     [
      "ಇಡಲಾಗಿತ್ತು"
     ]
    ],
    [
     "Say in Kannada: Then he folded it like a handkerchief.",
     [
      "ನಂತರ ಅದನ್ನು ಕರವಸ್ತ್ರ ಮಡಿಚುವಂತೆ ಮಡಿಸಿದ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Saving rain water",
   "lines": [
    [
     "A",
     "ಈ ಡ್ರಮ್‌ಗಳನ್ನು ಯಾಕೆ ಇಟ್ಟಿದ್ದಾರೆ?",
     "ī ḍramgaḷannu yāke iṭṭiddāre? — Why have they put these drums here?"
    ],
    [
     "B",
     "ನನ್ನ ಮಾಮ, ಮಳೆ ನೀರನ್ನು ಸಂಗ್ರಹಿಸಲು ಕೆಲವೆಡೆ ದೊಡ್ಡ ದೊಡ್ಡ ಡ್ರಮ್‌ಗಳನ್ನು ಇಟ್ಟಿದ್ದಾರೆ.",
     "nanna māma, maḷe nīrannu saṅgrahisalu kelaveḍe doḍḍa doḍḍa ḍramgaḷannu iṭṭiddāre. — My uncle has put big drums in some places to collect rain water."
    ],
    [
     "A",
     "ನಂತರ ಏನು ಆಗುತ್ತದೆ?",
     "nantara ēnu āguttade? — What happens then?"
    ],
    [
     "B",
     "ನೀರು ಮನೆ ಮೇಲ್ಛಾವಣಿಯಿಂದ ಕೆಳಗೆ ಸುರಿದು, ಆ ಡ್ರಮ್‌ಗಳಲ್ಲಿ ಶೇಖರವಾಗುತ್ತದೆ.",
     "nīru mane mēlchāvaṇiyinda keḷage suridu, ā ḍramgaḷalli śēkharavāguttade. — The water pours down from the roof of the house and collects in those drums."
    ],
    [
     "A",
     "ಈ ನೀರನ್ನು ಎಲ್ಲಿ ಬಳಸಲಾಗುತ್ತದೆ?",
     "ī nīrannu elli baḷasalāguttade? — Where is this water used?"
    ],
    [
     "B",
     "ಸಾಮಾನ್ಯವಾಗಿ ತೋಟದಲ್ಲಿ ಬಳಸಲಾಗುತ್ತದೆ.",
     "sāmānyavāgi tōṭadalli baḷasalāguttade. — It is generally used in the garden."
    ]
   ],
   "qs": [
    {
     "q": "Who put the drums there?",
     "a": [
      "B’s uncle",
      "the uncle",
      "uncle"
     ]
    },
    {
     "q": "Where is the water used?",
     "a": [
      "in the garden",
      "the garden"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "… ಎಂದು ಕೇಳಿದಳು: reported questions, requests and intentions",
  "goal": "Report what people asked, told someone to do, or meant to do.",
  "can": [
   "Report a yes/no question: … ಖರೀದಿಸಬಹುದೆ ಎಂದು ಕೇಳಿದಳು",
   "Report an instruction: … -ಲು ಹೇಳುತ್ತಾರೆ",
   "Report an intention: ಬರೆಯಬೇಕೆಂದುಕೊಂಡಳು"
  ],
  "words": [
   [
    "ಖರೀದಿಸಬಹುದೆ",
    "may (one) buy?",
    "v",
    "kharīdisabahude"
   ],
   [
    "ಕೇಳಿದಳು",
    "she asked",
    "v",
    "kēḷidaḷu"
   ],
   [
    "ಬರೆಯಬೇಕೆಂದುಕೊಂಡಳು",
    "she thought she would write or draw",
    "v",
    "bareyabēkendukoṇḍaḷu"
   ],
   [
    "ಬರೆಯಬಾರದು",
    "must not write",
    "v",
    "bareyabāradu"
   ],
   [
    "ಗೋಡೆಯ",
    "of the wall",
    "n",
    "gōḍeya"
   ],
   [
    "ಕುಳಿತುಕೊಳ್ಳಲು",
    "to sit",
    "v",
    "kuḷitukoḷḷalu"
   ],
   [
    "ಸುಮ್ಮನೆ",
    "quietly; for no reason",
    "adv",
    "summane"
   ],
   [
    "ಯೋಚಿಸುತ್ತಾಳೆ",
    "she thinks",
    "v",
    "yōcisuttāḷe"
   ],
   [
    "ನಾಯಿಮರಿ",
    "puppy",
    "n",
    "nāyimari"
   ],
   [
    "ಅವಸರದ",
    "urgent",
    "adj",
    "avasarada"
   ],
   [
    "ವಿಷಯ",
    "matter, subject",
    "n",
    "viṣaya"
   ],
   [
    "ಮೇಷ್ಟ್ರು",
    "schoolteacher, master",
    "n",
    "mēṣṭru"
   ],
   [
    "ತರಗತಿಗೆ",
    "to class",
    "n",
    "taragatige"
   ],
   [
    "ಮನವೊಲಿಸಲು",
    "to persuade",
    "v",
    "manavolisalu"
   ],
   [
    "ಮರಳುವಂತೆ",
    "so as to return",
    "v",
    "maraḷuvante"
   ]
  ],
  "grammar": {
   "title": "Reported questions, requests and intentions",
   "summary": "ಎಂದು can follow a question as well as a statement: ನಾಯಿಮರಿಯನ್ನು ಖರೀದಿಸಬಹುದೆ ಎಂದು ಕೇಳಿದಳು means “she asked if he could buy a puppy”.",
   "body": [
    "To report a yes/no question, keep the question ending and add **ಎಂದು ಕೇಳು**: **ಅಮ್ಮು … ಒಂದು ನಾಯಿಮರಿಯನ್ನು ಖರೀದಿಸಬಹುದೆ ಎಂದು ಕೇಳಿದಳು.** Kannada has no separate word for “if” here.",
    "To report an instruction, use **-ಲು ಹೇಳು**: **ನನಗೆ ಒಂದು ಕಡೆ ಸುಮ್ಮನೆ ಕುಳಿತುಕೊಳ್ಳಲು ಹೇಳುತ್ತಾರೆ** (they tell me to sit quietly in one place). Tatoeba speakers also use **-ಉವುದಕ್ಕೆ**: **ಮೇರಿಗೆ ಮನೆಗೆ ಹೋಗುವುದಕ್ಕೆ ಹೇಳಿದನು.**",
    "A ban is quoted with **-ಬಾರದು ಎಂದು**: **ಗೋಡೆಯ ಮೇಲೆ ಬರೆಯಬಾರದು ಎಂದು ನನಗೆ ಹೇಳಿದ್ದಾರೆ.**",
    "An intention is a thought you have said to yourself. **ಬೇಕು + ಎಂದು + ಕೊಂಡಳು** melts into one word in **ಒಂದು ಉದ್ದದ ಉದ್ದದ ರೈಲನ್ನು ಬರೆಯಬೇಕೆಂದುಕೊಂಡಳು.** (She thought she would draw a long, long train.)"
   ],
   "ex": [
    [
     "ಅಮ್ಮು ಆ ಸಂಜೆ ಅಚ್ಚನನ್ನು ಒಂದು ನಾಯಿಮರಿಯನ್ನು ಖರೀದಿಸಬಹುದೆ ಎಂದು ಕೇಳಿದಳು.",
     "ammu ā sañje accanannu ondu nāyimariyannu kharīdisabahude endu kēḷidaḷu. — That evening Ammu asked Achan if he could buy a puppy."
    ],
    [
     "ಕೆಲವು ಸಲ ಅವರಿಬ್ಬರೂ ನನಗೆ ಒಂದು ಕಡೆ ಸುಮ್ಮನೆ ಕುಳಿತುಕೊಳ್ಳಲು ಹೇಳುತ್ತಾರೆ.",
     "kelavu sala avaribbarū nanage ondu kaḍe summane kuḷitukoḷḷalu hēḷuttāre. — Sometimes the two of them tell me to sit quietly in one place."
    ],
    [
     "ಆದರೆ ಗೋಡೆಯ ಮೇಲೆ ಬರೆಯಬಾರದು ಎಂದು ನನಗೆ ಹೇಳಿದ್ದಾರೆ.",
     "ādare gōḍeya mēle bareyabāradu endu nanage hēḷiddāre. — But I have been told not to write on the wall."
    ],
    [
     "ಅವಳು ಒಂದು ಉದ್ದದ ಉದ್ದದ ರೈಲನ್ನು ಬರೆಯಬೇಕೆಂದುಕೊಂಡಳು.",
     "avaḷu ondu uddada uddada railannu bareyabēkendukoṇḍaḷu. — She thought she would draw a long, long train."
    ],
    [
     "ಟಾಮ್ ಮೇರಿಗೆ ಮನೆಗೆ ಹೋಗುವುದಕ್ಕೆ ಹೇಳಿದನು.",
     "ṭām mērige manege hōguvudakke hēḷidanu. — Tom told Mary to go home."
    ],
    [
     "ಅನಯ ಕುಳಿತುಕೊಂಡು, ಪ್ರಾಣಿ ಮರಿಗಳು ಎಷ್ಟೊಂದು ಮೋಜನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತಿವೆ ಎಂದು ಯೋಚಿಸುತ್ತಾಳೆ.",
     "anaya kuḷitukoṇḍu, prāṇi marigaḷu eṣṭondu mōjannu kaḷedukoḷḷuttive endu yōcisuttāḷe. — Anaya sits down and thinks how much fun the baby animals are missing."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: But I have been told not to write on the wall.",
     [
      "ಆದರೆ ಗೋಡೆಯ ಮೇಲೆ ಬರೆಯಬಾರದು ಎಂದು ನನಗೆ ಹೇಳಿದ್ದಾರೆ."
     ]
    ],
    [
     "Say in Kannada: She thought she would draw a long, long train.",
     [
      "ಅವಳು ಒಂದು ಉದ್ದದ ಉದ್ದದ ರೈಲನ್ನು ಬರೆಯಬೇಕೆಂದುಕೊಂಡಳು."
     ]
    ],
    [
     "Say in Kannada: Tom told Mary to go home.",
     [
      "ಟಾಮ್ ಮೇರಿಗೆ ಮನೆಗೆ ಹೋಗುವುದಕ್ಕೆ ಹೇಳಿದನು.",
      "ಟಾಮ್ ಮೇರಿಗೆ ಮನೆಗೆ ಹೋಗಲು ಹೇಳಿದನು."
     ]
    ],
    [
     "Complete with “to sit”: ನನಗೆ ಒಂದು ಕಡೆ ಸುಮ್ಮನೆ ____ ಹೇಳುತ್ತಾರೆ.",
     [
      "ಕುಳಿತುಕೊಳ್ಳಲು"
     ]
    ],
    [
     "Complete with “she asked”: ಒಂದು ನಾಯಿಮರಿಯನ್ನು ಖರೀದಿಸಬಹುದೆ ಎಂದು ____.",
     [
      "ಕೇಳಿದಳು"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ammu wants a puppy",
   "lines": [
    [
     "A",
     "ಅಮ್ಮು ಏನು ಕೇಳಿದಳು?",
     "ammu ēnu kēḷidaḷu? — What did Ammu ask?"
    ],
    [
     "B",
     "ಅಮ್ಮು ಆ ಸಂಜೆ ಅಚ್ಚನನ್ನು ಒಂದು ನಾಯಿಮರಿಯನ್ನು ಖರೀದಿಸಬಹುದೆ ಎಂದು ಕೇಳಿದಳು.",
     "ammu ā sañje accanannu ondu nāyimariyannu kharīdisabahude endu kēḷidaḷu. — That evening Ammu asked Achan if he could buy a puppy."
    ],
    [
     "A",
     "ಅಚ್ಚನ್ ಏನು ಹೇಳಿದರು?",
     "accan ēnu hēḷidaru? — What did Achan say?"
    ],
    [
     "B",
     "ಸ್ವಲ್ಪ ದಿನ ಕಾಯಬೇಕು ಎಂದು ಹೇಳಿದರು.",
     "svalpa dina kāyabēku endu hēḷidaru. — He said she must wait a few days."
    ],
    [
     "A",
     "ಆಗ ಅಮ್ಮು ಏನು ಹೇಳಿದಳು?",
     "āga ammu ēnu hēḷidaḷu? — What did Ammu say then?"
    ],
    [
     "B",
     "\"ಆದರೆ ಇದು ಅವಸರದ ವಿಷಯ\" ಎಂದಳು ಅಮ್ಮು.",
     "\"ādare idu avasarada viṣaya\" endaḷu ammu. — \"But it's urgent,\" said Ammu."
    ]
   ],
   "qs": [
    {
     "q": "What did Ammu ask for?",
     "a": [
      "a puppy",
      "puppy"
     ]
    },
    {
     "q": "How did she describe the matter?",
     "a": [
      "urgent",
      "as urgent",
      "it is urgent"
     ]
    }
   ]
  },
  "text": {
   "title": "Moru goes back to school (sentences from Pratham Books stories, CC BY 4.0)",
   "kind": "Story",
   "paras": [
    [
     "ಮೋರು ಸಂಖ್ಯೆಗಳನ್ನು ಇಷ್ಟಪಟ್ಟಿದ್ದ. ಅವನಿಗೆ ದೊಡ್ಡ ಆಟದ ಮೈದಾನವೆಂದರೆ ಬಲು ಇಷ್ಟ, ಆದರೆ ತರಗತಿಗೆ ಹೋಗುವುದು ಬಲು ಕಷ್ಟ. ಮೇಷ್ಟ್ರು ಬಹಳ ಕೋಪಿಷ್ಟರಾಗಿದ್ದರು.",
     "mōru saṅkhyegaḷannu iṣṭapaṭṭidda. avanige doḍḍa āṭada maidānavendare balu iṣṭa, ādare taragatige hōguvudu balu kaṣṭa. mēṣṭru bahaḷa kōpiṣṭarāgiddaru. — Moru liked numbers. He loved the big playground, but going to class was very hard. The teacher was bad-tempered."
    ],
    [
     "ಅವನ ಸ್ಲೇಟು ತುಂಡಾಗಿತ್ತು ಮತ್ತು ಹೊಸ ಸ್ಲೇಟು ಕೊಡಿಸಲು ಅವನ ತಾಯಿಯ ಬಳಿ ಹಣ ಇರಲಿಲ್ಲ. ಆದರೆ, ಯಾರಿಂದಲೂ ಅವನು ಶಾಲೆಗೆ ಮರಳುವಂತೆ ಮನವೊಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
     "avana slēṭu tuṇḍāgittu mattu hosa slēṭu koḍisalu avana tāyiya baḷi haṇa iralilla. ādare, yārindalū avanu śālege maraḷuvante manavolisalu sādhyavāgalilla. — His slate had broken and his mother did not have the money to buy a new one. But nobody could persuade him to return to school."
    ],
    [
     "ಒಂದು ದಿನ, ಮೋರುವಿಗೆ ಒಳಗೆ ನೋಡಲು ಸಾಧ್ಯವಾಗುವಂತೆ, ಮೇಷ್ಟ್ರು ಚೀಲದ ಬಾಯಿ ತೆರೆದರು. ಅಲ್ಲಿ ಅನೇಕ ಗಾತ್ರ ಮತ್ತು ಆಕಾರದ ಬಹಳಷ್ಟು ಬಣ್ಣದ ಪುಸ್ತಕಗಳಿದ್ದವು. ಮೋರು ಮತ್ತೆ ಶಾಲೆಗೆ ಮರಳಿದ್ದ. ಎಲ್ಲದಕ್ಕಿಂತ ಮುಖ್ಯ ಸಂಗತಿಯೇನೆಂದರೆ, ಈ ಬಾರಿ ಅವನು ಕಲಿಯುವಿಕೆಯಲ್ಲಿ ಸಂತೋಷ ಕಂಡುಕೊಂಡಿದ್ದ.",
     "ondu dina, mōruvige oḷage nōḍalu sādhyavāguvante, mēṣṭru cīlada bāyi teredaru. alli anēka gātra mattu ākārada bahaḷaṣṭu baṇṇada pustakagaḷiddavu. mōru matte śālege maraḷidda. elladakkinta mukhya saṅgatiyēnendare, ī bāri avanu kaliyuvikeyalli santōṣa kaṇḍukoṇḍidda. — One day, The teacher opened the mouth of the bag so that Moru could look inside. There were many many books, colourful books of all sizes and shapes. Moru had gone back to school. Most important of all, this time he had found joy in learning."
    ]
   ],
   "qs": [
    {
     "q": "Why did Moru have no new slate?",
     "a": [
      "his mother had no money",
      "no money",
      "there was no money"
     ]
    },
    {
     "q": "What was in the teacher’s bag?",
     "a": [
      "books",
      "colourful books"
     ]
    },
    {
     "q": "What had Moru found in learning?",
     "a": [
      "joy",
      "happiness"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ಬಹುಶಃ … ನೋಡಿರಬಹುದು: working out what may have happened",
  "goal": "Make reasoned guesses about the present and the past.",
  "can": [
   "Guess about a state with ಬಹುಶಃ … ಆಗಿದೆ",
   "Guess about the past with -ಇರಬಹುದು: ನೋಡಿರಬಹುದು",
   "Weigh a likelihood with ಸಾಧ್ಯತೆ ಇದೆ"
  ],
  "words": [
   [
    "ಹಸಿವು",
    "hunger",
    "n",
    "hasivu"
   ],
   [
    "ನೆನಪಾಗಿದೆ",
    "has come to mind; is missed",
    "v",
    "nenapāgide"
   ],
   [
    "ನಾಚಿಕೆ",
    "shyness, embarrassment",
    "n",
    "nācike"
   ],
   [
    "ಅಳುತ್ತಿದೆ",
    "is crying",
    "v",
    "aḷuttide"
   ],
   [
    "ನಸುನಗುತ್ತಿದ್ದಾಳೆ",
    "she is smiling",
    "v",
    "nasunaguttiddāḷe"
   ],
   [
    "ಶಾಂತವಾಗಿ",
    "quietly, peacefully",
    "adv",
    "śāntavāgi"
   ],
   [
    "ಮಹಿಳೆ",
    "woman",
    "n",
    "mahiḷe"
   ],
   [
    "ನೋಡಿರಬಹುದು",
    "may have seen",
    "v",
    "nōḍirabahudu"
   ],
   [
    "ಆಕರ್ಷಣೆಯಾಗಿರಬಹುದು",
    "may be an attraction",
    "v",
    "ākarṣaṇeyāgirabahudu"
   ],
   [
    "ಪ್ರವಾಸಿಗರಿಗೆ",
    "for tourists",
    "n",
    "pravāsigarige"
   ],
   [
    "ಪ್ರಪಂಚದಾದ್ಯಂತ",
    "all over the world",
    "adv",
    "prapañcadādyanta"
   ],
   [
    "ಮಾರಾಟವಾಗುವ",
    "that is sold",
    "v",
    "mārāṭavāguva"
   ],
   [
    "ಅಪಾಯ",
    "danger",
    "n",
    "apāya"
   ],
   [
    "ಸಾಧ್ಯತೆ",
    "possibility, likelihood",
    "n",
    "sādhyate"
   ],
   [
    "ಅದೃಷ್ಟ",
    "luck",
    "n",
    "adr̥ṣṭa"
   ]
  ],
  "grammar": {
   "title": "Deduction: ಬಹುಶಃ, -ಇರಬಹುದು and ಸಾಧ್ಯತೆ ಇದೆ",
   "summary": "-ಇರಬಹುದು makes a guess: ಹಲವು ಬಗೆಗಳನ್ನು ನೋಡಿರಬಹುದು means “you may have seen many kinds”.",
   "body": [
    "When you see the signs of something, start with **ಬಹುಶಃ** and state your guess as a fact: **ಬಹುಶಃ ಅವಳಿಗೆ ಹಸಿವು ಆಗಿದೆ.** (Perhaps she is hungry.)",
    "For a guess about something finished, join the “having done” form to **ಇರಬಹುದು**: **ನೋಡಿ + ಇರಬಹುದು** gives **ನೋಡಿರಬಹುದು** in **ಬಹುಶಃ ನಿಮ್ಮ ಊರಿನಲ್ಲೇ ಹಲವು ಬಗೆಗಳನ್ನು ನೋಡಿರಬಹುದು.**",
    "With a noun, **ಆಗಿರಬಹುದು** means “may be”: **ಅತಿದೊಡ್ಡ ಪ್ರವಾಸಿ ಆಕರ್ಷಣೆಯಾಗಿರಬಹುದು** (it may be the biggest tourist attraction).",
    "**ಸಾಧ್ಯತೆ ಇದೆ** speaks of likelihood: **ಅಪಾಯ ಇರುವುದಕ್ಕೆ ಬಹಳ ಸಾಧ್ಯತೆ ಇದೆ.** In conversation, **ಅಂತ ಅನಿಸುತ್ತೆ** does the same work: **ನಮಗೆ ಅದೃಷ್ಟ ಸಿಕ್ಕಿತು ಅಂತ ಅನಿಸುತ್ತೆ.**"
   ],
   "ex": [
    [
     "ಬಹುಶಃ ಅವಳಿಗೆ ಹಸಿವು ಆಗಿದೆ.",
     "bahuśaḥ avaḷige hasivu āgide. — Perhaps she is hungry."
    ],
    [
     "ಬಹುಶಃ ಅವನಿಗೆ ಅಪ್ಪನ ನೆನಪಾಗಿದೆ.",
     "bahuśaḥ avanige appana nenapāgide. — Perhaps he is missing his father."
    ],
    [
     "ಕಾಫಿ ಪ್ರಪಂಚದಾದ್ಯಂತ ಅತಿ ಹೆಚ್ಚು ಮಾರಾಟವಾಗುವ ಸರಕುಗಳಲ್ಲಿ ಒಂದು, ಮತ್ತು ಬಹುಶಃ ನಿಮ್ಮ ಊರಿನಲ್ಲೇ ಹಲವು ಬಗೆಗಳನ್ನು ನೋಡಿರಬಹುದು.",
     "kāphi prapañcadādyanta ati heccu mārāṭavāguva sarakugaḷalli ondu, mattu bahuśaḥ nimma ūrinallē halavu bagegaḷannu nōḍirabahudu. — Coffee is one of the most widely sold goods in the world, and you have perhaps seen many kinds in your own town."
    ],
    [
     "ಸಫಾರಿ ಉದ್ಯಾನವು ಆಫ್ರಿಕಾದ ಅತಿದೊಡ್ಡ ಪ್ರವಾಸಿ ಆಕರ್ಷಣೆಯಾಗಿರಬಹುದು ಮತ್ತು ಅನೇಕ ಪ್ರವಾಸಿಗರಿಗೆ ಒಂದು ಪ್ರಮುಖ ತಾಣವಾಗಿದೆ.",
     "saphāri udyānavu āphrikāda atidoḍḍa pravāsi ākarṣaṇeyāgirabahudu mattu anēka pravāsigarige ondu pramukha tāṇavāgide. — The safari park may be Africa’s biggest tourist attraction and is an important destination for many tourists."
    ],
    [
     "ಅಪಾಯ ಇರುವುದಕ್ಕೆ ಬಹಳ ಸಾಧ್ಯತೆ ಇದೆ.",
     "apāya iruvudakke bahaḷa sādhyate ide. — It very likely is going to be dangerous."
    ],
    [
     "ನಮಗೆ ಅದೃಷ್ಟ ಸಿಕ್ಕಿತು ಅಂತ ಅನಿಸುತ್ತೆ.",
     "namage adr̥ṣṭa sikkitu anta anisutte. — It looks like we got lucky."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: Perhaps she is hungry.",
     [
      "ಬಹುಶಃ ಅವಳಿಗೆ ಹಸಿವು ಆಗಿದೆ."
     ]
    ],
    [
     "Say in Kannada: Perhaps he is missing his father.",
     [
      "ಬಹುಶಃ ಅವನಿಗೆ ಅಪ್ಪನ ನೆನಪಾಗಿದೆ."
     ]
    ],
    [
     "Say in Kannada: It very likely is going to be dangerous.",
     [
      "ಅಪಾಯ ಇರುವುದಕ್ಕೆ ಬಹಳ ಸಾಧ್ಯತೆ ಇದೆ."
     ]
    ],
    [
     "Say in Kannada (spoken): It looks like we got lucky.",
     [
      "ನಮಗೆ ಅದೃಷ್ಟ ಸಿಕ್ಕಿತು ಅಂತ ಅನಿಸುತ್ತೆ."
     ]
    ],
    [
     "Complete with “may have seen”: ಬಹುಶಃ ನಿಮ್ಮ ಊರಿನಲ್ಲೇ ಹಲವು ಬಗೆಗಳನ್ನು ____.",
     [
      "ನೋಡಿರಬಹುದು"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at pictures",
   "lines": [
    [
     "A",
     "ಮಗು ಏಕೆ ಅಳುತ್ತಿದೆ?",
     "magu ēke aḷuttide? — Why is the baby crying?"
    ],
    [
     "B",
     "ಬಹುಶಃ ಅವಳಿಗೆ ಹಸಿವು ಆಗಿದೆ.",
     "bahuśaḥ avaḷige hasivu āgide. — Perhaps she is hungry."
    ],
    [
     "A",
     "ಹುಡುಗ ಏಕೆ ದುಃಖದಲ್ಲಿ ಇದ್ದಾನೆ?",
     "huḍuga ēke duḥkhadalli iddāne? — Why is the boy sad?"
    ],
    [
     "B",
     "ಬಹುಶಃ ಅವನಿಗೆ ಅಪ್ಪನ ನೆನಪಾಗಿದೆ.",
     "bahuśaḥ avanige appana nenapāgide. — Perhaps he is missing his father."
    ],
    [
     "A",
     "ಮಹಿಳೆ ಏಕೆ ನಸುನಗುತ್ತಿದ್ದಾಳೆ?",
     "mahiḷe ēke nasunaguttiddāḷe? — Why is the lady smiling?"
    ],
    [
     "B",
     "ಬಹುಶಃ ಅವಳಿಗೆ ಸಂತೋಷ ಆಗಿದೆ. ಅವಳ ಮಕ್ಕಳು ಶಾಂತವಾಗಿ ಓದುತ್ತಿದ್ದಾರೆ.",
     "bahuśaḥ avaḷige santōṣa āgide. avaḷa makkaḷu śāntavāgi ōduttiddāre. — Perhaps she is happy. Her children are reading quietly."
    ],
    [
     "A",
     "ನಿಮಗೆ ಏನು ಅನ್ನಿಸುತ್ತೆ",
     "nimage ēnu annisutte — What do you think about it?"
    ],
    [
     "B",
     "ನನಗೆ ಈ ಚಿತ್ರಗಳು ತುಂಬಾ ಇಷ್ಟ.",
     "nanage ī citragaḷu tumbā iṣṭa. — I like these pictures a lot."
    ]
   ],
   "qs": [
    {
     "q": "Why may the baby be crying?",
     "a": [
      "hunger",
      "she is hungry",
      "hungry"
     ]
    },
    {
     "q": "What are the woman’s children doing?",
     "a": [
      "reading",
      "reading quietly"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a photograph of people you do not know. Say what you see and what you think has happened or may be the reason (100–130 words).",
   "sub": "Facts in plain sentences; guesses with ಬಹುಶಃ, -ಇರಬಹುದು or ಅಂತ ಅನಿಸುತ್ತೆ",
   "use": [
    "ಹಸಿವು",
    "ನೆನಪಾಗಿದೆ",
    "ಶಾಂತವಾಗಿ"
   ],
   "model": [
    "ಇದು ಒಂದು ರೈಲು ನಿಲ್ದಾಣದ ಚಿತ್ರ. ಈ ಜನರು ಯಾರು ಎಂದು ನನಗೆ ಗೊತ್ತಿಲ್ಲ. ಚಿತ್ರದ ಎಡ ಭಾಗದಲ್ಲಿ ಒಂದು ಹೆಣ್ಣು ಮಗು ಅಳುತ್ತಿದೆ. ಬಹುಶಃ ಅವಳಿಗೆ ಹಸಿವು ಆಗಿದೆ. ಅವಳ ಅಮ್ಮ ಒಂದು ಚೀಲವನ್ನು ನೋಡುತ್ತಿದ್ದಾಳೆ. ಆ ಚೀಲದ ಒಳಗೆ ಹಾಲು ಅಥವಾ ಹಣ್ಣು ಇರಬಹುದು. ಅವರ ಪಕ್ಕದಲ್ಲಿ ಒಬ್ಬ ಹುಡುಗ ಒಂಟಿಯಾಗಿ ಇದ್ದಾನೆ. ಅವನು ದುಃಖದಲ್ಲಿ ಇದ್ದಾನೆ ಅಂತ ಅನಿಸುತ್ತೆ. ಬಹುಶಃ ಅವನಿಗೆ ಅಪ್ಪನ ನೆನಪಾಗಿದೆ. ಅವನ ಕೈಯಲ್ಲಿ ಒಂದು ಪತ್ರ ಇದೆ. ಅದನ್ನು ಅವನ ಅಪ್ಪ ಬರೆದಿರಬಹುದು.\n\nಬಲ ಭಾಗದಲ್ಲಿ ಒಬ್ಬ ಮಹಿಳೆ ನಸುನಗುತ್ತಿದ್ದಾಳೆ, ಯಾಕೆಂದರೆ ಅವಳ ಮಕ್ಕಳು ಶಾಂತವಾಗಿ ಓದುತ್ತಿದ್ದಾರೆ. ಅವಳ ಹತ್ತಿರ ಮೂರು ದೊಡ್ಡ ಪೆಟ್ಟಿಗೆಗಳು ಇವೆ. ಬಹುಶಃ ಅವರು ರಜೆಯಲ್ಲಿ ಅಜ್ಜಿಯ ಮನೆಗೆ ಹೋಗುತ್ತಿರಬಹುದು. ಅವರ ಹಿಂದೆ ಒಬ್ಬ ಮನುಷ್ಯ ಓಡುತ್ತಿದ್ದಾನೆ, ಆದರೆ ಅಲ್ಲಿ ರೈಲು ಇಲ್ಲ. ಅವನ ರೈಲು ಈಗಾಗಲೇ ಹೋಗಿರಬಹುದು. ಎಲ್ಲರ ಕೈಯಲ್ಲಿ ಛತ್ರಿ ಇದೆ. ಬಹುಶಃ ಹೊರಗೆ ಮಳೆ ಬಂದಿರಬಹುದು. ಗೋಡೆಯ ಮೇಲೆ ಒಂದು ದೊಡ್ಡ ಗಡಿಯಾರ ಇದೆ; ಈಗ ಆರು ಗಂಟೆ ಆಗಿದೆ. ಹೊರಗೆ ಕತ್ತಲೆ ಇದೆ, ಆದ್ದರಿಂದ ಇದು ಸಂಜೆ ಇರಬಹುದು. ಈ ಚಿತ್ರ ತುಂಬಾ ಹಳೆಯ ಚಿತ್ರ ಅಂತ ನನಗೆ ಅನಿಸುತ್ತೆ.",
    "Pairs each observation with a guess (ಬಹುಶಃ, -ಇರಬಹುದು, ಅಂತ ಅನಿಸುತ್ತೆ) or a reason."
   ]
  }
 },
 {
  "level": "C1",
  "title": "ಆಗಿದ್ದು, ಹೊಂದಿದ್ದು: building long written sentences",
  "goal": "Join two statements about one topic into a single formal sentence.",
  "can": [
   "Link a definition to a further fact with -ಆಗಿದ್ದು",
   "Link a feature to a further fact with ಹೊಂದಿದ್ದು"
  ],
  "words": [
   [
    "ಸಂಕೇತವಾಗಿದ್ದು",
    "being a sign (and)",
    "v",
    "saṅkētavāgiddu"
   ],
   [
    "ಎಂಬರ್ಥ",
    "the meaning that",
    "n",
    "embartha"
   ],
   [
    "ಆಗಿದ್ದು",
    "being (and)",
    "v",
    "āgiddu"
   ],
   [
    "ಕನಿಷ್ಠ",
    "at least; least",
    "adv",
    "kaniṣṭha"
   ],
   [
    "ಪ್ರಮಾಣ",
    "quantity, extent",
    "n",
    "pramāṇa"
   ],
   [
    "ಏರಿಕೆಯಾಗುವ",
    "that will rise",
    "v",
    "ērikeyāguva"
   ],
   [
    "ನಿರೀಕ್ಷೆಯಿದೆ",
    "is expected",
    "v",
    "nirīkṣeyide"
   ],
   [
    "ದ್ವೀಪಸಮೂಹವಾಗಿದ್ದು",
    "being a group of islands (and)",
    "v",
    "dvīpasamūhavāgiddu"
   ],
   [
    "ವಿಸ್ತೀರ್ಣದ",
    "of (a given) area",
    "n",
    "vistīrṇada"
   ],
   [
    "ಸಾಗರದಲ್ಲಿ",
    "in the ocean",
    "n",
    "sāgaradalli"
   ],
   [
    "ಹರಡಿಕೊಂಡಿದೆ",
    "is spread out",
    "v",
    "haraḍikoṇḍide"
   ],
   [
    "ಅಗಲದ",
    "of width, wide",
    "n",
    "agalada"
   ],
   [
    "ವಿಸ್ತಾರವಾಗಿದೆ",
    "is extensive, is broad",
    "v",
    "vistāravāgide"
   ],
   [
    "ಹೊಂದಿದ್ದು",
    "having (and)",
    "v",
    "hondiddu"
   ],
   [
    "ಮೊನಚಾದ",
    "pointed",
    "adj",
    "monacāda"
   ],
   [
    "ತೀಕ್ಷ್ಣವಾದ",
    "sharp",
    "adj",
    "tīkṣṇavāda"
   ]
  ],
  "grammar": {
   "title": "Linking clauses with -ಇದ್ದು",
   "summary": "In written Kannada -ಇದ್ದು closes the first clause and lets the sentence run on: ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, … means “waving is a friendly sign, and …”.",
   "body": [
    "News and reference texts often pack two facts into one sentence. The first verb takes **-ಇದ್ದು** instead of **-ಇದೆ**, and the last verb carries the tense: **ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, “ಹಲೋ” ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ.**",
    "After a noun or number the link is **ಆಗಿದ್ದು**. **ಸಾವಿನ ಸಂಖ್ಯೆ ಕನಿಷ್ಠ 15 ಆಗಿದ್ದು, ಇದರ ಪ್ರಮಾಣ ಏರಿಕೆಯಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ** gives the figure first and the outlook second.",
    "To name a feature, use **-ಅನ್ನು ಹೊಂದಿದ್ದು** (having): **ಈ ಗಿಡಗಳು ತೀಕ್ಷ್ಣವಾದ, ಮೊನಚಾದ ಎಲೆಗಳ ತುದಿಯನ್ನು ಹೊಂದಿದ್ದು, ಸಣ್ಣ ತಾಳೆ ಮರದಂತೆ ಕಾಣುತ್ತವೆ.**",
    "When you read such a sentence, stop at **-ಇದ್ದು** and treat what comes before it as complete. **ಅದೊಂದು 15 ದ್ವೀಪಗಳ ದ್ವೀಪಸಮೂಹವಾಗಿದ್ದು** is already “It is a group of 15 islands”."
   ],
   "ex": [
    [
     "ಜಗತ್ತಿನ ಬಹಳ ಭಾಗಗಳಲ್ಲಿ, ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, \"ಹಲೋ\" ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ.",
     "jagattina bahaḷa bhāgagaḷalli, kai bīsuvudu snēhapūrvaka saṅkētavāgiddu, \"halō\" embartha nīḍuttade. — In many parts of the world, waving is a friendly sign and means “hello”."
    ],
    [
     "ಸಾವಿನ ಸಂಖ್ಯೆ ಕನಿಷ್ಠ 15 ಆಗಿದ್ದು, ಇದರ ಪ್ರಮಾಣ ಏರಿಕೆಯಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ.",
     "sāvina saṅkhye kaniṣṭha 15 āgiddu, idara pramāṇa ērikeyāguva nirīkṣeyide. — The death toll is at least 15, and the figure is expected to rise."
    ],
    [
     "ಅದೊಂದು 15 ದ್ವೀಪಗಳ ದ್ವೀಪಸಮೂಹವಾಗಿದ್ದು 2.2 ಮಿಲಿಯನ್ ಕಿಮಿ ವಿಸ್ತೀರ್ಣದ ಸಾಗರದಲ್ಲಿ ಹರಡಿಕೊಂಡಿದೆ.",
     "adondu 15 dvīpagaḷa dvīpasamūhavāgiddu 2.2 miliyan kimi vistīrṇada sāgaradalli haraḍikoṇḍide. — It is a group of 15 islands, spread over an ocean area of 2.2 million (square) km."
    ],
    [
     "ಅಮೇಜಾನ್ ಭೂಮಿಯ ಮೇಲಿನ ಅತ್ಯಂತ ಅಗಲದ ನದಿ ಕೂಡಾ ಆಗಿದ್ದು, ಕೆಲವು ಕಡೆಗಳಲ್ಲಿ ಆರು ಮೈಲಿಗಳಷ್ಟು ವಿಸ್ತಾರವಾಗಿದೆ.",
     "amējān bhūmiya mēlina atyanta agalada nadi kūḍā āgiddu, kelavu kaḍegaḷalli āru mailigaḷaṣṭu vistāravāgide. — The Amazon is also the widest river on Earth, and in some places it is six miles across."
    ],
    [
     "ಈ ಗಿಡಗಳು ತೀಕ್ಷ್ಣವಾದ, ಮೊನಚಾದ ಎಲೆಗಳ ತುದಿಯನ್ನು ಹೊಂದಿದ್ದು, ಸಣ್ಣ ತಾಳೆ ಮರದಂತೆ ಕಾಣುತ್ತವೆ.",
     "ī giḍagaḷu tīkṣṇavāda, monacāda elegaḷa tudiyannu hondiddu, saṇṇa tāḷe maradante kāṇuttave. — These plants have sharp, pointed leaf tips and look like a small palm tree."
    ]
   ],
   "drills": [
    [
     "Complete with “being a sign (and)”: ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ____, “ಹಲೋ” ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ.",
     [
      "ಸಂಕೇತವಾಗಿದ್ದು"
     ]
    ],
    [
     "Complete with “being (and)”: ಸಾವಿನ ಸಂಖ್ಯೆ ಕನಿಷ್ಠ 15 ____, ಇದರ ಪ್ರಮಾಣ ಏರಿಕೆಯಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ.",
     [
      "ಆಗಿದ್ದು"
     ]
    ],
    [
     "Complete with “having (and)”: ಈ ಗಿಡಗಳು ಮೊನಚಾದ ಎಲೆಗಳ ತುದಿಯನ್ನು ____, ಸಣ್ಣ ತಾಳೆ ಮರದಂತೆ ಕಾಣುತ್ತವೆ.",
     [
      "ಹೊಂದಿದ್ದು"
     ]
    ],
    [
     "Complete with “is expected”: ಇದರ ಪ್ರಮಾಣ ಏರಿಕೆಯಾಗುವ ____.",
     [
      "ನಿರೀಕ್ಷೆಯಿದೆ"
     ]
    ],
    [
     "Say in one formal sentence with -ಇದ್ದು: In many parts of the world, waving is a friendly sign and means “hello”.",
     [
      "ಜಗತ್ತಿನ ಬಹಳ ಭಾಗಗಳಲ್ಲಿ, ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, \"ಹಲೋ\" ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking an article",
   "lines": [
    [
     "Editor",
     "ಅಮೇಜಾನ್ ನದಿಯ ಬಗ್ಗೆ ಏನು ಬರೆದಿದ್ದೀರಿ?",
     "amējān nadiya bagge ēnu barediddīri? — What have you written about the Amazon river?"
    ],
    [
     "Writer",
     "ಅಮೇಜಾನ್ ಭೂಮಿಯ ಮೇಲಿನ ಅತ್ಯಂತ ಅಗಲದ ನದಿ ಕೂಡಾ ಆಗಿದ್ದು, ಕೆಲವು ಕಡೆಗಳಲ್ಲಿ ಆರು ಮೈಲಿಗಳಷ್ಟು ವಿಸ್ತಾರವಾಗಿದೆ.",
     "amējān bhūmiya mēlina atyanta agalada nadi kūḍā āgiddu, kelavu kaḍegaḷalli āru mailigaḷaṣṭu vistāravāgide. — The Amazon is also the widest river on Earth, and in some places it is six miles across."
    ],
    [
     "Editor",
     "ನೀರಿನ ಪ್ರಮಾಣ ಎಷ್ಟು?",
     "nīrina pramāṇa eṣṭu? — How great is the volume of water?"
    ],
    [
     "Writer",
     "ಭೂಮಿಯಲ್ಲಿನ ಎಲ್ಲಾ ನದಿಗಳಿಂದ ಸಾಗರಗಳಿಗೆ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಶೇಕಡಾ 20ರಷ್ಟು ಅಮೇಜಾನ್‍‌ನಿಂದಲೇ ಬರುತ್ತದೆ.",
     "bhūmiyallina ellā nadigaḷinda sāgaragaḷige hariyuva nīrinalli śēkaḍā 20raṣṭu amējānnindalē baruttade. — Of the water that flows to the oceans from all the rivers on Earth, 20 percent comes from the Amazon alone."
    ],
    [
     "Editor",
     "ದ್ವೀಪಗಳ ಬಗ್ಗೆ ಏನು ಬರೆದಿದ್ದೀರಿ?",
     "dvīpagaḷa bagge ēnu barediddīri? — What have you written about the islands?"
    ],
    [
     "Writer",
     "ಅದೊಂದು 15 ದ್ವೀಪಗಳ ದ್ವೀಪಸಮೂಹವಾಗಿದ್ದು 2.2 ಮಿಲಿಯನ್ ಕಿಮಿ ವಿಸ್ತೀರ್ಣದ ಸಾಗರದಲ್ಲಿ ಹರಡಿಕೊಂಡಿದೆ.",
     "adondu 15 dvīpagaḷa dvīpasamūhavāgiddu 2.2 miliyan kimi vistīrṇada sāgaradalli haraḍikoṇḍide. — It is a group of 15 islands, spread over an ocean area of 2.2 million (square) km."
    ],
    [
     "Editor",
     "ಚೆನ್ನಾಗಿದೆ. ಧನ್ಯವಾದಗಳು.",
     "cennāgide. dhanyavādagaḷu. — Good. Thank you."
    ]
   ],
   "qs": [
    {
     "q": "How wide is the Amazon in some places?",
     "a": [
      "six miles",
      "6 miles"
     ]
    },
    {
     "q": "How many islands are in the group?",
     "a": [
      "15",
      "fifteen"
     ]
    }
   ]
  },
  "text": {
   "title": "Two signs and a river (sentences from FLORES-200, CC BY-SA 4.0)",
   "kind": "Article",
   "paras": [
    [
     "ಜಗತ್ತಿನ ಬಹಳ ಭಾಗಗಳಲ್ಲಿ, ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, \"ಹಲೋ\" ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ.",
     "jagattina bahaḷa bhāgagaḷalli, kai bīsuvudu snēhapūrvaka saṅkētavāgiddu, \"halō\" embartha nīḍuttade. — In many parts of the world, waving is a friendly sign and means “hello”."
    ],
    [
     "ಅಮೇಜಾನ್ ಭೂಮಿಯ ಮೇಲಿನ ಅತ್ಯಂತ ಅಗಲದ ನದಿ ಕೂಡಾ ಆಗಿದ್ದು, ಕೆಲವು ಕಡೆಗಳಲ್ಲಿ ಆರು ಮೈಲಿಗಳಷ್ಟು ವಿಸ್ತಾರವಾಗಿದೆ. ಭೂಮಿಯಲ್ಲಿನ ಎಲ್ಲಾ ನದಿಗಳಿಂದ ಸಾಗರಗಳಿಗೆ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಶೇಕಡಾ 20ರಷ್ಟು ಅಮೇಜಾನ್‍‌ನಿಂದಲೇ ಬರುತ್ತದೆ.",
     "amējān bhūmiya mēlina atyanta agalada nadi kūḍā āgiddu, kelavu kaḍegaḷalli āru mailigaḷaṣṭu vistāravāgide. bhūmiyallina ellā nadigaḷinda sāgaragaḷige hariyuva nīrinalli śēkaḍā 20raṣṭu amējānnindalē baruttade. — The Amazon is also the widest river on Earth, and in some places it is six miles across. Of the water that flows to the oceans from all the rivers on Earth, 20 percent comes from the Amazon alone."
    ],
    [
     "ಈ ಗಿಡಗಳು ತೀಕ್ಷ್ಣವಾದ, ಮೊನಚಾದ ಎಲೆಗಳ ತುದಿಯನ್ನು ಹೊಂದಿದ್ದು, ಸಣ್ಣ ತಾಳೆ ಮರದಂತೆ ಕಾಣುತ್ತವೆ.",
     "ī giḍagaḷu tīkṣṇavāda, monacāda elegaḷa tudiyannu hondiddu, saṇṇa tāḷe maradante kāṇuttave. — These plants have sharp, pointed leaf tips and look like a small palm tree."
    ]
   ],
   "qs": [
    {
     "q": "What does waving mean in many parts of the world?",
     "a": [
      "hello"
     ]
    },
    {
     "q": "What share of river water reaching the oceans comes from the Amazon?",
     "a": [
      "20 percent",
      "20%",
      "twenty percent"
     ]
    },
    {
     "q": "What do the plants look like?",
     "a": [
      "a small palm tree",
      "small palm trees",
      "a palm tree"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ಶೇಕಡಾ, ಸುಮಾರು, ಪಟ್ಟು: describing data and trends",
  "goal": "Report figures, proportions and changes precisely.",
  "can": [
   "Give a share with ಶೇಕಡಾ … -ರಷ್ಟು",
   "Give a factor with ಪಟ್ಟು or ಎರಡರಷ್ಟು",
   "Give a limit with -ಕ್ಕಿಂತ ಹೆಚ್ಚು / ಕಡಿಮೆ"
  ],
  "words": [
   [
    "ಶೇಕಡಾ",
    "per cent",
    "n",
    "śēkaḍā"
   ],
   [
    "ಮೂವತ್ತರಷ್ಟು",
    "as much as thirty",
    "adv",
    "mūvattaraṣṭu"
   ],
   [
    "ಸುಮಾರು",
    "about, approximately",
    "adv",
    "sumāru"
   ],
   [
    "ಅಂದಾಜು",
    "approximately; estimate",
    "adv",
    "andāju"
   ],
   [
    "ಪಟ್ಟು",
    "times, -fold",
    "n",
    "paṭṭu"
   ],
   [
    "ಎರಡರಷ್ಟು",
    "twice as much",
    "adv",
    "eraḍaraṣṭu"
   ],
   [
    "ಹೆಚ್ಚಾಗಿದೆ",
    "has increased",
    "v",
    "heccāgide"
   ],
   [
    "ಕಡಿಮೆಯಾಯಿತು",
    "decreased",
    "v",
    "kaḍimeyāyitu"
   ],
   [
    "ಬೆಲೆ",
    "price",
    "n",
    "bele"
   ],
   [
    "ಆರ್ಥಿಕತೆ",
    "economy",
    "n",
    "ārthikate"
   ],
   [
    "ದಶಕಗಳಲ್ಲಿ",
    "in (so many) decades",
    "n",
    "daśakagaḷalli"
   ],
   [
    "ಇದುವರೆಗೆ",
    "until now",
    "adv",
    "iduvarege"
   ],
   [
    "ಸಾವಿರಕ್ಕಿಂತ",
    "than a thousand",
    "n",
    "sāvirakkinta"
   ],
   [
    "ಪ್ರಕರಣಗಳು",
    "cases",
    "n",
    "prakaraṇagaḷu"
   ],
   [
    "ವರದಿಯಾಗಿವೆ",
    "have been reported",
    "v",
    "varadiyāgive"
   ],
   [
    "ಪುನರ್ನಿರ್ಮಾಣ",
    "rebuilding",
    "n",
    "punarnirmāṇa"
   ]
  ],
  "grammar": {
   "title": "Data: shares, factors and limits",
   "summary": "-ಅಷ್ಟು turns a number into a measure: ಶೇಕಡಾ 20ರಷ್ಟು means “as much as 20 percent”.",
   "body": [
    "A proportion is **ಶೇಕಡಾ** + number + **-ರಷ್ಟು**. The whole comes first, with **-ಅಲ್ಲಿ**: **ಸಾಗರಗಳಿಗೆ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಶೇಕಡಾ 20ರಷ್ಟು ಅಮೇಜಾನ್‌ನಿಂದಲೇ ಬರುತ್ತದೆ.** Note that **ಶೇಕಡಾ** stands before the number.",
    "Growth by a factor uses **ಪಟ್ಟು**: **ಚೀನಾ ದೇಶದ ಆರ್ಥಿಕತೆ ಗಾತ್ರವು 90 ಪಟ್ಟು ಹೆಚ್ಚಾಗಿದೆ.** “Twice as much” can also be **ಎರಡರಷ್ಟು**, as in **ಅದಕ್ಕಿಂತ ಎರಡರಷ್ಟು ಬೆಲೆ ಆಯಿತು.**",
    "A limit uses **-ಕ್ಕಿಂತ** with **ಹೆಚ್ಚು** or **ಕಡಿಮೆ**: **ಸಾವಿರಕ್ಕಿಂತ ಕಡಿಮೆ ಪ್ರಕರಣಗಳು** (fewer than a thousand cases) and **1,000 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಚೆ ಚೀಟಿಗಳನ್ನು** (more than 1,000 stamps).",
    "**ಸುಮಾರು** and **ಅಂದಾಜು** mark a figure as approximate and stand before it: **ಸುಮಾರು ಶೇಕಡಾ ಮೂವತ್ತರಷ್ಟು** and **ಅಂದಾಜು 17 ದಿನಗಳವರೆಗೆ**."
   ],
   "ex": [
    [
     "ಭೂಮಿಯಲ್ಲಿನ ಎಲ್ಲಾ ನದಿಗಳಿಂದ ಸಾಗರಗಳಿಗೆ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಶೇಕಡಾ 20ರಷ್ಟು ಅಮೇಜಾನ್‍‌ನಿಂದಲೇ ಬರುತ್ತದೆ.",
     "bhūmiyallina ellā nadigaḷinda sāgaragaḷige hariyuva nīrinalli śēkaḍā 20raṣṭu amējānnindalē baruttade. — Of the water that flows to the oceans from all the rivers on Earth, 20 percent comes from the Amazon alone."
    ],
    [
     "ಅಂದಿನಿಂದ, ಚೀನಾ ದೇಶದ ಆರ್ಥಿಕತೆ ಗಾತ್ರವು 90 ಪಟ್ಟು ಹೆಚ್ಚಾಗಿದೆ.",
     "andininda, cīnā dēśada ārthikate gātravu 90 paṭṭu heccāgide. — Since then, the size of China’s economy has grown 90 times."
    ],
    [
     "ನಾವು ಎಷ್ಟು ನಿರೀಕ್ಷಿಸುತ್ತಾ ಇದ್ದವೋ ಅದಕ್ಕಿಂತ ಎರಡರಷ್ಟು ಬೆಲೆ ಆಯಿತು.",
     "nāvu eṣṭu nirīkṣisuttā iddavō adakkinta eraḍaraṣṭu bele āyitu. — It cost twice as much as we expected."
    ],
    [
     "ಅವರು ಸ್ವೀಡನ್ ಮತ್ತು 28 ಇತರ ದೇಶಗಳಿಗೆ 1,000 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಚೆ ಚೀಟಿಗಳನ್ನು ತಯಾರಿಸಿದರು.",
     "avaru svīḍan mattu 28 itara dēśagaḷige 1,000 kkinta heccu añce cīṭigaḷannu tayārisidaru. — He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "ಇದುವರೆಗೆ ಸಾವಿರಕ್ಕಿಂತ ಕಡಿಮೆ ಪ್ರಕರಣಗಳು ಮಾನವರಲ್ಲಿ ವರದಿಯಾಗಿವೆ, ಆದರೆ ಅವುಗಳಲ್ಲಿ ಕೆಲವು ಮಾರಣಾಂತಿಕವಾಗಿವೆ.",
     "iduvarege sāvirakkinta kaḍime prakaraṇagaḷu mānavaralli varadiyāgive, ādare avugaḷalli kelavu māraṇāntikavāgive. — So far fewer than a thousand cases have been reported in humans, but some of them have been fatal."
    ],
    [
     "1976ರ ಹೊತ್ತಿಗೆ ಮಾಚು ಪಿಚುವಿನ ಸುಮಾರು ಶೇಕಡಾ ಮೂವತ್ತರಷ್ಟು ಪುನರ್ನಿರ್ಮಾಣವಾಗಿತ್ತು ಮತ್ತು ಪುನರ್ನಿರ್ಮಾಣ ಇನ್ನೂ ಮುಂದುವರೆದಿದೆ.",
     "1976ra hottige mācu picuvina sumāru śēkaḍā mūvattaraṣṭu punarnirmāṇavāgittu mattu punarnirmāṇa innū munduvaredide. — By 1976 about thirty percent of Machu Picchu had been rebuilt, and the rebuilding still continues."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: The price decreased.",
     [
      "ಬೆಲೆ ಕಡಿಮೆಯಾಯಿತು."
     ]
    ],
    [
     "Say in Kannada: Since then, the size of China’s economy has grown 90 times.",
     [
      "ಅಂದಿನಿಂದ, ಚೀನಾ ದೇಶದ ಆರ್ಥಿಕತೆ ಗಾತ್ರವು 90 ಪಟ್ಟು ಹೆಚ್ಚಾಗಿದೆ."
     ]
    ],
    [
     "Complete with “than a thousand”: ಇದುವರೆಗೆ ____ ಕಡಿಮೆ ಪ್ರಕರಣಗಳು ಮಾನವರಲ್ಲಿ ವರದಿಯಾಗಿವೆ.",
     [
      "ಸಾವಿರಕ್ಕಿಂತ"
     ]
    ],
    [
     "Complete with “twice as much”: ನಾವು ಎಷ್ಟು ನಿರೀಕ್ಷಿಸುತ್ತಾ ಇದ್ದವೋ ಅದಕ್ಕಿಂತ ____ ಬೆಲೆ ಆಯಿತು.",
     [
      "ಎರಡರಷ್ಟು"
     ]
    ],
    [
     "Complete with “per cent”: ಮಾಚು ಪಿಚುವಿನ ಸುಮಾರು ____ ಮೂವತ್ತರಷ್ಟು ಪುನರ್ನಿರ್ಮಾಣವಾಗಿತ್ತು.",
     [
      "ಶೇಕಡಾ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading an old economic report",
   "lines": [
    [
     "A",
     "ಈ ವರದಿಯ ಪ್ರಕಾರ ಚೀನಾದ ಆರ್ಥಿಕತೆ ಎಷ್ಟು ಹೆಚ್ಚಾಗಿದೆ?",
     "ī varadiya prakāra cīnāda ārthikate eṣṭu heccāgide? — According to this report, how much has China’s economy grown?"
    ],
    [
     "B",
     "ಅಂದಿನಿಂದ, ಚೀನಾ ದೇಶದ ಆರ್ಥಿಕತೆ ಗಾತ್ರವು 90 ಪಟ್ಟು ಹೆಚ್ಚಾಗಿದೆ.",
     "andininda, cīnā dēśada ārthikate gātravu 90 paṭṭu heccāgide. — Since then, the size of China’s economy has grown 90 times."
    ],
    [
     "A",
     "ಮುಂದೆ ಏನು ಆಗಬಹುದು?",
     "munde ēnu āgabahudu? — What may happen next?"
    ],
    [
     "B",
     "ಎರಡು ದಶಕಗಳಲ್ಲಿ ಚೀನಾದ ಜಿಡಿಪಿ ಯುನೈಟೆಡ್ ಸ್ಟೇಟಿಗಿಂತ ದೊಡ್ಡದಾಗಬಹುದು.",
     "eraḍu daśakagaḷalli cīnāda jiḍipi yunaiṭeḍ sṭēṭiginta doḍḍadāgabahudu. — China's GDP could be larger than the United States within two decades."
    ],
    [
     "A",
     "ಅದು ಅಂದಾಜು ಮಾತ್ರ. ಹೊಸ ಕಛೇರಿಯ ಬೆಲೆ ಎಷ್ಟು?",
     "adu andāju mātra. hosa kachēriya bele eṣṭu? — That is only an estimate. What is the price of the new office?"
    ],
    [
     "B",
     "ನಾವು ಎಷ್ಟು ನಿರೀಕ್ಷಿಸುತ್ತಾ ಇದ್ದವೋ ಅದಕ್ಕಿಂತ ಎರಡರಷ್ಟು ಬೆಲೆ ಆಯಿತು.",
     "nāvu eṣṭu nirīkṣisuttā iddavō adakkinta eraḍaraṣṭu bele āyitu. — It cost twice as much as we expected."
    ],
    [
     "A",
     "ನಂತರ ಬೆಲೆ ಕಡಿಮೆಯಾಯಿತು ಅಲ್ಲವೇ?",
     "nantara bele kaḍimeyāyitu allavē? — The price came down afterwards, didn’t it?"
    ]
   ],
   "qs": [
    {
     "q": "By what factor did the economy grow?",
     "a": [
      "90",
      "90 times",
      "ninety times"
     ]
    },
    {
     "q": "How did the price compare with what was expected?",
     "a": [
      "twice as much",
      "double",
      "twice"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report on a village or town you know (or invent one): population, work, rainfall and prices, with figures and changes (120–150 words).",
   "sub": "One share with ಶೇಕಡಾ, one approximate figure, one change with ಪಟ್ಟು or ಕಡಿಮೆಯಾಯಿತು, and a cause",
   "use": [
    "ಸುಮಾರು",
    "ಶೇಕಡಾ",
    "ಪಟ್ಟು"
   ],
   "model": [
    "ನಮ್ಮ ಹಳ್ಳಿಯಲ್ಲಿ ಸುಮಾರು ಎರಡು ಸಾವಿರ ಜನರು ವಾಸಿಸುತ್ತಾರೆ. ಹತ್ತು ವರ್ಷಗಳ ಹಿಂದೆ ಇಲ್ಲಿ ಸುಮಾರು ಮೂರು ಸಾವಿರ ಜನರು ಇದ್ದರು. ಅಂದರೆ, ಜನಸಂಖ್ಯೆ ತುಂಬಾ ಕಡಿಮೆಯಾಗಿದೆ. ಕೆಲಸದ ಕೊರತೆ ಇದಕ್ಕೆ ಮುಖ್ಯ ಕಾರಣ. ಅನೇಕ ಯುವಕರು ಕೆಲಸ ಹುಡುಕಲು ನಗರಕ್ಕೆ ಹೋದರು.\n\nಈಗ ಹಳ್ಳಿಯಲ್ಲಿ ಇರುವ ಜನರಲ್ಲಿ ಅರ್ಧದಷ್ಟು ಜನರು ಕೃಷಿ ಮಾಡುತ್ತಾರೆ. ಶೇಕಡಾ ಮೂವತ್ತರಷ್ಟು ಜನರು ನಗರದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ; ಅವರು ಪ್ರತಿದಿನ ಬಸ್ಸಿನಲ್ಲಿ ಹೋಗಿ ಬರುತ್ತಾರೆ. ಉಳಿದ ಜನರು ಸಣ್ಣ ಅಂಗಡಿಗಳನ್ನು ನಡೆಸುತ್ತಾರೆ ಅಥವಾ ಮನೆಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ.\n\nಸಾಮಾನ್ಯವಾಗಿ ಇಲ್ಲಿ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 800 ಮಿಲಿಮೀಟರ್ ಮಳೆ ಬರುತ್ತದೆ. ಆದರೆ ಈ ವರ್ಷ ಮಳೆ ಕಡಿಮೆಯಾಯಿತು: ಕೇವಲ 500 ಮಿಲಿಮೀಟರ್ ಮಳೆ ಬಂತು. ಹಳ್ಳಿಯ ಕೆರೆಯಲ್ಲಿ ಈಗ ಸ್ವಲ್ಪ ನೀರು ಮಾತ್ರ ಇದೆ. ಹೀಗಾಗಿ ತರಕಾರಿಗಳ ಬೆಲೆ ಎರಡು ಪಟ್ಟು ಹೆಚ್ಚಾಗಿದೆ. ಕಳೆದ ವರ್ಷ ಒಂದು ಕಿಲೋ ಈರುಳ್ಳಿ ಬೆಲೆ 30 ರೂಪಾಯಿ ಇತ್ತು; ಈಗ ಅದು 60 ರೂಪಾಯಿ ಆಗಿದೆ. ಅಕ್ಕಿಯ ಬೆಲೆ ಮಾತ್ರ ಹೆಚ್ಚು ಬದಲಾಗಿಲ್ಲ.\n\nಒಟ್ಟಾರೆಯಾಗಿ, ಹಳ್ಳಿಯಲ್ಲಿ ಎರಡು ದೊಡ್ಡ ಸಮಸ್ಯೆಗಳು ಇವೆ: ನೀರು ಮತ್ತು ಕೆಲಸ. ಮುಂದಿನ ವರ್ಷ ಒಳ್ಳೆಯ ಮಳೆ ಬಂದರೆ, ಬೆಲೆಗಳು ಮತ್ತೆ ಕಡಿಮೆಯಾಗಬಹುದು. ಆದರೆ ಹೊಸ ಕೆಲಸ ಸಿಗದಿದ್ದರೆ, ಯುವಕರು ಹಳ್ಳಿಗೆ ಹಿಂತಿರುಗುವುದಿಲ್ಲ.",
    "Moves from approximate totals to a share with ಶೇಕಡಾ, then links less rain and higher prices with ಹೀಗಾಗಿ and closes with an outlook. The village and all its figures are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "ಇಂತಹ, ಅವುಗಳಲ್ಲಿ, ಇವೆರಡರ: holding a text together",
  "goal": "Refer back to earlier ideas without repeating them.",
  "can": [
   "Refer to a type with ಇಂತಹ (such)",
   "Pick out part of a group with ಅವುಗಳಲ್ಲಿ",
   "Sum up a pair with ಇವೆರಡು"
  ],
  "words": [
   [
    "ಇಂತಹ",
    "such, of this kind",
    "adj",
    "intaha"
   ],
   [
    "ಅವುಗಳಲ್ಲಿ",
    "among them",
    "n",
    "avugaḷalli"
   ],
   [
    "ಇವುಗಳಲ್ಲಿ",
    "among these",
    "n",
    "ivugaḷalli"
   ],
   [
    "ಇವೆರಡರ",
    "of these two",
    "n",
    "iveraḍara"
   ],
   [
    "ಶೈಕ್ಷಣಿಕ",
    "educational",
    "adj",
    "śaikṣaṇika"
   ],
   [
    "ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ",
    "for programmes",
    "n",
    "kāryakramagaḷige"
   ],
   [
    "ಅಂತರ್ಜಾಲ",
    "Internet",
    "n",
    "antarjāla"
   ],
   [
    "ಸಂವಹನ",
    "communication",
    "n",
    "saṁvahana"
   ],
   [
    "ಸಮೂಹ",
    "mass, group",
    "n",
    "samūha"
   ],
   [
    "ಅಂಶಗಳನ್ನು",
    "elements (object)",
    "n",
    "aṁśagaḷannu"
   ],
   [
    "ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ",
    "brings together",
    "v",
    "oṭṭugūḍisuttade"
   ],
   [
    "ಸ್ಥಳೀಯ",
    "local",
    "adj",
    "sthaḷīya"
   ],
   [
    "ನೋಂದಣಿಯನ್ನು",
    "registration (object)",
    "n",
    "nōndaṇiyannu"
   ],
   [
    "ನಿರ್ವಹಿಸುತ್ತವೆ",
    "(they) handle, manage",
    "v",
    "nirvahisuttave"
   ],
   [
    "ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ",
    "make sure (polite)",
    "v",
    "khacitapaḍisikoḷḷi"
   ],
   [
    "ಮಾರಣಾಂತಿಕವಾಗಿವೆ",
    "have been fatal",
    "v",
    "māraṇāntikavāgive"
   ]
  ],
  "grammar": {
   "title": "Cohesion: ಇಂತಹ, ಅವುಗಳಲ್ಲಿ and ಇವೆರಡು",
   "summary": "ಇಂತಹ points back to a kind of thing already mentioned: ಇಂತಹ ಕಾನೂನು means “such a law”.",
   "body": [
    "**ಇಂತಹ** (such) stands before the noun and replaces a whole description. **ಇಂತಹ ಕಾನೂನು ಇರುವ ಹಲವು ದೇಶಗಳಲ್ಲಿ** assumes that the law has just been explained.",
    "**ಅವುಗಳಲ್ಲಿ** (among them) picks out part of a group from the clause before: **ಸಾವಿರಕ್ಕಿಂತ ಕಡಿಮೆ ಪ್ರಕರಣಗಳು … ವರದಿಯಾಗಿವೆ, ಆದರೆ ಅವುಗಳಲ್ಲಿ ಕೆಲವು ಮಾರಣಾಂತಿಕವಾಗಿವೆ.** For things close at hand use **ಇವುಗಳಲ್ಲಿ**: **ಇವುಗಳಲ್ಲಿ ಎಷ್ಟು ನಿಮಗೆ ಗೊತ್ತು?**",
    "After naming two things, sum them up with **ಇವೆರಡು** (these two), which takes case endings. **ಸಮೂಹ ಸಂವಹನ ಮತ್ತು ವ್ಯಕ್ತಿಗಳ ನಡುವಿನ ಸಂವಹನ ಇವೆರಡರ ಅಂಶಗಳನ್ನು** means “elements of both mass and interpersonal communication”."
   ],
   "ex": [
    [
     "ಇಂತಹ ಕಾನೂನು ಇರುವ ಹಲವು ದೇಶಗಳಲ್ಲಿ, ಸ್ಥಳೀಯ ಹೋಟೆಲ್‌ಗಳು ನೋಂದಣಿಯನ್ನು ನಿರ್ವಹಿಸುತ್ತವೆ (ಕೇಳಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ).",
     "intaha kānūnu iruva halavu dēśagaḷalli, sthaḷīya hōṭelgaḷu nōndaṇiyannu nirvahisuttave (kēḷi khacitapaḍisikoḷḷi). — In many countries with such a law, local hotels handle the registration (ask and make sure)."
    ],
    [
     "ಸಾಮಾನ್ಯವಾಗಿ ಇಂತಹ ಶೈಕ್ಷಣಿಕ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಟ್ಯೂಷನ್ ಫೀ ಇರುತ್ತದೆ.",
     "sāmānyavāgi intaha śaikṣaṇika kāryakramagaḷige ṭyūṣan phī iruttade. — Such educational programmes usually have a tuition fee."
    ],
    [
     "ಇದುವರೆಗೆ ಸಾವಿರಕ್ಕಿಂತ ಕಡಿಮೆ ಪ್ರಕರಣಗಳು ಮಾನವರಲ್ಲಿ ವರದಿಯಾಗಿವೆ, ಆದರೆ ಅವುಗಳಲ್ಲಿ ಕೆಲವು ಮಾರಣಾಂತಿಕವಾಗಿವೆ.",
     "iduvarege sāvirakkinta kaḍime prakaraṇagaḷu mānavaralli varadiyāgive, ādare avugaḷalli kelavu māraṇāntikavāgive. — So far fewer than a thousand cases have been reported in humans, but some of them have been fatal."
    ],
    [
     "ಇವುಗಳಲ್ಲಿ ಎಷ್ಟು ನಿಮಗೆ ಗೊತ್ತು?",
     "ivugaḷalli eṣṭu nimage gottu? — How many of these do you know?"
    ],
    [
     "ಅಂತರ್ಜಾಲ, ಸಮೂಹ ಸಂವಹನ ಮತ್ತು ವ್ಯಕ್ತಿಗಳ ನಡುವಿನ ಸಂವಹನ ಇವೆರಡರ ಅಂಶಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ.",
     "antarjāla, samūha saṁvahana mattu vyaktigaḷa naḍuvina saṁvahana iveraḍara aṁśagaḷannu oṭṭugūḍisuttade. — The Internet brings together elements of both mass communication and communication between persons."
    ],
    [
     "ಅವು ರೆಕ್ಕೆಗಳನ್ನು ರಭಸವಾಗಿ ಮೇಲೆ ಕೆಳಗೆ ಬಡಿದಾಗ ಇಂತಹ ಸದ್ದು ಉಂಟಾಗುತ್ತದೆ.",
     "avu rekkegaḷannu rabhasavāgi mēle keḷage baḍidāga intaha saddu uṇṭāguttade. — Such a sound arises when they beat their wings fast up and down."
    ]
   ],
   "drills": [
    [
     "Complete with “such”: ಸಾಮಾನ್ಯವಾಗಿ ____ ಶೈಕ್ಷಣಿಕ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಟ್ಯೂಷನ್ ಫೀ ಇರುತ್ತದೆ.",
     [
      "ಇಂತಹ"
     ]
    ],
    [
     "Complete with “among them”: ಪ್ರಕರಣಗಳು ವರದಿಯಾಗಿವೆ, ಆದರೆ ____ ಕೆಲವು ಮಾರಣಾಂತಿಕವಾಗಿವೆ.",
     [
      "ಅವುಗಳಲ್ಲಿ"
     ]
    ],
    [
     "Complete with “of these two”: ಸಮೂಹ ಸಂವಹನ ಮತ್ತು ವ್ಯಕ್ತಿಗಳ ನಡುವಿನ ಸಂವಹನ ____ ಅಂಶಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ.",
     [
      "ಇವೆರಡರ"
     ]
    ],
    [
     "Say politely in Kannada: How many of these do you know?",
     [
      "ಇವುಗಳಲ್ಲಿ ಎಷ್ಟು ನಿಮಗೆ ಗೊತ್ತು?"
     ]
    ],
    [
     "Say in Kannada, with ಇಂತಹ: Such educational programmes usually have a tuition fee.",
     [
      "ಸಾಮಾನ್ಯವಾಗಿ ಇಂತಹ ಶೈಕ್ಷಣಿಕ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಟ್ಯೂಷನ್ ಫೀ ಇರುತ್ತದೆ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the information desk",
   "lines": [
    [
     "Visitor",
     "ನಾನು ಇಲ್ಲಿ ಕನ್ನಡ ಕಲಿಯಲು ಬಂದಿದ್ದೇನೆ. ಇಂತಹ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಹಣ ಬೇಕಾ?",
     "nānu illi kannaḍa kaliyalu bandiddēne. intaha kāryakramagaḷige haṇa bēkā? — I have come here to learn Kannada. Is money needed for such programmes?"
    ],
    [
     "Clerk",
     "ಹೌದು. ಸಾಮಾನ್ಯವಾಗಿ ಇಂತಹ ಶೈಕ್ಷಣಿಕ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಟ್ಯೂಷನ್ ಫೀ ಇರುತ್ತದೆ.",
     "haudu. sāmānyavāgi intaha śaikṣaṇika kāryakramagaḷige ṭyūṣan phī iruttade. — Yes. Such educational programmes usually have a tuition fee."
    ],
    [
     "Visitor",
     "ನೋಂದಣಿಯನ್ನು ಯಾರು ಮಾಡುತ್ತಾರೆ?",
     "nōndaṇiyannu yāru māḍuttāre? — Who does the registration?"
    ],
    [
     "Clerk",
     "ಇಂತಹ ಕಾನೂನು ಇರುವ ಹಲವು ದೇಶಗಳಲ್ಲಿ, ಸ್ಥಳೀಯ ಹೋಟೆಲ್‌ಗಳು ನೋಂದಣಿಯನ್ನು ನಿರ್ವಹಿಸುತ್ತವೆ (ಕೇಳಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ).",
     "intaha kānūnu iruva halavu dēśagaḷalli, sthaḷīya hōṭelgaḷu nōndaṇiyannu nirvahisuttave (kēḷi khacitapaḍisikoḷḷi). — In many countries with such a law, local hotels handle the registration (ask and make sure)."
    ],
    [
     "Visitor",
     "ಸರಿ, ಧನ್ಯವಾದಗಳು.",
     "sari, dhanyavādagaḷu. — All right, thank you."
    ],
    [
     "Clerk",
     "ಇಲ್ಲಿ ಮೂರು ಪುಸ್ತಕಗಳಿವೆ. ಅವುಗಳಲ್ಲಿ ಒಂದು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
     "illi mūru pustakagaḷive. avugaḷalli ondu nimage sahāya māḍuttade. — Here are three books. One of them will help you."
    ]
   ],
   "qs": [
    {
     "q": "Why has the visitor come?",
     "a": [
      "to learn Kannada",
      "learning Kannada"
     ]
    },
    {
     "q": "Who handles the registration in many such countries?",
     "a": [
      "local hotels",
      "hotels",
      "the hotel"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ಸಂಬಂಧಿಸಿದಂತೆ, ಕುರಿತು, ಸೇರಿದಂತೆ: professional and academic framing",
  "goal": "State what a formal text is about and what it includes.",
  "can": [
   "Frame a topic with -ಗೆ ಸಂಬಂಧಿಸಿದಂತೆ",
   "Say what a subject is about with ಕುರಿತು",
   "Include an example with ಸೇರಿದಂತೆ"
  ],
  "words": [
   [
    "ಸಂಬಂಧಿಸಿದ",
    "related to",
    "adj",
    "sambandhisida"
   ],
   [
    "ಸಂಬಂಧಿಸಿದಂತೆ",
    "with regard to",
    "adv",
    "sambandhisidante"
   ],
   [
    "ಕುರಿತು",
    "about, concerning",
    "adv",
    "kuritu"
   ],
   [
    "ಸೇರಿದಂತೆ",
    "including",
    "adv",
    "sēridante"
   ],
   [
    "ಮನೋವಿಜ್ಞಾನ",
    "psychology",
    "n",
    "manōvijñāna"
   ],
   [
    "ವಿಜ್ಞಾನಕ್ಕೆ",
    "to science",
    "n",
    "vijñānakke"
   ],
   [
    "ಸ್ವೀಕಾರಾರ್ಹವಾಗಿವೆ",
    "are acceptable",
    "v",
    "svīkārārhavāgive"
   ],
   [
    "ದೂರವಾಣಿ",
    "telephone",
    "n",
    "dūravāṇi"
   ],
   [
    "ಸೇವೆಗೆ",
    "to a service",
    "n",
    "sēvege"
   ],
   [
    "ಮಾಹಿತಿಯನ್ನು",
    "information (object)",
    "n",
    "māhitiyannu"
   ],
   [
    "ಕಾರ್ಮಿಕರು",
    "workers",
    "n",
    "kārmikaru"
   ],
   [
    "ನಿರ್ಧಾರಗಳಿಗೆ",
    "to decisions",
    "n",
    "nirdhāragaḷige"
   ],
   [
    "ಮೇಲಧಿಕಾರಿಗಳ",
    "of superiors",
    "n",
    "mēladhikārigaḷa"
   ],
   [
    "ಅನುಮೋದನೆಯನ್ನು",
    "approval (object)",
    "n",
    "anumōdaneyannu"
   ],
   [
    "ಸೂಚನೆಗಳನ್ನು",
    "instructions (object)",
    "n",
    "sūcanegaḷannu"
   ],
   [
    "ಅನುಸರಿಸುತ್ತಾರೆ",
    "(they) follow",
    "v",
    "anusarisuttāre"
   ]
  ],
  "grammar": {
   "title": "Framing a topic: ಸಂಬಂಧಿಸಿದಂತೆ, ಕುರಿತು, ಸೇರಿದಂತೆ",
   "summary": "ಸಂಬಂಧಿಸಿದಂತೆ follows a noun in -ಗೆ or -ಕ್ಕೆ: ನಿರ್ಧಾರಗಳಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ means “with regard to decisions”.",
   "body": [
    "The pair **ಸಂಬಂಧಿಸಿದ** and **ಸಂಬಂಧಿಸಿದಂತೆ** both follow a noun in the dative. The first describes a noun: **ಪ್ರಾಣಿಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಪುಸ್ತಕಗಳನ್ನು** (books related to animals).",
    "The second frames a whole statement: **ತಾವು ತೆಗೆದುಕೊಳ್ಳುವ ಯಾವುದೇ ನಿರ್ಧಾರಗಳಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ** (with regard to any decisions they take).",
    "**ಕುರಿತು** is a more formal neighbour of **ಬಗ್ಗೆ**: **ನಾವು ಅದರ ಕುರಿತು ಕೆಲಸ ಮಾಡುತ್ತಾ ಇದ್ದೇವೆ.** It also follows a verb: **ಈ ಸೇವೆಗೆ ಸಂಪರ್ಕಿಸುವ ಕುರಿತು ಹೆಚ್ಚಿನ ಮಾಹಿತಿಯನ್ನು** (more information about connecting to this service).",
    "**ಸೇರಿದಂತೆ** (including) follows the example it includes: **ಮನೋವಿಜ್ಞಾನ ಸೇರಿದಂತೆ, ವಿಜ್ಞಾನಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲಾ ವಿಷಯಗಳ** (of all matters related to science, including psychology)."
   ],
   "ex": [
    [
     "ಅವನು ಪ್ರಾಣಿಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಪುಸ್ತಕಗಳನ್ನು ಒಂದು ಕಡೆಗೆ ಇಟ್ಟ.",
     "avanu prāṇigaḷige sambandhisida pustakagaḷannu ondu kaḍege iṭṭa. — He put the books about animals to one side."
    ],
    [
     "ಕಾರ್ಮಿಕರು ತಾವು ತೆಗೆದುಕೊಳ್ಳುವ ಯಾವುದೇ ನಿರ್ಧಾರಗಳಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ತಮ್ಮ ಮೇಲಧಿಕಾರಿಗಳ ಅನುಮೋದನೆಯನ್ನು ಪಡೆಯಬೇಕು ಮತ್ತು ಅವರು ಮೇಲಧಿಕಾರಿಗಳ ಸೂಚನೆಗಳನ್ನು ಪ್ರಶ್ನಿಸದೆಯೇ ಅವುಗಳನ್ನು ಅನುಸರಿಸುತ್ತಾರೆ ಎಂಬ ನಿರೀಕ್ಷೆಯಿದೆ.",
     "kārmikaru tāvu tegedukoḷḷuva yāvudē nirdhāragaḷige sambandhisidante tamma mēladhikārigaḷa anumōdaneyannu paḍeyabēku mattu avaru mēladhikārigaḷa sūcanegaḷannu praśnisadeyē avugaḷannu anusarisuttāre emba nirīkṣeyide. — Workers must get the approval of their superiors for any decisions they take, and it is expected that they follow their superiors’ instructions without questioning them."
    ],
    [
     "ನಾವು ಅದರ ಕುರಿತು ಕೆಲಸ ಮಾಡುತ್ತಾ ಇದ್ದೇವೆ.",
     "nāvu adara kuritu kelasa māḍuttā iddēve. — We are working on it."
    ],
    [
     "ನಿಮ್ಮ ಸ್ಥಳೀಯ ದೂರವಾಣಿ ಸೇವಾ ಪೂರೈಕೆದಾರರು ಈ ಸೇವೆಗೆ ಸಂಪರ್ಕಿಸುವ ಕುರಿತು ಹೆಚ್ಚಿನ ಮಾಹಿತಿಯನ್ನು ನೀಡಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ.",
     "nimma sthaḷīya dūravāṇi sēvā pūraikedāraru ī sēvege samparkisuva kuritu heccina māhitiyannu nīḍalu sādhyavāguttade. — Your local telephone service provider will be able to give more information about connecting to this service."
    ],
    [
     "ಮನೋವಿಜ್ಞಾನ ಸೇರಿದಂತೆ, ವಿಜ್ಞಾನಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲಾ ವಿಷಯಗಳ ಬಗೆಗೆ ಅರಿಸ್ಟಾಟಲ್‌ನ ಅಭಿಪ್ರಾಯಗಳು ಸ್ವೀಕಾರಾರ್ಹವಾಗಿವೆ.",
     "manōvijñāna sēridante, vijñānakke sambandhisida ellā viṣayagaḷa bagege arisṭāṭalna abhiprāyagaḷu svīkārārhavāgive. — Aristotle’s opinions on all matters related to science, including psychology, are acceptable."
    ],
    [
     "ಇದರ ಫಲಿತಾಂಶವಾಗಿ, ಹ್ಯಾಂಪ್‌ಬ್ಯಾಕ್‌ ಚಬ್‌ ಸೇರಿದಂತೆ ಎರಡು ಮೀನು ಪ್ರಭೇದಗಳು ಅಳಿದವು ಮತ್ತು ಎರಡು ಇತರೆ ಅಳಿವಿನಂಚಿನಲ್ಲಿವೆ.",
     "idara phalitāṁśavāgi, hyāmpbyāk cab sēridante eraḍu mīnu prabhēdagaḷu aḷidavu mattu eraḍu itare aḷivinañcinallive. — As a result, two fish species, including the humpback chub, died out and two others are on the edge of extinction."
    ]
   ],
   "drills": [
    [
     "Say in Kannada, with ಕುರಿತು: We are working on it.",
     [
      "ನಾವು ಅದರ ಕುರಿತು ಕೆಲಸ ಮಾಡುತ್ತಾ ಇದ್ದೇವೆ."
     ]
    ],
    [
     "Say in Kannada: He put the books about animals to one side.",
     [
      "ಅವನು ಪ್ರಾಣಿಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಪುಸ್ತಕಗಳನ್ನು ಒಂದು ಕಡೆಗೆ ಇಟ್ಟ."
     ]
    ],
    [
     "Complete with “including”: ಮನೋವಿಜ್ಞಾನ ____, ವಿಜ್ಞಾನಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲಾ ವಿಷಯಗಳು",
     [
      "ಸೇರಿದಂತೆ"
     ]
    ],
    [
     "Complete with “with regard to”: ತಾವು ತೆಗೆದುಕೊಳ್ಳುವ ಯಾವುದೇ ನಿರ್ಧಾರಗಳಿಗೆ ____ ಮೇಲಧಿಕಾರಿಗಳ ಅನುಮೋದನೆಯನ್ನು ಪಡೆಯಬೇಕು.",
     [
      "ಸಂಬಂಧಿಸಿದಂತೆ"
     ]
    ],
    [
     "Complete with “approval”: ಮೇಲಧಿಕಾರಿಗಳ ____ ಪಡೆಯಬೇಕು.",
     [
      "ಅನುಮೋದನೆಯನ್ನು"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A question from the manager",
   "lines": [
    [
     "Manager",
     "ಹೊಸ ಸೇವೆಯ ಕುರಿತು ಏನು ಸಮಾಚಾರ?",
     "hosa sēveya kuritu ēnu samācāra? — What is the news about the new service?"
    ],
    [
     "Officer",
     "ನಾವು ಅದರ ಕುರಿತು ಕೆಲಸ ಮಾಡುತ್ತಾ ಇದ್ದೇವೆ.",
     "nāvu adara kuritu kelasa māḍuttā iddēve. — We are working on it."
    ],
    [
     "Manager",
     "ಮೇಲಧಿಕಾರಿಗಳ ಅನುಮೋದನೆ ಬೇಕು ಅಲ್ಲವೇ?",
     "mēladhikārigaḷa anumōdane bēku allavē? — The superiors’ approval is needed, isn’t it?"
    ],
    [
     "Officer",
     "ಹೌದು, ಅನುಮೋದನೆಯನ್ನು ಪಡೆಯಬೇಕು.",
     "haudu, anumōdaneyannu paḍeyabēku. — Yes, we must get approval."
    ],
    [
     "Manager",
     "ಇದಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಮಾಹಿತಿಯನ್ನು ನನಗೆ ಕೊಡಿ.",
     "idakke sambandhisida māhitiyannu nanage koḍi. — Please give me the information related to this."
    ],
    [
     "Officer",
     "ಖಂಡಿತ, ಸರ್. ನಾಳೆ ಕೊಡುತ್ತೇನೆ.",
     "khaṇḍita, sar. nāḷe koḍuttēne. — Certainly, sir. I will give it tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What is still needed?",
     "a": [
      "approval",
      "the superiors’ approval"
     ]
    },
    {
     "q": "When will the manager get the information?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ಆದಾಗ್ಯೂ, ಹೊರತಾಗಿಯೂ, ಹೊರತುಪಡಿಸಿ, ಬದಲು: formal contrast",
  "goal": "Contrast, exclude and replace ideas in formal Kannada.",
  "can": [
   "Open a contrasting sentence with ಆದಾಗ್ಯೂ",
   "Say “despite” with ಹೊರತಾಗಿಯೂ and “except” with ಹೊರತುಪಡಿಸಿ",
   "Say “instead of” with ಬದಲು"
  ],
  "words": [
   [
    "ಆದಾಗ್ಯೂ",
    "however",
    "conj",
    "ādāgyū"
   ],
   [
    "ಹೊರತಾಗಿಯೂ",
    "despite",
    "adv",
    "horatāgiyū"
   ],
   [
    "ಹೊರತುಪಡಿಸಿ",
    "except for",
    "adv",
    "horatupaḍisi"
   ],
   [
    "ಬದಲು",
    "instead of",
    "adv",
    "badalu"
   ],
   [
    "ಸಾರ್ವಜನಿಕ",
    "public",
    "adj",
    "sārvajanika"
   ],
   [
    "ಸಾರಿಗೆ",
    "transport",
    "n",
    "sārige"
   ],
   [
    "ಸೌಲಭ್ಯಗಳಲ್ಲಿ",
    "in facilities",
    "n",
    "saulabhyagaḷalli"
   ],
   [
    "ವ್ಯಾಪಕವಾಗಿ",
    "widely",
    "adv",
    "vyāpakavāgi"
   ],
   [
    "ದೂರದರ್ಶಕಗಳನ್ನು",
    "telescopes (object)",
    "n",
    "dūradarśakagaḷannu"
   ],
   [
    "ಶತಮಾನದ",
    "of the century",
    "n",
    "śatamānada"
   ],
   [
    "ನಿರ್ಮಿಸಲಾಯಿತು",
    "was built",
    "v",
    "nirmisalāyitu"
   ],
   [
    "ಸಂಪ್ರದಾಯಗಳ",
    "of traditions",
    "n",
    "sampradāyagaḷa"
   ],
   [
    "ವೈವಿಧ್ಯತೆಯ",
    "of diversity",
    "n",
    "vaividhyateya"
   ],
   [
    "ಬೇರೇನೂ",
    "anything else (with a negative)",
    "n",
    "bērēnū"
   ],
   [
    "ಲೆಕ್ಕ",
    "sum, calculation",
    "n",
    "lekka"
   ],
   [
    "ಎಣಿಸಿದ",
    "he counted",
    "v",
    "eṇisida"
   ]
  ],
  "grammar": {
   "title": "Formal contrast: however, despite, except, instead of",
   "summary": "ಆದಾಗ್ಯೂ opens a sentence that limits the one before: ಆದಾಗ್ಯೂ, … ಸ್ಪ್ಯಾನಿಷ್ ಅನ್ನು ಸಹ … ಬಳಸಲಾಗುತ್ತದೆ means “However, Spanish is also used”.",
   "body": [
    "**ಆದಾಗ್ಯೂ** is the written “however”. It starts the sentence and is followed by a comma: **ಆದಾಗ್ಯೂ, ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆ ಮತ್ತು ಇತರ ಸೌಲಭ್ಯಗಳಲ್ಲಿ ಸ್ಪ್ಯಾನಿಷ್ ಅನ್ನು ಸಹ ವ್ಯಾಪಕವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.** In speech **ಆದರೆ** is enough.",
    "**ಹೊರತಾಗಿಯೂ** means “despite” and follows an “of” form: **ಸಂಪ್ರದಾಯಗಳ ವೈವಿಧ್ಯತೆಯ ಹೊರತಾಗಿಯೂ** (despite the diversity of traditions).",
    "**ಹೊರತುಪಡಿಸಿ** looks similar but means “except”. Here it follows an object in **-ಅನ್ನು**: **ಬೆಟ್ಟದ ಸಾಲುಗಳನ್ನು ಹೊರತುಪಡಿಸಿ ಬೇರೇನೂ ಕಾಣಿಸುವುದಿಲ್ಲ** (nothing can be seen except the rows of hills).",
    "**ಬದಲು** (instead of) follows a verb in its describing form: **ಲೆಕ್ಕ ಬಿಡಿಸುವ ಬದಲು, ಮೋರು … ಇರುವೆಗಳನ್ನು ಎಣಿಸಿದ.** (Instead of doing the sums, Moru counted the ants.)"
   ],
   "ex": [
    [
     "ಆದಾಗ್ಯೂ, ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆ ಮತ್ತು ಇತರ ಸೌಲಭ್ಯಗಳಲ್ಲಿ ಸ್ಪ್ಯಾನಿಷ್ ಅನ್ನು ಸಹ ವ್ಯಾಪಕವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.",
     "ādāgyū, sārvajanika sārige mattu itara saulabhyagaḷalli spyāniṣ annu saha vyāpakavāgi baḷasalāguttade. — However, Spanish is also widely used in public transport and other facilities."
    ],
    [
     "ಆದಾಗ್ಯೂ, ಪ್ರಥಮ ಪರಿಪೂರ್ಣ ದೂರದರ್ಶಕಗಳನ್ನು 16ನೇ ಶತಮಾನದ ಕೊನೆಯಲ್ಲಿ ಯೂರೋಪ್‌ನಲ್ಲಿ ನಿರ್ಮಿಸಲಾಯಿತು.",
     "ādāgyū, prathama paripūrṇa dūradarśakagaḷannu 16nē śatamānada koneyalli yūrōpnalli nirmisalāyitu. — However, the first complete telescopes were built in Europe at the end of the 16th century."
    ],
    [
     "ಸುಮಾರು ಒಂದು ಸಾವಿರ ವರ್ಷಗಳವರೆಗೆ ಕ್ರೈಸ್ತ ಧರ್ಮವು, ಯೂರೋಪಿನ ರಾಜ್ಯಗಳನ್ನು ಅವುಗಳ ಭಾಷೆ, ಸಂಪ್ರದಾಯಗಳ ವೈವಿಧ್ಯತೆಯ ಹೊರತಾಗಿಯೂ ಹಿಡಿದಿಟ್ಟುಕೊಂಡಿತ್ತು.",
     "sumāru ondu sāvira varṣagaḷavarege kraista dharmavu, yūrōpina rājyagaḷannu avugaḷa bhāṣe, sampradāyagaḷa vaividhyateya horatāgiyū hiḍidiṭṭukoṇḍittu. — For about a thousand years Christianity had held the states of Europe together despite the variety of their languages and traditions."
    ],
    [
     "ಶುಭ್ರ, ಸುಂದರ ಆಗಸ ಮತ್ತು ಸುತ್ತಲಿನ ಬೆಟ್ಟದ ಸಾಲುಗಳನ್ನು ಹೊರತುಪಡಿಸಿ ಬೇರೇನೂ ಕಾಣಿಸುವುದಿಲ್ಲ. ಈ ಜಗತ್ತಿನ ಸ್ವಲ್ಪ ಭಾಗವನ್ನು ಗುಹೆಯ ಒಳಗಿನಿಂದ ನೋಡಬಹುದು ಅಥವಾ ಕೇಳಬಹುದು.",
     "śubhra, sundara āgasa mattu suttalina beṭṭada sālugaḷannu horatupaḍisi bērēnū kāṇisuvudilla. ī jagattina svalpa bhāgavannu guheya oḷagininda nōḍabahudu athavā kēḷabahudu. — Nothing can be seen except the clear, beautiful sky and the rows of hills around. A small part of this world can be seen or heard from inside the cave."
    ],
    [
     "ಲೆಕ್ಕ ಬಿಡಿಸುವ ಬದಲು, ಮೋರು ಗೋಡೆಯನ್ನು ಹತ್ತುತ್ತಿದ್ದ ನೂರಾರು ಇರುವೆಗಳನ್ನು ಎಣಿಸಿದ.",
     "lekka biḍisuva badalu, mōru gōḍeyannu hattuttidda nūrāru iruvegaḷannu eṇisida. — Instead of doing the sums, Moru counted the hundreds of ants climbing the wall."
    ]
   ],
   "drills": [
    [
     "Complete with “however”: ____, ಪ್ರಥಮ ಪರಿಪೂರ್ಣ ದೂರದರ್ಶಕಗಳನ್ನು 16ನೇ ಶತಮಾನದ ಕೊನೆಯಲ್ಲಿ ಯೂರೋಪ್‌ನಲ್ಲಿ ನಿರ್ಮಿಸಲಾಯಿತು.",
     [
      "ಆದಾಗ್ಯೂ"
     ]
    ],
    [
     "Complete with “despite”: ಭಾಷೆ, ಸಂಪ್ರದಾಯಗಳ ವೈವಿಧ್ಯತೆಯ ____",
     [
      "ಹೊರತಾಗಿಯೂ"
     ]
    ],
    [
     "Complete with “except for”: ಬೆಟ್ಟದ ಸಾಲುಗಳನ್ನು ____ ಬೇರೇನೂ ಕಾಣಿಸುವುದಿಲ್ಲ.",
     [
      "ಹೊರತುಪಡಿಸಿ"
     ]
    ],
    [
     "Complete with “instead of”: ಲೆಕ್ಕ ಬಿಡಿಸುವ ____, ಮೋರು ಇರುವೆಗಳನ್ನು ಎಣಿಸಿದ.",
     [
      "ಬದಲು"
     ]
    ],
    [
     "Complete with “widely”: ಸ್ಪ್ಯಾನಿಷ್ ಅನ್ನು ಸಹ ____ ಬಳಸಲಾಗುತ್ತದೆ.",
     [
      "ವ್ಯಾಪಕವಾಗಿ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a trip to Spain",
   "lines": [
    [
     "A",
     "ಅಲ್ಲಿ ಯಾವ ಭಾಷೆ ಬೇಕು? ನನಗೆ ಸ್ಪ್ಯಾನಿಷ್ ಮಾತ್ರ ಗೊತ್ತು.",
     "alli yāva bhāṣe bēku? nanage spyāniṣ mātra gottu. — Which language is needed there? I know only Spanish."
    ],
    [
     "B",
     "ಅಲ್ಲಿ ಜನರು ಕ್ಯಾಟಲನ್ ಭಾಷೆ ಮಾತನಾಡುತ್ತಾರೆ. ಆದಾಗ್ಯೂ, ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆ ಮತ್ತು ಇತರ ಸೌಲಭ್ಯಗಳಲ್ಲಿ ಸ್ಪ್ಯಾನಿಷ್ ಅನ್ನು ಸಹ ವ್ಯಾಪಕವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.",
     "alli janaru kyāṭalan bhāṣe mātanāḍuttāre. ādāgyū, sārvajanika sārige mattu itara saulabhyagaḷalli spyāniṣ annu saha vyāpakavāgi baḷasalāguttade. — People there speak Catalan. However, Spanish is also widely used in public transport and other facilities."
    ],
    [
     "A",
     "ಹಾಗಾದರೆ ನನಗೆ ಭಯವಿಲ್ಲ. ನಾವು ಯಾವಾಗ ಹೋಗೋಣ?",
     "hāgādare nanage bhayavilla. nāvu yāvāga hōgōṇa? — Then I am not afraid. When shall we go?"
    ],
    [
     "B",
     "ಸೋಮವಾರವನ್ನು ಹೊರತುಪಡಿಸಿ ಯಾವ ದಿನವೂ ಸರಿ.",
     "sōmavāravannu horatupaḍisi yāva dinavū sari. — Any day is fine except Monday."
    ],
    [
     "A",
     "ಕಾರಿನಲ್ಲಿ ಹೋಗುವ ಬದಲು ರೈಲಿನಲ್ಲಿ ಹೋಗೋಣ.",
     "kārinalli hōguva badalu railinalli hōgōṇa. — Instead of going by car, let’s go by train."
    ],
    [
     "B",
     "ಸರಿ, ಹಾಗೆಯೇ ಮಾಡೋಣ.",
     "sari, hāgeyē māḍōṇa. — All right, let’s do that."
    ]
   ],
   "qs": [
    {
     "q": "Which day does not suit B?",
     "a": [
      "Monday"
     ]
    },
    {
     "q": "How will they travel?",
     "a": [
      "by train",
      "train"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ಪರಿಣಾಮ ಬೀರು, ಗಮನ ಸೆಳೆ: fixed expressions",
  "goal": "Use the verb that Kannada pairs with a noun, and recognise two idioms.",
  "can": [
   "Use formal pairs: ಪರಿಣಾಮ ಬೀರು, ಗಮನ ಸೆಳೆ, ಭರವಸೆ ನೀಡು",
   "Send regards: ಶುಭಾಕಾಂಕ್ಷೆಗಳನ್ನು ನೀಡಿ",
   "Understand ಕಣ್ಣು ಹಾಯಿಸು and ಕಾಲಿಗೆ ಬುದ್ಧಿ ಹೇಳು"
  ],
  "words": [
   [
    "ಪರಿಣಾಮ ಬೀರುತ್ತದೆ",
    "has an effect",
    "phrase",
    "pariṇāma bīruttade"
   ],
   [
    "ಗಮನ ಸೆಳೆದಿವೆ",
    "have attracted attention",
    "phrase",
    "gamana seḷedive"
   ],
   [
    "ಗಮನ ಹರಿಸಬೇಕು",
    "must pay attention",
    "phrase",
    "gamana harisabēku"
   ],
   [
    "ಭರವಸೆ ನೀಡಿದರು",
    "gave an assurance",
    "phrase",
    "bharavase nīḍidaru"
   ],
   [
    "ಕ್ರಮ",
    "step, measure",
    "n",
    "krama"
   ],
   [
    "ಕೈಗೊಳ್ಳಲಾಗುತ್ತಿದೆ",
    "is being undertaken",
    "v",
    "kaigoḷḷalāguttide"
   ],
   [
    "ಗೌರವ ಸಲ್ಲಿಸಿದರು",
    "paid tribute",
    "phrase",
    "gaurava sallisidaru"
   ],
   [
    "ಶುಭಾಕಾಂಕ್ಷೆಗಳನ್ನು",
    "good wishes, regards (object)",
    "n",
    "śubhākāṅkṣegaḷannu"
   ],
   [
    "ನನ್ನ ಪರವಾಗಿ",
    "on my behalf",
    "phrase",
    "nanna paravāgi"
   ],
   [
    "ಕಣ್ಣು ಹಾಯಿಸಿದಳು",
    "she cast an eye over (it)",
    "phrase",
    "kaṇṇu hāyisidaḷu"
   ],
   [
    "ಕಾಲಿಗೆ ಬುದ್ಧಿ ಹೇಳಿ",
    "taking to one’s heels (idiom)",
    "phrase",
    "kālige buddhi hēḷi"
   ],
   [
    "ಸುರಕ್ಷತೆಯನ್ನು",
    "safety (object)",
    "n",
    "surakṣateyannu"
   ],
   [
    "ಕಾಪಾಡಲು",
    "to protect",
    "v",
    "kāpāḍalu"
   ],
   [
    "ನಾಗರಿಕರಿಗೆ",
    "to citizens",
    "n",
    "nāgarikarige"
   ],
   [
    "ಶಿಕ್ಷಣದ",
    "of education",
    "n",
    "śikṣaṇada"
   ],
   [
    "ವಿಶೇಷವಾಗಿ",
    "especially",
    "adv",
    "viśēṣavāgi"
   ]
  ],
  "grammar": {
   "title": "Collocations and idioms",
   "summary": "Many nouns have a fixed verb partner: ಪರಿಣಾಮ takes ಬೀರು, so ಪರಿಣಾಮ ಬೀರುತ್ತದೆ means “has an effect”.",
   "body": [
    "An effect is “cast” in Kannada, and the thing affected takes **ಮೇಲೆ**: **ನಾವು ಮಾಡುವ ಎಲ್ಲದರ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ** (it has an effect on everything we do).",
    "Attention (**ಗಮನ**) has two partners. To attract it is **ಗಮನ ಸೆಳೆ**: **ಈ ಜಾಲತಾಣಗಳು ಬಹಳ ಗಮನ ಸೆಳೆದಿವೆ.** To pay it is **ಗಮನ ಹರಿಸು**, as in **ಶೀತೋಷ್ಣದ ಬಗ್ಗೆ ಗಮನ ಹರಿಸಬೇಕು.**",
    "Officials undertake measures and give assurances: **ಕ್ರಮ ಕೈಗೊಳ್ಳಲಾಗುತ್ತಿದೆ ಎಂದು ಭರವಸೆ ನೀಡಿದರು.** Respect is “submitted”: **ಗೌರವ ಸಲ್ಲಿಸಿದರು.** In polite conversation you can “give” good wishes: **ಶುಭಾಕಾಂಕ್ಷೆಗಳನ್ನು ನೀಡಿ.**",
    "Idioms cannot be read word for word. **ಕಣ್ಣು ಹಾಯಿಸು** is “cast an eye over”. **ಕಾಲಿಗೆ ಬುದ್ಧಿ ಹೇಳು**, literally “give advice to the legs”, means “take to one’s heels”: **ಶೃಂಗೇರಿ ಶ್ರೀನಿವಾಸ ಕಾಲಿಗೆ ಬುದ್ಧಿ ಹೇಳಿ ಊರಿನೊಳಗೆ ಓಡಿಯೇ ಬಿಟ್ಟ.**"
   ],
   "ex": [
    [
     "ಸಮಯವು ನಮ್ಮ ಸುತ್ತಲೂ ಇದೆ ಮತ್ತು ನಾವು ಮಾಡುವ ಎಲ್ಲದರ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ, ಆದರೆ ಅದನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಬಹಳ ಕಷ್ಟ.",
     "samayavu namma suttalū ide mattu nāvu māḍuva elladara mēle pariṇāma bīruttade, ādare adannu arthamāḍikoḷḷuvudu bahaḷa kaṣṭa. — Time is all around us and has an effect on everything we do, but it is very hard to understand."
    ],
    [
     "ಈ ಜಾಲತಾಣ‌ಗಳು ಬಹಳ ಗಮನ ಸೆಳೆದಿವೆ, ವಿಶೇಷವಾಗಿ ಶಿಕ್ಷಣದ ವಿಷಯದಲ್ಲಿ.",
     "ī jālatāṇagaḷu bahaḷa gamana seḷedive, viśēṣavāgi śikṣaṇada viṣayadalli. — These websites have attracted much attention, especially in the matter of education."
    ],
    [
     "ಆ ಅಧಿಕಾರಿಗಳ ಜೊತೆಯಲ್ಲಿ, ಟೆಕ್ಸಾಸ್ ನಾಗರಿಕರಿಗೆ ಸಾರ್ವಜನಿಕರ ಸುರಕ್ಷತೆಯನ್ನು ಕಾಪಾಡಲು ಕ್ರಮ ಕೈಗೊಳ್ಳಲಾಗುತ್ತಿದೆ ಎಂದು ಭರವಸೆ ನೀಡಿದರು.",
     "ā adhikārigaḷa joteyalli, ṭeksās nāgarikarige sārvajanikara surakṣateyannu kāpāḍalu krama kaigoḷḷalāguttide endu bharavase nīḍidaru. — Together with those officials, he assured the citizens of Texas that steps were being taken to protect public safety."
    ],
    [
     "ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ನನ್ನ ಪರವಾಗಿ ಶುಭಾಕಾಂಕ್ಷೆಗಳನ್ನು ನೀಡಿ.",
     "nimma kuṭumbakke nanna paravāgi śubhākāṅkṣegaḷannu nīḍi. — Give my regards to your family."
    ],
    [
     "ನನ್ಹಿ ಮೇಲೆದ್ದು ಒಮ್ಮೆ ಕಣ್ಣು ಹಾಯಿಸಿದಳು.",
     "nanhi mēleddu omme kaṇṇu hāyisidaḷu. — Nanhi got up and cast an eye over it once."
    ],
    [
     "ಶೃಂಗೇರಿ ಶ್ರೀನಿವಾಸ ಕಾಲಿಗೆ ಬುದ್ಧಿ ಹೇಳಿ ಊರಿನೊಳಗೆ ಓಡಿಯೇ ಬಿಟ್ಟ.",
     "śr̥ṅgēri śrīnivāsa kālige buddhi hēḷi ūrinoḷage ōḍiyē biṭṭa. — Sringeri Srinivas took to his heels and ran right into the village."
    ]
   ],
   "drills": [
    [
     "Say politely in Kannada: Give my regards to your family.",
     [
      "ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ನನ್ನ ಪರವಾಗಿ ಶುಭಾಕಾಂಕ್ಷೆಗಳನ್ನು ನೀಡಿ."
     ]
    ],
    [
     "Say in Kannada: Nanhi got up and cast an eye over it once.",
     [
      "ನನ್ಹಿ ಮೇಲೆದ್ದು ಒಮ್ಮೆ ಕಣ್ಣು ಹಾಯಿಸಿದಳು."
     ]
    ],
    [
     "Complete with the right verb (“has an effect”): ನಾವು ಮಾಡುವ ಎಲ್ಲದರ ಮೇಲೆ ಪರಿಣಾಮ ____.",
     [
      "ಬೀರುತ್ತದೆ"
     ]
    ],
    [
     "Complete with the right verb (“have attracted”): ಈ ಜಾಲತಾಣಗಳು ಬಹಳ ಗಮನ ____.",
     [
      "ಸೆಳೆದಿವೆ"
     ]
    ],
    [
     "Complete with the right verb (“paid tribute”): ಸಹ ಕುಸ್ತಿಪಟುಗಳು ಸಹ ಲೂನಾ ಅವರಿಗೆ ಗೌರವ ____.",
     [
      "ಸಲ್ಲಿಸಿದರು"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Websites and schools",
   "lines": [
    [
     "A",
     "ಈ ಜಾಲತಾಣ‌ಗಳ ಬಗ್ಗೆ ನಿಮಗೆ ಏನು ಅನ್ನಿಸುತ್ತೆ?",
     "ī jālatāṇagaḷa bagge nimage ēnu annisutte? — What do you think about these websites?"
    ],
    [
     "B",
     "ಈ ಜಾಲತಾಣ‌ಗಳು ಬಹಳ ಗಮನ ಸೆಳೆದಿವೆ, ವಿಶೇಷವಾಗಿ ಶಿಕ್ಷಣದ ವಿಷಯದಲ್ಲಿ.",
     "ī jālatāṇagaḷu bahaḷa gamana seḷedive, viśēṣavāgi śikṣaṇada viṣayadalli. — These websites have attracted much attention, especially in the matter of education."
    ],
    [
     "A",
     "ಇದು ಮಕ್ಕಳ ಮೇಲೆ ಹೇಗೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ?",
     "idu makkaḷa mēle hēge pariṇāma bīruttade? — How does this affect children?"
    ],
    [
     "B",
     "ಮಕ್ಕಳ ಸುರಕ್ಷತೆಯನ್ನು ಕಾಪಾಡಲು ಕ್ರಮ ಕೈಗೊಳ್ಳಲಾಗುತ್ತಿದೆ ಎಂದು ಅಧಿಕಾರಿಗಳು ಭರವಸೆ ನೀಡಿದರು.",
     "makkaḷa surakṣateyannu kāpāḍalu krama kaigoḷḷalāguttide endu adhikārigaḷu bharavase nīḍidaru. — Officials gave an assurance that steps are being taken to protect children’s safety."
    ],
    [
     "A",
     "ನಾವೂ ಇದರ ಬಗ್ಗೆ ಗಮನ ಹರಿಸಬೇಕು.",
     "nāvū idara bagge gamana harisabēku. — We too must pay attention to this."
    ],
    [
     "B",
     "ಹೌದು. ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ನನ್ನ ಪರವಾಗಿ ಶುಭಾಕಾಂಕ್ಷೆಗಳನ್ನು ನೀಡಿ.",
     "haudu. nimma kuṭumbakke nanna paravāgi śubhākāṅkṣegaḷannu nīḍi. — Yes. Give my regards to your family."
    ]
   ],
   "qs": [
    {
     "q": "In what field have the websites attracted attention?",
     "a": [
      "education"
     ]
    },
    {
     "q": "What did officials promise to protect?",
     "a": [
      "children’s safety",
      "the safety of children",
      "safety"
     ]
    }
   ]
  }
 }
]);
