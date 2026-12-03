import { advBlock } from './_adv.js';

// Kirundi B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RN = advBlock('rn', 29, [
 {
  "level": "A2",
  "title": "Kenshi, rimwe rimwe: how often",
  "goal": "Say how often you do things, from always to sometimes, and describe a regular routine.",
  "can": [
   "Say what you always do with nama and yama",
   "Use kenshi, rimwe rimwe and mu bisanzwe",
   "Say Ndagendayo uko umwaka utashe for yearly habits"
  ],
  "words": [
   [
    "kenshi",
    "often",
    "adv"
   ],
   [
    "rimwe rimwe",
    "sometimes",
    "phrase"
   ],
   [
    "mu bisanzwe",
    "usually",
    "phrase"
   ],
   [
    "nama",
    "I always",
    "v"
   ],
   [
    "yama",
    "he or she always",
    "v"
   ],
   [
    "anezerewe",
    "happy (he or she is)",
    "adj"
   ],
   [
    "n'amaguru",
    "on foot",
    "phrase"
   ],
   [
    "ibitabu",
    "books",
    "n"
   ],
   [
    "nsoma",
    "I read",
    "v"
   ],
   [
    "turagendayo",
    "we go there",
    "v"
   ],
   [
    "ndagendayo",
    "I go there",
    "v"
   ],
   [
    "uko umwaka utashe",
    "every year",
    "phrase"
   ],
   [
    "ndabigira",
    "I do it",
    "v"
   ],
   [
    "vyinshi",
    "a lot, many things",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Saying how often: -ama-, kenshi and rimwe rimwe",
   "summary": "Put -ama- after the subject for 'always': Nama ngenda n'amaguru (I always walk).",
   "body": [
    "To say that something always happens, Kirundi uses a helper verb built on **-ama-** placed straight after the subject prefix, and the main verb follows in its own form: **Nama ngenda n'amaguru** 'I always walk' (n- 'I' + ama), **Yama anezerewe** 'He's always happy' (a- 'he' + ama gives yama).",
    "**Kenshi** means 'often'. It follows the verb: **Turagendayo kenshi** 'We go there often'. It can also stand between the verb and its object: **Nsoma kenshi ibitabu** 'I often read books'.",
    "**Rimwe rimwe** 'sometimes' comes at the end: **Ndabigira rimwe rimwe** 'I do that sometimes'. **Mu bisanzwe** 'usually' opens the sentence: **Mu bisanzwe ndarya vyinshi** 'I usually eat a lot'.",
    "For something that happens once a year, add **uko umwaka utashe** 'every year' after the verb: **Ndagendayo uko umwaka utashe** 'I go there every year'."
   ],
   "ex": [
    [
     "Nama ngenda n'amaguru.",
     "I always walk."
    ],
    [
     "Yama anezerewe.",
     "He's always happy."
    ],
    [
     "Turagendayo kenshi.",
     "We go there often."
    ],
    [
     "Nsoma kenshi ibitabu.",
     "I often read books."
    ],
    [
     "Ndabigira rimwe rimwe.",
     "I do that sometimes."
    ],
    [
     "Ndagendayo uko umwaka utashe.",
     "I go there every year."
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: I always walk.",
     [
      "Nama ngenda n'amaguru."
     ]
    ],
    [
     "Say in Kirundi: We go there often.",
     [
      "Turagendayo kenshi."
     ]
    ],
    [
     "Say in Kirundi: I do that sometimes.",
     [
      "Ndabigira rimwe rimwe."
     ]
    ],
    [
     "Say in Kirundi: He's always happy.",
     [
      "Yama anezerewe."
     ]
    ],
    [
     "Say in Kirundi, starting with 'usually': I usually eat a lot.",
     [
      "Mu bisanzwe ndarya vyinshi."
     ]
    ],
    [
     "Say in Kirundi: I go there every year.",
     [
      "Ndagendayo uko umwaka utashe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ku kaminuza",
   "lines": [
    [
     "A",
     "Urakunda kwiga?",
     "Do you like to study?"
    ],
    [
     "B",
     "Nsoma kenshi ibitabu.",
     "I often read books."
    ],
    [
     "A",
     "Ugenda kw ishure hehe?",
     "Where do you go to school?"
    ],
    [
     "B",
     "Ndi umunyeshuri muri kaminuza. Nama ngenda n'amaguru.",
     "I'm a university student. I always walk."
    ],
    [
     "A",
     "Ndakunda kugenda n'amaguru. Ndabigira rimwe rimwe.",
     "I like to walk. I do it sometimes."
    ],
    [
     "B",
     "Turashobora kubonana.",
     "We can meet."
    ]
   ],
   "qs": [
    {
     "q": "How does B get to university?",
     "a": [
      "On foot",
      "B always walks"
     ]
    },
    {
     "q": "How often does A walk?",
     "a": [
      "Sometimes"
     ]
    }
   ]
  },
  "text": {
   "title": "Ubuzima bwanje",
   "kind": "Story",
   "paras": [
    [
     "Nkora mw'ijoro. Mu bisanzwe ndarya vyinshi. Nama ngenda n'amaguru.",
     "I work nights. I usually eat a lot. I always walk."
    ],
    [
     "Nsoma kenshi ibitabu. Ndakunda akazi kanje pe.",
     "I often read books. I really love my work."
    ],
    [
     "Data aba i Bujumbura. Ndagendayo uko umwaka utashe.",
     "My father lives in Bujumbura. I go there every year."
    ]
   ],
   "qs": [
    {
     "q": "When does the narrator work?",
     "a": [
      "At night",
      "Nights"
     ]
    },
    {
     "q": "How often does the narrator go to Bujumbura?",
     "a": [
      "Every year",
      "Once a year"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of your routine: what you always do, what you do often, what you do only sometimes and what you do every year.",
   "sub": "A good answer uses nama for always, kenshi for often, rimwe rimwe for sometimes and one yearly habit.",
   "use": [
    "nama",
    "kenshi",
    "rimwe rimwe"
   ],
   "model": [
    "Nama ngenda n'amaguru. Nsoma kenshi ibitabu. Ndakunda guteka, ndabigira rimwe rimwe. Mu bisanzwe ndarya vyinshi. Data aba i Bujumbura; ndagendayo uko umwaka utashe.",
    "The model moves from always to often to sometimes and ends with a yearly habit."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Narababonye bose: what has happened",
  "goal": "Say what you have already done or seen and what has changed, and write a short letter about it.",
  "can": [
   "Use completed forms such as Nasuzumye vyose and Narababonye bose",
   "Say Yamaze kuba umugabo and Haheze imyaka icumi",
   "Say Si ubwa mbere"
  ],
  "words": [
   [
    "narababonye",
    "I have seen them",
    "v"
   ],
   [
    "bose",
    "all (people)",
    "adj"
   ],
   [
    "nasuzumye",
    "I tested, I checked",
    "v"
   ],
   [
    "vyose",
    "everything",
    "n"
   ],
   [
    "twabiganiye",
    "we have talked about it",
    "v"
   ],
   [
    "yamaze",
    "he or she has already",
    "v"
   ],
   [
    "haheze",
    "have gone by (time)",
    "v"
   ],
   [
    "yahise",
    "has stopped",
    "v"
   ],
   [
    "yagiye",
    "he or she has gone",
    "v"
   ],
   [
    "kuroba",
    "to fish",
    "v"
   ],
   [
    "ubwa mbere",
    "the first time",
    "phrase"
   ],
   [
    "mushasha",
    "new",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Saying what has already happened",
   "summary": "A completed action with a lasting result: Narababonye bose (I've seen them all).",
   "body": [
    "Completed actions use the past prefix (**na-** 'I', **ya-** 'he/she', **twa-** 'we') and a verb ending in **-ye** or a related ending: **Nasuzumye vyose** 'I tested everything', **Yagiye kuroba** 'He has gone fishing'.",
    "An object marker can sit just before the verb root: **-ba-** 'them' in **Narababonye bose** 'I've seen them all', **-bi-** 'it, that' in **Twabiganiye** 'We've talked about that'.",
    "**Yamaze** followed by an infinitive means 'already': **Yamaze kuba umugabo** 'He's already a man'.",
    "For time gone by and changed states, the same completed form is used: **Haheze imyaka icumi** 'Ten years have gone by', **Imvura yahise** 'The rain has stopped'. To say something is not new to you: **Si ubwa mbere** 'This isn't the first time'."
   ],
   "ex": [
    [
     "Narababonye bose.",
     "I've seen them all."
    ],
    [
     "Nasuzumye vyose.",
     "I tested everything."
    ],
    [
     "Twabiganiye.",
     "We've talked about that."
    ],
    [
     "Yamaze kuba umugabo.",
     "He's already a man."
    ],
    [
     "Haheze imyaka icumi.",
     "Ten years have gone by."
    ],
    [
     "Si ubwa mbere.",
     "This isn't the first time."
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: I've seen them all.",
     [
      "Narababonye bose."
     ]
    ],
    [
     "Say in Kirundi: We've talked about that.",
     [
      "Twabiganiye."
     ]
    ],
    [
     "Say in Kirundi: I tested everything.",
     [
      "Nasuzumye vyose."
     ]
    ],
    [
     "Say in Kirundi: Ten years have gone by.",
     [
      "Haheze imyaka icumi."
     ]
    ],
    [
     "Say in Kirundi: The rain has stopped.",
     [
      "Imvura yahise."
     ]
    ],
    [
     "Say in Kirundi: He has gone fishing.",
     [
      "Yagiye kuroba."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yagiye hehe?",
   "lines": [
    [
     "A",
     "Ari he?",
     "Where is he?"
    ],
    [
     "B",
     "Yagiye kuroba.",
     "He has gone fishing."
    ],
    [
     "A",
     "Imvura yahise?",
     "Has the rain stopped?"
    ],
    [
     "B",
     "Imvura yahise. Si ubwa mbere.",
     "The rain has stopped. This isn't the first time."
    ],
    [
     "A",
     "Yamaze kuba umugabo.",
     "He's already a man."
    ],
    [
     "B",
     "Ni vyiza, sivyo?",
     "This is good, isn't it?"
    ]
   ],
   "qs": [
    {
     "q": "Where has he gone?",
     "a": [
      "Fishing",
      "He has gone fishing"
     ]
    },
    {
     "q": "Is this the first time he has done it?",
     "a": [
      "No",
      "It isn't the first time"
     ]
    }
   ]
  },
  "text": {
   "title": "Ikete ku mugenzi",
   "kind": "Letter",
   "paras": [
    [
     "Mwiriwe! Mumerewe gute? Naje ngaha ejo, kandi ndi mushasha aha.",
     "Good evening! How are you? I came here yesterday, and I am new here."
    ],
    [
     "Ndi umunyeshuri muri kaminuza. Narababonye bose, kandi mfise abagenzi benshi.",
     "I'm a university student. I've seen them all, and I have many friends."
    ],
    [
     "Nasuzumye vyose, kandi biragenda neza. Turashobora kubonana. Nagasaga!",
     "I have checked everything, and it works well. We can meet. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "When did the writer arrive?",
     "a": [
      "Yesterday"
     ]
    },
    {
     "q": "What does the writer do?",
     "a": [
      "Studies at university",
      "A university student",
      "Student"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend about your first days in a new place: what you have already seen and done, and whether it is your first time.",
   "sub": "A good answer greets the friend, uses at least two completed forms and says whether it is the first time.",
   "use": [
    "narababonye",
    "nasuzumye",
    "ubwa mbere"
   ],
   "model": [
    "Naje ngaha ejo. Ndi mushasha aha, ariko narababonye bose. Nasuzumye vyose, kandi biragenda neza. Si ubwa mbere. Turashobora kubonana.",
    "The model links completed actions to their present result."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ndibaza ko …: reporting thoughts",
  "goal": "Report what you think, see or have heard with ko, and ask others why they think so.",
  "can": [
   "Say Ndibaza ko ari vyiza and Mbona ko ari binini cane",
   "Say Sinzi ko ari ukuri",
   "Ask Kubera iki wibaza ivyo?"
  ],
  "words": [
   [
    "ndibaza",
    "I think, I wonder",
    "v"
   ],
   [
    "ko",
    "that, whether",
    "conj"
   ],
   [
    "mbona",
    "I see, I find",
    "v"
   ],
   [
    "binini",
    "big",
    "adj"
   ],
   [
    "ntegereye",
    "I have understood",
    "v"
   ],
   [
    "bitunganye",
    "it is fine, in order",
    "adj"
   ],
   [
    "ibanga",
    "secret",
    "n"
   ],
   [
    "azi",
    "he or she knows",
    "v"
   ],
   [
    "wibaza",
    "you think",
    "v"
   ],
   [
    "ivyo",
    "that, those things",
    "n"
   ],
   [
    "mbwira",
    "tell me",
    "v"
   ],
   [
    "ubona",
    "you see",
    "v"
   ],
   [
    "yavuze",
    "he or she said",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting with ko",
   "summary": "Put ko 'that' after a verb of thinking: Ndibaza ko ari vyiza (I think it's OK).",
   "body": [
    "To report a thought, put **ko** 'that' after the verb of thinking and then a full clause: **Ndibaza ko ari vyiza** 'I think it's OK'. **Ndibaza** is the everyday 'I think'; it contains **-baza** 'ask', the verb in **Iyo udategereye, baza** 'If you don't understand, ask'.",
    "The clause after **ko** keeps its normal subject and verb: **Ndibaza ko mfise ukuri** 'I think I'm right', **Ndibaza ko azi ibanga** 'I have a feeling that he knows the secret'.",
    "**Mbona ko** 'I see that' gives an opinion based on what you notice: **Mbona ko ari binini cane** 'I think that it's too big'. To ask what someone sees: **Mbwira ivyo ubona!** 'Tell me what you see'.",
    "After a negative verb of knowing, **ko** means 'whether, if': **Sinzi ko ari ukuri** 'I don't know if it is true'. To ask for someone's reason: **Kubera iki wibaza ivyo?** 'Why do you think so?'"
   ],
   "ex": [
    [
     "Ndibaza ko ari vyiza.",
     "I think it's OK."
    ],
    [
     "Ndibaza ko mfise ukuri.",
     "I think I'm right."
    ],
    [
     "Ndibaza ko azi ibanga.",
     "I have a feeling that he knows the secret."
    ],
    [
     "Mbona ko ari binini cane.",
     "I think that it's too big."
    ],
    [
     "Sinzi ko ari ukuri.",
     "I don't know if it is true."
    ],
    [
     "Kubera iki wibaza ivyo?",
     "Why do you think so?"
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: I think it's OK.",
     [
      "Ndibaza ko ari vyiza.",
      "Ndibaza ko bitunganye."
     ]
    ],
    [
     "Say in Kirundi: I think I'm right.",
     [
      "Ndibaza ko mfise ukuri."
     ]
    ],
    [
     "Say in Kirundi: I think I got it.",
     [
      "Ndibaza ko ntegereye."
     ]
    ],
    [
     "Say in Kirundi: I don't know if it is true.",
     [
      "Sinzi ko ari ukuri."
     ]
    ],
    [
     "Ask in Kirundi: Why do you think so?",
     [
      "Kubera iki wibaza ivyo?",
      "Kubera iki wibaza uko?"
     ]
    ],
    [
     "Say in Kirundi, using mbona: I think that it's too big.",
     [
      "Mbona ko ari binini cane."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ubibona gute?",
   "lines": [
    [
     "A",
     "Mbwira ivyo ubona!",
     "Tell me what you see."
    ],
    [
     "B",
     "Mbona ko ari binini cane.",
     "I think that it's too big."
    ],
    [
     "A",
     "Kubera iki wibaza ivyo?",
     "Why do you think so?"
    ],
    [
     "B",
     "Ndibaza ko mfise ukuri.",
     "I think I'm right."
    ],
    [
     "A",
     "Sinzi ko ari ukuri. Yavuze ko ari vyiza.",
     "I don't know if it's true. He said that it's fine."
    ],
    [
     "B",
     "Ndibaza ko azi ibanga.",
     "I have a feeling that he knows the secret."
    ],
    [
     "A",
     "Ndibaza ko ntegereye.",
     "I think I got it."
    ]
   ],
   "qs": [
    {
     "q": "What does B think of the thing?",
     "a": [
      "It's too big",
      "Too big"
     ]
    },
    {
     "q": "What did the other man say about it?",
     "a": [
      "That it is fine",
      "It's fine"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nimumbabarire: polite requests",
  "goal": "Ask politely for help, permission and things you need in a shop, office or hall.",
  "can": [
   "Use the polite plural nimu-: Nimumbabarire!",
   "Say Ndagusavye ubigire!",
   "Ask Ndashobora kubikoresha? and Hari intebe zikwiye?"
  ],
  "words": [
   [
    "nimumbabarire",
    "please excuse me",
    "phrase"
   ],
   [
    "nimuntunge",
    "please forgive me",
    "phrase"
   ],
   [
    "nimuvuge",
    "please speak (to several people)",
    "v"
   ],
   [
    "cane",
    "very, much, loudly",
    "adv"
   ],
   [
    "ndagusavye",
    "please, I ask you",
    "phrase"
   ],
   [
    "ubigire",
    "that you do it",
    "v"
   ],
   [
    "ndashobora",
    "may I, can I",
    "v"
   ],
   [
    "kubikoresha",
    "to use it",
    "v"
   ],
   [
    "ndakeneye",
    "I need",
    "v"
   ],
   [
    "imfashanyo",
    "help",
    "n"
   ],
   [
    "zikwiye",
    "enough (for chairs)",
    "adj"
   ],
   [
    "bisigaye",
    "that is left",
    "v"
   ],
   [
    "urashobora",
    "you can",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite requests with nimu- and ndagusavye",
   "summary": "Address a group politely with nimu-: Nimumbabarire! (Please excuse me.)",
   "body": [
    "A polite request to several people, or to someone you address respectfully, starts with **nimu-**: **Nimuvuge cane!** 'Speak louder, please'. An object marker can follow it: the **-m-** 'me' in **Nimumbabarire!** 'Please excuse me' and the **-n-** in **Nimuntunge!** 'Please forgive me'.",
    "**Ndagusavye** 'I ask you' softens a request to one person; the verb after it ends in **-e**: **Ndagusavye ubigire!** 'Please do that'.",
    "To ask permission, use **Ndashobora** with an infinitive: **Ndashobora kubikoresha?** 'Can I use this?' The answer can repeat the verb: **Urashobora** 'you can'.",
    "To state what you need, use **Ndakeneye**: **Ndakeneye imfashanyo** 'I need help'. To check whether there is enough of something, ask with **hari**: **Hari intebe zikwiye?** 'Are there enough chairs?'"
   ],
   "ex": [
    [
     "Nimuvuge cane!",
     "Speak louder, please."
    ],
    [
     "Nimumbabarire!",
     "Please excuse me."
    ],
    [
     "Ndagusavye ubigire!",
     "Please do that."
    ],
    [
     "Ndashobora kubikoresha?",
     "Can I use this?"
    ],
    [
     "Ndakeneye imfashanyo.",
     "I need help."
    ],
    [
     "Hari intebe zikwiye?",
     "Are there enough chairs?"
    ]
   ],
   "drills": [
    [
     "Say politely to a group: Please excuse me.",
     [
      "Nimumbabarire!"
     ]
    ],
    [
     "Say to one person: Please do that.",
     [
      "Ndagusavye ubigire!"
     ]
    ],
    [
     "Ask in Kirundi: Can I use this?",
     [
      "Ndashobora kubikoresha?"
     ]
    ],
    [
     "Say in Kirundi: I need help.",
     [
      "Ndakeneye imfashanyo."
     ]
    ],
    [
     "Ask in Kirundi: Are there enough chairs?",
     [
      "Hari intebe zikwiye?"
     ]
    ],
    [
     "Say politely to a group: Speak louder, please.",
     [
      "Nimuvuge cane!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mu nzu y'inama",
   "lines": [
    [
     "A",
     "Nimumbabarire! Ndakeneye imfashanyo.",
     "Please excuse me! I need help."
    ],
    [
     "B",
     "Urashaka iki?",
     "What do you want?"
    ],
    [
     "A",
     "Hari intebe zikwiye?",
     "Are there enough chairs?"
    ],
    [
     "B",
     "Ni vyose bisigaye.",
     "This is all that's left."
    ],
    [
     "A",
     "Ndashobora kubikoresha?",
     "Can I use this?"
    ],
    [
     "B",
     "Urashobora kubikoresha.",
     "You can use it."
    ],
    [
     "A",
     "Murakoze kuri vyose.",
     "Thank you for everything."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask about?",
     "a": [
      "Chairs",
      "Whether there are enough chairs"
     ]
    },
    {
     "q": "Are there more chairs?",
     "a": [
      "No",
      "That is all that's left"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You need to squeeze past a group of people and want to excuse yourself politely to them.",
    "criteria": [
     "Starts with the polite prefix used with several people or respected persons",
     "Asks to be excused"
    ],
    "model": [
     "Nimumbabarire!",
     "Please excuse me."
    ],
    "evidence": [
     "Nimumbabarire!",
     "Please excuse me."
    ]
   },
   {
    "prompt": "You want to ask one person politely to do something, softening it with the phrase for I ask you.",
    "criteria": [
     "Starts with the softening phrase meaning I ask you",
     "Asks the person to do that"
    ],
    "model": [
     "Ndagusavye ubigire!",
     "Please do that."
    ],
    "evidence": [
     "Ndagusavye ubigire!",
     "Please do that."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Ryari? Making arrangements",
  "goal": "Ask when things happen and arrange a time to meet.",
  "can": [
   "Ask Aza ryari? and Nshobora kukubona ryari?",
   "Ask about past and future times: Batashe ryari i muhira?",
   "Arrange a meeting: Turashobora guhura."
  ],
  "words": [
   [
    "ryari",
    "when",
    "adv"
   ],
   [
    "aza",
    "he or she comes",
    "v"
   ],
   [
    "wiga",
    "you study",
    "v"
   ],
   [
    "nshobora",
    "I can",
    "v"
   ],
   [
    "kukubona",
    "to see you",
    "v"
   ],
   [
    "uvyuka",
    "you get up",
    "v"
   ],
   [
    "batashe",
    "they went home",
    "v"
   ],
   [
    "i muhira",
    "home",
    "phrase"
   ],
   [
    "ushaka",
    "you want",
    "v"
   ],
   [
    "uzoza",
    "you will come",
    "v"
   ],
   [
    "guhura",
    "to meet",
    "v"
   ],
   [
    "muzoze",
    "come (to several people)",
    "v"
   ],
   [
    "mbaza",
    "ask me",
    "v"
   ]
  ],
  "grammar": {
   "title": "Asking when with ryari",
   "summary": "Put ryari 'when' after the verb: Aza ryari? (When does he come?)",
   "body": [
    "**Ryari** 'when' follows the verb and usually ends the question: **Aza ryari?** 'When does he come?', **Wiga ryari?** 'When do you study?', **Uvyuka ryari?** 'When do you get up?'",
    "With a verb plus infinitive, **ryari** comes after both: **Ushaka kugenda ryari?** 'When do you want to go?', **Nshobora kukubona ryari?** 'When can I see you?'",
    "The tense of the verb decides the time asked about: past in **Batashe ryari i muhira?** 'When did they go home?', future with **-zo-** in **Uzoza iwawe ryari?** 'When will you come home?'",
    "To fix the arrangement, answer with a time word or a proposal: **Turashobora guhura** 'We can meet', **Muzoze ejo!** 'Come tomorrow', **Mbaza ejo!** 'Ask me tomorrow'."
   ],
   "ex": [
    [
     "Aza ryari?",
     "When does he come?"
    ],
    [
     "Nshobora kukubona ryari?",
     "When can I see you?"
    ],
    [
     "Ushaka kugenda ryari?",
     "When do you want to go?"
    ],
    [
     "Batashe ryari i muhira?",
     "When did they go home?"
    ],
    [
     "Turashobora guhura.",
     "We can meet."
    ],
    [
     "Muzoze ejo!",
     "Come tomorrow."
    ]
   ],
   "drills": [
    [
     "Ask in Kirundi: When does he come?",
     [
      "Aza ryari?"
     ]
    ],
    [
     "Ask in Kirundi: When do you study?",
     [
      "Wiga ryari?"
     ]
    ],
    [
     "Ask in Kirundi: When can I see you?",
     [
      "Nshobora kukubona ryari?"
     ]
    ],
    [
     "Ask in Kirundi: When do you get up?",
     [
      "Uvyuka ryari?"
     ]
    ],
    [
     "Ask in Kirundi: When did they go home?",
     [
      "Batashe ryari i muhira?"
     ]
    ],
    [
     "Say in Kirundi: We can meet.",
     [
      "Turashobora guhura.",
      "Turashobora kubonana."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nshobora kukubona ryari?",
   "lines": [
    [
     "A",
     "Turashobora kuganira?",
     "Can we talk?"
    ],
    [
     "B",
     "Nta mwanya mfise ubu.",
     "I don't have time right now."
    ],
    [
     "A",
     "Nshobora kukubona ryari?",
     "When can I see you?"
    ],
    [
     "B",
     "Mbaza ejo!",
     "Ask me tomorrow."
    ],
    [
     "A",
     "Uvyuka ryari?",
     "When do you get up?"
    ],
    [
     "B",
     "Nkora mw'ijoro. Turashobora guhura ejo.",
     "I work nights. We can meet tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Why can't B talk now?",
     "a": [
      "No time",
      "B has no time right now"
     ]
    },
    {
     "q": "When will they meet?",
     "a": [
      "Tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ngirango, biboneka ko: drawing conclusions",
  "goal": "Guess, conclude and speculate about present, future and past events with the right degree of certainty.",
  "can": [
   "Guess with Ngirango azoza ejo",
   "Conclude with Ndibaza ko babizi and Birakunda, nta gushidikanya",
   "Read speculation about the past with gishobora kuba and biboneka ko"
  ],
  "words": [
   [
    "ngirango",
    "maybe, I suppose",
    "adv"
   ],
   [
    "azoza",
    "he or she will come",
    "v"
   ],
   [
    "babizi",
    "they know it",
    "v"
   ],
   [
    "birakunda",
    "it is possible",
    "v"
   ],
   [
    "nta gushidikanya",
    "without doubt",
    "phrase"
   ],
   [
    "dushikayo",
    "we get there",
    "v"
   ],
   [
    "umwijima",
    "dark, darkness",
    "n"
   ],
   [
    "biboneka",
    "it appears",
    "v"
   ],
   [
    "dinozoro",
    "dinosaur",
    "n"
   ],
   [
    "amababa",
    "feathers",
    "n"
   ],
   [
    "amababi",
    "leaves",
    "n"
   ],
   [
    "urunwa",
    "beak",
    "n"
   ],
   [
    "ibikoko",
    "animals",
    "n"
   ],
   [
    "kujana",
    "to go together",
    "v"
   ]
  ],
  "grammar": {
   "title": "Drawing conclusions: ngirango and gishobora kuba",
   "summary": "Open a guess with ngirango: Ngirango azoza ejo (Perhaps she will come tomorrow).",
   "body": [
    "**Ngirango** at the start of a sentence marks a guess: **Ngirango ni ukuri** 'Maybe it's true', **Ngirango azoza ejo** 'Perhaps she will come tomorrow'.",
    "**Ndibaza ko** gives a probable conclusion: **Ndibaza ko babizi** 'They probably know', **Ndibaza ko dushikayo imbere y'umwijima** 'We're likely to get there before dark'.",
    "To say a possibility is real, add **nta gushidikanya** 'without doubt': **Birakunda, nta gushidikanya** 'That's certainly possible'.",
    "For deductions about the past, written Kirundi uses **-shobora kuba** with a past verb, 'could have': **Igikoko tricératops gishobora kuba carakoresha urunwa rwaco rukomeye...** 'A Triceratops could have used its strong beak...'. **Biboneka ko** 'it appears that' introduces evidence-based conclusions, as in the sentence about the teeth of tricératops in the reading text."
   ],
   "ex": [
    [
     "Ngirango ni ukuri.",
     "Maybe it's true."
    ],
    [
     "Ngirango azoza ejo.",
     "Perhaps she will come tomorrow."
    ],
    [
     "Ndibaza ko babizi.",
     "They probably know."
    ],
    [
     "Birakunda, nta gushidikanya.",
     "That's certainly possible."
    ],
    [
     "Ndibaza ko dushikayo imbere y'umwijima.",
     "We're likely to get there before dark."
    ],
    [
     "Igikoko tricératops gishobora kuba carakoresha urunwa rwaco rukomeye mu gukura amababi ku giti imbere yo kukirya.",
     "A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ]
   ],
   "drills": [
    [
     "Say in Kirundi, starting with ngirango: Maybe it's true.",
     [
      "Ngirango ni ukuri."
     ]
    ],
    [
     "Say in Kirundi: Perhaps she will come tomorrow.",
     [
      "Ngirango azoza ejo."
     ]
    ],
    [
     "Say in Kirundi: They probably know.",
     [
      "Ndibaza ko babizi."
     ]
    ],
    [
     "Say in Kirundi: That's certainly possible.",
     [
      "Birakunda, nta gushidikanya."
     ]
    ],
    [
     "Say in Kirundi: We're likely to get there before dark.",
     [
      "Ndibaza ko dushikayo imbere y'umwijima."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aza ryari?",
   "lines": [
    [
     "A",
     "Aza ryari?",
     "When does he come?"
    ],
    [
     "B",
     "Ngirango azoza ejo.",
     "Perhaps he will come tomorrow."
    ],
    [
     "A",
     "Ndibaza ko babizi.",
     "They probably know."
    ],
    [
     "B",
     "Birakunda, nta gushidikanya.",
     "That's certainly possible."
    ],
    [
     "A",
     "Ngirango dushobora kujana ku nkengera y'ikiyaga iyi mpera y'indwi.",
     "Maybe this weekend we could go to the beach together."
    ],
    [
     "B",
     "Ndibaza ko dushikayo imbere y'umwijima.",
     "We're likely to get there before dark."
    ]
   ],
   "qs": [
    {
     "q": "When might he come?",
     "a": [
      "Tomorrow"
     ]
    },
    {
     "q": "Where does A suggest going?",
     "a": [
      "To the lake shore",
      "To the beach"
     ]
    }
   ]
  },
  "text": {
   "title": "Inyoni na dinozoro",
   "kind": "Article",
   "paras": [
    [
     "Abantu benshi ntibibaza ko zoba ari dinozoro kuko zifise amababa kandi zishobora kuguruka. Ariko hariho ibintu vyinshi inyoni zifise biboneka no kuri dinozoro.",
     "Many people don't think about birds as dinosaurs because they have feathers and can fly. But there are a lot of things about birds that still look like a dinosaur."
    ],
    [
     "Igikoko tricératops gishobora kuba carakoresha urunwa rwaco rukomeye mu gukura amababi ku giti imbere yo kukirya. Amenyo y'ivyo bikoko vyitwa tricératops, biboneka ko atashobora guhekenya gusa amababi mugabo ko yashobora no guhekenya amashami n'imizi bigumye.",
     "A Triceratops could have used its strong beak to strip off the leaves before eating the trunk. A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "Mosasorusi yari inyamaswa ya mbere ikomeye mu gihe cayo, rero nta co yatinya, kiretse bigenzi vyayo. Yaratera ikintu cose cinjiye mu mazi; n’idinozoro nini cane nka T. rex ntiyari kuyihanga.",
     "Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs. It also attacked anything that entered the water; even a giant dinosaur such as T. rex would be no match for it."
    ]
   ],
   "qs": [
    {
     "q": "Why do many people not think of birds as dinosaurs?",
     "a": [
      "Because they have feathers and can fly",
      "Feathers and flight"
     ]
    },
    {
     "q": "What could Triceratops have done with its beak?",
     "a": [
      "Stripped off leaves",
      "Strip leaves before eating"
     ]
    },
    {
     "q": "What did Mosasaurus fear?",
     "a": [
      "Only other mosasaurs",
      "Nothing except other mosasaurs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has not arrived yet. Write a short message weighing what is likely: when they will come, what others know and whether you will arrive before dark.",
   "sub": "A good answer mixes a guess with ngirango, a probable conclusion with ndibaza ko and one statement of certainty.",
   "use": [
    "ngirango",
    "nta gushidikanya"
   ],
   "model": [
    "Ngirango azoza ejo. Ndibaza ko babizi. Birakunda, nta gushidikanya. Ngirango dushobora kujana ku nkengera y'ikiyaga iyi mpera y'indwi. Ndibaza ko dushikayo imbere y'umwijima.",
    "The model grades its certainty from a guess to a firm conclusion."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Vyanteye kuzirikana: cause and effect",
  "goal": "Say what made you or others feel or do something, offer to do something, and read how one thing makes another possible.",
  "can": [
   "Say Vyanteye kuzirikana and Inkuru yiwe yamuteye kurira",
   "Offer with Reka ndaguhobere",
   "Read cause with buratuma and bituma"
  ],
  "words": [
   [
    "vyanteye",
    "it made me",
    "v"
   ],
   [
    "kuzirikana",
    "to think, to reflect",
    "v"
   ],
   [
    "inkuru",
    "story",
    "n"
   ],
   [
    "yamuteye",
    "made him or her",
    "v"
   ],
   [
    "kurira",
    "to cry",
    "v"
   ],
   [
    "vyaradushavuje",
    "it made us angry",
    "v"
   ],
   [
    "ndaguhobere",
    "let me hug you",
    "v"
   ],
   [
    "ubuhinga",
    "technology",
    "n"
   ],
   [
    "bushasha",
    "new",
    "adj"
   ],
   [
    "buratuma",
    "it makes possible, it allows",
    "v"
   ],
   [
    "gutohoza",
    "to investigate",
    "v"
   ],
   [
    "bituma",
    "it allows, it causes",
    "v"
   ],
   [
    "buradufasha",
    "it helps us",
    "v"
   ]
  ],
  "grammar": {
   "title": "Causing, making and letting",
   "summary": "Use -tera with an infinitive for 'make someone do': Vyanteye kuzirikana (It made me think).",
   "body": [
    "**-tera** with an object marker and an infinitive means 'make someone do or feel': **Vyanteye kuzirikana** 'It made me think' (**-n-** 'me'), **Inkuru yiwe yamuteye kurira** 'His story moved her to tears' (**-mu-** 'her').",
    "A cause can also be built into the verb itself: **Ivyo yavuze vyaradushavuje cane** 'What he said made us angry' (**-du-** 'us').",
    "**Reka** with a first-person verb ending in **-e** offers or proposes: **Reka ndaguhobere** 'Let me give you a hug', **Reka nje kugura umukate** 'Let me go and buy some bread'.",
    "In written Kirundi, **gutuma** links a cause to what it makes possible: **Ubuhinga bushasha buboneka buratuma dushobora kubona no gutohoza ibigize ubwonko...** 'The rise of new technologies allows us to see and investigate brain structures...'. **-fasha** 'help' works the same way: **Buradufasha gutahura...** 'It allows us to resolve...'."
   ],
   "ex": [
    [
     "Vyanteye kuzirikana.",
     "It made me think."
    ],
    [
     "Inkuru yiwe yamuteye kurira.",
     "His story moved her to tears."
    ],
    [
     "Ivyo yavuze vyaradushavuje cane.",
     "What he said made us angry."
    ],
    [
     "Reka ndaguhobere.",
     "Let me give you a hug."
    ],
    [
     "Reka nje kugura umukate.",
     "Let me go and buy some bread."
    ],
    [
     "Ubuhinga bushasha buboneka buratuma dushobora kubona no gutohoza ibigize ubwonko n'ikora ryabo tutari bwigere tubona.",
     "The rise of new technologies allows us to see and investigate brain structures and processes never seen before."
    ]
   ],
   "drills": [
    [
     "Say in Kirundi: It made me think.",
     [
      "Vyanteye kuzirikana.",
      "Vyanteye kwiyumvira."
     ]
    ],
    [
     "Say in Kirundi: Let me give you a hug.",
     [
      "Reka ndaguhobere."
     ]
    ],
    [
     "Say in Kirundi: Let me go and buy some bread.",
     [
      "Reka nje kugura umukate."
     ]
    ],
    [
     "Say in Kirundi: What he said made us angry.",
     [
      "Ivyo yavuze vyaradushavuje cane."
     ]
    ],
    [
     "Say in Kirundi: His story moved her to tears.",
     [
      "Inkuru yiwe yamuteye kurira."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Inkuru yiwe",
   "lines": [
    [
     "A",
     "Inkuru yiwe yamuteye kurira.",
     "His story moved her to tears."
    ],
    [
     "B",
     "Ivyo yavuze vyaradushavuje cane.",
     "What he said made us angry."
    ],
    [
     "A",
     "Vyanteye kuzirikana.",
     "It made me think."
    ],
    [
     "B",
     "Reka ndaguhobere.",
     "Let me give you a hug."
    ],
    [
     "A",
     "Urakoze.",
     "Thank you."
    ],
    [
     "B",
     "Reka nje kugura umukate.",
     "Let me go and buy some bread."
    ]
   ],
   "qs": [
    {
     "q": "How did the story affect her?",
     "a": [
      "It made her cry",
      "It moved her to tears"
     ]
    },
    {
     "q": "What does B go to buy?",
     "a": [
      "Bread"
     ]
    }
   ]
  }
 }
]);
