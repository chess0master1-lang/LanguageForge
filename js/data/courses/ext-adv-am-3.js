import { advBlock } from './_adv.js';

// Amharic B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AM_3 = advBlock('am', 37, [
 {
  "level": "C1",
  "title": "Informal and polite register under pressure: friend, official and visitor",
  "goal": "Choose the informal አንተ / አንቺ forms for people you know and the polite እርስዎ forms for officials and strangers, and switch between them within one task.",
  "can": [
   "Address a man with አንተ ማን ነህ? and a woman with አንቺ ማን ነሽ?",
   "Address a stranger politely with እርስዎ, -ዎት and እባክዎ, as in እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ?",
   "Switch between አንተስ? and እርስዎስ? or ትፈልግሃለች and ትፈልግዎታለች inside one task"
  ],
  "words": [
   [
    "አንተ",
    "you (to a man you know)",
    "pron"
   ],
   [
    "አንቺ",
    "you (to a woman you know)",
    "pron"
   ],
   [
    "እርስዎ",
    "you (polite)",
    "pron"
   ],
   [
    "ነህ",
    "you are (to a man)",
    "v"
   ],
   [
    "ነሽ",
    "you are (to a woman)",
    "v"
   ],
   [
    "ትደክማለህ",
    "you are tired (to a man)",
    "v"
   ],
   [
    "መቸ",
    "when",
    "adv"
   ],
   [
    "ይሄዳሉ",
    "you (polite) go",
    "v"
   ],
   [
    "ኤምባሲ",
    "embassy",
    "n"
   ],
   [
    "አዲስ አበባ",
    "Addis Ababa",
    "n"
   ]
  ],
  "grammar": {
   "title": "Friend, woman friend or polite you, under pressure",
   "summary": "A man you know is አንተ ማን ነህ? (Who are you?), a woman is አንቺ ማን ነሽ?, and an official or stranger is እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ? (When are you going to Addis Ababa?).",
   "body": [
    "With people you know, the course gives two informal forms of 'you': **አንተ** to a man and **አንቺ** to a woman, and the verb changes with them: **አንተ ተማሪ ነህ።** (You are a student, to a man) and **አንቺ ተማሪ ነሽ።** (You are a student, to a woman). Questions follow the same pattern: **አንተ ማን ነህ?** and **አንቺ ማን ነሽ?** (Who are you?).",
    "The polite 'you' is **እርስዎ**, and the verb changes again: **እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ?** (When are you going to Addis Ababa?). Handing a question back shows the same choice: **እኔ ተማሪ ነኝ። አንተስ?** (to a friend) against **እኔ ተማሪ ነኝ። እርስዎስ?** (polite).",
    "The choice is also written inside the verb: **ቤት አለህ?** is asked to one person you know, **እርሳስ አለዎት?** is the polite form, and **ትፈልግሃለች።** (She wants you, to a man you know) differs from **ትፈልግዎታለች።** (She wants you, polite). The opening **እባክዎ፣ ያሜሪካን ኤምባሲ የት ነው?** (Excuse me, where is the American Embassy?) is a polite request with the polite ending -ዎ.",
    "The harder task is to switch mid-conversation: greet a friend with **አንተ ... ነህ**, then turn to an official and use **እርስዎ** and -ዎት. Use informal forms only with people you know well, polite forms with strangers and officials."
   ],
   "ex": [
    [
     "አንተ ተማሪ ነህ።",
     "You are a student (said to a man)."
    ],
    [
     "አንቺ ተማሪ ነሽ።",
     "You are a student (said to a woman)."
    ],
    [
     "አንተ ማን ነህ?",
     "Who are you? (to a man)"
    ],
    [
     "እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ?",
     "When are you going to Addis Ababa? (polite)"
    ],
    [
     "እርሳስ አለዎት?",
     "Do you have a pencil? (polite)"
    ],
    [
     "እባክዎ፣ ያሜሪካን ኤምባሲ የት ነው?",
     "Excuse me, where is the American Embassy?"
    ]
   ],
   "drills": [
    [
     "Say to a man you know: Who are you?",
     [
      "አንተ ማን ነህ?"
     ]
    ],
    [
     "Say to a woman you know: Who are you?",
     [
      "አንቺ ማን ነሽ?"
     ]
    ],
    [
     "Ask politely: When are you going to Addis Ababa?",
     [
      "እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ?"
     ]
    ],
    [
     "Ask politely: Do you have a pencil?",
     [
      "እርሳስ አለዎት?"
     ]
    ],
    [
     "Say politely: Excuse me, where is the American Embassy?",
     [
      "እባክዎ፣ ያሜሪካን ኤምባሲ የት ነው?"
     ]
    ],
    [
     "Say politely: I'm a student. And you?",
     [
      "እኔ ተማሪ ነኝ። እርስዎስ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the embassy and with a friend",
   "lines": [
    [
     "A",
     "እባክዎ፣ ያሜሪካን ኤምባሲ የት ነው?",
     "Excuse me, where is the American Embassy?"
    ],
    [
     "B",
     "እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ?",
     "When are you going to Addis Ababa? (polite)"
    ],
    [
     "A",
     "እኔ ተማሪ ነኝ። እርስዎስ?",
     "I'm a student. And you? (polite)"
    ],
    [
     "B",
     "እኔ ተማሪ ነኝ። አንተስ?",
     "I'm a student. And you? (to a friend)"
    ],
    [
     "A",
     "አንተ ትደክማለህ። እኔም እደክማለሁ።",
     "You're tired. I'm also tired."
    ],
    [
     "B",
     "አንቺ ቆንጆ ነሽ።",
     "You're pretty."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a polite request to an official?",
     "a": [
      "እባክዎ፣ ያሜሪካን ኤምባሲ የት ነው?",
      "Excuse me, where is the American Embassy"
     ]
    },
    {
     "q": "Which line hands the question back politely?",
     "a": [
      "እኔ ተማሪ ነኝ። እርስዎስ?",
      "I'm a student. And you? (polite)"
     ]
    }
   ]
  },
  "text": {
   "title": "አንተ, አንቺ and እርስዎ",
   "kind": "Article",
   "paras": [
    [
     "አንተ ተማሪ ነህ። አንቺ ተማሪ ነሽ።",
     "You are a student (said to a man). You are a student (said to a woman)."
    ],
    [
     "አንተ ማን ነህ? አንቺ ማን ነሽ?",
     "Who are you? (to a man) Who are you? (to a woman)"
    ],
    [
     "እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ? እርሳስ አለዎት?",
     "When are you going to Addis Ababa? (polite) Do you have a pencil? (polite)"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is addressed to a man and a woman you know?",
     "a": [
      "the first",
      "the second"
     ]
    },
    {
     "q": "Which paragraph is addressed politely?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short scene (120–150 words) with three parts. First ask a man you know and a woman you know who they are. Then politely ask an official when he is going to Addis Ababa and whether he has a pencil. Finish by politely asking where the American Embassy is. Keep each register apart.",
   "sub": "A good answer uses አንተ ... ነህ and አንቺ ... ነሽ for friends and እርስዎ, አለዎት and እባክዎ for the official.",
   "use": [
    "አንተ",
    "እርስዎ"
   ],
   "model": [
    "ማታ ነው። በሩ ላይ ሁለት ሰዎች አሉ። — አንተ ማን ነህ? ጨለማ ስለሆነ ማየት አልችልም። — እኔ ዳዊት ነኝ። — ዳዊት! ይቅርታ፣ ግባ። አንቺ ማን ነሽ? — እኔ ሳራ ነኝ። — ሳራ፣ እንኳን ደህና መጣሽ! ቡና እና ሻይ አለ። ዳዊት፣ አንተ ምን ትፈልጋለህ? — ቡና እፈልጋለሁ። — አንቺስ? — እኔ ሻይ እፈልጋለሁ፤ አመሰግናለሁ። በሚቀጥለው ቀን፣ በአንድ ቢሮ ውስጥ፦ — ጤና ይስጥልኝ። ይቅርታ፣ አንድ ጥያቄ አለኝ። እርስዎ ወደ አዲስ አበባ መቼ ይሄዳሉ? — ሰኞ ጠዋት እሄዳለሁ። እርስዎስ? — እኔም ሰኞ እሄዳለሁ። እዚያ ጥሩ ሆቴል ያውቃሉ? — አዎ፣ አንድ ጥሩ ሆቴል አውቃለሁ። ስልክ ቁጥሩም አለኝ። — በጣም ጥሩ ነው። ቁጥሩን መጻፍ እፈልጋለሁ፤ እርሳስ አለዎት? — አዎ፣ አለኝ። — በጣም አመሰግናለሁ። ደህና ይሁኑ። ሰኞ ከሰዓት በኋላ፣ በአዲስ አበባ መንገድ ላይ፦ — ጤና ይስጥልኝ። ለዚህ ከተማ እንግዳ ነኝ፤ መንገዱን በደንብ አላውቅም። ካርታ አለኝ፣ ነገር ግን ቦታውን ማግኘት አልቻልኩም። እባክዎ፣ የአሜሪካ ኤምባሲ የት ነው?",
    "The model keeps አንተ, አንቺ and forms such as ግባ and መጣሽ for friends, and uses እርስዎ, አለዎት, እባክዎ and polite verbs (ይሄዳሉ, ያውቃሉ) for the official and the stranger."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a woman you know well and ask who she is, informally.",
    "criteria": [
     "Uses አንቺ",
     "Uses the verb ነሽ"
    ],
    "model": [
     "አንቺ ማን ነሽ?",
     "Who are you? (to a woman)"
    ],
    "evidence": [
     "አንቺ ማን ነሽ?",
     "Who are you? (to a woman)"
    ]
   },
   {
    "prompt": "You ask an official you do not know when he is going to Addis Ababa. Be polite.",
    "criteria": [
     "Uses እርስዎ",
     "Uses the polite verb ይሄዳሉ"
    ],
    "model": [
     "እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ?",
     "When are you going to Addis Ababa? (polite)"
    ],
    "evidence": [
     "እርስዎ ወደ አዲስ አበባ መቸ ይሄዳሉ?",
     "When are you going to Addis Ababa? (polite)"
    ]
   },
   {
    "prompt": "You ask a stranger politely where the American Embassy is.",
    "criteria": [
     "Opens with እባክዎ",
     "Does not use informal አንተ"
    ],
    "model": [
     "እባክዎ፣ ያሜሪካን ኤምባሲ የት ነው?",
     "Excuse me, where is the American Embassy?"
    ],
    "evidence": [
     "እባክዎ፣ ያሜሪካን ኤምባሲ የት ነው?",
     "Excuse me, where is the American Embassy?"
    ]
   },
   {
    "prompt": "A friend and an official are both at the table. Tell your friend 'I'm a student. And you?', then ask the official the same politely.",
    "criteria": [
     "Uses አንተስ for the friend",
     "Uses እርስዎስ for the official",
     "Switches register inside one task"
    ],
    "model": [
     "እኔ ተማሪ ነኝ። አንተስ? እኔ ተማሪ ነኝ። እርስዎስ?",
     "I'm a student. And you? (to a friend) I'm a student. And you? (polite)"
    ],
    "evidence": [
     "እኔ ተማሪ ነኝ። አንተስ? እኔ ተማሪ ነኝ። እርስዎስ?",
     "I'm a student. And you? (to a friend) I'm a student. And you? (polite)"
    ]
   }
  ]
 }
]);
