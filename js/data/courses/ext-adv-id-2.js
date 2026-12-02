import { advBlock } from './_adv.js';

// Indonesian B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ID_2 = advBlock('id', 36, [
 {
  "level": "A1",
  "title": "Mobil baru: describing things",
  "goal": "Describe things and people by colour, size, age and quality, placing the adjective after the noun.",
  "can": [
   "Put an adjective after its noun: mobil baru, apel merah, gedung tinggi",
   "Say what colour something is with berwarna: Bendera itu berwarna hijau",
   "Make a description stronger with sangat (before) or banget (after, casual)"
  ],
  "words": [
   [
    "merah",
    "red",
    "adj"
   ],
   [
    "hijau",
    "green",
    "adj"
   ],
   [
    "baru",
    "new",
    "adj"
   ],
   [
    "tua",
    "old",
    "adj"
   ],
   [
    "muda",
    "young",
    "adj"
   ],
   [
    "besar",
    "big",
    "adj"
   ],
   [
    "tinggi",
    "tall, high",
    "adj"
   ],
   [
    "tebal",
    "thick",
    "adj"
   ],
   [
    "berwarna",
    "to be coloured, to have the colour",
    "v"
   ],
   [
    "sangat",
    "very",
    "adv"
   ],
   [
    "banget",
    "so, really (casual)",
    "adv"
   ],
   [
    "cantik",
    "pretty",
    "adj"
   ],
   [
    "tampan",
    "handsome",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Adjectives: after the noun, no word for is",
   "summary": "The adjective follows the noun it describes: Aku punya mobil baru means I have a new car.",
   "body": [
    "In Indonesian the describing word comes **after** the noun, the reverse of English. A new car is **mobil baru** (car new): **Aku punya mobil baru.** means I have a new car. In the same way a red apple is **apel merah**: **Tornike memakan apel merah.** (Tornike ate a red apple.) This noun-then-adjective order is a documented feature of Indonesian.",
    "There is no word for is before an adjective. You simply put the adjective after the thing you are describing: **Buku itu merah.** (The book is red.) and **Tom masih muda.** (Tom is still young.) Adverbs such as **sangat** sit between the two: **Pria ini benar-benar sangat tua.** (This man is very, very old.)",
    "To name the colour of something you can also use **berwarna** (to have the colour) followed by the colour word: **Bendera itu berwarna hijau.** (The flag is green.) and **Mengapa darah berwarna merah?** (Why is blood red?)",
    "To say very, put **sangat** before the adjective: **Esnya sangat tebal.** (The ice is very thick.) and **Tom sangat tampan.** (Tom is so handsome.) In casual speech people put **banget** after the adjective instead: **Mary cantik banget.** (Mary is so pretty.) and the exclamation **Besar banget!** (It's so big!)",
    "A noun with its adjective can be counted, located or pointed at as one unit. In **Ada banyak gedung tinggi di kota itu.** (There are many tall buildings in that town.) the phrase **gedung tinggi** (tall buildings) stays together, and in **Aku membeli sebuah mobil sport merah.** (I bought a red sports car.) the colour comes last."
   ],
   "ex": [
    [
     "Aku punya mobil baru.",
     "I have a new car."
    ],
    [
     "Tornike memakan apel merah.",
     "Tornike ate a red apple."
    ],
    [
     "Bendera itu berwarna hijau.",
     "The flag is green."
    ],
    [
     "Ada banyak gedung tinggi di kota itu.",
     "There are many tall buildings in that town."
    ],
    [
     "Pria ini benar-benar sangat tua.",
     "This man is very, very old."
    ],
    [
     "Mary cantik banget.",
     "Mary is so pretty."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian, using aku: I have a new car.",
     [
      "Aku punya mobil baru."
     ]
    ],
    [
     "Say in Indonesian: The book is red.",
     [
      "Buku itu merah."
     ]
    ],
    [
     "Say in Indonesian, using berwarna: The flag is green.",
     [
      "Bendera itu berwarna hijau."
     ]
    ],
    [
     "Say in Indonesian, using sangat: The ice is very thick.",
     [
      "Esnya sangat tebal."
     ]
    ],
    [
     "Say in casual Indonesian, using banget: Mary is so pretty.",
     [
      "Mary cantik banget."
     ]
    ],
    [
     "Say in Indonesian: Tom is still young.",
     [
      "Tom masih muda."
     ]
    ]
   ],
   "mistake": [
    "Aku punya baru mobil.",
    "Aku punya mobil baru.",
    "The adjective comes after the noun in Indonesian, so a new car is mobil baru, not baru mobil."
   ]
  },
  "dialogue": {
   "title": "A new car",
   "lines": [
    [
     "A",
     "Aku membeli sebuah mobil baru.",
     "I bought a new car."
    ],
    [
     "B",
     "Boleh saya lihat?",
     "May I look at it?"
    ],
    [
     "A",
     "Tentu saja.",
     "Certainly."
    ],
    [
     "B",
     "Apa mobilnya merah?",
     "Is the car red?"
    ],
    [
     "A",
     "Ya! Aku membeli sebuah mobil sport merah.",
     "Yes! I bought a red sports car."
    ],
    [
     "B",
     "Besar banget!",
     "It's so big!"
    ],
    [
     "A",
     "Ya, mobil ini sangat besar.",
     "Yes, this car is very big."
    ],
    [
     "B",
     "Kamu pasti sangat bangga dengan dirimu.",
     "You should be very proud of yourself."
    ]
   ],
   "qs": [
    {
     "q": "What did A buy?",
     "a": [
      "A red sports car",
      "A new car"
     ]
    },
    {
     "q": "What colour is the car?",
     "a": [
      "Red",
      "It is red"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe three things you own or can see around you: say what each thing is, what colour it is and whether it is new, old, big or tall. Use one casual sentence with banget.",
   "sub": "A good answer puts every adjective after its noun, uses berwarna or a plain colour word, and uses sangat before an adjective and banget after one.",
   "use": [
    "baru",
    "merah",
    "sangat"
   ],
   "model": [
    "Aku membeli sebuah mobil sport merah. Mobil itu sangat besar. Saya membeli mesin jahit baru. Ada banyak gedung tinggi di kota itu. Besar banget!",
    "Each adjective follows its noun (mobil sport merah, mesin jahit baru, gedung tinggi), and sangat and banget are placed correctly."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Surat dan telepon: messages and letters",
  "goal": "Thank someone for a message, say who a letter is for, and explain that a phone is not working.",
  "can": [
   "Thank someone for something with Terima kasih atas …",
   "Say who something is for with untuk Tom and untukmu, and how to do something with cara + verb",
   "Report phone problems: Teleponnya rusak, Teleponnya tidak berdering"
  ],
  "words": [
   [
    "surat",
    "letter",
    "n"
   ],
   [
    "telepon",
    "telephone",
    "n"
   ],
   [
    "kartu pos",
    "postcard",
    "n"
   ],
   [
    "menghubungi",
    "to contact",
    "v"
   ],
   [
    "rusak",
    "broken, out of order",
    "adj"
   ],
   [
    "berdering",
    "to ring",
    "v"
   ],
   [
    "atas",
    "for (after terima kasih)",
    "prep"
   ],
   [
    "untukmu",
    "for you",
    "phrase"
   ],
   [
    "indah",
    "beautiful",
    "adj"
   ],
   [
    "cara",
    "way, how to",
    "n"
   ],
   [
    "sampai jumpa",
    "see you",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Thanking, writing to and reaching people: atas, untuk, cara",
   "summary": "Thank someone for a thing with terima kasih atas: Terima kasih atas kartu posmu yang sangat indah means Thank you for your beautiful postcard.",
   "body": [
    "To thank someone for a particular thing, put **atas** after **terima kasih** and then the thing: **Terima kasih atas kartu posmu yang sangat indah.** (Thank you for your beautiful postcard.) Here **kartu posmu** is your postcard, with **-mu** meaning your, and **yang sangat indah** describes it.",
    "To say who a letter or a thing is for, use **untuk** before the person: **Aku menulis surat untuk Tom.** (I'm writing a letter to Tom.) With you, **-mu** joins on to make **untukmu**: **Ini mungkin untukmu.** (This is probably for you.)",
    "To say how to do something, put **cara** (way) before the verb: **Kita bahkan tidak tahu cara menghubungi Tom.** (We don't even know how to contact Tom.) The verb **menghubungi** means to contact.",
    "Phone problems are reported with **-nya** on **telepon**, meaning the phone: **Teleponnya rusak.** (The phone is out of order.) and **Teleponnya tidak berdering.** (The phone didn't ring.) To ask formally whether a reply has come, use **Sudahkah Anda mendapat balasan?** (Have you had a reply?)"
   ],
   "ex": [
    [
     "Terima kasih atas kartu posmu yang sangat indah.",
     "Thank you for your beautiful postcard."
    ],
    [
     "Aku menulis surat untuk Tom.",
     "I'm writing a letter to Tom."
    ],
    [
     "Kita bahkan tidak tahu cara menghubungi Tom.",
     "We don't even know how to contact Tom."
    ],
    [
     "Teleponnya rusak.",
     "The phone is out of order."
    ],
    [
     "Teleponnya tidak berdering.",
     "The phone didn't ring."
    ],
    [
     "Sudahkah Anda mendapat balasan?",
     "Have you had a reply?"
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: Thank you for your beautiful postcard.",
     [
      "Terima kasih atas kartu posmu yang sangat indah."
     ]
    ],
    [
     "Say in Indonesian, using aku: I'm writing a letter to Tom.",
     [
      "Aku menulis surat untuk Tom."
     ]
    ],
    [
     "Say in Indonesian: The phone is out of order.",
     [
      "Teleponnya rusak."
     ]
    ],
    [
     "Say in Indonesian: The phone didn't ring.",
     [
      "Teleponnya tidak berdering."
     ]
    ],
    [
     "Ask formally in Indonesian, using Anda: Have you had a reply?",
     [
      "Sudahkah Anda mendapat balasan?"
     ]
    ],
    [
     "Say in Indonesian: This is probably for you.",
     [
      "Ini mungkin untukmu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "No reply from Tom",
   "lines": [
    [
     "A",
     "Sudahkah kamu mendapat balasan?",
     "Have you had a reply?"
    ],
    [
     "B",
     "Belum. Teleponnya tidak berdering.",
     "Not yet. The phone didn't ring."
    ],
    [
     "A",
     "Mungkin teleponnya rusak.",
     "Maybe the phone is out of order."
    ],
    [
     "B",
     "Kita bahkan tidak tahu cara menghubungi Tom.",
     "We don't even know how to contact Tom."
    ],
    [
     "A",
     "Aku menulis surat untuk Tom.",
     "I'm writing a letter to Tom."
    ],
    [
     "B",
     "Terima kasih. Ini mungkin untukmu.",
     "Thank you. This is probably for you."
    ],
    [
     "A",
     "Kartu pos dari Mary!",
     "A postcard from Mary!"
    ]
   ],
   "qs": [
    {
     "q": "Why have they had no reply from Tom?",
     "a": [
      "The phone didn't ring",
      "The phone may be out of order"
     ]
    },
    {
     "q": "What does A do to reach Tom?",
     "a": [
      "Writes a letter to Tom",
      "A writes him a letter"
     ]
    },
    {
     "q": "What does B give A?",
     "a": [
      "A postcard from Mary",
      "A postcard"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter from Tokyo",
   "kind": "Letter",
   "paras": [
    [
     "Terima kasih atas kartu posmu yang sangat indah. Saya datang dari Australia. Namun sekarang saya tinggal di Tokyo.",
     "Thank you for your beautiful postcard. I come from Australia. But now I live in Tokyo."
    ],
    [
     "Teleponnya rusak. Makanya aku menulis surat untukmu. Kita bahkan tidak tahu cara menghubungi Tom.",
     "The phone is out of order. That's why I'm writing a letter to you. We don't even know how to contact Tom."
    ],
    [
     "Apa kau ingin pergi jalan-jalan ke luar negeri? Silakan datang ke Tokyo. Sampai jumpa!",
     "Would you like to travel abroad? Do come to Tokyo. See you!"
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer live now?",
     "a": [
      "In Tokyo",
      "Tokyo"
     ]
    },
    {
     "q": "Why does the writer send a letter instead of phoning?",
     "a": [
      "The phone is out of order",
      "Because the phone is broken"
     ]
    },
    {
     "q": "What does the writer invite the reader to do?",
     "a": [
      "Come to Tokyo",
      "Travel abroad to Tokyo"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend who sent you a postcard. Thank them for it, say where you live now, explain why you are writing instead of phoning, and invite them to visit.",
   "sub": "A good answer opens with Terima kasih atas …, uses untukmu or untuk + a name, gives a reason with makanya, and closes with an invitation and a goodbye.",
   "use": [
    "surat",
    "atas",
    "untukmu"
   ],
   "model": [
    "Terima kasih atas kartu posmu yang sangat indah. Namun sekarang saya tinggal di Tokyo. Teleponnya rusak. Makanya aku menulis surat untukmu. Silakan datang ke Tokyo. Sampai jumpa!",
    "The model thanks with atas, explains the reason with makanya, says who the letter is for with untukmu and ends with an invitation."
   ]
  }
 }
]);
