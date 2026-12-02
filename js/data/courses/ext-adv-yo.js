import { advBlock } from './_adv.js';

// Yoruba B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_YO = advBlock('yo', 25, [
 {
  "level": "A2",
  "title": "Ìrìnàjò: travel and hotels",
  "goal": "Say how you travel from one place to another and book a hotel room for a number of nights.",
  "can": [
   "Name vehicles with ọkọ̀ compounds: ọkọ̀ ojú irin, ọkọ̀ òfurufú, ọkọ̀ akérò",
   "Say how you travel with wọ ọkọ̀ … lọ sí and láti … lọ sí",
   "Book a room with gba yàrá kan fún alẹ́ méjì and hand over your ìwé ìrìnnà"
  ],
  "words": [
   [
    "ìrìnàjò",
    "journey, trip",
    "n"
   ],
   [
    "arìnrìnàjò",
    "traveller",
    "n"
   ],
   [
    "ọkọ̀ akérò",
    "bus, passenger vehicle",
    "n"
   ],
   [
    "ọkọ̀ ojú irin",
    "train",
    "n"
   ],
   [
    "ọkọ̀ òfurufú",
    "aeroplane",
    "n"
   ],
   [
    "ọkọ̀ ojú omi",
    "boat, ship",
    "n"
   ],
   [
    "tíkẹ̀ẹ̀tì",
    "ticket",
    "n"
   ],
   [
    "ìwé ìrìnnà",
    "passport",
    "n"
   ],
   [
    "ilé ìtura",
    "hotel",
    "n"
   ],
   [
    "alẹ́",
    "night, evening",
    "n"
   ],
   [
    "ibùdó",
    "station, stopping place",
    "n"
   ],
   [
    "wọ ọkọ̀",
    "board a vehicle, travel by vehicle",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Travelling: wọ ọkọ̀, láti … lọ sí and ọkọ̀ compounds",
   "summary": "Yoruba names vehicles as ọkọ̀ plus a description and says how you travel with wọ: A wọ ọkọ̀ ojú irin lọ sí Ìbàdàn (We took the train to Ibadan).",
   "body": [
    "Every vehicle is an **ọkọ̀** followed by words that describe it, because in Yoruba the noun comes first and what describes it follows (WALS: Noun-Adjective, Noun-Genitive). So **ọkọ̀ ojú omi** (roughly 'vehicle of the water surface') is a boat or ship, **ọkọ̀ ojú irin** (vehicle of the iron track) is a train, **ọkọ̀ òfurufú** (vehicle of the sky) is an aeroplane and **ọkọ̀ akérò** is a bus that carries passengers. A corpus sentence says that most districts in Japan are served by small buses: **Ọ̀pọ̀ agbè̀gbè ń jẹ àǹfàní ọkọ̀ akérò kékeré ilẹ̀ Japan**.",
    "To say how you travel, use **wọ** (get into, board) with the vehicle and then the verb of motion. The course's reading text already has **mo sì máa ń wọ bọ́ọ̀sì lọ síbi iṣẹ́** (and I take the bus to work). The verbs simply follow one another: **wọ ọkọ̀ ojú irin lọ sí Ìbàdàn** is literally 'board the train, go to Ibadan'.",
    "**Láti** marks where a journey starts and **sí** where it ends: **Ó wá láti Èkó** (He came from Lagos). Put the two together with **lọ**: **láti Èkó lọ sí Ìbàdàn** (from Lagos to Ibadan).",
    "At a hotel (**ilé ìtura**), **gba yàrá** means to take or book a room, and **fún alẹ́ méjì** says for how long; as always, the number follows the noun (WALS: Noun-Numeral). Keep your **ìwé ìrìnnà** (passport) at hand: a corpus sentence explains that on night sleeper trains (**ọkọ̀ ojú irin olóorun alẹ̀**) conductors **lè gba ìwé ìrìnnà lọ́wọ́ rẹ** (may take your passport from you) so that your sleep is not interrupted."
   ],
   "ex": [
    [
     "A wọ ọkọ̀ ojú irin láti Èkó lọ sí Ìbàdàn.",
     "We took the train from Lagos to Ibadan."
    ],
    [
     "Láàárọ̀ mo máa ń mu tíì, mo sì máa ń wọ bọ́ọ̀sì lọ síbi iṣẹ́.",
     "In the morning I drink tea and take the bus to work."
    ],
    [
     "Ó wá láti Èkó.",
     "He came from Lagos."
    ],
    [
     "Mo fẹ́ gba yàrá kan fún alẹ́ méjì.",
     "I would like to book a room for two nights."
    ],
    [
     "àwọn agbèrò lè gba ìwé ìrìnnà lọ́wọ́ rẹ àwọn nínú ọkọ̀ ojú irin olóorun alẹ̀, kí wọ́n má ba à dá oorun mọ́ ọ lójú.",
     "On night sleeper trains, the conductors may take your passport from you so that your sleep is not interrupted."
    ],
    [
     "Ọ̀pọ̀ agbè̀gbè ń jẹ àǹfàní ọkọ̀ akérò kékeré ilẹ̀ Japan, àwọn èyí tí o ní ìtura àti ìdúrósinsin.",
     "Most districts benefit from small Japanese buses, which are comfortable and sturdy."
    ]
   ],
   "drills": [
    [
     "Say in Yoruba: We took the train from Lagos to Ibadan.",
     [
      "A wọ ọkọ̀ ojú irin láti Èkó lọ sí Ìbàdàn."
     ]
    ],
    [
     "Say in Yoruba: I would like to book a room for two nights.",
     [
      "Mo fẹ́ gba yàrá kan fún alẹ́ méjì."
     ]
    ],
    [
     "Say in Yoruba, with láti for the starting point: He came from Lagos.",
     [
      "Ó wá láti Èkó."
     ]
    ],
    [
     "Give the Yoruba word for 'passport'.",
     [
      "ìwé ìrìnnà"
     ]
    ],
    [
     "Say in Yoruba, with máa ń for both habits: In the morning I drink tea and take the bus to work.",
     [
      "Láàárọ̀ mo máa ń mu tíì, mo sì máa ń wọ bọ́ọ̀sì lọ síbi iṣẹ́."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ní ilé ìtura",
   "lines": [
    [
     "A",
     "Ẹ kú àbọ̀! Kí lẹ fẹ́?",
     "Welcome! What would you like?"
    ],
    [
     "B",
     "Mo fẹ́ gba yàrá kan fún alẹ́ méjì.",
     "I would like to book a room for two nights."
    ],
    [
     "A",
     "Ó dára. Ẹ jọ̀ọ́, ẹ fún mi ní ìwé ìrìnnà yín.",
     "Fine. Please give me your passport."
    ],
    [
     "B",
     "Èyí ni. Èló ni yàrá náà fún alẹ́ kan?",
     "Here it is. How much is the room for one night?"
    ],
    [
     "A",
     "Ẹgbẹ̀rún mẹ́wàá náírà ni.",
     "It is ten thousand naira."
    ],
    [
     "B",
     "Lọ́la màá wọ ọkọ̀ ojú irin lọ sí Èkó. Níbo ni mo ti lè ra tíkẹ̀ẹ̀tì?",
     "Tomorrow I will take the train to Lagos. Where can I buy a ticket?"
    ],
    [
     "A",
     "Ẹ lè rà á ní ibùdó ọkọ̀ ojú irin. Ó dára láti rà á ní kùtùkùtù.",
     "You can buy it at the train station. It is best to buy it early."
    ],
    [
     "B",
     "Ẹ ṣé!",
     "Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "How many nights does the guest want to stay?",
     "a": [
      "Two",
      "Two nights",
      "2"
     ]
    },
    {
     "q": "How will the guest travel to Lagos?",
     "a": [
      "By train",
      "Train"
     ]
    },
    {
     "q": "Where can the guest buy a ticket?",
     "a": [
      "At the train station",
      "The train station"
     ]
    }
   ]
  },
  "text": {
   "title": "Ìrìnàjò wa sí Òṣogbo",
   "kind": "Story",
   "paras": [
    [
     "Ní oṣù tó kọjá, èmi àti ọ̀rẹ́ mi lọ sí Òṣogbo. A wọ ọkọ̀ akérò láti Èkó, ìrìnàjò náà sì gba wákàtí márùn-ún.",
     "Last month my friend and I went to Osogbo. We took a bus from Lagos, and the journey took five hours."
    ],
    [
     "A gba yàrá kan ní ilé ìtura kékeré kan. Yàrá náà mọ́, owó rẹ̀ kò sì wọ́n.",
     "We took a room in a small hotel. The room was clean, and it was not expensive."
    ],
    [
     "Ní ọjọ́ kejì, a lọ sí Igbó Ọ̀ṣun-Òṣogbo. Inú wa dùn gan-an, a sì fẹ́ padà lọ ní ọdún tó ń bọ̀.",
     "The next day we went to the Osun-Osogbo Grove. We were very happy, and we want to go back next year."
    ]
   ],
   "qs": [
    {
     "q": "How did they travel to Osogbo?",
     "a": [
      "By bus",
      "Bus"
     ]
    },
    {
     "q": "How long did the journey take?",
     "a": [
      "Five hours",
      "5 hours"
     ]
    },
    {
     "q": "What did they visit on the second day?",
     "a": [
      "The Osun-Osogbo Grove",
      "Osun Grove",
      "The grove"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a hotel in Ibadan. Say who you are, how many nights you want a room for, how you will travel there, and ask the price.",
   "sub": "A greeting, gba yàrá with fún alẹ́ + a number, wọ ọkọ̀ … láti … lọ sí, a question with Èló ni, and thanks.",
   "use": [
    "ìrìnàjò",
    "ilé ìtura",
    "alẹ́"
   ],
   "model": [
    "Ẹ káàárọ̀. Orúkọ mi ni Sam, mo sì fẹ́ gba yàrá kan ní ilé ìtura yín fún alẹ́ méjì. Màá wọ ọkọ̀ ojú irin láti Èkó lọ sí Ìbàdàn. Èyí ni ìrìnàjò àkọ́kọ́ mi sí Ìbàdàn. Èló ni yàrá kan fún alẹ́ kan? Ẹ ṣé.",
    "The model states the length of stay, the route with láti … lọ sí and asks the price politely."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nígbà tí, lẹ́yìn tí: telling a story in order",
  "goal": "Narrate a sequence of past events with time clauses and sequence words.",
  "can": [
   "Use nígbà tí (when) and lẹ́yìn tí (after) to join events",
   "Use kí … tó (before) with the subject inside the frame: kí n tó lọ",
   "Order steps with àkọ́kọ́, lẹ́yìn náà, níkẹyìn"
  ],
  "words": [
   [
    "nígbà tí",
    "when (joining two events)",
    "conj"
   ],
   [
    "lẹ́yìn tí",
    "after (+ clause)",
    "conj"
   ],
   [
    "lẹ́yìn náà",
    "after that, then",
    "adv"
   ],
   [
    "kí … tó",
    "before (+ clause)",
    "conj"
   ],
   [
    "àkọ́kọ́",
    "first",
    "adj"
   ],
   [
    "níkẹyìn",
    "finally, at last",
    "adv"
   ],
   [
    "tán",
    "finish completely (after a verb)",
    "v"
   ],
   [
    "dé",
    "arrive, get to",
    "v"
   ],
   [
    "wẹ̀",
    "bathe, wash oneself",
    "v"
   ],
   [
    "jí",
    "wake up",
    "v"
   ],
   [
    "sùn",
    "sleep",
    "v"
   ],
   [
    "ọ̀gá",
    "boss, master",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: nígbà tí, lẹ́yìn tí, kí … tó",
   "summary": "Join two past events with nígbà tí (when): Nígbà tí mo dé ilé, mo jẹun (When I got home, I ate).",
   "body": [
    "**Nígbà tí** (when) introduces a time clause, usually placed first and followed by a comma and the main clause. A corpus sentence writes it with older spacing: **Ní ìgbà tí àwọn aṣojú dé, ilé náà gbaná** (When the officials arrived, the building caught fire). The verbs stay bare, because Yoruba has no past tense (WALS): **Nígbà tí mo dé ilé, mo jẹun.**",
    "**Lẹ́yìn tí** (after) takes a whole clause: a corpus sentence reports that a gas official came to the scene **lẹ́yìn tí alájọgbé pè** (after a neighbour called). **Lẹ́yìn náà** (after that, then) instead starts a new sentence: **Lẹ́yìn náà, Lakkha Singh ni ó gba ìdarí …** (Then Lakkha Singh took the lead …). In **Lẹ́yìn tí a jẹun tán, a lọ sí ọjà** the word **tán** after the verb stresses that the first action was completely finished.",
    "**Kí … tó** (before) wraps around the subject of its clause: **Kí àwọn ológun tó dé** (before the troops arrived), says a corpus sentence about Haiti. With a pronoun, **mo** becomes **n** inside this frame (**kí n tó lọ**, before I go), as in the course's **kí n má baà pẹ́**, and **kí ó** often shortens to **kó**: a corpus sentence says a disease **gbọ́dọ̀ lọlẹ̀ kó tó di àjàkálẹ̀ àrùn** (must weaken before it becomes an epidemic).",
    "To tell steps in order, open with **Àkọ́kọ́** (first), continue with **lẹ́yìn náà** (then) and close with **níkẹyìn** (finally). This keeps a story clear even though the verbs themselves carry no tense."
   ],
   "ex": [
    [
     "Ní ìgbà tí àwọn aṣojú dé, ilé náà gbaná.",
     "When the officials arrived, the building caught fire."
    ],
    [
     "Nígbà tí mo dé ilé, mo jẹun.",
     "When I got home, I ate."
    ],
    [
     "Aládarí pẹ̀lú iléeṣẹ́ gáàsì ń jábọ̀ sí ìṣẹ̀lẹ̀ lẹ́yìn tí alájọgbé pè nípa gáàsì tó ń jò.",
     "An official from the gas company was reporting to the scene after a neighbour called about a gas leak."
    ],
    [
     "Lẹ́yìn tí a jẹun tán, a lọ sí ọjà.",
     "After we had finished eating, we went to the market."
    ],
    [
     "Kí àwọn ológun tó dé, ìlú Haiti kò ì tí kojú ìsòro tí ó jọ́ mọ́ ààrùn yìí láti ọdun 1800.",
     "Before the troops arrived, Haiti had not faced problems related to this disease since the 1800s."
    ],
    [
     "Lẹ́yìn náà, Lakkha Singh ni ó gba ìdarí kíkọ orin bhajans.",
     "Then Lakkha Singh took the lead in singing the bhajans."
    ]
   ],
   "drills": [
    [
     "Say in Yoruba: When I got home, I ate.",
     [
      "Nígbà tí mo dé ilé, mo jẹun."
     ]
    ],
    [
     "Say in Yoruba: After we had finished eating, we went to the market.",
     [
      "Lẹ́yìn tí a jẹun tán, a lọ sí ọjà."
     ]
    ],
    [
     "Say in Yoruba, with ní ìgbà tí as in the corpus: When the officials arrived, the building caught fire.",
     [
      "Ní ìgbà tí àwọn aṣojú dé, ilé náà gbaná.",
      "Nígbà tí àwọn aṣojú dé, ilé náà gbaná."
     ]
    ],
    [
     "Which word means 'finally' at the last step of a story?",
     [
      "níkẹyìn"
     ]
    ],
    [
     "Fill the gap with the word for 'then, after that': Àkọ́kọ́, a lọ sí ọjà; ___, a padà sí ilé.",
     [
      "lẹ́yìn náà"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kí lo ṣe lánàá?",
   "lines": [
    [
     "A",
     "Ṣé o lọ sọjà ni àna?",
     "Did you go to the market yesterday?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni. Àkọ́kọ́, mo lọ sí ọjà pẹ̀lú ìyá mi.",
     "Yes. First, I went to the market with my mother."
    ],
    [
     "A",
     "Lẹ́yìn náà ńkọ́?",
     "And after that?"
    ],
    [
     "B",
     "Lẹ́yìn tí a ra oúnjẹ tán, a padà sí ilé.",
     "After we had finished buying food, we went back home."
    ],
    [
     "A",
     "Ṣé òjò rọ̀ níbẹ̀?",
     "Did it rain there?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni. Nígbà tí a dé ilé, òjò bẹ̀rẹ̀ sí í rọ̀.",
     "Yes. When we got home, it started to rain."
    ],
    [
     "A",
     "Kí lo ṣe ní alẹ́?",
     "What did you do in the evening?"
    ],
    [
     "B",
     "Mo ka ìwé kí n tó sùn. Níkẹyìn, mo sùn ní aago mẹ́wàá.",
     "I read a book before I slept. Finally, I went to sleep at ten o'clock."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "To the market",
      "The market"
     ]
    },
    {
     "q": "What happened when they got home?",
     "a": [
      "It started to rain",
      "It rained"
     ]
    },
    {
     "q": "What did B do before sleeping?",
     "a": [
      "Read a book",
      "Read"
     ]
    }
   ]
  },
  "text": {
   "title": "Ọjọ́ àkọ́kọ́ mi níbi iṣẹ́",
   "kind": "Story",
   "paras": [
    [
     "Ní Ọjọ́ Ajé, mo jí ní kùtùkùtù, mo sì wẹ̀. Mo jẹun kí n tó wọ bọ́ọ̀sì lọ síbi iṣẹ́.",
     "On Monday I woke up early and bathed. I ate before I took the bus to work."
    ],
    [
     "Nígbà tí mo dé ọ́fíìsì, ọ̀gá mi kí mi káàbọ̀. Lẹ́yìn náà, ó fi gbogbo ọ́fíìsì hàn mí.",
     "When I got to the office, my boss welcomed me. After that, she showed me the whole office."
    ],
    [
     "Lẹ́yìn tí a parí iṣẹ́ ọjọ́ náà, mo padà sí ilé. Ó rẹ̀ mí, ṣùgbọ́n inú mi dùn.",
     "After we had finished the day's work, I went back home. I was tired, but I was happy."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer do before taking the bus?",
     "a": [
      "Ate",
      "Had breakfast",
      "Ate food"
     ]
    },
    {
     "q": "Who welcomed the writer at the office?",
     "a": [
      "The boss",
      "Her boss",
      "His boss"
     ]
    },
    {
     "q": "How did the writer feel at the end of the day?",
     "a": [
      "Tired but happy",
      "Tired and happy"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ó sọ pé …: reporting speech",
  "goal": "Report what someone said, told you, asked or requested.",
  "can": [
   "Report statements with sọ pé and sọ fún … pé",
   "Use òun when the speaker refers to himself or herself",
   "Report questions with bèèrè … bóyá and requests with bèèrè pé kí"
  ],
  "words": [
   [
    "sọ pé",
    "say that",
    "phrase"
   ],
   [
    "sọ fún",
    "tell (someone)",
    "v"
   ],
   [
    "wí pé",
    "that (introducing reported words)",
    "conj"
   ],
   [
    "bèèrè",
    "ask",
    "v"
   ],
   [
    "òun",
    "he, she (the reported speaker referring to self)",
    "n"
   ],
   [
    "ìròyìn",
    "news",
    "n"
   ],
   [
    "ọlọ́pàá",
    "police",
    "n"
   ],
   [
    "agbẹnusọ",
    "spokesperson",
    "n"
   ],
   [
    "kéde",
    "announce",
    "v"
   ],
   [
    "dáhùn",
    "answer, reply",
    "v"
   ],
   [
    "pè",
    "call (on the phone), call out",
    "v"
   ],
   [
    "láìpẹ́",
    "soon",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reporting speech: sọ pé, sọ fún, bèèrè and òun",
   "summary": "Report what someone said with sọ pé + their words: Ó sọ pé ara òun kò yá (He said that he was not well).",
   "body": [
    "**Sọ pé** (say that) is followed by the reported clause. Nothing in the verb changes, because Yoruba verbs carry no tense (WALS: No past tense). A corpus sentence: **Àwọn ọlọ́pàá sọ pé ó dàbí ẹni wípé ara náà ti wà níbẹ̀ fún bí i ọjọ́ kan** (The police said that the body appeared to have been there for about a day). An organisation can be the speaker too: **Ibùdó Ìjì líli Orílẹ̀ èdè (NHC) sọ pé …** (The National Hurricane Center said that …). With **Wọ́n sọ pé** (they say that) the speaker is left vague, as in reports and rumours.",
    "**Wí pé** (often written **wípé**) is a second way of saying 'that' and can follow **sọ**. To name the person spoken to, use **sọ fún** + person: **Adájọ́ náà sọ fún Blake wípé …** (The judge told Blake that …), says a corpus sentence.",
    "When the speaker reports about himself or herself, Yoruba uses **òun** (sometimes spelled **òhun**) rather than **ó**, so that the listener knows the speaker means himself: a corpus sentence reports that a politician **sọ wípé òhun o sàtìlẹyìn fún** the British competitors (said that he himself would support them). So **Bọ́lá sọ pé òun máa wá lọ́la** means Bola said that she herself would come tomorrow.",
    "Report questions and requests with **bèèrè** (ask). A yes/no question becomes **bèèrè … bóyá** (asked whether): **Ó bèèrè lọ́wọ́ mi bóyá mo ti jẹun.** **Bèèrè fún** + noun is 'ask for': a corpus sentence suggests you may wish **láti bèèrè fún ìmọ̀ràn ìjọba yàtọ̀ sí tìrẹ** (to ask for the advice of governments other than your own). A request becomes **bèèrè pé kí** + subject + verb, as in a corpus sentence where a politician **bèèrè pé kí wọ́n se àtúnkọ** a bill (asked that they rewrite it)."
   ],
   "ex": [
    [
     "Àwọn ọlọ́pàá sọ pé ó dàbí ẹni wípé ara náà ti wà níbẹ̀ fún bí i ọjọ́ kan.",
     "The police said that the body appeared to have been there for about a day."
    ],
    [
     "Ibùdó Ìjì líli Orílẹ̀ èdè (NHC) sọ pé ní àsìkò yìí Jerry kò lè ṣe ǹkan kan ní orí ilẹ̀.",
     "The National Hurricane Center (NHC) said that at this point Jerry poses no threat to land."
    ],
    [
     "Wọ́n sọ pé ẹranko ni ó wo àwọn mìíràn dàgbà; àwọn kan gbé inú aginjù fúnra wọn.",
     "Others are said to have been raised by animals; some lived in the wild on their own."
    ],
    [
     "Bọ́lá sọ pé òun máa wá lọ́la.",
     "Bola said that she herself would come tomorrow."
    ],
    [
     "Ó bèèrè lọ́wọ́ mi bóyá mo ti jẹun.",
     "She asked me whether I had eaten."
    ],
    [
     "O tún lè fẹ́ láti bèèrè fún ìmọ̀ràn ìjọba yàtọ̀ sí tìrẹ, sùgbọ́n àmọ̀ràn wà fún àwọn ará ìlú.",
     "You may also wish to ask for the advice of governments other than your own, but their advice is meant for their own citizens."
    ]
   ],
   "drills": [
    [
     "Report in Yoruba: Bola said that she herself would come tomorrow.",
     [
      "Bọ́lá sọ pé òun máa wá lọ́la."
     ]
    ],
    [
     "Say in Yoruba: He told me that he (himself) was not well.",
     [
      "Ó sọ fún mi pé ara òun kò yá."
     ]
    ],
    [
     "Say in Yoruba: She asked me whether I had eaten.",
     [
      "Ó bèèrè lọ́wọ́ mi bóyá mo ti jẹun."
     ]
    ],
    [
     "Which pronoun shows that the reported speaker means himself or herself?",
     [
      "òun",
      "òhun"
     ]
    ],
    [
     "Which verb means 'ask'?",
     [
      "bèèrè"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kí ni dókítà sọ?",
   "lines": [
    [
     "A",
     "Kí ni dókítà sọ fún ọ?",
     "What did the doctor tell you?"
    ],
    [
     "B",
     "Ó sọ pé ara mi máa yá láìpẹ́.",
     "He said that I will be well soon."
    ],
    [
     "A",
     "Ṣé ó fún ọ ní oògùn?",
     "Did he give you medicine?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni. Ó sọ fún mi pé kí n máa lò ó ní òwúrọ̀ àti ní alẹ́.",
     "Yes. He told me to take it in the morning and at night."
    ],
    [
     "A",
     "Ìyá rẹ pè mí. Ó bèèrè lọ́wọ́ mi bóyá o ti dé ilé.",
     "Your mother called me. She asked me whether you had got home."
    ],
    [
     "B",
     "Màá pè é. Ṣé ó sọ pé òun máa wá lọ́la?",
     "I will call her. Did she say that she would come tomorrow?"
    ],
    [
     "A",
     "Bẹ́ẹ̀ni, ó sọ pé òun máa wá ní ọ̀sán.",
     "Yes, she said that she would come in the afternoon."
    ],
    [
     "B",
     "O ṣé.",
     "Thanks."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor say?",
     "a": [
      "That B will be well soon",
      "B will get well soon"
     ]
    },
    {
     "q": "When must B take the medicine?",
     "a": [
      "In the morning and at night",
      "Morning and night"
     ]
    },
    {
     "q": "When will B's mother come?",
     "a": [
      "Tomorrow afternoon",
      "Tomorrow, in the afternoon"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ṣé o ti … rí? Experiences, still and no longer",
  "goal": "Talk about life experiences and about what still holds or no longer holds.",
  "can": [
   "Ask and answer about experience with ti … rí and mi ò tíì … rí",
   "Say 'still' with ṣì before the verb",
   "Say 'no longer' with kò … mọ́"
  ],
  "words": [
   [
    "rí",
    "ever, before (at the end of the clause)",
    "adv"
   ],
   [
    "ṣì",
    "still",
    "adv"
   ],
   [
    "mọ́",
    "any more, no longer (after a negative)",
    "adv"
   ],
   [
    "tẹ́lẹ̀",
    "previously, before",
    "adv"
   ],
   [
    "lẹ́ẹ̀kan",
    "once",
    "adv"
   ],
   [
    "ìrírí",
    "experience",
    "n"
   ],
   [
    "ilẹ̀ òkèrè",
    "abroad, a foreign land",
    "n"
   ],
   [
    "báyìí",
    "now",
    "adv"
   ],
   [
    "àmàlà",
    "amala (yam-flour meal)",
    "n"
   ],
   [
    "báǹkì",
    "bank",
    "n"
   ],
   [
    "ńkọ́",
    "what about …?",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Experience and change: ti … rí, ṣì and kò … mọ́",
   "summary": "Add rí at the end of a ti-clause to ask about experience: Ṣé o ti lọ sí Òṣogbo rí? (Have you ever been to Osogbo?)",
   "body": [
    "You already know **ti** for completed actions (**Mo ti jẹun**). Add **rí** at the end of the clause to speak about experience at any time in your life: **Ṣé o ti lọ sí Òṣogbo rí?** (Have you ever been to Osogbo?). The course already has **Èyí ni ìlú tó lẹ́wà jùlọ tí mo tíì rí** (This is the most beautiful town I have ever seen), and the corpus phrase **ní ìgbà kan rí** means 'once, formerly'.",
    "To say 'not yet' or 'never', use the negative **kò tíì** (written **mi ò tíì** after I): **Rárá, mi ò tíì lò ó** (No, I haven't taken it yet). With **rí** at the end it means 'never': **Mi ò tíì wọ ọkọ̀ òfurufú rí** (I have never been on a plane). The negative word comes before the verb, as always in Yoruba (WALS: NegV).",
    "**Ṣì** (still) goes straight before the verb or before **ń**: the course's **Bó tilẹ̀ jẹ́ pé òjò ń rọ̀, a ṣì lọ rìn** means 'Although it was raining, we still went for a walk'. So **Mo ṣì ń gbé ní Èkó** is 'I still live in Lagos'.",
    "**Mọ́** at the end of a negative clause means 'any more, no longer': a corpus sentence says that the riches of a tomb **kò sí níbẹ̀ mọ́** (are no longer there). So **Kò ṣiṣẹ́ ní báǹkì mọ́** is 'He no longer works at the bank'. Add **báyìí** (now) to say what is true instead. The noun for experience itself is **ìrírí**: **mo sì fẹ́ ní ìrírí** (and I want to gain experience)."
   ],
   "ex": [
    [
     "Èyí ni ìlú tó lẹ́wà jùlọ tí mo tíì rí.",
     "This is the most beautiful town I have ever seen."
    ],
    [
     "Mi ò tíì wọ ọkọ̀ òfurufú rí.",
     "I have never been on a plane."
    ],
    [
     "Rárá, mi ò tíì lò ó.",
     "No, I haven't taken it yet."
    ],
    [
     "Nítorí pé ilé-iṣẹ́ yín ní ọ̀pọ̀lọpọ̀ iṣẹ́ àgbáyé, mo sì fẹ́ ní ìrírí.",
     "Because your company has many international projects, and I want to gain experience."
    ],
    [
     "Bó tilẹ̀ jẹ́ pé òjò ń rọ̀, a ṣì lọ rìn.",
     "Although it was raining, we still went for a walk."
    ],
    [
     "Ọrọ̀ ńlá inú ibojì kò sí níbẹ̀ mọ́, sùgbọ́n wọ́n ti gbe lọ sí ilé ìkó iṣẹ́ ọnà sí ni Cairo, ní ilẹ̀ Egypt.",
     "The great riches of the tomb are no longer in it; they have been moved to the museum in Cairo, Egypt."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Yoruba: Have you ever been to Osogbo?",
     [
      "Ṣé o ti lọ sí Òṣogbo rí?"
     ]
    ],
    [
     "Say in Yoruba: I have never been on a plane.",
     [
      "Mi ò tíì wọ ọkọ̀ òfurufú rí."
     ]
    ],
    [
     "Say in Yoruba: This is the most beautiful town I have ever seen.",
     [
      "Èyí ni ìlú tó lẹ́wà jùlọ tí mo tíì rí."
     ]
    ],
    [
     "Say in Yoruba: He no longer works at the bank.",
     [
      "Kò ṣiṣẹ́ ní báǹkì mọ́."
     ]
    ],
    [
     "Answer in Yoruba, about medicine: No, I haven't taken it yet.",
     [
      "Rárá, mi ò tíì lò ó."
     ]
    ],
    [
     "Which word closes a question about experience ('ever')?",
     [
      "rí"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ìrírí ìrìnàjò",
   "lines": [
    [
     "A",
     "Ṣé o ti lọ sí ilẹ̀ òkèrè rí?",
     "Have you ever been abroad?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni, mo ti lọ sí ilẹ̀ Gẹ̀ẹ́sì lẹ́ẹ̀kan.",
     "Yes, I have been to England once."
    ],
    [
     "A",
     "Ṣé o wọ ọkọ̀ òfurufú?",
     "Did you take a plane?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni. Ìwọ ńkọ́?",
     "Yes. What about you?"
    ],
    [
     "A",
     "Mi ò tíì wọ ọkọ̀ òfurufú rí. Ẹ̀rù ń bà mí díẹ̀.",
     "I have never been on a plane. I am a little afraid."
    ],
    [
     "B",
     "Ṣé o ṣì ń ṣiṣẹ́ ní báǹkì?",
     "Do you still work at the bank?"
    ],
    [
     "A",
     "Rárá, mi ò ṣiṣẹ́ níbẹ̀ mọ́. Olùkọ́ ni mí báyìí.",
     "No, I don't work there any more. I am a teacher now."
    ],
    [
     "B",
     "Gidi gan?",
     "Really?"
    ]
   ],
   "qs": [
    {
     "q": "Where has B been?",
     "a": [
      "England",
      "To England"
     ]
    },
    {
     "q": "Has A ever been on a plane?",
     "a": [
      "No",
      "Never"
     ]
    },
    {
     "q": "What is A's job now?",
     "a": [
      "Teacher",
      "A teacher"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ó yẹ kí …: advice and permission",
  "goal": "Give and ask for advice, warn someone, and ask for or give permission.",
  "can": [
   "Give advice with ó yẹ kí and warn with kò yẹ kí (ká for kí a)",
   "Ask for and give permission with lè",
   "Give general advice with ó dára láti"
  ],
  "words": [
   [
    "yẹ",
    "be fitting; should (in ó yẹ kí)",
    "v"
   ],
   [
    "ìmọ̀ràn",
    "advice",
    "n"
   ],
   [
    "lè",
    "can, may",
    "v"
   ],
   [
    "ṣọ́ra",
    "be careful",
    "v"
   ],
   [
    "sinmi",
    "rest",
    "v"
   ],
   [
    "òru",
    "late night",
    "n"
   ],
   [
    "nìkan",
    "alone, only",
    "adv"
   ],
   [
    "omi inú ìgò",
    "bottled water",
    "n"
   ],
   [
    "omi ẹ̀rọ",
    "tap water",
    "n"
   ],
   [
    "ewu",
    "danger",
    "n"
   ],
   [
    "níbí",
    "here",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Advice and permission: ó yẹ kí, kò yẹ kí, lè",
   "summary": "Give advice with ó yẹ kí + subject + verb: Ó yẹ kí o sinmi (You should rest).",
   "body": [
    "**Ó yẹ kí**, literally 'it is fitting that', gives advice; the person who should act comes after **kí**: **Ó yẹ kí o sinmi** (You should rest). The course's debate unit asks **Ṣé ó yẹ kí iṣẹ́ láti ilé di ohun tó wọ́pọ̀?** (Should working from home become the norm?): put **Ṣé** in front to ask whether something should happen.",
    "**Kò yẹ kí** is 'should not', and **kí a** (that we) contracts to **ká**. A proverb in the corpus shows both: **Ẹ̀gbẹ́ táa máa fi sùn lálẹ́, kò yẹ ká fi gbọgbẹ́ lọ́ọ̀sán** (The side we will lie on at night, we should not injure during the day).",
    "**Lè** (can, may) goes before the verb to give or ask permission: **Ṣé mo lè jókòó níbí?** (May I sit here?). In speech **Ṣé o** often contracts to **Ṣó o**, as in the attested request **Ṣó o lè ṣàlàyé ẹ̀ fún mi?** (Can you explain it to me?).",
    "**Ó dára láti** + verb (it is good to …) gives general advice without naming anyone; with **máa ń** it says what is often best: **Ó má ń dára láti lo asojú …** (It is often better to use an agent …). Another corpus sentence: **Omi ẹ̀rọ agbègbè dára láti mu, ṣùgbọ́n omi inú ìgò rọrùn láti rí tí o bá bẹ̀rù** (The local tap water is safe to drink, but bottled water is easy to find if you are worried)."
   ],
   "ex": [
    [
     "Ẹ̀gbẹ́ táa máa fi sùn lálẹ́, kò yẹ ká fi gbọgbẹ́ lọ́ọ̀sán.",
     "The side you will lie on at night, you should not injure during the day (proverb)."
    ],
    [
     "Omi ẹ̀rọ agbègbè dára láti mu, ṣùgbọ́n omi inú ìgò rọrùn láti rí tí o bá bẹ̀rù.",
     "The local tap water is safe to drink, but bottled water is easy to find if you are worried."
    ],
    [
     "Ó yẹ kí o sinmi, kí o sì mu omi púpọ̀.",
     "You should rest and drink plenty of water."
    ],
    [
     "Ṣé ó yẹ kí iṣẹ́ láti ilé di ohun tó wọ́pọ̀?",
     "Should working from home become the norm?"
    ],
    [
     "Ó má ń dára láti lo asojú tó má ń gba ààyè ìrìn àjò tó fara pẹ́ tìrẹ.",
     "It is often better to use an agent who regularly books trips like yours."
    ],
    [
     "Ṣó o lè ṣàlàyé ẹ̀ fún mi?",
     "Can you explain it to me?"
    ]
   ],
   "drills": [
    [
     "Advise a friend in Yoruba: You should rest.",
     [
      "Ó yẹ kí o sinmi."
     ]
    ],
    [
     "Warn a friend in Yoruba: You should not walk alone late at night.",
     [
      "Kò yẹ kí o rìn nìkan ní òru."
     ]
    ],
    [
     "Ask permission in Yoruba: May I sit here?",
     [
      "Ṣé mo lè jókòó níbí?"
     ]
    ],
    [
     "Ask a friend in Yoruba, with the spoken contraction Ṣó o: Can you explain it to me?",
     [
      "Ṣó o lè ṣàlàyé ẹ̀ fún mi?"
     ]
    ],
    [
     "Ask in Yoruba: Should working from home become the norm?",
     [
      "Ṣé ó yẹ kí iṣẹ́ láti ilé di ohun tó wọ́pọ̀?"
     ]
    ],
    [
     "Rewrite with the contracted form of kí a: Kò yẹ kí a fi gbọgbẹ́ lọ́ọ̀sán.",
     [
      "Kò yẹ ká fi gbọgbẹ́ lọ́ọ̀sán."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ìmọ̀ràn fún arìnrìnàjò",
   "lines": [
    [
     "A",
     "Mo máa lọ sí Èkó ní ọ̀sẹ̀ tó ń bọ̀. Kí ni ìmọ̀ràn rẹ?",
     "I am going to Lagos next week. What is your advice?"
    ],
    [
     "B",
     "Ó yẹ kí o ra tíkẹ̀ẹ̀tì ní ọjọ́ díẹ̀ sílẹ̀.",
     "You should buy your ticket a few days in advance."
    ],
    [
     "A",
     "Ṣé mo lè mu omi ẹ̀rọ níbẹ̀?",
     "Can I drink the tap water there?"
    ],
    [
     "B",
     "Ó dára láti mu omi inú ìgò.",
     "It is better to drink bottled water."
    ],
    [
     "A",
     "Ṣé mo lè rìn ní òru?",
     "Can I walk around late at night?"
    ],
    [
     "B",
     "Kò yẹ kí o rìn nìkan ní òru.",
     "You should not walk alone late at night."
    ],
    [
     "A",
     "O ṣé.",
     "Thanks."
    ],
    [
     "B",
     "Máa rọra o!",
     "Take care!"
    ]
   ],
   "qs": [
    {
     "q": "When should A buy the ticket?",
     "a": [
      "A few days in advance",
      "A few days before"
     ]
    },
    {
     "q": "What water does B recommend?",
     "a": [
      "Bottled water"
     ]
    },
    {
     "q": "What should A not do at night?",
     "a": [
      "Walk alone",
      "Walk around alone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is visiting your town for the first time. Write them a short message of advice: what they should do, what they should not do, and what they may do.",
   "sub": "At least one ó yẹ kí, one kò yẹ kí, one ó dára láti and one lè, with a friendly opening.",
   "use": [
    "ìmọ̀ràn",
    "ṣọ́ra",
    "lè"
   ],
   "model": [
    "Ọ̀rẹ́ mi, inú mi dùn pé o máa wá sí Ìbàdàn. Ìmọ̀ràn mi nìyí: ó yẹ kí o ra tíkẹ̀ẹ̀tì ní ọjọ́ díẹ̀ sílẹ̀. Ó dára láti mu omi inú ìgò. Kò yẹ kí o rìn nìkan ní òru, kí o sì ṣọ́ra ní ọjà. O lè dúró sí ilé mi tí o bá fẹ́.",
    "The model moves from advice to warning to an offer, using each of the unit's forms once."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kíkọ́, lílo, ìrìnàjò: nouns from verbs",
  "goal": "Recognise and build abstract and action nouns from verbs, and use them as subjects and objects.",
  "can": [
   "Make action nouns by reduplication: kọ́ → kíkọ́, lo → lílo, ra → ríra",
   "Recognise abstract nouns in ì-: ìrìnàjò, ìwádìí, ìrírí",
   "Name the doer with a- and olù-: arìnrìnàjò, akẹ́kọ̀ọ́, olùkọ́"
  ],
  "words": [
   [
    "kíkọ́",
    "learning",
    "n"
   ],
   [
    "lílo",
    "using, use",
    "n"
   ],
   [
    "ríra",
    "buying",
    "n"
   ],
   [
    "wíwá",
    "coming; finding, the find",
    "n"
   ],
   [
    "kíkà",
    "reading",
    "n"
   ],
   [
    "ṣíṣe",
    "doing, making",
    "n"
   ],
   [
    "gbígbé",
    "carrying; living",
    "n"
   ],
   [
    "ìwádìí",
    "research, investigation",
    "n"
   ],
   [
    "akẹ́kọ̀ọ́",
    "student, learner",
    "n"
   ],
   [
    "àǹfààní",
    "benefit, opportunity",
    "n"
   ],
   [
    "ìrànlọ́wọ́",
    "help",
    "n"
   ],
   [
    "sùúrù",
    "patience",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: kíkọ́, lílo and nouns in ì- and a-",
   "summary": "Copy the verb's first consonant with a high-tone í to make an action noun: kọ́ (learn) → kíkọ́ (learning), as in Kíkọ́ èdè tuntun gba àkókò (Learning a new language takes time).",
   "body": [
    "Yoruba uses little affixation (WALS), but it makes action nouns very productively by repeating the verb's first consonant with a high-tone **í**: **kọ́ → kíkọ́**, **lo → lílo**, **ra → ríra**, **wá → wíwá**, **ṣe → ṣíṣe**, **gbé → gbígbé**. The corpus has **Wíwá náà** (the find) as the subject of a news sentence, speaks of **kíkọ orin** (the singing of songs, from **kọ** sing), and warns that sanctions block **ríra ọkọ̀ ojú òfurufú tuntun** (the buying of new aircraft).",
    "The new noun behaves like any noun: it can be a subject, an object or follow a preposition, and the verb's own object still comes after it. A corpus sentence says a wreck was found **nípa lílo ROV** (by using an ROV), and another says you can make an indicator **pẹ̀lú lílo ohun ẹlẹ́rìndòdò pupa ti kábèjì** (using red cabbage juice); likewise **Kíkọ́ èdè tuntun gba àkókò** (Learning a new language takes time) and **Ríra ilé ní Èkó wọ́n gan-an** (Buying a house in Lagos is very expensive).",
    "The low-tone prefix **ì-** makes abstract nouns from verbs and verb phrases: **ìrìnàjò** (journey), **ìwádìí** (research), **ìrírí** (experience), as in the course's **mo sì fẹ́ ní ìrírí** (and I want to gain experience). These are ordinary nouns and take **náà**, **yìí** and possessives after them (WALS: Noun-Demonstrative).",
    "The prefixes **a-** and **olù-** name the person who does the action: **arìnrìnàjò** (traveller) beside **ìrìnàjò** (journey), **akẹ́kọ̀ọ́** (student, one who learns) beside **kíkọ́** (learning), and **olùkọ́** (teacher)."
   ],
   "ex": [
    [
     "Kíkọ́ èdè tuntun gba àkókò.",
     "Learning a new language takes time."
    ],
    [
     "Wíwá náà tún fúni lóyẹ sí ìtànkálè ti àwọn ìyé nínú ẹyẹ.",
     "The find also gives insight into the evolution of feathers in birds."
    ],
    [
     "Látàrí Àwòrán abẹ́ òkun, wọn ṣe àwárí ìjànbá náà nípa lílo ROV.",
     "Following seabed mapping, the wreck was found using an ROV."
    ],
    [
     "Eléyìí ni à ń pè ní pH apòògùn. O lè se asàmì pẹ̀lú lílo ohun ẹlẹ́rìndòdò pupa ti kábèjì.",
     "This is called a chemical's pH. You can make an indicator using red cabbage juice."
    ],
    [
     "Lẹ́yìn náà, Lakkha Singh ni ó gba ìdarí kíkọ orin bhajans.",
     "Then Lakkha Singh took the lead in singing the bhajans."
    ],
    [
     "Akẹ́kọ̀ọ́ ni mí, olùkọ́ sì ni ẹ̀gbọ́n mi.",
     "I am a student, and my older sibling is a teacher."
    ]
   ],
   "drills": [
    [
     "Make the action noun from kọ́ (learn).",
     [
      "kíkọ́"
     ]
    ],
    [
     "Make the action noun from ra (buy).",
     [
      "ríra"
     ]
    ],
    [
     "Make the action noun from lo (use).",
     [
      "lílo"
     ]
    ],
    [
     "Say in Yoruba: Learning a new language takes time.",
     [
      "Kíkọ́ èdè tuntun gba àkókò."
     ]
    ],
    [
     "Give the Yoruba word for 'student', the person who learns.",
     [
      "akẹ́kọ̀ọ́"
     ]
    ],
    [
     "Give the Yoruba noun for 'patience'.",
     [
      "sùúrù"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kíkọ́ èdè Yorùbá",
   "lines": [
    [
     "A",
     "Báwo ni kíkọ́ èdè Yorùbá ṣe ń lọ?",
     "How is learning Yoruba going?"
    ],
    [
     "B",
     "Ó ń lọ dáadáa, ṣùgbọ́n kíkọ́ àwọn ohùn kò rọrùn.",
     "It is going well, but learning the tones is not easy."
    ],
    [
     "A",
     "Ṣé o máa ń lo ẹ̀rọ ayélujára?",
     "Do you use the internet?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni, lílo fídíò ń ràn mí lọ́wọ́ gan-an.",
     "Yes, using videos helps me a lot."
    ],
    [
     "A",
     "Kíkà ìwé ńkọ́?",
     "What about reading books?"
    ],
    [
     "B",
     "Kíkà rọrùn ju kíkọ lọ fún mi.",
     "For me reading is easier than writing."
    ],
    [
     "A",
     "Ìrírí tó dára ni. Ó gba sùúrù, ṣùgbọ́n o máa mọ̀ ọ́n.",
     "It is a good experience. It takes patience, but you will know it."
    ]
   ],
   "qs": [
    {
     "q": "What does B find difficult?",
     "a": [
      "Learning the tones",
      "The tones"
     ]
    },
    {
     "q": "What helps B a lot?",
     "a": [
      "Using videos",
      "Videos"
     ]
    },
    {
     "q": "Which is easier for B, reading or writing?",
     "a": [
      "Reading"
     ]
    }
   ]
  },
  "text": {
   "title": "Kíkọ́ èdè tuntun",
   "kind": "Opinion",
   "paras": [
    [
     "Kíkọ́ èdè tuntun kì í ṣe ohun tó rọrùn, ṣùgbọ́n ó ní àǹfààní púpọ̀. Lílo èdè náà ojoojúmọ́ ló ń ṣe ìrànlọ́wọ́ jùlọ.",
     "Learning a new language is not easy, but it has many benefits. Using the language every day is what helps most."
    ],
    [
     "Kíkà ìwé àti wíwo fídíò máa ń kọ́ akẹ́kọ̀ọ́ ní ọ̀rọ̀ tuntun. Ṣùgbọ́n sísọ èdè náà pẹ̀lú àwọn ènìyàn ló dára jùlọ.",
     "Reading books and watching videos teach a learner new words. But speaking the language with people is best."
    ],
    [
     "Ìrìnàjò sí ìlú tí wọ́n ti ń sọ èdè náà tún jẹ́ ìrírí tó dára. Lójú tèmi, akẹ́kọ̀ọ́ gbọ́dọ̀ ní sùúrù.",
     "A trip to a town where the language is spoken is also a good experience. In my view, a learner must be patient."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what helps most?",
     "a": [
      "Using the language every day",
      "Daily use of the language"
     ]
    },
    {
     "q": "What is best, according to the second paragraph?",
     "a": [
      "Speaking the language with people",
      "Speaking it with people"
     ]
    },
    {
     "q": "What must a learner have?",
     "a": [
      "Patience"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Látàrí, fún ìdí èyí: cause and effect",
  "goal": "Explain what caused an event and what followed from it, within and across sentences.",
  "can": [
   "Name a cause with látàrí + noun and ask Kí ló fa …?",
   "Say what something brought about with fa and mú kí",
   "Link a result sentence with fún ìdí èyí and name it with àbájáde"
  ],
  "words": [
   [
    "látàrí",
    "because of, as a result of",
    "prep"
   ],
   [
    "fa",
    "cause, bring about",
    "v"
   ],
   [
    "okùnfà",
    "cause",
    "n"
   ],
   [
    "àbájáde",
    "result, outcome",
    "n"
   ],
   [
    "fún ìdí èyí",
    "for this reason",
    "phrase"
   ],
   [
    "ìdí",
    "reason",
    "n"
   ],
   [
    "ìjàmbá",
    "accident",
    "n"
   ],
   [
    "mú kí",
    "make (something happen)",
    "phrase"
   ],
   [
    "bàjẹ́",
    "be damaged, go bad",
    "v"
   ],
   [
    "ọ̀nà",
    "road, way",
    "n"
   ],
   [
    "ṣẹlẹ̀",
    "happen",
    "v"
   ],
   [
    "pẹ́",
    "be late, take long",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: látàrí, fa, mú kí, fún ìdí èyí",
   "summary": "Name a cause with látàrí + noun: Ọ̀nà náà ti bàjẹ́ látàrí òjò (The road is damaged because of the rain).",
   "body": [
    "**Látàrí** + noun gives the cause inside one sentence, like 'because of'. Since Yoruba uses prepositions (WALS), it comes before the noun: **Abẹ́rẹ́ onírin fò lórí omi látàrí ọwọ́ lílé ojú omi** (The steel needle floats on the water because of surface tension). When the cause is a whole clause, use **nítorí pé**, which you already know.",
    "**Fa** (cause, bring about) makes the cause the subject: **Ìwà àìbìkítà ènìyàn lè fa ìjàǹbá iná lórí oko** (Human carelessness can cause fires on farms; **ìjàǹbá** is another spelling of **ìjàmbá**). Put the cause in focus with **ló** (ni + ó) to answer **Kí ló fa …?** (What caused …?): **Òjò ló fa ìjàmbá náà** (It was the rain that caused the accident). A corpus news sentence focuses the cause the same way with **ni**: **Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà** (It was bile duct cancer that they announced had caused the death). The noun **okùnfà** means 'cause': a corpus sentence calls fatigue the **okùnfà** of many deaths.",
    "**Mú kí** + clause means 'make something happen': **Ìjàmbá náà mú kí ọkọ̀ pọ̀ lójú ọ̀nà** (The accident caused heavy traffic on the road). A corpus sentence says a new test **le è tètè mú kí wọn tètè mọ nípa jẹjẹrẹ** (may bring early detection of cancer).",
    "Across sentences, **fún ìdí èyí** (for this reason) opens the result. A corpus sentence says a building now serves as the main market, **fún ìdí èyí, oríṣìíríṣìí nǹkan ni ó ń lọ níbẹ̀ tọ̀sán-tòru** (for this reason, all sorts of things go on there day and night). **Àbájáde** names the result: **Àbájáde rẹ̀ ni pé …** (Its result is that …)."
   ],
   "ex": [
    [
     "Abẹ́rẹ́ onírin fò lórí omi látàrí ọwọ́ lílé ojú omi.",
     "The steel needle floats on the water because of surface tension."
    ],
    [
     "Gẹ́gẹ́ bí àwọn ìjábọ̀, ilé kan ní òpópónà Macbeth gbiná látàrí gáàsì afẹ́fẹ́ tó jò.",
     "According to reports, a building on Macbeth Street caught fire because of a gas leak."
    ],
    [
     "Ìwà àìbìkítà ènìyàn lè fa ìjàǹbá iná lórí oko",
     "Human carelessness can cause fires on farms."
    ],
    [
     "Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà.",
     "It was bile duct cancer that they announced as the cause of death."
    ],
    [
     "Òjò rọ̀ ní gbogbo òru, fún ìdí èyí, ọ̀nà náà ti bàjẹ́.",
     "It rained all night; for this reason the road is damaged."
    ]
   ],
   "drills": [
    [
     "Ask in Yoruba: What caused the accident?",
     [
      "Kí ló fa ìjàmbá náà?"
     ]
    ],
    [
     "Answer in Yoruba, focusing the cause: It was the rain that caused the accident.",
     [
      "Òjò ló fa ìjàmbá náà.",
      "Òjò ni ó fa ìjàmbá náà."
     ]
    ],
    [
     "Which word means 'because of' before a noun?",
     [
      "látàrí"
     ]
    ],
    [
     "Say in Yoruba, with lè fa: Human carelessness can cause fires on farms.",
     [
      "Ìwà àìbìkítà ènìyàn lè fa ìjàǹbá iná lórí oko"
     ]
    ],
    [
     "Which phrase opens a result sentence and means 'for this reason'?",
     [
      "fún ìdí èyí"
     ]
    ],
    [
     "Say in Yoruba, with mú kí: The accident caused heavy traffic on the road.",
     [
      "Ìjàmbá náà mú kí ọkọ̀ pọ̀ lójú ọ̀nà."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kí ló dé tí o fi pẹ́?",
   "lines": [
    [
     "A",
     "Kí ló dé tí o fi pẹ́ lónìí?",
     "Why are you late today?"
    ],
    [
     "B",
     "Ìjàmbá kan ṣẹlẹ̀ lójú ọ̀nà, ó sì mú kí ọkọ̀ pọ̀ gan-an.",
     "An accident happened on the road, and it caused a lot of traffic."
    ],
    [
     "A",
     "Kí ló fa ìjàmbá náà?",
     "What caused the accident?"
    ],
    [
     "B",
     "Wọ́n ní òjò ló fà á. Ọ̀nà náà ti bàjẹ́ látàrí òjò.",
     "They say the rain caused it. The road is damaged because of the rain."
    ],
    [
     "A",
     "Fún ìdí èyí, ó yẹ kí ìjọba tún ọ̀nà náà ṣe.",
     "For this reason, the government should repair the road."
    ],
    [
     "B",
     "Òótọ́ ni. Àbájáde rẹ̀ ni pé gbogbo wa ń pẹ́ síbi iṣẹ́.",
     "That's true. The result is that we are all late for work."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "An accident caused traffic",
      "Because of an accident",
      "Traffic"
     ]
    },
    {
     "q": "What caused the accident?",
     "a": [
      "The rain",
      "Rain"
     ]
    },
    {
     "q": "What does A think the government should do?",
     "a": [
      "Repair the road",
      "Fix the road"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report about a problem in your town, such as a damaged road or heavy traffic: what causes it, what its results are, and what should be done.",
   "sub": "A cause with látàrí or … ló fa, a result linked with fún ìdí èyí or àbájáde, and a recommendation with ó yẹ kí.",
   "use": [
    "látàrí",
    "àbájáde",
    "fa"
   ],
   "model": [
    "Ọ̀nà tó lọ sí ọjà wa ti bàjẹ́ látàrí òjò. Òjò tó pọ̀ ló fa ìṣòro yìí. Fún ìdí èyí, ọkọ̀ máa ń pọ̀ lójú ọ̀nà náà ní òwúrọ̀. Àbájáde rẹ̀ ni pé àwọn ọmọ máa ń pẹ́ sí ilé ẹ̀kọ́. Ó yẹ kí ìjọba tún ọ̀nà náà ṣe kí ìgbà òjò tó dé.",
    "The model moves from cause to result to recommendation, linking each step with a different connector."
   ]
  }
 }
]);
