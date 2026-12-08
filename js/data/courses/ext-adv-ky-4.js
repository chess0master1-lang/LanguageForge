import { advBlock } from './_adv.js';

// Kyrgyz B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KY_4 = advBlock('ky', 37, [
 {
  "level": "A1",
  "title": "Куштар кызыл: describing things",
  "goal": "Describe people, animals and things by colour, size and age.",
  "can": [
   "Put a describing word before a noun: кызыл гүлдөр",
   "Say what something is like with no word for “is”: Куштар кызыл.",
   "Ask about a quality with -пы / -бы: Кофе ысыкпы?"
  ],
  "words": [
   [
    "кызыл",
    "red",
    "adj",
    "kızıl"
   ],
   [
    "кара",
    "black",
    "adj",
    "kara"
   ],
   [
    "ак",
    "white",
    "adj",
    "ak"
   ],
   [
    "жаңы",
    "new",
    "adj",
    "jaŋı"
   ],
   [
    "абдан",
    "very",
    "adv",
    "abdan"
   ],
   [
    "жаш",
    "young",
    "adj",
    "jaş"
   ],
   [
    "мышык",
    "cat",
    "n",
    "mışık"
   ],
   [
    "ит",
    "dog",
    "n",
    "it"
   ],
   [
    "куш",
    "bird",
    "n",
    "kuş"
   ],
   [
    "гүл",
    "flower",
    "n",
    "gül"
   ],
   [
    "сүрөт",
    "picture",
    "n",
    "süröt"
   ],
   [
    "машина",
    "car",
    "n",
    "maşina"
   ]
  ],
  "grammar": {
   "title": "Describing words: кызыл гүл and Гүл кызыл",
   "summary": "A describing word goes before its noun or ends the sentence, and it never changes: Куштар кызыл. (The birds are red.)",
   "body": [
    "Put the describing word **before** the thing it describes, as in English: **кызыл** гүлдөрү (her red flowers) in Анын кызыл гүлдөрү бар., and **чоң** машинам (my big car) in Менин чоң машинам бар.",
    "To say that something **is** red, big or young, put the describing word last. There is no word for “is”: **Куштар кызыл.** is literally “birds red”.",
    "The describing word does not take the plural ending. Куштар is plural, but **кызыл** stays the same; гүлдөрү is plural, but **кызыл** still does not change.",
    "To ask, add the question ending to the describing word: ысык becomes **ысыкпы?** in Кофе ысыкпы? Use **абдан** (very) before the describing word: Том абдан жаш."
   ],
   "ex": [
    [
     "Куштар кызыл.",
     "Kushtar kyzyl. — The birds are red."
    ],
    [
     "Сенин мышыгың кара.",
     "Senin myshygyñ kara. — Your cat is black."
    ],
    [
     "Анын кызыл гүлдөрү бар.",
     "Anyn kyzyl güldörü bar. — She has red flowers."
    ],
    [
     "Менин чоң машинам бар.",
     "Menin choñ mashinam bar. — I have a big car."
    ],
    [
     "Кофе ысыкпы?",
     "Kofe ysykpy? — Is the coffee hot?"
    ],
    [
     "Том абдан жаш.",
     "Tom abdan jash. — Tom is very young."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: The birds are red.",
     [
      "Куштар кызыл."
     ]
    ],
    [
     "Say in Kyrgyz to a friend: Your cat is black.",
     [
      "Сенин мышыгың кара.",
      "Мышыгың кара."
     ]
    ],
    [
     "Say in Kyrgyz: She has red flowers.",
     [
      "Анын кызыл гүлдөрү бар.",
      "Кызыл гүлдөрү бар."
     ]
    ],
    [
     "Say in Kyrgyz: I have a big car.",
     [
      "Менин чоң машинам бар.",
      "Чоң машинам бар."
     ]
    ],
    [
     "Say in Kyrgyz: Is the coffee hot?",
     [
      "Кофе ысыкпы?"
     ]
    ],
    [
     "Say in Kyrgyz: This is a new book.",
     [
      "Бул жаңы китеп."
     ]
    ]
   ],
   "mistake": [
    "Куштар кызылдар.",
    "Куштар кызыл.",
    "The describing word does not take a plural ending, even when the noun is plural."
   ]
  },
  "dialogue": {
   "title": "Бул сүрөт",
   "lines": [
    [
     "A",
     "Бул эмне?",
     "Bul emne? — What's this?"
    ],
    [
     "B",
     "Бул сүрөт.",
     "Bul süröt. — This is a picture."
    ],
    [
     "A",
     "Бул ким?",
     "Bul kim? — Who is this?"
    ],
    [
     "B",
     "Бул Том.",
     "Bul Tom. — This is Tom."
    ],
    [
     "A",
     "Том абдан жаш.",
     "Tom abdan jash. — Tom is very young."
    ],
    [
     "B",
     "Бул ит.",
     "Bul it. — This is a dog."
    ],
    [
     "A",
     "Ит ак. Сенин мышыгың кара.",
     "It ak. Senin myshygyñ kara. — The dog is white. Your cat is black."
    ]
   ],
   "qs": [
    {
     "q": "Who is in the picture?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What colour is the dog?",
     "a": [
      "White",
      "white"
     ]
    },
    {
     "q": "What colour is the cat?",
     "a": [
      "Black",
      "black"
     ]
    }
   ]
  },
  "text": {
   "title": "Менин үйүм ушул айылда",
   "kind": "Story",
   "paras": [
    [
     "Менин үйүм ушул айылда. Менин үйүм кичине, бирок абдан жакшы.",
     "Menin üyüm ushul ayylda. Menin üyüm kichine, birok abdan jakshy. — My house is in this village. My house is small, but very good."
    ],
    [
     "Менин эки мышыгым бар. Бир мышыгым кара, бир мышыгым ак.",
     "Menin eki myshygym bar. Bir myshygym kara, bir myshygym ak. — I have two cats. One of my cats is black, one of my cats is white."
    ],
    [
     "Менин чоң машинам бар. Ал жаңы жана кызыл.",
     "Menin choñ mashinam bar. Al jañy jana kyzyl. — I have a big car. It is new and red."
    ]
   ],
   "qs": [
    {
     "q": "Where is the house?",
     "a": [
      "In this village",
      "in the village",
      "village"
     ]
    },
    {
     "q": "How many cats does the writer have?",
     "a": [
      "Two",
      "2"
     ]
    },
    {
     "q": "What colour is the car?",
     "a": [
      "Red",
      "red",
      "it is red"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home, an animal and one thing you own. Write 5–6 short sentences.",
   "sub": "Says what there is with бар and describes at least three things by colour, size or age.",
   "use": [
    "кара",
    "жаңы",
    "кызыл"
   ],
   "model": [
    "Менин үйүм бар. Менин үйүм кичине. Менин эки мышыгым бар. Бир мышыгым кара, бир мышыгым ак. Менин чоң машинам бар. Ал жаңы жана кызыл.",
    "Short sentences that use describing words both before the noun and at the end."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Үйдүн ичинде: inside, on, under, next to",
  "goal": "Say exactly where people and things are.",
  "can": [
   "Say where something is with -дүн ичинде: үйдүн ичинде",
   "Use үстүндө, астында and жанында after a noun: суунун үстүндө",
   "Describe a place with -да … бар: Китепканада окуучулар бар."
  ],
  "words": [
   [
    "ичинде",
    "inside",
    "prep",
    "ichinde"
   ],
   [
    "үстүндө",
    "on top of, above",
    "prep",
    "üstündö"
   ],
   [
    "астында",
    "under",
    "prep",
    "astında"
   ],
   [
    "жанында",
    "next to, near",
    "prep",
    "janında"
   ],
   [
    "айыл",
    "village",
    "n",
    "ayıl"
   ],
   [
    "деңиз",
    "sea",
    "n",
    "deŋiz"
   ],
   [
    "арал",
    "island",
    "n",
    "aral"
   ],
   [
    "асман",
    "sky",
    "n",
    "asman"
   ],
   [
    "китепкана",
    "library",
    "n",
    "kitepkana"
   ],
   [
    "окуучу",
    "pupil, school student",
    "n",
    "okuucu"
   ],
   [
    "тоо",
    "mountain",
    "n",
    "too"
   ],
   [
    "аэропорт",
    "airport",
    "n",
    "aeroport"
   ],
   [
    "дарак",
    "tree",
    "n",
    "darak"
   ]
  ],
  "grammar": {
   "title": "Place words after the noun: үйдүн ичинде, суунун үстүндө",
   "summary": "Kyrgyz puts the place word after the noun, and the noun takes the “of” ending: Ал бул үйдүн ичинде. (He is inside this house.)",
   "body": [
    "English says “inside the house”; Kyrgyz says “the house’s inside”. The noun takes the “of” ending (-нын / -дын / -тын, with a vowel that matches the word), then the place word follows: **үйдүн ичинде** in Ал бул үйдүн ичинде.",
    "After a vowel the ending begins with н: суу becomes **суунун** in **суунун үстүндө** (on the water). After other sounds it begins with д or т: үй becomes **үйдүн**, тоолор becomes **тоолордун** in **тоолордун астында** (under the mountains).",
    "**жанында** means next to or near: **аэропорттун жанында** (near the airport). The place words come after the noun, like all Kyrgyz postpositions.",
    "For a simple “in” or “at” you still use -да / -де / -та / -до: **Деңизде** аралдар бар. **Китепканада** окуучулар бар. Use the longer form when the exact position matters."
   ],
   "ex": [
    [
     "Ал бул үйдүн ичинде.",
     "Al bul üydün ichinde. — He is inside this house."
    ],
    [
     "Үстүңкү чыңалуудан улам болот ийнеси суунун үстүндө калкып турат.",
     "Üstüñkü chyñaluudan ulam bolot iynesi suunun üstündö kalkyp turat. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Бул бийик тоолордун астында калың, мариянын астында жукараак.",
     "Bul biyik toolordun astynda kalyñ, mariyanyn astynda jukaraak. — It is thinner under the maria and thicker under the highlands."
    ],
    [
     "Деңизде аралдар бар.",
     "Deñizde araldar bar. — There are islands in the sea."
    ],
    [
     "Китепканада окуучулар бар.",
     "Kitepkanada okuuchular bar. — There are students in the library."
    ],
    [
     "Бул сүрөттө канча кыз бар?",
     "Bul süröttö kancha kyz bar? — How many girls are there in this picture?"
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: He is inside this house.",
     [
      "Ал бул үйдүн ичинде."
     ]
    ],
    [
     "Say in Kyrgyz: There are islands in the sea.",
     [
      "Деңизде аралдар бар."
     ]
    ],
    [
     "Say in Kyrgyz: There are students in the library.",
     [
      "Китепканада окуучулар бар."
     ]
    ],
    [
     "Say in Kyrgyz: The bird is in the sky.",
     [
      "Куш асманда."
     ]
    ],
    [
     "Say in Kyrgyz: on the water (суу + үстүндө)",
     [
      "суунун үстүндө"
     ]
    ],
    [
     "Say in Kyrgyz: under the mountains (тоолор + астында)",
     [
      "тоолордун астында"
     ]
    ]
   ],
   "mistake": [
    "Ал ичинде бул үй.",
    "Ал бул үйдүн ичинде.",
    "The place word comes after the noun, and the noun takes the “of” ending."
   ]
  },
  "dialogue": {
   "title": "Мышык кайда?",
   "lines": [
    [
     "A",
     "Мышык кайда?",
     "Myshyk kayda? — Where is the cat?"
    ],
    [
     "B",
     "Ал бул үйдүн ичинде.",
     "Al bul üydün ichinde. — He is inside this house."
    ],
    [
     "A",
     "Ит кайда?",
     "It kayda? — Where is the dog?"
    ],
    [
     "B",
     "Ит үйдүн жанында.",
     "It üydün janynda. — The dog is next to the house."
    ],
    [
     "A",
     "Куш кайда?",
     "Kush kayda? — Where is the bird?"
    ],
    [
     "B",
     "Куш асманда.",
     "Kush asmanda. — The bird is in the sky."
    ],
    [
     "A",
     "Рахмат.",
     "Rakhmat. — Thanks."
    ]
   ],
   "qs": [
    {
     "q": "Where is the cat?",
     "a": [
      "Inside the house",
      "in the house",
      "inside"
     ]
    },
    {
     "q": "Where is the dog?",
     "a": [
      "Next to the house",
      "near the house",
      "by the house"
     ]
    },
    {
     "q": "Where is the bird?",
     "a": [
      "In the sky",
      "the sky"
     ]
    }
   ]
  },
  "text": {
   "title": "Деңиздин жанындагы айыл",
   "kind": "Article",
   "paras": [
    [
     "Менин үйүм ушул айылда. Айыл деңиздин жанында. Деңизде аралдар бар.",
     "Menin üyüm ushul ayylda. Ayyl deñizdin janynda. Deñizde araldar bar. — My house is in this village. The village is next to the sea. There are islands in the sea."
    ],
    [
     "Айылда чоң китепкана бар. Китепканада окуучулар бар. Мен китеп окуганды жакшы көрөм.",
     "Ayylda choñ kitepkana bar. Kitepkanada okuuchular bar. Men kitep okugandy jakshy köröm. — There is a big library in the village. There are students in the library. I like to read books."
    ],
    [
     "Менин эки мышыгым бар. Алар үйдүн ичинде. Ит дарактын астында.",
     "Menin eki myshygym bar. Alar üydün ichinde. It daraktyn astynda. — I have two cats. They are inside the house. The dog is under the tree."
    ]
   ],
   "qs": [
    {
     "q": "What is next to the village?",
     "a": [
      "The sea",
      "sea"
     ]
    },
    {
     "q": "What is there in the sea?",
     "a": [
      "Islands",
      "islands"
     ]
    },
    {
     "q": "Who is in the library?",
     "a": [
      "Students",
      "pupils",
      "school students"
     ]
    },
    {
     "q": "Where is the dog?",
     "a": [
      "Under the tree",
      "under a tree"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Сага or сизге: informal and polite questions at the table and at school",
  "goal": "Ask one person about food, health and school, choosing the informal or the polite form.",
  "can": [
   "Ask what someone likes with сага (informal) or сизге (polite)",
   "Use past endings -дүң (informal) and -дүңүз (polite): үйрөндүң / үйрөндүңүз",
   "Switch register when you turn from a child to an adult guest"
  ],
  "words": [
   [
    "сага",
    "to you (informal, one person)",
    "pron",
    "saga"
   ],
   [
    "сизге",
    "to you (polite, one person)",
    "pron",
    "sizge"
   ],
   [
    "тамак",
    "food, meal; throat",
    "n",
    "tamak"
   ],
   [
    "ачуу",
    "spicy, bitter",
    "adj",
    "acuu"
   ],
   [
    "аллергия",
    "allergy",
    "n",
    "allergiya"
   ],
   [
    "аллергияңыз",
    "your allergy (polite)",
    "n",
    "allergiyañyz"
   ],
   [
    "мектеп",
    "school",
    "n",
    "mektep"
   ],
   [
    "үйрөндүң",
    "you learned (informal)",
    "v",
    "üyröndüñ"
   ],
   [
    "үйрөндүңүз",
    "you learned (polite)",
    "v",
    "üyröndüñüz"
   ],
   [
    "суроо",
    "question",
    "n",
    "suroo"
   ],
   [
    "жооп",
    "answer",
    "n",
    "joop"
   ],
   [
    "түшүндүрө албайм",
    "I can’t explain",
    "phrase",
    "tüshündürö albaym"
   ]
  ],
  "grammar": {
   "title": "Informal and polite forms: сага / сизге, -дүң / -дүңүз, -ң / -ңыз",
   "summary": "Everything that points to “you” changes together: Бүгүн мектепте эмнени үйрөндүң? (to a child) and Бүгүн мектепте эмнени үйрөндүңүз? (to an adult you respect).",
   "body": [
    "“To you” is **сага** for a friend or child and **сизге** for a stranger, a teacher or an older person. Compare **Сага** эрежени түшүндүрө албайм. and **Сизге** эрежени түшүндүрө албайм.",
    "With жагат (to like) the person is in this same form: **Сага** ачуу тамактар жагабы? To be polite, change only сага: **Сизге** ачуу тамактар жагабы?",
    "In the past the informal ending is short and the polite one is longer: **үйрөндүң** (you learned, informal), **үйрөндүңүз** (you learned, polite).",
    "Nouns that belong to “you” do the same: -ң is informal, as in **үйүң** in Сенин үйүң барбы?, and -ңыз is polite, as in **аллергияңыз** in Дарыга аллергияңыз барбы? Keep one register for one person from start to finish."
   ],
   "ex": [
    [
     "Сага ачуу тамактар жагабы?",
     "Saga achuu tamaktar jagaby? — Do you like spicy food?"
    ],
    [
     "Дарыга аллергияңыз барбы?",
     "Daryga allergiyañyz barby? — Are you allergic to any medicine?"
    ],
    [
     "Бүгүн мектепте эмнени үйрөндүң?",
     "Bügün mektepte emneni üyröndüñ? — What did you learn at school today?"
    ],
    [
     "Бүгүн мектепте эмнени үйрөндүңүз?",
     "Bügün mektepte emneni üyröndüñüz? — What did you learn at school today?"
    ],
    [
     "Сага эрежени түшүндүрө албайм.",
     "Saga erejeni tüshündürö albaym. — I can't explain the rule to you."
    ],
    [
     "Сизге эрежени түшүндүрө албайм.",
     "Sizge erejeni tüshündürö albaym. — I can't explain the rule to you."
    ]
   ],
   "drills": [
    [
     "Ask a friend: Do you like spicy food?",
     [
      "Сага ачуу тамактар жагабы?"
     ]
    ],
    [
     "Ask a guest politely: Do you like spicy food?",
     [
      "Сизге ачуу тамактар жагабы?"
     ]
    ],
    [
     "Ask politely: Are you allergic to any medicine?",
     [
      "Дарыга аллергияңыз барбы?"
     ]
    ],
    [
     "Ask a child: What did you learn at school today?",
     [
      "Бүгүн мектепте эмнени үйрөндүң?"
     ]
    ],
    [
     "Ask an adult politely: What did you learn at school today?",
     [
      "Бүгүн мектепте эмнени үйрөндүңүз?"
     ]
    ],
    [
     "Say politely to one person: I can’t explain the rule to you.",
     [
      "Сизге эрежени түшүндүрө албайм."
     ]
    ]
   ],
   "mistake": [
    "Сиз бүгүн мектепте эмнени үйрөндүң?",
    "Сиз бүгүн мектепте эмнени үйрөндүңүз?",
    "Сиз needs the polite ending -дүңүз; -дүң belongs with сен."
   ]
  },
  "dialogue": {
   "title": "A host and a polite guest",
   "lines": [
    [
     "A",
     "Саламатсызбы! Кириңиз, отуруңуз.",
     "Salamatsyzby! Kiriñiz, oturuñuz. — Hello! Come in, sit down."
    ],
    [
     "B",
     "Сизге ыракмат!",
     "Sizge yrakmat! — Thank you!"
    ],
    [
     "A",
     "Сизге ачуу тамактар жагабы?",
     "Sizge achuu tamaktar jagaby? — Do you like spicy food?"
    ],
    [
     "B",
     "Ооба, мага ачуу тамактар жагат.",
     "Ooba, maga achuu tamaktar jagat. — Yes, I like spicy food."
    ],
    [
     "A",
     "Дарыга аллергияңыз барбы?",
     "Daryga allergiyañyz barby? — Are you allergic to any medicine?"
    ],
    [
     "B",
     "Жок. Рахмат.",
     "Jok. Rakhmat. — No. Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Is the host using the informal or the polite form?",
     "a": [
      "Polite",
      "the polite form",
      "formal"
     ]
    },
    {
     "q": "Does the guest like spicy food?",
     "a": [
      "Yes",
      "yes, the guest does"
     ]
    },
    {
     "q": "Is the guest allergic to any medicine?",
     "a": [
      "No",
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Two messages: one informal, one polite",
   "kind": "Letter",
   "paras": [
    [
     "Салам! Бүгүн мектепте эмнени үйрөндүң? Сага ачуу тамактар жагабы? Мага жагат.",
     "Salam! Bügün mektepte emneni üyröndüñ? Saga achuu tamaktar jagaby? Maga jagat. — Hi! What did you learn at school today? Do you like spicy food? I like it."
    ],
    [
     "Саламатсызбы! Бүгүн мектепте эмнени үйрөндүңүз? Бул сурооңузга жооп бердиби?",
     "Salamatsyzby! Bügün mektepte emneni üyröndüñüz? Bul surooñuzga joop berdibi? — Hello! (polite) What did you learn at school today? Did that answer your question?"
    ],
    [
     "Сизге эрежени түшүндүрө албайм. Мага сөздүк керек. Сизге ыракмат!",
     "Sizge erejeni tüshündürö albaym. Maga sözdük kerek. Sizge yrakmat! — I can't explain the rule to you. I need a dictionary. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Is the first message to a friend or to someone treated politely?",
     "a": [
      "A friend",
      "friend",
      "to a friend"
     ]
    },
    {
     "q": "What food does the first writer ask about?",
     "a": [
      "Spicy food",
      "spicy"
     ]
    },
    {
     "q": "What can the second writer not explain?",
     "a": [
      "The rule",
      "a rule"
     ]
    },
    {
     "q": "What does the second writer need?",
     "a": [
      "A dictionary",
      "dictionary"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short messages, 6–8 sentences in all: one to a friend about school and food, and one polite message to an adult guest about food and allergies.",
   "sub": "Uses сага and -дүң with the friend, сизге and -ңыз with the guest, and never mixes them.",
   "use": [
    "сага",
    "сизге",
    "аллергияңыз"
   ],
   "model": [
    "Салам! Бүгүн мектепте эмнени үйрөндүң? Сага ачуу тамактар жагабы? Мага алма жагат. Саламатсызбы! Сизге ачуу тамактар жагабы? Дарыга аллергияңыз барбы? Сизге ыракмат!",
    "Each message keeps one register: сага and үйрөндүң for the friend, сизге and аллергияңыз for the guest."
   ]
  },
  "situations": [
   {
    "prompt": "You are a doctor’s assistant. Ask an adult patient you have never met whether they are allergic to any medicine.",
    "criteria": [
     "Uses the polite ending -ңыз in аллергияңыз",
     "Asks with барбы?"
    ],
    "model": [
     "Дарыга аллергияңыз барбы?",
     "Daryga allergiyañyz barby? — Are you allergic to any medicine?"
    ],
    "evidence": [
     "Дарыга аллергияңыз барбы?",
     "Daryga allergiyañyz barby? — Are you allergic to any medicine?"
    ]
   },
   {
    "prompt": "Your eight-year-old niece comes home from school. Ask her what she learned at school today.",
    "criteria": [
     "Uses the informal past ending -дүң, not -дүңүз",
     "Asks about today at school"
    ],
    "model": [
     "Бүгүн мектепте эмнени үйрөндүң?",
     "Bügün mektepte emneni üyröndüñ? — What did you learn at school today?"
    ],
    "evidence": [
     "Бүгүн мектепте эмнени үйрөндүң?",
     "Bügün mektepte emneni üyröndüñ? — What did you learn at school today?"
    ]
   },
   {
    "prompt": "At a language course for adults, an older classmate you address formally was in class while you were away. Ask what they learned at school today.",
    "criteria": [
     "Uses the polite past ending -дүңүз, not -дүң",
     "Asks about today at school"
    ],
    "model": [
     "Бүгүн мектепте эмнени үйрөндүңүз?",
     "Bügün mektepte emneni üyröndüñüz? — What did you learn at school today?"
    ],
    "evidence": [
     "Бүгүн мектепте эмнени үйрөндүңүз?",
     "Bügün mektepte emneni üyröndüñüz? — What did you learn at school today?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Айтып бериңиз: polite and informal requests for information",
  "goal": "Ask an office for information politely, give polite advice, and say the same things informally to a friend.",
  "can": [
   "Make polite requests with -ңыз: сураңыз, карап көрүңүз",
   "Soften advice with -саңыз жакшы болот: кайрылсаңыз жакшы болот",
   "Switch to the bare verb or -шуң керек with a friend: айтып бер, ойгонушуң керек"
  ],
  "words": [
   [
    "кайрылуу",
    "to turn to, to contact",
    "v",
    "kayryluu"
   ],
   [
    "кайрылыңыз",
    "contact, apply to (polite)",
    "v",
    "kayrylyñyz"
   ],
   [
    "сураңыз",
    "ask (polite)",
    "v",
    "surañyz"
   ],
   [
    "карап көрүңүз",
    "take a look (polite)",
    "phrase",
    "karap körüñüz"
   ],
   [
    "айтып берүү",
    "to tell (for someone)",
    "v",
    "aytyp berüü"
   ],
   [
    "талаптар",
    "requirements",
    "n",
    "talaptar"
   ],
   [
    "мекеме",
    "institution, office",
    "n",
    "mekeme"
   ],
   [
    "бөлүм",
    "department",
    "n",
    "bölüm"
   ],
   [
    "агент",
    "agent",
    "n",
    "agent"
   ],
   [
    "сапар",
    "trip, journey",
    "n",
    "sapar"
   ],
   [
    "саякат",
    "travel, trip",
    "n",
    "sayakat"
   ],
   [
    "билет",
    "ticket",
    "n",
    "bilet"
   ],
   [
    "буйрутма",
    "order, booking",
    "n",
    "buyrutma"
   ],
   [
    "окуя",
    "story, event",
    "n",
    "okuya"
   ],
   [
    "виза",
    "visa",
    "n",
    "viza"
   ]
  ],
  "grammar": {
   "title": "Polite and informal requests: -ңыз, -саңыз жакшы болот, айтып бер",
   "summary": "Polite requests take -ңыз and softer advice uses -саңыз жакшы болот: … агентке кайрылсаңыз жакшы болот. (it can be better to contact an agent …)",
   "body": [
    "A polite request adds **-ңыз / -ңиз / -ңуз / -ңүз** to the verb: **сураңыз** (ask) in Талаптарды мекемеден … сураңыз., **кайрылыңыз** (contact) in … уюмуна кайрылыңыз.",
    "A second verb can change the tone. **-п көр-** means “try and do”: **карап көрүңүз** (take a look) in Агенттин вебсайтта … карап көрүңүз. **-п бер-** means “do it for someone”: **айтып беришет** (they will tell you) in … сизге окуяны айтып беришет.",
    "Gentle advice is a condition plus “it will be good”: **кайрылсаңыз жакшы болот**, literally “if you contact, it will be good”. The -ңыз inside the condition keeps it polite.",
    "With a friend, drop -ңиз: the bare verb is the informal request, so айтып бериңиз becomes **айтып бер**. Firm advice to a friend takes -шуң керек: Эртең менен эрте **ойгонушуң керек**."
   ],
   "ex": [
    [
     "Талаптарды мекемеден, ошондой эле окугуңуз келген өлкөнүн иммиграциялык бөлүмүнөн сураңыз.",
     "Talaptardy mekemeden, oshondoy ele okuguñuz kelgen ölkönün immigratsiyalyk bölümünön surañyz. — Check with the institution, as well as the immigration department for the country you wish to study in for detailed requirements."
    ],
    [
     "Агенттин вебсайтта же дүкөн витринасында кандай саякаттарды жарнамалап жатканын карап көрүңүз.",
     "Agenttin vebsaytta je dükön vitrinasynda kanday sayakattardy jarnamalap jatkanyn karap körüñüz. — Take a look at what trips the agent is promoting, whether on a website or in a shop window."
    ],
    [
     "Окшош сапарларды бат-бат буйрутма берген агентке кайрылсаңыз жакшы болот.",
     "Okshosh saparlardy bat-bat buyrutma bergen agentke kayrylsañyz jakshy bolot. — It can be better to use an agent who frequently books similar trips to yours."
    ],
    [
     "Айрым балдар бир нече пенни төлөсөңүз, сизге окуяны айтып беришет.",
     "Ayrym baldar bir neche penni tölösöñüz, sizge okuyany aytyp berishet. — For a few pennies some children will tell you the story."
    ],
    [
     "Эртең менен эрте ойгонушуң керек.",
     "Erteñ menen erte oygonushuñ kerek. — You have to wake up early tomorrow morning."
    ]
   ],
   "drills": [
    [
     "Say politely: take a look (карап + көр-)",
     [
      "карап көрүңүз"
     ]
    ],
    [
     "Say politely: it would be good to contact the agent (агентке + кайрыл-)",
     [
      "агентке кайрылсаңыз жакшы болот"
     ]
    ],
    [
     "Say politely to a clerk: Please tell me. (мага + айтып бер-)",
     [
      "Мага айтып бериңиз.",
      "Сураныч, мага айтып бериңиз."
     ]
    ],
    [
     "Say the same to a friend: Tell me. (мага + айтып бер-)",
     [
      "Мага айтып бер."
     ]
    ],
    [
     "Say to a friend: You have to wake up early tomorrow morning.",
     [
      "Эртең менен эрте ойгонушуң керек."
     ]
    ]
   ],
   "mistake": [
    "Сиз мага айтып бер.",
    "Сиз мага айтып бериңиз.",
    "The bare verb is informal. With сиз the request needs -ңиз."
   ]
  },
  "dialogue": {
   "title": "Агенттин кеңсесинде",
   "lines": [
    [
     "A",
     "Саламатсызбы! Мага жардам керек.",
     "Salamatsyzby! Maga jardam kerek. — Hello! I need help."
    ],
    [
     "B",
     "Саламатсызбы! Отуруңуз. Кайда барасыз?",
     "Salamatsyzby! Oturuñuz. Kayda barasyz? — Hello! Sit down. Where are you going?"
    ],
    [
     "A",
     "Германияга. Мага айтып бериңиз: билетти кайдан сатып алсам болот?",
     "Germaniyaga. Maga aytyp beriñiz: biletti kaydan satyp alsam bolot? — To Germany. Please tell me: where can I buy the ticket?"
    ],
    [
     "B",
     "Билетти бул жерден сатып алсаңыз болот.",
     "Biletti bul jerden satyp alsañyz bolot. — You can buy the ticket here."
    ],
    [
     "A",
     "Виза керекпи?",
     "Viza kerekpi? — Is a visa needed?"
    ],
    [
     "B",
     "Талаптарды мекемеден, ошондой эле окугуңуз келген өлкөнүн иммиграциялык бөлүмүнөн сураңыз.",
     "Talaptardy mekemeden, oshondoy ele okuguñuz kelgen ölkönün immigratsiyalyk bölümünön surañyz. — Check with the institution, as well as the immigration department for the country you wish to study in for detailed requirements."
    ],
    [
     "A",
     "Чоң рахмат!",
     "Choñ rakhmat! — Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Where is the traveller going?",
     "a": [
      "Germany",
      "to Germany"
     ]
    },
    {
     "q": "Where can the ticket be bought?",
     "a": [
      "Here",
      "at the agent’s office",
      "at the office"
     ]
    },
    {
     "q": "Who should the traveller ask about the requirements?",
     "a": [
      "The institution and the immigration department",
      "the immigration department",
      "the institution"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are helping people plan a study trip abroad. Write a polite message to an older colleague with advice, then add a short informal note to a friend who is going too. Write 80–100 words in all.",
   "sub": "Uses at least three polite requests or pieces of advice (-ңыз, -саңыз жакшы болот) and switches to informal forms for the friend.",
   "use": [
    "сураңыз",
    "карап көрүңүз"
   ],
   "model": [
    "Саламатсызбы! Талаптарды мекемеден, ошондой эле окугуңуз келген өлкөнүн иммиграциялык бөлүмүнөн сураңыз. Агенттин вебсайтта же дүкөн витринасында кандай саякаттарды жарнамалап жатканын карап көрүңүз. Окшош сапарларды бат-бат буйрутма берген агентке кайрылсаңыз жакшы болот. Бул альянста тез-тез учкан аба каттамыңызды кылдаттык менен тандашыңыз керек. Саякаттагандан кийин паспортуңуз 6 айга чейин жарактуу болушу керек. Калуу мөөнөтүңүздү далилдөө үчүн эки тарапка тең билетиңиз болушу керек. Сизге ыракмат! Салам! Германияга качан барасың? Мага айтып бер. Эртең менен эрте ойгонушуң керек. Мен билет сатып алам. Сенде виза барбы? Мага да виза керек.",
    "The message to the colleague stays polite (сураңыз, карап көрүңүз, кайрылсаңыз жакшы болот); the note to the friend switches to ойгонушуң керек and айтып бер."
   ]
  },
  "situations": [
   {
    "prompt": "At a travel fair, a visitor you do not know asks how to choose a trip. Politely invite them to look at which trips the agent is advertising.",
    "criteria": [
     "Uses the polite request карап көрүңүз",
     "Does not use the bare verb көр"
    ],
    "model": [
     "Агенттин вебсайтта же дүкөн витринасында кандай саякаттарды жарнамалап жатканын карап көрүңүз.",
     "Agenttin vebsaytta je dükön vitrinasynda kanday sayakattardy jarnamalap jatkanyn karap körüñüz. — Take a look at what trips the agent is promoting, whether on a website or in a shop window."
    ],
    "evidence": [
     "Агенттин вебсайтта же дүкөн витринасында кандай саякаттарды жарнамалап жатканын карап көрүңүз.",
     "Agenttin vebsaytta je dükön vitrinasynda kanday sayakattardy jarnamalap jatkanyn karap körüñüz. — Take a look at what trips the agent is promoting, whether on a website or in a shop window."
    ]
   },
   {
    "prompt": "You and a close friend leave on an early bus. Tell your friend they have to wake up early tomorrow morning.",
    "criteria": [
     "Uses the informal ending -шуң керек",
     "Says when: эртең менен эрте"
    ],
    "model": [
     "Эртең менен эрте ойгонушуң керек.",
     "Erteñ menen erte oygonushuñ kerek. — You have to wake up early tomorrow morning."
    ],
    "evidence": [
     "Эртең менен эрте ойгонушуң керек.",
     "Erteñ menen erte oygonushuñ kerek. — You have to wake up early tomorrow morning."
    ]
   },
   {
    "prompt": "An older neighbour wants to book a trip and asks for your opinion. Give gentle, polite advice: it would be good to contact an agent who often books similar trips.",
    "criteria": [
     "Uses -саңыз жакшы болот",
     "Keeps the polite -ңыз inside the condition"
    ],
    "model": [
     "Окшош сапарларды бат-бат буйрутма берген агентке кайрылсаңыз жакшы болот.",
     "Okshosh saparlardy bat-bat buyrutma bergen agentke kayrylsañyz jakshy bolot. — It can be better to use an agent who frequently books similar trips to yours."
    ],
    "evidence": [
     "Окшош сапарларды бат-бат буйрутма берген агентке кайрылсаңыз жакшы болот.",
     "Okshosh saparlardy bat-bat buyrutma bergen agentke kayrylsañyz jakshy bolot. — It can be better to use an agent who frequently books similar trips to yours."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Көрө алмаксыз: what would have happened",
  "goal": "Talk about unreal situations and their imagined results.",
  "can": [
   "Set up an unreal condition with -ганда: жеңилип калганда",
   "Give the imagined result with -мак / -мок: басып алмак, болмок",
   "Say what would not have been possible: бере алмак эмес"
  ],
  "words": [
   [
    "союздаштар",
    "allies",
    "n",
    "soyuzdashtar"
   ],
   [
    "жеңилүү",
    "to be defeated; defeat",
    "v",
    "jeŋilüü"
   ],
   [
    "басып алуу",
    "to occupy, to conquer",
    "v",
    "basıp aluu"
   ],
   [
    "жээк",
    "shore, coast",
    "n",
    "jeek"
   ],
   [
    "таш",
    "stone",
    "n",
    "taş"
   ],
   [
    "айнек",
    "glass",
    "n",
    "aynek"
   ],
   [
    "дубал",
    "wall",
    "n",
    "dubal"
   ],
   [
    "чабуул",
    "attack",
    "n",
    "cabuul"
   ],
   [
    "туруштук берүү",
    "to withstand, to resist",
    "v",
    "turushtuk berüü"
   ],
   [
    "чечкиндүү",
    "determined, decisive",
    "adj",
    "chechkindüü"
   ],
   [
    "салмак",
    "weight",
    "n",
    "salmak"
   ],
   [
    "тартылуу күчү",
    "gravity",
    "n",
    "tartyluu küchü"
   ],
   [
    "баарлашуу",
    "to converse; conversation",
    "v",
    "baarlashuu"
   ],
   [
    "көмөкчү",
    "auxiliary, helping",
    "adj",
    "kömökchü"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions: -ганда … -мак",
   "summary": "The condition takes -ганда and the imagined result takes -мак: Эгер союздаштар жеңилип калганда, Европа менен Британияны Германия басып алмак.",
   "body": [
    "With real conditions you use -са. For something that did not happen, these sentences use **-ган + -да** in the condition and **-мак / -мок** in the result: жеңилип **калганда** … басып **алмак** (had they failed … would have conquered).",
    "“You” can be marked in both halves. The polite person ending goes inside the condition, **турганыңызда** (if you were standing), and after -мак in the result, **көрө алмаксыз** (you would be able to see).",
    "The negative adds **эмес** after -мак: туруштук бере **алмак эмес** (would not have been able to withstand).",
    "The condition can also be **болбосо** (if not for): **Алар болбосо** адамдар баарлашууда **кыйналмак**. (without them people would have difficulty). In Жерде салмагы 200 фунт (90 кг) болгон адам Иодо … салмакта **болмок**, the imagined place, Io, is the condition."
   ],
   "ex": [
    [
     "Эгер союздаштар жеңилип калганда, Европа менен Британияны Германия басып алмак.",
     "Eger soyuzdashtar jeñilip kalganda, Evropa menen Britaniyany Germaniya basyp almak. — Had the Allies failed, Germany probably would have been able to conquer Britain as it had the rest of Europe."
    ],
    [
     "Эгер жээкте турганыңызда, анын түбүндөгү таштарды же шагылда көрө алмаксыз.",
     "Eger jeekte turganyñyzda, anyn tübündögü tashtardy je shagylda körö almaksyz. — So if you were standing by the shoreline, you would be able to see down to whatever pebbles or gunk that was on the bottom."
    ],
    [
     "Анын чоң айнек терезелери жана жука дубалдары чечкиндүү чабуулга көпкө туруштук бере алмак эмес.",
     "Anyn choñ aynek terezeleri jana juka dubaldary chechkindüü chabuulga köpkö turushtuk bere almak emes. — Its large glazed windows and thin walls would not have been able to resist a determined attack for long."
    ],
    [
     "Көмөкчү тилдер — адамдардын бири-бири менен баарлашуусун жеңилдетүү максатында түзүлгөн тилдер. Алар болбосо адамдар баарлашууда кыйналмак.",
     "Kömökchü tilder – adamdardyn biri-biri menen baarlashuusun jeñildetüü maksatynda tüzülgön tilder. Alar bolboso adamdar baarlashuuda kyynalmak. — Auxiliary languages are artificial or constructed languages created with the intent of facilitating communication between peoples who would otherwise have diffi"
    ],
    [
     "Жерде салмагы 200 фунт (90 кг) болгон адам Иодо болжол менен 36 фунт (16 кг) салмакта болмок. Мындайча айтканда, тартылуу күчү салмагыңызды азайтат.",
     "Jerde salmagy 200 funt (90 kg) bolgon adam Iodo boljol menen 36 funt (16 kg) salmakta bolmok. Myndaycha aytkanda, tartyluu küchü salmagyñyzdy azaytat. — A person who weighs 200 pounds (90kg) on Earth would weigh about 36 pounds (16kg) on Io. So the gravity, of course, pulls less on you."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz (polite you): you would be able to see (көр- + ал-)",
     [
      "көрө алмаксыз"
     ]
    ],
    [
     "Say in Kyrgyz: if the allies had been defeated (эгер союздаштар + жеңилип кал-)",
     [
      "эгер союздаштар жеңилип калганда"
     ]
    ],
    [
     "Say in Kyrgyz: would not have been able to withstand (туруштук бер- + ал-)",
     [
      "туруштук бере алмак эмес"
     ]
    ],
    [
     "Say in Kyrgyz (polite you): if you were standing on the shore (эгер жээкте + тур-)",
     [
      "эгер жээкте турганыңызда"
     ]
    ],
    [
     "Complete with “would be”: Жерде салмагы 90 кг болгон адам Иодо 16 кг салмакта ___.",
     [
      "болмок"
     ]
    ]
   ],
   "mistake": [
    "Эгер жээкте турганыңызда, таштарды көрө аласыз.",
    "Эгер жээкте турганыңызда, таштарды көрө алмаксыз.",
    "аласыз states a real ability; an unreal condition needs -мак in the result."
   ]
  },
  "dialogue": {
   "title": "Башка дүйнөдө",
   "lines": [
    [
     "A",
     "Жерде салмагыңыз канча?",
     "Jerde salmagyñyz kancha? — What is your weight on Earth?"
    ],
    [
     "B",
     "90 кг. Эмне үчүн?",
     "90 kg. Emne üchün? — 90 kg. Why?"
    ],
    [
     "A",
     "Жерде салмагы 200 фунт (90 кг) болгон адам Иодо болжол менен 36 фунт (16 кг) салмакта болмок. Мындайча айтканда, тартылуу күчү салмагыңызды азайтат.",
     "Jerde salmagy 200 funt (90 kg) bolgon adam Iodo boljol menen 36 funt (16 kg) salmakta bolmok. Myndaycha aytkanda, tartyluu küchü salmagyñyzdy azaytat. — A person who weighs 200 pounds (90kg) on Earth would weigh about 36 pounds (16kg) on Io. So the gravity, of course, pulls less on you."
    ],
    [
     "B",
     "16 кг? Эмне үчүн мынчалык аз?",
     "16 kg? Emne üchün mynchalyk az? — 16 kg? Why so little?"
    ],
    [
     "A",
     "Анткени тартылуу күчү аз.",
     "Antkeni tartyluu küchü az. — Because gravity is weak."
    ],
    [
     "B",
     "Ал жерде деңиз барбы?",
     "Al jerde deñiz barby? — Is there a sea there?"
    ],
    [
     "A",
     "Жок.",
     "Jok. — No."
    ]
   ],
   "qs": [
    {
     "q": "How much does speaker B weigh on Earth?",
     "a": [
      "90 kg",
      "90",
      "ninety kilos"
     ]
    },
    {
     "q": "How much would someone of that weight weigh on Io?",
     "a": [
      "16 kg",
      "16",
      "about 16 kg"
     ]
    },
    {
     "q": "Why would it be so little?",
     "a": [
      "Gravity is weak there",
      "less gravity",
      "gravity",
      "weak gravity"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Жерде даярдалат: describing how things are made",
  "goal": "Explain a process step by step, saying what is done and how.",
  "can": [
   "Describe a process with the passive: даярдалат",
   "Link steps with -п: чайкап, кысып",
   "Say by what means with -уу менен: тартуу менен"
  ],
  "words": [
   [
    "кургак",
    "dry",
    "adj",
    "kurgak"
   ],
   [
    "нымдуу",
    "damp, wet",
    "adj",
    "nımduu"
   ],
   [
    "таза",
    "clean",
    "adj",
    "taza"
   ],
   [
    "порошок",
    "powder",
    "n",
    "poroşok"
   ],
   [
    "чуңкур",
    "pit, hole in the ground",
    "n",
    "chuñkur"
   ],
   [
    "даярдалат",
    "is prepared, is cooked",
    "v",
    "dayardalat"
   ],
   [
    "кайнатуу",
    "to boil",
    "v",
    "kaynatuu"
   ],
   [
    "ичке",
    "thin, fine",
    "adj",
    "icke"
   ],
   [
    "балка",
    "hammer",
    "n",
    "balka"
   ],
   [
    "алтын",
    "gold",
    "n",
    "altın"
   ],
   [
    "форма",
    "shape, form",
    "n",
    "forma"
   ],
   [
    "майда",
    "tiny, fine",
    "adj",
    "mayda"
   ],
   [
    "татымалдар",
    "spices",
    "n",
    "tatymaldar"
   ],
   [
    "жашылча",
    "vegetable",
    "n",
    "jaşılca"
   ]
  ],
  "grammar": {
   "title": "Processes: -лат, -п and -уу менен",
   "summary": "A process needs no named doer: Ханги тамагы жерде казылган ысык чуңкурда даярдалат. (A hangi meal is cooked in a hot pit in the ground.)",
   "body": [
    "When the method matters and the person does not, use the passive: **даярдалат** (is cooked) in Ханги тамагы жерде казылган ысык чуңкурда даярдалат., **кайнатылса** (if it is boiled) in … суу бир мүнөт гана кайнатылса.",
    "Join steps with **-п** (after a consonant -ып / -ип / -уп / -үп); only the last verb carries the full ending: Эки кургак порошокту **чайкап**, андан кийин … **кысып** тоголоктоңуз.",
    "“By doing something” is the -уу form with **менен**: **тартуу менен** (by pulling) in Аны тартуу менен ичке зымга айлантып ….",
    "“It can be done” is the -уу form in the dative with **болот**: **жасоого болот** in Алтындан ар кандай форманы … жасоого болот. “It must be done” is -уу **керек**: аны бир нече мүнөт **кайнатуу керек**."
   ],
   "ex": [
    [
     "Ханги тамагы жерде казылган ысык чуңкурда даярдалат.",
     "Khangi tamagy jerde kazylgan ysyk chuñkurda dayardalat. — A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "Эки кургак порошокту чайкап, андан кийин нымдуу жана таза колдоруңуз менен кысып тоголоктоңуз.",
     "Eki kurgak poroshoktu chaykap, andan kiyin nymduu jana taza koldoruñuz menen kysyp togoloktoñuz. — Swirl the two dry powders together and then, with clean wet hands, squeeze them into a ball."
    ],
    [
     "Айрым аймактарда суу бир мүнөт гана кайнатылса, башка аймактарда аны бир нече мүнөт кайнатуу керек.",
     "Ayrym aymaktarda suu bir münöt gana kaynatylsa, bashka aymaktarda any bir neche münöt kaynatuu kerek. — In some areas boiling water for a minute is enough, in others several minutes are needed."
    ],
    [
     "Аны тартуу менен ичке зымга айлантып, аны бурап же өрүп коюуга болот. Балка менен чаап же түрүп койсо болот.",
     "Any tartuu menen ichke zymga aylantyp, any burap je örüp koyuuga bolot. Balka menen chaap je türüp koyso bolot. — It can be pulled into thin wire, which can be twisted and plaited. It can be hammered or rolled into sheets."
    ],
    [
     "Алтындан ар кандай форманы, ошондой эле өтө майда формаларды да жасоого болот.",
     "Altyndan ar kanday formany, oshondoy ele ötö mayda formalardy da jasoogo bolot. — Gold may be worked into all sorts of shapes. It can be rolled into tiny shapes."
    ]
   ],
   "drills": [
    [
     "Complete with “is cooked”: Ханги тамагы жерде казылган ысык чуңкурда ___.",
     [
      "даярдалат"
     ]
    ],
    [
     "Say in Kyrgyz: by pulling (тарт-)",
     [
      "тартуу менен"
     ]
    ],
    [
     "Say in Kyrgyz: It must be boiled for several minutes. (аны бир нече мүнөт + кайнатуу)",
     [
      "Аны бир нече мүнөт кайнатуу керек."
     ]
    ],
    [
     "Say in Kyrgyz: can be made (жасоо + болот)",
     [
      "жасоого болот"
     ]
    ],
    [
     "Say in Kyrgyz: A Hangi Meal is cooked in a hot pit in the ground.",
     [
      "Ханги тамагы жерде казылган ысык чуңкурда даярдалат."
     ]
    ]
   ],
   "mistake": [
    "Аны бир нече мүнөт кайнатууга керек.",
    "Аны бир нече мүнөт кайнатуу керек.",
    "Керек follows the plain -уу form; the dative -га goes with болот."
   ]
  },
  "dialogue": {
   "title": "Ханги деген эмне?",
   "lines": [
    [
     "A",
     "Ханги деген эмне?",
     "Khangi degen emne? — What is a hangi?"
    ],
    [
     "B",
     "Бул тамак.",
     "Bul tamak. — It is a meal."
    ],
    [
     "A",
     "Ал кантип даярдалат?",
     "Al kantip dayardalat? — How is it cooked?"
    ],
    [
     "B",
     "Ханги тамагы жерде казылган ысык чуңкурда даярдалат.",
     "Khangi tamagy jerde kazylgan ysyk chuñkurda dayardalat. — A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "A",
     "Карри деген эмне?",
     "Karri degen emne? — What is curry?"
    ],
    [
     "B",
     "Карри — эт же жашылча кошулуп, чөп-чар жана татымалдарга негизделген тамак.",
     "Karri – et je jashylcha koshulup, chöp-char jana tatymaldarga negizdelgen tamak. — A curry is a dish based on herbs and spices, together with either meat or vegetables."
    ],
    [
     "A",
     "Рахмат.",
     "Rakhmat. — Thanks."
    ]
   ],
   "qs": [
    {
     "q": "Where is a hangi cooked?",
     "a": [
      "In a hot pit in the ground",
      "in a pit",
      "in the ground"
     ]
    },
    {
     "q": "What is curry based on?",
     "a": [
      "Herbs and spices",
      "spices and herbs"
     ]
    },
    {
     "q": "What goes into a curry with the spices?",
     "a": [
      "Meat or vegetables",
      "meat",
      "vegetables"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Калем чыкканда: verbs as nouns",
  "goal": "Turn actions and whole facts into nouns, so that you can comment on them.",
  "can": [
   "Use the -уу form as a noun: менин кыялым … үйрөнүү",
   "Put case endings on an action: айтуудан коркот",
   "Comment on a fact with -ганы: калганы өкүнүчтүү"
  ],
  "words": [
   [
    "кыял",
    "dream",
    "n",
    "kıyal"
   ],
   [
    "чындык",
    "truth",
    "n",
    "cındık"
   ],
   [
    "айтуу",
    "to say, to tell; saying",
    "v",
    "aytuu"
   ],
   [
    "өкүнүчтүү",
    "regrettable, a pity",
    "adj",
    "ökünüchtüü"
   ],
   [
    "карыздар",
    "indebted, owing",
    "adj",
    "karyzdar"
   ],
   [
    "жактырбайм",
    "I do not like",
    "v",
    "jaktyrbaym"
   ],
   [
    "жазуу",
    "to write; writing",
    "v",
    "jazuu"
   ],
   [
    "ыкма",
    "method, way",
    "n",
    "ıkma"
   ],
   [
    "учтагыч",
    "pencil sharpener",
    "n",
    "uchtagych"
   ],
   [
    "экран",
    "screen",
    "n",
    "ekran"
   ],
   [
    "пайда болуу",
    "to appear, to come into being",
    "v",
    "payda boluu"
   ],
   [
    "молекула",
    "molecule",
    "n",
    "molekula"
   ],
   [
    "ийне",
    "needle",
    "n",
    "iyne"
   ],
   [
    "шарт түзүү",
    "to create the conditions for",
    "phrase",
    "shart tüzüü"
   ],
   [
    "ниет",
    "intention",
    "n",
    "niyet"
   ]
  ],
  "grammar": {
   "title": "Actions and facts as nouns: -уу, -ганы, -ушу",
   "summary": "An action or a fact can be the subject or object of another verb: Том чындыкты айтуудан коркот. (Tom is afraid to tell the truth.)",
   "body": [
    "The **-уу / -үү / -оо / -өө** form names the action itself: Менин кыялым Парижде французча **үйрөнүү**. It takes case endings like any noun: **айтуудан** (of telling) in Том чындыкты айтуудан коркот.",
    "**-ган** with an object ending also names an action, here with verbs of liking: Мен китеп **окуганды** жакшы көрөм. and Досторума карыздар **болгонду** жактырбайм.",
    "**-ганы** (with “its”) turns a whole fact into the subject, so you can judge it: калем аз колдонулуп **калганы өкүнүчтүү** (it is a pity that the pencil has come to be used little).",
    "**-ышы / -иши / -ушу / -үшү** names an action belonging to someone or something: ийненин калкып **турушуна** шарт түзөт (creates the conditions for the needle’s floating). The doer, ийне, takes the “of” ending."
   ],
   "ex": [
    [
     "Менин кыялым Парижде французча үйрөнүү.",
     "Menin kyyalym Parijde frantsuzcha üyrönüü. — My dream is to study French in Paris."
    ],
    [
     "Том чындыкты айтуудан коркот.",
     "Tom chyndykty aytuudan korkot. — Tom is afraid to tell the truth."
    ],
    [
     "Досторума карыздар болгонду жактырбайм.",
     "Dostoruma karyzdar bolgondu jaktyrbaym. — I don't like owing money to my friends."
    ],
    [
     "Жазуунун жаңы ыкмалары чыгып, калем аз колдонулуп калганы өкүнүчтүү.",
     "Jazuunun jañy ykmalary chygyp, kalem az koldonulup kalgany ökünüchtüü. — Sadly, as newer methods of writing have emerged, the pencil has been relegated to lesser status and uses."
    ],
    [
     "Суунун молекулалары көзгө көрүнгүс пленка түзүп, анын бетинде ийненин калкып турушуна шарт түзөт.",
     "Suunun molekulalary közgö körüngüs plenka tüzüp, anyn betinde iynenin kalkyp turushuna shart tüzöt. — The water molecules make an invisible skin on the water’s surface that allows things like the needle to float on top of the water."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: My dream is to study French in Paris.",
     [
      "Менин кыялым Парижде французча үйрөнүү."
     ]
    ],
    [
     "Say in Kyrgyz: Tom is afraid to tell the truth.",
     [
      "Том чындыкты айтуудан коркот."
     ]
    ],
    [
     "Say in Kyrgyz: I like to read books.",
     [
      "Мен китеп окуганды жакшы көрөм."
     ]
    ],
    [
     "Say in Kyrgyz: I don't like owing money to my friends.",
     [
      "Досторума карыздар болгонду жактырбайм."
     ]
    ],
    [
     "Complete with “it is a pity that it has come to be”: калем аз колдонулуп ___.",
     [
      "калганы өкүнүчтүү"
     ]
    ]
   ],
   "mistake": [
    "Том чындыкты айтууну коркот.",
    "Том чындыкты айтуудан коркот.",
    "коркуу (to fear) takes -дан, and the action noun айтуу follows the same rule."
   ]
  },
  "dialogue": {
   "title": "Калем менен кат",
   "lines": [
    [
     "A",
     "Апама кат жазып отурам.",
     "Apama kat jazyp oturam. — I am writing a letter to my mom."
    ],
    [
     "B",
     "Калем менен?",
     "Kalem menen? — With a pencil?"
    ],
    [
     "A",
     "Ооба. Мага калем жагат.",
     "Ooba. Maga kalem jagat. — Yes. I like pencils."
    ],
    [
     "B",
     "Эми адамдар учтагычка жакындабастан, компьютерлердин экранынан билдирүү жазышат.",
     "Emi adamdar uchtagychka jakyndabastan, kompyuterlerdin ekranynan bildirüü jazyshat. — People now write messages on computer screens, never having to come close to a sharpener."
    ],
    [
     "A",
     "Жазуунун жаңы ыкмалары чыгып, калем аз колдонулуп калганы өкүнүчтүү.",
     "Jazuunun jañy ykmalary chygyp, kalem az koldonulup kalgany ökünüchtüü. — Sadly, as newer methods of writing have emerged, the pencil has been relegated to lesser status and uses."
    ],
    [
     "B",
     "Жаңыраак нерсе пайда болгондо, баскычтоптун эмне болору белгисиз.",
     "Jañyraak nerse payda bolgondo, baskychtoptun emne boloru belgisiz. — One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "A",
     "Туура.",
     "Tuura. — True."
    ]
   ],
   "qs": [
    {
     "q": "Who is speaker A writing to?",
     "a": [
      "Their mother",
      "mother",
      "her mother",
      "his mother",
      "mum",
      "mom"
     ]
    },
    {
     "q": "Where do people write messages now, according to B?",
     "a": [
      "On computer screens",
      "computer screens",
      "on a computer"
     ]
    },
    {
     "q": "What does A think is a pity?",
     "a": [
      "That the pencil is used little now",
      "the pencil is little used",
      "pencils are used less"
     ]
    }
   ]
  },
  "text": {
   "title": "Адам башкалардын оюн окуйт",
   "kind": "Article",
   "paras": [
    [
     "Адамдар башкалардын оюн эң жакшы окуй алары шексиз. Бул башка адамдардын эмнелерди кабылдап, эмнелерге ниеттенип, ишенип, эмнелерди билип же каалап жатканын алдын ала айта аларыбызды түшүндүрөт.",
     "Adamdar bashkalardyn oyun eñ jakshy okuy alary sheksiz. Bul bashka adamdardyn emnelerdi kabyldap, emnelerge niettenip, ishenip, emnelerdi bilip je kaalap jatkanyn aldyn ala ayta alarybyzdy tüshündüröt. — Humans are by far the most talented species in reading the minds of others. That means we are able to successfully predict what other humans perceive, intend, believe, know or desire."
    ],
    [
     "Ушул жөндөмдөр менен бирге, башкалардын ниетин түшүнүү абдан маанилүү. Бул бизге мүмкүн болгон физикалык иш-аракеттердин түшүнүксүздүктөрүн чечүүгө мүмкүнчүлүк берет.",
     "Ushul jöndömdör menen birge, bashkalardyn nietin tüshünüü abdan maanilüü. Bul bizge mümkün bolgon fizikalyk ish-araketterdin tüshünüksüzdüktörün chechüügö mümkünchülük beret. — Among these abilities, understanding the intention of others is crucial. It allows us to resolve possible ambiguities of physical actions."
    ],
    [
     "Мисалы, эгер сиз кимдир бирөө унаанын айнегин талкалап жатканын көрүп калсаңыз, ал башка бирөөнүн унаасын уурдаганы жатат деп ойлошуңуз мүмкүн. Эгер ал унаасынын ачкычын жоготуп же өзүнүн унаасына кирүүгө аракет кылган болсо, ага башкача кароо керек.",
     "Misaly, eger siz kimdir biröö unaanyn aynegin talkalap jatkanyn körüp kalsañyz, al bashka biröönün unaasyn uurdagany jatat dep oyloshuñuz mümkün. Eger al unaasynyn achkychyn jogotup je özünün unaasyna kirüügö araket kylgan bolso, aga bashkacha karoo kerek. — For example, if you were to see someone breaking a car window, you would probably assume he was trying to steal a stranger’s car. He would need to be judged differently if he had lost his car keys and it was his own car that he was trying to break into."
    ]
   ],
   "qs": [
    {
     "q": "What are humans best at, according to the text?",
     "a": [
      "Reading other people’s minds",
      "reading minds",
      "understanding others"
     ]
    },
    {
     "q": "What might you think if you see someone breaking a car window?",
     "a": [
      "That he is stealing the car",
      "he is stealing a car",
      "that they want to steal it"
     ]
    },
    {
     "q": "When should we judge him differently?",
     "a": [
      "If he lost his keys",
      "if it is his own car",
      "if he lost his own car keys"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Анын үстүнө, натыйжада, ал эми: connecting an argument",
  "goal": "Guide the reader through an argument with linking words.",
  "can": [
   "Add a point with анын үстүнө and ошондой эле",
   "Contrast two sides with ал эми",
   "Give a result with натыйжада and close with кыскача айтканда"
  ],
  "words": [
   [
    "анын үстүнө",
    "moreover, on top of that",
    "phrase",
    "anyn üstünö"
   ],
   [
    "натыйжада",
    "as a result",
    "adv",
    "natyyjada"
   ],
   [
    "ал эми",
    "whereas, and (contrast)",
    "conj",
    "al emi"
   ],
   [
    "мисалы",
    "for example",
    "adv",
    "misalı"
   ],
   [
    "кыскача айтканда",
    "in short",
    "phrase",
    "kyskacha aytkanda"
   ],
   [
    "ошондой эле",
    "also, likewise",
    "phrase",
    "oshondoy ele"
   ],
   [
    "көбөйүү",
    "to multiply, to increase",
    "v",
    "köböyüü"
   ],
   [
    "климат",
    "climate",
    "n",
    "klimat"
   ],
   [
    "калк",
    "population",
    "n",
    "kalk"
   ],
   [
    "дээрлик",
    "almost",
    "adv",
    "deerlik"
   ],
   [
    "ээн",
    "uninhabited, deserted",
    "adj",
    "een"
   ],
   [
    "балык",
    "fish",
    "n",
    "balık"
   ],
   [
    "кыймылдаткыч",
    "engine, motor",
    "n",
    "kıymıldatkıc"
   ],
   [
    "сонун",
    "wonderful",
    "adj",
    "sonun"
   ],
   [
    "сейрек",
    "rare; rarely",
    "adj",
    "seyrek"
   ],
   [
    "унаа",
    "vehicle, car",
    "n",
    "unaa"
   ]
  ],
  "grammar": {
   "title": "Linking words in an argument: анын үстүнө, ал эми, натыйжада",
   "summary": "Linking words tell the reader what comes next: Түндүк жактагы чоң аймактарда калк аз, ал эми айрымдары дээрлик ээн жерлер.",
   "body": [
    "**Анын үстүнө** adds a further point: Анын үстүнө, бактериялар жылуу климатта тезирээк көбөйүп …. **Ошондой эле** adds a parallel one: Ошондой эле алардан көлөкө түшүп турат.",
    "**ал эми** sets two things side by side: … калк аз, **ал эми** айрымдары дээрлик ээн жерлер. It turns to the other side of a comparison.",
    "**Натыйжада** opens a sentence that gives the result of the one before: Натыйжада, балыктын эки түрү кырылып ….",
    "**Мисалы** brings in an example: Мисалы, кыймылдаткыч жолдорду өнүктүүгө сөзсүз алып келет десек болот. **Кыскача айтканда** sums up: Кыскача айтканда, унаа сапарга чыгуунун эң сонун жолу …."
   ],
   "ex": [
    [
     "Анын үстүнө, бактериялар жылуу климатта тезирээк көбөйүп, денеде узак убакытка тирүү калышат.",
     "Anyn üstünö, bakteriyalar jyluu klimatta tezireek köböyüp, denede uzak ubakytka tirüü kalyshat. — Also, in warmer climates bacteria both grow more quickly and survive longer outside the body."
    ],
    [
     "Түндүк жактагы чоң аймактарда калк аз, ал эми айрымдары дээрлик ээн жерлер.",
     "Tündük jaktagy choñ aymaktarda kalk az, al emi ayrymdary deerlik een jerler. — Large areas further north are quite sparsely populated and some is nearly uninhabited wilderness."
    ],
    [
     "Натыйжада, балыктын эки түрү кырылып, дүңгүл чабак сыяктуу дагы эки түрдүн жоголуп кетүү коркунучу пайда болду.",
     "Natyyjada, balyktyn eki türü kyrylyp, düñgül chabak syyaktuu dagy eki türdün jogolup ketüü korkunuchu payda boldu. — As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub."
    ],
    [
     "Мисалы, кыймылдаткыч жолдорду өнүктүүгө сөзсүз алып келет десек болот.",
     "Misaly, kyymyldatkych joldordu önüktüügö sözsüz alyp kelet desek bolot. — For example, one might say that the motor car necessarily leads to the development of roads."
    ],
    [
     "Кыскача айтканда, унаа сапарга чыгуунун эң сонун жолу, бирок \"түнөп калуунун\" сейрек ыкмасы болуп эсептелет.",
     "Kyskacha aytkanda, unaa saparga chyguunun eñ sonun jolu, birok \"tünöp kaluunun\" seyrek ykmasy bolup eseptelet. — In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ]
   ],
   "drills": [
    [
     "Which phrase opens a summary (“in short”)?",
     [
      "кыскача айтканда"
     ]
    ],
    [
     "Which word means “as a result”?",
     [
      "натыйжада"
     ]
    ],
    [
     "Which phrase adds a further point (“moreover”, literally “on top of it”)?",
     [
      "анын үстүнө"
     ]
    ],
    [
     "Complete with “whereas”: Түндүк жактагы чоң аймактарда калк аз, ___ айрымдары дээрлик ээн жерлер.",
     [
      "ал эми"
     ]
    ],
    [
     "Which word introduces an example (“for example”)?",
     [
      "мисалы"
     ]
    ]
   ],
   "mistake": [
    "Калк аз, натыйжада айрымдары дээрлик ээн жерлер.",
    "Калк аз, ал эми айрымдары дээрлик ээн жерлер.",
    "Натыйжада gives a result; two facts set side by side take ал эми."
   ]
  },
  "dialogue": {
   "title": "Унаа же поезд",
   "lines": [
    [
     "A",
     "Түндүккө унаа менен барсам болобу?",
     "Tündükkö unaa menen barsam bolobu? — Can I go to the north by car?"
    ],
    [
     "B",
     "Кыскача айтканда, унаа сапарга чыгуунун эң сонун жолу, бирок \"түнөп калуунун\" сейрек ыкмасы болуп эсептелет.",
     "Kyskacha aytkanda, unaa saparga chyguunun eñ sonun jolu, birok \"tünöp kaluunun\" seyrek ykmasy bolup eseptelet. — In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "A",
     "Бирок унаа кымбат.",
     "Birok unaa kymbat. — But a car is expensive."
    ],
    [
     "B",
     "Туура, бирок поезд бул жерде токтобойт.",
     "Tuura, birok poezd bul jerde toktoboyt. — True, but the train does not stop here."
    ],
    [
     "A",
     "Түндүк жакта эмне бар?",
     "Tündük jakta emne bar? — What is there in the north?"
    ],
    [
     "B",
     "Түндүк жактагы чоң аймактарда калк аз, ал эми айрымдары дээрлик ээн жерлер.",
     "Tündük jaktagy choñ aymaktarda kalk az, al emi ayrymdary deerlik een jerler. — Large areas further north are quite sparsely populated and some is nearly uninhabited wilderness."
    ]
   ],
   "qs": [
    {
     "q": "Which way of travelling does B recommend?",
     "a": [
      "The car",
      "by car",
      "car"
     ]
    },
    {
     "q": "Why is the train no use?",
     "a": [
      "It does not stop here",
      "the train doesn’t stop here"
     ]
    },
    {
     "q": "What are the big areas in the north like?",
     "a": [
      "Few people live there",
      "sparsely populated",
      "almost uninhabited"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Is the car a good way to travel? Write a short opinion piece of 100–130 words for a travel page. Give points on both sides, then sum up.",
   "sub": "Uses at least three linking words (анын үстүнө, ал эми, мисалы, натыйжада, кыскача айтканда) and ends with a clear conclusion.",
   "use": [
    "анын үстүнө",
    "ал эми",
    "кыскача айтканда"
   ],
   "model": [
    "Өз унааңа отуруп, алыска сапар алуу жөнөкөйлүгү менен өзүнө тартат. Өз авто унааңызды айдап жүрүп, анын ири унааларга салыштырмалуу кемчиликтерин жакшы билип калсаңыз керек. Анын үстүнө, эгер сизде чоң минивэн, жол тандабас, седан же жата турган отургучтары менен универсал унааңыз бар болсо, автокемпинг кыла аласыз. Ал эми кышында жолдор кооптуу болушу мүмкүн. Мисалы, тоңгон жана кардуу жолдордо сүрүлүү аз болгондуктан, ал жерде унааңыз асфальттагыдай жүрө албайт. Ар кайсы өлчөмдөгү чатыр жеке менчиктеги жерге же шаарга орнотулса, каалабаган көңүлдү бат өзүнө бурат. Тилекке каршы, айдоочунун жолдогу жүрүм-турумун жүз пайызга алдын ала билүү мүмкүн эместигине байланыштуу жол кыймылын изилдөө татаал маселе. Кыскача айтканда, унаа сапарга чыгуунун эң сонун жолу, бирок \"түнөп калуунун\" сейрек ыкмасы болуп эсептелет.",
    "Points for and against are each opened by a linking word, and the last sentence sums up with кыскача айтканда."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal notices and informal talk: -уу керек, -уга болбойт, -шуң керек",
  "goal": "Read and give official rules in formal register, and speak informally about plans to a friend.",
  "can": [
   "State a rule impersonally: алуу керек, берүүгө болбойт, сунушталат",
   "Address the public politely: бузбаңыз, үзбөңүз",
   "Switch to informal advice for a friend with -шуң керек"
  ],
  "words": [
   [
    "уруксат",
    "permission, permit",
    "n",
    "uruksat"
   ],
   [
    "алдын ала",
    "in advance",
    "adv",
    "aldyn ala"
   ],
   [
    "абзел",
    "advisable, best",
    "adj",
    "abzel"
   ],
   [
    "тийиштүү",
    "proper, due, relevant",
    "adj",
    "tiyishtüü"
   ],
   [
    "түнөп калуу",
    "to stay overnight",
    "phrase",
    "tünöp kaluu"
   ],
   [
    "сунушталат",
    "is recommended, is offered",
    "v",
    "sunushtalat"
   ],
   [
    "тыюу салынган",
    "is prohibited",
    "phrase",
    "tyyuu salyngan"
   ],
   [
    "өсүмдүк",
    "plant",
    "n",
    "ösümdük"
   ],
   [
    "үзбөңүз",
    "do not pick (polite)",
    "v",
    "üzböñüz"
   ],
   [
    "бузбаңыз",
    "do not damage (polite)",
    "v",
    "buzbañyz"
   ],
   [
    "түзүлүш",
    "structure, device",
    "n",
    "tüzülüsh"
   ],
   [
    "чөйрө",
    "environment, surroundings",
    "n",
    "cöyrö"
   ],
   [
    "табигый",
    "natural",
    "adj",
    "tabigyy"
   ],
   [
    "бирөө",
    "someone",
    "pron",
    "biröö"
   ],
   [
    "аралык",
    "distance",
    "n",
    "aralık"
   ],
   [
    "сактаңыз",
    "keep, observe (polite)",
    "v",
    "saktañyz"
   ]
  ],
  "grammar": {
   "title": "Formal rules and informal advice",
   "summary": "Official rules name no “you”: Уруксатты алдын ала алуу керек. (Permits must be reserved in advance.) A friend hears -шуң керек instead.",
   "body": [
    "Notices and regulations can avoid “you” altogether. **-уу керек** states a duty (Уруксатты алдын ала **алуу керек**), **-уга болбойт** a ban (билеттерди башка бирөөгө **берүүгө болбойт**), and **сунушталат** a recommendation (билетти эки-үч күн эрте сатып алуу **сунушталат**).",
    "One step closer is the polite request to each reader: **-баңыз / -бөңүз** (please do not), as in Жердин абалын … **бузбаңыз**. and … алардын бир түрүн да **үзбөңүз**.",
    "A friend gets the informal -шуң керек. Compare the notice … эрте сатып алуу **сунушталат** with the words to a friend, Эртең менен эрте **ойгонушуң керек**.",
    "Choose by audience: for a sign or regulation use the impersonal form, for visitors you do not know use -ңыз / -баңыз, and for a friend use -шуң керек. Keep one choice for one reader."
   ],
   "ex": [
    [
     "Уруксатты алдын ала алуу керек. Сиренада түнөп калуу үчүн тийиштүү уруксатыңыздын болушу абзел.",
     "Uruksatty aldyn ala aluu kerek. Sirenada tünöp kaluu üchün tiyishtüü uruksatyñyzdyn bolushu abzel. — Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Кеңири колдонулганына карабастан, мындай аракетке Disney'де тыюу салынган: билеттерди башка бирөөгө берүүгө болбойт.",
     "Keñiri koldonulganyna karabastan, mynday araketke Disney'de tyyuu salyngan: biletterdi bashka biröögö berüügö bolboyt. — While this is a very common activity, it is prohibited by Disney: the tickets are non-transferable."
    ],
    [
     "Район арасындагы автобустар көбүнчө толуп калгандыктан, билетти эки-үч күн эрте сатып алуу сунушталат.",
     "Rayon arasyndagy avtobustar köbünchö tolup kalgandyktan, biletti eki-üch kün erte satyp aluu sunushtalat. — As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ],
    [
     "Жердин абалын түзүлүштөргө граффити жазуу же тырмоо менен бузбаңыз.",
     "Jerdin abalyn tüzülüshtörgö graffiti jazuu je tyrmoo menen buzbañyz. — Do not deface the site by marking or scratching graffiti into structures."
    ],
    [
     "Өсүмдүктөр табигый чөйрөдө жакшы көрүнөт, ушул себептен улам алардын бир түрүн да үзбөңүз.",
     "Ösümdüktör tabigyy chöyrödö jakshy körünöt, ushul sebepten ulam alardyn bir türün da üzböñüz. — Plants look their best when in a natural environment, so resist the temptation to remove even \"just one\" specimen."
    ],
    [
     "Эртең менен эрте ойгонушуң керек.",
     "Erteñ menen erte oygonushuñ kerek. — You have to wake up early tomorrow morning."
    ]
   ],
   "drills": [
    [
     "Write a formal notice: Permission must be obtained in advance. (уруксатты …)",
     [
      "Уруксатты алдын ала алуу керек."
     ]
    ],
    [
     "Complete the ban with “must not be given”: билеттерди башка бирөөгө ___.",
     [
      "берүүгө болбойт"
     ]
    ],
    [
     "Which single word means “is recommended” in a notice?",
     [
      "сунушталат"
     ]
    ],
    [
     "Say politely to visitors (one word): do not damage",
     [
      "бузбаңыз"
     ]
    ],
    [
     "Say to a friend: You have to wake up early tomorrow morning.",
     [
      "Эртең менен эрте ойгонушуң керек."
     ]
    ]
   ],
   "mistake": [
    "Билеттерди башка бирөөгө берүү болбойт.",
    "Билеттерди башка бирөөгө берүүгө болбойт.",
    "In a ban with болбойт the -үү form takes the dative: берүүгө."
   ]
  },
  "dialogue": {
   "title": "Паркта",
   "lines": [
    [
     "A",
     "Саламатсызбы! Бул жерде түнөп калууга болобу?",
     "Salamatsyzby! Bul jerde tünöp kaluuga bolobu? — Hello! Is it possible to stay overnight here?"
    ],
    [
     "B",
     "Уруксатты алдын ала алуу керек. Сиренада түнөп калуу үчүн тийиштүү уруксатыңыздын болушу абзел.",
     "Uruksatty aldyn ala aluu kerek. Sirenada tünöp kaluu üchün tiyishtüü uruksatyñyzdyn bolushu abzel. — Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "A",
     "Бул жерде гүлдөр көп.",
     "Bul jerde güldör köp. — There are many flowers here."
    ],
    [
     "B",
     "Өсүмдүктөр табигый чөйрөдө жакшы көрүнөт, ушул себептен улам алардын бир түрүн да үзбөңүз.",
     "Ösümdüktör tabigyy chöyrödö jakshy körünöt, ushul sebepten ulam alardyn bir türün da üzböñüz. — Plants look their best when in a natural environment, so resist the temptation to remove even \"just one\" specimen."
    ],
    [
     "A",
     "Бул жерде жаныбарлар барбы?",
     "Bul jerde janybarlar barby? — Are there animals here?"
    ],
    [
     "B",
     "Бул жаныбарлар чоң, жапайы жана коркунучтуу, андыктан аралыкты сактаңыз.",
     "Bul janybarlar choñ, japayy jana korkunuchtuu, andyktan aralykty saktañyz. — These animals are large, wild and dangerous, so keep your distance."
    ],
    [
     "A",
     "Сизге ыракмат!",
     "Sizge yrakmat! — Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What must be obtained in advance?",
     "a": [
      "A permit",
      "permission",
      "the permit"
     ]
    },
    {
     "q": "What does the ranger ask the visitor not to do?",
     "a": [
      "Pick plants",
      "pick the flowers",
      "remove plants"
     ]
    },
    {
     "q": "Why should the visitor keep a distance?",
     "a": [
      "The animals are big, wild and dangerous",
      "the animals are dangerous",
      "wild animals"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write the rules on the official sign of a national park. State that permits must be reserved in advance and that a proper permit is needed to stay overnight at Sirena.",
    "criteria": [
     "Uses the impersonal -уу керек",
     "Does not use the informal сен or a bare command"
    ],
    "model": [
     "Уруксатты алдын ала алуу керек. Сиренада түнөп калуу үчүн тийиштүү уруксатыңыздын болушу абзел.",
     "Uruksatty aldyn ala aluu kerek. Sirenada tünöp kaluu üchün tiyishtüü uruksatyñyzdyn bolushu abzel. — Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    "evidence": [
     "Уруксатты алдын ала алуу керек. Сиренада түнөп калуу үчүн тийиштүү уруксатыңыздын болушу абзел.",
     "Uruksatty aldyn ala aluu kerek. Sirenada tünöp kaluu üchün tiyishtüü uruksatyñyzdyn bolushu abzel. — Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   },
   {
    "prompt": "You and a close friend are catching a bus that fills up early. Leave the notice’s formal wording aside and tell your friend they have to wake up early tomorrow morning.",
    "criteria": [
     "Uses the informal -шуң керек, not the impersonal notice form",
     "Says when"
    ],
    "model": [
     "Эртең менен эрте ойгонушуң керек.",
     "Erteñ menen erte oygonushuñ kerek. — You have to wake up early tomorrow morning."
    ],
    "evidence": [
     "Эртең менен эрте ойгонушуң керек.",
     "Erteñ menen erte oygonushuñ kerek. — You have to wake up early tomorrow morning."
    ]
   },
   {
    "prompt": "You are guiding visitors you do not know through a garden. Ask them politely not to pick a single plant, and say why.",
    "criteria": [
     "Uses the polite negative -бөңүз",
     "Gives a reason",
     "Does not use an informal command"
    ],
    "model": [
     "Өсүмдүктөр табигый чөйрөдө жакшы көрүнөт, ушул себептен улам алардын бир түрүн да үзбөңүз.",
     "Ösümdüktör tabigyy chöyrödö jakshy körünöt, ushul sebepten ulam alardyn bir türün da üzböñüz. — Plants look their best when in a natural environment, so resist the temptation to remove even \"just one\" specimen."
    ],
    "evidence": [
     "Өсүмдүктөр табигый чөйрөдө жакшы көрүнөт, ушул себептен улам алардын бир түрүн да үзбөңүз.",
     "Ösümdüktör tabigyy chöyrödö jakshy körünöt, ushul sebepten ulam alardyn bir türün da üzböñüz. — Plants look their best when in a natural environment, so resist the temptation to remove even \"just one\" specimen."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "90 эсеге өстү: describing data and trends",
  "goal": "Describe figures, comparisons and changes over time precisely.",
  "can": [
   "Say how many times something grew: 90 эсеге өстү",
   "Describe a continuing trend with барган сайын … көбөйүүдө",
   "Give approximate figures with болжол менен and чамасындагы"
  ],
  "words": [
   [
    "эсеге",
    "times, -fold",
    "adv",
    "esege"
   ],
   [
    "эсе",
    "times (in comparisons)",
    "n",
    "ese"
   ],
   [
    "өстү",
    "grew",
    "v",
    "östü"
   ],
   [
    "барган сайын",
    "increasingly, more and more",
    "phrase",
    "bargan sayyn"
   ],
   [
    "көбөйүүдө",
    "is increasing",
    "v",
    "köböyüüdö"
   ],
   [
    "кескин түрдө",
    "sharply, dramatically",
    "phrase",
    "keskin türdö"
   ],
   [
    "болжол менен",
    "approximately",
    "phrase",
    "boljol menen"
   ],
   [
    "чамасындагы",
    "around, about (with a number)",
    "adj",
    "chamasyndagy"
   ],
   [
    "көрсөткүч",
    "figure, indicator",
    "n",
    "körsötküch"
   ],
   [
    "былтыр",
    "last year",
    "adv",
    "bıltır"
   ],
   [
    "кыйла",
    "considerably",
    "adv",
    "kyyla"
   ],
   [
    "тармак",
    "sector, field",
    "n",
    "tarmak"
   ],
   [
    "базар экономикасы",
    "market economy",
    "phrase",
    "bazar ekonomikasy"
   ],
   [
    "рынок",
    "market",
    "n",
    "rınok"
   ],
   [
    "изилдөө",
    "research, study",
    "n",
    "izildöö"
   ],
   [
    "он жылдык",
    "decade",
    "phrase",
    "on jyldyk"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: эсеге, барган сайын, болжол менен",
   "summary": "A number with эсеге shows how many times something changed: Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү.",
   "body": [
    "**эсеге** after a number measures growth: **90 эсеге өстү** (grew 90 times). In a comparison of two groups you meet **эки эсе көп** (twice as many): … аялдарда эки эсе көп катталат.",
    "A finished change uses the simple past, **өстү**; a change still going on uses **-үүдө / -ууда**: даяр тамак-аштын түрлөрү **барган сайын көбөйүүдө** (the range of ready-made food is growing more and more).",
    "Show the size of the change with an adverb: **кескин түрдө өстү** (grew sharply), **кыйла өнүктүрдү** (developed considerably).",
    "Mark a rough figure. **болжол менен** stands before the number: болжол менен 100 000 адам чогулду. **чамасындагы** stands after it and before the noun: 200 **чамасындагы** туристтик уюм."
   ],
   "ex": [
    [
     "Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү.",
     "Kytaydyn ekonomikasy al ubakyttan beri 90 esege östü. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "Аптаун Шарлот шаарында акыркы 20 жылдын ичинде балдарга ылайыктуу мекемелер кескин түрдө өстү.",
     "Aptaun Sharlot shaarynda akyrky 20 jyldyn ichinde baldarga ylayyktuu mekemeler keskin türdö östü. — In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially."
    ],
    [
     "Изилдөөлөргө ылайык склероз эркектерге салыштырмалуу аялдарда эки эсе көп катталат.",
     "Izildöölörgö ylayyk skleroz erkekterge salyshtyrmaluu ayaldarda eki ese köp kattalat. — Research has found that females are two times more likely to have MS then males."
    ],
    [
     "Супермаркеттерде даяр тамак-аштын түрлөрү барган сайын көбөйүүдө. Кээ бирлери тамакты ысытып алуу үчүн микротолкундуу мешти же башка шаймандарды сунушташат.",
     "Supermarketterde dayar tamak-ashtyn türlörü bargan sayyn köböyüüdö. Kee birleri tamakty ysytyp aluu üchün mikrotolkunduu meshti je bashka shaymandardy sunushtashat. — Increasingly supermarkets are getting a more varied section of ready-made food. Some even provide a microwave oven or other means to heat food."
    ],
    [
     "Эл аралык деңгээлде, көпчүлүгү өз алдынча иштеген 200 чамасындагы туристтик уюм бар.",
     "El aralyk deñgeelde, köpchülügü öz aldyncha ishtegen 200 chamasyndagy turisttik uyum bar. — Internationally, there are nearly 200 running tour organizations. Most of them operate independently."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: Since then, China's economic size has grown by 90 times.",
     [
      "Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү."
     ]
    ],
    [
     "Complete with “is increasing more and more” (three words): Супермаркеттерде даяр тамак-аштын түрлөрү ___.",
     [
      "барган сайын көбөйүүдө"
     ]
    ],
    [
     "Say in Kyrgyz: grew sharply (кескин …)",
     [
      "кескин түрдө өстү"
     ]
    ],
    [
     "Say in Kyrgyz: twice as many (эки …)",
     [
      "эки эсе көп"
     ]
    ],
    [
     "Say in Kyrgyz: approximately 100,000 people (болжол …; write the figure 100 000)",
     [
      "болжол менен 100 000 адам"
     ]
    ]
   ],
   "mistake": [
    "Кытайдын экономикасы ал убакыттан бери 90 эсеге өсүүдө.",
    "Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү.",
    "-үүдө is for a change that is still going on; a result up to now takes the past."
   ]
  },
  "dialogue": {
   "title": "Экономика жөнүндө",
   "lines": [
    [
     "A",
     "Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү.",
     "Kytaydyn ekonomikasy al ubakyttan beri 90 esege östü. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "B",
     "90 эсеге? Бул абдан көп!",
     "90 esege? Bul abdan köp! — 90 times? That is a great deal!"
    ],
    [
     "A",
     "Биринчи экономикалык реформалар Дэн Сяопин учурунда жүзөгө ашырылган.",
     "Birinchi ekonomikalyk reformalar Den Syaopin uchurunda jüzögö ashyrylgan. — The first economic reforms were made under the leadership of Deng Xiaoping."
    ],
    [
     "B",
     "Ал эми АКШ?",
     "Al emi AKSh? — And the US?"
    ],
    [
     "A",
     "Жыйырма жылдын ичинде Кытайдын ИДПсы АКШга караганда көбүрөөк болушу мүмкүн.",
     "Jyyyrma jyldyn ichinde Kytaydyn IDPsy AKShga karaganda köbüröök bolushu mümkün. — China's GDP could be larger than the United States within two decades."
    ],
    [
     "B",
     "Чынбы?",
     "Chynby? — Really?"
    ],
    [
     "A",
     "Жок, бул болжол гана.",
     "Jok, bul boljol gana. — No, it is only an estimate."
    ]
   ],
   "qs": [
    {
     "q": "How much has China’s economy grown?",
     "a": [
      "90 times",
      "ninety times",
      "90-fold"
     ]
    },
    {
     "q": "Under whose leadership were the first reforms made?",
     "a": [
      "Deng Xiaoping"
     ]
    },
    {
     "q": "What could happen within twenty years?",
     "a": [
      "China’s GDP could be larger than that of the US",
      "China could overtake the US",
      "it could pass the US"
     ]
    }
   ]
  },
  "text": {
   "title": "Кытайдын экономикасы",
   "kind": "Article",
   "paras": [
    [
     "Расмий түрдө коммунисттик өлкө бойдон калганы менен, Кытай акыркы үч он жылдыкта базар экономикасын кыйла өнүктүрдү.",
     "Rasmiy türdö kommunisttik ölkö boydon kalgany menen, Kytay akyrky üch on jyldykta bazar ekonomikasyn kyyla önüktürdü. — During the last three decades, despite officially remaining a communist state, China has developed a market economy."
    ],
    [
     "Биринчи экономикалык реформалар Дэн Сяопин учурунда жүзөгө ашырылган. Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү.",
     "Birinchi ekonomikalyk reformalar Den Syaopin uchurunda jüzögö ashyrylgan. Kytaydyn ekonomikasy al ubakyttan beri 90 esege östü. — The first economic reforms were made under the leadership of Deng Xiaoping. Since then, China's economic size has grown by 90 times."
    ],
    [
     "Кытай бул тармактын ири рыногу катары былтыр АКШдан ашып, биринчи жолу Германияга караганда көбүрөөк автоунаа экспорттоду. Жыйырма жылдын ичинде Кытайдын ИДПсы АКШга караганда көбүрөөк болушу мүмкүн.",
     "Kytay bul tarmaktyn iri rynogu katary byltyr AKShdan ashyp, birinchi jolu Germaniyaga karaganda köbüröök avtounaa eksporttodu. Jyyyrma jyldyn ichinde Kytaydyn IDPsy AKShga karaganda köbüröök bolushu mümkün. — For the first time, last year China exported more cars than Germany and surpassed the United States as the biggest market for this industry. China's GDP could be larger than the United States within two decades."
    ]
   ],
   "qs": [
    {
     "q": "What kind of economy has China developed?",
     "a": [
      "A market economy",
      "market economy"
     ]
    },
    {
     "q": "Over what period?",
     "a": [
      "The last three decades",
      "three decades",
      "30 years"
     ]
    },
    {
     "q": "Which country did China pass in car exports?",
     "a": [
      "Germany"
     ]
    },
    {
     "q": "Is the claim about GDP certain or possible?",
     "a": [
      "Possible",
      "only possible"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a report of 120–150 words on economic growth and tourism for a general reader. Use figures, comparisons and at least one continuing trend.",
   "sub": "Gives figures with эсеге, болжол менен or чамасындагы, separates finished changes from continuing ones, and marks what is only possible.",
   "use": [
    "барган сайын",
    "кескин түрдө",
    "чамасындагы"
   ],
   "model": [
    "Расмий түрдө коммунисттик өлкө бойдон калганы менен, Кытай акыркы үч он жылдыкта базар экономикасын кыйла өнүктүрдү. Биринчи экономикалык реформалар Дэн Сяопин учурунда жүзөгө ашырылган. Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү. Кытай бул тармактын ири рыногу катары былтыр АКШдан ашып, биринчи жолу Германияга караганда көбүрөөк автоунаа экспорттоду. Жыйырма жылдын ичинде Кытайдын ИДПсы АКШга караганда көбүрөөк болушу мүмкүн. Туризм да чоң тармак болуп саналат. Эл аралык деңгээлде, көпчүлүгү өз алдынча иштеген 200 чамасындагы туристтик уюм бар. Аптаун Шарлот шаарында акыркы 20 жылдын ичинде балдарга ылайыктуу мекемелер кескин түрдө өстү. Бул жерге ар түрдүү аймактардан көчкөндөр көчүүсүнүн негизги себеби катары үй-бүлөлүк достукту белгилешет, ал эми туристтер шаарда балдар менен эс алуу жеңил деп ойлошот. Супермаркеттерде даяр тамак-аштын түрлөрү барган сайын көбөйүүдө. Кээ бирлери тамакты ысытып алуу үчүн микротолкундуу мешти же башка шаймандарды сунушташат. Ошентсе да, бул көрсөткүчтөр ар бир өлкөдө ар башка болушу мүмкүн.",
    "Finished changes take өстү, a continuing trend takes көбөйүүдө, and the forecast is marked as only possible with болушу мүмкүн."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Болгону менен: long sentences with a concession inside",
  "goal": "Build and follow long sentences in which one half concedes and the other half makes the point.",
  "can": [
   "Concede a fact with -ганы менен: жакыр шаар болгону менен",
   "Concede with -са да: көнүп калса да",
   "Find the main verb at the end of a long sentence"
  ],
  "words": [
   [
    "бүгүнкү күндө",
    "nowadays",
    "phrase",
    "bügünkü kündö"
   ],
   [
    "жакыр",
    "poor, impoverished",
    "adj",
    "jakyr"
   ],
   [
    "атак",
    "fame, reputation",
    "n",
    "atak"
   ],
   [
    "торнадо",
    "tornado",
    "n",
    "tornado"
   ],
   [
    "бороон",
    "storm",
    "n",
    "boroon"
   ],
   [
    "каптоо",
    "to cover, to sweep over",
    "v",
    "kaptoo"
   ],
   [
    "жапайы",
    "wild",
    "adj",
    "japayı"
   ],
   [
    "жаратылыш",
    "nature",
    "n",
    "jaratılış"
   ],
   [
    "баары бир",
    "all the same, anyway",
    "phrase",
    "baary bir"
   ],
   [
    "бейтарап",
    "neutral",
    "adj",
    "beytarap"
   ],
   [
    "ар дайым",
    "always",
    "adv",
    "ar dayym"
   ],
   [
    "бойдон калуу",
    "to remain as it was",
    "phrase",
    "boydon kaluu"
   ],
   [
    "мыйзамсыз",
    "illegal",
    "adj",
    "myyzamsyz"
   ],
   [
    "маданият",
    "culture",
    "n",
    "madaniyat"
   ],
   [
    "көнүү",
    "to get used to, to adapt",
    "v",
    "könüü"
   ]
  ],
  "grammar": {
   "title": "Conceding inside a long sentence: -ганы менен and -са да",
   "summary": "The concession comes first and the main point last: Бүгүнкү күндө Тимбукту жакыр шаар болгону менен, анын атагы туристтерди өзүнө тартып турат.",
   "body": [
    "**-ганы менен** means “although it is a fact that …”: жакыр шаар **болгону менен** (although it is a poor town), азыраак аймакты **каптаганы менен** (although it covers a smaller area). Do not read менен as “with” here.",
    "**-са да** does the same job with the conditional: Люксембург ар дайым бейтарап өлкө бойдон калууга аракет **кылса да** … (although Luxembourg always tried to remain neutral); адамдарды көрүүгө көнүп **калса да** (even if they are used to seeing people).",
    "The negative is **-баса да / -босо да**: мыйзамсыз **болбосо да** (even if it is not illegal).",
    "Read such a sentence from the end. Find the last verb (**тартып турат**, **кыйратып кетиши мүмкүн**): that is the writer’s point. Everything before менен or да is what the writer is willing to grant."
   ],
   "ex": [
    [
     "Бүгүнкү күндө Тимбукту жакыр шаар болгону менен, анын атагы туристтерди өзүнө тартып турат. Ошондой эле шаардын аэропорту бар.",
     "Bügünkü kündö Timbuktu jakyr shaar bolgonu menen, anyn atagy turistterdi özünö tartyp turat. Oshondoy ele shaardyn aeroportu bar. — Today, Timbuktu is an impoverished town, although its reputation makes it a tourist attraction, and it has an airport."
    ],
    [
     "Торнадо башка күчтүү бороондорго караганда азыраак аймакты каптаганы менен, жолундагы нерселердин баарын кыйратып кетиши мүмкүн.",
     "Tornado bashka küchtüü boroondorgo karaganda azyraak aymakty kaptagany menen, jolundagy nerselerdin baaryn kyyratyp ketishi mümkün. — Tornadoes strike a small area compared to other violent storms, but they can destroy everything in their path."
    ],
    [
     "Парктагы жаныбарлардын көпчүлүгү адамдарды көрүүгө көнүп калса да, жапайы жаратылыш баары бир жапайы болгондуктан, аларга колдон тамак берүүгө жана тынчын алууга болбойт.",
     "Parktagy janybarlardyn köpchülügü adamdardy körüügö könüp kalsa da, japayy jaratylysh baary bir japayy bolgonduktan, alarga koldon tamak berüügö jana tynchyn aluuga bolboyt. — Though many of the animals in the park are used to seeing humans, the wildlife is nonetheless wild and should not be fed or disturbed."
    ],
    [
     "Люксембург ар дайым бейтарап өлкө бойдон калууга аракет кылса да, Биринчи жана Экинчи дүйнөлүк согуштарда Германия тарабынан оккупацияга алынган.",
     "Lyuksemburg ar dayym beytarap ölkö boydon kaluuga araket kylsa da, Birinchi jana Ekinchi düynölük sogushtarda Germaniya tarabynan okkupatsiyaga alyngan. — Luxembourg has always tried to remain a neutral country but it was occupied in both World War I and World War II by Germany."
    ],
    [
     "Аэропорттун жанында же чогулган элдин үстүндө дронду учуруу аймагыңызда мыйзамсыз болбосо да, дайыма эле жакшы ой болуп эсептелбейт.",
     "Aeroporttun janynda je chogulgan eldin üstündö drondu uchuruu aymagyñyzda myyzamsyz bolboso da, dayyma ele jakshy oy bolup eseptelbeyt. — Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: although it is a poor town (… менен)",
     [
      "жакыр шаар болгону менен"
     ]
    ],
    [
     "Say in Kyrgyz: even if it is not illegal (мыйзамсыз …)",
     [
      "мыйзамсыз болбосо да"
     ]
    ],
    [
     "Complete with “although it tried” (… кыл- + да): Люксембург ар дайым бейтарап өлкө бойдон калууга ___, Германия тарабынан оккупацияга алынган.",
     [
      "аракет кылса да"
     ]
    ],
    [
     "Complete with “although it covers” (капта- + … менен): Торнадо азыраак аймакты ___, жолундагы нерселердин баарын кыйратып кетиши мүмкүн.",
     [
      "каптаганы менен"
     ]
    ],
    [
     "Which two-word phrase means “all the same”?",
     [
      "баары бир"
     ]
    ]
   ],
   "mistake": [
    "Тимбукту жакыр шаар болгону, анын атагы туристтерди өзүнө тартып турат.",
    "Тимбукту жакыр шаар болгону менен, анын атагы туристтерди өзүнө тартып турат.",
    "Without менен, болгону does not mean “although”; the concession needs both parts, болгону менен."
   ]
  },
  "dialogue": {
   "title": "Тимбукту кандай шаар?",
   "lines": [
    [
     "A",
     "Тимбукту кандай шаар?",
     "Timbuktu kanday shaar? — What kind of town is Timbuktu?"
    ],
    [
     "B",
     "Бүгүнкү күндө Тимбукту жакыр шаар болгону менен, анын атагы туристтерди өзүнө тартып турат. Ошондой эле шаардын аэропорту бар.",
     "Bügünkü kündö Timbuktu jakyr shaar bolgonu menen, anyn atagy turistterdi özünö tartyp turat. Oshondoy ele shaardyn aeroportu bar. — Today, Timbuktu is an impoverished town, although its reputation makes it a tourist attraction, and it has an airport."
    ],
    [
     "A",
     "Ал эми дронду учуруу?",
     "Al emi drondu uchuruu? — And what about flying a drone?"
    ],
    [
     "B",
     "Аэропорттун жанында же чогулган элдин үстүндө дронду учуруу аймагыңызда мыйзамсыз болбосо да, дайыма эле жакшы ой болуп эсептелбейт.",
     "Aeroporttun janynda je chogulgan eldin üstündö drondu uchuruu aymagyñyzda myyzamsyz bolboso da, dayyma ele jakshy oy bolup eseptelbeyt. — Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area."
    ],
    [
     "A",
     "Түшүнүктүү. Паркта жаныбарларга тамак берүүгө болобу?",
     "Tüshünüktüü. Parkta janybarlarga tamak berüügö bolobu? — Understood. Is it allowed to feed the animals in a park?"
    ],
    [
     "B",
     "Жок. Жапайы жаратылыш баары бир жапайы.",
     "Jok. Japayy jaratylysh baary bir japayy. — No. Wildlife is still wild."
    ]
   ],
   "qs": [
    {
     "q": "Why do tourists go to Timbuktu?",
     "a": [
      "Its reputation",
      "its fame",
      "because it is famous"
     ]
    },
    {
     "q": "Is flying a drone near an airport a good idea?",
     "a": [
      "No",
      "no, even if it is legal"
     ]
    },
    {
     "q": "Why should the animals not be fed?",
     "a": [
      "They are still wild",
      "wildlife is wild",
      "because they are wild"
     ]
    }
   ]
  },
  "text": {
   "title": "Үйгө кайтуу",
   "kind": "Article",
   "paras": [
    [
     "Чет өлкөдө жашап келгенден кийин, жаңы маданиятка көнүп, өзүңүздүн маданиятка тийиштүү болгон кээ бир адаттарды унутуп калгансыз. Жаңы маданиятка оңой көнгөн саякатчыларга айрым учурларда өздөрүнүн маданиятына кайрадан көнүшү кыйын болот.",
     "Chet ölködö jashap kelgenden kiyin, jañy madaniyatka könüp, özüñüzdün madaniyatka tiyishtüü bolgon kee bir adattardy unutup kalgansyz. Jañy madaniyatka oñoy köngön sayakatchylarga ayrym uchurlarda özdörünün madaniyatyna kayradan könüshü kyyyn bolot. — When returning home after living abroad, you've adapted to the new culture and lost some of your habits from your home culture. Travellers who had an easy time adjusting to the new culture sometimes have a particularly hard time readjusting to their native culture."
    ],
    [
     "Сиз чет өлкөгө биринчи жолу барганда, ал жердеги адамдар жаңы өлкөгө көнүү керек экенин билишип, сизге түшүнүү менен мамиле жасашкан чыгаар.",
     "Siz chet ölkögö birinchi jolu barganda, al jerdegi adamdar jañy ölkögö könüü kerek ekenin biliship, sizge tüshünüü menen mamile jasashkan chygaar. — When you went abroad at first, people were probably patient and understanding, knowing that travellers in a new country need to adapt."
    ],
    [
     "Адамдар үйүнө кайтып жаткан саякатчылар үчүн түшүнүү жана сабыр керек экенин баамдай албашы мүмкүн. Маданияттык шокко караганда кайра кирүү шогу эртерээк болот (бал айынын фазасы азыраак), узагыраак созулат жана олуттуураак болуусу ыктымал.",
     "Adamdar üyünö kaytyp jatkan sayakatchylar üchün tüshünüü jana sabyr kerek ekenin baamday albashy mümkün. Madaniyattyk shokko karaganda kayra kirüü shogu ertereek bolot (bal ayynyn fazasy azyraak), uzagyraak sozulat jana oluttuuraak boluusu yktymal. — People may not anticipate that patience and understanding are also necessary for travellers returning home. Re-entry shock comes on sooner than culture shock (there's less of a honeymoon phase), lasts longer, and can be more severe."
    ]
   ],
   "qs": [
    {
     "q": "What may you have forgotten after living abroad?",
     "a": [
      "Some habits of your own culture",
      "habits from home",
      "your own habits"
     ]
    },
    {
     "q": "Who can find it hard to readjust to home?",
     "a": [
      "Travellers who adapted easily to the new culture",
      "people who adapted easily"
     ]
    },
    {
     "q": "What do people at home often not realise?",
     "a": [
      "That returning travellers need patience and understanding",
      "patience and understanding are needed"
     ]
    },
    {
     "q": "Which starts sooner, culture shock or re-entry shock?",
     "a": [
      "Re-entry shock",
      "re-entry"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Деп аталат, болуп саналат: definitions in academic style",
  "goal": "Define terms and classify things in the style of textbooks and reference works.",
  "can": [
   "Define with … болуп саналат or … болуп эсептелет",
   "Name a term with деп аталат",
   "Explain what a word means with дегенди түшүндүрөт / дегенди билдирет"
  ],
  "words": [
   [
    "болуп саналат",
    "is, constitutes (formal)",
    "phrase",
    "bolup sanalat"
   ],
   [
    "болуп эсептелет",
    "is considered, is (formal)",
    "phrase",
    "bolup eseptelet"
   ],
   [
    "деп аталат",
    "is called",
    "phrase",
    "dep atalat"
   ],
   [
    "дегенди түшүндүрөт",
    "means",
    "phrase",
    "degendi tüshündüröt"
   ],
   [
    "клетка",
    "cell",
    "n",
    "kletka"
   ],
   [
    "организм",
    "organism",
    "n",
    "organizm"
   ],
   [
    "тирүү",
    "living, alive",
    "adj",
    "tirüü"
   ],
   [
    "бирдик",
    "unit",
    "n",
    "birdik"
   ],
   [
    "окумуштуу",
    "scientist, scholar",
    "n",
    "okumuştuu"
   ],
   [
    "микроскоп",
    "microscope",
    "n",
    "mikroskop"
   ],
   [
    "процесс",
    "process",
    "n",
    "protsess"
   ],
   [
    "жыйынтык",
    "result, conclusion",
    "n",
    "jıyıntık"
   ],
   [
    "орган",
    "organ",
    "n",
    "organ"
   ],
   [
    "жүрөк",
    "heart",
    "n",
    "jürök"
   ],
   [
    "кан",
    "blood",
    "n",
    "kan"
   ],
   [
    "максат",
    "aim, purpose",
    "n",
    "maksat"
   ],
   [
    "туризм",
    "tourism",
    "n",
    "turizm"
   ]
  ],
  "grammar": {
   "title": "Academic definitions: болуп саналат, болуп эсептелет, деп аталат",
   "summary": "Textbook definitions close with a formal verb phrase: Кан айлануу тутумунун маанилүү органы канды сордурган жүрөк болуп саналат.",
   "body": [
    "Everyday Kyrgyz says “X is Y” with no verb (Бул китеп.). Written definitions often close with **болуп саналат** or **болуп эсептелет**: Клетка бул тирүү организмдин эң кичинекей … бирдиги **болуп эсептелет**.",
    "To give something its name, use **деп аталат**: Бул процесс жаңы түрлөрдүн пайда болушу **деп аталат**. The term stands directly before деп.",
    "To explain a word, put its meaning before **дегенди түшүндүрөт**: … “чакан бөлмө” **дегенди түшүндүрөт** (means “small room”). **дегенди билдирет** works in the same way.",
    "A full definition can state a condition first: Эгер … негизги максаты ал жердин тарыхын жана маданиятын билүү болсо, андай туризмдин түрү маданий туризм **деп аталат**. (If the aim is …, this kind of tourism is called cultural tourism.)"
   ],
   "ex": [
    [
     "Клетка бул тирүү организмдин эң кичинекей функционалдуу жана түзүмдүк бирдиги болуп эсептелет.",
     "Kletka bul tirüü organizmdin eñ kichinekey funktsionalduu jana tüzümdük birdigi bolup eseptelet. — A cell is the smallest structural and functional unit of a living (things) organism."
    ],
    [
     "Клетка латын тилинен алынган, бизче которгондо \"чакан бөлмө\" дегенди түшүндүрөт.",
     "Kletka latyn tilinen alyngan, bizche kotorgondo \"chakan bölmö\" degendi tüshündüröt. — Cell comes from the Latin word cella which means small room."
    ],
    [
     "Кан айлануу тутумунун маанилүү органы канды сордурган жүрөк болуп саналат.",
     "Kan aylanuu tutumunun maanilüü organy kandy sordurgan jürök bolup sanalat. — The major organ of the circulatory system is the heart, which pumps the blood."
    ],
    [
     "Бул процесс жаңы түрлөрдүн пайда болушу деп аталат. Жаңы түрлөрдүн пайда болушу - эволюциянын сөзсүз боло турган жыйынтыгы жана анын маанилүү бир бөлүгү.",
     "Bul protsess jañy türlördün payda bolushu dep atalat. Jañy türlördün payda bolushu - evolyutsiyanyn sözsüz bolo turgan jyyyntygy jana anyn maanilüü bir bölügü. — We call this process speciation, which just means the formation of new species. Speciation is an unavoidable consequence and a very important part of evolution."
    ],
    [
     "Эгер кандайдыр бир жерге баш баагунун негизги максаты ал жердин тарыхын жана маданиятын билүү болсо, андай туризмдин түрү маданий туризм деп аталат.",
     "Eger kandaydyr bir jerge bash baagunun negizgi maksaty al jerdin tarykhyn jana madaniyatyn bilüü bolso, anday turizmdin türü madaniy turizm dep atalat. — If the objective of one’s visit to a particular place is to get to know its history and culture then this type of tourism is known as cultural tourism."
    ]
   ],
   "drills": [
    [
     "Complete with “is called”: андай туризмдин түрү маданий туризм ___.",
     [
      "деп аталат"
     ]
    ],
    [
     "Complete with “means” (түшүндүр-): бизче которгондо \"чакан бөлмө\" ___.",
     [
      "дегенди түшүндүрөт"
     ]
    ],
    [
     "Complete with “is” in formal style (сана-): Кан айлануу тутумунун маанилүү органы канды сордурган жүрөк ___.",
     [
      "болуп саналат"
     ]
    ],
    [
     "Give the formal phrase “is considered” built on эсепте-.",
     [
      "болуп эсептелет"
     ]
    ],
    [
     "Say in Kyrgyz: cultural tourism",
     [
      "маданий туризм"
     ]
    ]
   ],
   "mistake": [
    "Бул процесс эволюция аталат.",
    "Бул процесс эволюция деп аталат.",
    "The name must be followed by деп before аталат."
   ]
  },
  "dialogue": {
   "title": "Биология сабагында",
   "lines": [
    [
     "A",
     "Клетка деген эмне?",
     "Kletka degen emne? — What is a cell?"
    ],
    [
     "B",
     "Клетка бул тирүү организмдин эң кичинекей функционалдуу жана түзүмдүк бирдиги болуп эсептелет.",
     "Kletka bul tirüü organizmdin eñ kichinekey funktsionalduu jana tüzümdük birdigi bolup eseptelet. — A cell is the smallest structural and functional unit of a living (things) organism."
    ],
    [
     "A",
     "Бул сөз кайдан алынган?",
     "Bul söz kaydan alyngan? — Where was this word taken from?"
    ],
    [
     "B",
     "Клетка латын тилинен алынган, бизче которгондо \"чакан бөлмө\" дегенди түшүндүрөт.",
     "Kletka latyn tilinen alyngan, bizche kotorgondo \"chakan bölmö\" degendi tüshündüröt. — Cell comes from the Latin word cella which means small room."
    ],
    [
     "A",
     "Аны ким көргөн?",
     "Any kim körgön? — Who saw it?"
    ],
    [
     "B",
     "Англиялык окумуштуу Роберт Гук микроскоп менен тыгындагы кичинекей аянттарды караган.",
     "Angliyalyk okumushtuu Robert Guk mikroskop menen tygyndagy kichinekey ayanttardy karagan. — Robert Hooke, a biologist from England, saw small squares in cork with a microscope."
    ],
    [
     "A",
     "Түшүнүктүү. Рахмат.",
     "Tüshünüktüü. Rakhmat. — Understood. Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is a cell?",
     "a": [
      "The smallest unit of a living organism",
      "the smallest functional unit of an organism"
     ]
    },
    {
     "q": "Which language does the word come from?",
     "a": [
      "Latin"
     ]
    },
    {
     "q": "What did Robert Hooke use?",
     "a": [
      "A microscope",
      "microscope"
     ]
    }
   ]
  },
  "text": {
   "title": "Жаңы түрлөр кантип пайда болот?",
   "kind": "Article",
   "paras": [
    [
     "Баштапкы эл өзгөргөн жок, алар дагы эле адаптацияга муктаж. Жаңы эл бара-бара жаңы чөйрөгө ылайыкташа баштаганда, башка элден айырмалана баштайт.",
     "Bashtapky el özgörgön jok, alar dagy ele adaptatsiyaga muktaj. Jañy el bara-bara jañy chöyrögö ylayyktasha bashtaganda, bashka elden ayyrmalana bashtayt. — The original population hasn't changed at all, they still need the same adaptations as before. Over time, as the new population begins to adapt to their new environment, they start to look less and less like the other population."
    ],
    [
     "Убакыт өткөн сайын, миңдеген же, жада калса, миллиондогон жылдан кийин эки биологиялык түр бири-биринен ушунчалык айырмалангандыктан, аларды бир түр деп айтууга оор болуп калат.",
     "Ubakyt ötkön sayyn, miñdegen je, jada kalsa, milliondogon jyldan kiyin eki biologiyalyk tür biri-birinen ushunchalyk ayyrmalangandyktan, alardy bir tür dep aytuuga oor bolup kalat. — Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species."
    ],
    [
     "Бул процесс жаңы түрлөрдүн пайда болушу деп аталат. Жаңы түрлөрдүн пайда болушу - эволюциянын сөзсүз боло турган жыйынтыгы жана анын маанилүү бир бөлүгү.",
     "Bul protsess jañy türlördün payda bolushu dep atalat. Jañy türlördün payda bolushu - evolyutsiyanyn sözsüz bolo turgan jyyyntygy jana anyn maanilüü bir bölügü. — We call this process speciation, which just means the formation of new species. Speciation is an unavoidable consequence and a very important part of evolution."
    ]
   ],
   "qs": [
    {
     "q": "Which population has not changed?",
     "a": [
      "The original one",
      "the original population"
     ]
    },
    {
     "q": "When does the new population begin to differ?",
     "a": [
      "When it begins to adapt to its new environment",
      "as it adapts"
     ]
    },
    {
     "q": "How long can it take for the two to become separate species?",
     "a": [
      "Thousands or millions of years",
      "thousands of years",
      "millions of years"
     ]
    },
    {
     "q": "What is the process called?",
     "a": [
      "The formation of new species",
      "speciation"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Жок эле, кетишмек: telling a story across several times",
  "goal": "Move between what happened, what had already been so and what had been planned.",
  "can": [
   "Give background with эле and болчу: жок эле",
   "Say what had not yet happened with -а элек болчу",
   "Report a plan that was not carried out with -мек: кетишмек"
  ],
  "words": [
   [
    "буга чейин",
    "before this, until then",
    "phrase",
    "buga cheyin"
   ],
   [
    "жан",
    "soul; living person",
    "n",
    "jan"
   ],
   [
    "эгемендүүлүк",
    "independence, sovereignty",
    "n",
    "egemendüülük"
   ],
   [
    "жаңы гана",
    "only just",
    "phrase",
    "jañy gana"
   ],
   [
    "аскер",
    "soldier; army",
    "n",
    "asker"
   ],
   [
    "рокчулар",
    "rock musicians, rock band",
    "n",
    "rokchular"
   ],
   [
    "концерт",
    "concert",
    "n",
    "kontsert"
   ],
   [
    "сахна",
    "stage",
    "n",
    "sahna"
   ],
   [
    "солист",
    "lead singer, soloist",
    "n",
    "solist"
   ],
   [
    "жаракат алуу",
    "to be injured",
    "phrase",
    "jarakat aluu"
   ],
   [
    "токтотуу",
    "to stop, to cancel",
    "v",
    "toktotuu"
   ],
   [
    "калтыруу",
    "to leave, to put off",
    "v",
    "kaltyruu"
   ],
   [
    "кулоо",
    "to fall",
    "v",
    "kuloo"
   ]
  ],
  "grammar": {
   "title": "Past behind the past: эле, болчу, элек болчу and -мек",
   "summary": "эле and болчу step back behind the story: Буга чейин эч ким муну жасаган эмес эле. (Nobody had done that before.)",
   "body": [
    "**эле** and **болчу** give the state of things at that time: Батирде бир да жан **жок эле**. (There was no one in the flat.) After -ган they reach further back: жасаган эмес **эле** (had not done), алган **болчу** (had gained).",
    "“Had not yet” is **-а / -е / -о элек болчу**: Гаити эли … балээге кабыла **элек болчу** (had not yet met the misfortune).",
    "A plan seen from the past takes **-мак / -мек**: Рокчулар … гастролдоп **кетишмек**. (The band was due to go on tour.) The next sentences tell you whether it happened. “Was supposed to” can also be **керек эле**: концерт коюшу керек эле.",
    "A clear story uses these on purpose: the main events in -ган or -ды, the background in эле / болчу, and the broken plan in -мек."
   ],
   "ex": [
    [
     "Буга чейин эч ким муну жасаган эмес эле.",
     "Buga cheyin ech kim munu jasagan emes ele. — Nobody had done that before."
    ],
    [
     "Батирде бир да жан жок эле.",
     "Batirde bir da jan jok ele. — No one was inside the apartment."
    ],
    [
     "Ал Алжирге 1960-жылдары кинорежиссерлукту үйрөтүү үчүн кайткан, анда Алжир эгемендүүлүгүн жаңы гана алган болчу.",
     "Al Aljirge 1960-jyldary kinorejisserluktu üyrötüü üchün kaytkan, anda Aljir egemendüülügün jañy gana algan bolchu. — In the 1960s he headed back to newly-independent Algeria to teach film directing."
    ],
    [
     "Гаити эли аскерлер келгенге чейин 1800-жылдан бери оору деген балээге кабыла элек болчу.",
     "Gaiti eli askerler kelgenge cheyin 1800-jyldan beri ooru degen baleege kabyla elek bolchu. — Prior to the arrival of troops, Haiti had not encountered problems related to the disease since the 1800s."
    ],
    [
     "Рокчулар АКШ менен Канадага 16-сентябрга чейин гастролдоп кетишмек.",
     "Rokchular AKSh menen Kanadaga 16-sentyabrga cheyin gastroldop ketishmek. — The rock band was due to tour the United States and Canada until September 16."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: Nobody had done that before.",
     [
      "Буга чейин эч ким муну жасаган эмес эле."
     ]
    ],
    [
     "Say in Kyrgyz: No one was inside the apartment.",
     [
      "Батирде бир да жан жок эле."
     ]
    ],
    [
     "Complete with “had only just gained” (two words after гана: ал- + болчу): Алжир эгемендүүлүгүн жаңы гана ___.",
     [
      "алган болчу"
     ]
    ],
    [
     "Complete with “had not yet met” (кабыл- …): Гаити эли оору деген балээге ___.",
     [
      "кабыла элек болчу"
     ]
    ],
    [
     "Complete with “were due to go”: Рокчулар АКШ менен Канадага 16-сентябрга чейин гастролдоп ___.",
     [
      "кетишмек"
     ]
    ]
   ],
   "mistake": [
    "Буга чейин эч ким муну жасаган эле.",
    "Буга чейин эч ким муну жасаган эмес эле.",
    "эч ким (nobody) needs a negative verb: жасаган эмес."
   ]
  },
  "dialogue": {
   "title": "Концерт болгон жок",
   "lines": [
    [
     "A",
     "Концерт кандай болду?",
     "Kontsert kanday boldu? — How was the concert?"
    ],
    [
     "B",
     "Концерт болгон жок.",
     "Kontsert bolgon jok. — There was no concert."
    ],
    [
     "A",
     "Эмне үчүн?",
     "Emne üchün? — Why?"
    ],
    [
     "B",
     "Солист Стивен Тайлер 5-августта ырдап жатып сахнадан кулап жаракат алгандан кийин, алар гастролун токтотушкан.",
     "Solist Stiven Tayler 5-avgustta yrdap jatyp sakhnadan kulap jarakat algandan kiyin, alar gastrolun toktotushkan. — They have cancelled the tour after lead singer Steven Tyler was injured after he fell off stage while performing on August 5."
    ],
    [
     "A",
     "Алар кайда кетишмек?",
     "Alar kayda ketishmek? — Where were they due to go?"
    ],
    [
     "B",
     "Рокчулар АКШ менен Канадага 16-сентябрга чейин гастролдоп кетишмек.",
     "Rokchular AKSh menen Kanadaga 16-sentyabrga cheyin gastroldop ketishmek. — The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "A",
     "Тилекке каршы.",
     "Tilekke karshy. — Unfortunately."
    ]
   ],
   "qs": [
    {
     "q": "Did the concert take place?",
     "a": [
      "No",
      "no, it was cancelled"
     ]
    },
    {
     "q": "What happened to the singer?",
     "a": [
      "He fell off the stage and was injured",
      "he fell from the stage",
      "he was injured"
     ]
    },
    {
     "q": "Where was the band due to tour?",
     "a": [
      "The US and Canada",
      "USA and Canada",
      "the United States and Canada"
     ]
    }
   ]
  },
  "text": {
   "title": "Aerosmith: токтогон концерттер",
   "kind": "Article",
   "paras": [
    [
     "Гастролдогу концерттерин Аэросмит кийинкиге калтырды.",
     "Gastroldogu kontsertterin Aerosmit kiyinkige kaltyrdy. — Aerosmith have cancelled their remaining concerts on their tour."
    ],
    [
     "Рокчулар АКШ менен Канадага 16-сентябрга чейин гастролдоп кетишмек.",
     "Rokchular AKSh menen Kanadaga 16-sentyabrga cheyin gastroldop ketishmek. — The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "Солист Стивен Тайлер 5-августта ырдап жатып сахнадан кулап жаракат алгандан кийин, алар гастролун токтотушкан.",
     "Solist Stiven Tayler 5-avgustta yrdap jatyp sakhnadan kulap jarakat algandan kiyin, alar gastrolun toktotushkan. — They have cancelled the tour after lead singer Steven Tyler was injured after he fell off stage while performing on August 5."
    ]
   ],
   "qs": [
    {
     "q": "What did Aerosmith do with their concerts?",
     "a": [
      "Cancelled them",
      "postponed them",
      "they put them off"
     ]
    },
    {
     "q": "Until what date were they due to tour?",
     "a": [
      "16 September",
      "September 16"
     ]
    },
    {
     "q": "Which verb shows the plan that was not carried out?",
     "a": [
      "кетишмек"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Таасир этет, жол ачат: verbs that belong together with nouns",
  "goal": "Use the fixed noun and verb pairs that formal Kyrgyz relies on.",
  "can": [
   "Use таасир, зыян and көңүл with their own verbs",
   "Choose the right case: -га зыян тийгизүү, -дан баш тартуу, -га жол ачуу",
   "Recognise these pairs in news and reports"
  ],
  "words": [
   [
    "таасир этүү",
    "to affect, to influence",
    "phrase",
    "taasir etüü"
   ],
   [
    "зыян тийгизүү",
    "to cause damage",
    "phrase",
    "zyyan tiygizüü"
   ],
   [
    "көңүл буруу",
    "to pay attention",
    "phrase",
    "köñül buruu"
   ],
   [
    "жол ачуу",
    "to open the way to",
    "phrase",
    "jol achuu"
   ],
   [
    "баш тартуу",
    "to refuse, to give up",
    "phrase",
    "bash tartuu"
   ],
   [
    "ишке ашуу",
    "to come true, to be carried out",
    "phrase",
    "ishke ashuu"
   ],
   [
    "орун алуу",
    "to take place",
    "phrase",
    "orun aluu"
   ],
   [
    "кол коюу",
    "to sign",
    "phrase",
    "kol koyuu"
   ],
   [
    "жооп кайтаруу",
    "to reply",
    "phrase",
    "joop kaytaruu"
   ],
   [
    "көз каранды",
    "dependent",
    "adj",
    "köz karandy"
   ],
   [
    "министрлик",
    "ministry",
    "n",
    "ministrlik"
   ],
   [
    "билим берүү",
    "education",
    "phrase",
    "bilim berüü"
   ],
   [
    "технология",
    "technology",
    "n",
    "tehnologiya"
   ],
   [
    "мээ",
    "brain",
    "n",
    "mee"
   ],
   [
    "укук",
    "right (legal)",
    "n",
    "ukuk"
   ]
  ],
  "grammar": {
   "title": "Fixed noun and verb pairs: таасир этүү, жол ачуу, баш тартуу",
   "summary": "Many ideas are a noun plus a set verb: Тилекке каршы, анын кыялы ишке ашкан жок. (Sadly, his dream did not come true.)",
   "body": [
    "Learn the noun and its verb as one word. **ишке ашуу** is literally “to go over into work”, but it means “to come true”: анын кыялы **ишке ашкан жок**. **кол коюу** is “to put a hand”, that is, “to sign”: Мен буга **кол койгум келбейт**.",
    "The pair decides the case of the other noun. The thing harmed or signed takes -га: **шаттлга зыян тийгизген эмес**, **буга кол койгум келбейт**. The thing made possible also takes -га: көрүүгө жана изилдөөгө **жол ачты**.",
    "What you refuse or give up, and what you depend on, take **-дан**: укуктарынан **баш тартышат** (give up their rights); … бара турганынан **көз каранды** (depends on … ).",
    "In reports the pair is often passive: … сайттарда көп **көңүл бурулган** (much attention has been paid). Keep the noun; only the verb changes. Look out for three more in the news: санкциялар **таасир этип** жатканын (that sanctions are having an effect), **орун алган** кырсыкта (in a crash that took place), and … деп **жооп кайтарды** (replied)."
   ],
   "ex": [
    [
     "Тилекке каршы, анын кыялы ишке ашкан жок.",
     "Tilekke karshy, anyn kyyaly ishke ashkan jok. — Sadly, his dream didn't come true."
    ],
    [
     "Мен буга кол койгум келбейт.",
     "Men buga kol koygum kelbeyt. — I don't want to sign it."
    ],
    [
     "Бирок алар шаттлга зыян тийгизген эмес.",
     "Birok alar shattlga zyyan tiygizgen emes. — However, they are not thought to have caused any damage to the shuttle."
    ],
    [
     "Өзгөчө билим берүү тармагына ушул сайттарда көп көңүл бурулган.",
     "Özgöchö bilim berüü tarmagyna ushul sayttarda köp köñül burulgan. — These websites have gotten a lot of attention, especially in the education setting."
    ],
    [
     "Жаңы технологиялардын өнүгүүсү буга чейин көрүүгө мүмкүн болбогон мээнин түзүлүшүн жана процесстерин көрүүгө жана изилдөөгө жол ачты.",
     "Jañy tekhnologiyalardyn önügüüsü buga cheyin körüügö mümkün bolbogon meenin tüzülüshün jana protsessterin körüügö jana izildöögö jol achty. — The rise of new technologies allows us to see and investigate brain structures and processes never seen before."
    ],
    [
     "Көбүнчө мындай талаптар саякатчынын кайсы өлкөлөргө барып же бара турганынан көз каранды.",
     "Köbünchö mynday talaptar sayakatchynyn kaysy ölkölörgö baryp je bara turganynan köz karandy. — These requirements may often depend on what countries a traveller has visited or intends to visit."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: Sadly, his dream didn’t come true. (use ишке аш-)",
     [
      "Тилекке каршы, анын кыялы ишке ашкан жок."
     ]
    ],
    [
     "Say in Kyrgyz: I don’t want to sign it. (use бул)",
     [
      "Мен буга кол койгум келбейт.",
      "Буга кол койгум келбейт."
     ]
    ],
    [
     "Complete with “opened the way”: … процесстерин көрүүгө жана изилдөөгө ___.",
     [
      "жол ачты"
     ]
    ],
    [
     "Complete with “did not cause damage”: Бирок алар шаттлга ___.",
     [
      "зыян тийгизген эмес"
     ]
    ],
    [
     "Complete with “dependent”: … саякатчынын кайсы өлкөлөргө барып же бара турганынан ___.",
     [
      "көз каранды"
     ]
    ]
   ],
   "mistake": [
    "Мен муну кол койгум келбейт.",
    "Мен буга кол койгум келбейт.",
    "What you sign takes -га (буга), not the object ending."
   ]
  },
  "dialogue": {
   "title": "Министрликтин жообу",
   "lines": [
    [
     "A",
     "Министрлик эмне деди?",
     "Ministrlik emne dedi? — What did the ministry say?"
    ],
    [
     "B",
     "Министрлик Apple компаниясынын отчётту кийинкиге жылдырышын \"чын эле өкүнүчтүү\" деп жооп кайтарды.",
     "Ministrlik Apple kompaniyasynyn otchyottu kiyinkige jyldyryshyn \"chyn ele ökünüchtüü\" dep joop kaytardy. — The ministry responded by calling Apple's postponement of the report \"truly regrettable.\""
    ],
    [
     "A",
     "Эми буга кол коюу керек.",
     "Emi buga kol koyuu kerek. — Now this must be signed."
    ],
    [
     "B",
     "Мен буга кол койгум келбейт.",
     "Men buga kol koygum kelbeyt. — I don't want to sign it."
    ],
    [
     "A",
     "Эмне үчүн?",
     "Emne üchün? — Why?"
    ],
    [
     "B",
     "Анткени бул адамдарга таасир этет.",
     "Antkeni bul adamdarga taasir etet. — Because this affects people."
    ],
    [
     "A",
     "Туура.",
     "Tuura. — True."
    ]
   ],
   "qs": [
    {
     "q": "What did the ministry call the postponement?",
     "a": [
      "Truly regrettable",
      "regrettable"
     ]
    },
    {
     "q": "What does B not want to do?",
     "a": [
      "Sign it",
      "sign"
     ]
    },
    {
     "q": "Why not?",
     "a": [
      "It affects people",
      "because it affects people"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Албетте, чындыгында, тилекке каршы: showing your attitude",
  "goal": "Open a sentence with a phrase that tells the reader how you judge what follows.",
  "can": [
   "Present something as obvious with албетте",
   "Correct an impression with чындыгында",
   "Evaluate news with бактыга жараша and тилекке каршы"
  ],
  "words": [
   [
    "албетте",
    "of course",
    "adv",
    "albette"
   ],
   [
    "чындыгында",
    "in fact, actually",
    "adv",
    "chyndygynda"
   ],
   [
    "бактыга жараша",
    "fortunately",
    "phrase",
    "baktyga jarasha"
   ],
   [
    "тилекке каршы",
    "unfortunately",
    "phrase",
    "tilekke karshy"
   ],
   [
    "айдоочу",
    "driver",
    "n",
    "aydoocu"
   ],
   [
    "жол кыймылы",
    "traffic",
    "phrase",
    "jol kyymyly"
   ],
   [
    "жүрүм-турум",
    "behaviour",
    "n",
    "jürüm-turum"
   ],
   [
    "татаал",
    "complicated, complex",
    "adj",
    "tataal"
   ],
   [
    "тандоо",
    "choice; to choose",
    "n",
    "tandoo"
   ],
   [
    "мыкты",
    "excellent, best",
    "adj",
    "mykty"
   ],
   [
    "металл",
    "metal",
    "n",
    "metall"
   ],
   [
    "күмүш",
    "silver",
    "n",
    "kümüş"
   ],
   [
    "тажрыйба",
    "experience",
    "n",
    "tajrıyba"
   ],
   [
    "билим",
    "knowledge",
    "n",
    "bilim"
   ],
   [
    "ишендирүү",
    "to convince",
    "v",
    "ishendirüü"
   ],
   [
    "алдоо",
    "to deceive, to trick",
    "v",
    "aldoo"
   ]
  ],
  "grammar": {
   "title": "Attitude openers: албетте, чындыгында, бактыга жараша, тилекке каршы",
   "summary": "One phrase at the start colours the whole sentence: Бактыга жараша, адамдардын көпчүлүгү узак мөөнөткө башкалар менен чогуу иштөө мыкты тандоо экенин түшүнүшөт.",
   "body": [
    "**Албетте** presents the point as shared knowledge: **Албетте**, күмүш жана алтын сыяктуу металлдар да бар. It is persuasive, because it invites the reader to agree before thinking.",
    "**Чындыгында** corrects what the reader may have assumed: **Чындыгында** бул адамдарды алдап, аларды көбүрөөк төлөөгө ишендирүү ыкмасына окшош.",
    "**Бактыга жараша** and **тилекке каршы** judge the news as good or bad. Here жараша and каршы belong to the fixed phrase; take each phrase as a whole. Compare Бактыга жараша, адамдардын көпчүлүгү … and Тилекке каршы, айдоочунун жолдогу жүрүм-турумун ….",
    "They normally stand first, and most are followed by a comma. One per paragraph is usually enough: a chain of them weakens each one."
   ],
   "ex": [
    [
     "Кальций жана калий элементтери — металл. Албетте, күмүш жана алтын сыяктуу металлдар да бар.",
     "Kaltsiy jana kaliy elementteri – metall. Albette, kümüsh jana altyn syyaktuu metalldar da bar. — Elements like calcium and potassium are considered metals. Of course, there are also metals like silver and gold."
    ],
    [
     "Чындыгында бул адамдарды алдап, аларды көбүрөөк төлөөгө ишендирүү ыкмасына окшош.",
     "Chyndygynda bul adamdardy aldap, alardy köbüröök tölöögö ishendirüü ykmasyna okshosh. — It seems actually to be more a way of tricking people into believing they have to pay more."
    ],
    [
     "Бактыга жараша, адамдардын көпчүлүгү узак мөөнөткө башкалар менен чогуу иштөө мыкты тандоо экенин түшүнүшөт.",
     "Baktyga jarasha, adamdardyn köpchülügü uzak möönötkö bashkalar menen choguu ishtöö mykty tandoo ekenin tüshünüshöt. — Hopefully, most people will realise that their long term best option is to work together with others."
    ],
    [
     "Тилекке каршы, айдоочунун жолдогу жүрүм-турумун жүз пайызга алдын ала билүү мүмкүн эместигине байланыштуу жол кыймылын изилдөө татаал маселе.",
     "Tilekke karshy, aydoochunun joldogu jürüm-turumun jüz payyzga aldyn ala bilüü mümkün emestigine baylanyshtuu jol kyymylyn izildöö tataal masele. — Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "Чындыгында, үйрөнө турган бир дагы жакшы нерсе жок: Үйрөнүү берилген билим менен үйрөнүүчүнүн ортосундагы тажрыйбадан келип чыгат.",
     "Chyndygynda, üyrönö turgan bir dagy jakshy nerse jok: Üyrönüü berilgen bilim menen üyrönüüchünün ortosundagy tajryybadan kelip chygat. — In fact, there is not one good thing to learn.Learning takes place in the experience between the learner and the knowledge presented."
    ]
   ],
   "drills": [
    [
     "Which word means “of course”?",
     [
      "албетте"
     ]
    ],
    [
     "Which word means “in fact, actually”?",
     [
      "чындыгында"
     ]
    ],
    [
     "Open good news: “Fortunately, …”",
     [
      "бактыга жараша"
     ]
    ],
    [
     "Open bad news: “Unfortunately, …”",
     [
      "тилекке каршы"
     ]
    ],
    [
     "Say in Kyrgyz: Sadly, his dream didn’t come true. (use орундал-)",
     [
      "Тилекке каршы, анын кыялы орундалган жок."
     ]
    ]
   ],
   "mistake": [
    "Бактыга каршы, адамдардын көпчүлүгү түшүнүшөт.",
    "Бактыга жараша, адамдардын көпчүлүгү түшүнүшөт.",
    "The fixed phrases are бактыга жараша (fortunately) and тилекке каршы (unfortunately); do not cross them."
   ]
  },
  "dialogue": {
   "title": "Жол кыймылы",
   "lines": [
    [
     "A",
     "Эмне үчүн жол кыймылын изилдөө оор?",
     "Emne üchün jol kyymylyn izildöö oor? — Why is it hard to study traffic?"
    ],
    [
     "B",
     "Тилекке каршы, айдоочунун жолдогу жүрүм-турумун жүз пайызга алдын ала билүү мүмкүн эместигине байланыштуу жол кыймылын изилдөө татаал маселе.",
     "Tilekke karshy, aydoochunun joldogu jürüm-turumun jüz payyzga aldyn ala bilüü mümkün emestigine baylanyshtuu jol kyymylyn izildöö tataal masele. — Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "A",
     "Анда эмне кылуу керек?",
     "Anda emne kyluu kerek? — Then what should be done?"
    ],
    [
     "B",
     "Чогуу иштөө керек.",
     "Choguu ishtöö kerek. — One has to work together."
    ],
    [
     "A",
     "Бул оор.",
     "Bul oor. — That is hard."
    ],
    [
     "B",
     "Бактыга жараша, адамдардын көпчүлүгү узак мөөнөткө башкалар менен чогуу иштөө мыкты тандоо экенин түшүнүшөт.",
     "Baktyga jarasha, adamdardyn köpchülügü uzak möönötkö bashkalar menen choguu ishtöö mykty tandoo ekenin tüshünüshöt. — Hopefully, most people will realise that their long term best option is to work together with others."
    ],
    [
     "A",
     "Албетте.",
     "Albette. — Of course."
    ]
   ],
   "qs": [
    {
     "q": "Why is it hard to study traffic?",
     "a": [
      "Drivers’ behaviour cannot be fully predicted",
      "driver behaviour is unpredictable",
      "you cannot predict drivers"
     ]
    },
    {
     "q": "What does B say has to be done?",
     "a": [
      "Work together",
      "working together"
     ]
    },
    {
     "q": "What do most people realise, according to B?",
     "a": [
      "That working together is the best choice",
      "working together is best",
      "it is best to work with others"
     ]
    }
   ]
  }
 }
]);
