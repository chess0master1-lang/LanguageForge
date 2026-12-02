import { advBlock } from './_adv.js';

// Thai B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TH = advBlock('th', 27, [
 {
  "level": "B1",
  "title": "หลัง, ขณะ, จนถึง: putting events in order",
  "goal": "Tell what happened in order, what happened at the same time, and how long something lasted.",
  "can": [
   "Order events with หลัง (after) and finish a step with เสร็จแล้ว",
   "Say what happened at the same time with ขณะ (while)",
   "Mark an end point with จนถึง (until)"
  ],
  "words": [
   [
    "หลัง",
    "after",
    "prep",
    "lǎng"
   ],
   [
    "ขณะ",
    "while",
    "conj",
    "khà-nà"
   ],
   [
    "จนถึง",
    "until",
    "prep",
    "jon thǔeng"
   ],
   [
    "สักพัก",
    "for a while",
    "adv",
    "sàk phák"
   ],
   [
    "เลิกเรียน",
    "to finish school for the day",
    "v",
    "lôek rian"
   ],
   [
    "อาหารเช้า",
    "breakfast",
    "n",
    "aa-hǎan cháo"
   ],
   [
    "เดินป่า",
    "to hike",
    "v",
    "doen pàa"
   ],
   [
    "ร้องเพลง",
    "to sing",
    "v",
    "rórng phleng"
   ],
   [
    "ไปรับ",
    "to pick (someone) up",
    "v",
    "pai ráp"
   ],
   [
    "ออกไป",
    "to go out, to leave",
    "v",
    "òrk pai"
   ],
   [
    "เสร็จ",
    "finished, done",
    "v",
    "sèt"
   ],
   [
    "ตื่น",
    "to wake up, to get up",
    "v",
    "tùen"
   ],
   [
    "ตอนเช้า",
    "in the morning",
    "n",
    "torn cháo"
   ],
   [
    "รดน้ำ",
    "to water (plants)",
    "v",
    "rót náam"
   ]
  ],
  "grammar": {
   "title": "Ordering events: หลัง, ขณะ, จนถึง",
   "summary": "Time words go before the event they mark: ทอมออกไปหลังอาหารเช้า (Tom left after breakfast).",
   "body": [
    "Thai verbs never change for tense (WALS: no past tense, no tense-aspect inflection), so the order of events is carried by time words. **หลัง** (lǎng, after) goes directly before a noun or an event: **ทอมออกไปหลังอาหารเช้า** — Tom left after breakfast; **ผมจะไปรับคุณหลังเลิกเรียน** — I'll pick you up after school.",
    "**ขณะ** (khà-nà, while) introduces an event happening at the same time as the main one. In **เราร้องเพลงขณะเดินป่า** — We sang while hiking — the subject เรา is not repeated before the second verb, because pronoun subjects are optional in Thai (WALS).",
    "**จนถึง** (jon thǔeng, until) marks the end point of a period and comes before the time word: **เราจะอยู่ที่นี่จนถึงวันจันทร์** — We'll stay here until Monday. For an activity that has gone on for some time, the attested sentence **ฉันเรียนภาษาฝรั่งเศสมาสักพักแล้ว** — I studied French for a while — puts **มา** after the verb phrase, then **สักพัก** (for a while), then **แล้ว**.",
    "To close one step before the next, add **เสร็จแล้ว** (sèt láew, finished) after the action: **ฉันรดน้ำดอกไม้เสร็จแล้ว** — I've finished watering the flowers. A story can then move on with หลัง: first the step that is เสร็จแล้ว, then what came after it."
   ],
   "ex": [
    [
     "ทอมออกไปหลังอาหารเช้า",
     "thom òrk pai lǎng aa-hǎan cháo — Tom left after breakfast."
    ],
    [
     "ผมจะไปรับคุณหลังเลิกเรียน",
     "phǒm jà pai ráp khun lǎng lôek rian — I'll pick you up after school."
    ],
    [
     "เราร้องเพลงขณะเดินป่า",
     "rao rórng phleng khà-nà doen pàa — We sang while hiking."
    ],
    [
     "เราจะอยู่ที่นี่จนถึงวันจันทร์",
     "rao jà yùu thîi-nîi jon thǔeng wan jan — We'll stay here until Monday."
    ],
    [
     "ฉันรดน้ำดอกไม้เสร็จแล้ว",
     "chǎn rót náam dòrk-máai sèt láew — I've finished watering the flowers."
    ],
    [
     "ในตอนเช้าทอมตื่นแต่เช้า",
     "nai torn cháo thom tùen tàe cháo — Tom gets up early in the morning."
    ]
   ],
   "drills": [
    [
     "Say in Thai: Tom left after breakfast.",
     [
      "ทอมออกไปหลังอาหารเช้า"
     ]
    ],
    [
     "Say in Thai: We sang while hiking.",
     [
      "เราร้องเพลงขณะเดินป่า"
     ]
    ],
    [
     "Say in Thai: We'll stay here until Monday.",
     [
      "เราจะอยู่ที่นี่จนถึงวันจันทร์"
     ]
    ],
    [
     "Say in Thai: I'll pick you up after school.",
     [
      "ผมจะไปรับคุณหลังเลิกเรียน",
      "ฉันจะไปรับคุณหลังเลิกเรียน"
     ]
    ],
    [
     "Say in Thai: I've finished watering the flowers.",
     [
      "ฉันรดน้ำดอกไม้เสร็จแล้ว",
      "ผมรดน้ำดอกไม้เสร็จแล้ว"
     ]
    ],
    [
     "Say in Thai: I studied French for a while.",
     [
      "ฉันเรียนภาษาฝรั่งเศสมาสักพักแล้ว",
      "ผมเรียนภาษาฝรั่งเศสมาสักพักแล้ว"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ทอมไปไหน",
   "lines": [
    [
     "A",
     "คุณและทอมกำลังทำอะไรอยู่",
     "khun láe thom kam-lang tham à-rai yùu — What are you and Tom up to?"
    ],
    [
     "B",
     "ฉันรดน้ำดอกไม้เสร็จแล้ว ทอมออกไปหลังอาหารเช้า",
     "chǎn rót náam dòrk-máai sèt láew. thom òrk pai lǎng aa-hǎan cháo — I've finished watering the flowers. Tom left after breakfast."
    ],
    [
     "A",
     "ทอมจะกลับมาเมื่อไร",
     "thom jà klàp maa mûea-rai — When will Tom come back?"
    ],
    [
     "B",
     "เขาจะอยู่ที่นั่นจนถึงวันจันทร์",
     "kháo jà yùu thîi-nân jon thǔeng wan jan — He'll stay there until Monday."
    ],
    [
     "A",
     "ผมจะไปรับคุณหลังเลิกเรียนนะ",
     "phǒm jà pai ráp khun lǎng lôek rian ná — I'll pick you up after school, OK?"
    ],
    [
     "B",
     "ขอบคุณค่ะ ฉันจะรอที่นี่",
     "khòrp-khun khâ. chǎn jà ror thîi-nîi — Thank you. I'll wait here."
    ]
   ],
   "qs": [
    {
     "q": "When did Tom leave?",
     "a": [
      "After breakfast"
     ]
    },
    {
     "q": "Until when will Tom stay there?",
     "a": [
      "Until Monday",
      "Monday"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "เพิ่ง, ยัง, หรือยัง: results so far",
  "goal": "Say what has just happened, what has already happened and what has not happened yet.",
  "can": [
   "Report a result with แล้ว and a fresh event with เพิ่ง",
   "Ask 'yet?' with หรือยัง and answer with ยัง … ไม่",
   "Say 'still' with ยัง … อยู่"
  ],
  "words": [
   [
    "เพิ่ง",
    "just (a moment ago)",
    "adv",
    "phôeng"
   ],
   [
    "มาถึง",
    "to arrive",
    "v",
    "maa thǔeng"
   ],
   [
    "หรือยัง",
    "yet? (question ending)",
    "particle",
    "rǔe yang"
   ],
   [
    "ยัง",
    "still; (with ไม่) not yet",
    "adv",
    "yang"
   ],
   [
    "พยายาม",
    "to try",
    "v",
    "phá-yaa-yaam"
   ],
   [
    "พร้อม",
    "ready",
    "adj",
    "phrórm"
   ],
   [
    "กุญแจ",
    "key",
    "n",
    "kun-jae"
   ],
   [
    "ทำหาย",
    "to lose (something)",
    "v",
    "tham hǎai"
   ],
   [
    "เปลี่ยน",
    "to change",
    "v",
    "plìan"
   ],
   [
    "แถวนี้",
    "around here",
    "adv",
    "thǎew níi"
   ],
   [
    "มองหา",
    "to look for",
    "v",
    "morng hǎa"
   ],
   [
    "เจอ",
    "to find, to come across",
    "v",
    "joe"
   ]
  ],
  "grammar": {
   "title": "Results so far: แล้ว, เพิ่ง, ยัง … ไม่",
   "summary": "เพิ่ง before the verb means 'just now': เขาเพิ่งมาถึง (He's just arrived).",
   "body": [
    "Thai shows that a result is now in place with **แล้ว** (láew) at the end of the clause; the verb itself never changes (WALS: no tense-aspect inflection). Compare **ผมพยายามแล้ว** — I've already tried — and **แผนของเราเปลี่ยนไปแล้ว** — Our plans have changed.",
    "**เพิ่ง** (phôeng) goes before the verb and says the event happened only a moment ago: **เขาเพิ่งมาถึง** — He's just arrived.",
    "To ask whether something has happened yet, end the sentence with **หรือยัง** (rǔe yang): **พวกเขามาถึงหรือยัง?** — Have they arrived yet? A 'not yet' answer puts **ยัง** before the verb phrase and **ไม่** before the result: **เขายังมาไม่ถึง** — He hasn't arrived yet (ยัง + มา + ไม่ + ถึง). With a single adjective, ยังไม่ comes straight before it: **ทอมยังไม่พร้อม** — Tom isn't ready yet.",
    "**ยัง** without ไม่ means 'still', and **อยู่** at the end shows the state continuing: **ทอมยังตื่นอยู่ไหม?** — Is Tom still awake?"
   ],
   "ex": [
    [
     "เขาเพิ่งมาถึง",
     "kháo phôeng maa thǔeng — He's just arrived."
    ],
    [
     "ผมพยายามแล้ว",
     "phǒm phá-yaa-yaam láew — I've already tried."
    ],
    [
     "แผนของเราเปลี่ยนไปแล้ว",
     "phǎen khǒrng rao plìan pai láew — Our plans have changed."
    ],
    [
     "พวกเขามาถึงหรือยัง?",
     "phûak-kháo maa thǔeng rǔe yang? — Have they arrived yet?"
    ],
    [
     "เขายังมาไม่ถึง",
     "kháo yang maa mâi thǔeng — He hasn't arrived yet."
    ],
    [
     "ทอมยังไม่พร้อม",
     "thom yang mâi phrórm — Tom isn't ready yet."
    ]
   ],
   "drills": [
    [
     "Say in Thai: He's just arrived.",
     [
      "เขาเพิ่งมาถึง"
     ]
    ],
    [
     "Ask in Thai: Have they arrived yet?",
     [
      "พวกเขามาถึงหรือยัง"
     ]
    ],
    [
     "Say in Thai: He hasn't arrived yet.",
     [
      "เขายังมาไม่ถึง"
     ]
    ],
    [
     "Say in Thai: Tom isn't ready yet.",
     [
      "ทอมยังไม่พร้อม"
     ]
    ],
    [
     "Say in Thai: I've already tried.",
     [
      "ผมพยายามแล้ว",
      "ฉันพยายามแล้ว"
     ]
    ],
    [
     "Say in Thai: Our plans have changed.",
     [
      "แผนของเราเปลี่ยนไปแล้ว"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "กุญแจหายไปไหน",
   "lines": [
    [
     "A",
     "ฉันทำกุญแจของฉันหายไปแถวนี้",
     "chǎn tham kun-jae khǒrng chǎn hǎai pai thǎew níi — I lost my key somewhere around here."
    ],
    [
     "B",
     "คุณหาในรถแล้วหรือยัง",
     "khun hǎa nai rót láew rǔe yang — Have you looked in the car yet?"
    ],
    [
     "A",
     "ฉันพยายามแล้ว",
     "chǎn phá-yaa-yaam láew — I've already tried."
    ],
    [
     "B",
     "ทอมเพิ่งมาถึง บางทีเขาอาจช่วยเราหาได้",
     "thom phôeng maa thǔeng. baang-thii kháo àat chûai rao hǎa dâai — Tom has just arrived. Maybe he can help us find it."
    ],
    [
     "A",
     "ฉันเจอสิ่งที่ฉันกำลังมองหา",
     "chǎn joe sìng thîi chǎn kam-lang morng hǎa — I found what I was looking for!"
    ],
    [
     "B",
     "ดีใจด้วย",
     "dii-jai dûai — I'm glad for you."
    ]
   ],
   "qs": [
    {
     "q": "What did A lose?",
     "a": [
      "Her key",
      "A key",
      "The key"
     ]
    },
    {
     "q": "Who has just arrived?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "มีแผนจะ: plans and hopes",
  "goal": "Ask about and describe plans, and express hopes about what others will do.",
  "can": [
   "Talk about plans with จะ and มีแผนจะ",
   "Express a hope with หวังว่า … จะ",
   "Say what you want to do with อยาก and 'not either' with เหมือนกัน"
  ],
  "words": [
   [
    "แผน",
    "plan",
    "n",
    "phǎen"
   ],
   [
    "หวังว่า",
    "to hope that, to wish that",
    "v",
    "wǎng wâa"
   ],
   [
    "ต้นเดือนหน้า",
    "the beginning of next month",
    "n",
    "tôn duean nâa"
   ],
   [
    "วันอาทิตย์หน้า",
    "next Sunday",
    "n",
    "wan aa-thít nâa"
   ],
   [
    "กลับมา",
    "to come back",
    "v",
    "klàp maa"
   ],
   [
    "สอน",
    "to teach",
    "v",
    "sǒrn"
   ],
   [
    "วิธี",
    "way, method, how to",
    "n",
    "wí-thii"
   ],
   [
    "ตกปลา",
    "to fish",
    "v",
    "tòk plaa"
   ],
   [
    "เหมือนกัน",
    "likewise; (after a negative) either",
    "adv",
    "mǔean kan"
   ],
   [
    "อยาก",
    "to want to",
    "v",
    "yàak"
   ],
   [
    "เก่ง",
    "good at, skilled",
    "adj",
    "kèng"
   ],
   [
    "ด้วย",
    "too, along",
    "adv",
    "dûai"
   ]
  ],
  "grammar": {
   "title": "Plans and hopes: มีแผนจะ, หวังว่า … จะ",
   "summary": "A planned event takes จะ before the verb: พ่อจะกลับมาต้นเดือนหน้า (My father will return at the beginning of next month).",
   "body": [
    "Thai has no inflectional future (WALS); a planned or expected event takes **จะ** (jà) before the verb, and the time expression usually comes at the end: **พ่อจะกลับมาต้นเดือนหน้า** — My father will return at the beginning of next month; **ผมจะสอนวิธีตกปลาให้คุณวันอาทิตย์หน้า** — I will teach you how to fish next Sunday.",
    "To ask about someone's plans, use **มีแผนจะ** + verb: **พรุ่งนี้คุณมีแผนจะทำอะไรไหม?** — Do you have any plans for tomorrow? Here the time word พรุ่งนี้ opens the question and ไหม closes it.",
    "A hope about someone else takes **หวังว่า** + a clause with **จะ**: **ฉันหวังว่าคุณจะมากับเราได้** — I wish you could come with us. **ได้** at the end adds 'be able to'.",
    "A plan that depends on someone else combines ถ้า … ก็ with จะ, and **เหมือนกัน** after a negative means 'either': **ถ้าพรุ่งนี้คุณไม่ไปตกปลา ผมก็จะไม่ไปเหมือนกัน** — If you do not go fishing tomorrow, I will not either. For your own wish, **อยาก** + verb: **ฉันเหนื่อยและอยากไปนอน** — I am tired and I want to go to bed."
   ],
   "ex": [
    [
     "พ่อจะกลับมาต้นเดือนหน้า",
     "phâw jà klàp maa tôn duean nâa — My father will return at the beginning of next month."
    ],
    [
     "พรุ่งนี้คุณมีแผนจะทำอะไรไหม?",
     "phrûng-níi khun mii phǎen jà tham à-rai mái? — Do you have any plans for tomorrow?"
    ],
    [
     "ฉันหวังว่าคุณจะมากับเราได้",
     "chǎn wǎng wâa khun jà maa kàp rao dâai — I wish you could come with us."
    ],
    [
     "ผมจะสอนวิธีตกปลาให้คุณวันอาทิตย์หน้า",
     "phǒm jà sǒrn wí-thii tòk plaa hâi khun wan aa-thít nâa — I will teach you how to fish next Sunday."
    ],
    [
     "ถ้าพรุ่งนี้คุณไม่ไปตกปลา ผมก็จะไม่ไปเหมือนกัน",
     "thâa phrûng-níi khun mâi pai tòk plaa, phǒm kâw jà mâi pai mǔean kan — If you do not go fishing tomorrow, I will not either."
    ],
    [
     "ฉันเหนื่อยและอยากไปนอน",
     "chǎn nùeai láe yàak pai norn — I am tired and I want to go to bed."
    ]
   ],
   "drills": [
    [
     "Ask in Thai: Do you have any plans for tomorrow?",
     [
      "พรุ่งนี้คุณมีแผนจะทำอะไรไหม"
     ]
    ],
    [
     "Say in Thai: My father will return at the beginning of next month.",
     [
      "พ่อจะกลับมาต้นเดือนหน้า"
     ]
    ],
    [
     "Say in Thai: I wish you could come with us.",
     [
      "ฉันหวังว่าคุณจะมากับเราได้",
      "ผมหวังว่าคุณจะมากับเราได้"
     ]
    ],
    [
     "Say in Thai (male speaker): I will teach you how to fish next Sunday.",
     [
      "ผมจะสอนวิธีตกปลาให้คุณวันอาทิตย์หน้า"
     ]
    ],
    [
     "Say in Thai: I am tired and I want to go to bed.",
     [
      "ฉันเหนื่อยและอยากไปนอน",
      "ผมเหนื่อยและอยากไปนอน"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "แผนพรุ่งนี้",
   "lines": [
    [
     "A",
     "พรุ่งนี้คุณมีแผนจะทำอะไรไหม?",
     "phrûng-níi khun mii phǎen jà tham à-rai mái? — Do you have any plans for tomorrow?"
    ],
    [
     "B",
     "ผมจะไปตกปลา คุณอยากไปด้วยไหม?",
     "phǒm jà pai tòk plaa. khun yàak pai dûai mái? — I'm going fishing. Do you want to come too?"
    ],
    [
     "A",
     "อยากไปค่ะ แต่ฉันตกปลาไม่ค่อยเก่ง",
     "yàak pai khâ, tàe chǎn tòk plaa mâi khôi kèng — I'd like to, but I'm not very good at fishing."
    ],
    [
     "B",
     "ผมจะสอนวิธีตกปลาให้คุณ",
     "phǒm jà sǒrn wí-thii tòk plaa hâi khun — I'll teach you how to fish."
    ],
    [
     "A",
     "ถ้าพรุ่งนี้ฝนตก เราก็จะไม่ไปใช่ไหม",
     "thâa phrûng-níi fǒn tòk, rao kâw jà mâi pai châi mái — If it rains tomorrow, we won't go, right?"
    ],
    [
     "B",
     "ใช่ ผมหวังว่าฝนจะไม่ตก",
     "châi. phǒm wǎng wâa fǒn jà mâi tòk — Right. I hope it doesn't rain."
    ]
   ],
   "qs": [
    {
     "q": "What is B going to do tomorrow?",
     "a": [
      "Go fishing",
      "Fishing"
     ]
    },
    {
     "q": "What will B do for A?",
     "a": [
      "Teach her how to fish",
      "Teach her to fish"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "คิดว่า: opinions and reasons",
  "goal": "Give and question opinions, disagree softly and ask for or point to reasons.",
  "can": [
   "Give an opinion with คิดว่า and disagree softly with ไม่คิดว่า",
   "Weigh an idea with ความคิดที่ดี and คุ้ม",
   "Ask for and point to reasons with เหตุผล and สำหรับ"
  ],
  "words": [
   [
    "ความคิด",
    "idea",
    "n",
    "khwaam-khít"
   ],
   [
    "เหตุผล",
    "reason",
    "n",
    "hèet-phǒn"
   ],
   [
    "คุ้ม",
    "worth it",
    "adj",
    "khúm"
   ],
   [
    "สมเหตุสมผล",
    "reasonable, making sense",
    "adj",
    "sǒm-hèet-sǒm-phǒn"
   ],
   [
    "ยุติธรรม",
    "fair",
    "adj",
    "yút-tì-tham"
   ],
   [
    "เรื่องจริง",
    "something true; a true story",
    "n",
    "rûeang jing"
   ],
   [
    "สำหรับ",
    "for; as far as … is concerned",
    "prep",
    "sǎm-ràp"
   ],
   [
    "ตำรวจ",
    "police",
    "n",
    "tam-rùat"
   ],
   [
    "คิดว่า",
    "to think that",
    "v",
    "khít wâa"
   ],
   [
    "ทุกคน",
    "everyone",
    "n",
    "thúk khon"
   ],
   [
    "ต้องการทราบ",
    "to want to know (polite)",
    "v",
    "tông-kaan sâap"
   ],
   [
    "อายุ",
    "age; to be … years old",
    "n",
    "aa-yú"
   ]
  ],
  "grammar": {
   "title": "Giving opinions: คิดว่า, ไม่คิดว่า and เหตุผล",
   "summary": "State a view with คิดว่า + a full clause: ตำรวจคิดว่าคุณเป็นคนทำ (The police think you did it).",
   "body": [
    "**คิดว่า** (khít wâa, think that) is followed by a complete clause, with no change in the verb: **ตำรวจคิดว่าคุณเป็นคนทำ** — The police think you did it. Because Thai verbs carry no tense, the same frame covers a past thought: **ผมคิดว่าคุณกำลังทำงาน** — I thought that you were working.",
    "To disagree softly, Thai negates the thinking verb, not the clause: **ผมไม่คิดว่าคุณจะชอบมัน** — I don't think you'd like it. ไม่ goes before คิด, as before any verb (WALS: the negative comes before the verb).",
    "Weigh an idea with **ความคิดที่ดี** (a good idea) and a question with **คุ้ม** (worth it): **เป็นความคิดที่ดีแต่มันจะคุ้มไหม** — It's a good idea, but is it worth it? Reject one with **ฉันบอกว่ามันไม่ใช่ความคิดที่ดี** — I said it wasn't a very good idea.",
    "Say whose view it is with **สำหรับ** (for): **นั่นดูไม่สมเหตุสมผลเลยสำหรับผม ไม่ยุติธรรมอย่างแน่นอน** — That didn't seem to make sense to me; it certainly wasn't fair. Ask for a reason with **เหตุผล**: **ฉันต้องการทราบเหตุผล** — I want to know the reason; point back to one with **นั่นเป็นเหตุผลที่** …: **นั่นเป็นเหตุผลที่ฉันมาที่นี่** — That's why I'm here."
   ],
   "ex": [
    [
     "ตำรวจคิดว่าคุณเป็นคนทำ",
     "tam-rùat khít wâa khun pen khon tham — The police think you did it."
    ],
    [
     "ผมไม่คิดว่าคุณจะชอบมัน",
     "phǒm mâi khít wâa khun jà chôrp man — I don't think you'd like it."
    ],
    [
     "เป็นความคิดที่ดีแต่มันจะคุ้มไหม",
     "pen khwaam-khít thîi dii tàe man jà khúm mái — It's a good idea, but is it worth it?"
    ],
    [
     "ฉันบอกว่ามันไม่ใช่ความคิดที่ดี",
     "chǎn bòrk wâa man mâi-châi khwaam-khít thîi dii — I said it wasn't a very good idea."
    ],
    [
     "ฉันต้องการทราบเหตุผล",
     "chǎn tông-kaan sâap hèet-phǒn — I want to know the reason."
    ],
    [
     "นั่นเป็นเหตุผลที่ฉันมาที่นี่",
     "nân pen hèet-phǒn thîi chǎn maa thîi-nîi — That's why I'm here."
    ]
   ],
   "drills": [
    [
     "Say in Thai (male speaker): I don't think you'd like it.",
     [
      "ผมไม่คิดว่าคุณจะชอบมัน"
     ]
    ],
    [
     "Say in Thai: The police think you did it.",
     [
      "ตำรวจคิดว่าคุณเป็นคนทำ"
     ]
    ],
    [
     "Say in Thai: I want to know the reason.",
     [
      "ฉันต้องการทราบเหตุผล",
      "ผมต้องการทราบเหตุผล"
     ]
    ],
    [
     "Say in Thai: That's why I'm here.",
     [
      "นั่นเป็นเหตุผลที่ฉันมาที่นี่",
      "นั่นเป็นเหตุผลที่ผมมาที่นี่"
     ]
    ],
    [
     "Say in Thai: It's a good idea, but is it worth it?",
     [
      "เป็นความคิดที่ดีแต่มันจะคุ้มไหม"
     ]
    ],
    [
     "Say in Thai: Everyone knows it's true.",
     [
      "ทุกคนรู้ว่ามันคือเรื่องจริง"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "มันจะคุ้มไหม",
   "lines": [
    [
     "A",
     "ผมคิดว่าเราควรซื้อบ้านหลังนี้",
     "phǒm khít wâa rao khuan súe bâan lǎng níi — I think we should buy this house."
    ],
    [
     "B",
     "เป็นความคิดที่ดีแต่มันจะคุ้มไหม",
     "pen khwaam-khít thîi dii tàe man jà khúm mái — It's a good idea, but is it worth it?"
    ],
    [
     "A",
     "ทำไมคุณคิดว่ามันไม่คุ้ม",
     "tham-mai khun khít wâa man mâi khúm — Why do you think it isn't worth it?"
    ],
    [
     "B",
     "บ้านหลังนี้อายุเกือบสามสิบปี",
     "bâan lǎng níi aa-yú kùeap sǎam-sìp pii — This house is nearly thirty years old."
    ],
    [
     "A",
     "แต่ราคาไม่แพง",
     "tàe raa-khaa mâi phaeng — But the price isn't high."
    ],
    [
     "B",
     "ฉันไม่คิดว่าคุณจะชอบมันในหน้าฝน",
     "chǎn mâi khít wâa khun jà chôrp man nai nâa fǒn — I don't think you'd like it in the rainy season."
    ]
   ],
   "qs": [
    {
     "q": "How old is the house?",
     "a": [
      "Nearly thirty years old",
      "Almost 30 years"
     ]
    },
    {
     "q": "Is B sure that buying the house is worth it?",
     "a": [
      "No",
      "She doubts it"
     ]
    }
   ]
  },
  "text": {
   "title": "นกเป็นไดโนเสาร์หรือเปล่า?",
   "kind": "Opinion",
   "paras": [
    [
     "นกเป็นไดโนเสาร์หรือเปล่า? คนจำนวนมากไม่คิดว่าพวกมันเป็นไดโนเสาร์ เพราะพวกมันมีขนและบินได้",
     "nók pen dai-noh-sǎo rǔe-plàao? khon jam-nuan mâak mâi khít wâa phûak-man pen dai-noh-sǎo, phrór phûak-man mii khǒn láe bin dâai — Are birds dinosaurs? Many people don't think of them as dinosaurs because they have feathers and can fly."
    ],
    [
     "ผมไม่คิดว่านั่นเป็นเหตุผลที่ดี นักวิทยาศาสตร์รู้ว่ามันคือเรื่องจริง",
     "phǒm mâi khít wâa nân pen hèet-phǒn thîi dii. nák-wít-thá-yaa-sàat rúu wâa man khue rûeang jing — I don't think that's a good reason. Scientists know it's true."
    ],
    [
     "สำหรับผม นี่ไม่ใช่ความคิดที่แปลก นกก็คือไดโนเสาร์นั่นเอง",
     "sǎm-ràp phǒm, nîi mâi-châi khwaam-khít thîi plàek. nók kâw khue dai-noh-sǎo nân-eeng — For me, this is not a strange idea. Birds are dinosaurs, after all."
    ]
   ],
   "qs": [
    {
     "q": "Why do many people not think of birds as dinosaurs?",
     "a": [
      "Because they have feathers and can fly",
      "They have feathers and fly"
     ]
    },
    {
     "q": "What is the writer's view?",
     "a": [
      "Birds are dinosaurs",
      "That birds are dinosaurs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend wants to buy something big (a house, a car, a trip). Write 80–150 words giving your opinion: say what you think with คิดว่า or ไม่คิดว่า, weigh whether it is worth it, and give at least one reason.",
   "sub": "A clear opinion with คิดว่า / ไม่คิดว่า, the word คุ้ม in a question or statement, and one reason introduced with เหตุผล or เพราะ.",
   "use": [
    "ความคิด",
    "เหตุผล",
    "คุ้ม"
   ],
   "model": [
    "เพื่อนของฉันอยากซื้อบ้านหลังนี้ บ้านหลังนี้อายุเกือบสามสิบปี เป็นความคิดที่ดีแต่มันจะคุ้มไหม ฉันไม่คิดว่ามันคุ้ม เหตุผลของฉันคือบ้านเก่าต้องซ่อมบ่อย ฉันบอกว่ามันไม่ใช่ความคิดที่ดี",
    "The model states the situation, weighs it with คุ้ม, gives a view with ไม่คิดว่า and backs it with an explicit เหตุผล."
   ]
  }
 },
 {
  "level": "B2",
  "title": "น่าจะ, ต้อง … แน่ ๆ: deduction",
  "goal": "Draw conclusions and grade how sure you are, from 'maybe' to 'definitely'.",
  "can": [
   "Say what is likely or unlikely with น่าจะ / ไม่น่าจะ",
   "Draw a confident conclusion with ต้อง … แน่ ๆ",
   "State certainty with แน่นอน and possibility with บางที … อาจ"
  ],
  "words": [
   [
    "น่าจะ",
    "likely to, probably",
    "adv",
    "nâa jà"
   ],
   [
    "ไม่น่าจะ",
    "unlikely to",
    "adv",
    "mâi nâa jà"
   ],
   [
    "แน่นอน",
    "definitely, certainly",
    "adv",
    "nâe-norn"
   ],
   [
    "แน่ ๆ",
    "surely",
    "adv",
    "nâe nâe"
   ],
   [
    "บางที",
    "maybe, perhaps",
    "adv",
    "baang-thii"
   ],
   [
    "ติดอยู่",
    "to be stuck",
    "v",
    "tìt yùu"
   ],
   [
    "ถนน",
    "road",
    "n",
    "thà-nǒn"
   ],
   [
    "โรงงาน",
    "factory, plant",
    "n",
    "rohng-ngaan"
   ],
   [
    "ปิด",
    "to close",
    "v",
    "pìt"
   ],
   [
    "สัปดาห์หน้า",
    "next week",
    "n",
    "sàp-daa nâa"
   ],
   [
    "วิธีรักษา",
    "a cure, a treatment",
    "n",
    "wí-thii rák-sǎa"
   ],
   [
    "โทรมา",
    "to phone (here)",
    "v",
    "thoh maa"
   ]
  ],
  "grammar": {
   "title": "Deduction: น่าจะ, ต้อง … แน่ ๆ and แน่นอน",
   "summary": "Say what is likely with น่าจะ: โรงงานน่าจะปิดในสัปดาห์หน้า (The plant is likely to be closed next week).",
   "body": [
    "Thai grades certainty with words placed before the verb. **น่าจะ** (nâa jà) means 'likely to': **โรงงานน่าจะปิดในสัปดาห์หน้า** — The plant is likely to be closed next week. Its negative puts ไม่ in front, as Thai negation always comes before the verb (WALS): **ฝนไม่น่าจะตกวันนี้** — It isn't likely to rain today.",
    "**ต้อง**, which you know as 'must' for obligation, also draws a confident conclusion. With **แน่ ๆ** (surely) at the end it can only be a deduction: **เขาต้องติดอยู่บนถนนแน่ ๆเลย** — He must be stuck on the road, surely. The same ต้อง guesses an identity on meeting someone: **คุณต้องเป็นทอม** — You must be Tom.",
    "**แน่นอน** (nâe-norn) after the verb phrase states full certainty: **ทอมจะมาแน่นอน** — Tom will definitely come; **ดูเหมือนฝนจะตกแน่นอน** — It certainly looks like rain.",
    "At the weak end, **บางที** (maybe) opens the sentence and **อาจ** comes before the verb: **บางทีพวกเขาอาจช่วยเราหาวิธีรักษาได้** — Maybe they can help us find a cure. In explanations, **อาจเป็น** offers a likely cause: **นั่นอาจเป็นสิ่งที่มีอิทธิพลต่อการตัดสินใจของพวกเขา** — That was probably what influenced their decision."
   ],
   "ex": [
    [
     "โรงงานน่าจะปิดในสัปดาห์หน้า",
     "rohng-ngaan nâa jà pìt nai sàp-daa nâa — The plant is likely to be closed next week."
    ],
    [
     "ฝนไม่น่าจะตกวันนี้",
     "fǒn mâi nâa jà tòk wan-níi — It isn't likely to rain today."
    ],
    [
     "เขาต้องติดอยู่บนถนนแน่ ๆเลย",
     "kháo tông tìt yùu bon thà-nǒn nâe nâe loei — He must be stuck on the road, surely."
    ],
    [
     "ทอมจะมาแน่นอน",
     "thom jà maa nâe-norn — Tom will definitely come."
    ],
    [
     "คุณต้องเป็นทอม",
     "khun tông pen thom — You must be Tom."
    ],
    [
     "บางทีพวกเขาอาจช่วยเราหาวิธีรักษาได้",
     "baang-thii phûak-kháo àat chûai rao hǎa wí-thii rák-sǎa dâai — Maybe they can help us find a cure."
    ]
   ],
   "drills": [
    [
     "Say in Thai: It isn't likely to rain today.",
     [
      "ฝนไม่น่าจะตกวันนี้"
     ]
    ],
    [
     "Say in Thai: Tom will definitely come.",
     [
      "ทอมจะมาแน่นอน"
     ]
    ],
    [
     "Say in Thai: You must be Tom.",
     [
      "คุณต้องเป็นทอม"
     ]
    ],
    [
     "Say in Thai: The plant is likely to be closed next week.",
     [
      "โรงงานน่าจะปิดในสัปดาห์หน้า"
     ]
    ],
    [
     "Say in Thai: He must be stuck on the road, surely.",
     [
      "เขาต้องติดอยู่บนถนนแน่ ๆเลย",
      "เขาต้องติดอยู่บนถนนแน่ ๆ"
     ]
    ],
    [
     "Say in Thai: It certainly looks like rain.",
     [
      "ดูเหมือนฝนจะตกแน่นอน"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ทอมอยู่ไหน",
   "lines": [
    [
     "A",
     "เขายังมาไม่ถึง",
     "kháo yang maa mâi thǔeng — He hasn't arrived yet."
    ],
    [
     "B",
     "เขาต้องติดอยู่บนถนนแน่ ๆเลย",
     "kháo tông tìt yùu bon thà-nǒn nâe nâe loei — He must be stuck on the road, surely."
    ],
    [
     "A",
     "ดูเหมือนฝนจะตกแน่นอน",
     "duu mǔean fǒn jà tòk nâe-norn — It certainly looks like rain."
    ],
    [
     "B",
     "ไม่ต้องห่วง ทอมจะมาแน่นอน",
     "mâi tông hùang, thom jà maa nâe-norn — Don't worry, Tom will definitely come."
    ],
    [
     "A",
     "เขาน่าจะโทรมา",
     "kháo nâa jà thoh maa — He'll probably phone."
    ],
    [
     "B",
     "เขามาถึงแล้ว",
     "kháo maa thǔeng láew — He's arrived."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think Tom is late?",
     "a": [
      "He is stuck on the road",
      "Stuck on the road"
     ]
    },
    {
     "q": "Does Tom come in the end?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ทำให้, ให้, ปล่อย: causing and letting",
  "goal": "Say who made, forced, advised or allowed someone to do something, and link causes to effects in writing.",
  "can": [
   "Use ทำให้ and บังคับให้ + person + verb",
   "Offer and allow with ให้ฉัน … and ปล่อยให้",
   "Link cause and effect in reports with ทำให้ and ส่งผลให้"
  ],
  "words": [
   [
    "ทำให้",
    "to make, to cause",
    "v",
    "tham-hâi"
   ],
   [
    "บังคับให้",
    "to force (someone) to",
    "v",
    "bang-kháp hâi"
   ],
   [
    "ปล่อย",
    "to let go, to release",
    "v",
    "plòi"
   ],
   [
    "แนะนำให้",
    "to advise (someone) to",
    "v",
    "náe-nam hâi"
   ],
   [
    "ลงนาม",
    "to sign",
    "v",
    "long naam"
   ],
   [
    "สัญญา",
    "contract",
    "n",
    "sǎn-yaa"
   ],
   [
    "ส่งผลให้",
    "to result in",
    "v",
    "sòng-phǒn hâi"
   ],
   [
    "ผัก",
    "vegetables",
    "n",
    "phàk"
   ],
   [
    "นอนหลับ",
    "to sleep",
    "v",
    "norn làp"
   ],
   [
    "เพียงพอ",
    "sufficient, enough",
    "adj",
    "phiang-phor"
   ],
   [
    "ปัญหา",
    "problem",
    "n",
    "pan-hǎa"
   ],
   [
    "สุขภาพ",
    "health",
    "n",
    "sùk-khà-phâap"
   ],
   [
    "น้ำหนักขึ้น",
    "to gain weight",
    "v",
    "nám-nàk khûen"
   ]
  ],
  "grammar": {
   "title": "Causing and letting: ทำให้, บังคับให้, ปล่อยให้",
   "summary": "Use ทำให้ + person + verb for 'make someone do': เราทำให้เขาไป (We made him go).",
   "body": [
    "The causer comes first, then **ทำให้** (tham-hâi), then the person affected and the verb, in plain SVO order with no change to the verbs: **เราทำให้เขาไป** — We made him go; **พวกเขาทำให้ฉันไปที่นั่น** — They made me go there.",
    "When the pressure is explicit, use **บังคับให้** (force to): **พวกเขาบังคับให้เขาลงนามในสัญญา** — They made him sign the contract. Softer verbs take the same **ให้** frame: **ทอมแนะนำให้แมรี่กินผักมากขึ้น** — Tom advised Mary to eat more vegetables.",
    "**ให้** on its own at the start of a sentence offers to do something: **ให้ฉันช่วยคุณ** — Let me help you. **ปล่อย** means 'let go': **ปล่อยฉันไป** — Let me go; with ให้ it means 'allow': **คุณปล่อยให้ฉันไปแล้วได้ไหม?** — Will you please let me go now?",
    "In written reports an event can be the causer. **ทำให้** links cause and effect inside one sentence: **วันที่มีเวลายาวนานในฤดูร้อนอาจทำให้นอนหลับได้ไม่เพียงพอ** … — The very long days in the summer can lead to problems getting sufficient sleep. **ส่งผลให้** (result in) introduces the consequence: **ส่งผลให้ปลาสองชนิดสูญพันธุ์** — As a result, two fish species have become extinct."
   ],
   "ex": [
    [
     "เราทำให้เขาไป",
     "rao tham-hâi kháo pai — We made him go."
    ],
    [
     "พวกเขาบังคับให้เขาลงนามในสัญญา",
     "phûak-kháo bang-kháp hâi kháo long naam nai sǎn-yaa — They made him sign the contract."
    ],
    [
     "ทอมแนะนำให้แมรี่กินผักมากขึ้น",
     "thom náe-nam hâi Mary kin phàk mâak khûen — Tom advised Mary to eat more vegetables."
    ],
    [
     "ให้ฉันช่วยคุณ",
     "hâi chǎn chûai khun — Let me help you."
    ],
    [
     "คุณปล่อยให้ฉันไปแล้วได้ไหม?",
     "khun plòi hâi chǎn pai láew dâai mái? — Will you please let me go now?"
    ],
    [
     "พวกเขาทำให้ฉันไปที่นั่น",
     "phûak-kháo tham-hâi chǎn pai thîi-nân — They made me go there."
    ]
   ],
   "drills": [
    [
     "Say in Thai: We made him go.",
     [
      "เราทำให้เขาไป"
     ]
    ],
    [
     "Say in Thai: They made him sign the contract.",
     [
      "พวกเขาบังคับให้เขาลงนามในสัญญา"
     ]
    ],
    [
     "Say in Thai: Let me help you.",
     [
      "ให้ฉันช่วยคุณ",
      "ให้ผมช่วยคุณ"
     ]
    ],
    [
     "Say in Thai: Let me go.",
     [
      "ปล่อยฉันไป",
      "ปล่อยผมไป"
     ]
    ],
    [
     "Say in Thai: Tom advised Mary to eat more vegetables.",
     [
      "ทอมแนะนำให้แมรี่กินผักมากขึ้น"
     ]
    ],
    [
     "Say in Thai: They made me go there.",
     [
      "พวกเขาทำให้ฉันไปที่นั่น",
      "พวกเขาทำให้ผมไปที่นั่น"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "กินผักมากขึ้น",
   "lines": [
    [
     "A",
     "ทำไมคุณกินผักมากขึ้น",
     "tham-mai khun kin phàk mâak khûen — Why are you eating more vegetables?"
    ],
    [
     "B",
     "ทอมแนะนำให้ฉันกินผักมากขึ้น",
     "thom náe-nam hâi chǎn kin phàk mâak khûen — Tom advised me to eat more vegetables."
    ],
    [
     "A",
     "เขาบังคับให้คุณกินหรือเปล่า",
     "kháo bang-kháp hâi khun kin rǔe-plàao — Did he force you to eat them?"
    ],
    [
     "B",
     "ไม่ใช่ ฉันน้ำหนักขึ้น",
     "mâi-châi. chǎn nám-nàk khûen — No. I have gained weight."
    ],
    [
     "A",
     "ให้ฉันช่วยคุณ ฉันทำอาหารเก่ง",
     "hâi chǎn chûai khun. chǎn tham aa-hǎan kèng — Let me help you. I'm good at cooking."
    ],
    [
     "B",
     "ขอบคุณ นั่นเป็นความคิดที่ดี",
     "khòrp-khun. nân pen khwaam-khít thîi dii — Thanks, that's a good idea."
    ]
   ],
   "qs": [
    {
     "q": "Who advised B to eat more vegetables?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Why is B eating more vegetables?",
     "a": [
      "She has gained weight",
      "Weight gain"
     ]
    }
   ]
  },
  "text": {
   "title": "สาเหตุและผล",
   "kind": "Article",
   "paras": [
    [
     "การประดิษฐ์คิดค้นล้อทำให้รถรบของชาวอัสซีเรียมีน้ำหนักเบาขึ้น แล่นเร็วขึ้น และพร้อมกว่าเดิมที่จะวิ่งให้เร็วกว่าทหารและรถรบคันอื่น ๆ",
     "kaan prà-dìt khít-khón lór tham-hâi rót-róp khǒrng chaao Assyria mii nám-nàk bao khûen, lâen reo khûen, láe phrórm kwàa doem thîi jà wîng hâi reo kwàa thá-hǎan láe rót-róp khan ùen ùen — The invention of spoke wheels made Assyrian chariots lighter, faster, and better prepared to outrun soldiers and other chariots."
    ],
    [
     "วันที่มีเวลายาวนานในฤดูร้อนอาจทำให้นอนหลับได้ไม่เพียงพอจนนำมาซึ่งปัญหาด้านสุขภาพที่เกี่ยวข้อง",
     "wan thîi mii wee-laa yaao-naan nai rúe-duu rórn àat tham-hâi norn làp dâai mâi phiang-phor jon nam maa sûeng pan-hǎa dâan sùk-khà-phâap thîi kìao-khôrng — The very long days in the summer can lead to problems getting sufficient sleep and associated health issues."
    ],
    [
     "หน่วยควบคุมภาคพื้นดินรัสเซียเปิดใช้งานเครื่องยนต์ไอพ่นส่งผลให้สถานีกลับมาอยู่ในท่าปกติอีกครั้ง",
     "nùai khûap-khum phâak phúen-din rát-sia pòet chái-ngaan khrûeang-yon ai-phôn sòng-phǒn hâi sà-thǎa-nii klàp maa yùu nai thâa pà-kà-tì ìik khráng — Russian ground control activated the jets and normal attitude of the station was regained."
    ]
   ],
   "qs": [
    {
     "q": "What did the invention of the wheel do to Assyrian chariots?",
     "a": [
      "Made them lighter and faster",
      "Lighter and faster"
     ]
    },
    {
     "q": "What can very long summer days lead to?",
     "a": [
      "Not enough sleep",
      "Sleep problems",
      "Health problems"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words about a change in your habits that someone advised or caused. Say who advised or made you do what, what you did, and what it resulted in for your health or daily life.",
   "sub": "At least one แนะนำให้ or บังคับให้ + person + verb, one ทำให้ linking a cause to an effect, and a clear result.",
   "use": [
    "แนะนำให้",
    "ทำให้",
    "สุขภาพ"
   ],
   "model": [
    "ปีนี้หมอแนะนำให้ฉันกินผักมากขึ้น เพราะฉันน้ำหนักขึ้น ฉันไม่ชอบผักมาก แต่ฉันพยายามแล้ว การกินผักทำให้ฉันนอนหลับได้ดีขึ้น สุขภาพของฉันดีขึ้นมาก",
    "The model names the adviser with แนะนำให้, gives the reason, and links the change to its effect with ทำให้."
   ]
  }
 },
 {
  "level": "C2",
  "title": "ระบุว่า, กล่าว: news style",
  "goal": "Read and write the attribution conventions of Thai news reports.",
  "can": [
   "Attribute statements with ระบุว่า, กล่าว and ตาม",
   "Recognise ก่อนหน้านี้ and ได้ + verb in news narration",
   "Report unconfirmed information with ยังคงไม่ได้รับการยืนยัน"
  ],
  "words": [
   [
    "ระบุว่า",
    "to state (that)",
    "v",
    "rá-bù wâa"
   ],
   [
    "กล่าว",
    "to say (formal)",
    "v",
    "klàao"
   ],
   [
    "แถลงการณ์",
    "official statement",
    "n",
    "thà-lǎeng-kaan"
   ],
   [
    "บันทึกแถลงข่าว",
    "transcript of a news conference",
    "n",
    "ban-thúek thà-lǎeng khàao"
   ],
   [
    "สำนักข่าว",
    "news agency",
    "n",
    "sǎm-nák khàao"
   ],
   [
    "รายงาน",
    "to report; a report",
    "v",
    "raai-ngaan"
   ],
   [
    "ข้อหาทางอาญา",
    "criminal charges",
    "n",
    "khôr-hǎa thaang aa-yaa"
   ],
   [
    "ช่างภาพ",
    "photographer",
    "n",
    "châang-phâap"
   ],
   [
    "ก่อนหน้านี้",
    "earlier, previously",
    "adv",
    "kòrn nâa níi"
   ],
   [
    "ตาม",
    "according to",
    "prep",
    "taam"
   ],
   [
    "ได้รับการยืนยัน",
    "to be confirmed",
    "v",
    "dâi-ráp kaan yuen-yan"
   ],
   [
    "ยังคง",
    "still, to remain",
    "adv",
    "yang-khong"
   ],
   [
    "ถูกจี้",
    "to be hijacked",
    "v",
    "thùuk jîi"
   ]
  ],
  "grammar": {
   "title": "News style: attribution with ระบุว่า, กล่าว and ตาม",
   "summary": "News Thai attributes claims with formal reporting verbs: ตำรวจระบุว่า … (According to police, …).",
   "body": [
    "In the attested news sentences, attribution is done not with the everyday พูดว่า but with **ระบุว่า** (state that) and **กล่าว** (say, formal). The source comes first as the subject: **ตำรวจระบุว่าคนขับรถที่ชนช่างภาพไปไม่น่าจะโดนข้อหาทางอาญา** — According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges. English 'according to police' becomes subject + ระบุว่า + clause.",
    "A direct quotation can be followed by the speaker and **กล่าว**, then the document with **ตาม** (according to): **เธอน่ารักมากและร้องเพลงเพราะด้วย เขากล่าว ตามบันทึกแถลงข่าว** — 'She's very cute and sings quite well, too,' he said according to a transcript of the news conference. The document can also be the location of the saying: … **อาเรียสกล่าวในแถลงการณ์** — Arias said in a statement.",
    "These reports place **ได้** before the main verb of an event already reported, and open background with **ก่อนหน้านี้**: **ก่อนหน้านี้ สำนักข่าวซินหัวของจีนได้รายงานเกี่ยวกับเครื่องบินลำหนึ่งที่ถูกจี้** — Earlier the Chinese news agency Xinhua reported a plane to be hijacked. Compare **กลุ่ม Iraq Study Group ได้นำเสนอรายงานของพวกเขา** — The Iraq Study Group presented its report.",
    "Unconfirmed information is flagged in the same sentence with **ยังคงไม่ได้รับการยืนยัน** (remain unconfirmed): **ผู้ที่ต้องสงสัยว่าได้รับเชื้อ H5N1 ในโครเอเชียและเดนมาร์กยังคงไม่ได้รับการยืนยัน** — Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed. Note the hedge ไม่น่าจะ in the police example as well: news register reports likelihood, not certainty."
   ],
   "ex": [
    [
     "ตำรวจระบุว่าคนขับรถที่ชนช่างภาพไปไม่น่าจะโดนข้อหาทางอาญา",
     "tam-rùat rá-bù wâa khon khàp rót thîi chon châang-phâap pai mâi nâa jà dohn khôr-hǎa thaang aa-yaa — According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges."
    ],
    [
     "เธอน่ารักมากและร้องเพลงเพราะด้วย เขากล่าว ตามบันทึกแถลงข่าว",
     "thoe nâa-rák mâak láe rórng phleng phrór dûai, kháo klàao, taam ban-thúek thà-lǎeng khàao — \"She's very cute and sings quite well, too,\" he said according to a transcript of the news conference."
    ],
    [
     "ก่อนหน้านี้ สำนักข่าวซินหัวของจีนได้รายงานเกี่ยวกับเครื่องบินลำหนึ่งที่ถูกจี้",
     "kòrn nâa níi, sǎm-nák khàao Xinhua khǒrng jiin dâi raai-ngaan kìao-kàp khrûeang-bin lam nùeng thîi thùuk jîi — Earlier the Chinese news agency Xinhua reported a plane to be hijacked."
    ],
    [
     "ผู้ที่ต้องสงสัยว่าได้รับเชื้อ H5N1 ในโครเอเชียและเดนมาร์กยังคงไม่ได้รับการยืนยัน",
     "phûu thîi tông sǒng-sǎi wâa dâi-ráp chúea H5N1 nai khroh-ee-chia láe den-mâak yang-khong mâi dâi-ráp kaan yuen-yan — Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed."
    ],
    [
     "“ผมคิดว่าจะกลับไปทำหน้าที่ทุกอย่างในวันจันทร์” อาเรียสกล่าวในแถลงการณ์",
     "phǒm khít wâa jà klàp pai tham nâa-thîi thúk yàang nai wan jan, Arias klàao nai thà-lǎeng-kaan — \"I expect to return to all my duties on Monday,\" Arias said in a statement."
    ],
    [
     "วันนี้เมื่อเวลา 12.00 น. ตามเวลามาตรฐานสากล กลุ่ม Iraq Study Group ได้นำเสนอรายงานของพวกเขา",
     "wan-níi mûea wee-laa sìp-sǒrng naa-li-kaa taam wee-laa mâat-trà-thǎan sǎa-kon, klùm Iraq Study Group dâi nam-sà-nǒe raai-ngaan khǒrng phûak-kháo — The Iraq Study Group presented its report at 12.00 GMT today."
    ]
   ],
   "drills": [
    [
     "Give the formal news verb for 'to state that'.",
     [
      "ระบุว่า"
     ]
    ],
    [
     "Give the formal verb for 'to say' used after a quotation in news.",
     [
      "กล่าว"
     ]
    ],
    [
     "Give the Thai for 'earlier, previously' that opens a news sentence.",
     [
      "ก่อนหน้านี้"
     ]
    ],
    [
     "Give the Thai for 'news agency'.",
     [
      "สำนักข่าว"
     ]
    ],
    [
     "Give the Thai for 'remain unconfirmed'.",
     [
      "ยังคงไม่ได้รับการยืนยัน"
     ]
    ],
    [
     "Give the Thai for 'according to a transcript of the news conference'.",
     [
      "ตามบันทึกแถลงข่าว"
     ]
    ]
   ],
   "mistake": [
    "ตำรวจพูดว่าคนขับรถไม่น่าจะโดนข้อหาทางอาญา",
    "ตำรวจระบุว่าคนขับรถที่ชนช่างภาพไปไม่น่าจะโดนข้อหาทางอาญา",
    "พูดว่า is everyday speech; the attested news reports attribute official information with ระบุว่า (or กล่าว), which keeps the article in its formal register."
   ]
  },
  "dialogue": {
   "title": "ที่โต๊ะข่าว",
   "lines": [
    [
     "A",
     "คุณได้ยินเรื่องไฟไหม้เมื่อวานนี้ไหม",
     "khun dâi-yin rûeang fai mâi mûea-waan-níi mái — Did you hear about the fire yesterday?"
    ],
    [
     "B",
     "ได้ยิน ตำรวจระบุว่าไม่มีใครเสียชีวิต",
     "dâi-yin. tam-rùat rá-bù wâa mâi mii khrai sǐa-chii-wít — Yes. Police stated that nobody died."
    ],
    [
     "A",
     "ในข่าวเราไม่ควรเขียนว่า “ตำรวจพูดว่า” ใช่ไหม",
     "nai khàao rao mâi khuan khǐan wâa \"tam-rùat phûut wâa\" châi mái — In a news report we shouldn't write \"the police said\" with พูดว่า, right?"
    ],
    [
     "B",
     "ใช่ เราเขียนว่า “ตำรวจระบุว่า” หรือ “เขากล่าว”",
     "châi. rao khǐan wâa \"tam-rùat rá-bù wâa\" rǔe \"kháo klàao\" — Right. We write \"police stated\" or \"he said\" with กล่าว."
    ],
    [
     "A",
     "ข้อมูลนี้ได้รับการยืนยันแล้วหรือยัง",
     "khôr-muun níi dâi-ráp kaan yuen-yan láew rǔe yang — Has this information been confirmed yet?"
    ],
    [
     "B",
     "ยัง เราต้องเขียนว่า “ยังคงไม่ได้รับการยืนยัน”",
     "yang. rao tông khǐan wâa \"yang-khong mâi dâi-ráp kaan yuen-yan\" — Not yet. We have to write \"remains unconfirmed\"."
    ]
   ],
   "qs": [
    {
     "q": "Which verbs does B recommend instead of พูดว่า?",
     "a": [
      "ระบุว่า or กล่าว",
      "ระบุว่า",
      "กล่าว"
     ]
    },
    {
     "q": "Has the information been confirmed?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "มีความผิดฐาน: legal and administrative Thai",
  "goal": "Read court reports, statutes and procedural texts in the legal register.",
  "can": [
   "Name an offence with มีความผิดฐาน and report verdicts with ถูกตัดสินว่า",
   "Read statutory กำหนดให้ มีการ … frames",
   "Recognise role nouns built with ผู้ + verb"
  ],
  "words": [
   [
    "ทนายความ",
    "lawyer",
    "n",
    "thá-naai-khwaam"
   ],
   [
    "ผู้พิพากษา",
    "judge",
    "n",
    "phûu phí-phâak-sǎa"
   ],
   [
    "จำคุก",
    "to imprison",
    "v",
    "jam-khúk"
   ],
   [
    "คุมขัง",
    "to detain, to hold in custody",
    "v",
    "khum-khǎng"
   ],
   [
    "มีความผิดฐาน",
    "to be guilty of (the offence of)",
    "phrase",
    "mii khwaam-phìt thǎan"
   ],
   [
    "ถูกตัดสินว่า",
    "to be found (judged) to",
    "phrase",
    "thùuk tàt-sǐn wâa"
   ],
   [
    "ทุจริต",
    "graft, corruption",
    "n",
    "thút-jà-rìt"
   ],
   [
    "รับสินบน",
    "to take bribes",
    "v",
    "ráp sǐn-bon"
   ],
   [
    "พระราชบัญญัติ",
    "act (statute)",
    "n",
    "phrá-râat-chá-ban-yàt"
   ],
   [
    "กำหนดให้",
    "to provide that, to require",
    "v",
    "kam-nòt hâi"
   ],
   [
    "ผู้สมัคร",
    "candidate",
    "n",
    "phûu sà-màk"
   ],
   [
    "สักขีพยาน",
    "witness",
    "n",
    "sàk-khǐi phá-yaan"
   ],
   [
    "ขั้นตอน",
    "step, stage (of a procedure)",
    "n",
    "khân-torn"
   ],
   [
    "เรือนจำ",
    "prison",
    "n",
    "ruean-jam"
   ]
  ],
  "grammar": {
   "title": "Legal register: ฐาน, กำหนดให้ and ผู้- nouns",
   "summary": "Legal Thai names the offence with ฐาน: ถูกตัดสินว่ามีความผิดฐานทุจริตและรับสินบน (found guilty of graft and corruption).",
   "body": [
    "Court reports name the offence with **ฐาน** (on the charge of) directly after **มีความผิด** (be guilty): … **ถูกตัดสินว่ามีความผิดฐานทุจริตและรับสินบน** — … as they were found guilty of graft and corruption. The verdict and its consequences are adverse passives with **ถูก** (WALS: passive present): ถูกตัดสินว่า, ถูกคุมขัง, ถูกจำคุก.",
    "The reason for a legal outcome is introduced by the formal **เนื่องจาก** (because of): **นอกจากนั้น ผู้พิพากษาสูงสุด เอวานเจลอส คาลูซิสยังถูกจำคุกเนื่องจากมีความผิดฐานคอรัปชั่นและมีพฤติกรรมที่เสื่อมเสีย** — Moreover, top judge Evangelos Kalousis is imprisoned as he found guilty of corruption and degenerate behaviour.",
    "Statutes use **กำหนดให้** (provide that, require) + **มีการ** + verb, an impersonal frame with no human subject: **พระราชบัญญัติการบริการกระจายเสียงกำหนดให้มีการควบคุมเนื้อหาทางอินเทอร์เน็ต** — The Broadcasting Services Act provides for the regulation of Internet content. The qualification that follows opens with the formal **ทว่า** (however).",
    "Roles in a procedure are nouns built from **ผู้** (person who) + verb: **ผู้สมัคร** (candidate, from สมัคร 'apply'), **ผู้พิพากษา** (judge). Read them in **ผู้สมัครสามารถส่งตัวแทนเข้าร่วมเป็นสักขีพยานในทุกขั้นตอน** — Candidates can send representatives to witness every part of the process. In **บุพการีผู้ให้กำเนิด** (the birth parents) of the adoption sentence, ผู้ + clause describes the noun before it, following the Noun-Relative order (WALS)."
   ],
   "ex": [
    [
     "ทนายความชาวกรีกที่มีชื่อเสียงซึ่งมีชื่อว่า Sakis Kechagioglou และ George Nikolakopoulos ถูกคุมขังอยู่ในเรือนจำ Korydallus ในกรุงเอเธนส์ เนื่องจากถูกตัดสินว่ามีความผิดฐานทุจริตและรับสินบน",
     "thá-naai-khwaam chaao krìik thîi mii chûe-sǐang sûeng mii chûe wâa Sakis Kechagioglou láe George Nikolakopoulos thùuk khum-khǎng yùu nai ruean-jam Korydallus nai krung ee-then, nûeang-jàak thùuk tàt-sǐn wâa mii khwaam-phìt thǎan thút-jà-rìt láe ráp sǐn-bon — The famous Greek lawyers, Sakis Kechagioglou and George Nikolakopoulos have been imprisoned in the Athens' jail of Korydallus, as they were found guilty of graft and corruption."
    ],
    [
     "นอกจากนั้น ผู้พิพากษาสูงสุด เอวานเจลอส คาลูซิสยังถูกจำคุกเนื่องจากมีความผิดฐานคอรัปชั่นและมีพฤติกรรมที่เสื่อมเสีย",
     "nôrk-jàak nán, phûu phí-phâak-sǎa sǔung-sùt Evangelos Kalousis yang thùuk jam-khúk nûeang-jàak mii khwaam-phìt thǎan khor-ráp-chân láe mii phrúet-tì-kam thîi sùeam-sǐa — Moreover, top judge Evangelos Kalousis is imprisoned as he found guilty of corruption and degenerate behaviour."
    ],
    [
     "พระราชบัญญัติการบริการกระจายเสียงกำหนดให้มีการควบคุมเนื้อหาทางอินเทอร์เน็ต ทว่าสิ่งที่จะถูกพิจารณาว่าเป็นเนื้อหาทางอินเทอร์เน็ตต้องอยู่บนเซิร์ฟเวอร์เท่านั้น",
     "phrá-râat-chá-ban-yàt kaan bor-rí-kaan krà-jaai sǐang kam-nòt hâi mii kaan khûap-khum núea-hǎa thaang in-thoe-nét, thá-wâa sìng thîi jà thùuk phí-jaa-rá-naa wâa pen núea-hǎa thaang in-thoe-nét tông yùu bon soe-woe thâo-nán — The Broadcasting Services Act provides for the regulation of Internet content, however to be considered Internet content, it must physically reside on a server."
    ],
    [
     "ผู้สมัครสามารถส่งตัวแทนเข้าร่วมเป็นสักขีพยานในทุกขั้นตอน",
     "phûu sà-màk sǎa-mâat sòng tua-thaen khâo rûam pen sàk-khǐi phá-yaan nai thúk khân-torn — Candidates can send representatives to witness every part of the process."
    ],
    [
     "ในการรับบุตรบุญธรรม บุพการีผู้ให้กำเนิดจะยุติสิทธิเลี้ยงดูบุตรของตนเพื่อให้คู่สามีภรรยาคู่อื่นสามารถเลี้ยงดูบุตรได้",
     "nai kaan ráp bùt bun-tham, bùp-phá-kaa-rii phûu hâi kam-nòet jà yút-tì sìt-thí líang-duu bùt khǒrng ton phûea hâi khûu sǎa-mii phan-rá-yaa khûu ùen sǎa-mâat líang-duu bùt dâi — In an adoption, the birth parents terminate their parental rights so that another couple may parent the child."
    ]
   ],
   "drills": [
    [
     "Give the Thai for 'to be guilty of (the offence of)', used before the name of a crime.",
     [
      "มีความผิดฐาน"
     ]
    ],
    [
     "Give the Thai for 'to take bribes'.",
     [
      "รับสินบน"
     ]
    ],
    [
     "Give the Thai for 'judge' (ผู้ + verb).",
     [
      "ผู้พิพากษา"
     ]
    ],
    [
     "Give the statutory verb meaning 'provides that, requires'.",
     [
      "กำหนดให้"
     ]
    ],
    [
     "Give the Thai for 'candidate' (ผู้ + verb).",
     [
      "ผู้สมัคร"
     ]
    ],
    [
     "Give the Thai for 'witness' as in 'witness every part of the process'.",
     [
      "สักขีพยาน"
     ]
    ]
   ],
   "mistake": [
    "ถูกตัดสินว่ามีความผิดของทุจริต",
    "ถูกตัดสินว่ามีความผิดฐานทุจริตและรับสินบน",
    "The offence is named with ฐาน directly after มีความผิด, as in the attested court reports; ของ marks a possessor and cannot introduce the charge."
   ]
  },
  "dialogue": {
   "title": "อ่านข่าวศาล",
   "lines": [
    [
     "A",
     "คุณช่วยอธิบายข่าวนี้ได้ไหม",
     "khun chûai à-thí-baai khàao níi dâi mái — Could you explain this news item?"
    ],
    [
     "B",
     "ทนายความสองคนถูกคุมขังอยู่ในเรือนจำ",
     "thá-naai-khwaam sǒrng khon thùuk khum-khǎng yùu nai ruean-jam — Two lawyers are being held in prison."
    ],
    [
     "A",
     "พวกเขามีความผิดฐานอะไร",
     "phûak-kháo mii khwaam-phìt thǎan à-rai — What were they found guilty of?"
    ],
    [
     "B",
     "พวกเขาถูกตัดสินว่ามีความผิดฐานทุจริตและรับสินบน",
     "phûak-kháo thùuk tàt-sǐn wâa mii khwaam-phìt thǎan thút-jà-rìt láe ráp sǐn-bon — They were found guilty of graft and taking bribes."
    ],
    [
     "A",
     "แล้วผู้พิพากษาล่ะ",
     "láew phûu phí-phâak-sǎa lâ — And what about the judge?"
    ],
    [
     "B",
     "ผู้พิพากษาสูงสุดก็ถูกจำคุกเหมือนกัน",
     "phûu phí-phâak-sǎa sǔung-sùt kâw thùuk jam-khúk mǔean kan — The top judge was imprisoned too."
    ]
   ],
   "qs": [
    {
     "q": "What were the lawyers found guilty of?",
     "a": [
      "Graft and taking bribes",
      "Corruption and bribery"
     ]
    },
    {
     "q": "What happened to the top judge?",
     "a": [
      "He was imprisoned",
      "Imprisoned"
     ]
    }
   ]
  },
  "text": {
   "title": "ภาษากฎหมายในข่าว",
   "kind": "Article",
   "paras": [
    [
     "ทนายความชาวกรีกที่มีชื่อเสียงซึ่งมีชื่อว่า Sakis Kechagioglou และ George Nikolakopoulos ถูกคุมขังอยู่ในเรือนจำ Korydallus ในกรุงเอเธนส์ เนื่องจากถูกตัดสินว่ามีความผิดฐานทุจริตและรับสินบน นอกจากนั้น ผู้พิพากษาสูงสุด เอวานเจลอส คาลูซิสยังถูกจำคุกเนื่องจากมีความผิดฐานคอรัปชั่นและมีพฤติกรรมที่เสื่อมเสีย",
     "thá-naai-khwaam chaao krìik thîi mii chûe-sǐang sûeng mii chûe wâa Sakis Kechagioglou láe George Nikolakopoulos thùuk khum-khǎng yùu nai ruean-jam Korydallus nai krung ee-then, nûeang-jàak thùuk tàt-sǐn wâa mii khwaam-phìt thǎan thút-jà-rìt láe ráp sǐn-bon. nôrk-jàak nán, phûu phí-phâak-sǎa sǔung-sùt Evangelos Kalousis yang thùuk jam-khúk nûeang-jàak mii khwaam-phìt thǎan khor-ráp-chân láe mii phrúet-tì-kam thîi sùeam-sǐa — The famous Greek lawyers Sakis Kechagioglou and George Nikolakopoulos have been imprisoned in the Athens jail of Korydallus, as they were found guilty of graft and corruption. Moreover, top judge Evangelos Kalousis is imprisoned as he was found guilty of corruption and degenerate behaviour."
    ],
    [
     "พระราชบัญญัติการบริการกระจายเสียงกำหนดให้มีการควบคุมเนื้อหาทางอินเทอร์เน็ต ทว่าสิ่งที่จะถูกพิจารณาว่าเป็นเนื้อหาทางอินเทอร์เน็ตต้องอยู่บนเซิร์ฟเวอร์เท่านั้น",
     "phrá-râat-chá-ban-yàt kaan bor-rí-kaan krà-jaai sǐang kam-nòt hâi mii kaan khûap-khum núea-hǎa thaang in-thoe-nét, thá-wâa sìng thîi jà thùuk phí-jaa-rá-naa wâa pen núea-hǎa thaang in-thoe-nét tông yùu bon soe-woe thâo-nán — The Broadcasting Services Act provides for the regulation of Internet content; however, to be considered Internet content, it must physically reside on a server."
    ],
    [
     "ผู้สมัครสามารถส่งตัวแทนเข้าร่วมเป็นสักขีพยานในทุกขั้นตอน ในตอนเย็น อาสาสมัครจะนับจำนวนคะแนนเสียงภายใต้การควบคุมดูแลที่เข้มงวดตามกระบวนการเฉพาะ",
     "phûu sà-màk sǎa-mâat sòng tua-thaen khâo rûam pen sàk-khǐi phá-yaan nai thúk khân-torn. nai torn yen, aa-sǎa-sà-màk jà náp jam-nuan khá-naen sǐang phaai-tâi kaan khûap-khum duu-lae thîi khêm-ngûat taam krà-buan-kaan chà-phór — Candidates can send representatives to witness every part of the process. In the evening, votes are counted by volunteers under heavy supervision, following specific procedures."
    ]
   ],
   "qs": [
    {
     "q": "Where are the two lawyers being held?",
     "a": [
      "In Korydallus prison in Athens",
      "Korydallus jail"
     ]
    },
    {
     "q": "Where must content be to count as Internet content under the Act?",
     "a": [
      "On a server"
     ]
    },
    {
     "q": "Who counts the votes?",
     "a": [
      "Volunteers"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "ยิ่ง … ยิ่ง: rhetoric and public speaking",
  "goal": "Use the rhetorical tools of Thai public speech: correlatives, stacked questions, mirror phrasing and emphatic closure.",
  "can": [
   "Build correlatives with ยิ่ง … ยิ่ง",
   "Frame a problem with เพราะเหตุใด … จึง and stacked questions",
   "Close a point with ก็คือ … นั่นเอง and use mirror phrasing"
  ],
  "words": [
   [
    "ยิ่ง",
    "the more … (correlative)",
    "adv",
    "yîng"
   ],
   [
    "เพราะเหตุใด",
    "for what reason, why (formal)",
    "adv",
    "phrór hèet dai"
   ],
   [
    "การร้องเรียน",
    "complaint",
    "n",
    "kaan rórng-rian"
   ],
   [
    "ไร้ความสามารถ",
    "incompetent",
    "adj",
    "rái khwaam-sǎa-mâat"
   ],
   [
    "พื้นฐาน",
    "basic, fundamental",
    "adj",
    "phúen-thǎan"
   ],
   [
    "ปฏิบัติต่อ",
    "to treat (someone)",
    "v",
    "pà-tì-bàt tòr"
   ],
   [
    "เช่นเดียวกับ",
    "in the same way as",
    "conj",
    "chên diao kàp"
   ],
   [
    "วางแผน",
    "to plan",
    "v",
    "waang phǎen"
   ],
   [
    "พลาด",
    "to fail, to miss",
    "v",
    "phlâat"
   ],
   [
    "นั่นเอง",
    "itself; precisely (emphatic close)",
    "particle",
    "nân-eeng"
   ],
   [
    "ค่าใช้จ่าย",
    "cost, expense",
    "n",
    "khâa chái-jàai"
   ],
   [
    "สร้าง",
    "to build",
    "v",
    "sâang"
   ],
   [
    "ภายในวันเดียว",
    "within a single day",
    "phrase",
    "phaai-nai wan diao"
   ]
  ],
  "grammar": {
   "title": "Rhetoric: ยิ่ง … ยิ่ง, stacked questions and repetition",
   "summary": "Build a correlative with ยิ่ง … ยิ่ง: ยิ่งท่องเที่ยวเป็นกลุ่มใหญ่ยิ่งมีค่าใช้จ่ายที่ถูกลง (Tours are cheaper for larger groups).",
   "body": [
    "**ยิ่ง … ยิ่ง** (the more … the more) puts ยิ่ง at the head of both halves, with no conjunction between them: **ยิ่งท่องเที่ยวเป็นกลุ่มใหญ่ยิ่งมีค่าใช้จ่ายที่ถูกลง** — Tours are cheaper for larger groups (literally: the bigger the group you travel in, the lower the cost). In the attested sentence both halves carry ยิ่ง.",
    "Speakers stack questions to frame a problem before answering it. **เพราะเหตุใด … จึง** is the formal 'why', with **จึง** before the verb: **เพราะเหตุใดระบบขนส่งจึงทำให้เกิดการร้องเรียนเช่นนี้ ทำไมจึงเกิดความผิดพลาดได้ทุกวัน วิศวกรของระบบขนส่งไร้ความสามารถ หรือมีอะไรที่เป็นเรื่องพื้นฐานมากกว่านั้นเกิดขึ้น** — Why do transportation systems engender such complaints, why do they fail on a daily basis? Are transportation engineers just incompetent? Or is something more fundamental going on? The question word เพราะเหตุใด opens the sentence here, while plain question words are not fixed to initial position in Thai (WALS).",
    "Mirror phrasing repeats the same words in reversed roles: **ถ้าคุณพลาดในการวางแผน คุณก็วางแผนที่จะพลาด** — If you fail to plan, you plan to fail. A reciprocal demand works the same way with **เช่นเดียวกับที่**: **ให้ปฏิบัติต่อเราเช่นเดียวกับที่เราปฏิบัติต่อคุณ** — treat us the way we treat you.",
    "Repeating the same verb builds momentum: **เราสามารถเริ่มใช้ชีวิตในรูปแบบที่เป็นมิตรกับสิ่งแวดล้อมมากขึ้น โดยสามารถเข้าร่วมการเคลื่อนไหวด้านสิ่งแวดล้อม และสามารถเป็นแม้กระทั่งนักเคลื่อนไหวเสียด้วยซ้ำ** — we can start living more friendly to the environment, we can join the environmental movement, and we can even be activists. A closing **ก็คือ … นั่นเอง** lands the point: **หนังสือเกี่ยวกับชีวิตที่เยี่ยมที่สุดก็คือชีวิตนั่นเอง** — The best book about life is life itself."
   ],
   "ex": [
    [
     "ยิ่งท่องเที่ยวเป็นกลุ่มใหญ่ยิ่งมีค่าใช้จ่ายที่ถูกลง",
     "yîng thôrng-thîao pen klùm yài yîng mii khâa chái-jàai thîi thùuk long — Tours are cheaper for larger groups."
    ],
    [
     "ถ้าคุณพลาดในการวางแผน คุณก็วางแผนที่จะพลาด",
     "thâa khun phlâat nai kaan waang phǎen, khun kâw waang phǎen thîi jà phlâat — If you fail to plan, you plan to fail."
    ],
    [
     "หนังสือเกี่ยวกับชีวิตที่เยี่ยมที่สุดก็คือชีวิตนั่นเอง",
     "nǎng-sǔe kìao-kàp chii-wít thîi yîam thîi-sùt kâw khue chii-wít nân-eeng — The best book about life is life itself."
    ],
    [
     "ผมพูดกับผู้คนเพียงแค่ว่า ให้ปฏิบัติต่อเราเช่นเดียวกับที่เราปฏิบัติต่อคุณ",
     "phǒm phûut kàp phûu-khon phiang khâe wâa, hâi pà-tì-bàt tòr rao chên diao kàp thîi rao pà-tì-bàt tòr khun — All I say to people is you treat us the way we treat you."
    ],
    [
     "กรุงโรมไม่ได้สร้างเสร็จภายในวันเดียว",
     "krung rohm mâi dâi sâang sèt phaai-nai wan diao — Rome wasn't built in a day."
    ],
    [
     "เพราะเหตุใดระบบขนส่งจึงทำให้เกิดการร้องเรียนเช่นนี้",
     "phrór hèet dai rá-bòp khǒn-sòng jueng tham-hâi kòet kaan rórng-rian chên níi — Why do transportation systems engender such complaints?"
    ]
   ],
   "drills": [
    [
     "Give the word that opens both halves of a 'the more … the more' sentence.",
     [
      "ยิ่ง"
     ]
    ],
    [
     "Say in Thai: If you fail to plan, you plan to fail.",
     [
      "ถ้าคุณพลาดในการวางแผน คุณก็วางแผนที่จะพลาด"
     ]
    ],
    [
     "Say in Thai: The best book about life is life itself.",
     [
      "หนังสือเกี่ยวกับชีวิตที่เยี่ยมที่สุดก็คือชีวิตนั่นเอง"
     ]
    ],
    [
     "Say in Thai: Rome wasn't built in a day.",
     [
      "กรุงโรมไม่ได้สร้างเสร็จภายในวันเดียว"
     ]
    ],
    [
     "Give the formal Thai for 'for what reason, why' that pairs with จึง.",
     [
      "เพราะเหตุใด"
     ]
    ],
    [
     "Give the emphatic phrase that closes '… is life itself'.",
     [
      "นั่นเอง"
     ]
    ]
   ],
   "mistake": [
    "ยิ่งท่องเที่ยวเป็นกลุ่มใหญ่มีค่าใช้จ่ายที่ถูกลง",
    "ยิ่งท่องเที่ยวเป็นกลุ่มใหญ่ยิ่งมีค่าใช้จ่ายที่ถูกลง",
    "The correlative needs ยิ่ง at the head of both halves, as in the attested sentence; with only one ยิ่ง the 'the more … the more' link between the two clauses is lost."
   ]
  },
  "dialogue": {
   "title": "เตรียมพูดต่อหน้าผู้คน",
   "lines": [
    [
     "A",
     "ผมต้องพูดต่อหน้าผู้คนพรุ่งนี้",
     "phǒm tông phûut tòr nâa phûu-khon phrûng-níi — I have to speak in front of people tomorrow."
    ],
    [
     "B",
     "เริ่มด้วยคำถาม เพราะเหตุใดระบบขนส่งจึงทำให้เกิดการร้องเรียนเช่นนี้",
     "rôem dûai kham-thǎam: phrór hèet dai rá-bòp khǒn-sòng jueng tham-hâi kòet kaan rórng-rian chên níi — Start with a question: why do transportation systems engender such complaints?"
    ],
    [
     "A",
     "แล้วจะตอบว่าอย่างไร",
     "láew jà tòrp wâa yàang-rai — And how do I answer?"
    ],
    [
     "B",
     "ถามอีกครั้ง วิศวกรของระบบขนส่งไร้ความสามารถ หรือมีอะไรที่เป็นเรื่องพื้นฐานมากกว่านั้นเกิดขึ้น",
     "thǎam ìik khráng: wít-sà-wá-korn khǒrng rá-bòp khǒn-sòng rái khwaam-sǎa-mâat rǔe mii à-rai thîi pen rûeang phúen-thǎan mâak kwàa nán kòet khûen — Ask again: are transportation engineers just incompetent, or is something more fundamental going on?"
    ],
    [
     "A",
     "ผมจะจบด้วย “กรุงโรมไม่ได้สร้างเสร็จภายในวันเดียว”",
     "phǒm jà jòp dûai \"krung rohm mâi dâi sâang sèt phaai-nai wan diao\" — I'll end with \"Rome wasn't built in a day\"."
    ],
    [
     "B",
     "หรือ “ถ้าคุณพลาดในการวางแผน คุณก็วางแผนที่จะพลาด”",
     "rǔe \"thâa khun phlâat nai kaan waang phǎen, khun kâw waang phǎen thîi jà phlâat\" — Or \"If you fail to plan, you plan to fail\"."
    ]
   ],
   "qs": [
    {
     "q": "How does B suggest opening the speech?",
     "a": [
      "With a question",
      "With a rhetorical question"
     ]
    },
    {
     "q": "Which saying will A end with?",
     "a": [
      "Rome wasn't built in a day"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write the opening of a short public speech (80–150 words) about a problem in your town's transport or planning. Open with a rhetorical question, build one ยิ่ง … ยิ่ง sentence, and close your point with ก็คือ … นั่นเอง.",
   "sub": "A question with เพราะเหตุใด … จึง, a balanced ยิ่ง … ยิ่ง correlative, one mirror-phrased line, and an emphatic closing with นั่นเอง.",
   "use": [
    "เพราะเหตุใด",
    "ยิ่ง",
    "นั่นเอง"
   ],
   "model": [
    "เพราะเหตุใดระบบขนส่งจึงทำให้เกิดการร้องเรียนเช่นนี้ ทำไมจึงเกิดความผิดพลาดได้ทุกวัน วิศวกรของระบบขนส่งไร้ความสามารถ หรือมีอะไรที่เป็นเรื่องพื้นฐานมากกว่านั้นเกิดขึ้น ยิ่งเราวางแผนน้อย ยิ่งเกิดความผิดพลาดมาก ถ้าคุณพลาดในการวางแผน คุณก็วางแผนที่จะพลาด ปัญหาของเราก็คือการวางแผนนั่นเอง",
    "The model stacks questions to frame the problem, answers with a ยิ่ง … ยิ่ง correlative and a mirror-phrased maxim, and lands the point with ก็คือ … นั่นเอง."
   ]
  }
 }
]);
