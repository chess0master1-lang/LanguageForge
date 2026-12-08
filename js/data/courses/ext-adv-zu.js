import { advBlock } from './_adv.js';

// Zulu B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ZU = advBlock('zu', 47, [
 {
  "level": "A2",
  "title": "Lapha kulapho sihlala khona: where you live",
  "goal": "Say where you live and where you would like to live, and point out a place with kulapho … khona.",
  "can": [
   "Say where you want to live with ngifuna ukuhlala + a locative: emaphandleni, enqabeni",
   "Point out a place with kulapho … khona: Lapha kulapho sihlala khona",
   "Say there are with an agreeing form (zikhona) and near with iseduzane na-"
  ],
  "words": [
   [
    "emaphandleni",
    "in the countryside",
    "n"
   ],
   [
    "enqabeni",
    "in a castle",
    "n"
   ],
   [
    "kulapho",
    "it is where",
    "phrase"
   ],
   [
    "sihlala",
    "we live",
    "v"
   ],
   [
    "zikhona",
    "they are there, there are (for izi- nouns)",
    "v"
   ],
   [
    "iziqhingi",
    "islands",
    "n"
   ],
   [
    "olwandle",
    "in the sea",
    "n"
   ],
   [
    "iseduzane",
    "it is near",
    "phrase"
   ],
   [
    "noxhaxha lwezitolo",
    "with the shopping mall",
    "phrase"
   ],
   [
    "wedwa",
    "alone, by yourself",
    "adv"
   ],
   [
    "ukuthuthela",
    "to move to",
    "v"
   ],
   [
    "wanquma",
    "she decided",
    "v"
   ],
   [
    "ezitolo",
    "at the shops",
    "n"
   ]
  ],
  "grammar": {
   "title": "Where you live and want to live",
   "summary": "Use ukuhlala with a locative to say where you live or want to live: Ngifuna ukuhlala emaphandleni (I want to live in the countryside).",
   "body": [
    "The verb **-hlala** means to live or to stay. After **ngifuna** (I want) it appears as the infinitive **ukuhlala**, and the place follows in its locative form: **Ngifuna ukuhlala edolobheni** (I want to live in a town).",
    "The place words here are locatives of the e-…-ini type you already know: **emaphandleni** (in the countryside) and **enqabeni** (in a castle), as in **Ngifuna ukuhlala enqabeni**. The locative of ulwandle (sea) is **olwandle** (in the sea): **Ngiyabhukuda olwandle** (I'm swimming in the ocean).",
    "To point at a place and say that this is where something happens, put the verb between **kulapho** and **khona**: **Lapha kulapho sihlala khona** (This is where we live). If the verb has an object, it comes after khona: **Lapha kulapho sibuka khona umabonakude** (This is where we watch TV).",
    "'There is / there are' agrees with the noun. You know kukhona; with an izi- noun such as iziqhingi the form is **zikhona**: **Zikhona iziqhingi olwandle** (There are islands in the sea). To say that something is near, use **iseduzane** with **na-**; na- joins with u- to give no-: **Iseduzane noxhaxha lwezitolo** (It's next to the shopping mall)."
   ],
   "ex": [
    [
     "Ngifuna ukuhlala edolobheni.",
     "I want to live in a town."
    ],
    [
     "Ngifuna ukuhlala emaphandleni.",
     "I want to live in the country."
    ],
    [
     "Lapha kulapho sihlala khona.",
     "This is where we live."
    ],
    [
     "Lapha kulapho sibuka khona umabonakude.",
     "This is where we watch TV."
    ],
    [
     "Zikhona iziqhingi olwandle.",
     "There are islands in the sea."
    ],
    [
     "Iseduzane noxhaxha lwezitolo.",
     "It's next to the shopping mall."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: I want to live in the country.",
     [
      "Ngifuna ukuhlala emaphandleni."
     ]
    ],
    [
     "Say in Zulu: I want to live in a castle.",
     [
      "Ngifuna ukuhlala enqabeni."
     ]
    ],
    [
     "Say in Zulu: This is where we live.",
     [
      "Lapha kulapho sihlala khona."
     ]
    ],
    [
     "Ask in Zulu, starting with Ngabe: Do you live by yourself?",
     [
      "Ngabe uhlala wedwa?"
     ]
    ],
    [
     "Say in Zulu: There are islands in the sea.",
     [
      "Zikhona iziqhingi olwandle."
     ]
    ],
    [
     "Say in Zulu: She decided to move to Belgium.",
     [
      "Wanquma ukuthuthela eBelgium."
     ]
    ]
   ],
   "mistake": [
    "Ngifuna ukuhlala idolobha.",
    "Ngifuna ukuhlala edolobheni.",
    "The place after ukuhlala must be in its locative form (e-…-ini), not the plain noun."
   ]
  },
  "dialogue": {
   "title": "Uhlala kuphi?",
   "lines": [
    [
     "A",
     "Uhlala kuphi?",
     "Where do you live?"
    ],
    [
     "B",
     "Ngihlala edolobheni, eduze nezitolo.",
     "I live in town, near the shops."
    ],
    [
     "A",
     "Ngabe uhlala wedwa?",
     "Do you live by yourself?"
    ],
    [
     "B",
     "Cha, ngihlala nomndeni wami.",
     "No, I live with my family."
    ],
    [
     "A",
     "Mina ngifuna ukuhlala emaphandleni.",
     "Me, I want to live in the countryside."
    ],
    [
     "B",
     "Kungani?",
     "Why?"
    ],
    [
     "A",
     "Ngoba edolobheni kunabantu abaningi.",
     "Because in town there are many people."
    ],
    [
     "B",
     "Mina ngifuna ukuhlala enqabeni!",
     "Me, I want to live in a castle!"
    ]
   ],
   "qs": [
    {
     "q": "Where does B live?",
     "a": [
      "In town, near the shops",
      "in town"
     ]
    },
    {
     "q": "Where does A want to live, and why?",
     "a": [
      "In the countryside, because the town has many people",
      "in the country"
     ]
    }
   ]
  },
  "text": {
   "title": "Incwadi evela olwandle",
   "kind": "Letter",
   "paras": [
    [
     "Sawubona! Lapha kulapho sihlala khona manje. Indlu yethu iseduze nolwandle.",
     "Hello! This is where we live now. Our house is near the sea."
    ],
    [
     "Ekuseni ngiyabhukuda olwandle. Zikhona iziqhingi olwandle.",
     "In the morning I swim in the sea. There are islands in the sea."
    ],
    [
     "Umama ufuna ukuhlala emaphandleni, kodwa mina ngithanda ukuhlala lapha. Sala kahle.",
     "My mother wants to live in the countryside, but I like living here. Stay well."
    ]
   ],
   "qs": [
    {
     "q": "Where is the writer's house?",
     "a": [
      "Near the sea",
      "near the sea"
     ]
    },
    {
     "q": "Where would the writer's mother like to live?",
     "a": [
      "In the countryside",
      "in the country"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend describing where you live now, who you live with, and where you would like to live and why.",
   "sub": "Says where you live with ngihlala e-…, where you want to live with ngifuna ukuhlala …, uses kulapho … khona once and gives a reason with ngoba.",
   "use": [
    "emaphandleni",
    "kulapho"
   ],
   "model": [
    "Lapha kulapho sihlala khona. Ngihlala edolobheni nomndeni wami, eduze nezitolo. Edolobheni kunabantu abaningi. Ngifuna ukuhlala emaphandleni ngoba ngithanda izilwane. Ngabe uhlala wedwa?",
    "Combines kulapho … khona, two locatives and a reason with ngoba, and ends with a question to the friend."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Uthe…: reporting what people said",
  "goal": "Report what someone said or told another person, with the speaker's concord on -the and with ukuthi.",
  "can": [
   "Report speech with uthe, athe, lithe, matching the speaker's noun class",
   "Name the listener with -tshela + ukuthi and report beliefs with sikholwa ukuthi",
   "Attach a speaker to a quotation with kwasho and njengoba kusho"
  ],
  "words": [
   [
    "uthe",
    "he/she said",
    "v"
   ],
   [
    "athe",
    "they said (for ama- nouns)",
    "v"
   ],
   [
    "lithe",
    "it said (for li- nouns)",
    "v"
   ],
   [
    "washo",
    "he said",
    "v"
   ],
   [
    "kwasho",
    "said (after a quotation)",
    "v"
   ],
   [
    "njengoba kusho",
    "as … say",
    "phrase"
   ],
   [
    "sikholwa",
    "we believe",
    "v"
   ],
   [
    "litshele",
    "it told",
    "v"
   ],
   [
    "utshele",
    "he/she has told",
    "v"
   ],
   [
    "ebusheni",
    "in youth",
    "n"
   ],
   [
    "umonakalo",
    "damage",
    "n"
   ],
   [
    "waphendula",
    "he answered",
    "v"
   ],
   [
    "uthe kanjani",
    "what did he/she say",
    "phrase"
   ],
   [
    "uzobuya",
    "he/she will come back",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting speech with -the and ukuthi",
   "summary": "Put the speaker's concord on -the and let the reported words follow: Uthe ebusheni bakhe … (He said that in his youth …).",
   "body": [
    "To report what someone said, Zulu uses the verb **-the** (said) with the subject concord of the speaker, and the reported words simply follow: **Uthe ebusheni bakhe, abantu abancane babesukumela abantu abadala ebhasini ukuze bahlale** (He said that in his youth young people gave up their bus seats for the elderly).",
    "The concord matches the class of the speaker's noun, just as with any verb: ihhovisi (office) takes **lithe** in **Ihhovisi … lithe awukho umonakalo obikiwe ezweni** (The office said that there was no damage reported), and ibutho takes lithe too: **IButho leMikhumbi laseMelika nalo lithe belisaphenya loludaba**. In narrative past the form is **wathi / yathi**: **indoda ebizwa ngo-Aristarchus yathi …** (a man called Aristarchus said that …).",
    "When you name the listener, use **-tshela** (tell) and introduce the message with **ukuthi** (that): **Ijaji litshele uBlake ukuthi … uzothunyelwa ejele** (The judge told Blake that he was going to be sent to jail). Verbs of believing work the same way: **Sikholwa ukuthi …** (We believe that …).",
    "To attach a speaker to a direct quotation, put **kwasho** (said) and the speaker after the quote: **'Ngilindele ukubuyela emisebenzini yami yonke ngoMsombuluko,' kwasho u-Arias esitatimendeni**. A short tag works too: **Wakhe insimbi yasemnyango yeWiFi, washo** (He built a WiFi door bell, he said). **njengoba kusho** means 'as … say': **njengoba kusho amaZulu** (as the Zulus say)."
   ],
   "ex": [
    [
     "Uthe ebusheni bakhe, abantu abancane babesukumela abantu abadala ebhasini ukuze bahlale.",
     "He said that in his youth youngsters gave up their bus seats for the elderly."
    ],
    [
     "Ihhovisi lokulawula izimo eziphuthumayo laseNyakatho Marianas lithe awukho umonakalo obikiwe ezweni.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "IButho leMikhumbi laseMelika nalo lithe belisaphenya loludaba.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Ijaji litshele uBlake ukuthi \"cishe kwakungagwemeki\" ukuthi uzothunyelwa ejele.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Sikholwa ukuthi, njengoba kusho amaZulu, akukho ndlovu esindwa umboko wayo.",
     "We believe, as the Zulus say, that no elephant ever found its trunk too heavy."
    ],
    [
     "Ngilindele ukubuyela emisebenzini yami yonke ngoMsombuluko,\" kwasho u-Arias esitatimendeni.",
     "I expect to return to all my duties on Monday,\" Arias said in a statement."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: He built a WiFi door bell, he said.",
     [
      "Wakhe insimbi yasemnyango yeWiFi, washo."
     ]
    ],
    [
     "Say in Zulu: He answered the question.",
     [
      "Waphendula umbuzo."
     ]
    ],
    [
     "Say in Zulu, using lithe: The office said there is no damage.",
     [
      "Ihhovisi lithe awukho umonakalo."
     ]
    ],
    [
     "Say in Zulu, using uthe: She said that she wants to go.",
     [
      "Uthe ufuna ukuhamba."
     ]
    ],
    [
     "Say in Zulu: He said that in his youth youngsters gave up their bus seats for the elderly.",
     [
      "Uthe ebusheni bakhe, abantu abancane babesukumela abantu abadala ebhasini ukuze bahlale."
     ]
    ],
    [
     "Say in Zulu: We believe, as the Zulus say, that no elephant ever found its trunk too heavy.",
     [
      "Sikholwa ukuthi, njengoba kusho amaZulu, akukho ndlovu esindwa umboko wayo."
     ]
    ]
   ],
   "mistake": [
    "Ihhovisi lokulawula izimo eziphuthumayo laseNyakatho Marianas uthe awukho umonakalo obikiwe ezweni.",
    "Ihhovisi lokulawula izimo eziphuthumayo laseNyakatho Marianas lithe awukho umonakalo obikiwe ezweni.",
    "-the takes the concord of the speaker's noun: ihhovisi is a li- noun, so the verb is lithe, not uthe."
   ]
  },
  "dialogue": {
   "title": "Uthe kanjani umama?",
   "lines": [
    [
     "A",
     "Uthe kanjani umama?",
     "What did Mum say?"
    ],
    [
     "B",
     "Uthe uzobuya kusasa.",
     "She said she will come back tomorrow."
    ],
    [
     "A",
     "Kusasa? Ngicabanga ukuthi uthe ngoLwesihlanu.",
     "Tomorrow? I think she said on Friday."
    ],
    [
     "B",
     "Cha, uthe kusasa. Utshele ubaba futhi.",
     "No, she said tomorrow. She has told Dad too."
    ],
    [
     "A",
     "Ubaba uthe kanjani?",
     "What did Dad say?"
    ],
    [
     "B",
     "Uthe uzohlala ekhaya.",
     "He said he will stay at home."
    ],
    [
     "A",
     "Ngizohlala ekhaya futhi.",
     "I will stay at home too."
    ]
   ],
   "qs": [
    {
     "q": "When will Mum come back, according to B?",
     "a": [
      "Tomorrow",
      "tomorrow"
     ]
    },
    {
     "q": "What did Dad say?",
     "a": [
      "That he will stay at home",
      "he will stay home"
     ]
    }
   ]
  },
  "text": {
   "title": "Umkhulu nebhasi",
   "kind": "Story",
   "paras": [
    [
     "Umkhulu wami uneminyaka engamashumi ayisishiyagalombili. Uthe ebusheni bakhe, abantu abancane babesukumela abantu abadala ebhasini ukuze bahlale.",
     "My grandfather is eighty years old. He said that in his youth young people gave up their bus seats for the elderly."
    ],
    [
     "Uthe lokho kwakuyisiko. Uthe ukuhlonipha abantu abadala kubalulekile.",
     "He said that this was the custom. He said that respecting old people is important."
    ],
    [
     "Izolo sihambe ngebhasi ndawonye. Intombazane encane yathi kumkhulu: \"Hlala lapha.\" Umkhulu uthe isiko lisaphila namuhla.",
     "Yesterday we went by bus together. A young girl said to grandfather: \"Sit here.\" Grandfather said the custom is still alive today."
    ]
   ],
   "qs": [
    {
     "q": "How old is the grandfather?",
     "a": [
      "Eighty",
      "80"
     ]
    },
    {
     "q": "What did the young girl say to him on the bus?",
     "a": [
      "Sit here",
      "She offered him her seat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Report a conversation you had with a friend or relative (80–100 words): say what they said, what they told someone else, and what you think about it.",
   "sub": "Uses uthe for at least two reported statements, utshele … ukuthi once, and ngicabanga ukuthi for your own view.",
   "use": [
    "uthe",
    "utshele"
   ],
   "model": [
    "Izolo umngane wami ukhulume nami ngocingo. Uthe ufuna ukuhlala emaphandleni. Uthe edolobheni kunabantu abaningi kakhulu futhi kunomsindo omkhulu. Uthe ufuna ukutshala imifino nokuthengisa amaqanda. Utshele umama wami ukuthi uzobuya ngoMsombuluko. Umama uthe ujabule kakhulu ngoba uzobona umngane wami futhi. Uthe impilo yasemaphandleni inzima uma kungekho manzi. Umngane wami uthe uyazi, kodwa uzimisele ukusebenza kanzima. Ngicabanga ukuthi ukhuluma iqiniso. Ngicabanga futhi ukuthi kungcono aqale ahlale khona isikhathi esifushane. Uma ethanda leyo ndawo, angathenga indlu khona. Mina ngithanda ukuhlala edolobheni, ngoba umsebenzi wami ukhona lapha, kodwa ngizovakashela umngane wami ngamaholide.",
    "Reports several statements with uthe and one with utshele … ukuthi, then adds the writer's own view with ngicabanga ukuthi."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Mhlawumbe, cishe, kungenzeka: hedging",
  "goal": "Soften or strengthen a claim precisely, from perhaps and probably to certainly, in speech and formal writing.",
  "can": [
   "Hedge with mhlawumbe, cishe and the potential -nga-: ingaba, ungathola",
   "Use impersonal frames: kungenzeka, kunamathuba okuthi, akucatshangwa ukuthi",
   "Attribute a claim to a source with lukhombisa ukuthi and mark certainty with nakanjani"
  ],
  "words": [
   [
    "mhlawumbe",
    "perhaps, maybe",
    "adv"
   ],
   [
    "cishe",
    "probably; almost",
    "adv"
   ],
   [
    "kungenzeka",
    "it may be that, it is possible",
    "phrase"
   ],
   [
    "nakanjani",
    "certainly, definitely",
    "adv"
   ],
   [
    "kunamathuba okuthi",
    "it is likely that",
    "phrase"
   ],
   [
    "akucatshangwa ukuthi",
    "it is not thought that",
    "phrase"
   ],
   [
    "lukhombisa ukuthi",
    "it shows that, it suggests that",
    "phrase"
   ],
   [
    "ingaba",
    "it could be",
    "v"
   ],
   [
    "isazi",
    "expert",
    "n"
   ],
   [
    "ingqondo",
    "sense, mind",
    "n"
   ],
   [
    "lusanda kuqala",
    "it has only just begun",
    "phrase"
   ],
   [
    "kuyiqiniso",
    "it is true",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Hedging and degrees of certainty",
   "summary": "Soften a claim with an adverb such as mhlawumbe: Amasafari mhlawumbe yinto enkulu kunazo zonke edonsa izivakashi e-Afrika (Safaris are perhaps the greatest tourism draw in Africa).",
   "body": [
    "The simplest hedges are adverbs placed inside the clause: **mhlawumbe** (perhaps) and **cishe** (probably, almost). Compare **Amasafari mhlawumbe yinto enkulu kunazo zonke edonsa izivakashi e-Afrika** (Safaris are perhaps the greatest tourism draw in Africa) with **Isimo sezulu esibandayo cishe yiyo kuphela ingozi engokoqobo …** (Cold weather is perhaps the only real danger …).",
    "The potential infix **-nga-** turns a statement into a possibility: **I-GDP yaseShayina ingaba nkulu kuneyaseMelika emashumini amabili eminyaka** (China's GDP could be larger than the United States within two decades). Combined with cishe it gives a cautious prediction: **cishe ungathola izinhlobo eziningi endaweni yangakini** (you can probably find many types in your home region).",
    "Impersonal frames with **ku-** put distance between the speaker and the claim. **Kungenzeka** (it may be that) is followed by a subjunctive: **Kungenzeka abanye bangavumi** (Some may not agree). **Kunamathuba okuthi** means 'there is a likelihood that': **uthe kunamathuba okuthi ukuqubuka kwesifo kubangelwe abagcini bokuthula** (stated the outbreak was likely caused by the peacekeepers). The negative passive **akucatshangwa ukuthi** (it is not thought that) is a typical formal hedge: **Nokho, akucatshangwa ukuthi zenze noma imuphi umonakalo enqoleni**.",
    "In academic writing a claim is often attributed to its source with **-khombisa ukuthi** (shows, suggests that): **Olunye ucwaningo lukhombisa ukuthi lesi sifo kumelwe sibe nengozi yokubangela ukufa encane …** (Some studies suggest that …). At the opposite end of the scale, **nakanjani** marks full certainty: **bekungalungile nakanjani** (it certainly wasn't fair)."
   ],
   "ex": [
    [
     "Amasafari mhlawumbe yinto enkulu kunazo zonke edonsa izivakashi e-Afrika futhi yinto ethandwa yizivakashi eziningi.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Ikhofi lingomunye wemikhiqizo yomhlaba okuhwetshwa ngawo kakhulu, futhi cishe ungathola izinhlobo eziningi endaweni yangakini.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "I-GDP yaseShayina ingaba nkulu kuneyaseMelika emashumini amabili eminyaka.",
     "China's GDP could be larger than the United States within two decades."
    ],
    [
     "\"Kungenzeka abanye bangavumi kodwa anginandaba.",
     "\"Some may not agree but I don't care."
    ],
    [
     "UDanielle Lantagne, isazi se-UN sesifo, uthe kunamathuba okuthi ukuqubuka kwesifo kubangelwe abagcini bokuthula.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Nokho, akucatshangwa ukuthi zenze noma imuphi umonakalo enqoleni.",
     "However, they are not thought to have caused any damage to the shuttle."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: Some may not agree but I don't care.",
     [
      "Kungenzeka abanye bangavumi kodwa anginandaba."
     ]
    ],
    [
     "Say in Zulu: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Lokho bekungenzi ingqondo kimi; bekungalungile nakanjani."
     ]
    ],
    [
     "Say in Zulu: China's GDP could be larger than the United States within two decades.",
     [
      "I-GDP yaseShayina ingaba nkulu kuneyaseMelika emashumini amabili eminyaka."
     ]
    ],
    [
     "Say in Zulu: However, they are not thought to have caused any damage to the shuttle.",
     [
      "Nokho, akucatshangwa ukuthi zenze noma imuphi umonakalo enqoleni."
     ]
    ],
    [
     "Say in Zulu: Cold weather is perhaps the only real danger the unprepared will face.",
     [
      "Isimo sezulu esibandayo cishe yiyo kuphela ingozi engokoqobo abangazilungiselele abazohlangabezana nayo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ucwaningo lusanda kuqala",
   "lines": [
    [
     "A",
     "Ucwaningo lukhombisa ukuthini?",
     "What does the research show?"
    ],
    [
     "B",
     "Lukhombisa ukuthi isimo sezulu siyashintsha.",
     "It shows that the climate is changing."
    ],
    [
     "A",
     "Kuyiqiniso nakanjani?",
     "Is it definitely true?"
    ],
    [
     "B",
     "Mhlawumbe. Kungenzeka abanye bangavumi.",
     "Perhaps. Some may not agree."
    ],
    [
     "A",
     "Ngakho-ke ucwaningo lusanda kuqala?",
     "So the research has only just begun?"
    ],
    [
     "B",
     "Yebo, lusanda kuqala. Kodwa cishe kubalulekile.",
     "Yes, it has only just begun. But it is probably important."
    ]
   ],
   "qs": [
    {
     "q": "What does the research suggest?",
     "a": [
      "That the climate is changing",
      "the weather is changing"
     ]
    },
    {
     "q": "How certain is B about it?",
     "a": [
      "Not certain; perhaps",
      "only perhaps"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short, cautious report (120–150 words) on a study or forecast, keeping apart what is certain, what is probable and what is only possible.",
   "sub": "Attributes the main claim to a source (lukhombisa ukuthi), uses at least two hedges (mhlawumbe, kunamathuba okuthi, kungenzeka) and one marker of certainty (nakanjani).",
   "use": [
    "mhlawumbe",
    "kungenzeka",
    "nakanjani"
   ],
   "model": [
    "Olunye ucwaningo lukhombisa ukuthi isimo sezulu siyashintsha. Abacwaningi bathi izinsuku ezishisayo ziningi manje. Kunamathuba okuthi ihlobo elilandelayo lizoba nzima kakhulu, ikakhulukazi kubantu abadala kanye nezingane ezincane. Mhlawumbe ukushisa kwasebusuku kungaholela ezinkingeni zokulala, kodwa lokho akukaqinisekiswa. Kungenzeka futhi ukuthi kwezinye izindawo kube nenkinga yamanzi uma kungekho mvula eyanele. Nokho, kubalulekile ukuqaphela lapho sifunda imiphumela yocwaningo. Ucwaningo lusanda kuqala, futhi kungenzeka abanye ososayensi bangavumi. Akukaziwa nokuthi isimo sizofana yini kuzo zonke izindawo. Okuqinisekile ukuthi ukulungiselela kusenesikhathi kungcono kunokulinda inkinga. Ngakho-ke, kubalulekile ukulungiselela nakanjani. Okokuqala, kumelwe sisebenzise amanzi ngokucophelela. Okwesibili, kuhle ukutshala izihlahla eduze kwezindlu nezikole. Okwesithathu, abantu abadala kanye nabantu abahlala bodwa badinga ukunakekelwa uma kushisa kakhulu. Uma ihlobo lingabi nzima, lo msebenzi uzobe usasiza umphakathi. Okwamanje, kuhle ukulinda olunye ucwaningo ngaphambi kokuthatha izinqumo ezinkulu. Kodwa ukunakekela abantu kungaqala namuhla.",
    "Moves from an attributed finding through graded hedges to one firm recommendation marked with nakanjani."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Amaphesenti angu-…: describing data and trends",
  "goal": "Report figures, percentages, multiples and changes over time precisely.",
  "can": [
   "Give percentages with amaphesenti angu- + digits or with a written numeral",
   "Describe change with banda nga- … kusukela ngo- and multiples with izikhathi eziphindwe",
   "Set bounds with okungenani and ngaphezu kuka-"
  ],
  "words": [
   [
    "amaphesenti",
    "percent (plural)",
    "n"
   ],
   [
    "iphesenti",
    "percent, one percent",
    "n"
   ],
   [
    "okungenani",
    "at least",
    "adv"
   ],
   [
    "izikhathi eziphindwe",
    "times over (multiples)",
    "phrase"
   ],
   [
    "banda",
    "they increased",
    "v"
   ],
   [
    "sinyuke",
    "that it rise",
    "v"
   ],
   [
    "isibalo",
    "figure, count",
    "n"
   ],
   [
    "kusukela",
    "since, from",
    "prep"
   ],
   [
    "ububanzi",
    "width",
    "n"
   ],
   [
    "amamayela",
    "miles",
    "n"
   ],
   [
    "obanzi",
    "wide",
    "adj"
   ],
   [
    "ngaphezu kuka",
    "more than",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing figures, percentages and change",
   "summary": "Give a percentage with amaphesenti angu- and the figure: Newt Gingrich … ube ngowesibili ngamaphesenti angu-32 (came in second with 32 percent).",
   "body": [
    "A percentage is **amaphesenti** followed by the number. With digits the link is **angu-**: **ube ngowesibili ngamaphesenti angu-32** (came in second with 32 percent). When the number is written out, it agrees with amaphesenti like an adjective: **Amaphesenti ayishumi nesishiyagalombili abantu baseVenezuela awasebenzi** (Eighteen percent of Venezuelans are unemployed) and **amaphesenti angamashumi amathathu weMachu Picchu** (thirty percent of Machu Picchu).",
    "To describe a change, the size of the change takes **nga-** and the starting point takes **kusukela ngo-**: **labo ababengavumelani nokuthi i-Australia ibe iriphabhuliki banda ngamaphesenti angu-8 kusukela ngo-2008** (those who oppose Australia becoming a republic grew by 8 percent since 2008).",
    "Multiples use **izikhathi eziphindwe** (times over): **ubukhulu bomnotho waseShayina buye bakhula izikhathi eziphindwe ngo-90** (China's economic size has grown by 90 times). For a comparison, add **ngaphezu kuka-** and **kuna-**: **Unamanzi aphindwe izikhathi ezingaphezu kuka-8 kunomfula wesibili omkhulu** (It carries more than 8 times as much water as the second biggest river).",
    "Bounds and expectations: **okungenani** means 'at least', and a figure that is expected to change can be described with a relative clause: **Isibalo sabashonile okungenani singu-15, isibalo okulindelwe ukuba sinyuke** (The death toll is at least 15, a figure which is expected to rise)."
   ],
   "ex": [
    [
     "Owayengumkhulumeli Wendlu i-Newt Gingrich e-U.S. ube ngowesibili ngamaphesenti angu-32.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "Amaphesenti ayishumi nesishiyagalombili abantu baseVenezuela awasebenzi, futhi iningi lalabo abasebenzayo libambe amatoho.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "Phakathi kwabantu abangu-1,400 abavote ngaphambi kokhetho lukahulumeni 2010, labo ababengavumelani nokuthi i-Australia ibe iriphabhuliki banda ngamaphesenti angu-8 kusukela ngo-2008.",
     "Out of 1,400 people polled prior to the 2010 federal election, those who oppose Australia becoming a republic grew by 8 per cent since 2008."
    ],
    [
     "Kusukela lapho, ubukhulu bomnotho waseShayina buye bakhula izikhathi eziphindwe ngo-90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Isibalo sabashonile okungenani singu-15, isibalo okulindelwe ukuba sinyuke.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Ngo-1976, amaphesenti angamashumi amathathu weMachu Picchu ayebuyiselwe esimweni sasekuqaleni futhi ukubuyiselwa kusaqhubeka kuze kube namuhla.",
     "By 1976, thirty percent of Machu Picchu had been restored and restoration continues till today."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent.",
     [
      "Owayengumkhulumeli Wendlu i-Newt Gingrich e-U.S. ube ngowesibili ngamaphesenti angu-32."
     ]
    ],
    [
     "Say in Zulu: Since then, China's economic size has grown by 90 times.",
     [
      "Kusukela lapho, ubukhulu bomnotho waseShayina buye bakhula izikhathi eziphindwe ngo-90."
     ]
    ],
    [
     "Say in Zulu: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Isibalo sabashonile okungenani singu-15, isibalo okulindelwe ukuba sinyuke."
     ]
    ],
    [
     "Say in Zulu: By 1976, thirty percent of Machu Picchu had been restored and restoration continues till today.",
     [
      "Ngo-1976, amaphesenti angamashumi amathathu weMachu Picchu ayebuyiselwe esimweni sasekuqaleni futhi ukubuyiselwa kusaqhubeka kuze kube namuhla."
     ]
    ],
    [
     "Say in Zulu: The Amazon is also the widest river on Earth, at times six miles wide.",
     [
      "I-Amazon ibuye ibe umfula obanzi kunayo yonke eMhlabeni, kwezinye izikhathi amamayela ayisithupha ububanzi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ukuvota e-Australia",
   "lines": [
    [
     "A",
     "Bangaki abantu abavote?",
     "How many people were polled?"
    ],
    [
     "B",
     "Abantu abangu-1,400.",
     "1,400 people."
    ],
    [
     "A",
     "Bangaki abafuna iriphabhuliki?",
     "How many want a republic?"
    ],
    [
     "B",
     "Amaphesenti angu-29 afuna iriphabhuliki ngokushesha.",
     "29 percent want a republic quickly."
    ],
    [
     "A",
     "Kanti labo ababengavumelani nokuthi i-Australia ibe iriphabhuliki?",
     "And those who opposed Australia becoming a republic?"
    ],
    [
     "B",
     "Banda ngamaphesenti angu-8 kusukela ngo-2008.",
     "They grew by 8 percent since 2008."
    ],
    [
     "A",
     "Ngiyabonga. Lokho kubalulekile.",
     "Thank you. That is important."
    ],
    [
     "B",
     "Yebo, kubalulekile kakhulu.",
     "Yes, it is very important."
    ]
   ],
   "qs": [
    {
     "q": "How many people were polled?",
     "a": [
      "1,400",
      "1400"
     ]
    },
    {
     "q": "By how much did the opponents of a republic grow since 2008?",
     "a": [
      "8 percent",
      "by 8 percent"
     ]
    }
   ]
  },
  "text": {
   "title": "UMfula i-Amazon",
   "kind": "Article",
   "paras": [
    [
     "UMfula i-Amazon ngumfula wesibili omude nomkhulu kunayo yonke eMhlabeni. Unamanzi aphindwe izikhathi ezingaphezu kuka-8 kunomfula wesibili omkhulu kunayo yonke.",
     "The Amazon River is the second longest and the biggest river on Earth. It carries more than 8 times as much water as the second biggest river."
    ],
    [
     "I-Amazon ibuye ibe umfula obanzi kunayo yonke eMhlabeni, kwezinye izikhathi amamayela ayisithupha ububanzi. Amaphesenti angu-20 agcwele amanzi ageleza esuka emifuleni yepulanethi aye ezilwandle asuka e-Amazon.",
     "The Amazon is also the widest river on Earth, at times six miles wide. A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ],
    [
     "Umfula i-Amazon oyinhloko ungama-6,387 km (amamayela angu-3,980). Uqoqa amanzi kusuka emifudlaneni eyizinkulungwane.",
     "The main Amazon River is 6,387 km (3,980 miles). It collects water from thousands of smaller rivers."
    ]
   ],
   "qs": [
    {
     "q": "How many times as much water as the second biggest river does the Amazon carry?",
     "a": [
      "More than 8 times",
      "more than eight times"
     ]
    },
    {
     "q": "What share of the water that rivers pour into the oceans comes from the Amazon?",
     "a": [
      "20 percent",
      "a fifth"
     ]
    },
    {
     "q": "How long is the main Amazon River?",
     "a": [
      "6,387 km",
      "3,980 miles"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Okusho ukuthi: explaining and paraphrasing",
  "goal": "Define a term, give its name, restate an idea in plainer words and draw out what it implies.",
  "can": [
   "Explain a term or draw a consequence with okusho ukuthi",
   "Name something with okwaziwa ngokuthi and ibizwa ngokuthi",
   "List or restate with okungukuthi"
  ],
  "words": [
   [
    "okusho ukuthi",
    "which means that",
    "phrase"
   ],
   [
    "okungukuthi",
    "that is, namely",
    "phrase"
   ],
   [
    "okwaziwa ngokuthi",
    "known as",
    "phrase"
   ],
   [
    "ibizwa ngokuthi",
    "it is called",
    "phrase"
   ],
   [
    "lisho",
    "it means",
    "v"
   ],
   [
    "elithi",
    "called, which says",
    "phrase"
   ],
   [
    "izakhiwo",
    "structures, buildings",
    "n"
   ],
   [
    "eziyinhloko",
    "main, principal",
    "adj"
   ],
   [
    "isiko",
    "custom, culture",
    "n"
   ],
   [
    "izimbali",
    "flowers",
    "n"
   ],
   [
    "eqhakaza",
    "blossoming",
    "v"
   ],
   [
    "indilinga",
    "ball, sphere",
    "n"
   ]
  ],
  "grammar": {
   "title": "Defining, naming and restating",
   "summary": "Explain a term with okusho ukuthi: ibizwa ngokuthi yi-photosphere, okusho ukuthi “indilinga yokukhanya” (is called the photosphere, which means 'ball of light').",
   "body": [
    "**okusho ukuthi** (which means) follows a term to explain it: **Ingxenye engaphandle esiyibonayo lapho sibuka iLanga ibizwa ngokuthi yi-photosphere, okusho ukuthi “indilinga yokukhanya”**. Placed after a whole clause, it draws out what that clause implies: **ungabona ubusuku obuthatha amahora angaphezu kuka-24, okusho ukuthi ilanga alisi ngaphezu komkhathizwe** (you will experience the polar night, which means that the sun doesn't rise above the horizon).",
    "These ok- forms refer back to the whole preceding idea rather than to one noun, which is why they can follow either a single word or a full statement, as in **Amanye ama-athomu anobuphakathi obuxegayo okusho ukuthi avame ukuphuka …** (Some atoms have unstable nuclei which means that they tend to break apart …).",
    "To give the name of something, use **okwaziwa ngokuthi** (known as) inside the sentence, or **ibizwa ngokuthi** (it is called) as the main verb: **Ukubuka ama-cherry eqhakaza, okwaziwa ngokuthi i-hanami, kube ingxenye yesiko laseJapani** (Cherry blossom viewing, known as hanami, has been a part of Japanese culture).",
    "**okungukuthi** (that is, namely) introduces a list or a plainer restatement: **IMachu Picchu yenziwa izakhiwo ezintathu eziyinhloko, okungukuthi i-Intihuatana, i-Temple of the Sun, kanye ne-Room of the Three Windows**. In brackets it glosses a technical phrase: **(okungukuthi, ukuphefumula ukhiphe umoya)** (that is, breathe out)."
   ],
   "ex": [
    [
     "Ingxenye engaphandle esiyibonayo lapho sibuka iLanga ibizwa ngokuthi yi-photosphere, okusho ukuthi “indilinga yokukhanya”.",
     "The outer-part we see when we look at the Sun is called the photosphere, which means \"ball of light\"."
    ],
    [
     "Uma uvakashela izindawo zase-Arctic noma e-Aantarctic ebusika ungabona ubusuku obuthatha amahora angaphezu kuka-24, okusho ukuthi ilanga alisi ngaphezu komkhathizwe.",
     "If you visit the Arctic or Antarctic areas in the winter you will experience the polar night, which means that the sun doesn't rise above the horizon."
    ],
    [
     "Amanye ama-athomu anobuphakathi obuxegayo okusho ukuthi avame ukuphuka lapho eqhikinyezwa kancane noma lapho engaqhikinyezwanga.",
     "Some atoms have unstable nuclei which means that they tend to break apart with little or no nudging."
    ],
    [
     "Ukubuka ama-cherry eqhakaza, okwaziwa ngokuthi i-hanami, kube ingxenye yesiko laseJapani kusukela ngekhulu lama-8 leminyaka.",
     "Cherry blossom viewing, known as hanami, has been a part of Japanese culture since the 8th century."
    ],
    [
     "IMachu Picchu yenziwa izakhiwo ezintathu eziyinhloko, okungukuthi i-Intihuatana, i-Temple of the Sun, kanye ne-Room of the Three Windows.",
     "Machu Picchu consist of three main structures, namely Intihuatana, the Temple of the Sun, and the Room of the Three Windows."
    ],
    [
     "Izitshalo zenza i-oxygen leyo ephefumulwa abantu, futhi zithatha i-carbon-dioxide leyo ekhishwa abantu (okungukuthi, ukuphefumula ukhiphe umoya).",
     "Plants make oxygen which humans breathe, and they take in carbon-dioxide which humans exhale (that is, breathe out)."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: Cherry blossom viewing, known as hanami, has been a part of Japanese culture since the 8th century.",
     [
      "Ukubuka ama-cherry eqhakaza, okwaziwa ngokuthi i-hanami, kube ingxenye yesiko laseJapani kusukela ngekhulu lama-8 leminyaka."
     ]
    ],
    [
     "Say in Zulu: Some atoms have unstable nuclei which means that they tend to break apart with little or no nudging.",
     [
      "Amanye ama-athomu anobuphakathi obuxegayo okusho ukuthi avame ukuphuka lapho eqhikinyezwa kancane noma lapho engaqhikinyezwanga."
     ]
    ],
    [
     "Say in Zulu: The outer part we see when we look at the Sun is called the photosphere, which means 'ball of light'.",
     [
      "Ingxenye engaphandle esiyibonayo lapho sibuka iLanga ibizwa ngokuthi yi-photosphere, okusho ukuthi “indilinga yokukhanya”."
     ]
    ],
    [
     "Say in Zulu: Machu Picchu consists of three main structures, namely Intihuatana, the Temple of the Sun, and the Room of the Three Windows.",
     [
      "IMachu Picchu yenziwa izakhiwo ezintathu eziyinhloko, okungukuthi i-Intihuatana, i-Temple of the Sun, kanye ne-Room of the Three Windows."
     ]
    ],
    [
     "Say in Zulu: Sikhs call their religion Gurmat, which means 'the way of the guru'.",
     [
      "Ama-Sikh abiza inkolo yawo ngokuthi yiGurmat, okusho ukuthi “indlela yomfundisi”."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lisho ukuthini?",
   "lines": [
    [
     "A",
     "Igama elithi \"hanami\" lisho ukuthini?",
     "What does the word \"hanami\" mean?"
    ],
    [
     "B",
     "Lisho ukubuka ama-cherry eqhakaza.",
     "It means viewing cherry trees in blossom."
    ],
    [
     "A",
     "Okungukuthi, sibuka izimbali?",
     "That is, we look at flowers?"
    ],
    [
     "B",
     "Yebo. Lokhu kube ingxenye yesiko laseJapani.",
     "Yes. This has been a part of Japanese culture."
    ],
    [
     "A",
     "Kusukela nini?",
     "Since when?"
    ],
    [
     "B",
     "Kusukela ngekhulu lama-8 leminyaka.",
     "Since the 8th century."
    ],
    [
     "A",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does hanami mean?",
     "a": [
      "Viewing cherry blossoms",
      "cherry blossom viewing"
     ]
    },
    {
     "q": "Since when has it been part of Japanese culture?",
     "a": [
      "Since the 8th century",
      "the 8th century"
     ]
    }
   ]
  }
 }
]);
