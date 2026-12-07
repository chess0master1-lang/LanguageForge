import { advBlock } from './_adv.js';

// Indonesian B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ID_3 = advBlock('id', 38, [
 {
  "level": "B2",
  "title": "Formal and informal register: Anda, mohon and aku, gue",
  "goal": "Choose between formal Anda, mohon and silakan and informal aku, kamu and gue according to the situation.",
  "can": [
   "I can apologise formally with Mohon maaf and informally with Maafkan aku.",
   "I can give a formal instruction with Silakan … Anda.",
   "I can recognise informal gue and lu next to standard saya and Anda."
  ],
  "words": [
   [
    "berkenan",
    "willing",
    "adj"
   ],
   [
    "perangkat",
    "device",
    "n"
   ],
   [
    "koneksi",
    "connection",
    "n"
   ],
   [
    "pertolongan",
    "help",
    "n"
   ],
   [
    "nyalakan ulang",
    "to restart",
    "phrase"
   ],
   [
    "berhati-hati",
    "to be careful",
    "v"
   ],
   [
    "tersenyum",
    "to smile",
    "v"
   ],
   [
    "terlambat",
    "late",
    "adj"
   ],
   [
    "bantuan",
    "assistance",
    "n"
   ],
   [
    "sayang",
    "dear, honey",
    "n"
   ],
   [
    "bakal",
    "will (casual)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: formal and informal ways to ask, thank and apologise",
   "summary": "Formal Indonesian uses saya, Anda, mohon and silakan, as in Mohon maaf, saya tidak bisa; informal speech uses aku and kamu, as in Maafkan aku.",
   "body": [
    "To apologise, formal speech uses **mohon maaf** with **saya**: **Mohon maaf, saya tidak bisa** (“I’m sorry, I can’t”) and **Saya mohon maaf sudah terlambat** (“I apologize for being late”). Among friends the same idea is **Maafkan aku** (“Forgive me”), with **aku** instead of **saya**.",
    "For “you”, formal Indonesian writes **Anda**: **Maaf, tapi saya tidak mengerti yang Anda katakan** (“I’m sorry, but I didn’t understand what you said”). Informal speech uses **kamu**: **Kamu harus berterima kasih kepada Tom** (“You should thank Tom”). Thanks follow the same split: **Terima kasih untuk pertolongan Anda** (“It’s very kind of you to help me”) against **Terima kasih sudah selalu membuatku tersenyum** (“Thanks for always making me smile”), where **-ku** attaches to the verb.",
    "Instructions and notices use **silakan** or **mohon** and the formal **Anda**: **Silakan cek koneksi internet Anda** (“Please check your internet connection”), **Silakan datang jika Anda berkenan** (“You may come if you like”) and **Tsunami sedang menerjang, jadi mohon berhati-hati** (“A tsunami is coming, so please be on the alert”).",
    "Very casual speech goes further, with **gue** and **lu**, which the course already lists as bahasa gaul: **Cepatan, atau lu bakal terlambat** (“Hurry up or you’ll be late”) and **Tom bilang dia gak mau gue ceritain ke Mary apa yang terjadi** (“Tom said he didn’t want me to tell Mary what happened”). Use them only with close friends; use **saya** and **Anda** with strangers and in writing."
   ],
   "ex": [
    [
     "Mohon maaf, saya tidak bisa.",
     "I'm sorry, I can't."
    ],
    [
     "Maafkan aku.",
     "Forgive me."
    ],
    [
     "Terima kasih untuk pertolongan Anda.",
     "It's very kind of you to help me."
    ],
    [
     "Terima kasih sudah selalu membuatku tersenyum.",
     "Thanks for always making me smile."
    ],
    [
     "Silakan datang jika Anda berkenan.",
     "You may come if you like."
    ],
    [
     "Cepatan, atau lu bakal terlambat.",
     "Hurry up or you'll be late."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: I'm sorry, I can't.",
     [
      "Mohon maaf, saya tidak bisa."
     ]
    ],
    [
     "Say in Indonesian: Forgive me.",
     [
      "Maafkan aku."
     ]
    ],
    [
     "Say in Indonesian: It's very kind of you to help me.",
     [
      "Terima kasih untuk pertolongan Anda."
     ]
    ],
    [
     "Say in Indonesian: Please check your internet connection.",
     [
      "Silakan cek koneksi internet Anda."
     ]
    ],
    [
     "Say in Indonesian: You should thank Tom.",
     [
      "Kamu harus berterima kasih kepada Tom."
     ]
    ],
    [
     "Say in Indonesian: I apologize for being late.",
     [
      "Saya mohon maaf sudah terlambat."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Resmi dan santai",
   "lines": [
    [
     "A",
     "Saya mohon maaf sudah terlambat.",
     "I apologize for being late."
    ],
    [
     "B",
     "Silakan datang jika Anda berkenan.",
     "You may come if you like."
    ],
    [
     "A",
     "Terima kasih untuk pertolongan Anda.",
     "It's very kind of you to help me."
    ],
    [
     "B",
     "Maafkan aku.",
     "Forgive me."
    ],
    [
     "A",
     "Terima kasih sudah selalu membuatku tersenyum.",
     "Thanks for always making me smile."
    ],
    [
     "B",
     "Cepatan, atau lu bakal terlambat.",
     "Hurry up or you'll be late."
    ]
   ],
   "qs": [
    {
     "q": "Why does the first speaker apologise?",
     "a": [
      "for being late"
     ]
    },
    {
     "q": "Which line is the most casual?",
     "a": [
      "the last one",
      "the one with lu"
     ]
    }
   ]
  },
  "text": {
   "title": "Dua cara berbicara",
   "kind": "Article",
   "paras": [
    [
     "Saya mohon maaf sudah terlambat. Silakan cek koneksi internet Anda.",
     "I apologize for being late. Please check your internet connection."
    ],
    [
     "Terima kasih untuk pertolongan Anda. Silakan datang jika Anda berkenan.",
     "It's very kind of you to help me. You may come if you like."
    ],
    [
     "Maafkan aku. Terima kasih sudah selalu membuatku tersenyum.",
     "Forgive me. Thanks for always making me smile."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses informal aku?",
     "a": [
      "the last one",
      "the third one"
     ]
    },
    {
     "q": "What word marks the polite “you” in the first two paragraphs?",
     "a": [
      "Anda"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two messages in Indonesian (100–130 words in all): apologise formally to a manager for being late, thank the manager for help, then apologise to a close friend informally.",
   "sub": "Uses mohon maaf, saya and Anda with the manager and aku with the friend.",
   "use": [
    "terlambat"
   ],
   "model": [
    "Selamat siang, Bu Ratna. Saya mohon maaf sudah terlambat datang ke rapat pagi ini. Kereta yang saya naiki berhenti selama hampir satu jam karena ada masalah di stasiun. Saya sudah membaca catatan rapat tersebut dan akan mengirim laporan saya sebelum pukul lima sore. Terima kasih atas bantuan Anda. Tanpa penjelasan Anda kepada pelanggan, rapat itu pasti harus ditunda. Saya akan berangkat lebih awal mulai besok. Hormat saya, Andi.\n\nHai, Dito! Maafkan aku, ya. Aku terlambat lagi tadi malam, dan kamu harus menunggu sendirian di depan bioskop. Aku lupa melihat jam, lalu ponselku mati. Kamu pasti kesal banget. Besok malam aku yang bayar makan, deh. Kamu mau makan apa? Aku janji datang jam tujuh tepat!",
    "The first message keeps saya, Anda, mohon maaf and full formal sentences for the manager; the second keeps aku and kamu, with casual banget and deh for the friend. The two styles are never mixed."
   ]
  },
  "situations": [
   {
    "prompt": "You apologise to your manager for arriving late to a meeting.",
    "criteria": [
     "Uses mohon maaf",
     "Uses saya, not aku"
    ],
    "model": [
     "Saya mohon maaf sudah terlambat.",
     "I apologize for being late."
    ],
    "evidence": [
     "Saya mohon maaf sudah terlambat.",
     "I apologize for being late."
    ]
   },
   {
    "prompt": "You thank an official for their help in a formal letter.",
    "criteria": [
     "Uses Anda for “you”",
     "Does not use kamu"
    ],
    "model": [
     "Terima kasih untuk pertolongan Anda.",
     "It's very kind of you to help me."
    ],
    "evidence": [
     "Terima kasih untuk pertolongan Anda.",
     "It's very kind of you to help me."
    ]
   },
   {
    "prompt": "You tell a close friend you are sorry.",
    "criteria": [
     "Uses aku",
     "Does not use mohon"
    ],
    "model": [
     "Maafkan aku.",
     "Forgive me."
    ],
    "evidence": [
     "Maafkan aku.",
     "Forgive me."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Cause and consequence: akibat, akibatnya, dengan demikian",
  "goal": "Link a cause to its result with akibat, akibatnya and dengan demikian and sum up with secara umum.",
  "can": [
   "I can give a cause with akibat: Kami terlambat akibat dari kemacetan lalu lintas.",
   "I can start a new sentence with Akibatnya or Dengan demikian.",
   "I can sum up with secara umum and pada umumnya."
  ],
  "words": [
   [
    "akibat",
    "result, because of",
    "n"
   ],
   [
    "akibatnya",
    "as a result",
    "adv"
   ],
   [
    "dengan demikian",
    "thus",
    "phrase"
   ],
   [
    "kemacetan",
    "traffic jam",
    "n"
   ],
   [
    "penundaan",
    "delay",
    "n"
   ],
   [
    "banjir",
    "flooded",
    "adj"
   ],
   [
    "rubuh",
    "to collapse",
    "v"
   ],
   [
    "secara umum",
    "on the whole",
    "phrase"
   ],
   [
    "pada umumnya",
    "in general",
    "phrase"
   ],
   [
    "konservatif",
    "conservative",
    "adj"
   ],
   [
    "pukulan",
    "blow",
    "n"
   ],
   [
    "bersabarlah",
    "be patient",
    "v"
   ]
  ],
  "grammar": {
   "title": "Linking cause and result",
   "summary": "Akibat names the cause: Kami terlambat akibat dari kemacetan lalu lintas means “We were late as a result of the traffic jam”.",
   "body": [
    "**Akibat** can open a sentence and name its cause: **Akibat pukulan itu, dia menjadi gila** (“As a result of the blow, he became insane”). It can also follow the main clause, with **dari**: **Kami terlambat akibat dari kemacetan lalu lintas** (“We were late as a result of the traffic jam”).",
    "To state the result in a new sentence, use **Akibatnya**: **Beberapa jalan raya banjir. Akibatnya terdapat penundaan yang lama** (“Many roads are flooded. As a result there are long delays”). **Pada akhirnya** also marks an outcome: **Bangunan tersebut rubuh pada akhirnya** (“The building ended up collapsing as a result”).",
    "**Dengan demikian** (“thus”) draws a conclusion from what came before: **Dengan demikian, izin kunjungan ke pedalaman untuk bulan Mei tersedia pada 1 Januari** (“Thus, a backcountry permit for any start date in May becomes available on 1 Jan”).",
    "To sum up, use **secara umum** or **pada umumnya**: **Secara umum cuaca minggu ini dalam keadaan baik** (“The weather this week has been good on the whole”) and **Orang Inggris pada umumnya konservatif** (“Englishmen are, on the whole, conservative”). **Di atas segalanya, bersabarlah** (“Above all, be patient”) puts the main point first."
   ],
   "ex": [
    [
     "Akibat pukulan itu, dia menjadi gila.",
     "As a result of the blow, he became insane."
    ],
    [
     "Kami terlambat akibat dari kemacetan lalu lintas.",
     "We were late as a result of the traffic jam."
    ],
    [
     "Beberapa jalan raya banjir. Akibatnya terdapat penundaan yang lama.",
     "Many roads are flooded. As a result there are long delays."
    ],
    [
     "Bangunan tersebut rubuh pada akhirnya.",
     "The building ended up collapsing as a result."
    ],
    [
     "Secara umum cuaca minggu ini dalam keadaan baik.",
     "The weather this week has been good on the whole."
    ],
    [
     "Orang Inggris pada umumnya konservatif.",
     "Englishmen are, on the whole, conservative."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: As a result of the blow, he became insane.",
     [
      "Akibat pukulan itu, dia menjadi gila."
     ]
    ],
    [
     "Say in Indonesian: We were late as a result of the traffic jam.",
     [
      "Kami terlambat akibat dari kemacetan lalu lintas."
     ]
    ],
    [
     "Say in Indonesian: Many roads are flooded. As a result there are long delays.",
     [
      "Beberapa jalan raya banjir. Akibatnya terdapat penundaan yang lama."
     ]
    ],
    [
     "Say in Indonesian: The building ended up collapsing as a result.",
     [
      "Bangunan tersebut rubuh pada akhirnya."
     ]
    ],
    [
     "Say in Indonesian: The weather this week has been good on the whole.",
     [
      "Secara umum cuaca minggu ini dalam keadaan baik."
     ]
    ],
    [
     "Say in Indonesian: Englishmen are, on the whole, conservative.",
     [
      "Orang Inggris pada umumnya konservatif."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kenapa terlambat?",
   "lines": [
    [
     "A",
     "Kami terlambat akibat dari kemacetan lalu lintas.",
     "We were late as a result of the traffic jam."
    ],
    [
     "B",
     "Beberapa jalan raya banjir. Akibatnya terdapat penundaan yang lama.",
     "Many roads are flooded. As a result there are long delays."
    ],
    [
     "A",
     "Bangunan tersebut rubuh pada akhirnya.",
     "The building ended up collapsing as a result."
    ],
    [
     "B",
     "Secara umum cuaca minggu ini dalam keadaan baik.",
     "The weather this week has been good on the whole."
    ],
    [
     "A",
     "Orang Inggris pada umumnya konservatif.",
     "Englishmen are, on the whole, conservative."
    ],
    [
     "B",
     "di atas segalanya, bersabarlah.",
     "Above all, be patient."
    ]
   ],
   "qs": [
    {
     "q": "Why were they late?",
     "a": [
      "because of the traffic jam",
      "traffic jam"
     ]
    },
    {
     "q": "What advice ends the dialogue?",
     "a": [
      "be patient"
     ]
    }
   ]
  },
  "text": {
   "title": "Sebab dan akibat",
   "kind": "Article",
   "paras": [
    [
     "Beberapa jalan raya banjir. Akibatnya terdapat penundaan yang lama. Kami terlambat akibat dari kemacetan lalu lintas.",
     "Many roads are flooded. As a result there are long delays. We were late as a result of the traffic jam."
    ],
    [
     "Akibat pukulan itu, dia menjadi gila. Bangunan tersebut rubuh pada akhirnya.",
     "As a result of the blow, he became insane. The building ended up collapsing as a result."
    ],
    [
     "Secara umum cuaca minggu ini dalam keadaan baik. Dengan demikian, izin kunjungan ke pedalaman untuk bulan Mei tersedia pada 1 Januari.",
     "The weather this week has been good on the whole. Thus, a backcountry permit for any start date in May becomes available on 1 Jan."
    ]
   ],
   "qs": [
    {
     "q": "What caused the long delays?",
     "a": [
      "flooded roads",
      "the flooding"
     ]
    },
    {
     "q": "How was the weather this week on the whole?",
     "a": [
      "good"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report in Indonesian (120–150 words) that links causes to their results: say why you were late, describe a flood and its delays, and sum up the week.",
   "sub": "Uses akibat or akibatnya for the cause and result and secara umum for the summary.",
   "use": [
    "akibat",
    "akibatnya",
    "secara umum"
   ],
   "model": [
    "Pada hari Senin, kami terlambat tiba di kantor akibat kemacetan lalu lintas. Kemacetan itu sendiri disebabkan oleh hujan deras yang turun sejak malam sebelumnya. Beberapa jalan raya di dekat sungai banjir dan tidak dapat dilewati mobil. Akibatnya, terdapat penundaan yang lama, baik bagi bus maupun bagi kereta. Banyak pegawai baru tiba pada pukul sebelas, sehingga rapat pagi harus ditunda hingga hari Rabu. Pada hari Selasa, air mulai surut, tetapi satu jalan masih ditutup karena sebuah pohon tumbang. Dengan demikian, sebagian pegawai tetap bekerja dari rumah. Untungnya, tidak ada orang yang terluka akibat banjir tersebut. Mulai hari Rabu, cuaca kembali cerah dan semua kereta berjalan seperti biasa. Secara umum, minggu ini sulit pada awalnya, tetapi berakhir dengan baik. Kita tidak dapat mengatur cuaca. Oleh karena itu, di atas segalanya, bersabarlah dan berangkatlah lebih awal.",
    "The model names causes with akibat and disebabkan oleh, states results with akibatnya, sehingga and dengan demikian, and sums up with secara umum."
   ]
  }
 }
]);
