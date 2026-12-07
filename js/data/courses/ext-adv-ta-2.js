import { advBlock } from './_adv.js';

// Tamil B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TA_2 = advBlock('ta', 33, [
 {
  "level": "A1",
  "title": "Saying no: -வில்லை, -ுவதில்லை and வேண்டாம்",
  "goal": "Say that something did not happen, does not happen, or should not happen.",
  "can": [
   "Say அவர்கள் அவளை பார்க்கவில்லை. (They didn't see her.)",
   "Say அவள் எதற்கும் பயப்படுவதில்லை. (She is not afraid of anything.)",
   "Say நாம எல்லார்கிட்டயும் சொல்ல வேண்டாம். (Let's not tell anyone.)"
  ],
  "words": [
   [
    "காட்டி",
    "guide",
    "n",
    "kāṭṭi"
   ],
   [
    "தூக்கக்",
    "sleepy (of sleep)",
    "adj",
    "tūkkak"
   ],
   [
    "கலக்கத்தில்",
    "in confusion, drowsiness",
    "n",
    "kalakkattil"
   ],
   [
    "யாரும்",
    "anyone, nobody (with a negative)",
    "pron",
    "yārum"
   ],
   [
    "எதற்கும்",
    "for anything",
    "pron",
    "etaṟkum"
   ],
   [
    "பயப்படுவதில்லை",
    "is not afraid",
    "v",
    "payappaṭuvatillai"
   ],
   [
    "பேசுவதில்லை",
    "does not speak",
    "v",
    "pēcuvatillai"
   ],
   [
    "வேண்டாம்",
    "do not, let's not",
    "particle",
    "vēṇṭām"
   ],
   [
    "பார்க்கவில்லை",
    "did not see",
    "v",
    "pārkkavillai"
   ],
   [
    "எல்லார்கிட்டயும்",
    "to everybody",
    "pron",
    "ellārkiṭṭayum"
   ],
   [
    "சொல்ல",
    "to tell",
    "v",
    "colla"
   ],
   [
    "கூட",
    "with",
    "postp",
    "kūṭa"
   ],
   [
    "அவளை",
    "her",
    "pron",
    "avaḷai"
   ],
   [
    "அறிந்திருக்க",
    "to be aware",
    "v",
    "aṟintirukka"
   ]
  ],
  "grammar": {
   "title": "Three ways to say no: -வில்லை, -ுவதில்லை, வேண்டாம்",
   "summary": "Tamil negates a past event with -வில்லை (அவர்கள் அவளை பார்க்கவில்லை.), a habit with -ுவதில்லை (அவள் எதற்கும் பயப்படுவதில்லை.) and a suggestion with வேண்டாம் (சொல்ல வேண்டாம்).",
   "body": [
    "For something that did not happen, the verb stem takes **-வில்லை**: அவர்கள் அவளை **பார்க்கவில்லை.** (They didn't see her.). For a state the word **இல்லை** follows the noun: நான் ஒரு வழி காட்டி **இல்லை** (I am not a guide), அவன் தூக்கக் கலக்கத்தில் **இல்லை** (He is not sleepy).",
    "For something that does not happen as a rule, the verb takes **-ுவதில்லை**: அவள் எதற்கும் **பயப்படுவதில்லை.** (She is not afraid of anything.) and என் கூட யாரும் **பேசுவதில்லை.** (Nobody speaks to me.). Notice யாரும் (nobody) goes with the negative verb.",
    "To say “let's not” or “don't need to”, use **வேண்டாம்** after the infinitive: நாம எல்லார்கிட்டயும் சொல்ல **வேண்டாம்.** (Let's not tell anyone.).",
    "These negatives do not change for person: -வில்லை and -ுவதில்லை stay the same for nīngaḷ, nī and avaḷ."
   ],
   "ex": [
    [
     "நான் ஒரு வழி காட்டி இல்லை",
     "nāṉ oru vaḻi kāṭṭi illai. — I am not a guide."
    ],
    [
     "அவன் தூக்கக் கலக்கத்தில் இல்லை",
     "avaṉ tūkkak kalakkattil illai. — He is not sleepy."
    ],
    [
     "அவர்கள் அவளை பார்க்கவில்லை.",
     "avarkaḷ avaḷai pārkkavillai. — They didn't see her."
    ],
    [
     "அவள் எதற்கும் பயப்படுவதில்லை",
     "avaḷ etaṟkum payappaṭuvatillai. — She is not afraid of anything."
    ],
    [
     "என் கூட யாரும் பேசுவதில்லை",
     "eṉ kūṭa yārum pēcuvatillai. — Nobody speaks to me."
    ],
    [
     "நாம எல்லார்கிட்டயும் சொல்ல வேண்டாம்.",
     "nāma ellārkiṭṭayum colla vēṇṭām. — Let's not tell anyone."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: I am not a guide.",
     [
      "நான் ஒரு வழி காட்டி இல்லை"
     ]
    ],
    [
     "Say in Tamil: He is not sleepy.",
     [
      "அவன் தூக்கக் கலக்கத்தில் இல்லை"
     ]
    ],
    [
     "Say in Tamil: They didn't see her.",
     [
      "அவர்கள் அவளை பார்க்கவில்லை."
     ]
    ],
    [
     "Say in Tamil: She is not afraid of anything.",
     [
      "அவள் எதற்கும் பயப்படுவதில்லை"
     ]
    ],
    [
     "Say in Tamil: Nobody speaks to me.",
     [
      "என் கூட யாரும் பேசுவதில்லை"
     ]
    ],
    [
     "Say in Tamil: Let's not tell anyone.",
     [
      "நாம எல்லார்கிட்டயும் சொல்ல வேண்டாம்."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "சொல்ல வேண்டாம்",
   "lines": [
    [
     "A",
     "அவன் தூக்கக் கலக்கத்தில் இருக்கிறானா?",
     "avaṉ tūkkak kalakkattil irukkiṟāṉā? — Is he sleepy?"
    ],
    [
     "B",
     "அவன் தூக்கக் கலக்கத்தில் இல்லை",
     "avaṉ tūkkak kalakkattil illai. — He is not sleepy."
    ],
    [
     "A",
     "அவள் எதற்கும் பயப்படுவதில்லை",
     "avaḷ etaṟkum payappaṭuvatillai. — She is not afraid of anything."
    ],
    [
     "B",
     "என் கூட யாரும் பேசுவதில்லை",
     "eṉ kūṭa yārum pēcuvatillai. — Nobody speaks to me."
    ],
    [
     "A",
     "நாம எல்லார்கிட்டயும் சொல்ல வேண்டாம்.",
     "nāma ellārkiṭṭayum colla vēṇṭām. — Let's not tell anyone."
    ],
    [
     "B",
     "அவர்கள் அவளை பார்க்கவில்லை.",
     "avarkaḷ avaḷai pārkkavillai. — They didn't see her."
    ]
   ],
   "qs": [
    {
     "q": "Is he sleepy?",
     "a": [
      "No",
      "He is not sleepy"
     ]
    },
    {
     "q": "What does A suggest?",
     "a": [
      "Not to tell anyone",
      "Let's not tell anyone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences saying what is not so: that you are not something, that someone is not in a certain state, that nobody does something, and that you should not tell anyone. Use இல்லை, -வில்லை, -ுவதில்லை or வேண்டாம்.",
   "sub": "A good answer uses இல்லை for a state, -வில்லை for a past event, -ுவதில்லை for a habit and வேண்டாம் for a suggestion.",
   "use": [
    "யாரும்",
    "வேண்டாம்",
    "பார்க்கவில்லை"
   ],
   "model": [
    "நான் ஒரு வழி காட்டி இல்லை. அவன் தூக்கக் கலக்கத்தில் இல்லை. அவர்கள் அவளை பார்க்கவில்லை. என் கூட யாரும் பேசுவதில்லை. நாம எல்லார்கிட்டயும் சொல்ல வேண்டாம்.",
    "The model uses இல்லை, -வில்லை, -ுவதில்லை and வேண்டாம்."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: familiar நீ and polite நீங்கள் (“you”)",
  "goal": "Choose between நீ with -ாய் verbs and நீங்கள் with -கிறீர்கள் verbs.",
  "can": [
   "Ask a friend or child நீ எங்கே இருக்கிறாய்?",
   "Ask an older stranger நீங்கள் எங்கே போகிறீர்கள்?",
   "Say நீ அவளை பார்க்கவில்லை. or நீங்கள் அவளை பார்க்கவில்லை."
  ],
  "words": [
   [
    "நீ",
    "you (familiar)",
    "pron",
    "nī"
   ],
   [
    "நீங்கள்",
    "you (polite, also plural)",
    "pron",
    "nīṅkaḷ"
   ],
   [
    "இருக்கிறாய்",
    "you (familiar) are",
    "v",
    "irukkiṟāy"
   ],
   [
    "போகிறீர்கள்",
    "you (polite) go",
    "v",
    "pōkiṟīrkaḷ"
   ],
   [
    "போனாய்",
    "you (familiar) went",
    "v",
    "pōṉāy"
   ],
   [
    "வந்தாய்",
    "you (familiar) came",
    "v",
    "vantāy"
   ],
   [
    "எப்பொழுது",
    "when",
    "adv",
    "eppoḻutu"
   ],
   [
    "ஜப்பான்",
    "Japan",
    "n",
    "jappāṉ"
   ],
   [
    "உங்கள்",
    "your (polite)",
    "pron",
    "uṅkaḷ"
   ],
   [
    "வயது",
    "age",
    "n",
    "vayatu"
   ],
   [
    "வரவேற்கிறோம்",
    "we welcome",
    "v",
    "varavēṟkiṟōm"
   ]
  ],
  "grammar": {
   "title": "நீ or நீங்கள்: the pronoun and the verb ending",
   "summary": "Tamil has a familiar நீ whose verbs end in -ாய் (நீ எங்கே இருக்கிறாய்?) and a polite நீங்கள் whose verbs end in -கிறீர்கள் (நீங்கள் எங்கே போகிறீர்கள்?).",
   "body": [
    "For one person you know well, a child or a close friend, use **நீ**. In the present and past the verb ends in **-ாய்**: நீ எங்கே **இருக்கிறாய்**? (Where are you?), நீ ஏன் **போனாய்**? (Why did you leave?), நீ எப்பொழுது ஜப்பான் **வந்தாய்**? (When did you come to Japan?).",
    "For an older person, a stranger or for several people, use **நீங்கள்** with the present ending **-கிறீர்கள்**: நீங்கள் எங்கே **போகிறீர்கள்**? (Where are you going?). The possessive is **உங்கள்**: உங்கள் வயது என்ன? (How old are you?).",
    "The negative past does not change: நீ அவளை **பார்க்கவில்லை.** and நீங்கள் அவளை **பார்க்கவில்லை.** are the same except for the pronoun (You didn't see her).",
    "The earlier unit on commands taught the familiar stem against the polite -ங்கள். Here the same split appears in statements and questions: pick நீ or நீங்கள் first, and then make the verb ending agree."
   ],
   "ex": [
    [
     "நீ எங்கே இருக்கிறாய்?",
     "nī eṅkē irukkiṟāy? — Where are you?"
    ],
    [
     "நீங்கள் எங்கே போகிறீர்கள்?",
     "nīṅkaḷ eṅkē pōkiṟīrkaḷ? — Where are you going?"
    ],
    [
     "நீ ஏன் போனாய்?",
     "nī ēṉ pōṉāy? — Why did you leave?"
    ],
    [
     "நீ எப்பொழுது ஜப்பான் வந்தாய்?",
     "nī eppoḻutu jappāṉ vantāy? — When did you come to Japan?"
    ],
    [
     "நீ அவளை பார்க்கவில்லை.",
     "nī avaḷai pārkkavillai. — You didn't see her."
    ],
    [
     "நீங்கள் அவளை பார்க்கவில்லை.",
     "nīṅkaḷ avaḷai pārkkavillai. — You didn't see her."
    ]
   ],
   "drills": [
    [
     "Ask a child (familiar): Where are you?",
     [
      "நீ எங்கே இருக்கிறாய்?"
     ]
    ],
    [
     "Ask an older stranger politely: Where are you going?",
     [
      "நீங்கள் எங்கே போகிறீர்கள்?"
     ]
    ],
    [
     "Ask a friend: Why did you leave?",
     [
      "நீ ஏன் போனாய்?"
     ]
    ],
    [
     "Ask a friend: When did you come to Japan?",
     [
      "நீ எப்பொழுது ஜப்பான் வந்தாய்?"
     ]
    ],
    [
     "Say to a friend: You didn't see her.",
     [
      "நீ அவளை பார்க்கவில்லை."
     ]
    ],
    [
     "Say politely: You didn't see her.",
     [
      "நீங்கள் அவளை பார்க்கவில்லை."
     ]
    ]
   ],
   "mistake": [
    "நீங்கள் எங்கே போகிறாய்?",
    "நீங்கள் எங்கே போகிறீர்கள்?",
    "நீங்கள் is the polite “you” and needs the polite verb ending -கிறீர்கள்; -ாய் goes with நீ."
   ]
  },
  "dialogue": {
   "title": "எங்கே போகிறீர்கள்?",
   "lines": [
    [
     "A",
     "நீங்கள் எங்கே போகிறீர்கள்?",
     "nīṅkaḷ eṅkē pōkiṟīrkaḷ? — Where are you going? (younger A to older B)"
    ],
    [
     "B",
     "நான் ஜப்பான் போகிறேன். நீ எங்கே இருக்கிறாய்?",
     "nāṉ jappāṉ pōkiṟēṉ. nī eṅkē irukkiṟāy? — I am going to Japan. Where are you? (older B to younger A)"
    ],
    [
     "A",
     "நான் இங்கே இருக்கிறேன்.",
     "nāṉ iṅkē irukkiṟēṉ. — I am here."
    ],
    [
     "B",
     "நீ எப்பொழுது ஜப்பான் வந்தாய்?",
     "nī eppoḻutu jappāṉ vantāy? — When did you come to Japan?"
    ],
    [
     "A",
     "நான் அவளை பார்க்கவில்லை.",
     "nāṉ avaḷai pārkkavillai. — I didn't see her."
    ],
    [
     "B",
     "நீ அவளை பார்க்கவில்லை.",
     "nī avaḷai pārkkavillai. — You didn't see her."
    ]
   ],
   "qs": [
    {
     "q": "Which word for “you” does A use to B?",
     "a": [
      "நீங்கள்",
      "nīṅkaḷ",
      "The polite form"
     ]
    },
    {
     "q": "Where is B going?",
     "a": [
      "Japan",
      "To Japan"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older neighbour you do not know well and ask politely where he is going.",
    "criteria": [
     "Uses நீங்கள்",
     "Ends the verb with -கிறீர்கள்"
    ],
    "model": [
     "நீங்கள் எங்கே போகிறீர்கள்?",
     "nīṅkaḷ eṅkē pōkiṟīrkaḷ? — Where are you going?"
    ],
    "evidence": [
     "நீங்கள் எங்கே போகிறீர்கள்?",
     "nīṅkaḷ eṅkē pōkiṟīrkaḷ? — Where are you going?"
    ]
   },
   {
    "prompt": "Held back: you ask a small child in your family where she is.",
    "criteria": [
     "Uses the familiar நீ",
     "Ends the verb with -ாய்"
    ],
    "model": [
     "நீ எங்கே இருக்கிறாய்?",
     "nī eṅkē irukkiṟāy? — Where are you?"
    ],
    "evidence": [
     "நீ எங்கே இருக்கிறாய்?",
     "nī eṅkē irukkiṟāy? — Where are you?"
    ]
   }
  ],
  "text": {
   "title": "நீ and நீங்கள்",
   "kind": "Dialogue",
   "paras": [
    [
     "நீங்கள் எங்கே போகிறீர்கள்?",
     "nīṅkaḷ eṅkē pōkiṟīrkaḷ? — Where are you going?"
    ],
    [
     "நீ எங்கே இருக்கிறாய்? நீ எப்பொழுது ஜப்பான் வந்தாய்?",
     "nī eṅkē irukkiṟāy? nī eppoḻutu jappāṉ vantāy? — Where are you? When did you come to Japan?"
    ],
    [
     "நீ அவளை பார்க்கவில்லை. நீங்கள் அவளை பார்க்கவில்லை.",
     "nī avaḷai pārkkavillai. nīṅkaḷ avaḷai pārkkavillai. — You didn't see her."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun goes with போகிறீர்கள்?",
     "a": [
      "நீங்கள்",
      "nīṅkaḷ"
     ]
    },
    {
     "q": "Which pronoun goes with இருக்கிறாய்?",
     "a": [
      "நீ",
      "nī"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two questions, one to a friend with நீ and one to an older stranger with நீங்கள், asking where they are or are going.",
   "sub": "A good answer pairs நீ with -ாய் and நீங்கள் with -கிறீர்கள்.",
   "use": [
    "நீ",
    "நீங்கள்"
   ],
   "model": [
    "நீ எங்கே இருக்கிறாய்? நீ எப்பொழுது ஜப்பான் வந்தாய்? நீங்கள் எங்கே போகிறீர்கள்? நீ அவளை பார்க்கவில்லை. நீங்கள் அவளை பார்க்கவில்லை.",
    "The model uses நீ with -ாய் and நீங்கள் with -கிறீர்கள்."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Register: உன் / உனக்கு and உங்கள் / உங்களுக்கு (your, to you)",
  "goal": "Use the familiar or polite forms of “your”, “to you” and “you” (object) with the matching command.",
  "can": [
   "Ask உனக்கு பாடல்கள் பிடிக்குமா? or உங்களுக்கு பாடல்கள் பிடிக்குமா?",
   "Say இதை உன் பையில் வை. or இதை உங்கள் பையில் வையுங்கள்.",
   "Say உங்களை சந்தித்ததில் சந்தோஷம்."
  ],
  "words": [
   [
    "உனக்கு",
    "to you (familiar)",
    "pron",
    "uṉakku"
   ],
   [
    "உங்களுக்கு",
    "to you (polite)",
    "pron",
    "uṅkaḷukku"
   ],
   [
    "உன்னை",
    "you (familiar, object)",
    "pron",
    "uṉṉai"
   ],
   [
    "உங்களை",
    "you (polite, object)",
    "pron",
    "uṅkaḷai"
   ],
   [
    "பாடல்கள்",
    "songs",
    "n",
    "pāṭalkaḷ"
   ],
   [
    "பையில்",
    "in the bag",
    "n",
    "paiyil"
   ],
   [
    "வை",
    "put (familiar)",
    "v",
    "vai"
   ],
   [
    "வையுங்கள்",
    "put (polite)",
    "v",
    "vaiyuṅkaḷ"
   ],
   [
    "காதலிக்கிறேன்",
    "I love",
    "v",
    "kātalikkiṟēṉ"
   ],
   [
    "சந்தித்ததில்",
    "in meeting",
    "v",
    "cantittatil"
   ],
   [
    "குழந்தைகள்",
    "children",
    "n",
    "kuḻantaikaḷ"
   ],
   [
    "விஷயம்",
    "matter",
    "n",
    "viṣayam"
   ],
   [
    "பிறந்த",
    "birth",
    "adj",
    "piṟanta"
   ]
  ],
  "grammar": {
   "title": "உன் and உங்கள்: possessive, dative and object forms",
   "summary": "Every case of “you” has a familiar form with உன்- and a polite form with உங்கள்-: உனக்கு பாடல்கள் பிடிக்குமா? and உங்களுக்கு பாடல்கள் பிடிக்குமா? both ask “Do you like songs?”.",
   "body": [
    "The familiar forms are built on **உன்**: dative **உனக்கு**, object **உன்னை**, possessive **உன்**. The polite forms are built on **உங்கள்**: dative **உங்களுக்கு**, object **உங்களை**, possessive **உங்கள்**.",
    "The corpus has the same question in both: **உனக்கு** பாடல்கள் பிடிக்குமா? and **உங்களுக்கு** பாடல்கள் பிடிக்குமா? (Do you like songs?). It also has the same instruction in both: இதை **உன்** பையில் **வை.** and இதை **உங்கள்** பையில் **வையுங்கள்.** (Put this into your bag.). Here both the possessive and the command change.",
    "Object forms: நான் **உன்னை** காதலிக்கிறேன். (I love you.) is familiar, and **உங்களை** சந்தித்ததில் சந்தோஷம். (It was nice meeting you.) is polite.",
    "The polite forms also appear in set phrases such as இது **உங்களுக்கு** சம்பந்தமில்லாத விஷயம் (None of your business) and **உங்களுக்கு** எத்தனை குழந்தைகள்? (How many children do you have?). Keep one level in a sentence: உன் with வை, உங்கள் with வையுங்கள்."
   ],
   "ex": [
    [
     "உனக்கு பாடல்கள் பிடிக்குமா?",
     "uṉakku pāṭalkaḷ piṭikkumā? — Do you like songs? (familiar)"
    ],
    [
     "உங்களுக்கு பாடல்கள் பிடிக்குமா?",
     "uṅkaḷukku pāṭalkaḷ piṭikkumā? — Do you like songs? (polite)"
    ],
    [
     "இதை உன் பையில் வை.",
     "itai uṉ paiyil vai. — Put this into your bag. (familiar)"
    ],
    [
     "இதை உங்கள் பையில் வையுங்கள்.",
     "itai uṅkaḷ paiyil vaiyuṅkaḷ. — Put this into your bag. (polite)"
    ],
    [
     "நான் உன்னை காதலிக்கிறேன்.",
     "nāṉ uṉṉai kātalikkiṟēṉ. — I love you."
    ],
    [
     "உங்களை சந்தித்ததில் சந்தோஷம்.",
     "uṅkaḷai cantittatil cantōṣam. — It was nice meeting you."
    ]
   ],
   "drills": [
    [
     "Ask a friend: Do you like songs?",
     [
      "உனக்கு பாடல்கள் பிடிக்குமா?"
     ]
    ],
    [
     "Ask an older stranger politely: Do you like songs?",
     [
      "உங்களுக்கு பாடல்கள் பிடிக்குமா?"
     ]
    ],
    [
     "Tell your younger brother: Put this into your bag.",
     [
      "இதை உன் பையில் வை."
     ]
    ],
    [
     "Tell a guest politely: Put this into your bag.",
     [
      "இதை உங்கள் பையில் வையுங்கள்."
     ]
    ],
    [
     "Say to someone familiar: I love you.",
     [
      "நான் உன்னை காதலிக்கிறேன்."
     ]
    ],
    [
     "Say politely: It was nice meeting you.",
     [
      "உங்களை சந்தித்ததில் சந்தோஷம்."
     ]
    ]
   ],
   "mistake": [
    "இதை உங்கள் பையில் வை.",
    "இதை உங்கள் பையில் வையுங்கள்.",
    "உங்கள் is the polite possessive and takes the polite command வையுங்கள்; the bare வை goes with உன்."
   ]
  },
  "dialogue": {
   "title": "விருந்தினர்",
   "lines": [
    [
     "A",
     "உங்களை சந்தித்ததில் சந்தோஷம்.",
     "uṅkaḷai cantittatil cantōṣam. — It was nice meeting you. (younger A to older B)"
    ],
    [
     "B",
     "உனக்கு பாடல்கள் பிடிக்குமா?",
     "uṉakku pāṭalkaḷ piṭikkumā? — Do you like songs? (older B to younger A)"
    ],
    [
     "A",
     "எனக்கு பாடல்கள் பிடிக்கும். உங்களுக்கு பாடல்கள் பிடிக்குமா?",
     "eṉakku pāṭalkaḷ piṭikkum. uṅkaḷukku pāṭalkaḷ piṭikkumā? — I like songs. Do you like songs?"
    ],
    [
     "B",
     "இதை உன் பையில் வை.",
     "itai uṉ paiyil vai. — Put this into your bag."
    ],
    [
     "A",
     "உங்கள் பிறந்த நாள் எப்போது ?",
     "uṅkaḷ piṟanta nāḷ eppōtu? — When is your birthday?"
    ],
    [
     "B",
     "உங்களுக்கு எத்தனை குழந்தைகள்?",
     "uṅkaḷukku ettaṉai kuḻantaikaḷ? — How many children do you have?"
    ]
   ],
   "qs": [
    {
     "q": "What does B tell A to put in the bag?",
     "a": [
      "This",
      "இதை",
      "The item"
     ]
    },
    {
     "q": "How does A address B?",
     "a": [
      "With the polite உங்கள்",
      "Politely"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You tell an elderly guest politely to put this into his bag.",
    "criteria": [
     "Uses the possessive உங்கள்",
     "Uses the polite command வையுங்கள்"
    ],
    "model": [
     "இதை உங்கள் பையில் வையுங்கள்.",
     "itai uṅkaḷ paiyil vaiyuṅkaḷ. — Put this into your bag."
    ],
    "evidence": [
     "இதை உங்கள் பையில் வையுங்கள்.",
     "itai uṅkaḷ paiyil vaiyuṅkaḷ. — Put this into your bag."
    ]
   },
   {
    "prompt": "Held back: you tell your younger brother to put this into his bag.",
    "criteria": [
     "Uses the possessive உன்",
     "Uses the bare command வை"
    ],
    "model": [
     "இதை உன் பையில் வை.",
     "itai uṉ paiyil vai. — Put this into your bag."
    ],
    "evidence": [
     "இதை உன் பையில் வை.",
     "itai uṉ paiyil vai. — Put this into your bag."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: polite requests with தயவுசெய்து, மன்னிக்கவும் and the polite command",
  "goal": "Ask for something politely with தயவுசெய்து, மன்னிக்கவும் and the -ுங்கள் command, and tell it apart from the blunt command.",
  "can": [
   "Say தயவுசெய்து உதவுங்கள். (Please help.)",
   "Say மன்னிக்கவும்... to excuse yourself",
   "Say இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள். to a shop assistant"
  ],
  "words": [
   [
    "தயவுசெய்து",
    "please",
    "adv",
    "tayavuceytu"
   ],
   [
    "மன்னிக்கவும்",
    "sorry, excuse me",
    "phrase",
    "maṉṉikkavum"
   ],
   [
    "உதவுங்கள்",
    "help (polite)",
    "v",
    "utavuṅkaḷ"
   ],
   [
    "காட்டுங்கள்",
    "show (polite)",
    "v",
    "kāṭṭuṅkaḷ"
   ],
   [
    "காட்டு",
    "show (familiar)",
    "v",
    "kāṭṭu"
   ],
   [
    "கொஞ்சம்",
    "a little",
    "adv",
    "koñcam"
   ],
   [
    "கேட்காதீர்",
    "do not listen (polite)",
    "v",
    "kēṭkātīr"
   ],
   [
    "வராதே",
    "do not come (familiar)",
    "v",
    "varātē"
   ],
   [
    "திரும்பி",
    "back",
    "adv",
    "tirumpi"
   ],
   [
    "வெளியே",
    "outside",
    "adv",
    "veḷiyē"
   ],
   [
    "செய்யணும்",
    "should do (spoken)",
    "v",
    "ceyyaṇum"
   ],
   [
    "அமருங்கள்",
    "sit (polite)",
    "v",
    "amaruṅkaḷ"
   ]
  ],
  "grammar": {
   "title": "Polite and blunt requests: தயவுசெய்து, மன்னிக்கவும், -ுங்கள் and -ாதீர்",
   "summary": "A polite request combines தயவுசெய்து or மன்னிக்கவும் with a command ending in -ுங்கள், while the blunt command is the bare stem.",
   "body": [
    "The blunt command is the bare stem, and the negative ends in -ாதே: வெளியே **போ!** திரும்பி **வராதே!** (Get out! Don't come back!). A bare stem is also used when asking someone you know well: இன்னும் கொஞ்சம் பெரியதைக் **காட்டு.** (Show me something a little larger.).",
    "The polite command ends in **-ுங்கள்**: இன்னும் கொஞ்சம் பெரியதைக் **காட்டுங்கள்.** (the same request, politely) and **தயவுசெய்து** உதவுங்கள். (Please help.). The polite negative ends in **-ாதீர்**: அவள் சொல்வதைக் **கேட்காதீர்** (Don't listen to her).",
    "**மன்னிக்கவும்...** opens an apology or an attention-getter (Sorry...). In a shop, a service phrase asks what the customer needs: நான் உங்களுக்கு என்ன **செய்யணும்?** (How can I help you?).",
    "Note that தயவுசெய்து alone does not make a verb polite: the corpus also has தயவுசெய்து என்னை தொந்தரவு செய்யாதே, a polite word with a familiar negative. For a courteous request to a stranger use both தயவுசெய்து and -ுங்கள்."
   ],
   "ex": [
    [
     "வெளியே போ! திரும்பி வராதே!",
     "veḷiyē pō! tirumpi varātē! — Get out! Don't come back!"
    ],
    [
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டு.",
     "iṉṉum koñcam periyatai kāṭṭu. — Show me something a little larger. (familiar)"
    ],
    [
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள்.",
     "iṉṉum koñcam periyatai kāṭṭuṅkaḷ. — Show me something a little larger. (polite)"
    ],
    [
     "தயவுசெய்து உதவுங்கள்.",
     "tayavuceytu utavuṅkaḷ. — Please help."
    ],
    [
     "அவள் சொல்வதைக் கேட்காதீர்",
     "avaḷ colvatai kēṭkātīr. — Don't listen to her."
    ],
    [
     "மன்னிக்கவும்...",
     "maṉṉikkavum... — Sorry..."
    ]
   ],
   "drills": [
    [
     "Say to someone you know very well, bluntly: Get out! Don't come back!",
     [
      "வெளியே போ! திரும்பி வராதே!"
     ]
    ],
    [
     "Ask a friend: Show me something a little larger.",
     [
      "இன்னும் கொஞ்சம் பெரியதைக் காட்டு."
     ]
    ],
    [
     "Ask a shop assistant politely: Show me something a little larger.",
     [
      "இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள்."
     ]
    ],
    [
     "Ask strangers politely: Please help.",
     [
      "தயவுசெய்து உதவுங்கள்."
     ]
    ],
    [
     "Tell someone politely: Don't listen to her.",
     [
      "அவள் சொல்வதைக் கேட்காதீர்"
     ]
    ],
    [
     "Excuse yourself to get someone's attention: Sorry...",
     [
      "மன்னிக்கவும்..."
     ]
    ]
   ],
   "mistake": [
    "இன்னும் கொஞ்சம் பெரியதைக் காட்டு தயவுசெய்து.",
    "தயவுசெய்து இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள்.",
    "தயவுசெய்து belongs at the front and goes with the polite command காட்டுங்கள், not the bare stem."
   ]
  },
  "dialogue": {
   "title": "கடையில்",
   "lines": [
    [
     "A",
     "மன்னிக்கவும்...",
     "maṉṉikkavum... — Sorry..."
    ],
    [
     "B",
     "நான் உங்களுக்கு என்ன செய்யணும்?",
     "nāṉ uṅkaḷukku eṉṉa ceyyaṇum? — How can I help you?"
    ],
    [
     "A",
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள்.",
     "iṉṉum koñcam periyatai kāṭṭuṅkaḷ. — Show me something a little larger."
    ],
    [
     "B",
     "தயவுசெய்து இங்கே அமருங்கள்.",
     "tayavuceytu iṅkē amaruṅkaḷ. — Please sit here."
    ],
    [
     "A",
     "நன்றி.",
     "naṉṟi. — Thank you."
    ],
    [
     "B",
     "உங்களை சந்தித்ததில் சந்தோஷம்.",
     "uṅkaḷai cantittatil cantōṣam. — It was nice meeting you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to see?",
     "a": [
      "Something a little larger",
      "A larger one"
     ]
    },
    {
     "q": "How does A get B's attention?",
     "a": [
      "With மன்னிக்கவும்",
      "Sorry"
     ]
    }
   ]
  },
  "text": {
   "title": "உதவி",
   "kind": "Story",
   "paras": [
    [
     "மன்னிக்கவும்... தயவுசெய்து உதவுங்கள்.",
     "maṉṉikkavum... tayavuceytu utavuṅkaḷ. — Sorry... Please help."
    ],
    [
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள். அவள் சொல்வதைக் கேட்காதீர்",
     "iṉṉum koñcam periyatai kāṭṭuṅkaḷ. avaḷ colvatai kēṭkātīr. — Show me something a little larger. Don't listen to her."
    ],
    [
     "நன்றி. உங்களை சந்தித்ததில் சந்தோஷம்.",
     "naṉṟi. uṅkaḷai cantittatil cantōṣam. — Thank you. It was nice meeting you."
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker ask for in the first paragraph?",
     "a": [
      "Help",
      "Please help"
     ]
    },
    {
     "q": "Which word opens the polite apology?",
     "a": [
      "மன்னிக்கவும்",
      "Sorry"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask a shop assistant you do not know to show you something a little larger. Be polite.",
    "criteria": [
     "Uses the polite command காட்டுங்கள்",
     "Does not use the bare stem காட்டு"
    ],
    "model": [
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள்.",
     "iṉṉum koñcam periyatai kāṭṭuṅkaḷ. — Show me something a little larger."
    ],
    "evidence": [
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள்.",
     "iṉṉum koñcam periyatai kāṭṭuṅkaḷ. — Show me something a little larger."
    ]
   },
   {
    "prompt": "You ask your younger sister to show you something a little larger.",
    "criteria": [
     "Uses the bare stem காட்டு",
     "Does not use -ுங்கள்"
    ],
    "model": [
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டு.",
     "iṉṉum koñcam periyatai kāṭṭu. — Show me something a little larger."
    ],
    "evidence": [
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டு.",
     "iṉṉum koñcam periyatai kāṭṭu. — Show me something a little larger."
    ]
   },
   {
    "prompt": "Held back: you call out to strangers and politely ask them to help.",
    "criteria": [
     "Uses தயவுசெய்து",
     "Uses the polite command உதவுங்கள்"
    ],
    "model": [
     "தயவுசெய்து உதவுங்கள்.",
     "tayavuceytu utavuṅkaḷ. — Please help."
    ],
    "evidence": [
     "தயவுசெய்து உதவுங்கள்.",
     "tayavuceytu utavuṅkaḷ. — Please help."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Adding and concluding: மேலும், கூடுதலாக, அதனால், இறுதியாக",
  "goal": "Add points and draw conclusions in formal Tamil with மேலும், கூடுதலாக, அதனால், ஆகையால் and இறுதியாக.",
  "can": [
   "Add a point with மேலும் or கூடுதலாக",
   "Draw a result with அதனால் or ஆகையால்",
   "Close with இறுதியாக"
  ],
  "words": [
   [
    "கூடுதலாக",
    "in addition",
    "adv",
    "kūṭutalāka"
   ],
   [
    "அதனால்",
    "so, because of that",
    "adv",
    "ataṉāl"
   ],
   [
    "ஆகையால்",
    "therefore",
    "adv",
    "ākaiyāl"
   ],
   [
    "இறுதியாக",
    "finally",
    "adv",
    "iṟutiyāka"
   ],
   [
    "இணைந்துள்ளது",
    "is connected",
    "v",
    "iṇaintuḷḷatu"
   ],
   [
    "சாத்தியமே",
    "is possible",
    "adj",
    "cāttiyamē"
   ],
   [
    "அனிமேஷன்",
    "animation",
    "n",
    "aṉimēṣaṉ"
   ],
   [
    "பயன்படுத்தப்படுகிறது",
    "is used",
    "v",
    "payaṉpaṭuttappaṭukiṟatu"
   ],
   [
    "நெகிழ்வான",
    "flexible",
    "adj",
    "nekiḻvāṉa"
   ],
   [
    "கட்டுப்பாடுகளும்",
    "restrictions too",
    "n",
    "kaṭṭuppāṭukaḷum"
   ],
   [
    "வரம்பை",
    "limit",
    "n",
    "varampai"
   ],
   [
    "அவசியம்",
    "essential",
    "adj",
    "avaciyam"
   ],
   [
    "மறைக்கப்",
    "hidden",
    "adj",
    "maṟaikkap"
   ]
  ],
  "grammar": {
   "title": "Adding and concluding: மேலும், கூடுதலாக, அதனால், ஆகையால், இறுதியாக",
   "summary": "Formal Tamil adds a point with மேலும் or கூடுதலாக, gives a result with அதனால் or ஆகையால், and closes with இறுதியாக.",
   "body": [
    "**மேலும்** adds a further statement: கணினிகளில் அதிநவீன அனிமேஷன்களை உருவாக்க முடியும் **மேலும்** இந்த வகையான அனிமேஷன் தொலைக்காட்சி மற்றும் படங்களில் அதிகளவில் பயன்படுத்தப்படுகிறது. (Advanced animations can be created on computers and, moreover, this kind of animation is increasingly used in television and films.). **கூடுதலாக** opens a sentence in the same way: **கூடுதலாக** நெகிழ்வான வேலை நேரத்தின் சாத்தியத்துடன் குறைவான நேரக் கட்டுப்பாடுகளும் உள்ளன. (In addition, with flexible working hours there are fewer time restrictions.).",
    "**அதனால்** gives a result: ஒநேகா ஏரியும் வோல்காவுடன் இணைந்துள்ளது **அதனால்** ரஷ்யா வழியாக காஸ்பியன் கடலிலிருந்து வருவது இன்னமும் சாத்தியமே. (Lake Onega is also connected to the Volga, so it is still possible to come from Russia via the Caspian Sea.). **ஆகையால்** says “therefore” and follows a general statement, as in … மாறுபடும் **ஆகையால்** உங்கள் வரம்பை நீங்கள் அறிந்திருத்தல் அவசியம். (… varies, therefore it is essential to know your limit.).",
    "**இறுதியாக** closes a sequence: டோம் **இறுதியாக** நாம் அவனிடம் கேட்டதைச் செய்து முடித்தான். (Tom finally did what we asked him to do.).",
    "The earlier unit taught எனவே and சுருக்கமாக; அதனால் and ஆகையால் are alternatives for conclusions, while மேலும் and கூடுதலாக add. Use the adding words before the next point and the concluding ones before the result."
   ],
   "ex": [
    [
     "ஒநேகா ஏரியும் வோல்காவுடன் இணைந்துள்ளது அதனால் ரஷ்யா வழியாக காஸ்பியன் கடலிலிருந்து வருவது இன்னமும் சாத்தியமே",
     "onēkā ēriyum vōlkāvuṭaṉ iṇaintuḷḷatu ataṉāl raṣyā vaḻiyāka kāspiyaṉ kaṭalilirunṭu varuvatu iṉṉamum cāttiyamē. — Lake Onega is also connected to the Volga, so it is still possible to come from Russia via the Caspian Sea."
    ],
    [
     "கணினிகளில் அதிநவீன அனிமேஷன்களை உருவாக்க முடியும் மேலும் இந்த வகையான அனிமேஷன் தொலைக்காட்சி மற்றும் படங்களில் அதிகளவில் பயன்படுத்தப்படுகிறது",
     "kaṇiṉikaḷil atinavīṉa aṉimēṣaṉkaḷai uruvākka muṭiyum mēlum inta vakaiyāṉa aṉimēṣaṉ tolaikkāṭci maṟṟum paṭaṅkaḷil atikaḷavil payaṉpaṭuttappaṭukiṟatu. — Advanced animations can be created on computers and, moreover, this kind of animation is increasingly used in television and films."
    ],
    [
     "கூடுதலாக நெகிழ்வான வேலை நேரத்தின் சாத்தியத்துடன் குறைவான நேரக் கட்டுப்பாடுகளும் உள்ளன ப்ரெமர் 1998",
     "kūṭutalāka nekiḻvāṉa vēlai nērattiṉ cāttiyattuṭaṉ kuṟaivāṉa nērak kaṭṭuppāṭukaḷum uḷḷaṉa premar 1998. — In addition, with the possibility of flexible working hours there are fewer time restrictions. (Bremer 1998)"
    ],
    [
     "ஆல்கஹால் பானத்தை மிதமான அளவில் குடிக்கவும் ஆல்கஹாலின் பாதிப்பு ஒருவருக்கொருவர் மாறுபடும் ஆகையால் உங்கள் வரம்பை நீங்கள் அறிந்திருத்தல் அவசியம்",
     "ālkahōl pāṉattai mitamāṉa aḷavil kuṭikkavum ālkahōliṉ pātippu oruvarukkoruvar māṟupaṭum ākaiyāl uṅkaḷ varampai nīṅkaḷ aṟintiruttal avaciyam. — Drink alcohol in moderation. Its effect varies from person to person, therefore it is essential that you know your limit."
    ],
    [
     "டோம் இறுதியாக நாம் அவனிடம் கேட்டதைச் செய்து முடித்தான்",
     "ṭōm iṟutiyāka nām avaṉiṭam kēṭṭataic ceytu muṭittāṉ. — Tom finally did what we asked him to do."
    ],
    [
     "அவை சாதாரணமாக உயர் அலைவரிசை மற்றும் சிறந்த பணித்தரத்தையும் வழங்குகின்றன அவை மறைக்கப் பட்டுள்ளன அதனால் வேவு பார்ப்பது கடினம்",
     "avai cātāraṇamāka uyar alaivarici maṟṟum ciṟanta paṇittarattaiyum vaḻaṅkukiṉṟaṉa avai maṟaikkap paṭṭuḷḷaṉa ataṉāl vēvu pārppatu kaṭiṉam. — They normally offer higher bandwidth and better quality of service. They are concealed, so it is hard to spy on them."
    ]
   ],
   "drills": [
    [
     "Write the word meaning “moreover” that joins the two statements about animations.",
     [
      "மேலும்"
     ]
    ],
    [
     "Write the sentence-opening word meaning “in addition” in: ___ நெகிழ்வான வேலை நேரத்தின் சாத்தியத்துடன் குறைவான நேரக் கட்டுப்பாடுகளும் உள்ளன.",
     [
      "கூடுதலாக"
     ]
    ],
    [
     "Write the word meaning “so” in: ஒநேகா ஏரியும் வோல்காவுடன் இணைந்துள்ளது ___ ரஷ்யா வழியாக … வருவது இன்னமும் சாத்தியமே.",
     [
      "அதனால்"
     ]
    ],
    [
     "Write the word meaning “therefore” in the sentence about knowing your limit.",
     [
      "ஆகையால்"
     ]
    ],
    [
     "Write the word meaning “finally” in: டோம் ___ நாம் அவனிடம் கேட்டதைச் செய்து முடித்தான்.",
     [
      "இறுதியாக"
     ]
    ],
    [
     "Write in Tamil: Tom finally did what we asked him to do.",
     [
      "டோம் இறுதியாக நாம் அவனிடம் கேட்டதைச் செய்து முடித்தான்"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "காரணமும் விளைவும்",
   "lines": [
    [
     "A",
     "ஒநேகா ஏரியும் வோல்காவுடன் இணைந்துள்ளது.",
     "onēkā ēriyum vōlkāvuṭaṉ iṇaintuḷḷatu. — Lake Onega is also connected to the Volga."
    ],
    [
     "B",
     "அதனால் ரஷ்யா வழியாக வருவது இன்னமும் சாத்தியமே.",
     "ataṉāl raṣyā vaḻiyāka varuvatu iṉṉamum cāttiyamē. — So it is still possible to come via Russia."
    ],
    [
     "A",
     "கணினிகளில் அதிநவீன அனிமேஷன்களை உருவாக்க முடியும்.",
     "kaṇiṉikaḷil atinavīṉa aṉimēṣaṉkaḷai uruvākka muṭiyum. — Advanced animations can be created on computers."
    ],
    [
     "B",
     "மேலும் இந்த வகையான அனிமேஷன் அதிகளவில் பயன்படுத்தப்படுகிறது.",
     "mēlum inta vakaiyāṉa aṉimēṣaṉ atikaḷavil payaṉpaṭuttappaṭukiṟatu. — And this kind of animation is increasingly used."
    ],
    [
     "A",
     "டோம் இறுதியாக நாம் அவனிடம் கேட்டதைச் செய்து முடித்தான்.",
     "ṭōm iṟutiyāka nām avaṉiṭam kēṭṭataic ceytu muṭittāṉ. — Tom finally did what we asked him to do."
    ],
    [
     "B",
     "நன்றி.",
     "naṉṟi. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Why is it still possible to come via Russia?",
     "a": [
      "Lake Onega is connected to the Volga",
      "Because of the connection to the Volga"
     ]
    },
    {
     "q": "What did Tom finally do?",
     "a": [
      "What we asked him to do",
      "What they asked"
     ]
    }
   ]
  },
  "text": {
   "title": "கூடுதல் குறிப்புகள்",
   "kind": "Article",
   "paras": [
    [
     "கணினிகளில் அதிநவீன அனிமேஷன்களை உருவாக்க முடியும் மேலும் இந்த வகையான அனிமேஷன் தொலைக்காட்சி மற்றும் படங்களில் அதிகளவில் பயன்படுத்தப்படுகிறது",
     "kaṇiṉikaḷil atinavīṉa aṉimēṣaṉkaḷai uruvākka muṭiyum mēlum inta vakaiyāṉa aṉimēṣaṉ tolaikkāṭci maṟṟum paṭaṅkaḷil atikaḷavil payaṉpaṭuttappaṭukiṟatu. — Advanced animations can be created on computers and, moreover, this kind of animation is increasingly used in television and films."
    ],
    [
     "கூடுதலாக நெகிழ்வான வேலை நேரத்தின் சாத்தியத்துடன் குறைவான நேரக் கட்டுப்பாடுகளும் உள்ளன ப்ரெமர் 1998",
     "kūṭutalāka nekiḻvāṉa vēlai nērattiṉ cāttiyattuṭaṉ kuṟaivāṉa nērak kaṭṭuppāṭukaḷum uḷḷaṉa premar 1998. — In addition, with the possibility of flexible working hours there are fewer time restrictions. (Bremer 1998)"
    ],
    [
     "ஒநேகா ஏரியும் வோல்காவுடன் இணைந்துள்ளது அதனால் ரஷ்யா வழியாக காஸ்பியன் கடலிலிருந்து வருவது இன்னமும் சாத்தியமே",
     "onēkā ēriyum vōlkāvuṭaṉ iṇaintuḷḷatu ataṉāl raṣyā vaḻiyāka kāspiyaṉ kaṭalilirunṭu varuvatu iṉṉamum cāttiyamē. — Lake Onega is also connected to the Volga, so it is still possible to come from Russia via the Caspian Sea."
    ]
   ],
   "qs": [
    {
     "q": "Which word adds the point about flexible working hours?",
     "a": [
      "கூடுதலாக",
      "In addition"
     ]
    },
    {
     "q": "Which word gives the result about Lake Onega?",
     "a": [
      "அதனால்",
      "So"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text (120–150 words) on one topic that adds points, gives results and closes with a final remark. Use மேலும் or கூடுதலாக to add, அதனால் or ஆகையால் for the result, and இறுதியாக to finish.",
   "sub": "A good answer adds with மேலும் or கூடுதலாக, gives a result with அதனால் or ஆகையால், and closes with இறுதியாக.",
   "use": [
    "அதனால்",
    "இறுதியாக"
   ],
   "model": [
    "கணினிகள் இன்று நமது வாழ்க்கையின் ஒரு முக்கியமான பகுதியாக உள்ளன. அவற்றைக் கொண்டு அதிநவீன அனிமேஷன்களை உருவாக்க முடியும். மேலும், இந்த வகையான அனிமேஷன் தொலைக்காட்சி மற்றும் படங்களில் அதிகளவில் பயன்படுத்தப்படுகிறது. அதனால், முன்பு பல மாதங்கள் எடுத்த வேலையை இப்போது சில வாரங்களில் முடிக்க முடிகிறது.\n\nகல்வியில் கூட கணினிகள் பெரிதும் உதவுகின்றன. கடினமான பாடங்கள் படங்கள் மூலம் எளிதாக விளக்கப்படுகின்றன. கூடுதலாக, மாணவர்கள் வீட்டில் இருந்து ஒரு பாடத்தை மீண்டும் மீண்டும் பார்க்கலாம். ஆகையால், வகுப்பில் கேள்வி கேட்கத் தயங்கும் மாணவர்களுக்கு இது பயனுள்ளதாக இருக்கிறது.\n\nஆனால் சில பிரச்சினைகள் உள்ளன. எல்லா வீடுகளிலும் கணினி அல்லது இணைய வசதி இல்லை. அதனால், சில மாணவர்கள் மற்றவர்களை விட மெதுவாக முன்னேறலாம். மேலும், நீண்ட நேரம் திரையைப் பார்ப்பது கண்களுக்கு நல்லது அல்ல. ஆகையால், பள்ளிகள் எல்லா மாணவர்களுக்கும் கணினி வசதியை வழங்க வேண்டும்; பெற்றோர்கள் தங்கள் குழந்தைகளின் கணினி நேரத்தைக் கவனிக்க வேண்டும்.\n\nஇறுதியாக, ஒரு விஷயம் முக்கியமானது: கணினி ஒரு கருவி மட்டுமே. அது ஒரு நல்ல ஆசிரியரின் இடத்தைப் பிடிக்க முடியாது. நாம் அதை எதற்காகப் பயன்படுத்துகிறோம் என்பதை நினைவில் கொள்ள வேண்டும்.",
    "The model stays on one topic, computers: it adds with மேலும் and கூடுதலாக, gives results with அதனால் and ஆகையால், and closes with இறுதியாக."
   ]
  }
 }
]);
