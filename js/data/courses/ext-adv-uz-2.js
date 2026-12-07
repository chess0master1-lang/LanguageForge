import { advBlock } from './_adv.js';

// Uzbek B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UZ_2 = advBlock('uz', 34, [
 {
  "level": "A1",
  "title": "Saying not: emas, emasman and -ma-",
  "goal": "Say that something is not so and that you do not do, know or want something.",
  "can": [
   "Say a thing is not so with emas (Bu it emas)",
   "Say I am not with emasman (Men vrach emasman)",
   "Negate a verb with -ma- (bilmayman, kelmayman, istamayman)"
  ],
  "words": [
   [
    "emas",
    "not",
    "particle"
   ],
   [
    "emasman",
    "I am not",
    "particle"
   ],
   [
    "bilmayman",
    "I don't know",
    "v"
   ],
   [
    "kelmayman",
    "I will not come",
    "v"
   ],
   [
    "istamayman",
    "I don't want",
    "v"
   ],
   [
    "vrach",
    "doctor",
    "n"
   ],
   [
    "doktor",
    "doctor",
    "n"
   ],
   [
    "qo'shiqchi",
    "singer",
    "n"
   ],
   [
    "go'sht",
    "meat",
    "n"
   ],
   [
    "hech",
    "never, none",
    "adv"
   ],
   [
    "javob",
    "answer",
    "n"
   ],
   [
    "bermadi",
    "did not give",
    "v"
   ],
   [
    "o'qimadim",
    "I did not read",
    "v"
   ]
  ],
  "grammar": {
   "title": "Saying not: emas and -ma-",
   "summary": "Put emas after a noun and -ma- inside the verb: Bu it emas means “This is not a dog”.",
   "body": [
    "To say a thing **is not** something, put **emas** after the noun: **Bu it emas** (“This is not a dog”) and **U doktor emas** (“He is not a doctor”).",
    "With I, the personal ending goes on emas: **Men vrach emasman** (“I’m not a doctor”) and **Qo'shiqchi emasman** (“I'm not a singer”).",
    "A verb is negated with **-ma-** between the stem and the ending: **Bilmayman** (“I don't know”), **Men ertaga kelmayman** (“I shall not be able to come tomorrow”) and **Go'sht istamayman** (“I don't want meat”). In the past it is **-madi / -madim**: **O'qimadim** (“I did not read”) and **Hech kim javob bermadi** (“Nobody answered”).",
    "Do not use **yo'q** for “is not” before a noun; yo'q is for “there is none”, as in **Bizda shakar yo'q**."
   ],
   "ex": [
    [
     "Bu it emas.",
     "This is not a dog."
    ],
    [
     "U doktor emas.",
     "He is not a doctor."
    ],
    [
     "Men vrach emasman.",
     "I'm not a doctor."
    ],
    [
     "Bilmayman.",
     "I don't know."
    ],
    [
     "Men ertaga kelmayman.",
     "I shall not be able to come tomorrow."
    ],
    [
     "Hech kim javob bermadi.",
     "Nobody answered."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: This is not a dog.",
     [
      "Bu it emas."
     ]
    ],
    [
     "Say in Uzbek: He is not a doctor.",
     [
      "U doktor emas."
     ]
    ],
    [
     "Say in Uzbek: I'm not a doctor.",
     [
      "Men vrach emasman."
     ]
    ],
    [
     "Say in Uzbek: I don't know.",
     [
      "Bilmayman."
     ]
    ],
    [
     "Say in Uzbek: I shall not be able to come tomorrow.",
     [
      "Men ertaga kelmayman."
     ]
    ],
    [
     "Say in Uzbek: Nobody answered.",
     [
      "Hech kim javob bermadi."
     ]
    ]
   ],
   "mistake": [
    "Men vrach yo'qman",
    "Men vrach emasman",
    "Use emas with the personal ending to say you are not something; yo'q means there is none."
   ]
  },
  "dialogue": {
   "title": "Not today",
   "lines": [
    [
     "A",
     "Nima bo'ldi?",
     "What's the matter?"
    ],
    [
     "B",
     "Bilmayman.",
     "I don't know."
    ],
    [
     "A",
     "Bu it emas.",
     "This is not a dog."
    ],
    [
     "B",
     "U doktor emas.",
     "He is not a doctor."
    ],
    [
     "A",
     "Men vrach emasman.",
     "I'm not a doctor."
    ],
    [
     "B",
     "Men ertaga kelmayman.",
     "I shall not be able to come tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about tomorrow?",
     "a": [
      "B will not come",
      "I shall not be able to come"
     ]
    },
    {
     "q": "What is A not?",
     "a": [
      "A doctor"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences saying what you are not and what you do not do: a job you do not have, something you do not know, and something you will not do tomorrow.",
   "sub": "A good answer uses emasman for what you are not and -ma- on verbs.",
   "use": [
    "emasman",
    "bilmayman",
    "kelmayman"
   ],
   "model": [
    "Men vrach emasman. Qo'shiqchi emasman. Bilmayman. Men ertaga kelmayman. Go'sht istamayman.",
    "The model uses emasman twice and the negative -ma- on three verbs."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite you: sen and siz",
  "goal": "Choose between sen and siz in questions, statements and phrases with uchun.",
  "can": [
   "Ask Pivo ichasanmi? (informal) and Pivo ichasizmi? (polite)",
   "Use senga and sizga for to you",
   "Say sen uchun or siz uchun for you"
  ],
  "words": [
   [
    "sen",
    "you (informal)",
    "pron"
   ],
   [
    "siz",
    "you (polite)",
    "pron"
   ],
   [
    "senga",
    "to you (informal)",
    "pron"
   ],
   [
    "sizga",
    "to you (polite)",
    "pron"
   ],
   [
    "ichasanmi",
    "do you drink (informal)",
    "v"
   ],
   [
    "ichasizmi",
    "do you drink (polite)",
    "v"
   ],
   [
    "istaysan",
    "you want (informal)",
    "v"
   ],
   [
    "istaysiz",
    "you want (polite)",
    "v"
   ],
   [
    "berasan",
    "you will give (informal)",
    "v"
   ],
   [
    "berasiz",
    "you will give (polite)",
    "v"
   ],
   [
    "tayyorsanmi",
    "are you ready",
    "adj"
   ],
   [
    "uchun",
    "for",
    "postp"
   ],
   [
    "pivo",
    "beer",
    "n"
   ],
   [
    "qancha",
    "how much",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Informal and polite you: sen and siz",
   "summary": "Uzbek has an informal and a polite you: Pivo ichasanmi? to a friend and Pivo ichasizmi? to someone you respect.",
   "body": [
    "The same question in the corpus appears twice: **Pivo ichasanmi?** and **Pivo ichasizmi?** (“Do you drink beer?”). Informal verbs end in **-san**, polite ones in **-siz**: **Qancha pul istaysan?** and **Qancha pul istaysiz?** (“How much money do you want?”).",
    "The future shows the same pair: **Yordam berasan.** and **Yordam berasiz.** (“You will help”). The informal ending is **-san**; the polite is **-siz**.",
    "Pronouns change too: **senga** and **sizga** for “to you”: **U senga nega yordam bermadi?** (“Why didn't he help you?”) and **Shifokor sizga nima aytib berdi?** (“What did the doctor tell you?”). With uchun: **Sen uchun keldim** and **Siz uchun keldim** (“It's you I've come for”).",
    "Use siz with strangers, elders, shopkeepers and officials; use sen with friends, family and children. Keep one register in a conversation."
   ],
   "ex": [
    [
     "Pivo ichasanmi?",
     "Do you drink beer? (informal)"
    ],
    [
     "Pivo ichasizmi?",
     "Do you drink beer? (polite)"
    ],
    [
     "U senga nega yordam bermadi?",
     "Why didn't he help you? (informal)"
    ],
    [
     "Shifokor sizga nima aytib berdi?",
     "What did the doctor tell you? (polite)"
    ],
    [
     "Sen uchun keldim.",
     "It's you I've come for. (informal)"
    ],
    [
     "Siz uchun keldim.",
     "It's you I've come for. (polite)"
    ]
   ],
   "drills": [
    [
     "Say in Uzbek to a friend: Do you drink beer?",
     [
      "Pivo ichasanmi?"
     ]
    ],
    [
     "Say in Uzbek to an elder: Do you drink beer?",
     [
      "Pivo ichasizmi?"
     ]
    ],
    [
     "Say in Uzbek to a friend: How much money do you want?",
     [
      "Qancha pul istaysan?"
     ]
    ],
    [
     "Say in Uzbek to a shopkeeper: How much money do you want?",
     [
      "Qancha pul istaysiz?"
     ]
    ],
    [
     "Say in Uzbek to a friend: You will help.",
     [
      "Yordam berasan."
     ]
    ],
    [
     "Say in Uzbek to an elder: You will help.",
     [
      "Yordam berasiz."
     ]
    ]
   ],
   "mistake": [
    "Pivo ichasizmisan?",
    "Pivo ichasizmi?",
    "Use one ending: -san goes with sen, -siz with siz."
   ]
  },
  "dialogue": {
   "title": "A friend and an elder",
   "lines": [
    [
     "A",
     "Tayyorsanmi?",
     "Are you ready? (to a friend)"
    ],
    [
     "B",
     "Sen uchun keldim.",
     "It's you I've come for."
    ],
    [
     "A",
     "Pivo ichasanmi?",
     "Do you drink beer? (to a friend)"
    ],
    [
     "B",
     "Rahmat.",
     "Thank you."
    ],
    [
     "A",
     "Pivo ichasizmi?",
     "Do you drink beer? (to the elder who joined)"
    ],
    [
     "B",
     "Rahmat.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "How does A ask the elder about beer?",
     "a": [
      "Politely, with ichasizmi",
      "With siz"
     ]
    },
    {
     "q": "Whom did B come for?",
     "a": [
      "For A",
      "For you"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short questions: two to a friend and two to an elder. Ask whether they drink beer and how much money they want.",
   "sub": "A good answer keeps sen forms with -san and siz forms with -siz.",
   "use": [
    "ichasanmi",
    "ichasizmi",
    "istaysan"
   ],
   "model": [
    "Pivo ichasanmi? Pivo ichasizmi? Qancha pul istaysan? Qancha pul istaysiz? Yordam berasan. Yordam berasiz.",
    "The model asks the same two questions in the informal and the polite register."
   ]
  },
  "situations": [
   {
    "prompt": "You offer a drink to an older stranger at a party. Choose the register that fits.",
    "criteria": [
     "Uses siz, not sen",
     "Ends the verb in -siz"
    ],
    "model": [
     "Pivo ichasizmi?",
     "Do you drink beer?"
    ],
    "evidence": [
     "Pivo ichasanmi?",
     "Do you drink beer?"
    ]
   },
   {
    "prompt": "You ask a close friend how much money he wants.",
    "criteria": [
     "Uses sen, not siz",
     "Ends the verb in -san"
    ],
    "model": [
     "Qancha pul istaysan?",
     "How much money do you want?"
    ],
    "evidence": [
     "Qancha pul istaysiz?",
     "How much money do you want?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Informal and polite possession and past: -ing and -ingiz",
  "goal": "Use the informal and polite possessive endings and the past question ending in -ingmi and -ingizmi.",
  "can": [
   "Say your house with sening uying (informal) and sizning uyingiz (polite)",
   "Ask Didn't you see? with ko'rmadingmi (informal) and ko'rmadingizmi (polite)",
   "Ask a stranger politely with Yoshingiz nechada? and Familiyangiz nima?"
  ],
  "words": [
   [
    "sening",
    "your (informal)",
    "pron"
   ],
   [
    "sizning",
    "your (polite)",
    "pron"
   ],
   [
    "uying",
    "your house (informal)",
    "n"
   ],
   [
    "uyingiz",
    "your house (polite)",
    "n"
   ],
   [
    "ko'rmadingmi",
    "didn't you see (informal)",
    "v"
   ],
   [
    "ko'rmadingizmi",
    "didn't you see (polite)",
    "v"
   ],
   [
    "qushlarimni",
    "my birds (object)",
    "n"
   ],
   [
    "yoshingiz",
    "your age (polite)",
    "n"
   ],
   [
    "nechada",
    "at how many",
    "adv"
   ],
   [
    "familiyangiz",
    "your surname (polite)",
    "n"
   ],
   [
    "bolangiz",
    "your child (polite)",
    "n"
   ],
   [
    "rasmingizni",
    "your picture (object, polite)",
    "n"
   ],
   [
    "kitobingiz",
    "your book (polite)",
    "n"
   ],
   [
    "savolingizga",
    "to your question (polite)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal and polite possession and past",
   "summary": "Add -ing for sen and -ingiz for siz: Sening uying bormi? and Sizning uyingiz bormi? (“Do you have a house?”).",
   "body": [
    "The possessive ending changes with the register: **Sening uying bormi?** with informal **-ing**, and **Sizning uyingiz bormi?** with polite **-ingiz**. Both mean “Do you have a house?”.",
    "Polite possessives are common in questions to strangers: **Yoshingiz nechada?** (“How old are you?”), **Familiyangiz nima?** (“What is your surname?”) and **Qancha bolangiz bor?** (“How many kids do you have?”). With a case ending they follow the same pattern: **Rasmingizni ko'rmoqchiman** (“I want to see your picture”) and **Bu savolingizga javob berdimi?** (“Did that answer your question?”).",
    "The past question shows the contrast on the verb: **Mening qushlarimni ko'rmadingmi?** (informal) and **Mening qushlarimni ko'rmadingizmi?** (polite), both “Didn't you see my birds?”. The endings are **-ding** and **-dingiz**.",
    "Switching register mid-sentence sounds wrong: pronoun, possessive and verb ending all follow the same choice."
   ],
   "ex": [
    [
     "Sening uying bormi?",
     "Do you have a house? (informal)"
    ],
    [
     "Sizning uyingiz bormi?",
     "Do you have a house? (polite)"
    ],
    [
     "Mening qushlarimni ko'rmadingmi?",
     "Didn't you see my birds? (informal)"
    ],
    [
     "Mening qushlarimni ko'rmadingizmi?",
     "Didn't you see my birds? (polite)"
    ],
    [
     "Yoshingiz nechada?",
     "How old are you? (polite)"
    ],
    [
     "Familiyangiz nima?",
     "What is your surname? (polite)"
    ]
   ],
   "drills": [
    [
     "Say in Uzbek to a friend: Do you have a house?",
     [
      "Sening uying bormi?"
     ]
    ],
    [
     "Say in Uzbek to an elder: Do you have a house?",
     [
      "Sizning uyingiz bormi?"
     ]
    ],
    [
     "Say in Uzbek to a friend: Didn't you see my birds?",
     [
      "Mening qushlarimni ko'rmadingmi?"
     ]
    ],
    [
     "Say in Uzbek to an elder: Didn't you see my birds?",
     [
      "Mening qushlarimni ko'rmadingizmi?"
     ]
    ],
    [
     "Say in Uzbek to a stranger: How old are you?",
     [
      "Yoshingiz nechada?"
     ]
    ],
    [
     "Say in Uzbek to an official: What is your surname?",
     [
      "Familiyangiz nima?"
     ]
    ]
   ],
   "mistake": [
    "Sening uyingiz bormi?",
    "Sening uying bormi?",
    "Sening takes -ing; -ingiz belongs with sizning."
   ]
  },
  "dialogue": {
   "title": "At the registry",
   "lines": [
    [
     "A",
     "Familiyangiz nima?",
     "What is your surname?"
    ],
    [
     "B",
     "Mening ismim Tom.",
     "My name is Tom."
    ],
    [
     "A",
     "Yoshingiz nechada?",
     "How old are you?"
    ],
    [
     "B",
     "Sening uying bormi?",
     "Do you have a house? (to the friend beside him)"
    ],
    [
     "A",
     "Sizning uyingiz bormi?",
     "Do you have a house? (A to B)"
    ],
    [
     "B",
     "Mening bir do'stim bor.",
     "I have a friend."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "His surname",
      "What his surname is"
     ]
    },
    {
     "q": "What does B say he has?",
     "a": [
      "A friend"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short messages with questions (80–100 words in all): in the first, ask a stranger two polite questions about age and surname; in the second, ask a friend two informal questions about a house and some birds.",
   "sub": "A good answer keeps -ingiz with siz and -ing with sen.",
   "use": [
    "yoshingiz",
    "familiyangiz",
    "sening"
   ],
   "model": [
    "1) Assalomu alaykum! Men maktabda o'qituvchi bo'lib ishlayman. Siz bizning maktabda o'qimoqchisiz, shuning uchun sizga ikki savolim bor. Familiyangiz nima? Yoshingiz nechada? Iltimos, menga bugun javob bering. Telefon raqamim 9876-5432. Diqqatingiz uchun rahmat! 2) Salom, Tom! Nima gap? Mening bir muammom bor. Mening qushlarimni ko'rmadingmi? Ular ikkita: biri oq, biri qora. Men kecha derazani ochdim va ular uchib ketdi. Sen hozir qayerda yashaysan? Sening uying bormi? Uying maktab yaqinida bo'lsa, qushlarim o'sha yerda bo'lishi mumkin. Iltimos, daraxtlarga qara. Ularni ko'rsang, menga telefon qil. Seni kutaman!",
    "The model keeps -ingiz and siz in every sentence to the stranger, and -ing and sen in every sentence to the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a government office and ask the officer politely whether he has a house.",
    "criteria": [
     "Uses sizning and -ingiz",
     "Keeps the question ending -mi"
    ],
    "model": [
     "Sizning uyingiz bormi?",
     "Do you have a house?"
    ],
    "evidence": [
     "Sening uying bormi?",
     "Do you have a house?"
    ]
   },
   {
    "prompt": "You ask a friend whether he did not see your birds.",
    "criteria": [
     "Uses the informal -ding ending",
     "Keeps -mi"
    ],
    "model": [
     "Mening qushlarimni ko'rmadingmi?",
     "Didn't you see my birds?"
    ],
    "evidence": [
     "Mening qushlarimni ko'rmadingizmi?",
     "Didn't you see my birds?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register in guides: siz ... -ishingiz kerak versus the informal imperative",
  "goal": "Recognise the formal obligation and condition forms of guidebooks and contrast them with informal commands.",
  "can": [
   "State an obligation to the reader with siz … -ishingiz kerak",
   "Make a polite condition with Agar siz … -sangiz",
   "Contrast with informal commands (Ishingni qil!, Ishinglarni qilinglar!)"
  ],
  "words": [
   [
    "bron",
    "booking",
    "n"
   ],
   [
    "qilishingiz",
    "your doing",
    "n"
   ],
   [
    "tanlashingiz",
    "your choosing",
    "n"
   ],
   [
    "ehtiyotkorlik",
    "care",
    "n"
   ],
   [
    "aviakompaniyaga",
    "to the airline",
    "n"
   ],
   [
    "iltifot",
    "courtesy",
    "n"
   ],
   [
    "qilsangiz",
    "if you do (polite)",
    "v"
   ],
   [
    "ishingni",
    "your business (informal)",
    "n"
   ],
   [
    "ishinglarni",
    "your business (plural)",
    "n"
   ],
   [
    "qil",
    "do (informal)",
    "v"
   ],
   [
    "qilinglar",
    "do (plural)",
    "v"
   ],
   [
    "barcha",
    "all",
    "det"
   ],
   [
    "hollarda",
    "in cases",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal register in guides: siz ... -ishingiz kerak",
   "summary": "Guides address the reader with siz and -ishingiz kerak: Siz ittifoqdan aviakompaniyaning bonusli dasturini ehtiyotkorlik bilan tanlashingiz kerak.",
   "body": [
    "Travel guides and notices speak to the reader as **siz** and state obligations with the verbal noun, the polite possessive **-ingiz** and **kerak**: **Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak** (“In all cases, you must book by phone directly with the airline”) and **Siz ittifoqdan aviakompaniyaning bonusli dasturini ehtiyotkorlik bilan tanlashingiz kerak** (“You should choose your Frequent Flyer airline in an alliance carefully”).",
    "Conditions use the polite pronoun and **-sangiz**: **Agar siz bir oz iltifot qilsangiz, parijliklarning keskin tashqi qiyofasi biz zumda g'oyib bo'ladi** (“Parisians' abrupt exteriors will rapidly evaporate if you display some basic courtesies”).",
    "Friends are addressed with the bare command: **Ishingni qil!** (“Mind your own business!”). To several people the ending is **-inglar**: **Ishinglarni qilinglar!** (“Mind your own business!”). Compare these with the polite and guide register above.",
    "Choose the register to fit the reader: siz and -ingiz in written guidance, sen and the bare stem to one friend, -inglar to a group."
   ],
   "ex": [
    [
     "Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak.",
     "In all cases, you must book by phone directly with the airline. (formal)"
    ],
    [
     "Siz ittifoqdan aviakompaniyaning bonusli dasturini ehtiyotkorlik bilan tanlashingiz kerak.",
     "You should choose your Frequent Flyer airline in an alliance carefully. (formal)"
    ],
    [
     "Agar siz bir oz iltifot qilsangiz, parijliklarning keskin tashqi qiyofasi biz zumda g'oyib bo'ladi.",
     "Parisians' abrupt exteriors will rapidly evaporate if you display some basic courtesies. (formal)"
    ],
    [
     "Ishingni qil!",
     "Mind your own business! (informal)"
    ],
    [
     "Ishinglarni qilinglar!",
     "Mind your own business! (to several people)"
    ]
   ],
   "drills": [
    [
     "Say in Uzbek to a friend: Mind your own business!",
     [
      "Ishingni qil!"
     ]
    ],
    [
     "Say in Uzbek to a group of friends: Mind your own business!",
     [
      "Ishinglarni qilinglar!"
     ]
    ],
    [
     "Say in Uzbek in a guide: In all cases, you must book by phone directly with the airline.",
     [
      "Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak."
     ]
    ],
    [
     "Say in Uzbek in a guide: You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Siz ittifoqdan aviakompaniyaning bonusli dasturini ehtiyotkorlik bilan tanlashingiz kerak."
     ]
    ]
   ],
   "mistake": [
    "Ishingizni qil!",
    "Ishingni qil!",
    "The bare command to one friend takes -ing; -ingiz belongs to the formal register with siz."
   ]
  },
  "dialogue": {
   "title": "Advice for a friend and a reader",
   "lines": [
    [
     "A",
     "Ishingni qil!",
     "Mind your own business! (to a friend)"
    ],
    [
     "B",
     "Rahmat.",
     "Thank you."
    ],
    [
     "A",
     "Ishinglarni qilinglar!",
     "Mind your own business! (to several friends)"
    ],
    [
     "B",
     "Sen uchun keldim.",
     "It's you I've come for."
    ],
    [
     "A",
     "Siz uchun keldim.",
     "It's you I've come for. (to an elder)"
    ],
    [
     "B",
     "Rahmat.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A say to several friends?",
     "a": [
      "Ishinglarni qilinglar",
      "Mind your own business"
     ]
    },
    {
     "q": "Whom does A say he came for at the end?",
     "a": [
      "The elder",
      "Siz"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text for a travel guide (100–130 words) that speaks to the reader politely, with at least one obligation and one condition. Then add one informal command to a friend.",
   "sub": "A good answer uses siz with -ishingiz kerak or -sangiz for the guide, and the bare command for the friend.",
   "use": [
    "bron",
    "qilishingiz",
    "ishingni"
   ],
   "model": [
    "Hurmatli sayohatchi! Sayohatdan oldin bir necha qoidani bilishingiz kerak. Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak. Agar siz chiptani oldindan sotib olsangiz, u arzonroq bo'lishi mumkin. Aeroportga kamida ikki soat oldin kelishingiz kerak. Pasportingizni uyda qoldirmang va undan nusxa oling. Agar siz dori ichsangiz, shifokor bergan hujjatni ham olib keling. Mehmonxonaga kechqurun yetib borsangiz, bu haqda oldindan xabar bering. Boshqa mamlakatda mahalliy qoidalarni ham bilishingiz kerak. Masalan, odamlarni suratga olishdan avval ulardan ruxsat olishingiz kerak. Agar siz bir oz iltifot qilsangiz, odamlar sizga yordam beradi. Va eng muhimi: shoshilmang, chunki sayohat nafaqat yangi joylar, balki yangi do'stlar hamdir. Oq yo'l! Do'stim Tom uchun: sen hali ham uydasan va kitob o'qiyapsan. Ishingni qil!",
    "The model keeps the guide formal with siz, -ishingiz kerak and -sangiz, and changes to sen and a bare command only for the friend at the end."
   ]
  },
  "situations": [
   {
    "prompt": "You write a guidebook sentence telling readers to choose an airline loyalty programme carefully.",
    "criteria": [
     "Uses siz",
     "Ends with -ishingiz kerak"
    ],
    "model": [
     "Siz ittifoqdan aviakompaniyaning bonusli dasturini ehtiyotkorlik bilan tanlashingiz kerak.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "Barcha hollarda siz aviakompaniyaga bevosita telefon qilish orqali bron qilishingiz kerak.",
     "In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "You tell a close friend, informally and briefly, to mind his own business.",
    "criteria": [
     "Uses the bare informal command",
     "Does not use -ingiz"
    ],
    "model": [
     "Ishingni qil!",
     "Mind your own business!"
    ],
    "evidence": [
     "Ishingni qil!",
     "Mind your own business!"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: 90 martaga o'sdi, kamida, kutilmoqda",
  "goal": "Report growth, minimum figures and expected rises with precise figures in the way news Uzbek does.",
  "can": [
   "Report growth with a figure + martaga o'sdi",
   "State a minimum with kamida",
   "Mark an expectation with kutilmoqda"
  ],
  "words": [
   [
    "martaga",
    "by times, fold",
    "n"
   ],
   [
    "o'sdi",
    "grew",
    "v"
   ],
   [
    "iqtisodiy",
    "economic",
    "adj"
   ],
   [
    "hajmi",
    "its size",
    "n"
   ],
   [
    "kamida",
    "at least",
    "adv"
   ],
   [
    "qurbonlar",
    "victims",
    "n"
   ],
   [
    "o'sishi",
    "its rise",
    "n"
   ],
   [
    "kutilmoqda",
    "is expected",
    "v"
   ],
   [
    "tasdiqlangan",
    "has been confirmed",
    "v"
   ],
   [
    "hozirga",
    "up to now",
    "adv"
   ],
   [
    "qadar",
    "until",
    "postp"
   ],
   [
    "qutqarib",
    "having rescued",
    "v"
   ],
   [
    "qatnashdi",
    "took part",
    "v"
   ],
   [
    "poytaxtiga",
    "to the capital",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends in news Uzbek",
   "summary": "Say how much something grew with -ga o'sdi: O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi.",
   "body": [
    "Growth is stated with a figure, **marta** with the dative **-ga**, and the verb **o'sdi**: **O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi** (“Since then, China's economic size has grown by 90 times”). **O'sha vaqtlardan buyon** (“since then”) opens the sentence.",
    "A floor is marked with **kamida** (“at least”): **Garovdagilarning bir nechtasi qutqarib olindi va hozirga qadar kamida olti kishi o'lgani tasdiqlangan** (“Several hostages have been rescued and at least six have been confirmed dead so far”). **Hozirga qadar** means “up to now”.",
    "An expected rise is marked with **kutilmoqda**: **Qurbonlar soni 15 ta, bu sonning o'sishi kutilmoqda** (“The death toll is at least 15, a figure which is expected to rise”). The noun **o'sishi** comes from the same root as o'sdi.",
    "A count of events uses **ta** and **-da qatnashdi**: **Kataloniya poytaxtiga ko'chib o'tganidan beri Vidal klub uchun 49 ta o'yinda qatnashdi** (“Since moving to the Catalan capital, Vidal had played 49 games for the club”)."
   ],
   "ex": [
    [
     "O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Qurbonlar soni 15 ta, bu sonning o'sishi kutilmoqda.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Garovdagilarning bir nechtasi qutqarib olindi va hozirga qadar kamida olti kishi o'lgani tasdiqlangan.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Kataloniya poytaxtiga ko'chib o'tganidan beri Vidal klub uchun 49 ta o'yinda qatnashdi.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: Since then, China's economic size has grown by 90 times.",
     [
      "O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi."
     ]
    ],
    [
     "Say in Uzbek: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Qurbonlar soni 15 ta, bu sonning o'sishi kutilmoqda."
     ]
    ],
    [
     "Say in Uzbek: Several hostages have been rescued and at least six have been confirmed dead so far.",
     [
      "Garovdagilarning bir nechtasi qutqarib olindi va hozirga qadar kamida olti kishi o'lgani tasdiqlangan."
     ]
    ],
    [
     "Say in Uzbek: Since moving to the Catalan capital, Vidal had played 49 games for the club.",
     [
      "Kataloniya poytaxtiga ko'chib o'tganidan beri Vidal klub uchun 49 ta o'yinda qatnashdi."
     ]
    ]
   ],
   "mistake": [
    "Xitoyning iqtisodiy hajmi 90 martaga kutilmoqda",
    "O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi.",
    "Growth uses martaga o'sdi; kutilmoqda marks an expected future rise."
   ]
  },
  "dialogue": {
   "title": "A news exchange",
   "lines": [
    [
     "A",
     "Qurbonlar soni qancha?",
     "How many victims are there?"
    ],
    [
     "B",
     "Qurbonlar soni 15 ta, bu sonning o'sishi kutilmoqda.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "Nima bo'ldi?",
     "What's the matter?"
    ],
    [
     "B",
     "Garovdagilarning bir nechtasi qutqarib olindi va hozirga qadar kamida olti kishi o'lgani tasdiqlangan.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "A",
     "O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi.",
     "Since then, China's economic size has grown by 90 times."
    ]
   ],
   "qs": [
    {
     "q": "What is expected about the death toll?",
     "a": [
      "It will rise"
     ]
    },
    {
     "q": "How many hostages are confirmed dead so far?",
     "a": [
      "At least six"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Qurbonlar soni 15 ta, bu sonning o'sishi kutilmoqda.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Garovdagilarning bir nechtasi qutqarib olindi va hozirga qadar kamida olti kishi o'lgani tasdiqlangan.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ]
   ],
   "qs": [
    {
     "q": "By how much did China's economic size grow?",
     "a": [
      "90 times"
     ]
    },
    {
     "q": "What happened to several hostages?",
     "a": [
      "They were rescued"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news bulletin (120–150 words; the local news may be invented) with a growth with a multiplier, an expected rise and a minimum figure.",
   "sub": "A good answer uses martaga o'sdi, kutilmoqda and kamida.",
   "use": [
    "o'sdi",
    "kutilmoqda",
    "kamida"
   ],
   "model": [
    "1) Iqtisodiyot. Xitoyda iqtisodiyotdagi ilk islohotlar Den Syaoping rahbarligi ostida amalga oshirilgan. O'sha vaqtlardan buyon Xitoyning iqtisodiy hajmi 90 martaga o'sdi. 2) Mahalliy xabarlar. Kecha kechqurun kuchli yomg'ir tufayli daryo suvi ikki qishloqqa yetib keldi. Qurbonlar soni 15 ta, bu sonning o'sishi kutilmoqda. Hozirga qadar kamida olti kishi qutqarib olindi. Kamida yuzta uy suv ostida, taxminan 300 ta uy esa elektr tokisiz qoldi. Qidiruv ishlari yomon ob-havoga duch kelmoqda. Mahalliy shifoxonadagi bemorlar soni bir kunda uch martaga o'sdi. Rasmiylar aholiga suv va ovqat berilayotganini ma'lum qildi. Maktablar dushanba kuniga qadar yopiq bo'ladi. 3) Ob-havo. Keyingi ikki kunda yomg'ir davom etishi kutilmoqda. Bugun harorat taxminan o'n daraja bo'ladi, shamol tezligi esa soatiga 80 kilometrga yetishi mumkin. Haydovchilarga ehtiyot bo'lish va daryo yaqinidagi yo'llardan foydalanmaslik tavsiya etiladi. Keyingi xabarlar kechki soat oltida e'lon qilinadi. Diqqatingiz uchun rahmat.",
    "The model reports growth twice with martaga o'sdi, marks expectations with kutilmoqda and gives minimum figures with kamida; the flood and the weather are invented for practice."
   ]
  }
 }
]);
