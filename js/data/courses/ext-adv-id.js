import { advBlock } from './_adv.js';

// Indonesian B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ID = advBlock('id', 30, [
 {
  "level": "B1",
  "title": "Pernahkah kamu…? Experiences and results",
  "goal": "Ask and answer about life experience and results so far with pernah, telah, sudahkah and bukankah.",
  "can": [
   "Ask about experience with Pernahkah kamu …? and Apa kita pernah …?",
   "Ask whether a result is in place with Sudahkah …? and report it formally with telah",
   "Say never with tidak pernah and expect a yes with Bukankah …?"
  ],
  "words": [
   [
    "pernah",
    "ever, at some time",
    "adv"
   ],
   [
    "pernahkah",
    "have you ever (question form)",
    "adv"
   ],
   [
    "sudahkah",
    "have you already (question form)",
    "adv"
   ],
   [
    "telah",
    "has, have (formal perfect)",
    "adv"
   ],
   [
    "sebelumnya",
    "before, previously",
    "adv"
   ],
   [
    "bukankah",
    "isn't it, haven't we (expects yes)",
    "particle"
   ],
   [
    "memeras",
    "to squeeze",
    "v"
   ],
   [
    "jeruk",
    "orange",
    "n"
   ],
   [
    "balasan",
    "reply",
    "n"
   ],
   [
    "laporan",
    "report",
    "n"
   ],
   [
    "turut serta",
    "to take part",
    "phrase"
   ],
   [
    "menyebar",
    "to spread",
    "v"
   ],
   [
    "wafat",
    "to pass away (respectful)",
    "v"
   ],
   [
    "beliau",
    "he, she (respectful)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experience and results: pernah, telah, sudahkah",
   "summary": "Pernahkah kamu memeras jeruk? means Have you ever squeezed an orange?",
   "body": [
    "Indonesian has no past tense and no grammatical perfect, so experience is shown with the word **pernah** \"ever, at some time\". It places an event somewhere in a person's life without saying when: **Apa kita pernah bertemu sebelumnya?** \"Have we met before?\" Here **sebelumnya** \"before\" adds the time frame.",
    "In careful or formal questions the question particle **-kah** is attached to pernah and the word moves to the front: **Pernahkah kamu memeras jeruk?** \"Have you ever squeezed an orange?\" and **Pernahkah kamu turut serta dalam pekerjaan ini?** \"Have you ever taken part in this work?\" In everyday speech you can instead start with **Apa** and keep pernah after the subject.",
    "The same -kah pattern works with **sudah** to ask whether a result is now in place: **Sudahkah kamu membaca laporan itu?** \"Have you read the report?\" and, politely, **Sudahkah Anda mendapat balasan?** \"Have you had a reply?\" You already know how to answer these with sudah or belum.",
    "**telah** is the more formal word for a completed change: **Bahasa Inggris telah menyebar ke seluruh negeri.** \"English has spread all over the country.\" With the respectful pronoun **beliau** you also find respectful verbs: **Beliau telah wafat.** \"She has passed away.\"",
    "To say never, put **tidak** before pernah: **Layla tidak pernah memberi tahu polisi tentang kunjungan Sami.** \"Layla never told the police about Sami's visit.\" Add **akan** for the future: **Tom mungkin tidak akan pernah mempercayaiku lagi.** A question with **Bukankah** expects the answer yes: **Bukankah kita pernah bertemu sebelumnya?** \"Haven't we met before?\""
   ],
   "ex": [
    [
     "Pernahkah kamu memeras jeruk?",
     "Have you ever squeezed an orange?"
    ],
    [
     "Apa kita pernah bertemu sebelumnya?",
     "Have we met before?"
    ],
    [
     "Sudahkah kamu membaca laporan itu?",
     "Have you read the report?"
    ],
    [
     "Bahasa Inggris telah menyebar ke seluruh negeri.",
     "English has spread all over the country."
    ],
    [
     "Belum ada yang pernah ke sini.",
     "No one has been here."
    ],
    [
     "Bukankah kita pernah bertemu sebelumnya?",
     "Haven't we met before?"
    ]
   ],
   "drills": [
    [
     "Say in Indonesian, formally with -kah: Have you ever squeezed an orange?",
     [
      "Pernahkah kamu memeras jeruk?"
     ]
    ],
    [
     "Say in Indonesian, formally with -kah: Have you read the report?",
     [
      "Sudahkah kamu membaca laporan itu?"
     ]
    ],
    [
     "Say in Indonesian, politely with Anda and -kah: Have you had a reply?",
     [
      "Sudahkah Anda mendapat balasan?"
     ]
    ],
    [
     "Say in Indonesian, informally starting with Apa: Have we met before?",
     [
      "Apa kita pernah bertemu sebelumnya?"
     ]
    ],
    [
     "Say in Indonesian: No one has been here.",
     [
      "Belum ada yang pernah ke sini."
     ]
    ],
    [
     "Say in Indonesian, formally with telah: English has spread all over the country.",
     [
      "Bahasa Inggris telah menyebar ke seluruh negeri."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A new colleague",
   "lines": [
    [
     "A",
     "Bukankah kita pernah bertemu sebelumnya?",
     "Haven't we met before?"
    ],
    [
     "B",
     "Mungkin ya, mungkin tidak.",
     "Maybe yes, maybe not."
    ],
    [
     "A",
     "Pernahkah kamu turut serta dalam pekerjaan ini?",
     "Have you ever taken part in this work?"
    ],
    [
     "B",
     "Belum, tapi saya sudah membaca laporan itu.",
     "Not yet, but I have read the report."
    ],
    [
     "A",
     "Sudahkah Anda mendapat balasan?",
     "Have you had a reply?"
    ],
    [
     "B",
     "Belum. Saya sudah menunggu sejak pukul enam.",
     "Not yet. I've been waiting since six o'clock."
    ],
    [
     "A",
     "Kamu sudah banyak membantu.",
     "You've helped a lot."
    ],
    [
     "B",
     "Terima kasih.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Has B taken part in this work before?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "What has B already done?",
     "a": [
      "Read the report",
      "B has read the report"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in an office and politely ask a senior person you do not know whether they have received a reply yet.",
    "criteria": [
     "Uses the respectful pronoun Anda",
     "Uses the -kah question form"
    ],
    "model": [
     "Sudahkah Anda mendapat balasan?",
     "Have you had a reply?"
    ],
    "evidence": [
     "Sudahkah Anda mendapat balasan?",
     "Have you had a reply?"
    ]
   },
   {
    "prompt": "You chat casually with someone and ask whether the two of you have met before, in everyday speech.",
    "criteria": [
     "Starts with the everyday question word Apa",
     "Keeps pernah after the subject"
    ],
    "model": [
     "Apa kita pernah bertemu sebelumnya?",
     "Have we met before?"
    ],
    "evidence": [
     "Apa kita pernah bertemu sebelumnya?",
     "Have we met before?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Harus, perlu, tidak boleh: obligation and advice",
  "goal": "Say what someone must, needs to and must not do, and tell obligation apart from certainty.",
  "can": [
   "Say must and have to with harus and need to with perlu",
   "Say must not with tidak boleh",
   "Use pasti, not harus, for it must be"
  ],
  "words": [
   [
    "harus",
    "must, have to",
    "adv"
   ],
   [
    "perlu",
    "need to",
    "adv"
   ],
   [
    "tidak boleh",
    "must not, may not",
    "phrase"
   ],
   [
    "pasti",
    "surely, must be",
    "adv"
   ],
   [
    "mengapa",
    "why",
    "adv"
   ],
   [
    "dewasa",
    "grown up, adult",
    "adj"
   ],
   [
    "bersikap",
    "to behave",
    "v"
   ],
   [
    "menjaga",
    "to look after, to keep",
    "v"
   ],
   [
    "perilakunya",
    "his or her behaviour",
    "n"
   ],
   [
    "seseorang",
    "someone",
    "n"
   ],
   [
    "pada akhirnya",
    "eventually, in the end",
    "phrase"
   ],
   [
    "menyirami",
    "to water",
    "v"
   ],
   [
    "tanaman",
    "plants",
    "n"
   ],
   [
    "memercayai",
    "to trust",
    "v"
   ]
  ],
  "grammar": {
   "title": "Obligation and advice: harus, perlu, tidak boleh",
   "summary": "Kita harus menunggu means We must wait.",
   "body": [
    "**harus** goes straight before the verb and means must or have to: **Kita harus menunggu.** \"We must wait.\" The verb never changes for the subject: compare **Aku harus makan.** \"I have to eat.\" and **Kamu harus bekerja.** \"You must work.\" Add a time word for urgency: **Dia harus melakukan itu sekarang.**",
    "**perlu** means need to and is milder than harus. One sentence shows both: **Pada akhirnya, seseorang harus memberi tahu Tom kalau dia perlu menjaga perilakunya.** \"Eventually, someone is going to have to tell Tom that he needs to behave himself.\"",
    "**tidak boleh** states that something is not allowed, with the subject named: **Sekarang kamu sudah dewasa, kamu tidak boleh bersikap seperti itu.** \"Now that you're grown up, you must not behave like that.\" Compare jangan, which you already use for a direct command with no subject.",
    "English must has two meanings, and Indonesian splits them. For obligation use harus; for a confident guess use **pasti**: **Itu pasti Tom.** \"It must be Tom.\" and **Aku pasti sudah membuat sebuah kesalahan.** \"I must have made a mistake.\"",
    "To question an obligation, put **Mengapa** \"why\" in front: **Mengapa saya harus menunggu?** \"Why should I wait?\" For friendly advice, a verb with -lah is enough: **Ingatlah untuk makan dengan baik.** \"Remember to eat well.\""
   ],
   "ex": [
    [
     "Kita harus menunggu.",
     "We must wait."
    ],
    [
     "Dia harus melakukan itu sekarang.",
     "He must do it now."
    ],
    [
     "Sekarang kamu sudah dewasa, kamu tidak boleh bersikap seperti itu.",
     "Now that you're grown up, you must not behave like that."
    ],
    [
     "Itu pasti Tom.",
     "It must be Tom."
    ],
    [
     "Mengapa saya harus menunggu?",
     "Why should I wait?"
    ],
    [
     "Kita harus menyirami tanaman.",
     "We have to water the flowers."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian: We must wait.",
     [
      "Kita harus menunggu."
     ]
    ],
    [
     "Say in Indonesian to a friend (kamu): You must work.",
     [
      "Kamu harus bekerja."
     ]
    ],
    [
     "Say in Indonesian (aku): I have to help.",
     [
      "Aku harus membantu."
     ]
    ],
    [
     "Say in Indonesian (saya, with mengapa): Why should I wait?",
     [
      "Mengapa saya harus menunggu?"
     ]
    ],
    [
     "Say in Indonesian, as a confident guess: It must be Tom.",
     [
      "Itu pasti Tom."
     ]
    ],
    [
     "Say in Indonesian: We have to water the flowers.",
     [
      "Kita harus menyirami tanaman."
     ]
    ]
   ],
   "mistake": [
    "Itu harus Tom.",
    "Itu pasti Tom.",
    "When must means a confident guess, Indonesian uses pasti; harus is only for obligation."
   ]
  },
  "dialogue": {
   "title": "What to do about Tom",
   "lines": [
    [
     "A",
     "Itu pasti Tom.",
     "It must be Tom."
    ],
    [
     "B",
     "Ya. Pada akhirnya, seseorang harus memberi tahu Tom kalau dia perlu menjaga perilakunya.",
     "Yes. Eventually, someone is going to have to tell Tom that he needs to behave himself."
    ],
    [
     "A",
     "Kita tidak bisa memercayai Tom lagi.",
     "We can't trust Tom anymore."
    ],
    [
     "B",
     "Sekarang dia sudah dewasa, dia tidak boleh bersikap seperti itu.",
     "Now that he's grown up, he must not behave like that."
    ],
    [
     "A",
     "Apakah saya harus membantu?",
     "Do I have to help?"
    ],
    [
     "B",
     "Tidak. Kita harus menunggu.",
     "No. We must wait."
    ],
    [
     "A",
     "Mengapa saya harus menunggu?",
     "Why should I wait?"
    ],
    [
     "B",
     "Dia harus melakukan itu sekarang.",
     "He must do it now."
    ]
   ],
   "qs": [
    {
     "q": "What does B say Tom needs to do?",
     "a": [
      "Behave himself",
      "Behave"
     ]
    },
    {
     "q": "Does A have to help?",
     "a": [
      "No",
      "No, they must wait"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Lalu, kemudian, akhirnya: telling a story",
  "goal": "Narrate past events in order using time words, since you cannot rely on a past tense.",
  "can": [
   "Place events in time with pada tahun, saat and ketika",
   "Move a story on with kemudian and lalu",
   "End a story with akhirnya and describe waiting with sejak and masih belum"
  ],
  "words": [
   [
    "saat",
    "when, at the time",
    "conj"
   ],
   [
    "ketika",
    "when",
    "conj"
   ],
   [
    "kemudian",
    "then, later",
    "adv"
   ],
   [
    "lalu",
    "then, and then",
    "adv"
   ],
   [
    "akhirnya",
    "finally, in the end",
    "adv"
   ],
   [
    "sejak",
    "since",
    "prep"
   ],
   [
    "menikah",
    "to get married",
    "v"
   ],
   [
    "pindah",
    "to move (house)",
    "v"
   ],
   [
    "giliran",
    "turn",
    "n"
   ],
   [
    "mulai",
    "to start",
    "v"
   ],
   [
    "berusia",
    "to be aged",
    "v"
   ],
   [
    "berhenti",
    "to stop, to give up",
    "v"
   ],
   [
    "merokok",
    "to smoke",
    "v"
   ],
   [
    "berhasil",
    "to succeed, to manage",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: saat, ketika, kemudian, lalu, akhirnya",
   "summary": "Akhirnya, aku mendapat pekerjaan means Finally, I found a job.",
   "body": [
    "Indonesian has no past tense, so a story is anchored by time words, not by the verb. In **Dia pindah ke Paris pada tahun 1966.** \"She moved to Paris in 1966.\" the verb **pindah** is the same form you would use for today; **pada tahun** does the work.",
    "**saat** and **ketika** both mean when and introduce the time of an event: **Aku menikah saat berusia 19 tahun.** \"I married when I was 19 years old.\" and **Tom mulai bermain biola ketika dia berumur tigabelas tahun.** \"Tom started playing the violin when he was thirteen.\"",
    "**kemudian** \"then, later\" and **lalu** \"then\" move the story to the next event. A news sentence shows kemudian before the verb: **Para fotografer kemudian menggantikan seorang wanita tua yang ingin ke kamar kecil.** \"The photographers later took the place of an aged lady.\" In **Band itu membatalkan pertunjukan … lalu meminta maaf kepada penggemar** lalu joins two actions in order: cancelled, then apologised.",
    "**akhirnya** \"finally, in the end\" closes a sequence. It can open the sentence, **Akhirnya, aku mendapat pekerjaan.**, or stand after the subject, **Kami akhirnya berhasil membujuknya.** \"We finally managed to persuade her.\"",
    "For a state that has lasted, use **sejak** \"since\" with **masih belum** \"still not yet\": **Saya sudah menunggu sejak pukul enam dan masih belum mendapat giliran.** \"I've been waiting since six o'clock and still my turn hasn't come.\""
   ],
   "ex": [
    [
     "Dia pindah ke Paris pada tahun 1966.",
     "She moved to Paris in 1966."
    ],
    [
     "Aku menikah saat berusia 19 tahun.",
     "I married when I was 19 years old."
    ],
    [
     "Tom mulai bermain biola ketika dia berumur tigabelas tahun.",
     "Tom started playing the violin when he was thirteen."
    ],
    [
     "Akhirnya Tom berhenti merokok.",
     "Tom finally gave up smoking."
    ],
    [
     "Kami akhirnya berhasil membujuknya.",
     "We finally managed to persuade her."
    ],
    [
     "Saya sudah menunggu sejak pukul enam dan masih belum mendapat giliran.",
     "I've been waiting since six o'clock and still my turn hasn't come."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian, starting with akhirnya (aku): Finally, I found a job.",
     [
      "Akhirnya, aku mendapat pekerjaan.",
      "Akhirnya aku mendapat pekerjaan."
     ]
    ],
    [
     "Say in Indonesian: Tom finally gave up smoking.",
     [
      "Akhirnya Tom berhenti merokok."
     ]
    ],
    [
     "Say in Indonesian, with saat (aku): I married when I was 19 years old.",
     [
      "Aku menikah saat berusia 19 tahun."
     ]
    ],
    [
     "Say in Indonesian: She moved to Paris in 1966.",
     [
      "Dia pindah ke Paris pada tahun 1966."
     ]
    ],
    [
     "Say in Indonesian (kami): We finally managed to persuade her.",
     [
      "Kami akhirnya berhasil membujuknya."
     ]
    ],
    [
     "Say in Indonesian, with ketika: Tom started playing the violin when he was thirteen.",
     [
      "Tom mulai bermain biola ketika dia berumur tigabelas tahun."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Still waiting",
   "lines": [
    [
     "A",
     "Kapan kamu masuk?",
     "When did you come in?"
    ],
    [
     "B",
     "Aku sudah menunggu sejak pukul enam dan masih belum mendapat giliran.",
     "I've been waiting since six o'clock and still my turn hasn't come."
    ],
    [
     "A",
     "Ini sudah jam tujuh!",
     "It's already seven!"
    ],
    [
     "B",
     "Ya. Aku membuka pintu dan melihat dua anak laki-laki berdiri bersebelahan.",
     "Yes. I opened the door and saw two boys standing side by side."
    ],
    [
     "A",
     "Lalu?",
     "And then?"
    ],
    [
     "B",
     "Mereka masih di sini.",
     "They're still here."
    ],
    [
     "A",
     "Jadi kamu masih belum mendapat giliran?",
     "So you still haven't had your turn?"
    ],
    [
     "B",
     "Belum. Kita harus menunggu.",
     "Not yet. We must wait."
    ]
   ],
   "qs": [
    {
     "q": "Since when has B been waiting?",
     "a": [
      "Since six o'clock",
      "Six"
     ]
    },
    {
     "q": "What time is it now?",
     "a": [
      "Seven",
      "Seven o'clock"
     ]
    }
   ]
  },
  "text": {
   "title": "In the end",
   "kind": "Story",
   "paras": [
    [
     "Aku menikah saat berusia 19 tahun. Kemudian kami pindah ke Paris.",
     "I married when I was 19 years old. Later we moved to Paris."
    ],
    [
     "Di Paris aku harus bekerja. Aku sudah menunggu sejak pukul enam dan masih belum mendapat giliran.",
     "In Paris I had to work. I had been waiting since six o'clock and still my turn hadn't come."
    ],
    [
     "Ini sudah jam tujuh. Akhirnya, aku mendapat pekerjaan.",
     "It was already seven. Finally, I found a job."
    ]
   ],
   "qs": [
    {
     "q": "How old was the narrator when they married?",
     "a": [
      "19",
      "Nineteen"
     ]
    },
    {
     "q": "Where did they move?",
     "a": [
      "Paris",
      "To Paris"
     ]
    },
    {
     "q": "What happened in the end?",
     "a": [
      "The narrator found a job",
      "They got a job"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short story (80 to 150 words) about a change in your life: when it happened, what came next, and how it ended.",
   "sub": "A good answer anchors events with saat or ketika and pada tahun, moves on with kemudian or lalu, describes a wait with sejak and masih belum, and closes with akhirnya.",
   "use": [
    "saat",
    "kemudian",
    "akhirnya"
   ],
   "model": [
    "Aku menikah saat berusia 19 tahun. Pada tahun 2015, kami pindah ke Paris. Ketika kami tiba, kami tidak punya teman dan aku belum bisa berbahasa Prancis. Suamiku mulai bekerja di sebuah restoran, lalu aku juga mencari pekerjaan. Suatu hari, aku pergi ke sebuah kantor untuk melamar kerja. Aku sudah menunggu sejak pukul enam pagi, tetapi pada pukul sebelas aku masih belum mendapat giliran. Aku lapar, capek, dan ingin pulang. Kemudian seorang perempuan tua duduk di sebelahku dan memberiku roti. Kami berbicara pelan-pelan, dan ternyata dia punya toko buku. Akhirnya, aku mendapat pekerjaan di tokonya.",
    "It orders events with saat, kemudian and akhirnya, and uses sejak with masih belum for a wait, without any past-tense verb."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Dilaporkan: journalistic style",
  "goal": "Read and write Indonesian news prose: time-first leads, titles in apposition, attribution with kata, menyatakan bahwa and memperingatkan bahwa, and the distancing dilaporkan.",
  "can": [
   "Attribute claims with a closing kata + speaker and with menyatakan bahwa or memperingatkan bahwa",
   "Distance the writer from an unconfirmed report with dilaporkan before the verb",
   "Introduce people with a title in apposition such as profesor kedokteran"
  ],
  "words": [
   [
    "dilaporkan",
    "reportedly, is reported",
    "v"
   ],
   [
    "penjarahan",
    "looting",
    "n"
   ],
   [
    "pejabat",
    "official",
    "n"
   ],
   [
    "menyatakan",
    "to state, to declare",
    "v"
   ],
   [
    "memperingatkan",
    "to warn, to caution",
    "v"
   ],
   [
    "juru bicara",
    "spokesperson",
    "n"
   ],
   [
    "rekomendasi",
    "recommendation",
    "n"
   ],
   [
    "pengunduran diri",
    "resignation",
    "n"
   ],
   [
    "terdampak",
    "affected",
    "adj"
   ],
   [
    "terputus",
    "cut off, interrupted",
    "adj"
   ],
   [
    "wabah",
    "outbreak",
    "n"
   ],
   [
    "membuat sejarah",
    "to make history",
    "phrase"
   ],
   [
    "prefektur",
    "prefecture",
    "n"
   ],
   [
    "penelitiannya",
    "the research",
    "n"
   ]
  ],
  "grammar": {
   "title": "Journalistic style: leads, titles and attribution",
   "summary": "Penjarahan yang meluas dilaporkan berlanjut dalam semalam means Widespread looting reportedly continued overnight.",
   "body": [
    "A news lead often opens with the time, then the actor, then the event: **Bulan lalu sebuah komisi presiden memberikan rekomendasi pengunduran diri CEP sebelumnya …** \"Last month a presidential commission recommended the prior CEP's resignation.\" A same-day story places **hari ini** after the subject and its title: **Jonny Reid, …, hari ini membuat sejarah …**",
    "People are introduced with a title in apposition, set off by commas after the name. Because Indonesian puts the head noun first (noun before genitive), the title reads head first: **Dr. Ehud Ur, profesor kedokteran di Dalhousie University …** and **Jonny Reid, pendamping pengemudi untuk tim A1GP Selandia Baru, …**",
    "Attribution goes beyond mengatakan bahwa. Verbs of stance tell the reader how the source spoke: **menyatakan bahwa** \"stated that\" in **Pejabat kota Amsterdam dan Museum Anne Frank menyatakan bahwa pohon itu terinfeksi jamur …**, and **memperingatkan bahwa** \"cautioned that\" in **… memperingatkan bahwa penelitiannya masih berada di tahap awal.** A closing **kata** + speaker after the reported content is also common: **Arias teruji positif terinfeksi virus dengan gejala ringan, kata Mentari Kepresidenan Rodrigo Arias.**",
    "When no source is named, **dilaporkan** before the main verb marks the claim as reported, not confirmed by the writer: **Penjarahan yang meluas dilaporkan berlanjut dalam semalam, karena petugas penegak hukum tidak hadir di jalan-jalan Bishkek.**",
    "Damage reports are listed in compact clauses with state words and no extra verbs: **Beberapa jalan rusak, layanan kereta api terputus di daerah yang terdampak, dan Bandara Noto di prefektur Ishikawa tetap ditutup.** Each clause is subject plus state: rusak, terputus, tetap ditutup."
   ],
   "ex": [
    [
     "Penjarahan yang meluas dilaporkan berlanjut dalam semalam, karena petugas penegak hukum tidak hadir di jalan-jalan Bishkek.",
     "Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets."
    ],
    [
     "Arias teruji positif terinfeksi virus dengan gejala ringan, kata Mentari Kepresidenan Rodrigo Arias.",
     "Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said."
    ],
    [
     "Beberapa jalan rusak, layanan kereta api terputus di daerah yang terdampak, dan Bandara Noto di prefektur Ishikawa tetap ditutup.",
     "Some roads have been damaged, railway service interrupted in the affected areas, and the Noto Airport in Ishikawa prefecture remains closed."
    ],
    [
     "Bulan lalu sebuah komisi presiden memberikan rekomendasi pengunduran diri CEP sebelumnya sebagai bagian dari paket perhitungan untuk menggerakkan negara menuju pemilihan yang baru.",
     "Last month a presidential commission recommended the prior CEP's resignation as part of a package of measures to move the country towards new elections."
    ],
    [
     "Jonny Reid, pendamping pengemudi untuk tim A1GP Selandia Baru, hari ini membuat sejarah dengan menjadi pengemudi tercepat di atas Jembatan Pelabuhan Auckland yang berumur 48 tahun, Selandia Baru, secara sah.",
     "Jonny Reid, co-driver for the A1GP New Zealand team, today made history by driving the fastest over the 48-year-old Auckland Harbour Bridge, New Zealand, legally."
    ]
   ],
   "drills": [
    [
     "Write in Indonesian, with dilaporkan: Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets.",
     [
      "Penjarahan yang meluas dilaporkan berlanjut dalam semalam, karena petugas penegak hukum tidak hadir di jalan-jalan Bishkek."
     ]
    ],
    [
     "Write in Indonesian, with kata and the speaker at the end: Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said.",
     [
      "Arias teruji positif terinfeksi virus dengan gejala ringan, kata Mentari Kepresidenan Rodrigo Arias."
     ]
    ],
    [
     "Write in Indonesian, as a compact damage report ending in tetap ditutup: Some roads have been damaged, railway service interrupted in the affected areas, and the Noto Airport in Ishikawa prefecture remains closed.",
     [
      "Beberapa jalan rusak, layanan kereta api terputus di daerah yang terdampak, dan Bandara Noto di prefektur Ishikawa tetap ditutup."
     ]
    ],
    [
     "Write in Indonesian, a lead that opens with the time phrase: Last month a presidential commission recommended the prior CEP's resignation as part of a package of measures to move the country towards new elections.",
     [
      "Bulan lalu sebuah komisi presiden memberikan rekomendasi pengunduran diri CEP sebelumnya sebagai bagian dari paket perhitungan untuk menggerakkan negara menuju pemilihan yang baru."
     ]
    ],
    [
     "Write in Indonesian, with membatalkan and lalu: The band canceled the show at Maui's War Memorial Stadium, which was set to be attended by 9,000 people, and apologized to fans.",
     [
      "Band itu membatalkan pertunjukan di War Memorial Stadium Maui, yang telah disiapkan untuk dihadiri oleh 9.000 orang, lalu meminta maaf kepada penggemar."
     ]
    ]
   ],
   "mistake": [
    "Dr. Ehud Ur, kedokteran profesor di Dalhousie University",
    "Dr. Ehud Ur, profesor kedokteran di Dalhousie University",
    "In an appositive title the head noun comes first and its modifier after it, so professor of medicine is profesor kedokteran, never the English order."
   ]
  },
  "dialogue": {
   "title": "At the news desk",
   "lines": [
    [
     "A",
     "Sudahkah kamu membaca laporan itu?",
     "Have you read the report?"
    ],
    [
     "B",
     "Sudah. Penjarahan yang meluas dilaporkan berlanjut dalam semalam.",
     "Yes. Widespread looting reportedly continued overnight."
    ],
    [
     "A",
     "Siapa yang bilang?",
     "Who said so?"
    ],
    [
     "B",
     "Belum ada yang bilang secara pasti. Makanya saya pakai kata dilaporkan.",
     "No one has said so for sure yet. That's why I used the word dilaporkan."
    ],
    [
     "A",
     "Dan Dr. Ehud Ur?",
     "And Dr. Ehud Ur?"
    ],
    [
     "B",
     "Dia memperingatkan bahwa penelitiannya masih berada di tahap awal.",
     "He cautioned that the research is still in its early days."
    ],
    [
     "A",
     "Dan Bandara Noto?",
     "And Noto Airport?"
    ],
    [
     "B",
     "Bandara Noto di prefektur Ishikawa tetap ditutup.",
     "The Noto Airport in Ishikawa prefecture remains closed."
    ]
   ],
   "qs": [
    {
     "q": "Why did B use the word dilaporkan?",
     "a": [
      "No one has confirmed it",
      "Because no one has said so for sure"
     ]
    },
    {
     "q": "What did Dr. Ehud Ur caution?",
     "a": [
      "That the research is still at an early stage",
      "The research is still in its early days"
     ]
    }
   ]
  },
  "text": {
   "title": "News in brief",
   "kind": "Article",
   "paras": [
    [
     "Beberapa jalan rusak, layanan kereta api terputus di daerah yang terdampak, dan Bandara Noto di prefektur Ishikawa tetap ditutup.",
     "Some roads have been damaged, railway service interrupted in the affected areas, and the Noto Airport in Ishikawa prefecture remains closed."
    ],
    [
     "Pejabat kota Amsterdam dan Museum Anne Frank menyatakan bahwa pohon itu terinfeksi jamur dan menimbulkan bahaya kesehatan masyarakat karena mereka berpendapat bahwa pohon itu berisiko tumbang.",
     "Officials for the city of Amsterdam and the Anne Frank Museum state that the tree is infected with a fungus and poses a public health hazard as they argue that it was in imminent danger of falling over."
    ],
    [
     "Juru bicara untuk Medecines Sans Frontiere Richard Veerman mengatakan: \"Angola mengarah pada wabah terburuk yang pernah ada dan situasinya masih sangat buruk di Angola,\" kata dia.",
     "Spokesman for Medecines Sans Frontiere Richard Veerman said: \"Angola is heading for its worst ever outbreak and the situation remains very bad in Angola,\" he said."
    ]
   ],
   "qs": [
    {
     "q": "Which airport remains closed?",
     "a": [
      "Noto Airport",
      "Noto"
     ]
    },
    {
     "q": "Why do the Amsterdam officials consider the tree a danger?",
     "a": [
      "It is infected with a fungus and could fall",
      "Fungus and risk of falling"
     ]
    },
    {
     "q": "What did the spokesman say about Angola?",
     "a": [
      "It is heading for its worst ever outbreak",
      "Worst outbreak ever"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Disebut, merupakan: scientific definitions",
  "goal": "Read and write definitions in the scientific and expository register: classing, naming, defining by an authority, denying a classification and giving an etymology.",
  "can": [
   "Define a term with adalah or merupakan plus a yang-clause",
   "Name things with disebut and bernama, and define with didefinisikan sebagai or mendefinisikan … sebagai",
   "Deny a classification with bukanlah … tetapi lebih merupakan and give an etymology with berasal dari … yang berarti"
  ],
  "words": [
   [
    "definisi",
    "definition",
    "n"
   ],
   [
    "didefinisikan",
    "to be defined",
    "v"
   ],
   [
    "mendefinisikan",
    "to define",
    "v"
   ],
   [
    "merupakan",
    "is, constitutes (formal)",
    "v"
   ],
   [
    "disebut",
    "to be called",
    "v"
   ],
   [
    "bernama",
    "named, called",
    "v"
   ],
   [
    "berasal dari",
    "to come from, to derive from",
    "phrase"
   ],
   [
    "berarti",
    "to mean",
    "v"
   ],
   [
    "peradaban",
    "civilization",
    "n"
   ],
   [
    "kapiler",
    "capillary",
    "n"
   ],
   [
    "kavaleri",
    "cavalry",
    "n"
   ],
   [
    "perancah",
    "scaffolding (in teaching)",
    "n"
   ],
   [
    "barang antik",
    "antique",
    "n"
   ],
   [
    "sistem peredaran darah",
    "circulatory system",
    "n"
   ]
  ],
  "grammar": {
   "title": "Scientific definitions: adalah, merupakan, disebut, didefinisikan sebagai",
   "summary": "Saluran yang terkecil disebut kapiler means The smallest tubes are called capillaries.",
   "body": [
    "A definition links a term to its class with **adalah** and narrows the class with a following **yang**-clause, since relative clauses follow the noun: **Organ utama dari sistem peredaran darah adalah jantung, yang memompa darah.** and **… sebuah eksperimen adalah tes yang digunakan untuk menghilangkan satu atau lebih dari kemungkinan hipotesis …**",
    "**merupakan** is the formal written alternative: **Kavaleri merupakan pasukan yang bertempur dengan menunggang kuda.** \"A cavalry is an army that fights on horseback.\" To deny a classification and offer a better one, expository prose uses **bukanlah … tetapi lebih merupakan**: **Perancah bukanlah metode pembelajaran tetapi lebih merupakan bantuan …** \"Scaffolding is not a method of learning but rather an aid.\" A noun phrase is denied with bukan, here strengthened by -lah.",
    "For naming, **disebut** \"is called\" and **bernama** \"named\" attach a technical term: **Darah mengalir dari jantung dalam saluran-saluran bernama arteri dan kembali ke jantung melalui saluran-saluran bernama vena. Saluran yang terkecil disebut kapiler.**",
    "**didefinisikan sebagai** keeps the term as the topic: **Produk kerajinan tangan bisa didefinisikan sebagai benda antik …** The active **mendefinisikan X sebagai Y** names who does the defining, which matters in law and administration: **Sejumlah kantor pajak mendefinisikan barang yang lebih tua dari 100 tahun sebagai barang antik.** The noun is **definisi**: **Tidak ada definisi universal …**",
    "An etymology uses **berasal dari** \"comes from\" and **yang berarti** or **yang artinya** \"meaning\": **Kata peradaban berasal dari Bahasa Latin civilis, yang berarti sipil, berkaitan dengan Bahasa Latin civis, yang artinya warga negara …**"
   ],
   "ex": [
    [
     "Saluran yang terkecil disebut kapiler.",
     "The smallest tubes are called capillaries."
    ],
    [
     "Kavaleri merupakan pasukan yang bertempur dengan menunggang kuda.",
     "A cavalry is an army that fights on horseback."
    ],
    [
     "Sejumlah kantor pajak mendefinisikan barang yang lebih tua dari 100 tahun sebagai barang antik.",
     "Some tax agencies define goods older than 100 years as antiques."
    ],
    [
     "Tidak ada definisi universal yang menentukan barang produksi apa saja yang dianggap barang antik.",
     "There is no universal definition for which manufactured items are antiques."
    ],
    [
     "Organ utama dari sistem peredaran darah adalah jantung, yang memompa darah.",
     "The major organ of the circulatory system is the heart, which pumps the blood."
    ]
   ],
   "drills": [
    [
     "Write in Indonesian, with disebut: The smallest tubes are called capillaries.",
     [
      "Saluran yang terkecil disebut kapiler."
     ]
    ],
    [
     "Write in Indonesian, with merupakan: A cavalry is an army that fights on horseback.",
     [
      "Kavaleri merupakan pasukan yang bertempur dengan menunggang kuda."
     ]
    ],
    [
     "Write in Indonesian, active, with mendefinisikan … sebagai: Some tax agencies define goods older than 100 years as antiques.",
     [
      "Sejumlah kantor pajak mendefinisikan barang yang lebih tua dari 100 tahun sebagai barang antik."
     ]
    ],
    [
     "Write in Indonesian: There is no universal definition for which manufactured items are antiques.",
     [
      "Tidak ada definisi universal yang menentukan barang produksi apa saja yang dianggap barang antik."
     ]
    ],
    [
     "Write in Indonesian, with adalah and a yang-clause: The major organ of the circulatory system is the heart, which pumps the blood.",
     [
      "Organ utama dari sistem peredaran darah adalah jantung, yang memompa darah."
     ]
    ]
   ],
   "mistake": [
    "Perancah tidak metode pembelajaran tetapi lebih merupakan bantuan.",
    "Perancah bukanlah metode pembelajaran tetapi lebih merupakan bantuan.",
    "A classification (a noun phrase) is denied with bukan, here bukanlah, not with tidak, even in a formal definition."
   ]
  },
  "dialogue": {
   "title": "In the lecture hall",
   "lines": [
    [
     "A",
     "Apa itu kapiler?",
     "What are capillaries?"
    ],
    [
     "B",
     "Darah mengalir dari jantung dalam saluran-saluran bernama arteri dan kembali ke jantung melalui saluran-saluran bernama vena. Saluran yang terkecil disebut kapiler.",
     "Blood goes away from the heart in tubes called arteries and comes back to the heart in tubes called veins. The smallest tubes are called capillaries."
    ],
    [
     "A",
     "Dan kavaleri?",
     "And cavalry?"
    ],
    [
     "B",
     "Kavaleri merupakan pasukan yang bertempur dengan menunggang kuda.",
     "A cavalry is an army that fights on horseback."
    ],
    [
     "A",
     "Apakah perancah merupakan metode pembelajaran?",
     "Is scaffolding a method of learning?"
    ],
    [
     "B",
     "Perancah bukanlah metode pembelajaran tetapi lebih merupakan bantuan yang memberikan dukungan kepada individu yang sedang menjalani pengalaman belajar baru.",
     "Scaffolding is not a method of learning but rather an aid that provides support to individuals undergoing a new learning experience."
    ],
    [
     "A",
     "Kata peradaban berasal dari mana?",
     "Where does the word peradaban come from?"
    ],
    [
     "B",
     "Kata peradaban berasal dari Bahasa Latin civilis, yang berarti sipil.",
     "The word peradaban comes from the Latin civilis, meaning civil."
    ]
   ],
   "qs": [
    {
     "q": "What are the smallest blood tubes called?",
     "a": [
      "Capillaries",
      "kapiler"
     ]
    },
    {
     "q": "According to B, what is scaffolding?",
     "a": [
      "An aid that supports learners",
      "Not a learning method but a support"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short encyclopedia-style entry (80 to 150 words) defining a term from history, science or administration: give its class, say what it is not, and explain where the word comes from.",
   "sub": "A good entry classes the term with adalah or merupakan and a yang-clause, contrasts it with bukanlah … tetapi lebih merupakan, and gives an etymology with berasal dari … yang berarti, in formal register throughout.",
   "use": [
    "merupakan",
    "berasal dari",
    "berarti"
   ],
   "model": [
    "Peradaban merupakan sebuah kebudayaan yang dijalankan bersama oleh sekelompok besar orang yang hidup dan bekerja bersama sebagai masyarakat. Istilah ini biasanya digunakan untuk masyarakat yang memiliki kota, pemerintahan, dan pembagian kerja. Kata peradaban dibentuk dari kata adab, yang berasal dari bahasa Arab dan berarti kesopanan atau tata krama. Dalam bahasa Inggris, istilah yang sepadan adalah civilization. Kata tersebut berasal dari kata Latin civilis, yang berarti sipil. Kata civilis berkaitan dengan civis, yang artinya warga negara, dan civitas, yang artinya kota atau negara kota. Meskipun kedua istilah itu memiliki asal kata yang berbeda, keduanya mengacu pada kehidupan bersama yang teratur. Peradaban bukanlah sebuah kota, tetapi lebih merupakan sebuah masyarakat. Dengan demikian, sebuah kota dapat hancur, sedangkan peradabannya masih bertahan di tempat lain.",
    "It classes the term with merupakan and a yang-clause, gives the origin of the Indonesian word and of its English equivalent separately, and closes with a bukanlah … tetapi lebih merupakan contrast."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Coba bayangkan: rhetoric and public speaking",
  "goal": "Recognise and use the devices of Indonesian speeches: antithesis with bukan, parallel reasons, invitations to the audience, rallying -lah imperatives, metaphor with adalah and closing wishes with semoga.",
  "can": [
   "Build antithesis with X, bukan Y and parallel reasons with bukan karena … karena",
   "Address an audience with Coba bayangkan, jika Anda mau and rally it with -lah imperatives",
   "Close a speech with Terima kasih and a wish with semoga"
  ],
  "words": [
   [
    "bayangkan",
    "imagine",
    "v"
   ],
   [
    "bersatulah",
    "unite!",
    "v"
   ],
   [
    "semoga",
    "may (in wishes)",
    "particle"
   ],
   [
    "memberkati",
    "to bless",
    "v"
   ],
   [
    "suar",
    "beacon",
    "n"
   ],
   [
    "munculnya",
    "the advent, the appearance",
    "n"
   ],
   [
    "penjelajah",
    "explorer",
    "n"
   ],
   [
    "benci",
    "to hate",
    "v"
   ],
   [
    "penjara",
    "jail, prison",
    "n"
   ],
   [
    "menyerah",
    "to give up",
    "v"
   ],
   [
    "segalanya",
    "everything",
    "n"
   ],
   [
    "kewajiban",
    "duty",
    "n"
   ],
   [
    "raja",
    "king",
    "n"
   ],
   [
    "pembeli",
    "customer, buyer",
    "n"
   ]
  ],
  "grammar": {
   "title": "Rhetoric: antithesis, parallelism and address",
   "summary": "Natal kali ini saya ingin keberadaanmu, bukan hadiahmu means This Christmas I want your presence, not your presents.",
   "body": [
    "Antithesis sets two nouns against each other with **X, bukan Y**: **Natal kali ini saya ingin keberadaanmu, bukan hadiahmu.** The English pun presence and presents cannot survive translation; the Indonesian line builds its effect instead from two possessed nouns with the same ending -mu, one accepted and one rejected by **bukan**.",
    "Parallelism repeats a frame and changes one slot. **Christopher Columbus menjadi seorang penjelajah bukan karena dia cinta pada lautan. Dia menjadi seorang penjelajah karena dia benci pada penjara Spanyol.** The clause menjadi seorang penjelajah is said twice; only the reason changes, first denied with **bukan karena**, then asserted with **karena**, and cinta pada is answered by benci pada.",
    "Speakers draw listeners into a scene with **Coba bayangkan, jika Anda mau, …** \"Imagine, if you will\", followed by a concrete picture: **… seorang warga Manchester, Boston, Jamaika, dan Sidney duduk bersama di sebuah meja …** The polite **Anda** keeps the address formal.",
    "Rallying lines use a verb with **-lah**: **Bersatulah!** \"Unite!\" and **di atas segalanya, bersabarlah.** \"Above all, be patient.\" Slogans often drop the verb entirely, **kewajiban di atas segalanya** \"duty above all\", or make a metaphor with **adalah**: **Pembeli adalah raja.** and **Munculnya euro adalah suar bagi milenium baru.**",
    "Resolve is stated with **Meskipun demikian, saya tidak akan menyerah.** \"Nevertheless, I shan't give up.\" A formal closing thanks the audience and adds a wish with **semoga** \"may\": **Terima kasih. Tuhan memberkati Anda. Dan semoga Tuhan memberkati Amerika Serikat.**"
   ],
   "ex": [
    [
     "Natal kali ini saya ingin keberadaanmu, bukan hadiahmu",
     "This Christmas I want your presence, not your presents."
    ],
    [
     "Christopher Columbus menjadi seorang penjelajah bukan karena dia cinta pada lautan. Dia menjadi seorang penjelajah karena dia benci pada penjara Spanyol.",
     "Christopher Columbus wasn't an explorer because he loved the sea. He was an explorer because he hated Spanish jails."
    ],
    [
     "Bersatulah!",
     "Unite!"
    ],
    [
     "Munculnya euro adalah suar bagi milenium baru.",
     "The advent of the euro is the beacon for the new millennium."
    ],
    [
     "Meskipun demikian, saya tidak akan menyerah.",
     "Nevertheless, I shan't give up."
    ],
    [
     "Terima kasih. Tuhan memberkati Anda. Dan semoga Tuhan memberkati Amerika Serikat.",
     "Thank you. God bless you. And may God bless the United States of America."
    ]
   ],
   "drills": [
    [
     "Say in Indonesian, as a rallying cry: Unite!",
     [
      "Bersatulah!"
     ]
    ],
    [
     "Say in Indonesian, with -lah: Above all, be patient.",
     [
      "Di atas segalanya, bersabarlah.",
      "di atas segalanya, bersabarlah."
     ]
    ],
    [
     "Say in Indonesian: Nevertheless, I shan't give up.",
     [
      "Meskipun demikian, saya tidak akan menyerah."
     ]
    ],
    [
     "Say in Indonesian, as an antithesis with bukan: This Christmas I want your presence, not your presents.",
     [
      "Natal kali ini saya ingin keberadaanmu, bukan hadiahmu"
     ]
    ],
    [
     "Say in Indonesian, as a metaphor with adalah: The customer is king.",
     [
      "Pembeli adalah raja."
     ]
    ],
    [
     "Close a speech in Indonesian with a wish using semoga: And may God bless the United States of America.",
     [
      "Dan semoga Tuhan memberkati Amerika Serikat."
     ]
    ]
   ],
   "mistake": [
    "Christopher Columbus menjadi seorang penjelajah tidak karena dia cinta pada lautan.",
    "Christopher Columbus menjadi seorang penjelajah bukan karena dia cinta pada lautan.",
    "A reason is denied with bukan karena, as in the attested sentence; bukan, not tidak, negates the reason phrase so that a contrasting karena can follow."
   ]
  },
  "dialogue": {
   "title": "Rehearsing a speech",
   "lines": [
    [
     "B",
     "Bagaimana Anda akan memulai?",
     "How will you begin?"
    ],
    [
     "A",
     "Coba bayangkan, jika Anda mau, seorang warga Manchester, Boston, Jamaika, dan Sidney duduk bersama di sebuah meja untuk makan malam di sebuah restoran di Toronto.",
     "Imagine, if you will, a Mancunian, Bostonian, Jamaican and Sydneysider sitting around a table having dinner at a restaurant in Toronto."
    ],
    [
     "B",
     "Lalu?",
     "And then?"
    ],
    [
     "A",
     "Christopher Columbus menjadi seorang penjelajah bukan karena dia cinta pada lautan. Dia menjadi seorang penjelajah karena dia benci pada penjara Spanyol.",
     "Christopher Columbus wasn't an explorer because he loved the sea. He was an explorer because he hated Spanish jails."
    ],
    [
     "B",
     "Dan kalau mereka tidak setuju?",
     "And if they don't agree?"
    ],
    [
     "A",
     "Meskipun demikian, saya tidak akan menyerah.",
     "Nevertheless, I shan't give up."
    ],
    [
     "B",
     "Dan pada akhirnya?",
     "And at the end?"
    ],
    [
     "A",
     "Terima kasih. Tuhan memberkati Anda.",
     "Thank you. God bless you."
    ]
   ],
   "qs": [
    {
     "q": "How does A open the speech?",
     "a": [
      "By asking the audience to imagine a scene",
      "With coba bayangkan"
     ]
    },
    {
     "q": "What will A say if the audience disagrees?",
     "a": [
      "Nevertheless, I shan't give up",
      "That they will not give up"
     ]
    }
   ]
  }
 }
]);
