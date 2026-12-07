import { advBlock } from './_adv.js';

// Xhosa B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_XH = advBlock('xh', 25, [
 {
  "level": "A2",
  "title": "Ndingathetha no…? Phone calls and letters",
  "goal": "Make a polite phone call, ask someone to hold or call back, and write a short personal letter.",
  "can": [
   "Ask for someone on the phone with Ndingathetha no…?",
   "Make polite requests with khawu- and nceda u-: Khawubambe njalo, Nceda unditsalele",
   "Thank someone for a letter: Enkosi kakhulu ngeleta yakho"
  ],
  "words": [
   [
    "ifowuni",
    "phone",
    "n"
   ],
   [
    "ndingathetha",
    "may I speak",
    "v"
   ],
   [
    "ndingasebenzisa",
    "may I use",
    "v"
   ],
   [
    "khawubambe njalo",
    "hold the line",
    "phrase"
   ],
   [
    "unditsalele",
    "phone me",
    "v"
   ],
   [
    "ngelinye ixesha",
    "another time, later",
    "phrase"
   ],
   [
    "khawuvale",
    "please close",
    "v"
   ],
   [
    "ngeleta",
    "for the letter",
    "phrase"
   ],
   [
    "iintsuku ezimbalwa",
    "a few days",
    "phrase"
   ],
   [
    "ndizobuyela",
    "I am going back to",
    "v"
   ],
   [
    "bendifuna ukubuza",
    "I wanted to ask",
    "phrase"
   ],
   [
    "ndingahlala",
    "may I stay",
    "v"
   ],
   [
    "sobonana",
    "we will see each other",
    "v"
   ],
   [
    "ndiziva ngcono",
    "I feel better",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite requests on the phone",
   "summary": "Put ndinga- before a verb to ask permission: Ndingathetha noBill? (May I speak to Bill?)",
   "body": [
    "To ask permission, add **ndinga-** to the verb: **ndinga-** + **thetha** gives **Ndingathetha** (may I speak). On the phone you say **Ndingathetha noBill?** (May I speak to Bill?). The same prefix gives **Ingaba ndingasebenzisa ifowuni yakho?** (Can I maybe use your phone?).",
    "To ask someone else to do something politely, Xhosa has two common openers. **Khawu-** is joined to the verb, which ends in **-e**: **Khawuvale ifestile.** (Please close the window.) and, on the phone, **Khawubambe njalo.** (Hold the line.)",
    "The other opener is **nceda** (please) followed by **u-** and a verb ending in **-e**: **Nceda uvale ifestile.** (Please close the window.) An object can sit inside the verb: **Nceda unditsalele ngelinye ixesha.** (Please phone later.), literally 'please phone me another time', where **-ndi-** is 'me'.",
    "A polite call usually opens with a greeting and your name, using **ngu-** + name + **lo** (this is): **Molo. NguJoe Carlton lo. Ndingathetha noMichael?** (Hello. This is Joe Carlton. May I speak to Michael?)",
    "In a letter, thank the reader with **Enkosi kakhulu ngeleta yakho.** (Thank you very much for your letter.) and make a softer request with **bendifuna ukubuza** (I wanted to ask): **Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa.** (I was wondering if you'd let me stay with you for a few days.)"
   ],
   "ex": [
    [
     "Ndingathetha noBill?",
     "May I speak to Bill?"
    ],
    [
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ],
    [
     "Khawubambe njalo.",
     "Hold the line."
    ],
    [
     "Nceda unditsalele ngelinye ixesha.",
     "Please phone later."
    ],
    [
     "Khawuvale ifestile.",
     "Please close the window."
    ],
    [
     "Ingaba ndingasebenzisa ifowuni yakho?",
     "Can I maybe use your phone?"
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: May I speak to Bill?",
     [
      "Ndingathetha noBill?"
     ]
    ],
    [
     "Say in Xhosa: Please phone later.",
     [
      "Nceda unditsalele ngelinye ixesha."
     ]
    ],
    [
     "Say in Xhosa, using khawu-: Please close the window.",
     [
      "Khawuvale ifestile."
     ]
    ],
    [
     "Say in Xhosa, using nceda: Please close the window.",
     [
      "Nceda uvale ifestile."
     ]
    ],
    [
     "Say in Xhosa: Can I maybe use your phone?",
     [
      "Ingaba ndingasebenzisa ifowuni yakho?"
     ]
    ],
    [
     "On the phone, ask the caller to hold the line.",
     [
      "Khawubambe njalo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ifowuni: a call to a friend",
   "lines": [
    [
     "A",
     "Molo. NguJoe Carlton lo. Ndingathetha noMichael?",
     "Hello. This is Joe Carlton. May I speak to Michael?"
    ],
    [
     "B",
     "Molo, Joe! Uziva njani namhlanje?",
     "Hello, Joe! How do you feel today?"
    ],
    [
     "A",
     "Ndiziva ngcono namhlanje. Enkosi kakhulu ngeleta yakho.",
     "I feel better today. Thank you very much for your letter."
    ],
    [
     "B",
     "Kumnandi ukuva njalo.",
     "It's nice to hear that."
    ],
    [
     "A",
     "Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa.",
     "I was wondering if you'd let me stay with you for a few days."
    ],
    [
     "B",
     "Kulungile. Sobonana ngomso.",
     "That's fine. See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Who does Joe ask to speak to?",
     "a": [
      "Michael",
      "to Michael"
     ]
    },
    {
     "q": "What does Joe thank Michael for?",
     "a": [
      "his letter",
      "the letter"
     ]
    },
    {
     "q": "When will they see each other?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "Ileta: a letter from a friend",
   "kind": "Letter",
   "paras": [
    [
     "Enkosi kakhulu ngeleta yakho. Ndiziva ngcono namhlanje.",
     "Thank you very much for your letter. I feel better today."
    ],
    [
     "Ndilapha iintsuku ezimbalwa. Ngomso okanye ngoMgqibelo ndizobuyela eBhayi apho ndihlala khona.",
     "I'm here for a few days. Tomorrow or on Saturday I'm going back to P.E., where I live."
    ],
    [
     "Abamelwana abatsha bafikile. Nceda unditsalele ngelinye ixesha.",
     "The new neighbours have arrived. Please phone me another time."
    ]
   ],
   "qs": [
    {
     "q": "How does the writer feel today?",
     "a": [
      "better",
      "the writer feels better"
     ]
    },
    {
     "q": "Where does the writer live?",
     "a": [
      "in P.E.",
      "Port Elizabeth",
      "eBhayi"
     ]
    },
    {
     "q": "When is the writer going back home?",
     "a": [
      "tomorrow or on Saturday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend. Thank them for their letter, say how you feel, say how long you are staying, ask a favour politely and ask them to phone you.",
   "sub": "A thank-you with ngeleta, a sentence on how you feel, a polite request with bendifuna ukubuza, and nceda u-… -e to ask for a call.",
   "use": [
    "ngelinye ixesha",
    "bendifuna ukubuza",
    "iintsuku ezimbalwa"
   ],
   "model": [
    "Molo. Enkosi kakhulu ngeleta yakho. Ndiziva ngcono namhlanje. Ndilapha iintsuku ezimbalwa. Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa. Nceda unditsalele ngelinye ixesha.",
    "The model thanks, reports, asks softly with bendifuna ukubuza and ends with a polite nceda request."
   ]
  },
  "situations": [
   {
    "prompt": "You are on the phone and politely ask the person who answered to tell you to ring back at another time.",
    "criteria": [
     "Opens the request with nceda",
     "Includes the object ndi inside the verb"
    ],
    "model": [
     "Nceda unditsalele ngelinye ixesha.",
     "Please phone later."
    ],
    "evidence": [
     "Nceda unditsalele ngelinye ixesha.",
     "Please phone later."
    ]
   },
   {
    "prompt": "You are the person answering a call and politely ask the caller to wait on the line.",
    "criteria": [
     "Uses the khawu- opener",
     "Uses a verb ending in -e"
    ],
    "model": [
     "Khawubambe njalo.",
     "Hold the line."
    ],
    "evidence": [
     "Khawubambe njalo.",
     "Hold the line."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Athi, wathi: reporting what people said",
  "goal": "Report what a person, the police or an organisation said, and what someone told or hoped.",
  "can": [
   "Report speech with -thi: amapolisa athi…, wathi…, ithe…",
   "Use ukuba (that) after verbs such as -xelela (tell), -xoxa (argue) and -themba (hope)"
  ],
  "words": [
   [
    "athi",
    "they said (class 6, e.g. police)",
    "v"
   ],
   [
    "wathi",
    "he or she said",
    "v"
   ],
   [
    "ithe",
    "it said",
    "v"
   ],
   [
    "yathi",
    "it said (past)",
    "v"
   ],
   [
    "uxele",
    "he reported",
    "v"
   ],
   [
    "waxoxa",
    "he argued",
    "v"
   ],
   [
    "yamxelela",
    "it told him",
    "v"
   ],
   [
    "ijaji",
    "judge",
    "n"
   ],
   [
    "amapolisa",
    "police",
    "n"
   ],
   [
    "ndithemba",
    "I hope",
    "v"
   ],
   [
    "lukholelwa",
    "believes (of a group)",
    "v"
   ],
   [
    "ngokukodwa",
    "specifically",
    "adv"
   ],
   [
    "isiganeko",
    "incident",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech with -thi and ukuba",
   "summary": "The verb -thi (say) takes the subject's prefix and is followed directly by what was said: Amapolisa athi arhanela ugqirha we-Daesh (ISIL) otyholwa ngohlaselo. (Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.)",
   "body": [
    "To report what someone says, use the verb **-thi** (say) with the subject prefix of the speaker. With **amapolisa** (police) it is **athi**: **Amapolisa athi arhanela ugqirha we-Daesh (ISIL) otyholwa ngohlaselo.** The reported words follow straight after **athi**, with no separate word for 'that'.",
    "The prefix changes with the speaker. A person in the past: **Umfazi wathi yena wobafundisa rhoqo abakhe abantwana.** (The woman said she would always educate her own children.) An organisation named with an i- noun: **I-US Navy nayo ithe iyasiphanda esi siganeko.** (The US Navy also said they were investigating the incident.) A man (indoda) in the distant past: **indoda egama linguAristarchus yathi iSolar System yajikeleza iLanga.**",
    "Present reports work the same way: **i-National Hurricane Center (NHC) ithi xa kunje u-Jerry akayongozi kule ndawo.** (The NHC says that at this point Jerry poses no threat to land.)",
    "Other verbs of telling, arguing, believing and hoping take **ukuba** (that) before the reported clause: **Ijaji yamxelela u-Blake ukuba “bekungekho kunceda” wayezakuya ejele.** (The judge told Blake it was 'almost inevitable' he was going to be sent to jail.) Compare **Ndithemba ukuba uzofika ngoMgqibelo.** (I hope she will arrive on Saturday.) and **uHsieh uphinde waxoxa ukuba…** (Hsieh also argued that…).",
    "Notice **yamxelela**: **-xelela** (tell) carries the object **-m-** (him) inside the verb, before the stem, and the person is then named: **u-Blake**."
   ],
   "ex": [
    [
     "Amapolisa athi arhanela ugqirha we-Daesh (ISIL) otyholwa ngohlaselo.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "I-US Navy nayo ithe iyasiphanda esi siganeko.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Umfazi wathi yena wobafundisa rhoqo abakhe abantwana.",
     "The woman said she would always educate her own children."
    ],
    [
     "Ijaji yamxelela u-Blake ukuba “bekungekho kunceda” wayezakuya ejele.",
     "The judge told Blake it was 'almost inevitable' he was going to be sent to jail."
    ],
    [
     "Ndithemba ukuba uzofika ngoMgqibelo.",
     "I hope she will arrive on Saturday."
    ],
    [
     "i-National Hurricane Center (NHC) ithi xa kunje u-Jerry akayongozi kule ndawo.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: The US Navy also said they were investigating the incident.",
     [
      "I-US Navy nayo ithe iyasiphanda esi siganeko."
     ]
    ],
    [
     "Say in Xhosa: The woman said she would always educate her own children.",
     [
      "Umfazi wathi yena wobafundisa rhoqo abakhe abantwana."
     ]
    ],
    [
     "Say in Xhosa: I hope she will arrive on Saturday.",
     [
      "Ndithemba ukuba uzofika ngoMgqibelo."
     ]
    ],
    [
     "Say in Xhosa: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Amapolisa athi arhanela ugqirha we-Daesh (ISIL) otyholwa ngohlaselo."
     ]
    ],
    [
     "Say in Xhosa: The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land.",
     [
      "i-National Hurricane Center (NHC) ithi xa kunje u-Jerry akayongozi kule ndawo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Iindaba: talking about the news",
   "lines": [
    [
     "A",
     "Amapolisa athi arhanela ugqirha we-Daesh (ISIL) otyholwa ngohlaselo.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "B",
     "I-US Navy nayo ithe iyasiphanda esi siganeko.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "A",
     "Ijaji yamxelela u-Blake ukuba “bekungekho kunceda” wayezakuya ejele.",
     "The judge told Blake it was 'almost inevitable' he was going to be sent to jail."
    ],
    [
     "B",
     "Laa nto khange yenze ngqondo kum; ayibobulungisa tu.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "A",
     "Abanye banokungavumi kodwa andikhathali.",
     "Some may not agree but I don't care."
    ],
    [
     "B",
     "Ndiyaqonda ngoku.",
     "I understand now."
    ]
   ],
   "qs": [
    {
     "q": "What did the judge tell Blake?",
     "a": [
      "that he was going to jail",
      "he would go to jail"
     ]
    },
    {
     "q": "What does B think of the judge's decision?",
     "a": [
      "it was not fair",
      "unfair",
      "it made no sense"
     ]
    }
   ]
  },
  "text": {
   "title": "Iindaba ngokufutshane: news in brief",
   "kind": "Article",
   "paras": [
    [
     "Ngexesha lonyulo, uHsieh ube ngathi uthi uMa angaqhwesha emke kwelo lizwe ngexesha lobunzima. uHsieh uphinde waxoxa ukuba uMa ophuma kakuhle zifotweni unesitayile ngaphezu kobuntu.",
     "Hsieh implied during the election that Ma might flee the country during a time of crisis. Hsieh also argued that the photogenic Ma was more style than substance."
    ],
    [
     "UBlake wagwetyelwa ukuzama ukugqwetha ikhondo lobulungisa. Ijaji yamxelela u-Blake ukuba “bekungekho kunceda” wayezakuya ejele.",
     "Blake was also convicted of attempting to pervert the course of justice. The judge told Blake it was 'almost inevitable' he was going to be sent to jail."
    ],
    [
     "Omnye wabantu abazizityebi emhlabeni, u-Allen uxele ukuba utyale ubutyebi bakhe kuphononongo lwaselwandle kwaye waqala iphulo lakhe lokufumana iMusashi esusela emdleni wakudala wobomi kule mfazwe. Emva kokujonga ubunzulu bamanzi iinxalenye zayo ezaphukileyo zifunyanwe ngokusebenzisa iROV.",
     "One of the world's richest people, Allen has reportedly invested much of his wealth in marine exploration and began his quest to find the Musashi out of a lifelong interest in the war. Following seabed mapping the wreck was found using an ROV."
    ]
   ],
   "qs": [
    {
     "q": "What did Hsieh argue about Ma?",
     "a": [
      "that Ma was more style than substance",
      "more style than substance"
     ]
    },
    {
     "q": "What was Blake convicted of?",
     "a": [
      "attempting to pervert the course of justice",
      "perverting the course of justice"
     ]
    },
    {
     "q": "How was the Musashi wreck found?",
     "a": [
      "using an ROV",
      "with an ROV"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wakhe waya…? Experiences and results so far",
  "goal": "Ask about experiences, say what has recently happened, what has already happened so far and what is not yet known.",
  "can": [
   "Ask 'have you ever' with wakhe + past: Wakhe waya eParis?",
   "Say 'recently' with -sanda ku- and 'already… so far' with sele and ukuza kuthi ga ngoku",
   "Report results with -ile and ukusukela ngoko (since then)"
  ],
  "words": [
   [
    "wakhe waya",
    "have you ever been",
    "phrase"
   ],
   [
    "usanda",
    "he has just, recently",
    "v"
   ],
   [
    "sele",
    "already",
    "adv"
   ],
   [
    "ukuza kuthi ga ngoku",
    "so far, up to now",
    "phrase"
   ],
   [
    "ukusukela ngoko",
    "since then",
    "phrase"
   ],
   [
    "lihlile",
    "it has decreased",
    "v"
   ],
   [
    "lukhule",
    "it has grown",
    "v"
   ],
   [
    "bazirhoxisile",
    "they have cancelled them",
    "v"
   ],
   [
    "ikhonsathi",
    "concert",
    "n"
   ],
   [
    "alikaziwa",
    "it is still not known",
    "v"
   ],
   [
    "abathinjwa",
    "hostages",
    "n"
   ],
   [
    "behlanguliwe",
    "having been rescued",
    "v"
   ],
   [
    "iqela lomculo",
    "music group, band",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Experiences, recent events and results",
   "summary": "Ask about experience with wakhe + a past verb: Wakhe waya eParis? (Have you ever been to Paris?)",
   "body": [
    "To ask whether someone has ever done something, put **wakhe** before a past verb with the same subject: **Wakhe waya eParis?** (Have you ever been to Paris?). Both words carry the 'you' subject **wa-**.",
    "For something that happened only recently, use **-sanda ku-** with the next verb: **Usanda koyiswa nguRaonic kwiBrisbane Open.** (He recently lost against Raonic in the Brisbane Open.)",
    "The **-ile** ending often states a present result: **Inani labantu abatsha abafunda izibalo lihlile.** (The number of young people studying maths has decreased.) and **Abakwa -Aerosmith bazirhoxisile ikhonsathi ebezishiyekile kwithori zabo.** (Aerosmith have cancelled their remaining concerts on their tour.) Shorter examples: **Imvula iyekile.** (The rain has stopped.), **Abamelwana abatsha bafikile.** (The new neighbours have arrived.)",
    "**Sele** (already) and **ukuza kuthi ga ngoku** (so far) frame a running count: **Baliqela abathinjwa esele behlanguliwe kwaye ubuncinci bathandathu selebefile ukuza kuthi ga ngoku.** (Several hostages have been rescued and at least six have been confirmed dead so far.)",
    "**Ukusukela ngoko** (since then) links a past point to a result: **Ukusukela ngoko, ubungakanani boqoqosho lwase China lukhule ngokuphindwe ka-90.** For 'still not', the corpus shows the negative **alikaziwa** (is still not known): **Igama lakhe alikaziwa ngabasemagunyeni.**"
   ],
   "ex": [
    [
     "Wakhe waya eParis?",
     "Have you ever been to Paris?"
    ],
    [
     "Usanda koyiswa nguRaonic kwiBrisbane Open.",
     "He recently lost against Raonic in the Brisbane Open."
    ],
    [
     "Inani labantu abatsha abafunda izibalo lihlile.",
     "The number of young people studying maths has decreased."
    ],
    [
     "Baliqela abathinjwa esele behlanguliwe kwaye ubuncinci bathandathu selebefile ukuza kuthi ga ngoku.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Ukusukela ngoko, ubungakanani boqoqosho lwase China lukhule ngokuphindwe ka-90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Igama lakhe alikaziwa ngabasemagunyeni, nangona besazi ukuba ulilungu lesizwe saseUighur.",
     "His name is still unknown to authorities, although they do know he is a member of the Uighur ethnic group."
    ]
   ],
   "drills": [
    [
     "Ask in Xhosa: Have you ever been to Paris?",
     [
      "Wakhe waya eParis?"
     ]
    ],
    [
     "Say in Xhosa: He recently lost against Raonic in the Brisbane Open.",
     [
      "Usanda koyiswa nguRaonic kwiBrisbane Open."
     ]
    ],
    [
     "Say in Xhosa: The number of young people studying maths has decreased.",
     [
      "Inani labantu abatsha abafunda izibalo lihlile."
     ]
    ],
    [
     "Say in Xhosa: Since then, China's economic size has grown by 90 times.",
     [
      "Ukusukela ngoko, ubungakanani boqoqosho lwase China lukhule ngokuphindwe ka-90."
     ]
    ],
    [
     "Say in Xhosa: The new neighbours have arrived.",
     [
      "Abamelwana abatsha bafikile."
     ]
    ],
    [
     "Say in Xhosa: Aerosmith have cancelled their remaining concerts on their tour.",
     [
      "Abakwa -Aerosmith bazirhoxisile ikhonsathi ebezishiyekile kwithori zabo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ikhonsathi: a cancelled tour",
   "lines": [
    [
     "A",
     "Abakwa -Aerosmith bazirhoxisile ikhonsathi ebezishiyekile kwithori zabo.",
     "Aerosmith have cancelled their remaining concerts on their tour."
    ],
    [
     "B",
     "Bendiyilindele le nto.",
     "I was expecting this."
    ],
    [
     "A",
     "Iqela lomculo werock belilindeleke ukuba lihambele eMerika naseCanada kude kube ngee-16 zikaSeptemba.",
     "The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "B",
     "Wakhe waya eMerika?",
     "Have you ever been to America?"
    ],
    [
     "A",
     "Hayi. Kodwa umhlobo wam uhlala eBoston.",
     "No. But my friend lives in Boston."
    ],
    [
     "B",
     "Kumnandi ukuva njalo.",
     "It's nice to hear that."
    ]
   ],
   "qs": [
    {
     "q": "What has Aerosmith done?",
     "a": [
      "cancelled their remaining concerts",
      "cancelled concerts"
     ]
    },
    {
     "q": "Where does A's friend live?",
     "a": [
      "in Boston",
      "Boston"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Xa…, waza…: telling events in order",
  "goal": "Tell a short sequence of past events with when, and then, before, after, while and until.",
  "can": [
   "Say 'when' with xa + verb: Xa igosa lifika…",
   "Chain events with waza and kwade kwango- (until)",
   "Place events with emva kwe- (after), ngaphambi kwe- (before) and ngoxa (while)"
  ],
  "words": [
   [
    "waza",
    "and then (he/she)",
    "conj"
   ],
   [
    "kwade",
    "until",
    "conj"
   ],
   [
    "ngoxa",
    "while",
    "conj"
   ],
   [
    "igosa",
    "official",
    "n"
   ],
   [
    "lifika",
    "it arrives (class 5)",
    "v"
   ],
   [
    "isakhiwo",
    "building",
    "n"
   ],
   [
    "saqhushumba",
    "it exploded",
    "v"
   ],
   [
    "wabajoyina",
    "he joined them",
    "v"
   ],
   [
    "wahlala",
    "he stayed",
    "v"
   ],
   [
    "wagxothwa",
    "he was sacked",
    "v"
   ],
   [
    "wayesebenze",
    "he had worked",
    "v"
   ],
   [
    "ngokweengxelo",
    "according to reports",
    "adv"
   ],
   [
    "yadubula",
    "it exploded",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Use xa + a present-form verb for 'when' in a past story: Xa igosa lifika, isakhiwo saqhushumba. (When the official arrived, the apartment exploded.)",
   "body": [
    "**Xa** (when) introduces the background event; its verb keeps a simple present shape even in a past story, while the main verb is past: **Xa igosa lifika, isakhiwo saqhushumba.** (When the official arrived, the apartment exploded.) Here **lifika** agrees with **igosa**, and **saqhushumba** agrees with **isakhiwo**.",
    "To add the next event, use **waza** + a verb ending in **-a**: **Wabajoyina ngo-1945 waza wahlala kwade kwango-1958.** (He joined them in 1945 and stayed until 1958.) **Kwade kwango-** marks the end point, 'until'.",
    "**Emva kwe-** means 'after' and **ngaphambi kwe-** 'before'; both are followed by a noun: **UPiquet Jr. waye wagxothwa emva kweGrand Prix yaseHungary ka-2009.** and **Ngaphambi kweSimpsons uSimon wayesebenze kwimiboniso eliqela kwiindawo ezahlukeneyo.** In the second, **wayesebenze** (he had worked) puts the work earlier than the Simpsons.",
    "**Ngoxa** links two events at the same time, 'while': **Ijele yase-Iraq eyi-Abu Ghraib iye yatshiswa ngoxa bekukho uqhankqalazo.** (Iraq's Abu Ghraib prison has been set alight during a riot.)"
   ],
   "ex": [
    [
     "Xa igosa lifika, isakhiwo saqhushumba.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Wabajoyina ngo-1945 waza wahlala kwade kwango-1958.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "UPiquet Jr. waye wagxothwa emva kweGrand Prix yaseHungary ka-2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Ngaphambi kweSimpsons uSimon wayesebenze kwimiboniso eliqela kwiindawo ezahlukeneyo.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Ijele yase-Iraq eyi-Abu Ghraib iye yatshiswa ngoxa bekukho uqhankqalazo.",
     "Iraq's Abu Ghraib prison has been set alight during a riot."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: He joined them in 1945 and stayed until 1958.",
     [
      "Wabajoyina ngo-1945 waza wahlala kwade kwango-1958."
     ]
    ],
    [
     "Say in Xhosa: When the official arrived, the apartment exploded.",
     [
      "Xa igosa lifika, isakhiwo saqhushumba."
     ]
    ],
    [
     "Say in Xhosa: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "UPiquet Jr. waye wagxothwa emva kweGrand Prix yaseHungary ka-2009."
     ]
    ],
    [
     "Say in Xhosa: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "Ngaphambi kweSimpsons uSimon wayesebenze kwimiboniso eliqela kwiindawo ezahlukeneyo."
     ]
    ],
    [
     "Say in Xhosa: Iraq's Abu Ghraib prison has been set alight during a riot.",
     [
      "Ijele yase-Iraq eyi-Abu Ghraib iye yatshiswa ngoxa bekukho uqhankqalazo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kwenzeka ntoni? An explosion in Macbeth Street",
   "lines": [
    [
     "A",
     "Kwenzeka ntoni?",
     "What happened?"
    ],
    [
     "B",
     "Ngokweengxelo, indlu kwistrato Macbeth yadubula ngenxa yokuvuza kwegesi.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "A",
     "Nini?",
     "When?"
    ],
    [
     "B",
     "Xa igosa lifika, isakhiwo saqhushumba.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "B",
     "Akukho mntu owayengaphakathi kwindlu.",
     "No one was inside the apartment."
    ],
    [
     "A",
     "Kumnandi ukuva njalo.",
     "It's nice to hear that."
    ]
   ],
   "qs": [
    {
     "q": "Why did the apartment explode?",
     "a": [
      "because of a gas leak",
      "a gas leak"
     ]
    },
    {
     "q": "Was anyone inside?",
     "a": [
      "no",
      "no one was inside"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report (80–100 words) about an accident or event. Say what happened, when it happened in relation to other events, and whether anyone was hurt or present.",
   "sub": "An opening with ngokweengxelo, a xa clause for timing, a result sentence and a closing remark.",
   "use": [
    "ngokweengxelo",
    "igosa",
    "isakhiwo"
   ],
   "model": [
    "Kwenzeka ntoni izolo? Ngokweengxelo, indlu kwistrato Macbeth yadubula ngenxa yokuvuza kwegesi. Ummelwane wakhalaza malunga nokuvuza kwegesi. Inkampani yegesi yathumela igosa kuloo ndawo. Xa igosa lifika, isakhiwo saqhushumba. Akukho mntu owayengaphakathi kwindlu, kuba abantu abahlala apho babesemsebenzini. Umntu omnye owayehamba kufuphi nendlu wonzakala, waza wasiwa esibhedlele. Emva koko inqwelo yezigulane namapolisa zeza kunceda. Abacimi-mlilo bakwazi ukuwucima umlilo ngaphambi kokuba ufike kwezinye izindlu. Ngoxa abacimi-mlilo babesebenza, amapolisa acela abantu ukuba bahlale kude nesakhiwo. Akukho mntu uswelekileyo, kwaye umntu owonzakeleyo uza kubuyela ekhaya ngomso. Amapolisa aphanda ngale ngozi ngoku. Enkosi kwabo baye banceda.",
    "The model names its source with ngokweengxelo, orders the events with xa, emva koko, ngaphambi kokuba and ngoxa, and closes with the outcome. The details are invented for the exercise."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ngenxa ye…: causes and explanations",
  "goal": "Explain why something happens with ngenxa ye- / ngenxa yoku-, kubangelwa kukuba and ngoko.",
  "can": [
   "Give a cause with ngenxa ye- + noun or ngenxa yoku- + verb",
   "Say what something is caused by with kubangelwa kukuba",
   "Draw a consequence with ngoko (so)"
  ],
  "words": [
   [
    "inaliti",
    "needle",
    "n"
   ],
   [
    "idada",
    "it floats",
    "v"
   ],
   [
    "iintlanzi",
    "fish (plural)",
    "n"
   ],
   [
    "zidla ngokufa",
    "they often die",
    "phrase"
   ],
   [
    "emanzini",
    "in the water",
    "adv"
   ],
   [
    "kubangelwa",
    "it is caused",
    "v"
   ],
   [
    "kukuba",
    "by the fact that",
    "conj"
   ],
   [
    "ifuthe",
    "effect, impact",
    "n"
   ],
   [
    "izirhubuluzi",
    "reptiles",
    "n"
   ],
   [
    "ngaphezulu",
    "on top, above",
    "adv"
   ],
   [
    "yempumelelo",
    "of success",
    "n"
   ],
   [
    "kwaziwa",
    "it is known",
    "v"
   ]
  ],
  "grammar": {
   "title": "Expressing cause and consequence",
   "summary": "Ngenxa ye- + noun gives 'because of': Inaliti yentsimbi idada ngaphezu kwamanzi ngenxa yokubambana kwamanzi ngaphezulu. (The steel needle floats on top of the water because of surface tension.)",
   "body": [
    "**Ngenxa** (because of) joins a cause to the end of a sentence. Before a verb-noun it becomes **ngenxa yoku-**: **Iintlanzi zidla ngokufa ngenxa yokubakho kwetyhefu eninzi emanzini.** (Fish often die because of the high concentrations of the toxin in the waters.) and **Inaliti yentsimbi idada ngaphezu kwamanzi ngenxa yokubambana kwamanzi ngaphezulu.**",
    "Before an ordinary noun the joining vowel follows the noun's prefix: **ngenxa yefuthe layo** (because of its effect): **Ukubakho kwayo kwaziwa kuphela ngenxa yefuthe layo ekwandeni kwendalo.** (Its existence is known only because of its effects on the expansion of the universe.)",
    "The cause can also come first: **Ngenxa yempumelelo yabo ngenkwili, emva kwemfazwe abase Germans abathembakalanga ukuba basenonintsi lwazo.** (Because of their success with submarines, after the war Germans aren't trusted to have many of them.)",
    "To say what something is caused by, use the passive **kubangelwa** with **kukuba** (by the fact that): **Ukukhonqa kwamanzi angaphezulu kubangelwa kukuba amanzana angaphezulu atsalekela kwamanye…** (Surface tension happens because the water molecules at the surface are strongly attracted to each other…)",
    "To move from cause to consequence, use **ngoko** (so): **Izirhubuluzi eziziMosasaurus yayizezona zilwanyana zitya ezinye ngexesha lazo, ngoko zazingoyiki nto ngaphandle nje kwezinye iimosasaurs.** (Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs.)"
   ],
   "ex": [
    [
     "Inaliti yentsimbi idada ngaphezu kwamanzi ngenxa yokubambana kwamanzi ngaphezulu.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Iintlanzi zidla ngokufa ngenxa yokubakho kwetyhefu eninzi emanzini.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Ukubakho kwayo kwaziwa kuphela ngenxa yefuthe layo ekwandeni kwendalo.",
     "Its existence is known only because of its effects on the expansion of the universe."
    ],
    [
     "Ngenxa yempumelelo yabo ngenkwili, emva kwemfazwe abase Germans abathembakalanga ukuba basenonintsi lwazo.",
     "Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ],
    [
     "Izirhubuluzi eziziMosasaurus yayizezona zilwanyana zitya ezinye ngexesha lazo, ngoko zazingoyiki nto ngaphandle nje kwezinye iimosasaurs.",
     "Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: The steel needle floats on top of the water because of surface tension.",
     [
      "Inaliti yentsimbi idada ngaphezu kwamanzi ngenxa yokubambana kwamanzi ngaphezulu."
     ]
    ],
    [
     "Say in Xhosa: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Iintlanzi zidla ngokufa ngenxa yokubakho kwetyhefu eninzi emanzini."
     ]
    ],
    [
     "Say in Xhosa: Its existence is known only because of its effects on the expansion of the universe.",
     [
      "Ukubakho kwayo kwaziwa kuphela ngenxa yefuthe layo ekwandeni kwendalo."
     ]
    ],
    [
     "Say in Xhosa: Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs.",
     [
      "Izirhubuluzi eziziMosasaurus yayizezona zilwanyana zitya ezinye ngexesha lazo, ngoko zazingoyiki nto ngaphandle nje kwezinye iimosasaurs."
     ]
    ],
    [
     "Say in Xhosa: According to reports, an apartment on Macbeth Street exploded due to a gas leak.",
     [
      "Ngokweengxelo, indlu kwistrato Macbeth yadubula ngenxa yokuvuza kwegesi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kutheni? A science lesson",
   "lines": [
    [
     "A",
     "Kutheni inaliti yentsimbi idada?",
     "Why does the steel needle float?"
    ],
    [
     "B",
     "Inaliti yentsimbi idada ngaphezu kwamanzi ngenxa yokubambana kwamanzi ngaphezulu.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "A",
     "Kwaye iintlanzi?",
     "And the fish?"
    ],
    [
     "B",
     "Iintlanzi zidla ngokufa ngenxa yokubakho kwetyhefu eninzi emanzini.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "A",
     "Ndiyaqonda ngoku.",
     "I understand now."
    ],
    [
     "B",
     "Kumnandi ukuva njalo.",
     "It's nice to hear that."
    ]
   ],
   "qs": [
    {
     "q": "Why does the needle float?",
     "a": [
      "because of surface tension",
      "surface tension"
     ]
    },
    {
     "q": "Why do the fish often die?",
     "a": [
      "because of toxin in the water",
      "toxin"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ukubhloga, ukuvolontiya: verbs as nouns",
  "goal": "Use uku- verb-nouns and ubu- abstract nouns as subjects in formal explanations.",
  "can": [
   "Make an uku- verb-noun the subject, with ku- agreement: Ukumanyana emsebenzini kubalulekile",
   "Link verb-nouns to other nouns with kwe-: Ukusetyenziswa kwe-Intanethi",
   "Recognise ubu- abstract nouns: ubunzima, ubungakanani, ubutyebi"
  ],
  "words": [
   [
    "ukubhloga",
    "blogging",
    "n"
   ],
   [
    "isixhobo",
    "tool, device",
    "n"
   ],
   [
    "intsebenziswano",
    "collaboration",
    "n"
   ],
   [
    "ukusetyenziswa",
    "the use (of)",
    "n"
   ],
   [
    "inkcazelo",
    "information",
    "n"
   ],
   [
    "isantya",
    "pace, speed",
    "n"
   ],
   [
    "ukumanyana",
    "harmony, unity",
    "n"
   ],
   [
    "kubalulekile",
    "it is important",
    "v"
   ],
   [
    "umgudu",
    "effort",
    "n"
   ],
   [
    "ukuvolontiya",
    "volunteering",
    "n"
   ],
   [
    "umahluko",
    "difference",
    "n"
   ],
   [
    "ubunzima",
    "difficulty, strain",
    "n"
   ],
   [
    "ubutyebi",
    "wealth",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: uku- and ubu- nouns",
   "summary": "An uku- verb-noun can be a subject: Ukubhloga sisixhobo esikhuthaza intsebenziswano. (Blogging is a tool that inspires collaboration.)",
   "body": [
    "Any verb with **uku-** works as a noun ('the -ing'), and it can be the subject of a sentence: **Ukubhloga sisixhobo esikhuthaza intsebenziswano.** (Blogging is a tool that inspires collaboration.) Here **si-** before **isixhobo** means 'is'.",
    "Verbs and adjectives that follow an uku- subject agree with it through **ku-**: **Ukumanyana emsebenzini kubalulekile, kubethelela umgudu weqela…** (Workplace harmony is crucial, emphasizing group effort…). Both **kubalulekile** and **kubethelela** start with **ku-**.",
    "An uku- noun links to what it is about with **kwe-** (of): **Ukusetyenziswa kwe-Intanethi kwenza abafundi bakwazi ukufikelela kwinkcazelo ngamaxesha onke.** (The use of the Internet allows learners to have access to information at all times.) Note the passive **-setyenziswa** inside the noun: 'the being-used of the Internet'.",
    "An uku- noun can also be described by a copula: **Ukuvolontiya ngelixa undwendwela yindlela entle yokwenza umahluko…** (Volunteering while travelling is a great way to make a difference…), where **yi-** + **indlela** gives **yindlela** (is a way).",
    "Abstract qualities often take **ubu-**: **ubunzima** (difficulty) in **Olu hlaselo lwenza kubekho ubunzima kubudlelwane…** (The attack put a huge strain on relations…), **ubungakanani** (size) and **ubutyebi** (wealth)."
   ],
   "ex": [
    [
     "Ukubhloga sisixhobo esikhuthaza intsebenziswano, kwaye kukhuthaza abafundi ukuba bandise ukufunda nangaphaya kwesiko lesiqhelo leskolo.",
     "Blogging is a tool that inspires collaboration, and encourages students to extend learning well beyond the traditional school day."
    ],
    [
     "Ukumanyana emsebenzini kubalulekile, kubethelela umgudu weqela endaweni yokuncoma okuphunyezwe ngumntu ngamnye.",
     "Workplace harmony is crucial, emphasizing group effort rather than praising individual accomplishments."
    ],
    [
     "Ukusetyenziswa kwe-Intanethi kwenza abafundi bakwazi ukufikelela kwinkcazelo ngamaxesha onke.",
     "The use of the Internet and the World Wide Web allows learners to have access to information at all times."
    ],
    [
     "Ukuvolontiya ngelixa undwendwela yindlela entle yokwenza umahluko kodwa ayikokunikela nje kuphela.",
     "Volunteering while travelling is a great way to make a difference but it's not just about giving."
    ],
    [
     "Olu hlaselo lwenza kubekho ubunzima kubudlelwane obukhathi kweIndiya nePakistan.",
     "The attack put a huge strain on relations between India and Pakistan."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: Workplace harmony is crucial, emphasizing group effort rather than praising individual accomplishments.",
     [
      "Ukumanyana emsebenzini kubalulekile, kubethelela umgudu weqela endaweni yokuncoma okuphunyezwe ngumntu ngamnye."
     ]
    ],
    [
     "Say in Xhosa: The use of the Internet allows learners to have access to information at all times.",
     [
      "Ukusetyenziswa kwe-Intanethi kwenza abafundi bakwazi ukufikelela kwinkcazelo ngamaxesha onke."
     ]
    ],
    [
     "Say in Xhosa: Volunteering while travelling is a great way to make a difference but it's not just about giving.",
     [
      "Ukuvolontiya ngelixa undwendwela yindlela entle yokwenza umahluko kodwa ayikokunikela nje kuphela."
     ]
    ],
    [
     "Say in Xhosa: The attack put a huge strain on relations between India and Pakistan.",
     [
      "Olu hlaselo lwenza kubekho ubunzima kubudlelwane obukhathi kweIndiya nePakistan."
     ]
    ],
    [
     "Say in Xhosa: Traveling to Walt Disney World represents a major pilgrimage for many American families.",
     [
      "Ukuya kwiWalt Disney World kubonisa uhambo oluphambili kwiintsapho ezininzi zaseMelika."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Uhambo: travelling well",
   "lines": [
    [
     "A",
     "Ukuya kwiWalt Disney World kubonisa uhambo oluphambili kwiintsapho ezininzi zaseMelika.",
     "Traveling to Walt Disney World represents a major pilgrimage for many American families."
    ],
    [
     "B",
     "Ukuvolontiya ngelixa undwendwela yindlela entle yokwenza umahluko kodwa ayikokunikela nje kuphela.",
     "Volunteering while travelling is a great way to make a difference but it's not just about giving."
    ],
    [
     "A",
     "Zininzi izinto ekufuneka uzithathele ingqalelo ngaphambili naxa usiya kwenye indawo.",
     "There are many things you have to take into consideration before and when you travel somewhere."
    ],
    [
     "B",
     "Ungathanda nokujonga icebiso likarhulumente endaweni yelakho kuphela, kodwa ingcebiso yakhe yenzelwe abahlali babo.",
     "You may also wish to consult the advice of governments other than your own, but their advice is designed for their citizens."
    ],
    [
     "A",
     "Ndiyaqonda ngoku.",
     "I understand now."
    ],
    [
     "B",
     "Sekunjalo, lisebenzise icebiso labasemagunyeni, thobela zonke izalathisi, uze unikele ingqalelo kwizilumkiso zokhuseleko.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "qs": [
    {
     "q": "According to B, what is volunteering while travelling?",
     "a": [
      "a great way to make a difference",
      "a way to make a difference"
     ]
    },
    {
     "q": "Who is a foreign government's advice designed for?",
     "a": [
      "its own citizens",
      "their citizens"
     ]
    }
   ]
  },
  "text": {
   "title": "Ukufunda nge-Intanethi: learning online",
   "kind": "Article",
   "paras": [
    [
     "Ukusetyenziswa kwe-Intanethi kwenza abafundi bakwazi ukufikelela kwinkcazelo ngamaxesha onke. Ivumela abafundi ukuba bakwazi ukusebenza ngesantya abasifunayo baze balawule isantya semfundiso.",
     "The use of the Internet allows learners to have access to information at all times. It allows students the ability to work at their own pace and control the pace of instructional information."
    ],
    [
     "Ukubhloga sisixhobo esikhuthaza intsebenziswano, kwaye kukhuthaza abafundi ukuba bandise ukufunda nangaphaya kwesiko lesiqhelo leskolo. Kukho izinto ezincomekayo kwezi webhusayithi, zona ziquka ukukwazi ukwenza iphepha leklasi elinokuquka iiblogi, iividiyo, iifoto kunye nezinye iinkalo.",
     "Blogging is a tool that inspires collaboration, and encourages students to extend learning well beyond the traditional school day. There are positive aspects to these websites, which include being able to easily set up a class page which can include blogs, videos, photos, and other features."
    ],
    [
     "Ukufunda ngemidiya ephilayo kudinga ukuba ubenezakhono zalamaxesha kanti nezo zakudala, kunye nezixhobo oziphumelele kwizifundo zokulinganisa (ukuchaza ngamabali, izandi noku editha, ividiyo ukubalisa amabali njalo njalo.)",
     "Learning to create interactive media requires conventional and traditional skills, as well as tools mastered in interactive classes (storyboarding, audio and video editing, story telling, etc.)"
    ]
   ],
   "qs": [
    {
     "q": "What does the use of the Internet give learners?",
     "a": [
      "access to information at all times",
      "access to information"
     ]
    },
    {
     "q": "What does blogging inspire?",
     "a": [
      "collaboration"
     ]
    },
    {
     "q": "What can a class page include?",
     "a": [
      "blogs, videos, photos and other features",
      "blogs, videos and photos"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (100–130 words) for a school newsletter on how the Internet and blogging help learners. Make verb-nouns (uku-) the subjects of your sentences.",
   "sub": "At least three sentences with uku- subjects (ukusetyenziswa, ukubhloga, ukumanyana) and correct ku- agreement or a copula.",
   "use": [
    "ukubhloga",
    "intsebenziswano",
    "inkcazelo"
   ],
   "model": [
    "Ukusetyenziswa kwe-Intanethi kwenza abafundi bakwazi ukufikelela kwinkcazelo ngamaxesha onke. I-Intanethi ivumela abafundi ukuba bakwazi ukusebenza ngesantya abasifunayo. Ukubhloga sisixhobo esikhuthaza intsebenziswano, kwaye kukhuthaza abafundi ukuba bandise ukufunda nangaphaya kwesiko lesiqhelo leskolo. Ukubhloga kunceda ukuphucula ukubhala kwabafundi. Xa umfundi esazi ukuba abanye abantu baza kufunda umsebenzi wakhe, uzama ukubhala amagama achanileyo. Ukufunda iibhlogi zabanye abafundi kubanika izimvo ezintsha. Ukubuza imibuzo kulula, kuba abafundi banokubhalela utitshala nangaliphi na ixesha. Ukumanyana emsebenzini kubalulekile, kubethelela umgudu weqela endaweni yokuncoma okuphunyezwe ngumntu ngamnye. Kodwa ukusebenzisa i-Intanethi kufuna inkathalo. Ukukhetha inkcazelo echanileyo kubalulekile, kuba kukho izinto ezingeyonyani kwi-Intanethi. Ukuba nawe ufuna ukubhala kwibhlogi yesikolo sethu, thetha notitshala wakho. Ukusebenza kunye kuya kusinceda sonke sifunde ngakumbi.",
    "The model keeps uku- nouns as subjects and shows ku- agreement and the si- copula."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Inokuba, basenoku…: what may or could be",
  "goal": "Speculate about what may, could or might be the case with -noku-, -senoku- and -nokuba.",
  "can": [
   "Say 'may / could' with -noku- + verb: Abakhenkethi banokutyelela…",
   "Say 'could be' with -nokuba: inokuba nkulu, kunokuba sisakhiwo",
   "Report speculation with uqikelelwa ukuba"
  ],
  "words": [
   [
    "inokuba",
    "it could be",
    "v"
   ],
   [
    "banokutyelela",
    "they may visit",
    "v"
   ],
   [
    "basenokukhetha",
    "they may choose",
    "v"
   ],
   [
    "kunokubakho",
    "there may be",
    "v"
   ],
   [
    "sinokukhetha",
    "it may choose (class 7)",
    "v"
   ],
   [
    "banokungavumi",
    "they may not agree",
    "v"
   ],
   [
    "uqikelelwa",
    "he is speculated",
    "v"
   ],
   [
    "qweqwe",
    "crust",
    "n"
   ],
   [
    "libhityile",
    "it is thin",
    "v"
   ],
   [
    "kwisithuba",
    "within the period",
    "prep"
   ],
   [
    "andikhathali",
    "I don't care",
    "v"
   ],
   [
    "le cingane",
    "this theory",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Possibility and speculation with -noku-",
   "summary": "Put -noku- between the subject prefix and the verb for 'may / could': Abakhenkethi banokutyelela iindawo ezibangela umdla ezahlukahlukeneyo zelizwe. (Tourists may visit different landmarks of a particular country.)",
   "body": [
    "**-noku-** after the subject prefix makes a verb mean 'may' or 'can possibly': **ba-** + **noku-** + **tyelela** gives **banokutyelela** (they may visit): **Abakhenkethi banokutyelela iindawo ezibangela umdla ezahlukahlukeneyo zelizwe okanye basenokukhetha ukuya nje kwindawo enye.**",
    "With an extra **-se-**, **-senoku-** presents a further option: **basenokukhetha** (they may choose) in the same sentence. Compare **Esi sibini sinokukhetha ukwenza isicwangciso sokwamkelwa komntwana waso.** (These couples may choose to make an adoption plan for their baby.)",
    "With **-ba** (be), **-nokuba** means 'could be': **I-GDP yase China inokuba nkulu kune-United States kwisithuba samashumi amabini eminyaka.** (China's GDP could be larger than the United States within two decades.) With the impersonal **ku-**: **Ukuseta kunokuba sisakhiwo esidala esinembali…** (The setting might be an historic old building…).",
    "**Kunokubakho** (there may be) speculates about existence: **Kunokubakho i-maria engaphezulu kwicala elikufutshane kuba qweqwe libhityile.** (There may be more maria on the near side because the crust is thinner.) The negative goes after **-noku-**: **Abanye banokungavumi kodwa andikhathali.** (Some may not agree but I don't care.)",
    "To report other people's speculation, use the passive **uqikelelwa ukuba** (he is speculated to): **Uqikelelwa ukuba abalekele ubumongameli ngonyaka ka-2016.**"
   ],
   "ex": [
    [
     "Abakhenkethi banokutyelela iindawo ezibangela umdla ezahlukahlukeneyo zelizwe okanye basenokukhetha ukuya nje kwindawo enye.",
     "Tourists may visit different landmarks of a particular country or they may simply opt to focus on just one area."
    ],
    [
     "I-GDP yase China inokuba nkulu kune-United States kwisithuba samashumi amabini eminyaka.",
     "China's GDP could be larger than the United States within two decades."
    ],
    [
     "Kunokubakho i-maria engaphezulu kwicala elikufutshane kuba qweqwe libhityile. Kwakulula ukuba i-lava inyukele phezulu.",
     "There may be more maria on the near side because the crust is thinner. It was easier for lava to rise up to the surface."
    ],
    [
     "Esi sibini sinokukhetha ukwenza isicwangciso sokwamkelwa komntwana waso.",
     "These couples may choose to make an adoption plan for their baby."
    ],
    [
     "Uqikelelwa ukuba abalekele ubumongameli ngonyaka ka-2016.",
     "He is speculated to make a run for president in 2016."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: China's GDP could be larger than the United States within two decades.",
     [
      "I-GDP yase China inokuba nkulu kune-United States kwisithuba samashumi amabini eminyaka."
     ]
    ],
    [
     "Say in Xhosa: He is speculated to make a run for president in 2016.",
     [
      "Uqikelelwa ukuba abalekele ubumongameli ngonyaka ka-2016."
     ]
    ],
    [
     "Say in Xhosa: Some may not agree but I don't care.",
     [
      "Abanye banokungavumi kodwa andikhathali."
     ]
    ],
    [
     "Say in Xhosa: These couples may choose to make an adoption plan for their baby.",
     [
      "Esi sibini sinokukhetha ukwenza isicwangciso sokwamkelwa komntwana waso."
     ]
    ],
    [
     "Say in Xhosa: There may be more maria on the near side because the crust is thinner.",
     [
      "Kunokubakho i-maria engaphezulu kwicala elikufutshane kuba qweqwe libhityile."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Inyanga: a question about the moon",
   "lines": [
    [
     "A",
     "Kutheni kukho i-maria engaphezulu kwicala elikufutshane?",
     "Why are there more maria on the near side?"
    ],
    [
     "B",
     "Kunokubakho i-maria engaphezulu kwicala elikufutshane kuba qweqwe libhityile. Kwakulula ukuba i-lava inyukele phezulu.",
     "There may be more maria on the near side because the crust is thinner. It was easier for lava to rise up to the surface."
    ],
    [
     "A",
     "Ibhityile ngaphantsi kwezibuko?",
     "Is it thinner under the maria?"
    ],
    [
     "B",
     "Ewe. Ibhityile ngaphantsi kwezibuko ize ityebe ngaphantsi kwiindawo eziphakamileyo.",
     "Yes. It is thinner under the maria and thicker under the highlands."
    ],
    [
     "A",
     "Ndiyaqonda ngoku. Kodwa abanye banokungavumi.",
     "I understand now. But some may not agree."
    ],
    [
     "B",
     "Le cingane iyaphikasana nebango lokuba inyanga ayinanto yakwenza ngokupheleleyo nezinto ezenzeka kumhlaba.",
     "This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ]
   ],
   "qs": [
    {
     "q": "Why may there be more maria on the near side?",
     "a": [
      "because the crust is thinner",
      "the crust is thinner"
     ]
    },
    {
     "q": "Where is the crust thicker?",
     "a": [
      "under the highlands"
     ]
    }
   ]
  }
 }
]);
