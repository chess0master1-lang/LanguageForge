import { advBlock } from './_adv.js';

// Amharic B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AM_2 = advBlock('am', 32, [
 {
  "level": "A1",
  "title": "Saying no: አይደለም and አል- verbs",
  "goal": "Deny a sentence with “to be” using አይደለም and refuse or deny an action with an አል- verb.",
  "can": [
   "Say ሐኪም አይደለሁም (I am not a doctor) and ወጣት አይደለችም (she is not young)",
   "Say ወደ ትምህርት ቤት መሄድ አልፈልግም (I don’t want to go to school)",
   "Say ከቶ አልወደድኩህም (I never loved you) with a word for “never”"
  ],
  "words": [
   [
    "ሙት",
    "dead (person)",
    "adj",
    "mut"
   ],
   [
    "ልክ",
    "correct, right",
    "adj",
    "lik"
   ],
   [
    "ጀግና",
    "hero",
    "n",
    "ǧägna"
   ],
   [
    "አስተርጓሚ",
    "translator",
    "n",
    "ʾästärgʷami"
   ],
   [
    "አስተማሪ",
    "teacher",
    "n",
    "ʾästämari"
   ],
   [
    "ከቶ",
    "never, not at all",
    "adv",
    "keto"
   ],
   [
    "በጭራሽ",
    "never, not at all",
    "adv",
    "bechirash"
   ],
   [
    "እንጃ",
    "I don’t know",
    "phrase",
    "enja"
   ],
   [
    "አሰልቺ",
    "boring",
    "adj",
    "aseleki"
   ],
   [
    "ውጭ",
    "outside, abroad",
    "adv",
    "wəč̣"
   ],
   [
    "ሴት",
    "woman",
    "n",
    "set"
   ],
   [
    "አደገኛ",
    "dangerous",
    "adj",
    "ʾädägäña"
   ]
  ],
  "grammar": {
   "title": "Negation: not-be and negative verbs",
   "summary": "To deny “to be” use አይደለ- (ወጣት አይደለም, “He is not young”); to deny an action put አል- before the verb and -ም after it (አልፈልግም, “I don’t want”).",
   "body": [
    "You already know ነኝ, ነህ and ነው for “I am”, “you are” and “he/it is”. The negative of these is **አይደለ-** plus a person ending: **አይደለሁም** (I am not), **አይደለም** (he/it is not) and **አይደለችም** (she is not). The examples show all three: ሙት **አይደለሁም** (I’m not dead), ወጣት **አይደለም** (He is not young) and ወጣት **አይደለችም** (She is not young). The thing described stays in front, exactly as in the positive sentence.",
    "Ordinary verbs are denied differently. The verb gets **አል-** in front and **-ም** at the end: ፈረሱን **አል**ፈልግ**ም** (I don’t want the horse), ሦስት ቋንቋዎች **አል**ናገር**ም** (I don’t speak three languages), ውጭ ሀገር መኖር **አል**ችል**ም** (I can’t live abroad). The same frame works with an infinitive in front, as in ወደ ትምህርት ቤት መሄድ **አልፈልግም** (I don’t want to go to school).",
    "Amharic has strong words for “never”: **ከቶ** and **በጭራሽ**. They stand in front of the negative verb, as in ከቶ **አልወደድኩህም** and በጭራሽ **አልወደድኩህም** (both: I never loved you). A request not to do something uses the different negative **አት-** that you met in “don’t” and “let’s”: **አትረብሽ** (Do not disturb)."
   ],
   "ex": [
    [
     "ሙት አይደለሁም።",
     "mut aydelehum. — I'm not dead."
    ],
    [
     "ወጣት አይደለም።",
     "wetat aydelem. — He is not young."
    ],
    [
     "ወጣት አይደለችም።",
     "wetat aydelechem. — She is not young."
    ],
    [
     "ፈረሱን አልፈልግም።",
     "feresun alfelegem. — I don't want the horse."
    ],
    [
     "ውጭ ሀገር መኖር አልችልም።",
     "wuch hager menor alchelem. — I can't live abroad."
    ],
    [
     "ከቶ አልወደድኩህም።",
     "keto alwededkuhem. — I never loved you."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: “I’m not a doctor.”",
     [
      "ሐኪም አይደለሁም።"
     ]
    ],
    [
     "Say in Amharic: “He is not young.”",
     [
      "ወጣት አይደለም።"
     ]
    ],
    [
     "Say in Amharic: “She is not young.”",
     [
      "ወጣት አይደለችም።"
     ]
    ],
    [
     "Say in Amharic: “I don’t want to go to school.”",
     [
      "ወደ ትምህርት ቤት መሄድ አልፈልግም።"
     ]
    ],
    [
     "Say in Amharic: “I can’t live abroad.”",
     [
      "ውጭ ሀገር መኖር አልችልም።"
     ]
    ],
    [
     "Say in Amharic: “I don’t want the horse.”",
     [
      "ፈረሱን አልፈልግም።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ተማሪ ነህ?",
   "lines": [
    [
     "A",
     "አንተ ተማሪ ነህ?",
     "ante temari neh? — Are you a student?"
    ],
    [
     "B",
     "እኔ ተማሪ ነኝ። አንተስ?",
     "ene temari negn. antes? — I'm a student. And you?"
    ],
    [
     "A",
     "እኔ ተማሪ አይደለሁም። አስተማሪ ነኝ።",
     "ene temari aydelehum. astemari negn. — I’m not a student. I’m a teacher."
    ],
    [
     "B",
     "ወደ ትምህርት ቤት እየሄድክ ነው?",
     "wede timhirt bet eyehedk new? — Are you going to school?"
    ],
    [
     "A",
     "እዚያ እሄዳለሁ።",
     "ezia ehedalehu. — I'll go there."
    ],
    [
     "B",
     "ወደ ትምህርት ቤት መሄድ አልፈልግም።",
     "wede timhirt bet mehed alfelegem. — I don't want to go to school."
    ]
   ],
   "qs": [
    {
     "q": "What does speaker A say about being a student?",
     "a": [
      "Not a student",
      "He is a teacher",
      "A is not a student but a teacher"
     ]
    },
    {
     "q": "Does speaker B want to go to school?",
     "a": [
      "No",
      "No, B does not want to go"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about yourself. Say one thing you are, one thing you are not, and one thing you do not want or cannot do. Use at least two of the words below.",
   "sub": "A good answer has an identity sentence with ነኝ, a denial with አይደለሁም, and a verb denied with አል- … -ም.",
   "use": [
    "ውጭ",
    "ከቶ"
   ],
   "model": [
    "እኔ ተማሪ ነኝ። ሐኪም አይደለሁም። ወደ ትምህርት ቤት እሄዳለሁ። ሁለት ድመቶች አሉኝ። ውጭ ሀገር መኖር አልችልም። ሥጋ ከቶ አልበላም።",
    "The model pairs ነኝ with አይደለሁም and ends with two አል- verbs; ከቶ makes the last one “never”."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite “you”: asking what someone has",
  "goal": "Choose between the informal, plural and polite forms of “you” when asking someone whether they have something.",
  "can": [
   "Ask a friend ቤት አለህ? (Do you have a house?)",
   "Ask several people ቤት አላችሁ? and ask politely እርሳስ አለዎት?",
   "Ask back “and you?” with አንተስ (informal) or እርስዎስ (polite)"
  ],
  "words": [
   [
    "እርሳስ",
    "pencil",
    "n",
    "ʾərsas"
   ],
   [
    "አለህ",
    "you (m., informal) have",
    "v",
    "aleh"
   ],
   [
    "አላችሁ",
    "you (pl.) have",
    "v",
    "alachihu"
   ],
   [
    "አለዎት",
    "you (polite) have",
    "v",
    "alewot"
   ],
   [
    "አንተስ",
    "and you? (informal)",
    "phrase",
    "antes"
   ],
   [
    "እርስዎስ",
    "and you? (polite)",
    "phrase",
    "irswos"
   ],
   [
    "ኢትዮጵያዊ",
    "Ethiopian",
    "adj",
    "ityopyawi"
   ],
   [
    "ደረሰኝ",
    "receipt",
    "n",
    "däräsäñ"
   ],
   [
    "ድመት",
    "cat",
    "n",
    "dəmät"
   ],
   [
    "እናትህን",
    "your mother (object)",
    "n",
    "inatihin"
   ],
   [
    "ትወዳታለህ",
    "you (m.) love her",
    "v",
    "tiwedatalehi"
   ],
   [
    "አንደኛው",
    "the first one",
    "adj",
    "andegnaw"
   ]
  ],
  "grammar": {
   "title": "Having: asking informally and politely (አለህ, አላችሁ, አለዎት)",
   "summary": "The verb አለ- (“have”) changes its ending with the person you speak to: አለህ for one friend, አላችሁ for several people, አለዎት for politeness (እርሳስ አለዎት?, “Do you have a pencil?”).",
   "body": [
    "Amharic does not use one word for “you”. In the verb itself you choose between an informal form for one person, a form for several people, and a polite form. The same question “Do you have a house?” appears in the data in two of these forms: ቤት **አለህ**? (to one person you know) and ቤት **አላችሁ**? (to more than one person).",
    "To be polite you use the **-ዎት** ending, so “Do you have a pencil?” is እርሳስ **አለዎት**? Notice that the only thing that changes is the ending of አለ-: the noun in front of it (ቤት, እርሳስ) stays as it is. In the examples you can compare **አለህ**, **አላችሁ** and **አለዎት** side by side.",
    "The same choice appears when you hand the conversation back: እኔ ተማሪ ነኝ። **አንተስ**? uses the informal word, and እኔ ተማሪ ነኝ። **እርስዎስ**? uses the polite one (“I’m a student. And you?”). The ending -ህ also marks the informal “your” on a noun object: እናት**ህን** ትወዳታለህ? (Do you love your mother?). Use the informal forms only with people you know well; if you are unsure, the polite forms are the safer choice."
   ],
   "ex": [
    [
     "ቤት አለህ?",
     "bet aleh? — Do you have a house?"
    ],
    [
     "ቤት አላችሁ?",
     "bet alachihu? — Do you have a house?"
    ],
    [
     "እርሳስ አለዎት?",
     "ersas alewot? — Do you have a pencil?"
    ],
    [
     "አንድ ቤት አለህ?",
     "and bet aleh? — Do you have a house?"
    ],
    [
     "እኔ ተማሪ ነኝ። አንተስ?",
     "ene temari negn. antes? — I'm a student. And you?"
    ],
    [
     "እኔ ተማሪ ነኝ። እርስዎስ?",
     "ene temari negn. irswos? — I'm a student. And you?"
    ]
   ],
   "drills": [
    [
     "Ask a friend (one person): “Do you have a house?”",
     [
      "ቤት አለህ?",
      "አንድ ቤት አለህ?"
     ]
    ],
    [
     "Ask several people: “Do you have a house?”",
     [
      "ቤት አላችሁ?",
      "አንድ ቤት አላችሁ?"
     ]
    ],
    [
     "Ask politely: “Do you have a pencil?”",
     [
      "እርሳስ አለዎት?"
     ]
    ],
    [
     "Say “I’m a student. And you?” to a friend.",
     [
      "እኔ ተማሪ ነኝ። አንተስ?"
     ]
    ],
    [
     "Say “I’m a student. And you?” politely.",
     [
      "እኔ ተማሪ ነኝ። እርስዎስ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ተማሪና አስተማሪ",
   "lines": [
    [
     "A",
     "እኔ ተማሪ ነኝ። እርስዎስ?",
     "ene temari negn. irswos? — I'm a student. And you?"
    ],
    [
     "B",
     "እኔ አስተማሪ ነኝ።",
     "ene astemari negn. — I’m a teacher."
    ],
    [
     "A",
     "እርሳስ አለዎት?",
     "ersas alewot? — Do you have a pencil?"
    ],
    [
     "B",
     "እርሳስ አለኝ።",
     "ersas alegn. — I have a pencil."
    ],
    [
     "B",
     "ቤት አለህ?",
     "bet aleh? — Do you have a house?"
    ],
    [
     "A",
     "አንድ ቤት አለኝ።",
     "and bet alegn. — I have a house."
    ]
   ],
   "qs": [
    {
     "q": "Which word does A use to ask “and you?”",
     "a": [
      "እርስዎስ",
      "The polite form irswos"
     ]
    },
    {
     "q": "Does B have a pencil?",
     "a": [
      "Yes",
      "Yes, B has a pencil"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger and tell them you are a student, then hand the conversation back to them with “and you?”. Be polite.",
    "criteria": [
     "Uses እርስዎስ for “and you?”",
     "Does not use the informal አንተስ"
    ],
    "model": [
     "እኔ ተማሪ ነኝ። እርስዎስ?",
     "ene temari negn. irswos? — I'm a student. And you?"
    ],
    "evidence": [
     "እኔ ተማሪ ነኝ። አንተስ?",
     "ene temari negn. antes? — I'm a student. And you?"
    ]
   },
   {
    "prompt": "Held back: ask a group of friends whether they have a house.",
    "criteria": [
     "Uses አላችሁ for several people",
     "Does not use አለህ, which is for one person"
    ],
    "model": [
     "ቤት አላችሁ?",
     "bet alachihu? — Do you have a house?"
    ],
    "evidence": [
     "ቤት አለህ?",
     "bet aleh? — Do you have a house?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and informal “you” as an object: she wants you",
  "goal": "Pick the right object ending for “you” (-ህ, -ሽ, -ዎት, -ችሁ) when saying who wants or loves whom.",
  "can": [
   "Say ትፈልግሃለች, ትፈልግሻለች or ትፈልግዎታለች (she wants you) for a man, a woman or a polite “you”",
   "Say ትፈልጋችሁዋለች when “you” is plural",
   "Say እወድሃለው (I like you) and አልወደድኩህም (I never loved you) with the informal ending"
  ],
  "words": [
   [
    "ትፈልግሃለች",
    "she wants you (m., informal)",
    "v",
    "tifelgihalech"
   ],
   [
    "ትፈልግሻለች",
    "she wants you (f., informal)",
    "v",
    "tifelgishalech"
   ],
   [
    "ትፈልግዎታለች",
    "she wants you (polite)",
    "v",
    "tifelgiwotalech"
   ],
   [
    "ትፈልጋችሁዋለች",
    "she wants you (pl.)",
    "v",
    "tifelgachihuwalech"
   ],
   [
    "ትፈልገዋለች",
    "she wants him",
    "v",
    "tifelgewalech"
   ],
   [
    "እወድሃለው",
    "I like you (m.)",
    "v",
    "ewedihalehu"
   ],
   [
    "አልወደድኩህም",
    "I never loved you (m.)",
    "v",
    "alwededkuhem"
   ],
   [
    "አልፈልገውም",
    "I don’t want it",
    "v",
    "alfelgewem"
   ],
   [
    "ታያላችሁ",
    "you (pl.) will see",
    "v",
    "tiyalachihu"
   ],
   [
    "ታያለሽ",
    "you (f.) will see",
    "v",
    "tiyaleshi"
   ],
   [
    "ቤቱን",
    "the house (object)",
    "n",
    "betun"
   ]
  ],
  "grammar": {
   "title": "Object endings for “you”: -ህ, -ሽ, -ዎት, -ችሁ",
   "summary": "A verb can carry an ending that says who “you” is: ትፈልግሃለች (to a man), ትፈልግሻለች (to a woman), ትፈልግዎታለች (polite) all mean “she wants you”.",
   "body": [
    "In Amharic the person who receives the action is written into the verb. Take the verb “she wants” and add the ending for “you”: **ትፈልግሃለች** (to a man you know), **ትፈልግሻለች** (to a woman you know), **ትፈልግዎታለች** (polite, to a person you address with እርስዎ) and **ትፈልጋችሁዋለች** (to several people). All four glosses in the data read “She wants you”, so the English hides the choice that Amharic makes you make.",
    "The informal endings are -ህ (man) and -ሽ (woman), and the polite ending is **-ዎት**. The ending -ህ also shows up in other verbs: **እወድሃለው** (I like you) and **አልወደድኩህም** (I never loved you). The third-person object looks different: **ትፈልገዋለች** (She wants him) uses **-ዋ-** where the “you” verbs use -ህ, -ሽ or -ዎት.",
    "The subject is in the verb too, and it is not the same slot: in ትፈልግሃለች the ending **-ች** is “she” and the -ህ- is “you”. Compare ቤቱን ዛሬ **ታያላችሁ** (You will see the house today, plural subject) and ተማሪዎቹን **ታያለሽ** (You will see the students, to a woman), where “you” is the subject instead. Use the polite forms with people you do not know; the informal forms are for friends and family."
   ],
   "ex": [
    [
     "ትፈልግሃለች።",
     "tifelgihalech. — She wants you (to a man)."
    ],
    [
     "ትፈልግሻለች።",
     "tifelgishalech. — She wants you (to a woman)."
    ],
    [
     "ትፈልግዎታለች።",
     "tifelgiwotalech. — She wants you (polite)."
    ],
    [
     "ትፈልጋችሁዋለች።",
     "tifelgachihuwalech. — She wants you (to several people)."
    ],
    [
     "ትፈልገዋለች።",
     "tifelgewalech. — She wants him."
    ],
    [
     "እወድሃለው",
     "ewedihalehu. — I like you."
    ],
    [
     "ከቶ አልወደድኩህም።",
     "keto alwededkuhem. — I never loved you."
    ]
   ],
   "drills": [
    [
     "Say “She wants you” to a man you know.",
     [
      "ትፈልግሃለች።"
     ]
    ],
    [
     "Say “She wants you” to a woman you know.",
     [
      "ትፈልግሻለች።"
     ]
    ],
    [
     "Say “She wants you” politely.",
     [
      "ትፈልግዎታለች።"
     ]
    ],
    [
     "Say “She wants you” to several people.",
     [
      "ትፈልጋችሁዋለች።"
     ]
    ],
    [
     "Say “She wants him.”",
     [
      "ትፈልገዋለች።"
     ]
    ],
    [
     "Say “I like you” to a man.",
     [
      "እወድሃለው"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ማን ይፈልግሃል?",
   "lines": [
    [
     "A",
     "አንተ ማን ነህ?",
     "ante man neh? — Who are you?"
    ],
    [
     "B",
     "እኔ ተማሪ ነኝ።",
     "ene temari negn. — I’m a student."
    ],
    [
     "A",
     "ትፈልግሃለች።",
     "tifelgihalech. — She wants you."
    ],
    [
     "B",
     "ማን ነች?",
     "man nech? — Who is she?"
    ],
    [
     "A",
     "ጥሩ ሴት ነች።",
     "tiru set nech. — She's a good woman."
    ],
    [
     "B",
     "ልክ ነው።",
     "lik new. — It's correct."
    ]
   ],
   "qs": [
    {
     "q": "What does A tell B about what “she” does?",
     "a": [
      "She wants him",
      "She wants B"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Tell a man you know that she wants him to come, using the informal ending for “you”.",
    "criteria": [
     "Uses -ህ in ትፈልግሃለች",
     "Does not use the polite -ዎት ending"
    ],
    "model": [
     "ትፈልግሃለች።",
     "tifelgihalech. — She wants you (to a man)."
    ],
    "evidence": [
     "ትፈልግሃለች።",
     "tifelgihalech. — The -ህ ending is the informal “you” for a man."
    ]
   },
   {
    "prompt": "Held back: say to an older stranger, politely, that she wants them; then say it to a woman you know.",
    "criteria": [
     "Uses ትፈልግዎታለች for the stranger",
     "Uses ትፈልግሻለች for the woman you know"
    ],
    "model": [
     "ትፈልግዎታለች። ትፈልግሻለች።",
     "tifelgiwotalech. tifelgishalech. — She wants you (polite). She wants you (to a woman)."
    ],
    "evidence": [
     "ትፈልግሻለች።",
     "tifelgishalech. — She wants you (to a woman)."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: polite commands and warnings to a reader",
  "goal": "Recognise and use the formal written style of notices and travel advice: አለብዎት and plural-style commands such as ይሞክሩ.",
  "can": [
   "Say በጥንቃቄ መምረጥ አለብዎት (you must choose carefully) in a notice",
   "Give advice with a command ending in -ዱ / -ሩ: ይውሰዱ, ይዙሩ, ይሞክሩ",
   "Contrast a formal notice with a short informal command: አትረብሽ"
  ],
  "words": [
   [
    "ምክር",
    "advice",
    "n",
    "məkr"
   ],
   [
    "ምልክቶች",
    "signs",
    "n",
    "milikitoch"
   ],
   [
    "ማስጠንቀቂያዎች",
    "warnings",
    "n",
    "masitenkeqiyawoch"
   ],
   [
    "ትኩረት",
    "attention",
    "n",
    "tikuret"
   ],
   [
    "በጥንቃቄ",
    "carefully",
    "adv",
    "betinkaqe"
   ],
   [
    "ማረጋገጥ",
    "to make sure, to confirm",
    "v",
    "maregagit"
   ],
   [
    "መምረጥ",
    "to choose",
    "v",
    "memrett"
   ],
   [
    "ማስያዝ",
    "to book, to reserve",
    "v",
    "masyaz"
   ],
   [
    "ይውሰዱ",
    "take (polite / plural)",
    "v",
    "yiwesedu"
   ],
   [
    "ይሞክሩ",
    "try (polite / plural)",
    "v",
    "yimokiru"
   ],
   [
    "ይታዘዙ",
    "obey (polite / plural)",
    "v",
    "yitazezu"
   ],
   [
    "ይቆዩ",
    "stay (polite / plural)",
    "v",
    "yiqoyu"
   ],
   [
    "ይዙሩ",
    "turn (polite / plural)",
    "v",
    "yizuru"
   ],
   [
    "ፈቃድ",
    "permit, permission",
    "n",
    "fäḳad"
   ]
  ],
  "grammar": {
   "title": "Formal register: addressing a reader with አለብዎት and polite commands",
   "summary": "Notices and travel advice speak to “you” with the polite ending -ዎት (አለብዎት, “you must”) and with command forms ending in -ዱ or -ሩ (ይሞክሩ, “try”).",
   "body": [
    "In the unit on obligation you learnt መሄድ አለብኝ (“I must go”). In written advice the same frame is used with the polite ending **-ዎት**: ቦታ ማስያዝ **አለብዎት** (you must book) and መምረጥ **አለብዎት** (you should choose). Each sentence ends the same way: infinitive + አለብዎት. The longer example from first-aid advice, ደህነት ማረጋገጥ **አለብዎት** (you must ensure your safety), has the same shape.",
    "Commands in this style end in **-ዱ** or **-ሩ**: ምክር **ይውሰዱ** (take advice), ሁሉንም ምልክቶች **ይታዘዙ** (obey all signs), ለማነጋገር **ይሞክሩ** (try to talk), ርቀው **ይቆዩ** (stay away), ወደ ግራ **ይዙሩ** (turn left). The beginning ይ- plus this ending gives a request that addresses the reader respectfully; the sentences in the data are all instructions to a visitor or a traveller.",
    "Compare the short informal command in everyday speech: **አትረብሽ** (Do not disturb) is one word, addressed to one person you know. The formal notice is longer, uses the polite ending, and often adds a reason or condition first (በፓርክ ባለስልጣናቱ መሰረት, “according to park authorities”). When you write to a reader you do not know, copy the formal pattern; with a friend, use the short one."
   ],
   "ex": [
    [
     "በሁሉም ሁኔታዎች፣ በስልክ በቀጥታ ከአየር መንገዱ ቦታ ማስያዝ አለብዎት።",
     "behulum huneta-woch, besilik beqetita keayer menged bota masyaz alebwot. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "የተደጋጋሚ መብራሪያ አየር ጣቢያዎን በጥንቃቄ መምረጥ አለብዎት።",
     "yetedegagami mebrariya ayer tabiyawn betinkaqe memrett alebwot. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "ጉዳተኛው ደህና መሆኑን ለማየት፣ በመጀመሪያ አካባቢውን በመቃኘት የራስዎን ደህነት ማረጋገጥ አለብዎት።",
     "gudategnaw dehna mehonun lemayet, bemejemeriya akababiwn bemeqagnet yerasiwon dehnet maregagit alebwot. — To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "አሁንም ከባለስልጣናቱ ምክር ይውሰዱ፣ ሁሉንም ምልክቶች ይታዘዙ፣ እና ለደህንነት ማስጠንቀቂያዎች የቅርብ ትኩረት ይስጡ።",
     "ahunim kebalestanatu mikir yiwesedu, hulunim milikitoch yitazezu, ina ledehninet masitenkeqiyawoch yeqirb tikuret yisitu. — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "በፓርክ ባለስልጣናቱ መሰረት ከድቦችና ተኩላዎች ቢያንስ 100 ያርዶች/ሜትሮች እና ከሁሉም ሌሎች እንስሳት 25 ያርዶች/ሜትሮች ርቀው ይቆዩ።",
     "bepark balestanatu meseret kedibochina tekulawoch biyanis 100 yardoch/metiroch ina kehulum lelochi inisisat 25 yardoch/metiroch rqew yiqoyu. — According to park authorities, stay at least 100 yards/meters away from bears and wolves and 25 yards/meters from all other wild animals!"
    ],
    [
     "ወደፊት ይህዱና ወደ ግራ ይዙሩ።",
     "wedefit yihedunna wede gira yizuru. — Go straight ahead and turn to the left."
    ]
   ],
   "drills": [
    [
     "Say “Go straight ahead and turn to the left.” in the polite plural style.",
     [
      "ወደፊት ይህዱና ወደ ግራ ይዙሩ።"
     ]
    ],
    [
     "Say “Do not disturb!” as a short informal command.",
     [
      "አትረብሽ።"
     ]
    ],
    [
     "Say “Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.”",
     [
      "አሁንም ከባለስልጣናቱ ምክር ይውሰዱ፣ ሁሉንም ምልክቶች ይታዘዙ፣ እና ለደህንነት ማስጠንቀቂያዎች የቅርብ ትኩረት ይስጡ።"
     ]
    ],
    [
     "Say “In all cases, you must book by phone directly with the airline.”",
     [
      "በሁሉም ሁኔታዎች፣ በስልክ በቀጥታ ከአየር መንገዱ ቦታ ማስያዝ አለብዎት።"
     ]
    ],
    [
     "Say “You should choose your Frequent Flyer airline in an alliance carefully.”",
     [
      "የተደጋጋሚ መብራሪያ አየር ጣቢያዎን በጥንቃቄ መምረጥ አለብዎት።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ጉዞ",
   "lines": [
    [
     "A",
     "ምክር ይውሰዱ።",
     "mikir yiwesedu. — Take advice."
    ],
    [
     "B",
     "ወደፊት ይህዱና ወደ ግራ ይዙሩ።",
     "wedefit yihedunna wede gira yizuru. — Go straight ahead and turn to the left."
    ],
    [
     "A",
     "ፈቃድ አለዎት?",
     "feqad alewot? — Do you have a permit?"
    ],
    [
     "B",
     "ፈቃድ የለኝም።",
     "feqad yelegnem. — I don’t have a permit."
    ],
    [
     "A",
     "ፈቃድ መያዝ አለብዎት።",
     "feqad meyaz alebwot. — You must hold a permit."
    ],
    [
     "B",
     "ልክ ነው።",
     "lik new. — It's correct."
    ]
   ],
   "qs": [
    {
     "q": "What does A say B must have?",
     "a": [
      "A permit",
      "Permission"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a notice for visitors and want to tell them they must choose their airline carefully. Use the formal style.",
    "criteria": [
     "Ends the sentence with አለብዎት",
     "Addresses the reader in the polite form, not አለብኝ"
    ],
    "model": [
     "የተደጋጋሚ መብራሪያ አየር ጣቢያዎን በጥንቃቄ መምረጥ አለብዎት።",
     "yetedegagami mebrariya ayer tabiyawn betinkaqe memrett alebwot. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "በሁሉም ሁኔታዎች፣ በስልክ በቀጥታ ከአየር መንገዱ ቦታ ማስያዝ አለብዎት።",
     "behulum hunetawoch, besilik beqetita keayer menged bota masyaz alebwot. — In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "Held back: tell a visitor to go straight ahead and turn left (formal command), then tell one friend not to disturb you (informal command).",
    "criteria": [
     "Uses ይህዱና … ይዙሩ for the formal command",
     "Uses አትረብሽ for the informal one"
    ],
    "model": [
     "ወደፊት ይህዱና ወደ ግራ ይዙሩ። አትረብሽ።",
     "wedefit yihedunna wede gira yizuru. atrebesh. — Go straight ahead and turn to the left. Do not disturb."
    ],
    "evidence": [
     "አትረብሽ።",
     "atrebesh. — Do not disturb."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Restating and summarising: ማለት ነው (“that means”)",
  "goal": "Sum up a statement with ማለት ነው (“this means …”) and gloss a term with X ማለት Y ማለት ነው.",
  "can": [
   "Close a sentence with ማለት ነው to give its consequence",
   "Introduce a restatement with ይህ / ያ ማለት",
   "Gloss a word with the frame X ማለት Y ማለት ነው"
  ],
  "words": [
   [
    "ማለት",
    "to mean; meaning",
    "v",
    "malet"
   ],
   [
    "ዋልታዊ",
    "polar",
    "adj",
    "waltawi"
   ],
   [
    "ምሽቶችን",
    "nights (object)",
    "n",
    "mishitochin"
   ],
   [
    "ዲፕሎማት",
    "diplomat",
    "n",
    "diplomat"
   ],
   [
    "ግብር",
    "tax",
    "n",
    "gəbr"
   ],
   [
    "ማዕቀቦች",
    "sanctions",
    "n",
    "maqebochi"
   ],
   [
    "አውሮፕላኖችን",
    "aeroplanes (object)",
    "n",
    "awroplanochin"
   ],
   [
    "አይቻልም",
    "it is not possible",
    "v",
    "ayichalim"
   ],
   [
    "በስተቀር",
    "except, unless",
    "prep",
    "bästäḳär"
   ],
   [
    "ሰረገላ",
    "chariot, cart",
    "n",
    "särägäla"
   ]
  ],
  "grammar": {
   "title": "Summing up with ማለት ነው",
   "summary": "ማለት ነው closes a sentence with its meaning or consequence (ይህ ፀሃይ ከአድማሱ በላይ አትወጣም ማለት ነው, “this means the sun does not rise above the horizon”).",
   "body": [
    "The verb **ማለት** (“to mean”) lets you restate something: you give the fact and then **ማለት ነው** tells the reader what follows from it. The Arctic example gives the fact first, ዋልታዊ ምሽቶችን ያገኛሉ, then the sum-up: ይህ ፀሃይ ከአድማሱ በላይ አትወጣም **ማለት ነው** (this means that the sun doesn’t rise above the horizon).",
    "The same frame states a consequence in a news-style sentence: አዳዲስ አውሮፕላኖችን መግዛት አይቻልም **ማለት ነው** (it has meant that new aircraft cannot be purchased) and, in a text for people who work abroad, የገቢ ግብር ማሳወቅ ይኖርብዎታል **ማለት ነው** (it means that you will have to file income tax). In both, the thing being restated comes first and **ማለት ነው** ends the sentence.",
    "You can also start with **ይህ ማለት** or **ያ ማለት** (“this means”, “that means”): ይህ **ማለት** ማታ እየተመለሱ … ታሪካዊ ከተማዋን መጎብኘት ይችላሉ (this means you can visit the historic city …). To explain a word, use the frame X **ማለት** Y **ማለት ነው**: ካሮ **ማለት** ውድ **ማለት ሲሆን** ካርሮ **ማለት** ሰረገላ **ማለት ነው** (caro means dear, whereas carro means chariot)."
   ],
   "ex": [
    [
     "የአርክቲክ ወይም አንታርቲካ አካባቢዎችን በክረምት ከጎበኙ ዋልታዊ ምሽቶችን ያገኛሉ፣ ይህ ፀሃይ ከአድማሱ በላይ አትወጣም ማለት ነው።",
     "ye-arktik weyim antartika akababiwochin bekiremt kegobegnu waltawi mishitochin yagegnalu, yih tsehay keadimasu belay atiwetam malet new. — If you visit the Arctic or Antarctic areas in the winter you will experience the polar night, which means that the sun doesn't rise above the horizon."
    ],
    [
     "ዲፕሎማት ካልሆኑ በስተቀር፤ በአጠቃላይ በውጭ አገር መሥራት ማለት እርስዎ በሚኖሩበት ሀገር ውስጥ የገቢ ግብር ማሳወቅ ይኖርብዎታል ማለት ነው።",
     "dipilomat kalhonu bestequr, beagelacha bewuch agir meshra iswo beminorubet hager wist yegebi gibir masawequ yinorbwotal malet new. — Unless you are a diplomat, working overseas generally means that you will have to file income tax in the country you are based in."
    ],
    [
     "እንደ ዓለም አቀፍ ማዕቀቦች አዳዲስ አውሮፕላኖችን መግዛት አይቻልም ማለት ነው።",
     "inde alem aqef maqebochi adadis awroplanochin megzat ayichalim malet new. — International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "ይህ ማለት ማታ እየተመለሱና መርከቧ ላይ እየተኙ ለጥንድ ሙሉ ቀናት ታሪካዊ ከተማዋን መጎብኘት ይችላሉ።",
     "yih malet mata eyetemelesuna merkebwa lay eyetegnu letind mulu qenat tarikawi ketemawan meglobegnet yichalalu. — This means you can visit the historic city for a couple of full days while returning and sleeping on the ship at night."
    ],
    [
     "በተጨማሪም፣ አርን እና አርአርን ለያይተው መናገራቸውን ያረጋግጡ፤ ካሮ ማለት ውድ ማለት ሲሆን ካርሮ ማለት ሰረገላ ማለት ነው።",
     "betechemari, arin ina ararin leyayetew megnagerachewin yaregagitu; karo malet wid malet silehon karro malet seregela malet new. — Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ]
   ],
   "drills": [
    [
     "Say “International sanctions have meant that new aircraft cannot be purchased.”",
     [
      "እንደ ዓለም አቀፍ ማዕቀቦች አዳዲስ አውሮፕላኖችን መግዛት አይቻልም ማለት ነው።"
     ]
    ],
    [
     "Say “caro means dear, whereas carro means chariot” (the sentence with the pronunciation advice).",
     [
      "በተጨማሪም፣ አርን እና አርአርን ለያይተው መናገራቸውን ያረጋግጡ፤ ካሮ ማለት ውድ ማለት ሲሆን ካርሮ ማለት ሰረገላ ማለት ነው።"
     ]
    ],
    [
     "Say “That means everything has to be put back” (the sentence with the researcher’s quote).",
     [
      "ያ ማለት ሁሉም ነገር መመለስ አለበት” በኢትዮጵያ የሪፍት ቫሊ ምርምር አገልግሎት ተመራማሪው እና የጥናቱ ተባባሪ ጸሀፊው ብርሃኔ አስፋው እንዲህ ብሎ ተናገረ።"
     ]
    ],
    [
     "Say the sentence about visiting the Arctic or Antarctic in winter and the sun not rising.",
     [
      "የአርክቲክ ወይም አንታርቲካ አካባቢዎችን በክረምት ከጎበኙ ዋልታዊ ምሽቶችን ያገኛሉ፣ ይህ ፀሃይ ከአድማሱ በላይ አትወጣም ማለት ነው።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ማለት ነው",
   "lines": [
    [
     "A",
     "ልክ ነው።",
     "lik new. — It's correct."
    ],
    [
     "B",
     "ክረምት ነው።",
     "kiremt new. — It is winter."
    ],
    [
     "A",
     "ይህ ማለት ምን ነው?",
     "yih malet min new? — What does this mean?"
    ],
    [
     "B",
     "ይህ ብርድ ነው ማለት ነው።",
     "yih birid new malet new. — It means it is cold."
    ],
    [
     "A",
     "ወደ ሱቅ እሄዳለሁ።",
     "wede suq ehedalehu. — I'm going to a store."
    ],
    [
     "B",
     "ጥሩ ነው።",
     "tiru new. — Good."
    ]
   ],
   "qs": [
    {
     "q": "What does B say it is?",
     "a": [
      "Winter",
      "It is winter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph that sums up a short situation: say what is true, then state what that means with ማለት ነው. Use at least two words from the list. Aim for roughly 80 to 150 words if you can; short sentences are fine.",
   "sub": "A good answer states a fact, restates it with ማለት ነው, and glosses one term with X ማለት Y ማለት ነው.",
   "use": [
    "ማለት",
    "ዋልታዊ"
   ],
   "model": [
    "በክረምት ወደ አርክቲክ አካባቢ የሚጓዙ ሰዎች ዋልታዊ ምሽቶችን ማየት ይችላሉ። ዋልታዊ ምሽት ማለት ፀሃይ ቀኑን ሙሉ ከአድማሱ በላይ የማትወጣበት ጊዜ ማለት ነው። ወደ ሰሜን በሄዱ ቁጥር የዚህ ጊዜ ርዝመት ይጨምራል፤ በዋልታው አካባቢ ለብዙ ወራት ይቆያል። ይህ ማለት ግን ሁልጊዜ ፍጹም ጨለማ ነው ማለት አይደለም፤ በአንዳንድ ቦታዎች እኩለ ቀን ላይ ትንሽ ብርሃን ይታያል። ቅዝቃዜው ከባድ ሲሆን ብዙ ቦታ በበረዶ ይሸፈናል። በበረዶ ላይ መኪና በፍጥነት ማቆም አይቻልም፤ ይህ መንገዱ አደገኛ ነው ማለት ነው። ስለዚህ ጎብኚዎች ሙቅ ልብስ እና ጥሩ ጫማ ያስፈልጋቸዋል፤ ከጉዞው በፊትም የአየር ሁኔታውን ማረጋገጥ አለባቸው። በሌላ በኩል፣ ሌሊቱ ረጅም ስለሆነ ከዋክብትን ለብዙ ሰዓታት ማየት ይቻላል። በአጭሩ፣ ዋልታዊ ምሽት አስቸጋሪ ቢሆንም አስደናቂ ነው፤ በደንብ የተዘጋጀ ሰው ሊደሰትበት ይችላል፣ ያልተዘጋጀ ሰው ግን ሊጎዳ ይችላል ማለት ነው።",
    "The model glosses ዋልታዊ ምሽት with X ማለት Y ማለት ነው, rules out a wrong conclusion with ማለት አይደለም, draws a consequence with ይህ … ማለት ነው and sums up after በአጭሩ."
   ]
  }
 }
]);
