import { advBlock } from './_adv.js';

// Uzbek B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UZ = advBlock('uz', 27, [
 {
  "level": "A2",
  "title": "Bora olamanmi? Can, can't and may I",
  "goal": "Say what you and others can and cannot do, and ask permission politely, including on the phone.",
  "can": [
   "Say what someone can do with -a oladi: U gapira oladi",
   "Say can't with -olmaydi / -olmaysan: Pul yeyolmaysan",
   "Ask permission with -a olamanmi?: Favvoraga bora olamanmi?"
  ],
  "words": [
   [
    "gapira oladi",
    "he or she can speak",
    "phrase"
   ],
   [
    "kelolasan",
    "you can come",
    "v"
   ],
   [
    "yeyolmaysan",
    "you can't eat",
    "v"
   ],
   [
    "gapirolmaydi",
    "he or she cannot speak",
    "v"
   ],
   [
    "bora olamanmi",
    "may I go",
    "phrase"
   ],
   [
    "xabar qoldirolamanmi",
    "can I leave a message",
    "phrase"
   ],
   [
    "pasaytira olamanmi",
    "may I turn down",
    "phrase"
   ],
   [
    "televizor",
    "television",
    "n"
   ],
   [
    "favvora",
    "fountain",
    "n"
   ],
   [
    "ovoz",
    "sound, voice",
    "n"
   ],
   [
    "chaqaloq",
    "baby",
    "n"
   ],
   [
    "mumkin emas",
    "not allowed, you may not",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Ability and permission: -a oladi, -olmaydi, -a olamanmi?",
   "summary": "Add -a oladi to a verb stem to say 'can': U gapira oladi (She can speak).",
   "body": [
    "To say that someone **can** do something, Uzbek takes the verb stem, adds **-a** and then the verb **olmoq** (literally 'to take', as in Men kitobni oldim, I took the book) with the normal present-future endings. So gapir- (speak) becomes **gapira oladi**: U gapira oladi (She can speak).",
    "In speech and in much writing the two parts fuse into one word: kel- (come) + **-olasan** gives **kelolasan**, as in Sen ham kelolasan (You can come, too). The corpus shows both spellings for the same meaning, for example the baby sentence with **gapira olmaydi** and with **gapirolmaydi** (cannot speak).",
    "For **can't**, use the negative of olmoq: **-olmaysan**, **-olmaydi**. After a vowel the stem takes **-y-**: ye- (eat) gives **yeyolmaysan**, as in Pul yeyolmaysan (You can't eat money).",
    "To **ask permission**, use the 'I' form with the question particle **-mi**: **Favvoraga bora olamanmi?** (May I go to the fountain?), **Televizorning ovozini pasaytira olamanmi?** (May I turn down the TV?). On the phone: **Xabar qoldirolamanmi?** (Can I leave a message?).",
    "A firm refusal is **Mumkin emas!** (You may not! Don't!); a friendly yes is **Kiring!** (Come on in!) or **Marhamat**."
   ],
   "ex": [
    [
     "U gapira oladi.",
     "She can speak."
    ],
    [
     "Sen ham kelolasan.",
     "You can come, too."
    ],
    [
     "Pul yeyolmaysan.",
     "You can't eat money."
    ],
    [
     "Favvoraga bora olamanmi?",
     "May I go to the fountain?"
    ],
    [
     "Televizorning ovozini pasaytira olamanmi?",
     "May I turn down the TV?"
    ],
    [
     "Xabar qoldirolamanmi?",
     "Can I leave a message?"
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: She can speak.",
     [
      "U gapira oladi."
     ]
    ],
    [
     "Tell a friend (sen) in Uzbek: You can come, too.",
     [
      "Sen ham kelolasan."
     ]
    ],
    [
     "Ask in Uzbek: May I go to the fountain?",
     [
      "Favvoraga bora olamanmi?"
     ]
    ],
    [
     "On the phone, ask in Uzbek: Can I leave a message?",
     [
      "Xabar qoldirolamanmi?"
     ]
    ],
    [
     "Tell a friend (sen) in Uzbek: You can't eat money.",
     [
      "Pul yeyolmaysan."
     ]
    ],
    [
     "Ask in Uzbek: May I turn down the TV?",
     [
      "Televizorning ovozini pasaytira olamanmi?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Telefonda: leaving a message",
   "lines": [
    [
     "A",
     "Assalomu alaykum! Tom bormi?",
     "Hello! Is Tom there?"
    ],
    [
     "B",
     "Yo'q, Tom uyda emas.",
     "No, Tom is not at home."
    ],
    [
     "A",
     "Xabar qoldirolamanmi?",
     "Can I leave a message?"
    ],
    [
     "B",
     "Ha, marhamat.",
     "Yes, go ahead."
    ],
    [
     "A",
     "Men ertaga kelmayman. Telefon raqamim 9876-5432.",
     "I shall not be able to come tomorrow. My telephone number is 9876-5432."
    ],
    [
     "B",
     "Tushunaman. Men Tomga aytaman.",
     "I see. I will tell Tom."
    ],
    [
     "A",
     "Rahmat! Xayr!",
     "Thanks! Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Is Tom at home?",
     "a": [
      "No",
      "No, he is not"
     ]
    },
    {
     "q": "What does the caller ask to do?",
     "a": [
      "Leave a message",
      "To leave a message"
     ]
    },
    {
     "q": "What will the caller not be able to do tomorrow?",
     "a": [
      "Come",
      "Come tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "Mening do'stim",
   "kind": "Story",
   "paras": [
    [
     "Men Toshkentda yashayman. Men o'zbekcha gapiraman. Qozoq tilini o'rganmoqchiman.",
     "I live in Tashkent. I speak Uzbek. I want to learn Kazakh."
    ],
    [
     "Mening bir do'stim bor. U Buxoroda yashaydi. U ingliz tilida gapira oladi.",
     "I have a friend. He lives in Bukhara. He can speak English."
    ],
    [
     "Do'stim menga telefon qildi. «Sen ham kelolasan», dedi u. Men ertaga maktabga boraman, lekin keyin Buxoroga boraman.",
     "My friend called me. \"You can come, too,\" he said. Tomorrow I will go to school, but then I will go to Bukhara."
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer live?",
     "a": [
      "In Tashkent",
      "Tashkent"
     ]
    },
    {
     "q": "Which language can the friend speak?",
     "a": [
      "English"
     ]
    },
    {
     "q": "What did the friend say on the phone?",
     "a": [
      "You can come, too",
      "That the writer can come too"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your friend is not at home, so you leave a phone message (6–8 sentences). Ask whether you can leave a message, say what you cannot do tomorrow, and tell your friend they can come to you.",
   "sub": "A greeting, a permission question with -olamanmi, one can't sentence, one can sentence, your phone number and a goodbye.",
   "use": [
    "xabar qoldirolamanmi",
    "kelolasan"
   ],
   "model": [
    "Assalomu alaykum! Xabar qoldirolamanmi? Bu xabar Tom uchun. Salom, Tom! Men ertaga kelolmayman, chunki ishim bor. Sen ham kelolasan: mening uyim bu qishloqda. Seni kutaman. Telefon raqamim 9876-5432. Rahmat! Xayr!",
    "The model asks permission before leaving the message (qoldirolamanmi), then uses a can't form (kelolmayman) and a can form (kelolasan) for the friend."
   ]
  }
 },
 {
  "level": "B1",
  "title": "…-ganini aytdi: reporting what people said",
  "goal": "Report statements, questions and thoughts with dedi, -ganini aytdi, -ligini ayt and menimcha.",
  "can": [
   "Quote speech with dedi: …, dedi u",
   "Report a statement with -ganini aytdi: nimadir topishganini aytishdi",
   "Report a question with -ligini and give an opinion with menimcha"
  ],
  "words": [
   [
    "dedi",
    "said",
    "v"
   ],
   [
    "aytdi",
    "said, told",
    "v"
   ],
   [
    "aytib bermoq",
    "to tell, to explain",
    "v"
   ],
   [
    "menimcha",
    "I think, in my opinion",
    "phrase"
   ],
   [
    "nimadir",
    "something",
    "n"
   ],
   [
    "topmoq",
    "to find",
    "v"
   ],
   [
    "hayratda",
    "in shock, amazed",
    "adj"
   ],
   [
    "shunchaki",
    "simply, just",
    "adv"
   ],
   [
    "olimlar",
    "scientists",
    "n"
   ],
   [
    "portlash",
    "explosion",
    "n"
   ],
   [
    "kimligini",
    "who someone is",
    "phrase"
   ],
   [
    "hali ham",
    "still",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reported speech: dedi, -ganini aytdi, -ligini",
   "summary": "Report a statement with -ganini aytdi: Ular menga nimadir topishganini aytishdi (They told me that they found something).",
   "body": [
    "For **direct speech**, give the words in quotation marks and put **dedi** (said) after them, followed by the speaker: \"Hammamiz, shunchaki hayratda edik\", **dedi ona** (\"We were all simply in shock,\" the mother stated). The speaker can also be a pronoun: U WiFi eshik qo'ng'irog'ini yasadi, **dedi u** (He built a WiFi door bell, he said).",
    "For **indirect speech**, the reported verb becomes a **-gan** form with a possessive ending and the object ending **-ni**, and **aytdi** follows: Ular menga nimadir **topishganini aytishdi** (They told me that they found something). The person told stands in the dative: **menga** (to me).",
    "The same pattern works with bo'l- (be): Olimlar to'qnashuv oqibatida sodir bo'lgan portlash ulkan **bo'lganini aytadi** (Scientists say the explosion caused by the collision was massive). Here the present-future **aytadi** reports what scientists say in general.",
    "A reported **question** or identity uses **-ligini**: Do'stlaring **kimligini** ayt, shunda men **kimligingni** aytaman (Tell me who your friends are, and I will tell you who you are).",
    "To ask what someone said, use **aytib bermoq** (tell, explain): Shifokor sizga nima **aytib berdi**? (What did the doctor tell you?). To give your own view, start with **Menimcha,** (I think): Menimcha, Tom hali ham uyda."
   ],
   "ex": [
    [
     "\"Hammamiz, shunchaki hayratda edik\", dedi ona.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "Ular menga nimadir topishganini aytishdi.",
     "They told me that they found something."
    ],
    [
     "Olimlar to'qnashuv oqibatida sodir bo'lgan portlash ulkan bo'lganini aytadi.",
     "Scientists say the explosion caused by the collision was massive."
    ],
    [
     "Do'stlaring kimligini ayt, shunda men kimligingni aytaman.",
     "Tell me who your friends are, and I will tell you who you are."
    ],
    [
     "Shifokor sizga nima aytib berdi?",
     "What did the doctor tell you?"
    ],
    [
     "Menimcha, Tom hali ham uyda.",
     "I think Tom is still at home."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: They told me that they found something.",
     [
      "Ular menga nimadir topishganini aytishdi."
     ]
    ],
    [
     "Ask in Uzbek (polite siz): What did the doctor tell you?",
     [
      "Shifokor sizga nima aytib berdi?"
     ]
    ],
    [
     "Ask in Uzbek (informal sen): What did the doctor tell you?",
     [
      "Shifokor senga nima aytib berdi?"
     ]
    ],
    [
     "Say in Uzbek: I think Tom is still at home.",
     [
      "Menimcha, Tom hali ham uyda."
     ]
    ],
    [
     "Say in Uzbek: Tom explained it to me.",
     [
      "Tom menga uni aytdi."
     ]
    ],
    [
     "Translate the proverb: Tell me who your friends are, and I will tell you who you are.",
     [
      "Do'stlaring kimligini ayt, shunda men kimligingni aytaman."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Shifokor nima dedi?",
   "lines": [
    [
     "A",
     "Shifokor senga nima aytib berdi?",
     "What did the doctor tell you?"
    ],
    [
     "B",
     "Tom menga uni aytdi.",
     "Tom explained it to me."
    ],
    [
     "A",
     "Tom qayerda?",
     "Where is Tom?"
    ],
    [
     "B",
     "Menimcha, Tom hali ham uyda.",
     "I think Tom is still at home."
    ],
    [
     "A",
     "Ular nima dedi?",
     "What did they say?"
    ],
    [
     "B",
     "Ular menga nimadir topishganini aytishdi.",
     "They told me that they found something."
    ]
   ],
   "qs": [
    {
     "q": "Who explained things to B?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Where does B think Tom is?",
     "a": [
      "At home",
      "Still at home"
     ]
    },
    {
     "q": "What did they tell B?",
     "a": [
      "That they found something",
      "They found something"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yetib kelganida: telling events in order",
  "goal": "Narrate past events in sequence with -ganida, -dan keyin, -gandan so'ng, keyinchalik and -gacha.",
  "can": [
   "Say when something happened with -ganida: yetib kelganida",
   "Say after with -dan keyin and -ganingdan so'ng",
   "Order a story with keyin, keyinchalik and -gacha"
  ],
  "words": [
   [
    "keyin",
    "then, after",
    "adv"
   ],
   [
    "so'ng",
    "after, then",
    "adv"
   ],
   [
    "keyinchalik",
    "later, afterwards",
    "adv"
   ],
   [
    "yetib kelmoq",
    "to arrive",
    "v"
   ],
   [
    "yoshligida",
    "when he or she was young",
    "phrase"
   ],
   [
    "kosmonavt",
    "astronaut",
    "n"
   ],
   [
    "mutasaddi",
    "official",
    "n"
   ],
   [
    "xonadon",
    "apartment, home",
    "n"
   ],
   [
    "portladi",
    "exploded",
    "v"
   ],
   [
    "tugatmoq",
    "to finish",
    "v"
   ],
   [
    "bultur",
    "last year",
    "adv"
   ],
   [
    "taksi haydovchisi",
    "taxi driver",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: -ganida, -dan keyin, -gacha",
   "summary": "Use -ganida for 'when': Mutasaddi yetib kelganida kvartira portladi (When the official arrived, the apartment exploded).",
   "body": [
    "To say **when** one event happened, put the first verb in **-gan**, add the possessive **-i** and the locative **-da**: kel- → **kelganida**. Mutasaddi yetib **kelganida** kvartira portladi (When the official arrived, the apartment exploded). The same form works with bo'l-: qalam paydo **bo'lganida** (when the pencil came out).",
    "To say **after** a noun, use **-dan keyin**: Piket Jr 2009-yilgi Vengriya **Gran-prisidan keyin** ishdan bo'shatildi (Piquet Jr. was sacked after the 2009 Hungarian Grand Prix). After an action, use -gan + possessive + **-dan so'ng**: Bu ishni **tugatganingdan so'ng** uyga keta olasan (You can go home after you have finished this work).",
    "To move a story on, start a sentence with **Keyin** (Then): Keyin Wherling Dervishes sahnaga chiqdi. For a later stage, use **keyinchalik** (later): U keyinchalik Kembrijdagi Addenbruk shifoxonasiga ko'chirildi (He was later moved to Addenbrooke's Hospital in Cambridge).",
    "For **until**, add **-gacha** to the end point: U ularga 1945-yilda qo'shildi va **1958-yilgacha** turdi (He joined them in 1945 and stayed until 1958). For a stage of life, use a noun with possessive + -da: Tom **yoshligida** kosmonavt bo'lishni xohlagan (Tom wanted to be an astronaut when he was young)."
   ],
   "ex": [
    [
     "Mutasaddi yetib kelganida kvartira portladi.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Shu tarzda, qalam paydo bo'lganida ko'pchilik uchun yaxshi do'st edi.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Bu ishni tugatganingdan so'ng uyga keta olasan.",
     "You can go home after you have finished this work."
    ],
    [
     "Piket Jr 2009-yilgi Vengriya Gran-prisidan keyin ishdan bo'shatildi.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "U ularga 1945-yilda qo'shildi va 1958-yilgacha turdi.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "U keyinchalik Kembrijdagi Addenbruk shifoxonasiga ko'chirildi.",
     "He was later moved to Addenbrooke's Hospital in Cambridge."
    ]
   ],
   "drills": [
    [
     "Translate: When the official arrived, the apartment exploded.",
     [
      "Mutasaddi yetib kelganida kvartira portladi."
     ]
    ],
    [
     "Tell a friend (sen) in Uzbek: You can go home after you have finished this work.",
     [
      "Bu ishni tugatganingdan so'ng uyga keta olasan."
     ]
    ],
    [
     "Translate: He joined them in 1945 and stayed until 1958.",
     [
      "U ularga 1945-yilda qo'shildi va 1958-yilgacha turdi."
     ]
    ],
    [
     "Translate: Tom wanted to be an astronaut when he was young.",
     [
      "Tom yoshligida kosmonavt bo'lishni xohlagan."
     ]
    ],
    [
     "Translate: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "Piket Jr 2009-yilgi Vengriya Gran-prisidan keyin ishdan bo'shatildi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nima bo'ldi?",
   "lines": [
    [
     "A",
     "Nima bo'ldi?",
     "What's the matter?"
    ],
    [
     "B",
     "Mutasaddi yetib kelganida kvartira portladi.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "A",
     "Xonadon ichkarisida kim bor edi?",
     "Who was inside the apartment?"
    ],
    [
     "B",
     "Xonadon ichkarisida hech kimsa yo'q edi.",
     "No one was inside the apartment."
    ],
    [
     "A",
     "Keyin nima bo'ldi?",
     "What happened then?"
    ],
    [
     "B",
     "Keyin politsiya keldi.",
     "Then the police came."
    ]
   ],
   "qs": [
    {
     "q": "When did the apartment explode?",
     "a": [
      "When the official arrived",
      "As the official arrived"
     ]
    },
    {
     "q": "Was anyone inside?",
     "a": [
      "No",
      "No one was inside"
     ]
    },
    {
     "q": "Who came after that?",
     "a": [
      "The police"
     ]
    }
   ]
  },
  "text": {
   "title": "Tomning hayoti",
   "kind": "Story",
   "paras": [
    [
     "Tom yoshligida kosmonavt bo'lishni xohlagan. Keyinchalik u taksi haydovchisi bo'lib ishladi.",
     "Tom wanted to be an astronaut when he was young. Later he worked as a taxi driver."
    ],
    [
     "Bir kuni u Ashxobodga bordi. U yetib kelganida shahar juda katta edi. Keyin u Buxoroga bordi.",
     "One day he went to Ashgabat. When he arrived, the city was very big. Then he went to Bukhara."
    ],
    [
     "Bultur u kasal bo'ldi. Shundan keyin u Buxoroda yashaydi.",
     "Last year he fell ill. Since then he has lived in Bukhara."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom want to be when he was young?",
     "a": [
      "An astronaut",
      "Astronaut"
     ]
    },
    {
     "q": "What job did Tom do later?",
     "a": [
      "Taxi driver",
      "He was a taxi driver"
     ]
    },
    {
     "q": "Where does Tom live now?",
     "a": [
      "In Bukhara",
      "Bukhara"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ko'rgan edim: experiences and results",
  "goal": "Talk about experiences and results with -ganman, -gan, -gan edim, allaqachon and -ib qo'ydim.",
  "can": [
   "Say what you have done before with -ganman and -gan edim: ishlaganman, ko'rgan edim",
   "Report a result with -gan and allaqachon: To'ti o'lgan",
   "Report an unwanted result with -ib qo'ydim: yo'qotib qo'ydim"
  ],
  "words": [
   [
    "allaqachon",
    "already",
    "adv"
   ],
   [
    "bungacha",
    "before this",
    "adv"
   ],
   [
    "ishlaganman",
    "I have worked",
    "v"
   ],
   [
    "ko'rgan edim",
    "I had seen",
    "phrase"
   ],
   [
    "uylangan",
    "married",
    "adj"
   ],
   [
    "yo'qotib qo'ydim",
    "I have lost",
    "phrase"
   ],
   [
    "tanlamoq",
    "to choose",
    "v"
   ],
   [
    "sotmoq",
    "to sell",
    "v"
   ],
   [
    "to'ti",
    "parrot",
    "n"
   ],
   [
    "ofitsiant",
    "waiter",
    "n"
   ],
   [
    "tasodifan",
    "by accident",
    "adv"
   ],
   [
    "mehmonxona",
    "hotel",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experience and result: -ganman, -gan, -gan edim",
   "summary": "Use -gan edim for an earlier experience: Men oldin uni ko'rgan edim (I've seen her before).",
   "body": [
    "To say that you **have done** something at some point, add **-gan** and the personal ending to the verb: ishla- → **ishlaganman** (I have worked). Bungacha men taksi haydovchisi bo'lib **ishlaganman** (Before this, I worked as a cab driver).",
    "With a third-person subject, the bare **-gan** form states a result: **To'ti o'lgan** (The parrot is dead). The corpus also gives Tom barcha mol-mulkini **sotgan** beside the simple past Tom barcha mol-mulkini **sotdi**, both translated 'Tom sold all his property'.",
    "**-gan edim** looks back from the past or at an earlier experience, often with **oldin** (before): Men oldin uni **ko'rgan edim** (I've seen her before); O'sha vaqtda **uylangan edim** (I was married at that time).",
    "**Allaqachon** (already) often goes with -ib bo'lgan, 'has finished doing': Tom allaqachon o'z davomchisini **tanlab bo'lgan** (Tom has already chosen his successor). A completed, often unwelcome result uses **-ib qo'ydi**: Men pasportimni **yo'qotib qo'ydim**! (I've lost my passport!)",
    "For 'haven't', the plain negative past is used: Ular Tomni **topmadilar** (They haven't found Tom). To ask about a past state, add -mi to emas with -ding: Sen o'qituvchi **emasmiding**? (Didn't you use to be a teacher?)"
   ],
   "ex": [
    [
     "Bungacha men taksi haydovchisi bo'lib ishlaganman.",
     "Before this, I worked as a cab driver."
    ],
    [
     "To'ti o'lgan.",
     "The parrot is dead."
    ],
    [
     "Men oldin uni ko'rgan edim.",
     "I've seen her before."
    ],
    [
     "Tom allaqachon o'z davomchisini tanlab bo'lgan.",
     "Tom has already chosen his successor."
    ],
    [
     "Men pasportimni yo'qotib qo'ydim!",
     "I've lost my passport!"
    ],
    [
     "Ular Tomni topmadilar.",
     "They haven't found Tom."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: I've seen her before.",
     [
      "Men oldin uni ko'rgan edim.",
      "Oldin uni ko'rgan edim."
     ]
    ],
    [
     "Say in Uzbek: Tom has already chosen his successor.",
     [
      "Tom allaqachon o'z davomchisini tanlab bo'lgan."
     ]
    ],
    [
     "Exclaim in Uzbek: I've lost my passport!",
     [
      "Men pasportimni yo'qotib qo'ydim!"
     ]
    ],
    [
     "Say in Uzbek: The parrot is dead.",
     [
      "To'ti o'lgan."
     ]
    ],
    [
     "Say in Uzbek: I was married at that time.",
     [
      "O'sha vaqtda uylangan edim."
     ]
    ],
    [
     "Ask a friend (sen) in Uzbek: Didn't you use to be a teacher?",
     [
      "Sen o'qituvchi emasmiding?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mehmonxonada",
   "lines": [
    [
     "A",
     "Men pasportimni yo'qotib qo'ydim!",
     "I've lost my passport!"
    ],
    [
     "B",
     "Mehmonxonada ko'rdingizmi?",
     "Did you see it in the hotel?"
    ],
    [
     "A",
     "Ha, men oldin uni mehmonxonada ko'rgan edim.",
     "Yes, I had seen it in the hotel before."
    ],
    [
     "B",
     "Politsiya nima dedi?",
     "What did the police say?"
    ],
    [
     "A",
     "Ular hali ham topmadilar.",
     "They still haven't found it."
    ],
    [
     "B",
     "Xavotir olmang. Ko'rasiz.",
     "Don't worry. You will see."
    ]
   ],
   "qs": [
    {
     "q": "What has A lost?",
     "a": [
      "A passport",
      "The passport",
      "Passport"
     ]
    },
    {
     "q": "Where had A seen it before?",
     "a": [
      "In the hotel",
      "At the hotel"
     ]
    },
    {
     "q": "Have the police found it?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80–150 words) about jobs and experiences you have had: what you did before, what you had already done at some point, and one thing that has happened to you.",
   "sub": "At least one -ganman form, one -gan edim form, allaqachon or bungacha, and a past-tense sentence about a job.",
   "use": [
    "bungacha",
    "allaqachon",
    "ishlaganman"
   ],
   "model": [
    "Men Toshkentda yashayman va hozir oshpaz bo'lib ishlayman. Bungacha men taksi haydovchisi bo'lib ishlaganman. Undan oldin men uch yil ofitsiant bo'lib ishladim. O'sha vaqtda uylangan edim va bir qizim bor edi. Men ingliz tilini maktabda o'rgangan edim, shuning uchun mehmonlar bilan gaplashish oson edi. Yigirma besh yoshda men allaqachon ikki kasbni o'rgangan edim. O'tgan yili men Buxoroga bordim. U yerda bir muammo bo'ldi: pasportimni yo'qotib qo'ydim! Men juda qo'rqdim, lekin bir odam uni topdi va menga berdi. Men oldin uni ko'rgan edim: u ham taksi haydovchisi bo'lib ishlagan. Endi u mening yaxshi do'stim.",
    "The model sets the time frame with bungacha, then contrasts -ganman (experience) with -gan edim (earlier state) and the simple past."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sababli, tufayli: giving causes",
  "goal": "Give causes and reasons with sababli, tufayli, -ganidan, shu sababli and chunki, and ask nima uchun.",
  "can": [
   "Say 'because of' with a noun + sababli / tufayli",
   "Give a reason clause with -gani sababli and -ganidan",
   "Link sentences with shu sababli and ask with nima uchun"
  ],
  "words": [
   [
    "sababli",
    "because of",
    "prep"
   ],
   [
    "tufayli",
    "due to, because of",
    "prep"
   ],
   [
    "shu sababli",
    "for that reason, so",
    "phrase"
   ],
   [
    "nima uchun",
    "why",
    "phrase"
   ],
   [
    "rad etmoq",
    "to refuse",
    "v"
   ],
   [
    "tarangligi",
    "its tension",
    "n"
   ],
   [
    "igna",
    "needle",
    "n"
   ],
   [
    "suzmoq",
    "to float, to swim",
    "v"
   ],
   [
    "baliqlar",
    "fish (plural)",
    "n"
   ],
   [
    "yo'lovchilar",
    "passengers",
    "n"
   ],
   [
    "sayt",
    "website",
    "n"
   ],
   [
    "yangilamaysiz",
    "you do not update",
    "v"
   ]
  ],
  "grammar": {
   "title": "Giving causes: sababli, tufayli, -ganidan",
   "summary": "Put sababli or tufayli after a noun for 'because of': Suv yuzasining tarangligi tufayli po'lat igna uning ustida suzadi (The steel needle floats on top of the water because of surface tension).",
   "body": [
    "**Sababli** and **tufayli** follow a noun phrase and mean 'because of': Suv yuzasining tarangligi **tufayli** po'lat igna uning ustida suzadi (The steel needle floats on top of the water because of surface tension); Aksar holatlarda baliqlar suvdagi toksik moddalarning yuqori darajasi **sababli** o'ladi (Fish often die because of the high concentrations of the toxin in the waters).",
    "To give a whole clause as the cause, turn its verb into **-gan** + possessive and add sababli: Oklend ikkita portni aylanib **o'tgani sababli** ko'p sonli plyajlarga ega (There are many beaches, due to Auckland's straddling of two harbours).",
    "**-ganidan** (from the fact that) also gives a reason: Juda antigigiyenik **bo'lganidan** jamoat hojatxonalaridan foydalanishni rad etaman (I refuse to use public restrooms, as they are very unhygienic).",
    "To link two sentences, use **shu sababli** (for that reason): Bu tamaddun Hind daryosi havzasida gullab-yashnadi, **shu sababli** uning nomini oldi (This civilisation flourished in the Indus river basin, and for that reason took its name). After the result, **chunki** gives the reason: Yo'lovchilarga suv berildi, **chunki** ular 90 (F) daraja issiqda kutayotgan edi.",
    "To ask why, use **nima uchun** or **nega**: **Nima uchun** siz saytingizni yangilamaysiz? (Why don't you update your website?)"
   ],
   "ex": [
    [
     "Suv yuzasining tarangligi tufayli po'lat igna uning ustida suzadi.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Aksar holatlarda baliqlar suvdagi toksik moddalarning yuqori darajasi sababli o'ladi.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Juda antigigiyenik bo'lganidan jamoat hojatxonalaridan foydalanishni rad etaman.",
     "I refuse to use public restrooms, as they are very unhygienic."
    ],
    [
     "Yo'lovchilarga suv berildi, chunki ular 90 (F) daraja issiqda kutayotgan edi.",
     "Passengers were given water as they were waiting in 90(F)-degree heat."
    ],
    [
     "Nima uchun siz saytingizni yangilamaysiz?",
     "Why don't you update your website?"
    ]
   ],
   "drills": [
    [
     "Translate: The steel needle floats on top of the water because of surface tension.",
     [
      "Suv yuzasining tarangligi tufayli po'lat igna uning ustida suzadi."
     ]
    ],
    [
     "Translate: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Aksar holatlarda baliqlar suvdagi toksik moddalarning yuqori darajasi sababli o'ladi."
     ]
    ],
    [
     "Ask in Uzbek (siz): Why don't you update your website?",
     [
      "Nima uchun siz saytingizni yangilamaysiz?"
     ]
    ],
    [
     "Translate: I refuse to use public restrooms, as they are very unhygienic.",
     [
      "Juda antigigiyenik bo'lganidan jamoat hojatxonalaridan foydalanishni rad etaman."
     ]
    ],
    [
     "Translate: Passengers were given water as they were waiting in 90(F)-degree heat.",
     [
      "Yo'lovchilarga suv berildi, chunki ular 90 (F) daraja issiqda kutayotgan edi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nima uchun?",
   "lines": [
    [
     "A",
     "Nima uchun siz saytingizni yangilamaysiz?",
     "Why don't you update your website?"
    ],
    [
     "B",
     "Men kasal bo'ldim, shu sababli vaqtim yo'q edi.",
     "I fell ill, so I had no time."
    ],
    [
     "A",
     "Hozir qanday?",
     "And how is it now?"
    ],
    [
     "B",
     "Yaxshiman, rahmat. Endi vaqtim bor.",
     "I'm fine, thanks. Now I have time."
    ],
    [
     "A",
     "Yaxshi! Sizni kutaman.",
     "Good! I'll wait for you."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B update the website?",
     "a": [
      "B fell ill and had no time",
      "Because B was ill",
      "No time"
     ]
    },
    {
     "q": "Does B have time now?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dastlab, -dan avval, orqali: describing a procedure",
  "goal": "Describe a procedure step by step with dastlab, avval, -ishdan avval, -masdan, orqali and -ish kerak.",
  "can": [
   "Give impersonal steps with -ish kerak and -ilishi kerak",
   "Order steps with dastlab, avval and -ishdan avval / -masdan",
   "Say how something is done with orqali"
  ],
  "words": [
   [
    "dastlab",
    "first, at first",
    "adv"
   ],
   [
    "avval",
    "first, before",
    "adv"
   ],
   [
    "orqali",
    "through, by means of",
    "prep"
   ],
   [
    "bevosita",
    "directly",
    "adv"
   ],
   [
    "bron qilmoq",
    "to book, to reserve",
    "v"
   ],
   [
    "aviakompaniya",
    "airline",
    "n"
   ],
   [
    "buyurtma",
    "order, reservation",
    "n"
   ],
   [
    "o'chirish",
    "switching off",
    "n"
   ],
   [
    "uzish",
    "disconnecting",
    "n"
   ],
   [
    "pishiriladi",
    "is cooked",
    "v"
   ],
   [
    "qaynashi",
    "its boiling",
    "n"
   ],
   [
    "yaroqli",
    "valid",
    "adj"
   ],
   [
    "izlamasdan",
    "without searching",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing a procedure: dastlab, -ishdan avval, -masdan, orqali",
   "summary": "Give an impersonal first step with dastlab + -ish kerak: Dastlab, chiroqning elektr kalitini o'chirish yoki kabelni uzish kerak (First, the switch for the light fixture needs to be turned off or the cable disconnected).",
   "body": [
    "Instructions that apply to anyone use a verbal noun in **-ish** with **kerak** (is needed): **Dastlab**, chiroqning elektr kalitini **o'chirish** yoki kabelni **uzish kerak**. With a passive stem the step is even more impersonal: Ruxsatnomalarga avvaldan buyurtma **berilishi kerak** (Permits must be reserved in advance).",
    "**Dastlab** and **avval** mark the first step: Qurbonni tekshirish uchun siz xavfsizligingizga ishonch hosil qilish maqsadida **avval** voqea sodir bo'lgan joyni o'rganishingiz kerak (To check the victim, you must first survey the scene to ensure your safety).",
    "**-ishdan avval** means 'before doing': Triseratoplar daraxt tanasini **yeyishdan avval** barglarini uzib tashlash uchun kuchli tumshug'idan foydalangan bo'lishi mumkin. Its opposite, 'without doing first', is **-masdan (turib)**: havo safarlari dastlab narxlarni **izlamasdan** va **taqqoslamasdan turib** … bron qilinadi.",
    "**Orqali** (through, by means of) names the method: Barcha hollarda siz aviakompaniyaga bevosita **telefon qilish orqali** bron qilishingiz kerak (In all cases, you must book by phone directly with the airline).",
    "General processes are described in the present-future passive, **-iladi**: Xangi taomi yerdagi qaynoq chuqurda **pishiriladi** (A Hangi meal is cooked in a hot pit in the ground). Quantities needed for a step use **yetarli bo'ladi** and **kerak bo'ladi**: Ayrim hududlarda suv qaynashi uchun bir daqiqa yetarli bo'ladi, boshqalarida bir necha daqiqa kerak bo'ladi."
   ],
   "ex": [
    [
     "Dastlab, chiroqning elektr kalitini o'chirish yoki kabelni uzish kerak.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Ruxsatnomalarga avvaldan buyurtma berilishi kerak.",
     "Permits must be reserved in advance."
    ],
    [
     "Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Xangi taomi yerdagi qaynoq chuqurda pishiriladi.",
     "A Hangi meal is cooked in a hot pit in the ground."
    ],
    [
     "Ayrim hududlarda suv qaynashi uchun bir daqiqa yetarli bo'ladi, boshqalarida bir necha daqiqa kerak bo'ladi.",
     "In some areas boiling water for a minute is enough, in others several minutes are needed."
    ],
    [
     "Hozirgi kunda havo safarlari dastlab narxlarni izlamasdan va taqqoslamasdan turib, faqat kamdan-kam hollardagina bevosita aviakompaniya orqali bron qilinadi.",
     "Nowadays air travel is only rarely booked directly through the airline without first searching and comparing prices."
    ]
   ],
   "drills": [
    [
     "Translate: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "Dastlab, chiroqning elektr kalitini o'chirish yoki kabelni uzish kerak."
     ]
    ],
    [
     "Translate: Permits must be reserved in advance.",
     [
      "Ruxsatnomalarga avvaldan buyurtma berilishi kerak."
     ]
    ],
    [
     "Translate: In all cases, you must book by phone directly with the airline.",
     [
      "Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak."
     ]
    ],
    [
     "Translate: A Hangi meal is cooked in a hot pit in the ground.",
     [
      "Xangi taomi yerdagi qaynoq chuqurda pishiriladi."
     ]
    ],
    [
     "Translate: In some areas boiling water for a minute is enough, in others several minutes are needed.",
     [
      "Ayrim hududlarda suv qaynashi uchun bir daqiqa yetarli bo'ladi, boshqalarida bir necha daqiqa kerak bo'ladi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Chiptani qanday bron qilaman?",
   "lines": [
    [
     "A",
     "Samolyot chiptasini qanday bron qilaman?",
     "How do I book a plane ticket?"
    ],
    [
     "B",
     "Dastlab narxlarni izlash va taqqoslash kerak.",
     "First you need to search and compare prices."
    ],
    [
     "A",
     "Keyin nima qilish kerak?",
     "What needs to be done next?"
    ],
    [
     "B",
     "Keyin aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak.",
     "Then you must book by phone directly with the airline."
    ],
    [
     "A",
     "Pasport kerakmi?",
     "Is a passport needed?"
    ],
    [
     "B",
     "Ha. Pasportingiz kamida 6 oy davomida yaroqli bo'lishi lozim.",
     "Yes. Your passport must be valid for at least 6 months."
    ]
   ],
   "qs": [
    {
     "q": "What is the first step?",
     "a": [
      "Search and compare prices",
      "Compare prices"
     ]
    },
    {
     "q": "How should A book?",
     "a": [
      "By phone directly with the airline",
      "By phone"
     ]
    },
    {
     "q": "How long must the passport be valid?",
     "a": [
      "At least 6 months",
      "6 months"
     ]
    }
   ]
  },
  "text": {
   "title": "Sayohatga tayyorgarlik",
   "kind": "Article",
   "paras": [
    [
     "Pasportingiz sayohat sanalaridan keyin kamida 6 oy davomida yaroqli bo'lishi lozim. Borish-kelish/davom etish chiptasi qoladigan vaqtingiz davomiyligini tasdiqlashi kerak.",
     "Your passport must be valid for at least 6 months beyond your travel dates. A round/onward trip ticket is needed to prove the length of your stay."
    ],
    [
     "Hozirgi kunda havo safarlari dastlab narxlarni izlamasdan va taqqoslamasdan turib, faqat kamdan-kam hollardagina bevosita aviakompaniya orqali bron qilinadi. Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak.",
     "Nowadays air travel is only rarely booked directly through the airline without first searching and comparing prices. In all cases, you must book by phone directly with the airline."
    ],
    [
     "Ruxsatnomalarga avvaldan buyurtma berilishi kerak. Smartfoningizda GPS navigatsiya ilovalaridan foydalanish o'z mamlakatingizdan tashqarida yo'l topish uchun eng qulay va eng oson usuldir.",
     "Permits must be reserved in advance. Using GPS navigation apps on your smartphone can be the easiest and most convenient way to navigate when out of your home country."
    ]
   ],
   "qs": [
    {
     "q": "How long must your passport be valid after your travel dates?",
     "a": [
      "At least 6 months",
      "6 months"
     ]
    },
    {
     "q": "What do people usually do before booking air travel?",
     "a": [
      "Search and compare prices",
      "Compare prices"
     ]
    },
    {
     "q": "What is the easiest way to navigate abroad, according to the text?",
     "a": [
      "GPS navigation apps on your smartphone",
      "GPS apps"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Salimning chekishi: verbs as nouns",
  "goal": "Use verbal nouns in -ish (with possessive and case endings) and abstract nouns in -lik to talk about activities, habits and decisions.",
  "can": [
   "Make a verbal noun with -ish: o'qish, turish, chekish",
   "Add the doer and a case ending: Salimning chekishini, turishga",
   "Recognise -lik abstract nouns: mavjudligi, javobgarlik"
  ],
  "words": [
   [
    "chekish",
    "smoking",
    "n"
   ],
   [
    "yoqtirmaydi",
    "does not like, dislikes",
    "v"
   ],
   [
    "bekor",
    "idle",
    "adj"
   ],
   [
    "erkin",
    "free",
    "adj"
   ],
   [
    "qaror qilmoq",
    "to decide",
    "v"
   ],
   [
    "odatlangan",
    "accustomed",
    "adj"
   ],
   [
    "qisqartirish",
    "shortening, abridging",
    "n"
   ],
   [
    "shart emas",
    "is not necessary",
    "phrase"
   ],
   [
    "mavjudligi",
    "its existence",
    "n"
   ],
   [
    "javobgarlik",
    "responsibility",
    "n"
   ],
   [
    "baravarlik",
    "equality",
    "n"
   ],
   [
    "yurish",
    "walking, going about",
    "n"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns: -ish with possessive and case endings",
   "summary": "Add -ish to a verb to make a noun: Menga kitob o'qish yoqadi (I like reading books).",
   "body": [
    "Adding **-ish** (after a vowel **-sh**) to a verb stem makes a noun for the activity: o'qi- → **o'qish** (reading). It can be the subject of yoqadi, mumkin or shart emas: Menga kitob **o'qish** yoqadi (I like reading books); Bu maqolani **qisqartirish shart emas** (This text requires no abridgement).",
    "To name **whose** activity it is, give the doer in the genitive and put a possessive ending on the noun: **Salimning chekishi** (Salim's smoking). It then takes the case the main verb needs: Lola **Salimning chekishini** yoqtirmaydi (Lola abhors Salim's smoking).",
    "Verbs of wanting and liking take the object form **-ishni**: Mahmud bekor **yurishni** yoqtirmaydi (Mahmud abhors being idle); Erkin va baxtli **bo'lishni** xohlayman (I want to be free and happy). Verbs of deciding, getting used to and starting take the dative **-ishga**: Shifokor **bo'lishga** qaror qildim (I decided to be a doctor); U erta **turishga** odatlangan (He is accustomed to getting up early); U qo'shiq **aytishga** boshladi (He began singing).",
    "Formal Uzbek builds abstract nouns with **-lik** as well as -ish: mavjud (existing) → **mavjudlik** (existence), kengay- (expand) → **kengayish** (expansion). Both appear in one sentence: Uning **mavjudligi** faqatgina koinotning **kengayishiga** ta'siri sababli ma'lumdir (Its existence is known only because of its effects on the expansion of the universe). Other -lik nouns: **javobgarlik** (responsibility), **baravarlik** (equality)."
   ],
   "ex": [
    [
     "Menga kitob o'qish yoqadi.",
     "I like reading books."
    ],
    [
     "Lola Salimning chekishini yoqtirmaydi.",
     "Lola abhors Salim's smoking."
    ],
    [
     "Mahmud bekor yurishni yoqtirmaydi.",
     "Mahmud abhors being idle."
    ],
    [
     "Shifokor bo'lishga qaror qildim.",
     "I decided to be a doctor."
    ],
    [
     "U erta turishga odatlangan.",
     "He is accustomed to getting up early."
    ],
    [
     "Uning mavjudligi faqatgina koinotning kengayishiga ta'siri sababli ma'lumdir.",
     "Its existence is known only because of its effects on the expansion of the universe."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek, using yoqadi: I like reading books.",
     [
      "Menga kitob o'qish yoqadi."
     ]
    ],
    [
     "Translate: Lola abhors Salim's smoking.",
     [
      "Lola Salimning chekishini yoqtirmaydi."
     ]
    ],
    [
     "Say in Uzbek: I decided to be a doctor.",
     [
      "Shifokor bo'lishga qaror qildim."
     ]
    ],
    [
     "Say in Uzbek: He is accustomed to getting up early.",
     [
      "U erta turishga odatlangan."
     ]
    ],
    [
     "Say in Uzbek: I want to be free and happy.",
     [
      "Erkin va baxtli bo'lishni xohlayman."
     ]
    ],
    [
     "Translate: This text requires no abridgement.",
     [
      "Bu maqolani qisqartirish shart emas."
     ]
    ]
   ],
   "mistake": [
    "Shifokor bo'lishni qaror qildim.",
    "Shifokor bo'lishga qaror qildim.",
    "Qaror qilmoq takes the dative: the verbal noun needs -ga (bo'lishga), not the object ending -ni."
   ]
  },
  "dialogue": {
   "title": "Kim bo'lishni xohlaysan?",
   "lines": [
    [
     "A",
     "Kim bo'lishni xohlaysan?",
     "What do you want to be?"
    ],
    [
     "B",
     "Shifokor bo'lishga qaror qildim.",
     "I decided to be a doctor."
    ],
    [
     "A",
     "Erta turish oson emas.",
     "Getting up early is not easy."
    ],
    [
     "B",
     "To'g'ri, lekin men bekor yurishni yoqtirmayman.",
     "True, but I don't like being idle."
    ],
    [
     "A",
     "Menga kitob o'qish yoqadi. O'qituvchi bo'lmoq istayman.",
     "I like reading books. I want to be a teacher."
    ],
    [
     "B",
     "Yaxshi! Bu muhim ish.",
     "Good! That is important work."
    ]
   ],
   "qs": [
    {
     "q": "What has B decided to become?",
     "a": [
      "A doctor",
      "Doctor"
     ]
    },
    {
     "q": "What does B dislike?",
     "a": [
      "Being idle"
     ]
    },
    {
     "q": "What does A want to be?",
     "a": [
      "A teacher",
      "Teacher"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph (80–150 words) about a decision you have made for your future and the habits it needs. Use at least four verbal nouns in -ish with different endings (-ish, -ishni, -ishga).",
   "sub": "A decision with -ishga qaror qildim, a like or dislike with -ishni, a habit with -ishga odatlangan, and a wish with -ishni xohlayman.",
   "use": [
    "bekor",
    "erkin"
   ],
   "model": [
    "Men shifokor bo'lishga qaror qildim. Bu oson emas, chunki shifokor ko'p yil o'qishi kerak. Menga kitob o'qish yoqadi, lekin tibbiyot kitoblarini tushunish hali ham qiyin. Erta turish ham oson emas, lekin men bekor yurishni yoqtirmayman. Mening bir do'stim bor: u erta turishga odatlangan. U har kuni soat oltida menga telefon qiladi va biz birga o'qishni boshlaymiz. Kechqurun men televizor ko'rishni to'xtatdim va ingliz tilini o'rganishga qaror qildim. Otam ba'zan dam olish ham kerak, deydi. U haq: charchagan odam yaxshi o'qiy olmaydi. Shuning uchun yakshanba kuni sayr qilishni yaxshi ko'raman. Men odamlarga yordam berishni xohlayman. Erkin va baxtli bo'lishni xohlayman.",
    "The model varies the case of the verbal noun with each main verb: -ishga with qaror qilmoq and odatlanmoq, -ishni with yoqtirmaslik and xohlamoq."
   ]
  }
 }
]);
