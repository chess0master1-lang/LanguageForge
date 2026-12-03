import { advBlock } from './_adv.js';

// Chichewa B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NY_3 = advBlock('ny', 35, [
 {
  "level": "A2",
  "title": "Informal bare names and the polite a before a name: register in news talk",
  "goal": "Say a person's name bare when talking about someone close and with a when naming a person with respect.",
  "can": [
   "I can report Pittman adati … with a bare name.",
   "I can report Woweruza mlandu adauza a Blake … with a before the name.",
   "I can recognise a Ma as the respectful way to name a person."
  ],
  "words": [
   [
    "Woweruza mlandu",
    "judge",
    "n"
   ],
   [
    "ukayidi",
    "sentence",
    "n"
   ],
   [
    "sanavulale",
    "was not hurt",
    "v"
   ],
   [
    "ngoziyi",
    "this accident",
    "n"
   ],
   [
    "mzithunzi",
    "in pictures",
    "phrase"
   ],
   [
    "wokonda",
    "fond of",
    "adj"
   ],
   [
    "akagwira",
    "he will catch",
    "v"
   ],
   [
    "zinthu",
    "things",
    "n"
   ]
  ],
  "grammar": {
   "title": "Bare names and a before names",
   "summary": "Pittman adati zinthu sizichita bwino (Pittman suggested that conditions wouldn't improve) uses a bare name; Woweruza mlandu adauza a Blake … (The judge told Blake …) puts a before the name.",
   "body": [
    "In Chichewa talk about people, the way you write a name carries register. A bare name, as in **Pittman adati zinthu sizichita bwino mpaka sabata yamawa.** (Pittman suggested that conditions wouldn't improve until sometime next week.) and **Zayati sanavulale pa ngoziyi.** (Zayat was unhurt in the accident.), is plain and everyday.",
    "Putting **a** before the name shows respect, the way the existing course teaches in its news-style unit: **Woweruza mlandu adauza a Blake kuti …** (The judge told Blake …) and **Hsieh adatinso kuti a Ma …** (Hsieh also argued that Ma …). In both, the a stands directly before the surname and the name stays unchanged.",
    "The verb does not change for this choice: adati and adauza are the same forms with or without a. So you choose the register only by whether you write a before the name.",
    "Rule of thumb: for someone close, a teammate or an athlete you talk about casually, use the bare name; for a person you name with respect, as news reports do for officials, put a before the name."
   ],
   "ex": [
    [
     "Pittman adati zinthu sizichita bwino mpaka sabata yamawa.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Zayati sanavulale pa ngoziyi.",
     "Zayat was unhurt in the accident."
    ],
    [
     "Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Hsieh adatinso kuti a Ma omwe amaoneka bwino mzithunzi adali opanda mfundo koma wokonda kupanga zachibwana.",
     "Hsieh also argued that the photogenic Ma was more style than substance."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa, naming a casual acquaintance bare: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "Pittman adati zinthu sizichita bwino mpaka sabata yamawa."
     ]
    ],
    [
     "Say in Chichewa, naming him bare: Zayat was unhurt in the accident.",
     [
      "Zayati sanavulale pa ngoziyi."
     ]
    ],
    [
     "Say in Chichewa, naming a person with respect (a before the name): The judge told Blake it was almost inevitable he was going to be sentenced.",
     [
      "Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende."
     ]
    ],
    [
     "Say in Chichewa, naming Ma with respect: Hsieh also argued that the photogenic Ma was more style than substance.",
     [
      "Hsieh adatinso kuti a Ma omwe amaoneka bwino mzithunzi adali opanda mfundo koma wokonda kupanga zachibwana."
     ]
    ],
    [
     "Say in Chichewa: He built a WiFi door bell, he said.",
     [
      "Anapanga belu la WiFi, anatelo."
     ]
    ]
   ],
   "mistake": [
    "Woweruza mlandu adauza Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende.",
    "Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende.",
    "In news style the respected person is named with a before the surname: a Blake."
   ]
  },
  "dialogue": {
   "title": "Talking about people",
   "lines": [
    [
     "A",
     "Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "B",
     "Pittman adati zinthu sizichita bwino mpaka sabata yamawa.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "Zayati sanavulale pa ngoziyi.",
     "Zayat was unhurt in the accident."
    ],
    [
     "B",
     "Anapanga belu la WiFi, anatelo.",
     "He built a WiFi door bell, he said."
    ],
    [
     "A",
     "Ndinabwela dzulo.",
     "I came yesterday."
    ],
    [
     "B",
     "Anafika panjinga pano.",
     "He came on this bicycle."
    ]
   ],
   "qs": [
    {
     "q": "Which name takes a before it in A's first line?",
     "a": [
      "Blake",
      "a Blake"
     ]
    },
    {
     "q": "Who said conditions would not improve until next week?",
     "a": [
      "Pittman"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short Chichewa sentences reporting what people said or did. Name one person bare, as you would a casual acquaintance, and name another with a before the name, as news does for a respected person. Use at least two words from this unit. About 80 words of planning are expected.",
   "sub": "Uses a bare name for one person and a before the name for another.",
   "use": [
    "sanavulale",
    "ukayidi"
   ],
   "model": [
    "Pittman adati zinthu sizichita bwino mpaka sabata yamawa. Zayati sanavulale pa ngoziyi. Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende. Hsieh adatinso kuti a Ma omwe amaoneka bwino mzithunzi adali opanda mfundo koma wokonda kupanga zachibwana.",
    "Pittman suggested that conditions wouldn't improve until sometime next week. Zayat was unhurt in the accident. The judge told Blake it was \"almost inevitable\" he was going to be sent to jail. Hsieh also argued that the photogenic Ma was more style than substance."
   ]
  },
  "situations": [
   {
    "prompt": "You report to a friend what the judge told Mr Blake, naming him with respect.",
    "criteria": [
     "Puts a before Blake",
     "Uses adauza"
    ],
    "model": [
     "Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    "evidence": [
     "Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ]
   },
   {
    "prompt": "You tell a friend what your casual acquaintance Pittman said, using his bare name.",
    "criteria": [
     "Uses Pittman with no a",
     "Uses adati"
    ],
    "model": [
     "Pittman adati zinthu sizichita bwino mpaka sabata yamawa.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    "evidence": [
     "Pittman adati zinthu sizichita bwino mpaka sabata yamawa.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   },
   {
    "prompt": "You report that Hsieh also argued about the photogenic Ma, naming Ma with respect.",
    "criteria": [
     "Puts a before Ma",
     "Keeps adatinso kuti"
    ],
    "model": [
     "Hsieh adatinso kuti a Ma omwe amaoneka bwino mzithunzi adali opanda mfundo koma wokonda kupanga zachibwana.",
     "Hsieh also argued that the photogenic Ma was more style than substance."
    ],
    "evidence": [
     "Hsieh adatinso kuti a Ma omwe amaoneka bwino mzithunzi adali opanda mfundo koma wokonda kupanga zachibwana.",
     "Hsieh also argued that the photogenic Ma was more style than substance."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal register: titles, a before names and official statements",
  "goal": "Name officials and public figures with a before the name or a title, in formal news style.",
  "can": [
   "I can write a Zapatero adapitiliza kunena with a before the name.",
   "I can name an official with a title: Mfumu … a Marta Suplicy.",
   "I can contrast a respected name with a bare name such as Ethelred."
  ],
  "words": [
   [
    "adapitiliza kunena",
    "he continued to say",
    "phrase"
   ],
   [
    "Malingana",
    "according to, regarding",
    "phrase"
   ],
   [
    "Mfumu",
    "mayor, king (title)",
    "n"
   ],
   [
    "Purezidenti",
    "president",
    "n"
   ],
   [
    "mulembi",
    "secretary",
    "n"
   ],
   [
    "Lamulo",
    "law, bill",
    "n"
   ],
   [
    "adalemba",
    "he wrote",
    "v"
   ],
   [
    "yakale",
    "former, old",
    "adj"
   ],
   [
    "adavomera",
    "he agreed",
    "v"
   ],
   [
    "amafuna",
    "they wanted",
    "v"
   ],
   [
    "zolembedwa",
    "documents",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal naming of officials",
   "summary": "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti … (Regarding the global financial situation, Zapatero continued to say …) names an official with a.",
   "body": [
    "Formal news Chichewa names officials with the respectful **a** before the name: **a Zapatero** in **Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti …** and **a Marta Suplicy** in **Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy.** (The original bill was drafted by the former mayor of São Paulo, Marta Suplicy.).",
    "Titles are also placed before names in formal text: **Mfumu** with the mayor above, and **Purezidenti wa Congress John Hancock ndi mulembi Charles Thomson** (the President of Congress John Hancock and secretary Charles Thomson), where the titles Purezidenti and mulembi introduce the bare names.",
    "One sentence shows both side by side. In **Ethelred adavomera zomwe amafuna a Olaf …** (Ethelred agreed to what Olaf wanted ...) Ethelred appears bare while Olaf is named with a.",
    "In practice: in an official statement or a news report, write a before a person you name respectfully and put titles like Mfumu and Purezidenti before the name."
   ],
   "ex": [
    [
     "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri.",
     "Regarding the global financial situation, Zapatero continued by saying that \"the financial system is a part of the economy, a crucial part."
    ],
    [
     "Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy. Lamulo lomwe limaperekedwali, litasinthidwa, panopa lili m'manja mwa Roberto Jefferson.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson."
    ],
    [
     "Pachiyambi chifukwa chobwelera m'mbuyo paza nkhondo, Ethelred adavomera zomwe amafuna a Olaf, yemwe adabwelera ku Norway kukayesa kutenga ufumu wake zimene zinatheka koma movutirapo.",
     "After initial military setbacks, Ethelred was able to agree to terms with Olaf, who returned to Norway to try to gain his kingdom with mixed success."
    ],
    [
     "Zitavomelezeka ndi Congress pa 4 Julayi , zolembedwa pamanja zosayinidwa ndi Purezidenti wa Congress John Hancock ndi mulembi Charles Thomson zinatumizidwa kukatsindikizika kudutsa manyumba angapo ku shopu ya John Dunlap.",
     "After its adoption by Congress on July 4, a handwritten draft signed by the President of Congress John Hancock and the Secretary Charles Thomson was then sent a few blocks away to the printing shop of John Dunlap."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa, in formal news style: Regarding the global financial situation, Zapatero continued to say …",
     [
      "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri."
     ]
    ],
    [
     "Say in Chichewa, naming the former mayor with her title: The original bill was drafted by the former mayor of São Paulo, Marta Suplicy.",
     [
      "Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy. Lamulo lomwe limaperekedwali, litasinthidwa, panopa lili m'manja mwa Roberto Jefferson."
     ]
    ],
    [
     "Say in Chichewa: Ethelred agreed to what Olaf wanted (Olaf with respect).",
     [
      "Pachiyambi chifukwa chobwelera m'mbuyo paza nkhondo, Ethelred adavomera zomwe amafuna a Olaf, yemwe adabwelera ku Norway kukayesa kutenga ufumu wake zimene zinatheka koma movutirapo."
     ]
    ],
    [
     "Say in Chichewa, naming officials with titles: The documents were signed by the President of Congress John Hancock and secretary Charles Thomson.",
     [
      "Zitavomelezeka ndi Congress pa 4 Julayi , zolembedwa pamanja zosayinidwa ndi Purezidenti wa Congress John Hancock ndi mulembi Charles Thomson zinatumizidwa kukatsindikizika kudutsa manyumba angapo ku shopu ya John Dunlap."
     ]
    ],
    [
     "Say in Chichewa, about a person named with respect: Born in Hong Kong, Ma studied at New York University.",
     [
      "Adabadwira ku Hong Kong, a Ma adaphunzira ku New York University komanso ku Sukulu ya Zamalamulo ya Harvard choncho nthawi ina yake adali nzika yokhazikika ya America yokhala ndi “green card”."
     ]
    ]
   ],
   "mistake": [
    "Malingana ndim'mene zachuma zikuyendera padziko lonse, Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri.",
    "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri.",
    "In formal news style an official is named with a before the surname."
   ]
  },
  "dialogue": {
   "title": "Reading the news",
   "lines": [
    [
     "A",
     "Adabadwira ku Hong Kong, a Ma adaphunzira ku New York University komanso ku Sukulu ya Zamalamulo ya Harvard choncho nthawi ina yake adali nzika yokhazikika ya America yokhala ndi “green card”.",
     "Born in Hong Kong, Ma studied at New York University and Harvard Law School and once held an American permanent resident \"green card\"."
    ],
    [
     "B",
     "Hsieh adatinso kuti a Ma omwe amaoneka bwino mzithunzi adali opanda mfundo koma wokonda kupanga zachibwana.",
     "Hsieh also argued that the photogenic Ma was more style than substance."
    ],
    [
     "A",
     "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri.",
     "Regarding the global financial situation, Zapatero continued by saying that \"the financial system is a part of the economy, a crucial part."
    ],
    [
     "B",
     "Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy. Lamulo lomwe limaperekedwali, litasinthidwa, panopa lili m'manja mwa Roberto Jefferson.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson."
    ],
    [
     "A",
     "Pachiyambi chifukwa chobwelera m'mbuyo paza nkhondo, Ethelred adavomera zomwe amafuna a Olaf, yemwe adabwelera ku Norway kukayesa kutenga ufumu wake zimene zinatheka koma movutirapo.",
     "After initial military setbacks, Ethelred was able to agree to terms with Olaf, who returned to Norway to try to gain his kingdom with mixed success."
    ],
    [
     "B",
     "Zoona! Mfumu Tutankhamun nthawi zina amatchulidwa kuti “'Mfumu Tut'' kapena “” Mfumu ya Chinyamata'”, ndi m'modzi mwa mafumu akale aku Egypt omwe akudziwika nthawi zino.",
     "Yes! King Tutankhamun, sometimes referred to as \"King Tut\" or \"The Boy King\", is one of the most well known ancient Egyptian kings in modern times."
    ]
   ],
   "qs": [
    {
     "q": "Who studied at New York University?",
     "a": [
      "Ma",
      "a Ma"
     ]
    },
    {
     "q": "Which title does the first bill sentence give Marta Suplicy?",
     "a": [
      "Mfumu",
      "mayor"
     ]
    }
   ]
  },
  "text": {
   "title": "Names in the news",
   "kind": "Article",
   "paras": [
    [
     "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri. Adabadwira ku Hong Kong, a Ma adaphunzira ku New York University komanso ku Sukulu ya Zamalamulo ya Harvard choncho nthawi ina yake adali nzika yokhazikika ya America yokhala ndi “green card”.",
     "Regarding the global financial situation, Zapatero continued by saying that \"the financial system is a part of the economy, a crucial part. Born in Hong Kong, Ma studied at New York University and Harvard Law School and once held an American permanent resident \"green card\"."
    ],
    [
     "Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy. Lamulo lomwe limaperekedwali, litasinthidwa, panopa lili m'manja mwa Roberto Jefferson.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson."
    ],
    [
     "Zitavomelezeka ndi Congress pa 4 Julayi , zolembedwa pamanja zosayinidwa ndi Purezidenti wa Congress John Hancock ndi mulembi Charles Thomson zinatumizidwa kukatsindikizika kudutsa manyumba angapo ku shopu ya John Dunlap.",
     "After its adoption by Congress on July 4, a handwritten draft signed by the President of Congress John Hancock and the Secretary Charles Thomson was then sent a few blocks away to the printing shop of John Dunlap."
    ]
   ],
   "qs": [
    {
     "q": "Which word is placed before Zapatero?",
     "a": [
      "a"
     ]
    },
    {
     "q": "Who were the officials who signed the documents?",
     "a": [
      "John Hancock and Charles Thomson",
      "the President of Congress and the secretary"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five Chichewa sentences as a short news item. Name at least two officials, one with a before the name and one with a title such as Mfumu or Purezidenti. Use at least two words from this unit. About 80 words of planning are expected.",
   "sub": "Uses a before a name and a title before another, and keeps the register formal.",
   "use": [
    "adapitiliza kunena",
    "Mfumu",
    "adalemba"
   ],
   "model": [
    "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri. Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy. Lamulo lomwe limaperekedwali, litasinthidwa, panopa lili m'manja mwa Roberto Jefferson. Pachiyambi chifukwa chobwelera m'mbuyo paza nkhondo, Ethelred adavomera zomwe amafuna a Olaf, yemwe adabwelera ku Norway kukayesa kutenga ufumu wake zimene zinatheka koma movutirapo.",
    "Regarding the global financial situation, Zapatero continued by saying that \"the financial system is a part of the economy, a crucial part. The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson. After initial military setbacks, Ethelred was able to agree to terms with Olaf, who returned to Norway to try to gain his kingdom with mixed success."
   ]
  },
  "situations": [
   {
    "prompt": "You write a news item quoting an official and naming him with a before his surname.",
    "criteria": [
     "Puts a before Zapatero",
     "Uses adapitiliza kunena kuti"
    ],
    "model": [
     "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri.",
     "Regarding the global financial situation, Zapatero continued by saying that \"the financial system is a part of the economy, a crucial part."
    ],
    "evidence": [
     "Malingana ndim'mene zachuma zikuyendera padziko lonse, a Zapatero adapitiliza kunena kuti “dongosolo la ndalama ndilo gawo la zachuma, mbali yofunika kwambiri.",
     "Regarding the global financial situation, Zapatero continued by saying that \"the financial system is a part of the economy, a crucial part."
    ]
   },
   {
    "prompt": "You name the former mayor of a city with her title in a formal statement.",
    "criteria": [
     "Uses Mfumu yakale",
     "Puts a before Marta Suplicy"
    ],
    "model": [
     "Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy. Lamulo lomwe limaperekedwali, litasinthidwa, panopa lili m'manja mwa Roberto Jefferson.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson."
    ],
    "evidence": [
     "Lamulo loyambilira adalemba ndi Mfumu yakale ya mzinda wa São Paulo, a Marta Suplicy. Lamulo lomwe limaperekedwali, litasinthidwa, panopa lili m'manja mwa Roberto Jefferson.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson."
    ]
   },
   {
    "prompt": "You write that Ethelred agreed to what Olaf wanted, naming Olaf with respect and Ethelred bare.",
    "criteria": [
     "Puts a before Olaf",
     "Names Ethelred without a"
    ],
    "model": [
     "Pachiyambi chifukwa chobwelera m'mbuyo paza nkhondo, Ethelred adavomera zomwe amafuna a Olaf, yemwe adabwelera ku Norway kukayesa kutenga ufumu wake zimene zinatheka koma movutirapo.",
     "After initial military setbacks, Ethelred was able to agree to terms with Olaf, who returned to Norway to try to gain his kingdom with mixed success."
    ],
    "evidence": [
     "Pachiyambi chifukwa chobwelera m'mbuyo paza nkhondo, Ethelred adavomera zomwe amafuna a Olaf, yemwe adabwelera ku Norway kukayesa kutenga ufumu wake zimene zinatheka koma movutirapo.",
     "After initial military setbacks, Ethelred was able to agree to terms with Olaf, who returned to Norway to try to gain his kingdom with mixed success."
    ]
   }
  ]
 }
]);
