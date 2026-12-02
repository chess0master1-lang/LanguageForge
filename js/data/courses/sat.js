import { makeCourse } from './_make.js';
import { advBlock } from './_adv.js';

// Santali A1–A2 foundation course: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs)
// from the language's licensed corpora; every target-language string attested by scripts/curriculum/attest.mjs (96% of its sentences are quoted verbatim from the corpora, the rest composed from attested words).
// Model-assisted authoring; awaiting native-speaker review.
const b = advBlock('sat', 1, [
 {
  "level": "A1",
  "title": "Greetings and names",
  "goal": "Greet someone, introduce yourself as Tom, and close a first meeting.",
  "can": [
   "Use ᱡᱚᱦᱟᱨ to greet a friend.",
   "Recognize ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ and give the attested introduction."
  ],
  "words": [
   [
    "ᱡᱚᱦᱟᱨ",
    "hello",
    "phrase"
   ],
   [
    "ᱤᱧ",
    "I; my in the greeting",
    "phrase"
   ],
   [
    "ᱜᱟᱛᱮ",
    "friend",
    "n"
   ],
   [
    "ᱤᱧᱟᱜ",
    "my",
    "phrase"
   ],
   [
    "ᱧᱩᱛᱩᱢ",
    "name",
    "n"
   ],
   [
    "ᱫᱚ",
    "emphasis marker",
    "particle"
   ],
   [
    "ᱠᱟᱱᱟ",
    "is",
    "v"
   ],
   [
    "ᱥᱟᱨᱦᱟᱣ",
    "thank you",
    "phrase"
   ],
   [
    "ᱥᱟᱹᱜᱩᱱ ᱧᱤᱱᱫᱟᱹ",
    "good night",
    "phrase"
   ],
   [
    "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ",
    "great",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Introducing a name with a possessive phrase",
   "summary": "ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟ ᱾ means “My name's Tom.” and illustrates introducing a name with a possessive phrase.",
   "body": [
    "Learn **ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ** as “my name”: the possessor comes before the noun. This agrees with the supplied WALS feature Genitive-Noun. The attested example is **ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟ ᱾** (“My name's Tom.”).",
    "For the first introduction, learn the whole sentence. **ᱫᱚ** follows the name phrase, and **ᱠᱟᱱᱟ** comes after Tom; keep that order. The attested example is **ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟ ᱾** (“My name's Tom.”).",
    "The question addresses the listener, whereas the introduction speaks about the speaker’s name. Learn **ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ** as a complete question before practising the response. The attested example is **ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?** (“Who are you?”)."
   ],
   "ex": [
    [
     "ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟ ᱾",
     "My name's Tom."
    ],
    [
     "ᱡᱚᱦᱟᱨ, ᱤᱧ ᱜᱟᱛᱮ!",
     "Hi, my friend!"
    ],
    [
     "ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?",
     "Who are you?"
    ],
    [
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ],
    [
     "ᱥᱟᱹᱜᱩᱱ ᱧᱤᱱᱫᱟᱹ !",
     "Good night!"
    ],
    [
     "ᱪᱮᱫ ᱩᱱᱤ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟᱭ?",
     "Is he Tom?"
    ]
   ],
   "drills": [
    [
     "Say in Santali: My name's Tom.",
     [
      "ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Hi, my friend!",
     [
      "ᱡᱚᱦᱟᱨ, ᱤᱧ ᱜᱟᱛᱮ!"
     ]
    ],
    [
     "Say in Santali: Who are you?",
     [
      "ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?"
     ]
    ],
    [
     "Say in Santali: Great, thanks.",
     [
      "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾"
     ]
    ],
    [
     "Say in Santali: Good night!",
     [
      "ᱥᱟᱹᱜᱩᱱ ᱧᱤᱱᱫᱟᱹ !"
     ]
    ],
    [
     "Say in Santali: Is he Tom?",
     [
      "ᱪᱮᱫ ᱩᱱᱤ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟᱭ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting a friend in the evening",
   "lines": [
    [
     "A",
     "ᱡᱚᱦᱟᱨ, ᱤᱧ ᱜᱟᱛᱮ!",
     "Hi, my friend!"
    ],
    [
     "B",
     "ᱡᱚᱦᱟᱨ, ᱤᱧ ᱜᱟᱛᱮ!",
     "Hi, my friend!"
    ],
    [
     "A",
     "ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?",
     "Who are you?"
    ],
    [
     "B",
     "ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟ ᱾",
     "My name's Tom."
    ],
    [
     "A",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ],
    [
     "B",
     "ᱥᱟᱹᱜᱩᱱ ᱧᱤᱱᱫᱟᱹ !",
     "Good night!"
    ]
   ],
   "qs": [
    {
     "q": "What name does B give?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Finding out who and where",
  "goal": "Ask short questions about people and missing belongings.",
  "can": [
   "Ask who someone is with ᱚᱠᱚᱭ.",
   "Recognize ᱚᱠᱟ ᱮᱱᱟ in questions about a cup and a book."
  ],
  "words": [
   [
    "ᱟᱢ",
    "you",
    "phrase"
   ],
   [
    "ᱚᱠᱚᱭ",
    "who",
    "phrase"
   ],
   [
    "ᱠᱟᱱᱟᱢ",
    "are, addressing one person",
    "v"
   ],
   [
    "ᱠᱚᱯ",
    "cup",
    "n"
   ],
   [
    "ᱯᱚᱛᱚᱵ",
    "book",
    "n"
   ],
   [
    "ᱚᱠᱟ ᱮᱱᱟ",
    "where is it",
    "phrase"
   ],
   [
    "ᱚᱱᱟ",
    "that",
    "phrase"
   ],
   [
    "ᱛᱤᱧ ᱡᱷᱚᱜ",
    "when",
    "phrase"
   ],
   [
    "ᱟᱢᱟᱜ",
    "your",
    "phrase"
   ],
   [
    "ᱪᱟᱹᱠᱨᱤ",
    "job",
    "n"
   ],
   [
    "ᱪᱮᱫ ᱞᱮᱠᱷᱟᱱᱟᱜ",
    "how, in the job question",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Question words inside the question",
   "summary": "ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ? means “Who are you?” and illustrates question words inside the question.",
   "body": [
    "In this identity question, **ᱚᱠᱚᱭ** comes after **ᱟᱢ ᱫᱚ**. The supplied WALS feature says the interrogative phrase is not initial; this short example lets you practise that order. The attested example is **ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?** (“Who are you?”).",
    "Name the missing item first. In **ᱤᱧᱟᱜ ᱠᱚᱯ**, “my” precedes “cup”; the question phrase **ᱚᱠᱟ ᱮᱱᱟ** follows it. The attested example is **ᱤᱧᱟᱜ ᱠᱚᱯ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ ?** (“Where's my cup?”).",
    "The time question also begins with what is being discussed: **ᱚᱱᱟ**, “that”. Learn **ᱛᱤᱧ ᱡᱷᱚᱜ** in this complete question, rather than moving it to the front. The attested example is **ᱚᱱᱟ ᱫᱚ ᱛᱤᱧ ᱡᱷᱚᱜ ?** (“When was that?”)."
   ],
   "ex": [
    [
     "ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?",
     "Who are you?"
    ],
    [
     "ᱤᱧᱟᱜ ᱠᱚᱯ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ ?",
     "Where's my cup?"
    ],
    [
     "ᱤᱧᱟᱜ ᱯᱚᱛᱚᱵ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ?",
     "Where's my book?"
    ],
    [
     "ᱚᱱᱟ ᱫᱚ ᱛᱤᱧ ᱡᱷᱚᱜ ?",
     "When was that?"
    ],
    [
     "ᱟᱢᱟᱜ ᱪᱟᱹᱠᱨᱤ ᱪᱮᱫ ᱞᱮᱠᱷᱟᱱᱟᱜ ᱠᱟᱱᱟ ?",
     "How's your job?"
    ],
    [
     "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾",
     "Tom's cup is empty."
    ]
   ],
   "drills": [
    [
     "Say in Santali: Who are you?",
     [
      "ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?"
     ]
    ],
    [
     "Say in Santali: Where's my cup?",
     [
      "ᱤᱧᱟᱜ ᱠᱚᱯ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ ?"
     ]
    ],
    [
     "Say in Santali: Where's my book?",
     [
      "ᱤᱧᱟᱜ ᱯᱚᱛᱚᱵ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ?"
     ]
    ],
    [
     "Say in Santali: When was that?",
     [
      "ᱚᱱᱟ ᱫᱚ ᱛᱤᱧ ᱡᱷᱚᱜ ?"
     ]
    ],
    [
     "Say in Santali: How's your job?",
     [
      "ᱟᱢᱟᱜ ᱪᱟᱹᱠᱨᱤ ᱪᱮᱫ ᱞᱮᱠᱷᱟᱱᱟᱜ ᱠᱟᱱᱟ ?"
     ]
    ],
    [
     "Say in Santali: Tom's cup is empty.",
     [
      "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Finding belongings at a first meeting",
   "lines": [
    [
     "A",
     "ᱟᱢ ᱫᱚ ᱚᱠᱚᱭ ᱠᱟᱱᱟᱢ?",
     "Who are you?"
    ],
    [
     "B",
     "ᱤᱧᱟᱜ ᱧᱩᱛᱩᱢ ᱫᱚ ᱴᱚᱢ ᱠᱟᱱᱟ ᱾",
     "My name's Tom."
    ],
    [
     "A",
     "ᱤᱧᱟᱜ ᱠᱚᱯ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ ?",
     "Where's my cup?"
    ],
    [
     "B",
     "ᱱᱚᱶᱟ ᱚᱱᱰᱮ ᱢᱮᱱᱟᱜᱼᱟ ᱾",
     "It is over there."
    ],
    [
     "A",
     "ᱤᱧᱟᱜ ᱯᱚᱛᱚᱵ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ?",
     "Where's my book?"
    ],
    [
     "B",
     "ᱱᱚᱶᱟ ᱚᱱᱰᱮ ᱢᱮᱱᱟᱜᱼᱟ ᱾",
     "It is over there."
    ]
   ],
   "qs": [
    {
     "q": "Which two belongings does A ask about?",
     "a": [
      "A cup and a book"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Food and drink",
  "goal": "Talk about fruit, vegetables, oil, and a drink using short everyday sentences.",
  "can": [
   "Say that oil is needed with ᱥᱩᱱᱩᱢ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ.",
   "Recognize fruit and vegetable statements using ᱡᱚ and ᱯᱩᱨᱵᱷᱟᱹ."
  ],
  "words": [
   [
    "ᱥᱩᱱᱩᱢ",
    "oil",
    "n"
   ],
   [
    "ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ",
    "I need, in the oil sentence",
    "phrase"
   ],
   [
    "ᱡᱚ",
    "fruit",
    "n"
   ],
   [
    "ᱟᱹᱠᱷᱨᱤᱧᱟᱭ",
    "sells",
    "v"
   ],
   [
    "ᱟᱹᱲᱩ",
    "potatoes",
    "n"
   ],
   [
    "ᱯᱩᱨᱵᱷᱟᱹ",
    "vegetables",
    "n"
   ],
   [
    "ᱠᱚ",
    "plural marker",
    "particle"
   ],
   [
    "ᱧᱩᱭ",
    "drink",
    "v"
   ],
   [
    "ᱥᱮ",
    "question marker in the drink question",
    "particle"
   ],
   [
    "ᱥᱤᱵᱤᱞ",
    "delicious",
    "adj"
   ],
   [
    "ᱠᱚᱢ",
    "low; little",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Putting the thing before the predicate",
   "summary": "ᱤᱧ ᱥᱩᱱᱩᱢ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱾ means “I need oil.” and illustrates putting the thing before the predicate.",
   "body": [
    "The supplied WALS feature gives basic Subject-Object-Verb order. Here Tom is the subject, **ᱡᱚ** is the fruit being sold, and **ᱟᱹᱠᱷᱨᱤᱧᱟᱭ** is the final selling verb. The attested example is **ᱴᱚᱢ ᱡᱚ ᱟᱹᱠᱷᱨᱤᱧᱟᱭ ᱾** (“Tom sells fruit.”).",
    "In the need statement, the thing needed, **ᱥᱩᱱᱩᱢ**, comes before **ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ**. Learn this short statement as a useful complete expression. The attested example is **ᱤᱧ ᱥᱩᱱᱩᱢ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱾** (“I need oil.”).",
    "The oil description also names the thing first. **ᱥᱩᱱᱩᱢ** precedes **ᱠᱚᱢ ᱜᱮᱭᱟ**; this example describes a quantity rather than an action. The attested example is **ᱥᱩᱱᱩᱢ ᱠᱚᱢ ᱜᱮᱭᱟ ᱾** (“The oil is low.”)."
   ],
   "ex": [
    [
     "ᱤᱧ ᱥᱩᱱᱩᱢ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱾",
     "I need oil."
    ],
    [
     "ᱴᱚᱢ ᱡᱚ ᱟᱹᱠᱷᱨᱤᱧᱟᱭ ᱾",
     "Tom sells fruit."
    ],
    [
     "ᱟᱹᱲᱩ ᱠᱚ ᱫᱚ ᱯᱩᱨᱵᱷᱟᱹ ᱠᱟᱱᱟ ᱾",
     "Potatoes are vegetables."
    ],
    [
     "ᱟᱢ ᱧᱩᱭ ᱜᱮᱭᱟᱢ ᱥᱮ ?",
     "Do you drink?"
    ],
    [
     "ᱛᱤᱱᱟᱹᱜ ᱥᱤᱵᱤᱞ ᱜᱮᱭᱟ !",
     "How delicious!"
    ],
    [
     "ᱥᱩᱱᱩᱢ ᱠᱚᱢ ᱜᱮᱭᱟ ᱾",
     "The oil is low."
    ]
   ],
   "drills": [
    [
     "Say in Santali: I need oil.",
     [
      "ᱤᱧ ᱥᱩᱱᱩᱢ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom sells fruit.",
     [
      "ᱴᱚᱢ ᱡᱚ ᱟᱹᱠᱷᱨᱤᱧᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Potatoes are vegetables.",
     [
      "ᱟᱹᱲᱩ ᱠᱚ ᱫᱚ ᱯᱩᱨᱵᱷᱟᱹ ᱠᱟᱱᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Do you drink?",
     [
      "ᱟᱢ ᱧᱩᱭ ᱜᱮᱭᱟᱢ ᱥᱮ ?"
     ]
    ],
    [
     "Say in Santali: How delicious!",
     [
      "ᱛᱤᱱᱟᱹᱜ ᱥᱤᱵᱤᱞ ᱜᱮᱭᱟ !"
     ]
    ],
    [
     "Say in Santali: The oil is low.",
     [
      "ᱥᱩᱱᱩᱢ ᱠᱚᱢ ᱜᱮᱭᱟ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking supplies before a meal",
   "lines": [
    [
     "A",
     "ᱥᱩᱱᱩᱢ ᱠᱚᱢ ᱜᱮᱭᱟ ᱾",
     "The oil is low."
    ],
    [
     "B",
     "ᱤᱧ ᱥᱩᱱᱩᱢ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱾",
     "I need oil."
    ],
    [
     "A",
     "ᱴᱚᱢ ᱡᱚ ᱟᱹᱠᱷᱨᱤᱧᱟᱭ ᱾",
     "Tom sells fruit."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ],
    [
     "A",
     "ᱟᱢ ᱧᱩᱭ ᱜᱮᱭᱟᱢ ᱥᱮ ?",
     "Do you drink?"
    ],
    [
     "B",
     "ᱵᱟᱝ",
     "No."
    ]
   ],
   "qs": [
    {
     "q": "What supply is low?",
     "a": [
      "Oil"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Places and getting around",
  "goal": "Recognize locations and simple directions involving home, school, and a tree.",
  "can": [
   "Recognize ᱨᱮ after a place noun.",
   "Follow the school direction with ᱟᱥᱲᱟ ᱛᱮ."
  ],
  "words": [
   [
    "ᱚᱲᱟᱜ",
    "home; house",
    "n"
   ],
   [
    "ᱨᱮ",
    "in; on; at",
    "particle"
   ],
   [
    "ᱟᱥᱲᱟ",
    "school",
    "n"
   ],
   [
    "ᱛᱮ",
    "to, in the school direction",
    "particle"
   ],
   [
    "ᱪᱟᱞᱟᱜ",
    "go",
    "v"
   ],
   [
    "ᱫᱟᱭᱟᱠᱟᱛᱮ",
    "please",
    "adv"
   ],
   [
    "ᱫᱟᱨᱮ",
    "tree",
    "n"
   ],
   [
    "ᱦᱟᱹᱬᱩ",
    "monkey",
    "n"
   ],
   [
    "ᱚᱱᱰᱮ",
    "over there",
    "adv"
   ],
   [
    "ᱠᱚᱲᱟ",
    "boy",
    "n"
   ],
   [
    "ᱢᱮᱱᱟᱭᱟ",
    "is there, of a person or animal",
    "v"
   ]
  ],
  "grammar": {
   "title": "Postpositions after place nouns",
   "summary": "ᱡᱚᱦᱟᱨ, ᱪᱮᱫ ᱴᱚᱢ ᱚᱲᱟᱜ ᱨᱮ ᱢᱮᱱᱟᱭᱟ? means “Hello, is Tom home?” and illustrates postpositions after place nouns.",
   "body": [
    "The place **ᱚᱲᱟᱜ** comes before **ᱨᱮ**. This is the order described by the supplied WALS feature Postpositions: the location word follows its noun. The attested example is **ᱡᱚᱦᱟᱨ, ᱪᱮᱫ ᱴᱚᱢ ᱚᱲᱟᱜ ᱨᱮ ᱢᱮᱱᱟᱭᱟ?** (“Hello, is Tom home?”).",
    "The same order appears in **ᱫᱟᱨᱮ ᱨᱮ**, “in the tree”. Practise the noun and its following location word together. The attested example is **ᱦᱟᱹᱬᱩ ᱫᱚ ᱫᱟᱨᱮ ᱨᱮ ᱢᱮᱱᱟᱭᱟ ᱾** (“The monkey is in the tree.”).",
    "In this direction, **ᱛᱮ** follows **ᱟᱥᱲᱟ**. Keep **ᱟᱥᱲᱟ ᱛᱮ** together and learn the complete request before trying the drill. The attested example is **ᱫᱟᱭᱟᱠᱟᱛᱮ ᱟᱥᱲᱟ ᱛᱮ ᱪᱟᱞᱟᱜ ᱢᱮ ᱾** (“Please go to school.”)."
   ],
   "ex": [
    [
     "ᱡᱚᱦᱟᱨ, ᱪᱮᱫ ᱴᱚᱢ ᱚᱲᱟᱜ ᱨᱮ ᱢᱮᱱᱟᱭᱟ?",
     "Hello, is Tom home?"
    ],
    [
     "ᱫᱟᱭᱟᱠᱟᱛᱮ ᱟᱥᱲᱟ ᱛᱮ ᱪᱟᱞᱟᱜ ᱢᱮ ᱾",
     "Please go to school."
    ],
    [
     "ᱦᱟᱹᱬᱩ ᱫᱚ ᱫᱟᱨᱮ ᱨᱮ ᱢᱮᱱᱟᱭᱟ ᱾",
     "The monkey is in the tree."
    ],
    [
     "ᱠᱚᱲᱟ ᱫᱚ ᱚᱱᱰᱮ ᱢᱮᱱᱟᱭᱟ ᱾",
     "The boy is over there."
    ],
    [
     "ᱩᱱᱤ ᱚᱲᱟᱜ ᱛᱮ ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ ᱾",
     "She went home."
    ],
    [
     "ᱤᱧ ᱟᱥᱲᱟ ᱛᱤᱧ ᱪᱟᱞᱟᱜ ᱠᱟᱱᱟ ᱾",
     "I am going to school."
    ]
   ],
   "drills": [
    [
     "Say in Santali: Hello, is Tom home?",
     [
      "ᱡᱚᱦᱟᱨ, ᱪᱮᱫ ᱴᱚᱢ ᱚᱲᱟᱜ ᱨᱮ ᱢᱮᱱᱟᱭᱟ?"
     ]
    ],
    [
     "Say in Santali: Please go to school.",
     [
      "ᱫᱟᱭᱟᱠᱟᱛᱮ ᱟᱥᱲᱟ ᱛᱮ ᱪᱟᱞᱟᱜ ᱢᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: The monkey is in the tree.",
     [
      "ᱦᱟᱹᱬᱩ ᱫᱚ ᱫᱟᱨᱮ ᱨᱮ ᱢᱮᱱᱟᱭᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: The boy is over there.",
     [
      "ᱠᱚᱲᱟ ᱫᱚ ᱚᱱᱰᱮ ᱢᱮᱱᱟᱭᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: She went home.",
     [
      "ᱩᱱᱤ ᱚᱲᱟᱜ ᱛᱮ ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: I am going to school.",
     [
      "ᱤᱧ ᱟᱥᱲᱟ ᱛᱤᱧ ᱪᱟᱞᱟᱜ ᱠᱟᱱᱟ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Calling at a house before school",
   "lines": [
    [
     "A",
     "ᱡᱚᱦᱟᱨ, ᱪᱮᱫ ᱴᱚᱢ ᱚᱲᱟᱜ ᱨᱮ ᱢᱮᱱᱟᱭᱟ?",
     "Hello, is Tom home?"
    ],
    [
     "B",
     "ᱵᱟᱝ",
     "No."
    ],
    [
     "A",
     "ᱠᱚᱲᱟ ᱫᱚ ᱚᱱᱰᱮ ᱢᱮᱱᱟᱭᱟ ᱾",
     "The boy is over there."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ],
    [
     "A",
     "ᱫᱟᱭᱟᱠᱟᱛᱮ ᱟᱥᱲᱟ ᱛᱮ ᱪᱟᱞᱟᱜ ᱢᱮ ᱾",
     "Please go to school."
    ],
    [
     "B",
     "ᱤᱧ ᱟᱥᱲᱟ ᱛᱤᱧ ᱪᱟᱞᱟᱜ ᱠᱟᱱᱟ ᱾",
     "I am going to school."
    ]
   ],
   "qs": [
    {
     "q": "Where is the boy?",
     "a": [
      "Over there"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Colours and qualities",
  "goal": "Describe a cat, hair, teeth, and a cup using the supplied descriptions.",
  "can": [
   "Recognize ᱯᱩᱱᱰ before ᱩᱵ and ᱰᱟᱴᱟ.",
   "Describe a cup with ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ."
  ],
  "words": [
   [
    "ᱯᱩᱥᱤ",
    "cat",
    "n"
   ],
   [
    "ᱯᱩᱱᱰ",
    "white",
    "adj"
   ],
   [
    "ᱩᱵ",
    "hair",
    "n"
   ],
   [
    "ᱰᱟᱴᱟ",
    "teeth",
    "n"
   ],
   [
    "ᱩᱱᱤ",
    "he; she",
    "phrase"
   ],
   [
    "ᱴᱷᱮᱱ",
    "possession marker in these examples",
    "particle"
   ],
   [
    "ᱢᱮᱱᱟᱜᱼᱟ",
    "exists; is there",
    "v"
   ],
   [
    "ᱴᱚᱢᱟᱜ",
    "Tom’s",
    "phrase"
   ],
   [
    "ᱠᱷᱟᱹᱞᱤ",
    "empty",
    "adj"
   ],
   [
    "ᱜᱮᱭᱟ",
    "is, in the cup description",
    "v"
   ],
   [
    "ᱜᱮᱭᱟᱭ",
    "is, in the cat description",
    "v"
   ]
  ],
  "grammar": {
   "title": "Adjectives before the nouns they modify",
   "summary": "ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱩᱵ ᱢᱮᱱᱟᱜᱼᱟ ᱾ means “He has white hair.” and illustrates adjectives before the nouns they modify.",
   "body": [
    "The supplied WALS feature says Adjective-Noun. Here **ᱯᱩᱱᱰ** comes before **ᱩᱵ** to make “white hair”. The attested example is **ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱩᱵ ᱢᱮᱱᱟᱜᱼᱟ ᱾** (“He has white hair.”).",
    "The same adjective comes before a different noun in **ᱯᱩᱱᱰ ᱰᱟᱴᱟ**, “white teeth”. Keep the colour immediately before the noun in these two phrases. The attested example is **ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱰᱟᱴᱟ ᱢᱮᱱᱟᱜᱼᱟ ᱾** (“She has white teeth.”).",
    "Distinguish a phrase such as “white hair” from a whole statement such as “my cat is white”. In this complete statement, **ᱯᱩᱱᱰ** occurs later, in the description of the cat. The adjective-before-noun feature concerns the phrase that modifies a noun. The attested example is **ᱤᱧ ᱯᱩᱥᱤ ᱫᱚ ᱯᱩᱱᱰ ᱜᱮᱭᱟᱭ ᱾** (“My cat is white.”)."
   ],
   "ex": [
    [
     "ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱩᱵ ᱢᱮᱱᱟᱜᱼᱟ ᱾",
     "He has white hair."
    ],
    [
     "ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱰᱟᱴᱟ ᱢᱮᱱᱟᱜᱼᱟ ᱾",
     "She has white teeth."
    ],
    [
     "ᱤᱧ ᱯᱩᱥᱤ ᱫᱚ ᱯᱩᱱᱰ ᱜᱮᱭᱟᱭ ᱾",
     "My cat is white."
    ],
    [
     "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾",
     "Tom's cup is empty."
    ],
    [
     "ᱚᱠᱟ ᱜᱮᱱᱫ ᱫᱚ ᱯᱩᱱᱰ ᱜᱮᱭᱟ ?",
     "Which ball is white?"
    ],
    [
     "ᱱᱚᱶᱟ ᱢᱟᱹᱪᱤ ᱫᱚ ᱦᱟᱹᱞᱠᱟᱹ ᱜᱮᱭᱟ᱾",
     "This chair is light."
    ]
   ],
   "drills": [
    [
     "Say in Santali: He has white hair.",
     [
      "ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱩᱵ ᱢᱮᱱᱟᱜᱼᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: She has white teeth.",
     [
      "ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱰᱟᱴᱟ ᱢᱮᱱᱟᱜᱼᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: My cat is white.",
     [
      "ᱤᱧ ᱯᱩᱥᱤ ᱫᱚ ᱯᱩᱱᱰ ᱜᱮᱭᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom's cup is empty.",
     [
      "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Which ball is white?",
     [
      "ᱚᱠᱟ ᱜᱮᱱᱫ ᱫᱚ ᱯᱩᱱᱰ ᱜᱮᱭᱟ ?"
     ]
    ],
    [
     "Say in Santali: This chair is light.",
     [
      "ᱱᱚᱶᱟ ᱢᱟᱹᱪᱤ ᱫᱚ ᱦᱟᱹᱞᱠᱟᱹ ᱜᱮᱭᱟ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tidying a room with a friend",
   "lines": [
    [
     "A",
     "ᱤᱧ ᱯᱩᱥᱤ ᱫᱚ ᱯᱩᱱᱰ ᱜᱮᱭᱟᱭ ᱾",
     "My cat is white."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ],
    [
     "A",
     "ᱱᱚᱶᱟ ᱢᱟᱹᱪᱤ ᱫᱚ ᱦᱟᱹᱞᱠᱟᱹ ᱜᱮᱭᱟ᱾",
     "This chair is light."
    ],
    [
     "B",
     "ᱡᱷᱟᱛᱚ ᱤᱫᱤ ᱢᱮ ᱾",
     "Take everything."
    ],
    [
     "A",
     "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾",
     "Tom's cup is empty."
    ],
    [
     "B",
     "ᱤᱧᱟᱜ ᱠᱚᱯ ᱫᱚ ᱚᱠᱟ ᱮᱱᱟ ?",
     "Where's my cup?"
    ],
    [
     "A",
     "ᱱᱚᱶᱟ ᱚᱱᱰᱮ ᱢᱮᱱᱟᱜᱼᱟ ᱾",
     "It is over there."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ]
   ],
   "qs": [
    {
     "q": "What colour is A’s cat?",
     "a": [
      "White"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–100-word practice notebook about the things and people in this unit. Use only the supplied descriptions, repeating a description in a new mini-scene when needed. Include a white cat, white hair, white teeth, and an empty cup. Keep each sentence short and keep all verb forms as taught.",
   "sub": "A set of short descriptions using the attested adjective phrases and complete sentences, with no new verb endings.",
   "use": [
    "ᱯᱩᱱᱰ",
    "ᱩᱵ",
    "ᱠᱷᱟᱹᱞᱤ"
   ],
   "model": [
    "ᱤᱧ ᱯᱩᱥᱤ ᱫᱚ ᱯᱩᱱᱰ ᱜᱮᱭᱟᱭ ᱾ ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱩᱵ ᱢᱮᱱᱟᱜᱼᱟ ᱾ ᱩᱱᱤ ᱴᱷᱮᱱ ᱯᱩᱱᱰ ᱰᱟᱴᱟ ᱢᱮᱱᱟᱜᱼᱟ ᱾ ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾",
    "This short model distinguishes adjective-plus-noun phrases from complete descriptions; expand by reusing the taught sentences."
   ]
  }
 },
 {
  "level": "A1",
  "title": "Days and routine",
  "goal": "Identify Wednesday and understand short statements about routine activities.",
  "can": [
   "Identify today using ᱛᱮᱦᱮᱸᱧ.",
   "Recognize everyday activity statements with ᱫᱟᱹᱲ and ᱥᱟᱶᱛᱮ."
  ],
  "words": [
   [
    "ᱛᱮᱦᱮᱸᱧ",
    "today",
    "adv"
   ],
   [
    "ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ",
    "Wednesday",
    "n"
   ],
   [
    "ᱢᱟᱦᱟᱸ",
    "day",
    "n"
   ],
   [
    "ᱱᱚᱶᱟ",
    "this",
    "phrase"
   ],
   [
    "ᱫᱟᱹᱲ",
    "run",
    "v"
   ],
   [
    "ᱪᱟᱞᱟᱜᱼᱟ",
    "go, in the jogging sentence",
    "v"
   ],
   [
    "ᱥᱟᱶᱛᱮ",
    "together",
    "adv"
   ],
   [
    "ᱯᱮ",
    "plural addressee marker in the school direction",
    "particle"
   ],
   [
    "ᱫᱤᱱᱜᱮ",
    "every day",
    "adv"
   ],
   [
    "ᱧᱩᱭᱟᱭ",
    "drinks",
    "v"
   ],
   [
    "ᱜᱤᱛᱤᱡ",
    "sleep",
    "v"
   ]
  ],
  "grammar": {
   "title": "Naming the day with a time expression",
   "summary": "ᱛᱮᱦᱮᱸᱧ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱠᱟᱱᱟ ᱾ means “Today is Wednesday.” and illustrates naming the day with a time expression.",
   "body": [
    "To identify today, the example begins with **ᱛᱮᱦᱮᱸᱧ** and then gives **ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ**. Learn the day name as a two-word expression. The attested example is **ᱛᱮᱦᱮᱸᱧ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱠᱟᱱᱟ ᱾** (“Today is Wednesday.”).",
    "The shorter day statement begins with **ᱱᱚᱶᱟ** instead. Both examples identify Wednesday, but only the first explicitly uses the word for today. The attested example is **ᱱᱚᱶᱟ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱾** (“It is Wednesday.”).",
    "A routine can contain its own time expression: **ᱫᱤᱱᱜᱮ**, “every day”, appears before the drinking verb. This example shows its placement; it does not supply a general verb-conjugation rule. The attested example is **ᱴᱚᱢ ᱫᱤᱱᱜᱮ ᱧᱩᱭᱟᱭ ᱾** (“Tom drinks every day.”)."
   ],
   "ex": [
    [
     "ᱛᱮᱦᱮᱸᱧ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱠᱟᱱᱟ ᱾",
     "Today is Wednesday."
    ],
    [
     "ᱱᱚᱶᱟ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱾",
     "It is Wednesday."
    ],
    [
     "ᱤᱧ ᱫᱟᱹᱲ ᱤᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾",
     "I go jogging."
    ],
    [
     "ᱥᱟᱶᱛᱮ ᱟᱥᱲᱟ ᱪᱟᱞᱟᱜ ᱯᱮ ᱾",
     "Go to school together."
    ],
    [
     "ᱴᱚᱢ ᱫᱤᱱᱜᱮ ᱧᱩᱭᱟᱭ ᱾",
     "Tom drinks every day."
    ],
    [
     "ᱜᱤᱛᱤᱡ ᱾",
     "Sleep."
    ]
   ],
   "drills": [
    [
     "Say in Santali: Today is Wednesday.",
     [
      "ᱛᱮᱦᱮᱸᱧ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱠᱟᱱᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: It is Wednesday.",
     [
      "ᱱᱚᱶᱟ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱾"
     ]
    ],
    [
     "Say in Santali: I go jogging.",
     [
      "ᱤᱧ ᱫᱟᱹᱲ ᱤᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Go to school together.",
     [
      "ᱥᱟᱶᱛᱮ ᱟᱥᱲᱟ ᱪᱟᱞᱟᱜ ᱯᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom drinks every day.",
     [
      "ᱴᱚᱢ ᱫᱤᱱᱜᱮ ᱧᱩᱭᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Sleep.",
     [
      "ᱜᱤᱛᱤᱡ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A school-day exchange",
   "lines": [
    [
     "A",
     "ᱛᱮᱦᱮᱸᱧ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱠᱟᱱᱟ ᱾",
     "Today is Wednesday."
    ],
    [
     "B",
     "ᱱᱚᱶᱟ ᱫᱚ ᱥᱟᱹᱜᱩᱱ ᱢᱟᱦᱟᱸ ᱾",
     "It is Wednesday."
    ],
    [
     "A",
     "ᱤᱧ ᱫᱟᱹᱲ ᱤᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾",
     "I go jogging."
    ],
    [
     "B",
     "ᱥᱟᱶᱛᱮ ᱟᱥᱲᱟ ᱪᱟᱞᱟᱜ ᱯᱮ ᱾",
     "Go to school together."
    ],
    [
     "A",
     "ᱤᱧ ᱟᱥᱲᱟ ᱛᱤᱧ ᱪᱟᱞᱟᱜ ᱠᱟᱱᱟ ᱾",
     "I am going to school."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ]
   ],
   "qs": [
    {
     "q": "Which day do the speakers name?",
     "a": [
      "Wednesday"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Reporting past events",
  "goal": "Report a few completed actions involving work, shopping, and a journey.",
  "can": [
   "Recognize ᱠᱮᱜᱼᱟᱭ in completed-action examples.",
   "Report a road crossing with ᱦᱚᱨ ᱯᱟᱨᱚᱢ."
  ],
  "words": [
   [
    "ᱠᱟᱹᱢᱤ",
    "work",
    "n"
   ],
   [
    "ᱠᱮᱜᱼᱟᱭ",
    "completed-action form in the Tom examples",
    "v"
   ],
   [
    "ᱠᱤᱨᱤᱧ",
    "buy",
    "v"
   ],
   [
    "ᱠᱚᱭ",
    "form used with plural fruit in the buying sentence",
    "particle"
   ],
   [
    "ᱦᱚᱨ",
    "road",
    "n"
   ],
   [
    "ᱯᱟᱨᱚᱢ",
    "cross",
    "v"
   ],
   [
    "ᱫᱚᱠᱟᱱ",
    "shop",
    "n"
   ],
   [
    "ᱵᱚᱸᱫ",
    "close",
    "v"
   ],
   [
    "ᱞᱟᱜᱟᱣ",
    "plant",
    "v"
   ],
   [
    "ᱵᱟᱭᱤᱠ",
    "bicycle",
    "n"
   ],
   [
    "ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ",
    "went",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Recognizing completed-action verb groups",
   "summary": "ᱴᱚᱢ ᱠᱟᱹᱢᱤ ᱠᱮᱜᱼᱟᱭ ᱾ means “Tom worked.” and illustrates recognizing completed-action verb groups.",
   "body": [
    "Begin by recognizing **ᱠᱟᱹᱢᱤ ᱠᱮᱜᱼᱟᱭ** as the complete expression for Tom’s completed work. The supplied WALS feature documents tense-aspect suffixes; this example provides an actual form to learn. The attested example is **ᱴᱚᱢ ᱠᱟᱹᱢᱤ ᱠᱮᱜᱼᱟᱭ ᱾** (“Tom worked.”).",
    "The buying sentence uses **ᱠᱤᱨᱤᱧ ᱠᱮᱜᱼᱟᱭ**. Compare its ending with the work example, while preserving the fruit phrase exactly as supplied. The attested example is **ᱴᱚᱢ ᱡᱚ ᱠᱚᱭ ᱠᱤᱨᱤᱧ ᱠᱮᱜᱼᱟᱭ ᱾** (“Tom bought some fruit.”).",
    "The homeward journey uses a different attested group, **ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ**. Learn it as a whole; the examples do not justify adding one universal past ending to every verb. The attested example is **ᱴᱚᱢ ᱚᱲᱟᱜ ᱵᱟᱭᱤᱠ ᱛᱮ ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ ᱾** (“Tom biked home.”)."
   ],
   "ex": [
    [
     "ᱴᱚᱢ ᱠᱟᱹᱢᱤ ᱠᱮᱜᱼᱟᱭ ᱾",
     "Tom worked."
    ],
    [
     "ᱴᱚᱢ ᱡᱚ ᱠᱚᱭ ᱠᱤᱨᱤᱧ ᱠᱮᱜᱼᱟᱭ ᱾",
     "Tom bought some fruit."
    ],
    [
     "ᱴᱚᱢ ᱦᱚᱨ ᱯᱟᱨᱚᱢ ᱠᱮᱜᱼᱟᱭ᱾",
     "Tom crossed the road."
    ],
    [
     "ᱛᱷᱚᱢᱟᱥ ᱫᱚᱠᱟᱱ ᱵᱚᱸᱫ ᱠᱮᱜᱼᱟᱭ᱾",
     "Thomas closed the shop."
    ],
    [
     "ᱴᱚᱢ ᱫᱟᱨᱮ ᱠᱚ ᱞᱟᱜᱟᱣ ᱠᱮᱜᱼᱟᱭ ᱾",
     "Tom planted trees."
    ],
    [
     "ᱴᱚᱢ ᱚᱲᱟᱜ ᱵᱟᱭᱤᱠ ᱛᱮ ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ ᱾",
     "Tom biked home."
    ]
   ],
   "drills": [
    [
     "Say in Santali: Tom worked.",
     [
      "ᱴᱚᱢ ᱠᱟᱹᱢᱤ ᱠᱮᱜᱼᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom bought some fruit.",
     [
      "ᱴᱚᱢ ᱡᱚ ᱠᱚᱭ ᱠᱤᱨᱤᱧ ᱠᱮᱜᱼᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom crossed the road.",
     [
      "ᱴᱚᱢ ᱦᱚᱨ ᱯᱟᱨᱚᱢ ᱠᱮᱜᱼᱟᱭ᱾"
     ]
    ],
    [
     "Say in Santali: Thomas closed the shop.",
     [
      "ᱛᱷᱚᱢᱟᱥ ᱫᱚᱠᱟᱱ ᱵᱚᱸᱫ ᱠᱮᱜᱼᱟᱭ᱾"
     ]
    ],
    [
     "Say in Santali: Tom planted trees.",
     [
      "ᱴᱚᱢ ᱫᱟᱨᱮ ᱠᱚ ᱞᱟᱜᱟᱣ ᱠᱮᱜᱼᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom biked home.",
     [
      "ᱴᱚᱢ ᱚᱲᱟᱜ ᱵᱟᱭᱤᱠ ᱛᱮ ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Catching up on Tom’s day",
   "lines": [
    [
     "A",
     "ᱴᱚᱢ ᱠᱟᱹᱢᱤ ᱠᱮᱜᱼᱟᱭ ᱾",
     "Tom worked."
    ],
    [
     "B",
     "ᱟᱨ ᱪᱮᱫ ?",
     "And what?"
    ],
    [
     "A",
     "ᱴᱚᱢ ᱡᱚ ᱠᱚᱭ ᱠᱤᱨᱤᱧ ᱠᱮᱜᱼᱟᱭ ᱾",
     "Tom bought some fruit."
    ],
    [
     "B",
     "ᱟᱨ ᱪᱮᱫ ?",
     "And what?"
    ],
    [
     "A",
     "ᱴᱚᱢ ᱚᱲᱟᱜ ᱵᱟᱭᱤᱠ ᱛᱮ ᱪᱟᱞᱟᱣ ᱮᱱᱟᱭ ᱾",
     "Tom biked home."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ]
   ],
   "qs": [
    {
     "q": "How did Tom get home?",
     "a": [
      "By bicycle"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Plans for tomorrow",
  "goal": "State who will go and recognize a short arrangement for another day.",
  "can": [
   "Use ᱤᱧ ᱫᱚᱧ ᱪᱟᱞᱟᱜᱼᱟ to say that you will go.",
   "Recognize tomorrow in ᱟᱞᱮ ᱜᱟᱯᱟ ᱞᱮ ᱪᱟᱞᱟᱜᱼᱟ."
  ],
  "words": [
   [
    "ᱫᱚᱧ",
    "form accompanying I in the future example",
    "particle"
   ],
   [
    "ᱪᱟᱞᱟᱜᱼᱟᱭ",
    "will go, of Tom",
    "v"
   ],
   [
    "ᱟᱞᱮ",
    "we",
    "phrase"
   ],
   [
    "ᱜᱟᱯᱟ",
    "tomorrow",
    "adv"
   ],
   [
    "ᱞᱮ",
    "we marker in the tomorrow sentence",
    "particle"
   ],
   [
    "ᱵᱟᱭ",
    "negative form in the Tom sentence",
    "particle"
   ],
   [
    "ᱛᱟᱹᱝᱜᱤᱭᱟᱭ",
    "will wait",
    "v"
   ],
   [
    "ᱵᱟᱞᱮ ᱢᱟᱦᱟᱸ",
    "Tuesday",
    "n"
   ],
   [
    "ᱞᱟᱝ",
    "we two, in the meeting expression",
    "phrase"
   ],
   [
    "ᱧᱟᱯᱟᱢᱟᱸ",
    "will meet, in the Tuesday expression",
    "v"
   ]
  ],
  "grammar": {
   "title": "Future reference in whole verb forms",
   "summary": "ᱤᱧ ᱫᱚᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾ means “I will go.” and illustrates future reference in whole verb forms.",
   "body": [
    "Learn the complete first-person statement **ᱤᱧ ᱫᱚᱧ ᱪᱟᱞᱟᱜᱼᱟ**. Its supplied translation refers to the future, and its ending is an attested form. The attested example is **ᱤᱧ ᱫᱚᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾** (“I will go.”).",
    "The statement about Tom has **ᱪᱟᱞᱟᱜᱼᱟᱭ**, rather than the first-person example’s final form. Recognize the two complete patterns without inventing endings for other people. The attested example is **ᱴᱚᱢ ᱪᱟᱞᱟᱜᱼᱟᱭ ᱾** (“Tom will go.”).",
    "The explicit time word **ᱜᱟᱯᱟ** makes this a tomorrow plan. It comes before **ᱞᱮ ᱪᱟᱞᱟᱜᱼᱟ** in the supplied sentence. The attested example is **ᱟᱞᱮ ᱜᱟᱯᱟ ᱞᱮ ᱪᱟᱞᱟᱜᱼᱟ ᱾** (“We go tomorrow.”)."
   ],
   "ex": [
    [
     "ᱤᱧ ᱫᱚᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾",
     "I will go."
    ],
    [
     "ᱴᱚᱢ ᱪᱟᱞᱟᱜᱼᱟᱭ ᱾",
     "Tom will go."
    ],
    [
     "ᱟᱞᱮ ᱜᱟᱯᱟ ᱞᱮ ᱪᱟᱞᱟᱜᱼᱟ ᱾",
     "We go tomorrow."
    ],
    [
     "ᱴᱚᱢ ᱫᱚ ᱵᱟᱭ ᱛᱟᱹᱝᱜᱤᱭᱟᱭ᱾",
     "Tom won't wait."
    ],
    [
     "ᱟᱢ ᱵᱟᱝ ᱪᱟᱞᱟᱜ ᱟᱢ ᱥᱮ ?",
     "Won't you go?"
    ],
    [
     "ᱵᱟᱞᱮ ᱢᱟᱦᱟᱸ ᱨᱮ ᱞᱟᱝ ᱧᱟᱯᱟᱢᱟᱸ ᱾",
     "See you on Tuesday."
    ]
   ],
   "drills": [
    [
     "Say in Santali: I will go.",
     [
      "ᱤᱧ ᱫᱚᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom will go.",
     [
      "ᱴᱚᱢ ᱪᱟᱞᱟᱜᱼᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: We go tomorrow.",
     [
      "ᱟᱞᱮ ᱜᱟᱯᱟ ᱞᱮ ᱪᱟᱞᱟᱜᱼᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom won't wait.",
     [
      "ᱴᱚᱢ ᱫᱚ ᱵᱟᱭ ᱛᱟᱹᱝᱜᱤᱭᱟᱭ᱾"
     ]
    ],
    [
     "Say in Santali: Won't you go?",
     [
      "ᱟᱢ ᱵᱟᱝ ᱪᱟᱞᱟᱜ ᱟᱢ ᱥᱮ ?"
     ]
    ],
    [
     "Say in Santali: See you on Tuesday.",
     [
      "ᱵᱟᱞᱮ ᱢᱟᱦᱟᱸ ᱨᱮ ᱞᱟᱝ ᱧᱟᱯᱟᱢᱟᱸ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Agreeing to go",
   "lines": [
    [
     "A",
     "ᱟᱢ ᱵᱟᱝ ᱪᱟᱞᱟᱜ ᱟᱢ ᱥᱮ ?",
     "Won't you go?"
    ],
    [
     "B",
     "ᱤᱧ ᱫᱚᱧ ᱪᱟᱞᱟᱜᱼᱟ ᱾",
     "I will go."
    ],
    [
     "A",
     "ᱴᱚᱢ ᱪᱟᱞᱟᱜᱼᱟᱭ ᱾",
     "Tom will go."
    ],
    [
     "B",
     "ᱴᱚᱢ ᱫᱚ ᱵᱟᱭ ᱛᱟᱹᱝᱜᱤᱭᱟᱭ᱾",
     "Tom won't wait."
    ],
    [
     "A",
     "ᱟᱞᱮ ᱜᱟᱯᱟ ᱞᱮ ᱪᱟᱞᱟᱜᱼᱟ ᱾",
     "We go tomorrow."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ]
   ],
   "qs": [
    {
     "q": "When does the group plan to go?",
     "a": [
      "Tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Health and the body",
  "goal": "Recognize a symptom report and simple questions about hearing and walking.",
  "can": [
   "Report a past headache with ᱵᱚᱦᱚᱜ ᱦᱟᱹᱥᱩ ᱠᱤᱫᱤᱟ.",
   "Recognize ability in ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ."
  ],
  "words": [
   [
    "ᱵᱚᱦᱚᱜ",
    "head",
    "n"
   ],
   [
    "ᱦᱟᱹᱥᱩ",
    "hurt; pain",
    "n"
   ],
   [
    "ᱠᱤᱫᱤᱟ",
    "form completing the past headache report",
    "v"
   ],
   [
    "ᱟᱧᱡᱚᱢ",
    "hear; listen",
    "v"
   ],
   [
    "ᱫᱟᱲᱮᱭᱟᱜᱼᱟ",
    "can",
    "v"
   ],
   [
    "ᱛᱟᱲᱟᱢ",
    "walk",
    "v"
   ],
   [
    "ᱫᱟᱲᱮᱭᱟᱜᱼᱟᱭ",
    "can, of Tom",
    "v"
   ],
   [
    "ᱩᱨᱜᱩᱢ",
    "warm",
    "adj"
   ],
   [
    "ᱵᱩᱡᱷᱟᱹᱣ",
    "feel, in the warmth report",
    "v"
   ],
   [
    "ᱫᱟᱠᱛᱚᱨ",
    "doctor",
    "n"
   ],
   [
    "ᱞᱟᱝᱜᱟ",
    "tired",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Ability after the action word",
   "summary": "ᱟᱢ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱥᱮ ? means “Can you hear?” and illustrates ability after the action word.",
   "body": [
    "In the hearing question, **ᱟᱧᱡᱚᱢ** comes before **ᱫᱟᱲᱮᱭᱟᱜᱼᱟ**. Practise that order as one ability expression. The attested example is **ᱟᱢ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱥᱮ ?** (“Can you hear?”).",
    "The affirmative example retains **ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ** and uses **ᱟᱞᱮ** and **ᱞᱮ** for the group speaking. Use this supplied response for “we”, without guessing a singular version. The attested example is **ᱟᱞᱮ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱞᱮ ᱾** (“We can hear.”).",
    "In the question about Tom, **ᱛᱟᱲᱟᱢ** also precedes the ability form, here **ᱫᱟᱲᱮᱭᱟᱜᱼᱟᱭ**. Notice the attested ending and keep the entire question intact. The attested example is **ᱪᱮᱫ ᱴᱚᱢ ᱛᱟᱲᱟᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟᱭ ?** (“Can Tom walk?”)."
   ],
   "ex": [
    [
     "ᱟᱢ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱥᱮ ?",
     "Can you hear?"
    ],
    [
     "ᱟᱞᱮ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱞᱮ ᱾",
     "We can hear."
    ],
    [
     "ᱪᱮᱫ ᱴᱚᱢ ᱛᱟᱲᱟᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟᱭ ?",
     "Can Tom walk?"
    ],
    [
     "ᱤᱧᱟᱜ ᱵᱚᱦᱚᱜ ᱦᱟᱹᱥᱩ ᱠᱤᱫᱤᱟ ᱾",
     "My head hurt."
    ],
    [
     "ᱤᱧ ᱩᱨᱜᱩᱢ ᱜᱮᱧ ᱵᱩᱡᱷᱟᱹᱣ ᱮᱫᱟ ᱾",
     "I feel warm."
    ],
    [
     "ᱴᱚᱢ ᱫᱚ ᱵᱟᱭ ᱞᱟᱝᱜᱟ ᱟᱭ᱾",
     "Tom isn't tired."
    ]
   ],
   "drills": [
    [
     "Say in Santali: Can you hear?",
     [
      "ᱟᱢ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱥᱮ ?"
     ]
    ],
    [
     "Say in Santali: We can hear.",
     [
      "ᱟᱞᱮ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱞᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: Can Tom walk?",
     [
      "ᱪᱮᱫ ᱴᱚᱢ ᱛᱟᱲᱟᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟᱭ ?"
     ]
    ],
    [
     "Say in Santali: My head hurt.",
     [
      "ᱤᱧᱟᱜ ᱵᱚᱦᱚᱜ ᱦᱟᱹᱥᱩ ᱠᱤᱫᱤᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: I feel warm.",
     [
      "ᱤᱧ ᱩᱨᱜᱩᱢ ᱜᱮᱧ ᱵᱩᱡᱷᱟᱹᱣ ᱮᱫᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom isn't tired.",
     [
      "ᱴᱚᱢ ᱫᱚ ᱵᱟᱭ ᱞᱟᱝᱜᱟ ᱟᱭ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A doctor checks on a group",
   "lines": [
    [
     "A",
     "ᱡᱚᱦᱟᱨ, ᱫᱟᱠᱛᱚᱨ !",
     "Hello, doctor!"
    ],
    [
     "B",
     "ᱟᱢ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱥᱮ ?",
     "Can you hear?"
    ],
    [
     "A",
     "ᱟᱞᱮ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱞᱮ ᱾",
     "We can hear."
    ],
    [
     "B",
     "ᱪᱮᱫ ᱴᱚᱢ ᱛᱟᱲᱟᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟᱭ ?",
     "Can Tom walk?"
    ],
    [
     "A",
     "ᱦᱚᱭ, ᱪᱮᱫᱟᱜ ᱵᱟᱝ ᱾",
     "Yes, certainly."
    ],
    [
     "B",
     "ᱴᱚᱢ ᱫᱚ ᱵᱟᱭ ᱞᱟᱝᱜᱟ ᱟᱭ᱾",
     "Tom isn't tired."
    ]
   ],
   "qs": [
    {
     "q": "Can the group hear?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "House and home",
  "goal": "Recognize a few household descriptions, locations, and requests.",
  "can": [
   "Recognize belongings in ᱟᱢᱟᱜ ᱠᱩᱴᱷᱨᱤ and ᱤᱧᱟᱜ ᱴᱩᱯᱨᱤ.",
   "Locate the roof using ᱪᱷᱟᱛᱚ ᱪᱮᱛᱟᱱ ᱨᱮ."
  ],
  "words": [
   [
    "ᱠᱩᱴᱷᱨᱤ",
    "room",
    "n"
   ],
   [
    "ᱥᱟᱯᱷᱟᱭ",
    "clean",
    "v"
   ],
   [
    "ᱛᱟᱢ",
    "your-directed form in the cleaning request",
    "particle"
   ],
   [
    "ᱢᱟᱹᱪᱤ",
    "chair",
    "n"
   ],
   [
    "ᱦᱟᱹᱞᱠᱟᱹ",
    "light in weight",
    "adj"
   ],
   [
    "ᱪᱷᱟᱛᱚ",
    "roof",
    "n"
   ],
   [
    "ᱪᱮᱛᱟᱱ",
    "on top",
    "adv"
   ],
   [
    "ᱥᱮᱱᱟᱭᱟ",
    "is, in the roof example",
    "v"
   ],
   [
    "ᱴᱩᱯᱨᱤ",
    "hat",
    "n"
   ],
   [
    "ᱟᱹᱜᱩᱭ",
    "bring",
    "v"
   ],
   [
    "ᱯᱟᱹᱪᱨᱤ",
    "fence",
    "n"
   ],
   [
    "ᱦᱟᱹᱨᱤᱭᱟᱹᱲ",
    "green",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Possessors before household nouns",
   "summary": "ᱟᱢᱟᱜ ᱠᱩᱴᱷᱨᱤ ᱥᱟᱯᱷᱟᱭ ᱛᱟᱢ ᱾ means “Clean your room.” and illustrates possessors before household nouns.",
   "body": [
    "The supplied WALS feature Genitive-Noun applies to **ᱟᱢᱟᱜ ᱠᱩᱴᱷᱨᱤ**, “your room”. The possessor is before the household noun. Learn the cleaning request as a whole. The attested example is **ᱟᱢᱟᱜ ᱠᱩᱴᱷᱨᱤ ᱥᱟᱯᱷᱟᱭ ᱛᱟᱢ ᱾** (“Clean your room.”).",
    "For the speaker’s belonging, **ᱤᱧᱟᱜ** precedes **ᱴᱩᱯᱨᱤ**. Compare “my hat” with the previous example’s “your room”. The attested example is **ᱤᱧᱟᱜ ᱴᱩᱯᱨᱤ ᱟᱹᱜᱩᱭ ᱢᱮ ᱾** (“Bring my hat.”).",
    "A named possessor also precedes the noun: **ᱴᱚᱢᱟᱜ ᱠᱚᱯ** means “Tom’s cup”. This is an attested name form; do not extend its ending to other names without evidence. The attested example is **ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾** (“Tom's cup is empty.”)."
   ],
   "ex": [
    [
     "ᱟᱢᱟᱜ ᱠᱩᱴᱷᱨᱤ ᱥᱟᱯᱷᱟᱭ ᱛᱟᱢ ᱾",
     "Clean your room."
    ],
    [
     "ᱤᱧᱟᱜ ᱴᱩᱯᱨᱤ ᱟᱹᱜᱩᱭ ᱢᱮ ᱾",
     "Bring my hat."
    ],
    [
     "ᱱᱚᱶᱟ ᱢᱟᱹᱪᱤ ᱫᱚ ᱦᱟᱹᱞᱠᱟᱹ ᱜᱮᱭᱟ᱾",
     "This chair is light."
    ],
    [
     "ᱴᱚᱢ ᱫᱚ ᱪᱷᱟᱛᱚ ᱪᱮᱛᱟᱱ ᱨᱮ ᱥᱮᱱᱟᱭᱟ᱾",
     "Tom is on the roof."
    ],
    [
     "ᱤᱧ ᱦᱟᱹᱨᱤᱭᱟᱹᱲ ᱛᱮ ᱯᱟᱹᱪᱨᱤ ᱨᱚᱝᱟᱫᱟᱹᱧ ᱾",
     "I painted the fence green."
    ],
    [
     "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾",
     "Tom's cup is empty."
    ]
   ],
   "drills": [
    [
     "Say in Santali: Clean your room.",
     [
      "ᱟᱢᱟᱜ ᱠᱩᱴᱷᱨᱤ ᱥᱟᱯᱷᱟᱭ ᱛᱟᱢ ᱾"
     ]
    ],
    [
     "Say in Santali: Bring my hat.",
     [
      "ᱤᱧᱟᱜ ᱴᱩᱯᱨᱤ ᱟᱹᱜᱩᱭ ᱢᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: This chair is light.",
     [
      "ᱱᱚᱶᱟ ᱢᱟᱹᱪᱤ ᱫᱚ ᱦᱟᱹᱞᱠᱟᱹ ᱜᱮᱭᱟ᱾"
     ]
    ],
    [
     "Say in Santali: Tom is on the roof.",
     [
      "ᱴᱚᱢ ᱫᱚ ᱪᱷᱟᱛᱚ ᱪᱮᱛᱟᱱ ᱨᱮ ᱥᱮᱱᱟᱭᱟ᱾"
     ]
    ],
    [
     "Say in Santali: I painted the fence green.",
     [
      "ᱤᱧ ᱦᱟᱹᱨᱤᱭᱟᱹᱲ ᱛᱮ ᱯᱟᱹᱪᱨᱤ ᱨᱚᱝᱟᱫᱟᱹᱧ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom's cup is empty.",
     [
      "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Preparing the house",
   "lines": [
    [
     "A",
     "ᱟᱢᱟᱜ ᱠᱩᱴᱷᱨᱤ ᱥᱟᱯᱷᱟᱭ ᱛᱟᱢ ᱾",
     "Clean your room."
    ],
    [
     "B",
     "ᱱᱚᱶᱟ ᱢᱟᱹᱪᱤ ᱫᱚ ᱦᱟᱹᱞᱠᱟᱹ ᱜᱮᱭᱟ᱾",
     "This chair is light."
    ],
    [
     "A",
     "ᱤᱧᱟᱜ ᱴᱩᱯᱨᱤ ᱟᱹᱜᱩᱭ ᱢᱮ ᱾",
     "Bring my hat."
    ],
    [
     "B",
     "ᱱᱚᱶᱟ ᱚᱱᱰᱮ ᱢᱮᱱᱟᱜᱼᱟ ᱾",
     "It is over there."
    ],
    [
     "A",
     "ᱴᱚᱢᱟᱜ ᱠᱚᱯ ᱫᱚ ᱠᱷᱟᱹᱞᱤ ᱜᱮᱭᱟ ᱾",
     "Tom's cup is empty."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ]
   ],
   "qs": [
    {
     "q": "Where is the hat said to be?",
     "a": [
      "Over there"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Instructions and requests",
  "goal": "Follow short instructions for a lesson and recognize the final request marker.",
  "can": [
   "Recognize ᱢᱮ at the end of several instructions.",
   "Follow ᱟᱹᱲᱟᱹ ᱚᱞ ᱢᱮ and ᱫᱩᱦᱲᱟᱹ ᱞᱟᱹᱭ."
  ],
  "words": [
   [
    "ᱢᱮ",
    "imperative marker",
    "particle"
   ],
   [
    "ᱟᱹᱲᱟᱹ",
    "word",
    "n"
   ],
   [
    "ᱚᱞ",
    "write",
    "v"
   ],
   [
    "ᱫᱩᱦᱲᱟᱹ",
    "again; repeat",
    "adv"
   ],
   [
    "ᱞᱟᱹᱭ",
    "say; tell",
    "v"
   ],
   [
    "ᱫᱷᱭᱟᱱ",
    "attention",
    "n"
   ],
   [
    "ᱫᱷᱭᱟᱱ ᱛᱮ",
    "carefully",
    "adv"
   ],
   [
    "ᱡᱷᱟᱛᱚ",
    "everything",
    "phrase"
   ],
   [
    "ᱤᱫᱤ",
    "take",
    "v"
   ],
   [
    "ᱦᱤᱥᱟᱹᱵ",
    "counting",
    "n"
   ],
   [
    "ᱮᱦᱚᱵ",
    "start, in the counting instruction",
    "v"
   ],
   [
    "ᱞᱟᱦᱟᱜ",
    "move on",
    "v"
   ]
  ],
  "grammar": {
   "title": "The final imperative marker",
   "summary": "ᱟᱹᱲᱟᱹ ᱚᱞ ᱢᱮ ᱾ means “Write words.” and illustrates the final imperative marker.",
   "body": [
    "The core-word list identifies **ᱢᱮ** as an imperative marker. Here it follows **ᱚᱞ**, “write”, after the thing to write, **ᱟᱹᱲᱟᱹ**. The attested example is **ᱟᱹᱲᱟᱹ ᱚᱞ ᱢᱮ ᱾** (“Write words.”).",
    "In the listening instruction, **ᱢᱮ** again comes last. The manner expression **ᱫᱷᱭᱟᱱ ᱛᱮ** precedes **ᱟᱧᱡᱚᱢ**. The attested example is **ᱫᱷᱭᱟᱱ ᱛᱮ ᱟᱧᱡᱚᱢ ᱢᱮ ᱾** (“Listen carefully.”).",
    "The supplied repetition instruction is shorter and has no separate final **ᱢᱮ**. Learn **ᱫᱩᱦᱲᱟᱹ ᱞᱟᱹᱭ** exactly as attested; these examples show that not every instruction has the same visible shape. The attested example is **ᱫᱩᱦᱲᱟᱹ ᱞᱟᱹᱭ !** (“Repeat!”)."
   ],
   "ex": [
    [
     "ᱟᱹᱲᱟᱹ ᱚᱞ ᱢᱮ ᱾",
     "Write words."
    ],
    [
     "ᱫᱩᱦᱲᱟᱹ ᱞᱟᱹᱭ !",
     "Repeat!"
    ],
    [
     "ᱫᱷᱭᱟᱱ ᱛᱮ ᱟᱧᱡᱚᱢ ᱢᱮ ᱾",
     "Listen carefully."
    ],
    [
     "ᱡᱷᱟᱛᱚ ᱤᱫᱤ ᱢᱮ ᱾",
     "Take everything."
    ],
    [
     "ᱦᱤᱥᱟᱹᱵ ᱮᱦᱚᱵ ᱢᱮ ᱾",
     "Start counting."
    ],
    [
     "ᱞᱟᱦᱟᱜ ᱢᱮ ᱾",
     "Move on."
    ]
   ],
   "drills": [
    [
     "Say in Santali: Write words.",
     [
      "ᱟᱹᱲᱟᱹ ᱚᱞ ᱢᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: Repeat!",
     [
      "ᱫᱩᱦᱲᱟᱹ ᱞᱟᱹᱭ !"
     ]
    ],
    [
     "Say in Santali: Listen carefully.",
     [
      "ᱫᱷᱭᱟᱱ ᱛᱮ ᱟᱧᱡᱚᱢ ᱢᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: Take everything.",
     [
      "ᱡᱷᱟᱛᱚ ᱤᱫᱤ ᱢᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: Start counting.",
     [
      "ᱦᱤᱥᱟᱹᱵ ᱮᱦᱚᱵ ᱢᱮ ᱾"
     ]
    ],
    [
     "Say in Santali: Move on.",
     [
      "ᱞᱟᱦᱟᱜ ᱢᱮ ᱾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A learner asks for repetition",
   "lines": [
    [
     "A",
     "ᱫᱷᱭᱟᱱ ᱛᱮ ᱟᱧᱡᱚᱢ ᱢᱮ ᱾",
     "Listen carefully."
    ],
    [
     "B",
     "ᱟᱞᱮ ᱫᱚ ᱟᱧᱡᱚᱢ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ ᱞᱮ ᱾",
     "We can hear."
    ],
    [
     "A",
     "ᱟᱹᱲᱟᱹ ᱚᱞ ᱢᱮ ᱾",
     "Write words."
    ],
    [
     "B",
     "ᱫᱩᱦᱲᱟᱹ ᱞᱟᱹᱭ !",
     "Repeat!"
    ],
    [
     "A",
     "ᱟᱹᱲᱟᱹ ᱚᱞ ᱢᱮ ᱾",
     "Write words."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ]
   ],
   "qs": [
    {
     "q": "What instruction is repeated?",
     "a": [
      "Write words"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Phones and messages",
  "goal": "Recognize a phone alert, a received message, and a statement about texting habits.",
  "can": [
   "Recognize ᱢᱚᱵᱟᱭᱤᱞ and ᱠᱷᱚᱵᱚᱨ in short reports.",
   "Recognize the negative texting statement with ᱛᱤᱥ ᱦᱚᱸ and ᱵᱟᱭ."
  ],
  "words": [
   [
    "ᱢᱚᱵᱟᱭᱤᱞ",
    "mobile phone",
    "n"
   ],
   [
    "ᱥᱟᱰᱮ",
    "sound; beep",
    "n"
   ],
   [
    "ᱠᱷᱚᱵᱚᱨ",
    "message",
    "n"
   ],
   [
    "ᱧᱟᱢ",
    "receive",
    "v"
   ],
   [
    "ᱠᱮᱫᱟᱭ",
    "completed-action form in the message report",
    "v"
   ],
   [
    "ᱮᱯ",
    "app",
    "n"
   ],
   [
    "ᱵᱮᱵᱷᱟᱨ",
    "use",
    "v"
   ],
   [
    "ᱛᱤᱥ ᱦᱚᱸ",
    "ever, paired with negation for never",
    "adv"
   ],
   [
    "ᱵᱮᱵᱷᱟᱨᱟᱭ",
    "uses",
    "v"
   ],
   [
    "ᱨᱮᱫ",
    "file",
    "n"
   ],
   [
    "ᱡᱷᱚᱛᱚ",
    "everything",
    "phrase"
   ],
   [
    "ᱢᱮᱛᱟ ᱫᱮᱭᱟᱭᱟᱢ",
    "you tell, in the question",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Negation before the verb in a habit statement",
   "summary": "ᱡᱤᱨᱤ ᱛᱤᱥ ᱦᱚᱸ ᱚᱞ ᱮᱯ ᱵᱟᱭ ᱵᱮᱵᱷᱟᱨᱟᱭ ᱾ means “Ziri never uses texting apps.” and illustrates negation before the verb in a habit statement.",
   "body": [
    "The supplied WALS feature NegV places negation before the verb. In this sentence, **ᱵᱟᱭ** immediately precedes **ᱵᱮᱵᱷᱟᱨᱟᱭ**. The attested example is **ᱡᱤᱨᱤ ᱛᱤᱥ ᱦᱚᱸ ᱚᱞ ᱮᱯ ᱵᱟᱭ ᱵᱮᱵᱷᱟᱨᱟᱭ ᱾** (“Ziri never uses texting apps.”).",
    "The expression **ᱛᱤᱥ ᱦᱚᱸ** works with that negative form in the sentence translated “never”. Learn the complete combination rather than using the time expression alone to mean “never”. The attested example is **ᱡᱤᱨᱤ ᱛᱤᱥ ᱦᱚᱸ ᱚᱞ ᱮᱯ ᱵᱟᱭ ᱵᱮᱵᱷᱟᱨᱟᱭ ᱾** (“Ziri never uses texting apps.”).",
    "Compare the negative habit with the affirmative report **ᱵᱮᱵᱷᱟᱨ ᱠᱮᱫᱟᱭ**, “used”. This report is about a completed event; preserve its supplied form rather than replacing it with the habitual verb. The attested example is **ᱥᱟᱢᱤ ᱮᱯ ᱵᱮᱵᱷᱟᱨ ᱠᱮᱫᱟᱭ ᱾** (“Sami used the app.”)."
   ],
   "ex": [
    [
     "ᱡᱤᱨᱤ ᱛᱤᱥ ᱦᱚᱸ ᱚᱞ ᱮᱯ ᱵᱟᱭ ᱵᱮᱵᱷᱟᱨᱟᱭ ᱾",
     "Ziri never uses texting apps."
    ],
    [
     "ᱟᱢᱟᱜ ᱢᱚᱵᱟᱭᱤᱞ ᱥᱟᱰᱮ ᱮᱱᱟ ᱾",
     "Your mobile beeped."
    ],
    [
     "ᱴᱚᱢ ᱢᱤᱫᱴᱟᱹᱝ ᱠᱷᱚᱵᱚᱨ ᱧᱟᱢ ᱠᱮᱫᱟᱭ ᱾",
     "Tom received a message."
    ],
    [
     "ᱥᱟᱢᱤ ᱮᱯ ᱵᱮᱵᱷᱟᱨ ᱠᱮᱫᱟᱭ ᱾",
     "Sami used the app."
    ],
    [
     "ᱤᱧ ᱫᱚ ᱚᱱᱟ ᱠᱚ ᱨᱮᱫ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱠᱟᱱᱟ ᱾",
     "I need those files."
    ],
    [
     "ᱟᱢ ᱴᱚᱢ ᱡᱷᱚᱛᱚ ᱢᱮᱛᱟ ᱫᱮᱭᱟᱭᱟᱢ ᱥᱮ?",
     "Do you tell Tom everything?"
    ]
   ],
   "drills": [
    [
     "Say in Santali: Ziri never uses texting apps.",
     [
      "ᱡᱤᱨᱤ ᱛᱤᱥ ᱦᱚᱸ ᱚᱞ ᱮᱯ ᱵᱟᱭ ᱵᱮᱵᱷᱟᱨᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Your mobile beeped.",
     [
      "ᱟᱢᱟᱜ ᱢᱚᱵᱟᱭᱤᱞ ᱥᱟᱰᱮ ᱮᱱᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Tom received a message.",
     [
      "ᱴᱚᱢ ᱢᱤᱫᱴᱟᱹᱝ ᱠᱷᱚᱵᱚᱨ ᱧᱟᱢ ᱠᱮᱫᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: Sami used the app.",
     [
      "ᱥᱟᱢᱤ ᱮᱯ ᱵᱮᱵᱷᱟᱨ ᱠᱮᱫᱟᱭ ᱾"
     ]
    ],
    [
     "Say in Santali: I need those files.",
     [
      "ᱤᱧ ᱫᱚ ᱚᱱᱟ ᱠᱚ ᱨᱮᱫ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱠᱟᱱᱟ ᱾"
     ]
    ],
    [
     "Say in Santali: Do you tell Tom everything?",
     [
      "ᱟᱢ ᱴᱚᱢ ᱡᱷᱚᱛᱚ ᱢᱮᱛᱟ ᱫᱮᱭᱟᱭᱟᱢ ᱥᱮ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A message interrupts a conversation",
   "lines": [
    [
     "A",
     "ᱟᱢᱟᱜ ᱢᱚᱵᱟᱭᱤᱞ ᱥᱟᱰᱮ ᱮᱱᱟ ᱾",
     "Your mobile beeped."
    ],
    [
     "B",
     "ᱴᱚᱢ ᱢᱤᱫᱴᱟᱹᱝ ᱠᱷᱚᱵᱚᱨ ᱧᱟᱢ ᱠᱮᱫᱟᱭ ᱾",
     "Tom received a message."
    ],
    [
     "A",
     "ᱟᱢ ᱴᱚᱢ ᱡᱷᱚᱛᱚ ᱢᱮᱛᱟ ᱫᱮᱭᱟᱭᱟᱢ ᱥᱮ?",
     "Do you tell Tom everything?"
    ],
    [
     "B",
     "ᱵᱟᱝ",
     "No."
    ],
    [
     "A",
     "ᱤᱧ ᱫᱚ ᱚᱱᱟ ᱠᱚ ᱨᱮᱫ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱠᱟᱱᱟ ᱾",
     "I need those files."
    ],
    [
     "B",
     "ᱟᱹᱰᱤ ᱱᱟᱯᱟᱭ, ᱥᱟᱨᱦᱟᱣ ᱾",
     "Great, thanks."
    ]
   ],
   "qs": [
    {
     "q": "Does B say that they tell Tom everything?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Phones, apps, and files",
   "kind": "Article",
   "paras": [
    [
     "ᱟᱢᱟᱜ ᱢᱚᱵᱟᱭᱤᱞ ᱥᱟᱰᱮ ᱮᱱᱟ ᱾ ᱴᱚᱢ ᱢᱤᱫᱴᱟᱹᱝ ᱠᱷᱚᱵᱚᱨ ᱧᱟᱢ ᱠᱮᱫᱟᱭ ᱾",
     "Your mobile beeped. Tom received a message."
    ],
    [
     "ᱥᱟᱢᱤ ᱮᱯ ᱵᱮᱵᱷᱟᱨ ᱠᱮᱫᱟᱭ ᱾ ᱡᱤᱨᱤ ᱛᱤᱥ ᱦᱚᱸ ᱚᱞ ᱮᱯ ᱵᱟᱭ ᱵᱮᱵᱷᱟᱨᱟᱭ ᱾",
     "Sami used the app. Ziri never uses texting apps."
    ],
    [
     "ᱤᱧ ᱫᱚ ᱚᱱᱟ ᱠᱚ ᱨᱮᱫ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱠᱟᱱᱟ ᱾ ᱟᱢ ᱴᱚᱢ ᱡᱷᱚᱛᱚ ᱢᱮᱛᱟ ᱫᱮᱭᱟᱭᱟᱢ ᱥᱮ?",
     "I need those files. Do you tell Tom everything?"
    ]
   ],
   "qs": [
    {
     "q": "Who received a message?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who never uses texting apps?",
     "a": [
      "Ziri"
     ]
    },
    {
     "q": "What does the speaker need?",
     "a": [
      "Those files",
      "Files"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–100-word practice record of phone messages and app use. Make several short entries using only sentences supplied in this unit and earlier units. Report the phone alert, Tom’s message, Sami’s app use, Ziri’s texting habit, and the need for files. Reuse the attested sentences across entries instead of inventing new verb forms.",
   "sub": "Short entries that distinguish a completed event from a negative habit and preserve the supplied spellings.",
   "use": [
    "ᱢᱚᱵᱟᱭᱤᱞ",
    "ᱠᱷᱚᱵᱚᱨ",
    "ᱮᱯ"
   ],
   "model": [
    "ᱟᱢᱟᱜ ᱢᱚᱵᱟᱭᱤᱞ ᱥᱟᱰᱮ ᱮᱱᱟ ᱾ ᱴᱚᱢ ᱢᱤᱫᱴᱟᱹᱝ ᱠᱷᱚᱵᱚᱨ ᱧᱟᱢ ᱠᱮᱫᱟᱭ ᱾ ᱥᱟᱢᱤ ᱮᱯ ᱵᱮᱵᱷᱟᱨ ᱠᱮᱫᱟᱭ ᱾ ᱡᱤᱨᱤ ᱛᱤᱥ ᱦᱚᱸ ᱚᱞ ᱮᱯ ᱵᱟᱭ ᱵᱮᱵᱷᱟᱨᱟᱭ ᱾ ᱤᱧ ᱫᱚ ᱚᱱᱟ ᱠᱚ ᱨᱮᱫ ᱛᱤᱧ ᱫᱚᱨᱠᱟᱨ ᱠᱟᱱᱟ ᱾",
    "This short model reports events and a contrasting texting habit using complete attested sentences."
   ]
  }
 }
])['sat'];
export default makeCourse({
  id: 'sat', catalogId: 'sat', name: "Santali", variety: "Santali — foundation course built from attested corpus material",
  script: 'latin', dir: 'ltr', bcp47: "sat", tts: ["sat"], sr: "sat", hue: 335, emblem: "S", translit: false, charTokens: false,
  review: 'Model-assisted authoring from the language’s licensed corpora, every word and sentence attested there (96% of its sentences are quoted verbatim from the corpora, the rest composed from attested words); awaiting native-speaker review. Report any error from the item menu.',
  sources: b.sources, persons: [],
  units: b.units, vocab: b.vocab, grammar: b.grammar, dialogues: b.dialogues, texts: b.texts, scenarios: b.scenarios || [], writing: b.writing || [],
});
