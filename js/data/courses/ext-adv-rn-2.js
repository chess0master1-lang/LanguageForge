import { advBlock } from './_adv.js';

// Kirundi B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RN_2 = advBlock('rn', 36, [
 {
  "level": "A1",
  "title": "Ninde? Hehe? Iki?: asking who, where and what",
  "goal": "Ask who, where and what with ninde, hehe and iki, and ask a simple yes/no question.",
  "can": [
   "Ask who with ninde and bande: Ninde yambonye?",
   "Ask where with hehe and he: Ndi hehe?",
   "Ask what with iki: Mushaka kwiga iki?"
  ],
  "words": [
   [
    "ninde",
    "who",
    "pron"
   ],
   [
    "bande",
    "who (plural)",
    "pron"
   ],
   [
    "hehe",
    "where",
    "adv"
   ],
   [
    "he",
    "where",
    "adv"
   ],
   [
    "iki",
    "what",
    "pron"
   ],
   [
    "yambonye",
    "saw me",
    "v"
   ],
   [
    "aha",
    "here",
    "adv"
   ],
   [
    "kwiga",
    "to study",
    "v"
   ],
   [
    "umunyeshuri",
    "student",
    "n"
   ],
   [
    "kaminuza",
    "university",
    "n"
   ]
  ],
  "grammar": {
   "title": "Asking who, where and what",
   "summary": "Ask who with ninde, as in Ninde yambonye? (Who saw me?), and where with hehe, as in Ndi hehe? (Where am I?).",
   "body": [
    "To ask who, use **ninde** for one person: **Ninde yambonye?** (Who saw me?) and **Yari ninde?** (Who was it?). For several people use **bande**: **Ni bande?** (Who are they?) and **Muri bande?** (Who are you?).",
    "To ask where, put **hehe** or **he** after the verb: **Ndi hehe?** (Where am I?), **Ari he?** (Where is he?) and **Yagiye hehe?** (Where has she gone?).",
    "To ask what, put **iki** at the end: **Mushaka kwiga iki?** (What do you want to study?).",
    "A yes/no question needs no extra word: **Uri mushasha?** (Are you new?). The answer can be a short statement such as **Ndi mushasha aha.** (I am new here.)."
   ],
   "ex": [
    [
     "Ninde yambonye?",
     "Who saw me?"
    ],
    [
     "Yari ninde?",
     "Who was it?"
    ],
    [
     "Ndi hehe?",
     "Where am I?"
    ],
    [
     "Ari he?",
     "Where is he?"
    ],
    [
     "Yagiye hehe?",
     "Where has she gone?"
    ],
    [
     "Mushaka kwiga iki?",
     "What do you want to study?"
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: Who saw me?",
     [
      "Ninde yambonye?"
     ]
    ],
    [
     "Say in Kirundi: Who was it?",
     [
      "Yari ninde?"
     ]
    ],
    [
     "Say in Kirundi: Where am I?",
     [
      "Ndi hehe?"
     ]
    ],
    [
     "Say in Kirundi: Where is he?",
     [
      "Ari he?"
     ]
    ],
    [
     "Say in Kirundi: Where has she gone?",
     [
      "Yagiye hehe?"
     ]
    ],
    [
     "Say in Kirundi: What do you want to study?",
     [
      "Mushaka kwiga iki?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Uri mushasha?",
   "lines": [
    [
     "A",
     "Uri mushasha?",
     "Are you new?"
    ],
    [
     "B",
     "Ndi mushasha aha.",
     "I am new here."
    ],
    [
     "A",
     "Mushaka kwiga iki?",
     "What do you want to study?"
    ],
    [
     "B",
     "Ndakunda ibiharuro.",
     "I like maths."
    ],
    [
     "A",
     "Muri bande?",
     "Who are you?"
    ],
    [
     "B",
     "Ndi umunyeshuri muri kaminuza.",
     "I'm a student."
    ]
   ],
   "qs": [
    {
     "q": "Is B new here?",
     "a": [
      "yes",
      "B is new here"
     ]
    },
    {
     "q": "What does B like?",
     "a": [
      "maths"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write six short questions in Kirundi that you could ask a new person you meet. Ask who, where and what, and include one yes/no question. Use only forms you have met in this unit.",
   "sub": "A good answer asks who with ninde or bande, where with hehe or he, and includes a yes/no question.",
   "use": [
    "ninde",
    "hehe"
   ],
   "model": [
    "Ninde yambonye? Ndi hehe? Ari he? Yagiye hehe? Yari ninde? Ni bande? Uri mushasha? Muri bande?",
    "The model uses ninde and bande for who, hehe and he for where, and a plain yes/no question."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite: u- and mu- (you)",
  "goal": "Address one person with u- and several people with mu-.",
  "can": [
   "Ask one person: Urakomeye? Urashaka kureka?",
   "Ask several people: Mumerewe gute? Mushaka kwiga iki?",
   "Say you must with ubwirizwa and mubwirizwa"
  ],
  "words": [
   [
    "mwiriwe",
    "good evening",
    "phrase"
   ],
   [
    "gute",
    "how",
    "adv"
   ],
   [
    "urakomeye",
    "how are you (to one person)",
    "phrase"
   ],
   [
    "kureka",
    "to stop",
    "v"
   ],
   [
    "kwihuta",
    "to hurry",
    "v"
   ],
   [
    "guheba",
    "to quit",
    "v"
   ],
   [
    "inzoga",
    "alcohol, beer",
    "n"
   ],
   [
    "icongereza",
    "English",
    "n"
   ],
   [
    "kuvuga",
    "to speak",
    "v"
   ],
   [
    "ubwirizwa",
    "you must (one person)",
    "v"
   ],
   [
    "mubwirizwa",
    "you must (several people)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: u- for one person, mu- for several",
   "summary": "Use u- when you speak to one person, as in Urakomeye? (How are you?), and mu- when you speak to several, as in Mumerewe gute? (How are you?).",
   "body": [
    "Kirundi marks who is addressed with a prefix. For one person the examples use **u-**: **Urakomeye?** (How are you?) and **Urashaka kureka?** (Do you want to stop?).",
    "For several people use **mu-**: **Mumerewe gute?** (How are you?) and **Mushaka kwiga iki?** (What do you want to study?). The greeting **Mwiriwe!** (Good evening) is also mu-.",
    "The same difference appears with must: **Ubwirizwa guheba inzoga.** (You must quit drinking.) speaks to one person and **Mubwirizwa kwihuta.** (You have to hurry.) speaks to several.",
    "The course also teaches the polite plural nimu- for requests (Nimumbabarire!). So if you are unsure how formal to be, mu- is the careful choice, and u- fits one person you know well."
   ],
   "ex": [
    [
     "Urakomeye?",
     "How are you?"
    ],
    [
     "Mumerewe gute?",
     "How are you?"
    ],
    [
     "Ubwirizwa guheba inzoga.",
     "You must quit drinking."
    ],
    [
     "Mubwirizwa kwihuta.",
     "You have to hurry."
    ],
    [
     "Urashaka kureka?",
     "Do you want to stop?"
    ],
    [
     "Mushaka kwiga iki?",
     "What do you want to study?"
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: How are you? (to one person)",
     [
      "Urakomeye?"
     ]
    ],
    [
     "Say in Kirundi: How are you? (to several people)",
     [
      "Mumerewe gute?"
     ]
    ],
    [
     "Say in Kirundi: You must quit drinking. (to one person)",
     [
      "Ubwirizwa guheba inzoga."
     ]
    ],
    [
     "Say in Kirundi: You have to hurry. (to several people)",
     [
      "Mubwirizwa kwihuta."
     ]
    ],
    [
     "Say in Kirundi: Do you want to stop? (to one person)",
     [
      "Urashaka kureka?"
     ]
    ],
    [
     "Say in Kirundi: What do you want to study? (to several people)",
     [
      "Mushaka kwiga iki?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mwiriwe!",
   "lines": [
    [
     "A",
     "Mwiriwe! Mumerewe gute?",
     "Good evening. How are you?"
    ],
    [
     "B",
     "Ni neza cane.",
     "It's very good."
    ],
    [
     "A",
     "Muravuga icongereza?",
     "Do you speak English?"
    ],
    [
     "B",
     "Oya, urakoze.",
     "No, thanks."
    ],
    [
     "A",
     "Urakomeye?",
     "How are you?"
    ],
    [
     "B",
     "Ni neza cane.",
     "It's very good."
    ]
   ],
   "qs": [
    {
     "q": "What does A say first?",
     "a": [
      "good evening, how are you",
      "mwiriwe"
     ]
    },
    {
     "q": "How is B?",
     "a": [
      "very good"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal: notices, reports and everyday talk",
  "goal": "Tell the formal language of notices and reports from short everyday remarks.",
  "can": [
   "Recognise a notice with babwirizwa and a report with bivugwa ko",
   "Give a formal term with canke ... mu majambo amenyerewe",
   "Use short everyday remarks such as Ntunkome!"
  ],
  "words": [
   [
    "babwirizwa",
    "they must",
    "v"
   ],
   [
    "bivugwa",
    "it is said, it is reported",
    "v"
   ],
   [
    "abarondera",
    "those who look for",
    "n"
   ],
   [
    "akamangu",
    "bird flu, virus",
    "n"
   ],
   [
    "ibicurane",
    "flu",
    "n"
   ],
   [
    "amajambo",
    "words",
    "n"
   ],
   [
    "amenyerewe",
    "familiar, common",
    "adj"
   ],
   [
    "kwandukira",
    "to infect",
    "v"
   ],
   [
    "inyoni",
    "birds",
    "n"
   ],
   [
    "ikibano",
    "society",
    "n"
   ],
   [
    "ntunkome",
    "do not hit me",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: notices, reports and everyday talk",
   "summary": "A formal notice speaks about a group with babwirizwa, as in Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu (Applicants must be under thirty years old).",
   "body": [
    "A formal notice speaks about a group in the third person: **Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu.** (Applicants must be under thirty years old.). Compare the direct **Mubwirizwa kwihuta.** (You have to hurry.), which speaks to the listeners themselves.",
    "News reports use **bivugwa ko** (it is reported that): **Bivugwa ko amazu agera kuri 9400 yo muri ako karere adafise amazi, hafi 100 na yo akaba ata muyagankuba afise.** (It is reported that some 9400 homes in the region are without water and approximately 100 without electricity.)",
    "A technical word can be explained with **canke ... mu majambo amenyerewe** (or, in familiar words): **Akamangu k'inkoko, canke ibicurane vy'ibiguruka mu majambo amenyerewe, gashobora kwandukira inyoni n'ibikoko vyonsa ukwo ari bibiri.** (Bird flu, or more formally avian influenza, can infect both birds and mammals.)",
    "Definitions are formal and complete: **Ico bita civilisation ni imico imwe iba isangiwe n'umugwi munini cane w'abantu babana basenyera ku mugozi umwe, ikibano.** Everyday talk is short and personal: **Ntunkome!** (Don't hit me.) and **Ndakunda akazi kanje pe.** (I really love my work.)"
   ],
   "ex": [
    [
     "Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu.",
     "Applicants must be under thirty years old."
    ],
    [
     "Bivugwa ko amazu agera kuri 9400 yo muri ako karere adafise amazi, hafi 100 na yo akaba ata muyagankuba afise.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "Akamangu k'inkoko, canke ibicurane vy'ibiguruka mu majambo amenyerewe, gashobora kwandukira inyoni n'ibikoko vyonsa ukwo ari bibiri.",
     "Bird flu, or more formally avian influenza, can infect both birds and mammals."
    ],
    [
     "Ico bita civilisation ni imico imwe iba isangiwe n'umugwi munini cane w'abantu babana basenyera ku mugozi umwe, ikibano.",
     "A civilization is a singular culture shared by a significant large group of people who live and work co-operatively, a society."
    ],
    [
     "Ntunkome!",
     "Don't hit me."
    ],
    [
     "Ndakunda akazi kanje pe.",
     "I really love my work."
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: Applicants must be under thirty years old.",
     [
      "Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu."
     ]
    ],
    [
     "Say in Kirundi: It is reported that some 9400 homes in the region are without water and approximately 100 without electricity.",
     [
      "Bivugwa ko amazu agera kuri 9400 yo muri ako karere adafise amazi, hafi 100 na yo akaba ata muyagankuba afise."
     ]
    ],
    [
     "Say in Kirundi: Bird flu, or more formally avian influenza, can infect both birds and mammals.",
     [
      "Akamangu k'inkoko, canke ibicurane vy'ibiguruka mu majambo amenyerewe, gashobora kwandukira inyoni n'ibikoko vyonsa ukwo ari bibiri."
     ]
    ],
    [
     "Say in Kirundi: Don't hit me.",
     [
      "Ntunkome!"
     ]
    ],
    [
     "Say in Kirundi: I really love my work.",
     [
      "Ndakunda akazi kanje pe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Notice or chat?",
   "lines": [
    [
     "A",
     "Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu.",
     "Applicants must be under thirty years old."
    ],
    [
     "B",
     "Ndakunda akazi kanje pe.",
     "I really love my work."
    ],
    [
     "A",
     "Bivugwa ko amazu agera kuri 9400 yo muri ako karere adafise amazi, hafi 100 na yo akaba ata muyagankuba afise.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "B",
     "Mubwirizwa kwihuta.",
     "You have to hurry."
    ],
    [
     "A",
     "Ntunkome!",
     "Don't hit me."
    ],
    [
     "B",
     "Oya, urakoze.",
     "No, thanks."
    ]
   ],
   "qs": [
    {
     "q": "Who must be under thirty years old?",
     "a": [
      "applicants",
      "those looking for work"
     ]
    },
    {
     "q": "What is reported about the homes?",
     "a": [
      "they have no water",
      "9400 homes are without water"
     ]
    }
   ]
  },
  "text": {
   "title": "Amakuru: the news",
   "kind": "Article",
   "paras": [
    [
     "Bivugwa ko amazu agera kuri 9400 yo muri ako karere adafise amazi, hafi 100 na yo akaba ata muyagankuba afise. Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity. Applicants must be under thirty years old."
    ],
    [
     "Akamangu k'inkoko, canke ibicurane vy'ibiguruka mu majambo amenyerewe, gashobora kwandukira inyoni n'ibikoko vyonsa ukwo ari bibiri. Ico bita civilisation ni imico imwe iba isangiwe n'umugwi munini cane w'abantu babana basenyera ku mugozi umwe, ikibano.",
     "Bird flu, or more formally avian influenza, can infect both birds and mammals. A civilization is a singular culture shared by a significant large group of people who live and work co-operatively, a society."
    ],
    [
     "Mu bijanye n'izo ngendo, akarere kitwa Schengen gatuma ivyo bihugu bimera nk'igihugu kimwe. Amazi ni akandi karorero. Amazi agizwe na atome zibiri za idrojene na atome imwe ya ogisijeni.",
     "The Schengen zone, however, works somewhat like one country in this respect. Water is another example. The compound water is made up of two hydrogen atoms and one oxygen atom."
    ]
   ],
   "qs": [
    {
     "q": "What can bird flu infect?",
     "a": [
      "birds and mammals"
     ]
    },
    {
     "q": "What is water made up of?",
     "a": [
      "two hydrogen atoms and one oxygen atom"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal job notice stating the age limit for applicants, speaking about them as a group rather than to a listener.",
    "criteria": [
     "Speaks about the applicants in the third person",
     "Uses the formal verb for must"
    ],
    "model": [
     "Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu.",
     "Applicants must be under thirty years old."
    ],
    "evidence": [
     "Abarondera akazi babwirizwa kuba munsi y'imyaka mirongo itatu.",
     "Applicants must be under thirty years old."
    ]
   },
   {
    "prompt": "You are chatting with a friend about your job and say in short, personal speech that you really love it.",
    "criteria": [
     "Keeps it short and personal",
     "Says you love your work"
    ],
    "model": [
     "Ndakunda akazi kanje pe.",
     "I really love my work."
    ],
    "evidence": [
     "Ndakunda akazi kanje pe.",
     "I really love my work."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Vyongeye, ni yo mpamvu: adding and concluding",
  "goal": "Add points with vyongeye, kandi uretse n'ivyo and ku birenze no kuri ivyo, and conclude with ni yo mpamvu.",
  "can": [
   "Add a point with Vyongeye, and Kandi uretse n'ivyo,",
   "Add a stronger point with Ku birenze no kuri ivyo,",
   "Conclude with Ni yo mpamvu"
  ],
  "words": [
   [
    "vyongeye",
    "in addition",
    "adv"
   ],
   [
    "mpamvu",
    "reason",
    "n"
   ],
   [
    "uretse",
    "apart from",
    "conj"
   ],
   [
    "ibirenze",
    "in addition to",
    "phrase"
   ],
   [
    "ingaruka",
    "consequences",
    "n"
   ],
   [
    "urupfu",
    "death",
    "n"
   ],
   [
    "kunanirwa",
    "failure",
    "n"
   ],
   [
    "maherezo",
    "end",
    "n"
   ],
   [
    "intambamyi",
    "restrictions",
    "n"
   ],
   [
    "amasaha",
    "hours",
    "n"
   ],
   [
    "ibirere",
    "weather",
    "n"
   ],
   [
    "ubutabazi",
    "rescue",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal connectors: adding and concluding",
   "summary": "Open a new point with Vyongeye, (In addition,) and close with Ni yo mpamvu (That is why).",
   "body": [
    "**Vyongeye,** opens an extra point: **Vyongeye, habaye intambamyi nke z'umwanya igihe uba ushobora guhindura amasaha.** (In addition, there are fewer time restrictions with the possibility of flexible working hours.).",
    "Stronger additions use **Kandi uretse n'ivyo,** (and apart from that): **Kandi uretse n'ivyo, kunanirwa gukwiza ivyo bifise ingaruka mbi zikomeye: gukurana akabonge, gufungura nabi, kandi mu maherezo n'urupfu.** and **Ku birenze no kuri ivyo,** (moreover): **Ku birenze no kuri ivyo, umucamanza mukuru Evangelos Kalousis arafunzwe kuko yasanzwe ahamwa n´icaha c´ukurya ibiturire n´ingendo itabereye.**",
    "**Ibirenze ku** adds a second thing to a first: **Ibirenze ku rubura ruvunanye, ibirere bimeze nabi vyamye biburizamwo utwigoro tw´ubutabazi.** (In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.)",
    "**Ni yo mpamvu** (that is why) states the conclusion: **Ni yo mpamvu habayeho ibiza vyiswe ngo Ako mu nda k'i Delhi, Umuvumo wa Farawo, Ukwihora kwa Montezuma, n'ibindi nk'ivyo.** (Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends.)"
   ],
   "ex": [
    [
     "Vyongeye, habaye intambamyi nke z'umwanya igihe uba ushobora guhindura amasaha. (Bremer, 1998)",
     "In addition, there are fewer time restrictions with the possibility of flexible working hours. (Bremer, 1998)"
    ],
    [
     "Kandi uretse n'ivyo, kunanirwa gukwiza ivyo bifise ingaruka mbi zikomeye: gukurana akabonge, gufungura nabi, kandi mu maherezo n'urupfu.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Ku birenze no kuri ivyo, umucamanza mukuru Evangelos Kalousis arafunzwe kuko yasanzwe ahamwa n´icaha c´ukurya ibiturire n´ingendo itabereye.",
     "Moreover, top judge Evangelos Kalousis is imprisoned as he found guilty of corruption and degenerate behaviour."
    ],
    [
     "Ibirenze ku rubura ruvunanye, ibirere bimeze nabi vyamye biburizamwo utwigoro tw´ubutabazi.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Ni yo mpamvu habayeho ibiza vyiswe ngo Ako mu nda k'i Delhi, Umuvumo wa Farawo, Ukwihora kwa Montezuma, n'ibindi nk'ivyo.",
     "Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends."
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: In addition, there are fewer time restrictions with the possibility of flexible working hours. (Bremer, 1998)",
     [
      "Vyongeye, habaye intambamyi nke z'umwanya igihe uba ushobora guhindura amasaha. (Bremer, 1998)"
     ]
    ],
    [
     "Say in Kirundi: Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death.",
     [
      "Kandi uretse n'ivyo, kunanirwa gukwiza ivyo bifise ingaruka mbi zikomeye: gukurana akabonge, gufungura nabi, kandi mu maherezo n'urupfu."
     ]
    ],
    [
     "Say in Kirundi: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "Ibirenze ku rubura ruvunanye, ibirere bimeze nabi vyamye biburizamwo utwigoro tw´ubutabazi."
     ]
    ],
    [
     "Say in Kirundi: Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends.",
     [
      "Ni yo mpamvu habayeho ibiza vyiswe ngo Ako mu nda k'i Delhi, Umuvumo wa Farawo, Ukwihora kwa Montezuma, n'ibindi nk'ivyo."
     ]
    ],
    [
     "Say in Kirundi: Moreover, top judge Evangelos Kalousis is imprisoned as he found guilty of corruption and degenerate behaviour.",
     [
      "Ku birenze no kuri ivyo, umucamanza mukuru Evangelos Kalousis arafunzwe kuko yasanzwe ahamwa n´icaha c´ukurya ibiturire n´ingendo itabereye."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Adding it up",
   "lines": [
    [
     "A",
     "Vyongeye, habaye intambamyi nke z'umwanya igihe uba ushobora guhindura amasaha. (Bremer, 1998)",
     "In addition, there are fewer time restrictions with the possibility of flexible working hours. (Bremer, 1998)"
    ],
    [
     "B",
     "Kandi uretse n'ivyo, kunanirwa gukwiza ivyo bifise ingaruka mbi zikomeye: gukurana akabonge, gufungura nabi, kandi mu maherezo n'urupfu.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "A",
     "Ibirenze ku rubura ruvunanye, ibirere bimeze nabi vyamye biburizamwo utwigoro tw´ubutabazi.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "B",
     "Ni yo mpamvu habayeho ibiza vyiswe ngo Ako mu nda k'i Delhi, Umuvumo wa Farawo, Ukwihora kwa Montezuma, n'ibindi nk'ivyo.",
     "Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends."
    ],
    [
     "A",
     "Ku birenze no kuri ivyo, umucamanza mukuru Evangelos Kalousis arafunzwe kuko yasanzwe ahamwa n´icaha c´ukurya ibiturire n´ingendo itabereye.",
     "Moreover, top judge Evangelos Kalousis is imprisoned as he found guilty of corruption and degenerate behaviour."
    ],
    [
     "B",
     "Urakoze.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What has been hampering rescue efforts?",
     "a": [
      "extreme weather conditions",
      "bad weather"
     ]
    },
    {
     "q": "What are the consequences of failure, according to B?",
     "a": [
      "growth depression, malnutrition and death"
     ]
    }
   ]
  },
  "text": {
   "title": "Kandi uretse n'ivyo: a short argument",
   "kind": "Opinion",
   "paras": [
    [
     "Ibirenze ku rubura ruvunanye, ibirere bimeze nabi vyamye biburizamwo utwigoro tw´ubutabazi. Vyongeye, habaye intambamyi nke z'umwanya igihe uba ushobora guhindura amasaha. (Bremer, 1998)",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts. In addition, there are fewer time restrictions with the possibility of flexible working hours. (Bremer, 1998)"
    ],
    [
     "Kandi uretse n'ivyo, kunanirwa gukwiza ivyo bifise ingaruka mbi zikomeye: gukurana akabonge, gufungura nabi, kandi mu maherezo n'urupfu. Ni yo mpamvu habayeho ibiza vyiswe ngo Ako mu nda k'i Delhi, Umuvumo wa Farawo, Ukwihora kwa Montezuma, n'ibindi nk'ivyo.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death. Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends."
    ],
    [
     "Ku birenze no kuri ivyo, umucamanza mukuru Evangelos Kalousis arafunzwe kuko yasanzwe ahamwa n´icaha c´ukurya ibiturire n´ingendo itabereye. Mubisanzwe zitanga umuyoboro urengana uri hejuru hamwe n'ibikorwa vyiza gusumba. Ziba zikoresha ibanga nico gituma bitoroshe kuzigirako amatohoza.",
     "Moreover, top judge Evangelos Kalousis is imprisoned as he found guilty of corruption and degenerate behaviour. They normally offer higher bandwidth and better quality of service. They are encrypted and thus harder to spy on."
    ]
   ],
   "qs": [
    {
     "q": "What does the first paragraph say about flexible hours?",
     "a": [
      "there are fewer time restrictions"
     ]
    },
    {
     "q": "What happened to judge Evangelos Kalousis?",
     "a": [
      "he is imprisoned",
      "he was found guilty of corruption"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short argument of about 80 to 150 words in Kirundi. State a point, add to it with vyongeye or kandi uretse n'ivyo, add a stronger point with ku birenze no kuri ivyo, and close with ni yo mpamvu. Use only forms you have met in this unit.",
   "sub": "A good answer adds at least two points with different connectors and ends with a conclusion introduced by ni yo mpamvu.",
   "use": [
    "vyongeye",
    "mpamvu"
   ],
   "model": [
    "Ibirenze ku rubura ruvunanye, ibirere bimeze nabi vyamye biburizamwo utwigoro tw´ubutabazi. Vyongeye, habaye intambamyi nke z'umwanya igihe uba ushobora guhindura amasaha. (Bremer, 1998) Kandi uretse n'ivyo, kunanirwa gukwiza ivyo bifise ingaruka mbi zikomeye: gukurana akabonge, gufungura nabi, kandi mu maherezo n'urupfu. Ni yo mpamvu habayeho ibiza vyiswe ngo Ako mu nda k'i Delhi, Umuvumo wa Farawo, Ukwihora kwa Montezuma, n'ibindi nk'ivyo.",
    "The model adds points with ibirenze ku, vyongeye and kandi uretse n'ivyo, then concludes with ni yo mpamvu."
   ]
  }
 }
]);
