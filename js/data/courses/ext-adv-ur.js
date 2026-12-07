import { advBlock } from './_adv.js';

// Urdu B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UR = advBlock('ur', 29, [
 {
  "level": "B1",
  "title": "وہ جا چکا ہے: completed actions and results",
  "goal": "Say that something has already happened, had already happened, or has left a lasting result.",
  "can": [
   "Say an action is already complete with جا چکا ہے and ہو چکی ہے",
   "Use چکا تھا for 'had already'",
   "Describe a resulting state with ہو گئی ہے, پگھل گیا ہے and گیا ہوا"
  ],
  "words": [
   [
    "چکا",
    "already, completely (completion auxiliary, masc. sg.)",
    "v",
    "chukā"
   ],
   [
    "چکی",
    "already, completely (completion auxiliary, fem. sg.)",
    "v",
    "chukī"
   ],
   [
    "لندن",
    "London",
    "n",
    "landan"
   ],
   [
    "پیرس",
    "Paris",
    "n",
    "pairis"
   ],
   [
    "منگنی",
    "engagement (to marry)",
    "n",
    "mangnī"
   ],
   [
    "گیلی",
    "wet (fem.)",
    "adj",
    "gīlī"
   ],
   [
    "سیب",
    "apple",
    "n",
    "seb"
   ],
   [
    "حصہ",
    "part, portion",
    "n",
    "hissa"
   ],
   [
    "گل سڑ",
    "rot, decay (verb stems used together)",
    "v",
    "gal saṛ"
   ],
   [
    "زمین",
    "ground, earth",
    "n",
    "zamīn"
   ],
   [
    "طویل",
    "long",
    "adj",
    "tavīl"
   ],
   [
    "تاریخ",
    "history; date",
    "n",
    "tārīḳh"
   ],
   [
    "چیزیں",
    "things",
    "n",
    "chīzẽ"
   ],
   [
    "بدلنے",
    "to change (oblique infinitive)",
    "v",
    "badalne"
   ]
  ],
  "grammar": {
   "title": "Completed actions and results: چکنا and the resultative",
   "summary": "Add چکنا to a verb stem to say an action is already complete: وہ لندن جا چکا ہے (he has gone to London).",
   "body": [
    "To say that something has already happened, put the plain verb stem in front of a form of **چکنا** and finish with **ہے**: **وہ لندن جا چکا ہے** (he has gone to London). The stem **جا** does not change; **چکا** adds the sense 'already, completely'.",
    "**چکا** agrees with the subject like an adjective: **چکا** for a masculine singular subject, **چکی** for a feminine one, **چکے** for a plural. Compare **زمین بارش کے بعد گیلی ہو چکی ہے** (the ground has become wet after the rain; **زمین** is feminine) with **سیب کا ادھا حصہ گل سڑ چکا تھا** (half of the apple had gone rotten; **حصہ** is masculine). With **تھا** instead of **ہے** the action was already complete at a past moment: 'had gone rotten'.",
    "Even when the verb has an object, the subject of a **چکنا** verb takes no **نے**, and the verb agrees with that subject. The corpus has **جنوبی افریقہ ... کو شکست دے چکی ہے** (South Africa has defeated ...) and **جو دو ہفتے قبل ہی ٹرافی جیت چکے تھے** (who had already won the trophy two weeks before). Contrast the ordinary perfective, which does take نے: **انہوں نے جاپانی شہریت حاصل کرلی** (they acquired Japanese citizenship).",
    "For a result that still holds now, Urdu often uses a compound with **جانا**: **وہ لندن چلا گیا ہے** (he has gone off to London), **ٹام اور مریم کی منگنی ہوگئی ہے** (Tom and Mary have got engaged), **ٹام کا دل پگھل گیا ہے** (Tom has gone soft, literally 'Tom's heart has melted').",
    "The perfective participle followed by **ہوا** describes the state an action has left behind: **ٹام ڈرا ہوا ہے** (Tom is in a frightened state), **وہ سوچ میں ڈوبا ہوا تھا** (he was absorbed in thought). The corpus pairs **میں پیرس گیا ہوا ہوں** with 'I have been to Paris'."
   ],
   "ex": [
    [
     "وہ لندن جا چکا ہے۔",
     "vah landan jā chukā hai. — He has gone to London."
    ],
    [
     "وہ لندن چلا گیا ہے۔",
     "vah landan chalā gayā hai. — He has gone off to London."
    ],
    [
     "میں پیرس گیا ہوا ہوں۔",
     "maĩ pairis gayā huā hū̃. — I have been to Paris."
    ],
    [
     "زمین بارش کے بعد گیلی ہو چکی ہے۔",
     "zamīn bārish ke bād gīlī ho chukī hai. — The ground has become wet after the rain."
    ],
    [
     "سیب کا ادھا حصہ گل سڑ چکا تھا۔",
     "seb kā adhā hissa gal saṛ chukā thā. — Half of the apple had gone rotten."
    ],
    [
     "ٹام اور مریم کی منگنی ہوگئی ہے۔",
     "ṭām aur maryam kī mangnī ho gaī hai. — Tom and Mary have got engaged."
    ]
   ],
   "drills": [
    [
     "Say in Urdu, using چکنا: He has already gone to London.",
     [
      "وہ لندن جا چکا ہے۔"
     ]
    ],
    [
     "Say in Urdu, using چلا جانا: He has gone off to London.",
     [
      "وہ لندن چلا گیا ہے۔"
     ]
    ],
    [
     "Say in Urdu, using چکنا: The ground has become wet after the rain.",
     [
      "زمین بارش کے بعد گیلی ہو چکی ہے۔"
     ]
    ],
    [
     "Say in Urdu: Half of the apple had gone rotten.",
     [
      "سیب کا ادھا حصہ گل سڑ چکا تھا۔"
     ]
    ],
    [
     "Say in Urdu: Tom and Mary have got engaged.",
     [
      "ٹام اور مریم کی منگنی ہوگئی ہے۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking), with گیا ہوا: I have been to Paris.",
     [
      "میں پیرس گیا ہوا ہوں۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "تازہ خبریں: catching up",
   "lines": [
    [
     "A",
     "تو، اور کیا ہو رہا ہے؟",
     "to, aur kyā ho rahā hai? — So, what else is going on?"
    ],
    [
     "B",
     "ٹام لندن جا چکا ہے۔",
     "ṭām landan jā chukā hai. — Tom has already gone to London."
    ],
    [
     "A",
     "لندن؟ میں پیرس گیا ہوا ہوں، لندن نہیں۔",
     "landan? maĩ pairis gayā huā hū̃, landan nahī̃. — London? I've been to Paris, not London."
    ],
    [
     "B",
     "لندن کی ایک طویل تاریخ ہے۔",
     "landan kī ek tavīl tārīḳh hai. — London has a long history."
    ],
    [
     "A",
     "اور مریم؟",
     "aur maryam? — And Mary?"
    ],
    [
     "B",
     "ٹام اور مریم کی منگنی ہوگئی ہے۔",
     "ṭām aur maryam kī mangnī ho gaī hai. — Tom and Mary have got engaged."
    ],
    [
     "A",
     "مجھے لگا کہ چیزیں بدلنے والی تھیں۔",
     "mujhe lagā ke chīzẽ badalne vālī thī̃. — I thought things were about to change."
    ]
   ],
   "qs": [
    {
     "q": "Where has Tom gone?",
     "a": [
      "London",
      "To London"
     ]
    },
    {
     "q": "Which city has speaker A been to?",
     "a": [
      "Paris"
     ]
    },
    {
     "q": "What news does B give about Tom and Mary?",
     "a": [
      "They have got engaged",
      "They are engaged"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "پہلے، پھر، اس کے بعد: telling events in order",
  "goal": "Narrate past events in sequence with before, after, and then.",
  "can": [
   "Order events with سے پہلے, کے بعد and آنے کے دو دن بعد",
   "Chain actions with اور پھر, اس کے بعد and دیکھ کر",
   "Set an event back in the past with خریدا تھا and ہوا تھا"
  ],
  "words": [
   [
    "واقعہ",
    "event, incident",
    "n",
    "vāqia"
   ],
   [
    "پیش آیا",
    "happened, occurred",
    "v",
    "pesh āyā"
   ],
   [
    "دھماکہ",
    "explosion",
    "n",
    "dhamāka"
   ],
   [
    "بم",
    "bomb",
    "n",
    "bam"
   ],
   [
    "پھٹا",
    "burst, went off",
    "v",
    "phaṭā"
   ],
   [
    "سویٹر",
    "sweater",
    "n",
    "sveṭar"
   ],
   [
    "خریدا",
    "bought",
    "v",
    "ḳharīdā"
   ],
   [
    "باقیوں",
    "the others, the rest (obl. pl.)",
    "n",
    "bāqiyõ"
   ],
   [
    "فہرست",
    "list",
    "n",
    "fehrist"
   ],
   [
    "اگلے",
    "next (obl.)",
    "adj",
    "agle"
   ],
   [
    "خط",
    "letter",
    "n",
    "ḳhat"
   ],
   [
    "زخمی",
    "injured",
    "adj",
    "zaḳhmī"
   ],
   [
    "اطلاع",
    "report, information",
    "n",
    "ittilā"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events: کے بعد، سے پہلے، پھر and کر",
   "summary": "Order events with کے بعد and سے پہلے: ٹام نے باقیوں سے پہلے دیکھا (Tom saw it before the others).",
   "body": [
    "Urdu uses postpositions, so 'after' and 'before' come after the word they govern: **کے بعد** 'after' and **سے پہلے** 'before'. Examples: **ٹام نے باقیوں سے پہلے دیکھا** (Tom saw it before the others) and **زمین بارش کے بعد گیلی ہو چکی ہے** (after the rain).",
    "To say 'after doing' or 'before doing', use the infinitive in its oblique form ending in **-نے**: **حادثہ ہونے کے بعد** (after the accident happened), **شو شروع ہونے سے پہلے** (before the show begins). A length of time can stand before **بعد**: **اس کے ٹوکیو سے آنے کے دو دن بعد یہ واقعہ پیش آیا** (this incident happened two days after he came from Tokyo); **کُچھ دیر بعد** means 'a little later'.",
    "For a chain of actions, **اور پھر** 'and then' links the steps: **اپنے نام کو فہرست میں لکھ دیں اور پھر اگلے شخص کو بھیج دیں** (write your name on the list and then send it to the next person). In longer narratives **اس کے بعد** 'after that' opens the next stage, as in the reading text: **... صلاح دی، اس کے بعد 1977 تا1981 تک ... اپنی خدمات انجام دیں**.",
    "When one action leads straight into the next, use the verb stem with **کر** 'having done': **اس سرگرمی کو دیکھ کر، آباد کاروں نے کمک منگوائی تھی** (seeing this activity, the colonists had sent for reinforcements). The **کر** form carries no tense; the final verb sets the time.",
    "A perfective followed by **تھا / تھی / تھے** places an event back in the past. The corpus uses it where English says 'had done' (**کمک منگوائی تھی**, 'had called for reinforcements') and also where English uses a plain past: **میں نے یہ سویٹر کل خریدا تھا** (I bought this sweater yesterday), **میں وہی پہ تھا جب بم دھماکہ ہوا تھا** (I was right there when the bomb went off)."
   ],
   "ex": [
    [
     "میں نے یہ سویٹر کل خریدا تھا۔",
     "maĩ ne yah sveṭar kal ḳharīdā thā. — I bought this sweater yesterday."
    ],
    [
     "اس کے ٹوکیو سے آنے کے دو دن بعد یہ واقعہ پیش آیا۔",
     "us ke ṭokyo se āne ke do din bād yah vāqia pesh āyā. — This incident happened two days after he came back from Tokyo."
    ],
    [
     "ٹام نے باقیوں سے پہلے دیکھا۔",
     "ṭām ne bāqiyõ se pahle dekhā. — Tom saw it before the others."
    ],
    [
     "اپنے نام کو فہرست میں لکھ دیں اور پھر اگلے شخص کو بھیج دیں۔",
     "apne nām ko fehrist mẽ likh dẽ aur phir agle shaḳhs ko bhej dẽ. — Write your name on the list and then send it on to the next person."
    ],
    [
     "اس سرگرمی کو دیکھ کر، آباد کاروں نے کمک منگوائی تھی۔",
     "is sargarmī ko dekh kar, ābād kārõ ne kumak mangvāī thī. — Seeing this activity, the colonists had sent for reinforcements."
    ],
    [
     "حادثہ ہونے کے بعد، گبسن کو ایک ہسپتال تک پہنچایا گیا مگر وہ کُچھ دیر بعد ہی مرگیا۔",
     "hādisa hone ke bād, gibsan ko ek haspatāl tak pahunchāyā gayā magar vah kuchh der bād hī mar gayā. — After the accident, Gibson was taken to a hospital but died shortly afterwards."
    ]
   ],
   "drills": [
    [
     "Say in Urdu, with تھا: I bought this sweater yesterday.",
     [
      "میں نے یہ سویٹر کل خریدا تھا۔"
     ]
    ],
    [
     "Say in Urdu: Tom saw it before the others.",
     [
      "ٹام نے باقیوں سے پہلے دیکھا۔"
     ]
    ],
    [
     "Say in Urdu: This incident happened two days after he came from Tokyo.",
     [
      "اس کے ٹوکیو سے آنے کے دو دن بعد یہ واقعہ پیش آیا۔"
     ]
    ],
    [
     "Say in Urdu (polite آپ form): Write your name on the list and then send it to the next person.",
     [
      "اپنے نام کو فہرست میں لکھ دیں اور پھر اگلے شخص کو بھیج دیں۔"
     ]
    ],
    [
     "Say in Urdu, with دیکھ کر: Seeing this activity, the colonists had sent for reinforcements.",
     [
      "اس سرگرمی کو دیکھ کر، آباد کاروں نے کمک منگوائی تھی۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking): I was right there when the bomb went off.",
     [
      "میں وہی پہ تھا جب بم دھماکہ ہوا تھا۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "کیا ہوا؟ What happened?",
   "lines": [
    [
     "A",
     "کیا ہوا؟",
     "kyā huā? — What happened?"
    ],
    [
     "B",
     "ایک بم گورنر جنرل کے دفتر کے باہر پھٹا۔",
     "ek bam gavarnar janral ke daftar ke bāhar phaṭā. — A bomb went off outside the governor general's office."
    ],
    [
     "A",
     "اور تم؟",
     "aur tum? — And you?"
    ],
    [
     "B",
     "میں وہی پہ تھا جب بم دھماکہ ہوا تھا۔",
     "maĩ vahī pe thā jab bam dhamāka huā thā. — I was right there when the bomb went off."
    ],
    [
     "A",
     "پھر کیا ہوا؟",
     "phir kyā huā? — Then what happened?"
    ],
    [
     "B",
     "کسی کے زیادہ زخمی ہونے کی اطلاع نہیں تھی، لیکن دھماکے کے وقت جائے وقوع پر موجود کم از کم پانچ افراد کا صدمے کی علامات کیلئے علاج کیا گیا تھا۔",
     "kisī ke zyāda zaḳhmī hone kī ittilā nahī̃ thī, lekin dhamāke ke vaqt jā-e vuqū par maujūd kam az kam pā̃ch afrād kā sadme kī alāmāt ke liye ilāj kiyā gayā thā. — No one was reported badly hurt, but at least five people at the scene were treated for shock."
    ],
    [
     "A",
     "تم اچھے نہیں لگ رہے۔",
     "tum achchhe nahī̃ lag rahe. — You don't look so good."
    ],
    [
     "B",
     "میں ٹھیک ہوں۔",
     "maĩ ṭhīk hū̃. — I'm fine."
    ]
   ],
   "qs": [
    {
     "q": "Where did the bomb go off?",
     "a": [
      "Outside the governor general's office",
      "Outside the office"
     ]
    },
    {
     "q": "How many people were treated for shock?",
     "a": [
      "At least five",
      "Five"
     ]
    }
   ]
  },
  "text": {
   "title": "تین تاریخیں: three histories, step by step",
   "kind": "Article",
   "paras": [
    [
     "ایک خط 6 جولائی کو جارج واشنگٹن کو بھیجا گیا تھا، جنہوں نے 9 جولائی کو نیویارک میں اپنے فوجیوں کے سامنے اسے پڑھوایا تھا۔ اس کی ایک کاپی 10 اگست کو لندن پہنچی تھی۔",
     "ek ḳhat 6 julāī ko jārj vāshingṭan ko bhejā gayā thā, jinhõ ne 9 julāī ko nyūyārk mẽ apne faujiyõ ke sāmne use paṛhvāyā thā. us kī ek kāpī 10 agast ko landan pahunchī thī. — One letter was sent to George Washington on 6 July, who had it read to his troops in New York on 9 July. A copy reached London on 10 August."
    ],
    [
     "1960 کی پوری دہائی میں، بریزیزنسکی نے جون ایف کینیڈی کے لیے بطور مشیر اور پھر لنڈن بی جونسن کی انتظامیہ کے لیے کام کیا۔ سلیکشن کے دوران 1976 میں انہوں نے کارٹر کو خارجہ پالیسی سے جڑے امور پر صلاح دی، اس کے بعد 1977 تا1981 تک ہنری کسنجر کی جگہ قومی سلامتی مشیر (این ایس اے) کے طور پر اپنی خدمات انجام دیں۔",
     "1960 kī pūrī dahāī mẽ, brezhinskī ne jon ef kenedī ke liye bataur mushīr aur phir linḍan bī jonsan kī intizāmiya ke liye kām kiyā. silekshan ke daurān 1976 mẽ unhõ ne kārṭar ko ḳhārija pālisī se juṛe umūr par salāh dī, is ke bād 1977 tā 1981 tak henrī kisinjar kī jagah qaumī salāmatī mushīr (en es e) ke taur par apnī ḳhidmāt anjām dī̃. — Throughout the 1960s Brzezinski worked as an adviser for John F. Kennedy and then for the Lyndon B. Johnson administration. During the 1976 selections he advised Carter on foreign policy; after that, from 1977 to 1981, he served as National Security Adviser, succeeding Henry Kissinger."
    ],
    [
     "کاسا بلانکا کے جدید شہر کی بنیاد بربر فشرمین نے 10ویں صدی بی سی ای میں ڈالی، اور فوئنشین، رومن اور مرینڈس کے ذریعہ اسٹریٹجک بندرگاہ کے طور پر استعمال کیا جسے انفا کا نام دیا گیا۔ مراکش کے سلطان نے اس شہر کو دار البادیہ کے نام سے دوبارہ تعمیر کیا اور اسپینی تاجروں نے اسے کازا بلانکا کا نام دیا جنہوں نے یہاں پر اپنے تجارتی مستقر قائم کئے۔",
     "kāsā blānkā ke jadīd shahr kī buniyād barbar fisharmain ne 10vī̃ sadī bī sī ī mẽ ḍālī, aur fonīshiyan, roman aur marinḍs ke zariye isṭraṭejik bandargāh ke taur par istemāl kiyā jise anfā kā nām diyā gayā. marākesh ke sultān ne is shahr ko dār ul-bādiya ke nām se dobāra tāmīr kiyā aur ispenī tājirõ ne use kāzā blānkā kā nām diyā jinhõ ne yahā̃ par apne tijāratī mustaqar qāim kiye. — Berber fishermen founded the modern city of Casablanca in the 10th century BCE, and the Phoenicians, Romans and Merenids used it as a strategic port called Anfa. The Moroccan sultan rebuilt the city as Daru l-Badya, and Spanish traders, who set up trading bases there, gave it the name Casablanca."
    ]
   ],
   "qs": [
    {
     "q": "On what date was the letter sent to George Washington?",
     "a": [
      "6 July",
      "On 6 July",
      "July 6"
     ]
    },
    {
     "q": "When did a copy reach London?",
     "a": [
      "10 August",
      "On 10 August",
      "August 10"
     ]
    },
    {
     "q": "Whom did Brzezinski advise in 1976?",
     "a": [
      "Carter"
     ]
    },
    {
     "q": "Who gave Casablanca its present name?",
     "a": [
      "Spanish traders",
      "The Spanish traders"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "پہلے اور اب: habits, frequency and change",
  "goal": "Describe what people usually do, what they used to do, and what has changed.",
  "can": [
   "Describe habits with سناتے ہیں and شروع ہوتا ہے",
   "Say 'used to' with سمجھتے تھے and ہوتا تھا",
   "Use کبھی کبھی، کبھی کبھار، ہمیشہ and اب … ہو گئے ہیں"
  ],
  "words": [
   [
    "دادا",
    "paternal grandfather",
    "n",
    "dādā"
   ],
   [
    "قصے",
    "stories, anecdotes",
    "n",
    "qisse"
   ],
   [
    "سناتے",
    "tell, recount (habitual, pl.)",
    "v",
    "sunāte"
   ],
   [
    "سینکڑوں",
    "hundreds",
    "adj",
    "sainkṛõ"
   ],
   [
    "سورج",
    "the sun",
    "n",
    "sūraj"
   ],
   [
    "گردش",
    "revolution, rotation",
    "n",
    "gardish"
   ],
   [
    "ہمیشہ",
    "always",
    "adv",
    "hamesha"
   ],
   [
    "کبھار",
    "now and then (in کبھی کبھار)",
    "adv",
    "kabhār"
   ],
   [
    "سیاہ",
    "black",
    "adj",
    "siyāh"
   ],
   [
    "پرانے",
    "old, out of date (pl.)",
    "adj",
    "purāne"
   ],
   [
    "نوجوان",
    "young person, teenager",
    "n",
    "naujavān"
   ],
   [
    "ریستوران",
    "restaurant",
    "n",
    "restorān"
   ],
   [
    "جلدی",
    "early, quickly",
    "adv",
    "jaldī"
   ]
  ],
  "grammar": {
   "title": "Habits then and now: ہے, تھا and change",
   "summary": "The imperfective participle with تھا says 'used to': لوگ پہلے سمجھتے تھے (people used to think).",
   "body": [
    "A habit or general truth uses the imperfective participle (**-تا، -تی، -تے**) with **ہے / ہیں**: **برسات کا موسم جون میں شروع ہوتا ہے** (the rainy season begins in June). The participle agrees with the subject, and a respected elder takes the plural: **میرے دادا جان سینکڑوں قصے سناتے ہیں** (my grandfather tells hundreds of stories).",
    "Put the same participle with **تھا / تھی / تھے** for what used to happen: **لوگ پہلے سمجھتے تھے کہ سورج زمین کے گرد گردش کرتا ہے** (people used to think that the Sun goes round the Earth). Here **پہلے** means 'formerly'. **ہوتا تھا** describes a lasting past state: **جب سے وہ نوجوان ہوتا تھا** (since he was a teenager).",
    "Frequency words usually come early in the clause, before the verb: **کبھی کبھی** 'sometimes' (**کبھی کبھی صرف سر ہلانا کافی ہوتا** …, 'sometimes just a nod is enough'), **کبھی کبھار** 'now and then', **ہمیشہ** 'always', **عام طور پر** 'usually' (**عام طور پر آپ ہمیشہ سیاحوں اور فروخت کنندگان کو پائیں گے**, 'you will usually always find tourists and vendors').",
    "For change, set **اب** 'now' against the old state and use **ہو جانا** 'become': **سیاہ اور سفید ٹیلی ویژن سیٹ اب پرانے ہو گئے ہیں** (black-and-white television sets have now gone out of date). For a habit that began in the past and still continues, the corpus uses the progressive with **تب سے … جب سے**: **ٹام اس ریستوران میں تب سے جا رہا ہے جب سے وہ نوجوان ہوتا تھا**."
   ],
   "ex": [
    [
     "میرے دادا جان سینکڑوں قصے سناتے ہیں۔",
     "mere dādā jān sainkṛõ qisse sunāte ha͠i. — My grandfather tells hundreds of stories."
    ],
    [
     "برسات کا موسم جون میں شروع ہوتا ہے۔",
     "barsāt kā mausam jūn mẽ shurū hotā hai. — The rainy season begins in June."
    ],
    [
     "لوگ پہلے سمجھتے تھے کہ سورج زمین کے گرد گردش کرتا ہے۔",
     "log pahle samajhte the ke sūraj zamīn ke gird gardish kartā hai. — People used to think that the Sun goes round the Earth."
    ],
    [
     "ٹام اس ریستوران میں تب سے جا رہا ہے جب سے وہ نوجوان ہوتا تھا۔",
     "ṭām us restorān mẽ tab se jā rahā hai jab se vah naujavān hotā thā. — Tom has been going to that restaurant since he was a teenager."
    ],
    [
     "سیاہ اور سفید ٹیلی ویژن سیٹ اب پرانے ہو گئے ہیں۔",
     "siyāh aur safed ṭelīvizhan seṭ ab purāne ho gae ha͠i. — Black-and-white television sets have now gone out of date."
    ],
    [
     "آپ اپنی بہن کی طرح صبح جلدی نہیں اٹھتے، ہے نا؟",
     "āp apnī bahan kī tarah subh jaldī nahī̃ uṭhte, hai nā? — You don't get up as early as your sister, do you?"
    ]
   ],
   "drills": [
    [
     "Say in Urdu: My grandfather tells hundreds of stories.",
     [
      "میرے دادا جان سینکڑوں قصے سناتے ہیں۔"
     ]
    ],
    [
     "Say in Urdu: The rainy season begins in June.",
     [
      "برسات کا موسم جون میں شروع ہوتا ہے۔"
     ]
    ],
    [
     "Say in Urdu: People used to think that the Sun goes round the Earth.",
     [
      "لوگ پہلے سمجھتے تھے کہ سورج زمین کے گرد گردش کرتا ہے۔"
     ]
    ],
    [
     "Say in Urdu: Black-and-white television sets have now gone out of date.",
     [
      "سیاہ اور سفید ٹیلی ویژن سیٹ اب پرانے ہو گئے ہیں۔"
     ]
    ],
    [
     "Say in Urdu: Tom has been going to that restaurant since he was a teenager.",
     [
      "ٹام اس ریستوران میں تب سے جا رہا ہے جب سے وہ نوجوان ہوتا تھا۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "دادا جان کے قصے: grandfather's stories",
   "lines": [
    [
     "A",
     "آپ اپنی بہن کی طرح صبح جلدی نہیں اٹھتے، ہے نا؟",
     "āp apnī bahan kī tarah subh jaldī nahī̃ uṭhte, hai nā? — You don't get up as early as your sister, do you?"
    ],
    [
     "B",
     "نہیں۔ میرے دادا جان رات کو سینکڑوں قصے سناتے ہیں۔",
     "nahī̃. mere dādā jān rāt ko sainkṛõ qisse sunāte ha͠i. — No. My grandfather tells hundreds of stories at night."
    ],
    [
     "A",
     "ہمیشہ؟",
     "hamesha? — Always?"
    ],
    [
     "B",
     "کبھی کبھی۔",
     "kabhī kabhī. — Sometimes."
    ],
    [
     "A",
     "کیا وہ ہمیشہ ایسا کرتے تھے؟",
     "kyā vah hamesha aisā karte the? — Did he always use to do that?"
    ],
    [
     "B",
     "جی ہاں، اور کبھی کبھار وہ رات بھر قصے سناتے تھے۔",
     "jī hā̃, aur kabhī kabhār vah rāt bhar qisse sunāte the. — Yes, and now and then he used to tell stories all night."
    ],
    [
     "A",
     "میرے دادا جان بھی قصے سناتے ہیں۔",
     "mere dādā jān bhī qisse sunāte ha͠i. — My grandfather tells stories too."
    ]
   ],
   "qs": [
    {
     "q": "Why doesn't B get up early?",
     "a": [
      "Because the grandfather tells stories at night",
      "Grandfather's stories at night"
     ]
    },
    {
     "q": "How often does B's grandfather tell stories now?",
     "a": [
      "Sometimes"
     ]
    },
    {
     "q": "What did the grandfather sometimes use to do?",
     "a": [
      "Tell stories all night",
      "He told stories all night"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80–150 words) about habits in a family you know: what someone usually does now, what people used to do or believe, and one thing that has changed.",
   "sub": "Uses the habitual present (سناتے ہیں، شروع ہوتا ہے), the past habitual (سمجھتے تھے، سناتے تھے), at least one frequency word, and اب … ہو گئے ہیں for a change.",
   "use": [
    "قصے",
    "ہمیشہ",
    "پرانے"
   ],
   "model": [
    "میرے دادا جان ہمارے ساتھ رہتے ہیں۔ وہ ہمیشہ صبح جلدی اٹھتے ہیں اور باغ میں سیر کرتے ہیں۔ انہیں سینکڑوں قصے یاد ہیں اور وہ ہر شام ہمیں ایک قصہ سناتے ہیں۔ جب میں چھوٹا تھا تو کبھی کبھار وہ رات بھر قصے سناتے تھے۔ ان کے بچپن میں گاؤں کے لوگ سمجھتے تھے کہ رات کو درخت کے نیچے سونا خطرناک ہے۔ پہلے پورا محلہ ایک ہی گھر میں ٹیلی ویژن دیکھتا تھا۔ سیاہ اور سفید ٹیلی ویژن سیٹ اب پرانے ہو گئے ہیں اور ہر شخص اپنا فون دیکھتا ہے۔ لیکن دادا جان کے قصے ہمیں آج بھی بہت پسند ہیں۔",
    "Moves from present habits (اٹھتے ہیں، سناتے ہیں) to past habits and beliefs (سناتے تھے، سمجھتے تھے) and then to a change (اب پرانے ہو گئے ہیں)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "کی طرح، جیسا، لگنا: likeness and looks",
  "goal": "Say what something is like, give examples of a kind, and say how someone or something seems.",
  "can": [
   "Compare with کی طرح and بالکل … کی طرح",
   "Use جیسے and جیسی agreeing with the noun",
   "Say how someone looks with بیمار لگ رہے ہو and how something seems with بہتر لگتی ہے"
  ],
  "words": [
   [
    "طرح",
    "way, manner (کی طرح = like)",
    "n",
    "tarah"
   ],
   [
    "بالکل",
    "exactly, just",
    "adv",
    "bilkul"
   ],
   [
    "جیسے",
    "like, such as (masc. pl.)",
    "adj",
    "jaise"
   ],
   [
    "جیسی",
    "like, such as (fem.)",
    "adj",
    "jaisī"
   ],
   [
    "دھاتیں",
    "metals",
    "n",
    "dhātẽ"
   ],
   [
    "عناصر",
    "elements",
    "n",
    "anāsir"
   ],
   [
    "بیمار",
    "ill, sick",
    "adj",
    "bīmār"
   ],
   [
    "ذہین",
    "intelligent",
    "adj",
    "zahīn"
   ],
   [
    "نقل",
    "copy, imitation (نقل کرنا = do likewise)",
    "n",
    "naql"
   ],
   [
    "کہانی",
    "story",
    "n",
    "kahānī"
   ],
   [
    "بہتر",
    "better",
    "adj",
    "behtar"
   ],
   [
    "مشکل",
    "difficult",
    "adj",
    "mushkil"
   ],
   [
    "برطانیہ",
    "Britain",
    "n",
    "bartāniya"
   ]
  ],
  "grammar": {
   "title": "Likeness and appearance: کی طرح، جیسا and لگنا",
   "summary": "کی طرح means 'like': جاپان ایک جزیروں پر مُشتمل ملک تھا، بالکل برطانیہ کی طرح (Japan was an island country, just like Britain).",
   "body": [
    "**کی طرح** means 'like, in the manner of'. It follows a noun linked by the genitive **کی**: **بالکل برطانیہ کی طرح** (just like Britain). A plural noun before it is in the oblique form: **بھیڑیوں یا کتوں کے گروہوں کی طرح** (like packs of wolves or dogs). **بالکل** in front sharpens it to 'exactly, just like'.",
    "**جیسا** also means 'like, such as', but it behaves like an adjective and agrees with the noun that follows: **کیلشیم اور پوٹاشیم جیسے عناصر** (elements like calcium and potassium; عناصر is masculine plural) but **چاندی اور سونے جیسی دھاتیں** (metals like silver and gold; دھاتیں is feminine plural). Use it to give examples of a kind.",
    "**لگنا** with an adjective means 'to look, to seem', and it agrees with the person or thing described: **تم کافی بیمار لگ رہے ہو** (you look quite ill, right now: progressive), **تم اچھے نہیں لگ رہے** (you don't look well), **دوسری کہانی بہتر لگتی ہے** (the second story seems better; feminine **لگتی** for **کہانی**).",
    "With **مجھے**, the same verb says how something strikes you: **مجھے ایک دن میں اتنا سارا کام کرنا مشکل لگ رہا ہے** (I'm finding it hard to do all this work in one day). To say that one thing looks like another, use **کی طرح نظر آنا**: **کیپسول کافی حد تک آسمان سے گزرتے ہوئے شَہاب ثاقِب کی طرح نظر آئےگا** (the capsule will look much like a shooting star crossing the sky)."
   ],
   "ex": [
    [
     "جاپان ایک جزیروں پر مُشتمل ملک تھا، بالکل برطانیہ کی طرح۔",
     "jāpān ek jazīrõ par mushtamil mulk thā, bilkul bartāniya kī tarah. — Japan was an island country, just like Britain."
    ],
    [
     "شیر کے گروہ زیادہ تر بھیڑیوں یا کتوں کے گروہوں کی طرح کام کرتے ہیں۔",
     "sher ke giroh zyāda tar bheṛiyõ yā kuttõ ke girohõ kī tarah kām karte ha͠i. — Lion prides mostly act like packs of wolves or dogs."
    ],
    [
     "کیلشیم اور پوٹاشیم جیسے عناصر کو دھات سمجھا جاتا ہے۔",
     "kailshiyam aur poṭāshiyam jaise anāsir ko dhāt samjhā jātā hai. — Elements like calcium and potassium are considered metals."
    ],
    [
     "یقیناً، چاندی اور سونے جیسی دھاتیں بھی موجود ہیں۔",
     "yaqīnan, chā̃dī aur sone jaisī dhātẽ bhī maujūd ha͠i. — Of course, there are also metals like silver and gold."
    ],
    [
     "تم کافی بیمار لگ رہے ہو۔",
     "tum kāfī bīmār lag rahe ho. — You look quite ill."
    ],
    [
     "ان دو کہانیوں میں سے دوسری کہانی بہتر لگتی ہے۔",
     "in do kahāniyõ mẽ se dūsrī kahānī behtar lagtī hai. — Of the two stories, the second one seems better."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: Japan was an island country, just like Britain.",
     [
      "جاپان ایک جزیروں پر مُشتمل ملک تھا، بالکل برطانیہ کی طرح۔"
     ]
    ],
    [
     "Say in Urdu: Elements like calcium and potassium are considered metals.",
     [
      "کیلشیم اور پوٹاشیم جیسے عناصر کو دھات سمجھا جاتا ہے۔"
     ]
    ],
    [
     "Say in Urdu (to a man, with تم): You look quite ill.",
     [
      "تم کافی بیمار لگ رہے ہو۔"
     ]
    ],
    [
     "Say in Urdu: Of the two stories, the second one seems better.",
     [
      "ان دو کہانیوں میں سے دوسری کہانی بہتر لگتی ہے۔"
     ]
    ],
    [
     "Say in Urdu: I'm finding it hard to do all this work in one day.",
     [
      "مجھے ایک دن میں اتنا سارا کام کرنا مشکل لگ رہا ہے۔"
     ]
    ],
    [
     "Say in Urdu (pointing at a man, with تم): Watch him and do the same.",
     [
      "اسے دیکھو اور اس کی نقل کرو۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "تم بیمار لگ رہے ہو: you look ill",
   "lines": [
    [
     "A",
     "تم کافی بیمار لگ رہے ہو۔",
     "tum kāfī bīmār lag rahe ho. — You look quite ill."
    ],
    [
     "B",
     "مجھے ایک دن میں اتنا سارا کام کرنا مشکل لگ رہا ہے۔",
     "mujhe ek din mẽ itnā sārā kām karnā mushkil lag rahā hai. — I'm finding it hard to do all this work in one day."
    ],
    [
     "A",
     "ٹام کو دیکھو۔",
     "ṭām ko dekho. — Look at Tom."
    ],
    [
     "B",
     "وہ زیادہ ذہین ہے۔",
     "vah zyāda zahīn hai. — He's more intelligent."
    ],
    [
     "A",
     "نہیں، وہ بالکل تمہاری طرح ہے۔",
     "nahī̃, vah bilkul tumhārī tarah hai. — No, he's just like you."
    ],
    [
     "B",
     "وہ اتنا پرسکون کیسے ہو سکتا ہے؟",
     "vah itnā pursukūn kaise ho saktā hai? — How can he be so calm?"
    ],
    [
     "A",
     "اسے دیکھو اور اس کی نقل کرو۔",
     "use dekho aur us kī naql karo. — Watch him and do the same."
    ]
   ],
   "qs": [
    {
     "q": "How does B look?",
     "a": [
      "Quite ill",
      "Ill"
     ]
    },
    {
     "q": "Why does B think Tom copes better?",
     "a": [
      "He is more intelligent",
      "Tom is more intelligent"
     ]
    },
    {
     "q": "What does A advise B to do?",
     "a": [
      "Watch Tom and do the same",
      "Watch him and copy him"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ہی، بھی، جس نے: emphasis and focus",
  "goal": "Put the focus on one person or thing with ہی, یہی and بھی, with 'it was X who…' sentences, and with بلکہ.",
  "can": [
   "Focus a word with ہی and یہی (میں ہی بیوقوف تھا، یہی ڈاکٹر کا حکم ہے)",
   "Build 'it was X who…' with میں تھا جس نے and میرا ایک دوست تھا جس نے",
   "Correct a claim with بلکہ and نہ کہ"
  ],
  "words": [
   [
    "شیشہ",
    "glass, window pane",
    "n",
    "shīsha"
   ],
   [
    "توڑا",
    "broke",
    "v",
    "toṛā"
   ],
   [
    "بیوقوف",
    "foolish; fool",
    "adj",
    "bevaqūf"
   ],
   [
    "حکم",
    "order, instruction",
    "n",
    "hukm"
   ],
   [
    "نتیجہ",
    "result, outcome",
    "n",
    "natīja"
   ],
   [
    "خاموشی",
    "silence",
    "n",
    "ḳhāmoshī"
   ],
   [
    "بلکہ",
    "but rather",
    "conj",
    "balki"
   ],
   [
    "مجموعہ",
    "collection, group",
    "n",
    "majmūa"
   ],
   [
    "چوڑائی",
    "width",
    "n",
    "chauṛāī"
   ],
   [
    "یہی",
    "this very (one), exactly this",
    "particle",
    "yahī"
   ],
   [
    "مشکور",
    "grateful",
    "adj",
    "mashkūr"
   ],
   [
    "یقین",
    "belief, trust",
    "n",
    "yaqīn"
   ],
   [
    "جزائر",
    "islands",
    "n",
    "jazāir"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: ہی، بھی, clefts and بلکہ",
   "summary": "ہی spotlights the word before it: میں ہی بیوقوف تھا (I was the fool, nobody else).",
   "body": [
    "**ہی** puts the spotlight on the word just before it, with the sense 'that one and no other': **میں ہی بیوقوف تھا** (I was the fool, nobody else). After **یہ** it fuses into **یہی** 'this very': **یہی ڈاکٹر کا حکم ہے** (that is exactly what the doctor ordered). **ایک ہی** means 'one and the same': **تم جیسے مرضی کرو، اس کا نتیجہ ایک ہی نکلے گا** (however you do it, the result will be the same).",
    "Because **ہی** attaches to a single word, it can sit inside a phrase: **ہوائی کی ہی طرح ایک ہی ٹائم زون والے یہ جزیرے** (these islands, with the very same time zone, just like Hawaii). **بھی** 'also, even' follows its word in the same way: **امیزن سطح زمین پر سب سے چوڑا دریا بھی ہے** (the Amazon is also the widest river on Earth).",
    "To say 'it was X who …', Urdu names X with **تھا / تھی** and continues with the relative **جس نے**, in line with its correlative relative clauses: **میں تھا جس نے شیشہ توڑا** (a man speaking) and **میں تھی جس نے شیشہ توڑا** (a woman speaking). The same frame works for any noun, **میرا ایک دوست تھا جس نے فون کیا** (it was a friend of mine who called), and for a time with **جب**: **یہی وقت تھا جب فیشن کیپٹل کا خطاب قسطنطنیہ سے پیرس کو منتقل ہو گیا**.",
    "Not every English cleft needs one in Urdu. 'It was his silence that made her angry' is simply **اس کی خاموشی نے لڑکی کو ناراض کر دیا تھا**, with the focused subject first. To correct a claim, use **بلکہ** 'but rather' after a negative: **کوک جزائر میں کوئی شہر نہیں ہے، بلکہ یہ 15 مختلف جزیروں کا مجموعہ ہے**. **نہ کہ** 'and not' rejects the alternative: **اس کی اہمیت گروہی کوشش پر ہے نہ کہ انفرادی کامیابیوں کی ستائش پر**."
   ],
   "ex": [
    [
     "میں ہی بیوقوف تھا۔",
     "maĩ hī bevaqūf thā. — I was the foolish one."
    ],
    [
     "یہی ڈاکٹر کا حکم ہے۔",
     "yahī ḍākṭar kā hukm hai. — That's just what the doctor ordered."
    ],
    [
     "میں تھا جس نے شیشہ توڑا۔",
     "maĩ thā jis ne shīsha toṛā. — It was me who broke the window."
    ],
    [
     "میرا ایک دوست تھا جس نے فون کیا۔",
     "merā ek dost thā jis ne fon kiyā. — It was a friend of mine who called."
    ],
    [
     "تم جیسے مرضی کرو، اس کا نتیجہ ایک ہی نکلے گا۔",
     "tum jaise marzī karo, us kā natīja ek hī nikle gā. — However you do it, the result will be one and the same."
    ],
    [
     "کوک جزائر میں کوئی شہر نہیں ہے، بلکہ یہ 15 مختلف جزیروں کا مجموعہ ہے۔",
     "kuk jazāir mẽ koī shahr nahī̃ hai, balki yah 15 muḳhtalif jazīrõ kā majmūa hai. — The Cook Islands have no cities; rather, they are a group of 15 different islands."
    ]
   ],
   "drills": [
    [
     "Say in Urdu (a man speaking): It was me who broke the window.",
     [
      "میں تھا جس نے شیشہ توڑا۔"
     ]
    ],
    [
     "Say in Urdu (a woman speaking): It was me who broke the window.",
     [
      "میں تھی جس نے شیشہ توڑا۔"
     ]
    ],
    [
     "Say in Urdu: It was a friend of mine who called.",
     [
      "میرا ایک دوست تھا جس نے فون کیا۔"
     ]
    ],
    [
     "Say in Urdu, with یہی: That's just what the doctor ordered.",
     [
      "یہی ڈاکٹر کا حکم ہے۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking), with ہی: I was the fool, nobody else.",
     [
      "میں ہی بیوقوف تھا۔"
     ]
    ],
    [
     "Say in Urdu (to a friend, with تم): However you do it, the result will be the same.",
     [
      "تم جیسے مرضی کرو، اس کا نتیجہ ایک ہی نکلے گا۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "کس نے شیشہ توڑا؟ Who broke the window?",
   "lines": [
    [
     "A",
     "کس نے شیشہ توڑا؟",
     "kis ne shīsha toṛā? — Who broke the window?"
    ],
    [
     "B",
     "میں تھا جس نے شیشہ توڑا۔",
     "maĩ thā jis ne shīsha toṛā. — It was me who broke it."
    ],
    [
     "A",
     "کیوں؟",
     "kyõ? — Why?"
    ],
    [
     "B",
     "میں ہی بیوقوف تھا۔",
     "maĩ hī bevaqūf thā. — I was the fool, nobody else."
    ],
    [
     "A",
     "اور فون کس نے کیا؟",
     "aur fon kis ne kiyā? — And who phoned?"
    ],
    [
     "B",
     "میرا ایک دوست تھا جس نے فون کیا۔",
     "merā ek dost thā jis ne fon kiyā. — It was a friend of mine who called."
    ],
    [
     "A",
     "کوئ بھی بات ہو تو کہہ دو۔",
     "koī bhī bāt ho to kah do. — If there's anything at all, say it."
    ],
    [
     "B",
     "میرا یقین کرو۔",
     "merā yaqīn karo. — Believe me."
    ]
   ],
   "qs": [
    {
     "q": "Who broke the window?",
     "a": [
      "B",
      "Speaker B",
      "The second speaker"
     ]
    },
    {
     "q": "Who phoned?",
     "a": [
      "A friend of B's",
      "B's friend",
      "A friend"
     ]
    }
   ]
  },
  "text": {
   "title": "دریا اور جزیرے: places that stand out",
   "kind": "Article",
   "paras": [
    [
     "امیزن سطح زمین پر سب سے چوڑا دریا بھی ہے۔ کہیں کہیں اس کی چوڑائی چھ میل ہے۔ کرہ ارض کے دریاؤں میں سے نکل کر سمندروں میں جانے والا پورا 20 فیصد پانی ایمیزون سے آتا ہے۔",
     "amezan satah-e zamīn par sab se chauṛā daryā bhī hai. kahī̃ kahī̃ us kī chauṛāī chhah mīl hai. kurra-e arz ke daryāõ mẽ se nikal kar samundarõ mẽ jāne vālā pūrā 20 fīsad pānī emezon se ātā hai. — The Amazon is also the widest river on Earth; in places it is six miles wide. A full 20 percent of the water that flows out of the planet's rivers into the oceans comes from the Amazon."
    ],
    [
     "کوک جزائر میں کوئی شہر نہیں ہے، بلکہ یہ 15 مختلف جزیروں کا مجموعہ ہے۔ ان میں اہم رارٹونگا اور آئیتو ٹاکی ہیں۔ ہوائی کی ہی طرح ایک ہی ٹائم زون والے یہ جزیرے کبھی کبھار \"ہوائی ڈاؤن انڈر\" تصور کیا جاتا ہے۔",
     "kuk jazāir mẽ koī shahr nahī̃ hai, balki yah 15 muḳhtalif jazīrõ kā majmūa hai. in mẽ aham rārṭongā aur āītū ṭākī ha͠i. havāī kī hī tarah ek hī ṭāim zon vāle yah jazīre kabhī kabhār \"havāī ḍāun anḍar\" tasavvur kiyā jātā hai. — The Cook Islands have no cities; rather, they are a group of 15 different islands, the main ones being Rarotonga and Aitutaki. With the very same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "اب جاپان کے لئے۔ جاپان ایک جزیروں پر مُشتمل ملک تھا، بالکل برطانیہ کی طرح۔ چیری بلاسم کو دیکھنا، جسے ہانامی کہا جاتا ہے، وہ آٹھویں صدی سے جاپانی تہذیب کا ایک حِصّہ رہا ہے۔",
     "ab jāpān ke liye. jāpān ek jazīrõ par mushtamil mulk thā, bilkul bartāniya kī tarah. cherī blāsam ko dekhnā, jise hānāmī kahā jātā hai, vah āṭhvī̃ sadī se jāpānī tahzīb kā ek hissa rahā hai. — Now for Japan. Japan was an island country, just like Britain. Cherry-blossom viewing, known as hanami, has been part of Japanese culture since the 8th century."
    ]
   ],
   "qs": [
    {
     "q": "How wide is the Amazon in places?",
     "a": [
      "Six miles",
      "6 miles"
     ]
    },
    {
     "q": "What share of the water flowing from the planet's rivers into the oceans comes from the Amazon?",
     "a": [
      "20 percent",
      "Twenty percent",
      "20%"
     ]
    },
    {
     "q": "How many islands make up the Cook Islands?",
     "a": [
      "15",
      "Fifteen"
     ]
    },
    {
     "q": "What is cherry-blossom viewing called?",
     "a": [
      "Hanami"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (80–150 words) owning up to a mistake: say that it was you who did it, stress that you alone were at fault, ask the reader to believe you, and thank them for their help.",
   "sub": "Uses a cleft with تھا / تھی جس نے, focus with ہی, and a polite closing in the آپ register.",
   "use": [
    "شیشہ",
    "بیوقوف",
    "مشکور"
   ],
   "model": [
    "محترم جناب، السلام علیکم۔ پچھلے ہفتے آپ کی کھڑکی کا شیشہ ٹوٹ گیا تھا۔ آپ نے سوچا کہ یہ بچوں کا کام ہے، لیکن ان کی کوئی غلطی نہیں تھی۔ میں تھا جس نے شیشہ توڑا۔ میں گلی میں ان کے ساتھ کرکٹ کھیل رہا تھا۔ بچوں نے مجھے روکا بھی، مگر میں نے ان کی بات نہیں سنی۔ میں ہی بیوقوف تھا۔ میرا یقین کریں، میں آپ کو اسی دن سچ بتانا چاہتا تھا، لیکن مجھے شرم آ رہی تھی۔ نئے شیشے کے پیسے میں ہی دوں گا۔ کل آپ میری بیمار والدہ کو ہسپتال لے گئے۔ میں دل سے مشکور ہوں آپ کا، اس سب کے لیے جو آپ نے کل کیا۔ برائے مہربانی مجھے معاف کر دیں۔",
    "Admits the mistake with a cleft (میں تھا جس نے), stresses sole responsibility with ہی, and closes with polite thanks in the آپ register."
   ]
  }
 }
]);
