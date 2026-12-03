import { advBlock } from './_adv.js';

// Crimean Tatar B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CRH_2 = advBlock('crh', 27, [
 {
  "level": "A2",
  "title": "Informal and polite address: saña and sizge",
  "goal": "Address one person informally or politely with saña and sizge and the -ñ and -ñiz verb endings.",
  "can": [
   "Say 'to you' informally with saña and politely with sizge",
   "Ask Qızımnı kördiñmi? to a familiar person and Qızımnı kördiñizmi? politely"
  ],
  "words": [
   [
    "qaide",
    "rule",
    "n"
   ],
   [
    "añlatıp olamayım",
    "I can't explain",
    "phrase"
   ],
   [
    "olamayım",
    "I cannot",
    "v"
   ],
   [
    "saña",
    "to you (informal)",
    "pron"
   ],
   [
    "sizge",
    "to you (polite)",
    "pron"
   ],
   [
    "siziñ",
    "yours (polite)",
    "pron"
   ],
   [
    "kördiñizmi",
    "did you see (polite)",
    "v"
   ],
   [
    "qızımnı",
    "my daughter (object)",
    "n"
   ],
   [
    "Qarnıñ aşıqtımı",
    "are you hungry (informal)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Two ways to say 'you'",
   "summary": "Saña qaideni añlatıp olamayım is informal and Qaideni sizge añlatıp olamayım is polite; both mean I can't explain the rule to you.",
   "body": [
    "Crimean Tatar has an informal and a polite way to address one person. The attested pair for 'to you' is **saña** and **sizge**: **Saña qaideni añlatıp olamayım** and **Qaideni sizge añlatıp olamayım** both mean 'I can't explain the rule to you'.",
    "The word order is flexible. The attested variants **Qaideni saña añlatıp olamayım** and **Sizge qaideni añlatıp olamayım** keep the same meaning, so register is carried by saña versus sizge, not by position.",
    "The verb ending changes too. **Qızımnı kördiñmi?** is informal and **Qızımnı kördiñizmi?** is polite: both mean 'Did you see my daughter?', and the polite form adds **-iz** before the question particle.",
    "The informal ending -ñ also appears on a noun in **Qarnıñ aşıqtımı?** ('Are you hungry?'). The polite ending -sız, met in **Qayda caşaysız?**, goes with sizge and kördiñiz."
   ],
   "ex": [
    [
     "Saña qaideni añlatıp olamayım.",
     "I can't explain the rule to you (informal)."
    ],
    [
     "Qaideni sizge añlatıp olamayım.",
     "I can't explain the rule to you (polite)."
    ],
    [
     "Qızımnı kördiñmi?",
     "Did you see my daughter? (informal)"
    ],
    [
     "Qızımnı kördiñizmi?",
     "Did you see my daughter? (polite)"
    ],
    [
     "Qarnıñ aşıqtımı?",
     "Are you hungry? (informal)"
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar, politely: I can't explain the rule to you.",
     [
      "Qaideni sizge añlatıp olamayım.",
      "Sizge qaideni añlatıp olamayım."
     ]
    ],
    [
     "Say in Crimean Tatar, informally: I can't explain the rule to you.",
     [
      "Saña qaideni añlatıp olamayım.",
      "Qaideni saña añlatıp olamayım."
     ]
    ],
    [
     "Ask informally in Crimean Tatar: Did you see my daughter?",
     [
      "Qızımnı kördiñmi?"
     ]
    ],
    [
     "Ask politely in Crimean Tatar: Did you see my daughter?",
     [
      "Qızımnı kördiñizmi?"
     ]
    ],
    [
     "Ask informally in Crimean Tatar: Are you hungry?",
     [
      "Qarnıñ aşıqtımı?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Polite and informal",
   "lines": [
    [
     "A",
     "Qayda caşaysız?",
     "Where do you live? (polite)"
    ],
    [
     "B",
     "Men Qazahstanda doğdım.",
     "I was born in Kazakhstan."
    ],
    [
     "A",
     "Qızımnı kördiñizmi?",
     "Did you see my daughter? (polite)"
    ],
    [
     "B",
     "Men añlamayman.",
     "I don't understand."
    ],
    [
     "A",
     "Saña qaideni añlatıp olamayım.",
     "I can't explain the rule to you (informal)."
    ],
    [
     "B",
     "Qarnıñ aşıqtımı?",
     "Are you hungry? (informal)"
    ]
   ],
   "qs": [
    {
     "q": "Where was the second speaker born?",
     "a": [
      "Kazakhstan",
      "in Kazakhstan"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words with two short exchanges, one with a friend and one with a stranger. Show the difference between informal and polite address.",
   "sub": "One informal sentence with saña or -ñ, one polite sentence with sizge or -iz, and a question.",
   "use": [
    "sizge",
    "saña",
    "qaide"
   ],
   "model": [
    "Qarnıñ aşıqtımı? Qızımnı kördiñizmi? Qaideni sizge añlatıp olamayım. Saña qaideni añlatıp olamayım.",
    "Shows an informal question, a polite question and both ways of saying 'to you'."
   ]
  },
  "situations": [
   {
    "prompt": "You are talking to a close friend your own age and want to tell them you cannot explain the rule to them.",
    "criteria": [
     "Uses the informal form saña",
     "Says the speaker cannot explain the rule"
    ],
    "model": [
     "Saña qaideni añlatıp olamayım.",
     "I can't explain the rule to you (informal)."
    ],
    "evidence": [
     "Saña qaideni añlatıp olamayım.",
     "I can't explain the rule to you (informal)."
    ]
   },
   {
    "prompt": "You are speaking to an older person you have just met and want to tell them you cannot explain the rule to them.",
    "criteria": [
     "Uses the polite form sizge",
     "Says the speaker cannot explain the rule"
    ],
    "model": [
     "Qaideni sizge añlatıp olamayım.",
     "I can't explain the rule to you (polite)."
    ],
    "evidence": [
     "Qaideni sizge añlatıp olamayım.",
     "I can't explain the rule to you (polite)."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite register: -ñız possessives and sizge ... kerek",
  "goal": "Write polite advice with sizge ... kerek, polite -ñız possessives and polite imperatives, and tell them from informal forms.",
  "can": [
   "Say 'your' politely with -ñız, as in regionıñız",
   "Say what a polite 'you' needs with sizge ... kerek",
   "Give polite advice with diñleñiz and riayet etiñiz"
  ],
  "words": [
   [
    "raqip",
    "opponent",
    "n"
   ],
   [
    "ortaq",
    "partner",
    "n"
   ],
   [
    "tevsiyelerini diñleñiz",
    "take their advice (polite)",
    "phrase"
   ],
   [
    "riayet etiñiz",
    "obey (polite)",
    "phrase"
   ],
   [
    "diqqatli oluñız",
    "be careful (polite)",
    "phrase"
   ],
   [
    "regionıñıznıñ",
    "of your region (polite)",
    "n"
   ],
   [
    "arabañıznıñ",
    "of your car (polite)",
    "n"
   ],
   [
    "hususiyetleriñizni",
    "your qualities (polite, object)",
    "n"
   ],
   [
    "qanunları",
    "laws",
    "n"
   ],
   [
    "yasaq",
    "forbidden",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Polite register in advice",
   "summary": "Sizge yahşı raqip ya da ortaq kerek means 'you need a good opponent or partner', addressed politely.",
   "body": [
    "Advice to a polite 'you' often names what you need with **sizge** and **kerek**: **Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek**. Here **sizge** is the polite form; the informal counterpart is saña.",
    "Polite possessives carry **-ñız** or **-ñiz**: **hususiyetleriñizni** ('your qualities'), **regionıñıznıñ** ('of your region') and **arabañıznıñ** ('of your car'). The informal possessive is shorter, as in **Qarnıñ aşıqtımı?**.",
    "Polite commands end in **-ñız** or **-iñiz**: **Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız**. The same polite endings run through the whole sentence.",
    "A short informal question to one person, **Qarnıñ aşıqtımı?**, shows the contrast: no polite -ñız appears and no sizge."
   ],
   "ex": [
    [
     "Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek.",
     "As in tennis, you need a good opponent or partner to bring out the best in you."
    ],
    [
     "Ava limanı yanında ya da insanlar toplaşqan yerde dronnı uçurmaq, regionıñıznıñ qanunları yasaq etmese de, aman-aman er vaqıt yaramay bir fikirdir.",
     "Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area."
    ],
    [
     "Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Qısqaca, arabañıznıñ qullanması seyaatqa çıqmak içün mükemmel bir fikirdir, amma o, nadiren bir \"kamp\" yapmaq içün güzel bir seçim ola bile.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "Qarnıñ aşıqtımı?",
     "Are you hungry? (informal)"
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar (polite): Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız."
     ]
    ],
    [
     "Say in Crimean Tatar (polite): As in tennis, you need a good opponent or partner to bring out the best in you.",
     [
      "Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek."
     ]
    ],
    [
     "Say in Crimean Tatar (your area, polite): Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area.",
     [
      "Ava limanı yanında ya da insanlar toplaşqan yerde dronnı uçurmaq, regionıñıznıñ qanunları yasaq etmese de, aman-aman er vaqıt yaramay bir fikirdir."
     ]
    ],
    [
     "Say in Crimean Tatar (informal): Are you hungry?",
     [
      "Qarnıñ aşıqtımı?"
     ]
    ],
    [
     "Say in Crimean Tatar (your car, polite): In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\".",
     [
      "Qısqaca, arabañıznıñ qullanması seyaatqa çıqmak içün mükemmel bir fikirdir, amma o, nadiren bir \"kamp\" yapmaq içün güzel bir seçim ola bile."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice to a traveller",
   "lines": [
    [
     "A",
     "Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "B",
     "Men añlamayman.",
     "I don't understand."
    ],
    [
     "A",
     "Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek.",
     "As in tennis, you need a good opponent or partner to bring out the best in you."
    ],
    [
     "B",
     "Qarnıñ aşıqtımı?",
     "Are you hungry? (informal)"
    ],
    [
     "A",
     "Qızımnı kördiñizmi?",
     "Did you see my daughter? (polite)"
    ],
    [
     "B",
     "Ava limanı yanında ya da insanlar toplaşqan yerde dronnı uçurmaq, regionıñıznıñ qanunları yasaq etmese de, aman-aman er vaqıt yaramay bir fikirdir.",
     "Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area."
    ]
   ],
   "qs": [
    {
     "q": "What does the first speaker advise the traveller to obey?",
     "a": [
      "all signs",
      "the signs"
     ]
    }
   ]
  },
  "text": {
   "title": "Polite advice for travellers",
   "kind": "Article",
   "paras": [
    [
     "Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek. Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız.",
     "As in tennis, you need a good opponent or partner to bring out the best in you. Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Ava limanı yanında ya da insanlar toplaşqan yerde dronnı uçurmaq, regionıñıznıñ qanunları yasaq etmese de, aman-aman er vaqıt yaramay bir fikirdir. Qısqaca, arabañıznıñ qullanması seyaatqa çıqmak içün mükemmel bir fikirdir, amma o, nadiren bir \"kamp\" yapmaq içün güzel bir seçim ola bile.",
     "Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area. In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "Sankt-Peterburg kruizlerine şeerde keçirilgen vaqıt da kire. Kruizlerniñ yolcuları içün viza almaq kerekmey (şartlarnı teşkeriñiz).",
     "Saint Petersburg cruises include time in town. Cruise passengers are exempted from visa requirements (check the terms)."
    ]
   ],
   "qs": [
    {
     "q": "Who does not need a visa on Saint Petersburg cruises?",
     "a": [
      "cruise passengers",
      "the passengers of the cruises"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of polite advice to a visitor. Use polite possessives and at least one polite command, and mention what the visitor needs.",
   "sub": "A sizge ... kerek sentence, a polite imperative and a polite possessive.",
   "use": [
    "raqip",
    "ortaq",
    "yasaq"
   ],
   "model": [
    "Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek. Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız. Ava limanı yanında ya da insanlar toplaşqan yerde dronnı uçurmaq, regionıñıznıñ qanunları yasaq etmese de, aman-aman er vaqıt yaramay bir fikirdir.",
    "Combines sizge ... kerek, polite commands and polite possessives."
   ]
  },
  "situations": [
   {
    "prompt": "You advise a person you address politely that, to bring out their best in a game like tennis, they need a good opponent or partner.",
    "criteria": [
     "Uses polite sizge with kerek",
     "Uses the polite possessive ending -ñız (hususiyetleriñizni)"
    ],
    "model": [
     "Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek.",
     "As in tennis, you need a good opponent or partner to bring out the best in you."
    ],
    "evidence": [
     "Tenniste olğanı kibi, eñ yahşı hususiyetleriñizni meydanğa çıqarmaq içün sizge yahşı raqip ya da ortaq kerek.",
     "As in tennis, you need a good opponent or partner to bring out the best in you."
    ]
   },
   {
    "prompt": "A small child you know well comes to you at lunchtime. Ask them in the familiar way whether they are hungry.",
    "criteria": [
     "Informal short question with the -ñ ending",
     "No polite -ñız and no sizge"
    ],
    "model": [
     "Qarnıñ aşıqtımı?",
     "Are you hungry? (informal)"
    ],
    "evidence": [
     "Qarnıñ aşıqtımı?",
     "Are you hungry? (informal)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Başqacasına and niayet: restating and closing",
  "goal": "Restate a point with başqacasına and close an explanation with niayet, then write a short summary.",
  "can": [
   "Restate an idea with başqacasına",
   "Close a sequence with niayet",
   "Place niayet after the subject, as in Gladys, niayet"
  ],
  "words": [
   [
    "pragmatika",
    "pragmatics",
    "n"
   ],
   [
    "bağlay",
    "links",
    "v"
   ],
   [
    "protistler",
    "protists",
    "n"
   ],
   [
    "keşif etildi",
    "was discovered",
    "phrase"
   ],
   [
    "mitohondriyaları",
    "its mitochondria",
    "n"
   ],
   [
    "giperosmotik",
    "hyperosmotic",
    "adj"
   ],
   [
    "beden şingenlikleri",
    "body fluids",
    "phrase"
   ],
   [
    "tatlı suv",
    "fresh water",
    "n"
   ],
   [
    "maqsadınen",
    "with the goal of",
    "n"
   ],
   [
    "İnsan genomı leyhası",
    "Human Genome Project",
    "phrase"
   ],
   [
    "ilân etildi",
    "was launched",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Restating and closing",
   "summary": "Başqacasına restates a point, and niayet marks the last one.",
   "body": [
    "**Başqacasına** restates what has just been said in other words. In **Başqacasına, pragmatika tilni areketnen bağlay** it opens the sentence and is followed by a comma.",
    "**Niayet** closes a sequence and means 'finally'. In **Niayet, mitohondriyaları olmağan bazı protistler keşif etildi** it opens the sentence, and the same pattern appears in **Niayet, tatlı suv ayvanlarınıñ tatlı suvğa giperosmotik olğan beden şingenlikleri bardır**.",
    "It can also follow the subject: **Gladys, niayet 1907 Broadway pyesası, Virginianıñ Warrenlerinde, ekinci plan rolüni aldı**. And it closes a list of facts in **Niayet, 1990 senesi esas insan genomını tasvir etmek maqsadınen İnsan genomı leyhası ilân etildi**.",
    "A summary can stack these markers: restate with başqacasına, then end with niayet."
   ],
   "ex": [
    [
     "Başqacasına, pragmatika tilni areketnen bağlay.",
     "In other words, pragmatics link language to action."
    ],
    [
     "Niayet, mitohondriyaları olmağan bazı protistler keşif etildi.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "Niayet, tatlı suv ayvanlarınıñ tatlı suvğa giperosmotik olğan beden şingenlikleri bardır.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ],
    [
     "Niayet, 1990 senesi esas insan genomını tasvir etmek maqsadınen İnsan genomı leyhası ilân etildi.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ],
    [
     "Gladys, niayet 1907 Broadway pyesası, Virginianıñ Warrenlerinde, ekinci plan rolüni aldı.",
     "Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: In other words, pragmatics link language to action.",
     [
      "Başqacasına, pragmatika tilni areketnen bağlay."
     ]
    ],
    [
     "Say in Crimean Tatar: Finally, some protists lacking mitochondria were discovered.",
     [
      "Niayet, mitohondriyaları olmağan bazı protistler keşif etildi."
     ]
    ],
    [
     "Say in Crimean Tatar: Finally, freshwater animals have body fluids that are hyperosmotic to fresh water.",
     [
      "Niayet, tatlı suv ayvanlarınıñ tatlı suvğa giperosmotik olğan beden şingenlikleri bardır."
     ]
    ],
    [
     "Say in Crimean Tatar: Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome.",
     [
      "Niayet, 1990 senesi esas insan genomını tasvir etmek maqsadınen İnsan genomı leyhası ilân etildi."
     ]
    ],
    [
     "Say in Crimean Tatar: Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia.",
     [
      "Gladys, niayet 1907 Broadway pyesası, Virginianıñ Warrenlerinde, ekinci plan rolüni aldı."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Summing up",
   "lines": [
    [
     "A",
     "Başqacasına, pragmatika tilni areketnen bağlay.",
     "In other words, pragmatics link language to action."
    ],
    [
     "B",
     "Niayet, mitohondriyaları olmağan bazı protistler keşif etildi.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "A",
     "Niayet, tatlı suv ayvanlarınıñ tatlı suvğa giperosmotik olğan beden şingenlikleri bardır.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ],
    [
     "B",
     "Niayet, 1990 senesi esas insan genomını tasvir etmek maqsadınen İnsan genomı leyhası ilân etildi.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ],
    [
     "A",
     "Gladys, niayet 1907 Broadway pyesası, Virginianıñ Warrenlerinde, ekinci plan rolüni aldı.",
     "Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia."
    ],
    [
     "B",
     "Başqacasına, pragmatika tilni areketnen bağlay.",
     "In other words, pragmatics link language to action."
    ]
   ],
   "qs": [
    {
     "q": "What was launched in 1990?",
     "a": [
      "the Human Genome Project",
      "the genome project"
     ]
    }
   ]
  },
  "text": {
   "title": "Closing an explanation",
   "kind": "Article",
   "paras": [
    [
     "Başqacasına, pragmatika tilni areketnen bağlay. Niayet, mitohondriyaları olmağan bazı protistler keşif etildi.",
     "In other words, pragmatics link language to action. Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "Niayet, tatlı suv ayvanlarınıñ tatlı suvğa giperosmotik olğan beden şingenlikleri bardır. Gladys, niayet 1907 Broadway pyesası, Virginianıñ Warrenlerinde, ekinci plan rolüni aldı.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water. Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia."
    ],
    [
     "Niayet, 1990 senesi esas insan genomını tasvir etmek maqsadınen İnsan genomı leyhası ilân etildi.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ]
   ],
   "qs": [
    {
     "q": "What do pragmatics link to action?",
     "a": [
      "language",
      "language to action"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a summary of 80 to 150 words of a scientific topic. Restate your main idea with başqacasına and close it with niayet.",
   "sub": "A restated main point, a clear closing marker, and at least two of the unit's words.",
   "use": [
    "pragmatika",
    "protistler",
    "maqsadınen"
   ],
   "model": [
    "Başqacasına, pragmatika tilni areketnen bağlay. Niayet, mitohondriyaları olmağan bazı protistler keşif etildi. Niayet, 1990 senesi esas insan genomını tasvir etmek maqsadınen İnsan genomı leyhası ilân etildi.",
    "Restates a point, then closes with niayet."
   ]
  }
 }
]);
