import { advBlock } from './_adv.js';

// Tigrinya B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TI = advBlock('ti', 24, [
 {
  "level": "A1",
  "title": "ድዩ? ዲኻ? Yes/no questions",
  "goal": "Ask and answer simple yes/no questions about things and people.",
  "can": [
   "Ask about a thing with … ድዩ? (ጠቓሚ ድዩ?)",
   "Ask a man about himself with … ዲኻ? (ርግጸኛ ዲኻ?)",
   "Make a polite request with ዶ (ደሓር'ዶ ክድውለልካ?)"
  ],
  "words": [
   [
    "ምስጢር",
    "secret",
    "n",
    "mistir"
   ],
   [
    "ጠቓሚ",
    "valuable, useful",
    "adj",
    "teqami"
   ],
   [
    "ድዩ",
    "is it? (question form of እዩ)",
    "particle",
    "diyu"
   ],
   [
    "ዲኻ",
    "are you? (to a man)",
    "particle",
    "dikha"
   ],
   [
    "ድዮም",
    "are they?",
    "particle",
    "diyom"
   ],
   [
    "ድያ",
    "is she? / is it? (feminine)",
    "particle",
    "diya"
   ],
   [
    "ዶ",
    "question particle (with verbs)",
    "particle",
    "do"
   ],
   [
    "ርግጸኛ",
    "sure, certain",
    "adj",
    "rigtsenya"
   ],
   [
    "ሓሶት",
    "lie, falsehood",
    "n",
    "hasot"
   ],
   [
    "ኣኻልብ",
    "dogs",
    "n",
    "akhalib"
   ],
   [
    "ናትካ",
    "your, yours (to a man)",
    "adj",
    "natka"
   ],
   [
    "ደሓር",
    "later",
    "adv",
    "dehar"
   ],
   [
    "ትግርኛ",
    "Tigrinya (language)",
    "n",
    "tigrinya"
   ]
  ],
  "grammar": {
   "title": "Yes/no questions with ድዩ, ዲኻ and ዶ",
   "summary": "Ask a yes/no question by putting a question word after what you ask about: ምስጢር ድዩ? (mistir diyu?) means \"Is that a secret?\"",
   "body": [
    "Tigrinya asks a yes/no question with a small question word placed after the thing being asked about; the word order of the sentence does not change. In statements \"it is\" is **እዩ**: ትምህርቲ ኣገዳሲ እዩ (\"Education is important\"). In a question it becomes **ድዩ**: **ጠቓሚ ድዩ?** (\"Is this valuable?\"), **ምስጢር ድዩ?** (\"Is that a secret?\").",
    "The question word agrees with the person asked about. To ask a man \"are you …?\" use **ዲኻ**: **ርግጸኛ ዲኻ?** (\"Are you sure?\"). It also follows a verb: **ትግርኛ ትዛረብ ዲኻ?** (\"Do you speak Tigrinya?\").",
    "For several things use **ድዮም**: **ናትካ ኣኻልብ ድዮም?** (\"Are those your dogs?\"). For a feminine subject use **ድያ**: እዛ ኣውቶቡስ ናብ መደብር ባቡር ትኸይድ **ድያ**? (\"Does this bus go to the train station?\"), where the bus is referred to with feminine እዛ.",
    "With verbs, especially in polite requests, the particle **ዶ** is attached to a word: **ደሓር'ዶ ክድውለልካ?** (\"May I call you later?\"), ኣደ፡ ክሕግዘኪ ይኽእል'**ዶ**? (\"May I help you, ma'am?\"). To answer no, say **ኣይፋል** (ኣቦይ ኣይፋል ኢሉ, \"My papa said no\"), or ኣይፈልጥን እየ (\"I don't know\")."
   ],
   "ex": [
    [
     "ምስጢር ድዩ?",
     "mistir diyu? — Is that a secret?"
    ],
    [
     "ርግጸኛ ዲኻ?",
     "rigtsenya dikha? — Are you sure?"
    ],
    [
     "ትግርኛ ትዛረብ ዲኻ?",
     "tigrinya tizareb dikha? — Do you speak Tigrinya?"
    ],
    [
     "ናትካ ኣኻልብ ድዮም?",
     "natka akhalib diyom? — Are those your dogs?"
    ],
    [
     "እዛ ኣውቶቡስ ናብ መደብር ባቡር ትኸይድ ድያ?",
     "iza awtobus nab medebir babur tikheyid diya? — Does this bus go to the train station?"
    ],
    [
     "ደሓር'ዶ ክድውለልካ?",
     "dehar'do kidiwlelka? — May I call you later?"
    ]
   ],
   "drills": [
    [
     "Ask in Tigrinya: Is that a secret?",
     [
      "ምስጢር ድዩ?"
     ]
    ],
    [
     "Ask a man: Are you sure?",
     [
      "ርግጸኛ ዲኻ?"
     ]
    ],
    [
     "Ask a man: Do you speak Tigrinya?",
     [
      "ትግርኛ ትዛረብ ዲኻ?"
     ]
    ],
    [
     "Ask a man: Are those your dogs?",
     [
      "ናትካ ኣኻልብ ድዮም?"
     ]
    ],
    [
     "Ask a man politely: May I call you later?",
     [
      "ደሓር'ዶ ክድውለልካ?"
     ]
    ],
    [
     "Ask in Tigrinya: Is this valuable?",
     [
      "ጠቓሚ ድዩ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ኣብ ዕዳጋ: is it worth it?",
   "lines": [
    [
     "A",
     "ኣደ፡ ክሕግዘኪ ይኽእል'ዶ?",
     "ade, kihigzeki yikh'il'do? — May I help you, ma'am?"
    ],
    [
     "B",
     "ጠቓሚ ድዩ?",
     "teqami diyu? — Is this valuable?"
    ],
    [
     "A",
     "ናይ ብሓቂ ጽቡቕ ዋጋ እዩ።",
     "nay bihaqi tsibuq waga iyu. — It really is a good price."
    ],
    [
     "B",
     "ርግጸኛ ዲኻ?",
     "rigtsenya dikha? — Are you sure?"
    ],
    [
     "A",
     "እዚ ሓሶት ኣይኮነን።",
     "izi hasot aykonen. — This is not a lie."
    ],
    [
     "B",
     "ደሓር'ዶ ክድውለልካ?",
     "dehar'do kidiwlelka? — May I call you later?"
    ]
   ],
   "qs": [
    {
     "q": "What does the customer ask about the item?",
     "a": [
      "Whether it is valuable",
      "If it is valuable"
     ]
    },
    {
     "q": "What does the customer want to do later?",
     "a": [
      "Call the seller",
      "Call him"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You meet a new neighbour at the market. Write five or six short yes/no questions you could ask him: whether he speaks Tigrinya, whether the dogs are his, whether something is valuable, whether he is sure, whether this bus goes to the station, and whether you may call him later.",
   "sub": "Each question ends with the right question word: ዲኻ for \"are you\", ድዩ for \"is it\", ድዮም for several things, ድያ for a feminine subject, and ዶ on a verb of request.",
   "use": [
    "ዲኻ",
    "ድዮም",
    "ርግጸኛ"
   ],
   "model": [
    "ትግርኛ ትዛረብ ዲኻ? ናትካ ኣኻልብ ድዮም? ጠቓሚ ድዩ? ርግጸኛ ዲኻ? እዛ ኣውቶቡስ ናብ መደብር ባቡር ትኸይድ ድያ? ደሓር'ዶ ክድውለልካ?",
    "Uses five different question markers correctly and keeps each verb before its question word."
   ]
  }
 },
 {
  "level": "A2",
  "title": "ሕጉስ ኣይኰንኩን: feelings and opinions",
  "goal": "Say how you feel and give a simple opinion, including that you don't think something is true or a good idea.",
  "can": [
   "Say \"I don't think …\" with ኣይመስለንን",
   "Ask a man what he thinks with … ይመስለካ?",
   "Say how you feel with ሕጉስ / ሕጉሳት and ኣይጐሃኹን"
  ],
  "words": [
   [
    "ሕጉስ",
    "happy (one man)",
    "adj",
    "higus"
   ],
   [
    "ሕጉሳት",
    "happy (several people)",
    "adj",
    "higusat"
   ],
   [
    "ኣይመስለንን",
    "I don't think so; I guess not",
    "phrase",
    "aymeslenin"
   ],
   [
    "ይመስለካ",
    "you (a man) think; it seems to you",
    "v",
    "yimesleka"
   ],
   [
    "ኣይጐሃኹን",
    "I'm not disappointed",
    "phrase",
    "ayguhakhun"
   ],
   [
    "ዘሐፍር",
    "embarrassing",
    "adj",
    "zehafir"
   ],
   [
    "ሂወት",
    "life",
    "n",
    "hiwet"
   ],
   [
    "ፍቕሪ",
    "love",
    "n",
    "fiqri"
   ],
   [
    "ይሓልፍ",
    "it passes",
    "v",
    "yihalif"
   ],
   [
    "ይተርፍ",
    "it remains",
    "v",
    "yiterif"
   ],
   [
    "ሓሳብ",
    "idea",
    "n",
    "hasab"
   ],
   [
    "ቀሊል",
    "easy, simple",
    "adj",
    "qelil"
   ],
   [
    "ሕማቕ",
    "bad",
    "adj",
    "himaq"
   ],
   [
    "ኣምጺኡ",
    "he has brought (up)",
    "v",
    "amtsi'u"
   ]
  ],
  "grammar": {
   "title": "Opinions and feelings: ኣይመስለንን and ሕጉስ",
   "summary": "Put ኣይመስለንን after a statement to say you don't think it: እዚ ሓቂ ኣይመስለንን። (izi haqi aymeslenin) means \"I don't think this is true.\"",
   "body": [
    "**ኣይመስለንን** on its own means \"I guess not / I don't think so\". Placed after a statement it means \"I don't think that …\": **እዚ ሓቂ ኣይመስለንን።** (\"I don't think this is true\"), **እዚ ጽቡቕ ሓሳብ ኣይመስለንን።** (\"I don't think this is a good idea\"). Notice the negative frame ኣይ…ን that you already know from ኣይፈልጥን.",
    "To ask a man for his opinion, end the question with **ይመስለካ**: **እንታይ ዝዀነ ይመስለካ?** (\"What do you think happened?\"). The ending **-ካ** is the same \"you\" (to a man) as in ናትካ (\"your\").",
    "An opinion can also be a plain negative statement: **ከምኡ ምግባር፡ ሕማቕ ሓሳብ ኣይኮነን።** (\"Doing that isn't a bad idea\"); **ኣብ ህይወት ኵሉ ነገር ቀሊል ኣይኰነን።** (\"Not everything in life is simple\").",
    "For feelings, **ሕጉስ** is \"happy\" for one man and **ሕጉሳት** for several people: **ኣብዚ ሕጉስ ኣይኰንኩን።** (\"I'm not happy here\"), **ክሳብ ናብዚ ከባቢ ዝመጽእ ሕጉሳት ኔርና።** (\"We were happy until you came around\"). One word can carry a whole feeling: **ኣይጐሃኹን።** (\"I'm not disappointed\")."
   ],
   "ex": [
    [
     "እዚ ሓቂ ኣይመስለንን።",
     "izi haqi aymeslenin. — I don't think this is true."
    ],
    [
     "እዚ ጽቡቕ ሓሳብ ኣይመስለንን።",
     "izi tsibuq hasab aymeslenin. — I don't think this is a good idea."
    ],
    [
     "እንታይ ዝዀነ ይመስለካ?",
     "intay zikhone yimesleka? — What do you think happened?"
    ],
    [
     "ኣብዚ ሕጉስ ኣይኰንኩን።",
     "abzi higus aykonkun. — I'm not happy here."
    ],
    [
     "ክሳብ ናብዚ ከባቢ ዝመጽእ ሕጉሳት ኔርና።",
     "kisab nabzi kebabi zimets'i higusat nerna. — We were happy until you came around."
    ]
   ],
   "drills": [
    [
     "Say: I don't think this is true.",
     [
      "እዚ ሓቂ ኣይመስለንን።"
     ]
    ],
    [
     "Ask a man: What do you think happened?",
     [
      "እንታይ ዝዀነ ይመስለካ?"
     ]
    ],
    [
     "Say (as a man): I'm not happy here.",
     [
      "ኣብዚ ሕጉስ ኣይኰንኩን።"
     ]
    ],
    [
     "Say: I'm not disappointed.",
     [
      "ኣይጐሃኹን።"
     ]
    ],
    [
     "Say: Doing that isn't a bad idea.",
     [
      "ከምኡ ምግባር፡ ሕማቕ ሓሳብ ኣይኮነን።"
     ]
    ],
    [
     "Tell a man: I don't think you'd enjoy doing that.",
     [
      "እትፈትዎ ኣይመስለንን።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ሓድሽ ሓሳብ: Dan's new idea",
   "lines": [
    [
     "A",
     "እንታይ ዝዀነ ይመስለካ?",
     "intay zikhone yimesleka? — What do you think happened?"
    ],
    [
     "B",
     "እንታይ ከም ዘጋጠመ ኣይፈልጥን እየ።",
     "intay kem zegateme ayfelitin iye. — I don't know what actually happened."
    ],
    [
     "A",
     "ዳን ሓድሽ ሓሳብ ኣምጺኡ።",
     "dan hadish hasab amtsi'u. — Dan came up with a new idea."
    ],
    [
     "B",
     "እዚ ጽቡቕ ሓሳብ ኣይመስለንን።",
     "izi tsibuq hasab aymeslenin. — I don't think this is a good idea."
    ],
    [
     "A",
     "ከምኡ ምግባር፡ ሕማቕ ሓሳብ ኣይኮነን።",
     "kem'u migbar, himaq hasab aykonen. — Doing that isn't a bad idea."
    ],
    [
     "B",
     "እትፈትዎ ኣይመስለንን።",
     "itfetwo aymeslenin. — I don't think you'd enjoy doing that."
    ]
   ],
   "qs": [
    {
     "q": "Who came up with a new idea?",
     "a": [
      "Dan"
     ]
    },
    {
     "q": "Does B think it is a good idea?",
     "a": [
      "No",
      "No, B doesn't think so"
     ]
    }
   ]
  },
  "text": {
   "title": "ሕጉስ ኣይኰንኩን: a hard time",
   "kind": "Letter",
   "paras": [
    [
     "ኣብዚ ሕጉስ ኣይኰንኩን። ኵነታት ኣየር፡ ብሓቂ ሕማቕ ኣሎ። ሎሚ ስራሕ ምርካብ ቀሊል ኣይኰነን።",
     "abzi higus aykonkun. kunetat ayer, bihaqi himaq allo. lomi sirah mirkab qelil aykonen. — I'm not happy here. The weather is really bad. It isn't easy to find a job now."
    ],
    [
     "ሂወት፡ ንዂሉ ሰብ ከቢድ እዩ። ኣብ ህይወት ኵሉ ነገር ቀሊል ኣይኰነን። ግን ኣይጐሃኹን።",
     "hiwet, nikulu seb kebid iyu. ab hiwet kulu neger qelil aykonen. gin ayguhakhun. — Life is hard for everybody. Not everything in life is simple. But I'm not disappointed."
    ],
    [
     "ሓኪም ክኸውን እደሊ እየ። ትምህርቲ ኣገዳሲ እዩ። ኩሉ ይሓልፍ፡ ፍቕሪ ይተርፍ።",
     "hakim kikhewin idelli iye. timhirti agedasi iyu. kulu yihalif, fiqri yiterif. — I want to become a doctor. Education is important. Everything passes; love remains."
    ]
   ],
   "qs": [
    {
     "q": "Give one reason why the writer is not happy.",
     "a": [
      "The weather is bad",
      "It is hard to find a job"
     ]
    },
    {
     "q": "What does the writer want to become?",
     "a": [
      "A doctor"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a friend (80–150 words) about how you feel where you live now. Say whether you are happy, mention the weather or work, give one opinion with ኣይመስለንን about an idea someone had, and end with a hopeful general thought.",
   "sub": "States a feeling with ሕጉስ, gives a reason, gives an opinion with ኣይመስለንን, and closes with a general line such as ኩሉ ይሓልፍ.",
   "use": [
    "ሕጉስ",
    "ኣይመስለንን",
    "ይሓልፍ"
   ],
   "model": [
    "ኣብዚ ሕጉስ ኣይኰንኩን። ኵነታት ኣየር፡ ብሓቂ ሕማቕ ኣሎ። ሎሚ ስራሕ ምርካብ ቀሊል ኣይኰነን። ዳን ሓድሽ ሓሳብ ኣምጺኡ። እዚ ጽቡቕ ሓሳብ ኣይመስለንን። ኩሉ ይሓልፍ፡ ፍቕሪ ይተርፍ።",
    "Moves from feeling to reasons to an opinion, and ends on a hopeful proverb-like line."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ከም … ተዛሪቡ: reporting speech and thought",
  "goal": "Report what someone said, announced, suspected or thought.",
  "can": [
   "Report a statement with ከም + relative verb + ተዛሪቡ",
   "Report an announcement or promise with ክ- … ምዃኑ / ምዃኖም",
   "Close a quotation with ኢሉ / ኢሎም and report your own thoughts with መሲሉኒ"
  ],
  "words": [
   [
    "ተዛሪቡ",
    "he said, he spoke",
    "v",
    "tezaribu"
   ],
   [
    "ኢሉ",
    "he said (after a quotation)",
    "v",
    "ilu"
   ],
   [
    "ኢሎም",
    "they said (after a quotation)",
    "v",
    "ilom"
   ],
   [
    "ምዃኑ",
    "that he/it is (will be)",
    "n",
    "mikhwanu"
   ],
   [
    "ምዃኖም",
    "that they are (will be)",
    "n",
    "mikhwanom"
   ],
   [
    "ኣዋጅ",
    "announcement, proclamation",
    "n",
    "awaj"
   ],
   [
    "ቀረጽ",
    "tax, duty",
    "n",
    "qerets"
   ],
   [
    "ተገሪመ",
    "I was surprised",
    "v",
    "tegerime"
   ],
   [
    "ሰማዕኩ",
    "I heard",
    "v",
    "sema'ku"
   ],
   [
    "እምነት",
    "belief, trust",
    "n",
    "imnet"
   ],
   [
    "ትርኢት",
    "view, sight",
    "n",
    "tir'it"
   ],
   [
    "መሲሉኒ",
    "it seemed to me; I thought",
    "v",
    "mesiluni"
   ],
   [
    "ጠርጢሮሙዋ",
    "they suspected her",
    "v",
    "tertiromuwa"
   ]
  ],
  "grammar": {
   "title": "Reported speech and thought",
   "summary": "Report what someone said with ከም + relative verb + ተዛሪቡ: እቲ ትርኢት ከም ዘሐጕሶ ተዛሪቡ። (iti tir'it kem zehagwiso tezaribu) means \"He said he enjoyed the view.\"",
   "body": [
    "To report what someone said, put the reported clause first, introduce its verb with **ከም** and a relative form (**ዝ-**), and finish with the verb of saying: **እቲ ትርኢት ከም ዘሐጕሶ ተዛሪቡ።** (\"He said he enjoyed the view\"). This follows Tigrinya's verb-final (SOV) order: the saying verb comes last.",
    "Announcements and promises are often reported with **ምዃን** (\"being\") plus a person ending: **ምዃኑ** (\"that he/it …\"), **ምዃኖም** (\"that they …\"). A future clause with **ክ-** goes in front: **እቲ መንግስቲ ቀረጽ ክውስኽ ምዃኑ ኣዋጅ ኣቕሪቡ።** (\"The government announced that taxes would be raised\"); **ክድውሉልካ ምዃኖም ሓቢሮሙኻ እዮም።** (\"They said they would call you\").",
    "The same pattern reports news you heard together with your reaction: **ካልን ናብ ጀርመን ክግዕዝ ምዃኑ ምስ ሰማዕኩ ኣመና ተገሪመ።** (\"I was very surprised to hear that Carl was moving to Germany\"). It also reports a belief: **ትሓሊ ምዃንካ እምነት ኣሎኒ።** (\"I believe you do care\").",
    "A direct quotation or a short reply is closed with **ኢሉ** (\"he said\") or **ኢሎም** (\"they said\"): **ኣቦይ ኣይፋል ኢሉ።** (\"My papa said no\"); **ፖሊስ፡ ንሳ ገይራቶ ኢሎም ጠርጢሮሙዋ ኣለዉ።** (\"The police suspect that she did it\"). For your own earlier thoughts use **መሲሉኒ ነይሩ**: **ዝመውት መሲሉኒ ነይሩ።** (\"I thought that I was dying\")."
   ],
   "ex": [
    [
     "እቲ ትርኢት ከም ዘሐጕሶ ተዛሪቡ።",
     "iti tir'it kem zehagwiso tezaribu. — He said he enjoyed the view."
    ],
    [
     "እቲ መንግስቲ ቀረጽ ክውስኽ ምዃኑ ኣዋጅ ኣቕሪቡ።",
     "iti mengisti qerets kiwsikh mikhwanu awaj aqribu. — The government announced that taxes would be raised."
    ],
    [
     "ክድውሉልካ ምዃኖም ሓቢሮሙኻ እዮም።",
     "kidiwlulka mikhwanom habiromukha iyom. — They said they would call you."
    ],
    [
     "ትሓሊ ምዃንካ እምነት ኣሎኒ።",
     "tihali mikhwanka imnet alloni. — I believe you do care."
    ],
    [
     "ኣቦይ ኣይፋል ኢሉ።",
     "aboy ayfal ilu. — My papa said no."
    ],
    [
     "ዝመውት መሲሉኒ ነይሩ።",
     "zimewit mesiluni neyru. — I thought that I was dying."
    ]
   ],
   "drills": [
    [
     "Report: He said he enjoyed the view.",
     [
      "እቲ ትርኢት ከም ዘሐጕሶ ተዛሪቡ።"
     ]
    ],
    [
     "Report: My papa said no.",
     [
      "ኣቦይ ኣይፋል ኢሉ።"
     ]
    ],
    [
     "Tell a man: They said they would call you.",
     [
      "ክድውሉልካ ምዃኖም ሓቢሮሙኻ እዮም።"
     ]
    ],
    [
     "Say: I thought that I was dying.",
     [
      "ዝመውት መሲሉኒ ነይሩ።"
     ]
    ],
    [
     "Tell a man: I believe you do care.",
     [
      "ትሓሊ ምዃንካ እምነት ኣሎኒ።"
     ]
    ],
    [
     "Report: The government announced that taxes would be raised.",
     [
      "እቲ መንግስቲ ቀረጽ ክውስኽ ምዃኑ ኣዋጅ ኣቕሪቡ።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ዜና: passing on the news",
   "lines": [
    [
     "A",
     "እቲ መንግስቲ ቀረጽ ክውስኽ ምዃኑ ኣዋጅ ኣቕሪቡ።",
     "iti mengisti qerets kiwsikh mikhwanu awaj aqribu. — The government has announced that taxes will be raised."
    ],
    [
     "B",
     "ርግጸኛ ዲኻ?",
     "rigtsenya dikha? — Are you sure?"
    ],
    [
     "A",
     "እዚ ሓሶት ኣይኮነን።",
     "izi hasot aykonen. — This is not a lie."
    ],
    [
     "B",
     "ካልን ናብ ጀርመን ክግዕዝ ምዃኑ ምስ ሰማዕኩ ኣመና ተገሪመ።",
     "kaln nab jermen kig'iz mikhwanu mis sema'ku amena tegerime. — I was very surprised to hear that Carl is moving to Germany."
    ],
    [
     "A",
     "ክድውሉልካ ምዃኖም ሓቢሮሙኻ እዮም።",
     "kidiwlulka mikhwanom habiromukha iyom. — They said they would call you."
    ],
    [
     "B",
     "እንታይ ከም ዘጋጠመ ኣይፈልጥን እየ።",
     "intay kem zegateme ayfelitin iye. — I don't know what actually happened."
    ]
   ],
   "qs": [
    {
     "q": "What did the government announce?",
     "a": [
      "That taxes will be raised",
      "A tax rise"
     ]
    },
    {
     "q": "Who is moving to Germany?",
     "a": [
      "Carl"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ወሲኹ ኣሎ: results and experiences",
  "goal": "Say what has happened and still matters now, how often you have done something, and since when.",
  "can": [
   "Describe a present result with a past verb + ኣሎ / ኣላ",
   "Say how often you have done something with ሳዕ",
   "Say \"since …\" with ካብ … ኣትሒዘ"
  ],
  "words": [
   [
    "ወሲኹ",
    "has increased, has gone up",
    "v",
    "wesikhu"
   ],
   [
    "ኣጋጢሙ",
    "has happened",
    "v",
    "agatimu"
   ],
   [
    "ተወሲዱ",
    "has been taken",
    "v",
    "tewesidu"
   ],
   [
    "ተዛዚሙ",
    "has ended",
    "v",
    "tezazimu"
   ],
   [
    "ኣትሒዘ",
    "since, from (lit. I having started)",
    "v",
    "atihize"
   ],
   [
    "ገይራ",
    "she has spent, she has done",
    "v",
    "geyra"
   ],
   [
    "ሳዕ",
    "time, occasion",
    "n",
    "sa'"
   ],
   [
    "ጥርዓናት",
    "complaints",
    "n",
    "tir'anat"
   ],
   [
    "ኣይደቀስኩን",
    "I haven't slept",
    "v",
    "aydeqeskun"
   ],
   [
    "ርእየያ",
    "I have seen her",
    "v",
    "ri'eyeya"
   ],
   [
    "ቀጻሊ",
    "continuous, constant",
    "adj",
    "qetsali"
   ],
   [
    "መጻሕፍተይ",
    "my books",
    "n",
    "metsahifteyy"
   ],
   [
    "ገረብ",
    "tree",
    "n",
    "gereb"
   ]
  ],
  "grammar": {
   "title": "Present results and experience: verb + ኣሎ",
   "summary": "A past verb followed by ኣሎ describes a result that still holds: ዋጋ ወሲኹ ኣሎ። (waga wesikhu allo) means \"The price has gone up.\"",
   "body": [
    "When something happened and its result is still true now, Tigrinya uses the past form of the verb followed by **ኣሎ** (\"is, there is\"): **ዋጋ ወሲኹ ኣሎ።** (\"The price has gone up\"), **ኣዝዩ ሕማቕ ነገር ኣጋጢሙ ኣሎ።** (\"Something horrible has happened\"), **ዓመት ድራጐን ተዛዚሙ ኣሎ።** (\"The year of the dragon has ended\").",
    "**ኣሎ** agrees with the subject; with a feminine subject it becomes **ኣላ**: **እዛ ገረብ፡ ሓምሳ ዓመት ገይራ ኣላ።** (\"This tree has been standing for fifty years\"). A verb with **ተ-** reports what has been done to something: **ክልተ ካብ መጻሕፍተይ ተወሲዱ ኣሎ።** (\"Two of my books have been taken\").",
    "To talk about experience, how often you have done something, use the past with **እየ** and a word like **ሳዕ** (\"time, occasion\"): **ከምኡ ብዙሕ ሳዕ ገይረ እየ።** (\"I've done that quite a bit\").",
    "\"Since …\" is **ካብ … ኣትሒዘ** or **ካብ … ጀሚሩ**: **ካብ ሰዓት 2፡30 ኣትሒዘ ኣይደቀስኩን።** (\"I've been up since 2:30\"); **ካብ ዝሓለፈ ሰሙን ጀሚሩ፡ ቀጻሊ ዋሕዚ ጥርዓናት ይቐርብ ኣሎ።** (\"Since last week there has been a constant stream of complaints\"). With **ኣይፈልጥን** at the end it means \"haven't … (at all)\": **ካብ ዝሓለፈ ወርሒ ኣትሒዘ ንካረን ርእየያ ኣይፈልጥን እየ።** (\"I haven't seen Karen since last month\")."
   ],
   "ex": [
    [
     "ዋጋ ወሲኹ ኣሎ።",
     "waga wesikhu allo. — The price has gone up."
    ],
    [
     "ዓመት ድራጐን ተዛዚሙ ኣሎ።",
     "'amet dragon tezazimu allo. — The year of the dragon has ended."
    ],
    [
     "እዛ ገረብ፡ ሓምሳ ዓመት ገይራ ኣላ።",
     "iza gereb, hamsa 'amet geyra alla. — This tree has been standing for fifty years."
    ],
    [
     "ክልተ ካብ መጻሕፍተይ ተወሲዱ ኣሎ።",
     "kilte kab metsahifteyy tewesidu allo. — Two of my books have been taken."
    ],
    [
     "ከምኡ ብዙሕ ሳዕ ገይረ እየ።",
     "kem'u bizuh sa' geyre iye. — I've done that quite a bit."
    ],
    [
     "ካብ ዝሓለፈ ወርሒ ኣትሒዘ ንካረን ርእየያ ኣይፈልጥን እየ።",
     "kab zihalefe werhi atihize nikaren ri'eyeya ayfelitin iye. — I haven't seen Karen since last month."
    ]
   ],
   "drills": [
    [
     "Say: The price has gone up.",
     [
      "ዋጋ ወሲኹ ኣሎ።"
     ]
    ],
    [
     "Say: Two of my books have been taken.",
     [
      "ክልተ ካብ መጻሕፍተይ ተወሲዱ ኣሎ።"
     ]
    ],
    [
     "Say: The year of the dragon has ended.",
     [
      "ዓመት ድራጐን ተዛዚሙ ኣሎ።"
     ]
    ],
    [
     "Say: I've done that quite a bit.",
     [
      "ከምኡ ብዙሕ ሳዕ ገይረ እየ።"
     ]
    ],
    [
     "Say: I've been up since 2:30.",
     [
      "ካብ ሰዓት 2፡30 ኣትሒዘ ኣይደቀስኩን።"
     ]
    ],
    [
     "Say: Something horrible has happened.",
     [
      "ኣዝዩ ሕማቕ ነገር ኣጋጢሙ ኣሎ።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ጥርዓን: a complaint",
   "lines": [
    [
     "A",
     "ኣዝዩ ሕማቕ ነገር ኣጋጢሙ ኣሎ።",
     "azyu himaq neger agatimu allo. — Something horrible has happened."
    ],
    [
     "B",
     "እንታይ ማለት እዩ?",
     "intay malet iyu? — What do you mean?"
    ],
    [
     "A",
     "ክልተ ካብ መጻሕፍተይ ተወሲዱ ኣሎ።",
     "kilte kab metsahifteyy tewesidu allo. — Two of my books have been taken."
    ],
    [
     "B",
     "ካብ ዝሓለፈ ሰሙን ጀሚሩ፡ ቀጻሊ ዋሕዚ ጥርዓናት ይቐርብ ኣሎ።",
     "kab zihalefe semun jemiru, qetsali wahzi tir'anat yiqerib allo. — Since last week there has been a constant stream of complaints."
    ],
    [
     "A",
     "ካብ ሰዓት 2፡30 ኣትሒዘ ኣይደቀስኩን።",
     "kab se'at 2:30 atihize aydeqeskun. — I've been up since 2:30."
    ],
    [
     "B",
     "ብኽብረትካ ቅሩብ ተጸበ።",
     "bikhibretka qirub tetsebe. — Please wait a minute."
    ]
   ],
   "qs": [
    {
     "q": "What has happened to A?",
     "a": [
      "Two of his books have been taken",
      "His books were taken"
     ]
    },
    {
     "q": "Since when have complaints been coming in?",
     "a": [
      "Since last week"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ድሕሪ, ቅድሚ, ምስ: telling events in order",
  "goal": "Narrate past events in sequence: what happened before, after and as soon as something else happened.",
  "can": [
   "Order events with ድሕሪ and ቅድሚ (+ noun) and ቅድሚኡ / ድሕሪኡ",
   "Link one event to the next with ምስ + verb",
   "Chain actions with ድማ and ካብኡ ንድሓር"
  ],
  "words": [
   [
    "ድራር",
    "dinner",
    "n",
    "dirar"
   ],
   [
    "ፍረታት",
    "fruits",
    "n",
    "firetat"
   ],
   [
    "በሊዕና",
    "we ate",
    "v",
    "beli'na"
   ],
   [
    "ቅድሚኡ",
    "before that",
    "adv",
    "qidmi'u"
   ],
   [
    "ድሕሪኡ",
    "after that",
    "adv",
    "dihri'u"
   ],
   [
    "ጀሚሩ",
    "he began, having begun",
    "v",
    "jemiru"
   ],
   [
    "ሓዲገ",
    "having left",
    "v",
    "hadige"
   ],
   [
    "ኣኼባ",
    "meeting",
    "n",
    "akheba"
   ],
   [
    "ድቃስ",
    "sleep",
    "n",
    "diqas"
   ],
   [
    "ምስወዳእኩ",
    "when I had finished",
    "v",
    "miswed'aku"
   ],
   [
    "ጣዕሞት",
    "dessert, sweet course",
    "n",
    "ta'mot"
   ],
   [
    "ለይቲ",
    "night",
    "n",
    "leyti"
   ],
   [
    "እዋን",
    "while, period of time",
    "n",
    "iwan"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Use ድሕሪ + noun for \"after\": ድሕሪ ድራር፡ ሓድሽ ፍረታት በሊዕና። (dihri dirar, hadish firetat beli'na) means \"After dinner we ate fresh fruit.\"",
   "body": [
    "**ድሕሪ** (\"after\") and **ቅድሚ** (\"before\") are prepositions, and Tigrinya puts prepositions before the noun: **ድሕሪ ድራር፡ ሓድሽ ፍረታት በሊዕና።** (\"After dinner we ate fresh fruit\"); **ድሕሪ እተወሰነ እዋን፡ ሃተውተው ክብል ጀሚሩ።** (\"After a short while, he began to talk nonsense\").",
    "With a negative verb, **ቅድሚ** + a time means \"not until\": **ቅድሚ 2:30 ነቲ ቦታ ሓዲገ ኣይከድኩን።** (\"I didn't leave the place until 2:30\"). With the ending **-ኡ**, **ቅድሚኡ** means \"before that\" and **ድሕሪኡ** \"after that\": **ቅድሚኡ ኣብ ዝነበረ ለይቲ ኣይደቀስኩን** (\"I hadn't slept the night before\").",
    "To tie one event to the next, put **ምስ** (\"when, as soon as\") in front of the verb: **ጣዕሞት በሊዔ ምስወዳእኩ፡ ብኡንብኡ ድቃስ መጺኡኒ።** (\"As soon as I had finished dessert, sleep came over me\"); **ሃሮልድ፡ በዓልቲ-ቤቱ ሓዲጋቶ ምስከደት መንቲሉ እዩ።** (\"After his wife left him, Harold went nuts\").",
    "Chains of actions are joined with linking verb forms and **ድማ** (\"and, also\"), and **ካብኡ ንድሓር** (\"then, after that\") opens the next step: **ክዳኑ ተኸዲኑ፡ ንጽሑፋት ትምህርቲ ድማ ኣብ ቦርሳኡ ብምእታው፡ በቲ ኣስካላ ወሪዱ።** (\"He got dressed, put his lecture notes into his briefcase and went down the stairs\"); **ካብኡ ንድሓር፣ ላካሃ ሲንግህ ንብሃጃንስ ብምድራፍ መሪሕነት ወሰደ።** (\"Then Lakkha Singh took the lead in singing the bhajans\")."
   ],
   "ex": [
    [
     "ድሕሪ ድራር፡ ሓድሽ ፍረታት በሊዕና።",
     "dihri dirar, hadish firetat beli'na. — After dinner we ate fresh fruit."
    ],
    [
     "ድሕሪ እተወሰነ እዋን፡ ሃተውተው ክብል ጀሚሩ።",
     "dihri itewesene iwan, hatewtew kibil jemiru. — After a short while, he began to talk nonsense."
    ],
    [
     "ቅድሚ 2:30 ነቲ ቦታ ሓዲገ ኣይከድኩን።",
     "qidmi 2:30 neti bota hadige aykedkun. — I didn't leave the place until 2:30."
    ],
    [
     "ሃሮልድ፡ በዓልቲ-ቤቱ ሓዲጋቶ ምስከደት መንቲሉ እዩ።",
     "harold, be'alti-betu hadigato miskedet mentilu iyu. — After his wife left him, Harold went nuts."
    ],
    [
     "ክዳኑ ተኸዲኑ፡ ንጽሑፋት ትምህርቲ ድማ ኣብ ቦርሳኡ ብምእታው፡ በቲ ኣስካላ ወሪዱ።",
     "kidanu tekhedinu, nitsihufat timhirti dima ab borsa'u bimi'taw, beti askala weridu. — He got dressed, put his lecture notes into his briefcase and went down the stairs."
    ],
    [
     "ካብኡ ንድሓር፣ ላካሃ ሲንግህ ንብሃጃንስ ብምድራፍ መሪሕነት ወሰደ።",
     "kab'u nidihar, lakkha singh nibhajans bimidraf merihnet wesede. — Then Lakkha Singh took the lead in singing the bhajans."
    ]
   ],
   "drills": [
    [
     "Say: After dinner we ate fresh fruit.",
     [
      "ድሕሪ ድራር፡ ሓድሽ ፍረታት በሊዕና።"
     ]
    ],
    [
     "Say: I didn't leave the place until 2:30.",
     [
      "ቅድሚ 2:30 ነቲ ቦታ ሓዲገ ኣይከድኩን።"
     ]
    ],
    [
     "Say: After a short while, he began to talk nonsense.",
     [
      "ድሕሪ እተወሰነ እዋን፡ ሃተውተው ክብል ጀሚሩ።"
     ]
    ],
    [
     "Say: Hit the ball after the bounce.",
     [
      "እታ ኩዑሶ ነጢራ ምስ መጸት ውቕዓያ።"
     ]
    ],
    [
     "Ask a man: When did you start studying English?",
     [
      "መዓስ ኢኻ እንግሊዘኛ ኽትምሃር ጀሚርካ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ነዊሕ መዓልቲ: a long day",
   "lines": [
    [
     "A",
     "እቲ ኣኼባ ኽንደይ ግዜ ወሲዱ?",
     "iti akheba khindey gizie wesidu? — How long did the meeting take?"
    ],
    [
     "B",
     "ቅድሚ 2:30 ነቲ ቦታ ሓዲገ ኣይከድኩን።",
     "qidmi 2:30 neti bota hadige aykedkun. — I didn't leave the place until 2:30."
    ],
    [
     "A",
     "ድሕሪኡ?",
     "dihri'u? — And after that?"
    ],
    [
     "B",
     "ድሕሪ እተወሰነ እዋን፡ ሃተውተው ክብል ጀሚሩ።",
     "dihri itewesene iwan, hatewtew kibil jemiru. — After a short while, he began to talk nonsense."
    ],
    [
     "A",
     "ኣዝዩ ዘሐፍር እዩ።",
     "azyu zehafir iyu. — That's so embarrassing."
    ],
    [
     "B",
     "ደኺመ ክኸውን ኣለኒ።",
     "dekhime kikhewin alleni. — I must be getting tired."
    ],
    [
     "A",
     "ንሎሚ ይትረፈና መስለኒ።",
     "nilomi yitrefena mesleni. — Perhaps we should call it a night."
    ]
   ],
   "qs": [
    {
     "q": "When did B leave the meeting place?",
     "a": [
      "Not until 2:30",
      "At 2:30"
     ]
    },
    {
     "q": "What does A suggest at the end?",
     "a": [
      "To call it a night",
      "To stop for today"
     ]
    }
   ]
  },
  "text": {
   "title": "ድቃስ ይጠልመኒ ነበረ: a sleepy day",
   "kind": "Story",
   "paras": [
    [
     "ቅድሚኡ ኣብ ዝነበረ ለይቲ ኣይደቀስኩን፣ ስለዚ ድማ ኣብ ኣኼባ ድቃስ ይጠልመኒ ነበረ። ቅድሚ 2:30 ነቲ ቦታ ሓዲገ ኣይከድኩን።",
     "qidmi'u ab zinebere leyti aydeqeskun, silezi dima ab akheba diqas yitelmeni nebere. qidmi 2:30 neti bota hadige aykedkun. — I had got no sleep the night before, so I kept dropping off during the meeting. I didn't leave the place until 2:30."
    ],
    [
     "ድሕሪ ድራር፡ ሓድሽ ፍረታት በሊዕና። ጣዕሞት በሊዔ ምስወዳእኩ፡ ብኡንብኡ ድቃስ መጺኡኒ።",
     "dihri dirar, hadish firetat beli'na. ta'mot beli'e miswed'aku, bu'unbu'u diqas metsi'uni. — After dinner we ate fresh fruit. As soon as I had finished dessert, sleep came over me at once."
    ],
    [
     "ከቢድ ግዜ ነይሩ እዩ። ሂወት ከምዚ እዩ።",
     "kebid gizie neyru iyu. hiwet kemzi iyu. — It was a hard time. Such is life."
    ]
   ],
   "qs": [
    {
     "q": "Why did the narrator keep dropping off in the meeting?",
     "a": [
      "He had not slept the night before",
      "No sleep the night before"
     ]
    },
    {
     "q": "What did they eat after dinner?",
     "a": [
      "Fresh fruit",
      "Fruit"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ሰሙን ሰሙን: habits, frequency and change",
  "goal": "Describe your habits, how often things happen, and how something is gradually changing.",
  "can": [
   "Describe habits with a present verb + እየ and ሰሙን ሰሙን, ሓሓሊፈ, በብእዋኑ",
   "Say always / not always / normally with ኩሉ ግዜ and ከም ልሙድ",
   "Describe gradual change with እና- … ከይዱ / ይኸይድ ኣሎ"
  ],
  "words": [
   [
    "ሰሙን ሰሙን",
    "every week",
    "phrase",
    "semun semun"
   ],
   [
    "ሓሓሊፈ",
    "sometimes, now and then (I)",
    "adv",
    "hahalife"
   ],
   [
    "መብዛሕቱ ግዜ",
    "often, most of the time",
    "phrase",
    "mebzahitu gizie"
   ],
   [
    "ኩሉ ግዜ",
    "always",
    "phrase",
    "kulu gizie"
   ],
   [
    "በብእዋኑ",
    "from time to time",
    "adv",
    "beb'iwanu"
   ],
   [
    "ከም ልሙድ",
    "normally, as a rule",
    "phrase",
    "kem limud"
   ],
   [
    "እበልዕ",
    "I eat",
    "v",
    "ibeli'"
   ],
   [
    "እሕምብስ",
    "I swim",
    "v",
    "ihimbis"
   ],
   [
    "ትበጽሓኒ",
    "she visits me",
    "v",
    "tibetsihani"
   ],
   [
    "እናኸፍአ",
    "getting worse",
    "v",
    "inakhef'e"
   ],
   [
    "እናወሰኸ",
    "increasing",
    "v",
    "inawesekh"
   ],
   [
    "ጥዑይ",
    "healthy",
    "adj",
    "t'uy"
   ],
   [
    "ውድድር",
    "competition",
    "n",
    "widdidir"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and gradual change",
   "summary": "Describe a habit with a present verb plus እየ and a frequency phrase: ሰሙን ሰሙን ዓሳ እበልዕ እየ። (semun semun 'asa ibeli' iye) means \"I eat fish every week.\"",
   "body": [
    "Habits use the present verb you know from ኣብ ኣስመራ እነብር, often closed with **እየ / እያ**: **ሰሙን ሰሙን ዓሳ እበልዕ እየ።** (\"I eat fish every week\"). Repeating the time word, **ሰሙን ሰሙን**, gives \"every week\".",
    "Frequency expressions often open the sentence: **መብዛሕቱ ግዜ፡ ብዛዕባ ዓርካ ትዛረብ እያ።** (\"She often speaks about her fiancé\"); **በብእዋኑ ትበጽሓኒ እያ።** (\"She visits me from time to time\"). **ሓሓሊፈ** (\"now and then\") carries the \"I\" ending -ፈ and stands before the verb: **ኣነ እውን ሓሓሊፈ እሕምብስ እየ።** (\"I sometimes swim, too\").",
    "**ኩሉ ግዜ** (\"always\") stands before what it describes: **ጥዑይ ውድድር ኩሉ ግዜ ጽቡቕ እዩ።** (\"Healthy competition is always good\"); with a negative it means \"not always\": **መኸተ ጉስጢ ኩሉ ግዜ ጎነጻዊ ስፖርት ኣይኮነን።** (\"Boxing is not always a rough sport\"). **ከም ልሙድ** means \"normally\": **ከም ልሙድ፡ ከምዚ ዓይነት ነገር ኣይገብርን እየ።** (\"I normally don't do things like this\").",
    "Gradual change is expressed with **እና-** on the verb (\"increasingly, while …ing\") followed by a verb of going: **ጥዕና ሃሪሰን እናኸፍአ ከይዱ።** (\"Harrison's health grew worse\"); **ገበን፡ ኣብ ብዙሓት ዓበይቲ ከተማታትና ብርግጽ እናወሰኸ ይኸይድ ኣሎ።** (\"Crime is certainly on the increase in many of our big cities\")."
   ],
   "ex": [
    [
     "ሰሙን ሰሙን ዓሳ እበልዕ እየ።",
     "semun semun 'asa ibeli' iye. — I eat fish every week."
    ],
    [
     "መብዛሕቱ ግዜ፡ ብዛዕባ ዓርካ ትዛረብ እያ።",
     "mebzahitu gizie, bezaba 'arka tizareb iya. — She often speaks about her fiancé."
    ],
    [
     "በብእዋኑ ትበጽሓኒ እያ።",
     "beb'iwanu tibetsihani iya. — She visits me from time to time."
    ],
    [
     "ጥዑይ ውድድር ኩሉ ግዜ ጽቡቕ እዩ።",
     "t'uy widdidir kulu gizie tsibuq iyu. — Healthy competition is always good."
    ],
    [
     "ጥዕና ሃሪሰን እናኸፍአ ከይዱ።",
     "t'ina harisen inakhef'e keyidu. — Harrison's health grew worse."
    ],
    [
     "ገበን፡ ኣብ ብዙሓት ዓበይቲ ከተማታትና ብርግጽ እናወሰኸ ይኸይድ ኣሎ።",
     "geben, ab bizuhat 'abeyti ketematatna birgits inawesekh yikheyid allo. — Crime is certainly on the increase in many of our big cities."
    ]
   ],
   "drills": [
    [
     "Say: I eat fish every week.",
     [
      "ሰሙን ሰሙን ዓሳ እበልዕ እየ።"
     ]
    ],
    [
     "Say: I sometimes swim, too.",
     [
      "ኣነ እውን ሓሓሊፈ እሕምብስ እየ።"
     ]
    ],
    [
     "Say: She visits me from time to time.",
     [
      "በብእዋኑ ትበጽሓኒ እያ።"
     ]
    ],
    [
     "Say: Healthy competition is always good.",
     [
      "ጥዑይ ውድድር ኩሉ ግዜ ጽቡቕ እዩ።"
     ]
    ],
    [
     "Say: Harrison's health grew worse.",
     [
      "ጥዕና ሃሪሰን እናኸፍአ ከይዱ።"
     ]
    ],
    [
     "Say: She often speaks about her fiancé.",
     [
      "መብዛሕቱ ግዜ፡ ብዛዕባ ዓርካ ትዛረብ እያ።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ጥዑይ ልምዲ: healthy habits",
   "lines": [
    [
     "A",
     "ሰሙን ሰሙን ዓሳ እበልዕ እየ።",
     "semun semun 'asa ibeli' iye. — I eat fish every week."
    ],
    [
     "B",
     "ካብ ስጋ ብዝያዳ ዓሳ ይፈቱ።",
     "kab siga bizyada 'asa yifetu. — I like fish more than meat."
    ],
    [
     "A",
     "ኣነ እውን ሓሓሊፈ እሕምብስ እየ።",
     "ane iwin hahalife ihimbis iye. — I sometimes swim, too."
    ],
    [
     "B",
     "ከም ልሙድ፡ ከምዚ ዓይነት ነገር ኣይገብርን እየ።",
     "kem limud, kemzi 'aynet neger aygebrin iye. — I normally don't do things like that."
    ],
    [
     "A",
     "ኣብዚ ኵሉ ሳዕ ገለ ዝግበር ነገር ኣሎ።",
     "abzi kulu sa' gele zigber neger allo. — There's always something to do here."
    ],
    [
     "B",
     "ጥዑይ ውድድር ኩሉ ግዜ ጽቡቕ እዩ።",
     "t'uy widdidir kulu gizie tsibuq iyu. — Healthy competition is always good."
    ]
   ],
   "qs": [
    {
     "q": "How often does A eat fish?",
     "a": [
      "Every week",
      "Weekly"
     ]
    },
    {
     "q": "What does B like more than meat?",
     "a": [
      "Fish"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80–150 words) about your routine: what you eat every week, what you do now and then, what you normally don't do, and one thing that is always true for you.",
   "sub": "Uses at least three frequency expressions (ሰሙን ሰሙን, ሓሓሊፈ, ኩሉ ግዜ, ከም ልሙድ) with present verbs closed by እየ, and gives one preference.",
   "use": [
    "ሰሙን ሰሙን",
    "ሓሓሊፈ",
    "ኩሉ ግዜ"
   ],
   "model": [
    "ሰሙን ሰሙን ዓሳ እበልዕ እየ። ካብ ስጋ ብዝያዳ ዓሳ ይፈቱ። ኣነ እውን ሓሓሊፈ እሕምብስ እየ። ከም ልሙድ፡ ከምዚ ዓይነት ነገር ኣይገብርን እየ። ጥዑይ ውድድር ኩሉ ግዜ ጽቡቕ እዩ።",
    "Combines four frequency expressions with habitual present verbs and adds a preference with ካብ … ብዝያዳ."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ተ-: passive and impersonal statements",
  "goal": "Report what was done, what is required and what is to be done without naming who does it.",
  "can": [
   "Report completed actions with the ተ- passive (ተፈጺሙ, ተኻዪዱ)",
   "State a passive result with … ኣሎ and a passive obligation with ክ- … ይግባእ",
   "State requirements impersonally with የድሊ / ኣየድልን"
  ],
  "words": [
   [
    "ተፈጺሙ",
    "was completed",
    "v",
    "tefetsimu"
   ],
   [
    "ተተሓሒዙ",
    "is attached, was attached",
    "v",
    "tetehahizu"
   ],
   [
    "ተኻዪዱ",
    "was held, took place",
    "v",
    "tekhayidu"
   ],
   [
    "ክምረጽ",
    "to be selected",
    "v",
    "kimmerets"
   ],
   [
    "ተወለድኩ",
    "I was born",
    "v",
    "teweledku"
   ],
   [
    "መርመራ",
    "testing, examination",
    "n",
    "mermera"
   ],
   [
    "ስልጠና",
    "training",
    "n",
    "siltena"
   ],
   [
    "ህያብ",
    "gift",
    "n",
    "hiyab"
   ],
   [
    "ማዕከን",
    "fund, store",
    "n",
    "ma'ken"
   ],
   [
    "ምፍናው",
    "farewell, sending off",
    "n",
    "mifnaw"
   ],
   [
    "ተባሂሉ",
    "having been said; for the purpose of",
    "v",
    "tebahilu"
   ],
   [
    "ደራሲ",
    "author",
    "n",
    "derasi"
   ],
   [
    "ቅዳሕ",
    "copy",
    "n",
    "qidah"
   ]
  ],
  "grammar": {
   "title": "The passive with ተ- and impersonal statements",
   "summary": "A verb with ተ- reports something that was done: እቲ ስራሕ ብሓድ መዓልቲ ተፈጺሙ። (iti sirah bihad me'alti tefetsimu) means \"The job was completed in one day.\"",
   "body": [
    "Many passive verbs begin with **ተ-**. The thing affected is the subject and no doer needs to be named: **እቲ ስራሕ ብሓድ መዓልቲ ተፈጺሙ።** (\"The job was completed in one day\"); **ንኽብሪ ኣቶ ስሚዝ ድማ ናይ ምፍናው በዓል ተኻዪዱ።** (\"A farewell party was held in honour of Mr Smith\").",
    "Add **ኣሎ** when the result is still in place: **ካርድ፡ ምስቲ ህያብ ተተሓሒዙ ኣሎ።** (\"A card was attached to the gift\"). The same ተ- form describes your own birth: **ኣብ ኣስመራ ተወለድኩ።** (\"I was born in Asmara\").",
    "After **ክ-**, a passive verb says what is to be done: **እቲ ፕረሲደንት ብብዝሒ ድምጺ ክምረጽ ይግባእ።** (\"The president shall be selected by majority vote\"). The means is marked with the prepositional clitic **ብ-** (\"by\"), in line with Tigrinya's prepositional case marking.",
    "Impersonal statements need no subject at all. **የድሊ** (\"is needed\") and its negative **ኣየድልን** state requirements: **ተወሳኺ መርመራ የድሊ እዩ።** (\"Further testing is required\"); **ነዚ ማሽን ንምንቅስቓስ፡ ፍሉይ ስልጠና ኣየድልን እዩ።** (\"No special training is needed to operate this machine\"). **ተባሂሉ** after a purpose phrase marks what something is set aside for: … መጽሓፍቲ ንምዕዳግ **ተባሂሉ** … (\"… in order to buy books\")."
   ],
   "ex": [
    [
     "እቲ ስራሕ ብሓድ መዓልቲ ተፈጺሙ።",
     "iti sirah bihad me'alti tefetsimu. — The job was completed in one day."
    ],
    [
     "ንኽብሪ ኣቶ ስሚዝ ድማ ናይ ምፍናው በዓል ተኻዪዱ።",
     "nikhibri ato smith dima nay mifnaw be'al tekhayidu. — A farewell party was held in honour of Mr Smith."
    ],
    [
     "ካርድ፡ ምስቲ ህያብ ተተሓሒዙ ኣሎ።",
     "kard, misti hiyab tetehahizu allo. — A card was attached to the gift."
    ],
    [
     "ኣብ ኣስመራ ተወለድኩ።",
     "ab asmera teweledku. — I was born in Asmara."
    ],
    [
     "እቲ ፕረሲደንት ብብዝሒ ድምጺ ክምረጽ ይግባእ።",
     "iti president bibizhi dimtsi kimmerets yigba'. — The president shall be selected by majority vote."
    ],
    [
     "ተወሳኺ መርመራ የድሊ እዩ።",
     "tewesakhi mermera yedli iyu. — Further testing is required."
    ]
   ],
   "drills": [
    [
     "Say: The job was completed in one day.",
     [
      "እቲ ስራሕ ብሓድ መዓልቲ ተፈጺሙ።"
     ]
    ],
    [
     "Say: A card was attached to the gift.",
     [
      "ካርድ፡ ምስቲ ህያብ ተተሓሒዙ ኣሎ።"
     ]
    ],
    [
     "Say: Further testing is required.",
     [
      "ተወሳኺ መርመራ የድሊ እዩ።"
     ]
    ],
    [
     "Say: I was born in Asmara.",
     [
      "ኣብ ኣስመራ ተወለድኩ።"
     ]
    ],
    [
     "Say: The president shall be selected by majority vote.",
     [
      "እቲ ፕረሲደንት ብብዝሒ ድምጺ ክምረጽ ይግባእ።"
     ]
    ],
    [
     "Say: No special training is needed to operate this machine.",
     [
      "ነዚ ማሽን ንምንቅስቓስ፡ ፍሉይ ስልጠና ኣየድልን እዩ።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ኣብ ቤት ጽሕፈት: at the office",
   "lines": [
    [
     "A",
     "እቲ ስራሕ ብሓድ መዓልቲ ተፈጺሙ።",
     "iti sirah bihad me'alti tefetsimu. — The job was completed in one day."
    ],
    [
     "B",
     "ርግጸኛ ዲኻ?",
     "rigtsenya dikha? — Are you sure?"
    ],
    [
     "A",
     "ተወሳኺ መርመራ የድሊ እዩ።",
     "tewesakhi mermera yedli iyu. — Further testing is required."
    ],
    [
     "B",
     "ነዚ ማሽን ንምንቅስቓስ፡ ፍሉይ ስልጠና ኣየድልን እዩ።",
     "nezi mashin nimintiqsaqas, filuy siltena ayedlin iyu. — No special training is needed to operate this machine."
    ],
    [
     "A",
     "እቲ ጸብጻብ ሰኑይ ከተቕርቦ ኣሎካ።",
     "iti tsebtsab senuy keteqribo alloka. — You have to turn in the report on Monday."
    ],
    [
     "B",
     "ክገብሮ እየ።",
     "kigebro iye. — I'll get to it."
    ],
    [
     "A",
     "ብኽብረትካ ብዛዕባኡ ከምዝፈልጥ ግበረኒ።",
     "bikhibretka bezaba'u kemzifelit giberenni. — Please let me know about it."
    ]
   ],
   "qs": [
    {
     "q": "How long did the job take?",
     "a": [
      "One day",
      "A day"
     ]
    },
    {
     "q": "When must the report be handed in?",
     "a": [
      "On Monday",
      "Monday"
     ]
    }
   ]
  },
  "text": {
   "title": "ናይ ምፍናው በዓል: a farewell",
   "kind": "Story",
   "paras": [
    [
     "ንኽብሪ ኣቶ ስሚዝ ድማ ናይ ምፍናው በዓል ተኻዪዱ። እቲ ደራሲ ቅዳሕ ናይታ ሓዳስ መጽሓፉ ኣቕሪቡለይ።",
     "nikhibri ato smith dima nay mifnaw be'al tekhayidu. iti derasi qidah nayta hadas metshafu aqribuley. — A farewell party was held in honour of Mr Smith. The author presented me with a copy of his latest book."
    ],
    [
     "ካርድ፡ ምስቲ ህያብ ተተሓሒዙ ኣሎ። እቲ መሸጢ ህያብ ኣብ ካልኣይ ደርቢ ይርከብ።",
     "kard, misti hiyab tetehahizu allo. iti meshets hiyab ab kal'ay derbi yirkeb. — A card was attached to the gift. The gift shop is on the second floor."
    ],
    [
     "እቲ ገንዘብ፡ ንቤት ንባብ ቤት ትምህርቲ ዝኸውን መጽሓፍቲ ንምዕዳግ ተባሂሉ ኣብ ፍሉይ ማዕከን ከምዝቕመጥ ተገይሩ።",
     "iti genzeb, nibet nibab bet timhirti zikhewin metshafti nim'idag tebahilu ab filuy ma'ken kemziqmet tegeyru. — The money was put into a special fund to buy books for the school library."
    ]
   ],
   "qs": [
    {
     "q": "What was held in honour of Mr Smith?",
     "a": [
      "A farewell party",
      "A farewell"
     ]
    },
    {
     "q": "What is the money for?",
     "a": [
      "To buy books for the school library",
      "Library books"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "እየ ዝፈቱ: emphasis and focus",
  "goal": "Put one part of a sentence in focus and frame a whole statement as certain, true or unfortunate.",
  "can": [
   "Focus a word with the copula + relative verb (እንግሊዘኛ ኣመና እየ ዝፈቱ)",
   "Frame a fact with … ርጉጽ እዩ / … ዘሕዝን እዩ",
   "Stress who acts by adding the pronoun (ኣነ ኽገብሮ እየ)"
  ],
  "words": [
   [
    "ርጉጽ",
    "certain",
    "adj",
    "riguts"
   ],
   [
    "ዘሕዝን",
    "unfortunate, saddening",
    "adj",
    "zehzin"
   ],
   [
    "ፓስፓርት",
    "passport",
    "n",
    "pasport"
   ],
   [
    "ብምጥፋኡ",
    "because he lost it",
    "v",
    "bimitfa'u"
   ],
   [
    "ኣመና",
    "most, very much",
    "adv",
    "amena"
   ],
   [
    "እትፈርሕ",
    "(that) she fears",
    "v",
    "itferih"
   ],
   [
    "እንገብሮ",
    "(that) we do it",
    "v",
    "ingebro"
   ],
   [
    "ዝሰተየት",
    "(that) she drank",
    "v",
    "zisteyet"
   ],
   [
    "ስምምዕ",
    "deal, agreement",
    "n",
    "simimi'"
   ],
   [
    "ወረቐት ልደት",
    "birth certificate",
    "n",
    "wereqet lidet"
   ],
   [
    "ከተቕርብ",
    "(that) you submit",
    "v",
    "keteqrib"
   ],
   [
    "ኽገብሮ",
    "I will do it (after ኣነ)",
    "v",
    "khigebro"
   ],
   [
    "እተመሓላለፈ",
    "(that) was transferred",
    "v",
    "itemehalalefe"
   ]
  ],
  "grammar": {
   "title": "Focus and cleft sentences",
   "summary": "Put the copula right after the focused word and make the verb relative: እንግሊዘኛ ኣመና እየ ዝፈቱ። (inglizenya amena iye zifetu) means \"English is what I like best.\"",
   "body": [
    "Normally the verb or copula comes last (SOV). To put one part in focus, Tigrinya places the copula **እየ / እያ / እዩ / ኢና** right after the focused part and turns the verb into a relative form (**ዝ- / እት- / እን-**): **እንግሊዘኛ ኣመና እየ ዝፈቱ።** (\"English is what I like best\"); **ንኸልቢ ኣዝያ እያ እትፈርሕ።** (\"She is very afraid of dogs\", with the stress on ኣዝያ, \"very\").",
    "Questions can be focused the same way: **ከመይ ጌርና ኢና እንገብሮ?** (\"How exactly do we do that?\"). Formal writing focuses whole time phrases: **ኣብቲ ግዜ እቲ ኸኣ እዩ መዓርግ ርእሰ ኸተማ ፋሽን ካብ ኮንስታንቲኖፓል ናብ ፓሪስ እተመሓላለፈ።** (\"It was at this time that the title of fashion capital passed from Constantinople to Paris\").",
    "\"It is certain that …\" puts the whole clause first, linked with **ከም** + relative verb, and the judgement last: **ሮዛ ሓንቲ ብኬሪ ነቢት ከም ዝሰተየት ርጉጽ እዩ።** (\"It is certain that Rosa had a glass of wine\"). A feeling about a fact works the same way, with the fact as a ብ- phrase: **ፓስፓርት ብምጥፋኡ ዘሕዝን እዩ።** (\"It was unfortunate that he lost his passport\").",
    "To stress who does something, add the subject pronoun even though the verb already shows the person: **ኣነ ኽገብሮ እየ።** (\"I'll arrange that\", stressing \"I\"), compared with plain **ክገብሮ እየ።** (\"I'll get to it\")."
   ],
   "ex": [
    [
     "እንግሊዘኛ ኣመና እየ ዝፈቱ።",
     "inglizenya amena iye zifetu. — English is what I like best."
    ],
    [
     "ንኸልቢ ኣዝያ እያ እትፈርሕ።",
     "nikhelbi azya iya itferih. — She is very afraid of dogs."
    ],
    [
     "ከመይ ጌርና ኢና እንገብሮ?",
     "kemey gerna ina ingebro? — How exactly do we do that?"
    ],
    [
     "ሮዛ ሓንቲ ብኬሪ ነቢት ከም ዝሰተየት ርጉጽ እዩ።",
     "roza hanti bikeri nebit kem zisteyet riguts iyu. — It is certain that Rosa had a glass of wine."
    ],
    [
     "ፓስፓርት ብምጥፋኡ ዘሕዝን እዩ።",
     "pasport bimitfa'u zehzin iyu. — It was unfortunate that he lost his passport."
    ],
    [
     "ኣብቲ ግዜ እቲ ኸኣ እዩ መዓርግ ርእሰ ኸተማ ፋሽን ካብ ኮንስታንቲኖፓል ናብ ፓሪስ እተመሓላለፈ።",
     "abti gizie iti khe'a iyu me'arig r'ise khetema fashin kab konstantinopal nab paris itemehalalefe. — It was at this time that the title of fashion capital passed from Constantinople to Paris."
    ]
   ],
   "drills": [
    [
     "Say, stressing \"most\": English is what I like best.",
     [
      "እንግሊዘኛ ኣመና እየ ዝፈቱ።"
     ]
    ],
    [
     "Say, stressing \"very\": She is very afraid of dogs.",
     [
      "ንኸልቢ ኣዝያ እያ እትፈርሕ።"
     ]
    ],
    [
     "Say: It was unfortunate that he lost his passport.",
     [
      "ፓስፓርት ብምጥፋኡ ዘሕዝን እዩ።"
     ]
    ],
    [
     "Say: It is certain that Rosa had a glass of wine.",
     [
      "ሮዛ ሓንቲ ብኬሪ ነቢት ከም ዝሰተየት ርጉጽ እዩ።"
     ]
    ],
    [
     "Say, stressing \"I\": I'll arrange that.",
     [
      "ኣነ ኽገብሮ እየ።"
     ]
    ],
    [
     "Ask, with focus on \"how\": How exactly do we do that?",
     [
      "ከመይ ጌርና ኢና እንገብሮ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ፓስፓርት: a lost passport",
   "lines": [
    [
     "A",
     "ፓስፓርት ብምጥፋኡ ዘሕዝን እዩ።",
     "pasport bimitfa'u zehzin iyu. — It's unfortunate that he lost his passport."
    ],
    [
     "B",
     "ኣብዚ እንታይ እዩ እቲ ስምምዕ?",
     "abzi intay iyu iti simimi'? — What's the deal here?"
    ],
    [
     "A",
     "ኣብ ወጻኢ ሃገር ኣሎ።",
     "ab wetsa'i hager allo. — He is abroad."
    ],
    [
     "B",
     "ከመይ ጌርና ኢና እንገብሮ?",
     "kemey gerna ina ingebro? — How exactly do we do this?"
    ],
    [
     "A",
     "ቅዳሕ ወረቐት ልደት ከተቕርብ ዘድሊ ክኸውን ይኽእል እዩ።",
     "qidah wereqet lidet keteqrib zedli kikhewin yikh'il iyu. — You might be required to submit a copy of a birth certificate."
    ],
    [
     "B",
     "ኣነ ኽገብሮ እየ።",
     "ane khigebro iye. — I'll arrange that."
    ]
   ],
   "qs": [
    {
     "q": "What has the friend lost?",
     "a": [
      "His passport",
      "A passport"
     ]
    },
    {
     "q": "What might have to be submitted?",
     "a": [
      "A copy of a birth certificate",
      "A birth certificate copy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has lost his passport while abroad. Write a short message (80–150 words) to another friend explaining the situation, what may be required, and who will take care of it. Use at least one sentence that frames a fact (… ዘሕዝን እዩ) and one that stresses who acts.",
   "sub": "Frames the problem with … ዘሕዝን እዩ, says where the friend is, names a requirement, stresses who will act with ኣነ … እየ, and ends with a request.",
   "use": [
    "ዘሕዝን",
    "ፓስፓርት",
    "ኽገብሮ"
   ],
   "model": [
    "ፓስፓርት ብምጥፋኡ ዘሕዝን እዩ። ኣብ ወጻኢ ሃገር ኣሎ። ቅዳሕ ወረቐት ልደት ከተቕርብ ዘድሊ ክኸውን ይኽእል እዩ። ኣነ ኽገብሮ እየ። ብኽብረትካ ብዛዕባኡ ከምዝፈልጥ ግበረኒ።",
    "Frames the bad news evaluatively, gives the requirement impersonally, and uses ኣነ to stress who takes responsibility."
   ]
  }
 }
]);
