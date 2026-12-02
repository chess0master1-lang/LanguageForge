import { advBlock } from './_adv.js';

// Fijian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FJ = advBlock('fj', 30, [
 {
  "level": "A2",
  "title": "Baleta ni: giving reasons",
  "goal": "Give a reason for a fact or an opinion with baleta ni, baleta and ni.",
  "can": [
   "I can add a reason clause with baleta ni (because).",
   "I can give a noun-phrase reason with baleta na … (because of the …).",
   "I can say why a language is easy or hard to learn."
  ],
  "words": [
   [
    "baleta ni",
    "because",
    "conj"
   ],
   [
    "rawarawa",
    "easy",
    "adj"
   ],
   [
    "cavuti",
    "pronounced",
    "v"
   ],
   [
    "ivolavola",
    "written form, spelling",
    "n"
   ],
   [
    "yatuvosa",
    "sentence",
    "n"
   ],
   [
    "ivakatakilakila",
    "sign",
    "n"
   ],
   [
    "matanivola",
    "letter of the alphabet",
    "n"
   ],
   [
    "ibalebale",
    "meaning",
    "n"
   ],
   [
    "duidui",
    "different",
    "adj"
   ],
   [
    "volai",
    "written",
    "v"
   ],
   [
    "muria",
    "follow",
    "v"
   ],
   [
    "vakaturi",
    "established",
    "v"
   ],
   [
    "icula",
    "needle",
    "n"
   ],
   [
    "poisoni",
    "poison",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving reasons with baleta ni",
   "summary": "Put baleta ni before a clause to give a reason: E vuqa na baravi, baleta ni rua na icurucuru e Okaladi (there are many beaches, because Auckland has two harbours).",
   "body": [
    "To give a reason, put **baleta ni** ('because') in front of a whole clause. In **Na icula sitila ena vude ena dela ni wai baleta ni kaukauwa e tiko e delana** the main statement comes first (the needle floats on the water) and the reason clause follows it.",
    "When the reason is a noun phrase rather than a clause, **baleta** is followed directly by **na**: **Era dau mate na ika baleta na levu ni poisoni e kune ena wai** ('fish often die because of the amount of poison found in the water').",
    "A plain **ni** can also introduce the reason clause. In **E rawarawa sara na cavuti ni vosa vaka Itali ni levu na vosa e cavuti ga me vaka ga na kena ivolavola**, the part after **ni** explains why Italian is easy to pronounce: most words are pronounced as they are written.",
    "The reason may follow a comma: **E vuqa na baravi, baleta ni rua na icurucuru e Okaladi**. Reasons can also be chained: in the Catalan example below, **ni a vakaturi ena lawa** ('because it was established by law') is followed by **baleta ni imatai ni vosa ena vanua qori** ('because it is the first language there')."
   ],
   "ex": [
    [
     "Na icula sitila ena vude ena dela ni wai baleta ni kaukauwa e tiko e delana.",
     "The steel needle floats on top of the water because of the force on its surface."
    ],
    [
     "Era dau mate na ika baleta na levu ni poisoni e kune ena wai.",
     "Fish often die because of the high amount of poison in the water."
    ],
    [
     "E vuqa na baravi, baleta ni rua na icurucuru e Okaladi. Na kena e kilai e tiko ena tolu na vanua.",
     "There are many beaches, because Auckland has two harbours. The best-known ones are in three areas."
    ],
    [
     "E rawarawa sara na cavuti ni vosa vaka Itali ni levu na vosa e cavuti ga me vaka ga na kena ivolavola.",
     "Pronunciation is easy in Italian because most words are pronounced just as they are written."
    ],
    [
     "Ia e levu na ivakatakilakila ni vanua qori e volai ga vakaCatalan ni a vakaturi ena lawa baleta ni imatai ni vosa ena vanua qori.",
     "However, most signs there are written only in Catalan, because the law established it as the first language there."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: Fish often die because of the high amount of poison in the water.",
     [
      "Era dau mate na ika baleta na levu ni poisoni e kune ena wai."
     ]
    ],
    [
     "Say in Fijian: The steel needle floats on top of the water because of the force on its surface.",
     [
      "Na icula sitila ena vude ena dela ni wai baleta ni kaukauwa e tiko e delana."
     ]
    ],
    [
     "Say in Fijian: Pronunciation is easy in Italian because most words are pronounced just as they are written.",
     [
      "E rawarawa sara na cavuti ni vosa vaka Itali ni levu na vosa e cavuti ga me vaka ga na kena ivolavola."
     ]
    ],
    [
     "Say in Fijian: Persian has a fairly easy grammar that mostly follows regular patterns.",
     [
      "Na vosa vaka Pesia e rawarawa sara e muria ga na ivakarau ni yatuvosa eso."
     ]
    ],
    [
     "Say in Fijian: There are many beaches, because Auckland has two harbours. The best-known ones are in three areas.",
     [
      "E vuqa na baravi, baleta ni rua na icurucuru e Okaladi. Na kena e kilai e tiko ena tolu na vanua."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "E dredre se rawarawa?",
   "lines": [
    [
     "A",
     "Au vulica tiko na vosa vakaviti.",
     "I am learning Fijian."
    ],
    [
     "B",
     "E dredre se rawarawa?",
     "Is it hard or easy?"
    ],
    [
     "A",
     "E rawarawa sara, baleta ni levu na vosa e cavuti ga me vaka ga na kena ivolavola.",
     "It is quite easy, because most words are pronounced just as they are written."
    ],
    [
     "B",
     "Na vosa vaka Pesia e rawarawa sara e muria ga na ivakarau ni yatuvosa eso.",
     "Persian has a fairly easy grammar that mostly follows regular patterns."
    ],
    [
     "A",
     "Jilou?",
     "Pardon?"
    ],
    [
     "B",
     "Na vosa vaka Pesia e rawarawa sara.",
     "Persian is very easy."
    ],
    [
     "A",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Why does A find the language easy?",
     "a": [
      "Most words are pronounced as they are written",
      "because words are pronounced as written"
     ]
    },
    {
     "q": "Which language does B say is easy?",
     "a": [
      "Persian"
     ]
    }
   ]
  },
  "text": {
   "title": "Na vosa ena vanua tani",
   "kind": "Article",
   "paras": [
    [
     "Na vosa vaka Pesia e rawarawa sara e muria ga na ivakarau ni yatuvosa eso. E rawarawa sara na cavuti ni vosa vaka Itali ni levu na vosa e cavuti ga me vaka ga na kena ivolavola.",
     "Persian has a fairly easy grammar that mostly follows regular patterns. Pronunciation is easy in Italian because most words are pronounced just as they are written."
    ],
    [
     "Ia e levu na ivakatakilakila ni vanua qori e volai ga vakaCatalan ni a vakaturi ena lawa baleta ni imatai ni vosa ena vanua qori. Ia na vosa vakaSipeni e vakayagataki vakalevu ena gaunisala ni veitosoyaki kei na so tale na vanua.",
     "In Catalonia, however, most signs are written only in Catalan, because the law established it as the first language there. Yet Spanish is also widely used in public transport and other places."
    ],
    [
     "Mo nanuma tale ga ni duidui na kena cavuti na matanivola r kei na rr: caro e kena ibalebale dia, na carro ena yasana adua e kena ibalebale na qiqi.",
     "In Spanish, also remember to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ]
   ],
   "qs": [
    {
     "q": "Why are most signs written in Catalan?",
     "a": [
      "Because the law established it as the first language",
      "it is the first language by law"
     ]
    },
    {
     "q": "Which two letters must be pronounced differently in Spanish?",
     "a": [
      "r and rr"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (80 to 150 words) about a language you know or are learning. Say whether it is easy or difficult and give at least two reasons with baleta ni or ni.",
   "sub": "Names the language, says whether it is easy or hard, and gives two reasons introduced by baleta ni or ni.",
   "use": [
    "rawarawa",
    "cavuti",
    "baleta ni"
   ],
   "model": [
    "Au vulica tiko na vosa vakaviti. E rawarawa sara na cavuti ni vosa vakaviti, baleta ni levu na vosa e cavuti ga me vaka ga na kena ivolavola. Na vosa vaka Pesia e rawarawa sara e muria ga na ivakarau ni yatuvosa eso. Au taleitaka na vosa vakaviti.",
    "The model states the topic, gives a reason with baleta ni, and compares with another language."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ni oti, qai: telling events in order",
  "goal": "Narrate past events in sequence with ni oti, qai, se bera and me yacova.",
  "can": [
   "I can say what happened after an event with ni oti na …",
   "I can mark the next step of a story with qai and ka qai.",
   "I can say what came before with se bera and how long something lasted with me yacova."
  ],
  "words": [
   [
    "vakacalaka",
    "accident",
    "n"
   ],
   [
    "ivalu",
    "war, battle",
    "n"
   ],
   [
    "vakavakarau",
    "prepare, get ready",
    "v"
   ],
   [
    "lakolako",
    "trip, journey",
    "n"
   ],
   [
    "sotava",
    "encounter, meet with",
    "v"
   ],
   [
    "butakoci",
    "robbed",
    "v"
   ],
   [
    "pairate",
    "pirate",
    "n"
   ],
   [
    "drotaka",
    "escape from",
    "v"
   ],
   [
    "vesu",
    "arrested",
    "v"
   ],
   [
    "tomani",
    "join",
    "v"
   ],
   [
    "se bera",
    "before",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "Ni oti introduces what came first and qai the next step: Ni oti na vakacalaka, e kau ki valenibula o Gibson ka qai mate kina (after the accident Gibson was taken to hospital, where he later died).",
   "body": [
    "**Ni oti** + an event means 'after'. In **Ni oti na vakacalaka, e kau ki valenibula o Gibson** the accident comes first, then the main clause tells what followed. With **sa** the event is presented as completed: **Ni sa oti na ivalu e Varanise** ('when the battle for France was over').",
    "**qai** stands before the verb and marks the next step: **E qai vakau yani ki na Valenibula e Addenbrooke** ('he was then moved to Addenbrooke's Hospital'). In **o Jamani qai tekivu vakavakarau** it follows the subject. Joined to a previous clause it appears as **ka qai**: **ka qai mate kina** ('and later died there').",
    "**Se bera** + a noun means 'before': **Se bera na Simpsons, o Simon a cakacaka ena vica vata na itutu** ('before The Simpsons, Simon had worked in several positions'). Note the past marker **a** in the main clause.",
    "**me yacova** marks the end point of a period, 'until': **E tomani ira ena 1945 ka tiko ekea me yacova na 1958** ('he joined them in 1945 and stayed there until 1958')."
   ],
   "ex": [
    [
     "Ni oti na vakacalaka, e kau ki valenibula o Gibson ka qai mate kina.",
     "After the accident, Gibson was taken to hospital, where he later died."
    ],
    [
     "Ni sa oti na ivalu e Varanise, o Jamani qai tekivu vakavakarau me ravuta na yanuyanu vaka Peretania.",
     "With the battle for France over, Germany then began to get ready to invade the island of Britain."
    ],
    [
     "E qai vakau yani ki na Valenibula e Addenbrooke e Cambridge.",
     "He was subsequently moved to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "Se bera na Simpsons, o Simon a cakacaka ena vica vata na itutu ena vanua ni cakayaloyalo.",
     "Before The Simpsons, Simon had worked in several positions in television."
    ],
    [
     "E tomani ira ena 1945 ka tiko ekea me yacova na 1958.",
     "He joined them in 1945 and stayed there until 1958."
    ],
    [
     "Era sa qai bokoca na buka na dauniboko buka ni rauta na 11:35pm.",
     "The firefighters finally put out the fire at about 11:35 pm."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: He was subsequently moved to Addenbrooke's Hospital in Cambridge.",
     [
      "E qai vakau yani ki na Valenibula e Addenbrooke e Cambridge."
     ]
    ],
    [
     "Say in Fijian: After the accident, Gibson was taken to hospital, where he later died.",
     [
      "Ni oti na vakacalaka, e kau ki valenibula o Gibson ka qai mate kina."
     ]
    ],
    [
     "Say in Fijian: He joined them in 1945 and stayed there until 1958.",
     [
      "E tomani ira ena 1945 ka tiko ekea me yacova na 1958."
     ]
    ],
    [
     "Say in Fijian: Before The Simpsons, Simon had worked in several positions in television.",
     [
      "Se bera na Simpsons, o Simon a cakacaka ena vica vata na itutu ena vanua ni cakayaloyalo."
     ]
    ],
    [
     "Say in Fijian: Then the Whirling Dervishes took to the stage.",
     [
      "Ka qai nona na veivakamarautaki o Whirling Dervishes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na lakolako",
   "lines": [
    [
     "A",
     "Sa dede da sega ni sota!",
     "Long time no see!"
    ],
    [
     "B",
     "Lo! Au a lako i Nepal.",
     "Yes! I went to Nepal."
    ],
    [
     "A",
     "E vakacava na lakolako?",
     "How was the trip?"
    ],
    [
     "B",
     "Ena gauna ni lakolako oqo, au sotava na leqa ena vuqa na gauna.",
     "During this trip I ran into trouble many times."
    ],
    [
     "A",
     "Na cava e yaco?",
     "What happened?"
    ],
    [
     "B",
     "Au a tauvimate, qai lako i na valenibula.",
     "I fell ill, then went to the hospital."
    ],
    [
     "A",
     "Ni oti, o qai lesu mai?",
     "After that, did you come back?"
    ],
    [
     "B",
     "Lo, au qai lesu i Suva.",
     "Yes, then I came back to Suva."
    ]
   ],
   "qs": [
    {
     "q": "Where did B travel?",
     "a": [
      "Nepal",
      "to Nepal"
     ]
    },
    {
     "q": "What did B do after falling ill?",
     "a": [
      "went to the hospital",
      "went to hospital"
     ]
    }
   ]
  },
  "text": {
   "title": "Na lakolako nei Iwasaki",
   "kind": "Story",
   "paras": [
    [
     "Ena gauna ni lakolako oqo, e sotava na leqa o Iwasaki ena vuqa na gauna.",
     "During his trip, Iwasaki ran into trouble on many occasions."
    ],
    [
     "E butakoci koya o ira na pairate, ka laukati mai Tibei ena koli gaga.",
     "He was robbed by pirates and attacked in Tibet by a rabid dog."
    ],
    [
     "E drotaka na vakamau mai Nepal ka qai vesu mai Inidia.",
     "He escaped marriage in Nepal and was then arrested in India."
    ]
   ],
   "qs": [
    {
     "q": "Where was Iwasaki attacked by a dog?",
     "a": [
      "in Tibet",
      "Tibet"
     ]
    },
    {
     "q": "What happened to him in India?",
     "a": [
      "he was arrested",
      "arrested"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "E kaya ni: reporting what people said",
  "goal": "Report statements and quotations with kaya ni, tukuna ni and e kaya o.",
  "can": [
   "I can report a statement with kaya ni or tukuna ni.",
   "I can attribute a direct quotation with e kaya o …",
   "I can say who was told something with tukuna vei …"
  ],
  "words": [
   [
    "tukuna ni",
    "say that, state that",
    "phrase"
   ],
   [
    "ripotetaka",
    "report",
    "v"
   ],
   [
    "ripotetaki",
    "reported",
    "v"
   ],
   [
    "mavoa",
    "injured",
    "v"
   ],
   [
    "kidacala",
    "shocked",
    "adj"
   ],
   [
    "turaganilewa",
    "judge",
    "n"
   ],
   [
    "valeniveivesu",
    "prison",
    "n"
   ],
   [
    "kovana",
    "governor",
    "n"
   ],
   [
    "valenivolavola",
    "office",
    "n"
   ],
   [
    "tinana",
    "his or her mother",
    "n"
   ],
   [
    "coqa",
    "crash",
    "n"
   ],
   [
    "siqema",
    "suspect",
    "v"
   ],
   [
    "itukutuku",
    "news, information",
    "n"
   ],
   [
    "rogoca",
    "hear",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting statements",
   "summary": "Use kaya ni or tukuna ni + clause: E tukuna na valenivolavola ni kovana ni tinikaciwa na ovisa era mavoa kina (the governor's office said nineteen of the injured were police officers).",
   "body": [
    "To report what someone said, give the speaker and then **kaya ni** or **tukuna ni** followed by the reported clause: **Era kaya na ovisa ni ratou siqema ...** ('the police said that they suspect ...'). The plural **era** agrees with **na ovisa**.",
    "With **tukuna** the speaker can be an institution: **E tukuna na valenivolavola ni kovana ni tinikaciwa na ovisa era mavoa kina**. Here the first **ni** links 'office' and 'governor', the second introduces what was said.",
    "A direct quotation comes first, then **e kaya o** + speaker: **\"Keitou kidacala saraga,\" e kaya o tinana** ('\"We were all simply in shock,\" the mother said').",
    "The person told is added with **vei**: **E a tukuna vei Blake na turaganilewa ni na ...** ('the judge told Blake that ...'). Inside the reported clause **na** marks what will happen. For official reports use **ripotetaka** or the passive **ripotetaki**: **e tukuna ni sega ni dua na vakacaca e a ripotetaki** ('said that no damage was reported')."
   ],
   "ex": [
    [
     "Era kaya na ovisa ni ratou siqema ni vakaitavi na matailawalawa na Daesh (ISIL).",
     "Police said they suspect a Daesh (ISIL) militant of involvement in the attack."
    ],
    [
     "E tukuna na valenivolavola ni kovana ni tinikaciwa na ovisa era mavoa kina.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "\"Keitou kidacala saraga,\" e kaya o tinana.",
     "\"We were all simply in shock,\" the mother said."
    ],
    [
     "E a tukuna vei Blake na turaganilewa ni na “itinitini ni veilewai qo” oya na bala ki valeniveivesu.",
     "The judge told Blake that the end of this case would be his going to prison."
    ],
    [
     "Na tabacakacaka ni Veivuke mai na Norhern Marianas e tukuna ni sega ni dua na vakacaca e a ripotetaki.",
     "The Northern Marianas emergency management office said that no damage had been reported."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: \"We were all simply in shock,\" the mother said.",
     [
      "\"Keitou kidacala saraga,\" e kaya o tinana."
     ]
    ],
    [
     "Say in Fijian: The governor's office said nineteen of the injured were police officers.",
     [
      "E tukuna na valenivolavola ni kovana ni tinikaciwa na ovisa era mavoa kina."
     ]
    ],
    [
     "Say in Fijian: The Northern Marianas emergency management office said that no damage had been reported.",
     [
      "Na tabacakacaka ni Veivuke mai na Norhern Marianas e tukuna ni sega ni dua na vakacaca e a ripotetaki."
     ]
    ],
    [
     "Say in Fijian: Police said that the body appeared to have been there for about a day.",
     [
      "Era kaya na ovisa ni laurai ena yago ni sa davo toka e keya ka sa oti e vica vata na siga."
     ]
    ],
    [
     "Say in Fijian: Police said they suspect a Daesh (ISIL) militant of involvement in the attack.",
     [
      "Era kaya na ovisa ni ratou siqema ni vakaitavi na matailawalawa na Daesh (ISIL)."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na itukutuku ni coqa",
   "lines": [
    [
     "A",
     "Ni sa yadra!",
     "Good morning!"
    ],
    [
     "B",
     "Ni sa yadra! O rogoca na itukutuku ni coqa?",
     "Good morning! Did you hear the news about the crash?"
    ],
    [
     "A",
     "Lo. Na draiva ni lori, e yabaki 64, e sega ni mavoa ena coqa.",
     "Yes. The truck driver, who is 64, was not injured in the crash."
    ],
    [
     "B",
     "Ia na ovisa?",
     "And the police?"
    ],
    [
     "A",
     "Era kaya na ovisa ni sega ni dua e mate.",
     "The police said that nobody died."
    ],
    [
     "B",
     "Vinaka. Au na tukuna vei tinaqu.",
     "Thanks. I will tell my mother."
    ]
   ],
   "qs": [
    {
     "q": "Was the truck driver injured?",
     "a": [
      "No",
      "he was not injured"
     ]
    },
    {
     "q": "What did the police say?",
     "a": [
      "that nobody died",
      "nobody died"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dau and wasoma: habits and frequency",
  "goal": "Describe habits, frequency and change with dau, wasoma, vakalevu and veisau.",
  "can": [
   "I can describe a habit with dau + verb.",
   "I can add frequency with wasoma and vakalevu.",
   "I can say that something changes with veisau and vakatau."
  ],
  "words": [
   [
    "wasoma",
    "regularly, often",
    "adv"
   ],
   [
    "kele",
    "stop (of a vehicle)",
    "v"
   ],
   [
    "hangi",
    "earth oven",
    "n"
   ],
   [
    "tavu",
    "roast, bake",
    "v"
   ],
   [
    "vakayakavi",
    "for the evening meal",
    "adv"
   ],
   [
    "basi",
    "bus",
    "n"
   ],
   [
    "veisau",
    "change",
    "v"
   ],
   [
    "vakatau",
    "depending on",
    "v"
   ],
   [
    "gadivi",
    "visited for leisure",
    "v"
   ],
   [
    "vakalevu",
    "a lot, greatly",
    "adv"
   ],
   [
    "iloilo",
    "lens, glass",
    "n"
   ],
   [
    "nanumi",
    "thought of, considered",
    "v"
   ],
   [
    "dakoba",
    "comfortable",
    "adj"
   ],
   [
    "lalai",
    "small (of several)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change",
   "summary": "Put dau before the verb for a habit: E dau caka na hangi me tavu kina na kakana me vakayakavi (a hangi is usually made to roast food for the evening meal).",
   "body": [
    "**dau** before a verb marks something that happens habitually or as a rule: **E dau caka na hangi me tavu kina na kakana me vakayakavi**. In **e dau lako wasoma e Sintra qai dau kele i Cabo da Roca** both verbs carry **dau**: the bus regularly goes to Sintra and usually stops at Cabo da Roca.",
    "**wasoma** after the verb adds 'regularly, often', and **vakalevu** adds 'a lot': **E sa vanua dau gadivi vakalevu ena gauna qo** ('it is now a place much visited'). The same sentence shows **era dau caka tu kina** for things that always go on there.",
    "**dau** also combines with a passive verb: **e dau nanumi tu na vanua qo me “Hawaii down under”** ('these islands are often thought of as \"Hawaii down under\"').",
    "For a habit that has lasted a long time, **sa dau ... tiko mai** is used: **Era sa dau vakayagataka sara tiko mai na tamata na iloilo** ('people have been using lenses'). To say something changes, use **veisau**; **vakatau** adds what it depends on: **E veisau na roka ni waini kaveti ka vakatau ena ivakatagedegede ni acidi se basic**."
   ],
   "ex": [
    [
     "E dau caka na hangi me tavu kina na kakana me vakayakavi.",
     "A hangi is usually made to roast food for the evening meal."
    ],
    [
     "Na Scotturb Bus 403 e dau lako wasoma e Sintra qai dau kele i Cabo da Roca.",
     "Scotturb Bus 403 travels regularly to Sintra, stopping at Cabo da Roca."
    ],
    [
     "E sa vanua dau gadivi vakalevu ena gauna qo qai levu na ka era dau caka tu kina ena siga kei na bogi.",
     "It is now a much-visited place, and a lot always goes on there, day and night."
    ],
    [
     "Ni tautauvata ga na kena gauna kei Hawaii, e dau nanumi tu na vanua qo me “Hawaii down under”.",
     "With the same time zone as Hawaii, the islands are often thought of as \"Hawaii down under\"."
    ],
    [
     "Era sa dau vakayagataka sara tiko mai na tamata na iloilo ni vakalevutaki ka me vica vata na udolu na yabaki.",
     "Humans have been using magnifying lenses for thousands of years."
    ],
    [
     "E veisau na roka ni waini kaveti ka vakatau ena ivakatagedegede ni acidi se basic (alkaline).",
     "The cabbage juice changes colour depending on how acidic or basic (alkaline) the chemical is."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: A hangi is usually made to roast food for the evening meal.",
     [
      "E dau caka na hangi me tavu kina na kakana me vakayakavi."
     ]
    ],
    [
     "Say in Fijian: Scotturb Bus 403 travels regularly to Sintra, stopping at Cabo da Roca.",
     [
      "Na Scotturb Bus 403 e dau lako wasoma e Sintra qai dau kele i Cabo da Roca."
     ]
    ],
    [
     "Say in Fijian: Most districts are served by small Japanese Coaster buses, which are comfortable and sturdy.",
     [
      "E levu na vanua era dau gole kina na basi lalai na Japanese Coaster, e bau dakoba toka qai kaukaua vinaka."
     ]
    ],
    [
     "Say in Fijian: Music is often recorded on computers to store it and mix the sounds together.",
     [
      "Sa katoni vakalevu na ivakatagi ena kompiuta vereverea me maroroya qai wakia vata na rorogo."
     ]
    ],
    [
     "Say in Fijian: The cabbage juice changes colour depending on how acidic or basic (alkaline) the chemical is.",
     [
      "E veisau na roka ni waini kaveti ka vakatau ena ivakatagedegede ni acidi se basic (alkaline)."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na basi",
   "lines": [
    [
     "A",
     "O dau lako i Suva ena basi?",
     "Do you usually go to Suva by bus?"
    ],
    [
     "B",
     "Lo, au dau lako wasoma ena basi.",
     "Yes, I often go by bus."
    ],
    [
     "A",
     "E dau kele i na makete?",
     "Does it usually stop at the market?"
    ],
    [
     "B",
     "Lo, e dau kele i na makete qai lako i matasawa.",
     "Yes, it usually stops at the market and then goes to the beach."
    ],
    [
     "A",
     "Ena Vakaraubuka, keimami dau caka na hangi.",
     "On Saturdays we usually make a hangi."
    ],
    [
     "B",
     "E dau caka na hangi me tavu kina na kakana me vakayakavi.",
     "A hangi is usually made to roast food for the evening meal."
    ],
    [
     "A",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "How does B usually travel to Suva?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "What does A's family do on Saturdays?",
     "a": [
      "make a hangi",
      "they make a hangi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80 to 150 words) about your weekly routine: how you travel, where you usually go and what you usually eat. Use dau for each habit and wasoma for something you do often.",
   "sub": "Describes at least four habits with dau + verb, uses wasoma once, and names places and times.",
   "use": [
    "wasoma",
    "kele",
    "hangi"
   ],
   "model": [
    "Au dau lako wasoma i Suva ena basi. Na basi e dau kele i na makete. Ena siga kei na bogi e levu na ka era dau caka tu kina. Ena Vakaraubuka, keimami dau caka na hangi. E dau caka na hangi me tavu kina na kakana me vakayakavi.",
    "The model puts dau before every habitual verb and adds wasoma and a time expression."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sa … oti, se sega ni: results so far",
  "goal": "Talk about results and experiences up to now with sa … oti, se sega ni, bau and me yacova mai oqo.",
  "can": [
   "I can say something is already done with sa … oti.",
   "I can say something has not happened yet with se sega ni and me yacova mai oqo.",
   "I can talk about earlier experiences with a and bau."
  ],
  "words": [
   [
    "me yacova mai oqo",
    "so far, up to now",
    "phrase"
   ],
   [
    "vakadeitaki",
    "confirmed",
    "v"
   ],
   [
    "vesuli",
    "hostage",
    "n"
   ],
   [
    "sereki",
    "freed, rescued",
    "v"
   ],
   [
    "waluvu",
    "flood",
    "n"
   ],
   [
    "vakailesilesi",
    "authorities, officials",
    "n"
   ],
   [
    "bau",
    "ever",
    "adv"
   ],
   [
    "kisi",
    "case",
    "n"
   ],
   [
    "yacana",
    "his or her name",
    "n"
   ],
   [
    "kilai",
    "known",
    "v"
   ],
   [
    "cina",
    "light, lamp",
    "n"
   ],
   [
    "vakarautaki",
    "prepared, set up",
    "v"
   ],
   [
    "sotia",
    "soldier",
    "n"
   ],
   [
    "kune",
    "found, occur",
    "v"
   ]
  ],
  "grammar": {
   "title": "Results and experiences so far",
   "summary": "Use me yacova mai oqo with se sega ni for 'not yet so far': me yacova mai oqo, se sega ni dua na vakacaca se waluvu esa ripotetaki mai (so far no damage or flooding has been reported).",
   "body": [
    "**sa** before the verb presents a state as reached, and **oti** after it marks the action as completed: **e ono era sa vakadeitaki oti me yacova mai oqo** ('six have already been confirmed so far').",
    "**me yacova mai oqo** ('up to now') frames a result so far. With **se sega ni** it says something has not (yet) happened: **ia, me yacova mai oqo, se sega ni dua na vakacaca se waluvu esa ripotetaki mai** ('but so far no damage or flooding has been reported').",
    "**se sega ni** alone means 'still not': **Se sega ni kilai na yacana vei ira na vakailesilesi** ('his name is still not known to the authorities').",
    "For earlier experiences the past marker **a** is used, and **bau** adds 'ever': **E a se sega ni dua na leqa vaka oqo e a bau kune mai Haiti** ('no problem like this had ever been found in Haiti'). Compare **E a tiko mai Naijiria o tauvimate** ('the patient had been to Nigeria')."
   ],
   "ex": [
    [
     "E levu vei ira na vesuli era a qai sereki ia e ono era sa vakadeitaki oti me yacova mai oqo.",
     "Several hostages have been rescued, and at least six have been confirmed dead so far."
    ],
    [
     "E vakavuna na uca ena veiyasani yanuyanu, ia, me yacova mai oqo, se sega ni dua na vakacaca se waluvu esa ripotetaki mai.",
     "It brought rain across the islands, but so far no damage or flooding has been reported."
    ],
    [
     "Se sega ni kilai na yacana vei ira na vakailesilesi, e dina ga ni ra sa kila mai ni lewe ni lawalawa ni kai Uighur.",
     "His name is still unknown to the authorities, although they do know he is a member of the Uighur ethnic group."
    ],
    [
     "E rua na itutu ni cina esa vakarautaki tu me qara yani ki lomalagi ena bogi.",
     "Two beams of light have been set up to point skywards overnight."
    ],
    [
     "Ni sebera ni ra yaco mai na sotia. E a se sega ni dua na leqa vaka oqo e a bau kune mai Haiti me tekivu mai na yabaki 1800.",
     "Before the arrival of the soldiers, Haiti had not met problems related to the disease since the 1800s."
    ],
    [
     "E a tiko mai Naijiria o tauvimate, ena gauna a kune kina eso na kisi ni tauvimate na Ebola.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: Two beams of light have been set up to point skywards overnight.",
     [
      "E rua na itutu ni cina esa vakarautaki tu me qara yani ki lomalagi ena bogi."
     ]
    ],
    [
     "Say in Fijian: His name is still unknown to the authorities, although they do know he is a member of the Uighur ethnic group.",
     [
      "Se sega ni kilai na yacana vei ira na vakailesilesi, e dina ga ni ra sa kila mai ni lewe ni lawalawa ni kai Uighur."
     ]
    ],
    [
     "Say in Fijian: The patient had been to Nigeria, where some cases of the Ebola virus have occurred.",
     [
      "E a tiko mai Naijiria o tauvimate, ena gauna a kune kina eso na kisi ni tauvimate na Ebola."
     ]
    ],
    [
     "Say in Fijian: Several hostages have been rescued, and at least six have been confirmed dead so far.",
     [
      "E levu vei ira na vesuli era a qai sereki ia e ono era sa vakadeitaki oti me yacova mai oqo."
     ]
    ],
    [
     "Say in Fijian: It brought rain across the islands, but so far no damage or flooding has been reported.",
     [
      "E vakavuna na uca ena veiyasani yanuyanu, ia, me yacova mai oqo, se sega ni dua na vakacaca se waluvu esa ripotetaki mai."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ni oti na uca",
   "lines": [
    [
     "A",
     "E tau tiko na uca?",
     "Is it raining?"
    ],
    [
     "B",
     "Sa oti na uca.",
     "The rain is over."
    ],
    [
     "A",
     "E levu na vakacaca?",
     "Is there a lot of damage?"
    ],
    [
     "B",
     "Me yacova mai oqo, se sega ni dua na vakacaca se waluvu esa ripotetaki mai.",
     "So far no damage or flooding has been reported."
    ],
    [
     "A",
     "O sa raica na itukutuku?",
     "Have you seen the news yet?"
    ],
    [
     "B",
     "Au se sega ni raica. Au na raica nimataka.",
     "I have not seen it yet. I will see it tomorrow."
    ],
    [
     "A",
     "Ni sa moce!",
     "Good night!"
    ]
   ],
   "qs": [
    {
     "q": "Is it still raining?",
     "a": [
      "No",
      "the rain is over"
     ]
    },
    {
     "q": "Has any damage been reported?",
     "a": [
      "No",
      "no damage so far"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Rairai and e rawa ni: speculating",
  "goal": "Speculate and draw conclusions from evidence with rairai, e rawa ni, ni sa vaka and vakabauta ni.",
  "can": [
   "I can say what is probably the case with rairai.",
   "I can say what may happen with e rawa ni.",
   "I can report a conclusion or belief with ni sa vaka and vakabauta ni."
  ],
  "words": [
   [
    "waicevata",
    "glacier, ice",
    "n"
   ],
   [
    "ucacevata",
    "snow",
    "n"
   ],
   [
    "rairai",
    "probably, apparently",
    "adv"
   ],
   [
    "kaca",
    "break off",
    "v"
   ],
   [
    "lutu",
    "fall",
    "v"
   ],
   [
    "qara",
    "cave",
    "n"
   ],
   [
    "dei",
    "stable, firm",
    "adj"
   ],
   [
    "rerevaki",
    "dangerous",
    "adj"
   ],
   [
    "lalaga",
    "wall",
    "n"
   ],
   [
    "mataqali",
    "kind, type",
    "n"
   ],
   [
    "batibatini",
    "edge",
    "n"
   ],
   [
    "laurai",
    "seen, visible",
    "v"
   ],
   [
    "kasura",
    "collapse",
    "v"
   ]
  ],
  "grammar": {
   "title": "Speculation and deduction",
   "summary": "Put rairai before the verb for what is probably true: O sa na rairai kila vinaka sara na nomu draivataka nomu lori (you probably already know how to drive your car well).",
   "body": [
    "**rairai** before the verb marks something as probable rather than certain: **O sa na rairai kila vinaka sara na nomu draivataka nomu lori** ('you are probably already familiar with driving your car'). In the reading text, **ena rairai sega ni laurai** means 'may not be visible'.",
    "**e rawa ni** + verb says what may possibly happen: **Ena batibatini waicevata lelevu e rawa ni dau kaca na tikini ucacevata se lutu** ('at the edge of large glaciers blocks can break off or fall'). It also presents a possible explanation: **E rawa ni levu na maria ena tikina voleka ni mamare se lila na crust**.",
    "A conclusion drawn from evidence can be given with **ni sa vaka na** ('that they seem to be'): **Na itaba vakalivaliva e vakaraitaka ... ni sa vaka na qara vatu** ('the infrared images show that they are likely caves').",
    "To attribute a belief to a source, use **vakabauta ni** + clause: **E vakabauta o Danielle Lantagne ... ni vu mai vei ira na ivakalesilesi na matedewa oqo** ('Danielle Lantagne believes the outbreak came from the peacekeepers')."
   ],
   "ex": [
    [
     "O sa na rairai kila vinaka sara na nomu draivataka nomu lori kei na veika e rawa ni cakava, ni vakauvatani kei na lori lelevu.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limits."
    ],
    [
     "Ena batibatini waicevata lelevu e rawa ni dau kaca na tikini ucacevata se lutu, se tatiki qai qiqi yani.",
     "At the edge of large glaciers, huge blocks can break loose, fall down, and perhaps jump or roll farther."
    ],
    [
     "Na itaba vakalivaliva e vakaraitaka na duidui ni vakarau ni katakata mai na bogi kei na siga ni sa vaka na qara vatu.",
     "Infrared images show from the temperature differences between night and day that they are likely caves."
    ],
    [
     "E vakabauta o Danielle Lantagne, e dua na kena dau ena mate, ni vu mai vei ira na ivakalesilesi na matedewa oqo.",
     "Danielle Lantagne, an expert on the disease, stated that the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Na Kofi e dua vei ira na kakana e dau vakayagataki ena veisau ivoli e veiyasai vuravura, o rawa ni raica e vica na mataqali ena nomu vanua.",
     "Coffee is one of the world's most traded goods, and you can probably find many types in your home region."
    ],
    [
     "E rawa ni levu na maria ena tikina voleka ni mamare se lila na crust. E rawarawa gona ena lava me kacabote mai ena vanua mamaca.",
     "There may be more maria on the near side because the crust is thinner. It was easier for lava to rise up to the surface."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: Coffee is one of the world's most traded goods, and you can probably find many types in your home region.",
     [
      "Na Kofi e dua vei ira na kakana e dau vakayagataki ena veisau ivoli e veiyasai vuravura, o rawa ni raica e vica na mataqali ena nomu vanua."
     ]
    ],
    [
     "Say in Fijian: At the edge of large glaciers, huge blocks can break loose, fall down, and perhaps jump or roll farther.",
     [
      "Ena batibatini waicevata lelevu e rawa ni dau kaca na tikini ucacevata se lutu, se tatiki qai qiqi yani."
     ]
    ],
    [
     "Say in Fijian: Danielle Lantagne, an expert on the disease, stated that the outbreak was likely caused by the peacekeepers.",
     [
      "E vakabauta o Danielle Lantagne, e dua na kena dau ena mate, ni vu mai vei ira na ivakalesilesi na matedewa oqo."
     ]
    ],
    [
     "Say in Fijian: Infrared images show from the temperature differences between night and day that they are likely caves.",
     [
      "Na itaba vakalivaliva e vakaraitaka na duidui ni vakarau ni katakata mai na bogi kei na siga ni sa vaka na qara vatu."
     ]
    ],
    [
     "Say in Fijian: China's GDP could be larger than that of the United States within two decades.",
     [
      "E rawa ni sivita na GDP ni Amerika o Jaina ena loma ni ruasagavulu na yabaki mai oqo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ena ulunivanua",
   "lines": [
    [
     "A",
     "O sa na rairai kila vinaka sara na gaunisala.",
     "You probably know the path well already."
    ],
    [
     "B",
     "Seqa, au sega ni kila.",
     "No, I don't know it."
    ],
    [
     "A",
     "Qarauna! E sega ni toka dei na waicevata.",
     "Be careful! The glacier is not stable."
    ],
    [
     "B",
     "E rawa ni kaca se lutu?",
     "Can it break off or fall?"
    ],
    [
     "A",
     "Lo, ena batibatini waicevata lelevu e rawa ni dau kaca na tikini ucacevata se lutu.",
     "Yes, at the edge of large glaciers blocks can break off or fall."
    ],
    [
     "B",
     "Ia na qara lailai e cake?",
     "And the small cave up there?"
    ],
    [
     "A",
     "O na rairai vakatabui cegu mo curu rawa.",
     "You will probably have to squeeze to get in."
    ],
    [
     "B",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Why must B be careful?",
     "a": [
      "The glacier is not stable",
      "the ice is not stable"
     ]
    },
    {
     "q": "What might be hard about the small cave?",
     "a": [
      "it is a tight squeeze",
      "you have to squeeze in"
     ]
    }
   ]
  },
  "text": {
   "title": "Na waicevata",
   "kind": "Article",
   "paras": [
    [
     "E sega ni toka dei na waicevata, ra qai teteva sobu na ulunivanua. Ena vakavuna na kakaca, qakilo, ena rairai sega ni laurai ena ikawakawa e ubia na ucacevata.",
     "The glaciers are not stable, but flow down the mountain. This will cause cracks and crevasses, which may be hidden by snow bridges."
    ],
    [
     "Ena batibatini waicevata lelevu e rawa ni dau kaca na tikini ucacevata se lutu, se tatiki qai qiqi yani. Na lalaga kei na delana ena qaravatu e solega na waicevata e rawa ni kasura qai tasogo eso na vanua e cicila toka.",
     "At the edge of glaciers huge blocks break loose, fall down and perhaps jump or roll farther. The walls and roofs of ice caves can collapse and cracks can close."
    ],
    [
     "Kevaka o donuya e dua gauna e lutu vakalevu kina na ucacevata o rawa ni tao rawarawa mo lutu ena dua na gauna lekaleka.",
     "During blizzards, enough snow to get you stuck can fall in a very short time."
    ]
   ],
   "qs": [
    {
     "q": "Why may crevasses not be visible?",
     "a": [
      "They are covered by snow bridges",
      "snow bridges hide them"
     ]
    },
    {
     "q": "What can happen to the walls and roofs of ice caves?",
     "a": [
      "they can collapse",
      "collapse"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Vakavuna, ena vuku ni: cause and effect",
  "goal": "Link causes and effects within and across sentences with vakavuna, ena vuku ni, na vuna and ka … kina.",
  "can": [
   "I can say what causes something with vakavuna ni or vakavuna me.",
   "I can name a cause with ena vuku ni + noun.",
   "I can link a result to an earlier sentence with qo e vakavuna and na vuna, ni."
  ],
  "words": [
   [
    "vakavuna",
    "cause, bring about",
    "v"
   ],
   [
    "vuna",
    "reason, cause",
    "n"
   ],
   [
    "ena vuku ni",
    "because of, owing to",
    "phrase"
   ],
   [
    "vakatatabu",
    "sanctions, ban",
    "n"
   ],
   [
    "veileti",
    "conflict, dispute",
    "n"
   ],
   [
    "ituvaki",
    "situation, conditions",
    "n"
   ],
   [
    "veidigidigi",
    "election",
    "n"
   ],
   [
    "vakaraitaki kudru",
    "protest",
    "n"
   ],
   [
    "vakadredretaka",
    "make more difficult",
    "v"
   ],
   [
    "veimatanitu",
    "nations, states",
    "n"
   ],
   [
    "voli",
    "bought",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "The cause is the subject of vakavuna: Na vakatatabu mai na veimatanitu tani sa vakavuna ni na sega ni rawa ni voli na waqavuka vovou (international sanctions have meant that new aircraft cannot be bought).",
   "body": [
    "With **vakavuna** ('cause') the cause is the subject and the result follows, either as a clause with **ni**: **Na vakatatabu ... sa vakavuna ni na sega ni rawa ni voli na waqavuka vovou**, or with **me**: **Qo e vakavuna me dredre na vakayagataki ni zoom lense** ('this makes cheap zoom lenses hard to use').",
    "With **e vakavuna mai** the sentence starts from the effect and names its cause afterwards: **Na vakaraitaki kudru vakacaca e vakavuna mai na kena sega ni yaco na veidigidigi** ('the violent protests were triggered by the failure to hold elections').",
    "**ena vuku ni** + noun gives the cause inside a clause: **era sotava e levu sara na ituvaki dredre ena vuku ni veileti vakamatatamata** ('they have faced many difficult situations because of ethnic conflict').",
    "Across sentences, **Qo e vakavuna** refers back to what was just said, and **Na vuna, ni ...** ('the reason is that ...') opens an explanation: **Na vuna, ni ka kece o raica e na retioyaloyalo e musiki tu na tutuna**. A result can also be tied on with **ka ... kina**: **ka lei saulevu kina na isau ni kau** ('and so wood was very expensive')."
   ],
   "ex": [
    [
     "Na vakatatabu mai na veimatanitu tani sa vakavuna ni na sega ni rawa ni voli na waqavuka vovou.",
     "International sanctions have meant that new aircraft cannot be bought."
    ],
    [
     "Qo e vakavuna me dredre na vakayagataki ni zoom lense sau lailai kevaka e lailai na rarama ena vanua.",
     "This makes inexpensive zoom lenses hard to use when there is little light."
    ],
    [
     "Na vakaraitaki kudru vakacaca e vakavuna mai na kena sega ni yaco na veidigidigi, eso e yaco tu mai na 2011.",
     "The sometimes violent protests were triggered by the failure to hold elections, some due since 2011."
    ],
    [
     "E tiko e Moldova e levu na duikaikai, era sotava e levu sara na ituvaki dredre ena vuku ni veileti vakamatatamata.",
     "Moldova has many ethnic groups and has faced many difficult situations because of ethnic conflict."
    ],
    [
     "Na vuna, ni ka kece o raica e na retioyaloyalo e musiki tu na tutuna e cake, botona, kei na yasana.",
     "For that reason, everything you see on TV has had its borders cut, top, bottom and sides."
    ],
    [
     "E sega ni dua na veikau ena vanua o Kenani, ka lei saulevu kina na isau ni kau.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: International sanctions have meant that new aircraft cannot be bought.",
     [
      "Na vakatatabu mai na veimatanitu tani sa vakavuna ni na sega ni rawa ni voli na waqavuka vovou."
     ]
    ],
    [
     "Say in Fijian: Moldova has many ethnic groups and has faced many difficult situations because of ethnic conflict.",
     [
      "E tiko e Moldova e levu na duikaikai, era sotava e levu sara na ituvaki dredre ena vuku ni veileti vakamatatamata."
     ]
    ],
    [
     "Say in Fijian: There were no large forests in the land of Canaan, so wood was extremely expensive.",
     [
      "E sega ni dua na veikau ena vanua o Kenani, ka lei saulevu kina na isau ni kau."
     ]
    ],
    [
     "Say in Fijian: If you get hurt trying to help, you may only make the situation worse.",
     [
      "Ke o mani mavoa ni o via veivuke tiko sa na qai vakadredretaka ga na ituvaki."
     ]
    ],
    [
     "Say in Fijian: The sometimes violent protests were triggered by the failure to hold elections, some due since 2011.",
     [
      "Na vakaraitaki kudru vakacaca e vakavuna mai na kena sega ni yaco na veidigidigi, eso e yaco tu mai na 2011."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "E sega ni yaco mai na basi",
   "lines": [
    [
     "A",
     "E sega ni yaco mai na basi nikua.",
     "The bus has not come today."
    ],
    [
     "B",
     "Na vuna, ni sa tau tiko na uca.",
     "The reason is that it is raining."
    ],
    [
     "A",
     "E vakavuna na waluvu?",
     "Is it causing floods?"
    ],
    [
     "B",
     "Lo, ena vuku ni uca e levu na wai ena gaunisala.",
     "Yes, because of the rain there is a lot of water on the road."
    ],
    [
     "A",
     "Qo e vakavuna me dredre na noqu cakacaka.",
     "This makes my work difficult."
    ],
    [
     "B",
     "Sega na lega! Au na draivataka na noqu motoka.",
     "No problem! I will drive my car."
    ]
   ],
   "qs": [
    {
     "q": "Why has the bus not come?",
     "a": [
      "because it is raining",
      "the rain"
     ]
    },
    {
     "q": "What does B offer to do?",
     "a": [
      "drive the car",
      "drive A in the car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news paragraph (80 to 150 words) about bad weather in your area and its effects. Name at least one cause with ena vuku ni, one result with vakavuna, and open one sentence with Na vuna, ni.",
   "sub": "States the event, links at least three causes and effects, and uses vakavuna, ena vuku ni and na vuna.",
   "use": [
    "vakavuna",
    "ena vuku ni",
    "vuna"
   ],
   "model": [
    "E tau tiko na uca ena veiyasani yanuyanu. Na uca e vakavuna na waluvu ena so na vanua. Ena vuku ni waluvu, e sega ni rawa ni lako na basi lalai. Na vuna, ni sega ni dei na gaunisala. Qo e vakavuna me dredre na bula ni lewenivanua.",
    "The model chains cause and effect across sentences with vakavuna, ena vuku ni and na vuna, ni."
   ]
  }
 }
]);
