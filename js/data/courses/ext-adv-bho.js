import { advBlock } from './_adv.js';

// Bhojpuri B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BHO = advBlock('bho', 25, [
 {
  "level": "A2",
  "title": "इ रास्ता बहुत पातर बा: describing people and places",
  "goal": "Describe a person, a village or a thing with adjectives such as पातर, निमन, भल and पुरान.",
  "can": [
   "Put an adjective before its noun: एगो निमन लइकी, भल आदमी, एगो पुरान मंदिर",
   "Say what a thing is like with … बहुत पातर बा and who a person is with … ह / हवन",
   "Use सुन्नर as an adverb: उ सुन्नर लिखेला"
  ],
  "words": [
   [
    "पातर",
    "thin; narrow",
    "adj",
    "pātar"
   ],
   [
    "निमन",
    "good",
    "adj",
    "niman"
   ],
   [
    "सुन्नर",
    "beautiful; beautifully",
    "adj",
    "sunnar"
   ],
   [
    "भल",
    "good, simple, decent (of a person)",
    "adj",
    "bhal"
   ],
   [
    "सुंदर",
    "beautiful",
    "adj",
    "sundar"
   ],
   [
    "पुरान",
    "old",
    "adj",
    "purān"
   ],
   [
    "आदमी",
    "man, person",
    "n",
    "ādmī"
   ],
   [
    "लइकी",
    "girl",
    "n",
    "laikī"
   ],
   [
    "रास्ता",
    "road, way",
    "n",
    "rāstā"
   ],
   [
    "गाँव",
    "village",
    "n",
    "gā̃v"
   ],
   [
    "नदी",
    "river",
    "n",
    "nadī"
   ],
   [
    "मंदिर",
    "temple",
    "n",
    "mandir"
   ],
   [
    "इयार",
    "friend",
    "n",
    "iyār"
   ],
   [
    "हित",
    "relative",
    "n",
    "hit"
   ]
  ],
  "grammar": {
   "title": "Describing with adjectives",
   "summary": "An adjective comes before its noun or at the end of the sentence before बा: इ रास्ता बहुत पातर बा (i rāstā bahut pātar bā — This road is very narrow).",
   "body": [
    "Bhojpuri puts the adjective before the noun it describes (WALS: Adjective-Noun), just as numerals and demonstratives come before the noun. So *a good girl* is **एगो निमन लइकी**: number word, adjective, noun — as in **मैरी एगो निमन लइकी हिअ।** (Mary is a good girl). In the same way **भल आदमी** is a simple, decent man: **उ भल आदमी हवन।**",
    "To say what something is like, put the adjective at the end and close the sentence with **बा** (is): **इ किताब बहुत पातर बा।** (This book is very thin). **बहुत** (very) goes straight before the adjective. Notice that **पातर** means *thin* for a book but *narrow* for a road: **इ रास्ता बहुत पातर बा।**",
    "When you say who someone *is* (a relative, a good person), the attested sentences use the identity forms of *to be* instead of बा: **ह** in an ordinary statement (**ऊ तोहार लइका ह।** He's your son), the respectful **हवन** for a man spoken of with respect (**टॉम हमार हित हवन।** Tom is my relative), and **हिअ** for a girl in **एमी एगो निमन लइकी हिअ।** (Emi is a good girl).",
    "Some adjectives also work as adverbs with no ending added: **उ सुन्नर लिखेला।** (He writes beautifully) — **सुन्नर** describes how he writes. **सुंदर** is the fuller spelling of the same word, used in the course for places: **ई सबसे सुंदर शहर ह जवन हम देखले बानी।** (This is the most beautiful city I have seen)."
   ],
   "ex": [
    [
     "इ रास्ता बहुत पातर बा।",
     "i rāstā bahut pātar bā. — This road is very narrow."
    ],
    [
     "इ किताब बहुत पातर बा।",
     "i kitāb bahut pātar bā. — This book is very thin."
    ],
    [
     "एमी एगो निमन लइकी हिअ।",
     "emī egō niman laikī hia. — Emi is a good girl."
    ],
    [
     "उ भल आदमी हवन।",
     "u bhal ādmī havan. — He is a simple man."
    ],
    [
     "उ सुन्नर लिखेला।",
     "u sunnar likhelā. — He writes beautifully."
    ],
    [
     "टॉम हमार हित हवन।",
     "ṭŏm hamār hit havan. — Tom is my relative."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: This road is very narrow.",
     [
      "इ रास्ता बहुत पातर बा।",
      "ई रास्ता बहुत पातर बा।"
     ]
    ],
    [
     "Say in Bhojpuri: This book is very thin.",
     [
      "इ किताब बहुत पातर बा।"
     ]
    ],
    [
     "Say in Bhojpuri: Mary is a good girl.",
     [
      "मैरी एगो निमन लइकी हिअ।"
     ]
    ],
    [
     "Say in Bhojpuri, respectfully: He is a simple man.",
     [
      "उ भल आदमी हवन।",
      "ऊ भल आदमी हवन।"
     ]
    ],
    [
     "Say in Bhojpuri: He writes beautifully.",
     [
      "उ सुन्नर लिखेला।",
      "ऊ सुन्नर लिखेला।"
     ]
    ],
    [
     "Say in Bhojpuri, respectfully: Tom is my relative.",
     [
      "टॉम हमार हित हवन।"
     ]
    ]
   ],
   "mistake": [
    "इ रास्ता पातर बहुत बा।",
    "इ रास्ता बहुत पातर बा।",
    "बहुत (very) comes directly before the adjective it strengthens."
   ]
  },
  "dialogue": {
   "title": "इयार के गाँव",
   "lines": [
    [
     "A",
     "तोहार इयार कहवां बाड़े?",
     "tohār iyār kahvā̃ bāṛe? — Where is your friend?"
    ],
    [
     "B",
     "ऊ अपना गाँव गइल बाड़े।",
     "ū apnā gā̃v gail bāṛe. — He has gone to his village."
    ],
    [
     "A",
     "उनकर गाँव कइसन बा?",
     "unkar gā̃v kaisan bā? — What is his village like?"
    ],
    [
     "B",
     "गाँव छोट बा, बाकिर बहुत सुंदर बा। एगो बड़ नदी भी बा।",
     "gā̃v choṭ bā, bākir bahut sundar bā. egō baṛ nadī bhī bā. — The village is small, but very beautiful. There is a big river too."
    ],
    [
     "A",
     "आ रास्ता?",
     "ā rāstā? — And the road?"
    ],
    [
     "B",
     "रास्ता बहुत पातर बा, बाकिर उहाँ के लोग बहुत निमन बाड़े।",
     "rāstā bahut pātar bā, bākir uhā̃ ke log bahut niman bāṛe. — The road is very narrow, but the people there are very good."
    ],
    [
     "A",
     "तोहार इयार कइसन आदमी हवन?",
     "tohār iyār kaisan ādmī havan? — What kind of man is your friend?"
    ],
    [
     "B",
     "ऊ बहुत भल आदमी हवन।",
     "ū bahut bhal ādmī havan. — He is a very decent man."
    ]
   ],
   "qs": [
    {
     "q": "Where has the friend gone?",
     "a": [
      "To his village",
      "his village"
     ]
    },
    {
     "q": "What is the road like?",
     "a": [
      "Very narrow",
      "narrow"
     ]
    },
    {
     "q": "What kind of man is the friend?",
     "a": [
      "A very decent man",
      "decent",
      "good"
     ]
    }
   ]
  },
  "text": {
   "title": "हमार गाँव",
   "kind": "Story",
   "paras": [
    [
     "हमार नाम सीमा ह। हमार गाँव एगो छोट गाँव ह। गाँव में एगो पुरान मंदिर बा।",
     "hamār nām sīmā ha. hamār gā̃v egō choṭ gā̃v ha. gā̃v meṃ egō purān mandir bā. — My name is Seema. My village is a small village. There is an old temple in the village."
    ],
    [
     "गाँव के लगे एगो बड़ नदी बा। नदी बहुत चौड़ी बा, बाकिर रास्ता बहुत पातर बा।",
     "gā̃v ke lage egō baṛ nadī bā. nadī bahut cauṛī bā, bākir rāstā bahut pātar bā. — Near the village there is a big river. The river is very wide, but the road is very narrow."
    ],
    [
     "हमार भाई एगो भल आदमी ह। ऊ किसान ह आ खेती करेला। हमार बहिन एगो निमन लइकी हिअ।",
     "hamār bhāī egō bhal ādmī ha. ū kisān ha ā khetī karelā. hamār bahin egō niman laikī hia. — My brother is a decent man. He is a farmer and does farming. My sister is a good girl."
    ]
   ],
   "qs": [
    {
     "q": "What is there in Seema's village?",
     "a": [
      "An old temple",
      "old temple"
     ]
    },
    {
     "q": "What is the river like?",
     "a": [
      "Very wide",
      "wide"
     ]
    },
    {
     "q": "What does her brother do?",
     "a": [
      "He is a farmer",
      "farming",
      "He farms"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your village or town and one person who lives there. Say what the place is like (small, beautiful, old, narrow roads) and what kind of person they are.",
   "sub": "A good answer names the place, uses adjectives both before nouns (एगो पुरान मंदिर) and at the end with बा (रास्ता बहुत पातर बा), and describes one person with ह or हवन.",
   "use": [
    "पुरान",
    "पातर",
    "भल"
   ],
   "model": [
    "हमार गाँव छोट बा, बाकिर बहुत सुंदर बा। गाँव में एगो पुरान मंदिर बा। गाँव के लगे एगो बड़ नदी बा। रास्ता बहुत पातर बा। टॉम हमार हित हवन। ऊ बहुत भल आदमी हवन।",
    "The model places adjectives both before nouns and before बा, and switches to the respectful हवन for a person."
   ]
  }
 },
 {
  "level": "B1",
  "title": "पिटमैन बतउनें कि …: reporting what was said",
  "goal": "Report what a person or an organisation said, using कहलस, कहने or बतउनें + कि, and attribute information with के कहला अनुसार.",
  "can": [
   "Report a statement with … कहलस कि … and … बतउनें कि …",
   "Keep the speaker's own tense after कि: … हालत ठीक ना होई",
   "Attribute information with … के कहला अनुसार"
  ],
  "words": [
   [
    "बतउनें",
    "told, stated (of a respected person)",
    "v",
    "bataunẽ"
   ],
   [
    "कहलस",
    "said",
    "v",
    "kahlas"
   ],
   [
    "कहने",
    "said (of a respected person)",
    "v",
    "kahne"
   ],
   [
    "सोचले",
    "thought",
    "v",
    "socle"
   ],
   [
    "के कहला अनुसार",
    "according to (what X says)",
    "phrase",
    "ke kahlā anusār"
   ],
   [
    "खबर",
    "news",
    "n",
    "khabar"
   ],
   [
    "पुलिस",
    "police",
    "n",
    "pulis"
   ],
   [
    "तूफान",
    "storm",
    "n",
    "tūphān"
   ],
   [
    "खतरा",
    "danger, threat",
    "n",
    "khatrā"
   ],
   [
    "हालत",
    "conditions, state",
    "n",
    "hālat"
   ],
   [
    "छानबीन",
    "investigation",
    "n",
    "chānbīn"
   ],
   [
    "निसानी",
    "sign, indication",
    "n",
    "nisānī"
   ],
   [
    "अबहिन",
    "at present, right now",
    "adv",
    "abahin"
   ]
  ],
  "grammar": {
   "title": "Reported speech with कि",
   "summary": "Put the speaker and the verb of saying first and the reported words after कि: पिटमैन बतउनें कि अगला हफ्ता से पहिले हालत ठीक ना होई (piṭmain bataunẽ ki aglā haftā se pahile hālat ṭhīk nā hoī — Pittman said that conditions would not improve before next week).",
   "body": [
    "Bhojpuri reports speech in two parts: the speaker with a verb of saying, then **कि** (that), then the reported words. **रसेल इहां तक कहले कि इ सिद्धांत वास्तव में तर्क से संबंधित नईखे।** (Even Russell said that this axiom did not really belong to logic). The verb of saying comes before the reported clause, while each clause on its own still ends in its verb (SOV).",
    "After **कि** the reported clause keeps the tense the speaker used. In **पिटमैन बतउनें कि अगला हफ्ता से पहिले हालत ठीक ना होई।** the verb **होई** is the future (*will be*), even though English says *would*. Likewise **अमेरिका के नौसेना भी कहलसि ह कि ऊ घटना के छानबीन करता।** keeps the present **करता** (*is investigating*).",
    "The verb of saying appears in several forms. In the attested sentences **कहलस / कहलसि** is used with the police or the navy, while named people mentioned with respect take **कहले, कहने** or **बतउनें**: **उ कहने कि कुछ हफ्ते पहले जुड़वां लड़कि लुलु आउर नाना क जन्म भयल रहे।** Thoughts are reported the same way: **उनकर दोस्त, जेकरा में से कुछ उनका नापसंद करत रहलन ह, सोचले कि उ गलती कर रहल बिया।**",
    "To attribute information without a कि-clause, use **X के कहला अनुसार** (according to what X says): **नेशनल हरिकेन सेंटर (NHC) के कहला अनुसार अबहिन ए तूफान से जमीन पर कउनो खतरा नइखे।** A present-tense verb of saying is also possible: **पैसिफिक सुनामी चेतावनी केंद्र कहsता कि सुनामी आवे के भी कौनो निसानी नइखे मिलल।** (the centre says that …)."
   ],
   "ex": [
    [
     "पिटमैन बतउनें कि अगला हफ्ता से पहिले हालत ठीक ना होई.",
     "piṭmain bataunẽ ki aglā haftā se pahile hālat ṭhīk nā hoī. — Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "अमेरिका के नौसेना भी कहलसि ह कि ऊ घटना के छानबीन करता.",
     "amerikā ke nausenā bhī kahlasi ha ki ū ghaṭnā ke chānbīn kartā. — The US Navy also said they were investigating the incident."
    ],
    [
     "रसेल इहां तक कहले कि इ सिद्धांत वास्तव में तर्क से संबंधित नईखे.",
     "rasel ihā̃ tak kahle ki i siddhānt vāstav meṃ tark se sambandhit naīkhe. — Even Russell said that this axiom did not really belong to logic."
    ],
    [
     "नेशनल हरिकेन सेंटर (NHC) के कहला अनुसार अबहिन ए तूफान से जमीन पर कउनो खतरा नइखे.",
     "neśanal hariken seṇṭar (NHC) ke kahlā anusār abahin e tūphān se jamīn par kauno khatrā naikhe. — The National Hurricane Center (NHC) says that at this point the storm poses no threat to land."
    ],
    [
     "उनकर दोस्त, जेकरा में से कुछ उनका नापसंद करत रहलन ह, सोचले कि उ गलती कर रहल बिया.",
     "unkar dost, jekrā meṃ se kuch unkā nāpasand karat rahlan ha, socle ki u galtī kar rahal biyā. — Her friends, some of whom openly disliked him, thought she was making a mistake."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: Pittman said that conditions would not improve before next week.",
     [
      "पिटमैन बतउनें कि अगला हफ्ता से पहिले हालत ठीक ना होई।"
     ]
    ],
    [
     "Say in Bhojpuri: The US Navy also said they were investigating the incident.",
     [
      "अमेरिका के नौसेना भी कहलसि ह कि ऊ घटना के छानबीन करता।"
     ]
    ],
    [
     "Say in Bhojpuri: The police said that there is no danger at present.",
     [
      "पुलिस कहलस कि अबहिन कउनो खतरा नइखे।"
     ]
    ],
    [
     "Say in Bhojpuri: Even Russell said that this axiom did not really belong to logic.",
     [
      "रसेल इहां तक कहले कि इ सिद्धांत वास्तव में तर्क से संबंधित नईखे।"
     ]
    ],
    [
     "Say in Bhojpuri: According to the National Hurricane Center (NHC), at present the storm poses no threat to land.",
     [
      "नेशनल हरिकेन सेंटर (NHC) के कहला अनुसार अबहिन ए तूफान से जमीन पर कउनो खतरा नइखे।"
     ]
    ]
   ],
   "mistake": [
    "पुलिस कहलस अबहिन कउनो खतरा नइखे कि।",
    "पुलिस कहलस कि अबहिन कउनो खतरा नइखे।",
    "कि opens the reported clause: it comes straight after the verb of saying, not at the end."
   ]
  },
  "dialogue": {
   "title": "तूफान के खबर",
   "lines": [
    [
     "A",
     "तूफान के बारे में का खबर बा?",
     "tūphān ke bāre meṃ kā khabar bā? — What news is there about the storm?"
    ],
    [
     "B",
     "नेशनल हरिकेन सेंटर (NHC) के कहला अनुसार अबहिन ए तूफान से जमीन पर कउनो खतरा नइखे।",
     "neśanal hariken seṇṭar (NHC) ke kahlā anusār abahin e tūphān se jamīn par kauno khatrā naikhe. — According to the National Hurricane Center (NHC), at present the storm poses no threat to land."
    ],
    [
     "A",
     "पुलिस का कहलस?",
     "pulis kā kahlas? — What did the police say?"
    ],
    [
     "B",
     "पुलिस कहलस कि अबहिन कउनो खतरा नइखे।",
     "pulis kahlas ki abahin kauno khatrā naikhe. — The police said that there is no danger at present."
    ],
    [
     "A",
     "आ पिटमैन का बतउनें?",
     "ā piṭmain kā bataunẽ? — And what did Pittman say?"
    ],
    [
     "B",
     "पिटमैन बतउनें कि अगला हफ्ता से पहिले हालत ठीक ना होई।",
     "piṭmain bataunẽ ki aglā haftā se pahile hālat ṭhīk nā hoī. — Pittman said that conditions would not improve before next week."
    ],
    [
     "A",
     "त हमनी के घर पर रहे के चाहीं।",
     "t hamnī ke ghar par rahe ke cāhī̃. — Then we should stay at home."
    ]
   ],
   "qs": [
    {
     "q": "What did the police say?",
     "a": [
      "There is no danger at present",
      "no danger"
     ]
    },
    {
     "q": "What did Pittman say?",
     "a": [
      "Conditions would not improve before next week",
      "not before next week"
     ]
    }
   ]
  },
  "text": {
   "title": "मौसम के खबर",
   "kind": "Article",
   "paras": [
    [
     "हई तूफ़ान केप वर्डे द्वीप के पश्चिम में 645 मील (1040 किमी) दूर बा, अउरी मौसम पूर्वानुमान में कहल गइल बा कि जमीनी इलाका पर पहुंचे से पहिले एकरा तितर-बितर होखे के संभावना बा.",
     "haī tūfān kep varḍe dvīp ke paścim meṃ 645 mīl (1040 kimī) dūr bā, aurī mausam pūrvānumān meṃ kahal gail bā ki jamīnī ilākā par pahuṃce se pahile ekrā titar-bitar hokhe ke sambhāvnā bā. — The storm, about 645 miles (1040 km) west of the Cape Verde islands, is likely to dissipate before reaching any land areas, forecasters say."
    ],
    [
     "नेशनल हरिकेन सेंटर (NHC) के कहला अनुसार अबहिन ए तूफान से जमीन पर कउनो खतरा नइखे. पैसिफिक सुनामी चेतावनी केंद्र कहsता कि सुनामी आवे के भी कौनो निसानी नइखे मिलल.",
     "neśanal hariken seṇṭar (NHC) ke kahlā anusār abahin e tūphān se jamīn par kauno khatrā naikhe. paisiphik sunāmī cetāvnī kendra kahtā ki sunāmī āve ke bhī kauno nisānī naikhe milal. — The National Hurricane Center (NHC) says that at this point the storm poses no threat to land. The Pacific Tsunami Warning Center also said that there was no tsunami indication."
    ],
    [
     "पिटमैन बतउनें कि अगला हफ्ता से पहिले हालत ठीक ना होई. एही से लोग के घर पर रहे के चाहीं.",
     "piṭmain bataunẽ ki aglā haftā se pahile hālat ṭhīk nā hoī. ehī se log ke ghar par rahe ke cāhī̃. — Pittman said that conditions would not improve before next week. That is why people should stay at home."
    ]
   ],
   "qs": [
    {
     "q": "How far is the storm from the Cape Verde islands?",
     "a": [
      "About 645 miles",
      "1040 km",
      "645 miles"
     ]
    },
    {
     "q": "Was there any sign of a tsunami?",
     "a": [
      "No",
      "No sign"
     ]
    },
    {
     "q": "Why should people stay at home?",
     "a": [
      "Conditions will not improve before next week",
      "because conditions won't improve"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "हम देखले बानी: experiences and results",
  "goal": "Say what you have done or seen, what has changed since then, and that something has not happened yet.",
  "can": [
   "Say what someone has done with the perfect: देखले बानी, कइले बाड़े",
   "Describe a change that still holds: बदल गइल बा, बढ़ल बा, with तब से",
   "Ask Have you ever …? with कबो and answer not yet with अबहीं ले ना"
  ],
  "words": [
   [
    "देखले",
    "seen (perfect participle)",
    "v",
    "dekhle"
   ],
   [
    "कबो",
    "ever",
    "adv",
    "kabo"
   ],
   [
    "तब से",
    "since then",
    "phrase",
    "tab se"
   ],
   [
    "अबहीं ले",
    "until now, yet",
    "phrase",
    "abahī̃ le"
   ],
   [
    "बदल गइल",
    "changed",
    "v",
    "badal gail"
   ],
   [
    "बढ़ल",
    "grown, increased",
    "v",
    "baṛhal"
   ],
   [
    "बिला गईल",
    "was lost, vanished",
    "v",
    "bilā gaīl"
   ],
   [
    "सपना",
    "dream",
    "n",
    "sapnā"
   ],
   [
    "घुमले",
    "travelled around",
    "v",
    "ghumle"
   ],
   [
    "दृष्टिकोण",
    "point of view, approach",
    "n",
    "dr̥ṣṭikoṇ"
   ],
   [
    "बनारस",
    "Varanasi",
    "n",
    "banāras"
   ],
   [
    "गंगा",
    "the Ganges",
    "n",
    "gaṅgā"
   ],
   [
    "घाट",
    "riverside steps",
    "n",
    "ghāṭ"
   ]
  ],
  "grammar": {
   "title": "The perfect: what has happened",
   "summary": "Use the participle in -ले with बानी or बाड़े for what someone has done: हम गंगा के घाट देखले बानी (ham gaṅgā ke ghāṭ dekhle bānī — I have seen the ghats of the Ganges).",
   "body": [
    "For something someone has done that still counts now, Bhojpuri uses a participle in **-ले** followed by the present of *to be*: **देखले बानी** (I have seen), **कइले बाड़े** (he has done). The attested sentence **फ्रैंक जैक्सन एह दृष्टिकोण के बचाव कइले बाड़े।** means *This view has been defended by Frank Jackson* — literally *Frank Jackson has defended this view*.",
    "For a change that has happened and is still true, the attested sentences use the **-ल** participle, or **गइल**, with **बा**: **ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा।** (Since then, China's economy has grown 90 times) and **उ तब से मानक दृष्टिकोण में बदल गइल बा।** (They have since shifted to the standard approach). **तब से** and **ओकारे बाद से** (since then) go naturally with this form.",
    "To ask about experience, add **कबो** (ever): **रउआ कबो बनारस गइल बानी?** In the course dialogue at the doctor's, *Have you taken any medicine?* is **कवनो दवाई खइनी हँ?**, and the answer *No, not yet* is **ना, अबहीं ले ना।**",
    "When the result belongs to an earlier past, the past of *to be* replaces बानी/बा: **ग्लोब बनावे के पहिले बेहैम बहुते घुमले रहलन।** (Before constructing the globe, Behaim had travelled extensively) and **हम सपना में भी ना सोचले रहनी हा कि एकरा फिल्म में देखावल जाई।** (I never dreamed it would be shown in the movie)."
   ],
   "ex": [
    [
     "फ्रैंक जैक्सन एह दृष्टिकोण के बचाव कइले बाड़े.",
     "phraiṅk jaiksan eh dr̥ṣṭikoṇ ke bacāv kaile bāṛe. — This view has been defended by Frank Jackson."
    ],
    [
     "ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा.",
     "okāre bād se, cīn ke arthvyavasthā 90 gunā baṛhal bā. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "उ तब से मानक दृष्टिकोण में बदल गइल बा.",
     "u tab se mānak dr̥ṣṭikoṇ meṃ badal gail bā. — They have since shifted to the standard approach."
    ],
    [
     "ओ लोग के काम अउर लिखल पूरा तरह से बिला गईल बा.",
     "o log ke kām aur likhal pūrā tarah se bilā gaīl bā. — Their work and writing has been almost entirely lost."
    ],
    [
     "ग्लोब बनावे के पहिले बेहैम बहुते घुमले रहलन.",
     "glob banāve ke pahile behaim bahute ghumle rahlan. — Before constructing the globe, Behaim had traveled extensively."
    ],
    [
     "हम सपना में भी ना सोचले रहनी हा कि एकरा फिल्म में देखावल जाई.",
     "ham sapnā meṃ bhī nā socle rahnī hā ki ekrā philm meṃ dekhāval jāī. — I never dreamed it would be shown in the movie."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: Since then, China's economy has grown 90 times.",
     [
      "ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा।"
     ]
    ],
    [
     "Say in Bhojpuri: They have since shifted to the standard approach.",
     [
      "उ तब से मानक दृष्टिकोण में बदल गइल बा।"
     ]
    ],
    [
     "Say in Bhojpuri: Before constructing the globe, Behaim had travelled extensively.",
     [
      "ग्लोब बनावे के पहिले बेहैम बहुते घुमले रहलन।"
     ]
    ],
    [
     "Answer in Bhojpuri: No, not yet.",
     [
      "ना, अबहीं ले ना।"
     ]
    ],
    [
     "Ask in Bhojpuri, respectfully: Have you ever been to Varanasi?",
     [
      "रउआ कबो बनारस गइल बानी?"
     ]
    ],
    [
     "Say in Bhojpuri: I have seen the ghats of the Ganges.",
     [
      "हम गंगा के घाट देखले बानी।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "बनारस के यात्रा",
   "lines": [
    [
     "A",
     "रउआ कबो बनारस गइल बानी?",
     "rauā kabo banāras gail bānī? — Have you ever been to Varanasi?"
    ],
    [
     "B",
     "हँ, हम दू बेर गइल बानी।",
     "hã, ham dū ber gail bānī. — Yes, I have been twice."
    ],
    [
     "A",
     "उहाँ का देखनी?",
     "uhā̃ kā dekhnī? — What did you see there?"
    ],
    [
     "B",
     "हम गंगा के घाट देखले बानी। ई सबसे सुंदर शहर ह जवन हम देखले बानी।",
     "ham gaṅgā ke ghāṭ dekhle bānī. ī sabse sundar śahar ha javan ham dekhle bānī. — I have seen the ghats of the Ganges. It is the most beautiful city I have seen."
    ],
    [
     "A",
     "शहर बदल गइल बा का?",
     "śahar badal gail bā kā? — Has the city changed?"
    ],
    [
     "B",
     "हँ, तब से बहुत बदल गइल बा।",
     "hã, tab se bahut badal gail bā. — Yes, it has changed a lot since then."
    ],
    [
     "A",
     "बनारस में लिट्टी खइनी हँ?",
     "banāras meṃ liṭṭī khainī hã? — Have you eaten litti in Varanasi?"
    ],
    [
     "B",
     "ना, अबहीं ले ना।",
     "nā, abahī̃ le nā. — No, not yet."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Varanasi?",
     "a": [
      "Twice",
      "two times"
     ]
    },
    {
     "q": "Has B eaten litti in Varanasi?",
     "a": [
      "No, not yet",
      "Not yet",
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "पहिले, ओकरा बाद, जब … त: telling events in order",
  "goal": "Tell a short story or describe your day in order, using पहिले, ओकरा बाद, जब … त, तक and अंत में.",
  "can": [
   "Order events with पहिले, ओकरा बाद and अंत में",
   "Link two events with जब … त / जब … तब",
   "Say before, after and until with के पहिले, के बाद and तक / ले"
  ],
  "words": [
   [
    "जब",
    "when",
    "conj",
    "jab"
   ],
   [
    "तब",
    "then",
    "adv",
    "tab"
   ],
   [
    "पहिले",
    "first; before",
    "adv",
    "pahile"
   ],
   [
    "ओकरा बाद",
    "after that",
    "phrase",
    "okrā bād"
   ],
   [
    "के पहिले",
    "before (postposition)",
    "prep",
    "ke pahile"
   ],
   [
    "के बाद",
    "after (postposition)",
    "prep",
    "ke bād"
   ],
   [
    "तक",
    "until",
    "prep",
    "tak"
   ],
   [
    "अंत में",
    "finally, in the end",
    "phrase",
    "ant meṃ"
   ],
   [
    "पहुंचने",
    "arrived (of a respected person)",
    "v",
    "pahuṃcne"
   ],
   [
    "धमाका",
    "explosion",
    "n",
    "dhamākā"
   ],
   [
    "टूटल",
    "broke",
    "v",
    "ṭūṭal"
   ],
   [
    "साँझ",
    "evening",
    "n",
    "sā̃jh"
   ],
   [
    "चिट्ठी",
    "letter",
    "n",
    "ciṭṭhī"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Link two past events with जब … त: जब अधिकारी ओइजु पहुंचने त इमारत में धमाका हो गइल (jab adhikārī oiju pahuṃcne t imārat meṃ dhamākā ho gail — When the official arrived, the apartment exploded).",
   "body": [
    "**जब … त** (or **जब … तब**) joins two events: the **जब** clause sets the moment and the **त / तब** clause says what happened then. **जब अधिकारी ओइजु पहुंचने त इमारत में धमाका हो गइल।** (When the official arrived, the apartment exploded) and **जब उ 14 साल के रही तब निल्सन के पिताजी के मौत भ गइल।** (Nielsen's father died when she was fourteen).",
    "*Before* and *after* are postpositions placed after what they govern, as WALS records for Bhojpuri: **के पहिले** follows a verb in **-े** (**ग्लोब बनावे के पहिले**, before constructing the globe) and **के बाद** follows a noun: **पिकेट जूनियर के 2009 के हंगरी में भइल ग्रां प्री रेस के बाद बर्खास्त कर देहल गइल।** (Piquet Jr. was sacked after the 2009 Hungarian Grand Prix).",
    "*Until* is **तक** or **ले**: **ध्वनि सिनेमा के प्रारंभ होए तक उ जर्मन सिनेमा में काम कइलीं।** (She worked in German films until the start of sound movies) and **ऊ 1945 में ओकरे साथे जुड़ने आ 1958 ले रहने।** (He joined them in 1945 and stayed until 1958).",
    "For a chain of events, start with **पहिले** (first), continue with **ओकरा बाद** (after that) and close with **अंत में** (finally): **अंत में एगो सीसा टूटल आ लोग खिड़की के राहें बहरा निकले लागल।** (Finally a pane broke and people started to get out by the window). With **हम** the past verb ends in **-नी**: **गइनी, खइनी, देखनी, सुननी, लिखनी**."
   ],
   "ex": [
    [
     "जब अधिकारी ओइजु पहुंचने त इमारत में धमाका हो गइल.",
     "jab adhikārī oiju pahuṃcne t imārat meṃ dhamākā ho gail. — When the official arrived, the apartment exploded."
    ],
    [
     "जब उ 14 साल के रही तब निल्सन के पिताजी के मौत भ गइल.",
     "jab u 14 sāl ke rahī tab nilsan ke pitājī ke maut bha gail. — Nielsen's father died when she was fourteen years old."
    ],
    [
     "ऊ 1945 में ओकरे साथे जुड़ने आ 1958 ले रहने.",
     "ū 1945 meṃ okre sāthe juṛne ā 1958 le rahne. — He joined them in 1945 and stayed until 1958."
    ],
    [
     "ध्वनि सिनेमा के प्रारंभ होए तक उ जर्मन सिनेमा में काम कइलीं.",
     "dhvani sinemā ke prārambh hoe tak u jarman sinemā meṃ kām kailī̃. — She worked in German films until the start of sound movies."
    ],
    [
     "पिकेट जूनियर के 2009 के हंगरी में भइल ग्रां प्री रेस के बाद बर्खास्त कर देहल गइल.",
     "piket jūniyar ke 2009 ke haṅgrī meṃ bhail grā̃ prī res ke bād barkhāst kar dehal gail. — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: When the official arrived, the apartment exploded.",
     [
      "जब अधिकारी ओइजु पहुंचने त इमारत में धमाका हो गइल।"
     ]
    ],
    [
     "Say in Bhojpuri: He joined them in 1945 and stayed until 1958.",
     [
      "ऊ 1945 में ओकरे साथे जुड़ने आ 1958 ले रहने।"
     ]
    ],
    [
     "Say in Bhojpuri: She worked in German films until the start of sound movies.",
     [
      "ध्वनि सिनेमा के प्रारंभ होए तक उ जर्मन सिनेमा में काम कइलीं।"
     ]
    ],
    [
     "Say in Bhojpuri: First I ate, after that I went to the office by bus.",
     [
      "पहिले हम खाना खइनी, ओकरा बाद बस से दफ्तर गइनी।"
     ]
    ],
    [
     "Say in Bhojpuri: When I went to the office, it was raining.",
     [
      "जब हम दफ्तर गइनी त बरखा होत रहे।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "काल्ह के दिन",
   "lines": [
    [
     "A",
     "काल्ह का भइल?",
     "kālh kā bhail? — What happened yesterday?"
    ],
    [
     "B",
     "पहिले हम खाना खइनी, ओकरा बाद बस से दफ्तर गइनी।",
     "pahile ham khānā khainī, okrā bād bas se daftar gainī. — First I ate, after that I went to the office by bus."
    ],
    [
     "A",
     "जब रउआ दफ्तर गइनी त का भइल?",
     "jab rauā daftar gainī t kā bhail? — What happened when you went to the office?"
    ],
    [
     "B",
     "जब हम दफ्तर गइनी त बरखा होत रहे।",
     "jab ham daftar gainī t barkhā hot rahe. — When I went to the office, it was raining."
    ],
    [
     "A",
     "आ साँझ के?",
     "ā sā̃jh ke? — And in the evening?"
    ],
    [
     "B",
     "साँझ के हम गाना सुननी आ चिट्ठी लिखनी।",
     "sā̃jh ke ham gānā sunnī ā ciṭṭhī likhnī. — In the evening I listened to songs and wrote a letter."
    ],
    [
     "A",
     "ओकरा बाद?",
     "okrā bād? — After that?"
    ],
    [
     "B",
     "अंत में हम सिनेमा देखनी।",
     "ant meṃ ham sinemā dekhnī. — Finally I watched a film."
    ]
   ],
   "qs": [
    {
     "q": "How did B go to the office?",
     "a": [
      "By bus",
      "bus"
     ]
    },
    {
     "q": "What was the weather when B went to the office?",
     "a": [
      "It was raining",
      "raining",
      "rain"
     ]
    },
    {
     "q": "What did B do last?",
     "a": [
      "Watched a film",
      "watched a movie",
      "film"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe yesterday in order: what you did first, what happened when you went somewhere, what you did in the evening and how the day ended.",
   "sub": "A good answer orders at least four events with पहिले, ओकरा बाद and अंत में, uses one जब … त sentence, and keeps the हम past forms in -नी.",
   "use": [
    "पहिले",
    "अंत में",
    "जब"
   ],
   "model": [
    "काल्ह पहिले हम खाना खइनी। ओकरा बाद हम बस से दफ्तर गइनी। जब हम दफ्तर गइनी त बरखा होत रहे। साँझ के हम गाना सुननी आ चिट्ठी लिखनी। अंत में हम सिनेमा देखनी।",
    "The model moves clearly from first to last with पहिले, ओकरा बाद and अंत में and anchors one moment with जब … त."
   ]
  }
 },
 {
  "level": "B1",
  "title": "करे के चाहीं, कर सकेलीं: advice, ability and no need",
  "goal": "Give advice with … करे के चाहीं, say what is possible with सकेला / सकेलीं, and say something is not necessary with … गरज नइखे.",
  "can": [
   "Advise with verb + के चाहीं and insist with verb + के होइ",
   "Say what someone can do with सकेला and the respectful सकेलीं",
   "Say there is no need with … के गरज नइखे and ई जरूरी नइखे"
  ],
  "words": [
   [
    "चाहीं",
    "should (after a verb in -े के)",
    "v",
    "cāhī̃"
   ],
   [
    "सकेला",
    "can, is able to",
    "v",
    "sakelā"
   ],
   [
    "सकेलीं",
    "(you, respectful) can",
    "v",
    "sakelī̃"
   ],
   [
    "गरज",
    "need",
    "n",
    "garaj"
   ],
   [
    "जरूरी",
    "necessary",
    "adj",
    "jarūrī"
   ],
   [
    "ध्यान से",
    "carefully",
    "adv",
    "dhyān se"
   ],
   [
    "चुने",
    "to choose (in चुने के)",
    "v",
    "cune"
   ],
   [
    "सीधे",
    "directly",
    "adv",
    "sīdhe"
   ],
   [
    "फोन",
    "telephone",
    "n",
    "phon"
   ],
   [
    "बुक",
    "book (a ticket)",
    "v",
    "buk"
   ],
   [
    "एयरलाइन",
    "airline",
    "n",
    "eyarlāin"
   ],
   [
    "नाव",
    "boat",
    "n",
    "nāv"
   ],
   [
    "वायरस",
    "virus",
    "n",
    "vāyras"
   ]
  ],
  "grammar": {
   "title": "Should, can and needn't",
   "summary": "Advice is the verb in -े + के चाहीं: रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही (rauā āpan frīkvenṭ phlāyar eyarlāin dhyān se cune ke cāhī — You should choose your frequent-flyer airline carefully).",
   "body": [
    "Advice (*should*) is the verb in **-े**, then **के**, then **चाहीं / चाही**: **रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।** With no person named, the same frame states a general rule: **भौगोलिक अक्षांशन के परयोग धियान से करे के चाहीं।** (Geographic latitude must be used with care).",
    "A firmer *must* uses **के होइ** instead: **कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।** (In all cases, you must book by phone directly with the airline). Compare the obligation you already know, **हमरा जाए के बा** (I have to go).",
    "Ability and possibility use the verb stem + **सकेला**: **वायरस कई तरह से फईल सकेला।** (Viruses can spread in many ways). Speaking to **रउआ**, the form is **सकेलीं**: **शो चालू होवे से पहिले रउआ पिरामिडन के शांति से अनहारे में देख सकेलीं।** (You can see the pyramids in the dark and in silence before the show begins).",
    "To say something is *not necessary*, use **… के गरज नइखे** or **… ई जरूरी नइखे**: **टॉम के सोमार का ऑफिस अइला के गरज नइखे।** (Tom doesn't need to come into the office on Monday) and **द्वीपसमूह आ झील में रउआ लगे नाव रहो, ई जरूरी नइखे।** (In the archipelagos and lakes you do not necessarily need a yacht)."
   ],
   "ex": [
    [
     "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।",
     "rauā āpan frīkvenṭ phlāyar eyarlāin dhyān se cune ke cāhī. — You should choose your Frequent Flyer airline carefully."
    ],
    [
     "कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।",
     "kaunõ bhī māmlan meṃ, rauā eyarlāin meṃ sīdhe phon karke buk kare ke hoi. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "वायरस कई तरह से फईल सकेला.",
     "vāyras kaī tarah se phaīl sakelā. — Viruses can spread in many ways."
    ],
    [
     "शो चालू होवे से पहिले रउआ पिरामिडन के शांति से अनहारे में देख सकेलीं।",
     "śo cālū hove se pahile rauā pirāmiḍan ke śānti se anhāre meṃ dekh sakelī̃. — You can see the pyramids in the dark and in silence before the show begins."
    ],
    [
     "टॉम के सोमार का ऑफिस अइला के गरज नइखे।",
     "ṭŏm ke somār kā ŏphis ailā ke garaj naikhe. — Tom doesn't need to come into the office on Monday."
    ],
    [
     "द्वीपसमूह आ झील में रउआ लगे नाव रहो, ई जरूरी नइखे.",
     "dvīpsamūh ā jhīl meṃ rauā lage nāv raho, ī jarūrī naikhe. — In the archipelagos and lakes you do not necessarily need a yacht."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: You should choose your frequent-flyer airline carefully.",
     [
      "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।"
     ]
    ],
    [
     "Say in Bhojpuri: In all cases, you must book by phone directly with the airline.",
     [
      "कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।"
     ]
    ],
    [
     "Say in Bhojpuri: Viruses can spread in many ways.",
     [
      "वायरस कई तरह से फईल सकेला।"
     ]
    ],
    [
     "Say in Bhojpuri: Tom doesn't need to come into the office on Monday.",
     [
      "टॉम के सोमार का ऑफिस अइला के गरज नइखे।"
     ]
    ],
    [
     "Say in Bhojpuri, respectfully: Yes, you can book online too.",
     [
      "हँ, रउआ ऑनलाइन भी बुक कर सकेलीं।"
     ]
    ],
    [
     "Say in Bhojpuri: No, there is no need to go in the morning.",
     [
      "ना, भोरे जाए के गरज नइखे।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "यात्रा के तइयारी",
   "lines": [
    [
     "A",
     "हम दिल्ली जाए चाहत बानी। का करे के चाहीं?",
     "ham dillī jāe cāhat bānī. kā kare ke cāhī̃? — I want to go to Delhi. What should I do?"
    ],
    [
     "B",
     "रउआ एयरलाइन ध्यान से चुने के चाहीं।",
     "rauā eyarlāin dhyān se cune ke cāhī̃. — You should choose the airline carefully."
    ],
    [
     "A",
     "का हम ऑनलाइन बुक कर सकीला?",
     "kā ham ŏnlāin buk kar sakīlā? — Can I book online?"
    ],
    [
     "B",
     "हँ, रउआ ऑनलाइन भी बुक कर सकेलीं।",
     "hã, rauā ŏnlāin bhī buk kar sakelī̃. — Yes, you can book online too."
    ],
    [
     "A",
     "का हमरा भोरे जाए के बा?",
     "kā hamrā bhore jāe ke bā? — Do I have to go in the morning?"
    ],
    [
     "B",
     "ना, भोरे जाए के गरज नइखे।",
     "nā, bhore jāe ke garaj naikhe. — No, there is no need to go in the morning."
    ],
    [
     "A",
     "धन्यवाद! हम फोन करके बुक करब।",
     "dhanyavād! ham phon karke buk karab. — Thanks! I will book by phone."
    ]
   ],
   "qs": [
    {
     "q": "Where does A want to go?",
     "a": [
      "To Delhi",
      "Delhi"
     ]
    },
    {
     "q": "Does A have to go in the morning?",
     "a": [
      "No",
      "No need"
     ]
    },
    {
     "q": "How will A book in the end?",
     "a": [
      "By phone",
      "phone"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "बोलल जाले, बनावल गइल: the passive",
  "goal": "Say what is generally done, what was done and what can or cannot be done, using the participle with जाला, गइल and जा सकेला.",
  "can": [
   "State general facts with the passive: फ्रांस में फ्रेंच बोलल जाले",
   "Report a past or completed action with … गइल / … गइल बा",
   "Say what can or cannot be done with … (ना) … जा सकेला and name the doer with द्वारा"
  ],
  "words": [
   [
    "बोलल जाले",
    "is spoken",
    "v",
    "bolal jāle"
   ],
   [
    "मनावल जाला",
    "is celebrated",
    "v",
    "manāval jālā"
   ],
   [
    "पकावल जाला",
    "is cooked",
    "v",
    "pakāval jālā"
   ],
   [
    "लिखल जाला",
    "is written",
    "v",
    "likhal jālā"
   ],
   [
    "बनावल गइल",
    "was made, was set up",
    "v",
    "banāval gail"
   ],
   [
    "चुनल गइल",
    "was chosen, was voted",
    "v",
    "cunal gail"
   ],
   [
    "खरीदल",
    "bought (participle)",
    "v",
    "kharīdal"
   ],
   [
    "द्वारा",
    "by (the doer)",
    "prep",
    "dvārā"
   ],
   [
    "भाषा",
    "language",
    "n",
    "bhāṣā"
   ],
   [
    "भोजपुरी",
    "Bhojpuri",
    "n",
    "bhojpurī"
   ],
   [
    "बिहार",
    "Bihar",
    "n",
    "bihār"
   ],
   [
    "परब",
    "festival",
    "n",
    "parab"
   ],
   [
    "सम्मानित",
    "honoured",
    "adj",
    "sammānit"
   ]
  ],
  "grammar": {
   "title": "The passive: participle + जाला / गइल",
   "summary": "The passive is the -ल participle with a form of जाइल: फ्रांस में फ्रेंच बोलल जाले (phrāns meṃ phrenc bolal jāle — French is spoken in France).",
   "body": [
    "The Bhojpuri passive is built from the **-ल** participle (**बोलल, लिखल, बनावल, पकावल**) followed by a form of **जा-** (go). For something that is generally done, use **जाला / जाले**: **फ्रांस में फ्रेंच बोलल जाले।** (French is spoken in France), **हंगी मील जमीन में एगो गर्म गड्ढा में पकावल जाला।** (A Hangi meal is cooked in a hot pit in the ground).",
    "For one event in the past use **गइल**, and **गइल बा** when the result still holds: **1995 में उनुके पार्टिज़न के इतिहास में सबसे बढ़िया खिलाड़ी चुनल गइल।** (In 1995 he was voted the best player in Partizan's history) versus **जांच-पड़ताल खातिर एगो पूछताछ कमेटी बनावल गइल बा।** (An inquiry has been established to investigate). **1971 में उनका अकादमी आनरेरी अवार्ड से सम्मानित कइल गइल** shows the same pattern with **कइल**.",
    "Add **सकेला** for *can be done*, with the negative placed before the participle (WALS: NegV): **अंतर्राष्ट्रीय रोक के कारण नया हवाई जहाज नाहीं खरीदल जा सकेला।** (International sanctions have meant that new aircraft cannot be purchased). When the doer is named it takes **द्वारा**: **रात के स्लीपर ट्रेन में, कंडक्टर द्वारा पासपोर्ट एकत्र कईल जा सकेला, ताकि राउर नींद बाधित ना होखे।**",
    "A habitual passive in the past uses **जात रहे**: **जर्मनी के पनडुब्बियन के यू-बोट काहल जात रहे।** (German submarines were called U-Boats). A passive question just adds **का** at the end: **मेक्सिको में स्पैनिश बोलल जाले का?** (Is Spanish spoken in Mexico?)."
   ],
   "ex": [
    [
     "फ्रांस में फ्रेंच बोलल जाले।",
     "phrāns meṃ phrenc bolal jāle. — French is spoken in France."
    ],
    [
     "हंगी मील जमीन में एगो गर्म गड्ढा में पकावल जाला.",
     "haṅgī mīl jamīn meṃ egō garm gaḍḍhā meṃ pakāval jālā. — A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "जांच-पड़ताल खातिर एगो पूछताछ कमेटी बनावल गइल बा.",
     "jā̃c-paṛtāl khātir egō pūchtāch kameṭī banāval gail bā. — An inquiry was established to investigate."
    ],
    [
     "1995 में उनुके पार्टिज़न के इतिहास में सबसे बढ़िया खिलाड़ी चुनल गइल.",
     "1995 meṃ unuke pārṭizan ke itihās meṃ sabse baṛhiyā khilāṛī cunal gail. — In 1995 he was voted the best player in Partizan's history."
    ],
    [
     "अंतर्राष्ट्रीय रोक के कारण नया हवाई जहाज नाहीं खरीदल जा सकेला.",
     "antarrāṣṭrīya rok ke kāraṇ nayā havāī jahāj nāhī̃ kharīdal jā sakelā. — International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "जर्मनी के पनडुब्बियन के यू-बोट काहल जात रहे.",
     "jarmanī ke panḍubbiyan ke yū-boṭ kāhal jāt rahe. — German submarines were called U-Boats."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: French is spoken in France.",
     [
      "फ्रांस में फ्रेंच बोलल जाले।"
     ]
    ],
    [
     "Ask in Bhojpuri: Is Spanish spoken in Mexico?",
     [
      "मेक्सिको में स्पैनिश बोलल जाले का?"
     ]
    ],
    [
     "Say in Bhojpuri: An inquiry has been set up to investigate.",
     [
      "जांच-पड़ताल खातिर एगो पूछताछ कमेटी बनावल गइल बा।"
     ]
    ],
    [
     "Say in Bhojpuri: Because of international sanctions, new aircraft cannot be purchased.",
     [
      "अंतर्राष्ट्रीय रोक के कारण नया हवाई जहाज नाहीं खरीदल जा सकेला।"
     ]
    ],
    [
     "Say in Bhojpuri: The festival is celebrated on the banks of rivers or ponds.",
     [
      "परब नदी या तालाब के घाट पर मनावल जाला।"
     ]
    ],
    [
     "Say in Bhojpuri: German submarines were called U-Boats.",
     [
      "जर्मनी के पनडुब्बियन के यू-बोट काहल जात रहे।"
     ]
    ]
   ],
   "mistake": [
    "फ्रांस में फ्रेंच बोलल।",
    "फ्रांस में फ्रेंच बोलल जाले।",
    "The participle alone does not make a passive; a general fact needs जाले / जाला after it."
   ]
  },
  "dialogue": {
   "title": "भाषा आ परब",
   "lines": [
    [
     "A",
     "मेक्सिको में स्पैनिश बोलल जाले का?",
     "meksiko meṃ spainiś bolal jāle kā? — Is Spanish spoken in Mexico?"
    ],
    [
     "B",
     "हँ, मेक्सिको में स्पैनिश बोलल जाले।",
     "hã, meksiko meṃ spainiś bolal jāle. — Yes, Spanish is spoken in Mexico."
    ],
    [
     "A",
     "आ नाशी भाषा?",
     "ā nāśī bhāṣā? — And the Naxi language?"
    ],
    [
     "B",
     "नाशी भाषा चीन में बोलल जाले।",
     "nāśī bhāṣā cīn meṃ bolal jāle. — The Naxi language is spoken in China."
    ],
    [
     "A",
     "आ भोजपुरी कहाँ बोलल जाले?",
     "ā bhojpurī kahā̃ bolal jāle? — And where is Bhojpuri spoken?"
    ],
    [
     "B",
     "भोजपुरी बिहार में बोलल जाले।",
     "bhojpurī bihār meṃ bolal jāle. — Bhojpuri is spoken in Bihar."
    ],
    [
     "A",
     "छठ पूजा कइसे मनावल जाला?",
     "chaṭh pūjā kaise manāval jālā? — How is Chhath Puja celebrated?"
    ],
    [
     "B",
     "परब नदी या तालाब के घाट पर मनावल जाला।",
     "parab nadī yā tālāb ke ghāṭ par manāval jālā. — The festival is celebrated on the banks of rivers or ponds."
    ]
   ],
   "qs": [
    {
     "q": "Where is the Naxi language spoken?",
     "a": [
      "In China",
      "China"
     ]
    },
    {
     "q": "Where is Chhath Puja celebrated?",
     "a": [
      "On the banks of rivers or ponds",
      "at rivers or ponds",
      "riverbanks"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a festival or custom from a region you know, using passive forms: where it is celebrated, what people do, and which language is spoken there.",
   "sub": "A good answer uses at least two passive forms (… मनावल जाला, … बोलल जाले), keeps the verb at the end of each clause, and names the place.",
   "use": [
    "मनावल जाला",
    "बोलल जाले",
    "परब"
   ],
   "model": [
    "छठ पूजा भोजपुरी इलाका के सबसे बड़ परब में से एगो ह। परब नदी या तालाब के घाट पर मनावल जाला। एह में लोग डूबत आ उगत सूरज के अरघ देला। ई इलाका में भोजपुरी बोलल जाले।",
    "The model mixes active and passive sentences and uses the general passive for customs that happen every year."
   ]
  }
 },
 {
  "level": "B2",
  "title": "के कारण, के नाते, जेसे: cause and effect",
  "goal": "Explain causes and results across clauses and sentences with के कारण, के नाते, जेसे, एसे and एही से.",
  "can": [
   "Name a cause with X के कारण or X के नाते",
   "Present something as a cause with … के कारण बा / के कारण बन सकेला",
   "Add a result with जेसे, or carry it into the next sentence with एसे / एही से"
  ],
  "words": [
   [
    "के कारण",
    "because of",
    "prep",
    "ke kāraṇ"
   ],
   [
    "के नाते",
    "because of, owing to",
    "prep",
    "ke nāte"
   ],
   [
    "जेसे",
    "so that; through which",
    "conj",
    "jese"
   ],
   [
    "एसे",
    "from this, therefore",
    "adv",
    "ese"
   ],
   [
    "कारण",
    "cause, reason",
    "n",
    "kāraṇ"
   ],
   [
    "लच्छन",
    "symptom",
    "n",
    "lacchan"
   ],
   [
    "मरीज",
    "patient",
    "n",
    "marīj"
   ],
   [
    "संक्रमित",
    "infected",
    "adj",
    "saṅkramit"
   ],
   [
    "हल्का",
    "mild, light",
    "adj",
    "halkā"
   ],
   [
    "मैच",
    "match",
    "n",
    "maic"
   ],
   [
    "आराम",
    "rest",
    "n",
    "ārām"
   ],
   [
    "चिंता",
    "concern, worry",
    "n",
    "cintā"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across clauses",
   "summary": "Place के कारण after the cause: बरखा के कारण मैच ना भइल (barkhā ke kāraṇ maic nā bhail — Because of the rain the match did not take place).",
   "body": [
    "**X के कारण** (because of X) is a postposition phrase placed after the cause: **खराब मउसम अउर बीहड़ इलाका के कारण दुर्घटना के जगह पर खोजबीन करे में गंजन होता।** (Efforts to search for the crash site are being met by bad weather and harsh terrain). **के नाते** works the same way: **पृष्ठ तनाव के नाते स्टील के सूई पानी के ऊपर तैरेले।** (The steel needle floats on top of the water because of surface tension).",
    "To present something *as* a cause, make **कारण** the predicate: **दृढ़ता के गलत समझ गणित के कुछ सामान्य भ्रांति के कारण बा।** (Misunderstanding the rigor is a cause of some common misconceptions), or combine it with *can become*: **मानसिक अवस्था भौतिक अवस्था में परिवर्तन के कारण बन सकेला आउर एकर उल्टा भी।** (Mental states can cause changes in physical states and vice versa).",
    "**जेसे** attaches a result or purpose to the clause before it: **… मरीज एकरा से अनजान रहके आपन रोज के काम-धंधा चालू रखिहें जेसे ऊ ढेर लोगन के संक्रमित कर सकेने।** (… patients will continue their daily routines, through which they may infect more people). In **… माता-पिता आपन माता-पिता के अधिकार क त्याग क देने जेसे दूसर दंपति ओ बच्चा के पालन-पोषण क सके।** it means *so that*.",
    "Across sentences, a result is picked up with **एसे** or **एही से** (therefore): **बोध के सैद्धांतिक जांच करे खातिर न्यूरोलॉजिकल डेटा भौतिक साक्ष्य देला. एसे खोज करे के सीमा के छोट क के एके अउरी सटीक बना देला।** and **उ एन्क्रिप्टेड होला आउर एही से जासूसी करल कठिन होला।** (They are encrypted and thus harder to spy on). A plain reason clause still uses **काहे की**: **कानून राजनीति बाटे, काहे की राजनेता उनके बनावे लन।**"
   ],
   "ex": [
    [
     "पृष्ठ तनाव के नाते स्टील के सूई पानी के ऊपर तैरेले.",
     "pr̥ṣṭh tanāv ke nāte sṭīl ke sūī pānī ke ūpar tairele. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "खराब मउसम अउर बीहड़ इलाका के कारण दुर्घटना के जगह पर खोजबीन करे में गंजन होता.",
     "kharāb mausam aur bīhaṛ ilākā ke kāraṇ durghaṭnā ke jagah par khojbīn kare meṃ ganjan hotā. — Efforts to search for the crash site are being met by bad weather and harsh terrain."
    ],
    [
     "दृढ़ता के गलत समझ गणित के कुछ सामान्य भ्रांति के कारण बा.",
     "dr̥ṛhtā ke galat samajh gaṇit ke kuch sāmānya bhrānti ke kāraṇ bā. — Misunderstanding the rigor is a cause for some of the common misconceptions of mathematics."
    ],
    [
     "मानसिक अवस्था भौतिक अवस्था में परिवर्तन के कारण बन सकेला आउर एकर उल्टा भी.",
     "mānsik avasthā bhautik avasthā meṃ parivartan ke kāraṇ ban sakelā āur ekar ulṭā bhī. — Mental states can cause changes in physical states and vice versa."
    ],
    [
     "कानून राजनीति बाटे, काहे की राजनेता उनके बनावे लन.",
     "kānūn rājnīti bāṭe, kāhe kī rājnetā unke banāve lan. — Laws are politics, because politicians create them."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: The steel needle floats on top of the water because of surface tension.",
     [
      "पृष्ठ तनाव के नाते स्टील के सूई पानी के ऊपर तैरेले।"
     ]
    ],
    [
     "Say in Bhojpuri: Mental states can cause changes in physical states and vice versa.",
     [
      "मानसिक अवस्था भौतिक अवस्था में परिवर्तन के कारण बन सकेला आउर एकर उल्टा भी।"
     ]
    ],
    [
     "Say in Bhojpuri, using के कारण: Because of the rain the match did not take place.",
     [
      "बरखा के कारण मैच ना भइल।"
     ]
    ],
    [
     "Say in Bhojpuri, using के नाते: Because of the fever I stayed at home.",
     [
      "बुखार के नाते हम घर पर रहनी।"
     ]
    ],
    [
     "Say in Bhojpuri: Laws are politics, because politicians create them.",
     [
      "कानून राजनीति बाटे, काहे की राजनेता उनके बनावे लन।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "मैच काहे ना भइल?",
   "lines": [
    [
     "A",
     "काल्ह मैच काहे ना भइल?",
     "kālh maic kāhe nā bhail? — Why didn't the match take place yesterday?"
    ],
    [
     "B",
     "बरखा के कारण मैच ना भइल।",
     "barkhā ke kāraṇ maic nā bhail. — Because of the rain the match did not take place."
    ],
    [
     "A",
     "आ रउआ दफ्तर काहे ना गइनी?",
     "ā rauā daftar kāhe nā gainī? — And why didn't you go to the office?"
    ],
    [
     "B",
     "बुखार के नाते हम घर पर रहनी।",
     "bukhār ke nāte ham ghar par rahnī. — Because of the fever I stayed at home."
    ],
    [
     "A",
     "बुखार कइसे भइल?",
     "bukhār kaise bhail? — How did you get a fever?"
    ],
    [
     "B",
     "काल्ह हम बरखा में घूमे गइनी, एही से बुखार भइल।",
     "kālh ham barkhā meṃ ghūme gainī, ehī se bukhār bhail. — Yesterday I went for a walk in the rain; that is why I got a fever."
    ],
    [
     "A",
     "आराम करीं, जेसे जल्दी ठीक हो जाईं।",
     "ārām karīṃ, jese jaldī ṭhīk ho jāīṃ. — Rest, so that you get well soon."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't the match take place?",
     "a": [
      "Because of the rain",
      "rain"
     ]
    },
    {
     "q": "Why did B get a fever?",
     "a": [
      "B went for a walk in the rain",
      "walked in the rain"
     ]
    }
   ]
  },
  "text": {
   "title": "फ्लू: एगो चिंता",
   "kind": "Article",
   "paras": [
    [
     "ए बात के चिंता बा कि अगर फ्लू के लच्छन हल्का रही त मरीज एकरा से अनजान रहके आपन रोज के काम-धंधा चालू रखिहें जेसे ऊ ढेर लोगन के संक्रमित कर सकेने.",
     "e bāt ke cintā bā ki agar flū ke lacchan halkā rahī t marīj ekrā se anjān rahke āpan roj ke kām-dhandhā cālū rakhihẽ jese ū ḍher logan ke saṅkramit kar sakene. — There is concern that patients may continue to infect more people by going through their daily routines if the flu symptoms remain mild."
    ],
    [
     "वायरस कई तरह से फईल सकेला. एही से हल्का लच्छन के बावजूद मरीज के आराम करे के चाहीं।",
     "vāyras kaī tarah se phaīl sakelā. ehī se halkā lacchan ke bāvajūd marīj ke ārām kare ke cāhī̃. — Viruses can spread in many ways. That is why, despite mild symptoms, a patient should rest."
    ],
    [
     "अगर मरीज घर पर आराम करी, त ऊ ढेर लोगन के संक्रमित ना करी।",
     "agar marīj ghar par ārām karī, t ū ḍher logan ke saṅkramit nā karī. — If the patient rests at home, he will not infect many people."
    ]
   ],
   "qs": [
    {
     "q": "What is the concern if flu symptoms remain mild?",
     "a": [
      "Patients may keep up their daily routines and infect more people",
      "they may infect more people"
     ]
    },
    {
     "q": "What should a patient with mild symptoms do?",
     "a": [
      "Rest",
      "rest at home"
     ]
    }
   ]
  }
 }
]);
