import { advBlock } from './_adv.js';

// Kannada B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KN = advBlock('kn', 25, [
 {
  "level": "A2",
  "title": "ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ: describing people and places",
  "goal": "Describe a place, a thing or a person with -ಆಗಿದೆ, -ಆದ and ತರಹ.",
  "can": [
   "Describe with -ಆಗಿದೆ: ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ",
   "Put a describing word before a noun with -ಆದ: ಭಯಾನಕವಾದ ದುರಂತ",
   "Compare with ತರಹ: ಹಂದಿಮನೆ ತರಹ ಇದೆ"
  ],
  "words": [
   [
    "ಹಳ್ಳಿ",
    "village, countryside",
    "n",
    "haḷḷi"
   ],
   [
    "ಶಾಂತಿಯುತವಾಗಿದೆ",
    "is peaceful",
    "phrase",
    "śāntiyutavāgide"
   ],
   [
    "ಉತ್ತಮವಾಗಿದೆ",
    "is excellent, is very good",
    "phrase",
    "uttamavāgide"
   ],
   [
    "ಕೊಠಡಿ",
    "room",
    "n",
    "koṭhaḍi"
   ],
   [
    "ಹಂದಿಮನೆ",
    "pigsty",
    "n",
    "handimane"
   ],
   [
    "ತರಹ",
    "like, similar to",
    "prep",
    "taraha"
   ],
   [
    "ಚೀಲ",
    "bag",
    "n",
    "cīla"
   ],
   [
    "ಭಾರ",
    "heavy; weight",
    "adj",
    "bhāra"
   ],
   [
    "ಅಸಡ್ಡೆ",
    "careless; carelessness",
    "adj",
    "asaḍḍe"
   ],
   [
    "ಭಯಾನಕವಾದ",
    "horrible, terrible (before a noun)",
    "adj",
    "bhayānakavāda"
   ],
   [
    "ದುರಂತ",
    "tragedy",
    "n",
    "duranta"
   ],
   [
    "ಶಾಂತಿವನ",
    "land of peace",
    "n",
    "śāntivana"
   ],
   [
    "ಗಟ್ಟಿಯಾಗಿಲ್ಲ",
    "has not become thick, has not set",
    "phrase",
    "gaṭṭiyāgilla"
   ],
   [
    "ಊರು",
    "hometown, town",
    "n",
    "ūru"
   ]
  ],
  "grammar": {
   "title": "Describing with -ಆಗಿದೆ, -ಆದ and ತರಹ",
   "summary": "Add -ಆಗಿದೆ to a describing word to say what something is like: ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ (haḷḷi śāntiyutavāgide) — the countryside is peaceful.",
   "body": [
    "Many Kannada describing words need **ಆಗಿದೆ** (āgide, literally 'has become') to work as the end of a sentence. **ಶಾಂತಿಯುತ** (peaceful) + ಆಗಿದೆ gives **ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ** (the countryside is peaceful), and **ಉತ್ತಮ** (excellent) + ಆಗಿದೆ gives **ಅವಳ ಧ್ವನಿ ಉತ್ತಮವಾಗಿದೆ** (her voice is very good). A -v- glides in after the final vowel: uttama + āgide → uttamavāgide.",
    "Before a noun the same word takes **-ಆದ** (-āda) instead: **ಇದು ಭಯಾನಕವಾದ ದುರಂತ** (this is a horrible tragedy). So **-ಆಗಿದೆ** closes the sentence, while **-ಆದ** stands in front of the noun it describes; Kannada always puts the adjective before the noun.",
    "Some short describing words need no verb at all in everyday speech: **ಈ ಚೀಲ ತುಂಬಾ ಭಾರ** (this bag is very heavy), **ಟಾಮ್ ತುಂಬಾನೇ ಅಸಡ್ಡೆ** (Tom is very careless). **ತುಂಬಾ** means 'very'; **ತುಂಬಾನೇ** adds the emphatic -ಏ: 'really very'.",
    "To say what something is like, put **ತರಹ** (taraha, like) after the noun and finish with **ಇದೆ**: **ಈ ಕೊಠಡಿ ಹಂದಿಮನೆ ತರಹ ಇದೆ** (this room looks like a pigsty). The negative of -ಆಗಿದೆ is **-ಆಗಿಲ್ಲ**: **ಮೊಸರು ಗಟ್ಟಿಯಾಗಿಲ್ಲ** (the yogurt has not set)."
   ],
   "ex": [
    [
     "ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ.",
     "haḷḷi śāntiyutavāgide. — The countryside is peaceful."
    ],
    [
     "ಅವಳ ಧ್ವನಿ ಉತ್ತಮವಾಗಿದೆ.",
     "avaḷa dhvani uttamavāgide. — Her voice is very good."
    ],
    [
     "ಇದು ಭಯಾನಕವಾದ ದುರಂತ.",
     "idu bhayānakavāda duranta. — This is a horrible tragedy."
    ],
    [
     "ಈ ಕೊಠಡಿ ಹಂದಿಮನೆ ತರಹ ಇದೆ.",
     "ī koṭhaḍi handimane taraha ide. — This room looks like a pigsty."
    ],
    [
     "ಈ ಚೀಲ ತುಂಬಾ ಭಾರ",
     "ī cīla tumbā bhāra — This bag is very heavy."
    ],
    [
     "ಮೊಸರು ಗಟ್ಟಿಯಾಗಿಲ್ಲ.",
     "mosaru gaṭṭiyāgilla. — The yogurt hasn't set."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: The countryside is peaceful.",
     [
      "ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ."
     ]
    ],
    [
     "Say in Kannada: This room looks like a pigsty.",
     [
      "ಈ ಕೊಠಡಿ ಹಂದಿಮನೆ ತರಹ ಇದೆ."
     ]
    ],
    [
     "Say in Kannada: This bag is very heavy.",
     [
      "ಈ ಚೀಲ ತುಂಬಾ ಭಾರ"
     ]
    ],
    [
     "Say in Kannada: This is a horrible tragedy.",
     [
      "ಇದು ಭಯಾನಕವಾದ ದುರಂತ."
     ]
    ],
    [
     "Say in Kannada, using ಉತ್ತಮ: Her voice is very good.",
     [
      "ಅವಳ ಧ್ವನಿ ಉತ್ತಮವಾಗಿದೆ."
     ]
    ],
    [
     "Say in Kannada: The yogurt hasn't set.",
     [
      "ಮೊಸರು ಗಟ್ಟಿಯಾಗಿಲ್ಲ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A day in the countryside",
   "lines": [
    [
     "A",
     "ಊಟ ಹೇಗಿದೆ?",
     "ūṭa hēgide? — How is the food?"
    ],
    [
     "B",
     "ಈ ಕಾಫಿ ಚೆನ್ನಾಗಿದೆ.",
     "ī kāphi cennāgide. — This coffee is good."
    ],
    [
     "A",
     "ಇವತ್ತು ವೆದರ್ ಚೆನ್ನಾಗಿದೆ",
     "ivattu vedar cennāgide — The weather is nice today."
    ],
    [
     "B",
     "ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ.",
     "haḷḷi śāntiyutavāgide. — The countryside is peaceful."
    ],
    [
     "A",
     "ಈ ಕೊಠಡಿ ಹಂದಿಮನೆ ತರಹ ಇದೆ.",
     "ī koṭhaḍi handimane taraha ide. — This room looks like a pigsty."
    ],
    [
     "B",
     "ಪರವಾಗಿಲ್ಲ.",
     "paravāgilla. — No problem."
    ],
    [
     "A",
     "ಈ ಚೀಲ ತುಂಬಾ ಭಾರ",
     "ī cīla tumbā bhāra — This bag is very heavy."
    ],
    [
     "B",
     "ಅರ್ಧ ನನಗೆ ಕೊಡು.",
     "ardha nanage koḍu. — Give me half."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about the countryside?",
     "a": [
      "It is peaceful",
      "peaceful"
     ]
    },
    {
     "q": "How does A describe the room?",
     "a": [
      "like a pigsty",
      "It looks like a pigsty"
     ]
    },
    {
     "q": "What does B offer to do with the heavy bag?",
     "a": [
      "take half",
      "carry half"
     ]
    }
   ]
  },
  "text": {
   "title": "A note from Mysore",
   "kind": "Letter",
   "paras": [
    [
     "ನನ್ನ ಊರು ಮೈಸೂರು. ಇವತ್ತು ವೆದರ್ ಚೆನ್ನಾಗಿದೆ. ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ.",
     "nanna ūru maisūru. ivattu vedar cennāgide. haḷḷi śāntiyutavāgide. — Mysore is my hometown. The weather is nice today. The countryside is peaceful."
    ],
    [
     "ಅಲ್ಲೊಂದು ಹಸು ಇದೆ. ಬೆಕ್ಕು ಇದೆ. ಈ ಕೊಠಡಿ ಹಂದಿಮನೆ ತರಹ ಇದೆ.",
     "allondu hasu ide. bekku ide. ī koṭhaḍi handimane taraha ide. — There is a cow there. There is a cat. This room looks like a pigsty."
    ],
    [
     "ಇವತ್ತು ಕೆಲಸ ತುಂಬಾ ಇದೆ. ಈ ಚೀಲ ತುಂಬಾ ಭಾರ. ಮತ್ತೆ ಸಿಗೋಣ!",
     "ivattu kelasa tumbā ide. ī cīla tumbā bhāra. matte sigōṇa! — There is a lot of work today. This bag is very heavy. See you later!"
    ]
   ],
   "qs": [
    {
     "q": "Which town is the writer's hometown?",
     "a": [
      "Mysore"
     ]
    },
    {
     "q": "What is the countryside like?",
     "a": [
      "peaceful",
      "It is peaceful"
     ]
    },
    {
     "q": "What does the writer compare the room to?",
     "a": [
      "a pigsty"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (6–8 sentences) to a friend describing your town, today's weather and your room. Use -ಆಗಿದೆ for at least two descriptions and ತರಹ for one comparison.",
   "sub": "A good answer names the place, describes it with -ಆಗಿದೆ (ಶಾಂತಿಯುತವಾಗಿದೆ, ಚೆನ್ನಾಗಿದೆ), compares one thing with ತರಹ, mentions something heavy or careless, and closes with ಮತ್ತೆ ಸಿಗೋಣ.",
   "use": [
    "ಹಳ್ಳಿ",
    "ತರಹ",
    "ಭಾರ"
   ],
   "model": [
    "ಪ್ರಿಯ ಗೆಳೆಯ, ಹೇಗಿದ್ದೀಯ? ನನ್ನ ಊರು ಮೈಸೂರು. ಇವತ್ತು ಇಲ್ಲಿ ವೆದರ್ ಚೆನ್ನಾಗಿದೆ. ನಮ್ಮ ಮನೆಯ ಹತ್ತಿರ ಒಂದು ಚಿಕ್ಕ ಹಳ್ಳಿ ಇದೆ. ಆ ಹಳ್ಳಿ ಶಾಂತಿಯುತವಾಗಿದೆ. ಆದರೆ ನನ್ನ ಕೊಠಡಿ ಹಂದಿಮನೆ ತರಹ ಇದೆ! ನೆಲದ ಮೇಲೆ ಒಂದು ಚೀಲ ಇದೆ; ಅದು ತುಂಬಾ ಭಾರ. ಮತ್ತೆ ಸಿಗೋಣ!",
    "The model moves from the town to the weather to the room, uses -ಆಗಿದೆ twice, ತರಹ once and ends with a friendly closing."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ಹೋಗಬಹುದಾ? Permission, possibility and prohibition",
  "goal": "Ask and give permission, state possibilities, forbid politely and say what you should have done.",
  "can": [
   "Ask permission with -ಬಹುದಾ? / -ಬಹುದೇ?: ಒಳಗಡೆ ಹೋಗಬಹುದಾ?",
   "Forbid politely with -ಬಾರದು: ಇಲ್ಲಿ ಈಗ ಇರಬಾರದು",
   "Say what you should have done with -ಬೇಕಾಗಿತ್ತು: ಬೇಗ ಏಳಬೇಕಾಗಿತ್ತು"
  ],
  "words": [
   [
    "ಹೋಗಬಹುದಾ",
    "may (we) go?",
    "phrase",
    "hōgabahudā"
   ],
   [
    "ಒಳಗಡೆ",
    "inside",
    "adv",
    "oḷagaḍe"
   ],
   [
    "ಇಡಬಹುದೇ",
    "may (I) put?",
    "phrase",
    "iḍabahudē"
   ],
   [
    "ಇರಬಾರದು",
    "must not be, should not be",
    "phrase",
    "irabāradu"
   ],
   [
    "ಕಂಡುಹಿಡಿಯಬಹುದು",
    "can find",
    "phrase",
    "kaṇḍuhiḍiyabahudu"
   ],
   [
    "ಸತ್ಯವನ್ನು",
    "the truth (object)",
    "n",
    "satyavannu"
   ],
   [
    "ದೊಡ್ಡದಾಗಬಹುದು",
    "could become bigger",
    "phrase",
    "doḍḍadāgabahudu"
   ],
   [
    "ಏಳಬೇಕಾಗಿತ್ತು",
    "should have got up",
    "phrase",
    "ēḷabēkāgittu"
   ],
   [
    "ಬೇಗ",
    "early, quickly",
    "adv",
    "bēga"
   ],
   [
    "ಬಿಡಬೇಡಿ",
    "don't let (polite)",
    "phrase",
    "biḍabēḍi"
   ],
   [
    "ಮಾಡಕ್ಕೆ",
    "to do (spoken)",
    "v",
    "māḍakke"
   ],
   [
    "ಹಂಗೇ",
    "just like that (spoken)",
    "adv",
    "haṅgē"
   ],
   [
    "ಬಿಡಬೇಕಾ",
    "do (you) want to leave?",
    "phrase",
    "biḍabēkā"
   ]
  ],
  "grammar": {
   "title": "Permission and possibility: -ಬಹುದು and -ಬಾರದು",
   "summary": "Add -ಬಹುದು to the infinitive stem for 'may / can': ನಾವು ಒಳಗಡೆ ಹೋಗಬಹುದಾ? (nāvu oḷagaḍe hōgabahudā?) — Can we go inside?",
   "body": [
    "**-ಬಹುದು** (-bahudu) goes on the same stem as -ಬೇಕು, which you already know: ಹೋಗ- + ಬಹುದು → **ಹೋಗಬಹುದು** (may go). To ask permission, add the question particle: spoken **-ಆ** in **ನಾವು ಒಳಗಡೆ ಹೋಗಬಹುದಾ?** (can we go inside?), or the more formal **-ಏ** in **ನಾನು ಅದನ್ನು ಇಲ್ಲಿ ಇಡಬಹುದೇ?** (may I put it here?).",
    "The same form expresses possibility, not just permission: **ನಾವು ಸತ್ಯವನ್ನು ಎಲ್ಲಿ ಕಂಡುಹಿಡಿಯಬಹುದು?** (where can we find the truth?) and, in a news sentence, **… ಚೀನಾದ ಜಿಡಿಪಿ ಯುನೈಟೆಡ್ ಸ್ಟೇಟಿಗಿಂತ ದೊಡ್ಡದಾಗಬಹುದು** (China's GDP could become larger than the United States'). -ಬಹುದು does not change for person.",
    "**-ಬಾರದು** (-bāradu) is the opposite: 'must not, should not'. **ನೀವು ಇಲ್ಲಿ ಈಗ ಇರಬಾರದು** (you shouldn't be here now) states a rule; compare the direct command with -ಬೇಡಿ that you learned at A2: **ಟೊಮನ್ನು ಅದನ್ನು ಮಾಡಕ್ಕೆ ಬಿಡಬೇಡಿ** (don't let Tom do it).",
    "**-ಬೇಕಾಗಿತ್ತು** (-bēkāgittu), the past of -ಬೇಕು, says what was needed or what you should have done: **ನಾನು ಇವತ್ತು ಬೆಳಿಗ್ಗೆ ಬೇಗ ಏಳಬೇಕಾಗಿತ್ತು** (I should have got up earlier this morning). A question with **-ಬೇಕಾ?** asks what someone wants: **ನಿಮಗೆ ಅದನ್ನು ಹಂಗೇ ಬಿಡಬೇಕಾ?** (do you want to leave it like that?)."
   ],
   "ex": [
    [
     "ನಾವು ಒಳಗಡೆ ಹೋಗಬಹುದಾ?",
     "nāvu oḷagaḍe hōgabahudā? — Can we go inside?"
    ],
    [
     "ನಾನು ಅದನ್ನು ಇಲ್ಲಿ ಇಡಬಹುದೇ?",
     "nānu adannu illi iḍabahudē? — May I put it here?"
    ],
    [
     "ನಾವು ಸತ್ಯವನ್ನು ಎಲ್ಲಿ ಕಂಡುಹಿಡಿಯಬಹುದು?",
     "nāvu satyavannu elli kaṇḍuhiḍiyabahudu? — Where can we find the truth?"
    ],
    [
     "ನೀವು ಇಲ್ಲಿ ಈಗ ಇರಬಾರದು.",
     "nīvu illi īga irabāradu. — You shouldn't be here now."
    ],
    [
     "ನಾನು ಇವತ್ತು ಬೆಳಿಗ್ಗೆ ಬೇಗ ಏಳಬೇಕಾಗಿತ್ತು.",
     "nānu ivattu beḷigge bēga ēḷabēkāgittu. — I should have got up earlier this morning."
    ],
    [
     "ಟೊಮನ್ನು ಅದನ್ನು ಮಾಡಕ್ಕೆ ಬಿಡಬೇಡಿ.",
     "ṭomannu adannu māḍakke biḍabēḍi. — Don't let Tom do it."
    ]
   ],
   "drills": [
    [
     "Say in Kannada (spoken question): Can we go inside?",
     [
      "ನಾವು ಒಳಗಡೆ ಹೋಗಬಹುದಾ?"
     ]
    ],
    [
     "Say in Kannada (formal question): May I put it here?",
     [
      "ನಾನು ಅದನ್ನು ಇಲ್ಲಿ ಇಡಬಹುದೇ?"
     ]
    ],
    [
     "Say in Kannada: You shouldn't be here now.",
     [
      "ನೀವು ಇಲ್ಲಿ ಈಗ ಇರಬಾರದು."
     ]
    ],
    [
     "Say in Kannada: Where can we find the truth?",
     [
      "ನಾವು ಸತ್ಯವನ್ನು ಎಲ್ಲಿ ಕಂಡುಹಿಡಿಯಬಹುದು?"
     ]
    ],
    [
     "Say in Kannada: I should have got up earlier this morning.",
     [
      "ನಾನು ಇವತ್ತು ಬೆಳಿಗ್ಗೆ ಬೇಗ ಏಳಬೇಕಾಗಿತ್ತು."
     ]
    ],
    [
     "Say in Kannada (polite): Don't let Tom do it.",
     [
      "ಟೊಮನ್ನು ಅದನ್ನು ಮಾಡಕ್ಕೆ ಬಿಡಬೇಡಿ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the door",
   "lines": [
    [
     "A",
     "ನಾವು ಒಳಗಡೆ ಹೋಗಬಹುದಾ?",
     "nāvu oḷagaḍe hōgabahudā? — Can we go inside?"
    ],
    [
     "B",
     "ನೀವು ಇಲ್ಲಿ ಈಗ ಇರಬಾರದು.",
     "nīvu illi īga irabāradu. — You shouldn't be here now."
    ],
    [
     "A",
     "ನಾನು ಅದನ್ನು ಇಲ್ಲಿ ಇಡಬಹುದೇ?",
     "nānu adannu illi iḍabahudē? — May I put it here?"
    ],
    [
     "B",
     "ಸರಿ.",
     "sari. — Okay."
    ],
    [
     "A",
     "ನಿಮಗೆ ಅದನ್ನು ಹಂಗೇ ಬಿಡಬೇಕಾ?",
     "nimage adannu haṅgē biḍabēkā? — Do you want to leave it like that?"
    ],
    [
     "B",
     "ಟೊಮನ್ನು ಅದನ್ನು ಮಾಡಕ್ಕೆ ಬಿಡಬೇಡಿ.",
     "ṭomannu adannu māḍakke biḍabēḍi. — Don't let Tom do it."
    ],
    [
     "A",
     "ನಾನು ಇವತ್ತು ಬೆಳಿಗ್ಗೆ ಬೇಗ ಏಳಬೇಕಾಗಿತ್ತು.",
     "nānu ivattu beḷigge bēga ēḷabēkāgittu. — I should have got up earlier this morning."
    ],
    [
     "B",
     "ಪರವಾಗಿಲ್ಲ.",
     "paravāgilla. — No problem."
    ]
   ],
   "qs": [
    {
     "q": "Is A allowed to be there now?",
     "a": [
      "No",
      "No, not now"
     ]
    },
    {
     "q": "Who should not be allowed to do it?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What should A have done this morning?",
     "a": [
      "got up earlier",
      "get up early"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Chatting casually with a friend outside a house, you ask whether the two of you can go inside.",
    "criteria": [
     "Uses the spoken question particle -ಆ",
     "Uses ಹೋಗಬಹುದಾ"
    ],
    "model": [
     "ನಾವು ಒಳಗಡೆ ಹೋಗಬಹುದಾ?",
     "Can we go inside?"
    ],
    "evidence": [
     "ನಾವು ಒಳಗಡೆ ಹೋಗಬಹುದಾ?",
     "Can we go inside?"
    ]
   },
   {
    "prompt": "In a formal setting you ask an official for permission to put an object down here.",
    "criteria": [
     "Uses the more formal question particle -ಏ",
     "Uses ಇಡಬಹುದೇ"
    ],
    "model": [
     "ನಾನು ಅದನ್ನು ಇಲ್ಲಿ ಇಡಬಹುದೇ?",
     "May I put it here?"
    ],
    "evidence": [
     "ನಾನು ಅದನ್ನು ಇಲ್ಲಿ ಇಡಬಹುದೇ?",
     "May I put it here?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "… ಎಂದು ಹೇಳಿದೆ: reporting what someone said",
  "goal": "Report statements, thoughts and news with the quotative ಎಂದು / ಅಂತ and with … ಹೇಳುವ ಪ್ರಕಾರ.",
  "can": [
   "Report a statement with … ಎಂದು ಹೇಳಿದೆ",
   "Use spoken ಅಂತ: … ಅಂತ ಗೊತ್ತೇ ಇರಲಿಲ್ಲ",
   "Cite a source with … ಹೇಳುವ ಪ್ರಕಾರ"
  ],
  "words": [
   [
    "ಅಂತ",
    "that (spoken quotative)",
    "particle",
    "anta"
   ],
   [
    "ಗೊತ್ತೇ",
    "known at all (emphatic)",
    "phrase",
    "gottē"
   ],
   [
    "ಹೇಳಿದೆ",
    "has said (neuter subject)",
    "v",
    "hēḷide"
   ],
   [
    "ಹೇಳುತ್ತದೆ",
    "says (neuter subject)",
    "v",
    "hēḷuttade"
   ],
   [
    "ಹೇಳುವ",
    "saying (before a noun)",
    "v",
    "hēḷuva"
   ],
   [
    "ಪ್ರಕಾರ",
    "according to",
    "prep",
    "prakāra"
   ],
   [
    "ತನಿಖೆ",
    "investigation",
    "n",
    "tanikhe"
   ],
   [
    "ಘಟನೆಯ",
    "of the incident",
    "n",
    "ghaṭaneya"
   ],
   [
    "ಸೂಚನೆಯಿಲ್ಲ",
    "there is no sign",
    "phrase",
    "sūcaneyilla"
   ],
   [
    "ಇರುವುದಿಲ್ಲವೆಂದು",
    "that there will not be",
    "phrase",
    "iruvudillavendu"
   ],
   [
    "ಸಲಹೆ",
    "advice, suggestion",
    "n",
    "salahe"
   ],
   [
    "ಕೇಂದ್ರವು",
    "the centre (subject)",
    "n",
    "kēndravu"
   ],
   [
    "ತಿಳಿದು",
    "having come to know",
    "v",
    "tiḷidu"
   ],
   [
    "ಕಂಪನವಾಯಿತು",
    "a tremor occurred",
    "phrase",
    "kampanavāyitu"
   ]
  ],
  "grammar": {
   "title": "Reporting speech with ಎಂದು and ಅಂತ",
   "summary": "Put the reported words first and ಎಂದು after them: … ತನಿಖೆ ನಡೆಸುತ್ತಿದೆ ಎಂದು ಹೇಳಿದೆ (… tanikhe naḍesuttide endu hēḷide) — said that it is investigating.",
   "body": [
    "English says 'X said that …'; Kannada says '… that, X said'. The reported clause comes first, then the quotative **ಎಂದು** (endu), and the verb of saying comes last, as SOV order predicts: **ಯುಎಸ್ ನೌಕಾಪಡೆಯು ಈ ಘಟನೆಯ ಬಗ್ಗೆ ತನಿಖೆ ನಡೆಸುತ್ತಿದೆ ಎಂದು ಹೇಳಿದೆ** (the US Navy said it was investigating the incident).",
    "In speech **ಅಂತ** (anta) does the same job: **ನನಗೆ ಟಾಮ್ ಫ್ರೆಂಚ್ ಮಾತಾಡುತ್ತಾನೆ ಅಂತ ಗೊತ್ತೇ ಇರಲಿಲ್ಲ** (I didn't know that Tom spoke French). The reported verb keeps the tense of the original thought — **ಮಾತಾಡುತ್ತಾನೆ**, 'speaks' — although the main verb **ಇರಲಿಲ್ಲ** is past. English shifts to 'spoke'; Kannada does not.",
    "In news writing the speaker often comes after the reported clause, just before the verb: **ಹಾಗೂ ಸುನಾಮಿಯ ಯಾವುದೇ ಸೂಚನೆಯಿಲ್ಲ ಎಂದು ಪೆಸಿಫಿಕ್ ಸುನಾಮಿ ಎಚ್ಚರಿಕಾ ಕೇಂದ್ರವು ಹೇಳಿದೆ**. With an institution as the speaker the verb is neuter: **ಹೇಳಿದೆ** (has said), **ಹೇಳುತ್ತದೆ** (says).",
    "**ಎಂದು** fuses with a final **ಇಲ್ಲ**: ಇರುವುದಿಲ್ಲ + ಎಂದು → **ಇರುವುದಿಲ್ಲವೆಂದು**, as in **ಮುಂದಿನ ವಾರದವರೆಗೂ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಸುಧಾರಣೆ ಇರುವುದಿಲ್ಲವೆಂದು ಪಿಟ್ಮನ್ ಅವರು ಸಲಹೆ ನೀಡಿದರು**. To name a source without a quotative, use **… ಹೇಳುವ ಪ್ರಕಾರ** (according to what … say): **ಪೋಲಿಸರು ಹೇಳುವ ಪ್ರಕಾರ ಶವವು ಸುಮಾರು ಒಂದು ದಿನದಿಂದ ಅಲ್ಲೇ ಇತ್ತು**."
   ],
   "ex": [
    [
     "ಯುಎಸ್ ನೌಕಾಪಡೆಯು ಈ ಘಟನೆಯ ಬಗ್ಗೆ ತನಿಖೆ ನಡೆಸುತ್ತಿದೆ ಎಂದು ಹೇಳಿದೆ.",
     "yu'es naukāpaḍeyu ī ghaṭaneya bagge tanikhe naḍesuttide endu hēḷide. — The US Navy said it was investigating the incident."
    ],
    [
     "ನನಗೆ ಟಾಮ್ ಫ್ರೆಂಚ್ ಮಾತಾಡುತ್ತಾನೆ ಅಂತ ಗೊತ್ತೇ ಇರಲಿಲ್ಲ.",
     "nanage ṭām phreñc mātāḍuttāne anta gottē iralilla. — I didn't know that Tom spoke French."
    ],
    [
     "ಇದು ನಿಮಗೆ ಕಷ್ಟವಿದೆ ಎಂದು ನನಗೆ ತಿಳಿದು ಬರುತ್ತದೆ.",
     "idu nimage kaṣṭavide endu nanage tiḷidu baruttade. — I can tell this is difficult for you."
    ],
    [
     "ಪೋಲಿಸರು ಹೇಳುವ ಪ್ರಕಾರ ಶವವು ಸುಮಾರು ಒಂದು ದಿನದಿಂದ ಅಲ್ಲೇ ಇತ್ತು.",
     "pōlisaru hēḷuva prakāra śavavu sumāru ondu dinadinda allē ittu. — According to the police, the body had been there for about a day."
    ],
    [
     "ಮುಂದಿನ ವಾರದವರೆಗೂ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಸುಧಾರಣೆ ಇರುವುದಿಲ್ಲವೆಂದು ಪಿಟ್ಮನ್ ಅವರು ಸಲಹೆ ನೀಡಿದರು.",
     "mundina vāradavaregū paristhitiyalli sudhāraṇe iruvudillavendu piṭman avaru salahe nīḍidaru. — Pittman suggested that conditions would not improve until next week."
    ]
   ],
   "drills": [
    [
     "Say in Kannada (spoken style, with ಅಂತ): I didn't know that Tom spoke French.",
     [
      "ನನಗೆ ಟಾಮ್ ಫ್ರೆಂಚ್ ಮಾತಾಡುತ್ತಾನೆ ಅಂತ ಗೊತ್ತೇ ಇರಲಿಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: The US Navy said it was investigating the incident.",
     [
      "ಯುಎಸ್ ನೌಕಾಪಡೆಯು ಈ ಘಟನೆಯ ಬಗ್ಗೆ ತನಿಖೆ ನಡೆಸುತ್ತಿದೆ ಎಂದು ಹೇಳಿದೆ."
     ]
    ],
    [
     "Say in Kannada: According to the police, the body had been there for about a day.",
     [
      "ಪೋಲಿಸರು ಹೇಳುವ ಪ್ರಕಾರ ಶವವು ಸುಮಾರು ಒಂದು ದಿನದಿಂದ ಅಲ್ಲೇ ಇತ್ತು."
     ]
    ],
    [
     "Say in Kannada: I can tell this is difficult for you.",
     [
      "ಇದು ನಿಮಗೆ ಕಷ್ಟವಿದೆ ಎಂದು ನನಗೆ ತಿಳಿದು ಬರುತ್ತದೆ."
     ]
    ],
    [
     "Say in Kannada: The Pacific Tsunami Warning Center also said there was no sign of a tsunami.",
     [
      "ಹಾಗೂ ಸುನಾಮಿಯ ಯಾವುದೇ ಸೂಚನೆಯಿಲ್ಲ ಎಂದು ಪೆಸಿಫಿಕ್ ಸುನಾಮಿ ಎಚ್ಚರಿಕಾ ಕೇಂದ್ರವು ಹೇಳಿದೆ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "News about Tom",
   "lines": [
    [
     "A",
     "ಏನು ಸಮಾಚಾರ?",
     "ēnu samācāra? — What's new?"
    ],
    [
     "B",
     "ನನಗೆ ಟಾಮ್ ಫ್ರೆಂಚ್ ಮಾತಾಡುತ್ತಾನೆ ಅಂತ ಗೊತ್ತೇ ಇರಲಿಲ್ಲ.",
     "nanage ṭām phreñc mātāḍuttāne anta gottē iralilla. — I didn't know that Tom spoke French."
    ],
    [
     "A",
     "ನಿಮಗೆ ಏನು ಅನ್ನಿಸುತ್ತೆ",
     "nimage ēnu annisutte — What do you think about it?"
    ],
    [
     "B",
     "ನನಗೆ ಗೊತ್ತಿಲ್ಲ.",
     "nanage gottilla. — I don't know."
    ],
    [
     "A",
     "ಇದು ನಿಮಗೆ ಕಷ್ಟವಿದೆ ಎಂದು ನನಗೆ ತಿಳಿದು ಬರುತ್ತದೆ.",
     "idu nimage kaṣṭavide endu nanage tiḷidu baruttade. — I can tell this is difficult for you."
    ],
    [
     "B",
     "ಪರವಾಗಿಲ್ಲ.",
     "paravāgilla. — No problem."
    ],
    [
     "A",
     "ನೀವು ಟಾಮಿಗೆ ಹೇಳಲೇಬೇಕು.",
     "nīvu ṭāmige hēḷalēbēku. — You have to tell Tom."
    ],
    [
     "B",
     "ಸರಿ.",
     "sari. — Okay."
    ]
   ],
   "qs": [
    {
     "q": "What did B not know?",
     "a": [
      "that Tom spoke French",
      "Tom speaks French"
     ]
    },
    {
     "q": "What does A say B has to do?",
     "a": [
      "tell Tom",
      "talk to Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "News in brief",
   "kind": "Article",
   "paras": [
    [
     "ಸ್ಥಳೀಯ ಸಮಯ ಬೆಳಿಗ್ಗೆ 07:19 ಕ್ಕೆ (09:19 p.m. GMT ಶುಕ್ರವಾರ) ಮರಿಯಾನದಲ್ಲಿ ಭೂ ಕಂಪನವಾಯಿತು. ಹಾಗೂ ಸುನಾಮಿಯ ಯಾವುದೇ ಸೂಚನೆಯಿಲ್ಲ ಎಂದು ಪೆಸಿಫಿಕ್ ಸುನಾಮಿ ಎಚ್ಚರಿಕಾ ಕೇಂದ್ರವು ಹೇಳಿದೆ.",
     "sthaḷīya samaya beḷigge 07:19 kke (09:19 p.m. GMT śukravāra) mariyānadalli bhū kampanavāyitu. hāgū sunāmiya yāvudē sūcaneyilla endu pesiphik sunāmi eccarikā kēndravu hēḷide. — The earthquake struck Mariana at 07:19 a.m. local time (09:19 p.m. GMT Friday). The Pacific Tsunami Warning Center also said there was no sign of a tsunami."
    ],
    [
     "ಈ ಸಮಯದಲ್ಲಿ ಜೆರ್ರಿ ಚಂಡಮಾರುತದಿಂದ ಭೂಮಿಗೆ ಯಾವುದೇ ಆತಂಕವಿಲ್ಲ ಎಂದು ರಾಷ್ಟ್ರೀಯ ಚಂಡಮಾರುತ ಕೇಂದ್ರ (NHC) ಹೇಳುತ್ತದೆ. ಮುಂದಿನ ವಾರದವರೆಗೂ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಸುಧಾರಣೆ ಇರುವುದಿಲ್ಲವೆಂದು ಪಿಟ್ಮನ್ ಅವರು ಸಲಹೆ ನೀಡಿದರು.",
     "ī samayadalli jerri caṇḍamārutadinda bhūmige yāvudē ātaṅkavilla endu rāṣṭrīya caṇḍamāruta kēndra (NHC) hēḷuttade. mundina vāradavaregū paristhitiyalli sudhāraṇe iruvudillavendu piṭman avaru salahe nīḍidaru. — The National Hurricane Center (NHC) says that at this point Hurricane Jerry poses no threat to land. Pittman suggested that conditions would not improve until next week."
    ],
    [
     "ಯುಎಸ್ ನೌಕಾಪಡೆಯು ಈ ಘಟನೆಯ ಬಗ್ಗೆ ತನಿಖೆ ನಡೆಸುತ್ತಿದೆ ಎಂದು ಹೇಳಿದೆ. ತನಿಖೆ ನಡೆಸಲು ಒಂದು ವಿಚಾರಣೆಯನ್ನು ಆರಂಭಿಸಲಾಯಿತು.",
     "yu'es naukāpaḍeyu ī ghaṭaneya bagge tanikhe naḍesuttide endu hēḷide. tanikhe naḍesalu ondu vicāraṇeyannu ārambhisalāyitu. — The US Navy said it was investigating the incident. An inquiry was set up to investigate."
    ]
   ],
   "qs": [
    {
     "q": "What did the Pacific Tsunami Warning Center say?",
     "a": [
      "There was no sign of a tsunami",
      "no tsunami"
     ]
    },
    {
     "q": "According to the NHC, is Hurricane Jerry a threat to land?",
     "a": [
      "No",
      "no threat at this point"
     ]
    },
    {
     "q": "Who said it was investigating the incident?",
     "a": [
      "The US Navy",
      "the Navy"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ಬಂದಾಗ, ಹೋಗುವಾಗ, ಆಮೇಲೆ: telling events in order",
  "goal": "Narrate past events in sequence with when / while clauses and with ಆಮೇಲೆ, ನಂತರ and ಕೂಡಲೇ.",
  "can": [
   "Say 'when' with -ಆಗ: ಹೊರಬಂದಾಗ",
   "Say 'while' with -ಉವಾಗ: ಹೋಗುವಾಗ, ಓಡೋವಾಗ",
   "Sequence events with ಆಮೇಲೆ, ನಂತರ and ಕೂಡಲೇ"
  ],
  "words": [
   [
    "ಓಡೋವಾಗ",
    "while it runs / turns (spoken)",
    "phrase",
    "ōḍōvāga"
   ],
   [
    "ಅಲ್ಲಾಡುತ್ತೆ",
    "wobbles (spoken)",
    "v",
    "allāḍutte"
   ],
   [
    "ಚಕ್ರ",
    "wheel",
    "n",
    "cakra"
   ],
   [
    "ಹೊರಬಂದಾಗ",
    "when it came out",
    "phrase",
    "horabandāga"
   ],
   [
    "ಹೋಗುವಾಗ",
    "while going",
    "phrase",
    "hōguvāga"
   ],
   [
    "ಉರುಳಿತು",
    "rolled over",
    "v",
    "uruḷitu"
   ],
   [
    "ಕೂಡಲೇ",
    "as soon as, immediately",
    "adv",
    "kūḍalē"
   ],
   [
    "ಆಮೇಲೆ",
    "then, afterwards",
    "adv",
    "āmēle"
   ],
   [
    "ಮುಂದಾದರು",
    "came forward, took the lead",
    "v",
    "mundādaru"
   ],
   [
    "ಪಡೆದುಕೊಂಡರು",
    "took, obtained",
    "v",
    "paḍedukoṇḍaru"
   ],
   [
    "ಎದ್ದೆ",
    "I got up",
    "v",
    "edde"
   ],
   [
    "ಒಂಟಿಯಾಗಿ",
    "alone, by oneself",
    "adv",
    "oṇṭiyāgi"
   ],
   [
    "ಪಯಣ",
    "journey, trip",
    "n",
    "payaṇa"
   ]
  ],
  "grammar": {
   "title": "Time clauses: -ಆಗ, -ಉವಾಗ, ಕೂಡಲೇ, ನಂತರ",
   "summary": "Add -ಆಗ to a past participle for 'when': ಪೆನ್ಸಿಲ್ ಹೊರಬಂದಾಗ (pensil horabandāga) — when the pencil came out.",
   "body": [
    "**-ಆಗ** (-āga) on the past relative participle makes a 'when' clause, which comes before the main clause: ಹೊರಬಂದ + ಆಗ → **ಹೊರಬಂದಾಗ**, as in **ಹೀಗೆ, ಪೆನ್ಸಿಲ್ ಹೊರಬಂದಾಗ ಅನೇಕ ಜನರಿಗೆ ಒಳ್ಳೆಯ ಸ್ನೇಹಿತನಾಗಿತ್ತು** (thus, when the pencil came out, it was a good friend to many people).",
    "On the non-past participle (ಹೋಗುವ) the same ending means 'while': **ಹೋಗುವಾಗ** in **… ಸ್ಫೋಟದ ಜಾಗಕ್ಕೆ ಹೋಗುವಾಗ ಉರುಳಿತು** (rolled over while going to the site of the explosion). Everyday speech shortens -ಉವಾಗ to -ಓವಾಗ: **ಈ ಚಕ್ರ ಓಡೋವಾಗ ಅಲ್ಲಾಡುತ್ತೆ** (this wheel wobbles when it turns).",
    "**ಕೂಡಲೇ** after a past participle means 'as soon as': **ಅಪಘಾತ ಸಂಭವಿಸಿದ ಕೂಡಲೇ ಗಿಬ್ಸನ್ ಅವರನ್ನು ಆಸ್ಪತ್ರೆಗೆ ಸಾಗಿಸಲಾಯಿತಾದರೂ, ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಕೊನೆಯುಸಿರೆಳೆದರು**. The same sentence shows **ನಂತರ** as a postposition after a genitive: **ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ** (a short time later).",
    "To move a story on, start the next sentence with **ಆಮೇಲೆ** (then; frequent in speech) or **ನಂತರ** (after that): **ಆಮೇಲೆ, ಲಖಾ ಸಿಂಗ್ ಭಜನೆಗಳನ್ನು ಹಾಡಲು ಮುಂದಾದರು.** … **ನಂತರ ವಿರ್ಲಿಂಗ್ ಡರ್ವಿಶಸ್ ವೇದಿಕೆಯನ್ನು ಪಡೆದುಕೊಂಡರು.**"
   ],
   "ex": [
    [
     "ಹೀಗೆ, ಪೆನ್ಸಿಲ್ ಹೊರಬಂದಾಗ ಅನೇಕ ಜನರಿಗೆ ಒಳ್ಳೆಯ ಸ್ನೇಹಿತನಾಗಿತ್ತು.",
     "hīge, pensil horabandāga anēka janarige oḷḷeya snēhitanāgittu. — Thus, when the pencil came out, it was a good friend to many people."
    ],
    [
     "ಈ ಚಕ್ರ ಓಡೋವಾಗ ಅಲ್ಲಾಡುತ್ತೆ",
     "ī cakra ōḍōvāga allāḍutte — This wheel wobbles when it turns."
    ],
    [
     "ವಿಮಾನ ನಿಲ್ದಾಣದ ಅಗ್ನಿ ಶಾಮಕ ದಳದ ಒಂದು ವ್ಯಾನು, ಸ್ಫೋಟದ ಜಾಗಕ್ಕೆ ಹೋಗುವಾಗ ಉರುಳಿತು ಎಂದು ಸ್ಥಳೀಯ ಮಾಧ್ಯಮಗಳು ವರದಿ ಮಾಡಿವೆ.",
     "vimāna nildāṇada agni śāmaka daḷada ondu vyānu, sphōṭada jāgakke hōguvāga uruḷitu endu sthaḷīya mādhyamagaḷu varadi māḍive. — Local media report that an airport fire-service van rolled over while going to the site of the explosion."
    ],
    [
     "ಅಪಘಾತ ಸಂಭವಿಸಿದ ಕೂಡಲೇ ಗಿಬ್ಸನ್ ಅವರನ್ನು ಆಸ್ಪತ್ರೆಗೆ ಸಾಗಿಸಲಾಯಿತಾದರೂ, ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಕೊನೆಯುಸಿರೆಳೆದರು.",
     "apaghāta sambhavisida kūḍalē gibsan avarannu āspatrege sāgisalāyitādarū, svalpa samayada nantara koneyusireḷedaru. — As soon as the accident happened, Gibson was taken to hospital, but he died a short time later."
    ],
    [
     "ಆಮೇಲೆ, ಲಖಾ ಸಿಂಗ್ ಭಜನೆಗಳನ್ನು ಹಾಡಲು ಮುಂದಾದರು.",
     "āmēle, lakhā siṅg bhajanegaḷannu hāḍalu mundādaru. — Then Lakkha Singh took the lead in singing the bhajans."
    ],
    [
     "ನಂತರ ವಿರ್ಲಿಂಗ್ ಡರ್ವಿಶಸ್ ವೇದಿಕೆಯನ್ನು ಪಡೆದುಕೊಂಡರು.",
     "nantara virliṅg ḍarviśas vēdikeyannu paḍedukoṇḍaru. — After that, the Whirling Dervishes took the stage."
    ]
   ],
   "drills": [
    [
     "Say in Kannada (spoken style): This wheel wobbles when it turns.",
     [
      "ಈ ಚಕ್ರ ಓಡೋವಾಗ ಅಲ್ಲಾಡುತ್ತೆ"
     ]
    ],
    [
     "Say in Kannada: I got up early yesterday.",
     [
      "ನಿನ್ನೆ ನಾನು ಬೇಗ ಎದ್ದೆ."
     ]
    ],
    [
     "Say in Kannada, starting with ಹೀಗೆ: Thus, when the pencil came out, it was a good friend to many people.",
     [
      "ಹೀಗೆ, ಪೆನ್ಸಿಲ್ ಹೊರಬಂದಾಗ ಅನೇಕ ಜನರಿಗೆ ಒಳ್ಳೆಯ ಸ್ನೇಹಿತನಾಗಿತ್ತು."
     ]
    ],
    [
     "Say in Kannada, starting with ಆಮೇಲೆ: Then Lakkha Singh took the lead in singing the bhajans.",
     [
      "ಆಮೇಲೆ, ಲಖಾ ಸಿಂಗ್ ಭಜನೆಗಳನ್ನು ಹಾಡಲು ಮುಂದಾದರು."
     ]
    ],
    [
     "Say in Kannada, starting with ನಂತರ: After that, the Whirling Dervishes took the stage.",
     [
      "ನಂತರ ವಿರ್ಲಿಂಗ್ ಡರ್ವಿಶಸ್ ವೇದಿಕೆಯನ್ನು ಪಡೆದುಕೊಂಡರು."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "And then?",
   "lines": [
    [
     "A",
     "ಏನು ಸಮಾಚಾರ?",
     "ēnu samācāra? — What's new?"
    ],
    [
     "B",
     "ನಿನ್ನೆ ನಾನು ಬೇಗ ಎದ್ದೆ.",
     "ninne nānu bēga edde. — I got up early yesterday."
    ],
    [
     "A",
     "ಆಮೇಲೆ?",
     "āmēle? — And then?"
    ],
    [
     "B",
     "ನಾನು ಕಾಫಿ ಕುಡಿದೆ.",
     "nānu kāphi kuḍide. — I drank coffee."
    ],
    [
     "A",
     "ಆಮೇಲೆ?",
     "āmēle? — And then?"
    ],
    [
     "B",
     "ನಂತರ ನಾನು ಒಂಟಿಯಾಗಿ ಪಯಣ ಮಾಡಿದೆ.",
     "nantara nānu oṇṭiyāgi payaṇa māḍide. — After that I travelled by myself."
    ],
    [
     "A",
     "ಏನಾಯಿತು?",
     "ēnāyitu? — What happened?"
    ],
    [
     "B",
     "ಈ ಚಕ್ರ ಓಡೋವಾಗ ಅಲ್ಲಾಡುತ್ತೆ",
     "ī cakra ōḍōvāga allāḍutte — This wheel wobbles when it turns."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first yesterday?",
     "a": [
      "got up early",
      "woke up early"
     ]
    },
    {
     "q": "What did B do after drinking coffee?",
     "a": [
      "travelled alone",
      "went on a trip by himself"
     ]
    },
    {
     "q": "What is wrong with the wheel?",
     "a": [
      "it wobbles when it turns",
      "it wobbles"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words about a day or a short trip, in order: what you did first, what you did then, and what happened after that. Include one 'when' or 'while' clause.",
   "sub": "A good answer orders events with ಆಮೇಲೆ and ನಂತರ, uses one -ಆಗ / -ಉವಾಗ clause, and keeps the main verbs in the past (ಎದ್ದೆ, ಕುಡಿದೆ, ಮಾಡಿದೆ, ತಿಂದೆ).",
   "use": [
    "ಆಮೇಲೆ",
    "ಎದ್ದೆ",
    "ಓಡೋವಾಗ"
   ],
   "model": [
    "ನಿನ್ನೆ ನನಗೆ ರಜೆ ಇತ್ತು. ನಾನು ಬೇಗ ಎದ್ದೆ. ಮೊದಲು ನಾನು ಕಾಫಿ ಕುಡಿದೆ. ಆಮೇಲೆ ನಾನು ಒಂಟಿಯಾಗಿ ಒಂದು ಹಳ್ಳಿಗೆ ಪಯಣ ಮಾಡಿದೆ. ನನ್ನ ಹಳೆಯ ಸೈಕಲ್ ತೆಗೆದುಕೊಂಡು ಹೋದೆ. ಅದರ ಒಂದು ಚಕ್ರ ಓಡೋವಾಗ ಅಲ್ಲಾಡುತ್ತೆ, ಆದ್ದರಿಂದ ನಾನು ನಿಧಾನವಾಗಿ ಹೋದೆ. ದಾರಿಯಲ್ಲಿ ಹೋಗುವಾಗ ಒಂದು ಸುಂದರವಾದ ಕೆರೆ ನೋಡಿದೆ. ಅಲ್ಲಿ ಸ್ವಲ್ಪ ಹೊತ್ತು ಕುಳಿತುಕೊಂಡೆ. ನಾನು ಹಳ್ಳಿಗೆ ಬಂದಾಗ ಹನ್ನೆರಡು ಗಂಟೆ ಆಗಿತ್ತು. ಆಮೇಲೆ ನಾನು ನನ್ನ ಅಜ್ಜಿಯ ಮನೆಗೆ ಹೋದೆ. ಅಜ್ಜಿ ನನ್ನನ್ನು ನೋಡಿ ತುಂಬಾ ಸಂತೋಷಪಟ್ಟರು. ಅವರು ನನಗಾಗಿ ಅಡುಗೆ ಮಾಡಿದರು. ನಾನು ಅನ್ನ ಮತ್ತು ಹುರಿದ ಬೆಂಡೆಕಾಯಿ ತಿಂದೆ. ಊಟದ ನಂತರ ನಾವು ಬಹಳ ಹೊತ್ತು ಮಾತನಾಡಿದೆವು. ನಂತರ ಮಳೆ ಬಂತು. ಮಳೆ ನಿಂತ ಮೇಲೆ ನಾನು ಮನೆಗೆ ಹಿಂತಿರುಗಿದೆ. ರಾತ್ರಿ ನಾನು ಬೇಗ ಮಲಗಿದೆ. ನನಗೆ ತುಂಬಾ ಸುಸ್ತಾಗಿತ್ತು, ಆದರೆ ಅದು ಒಳ್ಳೆಯ ದಿನ.",
    "The model keeps a clear past-tense sequence, moves it on with ಆಮೇಲೆ and ನಂತರ, and uses 'when' and 'while' clauses in spoken (ಓಡೋವಾಗ) and written form (ಹೋಗುವಾಗ, ಬಂದಾಗ)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ಎಂದಿಗೂ ಹೋಗಿಲ್ಲ: experiences and results",
  "goal": "Ask and talk about experiences and results with the perfect, ಇನ್ನೂ (yet) and ಎಂದಿಗೂ (never).",
  "can": [
   "Ask about experiences with the perfect: ಊಟ ಮಾಡಿದ್ದೀರಾ?",
   "Say not yet and never: ಇನ್ನೂ … ನೋಡಿಲ್ಲ, ಎಂದಿಗೂ ಹೋಗಿಲ್ಲ",
   "Say you have been somewhere before: ಮೊದಲು ಇಲ್ಲಿಗೆ ಬಂದಿದ್ದೆ"
  ],
  "words": [
   [
    "ಮಾಡಿದ್ದೀರಾ",
    "have you done?",
    "phrase",
    "māḍiddīrā"
   ],
   [
    "ಎಂದಿಗೂ",
    "ever; never (with a negative)",
    "adv",
    "endigū"
   ],
   [
    "ಹೋಗಿಲ್ಲ",
    "have not gone",
    "phrase",
    "hōgilla"
   ],
   [
    "ಇನ್ನೂ",
    "still; yet",
    "adv",
    "innū"
   ],
   [
    "ನೋಡಿಲ್ಲ",
    "have not seen",
    "phrase",
    "nōḍilla"
   ],
   [
    "ವಿಡಿಯೋ",
    "video",
    "n",
    "viḍiyō"
   ],
   [
    "ಬಂದಿದ್ದೆ",
    "I had come, I have been",
    "phrase",
    "bandidde"
   ],
   [
    "ಅಂದಿನಿಂದ",
    "since then",
    "adv",
    "andininda"
   ],
   [
    "ನಡೆದಿವೆ",
    "have happened",
    "v",
    "naḍedive"
   ],
   [
    "ಮಳೆಯಾಗಿದೆ",
    "it has rained",
    "phrase",
    "maḷeyāgide"
   ],
   [
    "ಹಾಕಿಲ್ಲ",
    "have not put in",
    "phrase",
    "hākilla"
   ],
   [
    "ಉಪ್ಪು",
    "salt",
    "n",
    "uppu"
   ],
   [
    "ತಾನೇ",
    "just (with ಈಗ: just now)",
    "particle",
    "tānē"
   ],
   [
    "ವಾಪಸ್ಸು",
    "back",
    "adv",
    "vāpassu"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: the perfect with ಇನ್ನೂ and ಎಂದಿಗೂ",
   "summary": "Participle + ಇಲ್ಲ says something has not happened: ನಾನು ಇನ್ನೂ ಆ ವಿಡಿಯೋ ನೋಡಿಲ್ಲ (nānu innū ā viḍiyō nōḍilla) — I haven't seen that video yet.",
   "body": [
    "The perfect ('have done') is the past participle plus a form of **ಇರು** (to be): ಮಾಡಿ + ಇದ್ದೀರಾ → **ನೀವು ಊಟ ಮಾಡಿದ್ದೀರಾ?** (have you eaten?), with the question particle -ಆ at the end. With weather and events the neuter forms appear: **ಇಲ್ಲಿ ತುಂಬಾ ಮಳೆಯಾಗಿದೆ** (it has rained a lot here), **ಅಂದಿನಿಂದ ಬಹಳಷ್ಟು ಘಟನೆಗಳು ನಡೆದಿವೆ** (a great deal has happened since then; plural -ಇವೆ).",
    "The negative puts **ಇಲ್ಲ** straight onto the participle, and the form does not change for the person: **ನೀನು ಉಪ್ಪು ಹಾಕಿಲ್ಲ!** (you didn't add salt!), **ನಾನು ಇನ್ನೂ ಆ ವಿಡಿಯೋ ನೋಡಿಲ್ಲ** (I haven't seen that video yet). **ಇನ್ನೂ** with this negative means 'not yet'.",
    "For 'never', put **ಎಂದಿಗೂ** before the negative perfect: **ನಾನು ಪ್ಯಾರಿಸಿಗೆ ಎಂದಿಗೂ ಹೋಗಿಲ್ಲ** (I've never been to Paris).",
    "To say you have been somewhere before, use the participle + **ಇದ್ದೆ**: **ಮೊದಲು ಇಲ್ಲಿಗೆ ಬಂದಿದ್ದೆ** (I've been here before). For something that has only just happened, Kannada uses the simple past with **ಈಗ ತಾನೇ**: **ನಾನು ಈಗ ತಾನೇ ವಾಪಸ್ಸು ಬಂದೆ** (I just got back)."
   ],
   "ex": [
    [
     "ನೀವು ಊಟ ಮಾಡಿದ್ದೀರಾ?",
     "nīvu ūṭa māḍiddīrā? — Have you eaten?"
    ],
    [
     "ನಾನು ಪ್ಯಾರಿಸಿಗೆ ಎಂದಿಗೂ ಹೋಗಿಲ್ಲ.",
     "nānu pyārisige endigū hōgilla. — I've never been to Paris."
    ],
    [
     "ನಾನು ಇನ್ನೂ ಆ ವಿಡಿಯೋ ನೋಡಿಲ್ಲ.",
     "nānu innū ā viḍiyō nōḍilla. — I haven't seen that video yet."
    ],
    [
     "ಮೊದಲು ಇಲ್ಲಿಗೆ ಬಂದಿದ್ದೆ.",
     "modalu illige bandidde. — I've been here before."
    ],
    [
     "ಅಂದಿನಿಂದ ಬಹಳಷ್ಟು ಘಟನೆಗಳು ನಡೆದಿವೆ.",
     "andininda bahaḷaṣṭu ghaṭanegaḷu naḍedive. — A great deal has happened since then."
    ],
    [
     "ಇಲ್ಲಿ ತುಂಬಾ ಮಳೆಯಾಗಿದೆ.",
     "illi tumbā maḷeyāgide. — It has rained a lot here."
    ]
   ],
   "drills": [
    [
     "Say in Kannada (polite): Have you eaten?",
     [
      "ನೀವು ಊಟ ಮಾಡಿದ್ದೀರಾ?"
     ]
    ],
    [
     "Say in Kannada: I've never been to Paris.",
     [
      "ನಾನು ಪ್ಯಾರಿಸಿಗೆ ಎಂದಿಗೂ ಹೋಗಿಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: I haven't seen that video yet.",
     [
      "ನಾನು ಇನ್ನೂ ಆ ವಿಡಿಯೋ ನೋಡಿಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: I've been here before.",
     [
      "ಮೊದಲು ಇಲ್ಲಿಗೆ ಬಂದಿದ್ದೆ."
     ]
    ],
    [
     "Say in Kannada: I just got back.",
     [
      "ನಾನು ಈಗ ತಾನೇ ವಾಪಸ್ಸು ಬಂದೆ."
     ]
    ],
    [
     "Say in Kannada: It has rained a lot here.",
     [
      "ಇಲ್ಲಿ ತುಂಬಾ ಮಳೆಯಾಗಿದೆ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Back home for dinner",
   "lines": [
    [
     "A",
     "ನೀವು ಊಟ ಮಾಡಿದ್ದೀರಾ?",
     "nīvu ūṭa māḍiddīrā? — Have you eaten?"
    ],
    [
     "B",
     "ಇಲ್ಲ. ನಾನು ಈಗ ತಾನೇ ವಾಪಸ್ಸು ಬಂದೆ.",
     "illa. nānu īga tānē vāpassu bande. — No. I just got back."
    ],
    [
     "A",
     "ಬಿಸಿಬಿಸಿ ತಿನ್ನಬೇಕು.",
     "bisibisi tinnabēku. — It needs to be eaten hot."
    ],
    [
     "B",
     "ನೀನು ಉಪ್ಪು ಹಾಕಿಲ್ಲ!",
     "nīnu uppu hākilla! — You didn't add salt!"
    ],
    [
     "A",
     "ಮರೆತು ಹೋಯಿತು.",
     "maretu hōyitu. — I forgot."
    ],
    [
     "B",
     "ಪರವಾಗಿಲ್ಲ.",
     "paravāgilla. — No problem."
    ]
   ],
   "qs": [
    {
     "q": "Has B eaten?",
     "a": [
      "No",
      "not yet"
     ]
    },
    {
     "q": "What did A forget?",
     "a": [
      "the salt",
      "to add salt"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ಕಲಿಯುವುದು: turning actions into nouns",
  "goal": "Use the verbal noun in -ಉವುದು as subject, with case endings and with its own subject, to talk about activities in the abstract.",
  "can": [
   "Name an activity with -ಉವುದು: ಕಲಿಯುವುದು ಅಸಾಧ್ಯ",
   "Say what is (not) possible with -ಉವುದಕ್ಕೆ: ಇರುವುದಕ್ಕೆ ಆಗಲ್ಲ, ಮಾತಾಡುವುದಕ್ಕೆ ಬರತ್ತಾ?",
   "Recognise -ಉವುದಿಲ್ಲ as a negative built on the same form"
  ],
  "words": [
   [
    "ಕಲಿಯುವುದು",
    "learning (verbal noun)",
    "n",
    "kaliyuvudu"
   ],
   [
    "ಅಸಾಧ್ಯ",
    "impossible",
    "adj",
    "asādhya"
   ],
   [
    "ಸಮಾಧಾನಪಡಿಸುವುದು",
    "comforting (verbal noun)",
    "n",
    "samādhānapaḍisuvudu"
   ],
   [
    "ಇಷ್ಟವಿರಲಿಲ್ಲ",
    "was not liked, did not want",
    "phrase",
    "iṣṭaviralilla"
   ],
   [
    "ಬದಲಾಯಿಸುವುದಕ್ಕೆ",
    "to change, for changing",
    "v",
    "badalāyisuvudakke"
   ],
   [
    "ದೃಷ್ಟಿಕೋನವನ್ನು",
    "point of view (object)",
    "n",
    "dṛṣṭikōnavannu"
   ],
   [
    "ಮಾತಾಡುವುದಕ್ಕೆ",
    "for speaking, to speak",
    "v",
    "mātāḍuvudakke"
   ],
   [
    "ಇರುವುದಕ್ಕೆ",
    "for being, to be",
    "v",
    "iruvudakke"
   ],
   [
    "ಆಗಲ್ಲ",
    "is not possible (spoken)",
    "phrase",
    "āgalla"
   ],
   [
    "ಬೀಸುವುದು",
    "waving (verbal noun)",
    "n",
    "bīsuvudu"
   ],
   [
    "ಸ್ನೇಹಪೂರ್ವಕ",
    "friendly",
    "adj",
    "snēhapūrvaka"
   ],
   [
    "ತಿನ್ನುವುದಿಲ್ಲ",
    "does not eat",
    "phrase",
    "tinnuvudilla"
   ],
   [
    "ಮಾಂಸ",
    "meat",
    "n",
    "māṃsa"
   ],
   [
    "ಸುಧಾರಿಸುತ್ತಿದ್ದೇನೆ",
    "I am getting better",
    "phrase",
    "sudhārisuttiddēne"
   ]
  ],
  "grammar": {
   "title": "Nominalisation with the verbal noun -ಉವುದು",
   "summary": "Add -ಉವುದು to a verb to make it a noun: ಕಲಿಯುವುದು ಅಸಾಧ್ಯ (kaliyuvudu asādhya) — learning is impossible.",
   "body": [
    "Kannada turns a whole clause into a noun with **-ಉವುದು** (-uvudu), roughly English '-ing' or 'to …': ಕಲಿ (learn) → **ಕಲಿಯುವುದು** (learning). The clause keeps its own object and adverbs and then acts as the subject: **ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ಇಂಗ್ಲಿಷ್ ಕಲಿಯುವುದು ಅಸಾಧ್ಯ** (learning English in a short time is impossible).",
    "Because it is a noun, it takes case endings. With the dative **-ಅಕ್ಕೆ** it means 'for doing / to do', and the person concerned goes in the dative too: **ನಿಮಗೆ ಒಂದೇ ಬಾರಿ ಎರಡು ಜಾಗದಲ್ಲಿ ಇರುವುದಕ್ಕೆ ಆಗಲ್ಲ** (you can't be in two places at once); **ನಿಮಗೆ ಆಂಗ್ಲಭಾಷೆಯನ್ನು ಮಾತಾಡುವುದಕ್ಕೆ ಬರತ್ತಾ?** (can you speak English at all?); **ಯಾರೋ ಯಾರೊಬ್ಬರ ದೃಷ್ಟಿಕೋನವನ್ನು ಬದಲಾಯಿಸುವುದಕ್ಕೆ ತುಂಬಾನೆ ಕಷ್ಟ** (changing someone's point of view is very hard).",
    "The nominalised clause can have its own subject, different from the main clause: **ನಾನು ಅವನನ್ನು ಸಮಾಧಾನಪಡಿಸುವುದು ಅವನಿಗೆ ಇಷ್ಟವಿರಲಿಲ್ಲ** — literally 'my comforting him was not liked by him', that is, he didn't want me to comfort him.",
    "Formal writing uses the verbal noun to name an activity and then comment on it: **ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, \"ಹಲೋ\" ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ** (waving is a friendly gesture meaning 'hello'). The same -ಉವುದು form plus **ಇಲ್ಲ** gives the negative of the present-future: **ಟಾಮ್ ಹೆಚ್ಚು ಮಾಂಸ ತಿನ್ನುವುದಿಲ್ಲ** (Tom doesn't eat much meat)."
   ],
   "ex": [
    [
     "ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ಇಂಗ್ಲಿಷ್ ಕಲಿಯುವುದು ಅಸಾಧ್ಯ.",
     "kaḍime samayadalli iṅgliṣ kaliyuvudu asādhya. — It's impossible to learn English in a short time."
    ],
    [
     "ನಿಮಗೆ ಒಂದೇ ಬಾರಿ ಎರಡು ಜಾಗದಲ್ಲಿ ಇರುವುದಕ್ಕೆ ಆಗಲ್ಲ.",
     "nimage ondē bāri eraḍu jāgadalli iruvudakke āgalla. — You can't be in two places at once."
    ],
    [
     "ನಿಮಗೆ ಆಂಗ್ಲಭಾಷೆಯನ್ನು ಮಾತಾಡುವುದಕ್ಕೆ ಬರತ್ತಾ?",
     "nimage āṅglabhāṣeyannu mātāḍuvudakke barattā? — Can you speak English at all?"
    ],
    [
     "ನಾನು ಅವನನ್ನು ಸಮಾಧಾನಪಡಿಸುವುದು ಅವನಿಗೆ ಇಷ್ಟವಿರಲಿಲ್ಲ.",
     "nānu avanannu samādhānapaḍisuvudu avanige iṣṭaviralilla. — He didn't want me to comfort him."
    ],
    [
     "ಜಗತ್ತಿನ ಬಹಳ ಭಾಗಗಳಲ್ಲಿ, ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, \"ಹಲೋ\" ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ.",
     "jagattina bahaḷa bhāgagaḷalli, kai bīsuvudu snēhapūrvaka saṅkētavāgiddu, \"halō\" embartha nīḍuttade. — In many parts of the world, waving is a friendly gesture that means \"hello\"."
    ],
    [
     "ಟಾಮ್ ಹೆಚ್ಚು ಮಾಂಸ ತಿನ್ನುವುದಿಲ್ಲ.",
     "ṭām heccu māṃsa tinnuvudilla. — Tom doesn't eat much meat."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: It's impossible to learn English in a short time.",
     [
      "ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ಇಂಗ್ಲಿಷ್ ಕಲಿಯುವುದು ಅಸಾಧ್ಯ."
     ]
    ],
    [
     "Say in Kannada (spoken): You can't be in two places at once.",
     [
      "ನಿಮಗೆ ಒಂದೇ ಬಾರಿ ಎರಡು ಜಾಗದಲ್ಲಿ ಇರುವುದಕ್ಕೆ ಆಗಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada (spoken): Can you speak English at all?",
     [
      "ನಿಮಗೆ ಆಂಗ್ಲಭಾಷೆಯನ್ನು ಮಾತಾಡುವುದಕ್ಕೆ ಬರತ್ತಾ?"
     ]
    ],
    [
     "Say in Kannada: Tom doesn't eat much meat.",
     [
      "ಟಾಮ್ ಹೆಚ್ಚು ಮಾಂಸ ತಿನ್ನುವುದಿಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: He didn't want me to comfort him.",
     [
      "ನಾನು ಅವನನ್ನು ಸಮಾಧಾನಪಡಿಸುವುದು ಅವನಿಗೆ ಇಷ್ಟವಿರಲಿಲ್ಲ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Learning English",
   "lines": [
    [
     "A",
     "ನಿಮಗೆ ಆಂಗ್ಲಭಾಷೆಯನ್ನು ಮಾತಾಡುವುದಕ್ಕೆ ಬರತ್ತಾ?",
     "nimage āṅglabhāṣeyannu mātāḍuvudakke barattā? — Can you speak English at all?"
    ],
    [
     "B",
     "ಸ್ವಲ್ಪ.",
     "svalpa. — A little."
    ],
    [
     "A",
     "ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ಇಂಗ್ಲಿಷ್ ಕಲಿಯುವುದು ಅಸಾಧ್ಯ.",
     "kaḍime samayadalli iṅgliṣ kaliyuvudu asādhya. — It's impossible to learn English in a short time."
    ],
    [
     "B",
     "ಖಂಡಿತ. ಪ್ರತಿದಿನ ನಾನು ಸುಧಾರಿಸುತ್ತಿದ್ದೇನೆ.",
     "khaṇḍita. pratidina nānu sudhārisuttiddēne. — Sure. I'm getting better every day."
    ],
    [
     "A",
     "ಅದೇ ನಾವು ಮಾಡ್ಬೇಕು ಅಲ್ಲವ?",
     "adē nāvu māḍbēku allava? — Isn't that what we should be doing?"
    ],
    [
     "B",
     "ಸರಿ.",
     "sari. — Okay."
    ]
   ],
   "qs": [
    {
     "q": "How much English can B speak?",
     "a": [
      "a little",
      "only a little"
     ]
    },
    {
     "q": "What does A say is impossible?",
     "a": [
      "learning English in a short time",
      "to learn English quickly"
     ]
    },
    {
     "q": "What does B say about his progress?",
     "a": [
      "he is getting better every day",
      "improving every day"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–150 words on why learning a language or changing a habit takes time. Name the activities with -ಉವುದು and say what is hard or impossible with -ಉವುದಕ್ಕೆ.",
   "sub": "A good answer uses at least two verbal nouns (ಕಲಿಯುವುದು, ಬೀಸುವುದು …), one dative -ಉವುದಕ್ಕೆ with ಕಷ್ಟ or ಆಗಲ್ಲ, and ends with a personal note on progress.",
   "use": [
    "ಕಲಿಯುವುದು",
    "ಅಸಾಧ್ಯ",
    "ಬದಲಾಯಿಸುವುದಕ್ಕೆ"
   ],
   "model": [
    "ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ಒಂದು ಭಾಷೆ ಕಲಿಯುವುದು ಅಸಾಧ್ಯ. ಹೊಸ ಪದಗಳನ್ನು ಓದುವುದು ಸುಲಭ, ಆದರೆ ಅವುಗಳನ್ನು ನೆನಪಿನಲ್ಲಿ ಇಟ್ಟುಕೊಳ್ಳುವುದು ಕಷ್ಟ. ಜನರ ಜೊತೆ ಮಾತನಾಡುವುದು ಇನ್ನೂ ಕಷ್ಟ, ಯಾಕೆಂದರೆ ನಾವು ತಪ್ಪು ಮಾಡುವುದಕ್ಕೆ ಹೆದರುತ್ತೇವೆ. ಪ್ರತಿದಿನ ಸ್ವಲ್ಪ ಕಲಿಯುವುದು ಒಳ್ಳೆಯದು; ಒಂದೇ ದಿನದಲ್ಲಿ ಎಲ್ಲವನ್ನೂ ಕಲಿಯುವುದಕ್ಕೆ ಆಗಲ್ಲ.\n\nಭಾಷೆ ಕಲಿಯುವುದು ಎಂದರೆ ಪದಗಳನ್ನು ಕಲಿಯುವುದು ಮಾತ್ರವಲ್ಲ. ಸಂಸ್ಕೃತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಕೂಡ ಮುಖ್ಯ. ಉದಾಹರಣೆಗೆ, ಜಗತ್ತಿನ ಬಹಳ ಭಾಗಗಳಲ್ಲಿ ಕೈ ಬೀಸುವುದು ಸ್ನೇಹಪೂರ್ವಕ ಸಂಕೇತವಾಗಿದ್ದು, \"ಹಲೋ\" ಎಂಬರ್ಥ ನೀಡುತ್ತದೆ.\n\nಹಳೆಯ ಅಭ್ಯಾಸವನ್ನು ಬದಲಾಯಿಸುವುದಕ್ಕೆ ಕೂಡ ತುಂಬಾ ಸಮಯ ಬೇಕು. ಬೆಳಿಗ್ಗೆ ಬೇಗ ಏಳುವುದು ನನಗೆ ಮೊದಲು ತುಂಬಾ ಕಷ್ಟವಾಗಿತ್ತು. ಮೊದಲ ವಾರದಲ್ಲಿ ನಾನು ಎರಡು ಬಾರಿ ಮಾತ್ರ ಬೇಗ ಎದ್ದೆ. ಆದರೆ ನಾನು ಪ್ರಯತ್ನ ಮಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಲಿಲ್ಲ. ಈಗ ನಾನು ಪ್ರತಿದಿನ ಆರು ಗಂಟೆಗೆ ಎದ್ದು ಅರ್ಧ ಗಂಟೆ ಇಂಗ್ಲಿಷ್ ಓದುತ್ತೇನೆ. ಇನ್ನೂ ಅನೇಕ ತಪ್ಪುಗಳನ್ನು ಮಾಡುತ್ತೇನೆ, ಆದರೆ ಈಗ ಚಿಕ್ಕ ಕಥೆಗಳನ್ನು ಓದುವುದಕ್ಕೆ ಆಗುತ್ತದೆ. ನಿಧಾನವಾಗಿ, ಆದರೆ ಪ್ರತಿದಿನ ನಾನು ಸುಧಾರಿಸುತ್ತಿದ್ದೇನೆ.",
    "The model states a claim with a verbal-noun subject, adds a cultural example, moves to changing a habit with -ಉವುದಕ್ಕೆ and closes on a personal note about progress."
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ಇಂದಾಗಿ, ಹೀಗಾಗಿ: cause and effect",
  "goal": "Express cause and effect inside a sentence and across sentences with -ಇಂದಾಗಿ, -ಉವುದರಿಂದ, ಹೀಗಾಗಿ and ಅದಕ್ಕೇನೇ.",
  "can": [
   "Give a cause with a noun: ದಾಳಿಯಿಂದಾಗಿ, ಕಾರಣದಿಂದಾಗಿ",
   "Give a cause with a clause: … ಇರುವುದರಿಂದ",
   "Link sentences with ಹೀಗಾಗಿ (written) and ಅದಕ್ಕೇನೇ (spoken)"
  ],
  "words": [
   [
    "ಒತ್ತಡದಿಂದಾಗಿ",
    "because of pressure / tension",
    "phrase",
    "ottaḍadindāgi"
   ],
   [
    "ತೇಲುತ್ತದೆ",
    "floats",
    "v",
    "tēluttade"
   ],
   [
    "ಸೂಜಿಯೂ",
    "even the needle",
    "n",
    "sūjiyū"
   ],
   [
    "ಇರುವುದರಿಂದ",
    "because there is",
    "phrase",
    "iruvudarinda"
   ],
   [
    "ಸಾಯುತ್ತವೆ",
    "(they) die",
    "v",
    "sāyuttave"
   ],
   [
    "ದಾಳಿಯಿಂದಾಗಿ",
    "because of the attack",
    "phrase",
    "dāḷiyindāgi"
   ],
   [
    "ಬಿರುಕು",
    "crack, rift",
    "n",
    "biruku"
   ],
   [
    "ಹೀಗಾಗಿ",
    "so, for this reason",
    "conj",
    "hīgāgi"
   ],
   [
    "ಸಾಧ್ಯತೆಯಿದೆ",
    "it is likely, there is a possibility",
    "phrase",
    "sādhyateyide"
   ],
   [
    "ಅದಕ್ಕೇನೇ",
    "that's exactly why (spoken)",
    "conj",
    "adakkēnē"
   ],
   [
    "ಕಳೆದುಕೊಂಡ",
    "lost",
    "v",
    "kaḷedukoṇḍa"
   ],
   [
    "ಕಾರಣದಿಂದಾಗಿ",
    "because of, on account of",
    "phrase",
    "kāraṇadindāgi"
   ],
   [
    "ಅಪಘಾತವಾಯಿತು",
    "an accident happened",
    "phrase",
    "apaghātavāyitu"
   ],
   [
    "ಚಲಾಯಿಸಬಾರದು",
    "must not drive",
    "phrase",
    "calāyisabāradu"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: -ಇಂದಾಗಿ, -ಉವುದರಿಂದ, ಹೀಗಾಗಿ",
   "summary": "Add -ಇಂದಾಗಿ to a noun for 'because of': ಈ ದಾಳಿಯಿಂದಾಗಿ (ī dāḷiyindāgi) — because of this attack.",
   "body": [
    "The ablative **-ಇಂದ** ('from'), which you already know, plus **ಆಗಿ** gives **-ಇಂದಾಗಿ**, 'because of'. It follows the cause, and the result comes after it: **ನೀರಿನ ಮೇಲ್ಮೈ ಒತ್ತಡದಿಂದಾಗಿ ಉಕ್ಕಿನ ಸೂಜಿಯೂ ಕೂಡ ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ** (because of surface tension, even a steel needle floats on water); **ಈ ದಾಳಿಯಿಂದಾಗಿ ಭಾರತ ಮತ್ತು ಪಾಕಿಸ್ತಾನದ ಸಂಬಂಧದ ನಡುವೆ ಬಿರುಕು ಮೂಡಿತು**.",
    "With **ಕಾರಣ** (reason) the phrase becomes heavier and more formal: **… ಅದರ ಪರಿಣಾಮಗಳ ಕಾರಣದಿಂದಾಗಿ ಅದರ ಅಸ್ತಿತ್ವವು ಮಾತ್ರ ತಿಳಿದುಬಂದಿದೆ** (its existence is known only because of its effects …).",
    "When the cause is a whole clause, turn it into a verbal noun with **-ಉವುದು** and add -ಇಂದ: **-ಉವುದರಿಂದ** (because …). **ಮೀನುಗಳು ಹೆಚ್ಚಾಗಿ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚಿನ ವಿಷದ ಸಾಂದ್ರತೆ ಇರುವುದರಿಂದ ಸಾಯುತ್ತವೆ** (fish often die because there are high concentrations of toxin in the water). The cause clause comes before the main verb, as SOV order requires.",
    "To link cause and effect across two sentences, begin the second with **ಹೀಗಾಗಿ** (so, for this reason) in writing — **ಹೀಗಾಗಿ, ಟಿಪ್ಪಣಿಯನ್ನು ಸರಳವಾಗಿ ಲೇಬಲ್ ರೀತಿ ಸೇರಿಸಲಾಗಿರುವ ಸಾಧ್ಯತೆಯಿದೆ** — or with **ಅದಕ್ಕೇನೇ** (that's exactly why) in speech: **ಅದಕ್ಕೇನೇ ಅವನು ಅವನ ಕೆಲಸ ಕಳೆದುಕೊಂಡ**."
   ],
   "ex": [
    [
     "ನೀರಿನ ಮೇಲ್ಮೈ ಒತ್ತಡದಿಂದಾಗಿ ಉಕ್ಕಿನ ಸೂಜಿಯೂ ಕೂಡ ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ.",
     "nīrina mēlmai ottaḍadindāgi ukkina sūjiyū kūḍa nīrina mēle tēluttade. — Because of surface tension, even a steel needle floats on water."
    ],
    [
     "ಈ ದಾಳಿಯಿಂದಾಗಿ ಭಾರತ ಮತ್ತು ಪಾಕಿಸ್ತಾನದ ಸಂಬಂಧದ ನಡುವೆ ಬಿರುಕು ಮೂಡಿತು.",
     "ī dāḷiyindāgi bhārata mattu pākistānada sambandhada naḍuve biruku mūḍitu. — Because of this attack, a rift opened in relations between India and Pakistan."
    ],
    [
     "ಮೀನುಗಳು ಹೆಚ್ಚಾಗಿ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚಿನ ವಿಷದ ಸಾಂದ್ರತೆ ಇರುವುದರಿಂದ ಸಾಯುತ್ತವೆ.",
     "mīnugaḷu heccāgi nīrinalli heccina viṣada sāndrate iruvudarinda sāyuttave. — Fish often die because there are high concentrations of toxin in the water."
    ],
    [
     "ಬ್ರಹ್ಮಾಂಡದ ವಿಸ್ತರಣೆಯ ಮೇಲೆ ಅದರ ಪರಿಣಾಮಗಳ ಕಾರಣದಿಂದಾಗಿ ಅದರ ಅಸ್ತಿತ್ವವು ಮಾತ್ರ ತಿಳಿದುಬಂದಿದೆ.",
     "brahmāṇḍada vistaraṇeya mēle adara pariṇāmagaḷa kāraṇadindāgi adara astitvavu mātra tiḷidubandide. — Its existence is known only because of its effects on the expansion of the universe."
    ],
    [
     "ಹೀಗಾಗಿ, ಟಿಪ್ಪಣಿಯನ್ನು ಸರಳವಾಗಿ ಲೇಬಲ್ ರೀತಿ ಸೇರಿಸಲಾಗಿರುವ ಸಾಧ್ಯತೆಯಿದೆ.",
     "hīgāgi, ṭippaṇiyannu saraḷavāgi lēbal rīti sērisalāgiruva sādhyateyide. — So it is likely that the note was added simply as a label."
    ],
    [
     "ಅದಕ್ಕೇನೇ ಅವನು ಅವನ ಕೆಲಸ ಕಳೆದುಕೊಂಡ.",
     "adakkēnē avanu avana kelasa kaḷedukoṇḍa. — That's why he lost his job."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: Because of this attack, a rift opened in relations between India and Pakistan.",
     [
      "ಈ ದಾಳಿಯಿಂದಾಗಿ ಭಾರತ ಮತ್ತು ಪಾಕಿಸ್ತಾನದ ಸಂಬಂಧದ ನಡುವೆ ಬಿರುಕು ಮೂಡಿತು."
     ]
    ],
    [
     "Say in Kannada (spoken): That's why he lost his job.",
     [
      "ಅದಕ್ಕೇನೇ ಅವನು ಅವನ ಕೆಲಸ ಕಳೆದುಕೊಂಡ."
     ]
    ],
    [
     "Say in Kannada: Because of surface tension, even a steel needle floats on water.",
     [
      "ನೀರಿನ ಮೇಲ್ಮೈ ಒತ್ತಡದಿಂದಾಗಿ ಉಕ್ಕಿನ ಸೂಜಿಯೂ ಕೂಡ ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ."
     ]
    ],
    [
     "Say in Kannada: Fish often die because there are high concentrations of toxin in the water.",
     [
      "ಮೀನುಗಳು ಹೆಚ್ಚಾಗಿ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚಿನ ವಿಷದ ಸಾಂದ್ರತೆ ಇರುವುದರಿಂದ ಸಾಯುತ್ತವೆ."
     ]
    ],
    [
     "Say in Kannada: He had an accident at work.",
     [
      "ಕೆಲಸದಲ್ಲಿ ಅವನಿಗೆ ಅಪಘಾತವಾಯಿತು."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An accident at work",
   "lines": [
    [
     "A",
     "ಏನಾಯಿತು?",
     "ēnāyitu? — What happened?"
    ],
    [
     "B",
     "ಕೆಲಸದಲ್ಲಿ ಅವನಿಗೆ ಅಪಘಾತವಾಯಿತು.",
     "kelasadalli avanige apaghātavāyitu. — He had an accident at work."
    ],
    [
     "A",
     "ಯಾಕೆ?",
     "yāke? — Why?"
    ],
    [
     "B",
     "ಅಪಘಾತದ ಕಾರಣವೇ ಗೊತ್ತಿಲ್ಲ.",
     "apaghātada kāraṇavē gottilla. — The cause of the accident is unknown."
    ],
    [
     "A",
     "ಇದು ಭಯಾನಕವಾದ ದುರಂತ.",
     "idu bhayānakavāda duranta. — This is a horrible tragedy."
    ],
    [
     "B",
     "ಅದಕ್ಕೇನೇ ಅವನು ಅವನ ಕೆಲಸ ಕಳೆದುಕೊಂಡ.",
     "adakkēnē avanu avana kelasa kaḷedukoṇḍa. — That's why he lost his job."
    ],
    [
     "A",
     "ನಿಮಗೆ ಏನು ಅನ್ನಿಸುತ್ತೆ",
     "nimage ēnu annisutte — What do you think about it?"
    ],
    [
     "B",
     "ಅದು ಪರಿಹಾರ ಇಲ್ಲವೇ ಇಲ್ಲ.",
     "adu parihāra illavē illa. — That's not really a solution."
    ]
   ],
   "qs": [
    {
     "q": "Where did the accident happen?",
     "a": [
      "at work"
     ]
    },
    {
     "q": "Is the cause of the accident known?",
     "a": [
      "No",
      "It is unknown"
     ]
    },
    {
     "q": "What happened to him because of it?",
     "a": [
      "he lost his job",
      "lost his job"
     ]
    }
   ]
  },
  "text": {
   "title": "Because of …: three short reports",
   "kind": "Article",
   "paras": [
    [
     "ನೀರಿನ ಮೇಲ್ಮೈ ಒತ್ತಡದಿಂದಾಗಿ ಉಕ್ಕಿನ ಸೂಜಿಯೂ ಕೂಡ ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ. ಮೀನುಗಳು ಹೆಚ್ಚಾಗಿ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚಿನ ವಿಷದ ಸಾಂದ್ರತೆ ಇರುವುದರಿಂದ ಸಾಯುತ್ತವೆ.",
     "nīrina mēlmai ottaḍadindāgi ukkina sūjiyū kūḍa nīrina mēle tēluttade. mīnugaḷu heccāgi nīrinalli heccina viṣada sāndrate iruvudarinda sāyuttave. — Because of surface tension, even a steel needle floats on water. Fish often die because there are high concentrations of toxin in the water."
    ],
    [
     "ಹಿಮ ಅಥವಾ ಮಂಜುಗಡ್ಡೆ ಇರುವ ರಸ್ತೆಗಳಲ್ಲಿ ಘರ್ಷಣೆ ಕಡಿಮೆ ಇರುವುದರಿಂದ ಬರೀ ಡಾಂಬರ್ ರಸ್ತೆಯಲ್ಲಿ ವಾಹನ ಚಲಾಯಿಸಿದ ಹಾಗೆ ಚಲಾಯಿಸಬಾರದು.",
     "hima athavā mañjugaḍḍe iruva rastegaḷalli gharṣaṇe kaḍime iruvudarinda barī ḍāmbar rasteyalli vāhana calāyisida hāge calāyisabāradu. — On snowy or icy roads friction is low, so you must not drive as you would on bare asphalt."
    ],
    [
     "ಈ ದಾಳಿಯಿಂದಾಗಿ ಭಾರತ ಮತ್ತು ಪಾಕಿಸ್ತಾನದ ಸಂಬಂಧದ ನಡುವೆ ಬಿರುಕು ಮೂಡಿತು.",
     "ī dāḷiyindāgi bhārata mattu pākistānada sambandhada naḍuve biruku mūḍitu. — Because of this attack, a rift opened in relations between India and Pakistan."
    ]
   ],
   "qs": [
    {
     "q": "Why can a steel needle float on water?",
     "a": [
      "because of surface tension",
      "surface tension"
     ]
    },
    {
     "q": "Why do fish often die?",
     "a": [
      "because of high concentrations of toxin in the water",
      "toxins in the water"
     ]
    },
    {
     "q": "Why must you not drive on icy roads as on bare asphalt?",
     "a": [
      "because friction is low",
      "low friction"
     ]
    }
   ]
  }
 }
]);
