import { advBlock } from './_adv.js';

// Wolof B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_WO_2 = advBlock('wo', 37, [
 {
  "level": "A1",
  "title": "Dem ak dikk: getting around",
  "goal": "Name the means of transport and say how people travel by road and water.",
  "can": [
   "I can say dem ak dikk for going and coming.",
   "I can name woto (car), saxaar (train) and gaal (boat).",
   "I can say where or how people travel with ci."
  ],
  "words": [
   [
    "dikk",
    "to come",
    "v"
   ],
   [
    "woto",
    "car",
    "n"
   ],
   [
    "saxaar",
    "train",
    "n"
   ],
   [
    "bato",
    "boat, ship",
    "n"
   ],
   [
    "bërëb",
    "place, site",
    "n"
   ],
   [
    "wër",
    "visit, go around",
    "v"
   ],
   [
    "diis",
    "heavy",
    "adj"
   ],
   [
    "tukki",
    "trip, travel",
    "n"
   ],
   [
    "yoon",
    "road, way",
    "n"
   ]
  ],
  "grammar": {
   "title": "Dem ak dikk: transport words and ak",
   "summary": "Say Indil nañu saxaar gi, woto wi (It has brought us the train, the car).",
   "body": [
    "The little word **ak** joins two words: **dem ak dikk** means going and coming, that is, travel to and fro. You can see it in “Amulwoon dem ak dikk bu diis ci yoon bi” (there was no heavy traffic on the road).",
    "Transport nouns take the article after them, as you learned in the first units: **saxaar gi** (the train) and **woto wi** (the car) in “Indil nañu saxaar gi, woto wi, ak yeneen xeeti dem ak dikk yu bare”. Here **ak** also joins the last item in the list.",
    "The word **ci** shows where or how: **ci yoon bi** (on the road) and **ci gaal ci dex ga** (by boat on the lake). **Yu bari** and **yu bare** both follow a noun and mean many: **yoonu saxar yu bari** (many railways)."
   ],
   "ex": [
    [
     "Indil nañu saxaar gi, woto wi, ak yeneen xeeti dem ak dikk yu bare.",
     "It has brought us the train, the car, and many other transportation devices."
    ],
    [
     "Amulwoon dem ak dikk bu diis ci yoon bi, ci benneen yoonu dëkk bi.",
     "There were no heavy traffic delays reported on the beltway, the city's alternate route."
    ],
    [
     "Yoonu saxar yu bari tabax nañu ko ci Angalteer ci téél ci 16eelu xarnu bi.",
     "Wagonways were built in England as early as the 16th Century."
    ],
    [
     "Ab wër ci bërëb ba, mënees na ko booleek ab tukki ci gaal ci dex ga.",
     "A visit to the site can be conveniently combined with a boat trip to the lake."
    ],
    [
     "Wat gàal moy banneex réew ca Finlaand, benn gàal ngir juróom ñaar wala juróom ñetti nit yu nekk.",
     "Boating is a national pastime in Finland, with a boat to every seven or eight people."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: It has brought us the train, the car, and many other transportation devices.",
     [
      "Indil nañu saxaar gi, woto wi, ak yeneen xeeti dem ak dikk yu bare."
     ]
    ],
    [
     "Say in Wolof: There were no heavy traffic delays on the beltway, the city's alternate route.",
     [
      "Amulwoon dem ak dikk bu diis ci yoon bi, ci benneen yoonu dëkk bi."
     ]
    ],
    [
     "Say in Wolof: Wagonways were built in England as early as the 16th Century.",
     [
      "Yoonu saxar yu bari tabax nañu ko ci Angalteer ci téél ci 16eelu xarnu bi."
     ]
    ],
    [
     "Say in Wolof: A visit to the site can be combined with a boat trip to the lake.",
     [
      "Ab wër ci bërëb ba, mënees na ko booleek ab tukki ci gaal ci dex ga."
     ]
    ],
    [
     "Say in Wolof: Boating is a national pastime in Finland, with a boat to every seven or eight people.",
     [
      "Wat gàal moy banneex réew ca Finlaand, benn gàal ngir juróom ñaar wala juróom ñetti nit yu nekk."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "On the road",
   "lines": [
    [
     "A",
     "Amulwoon dem ak dikk bu diis ci yoon bi, ci benneen yoonu dëkk bi.",
     "There were no heavy traffic delays reported on the beltway, the city's alternate route."
    ],
    [
     "B",
     "Indil nañu saxaar gi, woto wi, ak yeneen xeeti dem ak dikk yu bare.",
     "It has brought us the train, the car, and many other transportation devices."
    ],
    [
     "A",
     "Yoonu saxar yu bari tabax nañu ko ci Angalteer ci téél ci 16eelu xarnu bi.",
     "Wagonways were built in England as early as the 16th Century."
    ],
    [
     "B",
     "Wat gàal moy banneex réew ca Finlaand, benn gàal ngir juróom ñaar wala juróom ñetti nit yu nekk.",
     "Boating is a national pastime in Finland, with a boat to every seven or eight people."
    ],
    [
     "A",
     "Ab wër ci bërëb ba, mënees na ko booleek ab tukki ci gaal ci dex ga.",
     "A visit to the site can be conveniently combined with a boat trip to the lake."
    ],
    [
     "B",
     "Yoon yu bato yi aak gaal yi mën a jaar mën nañu doon tem bu baax ngir tëral ci ay wakaans.",
     "Inland waterways can be a good theme to base a holiday around."
    ]
   ],
   "qs": [
    {
     "q": "What kinds of transport does speaker B list?",
     "a": [
      "The train, the car and many other kinds",
      "train and car"
     ]
    },
    {
     "q": "Where were wagonways built?",
     "a": [
      "In England",
      "England"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences about how people travel where you live or where you have been: by road, by train or by boat. Say what has been built and where people go. Use the words from this unit and the sentence patterns you have met.",
   "sub": "A good answer names two or three kinds of transport and says where or how people travel, using ak and ci.",
   "use": [
    "woto",
    "tukki"
   ],
   "model": [
    "Indil nañu saxaar gi, woto wi, ak yeneen xeeti dem ak dikk yu bare. Yoonu saxar yu bari tabax nañu ko ci Angalteer ci téél ci 16eelu xarnu bi. Wat gàal moy banneex réew ca Finlaand, benn gàal ngir juróom ñaar wala juróom ñetti nit yu nekk. Ab wër ci bërëb ba, mënees na ko booleek ab tukki ci gaal ci dex ga.",
    "The model names the train and car, says what was built, and ends with a boat trip using ci and ak."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal register: official announcements with dina and dinañu",
  "goal": "Read and say announcements about what an organisation or a group will do.",
  "can": [
   "I can say what a named person or place will do with dina.",
   "I can say what they will do with dinañu and what is set to happen with dina ñu.",
   "I can tell the formal announcement register from first-person dinaa."
  ],
  "words": [
   [
    "dalal",
    "to host",
    "v"
   ],
   [
    "ubbité",
    "opening",
    "n"
   ],
   [
    "jongaante",
    "event, contest",
    "n"
   ],
   [
    "siixal",
    "to post, publish",
    "v"
   ],
   [
    "askan",
    "people, public",
    "n"
   ],
   [
    "payoor",
    "fee",
    "n"
   ],
   [
    "njàng",
    "study, learning",
    "n"
   ],
   [
    "déllusi",
    "to return",
    "v"
   ],
   [
    "olimpiku",
    "Olympic",
    "adj"
   ],
   [
    "pexe",
    "method",
    "n"
   ],
   [
    "nekk",
    "to be",
    "v"
   ]
  ],
  "grammar": {
   "title": "Official announcements: dina and dinañu",
   "summary": "Say Pékin dina dalal feet ubbité bi (Beijing will host the opening ceremony).",
   "body": [
    "In everyday speech you use **dinaa** for what you will do. When a news report or an official notice says what a named place or organisation will do, the subject comes first and **dina** follows it: **Pékin dina dalal feet ubbité bi** (Beijing will host the opening ceremony).",
    "For a group the form is **dinañu**: **dinañu ko siixal ci dalub web askan wi** (they will post it on a public website) and **dinañu la wax li am** (they will tell you what happened). The small word **ko** (it) and **la** (you) come between dinañu and the verb.",
    "A different shape is **dina ñu**, followed by a verb of change: **Golf ak rugby dina ñu déllusi ci Olympic Games** (golf and rugby are set to return). The glosses of these sentences come from news and official reports, so this is the register of announcements; for yourself you keep dinaa."
   ],
   "ex": [
    [
     "Pékin dina dalal feet ubbité bi ak tëjbi, dina dalal itam jongaante indoor ice.",
     "Beijing will host the opening and closing ceremonies and the indoor ice events."
    ],
    [
     "Ngir weccit bu bariwul yenn xale dinañu la wax li am.",
     "For a few pennies some children will tell you the story."
    ],
    [
     "Faram facce ci lu tukke ci pexe yi dinañu ko siixal ci dalub web askan wi.",
     "The result of plotting analysis will be posted to a public website."
    ],
    [
     "Ci lu wër dina am, ay payoor yu nuy laaj ngir bokk ci tërëlinu njàng.",
     "Typically there will be a tuition fee to enroll in these educational programs."
    ],
    [
     "Golf ak rugby dina ñu déllusi ci Olympic Games.",
     "Both golf and rugby are set to return to the Olympic Games."
    ],
    [
     "Tokyo dina nekk mbenum dëkku Asi bu dalal ñaari olimpiku tàngoor, dalal po yi ci 1964.",
     "Tokyo will be the only Asian city to have hosted two summer Olympics, having hosted the games in 1964."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: Beijing will host the opening and closing ceremonies and the indoor ice events.",
     [
      "Pékin dina dalal feet ubbité bi ak tëjbi, dina dalal itam jongaante indoor ice."
     ]
    ],
    [
     "Say in Wolof: For a few pennies some children will tell you the story.",
     [
      "Ngir weccit bu bariwul yenn xale dinañu la wax li am."
     ]
    ],
    [
     "Say in Wolof: The result of plotting analysis will be posted to a public website.",
     [
      "Faram facce ci lu tukke ci pexe yi dinañu ko siixal ci dalub web askan wi."
     ]
    ],
    [
     "Say in Wolof: Typically there will be a tuition fee to enroll in these educational programs.",
     [
      "Ci lu wër dina am, ay payoor yu nuy laaj ngir bokk ci tërëlinu njàng."
     ]
    ],
    [
     "Say in Wolof: Both golf and rugby are set to return to the Olympic Games.",
     [
      "Golf ak rugby dina ñu déllusi ci Olympic Games."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The announcement",
   "lines": [
    [
     "A",
     "Pékin dina dalal feet ubbité bi ak tëjbi, dina dalal itam jongaante indoor ice.",
     "Beijing will host the opening and closing ceremonies and the indoor ice events."
    ],
    [
     "B",
     "Ci lu wër dina am, ay payoor yu nuy laaj ngir bokk ci tërëlinu njàng.",
     "Typically there will be a tuition fee to enroll in these educational programs."
    ],
    [
     "A",
     "Faram facce ci lu tukke ci pexe yi dinañu ko siixal ci dalub web askan wi.",
     "The result of plotting analysis will be posted to a public website."
    ],
    [
     "B",
     "Golf ak rugby dina ñu déllusi ci Olympic Games.",
     "Both golf and rugby are set to return to the Olympic Games."
    ],
    [
     "A",
     "Ngir weccit bu bariwul yenn xale dinañu la wax li am.",
     "For a few pennies some children will tell you the story."
    ],
    [
     "B",
     "Tokyo dina nekk mbenum dëkku Asi bu dalal ñaari olimpiku tàngoor, dalal po yi ci 1964.",
     "Tokyo will be the only Asian city to have hosted two summer Olympics, having hosted the games in 1964."
    ]
   ],
   "qs": [
    {
     "q": "What will be posted on a public website?",
     "a": [
      "The result of the analysis",
      "analysis result"
     ]
    },
    {
     "q": "What will golf and rugby do?",
     "a": [
      "Return to the Olympic Games",
      "return to the Olympics"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news announcement that Beijing will host the opening and closing ceremonies of the games, with the place as subject.",
    "criteria": [
     "Puts the place first as the subject",
     "Uses the announcement future form after the subject"
    ],
    "model": [
     "Pékin dina dalal feet ubbité bi ak tëjbi, dina dalal itam jongaante indoor ice.",
     "Beijing will host the opening and closing ceremonies and the indoor ice events."
    ],
    "evidence": [
     "Pékin dina dalal feet ubbité bi ak tëjbi, dina dalal itam jongaante indoor ice.",
     "Beijing will host the opening and closing ceremonies and the indoor ice events."
    ]
   },
   {
    "prompt": "You are writing an official notice that the results of the analysis will be posted on a public website by the people responsible.",
    "criteria": [
     "Uses the announcement future form for a group",
     "Says the results will be posted publicly"
    ],
    "model": [
     "Faram facce ci lu tukke ci pexe yi dinañu ko siixal ci dalub web askan wi.",
     "The result of plotting analysis will be posted to a public website."
    ],
    "evidence": [
     "Faram facce ci lu tukke ci pexe yi dinañu ko siixal ci dalub web askan wi.",
     "The result of plotting analysis will be posted to a public website."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: written advice with -al and -l",
  "goal": "Give and read written advice and warnings addressed to the reader.",
  "can": [
   "I can read commands ending in -al or -l such as gëmal and nangul.",
   "I can say what you must do with danga wara and da nga wara.",
   "I can recognise the formal, written voice of guidebooks and notices."
  ],
  "words": [
   [
    "gëmal",
    "believe, rest assured",
    "v"
   ],
   [
    "nangul",
    "obey, accept",
    "v"
   ],
   [
    "bàyyil",
    "leave, pay (bàyyil xel: pay attention)",
    "v"
   ],
   [
    "jëllël",
    "take",
    "v"
   ],
   [
    "digal",
    "advice, order",
    "n"
   ],
   [
    "gindikaay",
    "sign",
    "n"
   ],
   [
    "palas",
    "place, booking",
    "n"
   ],
   [
    "saytu",
    "check, survey",
    "v"
   ],
   [
    "wutal",
    "look for, seek",
    "v"
   ],
   [
    "baar",
    "bar",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal advice: commands in -al and -l",
   "summary": "Say Gëmal ni sunu yoonalin mi ngi ciy def kemtalaayu kàttan (rest assured that our system is working).",
   "body": [
    "Guidebooks and notices speak to the reader with short commands. In these sentences the verb ends in **-al** or **-l**: **wutal** (look for, take), **gëmal** (rest assured), **jëllël** (take), **nangul** (obey) and **bàyyil** (leave). The example “Ba léegi, jëllël digal njiit yin, nangul bepp gindikaay, ak bàyyil xel ci yëgle yu am kaaraange” strings three of them together.",
    "**Bàyyil xel** is a fixed phrase for paying attention, as in “Bayyil xel: baar yu nekk ci gox yu ndàw yi duñuy faral di baax…” (beware: bars in small towns are not always good).",
    "The second way an advice text addresses you is with **danga wara** or **da nga wara** (you must): **danga wara jap palas ci ropalaan bi ak téléfon** (you must book by phone with the airline) and **da nga wara njëkka saytu barab bi** (you must first survey the scene).",
    "Both patterns belong to written, formal advice. For friendly everyday requests you keep the short commands you learned earlier."
   ],
   "ex": [
    [
     "Bu dee da nga yég ay mbir, wutal buntu defar suu wala smoothi:",
     "If you're feeling more adventurous, take the opportunity to juice or blend up some smoothies:"
    ],
    [
     "Dafa wey di wax, “Kaa bii dafa doy waar.Gëmal ni sunu yoonalin mi ngi ciy def kemtalaayu kàttan.”",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ],
    [
     "Ba léegi, jëllël digal njiit yin, nangul bepp gindikaay, ak bàyyil xel ci yëgle yu am kaaraange.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Bayyil xel: baar yu nekk ci gox yu ndàw yi duñuy faral di baax ngir ñiy wisit ci bitim réew ngir dem fa.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "Ak lu meenti xéw, danga wara jap palas ci ropalaan bi ak téléfon.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Ngir xool ki ci lóru da nga wara njëkka saytu barab bi ngir àar sa kaarànge.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "Ba léegi, jëllël digal njiit yin, nangul bepp gindikaay, ak bàyyil xel ci yëgle yu am kaaraange."
     ]
    ],
    [
     "Say in Wolof: In all cases, you must book by phone directly with the airline.",
     [
      "Ak lu meenti xéw, danga wara jap palas ci ropalaan bi ak téléfon."
     ]
    ],
    [
     "Say in Wolof: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Ngir xool ki ci lóru da nga wara njëkka saytu barab bi ngir àar sa kaarànge."
     ]
    ],
    [
     "Say in Wolof: Beware: small-town bars here are not always good places for the out-of-state visitor to hang out.",
     [
      "Bayyil xel: baar yu nekk ci gox yu ndàw yi duñuy faral di baax ngir ñiy wisit ci bitim réew ngir dem fa."
     ]
    ],
    [
     "Say in Wolof: If you're feeling more adventurous, take the opportunity to juice or blend up some smoothies:",
     [
      "Bu dee da nga yég ay mbir, wutal buntu defar suu wala smoothi:"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The advice",
   "lines": [
    [
     "A",
     "Ba léegi, jëllël digal njiit yin, nangul bepp gindikaay, ak bàyyil xel ci yëgle yu am kaaraange.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "B",
     "Ak lu meenti xéw, danga wara jap palas ci ropalaan bi ak téléfon.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "A",
     "Dafa wey di wax, “Kaa bii dafa doy waar.Gëmal ni sunu yoonalin mi ngi ciy def kemtalaayu kàttan.”",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ],
    [
     "B",
     "Ngir xool ki ci lóru da nga wara njëkka saytu barab bi ngir àar sa kaarànge.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "A",
     "Bayyil xel: baar yu nekk ci gox yu ndàw yi duñuy faral di baax ngir ñiy wisit ci bitim réew ngir dem fa.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "B",
     "Bu dee da nga yég ay mbir, wutal buntu defar suu wala smoothi:",
     "If you're feeling more adventurous, take the opportunity to juice or blend up some smoothies:"
    ]
   ],
   "qs": [
    {
     "q": "What must you do in all cases?",
     "a": [
      "Book by phone with the airline",
      "book by phone"
     ]
    },
    {
     "q": "What must you do first to check a victim?",
     "a": [
      "Survey the scene",
      "survey the scene first"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a guidebook sentence telling the reader that in all cases they must book by phone directly with the airline.",
    "criteria": [
     "Uses the written-advice phrase for you must",
     "Mentions booking by phone with the airline"
    ],
    "model": [
     "Ak lu meenti xéw, danga wara jap palas ci ropalaan bi ak téléfon.",
     "In all cases, you must book by phone directly with the airline."
    ],
    "evidence": [
     "Ak lu meenti xéw, danga wara jap palas ci ropalaan bi ak téléfon.",
     "In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "You are writing a guidebook sentence advising the reader to take advice from authorities, obey all signs and heed safety warnings, with short written commands.",
    "criteria": [
     "Uses short written commands ending in -l",
     "Includes taking advice and obeying signs"
    ],
    "model": [
     "Ba léegi, jëllël digal njiit yin, nangul bepp gindikaay, ak bàyyil xel ci yëgle yu am kaaraange.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    "evidence": [
     "Ba léegi, jëllël digal njiit yin, nangul bepp gindikaay, ak bàyyil xel ci yëgle yu am kaaraange.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal address: titles and names",
  "goal": "Name people with a title and read how colleagues address each other in formal writing.",
  "can": [
   "I can put Sëñ, Jàngalekat or Njiitu before a name.",
   "I can say that colleagues use a family name or a job title with woote ci seen sànt wala ci seen turu liggéey.",
   "I can describe formal work culture with toftalante."
  ],
  "words": [
   [
    "sëñ",
    "Mr, sir",
    "n"
   ],
   [
    "njiitu",
    "leader, head of",
    "n"
   ],
   [
    "sànt",
    "family name",
    "n"
   ],
   [
    "turu",
    "name of (tur)",
    "n"
   ],
   [
    "woote",
    "to call",
    "v"
   ],
   [
    "toftalante",
    "hierarchy",
    "n"
   ],
   [
    "taskati",
    "journalist",
    "n"
   ],
   [
    "wone",
    "to show, unveil",
    "v"
   ],
   [
    "xamxam",
    "knowledge",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal address: titles before names",
   "summary": "Say Sëñ Costelloo wax na ni … (Mr Costello said that …).",
   "body": [
    "In reports a person is named with a title placed before the name: **Sëñ Costelloo** (Mr Costello), **Jàngalekat Pamela Ferguson** (Professor Pamela Ferguson) and **Njiitu Apple Steve Jobs** (Apple CEO Steve Jobs). The verb then follows the name: **wax na ni** (said that), **bind na** (wrote) and **wone na** (showed).",
    "A job can also stand as a descriptive phrase after the name, as in “Danielle Lantagne, bénn borom xamxamu UN ci fébar bi, waxnani…” (Danielle Lantagne, a UN expert on the disease, stated…).",
    "One sentence describes how workers address each other: **dagnuy woote ci seen sànt wala ci sen turu liggéey** (they call each other by their family names or by job titles). Using a family name or title is the formal choice, and the English gloss presents it as business practice.",
    "Another sentence calls Japanese work culture hierarchical and formal with **mbiru toftalante**. Use titles when you write about people in official, news or business contexts."
   ],
   "ex": [
    [
     "Sëñ Costelloo wax na ni su defar puwaar nikeleyeer nekkee lu baax ci koom-koom bi, Ostaraali war na wey diko jëfandikoo.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "Jàngalekat Pamela Ferguson mu nekk ci Daara ju kawe joojule di Dundee bind na “Taskati xibaar yi dañoo niroog kuy dox ci buum gu wóorul su ñu siiwalee nataal ak yeneeni ñi ñu duut baaraam.”",
     "Professor Pamela Ferguson of the University of Dundee notes \"journalists do seem to be walking a dangerous line if publishing photos etc of suspects.\""
    ],
    [
     "Njiitu Apple Steve Jobs wone na jumtukaay yéeg ci kaw tribune bi ba noppi genne iPhone bi ci poosu jiinam.",
     "Apple CEO Steve Jobs unveiled the device by walking onto the stage and taking the iPhone out of his jeans pocket."
    ],
    [
     "West moy yere liggéeykay bignuy gena jefandiko, ci sen biir, nàttangoo yi dagnuy woote ci seen sànt wala ci sen turu liggéey.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    [
     "Cosaanu liggéey Japon mo gëna tegu ci mbiru toftalante, lolu wutée na lool ak li réewu tubaab yi xam.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to."
    ],
    [
     "Danielle Lantagne, bénn borom xamxamu UN ci fébar bi, waxnani saytukatu jam yi ñoo indi féebar bi.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "Sëñ Costelloo wax na ni su defar puwaar nikeleyeer nekkee lu baax ci koom-koom bi, Ostaraali war na wey diko jëfandikoo."
     ]
    ],
    [
     "Say in Wolof: Apple CEO Steve Jobs unveiled the device by walking onto the stage and taking the iPhone out of his jeans pocket.",
     [
      "Njiitu Apple Steve Jobs wone na jumtukaay yéeg ci kaw tribune bi ba noppi genne iPhone bi ci poosu jiinam."
     ]
    ],
    [
     "Say in Wolof: Suits are standard business attire, and coworkers call each other by their family names or by job titles.",
     [
      "West moy yere liggéeykay bignuy gena jefandiko, ci sen biir, nàttangoo yi dagnuy woote ci seen sànt wala ci sen turu liggéey."
     ]
    ],
    [
     "Say in Wolof: Japanese work culture is more hierarchical and formal that what Westerners may be used to.",
     [
      "Cosaanu liggéey Japon mo gëna tegu ci mbiru toftalante, lolu wutée na lool ak li réewu tubaab yi xam."
     ]
    ],
    [
     "Say in Wolof: Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers.",
     [
      "Danielle Lantagne, bénn borom xamxamu UN ci fébar bi, waxnani saytukatu jam yi ñoo indi féebar bi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At work",
   "lines": [
    [
     "A",
     "West moy yere liggéeykay bignuy gena jefandiko, ci sen biir, nàttangoo yi dagnuy woote ci seen sànt wala ci sen turu liggéey.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    [
     "B",
     "Cosaanu liggéey Japon mo gëna tegu ci mbiru toftalante, lolu wutée na lool ak li réewu tubaab yi xam.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to."
    ],
    [
     "A",
     "Sëñ Costelloo wax na ni su defar puwaar nikeleyeer nekkee lu baax ci koom-koom bi, Ostaraali war na wey diko jëfandikoo.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "B",
     "Njiitu Apple Steve Jobs wone na jumtukaay yéeg ci kaw tribune bi ba noppi genne iPhone bi ci poosu jiinam.",
     "Apple CEO Steve Jobs unveiled the device by walking onto the stage and taking the iPhone out of his jeans pocket."
    ],
    [
     "A",
     "Danielle Lantagne, bénn borom xamxamu UN ci fébar bi, waxnani saytukatu jam yi ñoo indi féebar bi.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "B",
     "Jàngalekat Pamela Ferguson mu nekk ci Daara ju kawe joojule di Dundee bind na “Taskati xibaar yi dañoo niroog kuy dox ci buum gu wóorul su ñu siiwalee nataal ak yeneeni ñi ñu duut baaraam.”",
     "Professor Pamela Ferguson of the University of Dundee notes \"journalists do seem to be walking a dangerous line if publishing photos etc of suspects.\""
    ]
   ],
   "qs": [
    {
     "q": "How do coworkers call each other?",
     "a": [
      "By family name or job title",
      "family names or job titles"
     ]
    },
    {
     "q": "Who unveiled the iPhone?",
     "a": [
      "Steve Jobs",
      "Apple CEO Steve Jobs"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report quoting Mr Costello on nuclear power, naming him with his title before the name.",
    "criteria": [
     "Puts the title before the name",
     "Follows the name with the reporting verb"
    ],
    "model": [
     "Sëñ Costelloo wax na ni su defar puwaar nikeleyeer nekkee lu baax ci koom-koom bi, Ostaraali war na wey diko jëfandikoo.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "Sëñ Costelloo wax na ni su defar puwaar nikeleyeer nekkee lu baax ci koom-koom bi, Ostaraali war na wey diko jëfandikoo.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   },
   {
    "prompt": "You are explaining to a newcomer how coworkers address each other in a business setting.",
    "criteria": [
     "Mentions family names or job titles",
     "Does not mention given names"
    ],
    "model": [
     "West moy yere liggéeykay bignuy gena jefandiko, ci sen biir, nàttangoo yi dagnuy woote ci seen sànt wala ci sen turu liggéey.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    "evidence": [
     "West moy yere liggéeykay bignuy gena jefandiko, ci sen biir, nàttangoo yi dagnuy woote ci seen sànt wala ci sen turu liggéey.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Numbers and trends: tollu ci, yokku and gën gaa néew",
  "goal": "Describe figures, growth and thresholds precisely.",
  "can": [
   "I can give a figure with tollu ci and a minimum with gën gaa néew.",
   "I can describe growth with yokku and ëpp.",
   "I can report a yearly or periodic figure."
  ],
  "words": [
   [
    "tollu",
    "to reach, amount to",
    "v"
   ],
   [
    "yokku",
    "to grow, increase",
    "v"
   ],
   [
    "ëpp",
    "more than",
    "adv"
   ],
   [
    "ektaar",
    "hectare",
    "n"
   ],
   [
    "tembar",
    "stamp",
    "n"
   ],
   [
    "miliyaar",
    "billion",
    "n"
   ],
   [
    "diiru",
    "period, lasts",
    "v"
   ],
   [
    "ngelaaw",
    "wind",
    "n"
   ],
   [
    "natt",
    "to measure, gauge",
    "v"
   ],
   [
    "wañekku",
    "to weaken",
    "v"
   ],
   [
    "tolluwaay",
    "size",
    "n"
   ],
   [
    "faatu",
    "to die",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing figures: tollu ci, ëpp and gën gaa néew",
   "summary": "Say Amna gën gaa néew 15 nit ñu ci faatu (at least 15 people died).",
   "body": [
    "To give a figure you can reach for **tollu ci**: **Taw yi di tollu ci 161,036 mm ci natt ci Oahu** (the rainfall, reaching 6.34 inches at a gauge on Oahu). The figure comes right after **ci**.",
    "For a minimum use **gën gaa néew**: **Amna gën gaa néew 15 nit ñu ci faatu** (at least 15 people died) and **ci ay barab yu toll ci gën gaa neew 50 ektaar** (on sites no smaller than 50 hectares).",
    "For more than a figure use **ëpp**: **Defar nalu ëpp 1000 tembar** (he produced over 1,000 stamps). For growth use **yokk** or **yokku**: **tolluwaayu komu Siin yokku na juróom ñenti fukki yoon** (China's economic size has grown by 90 times) and **ñoo ngi ragal lim boobu yokk** (they fear that figure will rise).",
    "A figure per year is given with **at mu nekk**: **10 miliyaari oro … at mu nekk** (10 billion euros every year)."
   ],
   "ex": [
    [
     "Ba loolu amee ba léegi, tolluwaayu komu Siin yokku na juróom ñenti fukki yoon.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Bi ñu ci tegee 250 at, Guinness magg na doon ab liggéeyukaay bu mag buy jur 10 miliyaari oro (US$14,7 miliyaar) at mu nekk.",
     "250 years later, Guinness has grown to a global business that turns over 10 billion euros (US$14.7 billion) every year."
    ],
    [
     "Amna gën gaa néew 15 nit ñu ci faatu, ñoo ngi ragal lim boobu yokk.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Taw yi di tollu ci 161,036 mm ci natt ci Oahu, nékkna lu “baax’’.",
     "The precipitation, reaching 6.34 inches at a gauge on Oahu, was described as \"beneficial\"."
    ],
    [
     "Xew-xew yii diiru ñatt ba juróom benni weer lañuy faral di am ci yoon, te ci ay barab yu toll ci gën gaa neew 50 ektaar lañ koy defee.",
     "These events normally last anywhere between three and six months, and are held on sites no smaller than 50 hectares."
    ],
    [
     "Defar nalu ëpp 1000 tembar ngir Suwed ak yeneen 28 réew.",
     "He produced over 1,000 stamps for Sweden and 28 other countries."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: Since then, China's economic size has grown by 90 times.",
     [
      "Ba loolu amee ba léegi, tolluwaayu komu Siin yokku na juróom ñenti fukki yoon."
     ]
    ],
    [
     "Say in Wolof: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Amna gën gaa néew 15 nit ñu ci faatu, ñoo ngi ragal lim boobu yokk."
     ]
    ],
    [
     "Say in Wolof: He produced over 1,000 stamps for Sweden and 28 other countries.",
     [
      "Defar nalu ëpp 1000 tembar ngir Suwed ak yeneen 28 réew."
     ]
    ],
    [
     "Say in Wolof: The precipitation, reaching 6.34 inches at a gauge on Oahu, was described as beneficial.",
     [
      "Taw yi di tollu ci 161,036 mm ci natt ci Oahu, nékkna lu “baax’’."
     ]
    ],
    [
     "Say in Wolof: These events normally last anywhere between three and six months, and are held on sites no smaller than 50 hectares.",
     [
      "Xew-xew yii diiru ñatt ba juróom benni weer lañuy faral di am ci yoon, te ci ay barab yu toll ci gën gaa neew 50 ektaar lañ koy defee."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The figures",
   "lines": [
    [
     "A",
     "Amna gën gaa néew 15 nit ñu ci faatu, ñoo ngi ragal lim boobu yokk.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "B",
     "Ba loolu amee ba léegi, tolluwaayu komu Siin yokku na juróom ñenti fukki yoon.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "A",
     "Defar nalu ëpp 1000 tembar ngir Suwed ak yeneen 28 réew.",
     "He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "B",
     "Taw yi di tollu ci 161,036 mm ci natt ci Oahu, nékkna lu “baax’’.",
     "The precipitation, reaching 6.34 inches at a gauge on Oahu, was described as \"beneficial\"."
    ],
    [
     "A",
     "Xew-xew yii diiru ñatt ba juróom benni weer lañuy faral di am ci yoon, te ci ay barab yu toll ci gën gaa neew 50 ektaar lañ koy defee.",
     "These events normally last anywhere between three and six months, and are held on sites no smaller than 50 hectares."
    ],
    [
     "B",
     "Bi ñu ci tegee 250 at, Guinness magg na doon ab liggéeyukaay bu mag buy jur 10 miliyaari oro (US$14,7 miliyaar) at mu nekk.",
     "250 years later, Guinness has grown to a global business that turns over 10 billion euros (US$14.7 billion) every year."
    ]
   ],
   "qs": [
    {
     "q": "How many people died at least?",
     "a": [
      "15",
      "at least 15"
     ]
    },
    {
     "q": "How many stamps did he produce?",
     "a": [
      "Over 1,000",
      "over 1000"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences that describe figures: a growth, a minimum, an amount of rain and a number of items. Use tollu, yokku and ëpp to state each figure clearly and say what the figures show. Keep it factual and short, as in a report, and use only the patterns practised in this unit.",
   "sub": "A good answer gives each figure with the right phrase (tollu ci, ëpp, gën gaa néew or yokku) and says what is measured.",
   "use": [
    "yokku",
    "tollu",
    "ëpp"
   ],
   "model": [
    "Ba loolu amee ba léegi, tolluwaayu komu Siin yokku na juróom ñenti fukki yoon. Taw yi di tollu ci 161,036 mm ci natt ci Oahu, nékkna lu “baax’’. Defar nalu ëpp 1000 tembar ngir Suwed ak yeneen 28 réew. Amna gën gaa néew 15 nit ñu ci faatu, ñoo ngi ragal lim boobu yokk.",
    "The model states growth with yokku, a measured amount with tollu ci, a total with ëpp and a minimum with gën gaa néew."
   ]
  }
 }
]);
