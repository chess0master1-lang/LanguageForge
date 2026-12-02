import { advBlock } from './_adv.js';

// Pashto B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PS = advBlock('ps', 25, [
 {
  "level": "A2",
  "title": "سفر او هوټل: travel and accommodation",
  "goal": "Say how you travel, book a hotel room for a number of nights and ask how far things are.",
  "can": [
   "Say how you travel with په بس کې, په الوتکه کې",
   "Book a room with د دوو شپو لپاره",
   "Ask and answer لرې دی؟ — نږدې دی"
  ],
  "words": [
   [
    "سفر",
    "journey; travel",
    "n",
    "safar"
   ],
   [
    "هوټل",
    "hotel",
    "n",
    "hoṭal"
   ],
   [
    "ټکټ",
    "ticket",
    "n",
    "ṭikaṭ"
   ],
   [
    "الوتکه",
    "aeroplane",
    "n",
    "alwətəka"
   ],
   [
    "هوایي ډګر",
    "airport",
    "n",
    "hawāyi ḍagar"
   ],
   [
    "بس",
    "bus",
    "n",
    "bas"
   ],
   [
    "موټر",
    "car",
    "n",
    "moṭar"
   ],
   [
    "شپه",
    "night",
    "n",
    "špa"
   ],
   [
    "لاره",
    "road; way",
    "n",
    "lāra"
   ],
   [
    "نږدې",
    "near",
    "adj",
    "nəẓ̌de"
   ],
   [
    "لرې",
    "far",
    "adj",
    "lire"
   ],
   [
    "اوږد",
    "long",
    "adj",
    "uẓ̌d"
   ]
  ],
  "grammar": {
   "title": "Getting there and staying: په … کې، د … لپاره",
   "summary": "Use په … کې for transport and د … لپاره for how long: یوه کوټه د دوو شپو لپاره غواړم (I would like a room for two nights).",
   "body": [
    "**By bus, by plane**: Pashto says you travel *in* the vehicle, with the same frame **په … کې** that you use for places: *زه په بس کې کابل ته ځم* (I go to Kabul by bus), *موږ په الوتکه کې کندهار ته لاړو* (we went to Kandahar by plane). The destination still takes **ته**: *کابل ته*.",
    "**For how long**: **د … لپاره** (for) wraps around a length of time. After a number the noun takes its plural oblique form, so *شپه* (night) becomes **شپو**: *یوه کوټه د دوو شپو لپاره غواړم* (I would like a room for two nights). One night is *د یوې شپې*: *د یوې شپې کرایه څومره ده؟* (how much is one night?).",
    "**Near and far**: **نږدې** (near) and **لرې** (far) describe distance, and the starting point takes **له … څخه**: *هوټل له هوایي ډګر څخه لرې دی؟* (is the hotel far from the airport?) — *نه، نږدې دی* (no, it is near).",
    "**Buying the ticket**: *اخیستل* (to buy, take) is transitive, so in the past the buyer is in the ergative and the verb agrees with the ticket: *تا ټکټ واخیست؟* (did you buy the ticket?) — *هو، پرون مې واخیست* (yes, I bought it yesterday), where the clitic **مې** stands for *I*."
   ],
   "ex": [
    [
     "زه په بس کې کابل ته ځم.",
     "za pə bas ke kābul ta dzəm — I go to Kabul by bus."
    ],
    [
     "موږ په الوتکه کې کندهار ته لاړو.",
     "muẓ̌ pə alwətəka ke kandahār ta lāṛu — We went to Kandahar by plane."
    ],
    [
     "یوه کوټه د دوو شپو لپاره غواړم.",
     "yawa koṭa də dwo špo lpāra ğwāṛəm — I would like a room for two nights."
    ],
    [
     "هوټل له هوایي ډګر څخه لرې دی؟",
     "hoṭal la hawāyi ḍagar tsxa lire day? — Is the hotel far from the airport?"
    ],
    [
     "تا ټکټ واخیست؟ هو، پرون مې واخیست.",
     "tā ṭikaṭ wāxist? ho, parūn me wāxist — Did you buy the ticket? Yes, I bought it yesterday."
    ]
   ],
   "drills": [
    [
     "By bus: په بس ___",
     [
      "کې"
     ]
    ],
    [
     "For two nights: د دوو شپو ___",
     [
      "لپاره"
     ]
    ],
    [
     "Near (the opposite of لرې): ___",
     [
      "نږدې"
     ]
    ],
    [
     "Aeroplane: ___",
     [
      "الوتکه"
     ]
    ],
    [
     "I bought it yesterday: پرون مې ___",
     [
      "واخیست"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "په هوټل کې",
   "lines": [
    [
     "A",
     "سلام، یوه کوټه د دوو شپو لپاره غواړم.",
     "salām, yawa koṭa də dwo špo lpāra ğwāṛəm — Hello, I would like a room for two nights."
    ],
    [
     "B",
     "ښه ده. د یوې شپې کرایه دوه زره افغانۍ ده.",
     "ṣ̌a da. də yawe špe kirāya dwa zara afğānəy da — Fine. One night costs two thousand afghanis."
    ],
    [
     "A",
     "هوټل له هوایي ډګر څخه لرې دی؟",
     "hoṭal la hawāyi ḍagar tsxa lire day? — Is the hotel far from the airport?"
    ],
    [
     "B",
     "نه، نږدې دی. په موټر کې لس دقیقې لاره ده.",
     "na, nəẓ̌de day. pə moṭar ke las daqiqe lāra da — No, it is near. It is ten minutes by car."
    ],
    [
     "A",
     "مننه. سبا په بس کې کندهار ته ځم.",
     "manana. sabā pə bas ke kandahār ta dzəm — Thank you. Tomorrow I am going to Kandahar by bus."
    ],
    [
     "B",
     "ټکټ مو واخیست؟",
     "ṭikaṭ mo wāxist? — Have you bought the ticket?"
    ],
    [
     "A",
     "هو، پرون مې واخیست.",
     "ho, parūn me wāxist — Yes, I bought it yesterday."
    ]
   ],
   "qs": [
    {
     "q": "How many nights does the guest want to stay?",
     "a": [
      "two",
      "two nights"
     ]
    },
    {
     "q": "How far is the hotel from the airport?",
     "a": [
      "ten minutes by car",
      "ten minutes"
     ]
    },
    {
     "q": "How will the guest travel to Kandahar?",
     "a": [
      "by bus",
      "bus"
     ]
    }
   ]
  },
  "text": {
   "title": "له کندهار څخه لیک",
   "kind": "Letter",
   "paras": [
    [
     "سلام! موږ پرون په بس کې کندهار ته ورسېدو. سفر اوږد و، خو لاره ښکلې وه.",
     "salām! muẓ̌ parūn pə bas ke kandahār ta wraseedu. safar uẓ̌d wu, xo lāra ṣ̌kəle wa — Hello! We arrived in Kandahar by bus yesterday. The journey was long, but the road was beautiful."
    ],
    [
     "موږ په یوه کوچني هوټل کې یو. هوټل د ښار په منځ کې دی.",
     "muẓ̌ pə yawə kučni hoṭal ke yu. hoṭal də ṣ̌ār pə mandz ke day — We are staying in a small hotel. The hotel is in the middle of the city."
    ],
    [
     "سبا به زه او زما ملګری ښار وګورو. د جمعې په ورځ به بېرته کابل ته ولاړ شو.",
     "sabā ba za aw zmā malgaray ṣ̌ār wəgoru. də jume pə wradz ba berta kābul ta wlāṛ šu — Tomorrow my friend and I will look round the city. On Friday we will go back to Kabul."
    ]
   ],
   "qs": [
    {
     "q": "How did the writers travel to Kandahar?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "Where is the hotel?",
     "a": [
      "in the middle of the city",
      "in the city centre"
     ]
    },
    {
     "q": "When will they go back to Kabul?",
     "a": [
      "on Friday",
      "Friday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a trip: how you travelled, what the journey was like, where you are staying and what you will do next.",
   "sub": "A good answer names the transport with په … کې, describes the journey and the hotel, says how near or far something is, and ends with a plan using به.",
   "use": [
    "سفر",
    "هوټل",
    "لاره"
   ],
   "model": [
    "موږ پرون په الوتکه کې کندهار ته لاړو. سفر اوږد نه و، خو لاره ښکلې وه. موږ په یوه کوچني هوټل کې یو. هوټل له هوایي ډګر څخه لرې نه دی. سبا به زه او زما ملګری ښار وګورو.",
    "It moves from the journey to the hotel to the plan, using په … کې, له … څخه لرې and the future with به."
   ]
  }
 },
 {
  "level": "B1",
  "title": "لومړی، بیا، وروسته: telling a story in order",
  "goal": "Tell what happened in the right order, linking events with first, then, after, when and finally.",
  "can": [
   "Order events with لومړی، بیا، په پای کې",
   "Say after and before with له … وروسته and مخکې له دې چې",
   "Set the time with کله چې + past"
  ],
  "words": [
   [
    "لومړی",
    "first",
    "adv",
    "lumṛay"
   ],
   [
    "بیا",
    "then; again",
    "adv",
    "byā"
   ],
   [
    "وروسته",
    "after; later",
    "adv",
    "wrusta"
   ],
   [
    "په پای کې",
    "finally; in the end",
    "phrase",
    "pə pāy ke"
   ],
   [
    "کله چې",
    "when (conjunction)",
    "conj",
    "kala če"
   ],
   [
    "مخکې",
    "before; earlier",
    "adv",
    "məxke"
   ],
   [
    "سهار",
    "morning",
    "n",
    "sahār"
   ],
   [
    "ماښام",
    "evening",
    "n",
    "māṣ̌ām"
   ],
   [
    "چکر",
    "walk; outing",
    "n",
    "čakar"
   ],
   [
    "ویده",
    "asleep",
    "adj",
    "wida"
   ],
   [
    "بازار",
    "bazaar; market",
    "n",
    "bāzār"
   ],
   [
    "رستورانت",
    "restaurant",
    "n",
    "restorānt"
   ]
  ],
  "grammar": {
   "title": "Telling a story in order: لومړی، بیا، وروسته",
   "summary": "Link past events with لومړی (first), بیا (then), وروسته (after) and په پای کې (finally): لومړی مې ډوډۍ وخوړه، بیا کار ته لاړم (first I ate, then I went to work).",
   "body": [
    "**Sequence words** open each step: **لومړی** (first), **بیا** (then), **په پای کې** (finally). *لومړی مې ډوډۍ وخوړه، بیا کار ته لاړم* (first I ate, then I went to work). The two past patterns sit side by side: *وخوړه* is transitive (the doer is the clitic *مې* and the verb agrees with feminine *ډوډۍ*), while *لاړم* is intransitive and agrees with *I*.",
    "**After something**: **له … وروسته** wraps around a noun: *له ډوډۍ وروسته موږ چکر ته لاړو* (after the meal we went for a walk). The corpus uses the same frame with a date: *له ۱۷۹۰ کال وروسته* (after 1790).",
    "**When**: **کله چې** + a past verb sets the time for the next event: *کله چې کور ته ورسېدو، باران پیل شو* (when we got home, it started to rain).",
    "**Before doing something**: **مخکې له دې چې** is followed by the subjunctive, not the past: *مخکې له دې چې کور ته لاړ شم، بازار ته لاړم* (before going home, I went to the bazaar). The corpus has the same pattern in *مخکې له دې چې وچې ته کډه وکړي* (before migrating onto land)."
   ],
   "ex": [
    [
     "لومړی مې ډوډۍ وخوړه، بیا کار ته لاړم.",
     "lumṛay me ḍoḍəy wəxwaṛa, byā kār ta lāṛəm — First I ate, then I went to work."
    ],
    [
     "له ډوډۍ وروسته موږ چکر ته لاړو.",
     "la ḍoḍəy wrusta muẓ̌ čakar ta lāṛu — After the meal we went for a walk."
    ],
    [
     "کله چې کور ته ورسېدو، باران پیل شو.",
     "kala če kor ta wraseedu, bārān pəyl šo — When we got home, it started to rain."
    ],
    [
     "مخکې له دې چې کور ته لاړ شم، بازار ته لاړم.",
     "məxke la de če kor ta lāṛ šəm, bāzār ta lāṛəm — Before going home, I went to the bazaar."
    ],
    [
     "په پای کې ټول کور ته راغلل.",
     "pə pāy ke ṭol kor ta rāğləl — In the end everyone came home."
    ]
   ],
   "drills": [
    [
     "first: ___ مې ډوډۍ وخوړه",
     [
      "لومړی"
     ]
    ],
    [
     "finally: په ___ کې",
     [
      "پای"
     ]
    ],
    [
     "after the meal: له ډوډۍ ___",
     [
      "وروسته"
     ]
    ],
    [
     "when we got home: ___ چې کور ته ورسېدو",
     [
      "کله"
     ]
    ],
    [
     "before going home: ___ له دې چې کور ته لاړ شم",
     [
      "مخکې"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "پرون دې څه وکړل؟",
   "lines": [
    [
     "A",
     "پرون دې څه وکړل؟",
     "parūn de tsə wəkṛəl? — What did you do yesterday?"
    ],
    [
     "B",
     "لومړی بازار ته لاړم، بیا له خپل ملګري سره رستورانت ته لاړم.",
     "lumṛay bāzār ta lāṛəm, byā la xpəl malgari sara restorānt ta lāṛəm — First I went to the bazaar, then I went to a restaurant with my friend."
    ],
    [
     "A",
     "له ډوډۍ وروسته څه وشول؟",
     "la ḍoḍəy wrusta tsə wəšwəl? — What happened after the meal?"
    ],
    [
     "B",
     "موږ چکر ته لاړو، خو کله چې کور ته ورسېدو، باران پیل شو.",
     "muẓ̌ čakar ta lāṛu, xo kala če kor ta wraseedu, bārān pəyl šo — We went for a walk, but when we got home it started to rain."
    ],
    [
     "A",
     "په پای کې دې څه وکړل؟",
     "pə pāy ke de tsə wəkṛəl? — And what did you do in the end?"
    ],
    [
     "B",
     "یو کتاب مې ولوست او بیا ویده شوم.",
     "yaw kitāb me wəlwast aw byā wida šwəm — I read a book and then fell asleep."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "to the bazaar",
      "the bazaar",
      "market"
     ]
    },
    {
     "q": "What happened when they got home?",
     "a": [
      "it started to rain",
      "it rained"
     ]
    }
   ]
  },
  "text": {
   "title": "یوه اوږده ورځ",
   "kind": "Story",
   "paras": [
    [
     "پرون سهار لومړی مې ډوډۍ وخوړه، بیا په بس کې کار ته لاړم. کار ډېر و او زه ستړی وم.",
     "parūn sahār lumṛay me ḍoḍəy wəxwaṛa, byā pə bas ke kār ta lāṛəm. kār ḍer wu aw za staṛay wəm — Yesterday morning I first ate, then I went to work by bus. There was a lot of work and I was tired."
    ],
    [
     "ماښام له کار وروسته له خپل ملګري سره چکر ته لاړو. کله چې کور ته ورسېدو، باران پیل شو.",
     "māṣ̌ām la kār wrusta la xpəl malgari sara čakar ta lāṛu. kala če kor ta wraseedu, bārān pəyl šo — In the evening after work my friend and I went for a walk. When we got home, it started to rain."
    ],
    [
     "له ډوډۍ وروسته مې یو کتاب ولوست. په پای کې په لسو بجو ویده شوم.",
     "la ḍoḍəy wrusta me yaw kitāb wəlwast. pə pāy ke pə laso bajo wida šwəm — After dinner I read a book. In the end I fell asleep at ten o’clock."
    ]
   ],
   "qs": [
    {
     "q": "How did the narrator get to work?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "When did it start to rain?",
     "a": [
      "when they got home",
      "when they arrived home"
     ]
    },
    {
     "q": "When did the narrator fall asleep?",
     "a": [
      "at ten",
      "at ten o’clock",
      "10"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell the story of a busy day you had recently, in order: what you did first, what happened next, and how the day ended.",
   "sub": "A good answer uses لومړی، بیا and په پای کې to order the events, one له … وروسته or کله چې clause, and correct past forms (ergative for transitive verbs).",
   "use": [
    "لومړی",
    "بیا",
    "په پای کې"
   ],
   "model": [
    "پرون سهار لومړی مې ډوډۍ وخوړه، بیا په بس کې بازار ته لاړم. له بازار وروسته له خپل ملګري سره رستورانت ته لاړو. کله چې کور ته ورسېدو، باران پیل شو. په پای کې مې یو کتاب ولوست او ویده شوم.",
    "Each step is marked (لومړی، بیا، له … وروسته، کله چې، په پای کې) and transitive and intransitive past forms are kept apart."
   ]
  }
 },
 {
  "level": "B1",
  "title": "هغه وویل چې …: reporting what someone said",
  "goal": "Pass on what someone said or asked, for example a telephone message.",
  "can": [
   "Report statements with وویل چې",
   "Report to whom with ورته وویل",
   "Report questions with پوښتنه وکړه چې"
  ],
  "words": [
   [
    "ویل",
    "to say",
    "v",
    "wayəl"
   ],
   [
    "وویل",
    "said (past of ویل)",
    "v",
    "wəwayəl"
   ],
   [
    "پوښتنه",
    "question",
    "n",
    "puṣ̌tana"
   ],
   [
    "ځواب",
    "answer",
    "n",
    "dzwāb"
   ],
   [
    "خبر",
    "news; informed",
    "n",
    "xabar"
   ],
   [
    "پیغام",
    "message",
    "n",
    "payğām"
   ],
   [
    "ټیلیفون",
    "telephone; phone call",
    "n",
    "ṭelifun"
   ],
   [
    "ناروغ",
    "ill",
    "adj",
    "nāroğ"
   ],
   [
    "ترې",
    "from him / her / it",
    "particle",
    "tre"
   ],
   [
    "ورته",
    "to him / her",
    "particle",
    "wərta"
   ]
  ],
  "grammar": {
   "title": "Reporting speech: هغه وویل چې …",
   "summary": "Report what someone said with وویل چې and keep their original tense: احمد وویل چې سبا به کابل ته ولاړ شي (Ahmad said he would go to Kabul tomorrow).",
   "body": [
    "**Said that**: **وویل** (said) is the past of *ویل* (to say). It is transitive, so the speaker is in the ergative (oblique) form: *هغه وویل* (he said), **هغې** *وویل* (she said), *ما وویل* (I said). The reported words follow **چې**: *احمد وویل چې سبا به کابل ته ولاړ شي*.",
    "**No change of tense**: Pashto keeps the tense of the original words and changes only the person. Ahmad said *سبا به ولاړ شم* (I will go tomorrow), and the report keeps **به**: *… چې سبا به کابل ته ولاړ شي*. The corpus does the same: *قاضي بلیک ته وویل … چې هغه به زندان ته استول کیږي* (the judge told Blake he was going to be sent to jail).",
    "**Said to someone**: the listener takes **ته**, as in *قاضي بلیک ته وویل* (the judge told Blake). With a pronoun, use **ورته** (to him / her): *ډاکټر ورته وویل چې باید درمل وخوري* (the doctor told him he must take medicine).",
    "**Reported questions**: use *پوښتنه وکړه* (asked) and keep the question word: *ما ترې پوښتنه وکړه چې چېرته اوسېږي* (I asked him where he lives). **ترې** means *from him / her*."
   ],
   "ex": [
    [
     "احمد وویل چې سبا به کابل ته ولاړ شي.",
     "aḥmad wəwayəl če sabā ba kābul ta wlāṛ ši — Ahmad said he would go to Kabul tomorrow."
    ],
    [
     "هغې وویل چې ناروغه ده.",
     "hağe wəwayəl če nāroğa da — She said she was ill."
    ],
    [
     "ډاکټر ورته وویل چې باید درمل وخوري.",
     "ḍākṭar wərta wəwayəl če bāyad darmal wəxwri — The doctor told him he must take medicine."
    ],
    [
     "ما ترې پوښتنه وکړه چې چېرته اوسېږي.",
     "mā tre puṣ̌tana wəkṛa če čerta oseẓ̌i — I asked him where he lives."
    ],
    [
     "هغه وویل چې جوړه نجونې لولو او نانا څو اونۍ مخکې زیږیدلې وې.",
     "hağa wəwayəl če joṛa njune lulu aw nānā tso uṇəy məxke zeẓ̌edəle we — He said that twin girls, Lulu and Nana, had been born a few weeks earlier."
    ]
   ],
   "drills": [
    [
     "he said that: هغه ___ چې",
     [
      "وویل"
     ]
    ],
    [
     "she said (ergative pronoun): ___ وویل چې ناروغه ده",
     [
      "هغې"
     ]
    ],
    [
     "I asked him: ما ترې ___ وکړه",
     [
      "پوښتنه"
     ]
    ],
    [
     "the doctor told him: ډاکټر ___ وویل",
     [
      "ورته"
     ]
    ],
    [
     "keep the future when reporting: احمد وویل چې سبا ___ کابل ته ولاړ شي",
     [
      "به"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "یو پیغام",
   "lines": [
    [
     "A",
     "احمد ټیلیفون وکړ؟",
     "aḥmad ṭelifun wəkaṛ? — Did Ahmad phone?"
    ],
    [
     "B",
     "هو، هغه وویل چې نن نه شي راتلی.",
     "ho, hağa wəwayəl če nən na ši rātlay — Yes, he said he can’t come today."
    ],
    [
     "A",
     "ولې؟ نور څه یې وویل؟",
     "wəle? nor tsə ye wəwayəl? — Why? What else did he say?"
    ],
    [
     "B",
     "هغه وویل چې ناروغ دی او تبه لري.",
     "hağa wəwayəl če nāroğ day aw taba lari — He said he is ill and has a fever."
    ],
    [
     "A",
     "تا ترې پوښتنه وکړه چې ډاکټر ته ځي؟",
     "tā tre puṣ̌tana wəkṛa če ḍākṭar ta dzi? — Did you ask him whether he is going to the doctor?"
    ],
    [
     "B",
     "هو، هغه وویل چې سبا به ډاکټر ته ولاړ شي.",
     "ho, hağa wəwayəl če sabā ba ḍākṭar ta wlāṛ ši — Yes, he said he will go to the doctor tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Why can’t Ahmad come today?",
     "a": [
      "he is ill",
      "he has a fever",
      "illness"
     ]
    },
    {
     "q": "When will Ahmad go to the doctor?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ایا تا کله …؟ experiences",
  "goal": "Ask and talk about experiences: what you have or haven’t done, ever, never or not yet.",
  "can": [
   "Form the perfect: لیدلی دی، تللی یم",
   "Make the participle agree: لیدلی / لیدلې",
   "Use کله (ever), هېڅکله (never), تر اوسه (yet), دوه ځله (twice)"
  ],
  "words": [
   [
    "تر اوسه",
    "so far; (not) yet",
    "phrase",
    "tər osa"
   ],
   [
    "ځله",
    "time(s), occasion",
    "n",
    "dzəla"
   ],
   [
    "هېڅکله",
    "never (with نه)",
    "adv",
    "hečkala"
   ],
   [
    "هلته",
    "there",
    "adv",
    "halta"
   ],
   [
    "فلم",
    "film",
    "n",
    "film"
   ],
   [
    "موندل",
    "to find",
    "v",
    "mundəl"
   ],
   [
    "لیدل",
    "to see",
    "v",
    "lidəl"
   ],
   [
    "تجربه",
    "experience",
    "n",
    "tajruba"
   ],
   [
    "ښکلی",
    "beautiful",
    "adj",
    "ṣ̌kəlay"
   ],
   [
    "ودانۍ",
    "building",
    "n",
    "wadānəy"
   ]
  ],
  "grammar": {
   "title": "Experiences: لیدلی دی، تر اوسه نه",
   "summary": "Talk about experiences with the perfect, a participle plus the present of “to be”: ما کندهار دوه ځله لیدلی دی (I have seen Kandahar twice).",
   "body": [
    "**Forming the perfect**: the past participle in **-لی** + the present of *to be*: **لیدلی دی** (has seen), **تللی یم** (I have gone). The course already used it in *دا تر ټولو ښکلی ښار دی چې ما لیدلی* (this is the most beautiful city I have seen).",
    "**Transitive verbs** keep the ergative: the doer is oblique (*ما*, *تا*, *هغې*) and the participle agrees with the object. *ما کندهار دوه ځله لیدلی دی* has a masculine object; a feminine object gives **لیدلې**, as in the corpus sentence *دا هغه ودانۍ وه چې Caillié ليدلې وه* (this was the building Caillié had seen), agreeing with feminine *ودانۍ*.",
    "**Intransitive verbs** agree with the subject: *زه تر اوسه نه یم تللی* (I haven’t gone yet). In the negative **نه** comes before the form of *to be*: *هغې دا فلم نه دی لیدلی* (she hasn’t seen this film).",
    "**Ever, never, yet**: ask *ایا تا کله …؟* (have you ever …?); answer with **دوه ځله** (twice), **هېڅکله … نه** (never) or **تر اوسه نه** (not yet), as in the course dialogue *نه، تر اوسه نه* (no, not yet)."
   ],
   "ex": [
    [
     "ایا تا کله کندهار لیدلی دی؟",
     "āyā tā kala kandahār lidəlay day? — Have you ever seen Kandahar?"
    ],
    [
     "هو، ما کندهار دوه ځله لیدلی دی.",
     "ho, mā kandahār dwa dzəla lidəlay day — Yes, I have seen Kandahar twice."
    ],
    [
     "ما تر اوسه په الوتکه کې سفر نه دی کړی.",
     "mā tər osa pə alwətəka ke safar na day kaṛay — I haven’t travelled by plane yet."
    ],
    [
     "هغې دا فلم نه دی لیدلی.",
     "hağe dā film na day lidəlay — She hasn’t seen this film."
    ],
    [
     "ما هېڅکله دا فلم نه دی لیدلی.",
     "mā hečkala dā film na day lidəlay — I have never seen this film."
    ],
    [
     "دا هغه ودانۍ وه چې Caillié ليدلې وه.",
     "dā hağa wadānəy wa če Caillié lidəle wa — This would have been the building that Caillié saw."
    ]
   ],
   "drills": [
    [
     "has seen (masculine object): ما کندهار ___ دی",
     [
      "لیدلی"
     ]
    ],
    [
     "not yet: تر ___ نه",
     [
      "اوسه"
     ]
    ],
    [
     "twice: دوه ___",
     [
      "ځله"
     ]
    ],
    [
     "never: ما ___ دا فلم نه دی لیدلی",
     [
      "هېڅکله",
      "هیڅکله"
     ]
    ],
    [
     "I haven’t gone yet: زه تر اوسه نه یم ___",
     [
      "تللی"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "کندهار دې لیدلی دی؟",
   "lines": [
    [
     "A",
     "ایا تا کله کندهار لیدلی دی؟",
     "āyā tā kala kandahār lidəlay day? — Have you ever seen Kandahar?"
    ],
    [
     "B",
     "هو، دوه ځله مې لیدلی دی. ته څنګه؟",
     "ho, dwa dzəla me lidəlay day. ta tsənga? — Yes, I have seen it twice. What about you?"
    ],
    [
     "A",
     "نه، زه تر اوسه نه یم تللی.",
     "na, za tər osa na yəm tləlay — No, I haven’t been yet."
    ],
    [
     "B",
     "باید ولاړ شې! هلته ډوډۍ ډېره ښه ده.",
     "bāyad wlāṛ še! halta ḍoḍəy ḍera ṣ̌a da — You must go! The food there is very good."
    ],
    [
     "A",
     "تا هلته کوم ښه رستورانت موندلی دی؟",
     "tā halta kum ṣ̌a restorānt mundəlay day? — Have you found a good restaurant there?"
    ],
    [
     "B",
     "هو، ما هلته یو ښه رستورانت موندلی دی.",
     "ho, mā halta yaw ṣ̌a restorānt mundəlay day — Yes, I have found a good restaurant there."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B seen Kandahar?",
     "a": [
      "twice",
      "two times"
     ]
    },
    {
     "q": "Has A been to Kandahar?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "اکثرا، تل، پخوا به: habits and change",
  "goal": "Say how often you do things and describe how your habits have changed.",
  "can": [
   "Use اکثرا، ځینې وختونه، تل، معمولا with the present",
   "Describe past habits with به + imperfective past: پخوا به … اوسېدو",
   "Contrast پخوا and اوس"
  ],
  "words": [
   [
    "اکثرا",
    "often",
    "adv",
    "aksaran"
   ],
   [
    "ځینې وختونه",
    "sometimes",
    "phrase",
    "dzine waxtuna"
   ],
   [
    "تل",
    "always",
    "adv",
    "təl"
   ],
   [
    "معمولا",
    "usually",
    "adv",
    "maʿmulan"
   ],
   [
    "هره اونۍ",
    "every week",
    "phrase",
    "hara uṇəy"
   ],
   [
    "پخوا",
    "formerly; in the past",
    "adv",
    "pəxwā"
   ],
   [
    "کلی",
    "village",
    "n",
    "kəlay"
   ],
   [
    "ژوند",
    "life",
    "n",
    "žwand"
   ],
   [
    "پیاده",
    "on foot",
    "adv",
    "pyāda"
   ],
   [
    "سینما",
    "cinema",
    "n",
    "sinamā"
   ]
  ],
  "grammar": {
   "title": "Habits and change: اکثرا، تل، پخوا به",
   "summary": "Describe habits with frequency words and the present, and past habits with به + the imperfective past: پخوا به موږ په کلي کې اوسېدو (we used to live in a village).",
   "body": [
    "**How often**: frequency words usually come early in the sentence, before the place words and the verb: *زه اکثرا په بس کې کار ته ځم* (I often go to work by bus), *ځینې وختونه له خپل ملګري سره سینما ته ځم* (sometimes I go to the cinema with my friend). The corpus has *ځینې وختونه له کروي مثلثونو څخه هم ګټه اخیستل کېږي* (sometimes spherical triangles are used).",
    "**Always, usually, every week**: **تل** (always), **معمولا** (usually) and **هره اونۍ** (every week) work the same way with the ordinary present: *هغه تل په خپل وخت کار ته راځي* (he always comes to work on time), *زه هره اونۍ خپل پلار ته ټیلیفون کوم* (I phone my father every week).",
    "**Used to**: for past habits Pashto puts **به** before the imperfective past: *پخوا به موږ په کلي کې اوسېدو* (we used to live in a village). Here *به* marks repetition in the past, not the future; the corpus shows it in *له دې کبله به دوی ریاضیات، فزیک … مطالعه کول* (thus they studied mathematics, physics …).",
    "**Then and now**: contrast **پخوا** (formerly) with **اوس** (now): *پخوا به موږ په کلي کې اوسېدو، اوس په ښار کې ژوند کوو* (we used to live in a village; now we live in the city)."
   ],
   "ex": [
    [
     "زه اکثرا په بس کې کار ته ځم.",
     "za aksaran pə bas ke kār ta dzəm — I often go to work by bus."
    ],
    [
     "ځینې وختونه له خپل ملګري سره سینما ته ځم.",
     "dzine waxtuna la xpəl malgari sara sinamā ta dzəm — Sometimes I go to the cinema with my friend."
    ],
    [
     "هغه تل په خپل وخت کار ته راځي.",
     "hağa təl pə xpəl waxt kār ta rādzi — He always comes to work on time."
    ],
    [
     "زه هره اونۍ خپل پلار ته ټیلیفون کوم.",
     "za hara uṇəy xpəl plār ta ṭelifun kawəm — I phone my father every week."
    ],
    [
     "پخوا به موږ په کلي کې اوسېدو، اوس په ښار کې ژوند کوو.",
     "pəxwā ba muẓ̌ pə kəli ke osedu, os pə ṣ̌ār ke žwand kawu — We used to live in a village; now we live in the city."
    ]
   ],
   "drills": [
    [
     "often: زه ___ په بس کې کار ته ځم",
     [
      "اکثرا"
     ]
    ],
    [
     "always: هغه ___ په خپل وخت کار ته راځي",
     [
      "تل"
     ]
    ],
    [
     "sometimes: ___ وختونه",
     [
      "ځینې"
     ]
    ],
    [
     "used to (past habit marker): پخوا ___ موږ په کلي کې اوسېدو",
     [
      "به"
     ]
    ],
    [
     "formerly (the opposite of اوس): ___",
     [
      "پخوا"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "پخوا او اوس",
   "lines": [
    [
     "A",
     "ته اوس هم په کلي کې اوسېږې؟",
     "ta os ham pə kəli ke oseẓ̌e? — Do you still live in the village?"
    ],
    [
     "B",
     "نه، پخوا به موږ په کلي کې اوسېدو، اوس په ښار کې ژوند کوو.",
     "na, pəxwā ba muẓ̌ pə kəli ke osedu, os pə ṣ̌ār ke žwand kawu — No, we used to live in the village; now we live in the city."
    ],
    [
     "A",
     "کار ته څنګه ځې؟",
     "kār ta tsənga dze? — How do you get to work?"
    ],
    [
     "B",
     "زه اکثرا په بس کې کار ته ځم، خو ځینې وختونه پیاده ځم.",
     "za aksaran pə bas ke kār ta dzəm, xo dzine waxtuna pyāda dzəm — I often go to work by bus, but sometimes I walk."
    ],
    [
     "A",
     "کلي ته هم ځې؟",
     "kəli ta ham dze? — Do you go to the village too?"
    ],
    [
     "B",
     "هو، زه هره اونۍ کلي ته ځم. پلار مې هلته اوسېږي.",
     "ho, za hara uṇəy kəli ta dzəm. plār me halta oseẓ̌i — Yes, I go to the village every week. My father lives there."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live now?",
     "a": [
      "in the city",
      "the city"
     ]
    },
    {
     "q": "How often does B go to the village?",
     "a": [
      "every week",
      "weekly"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "زیاتوالی، یوازېتوب، اړتیا: abstract nouns",
  "goal": "Turn adjectives and statements into abstract nouns to write about social problems, their causes and effects.",
  "can": [
   "Form nouns with -والی: زیاتوالی، لوړوالی، نابرابروالی",
   "Form nouns with -توب and -تیا: یوازېتوب، اړتیا",
   "Use an abstract noun as the subject: د نفوس زیاتوالی …"
  ],
  "words": [
   [
    "زیاتوالی",
    "increase; growth",
    "n",
    "ziyātwālay"
   ],
   [
    "لوړوالی",
    "height; rise",
    "n",
    "lwaṛwālay"
   ],
   [
    "ورته والی",
    "similarity",
    "n",
    "wərta wālay"
   ],
   [
    "نابرابروالی",
    "inequality",
    "n",
    "nābarābarwālay"
   ],
   [
    "یوازېتوب",
    "loneliness",
    "n",
    "yawāzetob"
   ],
   [
    "ننګونه",
    "challenge",
    "n",
    "nangona"
   ],
   [
    "کمښت",
    "shortage",
    "n",
    "kamṣ̌t"
   ],
   [
    "اړتیا",
    "need",
    "n",
    "aṛtyā"
   ],
   [
    "لامل",
    "cause",
    "n",
    "lāmal"
   ],
   [
    "نفوس",
    "population",
    "n",
    "nufus"
   ],
   [
    "ترمنځ",
    "between",
    "prep",
    "tərmandz"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns: زیاتوالی، یوازېتوب، اړتیا",
   "summary": "Turn adjectives into nouns with -والی, -توب and -تیا: زیات (much) gives زیاتوالی (increase), as in د نفوس زیاتوالی (population growth).",
   "body": [
    "**-والی** turns an adjective into a masculine abstract noun: *زیات* (much, more) → **زیاتوالی** (increase), *لوړ* (high) → **لوړوالی** (height, rise), *ورته* (similar) → **ورته والی** (similarity), *نابرابر* (unequal) → **نابرابروالی** (inequality). Corpus: *په هرصورت، نابرابروالی د پخوا په پرتله خورا لوړ شو* (however, inequality became even greater than before).",
    "**-توب** and **-تیا** make other abstract nouns: *یوازې* (alone) → **یوازېتوب** (loneliness), as in the course dialogue *د یوازېتوب په اړه څه؟*; *اړ* (in need) → **اړتیا** (need), as in the corpus *د معالج باغونو اړتیا او علاقه* (the need for and interest in therapeutic gardens). *کم* (little) gives **کمښت** (shortage).",
    "**Why nominalise?** An abstract noun turns a whole statement into the subject of a new sentence, which is typical of written Pashto. *د ښارونو نفوس زیات شوی دی* (the cities’ population has grown) becomes *د نفوس زیاتوالی نوې ننګونې رامنځته کړې دي* (population growth has created new challenges). What grows is linked with **د**: *د کرایې زیاتوالی* (the increase in rent).",
    "**Agreement**: each noun keeps its own gender. Nouns in *-والی* are masculine: *نابرابروالی هم لوړ شوی دی* (inequality has also risen). *ننګونه* is feminine, so its plural takes feminine agreement: *ننګونې … رامنځته کړې دي*."
   ],
   "ex": [
    [
     "په هرصورت، نابرابروالی د پخوا په پرتله خورا لوړ شو.",
     "pə harsurat, nābarābarwālay də pəxwā pə partala xorā lwaṛ šo — However, inequality became even greater than before."
    ],
    [
     "د نفوس زیاتوالی نوې ننګونې رامنځته کړې دي.",
     "də nufus ziyātwālay nawe nangone rāmandzta kṛe di — Population growth has created new challenges."
    ],
    [
     "د کورونو کمښت او د کرایې لوړوالی دوه لویې ستونزې دي.",
     "də koruno kamṣ̌t aw də kirāye lwaṛwālay dwa loye stunze di — The shortage of houses and high rents are two big problems."
    ],
    [
     "د ښار او کلي ترمنځ نابرابروالی هم لوړ شوی دی.",
     "də ṣ̌ār aw kəli tərmandz nābarābarwālay ham lwaṛ šəway day — Inequality between town and village has also grown."
    ],
    [
     "په وروستي کلونو کې د معالج باغونو اړتیا او علاقه په ګړندۍ توګه وده کوي.",
     "pə wrusti kaluno ke də muʿālij bāğuno aṛtyā aw alāqa pə gaṛandəy toga wada kawi — In recent years the need and interest of therapeutic gardens have been increasingly rising."
    ]
   ],
   "drills": [
    [
     "increase (زیات + -والی): ___",
     [
      "زیاتوالی"
     ]
    ],
    [
     "height, rise (لوړ + -والی): ___",
     [
      "لوړوالی"
     ]
    ],
    [
     "inequality (نابرابر + -والی): ___",
     [
      "نابرابروالی"
     ]
    ],
    [
     "loneliness (یوازې + -توب): ___",
     [
      "یوازېتوب"
     ]
    ],
    [
     "shortage (from کم): ___",
     [
      "کمښت"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "کرایه بیا لوړه شوې ده",
   "lines": [
    [
     "A",
     "کرایه بیا لوړه شوې ده.",
     "kirāya byā lwaṛa šəwe da — The rent has gone up again."
    ],
    [
     "B",
     "هو، د کرایې زیاتوالی د ټولو لپاره ستونزه ده.",
     "ho, də kirāye ziyātwālay də ṭolo lpāra stunza da — Yes, the rise in rent is a problem for everyone."
    ],
    [
     "A",
     "زما په اند د دې لامل د نفوس زیاتوالی دی.",
     "zmā pə and də de lāmal də nufus ziyātwālay day — In my view the cause is population growth."
    ],
    [
     "B",
     "ریښتیا ده، خو د کورونو کمښت هم یو لامل دی.",
     "rixtyā da, xo də koruno kamṣ̌t ham yaw lāmal day — True, but the shortage of houses is also a cause."
    ],
    [
     "A",
     "د ښار او کلي ترمنځ نابرابروالی هم لوړ شوی دی.",
     "də ṣ̌ār aw kəli tərmandz nābarābarwālay ham lwaṛ šəway day — Inequality between town and village has also grown."
    ],
    [
     "B",
     "هو، ځکه خو ډېر خلک ښار ته راځي.",
     "ho, dzəka xo ḍer xalk ṣ̌ār ta rādzi — Yes, that is why so many people come to the city."
    ]
   ],
   "qs": [
    {
     "q": "What does A think causes the rise in rent?",
     "a": [
      "population growth",
      "the growing population"
     ]
    },
    {
     "q": "What other cause does B add?",
     "a": [
      "the shortage of houses",
      "housing shortage"
     ]
    }
   ]
  },
  "text": {
   "title": "د ښارونو وده",
   "kind": "Article",
   "paras": [
    [
     "په وروستي کلونو کې د ښارونو نفوس په ګړندۍ توګه زیات شوی دی. ډېر خلک له کلیو څخه ښارونو ته راځي.",
     "pə wrusti kaluno ke də ṣ̌āruno nufus pə gaṛandəy toga ziyāt šəway day. ḍer xalk la kalyo tsxa ṣ̌āruno ta rādzi — In recent years the population of the cities has grown quickly. Many people come from the villages to the cities."
    ],
    [
     "د نفوس زیاتوالی نوې ننګونې رامنځته کړې دي. د کورونو کمښت او د کرایې لوړوالی دوه لویې ستونزې دي.",
     "də nufus ziyātwālay nawe nangone rāmandzta kṛe di. də koruno kamṣ̌t aw də kirāye lwaṛwālay dwa loye stunze di — Population growth has created new challenges. The shortage of houses and high rents are two big problems."
    ],
    [
     "د ښار او کلي ترمنځ نابرابروالی هم لوړ شوی دی. له دې امله حکومت باید د کلیو پرمختګ ته پام وکړي.",
     "də ṣ̌ār aw kəli tərmandz nābarābarwālay ham lwaṛ šəway day. la de amala hukūmat bāyad də kalyo parmaxtag ta pām wəkṛi — Inequality between town and village has also grown. Therefore the government should pay attention to the development of the villages."
    ]
   ],
   "qs": [
    {
     "q": "Where do many people move from?",
     "a": [
      "from the villages",
      "villages"
     ]
    },
    {
     "q": "Which two problems does the article name?",
     "a": [
      "housing shortage and high rents",
      "shortage of houses and high rent"
     ]
    },
    {
     "q": "What should the government do?",
     "a": [
      "pay attention to village development",
      "develop the villages"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about a problem in your town or city: what the problem is, what causes it, and what should be done about it.",
   "sub": "A good answer uses two or three abstract nouns (زیاتوالی، کمښت، لوړوالی، نابرابروالی) as subjects, names a cause with لامل, and ends with a recommendation using باید.",
   "use": [
    "زیاتوالی",
    "کمښت",
    "لامل"
   ],
   "model": [
    "زموږ په ښار کې د نفوس زیاتوالی یوه لویه ستونزه ده. ډېر خلک له کلیو څخه ښار ته راځي. له دې امله د کورونو کمښت شته او کرایه بیا لوړه شوې ده. زما په اند د دې ستونزې لامل د ښار او کلي ترمنځ نابرابروالی دی. حکومت باید د کلیو پرمختګ ته پام وکړي.",
    "It names the problem, its effects and its cause with abstract nouns, then closes with a recommendation using باید."
   ]
  }
 },
 {
  "level": "B2",
  "title": "سپارښتنه یې وکړه چې …: reporting advice, requests and thoughts",
  "goal": "Report what people advised, asked you to do, or thought.",
  "can": [
   "Report advice with سپارښتنه وکړه چې + باید",
   "Report requests with له … وغوښتل چې + subjunctive",
   "Report thoughts with فکر کاوه چې"
  ],
  "words": [
   [
    "سپارښتنه",
    "recommendation; advice",
    "n",
    "spāṛəṣ̌tana"
   ],
   [
    "وغوښتل",
    "asked for; wanted (past)",
    "v",
    "wəğuṣ̌təl"
   ],
   [
    "فکر کاوه",
    "was thinking; thought",
    "phrase",
    "fikr kāwə"
   ],
   [
    "مدیر",
    "manager",
    "n",
    "mudir"
   ],
   [
    "پروژه",
    "project",
    "n",
    "proža"
   ],
   [
    "بشپړ",
    "complete",
    "adj",
    "bašpəṛ"
   ],
   [
    "نظر",
    "opinion; view",
    "n",
    "nazar"
   ],
   [
    "مخالفت",
    "opposition; disagreement",
    "n",
    "muxālifat"
   ],
   [
    "مرسته",
    "help",
    "n",
    "marasta"
   ],
   [
    "یو ځای",
    "together",
    "phrase",
    "yaw dzāy"
   ]
  ],
  "grammar": {
   "title": "Reporting advice, requests and thoughts",
   "summary": "Report advice with سپارښتنه وکړه چې + باید, requests with له … وغوښتل چې, and thoughts with فکر کاوه چې: مدیر له موږ وغوښتل چې پروژه بشپړه کړو (the manager asked us to finish the project).",
   "body": [
    "**Advice**: **سپارښتنه وکړه** (recommended) + **چې** + **باید** and the subjunctive: *ډاکټر سپارښتنه وکړه چې باید ډېرې اوبه وڅښئ* (the doctor recommended that you drink plenty of water). The corpus has *… سپارښتنه يې وکړه چې د اوبو دا بند بايد له منځه يوړل شي* (he recommended that the dam should be torn down).",
    "**Requests**: **له** + the person + **وغوښتل** (asked, wanted) + **چې** + the subjunctive: *مدیر له موږ وغوښتل چې پروژه تر جمعې پورې بشپړه کړو* (the manager asked us to finish the project by Friday). The subjunctive (*بشپړه کړو*, *مرسته وکړم*) shows that the action was wanted, not yet done.",
    "**Thoughts**: the imperfective past **فکر کاوه** (was thinking, thought) reports a belief that may have turned out wrong: *ما فکر کاوه چې ته به نه راځې* (I thought you weren’t going to come). As with reported speech, the original tense stays: *به نه راځې* is what the speaker thought at the time.",
    "**Reported disagreement**: *له … سره مخالفت څرګند کړ* (expressed disagreement with): *بل کتونکي له دې نظر سره مخالفت څرګند کړ* (another observer disagreed with this view). The doer is in the ergative, as with every transitive past."
   ],
   "ex": [
    [
     "ډاکټر سپارښتنه وکړه چې باید ډېرې اوبه وڅښئ.",
     "ḍākṭar spāṛəṣ̌tana wəkṛa če bāyad ḍere obə wətsṣ̌əy — The doctor recommended that you drink plenty of water."
    ],
    [
     "مدیر له موږ وغوښتل چې پروژه تر جمعې پورې بشپړه کړو.",
     "mudir la muẓ̌ wəğuṣ̌təl če proža tər jume pore bašpəṛa kṛu — The manager asked us to finish the project by Friday."
    ],
    [
     "ما فکر کاوه چې ته به نه راځې.",
     "mā fikr kāwə če ta ba na rādze — I thought you weren’t going to come."
    ],
    [
     "هغې له ما وغوښتل چې ورسره مرسته وکړم.",
     "hağe la mā wəğuṣ̌təl če warsara marasta wəkṛəm — She asked me to help her."
    ],
    [
     "بل کتونکي له دې نظر سره مخالفت څرګند کړ او سپارښتنه يې وکړه چې د اوبو دا بند بايد له منځه يوړل شي.",
     "bəl katunki la de nazar sara muxālifat tsərgand kaṛ aw spāṛəṣ̌tana ye wəkṛa če də obo dā band bāyad la mandza yowṛəl ši — Another observer disagreed and he recommended that the dam should be torn down."
    ]
   ],
   "drills": [
    [
     "recommended: ___ یې وکړه چې",
     [
      "سپارښتنه"
     ]
    ],
    [
     "asked us: مدیر له موږ ___ چې پروژه بشپړه کړو",
     [
      "وغوښتل"
     ]
    ],
    [
     "I thought: ما فکر ___ چې ته به نه راځې",
     [
      "کاوه"
     ]
    ],
    [
     "should (in reported advice): … چې ___ ډېرې اوبه وڅښئ",
     [
      "باید"
     ]
    ],
    [
     "disagreement: له دې نظر سره ___ څرګند کړ",
     [
      "مخالفت"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "مدیر څه وویل؟",
   "lines": [
    [
     "A",
     "مدیر څه وویل؟",
     "mudir tsə wəwayəl? — What did the manager say?"
    ],
    [
     "B",
     "مدیر له موږ وغوښتل چې پروژه تر جمعې پورې بشپړه کړو.",
     "mudir la muẓ̌ wəğuṣ̌təl če proža tər jume pore bašpəṛa kṛu — The manager asked us to finish the project by Friday."
    ],
    [
     "A",
     "ما فکر کاوه چې موږ نور وخت لرو.",
     "mā fikr kāwə če muẓ̌ nor waxt laru — I thought we had more time."
    ],
    [
     "B",
     "ما هم داسې فکر کاوه، خو هغه وویل چې وخت نشته.",
     "mā ham dāse fikr kāwə, xo hağa wəwayəl če waxt nəšta — So did I, but he said there is no time."
    ],
    [
     "A",
     "هغه څه سپارښتنه وکړه؟",
     "hağa tsə spāṛəṣ̌tana wəkṛa? — What did he recommend?"
    ],
    [
     "B",
     "سپارښتنه یې وکړه چې باید ټول یو ځای کار وکړو.",
     "spāṛəṣ̌tana ye wəkṛa če bāyad ṭol yaw dzāy kār wəkṛu — He recommended that we should all work together."
    ]
   ],
   "qs": [
    {
     "q": "By when must the project be finished?",
     "a": [
      "by Friday",
      "Friday"
     ]
    },
    {
     "q": "What did the manager recommend?",
     "a": [
      "that they all work together",
      "work together"
     ]
    }
   ]
  }
 }
]);
