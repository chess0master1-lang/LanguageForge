import { advBlock } from './_adv.js';

// Lao B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LO = advBlock('lo', 25, [
 {
  "level": "A2",
  "title": "ສົ່ງຂໍ້ຄວາມ: messages, phone and post",
  "goal": "Ask for a phone number, say you will message someone later, and ask someone to post a letter for you.",
  "can": [
   "Say ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າພາຍຫຼັງ (send … to … later)",
   "Ask politely with ຂໍ … ແດ່",
   "Ask a favour with … ໃຫ້ຂ້ອຍໄດ້ບໍ?"
  ],
  "words": [
   [
    "ຂໍ້ຄວາມ",
    "message",
    "n",
    "kho khuam"
   ],
   [
    "ສົ່ງ",
    "to send",
    "v",
    "song"
   ],
   [
    "ໂທລະສັບ",
    "telephone",
    "n",
    "tholasap"
   ],
   [
    "ເບີໂທລະສັບ",
    "phone number",
    "n",
    "boe tholasap"
   ],
   [
    "ຈົດໝາຍ",
    "letter (mail)",
    "n",
    "chotmai"
   ],
   [
    "ຫ້ອງການໄປສະນີ",
    "post office",
    "n",
    "hong kan paisani"
   ],
   [
    "ພາຍຫຼັງ",
    "later",
    "adv",
    "phai lang"
   ],
   [
    "ລໍຖ້າ",
    "to wait",
    "v",
    "lo tha"
   ],
   [
    "ພິມ",
    "to type, to print",
    "v",
    "phim"
   ],
   [
    "ລົມກັນ",
    "to chat with each other",
    "phrase",
    "lom kan"
   ],
   [
    "ຫຍຸ້ງ",
    "busy",
    "adj",
    "nyung"
   ],
   [
    "ຂໍ",
    "to ask for, to request",
    "v",
    "kho"
   ],
   [
    "ຕື່ນ",
    "to wake up",
    "v",
    "tuen"
   ],
   [
    "ເຂົ້ານອນ",
    "to go to bed",
    "v",
    "khao non"
   ]
  ],
  "grammar": {
   "title": "Sending and asking: ສົ່ງ … ຫາ, ຂໍ … ແດ່, … ໃຫ້ຂ້ອຍໄດ້ບໍ?",
   "summary": "ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າພາຍຫຼັງ means “I will send you a message later”.",
   "body": [
    "To send something to someone, Lao says **ສົ່ງ** + the thing + **ຫາ** + the person. In ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າພາຍຫຼັງ (“I will send you a message later”) the message comes straight after the verb and **ຫາ** (“to, toward”) introduces the person who receives it. The same pattern works with **ພິມ** (to type): ຂ້ອຍກຳລັງພິມຂໍ້ຄວາມຫາເຈົ້າດຽວນີ້ (“I am writing you a message now”).",
    "Time words that say when usually go at the end: **ພາຍຫຼັງ** (later) closes ພວກເຮົາຈະລົມກັນພາຍຫຼັງ (“We'll talk later”), and **ດຽວນີ້** (now) closes the message example above. **ຈະ** before the verb marks the plan, as you learned at A2.",
    "To ask politely for something, use **ຂໍ** + the thing + **ແດ່**: ຂ້ອຍຂໍເບີໂທລະສັບເຈົ້າແດ່ (“May I have your phone number?”). **ແດ່** at the end softens any request, as in ກະຣຸນາຮີບຮ້ອນແດ່ (“Please hurry”).",
    "To ask someone to do something for you, end with **ໃຫ້ຂ້ອຍໄດ້ບໍ?** (“for me, can you?”): ເຈົ້າໄປຫ້ອງການໄປສະນີແລະສົ່ງຈົດໝາຍນີ້ໃຫ້ຂ້ອຍໄດ້ບໍ? (“Can you go to the post office and send these letters for me?”). Giving a reason first, such as ຂ້ອຍຫຍຸ້ງຫຼາຍມື້ນີ້ (“I'm very busy today”), makes the favour polite."
   ],
   "ex": [
    [
     "ຂ້ອຍກຳລັງຮຽນພາສາລາວຕອນນີ້.ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າພາຍຫຼັງ.",
     "khoy kamlang hian phasa lao ton ni. khoy cha song kho khuam ha chao phai lang. — I am studying Lao now. I will send you a message later."
    ],
    [
     "ລໍຖ້າ. ຂ້ອຍກຳລັງພິມຂໍ້ຄວາມຫາເຈົ້າດຽວນີ້.",
     "lo tha. khoy kamlang phim kho khuam ha chao dio ni. — Wait. I am writing you a message now."
    ],
    [
     "ຂ້ອຍຂໍເບີໂທລະສັບເຈົ້າແດ່",
     "khoy kho boe tholasap chao dae — May I have your phone number?"
    ],
    [
     "ພວກເຮົາຈະລົມກັນພາຍຫຼັງ.",
     "phuak hao cha lom kan phai lang. — We'll talk later."
    ],
    [
     "ຂ້ອຍຫຍຸ້ງຫຼາຍມື້ນີ້. ເຈົ້າໄປຫ້ອງການໄປສະນີແລະສົ່ງຈົດໝາຍນີ້ໃຫ້ຂ້ອຍໄດ້ບໍ?",
     "khoy nyung lai mue ni. chao pai hong kan paisani lae song chotmai ni hai khoy dai bo? — I'm very busy today. Can you go to the post office and send these letters for me?"
    ],
    [
     "ກະຣຸນາຮີບຮ້ອນແດ່",
     "karuna hip hon dae — Please hurry."
    ]
   ],
   "drills": [
    [
     "Say in Lao: May I have your phone number?",
     [
      "ຂ້ອຍຂໍເບີໂທລະສັບເຈົ້າແດ່"
     ]
    ],
    [
     "Say in Lao: We'll talk later.",
     [
      "ພວກເຮົາຈະລົມກັນພາຍຫຼັງ."
     ]
    ],
    [
     "Say in Lao: Wait. I am writing you a message now.",
     [
      "ລໍຖ້າ. ຂ້ອຍກຳລັງພິມຂໍ້ຄວາມຫາເຈົ້າດຽວນີ້."
     ]
    ],
    [
     "Say in Lao: Please hurry.",
     [
      "ກະຣຸນາຮີບຮ້ອນແດ່"
     ]
    ],
    [
     "Give the Lao word for “later” that ends a sentence.",
     [
      "ພາຍຫຼັງ"
     ]
    ],
    [
     "Give the Lao word for a posted letter.",
     [
      "ຈົດໝາຍ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ຂໍເບີໂທລະສັບ",
   "lines": [
    [
     "A",
     "ຂໍໂທດ, ເຈົ້າຊື່ຫຍັງ?",
     "khothot, chao sue nyang? — Excuse me, what's your name?"
    ],
    [
     "B",
     "ຂ້ອຍຊື່ທອມ",
     "khoy sue thom — My name is Tom."
    ],
    [
     "A",
     "ຂ້ອຍຂໍເບີໂທລະສັບເຈົ້າແດ່",
     "khoy kho boe tholasap chao dae — May I have your phone number?"
    ],
    [
     "B",
     "ລໍຖ້າ. ຂ້ອຍກຳລັງພິມຂໍ້ຄວາມຫາເຈົ້າດຽວນີ້.",
     "lo tha. khoy kamlang phim kho khuam ha chao dio ni. — Wait. I am writing you a message now."
    ],
    [
     "A",
     "ຂອບໃຈຫຼາຍ.",
     "khop chai lai. — Thank you very much."
    ],
    [
     "B",
     "ພວກເຮົາຈະລົມກັນພາຍຫຼັງ.",
     "phuak hao cha lom kan phai lang. — We'll talk later."
    ],
    [
     "A",
     "ລາກ່ອນ!",
     "la kon! — Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask Tom for?",
     "a": [
      "His phone number",
      "phone number"
     ]
    },
    {
     "q": "What is Tom doing while A waits?",
     "a": [
      "Typing a message to A",
      "writing a message"
     ]
    }
   ]
  },
  "text": {
   "title": "ຂໍ້ຄວາມຫາໝູ່",
   "kind": "Letter",
   "paras": [
    [
     "ຂ້ອຍຫຍຸ້ງຫຼາຍມື້ນີ້. ເຈົ້າໄປຫ້ອງການໄປສະນີແລະສົ່ງຈົດໝາຍນີ້ໃຫ້ຂ້ອຍໄດ້ບໍ?",
     "khoy nyung lai mue ni. chao pai hong kan paisani lae song chotmai ni hai khoy dai bo? — I'm very busy today. Can you go to the post office and send these letters for me?"
    ],
    [
     "ຈົດໝາຍຢູ່ເທິງໂຕະໃນຫ້ອງນອນ. ຂອບໃຈຫຼາຍ.",
     "chotmai yu thoeng to nai hong non. khop chai lai. — The letters are on the table in the bedroom. Thank you very much."
    ],
    [
     "ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າຄືນນີ້. ພວກເຮົາຈະລົມກັນພາຍຫຼັງ.",
     "khoy cha song kho khuam ha chao khuen ni. phuak hao cha lom kan phai lang. — I will send you a message tonight. We'll talk later."
    ]
   ],
   "qs": [
    {
     "q": "Why does the writer ask a friend to post the letters?",
     "a": [
      "The writer is very busy today",
      "busy"
     ]
    },
    {
     "q": "Where are the letters?",
     "a": [
      "On the table in the bedroom",
      "in the bedroom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend: say that you are busy today, ask them to do something for you, ask for a phone number politely, and say when you will message them again.",
   "sub": "A good answer gives a reason, makes one favour request with … ໃຫ້ຂ້ອຍໄດ້ບໍ?, one polite request with ຂໍ … ແດ່, and a time with ພາຍຫຼັງ or ຄືນນີ້.",
   "use": [
    "ຂໍ້ຄວາມ",
    "ສົ່ງ",
    "ພາຍຫຼັງ"
   ],
   "model": [
    "ສະບາຍດີ! ຂ້ອຍຫຍຸ້ງຫຼາຍມື້ນີ້. ເຈົ້າໄປຫ້ອງການໄປສະນີແລະສົ່ງຈົດໝາຍນີ້ໃຫ້ຂ້ອຍໄດ້ບໍ? ຂ້ອຍຂໍເບີໂທລະສັບໝູ່ເຈົ້າແດ່. ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າຄືນນີ້. ພວກເຮົາຈະລົມກັນພາຍຫຼັງ.",
    "The model gives a reason before the favour, uses ຂໍ … ແດ່ for the polite request and closes with a clear time."
   ]
  },
  "situations": [
   {
    "prompt": "You are meeting someone new and politely ask whether you may have their phone number.",
    "criteria": [
     "Uses ຂໍ before the thing asked for",
     "Ends the request with ແດ່",
     "Mentions the phone number"
    ],
    "model": [
     "ຂ້ອຍຂໍເບີໂທລະສັບເຈົ້າແດ່",
     "May I have your phone number?"
    ],
    "evidence": [
     "ຂ້ອຍຂໍເບີໂທລະສັບເຈົ້າແດ່",
     "May I have your phone number?"
    ]
   },
   {
    "prompt": "You are in a hurry and politely ask someone to hurry up.",
    "criteria": [
     "Uses ກະຣຸນາ for please",
     "Ends with ແດ່ to soften the request",
     "Asks the person to hurry"
    ],
    "model": [
     "ກະຣຸນາຮີບຮ້ອນແດ່",
     "Please hurry."
    ],
    "evidence": [
     "ກະຣຸນາຮີບຮ້ອນແດ່",
     "Please hurry."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "ນຳກັນ and ວັນຈັນໜ້າ: making arrangements",
  "goal": "Propose a time to do something together, offer a choice of times, and say what you will do in a little while.",
  "can": [
   "Say we do something together with ນຳກັນ and ນຳກັນກັບ",
   "Propose a time with ວັນ … ໜ້າ ເວລາ … ໄດ້ບໍ?",
   "Announce a near plan with ຈັກໜ້ອຍ … ຊິ …"
  ],
  "words": [
   [
    "ນຳກັນ",
    "together",
    "adv",
    "nam kan"
   ],
   [
    "ຈັກໜ້ອຍ",
    "in a little while",
    "adv",
    "chak noy"
   ],
   [
    "ຮ້ານສັບພະສິນຄ້າ",
    "supermarket",
    "n",
    "han sapphasinkha"
   ],
   [
    "ຜັກ",
    "vegetables",
    "n",
    "phak"
   ],
   [
    "ຊີ້ນ",
    "meat",
    "n",
    "sin"
   ],
   [
    "ຕັດຜົມ",
    "to get a haircut",
    "v",
    "tat phom"
   ],
   [
    "ຕອນສວຍ",
    "afternoon",
    "n",
    "ton suai"
   ],
   [
    "ວັນເສົາ",
    "Saturday",
    "n",
    "van sao"
   ],
   [
    "ວັນອາທິດ",
    "Sunday",
    "n",
    "van athit"
   ],
   [
    "ວັນພຸດ",
    "Wednesday",
    "n",
    "van phut"
   ],
   [
    "ສອນ",
    "to teach",
    "v",
    "son"
   ],
   [
    "ຄືນນີ້",
    "tonight",
    "adv",
    "khuen ni"
   ],
   [
    "ປີນີ້",
    "this year",
    "adv",
    "pi ni"
   ]
  ],
  "grammar": {
   "title": "Making arrangements: ນຳກັນ, … ໜ້າ and ຈັກໜ້ອຍ",
   "summary": "ພວກເຮົາໄປຕະຫຼາດນຳກັນ means “We go to the market together”.",
   "body": [
    "To say people do something together, put **ນຳກັນ** after the verb phrase: ພວກເຮົາໄປຕະຫຼາດນຳກັນ (“We go to the market together”). To name the partner, add **ກັບ** + person: ເຈົ້າຮຽນພາສາອັງກິດນຳກັນກັບຂ້ອຍ … ໄດ້ບໍ? (“Can you study English together with me …?”).",
    "A proposal is a question that ends in **ໄດ້ບໍ?**, with the time phrase in the middle. In ເຈົ້າສອນພາສາລາວຫາຂ້ອຍໃນຕອນແລງວັນພຸດໜ້າເວລາ 20:00 ເວລາປະເທດລາວໄດ້ບໍ? the day is followed by **ໜ້າ** (“next”: ວັນພຸດໜ້າ, next Wednesday) and **ເວລາ** introduces the clock time.",
    "To offer a choice, join two times with **ຫຼື** (or) and mark the plan with **ຈະ**: ເຈົ້າຈະຕັດຜົມຕອນເຊົ້າວັນເສົາຫຼືຕອນສວຍວັນອາທິດ? (“Will you get a haircut on Saturday morning or Sunday afternoon?”).",
    "For something you will do very soon, start with **ຈັກໜ້ອຍ** (“in a little while”) and use **ຊິ** before the verb: ຈັກໜ້ອຍຂ້ອຍຊິໄປຊື້ເຄື່ອງຢູ່ຮ້ານສັບພະສິນຄ້າເພື່ອຊື້ຊີ້ນກັບຜັກ. To cancel a plan, put **ຈະບໍ່** before the verb: ພວກເຮົາຈະບໍ່ຮຽນພາສາອັງກິດນຳກັນມື້ແລງນີ້ (“We will not study English together this evening”)."
   ],
   "ex": [
    [
     "ພວກເຮົາໄປຕະຫຼາດນຳກັນ.",
     "phuak hao pai talat nam kan. — We go to the market together."
    ],
    [
     "ເຈົ້າຮຽນພາສາອັງກິດນຳກັນກັບຂ້ອຍໃນຕອນແລງວັນຈັນໜ້າເວລາ 20:00 ໄດ້ບໍ?",
     "chao hian phasa angkit nam kan kap khoy nai ton laeng van chan na vela 20:00 dai bo? — Can you study English together with me next Monday night at 20:00?"
    ],
    [
     "ເຈົ້າສອນພາສາລາວຫາຂ້ອຍໃນຕອນແລງວັນພຸດໜ້າເວລາ 20:00 ເວລາປະເທດລາວໄດ້ບໍ?",
     "chao son phasa lao ha khoy nai ton laeng van phut na vela 20:00 vela prathet lao dai bo? — Can you teach me Lao next Wednesday night at 20:00 Laos time?"
    ],
    [
     "ເຈົ້າຈະຕັດຜົມຕອນເຊົ້າວັນເສົາຫຼືຕອນສວຍວັນອາທິດ?",
     "chao cha tat phom ton sao van sao lue ton suai van athit? — Will you get a haircut on Saturday morning or Sunday afternoon?"
    ],
    [
     "ຈັກໜ້ອຍຂ້ອຍຊິໄປຊື້ເຄື່ອງຢູ່ຮ້ານສັບພະສິນຄ້າເພື່ອຊື້ຊີ້ນກັບຜັກ.",
     "chak noy khoy si pai sue khueang yu han sapphasinkha phuea sue sin kap phak. — In a little while I am going shopping at the supermarket in order to buy meat and vegetables."
    ],
    [
     "ພວກເຮົາຈະບໍ່ຮຽນພາສາອັງກິດນຳກັນມື້ແລງນີ້.",
     "phuak hao cha bo hian phasa angkit nam kan mue laeng ni. — We will not study English together this evening."
    ]
   ],
   "drills": [
    [
     "Say in Lao: We go to the market together.",
     [
      "ພວກເຮົາໄປຕະຫຼາດນຳກັນ."
     ]
    ],
    [
     "Say in Lao: We will not study English together this evening.",
     [
      "ພວກເຮົາຈະບໍ່ຮຽນພາສາອັງກິດນຳກັນມື້ແລງນີ້."
     ]
    ],
    [
     "Say in Lao: They go to the market together to eat.",
     [
      "ພວກເຂົາໄປນຳກັນຕະຫຼາດເພື່ອກິນເຂົ້າ."
     ]
    ],
    [
     "Say in Lao: Can you come to Laos this year?",
     [
      "ເຈົ້າມາປະເທດລາວປີນີ້ໄດ້ບໍ?"
     ]
    ],
    [
     "Give the Lao word for “together” that follows the verb phrase.",
     [
      "ນຳກັນ"
     ]
    ],
    [
     "Give the Lao phrase for “in a little while”.",
     [
      "ຈັກໜ້ອຍ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ນັດຮຽນພາສາລາວ",
   "lines": [
    [
     "A",
     "ເຈົ້າສອນພາສາລາວຫາຂ້ອຍໃນຕອນແລງວັນພຸດໜ້າເວລາ 20:00 ເວລາປະເທດລາວໄດ້ບໍ?",
     "chao son phasa lao ha khoy nai ton laeng van phut na vela 20:00 vela prathet lao dai bo? — Can you teach me Lao next Wednesday night at 20:00 Laos time?"
    ],
    [
     "B",
     "ໄດ້. ເຈົ້າຮຽນພາສາລາວທຸກໆມື້ບໍ?",
     "dai. chao hian phasa lao thuk thuk mue bo? — Yes. Do you study Lao every day?"
    ],
    [
     "A",
     "ຂ້ອຍຮຽນພາສາລາວທຸກໆມື້.",
     "khoy hian phasa lao thuk thuk mue. — I study Lao every day."
    ],
    [
     "B",
     "ມື້ນີ້ເຈົ້າຊິໄປໃສ?",
     "mue ni chao si pai sai? — Where are you going to go today?"
    ],
    [
     "A",
     "ຈັກໜ້ອຍຂ້ອຍຊິໄປຊື້ເຄື່ອງຢູ່ຮ້ານສັບພະສິນຄ້າເພື່ອຊື້ຊີ້ນກັບຜັກ.",
     "chak noy khoy si pai sue khueang yu han sapphasinkha phuea sue sin kap phak. — In a little while I am going shopping at the supermarket in order to buy meat and vegetables."
    ],
    [
     "B",
     "ພວກເຮົາໄປນຳກັນໄດ້ບໍ?",
     "phuak hao pai nam kan dai bo? — Can we go together?"
    ],
    [
     "A",
     "ໄດ້. ຂອບໃຈຫຼາຍ.",
     "dai. khop chai lai. — Yes. Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "When will the Lao lesson be?",
     "a": [
      "Next Wednesday evening at 20:00 Laos time",
      "next Wednesday at 20:00"
     ]
    },
    {
     "q": "What is A going to buy?",
     "a": [
      "Meat and vegetables",
      "meat and vegetables at the supermarket"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ໜ້ອຍໜຶ່ງ, ໂພດ, ບໍ່ … ປານໃດ: describing people and things",
  "goal": "Describe people, places and food precisely, saying how much a quality applies.",
  "can": [
   "Grade adjectives with ໜ້ອຍໜຶ່ງ, ຫຼາຍ and ໂພດ",
   "Say “not very” with ບໍ່ … ປານໃດ and “not at all” with ບໍ່ … ຈັກໜ້ອຍ",
   "Ask either-or questions such as ໜຸ່ມຫຼືເຖົ້າ?"
  ],
  "words": [
   [
    "ຕຸ້ຍ",
    "fat",
    "adj",
    "tui"
   ],
   [
    "ຈ່ອຍ",
    "thin",
    "adj",
    "choi"
   ],
   [
    "ໜຸ່ມ",
    "young",
    "adj",
    "num"
   ],
   [
    "ເຖົ້າ",
    "old (of people)",
    "adj",
    "thao"
   ],
   [
    "ໜ້າຮັກ",
    "cute, lovely",
    "adj",
    "na hak"
   ],
   [
    "ສະຫຼາດ",
    "intelligent",
    "adj",
    "salat"
   ],
   [
    "ຂີ້ຄ້ານ",
    "lazy",
    "adj",
    "khi khan"
   ],
   [
    "ໂພດ",
    "too (excessively)",
    "adv",
    "phot"
   ],
   [
    "ປານໃດ",
    "(not) very",
    "adv",
    "pan dai"
   ],
   [
    "ໄກ",
    "far",
    "adj",
    "kai"
   ],
   [
    "ໃກ້",
    "near",
    "adj",
    "kâi"
   ],
   [
    "ເປື້ອນ",
    "dirty",
    "adj",
    "puean"
   ],
   [
    "ແຊບ",
    "delicious",
    "adj",
    "saep"
   ],
   [
    "ງ່າຍ",
    "easy",
    "adj",
    "ngai"
   ]
  ],
  "grammar": {
   "title": "Degree words: ໜ້ອຍໜຶ່ງ, ໂພດ, ບໍ່ … ປານໃດ, ບໍ່ … ຈັກໜ້ອຍ",
   "summary": "ລາວຕຸ້ຍໂພດ means “He is too fat”.",
   "body": [
    "An adjective follows its noun (Lao is Noun-Adjective) and can be the predicate on its own, with no word for “is”: ນ້ອງສາວລາວໜ້າຮັກ (“His younger sister is cute”). Inside a noun phrase the adjective comes before the demonstrative: ຄົນຂີ້ຄ້ານຜູ້ນັ້ນ (“that lazy man”), ນັກຮຽນສະຫຼາດຜູ້ນັ້ນ (“that intelligent student”).",
    "Degree words come after the adjective: **ໜ້ອຍໜຶ່ງ** “a little” in ລາວຕຸ້ຍໜ້ອຍໜຶ່ງ, **ຫຼາຍ** “very” in ລາວຕຸ້ຍຫຼາຍ, and **ໂພດ** “too” in ລາວຕຸ້ຍໂພດ.",
    "To soften a negative, wrap the adjective in **ບໍ່ … ປານໃດ** “not very”: ຕຳໝາກຫຸ່ງນີ້ບໍ່ແຊບປານໃດ (“This papaya salad isn't very delicious”). For “not at all” use **ບໍ່ … ຈັກໜ້ອຍ**: ລາວບໍ່ຕຸ້ຍຈັກໜ້ອຍ.",
    "Either-or questions put **ຫຼື** between two adjectives: ມາລິຈັນໜຸ່ມຫຼືເຖົ້າ? (“Is Malichanh young or old?”). For places, **ຢູ່ໄກຈາກ** means “is far from” and **ຢູ່ໃກ້** “is near”: ໂຮງໜັງຢູ່ໄກຈາກເຮືອນຂ້ອຍຫຼາຍ, ແຕ່ຫ້ອງການຕຳຫຼວດຢູ່ໃກ້."
   ],
   "ex": [
    [
     "ລາວຕຸ້ຍໜ້ອຍໜຶ່ງ.",
     "lao tui noy nueng. — He is a little fat."
    ],
    [
     "ລາວຕຸ້ຍໂພດ.",
     "lao tui phot. — He is too fat."
    ],
    [
     "ຕຳໝາກຫຸ່ງນີ້ບໍ່ແຊບປານໃດ.",
     "tam mak hung ni bo saep pan dai. — This papaya salad isn't very delicious."
    ],
    [
     "ລາວບໍ່ຕຸ້ຍຈັກໜ້ອຍ.",
     "lao bo tui chak noy. — He is not fat at all."
    ],
    [
     "ມາລິຈັນໜຸ່ມຫຼືເຖົ້າ?",
     "malichan num lue thao? — Is Malichanh young or old?"
    ],
    [
     "ໂຮງໜັງຢູ່ໄກຈາກເຮືອນຂ້ອຍຫຼາຍ, ແຕ່ຫ້ອງການຕຳຫຼວດຢູ່ໃກ້.",
     "hong nang yu kai chak huean khoy lai, tae hong kan tamluat yu kâi. — The movie theater is very far from my house but the police station is close."
    ]
   ],
   "drills": [
    [
     "Say in Lao: Vietnamese is not a very easy language.",
     [
      "ພາສາຫວຽດນາມບໍ່ແມ່ນພາສາງ່າຍປານໃດ."
     ]
    ],
    [
     "Say in Lao: He is too fat.",
     [
      "ລາວຕຸ້ຍໂພດ."
     ]
    ],
    [
     "Say in Lao: His younger sister is cute.",
     [
      "ນ້ອງສາວລາວໜ້າຮັກ."
     ]
    ],
    [
     "Say in Lao: Is Santa Claus thin or fat?",
     [
      "ຊານຕາຄລອດສຈ່ອຍຫຼືຕຸ້ຍ?"
     ]
    ],
    [
     "Say in Lao: That lazy man must work harder.",
     [
      "ຄົນຂີ້ຄ້ານຜູ້ນັ້ນຕ້ອງເຮັດວຽກໜັກກວ່າເກົ່າ."
     ]
    ],
    [
     "Say in Lao: He is not fat at all.",
     [
      "ລາວບໍ່ຕຸ້ຍຈັກໜ້ອຍ.",
      "ລາວບໍ່ໄດ້ຕຸ້ຍຈັກໜ້ອຍ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ໂຮງແຮມໃດດີ?",
   "lines": [
    [
     "A",
     "ໂຮງແຮມນີ້ແພງ.",
     "hong haem ni phaeng. — This hotel is expensive."
    ],
    [
     "B",
     "ໂຮງແຮມນັ້ນລາຄາຖືກແລະເປື້ອນຫຼາຍ.ເຈົ້າສາມາດນອນຢູ່ຫັນໄດ້ແທ້ບໍ?",
     "hong haem nan lakha thuek lae puean lai. chao samat non yu han dai thae bo? — That hotel is very cheap and dirty. Can you really sleep there?"
    ],
    [
     "A",
     "ບໍ່ໄດ້. ໂຮງແຮມນີ້ຢູ່ໃກ້ໂຮງໜັງ.",
     "bo dai. hong haem ni yu kâi hong nang. — No. This hotel is near the cinema."
    ],
    [
     "B",
     "ໂຮງໜັງຢູ່ໄກຈາກເຮືອນຂ້ອຍຫຼາຍ, ແຕ່ຫ້ອງການຕຳຫຼວດຢູ່ໃກ້.",
     "hong nang yu kai chak huean khoy lai, tae hong kan tamluat yu kâi. — The movie theater is very far from my house but the police station is close."
    ],
    [
     "A",
     "ຮ້ານອາຫານຢູ່ໂຮງແຮມນີ້ແຊບບໍ?",
     "han ahan yu hong haem ni saep bo? — Is the restaurant at this hotel good?"
    ],
    [
     "B",
     "ຕຳໝາກຫຸ່ງນີ້ບໍ່ແຊບປານໃດ.",
     "tam mak hung ni bo saep pan dai. — This papaya salad isn't very delicious."
    ],
    [
     "A",
     "ຂອບໃຈຫຼາຍ.",
     "khop chai lai. — Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the cheap hotel?",
     "a": [
      "It is very dirty",
      "dirty"
     ]
    },
    {
     "q": "How does B describe the papaya salad?",
     "a": [
      "Not very delicious",
      "not very good"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ກ່ອນ, ຫລັງຈາກ, ແລ້ວ: telling events in order",
  "goal": "Tell what happened in order, using before, after, then, while and from … to.",
  "can": [
   "Link events with ແລ້ວ (and then)",
   "Use ກ່ອນ (before), ຫລັງຈາກ (after) and ຕອນທີ່ (while)",
   "Say from … until … with ແຕ່ … ຮອດ …"
  ],
  "words": [
   [
    "ກ່ອນ",
    "before",
    "conj",
    "kon"
   ],
   [
    "ຫລັງຈາກ",
    "after",
    "conj",
    "lang chak"
   ],
   [
    "ຕອນທີ່",
    "while, at the time when",
    "conj",
    "ton thi"
   ],
   [
    "ຮອດ",
    "to arrive; until",
    "v",
    "hot"
   ],
   [
    "ລືມ",
    "to forget",
    "v",
    "luem"
   ],
   [
    "ຄັນຮົ່ມ",
    "umbrella",
    "n",
    "khan hom"
   ],
   [
    "ຟັງ",
    "to listen",
    "v",
    "fang"
   ],
   [
    "ເພັງ",
    "song, music",
    "n",
    "pheng"
   ],
   [
    "ນອນ",
    "to sleep",
    "v",
    "non"
   ],
   [
    "ກາງຄືນ",
    "night",
    "n",
    "kang khuen"
   ],
   [
    "ຂຽນ",
    "to write",
    "v",
    "khian"
   ],
   [
    "ອີເມວ",
    "email",
    "n",
    "imeo"
   ],
   [
    "ມື້ວານ",
    "yesterday",
    "adv",
    "mue van"
   ]
  ],
  "grammar": {
   "title": "Events in sequence: ແລ້ວ, ກ່ອນ, ຫລັງຈາກ, ຕອນທີ່",
   "summary": "ຂ້ອຍກິນເຂົ້າຢູ່ເຮືອນແລ້ວຂ້ອຍຮຽນພາສາລາວ means “I eat at home, then I study Lao”.",
   "body": [
    "Lao verbs carry no tense marking, so the order of events is shown by the order of the clauses and by linking words. **ແລ້ວ** between two clauses means “and then”: ຂ້ອຍກິນເຂົ້າຢູ່ເຮືອນແລ້ວຂ້ອຍຮຽນພາສາລາວ.",
    "**ກ່ອນ** “before” is followed by a time or a clause: ຂ້ອຍຕ້ອງມາຮອດເຮືອນກ່ອນເຈັດໂມງຄືນນີ້ (“I have to arrive home before 19:00 tonight”). **ຫລັງຈາກ** “after” works the same way, and both appear in ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າຄືນນີ້ກ່ອນຂ້ອຍເຂົ້ານອນຫຼື ມື້ອື່ນເຊົ້າຫລັງຈາກຂ້ອຍຕື່ນ.",
    "**ຕອນທີ່** “while, at the time when” joins two things happening at once: ຂ້ອຍຟັງເພັງຢູ່ໃນຫ້ອງຕອນທີ່ຂ້ອຍຖ້າເຈົ້າ (“I am listening to music in my room while I wait for you”).",
    "A span of time is **ແຕ່ … ຮອດ …** “from … until …”: ມື້ວານຂ້ອຍນອນແຕ່ 12:00 ໂມງກາງຄືນຮອດ 5:30 ໂມງເຊົ້ານີ້. Time words such as **ມື້ວານ** or ຕອນສວຍມື້ນີ້ place an event in the past without changing the verb: ຂ້ອຍລືມຄັນຮົ່ມຂ້ອຍຢູ່ໂຮງຮຽນຕອນສວຍມື້ນີ້."
   ],
   "ex": [
    [
     "ຂ້ອຍກິນເຂົ້າຢູ່ເຮືອນແລ້ວຂ້ອຍຮຽນພາສາລາວ.",
     "khoy kin khao yu huean laeo khoy hian phasa lao. — I eat at home then I study Lao."
    ],
    [
     "ຂ້ອຍຕ້ອງມາຮອດເຮືອນກ່ອນເຈັດໂມງຄືນນີ້.",
     "khoy tong ma hot huean kon chet mong khuen ni. — I have to arrive home before 19:00 tonight."
    ],
    [
     "ຂ້ອຍຈະສົ່ງຂໍ້ຄວາມຫາເຈົ້າຄືນນີ້ກ່ອນຂ້ອຍເຂົ້ານອນຫຼື ມື້ອື່ນເຊົ້າຫລັງຈາກຂ້ອຍຕື່ນ.",
     "khoy cha song kho khuam ha chao khuen ni kon khoy khao non lue mue uen sao lang chak khoy tuen. — I will send you a message tonight before I go to bed or tomorrow morning after I get up."
    ],
    [
     "ຂ້ອຍຟັງເພັງຢູ່ໃນຫ້ອງຕອນທີ່ຂ້ອຍຖ້າເຈົ້າ.",
     "khoy fang pheng yu nai hong ton thi khoy tha chao. — I am listening to music in my room while I wait for you."
    ],
    [
     "ມື້ວານຂ້ອຍນອນແຕ່ 12:00 ໂມງກາງຄືນຮອດ 5:30 ໂມງເຊົ້ານີ້.",
     "mue van khoy non tae 12:00 mong kang khuen hot 5:30 mong sao ni. — Yesterday I slept from 12:00 midnight to 5:30 this morning."
    ],
    [
     "ຂ້ອຍລືມຄັນຮົ່ມຂ້ອຍຢູ່ໂຮງຮຽນຕອນສວຍມື້ນີ້.",
     "khoy luem khan hom khoy yu hong hian ton suai mue ni. — I forgot my umbrella at school this afternoon."
    ]
   ],
   "drills": [
    [
     "Say in Lao: I eat at home then I study Lao.",
     [
      "ຂ້ອຍກິນເຂົ້າຢູ່ເຮືອນແລ້ວຂ້ອຍຮຽນພາສາລາວ."
     ]
    ],
    [
     "Say in Lao: I have to arrive home before 19:00 tonight.",
     [
      "ຂ້ອຍຕ້ອງມາຮອດເຮືອນກ່ອນເຈັດໂມງຄືນນີ້."
     ]
    ],
    [
     "Say in Lao: I forgot my umbrella at school this afternoon.",
     [
      "ຂ້ອຍລືມຄັນຮົ່ມຂ້ອຍຢູ່ໂຮງຮຽນຕອນສວຍມື້ນີ້."
     ]
    ],
    [
     "Say in Lao: The secretary must write many emails this morning before 11:00.",
     [
      "ເລຂາຕ້ອງຂຽນອີເມວຫຼາຍມື້ເຊົ້ານີ້ກ່ອນສິບເອັດໂມງ."
     ]
    ],
    [
     "Say in Lao: I bought fruit and vegetables at the market yesterday.",
     [
      "ຂ້ອຍຊື້ໝາກໄມ້ກັບຜັກຢູ່ຕະຫຼາດມື້ວານນີ້."
     ]
    ],
    [
     "Give the Lao word for “before”.",
     [
      "ກ່ອນ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ມື້ວານເຈົ້າເຮັດຫຍັງ?",
   "lines": [
    [
     "A",
     "ມື້ວານເຈົ້າເຮັດຫຍັງ?",
     "mue van chao het nyang? — What did you do yesterday?"
    ],
    [
     "B",
     "ຂ້ອຍຊື້ໝາກໄມ້ກັບຜັກຢູ່ຕະຫຼາດມື້ວານນີ້.",
     "khoy sue mak mai kap phak yu talat mue van ni. — I bought fruit and vegetables at the market yesterday."
    ],
    [
     "A",
     "ແລ້ວເຈົ້າເຮັດຫຍັງ?",
     "laeo chao het nyang? — And then what did you do?"
    ],
    [
     "B",
     "ຂ້ອຍກິນເຂົ້າຢູ່ເຮືອນແລ້ວຂ້ອຍຮຽນພາສາລາວ.",
     "khoy kin khao yu huean laeo khoy hian phasa lao. — I eat at home then I study Lao."
    ],
    [
     "A",
     "ເຈົ້າເມື່ອຍບໍ່?",
     "chao mueay bo? — Are you tired?"
    ],
    [
     "B",
     "ມື້ວານຂ້ອຍນອນແຕ່ 12:00 ໂມງກາງຄືນຮອດ 5:30 ໂມງເຊົ້ານີ້.",
     "mue van khoy non tae 12:00 mong kang khuen hot 5:30 mong sao ni. — Yesterday I slept from 12:00 midnight to 5:30 this morning."
    ],
    [
     "A",
     "ຂ້ອຍຕ້ອງມາຮອດເຮືອນກ່ອນເຈັດໂມງຄືນນີ້. ພວກເຮົາຈະລົມກັນພາຍຫຼັງ.",
     "khoy tong ma hot huean kon chet mong khuen ni. phuak hao cha lom kan phai lang. — I have to arrive home before 19:00 tonight. We'll talk later."
    ]
   ],
   "qs": [
    {
     "q": "What did B buy yesterday?",
     "a": [
      "Fruit and vegetables",
      "fruit and vegetables at the market"
     ]
    },
    {
     "q": "What did B do after eating at home?",
     "a": [
      "Studied Lao",
      "studied Lao"
     ]
    }
   ]
  },
  "text": {
   "title": "ມື້ໜຶ່ງຂອງຂ້ອຍ",
   "kind": "Story",
   "paras": [
    [
     "ມື້ວານຂ້ອຍນອນແຕ່ 12:00 ໂມງກາງຄືນຮອດ 5:30 ໂມງເຊົ້ານີ້. ຂ້ອຍສອນຢູ່ໂຮງຮຽນມັດທະຍົມຕອນປາຍ.",
     "mue van khoy non tae 12:00 mong kang khuen hot 5:30 mong sao ni. khoy son yu hong hian matthanyom ton pai. — Yesterday I slept from 12:00 midnight to 5:30 this morning. I teach in a high school."
    ],
    [
     "ຂ້ອຍລືມຄັນຮົ່ມຂ້ອຍຢູ່ໂຮງຮຽນຕອນສວຍມື້ນີ້. ຝົນຕົກ ແລະ ຂ້ອຍຍ່າງກັບເຮືອນ.",
     "khoy luem khan hom khoy yu hong hian ton suai mue ni. fon tok lae khoy nyang kap huean. — I forgot my umbrella at school this afternoon. It rained and I walked home."
    ],
    [
     "ຂ້ອຍກິນເຂົ້າຢູ່ເຮືອນແລ້ວຂ້ອຍຮຽນພາສາລາວ. ກ່ອນເຂົ້ານອນ ຂ້ອຍຟັງເພັງຢູ່ໃນຫ້ອງ.",
     "khoy kin khao yu huean laeo khoy hian phasa lao. kon khao non khoy fang pheng yu nai hong. — I eat at home, then I study Lao. Before going to bed I listen to music in my room."
    ]
   ],
   "qs": [
    {
     "q": "Where did the writer forget the umbrella?",
     "a": [
      "At school",
      "at the school"
     ]
    },
    {
     "q": "What does the writer do before going to bed?",
     "a": [
      "Listens to music in the room",
      "listens to music"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about what you did yesterday from morning to night, putting the events in order and saying what you did before and after the main events.",
   "sub": "A good answer uses ແລ້ວ to chain events, ກ່ອນ and ຫລັງຈາກ for before and after, and at least one time word such as ມື້ວານ.",
   "use": [
    "ກ່ອນ",
    "ຫລັງຈາກ",
    "ລືມ"
   ],
   "model": [
    "ມື້ວານຂ້ອຍຕື່ນແຕ່ເຊົ້າ. ຫລັງຈາກຂ້ອຍຕື່ນ ຂ້ອຍກິນເຂົ້າຢູ່ເຮືອນແລ້ວຂ້ອຍຮຽນພາສາລາວ. ຂ້ອຍຊື້ໝາກໄມ້ກັບຜັກຢູ່ຕະຫຼາດມື້ວານນີ້. ຂ້ອຍລືມຄັນຮົ່ມຂ້ອຍຢູ່ຕະຫຼາດ. ຂ້ອຍຕ້ອງມາຮອດເຮືອນກ່ອນເຈັດໂມງ. ກ່ອນເຂົ້ານອນ ຂ້ອຍຟັງເພັງ.",
    "The model keeps strict time order and marks each step with ຫລັງຈາກ, ແລ້ວ or ກ່ອນ."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ຄິດວ່າ, ຮູ້ວ່າ, ບອກວ່າ: reporting thoughts and words",
  "goal": "Report what you or others think, know, say and ask.",
  "can": [
   "Report a thought with ຄິດວ່າ and knowledge with ຮູ້ວ່າ",
   "Report speech with ບອກວ່າ, ເວົ້າວ່າ and formal ກ່າວວ່າ",
   "Say someone asked a question with ຖາມ"
  ],
  "words": [
   [
    "ຄິດ",
    "to think",
    "v",
    "khit"
   ],
   [
    "ຮູ້",
    "to know",
    "v",
    "hu"
   ],
   [
    "ບອກ",
    "to tell",
    "v",
    "bok"
   ],
   [
    "ຖາມ",
    "to ask",
    "v",
    "tham"
   ],
   [
    "ຄໍາຖາມ",
    "question",
    "n",
    "kham tham"
   ],
   [
    "ເສັຍ",
    "to lose",
    "v",
    "sia"
   ],
   [
    "ກະເປົາເງິນ",
    "wallet",
    "n",
    "kapao ngoen"
   ],
   [
    "ຂໍກະແຈ",
    "key",
    "n",
    "kho kachae"
   ],
   [
    "ສໍາຄັນ",
    "important",
    "adj",
    "samkhan"
   ],
   [
    "ຍາກ",
    "difficult",
    "adj",
    "nyak"
   ],
   [
    "ຕຳຫຼວດ",
    "police",
    "n",
    "tamluat"
   ],
   [
    "ເຂົ້າໃຈ",
    "to understand",
    "v",
    "khao chai"
   ]
  ],
  "grammar": {
   "title": "Reporting with ວ່າ: ຄິດວ່າ, ຮູ້ວ່າ, ບອກວ່າ",
   "summary": "ຂ້ອຍຄິດວ່າ ຂ້ອຍເສັຍກະເປົາເງິນ means “I think I lost my wallet”.",
   "body": [
    "Lao reports a thought with a verb of thinking followed by **ວ່າ** (“that”) and a complete clause: ຂ້ອຍຄິດວ່າ ຂ້ອຍເສັຍກະເປົາເງິນ (“I think I lost my wallet”). Because Lao has no tense inflection, the reported clause keeps exactly the same form it would have on its own.",
    "**ຮູ້ວ່າ** reports what someone knows: ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ (“I know that this is important to you”), ທອມຮູ້ວ່າອັນນີ້ມັນຕ້ອງຍາກ (“Tom knows this will be difficult”).",
    "Speech is reported with **ບອກວ່າ** (tell, say) or **ເວົ້າວ່າ** (say): ຕຳຫຼວດບອກວ່າສົບດັ່ງກ່າວໄດ້ຢູ່ບ່ອນນັ້ນມາປະມານໜຶ່ງມື້ແລ້ວ; ລາວເວົ້າວ່າ ລາວໄດ້ສ້າງກະດິ່ງປະຕູທີ່ໃຊ້ວາຍຟາຍ (WiFi). In news language the formal verb is **ກ່າວວ່າ**.",
    "**ຖາມ** “ask” takes the person first and then the question: ນາງຖາມຂ້ອຍ­ໜຶ່ງຄໍາຖາມ (“She asked me a question”)."
   ],
   "ex": [
    [
     "ຂ້ອຍຄິດວ່າ ຂ້ອຍເສັຍກະເປົາເງິນ",
     "khoy khit va khoy sia kapao ngoen — I think I lost my wallet."
    ],
    [
     "ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ",
     "khoy hu va ni samkhan samlap than — I know that this is important to you."
    ],
    [
     "ທອມຮູ້ວ່າອັນນີ້ມັນຕ້ອງຍາກ",
     "thom hu va an ni man tong nyak — Tom knows this will be difficult."
    ],
    [
     "ຕຳຫຼວດບອກວ່າສົບດັ່ງກ່າວໄດ້ຢູ່ບ່ອນນັ້ນມາປະມານໜຶ່ງມື້ແລ້ວ.",
     "tamluat bok va sop dang kao dai yu bon nan ma pa man nueng mue laeo. — Police said that the body appeared to have been there for about a day."
    ],
    [
     "ລາວເວົ້າວ່າ ລາວໄດ້ສ້າງກະດິ່ງປະຕູທີ່ໃຊ້ວາຍຟາຍ (WiFi).",
     "lao vao va lao dai sang kading patu thi sai waifai. — He built a WiFi door bell, he said."
    ],
    [
     "ນາງຖາມຂ້ອຍ­ໜຶ່ງຄໍາຖາມ",
     "nang tham khoy nueng kham tham — She asked me a question."
    ]
   ],
   "drills": [
    [
     "Say in Lao: I think I lost my keys.",
     [
      "ຂ້ອຍຄິດວ່າ ຂ້ອຍເສັຍຂໍກະແຈ"
     ]
    ],
    [
     "Say in Lao: I think it is five years old.",
     [
      "ຂ້ອຍຄິດວ່າມັນອາຍຸຫ້າປີ."
     ]
    ],
    [
     "Say in Lao: I know that this is important to you.",
     [
      "ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ"
     ]
    ],
    [
     "Say in Lao: I don't understand.",
     [
      "ບໍ່ເຂົ້າໃຈ."
     ]
    ],
    [
     "Say in Lao: Tom knows this will be difficult.",
     [
      "ທອມຮູ້ວ່າອັນນີ້ມັນຕ້ອງຍາກ"
     ]
    ],
    [
     "Give the Lao word that links “think”, “know” or “say” to the reported clause.",
     [
      "ວ່າ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ກະເປົາເງິນຢູ່ໃສ?",
   "lines": [
    [
     "A",
     "ດຽວນີ້ເຈົ້າຢູ່ໃສ?",
     "dio ni chao yu sai? — Where are you now?"
    ],
    [
     "B",
     "ຂ້ອຍຢູ່ຕະຫຼາດ. ຂ້ອຍຄິດວ່າ ຂ້ອຍເສັຍກະເປົາເງິນ",
     "khoy yu talat. khoy khit va khoy sia kapao ngoen — I'm at the market. I think I lost my wallet."
    ],
    [
     "A",
     "ເຈົ້າບອກຕຳຫຼວດແລ້ວຫຼືບໍ?",
     "chao bok tamluat laeo lue bo? — Have you told the police yet?"
    ],
    [
     "B",
     "ແລ້ວ. ຕຳຫຼວດບອກວ່າ ເຂົາຈະຊ່ວຍຂ້ອຍ.",
     "laeo. tamluat bok va khao cha suai khoy. — Yes. The police said they will help me."
    ],
    [
     "A",
     "ຂ້ອຍຮູ້ວ່າອັນນີ້ຍາກສຳລັບເຈົ້າ.",
     "khoy hu va an ni nyak samlap chao. — I know this is hard for you."
    ],
    [
     "B",
     "ຂອບໃຈຫຼາຍ.",
     "khop chai lai. — Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What does B think has happened?",
     "a": [
      "B has lost the wallet",
      "lost wallet"
     ]
    },
    {
     "q": "What did the police say?",
     "a": [
      "That they will help B",
      "they will help"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ການ and ຄວາມ: turning actions and qualities into nouns",
  "goal": "Build and use abstract nouns with ການ and ຄວາມ to talk about activities, feelings and qualities.",
  "can": [
   "Make activity nouns with ການ + verb (ການປິ່ນປົວ)",
   "Make quality and feeling nouns with ຄວາມ + adjective (ຄວາມສຸກ, ຄວາມໜາ)",
   "Use these nouns after verbs and prepositions (ເຄຍຊີນກັບການ …, ໄດ້ຮັບຄວາມສົນໃຈ)"
  ],
  "words": [
   [
    "ຄວາມສຸກ",
    "happiness",
    "n",
    "khuam suk"
   ],
   [
    "ຄວາມສົນໃຈ",
    "attention, interest",
    "n",
    "khuam son chai"
   ],
   [
    "ຄວາມໜາ",
    "thickness",
    "n",
    "khuam na"
   ],
   [
    "ຄວາມແອອັດ",
    "overcrowding",
    "n",
    "khuam ae at"
   ],
   [
    "ການປິ່ນປົວ",
    "treatment, therapy",
    "n",
    "kan pinpua"
   ],
   [
    "ການສຸກເສີນ",
    "emergency",
    "n",
    "kan suksoen"
   ],
   [
    "ການບັນທຶກ",
    "recording",
    "n",
    "kan banthuek"
   ],
   [
    "ການຖ່າຍຮູບ",
    "photography",
    "n",
    "kan thai hup"
   ],
   [
    "ຜົນ",
    "result, effect",
    "n",
    "phon"
   ],
   [
    "ເຄຍຊີນ",
    "to get used to",
    "v",
    "khoei sin"
   ],
   [
    "ສະໜັບສະໜູນ",
    "to support",
    "v",
    "sanapsanun"
   ],
   [
    "ເຕັມໃຈ",
    "willing",
    "adj",
    "tem chai"
   ]
  ],
  "grammar": {
   "title": "Nominalisation with ການ and ຄວາມ",
   "summary": "ການປິ່ນປົວບໍ່ໄດ້ຜົນ means “The treatment didn't work”.",
   "body": [
    "**ຄວາມ** placed before an adjective or a verb of feeling makes an abstract noun: ສຸກ “happy” becomes **ຄວາມສຸກ** “happiness”. Lao often says “have happiness” where English says “be happy”: ຂ້ອຍມີຄວາມສຸກທີ່ມີຄົນເຕັມໃຈສະໜັບສະໜູນຂ້ອຍ (“I am happy that there are people willing to support me”).",
    "**ຄວາມ** also names measurable qualities: ໜາ “thick” becomes **ຄວາມໜາ** “thickness” in ເປືອກໂລກມີຄວາມໜາປະມານ 70 ກມ … (“The crust is about 70 km thick …”), and a state such as overcrowding becomes **ຄວາມແອອັດ**.",
    "**ການ** placed before a verb names the activity or event: ປິ່ນປົວ “to treat” becomes **ການປິ່ນປົວ** “treatment”: ການປິ່ນປົວບໍ່ໄດ້ຜົນ (“Therapy didn't work”). The noun can follow ແມ່ນ like any noun: ມັນແມ່ນການສຸກເສີນ (“It's an emergency”).",
    "Because they are nouns, these words can follow verbs and prepositions: ລາວເຄຍຊີນກັບການເຮັດວຽກຢູ່ໃນຫ້ອງການ (“He became accustomed to working in the office”), and ໄດ້ຮັບ **ຄວາມສົນໃຈ** “received attention” in ເວັບໄຊທ໌ເຫຼົ່ານີ້ໄດ້ຮັບຄວາມສົນໃຈຫຼາຍ ໂດຍສະເພາະໃນສະຖານສຶກສາ."
   ],
   "ex": [
    [
     "ຂ້ອຍມີຄວາມສຸກທີ່ມີຄົນເຕັມໃຈສະໜັບສະໜູນຂ້ອຍ.",
     "khoy mi khuam suk thi mi khon tem chai sanapsanun khoy. — I am happy that there are people willing to support me."
    ],
    [
     "ການປິ່ນປົວບໍ່ໄດ້ຜົນ",
     "kan pinpua bo dai phon — Therapy didn't work."
    ],
    [
     "ມັນແມ່ນການສຸກເສີນ",
     "man maen kan suksoen — It's an emergency."
    ],
    [
     "ລາວເຄຍຊີນກັບການເຮັດວຽກຢູ່ໃນຫ້ອງການ",
     "lao khoei sin kap kan het viak yu nai hong kan — He became accustomed to working in the office."
    ],
    [
     "ເວັບໄຊທ໌ເຫຼົ່ານີ້ໄດ້ຮັບຄວາມສົນໃຈຫຼາຍ ໂດຍສະເພາະໃນສະຖານສຶກສາ.",
     "vepsai lao ni dai hap khuam son chai lai doi sapho nai sathan suksa. — These websites have gotten a lot of attention, especially in the education setting."
    ],
    [
     "ເປືອກໂລກມີຄວາມໜາປະມານ 70 ກມ ຢູ່ຝາກທີ່ໃກ້ ແລະ ໜາ 100 ກມ ຢູ່ຝາກທີ່ໄກ.",
     "pueak lok mi khuam na pa man 70 kilomaet yu fak thi kâi lae na 100 kilomaet yu fak thi kai. — The crust is about 70 km thick on the near side and 100 km thick on the far side."
    ]
   ],
   "drills": [
    [
     "Say in Lao: Therapy didn't work.",
     [
      "ການປິ່ນປົວບໍ່ໄດ້ຜົນ"
     ]
    ],
    [
     "Say in Lao: It's an emergency.",
     [
      "ມັນແມ່ນການສຸກເສີນ"
     ]
    ],
    [
     "Say in Lao: He became accustomed to working in the office.",
     [
      "ລາວເຄຍຊີນກັບການເຮັດວຽກຢູ່ໃນຫ້ອງການ"
     ]
    ],
    [
     "Turn ສຸກ (happy) into the noun “happiness”.",
     [
      "ຄວາມສຸກ"
     ]
    ],
    [
     "Turn ປິ່ນປົວ (to treat) into the noun “treatment”.",
     [
      "ການປິ່ນປົວ"
     ]
    ],
    [
     "Say in Lao: I am happy that there are people willing to support me.",
     [
      "ຂ້ອຍມີຄວາມສຸກທີ່ມີຄົນເຕັມໃຈສະໜັບສະໜູນຂ້ອຍ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ຢູ່ໂຮງໝໍ",
   "lines": [
    [
     "A",
     "ຂໍໂທດ ຂ້ອຍຮູ້ສຶກເປັນໄຂ້",
     "khothot khoy hu suek pen khai — Excuse me, but I feel sick."
    ],
    [
     "B",
     "ເຈົ້າເມື່ອຍບໍ່?",
     "chao mueay bo? — Are you tired?"
    ],
    [
     "A",
     "ເມື່ອຍຫຼາຍ. ການປິ່ນປົວບໍ່ໄດ້ຜົນ.",
     "mueay lai. kan pinpua bo dai phon. — Very tired. The treatment didn't work."
    ],
    [
     "B",
     "ມັນແມ່ນການສຸກເສີນບໍ?",
     "man maen kan suksoen bo? — Is it an emergency?"
    ],
    [
     "A",
     "ບໍ່ແມ່ນ. ຂ້ອຍຍັງຕ້ອງເວົ້າກັບທ່ານ",
     "bo maen. khoy nyang tong vao kap than — No. I still need to talk to you."
    ],
    [
     "B",
     "ຂ້ອຍຮູ້ວ່ານີ້ສໍາຄັນສໍາລັບທ່ານ",
     "khoy hu va ni samkhan samlap than — I know that this is important to you."
    ],
    [
     "A",
     "ຂ້ອຍມີຄວາມສຸກທີ່ມີຄົນເຕັມໃຈສະໜັບສະໜູນຂ້ອຍ.",
     "khoy mi khuam suk thi mi khon tem chai sanapsanun khoy. — I am happy that there are people willing to support me."
    ]
   ],
   "qs": [
    {
     "q": "What does the patient say about the treatment?",
     "a": [
      "It didn't work",
      "it did not work"
     ]
    },
    {
     "q": "Is it an emergency?",
     "a": [
      "No",
      "no, it is not"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your work or studies: say what you have got used to, what has not worked, and what makes you happy, using nouns built with ການ and ຄວາມ.",
   "sub": "A good answer uses at least one ການ noun after a verb or preposition, at least one ຄວາມ noun, and contrasts difficulty with what makes you happy.",
   "use": [
    "ຄວາມສຸກ",
    "ເຄຍຊີນ",
    "ການປິ່ນປົວ"
   ],
   "model": [
    "ຂ້ອຍເປັນພະຍາບານ ແລະ ເຮັດວຽກຢູ່ໂຮງໝໍ. ຕອນທໍາອິດຂ້ອຍບໍ່ມັກວຽກນີ້, ແຕ່ດຽວນີ້ຂ້ອຍມັກ. ຂ້ອຍເຄຍຊີນກັບການເຮັດວຽກໃນຕອນກາງຄືນ. ບາງຄັ້ງການປິ່ນປົວບໍ່ໄດ້ຜົນ. ແຕ່ຂ້ອຍມີຄວາມສຸກທີ່ມີຄົນເຕັມໃຈສະໜັບສະໜູນຂ້ອຍ.",
    "The model places a ການ noun after ເຄຍຊີນກັບ and uses ມີຄວາມສຸກ for “be happy”."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ເພາະ, ຍ້ອນ, ຈຶ່ງ: cause and effect",
  "goal": "Explain causes and results, with the cause before or after the result and across sentences.",
  "can": [
   "Give a reason clause with ເພາະ",
   "Give a cause noun phrase with ຍ້ອນ",
   "Mark the result with ຈຶ່ງ after a cause or after ດັ່ງນັ້ນ"
  ],
  "words": [
   [
    "ຍ້ອນ",
    "because of",
    "prep",
    "nyon"
   ],
   [
    "ຈຶ່ງ",
    "therefore, so (before the result verb)",
    "adv",
    "chueng"
   ],
   [
    "ເພາະ",
    "because",
    "conj",
    "pho"
   ],
   [
    "ຊາວນາ",
    "farmer",
    "n",
    "sao na"
   ],
   [
    "ນາ",
    "rice field",
    "n",
    "na"
   ],
   [
    "ປາ",
    "fish",
    "n",
    "pa"
   ],
   [
    "ຕາຍ",
    "to die",
    "v",
    "tai"
   ],
   [
    "ສານພິດ",
    "toxin, poison",
    "n",
    "san phit"
   ],
   [
    "ເຂັມ",
    "needle",
    "n",
    "khem"
   ],
   [
    "ລອຍ",
    "to float, to swim",
    "v",
    "loi"
   ],
   [
    "ຄວາມກົດດັນ",
    "pressure",
    "n",
    "khuam kot dan"
   ],
   [
    "ເປັນໄປໄດ້",
    "possible",
    "adj",
    "pen pai dai"
   ]
  ],
  "grammar": {
   "title": "Cause and result: ເພາະ, ຍ້ອນ … ຈຶ່ງ",
   "summary": "ລາວອອກໄປນາເພາະລາວເປັນຊາວນາ means “He goes out to the rice field because he is a farmer”.",
   "body": [
    "When the result comes first, a full reason clause follows **ເພາະ** “because”: ລາວອອກໄປນາເພາະລາວເປັນຊາວນາ; ຂ້ອຍບໍ່ກິນເຂົ້າຢູ່ຮ້ານອາຫານນັ້ນເພາະມັນແພງ (“I don't eat at that restaurant because it's expensive”).",
    "**ຍ້ອນ** “because of” is followed by a noun phrase rather than a clause, very often an abstract noun with ຄວາມ: ເຂັມເຫຼັກລອຍຢູ່ເທິງໜ້ານໍ້າຍ້ອນຄວາມກົດດັນຂອງໜ້ານ້ຳ (“The steel needle floats … because of surface tension”), ປາມັກຕາຍຍ້ອນຄວາມເຂັ້ມຂຸ້ນສູງຂອງສານພິດທີ່ຢູ່ໃນນໍ້າ.",
    "When the cause comes first, open with **ຍ້ອນ** and put **ຈຶ່ງ** before the verb of the result: ຍ້ອນນຳຫຼັງຢູ່ເຈັດຄະແນນ, ຈອນສັນ (Johnson) ຈຶ່ງໄດ້ອັນດັບສອງ … (“Seven points behind, Johnson is second …”).",
    "Across sentences, **ດັ່ງນັ້ນ** (taught earlier) opens the new sentence and **ຈຶ່ງ** repeats the link inside it: ດັ່ງນັ້ນ, ມັນຈຶ່ງເປັນໄປໄດ້ວ່າເຄື່ອງໝາຍຖືກເພີ່ມເຂົ້າໄປໃນຮູບແບບຂອງປ້າຍສັນຍາລັກ (“So, it is likely that the notation was added simply as a label”)."
   ],
   "ex": [
    [
     "ລາວອອກໄປນາເພາະລາວເປັນຊາວນາ.",
     "lao ok pai na pho lao pen sao na. — He goes out to the rice field because he is a farmer."
    ],
    [
     "ຂ້ອຍບໍ່ກິນເຂົ້າຢູ່ຮ້ານອາຫານນັ້ນເພາະມັນແພງ.",
     "khoy bo kin khao yu han ahan nan pho man phaeng. — I don’t eat at that restaurant because it’s expensive."
    ],
    [
     "ເຂັມເຫຼັກລອຍຢູ່ເທິງໜ້ານໍ້າຍ້ອນຄວາມກົດດັນຂອງໜ້ານ້ຳ.",
     "khem lek loi yu thoeng na nam nyon khuam kot dan khong na nam. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "ປາມັກຕາຍຍ້ອນຄວາມເຂັ້ມຂຸ້ນສູງຂອງສານພິດທີ່ຢູ່ໃນນໍ້າ.",
     "pa mak tai nyon khuam khem khun sung khong san phit thi yu nai nam. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "ຍ້ອນນຳຫຼັງຢູ່ເຈັດຄະແນນ, ຈອນສັນ (Johnson) ຈຶ່ງໄດ້ອັນດັບສອງດ້ວຍຄະແນນ 2,243.",
     "nyon nam lang yu chet khanaen, chonsan chueng dai andap song duai khanaen 2,243. — Seven points behind, Johnson is second with 2,243."
    ],
    [
     "ດັ່ງນັ້ນ, ມັນຈຶ່ງເປັນໄປໄດ້ວ່າເຄື່ອງໝາຍຖືກເພີ່ມເຂົ້າໄປໃນຮູບແບບຂອງປ້າຍສັນຍາລັກ.",
     "dang nan, man chueng pen pai dai va khueang mai thuek phoem khao pai nai hup baep khong pai sanyalak. — So, it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Say in Lao: He goes out to the rice field because he is a farmer.",
     [
      "ລາວອອກໄປນາເພາະລາວເປັນຊາວນາ."
     ]
    ],
    [
     "Say in Lao: I don't eat at that restaurant because it's expensive.",
     [
      "ຂ້ອຍບໍ່ກິນເຂົ້າຢູ່ຮ້ານອາຫານນັ້ນເພາະມັນແພງ."
     ]
    ],
    [
     "Say in Lao: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "ປາມັກຕາຍຍ້ອນຄວາມເຂັ້ມຂຸ້ນສູງຂອງສານພິດທີ່ຢູ່ໃນນໍ້າ."
     ]
    ],
    [
     "Say in Lao: Many people don't think about them as dinosaurs because they have feathers and can fly.",
     [
      "ຫຼາຍຄົນບໍ່ຄິດວ່າພວກມັນແມ່ນໄດໂນເສົາເພາະວ່າພວກມັນມີຂົນ ແລະ ສາມາດບິນໄດ້."
     ]
    ],
    [
     "Give the Lao word for “because of” that is followed by a noun phrase.",
     [
      "ຍ້ອນ"
     ]
    ],
    [
     "Give the Lao word placed before the result verb, meaning “therefore, so”.",
     [
      "ຈຶ່ງ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ເປັນຫຍັງປາຕາຍ?",
   "lines": [
    [
     "A",
     "ພໍ່ເຈົ້າເຮັດວຽກຫຍັງ?",
     "pho chao het viak nyang? — What does your father do?"
    ],
    [
     "B",
     "ລາວເປັນຊາວນາ.",
     "lao pen sao na. — He is a farmer."
    ],
    [
     "A",
     "ເປັນຫຍັງລາວບໍ່ຢູ່ເຮືອນ?",
     "pen nyang lao bo yu huean? — Why isn't he at home?"
    ],
    [
     "B",
     "ລາວອອກໄປນາເພາະລາວເປັນຊາວນາ.",
     "lao ok pai na pho lao pen sao na. — He goes out to the rice field because he is a farmer."
    ],
    [
     "A",
     "ເປັນຫຍັງປາໃນນາຕາຍຫຼາຍ?",
     "pen nyang pa nai na tai lai? — Why are so many fish in the field dying?"
    ],
    [
     "B",
     "ປາມັກຕາຍຍ້ອນຄວາມເຂັ້ມຂຸ້ນສູງຂອງສານພິດທີ່ຢູ່ໃນນໍ້າ.",
     "pa mak tai nyon khuam khem khun sung khong san phit thi yu nai nam. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "A",
     "ດັ່ງນັ້ນ ພວກເຮົາຈຶ່ງບໍ່ກິນປານີ້.",
     "dang nan phuak hao chueng bo kin pa ni. — So we don't eat this fish."
    ]
   ],
   "qs": [
    {
     "q": "Why is B's father not at home?",
     "a": [
      "He has gone out to the rice field because he is a farmer",
      "he is in the rice field"
     ]
    },
    {
     "q": "Why do the fish die?",
     "a": [
      "Because of the toxin in the water",
      "toxin in the water"
     ]
    }
   ]
  },
  "text": {
   "title": "ຊາວນາ ແລະ ນໍ້າ",
   "kind": "Story",
   "paras": [
    [
     "ລາວອອກໄປນາເພາະລາວເປັນຊາວນາ. ລາວເຮັດວຽກໜັກທຸກໆມື້.",
     "lao ok pai na pho lao pen sao na. lao het viak nak thuk thuk mue. — He goes out to the rice field because he is a farmer. He works hard every day."
    ],
    [
     "ປີນີ້ປາໃນນາຕາຍຫຼາຍ. ປາມັກຕາຍຍ້ອນຄວາມເຂັ້ມຂຸ້ນສູງຂອງສານພິດທີ່ຢູ່ໃນນໍ້າ.",
     "pi ni pa nai na tai lai. pa mak tai nyon khuam khem khun sung khong san phit thi yu nai nam. — This year many fish in the field died. Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "ຍ້ອນສານພິດໃນນໍ້າ, ລາວຈຶ່ງບໍ່ຂາຍປາຢູ່ຕະຫຼາດ. ດຽວນີ້ລາວຂາຍໝາກໄມ້ຢູ່ຕະຫຼາດ.",
     "nyon san phit nai nam, lao chueng bo khai pa yu talat. dio ni lao khai mak mai yu talat. — Because of the toxin in the water, he does not sell fish at the market. Now he sells fruit at the market."
    ]
   ],
   "qs": [
    {
     "q": "Why did the fish die?",
     "a": [
      "Because of the toxin in the water",
      "toxin"
     ]
    },
    {
     "q": "What does the farmer sell now?",
     "a": [
      "Fruit",
      "fruit at the market"
     ]
    }
   ]
  }
 }
]);
