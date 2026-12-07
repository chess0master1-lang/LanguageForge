import { advBlock } from './_adv.js';

// Indonesian B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ID_4 = advBlock('id', 40, [
 {
  "level": "A1",
  "title": "Keluarga saya: family and people",
  "goal": "Introduce your family, say who is older or younger, and give ages.",
  "can": [
   "Say what family you have with punya: Saya punya dua adik",
   "Tell kakak (older) from adik (younger)",
   "Give an age with umur … tahun"
  ],
  "words": [
   [
    "ayah",
    "father",
    "n"
   ],
   [
    "ibu",
    "mother",
    "n"
   ],
   [
    "orang tua",
    "parents",
    "n"
   ],
   [
    "kakak",
    "older brother or sister",
    "n"
   ],
   [
    "adik",
    "younger brother or sister",
    "n"
   ],
   [
    "saudara",
    "sibling, relative",
    "n"
   ],
   [
    "anak perempuan",
    "girl, daughter",
    "n"
   ],
   [
    "anak laki-laki",
    "boy, son",
    "n"
   ],
   [
    "suami",
    "husband",
    "n"
   ],
   [
    "istri",
    "wife",
    "n"
   ],
   [
    "paman",
    "uncle",
    "n"
   ],
   [
    "bibi",
    "aunt",
    "n"
   ],
   [
    "kakek",
    "grandfather",
    "n"
   ],
   [
    "nenek",
    "grandmother",
    "n"
   ],
   [
    "punya",
    "to have, to own",
    "v"
   ],
   [
    "umur",
    "age",
    "n"
   ]
  ],
  "grammar": {
   "title": "Family: punya, seorang, kakak and adik",
   "summary": "Say who is in your family with punya: Aku punya seorang anak perempuan. (I have a daughter.)",
   "body": [
    "Put **punya** (to have) after the person: **Dia punya dua saudara laki-laki dan satu saudara perempuan.** The word is the same for I, you, he and they. Ask **Apa kamu punya anak?** and say no with **tidak punya**.",
    "Indonesian sorts brothers and sisters by age, not by sex. **Kakak** is older than you and **adik** is younger. Add **perempuan** (female) or **laki-laki** (male) only if it matters: **Kakak perempuan saya cantik.**",
    "For one person, use **seorang**: **Aku punya seorang anak perempuan.** With a bigger number you can add **orang**: **Kamu punya tiga orang anak.** You can also leave it out: **Dia mempunyai sepuluh anak.** Here **mempunyai** is a more formal way to say **punya**.",
    "To introduce someone, say **Ini** and the person: **Ini paman saya.** For age, say **Umur saya enam belas tahun.** The owner (saya) comes after the noun."
   ],
   "ex": [
    [
     "Aku punya seorang anak perempuan.",
     "I have a daughter."
    ],
    [
     "Dia punya dua saudara laki-laki dan satu saudara perempuan.",
     "He has two brothers and one sister."
    ],
    [
     "Kakak perempuan saya cantik.",
     "My older sister is beautiful."
    ],
    [
     "Ini paman saya.",
     "This is my uncle."
    ],
    [
     "Kamu punya tiga orang anak.",
     "You have three children."
    ],
    [
     "Umur saya enam belas tahun.",
     "I am sixteen years old."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: This is my uncle. (use saya)",
     [
      "Ini paman saya."
     ]
    ],
    [
     "Say in Indonesian: This is my husband. (use saya)",
     [
      "Ini suami saya."
     ]
    ],
    [
     "Say in Indonesian: Do you have any children? (to a friend, starting with Apa)",
     [
      "Apa kamu punya anak?",
      "Apakah kamu punya anak?"
     ]
    ],
    [
     "Say in Indonesian: I have a daughter. (use aku and seorang)",
     [
      "Aku punya seorang anak perempuan."
     ]
    ],
    [
     "Say in Indonesian: My older sister is beautiful. (use saya)",
     [
      "Kakak perempuan saya cantik."
     ]
    ],
    [
     "Say in Indonesian: I am sixteen years old. (start with Umur)",
     [
      "Umur saya enam belas tahun."
     ]
    ]
   ],
   "mistake": [
    "saya paman",
    "paman saya",
    "The owner comes after the noun: paman saya is “my uncle”, while saya paman means “I am an uncle”."
   ]
  },
  "dialogue": {
   "title": "Foto keluarga",
   "lines": [
    [
     "A",
     "Ini foto keluarga saya.",
     "This is a photo of my family."
    ],
    [
     "B",
     "Siapa ini?",
     "Who is this?"
    ],
    [
     "A",
     "Ini orang tua saya. Ini ayah saya, dan ini ibu saya.",
     "These are my parents. This is my father, and this is my mother."
    ],
    [
     "B",
     "Apakah Anda punya kakak?",
     "Do you have an older brother or sister?"
    ],
    [
     "A",
     "Tidak, saya punya dua adik perempuan.",
     "No, I have two younger sisters."
    ],
    [
     "B",
     "Siapa anak laki-laki ini?",
     "Who is this boy?"
    ],
    [
     "A",
     "Itu anak paman saya. Umurnya delapan tahun.",
     "That is my uncle’s child. He is eight years old."
    ]
   ],
   "qs": [
    {
     "q": "How many younger sisters does A have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "Whose child is the boy?",
     "a": [
      "A’s uncle’s",
      "the uncle’s",
      "his uncle’s",
      "uncle"
     ]
    }
   ]
  },
  "text": {
   "title": "Keluarga Budi",
   "kind": "Story",
   "paras": [
    [
     "Nama saya Budi. Umur saya dua puluh tahun. Ini keluarga saya.",
     "My name is Budi. I am twenty years old. This is my family."
    ],
    [
     "Ayah saya guru dan ibu saya dokter. Saya punya seorang kakak perempuan dan dua adik laki-laki. Kakak saya sudah menikah dan punya seorang anak.",
     "My father is a teacher and my mother is a doctor. I have one older sister and two younger brothers. My sister is married and has one child."
    ],
    [
     "Kakek dan nenek saya juga tinggal di rumah kami. Paman saya dan istrinya tinggal di Bandung. Saya sayang keluarga saya.",
     "My grandfather and grandmother live in our house too. My uncle and his wife live in Bandung. I love my family."
    ]
   ],
   "qs": [
    {
     "q": "What is Budi’s mother’s job?",
     "a": [
      "doctor",
      "she is a doctor",
      "a doctor"
     ]
    },
    {
     "q": "Who else lives in Budi’s house?",
     "a": [
      "his grandparents",
      "his grandfather and grandmother",
      "grandparents"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your family: who is in it, who is older or younger than you, and how old someone is.",
   "sub": "Uses punya for having family, kakak or adik for siblings, and umur for an age.",
   "use": [
    "punya",
    "kakak",
    "umur"
   ],
   "model": [
    "Nama saya Sari. Saya punya seorang kakak laki-laki dan dua adik perempuan. Kakak saya dokter. Umur kakak saya tiga puluh tahun. Paman dan bibi saya tinggal di Jakarta. Kakek dan nenek saya tinggal di rumah kami.",
    "Short sentences with punya and umur, and the owner always after the noun: kakak saya."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Menginap di hotel: staying at a hotel",
  "goal": "Get a hotel room, say how long you will stay, and describe where you stayed.",
  "can": [
   "Ask Apakah ada kamar kosong?",
   "Say how long with selama: selama dua malam",
   "Join two ideas with tempat: hotel tempat kami menginap"
  ],
  "words": [
   [
    "hotel",
    "hotel",
    "n"
   ],
   [
    "menginap",
    "to stay the night",
    "v"
   ],
   [
    "semalam",
    "one night; last night",
    "adv"
   ],
   [
    "kamar kosong",
    "free room",
    "phrase"
   ],
   [
    "selama",
    "for, during (a length of time)",
    "prep"
   ],
   [
    "liburan",
    "holiday",
    "n"
   ],
   [
    "pantai",
    "beach",
    "n"
   ],
   [
    "kunci",
    "key, lock",
    "n"
   ],
   [
    "pemandangan",
    "view, scenery",
    "n"
   ],
   [
    "sarapan",
    "breakfast; to have breakfast",
    "n"
   ],
   [
    "membayar",
    "to pay",
    "v"
   ],
   [
    "kartu kredit",
    "credit card",
    "n"
   ],
   [
    "lantai",
    "floor",
    "n"
   ],
   [
    "seminggu",
    "a week, one week",
    "n"
   ],
   [
    "tempat",
    "place; where",
    "n"
   ]
  ],
  "grammar": {
   "title": "Length of stay and place: selama, semalam, tempat",
   "summary": "Use selama for a length of time: Saya tinggal di sana selama empat minggu. (I stayed there for four weeks.)",
   "body": [
    "**Selama** comes before a length of time and means “for”: **Saya tinggal di sana selama empat minggu.** It works for the future too: **Saya akan tinggal di sini selama beberapa bulan.**",
    "**Semalam** is **se-** (one) plus **malam** (night). After **menginap** it means one night: **Saya ingin menginap semalam.** In other sentences it often means last night: **Mimpiku semalam aneh.** (Last night I had a strange dream.)",
    "**Tempat** means place. After the name of a place, it also joins two ideas, like “where”: **Ini adalah hotel tempat kami selalu menginap.**",
    "To ask for a room, use **ada**: **Apakah ada kamar kosong di hotel ini?** To say what you would like, put **ingin** before the verb: **Saya ingin menginap semalam.**"
   ],
   "ex": [
    [
     "Apakah ada kamar kosong di hotel ini?",
     "Is there a free room in this hotel?"
    ],
    [
     "Saya ingin menginap semalam.",
     "I would like to stay for one night."
    ],
    [
     "Saya tinggal di sana selama empat minggu.",
     "I stayed there for four weeks."
    ],
    [
     "Ini adalah hotel tempat kami selalu menginap.",
     "This is the hotel where we always stay."
    ],
    [
     "Pemandangan dari hotel sangat indah.",
     "The view from the hotel was very beautiful."
    ],
    [
     "Ke mana Anda akan pergi liburan?",
     "Where will you go on holiday?"
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: I would like to stay for one night. (use saya and semalam)",
     [
      "Saya ingin menginap semalam."
     ]
    ],
    [
     "Ask in Indonesian: Is there a free room in this hotel?",
     [
      "Apakah ada kamar kosong di hotel ini?",
      "Ada kamar kosong di hotel ini?"
     ]
    ],
    [
     "Say in Indonesian: I stayed there for four weeks. (use saya tinggal)",
     [
      "Saya tinggal di sana selama empat minggu."
     ]
    ],
    [
     "Say in Indonesian: We always stay in this hotel. (use kami)",
     [
      "Kami selalu menginap di hotel ini."
     ]
    ],
    [
     "Ask a guest politely in Indonesian: Do you want to pay with a credit card? (use Anda)",
     [
      "Apakah Anda ingin membayar dengan kartu kredit?"
     ]
    ],
    [
     "Say in Indonesian: The view from the hotel was very beautiful.",
     [
      "Pemandangan dari hotel sangat indah."
     ]
    ]
   ],
   "mistake": [
    "hotel di mana kami menginap",
    "hotel tempat kami menginap",
    "In careful Indonesian, di mana asks a question; the link after a place is tempat."
   ]
  },
  "dialogue": {
   "title": "Di hotel",
   "lines": [
    [
     "A",
     "Selamat malam, Bu. Ada yang bisa saya bantu?",
     "Good evening, madam. Can I help you?"
    ],
    [
     "B",
     "Selamat malam. Apakah ada kamar kosong di hotel ini?",
     "Good evening. Is there a free room in this hotel?"
    ],
    [
     "A",
     "Ada, Bu. Ibu ingin menginap berapa malam?",
     "Yes, madam. How many nights would you like to stay?"
    ],
    [
     "B",
     "Saya ingin menginap selama dua malam. Jam berapa sarapan?",
     "I would like to stay for two nights. What time is breakfast?"
    ],
    [
     "A",
     "Sarapan mulai pukul tujuh. Apakah Ibu ingin membayar dengan kartu kredit?",
     "Breakfast starts at seven. Would you like to pay by credit card?"
    ],
    [
     "B",
     "Ya. Ini kartu saya.",
     "Yes. Here is my card."
    ],
    [
     "A",
     "Terima kasih, Bu. Ini kunci kamar Ibu. Kamarnya di lantai tiga.",
     "Thank you, madam. Here is your room key. The room is on the third floor."
    ]
   ],
   "qs": [
    {
     "q": "How many nights will the guest stay?",
     "a": [
      "two",
      "2",
      "two nights"
     ]
    },
    {
     "q": "Which floor is the room on?",
     "a": [
      "third",
      "the third floor",
      "3",
      "three"
     ]
    }
   ]
  },
  "text": {
   "title": "Liburan di pantai",
   "kind": "Letter",
   "paras": [
    [
     "Hai, Dewi! Aku sedang liburan di Bali. Aku menginap di sebuah hotel kecil di dekat pantai.",
     "Hi Dewi! I am on holiday in Bali. I am staying in a small hotel near the beach."
    ],
    [
     "Kamarku di lantai dua dan pemandangan dari jendela sangat indah. Setiap pagi aku sarapan di hotel, lalu pergi ke pantai. Kemarin hujan, jadi aku membaca buku di kamar.",
     "My room is on the second floor and the view from the window is very beautiful. Every morning I have breakfast at the hotel, then go to the beach. Yesterday it rained, so I read a book in my room."
    ],
    [
     "Aku akan tinggal di sini selama seminggu. Aku pulang hari Minggu. Sampai jumpa!",
     "I will stay here for a week. I am coming home on Sunday. See you!"
    ]
   ],
   "qs": [
    {
     "q": "Why did the writer stay in the room yesterday?",
     "a": [
      "it rained",
      "because it rained",
      "rain"
     ]
    },
    {
     "q": "How long will the writer stay?",
     "a": [
      "a week",
      "one week"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 6–8 sentences to a friend about a hotel where you are staying: where it is, how long you will stay, the room, the view and what you do each day.",
   "sub": "Uses menginap, selama with a length of time, and one sentence describing the view.",
   "use": [
    "menginap",
    "selama",
    "pemandangan"
   ],
   "model": [
    "Hai, Rina! Aku sedang liburan di Yogyakarta. Aku menginap di sebuah hotel di dekat stasiun. Kamarku kecil, tetapi pemandangan dari jendela sangat indah. Aku akan tinggal di sini selama tiga malam. Setiap pagi aku sarapan di hotel, lalu berjalan kaki ke pasar. Besok aku ingin pergi ke museum. Sampai jumpa hari Senin!",
    "It keeps to aku with a friend, gives the length of stay with selama and orders the day with lalu."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite or informal? Saya and Anda, aku and kamu",
  "goal": "Ask for things politely from a stranger and informally from a friend, without mixing the two styles.",
  "can": [
   "Ask a stranger politely: Boleh saya melihat SIM Anda?",
   "Ask a friend informally: Bolehkah aku meminjam pisaumu?",
   "Add Pak or Bu for an older person"
  ],
  "words": [
   [
    "permisi",
    "excuse me",
    "phrase"
   ],
   [
    "maaf",
    "sorry",
    "phrase"
   ],
   [
    "boleh",
    "may, be allowed",
    "v"
   ],
   [
    "bolehkah",
    "may …? (asking permission)",
    "v"
   ],
   [
    "sebentar",
    "for a moment",
    "adv"
   ],
   [
    "bertanya",
    "to ask (a question)",
    "v"
   ],
   [
    "meminjam",
    "to borrow",
    "v"
   ],
   [
    "mengajak",
    "to invite along",
    "v"
   ],
   [
    "pisau",
    "knife",
    "n"
   ],
   [
    "formulir",
    "form (to fill in)",
    "n"
   ],
   [
    "alamat",
    "address",
    "n"
   ],
   [
    "SIM",
    "driving licence",
    "n"
   ],
   [
    "dengan senang hati",
    "with pleasure",
    "phrase"
   ],
   [
    "tanda tangan",
    "signature; to sign",
    "n"
   ],
   [
    "tidak apa-apa",
    "it’s all right",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite and informal requests: saya with Anda, aku with -mu",
   "summary": "Keep the words for I and you in one style: Boleh saya melihat SIM Anda? (May I see your driving licence?) is polite.",
   "body": [
    "With strangers, officials and customers, use **saya** for I and **Anda** for you: **Boleh saya melihat SIM Anda?** “Your” is also **Anda**, after the noun. **Anda** always has a capital letter.",
    "With friends, use **aku** for I and **kamu** for you. “Your” is **-mu**, joined to the noun: **Bolehkah aku meminjam pisaumu?** (pisau + mu). Choose one style for a person and stay in it.",
    "For an older man add **Pak**, and for an older woman add **Bu**: **Siapa nama Anda, Pak?** People often use **Bapak** or **Ibu** in place of **Anda**: **Bapak mau makan apa?** (What would you like to eat, sir?)",
    "**Boleh** asks permission, and **-kah** only marks the question. The words for I and you show the style: a friend says **Bolehkah aku**, a stranger says **Bolehkah saya**. To invite someone politely to do something, start with **Silakan**: **Silakan tulis nama dan alamat Anda.**"
   ],
   "ex": [
    [
     "Boleh saya melihat SIM Anda?",
     "May I see your driving licence? (polite)"
    ],
    [
     "Bolehkah aku meminjam pisaumu?",
     "May I borrow your knife? (to a friend)"
    ],
    [
     "Siapa nama Anda, Pak?",
     "What is your name, sir? (polite)"
    ],
    [
     "Boleh aku mengajak Tom?",
     "Can I bring Tom along? (to a friend)"
    ],
    [
     "Silakan tulis nama dan alamat Anda.",
     "Please write your name and address. (polite)"
    ],
    [
     "Dengan senang hati saya akan membantu Anda.",
     "I will be pleased to help you. (polite)"
    ]
   ],
   "drills": [
    [
     "A police officer speaks to a driver. Say in Indonesian: May I see your driving licence? (use Anda)",
     [
      "Boleh saya melihat SIM Anda?",
      "Bolehkah saya melihat SIM Anda?"
     ]
    ],
    [
     "Speak to a close friend. Say in Indonesian: May I borrow your knife? (use aku)",
     [
      "Bolehkah aku meminjam pisaumu?",
      "Boleh aku meminjam pisaumu?"
     ]
    ],
    [
     "Speak to an older man you do not know. Ask in Indonesian: What is your name, sir? (use Anda)",
     [
      "Siapa nama Anda, Pak?"
     ]
    ],
    [
     "Speak to a customer. Say in Indonesian: Please write your name and address. (start with Silakan)",
     [
      "Silakan tulis nama dan alamat Anda."
     ]
    ],
    [
     "Speak to a customer. Say in Indonesian: Please fill in this form. (start with Silakan)",
     [
      "Silakan isi formulir ini."
     ]
    ],
    [
     "Speak to a friend. Ask in Indonesian: Can I bring Tom along? (use aku and mengajak)",
     [
      "Boleh aku mengajak Tom?",
      "Bolehkah aku mengajak Tom?"
     ]
    ]
   ],
   "mistake": [
    "Maaf, Pak, boleh aku melihat tiketmu?",
    "Maaf, Pak, boleh saya melihat tiket Anda?",
    "Aku and -mu belong with friends; Pak needs saya and Anda (or Bapak)."
   ]
  },
  "dialogue": {
   "title": "Di kantor, lalu di rumah teman",
   "lines": [
    [
     "A",
     "Permisi, Bu. Boleh saya bertanya sebentar?",
     "Excuse me, madam. May I ask something for a moment?"
    ],
    [
     "B",
     "Silakan, Pak.",
     "Please do, sir."
    ],
    [
     "A",
     "Saya harus tanda tangan di mana?",
     "Where should I sign?"
    ],
    [
     "B",
     "Di sini, Pak. Silakan tulis nama dan alamat Bapak juga.",
     "Here, sir. Please write your name and address too."
    ],
    [
     "C",
     "Hai, Andi! Dari mana kamu?",
     "Hi, Andi! Where have you been?"
    ],
    [
     "A",
     "Dari kantor. Maaf, aku terlambat. Boleh aku minta air?",
     "At the office. Sorry I’m late. Can I have some water?"
    ],
    [
     "C",
     "Tentu saja. Ayo, masuk!",
     "Of course. Come on in!"
    ]
   ],
   "qs": [
    {
     "q": "What else must Andi write besides signing?",
     "a": [
      "his name and address",
      "name and address"
     ]
    },
    {
     "q": "Which word for I does Andi use with his friend?",
     "a": [
      "aku"
     ]
    }
   ]
  },
  "text": {
   "title": "Tiga pesan",
   "kind": "Letter",
   "paras": [
    [
     "Selamat pagi, Bu Sari. Saya mohon maaf, saya tidak bisa datang ke kantor Ibu hari ini karena saya sakit. Bolehkah saya datang besok pagi?",
     "Good morning, Mrs Sari. I apologise, I cannot come to your office today because I am ill. May I come tomorrow morning?"
    ],
    [
     "Selamat pagi, Pak Budi. Tidak apa-apa. Silakan datang besok pukul sembilan.",
     "Good morning, Mr Budi. That is all right. Please come tomorrow at nine."
    ],
    [
     "Hai, Rina! Maaf, aku tidak bisa datang ke rumahmu malam ini. Aku sakit. Boleh aku datang hari Sabtu?",
     "Hi Rina! Sorry, I can’t come to your house tonight. I’m ill. Can I come on Saturday?"
    ]
   ],
   "qs": [
    {
     "q": "When should Budi come to the office?",
     "a": [
      "tomorrow at nine",
      "tomorrow at 9",
      "at nine tomorrow"
     ]
    },
    {
     "q": "Which of Budi’s messages is informal: the one to Sari or the one to Rina?",
     "a": [
      "Rina",
      "the one to Rina"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at an office counter. An older man you have never met comes to you. Politely ask him his name.",
    "criteria": [
     "Uses Anda (or Bapak), not kamu",
     "Adds Pak"
    ],
    "model": [
     "Siapa nama Anda, Pak?",
     "What is your name, sir?"
    ],
    "evidence": [
     "Boleh saya melihat SIM Anda?",
     "May I see your driving licence?"
    ]
   },
   {
    "prompt": "You are cooking at a close friend’s house and need a knife. Ask to borrow your friend’s knife.",
    "criteria": [
     "Uses aku, not saya",
     "Uses -mu for “your”"
    ],
    "model": [
     "Bolehkah aku meminjam pisaumu?",
     "May I borrow your knife?"
    ],
    "evidence": [
     "Boleh aku mengajak Tom?",
     "Can I bring Tom along?"
    ]
   },
   {
    "prompt": "You work in a bank. A new customer needs to give you personal details. Politely invite her to write her name and address.",
    "criteria": [
     "Starts with Silakan",
     "Uses Anda (or Ibu), not -mu"
    ],
    "model": [
     "Silakan tulis nama dan alamat Anda.",
     "Please write your name and address."
    ],
    "evidence": [
     "Silakan isi formulir ini.",
     "Please fill in this form."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Dulu, sekarang, semakin: habits and change",
  "goal": "Describe how your life, habits and surroundings have changed.",
  "can": [
   "Say what used to happen with dulu",
   "Say what has stopped with tidak … lagi",
   "Describe a growing change with semakin or makin and a new habit with terbiasa"
  ],
  "words": [
   [
    "dulu",
    "formerly, used to; first",
    "adv"
   ],
   [
    "semakin",
    "more and more, increasingly",
    "adv"
   ],
   [
    "makin",
    "more and more",
    "adv"
   ],
   [
    "terbiasa",
    "to be used to",
    "v"
   ],
   [
    "kebiasaan",
    "habit",
    "n"
   ],
   [
    "berubah",
    "to change",
    "v"
   ],
   [
    "memburuk",
    "to get worse",
    "v"
   ],
   [
    "penglihatan",
    "eyesight",
    "n"
   ],
   [
    "memancing",
    "to fish",
    "v"
   ],
   [
    "pemalu",
    "shy person, shy",
    "adj"
   ],
   [
    "petani",
    "farmer",
    "n"
   ],
   [
    "penyanyi",
    "singer",
    "n"
   ],
   [
    "seperti biasa",
    "as usual",
    "phrase"
   ],
   [
    "sama sekali",
    "(not) at all",
    "adv"
   ],
   [
    "bertetangga",
    "to be neighbours",
    "v"
   ],
   [
    "subuh",
    "dawn",
    "n"
   ]
  ],
  "grammar": {
   "title": "Change over time: dulu, tidak … lagi, semakin, terbiasa",
   "summary": "Use dulu for what used to be true: Ayahku dulu sering pergi memancing. (My father often used to go fishing.)",
   "body": [
    "Indonesian verbs do not change for the past, so **dulu** does the work of “used to”. It stands before or after the subject: **Dulu aku anak yang pemalu.** or **Ayahku dulu sering pergi memancing.**",
    "At the end of a command or plan, **dulu** means “first”: **Baca ini dulu.** (Read this first.) and **Aku akan memikirkannya dulu.** (I will think about it first.)",
    "To say that something has stopped, put **tidak** before the verb and **lagi** at the end: **Orang-orang tidak mengatakan itu lagi.** This is “not any more”, not “not yet”, which is **belum**.",
    "**Semakin** or **makin** before an adjective or verb shows a change that keeps growing: **Penglihatannya makin memburuk.** and **Ulang tahunmu semakin dekat.**",
    "**Terbiasa dengan** means accustomed to something: **Kamu akan segera terbiasa dengan hidup barumu.** A verb can follow without **dengan**: **Tom tidak terbiasa berbicara di depan orang banyak.**"
   ],
   "ex": [
    [
     "Ayahku dulu sering pergi memancing.",
     "My father often used to go fishing."
    ],
    [
     "Dulu aku anak yang pemalu.",
     "I used to be a shy child."
    ],
    [
     "Orang-orang tidak mengatakan itu lagi.",
     "People don’t say that any more."
    ],
    [
     "Penglihatannya makin memburuk.",
     "His eyesight is getting worse and worse."
    ],
    [
     "Kamu akan segera terbiasa dengan hidup barumu.",
     "You will soon get used to your new life."
    ],
    [
     "Kau tidak berubah sama sekali.",
     "You haven’t changed at all."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: My father often used to go fishing. (use ayahku)",
     [
      "Ayahku dulu sering pergi memancing.",
      "Dulu ayahku sering pergi memancing."
     ]
    ],
    [
     "Say in Indonesian: We used to be neighbours. (use kami and saling bertetangga)",
     [
      "Kami dulu saling bertetangga.",
      "Dulu kami saling bertetangga."
     ]
    ],
    [
     "Say in Indonesian: People don’t say that any more. (use orang-orang)",
     [
      "Orang-orang tidak mengatakan itu lagi."
     ]
    ],
    [
     "Say in Indonesian: His eyesight is getting worse and worse.",
     [
      "Penglihatannya makin memburuk.",
      "Penglihatannya semakin memburuk."
     ]
    ],
    [
     "Say in Indonesian: Your birthday is getting closer. (to a friend)",
     [
      "Ulang tahunmu semakin dekat.",
      "Ulang tahunmu makin dekat."
     ]
    ],
    [
     "Say in Indonesian: Read this first.",
     [
      "Baca ini dulu."
     ]
    ]
   ],
   "mistake": [
    "Dulu aku merokok, tetapi sekarang belum.",
    "Dulu aku merokok, tetapi sekarang tidak lagi.",
    "“Not any more” is tidak … lagi; belum means “not yet”."
   ]
  },
  "dialogue": {
   "title": "Sudah lama tidak bertemu",
   "lines": [
    [
     "A",
     "Sudah sepuluh tahun kita tidak bertemu.",
     "It has been ten years since we last met."
    ],
    [
     "B",
     "Ya, tetapi kamu tidak berubah sama sekali!",
     "Yes, but you haven’t changed at all!"
    ],
    [
     "A",
     "Aku berubah. Dulu aku sangat pemalu. Sekarang aku penyanyi.",
     "I have changed. I used to be very shy. Now I am a singer."
    ],
    [
     "B",
     "Luar biasa! Apakah ayahmu masih sering pergi memancing?",
     "Wonderful! Does your father still often go fishing?"
    ],
    [
     "A",
     "Tidak lagi. Penglihatannya makin memburuk.",
     "Not any more. His eyesight is getting worse."
    ],
    [
     "B",
     "Dan kamu? Kamu sudah terbiasa dengan hidup di kota?",
     "And you? Are you used to life in the city?"
    ],
    [
     "A",
     "Sudah, tetapi aku masih bangun sebelum subuh, seperti biasa.",
     "Yes, but I still wake up before dawn, as usual."
    ]
   ],
   "qs": [
    {
     "q": "What does A do now?",
     "a": [
      "singer",
      "A is a singer",
      "a singer",
      "she is a singer",
      "he is a singer"
     ]
    },
    {
     "q": "Why does A’s father no longer go fishing?",
     "a": [
      "his eyesight is getting worse",
      "bad eyesight",
      "his eyesight"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about how your life has changed: what you used to do, what you no longer do, what is becoming more and more true, and what you are used to now.",
   "sub": "Uses dulu, tidak … lagi, semakin or makin, and terbiasa.",
   "use": [
    "dulu",
    "semakin",
    "terbiasa"
   ],
   "model": [
    "Dulu aku tinggal di sebuah desa kecil. Ayahku petani, dan kami sering pergi memancing bersama. Aku anak yang pemalu dan jarang berbicara dengan orang lain. Lima tahun yang lalu, aku pindah ke Jakarta untuk bekerja. Pada awalnya, hidup di kota sangat sulit. Jalan-jalan selalu ramai dan aku tidak punya teman. Sekarang aku sudah terbiasa dengan hidup baruku. Temanku semakin banyak, dan aku tidak takut berbicara di depan orang banyak lagi. Hanya satu kebiasaan yang tidak berubah: aku masih bangun setiap pagi sebelum subuh, seperti ayahku.",
    "It contrasts dulu with sekarang, marks an end with tidak … lagi and a growing change with semakin."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Andaikan, jika saja: unreal situations",
  "goal": "Talk about what would be or would have been different, and express wishes and regrets.",
  "can": [
   "Give advice with Kalau aku jadi kamu",
   "Imagine a different past with jika saja … pasti",
   "Describe appearances with seolah-olah"
  ],
  "words": [
   [
    "andaikan",
    "if only, suppose",
    "conj"
   ],
   [
    "seandainya",
    "supposing, if (unreal)",
    "conj"
   ],
   [
    "jika saja",
    "if only",
    "phrase"
   ],
   [
    "seolah-olah",
    "as if",
    "conj"
   ],
   [
    "berharap",
    "to hope, to wish",
    "v"
   ],
   [
    "menyesal",
    "to regret, to be sorry",
    "v"
   ],
   [
    "beristirahat",
    "to rest",
    "v"
   ],
   [
    "tenggelam",
    "to drown, to sink",
    "v"
   ],
   [
    "menyelamatkan",
    "to save, to rescue",
    "v"
   ],
   [
    "jatuh miskin",
    "to become poor",
    "phrase"
   ],
   [
    "sempat",
    "to have the time or chance to",
    "v"
   ],
   [
    "mampu",
    "able, capable",
    "adj"
   ],
   [
    "menjalankan",
    "to carry out, to run",
    "v"
   ],
   [
    "hantu",
    "ghost",
    "n"
   ],
   [
    "lebih awal",
    "earlier",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes: kalau aku jadi, jika saja, andaikan",
   "summary": "Imagine being someone else with kalau aku jadi kamu: Kalau aku jadi kamu, aku tidak akan melakukan itu. (If I were you, I wouldn’t do that.)",
   "body": [
    "English changes the verb to show that something is unreal (“if I were”). Indonesian keeps the verb as it is and lets the linking words and the situation do the work: **Kalau aku jadi kamu, aku akan pulang dan beristirahat.**",
    "For a past that did not happen, start with **jika saja** (if only) and put **pasti** (certainly) in the result: **Jika saja kau datang 2 menit lebih awal, kau pasti bisa sempat naik bus.** With **pasti sudah** the result is complete: **Jika saja ayahnya tidak ada di sini, dia pasti sudah jatuh miskin sekarang.**",
    "**Andaikan** introduces a wish or an imagined case, and it can stand alone: **Andaikan saya ada di Paris.** **Seandainya** works in the same way. **Berharap** also expresses a wish: **Aku hanya berharap Tom bisa berada di sini.**",
    "**Tanpa** (without) can carry the whole condition: **Tanpa bantuanmu, kami mungkin tidak akan mampu menjalankan rencana ini.**",
    "**Seolah-olah** compares with something that is not true: **Tom selalu berbicara seolah-olah dia tahu segalanya.** The speaker implies that Tom does not know everything."
   ],
   "ex": [
    [
     "Kalau aku jadi kamu, aku tidak akan melakukan itu.",
     "If I were you, I wouldn’t do that."
    ],
    [
     "Jika saja kau datang 2 menit lebih awal, kau pasti bisa sempat naik bus.",
     "If only you had come two minutes earlier, you could have caught the bus."
    ],
    [
     "Andaikan saya ada di Paris.",
     "I wish I were in Paris."
    ],
    [
     "Jika saja ayahnya tidak ada di sini, dia pasti sudah jatuh miskin sekarang.",
     "If his father weren’t here, he would be poor by now."
    ],
    [
     "Tom selalu berbicara seolah-olah dia tahu segalanya.",
     "Tom always talks as if he knew everything."
    ],
    [
     "Tanpa bantuanmu, kami mungkin tidak akan mampu menjalankan rencana ini.",
     "Without your help, we would probably not be able to carry out this plan."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: If I were you, I wouldn’t do that. (use kalau and aku)",
     [
      "Kalau aku jadi kamu, aku tidak akan melakukan itu."
     ]
    ],
    [
     "Say in Indonesian: If I were you, I would go home and rest. (use kalau and aku)",
     [
      "Kalau aku jadi kamu, aku akan pulang dan beristirahat."
     ]
    ],
    [
     "Say in Indonesian: I wish I were in Paris. (start with Andaikan, use saya)",
     [
      "Andaikan saya ada di Paris."
     ]
    ],
    [
     "Say in Indonesian: Tom always talks as if he knew everything.",
     [
      "Tom selalu berbicara seolah-olah dia tahu segalanya."
     ]
    ],
    [
     "Say to a friend in Indonesian: What would I do without you? (end with tanpamu)",
     [
      "Apa yang akan kulakukan tanpamu?",
      "Apa yang akan aku lakukan tanpamu?"
     ]
    ],
    [
     "Say in Indonesian: I just wish Tom could be here. (use aku and berharap)",
     [
      "Aku hanya berharap Tom bisa berada di sini."
     ]
    ]
   ],
   "mistake": [
    "Kalau aku dulu kamu, aku akan pulang.",
    "Kalau aku jadi kamu, aku akan pulang.",
    "Do not copy the English past tense with dulu; jadi (become) sets up the imagined case."
   ]
  },
  "dialogue": {
   "title": "Bus sudah pergi",
   "lines": [
    [
     "A",
     "Busnya sudah pergi! Jika saja kita datang lebih awal.",
     "The bus has gone! If only we had come earlier."
    ],
    [
     "B",
     "Maaf. Seandainya aku tidak tidur siang, kita pasti sempat naik bus itu.",
     "Sorry. If I hadn’t had a nap, we would have caught that bus."
    ],
    [
     "A",
     "Kamu berbicara seolah-olah itu masalah besar. Bus berikutnya datang pukul lima.",
     "You talk as if it were a big problem. The next bus comes at five."
    ],
    [
     "B",
     "Jadi, apa yang harus kita lakukan sekarang?",
     "So what should we do now?"
    ],
    [
     "A",
     "Kalau aku jadi kamu, aku akan beristirahat dan minum kopi.",
     "If I were you, I would rest and have a coffee."
    ],
    [
     "B",
     "Apa yang akan kulakukan tanpamu?",
     "What would I do without you?"
    ],
    [
     "A",
     "Tanpa aku, kamu pasti masih tidur di rumah!",
     "Without me, you would certainly still be asleep at home!"
    ]
   ],
   "qs": [
    {
     "q": "Why did they miss the bus?",
     "a": [
      "B had a nap",
      "because B took a nap",
      "B was sleeping"
     ]
    },
    {
     "q": "What does A advise?",
     "a": [
      "rest and have a coffee",
      "rest and drink coffee",
      "to rest and drink coffee"
     ]
    }
   ]
  },
  "text": {
   "title": "Surat yang tidak pernah dikirim",
   "kind": "Story",
   "paras": [
    [
     "Sepuluh tahun yang lalu, seorang teman menyelamatkanku ketika aku hampir tenggelam di laut. Andaikan dia tidak ada di pantai pada hari itu, aku pasti sudah mati.",
     "Ten years ago, a friend saved me when I almost drowned in the sea. Had she not been on the beach that day, I would certainly have died."
    ],
    [
     "Aku menulis surat untuk mengucapkan terima kasih, tetapi aku tidak pernah mengirimnya. Kemudian dia pindah ke negara lain, dan aku tidak tahu alamatnya. Aku menyesal karena tidak sempat mengatakan apa-apa.",
     "I wrote a letter to say thank you, but I never sent it. Then she moved to another country, and I did not know her address. I regret that I never got the chance to say anything."
    ],
    [
     "Minggu lalu kami bertemu lagi di stasiun. Dia melihatku seolah-olah aku hantu, lalu tertawa. Jika saja aku membawa surat itu!",
     "Last week we met again at the station. She looked at me as if I were a ghost, then laughed. If only I had brought that letter!"
    ]
   ],
   "qs": [
    {
     "q": "What did the friend do ten years ago?",
     "a": [
      "saved the writer from drowning",
      "saved the writer",
      "she saved the writer"
     ]
    },
    {
     "q": "What does the writer regret?",
     "a": [
      "not saying thank you",
      "never sending the letter",
      "not sending the letter",
      "not saying anything"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words about a decision you regret or are glad about: what happened, how things would be different otherwise, and what you would advise someone else.",
   "sub": "Uses jika saja or andaikan with pasti, says whether you regret it, and gives advice with kalau aku jadi.",
   "use": [
    "jika saja",
    "menyesal",
    "andaikan"
   ],
   "model": [
    "Tiga tahun yang lalu, sebuah perusahaan di Singapura menawarkan pekerjaan kepadaku. Gajinya besar, tetapi ibuku sedang sakit, jadi aku memutuskan untuk tetap tinggal di Bandung. Pada saat itu banyak teman mengatakan bahwa keputusanku salah. Andaikan aku pergi, aku pasti sudah punya rumah sendiri sekarang. Namun, aku tidak menyesal. Aku sempat merawat ibuku selama satu tahun, dan sekarang dia sudah sehat kembali. Kadang-kadang aku masih berpikir: jika saja aku bisa bekerja di luar negeri dan tetap dekat dengan keluargaku! Sayangnya, itu tidak mungkin. Kalau ada teman yang harus memilih antara uang dan keluarga, aku akan berkata, “Kalau aku jadi kamu, aku akan memilih keluarga.” Pekerjaan bisa dicari lagi, tetapi waktu tidak bisa kembali.",
    "It sets out the facts first, imagines the other path with andaikan and jika saja, and closes with advice."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Terbuat dari, selagi: explaining how it is made",
  "goal": "Explain a recipe or a process step by step and say what things are made of.",
  "can": [
   "Give steps with bare verbs: campur, tambahkan",
   "Say what something is made of with terbuat dari and dibuat dari",
   "Link two actions with selagi"
  ],
  "words": [
   [
    "tepung",
    "flour",
    "n"
   ],
   [
    "garam",
    "salt",
    "n"
   ],
   [
    "gula",
    "sugar",
    "n"
   ],
   [
    "telur",
    "egg",
    "n"
   ],
   [
    "mentega",
    "butter",
    "n"
   ],
   [
    "gandum",
    "wheat",
    "n"
   ],
   [
    "campur",
    "mix (instruction); mixed",
    "v"
   ],
   [
    "tambahkan",
    "add (instruction)",
    "v"
   ],
   [
    "sejumput",
    "a pinch",
    "n"
   ],
   [
    "menggoreng",
    "to fry",
    "v"
   ],
   [
    "merebus",
    "to boil",
    "v"
   ],
   [
    "menggiling",
    "to grind",
    "v"
   ],
   [
    "selagi",
    "while",
    "conj"
   ],
   [
    "terbuat dari",
    "made of",
    "phrase"
   ],
   [
    "mentah",
    "raw",
    "adj"
   ],
   [
    "larut",
    "to dissolve",
    "v"
   ]
  ],
  "grammar": {
   "title": "Processes: terbuat dari, dibuat menjadi, and steps with bare verbs",
   "summary": "Say what something is made into with dibuat menjadi: Tepungnya dibuat menjadi roti. (The flour is made into bread.)",
   "body": [
    "**Terbuat dari** describes the material something consists of: **Mainan itu terbuat dari kayu.** The prefix **ter-** shows a finished state. **Dibuat dari** looks at the act of making: **Mentega dan keju dibuat dari susu.**",
    "To follow the material to the product, use **menjadi**: **Tepungnya dibuat menjadi roti.** With an active verb the pattern is the same: **Mereka menggiling gandum menjadi tepung.**",
    "In instructions the verb loses **meN-**: **menambahkan** becomes **tambahkan**, and the ending **-kan** stays. Compare **Tambahkan sejumput garam.** and **Campur tepung dengan dua telur.**",
    "**Selagi** (while) links two actions at the same time. When both have the same doer, the first subject is left out: **Selagi menggoreng telurnya, tambahkan sejumput garam.** Here **menggoreng** keeps **meng-** because it is not the instruction itself.",
    "To describe options or needs, put **bisa**, **harus** or **perlu** before a **di-** verb: **Wortel bisa dimakan mentah atau dimasak.** and **Handuk ini perlu dicuci.**"
   ],
   "ex": [
    [
     "Mainan itu terbuat dari kayu.",
     "That toy is made of wood."
    ],
    [
     "Mentega dan keju dibuat dari susu.",
     "Butter and cheese are made from milk."
    ],
    [
     "Tepungnya dibuat menjadi roti.",
     "The flour is made into bread."
    ],
    [
     "Campur tepung dengan dua telur.",
     "Mix the flour with two eggs."
    ],
    [
     "Selagi menggoreng telurnya, tambahkan sejumput garam.",
     "While frying the egg, add a pinch of salt."
    ],
    [
     "Wortel bisa dimakan mentah atau dimasak.",
     "Carrots can be eaten raw or cooked."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: That toy is made of wood. (use terbuat)",
     [
      "Mainan itu terbuat dari kayu."
     ]
    ],
    [
     "Give the recipe step in Indonesian: Add a pinch of salt.",
     [
      "Tambahkan sejumput garam."
     ]
    ],
    [
     "Give the recipe step in Indonesian: Mix flour with two eggs. (use campur)",
     [
      "Campur tepung dengan dua telur."
     ]
    ],
    [
     "Say in Indonesian: They grind wheat into flour.",
     [
      "Mereka menggiling gandum menjadi tepung."
     ]
    ],
    [
     "Say in Indonesian: Sugar dissolves in water.",
     [
      "Gula larut dalam air."
     ]
    ],
    [
     "Ask in Indonesian: How are noodles made? (use dibuat)",
     [
      "Bagaimana mi dibuat?"
     ]
    ]
   ],
   "mistake": [
    "Menambahkan sejumput garam! (as a recipe step)",
    "Tambahkan sejumput garam.",
    "An instruction drops meN- but keeps -kan."
   ]
  },
  "dialogue": {
   "title": "Di dapur Nenek",
   "lines": [
    [
     "A",
     "Nek, bagaimana mi dibuat?",
     "Grandma, how are noodles made?"
    ],
    [
     "B",
     "Mudah. Pertama, campur tepung dengan dua telur.",
     "It’s easy. First, mix flour with two eggs."
    ],
    [
     "A",
     "Setelah itu, tambahkan gula?",
     "After that, add sugar?"
    ],
    [
     "B",
     "Bukan gula! Tambahkan sejumput garam dan sedikit air.",
     "Not sugar! Add a pinch of salt and a little water."
    ],
    [
     "A",
     "Apakah mi itu harus digoreng?",
     "Do the noodles have to be fried?"
    ],
    [
     "B",
     "Bisa direbus atau digoreng. Selagi Nenek merebus air, tolong potong wortelnya.",
     "They can be boiled or fried. While I boil the water, please cut the carrots."
    ],
    [
     "A",
     "Wortelnya dimakan mentah?",
     "Are the carrots eaten raw?"
    ],
    [
     "B",
     "Tidak, dimasak bersama mi.",
     "No, they are cooked with the noodles."
    ]
   ],
   "qs": [
    {
     "q": "What is added after the eggs?",
     "a": [
      "a pinch of salt and a little water",
      "salt and water",
      "salt and a little water"
     ]
    },
    {
     "q": "Are the carrots eaten raw?",
     "a": [
      "no",
      "no, they are cooked"
     ]
    }
   ]
  },
  "text": {
   "title": "Dari gandum menjadi roti",
   "kind": "Article",
   "paras": [
    [
     "Roti dibuat dari tepung, air, garam, dan ragi. Tepung itu sendiri berasal dari gandum yang digiling.",
     "Bread is made from flour, water, salt and yeast. The flour itself comes from wheat that has been ground."
    ],
    [
     "Pertama, tepung dicampur dengan air dan ragi. Setelah itu, garam ditambahkan sedikit demi sedikit. Gula juga bisa ditambahkan, karena gula mudah larut dalam air.",
     "First, the flour is mixed with water and yeast. After that, salt is added little by little. Sugar can also be added, because sugar dissolves easily in water."
    ],
    [
     "Kemudian adonan dibiarkan selama satu jam sebelum dipanggang. Roti yang sudah dingin bisa dipotong dan dimakan dengan mentega.",
     "Then the dough is left for one hour before it is baked. Once the bread has cooled, it can be cut and eaten with butter."
    ]
   ],
   "qs": [
    {
     "q": "What does the flour come from?",
     "a": [
      "wheat",
      "ground wheat"
     ]
    },
    {
     "q": "How long is the dough left before baking?",
     "a": [
      "one hour",
      "an hour",
      "1 hour"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Pasti sudah, tidak mungkin: working out what happened",
  "goal": "Draw conclusions from evidence and say how sure you are.",
  "can": [
   "Conclude with pasti sudah or pasti telah",
   "Rule something out with tidak mungkin",
   "Grade your certainty: mustahil, bisa jadi, barangkali, mungkin saja"
  ],
  "words": [
   [
    "barangkali",
    "perhaps",
    "adv"
   ],
   [
    "bisa jadi",
    "it could be",
    "phrase"
   ],
   [
    "mungkin saja",
    "possibly, may well",
    "phrase"
   ],
   [
    "tidak mungkin",
    "can’t be, impossible",
    "phrase"
   ],
   [
    "kemungkinan",
    "possibility; probably",
    "n"
   ],
   [
    "mustahil",
    "impossible",
    "adj"
   ],
   [
    "seharusnya",
    "should (have), ought to",
    "adv"
   ],
   [
    "menyembunyikan",
    "to hide (something)",
    "v"
   ],
   [
    "mencurigakan",
    "suspicious",
    "adj"
   ],
   [
    "bukti",
    "evidence, proof",
    "n"
   ],
   [
    "tersangka",
    "suspect",
    "n"
   ],
   [
    "saksi",
    "witness",
    "n"
   ],
   [
    "seorang diri",
    "alone, by oneself",
    "phrase"
   ],
   [
    "kesalahan",
    "mistake",
    "n"
   ],
   [
    "senjata",
    "weapon",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction: pasti sudah, tidak mungkin, bisa jadi, seharusnya",
   "summary": "Conclude from evidence with pasti sudah: Aku pasti sudah membuat sebuah kesalahan. (I must have made a mistake.)",
   "body": [
    "**Pasti** (certainly) before the verb gives a conclusion. Add **sudah** or **telah** when it is about a finished action: **Tom pasti telah bekerja sangat keras.** Add **sedang** for something going on now: **Dia pasti sedang menyembunyikan sesuatu.**",
    "The opposite is **tidak mungkin**, “it can’t be” or “can’t have”: **Tom tidak mungkin melakukannya seorang diri.** Do not use **tidak boleh** here: that is a prohibition, not a conclusion. **Mustahil** is stronger: **Itu mustahil.**",
    "Between certain and impossible there are weaker words. **Bisa jadi** opens an idea: **Bisa jadi itu senjata.** **Mungkin saja** stresses that nothing rules it out: **Tom mungkin saja lupa kamu di sini.** **Kemungkinan** at the start means “probably”: **Kemungkinan dia akan segera datang.**",
    "**Seharusnya** compares reality with what was right or expected: **Seharusnya kamu melakukannya.** (You should have done it.) The speaker knows that it was not done."
   ],
   "ex": [
    [
     "Aku pasti sudah membuat sebuah kesalahan.",
     "I must have made a mistake."
    ],
    [
     "Tom tidak mungkin melakukannya seorang diri.",
     "Tom can’t have done it alone."
    ],
    [
     "Dia pasti sedang menyembunyikan sesuatu.",
     "She must be hiding something."
    ],
    [
     "Bisa jadi itu senjata.",
     "It could be a weapon."
    ],
    [
     "Tom mungkin saja lupa kamu di sini.",
     "Tom may well have forgotten that you are here."
    ],
    [
     "Seharusnya kamu melakukannya.",
     "You should have done it."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: I must have made a mistake. (use aku, sudah and sebuah)",
     [
      "Aku pasti sudah membuat sebuah kesalahan."
     ]
    ],
    [
     "Say in Indonesian: Tom can’t have done it alone. (use seorang diri)",
     [
      "Tom tidak mungkin melakukannya seorang diri."
     ]
    ],
    [
     "Say in Indonesian: That can’t be Tom.",
     [
      "Itu tidak mungkin Tom."
     ]
    ],
    [
     "Say in Indonesian: It could be a weapon. (start with Bisa jadi)",
     [
      "Bisa jadi itu senjata."
     ]
    ],
    [
     "Say in Indonesian: She must be hiding something. (use sedang)",
     [
      "Dia pasti sedang menyembunyikan sesuatu."
     ]
    ],
    [
     "Say in Indonesian: Tom is the only suspect. (use adalah and satu-satunya)",
     [
      "Tom adalah satu-satunya tersangka."
     ]
    ]
   ],
   "mistake": [
    "Itu tidak boleh Tom.",
    "Itu tidak mungkin Tom.",
    "Tidak boleh forbids something. For “it can’t be” use tidak mungkin."
   ]
  },
  "dialogue": {
   "title": "Siapa yang makan kue itu?",
   "lines": [
    [
     "A",
     "Kue di meja hilang! Apakah ada saksi?",
     "The cake on the table has disappeared! Is there a witness?"
    ],
    [
     "B",
     "Tidak ada. Barangkali Tom yang makan.",
     "No. Perhaps Tom ate it."
    ],
    [
     "A",
     "Itu tidak mungkin Tom. Dia sedang di Surabaya.",
     "It can’t be Tom. He is in Surabaya."
    ],
    [
     "B",
     "Lihat, jendelanya terbuka. Itu mencurigakan.",
     "Look, the window is open. That is suspicious."
    ],
    [
     "A",
     "Bisa jadi kucing tetangga masuk lewat jendela.",
     "It could be that the neighbour’s cat came in through the window."
    ],
    [
     "B",
     "Kucing tidak mungkin makan kue sebesar itu seorang diri!",
     "A cat can’t have eaten a cake that big by itself!"
    ],
    [
     "A",
     "Tunggu. Ada gula di bajumu. Itu bukti!",
     "Wait. There is sugar on your shirt. That is evidence!"
    ],
    [
     "B",
     "Aku pasti sudah membuat sebuah kesalahan.",
     "I must have made a mistake."
    ]
   ],
   "qs": [
    {
     "q": "Why can’t it be Tom?",
     "a": [
      "he is in Surabaya",
      "because he is in Surabaya"
     ]
    },
    {
     "q": "What is the evidence against B?",
     "a": [
      "sugar on B’s shirt",
      "sugar on his shirt",
      "sugar on her shirt",
      "sugar"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Menyuruh, mengizinkan, memper-: making and letting people do things",
  "goal": "Report orders, requests, advice and permission, and say what makes something change.",
  "can": [
   "Report a request with meminta … untuk",
   "Tell menyuruh, mengizinkan and membiarkan apart",
   "Build change verbs with memper-: memperpendek, memperlambat"
  ],
  "words": [
   [
    "menyuruh",
    "to tell someone to do something",
    "v"
   ],
   [
    "meminta",
    "to ask for, to request",
    "v"
   ],
   [
    "mengizinkan",
    "to allow",
    "v"
   ],
   [
    "membiarkan",
    "to let, to leave (as it is)",
    "v"
   ],
   [
    "menyarankan",
    "to suggest, to advise",
    "v"
   ],
   [
    "membujuk",
    "to persuade",
    "v"
   ],
   [
    "memaksa",
    "to force",
    "v"
   ],
   [
    "mematuhi",
    "to obey",
    "v"
   ],
   [
    "peraturan",
    "rule, regulation",
    "n"
   ],
   [
    "izin",
    "permission",
    "n"
   ],
   [
    "artikel",
    "article",
    "n"
   ],
   [
    "memperbaiki",
    "to repair, to improve",
    "v"
   ],
   [
    "memperpendek",
    "to shorten",
    "v"
   ],
   [
    "memperlambat",
    "to slow down",
    "v"
   ],
   [
    "terbuka",
    "open",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Causing, letting and asking: menyuruh, meminta, membiarkan, memper-",
   "summary": "Report a request with meminta … untuk: Dia meminta kami untuk mematuhi peraturan. (He asked us to obey the rules.)",
   "body": [
    "The pattern is verb + person + (**untuk**) + verb. **Menyuruh** gives an order: **Siapa yang menyuruhmu pulang?** **Meminta** makes a request: **Sami meminta saya untuk menghubunginya.** The person can be a separate word or an ending such as **-ku** or **-mu**.",
    "**Menyarankan** (to suggest) often takes **agar** and a whole clause: **Tom menyarankan agar kita menunggu di sini.**",
    "**Mengizinkan** gives permission: **Ayahku tidak mengizinkanku pergi ke Boston.** **Membiarkan** means not stopping something, or leaving it as it is: **Apa kamu membiarkan jendelanya terbuka?** Nobody gives the window permission; somebody simply did not close it.",
    "**Memper-** before an adjective means “make it more so”. From **pendek** (short) comes **memperpendek**: **Aku harus memperpendek artikelku.** From **lambat** (slow) comes **memperlambat**. With **baik** (good) the verb also needs **-i**: **memperbaiki**, to repair: **Bisakah kau memperbaiki radio yang rusak itu?**"
   ],
   "ex": [
    [
     "Siapa yang menyuruhmu pulang?",
     "Who told you to go home?"
    ],
    [
     "Dia meminta kami untuk mematuhi peraturan.",
     "He asked us to obey the rules."
    ],
    [
     "Ayahku tidak mengizinkanku pergi ke Boston.",
     "My father won’t let me go to Boston."
    ],
    [
     "Apa kamu membiarkan jendelanya terbuka?",
     "Did you leave the window open?"
    ],
    [
     "Tom menyarankan agar kita menunggu di sini.",
     "Tom suggested that we wait here."
    ],
    [
     "Aku harus memperpendek artikelku.",
     "I have to shorten my article."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Indonesian: Who told you to go home? (use -mu)",
     [
      "Siapa yang menyuruhmu pulang?"
     ]
    ],
    [
     "Say in Indonesian: My father won’t let me go to Boston. (use ayahku and -ku)",
     [
      "Ayahku tidak mengizinkanku pergi ke Boston."
     ]
    ],
    [
     "Say in Indonesian: Tom suggested that we wait here. (use agar kita)",
     [
      "Tom menyarankan agar kita menunggu di sini."
     ]
    ],
    [
     "Say in Indonesian: I have to shorten my article. (use aku and -ku)",
     [
      "Aku harus memperpendek artikelku."
     ]
    ],
    [
     "Say in Indonesian: Tom asked for permission to go home early. (use lebih awal)",
     [
      "Tom meminta izin untuk pulang lebih awal."
     ]
    ],
    [
     "Ask a friend in Indonesian: Did you leave the window open? (start with Apa, use membiarkan)",
     [
      "Apa kamu membiarkan jendelanya terbuka?",
      "Apakah kamu membiarkan jendelanya terbuka?"
     ]
    ]
   ],
   "mistake": [
    "Ayahku tidak mengizinkan pergi aku.",
    "Ayahku tidak mengizinkanku pergi.",
    "The person comes straight after the first verb, before the second one."
   ]
  },
  "dialogue": {
   "title": "Pulang lebih awal",
   "lines": [
    [
     "A",
     "Kenapa kamu sudah di rumah? Siapa yang menyuruhmu pulang?",
     "Why are you home already? Who told you to go home?"
    ],
    [
     "B",
     "Tidak ada, Ayah. Aku meminta izin untuk pulang lebih awal.",
     "Nobody, Dad. I asked for permission to go home early."
    ],
    [
     "A",
     "Dan gurumu mengizinkanmu?",
     "And your teacher let you?"
    ],
    [
     "B",
     "Ya. Dia menyarankan agar aku beristirahat.",
     "Yes. She suggested that I rest."
    ],
    [
     "A",
     "Kalau begitu, jangan membiarkan jendela terbuka. Anginnya dingin.",
     "In that case, don’t leave the window open. The wind is cold."
    ],
    [
     "B",
     "Bisakah Ayah membujuk Ibu? Ibu memaksaku minum obat.",
     "Can you persuade Mum, Dad? She is forcing me to take medicine."
    ],
    [
     "A",
     "Tidak. Di rumah ini kita semua harus mematuhi peraturan Ibu!",
     "No. In this house we all have to obey Mum’s rules!"
    ]
   ],
   "qs": [
    {
     "q": "What did the teacher suggest?",
     "a": [
      "that B rest",
      "to rest",
      "rest"
     ]
    },
    {
     "q": "Whose rules must everyone obey?",
     "a": [
      "Mum’s",
      "the mother’s",
      "mother’s",
      "mum’s rules"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal register at work: letters, meetings, colleagues",
  "goal": "Write and speak formally to clients and managers, then switch to an informal style with a close colleague about the same matter.",
  "can": [
   "Write a formal complaint with kami or saya, mohon and dapat",
   "Choose kami or kita correctly for a company",
   "Say the same thing formally to a client and informally to a colleague"
  ],
  "words": [
   [
    "rapat",
    "meeting",
    "n"
   ],
   [
    "menghadiri",
    "to attend",
    "v"
   ],
   [
    "ditunda",
    "to be postponed",
    "v"
   ],
   [
    "kontrak",
    "contract",
    "n"
   ],
   [
    "menandatangani",
    "to sign",
    "v"
   ],
   [
    "atasan",
    "superior, boss",
    "n"
   ],
   [
    "bersedia",
    "to be willing",
    "v"
   ],
   [
    "perusahaan",
    "company",
    "n"
   ],
   [
    "pesanan",
    "order (of goods)",
    "n"
   ],
   [
    "pengiriman",
    "delivery, shipment",
    "n"
   ],
   [
    "pelanggan",
    "customer",
    "n"
   ],
   [
    "rinci",
    "detailed",
    "adj"
   ],
   [
    "sesegera mungkin",
    "as soon as possible",
    "phrase"
   ],
   [
    "perkataan",
    "words, what someone says",
    "n"
   ],
   [
    "kerusakan",
    "damage",
    "n"
   ]
  ],
  "grammar": {
   "title": "Professional register: dapat, tersebut, kami and the switch to informal speech",
   "summary": "Ask a client or manager for detail formally: Apakah Anda bisa menjelaskannya lebih rinci? (Could you explain it in more detail?)",
   "body": [
    "Formal Indonesian is a set of choices that go together. Beside **saya** and **Anda**, choose **dapat** rather than **bisa**, **tersebut** rather than **itu**, and **hingga** rather than **sampai**: **Rapat tersebut ditunda hingga Jumat depan.** The passive **ditunda** keeps the person who postponed it out of sight, as **diadakan** does in **Rapat itu diadakan di sini.**",
    "A company speaks of itself as **kami**, which leaves the listener out: **Tolong izinkan kami mengambil pekerjaan ini.** Between colleagues, **kita** includes the listener: **atasan kita** is the boss that you and I share. Writing **kita** to a client would make the client part of your company.",
    "A formal refusal gives a regret or a condition, not a bare no: **Saya mohon maaf, saya tidak bisa membantu apa-apa.** and **Saya tidak dapat membantu Anda jika Anda tidak mengatakan masalahnya.**",
    "With a close colleague the whole set changes: **aku** and **-mu**, **tadi** for something earlier today, and everyday words such as **macet** for a traffic jam: **Aku suka dengan perkataanmu waktu rapat tadi.** and **Aku terlambat datang ke rapat karena terjebak macet.** Jakarta speech goes further, with **lu** for you and **bakal** for will: **Cepatan, atau lu bakal terlambat.** Use it only with people who speak that way to you.",
    "When one task needs both styles, change every word in the set, not only the pronoun. **Saya tidak bisa menghadiri rapat itu.** suits a manager. To a friend at work you would say **Aku tidak bisa datang ke rapat itu**, because **menghadiri** itself sounds formal."
   ],
   "ex": [
    [
     "Rapat tersebut ditunda hingga Jumat depan.",
     "The meeting has been postponed until next Friday. (formal)"
    ],
    [
     "Apakah Anda bisa menjelaskannya lebih rinci?",
     "Could you explain it in more detail? (formal)"
    ],
    [
     "Saya tidak dapat membantu Anda jika Anda tidak mengatakan masalahnya.",
     "I cannot help you if you do not say what the problem is. (formal)"
    ],
    [
     "Saya tidak bisa menghadiri rapat itu.",
     "I cannot attend that meeting. (polite)"
    ],
    [
     "Aku suka dengan perkataanmu waktu rapat tadi.",
     "I liked what you said at the meeting earlier. (informal)"
    ],
    [
     "Cepatan, atau lu bakal terlambat.",
     "Hurry up, or you’ll be late. (very informal, Jakarta)"
    ]
   ],
   "drills": [
    [
     "In a formal notice, say in Indonesian: The meeting has been postponed until next Friday. (use tersebut and hingga)",
     [
      "Rapat tersebut ditunda hingga Jumat depan."
     ]
    ],
    [
     "To a client, ask in Indonesian: Could you explain it in more detail? (use Apakah Anda bisa)",
     [
      "Apakah Anda bisa menjelaskannya lebih rinci?"
     ]
    ],
    [
     "To your manager, say in Indonesian: I cannot attend that meeting. (use menghadiri)",
     [
      "Saya tidak bisa menghadiri rapat itu.",
      "Saya tidak dapat menghadiri rapat itu."
     ]
    ],
    [
     "To a close colleague, say in Indonesian: I liked what you said at the meeting earlier. (use perkataan)",
     [
      "Aku suka dengan perkataanmu waktu rapat tadi."
     ]
    ],
    [
     "To a visitor, say formally in Indonesian: I apologise, there is nothing I can do to help. (use saya and apa-apa)",
     [
      "Saya mohon maaf, saya tidak bisa membantu apa-apa."
     ]
    ]
   ],
   "mistake": [
    "Pelanggan yang terhormat, pesanan Anda akan kita kirim besok.",
    "Pelanggan yang terhormat, pesanan Anda akan kami kirim besok.",
    "Kita includes the reader. A company writing to a customer is kami."
   ]
  },
  "dialogue": {
   "title": "Di telepon, lalu di kantor",
   "lines": [
    [
     "A",
     "Selamat pagi, Pak Hadi. Saya ingin memberitahukan bahwa rapat kita ditunda hingga Jumat depan.",
     "Good morning, Mr Hadi. I would like to inform you that our meeting has been postponed until next Friday."
    ],
    [
     "B",
     "Baik, Bu. Apakah Ibu bisa menjelaskannya lebih rinci?",
     "Very well, madam. Could you explain it in more detail?"
    ],
    [
     "A",
     "Direktur kami sedang sakit, Pak. Beliau belum dapat menandatangani kontrak tersebut.",
     "Our director is ill, sir. He is not yet able to sign the contract."
    ],
    [
     "B",
     "Saya mengerti. Saya bersedia menunggu.",
     "I understand. I am willing to wait."
    ],
    [
     "A",
     "Terima kasih banyak atas pengertian Bapak.",
     "Thank you very much for your understanding."
    ],
    [
     "C",
     "Hai, Rin! Pak Hadi marah, nggak?",
     "Hi, Rin! Was Mr Hadi angry?"
    ],
    [
     "A",
     "Nggak kok, dia baik banget. Ayo, kita makan siang dulu!",
     "No, he’s really nice. Come on, let’s have lunch first!"
    ]
   ],
   "qs": [
    {
     "q": "Why was the meeting postponed?",
     "a": [
      "the director is ill",
      "because the director is ill",
      "the director is sick"
     ]
    },
    {
     "q": "What is Mr Hadi willing to do?",
     "a": [
      "wait",
      "to wait"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal letter of complaint (120–150 words) to a company about an order that arrived late or damaged: what you ordered, what went wrong, and what you ask the company to do.",
   "sub": "Keeps saya and Anda or Bapak/Ibu throughout, uses formal words such as tersebut, dapat and mohon, and makes a clear request.",
   "use": [
    "pesanan",
    "pengiriman",
    "sesegera mungkin"
   ],
   "model": [
    "Dengan hormat, saya menulis surat ini untuk menyampaikan keluhan mengenai pesanan saya. Pada tanggal 3 Oktober, saya memesan dua buah kursi dari toko Bapak/Ibu. Menurut kontrak, pengiriman akan dilakukan dalam waktu satu minggu. Namun, barang tersebut baru tiba pada tanggal 24 Oktober. Selain itu, salah satu kursi mengalami kerusakan pada bagian kakinya sehingga tidak dapat digunakan. Saya sudah dua kali menelepon kantor Bapak/Ibu, tetapi belum mendapat jawaban yang jelas. Saya sudah lama menjadi pelanggan dan selalu puas dengan pelayanan perusahaan ini. Oleh karena itu, saya mohon agar kursi yang rusak tersebut diganti sesegera mungkin. Jika hal itu tidak dapat dilakukan, saya mohon agar uang saya dikembalikan. Saya bersedia mengirim foto kerusakan tersebut jika diperlukan. Atas perhatian dan bantuan Bapak/Ibu, saya ucapkan terima kasih. Hormat saya, Dewi Lestari",
    "It opens with Dengan hormat, states facts in order, and asks with mohon agar and a passive verb instead of a command."
   ]
  },
  "situations": [
   {
    "prompt": "A new client has just described a plan to you in a meeting, but you need to know more. Ask the client formally for a more detailed explanation.",
    "criteria": [
     "Uses Anda (or Bapak/Ibu), not kamu",
     "Asks with lebih rinci or an equally formal phrase"
    ],
    "model": [
     "Apakah Anda bisa menjelaskannya lebih rinci?",
     "Could you explain it in more detail?"
    ],
    "evidence": [
     "Saya tidak dapat membantu Anda jika Anda tidak mengatakan masalahnya.",
     "I cannot help you if you do not say what the problem is."
    ]
   },
   {
    "prompt": "After that meeting you walk to lunch with a close colleague of your own age. Tell your colleague informally that you liked what they said in the meeting.",
    "criteria": [
     "Uses aku, not saya",
     "Uses -mu or kamu, not Anda",
     "Keeps an informal tone throughout"
    ],
    "model": [
     "Aku suka dengan perkataanmu waktu rapat tadi.",
     "I liked what you said at the meeting earlier."
    ],
    "evidence": [
     "Aku terlambat datang ke rapat karena terjebak macet.",
     "I was late for the meeting because I got stuck in traffic. (informal)"
    ]
   },
   {
    "prompt": "You must write a notice to all clients. Announce formally that the meeting they know about has been postponed until next Friday, without saying who postponed it.",
    "criteria": [
     "Uses a passive verb such as ditunda",
     "Uses tersebut or another formal word",
     "Has no informal words such as aku or nggak"
    ],
    "model": [
     "Rapat tersebut ditunda hingga Jumat depan.",
     "The meeting has been postponed until next Friday."
    ],
    "evidence": [
     "Rapat itu diadakan di sini.",
     "The meeting was held here."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Meningkat, sebesar, sepertiga: describing data and trends",
  "goal": "Describe figures, shares and changes over time precisely, and draw a conclusion from them.",
  "can": [
   "Describe a trend with naik, meningkat and menurun",
   "Choose sebesar for amounts and sebanyak for counted things",
   "Give shares with persen, sepertiga and mayoritas"
  ],
  "words": [
   [
    "meningkat",
    "to rise, to improve",
    "v"
   ],
   [
    "menurun",
    "to fall, to decline",
    "v"
   ],
   [
    "melebihi",
    "to exceed",
    "v"
   ],
   [
    "persen",
    "per cent",
    "n"
   ],
   [
    "sepertiga",
    "a third",
    "n"
   ],
   [
    "mayoritas",
    "majority",
    "n"
   ],
   [
    "rata-rata",
    "average; on average",
    "n"
   ],
   [
    "dua kali lipat",
    "double, twofold",
    "phrase"
   ],
   [
    "sebesar",
    "as big as; amounting to",
    "prep"
   ],
   [
    "sebanyak",
    "as many as; numbering",
    "prep"
   ],
   [
    "penduduk",
    "inhabitants",
    "n"
   ],
   [
    "populasi",
    "population",
    "n"
   ],
   [
    "dekade",
    "decade",
    "n"
   ],
   [
    "statistik",
    "statistics",
    "n"
   ],
   [
    "perlahan-lahan",
    "gradually, slowly",
    "adv"
   ],
   [
    "pengeluaran",
    "spending",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: naik, meningkat, sebesar, sebanyak, sepertiga",
   "summary": "Describe a trend and its period: Harga barang telah naik perlahan-lahan dalam satu dekade terakhir. (Prices have risen gradually over the last decade.)",
   "body": [
    "A precise trend has four parts: what, direction, speed and period. All four are in **Harga barang telah naik perlahan-lahan dalam satu dekade terakhir.** **Naik** is the everyday word; **meningkat** suits levels and quality: **Statistik menunjukkan bahwa standar hidup kita telah meningkat.**",
    "**Sebesar** introduces an amount that is measured, such as money or a percentage: **Sang manajer membatasi pengeluaran sebesar $50.000.** **Sebanyak** introduces things that are counted: **Dia membaca sebanyak dua puluh buku setiap minggu.**",
    "Shares come before the group they belong to, without a word for “of”: **Sepertiga penduduk negara ini buta huruf.** and **Mayoritas burung memiliki dua kaki dan dua sayap.** Soften an exact figure with **hampir** (almost) or **sekitar** (about): **Hampir 80 persen daerah ini adalah pegunungan.**",
    "For a limit that is passed, use **melebihi**: **Menurut PBB, populasi dunia melebihi 7 milyar pada Oktober tahun 2011.** (The standard spelling today is **miliar**.) For a position against the average, use **di bawah rata-rata**: **Pekerjaanmu di bawah rata-rata.**",
    "Close an analysis with the set phrase **Dari analisis di atas, dapat ditarik kesimpulan sebagai berikut.** It promises that the conclusion follows."
   ],
   "ex": [
    [
     "Harga barang telah naik perlahan-lahan dalam satu dekade terakhir.",
     "Prices have risen gradually over the last decade."
    ],
    [
     "Statistik menunjukkan bahwa standar hidup kita telah meningkat.",
     "Statistics show that our standard of living has risen."
    ],
    [
     "Sepertiga penduduk negara ini buta huruf.",
     "A third of this country’s inhabitants cannot read."
    ],
    [
     "Hampir 80 persen daerah ini adalah pegunungan.",
     "Almost 80 per cent of this area is mountains."
    ],
    [
     "Dia membaca sebanyak dua puluh buku setiap minggu.",
     "He reads as many as twenty books every week."
    ],
    [
     "Sang manajer membatasi pengeluaran sebesar $50.000.",
     "The manager limits spending to $50,000."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: Prices have risen gradually over the last decade. (use harga barang and perlahan-lahan)",
     [
      "Harga barang telah naik perlahan-lahan dalam satu dekade terakhir."
     ]
    ],
    [
     "Say in Indonesian: Statistics show that our standard of living has risen. (use telah meningkat)",
     [
      "Statistik menunjukkan bahwa standar hidup kita telah meningkat."
     ]
    ],
    [
     "Say in Indonesian: A third of this country’s inhabitants cannot read. (use buta huruf)",
     [
      "Sepertiga penduduk negara ini buta huruf."
     ]
    ],
    [
     "Say to a colleague in Indonesian: Your work is below average. (use -mu)",
     [
      "Pekerjaanmu di bawah rata-rata."
     ]
    ],
    [
     "Say in Indonesian: Almost 80 per cent of this area is mountains. (use adalah)",
     [
      "Hampir 80 persen daerah ini adalah pegunungan."
     ]
    ]
   ],
   "mistake": [
    "Harga naik sebanyak 10 persen.",
    "Harga naik sebesar 10 persen.",
    "In careful style a percentage is measured, so it takes sebesar; sebanyak is for things you count."
   ]
  },
  "dialogue": {
   "title": "Membaca grafik",
   "lines": [
    [
     "A",
     "Apa yang ditunjukkan oleh grafik ini?",
     "What does this graph show?"
    ],
    [
     "B",
     "Harga barang telah naik perlahan-lahan dalam satu dekade terakhir.",
     "Prices have risen gradually over the last decade."
    ],
    [
     "A",
     "Berapa persen kenaikannya?",
     "By what percentage?"
    ],
    [
     "B",
     "Rata-rata sebesar tiga persen setiap tahun.",
     "By three per cent a year on average."
    ],
    [
     "A",
     "Apakah gaji juga meningkat?",
     "Have wages risen too?"
    ],
    [
     "B",
     "Ya, tetapi tidak secepat harga. Sepertiga penduduk mengurangi pengeluaran mereka.",
     "Yes, but not as fast as prices. A third of the inhabitants have cut their spending."
    ],
    [
     "A",
     "Jadi, standar hidup menurun?",
     "So the standard of living is falling?"
    ],
    [
     "B",
     "Bagi sebagian orang, ya. Namun, kita masih perlu mengumpulkan data.",
     "For some people, yes. However, we still need to collect data."
    ]
   ],
   "qs": [
    {
     "q": "By how much have prices risen each year on average?",
     "a": [
      "three per cent",
      "3%",
      "3 percent",
      "three percent"
     ]
    },
    {
     "q": "What have a third of the inhabitants done?",
     "a": [
      "cut their spending",
      "reduced their spending",
      "spent less"
     ]
    }
   ]
  },
  "text": {
   "title": "Bus di sebuah kota kecil",
   "kind": "Article",
   "paras": [
    [
     "Laporan ini membahas penggunaan bus di sebuah kota kecil dalam lima tahun terakhir. Pada tahun pertama, hanya sepertiga penduduk kota itu yang sering naik bus. Mayoritas penduduk menggunakan mobil atau sepeda motor.",
     "This report discusses the use of buses in a small town over the last five years. In the first year, only a third of the town’s inhabitants often took the bus. The majority used cars or motorcycles."
    ],
    [
     "Kemudian harga tiket diturunkan sebesar 20 persen. Sejak itu, jumlah penumpang meningkat perlahan-lahan, dari rata-rata dua ribu orang menjadi empat ribu orang setiap hari. Dengan kata lain, jumlah tersebut menjadi dua kali lipat.",
     "Then ticket prices were cut by 20 per cent. Since then, the number of passengers has gradually risen, from an average of two thousand people to four thousand people a day. In other words, the number has doubled."
    ],
    [
     "Dari analisis di atas, dapat ditarik kesimpulan sebagai berikut. Harga yang lebih murah mungkin membuat lebih banyak orang memilih bus. Namun, data ini tidak menunjukkan apakah kemacetan juga berkurang.",
     "From the above analysis, the following conclusion can be drawn. Lower prices probably made more people choose the bus. However, these data do not show whether congestion has also decreased."
    ]
   ],
   "qs": [
    {
     "q": "By how much were ticket prices cut?",
     "a": [
      "20 per cent",
      "20%",
      "20 percent",
      "twenty per cent"
     ]
    },
    {
     "q": "What do the data not show?",
     "a": [
      "whether congestion has decreased",
      "whether traffic jams have decreased",
      "if congestion decreased"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kutu buku, berat hati: idioms and fixed expressions",
  "goal": "Understand and use common idioms and set word partnerships in natural contexts.",
  "can": [
   "Use hati expressions such as dengan berat hati and murah hati",
   "Use jatuh for sudden changes: jatuh cinta, jatuh sakit",
   "Pair the right verb with risiko, janji and kesempatan"
  ],
  "words": [
   [
    "kutu buku",
    "bookworm",
    "phrase"
   ],
   [
    "buah bibir",
    "the talk of the town",
    "phrase"
   ],
   [
    "dengan berat hati",
    "reluctantly, with a heavy heart",
    "phrase"
   ],
   [
    "murah hati",
    "generous",
    "adj"
   ],
   [
    "iri hati",
    "envy",
    "n"
   ],
   [
    "pemaaf",
    "forgiving",
    "adj"
   ],
   [
    "jatuh cinta",
    "to fall in love",
    "phrase"
   ],
   [
    "jatuh sakit",
    "to fall ill",
    "phrase"
   ],
   [
    "mengambil risiko",
    "to take a risk",
    "phrase"
   ],
   [
    "mengambil alih",
    "to take over",
    "phrase"
   ],
   [
    "ambil bagian",
    "to take part",
    "phrase"
   ],
   [
    "bertanggung jawab",
    "to be responsible",
    "phrase"
   ],
   [
    "janji",
    "promise",
    "n"
   ],
   [
    "menepatinya",
    "to keep it (menepati janji: to keep a promise)",
    "v"
   ],
   [
    "memanfaatkan",
    "to make use of",
    "v"
   ],
   [
    "kesempatan",
    "chance, opportunity",
    "n"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions with hati, jatuh and mengambil",
   "summary": "An idiom does not mean the sum of its words: Maria adalah kutu buku. (Maria is a bookworm.)",
   "body": [
    "Some noun pairs have their own meaning. **Kutu buku** is literally “book louse”: **Maria adalah kutu buku.** **Buah bibir** is literally “fruit of the lips”, someone everybody talks about: **Janda kembang itu jadi buah bibir orang-orang di desa.** Nothing can be put between the two words.",
    "**Hati** (literally liver, the seat of feeling) forms many expressions. The adjective comes first and describes the person: **murah hati** (generous) is not “cheap”: **Cobalah untuk menjadi seorang yang murah hati dan pemaaf.** With **dengan** the phrase describes how something is done: **Tom melakukan apa yang Mary minta dengan berat hati.** Its opposite is **dengan senang hati**.",
    "**Jatuh** (to fall) marks a sudden change that nobody chose: **Peter jatuh cinta dengan gadis itu.** and **Tidak lama setelah dia tiba, dia jatuh sakit.**",
    "Some nouns choose their verb. A risk is taken with **mengambil**: **Apa kamu mau mengambil risiko?** A promise is made with **membuat** and kept with **menepati**: **Aku tak akan pernah membuat janji kalau aku tak bisa menepatinya.** A chance is used with **memanfaatkan**: **Kamu harus memanfaatkan kesempatan ini.**"
   ],
   "ex": [
    [
     "Maria adalah kutu buku.",
     "Maria is a bookworm."
    ],
    [
     "Tom melakukan apa yang Mary minta dengan berat hati.",
     "Tom reluctantly did what Mary asked."
    ],
    [
     "Cobalah untuk menjadi seorang yang murah hati dan pemaaf.",
     "Try to be a generous and forgiving person."
    ],
    [
     "Peter jatuh cinta dengan gadis itu.",
     "Peter fell in love with the girl."
    ],
    [
     "Tom mengambil alih situasi.",
     "Tom took charge of the situation."
    ],
    [
     "Aku tak akan pernah membuat janji kalau aku tak bisa menepatinya.",
     "I will never make a promise that I can’t keep."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: Maria is a bookworm. (use adalah)",
     [
      "Maria adalah kutu buku."
     ]
    ],
    [
     "Say in Indonesian: Peter fell in love with the girl. (use dengan)",
     [
      "Peter jatuh cinta dengan gadis itu."
     ]
    ],
    [
     "Ask a friend in Indonesian: Do you want to take a risk? (start with Apa)",
     [
      "Apa kamu mau mengambil risiko?",
      "Apakah kamu mau mengambil risiko?"
     ]
    ],
    [
     "Say to a friend in Indonesian: You must make use of this chance.",
     [
      "Kamu harus memanfaatkan kesempatan ini."
     ]
    ],
    [
     "Say in Indonesian: Tom took charge of the situation. (use alih)",
     [
      "Tom mengambil alih situasi."
     ]
    ],
    [
     "Say in Indonesian: Tom reluctantly did what Mary asked. (use berat hati)",
     [
      "Tom melakukan apa yang Mary minta dengan berat hati."
     ]
    ]
   ],
   "mistake": [
    "Dia jatuh di cinta.",
    "Dia jatuh cinta.",
    "The expression is fixed: nothing stands between jatuh and cinta."
   ]
  },
  "dialogue": {
   "title": "Buah bibir di kantor",
   "lines": [
    [
     "A",
     "Kamu tahu? Rudi jadi buah bibir di kantor.",
     "You know what? Rudi is the talk of the office."
    ],
    [
     "B",
     "Rudi si kutu buku itu? Kenapa?",
     "Rudi the bookworm? Why?"
    ],
    [
     "A",
     "Dia mengambil alih proyek besar itu setelah Bu Nina jatuh sakit.",
     "He took over that big project after Nina fell ill."
    ],
    [
     "B",
     "Wah, dia berani mengambil risiko.",
     "Wow, he dares to take a risk."
    ],
    [
     "A",
     "Awalnya dia menerimanya dengan berat hati, tetapi dia selalu menepati janji.",
     "At first he accepted it reluctantly, but he always keeps his promises."
    ],
    [
     "B",
     "Aku tidak iri hati. Dia memang bertanggung jawab.",
     "I’m not envious. He really is responsible."
    ],
    [
     "A",
     "Kita juga bisa ambil bagian. Ayo, kita manfaatkan kesempatan ini!",
     "We can take part too. Come on, let’s make use of this chance!"
    ]
   ],
   "qs": [
    {
     "q": "Why did Rudi take over the project?",
     "a": [
      "Nina fell ill",
      "because Nina fell ill",
      "Nina got sick"
     ]
    },
    {
     "q": "How did he feel about it at first?",
     "a": [
      "reluctant",
      "he was reluctant",
      "reluctantly"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Hal tersebut, baik … maupun, yaitu: keeping a text together",
  "goal": "Link sentences and paragraphs so that the reader always knows what each word refers to.",
  "can": [
   "Refer back with tersebut, hal ini and keduanya",
   "Join equals with baik … maupun and begitu juga",
   "Specify with yaitu, antara lain and misalnya"
  ],
  "words": [
   [
    "hal tersebut",
    "that matter, that fact",
    "phrase"
   ],
   [
    "hal ini",
    "this (matter), this fact",
    "phrase"
   ],
   [
    "maupun",
    "as well as, nor (after baik)",
    "conj"
   ],
   [
    "begitu juga",
    "so also, likewise",
    "phrase"
   ],
   [
    "masing-masing",
    "each, respectively",
    "adv"
   ],
   [
    "keduanya",
    "both of them",
    "pron"
   ],
   [
    "yaitu",
    "namely",
    "conj"
   ],
   [
    "misalnya",
    "for example",
    "adv"
   ],
   [
    "antara lain",
    "among others, including",
    "phrase"
   ],
   [
    "singkatnya",
    "in short",
    "adv"
   ],
   [
    "sementara",
    "while, whereas; temporary",
    "conj"
   ],
   [
    "terdiri dari",
    "to consist of",
    "phrase"
   ],
   [
    "menyebabkan",
    "to cause",
    "v"
   ],
   [
    "menimbulkan",
    "to give rise to",
    "v"
   ],
   [
    "dampak",
    "impact",
    "n"
   ],
   [
    "kolam renang",
    "swimming pool",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cohesion: tersebut, hal ini, baik … maupun, begitu juga, yaitu",
   "summary": "Pick up a whole earlier idea with hal ini: Hal ini membuatnya merasa curiga. (This made her feel suspicious.)",
   "body": [
    "**Tersebut** (literally “mentioned”) points to one noun that has already appeared: **Kereta tersebut terguling.** It belongs to writing; in speech **itu** does the same job. It cannot introduce something new.",
    "To pick up a whole idea, not one noun, put **hal** first: **Hal ini membuatnya merasa curiga.** and **Baru kemarin saya tahu hal tersebut.** Good paragraphs often open this way.",
    "**Baik … maupun** joins two equals. With **tidak** it means “neither … nor”: **Baik Tom maupun Mary tidak memiliki kolam renang.** To avoid repeating a clause, use **begitu juga**: **Adikku tidak begitu tahu bagaimana caranya memasak, begitu juga denganku.**",
    "**Keduanya** replaces two nouns together: **Keduanya selamat.** **Masing-masing** separates them again: **Masing-masing anak memiliki kamarnya sendiri.**",
    "**Yaitu** gives the full list: **Machu Picchu terdiri dari tiga struktur utama, yaitu Intihuatana, Kuil Matahari, dan Ruangan Tiga Jendela.** **Antara lain** gives only some members, so never close such a list with “and so on”. **Sementara** sets two facts side by side."
   ],
   "ex": [
    [
     "Baik Tom maupun Mary tidak memiliki kolam renang.",
     "Neither Tom nor Mary has a swimming pool."
    ],
    [
     "Hal ini membuatnya merasa curiga.",
     "This made her feel suspicious."
    ],
    [
     "Baru kemarin saya tahu hal tersebut.",
     "It was only yesterday that I learned of that."
    ],
    [
     "Masing-masing anak memiliki kamarnya sendiri.",
     "Each child has their own room."
    ],
    [
     "Adikku tidak begitu tahu bagaimana caranya memasak, begitu juga denganku.",
     "My younger sister doesn’t really know how to cook, and neither do I."
    ],
    [
     "Machu Picchu terdiri dari tiga struktur utama, yaitu Intihuatana, Kuil Matahari, dan Ruangan Tiga Jendela.",
     "Machu Picchu consists of three main structures, namely Intihuatana, the Temple of the Sun, and the Room of the Three Windows."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: Neither Tom nor Mary has a swimming pool. (use memiliki)",
     [
      "Baik Tom maupun Mary tidak memiliki kolam renang."
     ]
    ],
    [
     "Say in Indonesian: This made her feel suspicious. (start with Hal ini)",
     [
      "Hal ini membuatnya merasa curiga."
     ]
    ],
    [
     "Say in Indonesian: Each child has their own room. (start with Masing-masing)",
     [
      "Masing-masing anak memiliki kamarnya sendiri."
     ]
    ],
    [
     "Say in Indonesian: Both of them survived. (one word for “both of them”)",
     [
      "Keduanya selamat."
     ]
    ],
    [
     "Say in Indonesian: It was only yesterday that I learned of that. (use Baru kemarin, saya and hal tersebut)",
     [
      "Baru kemarin saya tahu hal tersebut."
     ]
    ]
   ],
   "mistake": [
    "Baik Tom dan Mary tidak memiliki kolam renang.",
    "Baik Tom maupun Mary tidak memiliki kolam renang.",
    "The partner of baik is maupun, not dan."
   ]
  },
  "dialogue": {
   "title": "Memperbaiki sebuah artikel",
   "lines": [
    [
     "A",
     "Artikelmu menarik, tetapi paragraf kedua sulit dipahami.",
     "Your article is interesting, but the second paragraph is hard to understand."
    ],
    [
     "B",
     "Yang mana? Bagian tentang banjir?",
     "Which one? The part about the flood?"
    ],
    [
     "A",
     "Ya. Kamu menulis “itu” lima kali. Coba pakai kata lain, misalnya “banjir tersebut” atau “hal ini”.",
     "Yes. You wrote “itu” five times. Try other words, for example “banjir tersebut” or “hal ini”."
    ],
    [
     "B",
     "Baik. Lalu, bagaimana dengan akhir paragraf itu?",
     "All right. And what about the end of that paragraph?"
    ],
    [
     "A",
     "Banjir itu menimbulkan dua dampak, tetapi kamu hanya menyebut satu.",
     "The flood had two impacts, but you only mention one."
    ],
    [
     "B",
     "Benar juga. Dampaknya ada dua, yaitu kerusakan jalan dan penundaan kereta.",
     "True. There are two impacts, namely damage to roads and train delays."
    ],
    [
     "A",
     "Nah, sekarang keduanya jelas, baik bagi pembaca maupun bagiku.",
     "There, now both are clear, to the reader and to me alike."
    ]
   ],
   "qs": [
    {
     "q": "Which word did B use too often?",
     "a": [
      "itu"
     ]
    },
    {
     "q": "What were the two impacts of the flood?",
     "a": [
      "road damage and train delays",
      "damage to roads and train delays",
      "damaged roads and train delays"
     ]
    }
   ]
  },
  "text": {
   "title": "Dua desa, satu sungai",
   "kind": "Article",
   "paras": [
    [
     "Di tepi sebuah sungai terdapat dua desa. Keduanya bergantung pada air sungai tersebut, baik untuk pertanian maupun untuk kehidupan sehari-hari.",
     "On the bank of a river there are two villages. Both depend on the water of that river, for farming as well as for daily life."
    ],
    [
     "Beberapa tahun yang lalu, desa pertama membangun sebuah kolam besar. Hal ini menyebabkan air di desa kedua berkurang. Penduduk desa pertama merasa senang, sementara penduduk desa kedua mulai khawatir.",
     "A few years ago, the first village built a large pond. This caused the water in the second village to decrease. The people of the first village were pleased, while those of the second began to worry."
    ],
    [
     "Akhirnya kedua desa membuat perjanjian yang terdiri dari dua bagian, yaitu jadwal penggunaan air dan rencana untuk musim kemarau. Singkatnya, masing-masing desa mendapat air, dan masalah tersebut selesai tanpa pertengkaran.",
     "In the end the two villages made an agreement consisting of two parts, namely a schedule for using the water and a plan for the dry season. In short, each village gets water, and the problem was settled without a quarrel."
    ]
   ],
   "qs": [
    {
     "q": "What caused the water in the second village to decrease?",
     "a": [
      "a large pond built by the first village",
      "the pond",
      "the first village built a pond"
     ]
    },
    {
     "q": "What are the two parts of the agreement?",
     "a": [
      "a water schedule and a plan for the dry season",
      "a schedule and a dry season plan",
      "a schedule for using water and a plan for the dry season"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Memang … tetapi, sekalipun: conceding and disagreeing politely",
  "goal": "Accept part of someone’s point, then disagree without causing offence.",
  "can": [
   "Concede with memang … tetapi",
   "Disagree softly with kurang setuju and masih ragu",
   "Set an argument aside with sekalipun and terlepas dari"
  ],
  "words": [
   [
    "memang",
    "indeed, admittedly",
    "adv"
   ],
   [
    "kurang setuju",
    "not quite to agree",
    "phrase"
   ],
   [
    "sepenuhnya",
    "completely, fully",
    "adv"
   ],
   [
    "ragu",
    "doubtful, to doubt",
    "adj"
   ],
   [
    "enggan",
    "reluctant",
    "adj"
   ],
   [
    "sekalipun",
    "even if, even",
    "conj"
   ],
   [
    "terlepas dari",
    "apart from, regardless of",
    "phrase"
   ],
   [
    "kecuali",
    "except, unless",
    "conj"
   ],
   [
    "keberatan",
    "objection; to mind",
    "n"
   ],
   [
    "pendapat",
    "opinion",
    "n"
   ],
   [
    "menarik",
    "interesting",
    "adj"
   ],
   [
    "keputusan",
    "decision",
    "n"
   ],
   [
    "situasi",
    "situation",
    "n"
   ],
   [
    "serius",
    "serious",
    "adj"
   ],
   [
    "keuntungan",
    "advantage, profit",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite disagreement: memang … tetapi, kurang setuju, sekalipun",
   "summary": "Concede first, then object: Di satu sisi kamu memang benar, tapi aku masih ragu. (In a way you are right, but I still have doubts.)",
   "body": [
    "**Memang** admits that a point is true, and the listener then expects a **tetapi** or **tapi**: **Di satu sisi kamu memang benar, tapi aku masih ragu.** Without a “but” it simply confirms: **Kau memang benar.**",
    "**Kurang** (less, not quite) softens **tidak**: **Ini adalah alasan kenapa saya kurang setuju dengan Anda.** The meaning is still disagreement. Compare the direct **Aku tidak setuju dengan keputusan kalian.** and full agreement: **Saya sepenuhnya setuju.**",
    "Prepare bad news by showing that you do not like saying it: **Aku enggan mengatakannya, tapi situasinya memang sangat serius.**",
    "**Sekalipun** (even if) accepts a condition and denies that it matters: **Pertama, saya tidak bisa pergi. Kedua, saya tidak akan pergi sekalipun saya bisa.** **Terlepas dari** does the same before a noun: **terlepas dari keuntungan** means regardless of the advantages.",
    "**Kecuali kalau** (unless) leaves a way out, which is polite: **Kamu tidak harus pergi kecuali kalau kamu memang mau.** Praise before an objection helps too: **Pendapat Anda menarik.**"
   ],
   "ex": [
    [
     "Di satu sisi kamu memang benar, tapi aku masih ragu.",
     "In a way you are right, but I still have doubts."
    ],
    [
     "Ini adalah alasan kenapa saya kurang setuju dengan Anda.",
     "This is the reason I don’t quite agree with you."
    ],
    [
     "Aku enggan mengatakannya, tapi situasinya memang sangat serius.",
     "I am reluctant to say it, but the situation really is very serious."
    ],
    [
     "Pertama, saya tidak bisa pergi. Kedua, saya tidak akan pergi sekalipun saya bisa.",
     "First, I can’t go. Second, I wouldn’t go even if I could."
    ],
    [
     "Kamu tidak harus pergi kecuali kalau kamu memang mau.",
     "You don’t have to go unless you really want to."
    ],
    [
     "Saya sepenuhnya setuju.",
     "I agree completely."
    ]
   ],
   "drills": [
    [
     "To a friend, say in Indonesian: In a way you are right, but I still have doubts. (start with Di satu sisi, use tapi)",
     [
      "Di satu sisi kamu memang benar, tapi aku masih ragu.",
      "Di satu sisi kamu memang benar, tetapi aku masih ragu."
     ]
    ],
    [
     "Formally, say in Indonesian: Your opinion is interesting.",
     [
      "Pendapat Anda menarik."
     ]
    ],
    [
     "Formally, say in Indonesian: I agree completely. (use sepenuhnya)",
     [
      "Saya sepenuhnya setuju.",
      "Saya setuju sepenuhnya."
     ]
    ],
    [
     "Say in Indonesian to a group of friends: I don’t agree with your decision. (use aku and kalian)",
     [
      "Aku tidak setuju dengan keputusan kalian."
     ]
    ],
    [
     "To a friend, say in Indonesian: You don’t have to go unless you really want to. (use kecuali kalau and memang)",
     [
      "Kamu tidak harus pergi kecuali kalau kamu memang mau."
     ]
    ]
   ],
   "mistake": [
    "Saya memang setuju, tetapi Anda salah semuanya.",
    "Pendapat Anda memang menarik, tetapi saya kurang setuju.",
    "Memang must admit something you can really accept; then kurang setuju keeps the objection polite."
   ]
  },
  "dialogue": {
   "title": "Di ruang rapat",
   "lines": [
    [
     "A",
     "Menurut saya, kita harus memindahkan kantor ke luar kota. Sewanya jauh lebih murah.",
     "In my view, we should move the office out of town. The rent is much lower."
    ],
    [
     "B",
     "Pendapat Anda menarik, dan sewanya memang lebih murah. Namun, saya masih ragu.",
     "Your opinion is interesting, and the rent is indeed lower. However, I still have doubts."
    ],
    [
     "A",
     "Apa keberatan Anda?",
     "What is your objection?"
    ],
    [
     "B",
     "Terlepas dari keuntungan itu, sebagian besar pegawai tinggal di pusat kota.",
     "Regardless of that advantage, most of the staff live in the city centre."
    ],
    [
     "A",
     "Mereka bisa naik kereta.",
     "They can take the train."
    ],
    [
     "B",
     "Saya kurang setuju. Sekalipun ada kereta, perjalanannya dua jam.",
     "I don’t quite agree. Even if there is a train, the journey takes two hours."
    ],
    [
     "A",
     "Baik. Kita tidak akan pindah kecuali kalau mayoritas pegawai setuju.",
     "All right. We will not move unless a majority of the staff agree."
    ],
    [
     "B",
     "Saya sepenuhnya setuju.",
     "I agree completely."
    ]
   ],
   "qs": [
    {
     "q": "What advantage does B admit?",
     "a": [
      "the rent is lower",
      "lower rent",
      "cheaper rent"
     ]
    },
    {
     "q": "On what condition will they move?",
     "a": [
      "if a majority of the staff agree",
      "if most of the staff agree",
      "a majority of staff agree"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Tadinya, ternyata, sejak itu: stories with shifting time",
  "goal": "Tell a story that moves back and forth in time and lets the reader discover things with the characters.",
  "can": [
   "Show a broken plan with tadinya … tetapi",
   "Reveal a discovery with ternyata",
   "Order events out of sequence with sebelum, tidak lama setelah and sejak itu"
  ],
  "words": [
   [
    "tadinya",
    "originally, at first",
    "adv"
   ],
   [
    "ternyata",
    "it turns out, it turned out",
    "adv"
   ],
   [
    "tiba-tiba",
    "suddenly",
    "adv"
   ],
   [
    "untungnya",
    "fortunately",
    "adv"
   ],
   [
    "sayangnya",
    "unfortunately",
    "adv"
   ],
   [
    "tidak lama setelah",
    "not long after",
    "phrase"
   ],
   [
    "saat itu",
    "at that moment, then",
    "phrase"
   ],
   [
    "sejak itu",
    "since then",
    "phrase"
   ],
   [
    "terakhir kali",
    "the last time",
    "phrase"
   ],
   [
    "menyadari",
    "to realise",
    "v"
   ],
   [
    "kebakaran",
    "fire (that burns a building)",
    "n"
   ],
   [
    "mendobrak",
    "to break down (a door)",
    "v"
   ],
   [
    "melintasi",
    "to cross",
    "v"
   ],
   [
    "nelayan",
    "fisherman",
    "n"
   ],
   [
    "tiba",
    "to arrive",
    "v"
   ],
   [
    "asap",
    "smoke",
    "n"
   ]
  ],
  "grammar": {
   "title": "Shifting time and viewpoint: tadinya, ternyata, saat itu, sejak itu",
   "summary": "Show a plan that failed with tadinya: Tadinya dia akan makan malam bersama kami, tetapi tiba-tiba dia jatuh sakit. (He was going to have dinner with us, but he suddenly fell ill.)",
   "body": [
    "**Tadinya** (originally) with **akan** gives “was going to”, and the reader waits for the change: **Tadinya dia akan makan malam bersama kami, tetapi tiba-tiba dia jatuh sakit.**",
    "**Ternyata** marks the moment when somebody finds out the truth: **Ternyata menjadi nelayan bukan pekerjaan mudah.** It shows the view of the person who discovers, so do not use it for something that person always knew.",
    "Because verbs have no tense, time words tell the reader which event came first. **Dia meninggal sebelum saya sampai di sana.** puts the death first although the visit is the story. **Tidak lama setelah dia tiba, dia jatuh sakit.** puts the two events close together.",
    "**Saat itu** stops the clock and describes the scene: **Saat itu gelap, dan aku tidak dapat melihat siapa yang datang melintasi jalan itu.** **Sejak itu** jumps forward to what is still true: **Dia sudah tidak berbicara dengan saya lagi sejak itu.**",
    "**Untungnya** and **sayangnya** let the narrator judge an event in one word: **Sayangnya, tidak ada yang memberi tahu kami.**"
   ],
   "ex": [
    [
     "Tadinya dia akan makan malam bersama kami, tetapi tiba-tiba dia jatuh sakit.",
     "He was going to have dinner with us, but he suddenly fell ill."
    ],
    [
     "Ternyata menjadi nelayan bukan pekerjaan mudah.",
     "It turns out that being a fisherman is no easy job."
    ],
    [
     "Tidak lama setelah dia tiba, dia jatuh sakit.",
     "Not long after he arrived, he fell ill."
    ],
    [
     "Dia meninggal sebelum saya sampai di sana.",
     "She died before I got there."
    ],
    [
     "Saat itu gelap, dan aku tidak dapat melihat siapa yang datang melintasi jalan itu.",
     "It was dark then, and I could not see who was coming across the road."
    ],
    [
     "Dia sudah tidak berbicara dengan saya lagi sejak itu.",
     "He has not spoken to me since then."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: It turns out that being a fisherman is no easy job. (use bukan pekerjaan mudah)",
     [
      "Ternyata menjadi nelayan bukan pekerjaan mudah."
     ]
    ],
    [
     "Say in Indonesian: Not long after he arrived, he fell ill. (use tiba)",
     [
      "Tidak lama setelah dia tiba, dia jatuh sakit."
     ]
    ],
    [
     "Say in Indonesian: She died before I got there. (use saya and sampai)",
     [
      "Dia meninggal sebelum saya sampai di sana."
     ]
    ],
    [
     "Say in Indonesian: Unfortunately, no one told us. (use kami)",
     [
      "Sayangnya, tidak ada yang memberi tahu kami."
     ]
    ],
    [
     "Say in Indonesian: Someone broke into my apartment last night. (use -ku and semalam)",
     [
      "Seseorang mendobrak masuk apartemenku semalam."
     ]
    ]
   ],
   "mistake": [
    "Ternyata nama saya Budi.",
    "Nama saya Budi.",
    "Ternyata is for a discovery. You have always known your own name."
   ]
  },
  "dialogue": {
   "title": "Malam kebakaran itu",
   "lines": [
    [
     "A",
     "Kapan terakhir kali kamu bertemu dengan Pak Harun?",
     "When was the last time you met Mr Harun?"
    ],
    [
     "B",
     "Pada malam kebakaran itu. Tadinya aku akan makan malam di rumahnya.",
     "On the night of the fire. I was going to have dinner at his house."
    ],
    [
     "A",
     "Lalu apa yang terjadi?",
     "Then what happened?"
    ],
    [
     "B",
     "Tidak lama setelah aku tiba, tiba-tiba ada asap dari rumah sebelah.",
     "Not long after I arrived, there was suddenly smoke from the house next door."
    ],
    [
     "A",
     "Apakah ada orang di dalam?",
     "Was there anyone inside?"
    ],
    [
     "B",
     "Saat itu kami tidak tahu. Pak Harun mendobrak pintunya. Ternyata ada dua anak di sana.",
     "We didn’t know then. Mr Harun broke down the door. It turned out there were two children there."
    ],
    [
     "A",
     "Mereka selamat?",
     "Did they survive?"
    ],
    [
     "B",
     "Untungnya, keduanya selamat. Sejak itu, mereka memanggilnya Kakek.",
     "Fortunately, both survived. Since then, they have called him Grandpa."
    ]
   ],
   "qs": [
    {
     "q": "What was B going to do at Mr Harun’s house?",
     "a": [
      "have dinner",
      "eat dinner",
      "to have dinner"
     ]
    },
    {
     "q": "Who was inside the burning house?",
     "a": [
      "two children",
      "2 children",
      "children"
     ]
    }
   ]
  },
  "text": {
   "title": "Perahu Paman",
   "kind": "Story",
   "paras": [
    [
     "Ketika aku berumur sepuluh tahun, pamanku mengajakku pergi ke laut. Tadinya kami hanya akan memancing selama satu jam. Saat itu langit cerah dan anginnya pelan.",
     "When I was ten, my uncle took me out to sea. We were only going to fish for an hour. The sky was clear then and the wind was light."
    ],
    [
     "Tiba-tiba langit menjadi gelap. Pamanku tidak berkata apa-apa, tetapi tangannya memegang perahu erat-erat. Bertahun-tahun kemudian, barulah aku menyadari bahwa dia juga takut.",
     "Suddenly the sky turned dark. My uncle said nothing, but his hands held the boat tightly. Only years later did I realise that he had been afraid too."
    ],
    [
     "Untungnya, kami sampai di pantai sebelum malam. Ternyata ibuku sudah menunggu di sana sejak hujan mulai turun. Sejak itu, aku tidak pernah lagi mengatakan bahwa menjadi nelayan adalah pekerjaan yang mudah.",
     "Fortunately, we reached the beach before nightfall. It turned out that my mother had been waiting there since the rain began. Since then, I have never again said that being a fisherman is an easy job."
    ]
   ],
   "qs": [
    {
     "q": "What did the narrator realise only years later?",
     "a": [
      "that his uncle was afraid too",
      "the uncle was afraid too",
      "his uncle had been afraid"
     ]
    },
    {
     "q": "Who was waiting on the beach?",
     "a": [
      "the narrator’s mother",
      "his mother",
      "the mother",
      "mother"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dengan, tanpa, sambil: packing ideas into one sentence",
  "goal": "Combine several actions in one clear long sentence, as careful writers do.",
  "can": [
   "Give the means with dengan + verb",
   "Say what did not happen with tanpa + verb",
   "Join actions by the same person with sambil and selagi"
  ],
  "words": [
   [
    "sambil",
    "while (doing)",
    "conj"
   ],
   [
    "mengobrol",
    "to chat",
    "v"
   ],
   [
    "bahasa isyarat",
    "sign language",
    "n"
   ],
   [
    "berkomunikasi",
    "to communicate",
    "v"
   ],
   [
    "mengemudi",
    "to drive",
    "v"
   ],
   [
    "mengetik",
    "to type",
    "v"
   ],
   [
    "membahayakan",
    "to endanger",
    "v"
   ],
   [
    "keselamatan",
    "safety",
    "n"
   ],
   [
    "memecahkan",
    "to break; to solve",
    "v"
   ],
   [
    "memperluas",
    "to widen, to expand",
    "v"
   ],
   [
    "wawasan",
    "insight, outlook",
    "n"
   ],
   [
    "mencari nafkah",
    "to earn a living",
    "phrase"
   ],
   [
    "paling tidak",
    "at least",
    "phrase"
   ],
   [
    "menghabiskan waktu",
    "to spend time",
    "phrase"
   ],
   [
    "alat tulis",
    "stationery",
    "n"
   ],
   [
    "sambil menyelam minum air",
    "to kill two birds with one stone",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Long sentences: dengan, tanpa, sambil, untuk + verb",
   "summary": "Give the means with dengan + verb: Aku memperluas wawasanku dengan membaca buku. (I broaden my outlook by reading books.)",
   "body": [
    "**Dengan** + verb answers “by doing what?”: **Aku memperluas wawasanku dengan membaca buku.** and **Orang bisu bisa berkomunikasi dengan menggunakan bahasa isyarat.** The doer is the subject of the main clause and is not repeated.",
    "**Tanpa** + verb says what did not happen, so no **tidak** is needed: **Murid itu pergi tanpa berkata sesuatu.** With **tidak bisa** in the main clause it expresses a necessary condition: **Kita tidak bisa membuat omelet tanpa memecahkan telur.**",
    "**Sambil** adds a second action by the same person at the same time: **Mereka mengobrol sambil minum kopi.** The proverb **Sambil menyelam minum air** (while diving, drink water) uses it too. **Selagi** can take its own subject: **Mengetik SMS selagi Anda mengemudi bisa membahayakan keselamatan Anda.**",
    "That sentence also shows that a whole verb phrase, **mengetik SMS**, can be the subject. No extra word such as “it” is needed.",
    "**Untuk** + verb at the front sets out the goal before the condition: **Untuk bisa membeli sebuah tiket, Anda harus menunggu paling tidak satu jam.** One long sentence should hold one main idea; if the reader must search for the main verb, divide it."
   ],
   "ex": [
    [
     "Aku memperluas wawasanku dengan membaca buku.",
     "I broaden my outlook by reading books."
    ],
    [
     "Orang bisu bisa berkomunikasi dengan menggunakan bahasa isyarat.",
     "People who cannot speak can communicate using sign language."
    ],
    [
     "Murid itu pergi tanpa berkata sesuatu.",
     "The student left without saying anything."
    ],
    [
     "Mereka mengobrol sambil minum kopi.",
     "They chatted while drinking coffee."
    ],
    [
     "Mengetik SMS selagi Anda mengemudi bisa membahayakan keselamatan Anda.",
     "Texting while you drive can endanger your safety."
    ],
    [
     "Untuk bisa membeli sebuah tiket, Anda harus menunggu paling tidak satu jam.",
     "To be able to buy a ticket, you have to wait at least an hour."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: They chatted while drinking coffee. (use sambil)",
     [
      "Mereka mengobrol sambil minum kopi."
     ]
    ],
    [
     "Say in Indonesian: The student left without saying anything. (use murid and berkata sesuatu)",
     [
      "Murid itu pergi tanpa berkata sesuatu."
     ]
    ],
    [
     "Say in Indonesian: I broaden my outlook by reading books. (use aku and wawasan)",
     [
      "Aku memperluas wawasanku dengan membaca buku."
     ]
    ],
    [
     "Say in Indonesian: We cannot make an omelette without breaking eggs. (use kita and memecahkan)",
     [
      "Kita tidak bisa membuat omelet tanpa memecahkan telur."
     ]
    ],
    [
     "Say in Indonesian: Tom spends a lot of his time reading. (use banyak menghabiskan waktunya)",
     [
      "Tom banyak menghabiskan waktunya dengan membaca."
     ]
    ]
   ],
   "mistake": [
    "Murid itu pergi tanpa tidak berkata sesuatu.",
    "Murid itu pergi tanpa berkata sesuatu.",
    "Tanpa is already negative; tidak would reverse the meaning."
   ]
  },
  "dialogue": {
   "title": "Sambil menyelam minum air",
   "lines": [
    [
     "A",
     "Bagaimana caramu belajar bahasa Jepang tanpa pergi ke kursus?",
     "How do you learn Japanese without going to a course?"
    ],
    [
     "B",
     "Dengan bekerja di toko alat tulis. Banyak pelanggannya orang Jepang.",
     "By working in a stationery shop. Many of its customers are Japanese."
    ],
    [
     "A",
     "Jadi, kamu mencari nafkah sambil belajar?",
     "So you earn a living while learning?"
    ],
    [
     "B",
     "Ya, sambil menyelam minum air!",
     "Yes, two birds with one stone!"
    ],
    [
     "A",
     "Kapan kamu menghafal kata-kata baru?",
     "When do you memorise new words?"
    ],
    [
     "B",
     "Di kereta. Aku menghabiskan paling tidak satu jam di sana setiap hari.",
     "On the train. I spend at least an hour there every day."
    ],
    [
     "A",
     "Untung kamu tidak mengemudi. Belajar selagi mengemudi bisa membahayakan keselamatanmu.",
     "Lucky you don’t drive. Studying while driving could endanger your safety."
    ]
   ],
   "qs": [
    {
     "q": "Where does B work?",
     "a": [
      "in a stationery shop",
      "a stationery shop",
      "stationery shop"
     ]
    },
    {
     "q": "Where does B memorise words?",
     "a": [
      "on the train",
      "train",
      "in the train"
     ]
    }
   ]
  }
 }
]);
