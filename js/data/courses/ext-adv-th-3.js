import { advBlock } from './_adv.js';

// Thai B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TH_3 = advBlock('th', 41, [
 {
  "level": "A1",
  "title": "ชอบ, รัก, ต้องการ: likes, loves and needs",
  "goal": "Say what you like, love, do not like and need, and ask someone else the same.",
  "can": [
   "Say ฉันชอบ … and ฉันไม่ชอบ … about food and things",
   "Say ฉันรัก … for strong liking and ask คุณรัก … ไหม?",
   "Say what you want or need with ฉันต้องการ …"
  ],
  "words": [
   [
    "ชอบ",
    "to like",
    "v",
    "chɔ̂ɔp"
   ],
   [
    "รัก",
    "to love",
    "v",
    "rák"
   ],
   [
    "ต้องการ",
    "to want; to need",
    "v",
    "dtɔ̂ng-gaan"
   ],
   [
    "ผลไม้",
    "fruit",
    "n",
    "pǒn-lá-máai"
   ],
   [
    "ดอกไม้",
    "flower",
    "n",
    "dɔ̀ɔk-máai"
   ],
   [
    "ไอศกรีม",
    "ice cream",
    "n",
    "ai-sà-griim"
   ],
   [
    "ภาษา",
    "language",
    "n",
    "paa-sǎa"
   ],
   [
    "ศิลปะ",
    "art",
    "n",
    "sǐn-lá-bpà"
   ],
   [
    "ช้าง",
    "elephant",
    "n",
    "cháang"
   ],
   [
    "แตงโม",
    "watermelon",
    "n",
    "dtɛɛng-moo"
   ],
   [
    "เงิน",
    "money",
    "n",
    "ngən"
   ],
   [
    "แมว",
    "cat",
    "n",
    "mɛɛo"
   ],
   [
    "เบียร์",
    "beer",
    "n",
    "biia"
   ]
  ],
  "grammar": {
   "title": "Liking, loving and needing: ชอบ, รัก, ต้องการ",
   "summary": "Put ชอบ (like), รัก (love) or ต้องการ (want, need) straight before the thing: ฉันชอบผลไม้ (I like fruit).",
   "body": [
    "Thai word order is subject, verb, object, so the liking verb sits between the person and the thing with nothing added: **ฉันชอบผลไม้** — I like fruit; **เขาชอบเสือ** — He likes tigers. The verb never changes for the person: **ทอมชอบส้ม** — Tom likes oranges.",
    "**รัก** is stronger than ชอบ. It is love for people (**ฉันรักเธอ** — I love you) and also strong liking for things: **ฉันรักไอศกรีม** — I love ice cream. To ask, add the question particle **ไหม** at the end: **คุณรักฉันไหม?** — Do you love me?",
    "The negative **ไม่** goes before the verb: **ไม่ชอบ** — don't like. **ฉันไม่ชอบชา** — I don't like tea; **ฉันไม่ชอบเด็ก** — I don't like kids.",
    "**ต้องการ** means to want or need something: **ทุกคนต้องการเงิน** — Everyone needs money; **ฉันต้องการคุณ** — I need you. It can also come before a verb: **ฉันต้องการเล่น** — I want to play."
   ],
   "ex": [
    [
     "ฉันชอบผลไม้",
     "chǎn chôp phǒn-lá-máai — I like fruit."
    ],
    [
     "ฉันไม่ชอบชา",
     "chǎn mâi chôp chaa — I don't like tea."
    ],
    [
     "ฉันรักไอศกรีม",
     "chǎn rák ai-sà-kriim — I love ice cream."
    ],
    [
     "คุณรักฉันไหม?",
     "khun rák chǎn mǎi? — Do you love me?"
    ],
    [
     "ทุกคนต้องการเงิน",
     "thúk khon tông-kaan ngoen — Everyone needs money."
    ],
    [
     "ฉันต้องการเล่น",
     "chǎn tông-kaan lên — I want to play."
    ]
   ],
   "drills": [
    [
     "Say in Thai: I like watermelon.",
     [
      "ฉันชอบแตงโม"
     ]
    ],
    [
     "Say in Thai: I love flowers.",
     [
      "ฉันรักดอกไม้"
     ]
    ],
    [
     "Say in Thai: I don't like her.",
     [
      "ฉันไม่ชอบเธอ"
     ]
    ],
    [
     "Say in Thai: I need you.",
     [
      "ฉันต้องการคุณ"
     ]
    ],
    [
     "Ask in Thai: Do you love him?",
     [
      "คุณรักเขาไหม"
     ]
    ],
    [
     "Say in Thai: You like elephants.",
     [
      "คุณชอบช้าง"
     ]
    ]
   ],
   "mistake": [
    "ฉันชอบไม่ชา",
    "ฉันไม่ชอบชา",
    "ไม่ goes before the verb (ไม่ชอบ), never after it."
   ]
  },
  "dialogue": {
   "title": "ชอบอะไร? What do you like?",
   "lines": [
    [
     "A",
     "คุณชอบผลไม้ไหม",
     "khun chôp phǒn-lá-máai mǎi? — Do you like fruit?"
    ],
    [
     "B",
     "ฉันชอบแตงโม",
     "chǎn chôp taeng-moo — I like watermelon."
    ],
    [
     "A",
     "ฉันรักไอศกรีม",
     "chǎn rák ai-sà-kriim — I love ice cream."
    ],
    [
     "B",
     "ฉันไม่ชอบไอศกรีม",
     "chǎn mâi chôp ai-sà-kriim — I don't like ice cream."
    ],
    [
     "A",
     "คุณต้องการอะไร?",
     "khun tông-kaan à-rai? — What do you want?"
    ],
    [
     "B",
     "ฉันต้องการอันนี้",
     "chǎn tông-kaan an-níi — I want this one."
    ]
   ],
   "qs": [
    {
     "q": "Which fruit does B like?",
     "a": [
      "Watermelon",
      "watermelon"
     ]
    },
    {
     "q": "What does A love?",
     "a": [
      "Ice cream",
      "ice cream"
     ]
    },
    {
     "q": "What does B want at the end?",
     "a": [
      "This one",
      "this one"
     ]
    }
   ]
  },
  "text": {
   "title": "สิ่งที่ฉันชอบ: things I like",
   "kind": "Story",
   "paras": [
    [
     "ฉันชอบภาษา ฉันชอบศิลปะ ฉันชอบดนตรีแจ๊ส",
     "chǎn chôp phaa-sǎa. chǎn chôp sǐn-lá-pà. chǎn chôp don-trii jáet. — I like languages. I like art. I like jazz music."
    ],
    [
     "ฉันรักแมว ฉันรักดอกไม้ ฉันไม่ชอบเบียร์",
     "chǎn rák maeo. chǎn rák dòk-máai. chǎn mâi chôp bia. — I love cats. I love flowers. I don't like beer."
    ],
    [
     "ทุกคนต้องการเงิน แต่ฉันต้องการความรัก",
     "thúk khon tông-kaan ngoen, tàe chǎn tông-kaan khwaam-rák. — Everyone needs money, but I need love."
    ]
   ],
   "qs": [
    {
     "q": "Name one thing the writer loves.",
     "a": [
      "Cats",
      "Flowers",
      "cats or flowers"
     ]
    },
    {
     "q": "What does the writer not like?",
     "a": [
      "Beer",
      "beer"
     ]
    },
    {
     "q": "What does the writer need?",
     "a": [
      "Love",
      "love"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–7 short sentences about yourself: things you like, one thing you love, one thing you don't like and one thing you need.",
   "sub": "Uses ชอบ, รัก, ไม่ชอบ and ต้องการ before a noun; every sentence starts with ฉัน or ผม.",
   "use": [
    "ชอบ",
    "รัก",
    "ต้องการ"
   ],
   "model": [
    "ฉันชอบภาษา ฉันชอบผลไม้ ฉันชอบแตงโม ฉันรักดอกไม้ ฉันรักไอศกรีม ฉันไม่ชอบเบียร์ ฉันต้องการเวลามากกว่านี้",
    "Each sentence is a short subject + verb + object line, and the negative ไม่ sits before ชอบ."
   ]
  }
 },
 {
  "level": "A2",
  "title": "ที่โรงแรม: booking a room and flying",
  "goal": "Book a hotel room for a number of nights, ask about free seats and deal with your passport and bags when you travel.",
  "can": [
   "Book with ฉันต้องการจอง … and say how long with สำหรับ … คืน",
   "Ask whether a seat is free with ที่นั่งนี้ว่างหรือไม่? or ยังมีที่นั่งว่างไหม",
   "Say where you stay with พักที่ and talk about กระเป๋า and หนังสือเดินทาง"
  ],
  "words": [
   [
    "โรงแรม",
    "hotel",
    "n",
    "roong-rɛɛm"
   ],
   [
    "จอง",
    "to book, to reserve",
    "v",
    "jɔɔng"
   ],
   [
    "ห้องพัก",
    "room (to stay in)",
    "n",
    "hɔ̂ng-pák"
   ],
   [
    "ห้องเดี่ยว",
    "single room",
    "n",
    "hông-dìao"
   ],
   [
    "พัก",
    "to stay",
    "v",
    "pák"
   ],
   [
    "ที่นั่ง",
    "seat",
    "n",
    "tîi-nâng"
   ],
   [
    "ว่าง",
    "free, available",
    "adj",
    "wâang"
   ],
   [
    "กระเป๋า",
    "bag",
    "n",
    "grà-bpǎo"
   ],
   [
    "หนังสือเดินทาง",
    "passport",
    "n",
    "nǎng-sʉ̌ʉ-dəən-taang"
   ],
   [
    "เที่ยวบิน",
    "flight",
    "n",
    "tîao-bin"
   ],
   [
    "แท็กซี่",
    "taxi",
    "n",
    "tɛ́k-sîi"
   ],
   [
    "นักท่องเที่ยว",
    "tourist",
    "n",
    "nák-tɔ̂ng-tîao"
   ],
   [
    "การเดินทาง",
    "travel, travelling",
    "n",
    "gaan-dəən-taang"
   ]
  ],
  "grammar": {
   "title": "Booking and staying: จอง, พักที่, สำหรับ … คืน",
   "summary": "Book with ต้องการจอง + the room: ฉันต้องการจองห้องเดี่ยว (I'd like to reserve a single room).",
   "body": [
    "To book, put **ต้องการ** (want) before **จอง** (reserve) and then the room: **ฉันต้องการจองห้องเดี่ยว** — I'd like to reserve a single room. The describing word follows the noun, the normal Thai order: ห้อง + เดี่ยว.",
    "Say how many nights with **สำหรับ** (for) + number + **คืน** (night): **เราต้องการห้องพักสำหรับสี่คืน** — We want a room for four nights. The number comes straight before คืน, the way it comes before a classifier in **ฉันมีแมวสองตัว** — I have two cats.",
    "Say where you stay with **พักที่** + place: **เขาพักที่โรงแรม** — He stayed at the hotel. Thai has no past tense, so only context or a time word shows when.",
    "To ask whether a seat is free, use **ว่าง** (free) with a question ending: **ที่นั่งนี้ว่างหรือไม่?** — Is this seat free? or **ยังมีที่นั่งว่างไหม** — Are any seats still available? A possible answer: **ที่นั่งทั้งหมดถูกจองไว้** — All the seats are reserved."
   ],
   "ex": [
    [
     "ฉันต้องการจองห้องเดี่ยว",
     "chǎn tông-kaan jong hông-dìao — I'd like to reserve a single room."
    ],
    [
     "เราต้องการห้องพักสำหรับสี่คืน",
     "rao tông-kaan hông-phák sǎm-ràp sìi khuen — We want a room for four nights."
    ],
    [
     "เขาพักที่โรงแรม",
     "khǎo phák thîi rong-raem — He stayed at the hotel."
    ],
    [
     "ยังมีที่นั่งว่างไหม",
     "yang mii thîi-nâng wâang mǎi? — Are any seats still available?"
    ],
    [
     "ที่นั่งทั้งหมดถูกจองไว้",
     "thîi-nâng tháng-mòt thùuk jong wái — All the seats are reserved."
    ],
    [
     "คุณต้องแสดงหนังสือเดินทางของคุณ",
     "khun tông sà-daeng nǎng-sǔe-doen-thaang khǒng khun — You must show your passport."
    ]
   ],
   "drills": [
    [
     "Say in Thai: I'd like to reserve a single room.",
     [
      "ฉันต้องการจองห้องเดี่ยว"
     ]
    ],
    [
     "Say in Thai: We want a room for four nights.",
     [
      "เราต้องการห้องพักสำหรับสี่คืน"
     ]
    ],
    [
     "Ask in Thai, ending with หรือไม่: Is this seat free?",
     [
      "ที่นั่งนี้ว่างหรือไม่"
     ]
    ],
    [
     "Say in Thai: There's a hotel there.",
     [
      "มีโรงแรมตรงนั้น"
     ]
    ],
    [
     "Say in Thai (use ผม): I need a taxi to the airport.",
     [
      "ผมต้องการแท็กซี่ไปสนามบิน"
     ]
    ],
    [
     "Ask in Thai: Where's your bag?",
     [
      "กระเป๋าของคุณอยู่ที่ไหน"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ที่โรงแรม: at the hotel desk",
   "lines": [
    [
     "A",
     "สวัสดีครับ ผมต้องการจองห้องเดี่ยวครับ",
     "sà-wàt-dii khráp, phǒm tông-kaan jong hông-dìao khráp — Hello, I'd like to reserve a single room."
    ],
    [
     "B",
     "ต้องการห้องพักกี่คืนคะ",
     "tông-kaan hông-phák kìi khuen khá? — How many nights would you like the room for?"
    ],
    [
     "A",
     "สำหรับสี่คืนครับ",
     "sǎm-ràp sìi khuen khráp — For four nights."
    ],
    [
     "B",
     "คุณต้องแสดงหนังสือเดินทางของคุณค่ะ",
     "khun tông sà-daeng nǎng-sǔe-doen-thaang khǒng khun khâ — You must show your passport."
    ],
    [
     "A",
     "ผมต้องการแท็กซี่ไปสนามบินพรุ่งนี้ครับ",
     "phǒm tông-kaan tháek-sîi pai sà-nǎam-bin phrûng-níi khráp — I need a taxi to the airport tomorrow."
    ],
    [
     "B",
     "ได้ค่ะ",
     "dâai khâ — Certainly."
    ]
   ],
   "qs": [
    {
     "q": "What kind of room does the guest want?",
     "a": [
      "A single room",
      "single room"
     ]
    },
    {
     "q": "For how many nights?",
     "a": [
      "Four",
      "four nights"
     ]
    },
    {
     "q": "What does the guest need tomorrow?",
     "a": [
      "A taxi to the airport",
      "a taxi"
     ]
    }
   ]
  },
  "text": {
   "title": "การเดินทางของฉัน: my trip",
   "kind": "Story",
   "paras": [
    [
     "ฉันรักการเดินทาง ฉันจะบินไปบอสตัน ฉันไม่เคยนั่งเครื่องบินมาก่อนเลย",
     "chǎn rák kaan-doen-thaang. chǎn jà bin pai bòs-tân. chǎn mâi khoei nâng khrûeang-bin maa kòn loei. — I love to travel. I'll be flying to Boston. I had never been on a plane before."
    ],
    [
     "ที่สนามบิน ฉันต้องแสดงหนังสือเดินทางของฉัน ที่นั่งทั้งหมดถูกจองไว้",
     "thîi sà-nǎam-bin chǎn tông sà-daeng nǎng-sǔe-doen-thaang khǒng chǎn. thîi-nâng tháng-mòt thùuk jong wái. — At the airport I had to show my passport. All the seats were reserved."
    ],
    [
     "ในบอสตัน ฉันพักที่โรงแรม มีนักท่องเที่ยวมากเกินไป",
     "nai bòs-tân chǎn phák thîi rong-raem. mii nák-thông-thîao mâak koen pai. — In Boston I stayed at a hotel. There were too many tourists."
    ]
   ],
   "qs": [
    {
     "q": "Where is the writer flying to?",
     "a": [
      "Boston",
      "To Boston"
     ]
    },
    {
     "q": "Had the writer flown before?",
     "a": [
      "No",
      "No, never"
     ]
    },
    {
     "q": "What was the problem in Boston?",
     "a": [
      "Too many tourists",
      "There were too many tourists"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (4–6 sentences) to a hotel: greet them, book a room for a number of nights, say when you arrive and ask for a taxi from the airport.",
   "sub": "Uses ต้องการจอง + room, สำหรับ … คืน, a time word and ends politely with ขอบคุณ and ครับ / ค่ะ.",
   "use": [
    "จอง",
    "ห้องเดี่ยว",
    "แท็กซี่"
   ],
   "model": [
    "สวัสดีค่ะ ฉันต้องการจองห้องเดี่ยวสำหรับสี่คืน ฉันจะบินไปบอสตันพรุ่งนี้ ฉันต้องการแท็กซี่จากสนามบินไปโรงแรม ขอบคุณค่ะ",
    "Books the room and the nights in one sentence, gives the time with พรุ่งนี้ and frames the message politely with สวัสดีค่ะ … ขอบคุณค่ะ."
   ]
  }
 },
 {
  "level": "B1",
  "title": "เริ่ม, เลิก, ไม่ … อีกต่อไป: starting, quitting and change",
  "goal": "Talk about habits you started or gave up, things that are no longer true and how your plans or life have changed.",
  "can": [
   "Say you began something with เริ่ม + verb and started over with เริ่มต้นใหม่",
   "Say you quit a habit with เลิก + verb and tell someone to stop with เลิก … ได้แล้ว",
   "Say 'no longer' with ไม่ … อีกต่อไป and report change with เปลี่ยนไปแล้ว"
  ],
  "words": [
   [
    "เริ่ม",
    "to begin, to start",
    "v",
    "rə̂əm"
   ],
   [
    "เริ่มต้น",
    "to start (out)",
    "v",
    "rə̂əm-dtôn"
   ],
   [
    "จุดเริ่มต้น",
    "starting point",
    "n",
    "jùt-rôem-tôn"
   ],
   [
    "เลิก",
    "to stop, to give up",
    "v",
    "lə̂ək"
   ],
   [
    "สูบบุหรี่",
    "to smoke",
    "v",
    "sùup bù-rìi"
   ],
   [
    "ตัดสินใจ",
    "to decide",
    "v",
    "dtàt sĭn jai"
   ],
   [
    "อีกต่อไป",
    "any longer, anymore",
    "adv",
    "ìik tòo pai"
   ],
   [
    "เปลี่ยนแปลง",
    "to change; change",
    "v",
    "plìan-plaeng"
   ],
   [
    "ยกเลิก",
    "to cancel",
    "v",
    "yók-lə̂ək"
   ],
   [
    "การประชุม",
    "meeting",
    "n",
    "gaan-bprà-chum"
   ],
   [
    "ง่าย",
    "easy",
    "adj",
    "ngâai"
   ],
   [
    "บุหรี่",
    "cigarette",
    "n",
    "bù-rìi"
   ],
   [
    "วิ่ง",
    "to run",
    "v",
    "wîng"
   ]
  ],
  "grammar": {
   "title": "Starting, quitting and no longer: เริ่ม, เลิก, ไม่ … อีกต่อไป",
   "summary": "Put เลิก before the habit you gave up: เขาตัดสินใจเลิกสูบบุหรี่ (He decided to quit smoking).",
   "body": [
    "**เริ่ม** (begin) goes straight before the activity: **เขาเริ่มวิ่ง** — He began to run; **ฉันเริ่มเรียนภาษาจีนเมื่อสัปดาห์ที่แล้ว** — I started learning Chinese last week. The fuller **เริ่มต้น** is common with a new phase: **เรากำลังเริ่มต้นชีวิตใหม่** — We're starting a new life; **ทำไมเราไม่เริ่มต้นใหม่** — Why don't we start over?",
    "**เลิก** (stop, give up) also goes before the activity: **เขาตัดสินใจเลิกสูบบุหรี่** — He decided to quit smoking. Put **การ** in front to talk about quitting as a thing: **การเลิกบุหรี่ไม่ใช่เรื่องง่าย** — It's not easy to quit smoking. As a sharp request, **เลิก … ได้แล้ว** means 'stop … now': **เลิกเรียกผมแบบนั้นได้แล้ว** — Stop calling me that.",
    "For 'no longer', keep the ordinary negative before the verb and add **อีกต่อไป** at the end: **ฉันไม่ใช่เด็กอีกต่อไป** — I'm not a child anymore; **สามีเก่าของฉันไม่อาศัยอยู่ในเมืองนี้อีกต่อไป** — My ex-husband no longer lives in this city. **อีกแล้ว** does the same job: **ผมสาบานว่าจะไม่ทำอย่างนั้นอีกแล้ว** — I swear I won't do that anymore.",
    "Report a change with **เปลี่ยนไป** + **แล้ว**: **แผนของเราเปลี่ยนไปแล้ว** — Our plans have changed; with the negative: **คุณไม่ได้เปลี่ยนไปเลย** — You haven't changed at all. **เปลี่ยนแปลง** is the fuller verb: **นั่นจะไม่เปลี่ยนแปลงอะไรทั้งสิ้น** — That won't change anything."
   ],
   "ex": [
    [
     "เขาตัดสินใจเลิกสูบบุหรี่",
     "khǎo tàt-sǐn-jai lôek sùup bù-rìi — He decided to quit smoking."
    ],
    [
     "ฉันเริ่มเรียนภาษาจีนเมื่อสัปดาห์ที่แล้ว",
     "chǎn rôem rian phaa-sǎa jiin mûea sàp-daa thîi láeo — I started learning Chinese last week."
    ],
    [
     "การเลิกบุหรี่ไม่ใช่เรื่องง่าย",
     "kaan lôek bù-rìi mâi châi rûeang ngâai — It's not easy to quit smoking."
    ],
    [
     "ฉันไม่ใช่เด็กอีกต่อไป",
     "chǎn mâi châi dèk ìik tòo pai — I'm not a child anymore."
    ],
    [
     "แผนของเราเปลี่ยนไปแล้ว",
     "phǎen khǒng rao plìan pai láeo — Our plans have changed."
    ],
    [
     "เรากำลังเริ่มต้นชีวิตใหม่",
     "rao kam-lang rôem-tôn chii-wít mài — We're starting a new life."
    ]
   ],
   "drills": [
    [
     "Say in Thai: He began to run.",
     [
      "เขาเริ่มวิ่ง"
     ]
    ],
    [
     "Say in Thai: I'm not a child anymore.",
     [
      "ฉันไม่ใช่เด็กอีกต่อไป"
     ]
    ],
    [
     "Say in Thai: I don't like you anymore.",
     [
      "ฉันไม่ชอบคุณอีกต่อไป"
     ]
    ],
    [
     "Ask in Thai: Why don't we start over?",
     [
      "ทำไมเราไม่เริ่มต้นใหม่"
     ]
    ],
    [
     "Say in Thai (use ผม): Stop calling me that.",
     [
      "เลิกเรียกผมแบบนั้นได้แล้ว"
     ]
    ],
    [
     "Say in Thai: You haven't changed at all.",
     [
      "คุณไม่ได้เปลี่ยนไปเลย"
     ]
    ]
   ],
   "mistake": [
    "ฉันอีกต่อไปไม่ใช่เด็ก",
    "ฉันไม่ใช่เด็กอีกต่อไป",
    "อีกต่อไป closes the sentence; the negative stays before the verb."
   ]
  },
  "dialogue": {
   "title": "เจอกันอีกครั้ง: meeting again",
   "lines": [
    [
     "A",
     "คุณไม่ได้เปลี่ยนไปเลย",
     "khun mâi dâai plìan pai loei — You haven't changed at all."
    ],
    [
     "B",
     "แต่ชีวิตฉันเปลี่ยนไปแล้ว ฉันเลิกสูบบุหรี่",
     "tàe chii-wít chǎn plìan pai láeo. chǎn lôek sùup bù-rìi — But my life has changed. I quit smoking."
    ],
    [
     "A",
     "การเลิกบุหรี่ไม่ใช่เรื่องง่าย",
     "kaan lôek bù-rìi mâi châi rûeang ngâai — It's not easy to quit smoking."
    ],
    [
     "B",
     "ฉันเริ่มเรียนภาษาจีนเมื่อสัปดาห์ที่แล้ว",
     "chǎn rôem rian phaa-sǎa jiin mûea sàp-daa thîi láeo — I started learning Chinese last week."
    ],
    [
     "A",
     "ทอมยังอยู่ที่นี่ไหม",
     "thom yang yùu thîi-nîi mǎi? — Is Tom still here?"
    ],
    [
     "B",
     "ทอมไม่อาศัยอยู่ในเมืองนี้อีกต่อไป",
     "thom mâi aa-sǎi yùu nai mueang níi ìik tòo pai — Tom no longer lives in this city."
    ],
    [
     "A",
     "นี่เป็นจุดเริ่มต้นที่ดี",
     "nîi pen jùt-rôem-tôn thîi dii — This is a great place to start."
    ]
   ],
   "qs": [
    {
     "q": "What habit did B give up?",
     "a": [
      "Smoking",
      "B quit smoking"
     ]
    },
    {
     "q": "What did B start last week?",
     "a": [
      "Learning Chinese",
      "Chinese lessons"
     ]
    },
    {
     "q": "Does Tom still live in the city?",
     "a": [
      "No",
      "No, not anymore"
     ]
    }
   ]
  },
  "text": {
   "title": "ชีวิตใหม่: a new life",
   "kind": "Story",
   "paras": [
    [
     "ปีที่แล้วผมตัดสินใจเลิกสูบบุหรี่ การเลิกบุหรี่ไม่ใช่เรื่องง่าย",
     "pii thîi láeo phǒm tàt-sǐn-jai lôek sùup bù-rìi. kaan lôek bù-rìi mâi châi rûeang ngâai. — Last year I decided to quit smoking. Quitting smoking is not easy."
    ],
    [
     "ผมเริ่มวิ่งทุกวัน ผมไม่ดื่มเบียร์อีกต่อไป",
     "phǒm rôem wîng thúk wan. phǒm mâi dùem bia ìik tòo pai. — I started running every day. I no longer drink beer."
    ],
    [
     "แผนของเราเปลี่ยนไปแล้ว เรากำลังเริ่มต้นชีวิตใหม่",
     "phǎen khǒng rao plìan pai láeo. rao kam-lang rôem-tôn chii-wít mài. — Our plans have changed. We're starting a new life."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer decide last year?",
     "a": [
      "To quit smoking",
      "to stop smoking"
     ]
    },
    {
     "q": "What does the writer do every day now?",
     "a": [
      "Runs",
      "He runs"
     ]
    },
    {
     "q": "What does the writer no longer drink?",
     "a": [
      "Beer",
      "beer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80–120 words) about a habit you started or gave up and how your life has changed since.",
   "sub": "Names the habit with เริ่ม or เลิก + verb, says what is no longer true with ไม่ … อีกต่อไป and sums up the change with เปลี่ยนไปแล้ว.",
   "use": [
    "เลิก",
    "เริ่ม",
    "อีกต่อไป"
   ],
   "model": [
    "ปีที่แล้วฉันตัดสินใจเลิกสูบบุหรี่ การเลิกบุหรี่ไม่ใช่เรื่องง่าย ฉันเริ่มวิ่งทุกวัน ฉันไม่สูบบุหรี่อีกต่อไป ชีวิตของฉันเปลี่ยนไปแล้ว",
    "Moves from the decision (ตัดสินใจเลิก) through the new habit (เริ่มวิ่ง) to the result (ไม่ … อีกต่อไป, เปลี่ยนไปแล้ว)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ถ้าฉันเป็นคุณ: unreal situations and wishes",
  "goal": "Give advice by imagining yourself in someone's place, talk about what would or could have happened, and express wishes.",
  "can": [
   "Advise with ถ้าฉันเป็นคุณ ฉันจะ (ไม่) … and the softer … หรอกถ้าฉันเป็นคุณ",
   "Mark an unreal result with คงจะ or อาจจะ after an ถ้า clause",
   "Wish with หวังว่า … จะ … ได้"
  ],
  "words": [
   [
    "หรอก",
    "really (softening a negative)",
    "particle",
    "rɔ̀k"
   ],
   [
    "ป่วย",
    "ill, sick",
    "adj",
    "bpùai"
   ],
   [
    "เยี่ยม",
    "to visit (a person)",
    "v",
    "yîiam"
   ],
   [
    "โรงพยาบาล",
    "hospital",
    "n",
    "roong-pá-yaa-baan"
   ],
   [
    "ขาย",
    "to sell",
    "v",
    "kǎai"
   ],
   [
    "ดนตรี",
    "music",
    "n",
    "don-dtrii"
   ],
   [
    "ย้อน",
    "to go back, to reverse",
    "v",
    "yɔ́ɔn"
   ],
   [
    "ความปรารถนา",
    "wish, desire",
    "n",
    "khwaam-pràat-thà-nǎa"
   ],
   [
    "อนาคต",
    "future",
    "n",
    "à-naa-kót"
   ],
   [
    "เป็นจริง",
    "to come true",
    "v",
    "pen jing"
   ],
   [
    "ความกล้า",
    "courage, guts",
    "n",
    "kwaam-glâa"
   ],
   [
    "ตัวสูง",
    "tall (of body)",
    "adj",
    "tua sǔung"
   ],
   [
    "บอก",
    "to tell",
    "v",
    "bɔ̀ɔk"
   ]
  ],
  "grammar": {
   "title": "Unreal situations: ถ้าฉันเป็นคุณ, คงจะ and หวังว่า … ได้",
   "summary": "Give advice through an imagined swap: ถ้าฉันเป็นคุณ ฉันจะไม่ทำมัน (If I were you, I wouldn't do it).",
   "body": [
    "Thai verbs carry no tense, so an unreal 'if' looks like a real one: **ถ้า** + situation, then **จะ** in the result. **ถ้าฉันเป็นคุณ ฉันจะไม่ทำมัน** — If I were you, I wouldn't do it. What makes it unreal is the content: I am not you.",
    "The ถ้า clause can also come second, and **หรอก** after the main clause softens the advice ('I really wouldn't'): **ฉันจะไม่กินมันหรอกถ้าฉันเป็นคุณ** — I wouldn't eat that if I were you; **ฉันจะไม่ดื่มมันหรอกถ้าฉันเป็นคุณ** — I wouldn't drink that if I were you.",
    "For an unreal result, **คงจะ** (would probably) replaces plain จะ: **ฉันคงจะขายหมาตัวนี้ถ้ามันตัวสูงกว่านี้** — I would sell this dog if it was taller. **อาจจะ** gives 'could have': **ถ้าฉันรู้เรื่องที่คุณป่วย ฉันอาจจะไปเยี่ยมคุณที่โรงพยาบาล** — If I had known about your illness, I could have visited you in the hospital.",
    "The same frame covers the past: **ถ้าผมรู้ผมจะบอกคุณ** is translated 'If I'd known, I would've told you'; only the context shows the time. Wishes use **หวังว่า … จะ … ได้**: **ผมหวังว่าผมจะย้อนเวลากลับไปได้** — I wish that I could turn back time; **ฉันหวังว่าคุณจะมากับเราได้** — I wish you could come with us."
   ],
   "ex": [
    [
     "ถ้าฉันเป็นคุณ ฉันจะไม่ทำมัน",
     "thâa chǎn pen khun, chǎn jà mâi tham man — If I were you, I wouldn't do it."
    ],
    [
     "ฉันจะไม่กินมันหรอกถ้าฉันเป็นคุณ",
     "chǎn jà mâi kin man ròk thâa chǎn pen khun — I wouldn't eat that if I were you."
    ],
    [
     "ฉันคงจะขายหมาตัวนี้ถ้ามันตัวสูงกว่านี้",
     "chǎn khong jà khǎai mǎa tua níi thâa man tua sǔung kwàa níi — I would sell this dog if it was taller."
    ],
    [
     "ถ้าฉันรู้เรื่องที่คุณป่วย ฉันอาจจะไปเยี่ยมคุณที่โรงพยาบาล",
     "thâa chǎn rúu rûeang thîi khun pùai, chǎn àat jà pai yîam khun thîi rong-phá-yaa-baan — If I had known about your illness, I could have visited you in the hospital."
    ],
    [
     "ผมหวังว่าผมจะย้อนเวลากลับไปได้",
     "phǒm wǎng wâa phǒm jà yón wee-laa klàp pai dâai — I wish that I could turn back time."
    ],
    [
     "ฉันหวังว่าคุณจะมากับเราได้",
     "chǎn wǎng wâa khun jà maa kàp rao dâai — I wish you could come with us."
    ]
   ],
   "drills": [
    [
     "Say in Thai: If I were you, I wouldn't do it.",
     [
      "ถ้าฉันเป็นคุณ ฉันจะไม่ทำมัน"
     ]
    ],
    [
     "Say in Thai, putting the 'if' clause last: I wouldn't drink that if I were you.",
     [
      "ฉันจะไม่ดื่มมันหรอกถ้าฉันเป็นคุณ"
     ]
    ],
    [
     "Say in Thai: I wish you could come with us.",
     [
      "ฉันหวังว่าคุณจะมากับเราได้"
     ]
    ],
    [
     "Say in Thai (use ผม): If I'd known, I would've told you.",
     [
      "ถ้าผมรู้ผมจะบอกคุณ"
     ]
    ],
    [
     "Say in Thai (use ผม): I wouldn't be able to live without music.",
     [
      "ผมอยู่ไม่ได้ถ้าไม่มีดนตรี"
     ]
    ],
    [
     "Say in Thai: Your wish will come true in the near future.",
     [
      "ความปรารถนาของคุณจะเป็นจริงในอนาคตอันใกล้"
     ]
    ]
   ],
   "mistake": [
    "ถ้าฉันเป็นคุณ ฉันไม่จะทำมัน",
    "ถ้าฉันเป็นคุณ ฉันจะไม่ทำมัน",
    "ไม่ follows จะ (จะไม่ทำ), as in every attested example."
   ]
  },
  "dialogue": {
   "title": "ไปเยี่ยมทอม: visiting Tom",
   "lines": [
    [
     "A",
     "ทอมป่วย เขาอยู่ที่โรงพยาบาล",
     "thom pùai, khǎo yùu thîi rong-phá-yaa-baan — Tom is ill. He's in the hospital."
    ],
    [
     "B",
     "ถ้าฉันรู้เรื่องที่ทอมป่วย ฉันอาจจะไปเยี่ยมเขาที่โรงพยาบาล",
     "thâa chǎn rúu rûeang thîi thom pùai, chǎn àat jà pai yîam khǎo thîi rong-phá-yaa-baan — If I had known Tom was ill, I could have visited him in the hospital."
    ],
    [
     "A",
     "เราจะไปเยี่ยมเขาพรุ่งนี้ ฉันหวังว่าคุณจะมากับเราได้",
     "rao jà pai yîam khǎo phrûng-níi. chǎn wǎng wâa khun jà maa kàp rao dâai — We're visiting him tomorrow. I wish you could come with us."
    ],
    [
     "B",
     "พรุ่งนี้ฉันต้องทำงาน",
     "phrûng-níi chǎn tông tham-ngaan — I have to work tomorrow."
    ],
    [
     "A",
     "ถ้าฉันเป็นคุณ ฉันจะไปวันนี้",
     "thâa chǎn pen khun, chǎn jà pai wan-níi — If I were you, I'd go today."
    ],
    [
     "B",
     "เป็นความคิดที่ดี ฉันจะไปวันนี้",
     "pen khwaam-khít thîi dii. chǎn jà pai wan-níi — Good idea. I'll go today."
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom?",
     "a": [
      "In the hospital",
      "in hospital"
     ]
    },
    {
     "q": "Why can't B go tomorrow?",
     "a": [
      "B has to work",
      "Because of work"
     ]
    },
    {
     "q": "What does A advise?",
     "a": [
      "To go today",
      "Go today"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has been ill and did not tell you. Write a short note (80–120 words): say what you could have done if you had known, give one piece of advice with ถ้าฉันเป็นคุณ, and end with a wish.",
   "sub": "Uses ถ้า … อาจจะ for the missed chance, ถ้าฉันเป็นคุณ ฉันจะ (ไม่) … for advice and หวังว่า … จะ … ได้ for the wish.",
   "use": [
    "ป่วย",
    "เยี่ยม",
    "โรงพยาบาล"
   ],
   "model": [
    "ถ้าฉันรู้เรื่องที่คุณป่วย ฉันอาจจะไปเยี่ยมคุณที่โรงพยาบาล ถ้าฉันเป็นคุณ ฉันจะไม่ไปทำงาน คุณต้องดื่มน้ำ ฉันหวังว่าคุณจะมากับเราได้",
    "Moves from the unreal past (อาจจะ) to advice (ถ้าฉันเป็นคุณ) and a wish (หวังว่า … ได้) without any tense marking."
   ]
  }
 },
 {
  "level": "B2",
  "title": "การ and ความ: turning verbs and adjectives into nouns",
  "goal": "Talk about activities, feelings and ideas as things by building nouns with การ and ความ.",
  "can": [
   "Name an activity with การ + verb: การเรียนภาษา, การสอบ",
   "Name a quality or feeling with ความ + adjective or verb: ความสุข, ความจริง",
   "Judge an activity with … เป็นเรื่องง่าย / ไม่ใช่เรื่องง่าย"
  ],
  "words": [
   [
    "การ",
    "(turns a verb into a noun: -ing, -tion)",
    "particle",
    "gaan"
   ],
   [
    "ความ",
    "(turns an adjective or verb into a noun: -ness)",
    "particle",
    "kwaam"
   ],
   [
    "ความสุข",
    "happiness",
    "n",
    "kwaam-sùk"
   ],
   [
    "ความจริง",
    "truth",
    "n",
    "kwaam-jing"
   ],
   [
    "ความผิด",
    "fault",
    "n",
    "kwaam-pìt"
   ],
   [
    "ความฝัน",
    "dream",
    "n",
    "kwaam-fǎn"
   ],
   [
    "ความช่วยเหลือ",
    "help",
    "n",
    "kwaam-chûai-lʉ̌ʉa"
   ],
   [
    "ความผิดพลาด",
    "mistake, error",
    "n",
    "kwaam-pìt-plâat"
   ],
   [
    "ความรัก",
    "love",
    "n",
    "khwaam-rák"
   ],
   [
    "การศึกษา",
    "education",
    "n",
    "gaan-sʉ̀k-sǎa"
   ],
   [
    "การสอบ",
    "exam",
    "n",
    "gaan-sɔ̀ɔp"
   ],
   [
    "บทเรียน",
    "lesson",
    "n",
    "bòt-riian"
   ],
   [
    "เรื่อง",
    "matter, story",
    "n",
    "rʉ̂ʉang"
   ]
  ],
  "grammar": {
   "title": "Making nouns: การ + verb, ความ + adjective or verb",
   "summary": "Put การ before a verb to name the activity: การเรียนภาษาต้องใช้เวลา (Learning a language takes time).",
   "body": [
    "Thai has little affixation, but two front words do the work of English -ing, -tion and -ness. **การ** + verb names an activity or event: **การเรียนภาษาต้องใช้เวลา** — Learning a language takes time; **การแต่งเพลงเป็นงานอดิเรกของผม** — Songwriting is a hobby of mine.",
    "**ความ** + adjective or verb names a quality, feeling or idea: สุข → **ความสุข** (happiness), จริง → **ความจริง** (truth), รัก → **ความรัก** (love). **ความสุขคืออะไร?** — What is happiness? **ผมอยากรู้ความจริง** — I wanted to know the truth. With **มี** a ความ- noun states a feeling: **ฉันมีความสุข** — I am happy (literally 'I have happiness').",
    "Once formed, the phrase behaves like any noun: it can be the subject, take **ของ** for an owner and be described after it. **ความฝันของเธอคือไปเที่ยวปารีส** — Her dream is to visit Paris; **ความรักของฉันสำหรับเขาลดลงแล้ว** — My love for him has already cooled; **การตายของทอมไม่ใช่การฆ่าตัวตาย** — Tom's death wasn't a suicide.",
    "A common way to judge something is subject + **เป็นเรื่อง** + adjective ('is a … matter'): **บทเรียนแรกเป็นเรื่องง่าย** — The first lesson is easy; **หมากรุกเป็นเรื่องยาก** — Chess is hard. The nominalised subject fits the same frame: **การสอบนั้นง่ายมาก** — The exam was very easy."
   ],
   "ex": [
    [
     "การเรียนภาษาต้องใช้เวลา",
     "kaan rian phaa-sǎa tông chái wee-laa — Learning a language takes time."
    ],
    [
     "ความสุขคืออะไร?",
     "khwaam-sùk khue à-rai? — What is happiness?"
    ],
    [
     "ความฝันของเธอคือไปเที่ยวปารีส",
     "khwaam-fǎn khǒng thoe khue pai thîao paa-rîit — Her dream is to visit Paris."
    ],
    [
     "การแต่งเพลงเป็นงานอดิเรกของผม",
     "kaan tàeng phleng pen ngaan à-dì-rèek khǒng phǒm — Songwriting is a hobby of mine."
    ],
    [
     "ฉันมีความสุข",
     "chǎn mii khwaam-sùk — I am happy."
    ],
    [
     "บทเรียนแรกเป็นเรื่องง่าย",
     "bòt-rian râek pen rûeang ngâai — The first lesson is easy."
    ]
   ],
   "drills": [
    [
     "Say in Thai: Learning a language takes time.",
     [
      "การเรียนภาษาต้องใช้เวลา"
     ]
    ],
    [
     "Ask in Thai: What is happiness?",
     [
      "ความสุขคืออะไร"
     ]
    ],
    [
     "Say in Thai: Tom needs help.",
     [
      "ทอมต้องการความช่วยเหลือ"
     ]
    ],
    [
     "Say in Thai (use ฉัน): That's not my fault.",
     [
      "นั่นไม่ใช่ความผิดของฉัน"
     ]
    ],
    [
     "Say in Thai: Kissing can spread the virus.",
     [
      "การจูบสามารถแพร่กระจายไวรัสได้"
     ]
    ],
    [
     "Say in Thai: The exam was very easy.",
     [
      "การสอบนั้นง่ายมาก"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ความฝัน: dreams",
   "lines": [
    [
     "A",
     "ความฝันของคุณคืออะไร",
     "khwaam-fǎn khǒng khun khue à-rai? — What is your dream?"
    ],
    [
     "B",
     "ความฝันของฉันคือไปเที่ยวปารีส",
     "khwaam-fǎn khǒng chǎn khue pai thîao paa-rîit — My dream is to visit Paris."
    ],
    [
     "A",
     "การเดินทางต้องใช้เงิน",
     "kaan-doen-thaang tông chái ngoen — Travelling takes money."
    ],
    [
     "B",
     "ใช่ แต่การเดินทางทำให้ฉันมีความสุข",
     "châi, tàe kaan-doen-thaang tham hâi chǎn mii khwaam-sùk — Yes, but travelling makes me happy."
    ],
    [
     "A",
     "การแต่งเพลงเป็นงานอดิเรกของผม",
     "kaan tàeng phleng pen ngaan à-dì-rèek khǒng phǒm — Songwriting is a hobby of mine."
    ],
    [
     "B",
     "ความสุขคืออะไร? บางทีมันคือการทำสิ่งที่เรารัก",
     "khwaam-sùk khue à-rai? baang-thii man khue kaan tham sìng thîi rao rák — What is happiness? Perhaps it's doing what we love."
    ]
   ],
   "qs": [
    {
     "q": "What is B's dream?",
     "a": [
      "To visit Paris",
      "Visiting Paris"
     ]
    },
    {
     "q": "What is A's hobby?",
     "a": [
      "Songwriting",
      "Writing songs"
     ]
    },
    {
     "q": "What makes B happy?",
     "a": [
      "Travelling",
      "Travel"
     ]
    }
   ]
  },
  "text": {
   "title": "การศึกษาและความสุข: education and happiness",
   "kind": "Opinion",
   "paras": [
    [
     "การเรียนภาษาต้องใช้เวลา บทเรียนแรกเป็นเรื่องง่าย แต่การสอบไม่ใช่เรื่องง่าย",
     "kaan rian phaa-sǎa tông chái wee-laa. bòt-rian râek pen rûeang ngâai, tàe kaan-sòp mâi châi rûeang ngâai. — Learning a language takes time. The first lesson is easy, but the exam is not."
    ],
    [
     "การศึกษาบนโลกใบนี้ทำให้ผิดหวัง หลายคนคิดว่าการสอบสำคัญกว่าความสุข",
     "kaan-sùek-sǎa bon lôok bai níi tham hâi phìt-wǎng. lǎai khon khít wâa kaan-sòp sǎm-khan kwàa khwaam-sùk. — Education in this world disappoints me. Many people think exams matter more than happiness."
    ],
    [
     "ความผิดพลาดไม่ใช่ความผิด ความจริงคือเราเรียนจากความผิดพลาด",
     "khwaam-phìt-phlâat mâi châi khwaam-phìt. khwaam-jing khue rao rian jàak khwaam-phìt-phlâat. — A mistake is not a fault. The truth is that we learn from mistakes."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what takes time?",
     "a": [
      "Learning a language",
      "learning languages"
     ]
    },
    {
     "q": "What do many people think matters more than happiness?",
     "a": [
      "Exams",
      "the exam"
     ]
    },
    {
     "q": "What do we learn from, according to the last paragraph?",
     "a": [
      "Mistakes",
      "our mistakes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "เอง, ด้วยตัวเอง, เท่านั้น: emphasis and focus",
  "goal": "Stress who did something, say 'by oneself' and 'one's own', and single out the only person or amount that counts.",
  "can": [
   "Stress the doer with … เอง and 'by oneself' with ด้วยตัวเอง",
   "Single out one person with … เท่านั้นที่ … and … เป็นคนเดียวที่ …",
   "Limit an amount with แค่ … เท่านั้น"
  ],
  "words": [
   [
    "เอง",
    "oneself; precisely (emphatic)",
    "particle",
    "eeng"
   ],
   [
    "ตัวเอง",
    "oneself",
    "n",
    "dtuua-eeng"
   ],
   [
    "ด้วยตัวเอง",
    "by oneself",
    "adv",
    "dûai tua-eeng"
   ],
   [
    "เท่านั้น",
    "only",
    "adv",
    "tâo-nán"
   ],
   [
    "แค่",
    "just, only",
    "adv",
    "kɛ̂ɛ"
   ],
   [
    "คนเดียว",
    "the only one; alone",
    "n",
    "kon-diao"
   ],
   [
    "ปกป้อง",
    "to protect",
    "v",
    "bpòk-bpɔ̂ng"
   ],
   [
    "เงา",
    "shadow",
    "n",
    "ngao"
   ],
   [
    "วาด",
    "to draw",
    "v",
    "wâat"
   ],
   [
    "โกหก",
    "to lie",
    "v",
    "goo-hòk"
   ],
   [
    "ควบคุม",
    "to control",
    "v",
    "kûuap-kum"
   ],
   [
    "เหรียญ",
    "coin; dollar",
    "n",
    "rǐian"
   ],
   [
    "วุ่นวาย",
    "chaotic, messy",
    "adj",
    "wûn-waai"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: เอง, ด้วยตัวเอง, เท่านั้นที่",
   "summary": "Put เอง at the end to stress 'myself, no one else': ฉันต้องการทำมันเอง (I want to do it myself).",
   "body": [
    "**เอง** at the end of a clause stresses that the subject does it and nobody else: **ฉันต้องการทำมันเอง** — I want to do it myself; **ไม่ต้องกังวล ฉันจะปกป้องเธอเอง** — Don't worry, I will protect her. Straight after a pronoun it identifies: **ฉันเอง** — It's me.",
    "After an owner, **เอง** means 'own': **เธอกลัวเงาของเธอเอง** — She is afraid of her own shadow. **ตัวเอง** is 'oneself' as an object: **คุณกำลังโกหกตัวเอง** — You're lying to yourself; and **ด้วยตัวเอง** means 'by oneself, unaided': **ทอมวาดรูปนี้ด้วยตัวเองเหรอ?** — Did Tom draw this picture by himself?",
    "To present one person as the only one, put **เท่านั้นที่** after the noun: **พระเจ้าเท่านั้นที่รู้** — Only God knows; **ทอมเท่านั้นที่จะมีความกล้าที่จะทำสิ่งอย่างนั้น** — Only Tom would have the guts to do that kind of thing. **เป็นคนเดียวที่** gives 'the only one who': **ทอมเป็นคนเดียวที่ทำได้** — Tom is the only one that can do that.",
    "To limit an amount, frame it with **แค่ … เท่านั้น** (just … only): **ฉันใช้เงินแค่สามเหรียญเท่านั้น** — I only spent three dollars. To point at the person responsible, use **เป็นคนทำ … เอง**: **ผมเป็นคนทำเรื่องวุ่นวายนี้เอง** — I'm the one who made this mess."
   ],
   "ex": [
    [
     "ฉันต้องการทำมันเอง",
     "chǎn tông-kaan tham man eeng — I want to do it myself."
    ],
    [
     "เธอกลัวเงาของเธอเอง",
     "thoe klua ngao khǒng thoe eeng — She is afraid of her own shadow."
    ],
    [
     "ทอมวาดรูปนี้ด้วยตัวเองเหรอ?",
     "thom wâat rûup níi dûai tua-eeng rǒe? — Did Tom draw this picture by himself?"
    ],
    [
     "พระเจ้าเท่านั้นที่รู้",
     "phrá-jâo thâo-nán thîi rúu — Only God knows."
    ],
    [
     "ทอมเป็นคนเดียวที่ทำได้",
     "thom pen khon diao thîi tham dâai — Tom is the only one that can do that."
    ],
    [
     "ฉันใช้เงินแค่สามเหรียญเท่านั้น",
     "chǎn chái ngoen khâe sǎam rǐan thâo-nán — I only spent three dollars."
    ]
   ],
   "drills": [
    [
     "Say in Thai: Only God knows.",
     [
      "พระเจ้าเท่านั้นที่รู้"
     ]
    ],
    [
     "Say in Thai: You're lying to yourself.",
     [
      "คุณกำลังโกหกตัวเอง"
     ]
    ],
    [
     "Say in Thai: You need to control yourself.",
     [
      "คุณจำเป็นจะต้องควบคุมตัวเอง"
     ]
    ],
    [
     "Say in Thai: Tom is the only one that can do that.",
     [
      "ทอมเป็นคนเดียวที่ทำได้"
     ]
    ],
    [
     "Say in Thai, stressing 'myself' with เอง: I want to do it myself.",
     [
      "ฉันต้องการทำมันเอง"
     ]
    ],
    [
     "Say in Thai (use ผม): I'm the one who made this mess.",
     [
      "ผมเป็นคนทำเรื่องวุ่นวายนี้เอง"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ใครทำ? who did it?",
   "lines": [
    [
     "A",
     "ใครทำเรื่องวุ่นวายนี้",
     "khrai tham rûeang wûn-waai níi? — Who made this mess?"
    ],
    [
     "B",
     "ผมเป็นคนทำเรื่องวุ่นวายนี้เอง",
     "phǒm pen khon tham rûeang wûn-waai níi eeng — I'm the one who made this mess."
    ],
    [
     "A",
     "ทอมวาดรูปนี้ด้วยตัวเองเหรอ?",
     "thom wâat rûup níi dûai tua-eeng rǒe? — Did Tom draw this picture by himself?"
    ],
    [
     "B",
     "ใช่ ทอมเป็นคนเดียวที่ทำได้",
     "châi, thom pen khon diao thîi tham dâai — Yes, Tom is the only one who can do that."
    ],
    [
     "A",
     "รูปนี้ราคาเท่าไหร่",
     "rûup níi raa-khaa thâo-rài? — How much was this picture?"
    ],
    [
     "B",
     "ผมใช้เงินแค่สามเหรียญเท่านั้น",
     "phǒm chái ngoen khâe sǎam rǐan thâo-nán — I only spent three dollars."
    ]
   ],
   "qs": [
    {
     "q": "Who made the mess?",
     "a": [
      "B",
      "B did"
     ]
    },
    {
     "q": "Who drew the picture?",
     "a": [
      "Tom",
      "Tom, by himself"
     ]
    },
    {
     "q": "How much did B spend?",
     "a": [
      "Three dollars",
      "only three dollars"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ประมาณ, ส่วนใหญ่, จำนวนมาก: describing quantities and data",
  "goal": "Report figures, estimates, majorities and trends in the style of Thai news and reference writing.",
  "can": [
   "Estimate with ประมาณ + number and set a floor with อย่างน้อย",
   "Describe a majority with noun + ส่วนใหญ่ and a large number with noun + จำนวนมาก",
   "Report trends with เพิ่มขึ้น, ลดลง, สูงขึ้น, … เท่า and เปอร์เซ็นต์"
  ],
  "words": [
   [
    "ประมาณ",
    "about, approximately",
    "adv",
    "bprà-maan"
   ],
   [
    "ส่วนใหญ่",
    "most; mostly",
    "adj",
    "sùan-yài"
   ],
   [
    "จำนวน",
    "number, amount",
    "n",
    "jam-nuuan"
   ],
   [
    "จำนวนมาก",
    "a large number (of)",
    "adj",
    "jam-nuan mâak"
   ],
   [
    "อย่างน้อย",
    "at least",
    "adv",
    "yàang nɔ́ɔi"
   ],
   [
    "ล้าน",
    "million",
    "n",
    "láan"
   ],
   [
    "เปอร์เซ็นต์",
    "percent",
    "n",
    "bpəə-sen"
   ],
   [
    "เพิ่มขึ้น",
    "to increase, to rise",
    "v",
    "phôem khûen"
   ],
   [
    "ลดลง",
    "to decrease, to fall",
    "v",
    "lót long"
   ],
   [
    "สูงขึ้น",
    "to rise, to go up",
    "v",
    "sǔung khûen"
   ],
   [
    "ตัวเลข",
    "figure, number",
    "n",
    "dtuua-lêek"
   ],
   [
    "เท่า",
    "times (-fold)",
    "n",
    "tâo"
   ],
   [
    "ราคา",
    "price",
    "n",
    "raa-kaa"
   ],
   [
    "เศรษฐกิจ",
    "economy",
    "n",
    "sèet-tà-gìt"
   ]
  ],
  "grammar": {
   "title": "Quantities and estimates: ประมาณ, ส่วนใหญ่, จำนวนมาก, อย่างน้อย",
   "summary": "Put ประมาณ before a number for an estimate: ฉันจ่ายไปประมาณ 50 ดอลลาร์ (I paid about 50 bucks).",
   "body": [
    "**ประมาณ** (about) goes right before the number: **ฉันจ่ายไปประมาณ 50 ดอลลาร์** — I paid about 50 bucks. In formal reports: **ในปัจจุบัน มีคนอเมริกาประมาณ 31 ล้านคนที่อายุเกินหกสิบห้าปี** — At present there are about 31 million Americans over the age of sixty-five. Note the order number + **ล้าน** + classifier **คน**.",
    "**ส่วนใหญ่** (most) follows the noun it limits, in line with Thai noun-first order: **คนส่วนใหญ่คิดว่าฉันบ้า** — Most people think I'm crazy; **นักเรียนส่วนใหญ่เตรียมความพร้อมสำหรับการสอบปลายภาค** — Most students are preparing for the final exams. After a pronoun group it works the same way: **พวกเราส่วนใหญ่ต้องทำเช่นนั้น** — Most of us need to do that.",
    "**จำนวนมาก** (a large number of) also follows the noun: **นักเรียนจำนวนมากทำงานนอกเวลา** — A lot of students do part-time jobs; **ในเวนิสมีนักท่องเที่ยวจำนวนมากเสมอ** — In Venice, there are always lots of tourists. **จำนวน** alone names the figure, and **อย่างน้อย** sets a minimum: **จำนวนผู้เสียชีวิตมีอย่างน้อย 15 คน ซึ่งเป็นตัวเลขที่คาดว่าจะสูงขึ้น** — The death toll is at least 15, a figure which is expected to rise.",
    "Trends put a direction word after the verb: **ราคายังคงเพิ่มขึ้น** — Prices continued to rise; **ความรักของฉันสำหรับเขาลดลงแล้ว** — My love for him has already cooled. Multiples take **เท่า**: **ตั้งแต่นั้นเป็นต้นมา เศรษฐกิจของประเทศจีนได้เติบโตเพิ่มขึ้นถึง 90 เท่า** — Since then, China's economic size has grown by 90 times; percentages take **เปอร์เซ็นต์**: **ทอมได้ค่าจ้างเพิ่มสามสิบเปอร์เซ็นต์** — Tom got a thirty percent pay raise."
   ],
   "ex": [
    [
     "ฉันจ่ายไปประมาณ 50 ดอลลาร์",
     "chǎn jàai pai prà-maan 50 don-lâa — I paid about 50 bucks."
    ],
    [
     "คนส่วนใหญ่คิดว่าฉันบ้า",
     "khon sùan-yài khít wâa chǎn bâa — Most people think I'm crazy."
    ],
    [
     "นักเรียนจำนวนมากทำงานนอกเวลา",
     "nák-rian jam-nuan mâak tham-ngaan nôk wee-laa — A lot of students do part-time jobs."
    ],
    [
     "ราคายังคงเพิ่มขึ้น",
     "raa-khaa yang khong phôem khûen — Prices continued to rise."
    ],
    [
     "จำนวนผู้เสียชีวิตมีอย่างน้อย 15 คน ซึ่งเป็นตัวเลขที่คาดว่าจะสูงขึ้น",
     "jam-nuan phûu sǐa-chii-wít mii yàang nóoi 15 khon, sûeng pen tua-lêek thîi khâat wâa jà sǔung khûen — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "ทอมได้ค่าจ้างเพิ่มสามสิบเปอร์เซ็นต์",
     "thom dâai khâa-jâang phôem sǎam-sìp poe-sen — Tom got a thirty percent pay raise."
    ]
   ],
   "drills": [
    [
     "Say in Thai: Most people think I'm crazy.",
     [
      "คนส่วนใหญ่คิดว่าฉันบ้า"
     ]
    ],
    [
     "Say in Thai: Prices continued to rise.",
     [
      "ราคายังคงเพิ่มขึ้น"
     ]
    ],
    [
     "Say in Thai: Many trees fell down.",
     [
      "ต้นไม้จำนวนมากล้มลง"
     ]
    ],
    [
     "Say in Thai: Most of us need to do that.",
     [
      "พวกเราส่วนใหญ่ต้องทำเช่นนั้น"
     ]
    ],
    [
     "Say in Thai: Tom got a thirty percent pay raise.",
     [
      "ทอมได้ค่าจ้างเพิ่มสามสิบเปอร์เซ็นต์"
     ]
    ],
    [
     "Say in Thai: A lot of people are dealing with allergies now.",
     [
      "ผู้คนจำนวนมากกำลังเผชิญกับอาการแพ้ในขณะนี้"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ตัวเลขในรายงาน: the figures in the report",
   "lines": [
    [
     "A",
     "นักเรียนส่วนใหญ่ทำงานนอกเวลาไหม",
     "nák-rian sùan-yài tham-ngaan nôk wee-laa mǎi? — Do most students work part-time?"
    ],
    [
     "B",
     "นักเรียนจำนวนมากทำงานนอกเวลา แต่ไม่ใช่ส่วนใหญ่",
     "nák-rian jam-nuan mâak tham-ngaan nôk wee-laa, tàe mâi châi sùan-yài — A lot of students work part-time, but not most."
    ],
    [
     "A",
     "ราคาเพิ่มขึ้นเท่าไหร่",
     "raa-khaa phôem khûen thâo-rài? — How much have prices risen?"
    ],
    [
     "B",
     "ประมาณสามสิบเปอร์เซ็นต์",
     "prà-maan sǎam-sìp poe-sen — About thirty percent."
    ],
    [
     "A",
     "ราคายังคงเพิ่มขึ้น",
     "raa-khaa yang khong phôem khûen — Prices continued to rise."
    ],
    [
     "B",
     "ใช่ และจำนวนนักท่องเที่ยวลดลง",
     "châi, láe jam-nuan nák-thông-thîao lót long — Yes, and the number of tourists has fallen."
    ]
   ],
   "qs": [
    {
     "q": "Do most students work part-time, according to B?",
     "a": [
      "No",
      "Many do, but not most"
     ]
    },
    {
     "q": "By about how much have prices risen?",
     "a": [
      "About thirty percent",
      "30 percent"
     ]
    },
    {
     "q": "What has fallen?",
     "a": [
      "The number of tourists",
      "tourist numbers"
     ]
    }
   ]
  },
  "text": {
   "title": "ตัวเลขจากทั่วโลก: figures from around the world",
   "kind": "Article",
   "paras": [
    [
     "น้ำ 20 เปอร์เซ็นต์ไหลออกจากแม่น้ำต่าง ๆ ของโลกลงสู่มหาสมุทรนั้นมาจากแอมะซอน ซุนดาร์บันส์ครอบคลุมพื้นที่ 3,850 ตร.กม. ซึ่งประมาณหนึ่งในสามปกคลุมด้วยน้ำ/พื้นที่ที่เป็นบึง",
     "náam 20 poe-sen lǎi òk jàak mâe-náam tàang tàang khǒng lôok long sùu má-hǎa-sà-mùt nán maa jàak ae-má-son. sun-daa-ban khrop-khlum phúen-thîi 3,850 tà-raang kì-loo-mét sûeng prà-maan nùeng nai sǎam pòk-khlum dûai náam rǔe phúen-thîi thîi pen bueng. — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon. The Sundarbans cover an area of 3,850 km², of which about one-third is covered in water or marsh."
    ],
    [
     "ตั้งแต่นั้นเป็นต้นมา เศรษฐกิจของประเทศจีนได้เติบโตเพิ่มขึ้นถึง 90 เท่า ในปัจจุบัน มีคนอเมริกาประมาณ 31 ล้านคนที่อายุเกินหกสิบห้าปี",
     "tâng-tàe nán pen tôn maa sèt-thà-kìt khǒng prà-thêet jiin dâai toe-to phôem khûen thǔeng 90 thâo. nai pàt-ju-ban mii khon a-mee-ri-kaa prà-maan 31 láan khon thîi aa-yú koen hòk-sìp-hâa pii. — Since then, China's economic size has grown by 90 times. At present there are about 31 million Americans over the age of sixty-five."
    ],
    [
     "ในระดับสากล มีองค์กรทัวร์วิ่งอยู่เกือบ 200 แห่ง ส่วนใหญ่ดำเนินการโดยอิสระ ผู้คนกว่าสี่ล้านคนไปเข้าร่วมพิธีศพที่กรุงโรม",
     "nai rá-dàp sǎa-kon mii ong-kon thua wîng yùu kùeap 200 hàeng, sùan-yài dam-noen-kaan dooi ìt-sà-rà. phûu-khon kwàa sìi láan khon pai khâo-rûam phí-thii sòp thîi krung-room. — Internationally, there are nearly 200 running tour organizations; most of them operate independently. Over four million people went to Rome to attend the funeral."
    ]
   ],
   "qs": [
    {
     "q": "What share of the water that rivers carry to the oceans comes from the Amazon?",
     "a": [
      "20 percent",
      "Twenty percent"
     ]
    },
    {
     "q": "By how many times has China's economy grown?",
     "a": [
      "90 times",
      "Ninety times"
     ]
    },
    {
     "q": "How do most running tour organizations operate?",
     "a": [
      "Independently",
      "They operate independently"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "เนื่องจาก … จึง and ซึ่ง: formal cause and comment clauses",
  "goal": "Write formal sentences that give causes with เนื่องจาก … จึง and add relative or comment clauses with ซึ่ง.",
  "can": [
   "Give a formal cause with เนื่องจาก after or before the result",
   "Mark the result of a fronted cause with จึง after the subject",
   "Add a formal relative or a comment on a whole clause with ซึ่ง"
  ],
  "words": [
   [
    "เนื่องจาก",
    "because, due to (formal)",
    "conj",
    "nûeang-jàak"
   ],
   [
    "ซึ่ง",
    "which, who (formal relative)",
    "conj",
    "sʉ̂ng"
   ],
   [
    "จึง",
    "therefore, so",
    "conj",
    "jʉng"
   ],
   [
    "ลูกพี่ลูกน้อง",
    "cousin",
    "n",
    "lûuk-pîi-lûuk-nɔ́ɔng"
   ],
   [
    "สภาพอากาศ",
    "weather conditions",
    "n",
    "sà-pâap-aa-gàat"
   ],
   [
    "เลื่อน",
    "to postpone",
    "v",
    "lʉ̂ʉan"
   ],
   [
    "ผู้จัดการ",
    "manager",
    "n",
    "pûu-jàt-gaan"
   ],
   [
    "เข้าขา",
    "to get along with",
    "v",
    "khâo khǎa"
   ],
   [
    "ล่วงหน้า",
    "in advance",
    "adv",
    "lûuang-nâa"
   ],
   [
    "เต็ม",
    "full",
    "adj",
    "dtem"
   ],
   [
    "ผลกระทบ",
    "impact, effect",
    "n",
    "pǒn-grà-tóp"
   ],
   [
    "ประเมิน",
    "to assess, to estimate",
    "v",
    "prà-moen"
   ],
   [
    "พายุ",
    "storm",
    "n",
    "paa-yú"
   ],
   [
    "เครียด",
    "tense, stressed",
    "adj",
    "krîiat"
   ]
  ],
  "grammar": {
   "title": "Formal cause and comment: เนื่องจาก … จึง and ซึ่ง",
   "summary": "Give a formal reason with เนื่องจาก: การประชุมถูกเลื่อนออกไปเนื่องจากสภาพอากาศที่เลวร้าย (The meeting was postponed due to the bad weather).",
   "body": [
    "**เนื่องจาก** (because, due to) is the cause word of the corpus's formal and news sentences, where conversation would often use เพราะ. After the result it introduces the cause: **การประชุมถูกเลื่อนออกไปเนื่องจากสภาพอากาศที่เลวร้าย** — The meeting was postponed due to the bad weather; **เขาออกจากทีมเนื่องจากเขาไม่เข้าขากับผู้จัดการ** — He left his team as he could not get along with the manager.",
    "When the cause comes first, the result clause takes **จึง** (therefore), placed after its subject: **เนื่องจากการโทรถูกส่งผ่านอินเทอร์เน็ต คุณจึงไม่จำเป็นต้องใช้บริษัทโทรศัพท์ที่ตั้งอยู่ในที่ที่อาศัยหรือที่ที่คุณเดินทางไป** — Because calls are routed over the Internet, you do not need to use a phone company located where you live or where you travel. Note คุณ**จึง**: subject first, then จึง. With no subject, จึง opens the clause: **เนื่องจากพายุอยู่ห่างไกลจากแผ่นดิน จึงยังประเมินผลกระทบที่อาจเกิดขึ้นกับสหรัฐอเมริกาหรือแคริบเบียนได้ยาก**.",
    "**ซึ่ง** is the formal relative word. Like ที่, it follows the noun, since Thai relative clauses come after the noun: **ฉันมีลูกพี่ลูกน้องซึ่งเป็นทนายความ** — I have a cousin who is a lawyer. After a pause it adds a comment on a name, like English ', which': **อวัยวะสำคัญของระบบไหลเวียนโลหิตคือหัวใจ ซึ่งเป็นอวัยวะที่ทำหน้าที่ในการสูบฉีดเลือด** — The major organ of the circulatory system is the heart, which pumps the blood.",
    "**ซึ่ง** can also take up a whole previous clause: **คุณอาจเครียดเกินไปซึ่งนั่นทำให้คุณนอนหลับไม่สนิท** — You were probably too tense, and that prevented you from sleeping well; **สิ่งนี้ทำขึ้นเพื่อรับประกันว่าภาพจะครอบคลุมทั้งหน้าจอ ซึ่งเรียกกันว่าโอเวอร์สแกน** — This is made to ensure that the image covers the whole screen. That is called overscan."
   ],
   "ex": [
    [
     "การประชุมถูกเลื่อนออกไปเนื่องจากสภาพอากาศที่เลวร้าย",
     "kaan-prà-chum thùuk lûean òk pai nûeang-jàak sà-phâap-aa-kàat thîi leo-ráai — The meeting was postponed due to the bad weather."
    ],
    [
     "เขาออกจากทีมเนื่องจากเขาไม่เข้าขากับผู้จัดการ",
     "khǎo òk jàak thiim nûeang-jàak khǎo mâi khâo khǎa kàp phûu-jàt-kaan — He left his team as he could not get along with the manager."
    ],
    [
     "เนื่องจากการโทรถูกส่งผ่านอินเทอร์เน็ต คุณจึงไม่จำเป็นต้องใช้บริษัทโทรศัพท์ที่ตั้งอยู่ในที่ที่อาศัยหรือที่ที่คุณเดินทางไป",
     "nûeang-jàak kaan thoo thùuk sòng phàan in-thoe-nét, khun jueng mâi jam-pen tông chái bò-ri-sàt thoo-rá-sàp thîi tâng yùu nai thîi thîi aa-sǎi rǔe thîi thîi khun doen-thaang pai — Because calls are routed over the Internet, you do not need to use a phone company located where you live or where you travel."
    ],
    [
     "ฉันมีลูกพี่ลูกน้องซึ่งเป็นทนายความ",
     "chǎn mii lûuk-phîi-lûuk-nóng sûeng pen thá-naai-khwaam — I have a cousin who is a lawyer."
    ],
    [
     "อวัยวะสำคัญของระบบไหลเวียนโลหิตคือหัวใจ ซึ่งเป็นอวัยวะที่ทำหน้าที่ในการสูบฉีดเลือด",
     "à-wai-yá-wá sǎm-khan khǒng rá-bòp lǎi-wian loo-hìt khue hǔa-jai, sûeng pen à-wai-yá-wá thîi tham nâa-thîi nai kaan sùup-chìit lûeat — The major organ of the circulatory system is the heart, which pumps the blood."
    ],
    [
     "คุณอาจเครียดเกินไปซึ่งนั่นทำให้คุณนอนหลับไม่สนิท",
     "khun àat khrîat koen pai sûeng nân tham hâi khun non-làp mâi sà-nìt — You were probably too tense, and that prevented you from sleeping well."
    ]
   ],
   "drills": [
    [
     "Say in Thai, formally: The meeting was postponed due to the bad weather.",
     [
      "การประชุมถูกเลื่อนออกไปเนื่องจากสภาพอากาศที่เลวร้าย"
     ]
    ],
    [
     "Say in Thai with ซึ่ง: I have a cousin who is a lawyer.",
     [
      "ฉันมีลูกพี่ลูกน้องซึ่งเป็นทนายความ"
     ]
    ],
    [
     "Say in Thai with เนื่องจาก: He left his team as he could not get along with the manager.",
     [
      "เขาออกจากทีมเนื่องจากเขาไม่เข้าขากับผู้จัดการ"
     ]
    ],
    [
     "Say in Thai with ซึ่ง: You were probably too tense, and that prevented you from sleeping well.",
     [
      "คุณอาจเครียดเกินไปซึ่งนั่นทำให้คุณนอนหลับไม่สนิท"
     ]
    ],
    [
     "Translate into Thai with เนื่องจาก: As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance.",
     [
      "ขอแนะนำให้ซื้อตั๋วล่วงหน้าเป็นเวลาสองสามวันเนื่องจากรถโดยสารระหว่างเขตมักจะเต็มบ่อย ๆ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ประกาศจากสำนักงาน: a notice from the office",
   "lines": [
    [
     "A",
     "การประชุมวันนี้ถูกเลื่อนออกไป",
     "kaan-prà-chum wan-níi thùuk lûean òk pai — Today's meeting has been postponed."
    ],
    [
     "B",
     "ทำไมครับ",
     "tham-mai khráp? — Why?"
    ],
    [
     "A",
     "เนื่องจากสภาพอากาศที่เลวร้าย",
     "nûeang-jàak sà-phâap-aa-kàat thîi leo-ráai — Due to the bad weather."
    ],
    [
     "B",
     "ผู้จัดการคนใหม่ซึ่งเพิ่งมาจากบอสตันรู้หรือยัง",
     "phûu-jàt-kaan khon mài sûeng phôeng maa jàak bòs-tân rúu rǔe yang? — Does the new manager, who has just come from Boston, know yet?"
    ],
    [
     "A",
     "รู้แล้ว เขาจึงส่งอีเมลถึงทุกคน",
     "rúu láeo, khǎo jueng sòng ii-meo thǔeng thúk khon — Yes, so he sent an email to everyone."
    ],
    [
     "B",
     "เนื่องจากรถโดยสารมักจะเต็ม ผมจะซื้อตั๋วล่วงหน้า",
     "nûeang-jàak rót-dooi-sǎan mák jà tem, phǒm jà súe tǔa lûang-nâa — As the buses are usually full, I'll buy a ticket in advance."
    ]
   ],
   "qs": [
    {
     "q": "Why was the meeting postponed?",
     "a": [
      "Because of the bad weather",
      "bad weather"
     ]
    },
    {
     "q": "Where has the new manager just come from?",
     "a": [
      "Boston",
      "From Boston"
     ]
    },
    {
     "q": "Why will B buy a ticket in advance?",
     "a": [
      "The buses are usually full",
      "Because buses are often full"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal notice (100–150 words) telling staff that an event has been postponed. Give the cause with เนื่องจาก (once after the result and once fronted with จึง) and add at least one comment or relative clause with ซึ่ง.",
   "sub": "States the change, gives the cause with เนื่องจาก, follows a fronted cause with จึง after the subject and introduces a person or fact with ซึ่ง.",
   "use": [
    "เนื่องจาก",
    "ซึ่ง",
    "ล่วงหน้า"
   ],
   "model": [
    "การประชุมถูกเลื่อนออกไปเนื่องจากสภาพอากาศที่เลวร้าย เนื่องจากรถโดยสารมักจะเต็ม เราจึงขอแนะนำให้ซื้อตั๋วล่วงหน้า ผู้จัดการคนใหม่ซึ่งเพิ่งมาจากบอสตันจะส่งอีเมลถึงทุกคน",
    "Uses เนื่องจาก both after and before the result, places จึง after the subject เรา and identifies the manager with a ซึ่ง clause."
   ]
  }
 },
 {
  "level": "C1",
  "title": "ตั้งแต่, เคย … มาก่อน, ในที่สุด: narrating across time",
  "goal": "Tell a story that moves between earlier and later time using frame words instead of tense.",
  "can": [
   "Say how long something has lasted with ตั้งแต่ … and มา after the verb",
   "Place an experience earlier than the story's time with (ไม่)เคย … มาก่อน",
   "Order events with ก่อนที่จะ and close a sequence with ในที่สุด … ก็"
  ],
  "words": [
   [
    "ตั้งแต่",
    "since; from",
    "prep",
    "dtâng dtàe"
   ],
   [
    "มาก่อน",
    "before (then)",
    "adv",
    "maa-gɔ̀ɔn"
   ],
   [
    "ในที่สุด",
    "finally, in the end",
    "adv",
    "nai thîi sùt"
   ],
   [
    "ก่อนที่จะ",
    "before (doing)",
    "conj",
    "kòn thîi jà"
   ],
   [
    "รู้จัก",
    "to know (a person)",
    "v",
    "rúu-jàk"
   ],
   [
    "หลอก",
    "to fool, to deceive",
    "v",
    "lɔ̀ɔk"
   ],
   [
    "เคาะ",
    "to knock",
    "v",
    "kɔ́"
   ],
   [
    "จากไป",
    "to leave, to go away",
    "v",
    "jàak-bpai"
   ],
   [
    "ต่อมา",
    "later, afterwards",
    "adv",
    "tòo maa"
   ],
   [
    "เดือนที่แล้ว",
    "last month",
    "n",
    "duean thîi láeo"
   ],
   [
    "เช้านี้",
    "this morning",
    "n",
    "cháo níi"
   ],
   [
    "ความพร้อม",
    "readiness",
    "n",
    "khwaam-phróm"
   ]
  ],
  "grammar": {
   "title": "Narrating across time: ตั้งแต่ … มา, เคย … มาก่อน, ในที่สุด … ก็",
   "summary": "Say how long something has lasted with มาตั้งแต่: ฉันอยู่ที่นี่มาตั้งแต่ปี 2556 (I've lived here since 2013).",
   "body": [
    "Thai verbs carry no tense, so a narrative tracks time with frame words. **ตั้งแต่** (since) marks the starting point, and **มา** after the verb carries the situation up to the time of speaking: **ฉันอยู่ที่นี่มาตั้งแต่ปี 2556** — I've lived here since 2013; **แม่ฉันป่วยมาตั้งแต่เดือนที่แล้ว** — My mother has been sick since last month; **ฉันรู้จักเขามาตั้งแต่เขายังเป็นเด็ก** — I have known him since he was a baby.",
    "For an experience earlier than the main story time, use **เคย** … **มาก่อน** (before then): **ผมไม่เคยพบพวกเขามาก่อน** — I had never met any of them before; **ฉันไม่เคยนั่งเครื่องบินมาก่อนเลย** — I had never been on a plane before. English needs 'had'; the Thai verb does not change, as in **ผมเคยโดนหลอกมาก่อน** — I've been fooled before.",
    "**ก่อนที่จะ** + verb places one event before another: **คุณควรเคาะประตูก่อนที่จะเข้ามา** — You should have knocked before you came in; **ฉันยังมีบางสิ่งที่ต้องทำก่อนที่จะจากไป** — I still have some things that I need to do before I can leave.",
    "Close a sequence with **ในที่สุด** … **ก็** (finally); ก็ stands after the subject, before the verb: **ในที่สุดฉันก็มีงานทำ** — I finally got a job; **ในที่สุดอาหารก็มาถึงบนโต๊ะแล้ว** — Food finally arrived on the table. A time word can sit between them: **ในที่สุดวันนี้ฉันก็มีความกล้าที่จะบอกเธอว่า \"ฉันรักเธอ!\"** — Today, I finally had the courage to tell her 'I love you!'."
   ],
   "ex": [
    [
     "ฉันอยู่ที่นี่มาตั้งแต่ปี 2556",
     "chǎn yùu thîi-nîi maa tâng-tàe pii 2556 — I've lived here since 2013."
    ],
    [
     "ผมไม่เคยพบพวกเขามาก่อน",
     "phǒm mâi khoei phóp phûak-khǎo maa kòn — I had never met any of them before."
    ],
    [
     "คุณควรเคาะประตูก่อนที่จะเข้ามา",
     "khun khuan khó pra-tuu kòn thîi jà khâo maa — You should have knocked before you came in."
    ],
    [
     "ในที่สุดฉันก็มีงานทำ",
     "nai thîi sùt chǎn kôo mii ngaan tham — I finally got a job."
    ],
    [
     "ฉันรู้จักเขามาตั้งแต่เขายังเป็นเด็ก",
     "chǎn rúu-jàk khǎo maa tâng-tàe khǎo yang pen dèk — I have known him since he was a baby."
    ],
    [
     "ในที่สุดวันนี้ฉันก็มีความกล้าที่จะบอกเธอว่า \"ฉันรักเธอ!\"",
     "nai thîi sùt wan-níi chǎn kôo mii khwaam-klâa thîi jà bòk thoe wâa 'chǎn rák thoe!' — Today, I finally had the courage to tell her 'I love you!'."
    ]
   ],
   "drills": [
    [
     "Say in Thai: My mother has been sick since last month.",
     [
      "แม่ฉันป่วยมาตั้งแต่เดือนที่แล้ว"
     ]
    ],
    [
     "Say in Thai (use ผม): I've been coughing since this morning.",
     [
      "ผมไอมาตั้งแต่เช้านี้"
     ]
    ],
    [
     "Say in Thai: I had never been on a plane before.",
     [
      "ฉันไม่เคยนั่งเครื่องบินมาก่อนเลย"
     ]
    ],
    [
     "Say in Thai (use ผม): I've been fooled before.",
     [
      "ผมเคยโดนหลอกมาก่อน"
     ]
    ],
    [
     "Say in Thai: I've known Tom since we were kids.",
     [
      "ฉันรู้จักทอมตั้งแต่เรายังเด็ก"
     ]
    ],
    [
     "Say in Thai: Food finally arrived on the table.",
     [
      "ในที่สุดอาหารก็มาถึงบนโต๊ะแล้ว"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "เรื่องของทอม: Tom's story",
   "lines": [
    [
     "A",
     "คุณรู้จักทอมนานเท่าไรครับ",
     "khun rúu-jàk thom naan thâo-rai khráp? — How long have you known Tom?"
    ],
    [
     "B",
     "ฉันรู้จักทอมตั้งแต่เรายังเด็ก",
     "chǎn rúu-jàk thom tâng-tàe rao yang dèk — I've known Tom since we were kids."
    ],
    [
     "A",
     "เขาเคยไปบอสตันมาก่อนไหม",
     "khǎo khoei pai bòs-tân maa kòn mǎi? — Had he been to Boston before?"
    ],
    [
     "B",
     "ไม่ เขาไม่เคยนั่งเครื่องบินมาก่อนเลย",
     "mâi, khǎo mâi khoei nâng khrûeang-bin maa kòn loei — No, he had never been on a plane before."
    ],
    [
     "A",
     "แล้วต่อมาล่ะ",
     "láeo tòo maa lâ? — And later?"
    ],
    [
     "B",
     "ในที่สุดเขาก็มีงานทำที่บอสตัน",
     "nai thîi sùt khǎo kôo mii ngaan tham thîi bòs-tân — In the end he got a job in Boston."
    ]
   ],
   "qs": [
    {
     "q": "Since when has B known Tom?",
     "a": [
      "Since they were kids",
      "since childhood"
     ]
    },
    {
     "q": "Had Tom flown before?",
     "a": [
      "No",
      "No, never"
     ]
    },
    {
     "q": "What happened in the end?",
     "a": [
      "Tom got a job in Boston",
      "He got a job in Boston"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Switching register: กิน / ทาน, รู้ / ทราบ, ไหม / หรือไม่",
  "goal": "Move one message between casual, polite and formal Thai by changing the verb, the question ending and the request frame together.",
  "can": [
   "Use everyday กิน and รู้ with family and friends, and ทาน and ทราบ with guests, customers and in formal writing",
   "Turn a ไหม question into a formal หรือไม่ question, and keep ครับ / คะ in polite speech",
   "Raise a request from คุณช่วย … ได้ไหม to ขอความกรุณา … ด้วย for a stranger"
  ],
  "words": [
   [
    "กิน",
    "to eat (everyday)",
    "v",
    "gin"
   ],
   [
    "ทาน",
    "to eat (polite)",
    "v",
    "taan"
   ],
   [
    "รู้",
    "to know (everyday)",
    "v",
    "rúu"
   ],
   [
    "ทราบ",
    "to know (formal)",
    "v",
    "sâap"
   ],
   [
    "หรือไม่",
    "or not (formal yes/no question)",
    "particle",
    "rǔe mâi"
   ],
   [
    "ขอความกรุณา",
    "please be so kind as to",
    "phrase",
    "khǒo khwaam-ka-ru-naa"
   ],
   [
    "แจ้ง",
    "to inform",
    "v",
    "jɛ̂ɛng"
   ],
   [
    "ท่าน",
    "you, sir (respectful)",
    "n",
    "thâan"
   ],
   [
    "สุภาพบุรุษ",
    "gentleman",
    "n",
    "sù-phâap-bù-rùt"
   ],
   [
    "ใบเสร็จ",
    "bill, receipt",
    "n",
    "bai-sèt"
   ],
   [
    "สนใจ",
    "to be interested",
    "v",
    "sǒn-jai"
   ],
   [
    "การเมือง",
    "politics",
    "n",
    "gaan-mʉʉang"
   ],
   [
    "รึยัง",
    "yet? (casual)",
    "particle",
    "rúe yang"
   ]
  ],
  "grammar": {
   "title": "Register switching in one exchange: กิน / ทาน, รู้ / ทราบ, ไหม / หรือไม่",
   "summary": "The same question moves up a register when กิน becomes ทาน: คุณอยากทานอะไร? (What would you like to eat?).",
   "body": [
    "Thai shows register largely through word choice, and pronouns are often avoided for politeness. The everyday verb for eating is **กิน**: **กินข้าวรึยัง** — Have you eaten yet? Addressing a guest or customer, the corpus uses **ทาน**: **คุณอยากทานอะไร?** — What would you like to eat?; **คุณทานอาหารเช้าแล้วใช่ไหม** — You've already had breakfast, haven't you? (Earlier units taught the most formal รับประทาน; ทาน sits between the two.)",
    "**รู้** (know) is the everyday verb: **ทอมรู้ไหม?** — Does Tom know? Formal requests use **ทราบ**: **ฉันต้องการทราบเหตุผล** — I want to know the reason; **ผมต้องการทราบวันที่และเวลาที่แน่นอน** — I need to know the exact date and time. The formula **แจ้งให้ … ทราบ** (inform) is built on it: **แจ้งให้เราทราบถ้าคุณจะมา** — Let us know if you're coming.",
    "Yes/no questions take a question particle. Casual speech uses **ไหม**: **คุณกินกาแฟไหม** — Do you drink coffee? Formal and written questions prefer **หรือไม่**: **คุณสนใจการเมืองหรือไม่?** — Are you interested in politics?; **คุณเคยได้รับการถ่ายเลือดหรือไม่** — Have you ever received a blood transfusion? In polite speech the particle **ครับ / คะ** stays at the very end: **ขอยืมใช้โทรศัพท์ของคุณได้ไหมครับ** — Will you let me use your telephone, please?",
    "Requests climb the same ladder. **คุณช่วย … ได้ไหม** is polite everyday Thai: **คุณช่วยนำใบเสร็จมาให้เราได้ไหม?** — Could you bring us the bill, please? **ขอความกรุณา … ด้วย** is more deferential: **ขอความกรุณาบอกทางไปสถานีกับฉันด้วยเถอะ** — Please be so kind as to show me the way to the station. Service staff may address a customer as **ท่าน**: **เรามีบางสิ่งที่พิเศษสำหรับคุณครับท่านสุภาพบุรุษ** — We have something special for you, sir. A register switch changes all of these together: a ท่าน address with casual กิน … รึยัง clashes."
   ],
   "ex": [
    [
     "กินข้าวรึยัง",
     "kin khâao rúe yang? — Have you eaten yet?"
    ],
    [
     "คุณอยากทานอะไร?",
     "khun yàak thaan à-rai? — What would you like to eat?"
    ],
    [
     "ฉันต้องการทราบเหตุผล",
     "chǎn tông-kaan sâap hèet-phǒn — I want to know the reason."
    ],
    [
     "แจ้งให้เราทราบถ้าคุณจะมา",
     "jâeng hâi rao sâap thâa khun jà maa — Let us know if you're coming."
    ],
    [
     "คุณสนใจการเมืองหรือไม่?",
     "khun sǒn-jai kaan-mueang rǔe mâi? — Are you interested in politics?"
    ],
    [
     "ขอความกรุณาบอกทางไปสถานีกับฉันด้วยเถอะ",
     "khǒo khwaam-ka-ru-naa bòk thaang pai sà-thǎa-nii kàp chǎn dûai thòe — Please be so kind as to show me the way to the station."
    ]
   ],
   "drills": [
    [
     "Ask a close friend casually in Thai: Have you eaten yet?",
     [
      "กินข้าวรึยัง"
     ]
    ],
    [
     "Ask a hotel guest politely in Thai, with ทาน: What would you like to eat?",
     [
      "คุณอยากทานอะไร"
     ]
    ],
    [
     "Write formally in Thai, with ทราบ: I want to know the reason.",
     [
      "ฉันต้องการทราบเหตุผล"
     ]
    ],
    [
     "Ask formally in Thai, with หรือไม่: Are you interested in politics?",
     [
      "คุณสนใจการเมืองหรือไม่"
     ]
    ],
    [
     "Write the formal request in Thai, with แจ้ง … ทราบ: Let us know if you're coming.",
     [
      "แจ้งให้เราทราบถ้าคุณจะมา"
     ]
    ],
    [
     "Ask a stranger very deferentially in Thai, with ขอความกรุณา: Please be so kind as to show me the way to the station.",
     [
      "ขอความกรุณาบอกทางไปสถานีกับฉันด้วยเถอะ"
     ]
    ]
   ],
   "mistake": [
    "ผมต้องการรู้วันที่และเวลาที่แน่นอน",
    "ผมต้องการทราบวันที่และเวลาที่แน่นอน",
    "In a formal request the everyday รู้ is too casual beside ต้องการ and an exact date; the attested formal sentence uses ทราบ."
   ]
  },
  "dialogue": {
   "title": "ในร้านอาหาร: front of house and kitchen",
   "lines": [
    [
     "A",
     "สวัสดีครับ คุณอยากทานอะไรครับ",
     "sà-wàt-dii khráp, khun yàak thaan à-rai khráp? — Good evening, what would you like to eat? (waiter to a guest)"
    ],
    [
     "B",
     "ขอผัดไทยหนึ่งจานค่ะ ไม่เผ็ดนะคะ",
     "khǒo phàt-thai nùeng jaan khâ, mâi phèt ná khá — One pad thai, please, not spicy."
    ],
    [
     "A",
     "คุณต้องการกาแฟซักแก้วไหมครับ",
     "khun tông-kaan kaa-fae sák kâeo mǎi khráp? — Would you like a cup of coffee?"
    ],
    [
     "B",
     "ไม่ค่ะ ขอบคุณค่ะ",
     "mâi khâ, khòp-khun khâ — No, thank you."
    ],
    [
     "A",
     "กินข้าวรึยัง",
     "kin khâao rúe yang? — Have you eaten yet? (waiter to a colleague in the kitchen)"
    ],
    [
     "C",
     "ยังเลย หิวมาก",
     "yang loei, hǐw mâak — Not yet, I'm starving."
    ],
    [
     "B",
     "คุณช่วยนำใบเสร็จมาให้เราได้ไหม?",
     "khun chûai nam bai-sèt maa hâi rao dâai mǎi? — Could you bring us the bill, please?"
    ],
    [
     "A",
     "ได้ครับ",
     "dâai khráp — Certainly."
    ]
   ],
   "qs": [
    {
     "q": "Which verb for 'eat' does the waiter use with the guest?",
     "a": [
      "ทาน",
      "thaan"
     ]
    },
    {
     "q": "Which verb does he use with his colleague?",
     "a": [
      "กิน",
      "kin"
     ]
    },
    {
     "q": "How does the guest ask for the bill?",
     "a": [
      "With คุณช่วย … ได้ไหม",
      "คุณช่วยนำใบเสร็จมาให้เราได้ไหม"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel reception. A guest you have never met comes to the desk at breakfast time. Ask politely what they would like to eat.",
    "criteria": [
     "Uses ทาน, not กิน, with a guest",
     "Asks with คุณอยาก … อะไร",
     "Does not use casual รึยัง"
    ],
    "model": [
     "คุณอยากทานอะไร?",
     "khun yàak thaan à-rai? — What would you like to eat?"
    ],
    "evidence": [
     "คุณทานอาหารเช้าแล้วใช่ไหม",
     "khun thaan aa-hǎan cháo láeo châi mǎi — You've already had breakfast, haven't you?"
    ]
   },
   {
    "prompt": "At home at lunchtime you meet your younger cousin in the kitchen. Ask casually whether they have eaten.",
    "criteria": [
     "Uses everyday กิน, not ทาน or รับประทาน",
     "Uses the casual question ending รึยัง",
     "Does not use formal หรือไม่"
    ],
    "model": [
     "กินข้าวรึยัง",
     "kin khâao rúe yang? — Have you eaten yet?"
    ],
    "evidence": [
     "วันนี้ฉันไม่อยากกินอะไรเลย",
     "wan-níi chǎn mâi yàak kin à-rai loei — I don't feel like eating anything today."
    ]
   },
   {
    "prompt": "You are writing a formal letter to a company that turned down your application. Ask to be told the reason for the decision.",
    "criteria": [
     "Uses ทราบ, not รู้",
     "States the request with ต้องการ",
     "Uses no casual particles such as นะ or รึยัง"
    ],
    "model": [
     "ฉันต้องการทราบเหตุผล",
     "chǎn tông-kaan sâap hèet-phǒn — I want to know the reason."
    ],
    "evidence": [
     "แจ้งให้เราทราบถ้าคุณจะมา",
     "jâeng hâi rao sâap thâa khun jà maa — Let us know if you're coming."
    ]
   },
   {
    "prompt": "In a city you do not know, you approach an elderly stranger in the street and ask, as deferentially as you can, to be shown the way to the station.",
    "criteria": [
     "Opens the request with ขอความกรุณา, not a bare command",
     "Names the destination with ไปสถานี",
     "Closes the request with ด้วย"
    ],
    "model": [
     "ขอความกรุณาบอกทางไปสถานีกับฉันด้วยเถอะ",
     "khǒo khwaam-ka-ru-naa bòk thaang pai sà-thǎa-nii kàp chǎn dûai thòe — Please be so kind as to show me the way to the station."
    ],
    "evidence": [
     "คุณช่วยกรุณาอธิบายให้ฉันฟังได้ไหม",
     "khun chûai ka-ru-naa à-thí-baai hâi chǎn fang dâai mǎi — Would you be kind enough to explain it to me?"
    ]
   }
  ]
 }
]);
