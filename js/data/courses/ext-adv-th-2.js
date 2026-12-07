import { advBlock } from './_adv.js';

// Thai B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TH_2 = advBlock('th', 36, [
 {
  "level": "A1",
  "title": "มันเป็นสี…: colours and sizes",
  "goal": "Describe colour and size with สี, ใหญ่, สูง, ยาว and มาก.",
  "can": [
   "Say มันเป็นสีแดง for colours",
   "Put the adjective after the noun: รถคันใหม่",
   "Use มาก (very) and เกินไป (too) after an adjective"
  ],
  "words": [
   [
    "สี",
    "colour",
    "n",
    "sǐi"
   ],
   [
    "แดง",
    "red",
    "adj",
    "dɛɛng"
   ],
   [
    "ดำ",
    "black",
    "adj",
    "dam"
   ],
   [
    "ขาว",
    "white",
    "adj",
    "kǎao"
   ],
   [
    "น้ำเงิน",
    "blue (dark blue)",
    "adj",
    "nám-ngən"
   ],
   [
    "ใหญ่",
    "big",
    "adj",
    "yài"
   ],
   [
    "สูง",
    "tall, high",
    "adj",
    "sǔung"
   ],
   [
    "ยาว",
    "long",
    "adj",
    "yaao"
   ],
   [
    "เกินไป",
    "too (much)",
    "adv",
    "gəən-bpai"
   ],
   [
    "ใหม่",
    "new",
    "adj",
    "mài"
   ],
   [
    "ตึก",
    "building",
    "n",
    "dtʉ̀k"
   ],
   [
    "สั้น",
    "short",
    "adj",
    "sân"
   ],
   [
    "คัน",
    "classifier for cars",
    "n",
    "kan"
   ],
   [
    "รถ",
    "car, vehicle",
    "n",
    "rót"
   ]
  ],
  "grammar": {
   "title": "Colours, sizes and มาก / เกินไป",
   "summary": "Thai names a colour with มันเป็นสี: มันเป็นสีแดง means “It’s red.”",
   "body": [
    "To name a colour, use **เป็น** and **สี** (“colour”) and then the colour word: **มันเป็นสีแดง** (“It’s red”), **มันเป็นสีดำ** (“It was black”) and **มันเป็นสีขาว** (“It was white”). With **มี** you can say what has a colour: **รถมีสีน้ำเงิน** (“The car is blue”).",
    "Adjectives of size and quality follow the noun and need no linking verb: **ตึกนี้ใหญ่มาก** (“This building is very large”) and **พ่อของคุณสูง** (“Your father is tall”). The adjective **ใหม่** also follows its noun and classifier: **ฉันมีรถคันใหม่** (“I have a new car”).",
    "Put **มาก** (“very”) after the adjective for strength: **ใหญ่มาก**. Put **เกินไป** (“too much”) after it for excess: **นั่นยาวเกินไป** (“That’s too long”).",
    "Thai verbs and adjectives do not change for tense, so **มันเป็นสีดำ** can mean “it is” or “it was black”; the context decides."
   ],
   "ex": [
    [
     "มันเป็นสีแดง",
     "man pen sǐi daeng — It's red."
    ],
    [
     "มันเป็นสีดำ",
     "man pen sǐi dam — It was black."
    ],
    [
     "มันเป็นสีขาว",
     "man pen sǐi khǎao — It was white."
    ],
    [
     "รถมีสีน้ำเงิน",
     "rót mii sǐi nám-ngern — The car is blue."
    ],
    [
     "ตึกนี้ใหญ่มาก",
     "tùek níi yài mâak — This building is very large."
    ],
    [
     "นั่นยาวเกินไป",
     "nân yaao gern pai — That's too long."
    ]
   ],
   "drills": [
    [
     "Say in Thai: It’s red.",
     [
      "มันเป็นสีแดง"
     ]
    ],
    [
     "Say in Thai: It was black.",
     [
      "มันเป็นสีดำ"
     ]
    ],
    [
     "Say in Thai: The car is blue.",
     [
      "รถมีสีน้ำเงิน"
     ]
    ],
    [
     "Say in Thai: This building is very large.",
     [
      "ตึกนี้ใหญ่มาก"
     ]
    ],
    [
     "Say in Thai: Your father is tall.",
     [
      "พ่อของคุณสูง"
     ]
    ],
    [
     "Say in Thai: That’s too long.",
     [
      "นั่นยาวเกินไป"
     ]
    ]
   ],
   "mistake": [
    "มันสีแดงเป็น",
    "มันเป็นสีแดง",
    "Put เป็น before สี and the colour: มันเป็นสีแดง."
   ]
  },
  "dialogue": {
   "title": "รถคันใหม่",
   "lines": [
    [
     "A",
     "ฉันมีรถคันใหม่",
     "chǎn mii rót khan mài — I have a new car."
    ],
    [
     "B",
     "มันเป็นสีอะไร",
     "man pen sǐi à-rai — What colour is it?"
    ],
    [
     "A",
     "มันเป็นสีแดง",
     "man pen sǐi daeng — It's red."
    ],
    [
     "B",
     "รถคันนี้ใหญ่มาก",
     "rót khan níi yài mâak — This car is very big."
    ],
    [
     "A",
     "ใช่ มันใหญ่มาก",
     "châi man yài mâak — Yes, it is very big."
    ],
    [
     "B",
     "ฉันชอบสีแดง",
     "chǎn chôrp sǐi daeng — I like red."
    ]
   ],
   "qs": [
    {
     "q": "What does A have?",
     "a": [
      "a new car"
     ]
    },
    {
     "q": "What colour is it?",
     "a": [
      "red"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write six to eight short sentences describing a car and a building: say the colour and the size of each. Use สี, แดง and ใหญ่ as in the unit.",
   "sub": "A good answer says what colour it is with มันเป็นสี … and uses an adjective after the noun, with มาก or เกินไป.",
   "use": [
    "แดง",
    "ใหญ่",
    "ขาว"
   ],
   "model": [
    "ฉันมีรถคันใหม่ มันเป็นสีแดง รถของฉันเล็กแต่สวยมาก รถของพ่อมีสีน้ำเงิน มันใหญ่เกินไปสำหรับฉัน ฉันทำงานในตึกสีขาว ตึกนี้ใหญ่มาก ประตูของตึกเป็นสีดำ",
    "The model gives colours with สี (มันเป็นสีแดง, ตึกสีขาว) and sizes with เล็ก and ใหญ่, always after the noun, with มาก or เกินไป after the adjective."
   ]
  }
 },
 {
  "level": "A2",
  "title": "เมื่อวาน, เมื่อคืน: saying when it happened",
  "goal": "Say when something happened with เมื่อวาน, เมื่อคืน and เมื่อสัปดาห์ที่แล้ว.",
  "can": [
   "Say เมื่อวาน for yesterday and เมื่อคืน for last night",
   "Put the time word first or last in the sentence",
   "Say เมื่อสัปดาห์ที่แล้ว for last week"
  ],
  "words": [
   [
    "เมื่อวาน",
    "yesterday",
    "adv",
    "mʉ̂ʉa-waan"
   ],
   [
    "เมื่อคืน",
    "last night",
    "adv",
    "mʉ̂ʉa-kʉʉn"
   ],
   [
    "ทั้งวัน",
    "all day",
    "adv",
    "táng-wan"
   ],
   [
    "ดื่ม",
    "drink",
    "v",
    "dʉ̀ʉm"
   ],
   [
    "เห็น",
    "see",
    "v",
    "hěn"
   ],
   [
    "ซื้อ",
    "buy",
    "v",
    "sʉ́ʉ"
   ],
   [
    "สัปดาห์",
    "week",
    "n",
    "sàp-daa"
   ],
   [
    "โรงเรียน",
    "school",
    "n",
    "roong-riian"
   ],
   [
    "ชา",
    "tea",
    "n",
    "chaa"
   ]
  ],
  "grammar": {
   "title": "Past time words: เมื่อวาน, เมื่อคืน, ที่แล้ว",
   "summary": "Thai marks the past with a time word: เมื่อวานฉันเรียนทั้งวัน means “Yesterday, I studied all day.”",
   "body": [
    "Thai verbs do not change for tense, so a time word shows when something happened. **เมื่อวาน** (“yesterday”) and **เมื่อคืน** (“last night”) can start the sentence: **เมื่อวานฉันเรียนทั้งวัน** and **เมื่อคืนฉันเหนื่อยมาก** (“I was very tired last night”).",
    "The same words can come at the end, often as **เมื่อวานนี้**: **ฉันดื่มชาเมื่อวานนี้** (“I drank tea yesterday”) and **ฉันเห็นคุณเมื่อวานนี้** (“I saw you yesterday”). The meaning does not change.",
    "For a longer span use **ที่แล้ว** (“last, past”) after the unit: **ฉันซื้อมันเมื่อสัปดาห์ที่แล้ว** (“I bought it last week”).",
    "To ask about the past, add **ไหม** to the same frame: **เมื่อคืนคุณอยู่บ้านไหม** (“Were you at home last night?”). Use **ทั้งวัน** (“all day”) to say how long."
   ],
   "ex": [
    [
     "เมื่อวานฉันเรียนทั้งวัน",
     "mûea-waan chǎn rian tháng wan — Yesterday, I studied all day."
    ],
    [
     "เมื่อคืนฉันเหนื่อยมาก",
     "mûea-khuen chǎn nùeai mâak — I was very tired last night."
    ],
    [
     "ฉันดื่มชาเมื่อวานนี้",
     "chǎn dùem chaa mûea-waan níi — I drank tea yesterday."
    ],
    [
     "ฉันเห็นคุณเมื่อวานนี้",
     "chǎn hěn khun mûea-waan níi — I saw you yesterday."
    ],
    [
     "ฉันซื้อมันเมื่อสัปดาห์ที่แล้ว",
     "chǎn súue man mûea sàp-daa thîi láeo — I bought it last week."
    ],
    [
     "เมื่อคืนคุณอยู่บ้านไหม",
     "mûea-khuen khun yùu bâan mái — Were you at home last night?"
    ]
   ],
   "drills": [
    [
     "Say in Thai: Yesterday, I studied all day.",
     [
      "เมื่อวานฉันเรียนทั้งวัน"
     ]
    ],
    [
     "Say in Thai: I was very tired last night.",
     [
      "เมื่อคืนฉันเหนื่อยมาก"
     ]
    ],
    [
     "Say in Thai: I drank tea yesterday.",
     [
      "ฉันดื่มชาเมื่อวานนี้"
     ]
    ],
    [
     "Say in Thai: I saw you yesterday.",
     [
      "ฉันเห็นคุณเมื่อวานนี้"
     ]
    ],
    [
     "Say in Thai: I bought it last week.",
     [
      "ฉันซื้อมันเมื่อสัปดาห์ที่แล้ว"
     ]
    ],
    [
     "Say in Thai: Were you at home last night?",
     [
      "เมื่อคืนคุณอยู่บ้านไหม"
     ]
    ]
   ],
   "mistake": [
    "ฉันซื้อมันสัปดาห์ที่แล้วเมื่อ",
    "ฉันซื้อมันเมื่อสัปดาห์ที่แล้ว",
    "Put เมื่อ before สัปดาห์ที่แล้ว: เมื่อสัปดาห์ที่แล้ว."
   ]
  },
  "dialogue": {
   "title": "เมื่อวานนี้",
   "lines": [
    [
     "A",
     "เมื่อคืนคุณอยู่บ้านไหม",
     "mûea-khuen khun yùu bâan mái — Were you at home last night?"
    ],
    [
     "B",
     "ใช่ ฉันนอนหลับดีมากเมื่อคืน",
     "châi chǎn norn-làp dii mâak mûea-khuen — Yes, I slept very well last night."
    ],
    [
     "A",
     "เมื่อวานฉันเรียนทั้งวัน",
     "mûea-waan chǎn rian tháng wan — Yesterday, I studied all day."
    ],
    [
     "B",
     "เมื่อวานอากาศดีมาก",
     "mûea-waan aa-gàat dii mâak — Yesterday, the weather was very nice."
    ],
    [
     "A",
     "ฉันเห็นคุณเมื่อวานนี้",
     "chǎn hěn khun mûea-waan níi — I saw you yesterday."
    ],
    [
     "B",
     "ฉันดื่มชาเมื่อวานนี้",
     "chǎn dùem chaa mûea-waan níi — I drank tea yesterday."
    ]
   ],
   "qs": [
    {
     "q": "Did B sleep well last night?",
     "a": [
      "yes",
      "Yes, very well"
     ]
    },
    {
     "q": "What did A do yesterday?",
     "a": [
      "studied all day",
      "studied"
     ]
    }
   ]
  },
  "text": {
   "title": "เมื่อวาน",
   "kind": "Story",
   "paras": [
    [
     "เมื่อวานฉันเรียนทั้งวัน เมื่อคืนฉันเหนื่อยมาก ฉันนอนหลับดีมากเมื่อคืน",
     "mûea-waan chǎn rian tháng wan mûea-khuen chǎn nùeai mâak chǎn norn-làp dii mâak mûea-khuen — Yesterday, I studied all day. I was very tired last night. I slept very well last night."
    ],
    [
     "เมื่อวานอากาศดีมาก ฉันดื่มชาเมื่อวานนี้ ฉันเห็นคุณเมื่อวานนี้",
     "mûea-waan aa-gàat dii mâak chǎn dùem chaa mûea-waan níi chǎn hěn khun mûea-waan níi — Yesterday, the weather was very nice. I drank tea yesterday. I saw you yesterday."
    ],
    [
     "ฉันซื้อมันเมื่อสัปดาห์ที่แล้ว เมื่อคืนคุณอยู่บ้านไหม",
     "chǎn súue man mûea sàp-daa thîi láeo mûea-khuen khun yùu bâan mái — I bought it last week. Were you at home last night?"
    ]
   ],
   "qs": [
    {
     "q": "What did the writer do all day yesterday?",
     "a": [
      "studied"
     ]
    },
    {
     "q": "How did the writer sleep?",
     "a": [
      "very well"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences about what you did yesterday and last night. Use เมื่อวาน, เมื่อคืน and เหนื่อย as in the unit. Aim for 80 to 150 words if you can add your own attested sentences.",
   "sub": "A good answer starts or ends sentences with a time word and mentions at least one thing done yesterday and one done last night.",
   "use": [
    "เมื่อวาน",
    "เมื่อคืน"
   ],
   "model": [
    "เมื่อวานฉันเรียนทั้งวัน เมื่อคืนฉันเหนื่อยมาก เมื่อวานอากาศดีมาก ฉันดื่มชาเมื่อวานนี้ ฉันเห็นคุณเมื่อวานนี้ ฉันนอนหลับดีมากเมื่อคืน",
    "The model uses เมื่อวาน and เมื่อคืน to fix each event in the past."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite requests: กรุณา, ช่วย and ขอ … ได้ไหม",
  "goal": "Make a polite request with กรุณา, ช่วย or ขอ … ได้ไหม instead of a bare command, and add ครับ or ค่ะ.",
  "can": [
   "Say กรุณา + verb for a polite request",
   "Ask คุณช่วย … ได้ไหม to ask someone for help",
   "Ask ขอ … ได้ไหม and add ครับ or ค่ะ"
  ],
  "words": [
   [
    "โปรด",
    "please (polite)",
    "particle",
    "bpròot"
   ],
   [
    "เซ็น",
    "sign",
    "v",
    "sen"
   ],
   [
    "เอกสาร",
    "document",
    "n",
    "èek-gà-sǎan"
   ],
   [
    "ซ้ำ",
    "again, repeat",
    "adv",
    "sám"
   ],
   [
    "ประตู",
    "door",
    "n",
    "bprà-dtuu"
   ],
   [
    "นม",
    "milk",
    "n",
    "nom"
   ],
   [
    "แก้ว",
    "glass",
    "n",
    "gɛ̂ɛo"
   ],
   [
    "คืน",
    "return, give back",
    "v",
    "kʉʉn"
   ],
   [
    "อาบน้ำ",
    "take a bath",
    "v",
    "àap-náam"
   ],
   [
    "นั่ง",
    "sit",
    "v",
    "nâng"
   ]
  ],
  "grammar": {
   "title": "Polite requests: กรุณา, ช่วย and ขอ … ได้ไหม",
   "summary": "A bare command like ปิดหนังสือ is direct, while กรุณาปิดประตู (“Please close the door”) is polite.",
   "body": [
    "A bare verb is a direct command: **ปิดหนังสือ** (“Close the book”). Put **กรุณา** before the verb to make it polite: **กรุณาปิดประตู** (“Please close the door”). **โปรด** works in the same way: **กรุณาอาบน้ำ** and **โปรดอาบน้ำ** both mean “Please take a bath.”",
    "To ask someone to do something for you, use **คุณช่วย** + verb + **ได้ไหม**: **คุณช่วยเซ็นเอกสารนี้ได้ไหม** (“Can you please sign this document?”). You can combine them: **คุณกรุณาพูดสิ่งนั้นซ้ำได้ไหม** (“Could you please repeat that?”).",
    "To ask for something, use **ขอ** + object + **ได้ไหม**: **ฉันขอนมหนึ่งแก้วได้ไหม** (“May I have a glass of milk, please?”). A man adds **ครับ** and uses **ผม**: **ผมขอเงินคืนได้ไหมครับ**. A woman uses **ค่ะ**.",
    "Notice that these requests are questions with **ได้ไหม** (“is it possible?”), while the bare order is a plain verb."
   ],
   "ex": [
    [
     "ปิดหนังสือ",
     "bpìt nǎng-sǔue — Close the book."
    ],
    [
     "กรุณาปิดประตู",
     "gà-rú-naa bpìt bprà-dtuu — Please close the door."
    ],
    [
     "คุณช่วยเซ็นเอกสารนี้ได้ไหม",
     "khun chûai sen èek-gà-sǎan níi dâai mái — Can you please sign this document?"
    ],
    [
     "คุณกรุณาพูดสิ่งนั้นซ้ำได้ไหม",
     "khun gà-rú-naa phûut sìng nán sám dâai mái — Could you please repeat that?"
    ],
    [
     "ฉันขอนมหนึ่งแก้วได้ไหม",
     "chǎn khǒr nom nùeng gâeo dâai mái — May I have a glass of milk, please?"
    ],
    [
     "ผมขอเงินคืนได้ไหมครับ",
     "phǒm khǒr ngern khuen dâai mái khráp — Can I have my money back, please?"
    ]
   ],
   "drills": [
    [
     "Politely say: Please close the door.",
     [
      "กรุณาปิดประตู"
     ]
    ],
    [
     "Ask a colleague politely: Can you please sign this document?",
     [
      "คุณช่วยเซ็นเอกสารนี้ได้ไหม"
     ]
    ],
    [
     "Ask politely: Could you please repeat that?",
     [
      "คุณกรุณาพูดสิ่งนั้นซ้ำได้ไหม"
     ]
    ],
    [
     "Ask for milk: May I have a glass of milk, please?",
     [
      "ฉันขอนมหนึ่งแก้วได้ไหม"
     ]
    ],
    [
     "As a man, ask: Can I have my money back, please?",
     [
      "ผมขอเงินคืนได้ไหมครับ"
     ]
    ],
    [
     "Say the direct command: Close the book.",
     [
      "ปิดหนังสือ"
     ]
    ]
   ],
   "mistake": [
    "ผมขอเงินคืนได้ไหมค่ะ",
    "ผมขอเงินคืนได้ไหมครับ",
    "A man speaking (ผม) closes with ครับ; ค่ะ is for a woman."
   ]
  },
  "dialogue": {
   "title": "ที่ออฟฟิศ",
   "lines": [
    [
     "A",
     "คุณกรุณาพูดสิ่งนั้นซ้ำได้ไหม",
     "khun gà-rú-naa phûut sìng nán sám dâai mái — Could you please repeat that?"
    ],
    [
     "B",
     "ได้ครับ",
     "dâai khráp — Yes, of course."
    ],
    [
     "A",
     "กรุณาปิดประตู",
     "gà-rú-naa bpìt bprà-dtuu — Please close the door."
    ],
    [
     "B",
     "ครับ",
     "khráp — Yes."
    ],
    [
     "A",
     "ผมขอเงินคืนได้ไหมครับ",
     "phǒm khǒr ngern khuen dâai mái khráp — Can I have my money back, please?"
    ],
    [
     "B",
     "กรุณานั่ง",
     "gà-rú-naa nâng — Please take a seat."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to repeat?",
     "a": [
      "something",
      "that"
     ]
    },
    {
     "q": "What does B tell A to do at the end?",
     "a": [
      "take a seat",
      "sit"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in an office and ask a colleague you do not know well to sign a document.",
    "criteria": [
     "Uses คุณช่วย",
     "Ends with ได้ไหม",
     "Does not use a bare command"
    ],
    "model": [
     "คุณช่วยเซ็นเอกสารนี้ได้ไหม",
     "khun chûai sen èek-gà-sǎan níi dâai mái — Can you please sign this document?"
    ],
    "evidence": [
     "คุณช่วยเซ็นเอกสารนี้ได้ไหม",
     "khun chûai sen èek-gà-sǎan níi dâai mái — Can you please sign this document?"
    ]
   },
   {
    "prompt": "You put up a notice asking visitors to close the door. Be polite.",
    "criteria": [
     "Uses กรุณา",
     "Names the action ปิดประตู"
    ],
    "model": [
     "กรุณาปิดประตู",
     "gà-rú-naa bpìt bprà-dtuu — Please close the door."
    ],
    "evidence": [
     "กรุณาปิดประตู",
     "gà-rú-naa bpìt bprà-dtuu — Please close the door."
    ]
   },
   {
    "prompt": "As a man you ask a shop assistant for your money back. Be polite.",
    "criteria": [
     "Uses ผม and ขอ",
     "Ends with ได้ไหมครับ"
    ],
    "model": [
     "ผมขอเงินคืนได้ไหมครับ",
     "phǒm khǒr ngern khuen dâai mái khráp — Can I have my money back, please?"
    ],
    "evidence": [
     "ผมขอเงินคืนได้ไหมครับ",
     "phǒm khǒr ngern khuen dâai mái khráp — Can I have my money back, please?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite register: ขอโทษ, ขออภัย, ขออนุญาต with ครับ and ค่ะ",
  "goal": "Apologise, excuse yourself and ask permission with ขอโทษ, ขออภัย and ขออนุญาต, closing with ครับ or ค่ะ.",
  "can": [
   "Say ขอโทษครับ or ขอโทษค่ะ to get attention",
   "Ask the time with ขอโทษครับ … ครับ",
   "Ask permission with ขออนุญาต and ขอเข้าไปได้ไหมครับ"
  ],
  "words": [
   [
    "ขอโทษ",
    "excuse me, sorry",
    "phrase",
    "kɔ̌ɔ-tôot"
   ],
   [
    "ขออภัย",
    "excuse me, pardon",
    "phrase",
    "khǒr-à-phai"
   ],
   [
    "ขออนุญาต",
    "excuse me, may I",
    "phrase",
    "khǒr-à-nú-yâat"
   ],
   [
    "ตอนนี้",
    "now",
    "adv",
    "dtɔɔn-níi"
   ],
   [
    "เวลา",
    "time",
    "n",
    "wee-laa"
   ],
   [
    "เท่าไหร่",
    "how much",
    "particle",
    "thâo-rài"
   ],
   [
    "รบกวน",
    "disturb",
    "v",
    "róp-guuan"
   ],
   [
    "เข้า",
    "enter",
    "v",
    "kâo"
   ],
   [
    "ไม่รู้",
    "do not know",
    "phrase",
    "mâi-rúu"
   ],
   [
    "ขอบคุณมาก",
    "thanks a lot",
    "phrase",
    "kòp koon mâak"
   ],
   [
    "ตอน",
    "time, moment",
    "n",
    "dtɔɔn"
   ],
   [
    "ที่",
    "that, which",
    "particle",
    "tîi"
   ]
  ],
  "grammar": {
   "title": "Polite register: ขอโทษ, ขออภัย, ขออนุญาต",
   "summary": "ขอโทษครับ ตอนนี้เวลาเท่าไหร่ครับ is the polite way for a man to ask the time; ขอโทษนะ is the plain one.",
   "body": [
    "Thai has several ways to say “excuse me”: **ขอโทษ**, **ขออภัย** and **ขออนุญาต**. Each can end with a polite particle: **ขออภัยครับ** (a man speaking) and **ขออภัยค่ะ** (a woman speaking); **ขออนุญาตครับ** and **ขออนุญาตค่ะ**.",
    "The plain version uses the softener **นะ**: **ขอโทษนะ ตอนนี้เวลาเท่าไหร่** (“Excuse me, what time is it?”). The polite version adds **ครับ** twice: **ขอโทษครับ ตอนนี้เวลาเท่าไหร่ครับ**. The meaning is the same; the register changes.",
    "To apologise for causing trouble, use **ขอโทษที่** + the cause: **ฉันขอโทษที่รบกวนคุณ** (“I’m sorry to have disturbed you”). To ask for entry, use **ขอ** with **ได้ไหม**: **ขอเข้าไปได้ไหมครับ** (“May I come in?”).",
    "Choose **ครับ** or **ค่ะ** by the speaker’s own gender, as in the A1 unit, and keep it through the whole exchange."
   ],
   "ex": [
    [
     "ขอโทษนะ ตอนนี้เวลาเท่าไหร่",
     "khǒr-thôot ná dtorn-níi wee-laa thâo-rài — Excuse me, what time is it?"
    ],
    [
     "ขอโทษครับ ตอนนี้เวลาเท่าไหร่ครับ",
     "khǒr-thôot khráp dtorn-níi wee-laa thâo-rài khráp — Excuse me, what time is it?"
    ],
    [
     "ขออภัยครับ",
     "khǒr-à-phai khráp — Excuse me."
    ],
    [
     "ขออภัยค่ะ",
     "khǒr-à-phai khâ — Excuse me."
    ],
    [
     "ฉันขอโทษที่รบกวนคุณ",
     "chǎn khǒr-thôot thîi róp-guan khun — I'm sorry to have disturbed you."
    ],
    [
     "ขอเข้าไปได้ไหมครับ",
     "khǒr khâo pai dâai mái khráp — May I come in?"
    ]
   ],
   "drills": [
    [
     "Plainly ask a stranger: Excuse me, what time is it?",
     [
      "ขอโทษนะ ตอนนี้เวลาเท่าไหร่"
     ]
    ],
    [
     "As a man, ask politely: Excuse me, what time is it?",
     [
      "ขอโทษครับ ตอนนี้เวลาเท่าไหร่ครับ"
     ]
    ],
    [
     "As a man, say: Excuse me.",
     [
      "ขออภัยครับ"
     ]
    ],
    [
     "As a woman, say: Excuse me.",
     [
      "ขออภัยค่ะ"
     ]
    ],
    [
     "Say: I’m sorry to have disturbed you.",
     [
      "ฉันขอโทษที่รบกวนคุณ"
     ]
    ],
    [
     "As a man, ask: May I come in?",
     [
      "ขอเข้าไปได้ไหมครับ"
     ]
    ]
   ],
   "mistake": [
    "ขออภัยครับค่ะ",
    "ขออภัยครับ",
    "Use only one particle: ครับ for a man or ค่ะ for a woman, not both."
   ]
  },
  "dialogue": {
   "title": "ขอโทษครับ",
   "lines": [
    [
     "A",
     "ขออนุญาตค่ะ",
     "khǒr-à-nú-yâat khâ — Excuse me."
    ],
    [
     "B",
     "ขอโทษครับ ตอนนี้เวลาเท่าไหร่ครับ",
     "khǒr-thôot khráp dtorn-níi wee-laa thâo-rài khráp — Excuse me, what time is it?"
    ],
    [
     "A",
     "ขอโทษค่ะ ฉันไม่รู้",
     "khǒr-thôot khâ chǎn mâi rúu — Sorry, I don't know."
    ],
    [
     "B",
     "ขออภัยครับ",
     "khǒr-à-phai khráp — Excuse me."
    ],
    [
     "A",
     "ฉันขอโทษที่รบกวนคุณ",
     "chǎn khǒr-thôot thîi róp-guan khun — I'm sorry to have disturbed you."
    ],
    [
     "B",
     "ขอบคุณมาก",
     "khòrp-khun mâak — Thanks a lot!"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A?",
     "a": [
      "the time",
      "what time it is"
     ]
    },
    {
     "q": "Does A know the answer?",
     "a": [
      "no",
      "No, A does not know"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "As a man you stop a stranger in the street and ask the time. Be polite.",
    "criteria": [
     "Opens with ขอโทษครับ",
     "Ends with ครับ",
     "Asks เวลาเท่าไหร่"
    ],
    "model": [
     "ขอโทษครับ ตอนนี้เวลาเท่าไหร่ครับ",
     "khǒr-thôot khráp dtorn-níi wee-laa thâo-rài khráp — Excuse me, what time is it?"
    ],
    "evidence": [
     "ขอโทษครับ ตอนนี้เวลาเท่าไหร่ครับ",
     "khǒr-thôot khráp dtorn-níi wee-laa thâo-rài khráp — Excuse me, what time is it?"
    ]
   },
   {
    "prompt": "As a woman you must squeeze past someone in a crowded train. Excuse yourself.",
    "criteria": [
     "Uses ขออนุญาต or ขออภัย",
     "Ends with ค่ะ"
    ],
    "model": [
     "ขออนุญาตค่ะ",
     "khǒr-à-nú-yâat khâ — Excuse me."
    ],
    "evidence": [
     "ขออนุญาตค่ะ",
     "khǒr-à-nú-yâat khâ — Excuse me."
    ]
   },
   {
    "prompt": "As a man you stand at the door of an office and ask to come in. Be polite.",
    "criteria": [
     "Uses ขอ … ได้ไหม",
     "Ends with ครับ"
    ],
    "model": [
     "ขอเข้าไปได้ไหมครับ",
     "khǒr khâo pai dâai mái khráp — May I come in?"
    ],
    "evidence": [
     "ขอเข้าไปได้ไหมครับ",
     "khǒr khâo pai dâai mái khráp — May I come in?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "ไม่ว่า … จะ …, เมื่อใดก็ตาม, ทั้ง … และ: whatever, whenever, both … and",
  "goal": "Express “whether … or”, “whenever” and “both … and” with ไม่ว่า … จะ, เมื่อใดก็ตามที่ and ทั้ง … และ.",
  "can": [
   "Say ไม่ว่า … จะ … หรือ … for “whether … or”",
   "Say เมื่อใดก็ตามที่ for “whenever”",
   "Link two things with ทั้ง … และ"
  ],
  "words": [
   [
    "ไม่ว่า",
    "whether, no matter",
    "conj",
    "mâi-wâa"
   ],
   [
    "เมื่อใดก็ตาม",
    "whenever",
    "conj",
    "mûea-dai-gôr-dtaam"
   ],
   [
    "ทั้ง",
    "both, all",
    "particle",
    "táng"
   ],
   [
    "รวย",
    "rich",
    "adj",
    "ruai"
   ],
   [
    "จน",
    "poor",
    "adj",
    "jon"
   ],
   [
    "ข้อดี",
    "advantage",
    "n",
    "khôr-dii"
   ],
   [
    "ข้อเสีย",
    "disadvantage",
    "n",
    "khôr-sǐa"
   ],
   [
    "ระบบ",
    "system",
    "n",
    "rá-bòp"
   ],
   [
    "ชีวิต",
    "life",
    "n",
    "chii-wít"
   ],
   [
    "เสรีภาพ",
    "liberty, freedom",
    "n",
    "sěe-rii-pâap"
   ],
   [
    "พบ",
    "find, meet",
    "v",
    "póp"
   ],
   [
    "เดียวกัน",
    "same",
    "adj",
    "diao-gan"
   ],
   [
    "ชาว",
    "people (of a place)",
    "n",
    "chaao"
   ]
  ],
  "grammar": {
   "title": "Whatever, whenever, both … and",
   "summary": "ไม่ว่าเราจะรวยหรือจน means “whether we are rich or poor.”",
   "body": [
    "**ไม่ว่า … จะ … หรือ …** gives two alternatives that do not change the result: **เราเห็นสิ่งต่างๆแตกต่างกันไปไม่ว่าเราจะรวยหรือจน** (“We see things differently according to whether we are rich or poor”). The **จะ** comes after the subject inside the clause.",
    "The same frame can end in **หรือไม่** (“or not”): **คุณต้องเรียนภาษาอังกฤษไม่ว่าคุณจะชอบหรือไม่** (“You must learn English whether you like it or not”).",
    "**เมื่อใดก็ตามที่** means “whenever” and starts a clause with **ที่**: **เมื่อใดก็ตามที่ฉันพบบางสิ่งที่ฉันชอบมันจะแพงเกินไป** (“Whenever I find something I like, it’s too expensive”).",
    "**ทั้ง … และ …** means “both … and”: **ทั้งทอมและแมรี่เป็นชาวแคนาดา** (“Tom and Mary are both Canadian citizens”) and **ระบบการเขียนทั้งหมดมีทั้งข้อดีและข้อเสีย** (“All writing systems have advantages and disadvantages”)."
   ],
   "ex": [
    [
     "เราเห็นสิ่งต่างๆแตกต่างกันไปไม่ว่าเราจะรวยหรือจน",
     "rao hěn sìng dtàang-dtàang dtàek-dtàang gan pai mâi-wâa rao jà ruai rǔue jon — We see things differently according to whether we are rich or poor."
    ],
    [
     "คุณต้องเรียนภาษาอังกฤษไม่ว่าคุณจะชอบหรือไม่",
     "khun dtông rian phaa-sǎa ang-grìt mâi-wâa khun jà chôrp rǔue mâi — You must learn English whether you like it or not."
    ],
    [
     "เมื่อใดก็ตามที่ฉันพบบางสิ่งที่ฉันชอบมันจะแพงเกินไป",
     "mûea-dai-gôr-dtaam-thîi chǎn phóp baang-sìng thîi chǎn chôrp man jà phaeng gern pai — Whenever I find something I like, it's too expensive."
    ],
    [
     "ทั้งทอมและแมรี่เป็นชาวแคนาดา",
     "tháng thom láe mae-rîi pen chaao khae-naa-daa — Tom and Mary are both Canadian citizens."
    ],
    [
     "ระบบการเขียนทั้งหมดมีทั้งข้อดีและข้อเสีย",
     "rá-bòp gaan khǐan tháng-mòt mii tháng khôr-dii láe khôr-sǐa — All writing systems have advantages and disadvantages."
    ],
    [
     "พระเจ้าผู้ให้ทั้งชีวิตและเสรีภาพแก่เราในเวลาเดียวกัน",
     "phrá-jâo phûu hâi tháng chii-wít láe sě-rii-phâap gàe rao nai wee-laa diao-gan — The God who gave us life, gave us liberty at the same time."
    ]
   ],
   "drills": [
    [
     "Say in Thai: We see things differently according to whether we are rich or poor.",
     [
      "เราเห็นสิ่งต่างๆแตกต่างกันไปไม่ว่าเราจะรวยหรือจน"
     ]
    ],
    [
     "Say in Thai: You must learn English whether you like it or not.",
     [
      "คุณต้องเรียนภาษาอังกฤษไม่ว่าคุณจะชอบหรือไม่"
     ]
    ],
    [
     "Say in Thai: Whenever I find something I like, it’s too expensive.",
     [
      "เมื่อใดก็ตามที่ฉันพบบางสิ่งที่ฉันชอบมันจะแพงเกินไป"
     ]
    ],
    [
     "Say in Thai: Tom and Mary are both Canadian citizens.",
     [
      "ทั้งทอมและแมรี่เป็นชาวแคนาดา"
     ]
    ],
    [
     "Say in Thai: All writing systems have advantages and disadvantages.",
     [
      "ระบบการเขียนทั้งหมดมีทั้งข้อดีและข้อเสีย"
     ]
    ]
   ],
   "mistake": [
    "ทอมและแมรี่ทั้งเป็นชาวแคนาดา",
    "ทั้งทอมและแมรี่เป็นชาวแคนาดา",
    "Put ทั้ง before the first noun: ทั้งทอมและแมรี่."
   ]
  },
  "dialogue": {
   "title": "ไม่ว่าจะ…",
   "lines": [
    [
     "A",
     "คุณต้องเรียนภาษาอังกฤษไม่ว่าคุณจะชอบหรือไม่",
     "khun dtông rian phaa-sǎa ang-grìt mâi-wâa khun jà chôrp rǔue mâi — You must learn English whether you like it or not."
    ],
    [
     "B",
     "เมื่อใดก็ตามที่ฉันพบบางสิ่งที่ฉันชอบมันจะแพงเกินไป",
     "mûea-dai-gôr-dtaam-thîi chǎn phóp baang-sìng thîi chǎn chôrp man jà phaeng gern pai — Whenever I find something I like, it's too expensive."
    ],
    [
     "A",
     "เราเห็นสิ่งต่างๆแตกต่างกันไปไม่ว่าเราจะรวยหรือจน",
     "rao hěn sìng dtàang-dtàang dtàek-dtàang gan pai mâi-wâa rao jà ruai rǔue jon — We see things differently according to whether we are rich or poor."
    ],
    [
     "B",
     "ทั้งทอมและแมรี่เป็นชาวแคนาดา",
     "tháng thom láe mae-rîi pen chaao khae-naa-daa — Tom and Mary are both Canadian citizens."
    ],
    [
     "A",
     "ระบบการเขียนทั้งหมดมีทั้งข้อดีและข้อเสีย",
     "rá-bòp gaan khǐan tháng-mòt mii tháng khôr-dii láe khôr-sǐa — All writing systems have advantages and disadvantages."
    ],
    [
     "B",
     "พระเจ้าผู้ให้ทั้งชีวิตและเสรีภาพแก่เราในเวลาเดียวกัน",
     "phrá-jâo phûu hâi tháng chii-wít láe sě-rii-phâap gàe rao nai wee-laa diao-gan — The God who gave us life, gave us liberty at the same time."
    ]
   ],
   "qs": [
    {
     "q": "What must A do whether they like it or not?",
     "a": [
      "learn English",
      "study English"
     ]
    },
    {
     "q": "What is too expensive according to B?",
     "a": [
      "whatever B likes",
      "things B likes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences using ไม่ว่า … จะ, เมื่อใดก็ตามที่ and ทั้ง … และ to talk about things that stay true whatever the situation. Aim for 80 to 150 words if you can add your own attested sentences.",
   "sub": "A good answer uses ไม่ว่า … จะ … หรือ … once, เมื่อใดก็ตามที่ once and ทั้ง … และ once.",
   "use": [
    "ไม่ว่า",
    "ทั้ง",
    "รวย"
   ],
   "model": [
    "เราเห็นสิ่งต่างๆแตกต่างกันไปไม่ว่าเราจะรวยหรือจน คุณต้องเรียนภาษาอังกฤษไม่ว่าคุณจะชอบหรือไม่ เมื่อใดก็ตามที่ฉันพบบางสิ่งที่ฉันชอบมันจะแพงเกินไป ทั้งทอมและแมรี่เป็นชาวแคนาดา ระบบการเขียนทั้งหมดมีทั้งข้อดีและข้อเสีย",
    "The model uses ไม่ว่า … จะ for whether-clauses, เมื่อใดก็ตามที่ for whenever and ทั้ง … และ for both."
   ]
  }
 }
]);
