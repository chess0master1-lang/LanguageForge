import { advBlock } from './_adv.js';

// Slovenian B1–C2 depth block: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SL_4 = advBlock('sl', 40, [
 {
  "level": "A1",
  "title": "Od kod si? Countries and languages",
  "goal": "Say which country you come from and which languages you speak or are learning.",
  "can": [
   "Say Sem iz Italije with iz + genitive",
   "Say Govorim nemško and Učim se slovensko",
   "Name a language as a thing: Slovenščina je lep jezik"
  ],
  "words": [
   [
    "Slovenija",
    "Slovenia",
    "n"
   ],
   [
    "Nemčija",
    "Germany",
    "n"
   ],
   [
    "Italija",
    "Italy",
    "n"
   ],
   [
    "Francija",
    "France",
    "n"
   ],
   [
    "Anglija",
    "England",
    "n"
   ],
   [
    "Švica",
    "Switzerland",
    "n"
   ],
   [
    "iz",
    "from, out of",
    "prep"
   ],
   [
    "slovensko",
    "(in) Slovenian",
    "adv"
   ],
   [
    "nemško",
    "(in) German",
    "adv"
   ],
   [
    "angleško",
    "(in) English",
    "adv"
   ],
   [
    "francosko",
    "(in) French",
    "adv"
   ],
   [
    "malo",
    "a little",
    "adv"
   ],
   [
    "jezik",
    "language; tongue",
    "n"
   ],
   [
    "dežela",
    "country, land",
    "n"
   ]
  ],
  "grammar": {
   "title": "Iz + country, and languages in -sko",
   "summary": "Use iz and change the final -a of the country to -e: Sem iz Italije. (I’m from Italy.)",
   "body": [
    "To say where you come from, use **iz** (from). The country name after it is in the genitive: final **-a** becomes **-e**. So Italija gives **Sem iz Italije.** (I’m from Italy.), Nemčija gives **Sem iz Nemčije.** and Švica gives **Sem iz Švice.**",
    "After **govoriti** (to speak) and **učiti se** (to learn), the language is a word ending in **-sko** or **-ško**: **Govorim nemško.** (I speak German.) and **Učim se slovensko.** (I’m learning Slovenian.) It never changes, and it has a small letter. Add **malo** for “a little”: **Govorim malo slovensko.**",
    "When the language itself is the subject of the sentence, use the noun in **-ščina**: **Slovenščina je lep jezik.** (Slovenian is a beautiful language.) and **Slovenščina ni težka.** (Slovenian isn’t difficult.) These nouns are feminine, so the adjective is **težka**.",
    "Remember the dual. Two people say **Iz Nemčije sva.** (The two of us are from Germany.) Three or more say **Iz Nemčije smo.**"
   ],
   "ex": [
    [
     "Sem iz Italije.",
     "I’m from Italy."
    ],
    [
     "Sem iz Švice.",
     "I’m from Switzerland."
    ],
    [
     "Govorim malo slovensko.",
     "I speak a little Slovenian."
    ],
    [
     "Učim se slovensko.",
     "I’m learning Slovenian."
    ],
    [
     "Slovenščina je lep jezik.",
     "Slovenian is a beautiful language."
    ],
    [
     "Iz Nemčije sva.",
     "We (two) are from Germany."
    ]
   ],
   "drills": [
    [
     "Say in Slovenian: I’m from France.",
     [
      "Sem iz Francije.",
      "Jaz sem iz Francije.",
      "Iz Francije sem."
     ]
    ],
    [
     "Say in Slovenian: I’m from Germany.",
     [
      "Sem iz Nemčije.",
      "Jaz sem iz Nemčije.",
      "Iz Nemčije sem."
     ]
    ],
    [
     "Say in Slovenian: I speak a little Slovenian.",
     [
      "Govorim malo slovensko.",
      "Malo govorim slovensko."
     ]
    ],
    [
     "Say in Slovenian: I’m learning Slovenian.",
     [
      "Učim se slovensko.",
      "Slovensko se učim."
     ]
    ],
    [
     "Two people speaking: We are from Germany.",
     [
      "Iz Nemčije sva.",
      "Sva iz Nemčije.",
      "Midva sva iz Nemčije."
     ]
    ],
    [
     "Say in Slovenian: Slovenian isn’t difficult.",
     [
      "Slovenščina ni težka."
     ]
    ]
   ],
   "mistake": [
    "Sem iz Italija.",
    "Sem iz Italije.",
    "Iz needs the genitive, so the final -a of Italija becomes -e."
   ]
  },
  "dialogue": {
   "title": "Od kod si?",
   "lines": [
    [
     "Marija",
     "Živijo, ime mi je Marija.",
     "Hi, my name is Marija."
    ],
    [
     "Tom",
     "Živijo, moje ime je Tom.",
     "Hi, my name is Tom."
    ],
    [
     "Marija",
     "Od kod si?",
     "Where are you from?"
    ],
    [
     "Tom",
     "Sem iz Anglije. In ti?",
     "I’m from England. And you?"
    ],
    [
     "Marija",
     "Jaz sem iz Slovenije. Živim v Ljubljani.",
     "I’m from Slovenia. I live in Ljubljana."
    ],
    [
     "Tom",
     "Učim se slovensko. Slovenija je lepa dežela.",
     "I’m learning Slovenian. Slovenia is a beautiful country."
    ],
    [
     "Marija",
     "Zelo dobro! Slovenščina ni težka.",
     "Very good! Slovenian isn’t difficult."
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom from?",
     "a": [
      "England",
      "from England"
     ]
    },
    {
     "q": "Which city does Marija live in?",
     "a": [
      "Ljubljana",
      "in Ljubljana"
     ]
    }
   ]
  },
  "text": {
   "title": "Ivan in njegova družina",
   "kind": "Letter",
   "paras": [
    [
     "Živijo! Ime mi je Ivan. Sem iz Slovenije in živim v Mariboru.",
     "Hi! My name is Ivan. I’m from Slovenia and I live in Maribor."
    ],
    [
     "Moja žena je Francozinja. Govori francosko, angleško in malo slovensko. Imava tri otroke.",
     "My wife is French. She speaks French, English and a little Slovenian. We have three children."
    ],
    [
     "Zdaj se učim nemško. Nemščina je težka. Slovenščina ni težka in je lep jezik.",
     "Now I’m learning German. German is difficult. Slovenian isn’t difficult, and it’s a beautiful language."
    ]
   ],
   "qs": [
    {
     "q": "Where does Ivan live?",
     "a": [
      "Maribor",
      "in Maribor"
     ]
    },
    {
     "q": "Which language is Ivan learning?",
     "a": [
      "German"
     ]
    },
    {
     "q": "How many children do Ivan and his wife have?",
     "a": [
      "three",
      "3"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce yourself to a new friend in Slovenia. Write 5–6 short sentences: your name, your country, where you live, the languages you speak and the language you are learning.",
   "sub": "Uses iz + genitive for the country and -sko / -ško words for languages.",
   "use": [
    "iz",
    "malo",
    "jezik"
   ],
   "model": [
    "Živijo! Ime mi je Karen. Sem iz Anglije, zdaj pa živim v Ljubljani. Govorim angleško in malo francosko. Učim se slovensko. Slovenščina je lep jezik. Moj mož je iz Italije in govori samo malo slovensko.",
    "Gives a country after iz, names languages with -sko and -ško, and links two facts with pa."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Grem na pošto, sem na pošti: going and being",
  "goal": "Say where you are going and where you are, and ask the way in a town.",
  "can": [
   "Use v / na + accusative for a destination: Moram iti v šolo",
   "Use v / na + locative for a position: Otroci danes niso v šoli",
   "Ask a distance with Kako daleč je do …?"
  ],
  "words": [
   [
    "pošta",
    "post office",
    "n"
   ],
   [
    "železniška postaja",
    "railway station",
    "n"
   ],
   [
    "avtobus",
    "bus",
    "n"
   ],
   [
    "restavracija",
    "restaurant",
    "n"
   ],
   [
    "letališče",
    "airport",
    "n"
   ],
   [
    "tržnica",
    "market",
    "n"
   ],
   [
    "park",
    "park",
    "n"
   ],
   [
    "kino",
    "cinema",
    "n"
   ],
   [
    "gora",
    "mountain",
    "n"
   ],
   [
    "konec tedna",
    "weekend",
    "phrase"
   ],
   [
    "daleč",
    "far",
    "adv"
   ],
   [
    "levo",
    "left, to the left",
    "adv"
   ],
   [
    "blizu",
    "near, close to",
    "prep"
   ],
   [
    "čakati na",
    "to wait for (+ accusative)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Going there or being there: v and na with two cases",
   "summary": "Movement takes the accusative, position takes the locative: Grem na pošto. (I’m going to the post office.)",
   "body": [
    "The same little words **v** and **na** answer two questions. **Kam?** (where to?) takes the accusative: **Grem na pošto.** (I’m going to the post office.) **Kje?** (where?) takes the locative: **Jaz sem v restavraciji.** (I’m at the restaurant.)",
    "Compare one word in both jobs. **Moram iti v šolo.** (I have to go to school.) has movement, so šola becomes **šolo**. **Otroci danes niso v šoli.** (The children aren’t at school today.) has no movement, so it is **šoli**.",
    "A place keeps the same preposition for both questions: pošta goes with **na** (na pošto, na pošti), while šola and restavracija go with **v**. Learn each place together with its preposition.",
    "For “as far as, to” with a distance or a route, use **do** + genitive: **Kako daleč je do letališča?** (How far is it to the airport?) To wait for something is **čakati na** + accusative: **Čakam na avtobus.** (I’m waiting for the bus.)"
   ],
   "ex": [
    [
     "Grem na pošto.",
     "I’m going to the post office."
    ],
    [
     "Moram iti v šolo.",
     "I have to go to school."
    ],
    [
     "Otroci danes niso v šoli.",
     "The children aren’t at school today."
    ],
    [
     "Jaz sem v restavraciji.",
     "I’m at the restaurant."
    ],
    [
     "Kako daleč je do letališča?",
     "How far is it to the airport?"
    ],
    [
     "Čakam na avtobus.",
     "I’m waiting for the bus."
    ]
   ],
   "drills": [
    [
     "Say in Slovenian: I’m going to the post office.",
     [
      "Grem na pošto.",
      "Na pošto grem."
     ]
    ],
    [
     "Say in Slovenian: I’m at the restaurant.",
     [
      "Jaz sem v restavraciji.",
      "Sem v restavraciji.",
      "V restavraciji sem."
     ]
    ],
    [
     "Say in Slovenian: I have to go to school.",
     [
      "Moram iti v šolo.",
      "V šolo moram iti.",
      "Moram v šolo."
     ]
    ],
    [
     "Say in Slovenian: The children aren’t at school today.",
     [
      "Otroci danes niso v šoli.",
      "Danes otroci niso v šoli."
     ]
    ],
    [
     "Ask in Slovenian: How far is it to the airport?",
     [
      "Kako daleč je do letališča?"
     ]
    ],
    [
     "Say in Slovenian: I’m waiting for the bus.",
     [
      "Čakam na avtobus.",
      "Na avtobus čakam."
     ]
    ]
   ],
   "mistake": [
    "Grem v restavraciji.",
    "Grem v restavracijo.",
    "Going somewhere needs the accusative (restavracijo); the locative restavraciji means you are already there."
   ]
  },
  "dialogue": {
   "title": "Kje je postaja?",
   "lines": [
    [
     "A",
     "Oprostite, kje je železniška postaja?",
     "Excuse me, where is the railway station?"
    ],
    [
     "B",
     "Pojdite do pošte in potem levo. Postaja je blizu tržnice.",
     "Go as far as the post office and then left. The station is near the market."
    ],
    [
     "A",
     "Hvala. Kako daleč je do letališča?",
     "Thank you. How far is it to the airport?"
    ],
    [
     "B",
     "Daleč je. Na letališče lahko greste z avtobusom.",
     "It’s far. You can go to the airport by bus."
    ],
    [
     "A",
     "Dobro. Moj brat je že na letališču in me čaka.",
     "Good. My brother is already at the airport, waiting for me."
    ],
    [
     "B",
     "Kam greste?",
     "Where are you going?"
    ],
    [
     "A",
     "Greva v Italijo. Tam bova ves konec tedna.",
     "We’re going to Italy. We’ll be there the whole weekend."
    ],
    [
     "B",
     "Prijeten konec tedna!",
     "Have a nice weekend!"
    ]
   ],
   "qs": [
    {
     "q": "What is the station near?",
     "a": [
      "the market",
      "market"
     ]
    },
    {
     "q": "Who is already at the airport?",
     "a": [
      "his brother",
      "her brother",
      "the brother",
      "brother"
     ]
    },
    {
     "q": "Where are the two of them going?",
     "a": [
      "Italy",
      "to Italy"
     ]
    }
   ]
  },
  "text": {
   "title": "Sobota v gorah",
   "kind": "Story",
   "paras": [
    [
     "Danes je sobota in otroci niso v šoli. Zjutraj gremo na tržnico. Na tržnici kupimo kruh, sir in jabolka.",
     "Today is Saturday and the children aren’t at school. In the morning we go to the market. At the market we buy bread, cheese and apples."
    ],
    [
     "Potem gremo z avtobusom v gore. V gorah je mraz, ampak razgled je zelo lep. Zdaj smo v majhni restavraciji in jemo toplo juho.",
     "Then we go to the mountains by bus. It’s cold in the mountains, but the view is very beautiful. Now we’re in a small restaurant, eating warm soup."
    ],
    [
     "Zvečer bomo spet doma. Moja žena bo šla z otroki v kino, jaz pa bom šel v posteljo. Zelo sem utrujen!",
     "In the evening we’ll be home again. My wife will go to the cinema with the children, and I’ll go to bed. I’m very tired!"
    ]
   ],
   "qs": [
    {
     "q": "What do they buy at the market?",
     "a": [
      "bread, cheese and apples",
      "bread cheese apples"
     ]
    },
    {
     "q": "How do they get to the mountains?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "Who is going to the cinema in the evening?",
     "a": [
      "his wife and the children",
      "the wife and children",
      "his wife with the children"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend about your plans for Saturday. Write 6–8 sentences: where you are going, how you will get there, what you will do in each place, and an invitation to come too.",
   "sub": "Uses the accusative for destinations and the locative for what happens there.",
   "use": [
    "tržnica",
    "park",
    "kino"
   ],
   "model": [
    "Živijo, Ana! V soboto grem z bratom v Kranj. Zjutraj greva na železniško postajo in potem z vlakom do Kranja. V Kranju je zelo lepa tržnica. Na tržnici bova kupila kruh in sir. Potem greva v park, zvečer pa v majhno restavracijo blizu pošte. Po večerji greva še v kino. Ali greš z nama? Lep pozdrav, Tom",
    "Switches correctly between v Kranj and v Kranju, and between na postajo and na tržnici, and keeps the dual for two people."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal in one conversation: vaš or tvoj?",
  "goal": "Keep one register through a whole sentence, and switch between vi and ti when the listener changes.",
  "can": [
   "Ask about a holiday politely with Kako ste se imeli na dopustu?",
   "Match past forms: niste prebrali (formal) and nisi prebral (informal)",
   "Switch between vam / vaš and ti / tvoj inside one conversation"
  ],
  "words": [
   [
    "dopust",
    "holiday, time off work",
    "n"
   ],
   [
    "hobi",
    "hobby",
    "n"
   ],
   [
    "nogomet",
    "football",
    "n"
   ],
   [
    "revija",
    "magazine",
    "n"
   ],
   [
    "prebrati",
    "to read (to the end)",
    "v"
   ],
   [
    "gospa",
    "Mrs, lady, madam",
    "n"
   ],
   [
    "sosed",
    "neighbour",
    "n"
   ],
   [
    "paket",
    "parcel",
    "n"
   ],
   [
    "prinesti",
    "to bring",
    "v"
   ],
   [
    "tekma",
    "match, game",
    "n"
   ],
   [
    "televizija",
    "television",
    "n"
   ],
   [
    "seveda",
    "of course",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Formal vi and informal ti across the sentence",
   "summary": "Verb, past form and possessive all follow the same choice: Kako ste se imeli na dopustu? (How was your holiday? formal)",
   "body": [
    "You already know **Kako ste?** and **Kako si?** In a longer sentence the choice shows in several places, and they must all agree. The helper verb is **ste** for vi and **si** for ti; its negative is **niste** and **nisi**.",
    "In the past tense, the polite form ends in **-li**, even when you speak to one man or one woman: **Zakaj niste prebrali revije?** To a male friend you say **Zakaj nisi prebral revije?** and to a female friend the ending is **-la**, as in **Kdaj si šla včeraj spat?** (What time did you go to bed yesterday?)",
    "The small pronoun changes too: **Ali vam je všeč nogomet?** (formal) and **Ali ti je všeč nogomet?** (informal). So does the possessive: **Kaj je Vaš hobi?** (formal) and **Kaj je tvoj hobi?** (informal). The capital letter in Vaš is an extra courtesy that you may meet in writing to one person.",
    "Use **vi** with strangers, customers, officials and older people you do not know well. Use **ti** with family, friends and children. In a mixed group you switch each time you turn to another person, as the neighbour does in the dialogue: **Kako ste se imeli na dopustu?** to the mother, **Ali ti je všeč nogomet?** to the girl."
   ],
   "ex": [
    [
     "Kako ste se imeli na dopustu?",
     "How was your holiday? (formal)"
    ],
    [
     "Zakaj niste prebrali revije?",
     "Why didn’t you read the magazine? (formal)"
    ],
    [
     "Zakaj nisi prebral revije?",
     "Why didn’t you read the magazine? (to a male friend)"
    ],
    [
     "Ali vam je všeč nogomet?",
     "Do you like football? (formal)"
    ],
    [
     "Ali ti je všeč nogomet?",
     "Do you like football? (informal)"
    ],
    [
     "Kaj je tvoj hobi?",
     "What is your hobby? (informal)"
    ]
   ],
   "drills": [
    [
     "Ask an older neighbour: How was your holiday?",
     [
      "Kako ste se imeli na dopustu?"
     ]
    ],
    [
     "Ask a male friend: Why didn’t you read the magazine?",
     [
      "Zakaj nisi prebral revije?"
     ]
    ],
    [
     "Ask a customer politely: Why didn’t you read the magazine?",
     [
      "Zakaj niste prebrali revije?"
     ]
    ],
    [
     "Ask a child: Do you like football?",
     [
      "Ali ti je všeč nogomet?",
      "Ti je všeč nogomet?"
     ]
    ],
    [
     "Ask an elderly man you have just met: Do you like football?",
     [
      "Ali vam je všeč nogomet?",
      "Vam je všeč nogomet?"
     ]
    ],
    [
     "Ask a friend: What is your hobby?",
     [
      "Kaj je tvoj hobi?"
     ]
    ]
   ],
   "mistake": [
    "Gospa, kako ste se imela na dopustu?",
    "Gospa, kako ste se imeli na dopustu?",
    "In standard Slovenian the polite vi takes the -li form, even for one woman."
   ]
  },
  "dialogue": {
   "title": "Sosed pri vratih",
   "lines": [
    [
     "Sosed",
     "Dober dan, gospa. Kako ste se imeli na dopustu?",
     "Good afternoon, madam. How was your holiday?"
    ],
    [
     "Gospa",
     "Zelo lepo je bilo, hvala. In vi, kako ste?",
     "It was very nice, thank you. And you, how are you?"
    ],
    [
     "Sosed",
     "Dobro, hvala. Tukaj je vaš paket.",
     "Fine, thank you. Here is your parcel."
    ],
    [
     "Gospa",
     "Najlepša hvala! Marija, pridi! Sosed je tukaj.",
     "Thank you very much! Marija, come here! The neighbour is here."
    ],
    [
     "Sosed",
     "Živijo, Marija! Ali ti je všeč nogomet?",
     "Hi, Marija! Do you like football?"
    ],
    [
     "Marija",
     "Seveda! Ali je všeč tudi vam?",
     "Of course! Do you like it too?"
    ],
    [
     "Sosed",
     "Zelo. Zvečer je tekma na televiziji.",
     "Very much. There’s a match on television this evening."
    ],
    [
     "Gospa",
     "Prosim, vstopite.",
     "Please come in."
    ]
   ],
   "qs": [
    {
     "q": "What does the neighbour bring?",
     "a": [
      "a parcel",
      "parcel",
      "her parcel"
     ]
    },
    {
     "q": "Does the neighbour use ti or vi with Marija?",
     "a": [
      "ti",
      "informal"
     ]
    },
    {
     "q": "Which form does Marija use with the neighbour, ti or vi?",
     "a": [
      "vi",
      "formal",
      "vam"
     ]
    }
   ]
  },
  "text": {
   "title": "Dve sporočili",
   "kind": "Letter",
   "paras": [
    [
     "Dober dan, gospa. Kako ste se imeli na dopustu? Vaš paket je pri meni.",
     "Good afternoon, madam. How was your holiday? Your parcel is at my place."
    ],
    [
     "Danes sem doma do sedmih. Če nimate časa, vam lahko paket prinesem jutri. Lep pozdrav, vaš sosed Janez",
     "I’m at home until seven today. If you don’t have time, I can bring you the parcel tomorrow. Kind regards, your neighbour Janez"
    ],
    [
     "Živijo, Tom! Kako si se imel na dopustu? Zvečer je na televiziji nogomet. Če imaš čas, pridi k meni. Tvoj Janez",
     "Hi, Tom! How was your holiday? There’s football on television this evening. If you have time, come to my place. Yours, Janez"
    ]
   ],
   "qs": [
    {
     "q": "Until what time is Janez at home today?",
     "a": [
      "seven",
      "7",
      "until seven"
     ]
    },
    {
     "q": "What is on television in the evening?",
     "a": [
      "football"
     ]
    },
    {
     "q": "Which person gets the informal message?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your older neighbour, whom you call vi, has just come back from her holiday. You meet on the stairs. Ask how it was.",
    "criteria": [
     "Uses ste, not si",
     "Uses the -li form imeli"
    ],
    "model": [
     "Kako ste se imeli na dopustu?",
     "How was your holiday?"
    ],
    "evidence": [
     "Kdaj ste šli včeraj spat?",
     "What time did you go to bed yesterday? (formal or plural)"
    ]
   },
   {
    "prompt": "At a match you sit between a ten-year-old boy and his teacher, a woman you have never met. Ask the boy whether he likes football, then ask the teacher the same thing.",
    "criteria": [
     "Uses ti je všeč with the boy",
     "Switches to vam je všeč with the teacher"
    ],
    "model": [
     "Ali ti je všeč nogomet? In vam, gospa, ali vam je všeč nogomet?",
     "Do you like football? And you, madam, do you like football?"
    ],
    "evidence": [
     "Ali vam je všeč nogomet?",
     "Do you like football? (formal)"
    ]
   },
   {
    "prompt": "At a dinner you are introduced to your partner’s boss and to her little son. Ask the boss what her hobby is, then ask the boy.",
    "criteria": [
     "Uses vaš with the boss",
     "Uses tvoj with the boy",
     "Does not mix the two forms in one question"
    ],
    "model": [
     "Kaj je vaš hobi? In ti, kaj je tvoj hobi?",
     "What is your hobby? And you, what is your hobby?"
    ],
    "evidence": [
     "Kaj je tvoj hobi?",
     "What is your hobby? (informal)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Grem spat: going somewhere to do something",
  "goal": "Say what someone goes or comes to do, using the supine after verbs of movement.",
  "can": [
   "Form the supine: spati, spat; igrati, igrat",
   "Invite with Pojdimo v park igrat košarko",
   "Say what you are going to fetch with po: Grem po časopis"
  ],
  "words": [
   [
    "spat",
    "to bed, to sleep (after a verb of movement)",
    "v"
   ],
   [
    "igrat",
    "to play (after a verb of movement)",
    "v"
   ],
   [
    "umit",
    "to wash (after a verb of movement)",
    "v"
   ],
   [
    "obiskat",
    "to visit (after a verb of movement)",
    "v"
   ],
   [
    "košarka",
    "basketball",
    "n"
   ],
   [
    "reka",
    "river",
    "n"
   ],
   [
    "jezero",
    "lake",
    "n"
   ],
   [
    "časopis",
    "newspaper",
    "n"
   ],
   [
    "stric",
    "uncle",
    "n"
   ],
   [
    "teta",
    "aunt",
    "n"
   ],
   [
    "mlad",
    "young",
    "adj"
   ],
   [
    "dama",
    "lady",
    "n"
   ],
   [
    "popoldne",
    "in the afternoon",
    "adv"
   ],
   [
    "pozno",
    "late",
    "adv"
   ],
   [
    "vroče",
    "hot (weather)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "The supine after verbs of movement",
   "summary": "After iti and priti the second verb loses its final -i: Kdaj si šel včeraj spat? (What time did you go to bed yesterday?)",
   "body": [
    "When you go or come somewhere in order to do something, Slovenian uses a special short verb form, the supine. Take the infinitive and drop the final **-i**: spati gives **spat**, igrati gives **igrat**, obiskati gives **obiskat**, as in **Kdaj si šel včeraj spat?**",
    "Use it after verbs of movement such as **iti** and **priti**: **Pojdimo v park igrat košarko.** (Let’s go to the park to play basketball.) After other verbs keep the full infinitive: **Všeč mi je igrati klavir.** (I like playing the piano.) and **Spati bi moral.** (You should sleep.)",
    "Short words such as se, ga and me belong to the supine in meaning, but they still stand with the helper verb in second position: **Včeraj sem se šla umit v reko.** (Yesterday I went to wash in the river.) and **Obiskat ga je prišla mlada dama.** (A young lady came to visit him.)",
    "If you are going to fetch a thing, no second verb is needed: use **po** + accusative. **Grem po časopis.** (I’m going out for a newspaper.)"
   ],
   "ex": [
    [
     "Kdaj si šel včeraj spat?",
     "What time did you go to bed yesterday?"
    ],
    [
     "Pojdimo v park igrat košarko.",
     "Let’s go to the park to play basketball."
    ],
    [
     "Včeraj sem se šla umit v reko.",
     "Yesterday I went to wash in the river."
    ],
    [
     "Obiskat ga je prišla mlada dama.",
     "A young lady came to visit him."
    ],
    [
     "Všeč mi je igrati klavir.",
     "I like playing the piano."
    ],
    [
     "Grem po časopis.",
     "I’m going out to buy a newspaper."
    ]
   ],
   "drills": [
    [
     "Ask a male friend: What time did you go to bed yesterday?",
     [
      "Kdaj si šel včeraj spat?",
      "Kdaj si šel spat včeraj?"
     ]
    ],
    [
     "Say in Slovenian: Let’s go to the park to play basketball.",
     [
      "Pojdimo v park igrat košarko.",
      "Pojdimo igrat košarko v park."
     ]
    ],
    [
     "Say in Slovenian (a woman speaking): Yesterday I went to wash in the river.",
     [
      "Včeraj sem se šla umit v reko."
     ]
    ],
    [
     "Say in Slovenian: A young lady came to visit him.",
     [
      "Obiskat ga je prišla mlada dama.",
      "Mlada dama ga je prišla obiskat."
     ]
    ],
    [
     "Say in Slovenian: I’m going out to buy a newspaper. (po)",
     [
      "Grem po časopis."
     ]
    ],
    [
     "Say in Slovenian: I like playing the piano.",
     [
      "Všeč mi je igrati klavir.",
      "Igrati klavir mi je všeč."
     ]
    ]
   ],
   "mistake": [
    "Grem spati.",
    "Grem spat.",
    "After a verb of movement the standard language uses the supine spat, not the infinitive spati."
   ]
  },
  "dialogue": {
   "title": "Greš z nami?",
   "lines": [
    [
     "A",
     "Kdaj si šla včeraj spat?",
     "What time did you go to bed yesterday?"
    ],
    [
     "B",
     "Zelo pozno. Zvečer me je prišla obiskat sestra.",
     "Very late. My sister came to visit me in the evening."
    ],
    [
     "A",
     "Greš danes z nami igrat košarko?",
     "Are you coming to play basketball with us today?"
    ],
    [
     "B",
     "Danes ne morem. Popoldne grem obiskat teto in strica.",
     "I can’t today. In the afternoon I’m going to visit my aunt and uncle."
    ],
    [
     "A",
     "Kje pa živita?",
     "Where do they live?"
    ],
    [
     "B",
     "Živita ob jezeru. In ti, kam greš zdaj?",
     "They live by a lake. And you, where are you going now?"
    ],
    [
     "A",
     "Najprej grem po časopis, potem pa spat.",
     "First I’m going out for a newspaper, and then to bed."
    ],
    [
     "B",
     "Spat? Ura je tri popoldne!",
     "To bed? It’s three in the afternoon!"
    ]
   ],
   "qs": [
    {
     "q": "Who came to visit in the evening?",
     "a": [
      "her sister",
      "sister",
      "the sister"
     ]
    },
    {
     "q": "Why can’t she play basketball today?",
     "a": [
      "she is going to visit her aunt and uncle",
      "visiting her aunt and uncle"
     ]
    },
    {
     "q": "What will the first speaker do after buying a newspaper?",
     "a": [
      "sleep",
      "go to bed",
      "go to sleep"
     ]
    }
   ]
  },
  "text": {
   "title": "Stric in mačka",
   "kind": "Story",
   "paras": [
    [
     "Moj stric živi sam v majhni hiši ob reki. Vsako poletje ga gremo obiskat vsi otroci naše družine.",
     "My uncle lives alone in a small house by a river. Every summer all the children of our family go to visit him."
    ],
    [
     "Lani je bilo zelo vroče, zato smo se vsak dan šli umit v reko. Popoldne smo šli v park igrat košarko, stric pa je šel po časopis in ga bral pod drevesom.",
     "Last year it was very hot, so every day we went to wash in the river. In the afternoon we went to the park to play basketball, while our uncle went for a newspaper and read it under a tree."
    ],
    [
     "Nekega večera je strica prišla obiskat mlada dama. Povedala je, da živi v sosednji hiši in da išče svojo mačko. Mačka je spala v njegovi postelji!",
     "One evening a young lady came to visit our uncle. She said that she lived in the house next door and was looking for her cat. The cat was asleep in his bed!"
    ]
   ],
   "qs": [
    {
     "q": "Why did the children go to the river every day?",
     "a": [
      "it was very hot",
      "because it was hot",
      "it was hot"
     ]
    },
    {
     "q": "What was the young lady looking for?",
     "a": [
      "her cat",
      "a cat"
     ]
    },
    {
     "q": "Where was the cat?",
     "a": [
      "in the uncle’s bed",
      "in uncle’s bed",
      "in his bed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about a weekend visit: who you went to visit, what you went to do in different places, and when everyone went to bed.",
   "sub": "Uses at least three supines after verbs of movement and keeps short words in second position.",
   "use": [
    "igrat",
    "obiskat",
    "pozno"
   ],
   "model": [
    "V soboto zjutraj sva šla s sestro obiskat teto in strica, ki živita ob jezeru. Najprej sem šel po časopis, potem pa sva šla na vlak. Stric je šel z nama v park igrat košarko, teta pa je ostala doma in kuhala večerjo. Popoldne smo se šli umit v jezero, ker je bilo zelo vroče. Zvečer smo se dolgo pogovarjali, zato smo šli spat zelo pozno. V nedeljo sta naju prišla obiskat še dva stara prijatelja. Bilo je res lepo. Teta je rekla, da moramo kmalu spet priti, in seveda bomo šli.",
    "Uses the supine after šla, šel, šli and prišla, keeps the dual for two people and the plural for four, and tells the weekend in order."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ponavljanje je mati modrosti: verbs and qualities as nouns",
  "goal": "Turn verbs and adjectives into nouns to make general statements, rules and arguments.",
  "can": [
   "Form verbal nouns in -nje: brati, branje; kaditi, kajenje",
   "Add what the action affects in the genitive: pridobivanje lesa",
   "Name qualities with -ost: iskren, iskrenost"
  ],
  "words": [
   [
    "ponavljanje",
    "repetition",
    "n"
   ],
   [
    "branje",
    "reading",
    "n"
   ],
   [
    "kajenje",
    "smoking",
    "n"
   ],
   [
    "učenje",
    "learning",
    "n"
   ],
   [
    "pisanje",
    "writing",
    "n"
   ],
   [
    "razumevanje",
    "understanding, comprehension",
    "n"
   ],
   [
    "pridobivanje",
    "obtaining, extraction",
    "n"
   ],
   [
    "les",
    "wood, timber",
    "n"
   ],
   [
    "iskrenost",
    "honesty",
    "n"
   ],
   [
    "preteklost",
    "the past",
    "n"
   ],
   [
    "prepovedan",
    "forbidden, prohibited",
    "adj"
   ],
   [
    "zmaga",
    "victory",
    "n"
   ],
   [
    "pogum",
    "courage",
    "n"
   ],
   [
    "izguba",
    "loss; waste",
    "n"
   ],
   [
    "vprašljiva",
    "questionable (feminine)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Nouns from verbs in -nje and from adjectives in -ost",
   "summary": "A verbal noun lets you talk about an action in general: Ponavljanje je mati modrosti. (Repetition is the mother of wisdom.)",
   "body": [
    "Many verbs give a neuter noun in **-nje** that names the action: ponavljati gives **ponavljanje**, brati gives **branje**, učiti se gives **učenje**. It can be the subject, as in **Ponavljanje je mati modrosti.**, or the complement, as in **Moj hobi je branje.** (My hobby is reading.) The se of učiti se disappears in the noun.",
    "The consonant before the ending sometimes changes: kaditi gives **kajenje**. You read this noun on signs and in house rules: **Kajenje je prepovedano v vsakem delu restavracije.** The participle is neuter (**prepovedano**) because the noun is neuter.",
    "What the action affects stands in the genitive after the noun. Les (timber) becomes lesa in **Pridobivanje lesa je prepovedano.** (Logging is prohibited.) English often needs “of” or a compound here.",
    "Qualities are feminine nouns in **-ost**: iskren (honest) gives **iskrenost**, moder (wise) gives **modrost**. The adjective beside them is feminine: **Njihova iskrenost je vprašljiva.** (Their honesty is questionable.)",
    "Use these nouns for rules, headings and general claims such as **Zmaga je začasna, učenje pa je večno.** (Victory is temporary, but learning is forever.) In conversation about one person and one moment, a plain verb usually sounds more natural."
   ],
   "ex": [
    [
     "Ponavljanje je mati modrosti.",
     "Repetition is the mother of wisdom."
    ],
    [
     "Moj hobi je branje.",
     "My hobby is reading."
    ],
    [
     "Kajenje je prepovedano v vsakem delu restavracije.",
     "Smoking is prohibited in every section of the restaurant."
    ],
    [
     "Pridobivanje lesa je prepovedano.",
     "Logging is prohibited."
    ],
    [
     "Njihova iskrenost je vprašljiva.",
     "Their honesty is questionable."
    ],
    [
     "Zmaga je začasna, učenje pa je večno.",
     "Victory is temporary, but learning is forever."
    ]
   ],
   "drills": [
    [
     "Say in Slovenian: My hobby is reading.",
     [
      "Moj hobi je branje.",
      "Branje je moj hobi."
     ]
    ],
    [
     "Say the proverb: Repetition is the mother of wisdom.",
     [
      "Ponavljanje je mati modrosti."
     ]
    ],
    [
     "Write the rule: Logging is prohibited.",
     [
      "Pridobivanje lesa je prepovedano."
     ]
    ],
    [
     "Say in Slovenian: Their honesty is questionable.",
     [
      "Njihova iskrenost je vprašljiva."
     ]
    ],
    [
     "Write the rule: Smoking is prohibited in every section of the restaurant.",
     [
      "Kajenje je prepovedano v vsakem delu restavracije.",
      "V vsakem delu restavracije je kajenje prepovedano.",
      "V vsakem delu restavracije je prepovedano kajenje."
     ]
    ],
    [
     "Say in Slovenian: That’s a waste of time.",
     [
      "To je izguba časa."
     ]
    ]
   ],
   "mistake": [
    "Pridobivanje les je prepovedano.",
    "Pridobivanje lesa je prepovedano.",
    "The thing affected by a verbal noun goes into the genitive: lesa."
   ]
  },
  "dialogue": {
   "title": "V restavraciji",
   "lines": [
    [
     "A",
     "Kaj je tvoj hobi?",
     "What’s your hobby?"
    ],
    [
     "B",
     "Moj hobi je branje. Poskušam prebrati vsaj nekaj strani na dan.",
     "My hobby is reading. I try to read at least a few pages a day."
    ],
    [
     "A",
     "Tudi jaz veliko berem, ker študiram angleščino.",
     "I read a lot too, because I’m studying English."
    ],
    [
     "B",
     "Pri učenju jezikov je branje zelo pomembno.",
     "Reading is very important in learning languages."
    ],
    [
     "A",
     "Ponavljanje pa tudi. Vsak dan ponavljam nove besede.",
     "And so is repetition. I go over new words every day."
    ],
    [
     "B",
     "Seveda. Ponavljanje je mati modrosti.",
     "Of course. Repetition is the mother of wisdom."
    ],
    [
     "A",
     "Ali lahko tukaj kadim?",
     "Can I smoke here?"
    ],
    [
     "B",
     "Ne. Poglej, kajenje je prepovedano v vsakem delu restavracije.",
     "No. Look, smoking is prohibited in every section of the restaurant."
    ]
   ],
   "qs": [
    {
     "q": "How much does the second speaker try to read every day?",
     "a": [
      "at least a few pages",
      "a few pages"
     ]
    },
    {
     "q": "What does the first speaker go over every day?",
     "a": [
      "new words",
      "words"
     ]
    },
    {
     "q": "Where in the restaurant is smoking allowed?",
     "a": [
      "nowhere",
      "not allowed anywhere",
      "it is prohibited everywhere"
     ]
    }
   ]
  },
  "text": {
   "title": "Je branje izguba časa?",
   "kind": "Opinion",
   "paras": [
    [
     "Nekateri ljudje pravijo, da je branje izguba časa. Jaz mislim, da nimajo prav. Tisti, ki bere, živi tisoč življenj.",
     "Some people say that reading is a waste of time. I think they are wrong. The one who reads lives a thousand lives."
    ],
    [
     "Branje pomaga tudi pri učenju tujega jezika. Kdor veliko bere, spozna nove besede in hitro izboljša svoje razumevanje. Pisanje pa nam pokaže, kje še delamo napake.",
     "Reading also helps in learning a foreign language. Anyone who reads a lot gets to know new words and quickly improves their understanding. Writing, for its part, shows us where we still make mistakes."
    ],
    [
     "Za učenje sta potrebna tudi čas in pogum. Motiti se je človeško in nihče ne more živeti v preteklosti. Zmaga je začasna, učenje pa je večno.",
     "Learning also takes time and courage. To err is human, and nobody can live in the past. Victory is temporary, but learning is forever."
    ]
   ],
   "qs": [
    {
     "q": "Does the writer agree that reading is a waste of time?",
     "a": [
      "no"
     ]
    },
    {
     "q": "What does writing show us?",
     "a": [
      "where we still make mistakes",
      "our mistakes",
      "where we make mistakes"
     ]
    },
    {
     "q": "Which two things does learning need, according to the last paragraph?",
     "a": [
      "time and courage",
      "courage and time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion text of 100–130 words: what helps most when you learn a foreign language? Give reasons and answer one different opinion.",
   "sub": "Names actions and qualities with -nje and -ost nouns, gives reasons, and replies to another view.",
   "use": [
    "ponavljanje",
    "branje",
    "pogum"
   ],
   "model": [
    "Po mojem mnenju je ponavljanje najpomembnejši del učenja tujega jezika. Vsak dan poskušam prebrati vsaj nekaj strani, saj branje pomaga pri razumevanju in mi pokaže, kako ljudje res pišejo. Branje pa ni dovolj. Kdor želi dobro govoriti, mora tudi poslušati in se pogovarjati z drugimi. Na začetku je to težko, ker vsi delamo napake. Vendar so napake zelo koristne: pokažejo nam, česa še ne znamo. Nekateri pravijo, da je učenje odvisno predvsem od denarja ali od dobrega učitelja. S tem se ne strinjam povsem. Dober učitelj je seveda pomemben, toda brez ponavljanja nam tudi najboljši učitelj ne more pomagati. Potrebujemo predvsem čas in pogum. Zato začnite danes, pa čeprav samo z eno stranjo. Ponavljanje je mati modrosti, modrost pa pride počasi.",
    "States a view, supports it with reasons, answers the opposite opinion with “S tem se ne strinjam povsem” and closes with a proverb."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kdor išče, ta najde: whoever, what and where",
  "goal": "Make general and emphatic statements with kdor, kar and kjer, and keep them apart from the question words.",
  "can": [
   "Generalise about people with kdor: Kdor išče, ta najde",
   "Put a whole idea in focus with to, kar …: To, kar delaš, delaj dobro!",
   "Choose between kar and kaj, kjer and kje"
  ],
  "words": [
   [
    "kdor",
    "whoever, the one who",
    "pron"
   ],
   [
    "kjer",
    "where (linking)",
    "adv"
   ],
   [
    "tisti",
    "that one, the one",
    "pron"
   ],
   [
    "iskati",
    "to look for, to seek",
    "v"
   ],
   [
    "najti",
    "to find",
    "v"
   ],
   [
    "kopati",
    "to dig",
    "v"
   ],
   [
    "jama",
    "pit, hole; cave",
    "n"
   ],
   [
    "volja",
    "will",
    "n"
   ],
   [
    "zlato",
    "gold",
    "n"
   ],
   [
    "svetiti se",
    "to shine, to glitter",
    "v"
   ],
   [
    "ne odlašaj",
    "don’t put off",
    "phrase"
   ],
   [
    "narobe",
    "wrong, wrongly",
    "adv"
   ],
   [
    "napaka",
    "mistake, error",
    "n"
   ],
   [
    "številka",
    "number, figure",
    "n"
   ],
   [
    "globok",
    "deep",
    "adj"
   ],
   [
    "pasti",
    "to fall",
    "v"
   ]
  ],
  "grammar": {
   "title": "Free relatives for emphasis: kdor, kar, kjer",
   "summary": "Kdor means “whoever, the one who” and needs no noun before it: Kdor išče, ta najde. (Who searches, finds.)",
   "body": [
    "**Kdor** means “whoever” or “the one who”. No noun stands before it and the verb is singular: **Kdor piše, dvakrat bere.** (He who writes reads twice.) For emphasis, pick the person up again with **ta** in the main clause: **Kdor išče, ta najde.**",
    "**Kar** does the same for things and ideas: **Kar je rekla, je narobe.** (What she said is wrong.) After vse and tisto you also use kar: **Ni vse zlato, kar se sveti.** (All that glitters is not gold.) and **Je to tisto, kar mi hočete povedati?** (Is that what you want to tell me?)",
    "**Kjer** is the same kind of word for places: **Kjer je volja, je tudi pot.** (Where there’s a will, there’s a way.) The comma between the two halves is obligatory in all these sentences.",
    "Do not confuse these linking words with the question words **kdo, kaj, kje**. An indirect question keeps the question word: **Ne vem, kaj naj rečem.** (I don’t know what to say.) If you can replace “what” with “the thing that”, you need kar: **Ali lahko ponovite, kar ste zdaj rekli?**",
    "To put an idea in focus, set **to, kar …** at the front: **To, kar delaš, delaj dobro!** (Whatever you do, do it well!) English does this with “what you do is …” or “whatever”."
   ],
   "ex": [
    [
     "Kdor išče, ta najde.",
     "He who seeks will find."
    ],
    [
     "Kar je rekla, je narobe.",
     "What she said is wrong."
    ],
    [
     "Ni vse zlato, kar se sveti.",
     "All that glitters is not gold."
    ],
    [
     "Kjer je volja, je tudi pot.",
     "Where there’s a will, there’s a way."
    ],
    [
     "To, kar delaš, delaj dobro!",
     "Whatever you do, do it well!"
    ],
    [
     "Ne vem, kaj naj rečem.",
     "I don’t know what to say."
    ]
   ],
   "drills": [
    [
     "Say the proverb: He who seeks will find.",
     [
      "Kdor išče, ta najde.",
      "Kdor išče, najde."
     ]
    ],
    [
     "Say in Slovenian: What she said is wrong.",
     [
      "Kar je rekla, je narobe.",
      "To, kar je rekla, je narobe."
     ]
    ],
    [
     "Say the proverb: All that glitters is not gold.",
     [
      "Ni vse zlato, kar se sveti."
     ]
    ],
    [
     "Say in Slovenian: I don’t know what to say.",
     [
      "Ne vem, kaj naj rečem."
     ]
    ],
    [
     "Ask politely: Could you repeat what you just said? (Ali lahko …)",
     [
      "Ali lahko ponovite, kar ste zdaj rekli?"
     ]
    ],
    [
     "Say the proverb: Where there’s a will, there’s a way.",
     [
      "Kjer je volja, je tudi pot.",
      "Kjer je volja, tam je pot."
     ]
    ]
   ],
   "mistake": [
    "Kaj je rekla, je narobe.",
    "Kar je rekla, je narobe.",
    "Here “what” means “the thing that”, so it is the linking word kar, not the question word kaj."
   ]
  },
  "dialogue": {
   "title": "Napaka v članku",
   "lines": [
    [
     "A",
     "Ali lahko ponovite, kar ste zdaj rekli?",
     "Could you repeat what you just said?"
    ],
    [
     "B",
     "Seveda. To, kar piše v tem članku, je narobe.",
     "Of course. What it says in this article is wrong."
    ],
    [
     "A",
     "Kje je napaka?",
     "Where is the mistake?"
    ],
    [
     "B",
     "Tega še ne vem. Vem samo, da številke niso prave.",
     "I don’t know that yet. I only know that the figures aren’t right."
    ],
    [
     "A",
     "Danes je že pozno. Jutri je nov dan.",
     "It’s already late today. Tomorrow is a new day."
    ],
    [
     "B",
     "Kar lahko storiš danes, ne odlašaj na jutri!",
     "Don’t put off until tomorrow what you can do today!"
    ],
    [
     "A",
     "Prav imate. Kdor išče, ta najde.",
     "You’re right. He who seeks will find."
    ],
    [
     "B",
     "In kjer je volja, je tudi pot.",
     "And where there’s a will, there’s a way."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the article?",
     "a": [
      "the figures are wrong",
      "the numbers are wrong",
      "the figures aren’t right",
      "the numbers aren’t right"
     ]
    },
    {
     "q": "When does the second speaker want to look for the mistake?",
     "a": [
      "today",
      "now"
     ]
    },
    {
     "q": "Do the two colleagues use ti or vi with each other?",
     "a": [
      "vi",
      "formal"
     ]
    }
   ]
  },
  "text": {
   "title": "Zlato v gozdu",
   "kind": "Story",
   "paras": [
    [
     "Nekoč je živel človek, ki je hotel biti bogat. Od nekoga je slišal, da je v gozdu zlato, in takoj je začel kopati globoko jamo.",
     "Once there lived a man who wanted to be rich. He heard from someone that there was gold in the forest, and at once he began to dig a deep pit."
    ],
    [
     "Sosed mu je rekel: \"Ni vse zlato, kar se sveti.\" Toda človek ga ni poslušal. \"Kdor išče, ta najde,\" je odgovoril in kopal vso noč.",
     "His neighbour told him: “All that glitters is not gold.” But the man didn’t listen to him. “He who seeks will find,” he answered, and he dug all night."
    ],
    [
     "Zjutraj je bil tako utrujen, da je sam padel v jamo. Sosed mu je pomagal ven in rekel: \"Kdor drugemu jamo koplje, sam vanjo pade. Zdaj vidim, da to velja tudi za tistega, ki jo koplje sebi.\"",
     "In the morning he was so tired that he fell into the pit himself. His neighbour helped him out and said: “He who digs a pit for others falls into it himself. Now I see that this is also true of the one who digs it for himself.”"
    ]
   ],
   "qs": [
    {
     "q": "What was the man looking for?",
     "a": [
      "gold"
     ]
    },
    {
     "q": "Why did he fall into the pit?",
     "a": [
      "he was very tired",
      "he was tired",
      "because he was so tired"
     ]
    },
    {
     "q": "Who helped him out?",
     "a": [
      "his neighbour",
      "the neighbour",
      "a neighbour"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal refusals: at the desk and on the phone",
  "goal": "Refuse a request or name a requirement politely in an official role, and say the same thing plainly to a friend.",
  "can": [
   "Refuse formally with Žal mi je, ampak vašega imena ni na seznamu",
   "State a requirement with morate + infinitive and svoj",
   "Switch to informal ne morem ti … with a friend in the same task"
  ],
  "words": [
   [
    "seznam",
    "list",
    "n"
   ],
   [
    "potni list",
    "passport",
    "n"
   ],
   [
    "vabilo",
    "invitation",
    "n"
   ],
   [
    "dovoljenje",
    "permission, permit",
    "n"
   ],
   [
    "rezervacija",
    "reservation, booking",
    "n"
   ],
   [
    "kreditna kartica",
    "credit card",
    "n"
   ],
   [
    "gotovina",
    "cash",
    "n"
   ],
   [
    "banka",
    "bank",
    "n"
   ],
   [
    "vstopnica",
    "(entrance) ticket",
    "n"
   ],
   [
    "poslati",
    "to send",
    "v"
   ],
   [
    "sprejemate",
    "you accept (formal or plural)",
    "v"
   ],
   [
    "plačati",
    "to pay",
    "v"
   ],
   [
    "preveriti",
    "to check",
    "v"
   ],
   [
    "neposredno",
    "directly",
    "adv"
   ],
   [
    "trenutek",
    "moment",
    "n"
   ],
   [
    "telefon",
    "telephone",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal refusals and requirements against informal ones",
   "summary": "An official softens the refusal and states a fact: Žal mi je, ampak vašega imena ni na seznamu. (I’m sorry, but your name isn’t on the list.)",
   "body": [
    "At a desk, the polite refusal has two steps. First **Žal mi je, ampak …** (I’m sorry, but …), then a neutral fact instead of “I won’t let you”: **Žal mi je, ampak vašega imena ni na seznamu.** After **ni** the missing thing is in the genitive: vaše ime becomes **vašega imena**.",
    "A requirement is stated with **morate** + infinitive: **Na banko morate prinesti svoj potni list.** (You must bring your passport to the bank.) The passport belongs to the subject of the sentence, so the word is **svoj**, not vaš, even in formal speech.",
    "With a friend you can refuse directly, in the first person and with **ti**: **Ne morem ti poslati vabila.** (I can’t send you an invitation.) and **Ne potrebuješ mojega dovoljenja.** (You don’t need my permission.) The negated verb takes the genitive in both registers: vabila, mojega dovoljenja.",
    "Questions follow the same line. A customer asks staff **Ali sprejemate kreditne kartice?** (Do you accept credit cards?) and staff ask **Ali imate rezervacijo?** To a friend the verb would simply be imaš.",
    "When you deal with a desk and a friend on the phone at the same time, change the whole set together: **vašega imena** for the guest, **tvojega imena** for the friend, **morate** for the guest, **moraš** for the friend."
   ],
   "ex": [
    [
     "Žal mi je, ampak vašega imena ni na seznamu.",
     "I’m sorry, but your name isn’t on the list."
    ],
    [
     "Na banko morate prinesti svoj potni list.",
     "You must bring your passport to the bank."
    ],
    [
     "Ali sprejemate kreditne kartice?",
     "Do you accept credit cards?"
    ],
    [
     "Ali imate rezervacijo?",
     "Do you have a reservation?"
    ],
    [
     "Ne morem ti poslati vabila.",
     "I can’t send you an invitation. (informal)"
    ],
    [
     "Ne potrebuješ mojega dovoljenja.",
     "You don’t need my permission. (informal)"
    ]
   ],
   "drills": [
    [
     "You work at a reception desk. Tell a guest: I’m sorry, but your name isn’t on the list.",
     [
      "Žal mi je, ampak vašega imena ni na seznamu."
     ]
    ],
    [
     "You work in a bank. Tell a customer: You must bring your passport to the bank.",
     [
      "Na banko morate prinesti svoj potni list.",
      "Svoj potni list morate prinesti na banko."
     ]
    ],
    [
     "Tell a friend: I can’t send you an invitation.",
     [
      "Ne morem ti poslati vabila."
     ]
    ],
    [
     "Ask a guest politely: Do you have a reservation?",
     [
      "Ali imate rezervacijo?",
      "Imate rezervacijo?"
     ]
    ],
    [
     "Ask a shop assistant: Do you accept credit cards?",
     [
      "Ali sprejemate kreditne kartice?",
      "Sprejemate kreditne kartice?"
     ]
    ],
    [
     "Tell a friend: You don’t need my permission.",
     [
      "Ne potrebuješ mojega dovoljenja."
     ]
    ]
   ],
   "mistake": [
    "Žal mi je, ampak vaše ime ni na seznamu.",
    "Žal mi je, ampak vašega imena ni na seznamu.",
    "When ni says that something is absent, the absent thing is in the genitive: vašega imena."
   ]
  },
  "dialogue": {
   "title": "Vašega imena ni na seznamu",
   "lines": [
    [
     "Uslužbenec",
     "Dober dan. Lahko vidim vaše vabilo?",
     "Good afternoon. May I see your invitation?"
    ],
    [
     "Karen",
     "Žal ga nimam. Ime mi je Karen Smith.",
     "Unfortunately I don’t have it. My name is Karen Smith."
    ],
    [
     "Uslužbenec",
     "Žal mi je, ampak vašega imena ni na seznamu.",
     "I’m sorry, but your name isn’t on the list."
    ],
    [
     "Karen",
     "Samo trenutek, prosim. Živijo, Ana! Mi lahko pošlješ vabilo?",
     "Just a moment, please. Hi, Ana! Can you send me the invitation?"
    ],
    [
     "Ana",
     "Ne morem ti poslati vabila. Nimam interneta.",
     "I can’t send you an invitation. I don’t have internet."
    ],
    [
     "Karen",
     "Oprostite, ali lahko plačam vstopnico? Ali sprejemate kreditne kartice?",
     "Excuse me, can I pay for a ticket? Do you accept credit cards?"
    ],
    [
     "Uslužbenec",
     "Žal mi je, ampak plačati morate z gotovino.",
     "I’m sorry, but you have to pay in cash."
    ],
    [
     "Karen",
     "Prav. Plačam z gotovino.",
     "All right. I’ll pay in cash."
    ]
   ],
   "qs": [
    {
     "q": "Why can’t Karen go in at first?",
     "a": [
      "her name isn’t on the list",
      "her name is not on the list",
      "she has no invitation"
     ]
    },
    {
     "q": "Why can’t Ana send the invitation?",
     "a": [
      "she has no internet",
      "she doesn’t have internet",
      "no internet"
     ]
    },
    {
     "q": "How does Karen pay in the end?",
     "a": [
      "in cash",
      "cash",
      "with cash"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a bank counter. A customer you have never met has come without identification. Refuse politely and say what he must bring to the bank.",
    "criteria": [
     "Opens with Žal mi je, ampak",
     "Uses the formal morate",
     "Uses svoj potni list, not vaš"
    ],
    "model": [
     "Žal mi je, ampak na banko morate prinesti svoj potni list.",
     "I’m sorry, but you must bring your passport to the bank."
    ],
    "evidence": [
     "Na banko morate prinesti svoj potni list.",
     "You must bring your passport to the bank."
    ]
   },
   {
    "prompt": "A close friend phones and asks you to send an invitation to a party. You cannot do it. Say so in the tone you use with friends.",
    "criteria": [
     "Uses ti, not vam",
     "Uses the genitive vabila after the negated verb"
    ],
    "model": [
     "Žal mi je, ne morem ti poslati vabila.",
     "I’m sorry, I can’t send you an invitation."
    ],
    "evidence": [
     "Ne morem ti poslati vabila.",
     "I can’t send you an invitation."
    ]
   },
   {
    "prompt": "You are at the reception desk of a conference. An unknown visitor is not on the list, and neither is your friend Ana, who is standing behind him. Tell the visitor, then tell Ana.",
    "criteria": [
     "Uses vašega imena with the visitor",
     "Switches to tvojega imena with Ana",
     "Softens the first refusal with Žal mi je, ampak"
    ],
    "model": [
     "Žal mi je, ampak vašega imena ni na seznamu. Ana, tudi tvojega imena ni na seznamu.",
     "I’m sorry, but your name isn’t on the list. Ana, your name isn’t on the list either."
    ],
    "evidence": [
     "Žal mi je, ampak vašega imena ni na seznamu.",
     "I’m sorry, but your name isn’t on the list."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Naj bi, po navedbah: reporting without vouching",
  "goal": "Report claims, attribute them to a source and show that you do not vouch for them yourself.",
  "can": [
   "Mark a claim as reported with naj bi + participle",
   "Name the source with po navedbah, po poročanju, po besedah + genitive",
   "Choose between potrditi (confirm), trditi (claim) and zanikati (deny)"
  ],
  "words": [
   [
    "po navedbah",
    "according to (a stated source)",
    "phrase"
   ],
   [
    "po poročanju",
    "as reported by",
    "phrase"
   ],
   [
    "po besedah",
    "in the words of, according to",
    "phrase"
   ],
   [
    "trdi",
    "claims, maintains (he or she)",
    "v"
   ],
   [
    "potrditi",
    "to confirm",
    "v"
   ],
   [
    "zanikati",
    "to deny",
    "v"
   ],
   [
    "oblast",
    "authority; power",
    "n"
   ],
   [
    "priča",
    "witness",
    "n"
   ],
   [
    "izjava",
    "statement",
    "n"
   ],
   [
    "uraden",
    "official",
    "adj"
   ],
   [
    "dodaten",
    "additional",
    "adj"
   ],
   [
    "aretacija",
    "arrest",
    "n"
   ],
   [
    "voznik",
    "driver",
    "n"
   ],
   [
    "vozilo",
    "vehicle",
    "n"
   ],
   [
    "tajfun",
    "typhoon",
    "n"
   ],
   [
    "hitrost",
    "speed",
    "n"
   ]
  ],
  "grammar": {
   "title": "Attributing claims: naj bi and po + source",
   "summary": "Naj bi + participle passes a claim on without confirming it: Tajfun naj bi se premikal proti Kitajski s hitrostjo 11 km/h. (The typhoon is estimated to be moving toward China at 11 km/h.)",
   "body": [
    "News Slovenian passes on an unconfirmed claim with **naj bi** + the participle in -l: **Koze naj bi prvič udomačili pred približno 10.000 leti v gorovju Zagros v Iranu.** (Goats seem to have been first domesticated roughly 10,000 years ago …) The writer says “this is what is believed”, not “this is so”.",
    "Naj bi does not show time by itself. The same form can report something going on (**Tajfun naj bi se premikal proti Kitajski …**) or a plan (**Na olimpijske igre naj bi se vrnila tako golf kot ragbi.**, Both golf and rugby are set to return to the Olympic Games). The context decides. Short words such as se follow bi.",
    "Name the source with **po** + a locative noun, and put the source itself in the genitive: **po navedbah policije** (according to the police), **po poročanju medijev** (as the media report), **po besedah organizatorjev** (according to the organisers). The source usually opens the sentence, so the reader knows at once whose claim it is: **Po navedbah policije voznik vozila, ki je trčilo v fotografa, verjetno ne bo kazensko preganjan.**",
    "Verbs of saying carry a judgement. **Potrditi** presents the content as established: **Oblasti so samo potrdile današnjo aretacijo, niso pa podale dodatnih uradnih izjav.** **Trditi** leaves it open, and **zanikati** rejects it.",
    "Source and naj bi may appear together, as in **Po izjavah prič naj bi avtobus v soboto ob 1.15 peljal skozi zeleno luč …**. The pair makes the distance very clear, which suits accidents, accusations and rumours."
   ],
   "ex": [
    [
     "Tajfun naj bi se premikal proti Kitajski s hitrostjo 11 km/h.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "Koze naj bi prvič udomačili pred približno 10.000 leti v gorovju Zagros v Iranu.",
     "Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran."
    ],
    [
     "Na olimpijske igre naj bi se vrnila tako golf kot ragbi.",
     "Both golf and rugby are set to return to the Olympic Games."
    ],
    [
     "Oblasti so samo potrdile današnjo aretacijo, niso pa podale dodatnih uradnih izjav.",
     "Authorities only confirmed today’s arrest and gave no further official statements."
    ],
    [
     "Po navedbah policije voznik vozila, ki je trčilo v fotografa, verjetno ne bo kazensko preganjan.",
     "According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges."
    ],
    [
     "Po izjavah prič naj bi avtobus v soboto ob 1.15 peljal skozi zeleno luč, ko mu je pot presekal avtomobil.",
     "According to witnesses, the bus was going through a green light at 1:15 on Saturday when a car cut across its path."
    ]
   ],
   "drills": [
    [
     "Report without vouching (naj bi): The typhoon is said to be moving toward China.",
     [
      "Tajfun naj bi se premikal proti Kitajski.",
      "Proti Kitajski naj bi se premikal tajfun."
     ]
    ],
    [
     "Report the plan (naj bi, tako … kot): Both golf and rugby are set to return to the Olympic Games.",
     [
      "Na olimpijske igre naj bi se vrnila tako golf kot ragbi.",
      "Tako golf kot ragbi naj bi se vrnila na olimpijske igre."
     ]
    ],
    [
     "Give the phrase: according to the police (navedbe)",
     [
      "po navedbah policije"
     ]
    ],
    [
     "Give the phrase: according to the witnesses’ statements (izjave)",
     [
      "po izjavah prič"
     ]
    ],
    [
     "Say in Slovenian: The authorities only confirmed today’s arrest.",
     [
      "Oblasti so samo potrdile današnjo aretacijo."
     ]
    ]
   ],
   "mistake": [
    "Po navedbah policija ni bilo ranjenih.",
    "Po navedbah policije ni bilo ranjenih.",
    "The source after po navedbah is in the genitive: policije."
   ]
  },
  "dialogue": {
   "title": "Kaj je res?",
   "lines": [
    [
     "A",
     "Si slišala novico? V mestu se je zgodila nesreča.",
     "Have you heard the news? There’s been an accident in the city."
    ],
    [
     "B",
     "O tem sem brala v današnjem časopisu. Avtobus naj bi peljal skozi zeleno luč.",
     "I read about it in today’s paper. The bus is said to have gone through a green light."
    ],
    [
     "A",
     "Kdo to trdi?",
     "Who claims that?"
    ],
    [
     "B",
     "Tako pravijo priče. Voznik avtomobila pa to zanika.",
     "That’s what the witnesses say. But the driver of the car denies it."
    ],
    [
     "A",
     "In kaj pravi policija?",
     "And what do the police say?"
    ],
    [
     "B",
     "Po navedbah policije ni bil nihče resno poškodovan.",
     "According to the police, nobody was seriously hurt."
    ],
    [
     "A",
     "Torej še ne vemo, kdo ima prav.",
     "So we don’t know yet who is right."
    ],
    [
     "B",
     "Ne. Oblasti niso podale nobenih uradnih izjav.",
     "No. The authorities haven’t given any official statements."
    ]
   ],
   "qs": [
    {
     "q": "Who says that the bus had a green light?",
     "a": [
      "the witnesses",
      "witnesses"
     ]
    },
    {
     "q": "Who denies it?",
     "a": [
      "the driver of the car",
      "the car driver",
      "the driver"
     ]
    },
    {
     "q": "Have the authorities made an official statement?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  },
  "text": {
   "title": "Nesreča v soboto ponoči",
   "kind": "Article",
   "paras": [
    [
     "V soboto ponoči sta v središču mesta trčila avtobus in avtomobil. Po izjavah prič naj bi avtobus peljal skozi zeleno luč, ko mu je pot presekal avtomobil.",
     "On Saturday night a bus and a car collided in the city centre. According to witnesses, the bus was going through a green light when the car cut across its path."
    ],
    [
     "Voznik avtomobila to zanika in trdi, da avtobusa ni videl. Po navedbah policije so dve osebi prepeljali v bolnišnico, vendar sta zdaj izven nevarnosti.",
     "The driver of the car denies this and claims that he did not see the bus. According to police, two people were taken to hospital, but they are now out of danger."
    ],
    [
     "Policija je doslej potrdila samo, da preiskava še poteka. Dodatnih uradnih izjav ni podala, zato ostaja odprto, kdo je odgovoren za nesrečo.",
     "So far the police have confirmed only that the investigation is still under way. They have given no further official statements, so it remains open who is responsible for the accident."
    ]
   ],
   "qs": [
    {
     "q": "Which statement in the article is presented as confirmed by the police?",
     "a": [
      "the investigation is still under way",
      "that the investigation is under way",
      "the investigation is ongoing"
     ]
    },
    {
     "q": "What does the car driver claim?",
     "a": [
      "he did not see the bus",
      "that he didn’t see the bus",
      "he didn’t see the bus"
     ]
    },
    {
     "q": "How many people were taken to hospital?",
     "a": [
      "two",
      "2"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Pri čemer, s čimer, zaradi česar: long sentences that hold together",
  "goal": "Attach a circumstance, a result or a consequence to a whole statement in formal written Slovenian.",
  "can": [
   "Add an accompanying circumstance with pri čemer",
   "Add an effect with s čimer and a consequence with zaradi česar",
   "Say “without doing” with ne da bi + participle"
  ],
  "words": [
   [
    "pri čemer",
    "whereby, in the course of which",
    "conj"
   ],
   [
    "s čimer",
    "by which, thereby",
    "conj"
   ],
   [
    "zaradi česar",
    "because of which, as a result of which",
    "conj"
   ],
   [
    "ne da bi",
    "without (doing)",
    "conj"
   ],
   [
    "spojina",
    "compound (chemistry)",
    "n"
   ],
   [
    "stanje",
    "state, condition",
    "n"
   ],
   [
    "prehajajo",
    "(they) pass, move from one state to another",
    "v"
   ],
   [
    "blago",
    "fabric; goods",
    "n"
   ],
   [
    "segreti se",
    "to heat up",
    "v"
   ],
   [
    "se skrči",
    "shrinks",
    "v"
   ],
   [
    "narečje",
    "dialect",
    "n"
   ],
   [
    "naglas",
    "accent; stress",
    "n"
   ],
   [
    "značilen",
    "typical, characteristic",
    "adj"
   ],
   [
    "vizum",
    "visa",
    "n"
   ],
   [
    "prihranite",
    "you save (time, money)",
    "v"
   ],
   [
    "primerjati",
    "to compare",
    "v"
   ]
  ],
  "grammar": {
   "title": "Clauses that comment on the whole sentence",
   "summary": "Pri čemer adds what happens, or does not happen, along the way: Elementi in spojine lahko prehajajo iz enega stanja v drugo, pri čemer se ne spremenijo. (Elements and compounds can move from one state to another and not change.)",
   "body": [
    "An ordinary **ki** clause describes one noun. These connectors pick up the whole statement before the comma. **Pri čemer** (literally “at which”) adds an accompanying circumstance: **Pripovedujejo si zgodbe iz svojih domačih mest, pri čemer uporabljajo značilen naglas in domače narečje.**",
    "**S čimer** (“with which”) presents the effect as something the action achieves. If one visa means that **ni treba vložiti prošnje za vizum za vsako državo** (you need not apply for each country), the sentence can end **…, s čimer prihranite čas, denar in papirologijo** (which saves time, money and paperwork). The saving comes from the whole arrangement, not from the last noun.",
    "**Zaradi česar** (“because of which”) adds a consequence, often an unwanted one: **Nevede vas lahko izkoristijo za prenašanje drog, zaradi česar lahko zaidete v hude težave.** (You could be used as a drug carrier without knowing it, which can land you in serious trouble.) The form follows the preposition: pri + locative **čemer**, s + instrumental **čimer**, zaradi + genitive **česar**.",
    "**Ne da bi** + participle means “without doing”: **Potovanje z letalom danes le redkokdo rezervira neposredno pri letalski družbi, ne da bi prej iskal in primerjal cene.** The participle agrees with the subject, so a woman says ne da bi prej primerjala cene.",
    "In speech you would usually cut such a sentence in two and begin the second half with in tako or zato. In reports and instructions the long version shows the link precisely, but one such clause in a sentence is enough."
   ],
   "ex": [
    [
     "Elementi in spojine lahko prehajajo iz enega stanja v drugo, pri čemer se ne spremenijo.",
     "Elements and compounds can move from one state to another and not change."
    ],
    [
     "Pripovedujejo si zgodbe iz svojih domačih mest, pri čemer uporabljajo značilen naglas in domače narečje.",
     "They tell each other stories from their hometowns, using a distinctive accent and local dialect."
    ],
    [
     "Nevede vas lahko izkoristijo za prenašanje drog, zaradi česar lahko zaidete v hude težave.",
     "You could be used as a drug carrier without your knowledge, which can land you in serious trouble."
    ],
    [
     "Pazite, da se blago ne bo preveč segrelo (zaradi česar se lahko skrči ali celo osmodi).",
     "Be careful not to let the fabric get too hot (which can make it shrink or even scorch)."
    ],
    [
     "Potovanje z letalom danes le redkokdo rezervira neposredno pri letalski družbi, ne da bi prej iskal in primerjal cene.",
     "Nowadays air travel is only rarely booked directly with the airline without first searching and comparing prices."
    ]
   ],
   "drills": [
    [
     "Complete with the right connector: Elementi in spojine lahko prehajajo iz enega stanja v drugo, ___ se ne spremenijo.",
     [
      "pri čemer"
     ]
    ],
    [
     "Complete with a connector of unwanted consequence: Blago se je preveč segrelo, ___ se je skrčilo.",
     [
      "zaradi česar"
     ]
    ],
    [
     "Complete with a connector that shows what the action achieves: Vizum velja za vse države, ___ prihranite čas in denar.",
     [
      "s čimer"
     ]
    ],
    [
     "Complete (without …): Nihče ne rezervira potovanja, ___ prej primerjal cene.",
     [
      "ne da bi"
     ]
    ],
    [
     "Say in Slovenian: Be careful that the fabric doesn’t get too hot. (Pazite, da …)",
     [
      "Pazite, da se blago ne bo preveč segrelo.",
      "Pazite, da se blago preveč ne segreje."
     ]
    ]
   ],
   "mistake": [
    "Blago se je preveč segrelo, zaradi čemer se je skrčilo.",
    "Blago se je preveč segrelo, zaradi česar se je skrčilo.",
    "Zaradi takes the genitive, so the form is česar; čemer belongs to pri."
   ]
  },
  "dialogue": {
   "title": "Pred potovanjem",
   "lines": [
    [
     "A",
     "Si že rezervirala let?",
     "Have you booked the flight yet?"
    ],
    [
     "B",
     "Še ne. Ne rezerviram ničesar, ne da bi prej primerjala cene.",
     "Not yet. I don’t book anything without comparing prices first."
    ],
    [
     "A",
     "Prav imaš. Kaj pa vizum? Ga potrebuješ za vsako državo posebej?",
     "You’re right. And the visa? Do you need one for each country separately?"
    ],
    [
     "B",
     "Ne, en vizum velja za vse, s čimer prihranim čas in denar.",
     "No, one visa is valid for all of them, which saves me time and money."
    ],
    [
     "A",
     "Pazi na torbo. Nekdo ti lahko vanjo kaj da, zaradi česar lahko zaideš v hude težave.",
     "Watch your bag. Someone could put something in it, which could land you in serious trouble."
    ],
    [
     "B",
     "Ne skrbi. Torbo imam vedno pri sebi.",
     "Don’t worry. I always keep my bag with me."
    ],
    [
     "A",
     "In ljudje? Jih boš razumela?",
     "And the people? Will you understand them?"
    ],
    [
     "B",
     "Upam. Govorijo v narečju, pri čemer uporabljajo tudi veliko nemških besed.",
     "I hope so. They speak in dialect, and use a lot of German words while they’re at it."
    ]
   ],
   "qs": [
    {
     "q": "What does she always do before she books?",
     "a": [
      "compares prices",
      "she compares prices",
      "compare prices"
     ]
    },
    {
     "q": "What does the single visa save her?",
     "a": [
      "time and money",
      "money and time"
     ]
    },
    {
     "q": "Why might the local people be hard to understand?",
     "a": [
      "they speak in dialect",
      "they speak a dialect",
      "dialect"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Držati jezik za zobmi: idioms and proverbs in use",
  "goal": "Use common Slovenian idioms and proverbs correctly, and judge when one would sound unkind.",
  "can": [
   "Adapt idioms to the person: Lačen sem kot volk, Lačna sem kot volk",
   "Use držati jezik za zobmi and me spravlja ob živce with the right forms",
   "Recognise when a proverb such as Tudi slepa kura zrno najde is ironic"
  ],
  "words": [
   [
    "držati jezik za zobmi",
    "to keep one’s mouth shut",
    "phrase"
   ],
   [
    "lačen kot volk",
    "hungry as a wolf",
    "phrase"
   ],
   [
    "trd oreh",
    "a tough nut to crack",
    "phrase"
   ],
   [
    "spravlja ob živce",
    "drives (someone) crazy, gets on (someone’s) nerves",
    "phrase"
   ],
   [
    "kot kura brez glave",
    "like a headless chicken",
    "phrase"
   ],
   [
    "brez besed",
    "speechless, at a loss for words",
    "phrase"
   ],
   [
    "zrno",
    "grain",
    "n"
   ],
   [
    "slep",
    "blind",
    "adj"
   ],
   [
    "metla",
    "broom",
    "n"
   ],
   [
    "pometa",
    "sweeps",
    "v"
   ],
   [
    "lastovka",
    "swallow (bird)",
    "n"
   ],
   [
    "vaja",
    "practice, exercise",
    "n"
   ],
   [
    "mojster",
    "master, craftsman",
    "n"
   ],
   [
    "kovač",
    "blacksmith",
    "n"
   ],
   [
    "podrobnost",
    "detail",
    "n"
   ],
   [
    "hudič",
    "devil",
    "n"
   ]
  ],
  "grammar": {
   "title": "What changes in an idiom and what stays fixed",
   "summary": "The image stays, the grammar around it moves: Moral bi držati jezik za zobmi. (You should’ve kept your mouth shut.)",
   "body": [
    "Comparisons with **kot** keep the noun in the nominative, and only the adjective agrees with the person. A man says **Lačen sem kot volk.** and a woman says Lačna sem kot volk. The image of the headless chicken works in the same way: **Naokoli teče kot kura brez glave.** (He is running around like a headless chicken.)",
    "Verbal idioms conjugate like any other verb, while the rest is frozen: **držati jezik za zobmi** gives držim, drži, držite, but always **jezik za zobmi** (literally “hold your tongue behind your teeth”). In **Brenčanje mrčesa me spravlja ob živce!** the person affected is an accusative pronoun, here **me**, in its normal place.",
    "Proverbs are quoted whole and do not change: **Vaja dela mojstra.** (Practice makes perfect.), **Ena lastovka še ne prinese pomladi.** (One swallow does not make a spring.), **Hudič se skriva v podrobnostih.** (The devil is in the details.) The last one is a useful warning before signing anything.",
    "Some proverbs have an edge. **Tudi slepa kura zrno najde.** (Even a blind chicken sometimes finds a grain of corn.) says that a success was pure luck. About yourself it is modest and funny; about another person it is an insult. **Nova metla dobro pometa.** (A new broom sweeps clean.) about a new boss can hint that the zeal will not last."
   ],
   "ex": [
    [
     "Moral bi držati jezik za zobmi.",
     "You should’ve kept your mouth shut."
    ],
    [
     "Lačen sem kot volk.",
     "I’m as hungry as a wolf."
    ],
    [
     "Naokoli teče kot kura brez glave.",
     "He is running around like a headless chicken."
    ],
    [
     "Brenčanje mrčesa me spravlja ob živce!",
     "The buzzing of insects is driving me crazy!"
    ],
    [
     "Tudi slepa kura zrno najde.",
     "Even a blind chicken sometimes finds a grain of corn."
    ],
    [
     "Hudič se skriva v podrobnostih.",
     "The devil is in the details."
    ]
   ],
   "drills": [
    [
     "A man is starving. He says, with the wolf:",
     [
      "Lačen sem kot volk.",
      "Sem lačen kot volk."
     ]
    ],
    [
     "Tell a male friend who has given away a secret: You should’ve kept your mouth shut.",
     [
      "Moral bi držati jezik za zobmi."
     ]
    ],
    [
     "Give the proverb about learning by doing: Practice makes perfect.",
     [
      "Vaja dela mojstra."
     ]
    ],
    [
     "Warn someone who sees one good sign and celebrates too early (the swallow):",
     [
      "Ena lastovka še ne prinese pomladi."
     ]
    ],
    [
     "Comment on a very hard problem: That’s a tough nut to crack!",
     [
      "To je trd oreh!",
      "To je trd oreh."
     ]
    ],
    [
     "Laugh modestly at your own lucky success (the blind chicken):",
     [
      "Tudi slepa kura zrno najde."
     ]
    ]
   ],
   "mistake": [
    "Lačna sem kot volkulja.",
    "Lačna sem kot volk.",
    "Only the adjective agrees with the speaker; the image volk is fixed."
   ]
  },
  "dialogue": {
   "title": "Nova šefica",
   "lines": [
    [
     "A",
     "Kakšna je nova šefica?",
     "What’s the new boss like?"
    ],
    [
     "B",
     "Nova metla dobro pometa. Že ves teden tečemo naokoli kot kure brez glave.",
     "A new broom sweeps clean. We’ve been running around like headless chickens all week."
    ],
    [
     "A",
     "In tvoj projekt?",
     "And your project?"
    ],
    [
     "B",
     "To je trd oreh. Ampak včeraj sem končno našel rešitev.",
     "It’s a tough nut to crack. But yesterday I finally found the solution."
    ],
    [
     "A",
     "Bravo! Vaja dela mojstra.",
     "Well done! Practice makes perfect."
    ],
    [
     "B",
     "Ne, ne. Tudi slepa kura zrno najde.",
     "No, no. Even a blind chicken sometimes finds a grain of corn."
    ],
    [
     "A",
     "Si to povedal šefici?",
     "Did you tell the boss that?"
    ],
    [
     "B",
     "Ne. Včasih je bolje držati jezik za zobmi. Pojdiva jest, lačen sem kot volk!",
     "No. Sometimes it’s better to keep your mouth shut. Let’s go and eat, I’m as hungry as a wolf!"
    ]
   ],
   "qs": [
    {
     "q": "What has the week been like for the staff?",
     "a": [
      "very busy",
      "hectic",
      "they have been running around like headless chickens"
     ]
    },
    {
     "q": "Is the man boasting or being modest when he mentions the blind chicken?",
     "a": [
      "modest",
      "being modest"
     ]
    },
    {
     "q": "What does he want to do at the end?",
     "a": [
      "eat",
      "go and eat",
      "go to eat"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Odkar, dokler, medtem ko: moving through time in a story",
  "goal": "Tell a story that moves between earlier, simultaneous and later events without losing the reader.",
  "can": [
   "Place events with potem ko, še preden and takoj ko",
   "Run two events side by side with medtem ko",
   "Set limits with odkar and dokler"
  ],
  "words": [
   [
    "odkar",
    "since, ever since",
    "conj"
   ],
   [
    "dokler",
    "as long as; until (with ne)",
    "conj"
   ],
   [
    "medtem ko",
    "while",
    "conj"
   ],
   [
    "potem ko",
    "after",
    "conj"
   ],
   [
    "takoj ko",
    "as soon as",
    "conj"
   ],
   [
    "še preden",
    "even before",
    "conj"
   ],
   [
    "preseliti se",
    "to move (house)",
    "v"
   ],
   [
    "prestolnica",
    "capital city",
    "n"
   ],
   [
    "miniti",
    "to pass (of time)",
    "v"
   ],
   [
    "raziskovati",
    "to research, to investigate",
    "v"
   ],
   [
    "dihati",
    "to breathe",
    "v"
   ],
   [
    "tišina",
    "silence",
    "n"
   ],
   [
    "ugasniti",
    "to go out (fire, light)",
    "v"
   ],
   [
    "sveča",
    "candle",
    "n"
   ],
   [
    "zaslišali",
    "heard (suddenly; plural)",
    "v"
   ],
   [
    "nenadoma",
    "suddenly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Time clauses that shift the story backwards and forwards",
   "summary": "Each conjunction fixes one relation in time: Dokler diham, upam. (As long as I breathe, I hope.)",
   "body": [
    "**Odkar** marks the starting point of something that has lasted or added up since then: **Odkar se je preselil v katalonsko prestolnico, je Vidal za klub odigral 49 iger.** (Since moving to the Catalan capital, Vidal had played 49 games for the club.) To say how long it has been, use **miniti**: **Deset let je minilo, odkar je umrl moj oče.**",
    "**Dokler** with a positive verb means “as long as”: **Dokler diham, upam.** With **ne** it means “until”, and the verb is usually perfective: in **… nihče ne sme streljati, dokler mimo njega ne pridejo redni vojaki** (no one may fire until the regulars pass him) the ne belongs to the pattern and is not translated.",
    "**Medtem ko** runs two events side by side, and the background event is imperfective: **Medtem ko je delal v bolnišnici, je Liggins v prostem času začel raziskovati prezgodnji porod.** Delal is the background, začel is the new step.",
    "**Potem ko** takes you back to an earlier, completed event: **Potem ko so izdelali karto morskega dna, so razbitino našli s pomočjo naprave ROV.** Slovenian uses the ordinary past in both halves; the conjunction and the perfective verb do the work of the English pluperfect. **Še preden** does the opposite and looks ahead, and **takoj ko** leaves no gap: **Takoj ko eden gre noter, drugi gre ven.**",
    "When the time clause comes first it counts as the first element, so the helper verb opens the main clause after the comma: **…, je Vidal …** and **…, so razbitino našli …**."
   ],
   "ex": [
    [
     "Dokler diham, upam.",
     "As long as I breathe, I hope."
    ],
    [
     "Odkar se je preselil v katalonsko prestolnico, je Vidal za klub odigral 49 iger.",
     "Since moving to the Catalan capital, Vidal had played 49 games for the club."
    ],
    [
     "Deset let je minilo, odkar je umrl moj oče.",
     "Ten years have gone by since my father died."
    ],
    [
     "Takoj ko eden gre noter, drugi gre ven.",
     "As soon as one goes in, the other goes out."
    ],
    [
     "Medtem ko je delal v bolnišnici, je Liggins v prostem času začel raziskovati prezgodnji porod.",
     "While he was working at the hospital, Liggins began to investigate premature labour in his spare time."
    ],
    [
     "Potem ko so izdelali karto morskega dna, so razbitino našli s pomočjo naprave ROV.",
     "After the seabed had been mapped, the wreck was found with the help of an ROV."
    ]
   ],
   "drills": [
    [
     "Say in Slovenian: As long as I breathe, I hope.",
     [
      "Dokler diham, upam."
     ]
    ],
    [
     "Say in Slovenian: As soon as one goes in, the other goes out.",
     [
      "Takoj ko eden gre noter, drugi gre ven.",
      "Takoj ko gre eden noter, gre drugi ven."
     ]
    ],
    [
     "Say in Slovenian: Ten years have gone by since my father died.",
     [
      "Deset let je minilo, odkar je umrl moj oče.",
      "Odkar je umrl moj oče, je minilo deset let.",
      "Minilo je deset let, odkar je umrl moj oče."
     ]
    ],
    [
     "Complete (while): ___ je delal v bolnišnici, je začel raziskovati.",
     [
      "Medtem ko"
     ]
    ],
    [
     "Complete (after): ___ so izdelali karto, so razbitino našli.",
     [
      "Potem ko"
     ]
    ],
    [
     "Say in Slovenian: The candle has gone out.",
     [
      "Sveča je ugasnila."
     ]
    ]
   ],
   "mistake": [
    "Potem ko je ugasnila sveča, smo zaslišali hrup in čakali, dokler je prišel oče.",
    "Potem ko je ugasnila sveča, smo zaslišali hrup in čakali, dokler ni prišel oče.",
    "“Until” is dokler with a negated verb: dokler ni prišel. Without the negation dokler means “as long as”."
   ]
  },
  "dialogue": {
   "title": "Kaj se je zgodilo tisto noč?",
   "lines": [
    [
     "A",
     "Kdaj si nazadnje videl strica?",
     "When did you last see your uncle?"
    ],
    [
     "B",
     "Dve leti sta minili, odkar sem bil pri njem.",
     "Two years have passed since I was at his place."
    ],
    [
     "A",
     "Kaj se je takrat zgodilo?",
     "What happened that time?"
    ],
    [
     "B",
     "Medtem ko sva jedla večerjo, je nenadoma ugasnila sveča.",
     "While the two of us were eating dinner, the candle suddenly went out."
    ],
    [
     "A",
     "In potem?",
     "And then?"
    ],
    [
     "B",
     "V sobi je bila tišina. Takoj ko je stric vstal, sva zaslišala hrup.",
     "There was silence in the room. As soon as my uncle stood up, we heard a noise."
    ],
    [
     "A",
     "Kdo je bil?",
     "Who was it?"
    ],
    [
     "B",
     "Mačka! Ampak tega nisva vedela, dokler nisva našla nove sveče.",
     "The cat! But we didn’t know that until we had found a new candle."
    ]
   ],
   "qs": [
    {
     "q": "How long ago was he last at his uncle’s?",
     "a": [
      "two years",
      "two years ago",
      "2 years"
     ]
    },
    {
     "q": "What were they doing when the candle went out?",
     "a": [
      "eating dinner",
      "having dinner",
      "eating"
     ]
    },
    {
     "q": "What had made the noise?",
     "a": [
      "the cat",
      "a cat"
     ]
    }
   ]
  },
  "text": {
   "title": "Pismo iz stare hiše",
   "kind": "Story",
   "paras": [
    [
     "Minilo je deset let, odkar se je Ana preselila v prestolnico. Dokler je živel njen oče, je k njemu hodila vsako poletje. Potem ko je umrl, je stara hiša ob jezeru ostala prazna.",
     "Ten years had passed since Ana moved to the capital. As long as her father was alive, she visited him every summer. After he died, the old house by the lake stood empty."
    ],
    [
     "Lani se je prvič vrnila. Še preden je odprla vrata, je vedela, da bo notri tišina. Medtem ko je hodila po sobah, se je spominjala očetovega glasu in večerov ob sveči.",
     "Last year she went back for the first time. Even before she opened the door, she knew that there would be silence inside. While she was walking through the rooms, she remembered her father’s voice and the evenings by candlelight."
    ],
    [
     "Na mizi je našla pismo s svojim imenom. Takoj ko ga je prebrala, je vedela, kaj mora storiti. Hiše ne bo prodala, dokler bo v njej vsaj en spomin.",
     "On the table she found a letter with her name on it. As soon as she had read it, she knew what she had to do. She will not sell the house as long as there is at least one memory in it."
    ]
   ],
   "qs": [
    {
     "q": "What happened first: the father’s death or Ana’s move to the capital?",
     "a": [
      "Ana’s move",
      "her move to the capital",
      "the move",
      "Ana moved first"
     ]
    },
    {
     "q": "What did Ana find on the table?",
     "a": [
      "a letter",
      "a letter with her name"
     ]
    },
    {
     "q": "What has Ana decided about the house?",
     "a": [
      "not to sell it",
      "she will not sell it",
      "to keep it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a story of 120–150 words about returning to a place after a long time. Move between past and present, and use at least four different time conjunctions.",
   "sub": "Orders events with odkar, potem ko, medtem ko, takoj ko or dokler, and chooses aspect to separate background from new events.",
   "use": [
    "odkar",
    "medtem ko",
    "dokler"
   ],
   "model": [
    "Petnajst let je minilo, odkar sem zadnjič videl svojo staro šolo. Potem ko smo se z družino preselili v prestolnico, nisem nikoli več imel časa za dolgo pot nazaj. Prejšnji teden pa sem dobil pismo od starega učitelja. Takoj ko sem ga prebral, sem kupil vozovnico za vlak. Še preden sem prišel do vrat, sem zaslišal znano pesem. Medtem ko sem stal pred šolo in poslušal, so se počasi vračali spomini: mrzla učilnica, prvi prijatelji, večna domača naloga. Potem je bilo pesmi nenadoma konec in nastala je tišina. Učitelj je odprl okno in me takoj prepoznal. Pogovarjala sva se, dokler ni zunaj postalo temno. Povedal mi je, da bodo šolo zaprli, ker v vasi skoraj ni več otrok. Na vlaku sem dolgo gledal skozi okno. Hiše izginjajo in ljudje odhajajo, toda dokler se nekdo spominja, ta kraj še živi.",
    "Opens with odkar, steps back with potem ko, runs the memories beside the music with medtem ko, and uses dokler in both meanings: “until” with ni and “as long as” without it."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Tovrstni, omenjeni, in sicer: linking sentences in an argument",
  "goal": "Refer back to ideas, sum them up in one noun and announce details, so that a longer text stays coherent.",
  "can": [
   "Pick up an earlier idea with ta + summarising noun: ta teorija, ta trditev",
   "Avoid repetition with tovrsten and omenjen",
   "Balance two items with tako … kot and announce details with in sicer"
  ],
  "words": [
   [
    "tovrstni",
    "of this kind, such",
    "adj"
   ],
   [
    "omenjen",
    "(already) mentioned",
    "adj"
   ],
   [
    "in sicer",
    "namely",
    "conj"
   ],
   [
    "istočasno",
    "at the same time",
    "adv"
   ],
   [
    "teorija",
    "theory",
    "n"
   ],
   [
    "trditev",
    "claim, assertion",
    "n"
   ],
   [
    "nasprotuje",
    "opposes, contradicts (+ dative)",
    "v"
   ],
   [
    "postopek",
    "procedure, process",
    "n"
   ],
   [
    "določa",
    "lays down, determines",
    "v"
   ],
   [
    "zakonodaja",
    "legislation",
    "n"
   ],
   [
    "omogočajo",
    "(they) make possible, enable",
    "v"
   ],
   [
    "izdelava",
    "production, making",
    "n"
   ],
   [
    "natančen",
    "precise, detailed",
    "adj"
   ],
   [
    "področje",
    "field, area",
    "n"
   ],
   [
    "združuje",
    "combines, unites",
    "v"
   ],
   [
    "dejavnik",
    "factor",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reference words that hold paragraphs together",
   "summary": "A demonstrative plus a summarising noun carries the last idea forward: Ta teorija nasprotuje trditvi, da na Luni ni nobenih geoloških aktivnosti. (This theory contradicts the claim that the moon has no geological activity at all.)",
   "body": [
    "The simplest link is **ta** + a noun that names what you have just said: teorija, trditev, postopek. **Ta teorija nasprotuje trditvi, da …** refers back with ta teorija and forward with trditvi, da. The choice of noun is already a comment: a trditev is only a claim. Note that **nasprotovati** takes the dative.",
    "**Tovrsten** (“of this kind”) repeats the type, not the thing itself: **Računalniki omogočajo izdelavo natančnih animacij, tovrstne animacije pa se vse več uporabljajo na področju televizije in filma.** It agrees like any adjective: tovrstni promet, tovrstne animacije.",
    "**Omenjen** points to something already named, often with zgoraj (above) or tukaj (here): **Tečaj običajno zajema vse tukaj omenjene težave veliko bolj podrobno …** It belongs to written and professional style; in conversation a plain ta is enough.",
    "**Tako … kot** gives two items equal weight: **Internet združuje tako elemente masovne kot medosebne komunikacije.** (The Internet combines elements of both mass and interpersonal communication.) The two parts stand in the same case.",
    "**In sicer** announces the exact details of what you have just counted or named: **Domislite se lahko le dveh odgovorov, in sicer pravilnega ali napačnega.** (You only think of two answers, namely right or wrong.) The details keep the case of the word they explain, here the genitive, and there is always a comma before in sicer."
   ],
   "ex": [
    [
     "Ta teorija nasprotuje trditvi, da na Luni ni nobenih geoloških aktivnosti.",
     "This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ],
    [
     "Računalniki omogočajo izdelavo natančnih animacij, tovrstne animacije pa se vse več uporabljajo na področju televizije in filma.",
     "Computers make it possible to create detailed animations, and animations of this kind are used more and more in television and film."
    ],
    [
     "Francoska volilna zakonodaja precej strogo določa ta postopek.",
     "French electoral law rather strictly codifies this procedure."
    ],
    [
     "Internet združuje tako elemente masovne kot medosebne komunikacije.",
     "The Internet combines elements of both mass and interpersonal communication."
    ],
    [
     "Istočasno pa je želela nemška mornarica predvsem z U-podmornicami zaustaviti tovrstni promet.",
     "At the same time, the German navy, using mainly U-boats, was trying to stop this kind of traffic."
    ],
    [
     "Pri tej miselnosti je najpomembnejši dejavnik naslednji: obstaja samo en pravilen odgovor. Domislite se lahko le dveh odgovorov, in sicer pravilnega ali napačnega.",
     "The most important factor in this mindset is the following: there is only one correct answer. You only think of two answers, namely right or wrong."
    ]
   ],
   "drills": [
    [
     "Complete (of this kind): Računalniki omogočajo izdelavo natančnih animacij, ___ animacije pa se vse več uporabljajo.",
     [
      "tovrstne"
     ]
    ],
    [
     "Complete (namely): Domislite se lahko le dveh odgovorov, ___ pravilnega ali napačnega.",
     [
      "in sicer"
     ]
    ],
    [
     "Complete with the dative of trditev: Ta teorija nasprotuje ___, da na Luni ni nobenih geoloških aktivnosti.",
     [
      "trditvi"
     ]
    ],
    [
     "Say in Slovenian: The Internet combines elements of both mass and interpersonal communication.",
     [
      "Internet združuje tako elemente masovne kot medosebne komunikacije."
     ]
    ],
    [
     "Say in Slovenian: There is only one correct answer. (Obstaja …)",
     [
      "Obstaja samo en pravilen odgovor.",
      "Obstaja le en pravilen odgovor."
     ]
    ]
   ],
   "mistake": [
    "Ta teorija nasprotuje prejšnjo trditev.",
    "Ta teorija nasprotuje prejšnji trditvi.",
    "Nasprotovati takes the dative: trditvi, not the accusative trditev."
   ]
  },
  "dialogue": {
   "title": "Pogovor o članku",
   "lines": [
    [
     "Profesorica",
     "Kaj mislite o tem članku?",
     "What do you think of this article?"
    ],
    [
     "Študent",
     "Zanimiv je, vendar mi glavna trditev ni povsem jasna.",
     "It’s interesting, but the main claim isn’t entirely clear to me."
    ],
    [
     "Profesorica",
     "Katera trditev?",
     "Which claim?"
    ],
    [
     "Študent",
     "Da internet združuje tako elemente masovne kot medosebne komunikacije.",
     "That the Internet combines elements of both mass and interpersonal communication."
    ],
    [
     "Profesorica",
     "Ta trditev temelji na dveh primerih, in sicer na novicah in na osebnih sporočilih.",
     "That claim is based on two examples, namely news and personal messages."
    ],
    [
     "Študent",
     "Razumem. Ali tej teoriji kdo nasprotuje?",
     "I see. Does anyone oppose this theory?"
    ],
    [
     "Profesorica",
     "Seveda. Tovrstne teorije imajo vedno tudi nasprotnike.",
     "Of course. Theories of this kind always have opponents too."
    ],
    [
     "Študent",
     "Potem moram prebrati še njihov odgovor.",
     "Then I have to read their answer as well."
    ]
   ],
   "qs": [
    {
     "q": "What are the two examples the claim is based on?",
     "a": [
      "news and personal messages",
      "news and messages"
     ]
    },
    {
     "q": "What will the student read next?",
     "a": [
      "the opponents’ answer",
      "the answer of the opponents",
      "their answer"
     ]
    },
    {
     "q": "Does the professor use ti or vi with the student?",
     "a": [
      "vi",
      "formal"
     ]
    }
   ]
  },
  "text": {
   "title": "Računalnik in učitelj",
   "kind": "Article",
   "paras": [
    [
     "Računalniki danes omogočajo učenje na daljavo. Učenci lahko tako podnevi kot ponoči pošljejo vprašanje in hitro dobijo odgovor. Tovrstno učenje je posebej koristno za ljudi, ki živijo daleč od šole.",
     "Today computers make distance learning possible. Students can send a question both by day and by night and quickly get an answer. Learning of this kind is especially useful for people who live far from a school."
    ],
    [
     "Nekateri zato trdijo, da učitelja ne potrebujemo več. Tej trditvi nasprotujeta dva pomembna dejavnika, in sicer pogovor in zaupanje. Omenjena dejavnika sta pri delu z otroki še posebej pomembna.",
     "Some therefore claim that we no longer need teachers. Two important factors contradict this claim, namely conversation and trust. The factors mentioned are especially important in work with children."
    ],
    [
     "To pa ne pomeni, da moramo izbrati samo eno možnost. Dobra šola lahko združuje oboje: natančne podatke z računalnika in izkušnje dobrega učitelja.",
     "This, however, does not mean that we have to choose only one option. A good school can combine both: precise information from a computer and the experience of a good teacher."
    ]
   ],
   "qs": [
    {
     "q": "Which two factors contradict the claim that teachers are no longer needed?",
     "a": [
      "conversation and trust",
      "trust and conversation"
     ]
    },
    {
     "q": "For whom is distance learning especially useful?",
     "a": [
      "people who live far from a school",
      "people far from school"
     ]
    },
    {
     "q": "Does the writer think we must choose between computers and teachers?",
     "a": [
      "no"
     ]
    }
   ]
  }
 }
]);
