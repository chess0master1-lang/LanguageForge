import { advBlock } from './_adv.js';

// Western Panjabi (Shahmukhi) B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PNB = advBlock('pnb', 18, [
 {
  "level": "A1",
  "title": "کیہ, کتھے: asking about names, places and work (kīh, kithe)",
  "goal": "Ask what, where and how with کیہ and کتھے, and name your city.",
  "can": [
   "I can ask تہاڈا کیہ ناں اے؟ and تہاڈا کیہ حال اے؟",
   "I can ask تسی کتھے رہندے ہو؟ and تُسی کیہ کم کردے ہو؟",
   "I can say میرے شہر دا ناں جہلم اے۔"
  ],
  "words": [
   [
    "کیہ",
    "what, how",
    "pron",
    "kīh"
   ],
   [
    "حال",
    "condition, state",
    "n",
    "hāl"
   ],
   [
    "کتھے",
    "where",
    "adv",
    "kithe"
   ],
   [
    "متلب",
    "meaning",
    "n",
    "matlab"
   ],
   [
    "ایسکا",
    "of this",
    "pron",
    "eskā"
   ],
   [
    "شہر",
    "city",
    "n",
    "śhr"
   ],
   [
    "جہلم",
    "Jhelum",
    "n",
    "jehlam"
   ],
   [
    "تہاڈا",
    "your",
    "pron",
    "tuhāḍā"
   ]
  ],
  "grammar": {
   "title": "Asking with کیہ and کتھے",
   "summary": "Western Panjabi asks with کیہ and کتھے: تسی کتھے رہندے ہو؟",
   "body": [
    "**کیہ** opens a question about a thing or a state: **تہاڈا کیہ ناں اے؟** (“What’s your name?”), **تہاڈا کیہ حال اے؟** (“How are you?”) and **تُسی کیہ کم کردے ہو؟** (“What do you do?”). The word **تہاڈا** (your) comes first in the first two.",
    "**کتھے** asks where: **تسی کتھے رہندے ہو؟** (“Where do you live?”). The answer pattern in the sentences is a noun phrase with **دا ناں … اے**: **میرے شہر دا ناں جہلم اے۔** (“The name of my city is Jhelum.”).",
    "To ask what a word means the sentences give **ایسکا متلب کےہ ہے؟** (“What does this mean?”), with **ہے** at the end."
   ],
   "ex": [
    [
     "تہاڈا کیہ ناں اے؟",
     "tuhāḍā kīh nāṅ e? — What's your name?"
    ],
    [
     "تہاڈا کیہ حال اے؟",
     "tuhāḍā kīh hāl e? — How are you?"
    ],
    [
     "تسی کتھے رہندے ہو؟",
     "tusī kithe rehnde ho? — Where do you live?"
    ],
    [
     "تُسی کیہ کم کردے ہو؟",
     "tusī kīh kamm karde ho? — What do you do?"
    ],
    [
     "ایسکا متلب کےہ ہے؟",
     "eskā matlab kīh hai? — What does this mean?"
    ],
    [
     "میرے شہر دا ناں جہلم اے۔",
     "mere shehr dā nāṅ jehlam e. — The name of my city is Jhelum."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): What’s your name?",
     [
      "تہاڈا کیہ ناں اے؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): How are you?",
     [
      "تہاڈا کیہ حال اے؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Where do you live?",
     [
      "تسی کتھے رہندے ہو؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): What do you do?",
     [
      "تُسی کیہ کم کردے ہو؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): What does this mean?",
     [
      "ایسکا متلب کےہ ہے؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): The name of my city is Jhelum.",
     [
      "میرے شہر دا ناں جہلم اے۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "کتھے رہندے ہو؟",
   "lines": [
    [
     "A",
     "تسی کتھے رہندے ہو؟",
     "tusī kithe rehnde ho? — Where do you live?"
    ],
    [
     "B",
     "میرے شہر دا ناں جہلم اے۔",
     "mere shehr dā nāṅ jehlam e. — The name of my city is Jhelum."
    ],
    [
     "A",
     "تُسی کیہ کم کردے ہو؟",
     "tusī kīh kamm karde ho? — What do you do?"
    ],
    [
     "B",
     "مینوں اے قرض بھگتانا اے۔",
     "mainūṅ e qarz bhugtāṇā e. — I have a debt to pay."
    ],
    [
     "A",
     "ایسکا متلب کےہ ہے؟",
     "eskā matlab kīh hai? — What does this mean?"
    ],
    [
     "B",
     "پاسورڈ \"میوریئل\" ہے۔",
     "pāsworḍ \"myūriel\" hai. — The password is \"Muiriel\"."
    ]
   ],
   "qs": [
    {
     "q": "What is the name of the city in the second line?",
     "a": [
      "Jhelum"
     ]
    },
    {
     "q": "What is the first question about?",
     "a": [
      "where B lives",
      "where you live"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "چاہندا, لوڑ: wanting and needing (chāhndā, loṛ)",
  "goal": "Say what you do not want and what is not needed, and make a suggestion.",
  "can": [
   "I can say میں سکول جانا نہیں چاہندا ہاں۔",
   "I can say لکن دی کئی لوڑ نیئں۔",
   "I can suggest چلو کچھ کریئے۔"
  ],
  "words": [
   [
    "چاہندا",
    "wanting",
    "v",
    "chāhndā"
   ],
   [
    "وا",
    "am (an ending)",
    "v",
    "wā"
   ],
   [
    "لوڑ",
    "need",
    "n",
    "loṛ"
   ],
   [
    "لکن",
    "hiding",
    "n",
    "lukkaṇ"
   ],
   [
    "کئی",
    "any, several",
    "det",
    "kaī"
   ],
   [
    "کریئے",
    "let us do",
    "v",
    "karīe"
   ],
   [
    "چلو",
    "come on, let us",
    "intj",
    "chalo"
   ],
   [
    "کچھ",
    "something",
    "pron",
    "kujh"
   ],
   [
    "نیئں",
    "is not",
    "v",
    "neīṅ"
   ],
   [
    "کج",
    "a few, some",
    "det",
    "kuj"
   ]
  ],
  "grammar": {
   "title": "Wanting, needing and suggesting",
   "summary": "The sentences say what is wanted or needed: میں سکول جانا نہیں چاہندا ہاں۔",
   "body": [
    "To say you do not want to do something the sentences use **چاہندا** after the action: **میں سکول جانا نہیں چاہندا وا۔** and **میں سکول جانا نہیں چاہندا ہاں۔** both mean “I don’t want to go to school”. They differ only in the ending, **وا** or **ہاں**.",
    "Need is **لوڑ**: **لکن دی کئی لوڑ نیئں۔** (“There’s no need to hide.”). A suggestion starts with **چلو**: **چلو کچھ کریئے۔** (“Let’s try something.”).",
    "A request for time is **مینوں کج دن دیو۔** (“Give me a day or two.”)."
   ],
   "ex": [
    [
     "میں سکول جانا نہیں چاہندا وا۔",
     "maiṅ skūl jāṇā nahīṅ chāhndā wā. — I don't want to go to school."
    ],
    [
     "میں سکول جانا نہیں چاہندا ہاں۔",
     "maiṅ skūl jāṇā nahīṅ chāhndā hāṅ. — I don't want to go to school."
    ],
    [
     "لکن دی کئی لوڑ نیئں۔",
     "lukkaṇ dī kaī loṛ neīṅ. — There's no need to hide."
    ],
    [
     "چلو کچھ کریئے۔",
     "chalo kujh karīe. — Let's try something."
    ],
    [
     "مینوں کج دن دیو۔",
     "mainūṅ kuj din deo. — Give me a day or two."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): I don’t want to go to school. (ending ہاں)",
     [
      "میں سکول جانا نہیں چاہندا ہاں۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I don’t want to go to school. (ending وا)",
     [
      "میں سکول جانا نہیں چاہندا وا۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): There’s no need to hide.",
     [
      "لکن دی کئی لوڑ نیئں۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Let’s try something.",
     [
      "چلو کچھ کریئے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Give me a day or two.",
     [
      "مینوں کج دن دیو۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "چلو کریئے",
   "lines": [
    [
     "A",
     "چلو کچھ کریئے۔",
     "chalo kujh karīe. — Let's try something."
    ],
    [
     "B",
     "میں سکول جانا نہیں چاہندا ہاں۔",
     "maiṅ skūl jāṇā nahīṅ chāhndā hāṅ. — I don't want to go to school."
    ],
    [
     "A",
     "لکن دی کئی لوڑ نیئں۔",
     "lukkaṇ dī kaī loṛ neīṅ. — There's no need to hide."
    ],
    [
     "B",
     "مینوں کج دن دیو۔",
     "mainūṅ kuj din deo. — Give me a day or two."
    ],
    [
     "A",
     "میں سکول جانا نہیں چاہندا وا۔",
     "maiṅ skūl jāṇā nahīṅ chāhndā wā. — I don't want to go to school."
    ],
    [
     "B",
     "چلو کچھ کریئے۔",
     "chalo kujh karīe. — Let's try something."
    ]
   ],
   "qs": [
    {
     "q": "What does A suggest?",
     "a": [
      "to try something"
     ]
    },
    {
     "q": "How many days does B ask for?",
     "a": [
      "a day or two"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short lines in Western Panjabi (Shahmukhi): say what you do not want to do, say there is no need for something and suggest that we try something. Use چاہندا, لوڑ and چلو.",
   "sub": "Uses چاہندا for not wanting, لوڑ for need and چلو for a suggestion.",
   "use": [
    "چاہندا",
    "لوڑ"
   ],
   "model": [
    "چلو کچھ کریئے۔ میں سکول جانا نہیں چاہندا ہاں۔ لکن دی کئی لوڑ نیئں۔ مینوں کج دن دیو۔",
    "The model suggests, says what it does not want, says there is no need and asks for time."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Forms of you: تو, تسی and توانو (tū, tusī, tuhānūṅ)",
  "goal": "Match the pronoun to the verb form in the three attested ways of saying You must tell me.",
  "can": [
   "I can say تو مینوں اے دس۔",
   "I can say تسی مینوں اے دسو۔",
   "I can say توانو اے مینوں دسنا پئے گا۔"
  ],
  "words": [
   [
    "تو",
    "you (with دس)",
    "pron",
    "tū"
   ],
   [
    "تسی",
    "you (with دسو and ہو)",
    "pron",
    "tusī"
   ],
   [
    "توانو",
    "to you (with دسنا پئے گا)",
    "pron",
    "tuhānūṅ"
   ],
   [
    "اسی",
    "we",
    "pron",
    "asī"
   ],
   [
    "اوہ",
    "he, she, that",
    "pron",
    "oh"
   ],
   [
    "سکدے",
    "can (plural)",
    "v",
    "sakde"
   ],
   [
    "نال",
    "with",
    "postp",
    "nāl"
   ],
   [
    "او",
    "he, she (alternative)",
    "pron",
    "o"
   ]
  ],
  "grammar": {
   "title": "You in three forms: تو, تسی and توانو",
   "summary": "The same English You must tell me is given with three forms of you: تو مینوں اے دس۔",
   "body": [
    "The sentences give **You must tell me.** three times with three address forms. With **تو** the verb is **دس**: **تو مینوں اے دس۔** With **تسی** it is **دسو**: **تسی مینوں اے دسو۔** With **توانو** (to you) the construction is **دسنا پئے گا**: **توانو اے مینوں دسنا پئے گا۔**",
    "The same forms of your and you show elsewhere: **تہاڈا کیہ ناں اے؟** (“What’s your name?”) and **تسی کتھے رہندے ہو؟** (“Where do you live?”) pair **تہاڈا** and **تسی**. For we the sentences give **اسی**: **اسی ٹام دے نال اے نہیں کر سکدے۔**",
    "The sentences show these forms and their verbs; they do not say more about when each is used."
   ],
   "ex": [
    [
     "تو مینوں اے دس۔",
     "tū mainūṅ e dass. — You must tell me."
    ],
    [
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ],
    [
     "توانو اے مینوں دسنا پئے گا۔",
     "tuhānūṅ e mainūṅ dassṇā paiegā. — You must tell me."
    ],
    [
     "تہاڈا کیہ ناں اے؟",
     "tuhāḍā kīh nāṅ e? — What's your name?"
    ],
    [
     "تسی کتھے رہندے ہو؟",
     "tusī kithe rehnde ho? — Where do you live?"
    ],
    [
     "اسی ٹام دے نال اے نہیں کر سکدے۔",
     "asī ṭām de nāl e nahīṅ kar sakde. — I can't do this to Tom."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with تو and دس)",
     [
      "تو مینوں اے دس۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with تسی and دسو)",
     [
      "تسی مینوں اے دسو۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with توانو)",
     [
      "توانو اے مینوں دسنا پئے گا۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): What’s your name?",
     [
      "تہاڈا کیہ ناں اے؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Where do you live? (with تسی)",
     [
      "تسی کتھے رہندے ہو؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I can’t do this to Tom. (with اسی)",
     [
      "اسی ٹام دے نال اے نہیں کر سکدے۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "تو یا تسی",
   "lines": [
    [
     "A",
     "تہاڈا کیہ ناں اے؟",
     "tuhāḍā kīh nāṅ e? — What's your name?"
    ],
    [
     "B",
     "تو مینوں اے دس۔",
     "tū mainūṅ e dass. — You must tell me."
    ],
    [
     "A",
     "تسی کتھے رہندے ہو؟",
     "tusī kithe rehnde ho? — Where do you live?"
    ],
    [
     "B",
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ],
    [
     "A",
     "تُسی کیہ کم کردے ہو؟",
     "tusī kīh kamm karde ho? — What do you do?"
    ],
    [
     "B",
     "توانو اے مینوں دسنا پئے گا۔",
     "tuhānūṅ e mainūṅ dassṇā paiegā. — You must tell me."
    ]
   ],
   "qs": [
    {
     "q": "Which verb form goes with تسی in the fourth line?",
     "a": [
      "دسو"
     ]
    },
    {
     "q": "Which pronoun is used in the last line?",
     "a": [
      "توانو"
     ]
    }
   ]
  },
  "text": {
   "title": "مینوں اے دسو",
   "kind": "Letter",
   "paras": [
    [
     "تہاڈا کیہ ناں اے؟ تسی کتھے رہندے ہو؟",
     "tuhāḍā kīh nāṅ e? tusī kithe rehnde ho? — What's your name? Where do you live?"
    ],
    [
     "تو مینوں اے دس۔ تسی مینوں اے دسو۔",
     "tū mainūṅ e dass. tusī mainūṅ e daso. — You must tell me. You must tell me."
    ],
    [
     "توانو اے مینوں دسنا پئے گا۔ تُسی کیہ کم کردے ہو؟",
     "tuhānūṅ e mainūṅ dassṇā paiegā. tusī kīh kamm karde ho? — You must tell me. What do you do?"
    ]
   ],
   "qs": [
    {
     "q": "Which verb form follows تو in the second paragraph?",
     "a": [
      "دس"
     ]
    },
    {
     "q": "What does the third paragraph start with?",
     "a": [
      "توانو"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short lines in Western Panjabi (Shahmukhi) asking a person their name, where they live, and telling them they must tell you something. Use تو or تسی.",
   "sub": "Uses تو with دس or تسی with دسو and ہو.",
   "use": [
    "تو",
    "تسی"
   ],
   "model": [
    "تہاڈا کیہ ناں اے؟ تسی کتھے رہندے ہو؟ تو مینوں اے دس۔ تسی مینوں اے دسو۔ توانو اے مینوں دسنا پئے گا۔ تُسی کیہ کم کردے ہو؟",
    "The model asks two questions with تہاڈا and تسی, then gives the command in two forms."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Command verbs: دس and دسو, لے لے and دیو (dass, daso, deo)",
  "goal": "Match the command verb to تو or تسی and to the attested requests.",
  "can": [
   "I can say دس with تو and دسو with تسی.",
   "I can say چند دنا دی چھٹی لے لے۔",
   "I can ask مینوں کج دن دیو۔"
  ],
  "words": [
   [
    "دس",
    "tell (command)",
    "v",
    "dass"
   ],
   [
    "دسو",
    "tell (command)",
    "v",
    "daso"
   ],
   [
    "دیو",
    "give (command)",
    "v",
    "deo"
   ],
   [
    "لے",
    "take (command)",
    "v",
    "le"
   ],
   [
    "چھٹی",
    "day off",
    "n",
    "chuṭṭī"
   ],
   [
    "چند",
    "a few",
    "det",
    "chand"
   ],
   [
    "دنا",
    "days",
    "n",
    "dināṅ"
   ],
   [
    "مینوں",
    "to me",
    "pron",
    "mainūṅ"
   ]
  ],
  "grammar": {
   "title": "Command verbs: دس, دسو, دیو and لے",
   "summary": "Command verbs come in two shapes: دس with تو and دسو with تسی.",
   "body": [
    "A command verb in the sentences ends in two ways. With **تو** it is **دس**: **تو مینوں اے دس۔** With **تسی** it is **دسو**: **تسی مینوں اے دسو۔**",
    "A request to give uses **دیو**: **مینوں کج دن دیو۔** (“Give me a day or two.”). A command to take uses the verb twice: **چند دنا دی چھٹی لے لے۔** (“Take a few days off.”).",
    "The sentences show the endings -ــ (دس), -و (دسو) and -یو (دیو), and do not say which is used with whom beyond the pronoun."
   ],
   "ex": [
    [
     "تو مینوں اے دس۔",
     "tū mainūṅ e dass. — You must tell me."
    ],
    [
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ],
    [
     "مینوں کج دن دیو۔",
     "mainūṅ kuj din deo. — Give me a day or two."
    ],
    [
     "چند دنا دی چھٹی لے لے۔",
     "chand dināṅ dī chuṭṭī le le. — Take a few days off."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with تو)",
     [
      "تو مینوں اے دس۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with تسی)",
     [
      "تسی مینوں اے دسو۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Give me a day or two.",
     [
      "مینوں کج دن دیو۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Take a few days off.",
     [
      "چند دنا دی چھٹی لے لے۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "دس، دسو، دیو",
   "lines": [
    [
     "A",
     "مینوں کج دن دیو۔",
     "mainūṅ kuj din deo. — Give me a day or two."
    ],
    [
     "B",
     "چند دنا دی چھٹی لے لے۔",
     "chand dināṅ dī chuṭṭī le le. — Take a few days off."
    ],
    [
     "A",
     "تو مینوں اے دس۔",
     "tū mainūṅ e dass. — You must tell me."
    ],
    [
     "B",
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ],
    [
     "A",
     "چلو کچھ کریئے۔",
     "chalo kujh karīe. — Let's try something."
    ],
    [
     "B",
     "مینوں کج دن دیو۔",
     "mainūṅ kuj din deo. — Give me a day or two."
    ]
   ],
   "qs": [
    {
     "q": "What does the second line tell the speaker to take?",
     "a": [
      "a few days off"
     ]
    },
    {
     "q": "Which line uses دسو?",
     "a": [
      "the fourth"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Completed events: ہو گیا اے, ملییا, کیتا",
  "goal": "Report what happened with ہو گیا, ملییا, ملی and the ‘نے’ marker.",
  "can": [
   "I can say اک بچہ گُم ہو گیا اے۔",
   "I can say ٹام نے … کیتا۔",
   "I can say مینوں … خط ملییا۔"
  ],
  "words": [
   [
    "گُم",
    "missing",
    "adj",
    "gum"
   ],
   [
    "گیا",
    "went, became",
    "v",
    "gayā"
   ],
   [
    "ڈرامہ",
    "pretence, drama",
    "n",
    "ḍrāmā"
   ],
   [
    "کیتا",
    "did",
    "v",
    "kītā"
   ],
   [
    "ٹام",
    "Tom",
    "n",
    "ṭām"
   ],
   [
    "خط",
    "letter",
    "n",
    "khat"
   ],
   [
    "ملییا",
    "received",
    "v",
    "miliā"
   ],
   [
    "ملی",
    "received (feminine)",
    "v",
    "milī"
   ],
   [
    "انگریزی",
    "English",
    "n",
    "angrezī"
   ],
   [
    "لاجواب",
    "speechless",
    "adj",
    "lājawāb"
   ],
   [
    "بارش",
    "rain",
    "n",
    "bārish"
   ],
   [
    "ہوئی",
    "happened",
    "v",
    "hoī"
   ]
  ],
  "grammar": {
   "title": "What happened: ہو گیا, کیتا and ملییا",
   "summary": "The sentences report events with ہو گیا, نے … کیتا and ملییا: اک بچہ گُم ہو گیا اے۔",
   "body": [
    "**ہو گیا** reports a result: **اک بچہ گُم ہو گیا اے۔** (“A child is missing.”) and **میں لاجواب ہو گیا ہاں۔** (“I’m at a loss for words.”). The helper changes with the speaker: **اے** with a child, **ہاں** with I.",
    "**نے** marks the doer in **ٹام نے بیمار ہون دا ڈرامہ کیتا۔** (“Tom pretended he was sick.”). The word list marks نے as the ergative case marker.",
    "Receiving a letter is told two ways: **مینوں کل انگریزی وچ اک خط ملییا۔** and **کل مینوں انگریزی دے وچ اک چھٹی ملی۔** Both mean “I received a letter in English yesterday”; the sentences do not explain why the verb is ملییا in one and ملی in the other. Weather: **کافی تیز بارش ہوئی۔** (“A heavy rain fell.”)."
   ],
   "ex": [
    [
     "اک بچہ گُم ہو گیا اے۔",
     "ikk bachā gum ho gayā e. — A child is missing."
    ],
    [
     "ٹام نے بیمار ہون دا ڈرامہ کیتا۔",
     "ṭām ne bīmār hoṇ dā ḍrāmā kītā. — Tom pretended he was sick."
    ],
    [
     "مینوں کل انگریزی وچ اک خط ملییا۔",
     "mainūṅ kal angrezī vicc ikk khat miliā. — I received a letter in English yesterday."
    ],
    [
     "کل مینوں انگریزی دے وچ اک چھٹی ملی۔",
     "kal mainūṅ angrezī de vicc ikk chiṭṭhī milī. — I received a letter in English yesterday."
    ],
    [
     "میں لاجواب ہو گیا ہاں۔",
     "maiṅ lājawāb ho gayā hāṅ. — I'm at a loss for words."
    ],
    [
     "کافی تیز بارش ہوئی۔",
     "kāfī tez bārish hoī. — A heavy rain fell."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): A child is missing.",
     [
      "اک بچہ گُم ہو گیا اے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Tom pretended he was sick.",
     [
      "ٹام نے بیمار ہون دا ڈرامہ کیتا۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I received a letter in English yesterday. (with خط)",
     [
      "مینوں کل انگریزی وچ اک خط ملییا۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I received a letter in English yesterday. (with ملی)",
     [
      "کل مینوں انگریزی دے وچ اک چھٹی ملی۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I’m at a loss for words.",
     [
      "میں لاجواب ہو گیا ہاں۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): A heavy rain fell.",
     [
      "کافی تیز بارش ہوئی۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "کیہ ہویا؟",
   "lines": [
    [
     "A",
     "اک بچہ گُم ہو گیا اے۔",
     "ikk bachā gum ho gayā e. — A child is missing."
    ],
    [
     "B",
     "میں لاجواب ہو گیا ہاں۔",
     "maiṅ lājawāb ho gayā hāṅ. — I'm at a loss for words."
    ],
    [
     "A",
     "ٹام نے بیمار ہون دا ڈرامہ کیتا۔",
     "ṭām ne bīmār hoṇ dā ḍrāmā kītā. — Tom pretended he was sick."
    ],
    [
     "B",
     "مینوں کل انگریزی وچ اک خط ملییا۔",
     "mainūṅ kal angrezī vicc ikk khat miliā. — I received a letter in English yesterday."
    ],
    [
     "A",
     "کافی تیز بارش ہوئی۔",
     "kāfī tez bārish hoī. — A heavy rain fell."
    ],
    [
     "B",
     "کل مینوں انگریزی دے وچ اک چھٹی ملی۔",
     "kal mainūṅ angrezī de vicc ikk chiṭṭhī milī. — I received a letter in English yesterday."
    ]
   ],
   "qs": [
    {
     "q": "Who is missing in the first line?",
     "a": [
      "a child"
     ]
    },
    {
     "q": "What fell in the fifth line?",
     "a": [
      "heavy rain"
     ]
    }
   ]
  },
  "text": {
   "title": "اک دن",
   "kind": "Story",
   "paras": [
    [
     "اک بچہ گُم ہو گیا اے۔ میں لاجواب ہو گیا ہاں۔",
     "ikk bachā gum ho gayā e. maiṅ lājawāb ho gayā hāṅ. — A child is missing. I'm at a loss for words."
    ],
    [
     "ٹام نے بیمار ہون دا ڈرامہ کیتا۔ مینوں کل انگریزی وچ اک خط ملییا۔",
     "ṭām ne bīmār hoṇ dā ḍrāmā kītā. mainūṅ kal angrezī vicc ikk khat miliā. — Tom pretended he was sick. I received a letter in English yesterday."
    ],
    [
     "کافی تیز بارش ہوئی۔ کل مینوں انگریزی دے وچ اک چھٹی ملی۔",
     "kāfī tez bārish hoī. kal mainūṅ angrezī de vicc ikk chiṭṭhī milī. — A heavy rain fell. I received a letter in English yesterday."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom pretend?",
     "a": [
      "that he was sick"
     ]
    },
    {
     "q": "What did the writer receive?",
     "a": [
      "a letter in English"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "دیکھدا اے, پئی اے: what happens and what is going on",
  "goal": "Describe a habit with دیکھدا اے and something going on with پئی اے.",
  "can": [
   "I can say ٹی وی دیکھدا اے۔",
   "I can say ٹیکسی اڈیکدی پئی اے۔",
   "I can say اوہ بہوں گل کردی اے۔"
  ],
  "words": [
   [
    "دیکھدا",
    "watches",
    "v",
    "dekhdā"
   ],
   [
    "زیادہ",
    "most",
    "adv",
    "zyādā"
   ],
   [
    "تر",
    "more (in زیادہ تر)",
    "adv",
    "tar"
   ],
   [
    "رات",
    "night",
    "n",
    "pnb"
   ],
   [
    "کھانے",
    "meal",
    "n",
    "khāṇe"
   ],
   [
    "بعد",
    "after",
    "postp",
    "baad"
   ],
   [
    "اڈیکدی",
    "waiting",
    "v",
    "aḍīkdī"
   ],
   [
    "ٹیکسی",
    "taxi",
    "n",
    "ṭaiksī"
   ],
   [
    "پئی",
    "is (continuing)",
    "v",
    "paī"
   ],
   [
    "بہوں",
    "very, too much",
    "adv",
    "bahūṅ"
   ]
  ],
  "grammar": {
   "title": "Habits and what is going on",
   "summary": "A habit ends in دیکھدا اے; an action going on uses پئی اے: ٹیکسی اڈیکدی پئی اے۔",
   "body": [
    "A habit is told with a verb ending in **-دا** or **-دی** plus **اے**: **میرا پیو رات دے کھانے دے بعد زیادہ تر ٹی وی دیکھدا اے۔** (“My father usually watches television after dinner.”) and **اوہ بہوں گل کردی اے۔** (“She speaks too much.”). The ending changes from **دیکھدا** (a man) to **کردی** (a woman).",
    "Something going on now adds **پئی**: **ٹیکسی اڈیکدی پئی اے۔** (“A cab is waiting.”).",
    "The frequency words in the sentences are **زیادہ تر** (usually) and **بہوں** (too much). A past event with **ہوئی** is **کافی تیز بارش ہوئی۔**"
   ],
   "ex": [
    [
     "میرا پیو رات دے کھانے دے بعد زیادہ تر ٹی وی دیکھدا اے۔",
     "merā pio rāt de khāṇe de baad zyādā tar ṭī vī dekhdā e. — My father usually watches television after dinner."
    ],
    [
     "ٹیکسی اڈیکدی پئی اے۔",
     "ṭaiksī aḍīkdī paī e. — A cab is waiting."
    ],
    [
     "اوہ بہوں گل کردی اے۔",
     "oh bahūṅ gall kardī e. — She speaks too much."
    ],
    [
     "کافی تیز بارش ہوئی۔",
     "kāfī tez bārish hoī. — A heavy rain fell."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): My father usually watches television after dinner.",
     [
      "میرا پیو رات دے کھانے دے بعد زیادہ تر ٹی وی دیکھدا اے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): A cab is waiting.",
     [
      "ٹیکسی اڈیکدی پئی اے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): She speaks too much.",
     [
      "اوہ بہوں گل کردی اے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): A heavy rain fell.",
     [
      "کافی تیز بارش ہوئی۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ہر روز",
   "lines": [
    [
     "A",
     "میرا پیو رات دے کھانے دے بعد زیادہ تر ٹی وی دیکھدا اے۔",
     "merā pio rāt de khāṇe de baad zyādā tar ṭī vī dekhdā e. — My father usually watches television after dinner."
    ],
    [
     "B",
     "اوہ بہوں گل کردی اے۔",
     "oh bahūṅ gall kardī e. — She speaks too much."
    ],
    [
     "A",
     "ٹیکسی اڈیکدی پئی اے۔",
     "ṭaiksī aḍīkdī paī e. — A cab is waiting."
    ],
    [
     "B",
     "کافی تیز بارش ہوئی۔",
     "kāfī tez bārish hoī. — A heavy rain fell."
    ],
    [
     "A",
     "میرا پیو رات دے کھانے دے بعد زیادہ تر ٹی وی دیکھدا اے۔",
     "merā pio rāt de khāṇe de baad zyādā tar ṭī vī dekhdā e. — My father usually watches television after dinner."
    ]
   ],
   "qs": [
    {
     "q": "What does the father usually do after dinner?",
     "a": [
      "watches television"
     ]
    },
    {
     "q": "Who is waiting?",
     "a": [
      "a cab"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short lines in Western Panjabi (Shahmukhi) about a person at home: what a father usually does, what a woman does too much, and what is waiting outside. Use دیکھدا, کردی and پئی.",
   "sub": "Uses دیکھدا اے, کردی اے and پئی اے correctly.",
   "use": [
    "دیکھدا",
    "ٹیکسی"
   ],
   "model": [
    "میرا پیو رات دے کھانے دے بعد زیادہ تر ٹی وی دیکھدا اے۔ اوہ بہوں گل کردی اے۔ ٹیکسی اڈیکدی پئی اے۔",
    "The model shows a habit for a man, a habit for a woman and an action going on."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ہے and اے: having, naming and describing",
  "goal": "Ask for a book, give a password, name a city and call something bad with ہے and اے.",
  "can": [
   "I can ask کی تُہاڈے کول … لُغت ہے؟",
   "I can say پاسورڈ … ہے۔",
   "I can say اوہ خرگوش بُرا سی۔"
  ],
  "words": [
   [
    "لُغت",
    "dictionary",
    "n",
    "lughat"
   ],
   [
    "پھرینچ",
    "French",
    "adj",
    "phrench"
   ],
   [
    "زُبان",
    "language",
    "n",
    "zubān"
   ],
   [
    "تُہاڈے",
    "your",
    "pron",
    "tuhāḍe"
   ],
   [
    "پاسورڈ",
    "password",
    "n",
    "pāsworḍ"
   ],
   [
    "میوریئل",
    "Muiriel",
    "n",
    "myūriel"
   ],
   [
    "میرا",
    "my",
    "pron",
    "merā"
   ],
   [
    "کےہ",
    "what",
    "pron",
    "keh"
   ]
  ],
  "grammar": {
   "title": "ہے, اے and سی: having, naming, describing",
   "summary": "ہے and اے close a statement: پاسورڈ “میوریئل” ہے۔",
   "body": [
    "A question about having starts with **کی** and uses **کول**: **کی تُہاڈے کول پھرینچ زُبان دی لُغت ہے؟** (“Do you have a French dictionary?”). The answer to a question about meaning is asked with **ایسکا متلب کےہ ہے؟**.",
    "Naming ends in **ہے** or **اے**: **پاسورڈ “میوریئل” ہے۔** (“The password is Muiriel.”) and **میرے شہر دا ناں جہلم اے۔** (“The name of my city is Jhelum.”).",
    "A description in the past uses **سی**: **اوہ خرگوش بُرا سی۔** (“That was an evil bunny.”)."
   ],
   "ex": [
    [
     "کی تُہاڈے کول پھرینچ زُبان دی لُغت ہے؟",
     "kī tuhāḍe kol phrench zubān dī lughat hai? — Do you have a French dictionary?"
    ],
    [
     "ایسکا متلب کےہ ہے؟",
     "eskā matlab kīh hai? — What does this mean?"
    ],
    [
     "پاسورڈ \"میوریئل\" ہے۔",
     "pāsworḍ \"myūriel\" hai. — The password is \"Muiriel\"."
    ],
    [
     "میرے شہر دا ناں جہلم اے۔",
     "mere shehr dā nāṅ jehlam e. — The name of my city is Jhelum."
    ],
    [
     "اوہ خرگوش بُرا سی۔",
     "oh khargosh burā sī. — That was an evil bunny."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): Do you have a French dictionary?",
     [
      "کی تُہاڈے کول پھرینچ زُبان دی لُغت ہے؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): What does this mean?",
     [
      "ایسکا متلب کےہ ہے؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): The password is “Muiriel”.",
     [
      "پاسورڈ \"میوریئل\" ہے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): The name of my city is Jhelum.",
     [
      "میرے شہر دا ناں جہلم اے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): That was an evil bunny.",
     [
      "اوہ خرگوش بُرا سی۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "لُغت تے پاسورڈ",
   "lines": [
    [
     "A",
     "کی تُہاڈے کول پھرینچ زُبان دی لُغت ہے؟",
     "kī tuhāḍe kol phrench zubān dī lughat hai? — Do you have a French dictionary?"
    ],
    [
     "B",
     "ایسکا متلب کےہ ہے؟",
     "eskā matlab kīh hai? — What does this mean?"
    ],
    [
     "A",
     "پاسورڈ \"میوریئل\" ہے۔",
     "pāsworḍ \"myūriel\" hai. — The password is \"Muiriel\"."
    ],
    [
     "B",
     "میرے شہر دا ناں جہلم اے۔",
     "mere shehr dā nāṅ jehlam e. — The name of my city is Jhelum."
    ],
    [
     "A",
     "اوہ خرگوش بُرا سی۔",
     "oh khargosh burā sī. — That was an evil bunny."
    ],
    [
     "B",
     "ایسکا متلب کےہ ہے؟",
     "eskā matlab kīh hai? — What does this mean?"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to have?",
     "a": [
      "a French dictionary"
     ]
    },
    {
     "q": "What is the password?",
     "a": [
      "Muiriel"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Command and obligation: دسو and دسنا پئے گا (daso, dassṇā paiegā)",
  "goal": "Match a command with دسو to the obligation توانو … دسنا پئے گا.",
  "can": [
   "I can say تسی مینوں اے دسو۔",
   "I can say توانو اے مینوں دسنا پئے گا۔",
   "I can say مینوں اے قرض بھگتانا اے۔"
  ],
  "words": [
   [
    "دسنا",
    "to tell",
    "v",
    "dassṇā"
   ],
   [
    "پئے",
    "must (with گا)",
    "v",
    "paie"
   ],
   [
    "گا",
    "will (an ending)",
    "particle",
    "gā"
   ],
   [
    "قرض",
    "debt",
    "n",
    "qarz"
   ],
   [
    "بھگتانا",
    "to pay off",
    "v",
    "bhugtāṇā"
   ],
   [
    "کہاں",
    "I say",
    "v",
    "kahāṅ"
   ],
   [
    "جلدی",
    "soon",
    "adv",
    "jaldī"
   ],
   [
    "واپس",
    "back",
    "adv",
    "wāpas"
   ]
  ],
  "grammar": {
   "title": "Command and obligation for the same meaning",
   "summary": "You must tell me is given as a command and as an obligation: توانو اے مینوں دسنا پئے گا۔",
   "body": [
    "The same English **You must tell me.** is given as a command with **دسو** (**تسی مینوں اے دسو۔**) and as an obligation with **دسنا پئے گا** (**توانو اے مینوں دسنا پئے گا۔**). In the second, the person is **توانو** (to you) and the action is **دسنا**.",
    "Another obligation with the same shape: **مینوں اے قرض بھگتانا اے۔** (“I have a debt to pay.”): **مینوں** (to me), the thing, **بھگتانا** and **اے**.",
    "Other sentences show no obligation: **میں جلدی واپس آوانگی۔** (“I will be back soon.”) and **مینوں نہیں پتہ میں کی کہاں۔** (“I just don’t know what to say.”). The sentences give the two wordings but do not say how they differ in use."
   ],
   "ex": [
    [
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ],
    [
     "توانو اے مینوں دسنا پئے گا۔",
     "tuhānūṅ e mainūṅ dassṇā paiegā. — You must tell me."
    ],
    [
     "مینوں اے قرض بھگتانا اے۔",
     "mainūṅ e qarz bhugtāṇā e. — I have a debt to pay."
    ],
    [
     "تو مینوں اے دس۔",
     "tū mainūṅ e dass. — You must tell me."
    ],
    [
     "میں جلدی واپس آوانگی۔",
     "maiṅ jaldī wāpas āwāṅgī. — I will be back soon."
    ],
    [
     "مینوں نہیں پتہ میں کی کہاں۔",
     "mainūṅ nahīṅ patā maiṅ kī kahāṅ. — I just don't know what to say."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (a command with دسو)",
     [
      "تسی مینوں اے دسو۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with دسنا پئے گا)",
     [
      "توانو اے مینوں دسنا پئے گا۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I have a debt to pay.",
     [
      "مینوں اے قرض بھگتانا اے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with تو)",
     [
      "تو مینوں اے دس۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I will be back soon.",
     [
      "میں جلدی واپس آوانگی۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): I just don’t know what to say.",
     [
      "مینوں نہیں پتہ میں کی کہاں۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "دسو یا دسنا پئے گا",
   "lines": [
    [
     "A",
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ],
    [
     "B",
     "توانو اے مینوں دسنا پئے گا۔",
     "tuhānūṅ e mainūṅ dassṇā paiegā. — You must tell me."
    ],
    [
     "A",
     "مینوں اے قرض بھگتانا اے۔",
     "mainūṅ e qarz bhugtāṇā e. — I have a debt to pay."
    ],
    [
     "B",
     "میں جلدی واپس آوانگی۔",
     "maiṅ jaldī wāpas āwāṅgī. — I will be back soon."
    ],
    [
     "A",
     "مینوں نہیں پتہ میں کی کہاں۔",
     "mainūṅ nahīṅ patā maiṅ kī kahāṅ. — I just don't know what to say."
    ],
    [
     "B",
     "تو مینوں اے دس۔",
     "tū mainūṅ e dass. — You must tell me."
    ]
   ],
   "qs": [
    {
     "q": "Which line is an obligation about a debt?",
     "a": [
      "the third"
     ]
    },
    {
     "q": "What does the speaker promise in the fourth line?",
     "a": [
      "to be back soon"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "آوانگی, ہوئگا, ہو گی ہے: looking ahead and now",
  "goal": "Say what will happen and what is the case now with آوانگی, ہوئگا and ہو گی ہے.",
  "can": [
   "I can say میں جلدی واپس آوانگی۔",
   "I can say ایہہ تاں کدی ختم نہیں ہوئگا۔",
   "I can say میرئل ہن ویہاں ورھئاں دی ہو گی ہے۔"
  ],
  "words": [
   [
    "آوانگی",
    "I will come",
    "v",
    "āwāṅgī"
   ],
   [
    "ہوئگا",
    "will be",
    "v",
    "hoūgā"
   ],
   [
    "ختم",
    "finished",
    "adj",
    "khatam"
   ],
   [
    "کدی",
    "ever",
    "adv",
    "kaddī"
   ],
   [
    "تاں",
    "then, indeed",
    "conj",
    "tāṅ"
   ],
   [
    "ایہہ",
    "this",
    "pron",
    "eh"
   ],
   [
    "میرئل",
    "Muiriel",
    "n",
    "mīriel"
   ],
   [
    "ویہاں",
    "twenty",
    "num",
    "vīhāṅ"
   ],
   [
    "ورھئاں",
    "years",
    "n",
    "varhiāṅ"
   ],
   [
    "اونا",
    "them, him (oblique)",
    "pron",
    "unāṅ"
   ],
   [
    "بارے",
    "about",
    "postp",
    "bāre"
   ],
   [
    "پریشان",
    "worried",
    "adj",
    "pareshān"
   ],
   [
    "ہیگے",
    "are",
    "v",
    "hege"
   ]
  ],
  "grammar": {
   "title": "Future and present: آوانگی and ہوئگا",
   "summary": "A future verb ends in -انگی or -ئگا: میں جلدی واپس آوانگی۔",
   "body": [
    "A future verb in the sentences ends in **-نگی** or **-گا**: **میں جلدی واپس آوانگی۔** (“I will be back soon.”) and **ایہہ تاں کدی ختم نہیں ہوئگا۔** (“This is never going to end.”).",
    "The present state uses **ہے** or **ہیگے نے**: **میرئل ہن ویہاں ورھئاں دی ہو گی ہے۔** (“Muiriel is 20 now.”) and **او اونا دے بارے وچ پریشان ہیگے نے۔** (“They’re concerned about him.”).",
    "A suggestion and an instruction round off the group: **چلو کچھ کریئے۔** and **چند دنا دی چھٹی لے لے۔**"
   ],
   "ex": [
    [
     "میں جلدی واپس آوانگی۔",
     "maiṅ jaldī wāpas āwāṅgī. — I will be back soon."
    ],
    [
     "ایہہ تاں کدی ختم نہیں ہوئگا۔",
     "eh tāṅ kaddī khatam nahīṅ hoūgā. — This is never going to end."
    ],
    [
     "میرئل ہن ویہاں ورھئاں دی ہو گی ہے۔",
     "mīriel han vīhāṅ varhiāṅ dī ho gaī hai. — Muiriel is 20 now."
    ],
    [
     "او اونا دے بارے وچ پریشان ہیگے نے۔",
     "o unāṅ de bāre vicc pareshān hege ne. — They're concerned about him."
    ],
    [
     "چلو کچھ کریئے۔",
     "chalo kujh karīe. — Let's try something."
    ],
    [
     "چند دنا دی چھٹی لے لے۔",
     "chand dināṅ dī chuṭṭī le le. — Take a few days off."
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): I will be back soon.",
     [
      "میں جلدی واپس آوانگی۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): This is never going to end.",
     [
      "ایہہ تاں کدی ختم نہیں ہوئگا۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Muiriel is 20 now.",
     [
      "میرئل ہن ویہاں ورھئاں دی ہو گی ہے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): They’re concerned about him.",
     [
      "او اونا دے بارے وچ پریشان ہیگے نے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Let’s try something.",
     [
      "چلو کچھ کریئے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): Take a few days off.",
     [
      "چند دنا دی چھٹی لے لے۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "اگے تے ہن",
   "lines": [
    [
     "A",
     "میں جلدی واپس آوانگی۔",
     "maiṅ jaldī wāpas āwāṅgī. — I will be back soon."
    ],
    [
     "B",
     "ایہہ تاں کدی ختم نہیں ہوئگا۔",
     "eh tāṅ kaddī khatam nahīṅ hoūgā. — This is never going to end."
    ],
    [
     "A",
     "میرئل ہن ویہاں ورھئاں دی ہو گی ہے۔",
     "mīriel han vīhāṅ varhiāṅ dī ho gaī hai. — Muiriel is 20 now."
    ],
    [
     "B",
     "او اونا دے بارے وچ پریشان ہیگے نے۔",
     "o unāṅ de bāre vicc pareshān hege ne. — They're concerned about him."
    ],
    [
     "A",
     "چلو کچھ کریئے۔",
     "chalo kujh karīe. — Let's try something."
    ],
    [
     "B",
     "چند دنا دی چھٹی لے لے۔",
     "chand dināṅ dī chuṭṭī le le. — Take a few days off."
    ]
   ],
   "qs": [
    {
     "q": "What does the first speaker promise?",
     "a": [
      "to be back soon"
     ]
    },
    {
     "q": "How old is Muiriel now?",
     "a": [
      "twenty"
     ]
    }
   ]
  },
  "text": {
   "title": "ہن تے اگے",
   "kind": "Story",
   "paras": [
    [
     "میں جلدی واپس آوانگی۔ ایہہ تاں کدی ختم نہیں ہوئگا۔",
     "maiṅ jaldī wāpas āwāṅgī. eh tāṅ kaddī khatam nahīṅ hoūgā. — I will be back soon. This is never going to end."
    ],
    [
     "میرئل ہن ویہاں ورھئاں دی ہو گی ہے۔ او اونا دے بارے وچ پریشان ہیگے نے۔",
     "mīriel han vīhāṅ varhiāṅ dī ho gaī hai. o unāṅ de bāre vicc pareshān hege ne. — Muiriel is 20 now. They're concerned about him."
    ],
    [
     "چلو کچھ کریئے۔ چند دنا دی چھٹی لے لے۔",
     "chalo kujh karīe. chand dināṅ dī chuṭṭī le le. — Let's try something. Take a few days off."
    ]
   ],
   "qs": [
    {
     "q": "What will never end?",
     "a": [
      "this"
     ]
    },
    {
     "q": "Who is concerned?",
     "a": [
      "they"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short lines in Western Panjabi (Shahmukhi): say you will be back soon, say something will never end, say how old someone is now and suggest trying something. Use آوانگی and ہوئگا.",
   "sub": "Uses آوانگی and ہوئگا for the future and ہے for now.",
   "use": [
    "آوانگی",
    "ہوئگا"
   ],
   "model": [
    "میں جلدی واپس آوانگی۔ ایہہ تاں کدی ختم نہیں ہوئگا۔ میرئل ہن ویہاں ورھئاں دی ہو گی ہے۔ چلو کچھ کریئے۔",
    "The model uses two future verbs, a present state and a suggestion."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Verb agreement: تسی … ہو and the endings -دے ہو, -دی اے",
  "goal": "Match the verb ending to تسی and to a third-person subject.",
  "can": [
   "I can say تسی کتھے رہندے ہو؟ and تُسی کیہ کم کردے ہو؟",
   "I can say اوہ بہوں گل کردی اے۔",
   "I can say اوہ خرگوش بُرا سی۔"
  ],
  "words": [
   [
    "رہندے",
    "live",
    "v",
    "rehnde"
   ],
   [
    "کردے",
    "do",
    "v",
    "karde"
   ],
   [
    "ہو",
    "are (with تسی)",
    "v",
    "ho"
   ],
   [
    "تُسی",
    "you",
    "pron",
    "tusī"
   ],
   [
    "کردی",
    "does (feminine)",
    "v",
    "kardī"
   ],
   [
    "گل",
    "talk",
    "n",
    "gall"
   ],
   [
    "خرگوش",
    "rabbit",
    "n",
    "khargosh"
   ],
   [
    "بُرا",
    "evil",
    "adj",
    "burā"
   ]
  ],
  "grammar": {
   "title": "Verb endings after تسی and after one other person",
   "summary": "With تسی the verb ends in -دے ہو; with one other person it ends in -دی اے.",
   "body": [
    "With **تسی** the present verb ends in **-دے** and is followed by **ہو**: **تسی کتھے رہندے ہو؟** (“Where do you live?”) and **تُسی کیہ کم کردے ہو؟** (“What do you do?”).",
    "With one other person the verb ends in **-دی** and is followed by **اے**: **اوہ بہوں گل کردی اے۔** (“She speaks too much.”). The past with one other subject uses **سی**: **اوہ خرگوش بُرا سی۔**",
    "The command **تسی مینوں اے دسو۔** and the question **تہاڈا کیہ ناں اے؟** show the same تسی and تہاڈا. The sentences show only these endings."
   ],
   "ex": [
    [
     "تسی کتھے رہندے ہو؟",
     "tusī kithe rehnde ho? — Where do you live?"
    ],
    [
     "تُسی کیہ کم کردے ہو؟",
     "tusī kīh kamm karde ho? — What do you do?"
    ],
    [
     "اوہ بہوں گل کردی اے۔",
     "oh bahūṅ gall kardī e. — She speaks too much."
    ],
    [
     "اوہ خرگوش بُرا سی۔",
     "oh khargosh burā sī. — That was an evil bunny."
    ],
    [
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ],
    [
     "تہاڈا کیہ ناں اے؟",
     "tuhāḍā kīh nāṅ e? — What's your name?"
    ]
   ],
   "drills": [
    [
     "Say in Western Panjabi (Shahmukhi): Where do you live? (with تسی)",
     [
      "تسی کتھے رہندے ہو؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): What do you do? (with تُسی)",
     [
      "تُسی کیہ کم کردے ہو؟"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): She speaks too much.",
     [
      "اوہ بہوں گل کردی اے۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): That was an evil bunny.",
     [
      "اوہ خرگوش بُرا سی۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): You must tell me. (with تسی)",
     [
      "تسی مینوں اے دسو۔"
     ]
    ],
    [
     "Say in Western Panjabi (Shahmukhi): What’s your name?",
     [
      "تہاڈا کیہ ناں اے؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "تسی تے اوہ",
   "lines": [
    [
     "A",
     "تسی کتھے رہندے ہو؟",
     "tusī kithe rehnde ho? — Where do you live?"
    ],
    [
     "B",
     "اوہ بہوں گل کردی اے۔",
     "oh bahūṅ gall kardī e. — She speaks too much."
    ],
    [
     "A",
     "تُسی کیہ کم کردے ہو؟",
     "tusī kīh kamm karde ho? — What do you do?"
    ],
    [
     "B",
     "اوہ خرگوش بُرا سی۔",
     "oh khargosh burā sī. — That was an evil bunny."
    ],
    [
     "A",
     "تہاڈا کیہ ناں اے؟",
     "tuhāḍā kīh nāṅ e? — What's your name?"
    ],
    [
     "B",
     "تسی مینوں اے دسو۔",
     "tusī mainūṅ e daso. — You must tell me."
    ]
   ],
   "qs": [
    {
     "q": "Which ending follows تسی in the first line?",
     "a": [
      "ہو"
     ]
    },
    {
     "q": "Which line says she speaks too much?",
     "a": [
      "the second"
     ]
    }
   ]
  },
  "text": {
   "title": "تسی تے اوہ",
   "kind": "Article",
   "paras": [
    [
     "تسی کتھے رہندے ہو؟ تُسی کیہ کم کردے ہو؟",
     "tusī kithe rehnde ho? tusī kīh kamm karde ho? — Where do you live? What do you do?"
    ],
    [
     "اوہ بہوں گل کردی اے۔ اوہ خرگوش بُرا سی۔",
     "oh bahūṅ gall kardī e. oh khargosh burā sī. — She speaks too much. That was an evil bunny."
    ],
    [
     "تسی مینوں اے دسو۔ تہاڈا کیہ ناں اے؟",
     "tusī mainūṅ e daso. tuhāḍā kīh nāṅ e? — You must tell me. What's your name?"
    ]
   ],
   "qs": [
    {
     "q": "Which ending follows تسی in the first paragraph?",
     "a": [
      "ہو"
     ]
    },
    {
     "q": "What was an evil bunny?",
     "a": [
      "that"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short lines in Western Panjabi (Shahmukhi): ask two questions with تسی and ہو, then say something about one other person. Use رہندے, کردے and کردی.",
   "sub": "Uses تسی with -دے ہو and one other person with -دی اے.",
   "use": [
    "رہندے",
    "کردی"
   ],
   "model": [
    "تسی کتھے رہندے ہو؟ تُسی کیہ کم کردے ہو؟ اوہ بہوں گل کردی اے۔ اوہ خرگوش بُرا سی۔ تسی مینوں اے دسو۔ تہاڈا کیہ ناں اے؟",
    "The model asks two تسی questions and describes a third person."
   ]
  }
 }
]);
