import { advBlock } from './_adv.js';

// Chichewa B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NY_2 = advBlock('ny', 32, [
 {
  "level": "B1",
  "title": "Informal and polite address: iwe, u- and inu, mu-",
  "goal": "I can address one person informally with iwe and u-, and a stranger or group politely with inu, mu- and -ni.",
  "can": [
   "I can address a child or friend with iwe and u-: Kodi iweso ukuwona njovu?",
   "I can address someone politely with mu-: Muli ndi zaka zingati?",
   "I can use -ni on a verb to address someone politely: Ana akupangilani cakudya?"
  ],
  "words": [
   [
    "iwe",
    "you (one person, informal)",
    "pron"
   ],
   [
    "inu",
    "you (polite or plural)",
    "pron"
   ],
   [
    "ukuwona",
    "you (informal) see",
    "v"
   ],
   [
    "njovu",
    "elephant",
    "n"
   ],
   [
    "muli",
    "you (polite) are",
    "v"
   ],
   [
    "zaka",
    "years",
    "n"
   ],
   [
    "kumva",
    "to feel, to hear",
    "v"
   ],
   [
    "tsopano",
    "now",
    "adv"
   ],
   [
    "mukudziwako",
    "you (polite) know",
    "v"
   ],
   [
    "akupangilani",
    "they are making for you",
    "v"
   ],
   [
    "cakudya",
    "food",
    "n"
   ],
   [
    "mukuyenera",
    "you (polite) should",
    "v"
   ],
   [
    "mumatisamalira",
    "you (polite) treat us",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal and polite address",
   "summary": "Kodi iweso ukuwona njovu? speaks informally to one person (Do you see the elephant, too?), while Muli ndi zaka zingati? speaks politely (How old are you?).",
   "body": [
    "To address one person informally use **iwe** and the subject prefix **u-**: **Kodi iweso ukuwona njovu?** (Do you see the elephant, too?). This is how you speak to a child or a close friend.",
    "To address someone politely, or a group, use **inu** and the subject prefix **mu-**: **Muli ndi zaka zingati?** (How old are you?), **Kodi muli kumva bwanji tsopano?** (How are you feeling now?) and **Mukudziwako kucipatala?** (Do you know where the hospital is?). The pronoun inu appears in **Zonse ndimanena kwa anthu ndiko kuti mutisamalire ife ngati m'mene inu mumatisamalira.** (All I say to people is you treat us the way we treat you.)",
    "The suffix **-ni** also marks the polite or plural you, as in the command Bwerani! you already know and in **Ana akupangilani cakudya?** (Have the children fixed food for you?), where **-ni** is the you ending on the verb.",
    "Written advice to readers uses mu- too: **Mukuyenera kusankha ndege ngati Frequent Flyer mumgwirizano wanu mosamala.** (You should choose your Frequent Flyer airline in an alliance carefully.) So use iwe and u- with children and friends, and inu, mu- and -ni with strangers, elders and readers."
   ],
   "ex": [
    [
     "Kodi iweso ukuwona njovu?",
     "Do you see the elephant, too?"
    ],
    [
     "Muli ndi zaka zingati?",
     "How old are you?"
    ],
    [
     "Kodi muli kumva bwanji tsopano?",
     "How are you feeling now?"
    ],
    [
     "Mukudziwako kucipatala?",
     "Do you know where the hospital is?"
    ],
    [
     "Ana akupangilani cakudya?",
     "Have the children fixed food for you?"
    ],
    [
     "Mukuyenera kusankha ndege ngati Frequent Flyer mumgwirizano wanu mosamala.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa (informal): Do you see the elephant, too?",
     [
      "Kodi iweso ukuwona njovu?"
     ]
    ],
    [
     "Say in Chichewa (polite): How old are you?",
     [
      "Muli ndi zaka zingati?"
     ]
    ],
    [
     "Say in Chichewa (polite): How are you feeling now?",
     [
      "Kodi muli kumva bwanji tsopano?"
     ]
    ],
    [
     "Say in Chichewa (polite): Do you know where the hospital is?",
     [
      "Mukudziwako kucipatala?"
     ]
    ],
    [
     "Say in Chichewa (polite): Have the children fixed food for you?",
     [
      "Ana akupangilani cakudya?"
     ]
    ],
    [
     "Say in Chichewa (polite): You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Mukuyenera kusankha ndege ngati Frequent Flyer mumgwirizano wanu mosamala."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Speaking politely",
   "lines": [
    [
     "A",
     "Kodi muli kumva bwanji tsopano?",
     "How are you feeling now?"
    ],
    [
     "B",
     "Ndili kumva bwino.",
     "I'm feeling fine."
    ],
    [
     "A",
     "Mukudziwako kucipatala?",
     "Do you know where the hospital is?"
    ],
    [
     "B",
     "Kodi cimbudzi cili kuti?",
     "Where is the toilet?"
    ],
    [
     "A",
     "Ana akupangilani cakudya?",
     "Have the children fixed food for you?"
    ],
    [
     "B",
     "Mwana wadya ndipo wagona.",
     "The child has eaten and is asleep."
    ]
   ],
   "qs": [
    {
     "q": "Which prefix shows polite address in the first line?",
     "a": [
      "mu-",
      "muli"
     ]
    },
    {
     "q": "What does the second speaker say about how they feel?",
     "a": [
      "I'm feeling fine",
      "fine"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger at the clinic and ask how old he is. Speak politely.",
    "criteria": [
     "Uses the polite prefix mu-",
     "Does not use iwe or u-",
     "Asks how old"
    ],
    "model": [
     "Muli ndi zaka zingati?",
     "How old are you?"
    ],
    "evidence": [
     "Muli ndi zaka zingati?",
     "How old are you?"
    ]
   },
   {
    "prompt": "You are talking to a young child and ask whether the child sees the elephant too.",
    "criteria": [
     "Uses the informal iwe",
     "Uses the subject prefix u-",
     "Asks about seeing the elephant"
    ],
    "model": [
     "Kodi iweso ukuwona njovu?",
     "Do you see the elephant, too?"
    ],
    "evidence": [
     "Kodi iweso ukuwona njovu?",
     "Do you see the elephant, too?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: a before names and official statements",
  "goal": "I can recognise the formal news style with a before a name and a reporting verb, and tell it from everyday talk.",
  "can": [
   "I can read A Perry adati and A Muchanga adalengeza as formal reporting of what a named person said.",
   "I can recognise official sources reported with yati.",
   "I can contrast them with everyday questions and wishes: Ndifuna kugona."
  ],
  "words": [
   [
    "a",
    "Mr., Ms. (before a name)",
    "particle"
   ],
   [
    "adalengeza",
    "he or she announced",
    "v"
   ],
   [
    "yati",
    "it said",
    "v"
   ],
   [
    "bwanamkubwa",
    "governor",
    "n"
   ],
   [
    "woyang'anira",
    "overseer, commissioner",
    "n"
   ],
   [
    "mwapadera",
    "specially, in particular",
    "adv"
   ],
   [
    "adagonja",
    "he or she lost",
    "v"
   ],
   [
    "adatinso",
    "he or she also said",
    "v"
   ],
   [
    "zisankho",
    "elections",
    "n"
   ],
   [
    "mpikisano",
    "competition",
    "n"
   ],
   [
    "posachedwa",
    "recently",
    "adv"
   ],
   [
    "idathetsedwa",
    "was ended",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: news style and everyday talk",
   "summary": "A Muchanga ... adalengeza kuti Benin ilowa mu AU. reports a named person's announcement (AU trade and industry commissioner Albert Muchanga announced Benin was to join).",
   "body": [
    "In the news style the letter **a** stands before the name of a person, and the verb carries the matching prefix **a-**: **A Muchanga omwe ndimkulu woyang'anira za malonda ndi mafakitale ku AU adalengeza kuti Benin ilowa mu AU.** (AU trade and industry commissioner Albert Muchanga announced Benin was to join.) and **Mwapadera a Perry adati, “Pali malo abwino ochepa omwe ali ndizoyenereza kuthana ndi vuto lilipoli.”** (Perry specifically said, \"There are few places in the world better equipped ...\")",
    "An institution is reported with the verb **yati**: **Ofesi ya bwanamkubwa yati mwa anthu 19 omwe avulala ndi ogwira ntchito zapolisi.** (The governor's office said nineteen of the injured were police officers.) The pattern is source first, reporting verb, then the statement introduced by kuti.",
    "The same **a** appears before a name in sports and political reports: **Posachedwa adagonja kwa a Raonic ku masewera aku Brisbane.** (He recently lost against Raonic in the Brisbane Open.) and **A Piquet Jr. ntchito yawo idathetsedwa pamene mpikisano wa 2009 Hungarian Grand Prix utatha.** (Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.)",
    "Everyday talk has no such frame. It asks and wishes directly: **Ana akupangilani cakudya?** (Have the children fixed food for you?), **Kodi iweso ukuwona njovu?** (Do you see the elephant, too?) and **Ndifuna kugona.** (I want to sleep.) Use a and the reporting verbs when you write about named people or offices, and the direct forms in conversation."
   ],
   "ex": [
    [
     "A Muchanga omwe ndimkulu woyang'anira za malonda ndi mafakitale ku AU adalengeza kuti Benin ilowa mu AU.",
     "AU trade and industry commissioner Albert Muchanga announced Benin was to join."
    ],
    [
     "Mwapadera a Perry adati, “Pali malo abwino ochepa omwe ali ndizoyenereza kuthana ndi vuto lilipoli.”",
     "Perry specifically said, \"There are few places in the world better equipped to meet the challenge that is posed in this case.\""
    ],
    [
     "Ofesi ya bwanamkubwa yati mwa anthu 19 omwe avulala ndi ogwira ntchito zapolisi.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Posachedwa adagonja kwa a Raonic ku masewera aku Brisbane.",
     "He recently lost against Raonic in the Brisbane Open."
    ],
    [
     "Ana akupangilani cakudya?",
     "Have the children fixed food for you?"
    ],
    [
     "Ndifuna kugona.",
     "I want to sleep."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa (news style): AU trade and industry commissioner Albert Muchanga announced Benin was to join.",
     [
      "A Muchanga omwe ndimkulu woyang'anira za malonda ndi mafakitale ku AU adalengeza kuti Benin ilowa mu AU."
     ]
    ],
    [
     "Say in Chichewa (news style): Perry specifically said, \"There are few places in the world better equipped to meet the challenge that is posed in this case.\"",
     [
      "Mwapadera a Perry adati, “Pali malo abwino ochepa omwe ali ndizoyenereza kuthana ndi vuto lilipoli.”"
     ]
    ],
    [
     "Say in Chichewa (news style): The governor's office said nineteen of the injured were police officers.",
     [
      "Ofesi ya bwanamkubwa yati mwa anthu 19 omwe avulala ndi ogwira ntchito zapolisi."
     ]
    ],
    [
     "Say in Chichewa (news style): He recently lost against Raonic in the Brisbane Open.",
     [
      "Posachedwa adagonja kwa a Raonic ku masewera aku Brisbane."
     ]
    ],
    [
     "Say in Chichewa (everyday): Have the children fixed food for you?",
     [
      "Ana akupangilani cakudya?"
     ]
    ],
    [
     "Say in Chichewa (everyday): I want to sleep.",
     [
      "Ndifuna kugona."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A report and a chat",
   "lines": [
    [
     "A",
     "Ofesi ya bwanamkubwa yati mwa anthu 19 omwe avulala ndi ogwira ntchito zapolisi.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "B",
     "Mukudziwako kucipatala?",
     "Do you know where the hospital is?"
    ],
    [
     "A",
     "Ndili kumva bwino.",
     "I'm feeling fine."
    ],
    [
     "B",
     "A Muchanga omwe ndimkulu woyang'anira za malonda ndi mafakitale ku AU adalengeza kuti Benin ilowa mu AU.",
     "AU trade and industry commissioner Albert Muchanga announced Benin was to join."
    ],
    [
     "A",
     "Mwapadera a Perry adati, “Pali malo abwino ochepa omwe ali ndizoyenereza kuthana ndi vuto lilipoli.”",
     "Perry specifically said, \"There are few places in the world better equipped to meet the challenge that is posed in this case.\""
    ],
    [
     "B",
     "Ndifuna kugona.",
     "I want to sleep."
    ]
   ],
   "qs": [
    {
     "q": "Which verb reports what the governor's office said?",
     "a": [
      "yati"
     ]
    },
    {
     "q": "Which word stands before a name in the news style?",
     "a": [
      "a"
     ]
    }
   ]
  },
  "text": {
   "title": "News reports",
   "kind": "Article",
   "paras": [
    [
     "A Muchanga omwe ndimkulu woyang'anira za malonda ndi mafakitale ku AU adalengeza kuti Benin ilowa mu AU. Mwapadera a Perry adati, “Pali malo abwino ochepa omwe ali ndizoyenereza kuthana ndi vuto lilipoli.”",
     "AU trade and industry commissioner Albert Muchanga announced Benin was to join. Perry specifically said, \"There are few places in the world better equipped to meet the challenge that is posed in this case.\""
    ],
    [
     "Ofesi ya bwanamkubwa yati mwa anthu 19 omwe avulala ndi ogwira ntchito zapolisi. Hsieh adatinso kuti a Ma omwe amaoneka bwino mzithunzi adali opanda mfundo koma wokonda kupanga zachibwana.",
     "The governor's office said nineteen of the injured were police officers. Hsieh also argued that the photogenic Ma was more style than substance."
    ],
    [
     "Posachedwa adagonja kwa a Raonic ku masewera aku Brisbane. A Piquet Jr. ntchito yawo idathetsedwa pamene mpikisano wa 2009 Hungarian Grand Prix utatha.",
     "He recently lost against Raonic in the Brisbane Open. Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ]
   ],
   "qs": [
    {
     "q": "What did Albert Muchanga announce?",
     "a": [
      "that Benin was to join the AU",
      "Benin was to join"
     ]
    },
    {
     "q": "Whom did Piquet Jr. lose his job after?",
     "a": [
      "after the 2009 Hungarian Grand Prix",
      "the 2009 Hungarian Grand Prix"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report that the trade commissioner Muchanga announced that Benin was to join the AU. Use the news style for a named person.",
    "criteria": [
     "Puts a before the name",
     "Uses the matching prefix a- on the verb",
     "Reports the announcement with kuti"
    ],
    "model": [
     "A Muchanga omwe ndimkulu woyang'anira za malonda ndi mafakitale ku AU adalengeza kuti Benin ilowa mu AU.",
     "AU trade and industry commissioner Albert Muchanga announced Benin was to join."
    ],
    "evidence": [
     "A Muchanga omwe ndimkulu woyang'anira za malonda ndi mafakitale ku AU adalengeza kuti Benin ilowa mu AU.",
     "AU trade and industry commissioner Albert Muchanga announced Benin was to join."
    ]
   },
   {
    "prompt": "You are in a conversation with a friend and say, in plain everyday speech, that you want to sleep.",
    "criteria": [
     "Uses a direct first-person statement",
     "Does not use a news frame",
     "Says you want to sleep"
    ],
    "model": [
     "Ndifuna kugona.",
     "I want to sleep."
    ],
    "evidence": [
     "Ndifuna kugona.",
     "I want to sleep."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures: pafupifupi, osachepera, zoposa",
  "goal": "I can report numbers precisely, saying about, at least, more than and how many times.",
  "can": [
   "I can give an approximate number with pafupifupi.",
   "I can say at least with osachepera and more than with zoposa.",
   "I can write a short factual report with a model answer."
  ],
  "words": [
   [
    "pafupifupi",
    "about, nearly",
    "adv"
   ],
   [
    "osachepera",
    "at least",
    "adj"
   ],
   [
    "zoposa",
    "more than",
    "adj"
   ],
   [
    "kanayi",
    "four times",
    "adv"
   ],
   [
    "makumi",
    "tens",
    "num"
   ],
   [
    "zana",
    "hundred",
    "num"
   ],
   [
    "zikwi",
    "thousands",
    "num"
   ],
   [
    "mamiliyoni",
    "millions",
    "num"
   ],
   [
    "adachotsedwa",
    "were removed",
    "v"
   ],
   [
    "aziwonetsero",
    "protesters",
    "n"
   ],
   [
    "apolisi",
    "police",
    "n"
   ],
   [
    "amayelekeza",
    "they estimate",
    "v"
   ],
   [
    "masiku",
    "days",
    "n"
   ],
   [
    "mderalo",
    "in the area",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise description of figures",
   "summary": "Ku Berlin, apolisi amayelekeza pafupifupi anthu 6,500 aziwonetsero. gives an estimate (In Berlin, police estimated 6,500 protestors.).",
   "body": [
    "An approximate figure is marked by **pafupifupi** before the number: **Ku Berlin, apolisi amayelekeza pafupifupi anthu 6,500 aziwonetsero.** (In Berlin, police estimated 6,500 protestors.) and **Panthawiyo anthu pafupifupi zana limodzi adachotsedwa mderalo.** (At the time, nearly 100 residents were evacuated from the area.) It also works with a duration: **pafupifupi masiku 17** (approximately 17 days).",
    "A minimum uses **osachepera** after the noun it describes: **Anthu osachepera 100 adakhala nawo pa phwando pokondwelera kuti banja lina latha chaka chimodzi chilowere m'banja.** (At least 100 people had attended the party ...)",
    "More than a number uses **zoposa**, a form with a class prefix (the same word appears as **loposa** in the corpus sentence about a speed over 160km/h): **Dziko lapansi lili ndi zilankhulo zoposa zikwi zisanu, ndipo zoposa makumi awiri zili ndi olankhula mamiliyoni 50 kapena kuposela apo.** (The world has over 5,000 different languages, including more than twenty with 50 million or more speakers.)",
    "A multiple is built with **pafupifupi kanayi** (almost four times): **Izi zimapereka mawalidwe pafupifupi kanayi kama 35 mm negative (3136mm2 versus 864).** (This gives resolution almost four times that of a 35 mm negative.) Combine these markers to describe data in full sentences."
   ],
   "ex": [
    [
     "Ku Berlin, apolisi amayelekeza pafupifupi anthu 6,500 aziwonetsero.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "Panthawiyo anthu pafupifupi zana limodzi adachotsedwa mderalo.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "Anthu osachepera 100 adakhala nawo pa phwando pokondwelera kuti banja lina latha chaka chimodzi chilowere m'banja.",
     "At least 100 people had attended the party, in order to celebrate the first anniversary of a couple whose wedding was held last year."
    ],
    [
     "Dziko lapansi lili ndi zilankhulo zoposa zikwi zisanu, ndipo zoposa makumi awiri zili ndi olankhula mamiliyoni 50 kapena kuposela apo.",
     "The world has over 5,000 different languages, including more than twenty with 50 million or more speakers."
    ],
    [
     "Izi zimapereka mawalidwe pafupifupi kanayi kama 35 mm negative (3136mm2 versus 864).",
     "This gives resolution almost four times that of a 35 mm negative (3136 mm2 versus 864)."
    ],
    [
     "Ina iliyonse yamayendedwe oterewa kapena mayendedwe omatenga pafupifupi masiku 17.",
     "Each of these nomadic rampages or marches lasts for approximately 17 days."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: In Berlin, police estimated 6,500 protestors.",
     [
      "Ku Berlin, apolisi amayelekeza pafupifupi anthu 6,500 aziwonetsero."
     ]
    ],
    [
     "Say in Chichewa: At the time, nearly 100 residents were evacuated from the area.",
     [
      "Panthawiyo anthu pafupifupi zana limodzi adachotsedwa mderalo."
     ]
    ],
    [
     "Say in Chichewa: At least 100 people had attended the party, in order to celebrate the first anniversary of a couple whose wedding was held last year.",
     [
      "Anthu osachepera 100 adakhala nawo pa phwando pokondwelera kuti banja lina latha chaka chimodzi chilowere m'banja."
     ]
    ],
    [
     "Say in Chichewa: The world has over 5,000 different languages, including more than twenty with 50 million or more speakers.",
     [
      "Dziko lapansi lili ndi zilankhulo zoposa zikwi zisanu, ndipo zoposa makumi awiri zili ndi olankhula mamiliyoni 50 kapena kuposela apo."
     ]
    ],
    [
     "Say in Chichewa: This gives resolution almost four times that of a 35 mm negative (3136 mm2 versus 864).",
     [
      "Izi zimapereka mawalidwe pafupifupi kanayi kama 35 mm negative (3136mm2 versus 864)."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading out the figures",
   "lines": [
    [
     "A",
     "Ku Berlin, apolisi amayelekeza pafupifupi anthu 6,500 aziwonetsero.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "B",
     "Panthawiyo anthu pafupifupi zana limodzi adachotsedwa mderalo.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "A",
     "Anthu osachepera 100 adakhala nawo pa phwando pokondwelera kuti banja lina latha chaka chimodzi chilowere m'banja.",
     "At least 100 people had attended the party, in order to celebrate the first anniversary of a couple whose wedding was held last year."
    ],
    [
     "B",
     "Dziko lapansi lili ndi zilankhulo zoposa zikwi zisanu, ndipo zoposa makumi awiri zili ndi olankhula mamiliyoni 50 kapena kuposela apo.",
     "The world has over 5,000 different languages, including more than twenty with 50 million or more speakers."
    ],
    [
     "A",
     "Izi zimapereka mawalidwe pafupifupi kanayi kama 35 mm negative (3136mm2 versus 864).",
     "This gives resolution almost four times that of a 35 mm negative (3136 mm2 versus 864)."
    ],
    [
     "B",
     "Ina iliyonse yamayendedwe oterewa kapena mayendedwe omatenga pafupifupi masiku 17.",
     "Each of these nomadic rampages or marches lasts for approximately 17 days."
    ]
   ],
   "qs": [
    {
     "q": "Which word marks an estimate in the first line?",
     "a": [
      "pafupifupi",
      "about"
     ]
    },
    {
     "q": "Which word means at least in the third line?",
     "a": [
      "osachepera",
      "at least"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Ku Berlin, apolisi amayelekeza pafupifupi anthu 6,500 aziwonetsero. Panthawiyo anthu pafupifupi zana limodzi adachotsedwa mderalo.",
     "In Berlin, police estimated 6,500 protestors. At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "Anthu osachepera 100 adakhala nawo pa phwando pokondwelera kuti banja lina latha chaka chimodzi chilowere m'banja. Dziko lapansi lili ndi zilankhulo zoposa zikwi zisanu, ndipo zoposa makumi awiri zili ndi olankhula mamiliyoni 50 kapena kuposela apo.",
     "At least 100 people had attended the party, in order to celebrate the first anniversary of a couple whose wedding was held last year. The world has over 5,000 different languages, including more than twenty with 50 million or more speakers."
    ],
    [
     "Izi zimapereka mawalidwe pafupifupi kanayi kama 35 mm negative (3136mm2 versus 864). Ina iliyonse yamayendedwe oterewa kapena mayendedwe omatenga pafupifupi masiku 17.",
     "This gives resolution almost four times that of a 35 mm negative (3136 mm2 versus 864). Each of these nomadic rampages or marches lasts for approximately 17 days."
    ]
   ],
   "qs": [
    {
     "q": "How many protestors did the police estimate in Berlin?",
     "a": [
      "6,500"
     ]
    },
    {
     "q": "How many days does each march last?",
     "a": [
      "approximately 17",
      "17"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual report of four to five sentences in Chichewa that gives figures: an approximate number with pafupifupi, a minimum with osachepera, a number over a limit with zoposa and a multiple. Use only the patterns practised in this unit.",
   "sub": "A good answer states each number with its marker and says who or what the number describes.",
   "use": [
    "pafupifupi",
    "osachepera",
    "zoposa"
   ],
   "model": [
    "Ku Berlin, apolisi amayelekeza pafupifupi anthu 6,500 aziwonetsero. Panthawiyo anthu pafupifupi zana limodzi adachotsedwa mderalo. Anthu osachepera 100 adakhala nawo pa phwando pokondwelera kuti banja lina latha chaka chimodzi chilowere m'banja. Dziko lapansi lili ndi zilankhulo zoposa zikwi zisanu, ndipo zoposa makumi awiri zili ndi olankhula mamiliyoni 50 kapena kuposela apo. Izi zimapereka mawalidwe pafupifupi kanayi kama 35 mm negative (3136mm2 versus 864).",
    "The model gives an estimate, a minimum, a limit and a multiple in five attested sentences."
   ]
  }
 }
]);
