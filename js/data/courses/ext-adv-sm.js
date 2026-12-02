import { advBlock } from './_adv.js';

// Samoan B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SM = advBlock('sm', 30, [
 {
  "level": "A2",
  "title": "O se motu: islands, countries and travel",
  "goal": "Describe an island, a country or a place you are travelling to, and say what it has and does not have.",
  "can": [
   "Classify a place with O … o se …: O Iapani o se atunuu motu",
   "Say what a place lacks with e leai ni …",
   "Wish someone a good trip with Ia manuia lau malaga!"
  ],
  "words": [
   [
    "motu",
    "island",
    "n"
   ],
   [
    "atumotu",
    "archipelago, group of islands",
    "n"
   ],
   [
    "atunuu",
    "country",
    "n"
   ],
   [
    "laumua",
    "capital city",
    "n"
   ],
   [
    "malaga",
    "journey, trip; to travel",
    "n"
   ],
   [
    "nofoaga",
    "place",
    "n"
   ],
   [
    "turisi",
    "tourists",
    "n"
   ],
   [
    "faletalimalō",
    "hotel",
    "n"
   ],
   [
    "vasa",
    "ocean",
    "n"
   ],
   [
    "tagata asiasi",
    "visitors",
    "n"
   ],
   [
    "e leai ni",
    "there are no (plural)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Classifying places: O … o se …, e leai ni …",
   "summary": "To say what kind of place something is, put O before the name and o se before the class: O Iapani o se atunuu motu (Japan is an island country).",
   "body": [
    "Samoan has no verb \"to be\" in sentences that say what something is. Instead the name is introduced by **O**, and the class follows with **o se** (a) or **o le** (the): **O Iapani o se atunuu motu** means \"Japan is an island country\", and **O ia o le teine Amerika** means \"She is American\".",
    "Use **o se** when you put a place into a class (an island, a country, a place) and **o le** when there is only one, as in **O Apia o le laumua o Samoa** (Apia is the capital of Samoa) in the reading below. Notice that the adjective or description follows the noun: **atunuu motu**, \"island country\", literally \"country island\".",
    "To say that a place has none of something, use **e leai ni** with a plural noun: **O le Atu Kuki e leai ni taulaga** (The Cook Islands do not have any cities). For \"nobody\", the corpus says **E leai se tasi na i ai i totonu o le fale mautotogi** (No one was inside the apartment), with **se tasi**, \"anyone\".",
    "When you describe how much a place has, **e tele** means \"there are many\": **E tele matāfaga** (There are many beaches). A traveller is sent off with **Ia manuia lau malaga!** (Bon voyage!), where **lau** is \"your\" and **malaga** is \"trip\"."
   ],
   "ex": [
    [
     "I le taimi nei mo Iapani. O Iapani o se atunuu motu, pei foi o Peretania.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "O ia o le teine Amerika.",
     "She is American."
    ],
    [
     "O le Atu Kuki e leai ni taulaga ae e fausiaina e motu ‘ese’ese e 15. O motu autū o Rarotonga ma Aitutaki.",
     "The Cook Islands do not have any cities but are composed of 15 different islands. The main ones are Rarotonga and Aitutaki."
    ],
    [
     "E tele matāfaga, ona o le tulaga o Aukilani i le so’otaga o ’uafu e lua. O matāfaga ’aupito lauiloa e i vaimea e tolu.",
     "There are many beaches, due to Auckland's straddling of two harbours. The most popular ones are in three areas."
    ],
    [
     "E leai se tasi na i ai i totonu o le fale mautotogi.",
     "No one was inside the apartment."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: She is American.",
     [
      "O ia o le teine Amerika."
     ]
    ],
    [
     "Say in Samoan: He is American (he is a boy from America).",
     [
      "O ia o le tama mai Amerika."
     ]
    ],
    [
     "Say in Samoan: Japan is an island country.",
     [
      "O Iapani o se atunuu motu."
     ]
    ],
    [
     "Say in Samoan: No one was inside the apartment.",
     [
      "E leai se tasi na i ai i totonu o le fale mautotogi."
     ]
    ],
    [
     "Say in Samoan: Bon voyage!",
     [
      "Ia manuia lau malaga!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "O le a ou alu i Savai'i",
   "lines": [
    [
     "A",
     "O ai lou igoa?",
     "What is your name?"
    ],
    [
     "B",
     "O Sina lo'u igoa. E te sau mai fea?",
     "My name is Sina. Where do you come from?"
    ],
    [
     "A",
     "Ou te sau mai Savai'i.",
     "I come from Savai'i."
    ],
    [
     "B",
     "O le a ou alu i Savai'i taeao.",
     "I will go to Savai'i tomorrow."
    ],
    [
     "A",
     "O Savai'i o se motu matagofie.",
     "Savai'i is a beautiful island."
    ],
    [
     "B",
     "E sili atu ona tele Savai'i nai lo Upolu.",
     "Savai'i is bigger than Upolu."
    ],
    [
     "A",
     "Ioe. E leai ni taulaga tetele, ae e tele matāfaga.",
     "Yes. There are no big towns, but there are many beaches."
    ],
    [
     "B",
     "Fa'afetai tele lava!",
     "Thank you!"
    ],
    [
     "A",
     "Ia manuia lau malaga!",
     "Bon voyage!"
    ]
   ],
   "qs": [
    {
     "q": "Where is Sina going tomorrow?",
     "a": [
      "To Savai'i",
      "Savai'i"
     ]
    },
    {
     "q": "What does Savai'i have many of?",
     "a": [
      "Beaches",
      "Many beaches"
     ]
    }
   ]
  },
  "text": {
   "title": "O le Atu Kuki",
   "kind": "Article",
   "paras": [
    [
     "O le Atu Kuki o ni motu e iai sootaga sa’oloto ma Ni’u Sila, e i le Polenisia i le ogatotonu o le Vasa Pasefika i Saute. O se atumotu e 15 motu e tūtū solo i totonu o le 2.2 miliona km2 o le vasa.",
     "The Cook Islands are an island country in free association with New Zealand, located in Polynesia, in the middle of the South Pacific Ocean. It is an archipelago with 15 islands spread out over 2.2 million km2 of ocean."
    ],
    [
     "Ona o le tutusa o sone o taimi ma Hawaii, o nisi taimi e manatu ai o se “motu i lalo o Hawaii.”",
     "With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "E ui ina la’ititi, o se fa’amanatu i nisi o tagata asiasi matutua o Hawaii ae le i avea ma setete e leai ni faletalimalō tetele mo turisi ma isi atina’e.",
     "Though smaller, it reminds some elderly visitors of Hawaii before statehood without all the large tourist hotels and other development."
    ]
   ],
   "qs": [
    {
     "q": "How many islands are in the Cook Islands archipelago?",
     "a": [
      "15",
      "Fifteen"
     ]
    },
    {
     "q": "In which ocean are the Cook Islands?",
     "a": [
      "The South Pacific Ocean",
      "The Pacific"
     ]
    },
    {
     "q": "What does the Cook Islands not have, compared with Hawaii today?",
     "a": [
      "Large tourist hotels",
      "Big hotels for tourists"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description (80 to 150 words) of an island or town you would like to visit: what kind of place it is, what it has and does not have, and when you are going.",
   "sub": "A good answer classifies the place with O … o se …, uses e tele and e leai ni, and says when you will travel with o le a.",
   "use": [
    "motu",
    "nofoaga",
    "malaga"
   ],
   "model": [
    "O Savai'i o se motu matagofie. E sili atu ona tele Savai'i nai lo Upolu. E leai ni taulaga tetele, ae e tele matāfaga. O se nofoaga lelei mo se malaga. O le a ou alu i Savai'i taeao.",
    "The model classifies the island, contrasts what it has and lacks, and ends with a future plan."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Muamua, mulimuli ane: telling a story in order",
  "goal": "Narrate a sequence of past events with muamua, ona … lea, mulimuli ane, ina ua mavae and seia oo i.",
  "can": [
   "Order events with muamua (first) and mulimuli ane (later)",
   "Link a next step with ona … lea and ona … ai lea",
   "Frame events with ina ua mavae (after) and seia oo i (until)"
  ],
  "words": [
   [
    "muamua",
    "first, at first",
    "adv"
   ],
   [
    "mulimuli ane",
    "later, subsequently",
    "adv"
   ],
   [
    "ina ua mavae",
    "after (an event)",
    "conj"
   ],
   [
    "seia oo i",
    "until",
    "prep"
   ],
   [
    "tupu",
    "to happen",
    "v"
   ],
   [
    "inu",
    "to drink",
    "v"
   ],
   [
    "lavea",
    "to be hit, to be hurt",
    "v"
   ],
   [
    "manu'a",
    "to be injured",
    "v"
   ],
   [
    "maliu",
    "to die (polite)",
    "v"
   ],
   [
    "ave loli",
    "truck driver",
    "n"
   ],
   [
    "tamaiti",
    "children",
    "n"
   ],
   [
    "aveina",
    "taken, carried",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: muamua, ona … lea, mulimuli ane",
   "summary": "Put muamua or mulimuli ane right after the tense marker to order events: Na muamua fa’ata’otolia i le Falema’i (He was first hospitalised in the hospital).",
   "body": [
    "To say what happened **first**, Samoan can place **muamua** straight after the past marker **na**, before the verb: **Na muamua fa’ata’otolia i le Falema’i o James Paget** (He was initially hospitalised in the James Paget Hospital). The next stage uses **mulimuli ane** in the same slot: **Na mulimuli ane toe see atu i le falemaʻi i Addenbrooke** (He was subsequently relocated to Addenbrooke's Hospital).",
    "For \"then\", the frame **ona … lea** wraps the next event. With a pronoun it reads **ona ou alu lea**: **I le taeao ou te inu kofe, ona ou alu lea i le galuega i le pasi** (In the morning I drink coffee, then I go to work by bus). With a named subject, **ai** joins in and the subject follows **lea** with **o**: **Ona faiaina ai lea o Caboolture ia Maroochydore** (Maroochydore then defeated Caboolture).",
    "**Ina ua mavae** introduces what came before the main event, \"after …\": **Ina ua mavae le fa’alavelave, sa aveina atu Gibson i se falema’i** (After the accident occurred, Gibson was transported to a hospital), in the reading below.",
    "**Seia oo i** marks the end point, \"until\": **Sa ‘auai i le 1945 ma nofo ai seia oo i le 1958** (He joined them in 1945 and stayed until 1958). Both **na** and **sa** mark the past in these stories."
   ],
   "ex": [
    [
     "Na muamua fa’ata’otolia i le Falema’i o James Paget i Great Yarmouth.",
     "He was initially hospitalised in the James Paget Hospital in Great Yarmouth."
    ],
    [
     "Na mulimuli ane toe see atu i le falemaʻi i Addenbrooke i Cambridge.",
     "He was subsequently relocated to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "I le taeao ou te inu kofe, ona ou alu lea i le galuega i le pasi.",
     "In the morning I drink coffee, then I go to work by bus."
    ],
    [
     "Ona faiaina ai lea o Caboolture ia Maroochydore i le Preliminary Final.",
     "Maroochydore then defeated Caboolture in the Preliminary Final."
    ],
    [
     "Sa ‘auai i le 1945 ma nofo ai seia oo i le 1958.",
     "He joined them in 1945 and stayed until 1958."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: He was subsequently relocated to Addenbrooke's Hospital in Cambridge.",
     [
      "Na mulimuli ane toe see atu i le falemaʻi i Addenbrooke i Cambridge."
     ]
    ],
    [
     "Say in Samoan: In the morning I drink coffee, then I go to work by bus.",
     [
      "I le taeao ou te inu kofe, ona ou alu lea i le galuega i le pasi."
     ]
    ],
    [
     "Say in Samoan: Then Whirling Dervishes took to the stage.",
     [
      "Ona tula’i ai lea o Whirling Dervishes e fa’afiafia i le stage."
     ]
    ],
    [
     "Say in Samoan: He joined them in 1945 and stayed until 1958.",
     [
      "Sa ‘auai i le 1945 ma nofo ai seia oo i le 1958."
     ]
    ],
    [
     "Say in Samoan: First, we drank coffee.",
     [
      "Muamua, sa matou inu kofe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "O le ā le mea na tupu ananafi?",
   "lines": [
    [
     "A",
     "O le ā le mea na tupu ananafi?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Sa ou alu i le maketi ananafi ma la'u uō.",
     "I went to the market yesterday with my friend."
    ],
    [
     "A",
     "Ae mulimuli ane?",
     "And later?"
    ],
    [
     "B",
     "Muamua, sa matou inu kofe. Ona matou ō lea i le matāfaga i Lalomanu.",
     "First we drank coffee. Then we went to the beach at Lalomanu."
    ],
    [
     "A",
     "E matagofie le sami i Lalomanu.",
     "The sea at Lalomanu is beautiful."
    ],
    [
     "B",
     "Ioe! Sa matou nonofo ai seia oo i le afiafi.",
     "Yes! We stayed there until the evening."
    ],
    [
     "A",
     "Ae mulimuli ane?",
     "And after that?"
    ],
    [
     "B",
     "Mulimuli ane na matou ō i le fale.",
     "Later we went home."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first yesterday?",
     "a": [
      "To the market",
      "The market"
     ]
    },
    {
     "q": "What did they do before going to the beach?",
     "a": [
      "They drank coffee",
      "Drank coffee"
     ]
    },
    {
     "q": "Until when did they stay at Lalomanu?",
     "a": [
      "Until the evening",
      "The evening"
     ]
    }
   ]
  },
  "text": {
   "title": "Fa'alavelave i Glasgow",
   "kind": "Article",
   "paras": [
    [
     "Ina ua mavae le fa’alavelave, sa aveina atu Gibson i se falema’i ae lei leva ae maliu. O le ave loli, lea e 64 ona tausaga, e lei manu'a i le lavea ai o taavale.",
     "After the accident occurred, Gibson was transported to a hospital but died shortly afterwards. The truck driver, who is aged 64, was not injured in the crash."
    ],
    [
     "Sa aveesea le taavale lava ia mai le vaaiga o le faalavelave pe tusa ma le 1200 GMT i le aso lava lea e tasi.",
     "The vehicle itself was taken away from the scene of the accident at approximately 1200 GMT on the same day."
    ],
    [
     "O se tagata sa galue i se fale-taavale e latalata i le mea na tupu ai le faalavelave na faapea mai: \"Sa i ai tamaiti sa fa’atalitali e sopo’ia le auala ma sa latou feei uma ma fetagisi.\" Sa latou toe taufetuli uma mai le mea na tupu ai le faalavelave",
     "A person working in a garage near where the accident occurred said: \"There were children waiting to cross the road and they were all screaming and crying.\" They all ran back from where the accident had happened."
    ]
   ],
   "qs": [
    {
     "q": "What happened to Gibson after the accident?",
     "a": [
      "He was taken to hospital and died soon after",
      "He died shortly afterwards"
     ]
    },
    {
     "q": "Was the truck driver hurt?",
     "a": [
      "No",
      "No, he was not injured"
     ]
    },
    {
     "q": "Who was waiting to cross the road?",
     "a": [
      "Children",
      "Some children"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a day out you had recently (80 to 150 words). Tell the events in order: what you did first, what came next, and how the day ended.",
   "sub": "A good answer uses muamua, ona … lea and mulimuli ane in order, keeps the past markers sa or na, and ends with where you went at the end of the day.",
   "use": [
    "muamua",
    "mulimuli ane",
    "seia oo i"
   ],
   "model": [
    "Sa ou alu i le maketi ananafi ma la'u uō. Muamua, sa matou inu kofe. Ona matou ō lea i le matāfaga i Lalomanu. E matagofie le sami i Lalomanu. Sa matou nonofo ai seia oo i le afiafi. Mulimuli ane na matou ō i le fale.",
    "The model orders five events with muamua, ona … lea, seia oo i and mulimuli ane."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Na fai mai …: reporting what people said",
  "goal": "Report what someone said, to whom, and quote their words with fai mai, fa’apea mai, fai atu and o lana tala lea.",
  "can": [
   "Report speech with na fai mai and faimai",
   "Say who was spoken to with sa fai atu … ia …",
   "Add o lana tala lea after quoted words"
  ],
  "words": [
   [
    "fa’apea mai",
    "to say (as follows)",
    "v"
   ],
   [
    "faimai",
    "said (spoken report)",
    "v"
   ],
   [
    "fai atu",
    "to say to someone",
    "v"
   ],
   [
    "ta'ua",
    "to mention, to call",
    "v"
   ],
   [
    "tala",
    "story, what someone says",
    "n"
   ],
   [
    "fa’amasino",
    "judge",
    "n"
   ],
   [
    "kovana",
    "governor",
    "n"
   ],
   [
    "lipotia",
    "to report",
    "v"
   ],
   [
    "masalomia",
    "to suspect",
    "v"
   ],
   [
    "malōlō",
    "to rest",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting speech: fai mai, fa’apea mai, fai atu",
   "summary": "Put the speaker after na fai mai and then the report: Na fai mai leoleo e foliga mai sa i ai iina le tino mo se aso (Police said that the body appeared to have been there for about a day).",
   "body": [
    "The everyday reporting verb is **fai mai** (also written **faimai**). The speaker follows the verb and the report follows the speaker, with no word for \"that\": **Na fai mai leoleo e foliga mai sa i ai iina le tino mo se aso** (Police said that the body appeared to have been there for about a day). **Faimai le ofisa o le kovana …** works the same way.",
    "**Fa’apea mai** introduces words quoted exactly, often after a colon or inside quotation marks: **Sa fa’apea mai le kapeteni o le tinei mu o Scott Kouns, \"O se aso vevela i le Santa Clara …\"** (Fire captain Scott Kouns said, \"It was a hot day in the Santa Clara …\").",
    "The particle after **fai** shows direction. **Mai** points towards us, the listeners of the report; **atu** points away to someone else, and the person told is introduced with **ia**: **Sa fai atu le fa’amasino ia Blake \"e mautinoa lava e tupu\"** (The judge told Blake it was \"almost inevitable\").",
    "You can also tag the quoted words at the end with **o lana tala lea**, \"so he said\": **Sa ia fausia se logo faitoto’a WiFi, o lana tala lea** (He built a WiFi door bell, he said). **Ta'ua** means \"to call, to refer to\": **Na ia taʻua tala fe’avea’i o \"talanoaga fa’apolokiki ma le fa’avalevalea\"**."
   ],
   "ex": [
    [
     "Na fai mai leoleo e foliga mai sa i ai iina le tino mo se aso.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Faimai le ofisa o le kovana o le to’asefulu-iva o tagata manunu’a o leoleo.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Sa fa’apea mai le kapeteni o le tinei mu o Scott Kouns, \"O se aso vevela i le Santa Clara ua oo ai i le 90.",
     "Fire captain Scott Kouns said, \"It was a hot day in the Santa Clara with temperatures in the 90s."
    ],
    [
     "Sa fai atu le fa’amasino ia Blake \"e mautinoa lava e tupu\" o le a auina atu o ia i le falepuipui.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Sa ia fausia se logo faitoto’a WiFi, o lana tala lea.",
     "He built a WiFi door bell, he said."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: He built a WiFi door bell, he said.",
     [
      "Sa ia fausia se logo faitoto’a WiFi, o lana tala lea."
     ]
    ],
    [
     "Say in Samoan: Police said that the body appeared to have been there for about a day.",
     [
      "Na fai mai leoleo e foliga mai sa i ai iina le tino mo se aso."
     ]
    ],
    [
     "Say in Samoan: The governor's office said nineteen of the injured were police officers.",
     [
      "Faimai le ofisa o le kovana o le to’asefulu-iva o tagata manunu’a o leoleo."
     ]
    ],
    [
     "Say in Samoan: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Faimai leoleo latou te masalomia ma tuua’ia fitafita Daesh (ISIL) i le osofa’iga."
     ]
    ],
    [
     "Say in Samoan: The Northern Marianas emergency management office said that there were no damages reported in the nation.",
     [
      "Na fa’a’alia e le ofisa o le Pulega o Fa’alavelave Fa’afuasei a Mariana i Matū e leai ni mea na lipotia o fa’aleagaina i le mālō."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na fai mai le foma'i",
   "lines": [
    [
     "A",
     "'O ā mai 'oe?",
     "How are you?"
    ],
    [
     "B",
     "Ua ou ma'i ma ua tīga lo'u ulu.",
     "I'm ill and my head hurts."
    ],
    [
     "A",
     "Sa e alu i le foma'i?",
     "Did you go to the doctor?"
    ],
    [
     "B",
     "Ioe. Na fai mai le foma'i e tatau ona ou malōlō.",
     "Yes. The doctor said I have to rest."
    ],
    [
     "A",
     "Na fa’apea mai foi le foma'i: \"Alu i le fale ma moe.\"",
     "The doctor also said: \"Go home and sleep.\""
    ],
    [
     "B",
     "Ioe! Sa fai atu le foma'i ia te a'u, \"Fufulu ou lima.\"",
     "Yes! The doctor said to me, \"Wash your hands.\""
    ],
    [
     "A",
     "E mafai ona ou fesoasoani ia 'oe?",
     "Can I help you?"
    ],
    [
     "B",
     "Fa'afetai tele lava!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with B?",
     "a": [
      "B is ill and has a headache",
      "Ill with a headache"
     ]
    },
    {
     "q": "What did the doctor say B has to do?",
     "a": [
      "Rest",
      "B has to rest"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ua uma ona …: experiences and results",
  "goal": "Say what has already happened, what has not happened yet, and what happened recently, with ua uma ona, e le'i and talu ai nei.",
  "can": [
   "Say something is already done with ua uma ona …",
   "Say something has not happened with e le'i / e le i",
   "Place a recent event with talu ai nei"
  ],
  "words": [
   [
    "ua uma ona",
    "already (has been done)",
    "phrase"
   ],
   [
    "le'i",
    "not yet, did not",
    "particle"
   ],
   [
    "talu ai nei",
    "recently",
    "adv"
   ],
   [
    "susunuina",
    "burnt, set alight",
    "v"
   ],
   [
    "faiaina",
    "to lose, to be beaten",
    "v"
   ],
   [
    "va'aia",
    "to see",
    "v"
   ],
   [
    "fa’amaonia",
    "to confirm",
    "v"
   ],
   [
    "maliliu",
    "to die (plural)",
    "v"
   ],
   [
    "vevesi",
    "riot, commotion",
    "n"
   ],
   [
    "falepuipui",
    "prison",
    "n"
   ],
   [
    "fa'atau",
    "to buy",
    "v"
   ]
  ],
  "grammar": {
   "title": "Results and experiences: ua uma ona, e le'i, talu ai nei",
   "summary": "Ua uma ona + verb says something has already been done: O le falepuipui … ua uma ona susunuina (The prison has been set alight).",
   "body": [
    "The marker **ua** shows a completed action or a new state. With **uma ona** (\"finished that\") before the verb it means \"has already been done\": **O le falepuipui o Iraq o Abu Ghraib ua uma ona susunuina i le aluga o se vevesi** (Iraq's Abu Ghraib prison has been set alight during a riot).",
    "The opposite, \"has not / did not (yet)\", uses **le'i**, written **le i** or **lei** in many texts: **E le i lavea Zayat i le fa’alavelave** (Zayat was unhurt in the accident). Like other negatives, it comes before the verb.",
    "The two often meet in one sentence: **Afai ua uma ona fai lau pepa malaga … ae le i fa’asalalauina le tolopoina** (If you booked your flights … before the postponement was announced). Here **ae le i** means \"before … had\".",
    "To place a result in the recent past, add **talu ai nei**, \"recently\": **Talu ai nei sa faiaina ai ia Raonic i le tatalaga o Brisbane** (He recently lost against Raonic in the Brisbane Open). For results confirmed so far, see **ua maliliu** in **le to'aono sa fa’amaonia ua maliliu** (at least six have been confirmed dead)."
   ],
   "ex": [
    [
     "O le falepuipui o Iraq o Abu Ghraib ua uma ona susunuina i le aluga o se vevesi.",
     "Iraq's Abu Ghraib prison has been set alight during a riot."
    ],
    [
     "E le i lavea Zayat i le fa’alavelave.",
     "Zayat was unhurt in the accident."
    ],
    [
     "Afai ua uma ona fai lau pepa malaga ma lou faletalimalō mo le 2020 ae le i fa’asalalauina le tolopoina, o lona uiga ua e iai i se tulaga fa’aletonu.",
     "If you booked your flights and accommodation for 2020 before the postponement was announced, you may have a tricky situation."
    ],
    [
     "Talu ai nei sa faiaina ai ia Raonic i le tatalaga o Brisbane.",
     "He recently lost against Raonic in the Brisbane Open."
    ],
    [
     "E to'atele tagata na ave fa’amalosi sa lavea’ina, ma le to'aono sa fa’amaonia ua maliliu.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: Zayat was unhurt in the accident.",
     [
      "E le i lavea Zayat i le fa’alavelave."
     ]
    ],
    [
     "Say in Samoan: Iraq's Abu Ghraib prison has been set alight during a riot.",
     [
      "O le falepuipui o Iraq o Abu Ghraib ua uma ona susunuina i le aluga o se vevesi."
     ]
    ],
    [
     "Say in Samoan: He recently lost against Raonic in the Brisbane Open.",
     [
      "Talu ai nei sa faiaina ai ia Raonic i le tatalaga o Brisbane."
     ]
    ],
    [
     "Say in Samoan: The truck driver, who is aged 64, was not injured in the crash.",
     [
      "O le ave loli, lea e 64 ona tausaga, e lei manu'a i le lavea ai o taavale."
     ]
    ],
    [
     "Say in Samoan: I haven't eaten yet.",
     [
      "Ou te le'i 'ai."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ua uma ona e 'ai?",
   "lines": [
    [
     "A",
     "Ua uma ona e 'ai?",
     "Have you already eaten?"
    ],
    [
     "B",
     "Leai, ou te le'i 'ai. ʻOu te fia ʻai.",
     "No, I haven't eaten. I want to eat."
    ],
    [
     "A",
     "Ua uma ona ou fa'atau mea'ai.",
     "I've already bought food."
    ],
    [
     "B",
     "Fa'afetai tele lava!",
     "Thank you!"
    ],
    [
     "A",
     "Ua e va'aia le sami i Lalomanu?",
     "Have you seen the sea at Lalomanu?"
    ],
    [
     "B",
     "Leai, ou te le'i alu i Lalomanu.",
     "No, I haven't been to Lalomanu."
    ],
    [
     "A",
     "E matagofie le sami i Lalomanu.",
     "The sea at Lalomanu is beautiful."
    ],
    [
     "B",
     "Ou te fia alu i Lalomanu!",
     "I want to go to Lalomanu!"
    ]
   ],
   "qs": [
    {
     "q": "Has B eaten?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "What has A already bought?",
     "a": [
      "Food",
      "Some food"
     ]
    },
    {
     "q": "Where has B never been?",
     "a": [
      "Lalomanu",
      "To Lalomanu"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "E masani ona …: habits, frequency and change",
  "goal": "Say what usually happens, what happens sometimes or rarely, and what has changed, with e masani ona, o nisi taimi, e le o taimi uma, ua seāseā ona and ua avea nei ma.",
  "can": [
   "Describe habits with e masani ona …",
   "Grade frequency with o nisi taimi, e le o taimi uma and ua seāseā ona",
   "Describe a change with ua avea nei ma …"
  ],
  "words": [
   [
    "masani",
    "usual; to be used to",
    "adj"
   ],
   [
    "o nisi taimi",
    "sometimes",
    "adv"
   ],
   [
    "e le o taimi uma",
    "not always",
    "phrase"
   ],
   [
    "seāseā",
    "rare, rarely",
    "adv"
   ],
   [
    "avea",
    "to become",
    "v"
   ],
   [
    "kuka",
    "to cook",
    "v"
   ],
   [
    "umu",
    "earth oven",
    "n"
   ],
   [
    "mate",
    "to die (of animals, fish)",
    "v"
   ],
   [
    "tafaoga",
    "outing, hanging out",
    "n"
   ],
   [
    "afiafi",
    "evening",
    "n"
   ],
   [
    "volipolo",
    "volleyball",
    "n"
   ],
   [
    "ta'alo",
    "to play",
    "v"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency: e masani ona, o nisi taimi, ua seāseā ona",
   "summary": "E masani ona + verb says what usually happens: O i'a e masani ona mate … (Fish often die …).",
   "body": [
    "For a habit or something that usually happens, use **e masani ona** before the verb: **O i'a e masani ona mate ona o le maualuga o mea ‘o’ona i totonu o le sami** (Fish often die because of the high concentrations of the toxin in the waters). The same frame describes how things are usually done: **O le umu (hangi) e masani ona kuka ai se mea’ai …** (The hangi is often used to cook …).",
    "**O nisi taimi** (literally \"some times\") means \"sometimes\": **… o nisi taimi e manatu ai o se “motu i lalo o Hawaii.”** (… the islands are sometimes thought of as \"Hawaii down under\"). Its negative partner is **e le o taimi uma**, \"not always\": **o pa laiti i le taulaga iinei e le o taimi uma e lelei ai mo tafaoga** (small-town bars here are not always good places to hang out).",
    "**Ua seāseā ona** means \"has become rare, rarely\": **O aso nei o faigamalaga i luga o le ea ua seāseā ona su’eina sa’o se avanoa i le ofisa malaga …** (Nowadays air travel is only rarely booked directly through the airline …). The marker **ua** here shows a new state, a change from the past.",
    "To describe a change of role, use **ua avea nei ma**, \"has now become\": **Ua avea nei ma nofoaga tutotonu mo pisinisi ‘ese’ese** (It now functions as the central plaza), followed in the same sentence by a habit, **e tele lava mea e masani ona tutupu ai** (always has a lot of things going on)."
   ],
   "ex": [
    [
     "O i'a e masani ona mate ona o le maualuga o mea ‘o’ona i totonu o le sami.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "O le umu (hangi) e masani ona kuka ai se mea’ai e fa’avelaina i se sitaili manaia.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Fa’aeteete: o pa laiti i le taulaga iinei e le o taimi uma e lelei ai mo tafaoga a tagata asiasi mai i isi nofoaga.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "O aso nei o faigamalaga i luga o le ea ua seāseā ona su’eina sa’o se avanoa i le ofisa malaga e aunoa ma le su’eina muamua ma fa’atusatusa tau.",
     "Nowadays air travel is only rarely booked directly through the airline without first searching and comparing prices."
    ],
    [
     "Ua avea nei ma nofoaga tutotonu mo pisinisi ‘ese’ese, ma e tele lava mea e masani ona tutupu ai, i le ao ma le po.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "O i'a e masani ona mate ona o le maualuga o mea ‘o’ona i totonu o le sami."
     ]
    ],
    [
     "Say in Samoan: In the evening I play volleyball with my friends.",
     [
      "I le afiafi ou te ta'alo volipolo ma a'u uō."
     ]
    ],
    [
     "Say in Samoan: The hangi is often used to cook a traditional roast style dinner.",
     [
      "O le umu (hangi) e masani ona kuka ai se mea’ai e fa’avelaina i se sitaili manaia."
     ]
    ],
    [
     "Say in Samoan: Music is often recorded using sophisticated computers to process and mix sounds together.",
     [
      "O musika e masani ona pu’eina i komepiuta fa’apitoa e suia ma tuufa’atasia ai leo."
     ]
    ],
    [
     "Say in Samoan: I rarely play rugby now.",
     [
      "Ua seāseā ona ou ta'alo lakapi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "O le ā e te masani ona fai?",
   "lines": [
    [
     "A",
     "E te masani ona inu kofe i le taeao?",
     "Do you usually drink coffee in the morning?"
    ],
    [
     "B",
     "Ioe! I le taeao ou te inu kofe, ona ou alu lea i le galuega i le pasi.",
     "Yes! In the morning I drink coffee, then I go to work by bus."
    ],
    [
     "A",
     "Ae i le afiafi?",
     "And in the evening?"
    ],
    [
     "B",
     "I le afiafi ou te ta'alo volipolo ma a'u uō.",
     "In the evening I play volleyball with my friends."
    ],
    [
     "A",
     "Ou te fiafia e ta'alo lakapi ma a'u uō.",
     "I like playing rugby with my friends."
    ],
    [
     "B",
     "O nisi taimi ou te ta'alo lakapi, ae e le o taimi uma.",
     "Sometimes I play rugby, but not always."
    ],
    [
     "A",
     "Ua seāseā ona ou ta'alo lakapi.",
     "I rarely play rugby now."
    ]
   ],
   "qs": [
    {
     "q": "What does B do in the evening?",
     "a": [
      "Plays volleyball with friends",
      "Volleyball"
     ]
    },
    {
     "q": "How often does B play rugby?",
     "a": [
      "Sometimes",
      "Sometimes, not always"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ona o, o le mea lea: cause and effect",
  "goal": "Link causes and results across sentences with ona o, talu ai, e mafua mai i, o le mea lea and ina ua.",
  "can": [
   "Give a cause with ona o … and talu ai …",
   "Name a source with e mafua mai i …",
   "State a consequence with o le mea lea"
  ],
  "words": [
   [
    "ona o",
    "because of",
    "conj"
   ],
   [
    "o le mea lea",
    "therefore, so",
    "conj"
   ],
   [
    "talu ai",
    "since, because",
    "conj"
   ],
   [
    "mafua mai",
    "to be caused by, to come from",
    "v"
   ],
   [
    "mafua'aga",
    "reason, cause",
    "n"
   ],
   [
    "opeopea",
    "to float",
    "v"
   ],
   [
    "faigofie",
    "easy",
    "adj"
   ],
   [
    "penitala",
    "pencil",
    "n"
   ],
   [
    "uafu",
    "harbour",
    "n"
   ],
   [
    "vaa",
    "ship, boat",
    "n"
   ],
   [
    "magoto",
    "to sink",
    "v"
   ],
   [
    "fa’ama’i pipisi",
    "infectious disease",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Ona o introduces a cause after the main clause: O le nila uʻamea e opeopea i luga o le vai ona o le feteʻenaʻi o le laualuga (The steel needle floats on the water because of surface tension).",
   "body": [
    "**Ona o** + noun phrase gives the cause of what the main clause states: **O le nila uʻamea e opeopea i luga o le vai ona o le feteʻenaʻi o le laualuga** (The steel needle floats on top of the water because of surface tension). It can also open the sentence, as in the A2 reading: **Ona o le tutusa o sone o taimi ma Hawaii, …**.",
    "**Talu ai** + a clause gives a reason, \"since\": **O fa’aleoga e matua’i faigofie i Italia talu ai o le tele o upu e fa’aleo sa’o lava i lona tusiga** (Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written). The same words also mean \"ago\" after a time: **i vaitau e tolu talu ai** (three seasons ago).",
    "**O le mea lea** points forward to a consequence, \"therefore, so\". It may open a sentence that follows from the previous one, **O le mea lea, o le penitala sa o se uō lelei i tagata ina ua alia’e mai** (Thus, the pencil was a good friend to many people when it came out), or join two clauses: **Sa leai ni togavao tetele i le laueleele o Kanana, o le mea lea sa matuā taugata tele ai fafie** (There were no large forests in the land of Canaan, so wood was very expensive).",
    "To say where something comes from, use **e mafua mai i**: **O se fa’ama’i pipisi (infectious) e mafua mai i mea ninii pei o se vairasi …** (An infectious disease is one that is caused by a pathogen, such as a virus …). In narratives, **ina ua** (when, once) links an event to the situation that triggered it, as in the reading about Apia below."
   ],
   "ex": [
    [
     "O le nila uʻamea e opeopea i luga o le vai ona o le feteʻenaʻi o le laualuga.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "O fa’aleoga e matua’i faigofie i Italia talu ai o le tele o upu e fa’aleo sa’o lava i lona tusiga.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written."
    ],
    [
     "O le mea lea, o le penitala sa o se uō lelei i tagata ina ua alia’e mai.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Sa leai ni togavao tetele i le laueleele o Kanana, o le mea lea sa matuā taugata tele ai fafie.",
     "There were no large forests in the land of Canaan, so wood was very expensive."
    ],
    [
     "O se fa’ama’i pipisi (infectious) e mafua mai i mea ninii pei o se vairasi, siama, lega (fungus) po o isi mea ola ninii (parasite).",
     "An infectious disease is one that is caused by a pathogen, such as a virus, bacterium, fungus or other parasites."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: The steel needle floats on top of the water because of surface tension.",
     [
      "O le nila uʻamea e opeopea i luga o le vai ona o le feteʻenaʻi o le laualuga."
     ]
    ],
    [
     "Say in Samoan: Thus, the pencil was a good friend to many people when it came out.",
     [
      "O le mea lea, o le penitala sa o se uō lelei i tagata ina ua alia’e mai."
     ]
    ],
    [
     "Say in Samoan: Lake Onega is also connected to Volga, so coming from the Caspian Sea through Russia is still possible.",
     [
      "O le Vaituloto o Onega e fesoota’i foi i Volga, o le mea lea, o le sau mai le Caspian Sea e ui atu i Lusia o la e mafai lava."
     ]
    ],
    [
     "Say in Samoan: Because of their success with submarines, after the war Germans aren't trusted to have many of them.",
     [
      "Ona o lo latou tomai i le fa’atonutonuina o vaa moulu, ina ua uma le taua sa lē talitonuina ai tagata Siamani e faia ni vaa se tele."
     ]
    ],
    [
     "Say in Samoan: Why are you sad?",
     [
      "Aisea e te fa'anoanoa ai?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aisea?",
   "lines": [
    [
     "A",
     "Aisea e te fa'anoanoa ai?",
     "Why are you sad?"
    ],
    [
     "B",
     "Ua ou ma'i ma ua tīga lo'u ulu.",
     "I'm ill and my head hurts."
    ],
    [
     "A",
     "O le mea lea, alu i le foma'i.",
     "So go to the doctor."
    ],
    [
     "B",
     "E le mafai ona ou alu ona o le timu.",
     "I can't go because of the rain."
    ],
    [
     "A",
     "E mafai ona ou fesoasoani ia 'oe?",
     "Can I help you?"
    ],
    [
     "B",
     "Ioe! Fa'afetai tele lava!",
     "Yes! Thank you!"
    ],
    [
     "A",
     "Tatou o loa.",
     "We're leaving now."
    ]
   ],
   "qs": [
    {
     "q": "Why is B sad?",
     "a": [
      "B is ill and has a headache",
      "Because B is ill"
     ]
    },
    {
     "q": "Why can't B go to the doctor alone?",
     "a": [
      "Because of the rain",
      "The rain"
     ]
    }
   ]
  },
  "text": {
   "title": "Apia",
   "kind": "Article",
   "paras": [
    [
     "O Apia o le laumua o Samoa. O le taulaga e i le motu o Upolu ma o lona faitau aofa’i e i lalo ifo o le 40,000. O Apia na fa’avaeina i le 1850 ma sa avea aloa’ia ai ma taulaga o Samoa talu mai le 1959.",
     "Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000. Apia was founded in the 1850s and has been the official capital of Samoa since 1959."
    ],
    [
     "O le uafu sa avea ma nofoaga ta’uta’ua o taua i le 1889 ina ua fa’atautee vaa e fitu a Siamani, o le US, ma Peretania e tuua le uafu. O vaa uma na magoto, se’i vagana ai le vaa tau e tasi a Peretania. E latalata i le 200 ola o tagata Amerika ma Siamani na ma’imau ai.",
     "The harbor was the site of an infamous naval standoff in 1889 when seven ships from Germany, the US, and Britain refused to leave the harbor. All the ships were sunk, except for one British cruiser. Nearly 200 American and German lives were lost."
    ],
    [
     "I le vaitaimi o le fevesia’iga mo le tuto’atasi sa fuafuaina e le Mau, o se fa’apotopotoga filemū sa faia i le taulaga na fasiotia ai le matai ali’i taūa o Tupua Tamasese Lealofi III.",
     "During the struggle for independence organised by the Mau movement, a peaceful gathering in the town resulted in the killing of the paramount chief Tupua Tamasese Lealofi III."
    ]
   ],
   "qs": [
    {
     "q": "On which island is Apia?",
     "a": [
      "Upolu",
      "On Upolu"
     ]
    },
    {
     "q": "Why did the harbour become infamous in 1889?",
     "a": [
      "Seven foreign ships refused to leave the harbour",
      "Because of a naval standoff"
     ]
    },
    {
     "q": "How many ships were not sunk?",
     "a": [
      "One",
      "One British cruiser"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Fuafuaga, taumafaiga: nouns made from verbs",
  "goal": "Recognise and use nouns formed from verbs with -ga, such as fuafuaga (plan), taumafaiga (attempt) and fa’aleoga (pronunciation).",
  "can": [
   "Turn a verb into a noun with -ga: taumafai → taumafaiga",
   "Use -ga nouns with possessives: lana taumafaiga, lau fuafuaga",
   "Pair verb and noun in one sentence: filifili … fuafuaga"
  ],
  "words": [
   [
    "fuafuaga",
    "plan",
    "n"
   ],
   [
    "fuafua",
    "to plan",
    "v"
   ],
   [
    "su’esu’e",
    "to investigate, to study",
    "v"
   ],
   [
    "su’esu’ega",
    "research, study",
    "n"
   ],
   [
    "fa’aleo",
    "to pronounce",
    "v"
   ],
   [
    "fa’aleoga",
    "pronunciation",
    "n"
   ],
   [
    "taumafai",
    "to try, to attempt",
    "v"
   ],
   [
    "taumafaiga",
    "attempt, effort",
    "n"
   ],
   [
    "filifili",
    "to choose",
    "v"
   ],
   [
    "filifiliga",
    "choice, option",
    "n"
   ],
   [
    "kalama",
    "grammar",
    "n"
   ],
   [
    "faigata",
    "difficult",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Nominalisation with -ga",
   "summary": "Adding -ga to a verb names the action or its result: taumafai (to try) gives taumafaiga (attempt), as in lana taumafaiga lona lua (its second attempt).",
   "body": [
    "Many Samoan nouns are verbs with **-ga** added. The corpus shows the pair in one sentence: **E tusa o le sefulu minute ae le i taumafai e tulau‘ele’ele mai lana taumafaiga lona lua na mou ‘ese** (About ten minutes before it was due to land from its second approach it disappeared). **Taumafai** is \"to try\"; **taumafaiga** is \"an attempt\".",
    "The same pattern gives **fa’aleo** (to pronounce) and **fa’aleoga** (pronunciation): **O fa’aleoga e matua’i faigofie i Italia talu ai o le tele o upu e fa’aleo sa’o lava i lona tusiga**. The noun is the subject (**O fa’aleoga**), the verb sits in the clause after **e**.",
    "A **-ga** noun behaves like any noun: it takes **le**, **se** or a possessive. **O nei ulugali’i e mafai ona filifili e fai se fuafuaga mo le vaetamaina o le la pepe** (These couples may choose to make an adoption plan for their baby) has the verb **filifili** and the noun **fuafuaga** (plan, from **fuafua**). Compare **O se filifiliga ua fa’atuputupuina le lauiloa …** (An increasingly popular option …), where **filifiliga** is \"choice, option\".",
    "Possessives with these nouns use the **a**-forms, as in **lana taumafaiga** (its attempt) and **lau malaga** (your trip). With **su’esu’e** (to investigate) and **su’esu’ega** (research), compare **ua fa’atagaina ai i tatou e vaai ma su’esu’e …** (allows us to see and investigate) with **Sa fa’avaeina se fesili e fai ai suesuega** (An inquiry was established to investigate)."
   ],
   "ex": [
    [
     "E tusa o le sefulu minute ae le i taumafai e tulau‘ele’ele mai lana taumafaiga lona lua na mou ‘ese.",
     "About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "O nei ulugali’i e mafai ona filifili e fai se fuafuaga mo le vaetamaina o le la pepe.",
     "These couples may choose to make an adoption plan for their baby."
    ],
    [
     "O se filifiliga ua fa’atuputupuina le lauiloa mo ē fuafuaina malaga i va o tausaga o le malaga ma a’oa’o.",
     "An increasingly more popular option for those planning a gap-year is to travel and learn."
    ],
    [
     "Sa fa’avaeina se fesili e fai ai suesuega.",
     "An inquiry was established to investigate."
    ],
    [
     "O le alia’e mai o tekonolosi fou ua fa’atagaina ai i tatou e vaai ma su’esu’e fausaga o fai’ai ma gaioiga tatou te le i vaaia muamua.",
     "The rise of new technologies allows us to see and investigate brain structures and processes never seen before."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: An inquiry was established to investigate.",
     [
      "Sa fa’avaeina se fesili e fai ai suesuega."
     ]
    ],
    [
     "Say in Samoan: These couples may choose to make an adoption plan for their baby.",
     [
      "O nei ulugali’i e mafai ona filifili e fai se fuafuaga mo le vaetamaina o le la pepe."
     ]
    ],
    [
     "Say in Samoan: Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written.",
     [
      "O fa’aleoga e matua’i faigofie i Italia talu ai o le tele o upu e fa’aleo sa’o lava i lona tusiga."
     ]
    ],
    [
     "Say in Samoan: Persian has a relatively easy and mostly regular grammar.",
     [
      "O le gagana Peresia e fai sina faigofie tele ma e tele lava i le kalama (gramma) masani."
     ]
    ],
    [
     "Say in Samoan: The pronunciation is easy, but the grammar is difficult.",
     [
      "E faigofie le fa’aleoga, ae e faigata le kalama."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "O le ā lau fuafuaga?",
   "lines": [
    [
     "A",
     "O le ā lau fuafuaga mo le aso malōlō?",
     "What is your plan for the holiday?"
    ],
    [
     "B",
     "O la'u fuafuaga o le malaga i Savai'i.",
     "My plan is a trip to Savai'i."
    ],
    [
     "A",
     "Ia manuia lau malaga!",
     "Bon voyage!"
    ],
    [
     "B",
     "O lo'o ou a'oa'oina le gagana Sāmoa i le a'oga.",
     "I'm learning Samoan at school."
    ],
    [
     "A",
     "E faigofie le fa’aleoga?",
     "Is the pronunciation easy?"
    ],
    [
     "B",
     "Ioe, e faigofie le fa’aleoga, ae e faigata le kalama.",
     "Yes, the pronunciation is easy, but the grammar is difficult."
    ],
    [
     "A",
     "E mafai ona ou fesoasoani ia 'oe?",
     "Can I help you?"
    ],
    [
     "B",
     "Fa'afetai tele lava!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What is B's plan for the holiday?",
     "a": [
      "A trip to Savai'i",
      "To travel to Savai'i"
     ]
    },
    {
     "q": "What does B find difficult in Samoan?",
     "a": [
      "The grammar",
      "Grammar"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words about your plan for learning Samoan: what your plan is, what you find easy and difficult, and what your next effort will be.",
   "sub": "A good answer uses at least three -ga nouns (fuafuaga, fa’aleoga, taumafaiga) as subjects or with possessives, and contrasts easy and difficult with ae.",
   "use": [
    "fuafuaga",
    "fa’aleoga",
    "taumafaiga"
   ],
   "model": [
    "O la'u fuafuaga o le malaga i Savai'i. O lo'o ou a'oa'oina le gagana Sāmoa i le a'oga. E faigofie le fa’aleoga, ae e faigata le kalama. O la'u taumafaiga o le a'oa'oina o upu fou. Ou te fia alu i Savai'i.",
    "The model uses fuafuaga, fa’aleoga and taumafaiga as nouns with possessives and contrasts easy and difficult."
   ]
  }
 }
]);
