import { advBlock } from './_adv.js';

// Malay B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MS = advBlock('ms', 28, [
 {
  "level": "A1",
  "title": "Adakah …? Yes/no questions",
  "goal": "Ask and answer simple yes/no questions with adakah, -kah and the tag kan.",
  "can": [
   "Ask a yes/no question with adakah: Adakah anda faham?",
   "Ask with -kah on the key word: Bolehkah awak tolong saya?",
   "Check what you think is true with kan or tak at the end: Semua okey tak?"
  ],
  "words": [
   [
    "adakah",
    "question word that opens a yes/no question",
    "particle"
   ],
   [
    "benarkah",
    "is it true?",
    "phrase"
   ],
   [
    "bolehkah",
    "can? may?",
    "phrase"
   ],
   [
    "sudahkah",
    "have … already?",
    "phrase"
   ],
   [
    "pasti",
    "sure",
    "adj"
   ],
   [
    "faham",
    "understand",
    "v"
   ],
   [
    "sibuk",
    "busy",
    "adj"
   ],
   [
    "kahwin",
    "married; marry",
    "v"
   ],
   [
    "bantuan",
    "help",
    "n"
   ],
   [
    "perlukan",
    "need",
    "v"
   ],
   [
    "kan",
    "right? (tag at the end of a question)",
    "particle"
   ],
   [
    "sentiasa",
    "always",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Yes/no questions: adakah, -kah and kan",
   "summary": "Put adakah in front of a statement to ask a yes/no question: Adakah anda faham? (Do you understand?)",
   "body": [
    "The simplest way to turn a statement into a yes/no question is to put **adakah** in front of it. The rest of the sentence does not change: **Adakah awak sentiasa sibuk?** means 'Are you always busy?', and **Adakah anda faham?** means 'Do you understand?'.",
    "You can also add **-kah** to the word you are really asking about and put that word first. **Bolehkah awak tolong saya?** ('Can you give me a hand?') puts **boleh** first; **Sudahkah awak makan?** ('Have you eaten?') puts **sudah** first. A single word with -kah can be a whole question: **Benarkah?** ('Is it true?').",
    "In everyday speech a statement said with a questioning voice is enough: **Awak baru?** ('Are you new?'). To check something you expect to be true, add **kan** at the end, as in **Awak tak takut, kan?** ('You're not afraid, are you?'). Casual speech also adds **tak** at the end: **Semua okey tak?** ('Is everyone OK?').",
    "To answer, start with **ya** or **tidak** and add more if you like, as in **Ya, kami baik sahaja.** ('Yes, we're fine.')."
   ],
   "ex": [
    [
     "Adakah awak sentiasa sibuk?",
     "Are you always busy?"
    ],
    [
     "Adakah anda faham?",
     "Do you understand?"
    ],
    [
     "Bolehkah awak tolong saya?",
     "Can you give me a hand?"
    ],
    [
     "Sudahkah awak makan?",
     "Have you eaten?"
    ],
    [
     "Awak tak takut, kan?",
     "You're not afraid, are you?"
    ],
    [
     "Adakah awak perlukan bantuan?",
     "Do you need help?"
    ]
   ],
   "drills": [
    [
     "Ask in Malay with adakah (use anda): Do you understand?",
     [
      "Adakah anda faham?"
     ]
    ],
    [
     "Ask in Malay with one word ending in -kah: Is it true?",
     [
      "Benarkah?",
      "Betulkah?"
     ]
    ],
    [
     "Ask in Malay with -kah (use awak): Have you eaten?",
     [
      "Sudahkah awak makan?"
     ]
    ],
    [
     "Ask in Malay with adakah (use awak): Do you need help?",
     [
      "Adakah awak perlukan bantuan?"
     ]
    ],
    [
     "Ask in Malay with bolehkah (use awak): Can you help me?",
     [
      "Bolehkah awak tolong saya?"
     ]
    ],
    [
     "Ask in Malay with adakah (use anda): Are you sure?",
     [
      "Adakah anda pasti?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Di pejabat",
   "lines": [
    [
     "A",
     "Adakah awak sibuk?",
     "Are you busy?"
    ],
    [
     "B",
     "Tidak. Adakah awak perlukan bantuan?",
     "No. Do you need help?"
    ],
    [
     "A",
     "Ya. Adakah awak mempunyai ubat batuk?",
     "Yes. Do you have something for a cough?"
    ],
    [
     "B",
     "Ya, ada. Awak sakit, kan?",
     "Yes, I do. You're ill, aren't you?"
    ],
    [
     "A",
     "Ya. Tekak saya kering.",
     "Yes. My throat is dry."
    ],
    [
     "B",
     "Sudahkah awak makan?",
     "Have you eaten?"
    ],
    [
     "A",
     "Belum.",
     "Not yet."
    ],
    [
     "B",
     "Jom makan. Semua okey tak?",
     "Let's eat. Is everything OK?"
    ]
   ],
   "qs": [
    {
     "q": "What does A need?",
     "a": [
      "cough medicine",
      "something for a cough",
      "medicine"
     ]
    },
    {
     "q": "Has A eaten?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A new classmate has joined your Malay class. Write five or six yes/no questions you could ask them to get to know them, using adakah and at least one word with -kah.",
   "sub": "Questions that start with adakah, at least one -kah question, and polite awak or anda throughout.",
   "use": [
    "adakah",
    "bolehkah",
    "sibuk"
   ],
   "model": [
    "Adakah awak tinggal bersama keluarga awak? Adakah awak sentiasa sibuk? Adakah awak sudah kahwin? Bolehkah awak bercakap bahasa Turki? Sudahkah awak makan? Adakah awak perlukan bantuan?",
    "The model mixes adakah questions with -kah questions and keeps to one form of 'you' (awak)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Kelmarin, tadi, baru sahaja: the past",
  "goal": "Talk about what happened yesterday, earlier and years ago using time words and telah or baru sahaja.",
  "can": [
   "Place an event in the past with kelmarin, malam tadi and tiga tahun lalu",
   "Say something is finished with telah: Tom telah lulus ujian",
   "Say something has just happened with baru sahaja: Beliau baru sahaja beredar"
  ],
  "words": [
   [
    "telah",
    "already; marks a finished action",
    "particle"
   ],
   [
    "kelmarin",
    "yesterday",
    "adv"
   ],
   [
    "tadi",
    "earlier, a while ago",
    "adv"
   ],
   [
    "malam tadi",
    "last night",
    "phrase"
   ],
   [
    "baru sahaja",
    "just (a moment ago)",
    "phrase"
   ],
   [
    "lalu",
    "ago; last",
    "adv"
   ],
   [
    "beredar",
    "leave, move off",
    "v"
   ],
   [
    "bertemu",
    "meet",
    "v"
   ],
   [
    "lulus",
    "pass (a test)",
    "v"
   ],
   [
    "ujian",
    "test",
    "n"
   ],
   [
    "membaiki",
    "repair",
    "v"
   ],
   [
    "bumbung",
    "roof",
    "n"
   ],
   [
    "hospital",
    "hospital",
    "n"
   ]
  ],
  "grammar": {
   "title": "Talking about the past without changing the verb",
   "summary": "Malay verbs do not change for the past; a time word does the work: Dia balik kelmarin. (He went home yesterday.)",
   "body": [
    "A Malay verb has the same form for past and present. In **Dia balik kelmarin** ('He went home yesterday') the verb **balik** is unchanged; the time word **kelmarin** tells you it is past.",
    "Time words usually come at the end of the sentence, but can come first: **Dia pergi ke hospital kelmarin** and **Kelmarin kami menulis esei kami** ('Yesterday we wrote our essays'). **Tadi** means 'earlier' and follows a time noun: **malam tadi** is 'last night', as in **Kami telah pergi menonton wayang itu malam tadi**.",
    "**Lalu** after a length of time means 'ago': **Tom dan Mary bertemu tiga tahun lalu** ('Tom and Mary met three years ago'). After **tahun** alone it means 'last': **tahun lalu**, 'last year'.",
    "**Telah** before a verb marks the action as completed: **Tom telah lulus ujian** ('Tom passed the test'). **Baru sahaja** means it has only just happened: **Beliau baru sahaja beredar** ('She just left')."
   ],
   "ex": [
    [
     "Dia balik kelmarin.",
     "He went home yesterday."
    ],
    [
     "Beliau baru sahaja beredar.",
     "She just left."
    ],
    [
     "Tom dan Mary bertemu tiga tahun lalu.",
     "Tom and Mary met three years ago."
    ],
    [
     "Kami telah pergi menonton wayang itu malam tadi.",
     "We went to see that film last night."
    ],
    [
     "Tom telah lulus ujian.",
     "Tom passed the test."
    ],
    [
     "Dia pergi ke hospital kelmarin.",
     "He went to the hospital yesterday."
    ]
   ],
   "drills": [
    [
     "Say in Malay: He went home yesterday. (use balik)",
     [
      "Dia balik kelmarin."
     ]
    ],
    [
     "Say in Malay with baru sahaja (use beliau): She just left.",
     [
      "Beliau baru sahaja beredar."
     ]
    ],
    [
     "Say in Malay: Tom and Mary met three years ago.",
     [
      "Tom dan Mary bertemu tiga tahun lalu."
     ]
    ],
    [
     "Say in Malay with telah: Tom passed the test.",
     [
      "Tom telah lulus ujian."
     ]
    ],
    [
     "Say in Malay: He went to the hospital yesterday. (use dia)",
     [
      "Dia pergi ke hospital kelmarin."
     ]
    ],
    [
     "Say in Malay: I've just finished mopping the floor.",
     [
      "Saya baru sahaja selesai mengemop lantai."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kenapa tidak hadir?",
   "lines": [
    [
     "A",
     "Mengapa awak tidak hadir kelmarin?",
     "Why were you absent yesterday?"
    ],
    [
     "B",
     "Saya pergi ke hospital kelmarin.",
     "I went to the hospital yesterday."
    ],
    [
     "A",
     "Awak sakit?",
     "Were you ill?"
    ],
    [
     "B",
     "Bukan saya. Ibu saya sakit.",
     "Not me. My mother was ill."
    ],
    [
     "A",
     "Dia sudah balik?",
     "Has she gone home?"
    ],
    [
     "B",
     "Ya, dia balik malam tadi.",
     "Yes, she went home last night."
    ],
    [
     "A",
     "Saya gembira. Tom baru sahaja beredar.",
     "I'm glad. Tom just left."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go yesterday?",
     "a": [
      "to the hospital",
      "the hospital",
      "hospital"
     ]
    },
    {
     "q": "Who was ill?",
     "a": [
      "B's mother",
      "the mother",
      "mother"
     ]
    }
   ]
  },
  "text": {
   "title": "Hujung minggu Tom",
   "kind": "Story",
   "paras": [
    [
     "Bumbung rumah Tom bocor. Tom baru sahaja membaiki bumbung rumahnya semalam. Dia bekerja dari pagi sehingga malam.",
     "The roof of Tom's house was leaking. Tom just fixed the roof of his house yesterday. He worked from morning until night."
    ],
    [
     "Malam tadi, Tom dan Mary telah pergi menonton wayang. Mereka bertemu tiga tahun lalu.",
     "Last night Tom and Mary went to see a film. They met three years ago."
    ],
    [
     "Hari ini Tom penat. Dia tidur seperti anak kecil.",
     "Today Tom is tired. He is sleeping like a baby."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom repair?",
     "a": [
      "the roof",
      "the roof of his house",
      "roof"
     ]
    },
    {
     "q": "When did Tom and Mary meet?",
     "a": [
      "three years ago"
     ]
    },
    {
     "q": "How is Tom today?",
     "a": [
      "tired",
      "he is tired",
      "asleep"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend telling them what you did yesterday and last night, and one thing that has just happened. Use time words rather than changing the verb.",
   "sub": "At least three past events placed with kelmarin, malam tadi or … lalu, one sentence with telah and one with baru sahaja.",
   "use": [
    "kelmarin",
    "malam tadi",
    "baru sahaja"
   ],
   "model": [
    "Kelmarin saya pergi ke hospital. Ibu saya sakit, tetapi dia balik malam tadi. Malam tadi saya tidur seperti anak kecil. Tom telah lulus ujian. Saya baru sahaja selesai mengemop lantai.",
    "The model keeps every verb in its plain form and lets kelmarin, malam tadi, telah and baru sahaja carry the time."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Mesti, harus, patut: obligation and advice",
  "goal": "Say what someone must, should or need not do, and give advice politely.",
  "can": [
   "Say what must happen with mesti: Kita mesti tunggu",
   "Give advice with harus and patut: Awak patut pergi bermain di luar",
   "Say something is not necessary with tidak perlu, and what was expected with sepatutnya"
  ],
  "words": [
   [
    "mesti",
    "must",
    "v"
   ],
   [
    "harus",
    "should, have to",
    "v"
   ],
   [
    "patut",
    "ought to, should",
    "v"
   ],
   [
    "sepatutnya",
    "is supposed to; should have",
    "adv"
   ],
   [
    "tidak perlu",
    "there is no need to",
    "phrase"
   ],
   [
    "berhati-hati",
    "be careful",
    "v"
   ],
   [
    "tekanan darah",
    "blood pressure",
    "n"
   ],
   [
    "periksa",
    "check",
    "v"
   ],
   [
    "sekurang-kurangnya",
    "at least",
    "adv"
   ],
   [
    "berterusan",
    "continue, go on",
    "v"
   ],
   [
    "letih",
    "tired",
    "adj"
   ],
   [
    "jumpa",
    "see, meet",
    "v"
   ]
  ],
  "grammar": {
   "title": "Must, should and no need: mesti, harus, patut, tidak perlu",
   "summary": "Mesti before a verb means 'must': Kita mesti tunggu. (We must wait.)",
   "body": [
    "All of these words go directly before the main verb, and the verb does not change. **Mesti** is the firm 'must': **Kita mesti tunggu** ('We must wait'), **Anda mesti berhati-hati semasa memandu kereta** ('You must be careful when driving a car').",
    "**Harus** is used for what someone should or has to do, often as advice: **Anda harus periksa tekanan darah anda** ('You should check your blood pressure'). **Patut** gives a recommendation: **Awak patut pergi bermain di luar** ('You should go play outside'). With a negative, **tidak patut** says something is not advisable: **Mungkin kita tidak patut berbuat demikian hari ini** ('Maybe we shouldn't do that today').",
    "**Sepatutnya** describes what is expected or supposed to be the case: **Tom sepatutnya masih ada di sini** ('Tom should still be here'). It can also look back at what someone should have done: **Dia sepatutnya bekerja lebih keras** ('He should have worked harder').",
    "To say something is not necessary, use **tidak perlu** or the casual **tak perlu**: **Tak perlu takut** ('There's no need to be afraid'), **Tidak perlu menangis seperti anak kecil** ('There's no need to cry like a child')."
   ],
   "ex": [
    [
     "Kita mesti tunggu.",
     "We must wait."
    ],
    [
     "Anda mesti berhati-hati semasa memandu kereta.",
     "You must be careful when driving a car."
    ],
    [
     "Anda harus periksa tekanan darah anda.",
     "You should check your blood pressure."
    ],
    [
     "Awak patut pergi bermain di luar.",
     "You should go play outside."
    ],
    [
     "Tom sepatutnya masih ada di sini.",
     "Tom should still be here."
    ],
    [
     "Tak perlu takut.",
     "There's no need to be afraid."
    ]
   ],
   "drills": [
    [
     "Say in Malay with mesti (use kita): We must wait.",
     [
      "Kita mesti tunggu."
     ]
    ],
    [
     "Say in Malay with harus (use anda): You should check your blood pressure.",
     [
      "Anda harus periksa tekanan darah anda."
     ]
    ],
    [
     "Say in Malay: There's no need to be afraid.",
     [
      "Tak perlu takut.",
      "Tidak perlu takut."
     ]
    ],
    [
     "Say in Malay with patut (use awak): You should go play outside.",
     [
      "Awak patut pergi bermain di luar."
     ]
    ],
    [
     "Say in Malay with mesti (use anda): If the pain continues, you must go see a doctor.",
     [
      "Jika sakit berterusan, anda mesti pergi jumpa doktor."
     ]
    ],
    [
     "Say in Malay with sepatutnya: Tom should still be here.",
     [
      "Tom sepatutnya masih ada di sini."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nasihat kawan",
   "lines": [
    [
     "A",
     "Kepala saya sakit dan saya sudah letih sangat.",
     "I have a headache and I'm so tired already."
    ],
    [
     "B",
     "Awak tidur berapa jam?",
     "How many hours do you sleep?"
    ],
    [
     "A",
     "Empat jam sahaja. Saya perlu bekerja.",
     "Only four hours. I have to work."
    ],
    [
     "B",
     "Kita mesti tidur untuk sekurang-kurangnya tujuh jam sehari.",
     "We must sleep for at least seven hours a day."
    ],
    [
     "A",
     "Adakah saya perlu jumpa doktor?",
     "Do I need to see a doctor?"
    ],
    [
     "B",
     "Jika sakit berterusan, anda mesti pergi jumpa doktor.",
     "If the pain continues, you must go see a doctor."
    ],
    [
     "A",
     "Baiklah. Saya patut pulang dan tidur.",
     "All right. I should go home and sleep."
    ]
   ],
   "qs": [
    {
     "q": "How many hours does A sleep?",
     "a": [
      "four",
      "four hours",
      "4 hours"
     ]
    },
    {
     "q": "How much sleep does B say we need?",
     "a": [
      "at least seven hours a day",
      "seven hours",
      "at least seven hours"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Pernahkah …? Experiences",
  "goal": "Ask and talk about life experiences with pernah, tidak pernah and pernahkah.",
  "can": [
   "Say you have done something before with pernah: Saya pernah makan di sini dahulu",
   "Say you have never done something with tidak pernah",
   "Ask about experiences with pernahkah: Pernahkah kamu ke Paris?"
  ],
  "words": [
   [
    "pernah",
    "have ever, have once",
    "adv"
   ],
   [
    "pernahkah",
    "have you ever …?",
    "phrase"
   ],
   [
    "tidak pernah",
    "never",
    "phrase"
   ],
   [
    "sebelum ini",
    "before this, before now",
    "phrase"
   ],
   [
    "dahulu",
    "before, previously",
    "adv"
   ],
   [
    "gajah",
    "elephant",
    "n"
   ],
   [
    "sebenar",
    "real",
    "adj"
   ],
   [
    "terjadi",
    "happen",
    "v"
   ],
   [
    "berucap",
    "give a speech, speak publicly",
    "v"
   ],
   [
    "luar negeri",
    "abroad",
    "phrase"
   ],
   [
    "golf",
    "golf",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experience: pernah, tidak pernah, pernahkah",
   "summary": "Pernah before a verb says something has happened at least once: Saya pernah makan di sini dahulu. (I've eaten here before.)",
   "body": [
    "**Pernah** goes before the verb and says that something has happened at some time in your life: **Saya pernah makan di sini dahulu** ('I've eaten here before'). Adding **dahulu** or **sebelum ini** at the end stresses 'before'.",
    "**Tidak pernah** means 'never': **Dia tidak pernah bermain golf** ('He has never played golf'), **Saya tidak pernah melihat gajah sebenar** ('I've never seen a real elephant'). It also works with things that happen to you: **Perkara ini tidak pernah terjadi kepada saya** ('This has never happened to me').",
    "To ask about an experience, add **-kah** and put it first: **Pernahkah kamu ke Paris?** ('Have you ever been to Paris?'). Notice that the verb 'go' can be left out before **ke**. You can add **sebelum ini**: **Pernahkah kamu berucap dalam bahasa Perancis sebelum ini?**",
    "Compare **telah**, which reports a finished event, with **pernah**, which reports an experience: **Tom telah lulus ujian** ('Tom passed the test') versus **Tom juga pernah menghabiskan masa di Australia** ('Tom has also spent time in Australia')."
   ],
   "ex": [
    [
     "Saya pernah makan di sini dahulu.",
     "I've eaten here before."
    ],
    [
     "Pernahkah kamu ke Paris?",
     "Have you ever been to Paris?"
    ],
    [
     "Dia tidak pernah bermain golf.",
     "He has never played golf."
    ],
    [
     "Saya tidak pernah melihat gajah sebenar.",
     "I've never seen a real elephant."
    ],
    [
     "Perkara ini tidak pernah terjadi kepada saya.",
     "This has never happened to me."
    ],
    [
     "Pernahkah kamu berucap dalam bahasa Perancis sebelum ini?",
     "Have you ever given a speech in French before?"
    ]
   ],
   "drills": [
    [
     "Say in Malay with pernah: I've eaten here before.",
     [
      "Saya pernah makan di sini dahulu."
     ]
    ],
    [
     "Ask in Malay with pernahkah (use kamu): Have you ever been to Paris?",
     [
      "Pernahkah kamu ke Paris?"
     ]
    ],
    [
     "Say in Malay (use dia): He has never played golf.",
     [
      "Dia tidak pernah bermain golf."
     ]
    ],
    [
     "Say in Malay: I've never seen a real elephant.",
     [
      "Saya tidak pernah melihat gajah sebenar."
     ]
    ],
    [
     "Say in Malay: This has never happened to me.",
     [
      "Perkara ini tidak pernah terjadi kepada saya."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pengalaman di luar negeri",
   "lines": [
    [
     "A",
     "Pernahkah kamu ke Paris?",
     "Have you ever been to Paris?"
    ],
    [
     "B",
     "Tidak. Saya tidak pernah pergi ke luar negeri.",
     "No. I've never been abroad."
    ],
    [
     "A",
     "Saya pernah pergi ke Paris tahun lalu.",
     "I went to Paris last year."
    ],
    [
     "B",
     "Benarkah? Pernahkah kamu berucap dalam bahasa Perancis?",
     "Really? Have you ever given a speech in French?"
    ],
    [
     "A",
     "Tidak pernah! Tetapi saya pernah makan di sana.",
     "Never! But I have eaten there."
    ],
    [
     "B",
     "Saya tidak pernah melihat sesuatu yang seperti itu.",
     "I've never seen anything like that."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been abroad?",
     "a": [
      "no",
      "never"
     ]
    },
    {
     "q": "When did A go to Paris?",
     "a": [
      "last year"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sebelum, semasa, selepas: telling a story in order",
  "goal": "Narrate past events in sequence with sebelum, semasa, selepas, kemudian and akhirnya.",
  "can": [
   "Order events with sebelum and selepas: Bakar surat ini selepas anda membacanya",
   "Say what was happening at the same time with semasa",
   "Move a story on with kemudian and close it with akhirnya"
  ],
  "words": [
   [
    "sebelum",
    "before",
    "conj"
   ],
   [
    "selepas",
    "after",
    "conj"
   ],
   [
    "setelah",
    "after",
    "conj"
   ],
   [
    "semasa",
    "while, during",
    "conj"
   ],
   [
    "kemudian",
    "then, afterwards",
    "adv"
   ],
   [
    "akhirnya",
    "finally, in the end",
    "adv"
   ],
   [
    "barulah",
    "only then",
    "adv"
   ],
   [
    "sarapan",
    "breakfast",
    "n"
   ],
   [
    "tengah malam",
    "midnight",
    "n"
   ],
   [
    "tertidur",
    "fall asleep",
    "v"
   ],
   [
    "terlena",
    "doze off",
    "v"
   ],
   [
    "peperiksaan",
    "exam",
    "n"
   ],
   [
    "putus asa",
    "give up, despair",
    "v"
   ]
  ],
  "grammar": {
   "title": "Linking events in time: sebelum, semasa, selepas, kemudian, akhirnya",
   "summary": "Sebelum and selepas link two events in order: Beliau sentiasa mandi dahulu sebelum sarapan. (She always takes a bath before breakfast.)",
   "body": [
    "**Sebelum** ('before') and **selepas** or **setelah** ('after') can be followed by a noun or a whole clause: **Beliau sentiasa mandi dahulu sebelum sarapan** ('She always takes a bath before breakfast'), **Bakar surat ini selepas anda membacanya** ('Burn this letter after you've read it'), **Saya hanya tiba di rumah selepas tengah malam** ('I only got home after midnight').",
    "**Semasa** ('while, during') marks something going on at the same time: **Semasa saya sedang membaca, saya tertidur** ('While I was reading, I fell asleep'). It can also come after the main clause: **Tom terlena semasa peperiksaan berlangsung** ('Tom dozed off during the exam').",
    "**Kemudian** ('then') moves the story on, and **tidak lama kemudian** means 'not long after'. **Akhirnya** ('finally') brings it to a close: **Tom tidak pernah putus asa dan akhirnya beliau berjaya menyelesaikan perkara itu** ('Tom never gave up and finally managed to solve it').",
    "**Barulah** ('only then') stresses that something waited for the first event: **Setelah semua orang beredar, barulah Tom membuka surat itu** ('Only after everyone had left did Tom open the letter')."
   ],
   "ex": [
    [
     "Beliau sentiasa mandi dahulu sebelum sarapan.",
     "She always takes a bath before breakfast."
    ],
    [
     "Bakar surat ini selepas anda membacanya.",
     "Burn this letter after you've read it."
    ],
    [
     "Semasa saya sedang membaca, saya tertidur.",
     "While I was reading, I fell asleep."
    ],
    [
     "Tom terlena semasa peperiksaan berlangsung.",
     "Tom dozed off during the exam."
    ],
    [
     "Tom tidak pernah putus asa dan akhirnya beliau berjaya menyelesaikan perkara itu.",
     "Tom never gave up and finally managed to solve it."
    ],
    [
     "Setelah semua orang beredar, barulah Tom membuka surat itu.",
     "Only after everyone had left did Tom open the letter."
    ]
   ],
   "drills": [
    [
     "Say in Malay with semasa: While I was reading, I fell asleep.",
     [
      "Semasa saya sedang membaca, saya tertidur."
     ]
    ],
    [
     "Say in Malay with selepas (use anda): Burn this letter after you've read it.",
     [
      "Bakar surat ini selepas anda membacanya."
     ]
    ],
    [
     "Say in Malay with sebelum: Try to greet before entering.",
     [
      "Cubalah beri salam sebelum masuk."
     ]
    ],
    [
     "Say in Malay with selepas: I only got home after midnight.",
     [
      "Saya hanya tiba di rumah selepas tengah malam."
     ]
    ],
    [
     "Say in Malay with akhirnya: In the end Tom did it himself.",
     [
      "Akhirnya Tom melakukan perkara itu sendiri."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hari peperiksaan",
   "lines": [
    [
     "A",
     "Bagaimana peperiksaan awak?",
     "How was your exam?"
    ],
    [
     "B",
     "Saya bangun lewat. Saya mandi dahulu sebelum sarapan.",
     "I got up late. I had a bath before breakfast."
    ],
    [
     "A",
     "Kemudian?",
     "And then?"
    ],
    [
     "B",
     "Kemudian saya pergi ke sekolah. Semasa peperiksaan berlangsung, saya terlena.",
     "Then I went to school. During the exam I dozed off."
    ],
    [
     "A",
     "Benarkah? Kemudian?",
     "Really? And then?"
    ],
    [
     "B",
     "Saya tidak pernah putus asa. Selepas peperiksaan saya belajar sehingga tengah malam.",
     "I never give up. After the exam I studied until midnight."
    ]
   ],
   "qs": [
    {
     "q": "What did B do before breakfast?",
     "a": [
      "had a bath",
      "took a bath",
      "bathed"
     ]
    },
    {
     "q": "What happened during the exam?",
     "a": [
      "B dozed off",
      "fell asleep",
      "dozed off"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom dan peperiksaan",
   "kind": "Story",
   "paras": [
    [
     "Pagi itu, Tom bangun lewat. Dia mandi dahulu sebelum sarapan. Kemudian dia pergi ke sekolah.",
     "That morning Tom got up late. He had a bath before breakfast. Then he went to school."
    ],
    [
     "Tom terlena semasa peperiksaan berlangsung. Selepas peperiksaan, dia berasa amat malu.",
     "Tom dozed off during the exam. After the exam he felt very ashamed."
    ],
    [
     "Malam itu dia belajar sehingga tengah malam. Tom tidak pernah putus asa, dan akhirnya dia lulus ujian.",
     "That night he studied until midnight. Tom never gave up, and in the end he passed the test."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom do before breakfast?",
     "a": [
      "had a bath",
      "took a bath",
      "bathed"
     ]
    },
    {
     "q": "How did Tom feel after the exam?",
     "a": [
      "ashamed",
      "very ashamed"
     ]
    },
    {
     "q": "How does the story end?",
     "a": [
      "he passed the test",
      "Tom passed",
      "he passed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short account of a busy day you had recently, telling the events in the order they happened. Use at least four linking words from this unit.",
   "sub": "A clear sequence of events with sebelum or selepas, one semasa clause, kemudian to move on and akhirnya to finish.",
   "use": [
    "sebelum",
    "kemudian",
    "akhirnya"
   ],
   "model": [
    "Saya bangun lewat. Saya mandi dahulu sebelum sarapan. Kemudian saya pergi ke sekolah. Semasa saya sedang membaca, saya tertidur. Selepas itu saya belajar sehingga tengah malam. Akhirnya saya lulus ujian.",
    "The model keeps events in order and uses a different linking word in almost every sentence."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kerana and untuk: reasons and purpose",
  "goal": "Give reasons with kerana and sebab, and say what something is for with untuk.",
  "can": [
   "Give a reason with kerana: Saya di sini kerana Tom",
   "Start a sentence with the reason: Kerana ia hari Ahad, …",
   "Say why you went somewhere with untuk + verb"
  ],
  "words": [
   [
    "kerana",
    "because; because of",
    "conj"
   ],
   [
    "sebab",
    "because (informal); reason",
    "conj"
   ],
   [
    "lega",
    "relieved",
    "adj"
   ],
   [
    "alahan",
    "allergy",
    "n"
   ],
   [
    "memelihara",
    "keep (an animal)",
    "v"
   ],
   [
    "menguatkan",
    "turn up, make louder",
    "v"
   ],
   [
    "perlahan",
    "quiet, soft; slow",
    "adj"
   ],
   [
    "terpaksa",
    "have to, be forced to",
    "v"
   ],
   [
    "berasap",
    "smoky",
    "adj"
   ],
   [
    "menyegarkan",
    "refresh, brush up",
    "v"
   ],
   [
    "pasar raya",
    "supermarket",
    "n"
   ],
   [
    "lambat",
    "late, slow",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Reasons with kerana and sebab, purpose with untuk",
   "summary": "Kerana introduces a reason: Saya menguatkan radio itu kerana suaranya terlalu perlahan. (I turned up the radio because it was too quiet.)",
   "body": [
    "**Kerana** ('because') joins a reason clause to the main clause: **Saya menguatkan radio itu kerana suaranya terlalu perlahan** ('I turned up the radio because it was too quiet'). It can also be followed by just a noun, meaning 'because of': **Saya di sini kerana Tom** ('I'm here because of Tom').",
    "After a feeling word, **kerana** + verb gives the cause of the feeling: **Saya gembira kerana berada di sini** ('I'm happy to be here'), **Saya lega kerana pencuri-pencuri itu telah ditangkap** ('I'm relieved the thieves were caught').",
    "The reason can come first, followed by a comma: **Kerana ia hari Ahad, ramai orang berada di pasar raya** ('Because it's Sunday, many people are at the supermarket'). In casual speech **sebab** is common: **Terima kasih sebab tolong aku** ('Thanks for helping me').",
    "To say what an action is for, use **untuk** + verb: **Dia pergi ke Amerika tahun lalu untuk menyegarkan kembali bahasa Inggeris** ('She went to America last year to brush up her English')."
   ],
   "ex": [
    [
     "Saya menguatkan radio itu kerana suaranya terlalu perlahan.",
     "I turned up the radio because it was too quiet."
    ],
    [
     "Saya di sini kerana Tom.",
     "I'm here because of Tom."
    ],
    [
     "Saya tidak boleh memelihara kucing kerana saya mengalami alahan kucing.",
     "I can't keep a cat because I'm allergic to cats."
    ],
    [
     "Kerana ia hari Ahad, ramai orang berada di pasar raya.",
     "Because it's Sunday, many people are at the supermarket."
    ],
    [
     "Saya terpaksa meninggalkan bilik kerana terlalu berasap.",
     "I had to leave the room because it was too smoky."
    ],
    [
     "Dia pergi ke Amerika tahun lalu untuk menyegarkan kembali bahasa Inggeris.",
     "She went to America last year to brush up her English."
    ]
   ],
   "drills": [
    [
     "Say in Malay with kerana: I'm here because of Tom.",
     [
      "Saya di sini kerana Tom."
     ]
    ],
    [
     "Say in Malay with kerana: I can't keep a cat because I'm allergic to cats.",
     [
      "Saya tidak boleh memelihara kucing kerana saya mengalami alahan kucing."
     ]
    ],
    [
     "Say in Malay, starting with kerana: Because it's Sunday, many people are at the supermarket.",
     [
      "Kerana ia hari Ahad, ramai orang berada di pasar raya."
     ]
    ],
    [
     "Say in Malay with kerana: I'm happy to be here.",
     [
      "Saya gembira kerana berada di sini."
     ]
    ],
    [
     "Say in casual Malay with sebab (use aku): Thanks for helping me.",
     [
      "Terima kasih sebab tolong aku."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kenapa lambat?",
   "lines": [
    [
     "A",
     "Kenapa awak lambat sangat?",
     "Why are you so late?"
    ],
    [
     "B",
     "Maaf. Kerana ia hari Ahad, ramai orang berada di pasar raya.",
     "Sorry. Because it's Sunday, many people are at the supermarket."
    ],
    [
     "A",
     "Kenapa awak pergi ke pasar raya?",
     "Why did you go to the supermarket?"
    ],
    [
     "B",
     "Saya pergi ke sana untuk membeli kopi.",
     "I went there to buy coffee."
    ],
    [
     "A",
     "Awak mahu kucing saya?",
     "Do you want my cat?"
    ],
    [
     "B",
     "Saya tidak boleh memelihara kucing kerana saya mengalami alahan kucing.",
     "I can't keep a cat because I'm allergic to cats."
    ]
   ],
   "qs": [
    {
     "q": "Why was the supermarket busy?",
     "a": [
      "because it was Sunday",
      "it was Sunday",
      "Sunday"
     ]
    },
    {
     "q": "Why did B go to the supermarket?",
     "a": [
      "to buy coffee",
      "for coffee"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kalaulah, seandainya: unreal conditions",
  "goal": "Talk about imagined and unreal situations, present and past, with kalaulah, seandainya and sekiranya.",
  "can": [
   "Imagine a situation with seandainya: Seandainya anda mempunyai seribu dolar, …",
   "Regret the past with kalaulah … tadi, sudah pasti …",
   "Give advice with kalau saya anda"
  ],
  "words": [
   [
    "kalaulah",
    "if only, if",
    "conj"
   ],
   [
    "seandainya",
    "supposing, if",
    "conj"
   ],
   [
    "sekiranya",
    "if, in case",
    "conj"
   ],
   [
    "menyiapkan",
    "finish, complete",
    "v"
   ],
   [
    "meminjamkan",
    "lend",
    "v"
   ],
   [
    "sempurna",
    "perfect",
    "adj"
   ],
   [
    "sudahpun",
    "already (emphatic)",
    "adv"
   ],
   [
    "menelefon",
    "phone, call",
    "v"
   ],
   [
    "seribu",
    "a thousand",
    "num"
   ],
   [
    "dolar",
    "dollar",
    "n"
   ],
   [
    "bertutur",
    "speak",
    "v"
   ],
   [
    "kehidupan",
    "life",
    "n"
   ]
  ],
  "grammar": {
   "title": "Imagined and unreal conditions",
   "summary": "Seandainya opens an imagined situation: Seandainya anda mempunyai seribu dolar, apa yang akan anda lakukan dengannya? (If you had a thousand dollars, what would you do with it?)",
   "body": [
    "Malay verbs do not change to show that a condition is unreal. The condition word and the context do the work. **Seandainya** ('supposing') signals that the situation is imagined: **Seandainya anda mempunyai seribu dolar, apa yang akan anda lakukan dengannya?** The result clause uses **akan**.",
    "**Jika** and **kalau** can also introduce unreal conditions when the facts make it clear: **Jika saya mempunyai wang, pasti saya telah meminjamkannya kepada awak** ('I'd lend you money if I had any'). **Kalau saya anda** is the set way to give advice: **Kalau saya anda, saya tidak akan membuat perkara begitu** ('If I were you, I wouldn't do such a thing').",
    "For a past that did not happen, **kalaulah** ('if only') with a past time word, and **sudah pasti** in the result, make the regret clear: **Kalaulah kamu menolong saya tadi, sudah pasti saya dapat menyiapkannya dengan lebih cepat** ('If you'd helped me, I could have done it much faster').",
    "**Sekiranya** works the same way: **Saya pasti sekiranya ada masalah, dia pasti sudahpun menelefon** ('I'm sure if there was a problem, he would have called'). **Jika tidak kerana** means 'if it weren't for': **Jika tidak kerana peperiksaan, kehidupan kita di sekolah pasti akan menjadi lebih gembira**."
   ],
   "ex": [
    [
     "Seandainya anda mempunyai seribu dolar, apa yang akan anda lakukan dengannya?",
     "If you had a thousand dollars, what would you do with it?"
    ],
    [
     "Jika saya mempunyai wang, pasti saya telah meminjamkannya kepada awak.",
     "I'd lend you money if I had any."
    ],
    [
     "Kalau saya anda, saya tidak akan membuat perkara begitu.",
     "If I were you, I wouldn't do such a thing."
    ],
    [
     "Kalaulah kamu menolong saya tadi, sudah pasti saya dapat menyiapkannya dengan lebih cepat.",
     "If you'd helped me, I could have done it much faster."
    ],
    [
     "Saya pasti sekiranya ada masalah, dia pasti sudahpun menelefon.",
     "I'm sure if there was a problem, he would have called."
    ],
    [
     "Jika anda boleh bertutur dalam bahasa Inggeris, anda akan menjadi sempurna.",
     "If you could only speak English, you would be perfect."
    ]
   ],
   "drills": [
    [
     "Say in Malay with kalau saya anda: If I were you, I wouldn't do such a thing.",
     [
      "Kalau saya anda, saya tidak akan membuat perkara begitu."
     ]
    ],
    [
     "Say in Malay with kalaulah (use kamu): If you'd helped me, I could have done it much faster.",
     [
      "Kalaulah kamu menolong saya tadi, sudah pasti saya dapat menyiapkannya dengan lebih cepat."
     ]
    ],
    [
     "Ask in Malay with seandainya (use anda): If you had a thousand dollars, what would you do with it?",
     [
      "Seandainya anda mempunyai seribu dolar, apa yang akan anda lakukan dengannya?"
     ]
    ],
    [
     "Say in Malay with jika: I'd lend you money if I had any.",
     [
      "Jika saya mempunyai wang, pasti saya telah meminjamkannya kepada awak."
     ]
    ],
    [
     "Say in Malay with sekiranya: I'm sure if there was a problem, he would have called.",
     [
      "Saya pasti sekiranya ada masalah, dia pasti sudahpun menelefon."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kalaulah …",
   "lines": [
    [
     "A",
     "Kenapa awak tidak menolong saya tadi?",
     "Why didn't you help me earlier?"
    ],
    [
     "B",
     "Maaf, saya sibuk.",
     "Sorry, I was busy."
    ],
    [
     "A",
     "Kalaulah kamu menolong saya tadi, sudah pasti saya dapat menyiapkannya dengan lebih cepat.",
     "If you'd helped me earlier, I could have finished it much faster."
    ],
    [
     "B",
     "Jika saya ada masa, pasti saya akan menolong awak.",
     "If I have time, I will certainly help you."
    ],
    [
     "A",
     "Seandainya anda mempunyai seribu dolar, apa yang akan anda lakukan dengannya?",
     "If you had a thousand dollars, what would you do with it?"
    ],
    [
     "B",
     "Saya akan membeli kereta.",
     "I would buy a car."
    ],
    [
     "A",
     "Kalau saya anda, saya tidak akan membuat perkara begitu.",
     "If I were you, I wouldn't do such a thing."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B help?",
     "a": [
      "B was busy",
      "busy",
      "no time"
     ]
    },
    {
     "q": "What would B do with a thousand dollars?",
     "a": [
      "buy a car",
      "a car"
     ]
    }
   ]
  },
  "text": {
   "title": "Jika tidak kerana peperiksaan",
   "kind": "Opinion",
   "paras": [
    [
     "Ramai pelajar benci ujian. Jika tidak kerana peperiksaan, kehidupan kita di sekolah pasti akan menjadi lebih gembira.",
     "Many students hate tests. If it weren't for exams, our life at school would surely be happier."
    ],
    [
     "Tetapi seandainya tiada peperiksaan, bagaimana guru tahu apa yang pelajar faham? Pada pendapat saya, peperiksaan itu penting.",
     "But supposing there were no exams, how would teachers know what students understand? In my opinion, exams are important."
    ],
    [
     "Kalaulah pelajar belajar setiap hari, mereka tidak akan takut akan peperiksaan. Belajarlah dari kesilapan orang lain.",
     "If students studied every day, they would not be afraid of exams. Learn from the mistakes of others."
    ]
   ],
   "qs": [
    {
     "q": "According to the first paragraph, what would make school life happier?",
     "a": [
      "no exams",
      "if there were no exams",
      "not having exams"
     ]
    },
    {
     "q": "What is the writer's opinion of exams?",
     "a": [
      "they are important",
      "exams are important",
      "important"
     ]
    },
    {
     "q": "What does the writer say would stop students being afraid of exams?",
     "a": [
      "studying every day",
      "if they studied every day",
      "study every day"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Imagine you suddenly had a thousand dollars. Write a short paragraph about what you would and would not do with it, and one thing you regret not doing in the past.",
   "sub": "At least one seandainya or sekiranya sentence, one kalaulah sentence about the past with sudah pasti, and akan in the results.",
   "use": [
    "seandainya",
    "kalaulah",
    "seribu"
   ],
   "model": [
    "Seandainya saya mempunyai seribu dolar, saya akan pergi ke Paris. Saya tidak akan membeli kereta. Jika saya mempunyai wang, pasti saya telah meminjamkannya kepada awak. Kalaulah saya belajar bahasa Perancis tahun lalu, sudah pasti saya boleh bercakap dengan orang di sana.",
    "The model separates an imagined present (seandainya … akan) from a past regret (kalaulah … sudah pasti)."
   ]
  }
 }
]);
