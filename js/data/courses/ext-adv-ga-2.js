import { advBlock } from './_adv.js';

// Irish B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GA_2 = advBlock('ga', 54, [
 {
  "level": "A1",
  "title": "Agam, agat, aige, aici: who has what",
  "goal": "Say and ask who has something, in your family and among your friends.",
  "can": [
   "Use all the forms of ag: agam, agat, aige, aici, againn, agaibh, acu",
   "Ask An bhfuil … agat? and Cé mhéad … atá agat?",
   "Say who speaks a language: Tá Spáinnis aige"
  ],
  "words": [
   [
    "agat",
    "you have (at you, one person)",
    "phrase"
   ],
   [
    "aige",
    "he has (at him)",
    "phrase"
   ],
   [
    "aici",
    "she has (at her)",
    "phrase"
   ],
   [
    "againn",
    "we have (at us)",
    "phrase"
   ],
   [
    "agaibh",
    "you have (at you, several people)",
    "phrase"
   ],
   [
    "acu",
    "they have (at them)",
    "phrase"
   ],
   [
    "madra",
    "dog",
    "n"
   ],
   [
    "cat",
    "cat",
    "n"
   ],
   [
    "mac",
    "son",
    "n"
   ],
   [
    "iníon",
    "daughter",
    "n"
   ],
   [
    "carr",
    "car",
    "n"
   ],
   [
    "rothar",
    "bicycle",
    "n"
   ],
   [
    "léarscáil",
    "map",
    "n"
   ],
   [
    "feirm",
    "farm",
    "n"
   ]
  ],
  "grammar": {
   "title": "The forms of ag: who has what",
   "summary": "Irish has no verb “to have”: you say that the thing is “at” the person, as in Tá madra aige (He has a dog).",
   "body": [
    "To say who has something, use **tá** + the thing + a form of **ag** (at). “He has a dog” is **Tá madra aige**: literally “is a dog at-him”.",
    "The preposition and the person join into one word: **agam** (me), **agat** (you), **aige** (him), **aici** (her), **againn** (us), **agaibh** (you, several people), **acu** (them). Compare **An bhfuil airgead aici?** (Does she have money?) and **Tá teach mór acu** (They have a large house).",
    "Say “not have” with **níl** and ask with **an bhfuil**: **Níl iníon againn** (We don’t have a daughter). **An bhfuil léarscáil agaibh?** (Do you have a map?, asked of several people).",
    "With a name or a noun, use plain **ag**: **Tá feirm mhór ag mo mháthair agus m'athair ann** (My father and mother have a big farm there).",
    "The same pattern says which language someone speaks: **Tá Spáinnis aige** (He knows Spanish)."
   ],
   "ex": [
    [
     "Tá madra aige.",
     "He has a dog."
    ],
    [
     "An bhfuil airgead aici?",
     "Does she have money?"
    ],
    [
     "Níl iníon againn.",
     "We don’t have a daughter."
    ],
    [
     "An bhfuil léarscáil agaibh?",
     "Do you have a map? (to several people)"
    ],
    [
     "Tá teach mór acu.",
     "They have a large house."
    ],
    [
     "Cé mhéad carr atá agat?",
     "How many cars do you have?"
    ]
   ],
   "drills": [
    [
     "Say in Irish: He has a dog.",
     [
      "Tá madra aige."
     ]
    ],
    [
     "Say in Irish: Do they have a computer?",
     [
      "An bhfuil ríomhaire acu?"
     ]
    ],
    [
     "Say in Irish: We don’t have a daughter.",
     [
      "Níl iníon againn."
     ]
    ],
    [
     "Say in Irish: How many cars do you have? (to one person)",
     [
      "Cé mhéad carr atá agat?",
      "Cá mhéad carr atá agat?"
     ]
    ],
    [
     "Say in Irish: She knows Spanish.",
     [
      "Tá Spáinnis aici."
     ]
    ],
    [
     "Say in Irish: They have a son.",
     [
      "Tá mac acu."
     ]
    ]
   ],
   "mistake": [
    "Tá sí madra.",
    "Tá madra aici.",
    "The thing you have comes straight after tá, and the person goes into the form of ag."
   ]
  },
  "dialogue": {
   "title": "Madra nó cat?",
   "lines": [
    [
     "A",
     "Cé mhéad carr atá agat?",
     "How many cars do you have?"
    ],
    [
     "B",
     "Níl carr agam. Tá rothar agam.",
     "I don’t have a car. I have a bicycle."
    ],
    [
     "A",
     "An bhfuil madra agat?",
     "Do you have a dog?"
    ],
    [
     "B",
     "Níl, ach tá cat agam.",
     "No, but I have a cat."
    ],
    [
     "A",
     "Agus Seán? An bhfuil madra aige?",
     "And Seán? Does he have a dog?"
    ],
    [
     "B",
     "Tá. Tá madra mór aige.",
     "Yes. He has a big dog."
    ],
    [
     "A",
     "Cá bhfuil Seán agus Máire anois?",
     "Where are Seán and Máire now?"
    ],
    [
     "B",
     "Tá siad i nGaillimh. Tá teach deas acu ann.",
     "They are in Galway. They have a nice house there."
    ]
   ],
   "qs": [
    {
     "q": "What pet does B have?",
     "a": [
      "a cat",
      "cat"
     ]
    },
    {
     "q": "Who has a big dog?",
     "a": [
      "Seán",
      "Sean"
     ]
    },
    {
     "q": "What do Seán and Máire have in Galway?",
     "a": [
      "a nice house",
      "a house"
     ]
    }
   ]
  },
  "text": {
   "title": "Mo theaghlach",
   "kind": "Story",
   "paras": [
    [
     "Is mise Áine. Tá teach beag agam i nGaillimh. Tá cat agam, ach níl madra agam.",
     "I’m Áine. I have a small house in Galway. I have a cat, but I don’t have a dog."
    ],
    [
     "Tá mac ag mo dheartháir. Seán is ainm dó. Tá madra mór aige agus is maith leis peil.",
     "My brother has a son. His name is Seán. He has a big dog and he likes football."
    ],
    [
     "Tá feirm ag mo mháthair agus m'athair. Tá bó dhubh acu. Níl ríomhaire acu, ach tá leabhair mhaithe acu.",
     "My mother and father have a farm. They have a black cow. They don’t have a computer, but they have good books."
    ]
   ],
   "qs": [
    {
     "q": "What pet does Áine have?",
     "a": [
      "a cat",
      "cat"
     ]
    },
    {
     "q": "Who is Seán?",
     "a": [
      "her brother’s son",
      "her nephew"
     ]
    },
    {
     "q": "What do her parents not have?",
     "a": [
      "a computer",
      "computer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you and the people in your family have: pets, a car, a house.",
   "sub": "A good answer uses at least three different forms of ag and one sentence with níl.",
   "use": [
    "aige",
    "aici",
    "acu"
   ],
   "model": [
    "Is mise Pól. Tá deartháir agam agus tá carr nua aige. Tá deirfiúr agam freisin. Tá cat bán aici, ach níl madra aici. Tá teach mór ag mo mháthair agus m'athair i gCorcaigh. Tá feirm bheag acu ann.",
    "Moves from person to person with agam, aige, aici and acu, uses plain ag with a noun, and links a contrast with ach … níl."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Dom, duit, dó, di: giving and telling",
  "goal": "Say who gives what to whom, and who tells whom.",
  "can": [
   "Use the forms of do: dom, duit, dó, di, dúinn, daoibh, dóibh",
   "Use tabhair and inis with do, and abair with le",
   "Write do + name with lenition: do Thomás"
  ],
  "words": [
   [
    "dom",
    "to me, for me",
    "phrase"
   ],
   [
    "duit",
    "to you, for you (one person)",
    "phrase"
   ],
   [
    "di",
    "to her, for her",
    "phrase"
   ],
   [
    "dúinn",
    "to us, for us",
    "phrase"
   ],
   [
    "daoibh",
    "to you, for you (several people)",
    "phrase"
   ],
   [
    "dóibh",
    "to them, for them",
    "phrase"
   ],
   [
    "thug",
    "gave",
    "v"
   ],
   [
    "tabharfaidh",
    "will give",
    "v"
   ],
   [
    "d'inis",
    "told",
    "v"
   ],
   [
    "an fhírinne",
    "the truth",
    "n"
   ],
   [
    "scéal",
    "story",
    "n"
   ],
   [
    "litir",
    "letter",
    "n"
   ],
   [
    "rud éigin",
    "something",
    "phrase"
   ],
   [
    "tacaíocht",
    "support",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving and telling with do: dom, duit, dó, di, dóibh",
   "summary": "The person who receives something follows do, which joins with the pronoun: Thug mé gach rud dóibh (I gave them everything).",
   "body": [
    "**Tabhair** (give) and **inis** (tell) need **do** before the person who receives. With pronouns the two words join: **dom** (to me), **duit** (to you), **dó** (to him), **di** (to her), **dúinn** (to us), **daoibh** (to you, several people), **dóibh** (to them). Example: **Thug mé gach rud dóibh** (I gave them everything).",
    "Before a name, **do** lenites: Tomás becomes Thomás in **Thug mé gach rud do Thomás** (I gave Tom everything).",
    "The thing can be a pronoun too: **Tabharfaidh mé duit é** (I’ll give it to you).",
    "**Inis** works the same way: **Ar inis sé an fhírinne dóibh?** (Did he tell them the truth?). But **abair** (say), past **dúirt**, takes **le**, not do: **Dúirt siad liom go bhfuair siad rud éigin** (They told me that they found something)."
   ],
   "ex": [
    [
     "Thug mé gach rud dóibh.",
     "I gave them everything."
    ],
    [
     "Thug mé gach rud do Thomás.",
     "I gave Tom everything."
    ],
    [
     "Tabharfaidh mé duit é.",
     "I’ll give it to you."
    ],
    [
     "Ar inis sé an fhírinne dóibh?",
     "Did he tell them the truth?"
    ],
    [
     "Ní thugann sé aon tacaíocht di.",
     "He doesn’t give her any support."
    ],
    [
     "Is mian liom an fhírinne a insint duit.",
     "I want to tell you the truth."
    ]
   ],
   "drills": [
    [
     "Say in Irish: I gave them everything.",
     [
      "Thug mé gach rud dóibh."
     ]
    ],
    [
     "Say in Irish: I’ll give it to you. (one person)",
     [
      "Tabharfaidh mé duit é.",
      "Tabharfaidh mé é duit.",
      "Tabharfaidh mé duitse é."
     ]
    ],
    [
     "Say in Irish: Did he tell them the truth?",
     [
      "Ar inis sé an fhírinne dóibh?"
     ]
    ],
    [
     "Say in Irish: He doesn’t give her any support.",
     [
      "Ní thugann sé aon tacaíocht di."
     ]
    ],
    [
     "Say in Irish: I gave Tom (Tomás) everything.",
     [
      "Thug mé gach rud do Thomás."
     ]
    ],
    [
     "Say in Irish, with Is mian liom: I want to tell you the truth.",
     [
      "Is mian liom an fhírinne a insint duit."
     ]
    ]
   ],
   "mistake": [
    "Dúirt siad dom go bhfuair siad rud éigin.",
    "Dúirt siad liom go bhfuair siad rud éigin.",
    "Inis takes do, but dúirt (said) takes le: “said with me”."
   ]
  },
  "dialogue": {
   "title": "An litir",
   "lines": [
    [
     "A",
     "An bhfuil rud éigin agat dom?",
     "Do you have something for me?"
    ],
    [
     "B",
     "Tá. Tá litir agam duit.",
     "Yes. I have a letter for you."
    ],
    [
     "A",
     "Cé a thug an litir duit?",
     "Who gave you the letter?"
    ],
    [
     "B",
     "Thug Máire dom í.",
     "Máire gave it to me."
    ],
    [
     "A",
     "Ar inis sí an scéal duit?",
     "Did she tell you the story?"
    ],
    [
     "B",
     "Níor inis. Dúirt sí liom an litir a thabhairt duit.",
     "No. She told me to give you the letter."
    ],
    [
     "A",
     "Go raibh maith agat. Déan tae te duit féin!",
     "Thank you. Make some hot tea for yourself!"
    ]
   ],
   "qs": [
    {
     "q": "What does B have for A?",
     "a": [
      "a letter",
      "letter"
     ]
    },
    {
     "q": "Who gave it to B?",
     "a": [
      "Máire",
      "Maire",
      "Mary"
     ]
    },
    {
     "q": "Did Máire tell B the story?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Lá breithe mo mháthar",
   "kind": "Story",
   "paras": [
    [
     "Lá breithe mo mháthar a bhí ann inné. Cheannaigh mé leabhar di agus scríobh mé litir di.",
     "Yesterday was my mother’s birthday. I bought her a book and I wrote her a letter."
    ],
    [
     "Thug m'athair bláthanna dearga di. Rinne mo dheirfiúr cáca, agus thug sí píosa mór dúinn.",
     "My father gave her red flowers. My sister made a cake, and she gave us a big piece."
    ],
    [
     "Bhí áthas ar mo mháthair. “Thug sibh gach rud dom,” a dúirt sí. Ansin d'inis sí scéal dúinn.",
     "My mother was happy. “You gave me everything,” she said. Then she told us a story."
    ]
   ],
   "qs": [
    {
     "q": "What did the father give the mother?",
     "a": [
      "red flowers",
      "flowers"
     ]
    },
    {
     "q": "Who made the cake?",
     "a": [
      "the sister",
      "my sister",
      "sister"
     ]
    },
    {
     "q": "What did the mother do at the end?",
     "a": [
      "told a story",
      "she told them a story"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ar mhaith leat…? Is féidir liom: inviting and arranging",
  "goal": "Invite someone, accept or refuse, and agree when and where to meet.",
  "can": [
   "Invite with Ar mhaith leat …? and answer Ba mhaith or Níor mhaith",
   "Say what you can and cannot do with is féidir liom and ní féidir liom",
   "Arrange a meeting with Buailfidh mé leat …"
  ],
  "words": [
   [
    "ar mhaith leat?",
    "would you like?",
    "phrase"
   ],
   [
    "is féidir liom",
    "I can",
    "phrase"
   ],
   [
    "ní féidir liom",
    "I cannot",
    "phrase"
   ],
   [
    "más féidir leat",
    "if you can",
    "phrase"
   ],
   [
    "más mian leat",
    "if you want",
    "phrase"
   ],
   [
    "buailfidh mé leat",
    "I’ll meet you",
    "phrase"
   ],
   [
    "glaofaidh mé ort",
    "I’ll call you",
    "phrase"
   ],
   [
    "cabhrú",
    "to help, helping",
    "v"
   ],
   [
    "an tseachtain seo chugainn",
    "next week",
    "phrase"
   ],
   [
    "anocht",
    "tonight",
    "adv"
   ],
   [
    "thar oíche",
    "overnight",
    "phrase"
   ],
   [
    "cóisir",
    "party",
    "n"
   ],
   [
    "ceist",
    "question",
    "n"
   ]
  ],
  "grammar": {
   "title": "Inviting and arranging: ar mhaith leat, is féidir liom",
   "summary": "Both patterns use le for the person and a verbal noun for the action: Ar mhaith leat dul ag rince? (Would you like to go dancing?)",
   "body": [
    "**Ar mhaith leat …?** (would you like …?) is followed by the action as a verbal noun: **Ar mhaith leat dul ag rince?** (Would you like to go dancing?). Answer **Ba mhaith** (yes) or **Níor mhaith** (no).",
    "**Is féidir liom** means “I can”, **ní féidir liom** “I cannot”: **Is féidir liom dul an tseachtain seo chugainn** (I can go next week). **Tá brón orm, ní féidir liom cabhrú leat** (I’m sorry, I can’t help you).",
    "Only the form of **le** changes with the person: **liom** (I), **leat** (you), **leis** (he), **léi** (she), **linn** (we), **libh** (you, several people), **leo** (they). Example: **Is féidir linn dul** (We can go). **Is féidir leat dul más mian leat** (You can go if you want).",
    "When the action has an object, the object comes first, then **a** and a lenited verbal noun: **Is féidir liom é a dhéanamh** (I can do it). In **An féidir leat an cheist seo a fhreagairt?** (Can you answer this question?) freagairt becomes fhreagairt."
   ],
   "ex": [
    [
     "Ar mhaith leat dul ag rince?",
     "Would you like to go dancing?"
    ],
    [
     "Is féidir liom dul an tseachtain seo chugainn.",
     "I can go next week."
    ],
    [
     "Tá brón orm, ní féidir liom cabhrú leat.",
     "I’m sorry, I can’t help you."
    ],
    [
     "Buailfidh mé leat amárach.",
     "I’ll meet you tomorrow."
    ],
    [
     "Tar más féidir leat!",
     "Come if you can!"
    ],
    [
     "An féidir leat an cheist seo a fhreagairt?",
     "Can you answer this question?"
    ]
   ],
   "drills": [
    [
     "Say in Irish: Would you like to go dancing?",
     [
      "Ar mhaith leat dul ag rince?"
     ]
    ],
    [
     "Say in Irish: I’ll meet you tomorrow.",
     [
      "Buailfidh mé leat amárach."
     ]
    ],
    [
     "Say in Irish: I can do it.",
     [
      "Is féidir liom é a dhéanamh."
     ]
    ],
    [
     "Say in Irish: I’m sorry, I can’t help you.",
     [
      "Tá brón orm, ní féidir liom cabhrú leat."
     ]
    ],
    [
     "Say in Irish: Come if you can!",
     [
      "Tar más féidir leat!"
     ]
    ],
    [
     "Say in Irish: We can go.",
     [
      "Is féidir linn dul."
     ]
    ]
   ],
   "mistake": [
    "Is féidir liom déanamh é.",
    "Is féidir liom é a dhéanamh.",
    "The object comes before the verbal noun, and a lenites the verbal noun: é a dhéanamh."
   ]
  },
  "dialogue": {
   "title": "Anocht nó amárach?",
   "lines": [
    [
     "A",
     "Ar mhaith leat dul ag rince anocht?",
     "Would you like to go dancing tonight?"
    ],
    [
     "B",
     "Ba mhaith, ach ní féidir liom. Tá mé ag obair anocht.",
     "I would, but I can’t. I’m working tonight."
    ],
    [
     "A",
     "An féidir leat teacht amárach?",
     "Can you come tomorrow?"
    ],
    [
     "B",
     "Is féidir. Cén t-am?",
     "I can. What time?"
    ],
    [
     "A",
     "Ag a seacht a chlog. Buailfidh mé leat ag an stáisiún.",
     "At seven o’clock. I’ll meet you at the station."
    ],
    [
     "B",
     "Ar mhaith le Máire teacht freisin?",
     "Would Máire like to come too?"
    ],
    [
     "A",
     "Ba mhaith. Glaofaidh mé uirthi anois.",
     "She would. I’ll call her now."
    ]
   ],
   "qs": [
    {
     "q": "Why can’t B go tonight?",
     "a": [
      "working",
      "B is working",
      "work"
     ]
    },
    {
     "q": "Where will they meet?",
     "a": [
      "at the station",
      "the station"
     ]
    },
    {
     "q": "What time will they meet?",
     "a": [
      "seven",
      "seven o’clock",
      "7"
     ]
    }
   ]
  },
  "text": {
   "title": "Cuireadh",
   "kind": "Letter",
   "paras": [
    [
     "A Phóil, a chara, beidh cóisir agam Dé Sathairn. Ar mhaith leat teacht?",
     "Dear Pól, I’m having a party on Saturday. Would you like to come?"
    ],
    [
     "Tosóidh sí ag a hocht a chlog i mo theach nua. Is féidir leat teacht ar an mbus, agus is féidir liom bualadh leat ag an stáisiún.",
     "It will start at eight o’clock in my new house. You can come on the bus, and I can meet you at the station."
    ],
    [
     "Tar más féidir leat! Is féidir leat cara a thabhairt leat freisin. Glaoigh orm anocht. Slán, Áine.",
     "Come if you can! You can bring a friend with you too. Call me tonight. Bye, Áine."
    ]
   ],
   "qs": [
    {
     "q": "What is Áine having on Saturday?",
     "a": [
      "a party",
      "party"
     ]
    },
    {
     "q": "How can Pól get there?",
     "a": [
      "by bus",
      "on the bus",
      "bus"
     ]
    },
    {
     "q": "What should Pól do tonight?",
     "a": [
      "call her",
      "call Áine",
      "phone Áine"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are Pól. Write 6–8 sentences in answer to Áine’s invitation: thank her, accept, say how you will come, say one thing you cannot do, and say when you will call.",
   "sub": "A good answer opens and closes like a letter, accepts with ba mhaith liom and uses both is féidir liom and ní féidir liom.",
   "use": [
    "is féidir liom",
    "ní féidir liom",
    "glaofaidh mé ort"
   ],
   "model": [
    "A Áine, a chara, go raibh maith agat as an litir. Ba mhaith liom teacht Dé Sathairn, agus is féidir liom teacht ar an mbus. An féidir leat bualadh liom ag an stáisiún ag a seacht a chlog? Ní féidir liom fanacht thar oíche, mar beidh mé ag obair ar maidin. Ba mhaith le mo dheartháir teacht freisin. An bhfuil sin ceart go leor? Glaofaidh mé ort amárach. Slán, Pól.",
    "A real reply: thanks, acceptance, travel plan, one limit with a reason, a question for the host, and a closing."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dúirt sé go…: reporting what people said",
  "goal": "Pass on what someone said, thought or answered.",
  "can": [
   "Report a statement with go or nach: Dúirt sé go raibh …",
   "Use gur and nár before a regular past verb",
   "Move “will be” to “would be”: go mbeadh sé déanach"
  ],
  "words": [
   [
    "dúirt sé go",
    "he said that",
    "phrase"
   ],
   [
    "dúirt sé nach",
    "he said that … not",
    "phrase"
   ],
   [
    "shíl mé go",
    "I thought that",
    "phrase"
   ],
   [
    "d'fhreagair",
    "answered",
    "v"
   ],
   [
    "freagra",
    "answer, reply",
    "n"
   ],
   [
    "comhluadar",
    "company",
    "n"
   ],
   [
    "ag iarraidh",
    "wanting, trying",
    "phrase"
   ],
   [
    "cheana féin",
    "already",
    "adv"
   ],
   [
    "déanach",
    "late",
    "adj"
   ],
   [
    "go luath",
    "early, soon",
    "adv"
   ],
   [
    "imeacht",
    "to leave, leaving",
    "v"
   ],
   [
    "insint",
    "to tell, telling",
    "v"
   ],
   [
    "cruinniú",
    "meeting",
    "n"
   ],
   [
    "tuarascáil",
    "report",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported statements: go, nach, gur, nár",
   "summary": "Go (that) and nach (that … not) introduce what was said: Dúirt Tom go raibh comhluadar uaidh (Tom said he wanted some company).",
   "body": [
    "**Go** means “that” and **nach** means “that … not”. Both eclipse the verb and call for its dependent form: bhí becomes **raibh**, as in **Dúirt Tom go raibh comhluadar uaidh** (Tom said he wanted some company) and **Dúirt Tom nach raibh sé ag iarraidh dí** (Tom said he didn’t want a drink).",
    "English can leave “that” out; Irish keeps it. **Shíl mé go raibh Tomás tar éis imeacht cheana féin** is “I thought Tom had already left”.",
    "Before a regular verb in the past, go becomes **gur** and nach becomes **nár**, with lenition: **Dúirt Máire gur chabhraigh Tomás léi** (Máire said that Tomás helped her). **Fuair** keeps go and is eclipsed: **go bhfuair siad**.",
    "“Will” becomes “would” after a past verb: “I’ll be late” is reported as **go mbeadh sé déanach** in **Ghlaoigh Tomás ar a bhean chéile chun insint di go mbeadh sé déanach** (Tom called his wife to tell her he’d be late)."
   ],
   "ex": [
    [
     "Dúirt Tom go raibh comhluadar uaidh.",
     "Tom said he wanted some company."
    ],
    [
     "Dúirt Tom nach raibh sé ag iarraidh dí.",
     "Tom said he didn’t want a drink."
    ],
    [
     "Dúirt siad liom go bhfuair siad rud éigin.",
     "They told me that they found something."
    ],
    [
     "Shíl mé go raibh Tomás tar éis imeacht cheana féin.",
     "I thought Tom had already left."
    ],
    [
     "Ghlaoigh Tomás ar a bhean chéile chun insint di go mbeadh sé déanach.",
     "Tom called his wife to tell her he’d be late."
    ],
    [
     "Dúirt Máire gur chabhraigh Tomás léi.",
     "Máire said that Tomás helped her."
    ]
   ],
   "drills": [
    [
     "Say in Irish: Tom said he didn’t want to talk. (use ag iarraidh bheith ag caint)",
     [
      "Dúirt Tom nach raibh sé ag iarraidh bheith ag caint."
     ]
    ],
    [
     "Say in Irish: Tom said he wanted some company.",
     [
      "Dúirt Tom go raibh comhluadar uaidh."
     ]
    ],
    [
     "Report what Máire said: “Tá mé tuirseach.” Begin Dúirt Máire …",
     [
      "Dúirt Máire go raibh sí tuirseach."
     ]
    ],
    [
     "Report what Tomás said: “Beidh mé déanach.” Begin Dúirt Tomás …",
     [
      "Dúirt Tomás go mbeadh sé déanach."
     ]
    ],
    [
     "Say in Irish: They told me that they found something.",
     [
      "Dúirt siad liom go bhfuair siad rud éigin."
     ]
    ],
    [
     "Say in Irish, with Shíl mé: I thought Tomás had already left.",
     [
      "Shíl mé go raibh Tomás tar éis imeacht cheana féin.",
      "Shíl mé go raibh Tomás imithe cheana féin."
     ]
    ]
   ],
   "mistake": [
    "Dúirt Máire go bhí sí tuirseach.",
    "Dúirt Máire go raibh sí tuirseach.",
    "After go the verb takes its dependent form: bhí becomes raibh."
   ]
  },
  "dialogue": {
   "title": "Cá bhfuil Tomás?",
   "lines": [
    [
     "A",
     "Cá bhfuil Tomás? Dúirt sé go mbeadh sé anseo ag a naoi.",
     "Where is Tomás? He said he would be here at nine."
    ],
    [
     "B",
     "Ghlaoigh sé orm ar maidin. Dúirt sé go raibh sé tinn.",
     "He called me this morning. He said he was sick."
    ],
    [
     "A",
     "An mbeidh sé ag an gcruinniú?",
     "Will he be at the meeting?"
    ],
    [
     "B",
     "Dúirt sé nach mbeadh sé ann inniu.",
     "He said he wouldn’t be there today."
    ],
    [
     "A",
     "Shíl mé go raibh an tuarascáil aige.",
     "I thought he had the report."
    ],
    [
     "B",
     "Níl. Dúirt Máire go bhfuil sí aici féin.",
     "No. Máire said she has it herself."
    ],
    [
     "A",
     "Cad eile a dúirt Tomás?",
     "What else did Tomás say?"
    ],
    [
     "B",
     "Dúirt sé gur mhaith leis labhairt leat amárach.",
     "He said he would like to talk to you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Why is Tomás not there?",
     "a": [
      "he is sick",
      "sick",
      "he was sick"
     ]
    },
    {
     "q": "Who has the report?",
     "a": [
      "Máire",
      "Maire"
     ]
    },
    {
     "q": "What does Tomás want to do tomorrow?",
     "a": [
      "talk to A",
      "talk to the speaker",
      "talk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You spoke to a friend on the phone. Write an email of 80–100 words to another friend and report what was said: at least four things, one of them negative.",
   "sub": "A good answer reports with go, nach and gur, includes an answer to a question, and reads as one piece of news.",
   "use": [
    "cheana féin",
    "d'fhreagair",
    "go luath"
   ],
   "model": [
    "A Mháire, a chara, bhí mé ag caint le Tomás ar an bhfón aréir. Dúirt sé liom go raibh post nua aige i nGaillimh agus go raibh sé an-sásta leis. Shíl mé go raibh teach aige ann cheana féin, ach dúirt sé go raibh sé fós in óstán. Nuair a chuir mé ceist air faoin Nollaig, d'fhreagair sé go mbeadh sé sa bhaile an tseachtain sin agus gur mhaith leis bualadh linn. Dúirt sé freisin gur scríobh sé litir chugat an mhí seo caite, ach nach bhfuair sé freagra. An bhfuair tú í? Scríobh chugam go luath. Slán, Áine.",
    "One phone call told in order, with go, gur and nach, an answer to a question, and a reason for writing to Máire."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Á dhéanamh: work that is under way",
  "goal": "Describe what is being done, built or investigated, and by whom.",
  "can": [
   "Say that something is being done: Tá an obair á déanamh",
   "Choose the right mutation after á: á dhéanamh, á déanamh, á ndéanamh",
   "Name the agent with ag: á imscrúdú acu"
  ],
  "words": [
   [
    "á dhéanamh",
    "being done (of a masculine noun)",
    "phrase"
   ],
   [
    "obair tógála",
    "construction work",
    "n"
   ],
   [
    "leanúnach",
    "continuous, ongoing",
    "adj"
   ],
   [
    "teagmhas",
    "incident",
    "n"
   ],
   [
    "imscrúdú",
    "investigation, investigating",
    "n"
   ],
   [
    "pleanáil",
    "planning",
    "n"
   ],
   [
    "dearadh",
    "design, designing",
    "n"
   ],
   [
    "oibriú",
    "operation, operating",
    "n"
   ],
   [
    "saoráidí",
    "facilities",
    "n"
   ],
   [
    "suíomh",
    "site",
    "n"
   ],
   [
    "faoi láthair",
    "at present",
    "adv"
   ],
   [
    "cur chun cinn",
    "promotion, promoting",
    "phrase"
   ],
   [
    "gníomhaire",
    "agent",
    "n"
   ],
   [
    "custaiméirí",
    "customers",
    "n"
   ],
   [
    "droichead",
    "bridge",
    "n"
   ],
   [
    "idir an dá linn",
    "in the meantime",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Being done: tá … á dhéanamh",
   "summary": "Tá + noun + á + verbal noun says that something is being done: Cén teanga atá á labhairt aige? (What language is he speaking?)",
   "body": [
    "Put the thing first and **á** before the verbal noun: “the incident is being investigated” is tá an teagmhas **á imscrúdú**. In **Dúirt Cabhlach na S.A., leis, go raibh an teagmhas á imscrúdú acu** (The US Navy also said they were investigating the incident) the people doing it follow in a form of **ag**: **acu**.",
    "**Á** contains the possessive “its, their”, so it causes the same changes. Masculine: lenition, as in an caidreamh **á mhilleadh** (the relationship being damaged).",
    "Feminine: no change before a consonant. **Obair** is feminine, so **tá obair tógála leanúnach á déanamh** is “construction work is being carried out”.",
    "Plural: eclipsis, as in saoráidí bóthair **á bpleanáil, á ndearadh agus á n-oibriú** (road facilities being planned, designed and operated)."
   ],
   "ex": [
    [
     "Cén teanga atá á labhairt aige?",
     "What language is he speaking?"
    ],
    [
     "Dúirt Cabhlach na S.A., leis, go raibh an teagmhas á imscrúdú acu.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Is cabhair é an caidreamh seo nuair a bhíonn saoráidí bóthair á bpleanáil, á ndearadh agus á n-oibriú.",
     "This relationship is a help when road facilities are being planned, designed and operated."
    ],
    [
     "Tá obair tógála leanúnach á déanamh ar chúig scríobaire spéire nua ag an suíomh, áit a mbeidh ionad iompair agus páirc chuimhneacháin sa lár.",
     "Construction is ongoing for five new skyscrapers at the site, with a transportation center and memorial park in the middle."
    ],
    [
     "Féach ar na turais atá á gcur chun cinn ag an ngníomhaire, cibé ar láithreán gréasáin nó i bhfuinneog siopa.",
     "Take a look at what trips the agent is promoting, whether on a website or in a shop window."
    ]
   ],
   "drills": [
    [
     "Say in Irish: What language is he speaking? (use á)",
     [
      "Cén teanga atá á labhairt aige?"
     ]
    ],
    [
     "Say in Irish: The bridge is being built. (an droichead, masculine; tógáil)",
     [
      "Tá an droichead á thógáil."
     ]
    ],
    [
     "Say in Irish: The work is being done. (an obair, feminine)",
     [
      "Tá an obair á déanamh."
     ]
    ],
    [
     "Say in Irish: The houses are being built. (na tithe; tógáil)",
     [
      "Tá na tithe á dtógáil."
     ]
    ],
    [
     "Say in Irish: They are investigating the incident. Begin with Tá an teagmhas …",
     [
      "Tá an teagmhas á imscrúdú acu."
     ]
    ]
   ],
   "mistake": [
    "Tá na tithe á thógáil.",
    "Tá na tithe á dtógáil.",
    "Na tithe is plural, so á eclipses the verbal noun: á dtógáil."
   ]
  },
  "dialogue": {
   "title": "An droichead nua",
   "lines": [
    [
     "A",
     "Cad atá á dhéanamh in aice leis an abhainn?",
     "What is being done beside the river?"
    ],
    [
     "B",
     "Tá droichead nua á thógáil.",
     "A new bridge is being built."
    ],
    [
     "A",
     "Cé atá i mbun na hoibre?",
     "Who is in charge of the work?"
    ],
    [
     "B",
     "Tá an obair á déanamh ag comhlacht áitiúil.",
     "The work is being done by a local company."
    ],
    [
     "A",
     "Agus na tithe sin?",
     "And those houses?"
    ],
    [
     "B",
     "Tá siad á dtógáil don chomhairle.",
     "They are being built for the council."
    ],
    [
     "A",
     "An bhfuil plean ann don scoil freisin?",
     "Is there a plan for the school too?"
    ],
    [
     "B",
     "Tá plean á phlé faoi láthair.",
     "A plan is being discussed at present."
    ]
   ],
   "qs": [
    {
     "q": "What is being built beside the river?",
     "a": [
      "a new bridge",
      "a bridge",
      "bridge"
     ]
    },
    {
     "q": "Who is doing the work?",
     "a": [
      "a local company",
      "local company"
     ]
    },
    {
     "q": "What is happening with the plan for the school?",
     "a": [
      "it is being discussed",
      "being discussed"
     ]
    }
   ]
  },
  "text": {
   "title": "Athruithe sa bhaile mór",
   "kind": "Article",
   "paras": [
    [
     "Tá go leor oibre á déanamh i lár an bhaile faoi láthair. Tá an droichead á athchóiriú, agus tá páirc nua á tógáil in aice leis an abhainn.",
     "A lot of work is being done in the centre of town at present. The bridge is being renovated, and a new park is being built beside the river."
    ],
    [
     "Níl gach duine sásta. Deir lucht na siopaí go bhfuil custaiméirí á gcailleadh acu toisc go bhfuil an tsráid dúnta.",
     "Not everyone is happy. The shopkeepers say that they are losing customers because the street is closed."
    ],
    [
     "Dúirt an chomhairle go bhfuil na gearáin á scrúdú agus go mbeidh an obair críochnaithe roimh an samhradh. Idir an dá linn, tá bus saor in aisce á chur ar fáil.",
     "The council said that the complaints are being examined and that the work will be finished before the summer. In the meantime, a free bus is being provided."
    ]
   ],
   "qs": [
    {
     "q": "What is being built beside the river?",
     "a": [
      "a new park",
      "a park"
     ]
    },
    {
     "q": "Why are the shopkeepers losing customers?",
     "a": [
      "the street is closed",
      "because the street is closed"
     ]
    },
    {
     "q": "What is provided in the meantime?",
     "a": [
      "a free bus",
      "free bus"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ar dtús, ansin, ina dhiaidh sin: explaining a procedure",
  "goal": "Explain step by step how something is done, without naming who does it.",
  "can": [
   "Give steps with the autonomous present: cuirtear, déantar, fágtar",
   "Say what is necessary with caithfear, ní mór and ba cheart",
   "Order the steps with ar dtús, ansin, ina dhiaidh sin, faoi dheireadh"
  ],
  "words": [
   [
    "ar dtús",
    "first, at first",
    "adv"
   ],
   [
    "ina dhiaidh sin",
    "after that",
    "phrase"
   ],
   [
    "faoi dheireadh",
    "finally, at last",
    "phrase"
   ],
   [
    "caithfear",
    "one must",
    "v"
   ],
   [
    "ní mór",
    "it is necessary",
    "phrase"
   ],
   [
    "ba cheart",
    "(one) should",
    "phrase"
   ],
   [
    "déantar",
    "is made, is done",
    "v"
   ],
   [
    "cuirtear",
    "is put",
    "v"
   ],
   [
    "go cúramach",
    "carefully",
    "adv"
   ],
   [
    "bolgán solais",
    "light bulb",
    "n"
   ],
   [
    "áirithint",
    "reservation, booking",
    "n"
   ],
   [
    "aerlíne",
    "airline",
    "n"
   ],
   [
    "plúr",
    "flour",
    "n"
   ],
   [
    "cruithneacht",
    "wheat",
    "n"
   ],
   [
    "salann",
    "salt",
    "n"
   ],
   [
    "a chócaráil",
    "to cook",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing a procedure: cuirtear, caithfear, ní mór",
   "summary": "A procedure is told with verbs that name no doer: Déantar plúr as cruithneacht (Flour is made from wheat).",
   "body": [
    "The present autonomous ends in **-tar** or **-tear** and names no doer: **Déantar plúr as cruithneacht** (Flour is made from wheat).",
    "**Caithfear** (one must) gives a necessary step: **Caithfear an bolgán solais nua a chur isteach go cúramach** (the new light bulb must be put in carefully). The object comes before **a** + the lenited verbal noun.",
    "**Ní mór** looks negative but means “it is necessary”. Name the person with **do**: **ní mór duit áirithint a dhéanamh** (you must make a reservation). Softer advice uses **ba cheart duit**: **Ba cheart duit do thicéad a cheannach roimh ré** (You should buy your ticket in advance).",
    "Order the steps with **ar dtús** (first), **ansin** (then), **ina dhiaidh sin** (after that) and **faoi dheireadh** (finally). An attested first-aid sentence puts **ar dtús** after the step itself: **ní mór duit an láthair a scrúdú ar dtús** (you must first survey the scene)."
   ],
   "ex": [
    [
     "Déantar plúr as cruithneacht.",
     "Flour is made from wheat."
    ],
    [
     "Caithfear bolgán solais nua a fháil ansin. Caithfear an bolgán solais nua a chur isteach go cúramach.",
     "A new light bulb must then be got. The new light bulb must be put in carefully."
    ],
    [
     "I ngach cás, ní mór duit áirithint a dhéanamh ar an bhfón go díreach leis an aerlíne.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Ba cheart duit do thicéad a cheannach roimh ré.",
     "You should buy your ticket in advance."
    ],
    [
     "Déantar Mias Hangi a chócaráil i bpoll te sa talamh.",
     "A Hangi meal is cooked in a hot pit in the ground."
    ],
    [
     "Ba cheart an obair a chríochnú.",
     "The work should be finished."
    ]
   ],
   "drills": [
    [
     "Say in Irish: Flour is made from wheat.",
     [
      "Déantar plúr as cruithneacht."
     ]
    ],
    [
     "Say in Irish: The work should be finished.",
     [
      "Ba cheart an obair a chríochnú.",
      "Ba chóir an obair a chríochnú."
     ]
    ],
    [
     "Say in Irish: You should buy your ticket in advance.",
     [
      "Ba cheart duit do thicéad a cheannach roimh ré.",
      "Ba chóir duit do thicéad a cheannach roimh ré."
     ]
    ],
    [
     "Say in Irish with caithfear: A new light bulb must then be got.",
     [
      "Caithfear bolgán solais nua a fháil ansin."
     ]
    ],
    [
     "Say in Irish with ní mór: You must make a reservation.",
     [
      "Ní mór duit áirithint a dhéanamh."
     ]
    ]
   ],
   "mistake": [
    "Ní mór duit a dhéanamh áirithint.",
    "Ní mór duit áirithint a dhéanamh.",
    "The object comes before a + verbal noun: áirithint a dhéanamh."
   ]
  },
  "dialogue": {
   "title": "Conas a dhéantar arán?",
   "lines": [
    [
     "A",
     "Conas a dhéantar an t-arán seo?",
     "How is this bread made?"
    ],
    [
     "B",
     "Tá sé simplí. Ar dtús, cuirtear plúr, salann agus sóid aráin le chéile.",
     "It’s simple. First, flour, salt and bread soda are put together."
    ],
    [
     "A",
     "Agus cad a dhéantar ansin?",
     "And what is done then?"
    ],
    [
     "B",
     "Cuirtear an bainne géar isteach agus meascann tú gach rud le chéile.",
     "The sour milk is put in and you mix everything together."
    ],
    [
     "A",
     "An gá an t-oigheann a théamh roimh ré?",
     "Is it necessary to heat the oven beforehand?"
    ],
    [
     "B",
     "Is gá. Caithfidh sé a bheith an-te.",
     "It is. It has to be very hot."
    ],
    [
     "A",
     "Cá fhad a fhágtar an t-arán san oigheann?",
     "How long is the bread left in the oven?"
    ],
    [
     "B",
     "Daichead nóiméad. Ina dhiaidh sin, fágtar ar an mbord é.",
     "Forty minutes. After that, it is left on the table."
    ]
   ],
   "qs": [
    {
     "q": "What kind of milk is used?",
     "a": [
      "sour milk",
      "sour"
     ]
    },
    {
     "q": "What must the oven be?",
     "a": [
      "very hot",
      "hot"
     ]
    },
    {
     "q": "How long is the bread in the oven?",
     "a": [
      "forty minutes",
      "40 minutes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend wants to make something that you make well. Explain the procedure in 100–130 words: what is done first, what must be done, what should be avoided and why, and how to know that it is ready.",
   "sub": "A good answer uses the autonomous present for the steps, caithfear or ní mór for what is necessary, time words for the order, and at least one reason.",
   "use": [
    "ar dtús",
    "ina dhiaidh sin",
    "faoi dheireadh"
   ],
   "model": [
    "Seo é an t-arán a dhéanadh mo sheanmháthair gach maidin, agus níl sé deacair ar chor ar bith. Ar dtús, ní mór an t-oigheann a théamh, mar caithfidh sé a bheith an-te nuair a chuirtear an t-arán isteach. Ansin cuirtear an plúr, an salann agus an tsóid aráin i mbabhla mór. Déantar poll i lár an phlúir agus cuirtear bainne géar isteach ann. Caithfear gach rud a mheascadh go tapa, ach níor cheart an iomarca oibre a dhéanamh air, mar éiríonn an t-arán crua dá bharr. Ina dhiaidh sin, fágtar san oigheann é ar feadh daichead nóiméad. Bíonn sé réidh nuair a bhíonn dath donn air. Faoi dheireadh, ba cheart é a fhágáil ar an mbord go dtí go mbíonn sé fuar.",
    "The steps run in order with ar dtús, ansin, ina dhiaidh sin and faoi dheireadh; autonomous verbs carry the action and mar gives the reasons."
   ]
  }
 },
 {
  "level": "B2",
  "title": "D'iarr sí orm, mhol sé dom: reporting requests and advice",
  "goal": "Report what someone asked, advised or persuaded another person to do, or not to do.",
  "can": [
   "Report a request with iarr ar and advice with mol do",
   "Make the reported action negative with gan",
   "Recognise the general forms iarrtar ar and moltar do"
  ],
  "words": [
   [
    "d'iarr sé orm",
    "he asked me (to do something)",
    "phrase"
   ],
   [
    "mhol sé dom",
    "he advised me",
    "phrase"
   ],
   [
    "moltar",
    "it is recommended",
    "v"
   ],
   [
    "iarrtar ar",
    "(people) are asked to",
    "phrase"
   ],
   [
    "gan imeacht",
    "not to leave",
    "phrase"
   ],
   [
    "áitiú",
    "to persuade, persuading",
    "v"
   ],
   [
    "iarracht",
    "attempt, effort",
    "n"
   ],
   [
    "treabhsar",
    "trousers",
    "n"
   ],
   [
    "glúine",
    "knees",
    "n"
   ],
   [
    "a chaitheamh",
    "to wear, to spend",
    "v"
   ],
   [
    "lán",
    "full",
    "adj"
   ],
   [
    "gheall",
    "promised",
    "v"
   ],
   [
    "comhairle",
    "advice; council",
    "n"
   ],
   [
    "nótaí",
    "notes",
    "n"
   ],
   [
    "sos",
    "break, rest",
    "n"
   ],
   [
    "an iomarca",
    "too much",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reported requests and advice: iarr ar, mol do, gan",
   "summary": "A reported request is a verbal noun, not a clause with go: D'iarr sí orm fanacht (She asked me to wait).",
   "body": [
    "Each verb has its own preposition for the person. **Iarr** (ask) takes **ar**: **iarrtar ar fhir treabhsar … a chaitheamh** (men are asked to wear trousers). **Mol** (advise) takes **do**: **moltar do thaistealaithe ban** (women travellers are advised).",
    "What is asked follows as a verbal noun, with its object in front: **ticéad a cheannach** in **moltar ticéad a cheannach cúpla lá roimhe** (it is advisable to buy a ticket a few days before).",
    "Make the action negative with **gan** (without), never with ní: **Rinne Tomás iarracht áitiú ar Mháire gan imeacht** (Tom tried to persuade Mary not to leave). **Áitigh** (persuade) also takes **ar**.",
    "A reported command can use **dúirt** with **le** and the same verbal noun, as in the dialogue: **Dúirt mé leat gan an iomarca oibre a dhéanamh** (I told you not to do too much work)."
   ],
   "ex": [
    [
     "Rinne Tomás iarracht áitiú ar Mháire gan imeacht.",
     "Tom tried to persuade Mary not to leave."
    ],
    [
     "Toisc gur minic a bhíonn na busanna idircheantair lán, moltar ticéad a cheannach cúpla lá roimhe.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ],
    [
     "Sa chaoi chéanna, iarrtar ar fhir treabhsar a chlúdaíonn na glúine a chaitheamh.",
     "Along the same line, men are required to wear trousers covering the knees."
    ],
    [
     "Mná: Moltar do thaistealaithe ban a rá go bhfuil siad pósta, is cuma an bhfuil nó nach bhfuil.",
     "Women: It is recommended that any women travellers say that they are married, regardless of actual marital status."
    ],
    [
     "D'iarr sí orm fanacht.",
     "She asked me to wait."
    ],
    [
     "Mhol sé dom gan dul.",
     "He advised me not to go."
    ]
   ],
   "drills": [
    [
     "Say in Irish: Tom (Tomás) tried to persuade Mary (Máire) not to leave.",
     [
      "Rinne Tomás iarracht áitiú ar Mháire gan imeacht."
     ]
    ],
    [
     "Say in Irish: She asked me to wait.",
     [
      "D'iarr sí orm fanacht."
     ]
    ],
    [
     "Say in Irish with mol: He advised me not to go.",
     [
      "Mhol sé dom gan dul."
     ]
    ],
    [
     "Say in Irish: I asked Pól to finish the report.",
     [
      "D'iarr mé ar Phól an tuarascáil a chríochnú."
     ]
    ],
    [
     "Say in Irish with moltar: It is advisable to buy a ticket.",
     [
      "Moltar ticéad a cheannach."
     ]
    ]
   ],
   "mistake": [
    "Mhol sé dom ní dul.",
    "Mhol sé dom gan dul.",
    "A verbal noun is made negative with gan, not with ní."
   ]
  },
  "dialogue": {
   "title": "Comhairle an dochtúra",
   "lines": [
    [
     "A",
     "Cad a dúirt an dochtúir leat?",
     "What did the doctor say to you?"
    ],
    [
     "B",
     "Mhol sí dom fanacht sa bhaile ar feadh seachtaine.",
     "She advised me to stay at home for a week."
    ],
    [
     "A",
     "Agus cad faoin tuarascáil?",
     "And what about the report?"
    ],
    [
     "B",
     "D'iarr mé ar Phól í a chríochnú.",
     "I asked Pól to finish it."
    ],
    [
     "A",
     "An raibh sé sásta é sin a dhéanamh?",
     "Was he willing to do that?"
    ],
    [
     "B",
     "Bhí, ach d'iarr sé orm na nótaí a sheoladh chuige.",
     "He was, but he asked me to send him the notes."
    ],
    [
     "A",
     "Dúirt mé leat gan an iomarca oibre a dhéanamh!",
     "I told you not to do too much work!"
    ],
    [
     "B",
     "Tá a fhios agam. Gheall mé don dochtúir go nglacfainn sos.",
     "I know. I promised the doctor that I would take a break."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise?",
     "a": [
      "to stay at home for a week",
      "stay at home",
      "stay home for a week"
     ]
    },
    {
     "q": "What did Pól ask for?",
     "a": [
      "the notes",
      "notes"
     ]
    },
    {
     "q": "What did B promise the doctor?",
     "a": [
      "to take a break",
      "take a break"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Agus mé ag taisteal: one event inside another",
  "goal": "Tell what was going on when something else happened, without a second full verb.",
  "can": [
   "Join two events with agus + pronoun + ag: agus iad ag fanacht",
   "Describe a state the same way: agus mé ar saoire",
   "Let the main verb decide the time of the whole sentence"
  ],
  "words": [
   [
    "ag taisteal",
    "travelling",
    "v"
   ],
   [
    "ag fanacht",
    "waiting, staying",
    "v"
   ],
   [
    "ag canadh",
    "singing",
    "v"
   ],
   [
    "ag fágáil slán",
    "saying goodbye",
    "phrase"
   ],
   [
    "i mbun",
    "engaged in, in charge of",
    "prep"
   ],
   [
    "bunoscionn",
    "upside down",
    "adv"
   ],
   [
    "paisinéirí",
    "passengers",
    "n"
   ],
   [
    "teas",
    "heat",
    "n"
   ],
   [
    "obair dheonach",
    "voluntary work",
    "n"
   ],
   [
    "difríocht",
    "difference",
    "n"
   ],
   [
    "bealach",
    "way, route",
    "n"
   ],
   [
    "deora",
    "tears",
    "n"
   ],
   [
    "lucht leanúna",
    "followers, fans",
    "n"
   ],
   [
    "go soiléir",
    "clearly",
    "adv"
   ],
   [
    "anuraidh",
    "last year",
    "adv"
   ],
   [
    "fliuch",
    "wet",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Circumstances with agus: agus iad ag fanacht",
   "summary": "Agus + pronoun + ag + verbal noun gives the background to an event, with no verb “to be”: agus tú ag taisteal (while you are travelling).",
   "body": [
    "After **agus**, a pronoun and **ag** + verbal noun set the scene. In **Tugadh uisce do na paisinéirí agus iad ag fanacht faoi theas 90 céim F.** the words **agus iad ag fanacht** mean “as they waited”. There is no bhí.",
    "The pronoun is the object form: **é, í, iad**, not sé, sí, siad. So: **agus í ag fágáil slán** (as she said goodbye), **agus é ag canadh** (while he was singing).",
    "The clause has no tense of its own; the main verb decides. **Agus tú ag taisteal** beside a present verb is “while you are travelling”; beside a past verb, **agus mé ag taisteal** is “while I was travelling”, as in the dialogue.",
    "Another phrase can take the place of ag + verbal noun: **agus í i mbun freagartha** (while it was responding, of a fire engine)."
   ],
   "ex": [
    [
     "Tugadh uisce do na paisinéirí agus iad ag fanacht faoi theas 90 céim F.",
     "Passengers were given water as they waited in 90(F)-degree heat."
    ],
    [
     "Is bealach iontach é obair dheonach a dhéanamh agus tú ag taisteal chun difríocht a dhéanamh ach ní tabhairt amháin atá i gceist.",
     "Volunteering while travelling is a great way to make a difference but it’s not just about giving."
    ],
    [
     "Cé go raibh na deora i súile Winfrey agus í ag fágáil slán, léirigh sé go soiléir dá lucht leanúna go mbeidh sí ar ais.",
     "Although Winfrey was tearful in her farewell, she made it clear to her fans she will be back."
    ],
    [
     "De réir tuairiscí ó na meáin áitiúla d'iompaigh feithicil tine an aerfoirt bunoscionn agus í i mbun freagartha.",
     "Local media reports an airport fire vehicle rolled over while responding."
    ],
    [
     "Chonaic mé Pól agus é ag rith ar an trá.",
     "I saw Pól running on the beach."
    ]
   ],
   "drills": [
    [
     "Say in Irish: as they waited (begin with agus; use fanacht)",
     [
      "agus iad ag fanacht"
     ]
    ],
    [
     "Say in Irish: while you are travelling (one person; begin with agus)",
     [
      "agus tú ag taisteal"
     ]
    ],
    [
     "Say in Irish: as she said goodbye (begin with agus)",
     [
      "agus í ag fágáil slán"
     ]
    ],
    [
     "Say in Irish: while he was singing (begin with agus)",
     [
      "agus é ag canadh"
     ]
    ],
    [
     "Say in Irish: I saw Pól running on the beach. (use agus)",
     [
      "Chonaic mé Pól agus é ag rith ar an trá."
     ]
    ]
   ],
   "mistake": [
    "Thit sé agus sé ag canadh.",
    "Thit sé agus é ag canadh.",
    "In this clause there is no verb, so the pronoun takes the form é, not sé."
   ]
  },
  "dialogue": {
   "title": "Ar an trá",
   "lines": [
    [
     "A",
     "Chonaic mé Pól inné agus é ag rith ar an trá.",
     "I saw Pól yesterday running on the beach."
    ],
    [
     "B",
     "Bhí sé an-fhuar inné!",
     "It was very cold yesterday!"
    ],
    [
     "A",
     "Thit sé san uisce agus é ag féachaint ar a fhón.",
     "He fell into the water while looking at his phone."
    ],
    [
     "B",
     "Ar gortaíodh é?",
     "Was he hurt?"
    ],
    [
     "A",
     "Níor gortaíodh, ach bhí a chuid éadaí fliuch agus é ag dul abhaile.",
     "No, but his clothes were wet as he went home."
    ],
    [
     "B",
     "Thit mise anuraidh agus mé ag taisteal sa Spáinn.",
     "I fell last year while travelling in Spain."
    ],
    [
     "A",
     "Bhris tú do chos, nár bhris?",
     "You broke your leg, didn’t you?"
    ],
    [
     "B",
     "Bhris, agus mé ar saoire!",
     "I did, and I was on holiday!"
    ]
   ],
   "qs": [
    {
     "q": "What was Pól doing when he fell?",
     "a": [
      "looking at his phone",
      "looking at the phone"
     ]
    },
    {
     "q": "Was Pól hurt?",
     "a": [
      "no"
     ]
    },
    {
     "q": "What happened to B in Spain?",
     "a": [
      "B broke a leg",
      "broke a leg",
      "broke their leg"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "…, rud a: commenting on a whole statement",
  "goal": "Add a comment, a result or a reservation about everything you have just said.",
  "can": [
   "Refer back to a whole clause with rud a",
   "Make the comment negative with rud nár",
   "Use rud with a preposition at the end: rud a raibh … ag brath air"
  ],
  "words": [
   [
    "rud a",
    "which (referring to the whole statement)",
    "phrase"
   ],
   [
    "rud nár",
    "which … did not",
    "phrase"
   ],
   [
    "baol",
    "danger, risk",
    "n"
   ],
   [
    "i ngan fhios do",
    "without … knowing",
    "phrase"
   ],
   [
    "iompróir",
    "carrier",
    "n"
   ],
   [
    "trioblóid",
    "trouble",
    "n"
   ],
   [
    "bua",
    "victory",
    "n"
   ],
   [
    "scór",
    "score",
    "n"
   ],
   [
    "sraith",
    "series",
    "n"
   ],
   [
    "intuigthe",
    "implied, understood",
    "adj"
   ],
   [
    "ag brath ar",
    "depending on",
    "phrase"
   ],
   [
    "cinneadh",
    "decision",
    "n"
   ],
   [
    "vacsaín",
    "vaccine",
    "n"
   ],
   [
    "ullmhú",
    "to prepare, preparation",
    "v"
   ],
   [
    "gníomhaireachtaí",
    "agencies",
    "n"
   ],
   [
    "iontas",
    "wonder, surprise",
    "n"
   ]
  ],
  "grammar": {
   "title": "Referring to a whole clause: rud a, rud nár",
   "summary": "Rud (a thing) sums up the clause before it: …, rud a chuir deireadh le sraith 15 bhua (which ended a run of 15 wins).",
   "body": [
    "English uses “which” both for a single noun and for a whole statement. For the whole statement Irish puts **rud** (a thing) after the comma and hangs a relative clause on it. **Bua de phointe amháin a bhí sa scór deiridh, 21 in aghaidh 20, rud a chuir deireadh le sraith 15 bhua na All Blacks**: it is the one-point win that ended the run.",
    "The verb can take any tense the meaning needs: past **rud a chuir**, conditional **rud a tharraingeodh** (which would bring), future **rud a chabhróidh** (which will help).",
    "Say “which … did not” with **rud nár** and a past verb: **rud nár éirigh go hiomlán leis** (which did not fully succeed for him).",
    "When the verb needs a preposition, the preposition comes at the end in its pronoun form: **rud a raibh an cinneadh Roe ag brath air** (which the Roe decision depended on)."
   ],
   "ex": [
    [
     "Bua de phointe amháin a bhí sa scór deiridh, 21 in aghaidh 20, rud a chuir deireadh le sraith 15 bhua na All Blacks.",
     "The final score was a one-point victory, 21 to 20, ending the All Blacks’ 15 game winning streak."
    ],
    [
     "Tá an baol ann go n-úsáidfear thú mar iompróir drugaí i ngan fhios duit féin, rud a tharraingeodh go leor trioblóide ort.",
     "You could find yourself being used as a drug carrier without your knowledge, which would land you in a great deal of trouble."
    ],
    [
     "Gheall an rialtas na milliúin fial de vacsaín in aghaidh an einceifealaítis, chomh maith, rud a chabhróidh le gníomhaireachtaí sláinte ullmhú don bhliain seo chugainn.",
     "Several million vials of encephalitis vaccine have also been promised by the government, which will help prepare health agencies for next year."
    ],
    [
     "Dheimhnigh sé freisin gur chreid sé sa cheart intuigthe chun príobháide, rud a raibh an cinneadh Roe ag brath air.",
     "He also confirmed that he believed in the implied right to privacy, which the Roe decision depended upon."
    ]
   ],
   "drills": [
    [
     "Say in Irish: …, which put an end to the series. (cuir deireadh le; an tsraith)",
     [
      "rud a chuir deireadh leis an tsraith"
     ]
    ],
    [
     "Say in Irish: …, which would bring you a lot of trouble. (tarraing … ort)",
     [
      "rud a tharraingeodh go leor trioblóide ort"
     ]
    ],
    [
     "Say in Irish: …, which surprised me. (cuir iontas ar)",
     [
      "rud a chuir iontas orm"
     ]
    ],
    [
     "Say in Irish: …, which did not succeed for him. (éirigh le)",
     [
      "rud nár éirigh leis"
     ]
    ],
    [
     "Say in Irish: …, which will help us. (cabhraigh le, future)",
     [
      "rud a chabhróidh linn"
     ]
    ]
   ],
   "mistake": [
    "D'fhág an traein déanach, a chuir fearg orm.",
    "D'fhág an traein déanach, rud a chuir fearg orm.",
    "It is the late departure that annoyed me, not a noun in the sentence, so the clause needs rud to hang on."
   ]
  },
  "dialogue": {
   "title": "Turas fada",
   "lines": [
    [
     "A",
     "D'fhág an traein uair an chloig déanach, rud a chuir fearg ar gach duine.",
     "The train left an hour late, which made everyone angry."
    ],
    [
     "B",
     "Ar inis siad daoibh cad a tharla?",
     "Did they tell you what happened?"
    ],
    [
     "A",
     "Níor inis, rud nár chabhraigh linn.",
     "They didn’t, which didn’t help us."
    ],
    [
     "B",
     "Chaill tú an cruinniú, mar sin.",
     "You missed the meeting, so."
    ],
    [
     "A",
     "Chaill. Thosaigh siad gan mé, rud a thuigim go maith.",
     "I did. They started without me, which I well understand."
    ],
    [
     "B",
     "An bhfaighidh tú do chuid airgid ar ais?",
     "Will you get your money back?"
    ],
    [
     "A",
     "Dúirt siad go bhfaighinn, rud a chuir iontas orm.",
     "They said I would, which surprised me."
    ]
   ],
   "qs": [
    {
     "q": "What made everyone angry?",
     "a": [
      "the train left an hour late",
      "the train was late",
      "the late train"
     ]
    },
    {
     "q": "What did the company not do?",
     "a": [
      "tell them what happened",
      "explain what happened",
      "explain"
     ]
    },
    {
     "q": "What surprised A?",
     "a": [
      "that the money will be returned",
      "getting the money back",
      "they said A would get the money back"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dá luaithe, is ea is fearr: the more…, the more…",
  "goal": "Express how one thing changes in proportion to another, in planning and in argument.",
  "can": [
   "Build the first half with dá + comparative form: dá lú, dá ísle, dá mhéad",
   "Build the second half with is ea is + comparative form",
   "Use the fixed phrase Dá luaithe, is ea is fearr"
  ],
  "words": [
   [
    "dá mhéad",
    "the more (however many)",
    "phrase"
   ],
   [
    "dá lú",
    "the smaller, the less",
    "phrase"
   ],
   [
    "dá luaithe",
    "the sooner",
    "phrase"
   ],
   [
    "is ea is fearr",
    "the better",
    "phrase"
   ],
   [
    "teannas",
    "tension",
    "n"
   ],
   [
    "fórsa",
    "force",
    "n"
   ],
   [
    "sonas",
    "happiness",
    "n"
   ],
   [
    "iomlán",
    "complete, whole",
    "adj"
   ],
   [
    "an uile dhuine",
    "every single person",
    "phrase"
   ],
   [
    "i d'aonar",
    "alone (of you)",
    "phrase"
   ],
   [
    "ceathrar",
    "four people",
    "n"
   ],
   [
    "in aghaidh an duine",
    "per person",
    "phrase"
   ],
   [
    "réalta",
    "star",
    "n"
   ],
   [
    "ó thaobh",
    "as regards",
    "prep"
   ],
   [
    "ráta",
    "rate",
    "n"
   ],
   [
    "cumas",
    "ability, capacity",
    "n"
   ]
  ],
  "grammar": {
   "title": "Proportion: dá mhéad …, is ea is …",
   "summary": "Dá + comparative form opens the sentence and is ea is + comparative form closes it: Dá ísle an teannas, is ea is dearfaí an fórsa saoil (The lower the tension, the more positive the life force).",
   "body": [
    "The first half opens with **dá** and the comparative form of the adjective, without níos: íseal gives **ísle**, beag gives **lú**. **Dá lú an uimhir Rossby** is “the smaller the Rossby number”.",
    "The second half opens with **is ea is** and another comparative form: **is ea is neamhghníomhaí an réalta** (the less active the star).",
    "**Dá** lenites, so méad becomes **mhéad**: **Dá mhéad daoine atá sa ghrúpa, is ea is saoire an turas** (the more people there are in the group, the cheaper the tour). A relative clause (**atá sa ghrúpa**) may follow in the first half.",
    "This **dá** is not the dá of unreal conditions (dá mbeadh), which eclipses a verb. Here a comparative form or **méad** (amount) follows, as in **Dá ísle an teannas** (the lower the tension)."
   ],
   "ex": [
    [
     "Dá lú an uimhir Rossby, is ea is neamhghníomhaí an réalta ó thaobh athruithe maighnéadacha.",
     "The smaller the Rossby number, the less active the star with respect to magnetic reversals."
    ],
    [
     "Dá ísle an teannas, is ea is dearfaí an fórsa saoil atá i láthair. Tá an cumas ag an uile dhuine síocháin agus sonas iomlán a bhaint amach.",
     "The lower the tension, the more positive the life force present. Every person has the potential to find absolute peace and contentment."
    ],
    [
     "Dá mhéad daoine atá sa ghrúpa, is ea is saoire an turas, mar sin má tá tú i d'aonar nó le cara amháin, déan iarracht grúpa ceathrair nó seisir a dhéanamh le daoine eile chun ráta níos fearr in aghaidh an duine a fháil.",
     "The more people there are in the group, the cheaper the tour, so if you’re by yourself or with just one friend, try to form a group of four or six with other people to get a better per-person rate."
    ],
    [
     "Dá luaithe, is ea is fearr.",
     "The sooner, the better."
    ]
   ],
   "drills": [
    [
     "Say in Irish: The sooner, the better.",
     [
      "Dá luaithe, is ea is fearr.",
      "Dá luaithe is ea is fearr."
     ]
    ],
    [
     "Say in Irish: The more people there are in the group, the cheaper the tour.",
     [
      "Dá mhéad daoine atá sa ghrúpa, is ea is saoire an turas."
     ]
    ],
    [
     "Say in Irish: The lower the tension, the better.",
     [
      "Dá ísle an teannas, is ea is fearr."
     ]
    ],
    [
     "Complete the second half: Dá mhéad daoine atá sa ghrúpa, … (the cheaper the tour)",
     [
      "is ea is saoire an turas"
     ]
    ],
    [
     "Say in Irish: The smaller the group, the better. (an grúpa)",
     [
      "Dá lú an grúpa, is ea is fearr."
     ]
    ]
   ],
   "mistake": [
    "Dá níos luaithe, is ea níos fearr.",
    "Dá luaithe, is ea is fearr.",
    "Níos is not used in this pattern: dá and is ea is stand directly before the comparative form."
   ]
  },
  "dialogue": {
   "title": "Ag pleanáil turais",
   "lines": [
    [
     "A",
     "Cé mhéad duine atá ag teacht ar an turas?",
     "How many people are coming on the trip?"
    ],
    [
     "B",
     "Ceathrar, ach dá mhéad daoine atá sa ghrúpa, is ea is saoire an turas.",
     "Four, but the more people there are in the group, the cheaper the tour."
    ],
    [
     "A",
     "Is fíor sin, ach dá mhó an grúpa, is ea is deacra é a eagrú.",
     "That’s true, but the bigger the group, the harder it is to organise."
    ],
    [
     "B",
     "Tá an ceart agat. Cathain a chuirfimid na ticéid in áirithe?",
     "You’re right. When will we book the tickets?"
    ],
    [
     "A",
     "Dá luaithe, is ea is fearr.",
     "The sooner, the better."
    ],
    [
     "B",
     "Agus cá fhad a fhanfaimid ann?",
     "And how long will we stay there?"
    ],
    [
     "A",
     "Seachtain ar a laghad. Dá fhaide an turas, is ea is fearr é!",
     "A week at least. The longer the trip, the better!"
    ]
   ],
   "qs": [
    {
     "q": "How many people are coming so far?",
     "a": [
      "four",
      "4"
     ]
    },
    {
     "q": "What is the drawback of a bigger group?",
     "a": [
      "harder to organise",
      "it is harder to organise",
      "it is hard to organise"
     ]
    },
    {
     "q": "How long does A want to stay?",
     "a": [
      "a week at least",
      "at least a week",
      "a week"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Méadú, laghdú, faoin gcéad: describing figures and trends",
  "goal": "Describe numbers, proportions and change over time precisely.",
  "can": [
   "Say that something rose or fell: tháinig méadú ar, tháinig laghdú ar",
   "Give proportions with faoin gcéad de and formhór",
   "Limit a figure with beagnach, ar a laghad, thart ar, níos lú ná"
  ],
  "words": [
   [
    "méadú",
    "increase",
    "n"
   ],
   [
    "laghdú",
    "decrease",
    "n"
   ],
   [
    "líon",
    "number (of people or things)",
    "n"
   ],
   [
    "faoin gcéad",
    "per cent",
    "phrase"
   ],
   [
    "formhór",
    "majority, most",
    "n"
   ],
   [
    "a bhformhór",
    "most of them",
    "phrase"
   ],
   [
    "beagnach",
    "almost",
    "adv"
   ],
   [
    "ar a laghad",
    "at least",
    "phrase"
   ],
   [
    "thart ar",
    "about, around",
    "phrase"
   ],
   [
    "níos lú ná",
    "less than",
    "phrase"
   ],
   [
    "os cionn",
    "over, above",
    "prep"
   ],
   [
    "meastar",
    "it is estimated",
    "v"
   ],
   [
    "as cuimse",
    "enormous, beyond measure",
    "phrase"
   ],
   [
    "dul i méid",
    "to increase in size",
    "phrase"
   ],
   [
    "dífhostaithe",
    "unemployed",
    "adj"
   ],
   [
    "i gcomparáid le",
    "in comparison with",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: tháinig méadú ar líon na …",
   "summary": "An increase “comes on” a figure: tá méadú as cuimse tagtha ar líon na roghanna (the number of options has grown enormously).",
   "body": [
    "Change is a noun that “comes on” something: **tháinig méadú ar** (there was an increase in), **tháinig laghdú ar** (there was a decrease in). With a period up to now, use **le … anuas** and the perfect: **Le 20 bliain anuas, tá méadú as cuimse tagtha ar líon na roghanna** (in the past 20 years the number of options has grown enormously).",
    "**Líon** (number) is followed by a genitive plural: **líon na gcainteoirí laethúla** (the number of daily speakers).",
    "Give a share with **faoin gcéad de**: **ocht déag faoin gcéad de mhuintir Veiniséala** (eighteen per cent of Venezuelans). **Formhór** (most) takes the genitive: **formhór na ndaoine** (most people).",
    "Limit a figure with **beagnach** (almost), **thart ar** (about), **níos lú ná** (less than) or **ar a laghad** (at least), which follows the number: **Maraíodh 15 duine ar a laghad** (at least 15 people were killed). **Meastar go** marks a figure or forecast as an estimate."
   ],
   "ex": [
    [
     "Le 20 bliain anuas, tá méadú as cuimse tagtha ar líon na roghanna atá oiriúnach do leanaí in Uptown Charlotte.",
     "In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially."
    ],
    [
     "De réir na tuarascála, tá méadú ar líon na gcainteoirí laethúla.",
     "According to the report, the number of daily speakers is increasing."
    ],
    [
     "Tá an ráta áitíochta in óstáin beagnach caoga faoin gcéad.",
     "The occupancy rate in hotels is almost fifty percent."
    ],
    [
     "Tá ocht déag faoin gcéad de mhuintir Veiniséala dífhostaithe, agus oibríonn formhór na ndaoine atá fostaithe sa gheilleagar neamhfhoirmiúil.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "Maraíodh 15 duine ar a laghad, agus meastar go rachaidh an uimhir sin i méid.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Tuairiscíodh níos lú ná míle cás daonna riamh, ach bhásaigh cuid acu sin.",
     "Fewer than a thousand cases have ever been reported in humans, but some of them have been fatal."
    ]
   ],
   "drills": [
    [
     "Say in Irish, with tá méadú ar: According to the report, the number of daily speakers is increasing.",
     [
      "De réir na tuarascála, tá méadú ar líon na gcainteoirí laethúla."
     ]
    ],
    [
     "Say in Irish: The occupancy rate in hotels is almost fifty per cent.",
     [
      "Tá an ráta áitíochta in óstáin beagnach caoga faoin gcéad."
     ]
    ],
    [
     "Say in Irish: There was a decrease in the number of visitors. (na cuairteoirí)",
     [
      "Tháinig laghdú ar líon na gcuairteoirí."
     ]
    ],
    [
     "Say in Irish: most people (formhór)",
     [
      "formhór na ndaoine"
     ]
    ],
    [
     "Say in Irish, with dul i méid: It is estimated that that number will increase.",
     [
      "Meastar go rachaidh an uimhir sin i méid."
     ]
    ]
   ],
   "mistake": [
    "Tháinig méadú ar líon na cuairteoirí.",
    "Tháinig méadú ar líon na gcuairteoirí.",
    "After líon the noun is genitive plural, and na eclipses a genitive plural."
   ]
  },
  "dialogue": {
   "title": "Na torthaí nua",
   "lines": [
    [
     "A",
     "An bhfaca tú na torthaí nua?",
     "Did you see the new results?"
    ],
    [
     "B",
     "Chonaic. Tháinig méadú ar líon na mac léinn arís.",
     "I did. The number of students rose again."
    ],
    [
     "A",
     "Cé mhéad mac léinn atá againn anois?",
     "How many students do we have now?"
    ],
    [
     "B",
     "Thart ar trí chéad, beagnach deich faoin gcéad níos mó ná anuraidh.",
     "About three hundred, almost ten per cent more than last year."
    ],
    [
     "A",
     "Cad as dóibh?",
     "Where are they from?"
    ],
    [
     "B",
     "Is as Éirinn a bhformhór, ach tagann fiche faoin gcéad acu ó thíortha eile.",
     "Most of them are from Ireland, but twenty per cent of them come from other countries."
    ],
    [
     "A",
     "An dóigh leat go leanfaidh an méadú ar aghaidh?",
     "Do you think the increase will continue?"
    ],
    [
     "B",
     "Meastar go rachaidh an líon i méid arís an bhliain seo chugainn.",
     "It is estimated that the number will rise again next year."
    ]
   ],
   "qs": [
    {
     "q": "How many students are there now?",
     "a": [
      "about three hundred",
      "about 300",
      "300",
      "three hundred"
     ]
    },
    {
     "q": "What share come from other countries?",
     "a": [
      "twenty per cent",
      "20%",
      "20 per cent"
     ]
    },
    {
     "q": "What is expected next year?",
     "a": [
      "another increase",
      "the number will rise again",
      "an increase"
     ]
    }
   ]
  },
  "text": {
   "title": "Cuairteoirí na leabharlainne",
   "kind": "Article",
   "paras": [
    [
     "Tá méadú mór tagtha ar líon na gcuairteoirí sa leabharlann le cúig bliana anuas. Anuraidh, thug os cionn dhá mhíle duine cuairt uirthi, i gcomparáid le míle duine cúig bliana ó shin.",
     "There has been a big increase in the number of visitors to the library in the past five years. Last year, over two thousand people visited it, compared with a thousand people five years ago."
    ],
    [
     "Is daoine óga iad formhór na gcuairteoirí nua, agus tagann thart ar daichead faoin gcéad díobh chun ríomhaire a úsáid. Ar an taobh eile, tá laghdú beag tagtha ar líon na leabhar a thógtar amach.",
     "Most of the new visitors are young people, and about forty per cent of them come to use a computer. On the other hand, there has been a small decrease in the number of books taken out."
    ],
    [
     "Meastar go leanfaidh an méadú ar aghaidh an bhliain seo chugainn. Dá bharr sin, beidh dhá sheomra nua ar a laghad ag teastáil, agus tá airgead á lorg ón rialtas cheana féin.",
     "It is estimated that the increase will continue next year. As a result, at least two new rooms will be needed, and money is already being sought from the government."
    ]
   ],
   "qs": [
    {
     "q": "How many people visited the library last year?",
     "a": [
      "over two thousand",
      "more than 2,000",
      "over 2000"
     ]
    },
    {
     "q": "What has decreased slightly?",
     "a": [
      "the number of books taken out",
      "books taken out",
      "book loans"
     ]
    },
    {
     "q": "How many new rooms will be needed?",
     "a": [
      "at least two",
      "two at least"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ina bhfuil, ar a dtugtar, trína: long relative clauses",
  "goal": "Pack a definition or a description into one long sentence with a preposition inside the relative clause.",
  "can": [
   "Place a preposition before the relative particle: ina bhfuil, ar a dtugtar, trína",
   "Use inar before most past verbs",
   "Choose between ina bhfanaim and a bhfanaim ann"
  ],
  "words": [
   [
    "ar a dtugtar",
    "which is called",
    "phrase"
   ],
   [
    "ina bhfuil",
    "in which there is",
    "phrase"
   ],
   [
    "inar",
    "in which (past)",
    "phrase"
   ],
   [
    "trína",
    "through which",
    "phrase"
   ],
   [
    "uaidh",
    "from him, from it",
    "phrase"
   ],
   [
    "leon",
    "lion",
    "n"
   ],
   [
    "ealta",
    "pride (of lions), flock",
    "n"
   ],
   [
    "sóisialta",
    "social",
    "adj"
   ],
   [
    "talmhaíocht",
    "agriculture",
    "n"
   ],
   [
    "saothróir",
    "cultivator, worker",
    "n"
   ],
   [
    "dóthain",
    "enough, sufficiency",
    "n"
   ],
   [
    "eagraíocht",
    "organisation",
    "n"
   ],
   [
    "bunaitheoirí",
    "founders",
    "n"
   ],
   [
    "d'fhoilsigh",
    "published",
    "v"
   ],
   [
    "clú",
    "fame, reputation",
    "n"
   ],
   [
    "go gairid",
    "shortly, briefly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Prepositions in relative clauses: ina, ar a, trína, inar",
   "summary": "The preposition can move to the front of the relative clause: grúpaí móra ar a dtugtar ealtaí (large groups called prides).",
   "body": [
    "Preposition and relative particle stand together before the verb and eclipse it: **ar a dtugtar** (literally “on which is given”, that is “which is called”), **ina bhfuil** (in which there is), **trína dtáirgtear** (through which is produced). Example: **maireann siad i ngrúpaí móra ar a dtugtar ealtaí** (they live in large groups called prides).",
    "Before most past verbs the particle ends in **-r**: i gives **inar**, as in **tuarascáil inar nochtadh fadhbanna** (a report in which problems were revealed). Raibh keeps the other form: ina raibh.",
    "There is a second build: **a** + eclipsis at the front and the preposition with its pronoun at the end. **Sin é an teach a bhfanaim ann** (That is the house that I stay in). **Tá an fear a bhfaighidh tú litir uaidh ar saoire anois** (The man that you’ll get a letter from is on holiday now).",
    "A definition can use the first build to stay compact: **talmhaíocht trína dtáirgtear dóthain bia don saothróir** (agriculture through which enough food is produced for the cultivator)."
   ],
   "ex": [
    [
     "Is iad na leoin na cait is sóisialta, maireann siad i ngrúpaí móra ar a dtugtar ealtaí.",
     "Lions are the most social cats, living in large groups called prides."
    ],
    [
     "Go gairid ina dhiaidh sin, d'fhoilsigh The Atlanta Journal-Constitution tuarascáil inar nochtadh fadhbanna le torthaí trialacha.",
     "Shortly after, The Atlanta Journal-Constitution published a report showing problems with test results."
    ],
    [
     "In 1957 ba í Lucsamburg ceann de na bunaitheoirí den eagraíocht ar a dtugtar an tAontas Eorpach inniu.",
     "In 1957 Luxembourg became a founding member of the organization which is today known as the European Union."
    ],
    [
     "Tá clú ar an Airgintín mar thír ina bhfuil ceann de na foirne póló agus na himreoirí póló is fearr atá ar domhan.",
     "Argentina is well known for having one of the best polo teams and players in the world."
    ],
    [
     "Sin é an teach a bhfanaim ann.",
     "That is the house that I stay in."
    ],
    [
     "Tá an fear a bhfaighidh tú litir uaidh ar saoire anois.",
     "The man that you’ll get a letter from is on holiday now."
    ]
   ],
   "drills": [
    [
     "Say in Irish: That is the house that I stay in.",
     [
      "Sin é an teach a bhfanaim ann.",
      "Sin é an teach ina bhfanaim."
     ]
    ],
    [
     "Say in Irish: large groups which are called prides",
     [
      "grúpaí móra ar a dtugtar ealtaí"
     ]
    ],
    [
     "Say in Irish: a report in which problems were revealed",
     [
      "tuarascáil inar nochtadh fadhbanna"
     ]
    ],
    [
     "Say in Irish: a country in which there is peace",
     [
      "tír ina bhfuil síocháin"
     ]
    ],
    [
     "Say in Irish: The man that you’ll get a letter from is on holiday now.",
     [
      "Tá an fear a bhfaighidh tú litir uaidh ar saoire anois.",
      "Tá an fear óna bhfaighidh tú litir ar saoire anois."
     ]
    ]
   ],
   "mistake": [
    "Sin é an teach a fhanaim.",
    "Sin é an teach a bhfanaim ann.",
    "You stay in a house, so the clause needs i somewhere: ann at the end, or ina at the front."
   ]
  },
  "dialogue": {
   "title": "An teach inar scríobhadh an leabhar",
   "lines": [
    [
     "A",
     "An é seo an teach ina bhfuil tú i do chónaí?",
     "Is this the house in which you live?"
    ],
    [
     "B",
     "Is é. Agus seo é an seomra ina scríobhaim mo chuid leabhar.",
     "It is. And this is the room in which I write my books."
    ],
    [
     "A",
     "Cé hí an bhean a raibh tú ag caint léi?",
     "Who is the woman you were talking to?"
    ],
    [
     "B",
     "Sin í an bhean a bhfuair mé an litir uaithi.",
     "That’s the woman I got the letter from."
    ],
    [
     "A",
     "Cén scéal atá sa leabhar nua?",
     "What story is in the new book?"
    ],
    [
     "B",
     "Scéal faoi bhaile beag inar tharla rud aisteach.",
     "A story about a small town in which a strange thing happened."
    ],
    [
     "A",
     "An bhfuil an baile sin ann?",
     "Does that town exist?"
    ],
    [
     "B",
     "Tá. Sin é an baile inar rugadh mé, ach thug mé ainm eile air.",
     "Yes. It’s the town in which I was born, but I gave it another name."
    ]
   ],
   "qs": [
    {
     "q": "What does B do in the room?",
     "a": [
      "write books",
      "writes books"
     ]
    },
    {
     "q": "Who is the woman?",
     "a": [
      "the one B got the letter from",
      "the person who sent the letter",
      "she gave B the letter"
     ]
    },
    {
     "q": "Which town is the book about?",
     "a": [
      "the town where B was born",
      "B’s birthplace",
      "where B was born"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "D'éirigh linn, bhaineamar amach: fixed expressions for success and effect",
  "goal": "Talk about success, failure, goals and influence with the fixed phrases Irish prefers.",
  "can": [
   "Say that someone succeeded or failed: d'éirigh le, theip ar",
   "Use bain amach, cuir i gcrích and dul i ngleic le with the right noun",
   "Say that something made an impression: chuaigh sé i bhfeidhm orm"
  ],
  "words": [
   [
    "éirigh le",
    "to succeed (the person follows le)",
    "phrase"
   ],
   [
    "theip ar",
    "failed (the person follows ar)",
    "phrase"
   ],
   [
    "bain amach",
    "to reach, to achieve",
    "phrase"
   ],
   [
    "ceann scríbe",
    "destination",
    "n"
   ],
   [
    "a bhuí le",
    "thanks to",
    "phrase"
   ],
   [
    "dul i bhfeidhm ar",
    "to influence, to impress",
    "phrase"
   ],
   [
    "cur i gcrích",
    "to complete, completing",
    "phrase"
   ],
   [
    "dul i ngleic le",
    "to tackle",
    "phrase"
   ],
   [
    "cleachtadh",
    "practice, rehearsal",
    "n"
   ],
   [
    "ó mo chroí istigh",
    "from the bottom of my heart",
    "phrase"
   ],
   [
    "dofheicthe",
    "invisible",
    "adj"
   ],
   [
    "an chruinne",
    "the universe",
    "n"
   ],
   [
    "go síoraí",
    "constantly, forever",
    "adv"
   ],
   [
    "ciste",
    "fund",
    "n"
   ],
   [
    "iarmhairtí",
    "consequences",
    "n"
   ],
   [
    "aerárthach",
    "aircraft",
    "n"
   ]
  ],
  "grammar": {
   "title": "Collocations of success and effect: éirigh le, theip ar, bain amach",
   "summary": "Success and failure are fixed phrases in which the person follows a preposition: D'éirigh liom a bhuí lena chomhairle (I succeeded thanks to his advice).",
   "body": [
    "With **éirigh le** the person who succeeds follows **le** and is not the subject: **D'éirigh liom a bhuí lena chomhairle** is “I succeeded thanks to his advice”. What you managed to do follows as a verbal noun.",
    "Failure takes **ar**: **theip ar aerárthach eile stopadh** (another aircraft failed to stop). So the pair is d'éirigh **le** but theip **ar**.",
    "**Bain amach** means to reach a place or a goal; the object can stand between the two words: **Bhain siad an ceann scríbe amach** (They reached their destination). **Cuir i gcrích** is to complete: **ciste a chur i gcrích** (to finalise a fund).",
    "**Téigh i bhfeidhm ar** is to have an effect on: **Is fórsa dofheicthe é an fuinneamh dorcha, a théann i bhfeidhm ar an gcruinne go síoraí** (Dark energy is an invisible force that constantly acts upon the universe). Of people it means “impress” or “move”, and **go mór** strengthens it: **go mór i bhfeidhm orm**."
   ],
   "ex": [
    [
     "D'éirigh liom a bhuí lena chomhairle.",
     "I succeeded thanks to his advice."
    ],
    [
     "Bhain siad an ceann scríbe amach.",
     "They reached their destination."
    ],
    [
     "Is fórsa dofheicthe é an fuinneamh dorcha, a théann i bhfeidhm ar an gcruinne go síoraí.",
     "Dark energy is a completely invisible force that is constantly acting upon the universe."
    ],
    [
     "An mhí chéanna, theip ar aerárthach eile stopadh ar an rúidbhealach ag Mashhad, bhuail sé faoi bhalla agus maraíodh seachtar déag.",
     "The same month saw another airliner overrun a runway at Mashhad and strike a wall, killing seventeen."
    ],
    [
     "Tá súil ag na N.A. ciste a chur i gcrích chun cabhrú le tíortha atá thíos leis an téamh domhanda déileáil lena iarmhairtí.",
     "The U.N. also hopes to finalize a fund to help countries affected by global warming to cope with the impacts."
    ],
    [
     "\"Chuaigh gach cleachtadh a rinne muid go mór i bhfeidhm orm, ó mo chroí istigh.\"",
     "“I was moved every time we did a rehearsal on this, from the bottom of my heart.”"
    ]
   ],
   "drills": [
    [
     "Say in Irish: I succeeded thanks to his advice.",
     [
      "D'éirigh liom a bhuí lena chomhairle."
     ]
    ],
    [
     "Say in Irish: They reached their destination.",
     [
      "Bhain siad an ceann scríbe amach.",
      "Bhain siad amach an ceann scríbe."
     ]
    ],
    [
     "Say in Irish: Tom (Tomás) succeeded.",
     [
      "D'éirigh le Tomás."
     ]
    ],
    [
     "Say in Irish, with go mór i bhfeidhm: The story made a great impression on me. (an scéal)",
     [
      "Chuaigh an scéal go mór i bhfeidhm orm."
     ]
    ],
    [
     "Say in Irish: Another aircraft failed to stop.",
     [
      "Theip ar aerárthach eile stopadh."
     ]
    ]
   ],
   "mistake": [
    "D'éirigh mé san obair.",
    "D'éirigh liom san obair.",
    "D'éirigh mé means “I got up”. The person who succeeds follows le: d'éirigh liom."
   ]
  },
  "dialogue": {
   "title": "Tar éis na ceolchoirme",
   "lines": [
    [
     "A",
     "Conas a d'éirigh libh aréir?",
     "How did you get on last night?"
    ],
    [
     "B",
     "D'éirigh go hiontach linn. Chuaigh an ceol go mór i bhfeidhm ar gach duine.",
     "We did wonderfully. The music made a great impression on everyone."
    ],
    [
     "A",
     "An raibh fadhb ar bith agaibh?",
     "Did you have any problem?"
    ],
    [
     "B",
     "Theip ar na soilse ar feadh tamaill, ach lean an ceol ar aghaidh.",
     "The lights failed for a while, but the music continued."
    ],
    [
     "A",
     "Agus an ciste don amharclann nua?",
     "And the fund for the new theatre?"
    ],
    [
     "B",
     "Bhaineamar an sprioc amach, a bhuí le muintir na háite.",
     "We reached the target, thanks to the local people."
    ],
    [
     "A",
     "Cathain a chuirfear an obair i gcrích?",
     "When will the work be completed?"
    ],
    [
     "B",
     "Roimh an samhradh, má éiríonn linn dul i ngleic leis na fadhbanna atá fágtha.",
     "Before the summer, if we succeed in tackling the problems that are left."
    ]
   ],
   "qs": [
    {
     "q": "What failed for a while?",
     "a": [
      "the lights",
      "lights"
     ]
    },
    {
     "q": "Thanks to whom did they reach the target?",
     "a": [
      "the local people",
      "local people",
      "people of the area"
     ]
    },
    {
     "q": "What must they still do?",
     "a": [
      "tackle the remaining problems",
      "tackle the problems"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal in one task: is oth liom, tabharfar duit",
  "goal": "Switch between official, impersonal Irish and direct personal Irish as the listener changes.",
  "can": [
   "Use formal, impersonal verbs to the public: tabharfar, iarrtar ort, caithfear",
   "Express formal regret with is oth liom and everyday regret with tá brón orm",
   "Move from formal to informal within one conversation"
  ],
  "words": [
   [
    "is oth liom",
    "I regret (formal)",
    "phrase"
   ],
   [
    "a thuilleadh",
    "any more, any longer",
    "adv"
   ],
   [
    "tabharfar",
    "will be given",
    "v"
   ],
   [
    "foirm",
    "form (document)",
    "n"
   ],
   [
    "a líonadh",
    "to fill",
    "v"
   ],
   [
    "sloinne",
    "surname",
    "n"
   ],
   [
    "ceadanna",
    "permits",
    "n"
   ],
   [
    "ar fáil",
    "available",
    "phrase"
   ],
   [
    "cuir in iúl",
    "let (someone) know",
    "phrase"
   ],
   [
    "an bhféadfá",
    "could you",
    "phrase"
   ],
   [
    "seirbhís",
    "service",
    "n"
   ],
   [
    "moill",
    "delay",
    "n"
   ],
   [
    "caighdeán",
    "standard",
    "n"
   ],
   [
    "ar an gcéad dul síos",
    "in the first place",
    "phrase"
   ],
   [
    "déan deifir",
    "hurry up",
    "phrase"
   ],
   [
    "ábhar",
    "subject, matter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: impersonal and personal verbs",
   "summary": "Irish has no polite pronoun, so formality lies in the verb and the set phrase: formal Tabharfar an tuarascáil duit (you will be given the report) against personal Tabharfaidh mé duit é (I’ll give it to you).",
   "body": [
    "**Tú** is used to one person, whoever it is, and **sibh** to several, so a change of register has to be made elsewhere. The first place is the verb. The official voice names no doer: **Tabharfar an tuarascáil duit nuair a scríobhfar í** (You’ll be given the report when it is written). A friend says **mé**: **Tabharfaidh mé duit an t-alt a scríobh mé faoin ábhar sin** (I’ll give you the article I wrote on that matter).",
    "Rules for the public are impersonal too: **Caithfear ceadanna a chur in áirithe roimh ré** (permits must be reserved in advance). To one person you know, the need is put personally: **Tá ort teacht freisin chun slán a fhágáil** (You also have to come to say goodbye).",
    "Regret has two registers. **Is oth liom nach bhfuil …** (I regret that … not) suits a letter or an office; **Tá brón orm** is the everyday apology: **Tá brón orm, ní féidir liom cabhrú leat** (I’m sorry, I can’t help you).",
    "A bare command such as **Tabhair dom d'ainm agus sloinne anois** (Give me your name and surname now) is abrupt to a stranger. In an office, ask with **an bhféadfá** and **le do thoil**, or write **iarrtar ort** (you are asked to)."
   ],
   "ex": [
    [
     "Tabharfar an tuarascáil duit nuair a scríobhfar í.",
     "You’ll be given the report when it is written. (formal, impersonal)"
    ],
    [
     "Tabharfaidh mé duit an t-alt a scríobh mé faoin ábhar sin.",
     "I’ll give you the article I wrote on that matter. (personal)"
    ],
    [
     "Caithfear ceadanna a chur in áirithe roimh ré. Caithfidh cead a bheith agat chun an oíche a chaitheamh ag Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena. (official information)"
    ],
    [
     "Tá ort teacht freisin chun slán a fhágáil.",
     "You also have to come to say goodbye. (to someone you know)"
    ],
    [
     "Is oth liom nach bhfuil muid i Kansas a thuilleadh.",
     "I regret that we are not in Kansas any more. (formal regret)"
    ],
    [
     "Tá brón orm, ní féidir liom cabhrú leat.",
     "I’m sorry, I can’t help you. (everyday regret)"
    ]
   ],
   "drills": [
    [
     "Official reply to a member of the public: You will be given the report when it is written.",
     [
      "Tabharfar an tuarascáil duit nuair a scríobhfar í."
     ]
    ],
    [
     "To a friend: I’m sorry, I can’t help you.",
     [
      "Tá brón orm, ní féidir liom cabhrú leat."
     ]
    ],
    [
     "Formal letter, with is oth liom: I regret that the report is not ready.",
     [
      "Is oth liom nach bhfuil an tuarascáil réidh."
     ]
    ],
    [
     "Public notice, with caithfear: Permits must be reserved in advance.",
     [
      "Caithfear ceadanna a chur in áirithe roimh ré."
     ]
    ],
    [
     "Politely to a stranger, with an bhféadfá: Could you give me the form, please?",
     [
      "An bhféadfá an fhoirm a thabhairt dom, le do thoil?"
     ]
    ]
   ],
   "mistake": [
    "Is oth liom níl an tuarascáil réidh.",
    "Is oth liom nach bhfuil an tuarascáil réidh.",
    "Is oth liom is followed by a reported clause: go, or nach when it is negative."
   ]
  },
  "dialogue": {
   "title": "San oifig",
   "lines": [
    [
     "A",
     "Dia duit. An bhféadfá an tuarascáil a thabhairt dom, le do thoil?",
     "Hello. Could you give me the report, please?"
    ],
    [
     "B",
     "Is oth liom nach bhfuil an tuarascáil réidh fós.",
     "I regret that the report is not ready yet."
    ],
    [
     "A",
     "Cathain a bheidh sí ar fáil?",
     "When will it be available?"
    ],
    [
     "B",
     "Tabharfar duit í nuair a scríobhfar í. Iarrtar ort an fhoirm seo a líonadh.",
     "You will be given it when it is written. You are asked to fill in this form."
    ],
    [
     "A",
     "Go raibh maith agat as do chabhair.",
     "Thank you for your help."
    ],
    [
     "B",
     "A Phóil, cá bhfuil an tuarascáil sin?",
     "Pól, where is that report?"
    ],
    [
     "C",
     "Tá brón orm! Tabharfaidh mé duit í amárach.",
     "I’m sorry! I’ll give it to you tomorrow."
    ],
    [
     "B",
     "Ceart go leor, ach déan deifir!",
     "All right, but hurry up!"
    ]
   ],
   "qs": [
    {
     "q": "What is the visitor asked to fill in?",
     "a": [
      "a form",
      "the form",
      "form"
     ]
    },
    {
     "q": "Which words show B’s formal regret?",
     "a": [
      "is oth liom"
     ]
    },
    {
     "q": "When will Pól hand over the report?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A trip you booked went badly. Write a formal letter of complaint of 120–150 words to the company: say what you booked, describe two problems, concede one point, say what you want and by when.",
   "sub": "A good answer keeps one formal register from greeting to close, links the problems, concedes before it insists, and asks politely with a conditional.",
   "use": [
    "is oth liom",
    "ar an gcéad dul síos",
    "ar fáil"
   ],
   "model": [
    "A dhuine uasail, tá mé ag scríobh chugat maidir leis an turas a chuir mé in áirithe le do chomhlacht i mí na Bealtaine. Is oth liom a rá nach raibh mé sásta leis an tseirbhís. Ar an gcéad dul síos, d'fhág an bus dhá uair an chloig déanach, agus níor cuireadh an mhoill in iúl do na paisinéirí. Ina theannta sin, ní raibh an seomra san óstán glan, cé gur gealladh dúinn go mbeadh sé ar chaighdeán ard. Labhair mé leis an mbainisteoir, ach ní bhfuair mé aon chabhair uaidh. Tuigim go mbíonn moill ar bhusanna ó am go chéile; mar sin féin, ba cheart go mbeadh eolas ar fáil do chustaiméirí. Dá bharr sin, iarraim ort leath an phraghais a thabhairt ar ais dom. Bheinn buíoch díot dá bhféadfá freagra a chur chugam roimh dheireadh na míosa. Is mise, le meas, Áine Ní Bhriain",
    "Formal greeting and close, regret with is oth liom, two linked problems, a concession with tuigim … mar sin féin, and a polite conditional request."
   ]
  },
  "situations": [
   {
    "prompt": "You work in the office of a nature park. Write one line for the public notice board: permits have to be booked ahead.",
    "criteria": [
     "Uses the impersonal caithfear, with no tú or mé",
     "Puts the object before the verbal noun: ceadanna a chur in áirithe"
    ],
    "model": [
     "Caithfear ceadanna a chur in áirithe roimh ré.",
     "Permits must be reserved in advance."
    ],
    "evidence": [
     "Caithfear ceadanna a chur in áirithe roimh ré. Caithfidh cead a bheith agat chun an oíche a chaitheamh ag Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   },
   {
    "prompt": "A close friend texts you to ask for help with moving house today, but you are away. Answer in one line.",
    "criteria": [
     "Uses the everyday apology tá brón orm, not is oth liom",
     "Says personally what you cannot do with ní féidir liom"
    ],
    "model": [
     "Tá brón orm, ní féidir liom cabhrú leat.",
     "I’m sorry, I can’t help you."
    ],
    "evidence": [
     "Tá brón orm, ní féidir liom cabhrú leat.",
     "I’m sorry, I can’t help you."
    ]
   },
   {
    "prompt": "You work for the county council. A member of the public has written to ask for a report that has not been written yet. Reply in one formal sentence that names no individual.",
    "criteria": [
     "Uses the impersonal future tabharfar",
     "Says when, with nuair a and an impersonal verb",
     "Uses no mé and no bare command"
    ],
    "model": [
     "Tabharfar an tuarascáil duit nuair a scríobhfar í.",
     "You will be given the report when it is written."
    ],
    "evidence": [
     "Tabharfar an tuarascáil duit nuair a scríobhfar í.",
     "You’ll be given the report when it is written."
    ]
   }
  ]
 }
]);
