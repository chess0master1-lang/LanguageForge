import { advBlock } from './_adv.js';

// Lao B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LO_2 = advBlock('lo', 32, [
 {
  "level": "A1",
  "title": "ພໍ່ຂ້ອຍ, ເຮືອນເຈົ້າ: saying “my” and “your”",
  "goal": "Say whose something is by putting ຂ້ອຍ (my) or ເຈົ້າ (your) after the noun, and ask a person’s age.",
  "can": [
   "Say ພໍ່ຂ້ອຍ (my father) and ເຮືອນເຈົ້າ (your house) with the pronoun after the noun",
   "Ask ເຈົ້າອາຍຸຈັກປີ? and ພໍ່ເຈົ້າອາຍຸຈັກປີ? (how old are you / is your father)",
   "Deny with ບໍ່ແມ່ນ: ຄົນນັ້ນບໍ່ແມ່ນພໍ່ຂ້ອຍ"
  ],
  "words": [
   [
    "ອາຍຸ",
    "age",
    "n",
    "ayu"
   ],
   [
    "ຈັກ",
    "how many",
    "det",
    "chak"
   ],
   [
    "ປີ",
    "year",
    "n",
    "pī"
   ],
   [
    "ອາຈານ",
    "teacher, professor",
    "n",
    "ʼā chān"
   ],
   [
    "ຮັກ",
    "to love",
    "v",
    "hak"
   ],
   [
    "ຮູ້ຈັກ",
    "to know (a person), to meet",
    "v",
    "hū chak"
   ],
   [
    "ຍິນດີ",
    "glad, pleased",
    "adj",
    "nyin dī"
   ],
   [
    "ພໍ່ແມ່",
    "parents",
    "n",
    "phǭ mǣ"
   ],
   [
    "ໂຮງຮຽນ",
    "school",
    "n",
    "hōng hīan"
   ],
   [
    "ນັ້ນ",
    "that",
    "det",
    "nan"
   ],
   [
    "ຫຼານຊາຍ",
    "nephew",
    "n",
    "lan sai"
   ],
   [
    "ບໍ່ແມ່ນ",
    "is not",
    "phrase",
    "bo maen"
   ],
   [
    "ອະເມຣິກາ",
    "American (country name)",
    "n",
    "amerika"
   ],
   [
    "ເຈົ້າ",
    "you; your",
    "pron",
    "chao"
   ]
  ],
  "grammar": {
   "title": "My and your: the pronoun after the noun",
   "summary": "Lao puts the possessor after the thing owned: ເຮືອນເຈົ້າຢູ່ໃສ? (huean chao yu sai?) — Where is your house?",
   "body": [
    "To say whose something is, put the pronoun straight after the noun, with no word in between. **ເຮືອນເຈົ້າ** is “your house” and **ພໍ່ຂ້ອຍ** is “my father”. This is the order the WALS entry for Lao calls Noun-Genitive, and the corpus shows it in **ເຮືອນເຈົ້າຢູ່ໃສ?** (Where is your house?) and **ນີ້ແມ່ນຊື່ເຈົ້າບໍ?** (Is this your name?).",
    "The pronoun does not change its shape: **ຂ້ອຍ** is “I” in **ຂ້ອຍຊື່ທອມ** (My name is Tom) and “my” in **ພໍ່ຂ້ອຍ**; **ເຈົ້າ** is “you” in **ເຈົ້າຊື່ຫຍັງ?** (What’s your name?) and “your” in **ເຮືອນເຈົ້າ**. Position tells you which meaning is meant: before the verb it is the subject, after a noun it is the owner.",
    "The same pattern works for family and school: **ພໍ່ເຈົ້າອາຍຸຈັກປີ?** (How old is your father?), **ນັ້ນບໍ່ແມ່ນໂຮງຮຽນຂ້ອຍ.** (That is not my school.) and **ພໍ່ແມ່ຂ້ອຍເປັນຄົນອະເມຣິກາ.** (My parents are Americans.) The noun can be a compound such as **ພໍ່ແມ່** (parents) or **ໂຮງຮຽນ** (school); the pronoun still follows the whole noun.",
    "Ask someone’s age with **ອາຍຸຈັກປີ**, literally “age how-many years”: **ເຈົ້າອາຍຸຈັກປີ?** (How old are you?). The question words **ໃສ** (where), **ຫຍັງ** (what) and **ຈັກ** (how many) stay in the place the answer would take, as in **ເຮືອນເຈົ້າຢູ່ໃສ?**. To deny that something is so, use **ບໍ່ແມ່ນ**: **ຄົນນັ້ນບໍ່ແມ່ນພໍ່ຂ້ອຍ.** (That is not my father.)"
   ],
   "ex": [
    [
     "ເຮືອນເຈົ້າຢູ່ໃສ?",
     "huean chao yu sai? — Where is your house?"
    ],
    [
     "ນີ້ແມ່ນຊື່ເຈົ້າບໍ?",
     "ni maen sue chao bo? — Is this your name?"
    ],
    [
     "ພໍ່ເຈົ້າອາຍຸຈັກປີ?",
     "pho chao ayu chak pi? — How old is your father?"
    ],
    [
     "ຄົນນັ້ນບໍ່ແມ່ນພໍ່ຂ້ອຍ.",
     "khon nan bo maen pho khoi. — That is not my father."
    ],
    [
     "ນັ້ນບໍ່ແມ່ນໂຮງຮຽນຂ້ອຍ.",
     "nan bo maen hong hian khoi. — That is not my school."
    ],
    [
     "ພໍ່ແມ່ຂ້ອຍເປັນຄົນອະເມຣິກາ.",
     "pho mae khoi pen khon amerika. — My parents are Americans."
    ]
   ],
   "drills": [
    [
     "Say in Lao: Where is your house?",
     [
      "ເຮືອນເຈົ້າຢູ່ໃສ?"
     ]
    ],
    [
     "Say in Lao: Is this your name?",
     [
      "ນີ້ແມ່ນຊື່ເຈົ້າບໍ?"
     ]
    ],
    [
     "Say in Lao: How old is your father?",
     [
      "ພໍ່ເຈົ້າອາຍຸຈັກປີ?"
     ]
    ],
    [
     "Say in Lao: How old are you?",
     [
      "ເຈົ້າອາຍຸຈັກປີ?"
     ]
    ],
    [
     "Say in Lao: That is not my father.",
     [
      "ຄົນນັ້ນບໍ່ແມ່ນພໍ່ຂ້ອຍ.",
      "ຜູ້ນັ້ນບໍ່ແມ່ນພໍ່ຂ້ອຍ."
     ]
    ],
    [
     "Say in Lao: My parents are Americans.",
     [
      "ພໍ່ແມ່ຂ້ອຍເປັນຄົນອະເມຣິກາ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ຍິນດີທີ່ໄດ້ຮູ້ຈັກ: nice to meet you",
   "lines": [
    [
     "A",
     "ສະບາຍດີ! ເຈົ້າຊື່ຫຍັງ?",
     "sabaidi! chao sue nyang? — Hello! What’s your name?"
    ],
    [
     "B",
     "ຂ້ອຍຊື່ທອມ. ເຈົ້າເດ?",
     "khoi sue thom. chao de? — My name is Tom. And you?"
    ],
    [
     "A",
     "ຍິນດີທີ່ໄດ້ຮູ້ຈັກ.",
     "nyin di thi dai ru chak. — Nice to meet you."
    ],
    [
     "B",
     "ເຮືອນເຈົ້າຢູ່ໃສ?",
     "huean chao yu sai? — Where is your house?"
    ],
    [
     "A",
     "ເຮືອນຂ້ອຍຢູ່ວຽງຈັນ.",
     "huean khoi yu viang chan. — My house is in Vientiane."
    ],
    [
     "B",
     "ພໍ່ເຈົ້າອາຍຸຈັກປີ?",
     "pho chao ayu chak pi? — How old is your father?"
    ],
    [
     "A",
     "ຂໍໂທດ. ບໍ່ເຂົ້າໃຈ.",
     "kho thot. bo khao chai. — Excuse me. I don’t understand."
    ]
   ],
   "qs": [
    {
     "q": "What is B’s name?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Where is A’s house?",
     "a": [
      "in Vientiane",
      "Vientiane"
     ]
    },
    {
     "q": "Which question does A not understand?",
     "a": [
      "how old B’s father is",
      "the question about the father’s age"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You meet a new friend. Write four to six short sentences: tell your name, then ask your friend’s name, where their house is and how old their father is. Put ຂ້ອຍ or ເຈົ້າ after the noun to say “my” or “your”, and add one sentence with ບໍ່ແມ່ນ.",
   "sub": "Short questions with ໃສ, ຫຍັງ or ຈັກ at the end, the pronoun after each noun, and one ບໍ່ແມ່ນ sentence.",
   "use": [
    "ອາຍຸ",
    "ຈັກ",
    "ປີ"
   ],
   "model": [
    "ຂ້ອຍຊື່ທອມ. ເຈົ້າຊື່ຫຍັງ? ເຮືອນເຈົ້າຢູ່ໃສ? ພໍ່ເຈົ້າອາຍຸຈັກປີ? ຄົນນັ້ນບໍ່ແມ່ນພໍ່ຂ້ອຍ.",
    "Model: introduces the writer, asks three questions with the pronoun after the noun, and ends with a ບໍ່ແມ່ນ sentence."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Register: ເຈົ້າ and ທ່ານ — plain and respectful “you”",
  "goal": "Choose between plain ເຈົ້າ and respectful ທ່ານ, and open a polite request with ກະລຸນາ.",
  "can": [
   "Say “you” as ທ່ານ when speaking respectfully: ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ",
   "Ask the same question in two registers: ທ່ານອາຍຸເທົ່າໃດ? and ເຈົ້າອາຍຸເທົ່າໃດ?",
   "Open a polite request with ກະລຸນາ and use ທ່ານ before a name as a title"
  ],
  "words": [
   [
    "ທ່ານ",
    "you (respectful); sir, Mr",
    "pron",
    "thān"
   ],
   [
    "ສໍາລັບ",
    "for",
    "prep",
    "samlap"
   ],
   [
    "ເຮົາ",
    "we, I",
    "pron",
    "hao"
   ],
   [
    "ຍັງ",
    "still",
    "adv",
    "nyang"
   ],
   [
    "ຂ້າພະເຈົ້າ",
    "I (formal)",
    "pron",
    "kha pha chao"
   ],
   [
    "ເຄົາລົບ",
    "to respect",
    "v",
    "khao lop"
   ],
   [
    "ສຸພາບ",
    "polite, well-mannered",
    "adj",
    "su phāp"
   ],
   [
    "ເວົ້າກັບ",
    "to speak with",
    "phrase",
    "vao kap"
   ],
   [
    "ເຈົ້າໜ້າທີ່",
    "official, authorities",
    "n",
    "chao na thi"
   ],
   [
    "ມັກ",
    "to like",
    "v",
    "mak"
   ],
   [
    "ຖ້າຈິງ",
    "if that is true",
    "phrase",
    "tha ching"
   ]
  ],
  "grammar": {
   "title": "Register: plain ເຈົ້າ and respectful ທ່ານ",
   "summary": "Lao has a plain and a respectful word for “you”: ເຈົ້າອາຍຸເທົ່າໃດ? and ທ່ານອາຍຸເທົ່າໃດ? both ask “What is your age?”",
   "body": [
    "Lao has more than one word for “you”, and the choice is a register choice. The dictionary glosses **ເຈົ້າ** as “you” said to an equal or to a younger person, and **ທ່ານ** as “you; sir”, an address to a man especially when his name or title is mentioned. The dictionary pairs them in one question: **ເຈົ້າອາຍຸເທົ່າໃດ?** (plain) and **ທ່ານອາຍຸເທົ່າໃດ?** (respectful) both mean “What is your age?”",
    "The respectful word fills exactly the same slots as the plain one. After **ກັບ** (with) and **ສໍາລັບ** (for) the corpus has **ທ່ານ**: **ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ** (I still need to talk to you), **ເຮົາກໍາລັງເຮັດວຽກສໍາລັບທ່ານ** (We are working for you) and **ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ** (I know that this is important to you). It is also the subject: **ຖ້າຈິງ ທ່ານຈະເຮັດຫຍັງ?** (If that were true, what would you do?).",
    "ທ່ານ is also the title put before a person’s name, as in **ທ່ານ Hitoshi Saito** in the news sentence about the judoka and **ທ່ານ ສະຕິບ ຈອບສ໌** (Steve Jobs). That is the professional register: speaking to someone as ທ່ານ, or naming a public figure with ທ່ານ.",
    "A request is softened with **ກະລຸນາ** (please) in front of the verb: **ກະລຸນາອ່ານຈາກໜ້າ 50 ເຖິງໜ້າ 100 ໃນປື້ມຫົວນີ້.** (Please read from page 50 to page 100 in this book.) Plain friendly questions keep **ເຈົ້າ**, as in **ເຈົ້າເມື່ອຍບໍ່?** (Are you tired?). Native-speaker review of exactly where speakers draw the line between ເຈົ້າ and ທ່ານ is still pending."
   ],
   "ex": [
    [
     "ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ",
     "khoi nyang tong vao kap than — I still need to talk to you."
    ],
    [
     "ເຮົາກໍາລັງເຮັດວຽກສໍາລັບທ່ານ",
     "hao kamlang het viak samlap than — We are working for you."
    ],
    [
     "ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ",
     "khoi ru va ni samkhan samlap than — I know that this is important to you."
    ],
    [
     "ທ່ານອາຍຸເທົ່າໃດ?",
     "than ayu thao dai? — What is your age? (respectful)"
    ],
    [
     "ເຈົ້າອາຍຸເທົ່າໃດ?",
     "chao ayu thao dai? — What is your age? (plain)"
    ],
    [
     "ກະລຸນາອ່ານຈາກໜ້າ 50 ເຖິງໜ້າ 100 ໃນປື້ມຫົວນີ້.",
     "kaluna an chak na 50 thueng na 100 nai puem hua ni. — Please read from page 50 to page 100 in this book."
    ]
   ],
   "drills": [
    [
     "Say in Lao, respectfully: I still need to talk to you.",
     [
      "ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ"
     ]
    ],
    [
     "Say in Lao, respectfully: We are working for you.",
     [
      "ເຮົາກໍາລັງເຮັດວຽກສໍາລັບທ່ານ"
     ]
    ],
    [
     "Ask in Lao, respectfully (ທ່ານ): What is your age?",
     [
      "ທ່ານອາຍຸເທົ່າໃດ?"
     ]
    ],
    [
     "Ask in Lao, plainly (ເຈົ້າ): What is your age?",
     [
      "ເຈົ້າອາຍຸເທົ່າໃດ?"
     ]
    ],
    [
     "Say in Lao, respectfully: I know that this is important to you.",
     [
      "ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ"
     ]
    ],
    [
     "Ask in Lao, plainly: Are you tired?",
     [
      "ເຈົ້າເມື່ອຍບໍ່?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Teacher and student",
   "lines": [
    [
     "A",
     "ເຈົ້າຊື່ຫຍັງ?",
     "chao sue nyang? — What’s your name? (plain, to a student)"
    ],
    [
     "B",
     "ຂ້ອຍຊື່ທອມ. ທ່ານເດ?",
     "khoi sue thom. than de? — My name is Tom. And you? (respectful, to the teacher)"
    ],
    [
     "A",
     "ຍິນດີທີ່ໄດ້ຮູ້ຈັກ.",
     "nyin di thi dai ru chak. — Nice to meet you."
    ],
    [
     "B",
     "ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ",
     "khoi nyang tong vao kap than — I still need to talk to you."
    ],
    [
     "A",
     "ເຈົ້າເມື່ອຍບໍ່?",
     "chao mueai bo? — Are you tired?"
    ],
    [
     "B",
     "ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ",
     "khoi ru va ni samkhan samlap than — I know that this is important to you."
    ]
   ],
   "qs": [
    {
     "q": "Which word for “you” does the teacher use to the student?",
     "a": [
      "ເຈົ້າ",
      "chao",
      "the plain form"
     ]
    },
    {
     "q": "Which word for “you” does the student use to the teacher?",
     "a": [
      "ທ່ານ",
      "than",
      "the respectful form"
     ]
    },
    {
     "q": "What does the student still need to do?",
     "a": [
      "talk to the teacher",
      "speak with the teacher"
     ]
    }
   ]
  },
  "text": {
   "title": "ທ່ານ: speaking respectfully",
   "kind": "Letter",
   "paras": [
    [
     "ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ. ເຮົາກໍາລັງເຮັດວຽກສໍາລັບທ່ານ",
     "khoi nyang tong vao kap than. hao kamlang het viak samlap than — I still need to talk to you. We are working for you."
    ],
    [
     "ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ. ກະລຸນາອ່ານຈາກໜ້າ 50 ເຖິງໜ້າ 100 ໃນປື້ມຫົວນີ້.",
     "khoi ru va ni samkhan samlap than. kaluna an chak na 50 thueng na 100 nai puem hua ni. — I know that this is important to you. Please read from page 50 to page 100 in this book."
    ],
    [
     "ທ່ານອາຍຸເທົ່າໃດ? ເຈົ້າອາຍຸເທົ່າໃດ?",
     "than ayu thao dai? chao ayu thao dai? — What is your age? (respectful) What is your age? (plain)"
    ]
   ],
   "qs": [
    {
     "q": "Which word for “you” is used throughout the first two paragraphs?",
     "a": [
      "ທ່ານ",
      "than"
     ]
    },
    {
     "q": "What does the writer ask the reader to do?",
     "a": [
      "read pages 50 to 100",
      "read from page 50 to page 100"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences to a person you must address respectfully, for example an official or a teacher. Use ທ່ານ for “you” in every sentence, say that you still need to talk to them and that you know it matters to them, and finish with one polite request that begins with ກະລຸນາ.",
   "sub": "ທ່ານ used consistently instead of ເຈົ້າ, after ກັບ and ສໍາລັບ, and one request opened with ກະລຸນາ.",
   "use": [
    "ທ່ານ",
    "ສໍາລັບ",
    "ຍັງ"
   ],
   "model": [
    "ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ. ເຮົາກໍາລັງເຮັດວຽກສໍາລັບທ່ານ. ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ. ກະລຸນາອ່ານຈາກໜ້າ 50 ເຖິງໜ້າ 100 ໃນປື້ມຫົວນີ້.",
    "Model: ທ່ານ replaces ເຈົ້າ after ກັບ and ສໍາລັບ in each sentence, and the last sentence is a polite request with ກະລຸນາ."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a government office and ask an older official, whom you address respectfully, what his age is.",
    "criteria": [
     "Uses the respectful ທ່ານ",
     "Does not use ເຈົ້າ",
     "Asks about age"
    ],
    "model": [
     "ທ່ານອາຍຸເທົ່າໃດ?",
     "What is your age? (respectful)"
    ],
    "evidence": [
     "ທ່ານອາຍຸເທົ່າໃດ?",
     "What is your age? (respectful)"
    ]
   },
   {
    "prompt": "You ask a younger neighbour, who is your equal in standing, what his age is.",
    "criteria": [
     "Uses the plain ເຈົ້າ",
     "Does not use ທ່ານ",
     "Asks about age"
    ],
    "model": [
     "ເຈົ້າອາຍຸເທົ່າໃດ?",
     "What is your age? (plain)"
    ],
    "evidence": [
     "ເຈົ້າອາຍຸເທົ່າໃດ?",
     "What is your age? (plain)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Reporting in the news: ກ່າວວ່າ, ລາຍງານວ່າ, ຄາດຄະເນວ່າ",
  "goal": "Attribute a statement, a report or a forecast to a named source with a reporting verb followed by ວ່າ.",
  "can": [
   "Introduce what a source said with ກ່າວວ່າ: ຕຳຫຼວດກ່າວວ່າ …",
   "Report findings with ລາຍງານວ່າ and forecasts with ຄາດຄະເນວ່າ",
   "Use the passive ຖືກຄາດຄະເນວ່າ when the forecaster is not named"
  ],
  "words": [
   [
    "ກ່າວວ່າ",
    "said that",
    "phrase",
    "kao va"
   ],
   [
    "ລາຍງານວ່າ",
    "reported that",
    "phrase",
    "lai ngan va"
   ],
   [
    "ຄາດຄະເນວ່າ",
    "estimated, predicted that",
    "phrase",
    "khat kha ne va"
   ],
   [
    "ຖືກຄາດຄະເນວ່າ",
    "is estimated that",
    "phrase",
    "thuk khat kha ne va"
   ],
   [
    "ສຳນັກງານ",
    "office, agency",
    "n",
    "samnak ngan"
   ],
   [
    "ສົງໃສ",
    "to suspect",
    "v",
    "song sai"
   ],
   [
    "ໂຈມຕີ",
    "to attack; attack",
    "v",
    "chōm tī"
   ],
   [
    "ພາຍຸ",
    "storm",
    "n",
    "ph"
   ],
   [
    "ເຂດ",
    "area, region",
    "n",
    "khēt"
   ],
   [
    "ໄພຄຸກຄາມ",
    "threat",
    "n",
    "phai khukkham"
   ],
   [
    "ຜ່ານມາ",
    "past, recent",
    "adj",
    "phan ma"
   ],
   [
    "ເຄື່ອນ",
    "to move",
    "v",
    "khueon"
   ]
  ],
  "grammar": {
   "title": "News attribution: ກ່າວວ່າ, ລາຍງານວ່າ, ຄາດຄະເນວ່າ",
   "summary": "A news sentence names the source and a reporting verb, then ວ່າ opens the content: ຕຳຫຼວດກ່າວວ່າ … (Police said that …).",
   "body": [
    "Lao news reports follow a fixed frame: **source + reporting verb + ວ່າ + the reported content**, with no punctuation between them. In **ຕຳຫຼວດກ່າວວ່າພວກເຂົາສົງໃສວ່າເປັນກຸ່ມຫົວຮຸນແຮງ …** (Police said they suspect an alleged militant group …) the source is **ຕຳຫຼວດ**, the verb is **ກ່າວ** (say) and **ວ່າ** (that) opens what was said. You already know **ວ່າ** after ຄິດ, ຮູ້ and ບອກ; the news register uses more formal verbs.",
    "The verb tells the reader what kind of statement it is. **ກ່າວວ່າ** is a plain “said that”: **ສູນພາຍຸເຮີລິເຄນແຫ່ງຊາດ (NHC) ກ່າວວ່າ …** (The National Hurricane Center says that …). **ລາຍງານວ່າ** is “reported that”, used for an agency: **ສຳນັກງານອຸຕຸນິຍົມຂອງ ປະເທດ ໄອສ໌ແລນ ກໍໄດ້ລາຍງານວ່າບໍ່ມີ …** (The Icelandic Meteorological Office also reported no …), with **ກໍໄດ້** before the verb. **ຄາດຄະເນວ່າ** is “estimated / predicted that”: **ນັກວິທະຍາສາດ … ຄາດຄະເນວ່າພາຍຸ Danielle ຈະເພີ່ມຄວາມແຮງ …** (Scientists predict that Danielle will strengthen …).",
    "When the forecaster is not named, use the passive with **ຖືກ** before the verb: **ພາຍຸໄຕ້ຝຸ່ນດັ່ງກ່າວ ຖືກຄາດຄະເນວ່າ ຈະເຄື່ອນເຂົ້າສູ່ປະເທດຈີນ …** (The typhoon is estimated to be moving toward China …). Here the thing forecast comes first, ຖືກ marks the passive, and ວ່າ is followed by **ຈະ** (will) for the future event.",
    "The content after ວ່າ is an ordinary sentence with its own negation and tense markers, for example **ບໍ່ໄດ້ກໍ່ໃຫ້ເກີດໄພຄຸກຄາມ** (is not causing a threat). Together the frame tells the reader who said it and what kind of claim it is. Native-speaker review of the full set of reporting verbs is still pending."
   ],
   "ex": [
    [
     "ຕຳຫຼວດກ່າວວ່າພວກເຂົາສົງໃສວ່າເປັນກຸ່ມຫົວຮຸນແຮງ Daesh (ISIL) ເຊິ່ງເປັນທະຫານທີ່ຮັບຜິດຊອບໃນການໂຈມຕີດັ່ງກ່າວ.",
     "tamluat kao va phuak khao song sai va pen kum hua hun haeng Daesh (ISIL) soeng pen thahan thi hap phit sop nai kan chom ti dang kao. — Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "ສູນພາຍຸເຮີລິເຄນແຫ່ງຊາດ (NHC) ກ່າວວ່າໃນເວລານີ້ລົມພາຍຸ Jerry ບໍ່ໄດ້ກໍ່ໃຫ້ເກີດໄພຄຸກຄາມໃດໆຕໍ່ເຂດພື້ນດິນເທື່ອ.",
     "sun phayu hoelikhen haeng sat (NHC) kao va nai vela ni lom phayu Jerry bo dai ko hai koet phai khukkham dai dai to khet phuen din thua. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "ສຳນັກງານອຸຕຸນິຍົມຂອງ ປະເທດ ໄອສ໌ແລນ ກໍໄດ້ລາຍງານວ່າບໍ່ມີປະກົດການແຜ່ນດິນໄຫວເກີດຂຶ້ນໃນເຂດ ເຮັກລາ (Hekla) ໃນ 48 ຊົ່ວໂມງທີ່ຜ່ານມາ.",
     "samnak ngan utu niyom khong pathet ai laen ko dai lai ngan va bo mi pakot kan phaen din wai koet khuen nai khet hek la (Hekla) nai 48 sua mong thi phan ma. — The Icelandic Meteorological Office also reported no earthquake activity in the Hekla area in the past 48 hours."
    ],
    [
     "ພາຍຸໄຕ້ຝຸ່ນດັ່ງກ່າວ ຖືກຄາດຄະເນວ່າ ຈະເຄື່ອນເຂົ້າສູ່ປະເທດຈີນຢູ່ທີ່ສິບເອັດກິໂລແມັດຕໍ່ຊົ່ວໂມງ.",
     "phayu tai fun dang kao thuk khat kha ne va cha khueon khao su pathet chin yu thi sip et kilo met to sua mong. — The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "ນັກວິທະຍາສາດທີ່ສູນພະຍຸເຮີລິເຄນແຫ່ງຊາດຄາດຄະເນວ່າພາຍຸ Danielle ຈະເພີ່ມຄວາມແຮງໃຫ້ພາຍຸເຮີຣິເຄນພາຍໃນວັນພຸດ.",
     "nak withayasat thi sun phayu hoelikhen haeng sat khat kha ne va phayu Danielle cha phoem khuam haeng hai phayu hoelikhen phai nai van phut. — Scientists at the National Hurricane Center predict that Danielle will strengthen to a hurricane by Wednesday."
    ]
   ],
   "drills": [
    [
     "Open a news sentence in Lao: Police said that …",
     [
      "ຕຳຫຼວດກ່າວວ່າ"
     ]
    ],
    [
     "Open a news sentence in Lao: Officials estimate that …",
     [
      "ເຈົ້າໜ້າທີ່ຄາດຄະເນວ່າ"
     ]
    ],
    [
     "Say in Lao: The Icelandic Meteorological Office also reported that …",
     [
      "ສຳນັກງານອຸຕຸນິຍົມຂອງ ປະເທດ ໄອສ໌ແລນ ກໍໄດ້ລາຍງານວ່າ"
     ]
    ],
    [
     "Say in Lao, with the passive: The typhoon is estimated to be moving toward China.",
     [
      "ພາຍຸໄຕ້ຝຸ່ນດັ່ງກ່າວ ຖືກຄາດຄະເນວ່າ ຈະເຄື່ອນເຂົ້າສູ່ປະເທດຈີນ"
     ]
    ],
    [
     "Say in Lao: The National Hurricane Center (NHC) says that at this point …",
     [
      "ສູນພາຍຸເຮີລິເຄນແຫ່ງຊາດ (NHC) ກ່າວວ່າໃນເວລານີ້"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ຂ່າວ: the news",
   "lines": [
    [
     "A",
     "ມື້ນີ້ມີຂ່າວຫຍັງ?",
     "mue ni mi khao nyang? — What news is there today?"
    ],
    [
     "B",
     "ສູນພາຍຸເຮີລິເຄນແຫ່ງຊາດ (NHC) ກ່າວວ່າໃນເວລານີ້ລົມພາຍຸ Jerry ບໍ່ໄດ້ກໍ່ໃຫ້ເກີດໄພຄຸກຄາມໃດໆຕໍ່ເຂດພື້ນດິນເທື່ອ.",
     "sun phayu hoelikhen haeng sat (NHC) kao va nai vela ni lom phayu Jerry bo dai ko hai koet phai khukkham dai dai to khet phuen din thua. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "A",
     "ໃຜກ່າວວ່າ?",
     "phai kao va? — Who said so?"
    ],
    [
     "B",
     "ສູນພາຍຸເຮີລິເຄນແຫ່ງຊາດ.",
     "sun phayu hoelikhen haeng sat. — The National Hurricane Center."
    ],
    [
     "A",
     "ພາຍຸໄຕ້ຝຸ່ນດັ່ງກ່າວເດ?",
     "phayu tai fun dang kao de? — And that typhoon?"
    ],
    [
     "B",
     "ພາຍຸໄຕ້ຝຸ່ນດັ່ງກ່າວ ຖືກຄາດຄະເນວ່າ ຈະເຄື່ອນເຂົ້າສູ່ປະເທດຈີນຢູ່ທີ່ສິບເອັດກິໂລແມັດຕໍ່ຊົ່ວໂມງ.",
     "phayu tai fun dang kao thuk khat kha ne va cha khueon khao su pathet chin yu thi sip et kilo met to sua mong. — The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "A",
     "ຂອບໃຈ.",
     "khop chai. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Who is the source of the first report?",
     "a": [
      "the National Hurricane Center",
      "NHC"
     ]
    },
    {
     "q": "Which verb does B use to name the source’s statement?",
     "a": [
      "ກ່າວ",
      "kao",
      "said"
     ]
    },
    {
     "q": "Where is the typhoon estimated to move?",
     "a": [
      "toward China",
      "to China"
     ]
    }
   ]
  },
  "text": {
   "title": "ຂ່າວ: a short news item",
   "kind": "Article",
   "paras": [
    [
     "ຕຳຫຼວດກ່າວວ່າພວກເຂົາສົງໃສວ່າເປັນກຸ່ມຫົວຮຸນແຮງ Daesh (ISIL) ເຊິ່ງເປັນທະຫານທີ່ຮັບຜິດຊອບໃນການໂຈມຕີດັ່ງກ່າວ.",
     "tamluat kao va phuak khao song sai va pen kum hua hun haeng Daesh (ISIL) soeng pen thahan thi hap phit sop nai kan chom ti dang kao. — Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "ສຳນັກງານອຸຕຸນິຍົມຂອງ ປະເທດ ໄອສ໌ແລນ ກໍໄດ້ລາຍງານວ່າບໍ່ມີປະກົດການແຜ່ນດິນໄຫວເກີດຂຶ້ນໃນເຂດ ເຮັກລາ (Hekla) ໃນ 48 ຊົ່ວໂມງທີ່ຜ່ານມາ.",
     "samnak ngan utu niyom khong pathet ai laen ko dai lai ngan va bo mi pakot kan phaen din wai koet khuen nai khet hek la (Hekla) nai 48 sua mong thi phan ma. — The Icelandic Meteorological Office also reported no earthquake activity in the Hekla area in the past 48 hours."
    ],
    [
     "ພາຍຸໄຕ້ຝຸ່ນດັ່ງກ່າວ ຖືກຄາດຄະເນວ່າ ຈະເຄື່ອນເຂົ້າສູ່ປະເທດຈີນຢູ່ທີ່ສິບເອັດກິໂລແມັດຕໍ່ຊົ່ວໂມງ.",
     "phayu tai fun dang kao thuk khat kha ne va cha khueon khao su pathet chin yu thi sip et kilo met to sua mong. — The typhoon is estimated to be moving toward China at eleven kph."
    ]
   ],
   "qs": [
    {
     "q": "Which source is introduced with ກ່າວວ່າ?",
     "a": [
      "the police",
      "police"
     ]
    },
    {
     "q": "Which verb introduces the Icelandic office’s statement?",
     "a": [
      "ລາຍງານວ່າ",
      "reported"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style report of four to six sentences. Open each sentence with a named source and a reporting verb: use ກ່າວວ່າ for something a spokesperson or agency said, ລາຍງານວ່າ for an agency’s finding and ຄາດຄະເນວ່າ for a forecast. Keep the content neutral and put the source first in every sentence.",
   "sub": "Source first, then ກ່າວວ່າ, ລາຍງານວ່າ or ຄາດຄະເນວ່າ, then the content; at least three different reporting verbs.",
   "use": [
    "ກ່າວວ່າ",
    "ລາຍງານວ່າ",
    "ຄາດຄະເນວ່າ"
   ],
   "model": [
    "ສູນພາຍຸເຮີລິເຄນແຫ່ງຊາດ (NHC) ກ່າວວ່າໃນເວລານີ້ລົມພາຍຸ Jerry ບໍ່ໄດ້ກໍ່ໃຫ້ເກີດໄພຄຸກຄາມໃດໆຕໍ່ເຂດພື້ນດິນເທື່ອ. ສຳນັກງານອຸຕຸນິຍົມຂອງ ປະເທດ ໄອສ໌ແລນ ກໍໄດ້ລາຍງານວ່າບໍ່ມີປະກົດການແຜ່ນດິນໄຫວເກີດຂຶ້ນໃນເຂດ ເຮັກລາ (Hekla) ໃນ 48 ຊົ່ວໂມງທີ່ຜ່ານມາ. ນັກວິທະຍາສາດທີ່ສູນພະຍຸເຮີລິເຄນແຫ່ງຊາດຄາດຄະເນວ່າພາຍຸ Danielle ຈະເພີ່ມຄວາມແຮງໃຫ້ພາຍຸເຮີຣິເຄນພາຍໃນວັນພຸດ.",
    "Model: three reports, each opening with its source and a different reporting verb (ກ່າວວ່າ, ລາຍງານວ່າ, ຄາດຄະເນວ່າ)."
   ]
  }
 }
]);
