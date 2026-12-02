import { advBlock } from './_adv.js';

// Sindhi B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SD = advBlock('sd', 18, [
 {
  "level": "A1",
  "title": "صبح جو، رات جو: times and days",
  "goal": "Say when you do things: in the morning, in the evening, at night and on a named day of the week.",
  "can": [
   "I can say صبح جو, شام جو and رات جو for parts of the day.",
   "I can name a day with تي (سومر تي) or with جي ڏينهن (اڱاري جي ڏينهن)."
  ],
  "words": [
   [
    "صبح",
    "morning",
    "n",
    "subah"
   ],
   [
    "شام",
    "evening",
    "n",
    "shām"
   ],
   [
    "رات",
    "night",
    "n",
    "rāt"
   ],
   [
    "ڏينهن",
    "day",
    "n",
    "ḍīnhã"
   ],
   [
    "سومر",
    "Monday",
    "n",
    "sūmar"
   ],
   [
    "اڱاري جي ڏينهن",
    "on Tuesday",
    "phrase",
    "aṅgāre jī ḍīnhã"
   ],
   [
    "اربع",
    "Wednesday",
    "n",
    "arbā"
   ],
   [
    "خميس",
    "Thursday",
    "n",
    "khamīs"
   ],
   [
    "ڇنڇر",
    "Saturday",
    "n",
    "chhanchhar"
   ],
   [
    "آچر",
    "Sunday",
    "n",
    "āchar"
   ],
   [
    "هفتو",
    "week",
    "n",
    "hafto"
   ],
   [
    "ڪلاڪ",
    "hour",
    "n",
    "kalāk"
   ]
  ],
  "grammar": {
   "title": "Time phrases: جو, تي and جي ڏينهن",
   "summary": "Add جو to a part of the day: صبح جو (subah jo) means 'in the morning'.",
   "body": [
    "To say when something happens during the day, put **جو** after the word for the part of the day: **صبح جو** (in the morning), **شام جو** (in the evening), **رات جو** (at night). The course text says 'صبح جو مان چانهه پيئان ٿي' (in the morning I drink tea) and 'شام جو مان ڪتاب پڙهان ٿي' (in the evening I read a book).",
    "**ڏينهن جو** means 'by day, during the day'. One attested sentence uses both **رات جو** and **ڏينهن جو**: 'فوج اينٽ رات جو مارچ ڪندي آهي ۽ ڏينهن جو ڪئمپ تي رهي ٿي' (army ants march at night and camp during the day).",
    "For a day of the week, use **تي** (on): **سومر تي** (on Monday), **اربع تي** (on Wednesday), as in 'سومر تي شام 10:08 وڳي…' (on Monday at 10:08 in the evening). A second pattern is **… جي ڏينهن** (on the day of …): 'هُو اڱاري جي ڏينهن اوساڪا ۾ وفات ڪري ويو' (he died in Osaka on Tuesday).",
    "Clock times are followed by **وڳي** (o'clock), and the part of the day comes first: **شام 10:08 وڳي** in the Monday example above means 10:08 in the evening."
   ],
   "ex": [
    [
     "صبح جو مان چانهه پيئان ٿي ۽ بس ۾ ڪم تي وڃان ٿي.",
     "subah jo mān chānhi pīān thī ain bas mẽ kam te vañjān thī — In the morning I drink tea and go to work by bus."
    ],
    [
     "شام جو مان ڪتاب پڙهان ٿي.",
     "shām jo mān kitāb paṛhān thī — In the evening I read a book."
    ],
    [
     "نوميڊڪ مرحلي ۾، فوج اينٽ رات جو مارچ ڪندي آهي ۽ ڏينهن جو ڪئمپ تي رهي ٿي.",
     "nomaḍik marhale mẽ, fauj ainṭ rāt jo mārch kandī āhe ain ḍīnhã jo kaimp te rahe thī — In the nomadic phase, army ants march at night and stop to camp during the day."
    ],
    [
     "هُو اڱاري جي ڏينهن اوساڪا ۾ وفات ڪري ويو.",
     "hū aṅgāre jī ḍīnhã Osākā mẽ vafāt karī vayo — He died in Osaka on Tuesday."
    ],
    [
     "سومر تي شام 10:08 وڳي اولهه مونٽانا کي هڪ وچولي زلزلي جهنجهوڙي ڇڏيو.",
     "sūmar te shām 10:08 vaġe olah Monṭānā khe hik vichole zalzale jhanjhoṛe chhaḍyo — A moderate earthquake shook western Montana at 10:08 p.m. on Monday."
    ],
    [
     "زنهوا چيو ته سرڪاري جاچ ڪندڙن اربع تي ٻه ’بليڪ باڪس‘ رڪارڊر بازيافت ڪيا آهن.",
     "Zinhuā chayo ta sarkārī jāch kandaṛan arbā te ḇa 'blaik bāks' rikārḍar bāzyāft kayā āhin — Xinhua reported that government investigators recovered two 'black box' flight recorders on Wednesday."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: in the morning",
     [
      "صبح جو"
     ]
    ],
    [
     "Say in Sindhi: at night",
     [
      "رات جو"
     ]
    ],
    [
     "Say in Sindhi: in the evening",
     [
      "شام جو"
     ]
    ],
    [
     "Say in Sindhi, using تي: on Monday",
     [
      "سومر تي"
     ]
    ],
    [
     "Say in Sindhi, using جي ڏينهن: on Tuesday",
     [
      "اڱاري جي ڏينهن"
     ]
    ],
    [
     "Say in Sindhi, using تي: on Wednesday",
     [
      "اربع تي"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "My week",
   "lines": [
    [
     "A",
     "توهان صبح جو ڇا ڪريو ٿا؟",
     "tavhān subah jo chā karyo thā? — What do you do in the morning?"
    ],
    [
     "B",
     "صبح جو مان چانهه پيئان ٿي ۽ بس ۾ ڪم تي وڃان ٿي.",
     "subah jo mān chānhi pīān thī ain bas mẽ kam te vañjān thī — In the morning I drink tea and go to work by bus."
    ],
    [
     "A",
     "۽ شام جو؟",
     "ain shām jo? — And in the evening?"
    ],
    [
     "B",
     "شام جو مان ڪتاب پڙهان ٿي.",
     "shām jo mān kitāb paṛhān thī — In the evening I read a book."
    ],
    [
     "A",
     "آچر تي توهان ڪم ڪريو ٿا؟",
     "āchar te tavhān kam karyo thā? — Do you work on Sunday?"
    ],
    [
     "B",
     "نه، آچر تي مان گهر ۾ رهان ٿي.",
     "na, āchar te mān ghar mẽ rahān thī — No, on Sunday I stay at home."
    ]
   ],
   "qs": [
    {
     "q": "What does B do in the morning?",
     "a": [
      "She drinks tea and goes to work by bus",
      "drinks tea and takes the bus to work"
     ]
    },
    {
     "q": "Where is B on Sunday?",
     "a": [
      "At home",
      "She stays at home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note about your week: what you do in the morning, what you do in the evening, and what you do on Sunday. Start each sentence with a time phrase.",
   "sub": "A good answer uses صبح جو, شام جو and a day with تي, and puts the time phrase at the start of each sentence.",
   "use": [
    "صبح",
    "شام",
    "آچر"
   ],
   "model": [
    "صبح جو مان چانهه پيئان ٿي ۽ بس ۾ ڪم تي وڃان ٿي. شام جو مان ڪتاب پڙهان ٿي. آچر تي مان گهر ۾ رهان ٿي.",
    "Each sentence opens with a time phrase (صبح جو, شام جو, آچر تي) and reuses verb forms the course has taught."
   ]
  }
 },
 {
  "level": "A1",
  "title": "پراڻو، پراڻي: describing things",
  "goal": "Describe things with colour, age and size words that agree with the noun.",
  "can": [
   "I can make an -o adjective agree: پراڻو with a masculine noun, پراڻي with a feminine one.",
   "I can use colour words such as اڇو and ڳاڙهي and invariable adjectives such as گرم."
  ],
  "words": [
   [
    "پراڻو",
    "old (masculine)",
    "adj",
    "purāṇo"
   ],
   [
    "پراڻي",
    "old (feminine)",
    "adj",
    "purāṇī"
   ],
   [
    "نئون",
    "new",
    "adj",
    "naõ"
   ],
   [
    "نوان",
    "new (masculine plural)",
    "adj",
    "navān"
   ],
   [
    "اڇو",
    "white",
    "adj",
    "acho"
   ],
   [
    "ڪارو",
    "black",
    "adj",
    "kāro"
   ],
   [
    "ڳاڙهي",
    "red (feminine)",
    "adj",
    "ġāṛhī"
   ],
   [
    "گرم",
    "warm, hot",
    "adj",
    "garm"
   ],
   [
    "ٿڌي",
    "cold (feminine)",
    "adj",
    "ṭhaḍī"
   ],
   [
    "ننڍڙو",
    "little, tiny",
    "adj",
    "nanḍhṛo"
   ],
   [
    "سستو",
    "cheap",
    "adj",
    "sasto"
   ],
   [
    "موسم",
    "weather; climate",
    "n",
    "mausam"
   ]
  ],
  "grammar": {
   "title": "Adjectives that agree: پراڻو, پراڻي, نوان",
   "summary": "Adjectives in -o change with the noun: پراڻي گاڏي (purāṇī gāḍī) means 'an old car'.",
   "body": [
    "Many Sindhi adjectives end in **-o** with a masculine noun and switch to **-ī** with a feminine noun. One attested sentence shows both: 'اسڪائينگ جو تصور گهڻو پراڻو آهي' (the idea of skiing is very old) uses **پراڻو**, and in the same sentence the cave painting 'چٽسالي … پراڻي آهي' uses **پراڻي**.",
    "With a masculine plural noun the adjective changes again. **نئون** (new) appears as 'نئون ويريئينٽ' (the new variant), but with aircraft it is plural: 'نوان جهاز نٿا خريد ڪري سگهجن' (new aircraft cannot be bought) uses **نوان**.",
    "Colour words follow the same pattern: **اڇو دونهون** (white smoke) is masculine, while a car takes the feminine **ڳاڙهي**: 'ڊرائيور کي ڳاڙهي Audi TT کان ٻاهر ڪڍيو' (they freed the driver from the red Audi TT). The cold season is **ٿڌي موسم**: the feminine ending shows that **موسم** is a feminine noun.",
    "Adjectives that do not end in **-o** do not change. **گرم** stays the same in 'وچ اوڀر جي گرم موسم ۾' (in the warm climate of the Middle East) and in 'گرم تندور ۾' (in a hot pit)."
   ],
   "ex": [
    [
     "اسڪائينگ جو تصور گهڻو پراڻو آهي — اسڪائير جي غار تي چٽسالي 5000 BC پراڻي آهي.",
     "iskāiṅg jo tasavur ghaṇo purāṇo āhe; iskāir jī ġār te chiṭsālī 5000 BC purāṇī āhe — The idea of skiing is very old; cave paintings depicting skiers date back as far as 5000 BC!"
    ],
    [
     "ٽيلي ويزن جون رپورٽون ڏيکارين ٿيون تہ ٻوٽي مان اڇو دونهون نڪري پيو.",
     "ṭelīvizan jūn riporṭūn ḍekhārīn thiyūn ta ḇūṭe mān acho dūnhõ nikrī piyo — Television reports show white smoke coming from the plant."
    ],
    [
     "بين الاقوامي پابندين جو مطلب اهو آهي ته نوان جهاز نٿا خريد ڪري سگهجن.",
     "bain-al-aqvāmī pābandiyan jo matlab uho āhe ta navān jahāz nathā kharīd karī saghjan — International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "ٿڌي موسم شايد ئي واحد اهڙو خطرو آهي جنهن کي بنا تياري واري ماڻهن کي منهن ڏيڻو پوندو.",
     "ṭhaḍī mausam shāyad ī vāhid ahṛo khatro āhe janhin khe binā tayārī vāre māṇhuan khe munh ḍiyaṇo pavando — Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "وچ اوڀر جي گرم موسم ۾، گهر ايترو اهم نه هو.",
     "vich oḍhar jī garm mausam mẽ, ghar etro aham na ho — In the warm climate of the Middle East, the house was not so important."
    ],
    [
     "سيل لاطيني لفظ سيلا مان نڪتو آهي، جنهن جو مطلب ننڍڙو ڪمرو آهي.",
     "sel lāṭīnī lafz selā mān nikto āhe, janhin jo matlab nanḍhṛo kamro āhe — Cell comes from the Latin word cella which means small room."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: an old house (گهر is masculine)",
     [
      "پراڻو گهر"
     ]
    ],
    [
     "Say in Sindhi: an old car (گاڏي is feminine)",
     [
      "پراڻي گاڏي"
     ]
    ],
    [
     "Say in Sindhi: new ships (masculine plural)",
     [
      "نوان جهاز"
     ]
    ],
    [
     "Say in Sindhi: white smoke",
     [
      "اڇو دونهون"
     ]
    ],
    [
     "Say in Sindhi: cold weather",
     [
      "ٿڌي موسم"
     ]
    ],
    [
     "Say in Sindhi, using ننڍڙو: a little room",
     [
      "ننڍڙو ڪمرو"
     ]
    ]
   ],
   "mistake": [
    "پراڻو گاڏي",
    "پراڻي گاڏي",
    "گاڏي (car) is feminine, so the -o adjective must change to -ī."
   ]
  },
  "dialogue": {
   "title": "At the market stall",
   "lines": [
    [
     "A",
     "هي ڪتاب ڪيترو آهي؟",
     "hī kitāb ketro āhe? — How much is this book?"
    ],
    [
     "B",
     "هي ڪتاب پراڻو آهي، سستو آهي.",
     "hī kitāb purāṇo āhe, sasto āhe — This book is old; it is cheap."
    ],
    [
     "A",
     "مونکي نئون ڪتاب گهرجي.",
     "mūnkhe naõ kitāb ghurje — I'd like a new book."
    ],
    [
     "B",
     "نئون ڪتاب مهانگو آهي.",
     "naõ kitāb mahāngo āhe — The new book is expensive."
    ],
    [
     "A",
     "۽ هيءَ ڳاڙهي گاڏي؟",
     "ain hīa ġāṛhī gāḍī? — And this red car?"
    ],
    [
     "B",
     "هيءَ گاڏي پراڻي آهي پر سٺي آهي.",
     "hīa gāḍī purāṇī āhe par suṭhī āhe — This car is old but it is good."
    ],
    [
     "A",
     "ٺيڪ، مهرباني.",
     "ṭhīk, mihrbānī — All right, thank you."
    ]
   ],
   "qs": [
    {
     "q": "Why is the first book cheap?",
     "a": [
      "It is old",
      "Because it is old"
     ]
    },
    {
     "q": "What is the red car like?",
     "a": [
      "Old but good",
      "It is old but good"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "کان … تائين: from, until, near and far",
  "goal": "Describe where places are and how far they stretch, using کان, تائين, ويجهو and پري.",
  "can": [
   "I can say 'from … to' with کان وٺي … تائين and 'until' with تائين.",
   "I can say 'far from' with کان پري and 'near' with جي ويجهو."
  ],
  "words": [
   [
    "پري",
    "far",
    "adj",
    "pare"
   ],
   [
    "ويجهو",
    "near",
    "adj",
    "vejho"
   ],
   [
    "تائين",
    "until; as far as",
    "postp",
    "tāīn"
   ],
   [
    "کان وٺي",
    "starting from",
    "phrase",
    "khān vaṭhī"
   ],
   [
    "ٻيٽ",
    "island",
    "n",
    "ḇeṭ"
   ],
   [
    "سمنڊ",
    "sea",
    "n",
    "samunḍ"
   ],
   [
    "آسمان",
    "sky",
    "n",
    "āsmān"
   ],
   [
    "اتر",
    "north",
    "n",
    "utar"
   ],
   [
    "ڏکڻ",
    "south",
    "n",
    "ḍakhaṇ"
   ],
   [
    "اوڀر",
    "east",
    "n",
    "oḍhar"
   ],
   [
    "رستو",
    "road; way",
    "n",
    "rasto"
   ],
   [
    "هنڌ",
    "place, seat",
    "n",
    "hanḍh"
   ]
  ],
  "grammar": {
   "title": "From, until, near and far: کان, تائين, ويجهو, پري",
   "summary": "کان … تائين marks a span: سمنڊ کان وٺي آسمان تائين (samunḍ khān vaṭhī āsmān tāīn) means 'from the sea up to the sky'.",
   "body": [
    "You met **کان** as 'than'. Its basic meaning is **from**: 'ڪيسپيئن سمنڊ کان روس جي رستي اچڻ بہ ممڪن آهي' (coming from the Caspian Sea through Russia is possible). With compass words it tells you on which side something lies: 'اولهہ کان ايجيئن سمنڊ، اتر کان ڪارو سمنڊ' (the Aegean Sea to the west, the Black Sea to the north).",
    "**تائين** means 'until' or 'as far as' and comes after the time or place: '1958 تائين رهيو' (he stayed until 1958). Put the two together to mark a whole span: **کان وٺي … تائين**, as in 'سمنڊ کان وٺي آسمان تائين جو پيچرو' (the trail from the sea up to the sky).",
    "For distance, **… کان پري** means 'far from' or 'off': 'آفريقا جي اوڀر سامونڊي ڪناري کان پري آهن' (they lie off the east coast of Africa). **… جي ويجهو** means 'near': 'فالس جي ويجهو مڙندڙ رستي تي' (on the winding trail near the Falls). Note the different partners: **پري** takes **کان**, while **ويجهو** takes **جي**."
   ],
   "ex": [
    [
     "هو 1945 ۾ انهن سان شامل ٿيو ۽ 1958 تائين رهيو.",
     "hū 1945 mẽ unhan sān shāmil thiyo ain 1958 tāīn rahyo — He joined them in 1945 and stayed until 1958."
    ],
    [
     "انهن ماڻهن لاءِ جيڪي ٻاهرين سرگرمين مان لطف اندوز ٿيندا آهن، سمنڊ کان وٺي آسمان تائين جو پيچرو لازمي آهي.",
     "unhan māṇhuan laī jeke ḇāharīn sargarmiyan mān lutf andoz thīndā āhin, samunḍ khān vaṭhī āsmān tāīn jo pecharo lāzmī āhe — For those who enjoy outdoor activities, a trek up the Sea to Sky corridor is essential."
    ],
    [
     "ترڪي ٽن طرفن کان سمنڊ سان گهيريل آهي: اولهہ کان ايجيئن سمنڊ، اتر کان ڪارو سمنڊ ۽ ڏکڻ کان ميڊيٽرينين سمنڊ.",
     "Turkī ṭin tarfan khān samunḍ sān gheryal āhe: olah khān Ijīan samunḍ, utar khān kāro samunḍ ain ḍakhaṇ khān Meḍiṭerīnīan samunḍ — Turkey is encircled by seas on three sides: the Aegean Sea to the west, the Black Sea to the north and the Mediterranean Sea to the south."
    ],
    [
     "اوڀر آفريقي ٻيٽ انڊين سمنڊ ۾ آفريقا جي اوڀر سامونڊي ڪناري کان پري آهن.",
     "oḍhar Āfrīqī ḇeṭ Inḍian samunḍ mẽ Āfrīqā jī oḍhar sāmūnḍī kināre khān pare āhin — The East African Islands are in the Indian Ocean off the eastern coast of Africa."
    ],
    [
     "جيڪڏهن توهان پل کي پار ڪريو يا فالس جي ويجهو مڙندڙ رستي تي هلو ٿا ته توهانجي پسڻ جي گارنٽي آهي.",
     "jekaḍahin tavhān pul khe pār karyo yā Fāls jī vejho muṛandaṛ raste te halo thā ta tavhānjī pusaṇ jī gārnṭī āhe — You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "اونيگا ڍنڍ بہ وولگا سان جڙي ٿي، تنهنڪري ڪيسپيئن سمنڊ کان روس جي رستي اچڻ بہ ممڪن آهي.",
     "Onegā ḍhanḍh bi Volgā sān juṛe thī, tanhinkarī Kaspīan samunḍ khān Rūs jī raste achaṇ bi mumkin āhe — Lake Onega is also connected to Volga, so coming from the Caspian Sea through Russia is still possible."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi, using کان وٺي … تائين: from the sea up to the sky",
     [
      "سمنڊ کان وٺي آسمان تائين"
     ]
    ],
    [
     "Say in Sindhi: far from the city",
     [
      "شهر کان پري"
     ]
    ],
    [
     "Say in Sindhi: near the sea",
     [
      "سمنڊ جي ويجهو"
     ]
    ],
    [
     "Say in Sindhi: until 1958",
     [
      "1958 تائين"
     ]
    ],
    [
     "Say in Sindhi, using کان: to the north (on the north side)",
     [
      "اتر کان"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where do you live?",
   "lines": [
    [
     "A",
     "توهان جو گهر ڪٿي آهي؟",
     "tavhān jo ghar kithe āhe? — Where is your house?"
    ],
    [
     "B",
     "منهنجو گهر ڪراچي ۾ آهي، سمنڊ جي ويجهو.",
     "muhinjo ghar Karāchī mẽ āhe, samunḍ jī vejho — My house is in Karachi, near the sea."
    ],
    [
     "A",
     "ڪم توهان جي گهر کان پري آهي؟",
     "kam tavhān jī ghar khān pare āhe? — Is your work far from your house?"
    ],
    [
     "B",
     "نه، ويجهو آهي. سڀاڻي مان حيدرآباد ويندس.",
     "na, vejho āhe. subhāṇī mān Haidarābād vendus — No, it's near. Tomorrow I'll go to Hyderabad."
    ],
    [
     "A",
     "حيدرآباد ڪراچي کان پري آهي؟",
     "Haidarābād Karāchī khān pare āhe? — Is Hyderabad far from Karachi?"
    ],
    [
     "B",
     "ها، پر رستو سٺو آهي.",
     "hā, par rasto suṭho āhe — Yes, but the road is good."
    ]
   ],
   "qs": [
    {
     "q": "Where is B's house?",
     "a": [
      "In Karachi, near the sea",
      "near the sea in Karachi"
     ]
    },
    {
     "q": "What does B say about the road to Hyderabad?",
     "a": [
      "It is good",
      "The road is good"
     ]
    }
   ]
  },
  "text": {
   "title": "Apia",
   "kind": "Article",
   "paras": [
    [
     "اپيا ساموا جي گادي جو هنڌ آهي. اهو ٽائون اپولوُ جي ٻيٽ تي آهي ۽ ان جي آبادي صرف 40 هزار کان گهٽ آهي.",
     "Apiā Sāmoā jī gādī jo hanḍh āhe. uho ṭāun Apolū jī ḇeṭ te āhe ain un jī ābādī sirf 40 hazār khān ghaṭ āhe — Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "بندرگاه 1889 ۾ هڪ بدنام نيول رنڊڪ جي هنڌ هئي جڏهن جرمني، US، ۽ برطانيا کان آيل بحري جهازن بندرگاه ڇڏڻ کان انڪار ڪيو.",
     "bandargāh 1889 mẽ hik badnām nevel ranḍak jī hanḍh huī jaḍahin Jarmanī, US, ain Bartāniyā khān āyal bahrī jahāzan bandargāh chhaḍaṇ khān inkār kayo — The harbour was the site of an infamous naval standoff in 1889, when ships from Germany, the US and Britain refused to leave the harbour."
    ],
    [
     "سڀئي جهاز ٻُڏي ويا هئا، سواءِ هڪ برطانوي ڪروزر. تقريباً 200 آمريڪي ۽ جرمن زندگيون وڃائجي چڪيون هيون.",
     "sabhī jahāz ḇuḍī vayā hua, savāi hik Bartānvī krūzar. taqrīban 200 Amrīkī ain Jarman zindagiyūn vañāijī chukiyūn hyūn — All the ships were sunk, except for one British cruiser. Nearly 200 American and German lives were lost."
    ]
   ],
   "qs": [
    {
     "q": "Apia is the capital of which country?",
     "a": [
      "Samoa"
     ]
    },
    {
     "q": "How many people live in Apia?",
     "a": [
      "Just under 40,000",
      "under 40,000",
      "fewer than 40,000"
     ]
    },
    {
     "q": "Which ship was not sunk?",
     "a": [
      "One British cruiser",
      "a British cruiser"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe where you live: which town, what it is near, what it is far from, and how the road to another town is. Use کان, تائين, ويجهو and پري.",
   "sub": "A good answer places the home with ۾ and جي ويجهو, compares distance with کان پري, and adds one detail about the road.",
   "use": [
    "ويجهو",
    "پري",
    "رستو"
   ],
   "model": [
    "منهنجو گهر ڪراچي ۾ آهي، سمنڊ جي ويجهو. ڪم منهنجي گهر کان پري ناهي. سڀاڻي مان حيدرآباد ويندس. حيدرآباد ڪراچي کان پري آهي، پر رستو سٺو آهي.",
    "The model pairs ويجهو with جي and پري with کان, and links the trip to the future form ويندس."
   ]
  }
 },
 {
  "level": "B1",
  "title": "چيو ته: reporting what people said",
  "goal": "Report statements, suggestions and confirmations with چيو ته, ٻڌايو and صلاح ڏني ته.",
  "can": [
   "I can report a statement with چيو ته and keep the speaker in the agent form (هن چيو).",
   "I can use other reporting verbs: ٻڌايو, صلاح ڏني ته, تصديق ڪئي ته."
  ],
  "words": [
   [
    "چيو",
    "said",
    "v",
    "chayo"
   ],
   [
    "ٻڌايو",
    "told, stated",
    "v",
    "ḇudhāyo"
   ],
   [
    "صلاح ڏني",
    "suggested, advised",
    "phrase",
    "salāh ḍinī"
   ],
   [
    "تصديق ڪئي",
    "confirmed",
    "phrase",
    "tasdīq kaī"
   ],
   [
    "بيان",
    "statement",
    "n",
    "bayān"
   ],
   [
    "انٽرويو",
    "interview",
    "n",
    "inṭarvyū"
   ],
   [
    "اخبار",
    "newspaper",
    "n",
    "akhbār"
   ],
   [
    "ماءُ",
    "mother",
    "n",
    "māu"
   ],
   [
    "پوليس",
    "police",
    "n",
    "pulīs"
   ],
   [
    "جاچ",
    "investigation",
    "n",
    "jāch"
   ]
  ],
  "grammar": {
   "title": "Reporting speech: چيو ته, ٻڌايو, صلاح ڏني ته",
   "summary": "Report a statement with the past of a saying verb and ته: پوليس چيو ته (pulīs chayo ta) means 'the police said that'.",
   "body": [
    "To report what someone said, use the past of the saying verb, then **ته** (that), then the content: 'پوليس چيو تہ مليل لاش هتي اٽڪل هڪ ڏينهن کان موجود آهي' (police said that the body had been there for about a day). The corpus spells the word both **ته** and **تہ**; they are the same word.",
    "Saying verbs are transitive, so in the past the speaker stands in the agent form with no postposition: **هن چيو** (he said; هن is the oblique of هو), **ماءُ ٻڌايو** (the mother stated). A direct quotation can come first: '\"اسان سڀ صدمي ۾ هئاسين،\" ماءُ ٻڌايو'.",
    "The reported clause usually keeps the tense of the original words rather than shifting it back: 'US نيوي بہ چيو تہ اهي واقعي جي جاچ ڪري رهيا آهن' is literally 'the US Navy also said that they are investigating the incident'.",
    "Other reporting verbs work the same way: **صلاح ڏني ته** (suggested that), as in 'پٽ مين صلاح ڏني تہ ايندڙ هفتي تائين حالتون بهتر نہ ٿينديون', and **تصديق ڪئي ته** (confirmed that). With these verbs too the speaker is in the agent form."
   ],
   "ex": [
    [
     "پوليس چيو تہ مليل لاش هتي اٽڪل هڪ ڏينهن کان موجود آهي.",
     "pulīs chayo ta milyal lāsh hite aṭkal hik ḍīnhã khān maujūd āhe — Police said that the body appeared to have been there for about a day."
    ],
    [
     "US نيوي بہ چيو تہ اهي واقعي جي جاچ ڪري رهيا آهن.",
     "US nevī bi chayo ta uhe vāqae jī jāch karī rahyā āhin — The US Navy also said they were investigating the incident."
    ],
    [
     "\"اسان سڀ صدمي ۾ هئاسين،\" ماءُ ٻڌايو.",
     "asān sabh sadme mẽ huāsīn, māu ḇudhāyo — \"We were all simply in shock,\" the mother stated."
    ],
    [
     "پٽ مين صلاح ڏني تہ ايندڙ هفتي تائين حالتون بهتر نہ ٿينديون.",
     "Piṭman salāh ḍinī ta indaṛ hafte tāīn hālatūn bihtar na thīndiyūn — Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "هن چيو ته، هن هڪ وائي فائي ڊور بيل ٺاهي.",
     "hun chayo ta, hun hik vāī fāī ḍor bel ṭhāhī — He built a WiFi door bell, he said."
    ],
    [
     "هيملٽن تصديق ڪئي ته هاورڊ يونيورسٽي اسپتال مريض کي مستحڪم حالت ۾ داخل ڪيو.",
     "Haimilṭan tasdīq kaī ta Hāvarḍ Yūnīvarsiṭī ispatāl marīz khe mustahkam hālat mẽ dākhil kayo — Hamilton confirmed Howard University Hospital admitted the patient in stable condition."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: he said (past, agent form)",
     [
      "هن چيو"
     ]
    ],
    [
     "Say in Sindhi: the police said that",
     [
      "پوليس چيو ته",
      "پوليس چيو تہ"
     ]
    ],
    [
     "Say in Sindhi: the mother stated",
     [
      "ماءُ ٻڌايو"
     ]
    ],
    [
     "Say in Sindhi: suggested that",
     [
      "صلاح ڏني ته",
      "صلاح ڏني تہ"
     ]
    ],
    [
     "Say in Sindhi: confirmed that",
     [
      "تصديق ڪئي ته",
      "تصديق ڪئي تہ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Passing on the news",
   "lines": [
    [
     "A",
     "علي ڇا چيو؟",
     "Alī chā chayo? — What did Ali say?"
    ],
    [
     "B",
     "هن چيو ته سڀاڻي هو حيدرآباد ويندو.",
     "hun chayo ta subhāṇī hū Haidarābād vendo — He said that he will go to Hyderabad tomorrow."
    ],
    [
     "A",
     "۽ سارا ڇا ٻڌايو؟",
     "ain Sārā chā ḇudhāyo? — And what did Sara say?"
    ],
    [
     "B",
     "هن ٻڌايو ته هوءَ بيمار آهي.",
     "hun ḇudhāyo ta hūa bīmār āhe — She said that she is ill."
    ],
    [
     "A",
     "ڊاڪٽر ڇا چيو؟",
     "ḍākṭar chā chayo? — What did the doctor say?"
    ],
    [
     "B",
     "ڊاڪٽر چيو ته هن کي گهر ۾ رهڻو آهي.",
     "ḍākṭar chayo ta hun khe ghar mẽ rahaṇo āhe — The doctor said that she has to stay at home."
    ]
   ],
   "qs": [
    {
     "q": "What did Ali say?",
     "a": [
      "He will go to Hyderabad tomorrow",
      "that he is going to Hyderabad tomorrow"
     ]
    },
    {
     "q": "What did the doctor say about Sara?",
     "a": [
      "She has to stay at home",
      "that she must stay home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ان کانپوءِ: telling events in order",
  "goal": "Narrate a sequence of past events with پهريان, پوءِ, ان کانپوءِ and verb + کان پوءِ.",
  "can": [
   "I can link steps with پهريان, پوءِ and ان کانپوءِ.",
   "I can say 'after doing' with a verb in -ڻ + کان پوءِ, and close a story with آخر ۾ or پورو ڪرڻ لاءِ."
  ],
  "words": [
   [
    "شروعات",
    "beginning",
    "n",
    "shurūāt"
   ],
   [
    "ان کانپوءِ",
    "after that",
    "phrase",
    "un khānpoi"
   ],
   [
    "کان پوءِ",
    "after",
    "postp",
    "khān poi"
   ],
   [
    "پهريان",
    "first, earlier",
    "adv",
    "pahriyān"
   ],
   [
    "ترت",
    "immediately",
    "adv",
    "turt"
   ],
   [
    "ڪجهه دير بعد",
    "a little later",
    "phrase",
    "kujh der baad"
   ],
   [
    "پورو ڪرڻ",
    "to finish, complete",
    "v",
    "pūro karaṇ"
   ],
   [
    "آخر ۾",
    "in the end",
    "phrase",
    "ākhir mẽ"
   ],
   [
    "شو",
    "show",
    "n",
    "sho"
   ],
   [
    "حادثو",
    "accident",
    "n",
    "hādiso"
   ],
   [
    "فتح",
    "victory, conquest",
    "n",
    "fatah"
   ]
  ],
  "grammar": {
   "title": "Narrating in order: پهريان, پوءِ, ان کانپوءِ",
   "summary": "Start the next step of a story with ان کانپوءِ (un khānpoi), 'after that'.",
   "body": [
    "To tell events in order, open each step with a sequence word. **پهريان** (first) begins, **پوءِ** (then) and **ان کانپوءِ** (after that) move the story on: 'ان کانپوءِ مروچي ڊور شروعاتي فائنل ۾ ڪيبولچر کي هارايو' (after that, Maroochydore defeated Caboolture in the Preliminary Final).",
    "**کان پوءِ** (also written as one word, **کانپوءِ**) after a noun means 'after': 'ڊينلا جي فتح کان پوءِ' (after the reconquest of the Danelaw). After a verb in **-ڻ** it means 'after doing': 'حادثو پيش اچڻ کان پوءِ' (after the accident occurred). Add **ترت** for 'immediately after': 'دشمني شروع ٿيڻ کانپوءِ ترت' (soon after hostilities began).",
    "To show a short gap, use **ڪجهه دير بعد** (a little later): '…اسپتال منتقل ڪيو ويو پر ڪجهه دير بعد فوت ٿي ويو' (he was taken to hospital but died shortly afterwards). To close a sequence, use **آخر ۾** (in the end) or **پورو ڪرڻ لاءِ** (to finish), which ends the reading text below."
   ],
   "ex": [
    [
     "ان کانپوءِ مروچي ڊور شروعاتي فائنل ۾ ڪيبولچر کي هارايو.",
     "un khānpoi Marūchiḍor shurūātī fāinal mẽ Kaibolchar khe hārāyo — Maroochydore then defeated Caboolture in the Preliminary Final."
    ],
    [
     "حادثو پيش اچڻ کان پوءِ، گبسن کي اسپتال منتقل ڪيو ويو پر ڪجهه دير بعد فوت ٿي ويو.",
     "hādiso pesh achaṇ khān poi, Gibsan khe ispatāl muntaqil kayo vayo par kujh der baad faut thī vayo — After the accident occurred, Gibson was transported to a hospital but died shortly afterwards."
    ],
    [
     "دشمني شروع ٿيڻ کانپوءِ ترت، برطانيا جرمني جي بحري ناڪا بندي شروع ڪئي.",
     "dushmanī shurū thiyaṇ khānpoi turt, Bartāniyā Jarmanī jī bahrī nākā bandī shurū kaī — Soon after the outbreak of hostilities, Britain initiated a naval blockade of Germany."
    ],
    [
     "ڊينلا جي فتح کان پوءِ انگلينڊ جي تجربي ۾ هڪ ڊگهو پُر امن عرصو گذريو.",
     "Ḍenlā jī fatah khān poi Inglainḍ jī tajurbe mẽ hik ḍigho pur-aman arso guzryo — England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "سامونڊي نَقشي سازي کان پوءِ، هڪ ROV استعمال ڪندي تباهه ٿيل جهاز مليو هو.",
     "sāmūnḍī naqshe sāzī khān poi, hik ROV istemāl kandī tabāh thiyal jahāz milyo ho — Following seabed mapping the wreck was found using an ROV."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: after that",
     [
      "ان کانپوءِ",
      "ان کان پوءِ"
     ]
    ],
    [
     "Say in Sindhi: after the accident occurred",
     [
      "حادثو پيش اچڻ کان پوءِ",
      "حادثو پيش اچڻ کانپوءِ"
     ]
    ],
    [
     "Say in Sindhi: a little later",
     [
      "ڪجهه دير بعد"
     ]
    ],
    [
     "Say in Sindhi: to finish (closing a programme)",
     [
      "پورو ڪرڻ لاءِ"
     ]
    ],
    [
     "Say in Sindhi: soon after hostilities began",
     [
      "دشمني شروع ٿيڻ کانپوءِ ترت"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did you do yesterday?",
   "lines": [
    [
     "A",
     "ڪالهه توهان ڇا ڪيو؟",
     "kālh tavhān chā kayo? — What did you do yesterday?"
    ],
    [
     "B",
     "پهريان مان دوست سان بازار ويس.",
     "pahriyān mān dost sān bāzār vayus — First I went to the market with a friend."
    ],
    [
     "A",
     "۽ ان کانپوءِ؟",
     "ain un khānpoi? — And after that?"
    ],
    [
     "B",
     "ان کانپوءِ اسان چانهه پيتي.",
     "un khānpoi asān chānhi pītī — After that we had tea."
    ],
    [
     "A",
     "پوءِ؟",
     "poi? — Then?"
    ],
    [
     "B",
     "پوءِ مان گهر ويس ۽ مون ڪتاب پڙهيو.",
     "poi mān ghar vayus ain mūn kitāb paṛhyo — Then I went home and read a book."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first?",
     "a": [
      "Went to the market with a friend",
      "went to the bazaar with a friend"
     ]
    },
    {
     "q": "What did B do at the end of the day?",
     "a": [
      "Went home and read a book",
      "read a book at home"
     ]
    }
   ]
  },
  "text": {
   "title": "Opening night in Istanbul",
   "kind": "Article",
   "paras": [
    [
     "تقریب جي شروعات جڳ مشهور سرڪ دو سوليل گروپ جي خاص شو سان ٿي.",
     "taqrīb jī shurūāt jaġ mashhūr Sark du Soleil grūp jī khās sho sān thī — The celebrations started with a special show by the world-renowned group Cirque du Soleil."
    ],
    [
     "ان کانپوءِ استنبول اسٽيٽ سمفني آرڪيسٽرا، هڪ جنيسري بينڊ، ۽ ڳائڻا فتح ايرڪوڪ ۽ مسلم گُرسيس آيا.",
     "un khānpoi Istanbūl Isṭeṭ Simfanī Ārkesṭrā, hik Janīsarī bainḍ, ain ġāiṇā Fatah Erkok ain Muslim Gursīs āyā — It was followed by the Istanbul State Symphony Orchestra, a Janissary band, and the singers Fatih Erkoç and Müslüm Gürses."
    ],
    [
     "پورو ڪرڻ لاءِ، ترڪي جي رقص گروه فائر آف اناطوليہ \"ٽرائي\" شو پيش ڪيو.",
     "pūro karaṇ laī, Turkī jī raqs groh Fāyar āf Anāṭoliyā \"Ṭrāī\" sho pesh kayo — To finish, Turkish dance group Fire of Anatolia performed the show \"Troy\"."
    ]
   ],
   "qs": [
    {
     "q": "How did the celebrations start?",
     "a": [
      "With a special show by Cirque du Soleil",
      "a show by Cirque du Soleil"
     ]
    },
    {
     "q": "Who performed at the end?",
     "a": [
      "Fire of Anatolia",
      "the Turkish dance group Fire of Anatolia"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ڪري ڇڏيو آهي: results so far",
  "goal": "Report completed actions whose results still matter, with ڪري ڇڏيو آهي, وڌي چڪي آهي and بند ٿي ويو آهي.",
  "can": [
   "I can report a finished action with a helper verb (ڇڏڻ, چڪڻ, وڃڻ) plus آهي.",
   "I can make the helper agree with its noun: ڇڏيا, چڪي, ويون."
  ],
  "words": [
   [
    "منسوخ ڪرڻ",
    "to cancel",
    "v",
    "mansūkh karaṇ"
   ],
   [
    "ڇڏڻ",
    "to leave; (after a verb) to get something done",
    "v",
    "chhaḍaṇ"
   ],
   [
    "چڪو",
    "already done (helper)",
    "v",
    "chuko"
   ],
   [
    "هينئر تائين",
    "so far",
    "phrase",
    "hīnar tāīn"
   ],
   [
    "ان کان وٺي",
    "since then",
    "phrase",
    "un khān vaṭhī"
   ],
   [
    "بند",
    "closed",
    "adj",
    "band"
   ],
   [
    "دورو",
    "tour, visit",
    "n",
    "doro"
   ],
   [
    "نقصان",
    "damage, harm",
    "n",
    "nuqsān"
   ],
   [
    "ڀيرا",
    "times (multiplied)",
    "n",
    "bherā"
   ],
   [
    "هوائي اڏو",
    "airport",
    "n",
    "havāī aḍo"
   ]
  ],
  "grammar": {
   "title": "Results so far: ڪري ڇڏيو آهي, وڌي چڪي آهي, بند ٿي ويو آهي",
   "summary": "A helper verb plus آهي marks a finished action with a present result: انهن دورو منسوخ ڪري ڇڏيو آهي (unhan doro mansūkh karī chhaḍyo āhe) means 'they have cancelled the tour'.",
   "body": [
    "To report a finished action whose result still matters, Sindhi puts the main verb in its stem form (**ڪري**, **وڌي**, **ٿي**) and adds a helper verb with **آهي/آهن**. With **ڇڏڻ** the action is done and dealt with: 'ايروسمٿ… ڪنسرٽس منسوخ ڪري ڇڏيا آهن' (Aerosmith have cancelled their remaining concerts).",
    "The helper agrees with the noun it refers to: **ڇڏيا** with the plural concerts above, but **ڇڏيو** with **دورو** (tour): 'انهن دورو منسوخ ڪري ڇڏيو آهي' (they have cancelled the tour).",
    "**چڪڻ** stresses 'already': 'چين جي معاشي سائيز 90 ڀيرا وڌي چڪي آهي' (China's economic size has grown 90 times), with **چڪي** because **سائيز** is feminine. With **هئا** instead of **آهن** the same pattern looks back from the past: '…چار نوان پاڻي وارا جهاز ٺاهي چڪا هئا' (they had built four new ships).",
    "A change of state uses **ٿي وڃڻ**: 'نوتو هوائي اڏو بند ٿي ويو آهي' (Noto Airport has closed), 'ريلوي سهولتون بند ٿي ويون آهن' (railway services have stopped): **ويو** is masculine, **ويون** feminine plural. **هينئر تائين** (so far) and **ان کان وٺي** (since then) frame the period."
   ],
   "ex": [
    [
     "ايروسمٿ پنهنجي دوري تي باقي بچيل ڪنسرٽس منسوخ ڪري ڇڏيا آهن.",
     "Erosmith panhinje dore te bāqī bachyal kansarṭs mansūkh karī chhaḍyā āhin — Aerosmith have cancelled their remaining concerts on their tour."
    ],
    [
     "5 آگسٽ تي اهم ڳائڻو اسٽيون ٽيلر پرفارم ڪندي اسٽيج تي ڪري پيو ۽ زخمي ٿي پيو ان کانپوءِ انهن دورو منسوخ ڪري ڇڏيو آهي.",
     "5 Āgasṭ te aham ġāiṇo Isṭīvan Ṭelar parfārm kandī isṭej te karī piyo ain zakhmī thī piyo un khānpoi unhan doro mansūkh karī chhaḍyo āhe — They have cancelled the tour after lead singer Steven Tyler was injured after he fell off stage while performing on August 5."
    ],
    [
     "ان کان وٺي، چين جي معاشي سائيز 90 ڀيرا وڌي چڪي آهي.",
     "un khān vaṭhī, Chīn jī maāshī sāīz 90 bherā vadhī chukī āhe — Since then, China's economic size has grown by 90 times."
    ],
    [
     "ڪيترن ئي بندين کي آزاد ڪرايو ويو آهي ۽ هينئر تائين گهٽ ۾ گهٽ ڇهہ ڄڻن جي مرڻ جي تصديق ٿي ويئي آهي.",
     "ketran ī bandiyan khe āzād karāyo vayo āhe ain hīnar tāīn ghaṭ mẽ ghaṭ chha jaṇan jī maraṇ jī tasdīq thī vaī āhe — Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "ڪجهہ رستن کي نقصان پهتو آهي، متاثر ٿيل علائقن ۾ ڪجهہ ريلوي سهولتون بند ٿي ويون آهن ۽ عيشڪاوا ضلعي ۾ نوتو هوائي اڏو بند ٿي ويو آهي.",
     "kujh rastan khe nuqsān pahuto āhe, mutāsir thiyal ilāiqan mẽ kujh relve sahūlatūn band thī viyūn āhin ain Ishkāvā zile mẽ Noto havāī aḍo band thī vayo āhe — Some roads have been damaged, railway service interrupted in the affected areas, and the Noto Airport in Ishikawa prefecture remains closed."
    ],
    [
     "ان وٽ هڪ ڪمزور آرمي ۽ هڪ ڪمزور نيوي هئي، جيتوڻيڪ اهي جنگ جي شروعات کان پهريان چار نوان پاڻي وارا جهاز ٺاهي چڪا هئا.",
     "un vaṭ hik kamzor ārmī ain hik kamzor nevī huī, jetoṇik uhe jang jī shurūāt khān pahriyān chār navān pāṇī vārā jahāz ṭhāhī chukā hua — It had a weaker army and a weaker navy, although they had just built four new ships right before the beginning of the war."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: they have cancelled the tour",
     [
      "انهن دورو منسوخ ڪري ڇڏيو آهي"
     ]
    ],
    [
     "Say in Sindhi: the airport has closed (هوائي اڏو)",
     [
      "هوائي اڏو بند ٿي ويو آهي"
     ]
    ],
    [
     "Say in Sindhi: so far",
     [
      "هينئر تائين"
     ]
    ],
    [
     "Say in Sindhi: since then",
     [
      "ان کان وٺي"
     ]
    ],
    [
     "Say in Sindhi, of a feminine noun: has grown 90 times",
     [
      "90 ڀيرا وڌي چڪي آهي"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Done already",
   "lines": [
    [
     "A",
     "توهان ڪتاب پڙهي ڇڏيو آهي؟",
     "tavhān kitāb paṛhī chhaḍyo āhe? — Have you finished reading the book?"
    ],
    [
     "B",
     "ها، مان ڪتاب پڙهي چڪو آهيان.",
     "hā, mān kitāb paṛhī chuko āhiyān — Yes, I have already read the book."
    ],
    [
     "A",
     "علي ڪٿي آهي؟",
     "Alī kithe āhe? — Where is Ali?"
    ],
    [
     "B",
     "هو حيدرآباد هليو ويو آهي.",
     "hū Haidarābād halyo vayo āhe — He has gone off to Hyderabad."
    ],
    [
     "A",
     "۽ اسڪول؟",
     "ain iskūl? — And the school?"
    ],
    [
     "B",
     "اسڪول اڄ بند ٿي ويو آهي.",
     "iskūl aj band thī vayo āhe — The school has closed today."
    ]
   ],
   "qs": [
    {
     "q": "Has B read the book?",
     "a": [
      "Yes, already",
      "Yes"
     ]
    },
    {
     "q": "Where has Ali gone?",
     "a": [
      "To Hyderabad",
      "Hyderabad"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "اڪثر، ڪڏهن ڪڏهن: habits and frequency",
  "goal": "Describe present and past habits and say how often things happen.",
  "can": [
   "I can describe a habit with the participle in -ندو plus آهي (اٿندو آهيان, ويندي آهي).",
   "I can say how often with اڪثر, ڪڏهن ڪڏهن, هميشه, and describe past habits with ويندو هو."
  ],
  "words": [
   [
    "اڪثر",
    "often",
    "adv",
    "aksar"
   ],
   [
    "ڪڏهن ڪڏهن",
    "sometimes",
    "adv",
    "kaḍahin kaḍahin"
   ],
   [
    "هميشه",
    "always",
    "adv",
    "hamesha"
   ],
   [
    "گهڻو ڪري",
    "mostly, usually",
    "adv",
    "ghaṇo karī"
   ],
   [
    "عام طور تي",
    "generally",
    "adv",
    "ām taur te"
   ],
   [
    "روايتي طور تي",
    "traditionally",
    "adv",
    "rivāyatī taur te"
   ],
   [
    "سوير",
    "early",
    "adv",
    "savēr"
   ],
   [
    "دير",
    "lateness, delay",
    "n",
    "der"
   ],
   [
    "اٿڻ",
    "to get up",
    "v",
    "uthaṇ"
   ],
   [
    "مڇي",
    "fish",
    "n",
    "machhī"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency: ڪندو آهي, اڪثر, ڪڏهن ڪڏهن",
   "summary": "A regular habit uses the -ندو participle with آهي: مان سوير اٿندو آهيان (mān savēr uthando āhiyān) means 'I get up early'.",
   "body": [
    "For something that happens regularly, Sindhi uses the participle in **-ندو** followed by **آهي**: 'مان سوير اٿندو آهيان ته جيئن دير نه ٿئي' (I get up early so that I'm not late). The participle agrees with its subject: **ويندي** for the feminine **مڇي** in 'مڇي اڪثر مري ويندي آهي' (fish often die), **ويندا** for a masculine plural in 'سمجهيا ويندا آهن'.",
    "Frequency words come before the verb: **اڪثر** (often) in the fish sentence; **ڪڏهن ڪڏهن** (sometimes) in 'جزائر ڪڏهن ڪڏهن… سمجهيا ويندا آهن' (the islands are sometimes thought of…); **هميشه** (always) with a negative in 'هميشه سٺيون جڳهيون نه هونديون آهن' (are not always good places).",
    "For habits in the past, replace **آهي** with **هو** (plural **هئا**): 'گدي جو وارث… سڌو فوج ۾ ويندو هو' (the heir would go straight into the army) and 'ماڻهو ديوتائن جي لاءِ ڀيٽ کڻي ايندا هئا' (people would bring offerings to the gods). **روايتي طور تي** (traditionally) often goes with this past habit."
   ],
   "ex": [
    [
     "مان سوير اٿندو آهيان ته جيئن دير نه ٿئي.",
     "mān savēr uthando āhiyān ta jīyan der na thie — I get up early so that I'm not late."
    ],
    [
     "پاڻي ۾ ٽاڪسن جو وڌيڪ مقدار وڌيڪ ٿيڻ سبب مڇي اڪثر مري ويندي آهي.",
     "pāṇī mẽ ṭāksin jo vadhīk miqdār vadhīk thiyaṇ sabab machhī aksar marī vendī āhe — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "هوائي جي ٽائم زون سان منسوب هوندي، جزائر ڪڏهن ڪڏهن \"هوائي ڊائون انڊر\" جي نالي سان سمجهيا ويندا آهن.",
     "Havāī jī ṭāim zon sān mansūb hūndī, jazāir kaḍahin kaḍahin \"Havāī ḍāun anḍar\" jī nāle sān samjhiyā vendā āhin — With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "خبردار: هتي ننڍن-شهرن جون بارن ۾ ٻاهر جي سياحت وارن جي گهمڻ لاءِ هميشه سٺيون جڳهيون نه هونديون آهن.",
     "khabardār: hite nanḍhan-shahran jūn bāran mẽ ḇāhar jī siyāhat vāran jī ghumaṇ laī hamesha suṭhiyūn jaghiyūn na hūndiyūn āhin — Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "روايتي طور تي، گدي جو وارث اسڪول پورو ڪرڻ کانپوءِ سڌو فوج ۾ ويندو هو.",
     "rivāyatī taur te, gadī jo vāris iskūl pūro karaṇ khānpoi sidho fauj mẽ vendo ho — Traditionally, the heir to the throne would go straight into the military after finishing school."
    ],
    [
     "ماڻهو ديوتائن جي لاءِ ڀيٽ کڻي ايندا هئا ۽ پوجاري تقريبن ۽ رسمن جي ذريعي ديوتائن جي گهرجون پوريون ڪرڻ جي ڪوشش ڪندا هئا.",
     "māṇhū devtāun jī laī bheṭ khaṇī endā hua ain pujārī taqrīban ain rasman jī zarīe devtāun jī gharjūn pūriyūn karaṇ jī koshish kandā hua — People would bring sacrifices to the gods and the priests would try to attend to the needs of the gods through ceremonies and festivals."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: often",
     [
      "اڪثر"
     ]
    ],
    [
     "Say in Sindhi: sometimes",
     [
      "ڪڏهن ڪڏهن"
     ]
    ],
    [
     "Say in Sindhi: always",
     [
      "هميشه"
     ]
    ],
    [
     "Say in Sindhi (male speaker): I get up early.",
     [
      "مان سوير اٿندو آهيان"
     ]
    ],
    [
     "Say in Sindhi: he used to go (past habit)",
     [
      "ويندو هو"
     ]
    ],
    [
     "Say in Sindhi: traditionally",
     [
      "روايتي طور تي"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A normal week",
   "lines": [
    [
     "A",
     "توهان صبح جو ڇا ڪندا آهيو؟",
     "tavhān subah jo chā kandā āhiyo? — What do you usually do in the morning?"
    ],
    [
     "B",
     "مان سوير اٿندو آهيان ته جيئن دير نه ٿئي.",
     "mān savēr uthando āhiyān ta jīyan der na thie — I get up early so that I'm not late."
    ],
    [
     "A",
     "توهان ڪڏهن ڪڏهن بازار ويندا آهيو؟",
     "tavhān kaḍahin kaḍahin bāzār vendā āhiyo? — Do you sometimes go to the market?"
    ],
    [
     "B",
     "ها، ڪڏهن ڪڏهن مان دوست سان بازار ويندو آهيان.",
     "hā, kaḍahin kaḍahin mān dost sān bāzār vendo āhiyān — Yes, sometimes I go to the market with a friend."
    ],
    [
     "A",
     "۽ شام جو؟",
     "ain shām jo? — And in the evening?"
    ],
    [
     "B",
     "شام جو مان اڪثر گهر ۾ رهندو آهيان.",
     "shām jo mān aksar ghar mẽ rahando āhiyān — In the evening I usually stay at home."
    ],
    [
     "A",
     "هميشه؟",
     "hamesha? — Always?"
    ],
    [
     "B",
     "نه، هميشه نه.",
     "na, hamesha na — No, not always."
    ]
   ],
   "qs": [
    {
     "q": "Why does B get up early?",
     "a": [
      "So that he is not late",
      "so as not to be late"
     ]
    },
    {
     "q": "Where is B most evenings?",
     "a": [
      "At home",
      "He stays at home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your weekly routine: what you always do, what you often do and what you sometimes do. Use the habitual form with آهي and at least three frequency words.",
   "sub": "A good answer uses -ندو/-ندي آهي forms that agree with the writer, and places هميشه, اڪثر and ڪڏهن ڪڏهن before the verb.",
   "use": [
    "اڪثر",
    "ڪڏهن ڪڏهن",
    "هميشه"
   ],
   "model": [
    "مان هميشه سوير اٿندو آهيان ته جيئن دير نه ٿئي. صبح جو مان اڪثر اسڪول ويندو آهيان. ڪڏهن ڪڏهن مان دوست سان بازار ويندو آهيان. شام جو مان اڪثر گهر ۾ رهندو آهيان.",
    "Every verb is a habitual -ندو آهيان form, and each frequency word sits directly before the verb phrase."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ڪيو ويو، چئبو آهي: the passive",
  "goal": "Understand and use the Sindhi passive in past, habitual and future time, and the impersonal چئبو آهي.",
  "can": [
   "I can form the passive with a past participle plus وڃڻ: تعمير ڪيو ويو, استعمال ڪيو ويندو آهي, پوسٽ ڪيو ويندو.",
   "I can say what something is called with چئبو آهي and name the doer with پاران."
  ],
  "words": [
   [
    "تعمير ڪرڻ",
    "to build, construct",
    "v",
    "tāmīr karaṇ"
   ],
   [
    "استعمال ڪرڻ",
    "to use",
    "v",
    "istemāl karaṇ"
   ],
   [
    "چئبو آهي",
    "is called",
    "phrase",
    "chaibo āhe"
   ],
   [
    "مندر",
    "temple",
    "n",
    "mandar"
   ],
   [
    "ٽاور",
    "tower",
    "n",
    "ṭāvar"
   ],
   [
    "عمارت",
    "building",
    "n",
    "imārat"
   ],
   [
    "پاران",
    "by (the doer)",
    "postp",
    "pārān"
   ],
   [
    "عجائب گهر",
    "museum",
    "n",
    "ajāib ghar"
   ],
   [
    "تصويرون",
    "pictures, photos",
    "n",
    "tasvīrūn"
   ],
   [
    "نتيجو",
    "result",
    "n",
    "natījo"
   ],
   [
    "مسافر",
    "traveller, passenger",
    "n",
    "musāfir"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal: ڪيو ويو, ڪيو ويندو آهي, چئبو آهي",
   "summary": "The passive is a past participle plus وڃڻ: تعمير ڪيو ويو (tāmīr kayo vayo) means 'was built'.",
   "body": [
    "The Sindhi passive is the past participle of the main verb followed by a form of **وڃڻ** (to go): **ڪيو ويو** (was done). 'ويگن ويز 16 صدي جي شروعات ۾ برطانيا ۾ تعمير ڪيو ويو' — wagonways were built in England in the early 16th century.",
    "The tense is carried by the **وڃڻ** part: present habitual **ڪيو ويندو آهي** in 'ڪمپيوٽرن کي… استعمال ڪيو ويندو آهي' (computers are used), future **ڪيو ويندو** in 'نتيجو… پوسٽ ڪيو ويندو' (the result will be posted), and past habitual **ويندو هو** in 'جرمن آبدوز کي يو-بوٽس چيو ويندو هو' (were called U-boats).",
    "Both parts agree with the grammatical subject. In 'مسافرن کي پاڻي ڏنو ويو' (the passengers were given water) the verb agrees with masculine **پاڻي**, while the people who receive it take **کي**. With a feminine subject both parts turn feminine: 'اسپينش… استعمال ڪئي ويندي آهي' (Spanish is used).",
    "For naming, Sindhi has a short impersonal form **چئبو آهي** (one calls, it is called): 'هن کي ڪيميائي pH چئبو آهي' (this is called a chemical's pH). When the doer is mentioned it takes **پاران** (by): 'مائو تحريڪ پاران… منظم ڪيل جدوجهد' (the struggle organised by the Mau movement)."
   ],
   "ex": [
    [
     "ويگن ويز 16 صدي جي شروعات ۾ برطانيا ۾ تعمير ڪيو ويو.",
     "vegan vez 16 sadī jī shurūāt mẽ Bartāniyā mẽ tāmīr kayo vayo — Wagonways were built in England as early as the 16th Century."
    ],
    [
     "اڄڪلهه ڪمپيوٽرن کي تصويرن ۽ وڊيوز سان هٿ چراند ڪرڻ لاءِ استعمال ڪيو ويندو آهي.",
     "ajkalh kampyūṭaran khe tasvīran ain viḍiyoz sān hath chirānd karaṇ laī istemāl kayo vendo āhe — Computers today are used to manipulate pictures and videos."
    ],
    [
     "تجزيو رٿڻ جو نتيجو هڪ عوامي ويب سائيٽ تي پوسٽ ڪيو ويندو.",
     "tajziyo rithaṇ jo natījo hik awāmī veb sāiṭ te posṭ kayo vendo — The result of plotting analysis will be posted to a public website."
    ],
    [
     "جرمن آبدوز کي يو-بوٽس چيو ويندو هو. جرمن پنهنجيون آبدوزون هلائڻ ۽ نيويگيٽ ڪرڻ ۾ تمام ڀَڙ هئا.",
     "Jarman ābdoz khe yū-boṭs chayo vendo ho. Jarman panhinjiyūn ābdozūn halāiṇ ain nevīgeṭ karaṇ mẽ tamām bhaṛ hua — German submarines were called U-Boats. The Germans were very good at navigating and operating their submarines."
    ],
    [
     "مسافرن کي پاڻي ڏنو ويو جڏهن اهي 90(F)-ڊگري جي گرمي ۾ انتظار ڪري رهيا هئا.",
     "musāfiran khe pāṇī ḍino vayo jaḍahin uhe 90(F)-ḍigrī jī garmī mẽ intizār karī rahyā hua — Passengers were given water as they waited in 90(F)-degree heat."
    ],
    [
     "اڃان تائين، اسپينش پڻ وڏي پيماني تي عوامي ٽرانسپورٽ ۽ ٻين سهولتن ۾ استعمال ڪئي ويندي آهي.",
     "añān tāīn, Ispainish paṇ vaḍe paimāne te awāmī ṭrānsporṭ ain ḇin sahūlatun mẽ istemāl kaī vendī āhe — Yet, Spanish is also widely used in public transport and other facilities."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: was built (masculine subject)",
     [
      "تعمير ڪيو ويو"
     ]
    ],
    [
     "Say in Sindhi: is used (as a regular fact, masculine subject)",
     [
      "استعمال ڪيو ويندو آهي"
     ]
    ],
    [
     "Say in Sindhi: will be posted",
     [
      "پوسٽ ڪيو ويندو"
     ]
    ],
    [
     "Say in Sindhi, impersonal form: is called",
     [
      "چئبو آهي"
     ]
    ],
    [
     "Say in Sindhi: The passengers were given water.",
     [
      "مسافرن کي پاڻي ڏنو ويو"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the old temple",
   "lines": [
    [
     "A",
     "هي مندر ڪڏهن ٺهرايو ويو؟",
     "hī mandar kaḍahin ṭhahrāyo vayo? — When was this temple built?"
    ],
    [
     "B",
     "هي مندر هزارين سال پهرين ٺاهيو ويو.",
     "hī mandar hazārīn sāl pahrīn ṭhāhyo vayo — This temple was built thousands of years ago."
    ],
    [
     "A",
     "۽ هن ٽاور کي ڇا چئبو آهي؟",
     "ain hin ṭāvar khe chā chaibo āhe? — And what is this tower called?"
    ],
    [
     "B",
     "ان کي زگورت چئبو آهي.",
     "un khe zigurat chaibo āhe — It is called a ziggurat."
    ],
    [
     "A",
     "اڄڪلهه هي عمارت ڇا لاءِ استعمال ڪئي ويندي آهي؟",
     "ajkalh hī imārat chā laī istemāl kaī vendī āhe? — What is this building used for nowadays?"
    ],
    [
     "B",
     "اڄڪلهه هي عمارت عجائب گهر طور استعمال ڪئي ويندي آهي.",
     "ajkalh hī imārat ajāib ghar taur istemāl kaī vendī āhe — Nowadays this building is used as a museum."
    ],
    [
     "A",
     "تصويرون وٺڻ جي اجازت آهي؟",
     "tasvīrūn vaṭhaṇ jī ijāzat āhe? — Is taking photos allowed?"
    ],
    [
     "B",
     "ها، تصويرون وٺي سگهجن ٿيون.",
     "hā, tasvīrūn vaṭhī saghjan thiyūn — Yes, photos can be taken."
    ]
   ],
   "qs": [
    {
     "q": "What is the tower called?",
     "a": [
      "A ziggurat",
      "ziggurat"
     ]
    },
    {
     "q": "What is the building used for now?",
     "a": [
      "As a museum",
      "a museum"
     ]
    }
   ]
  },
  "text": {
   "title": "Babylonian temples",
   "kind": "Article",
   "paras": [
    [
     "بيبي لونين جي ماڻهن پنهنجي هر ديوتا لاءِ هڪ بنيادي مندر ٺهرايو جيڪو ديوتا جو گهر سمجهيو ويندو هو.",
     "Bebīlonian jī māṇhuan panhinje har devtā laī hik bunyādī mandar ṭhahrāyo jeko devtā jo ghar samjhiyo vendo ho — The Babylonians built each of their gods a primary temple that was considered the home of the god."
    ],
    [
     "ڪڏهن ڪڏهن خاص مينار وانگر ٽاورز، جنهن کي زگورت چئبو آهي، عبادت گاه جو حصو ٺاهڻ لاءِ تيار ڪيو ويندو هو.",
     "kaḍahin kaḍahin khās mīnār vāṅgur ṭāvarz, janhin khe zigurat chaibo āhe, ibādat gāh jo hiso ṭhāhaṇ laī tayār kayo vendo ho — Sometimes special pyramid shaped towers, called ziggurats, were built to be a part of the temples."
    ],
    [
     "ٽاور جي چوٽي خدا جي لاءِ خصوصي پاڪ جڳهہ هئي.",
     "ṭāvar jī choṭī khudā jī laī khusūsī pāk jagah huī — The top of the tower was special sanctuary for the god."
    ]
   ],
   "qs": [
    {
     "q": "What was each primary temple considered to be?",
     "a": [
      "The home of the god",
      "the god's home"
     ]
    },
    {
     "q": "What were the special towers called?",
     "a": [
      "Ziggurats",
      "ziggurat"
     ]
    },
    {
     "q": "What was the top of the tower?",
     "a": [
      "A special sanctuary for the god",
      "a sanctuary for the god"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "جي ڪري، ڇاڪاڻ ته: cause and effect",
  "goal": "Explain causes and effects with جي ڪري, ڇاڪاڻ ته, جو سبب بڻجڻ and جي نتيجي ۾.",
  "can": [
   "I can give a cause with a noun + جي ڪري or a clause after ڇاڪاڻ ته.",
   "I can name an effect with … جو سبب بڻجي سگهي ٿو and … جي نتيجي ۾."
  ],
  "words": [
   [
    "جي ڪري",
    "because of",
    "postp",
    "jī karī"
   ],
   [
    "ڇاڪاڻ ته",
    "because",
    "conj",
    "chhākāṇ ta"
   ],
   [
    "سبب",
    "cause, reason",
    "n",
    "sabab"
   ],
   [
    "جي نتيجي ۾",
    "as a result of",
    "phrase",
    "jī natīje mẽ"
   ],
   [
    "مسئلو",
    "problem",
    "n",
    "masilo"
   ],
   [
    "صحت",
    "health",
    "n",
    "sihat"
   ],
   [
    "ٽڪراءَ",
    "collision",
    "n",
    "ṭakrāu"
   ],
   [
    "ڌماڪو",
    "explosion",
    "n",
    "dhamāko"
   ],
   [
    "خراب",
    "bad",
    "adj",
    "kharāb"
   ],
   [
    "رستا",
    "roads",
    "n",
    "rastā"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: جي ڪري, ڇاڪاڻ ته, جو سبب بڻجڻ",
   "summary": "جي ڪري follows the cause: ٽڪراءَ جي ڪري (ṭakrāu jī karī) means 'because of the collision'.",
   "body": [
    "**جي ڪري** (because of) follows a noun phrase that names the cause: 'سائنسدانن جو چوڻ آهي تہ ٽڪراءَ جي ڪري ڌماڪو وڏو هو' (scientists say the explosion caused by the collision was massive). The cause can be a long phrase: 'سطح جي جڪڙ جي ڪري' (because of surface tension), 'سست مواصلاتي چينلن جي ڪري' (because of slow communication channels).",
    "**ڇاڪاڻ ته** (also spelled **ڇاڪاڻ تہ**) introduces a full clause of reason after the main statement: 'اهو شهر… بلڪل مختلف آهي، ڇاڪاڻ تہ ان جو انداز… عربي گهڻو آهي' (the city is very different, because its style is more Arabic). Use **جي ڪري** before a noun and **ڇاڪاڻ ته** before a clause with its own verb.",
    "To start from the cause and name the effect, use **… جو سبب بڻجڻ** (to become the cause of): 'اونهاري ۾ گهڻو وڏو ڏينهن… مسئلن جو سبب بڻجي سگهي ٿو' (very long summer days can lead to problems). **جي نتيجي ۾** (as a result of) presents the outcome: '…ويڙهه جي نتيجي ۾ پيدا ٿيو' (was born as a result of the encounter)."
   ],
   "ex": [
    [
     "اسٽيل جي سوئي سطح جي جڪڙ جي ڪري پاڻي جي مٿي تري ٿي.",
     "isṭīl jī suī satah jī jakaṛ jī karī pāṇī jī maṭhe tare thī — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "سائنسدانن جو چوڻ آهي تہ ٽڪراءَ جي ڪري ڌماڪو وڏو هو.",
     "sāinsdānan jo chavaṇ āhe ta ṭakrāu jī karī dhamāko vaḍo ho — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "اهو شهر ملڪ جي ٻين شهرن کان بلڪل مختلف آهي، ڇاڪاڻ تہ ان جو انداز آفريقي جي مقابلي ۾ عربي گهڻو آهي.",
     "uho shahr mulk jī ḇin shahran khān bilkul mukhtalif āhe, chhākāṇ ta un jo andāz Āfrīqī jī muqāble mẽ Arabī ghaṇo āhe — The city is in stark contrast to the rest of the country's cities, because it has more of an Arabic flair than of an African."
    ],
    [
     "اونهاري ۾ گهڻو وڏو ڏينهن ڪافي ننڍ ڪرڻ ۽ صحت جي مسئلن سان لاڳاپيل مسئلن جو سبب بڻجي سگهي ٿو.",
     "ūnhāre mẽ ghaṇo vaḍo ḍīnhã kāfī nanḍ karaṇ ain sihat jī masilan sān lāġāpyal masilan jo sabab baṇjī saghe tho — The very long days in the summer can lead to problems getting sufficient sleep and associated health issues."
    ],
    [
     "جيتوڻيڪ، سست مواصلاتي چينلن جي ڪري، اولهه ۾ اسٽائل 25 کان 30 سالن تائين پوئتي ٿي سگهن ٿا.",
     "jetoṇik, sust muwāslātī chainalan jī karī, olah mẽ isṭāil 25 khān 30 sālan tāīn poite thī saghan thā — However, due to the slow communication channels, styles in the west could lag behind by 25 to 30 years."
    ],
    [
     "16 صدي ۾ پيراگوي، جنهن کي اڳي \"انڊيز جو وڏو صوبو\" سڏيو ويندو هو، اسپين فاتحن جي مقامي ڏيهي گروهن سان ويڙهه جي نتيجي ۾ پيدا ٿيو.",
     "16 sadī mẽ Pairāgve, janhin khe aġe \"Inḍīz jo vaḍo sūbo\" saḍyo vendo ho, Ispain fātihan jī maqāmī ḍehī gurohan sān veṛh jī natīje mẽ paidā thiyo — In the 16th century Paraguay, formerly called \"The Giant Province of the Indies\", was born as a result of the encounter of Spanish conquerors with the native indigenous groups."
    ]
   ],
   "drills": [
    [
     "Say in Sindhi: because of the collision",
     [
      "ٽڪراءَ جي ڪري"
     ]
    ],
    [
     "Say in Sindhi: because (introducing a clause)",
     [
      "ڇاڪاڻ ته",
      "ڇاڪاڻ تہ"
     ]
    ],
    [
     "Say in Sindhi: because of bad weather",
     [
      "خراب موسم جي ڪري"
     ]
    ],
    [
     "Say in Sindhi: can lead to problems (can become the cause of problems)",
     [
      "مسئلن جو سبب بڻجي سگهي ٿو"
     ]
    ],
    [
     "Say in Sindhi: as a result of",
     [
      "جي نتيجي ۾"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why is the school closed?",
   "lines": [
    [
     "A",
     "اڄ اسڪول بند ڇو آهي؟",
     "aj iskūl band chho āhe? — Why is the school closed today?"
    ],
    [
     "B",
     "خراب موسم جي ڪري اسڪول بند آهي.",
     "kharāb mausam jī karī iskūl band āhe — The school is closed because of the bad weather."
    ],
    [
     "A",
     "ڪالهه به بند هو؟",
     "kālh bi band ho? — Was it closed yesterday too?"
    ],
    [
     "B",
     "ها، ڇاڪاڻ ته مينهن پيو پوي ۽ رستا خراب آهن.",
     "hā, chhākāṇ ta mīnhã piyo pave ain rastā kharāb āhin — Yes, because it is raining and the roads are bad."
    ],
    [
     "A",
     "ڊاڪٽر چيو ته ٿڌ جي ڪري گهڻا ٻار بيمار آهن.",
     "ḍākṭar chayo ta ṭhaḍh jī karī ghaṇā ḇār bīmār āhin — The doctor said that many children are ill because of the cold."
    ],
    [
     "B",
     "تنهنڪري گهر ۾ رهڻ بهتر آهي.",
     "tanhinkarī ghar mẽ rahaṇ bihtar āhe — So it is better to stay at home."
    ]
   ],
   "qs": [
    {
     "q": "Why is the school closed?",
     "a": [
      "Because of the bad weather",
      "bad weather"
     ]
    },
    {
     "q": "Why are many children ill, according to the doctor?",
     "a": [
      "Because of the cold",
      "the cold"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report explaining why something in your town has stopped working, for example a school or a road. Give at least two causes and one effect, using جي ڪري, ڇاڪاڻ ته and جو سبب بڻجڻ.",
   "sub": "A good answer states the situation, gives a noun cause with جي ڪري and a clause cause with ڇاڪاڻ ته, names a further effect with جو سبب بڻجي سگهي ٿو, and ends with a conclusion using تنهنڪري.",
   "use": [
    "جي ڪري",
    "ڇاڪاڻ ته",
    "سبب"
   ],
   "model": [
    "خراب موسم جي ڪري اسڪول بند آهي. ڪالهه به بند هو، ڇاڪاڻ ته مينهن پيو پوي ۽ رستا خراب آهن. ڊاڪٽر چيو ته ٿڌ جي ڪري گهڻا ٻار بيمار آهن. گهڻو مينهن صحت جي مسئلن جو سبب بڻجي سگهي ٿو. تنهنڪري گهر ۾ رهڻ بهتر آهي.",
    "The model separates noun causes (جي ڪري) from clause causes (ڇاڪاڻ ته), names an effect with جو سبب بڻجي سگهي ٿو, and closes with تنهنڪري."
   ]
  }
 }
]);
