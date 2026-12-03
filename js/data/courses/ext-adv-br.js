import { advBlock } from './_adv.js';

// Breton B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BR = advBlock('br', 31, [
 {
  "level": "A1",
  "title": "Sell! Setu! Pointing things out",
  "goal": "Point things out with sell and setu and name trees and plants.",
  "can": [
   "I can point at something with sell, ur wezenn ailant.",
   "I can say here is … with setu.",
   "I can name a tree or plant: agavezenn, abrikez, akasia."
  ],
  "words": [
   [
    "sell",
    "look",
    "v"
   ],
   [
    "setu",
    "here is, here you are",
    "prep"
   ],
   [
    "wezenn",
    "tree (after ur)",
    "n"
   ],
   [
    "agavezenn",
    "agave",
    "n"
   ],
   [
    "abrikez",
    "apricot",
    "n"
   ],
   [
    "akasia",
    "acacia",
    "n"
   ],
   [
    "roz",
    "pink, rose",
    "adj"
   ],
   [
    "ailant",
    "ailanthus",
    "n"
   ],
   [
    "dorgenn",
    "hill",
    "n"
   ],
   [
    "zi",
    "house (after he)",
    "n"
   ],
   [
    "istor",
    "story, history",
    "n"
   ],
   [
    "den",
    "man, person",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sell and setu: pointing things out",
   "summary": "Say Sell, ur wezenn abrikez (Look, an apricot tree!).",
   "body": [
    "To make someone look at something use **sell** (look) followed by the thing: **Sell, un agavezenn** (Look, an agave!) and **Sell, ur wezenn ailant** (Look, an ailanthus!). Use **un** before a vowel, as in **un agavezenn**, and **ur** before the other words, as in **ur wezenn**.",
    "You can add a describing word after the noun: **Sell, ur wezenn akasia roz** (Look, a rose acacia!). The colour or kind comes last; the nouns **abrikez** and **ailant** name the kind of tree.",
    "To say here is, use **setu**: **Setu an den a gontas an istor dimp** (Here is the man who told us the story) and **Setu an dorgenn ma savas-hi he zi warni** (Here is the hill where she built her house). **Setu** is followed by the article and the noun, as you learned in the first units."
   ],
   "ex": [
    [
     "Sell, un agavezenn.",
     "Look, an agave!"
    ],
    [
     "Sell, ur wezenn ailant.",
     "Look, an ailanthus!"
    ],
    [
     "Sell, ur wezenn abrikez.",
     "Look, an apricot tree!"
    ],
    [
     "Sell, ur wezenn akasia roz.",
     "Look, a rose acacia!"
    ],
    [
     "Setu an den a gontas an istor dimp.",
     "Here is the man who told us the story."
    ],
    [
     "Setu an dorgenn ma savas-hi he zi warni.",
     "Here is the hill where she built her house."
    ]
   ],
   "drills": [
    [
     "Say in Breton: Look, an agave!",
     [
      "Sell, un agavezenn."
     ]
    ],
    [
     "Say in Breton: Look, an ailanthus!",
     [
      "Sell, ur wezenn ailant."
     ]
    ],
    [
     "Say in Breton: Look, an apricot tree!",
     [
      "Sell, ur wezenn abrikez."
     ]
    ],
    [
     "Say in Breton: Look, a rose acacia!",
     [
      "Sell, ur wezenn akasia roz."
     ]
    ],
    [
     "Say in Breton: Here is the man who told us the story.",
     [
      "Setu an den a gontas an istor dimp."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the park",
   "lines": [
    [
     "A",
     "Sell, un agavezenn.",
     "Look, an agave!"
    ],
    [
     "B",
     "Sell, ur wezenn ailant.",
     "Look, an ailanthus!"
    ],
    [
     "A",
     "Sell, ur wezenn abrikez.",
     "Look, an apricot tree!"
    ],
    [
     "B",
     "Sell, ur wezenn akasia roz.",
     "Look, a rose acacia!"
    ],
    [
     "A",
     "Setu an den a gontas an istor dimp.",
     "Here is the man who told us the story."
    ],
    [
     "B",
     "Setu an den na gontas ket an istor dimp.",
     "Here is the man who did not tell us the story."
    ]
   ],
   "qs": [
    {
     "q": "Which trees does speaker B point out?",
     "a": [
      "An ailanthus and a rose acacia",
      "ailanthus and acacia"
     ]
    },
    {
     "q": "Who told the story?",
     "a": [
      "The man",
      "a man"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Imagine you are walking through a garden or a park with a friend. Write four or five short sentences pointing out the trees and plants you see and one person you meet. Use sell to make your friend look and setu for here is. Keep to the patterns practised in this unit.",
   "sub": "A good answer points out three or four plants with sell and ends with setu and a person.",
   "use": [
    "sell",
    "wezenn",
    "setu"
   ],
   "model": [
    "Sell, un agavezenn. Sell, ur wezenn abrikez. Sell, ur wezenn akasia roz. Setu an den a gontas an istor dimp.",
    "The model points out three plants with sell and ends with setu and the man who told a story."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal register: announcements with e vo and e vez",
  "goal": "Read and write notices about what will be offered or organised.",
  "can": [
   "I can say what will be presented with e vo kinniget.",
   "I can say what is regularly offered with e vez kinniget.",
   "I can put the time first: Hiziv, Disadorn, E miz Gouhere."
  ],
  "words": [
   [
    "arvestoù",
    "shows",
    "n"
   ],
   [
    "digor",
    "open",
    "adj"
   ],
   [
    "ti-kêr",
    "town hall",
    "n"
   ],
   [
    "kenaozet",
    "co-organized",
    "adj"
   ],
   [
    "degouezh",
    "event",
    "n"
   ],
   [
    "krogo",
    "will start",
    "v"
   ],
   [
    "abaoe",
    "since",
    "prep"
   ],
   [
    "trede",
    "third",
    "adj"
   ],
   [
    "kleweled",
    "audiovisual",
    "adj"
   ],
   [
    "produiñ",
    "production",
    "n"
   ],
   [
    "kanañ",
    "to sing",
    "v"
   ]
  ],
  "grammar": {
   "title": "Notices: e vo and e vez",
   "summary": "Say Hiziv e vo kinniget an 19 skipailh (The 19 teams will be presented today).",
   "body": [
    "Notices and press releases often put the time first and then **e** and the verb: **Hiziv e vo kinniget an 19 skipailh d’an holl** (the 19 teams will be presented today publicly), **Disadorn e krogo ivez trede Devezh ar brezhoneg** (Saturday will also start the third Breton Day).",
    "The word **vo** (will be) joins a past participle to say what will be done: **kinniget** (presented), **kenaozet** (co-organized): **Kenaozet e vo an degouezh er bloaz-mañ** (the event will be co-organized this year). The participle can stand first.",
    "For something that is done regularly the notice has **e vez**: **Abaoe 2001 e vez kinniget arvestoù digor d'an holl gant an ti-kêr** (since 2001 the town hall has been offering open shows). Compare **kinniget eo** (is presented) in **Kinniget eo ar produiñ kleweled e brezhoneg d’ar c’houlz-se ivez**.",
    "This is the formal register of announcements. In your own plans you use the forms you learned earlier, such as **mont a ran**."
   ],
   "ex": [
    [
     "Hiziv e vo kinniget an 19 skipailh d’an holl.",
     "The 19 teams will be presented today publicly."
    ],
    [
     "Abaoe 2001 e vez kinniget arvestoù digor d'an holl gant an ti-kêr.",
     "Since 2001, the municipality has been offering shows open to all."
    ],
    [
     "Kenaozet e vo an degouezh er bloaz-mañ gant Park an Arvorig.",
     "The event will be co-organized this year with the Parc d'Armorique."
    ],
    [
     "Disadorn e krogo ivez trede Devezh ar brezhoneg e Karaez.",
     "Saturday will also start the third \"Breton Day\" in Carhaix."
    ],
    [
     "E miz Gouhere 2013 e vo o kanañ en Erer Kozh, e Karaez.",
     "In July 2013 she will sing at the \"Vieilles Charrues\" in Carhaix."
    ],
    [
     "Kinniget eo ar produiñ kleweled e brezhoneg d’ar c’houlz-se ivez.",
     "Audiovisual production in the Breton language is presented on the same occasion."
    ]
   ],
   "drills": [
    [
     "Say in Breton: The 19 teams will be presented today publicly.",
     [
      "Hiziv e vo kinniget an 19 skipailh d’an holl."
     ]
    ],
    [
     "Say in Breton: Since 2001, the municipality has been offering shows open to all.",
     [
      "Abaoe 2001 e vez kinniget arvestoù digor d'an holl gant an ti-kêr."
     ]
    ],
    [
     "Say in Breton: The event will be co-organized this year with the Parc d'Armorique.",
     [
      "Kenaozet e vo an degouezh er bloaz-mañ gant Park an Arvorig."
     ]
    ],
    [
     "Say in Breton: Saturday will also start the third \"Breton Day\" in Carhaix.",
     [
      "Disadorn e krogo ivez trede Devezh ar brezhoneg e Karaez."
     ]
    ],
    [
     "Say in Breton: In July 2013 she will sing at the \"Vieilles Charrues\" in Carhaix.",
     [
      "E miz Gouhere 2013 e vo o kanañ en Erer Kozh, e Karaez."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The notice",
   "lines": [
    [
     "A",
     "Hiziv e vo kinniget an 19 skipailh d’an holl.",
     "The 19 teams will be presented today publicly."
    ],
    [
     "B",
     "Disadorn e krogo ivez trede Devezh ar brezhoneg e Karaez.",
     "Saturday will also start the third \"Breton Day\" in Carhaix."
    ],
    [
     "A",
     "Abaoe 2001 e vez kinniget arvestoù digor d'an holl gant an ti-kêr.",
     "Since 2001, the municipality has been offering shows open to all."
    ],
    [
     "B",
     "Kenaozet e vo an degouezh er bloaz-mañ gant Park an Arvorig.",
     "The event will be co-organized this year with the Parc d'Armorique."
    ],
    [
     "A",
     "E miz Gouhere 2013 e vo o kanañ en Erer Kozh, e Karaez.",
     "In July 2013 she will sing at the \"Vieilles Charrues\" in Carhaix."
    ],
    [
     "B",
     "Kinniget eo ar produiñ kleweled e brezhoneg d’ar c’houlz-se ivez.",
     "Audiovisual production in the Breton language is presented on the same occasion."
    ]
   ],
   "qs": [
    {
     "q": "When will the third Breton Day start?",
     "a": [
      "On Saturday",
      "Saturday"
     ]
    },
    {
     "q": "Who has offered open shows since 2001?",
     "a": [
      "The town hall",
      "the municipality"
     ]
    }
   ]
  },
  "text": {
   "title": "A festival notice",
   "kind": "Article",
   "paras": [
    [
     "Hiziv e vo kinniget an 19 skipailh d’an holl. Disadorn e krogo ivez trede Devezh ar brezhoneg e Karaez.",
     "The 19 teams will be presented today publicly. Saturday will also start the third \"Breton Day\" in Carhaix."
    ],
    [
     "E miz Gouhere 2013 e vo o kanañ en Erer Kozh, e Karaez. Kenaozet e vo an degouezh er bloaz-mañ gant Park an Arvorig.",
     "In July 2013 she will sing at the \"Vieilles Charrues\" in Carhaix. The event will be co-organized this year with the Parc d'Armorique."
    ],
    [
     "Abaoe 2001 e vez kinniget arvestoù digor d'an holl gant an ti-kêr. Kinniget eo ar produiñ kleweled e brezhoneg d’ar c’houlz-se ivez.",
     "Since 2001, the municipality has been offering shows open to all. Audiovisual production in the Breton language is presented on the same occasion."
    ]
   ],
   "qs": [
    {
     "q": "What will be presented today?",
     "a": [
      "The 19 teams",
      "the teams"
     ]
    },
    {
     "q": "Where is the Breton Day held?",
     "a": [
      "In Carhaix",
      "Carhaix"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short notice of four or five sentences for a festival or an event in your town. Say what will be presented, when it will start and what has been offered since a given year. Use the announcement forms e vo and e vez and put the time first, as in the notices of this unit.",
   "sub": "A good answer puts the time first, uses e vo for the future and e vez for what is regular.",
   "use": [
    "degouezh",
    "krogo"
   ],
   "model": [
    "Hiziv e vo kinniget an 19 skipailh d’an holl. Disadorn e krogo ivez trede Devezh ar brezhoneg e Karaez. E miz Gouhere 2013 e vo o kanañ en Erer Kozh, e Karaez. Kenaozet e vo an degouezh er bloaz-mañ gant Park an Arvorig.",
    "The model gives a time first in each sentence and uses e vo and e krogo for what will happen."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ma and pa: if and when",
  "goal": "Say what happens if something is the case and when it will be.",
  "can": [
   "I can say if with ma and when with pa.",
   "I can put the condition first or last.",
   "I can use ma fell deoc'h and ma rit fazioù."
  ],
  "words": [
   [
    "prest",
    "ready",
    "adj"
   ],
   [
    "fazioù",
    "mistakes",
    "n"
   ],
   [
    "gablus",
    "guilty (after re)",
    "adj"
   ],
   [
    "arabat",
    "do not, must not",
    "particle"
   ],
   [
    "perzh",
    "part, share",
    "n"
   ],
   [
    "stourm",
    "struggle, fight",
    "n"
   ],
   [
    "pennadig",
    "short time",
    "n"
   ],
   [
    "hag-eñ",
    "whether",
    "conj"
   ],
   [
    "santout",
    "to feel",
    "v"
   ],
   [
    "kemer",
    "to take",
    "v"
   ],
   [
    "fell",
    "to want (ma fell deoc'h)",
    "v"
   ],
   [
    "e-barzh",
    "in, inside",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Ma and pa: if and when",
   "summary": "Say Ma ve prest e teuio Lenaig da gêr (If she is ready Lenaig will come home).",
   "body": [
    "**Ma** means if and **pa** means when. The same clause can come first or last: **Ma ve prest e teuio Lenaig da gêr** (if she is ready Lenaig will come home) and **Dont a raio Lenaig da gêr ma ve prest** (Lenaig will come home if she is ready).",
    "The same holds for **pa**: **Pa vo prest e teuio Lenaig da gêr** and **Dont a raio Lenaig da gêr pa vo prest** both say that Lenaig will come home when she is ready. When the condition comes first the main verb follows **e** (**e teuio**); when it comes last the verb comes first with **a** (**Dont a raio**).",
    "Other **ma** clauses: **ma rit fazioù** (if you make mistakes) in **Arabat deoc'h en em santout re gablus ma rit fazioù** (don't feel too guilty if you make mistakes), and **ma fell deoc'h** (if you want) in **Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv…**.",
    "For a question inside a sentence use **hag-eñ** with **pe** (or): **En em c'houlenn a ran hag-eñ e teuy pe ne zeuy ket** (I wonder if he will come or not)."
   ],
   "ex": [
    [
     "Dont a raio Lenaig da gêr ma ve prest.",
     "Lenaig will come home if she is ready."
    ],
    [
     "Ma ve prest e teuio Lenaig da gêr.",
     "If she is ready Lenaig will come home."
    ],
    [
     "Pa vo prest e teuio Lenaig da gêr.",
     "When he is ready Lenaig will come home."
    ],
    [
     "Dont a raio Lenaig da gêr pa vo prest.",
     "Lenaig will come home when she is ready."
    ],
    [
     "Arabat deoc'h en em santout re gablus ma rit fazioù.",
     "Don't feel too guilty if you make mistakes."
    ],
    [
     "En em c'houlenn a ran hag-eñ e teuy pe ne zeuy ket.",
     "I wonder if he will come or not."
    ]
   ],
   "drills": [
    [
     "Say in Breton: Lenaig will come home if she is ready.",
     [
      "Dont a raio Lenaig da gêr ma ve prest."
     ]
    ],
    [
     "Say in Breton: If she is ready Lenaig will come home.",
     [
      "Ma ve prest e teuio Lenaig da gêr."
     ]
    ],
    [
     "Say in Breton: Lenaig will come home when she is ready.",
     [
      "Dont a raio Lenaig da gêr pa vo prest."
     ]
    ],
    [
     "Say in Breton: Don't feel too guilty if you make mistakes.",
     [
      "Arabat deoc'h en em santout re gablus ma rit fazioù."
     ]
    ],
    [
     "Say in Breton: I wonder if he will come or not.",
     [
      "En em c'houlenn a ran hag-eñ e teuy pe ne zeuy ket."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "When she is ready",
   "lines": [
    [
     "A",
     "Ma ve prest e teuio Lenaig da gêr.",
     "If she is ready Lenaig will come home."
    ],
    [
     "B",
     "Pa vo prest e teuio Lenaig da gêr.",
     "When he is ready Lenaig will come home."
    ],
    [
     "A",
     "Arabat deoc'h en em santout re gablus ma rit fazioù.",
     "Don't feel too guilty if you make mistakes."
    ],
    [
     "B",
     "En em c'houlenn a ran hag-eñ e teuy pe ne zeuy ket.",
     "I wonder if he will come or not."
    ],
    [
     "A",
     "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh.",
     "If you want to participate in the \"Vieilles Charrues Jeunes\" you still have a short time to register."
    ],
    [
     "B",
     "M'ho pez c'hoant da gemer perzh en ur stourm sokial pe bolitikel, e vo ar bloavezh mat evit kregiñ e-barzh.",
     "If you want to take part in a social or political struggle, this will be the right year to start."
    ]
   ],
   "qs": [
    {
     "q": "When will Lenaig come home?",
     "a": [
      "When she is ready",
      "if she is ready"
     ]
    },
    {
     "q": "What should you not feel too guilty about?",
     "a": [
      "Mistakes",
      "if you make mistakes"
     ]
    }
   ]
  },
  "text": {
   "title": "If and when",
   "kind": "Article",
   "paras": [
    [
     "Dont a raio Lenaig da gêr ma ve prest. Pa vo prest e teuio Lenaig da gêr.",
     "Lenaig will come home if she is ready. When he is ready Lenaig will come home."
    ],
    [
     "Arabat deoc'h en em santout re gablus ma rit fazioù. En em c'houlenn a ran hag-eñ e teuy pe ne zeuy ket.",
     "Don't feel too guilty if you make mistakes. I wonder if he will come or not."
    ],
    [
     "M'ho pez c'hoant da gemer perzh en ur stourm sokial pe bolitikel, e vo ar bloavezh mat evit kregiñ e-barzh. Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh.",
     "If you want to take part in a social or political struggle, this will be the right year to start. If you want to participate in the \"Vieilles Charrues Jeunes\" you still have a short time to register."
    ]
   ],
   "qs": [
    {
     "q": "Who will come home?",
     "a": [
      "Lenaig"
     ]
    },
    {
     "q": "What can you still do for a short time?",
     "a": [
      "Register",
      "Put your name down"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "En ur, a-raok, goude: while, before, after",
  "goal": "Say what happens while, before or after something else.",
  "can": [
   "I can say while with en ur and an infinitive.",
   "I can say before with a-raok and after that with goude-se.",
   "I can tell a small sequence of actions."
  ],
  "words": [
   [
    "servijout",
    "to serve",
    "v"
   ],
   [
    "yenañ",
    "to cool",
    "v"
   ],
   [
    "kouezhet",
    "fallen",
    "v"
   ],
   [
    "zont",
    "coming (after ur)",
    "v"
   ],
   [
    "c’hwitellat",
    "to whistle",
    "v"
   ],
   [
    "dibab",
    "choice",
    "n"
   ],
   [
    "goude-se",
    "after that",
    "adv"
   ],
   [
    "a-raok",
    "before",
    "prep"
   ],
   [
    "tennit",
    "take out, draw",
    "v"
   ],
   [
    "virviñ",
    "to boil",
    "v"
   ],
   [
    "dreuziñ",
    "crossing (after ur)",
    "v"
   ]
  ],
  "grammar": {
   "title": "While, before and after: en ur, a-raok, goude-se",
   "summary": "Say Gwelet em eus ar c’hi en ur dreuziñ an hent (I saw the dog while crossing the road).",
   "body": [
    "To say that two things happen together use **en ur** with the infinitive: **Kouezhet en deus en ur zont** (he fell while coming), **C’hwitellat a ra en ur labourat** (he whistles while working) and **Gwelet em eus ar c’hi en ur dreuziñ an hent** (I saw the dog while crossing the road).",
    "For before use **a-raok** with an infinitive: **Lezit da yenañ a-raok servijout** (cool before serving). The command **lezit** is the plural or polite form.",
    "For after use **goude-se** (after that): **Ret e vo dibab goude-se** (a choice will be needed after that). With a full clause you can use **pa** (when): **Pa grog da virviñ adarre, tennit diwar an tan** (when boiling again, draw from the fire)."
   ],
   "ex": [
    [
     "Lezit da yenañ a-raok servijout.",
     "Cool before serving."
    ],
    [
     "Kouezhet en deus en ur zont.",
     "He fell while coming."
    ],
    [
     "C’hwitellat a ra en ur labourat.",
     "He whistles while working."
    ],
    [
     "Ret e vo dibab goude-se.",
     "A choice will be needed after that."
    ],
    [
     "Gwelet em eus ar c’hi en ur dreuziñ an hent.",
     "I saw the dog while crossing the road."
    ],
    [
     "Pa grog da virviñ adarre, tennit diwar an tan.",
     "When boiling again, draw from the fire."
    ]
   ],
   "drills": [
    [
     "Say in Breton: Cool before serving.",
     [
      "Lezit da yenañ a-raok servijout."
     ]
    ],
    [
     "Say in Breton: He fell while coming.",
     [
      "Kouezhet en deus en ur zont."
     ]
    ],
    [
     "Say in Breton: He whistles while working.",
     [
      "C’hwitellat a ra en ur labourat."
     ]
    ],
    [
     "Say in Breton: A choice will be needed after that.",
     [
      "Ret e vo dibab goude-se."
     ]
    ],
    [
     "Say in Breton: I saw the dog while crossing the road.",
     [
      "Gwelet em eus ar c’hi en ur dreuziñ an hent."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the kitchen",
   "lines": [
    [
     "A",
     "Pa grog da virviñ adarre, tennit diwar an tan.",
     "When boiling again, draw from the fire."
    ],
    [
     "B",
     "Lezit da yenañ a-raok servijout.",
     "Cool before serving."
    ],
    [
     "A",
     "C’hwitellat a ra en ur labourat.",
     "He whistles while working."
    ],
    [
     "B",
     "Gwelet em eus ar c’hi en ur dreuziñ an hent.",
     "I saw the dog while crossing the road."
    ],
    [
     "A",
     "Kouezhet en deus en ur zont.",
     "He fell while coming."
    ],
    [
     "B",
     "Ret e vo dibab goude-se.",
     "A choice will be needed after that."
    ]
   ],
   "qs": [
    {
     "q": "What should you do when it boils again?",
     "a": [
      "Take it off the fire",
      "draw from the fire"
     ]
    },
    {
     "q": "When is a choice needed?",
     "a": [
      "After that",
      "goude-se"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Lavaret em eus deoc'h e oa …: reporting what people said and know",
  "goal": "Report what someone said or knows with e and a clause.",
  "can": [
   "I can say I know that with me oar e … and gouzout a ran e ….",
   "I can report what was said with lavaret em eus deoc'h e oa and lâret he deus.",
   "I can say someone does not know with ne ouzont ket and ne oar ket."
  ],
  "words": [
   [
    "oar",
    "knows",
    "v"
   ],
   [
    "oarez",
    "you know",
    "v"
   ],
   [
    "ouzez",
    "you know",
    "v"
   ],
   [
    "ouzont",
    "they know",
    "v"
   ],
   [
    "janed",
    "Janed (a name)",
    "n"
   ],
   [
    "lâret",
    "said",
    "v"
   ],
   [
    "leve",
    "pension (mont war he leve: to retire)",
    "n"
   ],
   [
    "doa",
    "had (in a report)",
    "v"
   ],
   [
    "zud",
    "family, people (after va)",
    "n"
   ],
   [
    "war",
    "on",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Reporting: e, lavaret and gouzout",
   "summary": "Say Lavaret em eus deoc'h e oa Janed (I told you it was Janed).",
   "body": [
    "A reported statement is linked with **e**: **Gouzout a ran e ouzez** and **Me oar e ouzez** both mean I know you know. The first has the verb **gouzout** at the front with **a ran**; the second puts **me** first with the form **oar**.",
    "To report what was said use **lavaret** or **lâret** with the person told: **Lavaret em eus deoc'h e oa Janed** (I told you it was Janed). In the report the past of to be is **oa**; with have it is **doa**: **Lâret he deus he doa c'hoant mont war he leve** (she said she wanted to retire).",
    "To say someone does not know the verb is negated with **ne … ket**: **Va zud ne ouzont ket** and **Ne oar ket va zud** both mean my family doesn't know it. When the subject comes first the verb is plural (**ouzont**); when the verb comes first it is singular (**oar**)."
   ],
   "ex": [
    [
     "Me oar e ouzez.",
     "I know you know."
    ],
    [
     "Gouzout a ran e ouzez.",
     "I know you know."
    ],
    [
     "Lavaret em eus deoc'h e oa Janed.",
     "I told you it was Janed."
    ],
    [
     "Lâret he deus he doa c'hoant mont war he leve.",
     "She said she wanted to retire."
    ],
    [
     "Va zud ne ouzont ket.",
     "My family doesn't know it."
    ],
    [
     "Ne oar ket va zud.",
     "My family doesn't know it."
    ]
   ],
   "drills": [
    [
     "Say in Breton: I told you it was Janed.",
     [
      "Lavaret em eus deoc'h e oa Janed."
     ]
    ],
    [
     "Say in Breton: She said she wanted to retire.",
     [
      "Lâret he deus he doa c'hoant mont war he leve."
     ]
    ],
    [
     "Say in Breton: My family doesn't know it. (start with Va zud)",
     [
      "Va zud ne ouzont ket."
     ]
    ],
    [
     "Say in Breton: My family doesn't know it. (start with Ne oar ket)",
     [
      "Ne oar ket va zud."
     ]
    ],
    [
     "Say in Breton: I know you know. (start with Gouzout)",
     [
      "Gouzout a ran e ouzez."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What is known",
   "lines": [
    [
     "A",
     "Me oar e ouzez.",
     "I know you know."
    ],
    [
     "B",
     "Lavaret em eus deoc'h e oa Janed.",
     "I told you it was Janed."
    ],
    [
     "A",
     "Lâret he deus he doa c'hoant mont war he leve.",
     "She said she wanted to retire."
    ],
    [
     "B",
     "Va zud ne ouzont ket.",
     "My family doesn't know it."
    ],
    [
     "A",
     "Gouzout a ran e ouzez.",
     "I know you know."
    ],
    [
     "B",
     "Ne oar ket va zud.",
     "My family doesn't know it."
    ]
   ],
   "qs": [
    {
     "q": "What did speaker A say it was?",
     "a": [
      "It was Janed",
      "Janed"
     ]
    },
    {
     "q": "What did she want to do?",
     "a": [
      "Retire",
      "mont war he leve"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about what you know and what other people said or know. Say what you know with gouzout a ran, report what someone said with lâret and say what a family does not know. Use only the reporting patterns practised in this unit.",
   "sub": "A good answer reports one statement with e, says what someone said with lâret and says what a group does or does not know.",
   "use": [
    "lâret",
    "ouzez",
    "ouzont"
   ],
   "model": [
    "Gouzout a ran e ouzez. Lavaret em eus deoc'h e oa Janed. Lâret he deus he doa c'hoant mont war he leve. Va zud ne ouzont ket.",
    "The model says what the speaker knows, reports two statements with e and ends with what a family does not know."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and formal you: out, oc’h, dit and deoc'h",
  "goal": "Choose between the singular and the plural or polite forms of you.",
  "can": [
   "I can ask a friend A-du emaout? and address others A-du emaoc’h?",
   "I can say you with dit and deoc'h: Ret eo dit dont, Ret eo deoc'h dont.",
   "I can address a group or a stranger with oc’h and rit."
  ],
  "words": [
   [
    "emaout",
    "you are (singular)",
    "v"
   ],
   [
    "emaoc’h",
    "you are (plural, polite)",
    "v"
   ],
   [
    "dizimez",
    "single, unmarried",
    "adj"
   ],
   [
    "oc’h",
    "you are (plural, polite)",
    "v"
   ],
   [
    "rit",
    "you do (plural, polite)",
    "v"
   ],
   [
    "yac'h",
    "healthy",
    "adj"
   ],
   [
    "komz",
    "to speak",
    "v"
   ],
   [
    "saozneg",
    "English",
    "n"
   ],
   [
    "c'hoarezed",
    "sisters",
    "n"
   ],
   [
    "pasianted",
    "patient",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Informal and formal you: out and oc’h",
   "summary": "Say A-du emaout? to a friend and A-du emaoc’h? to several people or politely.",
   "body": [
    "Breton has two words for you, a binary politeness distinction. The singular, informal forms are **out** and **emaout**: **Dizimez out?** and **A-du emaout?** (are you single? do you agree?).",
    "The plural forms are **oc’h** and **emaoc’h**: **C'hoarezed emaoc'h?** (are you sisters?) speaks to several people. The same forms are used to address one person politely, and the examples **Dizimez oc’h?** and **A-du emaoc’h?** have the same English meaning as the singular ones.",
    "The same split shows after **ret eo** (it is necessary): **Ret eo dit dont** (you have to come, to a friend) and **Ret eo deoc'h dont** (you have to come, to several people or politely). The pair is **dit** and **deoc'h**.",
    "Verbs follow the plural pattern too: **Komz a rit saozneg?** (do you speak English?) uses **rit**, and a greeting **Demat, Penaos emaoc'h?** (hey, how are you?) uses **emaoc'h**. With strangers and groups choose these forms."
   ],
   "ex": [
    [
     "A-du emaout?",
     "Do you agree?"
    ],
    [
     "A-du emaoc’h?",
     "Do you agree?"
    ],
    [
     "Dizimez out?",
     "Are you single?"
    ],
    [
     "Dizimez oc’h?",
     "Are you single?"
    ],
    [
     "Ret eo dit dont.",
     "You have to come."
    ],
    [
     "Ret eo deoc'h dont.",
     "You have to come."
    ]
   ],
   "drills": [
    [
     "Say in Breton to a close friend (informal): Do you agree?",
     [
      "A-du emaout?"
     ]
    ],
    [
     "Say in Breton to a stranger (polite): Do you agree?",
     [
      "A-du emaoc’h?"
     ]
    ],
    [
     "Say in Breton to a close friend (informal): Are you single?",
     [
      "Dizimez out?"
     ]
    ],
    [
     "Say in Breton to several people or politely: Are you single?",
     [
      "Dizimez oc’h?"
     ]
    ],
    [
     "Say in Breton to a close friend (informal): You have to come.",
     [
      "Ret eo dit dont."
     ]
    ],
    [
     "Say in Breton to several people or politely: You have to come.",
     [
      "Ret eo deoc'h dont."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Politely",
   "lines": [
    [
     "A",
     "Demat, Penaos emaoc'h?",
     "Hey, how are you?"
    ],
    [
     "B",
     "Yac'h on.",
     "I'm healthy."
    ],
    [
     "A",
     "Komz a rit saozneg?",
     "Do you speak English?"
    ],
    [
     "B",
     "Ya",
     "Yes"
    ],
    [
     "A",
     "A-du emaoc’h?",
     "Do you agree?"
    ],
    [
     "B",
     "Ya",
     "Yes"
    ]
   ],
   "qs": [
    {
     "q": "How does speaker A greet speaker B?",
     "a": [
      "Hey, how are you?",
      "Demat, Penaos emaoc'h?"
     ]
    },
    {
     "q": "What language does A ask about?",
     "a": [
      "English",
      "saozneg"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal register: titles and statements",
  "goal": "Report official statements with titles and the formal verb disklêriet en deus.",
  "can": [
   "I can name an official after the name: maer Karaez, prezidant.",
   "I can report a statement with Disklêriet en deus … e oa.",
   "I can tell formal disklêriet en deus from the everyday lâret he deus."
  ],
  "words": [
   [
    "maer",
    "mayor",
    "n"
   ],
   [
    "prezidant",
    "president, chairman",
    "n"
   ],
   [
    "pastor",
    "pastor",
    "n"
   ],
   [
    "disklêriet",
    "declared",
    "v"
   ],
   [
    "kuzul-verañ",
    "management board",
    "n"
   ],
   [
    "ospital",
    "hospital",
    "n"
   ],
   [
    "vonreizh",
    "constitution (after ar)",
    "n"
   ],
   [
    "peurbadel",
    "permanent, eternal",
    "adj"
   ],
   [
    "skoazellet",
    "supported",
    "v"
   ],
   [
    "galloudoù",
    "authorities, powers",
    "n"
   ],
   [
    "foran",
    "public",
    "adj"
   ],
   [
    "dilennidi",
    "elected officials",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal register: titles and statements",
   "summary": "Say Disklêriet en deus ar pastor … e oa … (The pastor said that …).",
   "body": [
    "In reports a person is named and the job follows: **Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital** (Christian Troadec, mayor of Carhaix and chairman of the hospital management board). The titles **maer** and **prezidant** stand after the name.",
    "The formal verb for stating something is **disklêriet en deus**, followed by **e oa** and the statement: **Disklêriet en deus ar pastor 81 bloaz e oa Iwerzhon an Hanternoz o voulc'hañ ur maread a beoc'h** (the 81-year-old pastor said Northern Ireland was entering an era of peace). The everyday verb you met in the B1 units is **lâret he deus** (she said).",
    "Institutions are described with participles and **gant**: **Skoazellet eo an embann e brezhoneg gant ar galloudoù foran** (the Breton edition is supported by the public authorities), and **Hervez ar vonreizh eo lakaet da vezañ “Prezidant peurbadel” ar vro** (according to the constitution he must be Eternal President).",
    "A list of officials uses a plural noun: **Dilennidi, teknikourien ar gumun ha frammoù dave** (elected officials, municipal technicians and reference structures). Use these forms in news and official writing."
   ],
   "ex": [
    [
     "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm.",
     "Christian Troadec, mayor of Carhaix and chairman of the hospital management board, said the fight must continue."
    ],
    [
     "Disklêriet en deus ar pastor 81 bloaz e oa Iwerzhon an Hanternoz o voulc'hañ ur maread a beoc'h.",
     "The 81-year-old pastor said Northern Ireland was entering an era of peace."
    ],
    [
     "Hervez ar vonreizh eo lakaet da vezañ “Prezidant peurbadel” ar vro, goude e varv zoken.",
     "According to the constitution he must be \"Eternal President\" of the country, even after his death."
    ],
    [
     "Skoazellet eo an embann e brezhoneg gant ar galloudoù foran.",
     "The Breton edition is supported by the public authorities."
    ],
    [
     "Dilennidi, teknikourien ar gumun ha frammoù dave (Ofis ar Brezhoneg en o zouez) a ya d’ober ar bodadoù trakêr-se.",
     "These municipal commissions are made up of elected officials, municipal technicians and reference structures (including the Breton language office)."
    ],
    [
     "Kargoù ar maer",
     "The functions of the mayor"
    ]
   ],
   "drills": [
    [
     "Say in Breton: Christian Troadec, mayor of Carhaix and chairman of the hospital management board, said the fight must continue.",
     [
      "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm."
     ]
    ],
    [
     "Say in Breton: The 81-year-old pastor said Northern Ireland was entering an era of peace.",
     [
      "Disklêriet en deus ar pastor 81 bloaz e oa Iwerzhon an Hanternoz o voulc'hañ ur maread a beoc'h."
     ]
    ],
    [
     "Say in Breton: According to the constitution he must be \"Eternal President\" of the country, even after his death.",
     [
      "Hervez ar vonreizh eo lakaet da vezañ “Prezidant peurbadel” ar vro, goude e varv zoken."
     ]
    ],
    [
     "Say in Breton: The Breton edition is supported by the public authorities.",
     [
      "Skoazellet eo an embann e brezhoneg gant ar galloudoù foran."
     ]
    ],
    [
     "Say in Breton: The functions of the mayor",
     [
      "Kargoù ar maer"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the council",
   "lines": [
    [
     "A",
     "Kargoù ar maer",
     "The functions of the mayor"
    ],
    [
     "B",
     "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm.",
     "Christian Troadec, mayor of Carhaix and chairman of the hospital management board, said the fight must continue."
    ],
    [
     "A",
     "Disklêriet en deus ar pastor 81 bloaz e oa Iwerzhon an Hanternoz o voulc'hañ ur maread a beoc'h.",
     "The 81-year-old pastor said Northern Ireland was entering an era of peace."
    ],
    [
     "B",
     "Skoazellet eo an embann e brezhoneg gant ar galloudoù foran.",
     "The Breton edition is supported by the public authorities."
    ],
    [
     "A",
     "Hervez ar vonreizh eo lakaet da vezañ “Prezidant peurbadel” ar vro, goude e varv zoken.",
     "According to the constitution he must be \"Eternal President\" of the country, even after his death."
    ],
    [
     "B",
     "Dilennidi, teknikourien ar gumun ha frammoù dave (Ofis ar Brezhoneg en o zouez) a ya d’ober ar bodadoù trakêr-se.",
     "These municipal commissions are made up of elected officials, municipal technicians and reference structures (including the Breton language office)."
    ]
   ],
   "qs": [
    {
     "q": "Who said the fight must continue?",
     "a": [
      "The mayor of Carhaix",
      "Kristian Troadeg"
     ]
    },
    {
     "q": "Who supports the Breton edition?",
     "a": [
      "The public authorities",
      "ar galloudoù foran"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Rak, abalamour d'ar, gant se: cause and effect",
  "goal": "Give a cause and a result across clauses and sentences.",
  "can": [
   "I can give a reason with rak and abalamour d'ar.",
   "I can link a result with gant se and neuze.",
   "I can say what something is due to with diwar and gant."
  ],
  "words": [
   [
    "rak",
    "because",
    "conj"
   ],
   [
    "abalamour",
    "because of",
    "prep"
   ],
   [
    "roll",
    "role",
    "n"
   ],
   [
    "a-bouez",
    "important",
    "adj"
   ],
   [
    "brezel",
    "war",
    "n"
   ],
   [
    "tachenn",
    "ground, field",
    "n"
   ],
   [
    "boulc’het",
    "initiated",
    "v"
   ],
   [
    "unaniezh",
    "union",
    "n"
   ],
   [
    "nec'het",
    "distressed",
    "adj"
   ],
   [
    "feulster",
    "violence",
    "n"
   ],
   [
    "diwar",
    "from, because of",
    "prep"
   ],
   [
    "lamm-kalon",
    "heart attack",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: rak, abalamour d'ar, gant se",
   "summary": "Say Yann a chomo er ger rak fall eo an amzer (Yann will stay at home because the weather is bad).",
   "body": [
    "A clause of reason follows **rak** (because): **Yann a chomo er ger rak fall eo an amzer** (Yann will stay at home because the weather is bad). For a noun use **abalamour d'ar**: **abalamour d'ar roll a-bouez en deus bet ar PCF** (because of the important role the PCF had).",
    "To say what something is due to you can use **diwar** or **gant**: **e varvas diwar ul lamm-kalon** (she died of a heart attack) and **nec'het gant ar feulster** (distressed by the violence).",
    "To link a result to the previous sentence start with **gant se** (thus): **Gant se e oa bet boulc’het an hent a gase d’an unaniezh** (thus was initiated the process that led to union). **Neuze** (then, so) also gives a result: **Tu a vefe neuze da unaniñ ar vro bremañ** (so there would now be a way to unify the country)."
   ],
   "ex": [
    [
     "Yann a chomo er ger rak fall eo an amzer.",
     "Yann will stay at home because the weather is bad."
    ],
    [
     "Gounit a ra ar gomunouriezh kalz tachenn e Breizh abalamour d'ar roll a-bouez en deus bet ar PCF hag an URSS er brezel.",
     "Communism then gained a lot of ground in Brittany because of the important role that the PCF and the USSR had in the war."
    ],
    [
     "Gant se e oa bet boulc’het an hent a gase d’an unaniezh.",
     "Thus was initiated the process that led to union."
    ],
    [
     "Pemp devezh diwezhatoc'h e varvas diwar ul lamm-kalon d'an oad a 50 vloaz.",
     "She died of a heart attack five days later at age 50."
    ],
    [
     "Disklêriet en deus e oa nec'het gant ar feulster na glote ket gant mennozhioù ar C'hoarioù Olimpek.",
     "He said he was distressed by the violence which did not correspond to the values of the Olympic Games."
    ],
    [
     "Tu a vefe neuze da unaniñ ar vro bremañ.",
     "So there would now be a way to unify the country."
    ]
   ],
   "drills": [
    [
     "Say in Breton: Yann will stay at home because the weather is bad.",
     [
      "Yann a chomo er ger rak fall eo an amzer."
     ]
    ],
    [
     "Say in Breton: Thus was initiated the process that led to union.",
     [
      "Gant se e oa bet boulc’het an hent a gase d’an unaniezh."
     ]
    ],
    [
     "Say in Breton: She died of a heart attack five days later at age 50.",
     [
      "Pemp devezh diwezhatoc'h e varvas diwar ul lamm-kalon d'an oad a 50 vloaz."
     ]
    ],
    [
     "Say in Breton: So there would now be a way to unify the country.",
     [
      "Tu a vefe neuze da unaniñ ar vro bremañ."
     ]
    ],
    [
     "Say in Breton: Communism then gained a lot of ground in Brittany because of the important role that the PCF and the USSR had in the war.",
     [
      "Gounit a ra ar gomunouriezh kalz tachenn e Breizh abalamour d'ar roll a-bouez en deus bet ar PCF hag an URSS er brezel."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Perak? Why?",
   "lines": [
    [
     "A",
     "Yann a chomo er ger rak fall eo an amzer.",
     "Yann will stay at home because the weather is bad."
    ],
    [
     "B",
     "Tu a vefe neuze da unaniñ ar vro bremañ.",
     "So there would now be a way to unify the country."
    ],
    [
     "A",
     "Gant se e oa bet boulc’het an hent a gase d’an unaniezh.",
     "Thus was initiated the process that led to union."
    ],
    [
     "B",
     "Pemp devezh diwezhatoc'h e varvas diwar ul lamm-kalon d'an oad a 50 vloaz.",
     "She died of a heart attack five days later at age 50."
    ],
    [
     "A",
     "Disklêriet en deus e oa nec'het gant ar feulster na glote ket gant mennozhioù ar C'hoarioù Olimpek.",
     "He said he was distressed by the violence which did not correspond to the values of the Olympic Games."
    ],
    [
     "B",
     "Gounit a ra ar gomunouriezh kalz tachenn e Breizh abalamour d'ar roll a-bouez en deus bet ar PCF hag an URSS er brezel.",
     "Communism then gained a lot of ground in Brittany because of the important role that the PCF and the USSR had in the war."
    ]
   ],
   "qs": [
    {
     "q": "Why will Yann stay at home?",
     "a": [
      "The weather is bad",
      "fall eo an amzer"
     ]
    },
    {
     "q": "What was distressed by the violence?",
     "a": [
      "He was",
      "a man"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences that give a cause and its result: why someone stays at home, what happened because of a role or a decision and what follows from it. Use rak for a reason, gant se and neuze for a result. Keep to the cause and effect patterns practised in this unit.",
   "sub": "A good answer gives each reason with rak or abalamour and each result with gant se or neuze.",
   "use": [
    "rak",
    "abalamour",
    "diwar"
   ],
   "model": [
    "Yann a chomo er ger rak fall eo an amzer. Gounit a ra ar gomunouriezh kalz tachenn e Breizh abalamour d'ar roll a-bouez en deus bet ar PCF hag an URSS er brezel. Pemp devezh diwezhatoc'h e varvas diwar ul lamm-kalon d'an oad a 50 vloaz. Gant se e oa bet boulc’het an hent a gase d’an unaniezh.",
    "The model gives a reason with rak, a cause with abalamour, and two results with gant se and neuze."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Precise figures: eus, d’an nebeutañ, nebeutoc'h eget",
  "goal": "Report percentages, minimums and numbers precisely.",
  "can": [
   "I can give a percentage with eus: 80% eus an dud.",
   "I can say at least with d’an nebeutañ and less than with nebeutoc'h eget.",
   "I can report numbers with miliadoù a dud and un ugent den bennak."
  ],
  "words": [
   [
    "nebeutañ",
    "least",
    "adj"
   ],
   [
    "nebeutoc'h",
    "less",
    "adj"
   ],
   [
    "miliadoù",
    "thousands",
    "n"
   ],
   [
    "c'hresk",
    "growth (after ur)",
    "n"
   ],
   [
    "dilhad",
    "clothes",
    "n"
   ],
   [
    "gwerzhet",
    "sold",
    "v"
   ],
   [
    "lazhet",
    "killed",
    "v"
   ],
   [
    "gloazet",
    "injured",
    "v"
   ],
   [
    "naontekvet",
    "nineteenth",
    "adj"
   ],
   [
    "ugent",
    "twenty",
    "num"
   ],
   [
    "skol-vamm",
    "kindergarten",
    "n"
   ],
   [
    "kembraeg",
    "Welsh",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise figures: eus, d’an nebeutañ and nebeutoc'h eget",
   "summary": "Say d’an nebeutañ 80% eus an dud (at least 80% of the people).",
   "body": [
    "A percentage takes **eus** for the whole it belongs to: **80% eus an dud** (80% of the people), **15 % eus an dilhad** (15% of the clothes) and **60 % eus an dud** (60% of people).",
    "For at least use **d’an nebeutañ**: **E deroù an naontekvet kantved e oa, d’an nebeutañ, 80% eus an dud o komz kembraeg** (at the beginning of the nineteenth century at least 80% of people spoke Welsh). For less than use **nebeutoc'h eget**: **a c'hounez nebeutoc'h eget 1 $ bemdez** (who earn less than $1 a day).",
    "Large numbers use **miliadoù a dud** (thousands of people): **Miliadoù a dud yaouank (16 345 e 2015) a ya da skolioù seurt-se** (thousands of young people go to such schools). A growth is **ur c'hresk a 35%**. For about use **bennak**: **Un ugent den bennak zo bet lazhet** (some twenty people were killed)."
   ],
   "ex": [
    [
     "Gant ur c'hresk a 35% eus ar veajourien dindan pemp bloaz, emañ Breizh e penn rannvroioù Frañs evit an TER.",
     "With 35% growth in TER use in five years, Brittany ranks first among the regions of France."
    ],
    [
     "Miliadoù a dud yaouank (16 345 e 2015) a ya da skolioù seurt-se adal ar skol-vamm betek fin al lise.",
     "Thousands of young people (16,345 in 2015) are educated in such schools from kindergarten to the end of high school."
    ],
    [
     "E deroù an naontekvet kantved e oa, d’an nebeutañ, 80% eus an dud o komz kembraeg.",
     "At the beginning of the nineteenth century, at least 80% of people spoke Welsh."
    ],
    [
     "Met 60 % eus an dud a c'hounez nebeutoc'h eget 1 $ bemdez a zo merc'hed.",
     "But 60% of people who earn less than $1 a day are women."
    ],
    [
     "E 2002 e oa bet gwerzhet 15 % eus an dilhad er chadennoù bras-se.",
     "15% of clothes sold in 2002 were sold by these large chains."
    ],
    [
     "Un ugent den bennak zo bet lazhet ha meur a gant den gloazet zo.",
     "Some twenty people were killed and more than a hundred people injured."
    ]
   ],
   "drills": [
    [
     "Say in Breton: At the beginning of the nineteenth century, at least 80% of people spoke Welsh.",
     [
      "E deroù an naontekvet kantved e oa, d’an nebeutañ, 80% eus an dud o komz kembraeg."
     ]
    ],
    [
     "Say in Breton: But 60% of people who earn less than $1 a day are women.",
     [
      "Met 60 % eus an dud a c'hounez nebeutoc'h eget 1 $ bemdez a zo merc'hed."
     ]
    ],
    [
     "Say in Breton: 15% of clothes sold in 2002 were sold by these large chains.",
     [
      "E 2002 e oa bet gwerzhet 15 % eus an dilhad er chadennoù bras-se."
     ]
    ],
    [
     "Say in Breton: Some twenty people were killed and more than a hundred people injured.",
     [
      "Un ugent den bennak zo bet lazhet ha meur a gant den gloazet zo."
     ]
    ],
    [
     "Say in Breton: With 35% growth in TER use in five years, Brittany ranks first among the regions of France.",
     [
      "Gant ur c'hresk a 35% eus ar veajourien dindan pemp bloaz, emañ Breizh e penn rannvroioù Frañs evit an TER."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The numbers",
   "lines": [
    [
     "A",
     "E deroù an naontekvet kantved e oa, d’an nebeutañ, 80% eus an dud o komz kembraeg.",
     "At the beginning of the nineteenth century, at least 80% of people spoke Welsh."
    ],
    [
     "B",
     "Met 60 % eus an dud a c'hounez nebeutoc'h eget 1 $ bemdez a zo merc'hed.",
     "But 60% of people who earn less than $1 a day are women."
    ],
    [
     "A",
     "E 2002 e oa bet gwerzhet 15 % eus an dilhad er chadennoù bras-se.",
     "15% of clothes sold in 2002 were sold by these large chains."
    ],
    [
     "B",
     "Miliadoù a dud yaouank (16 345 e 2015) a ya da skolioù seurt-se adal ar skol-vamm betek fin al lise.",
     "Thousands of young people (16,345 in 2015) are educated in such schools from kindergarten to the end of high school."
    ],
    [
     "A",
     "Gant ur c'hresk a 35% eus ar veajourien dindan pemp bloaz, emañ Breizh e penn rannvroioù Frañs evit an TER.",
     "With 35% growth in TER use in five years, Brittany ranks first among the regions of France."
    ],
    [
     "B",
     "Un ugent den bennak zo bet lazhet ha meur a gant den gloazet zo.",
     "Some twenty people were killed and more than a hundred people injured."
    ]
   ],
   "qs": [
    {
     "q": "How many people spoke Welsh at least?",
     "a": [
      "80%",
      "at least 80%"
     ]
    },
    {
     "q": "Who earns less than $1 a day?",
     "a": [
      "60% of people, mostly women",
      "women"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences that report figures: a percentage, a minimum, a number of thousands and a growth. Use eus for percentages, nebeutoc'h eget for less than and miliadoù for thousands. Keep it factual and short, as in a report, and use only the patterns practised in this unit.",
   "sub": "A good answer gives each figure with the right phrase (eus, nebeutoc'h eget, miliadoù, c'hresk) and says what is measured.",
   "use": [
    "miliadoù",
    "nebeutoc'h",
    "c'hresk"
   ],
   "model": [
    "Gant ur c'hresk a 35% eus ar veajourien dindan pemp bloaz, emañ Breizh e penn rannvroioù Frañs evit an TER. Met 60 % eus an dud a c'hounez nebeutoc'h eget 1 $ bemdez a zo merc'hed. E 2002 e oa bet gwerzhet 15 % eus an dilhad er chadennoù bras-se. Miliadoù a dud yaouank (16 345 e 2015) a ya da skolioù seurt-se adal ar skol-vamm betek fin al lise.",
    "The model gives a growth, a percentage with less than, a percentage with eus and ends with thousands."
   ]
  }
 }
]);
