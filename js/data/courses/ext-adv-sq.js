import { advBlock } from './_adv.js';

// Albanian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SQ = advBlock('sq', 25, [
 {
  "level": "A2",
  "title": "Hape dritaren: instructions and requests",
  "goal": "Give simple instructions and make polite requests with the imperative, adding të lutem, object pronouns and mos.",
  "can": [
   "Give an instruction with the bare imperative: Ulu!, Eja këtu., Dëgjo me kujdes.",
   "Soften a request with të lutem or ju lutem: Të lutem hape dritaren., Ju lutem vendosni maskën.",
   "Tell someone not to do something with mos and suggest a shared action with le të."
  ],
  "words": [
   [
    "ulu",
    "sit down",
    "v"
   ],
   [
    "eja",
    "come",
    "v"
   ],
   [
    "dëgjo",
    "listen",
    "v"
   ],
   [
    "me kujdes",
    "carefully",
    "adv"
   ],
   [
    "hape",
    "open it",
    "v"
   ],
   [
    "dritaren",
    "the window",
    "n"
   ],
   [
    "harroje",
    "forget it",
    "v"
   ],
   [
    "më telefono",
    "call me",
    "phrase"
   ],
   [
    "më jep",
    "give me",
    "phrase"
   ],
   [
    "mos u shqetëso",
    "don't worry",
    "phrase"
   ],
   [
    "vendosni",
    "put on, wear (to several people)",
    "v"
   ],
   [
    "maskën",
    "the mask",
    "n"
   ],
   [
    "të lutem",
    "please (to one person)",
    "phrase"
   ],
   [
    "tavolinën",
    "the table",
    "n"
   ]
  ],
  "grammar": {
   "title": "The imperative and polite requests",
   "summary": "The bare verb gives an instruction to one person: **Eja këtu.** means \"Come here.\"",
   "body": [
    "To tell one person what to do, Albanian uses a short imperative form of the verb with no subject pronoun: **Ulu!** (Sit down!), **Eja këtu.** (Come here.), **Dëgjo me kujdes.** (Listen carefully.). WALS lists Albanian as having a dedicated second-person singular imperative, and these examples show it.",
    "When the instruction has an object, the pronoun \"it\" is attached to the end of the imperative: **hape** is \"open it\", **laje** \"wash it\" and **harroje** \"forget it\", as in **Të lutem hape dritaren.** (Please open the window.). The pronoun **më** (me) goes in front of the verb instead: **Më telefono, të lutem.** (Call me, please.), **Të lutem, më jep një gotë ujë.** (Please give me a glass of water.)",
    "To one person, soften a request with **të lutem**. When you speak to several people, the imperative takes the plural ending **-ni** and the polite word is **ju lutem**: **Ju lutem vendosni maskën.** (Please wear a mask.). Compare singular **hape** with plural **vendosni**.",
    "To say \"don't\", put **mos** before the verb, which matches WALS: a normal imperative with a special negative. **Mos u shqetëso.** means \"Don't worry.\" To suggest doing something together, use **le të** with the \"we\" form of the verb: **Le të pastrojmë tavolinën.** (Let's clear the table.)"
   ],
   "ex": [
    [
     "Dëgjo me kujdes.",
     "Listen carefully."
    ],
    [
     "Të lutem hape dritaren.",
     "Please open the window."
    ],
    [
     "Më telefono, të lutem.",
     "Call me, please."
    ],
    [
     "Ju lutem vendosni maskën.",
     "Please wear a mask."
    ],
    [
     "Mos u shqetëso.",
     "Don't worry."
    ],
    [
     "Le të pastrojmë tavolinën.",
     "Let's clear the table."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: Sit down!",
     [
      "Ulu!"
     ]
    ],
    [
     "Say in Albanian to a friend: Please open the window.",
     [
      "Të lutem hape dritaren."
     ]
    ],
    [
     "Say in Albanian: Call me, please.",
     [
      "Më telefono, të lutem."
     ]
    ],
    [
     "Say in Albanian to a group: Please wear a mask.",
     [
      "Ju lutem vendosni maskën."
     ]
    ],
    [
     "Say in Albanian: Listen carefully.",
     [
      "Dëgjo me kujdes."
     ]
    ],
    [
     "Say in Albanian: Let's clear the table.",
     [
      "Le të pastrojmë tavolinën."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Helping at home",
   "lines": [
    [
     "A",
     "Mirëmëngjes, Tom. Eja këtu.",
     "Good morning, Tom. Come here."
    ],
    [
     "B",
     "Çfarë u bë?",
     "What happened?"
    ],
    [
     "A",
     "Të lutem hape dritaren.",
     "Please open the window."
    ],
    [
     "B",
     "Mirë. Diçka tjetër?",
     "OK. Anything else?"
    ],
    [
     "A",
     "Po. Le të pastrojmë tavolinën.",
     "Yes. Let's clear the table."
    ],
    [
     "B",
     "Të lutem, më jep një gotë ujë.",
     "Please give me a glass of water."
    ],
    [
     "A",
     "Sigurisht! Ulu!",
     "Of course! Sit down!"
    ],
    [
     "B",
     "Faleminderit!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask Tom to open?",
     "a": [
      "The window",
      "the window"
     ]
    },
    {
     "q": "What does Tom ask for?",
     "a": [
      "A glass of water",
      "water"
     ]
    }
   ]
  },
  "text": {
   "title": "A note on the table",
   "kind": "Letter",
   "paras": [
    [
     "Mirëmëngjes, Tom. Të lutem hape dritaren. Le të pastrojmë tavolinën.",
     "Good morning, Tom. Please open the window. Let's clear the table."
    ],
    [
     "Laje mollën para se ta hash. Nuk duhet të dalësh pas darkës.",
     "Wash the apple before you eat it. You must not go out after dinner."
    ],
    [
     "Më telefono, të lutem. Mos u shqetëso. Ditën e mirë!",
     "Call me, please. Don't worry. Have a nice day!"
    ]
   ],
   "qs": [
    {
     "q": "What should Tom do before eating the apple?",
     "a": [
      "Wash it",
      "wash the apple"
     ]
    },
    {
     "q": "When must Tom not go out?",
     "a": [
      "After dinner",
      "after dinner"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (80 to 150 words) for a friend who is staying in your home. Give at least four instructions, make one request with të lutem and tell your friend not to worry about something.",
   "sub": "A greeting, several imperatives such as hape, eja and më telefono, të lutem in at least one request, one sentence with mos and a friendly closing.",
   "use": [
    "të lutem",
    "dritaren",
    "më telefono"
   ],
   "model": [
    "Mirëmëngjes, Tom. Eja në shtëpi. Të lutem hape dritaren. Le të pastrojmë tavolinën. Më telefono, të lutem. Mos u shqetëso. Ditën e mirë!",
    "Each sentence is one clear instruction, softened with të lutem and closed with a reassurance."
   ]
  },
  "situations": [
   {
    "prompt": "You ask one acquaintance to open the window, softening the request.",
    "criteria": [
     "Adds the softener të lutem",
     "Uses the singular imperative hape"
    ],
    "model": [
     "Të lutem hape dritaren.",
     "Please open the window."
    ],
    "evidence": [
     "Të lutem hape dritaren.",
     "Please open the window."
    ]
   },
   {
    "prompt": "You ask a friend on the phone to call you back, politely.",
    "criteria": [
     "Uses the imperative with më in front",
     "Ends with të lutem"
    ],
    "model": [
     "Më telefono, të lutem.",
     "Call me, please."
    ],
    "evidence": [
     "Më telefono, të lutem.",
     "Call me, please."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Para se, pas, kur: putting events in order",
  "goal": "Narrate and plan events in sequence with kur, para se, pas, më parë, më pas and deri në.",
  "can": [
   "Link two past events with kur: Unë isha duke ecur kur pashë atë.",
   "Order actions with para se + subjunctive and pas + noun: Laje mollën para se ta hash., pas darkës.",
   "Use më parë, më pas and deri në to place events in time."
  ],
  "words": [
   [
    "para se",
    "before (followed by a verb)",
    "conj"
   ],
   [
    "pas",
    "after",
    "prep"
   ],
   [
    "darkës",
    "dinner (after pas)",
    "n"
   ],
   [
    "më parë",
    "before, earlier",
    "adv"
   ],
   [
    "më pas",
    "then, after that",
    "adv"
   ],
   [
    "deri në",
    "until",
    "prep"
   ],
   [
    "duke ecur",
    "walking",
    "phrase"
   ],
   [
    "pashë",
    "I saw",
    "v"
   ],
   [
    "erdhi",
    "came",
    "v"
   ],
   [
    "laje",
    "wash it",
    "v"
   ],
   [
    "mollën",
    "the apple",
    "n"
   ],
   [
    "dalësh",
    "(you) go out",
    "v"
   ],
   [
    "lexoje",
    "read it",
    "v"
   ],
   [
    "fëmijë",
    "child",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ordering events: kur, para se, pas and më pas",
   "summary": "**Para se** + subjunctive puts one action before another: **Laje mollën para se ta hash.** means \"Wash the apple before you eat it.\"",
   "body": [
    "**Kur** (when) links two past events. The background action can use **isha duke** + gerund, while the event that interrupts it uses the simple past: **Unë isha duke ecur kur pashë atë.** (I was walking when I saw her.). The same linking word gives **Tomi erdhi në Boston kur ishte fëmijë.** (Tom came to Boston when he was a child.)",
    "**Para se** (before) is followed by a subjunctive verb with **të**, which merges with the object pronoun into **ta**: **Laje mollën para se ta hash.** (Wash the apple before you eat it.). Without a pronoun the **të** stays: **para se të hante trungun** (before eating the trunk).",
    "**Pas** (after) can stand before a noun, which then takes a case ending: **pas darkës** (after dinner), as in **Nuk duhet të dalësh pas darkës.** (You must not go out after dinner.). **Deri në** marks the end point: **Çfarë duhet të bëj deri në orën tetë?** (What should I do until 8 o'clock?)",
    "**Më parë** means \"before, earlier\" and **më pas** means \"then, later\". A sequence of steps can be told with **pasi** (after) and **më pas**: **Pasi të mësoheni me formatimin dhe redaktimin në ueb, më pas mund të krijoni uebfaqen tuaj.** (After you become comfortable with formatting and editing on the web, then later you might create your own website.)"
   ],
   "ex": [
    [
     "Unë isha duke ecur kur pashë atë.",
     "I was walking when I saw her."
    ],
    [
     "Tomi erdhi në Boston kur ishte fëmijë.",
     "Tom came to Boston when he was a child."
    ],
    [
     "Laje mollën para se ta hash.",
     "Wash the apple before you eat it."
    ],
    [
     "Nuk duhet të dalësh pas darkës.",
     "You must not go out after dinner."
    ],
    [
     "Çfarë duhet të bëj deri në orën tetë?",
     "What should I do until 8 o'clock?"
    ],
    [
     "Pasi të mësoheni me formatimin dhe redaktimin në ueb, më pas mund të krijoni uebfaqen tuaj.",
     "After you become comfortable with formatting and editing on the web, then later you might create your own website."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: I was walking when I saw her.",
     [
      "Unë isha duke ecur kur pashë atë.",
      "Isha duke ecur kur pashë atë."
     ]
    ],
    [
     "Say in Albanian: Wash the apple before you eat it.",
     [
      "Laje mollën para se ta hash."
     ]
    ],
    [
     "Say in Albanian: Tom came to Boston when he was a child.",
     [
      "Tomi erdhi në Boston kur ishte fëmijë."
     ]
    ],
    [
     "Say in Albanian: You must not go out after dinner.",
     [
      "Nuk duhet të dalësh pas darkës."
     ]
    ],
    [
     "Say in Albanian: What should I do until 8 o'clock?",
     [
      "Çfarë duhet të bëj deri në orën tetë?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The evening plan",
   "lines": [
    [
     "A",
     "Çfarë duhet të bëj deri në orën tetë?",
     "What should I do until 8 o'clock?"
    ],
    [
     "B",
     "Lexoje këtë në mbrëmje. Më parë, le të pastrojmë tavolinën.",
     "Read this in the evening. Before that, let's clear the table."
    ],
    [
     "A",
     "Mund të dal pas darkës?",
     "Can I go out after dinner?"
    ],
    [
     "B",
     "Jo. Nuk duhet të dalësh pas darkës.",
     "No. You must not go out after dinner."
    ],
    [
     "A",
     "Mirë. Dhe kjo mollë?",
     "OK. And this apple?"
    ],
    [
     "B",
     "Laje mollën para se ta hash.",
     "Wash the apple before you eat it."
    ]
   ],
   "qs": [
    {
     "q": "Until what time is A asking about?",
     "a": [
      "8 o'clock",
      "eight"
     ]
    },
    {
     "q": "Can A go out after dinner?",
     "a": [
      "No",
      "no"
     ]
    },
    {
     "q": "What must A do before eating the apple?",
     "a": [
      "Wash it",
      "wash the apple"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tha që, u ankua se: reporting what people said",
  "goal": "Report statements, complaints and questions with tha që / se, u tha and question words.",
  "can": [
   "Report a statement with tha që or tha se: Tomi tha që ishte e vërtetë.",
   "Name the person told with a short pronoun: Ai u tha prindërve se i donte fort.",
   "Report a question with ku or se çfarë: Më trego ku ka shkuar Tomi."
  ],
  "words": [
   [
    "tha",
    "said (he or she)",
    "v"
   ],
   [
    "thanë",
    "they said",
    "v"
   ],
   [
    "u tha",
    "told them",
    "phrase"
   ],
   [
    "prindërve",
    "to the parents",
    "n"
   ],
   [
    "fort",
    "a lot, strongly",
    "adv"
   ],
   [
    "u ankua",
    "complained",
    "v"
   ],
   [
    "dhoma",
    "the room",
    "n"
   ],
   [
    "të etur",
    "thirsty",
    "adj"
   ],
   [
    "dinte",
    "knew",
    "v"
   ],
   [
    "skeptik",
    "skeptical",
    "adj"
   ],
   [
    "më trego",
    "tell me",
    "phrase"
   ],
   [
    "ka shkuar",
    "has gone",
    "v"
   ],
   [
    "fëmijët",
    "the children",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech and reported questions",
   "summary": "Report a statement with **tha që** or **tha se**: **Tomi tha që ishte e vërtetë.** means \"Tom said that it was true.\"",
   "body": [
    "To report what someone said, use a verb of saying followed by **që** or **se** (both mean \"that\" here) and the reported clause: **Tomi tha që ishte e vërtetë.** (Tom said that it was true.) and **Ai u ankua se dhoma ishte shumë e vogël.** (He complained that the room was too small.)",
    "The person who is told can appear as a short pronoun before the verb: in **Ai u tha prindërve se i donte fort.** (He told his parents that he loved them a lot.) the pronoun **u** (to them) stands before **tha** and is doubled by the noun **prindërve** (to the parents).",
    "Albanian does not force a change of tense inside the report. **Thanë që janë të etur.** (They said they're thirsty.) keeps the present **janë**, while **Tomi tha që ishte e vërtetë.** uses the past **ishte**, and **Tomi e dinte që isha skeptik.** (Tom knew I was skeptical.) uses the past **isha**.",
    "To report a question, use the question word itself, with no **që**: **Më trego ku ka shkuar Tomi.** (Tell me where Tom has gone.). The question word can also follow **se**: **Tomi nuk e di se çfarë do të bëjë.** (Tom doesn't know what he'll do.)"
   ],
   "ex": [
    [
     "Tomi tha që ishte e vërtetë.",
     "Tom said that it was true."
    ],
    [
     "Thanë që janë të etur.",
     "They said they're thirsty."
    ],
    [
     "Ai u tha prindërve se i donte fort.",
     "He told his parents that he loved them a lot."
    ],
    [
     "Ai u ankua se dhoma ishte shumë e vogël.",
     "He complained that the room was too small."
    ],
    [
     "Më trego ku ka shkuar Tomi.",
     "Tell me where Tom has gone."
    ],
    [
     "Tomi nuk e di se çfarë do të bëjë.",
     "Tom doesn't know what he'll do."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: Tom said that it was true.",
     [
      "Tomi tha që ishte e vërtetë.",
      "Tomi tha se ishte e vërtetë."
     ]
    ],
    [
     "Say in Albanian: They said they're thirsty.",
     [
      "Thanë që janë të etur.",
      "Thanë se janë të etur."
     ]
    ],
    [
     "Say in Albanian: He complained that the room was too small.",
     [
      "Ai u ankua se dhoma ishte shumë e vogël."
     ]
    ],
    [
     "Say in Albanian: Tell me where Tom has gone.",
     [
      "Më trego ku ka shkuar Tomi."
     ]
    ],
    [
     "Say in Albanian: Tom knew I was skeptical.",
     [
      "Tomi e dinte që isha skeptik."
     ]
    ],
    [
     "Say in Albanian: He told his parents that he loved them a lot.",
     [
      "Ai u tha prindërve se i donte fort."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "News from the hotel",
   "lines": [
    [
     "A",
     "Ndonjë e re?",
     "Anything new?"
    ],
    [
     "B",
     "Po. Tomi u ankua se dhoma ishte shumë e vogël.",
     "Yes. Tom complained that the room was too small."
    ],
    [
     "A",
     "Dhe fëmijët?",
     "And the children?"
    ],
    [
     "B",
     "Thanë që janë të etur.",
     "They said they're thirsty."
    ],
    [
     "A",
     "Më trego ku ka shkuar Tomi.",
     "Tell me where Tom has gone."
    ],
    [
     "B",
     "Problemi është që nuk e dimë se ku është Tomi.",
     "The problem is we don't know where Tom is."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom complain about?",
     "a": [
      "The room was too small",
      "the small room"
     ]
    },
    {
     "q": "What did the children say?",
     "a": [
      "They are thirsty",
      "that they're thirsty"
     ]
    },
    {
     "q": "Does B know where Tom is?",
     "a": [
      "No",
      "no"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (80 to 150 words) to a friend reporting what people told you on a trip: include one complaint, one statement someone made and one question nobody could answer.",
   "sub": "Reported statements with tha që or se, a complaint with u ankua se, a reported question with ku or se çfarë, and past or present verbs inside the reports.",
   "use": [
    "u ankua",
    "thanë",
    "dhoma"
   ],
   "model": [
    "Ndonjë e re? Tomi u ankua se dhoma ishte shumë e vogël. Fëmijët thanë që janë të etur. Tomi tha që ishte e vërtetë. Problemi është që nuk e dimë se ku është Tomi.",
    "The model reports a complaint, a statement and an open question, each with a different reporting verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Duhet të, nuk lejohesh: rules and advice",
  "goal": "Express obligation, prohibition, permission, need and advice with duhet të, nuk lejohesh and kam nevojë për.",
  "can": [
   "Say what someone must or should do with duhet të and nuk duhet të: Nuk duhet të humbasim shpresën.",
   "Say what is not allowed with nuk lejohesh / nuk të lejohet.",
   "Give advice with ndoshta duhet të and state a need with kam nevojë për."
  ],
  "words": [
   [
    "duhet të",
    "must, should",
    "phrase"
   ],
   [
    "nuk duhet",
    "must not, should not",
    "phrase"
   ],
   [
    "humbasim",
    "(we) lose",
    "v"
   ],
   [
    "shpresën",
    "hope",
    "n"
   ],
   [
    "ndalosh",
    "(you) stop, give up",
    "v"
   ],
   [
    "pijen",
    "drinking",
    "n"
   ],
   [
    "cigaren",
    "smoking",
    "n"
   ],
   [
    "lejohesh",
    "you are allowed",
    "v"
   ],
   [
    "nuk të lejohet",
    "you are not allowed",
    "phrase"
   ],
   [
    "frëngjisht",
    "French (language)",
    "n"
   ],
   [
    "tregosh",
    "(you) tell",
    "v"
   ],
   [
    "të vërtetën",
    "the truth",
    "n"
   ],
   [
    "kam nevojë për",
    "I need",
    "phrase"
   ],
   [
    "kompjutër",
    "computer",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation, permission and advice",
   "summary": "**Duhet të** + subjunctive gives obligation or advice: **Ti duhet të ndalosh pijen dhe cigaren.** means \"You should give up drinking and smoking.\"",
   "body": [
    "**Duhet** keeps the same form for every person in these examples; the person is shown on the verb after **të**: **Duhet të jesh e fortë.** (You need to be strong.), **Nuk duhet të humbasim shpresën.** (We shouldn't lose hope.), **Ti duhet të ndalosh pijen dhe cigaren.** (You should give up drinking and smoking.)",
    "Put **nuk** before **duhet** for \"must not\" or \"should not\": **Nuk duhet të dalësh pas darkës.** (You must not go out after dinner.). With **ndoshta** (maybe) the same structure becomes gentle advice: **Ndoshta duhet t'i tregosh asaj të vërtetën.** (Maybe you should tell her the truth.)",
    "For permission Albanian uses the verb **lejohet** (is allowed). It can agree with the person, **lejohesh** (you are allowed), or stay impersonal with the pronoun **të** (you): **Nuk lejohesh të flasësh frëngjisht këtu.** and **Nuk të lejohet të flasësh frëngjisht këtu.** both mean \"You're not allowed to speak French here.\"",
    "To say you need a thing, use **kam nevojë për** + noun: **Kam nevojë për një kompjutër të ri.** (I need a new computer.). For a duty that was not carried out, **duhet të** combines with a past form: **Duhet të kisha ngrënë mëngjes.** (I should've eaten breakfast.)"
   ],
   "ex": [
    [
     "Nuk duhet të humbasim shpresën.",
     "We shouldn't lose hope."
    ],
    [
     "Ti duhet të ndalosh pijen dhe cigaren.",
     "You should give up drinking and smoking."
    ],
    [
     "Ndoshta duhet t'i tregosh asaj të vërtetën.",
     "Maybe you should tell her the truth."
    ],
    [
     "Nuk lejohesh të flasësh frëngjisht këtu.",
     "You're not allowed to speak French here."
    ],
    [
     "Kam nevojë për një kompjutër të ri.",
     "I need a new computer."
    ],
    [
     "Duhet të kisha ngrënë mëngjes.",
     "I should've eaten breakfast."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: We shouldn't lose hope.",
     [
      "Nuk duhet të humbasim shpresën."
     ]
    ],
    [
     "Say in Albanian: You should give up drinking and smoking.",
     [
      "Ti duhet të ndalosh pijen dhe cigaren.",
      "Duhet të ndalosh pijen dhe cigaren."
     ]
    ],
    [
     "Say in Albanian: Maybe you should tell her the truth.",
     [
      "Ndoshta duhet t'i tregosh asaj të vërtetën."
     ]
    ],
    [
     "Say in Albanian, using lejohesh: You're not allowed to speak French here.",
     [
      "Nuk lejohesh të flasësh frëngjisht këtu."
     ]
    ],
    [
     "Say in Albanian: I need a new computer.",
     [
      "Kam nevojë për një kompjutër të ri."
     ]
    ],
    [
     "Say in Albanian: I should've eaten breakfast.",
     [
      "Duhet të kisha ngrënë mëngjes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend's advice",
   "lines": [
    [
     "A",
     "Pse je aq i shqetësuar?",
     "Why are you so concerned?"
    ],
    [
     "B",
     "Kam nevojë për një kompjutër të ri.",
     "I need a new computer."
    ],
    [
     "A",
     "Mos u shqetëso. Unë do të të ndihmoj.",
     "Don't worry. I will help you."
    ],
    [
     "B",
     "Faleminderit! Por Maria nuk e di.",
     "Thank you! But Maria doesn't know."
    ],
    [
     "A",
     "Ndoshta duhet t'i tregosh asaj të vërtetën.",
     "Maybe you should tell her the truth."
    ],
    [
     "B",
     "Po. Nuk duhet të humbasim shpresën.",
     "Yes. We shouldn't lose hope."
    ]
   ],
   "qs": [
    {
     "q": "What does B need?",
     "a": [
      "A new computer",
      "a computer"
     ]
    },
    {
     "q": "What does A advise B to do?",
     "a": [
      "Tell Maria the truth",
      "tell her the truth"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ke parë ... më parë? Experiences and results",
  "goal": "Talk about experiences and present results with the present perfect (kam + participle), më parë and ndonjëherë.",
  "can": [
   "Form the present perfect with kam, ke, ka, kemi + participle: Tomi ka punësuar një avokat.",
   "Ask and answer about experiences with më parë: Ke parë filma Disney më parë?",
   "Negate the perfect with nuk or s': S'kam fjetur."
  ],
  "words": [
   [
    "ka punësuar",
    "has hired",
    "v"
   ],
   [
    "avokat",
    "lawyer",
    "n"
   ],
   [
    "ka pasur",
    "there has been; has had",
    "v"
   ],
   [
    "ndryshim",
    "change",
    "n"
   ],
   [
    "planit",
    "of the plan",
    "n"
   ],
   [
    "ka ndryshuar",
    "has changed",
    "v"
   ],
   [
    "jetën",
    "life (as object)",
    "n"
   ],
   [
    "nuk kam qenë",
    "I have not been",
    "phrase"
   ],
   [
    "ke parë",
    "have you seen",
    "v"
   ],
   [
    "filma",
    "films",
    "n"
   ],
   [
    "s'kam fjetur",
    "I haven't slept",
    "phrase"
   ],
   [
    "kemi humbur",
    "we have lost",
    "v"
   ],
   [
    "ndonjëherë",
    "ever",
    "adv"
   ],
   [
    "që nga ajo kohë",
    "since then",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The present perfect: kam + participle",
   "summary": "**Kam** + participle reports an experience or a result: **Libri yt më ka ndryshuar jetën.** means \"Your book has changed my life.\"",
   "body": [
    "The present perfect is built from the present of **kam** (have) plus a participle that does not change: **Tomi ka punësuar një avokat.** (Tom has hired a lawyer.), **Nuk kemi humbur shumë.** (We haven't lost much.). Only the form of **kam** changes with the person: **kam**, **ke**, **ka**, **kemi**.",
    "Use it for results that matter now: **Libri yt më ka ndryshuar jetën.** (Your book has changed my life.). With no subject, **ka pasur** means \"there has been\": **Ka pasur një ndryshim të planit.** (There's been a change of plan.)",
    "Use it for experiences, often with **më parë** (before) or **ndonjëherë** (ever): **Ke parë filma Disney më parë?** (Have you watched Disney movies before?), **Nuk kam qenë këtu më parë.** (I have not been here before.), **E vetmja punë që ka pasur ndonjëherë Tomi është ajo që ka tani.** (The only job Tom has ever had is the one he has now.)",
    "Negate with **nuk** or its short form **s'** before **kam**: **S'kam fjetur.** (I haven't slept.). **Që nga ajo kohë** (since then) also goes with the perfect, and some verbs, such as **rritur** (grown), take **është** instead of **ka**: **Që nga ajo kohë, ekonomia e Kinës është rritur me 90 herë.** (Since then, China's economy has grown 90 times.)"
   ],
   "ex": [
    [
     "Tomi ka punësuar një avokat.",
     "Tom has hired a lawyer."
    ],
    [
     "Libri yt më ka ndryshuar jetën.",
     "Your book has changed my life."
    ],
    [
     "Ka pasur një ndryshim të planit.",
     "There's been a change of plan."
    ],
    [
     "Ke parë filma Disney më parë?",
     "Have you watched Disney movies before?"
    ],
    [
     "Nuk kam qenë këtu më parë.",
     "I have not been here before."
    ],
    [
     "E vetmja punë që ka pasur ndonjëherë Tomi është ajo që ka tani.",
     "The only job Tom has ever had is the one he has now."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: Tom has hired a lawyer.",
     [
      "Tomi ka punësuar një avokat."
     ]
    ],
    [
     "Say in Albanian: Your book has changed my life.",
     [
      "Libri yt më ka ndryshuar jetën."
     ]
    ],
    [
     "Say in Albanian: There's been a change of plan.",
     [
      "Ka pasur një ndryshim të planit."
     ]
    ],
    [
     "Say in Albanian: I have not been here before.",
     [
      "Nuk kam qenë këtu më parë."
     ]
    ],
    [
     "Say in Albanian: We haven't lost much.",
     [
      "Nuk kemi humbur shumë."
     ]
    ],
    [
     "Say in Albanian, with the short negative s': I haven't slept.",
     [
      "S'kam fjetur."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A change of plan",
   "lines": [
    [
     "A",
     "Ndonjë e re?",
     "Anything new?"
    ],
    [
     "B",
     "Po. Ka pasur një ndryshim të planit.",
     "Yes. There's been a change of plan."
    ],
    [
     "A",
     "Çfarë u bë?",
     "What happened?"
    ],
    [
     "B",
     "Tomi ka punësuar një avokat.",
     "Tom has hired a lawyer."
    ],
    [
     "A",
     "A ke fjetur?",
     "Have you slept?"
    ],
    [
     "B",
     "Jo, s'kam fjetur. Por nuk kemi humbur shumë.",
     "No, I haven't slept. But we haven't lost much."
    ]
   ],
   "qs": [
    {
     "q": "What has Tom done?",
     "a": [
      "He has hired a lawyer",
      "hired a lawyer"
     ]
    },
    {
     "q": "Has B slept?",
     "a": [
      "No",
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter from a new city",
   "kind": "Letter",
   "paras": [
    [
     "Mirëmëngjes, Tom. Nuk kam qenë këtu më parë. Më pëlqen ky qytet.",
     "Good morning, Tom. I have not been here before. I like this city."
    ],
    [
     "Ka pasur një ndryshim të planit, por nuk kemi humbur shumë. Jam ende mirë.",
     "There's been a change of plan, but we haven't lost much. I'm still good."
    ],
    [
     "Lexova librin tënd. Libri yt më ka ndryshuar jetën. Faleminderit!",
     "I read your book. Your book has changed my life. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Has the writer been in this city before?",
     "a": [
      "No",
      "no"
     ]
    },
    {
     "q": "What has Tom's book done?",
     "a": [
      "It has changed the writer's life",
      "changed their life"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Mund të ketë: guessing about the past",
  "goal": "Speculate and draw conclusions about past events with mund të ketë / kenë + participle, ka mundësi që, me shumë mundësi and pa dyshim.",
  "can": [
   "Say what may have happened with mund ta ketë përdorur and mund ta kenë bërë.",
   "Introduce a possibility with ka mundësi që + të kenë qenë.",
   "Grade certainty with me shumë mundësi and pa dyshim."
  ],
  "words": [
   [
    "mund ta ketë përdorur",
    "may have used it",
    "phrase"
   ],
   [
    "sqepin",
    "the beak",
    "n"
   ],
   [
    "gjethet",
    "the leaves",
    "n"
   ],
   [
    "trungun",
    "the trunk",
    "n"
   ],
   [
    "ka mundësi që",
    "it is possible that",
    "phrase"
   ],
   [
    "kometat",
    "the comets",
    "n"
   ],
   [
    "burim",
    "source",
    "n"
   ],
   [
    "me shumë mundësi",
    "most likely",
    "phrase"
   ],
   [
    "duke u fshehur",
    "hiding",
    "phrase"
   ],
   [
    "pa dyshim",
    "without doubt, certainly",
    "phrase"
   ],
   [
    "e pakuptim",
    "senseless",
    "adj"
   ],
   [
    "e drejtë",
    "fair, right",
    "adj"
   ],
   [
    "dhitë",
    "the goats",
    "n"
   ],
   [
    "zbutur",
    "tamed, domesticated",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Deduction about the past: mund të ketë",
   "summary": "**Mund** + **të ketë** + participle says something may have happened: **mund ta ketë përdorur sqepin** means \"could have used its beak\".",
   "body": [
    "To guess about a past event, combine **mund** (may, can) with the perfect subjunctive: **të** + **ketë** + participle. **Një triceratops mund ta ketë përdorur sqepin e tij të fuqishëm për heqjen e gjetheve para se të hante trungun.** (A Triceratops could have used its strong beak to strip off the leaves before eating the trunk.) Here **të** and the object pronoun **e** merge as **ta**.",
    "With a plural subject **ketë** becomes **kenë**. Of translation engines, a corpus sentence warns that care is needed **pasi mund ta kenë bërë këtë plotësisht gabim** (as they may have gotten it all wrong).",
    "**Ka mundësi që** (it is possible that) introduces the same verb form in a clause: **Ka mundësi që kometat të kenë qenë një burim i dërgimit të ujit në tokë...** (Comets may possibly have been a source of water delivery to the earth...).",
    "Set phrases grade your certainty: **me shumë mundësi** (most likely), as in **Tomi me shumë mundësi akoma është duke u fshehur.** (Tom is probably still hiding.), and **pa dyshim** (without doubt), as in **Kjo më dukej e pakuptim; pa dyshim që nuk ishte e drejtë.** (That didn't seem to make sense to me; it certainly wasn't fair.)",
    "A past process that is only probable can be reported with **janë** + participle after **me sa duket**: **Me sa duket, dhitë janë zbutur fillimisht rreth 10 000 vite më parë në malet Zagros të Iranit.** (Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran.)"
   ],
   "ex": [
    [
     "Një triceratops mund ta ketë përdorur sqepin e tij të fuqishëm për heqjen e gjetheve para se të hante trungun.",
     "A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ],
    [
     "Ka mundësi që kometat të kenë qenë një burim i dërgimit të ujit në tokë, bashkë me lëndët organike të cilat mund të krijojnë proteina e të ndihmojnë jetën.",
     "Comets may possibly have been a source of water delivery to the earth, along with organic matter that can form proteins and support life."
    ],
    [
     "Tomi me shumë mundësi akoma është duke u fshehur.",
     "Tom is probably still hiding."
    ],
    [
     "Kjo më dukej e pakuptim; pa dyshim që nuk ishte e drejtë.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "Me sa duket, dhitë janë zbutur fillimisht rreth 10 000 vite më parë në malet Zagros të Iranit.",
     "Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: Tom is probably still hiding.",
     [
      "Tomi me shumë mundësi akoma është duke u fshehur."
     ]
    ],
    [
     "Say in Albanian: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Kjo më dukej e pakuptim; pa dyshim që nuk ishte e drejtë."
     ]
    ],
    [
     "Fill the gap with the participle (a Triceratops may have used its beak): Një triceratops mund ta ketë ___ sqepin e tij të fuqishëm.",
     [
      "përdorur"
     ]
    ],
    [
     "Fill the gap with the plural perfect subjunctive of jam (comets may have been): Ka mundësi që kometat ___ një burim.",
     [
      "të kenë qenë"
     ]
    ],
    [
     "Fill the gap with the plural auxiliary (they may have gotten it all wrong): mund ta ___ bërë këtë plotësisht gabim.",
     [
      "kenë"
     ]
    ],
    [
     "Say in Albanian, with two words: without doubt",
     [
      "pa dyshim"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is Tom?",
   "lines": [
    [
     "A",
     "Ku është Tomi?",
     "Where is Tom?"
    ],
    [
     "B",
     "Nuk e di. Askush nuk erdhi.",
     "I don't know. Nobody came."
    ],
    [
     "A",
     "Tomi me shumë mundësi akoma është duke u fshehur.",
     "Tom is probably still hiding."
    ],
    [
     "B",
     "Pse? Çfarë u bë?",
     "Why? What happened?"
    ],
    [
     "A",
     "Ndoshta Tomi nuk do që ti të shqetësohesh.",
     "Maybe Tom doesn't want you to worry."
    ],
    [
     "B",
     "Kjo më dukej e pakuptim; pa dyshim që nuk ishte e drejtë.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ]
   ],
   "qs": [
    {
     "q": "What does A think Tom is doing?",
     "a": [
      "Still hiding",
      "hiding"
     ]
    },
    {
     "q": "How does B judge it?",
     "a": [
      "It wasn't fair",
      "not fair"
     ]
    }
   ]
  },
  "text": {
   "title": "Clues from the distant past",
   "kind": "Article",
   "paras": [
    [
     "Një triceratops mund ta ketë përdorur sqepin e tij të fuqishëm për heqjen e gjetheve para se të hante trungun. Me dhëmbët e tij, një triceratop mund të shtypte jo vetëm gjethet, por edhe degët e rrënjët shumë të forta.",
     "A Triceratops could have used its strong beak to strip off the leaves before eating the trunk. A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "Me sa duket, dhitë janë zbutur fillimisht rreth 10 000 vite më parë në malet Zagros të Iranit. Shkencëtarët kanë zbuluar forma toke të shpërndara në sipërfaqen e hënës të quajtura skarpate të prera që me sa duket janë shkaktuar nga tkurrja shumë e ngadaltë e hënës.",
     "Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran. Scientists have discovered landforms scattered across the moon's surface called lobate scarps that have apparently resulted from the moon's very slow shrinking."
    ],
    [
     "Ka mundësi që kometat të kenë qenë një burim i dërgimit të ujit në tokë, bashkë me lëndët organike të cilat mund të krijojnë proteina e të ndihmojnë jetën.",
     "Comets may possibly have been a source of water delivery to the earth, along with organic matter that can form proteins and support life."
    ]
   ],
   "qs": [
    {
     "q": "What might a Triceratops have used its beak for?",
     "a": [
      "To strip off leaves",
      "removing the leaves"
     ]
    },
    {
     "q": "Where were goats probably first domesticated?",
     "a": [
      "In the Zagros Mountains of Iran",
      "the Zagros Mountains"
     ]
    },
    {
     "q": "What may comets have brought to Earth?",
     "a": [
      "Water",
      "water and organic matter"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Si pasojë, për shkak të: cause and effect",
  "goal": "Link causes and effects across sentences with si pasojë, si rrjedhojë, për shkak të, kështu që and ka pasoja.",
  "can": [
   "Open a result sentence with si pasojë or insert si rrjedhojë: Ato janë të koduara dhe si rrjedhojë janë më të vështira për t’u përgjuar.",
   "Name a cause with për shkak të and join a cause to advice with kështu që.",
   "Describe consequences with ka pasoja të rënda."
  ],
  "words": [
   [
    "si pasojë",
    "as a result",
    "phrase"
   ],
   [
    "si rrjedhojë",
    "consequently, thus",
    "phrase"
   ],
   [
    "për shkak të",
    "because of",
    "phrase"
   ],
   [
    "kështu që",
    "so, therefore",
    "conj"
   ],
   [
    "pasoja",
    "consequences",
    "n"
   ],
   [
    "të rënda",
    "serious, heavy (plural)",
    "adj"
   ],
   [
    "zhdukur",
    "extinct, vanished",
    "adj"
   ],
   [
    "të rrezikuara",
    "endangered",
    "adj"
   ],
   [
    "të koduara",
    "encrypted",
    "adj"
   ],
   [
    "vëllimit",
    "the volume (after të)",
    "n"
   ],
   [
    "aromat",
    "the smells",
    "n"
   ],
   [
    "arinjtë",
    "the bears",
    "n"
   ],
   [
    "kampin",
    "the camp",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "**Si pasojë** opens a sentence that states a result: **Si pasojë, dy lloje peshqish janë zhdukur** means \"As a result, two fish species have become extinct\".",
   "body": [
    "To link a result to what came before, start the new sentence with **si pasojë** (as a result) and a comma: **Si pasojë, dy lloje peshqish janë zhdukur dhe dy të tjera janë të rrezikuara...** (As a result, two fish species have become extinct, and two others have become endangered.). It also follows a full stop in **...Si pasojë, ato ngushtojnë fushën e hulumtimit dhe e bëjnë shumë më të saktë.** (Therefore it narrows the research area and makes it much more exact.)",
    "**Si rrjedhojë** (consequently, thus) can sit inside a sentence after **dhe**: **Ato janë të koduara dhe si rrjedhojë janë më të vështira për t’u përgjuar.** (They are encrypted and thus harder to spy on.). **Kështu që** (so) joins a cause to an instruction: **...aromat tërheqin arinjtë dhe kafshët e tjera të egra, kështu që shmangni mbajtjen ose gatimin e ushqimeve me erë...** (odors attract bears and other wildlife, so avoid carrying or cooking odorous foods).",
    "To name the cause inside a sentence, use **për shkak të** (because of) before a noun phrase, as in **për shkak të vëllimit kaq të lartë të ujit** (because of the so high volume of water) and **për shkak të faktit që...** (due to the fact that...). Plain **sepse** (because) still introduces a whole clause: **Hëngra drekë rreth orës njëmbëdhjetë sepse kisha uri.**",
    "Nouns and verbs can carry the link too: **ka pasoja** (has consequences) in **Gjithashtu, dështimi për të arritur këtë ka pasoja të rënda: pakësim i rritjes, kequshqyerje dhe në fund, vdekje.** (Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death.), and **e ka shtyrë** (has prompted) in **Shpërthimi e ka shtyrë qeverinë indiane të marrë masa...** (The outbreak has prompted the Indian government to undertake measures...)."
   ],
   "ex": [
    [
     "Si pasojë, dy lloje peshqish janë zhdukur dhe dy të tjera janë të rrezikuara, përfshi edhe peshkun topolak me gunga.",
     "As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub."
    ],
    [
     "Ato ofrojnë zakonisht një gjerësi brezi më të madhe dhe cilësi më të mirë shërbimi. Ato janë të koduara dhe si rrjedhojë janë më të vështira për t’u përgjuar.",
     "They normally offer higher bandwidth and better quality of service. They are encrypted and thus harder to spy on."
    ],
    [
     "Gjithashtu, dështimi për të arritur këtë ka pasoja të rënda: pakësim i rritjes, kequshqyerje dhe në fund, vdekje.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Nga ana tjetër, pamja aktuale e ujëvarës do të pengohet pikërisht për shkak të vëllimit kaq të lartë të ujit - nga gjithë ai ujë!",
     "On the other hand, it is precisely because the volume of water is so high that your view of the actual Falls will be obscured, by all that water!"
    ],
    [
     "Hëngra drekë rreth orës njëmbëdhjetë sepse kisha uri.",
     "I had lunch around eleven because I was hungry."
    ]
   ],
   "drills": [
    [
     "Say in Albanian: I had lunch around eleven because I was hungry.",
     [
      "Hëngra drekë rreth orës njëmbëdhjetë sepse kisha uri."
     ]
    ],
    [
     "Fill the gap with the two-word marker meaning 'as a result': ___, dy lloje peshqish janë zhdukur.",
     [
      "Si pasojë"
     ]
    ],
    [
     "Fill the gap with the two-word marker meaning 'consequently': Ato janë të koduara dhe ___ janë më të vështira për t’u përgjuar.",
     [
      "si rrjedhojë"
     ]
    ],
    [
     "Fill the gap with the three-word phrase meaning 'because of': pikërisht ___ vëllimit kaq të lartë të ujit",
     [
      "për shkak të"
     ]
    ],
    [
     "Fill the gap with the two-word link meaning 'so' before an instruction: aromat tërheqin arinjtë, ___ shmangni gatimin e ushqimeve me erë.",
     [
      "kështu që"
     ]
    ],
    [
     "Say in Albanian: serious consequences",
     [
      "pasoja të rënda"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the campsite",
   "lines": [
    [
     "A",
     "Le të pjekim gështenjat.",
     "Let's roast the chestnuts."
    ],
    [
     "B",
     "Mos! Aromat tërheqin arinjtë dhe kafshët e tjera të egra.",
     "Don't! Smells attract bears and other wild animals."
    ],
    [
     "A",
     "Çfarë duhet të bëj?",
     "What should I do?"
    ],
    [
     "B",
     "Shmangni gatimin e ushqimeve me erë dhe mbajeni të pastër kampin.",
     "Avoid cooking strong-smelling food and keep the camp clean."
    ],
    [
     "A",
     "Dhe nëse nuk e bëjmë?",
     "And if we don't do it?"
    ],
    [
     "B",
     "Kjo ka pasoja të rënda.",
     "That has serious consequences."
    ]
   ],
   "qs": [
    {
     "q": "What do smells attract?",
     "a": [
      "Bears and other wild animals",
      "bears"
     ]
    },
    {
     "q": "What does B say happens if they ignore the advice?",
     "a": [
      "It has serious consequences",
      "serious consequences"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80 to 150 words) for a travel guide to a national park, explaining at least two causes and what visitors should do as a result.",
   "sub": "Each cause clearly stated, results or advice linked with markers such as për shkak të, kështu që, si pasojë or si rrjedhojë, and one warning about consequences.",
   "use": [
    "për shkak të",
    "kështu që",
    "pasoja"
   ],
   "model": [
    "Nga ana tjetër, pamja aktuale e ujëvarës do të pengohet pikërisht për shkak të vëllimit kaq të lartë të ujit - nga gjithë ai ujë! Përveç kësaj, kini parasysh se aromat tërheqin arinjtë dhe kafshët e tjera të egra, kështu që shmangni mbajtjen ose gatimin e ushqimeve me erë dhe mbajeni të pastër kampin. Dështimi për të arritur këtë ka pasoja të rënda. Uji vendës i rubinetit është plotësisht i sigurt për t'u pirë, por uji me shishe gjendet me lehtësi nëse keni frikë.",
    "The model names a cause with për shkak të, turns a cause into advice with kështu që and warns about consequences with ka pasoja."
   ]
  }
 }
]);
