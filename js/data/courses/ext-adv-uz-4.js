import { advBlock } from './_adv.js';

// Uzbek B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UZ_4 = advBlock('uz', 40, [
 {
  "level": "A1",
  "title": "Bu katta it: describing things",
  "goal": "Say what things, animals and places are like with an adjective before or after the noun.",
  "can": [
   "Put an adjective before a noun: katta it, qizil gullar",
   "Say what something is like: Tog'lar go'zal, Choy issiq",
   "Make it stronger with juda: juda yaxshi"
  ],
  "words": [
   [
    "go'zal",
    "beautiful",
    "adj"
   ],
   [
    "yangi",
    "new",
    "adj"
   ],
   [
    "eski",
    "old (of things)",
    "adj"
   ],
   [
    "yaxshi",
    "good",
    "adj"
   ],
   [
    "qizil",
    "red",
    "adj"
   ],
   [
    "oq",
    "white",
    "adj"
   ],
   [
    "qora",
    "black",
    "adj"
   ],
   [
    "shirin",
    "sweet",
    "adj"
   ],
   [
    "juda",
    "very",
    "adv"
   ],
   [
    "gul",
    "flower",
    "n"
   ],
   [
    "stol",
    "table",
    "n"
   ],
   [
    "mushuk",
    "cat",
    "n"
   ],
   [
    "mashina",
    "car",
    "n"
   ],
   [
    "tog'",
    "mountain",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjectives before and after the noun",
   "summary": "An adjective never changes: Bu katta it (It's a big dog), Sening uying katta (Your house is big).",
   "body": [
    "Put the adjective **before** the noun to name a kind of thing: **katta it** is a big dog, as in Bu katta it.",
    "Put it **after** the noun to make a full sentence. Uzbek needs no word for is or are here: Sening uying **katta**. Shakar **shirin**.",
    "The adjective stays the same with a plural noun; only the noun takes -lar: Tog'lar **go'zal**. Uning **qizil** gullari bor.",
    "**juda** (very) stands right before the adjective. When you describe yourself, the ending -man goes on the adjective: Men **juda** aqlli**man** (I am very smart)."
   ],
   "ex": [
    [
     "Bu katta it.",
     "It's a big dog."
    ],
    [
     "Sening uying katta.",
     "Your house is big."
    ],
    [
     "Tog'lar go'zal.",
     "The mountains are beautiful."
    ],
    [
     "Uning qizil gullari bor.",
     "She has red flowers."
    ],
    [
     "Shakar shirin.",
     "The sugar is sweet."
    ],
    [
     "Men juda aqlliman.",
     "I am very smart."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: It's a big dog.",
     [
      "Bu katta it."
     ]
    ],
    [
     "Say in Uzbek: The mountains are beautiful.",
     [
      "Tog'lar go'zal."
     ]
    ],
    [
     "Say in Uzbek: The tea is hot.",
     [
      "Choy issiq."
     ]
    ],
    [
     "Say in Uzbek: The coffee is cold.",
     [
      "Kofe sovuq."
     ]
    ],
    [
     "Say in Uzbek: She has red flowers.",
     [
      "Uning qizil gullari bor."
     ]
    ],
    [
     "Say to a friend in Uzbek: Your house is big.",
     [
      "Sening uying katta.",
      "Uying katta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yangi uy",
   "lines": [
    [
     "A",
     "Salom! Bu sening uyingmi?",
     "Hi! Is this your house?"
    ],
    [
     "B",
     "Ha, bu mening uyim. U kichik, lekin yangi.",
     "Yes, this is my house. It is small, but new."
    ],
    [
     "A",
     "Juda go'zal uy! Oq mushuk kimniki?",
     "A very beautiful house! Whose is the white cat?"
    ],
    [
     "B",
     "U mening mushugim. U juda yaxshi mushuk.",
     "It is my cat. It is a very good cat."
    ],
    [
     "A",
     "Qora mashina ham senikimi?",
     "Is the black car yours too?"
    ],
    [
     "B",
     "Yo'q, u otamning mashinasi. U eski.",
     "No, it is my father's car. It is old."
    ],
    [
     "A",
     "Stolda qizil gullar bor!",
     "There are red flowers on the table!"
    ],
    [
     "B",
     "Ha, ular onamning gullari. Choy issiq, marhamat!",
     "Yes, they are my mother's flowers. The tea is hot, please!"
    ]
   ],
   "qs": [
    {
     "q": "What is the house like?",
     "a": [
      "small but new",
      "small and new",
      "new"
     ]
    },
    {
     "q": "Whose car is the black car?",
     "a": [
      "his father's",
      "the father's",
      "father's"
     ]
    }
   ]
  },
  "text": {
   "title": "Mening uyim",
   "kind": "Story",
   "paras": [
    [
     "Mening uyim bu qishloqda. U katta emas, lekin yangi. Uyda uch xona bor.",
     "My house is in this village. It is not big, but it is new. There are three rooms in the house."
    ],
    [
     "Mening bir mushugim va bir itim bor. Mushugim oq, itim qora. Itim juda katta, lekin u yaxshi it.",
     "I have a cat and a dog. My cat is white, my dog is black. My dog is very big, but it is a good dog."
    ],
    [
     "Otamning eski mashinasi bor. Onamning qizil gullari bor. Bahor keldi, tog'lar go'zal.",
     "My father has an old car. My mother has red flowers. Spring has come, the mountains are beautiful."
    ]
   ],
   "qs": [
    {
     "q": "How many rooms are there in the house?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "What colour is the dog?",
     "a": [
      "black"
     ]
    },
    {
     "q": "What does the mother have?",
     "a": [
      "red flowers",
      "flowers"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and what is in it. Write 5–6 short sentences.",
   "sub": "Where the home is, what it is like, one thing with its colour, and an animal, a car or flowers.",
   "use": [
    "yangi",
    "qizil",
    "juda"
   ],
   "model": [
    "Mening uyim Toshkentda. U katta emas, lekin yangi. Xonamda oq stol bor. Stolda qizil gullar bor. Mening mushugim qora. U juda go'zal.",
    "The model puts some adjectives before the noun (oq stol, qizil gullar) and others at the end of the sentence (mushugim qora)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Stol ostida kim bor? Where things are",
  "goal": "Say exactly where something is: on, under, beside, between, inside, in front of, behind, near.",
  "can": [
   "Say on and under with ustida and ostida: stol ustida, stol ostida",
   "Say beside, between, inside and near with yonida, orasida, ichida, yaqinida",
   "Ask who or what is there: Stol ostida kim bor?"
  ],
  "words": [
   [
    "ustida",
    "on, on top of",
    "prep"
   ],
   [
    "ostida",
    "under",
    "prep"
   ],
   [
    "yonida",
    "beside, next to",
    "prep"
   ],
   [
    "orasida",
    "between",
    "prep"
   ],
   [
    "ichida",
    "inside",
    "prep"
   ],
   [
    "oldida",
    "in front of",
    "prep"
   ],
   [
    "orqasida",
    "behind",
    "prep"
   ],
   [
    "yaqinida",
    "near",
    "prep"
   ],
   [
    "maktab",
    "school",
    "n"
   ],
   [
    "do'kon",
    "shop",
    "n"
   ],
   [
    "pochta",
    "post office",
    "n"
   ],
   [
    "bino",
    "building",
    "n"
   ],
   [
    "kalit",
    "key",
    "n"
   ],
   [
    "daraxt",
    "tree",
    "n"
   ],
   [
    "sumka",
    "bag",
    "n"
   ]
  ],
  "grammar": {
   "title": "Place words: ustida, ostida, yonida, orasida",
   "summary": "Place words follow the noun: Kitobingiz stol ustida (Your book is on the table).",
   "body": [
    "English puts on or under before the noun. Uzbek puts the place word **after** it: stol **ustida** (on the table), stol **ostida** (under the table). Compare Kitobingiz stol ustida.",
    "Each place word is built from a noun for a part of space, the ending -i or -si (its) and -da (at): ust-i-da is literally at its top.",
    "The first noun may take -ning or stay bare. Both are found: Olma stol**ning** ustida. Kitobingiz stol ustida.",
    "With a person, the ending follows the person: **uning yonida** (beside him or her), **mening oldimda** (in front of me)."
   ],
   "ex": [
    [
     "Kitobingiz stol ustida.",
     "Your book is on the desk."
    ],
    [
     "Olma stolning ustida.",
     "The apple is on the table."
    ],
    [
     "Stol ostida kim bor?",
     "Who is under the table?"
    ],
    [
     "Biz maktab yaqinida yashaymiz.",
     "We live near the school."
    ],
    [
     "U uning yonida tiz cho'kdi.",
     "She knelt beside him."
    ],
    [
     "Ikki dunyo orasida yashayman.",
     "I live between two worlds."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: The apple is on the table.",
     [
      "Olma stolning ustida.",
      "Olma stol ustida."
     ]
    ],
    [
     "Ask in Uzbek: Who is under the table?",
     [
      "Stol ostida kim bor?"
     ]
    ],
    [
     "Say in Uzbek: We live near the school.",
     [
      "Biz maktab yaqinida yashaymiz.",
      "Maktab yaqinida yashaymiz."
     ]
    ],
    [
     "Say politely in Uzbek: Your book is on the desk.",
     [
      "Kitobingiz stol ustida.",
      "Sizning kitobingiz stol ustida."
     ]
    ],
    [
     "Say in Uzbek: The shop is beside the post office.",
     [
      "Do'kon pochta yonida.",
      "Do'kon pochtaning yonida."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kalitlarim qayerda?",
   "lines": [
    [
     "A",
     "Kalitlarim qayerda? Menga kalitlarim kerak.",
     "Where are my keys? I need my keys."
    ],
    [
     "B",
     "Ular stol ustida emasmi?",
     "Aren't they on the table?"
    ],
    [
     "A",
     "Yo'q. Stol ustida faqat kitoblar bor.",
     "No. There are only books on the table."
    ],
    [
     "B",
     "Stol ostida nima bor?",
     "What is under the table?"
    ],
    [
     "A",
     "Stol ostida mushuk bor.",
     "The cat is under the table."
    ],
    [
     "B",
     "Sumka u yerda, stulning orqasida. Kalitlaring uning ichida emasmi?",
     "The bag is there, behind the chair. Aren't your keys inside it?"
    ],
    [
     "A",
     "Topdim! Ular sumkamning ichida. Rahmat!",
     "Found them! They are inside my bag. Thanks!"
    ],
    [
     "B",
     "Endi do'konga boraylik. Do'kon pochta yonida.",
     "Now let's go to the shop. The shop is beside the post office."
    ]
   ],
   "qs": [
    {
     "q": "Where are the keys?",
     "a": [
      "in the bag",
      "inside the bag",
      "in her bag"
     ]
    },
    {
     "q": "What is under the table?",
     "a": [
      "the cat",
      "a cat",
      "cat"
     ]
    }
   ]
  },
  "text": {
   "title": "Bizning ko'cha",
   "kind": "Story",
   "paras": [
    [
     "Biz maktab yaqinida yashaymiz. Maktab katta bino. Maktabning oldida eski daraxtlar bor.",
     "We live near the school. The school is a big building. In front of the school there are old trees."
    ],
    [
     "Pochta qo'ng'ir bino. U bank va do'kon orasida. Do'konning orqasida kichik bog' bor.",
     "The post office is a brown building. It is between the bank and the shop. Behind the shop there is a small garden."
    ],
    [
     "Kecha men kalitlarimni yo'qotib qo'ydim. Ularni bog'da izladim, lekin topmadim. Keyin uyga keldim: kalitlar sumkamning ichida edi!",
     "Yesterday I lost my keys. I looked for them in the garden, but did not find them. Then I came home: the keys were inside my bag!"
    ]
   ],
   "qs": [
    {
     "q": "What is in front of the school?",
     "a": [
      "old trees",
      "trees"
     ]
    },
    {
     "q": "Where is the post office?",
     "a": [
      "between the bank and the shop",
      "between the shop and the bank"
     ]
    },
    {
     "q": "Where were the keys?",
     "a": [
      "in the bag",
      "inside the bag"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Men och edim: was and were",
  "goal": "Say what someone or something was like in the past and what people had or did not have.",
  "can": [
   "Say I was and he was with edim and edi: Men och edim, Suv issiq edi",
   "Say was not with emas edi: U kasal emas edi",
   "Say had and did not have with bor edi and yo'q edi"
  ],
  "words": [
   [
    "och",
    "hungry",
    "adj"
   ],
   [
    "omadli",
    "lucky",
    "adj"
   ],
   [
    "bobo",
    "grandfather",
    "n"
   ],
   [
    "buvi",
    "grandmother",
    "n"
   ],
   [
    "o'tgan hafta",
    "last week",
    "phrase"
   ],
   [
    "hech qachon",
    "never",
    "adv"
   ],
   [
    "o'sha vaqtda",
    "at that time",
    "phrase"
   ],
   [
    "fikr",
    "idea, opinion",
    "n"
   ],
   [
    "harorat",
    "temperature",
    "n"
   ],
   [
    "yuqori",
    "high",
    "adj"
   ],
   [
    "bog'",
    "garden",
    "n"
   ],
   [
    "qishloq",
    "village",
    "n"
   ],
   [
    "mehmon",
    "guest",
    "n"
   ],
   [
    "qo'shni",
    "neighbour",
    "n"
   ]
  ],
  "grammar": {
   "title": "The past of to be: edim, edi, edik",
   "summary": "Add edi after the description: Suv issiq edi (The water was hot).",
   "body": [
    "In the present Uzbek often has no word for is. In the past it needs one: **edi**. Compare Choy issiq (The tea is hot) and Suv issiq **edi** (The water was hot).",
    "The ending shows the person: men … **edim**, sen … **eding**, u … **edi**, biz … **edik**, siz … **edingiz**. Men och **edim**.",
    "For was not, put **emas** first: U hech qachon kasal **emas edi** (He was never sick).",
    "For had, say **bor edi**; for did not have, **yo'q edi**. The owner takes -ning: Ularning mushuki **yo'q edi**."
   ],
   "ex": [
    [
     "Men och edim.",
     "I was hungry."
    ],
    [
     "Suv issiq edi.",
     "The water was hot."
    ],
    [
     "Mening bobom arxeolog edi.",
     "My grandfather was an archaeologist."
    ],
    [
     "U hech qachon kasal emas edi.",
     "He was never sick."
    ],
    [
     "Ularning mushuki yo'q edi.",
     "They didn't have a cat."
    ],
    [
     "Bu bizning fikrimiz edi.",
     "That was our idea."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: I was hungry.",
     [
      "Men och edim.",
      "Och edim."
     ]
    ],
    [
     "Say in Uzbek: I was lucky.",
     [
      "Men omadli edim.",
      "Omadli edim."
     ]
    ],
    [
     "Say in Uzbek: The water was hot.",
     [
      "Suv issiq edi."
     ]
    ],
    [
     "Say in Uzbek: That was our idea.",
     [
      "Bu bizning fikrimiz edi."
     ]
    ],
    [
     "Say in Uzbek: They didn't have a cat.",
     [
      "Ularning mushuki yo'q edi."
     ]
    ],
    [
     "Say in Uzbek: His eyes were dark.",
     [
      "Uning ko'zlari qora edi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kecha qayerda eding?",
   "lines": [
    [
     "A",
     "Kecha qayerda eding?",
     "Where were you yesterday?"
    ],
    [
     "B",
     "Uyda edim. Men kasal edim.",
     "I was at home. I was ill."
    ],
    [
     "A",
     "Bugun qalaysan?",
     "How are you today?"
    ],
    [
     "B",
     "Yaxshi, rahmat. Kecha isitmam bor edi, bugun yo'q.",
     "Fine, thanks. Yesterday I had a fever, today I don't."
    ],
    [
     "A",
     "Kecha bizning uyda mehmonlar bor edi.",
     "Yesterday there were guests at our house."
    ],
    [
     "B",
     "Ular kim edi?",
     "Who were they?"
    ],
    [
     "A",
     "Bobom va uning eski do'sti. Uning do'sti arxeolog edi.",
     "My grandfather and his old friend. His friend was an archaeologist."
    ],
    [
     "B",
     "Men ham bobongni ko'rmoqchi edim!",
     "I wanted to see your grandfather too!"
    ]
   ],
   "qs": [
    {
     "q": "Why was B at home yesterday?",
     "a": [
      "he was ill",
      "she was ill",
      "ill",
      "sick"
     ]
    },
    {
     "q": "What was the grandfather's friend?",
     "a": [
      "an archaeologist",
      "archaeologist"
     ]
    }
   ]
  },
  "text": {
   "title": "Bobom",
   "kind": "Story",
   "paras": [
    [
     "Mening bobom arxeolog edi. U hech qachon kasal emas edi. Uning ko'zlari qora edi.",
     "My grandfather was an archaeologist. He was never sick. His eyes were dark."
    ],
    [
     "O'sha vaqtda bobom va buvimning uyi qishloqda edi. Uy kichik edi, lekin bog' katta edi. Ularning mashinasi yo'q edi.",
     "At that time my grandfather and grandmother's house was in a village. The house was small, but the garden was big. They didn't have a car."
    ],
    [
     "O'tgan yili men o'sha qishloqqa bordim. Suv sovuq edi, tog'lar go'zal edi. Men juda baxtli edim.",
     "Last year I went to that village. The water was cold, the mountains were beautiful. I was very happy."
    ]
   ],
   "qs": [
    {
     "q": "What was the grandfather's job?",
     "a": [
      "archaeologist",
      "an archaeologist"
     ]
    },
    {
     "q": "What was big?",
     "a": [
      "the garden",
      "garden"
     ]
    },
    {
     "q": "What did the grandparents not have?",
     "a": [
      "a car",
      "car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a day last week or last year that you remember well. Write 6–8 sentences.",
   "sub": "Where you were, what the weather was like, how you felt, and one thing that was not so.",
   "use": [
    "o'tgan hafta",
    "och",
    "omadli"
   ],
   "model": [
    "O'tgan hafta biz qishloqda edik. Havo issiq edi, lekin suv sovuq edi. Men juda och edim. Buvim osh pishirdi. Osh juda yaxshi edi. Bobom kasal emas edi, u omadli odam. O'sha kuni men baxtli edim.",
    "The model uses edik, edi, emas edi and edim, and mixes them with ordinary past verbs (pishirdi)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and polite endings at the counter and on the phone: gaplashmoqchisan, gaplashmoqchisiz",
  "goal": "Deal with a complaint politely and tell a friend about it, keeping -san and -siz apart.",
  "can": [
   "Ask what someone wants: gaplashmoqchisan (informal), gaplashmoqchisiz (polite)",
   "Agree politely with a stranger: Siz mutlaqo haqsiz",
   "Switch between a polite complaint and an informal message inside one task"
  ],
  "words": [
   [
    "mutlaqo",
    "absolutely, completely",
    "adv"
   ],
   [
    "haqsiz",
    "you are right (polite)",
    "phrase"
   ],
   [
    "haqiqatda ham",
    "really, actually",
    "phrase"
   ],
   [
    "nazarda tutmoq",
    "to mean, to have in mind",
    "v"
   ],
   [
    "mijoz",
    "customer",
    "n"
   ],
   [
    "shikoyat",
    "complaint",
    "n"
   ],
   [
    "direktor",
    "director, manager",
    "n"
   ],
   [
    "hozir",
    "now",
    "adv"
   ],
   [
    "band",
    "busy",
    "adj"
   ],
   [
    "kechirasiz",
    "excuse me, sorry (polite)",
    "phrase"
   ],
   [
    "albatta",
    "of course",
    "adv"
   ],
   [
    "chek",
    "receipt",
    "n"
   ],
   [
    "almashtirish",
    "to exchange, exchanging",
    "n"
   ],
   [
    "yordam",
    "help",
    "n"
   ],
   [
    "sotib olmoq",
    "to buy",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal -san and polite -siz on wishes, descriptions and actions in progress",
   "summary": "The same ending shows the register on every kind of sentence: Kim bilan gaplashmoqchisan? to a friend, Kim bilan gaplashmoqchisiz? to a caller.",
   "body": [
    "You know sen and siz with the present. The same pair of endings goes on **-moqchi** (want to): Kim bilan gaplashmoqchi**san**? is for a friend, Kim bilan gaplashmoqchi**siz**? is for a customer or a caller.",
    "It also goes straight onto a description. Siz mutlaqo haq**siz** means You are absolutely right. It is a good first answer to a complaint. To a friend, the same word ends in -san.",
    "With an action in progress it follows **-yap-**: Qayerga bor**yapsan**? (friend), Haqiqatda ham shuni nazarda tut**yapsizmi**? (polite).",
    "Once you have chosen siz, keep it in every verb until the conversation ends. Change only when you turn to another person."
   ],
   "ex": [
    [
     "Kim bilan gaplashmoqchisan?",
     "Who do you want to speak to? (informal)"
    ],
    [
     "Kim bilan gaplashmoqchisiz?",
     "Who do you want to speak to? (polite)"
    ],
    [
     "Siz mutlaqo haqsiz.",
     "You are absolutely right. (polite)"
    ],
    [
     "Qayerga boryapsan?",
     "Where are you going? (informal)"
    ],
    [
     "Haqiqatda ham shuni nazarda tutyapsizmi?",
     "Do you actually mean it? (polite)"
    ],
    [
     "Nima uchun siz saytingizni yangilamaysiz?",
     "Why don't you update your website? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a caller politely: Who do you want to speak to? (one verb with -moqchi)",
     [
      "Kim bilan gaplashmoqchisiz?"
     ]
    ],
    [
     "Ask a friend: Who do you want to speak to? (one verb with -moqchi)",
     [
      "Kim bilan gaplashmoqchisan?"
     ]
    ],
    [
     "Tell a customer politely: You are absolutely right.",
     [
      "Siz mutlaqo haqsiz.",
      "Mutlaqo haqsiz."
     ]
    ],
    [
     "Ask a friend: Where are you going (now)?",
     [
      "Qayerga boryapsan?"
     ]
    ],
    [
     "Ask a customer politely: Did you buy the medicine?",
     [
      "Dorini sotib oldingizmi?"
     ]
    ],
    [
     "Ask a friend: Did you buy the medicine?",
     [
      "Dorini sotib oldingmi?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Shikoyat",
   "lines": [
    [
     "A",
     "Assalomu alaykum! Kim bilan gaplashmoqchisiz?",
     "Hello! Who would you like to speak to?"
    ],
    [
     "B",
     "Assalomu alaykum! Direktor bilan gaplashmoqchiman. Shikoyatim bor.",
     "Hello! I'd like to speak to the manager. I have a complaint."
    ],
    [
     "A",
     "Kechirasiz, direktor hozir band. Nima bo'ldi?",
     "Sorry, the manager is busy now. What happened?"
    ],
    [
     "B",
     "Kecha sizdan telefon sotib oldim, lekin u ishlamayapti.",
     "Yesterday I bought a phone from you, but it isn't working."
    ],
    [
     "A",
     "Siz mutlaqo haqsiz, bu yaxshi emas. Chekingiz bormi?",
     "You are absolutely right, that is not good. Do you have your receipt?"
    ],
    [
     "B",
     "Ha, marhamat. Telefonni almashtirish mumkinmi?",
     "Yes, here you are. Is it possible to exchange the phone?"
    ],
    [
     "A",
     "Albatta. Ertaga kela olasizmi?",
     "Of course. Can you come tomorrow?"
    ],
    [
     "B",
     "Ha, kelaman. Yordamingiz uchun rahmat.",
     "Yes, I'll come. Thank you for your help."
    ]
   ],
   "qs": [
    {
     "q": "What is the complaint about?",
     "a": [
      "a phone that does not work",
      "a phone",
      "the phone is not working"
     ]
    },
    {
     "q": "When should the customer come back?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two messages (80–100 words in all): a polite complaint to a shop about something you bought, then an informal message asking a friend to go there with you.",
   "sub": "Siz forms throughout the first message, sen forms throughout the second, and the same facts in both.",
   "use": [
    "shikoyat",
    "mijoz",
    "chek"
   ],
   "model": [
    "1) Assalomu alaykum! Men do'koningizga doimo kelaman, eski mijozman. Afsuski, bugun shikoyatim bor. Kecha sizdan yangi telefon sotib oldim, lekin u ishlamayapti. Chek menda bor. Men pulni emas, boshqa telefonni xohlayman. Telefonni almashtirish mumkinmi? Ertaga soat o'nda do'konga kela olaman. Siz bu vaqtda do'konda bo'lasizmi? Yordamingiz uchun rahmat. 2) Salom, Aziz! Yangi telefonim ishlamayapti, men juda xafaman. Ertaga do'konga bormoqchiman. Sen ham men bilan kelasanmi? Sen telefonlarni yaxshi bilasan, menga yordam berasan. Keyin choy ichamiz. Seni soat to'qqizda maktab yonida kutaman. Xayr!",
    "The model keeps siz forms (sizdan, bo'lasizmi, yordamingiz) in the complaint and sen forms (kelasanmi, bilasan, seni) in the message to a friend."
   ]
  },
  "situations": [
   {
    "prompt": "You work at the front desk of a company. A caller you do not know says hello and nothing more. Ask politely who the caller wants to speak to.",
    "criteria": [
     "Uses the polite ending -siz on gaplashmoqchi",
     "Does not use sen or -san"
    ],
    "model": [
     "Kim bilan gaplashmoqchisiz?",
     "Who do you want to speak to?"
    ],
    "evidence": [
     "Kim bilan gaplashmoqchisiz?",
     "Who do you want to speak to? (polite)"
    ]
   },
   {
    "prompt": "You work in a shop. An older customer complains that the medicine she was sold is the wrong one. Agree with her and apologise. Then turn to your friend who works beside you and ask where he is going.",
    "criteria": [
     "Agrees with the customer using haqsiz, not haqsan",
     "Uses kechirasiz to the customer",
     "Switches to -san for the friend"
    ],
    "model": [
     "Kechirasiz, siz mutlaqo haqsiz. Qayerga boryapsan?",
     "Sorry, you are absolutely right. (to the friend) Where are you going?"
    ],
    "evidence": [
     "Siz mutlaqo haqsiz.",
     "You are absolutely right. (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Yozgan bo'lishi mumkin: working out what happened",
  "goal": "Draw conclusions about past events and show how sure you are.",
  "can": [
   "Say may have with -gan bo'lishi mumkin",
   "Say must be, I suppose with bo'lsa kerak",
   "Mark a likely conclusion with hoynahoy and an apparent one with ko'rinadi"
  ],
  "words": [
   [
    "hoynahoy",
    "probably, most likely",
    "adv"
   ],
   [
    "foydalangan",
    "used, made use of",
    "v"
   ],
   [
    "yozuv",
    "writing, inscription",
    "n"
   ],
   [
    "yorliq",
    "label",
    "n"
   ],
   [
    "sifatida",
    "as, in the role of",
    "prep"
   ],
   [
    "qo'shilgan",
    "added",
    "v"
   ],
   [
    "ilk bor",
    "for the first time",
    "phrase"
   ],
   [
    "ko'rinadi",
    "it seems, it appears",
    "v"
   ],
   [
    "tayyorgarlik",
    "preparation",
    "n"
   ],
   [
    "xavf",
    "danger",
    "n"
   ],
   [
    "haqiqiy",
    "real, true",
    "adj"
   ],
   [
    "yaqinda",
    "recently",
    "adv"
   ],
   [
    "joyida",
    "in its place",
    "adv"
   ],
   [
    "eshik",
    "door",
    "n"
   ],
   [
    "barg",
    "leaf",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction about the past: -gan bo'lishi mumkin, bo'lsa kerak, ko'rinadi",
   "summary": "-gan bo'lishi mumkin says that something may have happened: foydalangan bo'lishi mumkin (may have used).",
   "body": [
    "To say that something **may have happened**, put the main verb in -gan and add **bo'lishi mumkin**. Scientists do this with evidence from long ago: … kuchli tumshug'idan **foydalangan bo'lishi mumkin** (could have used its strong beak).",
    "**bo'lsa kerak** is a confident guess, like must be: Bu shunchaki mish-mish **bo'lsa kerak**. It also follows a verb in -gan: yozgan bo'lsa kerak (must have written).",
    "**hoynahoy** (most likely) marks the whole sentence as a conclusion, so the verb itself can be a plain -gan: Demak, **hoynahoy** bu yozuv shunchaki yorliq sifatida **qo'shilgan**.",
    "After -gan, **ko'rinadi** reports what the evidence looks like: … qo'lga o'rgatilgan **ko'rinadi** (seem to have been domesticated)."
   ],
   "ex": [
    [
     "Triseratoplar daraxt tanasini yeyishdan avval barglarini uzib tashlash uchun kuchli tumshug'idan foydalangan bo'lishi mumkin.",
     "A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ],
    [
     "Demak, hoynahoy bu yozuv shunchaki yorliq sifatida qo'shilgan.",
     "So, it is likely that the notation was added simply as a label."
    ],
    [
     "Echkilar ilk bor 10 ming yilcha avval Eronning Zagros tog'larida qo'lga o'rgatilgan ko'rinadi.",
     "Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran."
    ],
    [
     "Kim aytdi? Bu shunchaki mish-mish bo'lsa kerak.",
     "Who said so? It must be just a rumour."
    ],
    [
     "Hoynahoy, sovuq ob-havo — tayyorgarlik ko'rmagan odamlar duch keladigan yagona haqiqiy xavfdir.",
     "Cold weather is perhaps the only real danger the unprepared will face."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: So, it is likely that the notation was added simply as a label.",
     [
      "Demak, hoynahoy bu yozuv shunchaki yorliq sifatida qo'shilgan."
     ]
    ],
    [
     "Say in Uzbek, with -gan bo'lishi mumkin: A thief may have come in.",
     [
      "O'g'ri kirgan bo'lishi mumkin."
     ]
    ],
    [
     "Say in Uzbek, with bo'lsa kerak: My mother must have written this.",
     [
      "Buni onam yozgan bo'lsa kerak."
     ]
    ],
    [
     "Say in Uzbek: Who said so? It must be just a rumour.",
     [
      "Kim aytdi? Bu shunchaki mish-mish bo'lsa kerak."
     ]
    ],
    [
     "Say in Uzbek, with hoynahoy first: Most likely the window stayed open.",
     [
      "Hoynahoy, deraza ochiq qolgan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Eshik ochiq!",
   "lines": [
    [
     "A",
     "Eshik ochiq! Uyda kim bor?",
     "The door is open! Who is at home?"
    ],
    [
     "B",
     "Hech kim. Ukam eshikni yopmagan bo'lishi mumkin.",
     "Nobody. My younger brother may not have closed the door."
    ],
    [
     "A",
     "Deraza ham ochiq. O'g'ri kirgan bo'lishi mumkin!",
     "The window is open too. A thief may have come in!"
    ],
    [
     "B",
     "Yo'q, hamma narsa joyida. Hoynahoy, deraza kechadan beri ochiq qolgan.",
     "No, everything is in its place. Most likely the window has stayed open since yesterday."
    ],
    [
     "A",
     "Stol ustida bir yozuv bor. Buni kim yozgan?",
     "There is a note on the table. Who wrote this?"
    ],
    [
     "B",
     "Buni onam yozgan bo'lsa kerak. Bu uning yozuvi.",
     "My mother must have written this. It is her handwriting."
    ],
    [
     "A",
     "Demak, onang yaqinda uydan chiqqan ko'rinadi.",
     "So it seems your mother left home recently."
    ],
    [
     "B",
     "Ha, men ham shunday deb o'ylayman.",
     "Yes, I think so too."
    ]
   ],
   "qs": [
    {
     "q": "Since when has the window most likely been open?",
     "a": [
      "yesterday",
      "since yesterday"
     ]
    },
    {
     "q": "Who must have written the note?",
     "a": [
      "B's mother",
      "the mother",
      "his mother",
      "her mother"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Nafaqat … balki: emphasis and focus",
  "goal": "Put the weight of a sentence where you want it and correct a wrong idea.",
  "can": [
   "Join two points with nafaqat … balki … ham",
   "Correct a wrong idea with … emas, balki …",
   "Single something out with aynan, faqatgina and hatto"
  ],
  "words": [
   [
    "nafaqat",
    "not only",
    "conj"
   ],
   [
    "aynan",
    "exactly, precisely (this one)",
    "adv"
   ],
   [
    "faqatgina",
    "only, solely",
    "adv"
   ],
   [
    "hatto",
    "even",
    "adv"
   ],
   [
    "so'rovlar",
    "requests, inquiries",
    "n"
   ],
   [
    "sayyohlik",
    "tourism, tourist",
    "adj"
   ],
   [
    "agentlik",
    "agency",
    "n"
   ],
   [
    "o'zgartirish",
    "change, alteration",
    "n"
   ],
   [
    "ildiz",
    "root",
    "n"
   ],
   [
    "boylik",
    "wealth, riches",
    "n"
   ],
   [
    "moda",
    "fashion",
    "n"
   ],
   [
    "suhbat",
    "conversation",
    "n"
   ],
   [
    "xato",
    "mistake",
    "n"
   ],
   [
    "nihoyatda",
    "extremely",
    "adv"
   ],
   [
    "muhim",
    "important",
    "adj"
   ],
   [
    "yuz berdi",
    "happened, took place",
    "v"
   ]
  ],
  "grammar": {
   "title": "Focus: nafaqat … balki, emas … balki, aynan",
   "summary": "emas, balki corrects an idea: mehmonxonalarga emas, balki avval sayyohlik agentligi orqali (not to the hotels but first through the travel agent).",
   "body": [
    "**nafaqat A, balki B ham** adds a second, stronger point. Both parts carry the same case ending: nafaqat barglar**ni**, balki … ildizlar**ni ham** (not only leaves but also roots).",
    "**A emas, balki B** replaces one idea with another: uning ichida **emas, balki** Qohiradagi Misr muzeyiga ko'chirilgan. Here balki means but rather, not perhaps.",
    "**aynan** stands directly before the word it points at: **aynan shu vaqtda** yuz berdi is close to English It was at this time that ….",
    "**faqatgina** (only) and **hatto** (even) also stand before the part they stress: **faqatgina** koinotning kengayishiga ta'siri sababli."
   ],
   "ex": [
    [
     "Triseratopning tishlari nafaqat barglarni, balki nihoyatda qattiq shoxlar va ildizlarni ham eza olgan bo'lardi.",
     "A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "Maqbaraning aql bovar qilmas boyliklari endi uning ichida emas, balki Qohiradagi Misr muzeyiga ko'chirilgan.",
     "The fabulous riches of the tomb are no longer in it, but have been removed to the Egyptian Museum in Cairo."
    ],
    [
     "Moda poytaxti unvonining Konstantinopoldan Parijga o'tishi aynan shu vaqtda yuz berdi.",
     "It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made."
    ],
    [
     "Uning mavjudligi faqatgina koinotning kengayishiga ta'siri sababli ma'lumdir.",
     "Its existence is known only because of its effects on the expansion of the universe."
    ],
    [
     "Barcha o'zgartirishlar va so'rovlar bevosita mehmonxonalarga emas, balki avval sayyohlik agentligi orqali yuborilishi kerak.",
     "Any amendments or requests though should be coursed through the travel agent first and not directly with the hotel."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: We need not only a hotel but also train tickets.",
     [
      "Bizga nafaqat mehmonxona, balki poyezd chiptalari ham kerak."
     ]
    ],
    [
     "Say in Uzbek, starting with Eng muhim narsa: The most important thing is not money but time.",
     [
      "Eng muhim narsa pul emas, balki vaqt.",
      "Eng muhim narsa pul emas, balki vaqtdir."
     ]
    ],
    [
     "Fill the gap with the word for exactly: Moda poytaxti unvonining Konstantinopoldan Parijga o'tishi … shu vaqtda yuz berdi.",
     [
      "aynan"
     ]
    ],
    [
     "Say in Uzbek: She kissed me, not him.",
     [
      "U meni o'pdi, uni emas."
     ]
    ],
    [
     "Say in Uzbek: I read only the first translation.",
     [
      "Men faqat birinchi tarjimani o'qidim.",
      "Faqat birinchi tarjimani o'qidim."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sayyohlik agentligida",
   "lines": [
    [
     "A",
     "Assalomu alaykum! Mehmonxonaga so'rov yubormoqchiman.",
     "Hello! I want to send a request to the hotel."
    ],
    [
     "B",
     "Kechirasiz, so'rovlar mehmonxonaga emas, balki agentlik orqali yuboriladi.",
     "Sorry, requests are sent not to the hotel but through the agency."
    ],
    [
     "A",
     "Tushunaman. Biz nafaqat Samarqandni, balki Buxoroni ham ko'rmoqchimiz.",
     "I see. We want to see not only Samarkand but also Bukhara."
    ],
    [
     "B",
     "Ajoyib! Qachon borasiz?",
     "Excellent! When are you going?"
    ],
    [
     "A",
     "Bahorda. Bizga aynan shu vaqt yoqadi.",
     "In spring. That is exactly the time we like."
    ],
    [
     "B",
     "Sizga faqatgina mehmonxona kerakmi?",
     "Do you need only a hotel?"
    ],
    [
     "A",
     "Yo'q, bizga nafaqat mehmonxona, balki poyezd chiptalari ham kerak.",
     "No, we need not only a hotel but also train tickets."
    ],
    [
     "B",
     "Yaxshi, hammasini bugun buyurtma qilaman.",
     "Fine, I'll order everything today."
    ]
   ],
   "qs": [
    {
     "q": "How are requests sent?",
     "a": [
      "through the agency",
      "via the agency"
     ]
    },
    {
     "q": "What else do they need besides a hotel?",
     "a": [
      "train tickets",
      "tickets"
     ]
    }
   ]
  },
  "text": {
   "title": "Sayohat nima beradi?",
   "kind": "Opinion",
   "paras": [
    [
     "Ko'pchilik sayohat faqatgina dam olish deb o'ylaydi. Menimcha, bu to'g'ri emas. Sayohat nafaqat dam olish, balki o'rganish hamdir.",
     "Many people think travel is only rest. In my opinion this is not right. Travel is not only rest but also learning."
    ],
    [
     "Yangi shaharda men nafaqat muzeylarga, balki bozorlarga ham boraman. Aynan bozorda odamlar bilan gaplashish oson. Ular hatto o'z oilasi haqida ham aytib beradi.",
     "In a new city I go not only to museums but also to markets. It is in the market that it is easy to talk to people. They even tell you about their own family."
    ],
    [
     "Sayohatda eng muhim narsa pul emas, balki vaqtdir. Shuning uchun men o'nta shaharga emas, balki bitta shaharga bormoqchiman. Men uni yaxshiroq bilishni xohlayman.",
     "The most important thing in travel is not money but time. So I want to go not to ten cities but to one city. I want to know it better."
    ]
   ],
   "qs": [
    {
     "q": "What is travel besides rest, for the writer?",
     "a": [
      "learning"
     ]
    },
    {
     "q": "Where is it easy to talk to people?",
     "a": [
      "at the market",
      "in the market",
      "market"
     ]
    },
    {
     "q": "What matters most in travel?",
     "a": [
      "time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion (100–130 words): what matters most when you learn a language?",
   "sub": "Correct a common idea with emas, balki; add a point with nafaqat … balki; single something out with aynan; end with a clear opinion.",
   "use": [
    "nafaqat",
    "aynan",
    "hatto"
   ],
   "model": [
    "Til o'rganish haqida ko'p fikrlar bor. Ba'zilar faqatgina grammatika muhim deb o'ylaydi. Menimcha, bu to'g'ri emas. Til nafaqat qoidalar, balki odamlar, musiqa va tarix hamdir. Men o'zbek tilini ikki yil oldin o'rgana boshladim. Avval faqat kitob o'qidim va hatto oddiy savolga ham javob bera olmadim. Keyin o'zbek do'stlarim bilan har kuni gaplasha boshladim. Aynan shu vaqtda hamma narsa o'zgardi. Do'stlarim menga nafaqat yangi so'zlarni, balki qo'shiqlarni ham o'rgatdi. Endi men xatodan qo'rqmayman, chunki xato muammo emas, balki yaxshi o'qituvchidir. Albatta, grammatika ham kerak: qoidalarni bilmasdan to'g'ri yozish qiyin. Lekin men uchun eng muhim narsa kitob emas, balki suhbatdir. Shuning uchun har kuni kamida o'n daqiqa gapiring, hatto bu sizga qiyin bo'lsa ham.",
    "The model corrects an idea twice with emas, balki, builds with nafaqat … balki … ham, and uses aynan for the turning point."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Vaqt o'tishi bilan: as soon as, once, the more … the more",
  "goal": "Link a change to the moment or the process that brings it about.",
  "can": [
   "Say as soon as with -ishi bilan: chiqishingiz bilan",
   "Say once or after with -gach: maktabni tamomlagach",
   "Say the more … the more with sari and qancha … shuncha"
  ],
  "words": [
   [
    "vaqt o'tishi bilan",
    "over time, as time passes",
    "phrase"
   ],
   [
    "o'tgach",
    "after … had passed",
    "v"
   ],
   [
    "sari",
    "as, the more … (with -gan)",
    "prep"
   ],
   [
    "shuncha",
    "that much, (the more …) the more",
    "adv"
   ],
   [
    "tobora",
    "increasingly, more and more",
    "adv"
   ],
   [
    "orqaga",
    "back, backwards",
    "adv"
   ],
   [
    "oqim",
    "current, flow",
    "n"
   ],
   [
    "qiyin",
    "difficult",
    "adj"
   ],
   [
    "sekin",
    "slowly, slow",
    "adv"
   ],
   [
    "kam",
    "little, few",
    "adv"
   ],
   [
    "tepaga",
    "up, to the top",
    "adv"
   ],
   [
    "daryo",
    "river",
    "n"
   ],
   [
    "yo'l",
    "road, way",
    "n"
   ],
   [
    "tamomlagach",
    "once … had finished",
    "v"
   ],
   [
    "markaz",
    "centre",
    "n"
   ]
  ],
  "grammar": {
   "title": "Moment and process: -ishi bilan, -gach, sari, qancha … shuncha",
   "summary": "-ishi bilan means as soon as: oqimdan chiqishingiz bilan (as soon as you get out of the current).",
   "body": [
    "**-ishi bilan** is the verbal noun in -ish, a personal ending and bilan. It means **as soon as**: Oqimdan chiq**ishingiz bilan** …. With vaqt it gives the set phrase **vaqt o'tishi bilan** (over time).",
    "**-gach** means **once** or **after** and takes no personal ending: maktabni tamomla**gach** (once he had finished school), bir qancha yil o't**gach** (after several years had passed).",
    "**-gan + personal ending + sari** links two changes that go on together: uzoqlash**ganingiz sari** gaz siyraklashib boradi (the gas gets thinner as you move away).",
    "**qancha … -sa, shuncha …** compares two amounts: **qancha** kichik bo'l**sa**, … **shuncha** past bo'ladi (the smaller …, the lower …)."
   ],
   "ex": [
    [
     "Oqimdan chiqishingiz bilan orqaga qaytib suzish odatdagidan ko'ra qiyin bo'lmaydi.",
     "As soon as you get out of the current, swimming back is no more difficult than normally."
    ],
    [
     "Quyosh markazidan uzoqlashganingiz sari gaz siyraklashib boradi.",
     "The gas becomes thinner as you go farther from the center of the Sun."
    ],
    [
     "An'anaga ko'ra, taxt vorisi maktabni tamomlagach, to'g'ri harbiy xizmatga jo'nardi.",
     "Traditionally, the heir to the throne would go straight into the military after finishing school."
    ],
    [
     "Rossbi soni qancha kichik bo'lsa, yulduzning magnetik o'zgarishlarga nisbatan faolligi shuncha past bo'ladi.",
     "The smaller the Rossby number, the less active the star with respect to magnetic reversals."
    ],
    [
     "Vaqt o'tishi bilan populyatsiya o'zining yangi muhitiga moslasha boshlar ekan, u boshqa populyatsiyaga tobora kamroq o'xshay boradi.",
     "Over time, as the new population begins to adapt to its new environment, it starts to look less and less like the other population."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek, with -ishi bilan: As soon as the rain starts, we'll go back.",
     [
      "Yomg'ir boshlanishi bilan orqaga qaytamiz.",
      "Yomg'ir boshlanishi bilan biz orqaga qaytamiz."
     ]
    ],
    [
     "Say in Uzbek, with -gach: After two hours have passed, we'll rest.",
     [
      "Ikki soat o'tgach, dam olamiz.",
      "Ikki soat o'tgach, biz dam olamiz."
     ]
    ],
    [
     "Say in Uzbek: The gas becomes thinner as you go farther from the center of the Sun.",
     [
      "Quyosh markazidan uzoqlashganingiz sari gaz siyraklashib boradi."
     ]
    ],
    [
     "Complete with one word: Qancha sekin yursangiz, … kam charchaysiz.",
     [
      "shuncha"
     ]
    ],
    [
     "Give the Uzbek set phrase for: over time, as time passes.",
     [
      "vaqt o'tishi bilan"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tog' yo'lida",
   "lines": [
    [
     "A",
     "Bu yo'l qiyinmi?",
     "Is this road difficult?"
    ],
    [
     "B",
     "Avval oson, lekin tepaga chiqqaningiz sari qiyin bo'lib boradi.",
     "At first it's easy, but it gets harder as you go up."
    ],
    [
     "A",
     "Qachon dam olamiz?",
     "When do we rest?"
    ],
    [
     "B",
     "Ikki soat o'tgach, daryo yonida dam olamiz.",
     "After two hours we'll rest beside the river."
    ],
    [
     "A",
     "Yomg'ir yog'sa, nima qilamiz?",
     "What do we do if it rains?"
    ],
    [
     "B",
     "Yomg'ir boshlanishi bilan orqaga qaytamiz.",
     "We'll turn back as soon as the rain starts."
    ],
    [
     "A",
     "Tushunaman. Tezroq yuraylikmi?",
     "I see. Shall we walk faster?"
    ],
    [
     "B",
     "Yo'q. Qancha sekin yursangiz, shuncha kam charchaysiz.",
     "No. The slower you walk, the less tired you get."
    ]
   ],
   "qs": [
    {
     "q": "Where will they rest?",
     "a": [
      "beside the river",
      "by the river",
      "at the river"
     ]
    },
    {
     "q": "What will they do when the rain starts?",
     "a": [
      "go back",
      "turn back",
      "return"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register at work: lozim, tavsiya qilinadi and the direct command",
  "goal": "Give the same instruction as a direct command, a polite request and an official notice.",
  "can": [
   "Write an official instruction with -ish zarur, -ishlari lozim and tavsiya qilinadi",
   "Use a polite -ing request to one person and an informal command to a friend",
   "Address people at work by title and surname: janob Karimov"
  ],
  "words": [
   [
    "tavsiya qilinadi",
    "it is recommended (formal)",
    "phrase"
   ],
   [
    "talab qilinadi",
    "it is required (formal)",
    "phrase"
   ],
   [
    "lozim",
    "necessary, must (formal)",
    "adj"
   ],
   [
    "zarur",
    "necessary (formal)",
    "adj"
   ],
   [
    "xarid qilish",
    "to purchase, purchasing (formal)",
    "n"
   ],
   [
    "janob",
    "Mr (formal)",
    "n"
   ],
   [
    "lavozimi",
    "his or her position, post",
    "n"
   ],
   [
    "familiya",
    "surname",
    "n"
   ],
   [
    "hisobot",
    "report",
    "n"
   ],
   [
    "yig'ilish",
    "meeting",
    "n"
   ],
   [
    "xodim",
    "employee, member of staff",
    "n"
   ],
   [
    "chaqiradi",
    "calls (someone by a name)",
    "v"
   ],
   [
    "ehtiyot",
    "careful, caution",
    "adj"
   ],
   [
    "tayyor",
    "ready",
    "adj"
   ],
   [
    "bir-birini",
    "each other",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Formal notices and informal commands: -ish zarur, -ishlari lozim, -ing, the bare verb",
   "summary": "A notice avoids naming you: ehtiyot bo'lish zarur (it is necessary to be careful).",
   "body": [
    "To a friend the bare verb is enough: Ishingni **qil**! To a customer or colleague use the polite -ing: Uyda **qoling**. Iltimos, niqob **taqing**.",
    "A notice, a rule or an official letter leaves the reader out. It uses the verbal noun with **zarur**, **tavsiya qilinadi** or **talab qilinadi**: chiptani bir necha kun avval xarid qil**ish tavsiya qilinadi**.",
    "When the rule is for a named group, the verbal noun takes the group's ending and **lozim** follows: erkaklar … shim kiy**ishlari lozim** (men are required to wear trousers).",
    "Distance also shows in names. One of the examples describes a formal office where colleagues call each other by surname or by job title: **familiyasi yoki lavozimlarining nomi bilan**. The title **janob** (Mr) comes before the surname, as in janob Kostello."
   ],
   "ex": [
    [
     "Tumanlararo avtobuslar ko'p hollarda to'la bo'lganligi tufayli, chiptani bir necha kun avval xarid qilish tavsiya qilinadi.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance. (formal)"
    ],
    [
     "So'ng lampochkani almashtirish talab qilinadi. Lampochkani almashtirishda ehtiyot bo'lish zarur.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb. (formal)"
    ],
    [
     "Xuddi shu tarzda, erkaklar tizzalarni yopib turuvchi shim kiyishlari lozim.",
     "Along the same line, men are required to wear trousers covering the knees. (formal)"
    ],
    [
     "Kostyum-shimlar standart ish kiyimidir, hamkasblar esa bir-birini familiyasi yoki lavozimlarining nomi bilan chaqiradi.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    [
     "Uyda qoling.",
     "Stay home. (polite or plural)"
    ],
    [
     "Ishingni qil!",
     "Mind your own business! (informal)"
    ]
   ],
   "drills": [
    [
     "Write as a notice, with zarur: It is necessary to send the report today.",
     [
      "Hisobotni bugun yuborish zarur."
     ]
    ],
    [
     "Write as a rule, with lozim: All employees must take part.",
     [
      "Barcha xodimlar qatnashishlari lozim."
     ]
    ],
    [
     "Say politely to the public: Stay home.",
     [
      "Uyda qoling."
     ]
    ],
    [
     "Say informally to a friend: Send the report today!",
     [
      "Hisobotni bugun yubor!",
      "Bugun hisobotni yubor!"
     ]
    ],
    [
     "Greet Mr Karimov formally: Hello, Mr Karimov!",
     [
      "Assalomu alaykum, janob Karimov!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hisobot tayyor",
   "lines": [
    [
     "A",
     "Assalomu alaykum, janob Karimov! Hisobot tayyor.",
     "Hello, Mr Karimov! The report is ready."
    ],
    [
     "B",
     "Rahmat. Hisobotni bugun yuborish zarur.",
     "Thank you. It is necessary to send the report today."
    ],
    [
     "A",
     "Uni kimga yuborishim kerak?",
     "Who should I send it to?"
    ],
    [
     "B",
     "Direktorga. Xatda uning familiyasi va lavozimini yozish tavsiya qilinadi.",
     "To the director. It is recommended to write his surname and position in the letter."
    ],
    [
     "A",
     "Yig'ilish soat nechada boshlanadi?",
     "What time does the meeting start?"
    ],
    [
     "B",
     "Soat uchda. Barcha xodimlar qatnashishlari lozim.",
     "At three. All employees must take part."
    ],
    [
     "A",
     "Tushunaman. Hamkasblarimga ham aytaman.",
     "I see. I'll tell my colleagues too."
    ],
    [
     "B",
     "Rahmat. Iltimos, yig'ilishga hisobotni ham olib keling.",
     "Thank you. Please bring the report to the meeting too."
    ]
   ],
   "qs": [
    {
     "q": "When must the report be sent?",
     "a": [
      "today"
     ]
    },
    {
     "q": "Who must take part in the meeting?",
     "a": [
      "all employees",
      "all the employees",
      "everyone"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You run the office travel desk. Write one line for the notice board telling all staff that buying tickets a few days ahead is advisable. You are not addressing one person.",
    "criteria": [
     "Uses the impersonal tavsiya qilinadi with a verbal noun in -ish",
     "Does not use sen, siz or a command form"
    ],
    "model": [
     "Chiptani bir necha kun avval xarid qilish tavsiya qilinadi.",
     "It is advisable to purchase a ticket a few days in advance."
    ],
    "evidence": [
     "Tumanlararo avtobuslar ko'p hollarda to'la bo'lganligi tufayli, chiptani bir necha kun avval xarid qilish tavsiya qilinadi.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ]
   },
   {
    "prompt": "The report is due today. First tell your close friend at the next desk to send it. Then write the same instruction as an official rule for all employees.",
    "criteria": [
     "Uses the bare command yubor to the friend",
     "Uses -ishlari lozim for the staff rule",
     "Keeps the informal and the official sentence apart"
    ],
    "model": [
     "Hisobotni bugun yubor! Barcha xodimlar hisobotni bugun yuborishlari lozim.",
     "Send the report today! (to a friend) All employees must send the report today. (official)"
    ],
    "evidence": [
     "Xuddi shu tarzda, erkaklar tizzalarni yopib turuvchi shim kiyishlari lozim.",
     "Along the same line, men are required to wear trousers covering the knees."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Yakun yasadi, duch kelmoqda: fixed verb phrases of formal Uzbek",
  "goal": "Use the verb phrases that news and reports rely on, each with the case it needs.",
  "can": [
   "End, affect and face something with -ga yakun yasamoq, -ga ta'sir ko'rsatmoq, -ga duch kelmoq",
   "Suffer from or refuse something with -dan aziyat chekmoq, -dan bosh tortmoq",
   "Report what was carried out with amalga oshirilgan"
  ],
  "words": [
   [
    "yakun yasadi",
    "put an end to",
    "v"
   ],
   [
    "ta'sir ko'rsatdi",
    "influenced, affected",
    "v"
   ],
   [
    "aziyat chekkan",
    "having suffered",
    "v"
   ],
   [
    "duch kelmoqda",
    "is facing, is meeting with",
    "v"
   ],
   [
    "amalga oshirilgan",
    "carried out, implemented",
    "v"
   ],
   [
    "bosh tortdi",
    "refused, gave up",
    "v"
   ],
   [
    "qo'lga kiritdi",
    "won, obtained",
    "v"
   ],
   [
    "islohot",
    "reform",
    "n"
   ],
   [
    "ziddiyat",
    "conflict",
    "n"
   ],
   [
    "mag'lubiyatga uchradi",
    "was defeated",
    "v"
   ],
   [
    "halokat",
    "crash, disaster",
    "n"
   ],
   [
    "sharoit",
    "conditions",
    "n"
   ],
   [
    "rahbarlik",
    "leadership",
    "n"
   ],
   [
    "qarz",
    "debt",
    "n"
   ],
   [
    "vazir",
    "minister",
    "n"
   ]
  ],
  "grammar": {
   "title": "Verb phrases and their cases: yakun yasamoq, aziyat chekmoq, duch kelmoq",
   "summary": "Learn the phrase with its case: ziddiyatlardan aziyat chekkan (has suffered from conflicts).",
   "body": [
    "Formal Uzbek often prefers a noun plus a light verb to a single verb. **yakun yasamoq** (literally to make an end) governs **-ga**: mag'lubiyatlar seriyasi**ga yakun yasadi** (ended a losing streak).",
    "**ta'sir ko'rsatmoq** (to show influence) and **duch kelmoq** (to run into) also take **-ga**, which becomes -ka after k: ko'ylak**ka** … kuchli **ta'sir ko'rsatdi**; qattiq yer sharoitlari**ga duch kelmoqda**.",
    "**aziyat chekmoq** (to suffer) and **bosh tortmoq** (to refuse, abandon) take **-dan**: ziddiyatlar**dan aziyat chekkan**; bu g'oya**dan bosh tortishlari** kerak.",
    "**amalga oshirmoq** (to carry out) takes an ordinary object. In reports it is usually passive: islohotlar … **amalga oshirilgan**."
   ],
   "ex": [
    [
     "Bu Springboks uchun besh o'yindan iborat mag'lubiyatlar seriyasiga yakun yasadi.",
     "For the Springboks, it ended a five-match losing streak."
    ],
    [
     "Moldova etnik ziddiyatlardan aziyat chekkan ko'p millatli respublikadir.",
     "Moldova is a multi-ethnic republic that has suffered from ethnic conflict."
    ],
    [
     "Dastlab ko'ylakka sharqdagi Vizantiya madaniyati kuchli ta'sir ko'rsatdi.",
     "At the beginning dress was heavily influenced by the Byzantine culture in the east."
    ],
    [
     "Halokat sodir bo'lgan joyni qidirish harakatlari yomon ob-havo hamda qattiq yer sharoitlariga duch kelmoqda.",
     "Efforts to search for the crash site are being met by bad weather and harsh terrain."
    ],
    [
     "Iqtisodiyotdagi ilk islohotlar Den Syaoping rahbarligi ostida amalga oshirilgan.",
     "The first economic reforms were made under the leadership of Deng Xiaoping."
    ],
    [
     "Ular bu g'oyadan bosh tortishlari kerak.",
     "They must abandon the idea."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: They must abandon the idea.",
     [
      "Ular bu g'oyadan bosh tortishlari kerak."
     ]
    ],
    [
     "Add the right case ending to ziddiyatlar: Moldova etnik … aziyat chekkan ko'p millatli respublikadir.",
     [
      "ziddiyatlardan"
     ]
    ],
    [
     "Add the right case ending to ko'ylak: Dastlab … sharqdagi Vizantiya madaniyati kuchli ta'sir ko'rsatdi.",
     [
      "ko'ylakka"
     ]
    ],
    [
     "Say in Uzbek, with yakun yasadi: The minister put an end to the rumours.",
     [
      "Vazir mish-mishlarga yakun yasadi."
     ]
    ],
    [
     "Say in Uzbek: The reforms are facing problems.",
     [
      "Islohotlar muammolarga duch kelmoqda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Islohotlar haqida maqola",
   "lines": [
    [
     "A",
     "Yangi islohotlar haqida maqola yozyapsizmi?",
     "Are you writing an article about the new reforms?"
    ],
    [
     "B",
     "Ha. Ular o'tgan yili amalga oshirilgan, lekin hozir muammolarga duch kelmoqda.",
     "Yes. They were carried out last year, but now they are facing problems."
    ],
    [
     "A",
     "Qanday muammolarga?",
     "What problems?"
    ],
    [
     "B",
     "Kichik kompaniyalar qarzdan aziyat chekmoqda.",
     "Small companies are suffering from debt."
    ],
    [
     "A",
     "Hukumat bu g'oyadan bosh tortadimi?",
     "Will the government abandon this idea?"
    ],
    [
     "B",
     "Yo'q. Vazir kecha bu mish-mishlarga yakun yasadi.",
     "No. The minister put an end to these rumours yesterday."
    ],
    [
     "A",
     "U nima dedi?",
     "What did he say?"
    ],
    [
     "B",
     "\"Islohotlar davom etadi va iqtisodiyotga kuchli ta'sir ko'rsatadi\", dedi.",
     "He said, \"The reforms will continue and will have a strong effect on the economy.\""
    ]
   ],
   "qs": [
    {
     "q": "What are small companies suffering from?",
     "a": [
      "debt",
      "debts"
     ]
    },
    {
     "q": "What did the minister put an end to?",
     "a": [
      "the rumours",
      "rumours",
      "rumors"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Deb ataladi, hisoblanadi, anglatadi: academic definitions",
  "goal": "Define a term, classify a thing and say what it consists of in academic Uzbek.",
  "can": [
   "Name a thing with deb ataladi and deyiladi",
   "Classify it with hisoblanadi and sanaladi",
   "Say what it is made of with -dan tashkil topgan"
  ],
  "words": [
   [
    "deb ataladi",
    "is called",
    "v"
   ],
   [
    "deyiladi",
    "is called, is said",
    "v"
   ],
   [
    "hisoblanadi",
    "is considered, counts as",
    "v"
   ],
   [
    "sanaladi",
    "is regarded as",
    "v"
   ],
   [
    "anglatadi",
    "means, signifies",
    "v"
   ],
   [
    "tashkil topgan",
    "made up of",
    "v"
   ],
   [
    "atama",
    "term",
    "n"
   ],
   [
    "tushuncha",
    "concept",
    "n"
   ],
   [
    "hujayra",
    "cell",
    "n"
   ],
   [
    "organizm",
    "organism",
    "n"
   ],
   [
    "birlik",
    "unit",
    "n"
   ],
   [
    "qatlam",
    "layer",
    "n"
   ],
   [
    "yuza",
    "surface",
    "n"
   ],
   [
    "tarkibiy",
    "structural, constituent",
    "adj"
   ],
   [
    "yuqumli",
    "contagious",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Defining and classifying: deb ataladi, deyiladi, hisoblanadi, sanaladi",
   "summary": "Oyning tashqi qatlami qobiq deyiladi (The outer layer of the Moon is called the crust).",
   "body": [
    "To **name** a thing, put the new term right before **deyiladi** or **deb ataladi**: Oyning tashqi qatlami **qobiq deyiladi**; … madaniy turizm **deb ataladi**.",
    "To **classify** it, use **hisoblanadi** or **sanaladi**. The class stands before the verb with no case ending: Hujayra … eng mayda … **birligi hisoblanadi**; … metall **sanaladi**.",
    "A short definition can use a dash, **bu** and the ending **-dir**: Yuqumli kasallik — **bu** … kasallik**dir**.",
    "**tashkil topgan** says what something is made up of. It needs **-dan** on the last part: toshlar hamda chang**dan tashkil topgan**."
   ],
   "ex": [
    [
     "Oy yuzasi toshlar hamda changdan tashkil topgan. Oyning tashqi qatlami qobiq deyiladi.",
     "The surface of the Moon is made of rocks and dust. The outer layer of the Moon is called the crust."
    ],
    [
     "Hujayra tirik (mavjudotlar) organizmlarning eng mayda tarkibiy va funksional birligi hisoblanadi.",
     "A cell is the smallest structural and functional unit of a living (things) organism."
    ],
    [
     "Yuqumli kasallik — bu kasallangan odamning yaqinida bo'lish bilan osongina yuqadigan kasallikdir.",
     "A contagious disease is a disease which is easily transmitted by being in the vicinity of an infected person."
    ],
    [
     "Kalsiy hamda kaliy singari elementlar metall sanaladi. Albatta, kumush hamda oltin singari metallar ham mavjud.",
     "Elements like calcium and potassium are considered metals. Of course, there are also metals like silver and gold."
    ],
    [
     "Agar muayyan joyga tashrif buyurishdan maqsad uning tarixi hamda madaniyati bilan tanishish bo'lsa, unda turizmning mazkur turi madaniy turizm deb ataladi.",
     "If the objective of one's visit to a particular place is to get to know its history and culture then this type of tourism is known as cultural tourism."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek, with deyiladi: The outer layer of the Moon is called the crust.",
     [
      "Oyning tashqi qatlami qobiq deyiladi."
     ]
    ],
    [
     "Complete with one word meaning are considered: Kalsiy hamda kaliy singari elementlar metall ….",
     [
      "sanaladi",
      "hisoblanadi"
     ]
    ],
    [
     "Add the right case ending to chang: Oy yuzasi toshlar hamda … tashkil topgan.",
     [
      "changdan"
     ]
    ],
    [
     "Ask in Uzbek, with anglatadi: What does this word mean?",
     [
      "Bu so'z nimani anglatadi?"
     ]
    ],
    [
     "Say in Uzbek, with hisoblanadi: The heart is the main organ.",
     [
      "Yurak asosiy organ hisoblanadi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Atama nima?",
   "lines": [
    [
     "A",
     "\"Atama\" so'zi nimani anglatadi?",
     "What does the word \"term\" mean?"
    ],
    [
     "B",
     "Atama — bu fanda aniq ma'noga ega bo'lgan so'zdir.",
     "A term is a word that has an exact meaning in science."
    ],
    [
     "A",
     "\"Hujayra\" ham atama hisoblanadimi?",
     "Does \"cell\" also count as a term?"
    ],
    [
     "B",
     "Ha. Tirik organizmning eng mayda birligi hujayra deb ataladi.",
     "Yes. The smallest unit of a living organism is called a cell."
    ],
    [
     "A",
     "Qobiq nima?",
     "What is the crust?"
    ],
    [
     "B",
     "Oyning tashqi qatlami qobiq deyiladi.",
     "The outer layer of the Moon is called the crust."
    ],
    [
     "A",
     "Rahmat, endi tushunaman.",
     "Thank you, now I understand."
    ],
    [
     "B",
     "Arzimaydi. Yana savolingiz bormi?",
     "You're welcome. Do you have another question?"
    ]
   ],
   "qs": [
    {
     "q": "What is the smallest unit of a living organism called?",
     "a": [
      "a cell",
      "cell",
      "hujayra"
     ]
    },
    {
     "q": "What is the outer layer of the Moon called?",
     "a": [
      "the crust",
      "crust",
      "qobiq"
     ]
    }
   ]
  },
  "text": {
   "title": "Hujayra nima?",
   "kind": "Article",
   "paras": [
    [
     "Hujayra so'zi kichkina xona ma'nosini bildiruvchi lotincha cella so'zidan olingan. Hujayra tirik organizmlarning eng mayda tarkibiy va funksional birligi hisoblanadi.",
     "The word cell comes from the Latin word cella, which means small room. A cell is the smallest structural and functional unit of living organisms."
    ],
    [
     "Hayotni o'rganishda hujayralar shunchalik muhimki, ular ko'pincha \"hayotning tarkibiy qismlari\" deb ataladi.",
     "Cells are so important to the study of life that they are often called \"the building blocks of life\"."
    ],
    [
     "Yurak ham, barg ham hujayralardan tashkil topgan. Shuning uchun hujayra eng muhim ilmiy tushunchalardan biri sanaladi.",
     "Both a heart and a leaf are made up of cells. That is why the cell is regarded as one of the most important scientific concepts."
    ]
   ],
   "qs": [
    {
     "q": "What does the Latin word cella mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "What are cells often called?",
     "a": [
      "the building blocks of life",
      "building blocks of life"
     ]
    },
    {
     "q": "What are both a heart and a leaf made of?",
     "a": [
      "cells"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Bo'lib kelmoqda, uzilib qoldi: continuity and change",
  "goal": "Show whether something has gone on until now, is changing step by step, or has ended up in a new state.",
  "can": [
   "Say has been … ever since with -ib kelmoqda",
   "Show gradual change with -ib bordi and -ib borayotgan",
   "Show a resulting state with -ib qoldi"
  ],
  "words": [
   [
    "bo'lib kelmoqda",
    "has been (until now)",
    "v"
   ],
   [
    "yaxshilanib bordi",
    "gradually improved",
    "v"
   ],
   [
    "ommalashib borayotgan",
    "increasingly popular",
    "adj"
   ],
   [
    "uzilib qoldi",
    "got cut off",
    "v"
   ],
   [
    "tushib qoldi",
    "dropped, fell (into a state)",
    "v"
   ],
   [
    "buyon",
    "since",
    "prep"
   ],
   [
    "asr",
    "century",
    "n"
   ],
   [
    "barqarorlik",
    "steadiness, stability",
    "n"
   ],
   [
    "mushkul",
    "difficult, hard (formal)",
    "adj"
   ],
   [
    "afsuski",
    "unfortunately",
    "adv"
   ],
   [
    "qalam",
    "pencil",
    "n"
   ],
   [
    "maqom",
    "status",
    "n"
   ],
   [
    "baholash",
    "to assess, assessing",
    "n"
   ],
   [
    "usul",
    "method, way",
    "n"
   ],
   [
    "bo'lak",
    "part, piece",
    "n"
   ]
  ],
  "grammar": {
   "title": "Helper verbs for time: -ib kelmoq, -ib bormoq, -ib qolmoq",
   "summary": "8-asrdan buyon … bo'lib kelmoqda means has been … since the 8th century.",
   "body": [
    "After a verb in -ib, **kelmoq** (to come) looks back from the past to now. It goes well with -dan buyon or -dan beri: 8-asr**dan buyon** yapon madaniyatining bir bo'lagi **bo'lib kelmoqda**.",
    "**bormoq** (to go) shows a change that moves on step by step: barqarorlik bilan **yaxshilanib bordi** (steadily improved), tobora **ommalashib borayotgan** tanlov (an increasingly popular option).",
    "**qolmoq** (to stay) shows the state that something ends up in, often an unwanted one: G'arb … negizlaridan **uzilib qoldi**; qalam quyi maqomga … **tushib qoldi**.",
    "**bo'lib qolmoqda** means remains: baholash **mushkul bo'lib qolmoqda** (it remains difficult to assess)."
   ],
   "ex": [
    [
     "Hanami deb ataluvchi olcha gullarini tomosha qilish 8-asrdan buyon yapon madaniyatining bir bo'lagi bo'lib kelmoqda.",
     "Cherry blossom viewing, known as hanami, has been a part of Japanese culture since the 8th century."
    ],
    [
     "O'yinda o'zlarining janublik opa-singil raqiblariga nisbatan zaif ko'ringan bo'lsa-da, Janubiy Afrika jamoasi turnir jarayonida barqarorlik bilan yaxshilanib bordi.",
     "Looking decidedly rusty in the game against their southern sisters, South Africa however steadily improved as the tournament progressed."
    ],
    [
     "Akademik ta'tilni rejalashtirayotganlar orasida tobora ommalashib borayotgan tanlov – sayohat hamda o'rganishdir.",
     "An increasingly more popular option for those planning a gap-year is to travel and learn."
    ],
    [
     "Yunonistondagi bilim pasayishi bilan G'arb o'zining grek falsafiy va ilmiy negizlaridan uzilib qoldi.",
     "As knowledge of Greek declined, the West found itself cut off from its Greek philosophical and scientific roots."
    ],
    [
     "Afsuski, yozuvning yangi usullari vujudga kelganligi tufayli qalam quyi maqomga va kamroq foydalanish darajasiga tushib qoldi.",
     "Sadly, as newer methods of writing have emerged, the pencil has been relegated to lesser status and uses."
    ],
    [
     "Bo'ron quruqlikdan uzoq bo'lgani tufayli, AQSH yoki Karib dengiziga ehtimoliy ta'sirini baholash mushkul bo'lib qolmoqda.",
     "As the storm is far from landfall, it remains difficult to assess potential impact to the United States or Caribbean."
    ]
   ],
   "drills": [
    [
     "Complete with the helper verb for has been until now: Hanami 8-asrdan buyon yapon madaniyatining bir bo'lagi bo'lib ….",
     [
      "kelmoqda"
     ]
    ],
    [
     "Complete with the helper verb for a step-by-step change in the past: Jamoa barqarorlik bilan yaxshilanib ….",
     [
      "bordi"
     ]
    ],
    [
     "Complete with the helper verb for ended up: G'arb o'zining ilmiy negizlaridan uzilib ….",
     [
      "qoldi"
     ]
    ],
    [
     "Say in Uzbek, with mushkul: It remains difficult.",
     [
      "Bu mushkul bo'lib qolmoqda.",
      "Mushkul bo'lib qolmoqda."
     ]
    ],
    [
     "Say in Uzbek: The number of pupils is gradually increasing.",
     [
      "O'quvchilar soni ko'payib bormoqda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Eski maktab",
   "lines": [
    [
     "A",
     "Bu maktab qachondan beri ishlaydi?",
     "Since when has this school been working?"
    ],
    [
     "B",
     "O'tgan asrdan buyon u shahar hayotining bir bo'lagi bo'lib kelmoqda.",
     "It has been a part of the town's life since the last century."
    ],
    [
     "A",
     "Unda o'quvchilar ko'pmi?",
     "Are there many pupils in it?"
    ],
    [
     "B",
     "Ha, ularning soni yildan yilga ko'payib bormoqda.",
     "Yes, their number is growing from year to year."
    ],
    [
     "A",
     "Unda nega kutubxona bo'sh?",
     "Then why is the library empty?"
    ],
    [
     "B",
     "Afsuski, ko'p bolalar kitobdan uzilib qoldi.",
     "Unfortunately, many children have become cut off from books."
    ],
    [
     "A",
     "Qalam ham quyi maqomga tushib qoldi. Hamma telefonda yozadi.",
     "The pencil has dropped to a lower status too. Everyone writes on the phone."
    ],
    [
     "B",
     "To'g'ri. Ularni kitobga qaytarish mushkul bo'lib qolmoqda.",
     "True. Getting them back to books remains difficult."
    ]
   ],
   "qs": [
    {
     "q": "What is happening to the number of pupils?",
     "a": [
      "it is growing",
      "growing",
      "increasing"
     ]
    },
    {
     "q": "What have many children become cut off from?",
     "a": [
      "books",
      "reading"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Mazkur, jumladan, xususan: holding a long text together",
  "goal": "Refer back, give examples, add and order points in a long formal text.",
  "can": [
   "Refer back with mazkur and ushbu",
   "Give and narrow down examples with jumladan and xususan",
   "Order arguments with birinchidan, ikkinchidan, nihoyat"
  ],
  "words": [
   [
    "mazkur",
    "this, the aforementioned (formal)",
    "adj"
   ],
   [
    "ushbu",
    "this (formal)",
    "adj"
   ],
   [
    "jumladan",
    "including",
    "adv"
   ],
   [
    "xususan",
    "in particular",
    "adv"
   ],
   [
    "hamda",
    "and, as well as (formal)",
    "conj"
   ],
   [
    "shuningdek",
    "also, likewise",
    "adv"
   ],
   [
    "birinchidan",
    "firstly",
    "adv"
   ],
   [
    "ikkinchidan",
    "secondly",
    "adv"
   ],
   [
    "nihoyat",
    "finally",
    "adv"
   ],
   [
    "masala",
    "matter, issue",
    "n"
   ],
   [
    "qarash",
    "view, opinion",
    "n"
   ],
   [
    "muassasa",
    "institution",
    "n"
   ],
   [
    "migratsiya",
    "migration",
    "n"
   ],
   [
    "ta'minlash",
    "to ensure, ensuring",
    "n"
   ],
   [
    "taklif",
    "proposal, suggestion",
    "n"
   ],
   [
    "kutubxona",
    "library",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reference and linking in formal texts: mazkur, ushbu, jumladan, xususan",
   "summary": "Mazkur talablar (these requirements) points back to what the text has already named.",
   "body": [
    "**mazkur** and **ushbu** are formal words for this or these. They point back to something already named, and the noun shows the plural: **mazkur talablar** (these requirements), **ushbu bolalar** (these children).",
    "**jumladan** (including) adds one member of a group just named: barcha fan masalalari, **jumladan** psixologiya. **xususan** (in particular) picks out the case that matters most: **xususan**, ta'lim muassasalarida.",
    "**hamda** is a formal and; **shuningdek** (also) often opens a sentence that adds a new fact: **Shuningdek**, Tinch okeani sunamidan ogohlantirish markazi ….",
    "Number your reasons with **birinchidan** and **ikkinchidan**, and close the list with **nihoyat**. A speaker quoted in the news does this: **Birinchidan**, buning huquqiy sabablar tufayli …"
   ],
   "ex": [
    [
     "Mazkur talablar ikki davlat o'rtasida tartibli migratsiya oqimini ta'minlashga mo'ljallangan.",
     "These requirements are designed to provide an organized migratory flow between both countries."
    ],
    [
     "Biz Homiylik parvarishi tizimini ushbu bolalar uchun xavfsizlik hududi deb hisoblaymiz.",
     "We perceive the Foster Care System to be a safety zone for these children."
    ],
    [
     "Aristotelning barcha fan masalalari, jumladan psixologiya bo'yicha qarashlari qabul qilingan.",
     "Accepted were Aristotle's views on all matters of science, including psychology."
    ],
    [
     "Bu veb-saytlar, xususan, ta'lim muassasalarida yuqori e'tibor qozondi.",
     "These websites have gotten a lot of attention, especially in the education setting."
    ],
    [
     "Shuningdek, Tinch okeani sunamidan ogohlantirish markazi sunami alomati yo'q ekanligini aytdi.",
     "Also the Pacific Tsunami Warning Center said that there was no Tsunami indication."
    ]
   ],
   "drills": [
    [
     "Complete with the word for including: Aristotelning barcha fan masalalari, … psixologiya bo'yicha qarashlari qabul qilingan.",
     [
      "jumladan"
     ]
    ],
    [
     "Complete with the word for in particular: Bu veb-saytlar, …, ta'lim muassasalarida yuqori e'tibor qozondi.",
     [
      "xususan"
     ]
    ],
    [
     "Say formally in Uzbek, with mazkur: these requirements",
     [
      "mazkur talablar"
     ]
    ],
    [
     "Say formally in Uzbek, with ushbu: for these children",
     [
      "ushbu bolalar uchun"
     ]
    ],
    [
     "Give the three Uzbek linking words, with commas, for: firstly, secondly, finally",
     [
      "birinchidan, ikkinchidan, nihoyat"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hisobot ustida ish",
   "lines": [
    [
     "A",
     "Mening hisobotim haqida nima deb o'ylaysiz?",
     "What do you think about my report?"
    ],
    [
     "B",
     "Yaxshi, lekin unda \"bu\" so'zi juda ko'p. \"Mazkur\" yoki \"ushbu\" deb yozing.",
     "It's good, but it has the word \"bu\" too often. Write \"mazkur\" or \"ushbu\"."
    ],
    [
     "A",
     "Rahmat. Misollarni qanday qo'shaman?",
     "Thank you. How do I add examples?"
    ],
    [
     "B",
     "\"Jumladan\" so'zi bilan. Masalan: barcha fanlar, jumladan, tarix.",
     "With the word \"jumladan\". For example: all subjects, including history."
    ],
    [
     "A",
     "Eng muhim misol uchun qaysi so'z kerak?",
     "Which word do I need for the most important example?"
    ],
    [
     "B",
     "Unda \"xususan\" deb yozing.",
     "Then write \"xususan\"."
    ],
    [
     "A",
     "Sabablarni \"birinchidan\" va \"ikkinchidan\" bilan boshlayman.",
     "I'll start the reasons with \"firstly\" and \"secondly\"."
    ],
    [
     "B",
     "Juda yaxshi. Oxirgi sababni esa \"nihoyat\" bilan boshlang.",
     "Very good. And start the last reason with \"finally\"."
    ]
   ],
   "qs": [
    {
     "q": "Which word is used too often in the report?",
     "a": [
      "bu"
     ]
    },
    {
     "q": "Which word introduces the last reason?",
     "a": [
      "nihoyat",
      "finally"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal proposal to your colleagues (120–150 words) about improving the library in your town: the problem, its causes and what you suggest.",
   "sub": "Refer back with mazkur or ushbu, give examples with jumladan or xususan, order the causes with birinchidan and ikkinchidan, and end with a polite request.",
   "use": [
    "mazkur",
    "jumladan",
    "birinchidan"
   ],
   "model": [
    "Hurmatli hamkasblar! Ushbu xat shahrimizdagi kutubxona haqida. So'nggi yillarda yoshlar, xususan, maktab o'quvchilari kitobni kam o'qimoqda. Mazkur muammoning bir necha sababi bor. Birinchidan, kutubxona eski binoda joylashgan hamda qishda u yerda juda sovuq bo'ladi. Ikkinchidan, yangi kitoblar, jumladan, ingliz tilidagi kitoblar deyarli yo'q. Shuningdek, kutubxona soat beshda yopiladi, ko'pchilik esa bu vaqtda hali ishda bo'ladi. Bu masalani hal qilish uchun uchta taklifim bor. Avvalo, kutubxona kechki soat sakkizgacha ochiq bo'lishi lozim. Keyin har oy kamida yigirmata yangi kitob sotib olish kerak. Nihoyat, shanba kunlari bolalar uchun bepul darslar, jumladan, til darslarini tashkil qilish mumkin. Albatta, bu ishlar pul hamda vaqt talab qiladi. Biroq kutubxona nafaqat kitoblar uyi, balki odamlar uchrashadigan joydir. Shuning uchun mazkur taklifni yig'ilishda muhokama qilishingizni so'rayman. Diqqatingiz uchun rahmat.",
    "The model refers back with mazkur and ushbu, narrows its examples with xususan and jumladan, and orders both the causes and the proposals."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Muammo shundaki …: announcing a point with -ki",
  "goal": "Announce a point first and then state it, as careful speakers and writers do.",
  "can": [
   "Announce a problem or drawback with shundaki and shuki",
   "Report what research shows with shuni ko'rsatadiki",
   "Say so … that with shunchalik …-ki and shu qadar …-ki"
  ],
  "words": [
   [
    "shundaki",
    "(the point) is that",
    "phrase"
   ],
   [
    "shuki",
    "(the thing) is that",
    "phrase"
   ],
   [
    "shuni ko'rsatadiki",
    "shows that",
    "phrase"
   ],
   [
    "shuni yodda tutingki",
    "keep in mind that (polite)",
    "phrase"
   ],
   [
    "shunchalik",
    "so, so much",
    "adv"
   ],
   [
    "shu qadar",
    "so, to such a degree",
    "adv"
   ],
   [
    "kamchilik",
    "drawback, shortcoming",
    "n"
   ],
   [
    "tadqiqot",
    "research, study",
    "n"
   ],
   [
    "nazariya",
    "theory",
    "n"
   ],
   [
    "ehtiyoj",
    "need",
    "n"
   ],
   [
    "hamkorlik",
    "cooperation",
    "n"
   ],
   [
    "foyda",
    "benefit, profit",
    "n"
   ],
   [
    "reja",
    "plan",
    "n"
   ],
   [
    "turtki",
    "push, trigger",
    "n"
   ],
   [
    "barqaror",
    "stable",
    "adj"
   ],
   [
    "yopishqoq",
    "sticky",
    "adj"
   ]
  ],
  "grammar": {
   "title": "The linking ending -ki: shundaki, shuki, shunchalik …-ki",
   "summary": "Muammo shundaki, … means The problem is that ….",
   "body": [
    "Uzbek usually puts a that-clause before its verb. The ending **-ki** lets you turn this round: you announce the point, pause, and then give it. **Muammo shundaki**, qor yopishqoq … (The problem is that snow is sticky).",
    "With verbs of showing and remembering, **shuni** holds the place of the clause to come: Mazkur nazariyalar **shuni ko'rsatadiki**, … (These theories suggest that …); **shuni yodda tutingki**, … (keep in mind that …).",
    "The same -ki joins a degree to its result: hujayralar **shunchalik muhimki**, … (cells are so important that …); Atomlar **shu qadar maydaki**, … (Atoms are so tiny that …).",
    "In all these examples -ki is written together with the word before it, and a comma follows."
   ],
   "ex": [
    [
     "Muammo shundaki, qor yopishqoq, shuning uchun pastga tushishi uchun unga turtki kerak bo'ladi va pastga tushayotgan qor qolganlari uchun turtki beruvchi kuch bo'lishi mumkin.",
     "The problem is that snow is sticky, so it needs some triggering to come down, and some snow coming down can be the triggering event for the rest."
    ],
    [
     "Reja tuzayotganda shuni yodda tutingki, Janubiy Afrika barqaror mamlakat bo'lsa-da, barcha qo'shni davlatlar ham bunday emas.",
     "Keep in mind while planning that although Southern Africa is stable not all neighboring countries are."
    ],
    [
     "Mazkur nazariyalar shuni ko'rsatadiki, insonlar balog'at yoshiga qadam qo'yguniga qadar, ularda muayyan ichki ehtiyojlar va/yoki xohishlar bo'ladi.",
     "These theories suggest that people have certain needs and/or desires which have been internalized as they mature to adulthood."
    ],
    [
     "Yaqinlashtiruvchi obyektivlarning boshqa bir kamchiligi shundaki, obyektivning maksimal diafragmasi (tezligi) odatda pastroq bo'ladi.",
     "Another disadvantage of zoom lenses is that the maximum aperture (the speed) of the lens is usually lower."
    ],
    [
     "Atomlar shu qadar maydaki, trillionlab atomlar mazkur gapning oxiridagi nuqtaga sig'ishi mumkin.",
     "Atoms are so incredibly tiny that trillions of them could fit into the period at the end of this sentence."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek, with shundaki: The problem is that we have little time.",
     [
      "Muammo shundaki, vaqtimiz kam.",
      "Muammo shundaki, bizning vaqtimiz kam."
     ]
    ],
    [
     "Say in Uzbek, with shundaki: The problem is that snow is sticky.",
     [
      "Muammo shundaki, qor yopishqoq."
     ]
    ],
    [
     "Give the polite Uzbek opening (three words) for: Keep in mind that …",
     [
      "Shuni yodda tutingki"
     ]
    ],
    [
     "Complete with one word (tiny + that): Atomlar shu qadar …, trillionlab atomlar mazkur gapning oxiridagi nuqtaga sig'ishi mumkin.",
     [
      "maydaki"
     ]
    ],
    [
     "Say in Uzbek, starting with Tadqiqot: Research shows that this plan is good.",
     [
      "Tadqiqot shuni ko'rsatadiki, bu reja yaxshi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reja haqida",
   "lines": [
    [
     "A",
     "Yangi reja haqida nima deb o'ylaysiz?",
     "What do you think about the new plan?"
    ],
    [
     "B",
     "Reja yaxshi. Muammo shundaki, vaqtimiz kam.",
     "The plan is good. The problem is that we have little time."
    ],
    [
     "A",
     "Nima uchun?",
     "Why?"
    ],
    [
     "B",
     "Tadqiqot shuni ko'rsatadiki, bunday ishga kamida olti oy kerak.",
     "Research shows that such work needs at least six months."
    ],
    [
     "A",
     "Bizda esa faqat uch oy bor.",
     "And we have only three months."
    ],
    [
     "B",
     "Boshqa bir kamchiligi shuki, qo'shnilar bilan hamkorlik hali boshlanmagan.",
     "Another drawback is that the cooperation with the neighbours has not started yet."
    ],
    [
     "A",
     "Unda nima taklif qilasiz?",
     "What do you suggest, then?"
    ],
    [
     "B",
     "Avval hamkorlikni boshlaylik. Shuni yodda tutingki, foyda birinchi oyda kelmaydi.",
     "Let's start the cooperation first. Keep in mind that the benefit will not come in the first month."
    ]
   ],
   "qs": [
    {
     "q": "How long does such work need, according to research?",
     "a": [
      "at least six months",
      "six months",
      "6 months"
     ]
    },
    {
     "q": "What has not started yet?",
     "a": [
      "the cooperation with the neighbours",
      "cooperation",
      "the cooperation"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "-dan farqli ravishda, -ga qaraganda: precise comparison",
  "goal": "Compare languages, places and things exactly, saying in what respect and how much they differ.",
  "can": [
   "Contrast two things with -dan farqli ravishda and -dan farq qiladi",
   "Say in what respect with jihatidan: lug'at jihatidan o'xshash",
   "Grade a difference with bir oz, ancha, keskin and nisbatan"
  ],
  "words": [
   [
    "farqli ravishda",
    "unlike, in contrast (with -dan)",
    "phrase"
   ],
   [
    "farq qiladi",
    "differs",
    "v"
   ],
   [
    "jihatidan",
    "in terms of, in respect of",
    "prep"
   ],
   [
    "qaraganda",
    "compared with (with -ga)",
    "prep"
   ],
   [
    "nisbatan",
    "relatively, compared with",
    "adv"
   ],
   [
    "ancha",
    "considerably, much",
    "adv"
   ],
   [
    "bir oz",
    "slightly, a little",
    "adv"
   ],
   [
    "keskin",
    "sharply",
    "adv"
   ],
   [
    "o'xshash",
    "similar",
    "adj"
   ],
   [
    "lug'at",
    "vocabulary, dictionary",
    "n"
   ],
   [
    "talaffuz",
    "pronunciation",
    "n"
   ],
   [
    "uslub",
    "style",
    "n"
   ],
   [
    "o'zgarmas",
    "unchanging, regular",
    "adj"
   ],
   [
    "kundalik",
    "everyday, daily",
    "adj"
   ],
   [
    "aksariyat",
    "most, the majority",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Exact comparison: -dan farqli ravishda, jihatidan, -ga qaraganda, nisbatan",
   "summary": "lug'at jihatidan o'xshash, lekin yozuv jihatidan farqli means similar in vocabulary but different in script.",
   "body": [
    "**-dan farqli ravishda** opens a sentence of contrast: Kattaroq transport vositalari**dan farqli ravishda**, … (Unlike larger vehicles, …). The verb **farq qiladi** also needs -dan: boshqa shaharlari**dan** keskin **farq qiladi**.",
    "**jihatidan** names the respect in which you compare: **lug'at jihatidan** o'xshash, lekin **yozuv jihatidan** farqli.",
    "Grade the difference with an adverb: **bir oz** farq qiladi (slightly), **ancha** (considerably), **keskin** farq qiladi (sharply).",
    "**nisbatan** before an adjective means relatively: Fors tili **nisbatan** oson. After a noun with -ga, **qaraganda** means compared with: boshqa ko'p yo'nalishlar**ga qaraganda** (compared with many other routes)."
   ],
   "ex": [
    [
     "Kattaroq transport vositalaridan farqli ravishda, avtomobilingizni haydash tartibi bilan, hoynahoy, allaqachon tanishsiz va uning cheklovlarini bilasiz.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Hind va urdu tili lug'at jihatidan o'xshash, lekin yozuv jihatidan farqli; kundalik suhbatlarda, odatda, har ikkala tilda gapiruvchilar bir-birini tushunadi.",
     "Hindi and Urdu are similar in vocabulary but different in script; in everyday conversations, speakers of both languages can usually understand each other."
    ],
    [
     "Bu shahar mamlakatning boshqa shaharlaridan keskin farq qiladi, chunki u afrikanchadan ko'ra, ko'proq arabcha uslubga ega.",
     "The city is in stark contrast to the rest of the country's cities, because it has more of an Arabic flair than of an African."
    ],
    [
     "Fors tili nisbatan oson va aksariyat hollarda o'zgarmas grammatikaga ega.",
     "Persian has a relatively easy and mostly regular grammar."
    ],
    [
     "Garchi o'zaro tushunish uchun yetarlicha o'xshash bo'lsa-da, Belgiya va Shveytsariyada gaplashiladigan fransuz tili turlari Fransiyada gaplashiladigan fransuz tilidan bir oz farq qiladi.",
     "The varieties of French which are spoken in Belgium and Switzerland differ slightly from the French spoken in France, though they are similar enough to be mutually intelligible."
    ]
   ],
   "drills": [
    [
     "Say in Uzbek: Persian has a relatively easy and mostly regular grammar.",
     [
      "Fors tili nisbatan oson va aksariyat hollarda o'zgarmas grammatikaga ega."
     ]
    ],
    [
     "Complete with the word for in terms of: Hind va urdu tili lug'at … o'xshash.",
     [
      "jihatidan"
     ]
    ],
    [
     "Say in Uzbek, with qaraganda and ancha: Turkish is much easier than English.",
     [
      "Turk tili ingliz tiliga qaraganda ancha oson.",
      "Turk tili ingliz tiliga qaraganda ancha osonroq."
     ]
    ],
    [
     "Say in Uzbek, with farqli ravishda: unlike English",
     [
      "ingliz tilidan farqli ravishda"
     ]
    ],
    [
     "Say in Uzbek: The pronunciation differs slightly.",
     [
      "Talaffuzi bir oz farq qiladi.",
      "Talaffuz bir oz farq qiladi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Qaysi til oson?",
   "lines": [
    [
     "A",
     "Qaysi til oson: ingliz tilimi yoki turk tilimi?",
     "Which language is easy: English or Turkish?"
    ],
    [
     "B",
     "Menimcha, o'zbeklar uchun turk tili ingliz tiliga qaraganda ancha oson.",
     "In my opinion, for Uzbeks Turkish is much easier than English."
    ],
    [
     "A",
     "Nega shunday deb o'ylaysan?",
     "Why do you think so?"
    ],
    [
     "B",
     "Chunki turk tili grammatika jihatidan o'zbek tiliga o'xshash.",
     "Because Turkish is similar to Uzbek in grammar."
    ],
    [
     "A",
     "Lekin talaffuzi bir oz farq qiladi.",
     "But its pronunciation differs slightly."
    ],
    [
     "B",
     "To'g'ri. Lekin ingliz tilidan farqli ravishda, turkcha so'zlar deyarli yozilganidek o'qiladi.",
     "True. But unlike English, Turkish words are read almost as they are written."
    ],
    [
     "A",
     "Unda nega sen ingliz tilini o'rganyapsan?",
     "Then why are you learning English?"
    ],
    [
     "B",
     "Menga inglizcha kitoblar yoqadi.",
     "I like English books."
    ]
   ],
   "qs": [
    {
     "q": "In what respect is Turkish similar to Uzbek, according to B?",
     "a": [
      "grammar",
      "in grammar"
     ]
    },
    {
     "q": "What does B like?",
     "a": [
      "English books",
      "books in English"
     ]
    }
   ]
  },
  "text": {
   "title": "Tillar qanday farq qiladi?",
   "kind": "Article",
   "paras": [
    [
     "Hind va urdu tili lug'at jihatidan o'xshash, lekin yozuv jihatidan farqli; kundalik suhbatlarda, odatda, har ikkala tilda gapiruvchilar bir-birini tushunadi.",
     "Hindi and Urdu are similar in vocabulary but different in script; in everyday conversations, speakers of both languages can usually understand each other."
    ],
    [
     "Fors tili nisbatan oson va aksariyat hollarda o'zgarmas grammatikaga ega. Italyan tilida so'zlarning talaffuzi nisbatan osonroq, chunki aksar so'zlar qanday yozilsa, shunday talaffuz qilinadi.",
     "Persian has a relatively easy and mostly regular grammar. Pronunciation is relatively easy in Italian, since most words are pronounced exactly how they are written."
    ],
    [
     "Biroq tilning oson yoki qiyin bo'lishi o'z tilingizga ham bog'liq. O'zbek tilida gapiruvchilar uchun turk tili ingliz tiliga qaraganda ancha oson bo'lishi mumkin.",
     "However, whether a language is easy or difficult also depends on your own language. For speakers of Uzbek, Turkish may be much easier than English."
    ]
   ],
   "qs": [
    {
     "q": "How do Hindi and Urdu differ?",
     "a": [
      "in script",
      "script",
      "in writing"
     ]
    },
    {
     "q": "Why is Italian pronunciation relatively easy?",
     "a": [
      "most words are pronounced as they are written",
      "words are pronounced as written"
     ]
    },
    {
     "q": "What else does the difficulty of a language depend on?",
     "a": [
      "your own language",
      "your language",
      "the learner's own language"
     ]
    }
   ]
  }
 }
]);
