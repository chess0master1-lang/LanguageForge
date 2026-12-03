import { advBlock } from './_adv.js';

// Oromo B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_OM_2 = advBlock('om', 32, [
 {
  "level": "A2",
  "title": "Register: ati and kee against isin and keessan",
  "goal": "Recognise the two sets of words used to address a reader, ati and kee against isin and keessan, and give advice with qabda.",
  "can": [
   "Say Haala hundumaa keessatti, kallatiidhan bilbilaan bakka qabaachu qabda",
   "Say paasporti kee hin dagaatin",
   "Spot isin and keessan in advice to a reader"
  ],
  "words": [
   [
    "ati",
    "you (one set of address)",
    "pron"
   ],
   [
    "isin",
    "you (the other set of address)",
    "pron"
   ],
   [
    "kee",
    "your",
    "pron"
   ],
   [
    "keessan",
    "your (the other set)",
    "pron"
   ],
   [
    "qabda",
    "you must",
    "v"
   ],
   [
    "dandeessu",
    "you can (the other set)",
    "v"
   ],
   [
    "hin dagaatin",
    "do not forget",
    "phrase"
   ],
   [
    "paasporti",
    "passport",
    "n"
   ],
   [
    "nageenya",
    "safety",
    "n"
   ],
   [
    "bilbilaan",
    "by phone",
    "adv"
   ],
   [
    "buufata qilleensaa",
    "airport",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Two ways to address a reader",
   "summary": "Advice to a reader can use the kee set, as in paasporti kee … hin dagaatin (do not forget your passport), or the isin set, as in isin naannoo biyyaa keessaniti (in your home region).",
   "body": [
    "The course sentences address the reader in two ways. One set uses **ati**, **kee** and verbs ending in **-da** or **-a**: **Isa midhame daawwachuuf, dursaa taatee bakkichaa qorachuu qabda nageenyakee mirkaaneeffachuuf.** (To check the victim, you must first survey the scene to ensure your safety.) Here **qabda** means you must and **-kee** means your.",
    "The same set appears in a warning with **hin dagaatin** (do not forget): **Darbiinsi Aangikoor gara mana mootummatti seenuuf nii barbaachisaa kanaaf paasporti kee Toonlii Saap waliin fidee dhufuu hin dagaatin.** (The Angkor Pass is needed to enter the temple so do not forget to bring your passport along when heading to Tonle Sap.) And **Haala hundumaa keessatti, kallatiidhan bilbilaan bakka qabaachu qabda buufata qilleensaa irraa.** (In all cases, you must book by phone directly with the airline.)",
    "The other set uses **isin**, **keessan** and verbs ending in **-u**: **Bunni akka aduunyaati oomisha adeemu dha, fi isin naannoo biyyaa keessaniti gosoota adda addaa argachuu dandeessu.** (Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.) Compare **ati** in **Fakkeenyaaf, Yoo ati nama fodaa konkoataa cabsaa jiruu argiite, akka inni konkolataa keessumaa hatuuf yaalaa jiruu tilmaamuu dandeessa.** (For example, if you were to see someone breaking a car window, you would probably assume he was trying to steal a stranger's car.)",
    "Learner note: the sentences show that two sets exist, and both are glossed as you. Which set is more respectful, and when a speaker should choose it for one person, is awaiting native-speaker review. Do not mix the two sets inside one sentence."
   ],
   "ex": [
    [
     "Haala hundumaa keessatti, kallatiidhan bilbilaan bakka qabaachu qabda buufata qilleensaa irraa.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Isa midhame daawwachuuf, dursaa taatee bakkichaa qorachuu qabda nageenyakee mirkaaneeffachuuf.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Darbiinsi Aangikoor gara mana mootummatti seenuuf nii barbaachisaa kanaaf paasporti kee Toonlii Saap waliin fidee dhufuu hin dagaatin.",
     "The Angkor Pass is needed to enter the temple so do not forget to bring your passport along when heading to Tonle Sap."
    ],
    [
     "Bunni akka aduunyaati oomisha adeemu dha, fi isin naannoo biyyaa keessaniti gosoota adda addaa argachuu dandeessu.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Fakkeenyaaf, Yoo ati nama fodaa konkoataa cabsaa jiruu argiite, akka inni konkolataa keessumaa hatuuf yaalaa jiruu tilmaamuu dandeessa.",
     "For example, if you were to see someone breaking a car window, you would probably assume he was trying to steal a stranger's car."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: In all cases, you must book by phone directly with the airline.",
     [
      "Haala hundumaa keessatti, kallatiidhan bilbilaan bakka qabaachu qabda buufata qilleensaa irraa."
     ]
    ],
    [
     "Say in Oromo: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Isa midhame daawwachuuf, dursaa taatee bakkichaa qorachuu qabda nageenyakee mirkaaneeffachuuf."
     ]
    ],
    [
     "Say in Oromo: The Angkor Pass is needed to enter the temple so do not forget to bring your passport along when heading to Tonle Sap.",
     [
      "Darbiinsi Aangikoor gara mana mootummatti seenuuf nii barbaachisaa kanaaf paasporti kee Toonlii Saap waliin fidee dhufuu hin dagaatin."
     ]
    ],
    [
     "Say in Oromo, using the isin set: Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "Bunni akka aduunyaati oomisha adeemu dha, fi isin naannoo biyyaa keessaniti gosoota adda addaa argachuu dandeessu."
     ]
    ],
    [
     "Say in Oromo, using ati: For example, if you were to see someone breaking a car window, you would probably assume he was trying to steal a stranger's car.",
     [
      "Fakkeenyaaf, Yoo ati nama fodaa konkoataa cabsaa jiruu argiite, akka inni konkolataa keessumaa hatuuf yaalaa jiruu tilmaamuu dandeessa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gorsa imalaa",
   "lines": [
    [
     "A",
     "Haala hundumaa keessatti, kallatiidhan bilbilaan bakka qabaachu qabda buufata qilleensaa irraa.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Galatoomi!",
     "Thank you!"
    ],
    [
     "A",
     "Darbiinsi Aangikoor gara mana mootummatti seenuuf nii barbaachisaa kanaaf paasporti kee Toonlii Saap waliin fidee dhufuu hin dagaatin.",
     "The Angkor Pass is needed to enter the temple so do not forget to bring your passport along when heading to Tonle Sap."
    ],
    [
     "B",
     "Galatoomi!",
     "Thank you!"
    ],
    [
     "A",
     "Isa midhame daawwachuuf, dursaa taatee bakkichaa qorachuu qabda nageenyakee mirkaaneeffachuuf.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "B",
     "Nagaatti.",
     "Goodbye."
    ]
   ],
   "qs": [
    {
     "q": "How must the booking be made?",
     "a": [
      "By phone directly with the airline",
      "by phone"
     ]
    },
    {
     "q": "What must the traveller not forget?",
     "a": [
      "The passport",
      "to bring the passport"
     ]
    },
    {
     "q": "What does A tell the listener to ensure?",
     "a": [
      "Their safety",
      "your safety"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write short travel advice to one reader, as a guide would, using only the ati and kee set. Say that the reader must book directly by phone, remind the reader not to forget a passport, and say that the reader must check the scene for safety. Do not use isin or keessan in the same text. Aim for about 80 to 100 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer keeps to one set of address, uses qabda for obligation, and includes hin dagaatin and kee.",
   "use": [
    "qabda",
    "hin dagaatin",
    "paasporti"
   ],
   "model": [
    "Haala hundumaa keessatti, kallatiidhan bilbilaan bakka qabaachu qabda buufata qilleensaa irraa. Darbiinsi Aangikoor gara mana mootummatti seenuuf nii barbaachisaa kanaaf paasporti kee Toonlii Saap waliin fidee dhufuu hin dagaatin. Isa midhame daawwachuuf, dursaa taatee bakkichaa qorachuu qabda nageenyakee mirkaaneeffachuuf.",
    "The model keeps to the ati and kee set throughout and uses qabda and hin dagaatin for advice."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal address at work: obbo, maqaa maatii and gita hojii",
  "goal": "Name and quote professional people formally with obbo, family names and job titles.",
  "can": [
   "Say Obbo Kosteloon kan jedhan …",
   "Explain that coworkers call each other by maqaa maatii or gita hojii",
   "Quote a named speaker with jedhe"
  ],
  "words": [
   [
    "obbo",
    "Mr",
    "n"
   ],
   [
    "maqaa maatii",
    "family name",
    "phrase"
   ],
   [
    "gita hojii",
    "job title",
    "phrase"
   ],
   [
    "wal waamu",
    "call each other",
    "phrase"
   ],
   [
    "suufiin",
    "suits",
    "n"
   ],
   [
    "uffannaa",
    "clothing, attire",
    "n"
   ],
   [
    "hojjetaan",
    "provider, worker",
    "n"
   ],
   [
    "tajaajila",
    "service",
    "n"
   ],
   [
    "odeeffannoo",
    "information",
    "n"
   ],
   [
    "dabalataa",
    "additional",
    "adj"
   ],
   [
    "yaada",
    "to expect, thought",
    "v"
   ],
   [
    "dubbii",
    "statement, speech",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal naming: obbo, family name and job title",
   "summary": "A formal speaker is named with obbo, as in Obbo Kosteloon kan jedhan … (Mr Costello said …).",
   "body": [
    "In the course sentences a speaker in a formal report is named with the title **obbo** (Mr) before the family name, and the report ends or continues with **kan jedhan** (who said): **Obbo Kosteloon kan jedhan yeroo humna Niwukilaarii maddisiisuun karaa dinagdee danda’amu, Awustiraaliyaan faayidaa isaa argachuu qabdi.** (Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.)",
    "The workplace sentence says how coworkers address each other: **Suufiin uffannaa beekamaa hojiiti, namoonni waliin hojjetan immoo walii walii isaanii maqaa maatiitiin yookaan gita hojii isaaniitiin wal waamu.** (Suits are standard business attire, and coworkers call each other by their family names or by job titles.) So professional address uses the **maqaa maatii** (family name) or the **gita hojii** (job title), not a given name.",
    "A named speaker is also quoted with **jedhe**: **Ani gara hojiiwwan koo hundaatti Wiixatan deebi’a jedheen yaada,” jedhe Aariyaas dubbii isaa keessatti.** (I expect to return to all my duties on Monday, Arias said in a statement.) A service provider is described by role: **Hojjetaan naannootti tajaajila bilbilaa siif kennu waa’ee tajaajila kana quunnamsiisuu irratti odeeffannoo dabalataa kennuu danda’uutu irra jira.** (Your local telephone service provider should be able to give more information about connecting to this service.)",
    "Learner note: the sentences show formal naming by title, family name and role. When to use a given name instead, and the finer rules of address in Oromo, are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Obbo Kosteloon kan jedhan yeroo humna Niwukilaarii maddisiisuun karaa dinagdee danda’amu, Awustiraaliyaan faayidaa isaa argachuu qabdi.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "Suufiin uffannaa beekamaa hojiiti, namoonni waliin hojjetan immoo walii walii isaanii maqaa maatiitiin yookaan gita hojii isaaniitiin wal waamu.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    [
     "Ani gara hojiiwwan koo hundaatti Wiixatan deebi’a jedheen yaada,” jedhe Aariyaas dubbii isaa keessatti.",
     "I expect to return to all my duties on Monday, Arias said in a statement."
    ],
    [
     "Hojjetaan naannootti tajaajila bilbilaa siif kennu waa’ee tajaajila kana quunnamsiisuu irratti odeeffannoo dabalataa kennuu danda’uutu irra jira.",
     "Your local telephone service provider should be able to give more information about connecting to this service."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "Obbo Kosteloon kan jedhan yeroo humna Niwukilaarii maddisiisuun karaa dinagdee danda’amu, Awustiraaliyaan faayidaa isaa argachuu qabdi."
     ]
    ],
    [
     "Say in Oromo: Suits are standard business attire, and coworkers call each other by their family names or by job titles.",
     [
      "Suufiin uffannaa beekamaa hojiiti, namoonni waliin hojjetan immoo walii walii isaanii maqaa maatiitiin yookaan gita hojii isaaniitiin wal waamu."
     ]
    ],
    [
     "Say in Oromo: I expect to return to all my duties on Monday, Arias said in a statement.",
     [
      "Ani gara hojiiwwan koo hundaatti Wiixatan deebi’a jedheen yaada,” jedhe Aariyaas dubbii isaa keessatti."
     ]
    ],
    [
     "Say in Oromo: Your local telephone service provider should be able to give more information about connecting to this service.",
     [
      "Hojjetaan naannootti tajaajila bilbilaa siif kennu waa’ee tajaajila kana quunnamsiisuu irratti odeeffannoo dabalataa kennuu danda’uutu irra jira."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hojii irratti",
   "lines": [
    [
     "A",
     "Suufiin uffannaa beekamaa hojiiti, namoonni waliin hojjetan immoo walii walii isaanii maqaa maatiitiin yookaan gita hojii isaaniitiin wal waamu.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    [
     "B",
     "Galatoomi!",
     "Thank you!"
    ],
    [
     "A",
     "Obbo Kosteloon kan jedhan yeroo humna Niwukilaarii maddisiisuun karaa dinagdee danda’amu, Awustiraaliyaan faayidaa isaa argachuu qabdi.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "B",
     "Ani gara hojiiwwan koo hundaatti Wiixatan deebi’a jedheen yaada,” jedhe Aariyaas dubbii isaa keessatti.",
     "I expect to return to all my duties on Monday, Arias said in a statement."
    ],
    [
     "A",
     "Hojjetaan naannootti tajaajila bilbilaa siif kennu waa’ee tajaajila kana quunnamsiisuu irratti odeeffannoo dabalataa kennuu danda’uutu irra jira.",
     "Your local telephone service provider should be able to give more information about connecting to this service."
    ],
    [
     "B",
     "Nagaatti.",
     "Goodbye."
    ]
   ],
   "qs": [
    {
     "q": "How do coworkers call each other?",
     "a": [
      "By family names or job titles",
      "by their family name or job title"
     ]
    },
    {
     "q": "Who is named with obbo?",
     "a": [
      "Costello",
      "Mr Costello"
     ]
    },
    {
     "q": "What does Arias expect to do on Monday?",
     "a": [
      "Return to all his duties",
      "return to his duties"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal note about people at a workplace. Name one man with obbo and his family name, say how coworkers address each other using maqaa maatii or gita hojii, and quote one named speaker with jedhe. Aim for about 80 to 100 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer names people by title and family name or job title, never by a given name, and uses jedhe or kan jedhan for the speaker.",
   "use": [
    "obbo",
    "maqaa maatii",
    "gita hojii"
   ],
   "model": [
    "Suufiin uffannaa beekamaa hojiiti, namoonni waliin hojjetan immoo walii walii isaanii maqaa maatiitiin yookaan gita hojii isaaniitiin wal waamu. Obbo Kosteloon kan jedhan yeroo humna Niwukilaarii maddisiisuun karaa dinagdee danda’amu, Awustiraaliyaan faayidaa isaa argachuu qabdi. Ani gara hojiiwwan koo hundaatti Wiixatan deebi’a jedheen yaada,” jedhe Aariyaas dubbii isaa keessatti.",
    "The model names people by title, family name and role, and quotes a named speaker."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal report quoting a man named Costello, whom you refer to respectfully, on Australia and nuclear power.",
    "criteria": [
     "Uses the title for Mr before the family name",
     "Reports his statement with the reporting phrase"
    ],
    "model": [
     "Obbo Kosteloon kan jedhan yeroo humna Niwukilaarii maddisiisuun karaa dinagdee danda’amu, Awustiraaliyaan faayidaa isaa argachuu qabdi.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "Obbo Kosteloon kan jedhan yeroo humna Niwukilaarii maddisiisuun karaa dinagdee danda’amu, Awustiraaliyaan faayidaa isaa argachuu qabdi.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   },
   {
    "prompt": "A new employee asks how coworkers address each other at a Japanese-style office. Explain the professional way of naming one another.",
    "criteria": [
     "Mentions family names or job titles",
     "Does not use given names"
    ],
    "model": [
     "Suufiin uffannaa beekamaa hojiiti, namoonni waliin hojjetan immoo walii walii isaanii maqaa maatiitiin yookaan gita hojii isaaniitiin wal waamu.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    "evidence": [
     "Suufiin uffannaa beekamaa hojiiti, namoonni waliin hojjetan immoo walii walii isaanii maqaa maatiitiin yookaan gita hojii isaaniitiin wal waamu.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: impersonal reports and personal speech",
  "goal": "Tell formal, impersonal reporting from personal first-person speech.",
  "can": [
   "Say Tayfonichi … akka deemu eegama in a formal report",
   "Say Aadaan hojii warra Jaappaanii … sirna qabeessadha",
   "Say Ani … nan gammada in personal speech"
  ],
  "words": [
   [
    "sirna qabeessa",
    "formal, orderly",
    "adj"
   ],
   [
    "sadarkaa",
    "rank, level",
    "n"
   ],
   [
    "aadaan hojii",
    "work culture",
    "phrase"
   ],
   [
    "beeksifametti",
    "as announced",
    "adv"
   ],
   [
    "sababiin du’aatii",
    "the cause of death",
    "phrase"
   ],
   [
    "eegama",
    "is expected",
    "v"
   ],
   [
    "adda baafamee",
    "was identified",
    "v"
   ],
   [
    "balaliisichi",
    "the pilot",
    "n"
   ],
   [
    "gammada",
    "am happy",
    "v"
   ],
   [
    "deggeruuf",
    "to support me",
    "v"
   ],
   [
    "fedha",
    "wish, willingness",
    "n"
   ],
   [
    "tayfonichi",
    "the typhoon",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal impersonal reports against personal speech",
   "summary": "Formal reports use impersonal verbs, as in Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama (The typhoon is estimated to be moving toward China at eleven kph).",
   "body": [
    "A formal report states facts without a personal speaker. The impersonal verb **eegama** (is expected) carries the claim: **Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama.** (The typhoon is estimated to be moving toward China at eleven kph.) Announcements use **akka beeksifametti** (as announced): **Sababiin du’aatii isaa akka beeksifametti kansaari tuubboo afuuffee fincaanii isa mudateefiidha.** (The cause of death was announced as intrahepatic bile duct cancer.)",
    "Identification is also impersonal: **Balaliisichi adda kan baafame akka Hogganaa Iskuudiren Diilookrit Paataavee akka ta’e adda baafamee ture.** (The pilot was identified as Squadron Leader Dilokrit Pattavee.) The same register is described in the course as orderly and hierarchical: **Aadaan hojii warra Jaappaanii kan warri Dhiyaa qabaachaa turuu malan caalaa sadarkaa fi sirna qabeessadha.** (Japanese work culture is more hierarchical and formal that what Westerners may be used to.)",
    "Personal speech uses **ani** (I) and a first-person verb: **Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada.** (I am happy that there are people willing to support me.) Compare the voice: the report names no one, the personal sentence is about the speaker.",
    "Learner note: the contrast is described from the course sentences only and is awaiting native-speaker review."
   ],
   "ex": [
    [
     "Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "Sababiin du’aatii isaa akka beeksifametti kansaari tuubboo afuuffee fincaanii isa mudateefiidha.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Balaliisichi adda kan baafame akka Hogganaa Iskuudiren Diilookrit Paataavee akka ta’e adda baafamee ture.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Aadaan hojii warra Jaappaanii kan warri Dhiyaa qabaachaa turuu malan caalaa sadarkaa fi sirna qabeessadha.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to."
    ],
    [
     "Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada.",
     "I am happy that there are people willing to support me."
    ]
   ],
   "drills": [
    [
     "Say in Oromo, in formal report style: The typhoon is estimated to be moving toward China at eleven kph.",
     [
      "Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama."
     ]
    ],
    [
     "Say in Oromo, in formal report style: The cause of death was announced as intrahepatic bile duct cancer.",
     [
      "Sababiin du’aatii isaa akka beeksifametti kansaari tuubboo afuuffee fincaanii isa mudateefiidha."
     ]
    ],
    [
     "Say in Oromo, in formal report style: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "Balaliisichi adda kan baafame akka Hogganaa Iskuudiren Diilookrit Paataavee akka ta’e adda baafamee ture."
     ]
    ],
    [
     "Say in Oromo: Japanese work culture is more hierarchical and formal that what Westerners may be used to.",
     [
      "Aadaan hojii warra Jaappaanii kan warri Dhiyaa qabaachaa turuu malan caalaa sadarkaa fi sirna qabeessadha."
     ]
    ],
    [
     "Say in Oromo, in personal speech: I am happy that there are people willing to support me.",
     [
      "Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gabaasa fi dubbii",
   "lines": [
    [
     "A",
     "Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "B",
     "Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada.",
     "I am happy that there are people willing to support me."
    ],
    [
     "A",
     "Balaliisichi adda kan baafame akka Hogganaa Iskuudiren Diilookrit Paataavee akka ta’e adda baafamee ture.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "B",
     "Galatoomi!",
     "Thank you!"
    ],
    [
     "A",
     "Aadaan hojii warra Jaappaanii kan warri Dhiyaa qabaachaa turuu malan caalaa sadarkaa fi sirna qabeessadha.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to."
    ],
    [
     "B",
     "Nagaatti.",
     "Goodbye."
    ]
   ],
   "qs": [
    {
     "q": "Which of A's lines is a weather report?",
     "a": [
      "The typhoon line",
      "the one about the typhoon"
     ]
    },
    {
     "q": "What is B happy about?",
     "a": [
      "That there are people willing to support them",
      "people willing to support"
     ]
    },
    {
     "q": "Who was identified as Squadron Leader?",
     "a": [
      "The pilot",
      "Dilokrit Pattavee"
     ]
    }
   ]
  },
  "text": {
   "title": "Gabaasa rasmii",
   "kind": "Article",
   "paras": [
    [
     "Aadaan hojii warra Jaappaanii kan warri Dhiyaa qabaachaa turuu malan caalaa sadarkaa fi sirna qabeessadha. Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to. The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "Sababiin du’aatii isaa akka beeksifametti kansaari tuubboo afuuffee fincaanii isa mudateefiidha. Balaliisichi adda kan baafame akka Hogganaa Iskuudiren Diilookrit Paataavee akka ta’e adda baafamee ture.",
     "The cause of death was announced as intrahepatic bile duct cancer. The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada.",
     "I am happy that there are people willing to support me."
    ]
   ],
   "qs": [
    {
     "q": "How is Japanese work culture described?",
     "a": [
      "More hierarchical and formal",
      "hierarchical and formal"
     ]
    },
    {
     "q": "What was announced as the cause of death?",
     "a": [
      "Intrahepatic bile duct cancer",
      "cancer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text in two registers. First give two impersonal formal statements, one with akka beeksifametti or eegama and one identifying someone, then add one personal sentence beginning with ani. Keep the formal lines free of any speaker. Aim for about 100 to 120 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer keeps the formal statements impersonal and gives the personal sentence a first-person speaker.",
   "use": [
    "eegama",
    "beeksifametti",
    "gammada"
   ],
   "model": [
    "Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama. Sababiin du’aatii isaa akka beeksifametti kansaari tuubboo afuuffee fincaanii isa mudateefiidha. Balaliisichi adda kan baafame akka Hogganaa Iskuudiren Diilookrit Paataavee akka ta’e adda baafamee ture. Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada.",
    "The model keeps three formal impersonal lines and then ends with one personal sentence."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal weather report stating, without naming any speaker, that a typhoon is expected to move toward China.",
    "criteria": [
     "Uses the impersonal verb for is expected",
     "Names no personal speaker"
    ],
    "model": [
     "Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    "evidence": [
     "Tayfonichi gara Chaayinti kudhaa tokko kph’dhaan akka deemu eegama.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ]
   },
   {
    "prompt": "You are talking about yourself to a friend and say that you are glad there are people willing to support you.",
    "criteria": [
     "Speaks in the first person with the word for I",
     "Uses a first-person verb"
    ],
    "model": [
     "Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada.",
     "I am happy that there are people willing to support me."
    ],
    "evidence": [
     "Ani namootni na deggeruuf fedha qaban jiraachuusaaniif nan gammada.",
     "I am happy that there are people willing to support me."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Requirements and warnings in formal prose: si barbaachisa and yaada badaa dha",
  "goal": "Write formal requirements and warnings with si barbaachisa, yaada badaa dha and an imperative.",
  "can": [
   "Say Biyyoota harka caalaniif … xalayaa afeerraa … si barbaachisa",
   "Say … balaliisuun yaada badaa dha",
   "Give an imperative warning such as … yaadaan qabi"
  ],
  "words": [
   [
    "xalayaa afeerraa",
    "offer letter",
    "phrase"
   ],
   [
    "ragaa",
    "evidence",
    "n"
   ],
   [
    "deeggarsa maallaqaa",
    "financial support",
    "phrase"
   ],
   [
    "si barbaachisa",
    "you will need",
    "phrase"
   ],
   [
    "yaada badaa",
    "a bad idea",
    "phrase"
   ],
   [
    "seeraan ala",
    "illegal",
    "phrase"
   ],
   [
    "balaliisuun",
    "flying",
    "n"
   ],
   [
    "yaadaan qabi",
    "keep in mind",
    "phrase"
   ],
   [
    "dandeettii",
    "wits, ability",
    "n"
   ],
   [
    "karaa dhiphoo",
    "narrow lane",
    "phrase"
   ],
   [
    "gorfamuu",
    "to be advised",
    "v"
   ],
   [
    "waliigaltee",
    "deal, agreement",
    "n"
   ],
   [
    "hoteelota",
    "hotels",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal requirements and warnings",
   "summary": "A formal requirement ends with si barbaachisa, as in Biyyoota harka caalaniif, dhaabbata itti barachuu barbaadde irraa xalayaa afeerraa … si barbaachisa (For most countries, you will need an offer letter from the institution).",
   "body": [
    "A requirement is stated as what the reader will need: **Biyyoota harka caalaniif, dhaabbata itti barachuu barbaadde irraa xalayaa afeerraa kan si barbaachisuu fi kana malees ragaa deeggarsa maallaqaa kan yoo xiqqaateef wagga jalqabaa koorsii keetiitiif ittiin of deeggartu si barbaachisa.** (For most countries, you will need an offer letter from the institution you wish to study at, and also evidence of funds to support yourself for at least the first year of your course.) The two documents are joined by **kan … fi kana malees** and the need is closed by **si barbaachisa**.",
    "A warning gives a verdict with **yaada badaa dha** (is a bad idea): **Diroonii naannoo buufata xiyyaaraa bira fi bakkee namni itti baay’attu irra balaliisuun yaada badaa dha, yooma naannoo keessaniitti seeraan ala ta’uu baatellee.** (Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area.)",
    "Advice can also be an imperative: **Yoo karaa baadiyyaarra oofuutti hinbarre ta’e, dandeettiiwwan daftee waa bira ga’uu keetii yaadaan qabi: lafa baay’ee gad jedhaa, karaa dhiphoo, marfata dhiphaa hedduu.** (If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate.) A strong recommendation uses **gorfamuu dha**: **Kunis kan godhamu danda’u makiina nagaa keessatti karoora sirriitin garuu 4x4 kan baayee gorfamuu dha fi bakkotni hedduun kan isaan dhaqabaman makiinota gooma ol ka’oo qaban 4x4’ni.** (This can be done in a normal car with careful planning but a 4x4 is highly advised and many locations are only accessible with a high wheel base 4x4.)",
    "Learner note: this unit describes the register of the course sentences, which are travel and study advice. It does not teach letter-writing conventions, which are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Biyyoota harka caalaniif, dhaabbata itti barachuu barbaadde irraa xalayaa afeerraa kan si barbaachisuu fi kana malees ragaa deeggarsa maallaqaa kan yoo xiqqaateef wagga jalqabaa koorsii keetiitiif ittiin of deeggartu si barbaachisa.",
     "For most countries, you will need an offer letter from the institution you wish to study at, and also evidence of funds to support yourself for at least the first year of your course."
    ],
    [
     "Diroonii naannoo buufata xiyyaaraa bira fi bakkee namni itti baay’attu irra balaliisuun yaada badaa dha, yooma naannoo keessaniitti seeraan ala ta’uu baatellee.",
     "Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area."
    ],
    [
     "Yoo karaa baadiyyaarra oofuutti hinbarre ta’e, dandeettiiwwan daftee waa bira ga’uu keetii yaadaan qabi: lafa baay’ee gad jedhaa, karaa dhiphoo, marfata dhiphaa hedduu.",
     "If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate."
    ],
    [
     "Kunis kan godhamu danda’u makiina nagaa keessatti karoora sirriitin garuu 4x4 kan baayee gorfamuu dha fi bakkotni hedduun kan isaan dhaqabaman makiinota gooma ol ka’oo qaban 4x4’ni.",
     "This can be done in a normal car with careful planning but a 4x4 is highly advised and many locations are only accessible with a high wheel base 4x4."
    ],
    [
     "Dhaabbileen imalaa yeroo hunda hoteelota muraasa wajjiin waliigaltee uumu, dhiheessa kanneen biraa, kanneen akka lafa ijaarsaa karaa dhaabbilee imalaatiin qabachuun akka danda’amu hubattus.",
     "Travel agents often have deals with specific hotels, although you may find it possible to book other forms of accommodation, like camping grounds, through a travel agent."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: For most countries, you will need an offer letter from the institution you wish to study at, and also evidence of funds to support yourself for at least the first year of your course.",
     [
      "Biyyoota harka caalaniif, dhaabbata itti barachuu barbaadde irraa xalayaa afeerraa kan si barbaachisuu fi kana malees ragaa deeggarsa maallaqaa kan yoo xiqqaateef wagga jalqabaa koorsii keetiitiif ittiin of deeggartu si barbaachisa."
     ]
    ],
    [
     "Say in Oromo: Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area.",
     [
      "Diroonii naannoo buufata xiyyaaraa bira fi bakkee namni itti baay’attu irra balaliisuun yaada badaa dha, yooma naannoo keessaniitti seeraan ala ta’uu baatellee."
     ]
    ],
    [
     "Say in Oromo: If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate.",
     [
      "Yoo karaa baadiyyaarra oofuutti hinbarre ta’e, dandeettiiwwan daftee waa bira ga’uu keetii yaadaan qabi: lafa baay’ee gad jedhaa, karaa dhiphoo, marfata dhiphaa hedduu."
     ]
    ],
    [
     "Say in Oromo: This can be done in a normal car with careful planning but a 4x4 is highly advised and many locations are only accessible with a high wheel base 4x4.",
     [
      "Kunis kan godhamu danda’u makiina nagaa keessatti karoora sirriitin garuu 4x4 kan baayee gorfamuu dha fi bakkotni hedduun kan isaan dhaqabaman makiinota gooma ol ka’oo qaban 4x4’ni."
     ]
    ],
    [
     "Say in Oromo: Travel agents often have deals with specific hotels, although you may find it possible to book other forms of accommodation, like camping grounds, through a travel agent.",
     [
      "Dhaabbileen imalaa yeroo hunda hoteelota muraasa wajjiin waliigaltee uumu, dhiheessa kanneen biraa, kanneen akka lafa ijaarsaa karaa dhaabbilee imalaatiin qabachuun akka danda’amu hubattus."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ulaagaa fi akeekkachiisa",
   "lines": [
    [
     "A",
     "Biyyoota harka caalaniif, dhaabbata itti barachuu barbaadde irraa xalayaa afeerraa kan si barbaachisuu fi kana malees ragaa deeggarsa maallaqaa kan yoo xiqqaateef wagga jalqabaa koorsii keetiitiif ittiin of deeggartu si barbaachisa.",
     "For most countries, you will need an offer letter from the institution you wish to study at, and also evidence of funds to support yourself for at least the first year of your course."
    ],
    [
     "B",
     "Galatoomi!",
     "Thank you!"
    ],
    [
     "A",
     "Diroonii naannoo buufata xiyyaaraa bira fi bakkee namni itti baay’attu irra balaliisuun yaada badaa dha, yooma naannoo keessaniitti seeraan ala ta’uu baatellee.",
     "Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area."
    ],
    [
     "B",
     "Galatoomi!",
     "Thank you!"
    ],
    [
     "A",
     "Yoo karaa baadiyyaarra oofuutti hinbarre ta’e, dandeettiiwwan daftee waa bira ga’uu keetii yaadaan qabi: lafa baay’ee gad jedhaa, karaa dhiphoo, marfata dhiphaa hedduu.",
     "If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate."
    ],
    [
     "B",
     "Nagaatti.",
     "Goodbye."
    ]
   ],
   "qs": [
    {
     "q": "What two things will the reader need for most countries?",
     "a": [
      "An offer letter and evidence of funds",
      "offer letter and proof of funds"
     ]
    },
    {
     "q": "What is almost always a bad idea?",
     "a": [
      "Flying a drone near an airport or over a crowd",
      "flying a drone"
     ]
    },
    {
     "q": "What should a driver not used to country roads do?",
     "a": [
      "Keep their wits about them",
      "keep your wits about you"
     ]
    }
   ]
  },
  "text": {
   "title": "Gorsa imalaa fi barnootaa",
   "kind": "Article",
   "paras": [
    [
     "Biyyoota harka caalaniif, dhaabbata itti barachuu barbaadde irraa xalayaa afeerraa kan si barbaachisuu fi kana malees ragaa deeggarsa maallaqaa kan yoo xiqqaateef wagga jalqabaa koorsii keetiitiif ittiin of deeggartu si barbaachisa. Dhaabbileen imalaa yeroo hunda hoteelota muraasa wajjiin waliigaltee uumu, dhiheessa kanneen biraa, kanneen akka lafa ijaarsaa karaa dhaabbilee imalaatiin qabachuun akka danda’amu hubattus.",
     "For most countries, you will need an offer letter from the institution you wish to study at, and also evidence of funds to support yourself for at least the first year of your course. Travel agents often have deals with specific hotels, although you may find it possible to book other forms of accommodation, like camping grounds, through a travel agent."
    ],
    [
     "Diroonii naannoo buufata xiyyaaraa bira fi bakkee namni itti baay’attu irra balaliisuun yaada badaa dha, yooma naannoo keessaniitti seeraan ala ta’uu baatellee. Yoo karaa baadiyyaarra oofuutti hinbarre ta’e, dandeettiiwwan daftee waa bira ga’uu keetii yaadaan qabi: lafa baay’ee gad jedhaa, karaa dhiphoo, marfata dhiphaa hedduu.",
     "Flying a drone near an airport or over a crowd is almost always a bad idea, even if it's not illegal in your area. If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate."
    ],
    [
     "Kunis kan godhamu danda’u makiina nagaa keessatti karoora sirriitin garuu 4x4 kan baayee gorfamuu dha fi bakkotni hedduun kan isaan dhaqabaman makiinota gooma ol ka’oo qaban 4x4’ni.",
     "This can be done in a normal car with careful planning but a 4x4 is highly advised and many locations are only accessible with a high wheel base 4x4."
    ]
   ],
   "qs": [
    {
     "q": "What do travel agents often have with hotels?",
     "a": [
      "Deals with specific hotels",
      "deals"
     ]
    },
    {
     "q": "What is highly advised for many locations?",
     "a": [
      "A 4x4",
      "a high wheel base 4x4"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal advice note for a traveller or student, in four sentences. State what the reader will need with si barbaachisa, give one warning with yaada badaa dha, add one imperative with yaadaan qabi, and end with one strong recommendation with gorfamuu dha. Keep the tone formal and address one reader only. Aim for about 120 to 150 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer gives a requirement, a warning, an imperative and a recommendation in order, each in the forms of this unit.",
   "use": [
    "si barbaachisa",
    "yaada badaa",
    "yaadaan qabi"
   ],
   "model": [
    "Biyyoota harka caalaniif, dhaabbata itti barachuu barbaadde irraa xalayaa afeerraa kan si barbaachisuu fi kana malees ragaa deeggarsa maallaqaa kan yoo xiqqaateef wagga jalqabaa koorsii keetiitiif ittiin of deeggartu si barbaachisa. Diroonii naannoo buufata xiyyaaraa bira fi bakkee namni itti baay’attu irra balaliisuun yaada badaa dha, yooma naannoo keessaniitti seeraan ala ta’uu baatellee. Yoo karaa baadiyyaarra oofuutti hinbarre ta’e, dandeettiiwwan daftee waa bira ga’uu keetii yaadaan qabi: lafa baay’ee gad jedhaa, karaa dhiphoo, marfata dhiphaa hedduu. Kunis kan godhamu danda’u makiina nagaa keessatti karoora sirriitin garuu 4x4 kan baayee gorfamuu dha fi bakkotni hedduun kan isaan dhaqabaman makiinota gooma ol ka’oo qaban 4x4’ni.",
    "The model gives a requirement, a warning, an imperative and a recommendation in order."
   ]
  }
 }
]);
