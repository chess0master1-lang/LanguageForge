import { advBlock } from './_adv.js';

// Assamese B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AS = advBlock('as', 25, [
 {
  "level": "A2",
  "title": "Describing people and places: আছিল, নহয়",
  "goal": "Describe a person or a place now and in the past, and say what something is not.",
  "can": [
   "Describe with no verb for “is”: জোনটো ধুনীয়া",
   "Use আছিল / আছিলোঁ for “was”",
   "Use নহয় (is not) and নাছিল (was not)"
  ],
  "words": [
   [
    "ওখ",
    "tall",
    "adj",
    "okh"
   ],
   [
    "ধুনীয়া",
    "beautiful",
    "adj",
    "dhuniya"
   ],
   [
    "চহৰত",
    "in a city",
    "n",
    "xohorot"
   ],
   [
    "গাঁৱত",
    "in a village",
    "n",
    "gãwot"
   ],
   [
    "গাঁওখন",
    "the village",
    "n",
    "gãwkhon"
   ],
   [
    "ডেকা",
    "young (of a man)",
    "adj",
    "deka"
   ],
   [
    "গাভৰু",
    "young (of a woman)",
    "adj",
    "gabhoru"
   ],
   [
    "শান্ত",
    "calm, quiet",
    "adj",
    "xanto"
   ],
   [
    "ব্যস্ত",
    "busy",
    "adj",
    "byosto"
   ],
   [
    "সমানেই",
    "just as (… as)",
    "adv",
    "xomanei"
   ],
   [
    "মহিলা",
    "woman",
    "n",
    "mohila"
   ],
   [
    "জোনটো",
    "the moon",
    "n",
    "zunto"
   ]
  ],
  "grammar": {
   "title": "Describing: no verb for “is”, আছিল for “was”",
   "summary": "জোনটো ধুনীয়া। (The moon is beautiful.) — in the present, Assamese needs no word for “is”.",
   "body": [
    "In the present, a description is simply noun + adjective, with no verb for “is”: **জোনটো ধুনীয়া।** (The moon is beautiful.), **আপোনাৰ দেউতাক ওখ।** (Your father is tall.). When the adjective sits inside the noun phrase it comes first, as WALS documents for Assamese (Adjective-Noun): **ওখ মানুহজন** (the tall man), **বৰ ধুনীয়া মহিলা** (a very beautiful woman).",
    "For the past, add **আছিল** after the adjective: **টমৰ ফ্লেটটো সৰু আছিল।** (Tom's flat was small.), **সি ডেকা আছিল।** (He was young.), **তাই গাভৰু আছিল।** (She was young.). With **মই** the verb carries the first-person ending: **কালি মই খুবেই ভাগৰুৱা হৈ আছিলোঁ।** (I was very tired yesterday.).",
    "To say what something is not, use **নহয়**: **সেইখন ৰেষ্টুৰেণ্ট নহয়।** (That's not a restaurant.), **টমৰ ঘৰৰ সন্মুখৰ ৰাস্তাটো পকী নহয়।** (The road in front of Tom's house isn't paved.). In the past the negative is **নাছিল**: **কাম বিচৰাটো সহজ নাছিল।** (Finding work wasn't easy.).",
    "To say “as … as”, put **-ৰ সমানেই** after the person you compare with: **মই মোৰ দেউতাৰ সমানেই ওখ।** (I'm as tall as my father.). Note that Assamese says **আপোনাৰ দেউতাক** (your father) but **মোৰ দেউতা** (my father): the kinship word changes with the owner, as these attested sentences show."
   ],
   "ex": [
    [
     "জোনটো ধুনীয়া।",
     "zunto dhuniya. — The moon is beautiful."
    ],
    [
     "ওখ মানুহজন খৰখেদাকৈ গুচি গ’ল।",
     "okh manuhzon khorkhedakoi gusi gol. — The tall man left in a hurry."
    ],
    [
     "টমৰ ফ্লেটটো সৰু আছিল।",
     "tomor flétto xoru asil. — Tom's flat was small."
    ],
    [
     "কালি মই খুবেই ভাগৰুৱা হৈ আছিলোঁ।",
     "kali moi khubei bhagoruwa hoi asilü. — I was very tired yesterday."
    ],
    [
     "টমৰ ঘৰৰ সন্মুখৰ ৰাস্তাটো পকী নহয়।",
     "tomor ghoror xonmukhor rastato poki nohoy. — The road in front of Tom's house isn't paved."
    ],
    [
     "কাম বিচৰাটো সহজ নাছিল।",
     "kam bisorato xohoz nasil. — Finding work wasn't easy."
    ]
   ],
   "drills": [
    [
     "Say in Assamese: The moon is beautiful.",
     [
      "জোনটো ধুনীয়া।"
     ]
    ],
    [
     "Say in Assamese: Tom's flat was small.",
     [
      "টমৰ ফ্লেটটো সৰু আছিল।"
     ]
    ],
    [
     "Say in Assamese, politely: Your father is tall.",
     [
      "আপোনাৰ দেউতাক ওখ।"
     ]
    ],
    [
     "Say in Assamese: That's not a restaurant.",
     [
      "সেইখন ৰেষ্টুৰেণ্ট নহয়।"
     ]
    ],
    [
     "Say in Assamese: It was very cold yesterday.",
     [
      "কালি বৰ ঠাণ্ডা আছিল।"
     ]
    ],
    [
     "Say in Assamese: I'm as tall as my father.",
     [
      "মই মোৰ দেউতাৰ সমানেই ওখ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where did you grow up?",
   "lines": [
    [
     "A",
     "আপুনি ইয়াতেই ডাঙৰ-দীঘল হৈছিলনে?",
     "apuni iyatei dangor-dighol hoisilone? — Is this where you grew up?"
    ],
    [
     "B",
     "নহয়। মই চহৰত থাকোঁ কিন্তু মোৰ মা-দেউতা গাঁৱত থাকিছিল।",
     "nohoy. moi xohorot thakü kintu mor ma-deuta gãwot thakisil. — No. I live in a city, but my parents lived in a village."
    ],
    [
     "A",
     "গাঁওখন কেনেকুৱা?",
     "gãwkhon kenekuwa? — What is the village like?"
    ],
    [
     "B",
     "গাঁওখন এখন ৰঙীন চিত্ৰৰ দৰেই ধুনীয়া।",
     "gãwkhon ekhon rongin sitror dorei dhuniya. — The village is as beautiful as a painting."
    ],
    [
     "A",
     "আপোনাৰ দেউতাক ওখ নেকি?",
     "apunar deutak okh neki? — Is your father tall?"
    ],
    [
     "B",
     "মই মোৰ দেউতাৰ সমানেই ওখ। তেওঁক গাঁওখনৰ সকলোৱে চিনি পায়।",
     "moi mor deutar xomanei okh. teü̃k gãwkhonor xokolüwe sini pay. — I'm as tall as my father. Everyone in the village knows him."
    ],
    [
     "A",
     "আৰু আপোনাৰ মা?",
     "aru apunar ma? — And your mother?"
    ],
    [
     "B",
     "মোৰ মা বৰ ধুনীয়া মহিলা।",
     "mor ma bor dhuniya mohila. — My mother is a very beautiful woman."
    ]
   ],
   "qs": [
    {
     "q": "Where did B's parents live?",
     "a": [
      "In a village",
      "in the village"
     ]
    },
    {
     "q": "How tall is B?",
     "a": [
      "As tall as B's father",
      "as tall as his father",
      "as tall as her father"
     ]
    }
   ]
  },
  "text": {
   "title": "মোৰ মা-দেউতাৰ গাঁও",
   "kind": "Story",
   "paras": [
    [
     "মই চহৰত থাকোঁ কিন্তু মোৰ মা-দেউতা গাঁৱত থাকিছিল। গাঁওখন এখন ৰঙীন চিত্ৰৰ দৰেই ধুনীয়া।",
     "moi xohorot thakü kintu mor ma-deuta gãwot thakisil. gãwkhon ekhon rongin sitror dorei dhuniya. — I live in a city, but my parents lived in a village. The village is as beautiful as a painting."
    ],
    [
     "মোৰ দেউতা ওখ। মই মোৰ দেউতাৰ সমানেই ওখ। তেওঁক গাঁওখনৰ সকলোৱে চিনি পায়।",
     "mor deuta okh. moi mor deutar xomanei okh. teü̃k gãwkhonor xokolüwe sini pay. — My father is tall. I'm as tall as my father. Everyone in the village knows him."
    ],
    [
     "মই সৰু থাকোঁতে গাঁওখন বৰ শান্ত আছিল। মোৰ মা বৰ ধুনীয়া মহিলা।",
     "moi xoru thaküte gãwkhon bor xanto asil. mor ma bor dhuniya mohila. — When I was small the village was very quiet. My mother is a very beautiful woman."
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer live now?",
     "a": [
      "In a city",
      "in the city"
     ]
    },
    {
     "q": "What was the village like when the writer was small?",
     "a": [
      "Very quiet",
      "quiet",
      "calm"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a place you knew as a child and one person from that place. Say what the place and the person are like now and what they were like then.",
   "sub": "Present descriptions without a verb for “is”, at least one sentence with আছিল, one with নহয় or নাছিল, and one “as … as” with সমানেই.",
   "use": [
    "ওখ",
    "ধুনীয়া",
    "চহৰত"
   ],
   "model": [
    "মই চহৰত থাকোঁ কিন্তু মোৰ মা-দেউতা গাঁৱত থাকিছিল। গাঁওখন এখন ৰঙীন চিত্ৰৰ দৰেই ধুনীয়া। মই সৰু থাকোঁতে গাঁওখন বৰ শান্ত আছিল। মোৰ দেউতা ওখ। মই মোৰ দেউতাৰ সমানেই ওখ।",
    "The model moves from present (no verb) to past (আছিল) and closes with a সমানেই comparison."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Reporting speech and thought: যে, বুলি",
  "goal": "Report what someone said, thought, hoped or promised.",
  "can": [
   "Report with verb + যে + clause: মই জানো যে …",
   "Report with clause + বুলি + verb: … বুলি ক’লে",
   "Report a promise: আহিব বুলি কথা দিছে"
  ],
  "words": [
   [
    "যে",
    "that (introducing a reported clause)",
    "conj",
    "ze"
   ],
   [
    "ক’লে",
    "said, told",
    "v",
    "kole"
   ],
   [
    "কৈছিল",
    "had said, used to say",
    "v",
    "koisil"
   ],
   [
    "জানো",
    "(I) know",
    "v",
    "zanu"
   ],
   [
    "ভাবোঁ",
    "(we/I) think",
    "v",
    "bhabü"
   ],
   [
    "ভাবে",
    "thinks",
    "v",
    "bhabe"
   ],
   [
    "আশা কৰোঁ",
    "(we/I) hope",
    "phrase",
    "axa korü"
   ],
   [
    "কথা দিছে",
    "has promised",
    "phrase",
    "kotha dise"
   ],
   [
    "নিজেই",
    "oneself, in person",
    "pron",
    "nizei"
   ],
   [
    "ভীৰু",
    "coward",
    "n",
    "bhiru"
   ],
   [
    "ভূত",
    "ghost",
    "n",
    "bhut"
   ],
   [
    "নাহে",
    "does not come",
    "v",
    "nahe"
   ]
  ],
  "grammar": {
   "title": "Reported speech: যে and বুলি",
   "summary": "টমে আমাক ক’লে যে সি নিজেই আহিব। (Tom told us that he'd come in person.)",
   "body": [
    "The first way to report is to say the reporting verb first and then **যে** + the reported clause: **মই জানো যে আপুনি ধনী।** (I know you are rich.), **টমে মোক ক’লে যে সি ভূতক ভয় নকৰে।** (Tom told me that he wasn't afraid of ghosts.). The reported clause keeps the tense the speaker used: **নকৰে** is present, although English says “wasn't”.",
    "The second way keeps Assamese verb-final order (WALS: SOV): the reported clause comes first, then **বুলি**, then the verb: **টমে মোক মেৰী নাহে বুলি ক’লে।** (Tom told me that Mary wouldn't be here.), **টমে ভূত আছে বুলি বিশ্বাস কৰে।** (Tom believes ghosts exist.).",
    "**বুলি ভাবা** also means “to consider someone as”: **টমে মোক ভীৰু বুলি ভাবে।** (Tom thinks that I'm a wimp.). A promise uses the future inside the reported clause: **সি আহিব বুলি কথা দিছে।** (He promised to come.).",
    "Thinking and hoping work the same way with **যে**: **আমি ভাবোঁ যে সি আহিব।** (We think that he will come.), **আমি আশা কৰোঁ যে টমে আমাক সহায় কৰিব।** (We expect that Tom will help us.). A past habit of saying something uses **কৈছিল**: **দেউতাই কৈছিল যে সময় মানেই টকা।**"
   ],
   "ex": [
    [
     "মই জানো যে আপুনি ধনী।",
     "moi zanu ze apuni dhoni. — I know you are rich."
    ],
    [
     "টমে মোক ক’লে যে সি ভূতক ভয় নকৰে।",
     "tome muk kole ze xi bhutok bhoy nokore. — Tom told me that he wasn't afraid of ghosts."
    ],
    [
     "টমে মোক মেৰী নাহে বুলি ক’লে।",
     "tome muk meri nahe buli kole. — Tom told me that Mary wouldn't be here."
    ],
    [
     "টমে মোক ভীৰু বুলি ভাবে।",
     "tome muk bhiru buli bhabe. — Tom thinks that I'm a wimp."
    ],
    [
     "সি আহিব বুলি কথা দিছে।",
     "xi ahibo buli kotha dise. — He promised to come."
    ],
    [
     "দেউতাই কৈছিল যে সময় মানেই টকা।",
     "deutai koisil ze xomoy manei toka. — Father used to say that time is money."
    ]
   ],
   "drills": [
    [
     "Say in Assamese: I know that Mary loves me.",
     [
      "মই জানো যে মেৰীয়ে মোক ভাল পায়।"
     ]
    ],
    [
     "Using বুলি, say: Tom told me that Mary wouldn't be here.",
     [
      "টমে মোক মেৰী নাহে বুলি ক’লে।"
     ]
    ],
    [
     "Say in Assamese: He promised to come.",
     [
      "সি আহিব বুলি কথা দিছে।"
     ]
    ],
    [
     "Say in Assamese: We think that he will come.",
     [
      "আমি ভাবোঁ যে সি আহিব।"
     ]
    ],
    [
     "Say in Assamese: Tom told us that he'd come in person.",
     [
      "টমে আমাক ক’লে যে সি নিজেই আহিব।"
     ]
    ],
    [
     "Say in Assamese: Father used to say that time is money.",
     [
      "দেউতাই কৈছিল যে সময় মানেই টকা।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who is coming?",
   "lines": [
    [
     "A",
     "টমে কি ক’লে?",
     "tome ki kole? — What did Tom say?"
    ],
    [
     "B",
     "টমে আমাক ক’লে যে সি নিজেই আহিব।",
     "tome amak kole ze xi nizei ahibo. — Tom told us that he'd come in person."
    ],
    [
     "A",
     "আৰু মেৰী?",
     "aru meri? — And Mary?"
    ],
    [
     "B",
     "টমে মোক মেৰী নাহে বুলি ক’লে।",
     "tome muk meri nahe buli kole. — Tom told me that Mary wouldn't be here."
    ],
    [
     "A",
     "আমি আশা কৰোঁ যে টমে আমাক সহায় কৰিব।",
     "ami axa korü ze tome amak xohay koribo. — We expect that Tom will help us."
    ],
    [
     "B",
     "সি আহিব বুলি কথা দিছে।",
     "xi ahibo buli kotha dise. — He promised to come."
    ]
   ],
   "qs": [
    {
     "q": "Who will come in person?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Is Mary coming?",
     "a": [
      "No",
      "no, she isn't"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Experiences so far: আগতে, কেতিয়াও, এইমাত্ৰ",
  "goal": "Ask about and describe experiences, things never done and things just done.",
  "can": [
   "Ask about experience with the perfect: আগতে … চাইছানে?",
   "Say “never” with কেতিয়াও + negative",
   "Say “just” with এইমাত্ৰ + past"
  ],
  "words": [
   [
    "কেতিয়াও",
    "ever; never (with a negative)",
    "adv",
    "ketiyau"
   ],
   [
    "এইমাত্ৰ",
    "just now",
    "adv",
    "eimatro"
   ],
   [
    "এতিয়ালৈকে",
    "so far, up to now",
    "adv",
    "etiyaloike"
   ],
   [
    "বোলছবি",
    "film",
    "n",
    "bolsobi"
   ],
   [
    "চাইছানে",
    "have you (familiar) watched?",
    "v",
    "saisane"
   ],
   [
    "চাইছেনে",
    "have you (polite) watched?",
    "v",
    "saisene"
   ],
   [
    "টেলিভিছনত",
    "on television",
    "n",
    "telibhisonot"
   ],
   [
    "ওলাইছিলোঁ",
    "I appeared",
    "v",
    "olaisilü"
   ],
   [
    "গাইছিলোঁ",
    "I sang",
    "v",
    "gaisilü"
   ],
   [
    "লগ পালোঁ",
    "I met",
    "phrase",
    "log palü"
   ],
   [
    "পৃষ্ঠা",
    "page",
    "n",
    "prishtha"
   ],
   [
    "শ্ৰেষ্ঠ",
    "best",
    "adj",
    "xreshtho"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: -ছ-, -ছিল and কেতিয়াও",
   "summary": "তুমি আগতে ডিজনীৰ বোলছবি চাইছানে? (Have you watched Disney movies before?)",
   "body": [
    "To ask whether someone has ever done something, use the perfect in **-ছ-** with the person ending and **-নে**: **তুমি আগতে ডিজনীৰ বোলছবি চাইছানে?** (familiar) and **আপুনি আগতে ডিজনীৰ বোলছবি চাইছেনে?** (polite). The same perfect counts results up to now: **কালিৰ পৰা আপুনি কেইখন পৃষ্ঠা পঢ়িছে?** (How many pages have you read since yesterday?).",
    "A single experience at some past time takes **-ছিল** with the person ending: **এবাৰ মই টেলিভিছনত গান গাইছিলোঁ।** (I sang on television once.), **মই আজি তালৈ গৈছিলোঁ।** (I went there today.).",
    "“Never” is **কেতিয়াও** with a negative verb, often verbal noun + **নাই / নাছিল**: **আমি কেতিয়াও টমৰ মনত আঘাত হনা নাই।** (We never hurt Tom.), **টমৰ আগে-পিছে ইমান বেমাৰ কেতিয়াও হোৱা নাছিল।** (Tom had never been this sick.). The prefix **ন-/না-** is the documented negative affix of Assamese (WALS).",
    "“Just” is **এইমাত্ৰ** with the simple past: **মই এইমাত্ৰ টমক লগ পালোঁ।** (I've just met Tom.). “So far” is **এতিয়ালৈকে**: **এই বছৰৰ এতিয়ালৈকে শ্ৰেষ্ঠ চিনেমা কোনখন আছিল?** (What has been the best movie so far this year?)."
   ],
   "ex": [
    [
     "তুমি আগতে ডিজনীৰ বোলছবি চাইছানে?",
     "tumi agote dizinir bolsobi saisane? — Have you watched Disney movies before?"
    ],
    [
     "কালিৰ পৰা আপুনি কেইখন পৃষ্ঠা পঢ়িছে?",
     "kalir pora apuni keikhon prishtha porhise? — How many pages have you read since yesterday?"
    ],
    [
     "এবাৰ মই টেলিভিছনত গান গাইছিলোঁ।",
     "ebar moi telibhisonot gan gaisilü. — I sang on television once."
    ],
    [
     "আমি কেতিয়াও টমৰ মনত আঘাত হনা নাই।",
     "ami ketiyau tomor monot aghat hona nai. — We never hurt Tom."
    ],
    [
     "মই এইমাত্ৰ টমক লগ পালোঁ।",
     "moi eimatro tomok log palü. — I've just met Tom."
    ],
    [
     "এই বছৰৰ এতিয়ালৈকে শ্ৰেষ্ঠ চিনেমা কোনখন আছিল?",
     "ei bosoror etiyaloike xreshtho sinema künkhon asil? — What has been the best movie so far this year?"
    ]
   ],
   "drills": [
    [
     "Ask a friend (তুমি): Have you watched Disney movies before?",
     [
      "তুমি আগতে ডিজনীৰ বোলছবি চাইছানে?"
     ]
    ],
    [
     "Ask politely (আপুনি): Have you watched Disney movies before?",
     [
      "আপুনি আগতে ডিজনীৰ বোলছবি চাইছেনে?"
     ]
    ],
    [
     "Say in Assamese: I've just met Tom.",
     [
      "মই এইমাত্ৰ টমক লগ পালোঁ।"
     ]
    ],
    [
     "Say in Assamese: I sang on television once.",
     [
      "এবাৰ মই টেলিভিছনত গান গাইছিলোঁ।"
     ]
    ],
    [
     "Say in Assamese: We never hurt Tom.",
     [
      "আমি কেতিয়াও টমৰ মনত আঘাত হনা নাই।"
     ]
    ],
    [
     "Ask politely: How many pages have you read since yesterday?",
     [
      "কালিৰ পৰা আপুনি কেইখন পৃষ্ঠা পঢ়িছে?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Haven't we met before?",
   "lines": [
    [
     "A",
     "আমি আগতে কেতিয়াও লগ পোৱা নাই বুলি আপুনি খাটাংনে?",
     "ami agote ketiyau log puwa nai buli apuni khatangne? — Are you sure we've never met before?"
    ],
    [
     "B",
     "মই এবাৰ টেলিভিছনত ওলাইছিলোঁ।",
     "moi ebar telibhisonot olaisilü. — I appeared on television once."
    ],
    [
     "A",
     "সঁচাকৈয়ে? আপুনি টেলিভিছনত কি কৰিছিল?",
     "xõsakoiye? apuni telibhisonot ki korisil? — Really? What did you do on television?"
    ],
    [
     "B",
     "এবাৰ মই টেলিভিছনত গান গাইছিলোঁ।",
     "ebar moi telibhisonot gan gaisilü. — I sang on television once."
    ],
    [
     "A",
     "কোনটো চেনেলত আছিল?",
     "künto senelot asil? — Which channel was it on?"
    ],
    [
     "B",
     "কোনটো চেনেলত আছিলোঁ— কেতিয়াও গমেই নাপালোঁ।",
     "künto senelot asilü — ketiyau gomei napalü. — Which channel I was on, I never found out."
    ],
    [
     "A",
     "একদম মজা দেই।",
     "ekdom moza dei. — That's just awesome."
    ]
   ],
   "qs": [
    {
     "q": "Where might A have seen B before?",
     "a": [
      "On television",
      "on TV"
     ]
    },
    {
     "q": "What did B do on television?",
     "a": [
      "Sang",
      "B sang",
      "sang a song"
     ]
    }
   ]
  },
  "text": {
   "title": "মোৰ অভিজ্ঞতা",
   "kind": "Story",
   "paras": [
    [
     "মই এবাৰ টেলিভিছনত ওলাইছিলোঁ কিন্তু কোনটো চেনেলত আছিলোঁ— কেতিয়াও গমেই নাপালোঁ। এবাৰ মই টেলিভিছনত গান গাইছিলোঁ।",
     "moi ebar telibhisonot olaisilü kintu künto senelot asilü — ketiyau gomei napalü. ebar moi telibhisonot gan gaisilü. — I appeared on television once, but I never knew which channel I was on. I sang on television once."
    ],
    [
     "মই আৰু টম্ ডেনমাৰ্কলৈ গৈছিলোঁ। তাত টমৰ জ্বৰ হৈছিল। টমৰ আগে-পিছে ইমান বেমাৰ কেতিয়াও হোৱা নাছিল।",
     "moi aru tom denmarkoloi goisilü. tat tomor zwor hoisil. tomor age-pise iman bemar ketiyau huwa nasil. — Tom and I went to Denmark. There Tom had a fever. Tom had never been this sick."
    ],
    [
     "আজি মই এইমাত্ৰ টমক লগ পালোঁ। সি এতিয়া ভাল।",
     "azi moi eimatro tomok log palü. xi etiya bhal. — Today I've just met Tom. He is well now."
    ]
   ],
   "qs": [
    {
     "q": "Where did the writer and Tom go?",
     "a": [
      "To Denmark",
      "Denmark"
     ]
    },
    {
     "q": "How is Tom now?",
     "a": [
      "Well",
      "He is well",
      "fine"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Habits and change: সাধাৰণতে, প্ৰায়ে",
  "goal": "Describe routines, how often things happen, past habits and getting used to something.",
  "can": [
   "Describe routines with সাধাৰণতে and the present",
   "Say how often with প্ৰায়ে, দিনে তিনিবাৰ",
   "Say you got used to something: … ত অভ্যস্ত হৈ পৰিলোঁ"
  ],
  "words": [
   [
    "সাধাৰণতে",
    "usually",
    "adv",
    "xadharonote"
   ],
   [
    "প্ৰায়ে",
    "often",
    "adv",
    "prayé"
   ],
   [
    "প্ৰায়েই",
    "often; (with a negative) almost never",
    "adv",
    "prayei"
   ],
   [
    "দিনে",
    "a day, per day",
    "adv",
    "dine"
   ],
   [
    "তিনিবাৰ",
    "three times",
    "adv",
    "tinibar"
   ],
   [
    "অকলেই",
    "alone, on one's own",
    "adv",
    "okolei"
   ],
   [
    "চাইকেলেৰে",
    "by bicycle",
    "n",
    "saikelere"
   ],
   [
    "অভ্যস্ত",
    "used to, accustomed",
    "adj",
    "obhyosto"
   ],
   [
    "নগৰীয়া",
    "urban, city",
    "adj",
    "nogoriya"
   ],
   [
    "অৱশেষত",
    "finally",
    "adv",
    "owoxexot"
   ],
   [
    "আড্ডা",
    "chat, hanging out",
    "n",
    "adda"
   ],
   [
    "দেৰিকৈ",
    "late",
    "adv",
    "derikoi"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and getting used to things",
   "summary": "টমে সাধাৰণতে অকলেই কাম কৰে। (Tom usually works alone.)",
   "body": [
    "A habit uses the simple present, with the frequency word before the verb (Assamese is verb-final, WALS: SOV): **টমে সাধাৰণতে অকলেই কাম কৰে।** (Tom usually works alone.), **মই সাধাৰণতে দিনে তিনিবাৰ খাঁও৷** (I usually eat three times a day.). **দিনে** means “per day”.",
    "**প্ৰায়ে / প্ৰায়েই** means “often”: **মই মোৰ ৰাছিয়ান বন্ধুৰ লগত প্ৰায়ে আড্ডা মাৰোঁ।** (I often chat with my Russian friend.). With a negative verb it means “almost never”: **আপুনি প্ৰায়েই ঘৰত নাথাকে।** (You're almost never home.).",
    "Past habits take **-ছিল**: **সৰু থাকোঁতে আমি প্ৰায়ে পৰিত্যক্ত লাইটহাউছৰ কাষত খেলিছিলোঁ।** (As kids, we often played by the abandoned lighthouse.), **টম্ প্ৰায়ে স্কুললৈ দেৰিকৈ আহি পাইছিল।** (Tom was often late for school.).",
    "For a change of habit, mark the new thing with **-ত** and use **অভ্যস্ত হৈ পৰিলোঁ**: **অৱশেষত মই নগৰীয়া জীৱনত অভ্যস্ত হৈ পৰিলোঁ।** (I've finally got used to urban life.)."
   ],
   "ex": [
    [
     "টমে সাধাৰণতে অকলেই কাম কৰে।",
     "tome xadharonote okolei kam kore. — Tom usually works alone."
    ],
    [
     "মই সাধাৰণতে দিনে তিনিবাৰ খাঁও৷",
     "moi xadharonote dine tinibar khaü. — I usually eat three times a day."
    ],
    [
     "তাই সাধাৰণতে চাইকেলেৰে স্কুললৈ যায়।",
     "tai xadharonote saikelere skuloloi zay. — She usually goes to school by bicycle."
    ],
    [
     "আপুনি প্ৰায়েই ঘৰত নাথাকে।",
     "apuni prayei ghorot nathake. — You're almost never home."
    ],
    [
     "টম্ প্ৰায়ে স্কুললৈ দেৰিকৈ আহি পাইছিল।",
     "tom prayé skuloloi derikoi ahi paisil. — Tom was often late for school."
    ],
    [
     "অৱশেষত মই নগৰীয়া জীৱনত অভ্যস্ত হৈ পৰিলোঁ।",
     "owoxexot moi nogoriya ziwonot obhyosto hoi porilü. — I've finally got used to urban life."
    ]
   ],
   "drills": [
    [
     "Say in Assamese: Tom usually works alone.",
     [
      "টমে সাধাৰণতে অকলেই কাম কৰে।"
     ]
    ],
    [
     "Say in Assamese: I usually eat three times a day.",
     [
      "মই সাধাৰণতে দিনে তিনিবাৰ খাঁও৷"
     ]
    ],
    [
     "Say in Assamese: She usually goes to school by bicycle.",
     [
      "তাই সাধাৰণতে চাইকেলেৰে স্কুললৈ যায়।"
     ]
    ],
    [
     "Say politely (আপুনি): You're almost never home.",
     [
      "আপুনি প্ৰায়েই ঘৰত নাথাকে।"
     ]
    ],
    [
     "Say in Assamese: Tom was often late for school.",
     [
      "টম্ প্ৰায়ে স্কুললৈ দেৰিকৈ আহি পাইছিল।"
     ]
    ],
    [
     "Say in Assamese: I've finally got used to urban life.",
     [
      "অৱশেষত মই নগৰীয়া জীৱনত অভ্যস্ত হৈ পৰিলোঁ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A new routine",
   "lines": [
    [
     "A",
     "আপুনি প্ৰায়েই ঘৰত নাথাকে।",
     "apuni prayei ghorot nathake. — You're almost never home."
    ],
    [
     "B",
     "অঁ। সাধাৰণতে মই চাইকেল চলাই বা বাছত উঠি কামলৈ যাওঁ।",
     "õ. xadharonote moi saikel solai ba basot uthi kamoloi zaü. — Yes. Usually I cycle or get the bus to work."
    ],
    [
     "A",
     "আপুনি সাধাৰণতে কিমান সময়ত শুই উঠে?",
     "apuni xadharonote kiman xomoyot xui uthe? — At what time do you usually wake up?"
    ],
    [
     "B",
     "মই সোনকালে শুই উঠোঁ।",
     "moi xonkale xui uthü. — I wake up early."
    ],
    [
     "A",
     "আপুনি আগতে গাঁৱত থাকিছিল নেকি?",
     "apuni agote gãwot thakisil neki? — Did you live in a village before?"
    ],
    [
     "B",
     "অঁ। অৱশেষত মই নগৰীয়া জীৱনত অভ্যস্ত হৈ পৰিলোঁ।",
     "õ. owoxexot moi nogoriya ziwonot obhyosto hoi porilü. — Yes. I've finally got used to urban life."
    ]
   ],
   "qs": [
    {
     "q": "How does B usually get to work?",
     "a": [
      "By bicycle or bus",
      "cycles or takes the bus"
     ]
    },
    {
     "q": "Where did B live before?",
     "a": [
      "In a village",
      "a village"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your daily routine: what you usually do, what you do often, a habit you had as a child, and something you have got used to.",
   "sub": "Simple present with সাধাৰণতে, a frequency phrase such as দিনে তিনিবাৰ, a past habit with -ছিল, and অভ্যস্ত হৈ পৰিলোঁ.",
   "use": [
    "সাধাৰণতে",
    "প্ৰায়ে",
    "অভ্যস্ত"
   ],
   "model": [
    "সাধাৰণতে মই চাইকেল চলাই বা বাছত উঠি কামলৈ যাওঁ। মই সাধাৰণতে দিনে তিনিবাৰ খাঁও৷ মই মোৰ ৰাছিয়ান বন্ধুৰ লগত প্ৰায়ে আড্ডা মাৰোঁ। সৰু থাকোঁতে আমি প্ৰায়ে পৰিত্যক্ত লাইটহাউছৰ কাষত খেলিছিলোঁ। অৱশেষত মই নগৰীয়া জীৱনত অভ্যস্ত হৈ পৰিলোঁ।",
    "The model contrasts present routine, frequency, a past habit and a change."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Permission and advice: পাৰোঁনে?, … উচিত",
  "goal": "Ask for permission, make requests and give or regret advice.",
  "can": [
   "Ask permission with -ব পাৰোঁনে? / পাৰিমনে?",
   "Request with -ব পাৰিবনে?",
   "Advise with verbal noun + উচিত, উচিত নহয়, উচিত আছিল"
  ],
  "words": [
   [
    "উচিত",
    "should; proper",
    "adj",
    "usit"
   ],
   [
    "পাৰোঁনে",
    "may I? can I?",
    "v",
    "parüne"
   ],
   [
    "পাৰিমনে",
    "could I?",
    "v",
    "parimone"
   ],
   [
    "পাৰিবনে",
    "can you? could you?",
    "v",
    "paribone"
   ],
   [
    "ধাৰে",
    "on loan",
    "adv",
    "dhare"
   ],
   [
    "ফোন",
    "phone",
    "n",
    "phun"
   ],
   [
    "ফ’ন",
    "phone call; phone",
    "n",
    "phon"
   ],
   [
    "পৰামৰ্শ",
    "advice",
    "n",
    "poramorxo"
   ],
   [
    "ঋণ",
    "debt",
    "n",
    "rin"
   ],
   [
    "পৰিশোধ",
    "repayment",
    "n",
    "porixodh"
   ],
   [
    "চিগাৰেট",
    "cigarette",
    "n",
    "sigaret"
   ],
   [
    "নিশ্চয়!",
    "Sure! Certainly!",
    "particle",
    "nixsoy"
   ]
  ],
  "grammar": {
   "title": "Permission, requests and advice",
   "summary": "মই আপোনাৰ ফোন ব্যৱহাৰ কৰিব পাৰোঁনে? (May I use your phone?)",
   "body": [
    "To ask permission, use the verb in **-ব/-িব** + **পাৰোঁনে?**: **মই আপোনাৰ ফোন ব্যৱহাৰ কৰিব পাৰোঁনে?** (May I use your phone?), **মই ইয়াত চিগাৰেট খাব পাৰোঁনে?** (May I smoke here?). The future form **পাৰিমনে?** sounds tentative: **মই অলপ টকা ধাৰে ল’ব পাৰিমনে?** (Could I borrow some money?).",
    "To ask someone else to do something, use **পাৰিবনে?**: **আপুনি মোক এইটো ঠিক কৰি দিব পাৰিবনে?** (Can you fix this for me?). The question is marked on the verb by **-নে**, matching WALS (interrogative verb morphology).",
    "Advice is the verbal noun in **-আ** + **উচিত**: **আপুনি নিজৰ ঋণ পৰিশোধ কৰা উচিত।** (You should pay your debts.), **তুমি শোৱা উচিত।** (You should sleep.). The negative is **উচিত নহয়**: **টমে কৰা উচিত নহয়।** (Tom shouldn't do it.).",
    "For past advice or regret, use **উচিত আছিল**: **মই আপোনাৰ পৰা পৰামৰ্শ বিচৰা উচিত আছিল।** (I should've asked you for advice.)."
   ],
   "ex": [
    [
     "মই আপোনাৰ ফোন ব্যৱহাৰ কৰিব পাৰোঁনে?",
     "moi apunar phun byowohar koribo parüne? — May I use your phone?"
    ],
    [
     "মই অলপ টকা ধাৰে ল’ব পাৰিমনে?",
     "moi olop toka dhare lobo parimone? — Could I borrow some money?"
    ],
    [
     "আপুনি মোক এইটো ঠিক কৰি দিব পাৰিবনে?",
     "apuni muk eito thik kori dibo paribone? — Can you fix this for me?"
    ],
    [
     "আপুনি নিজৰ ঋণ পৰিশোধ কৰা উচিত।",
     "apuni nizor rin porixodh kora usit. — You should pay your debts."
    ],
    [
     "টমে কৰা উচিত নহয়।",
     "tome kora usit nohoy. — Tom shouldn't do it."
    ],
    [
     "মই আপোনাৰ পৰা পৰামৰ্শ বিচৰা উচিত আছিল।",
     "moi apunar pora poramorxo bisora usit asil. — I should've asked you for advice."
    ]
   ],
   "drills": [
    [
     "Ask politely: May I use your phone?",
     [
      "মই আপোনাৰ ফোন ব্যৱহাৰ কৰিব পাৰোঁনে?"
     ]
    ],
    [
     "Ask politely: Can you fix this for me?",
     [
      "আপুনি মোক এইটো ঠিক কৰি দিব পাৰিবনে?"
     ]
    ],
    [
     "Say politely: You should pay your debts.",
     [
      "আপুনি নিজৰ ঋণ পৰিশোধ কৰা উচিত।",
      "আপুনি নিজৰ ঋণ আদায় কৰা উচিত।"
     ]
    ],
    [
     "Say in Assamese: Tom shouldn't do it.",
     [
      "টমে কৰা উচিত নহয়।"
     ]
    ],
    [
     "Say in Assamese: I should've asked you (polite) for advice.",
     [
      "মই আপোনাৰ পৰা পৰামৰ্শ বিচৰা উচিত আছিল।"
     ]
    ],
    [
     "Ask: May I smoke here?",
     [
      "মই ইয়াত চিগাৰেট খাব পাৰোঁনে?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A small favour",
   "lines": [
    [
     "A",
     "মই আপোনাৰ ফোন ব্যৱহাৰ কৰিব পাৰোঁনে?",
     "moi apunar phun byowohar koribo parüne? — May I use your phone?"
    ],
    [
     "B",
     "নিশ্চয়!",
     "nixsoy! — Sure!"
    ],
    [
     "A",
     "মই অলপ টকা ধাৰে ল’ব পাৰিমনে?",
     "moi olop toka dhare lobo parimone? — Could I borrow some money?"
    ],
    [
     "B",
     "আকৌ? আপুনি নিজৰ ঋণ পৰিশোধ কৰা উচিত।",
     "akou? apuni nizor rin porixodh kora usit. — Again? You should pay your debts."
    ],
    [
     "A",
     "মই কি কৰা উচিত?",
     "moi ki kora usit? — What should I do?"
    ],
    [
     "B",
     "আপুনি টমক আকৌ ফ’ন কৰা উচিত।",
     "apuni tomok akou phon kora usit. — You should call Tom again."
    ],
    [
     "A",
     "মই আপোনাৰ পৰা পৰামৰ্শ বিচৰা উচিত আছিল।",
     "moi apunar pora poramorxo bisora usit asil. — I should've asked you for advice."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to borrow?",
     "a": [
      "Money",
      "some money"
     ]
    },
    {
     "q": "Whom should A call?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Deduction and speculation: চাগৈ, বোধহয়, নিশ্চয়",
  "goal": "Say how sure you are about the present and the past.",
  "can": [
   "Speculate with চাগৈ (maybe) and বোধহয় (probably)",
   "Deduce with নিশ্চয় (must)",
   "Speculate about the past: নিশ্চয় … উঠাইছিলোঁ, সম্ভৱত … কৰা নাছিল"
  ],
  "words": [
   [
    "চাগৈ",
    "maybe, probably",
    "particle",
    "sagoi"
   ],
   [
    "বোধহয়",
    "probably",
    "adv",
    "bodhoy"
   ],
   [
    "নিশ্চয়",
    "surely, must",
    "adv",
    "nixsoy"
   ],
   [
    "নিশ্চয়কৈ",
    "certainly",
    "adv",
    "nixsoykoi"
   ],
   [
    "সম্ভৱত",
    "perhaps",
    "adv",
    "xombhowot"
   ],
   [
    "হ’বলা",
    "maybe",
    "particle",
    "hobola"
   ],
   [
    "ভুলক্ৰমে",
    "by mistake",
    "adv",
    "bhulkrome"
   ],
   [
    "যান্ত্ৰিক",
    "mechanical, machine",
    "adj",
    "zantrik"
   ],
   [
    "অনুবাদ",
    "translation",
    "n",
    "onubad"
   ],
   [
    "মূৰ্খ",
    "fool",
    "n",
    "murkho"
   ],
   [
    "ব’ষ্টনত",
    "in Boston",
    "n",
    "bostonot"
   ]
  ],
  "grammar": {
   "title": "Degrees of certainty: চাগৈ, বোধহয়, নিশ্চয়",
   "summary": "টম্ বোধহয় ব’ষ্টনত আছে। (Tom is probably in Boston.)",
   "body": [
    "**চাগৈ** (also written **চাগে**) is a light “maybe”. It can close the sentence, **টমে জানে চাগৈ।** (Maybe Tom knows.), or come before the verb phrase, **মোৰ দেউতা চাগৈ শুই আছে।** (My father may be sleeping.). **হ’বলা** works the same way at the end: **টমে জানে হ’বলা।**",
    "**বোধহয়** is “probably” and usually precedes what it qualifies: **টম্ বোধহয় ব’ষ্টনত আছে।** (Tom is probably in Boston.), **বোধহয় এইটো যান্ত্ৰিক অনুবাদ।** (It is probably a machine translation.). **সম্ভৱত** (perhaps) opens a sentence: **সম্ভৱত সেয়া টমে কৰা নাছিল৷** (Perhaps Tom didn't do that.).",
    "**নিশ্চয়** expresses a confident deduction, “must”: **তুমি নিশ্চয় মূৰ্খ।** (You must be a fool.), **মোৰ মায়ে নিশ্চয় খং কৰিব।** (My mother must be angry.). With **-কৈ** it becomes “certainly”: **তোমাৰ শত্ৰু নিশ্চয়কৈ মোৰ শত্ৰু নহয়।**",
    "For deductions about the past, combine these words with a past verb: **মই নিশ্চয় ভুলক্ৰমে তোমাৰ ফ’ন উঠাইছিলোঁ।** (I must have picked your phone up by accident.), **টম্ চাগৈ গাড়ী চলাই চলাই শুই পৰিছিল।** (Tom probably fell asleep at the wheel.)."
   ],
   "ex": [
    [
     "টমে জানে চাগৈ।",
     "tome zane sagoi. — Maybe Tom knows."
    ],
    [
     "টম্ বোধহয় ব’ষ্টনত আছে।",
     "tom bodhoy bostonot ase. — Tom is probably in Boston."
    ],
    [
     "তুমি নিশ্চয় মূৰ্খ।",
     "tumi nixsoy murkho. — You must be a fool."
    ],
    [
     "মই নিশ্চয় ভুলক্ৰমে তোমাৰ ফ’ন উঠাইছিলোঁ।",
     "moi nixsoy bhulkrome tumar phon uthaisilü. — I must have picked your phone up by accident."
    ],
    [
     "সম্ভৱত সেয়া টমে কৰা নাছিল৷",
     "xombhowot xeya tome kora nasil. — Perhaps Tom didn't do that."
    ],
    [
     "টম্ চাগৈ গাড়ী চলাই চলাই শুই পৰিছিল।",
     "tom sagoi gari solai solai xui porisil. — Tom probably fell asleep at the wheel."
    ]
   ],
   "drills": [
    [
     "Using চাগৈ, say: Maybe Tom knows.",
     [
      "টমে জানে চাগৈ।"
     ]
    ],
    [
     "Using বোধহয়, say: Tom is probably in Boston.",
     [
      "টম্ বোধহয় ব’ষ্টনত আছে।"
     ]
    ],
    [
     "Say to a friend (তুমি): You must be a fool.",
     [
      "তুমি নিশ্চয় মূৰ্খ।"
     ]
    ],
    [
     "Say to a friend: I must have picked your phone up by accident.",
     [
      "মই নিশ্চয় ভুলক্ৰমে তোমাৰ ফ’ন উঠাইছিলোঁ।"
     ]
    ],
    [
     "Using সম্ভৱত, say: Perhaps Tom didn't do that.",
     [
      "সম্ভৱত সেয়া টমে কৰা নাছিল৷"
     ]
    ],
    [
     "Using বোধহয়, say: It is probably a machine translation.",
     [
      "বোধহয় এইটো যান্ত্ৰিক অনুবাদ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is Tom?",
   "lines": [
    [
     "A",
     "টম্ ক’ত?",
     "tom kot? — Where is Tom?"
    ],
    [
     "B",
     "টম্ বোধহয় ব’ষ্টনত আছে।",
     "tom bodhoy bostonot ase. — Tom is probably in Boston."
    ],
    [
     "A",
     "সি কেতিয়া আহিব? কোনে জানে?",
     "xi ketiya ahibo? küne zane? — When will he come? Who knows?"
    ],
    [
     "B",
     "মেৰীয়ে জানে চাগৈ।",
     "meriye zane sagoi. — Maybe Mary knows."
    ],
    [
     "A",
     "মেৰীয়ে মোক একো কোৱা নাই।",
     "meriye muk eku kuwa nai. — Mary hasn't told me anything."
    ],
    [
     "B",
     "তাই নিশ্চয় ব্যস্ত।",
     "tai nixsoy byosto. — She must be busy."
    ],
    [
     "A",
     "ওঁ, হয় চাগৈ!",
     "õ, hoy sagoi! — Hmm, maybe!"
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom probably?",
     "a": [
      "In Boston",
      "Boston"
     ]
    },
    {
     "q": "Why, according to B, hasn't Mary said anything?",
     "a": [
      "She must be busy",
      "because she is busy",
      "busy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has not arrived and is not answering. Write a short message to another friend speculating about where they are and what has happened, with different degrees of certainty.",
   "sub": "At least one চাগৈ, one বোধহয়, one নিশ্চয় deduction and one past speculation.",
   "use": [
    "বোধহয়",
    "চাগৈ",
    "নিশ্চয়"
   ],
   "model": [
    "টম্ বোধহয় ব’ষ্টনত আছে। মোৰ দেউতা চাগৈ শুই আছে। টম্ চাগৈ গাড়ী চলাই চলাই শুই পৰিছিল। সম্ভৱত সেয়া টমে কৰা নাছিল৷ মোৰ মায়ে নিশ্চয় খং কৰিব।",
    "The model grades certainty from চাগৈ through বোধহয় to নিশ্চয় and speculates about the past."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Unreal conditions and wishes: -হেঁতেন",
  "goal": "Talk about things that are not or were not true, and express wishes and regrets.",
  "can": [
   "Form unreal results with -হেঁতেন: কিনিলোঁহেঁতেন",
   "Make unreal conditions with -লে or যদি … তেন্তে",
   "Express wishes with যদি … -হেঁতেন"
  ],
  "words": [
   [
    "কিনিলোঁহেঁতেন",
    "I would buy / would have bought",
    "v",
    "kinilühẽten"
   ],
   [
    "জেগাত",
    "in the place (of)",
    "n",
    "zegat"
   ],
   [
    "ঠাইত",
    "in the place, in the position",
    "n",
    "thaiot"
   ],
   [
    "পাৰিলোঁহেঁতেন",
    "I could (if only)",
    "v",
    "parilühẽten"
   ],
   [
    "হ’লহেঁতেন",
    "would be / would have been",
    "v",
    "holhẽten"
   ],
   [
    "নকৰিলেহেঁতেন",
    "would not have done",
    "v",
    "nokorilehẽten"
   ],
   [
    "পালাহেঁতেন",
    "you would have got / seen",
    "v",
    "palahẽten"
   ],
   [
    "পৃথিৱীখন",
    "the world",
    "n",
    "prithiwikhon"
   ],
   [
    "বেলি",
    "sun",
    "n",
    "beli"
   ],
   [
    "অবিহনে",
    "without",
    "postp",
    "obihone"
   ],
   [
    "সাঁতুৰিব",
    "to swim",
    "v",
    "xãturibo"
   ],
   [
    "কেৰেপ",
    "care, bother",
    "n",
    "kerep"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes with -হেঁতেন",
   "summary": "মই তোমাৰ জেগাত হ’লে কিনিলোঁহেঁতেন। (If I were you, I'd buy it.)",
   "body": [
    "An unreal result is the past tense verb with its person ending + **-হেঁতেন** (a tense-aspect suffix, as WALS documents for Assamese): **কিনিলোঁ + হেঁতেন → কিনিলোঁহেঁতেন**. The condition takes **-লে**: **মই তোমাৰ জেগাত হ’লে কিনিলোঁহেঁতেন।** (If I were you, I'd buy it.), **তুমি সোনকালে আহিলে মোক দেখা পালাহেঁতেন।** (You would have seen me if you'd come earlier.).",
    "With **যদি … তেন্তে** both clauses can carry **-হেঁতেন**: **সকলোৱে যদি মোৰ দৰে হ’লহেঁতেন তেন্তে পৃথিৱীখন ভাল ঠাই হ’লহেঁতেন।** (If everyone were like me, the world would be a better place.).",
    "A wish is a **যদি** clause with **-হেঁতেন** and no main clause: **মই যদি সাঁতুৰিব পাৰিলোঁহেঁতেন।** (I wish I could swim.), **তুমি যদি মোক সেয়া আৰু সোনকালে ক’লাহেঁতেন।** (I wish you'd told me that sooner.).",
    "The negative adds the prefix **ন-/নো-**: **টমে কেতিয়াও এনেকুৱা কাম নকৰিলেহেঁতেন।** (Tom would've never done such a thing.), **বেলি অবিহনে আমি পৃথিৱীত জীয়াই থাকিব নোৱাৰিলোঁহেঁতেন।** (Without the sun, we couldn't live on the earth.)."
   ],
   "ex": [
    [
     "মই তোমাৰ জেগাত হ’লে কিনিলোঁহেঁতেন।",
     "moi tumar zegat hole kinilühẽten. — If I were you, I'd buy it."
    ],
    [
     "তুমি সোনকালে আহিলে মোক দেখা পালাহেঁতেন।",
     "tumi xonkale ahile muk dekha palahẽten. — You would have seen me if you'd come earlier."
    ],
    [
     "সকলোৱে যদি মোৰ দৰে হ’লহেঁতেন তেন্তে পৃথিৱীখন ভাল ঠাই হ’লহেঁতেন।",
     "xokolüwe zodi mor dore holhẽten tente prithiwikhon bhal thai holhẽten. — If everyone were like me, the world would be a better place."
    ],
    [
     "মই যদি সাঁতুৰিব পাৰিলোঁহেঁতেন।",
     "moi zodi xãturibo parilühẽten. — I wish I could swim."
    ],
    [
     "টমে কেতিয়াও এনেকুৱা কাম নকৰিলেহেঁতেন।",
     "tome ketiyau enekuwa kam nokorilehẽten. — Tom would've never done such a thing."
    ],
    [
     "বেলি অবিহনে আমি পৃথিৱীত জীয়াই থাকিব নোৱাৰিলোঁহেঁতেন।",
     "beli obihone ami prithiwit ziyai thakibo nuwarilühẽten. — Without the sun, we couldn't live on the earth."
    ]
   ],
   "drills": [
    [
     "Say to a friend: If I were you, I'd buy it.",
     [
      "মই তোমাৰ জেগাত হ’লে কিনিলোঁহেঁতেন।"
     ]
    ],
    [
     "Say in Assamese: I wish I could swim.",
     [
      "মই যদি সাঁতুৰিব পাৰিলোঁহেঁতেন।"
     ]
    ],
    [
     "Say to a friend: You would have seen me if you'd come earlier.",
     [
      "তুমি সোনকালে আহিলে মোক দেখা পালাহেঁতেন।"
     ]
    ],
    [
     "Say in Assamese: Tom would've never done such a thing.",
     [
      "টমে কেতিয়াও এনেকুৱা কাম নকৰিলেহেঁতেন।"
     ]
    ],
    [
     "Say in Assamese: Without the sun, we couldn't live on the earth.",
     [
      "বেলি অবিহনে আমি পৃথিৱীত জীয়াই থাকিব নোৱাৰিলোঁহেঁতেন।"
     ]
    ],
    [
     "Say in Assamese: It could get worse.",
     [
      "ইয়াতকৈও বেয়া হ’লহেঁতেন।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "If only",
   "lines": [
    [
     "A",
     "এই গাড়ীখন কেনেকুৱা?",
     "ei garikhon kenekuwa? — What is this car like?"
    ],
    [
     "B",
     "মই তোমাৰ জেগাত হ’লে কিনিলোঁহেঁতেন।",
     "moi tumar zegat hole kinilühẽten. — If I were you, I'd buy it."
    ],
    [
     "A",
     "তুমি মোক সহায় কৰিবানে?",
     "tumi muk xohay koribane? — Will you help me?"
    ],
    [
     "B",
     "মইতো পাৰিলে সহায় কৰিলোঁহেঁতেন, কিন্তু মোৰ হাতত একো নাই।",
     "moito parile xohay korilühẽten, kintu mor hatot eku nai. — I'd help if I could, but it's beyond my reach."
    ],
    [
     "A",
     "তুমি যদি মোক সেয়া আৰু সোনকালে ক’লাহেঁতেন।",
     "tumi zodi muk xeya aru xonkale kolahẽten. — I wish you'd told me that sooner."
    ],
    [
     "B",
     "ইয়াতকৈও বেয়া হ’লহেঁতেন।",
     "iyatkoiu beya holhẽten. — It could get worse."
    ],
    [
     "A",
     "মই তোমাৰ ঠাইত থাকিলে ময়ো তাকেই কৰিলোঁহেঁতেন।",
     "moi tumar thaiot thakile moyu takei korilühẽten. — If I were in your situation, I would do the same thing."
    ]
   ],
   "qs": [
    {
     "q": "What would B do in A's place?",
     "a": [
      "Buy the car",
      "buy it"
     ]
    },
    {
     "q": "Why can't B help?",
     "a": [
      "It's beyond B's reach",
      "B has nothing in hand",
      "nothing in his hands"
     ]
    }
   ]
  },
  "text": {
   "title": "যদি …",
   "kind": "Opinion",
   "paras": [
    [
     "সকলোৱে যদি মোৰ দৰে হ’লহেঁতেন তেন্তে পৃথিৱীখন ভাল ঠাই হ’লহেঁতেন। কিন্তু সকলো মানুহ একে নহয়।",
     "xokolüwe zodi mor dore holhẽten tente prithiwikhon bhal thai holhẽten. kintu xokolu manuh eke nohoy. — If everyone were like me, the world would be a better place. But not all people are the same."
    ],
    [
     "বেলি অবিহনে আমি পৃথিৱীত জীয়াই থাকিব নোৱাৰিলোঁহেঁতেন। বেলিটো নাথাকিলে একোৱেই জীয়াই থাকিব নোৱাৰিলেহেঁতেন।",
     "beli obihone ami prithiwit ziyai thakibo nuwarilühẽten. belito nathakile ekuwei ziyai thakibo nuwarilehẽten. — Without the sun, we couldn't live on the earth. If it were not for the sun, nothing could live."
    ],
    [
     "মই এতিয়া যি জানো সেয়া তেতিয়া জনা হ’লে মই ইমান কেৰেপ নকৰিলোঁহেঁতেন। ময়ো যদি স্পেইনীয় ভাষা ক’ব পাৰিলোঁহেঁতেন।",
     "moi etiya zi zanu xeya tetiya zona hole moi iman kerep nokorilühẽten. moyu zodi xpeiniyo bhaxa kobo parilühẽten. — If I had known then what I know now I wouldn't have bothered. I wish I spoke Spanish."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, what could not live without the sun?",
     "a": [
      "Nothing",
      "nothing could live",
      "we could not"
     ]
    },
    {
     "q": "What language does the writer wish to speak?",
     "a": [
      "Spanish"
     ]
    }
   ]
  }
 }
]);
