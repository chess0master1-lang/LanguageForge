import { advBlock } from './_adv.js';

// Mongolian B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MN_4 = advBlock('mn', 36, [
 {
  "level": "A1",
  "title": "Хөөрхөн нохой: describing things",
  "goal": "Say what people, animals and things are like, with colours and sizes.",
  "can": [
   "Put a describing word before a noun: шинэ ном, хуучин малгай",
   "Say what something is like: Энэ ном хүнд юм.",
   "Say someone has something with a colour or size: Тэр том цэнхэр нүдтэй."
  ],
  "words": [
   [
    "нохой",
    "dog",
    "n",
    "noxoi"
   ],
   [
    "муур",
    "cat",
    "n",
    "muur"
   ],
   [
    "машин",
    "car",
    "n",
    "mašin"
   ],
   [
    "ширээ",
    "table, desk",
    "n",
    "širee"
   ],
   [
    "шинэ",
    "new",
    "adj",
    "šine"
   ],
   [
    "хуучин",
    "old (of things)",
    "adj",
    "xuučin"
   ],
   [
    "өндөр",
    "tall, high",
    "adj",
    "öndör"
   ],
   [
    "хөөрхөн",
    "pretty, cute",
    "adj",
    "khöörkhön"
   ],
   [
    "хүнд",
    "heavy",
    "adj",
    "xünd"
   ],
   [
    "цагаан",
    "white",
    "adj",
    "cagaan"
   ],
   [
    "хар",
    "black",
    "adj",
    "xar"
   ],
   [
    "улаан",
    "red",
    "adj",
    "ulaan"
   ],
   [
    "цэнхэр",
    "blue",
    "adj",
    "cenxer"
   ],
   [
    "маш",
    "very",
    "adv",
    "maš"
   ]
  ],
  "grammar": {
   "title": "Describing words before and after the noun",
   "summary": "A describing word never changes its form: Энэ бол шинэ ном. (This is a new book.)",
   "body": [
    "To name a kind of thing, put the describing word **before** the noun, as in English: **шинэ ном** (a new book), **хуучин малгай** (an old hat). See Энэ бол хуучин малгай. Mongolian has no word for “a” or “the”.",
    "To say what something is like, put the describing word **after** the noun, near the end: Миний нүд **цэнхэр**. A small closing word **юм** often follows when you state or notice a fact: Энэ ном **хүнд юм**. It has no English translation.",
    "The describing word keeps one form. It is **том** in Энэ ном том юм and also in Тэр том цэнхэр нүдтэй.",
    "The ending **-тай / -тэй / -той** means “having”: **мууртай** (with a cat), **нүдтэй** (with eyes), **нохойтой** (with a dog). So Би хөөрхөн **нохойтой** means I have a pretty dog. For colours you can also say цагаан **өнгөтэй** (white-coloured)."
   ],
   "ex": [
    [
     "Энэ бол шинэ ном.",
     "Ene bol shine nom. — This is a new book."
    ],
    [
     "Энэ бол хуучин малгай.",
     "Ene bol khuuchin malgai. — This is an old hat."
    ],
    [
     "Энэ ном хүнд юм.",
     "Ene nom khünd yum. — This book is heavy."
    ],
    [
     "Таны байшин том юм.",
     "Tany baishin tom yum. — Your house is big."
    ],
    [
     "Тэр том цэнхэр нүдтэй.",
     "Ter tom tsenkher nüdtei. — She has big blue eyes."
    ],
    [
     "Би хөөрхөн нохойтой.",
     "Bi khöörkhön nokhoitoi. — I have a pretty dog."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: This is a new book. (Use бол.)",
     [
      "Энэ бол шинэ ном."
     ]
    ],
    [
     "Say in Mongolian: This is an old hat. (Use бол.)",
     [
      "Энэ бол хуучин малгай."
     ]
    ],
    [
     "Say in Mongolian: This book is heavy.",
     [
      "Энэ ном хүнд юм.",
      "Энэ ном хүнд."
     ]
    ],
    [
     "Say in Mongolian: My eyes are blue.",
     [
      "Миний нүд цэнхэр."
     ]
    ],
    [
     "Say in Mongolian: I have a pretty dog.",
     [
      "Би хөөрхөн нохойтой."
     ]
    ],
    [
     "Say in Mongolian: Your house is big. (polite “your”)",
     [
      "Таны байшин том юм.",
      "Таны байшин том."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Цагаан муур",
   "lines": [
    [
     "A",
     "Энэ таны нохой юу?",
     "Ene tany nokhoi yuu? — Is this your dog?"
    ],
    [
     "B",
     "Тийм, энэ миний нохой.",
     "Tiim, ene minii nokhoi. — Yes, this is my dog."
    ],
    [
     "A",
     "Маш хөөрхөн нохой байна!",
     "Mash khöörkhön nokhoi baina! — What a very pretty dog!"
    ],
    [
     "B",
     "Баярлалаа. Би бас цагаан мууртай.",
     "Bayarlalaa. Bi bas tsagaan muurtai. — Thank you. I also have a white cat."
    ],
    [
     "A",
     "Энэ улаан машин таных уу?",
     "Ene ulaan mashin tanykh uu? — Is this red car yours?"
    ],
    [
     "B",
     "Үгүй, энэ бол миний ахын машин.",
     "Ügüi, ene bol minii akhyn mashin. — No, this is my brother's car."
    ],
    [
     "A",
     "Таны байшин том юм.",
     "Tany baishin tom yum. — Your house is big."
    ],
    [
     "B",
     "Тийм, том. Гэхдээ хуучин байшин.",
     "Tiim, tom. Gekhdee khuuchin baishin. — Yes, it is big. But it is an old house."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the cat?",
     "a": [
      "white"
     ]
    },
    {
     "q": "Whose car is the red car?",
     "a": [
      "his brother's",
      "the brother's",
      "brother's"
     ]
    }
   ]
  },
  "text": {
   "title": "Миний гэр",
   "kind": "Story",
   "paras": [
    [
     "Энэ бол миний гэр. Миний байшин том биш, гэхдээ шинэ. Миний өрөөнд цагаан ширээ байна.",
     "Ene bol minii ger. Minii baishin tom bish, gekhdee shine. Minii öröönd tsagaan shiree baina. — This is my home. My house is not big, but it is new. There is a white table in my room."
    ],
    [
     "Би хөөрхөн нохойтой. Миний нохой хар өнгөтэй. Би бас цагаан мууртай.",
     "Bi khöörkhön nokhoitoi. Minii nokhoi khar öngötei. Bi bas tsagaan muurtai. — I have a pretty dog. My dog is black. I also have a white cat."
    ],
    [
     "Энэ бол миний ах. Тэр өндөр бас хүчтэй. Тэр улаан машинтай.",
     "Ene bol minii akh. Ter öndör bas khüchtei. Ter ulaan mashintai. — This is my brother. He is tall and strong. He has a red car."
    ]
   ],
   "qs": [
    {
     "q": "Is the house old or new?",
     "a": [
      "new"
     ]
    },
    {
     "q": "What colour is the dog?",
     "a": [
      "black"
     ]
    },
    {
     "q": "What does the brother have?",
     "a": [
      "a red car",
      "red car",
      "a car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and what is in it. Write 5–6 short sentences.",
   "sub": "What the house is like, one thing with its colour, an animal or a car, and what one person is like.",
   "use": [
    "шинэ",
    "цагаан",
    "маш"
   ],
   "model": [
    "Миний байшин том биш, гэхдээ шинэ. Миний өрөөнд цагаан ширээ байна. Би хөөрхөн нохойтой. Миний нохой хар өнгөтэй. Энэ бол миний ах. Тэр маш өндөр.",
    "The model puts some describing words before the noun (цагаан ширээ) and others at the end of the sentence (Тэр маш өндөр)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ширээн дээр, ширээн доор: where things are",
  "goal": "Say exactly where something is: on, under, beside, in front of, behind, near.",
  "can": [
   "Say on and under: ширээн дээр, ширээн доор",
   "Say beside, in front of and behind: нуурын дэргэд, барилгын урд, түүний ард",
   "Understand simple directions in a town"
  ],
  "words": [
   [
    "дээр",
    "on, on top of",
    "prep",
    "deer"
   ],
   [
    "доор",
    "under",
    "prep",
    "door"
   ],
   [
    "дэргэд",
    "beside, by",
    "prep",
    "derged"
   ],
   [
    "хажууд",
    "next to",
    "prep",
    "khajuud"
   ],
   [
    "урд",
    "in front of",
    "prep",
    "urd"
   ],
   [
    "ард",
    "behind",
    "prep",
    "ard"
   ],
   [
    "ойролцоо",
    "near, nearby",
    "prep",
    "oiroltsoo"
   ],
   [
    "дунд",
    "middle, in the middle of",
    "prep",
    "dund"
   ],
   [
    "түлхүүр",
    "key",
    "n",
    "tülxüür"
   ],
   [
    "барилга",
    "building",
    "n",
    "barilga"
   ],
   [
    "парк",
    "park",
    "n",
    "park"
   ],
   [
    "мод",
    "tree",
    "n",
    "mod"
   ],
   [
    "нуур",
    "lake",
    "n",
    "nuur"
   ],
   [
    "шуудан",
    "post office, post",
    "n",
    "šuudan"
   ]
  ],
  "grammar": {
   "title": "Place words after the noun: дээр, доор, дэргэд, урд, ард",
   "summary": "The place word follows the noun: Түлхүүр ширээн дээр байна. (The key is on the table.)",
   "body": [
    "English says **on the table**. Mongolian turns it round: the table, then on. **ширээн дээр** is on the table and **ширээн доор** is under the table.",
    "Some nouns add **-н** before дээр and доор. The word ширээ becomes **ширээн**: Муур ширээн доор байна.",
    "With **дэргэд**, **урд** and **ард** the noun takes the “of” form: нуур**ын** дэргэд (beside the lake), барилг**ын** урд (in front of the building). With a person use the “my, his” words: **түүний ард** (behind him).",
    "Use **байна** for where something is now, and **байдаг** for where something always is: Түлхүүр ширээн дээр **байна**, but Хотын дунд хэсэгт парк **байдаг**."
   ],
   "ex": [
    [
     "Түлхүүр ширээн дээр байна.",
     "Tülkhüür shireen deer baina. — The key is on the table."
    ],
    [
     "Муур ширээн доор байна.",
     "Muur shireen door baina. — The cat is under the table."
    ],
    [
     "Би түүний ард байна.",
     "Bi tüünii ard baina. — I am behind him."
    ],
    [
     "Тэр нуурын дэргэд том ресторантай.",
     "Ter nuuryn derged tom restorantai. — He has a big restaurant beside the lake."
    ],
    [
     "Билл далайн ойролцоо амьдардаг.",
     "Bill dalain oiroltsoo amidardag. — Bill lives near the sea."
    ],
    [
     "Хотын дунд хэсэгт парк байдаг.",
     "Khotyn dund khesegt park baidag. — There is a park in the middle of the city."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: The key is on the table.",
     [
      "Түлхүүр ширээн дээр байна."
     ]
    ],
    [
     "Say in Mongolian: The cat is under the table.",
     [
      "Муур ширээн доор байна."
     ]
    ],
    [
     "Say in Mongolian: I am behind him.",
     [
      "Би түүний ард байна."
     ]
    ],
    [
     "Say in Mongolian: There is a park in the middle of the city.",
     [
      "Хотын дунд хэсэгт парк байдаг."
     ]
    ],
    [
     "Say in Mongolian: Bill lives near the sea.",
     [
      "Билл далайн ойролцоо амьдардаг."
     ]
    ],
    [
     "Say in Mongolian: Where is the post office?",
     [
      "Шуудан хаана байдаг вэ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Шуудан хаана байдаг вэ?",
   "lines": [
    [
     "A",
     "Уучлаарай, шуудан хаана байдаг вэ?",
     "Uuchlaarai, shuudan khaana baidag ve? — Excuse me, where is the post office?"
    ],
    [
     "B",
     "Шуудан номын сангийн хажууд байдаг.",
     "Shuudan nomyn sangiin khajuud baidag. — The post office is next to the library."
    ],
    [
     "A",
     "Номын сан хаана байдаг вэ?",
     "Nomyn san khaana baidag ve? — Where is the library?"
    ],
    [
     "B",
     "Та тэр өндөр барилгыг харж байна уу? Номын сан барилгын ард байдаг.",
     "Ta ter öndör barilgyg kharj baina uu? Nomyn san barilgyn ard baidag. — Do you see that tall building? The library is behind the building."
    ],
    [
     "A",
     "Энд парк байдаг уу?",
     "End park baidag uu? — Is there a park here?"
    ],
    [
     "B",
     "Тийм, хотын дунд хэсэгт парк байдаг.",
     "Tiim, khotyn dund khesegt park baidag. — Yes, there is a park in the middle of the city."
    ],
    [
     "A",
     "Баярлалаа!",
     "Bayarlalaa! — Thank you!"
    ],
    [
     "B",
     "Зүгээр. Чигээрээ яваарай.",
     "Zügeer. Chigeeree yavaarai. — You are welcome. Go straight ahead."
    ]
   ],
   "qs": [
    {
     "q": "What is the post office next to?",
     "a": [
      "the library",
      "library"
     ]
    },
    {
     "q": "Where is the library?",
     "a": [
      "behind the building",
      "behind the tall building"
     ]
    },
    {
     "q": "Where is the park?",
     "a": [
      "in the middle of the city",
      "the middle of the city"
     ]
    }
   ]
  },
  "text": {
   "title": "Миний түлхүүр хаана байна?",
   "kind": "Story",
   "paras": [
    [
     "Манай байшин нуурын дэргэд байдаг. Байшингийн урд том мод бий. Модны доор ширээ байдаг.",
     "Manai baishin nuuryn derged baidag. Baishingiin urd tom mod bii. Modny door shiree baidag. — Our house is beside the lake. In front of the house there is a big tree. Under the tree there is a table."
    ],
    [
     "Өнөөдөр би түлхүүрээ олж чадахгүй байна. Түлхүүр ширээн дээр байхгүй. Муур ширээн доор унтаж байна.",
     "Önöödör bi tülkhüüree olj chadakhgüi baina. Tülkhüür shireen deer baikhgüi. Muur shireen door untaj baina. — Today I cannot find my key. The key is not on the table. The cat is sleeping under the table."
    ],
    [
     "Ээж надад хэлэв: “Миний хажууд нэг түлхүүр байна. Энэ чиний түлхүүр үү?” Тийм, миний түлхүүр!",
     "Eej nadad khelev: “Minii khajuud neg tülkhüür baina. Ene chinii tülkhüür üü?” Tiim, minii tülkhüür! — Mother said to me: “There is a key next to me. Is this your key?” Yes, my key!"
    ]
   ],
   "qs": [
    {
     "q": "Where is the house?",
     "a": [
      "beside the lake",
      "by the lake"
     ]
    },
    {
     "q": "Where is the cat sleeping?",
     "a": [
      "under the table"
     ]
    },
    {
     "q": "Who finds the key?",
     "a": [
      "the mother",
      "mother",
      "mum"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe where your home is and where things are in your room. Write 6–8 sentences.",
   "sub": "Where the house is, two or three things in the room with different place words, and where an animal, a bag or a key is.",
   "use": [
    "дээр",
    "доор",
    "хажууд"
   ],
   "model": [
    "Манай байшин паркийн ойролцоо байдаг. Байшингийн ард өндөр мод бий. Миний өрөөнд ширээ, сандал, ор байна. Ширээн дээр хоёр ном байна. Номын хажууд миний түлхүүр байна. Миний муур ширээн доор унтаж байна. Би энэ өрөөнд дуртай.",
    "The model uses байдаг for what is always there and байна for where things are now, with five different place words."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Хүлээ, хүлээгээрэй, хүлээнэ үү: informal and polite requests",
  "goal": "Ask for the same thing in an informal way with a friend and in a polite way with a stranger or an older person.",
  "can": [
   "Ask a friend with the bare verb or -өөч: Намайг хүлээ. Түүнийг над өгөөч.",
   "Ask politely with -на уу / -нэ үү: Түр хүлээнэ үү.",
   "Choose Сайн уу! or Сайн байна уу? to match the request"
  ],
  "words": [
   [
    "аяга",
    "cup, glass",
    "n",
    "ajaga"
   ],
   [
    "сүү",
    "milk",
    "n",
    "süü"
   ],
   [
    "суудал",
    "seat",
    "n",
    "suudal"
   ],
   [
    "асуулт",
    "question",
    "n",
    "asuult"
   ],
   [
    "хариулах",
    "to answer",
    "v",
    "xariulax"
   ],
   [
    "утас",
    "telephone",
    "n",
    "utas"
   ],
   [
    "дугаар",
    "number",
    "n",
    "dugaar"
   ],
   [
    "билет",
    "ticket",
    "n",
    "bilet"
   ],
   [
    "мартах",
    "to forget",
    "v",
    "martax"
   ],
   [
    "захиа",
    "letter",
    "n",
    "zaxia"
   ],
   [
    "өгнө үү",
    "please give (polite)",
    "phrase",
    "ögnö üü"
   ],
   [
    "сайн уу",
    "hi (informal)",
    "phrase",
    "sain uu"
   ],
   [
    "тавтай морил",
    "welcome",
    "phrase",
    "tavtai moril"
   ],
   [
    "удахгүй",
    "soon",
    "adv",
    "udaxgüi"
   ]
  ],
  "grammar": {
   "title": "Four steps of politeness in requests",
   "summary": "To a friend: Намайг хүлээ. (Wait for me.) To a visitor: Түр хүлээнэ үү. (Please wait a moment.)",
   "body": [
    "Step 1, informal: the **bare verb**, for friends and children. Намайг **хүлээ**. Said to an older person or a stranger it sounds rude.",
    "Step 2, informal but friendly: **-аач / -ээч / -ооч / -өөч** coaxes someone, like “go on, please”. Түүнийг над **өгөөч**. Надад **аваад ирээч**.",
    "Step 3, polite and warm: **-аарай / -ээрэй / -оорой / -өөрэй**. It suits most people. Надад утасны дугаараа **өгөөрэй**.",
    "Step 4, polite and formal: the verb in **-на / -нэ / -но / -нө** with **уу / үү**. You hear it in offices, hotels and shops. Суудалдаа **сууна уу**. Надад нэг аяга сүү **өгнө үү**. It looks like a question, but it is a request.",
    "Match the greeting to the request: **Сайн уу!** goes with steps 1 and 2, and **Сайн байна уу?** goes with steps 3 and 4."
   ],
   "ex": [
    [
     "Намайг хүлээ.",
     "Namaig khülee. — Wait for me. (informal)"
    ],
    [
     "Түүнийг над өгөөч.",
     "Tüüniig nad ögööch. — Give it to me, please. (informal, coaxing)"
    ],
    [
     "Надад утасны дугаараа өгөөрэй.",
     "Nadad utasny dugaaraa ögöörei. — Please give me your telephone number. (polite, warm)"
    ],
    [
     "Түр хүлээнэ үү.",
     "Tür khüleene üü. — Please wait a moment. (polite, formal)"
    ],
    [
     "Суудалдаа сууна уу.",
     "Suudaldaa suuna uu. — Please take your seat. (polite, formal)"
    ],
    [
     "Надад нэг аяга сүү өгнө үү.",
     "Nadad neg ayaga süü ögnö üü. — Please give me a glass of milk. (polite, formal)"
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: Wait for me. (to a close friend)",
     [
      "Намайг хүлээ."
     ]
    ],
    [
     "Say in Mongolian: Please wait a moment. (office clerk to a visitor, with үү)",
     [
      "Түр хүлээнэ үү."
     ]
    ],
    [
     "Say in Mongolian: Please take your seat. (formal, with уу)",
     [
      "Суудалдаа сууна уу."
     ]
    ],
    [
     "Say in Mongolian: Please give me a glass of milk. (formal, with үү)",
     [
      "Надад нэг аяга сүү өгнө үү."
     ]
    ],
    [
     "Say in Mongolian: Please answer the question. (formal, with уу)",
     [
      "Асуултанд хариулна уу."
     ]
    ],
    [
     "Say in Mongolian: Don't forget the ticket. (warm, with -аарай)",
     [
      "Билетээ битгий мартаарай."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Нэг утас, хоёр хүн",
   "lines": [
    [
     "A",
     "Сайн байна уу? Тавтай морил. Суудалдаа сууна уу.",
     "Sain baina uu? Tavtai moril. Suudaldaa suuna uu. — Hello. Welcome. Please take a seat."
    ],
    [
     "B",
     "Баярлалаа. Надад нэг аяга ус өгнө үү.",
     "Bayarlalaa. Nadad neg ayaga us ögnö üü. — Thank you. Please give me a glass of water."
    ],
    [
     "A",
     "За, түр хүлээнэ үү.",
     "Za, tür khüleene üü. — All right, please wait a moment."
    ],
    [
     "B",
     "Сайн уу, Дорж! Би удахгүй ирнэ. Намайг хүлээ.",
     "Sain uu, Dorj! Bi udakhgüi irne. Namaig khülee. — (on the phone) Hi, Dorj! I will come soon. Wait for me."
    ],
    [
     "C",
     "Сайн уу! За, билетээ битгий мартаарай.",
     "Sain uu! Za, biletee bitgii martaarai. — (on the phone) Hi! All right, don't forget your ticket."
    ],
    [
     "A",
     "Уучлаарай, таны ус энд байна.",
     "Uuchlaarai, tany us end baina. — Excuse me, here is your water."
    ],
    [
     "B",
     "Баярлалаа.",
     "Bayarlalaa. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does the visitor ask for?",
     "a": [
      "a glass of water",
      "water"
     ]
    },
    {
     "q": "How does the visitor greet Dorj?",
     "a": [
      "сайн уу",
      "hi",
      "informally"
     ]
    },
    {
     "q": "What must the visitor not forget?",
     "a": [
      "the ticket",
      "ticket",
      "his ticket"
     ]
    }
   ]
  },
  "text": {
   "title": "Хоёр захиа",
   "kind": "Letter",
   "paras": [
    [
     "Сайн уу, Дорж! Би маргааш чиний гэрт очно. Намайг хүлээ.",
     "Sain uu, Dorj! Bi margaash chinii gert ochno. Namaig khülee. — Hi, Dorj! I will come to your place tomorrow. Wait for me."
    ],
    [
     "Бас билетээ битгий мартаарай. Надад Томын утасны дугаарыг өгөөч.",
     "Bas biletee bitgii martaarai. Nadad Tomyn utasny dugaaryg ögööch. — And don't forget your ticket. Go on, give me Tom's telephone number."
    ],
    [
     "Сайн байна уу, багш аа? Би өнөөдөр сургуульдаа ирж чадахгүй байна. Намайг уучлаарай. Надад утасны дугаараа өгнө үү.",
     "Sain baina uu, bagsh aa? Bi önöödör surguulidaa irj chadakhgüi baina. Namaig uuchlaarai. Nadad utasny dugaaraa ögnö üü. — Hello, teacher. I cannot come to school today. Please forgive me. Please give me your telephone number."
    ]
   ],
   "qs": [
    {
     "q": "Who gets the informal letter?",
     "a": [
      "Dorj"
     ]
    },
    {
     "q": "Why does the student write to the teacher?",
     "a": [
      "he cannot come to school",
      "cannot come to school today",
      "he is not coming to school"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at the front desk of an office. An elderly visitor is standing. Ask her to take a seat.",
    "criteria": [
     "Uses the formal request with уу",
     "Does not use the bare verb суу"
    ],
    "model": [
     "Суудалдаа сууна уу.",
     "Suudaldaa suuna uu. — Please take your seat."
    ],
    "evidence": [
     "Суудалдаа сууна уу.",
     "Suudaldaa suuna uu. — Please take your seat. (polite, formal)"
    ]
   },
   {
    "prompt": "Your close friend is walking too fast in the street. Tell him to wait for you.",
    "criteria": [
     "Uses the bare verb хүлээ",
     "Does not use the office form хүлээнэ үү"
    ],
    "model": [
     "Намайг хүлээ.",
     "Namaig khülee. — Wait for me."
    ],
    "evidence": [
     "Намайг хүлээ.",
     "Namaig khülee. — Wait for me. (informal)"
    ]
   },
   {
    "prompt": "First greet your friend Dorj and tell him to wait for you. Then greet an older customer and ask him to wait a moment.",
    "criteria": [
     "Greets the friend with сайн уу",
     "Uses the bare verb for the friend",
     "Uses хүлээнэ үү for the customer"
    ],
    "model": [
     "Сайн уу, Дорж! Намайг хүлээ. Сайн байна уу? Түр хүлээнэ үү.",
     "Sain uu, Dorj! Namaig khülee. Sain baina uu? Tür khüleene üü. — Hi, Dorj! Wait for me. Hello. Please wait a moment."
    ],
    "evidence": [
     "Түр хүлээнэ үү.",
     "Tür khüleene üü. — Please wait a moment. (polite, formal)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Хүүхэд байхдаа: what used to happen",
  "goal": "Describe past habits and say what has changed since then.",
  "can": [
   "Describe a past habit with -даг байсан: Тэр энд амьдардаг байсан.",
   "Say someone has stopped with -хаа больсон",
   "Say something has become normal with -даг болсон"
  ],
  "words": [
   [
    "урьд нь",
    "formerly, before",
    "adv",
    "urid ni"
   ],
   [
    "үргэлж",
    "always",
    "adv",
    "ürgelž"
   ],
   [
    "дандаа",
    "all the time, always",
    "adv",
    "dandaa"
   ],
   [
    "голдуу",
    "mostly, usually",
    "adv",
    "golduu"
   ],
   [
    "заримдаа",
    "sometimes",
    "adv",
    "zarimdaa"
   ],
   [
    "ховорхон",
    "seldom",
    "adv",
    "khovorkhon"
   ],
   [
    "хүүхэд байхдаа",
    "as a child",
    "phrase",
    "khüükhed baikhdaa"
   ],
   [
    "тосгон",
    "village",
    "n",
    "tosgon"
   ],
   [
    "гол",
    "river",
    "n",
    "gol"
   ],
   [
    "өвөө",
    "grandfather",
    "n",
    "övöö"
   ],
   [
    "захидал",
    "letter (written style)",
    "n",
    "zakhidal"
   ],
   [
    "хөгжим",
    "music",
    "n",
    "xögžim"
   ],
   [
    "цуг",
    "together",
    "adv",
    "tsug"
   ],
   [
    "явган",
    "on foot",
    "adv",
    "javgan"
   ],
   [
    "болих",
    "to stop (doing), give up",
    "v",
    "bolix"
   ]
  ],
  "grammar": {
   "title": "Past habits and change: -даг байсан, -хаа больсон, -даг болсон",
   "summary": "Add байсан to the habit form: Тэр энд амьдардаг байсан. (He used to live here.)",
   "body": [
    "You know **-даг / -дэг / -дог / -дөг** for present habits: амьдардаг (lives). Add **байсан** and the habit moves into the past: Тэр энд **амьдардаг байсан**.",
    "Frequency words go before the verb: **голдуу** (mostly), **заримдаа** (sometimes), **дандаа** (always). See Тэд **заримдаа** сонгодог хөгжим сонсдог байсан.",
    "Do not mix it up with **-ж байсан**, which can tell of an experience: Би Японд **очиж байсан** means I have been to Japan, not I used to go there.",
    "**-хаа / -хээ больсон** says that someone has stopped doing something: Тэр яагаад надруу **инээмсэглэхээ больсон** бэ? (Why has he stopped smiling at me?)",
    "**-даг болсон** says that something has become usual or known: Бид олон жилийн турш бие биенээ **мэддэг болсон**."
   ],
   "ex": [
    [
     "Тэр энд амьдардаг байсан.",
     "Ter end amidardag baisan. — He used to live here."
    ],
    [
     "Би голдуу аавтайгаа цуг кинонд явдаг байсан.",
     "Bi golduu aavtaigaa tsug kinond yavdag baisan. — I mostly used to go to the cinema with my father."
    ],
    [
     "Тэд заримдаа сонгодог хөгжим сонсдог байсан.",
     "Ted zarimdaa songodog khögjim sonsdog baisan. — They sometimes used to listen to classical music."
    ],
    [
     "Виолет сард нэг удаа захидал бичдэг байсан.",
     "Violet sard neg udaa zakhidal bichdeg baisan. — Violet used to write a letter once a month."
    ],
    [
     "Тэр яагаад надруу инээмсэглэхээ больсон бэ?",
     "Ter yaagaad nadruu ineemseglekhee bolison be? — Why has he stopped smiling at me?"
    ],
    [
     "Бид олон жилийн турш бие биенээ мэддэг болсон.",
     "Bid olon jiliin tursh biye biyenee meddeg bolson. — We have come to know each other over many years."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: He used to live here.",
     [
      "Тэр энд амьдардаг байсан."
     ]
    ],
    [
     "Say in Mongolian: They sometimes used to listen to classical music.",
     [
      "Тэд заримдаа сонгодог хөгжим сонсдог байсан."
     ]
    ],
    [
     "Say in Mongolian: I mostly used to go to the cinema with my father.",
     [
      "Би голдуу аавтайгаа цуг кинонд явдаг байсан."
     ]
    ],
    [
     "Say in Mongolian: I have been to Japan. (experience, not habit)",
     [
      "Би Японд очиж байсан."
     ]
    ],
    [
     "Say in Mongolian: I seldom speak to him.",
     [
      "Би түүнтэй ховорхон ярьдаг."
     ]
    ],
    [
     "Say in Mongolian: Why has he stopped smiling at me?",
     [
      "Тэр яагаад надруу инээмсэглэхээ больсон бэ?"
     ]
    ]
   ],
   "mistake": [
    "Тэр урьд нь энд амьдардаг.",
    "Тэр энд амьдардаг байсан.",
    "Without байсан the verb says that he lives here now. A finished habit needs байсан."
   ]
  },
  "dialogue": {
   "title": "Өвөөтэй ярилцсан нь",
   "lines": [
    [
     "A",
     "Өвөө, та хүүхэд байхдаа хаана амьдардаг байсан бэ?",
     "Övöö, ta khüükhed baikhdaa khaana amidardag baisan be? — Grandfather, where did you live as a child?"
    ],
    [
     "B",
     "Би голын дэргэд, жижиг тосгонд амьдардаг байсан.",
     "Bi golyn derged, jijig tosgond amidardag baisan. — I lived by the river, in a small village."
    ],
    [
     "A",
     "Та сургуульдаа яаж явдаг байсан бэ?",
     "Ta surguulidaa yaaj yavdag baisan be? — How did you use to go to school?"
    ],
    [
     "B",
     "Голдуу явган явдаг байсан. Заримдаа морь унадаг байсан.",
     "Golduu yavgan yavdag baisan. Zarimdaa mori unadag baisan. — I mostly went on foot. Sometimes I rode a horse."
    ],
    [
     "A",
     "Та найзууддаа захидал бичдэг байсан уу?",
     "Ta naizuuddaa zakhidal bichdeg baisan uu? — Did you use to write letters to your friends?"
    ],
    [
     "B",
     "Тийм, сард нэг удаа бичдэг байсан. Харин одоо бичихээ больсон.",
     "Tiim, sard neg udaa bichdeg baisan. Kharin odoo bichikhee bolison. — Yes, I wrote once a month. But now I have stopped writing."
    ],
    [
     "A",
     "Яагаад?",
     "Yaagaad? — Why?"
    ],
    [
     "B",
     "Одоо хүмүүс утсаар ярьдаг болсон.",
     "Odoo khümüüs utsaar yaridag bolson. — Now people have come to talk by phone."
    ]
   ],
   "qs": [
    {
     "q": "Where was the village?",
     "a": [
      "by the river",
      "beside the river"
     ]
    },
    {
     "q": "How did he mostly go to school?",
     "a": [
      "on foot",
      "he walked",
      "walking"
     ]
    },
    {
     "q": "What has he stopped doing?",
     "a": [
      "writing letters",
      "writing"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about your childhood and now: where you lived, what you used to do, what you have stopped doing and what has become normal.",
   "sub": "Several past habits with -даг байсан, at least two frequency words, one -хаа больсон and one -даг болсон.",
   "use": [
    "голдуу",
    "заримдаа",
    "үргэлж"
   ],
   "model": [
    "Би хүүхэд байхдаа жижиг тосгонд амьдардаг байсан. Тэр тосгон голын дэргэд байсан. Зун би найзуудтайгаа цуг гол руу явдаг байсан. Би сургуульдаа голдуу явган явдаг, заримдаа морь унадаг байсан. Өвөө надад үргэлж үлгэр ярьж өгдөг байсан. Орой бид цуг хөгжим сонсдог байсан. Тэр үед би найзууддаа захидал бичдэг байсан. Одоо би Улаанбаатарт амьдардаг, банканд ажилладаг. Би захидал бичихээ больсон, харин утсаар ярьдаг болсон. Би тэр тосгонд ховорхон очдог. Тосгон одоо урьдынхаасаа өөр болжээ. Гэхдээ би өвөөгөө, бас тэр голыг үргэлж санадаг.",
    "The model keeps past habits (-даг байсан) apart from the present (-даг) and marks the change with больсон and болсон."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Өршөөгөөрэй: formal and informal apologies and requests",
  "goal": "Handle a problem in a hotel or office politely, and say the same kind of thing informally to a friend.",
  "can": [
   "Open a formal request with Би таниас юм асуух гэсэн юм.",
   "Apologise for what you did with -сэнд … уучлаарай / өршөөгөөрэй",
   "Switch between чамд and танд forms within one task"
  ],
  "words": [
   [
    "өршөөгөөрэй",
    "please forgive me (more formal)",
    "phrase",
    "öršöögöörei"
   ],
   [
    "уучлалт гуйх",
    "to apologise",
    "phrase",
    "uučlalt guix"
   ],
   [
    "хоцрох",
    "to be late",
    "v",
    "khotsrokh"
   ],
   [
    "асуух",
    "to ask",
    "v",
    "asuux"
   ],
   [
    "талархъя",
    "I thank you (formal)",
    "phrase",
    "talarkhya"
   ],
   [
    "сэтгэл",
    "heart, feelings, mind",
    "n",
    "setgel"
   ],
   [
    "ноён",
    "Mr",
    "n",
    "nojon"
   ],
   [
    "хатагтай",
    "Mrs, Ms, lady",
    "n",
    "xatagtai"
   ],
   [
    "зочид буудал",
    "hotel",
    "n",
    "zočid buudal"
   ],
   [
    "зурагт",
    "television",
    "n",
    "zuragt"
   ],
   [
    "онгойлгох",
    "to open",
    "v",
    "ongoilgokh"
   ],
   [
    "зав",
    "free time",
    "n",
    "zav"
   ],
   [
    "тусламж",
    "help",
    "n",
    "tuslamž"
   ],
   [
    "мэдээж",
    "of course",
    "adv",
    "medeež"
   ],
   [
    "завгүй",
    "busy",
    "adj",
    "zavgüi"
   ]
  ],
  "grammar": {
   "title": "Formal and informal ways to ask and apologise",
   "summary": "To a friend: Чамд зав байна уу? (Do you have time?) To a stranger: Би таниас юм асуух гэсэн юм. (I wanted to ask you something.)",
   "body": [
    "With a friend you go straight to the point: **Чамд зав байна уу?** (Do you have time?) With a stranger you prepare the ground first: **Би таниас юм асуух гэсэн юм.** The ending **-х гэсэн юм** (was meaning to) makes the request softer.",
    "Formal requests often ask permission with **-ж болох уу**: Уучлаарай, цонхоо **онгойлгож болох уу?**",
    "**Уучлаарай** (sorry, excuse me) suits everyone. **Өршөөгөөрэй** (forgive me) is more formal and heavier. Name the fault with **-санд / -сэнд / -сонд / -сөнд**: Хоцорч **ирсэнд** намайг өршөөгөөрэй.",
    "For thanks, **баярлалаа** suits everyone. **Талархъя** is formal: Таны сайхан сэтгэлд мянгантаа **талархъя**.",
    "**Ноён** (Mr) and **хатагтай** (Mrs, Ms) are formal titles. They stand before the name: **Ноён Смит** өнөө өглөө Японоос явсан."
   ],
   "ex": [
    [
     "Чамд зав байна уу?",
     "Chamd zav baina uu? — Do you have time? (informal)"
    ],
    [
     "Би таниас юм асуух гэсэн юм.",
     "Bi tanias yum asuukh gesen yum. — I wanted to ask you something. (formal)"
    ],
    [
     "Уучлаарай, цонхоо онгойлгож болох уу?",
     "Uuchlaarai, tsonkhoo ongoilgoj bolokh uu? — Excuse me, could you open the window? (polite)"
    ],
    [
     "Удаан хүлээлгэсэнд уучлаарай.",
     "Udaan khüleelgesend uuchlaarai. — Sorry to have kept you waiting so long. (neutral)"
    ],
    [
     "Хоцорч ирсэнд намайг өршөөгөөрэй.",
     "Khotsorch irsend namaig örshöögöörei. — Please forgive me for coming late. (formal)"
    ],
    [
     "Таны сайхан сэтгэлд мянгантаа талархъя.",
     "Tany saikhan setgeld myangantaa talarkhya. — A thousand thanks for your kindness. (formal)"
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: Do you have time? (to a friend)",
     [
      "Чамд зав байна уу?"
     ]
    ],
    [
     "Say in Mongolian: I wanted to ask you something. (to an older stranger)",
     [
      "Би таниас юм асуух гэсэн юм."
     ]
    ],
    [
     "Say in Mongolian: Please forgive me for coming late. (formal, with өршөөгөөрэй)",
     [
      "Хоцорч ирсэнд намайг өршөөгөөрэй."
     ]
    ],
    [
     "Say in Mongolian: Sorry to have kept you waiting so long. (with уучлаарай)",
     [
      "Удаан хүлээлгэсэнд уучлаарай.",
      "Удаан хүлээлгэсэнд намайг уучлаарай."
     ]
    ],
    [
     "Say in Mongolian: Your room number, please. (hotel clerk, with үү)",
     [
      "Өрөөний дугаараа өгнө үү."
     ]
    ],
    [
     "Say in Mongolian: A thousand thanks for your kindness. (formal)",
     [
      "Таны сайхан сэтгэлд мянгантаа талархъя."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Зочид буудалд",
   "lines": [
    [
     "A",
     "Өршөөгөөрэй, би таниас юм асуух гэсэн юм.",
     "Örshöögöörei, bi tanias yum asuukh gesen yum. — Excuse me, I wanted to ask you something."
    ],
    [
     "B",
     "Мэдээж. Өрөөний дугаараа өгнө үү.",
     "Medeej. Öröönii dugaaraa ögnö üü. — Of course. Your room number, please."
    ],
    [
     "A",
     "Арван хоёр. Миний өрөөний зурагт ажиллахгүй байна.",
     "Arvan khoyor. Minii öröönii zuragt ajillakhgüi baina. — Twelve. The television in my room is not working."
    ],
    [
     "B",
     "Намайг уучлаарай. Түр хүлээнэ үү.",
     "Namaig uuchlaarai. Tür khüleene üü. — I am sorry. Please wait a moment."
    ],
    [
     "B",
     "Удаан хүлээлгэсэнд намайг өршөөгөөрэй. Одоо зурагт ажиллаж байна.",
     "Udaan khüleelgesend namaig örshöögöörei. Odoo zuragt ajillaj baina. — (later) Please forgive me for keeping you waiting so long. The television is working now."
    ],
    [
     "A",
     "Таны сайхан сэтгэлд мянгантаа талархъя.",
     "Tany saikhan setgeld myangantaa talarkhya. — A thousand thanks for your kindness."
    ],
    [
     "A",
     "Сайн уу, Дорж! Чамд зав байна уу? Кинонд явцгаая.",
     "Sain uu, Dorj! Chamd zav baina uu? Kinond yavtsgaaya. — (on the phone) Hi, Dorj! Do you have time? Let's go to a film."
    ],
    [
     "C",
     "Уучлаарай, би өнөөдөр завгүй байна.",
     "Uuchlaarai, bi önöödör zavgüi baina. — (on the phone) Sorry, I am busy today."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong in the room?",
     "a": [
      "the television is not working",
      "the television",
      "the tv does not work"
     ]
    },
    {
     "q": "Why does the clerk apologise the second time?",
     "a": [
      "for keeping the guest waiting",
      "the guest waited a long time",
      "the long wait"
     ]
    },
    {
     "q": "Can Dorj go to the film?",
     "a": [
      "no",
      "no he is busy"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You arrive late for a meeting with a company director you do not know. Apologise formally for coming late.",
    "criteria": [
     "Uses өршөөгөөрэй",
     "Names the fault with ирсэнд",
     "Does not use чи forms"
    ],
    "model": [
     "Хоцорч ирсэнд намайг өршөөгөөрэй.",
     "Khotsorch irsend namaig örshöögöörei. — Please forgive me for coming late."
    ],
    "evidence": [
     "Хоцорч ирсэнд намайг өршөөгөөрэй.",
     "Khotsorch irsend namaig örshöögöörei. — Please forgive me for coming late. (formal)"
    ]
   },
   {
    "prompt": "You phone a close friend and want to know whether he is free.",
    "criteria": [
     "Uses чамд, not танд",
     "Goes straight to the question"
    ],
    "model": [
     "Чамд зав байна уу?",
     "Chamd zav baina uu? — Do you have time?"
    ],
    "evidence": [
     "Чамд зав байна уу?",
     "Chamd zav baina uu? — Do you have time? (informal)"
    ]
   },
   {
    "prompt": "At a hotel desk you tell the older clerk politely that you wanted to ask something. Then your friend Dorj walks in: greet him and ask whether he has time.",
    "criteria": [
     "Uses таниас with the clerk",
     "Softens the request with гэсэн юм",
     "Switches to сайн уу and чамд for the friend"
    ],
    "model": [
     "Би таниас юм асуух гэсэн юм. Сайн уу, Дорж! Чамд зав байна уу?",
     "Bi tanias yum asuukh gesen yum. Sain uu, Dorj! Chamd zav baina uu? — I wanted to ask you something. Hi, Dorj! Do you have time?"
    ],
    "evidence": [
     "Би таниас юм асуух гэсэн юм.",
     "Bi tanias yum asuukh gesen yum. — I wanted to ask you something. (formal)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Байх ёстой, гарцаагүй: working out what happened",
  "goal": "Draw conclusions from evidence and say how sure you are.",
  "can": [
   "Say what must have happened with -сан байх ёстой",
   "Say something is sure to happen with -х нь гарцаагүй",
   "Give an impression with юм шиг санагдаж / сонсогдож байна"
  ],
  "words": [
   [
    "гарцаагүй",
    "certain, without fail",
    "adv",
    "gartsaagüi"
   ],
   [
    "хаа нэг газар",
    "somewhere",
    "phrase",
    "khaa neg gazar"
   ],
   [
    "санагдах",
    "to seem, be felt",
    "v",
    "sanagdakh"
   ],
   [
    "харагдах",
    "to look, be visible",
    "v",
    "xaragdax"
   ],
   [
    "сонсогдож",
    "sounding, being heard (сонсогдож байна: it sounds)",
    "v",
    "sonsogdoj"
   ],
   [
    "сонирхолтой",
    "interesting",
    "adj",
    "sonirxoltoi"
   ],
   [
    "хачин",
    "strange",
    "adj",
    "khachin"
   ],
   [
    "явдал",
    "event, matter",
    "n",
    "javdal"
   ],
   [
    "галт тэрэг",
    "train",
    "n",
    "galt tereg"
   ],
   [
    "итгэлтэй",
    "confident, sure",
    "adj",
    "itgeltei"
   ],
   [
    "буруу",
    "wrong",
    "adj",
    "buruu"
   ],
   [
    "хэн нэгэн",
    "someone",
    "phrase",
    "khen negen"
   ],
   [
    "шийдвэрлэх",
    "to solve, resolve",
    "v",
    "shiidverlekh"
   ],
   [
    "чадваргүй",
    "unable",
    "adj",
    "chadvargüi"
   ]
  ],
  "grammar": {
   "title": "Deduction: -сан байх ёстой, нь гарцаагүй, юм шиг",
   "summary": "Би хаа нэг газар алдаа хийсэн байх ёстой. (I must have made a mistake somewhere.)",
   "body": [
    "You know **ёстой** for duty. After a past participle, **-сан байх ёстой** can draw a conclusion about the past, like English “must have”: Би хаа нэг газар алдаа **хийсэн байх ёстой**.",
    "With a noun or describing word, **байх ёстой** can draw a conclusion about the present: Тэр 80-аас дээш **настай байх ёстой** (She must be over eighty). The context decides between duty and conclusion: Бид бэлтгэлтэй байх ёстой means We have to be prepared.",
    "**-х нь гарцаагүй** leaves no doubt about the future: Тэр **ирэх нь гарцаагүй**. The word гарцаагүй can also stand before what it stresses: Энэ **гарцаагүй** ослоос болсон.",
    "**юм шиг** (as if) with a verb of seeming gives only an impression: юм шиг **санагдаж** байна (it seems to me), юм шиг **харагдаж** байна (it looks as if), юм шиг **сонсогдож** байна (it sounds as if). See Хөгжилтэй байгаа юм шиг сонсогдож байна."
   ],
   "ex": [
    [
     "Би хаа нэг газар алдаа хийсэн байх ёстой.",
     "Bi khaa neg gazar aldaa khiisen baikh yostoi. — I must have made a mistake somewhere."
    ],
    [
     "Тэр 80-аас дээш настай байх ёстой.",
     "Ter 80-aas deesh nastai baikh yostoi. — She must be over eighty."
    ],
    [
     "Тэр ирэх нь гарцаагүй.",
     "Ter irekh ni gartsaagüi. — He is sure to come."
    ],
    [
     "Энэ ном сонирхолтой юм шиг санагддаг.",
     "Ene nom sonirkholtoi yum shig sanagddag. — This book seems interesting."
    ],
    [
     "Хөгжилтэй байгаа юм шиг сонсогдож байна.",
     "Khögjiltei baigaa yum shig sonsogdoj baina. — It sounds as if you are having fun."
    ],
    [
     "Том асуудлыг шийдвэрлэх чадваргүй юм шиг санагдаж байна.",
     "Tom asuudlyg shiidverlekh chadvargüi yum shig sanagdaj baina. — It seems that Tom is unable to solve the problem."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: I must have made a mistake somewhere.",
     [
      "Би хаа нэг газар алдаа хийсэн байх ёстой."
     ]
    ],
    [
     "Say in Mongolian: He is sure to come.",
     [
      "Тэр ирэх нь гарцаагүй."
     ]
    ],
    [
     "Say in Mongolian: This book seems interesting.",
     [
      "Энэ ном сонирхолтой юм шиг санагддаг.",
      "Энэ ном сонирхолтой юм шиг санагдаж байна."
     ]
    ],
    [
     "Say in Mongolian: It sounds as if you are having fun.",
     [
      "Хөгжилтэй байгаа юм шиг сонсогдож байна."
     ]
    ],
    [
     "Say in Mongolian: It seems to me that the train is going to be late.",
     [
      "Надад галт тэрэг хоцрох юм шиг санагдаж байна."
     ]
    ],
    [
     "Say in Mongolian: We have to be prepared. (duty)",
     [
      "Бид бэлтгэлтэй байх ёстой."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Дорж хаана байна?",
   "lines": [
    [
     "A",
     "Дорж хараахан ирээгүй байна. Галт тэрэг хоцорсон байх ёстой.",
     "Dorj kharaakhan ireegüi baina. Galt tereg khotsorson baikh yostoi. — Dorj has not come yet. The train must have been late."
    ],
    [
     "B",
     "Үгүй, галт тэрэг аль хэдийнээ ирчихсэн.",
     "Ügüi, galt tereg ali khediinee irchikhsen. — No, the train has already arrived."
    ],
    [
     "A",
     "Түүний утас ч бас ажиллахгүй байна. Хачин юм.",
     "Tüünii utas ch bas ajillakhgüi baina. Khachin yum. — His phone is not working either. Strange."
    ],
    [
     "B",
     "Тэгвэл тэр буруу автобусанд суусан байх ёстой.",
     "Tegvel ter buruu avtobusand suusan baikh yostoi. — Then he must have got on the wrong bus."
    ],
    [
     "A",
     "Тэр хотыг сайн мэдэхгүй юм шиг санагдаж байна.",
     "Ter khotyg sain medekhgüi yum shig sanagdaj baina. — It seems to me that he does not know the city well."
    ],
    [
     "B",
     "Санаа зовох хэрэггүй. Тэр ирэх нь гарцаагүй.",
     "Sanaa zovokh khereggüi. Ter irekh ni gartsaagüi. — No need to worry. He is sure to come."
    ],
    [
     "A",
     "Чи итгэлтэй байна уу?",
     "Chi itgeltei baina uu? — Are you sure?"
    ],
    [
     "B",
     "Тийм. Тэр үргэлж хоцордог, гэхдээ үргэлж ирдэг.",
     "Tiim. Ter ürgelj khotsordog, gekhdee ürgelj irdeg. — Yes. He is always late, but he always comes."
    ]
   ],
   "qs": [
    {
     "q": "Had the train arrived?",
     "a": [
      "yes",
      "yes already"
     ]
    },
    {
     "q": "What does B think Dorj did?",
     "a": [
      "got on the wrong bus",
      "took the wrong bus"
     ]
    },
    {
     "q": "How sure is B that Dorj will come?",
     "a": [
      "certain",
      "completely sure",
      "he is sure"
     ]
    }
   ]
  },
  "text": {
   "title": "Нэг хачин явдал",
   "kind": "Story",
   "paras": [
    [
     "Өчигдөр орой нэг хачин явдал болсон. Намайг гэртээ ирэхэд гэрэл асаалттай байсан. Гэвч өрөөнд хэн ч байгаагүй.",
     "Öchigdör oroi neg khachin yavdal bolson. Namaig gertee irekhed gerel asaalttai baisan. Gevch öröönd khen ch baigaagüi. — Last night a strange thing happened. When I came home, the light was on. But there was no one in the room."
    ],
    [
     "“Би гэрлээ унтраахаа мартсан байх ёстой” гэж би бодсон. Гэвч ширээн дээр нэг аяга халуун цай байсан. Хэн нэгэн энд саяхан байсан нь гарцаагүй.",
     "“Bi gerlee untraakhaa martsan baikh yostoi” gej bi bodson. Gevch shireen deer neg ayaga khaluun tsai baisan. Khen negen end sayakhan baisan ni gartsaagüi. — “I must have forgotten to turn off my light,” I thought. But there was a cup of hot tea on the table. It was certain that someone had been here recently."
    ],
    [
     "Дараа нь би сандал дээр ээжийн малгайг харсан. Ээж намайг хүлээж байсан бололтой. Удалгүй тэр талх аваад буцаж ирсэн.",
     "Daraa ni bi sandal deer eejiin malgaig kharsan. Eej namaig khüleej baisan bololtoi. Udalgüi ter talkh avaad butsaj irsen. — Then I saw my mother's hat on the chair. It seems my mother had been waiting for me. Before long she came back with bread."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer first think he had forgotten?",
     "a": [
      "to turn off the light",
      "turning off the light",
      "the light"
     ]
    },
    {
     "q": "What showed that someone had just been there?",
     "a": [
      "a cup of hot tea",
      "hot tea",
      "the hot tea"
     ]
    },
    {
     "q": "Who was it?",
     "a": [
      "the mother",
      "his mother",
      "mother"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Үүнээс болж, борооны улмаас: cause and effect",
  "goal": "Explain what caused an event and what followed from it, in conversation and in a written report.",
  "can": [
   "Give a cause with -аас болж",
   "Give a formal cause with -ын улмаас and -сны улмаас",
   "Link sentences with Үүнээс болж and Үүний үр дүнд"
  ],
  "words": [
   [
    "улмаас",
    "owing to, because of (formal)",
    "prep",
    "ulmaas"
   ],
   [
    "шалтгаан",
    "cause, reason",
    "n",
    "šaltgaan"
   ],
   [
    "үр дүн",
    "result",
    "n",
    "ür dün"
   ],
   [
    "осол",
    "accident",
    "n",
    "osol"
   ],
   [
    "жолооч",
    "driver",
    "n",
    "žolooč"
   ],
   [
    "ачааны тэрэг",
    "truck, lorry",
    "n",
    "achaany tereg"
   ],
   [
    "гэмтэх",
    "to be injured, damaged",
    "v",
    "gemtekh"
   ],
   [
    "цуцлах",
    "to cancel",
    "v",
    "cuclax"
   ],
   [
    "тоглолт",
    "match, performance",
    "n",
    "toglolt"
   ],
   [
    "мөргөх",
    "to hit, collide with",
    "v",
    "mörgöx"
   ],
   [
    "дэлбэрэлт",
    "explosion",
    "n",
    "delberelt"
   ],
   [
    "хүргэх",
    "to lead to, to deliver",
    "v",
    "khürgekh"
   ],
   [
    "загас",
    "fish",
    "n",
    "zagas"
   ],
   [
    "сэрэх",
    "to wake up",
    "v",
    "serex"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: -аас болж, улмаас, хүргэдэг",
   "summary": "Их хэмжээний борооны улмаас тоглолтыг цуцлав. (The match was cancelled because of heavy rain.)",
   "body": [
    "**-аас / -ээс / -оос / -өөс болж** (because of) is the everyday way to name a cause: **Үүнээс болж** тэр эрт сэрсэн. **Ослоос болж** comes from осол (accident).",
    "**улмаас** (owing to) belongs to news and reports. The noun before it takes the “of” form: **борооны улмаас**.",
    "Before улмаас a whole event takes **-сны / -сний**: хий **гарсны улмаас** дэлбэрчээ (exploded because gas had leaked).",
    "To look forward to the effect, use **-д / -т хүргэдэг** (leads to), as in this phrase from a science text: эсийн үхэл эсвэл хорт **хавдарт хүргэж болдог** (can lead to cell death or cancer).",
    "**Үүний үр дүнд** (as a result) opens a new sentence that gives the outcome. It suits writing; in conversation **Үүнээс болж** is enough."
   ],
   "ex": [
    [
     "Үүнээс болж тэр эрт сэрсэн.",
     "Üünees bolj ter ert sersen. — Because of this he woke up early."
    ],
    [
     "Их хэмжээний борооны улмаас тоглолтыг цуцлав.",
     "Ikh khemjeenii boroony ulmaas togloltyg tsutslav. — The match was cancelled owing to heavy rain."
    ],
    [
     "Усан дахь хорны өндөр концентрацаас болж загас ихэвчлэн үхдэг.",
     "Usan dakhi khorny öndör kontsentratsaas bolj zagas ikhevchlen ükhdeg. — Fish often die because of the high concentration of the toxin in the water."
    ],
    [
     "Мэдээний дагуу Макбет гудамж дахь орон сууц нь хий гарсны улмаас дэлбэрчээ.",
     "Medeenii daguu Makbet gudamj dakhi oron suuts ni khii garsny ulmaas delberchee. — According to reports, an apartment on Macbeth Street exploded owing to a gas leak."
    ],
    [
     "Ослоос болж ачааны тэрэгний 64 настай жолооч гэмтэж бэртээгүй байна.",
     "Osloos bolj achaany teregnii 64 nastai jolooch gemtej berteegüi baina. — The 64-year-old truck driver was not injured in the accident."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: Because of this he woke up early.",
     [
      "Үүнээс болж тэр эрт сэрсэн."
     ]
    ],
    [
     "Say in Mongolian: The match was cancelled owing to heavy rain. (formal, with улмаас and цуцлав)",
     [
      "Их хэмжээний борооны улмаас тоглолтыг цуцлав."
     ]
    ],
    [
     "Say in Mongolian: This is the reason why (I) dislike cats.",
     [
      "Энэ бол яагаад мууранд дургүй байдаг шалтгаан."
     ]
    ],
    [
     "Say in Mongolian: It certainly happened because of an accident. (with гарцаагүй)",
     [
      "Энэ гарцаагүй ослоос болсон."
     ]
    ],
    [
     "Say in Mongolian: An accident has only just happened.",
     [
      "Дөнгөж сая осол болсон."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Тоглолт болох уу?",
   "lines": [
    [
     "A",
     "Өнөөдрийн тоглолт хэдэн цагт эхлэх вэ?",
     "Önöödriin toglolt kheden tsagt ekhlekh ve? — What time does today's match start?"
    ],
    [
     "B",
     "Тоглолт болохгүй. Борооны улмаас цуцалсан.",
     "Toglolt bolokhgüi. Boroony ulmaas tsutsalsan. — There will be no match. It has been cancelled owing to the rain."
    ],
    [
     "A",
     "Тийм үү? Би ч бас борооноос болж хоцорч ирсэн.",
     "Tiim üü? Bi ch bas boroonoos bolj khotsorch irsen. — Really? I came late because of the rain too."
    ],
    [
     "B",
     "Төв зам дээр осол болсон гэж сонссон.",
     "Töv zam deer osol bolson gej sonsson. — I heard there was an accident on the main road."
    ],
    [
     "A",
     "Осол юунаас болсон бэ?",
     "Osol yuunaas bolson be? — What caused the accident?"
    ],
    [
     "B",
     "Ачааны тэрэг хэтэрхий хурдан явсан. Үүнээс болж нэг машиныг мөргөсөн.",
     "Achaany tereg kheterkhii khurdan yavsan. Üünees bolj neg mashinyg mörgösön. — A truck was going too fast. Because of this it hit a car."
    ],
    [
     "A",
     "Жолооч гэмтсэн үү?",
     "Jolooch gemtsen üü? — Was the driver injured?"
    ],
    [
     "B",
     "Үгүй, азаар хэн ч гэмтээгүй.",
     "Ügüi, azaar khen ch gemteegüi. — No, luckily no one was injured."
    ]
   ],
   "qs": [
    {
     "q": "Why was the match cancelled?",
     "a": [
      "the rain",
      "because of rain",
      "rain"
     ]
    },
    {
     "q": "What caused the accident?",
     "a": [
      "the truck was going too fast",
      "a truck went too fast",
      "speed"
     ]
    },
    {
     "q": "Was anyone hurt?",
     "a": [
      "no",
      "no one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a report of 100–130 words about a day when bad weather caused problems in your town: what happened, why, and what the results were.",
   "sub": "At least two causes with -аас болж, one with улмаас, one sentence beginning Үүний үр дүнд, and a short conclusion.",
   "use": [
    "улмаас",
    "осол",
    "жолооч"
   ],
   "model": [
    "Өнгөрсөн долоо хоногт манай хотод хүчтэй бороо орсон. Борооны улмаас олон автобус хоцорсон. Би ч бас үүнээс болж ажилдаа хоцорч ирсэн. Өглөө найман цагт төв зам дээр осол болсон. Ачааны тэрэг хэтэрхий хурдан явж, нэг машиныг мөргөсөн. Азаар жолооч нар гэмтээгүй. Гэвч ослоос болж зам хоёр цаг хаалттай байсан. Үүний үр дүнд олон хүн ажилдаа явж чадаагүй. Орой нь хөл бөмбөгийн тоглолт болох ёстой байсан. Харин муу цаг агаарын улмаас тоглолтыг цуцалсан. Би билет худалдаж авсан байсан тул гунигтай байсан. Маргааш нь бороо зогсож, нар гарсан. Тоглолт Ням гарагт болсон бөгөөд манай баг ялсан. Одоо би нэг зүйлийг сайн мэднэ. Цаг агаар муу бол гэрээсээ эрт гарах хэрэгтэй, бас илүү болгоомжтой явах хэрэгтэй.",
    "The model moves from cause to effect in order and varies its links: улмаас, үүнээс болж, ослоос болж, үүний үр дүнд, тул."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Нас баржээ, үхсэн: formal written and informal spoken Mongolian",
  "goal": "Tell the same kind of news in newspaper style and in conversation, and choose respectful words about a death.",
  "can": [
   "Recognise and use the written past -жээ / -чээ with тэрээр",
   "Retell news in speech with -сан and -чихсан",
   "Choose нас барах for a person and үхэх for an animal"
  ],
  "words": [
   [
    "тэрээр",
    "he, she (written style)",
    "phrase",
    "tereer"
   ],
   [
    "нас барах",
    "to die, pass away",
    "phrase",
    "nas barakh"
   ],
   [
    "үхэх",
    "to die (of animals, blunt of people)",
    "v",
    "üxex"
   ],
   [
    "хандах",
    "to turn to, address",
    "v",
    "khandakh"
   ],
   [
    "хүсэх",
    "to ask for, want",
    "v",
    "xüsex"
   ],
   [
    "нэмэгдэх",
    "to increase",
    "v",
    "nemegdex"
   ],
   [
    "цахилгаан",
    "electricity",
    "n",
    "caxilgaan"
   ],
   [
    "үнэ",
    "price",
    "n",
    "üne"
   ],
   [
    "сонин",
    "newspaper",
    "n",
    "sonin"
   ],
   [
    "дуучин",
    "singer",
    "n",
    "duučin"
   ],
   [
    "алдартай",
    "famous",
    "adj",
    "aldartai"
   ],
   [
    "харамсах",
    "to be sorry, regret",
    "v",
    "xaramsax"
   ],
   [
    "мэдээ",
    "news",
    "n",
    "medee"
   ],
   [
    "даалгавар",
    "task, homework",
    "n",
    "daalgavar"
   ]
  ],
  "grammar": {
   "title": "Newspaper past and spoken past: formal and informal register",
   "summary": "Newspaper: Тэрээр мягмар гарагт Осака хотод нас баржээ. (He died in Osaka on Tuesday.) Conversation: Миний муур өчигдөр үхсэн. (My cat died yesterday.)",
   "body": [
    "Newspapers and history books often report events with **-жээ / -чээ**: Цахилгааны үнэ жилийн дотор дөрвөн удаа **нэмэгджээ**. The writer passes the event on as known, not as something he saw himself.",
    "In conversation you tell your own news with **-сан**, or with **-чихсан** for something over and done with: Миний нохой миний гэрийн даалгаврыг **идчихсэн**.",
    "In speech, -жээ often shows that you have **just noticed** something. Бид арай эрт **иржээ** (Oh, we are a little early).",
    "**Тэрээр** (he, she) is a written form of тэр. Compare Тэрээр найз нөхөддөө хандан тусламж **хүсчээ** with the plainer Тэр надаас тусламж **хүссэн юм**.",
    "For a person who has died, **нас барах** is respectful in writing and in speech: Түүний аав **нас барсан**. The verb **үхэх** is normal for animals, but it is blunt or disrespectful about a person."
   ],
   "ex": [
    [
     "Тэрээр мягмар гарагт Осака хотод нас баржээ.",
     "Tereer myagmar garagt Osaka khotod nas barjee. — He died in Osaka on Tuesday. (formal, written)"
    ],
    [
     "Түүний аав нас барсан.",
     "Tüünii aav nas barsan. — Her father died. (respectful, spoken)"
    ],
    [
     "Миний муур өчигдөр үхсэн.",
     "Minii muur öchigdör ükhsen. — My cat died yesterday. (spoken, of an animal)"
    ],
    [
     "Тэрээр найз нөхөддөө хандан тусламж хүсчээ.",
     "Tereer naiz nökhöddöö khandan tuslamj khüschee. — He turned to his friends for help. (formal, written)"
    ],
    [
     "Миний нохой миний гэрийн даалгаврыг идчихсэн.",
     "Minii nokhoi minii geriin daalgavryg idchikhsen. — My dog has eaten my homework. (informal, spoken)"
    ],
    [
     "Бид арай эрт иржээ.",
     "Bid arai ert irjee. — Oh, we are a little early. (spoken, just noticed)"
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: He died in Osaka on Tuesday. (newspaper style, with тэрээр)",
     [
      "Тэрээр мягмар гарагт Осака хотод нас баржээ."
     ]
    ],
    [
     "Say in Mongolian: Her father died. (respectful, in conversation)",
     [
      "Түүний аав нас барсан."
     ]
    ],
    [
     "Say in Mongolian: My cat died yesterday. (to a friend)",
     [
      "Миний муур өчигдөр үхсэн."
     ]
    ],
    [
     "Say in Mongolian: The price of electricity has increased four times in a year. (newspaper style)",
     [
      "Цахилгааны үнэ жилийн дотор дөрвөн удаа нэмэгджээ."
     ]
    ],
    [
     "Say in Mongolian: We are a little early. (you have just noticed)",
     [
      "Бид арай эрт иржээ."
     ]
    ],
    [
     "Say in Mongolian: I'm so sorry to hear that.",
     [
      "Би үүнийг сонссондоо харамсаж байна."
     ]
    ]
   ],
   "mistake": [
    "Түүний аав үхсэн.",
    "Түүний аав нас барсан.",
    "үхэх about someone’s father is disrespectful. Use нас барах for people."
   ]
  },
  "dialogue": {
   "title": "Сонин уншиж байна",
   "lines": [
    [
     "A",
     "Сонин дээр юу гэж бичсэн байна вэ?",
     "Sonin deer yuu gej bichsen baina ve? — What does the newspaper say?"
    ],
    [
     "B",
     "“Цахилгааны үнэ жилийн дотор дөрвөн удаа нэмэгджээ” гэж бичсэн байна.",
     "“Tsakhilgaany üne jiliin dotor dörvön udaa nemegdjee” gej bichsen baina. — It says “The price of electricity has increased four times in a year.”"
    ],
    [
     "A",
     "Юу? Үнэ дахиад нэмэгдсэн үү?",
     "Yuu? Üne dakhiad nemegdsen üü? — What? Has the price gone up again?"
    ],
    [
     "B",
     "Тийм. Бас нэг алдартай дуучин нас баржээ.",
     "Tiim. Bas neg aldartai duuchin nas barjee. — Yes. And a famous singer has died."
    ],
    [
     "A",
     "Хэзээ нас барсан юм бэ?",
     "Khezee nas barsan yum be? — When did he die?"
    ],
    [
     "B",
     "“Тэрээр мягмар гарагт Осака хотод нас баржээ” гэсэн байна.",
     "“Tereer myagmar garagt Osaka khotod nas barjee” gesen baina. — It says “He died in Osaka on Tuesday.”"
    ],
    [
     "A",
     "Өнөөдөр муу мэдээ их байна. Миний муур ч бас өчигдөр үхсэн.",
     "Önöödör muu medee ikh baina. Minii muur ch bas öchigdör ükhsen. — There is a lot of bad news today. My cat died yesterday too."
    ],
    [
     "B",
     "Би үүнийг сонссондоо харамсаж байна.",
     "Bi üüniig sonssondoo kharamsaj baina. — I'm so sorry to hear that."
    ]
   ],
   "qs": [
    {
     "q": "How many times has the price increased in a year?",
     "a": [
      "four",
      "four times",
      "4"
     ]
    },
    {
     "q": "Who died in Osaka?",
     "a": [
      "a famous singer",
      "a singer"
     ]
    },
    {
     "q": "Which verb does A use for the cat?",
     "a": [
      "үхсэн",
      "үхэх"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write a short newspaper item: the price of electricity has increased four times in a year.",
    "criteria": [
     "Ends with the written past нэмэгджээ",
     "Does not use -чихсан"
    ],
    "model": [
     "Цахилгааны үнэ жилийн дотор дөрвөн удаа нэмэгджээ.",
     "Tsakhilgaany üne jiliin dotor dörvön udaa nemegdjee. — The price of electricity has increased four times in a year."
    ],
    "evidence": [
     "Цахилгааны үнэ жилийн дотор дөрвөн удаа нэмэгджээ.",
     "Tsakhilgaany üne jiliin dotor dörvön udaa nemegdjee. — The price of electricity has increased four times in a year. (formal, written)"
    ]
   },
   {
    "prompt": "A friend asks why you look sad. Tell him in everyday speech that your cat died yesterday.",
    "criteria": [
     "Uses the spoken past in -сэн",
     "Uses үхэх for the animal"
    ],
    "model": [
     "Миний муур өчигдөр үхсэн.",
     "Minii muur öchigdör ükhsen. — My cat died yesterday."
    ],
    "evidence": [
     "Миний муур өчигдөр үхсэн.",
     "Minii muur öchigdör ükhsen. — My cat died yesterday. (spoken, of an animal)"
    ]
   },
   {
    "prompt": "A colleague has not come to work. Explain respectfully to your older manager that her father has died.",
    "criteria": [
     "Uses нас барсан, not үхсэн",
     "Uses the spoken past, not -жээ"
    ],
    "model": [
     "Түүний аав нас барсан.",
     "Tüünii aav nas barsan. — Her father died."
    ],
    "evidence": [
     "Түүний аав нас барсан.",
     "Tüünii aav nas barsan. — Her father died. (respectful, spoken)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Эхлээд … дараа нь: describing a process",
  "goal": "Explain step by step how something is done.",
  "can": [
   "Order the steps with эхлээд, дараа нь, эцэст нь",
   "Join two steps in one sentence with -аад",
   "Give neutral instructions with -на and -х хэрэгтэй"
  ],
  "words": [
   [
    "эхлээд",
    "first, first of all",
    "adv",
    "ekhleed"
   ],
   [
    "унтраах",
    "to switch off, put out",
    "v",
    "untraax"
   ],
   [
    "асаах",
    "to switch on, light",
    "v",
    "asaax"
   ],
   [
    "унтраалга",
    "switch",
    "n",
    "untraalga"
   ],
   [
    "чийдэн",
    "light bulb",
    "n",
    "čiiden"
   ],
   [
    "гэрэл",
    "light",
    "n",
    "gerel"
   ],
   [
    "солих",
    "to change, replace",
    "v",
    "solix"
   ],
   [
    "болгоомжтой",
    "careful",
    "adj",
    "bolgoomžtoi"
   ],
   [
    "буцалгах",
    "to boil (something)",
    "v",
    "bucalgax"
   ],
   [
    "нэмэх",
    "to add",
    "v",
    "nemex"
   ],
   [
    "хутгах",
    "to stir, mix",
    "v",
    "xutgax"
   ],
   [
    "давс",
    "salt",
    "n",
    "davs"
   ],
   [
    "хуурай",
    "dry",
    "adj",
    "xuurai"
   ],
   [
    "шахах",
    "to squeeze, press",
    "v",
    "šaxax"
   ],
   [
    "эцэст нь",
    "finally",
    "phrase",
    "etsest ni"
   ]
  ],
  "grammar": {
   "title": "Steps in a process: -аад, эхлээд, дараа нь",
   "summary": "-аад finishes one step before the next: Тэр балаа аваад бичиж эхэлсэн. (He took his pen and began to write.)",
   "body": [
    "**-аад / -ээд / -оод / -өөд** means “having done”. The first step is complete, then the next begins: Тэр нэг аяга цай **уугаад** дахин цай асуусан. Only the last verb shows the tense.",
    "The same ending can show why: Би **алхаад** ядарчихлаа (I walked and so I am tired).",
    "A written process names no “you”. Use **-на / -нэ / -но / -нө** for each step: … бөмбөлөг хэлбэртэй болгон **шахна** (squeeze into a ball). Use **-х хэрэгтэй** for what is necessary: … **салгах хэрэгтэй** байдаг.",
    "Start with **эхлээд** (first), go on with **дараа нь** (then) and **тэгээд** (and then), and close with **эцэст нь** (finally).",
    "**-хдаа / -хдээ / -хдоо / -хдөө** means “when doing, while doing” with the same person: Гэрлийн чийдэнг **солихдоо** болгоомжтой байх хэрэгтэй."
   ],
   "ex": [
    [
     "Тэр балаа аваад бичиж эхэлсэн.",
     "Ter balaa avaad bichij ekhelsen. — He took his pen and began to write."
    ],
    [
     "Тэр нэг аяга цай уугаад дахин цай асуусан.",
     "Ter neg ayaga tsai uugaad dakhin tsai asuusan. — He drank a cup of tea and then asked for more tea."
    ],
    [
     "Эхлээд гэрлийн унтраалгыг унтраах эсвэл кабель утсыг нь салгах хэрэгтэй байдаг.",
     "Ekhleed gerliin untraalgyg untraakh esvel kabeli utsyg ni salgakh kheregtei baidag. — First, the light switch needs to be turned off or the cable disconnected."
    ],
    [
     "Тэгээд гэрлийн чийдэнг солих хэрэгтэй. Гэрлийн чийдэнг солихдоо болгоомжтой байх хэрэгтэй.",
     "Tegeed gerliin chiideng solikh kheregtei. Gerliin chiideng solikhdoo bolgoomjtoi baikh kheregtei. — Then the light bulb needs to be replaced. It is necessary to be careful when replacing the light bulb."
    ],
    [
     "Хоёр хуурай нунтгийг цэвэр чийгтэй гараар хооронд нь хутгаад дараа нь бөмбөлөг хэлбэртэй болгон шахна.",
     "Khoyor khuurai nuntgiig tsever chiigtei garaar khoorond ni khutgaad daraa ni bömbölög khelbertei bolgon shakhna. — Mix the two dry powders together with clean wet hands and then squeeze them into a ball."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: He took his pen and began to write.",
     [
      "Тэр балаа аваад бичиж эхэлсэн."
     ]
    ],
    [
     "Say in Mongolian: He drank a cup of tea and then asked for more tea.",
     [
      "Тэр нэг аяга цай уугаад дахин цай асуусан."
     ]
    ],
    [
     "Say in Mongolian: I am tired from walking. (with алхах)",
     [
      "Би алхаад ядарчихлаа."
     ]
    ],
    [
     "Say in Mongolian: Then the light bulb needs to be replaced. (with тэгээд)",
     [
      "Тэгээд гэрлийн чийдэнг солих хэрэгтэй."
     ]
    ],
    [
     "Say in Mongolian: Please tell us what to do next.",
     [
      "Дараа нь юу хийхээ бидэнд хэлээрэй."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Чийдэн солих",
   "lines": [
    [
     "A",
     "Гэрэл ажиллахгүй байна. Би юу хийх ёстой вэ?",
     "Gerel ajillakhgüi baina. Bi yuu khiikh yostoi ve? — The light is not working. What should I do?"
    ],
    [
     "B",
     "Чийдэнг солих хэрэгтэй. Эхлээд гэрлээ унтраа.",
     "Chiideng solikh kheregtei. Ekhleed gerlee untraa. — The bulb needs to be changed. First switch off the light."
    ],
    [
     "A",
     "За, унтраасан. Дараа нь юу хийх вэ?",
     "Za, untraasan. Daraa ni yuu khiikh ve? — All right, it is off. What do I do next?"
    ],
    [
     "B",
     "Хэдэн минут хүлээгээд хуучин чийдэнг ав.",
     "Kheden minut khüleegeed khuuchin chiideng av. — Wait a few minutes and take out the old bulb."
    ],
    [
     "A",
     "Яагаад хүлээх ёстой юм бэ?",
     "Yaagaad khüleekh yostoi yum be? — Why must I wait?"
    ],
    [
     "B",
     "Чийдэн халуун байж магадгүй. Солихдоо болгоомжтой байх хэрэгтэй.",
     "Chiiden khaluun baij magadgüi. Solikhdoo bolgoomjtoi baikh kheregtei. — The bulb may be hot. You need to be careful when changing it."
    ],
    [
     "A",
     "За, одоо шинэ чийдэн хийсэн.",
     "Za, odoo shine chiiden khiisen. — All right, now I have put in the new bulb."
    ],
    [
     "B",
     "Тэгээд гэрлээ асаагаад үз.",
     "Tegeed gerlee asaagaad üz. — And now try switching on the light."
    ]
   ],
   "qs": [
    {
     "q": "What is the first step?",
     "a": [
      "switch off the light",
      "turn off the light"
     ]
    },
    {
     "q": "Why must A wait?",
     "a": [
      "the bulb may be hot",
      "it may be hot",
      "the bulb is hot"
     ]
    },
    {
     "q": "What is the last step?",
     "a": [
      "switch on the light",
      "turn on the light",
      "try the light"
     ]
    }
   ]
  },
  "text": {
   "title": "Сүүтэй цай хийх",
   "kind": "Article",
   "paras": [
    [
     "Сүүтэй цай хийхэд ус, цай, сүү, бага зэрэг давс хэрэгтэй. Эхлээд усаа буцалгана.",
     "Süütei tsai khiikhed us, tsai, süü, baga zereg davs kheregtei. Ekhleed usaa butsalgana. — To make milk tea you need water, tea, milk and a little salt. First boil the water."
    ],
    [
     "Дараа нь цайгаа хийгээд хэдэн минут хүлээнэ. Тэгээд сүү, давсаа нэмнэ.",
     "Daraa ni tsaigaa khiigeed kheden minut khüleene. Tegeed süü, davsaa nemne. — Then put in the tea and wait a few minutes. And then add the milk and the salt."
    ],
    [
     "Цайгаа сайн хутгаад дахин буцалгана. Эцэст нь аягандаа хийгээд ууна. Халуун цай уухдаа болгоомжтой байх хэрэгтэй.",
     "Tsaigaa sain khutgaad dakhin butsalgana. Etsest ni ayagandaa khiigeed uuna. Khaluun tsai uukhdaa bolgoomjtoi baikh kheregtei. — Stir the tea well and boil it again. Finally pour it into your cup and drink it. You need to be careful when drinking hot tea."
    ]
   ],
   "qs": [
    {
     "q": "What four things do you need?",
     "a": [
      "water, tea, milk and salt",
      "water tea milk salt"
     ]
    },
    {
     "q": "What do you add after the tea has stood a few minutes?",
     "a": [
      "milk and salt",
      "the milk and the salt"
     ]
    },
    {
     "q": "What do you do after stirring?",
     "a": [
      "boil it again",
      "boil again"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Хоёр дахин, гаруй, орчим: describing figures and trends",
  "goal": "Report quantities, comparisons and trends precisely.",
  "can": [
   "Compare amounts with -аас … дахин их",
   "Round figures with гаруй, орчим and ойролцоогоор",
   "Describe growth and decline with өсөх, ихсэх and багасах"
  ],
  "words": [
   [
    "хувь",
    "per cent, share",
    "n",
    "xuvʹ"
   ],
   [
    "гаруй",
    "over, more than",
    "adv",
    "garui"
   ],
   [
    "орчим",
    "about, around",
    "adv",
    "orčim"
   ],
   [
    "ойролцоогоор",
    "approximately",
    "adv",
    "oirolcoogoor"
   ],
   [
    "хоёр дахин",
    "twice, two times",
    "phrase",
    "khoyor dakhin"
   ],
   [
    "хүн ам",
    "population",
    "n",
    "xün am"
   ],
   [
    "орлого",
    "income",
    "n",
    "orlogo"
   ],
   [
    "эдийн засаг",
    "economy",
    "n",
    "ediin zasag"
   ],
   [
    "өсөх",
    "to grow, rise",
    "v",
    "ösöx"
   ],
   [
    "ихсэх",
    "to increase",
    "v",
    "ikhsekh"
   ],
   [
    "багассан",
    "decreased, reduced",
    "v",
    "bagassan"
   ],
   [
    "зах зээл",
    "market",
    "n",
    "zax zeel"
   ],
   [
    "салбар",
    "branch, sector",
    "n",
    "salbar"
   ],
   [
    "айл",
    "household",
    "n",
    "ail"
   ],
   [
    "дор хаяж",
    "at least",
    "phrase",
    "dor khayaj"
   ],
   [
    "эрс",
    "sharply, drastically",
    "adv",
    "ers"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: дахин, хувь, гаруй, орчим",
   "summary": "Тэр надаас хоёр дахин их орлоготой. (He earns twice as much as me.)",
   "body": [
    "To compare amounts, put the standard in **-аас / -ээс / -оос / -өөс**, then the number with **дахин**, then **их** or another describing word: Тэр **надаас хоёр дахин их** орлоготой. With a verb of growth, дахин stands right before the verb: эдийн засгийн хэмжээ 90 **дахин өсжээ**.",
    "Without a number, use the same ending and их or бага: Хятадын хүн ам Японы хүн **амаас их**.",
    "**гаруй** (over) and **орчим** (about) follow the number: 9400 **гаруй** айл, 100 **орчим** айл. **Ойролцоогоор** (approximately) goes before it: **ойролцоогоор** таван сая иен.",
    "For a share of a whole, put the whole in the “of” form: **усны** бүтэн **20 хувь** (a full 20 per cent of the water). The same pattern gives **саналын 46 хувь** (46 per cent of the vote).",
    "For a trend that is still going on, use **-ж байна**: хүн ам … **ихсэж байна**. For a result reported in writing, use **-жээ**: **өсжээ**, **багасжээ**."
   ],
   "ex": [
    [
     "Тэр надаас хоёр дахин их орлоготой.",
     "Ter nadaas khoyor dakhin ikh orlogotoi. — He earns twice as much as me."
    ],
    [
     "Хятадын хүн ам Японы хүн амаас их.",
     "Khyatadyn khün am Yapony khün amaas ikh. — The population of China is larger than that of Japan."
    ],
    [
     "Дэлхийн хүн ам жил ирэх тусам ихсэж байна.",
     "Delkhiin khün am jil irekh tusam ikhsej baina. — The world's population is growing from year to year."
    ],
    [
     "Түүнээс хойш Хятадын эдийн засгийн хэмжээ 90 дахин өсжээ.",
     "Tüünees khoish Khyatadyn ediin zasgiin khemjee 90 dakhin ösjee. — Since then, the size of China's economy has grown 90 times."
    ],
    [
     "Өнгөрсөн жил миний орлого ойролцоогоор таван сая иен байсан.",
     "Öngörsön jil minii orlogo oiroltsoogoor tavan saya iyen baisan. — Last year my income was approximately five million yen."
    ],
    [
     "Уг бүс нутаг дахь 9400 гаруй айл усгүй болж, 100 орчим айл цахилгаангүй болсныг мэдээлжээ.",
     "Ug büs nutag dakhi 9400 garui ail usgüi bolj, 100 orchim ail tsakhilgaangüi bolsnyg medeeljee. — It is reported that over 9400 households in the region have lost water and about 100 have lost electricity."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: He earns twice as much as me.",
     [
      "Тэр надаас хоёр дахин их орлоготой."
     ]
    ],
    [
     "Say in Mongolian: The population of China is larger than that of Japan.",
     [
      "Хятадын хүн ам Японы хүн амаас их."
     ]
    ],
    [
     "Say in Mongolian: The world's population is growing from year to year.",
     [
      "Дэлхийн хүн ам жил ирэх тусам ихсэж байна."
     ]
    ],
    [
     "Say in Mongolian: Last year my income was approximately five million yen.",
     [
      "Өнгөрсөн жил миний орлого ойролцоогоор таван сая иен байсан."
     ]
    ],
    [
     "Say in Mongolian: Since then, the size of China's economy has grown 90 times.",
     [
      "Түүнээс хойш Хятадын эдийн засгийн хэмжээ 90 дахин өсжээ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Орлого ба үнэ",
   "lines": [
    [
     "A",
     "Өнгөрсөн жил танай компанийн орлого хэд байсан бэ?",
     "Öngörsön jil tanai kompaniin orlogo khed baisan be? — What was your company's income last year?"
    ],
    [
     "B",
     "Ойролцоогоор таван сая доллар байсан.",
     "Oiroltsoogoor tavan saya dollar baisan. — It was approximately five million dollars."
    ],
    [
     "A",
     "Энэ жил орлого өссөн үү?",
     "Ene jil orlogo össön üü? — Has income grown this year?"
    ],
    [
     "B",
     "Тийм, арван хувь өссөн. Гэхдээ цахилгааны үнэ эрс нэмэгдсэн.",
     "Tiim, arvan khuvi össön. Gekhdee tsakhilgaany üne ers nemegdsen. — Yes, it has grown by ten per cent. But the price of electricity has risen sharply."
    ],
    [
     "A",
     "Танайд хэдэн хүн ажилладаг вэ?",
     "Tanaid kheden khün ajilladag ve? — How many people work at your company?"
    ],
    [
     "B",
     "Одоо 100 гаруй хүн ажилладаг. Урьд нь 50 орчим хүн ажилладаг байсан.",
     "Odoo 100 garui khün ajilladag. Urid ni 50 orchim khün ajilladag baisan. — Now over 100 people work here. Before, about 50 people used to work here."
    ],
    [
     "A",
     "Тэгэхээр хоёр дахин их болжээ.",
     "Tegekheer khoyor dakhin ikh boljee. — So it has become twice as many."
    ],
    [
     "B",
     "Тийм. Бидэнд дор хаяж хоёр шинэ инженер хэрэгтэй байна.",
     "Tiim. Bidend dor khayaj khoyor shine injener kheregtei baina. — Yes. We need at least two new engineers."
    ]
   ],
   "qs": [
    {
     "q": "By how much has income grown this year?",
     "a": [
      "ten per cent",
      "10 per cent",
      "10%"
     ]
    },
    {
     "q": "What has risen sharply?",
     "a": [
      "the price of electricity",
      "electricity",
      "electricity prices"
     ]
    },
    {
     "q": "How many new engineers are needed?",
     "a": [
      "at least two",
      "two"
     ]
    }
   ]
  },
  "text": {
   "title": "Тоо юу хэлдэг вэ?",
   "kind": "Article",
   "paras": [
    [
     "Дэлхийн хүн ам жил ирэх тусам ихсэж байна. Хятадын хүн ам Японы хүн амаас их. Харин Японы хүн ам Америкийнхаас бага.",
     "Delkhiin khün am jil irekh tusam ikhsej baina. Khyatadyn khün am Yapony khün amaas ikh. Kharin Yapony khün am Amerikiinkhaas baga. — The world's population is growing from year to year. The population of China is larger than that of Japan. The population of Japan, for its part, is smaller than that of America."
    ],
    [
     "Өнгөрсөн жил анх удаа Хятад улс Герман улсаас илүү их машин экспортод гаргаж, энэ салбарын хамгийн том зах зээл дээр Америкийн Нэгдсэн Улсыг давж гарсан байна.",
     "Öngörsön jil ankh udaa Khyatad uls German ulsaas ilüü ikh mashin eksportod gargaj, ene salbaryn khamgiin tom zakh zeel deer Amerikiin Negdsen Ulsyg davj garsan baina. — Last year, for the first time, China exported more cars than Germany and passed the United States as the biggest market in this sector."
    ],
    [
     "Манай гарагийн гол мөрнөөс далай руу цутгадаг усны бүтэн 20 хувь нь Амазон голоос гардаг. Амазон мөн зарим газраа зургаан миль хүртэл өргөнтэй, дэлхий дээрх хамгийн өргөн мөрөн юм.",
     "Manai garagiin gol mörnöös dalai ruu tsutgadag usny büten 20 khuvi ni Amazon goloos gardag. Amazon mön zarim gazraa zurgaan mili khürtel örgöntei, delkhii deerkh khamgiin örgön mörön yum. — A full 20 per cent of the water that pours from our planet's rivers into the oceans comes from the Amazon. The Amazon is also the widest river on Earth, up to six miles wide in places."
    ]
   ],
   "qs": [
    {
     "q": "Which has the smaller population, Japan or America?",
     "a": [
      "Japan"
     ]
    },
    {
     "q": "Which country did China pass in car exports?",
     "a": [
      "Germany"
     ]
    },
    {
     "q": "What share of river water comes from the Amazon?",
     "a": [
      "20 per cent",
      "20%",
      "20 percent"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Гэж нэрлэдэг, гэсэн утгатай: defining terms",
  "goal": "Define a term, give its origin and restate it in other words.",
  "can": [
   "Name a thing with X-ыг Y гэж нэрлэдэг",
   "Restate a term with буюу",
   "Explain what something amounts to with гэдэг нь … гэсэн үг"
  ],
  "words": [
   [
    "нэрлэх",
    "to name, call",
    "v",
    "nerlex"
   ],
   [
    "буюу",
    "or, that is (restating)",
    "conj",
    "bujuu"
   ],
   [
    "утга",
    "meaning",
    "n",
    "utga"
   ],
   [
    "гэсэн үг",
    "it means, that is to say",
    "phrase",
    "gesen üg"
   ],
   [
    "эс",
    "cell",
    "n",
    "es"
   ],
   [
    "нэгж",
    "unit",
    "n",
    "negj"
   ],
   [
    "үндсэн",
    "basic, fundamental",
    "adj",
    "ündsen"
   ],
   [
    "давхарга",
    "layer",
    "n",
    "davxarga"
   ],
   [
    "гадаргуу",
    "surface",
    "n",
    "gadarguu"
   ],
   [
    "чулуу",
    "stone, rock",
    "n",
    "čuluu"
   ],
   [
    "гадна",
    "outer, outside",
    "adj",
    "gadna"
   ],
   [
    "иргэншил",
    "civilization",
    "n",
    "irgenšil"
   ],
   [
    "соёл",
    "culture",
    "n",
    "sojol"
   ],
   [
    "нийгэм",
    "society",
    "n",
    "niigem"
   ],
   [
    "хориг",
    "ban, sanction",
    "n",
    "xorig"
   ],
   [
    "амьд",
    "living, alive",
    "adj",
    "amid"
   ]
  ],
  "grammar": {
   "title": "Definitions: гэж нэрлэдэг, буюу, гэсэн утгатай, гэдэг нь",
   "summary": "Сарны гадна давхаргыг гадаргуу гэж нэрлэдэг. (The outer layer of the Moon is called its surface.)",
   "body": [
    "To give something its name, put the thing in the object form and the name before **гэж нэрлэдэг**: Сарны гадна **давхаргыг** гадаргуу **гэж нэрлэдэг**. No one is named as the speaker, so it reads like an English passive.",
    "**буюу** can join a term to its explanation, like “that is” or “also known as”: фотосфер **буюу** “гэрлийн бөмбөг”. For a choice between different things, use эсвэл.",
    "For the meaning of a word, quote the meaning and add **гэсэн утгатай**: жижиг өрөө **гэсэн утгатай** (it means small room).",
    "To say what a situation amounts to, use **X гэдэг нь … гэсэн үг**: Олон улсын хориг арга хэмжээ **гэдэг нь** шинэ онгоц худалдаж авч болохгүй **гэсэн үг**.",
    "**-х гэдэг бол** turns an action into a topic: **Мэдэх гэдэг бол** нэг зүйл, харин **хийх гэдэг бол** өөр зүйл юм."
   ],
   "ex": [
    [
     "Сарны гадаргуу нь чулуу, шорооноос бүтдэг. Сарны гадна давхаргыг гадаргуу гэж нэрлэдэг.",
     "Sarny gadarguu ni chuluu, shoroonoos bütdeg. Sarny gadna davkhargyg gadarguu gej nerledeg. — The surface of the Moon is made of rock and dust. The outer layer of the Moon is called its surface."
    ],
    [
     "Нарыг харахад бидний хардаг гадаад хэсгийг фотосфер буюу “гэрлийн бөмбөг” гэж нэрлэдэг.",
     "Naryg kharakhad bidnii khardag gadaad khesgiig fotosfer buyuu “gerliin bömbög” gej nerledeg. — The outer part we see when we look at the Sun is called the photosphere, or “ball of light”."
    ],
    [
     "Эс нь селла гэх Латин үгнээс эхтэй бөгөөд жижиг өрөө гэсэн утгатай.",
     "Es ni sella gekh Latin ügnees ekhtei bögööd jijig öröö gesen utgatai. — Cell comes from the Latin word cella, which means small room."
    ],
    [
     "Олон улсын хориг арга хэмжээ гэдэг нь шинэ онгоц худалдаж авч болохгүй гэсэн үг.",
     "Olon ulsyn khorig arga khemjee gedeg ni shine ongots khudaldaj avch bolokhgüi gesen üg. — International sanctions mean that new aircraft cannot be bought."
    ],
    [
     "Мэдэх гэдэг бол нэг зүйл, харин хийх гэдэг бол өөр зүйл юм.",
     "Medekh gedeg bol neg züil, kharin khiikh gedeg bol öör züil yum. — To know is one thing, but to do is another."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: What does this word mean?",
     [
      "Энэ үг юу гэсэн утгатай вэ?"
     ]
    ],
    [
     "Say in Mongolian: What exactly does this mean? (with яг and утгатай)",
     [
      "Энэ яг юу гэсэн утгатай вэ?"
     ]
    ],
    [
     "Say in Mongolian: To know is one thing, but to do is another.",
     [
      "Мэдэх гэдэг бол нэг зүйл, харин хийх гэдэг бол өөр зүйл юм."
     ]
    ],
    [
     "Say in Mongolian: The outer layer of the Moon is called its surface. (one word for “surface”, no “its”)",
     [
      "Сарны гадна давхаргыг гадаргуу гэж нэрлэдэг."
     ]
    ],
    [
     "Say in Mongolian: International sanctions mean that new aircraft cannot be bought.",
     [
      "Олон улсын хориг арга хэмжээ гэдэг нь шинэ онгоц худалдаж авч болохгүй гэсэн үг."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Энэ үг юу гэсэн утгатай вэ?",
   "lines": [
    [
     "A",
     "Багш аа, “эс” гэдэг үг юу гэсэн утгатай вэ?",
     "Bagsh aa, “es” gedeg üg yuu gesen utgatai ve? — Teacher, what does the word “эс” mean?"
    ],
    [
     "B",
     "Эс бол бүх амьд зүйлсийн хамгийн үндсэн нэгж юм.",
     "Es bol bükh amid züilsiin khamgiin ündsen negj yum. — The cell is the most basic unit of all living things."
    ],
    [
     "A",
     "Харин Латин хэлээр ямар утгатай вэ?",
     "Kharin Latin kheleer yamar utgatai ve? — And what does it mean in Latin?"
    ],
    [
     "B",
     "Латин хэлэнд “селла” гэдэг үг бий. Жижиг өрөө гэсэн утгатай.",
     "Latin khelend “sella” gedeg üg bii. Jijig öröö gesen utgatai. — There is a Latin word “cella”. It means small room."
    ],
    [
     "A",
     "Харин “фотосфер” гэж юу вэ?",
     "Kharin “fotosfer” gej yuu ve? — And what is the “photosphere”?"
    ],
    [
     "B",
     "Нарны гадна хэсгийг фотосфер буюу “гэрлийн бөмбөг” гэж нэрлэдэг.",
     "Narny gadna khesgiig fotosfer buyuu “gerliin bömbög” gej nerledeg. — The outer part of the Sun is called the photosphere, or “ball of light”."
    ],
    [
     "A",
     "Одоо ойлгож байна. Гэхдээ бүгдийг санах хэцүү байна.",
     "Odoo oilgoj baina. Gekhdee bügdiig sanakh khetsüü baina. — Now I understand. But it is hard to remember everything."
    ],
    [
     "B",
     "Мэдээж. Мэдэх гэдэг бол нэг зүйл, харин хийх гэдэг бол өөр зүйл юм.",
     "Medeej. Medekh gedeg bol neg züil, kharin khiikh gedeg bol öör züil yum. — Of course. To know is one thing, but to do is another."
    ]
   ],
   "qs": [
    {
     "q": "What is the cell?",
     "a": [
      "the most basic unit of living things",
      "the basic unit of all living things"
     ]
    },
    {
     "q": "What did the Latin word mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "What is the photosphere part of?",
     "a": [
      "the Sun",
      "sun"
     ]
    }
   ]
  },
  "text": {
   "title": "Эс ба иргэншил",
   "kind": "Article",
   "paras": [
    [
     "Эс нь селла гэх Латин үгнээс эхтэй бөгөөд жижиг өрөө гэсэн утгатай. Эс бол бүх амьд зүйлсийн хамгийн үндсэн нэгж бөгөөд бүх организмууд нь нэг эсвэл илүү олон эсээс бүрдсэн байдаг.",
     "Es ni sella gekh Latin ügnees ekhtei bögööd jijig öröö gesen utgatai. Es bol bükh amid züilsiin khamgiin ündsen negj bögööd bükh organizmuud ni neg esvel ilüü olon esees bürdsen baidag. — Cell comes from the Latin word cella, which means small room. The cell is the most basic unit of all living things, and all organisms are composed of one or more cells."
    ],
    [
     "Нийгмийн тухай ярихад ч ийм үндсэн үгс бий. Иргэншил бол хамтран амьдарч, ажилладаг тодорхой том бүлэг хүмүүс буюу нийгмийн хуваалцдаг ганц соёл юм.",
     "Niigmiin tukhai yarikhad ch iim ündsen ügs bii. Irgenshil bol khamtran amidarch, ajilladag todorkhoi tom büleg khümüüs buyuu niigmiin khuvaaltsdag gants soyol yum. — There are basic words like these when we speak of society too. A civilization is a single culture shared by a particular large group of people who live and work together, that is, a society."
    ],
    [
     "Ийм үгсийн утгыг мэдэх нь чухал. Гэхдээ мэдэх гэдэг бол нэг зүйл, харин хийх гэдэг бол өөр зүйл юм.",
     "Iim ügsiin utgyg medekh ni chukhal. Gekhdee medekh gedeg bol neg züil, kharin khiikh gedeg bol öör züil yum. — It is important to know the meaning of such words. But to know is one thing, and to do is another."
    ]
   ],
   "qs": [
    {
     "q": "What are all organisms composed of?",
     "a": [
      "one or more cells",
      "cells"
     ]
    },
    {
     "q": "What does a society share, according to the text?",
     "a": [
      "a single culture",
      "a culture",
      "culture"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Усыг нь уувал ёсыг нь дага: proverbs",
  "goal": "Understand common Mongolian proverbs, see how they are built and use one at the right moment.",
  "can": [
   "Read the condition in a proverb: -вал / -вол / -вэл or бол",
   "Read short commands and prohibitions with бүү",
   "Choose a proverb that fits a situation"
  ],
  "words": [
   [
    "ёс",
    "custom",
    "n",
    "jos"
   ],
   [
    "дагах",
    "to follow",
    "v",
    "dagakh"
   ],
   [
    "хэмжих",
    "to measure",
    "v",
    "khemjikh"
   ],
   [
    "огтлох",
    "to cut",
    "v",
    "ogtlox"
   ],
   [
    "өр",
    "debt",
    "n",
    "ör"
   ],
   [
    "баян",
    "rich, treasure",
    "adj",
    "bajan"
   ],
   [
    "жаргал",
    "happiness",
    "n",
    "jargal"
   ],
   [
    "санаа",
    "intention, idea",
    "n",
    "sanaa"
   ],
   [
    "заяа",
    "fate, fortune",
    "n",
    "zayaa"
   ],
   [
    "хүсэл",
    "wish, will",
    "n",
    "xüsel"
   ],
   [
    "мэдлэг",
    "knowledge",
    "n",
    "medleg"
   ],
   [
    "эд хөрөнгө",
    "property, wealth",
    "n",
    "ed khöröngö"
   ],
   [
    "айх",
    "to be afraid",
    "v",
    "aix"
   ],
   [
    "бүү",
    "do not (solemn or written)",
    "particle",
    "büü"
   ],
   [
    "босох",
    "to get up, stand up",
    "v",
    "bosox"
   ]
  ],
  "grammar": {
   "title": "How proverbs are built: balance, -вал and бүү",
   "summary": "Усыг нь уувал ёсыг нь дага. (If you drink the water, follow the custom.)",
   "body": [
    "Many proverbs have **two balanced halves**. In **Усыг нь уувал ёсыг нь дага** both halves repeat **-ыг нь** (its …, as object). It is used where English says “When in Rome, do as the Romans do”.",
    "The first half is often a condition, with **-вал / -вэл / -вол / -вөл** on a verb: Эрт **босвол** нэгийг үзнэ. With a describing word, the condition is **бол**: Санаа зөв **бол** заяа зөв.",
    "Commands are bare verbs, with no “you”: Долоо хэмжиж нэг **огтол**. “Do not” is **бүү**, which is more solemn than битгий: **Айвал бүү хий, хийвэл бүү ай.** Here the second half turns the first round.",
    "Words for “is” drop out. Эрхэм баян мэдлэг, дунд баян үр хүүхэд, бага баян эд хөрөнгө is a list of three treasures with **no verb at all**.",
    "The ending **-гүй** (without) makes compact conditions: **өргүй** (without debt), **өвчингүй** (without illness)."
   ],
   "ex": [
    [
     "Усыг нь уувал ёсыг нь дага.",
     "Usyg ni uuval yosyg ni daga. — If you drink the water, follow the custom."
    ],
    [
     "Айвал бүү хий, хийвэл бүү ай.",
     "Aival büü khii, khiivel büü ai. — If you are afraid, do not do it. If you do it, do not be afraid."
    ],
    [
     "Долоо хэмжиж нэг огтол.",
     "Doloo khemjij neg ogtol. — Measure seven times, cut once."
    ],
    [
     "Эрт босвол нэгийг үзнэ.",
     "Ert bosvol negiig üzne. — If you get up early, you will see something."
    ],
    [
     "Өргүй бол баян, өвчингүй бол жаргал.",
     "Örgüi bol bayan, övchingüi bol jargal. — Without debt you are rich, without illness you are happy."
    ],
    [
     "Эрхэм баян мэдлэг, дунд баян үр хүүхэд, бага баян эд хөрөнгө.",
     "Erkhem bayan medleg, dund bayan ür khüükhed, baga bayan ed khöröngö. — The highest treasure is knowledge, the middle treasure is children, the lowest treasure is property."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: the proverb “If you drink the water, follow the custom.”",
     [
      "Усыг нь уувал ёсыг нь дага."
     ]
    ],
    [
     "Say in Mongolian: the proverb “Measure seven times, cut once.”",
     [
      "Долоо хэмжиж нэг огтол."
     ]
    ],
    [
     "Say in Mongolian: the proverb “If you are afraid, do not do it. If you do it, do not be afraid.”",
     [
      "Айвал бүү хий, хийвэл бүү ай."
     ]
    ],
    [
     "Say in Mongolian: the proverb “If you get up early, you will see something.”",
     [
      "Эрт босвол нэгийг үзнэ."
     ]
    ],
    [
     "Say in Mongolian: the proverb “Without debt you are rich, without illness you are happy.”",
     [
      "Өргүй бол баян, өвчингүй бол жаргал."
     ]
    ],
    [
     "Say in Mongolian: the proverb “If the intention is right, fate is right.”",
     [
      "Санаа зөв бол заяа зөв."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Монголд анх удаа",
   "lines": [
    [
     "A",
     "Би маргааш найзынхаа гэрт очно. Би монгол ёсыг сайн мэдэхгүй.",
     "Bi margaash naizynkhaa gert ochno. Bi mongol yosyg sain medekhgüi. — Tomorrow I am going to my friend's home. I do not know Mongolian customs well."
    ],
    [
     "B",
     "Санаа зовох хэрэггүй. Усыг нь уувал ёсыг нь дага.",
     "Sanaa zovokh khereggüi. Usyg ni uuval yosyg ni daga. — No need to worry. If you drink the water, follow the custom."
    ],
    [
     "A",
     "Тэгвэл би бусдыг хараад дагана.",
     "Tegvel bi busdyg kharaad dagana. — Then I will watch the others and follow."
    ],
    [
     "B",
     "Тийм. Чи хэдэн цагт явах вэ?",
     "Tiim. Chi kheden tsagt yavakh ve? — Yes. What time are you leaving?"
    ],
    [
     "A",
     "Өглөө зургаан цагт. Хэтэрхий эрт байна уу?",
     "Öglöö zurgaan tsagt. Kheterkhii ert baina uu? — At six in the morning. Is it too early?"
    ],
    [
     "B",
     "Үгүй. Эрт босвол нэгийг үзнэ.",
     "Ügüi. Ert bosvol negiig üzne. — No. If you get up early, you will see something."
    ],
    [
     "A",
     "Би монголоор ярихаас айж байна.",
     "Bi mongoloor yarikhaas aij baina. — I am afraid of speaking Mongolian."
    ],
    [
     "B",
     "Айвал бүү хий, хийвэл бүү ай!",
     "Aival büü khii, khiivel büü ai! — If you are afraid, do not do it. If you do it, do not be afraid!"
    ]
   ],
   "qs": [
    {
     "q": "Where is A going tomorrow?",
     "a": [
      "to a friend's home",
      "his friend's home",
      "a friend's home"
     ]
    },
    {
     "q": "What is A afraid of?",
     "a": [
      "speaking Mongolian",
      "to speak Mongolian"
     ]
    },
    {
     "q": "Which proverb answers the worry about customs?",
     "a": [
      "Усыг нь уувал ёсыг нь дага",
      "if you drink the water, follow the custom"
     ]
    }
   ]
  },
  "text": {
   "title": "Өвөөгийн үг",
   "kind": "Story",
   "paras": [
    [
     "Миний өвөө баян хүн биш байсан. Гэхдээ тэр үргэлж жаргалтай байсан. “Өргүй бол баян, өвчингүй бол жаргал” гэж тэр хэлдэг байсан.",
     "Minii övöö bayan khün bish baisan. Gekhdee ter ürgelj jargaltai baisan. “Örgüi bol bayan, övchingüi bol jargal” gej ter kheldeg baisan. — My grandfather was not a rich man. But he was always happy. “Without debt you are rich, without illness you are happy,” he used to say."
    ],
    [
     "Би нэг удаа сургуулиасаа гарахыг хүссэн. Өвөө надад “Долоо хэмжиж нэг огтол” гэж хэлсэн. Би түүний үгийг дагаж, дахиад нэг жил сурсан.",
     "Bi neg udaa surguuliasaa garakhyg khüssen. Övöö nadad “Doloo khemjij neg ogtol” gej khelsen. Bi tüünii ügiig dagaj, dakhiad neg jil sursan. — Once I wanted to leave school. Grandfather told me, “Measure seven times, cut once.” I followed his words and studied for one more year."
    ],
    [
     "Одоо би багш болсон. “Эрхэм баян мэдлэг, дунд баян үр хүүхэд, бага баян эд хөрөнгө.” Би энэ үгийн утгыг одоо сайн ойлгож байна.",
     "Odoo bi bagsh bolson. “Erkhem bayan medleg, dund bayan ür khüükhed, baga bayan ed khöröngö.” Bi ene ügiin utgyg odoo sain oilgoj baina. — Now I have become a teacher. “The highest treasure is knowledge, the middle treasure is children, the lowest treasure is property.” Now I understand the meaning of these words well."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer once want to do?",
     "a": [
      "leave school",
      "to leave school"
     ]
    },
    {
     "q": "What did he do after the advice?",
     "a": [
      "studied for one more year",
      "studied another year",
      "studied"
     ]
    },
    {
     "q": "Which treasure is the highest in the proverb?",
     "a": [
      "knowledge"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Байгаа эсэх: whether, and other indirect questions",
  "goal": "Put questions inside longer sentences when you check, ask about or doubt something.",
  "can": [
   "Say whether with эсэх: мэдэж байгаа эсэхийг",
   "Put a question word inside a sentence: Түүний хаана амьдардагийг би мэдэхгүй.",
   "Say what needs checking with эсэхийг шалгах"
  ],
  "words": [
   [
    "эсэх",
    "whether",
    "particle",
    "esekh"
   ],
   [
    "шалгах",
    "to check",
    "v",
    "šalgax"
   ],
   [
    "баталгаажуулах",
    "to confirm, guarantee",
    "v",
    "batalgaajuulakh"
   ],
   [
    "таалагдах",
    "to please, be liked",
    "v",
    "taalagdakh"
   ],
   [
    "хаяг",
    "address",
    "n",
    "xajag"
   ],
   [
    "сонирхол",
    "interest",
    "n",
    "sonirxol"
   ],
   [
    "хязгаарлалт",
    "limitation, restriction",
    "n",
    "khyazgaarlalt"
   ],
   [
    "тохирох",
    "to suit, match",
    "v",
    "toxirox"
   ],
   [
    "хөлөг онгоц",
    "ship",
    "n",
    "khölög ongots"
   ],
   [
    "худал",
    "false, lie",
    "adj",
    "xudal"
   ],
   [
    "илрүүлэх",
    "to detect, reveal",
    "v",
    "ilrüülekh"
   ],
   [
    "илэрхийлэл",
    "expression",
    "n",
    "ilerkhiilel"
   ],
   [
    "онгоцны буудал",
    "airport",
    "n",
    "ongotsny buudal"
   ],
   [
    "автобус",
    "bus",
    "n",
    "avtobus"
   ],
   [
    "урьдчилан",
    "in advance",
    "adv",
    "uridchilan"
   ]
  ],
  "grammar": {
   "title": "Indirect questions: эсэх and question words inside a sentence",
   "summary": "Тэр надаас математик таалагдаж байгаа эсэхийг асуув. (He asked me whether I liked maths.)",
   "body": [
    "A yes/no question loses уу / үү when it goes inside another sentence. Put **эсэх** (whether or not) after a verb form such as **-ж байгаа**: таалагдаж **байгаа эсэх**. It can also follow a describing word: **зөв эсэх** (whether it is right).",
    "As the object of асуух, мэдэх or шалгах, it takes **-ийг**: Би түүний хаягийг мэдэж байгаа **эсэхийг** түүнээс асуув.",
    "A question with a question word keeps that word and needs no эсэх. The verb form takes the object ending: Түүний **хаана амьдардагийг** би мэдэхгүй. Дараа нь **юу болохыг** хэн ч мэдэхгүй.",
    "The person inside the clause can take the “of” form: **түүний** хаана амьдардаг (where he lives).",
    "Formal writing uses эсэхийг with **баталгаажуулах** (confirm) and **илрүүлэх** (detect): тухайн хүн худал ярьж байгаа **эсэхийг илрүүлж** болно."
   ],
   "ex": [
    [
     "Тэр надаас математик таалагдаж байгаа эсэхийг асуув.",
     "Ter nadaas matematik taalagdaj baigaa esekhiig asuuv. — He asked me whether I liked maths."
    ],
    [
     "Би түүний хаягийг мэдэж байгаа эсэхийг түүнээс асуув.",
     "Bi tüünii khayagiig medej baigaa esekhiig tüünees asuuv. — I asked her whether she knew his address."
    ],
    [
     "Түүний хаана амьдардагийг би мэдэхгүй.",
     "Tüünii khaana amidardagiig bi medekhgüi. — I do not know where he lives."
    ],
    [
     "Дараа нь юу болохыг хэн ч мэдэхгүй.",
     "Daraa ni yuu bolokhyg khen ch medekhgüi. — Nobody knows what will happen next."
    ],
    [
     "Энэ нь таны сонирхол ба хязгаарлалт уг хөлөг онгоцтой хамгийн сайн тохирсон эсэхийг баталгаажуулах болно.",
     "Ene ni tany sonirkhol ba khyazgaarlalt ug khölög ongotstoi khamgiin sain tokhirson esekhiig batalgaajuulakh bolno. — This will confirm whether your interests and limitations are best matched with the ship."
    ],
    [
     "Ялангуяа нүүрний бичил илэрхийллийг зөв хөрвүүлэх замаар тухайн хүн худал ярьж байгаа эсэхийг илрүүлж болно гэж үздэг.",
     "Yalanguyaa nüürnii bichil ilerkhiilliig zöv khörvüülekh zamaar tukhain khün khudal yarij baigaa esekhiig ilrüülj bolno gej üzdeg. — In particular, it is claimed that one can detect whether a person is lying by interpreting micro-expressions of the face correctly."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: He asked me whether I liked maths.",
     [
      "Тэр надаас математик таалагдаж байгаа эсэхийг асуув."
     ]
    ],
    [
     "Say in Mongolian: I asked her whether she knew his address.",
     [
      "Би түүний хаягийг мэдэж байгаа эсэхийг түүнээс асуув."
     ]
    ],
    [
     "Say in Mongolian: I do not know where he lives.",
     [
      "Түүний хаана амьдардагийг би мэдэхгүй.",
      "Би түүний хаана амьдардагийг мэдэхгүй."
     ]
    ],
    [
     "Say in Mongolian: Nobody knows what will happen next.",
     [
      "Дараа нь юу болохыг хэн ч мэдэхгүй."
     ]
    ],
    [
     "Say in Mongolian: Can you tell me what this is? (polite)",
     [
      "Энэ юу болохыг та надад хэлж чадах уу?"
     ]
    ]
   ],
   "mistake": [
    "Түүний хаана амьдардаг эсэхийг би мэдэхгүй.",
    "Түүний хаана амьдардагийг би мэдэхгүй.",
    "эсэх is for yes/no questions. With a question word such as хаана, leave it out and put -ийг on the verb form."
   ]
  },
  "dialogue": {
   "title": "Аяллын өмнө",
   "lines": [
    [
     "A",
     "Энэ автобус онгоцны буудал руу явж байгаа эсэхийг та мэдэх үү?",
     "Ene avtobus ongotsny buudal ruu yavj baigaa esekhiig ta medekh üü? — Do you know whether this bus is going to the airport?"
    ],
    [
     "B",
     "Би сайн мэдэхгүй. Жолоочоос асуугаарай.",
     "Bi sain medekhgüi. Joloochoos asuugaarai. — I do not know for sure. Please ask the driver."
    ],
    [
     "A",
     "Жолоочийн хаана байгааг би мэдэхгүй.",
     "Joloochiin khaana baigaag bi medekhgüi. — I do not know where the driver is."
    ],
    [
     "B",
     "Тэр удахгүй ирнэ. Та билетээ урьдчилан авсан уу?",
     "Ter udakhgüi irne. Ta biletee uridchilan avsan uu? — He will come soon. Did you get your ticket in advance?"
    ],
    [
     "A",
     "Тийм. Гэхдээ энэ билет зөв эсэхийг шалгах хэрэгтэй байна.",
     "Tiim. Gekhdee ene bilet zöv esekhiig shalgakh kheregtei baina. — Yes. But I need to check whether this ticket is right."
    ],
    [
     "B",
     "Надад үзүүлнэ үү. Тийм, энэ билет зөв байна.",
     "Nadad üzüülne üü. Tiim, ene bilet zöv baina. — Please show me. Yes, this ticket is right."
    ],
    [
     "A",
     "Баярлалаа. Автобус хэдэн цагт явахыг та мэдэх үү?",
     "Bayarlalaa. Avtobus kheden tsagt yavakhyg ta medekh üü? — Thank you. Do you know what time the bus leaves?"
    ],
    [
     "B",
     "Есөн цагт явна гэж би бодож байна.",
     "Yesön tsagt yavna gej bi bodoj baina. — I think it leaves at nine."
    ]
   ],
   "qs": [
    {
     "q": "Where does A want to go?",
     "a": [
      "the airport",
      "to the airport"
     ]
    },
    {
     "q": "What does A need to check?",
     "a": [
      "whether the ticket is right",
      "the ticket",
      "if the ticket is right"
     ]
    },
    {
     "q": "What time does B think the bus leaves?",
     "a": [
      "nine",
      "at nine",
      "9 o'clock"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Төдийгүй, биш харин, хоёулаа: building an argument by adding and correcting",
  "goal": "Strengthen an argument by adding a second point, correcting a wrong idea and rejecting two options at once.",
  "can": [
   "Add a stronger point with төдийгүй … бас and зөвхөн … биш бас",
   "Correct an idea with … биш харин …",
   "Say both and neither with хоёулаа and ч … ч"
  ],
  "words": [
   [
    "төдийгүй",
    "not only … but also",
    "conj",
    "tödiigüi"
   ],
   [
    "зөвхөн",
    "only",
    "adv",
    "zövxön"
   ],
   [
    "хоёулаа",
    "both (as subject)",
    "phrase",
    "khoyoulaa"
   ],
   [
    "ухаалаг",
    "clever, smart",
    "adj",
    "uxaalag"
   ],
   [
    "хангалтгүй",
    "insufficient",
    "adj",
    "khangaltgüi"
   ],
   [
    "гадаад хэл",
    "foreign language",
    "phrase",
    "gadaad khel"
   ],
   [
    "орчуулга",
    "translation",
    "n",
    "orčuulga"
   ],
   [
    "програм",
    "program, software",
    "n",
    "program"
   ],
   [
    "ойлгох",
    "to understand",
    "v",
    "oilgox"
   ],
   [
    "сурах",
    "to learn, study",
    "v",
    "surax"
   ],
   [
    "хангалттай",
    "sufficient, enough",
    "adj",
    "xangalttai"
   ],
   [
    "оюутнууд",
    "students",
    "n",
    "oyuutnuud"
   ],
   [
    "шувуу",
    "bird",
    "n",
    "šuvuu"
   ],
   [
    "хайр",
    "love",
    "n",
    "xair"
   ],
   [
    "алдаа гаргах",
    "to make a mistake",
    "phrase",
    "aldaa gargakh"
   ]
  ],
  "grammar": {
   "title": "Adding and correcting: төдийгүй, биш харин, хоёулаа, ч … ч",
   "summary": "Тэр зөвхөн Англиар биш бас Францаар ярьж чаддаг. (She can speak not only English but also French.)",
   "body": [
    "**төдийгүй** (not only) follows the first point. The second half often has **бас** (also): Мэри хөөрхөн **төдийгүй**, тэр эмэгтэй **бас** ухаалаг.",
    "**зөвхөн X биш бас Y** does the same with two parallel words in the same form: **зөвхөн Англиар биш бас Францаар**.",
    "To correct an idea rather than add to it, use **X биш харин Y**: Түүнд хэрэгтэй зүйл бол мөнгө **биш харин** хайр юм. The opening **… зүйл бол** (the thing that … is) puts the weight on what follows.",
    "**хоёулаа** means “both” as the subject: Тэд **хоёулаа** сайн оюутнууд. It changes with its role: **хоёуланд нь** дуртай (likes both).",
    "**ч … ч** with a negative verb means “neither … nor”: Энэ шувуу Японд **ч**, Хятадад **ч** амьдардаггүй."
   ],
   "ex": [
    [
     "Мэри хөөрхөн төдийгүй, тэр эмэгтэй бас ухаалаг.",
     "Meri khöörkhön tödiigüi, ter emegtei bas ukhaalag. — Mary is not only pretty, she is also clever."
    ],
    [
     "Тэр зөвхөн Англиар биш бас Францаар ярьж чаддаг.",
     "Ter zövkhön Angliar bish bas Frantsaar yarij chaddag. — She can speak not only English but also French."
    ],
    [
     "Түүнд хэрэгтэй зүйл бол мөнгө биш харин хайр юм.",
     "Tüünd kheregtei züil bol möngö bish kharin khair yum. — What he needs is not money but love."
    ],
    [
     "Тэд хоёулаа сайн оюутнууд.",
     "Ted khoyoulaa sain oyuutnuud. — They are both good students."
    ],
    [
     "Би нохой, муур хоёрт хоёуланд нь дуртай.",
     "Bi nokhoi, muur khoyort khoyouland ni durtai. — I like both dogs and cats."
    ],
    [
     "Энэ шувуу Японд ч, Хятадад ч амьдардаггүй.",
     "Ene shuvuu Yapond ch, Khyatadad ch amidardaggüi. — This bird lives neither in Japan nor in China."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: She can speak not only English but also French. (with зөвхөн)",
     [
      "Тэр зөвхөн Англиар биш бас Францаар ярьж чаддаг."
     ]
    ],
    [
     "Say in Mongolian: What he needs is not money but love.",
     [
      "Түүнд хэрэгтэй зүйл бол мөнгө биш харин хайр юм."
     ]
    ],
    [
     "Say in Mongolian: They are both good students.",
     [
      "Тэд хоёулаа сайн оюутнууд."
     ]
    ],
    [
     "Say in Mongolian: I like both dogs and cats.",
     [
      "Би нохой, муур хоёрт хоёуланд нь дуртай."
     ]
    ],
    [
     "Say in Mongolian: This bird lives neither in Japan nor in China.",
     [
      "Энэ шувуу Японд ч, Хятадад ч амьдардаггүй."
     ]
    ],
    [
     "Say in Mongolian: One language is never enough. (with хэзээ ч)",
     [
      "Нэг хэл хэзээ ч хангалтгүй."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Нэг хэл хангалттай юу?",
   "lines": [
    [
     "A",
     "Би зөвхөн англиар ярьдаг. Өөр хэл надад хэрэггүй.",
     "Bi zövkhön angliar yaridag. Öör khel nadad khereggüi. — I speak only English. I do not need another language."
    ],
    [
     "B",
     "Би тэгэж бодохгүй байна. Нэг хэл хэзээ ч хангалтгүй.",
     "Bi tegej bodokhgüi baina. Neg khel khezee ch khangaltgüi. — I don't think so. One language is never enough."
    ],
    [
     "A",
     "Гэхдээ одоо орчуулгын програм байна. Програм хурдан төдийгүй, бас хямд.",
     "Gekhdee odoo orchuulgyn program baina. Program khurdan tödiigüi, bas khyamd. — But now there are translation programs. A program is not only fast but also cheap."
    ],
    [
     "B",
     "Үнэн. Гэхдээ хэл бол зөвхөн үг биш, бас соёл юм.",
     "Ünen. Gekhdee khel bol zövkhön üg bish, bas soyol yum. — True. But language is not only words, it is also culture."
    ],
    [
     "A",
     "Чи хэдэн хэл мэддэг вэ?",
     "Chi kheden khel meddeg ve? — How many languages do you know?"
    ],
    [
     "B",
     "Хоёр. Би Англи, монгол хоёрт хоёуланд нь дуртай.",
     "Khoyor. Bi Angli, mongol khoyort khoyouland ni durtai. — Two. I like both English and Mongolian."
    ],
    [
     "A",
     "Би сурах завгүй байна.",
     "Bi surakh zavgüi baina. — I have no time to study."
    ],
    [
     "B",
     "Чамд хэрэгтэй зүйл бол цаг биш харин хүсэл юм. Хүсэл байвал арга бий.",
     "Chamd kheregtei züil bol tsag bish kharin khüsel yum. Khüsel baival arga bii. — What you need is not time but the will. Where there is a will, there is a way."
    ]
   ],
   "qs": [
    {
     "q": "What two things does A like about translation programs?",
     "a": [
      "they are fast and cheap",
      "fast and cheap"
     ]
    },
    {
     "q": "What is language besides words, according to B?",
     "a": [
      "culture"
     ]
    },
    {
     "q": "What does B say A needs instead of time?",
     "a": [
      "the will",
      "will",
      "a wish to learn"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion text of 120–150 words: why should adults learn a foreign language when translation programs exist?",
   "sub": "State your opinion, add points with төдийгүй or зөвхөн … биш бас, correct one wrong idea with биш харин, answer the other side, and end with a conclusion.",
   "use": [
    "төдийгүй",
    "орчуулга",
    "гадаад хэл"
   ],
   "model": [
    "Олон хүн “Орчуулгын програм байгаа тул гадаад хэл сурах хэрэггүй” гэж хэлдэг. Миний бодлоор энэ буруу. Програм хурдан төдийгүй, бас хямд. Гэхдээ орчуулга үргэлж зөв байдаггүй. Би өнгөрсөн жил найздаа програмаар нэг захиа бичсэн. Миний найз тэр захиаг ойлгоогүй, харин инээсэн. Хэл бол зөвхөн үг биш, бас соёл юм. Хэл мэддэг хүн бусдын үгийг төдийгүй, сэтгэлийг нь бас ойлгож чадна. Гадаад хэлээр ярих амар биш ч гэлээ сонирхолтой байдаг. Зарим хүн “Надад цаг байхгүй” гэж хэлдэг. Гэвч тэдэнд хэрэгтэй зүйл бол цаг биш харин хүсэл юм. Өдөр бүр арван минут унших нь хангалттай. Би өглөө цай уухдаа ном уншдаг, орой найзтайгаа монголоор ярьдаг. Бид хоёулаа алдаа гаргадаг, гэхдээ хоёулаа сурч байна. Товчхондоо, програм бидэнд тусалж чадна, гэхдээ бидний найз болж чадахгүй. Нэг хэл хэзээ ч хангалтгүй. Хүсэл байвал арга бий.",
    "The model states the opposing view first, concedes one point, then builds its own case with төдийгүй, биш харин and a closing proverb."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Холдох тусам, гарч ирснээр: the more …, by doing …, as soon as …",
  "goal": "Link two developments in one complex sentence: growing together, one through the other, or one right after the other.",
  "can": [
   "Say “the more … the more …” with -х тусам",
   "Say how something came about with -снаар",
   "Recognise “as soon as” in -нгуут"
  ],
  "words": [
   [
    "тусам",
    "the more …, as … (after -х)",
    "conj",
    "tusam"
   ],
   [
    "улам",
    "increasingly, even more",
    "adv",
    "ulam"
   ],
   [
    "холдох",
    "to move away",
    "v",
    "kholdokh"
   ],
   [
    "хий",
    "gas",
    "n",
    "xii"
   ],
   [
    "төв",
    "centre",
    "n",
    "töv"
   ],
   [
    "урсгал",
    "current, flow",
    "n",
    "ursgal"
   ],
   [
    "сэлэх",
    "to swim",
    "v",
    "selex"
   ],
   [
    "харандаа",
    "pencil",
    "n",
    "xarandaa"
   ],
   [
    "хэрэглээ",
    "use, consumption",
    "n",
    "xereglee"
   ],
   [
    "байр суурь",
    "position, status",
    "n",
    "bair suuri"
   ],
   [
    "дэлгэц",
    "screen",
    "n",
    "delgec"
   ],
   [
    "зурвас",
    "message, note",
    "n",
    "zurvas"
   ],
   [
    "эрх чөлөө",
    "freedom",
    "n",
    "erx čölöö"
   ],
   [
    "зохицуулалт",
    "regulation, arrangement",
    "n",
    "zokhitsuulalt"
   ],
   [
    "харамсалтай нь",
    "unfortunately",
    "phrase",
    "kharamsaltai ni"
   ],
   [
    "халдварт",
    "infectious",
    "adj",
    "xaldvart"
   ]
  ],
  "grammar": {
   "title": "Linked developments: -х тусам, -снаар, -нгуут",
   "summary": "Нарны төвөөс холдох тусам хий улам шингэрдэг. (The farther from the centre of the Sun, the thinner the gas.)",
   "body": [
    "**-х тусам** joins two changes that go together. Only the first verb takes it; the result follows, often with **улам** or **илүү**: Нарны төвөөс **холдох тусам** хий **улам** шингэрдэг. The result can also go down: Олон хүн **мэдэх тусам** та тэднийг харах цаг **бага болно**.",
    "In **жил ирэх тусам** (from year to year) and **цаг хугацаа өнгөрөх тусам** (as time passes) it describes slow change.",
    "**-снаар / -снээр / -сноор / -снөөр** is the past participle with the ending “by, through”. It names the event that brings about the next one: бичих шинэ аргууд гарч **ирснээр** … хэрэглээ **багасжээ**.",
    "**-нгуут / -нгүүт** means “as soon as”. With **-аа / -ээ** added, the same person does both actions: Та урсгалаас **гарангуутаа** буцаж сэлэхэд … (as soon as you get out of the current).",
    "All three forms come before the main verb, and the main verb at the end carries the tense for the whole sentence: шингэр**дэг**, багас**жээ**, байх **болно**."
   ],
   "ex": [
    [
     "Нарны төвөөс холдох тусам хий улам шингэрдэг.",
     "Narny tövöös kholdokh tusam khii ulam shingerdeg. — The farther you go from the centre of the Sun, the thinner the gas becomes."
    ],
    [
     "Олон хүн мэдэх тусам та тэднийг харах цаг бага болно.",
     "Olon khün medekh tusam ta tedniig kharakh tsag baga bolno. — The more people you know, the less time you have to see them."
    ],
    [
     "Харамсалтай нь бичих шинэ аргууд гарч ирснээр харандааны байр суурь болон хэрэглээ багасжээ.",
     "Kharamsaltai ni bichikh shine arguud garch irsneer kharandaany bair suuri bolon khereglee bagasjee. — Unfortunately, as new ways of writing have appeared, the pencil's status and use have declined."
    ],
    [
     "Энэхүү зохицуулалт хэрэгжсэнээр энэ эрх чөлөө дуусаж магадгүй юм.",
     "Enekhüü zokhitsuulalt kheregjseneer ene erkh chölöö duusaj magadgüi yum. — With this arrangement in place, this freedom may end."
    ],
    [
     "Халдварт өвчин бол халдварласан хүний орчин тойронд байснаар амархан дамждаг өвчин.",
     "Khaldvart övchin bol khaldvarlasan khünii orchin toirond baisnaar amarkhan damjdag övchin. — An infectious disease is one that is easily passed on by being near an infected person."
    ],
    [
     "Та урсгалаас гарангуутаа буцаж сэлэхэд энгийн үед сэлэхээс хэцүү биш байх болно.",
     "Ta ursgalaas garanguutaa butsaj selekhed engiin üyed selekhees khetsüü bish baikh bolno. — As soon as you get out of the current, swimming back will be no harder than normal."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: The farther you go from the centre of the Sun, the thinner the gas becomes.",
     [
      "Нарны төвөөс холдох тусам хий улам шингэрдэг."
     ]
    ],
    [
     "Say in Mongolian: The more people you know, the less time you have to see them.",
     [
      "Олон хүн мэдэх тусам та тэднийг харах цаг бага болно."
     ]
    ],
    [
     "Say in Mongolian: With this arrangement in place, this freedom may end.",
     [
      "Энэхүү зохицуулалт хэрэгжсэнээр энэ эрх чөлөө дуусаж магадгүй юм."
     ]
    ],
    [
     "Say in Mongolian: Unfortunately, as new ways of writing have appeared, the pencil's status and use have declined.",
     [
      "Харамсалтай нь бичих шинэ аргууд гарч ирснээр харандааны байр суурь болон хэрэглээ багасжээ."
     ]
    ],
    [
     "Say in Mongolian: The world's population is growing from year to year. (with ихсэх)",
     [
      "Дэлхийн хүн ам жил ирэх тусам ихсэж байна."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Харандаа ба дэлгэц",
   "lines": [
    [
     "A",
     "Чи одоо ч харандаагаар бичдэг үү?",
     "Chi odoo ch kharandaagaar bichdeg üü? — Do you still write with a pencil?"
    ],
    [
     "B",
     "Тийм. Гэхдээ жил ирэх тусам бага бичиж байна.",
     "Tiim. Gekhdee jil irekh tusam baga bichij baina. — Yes. But I write less from year to year."
    ],
    [
     "A",
     "Яагаад?",
     "Yaagaad? — Why?"
    ],
    [
     "B",
     "Гар утас гарч ирснээр хүмүүс захиа бичихээ больсон.",
     "Gar utas garch irsneer khümüüs zakhia bichikhee bolison. — With mobile phones appearing, people have stopped writing letters."
    ],
    [
     "A",
     "Үнэн. Би ч бас дэлгэцэн дээр зурвас бичдэг болсон.",
     "Ünen. Bi ch bas delgetsen deer zurvas bichdeg bolson. — True. I too have come to write messages on a screen."
    ],
    [
     "B",
     "Харамсалтай нь олон зурвас бичих тусам би гараар бага бичдэг.",
     "Kharamsaltai ni olon zurvas bichikh tusam bi garaar baga bichdeg. — Unfortunately, the more messages I write, the less I write by hand."
    ],
    [
     "A",
     "Гэхдээ захиа илүү сайхан.",
     "Gekhdee zakhia ilüü saikhan. — But a letter is nicer."
    ],
    [
     "B",
     "Тэгвэл би чамд өнөө орой захиа бичнэ.",
     "Tegvel bi chamd önöö oroi zakhia bichne. — Then I will write you a letter tonight."
    ]
   ],
   "qs": [
    {
     "q": "What made people stop writing letters, according to B?",
     "a": [
      "mobile phones",
      "phones"
     ]
    },
    {
     "q": "Where does A write messages now?",
     "a": [
      "on a screen",
      "screen"
     ]
    },
    {
     "q": "What will B do tonight?",
     "a": [
      "write a letter",
      "write A a letter"
     ]
    }
   ]
  },
  "text": {
   "title": "Харандааны түүх",
   "kind": "Article",
   "paras": [
    [
     "Тиймээс харандаа бий болох үедээ олон хүмүүсийн сайн найз болсон байв.",
     "Tiimees kharandaa bii bolokh üyedee olon khümüüsiin sain naiz bolson baiv. — Thus, when the pencil came out, it was a good friend to many people."
    ],
    [
     "Харамсалтай нь бичих шинэ аргууд гарч ирснээр харандааны байр суурь болон хэрэглээ багасжээ.",
     "Kharamsaltai ni bichikh shine arguud garch irsneer kharandaany bair suuri bolon khereglee bagasjee. — Unfortunately, as new ways of writing have appeared, the pencil's status and use have declined."
    ],
    [
     "Хүмүүс одоо компьютерийн дэлгэцэн дээр зурвас бичдэг болсноор үзүүрлэгчид хэзээ ч дахин ойртох шаардлагагүй болжээ.",
     "Khümüüs odoo kompyuteriin delgetsen deer zurvas bichdeg bolsnoor üzüürlegchid khezee ch dakhin oirtokh shaardlagagüi boljee. — Now that people write messages on computer screens, they never need to go near a sharpener again."
    ]
   ],
   "qs": [
    {
     "q": "What was the pencil to many people at first?",
     "a": [
      "a good friend",
      "good friend"
     ]
    },
    {
     "q": "What made its use decline?",
     "a": [
      "new ways of writing",
      "new writing methods"
     ]
    },
    {
     "q": "What do people no longer need to go near?",
     "a": [
      "a sharpener",
      "sharpener",
      "the sharpener"
     ]
    }
   ]
  }
 }
]);
