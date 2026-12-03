import { advBlock } from './_adv.js';

// Sundanese B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SU_2 = advBlock('su', 32, [
 {
  "level": "A1",
  "title": "Saying no: teu, lain and teu aya",
  "goal": "Deny an action with teu, deny an identity with lain, and say that nothing exists with teu aya.",
  "can": [
   "Say Aing teu ngajual éta (I don’t sell them) with teu before the verb",
   "Say Éta lain masalah aing (That’s not my problem) with lain before the noun",
   "Say Teu aya wanci cangkaruk (There was no time to lose) with teu aya"
  ],
  "words": [
   [
    "lain",
    "not (before a noun)",
    "particle"
   ],
   [
    "panyaah",
    "lover (as in dog lover)",
    "n"
   ],
   [
    "anjing",
    "dog",
    "n"
   ],
   [
    "ucing",
    "cat",
    "n"
   ],
   [
    "ngajual",
    "sell",
    "v"
   ],
   [
    "pituduh",
    "clue",
    "n"
   ],
   [
    "wanci",
    "time",
    "n"
   ],
   [
    "pulisi",
    "police",
    "n"
   ],
   [
    "ngagero",
    "call",
    "v"
   ],
   [
    "diri",
    "self",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying no: teu, lain and teu aya",
   "summary": "Sundanese denies with a negative word placed before what it denies: Aing teu ngajual éta means “I don’t sell them”, and Éta lain masalah aing means “That’s not my problem”.",
   "body": [
    "Use **teu** before a verb. **Aing teu ngajual éta** (I don’t sell them) puts teu directly in front of ngajual, and **Aing teu boga pituduh ngeunaan naon nu kudu dilakukeun** (I had no clue what to do) puts it before boga. This matches the documented pattern for the language: the negative word comes before the verb.",
    "Use **lain** when you deny what something or someone is. **Aing lain panyaah anjing** (I’m not a dog lover) and **Éta lain masalah aing** (That’s not my problem) deny a noun phrase, and **Mennad lain diri inya** (Mennad was not himself) denies an identity. There is no verb “to be” in these sentences: lain stands where the affirmative statement would have its noun.",
    "Use **teu aya** to say that there is none of something: **Teu aya ucing resep ka cai** (No cat likes water) and **Teu aya wanci cangkaruk** (There was no time to lose). The word aya means “to exist, there is”, so teu aya is “there is not”. For a negative order use **mulah**, as in **Mulah ngagero polisi** (Do not call the police).",
    "These sentences are informal, everyday Sundanese taken from the corpus; their wording awaits native-speaker review."
   ],
   "ex": [
    [
     "Teu aya ucing resep ka cai.",
     "No cat likes water."
    ],
    [
     "Aing lain panyaah anjing.",
     "I'm not a dog lover."
    ],
    [
     "Éta lain masalah aing",
     "That's not my problem."
    ],
    [
     "Aing teu boga pituduh ngeunaan naon nu kudu dilakukeun.",
     "I had no clue what to do."
    ],
    [
     "Teu aya wanci cangkaruk.",
     "There was no time to lose."
    ],
    [
     "Aing teu ngajual éta",
     "I don't sell them."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: I’m not a dog lover.",
     [
      "Aing lain panyaah anjing.",
      "Aing lain panyaah anjing"
     ]
    ],
    [
     "Say in Sundanese: That’s not my problem.",
     [
      "Éta lain masalah aing",
      "Éta lain masalah aing"
     ]
    ],
    [
     "Say in Sundanese: No cat likes water.",
     [
      "Teu aya ucing resep ka cai.",
      "Teu aya ucing resep ka cai"
     ]
    ],
    [
     "Say in Sundanese: There was no time to lose.",
     [
      "Teu aya wanci cangkaruk.",
      "Teu aya wanci cangkaruk"
     ]
    ],
    [
     "Say in Sundanese: I don’t sell them.",
     [
      "Aing teu ngajual éta",
      "Aing teu ngajual éta"
     ]
    ],
    [
     "Say in Sundanese: Mennad was not himself.",
     [
      "Mennad lain diri inya.",
      "Mennad lain diri inya"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aya naon?",
   "lines": [
    [
     "A",
     "Aya naon?",
     "What happened?"
    ],
    [
     "B",
     "Teu aya wanci cangkaruk.",
     "There was no time to lose."
    ],
    [
     "A",
     "Gero pulisi!",
     "Call the police!"
    ],
    [
     "B",
     "Mulah ngagero polisi.",
     "Do not call the police."
    ],
    [
     "A",
     "Siya boga idé alus teu?",
     "Do you have any bright ideas?"
    ],
    [
     "B",
     "Aing teu boga pituduh ngeunaan naon nu kudu dilakukeun.",
     "I had no clue what to do."
    ],
    [
     "A",
     "Inya boga sagalana?",
     "Does he have everything?"
    ],
    [
     "B",
     "Henteu.",
     "No."
    ]
   ],
   "qs": [
    {
     "q": "What does B say there was none of?",
     "a": [
      "time",
      "time to lose"
     ]
    },
    {
     "q": "What does B not have?",
     "a": [
      "a clue",
      "any clue",
      "no clue"
     ]
    },
    {
     "q": "Does he have everything?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in which you deny things. Say one thing you are not, say that something is not your problem, say that you have no clue what to do, and say that there is no time to lose. Use lain before the noun you deny, teu before the verb, and teu aya for “there is none”. Keep each sentence short and copy the word order of the examples in the lesson, so the negative word always comes before what it denies.",
   "sub": "A good answer has lain with a noun, teu before a verb, and teu aya for something that does not exist, in four or five sentences.",
   "use": [
    "lain",
    "panyaah"
   ],
   "model": [
    "Aing lain panyaah anjing. Éta lain masalah aing. Aing teu boga pituduh ngeunaan naon nu kudu dilakukeun. Teu aya wanci cangkaruk.",
    "Model: lain denies the two noun statements, teu denies the verb boga, and teu aya closes the answer."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Register: aing, manéh, inya versus abdi, anjeun, anjeunna",
  "goal": "Choose between everyday and polite pronouns for I, you, he or she, and they, and recognise each pair in sentences.",
  "can": [
   "Say Manéh kudu paham itu (informal you) and Anjeun jalma nu pang pentingna di hirup abdi (polite you)",
   "Say Inya téh kasohor (informal he or she) and Anjeunna pupus di Osaka (polite he or she)",
   "Say Maranéhna geus siap (informal they) and aranjeunna teu disangka (polite they)"
  ],
  "words": [
   [
    "abdi",
    "I, me (polite)",
    "pron"
   ],
   [
    "kuring",
    "I, me (polite)",
    "pron"
   ],
   [
    "aing",
    "I, me (rough, informal)",
    "pron"
   ],
   [
    "manéh",
    "you (informal)",
    "pron"
   ],
   [
    "anjeun",
    "you (polite)",
    "pron"
   ],
   [
    "inya",
    "he, she (informal)",
    "pron"
   ],
   [
    "anjeunna",
    "he, she (polite)",
    "pron"
   ],
   [
    "maranéhna",
    "they (informal)",
    "pron"
   ],
   [
    "aranjeunna",
    "they (polite)",
    "pron"
   ],
   [
    "paham",
    "understand, bear in mind",
    "v"
   ],
   [
    "pentingna",
    "importance, most important",
    "adj"
   ],
   [
    "kasohor",
    "famous",
    "adj"
   ],
   [
    "pupus",
    "die",
    "v"
   ],
   [
    "hanjelu",
    "disappointed",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal versus polite pronouns",
   "summary": "Each person has an everyday pronoun and a polite one: Manéh kudu paham itu (You should bear that in mind) is informal, and Anjeun jalma nu pang pentingna di hirup abdi (You are the most important person in my life) is polite.",
   "body": [
    "Sundanese pronouns come in pairs. For “you” the informal pronoun is **manéh**: **Manéh kudu paham itu.** (You should bear that in mind.) and **Aing hanjelu ka manéh** (I’m disappointed with you). The polite pronoun is **anjeun**: **Anjeun jalma nu pang pentingna di hirup abdi.** (You are the most important person in my life.)",
    "For “he” or “she” the informal pronoun is **inya**: **Inya téh kasohor ku sakuriling dunya** (He’s famous all over the world.) and **Inya téh budak leutik** (She’s a child). The polite pronoun is **anjeunna**: **Anjeunna pupus di Osaka dinten Salasa.** (He died in Osaka on Tuesday.) Neither pronoun marks gender, as the documented features say.",
    "For “they” the informal pronoun is **maranéhna**: **Maranéhna geus siap.** (They were ready for that.) The polite pronoun is **aranjeunna**: **Tapi, aranjeunna teu disangka nyebabkeun karusakan kana angkutan éta.** (However, they are not thought to have caused any damage to the shuttle.)",
    "For “I”, **aing** is the informal pronoun that appears in the everyday sentences above, and the dictionary labels it as rough. The polite pronouns **abdi** and **kuring** appear in **Abdi teu daék Tom mikiran abdi teu resep ka inya** (I don’t want Tom thinking I don’t like him) and **Tom geus jiga dulur kuring** (Tom is like my brother).",
    "Match the register: the informal set is for friends and people your own age, the polite set for elders and strangers, as in the A1 lesson on loma and lemes. The corpus mixes the sets inside one sentence, as in the Abdi … inya example, and the sentences are awaiting native-speaker review, so use the pairs above as a guide to the forms rather than as a full rulebook."
   ],
   "ex": [
    [
     "Manéh kudu paham itu.",
     "You should bear that in mind."
    ],
    [
     "Anjeun jalma nu pang pentingna di hirup abdi.",
     "You are the most important person in my life."
    ],
    [
     "Inya téh kasohor ku sakuriling dunya",
     "He's famous all over the world."
    ],
    [
     "Anjeunna pupus di Osaka dinten Salasa.",
     "He died in Osaka on Tuesday."
    ],
    [
     "Maranéhna geus siap.",
     "They were ready for that."
    ],
    [
     "Tapi, aranjeunna teu disangka nyebabkeun karusakan kana angkutan éta.",
     "However, they are not thought to have caused any damage to the shuttle."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese, with the informal “you”: You should bear that in mind.",
     [
      "Manéh kudu paham itu.",
      "Manéh kudu paham itu"
     ]
    ],
    [
     "Say in Sundanese, with the polite “you”: You are the most important person in my life.",
     [
      "Anjeun jalma nu pang pentingna di hirup abdi.",
      "Anjeun jalma nu pang pentingna di hirup abdi"
     ]
    ],
    [
     "Say in Sundanese, with the informal “he”: He’s famous all over the world.",
     [
      "Inya téh kasohor ku sakuriling dunya",
      "Inya téh kasohor ku sakuriling dunya"
     ]
    ],
    [
     "Say in Sundanese, with the polite “he”: He died in Osaka on Tuesday.",
     [
      "Anjeunna pupus di Osaka dinten Salasa.",
      "Anjeunna pupus di Osaka dinten Salasa"
     ]
    ],
    [
     "Say in Sundanese, with the informal “they”: They were ready for that.",
     [
      "Maranéhna geus siap.",
      "Maranéhna geus siap"
     ]
    ],
    [
     "Say in Sundanese, with the polite “they”: However, they are not thought to have caused any damage to the shuttle.",
     [
      "Tapi, aranjeunna teu disangka nyebabkeun karusakan kana angkutan éta.",
      "Tapi, aranjeunna teu disangka nyebabkeun karusakan kana angkutan éta"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pronomina everyday",
   "lines": [
    [
     "A",
     "Deuleu! Inya datang!",
     "Look! She's coming!"
    ],
    [
     "B",
     "Inya téh kasohor ku sakuriling dunya",
     "He's famous all over the world."
    ],
    [
     "A",
     "Keur naon maranéhna didinya?",
     "What are they doing there?"
    ],
    [
     "B",
     "Maranéhna geus siap.",
     "They were ready for that."
    ],
    [
     "A",
     "Manéh kudu paham itu.",
     "You should bear that in mind."
    ],
    [
     "B",
     "Aing hanjelu ka manéh",
     "I'm disappointed with you."
    ]
   ],
   "qs": [
    {
     "q": "Who is famous all over the world?",
     "a": [
      "he",
      "she",
      "the person who is coming"
     ]
    },
    {
     "q": "What does B say about them?",
     "a": [
      "they are ready",
      "they were ready"
     ]
    },
    {
     "q": "Which pronoun means “you” in A’s last line?",
     "a": [
      "manéh"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences about other people, using the everyday pronouns for one person and the polite pronouns for another. Say that one person is famous, that another person died, and that some people were ready. Keep each pronoun with the sentences shown in the lesson, so that inya and maranéhna stay informal and anjeunna stays polite. Do not mix the pairs inside a single sentence.",
   "sub": "A good answer uses inya, anjeunna and maranéhna in matching style, in three or four sentences.",
   "use": [
    "anjeunna",
    "maranéhna",
    "kasohor"
   ],
   "model": [
    "Inya téh kasohor ku sakuriling dunya. Anjeunna pupus di Osaka dinten Salasa. Maranéhna geus siap.",
    "Model: inya and maranéhna are the informal pronouns, anjeunna the polite one."
   ]
  },
  "situations": [
   {
    "prompt": "You talk to a friend of your own age and tell him that he should bear that in mind.",
    "criteria": [
     "Uses the informal manéh",
     "Does not use anjeun",
     "Says he should bear it in mind"
    ],
    "model": [
     "Manéh kudu paham itu.",
     "You should bear that in mind."
    ],
    "evidence": [
     "Manéh kudu paham itu.",
     "You should bear that in mind."
    ]
   },
   {
    "prompt": "You speak respectfully about an elderly man who died, saying he died in Osaka on Tuesday.",
    "criteria": [
     "Uses the polite anjeunna",
     "Does not use inya",
     "Says he died in Osaka on Tuesday"
    ],
    "model": [
     "Anjeunna pupus di Osaka dinten Salasa.",
     "He died in Osaka on Tuesday."
    ],
    "evidence": [
     "Anjeunna pupus di Osaka dinten Salasa.",
     "He died in Osaka on Tuesday."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: everyday and polite function words",
  "goal": "Recognise the everyday and polite words for can, with and not, and use each pair in matching style.",
  "can": [
   "Say Manéh bisa mikirkeun engké (everyday can) and Jalur cai Inlandia tiasa janten tema (polite can)",
   "Say Tom jeung Mary (everyday with, and) and Tom sareng Mary (polite with, and)",
   "Say Inya teu boga cekap pangalaman (everyday not) and Anjeunna henteu netepkeun angka (polite not)"
  ],
  "words": [
   [
    "tiasa",
    "can, be able (polite)",
    "v"
   ],
   [
    "bisa",
    "can (everyday)",
    "v"
   ],
   [
    "sareng",
    "with, and (polite)",
    "prep"
   ],
   [
    "jeung",
    "with, and (everyday)",
    "conj"
   ],
   [
    "engké",
    "later",
    "adv"
   ],
   [
    "mikirkeun",
    "think about, figure out",
    "v"
   ],
   [
    "bobogohan",
    "date, be sweethearts",
    "v"
   ],
   [
    "kawin",
    "marry",
    "v"
   ],
   [
    "heubeul",
    "old; how long",
    "adj"
   ],
   [
    "cekap",
    "enough",
    "adj"
   ],
   [
    "netepkeun",
    "set, fix",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: bisa and tiasa, jeung and sareng, teu and henteu",
   "summary": "Three common words change with register: bisa or tiasa for “can”, jeung or sareng for “with, and”, and teu or henteu for “not”.",
   "body": [
    "“Can” is **bisa** in everyday speech and **tiasa** in polite or written style: **Manéh bisa mikirkeun engké.** (You can figure it out later.) against **Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan.** (Inland waterways can be a good theme to base a holiday around.)",
    "“With” and “and” between two names is **jeung** in everyday speech and **sareng** in polite style. Compare **Tom jeung Mary nyaho teu siya teu resep ka inya?** (Do Tom and Mary know you don’t like them?) with **Sabaraha heubeul Tom sareng Mary bobogohan saméméh maranéhna kawin?** (How long did Tom and Mary date before they got married?)",
    "“Not” before a verb is **teu** in everyday speech, as in **Inya teu boga cekap pangalaman.** (He doesn’t have enough experience.) The longer form **henteu** appears in polite writing: **Anjeunna henteu netepkeun angka pikeun pemotongan éta, nyarios bahwa éta bade didamel dumasar tina hasil ekonomi Tiongkok.** On its own, henteu also means “or not”, as in **Itu teu aya bédana lamun manéh datang atawa henteu.** (It makes no difference whether you come or not.)",
    "Keep the choices together. The polite sentences above also use anjeunna and the written style of news, while the everyday ones use manéh, inya and maranéhna. The corpus does not always keep the sets apart: one sentence has both sareng and jeung, and another has both tiasa and a polite pronoun beside the everyday maneh, so native-speaker review is still needed for finer rules."
   ],
   "ex": [
    [
     "Manéh bisa mikirkeun engké.",
     "You can figure it out later."
    ],
    [
     "Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan.",
     "Inland waterways can be a good theme to base a holiday around."
    ],
    [
     "Tom jeung Mary nyaho teu siya teu resep ka inya?",
     "Do Tom and Mary know you don't like them?"
    ],
    [
     "Sabaraha heubeul Tom sareng Mary bobogohan saméméh maranéhna kawin?",
     "How long did Tom and Mary date before they got married?"
    ],
    [
     "Inya teu boga cekap pangalaman.",
     "He doesn't have enough experience."
    ],
    [
     "Anjeunna henteu netepkeun angka pikeun pemotongan éta, nyarios bahwa éta bade didamel dumasar tina hasil ekonomi Tiongkok.",
     "He did not set a figure for the cuts, saying they will be made based on China's economic output."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese, with the everyday “can”: You can figure it out later.",
     [
      "Manéh bisa mikirkeun engké.",
      "Manéh bisa mikirkeun engké"
     ]
    ],
    [
     "Say in Sundanese, with the polite “can”: Inland waterways can be a good theme to base a holiday around.",
     [
      "Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan.",
      "Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan"
     ]
    ],
    [
     "Say in Sundanese, with the everyday “and”: Do Tom and Mary know you don’t like them?",
     [
      "Tom jeung Mary nyaho teu siya teu resep ka inya?",
      "Tom jeung Mary nyaho teu siya teu resep ka inya"
     ]
    ],
    [
     "Say in Sundanese, with the polite “and”: How long did Tom and Mary date before they got married?",
     [
      "Sabaraha heubeul Tom sareng Mary bobogohan saméméh maranéhna kawin?",
      "Sabaraha heubeul Tom sareng Mary bobogohan saméméh maranéhna kawin"
     ]
    ],
    [
     "Say in Sundanese, with the everyday “not”: He doesn’t have enough experience.",
     [
      "Inya teu boga cekap pangalaman.",
      "Inya teu boga cekap pangalaman"
     ]
    ],
    [
     "Say in Sundanese, with the polite “not”: He did not set a figure for the cuts, saying they will be made based on China’s economic output.",
     [
      "Anjeunna henteu netepkeun angka pikeun pemotongan éta, nyarios bahwa éta bade didamel dumasar tina hasil ekonomi Tiongkok.",
      "Anjeunna henteu netepkeun angka pikeun pemotongan éta, nyarios bahwa éta bade didamel dumasar tina hasil ekonomi Tiongkok"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Everyday and polite",
   "lines": [
    [
     "A",
     "Sabaraha heubeul Tom sareng Mary bobogohan saméméh maranéhna kawin?",
     "How long did Tom and Mary date before they got married?"
    ],
    [
     "B",
     "Tom jeung Mary nyaho teu siya teu resep ka inya?",
     "Do Tom and Mary know you don't like them?"
    ],
    [
     "A",
     "Inya teu boga cekap pangalaman.",
     "He doesn't have enough experience."
    ],
    [
     "B",
     "Manéh bisa mikirkeun engké.",
     "You can figure it out later."
    ],
    [
     "A",
     "Anjeunna henteu netepkeun angka pikeun pemotongan éta, nyarios bahwa éta bade didamel dumasar tina hasil ekonomi Tiongkok.",
     "He did not set a figure for the cuts, saying they will be made based on China's economic output."
    ],
    [
     "B",
     "Itu teu aya bédana lamun manéh datang atawa henteu.",
     "It makes no difference whether you come or not."
    ]
   ],
   "qs": [
    {
     "q": "Which two people does A ask about?",
     "a": [
      "tom and mary",
      "tom and mary dating"
     ]
    },
    {
     "q": "Which word for can does B use?",
     "a": [
      "bisa"
     ]
    }
   ]
  },
  "text": {
   "title": "Polite written style in news and travel",
   "kind": "Article",
   "paras": [
    [
     "Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan. Témbok sareng hateup guha és téh tiasa runtuh jeung retakan tiasa ditutup.",
     "Inland waterways can be a good theme to base a holiday around. The walls and roofs of ice caves can collapse and cracks can get closed."
    ],
    [
     "Ngunjungan ka situs éta tiasa dibarengkeun kalayan merenah sareng numpak parahu ka situ. Anjeunna henteu netepkeun angka pikeun pemotongan éta, nyarios bahwa éta bade didamel dumasar tina hasil ekonomi Tiongkok.",
     "A visit to the site can be conveniently combined with a boat trip to the lake. He did not set a figure for the cuts, saying they will be made based on China's economic output."
    ],
    [
     "Kulawargi sareng murangkalih alit panginten peryogi langkung seueur persiapan, tapi sadinten di luar bumi tiasa gampang dilakukeun komo sareng orok sareng murangkalih.",
     "Families with small children may need more preparations, but a day outdoors is easily possible even with babies and pre-school children."
    ]
   ],
   "qs": [
    {
     "q": "What can be a good theme for a holiday?",
     "a": [
      "inland waterways"
     ]
    },
    {
     "q": "Which word for “can” does the article use?",
     "a": [
      "tiasa"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences that use the polite words for can and not and the everyday words for can and not side by side. Say that inland waterways can be a good holiday theme, that someone did not set a figure, that someone does not have enough experience, and that you can think about it later. Keep each sentence close to the lesson examples, and do not mix the everyday and polite word of one pair within one sentence.",
   "sub": "A good answer uses tiasa, henteu and cekap in matching style, in three or four sentences.",
   "use": [
    "tiasa",
    "cekap"
   ],
   "model": [
    "Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan. Anjeunna henteu netepkeun angka pikeun pemotongan éta, nyarios bahwa éta bade didamel dumasar tina hasil ekonomi Tiongkok. Inya teu boga cekap pangalaman.",
    "Model: tiasa and henteu are the polite forms, teu in the last sentence is the everyday form."
   ]
  },
  "situations": [
   {
    "prompt": "You are with a friend and tell him he can figure it out later, in everyday speech.",
    "criteria": [
     "Uses bisa for can",
     "Does not use tiasa",
     "Says he can figure it out later"
    ],
    "model": [
     "Manéh bisa mikirkeun engké.",
     "You can figure it out later."
    ],
    "evidence": [
     "Manéh bisa mikirkeun engké.",
     "You can figure it out later."
    ]
   },
   {
    "prompt": "You are writing polite travel copy and say that inland waterways can be a good theme for a holiday.",
    "criteria": [
     "Uses tiasa for can",
     "Does not use bisa",
     "Mentions inland waterways and holiday"
    ],
    "model": [
     "Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan.",
     "Inland waterways can be a good theme to base a holiday around."
    ],
    "evidence": [
     "Jalur cai Inlandia tiasa janten tema anu sae kanggo liburan.",
     "Inland waterways can be a good theme to base a holiday around."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Attribution in news: nyatakeun, nyebutkeun, nyarios yén",
  "goal": "Attribute statements to officials and organisations with nyatakeun, nyebatkeun, nyebutkeun and nyarios.",
  "can": [
   "Open a report with a source and nyatakeun: Kantor gubernur nyatakeun …",
   "Attribute a statement with nyebatkeun yén or nyebutkeun yén",
   "Report a speaker’s words with nyarios yén or nyarios lamun"
  ],
  "words": [
   [
    "nyatakeun",
    "state, say",
    "v"
   ],
   [
    "nyebatkeun",
    "say, state",
    "v"
   ],
   [
    "nyebutkeun",
    "say, state",
    "v"
   ],
   [
    "gubernur",
    "governor",
    "n"
   ],
   [
    "aparat",
    "officials, officers",
    "n"
   ],
   [
    "cidera",
    "injured",
    "adj"
   ],
   [
    "ancaman",
    "threat",
    "n"
   ],
   [
    "daratan",
    "land, mainland",
    "n"
   ],
   [
    "pajabat",
    "official",
    "n"
   ],
   [
    "ngabolaykeun",
    "cancel",
    "v"
   ],
   [
    "puteran",
    "round (of an election)",
    "n"
   ],
   [
    "perusahaan",
    "company",
    "n"
   ]
  ],
  "grammar": {
   "title": "Attribution: nyatakeun, nyebatkeun, nyebutkeun, nyarios",
   "summary": "News Sundanese puts the source first and then a saying verb: Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi (The governor’s office said nineteen of the injured were police officers).",
   "body": [
    "Put the source first and the verb straight after it: **Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi.** (The governor’s office said nineteen of the injured were police officers.) Here **nyatakeun** introduces the statement directly.",
    "After **nyebatkeun** or **nyebutkeun** the reported clause is joined with **yén** (that): **National Hurricane Center (NHC) nyebatkeun yén ayeuna mah Jerry téh geus lain ancaman deui pikeun daratan.** and **Lodin ogé nyebutkeun yén para pajabat mutuskeun kanggo ngabolaykeun puteran kadua …** Here ogé (also) shows that the source is adding a second statement.",
    "**Nyarios** takes either **yén** or **lamun**: **Sateuacanna, CEO Ring, Jamie Siminoff, nyarios yén perusahaanna dimimitian nalika bel pantona téh teu tiasa kadangu ti tokona dina garasina.** and **Angkatan Laut AS oge nyarios lamun aranjeunna oge nuju mariksaan kajadian eta.** The B1 lesson taught reporting in everyday speech; these verbs are the written, attributive forms.",
    "Name the source before every claim, as these news sentences do, and keep the reported clause as the source phrased it. The wording is taken from the corpus and awaits native-speaker review."
   ],
   "ex": [
    [
     "Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "National Hurricane Center (NHC) nyebatkeun yén ayeuna mah Jerry téh geus lain ancaman deui pikeun daratan.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "Lodin ogé nyebutkeun yén para pajabat mutuskeun kanggo ngabolaykeun puteran kadua sangkan nyalametkeun urang Afghanistan tina resiko waragad sarta kaamanan pamilihan lianna.",
     "Lodin also said officials decided to cancel the runoff in order to save Afghans the expense and security risk of another election."
    ],
    [
     "Sateuacanna, CEO Ring, Jamie Siminoff, nyarios yén perusahaanna dimimitian nalika bel pantona téh teu tiasa kadangu ti tokona dina garasina.",
     "Previously, Ring's CEO, Jamie Siminoff, remarked the company started when his doorbell wasn't audible from his shop in his garage."
    ],
    [
     "Angkatan Laut AS oge nyarios lamun aranjeunna oge nuju mariksaan kajadian eta.",
     "The US Navy also said they were investigating the incident."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: The governor’s office said nineteen of the injured were police officers.",
     [
      "Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi.",
      "Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi"
     ]
    ],
    [
     "Say in Sundanese: The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land.",
     [
      "National Hurricane Center (NHC) nyebatkeun yén ayeuna mah Jerry téh geus lain ancaman deui pikeun daratan.",
      "National Hurricane Center (NHC) nyebatkeun yén ayeuna mah Jerry téh geus lain ancaman deui pikeun daratan"
     ]
    ],
    [
     "Say in Sundanese: Lodin also said officials decided to cancel the runoff in order to save Afghans the expense and security risk of another election.",
     [
      "Lodin ogé nyebutkeun yén para pajabat mutuskeun kanggo ngabolaykeun puteran kadua sangkan nyalametkeun urang Afghanistan tina resiko waragad sarta kaamanan pamilihan lianna.",
      "Lodin ogé nyebutkeun yén para pajabat mutuskeun kanggo ngabolaykeun puteran kadua sangkan nyalametkeun urang Afghanistan tina resiko waragad sarta kaamanan pamilihan lianna"
     ]
    ],
    [
     "Say in Sundanese: The US Navy also said they were investigating the incident.",
     [
      "Angkatan Laut AS oge nyarios lamun aranjeunna oge nuju mariksaan kajadian eta.",
      "Angkatan Laut AS oge nyarios lamun aranjeunna oge nuju mariksaan kajadian eta"
     ]
    ],
    [
     "Say in Sundanese: Previously, Ring’s CEO, Jamie Siminoff, remarked the company started when his doorbell wasn’t audible from his shop in his garage.",
     [
      "Sateuacanna, CEO Ring, Jamie Siminoff, nyarios yén perusahaanna dimimitian nalika bel pantona téh teu tiasa kadangu ti tokona dina garasina.",
      "Sateuacanna, CEO Ring, Jamie Siminoff, nyarios yén perusahaanna dimimitian nalika bel pantona téh teu tiasa kadangu ti tokona dina garasina"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aya naon?",
   "lines": [
    [
     "A",
     "Aya naon?",
     "What happened?"
    ],
    [
     "B",
     "Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "A",
     "Naon deui?",
     "What else?"
    ],
    [
     "B",
     "Angkatan Laut AS oge nyarios lamun aranjeunna oge nuju mariksaan kajadian eta.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "A",
     "Saha nu nyebatkeun yén Jerry téh lain ancaman?",
     "Who said that Jerry is not a threat?"
    ],
    [
     "B",
     "National Hurricane Center (NHC) nyebatkeun yén ayeuna mah Jerry téh geus lain ancaman deui pikeun daratan.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ]
   ],
   "qs": [
    {
     "q": "Who says the injured were police officers?",
     "a": [
      "the governor’s office"
     ]
    },
    {
     "q": "Who is investigating the incident?",
     "a": [
      "the us navy",
      "the navy"
     ]
    },
    {
     "q": "Who says Jerry is no longer a threat to land?",
     "a": [
      "the national hurricane center",
      "nhc"
     ]
    }
   ]
  },
  "text": {
   "title": "Kabar: who said what",
   "kind": "Article",
   "paras": [
    [
     "Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi. National Hurricane Center (NHC) nyebatkeun yén ayeuna mah Jerry téh geus lain ancaman deui pikeun daratan.",
     "The governor's office said nineteen of the injured were police officers. The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "Lodin ogé nyebutkeun yén para pajabat mutuskeun kanggo ngabolaykeun puteran kadua sangkan nyalametkeun urang Afghanistan tina resiko waragad sarta kaamanan pamilihan lianna. Angkatan Laut AS oge nyarios lamun aranjeunna oge nuju mariksaan kajadian eta.",
     "Lodin also said officials decided to cancel the runoff in order to save Afghans the expense and security risk of another election. The US Navy also said they were investigating the incident."
    ],
    [
     "Sateuacanna, CEO Ring, Jamie Siminoff, nyarios yén perusahaanna dimimitian nalika bel pantona téh teu tiasa kadangu ti tokona dina garasina.",
     "Previously, Ring's CEO, Jamie Siminoff, remarked the company started when his doorbell wasn't audible from his shop in his garage."
    ]
   ],
   "qs": [
    {
     "q": "Which verb introduces the governor’s office statement?",
     "a": [
      "nyatakeun"
     ]
    },
    {
     "q": "Who is quoted in the last paragraph?",
     "a": [
      "the ceo of ring",
      "jamie siminoff"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style report of three or four sentences in which you attribute each claim to a source. Name the source first, then use nyatakeun for a plain statement, nyebutkeun yén for an added statement with ogé, and nyarios lamun for something said about an investigation. Use only the structure shown in the lesson, keep each reported clause close to the model sentences, and name a different source for each claim so that the reader always knows who said what.",
   "sub": "A good answer names a source before each verb, and uses nyatakeun, nyebutkeun yén and nyarios lamun in three or four sentences.",
   "use": [
    "nyatakeun",
    "nyebutkeun"
   ],
   "model": [
    "Kantor gubernur nyatakeun salapan belas jalmi anu cidera téh nyaéta aparat pulisi. Lodin ogé nyebutkeun yén para pajabat mutuskeun kanggo ngabolaykeun puteran kadua sangkan nyalametkeun urang Afghanistan tina resiko waragad sarta kaamanan pamilihan lianna. Angkatan Laut AS oge nyarios lamun aranjeunna oge nuju mariksaan kajadian eta.",
    "Model: each sentence opens with a named source and a saying verb; ogé marks the second statement and yén or lamun joins the reported clause."
   ]
  }
 }
]);
