import { advBlock } from './_adv.js';

// Javanese B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JV_4 = advBlock('jv', 45, [
 {
  "level": "A2",
  "title": "Polite or informal? Nèng endi pasaré? Wonten pundi pekenipun?",
  "goal": "Ask a friend informally, and an elder or stranger politely, where something is, what it means and when they are going.",
  "can": [
   "Ask a friend with kowé, duwé and ora: Kowé duwé kamus ora?",
   "Ask an elder or stranger politely with panjenengan, kagungan and boten: Panjenengan pirsa boten punika menapa?",
   "Switch from informal to polite words when the listener changes"
  ],
  "words": [
   [
    "pasar",
    "market (informal)",
    "n"
   ],
   [
    "peken",
    "market (polite)",
    "n"
   ],
   [
    "nèng endi",
    "where (informal)",
    "phrase"
   ],
   [
    "wonten pundi",
    "where (polite)",
    "phrase"
   ],
   [
    "kowé",
    "you (to friends and younger people)",
    "pron"
   ],
   [
    "panjenengan",
    "you (respectful)",
    "pron"
   ],
   [
    "tindak",
    "to go (of a respected person, never of yourself)",
    "v"
   ],
   [
    "dhateng",
    "to, towards (polite)",
    "prep"
   ],
   [
    "kamus",
    "dictionary",
    "n"
   ],
   [
    "bausastra",
    "dictionary (more formal word)",
    "n"
   ],
   [
    "menapa",
    "what (polite)",
    "pron"
   ],
   [
    "artosipun",
    "its meaning (polite)",
    "n"
   ],
   [
    "ngrika",
    "over there (polite)",
    "adv"
   ],
   [
    "tumbas",
    "to buy (polite)",
    "v"
   ]
  ],
  "grammar": {
   "title": "One question, two listeners: kowé and panjenengan",
   "summary": "The listener decides the words: Nèng endi pasaré? to a friend, Wonten pundi pekenipun? to an elder or stranger; both mean “Where is the market?”",
   "body": [
    "Start with the place question. To a friend you say **Nèng endi pasaré?** To an older person or a stranger you say **Wonten pundi pekenipun?** Three things change together: nèng endi becomes **wonten pundi**, pasar becomes **peken**, and the ending -é becomes **-ipun**. The same ending is in **Menapa artosipun punika?** (What does this mean?), the polite partner of **Iki artiné apa?**",
    "When the question is about the listener, kowé becomes **panjenengan**, and the verb honours that person. **Kowé duwé kamus ora?** becomes **Panjenengan kagungan bausastra napa mboten?**, and **Jam pira kowé lunga menyang pasar?** becomes **Jam pinten panjenengan tindak dhateng peken?** So duwé becomes **kagungan** and lunga becomes **tindak**.",
    "Those two verbs are for the other person only. About yourself you stay modest, even in a polite sentence: **Kula gadhah montor ageng** (I have a big car) and **Kula badhe kesah dhateng peken** (I am going to go to the market).",
    "A yes-or-no question puts the “not” word after the verb or at the end. Informally it is ora: **Kowé ngerti ora iki apa?** Politely it is boten: **Panjenengan pirsa boten punika menapa?** Both mean “Can you tell me what this is?” Boten and mboten are two forms of the same word."
   ],
   "ex": [
    [
     "Nèng endi pasaré?",
     "Where is the market? (to a friend)"
    ],
    [
     "Wonten pundi pekenipun?",
     "Where is the market? (polite)"
    ],
    [
     "Kowé duwé kamus ora?",
     "Do you have a dictionary? (to a friend)"
    ],
    [
     "Panjenengan kagungan bausastra napa mboten?",
     "Do you have a dictionary? (polite)"
    ],
    [
     "Jam pira kowé lunga menyang pasar?",
     "What time do you go to the market? (to a friend)"
    ],
    [
     "Jam pinten panjenengan tindak dhateng peken?",
     "What time do you go to the market? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask an older stranger politely: Where is the market?",
     [
      "Wonten pundi pekenipun?"
     ]
    ],
    [
     "Ask a friend: Do you have a dictionary? (use kamus)",
     [
      "Kowé duwé kamus ora?"
     ]
    ],
    [
     "Ask your elderly neighbour politely: What time do you go to the market?",
     [
      "Jam pinten panjenengan tindak dhateng peken?"
     ]
    ],
    [
     "Ask a friend: What does this mean? (start with Iki)",
     [
      "Iki artiné apa?"
     ]
    ],
    [
     "Ask your teacher politely: What does this mean? (start with Menapa)",
     [
      "Menapa artosipun punika?"
     ]
    ],
    [
     "Say politely about yourself: I am going to go to the market. (use badhe)",
     [
      "Kula badhe kesah dhateng peken."
     ]
    ]
   ],
   "mistake": [
    "Kula badhe tindak dhateng peken.",
    "Kula badhe kesah dhateng peken.",
    "Tindak honours the person who goes, so it is never used for yourself. With kula, use kesah."
   ]
  },
  "dialogue": {
   "title": "Takon marang ibu ing dalan",
   "lines": [
    [
     "A",
     "Nuwun sewu, Bu. Wonten pundi pekenipun?",
     "Excuse me, ma’am. Where is the market?"
    ],
    [
     "B",
     "Wonten ngrika, Mas. Panjenengan badhe tindak dhateng peken?",
     "Over there, young man. Are you going to the market?"
    ],
    [
     "A",
     "Inggih, Bu. Kula badhe tumbas woh-wohan.",
     "Yes, ma’am. I am going to buy fruit."
    ],
    [
     "B",
     "Wonten woh-wohan kaliyan ulam-ulaman wonten ing peken punika.",
     "There’s fruit and meat in this market."
    ],
    [
     "A",
     "Kepripun panjenengan nyebat menika?",
     "What do you call this?"
    ],
    [
     "B",
     "Menika témpé, Mas.",
     "This is tempeh, young man."
    ],
    [
     "A",
     "Menapa reginipun awis, Bu?",
     "Is it expensive, ma’am?"
    ],
    [
     "B",
     "Boten, Mas.",
     "No, it isn’t."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to buy?",
     "a": [
      "fruit",
      "some fruit"
     ]
    },
    {
     "q": "What food does B name for A?",
     "a": [
      "tempeh",
      "tempe"
     ]
    }
   ]
  },
  "text": {
   "title": "Karo Ann lan karo simbah",
   "kind": "Story",
   "paras": [
    [
     "Wingi Tom lunga menyang pasar karo kancané, Ann. Ing dalan, Tom takon marang Ann: “Nèng endi pasaré?” Ann ora ngerti.",
     "Yesterday Tom went to the market with his friend Ann. On the way, Tom asked Ann: “Where’s the market?” Ann didn’t know."
    ],
    [
     "Banjur Tom ketemu karo simbah. Tom matur: “Nuwun sewu, Mbah. Wonten pundi pekenipun?” Simbah mèsem banjur ngendika: “Wonten ngrika, Mas.”",
     "Then Tom met an old lady. Tom said: “Excuse me, Grandma. Where is the market?” The old lady smiled and then said: “Over there, young man.”"
    ],
    [
     "Ing pasar, Tom tuku gedhang lan apel. Ann takon: “Kowé duwé dhuwit ora?” Marang Ann, Tom nganggo basa ngoko. Marang simbah, Tom nganggo basa krama.",
     "At the market, Tom bought bananas and apples. Ann asked: “Do you have money?” To Ann, Tom used ngoko. To the old lady, he used krama."
    ]
   ],
   "qs": [
    {
     "q": "Who knew the way to the market?",
     "a": [
      "the old lady",
      "the old woman",
      "simbah",
      "grandma"
     ]
    },
    {
     "q": "Which speech level did Tom use with the old lady?",
     "a": [
      "krama",
      "polite krama"
     ]
    },
    {
     "q": "What did Tom buy?",
     "a": [
      "bananas and apples",
      "apples and bananas"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You want to go to the market tomorrow. Write two short messages (6–8 sentences together): a polite one to your older neighbour, Bu Sari, and an informal one to your friend Ann. Ask each of them what time she goes to the market and say what you are going to buy.",
   "sub": "Krama to Bu Sari (panjenengan, tindak, peken) and ngoko to Ann (kowé, lunga, pasar), with no mixing inside a message.",
   "use": [
    "peken",
    "tumbas",
    "kowé"
   ],
   "model": [
    "Sugeng enjing, Bu Sari. Mbenjing jam pinten panjenengan tindak dhateng peken? Kula badhe tumbas woh-wohan. Matur nuwun, Bu. / Ann, sesuk jam pira kowé lunga menyang pasar? Aku arep tuku gedhang. Suwun, ya!",
    "The same question is asked twice, and every word that depends on the listener changes; kula takes tumbas, not an honorific verb."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a bank. An older clerk you do not know has given you a paper, and you point at a word on it. Ask what it means.",
    "criteria": [
     "Uses polite menapa and artosipun, not apa and artiné",
     "Uses no informal word in the sentence"
    ],
    "model": [
     "Menapa artosipun punika?",
     "What does this mean?"
    ],
    "evidence": [
     "Panjenengan pirsa boten punika menapa?",
     "Can you tell me what this is?"
    ]
   },
   {
    "prompt": "You are studying at home with a friend of your own age. Ask whether your friend has a dictionary.",
    "criteria": [
     "Uses kowé and duwé with a friend",
     "Does not use panjenengan or kagungan"
    ],
    "model": [
     "Kowé duwé kamus ora?",
     "Do you have a dictionary?"
    ],
    "evidence": [
     "Jam pira kowé lunga menyang pasar?",
     "What time do you go to the market?"
    ]
   },
   {
    "prompt": "You meet your elderly neighbour outside her house. You would like to go along to the market with her. Ask what time she goes.",
    "criteria": [
     "Addresses the neighbour as panjenengan",
     "Uses tindak for her going, and peken for the market",
     "Asks for the time with jam pinten"
    ],
    "model": [
     "Jam pinten panjenengan tindak dhateng peken?",
     "What time do you go to the market?"
    ],
    "evidence": [
     "Panjenengan kagungan bausastra napa mboten?",
     "Do you have a dictionary?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Arep tak éwangi, pa? Problems, help and solutions",
  "goal": "Say that something is wrong, offer to deal with it yourself, and say whether it can be fixed.",
  "can": [
   "Report a problem with ana sing klèru and ora pathi",
   "Offer or promise to do something with tak or dak: Mengko dak tilpun manèh, ya?",
   "Say that something can be fixed with isa and di-: Iki isa didandani"
  ],
  "words": [
   [
    "klèru",
    "wrong, mistaken",
    "adj"
   ],
   [
    "reged",
    "dirty",
    "adj"
   ],
   [
    "ora pathi",
    "not very",
    "phrase"
   ],
   [
    "tamba",
    "medicine",
    "n"
   ],
   [
    "éwangi",
    "help (base form used after tak and dak)",
    "v"
   ],
   [
    "ngéwangi",
    "to help someone",
    "v"
   ],
   [
    "tulung",
    "please (when asking for help)",
    "adv"
   ],
   [
    "sedhéla",
    "for a while, for a moment",
    "adv"
   ],
   [
    "mengko",
    "later",
    "adv"
   ],
   [
    "tilpun",
    "telephone; to phone",
    "v"
   ],
   [
    "didandani",
    "to be repaired",
    "v"
   ],
   [
    "ndang",
    "quickly, hurry up and",
    "adv"
   ],
   [
    "coro",
    "cockroach",
    "n"
   ],
   [
    "kulkas",
    "fridge",
    "n"
   ],
   [
    "cukup",
    "enough",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Offering and solving: tak or dak + verb, isa + di-",
   "summary": "Put tak or dak straight before the verb to offer or promise your own action: Arep tak éwangi, pa? (Should I help you?)",
   "body": [
    "To open a complaint, **ana sing** means “there is something that” or “there is someone who”: **Ana sing klèru nèng kéné** (There’s something wrong here). You can also name the thing and describe it, as in **Temboké reged** (The wall is dirty). To complain mildly, use **ora pathi**, “not very”: **Tamba iki rasané ora pathi enak** (This medicine doesn’t taste very good).",
    "For an offer or a promise, use **tak** or **dak** before the verb. You met dak- in dakwaca (I read it); here it points forward. **Arep tak éwangi, pa?** asks “Should I help you?” and **Mengko dak tilpun manèh, ya?** says “Let me call you back later, OK?” A time word or bakal makes it a promise: **Dhèwèké sesuk tak kandani** (I’ll tell him tomorrow), **Kuwi bakal tak wedharaké manèh** (I’ll explain it again).",
    "After tak or dak the verb has no nasal beginning. Compare **Aku ora ngerti piye isaku ngéwangi kowé** (I’m not sure how I can help you) with **Arep tak éwangi, pa?** The first has ngéwangi, the second has only éwangi.",
    "For the solution, use isa or bisa with a di- verb: **Iki isa didandani** (This can be fixed). The negative is **ora bisa**, as in **Jamur iki ora bisa dipangan** (This mushroom is not edible). To ask a friend for help, begin with **tulung**: **Tulung awasi bayiné sedhéla** (Keep an eye on the baby for a while)."
   ],
   "ex": [
    [
     "Ana sing klèru nèng kéné.",
     "There’s something wrong here."
    ],
    [
     "Arep tak éwangi, pa?",
     "Should I help you?"
    ],
    [
     "Mengko dak tilpun manèh, ya?",
     "Let me call you back later, OK?"
    ],
    [
     "Iki isa didandani.",
     "This can be fixed."
    ],
    [
     "Tulung awasi bayiné sedhéla.",
     "Keep an eye on the baby for a while."
    ],
    [
     "Tamba iki rasané ora pathi enak.",
     "This medicine doesn’t taste very good."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: There’s something wrong here. (use nèng kéné)",
     [
      "Ana sing klèru nèng kéné."
     ]
    ],
    [
     "Offer to a friend: Should I help you? (start with Arep)",
     [
      "Arep tak éwangi, pa?",
      "Arep dak éwangi, pa?"
     ]
    ],
    [
     "Say in Javanese: This can be fixed. (start with Iki)",
     [
      "Iki isa didandani.",
      "Iki bisa didandani."
     ]
    ],
    [
     "End a phone call with a friend: Let me call you back later, OK? (start with Mengko)",
     [
      "Mengko dak tilpun manèh, ya?",
      "Mengko tak tilpun manèh, ya?"
     ]
    ],
    [
     "Say in Javanese: That’s not enough. (start with Kuwi waé)",
     [
      "Kuwi waé ora cukup."
     ]
    ],
    [
     "Promise in Javanese: I’ll tell him tomorrow. (start with Dhèwèké)",
     [
      "Dhèwèké sesuk tak kandani.",
      "Dhèwèké sesuk dak kandani."
     ]
    ]
   ],
   "mistake": [
    "Arep tak ngéwangi, pa?",
    "Arep tak éwangi, pa?",
    "After tak or dak the verb has no nasal beginning: éwangi, not ngéwangi."
   ]
  },
  "dialogue": {
   "title": "Ana sing klèru nèng omah",
   "lines": [
    [
     "A",
     "Kowé isa mréné ora? Ana sing klèru nèng omah.",
     "Can you come over? There’s something wrong at home."
    ],
    [
     "B",
     "Ana apa? Arep tak éwangi, pa?",
     "What’s the matter? Should I help you?"
    ],
    [
     "A",
     "Iya, tulung. Kulkas iki ora adhem manèh.",
     "Yes, please help. This fridge isn’t cold any more."
    ],
    [
     "B",
     "Tak delok dhisik, ya? Kayané iki isa didandani.",
     "Let me look first, OK? I think this can be fixed."
    ],
    [
     "A",
     "Awas! Ana coro nèng sandhingé kulkas! Ndang diapakaké!",
     "Look! There’s a cockroach besides the fridge! Do something quick!"
    ],
    [
     "B",
     "Aja wedi. Coroné wis mati.",
     "Don’t be afraid. The cockroach is already dead."
    ],
    [
     "A",
     "Suwun! Kulkas iki isa didandani dina iki, ora?",
     "Thanks! Can this fridge be fixed today?"
    ],
    [
     "B",
     "Durung ngerti. Mengko dak tilpun manèh, ya?",
     "I don’t know yet. Let me call you back later, OK?"
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the fridge?",
     "a": [
      "it is not cold any more",
      "it isn’t cold",
      "not cold"
     ]
    },
    {
     "q": "What will B do later?",
     "a": [
      "phone again",
      "call back",
      "call A back",
      "phone A"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You have just moved into a new place and some things are wrong. Write a message to a friend who is good at repairs (80–100 words): name two problems, say what can be fixed, say what you will do yourself and ask for help with the rest.",
   "sub": "Informal ngoko throughout; ana sing klèru or a described problem; isa + di- for what can be fixed; at least one promise with tak or dak; a request for help.",
   "use": [
    "klèru",
    "reged",
    "didandani"
   ],
   "model": [
    "Piyé kabaré? Aku wis pindhah, nanging ana sing klèru nèng omah sing anyar. Temboké reged lan kulkas iki ora adhem. Wingi aku tuku iwak, nanging saiki wis mambu. Kayané kulkas iki isa didandani, nanging aku ora ngerti piyé carané. Aku bakal ngresiki tembok dhéwé, banjur tak cèt putih. Kowé isa ngéwangi aku ndandani kulkas sesuk, ora? Aja lali nggawa piranti, ya, amarga aku durung duwé. Aku sing masak, dadi awak dhéwé isa mangan bareng. Mengko bengi kowé tak tilpun, ya? Suwun!",
    "Names the two problems, separates what the writer will do (ngresiki tembok dhéwé, tak cèt putih) from what the friend is asked to do, promises a call with tak, and stays in ngoko."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal instructions: Tulisa kuwi, Punika dipunserat",
  "goal": "Give the same instruction as a direct order to a friend and as a respectful request to an older person, a patient or a guest.",
  "can": [
   "Give informal instructions with command forms: Tulisa kuwi, Balika saiki",
   "Turn an order into a formal request with sumangga or cobi, or with a dipun- verb",
   "Rewrite one announcement for friends and for respected guests"
  ],
  "words": [
   [
    "sumangga",
    "please (formal invitation to act)",
    "adv"
   ],
   [
    "cobi",
    "please try to (polite)",
    "adv"
   ],
   [
    "dipunserat",
    "to be written (polite)",
    "v"
   ],
   [
    "dipunanggé",
    "to be used (polite)",
    "v"
   ],
   [
    "sanes",
    "not, other than (polite)",
    "adv"
   ],
   [
    "katimbang",
    "rather than, than",
    "conj"
   ],
   [
    "werak",
    "vinegar",
    "n"
   ],
   [
    "ambekan",
    "to breathe",
    "v"
   ],
   [
    "irung",
    "nose",
    "n"
   ],
   [
    "grana",
    "nose (of a respected person)",
    "n"
   ],
   [
    "dicopot",
    "to be taken off",
    "v"
   ],
   [
    "didèlèhaké",
    "to be put, to be placed",
    "v"
   ],
   [
    "balé",
    "hall",
    "n"
   ],
   [
    "graha",
    "hall, building (formal)",
    "n"
   ],
   [
    "awrat",
    "to hold, to have room for (polite)",
    "v"
   ],
   [
    "tiyang",
    "person, people (polite)",
    "n"
   ]
  ],
  "grammar": {
   "title": "From order to request: command forms, sumangga and dipun-",
   "summary": "An informal order speaks to the person, Tulisa kuwi (Write that down); a formal request can speak about the thing, Punika dipunserat (the same meaning, literally “this is written”).",
   "body": [
    "To friends and younger people you can use a command form. **Tulisa kuwi** (Write that down) adds -a to tulis, **Balika saiki** (Come back now) is built on bali, and **Iku wènèhna Tom!** (Give it to Tom) is built on wènèh. The listener is told directly what to do.",
    "Formal Javanese can avoid the direct order. The thing comes first and the verb is passive, with **dipun-**, the krama partner of di-: **Punika dipunserat**. Nobody is named as the person who must act. The same prefix is used in an ordinary question: **Punapa ingkang dipunwaos?** (What is being read?)",
    "An opening word makes the request clear. **Sumangga** is the fuller form of mangga: **Sumangga jus limunipun dipunanggé, sanes werakipun** (Use lemon juice instead of vinegar). To a friend the same advice is **Anggona jus limun katimbang werak**. Notice that the contrast changes too: katimbang in the informal version, **sanes** in the formal one.",
    "When you ask the person directly, **cobi** (informal jajal) softens it, and the listener’s body gets a respectful word: **Cobi Panjenengan ambekan saking grana** beside **Jajal ambekan liwat irungmu** (Please breathe through your nose). Irung becomes **grana**. The little word before it differs too: liwat (through) in one, **saking** (from) in the other.",
    "There is a middle way. The request **Mangga sepatu dicopot lan didèlèhaké ana ing rak sepatu** (Please take off your shoes and put them on the shoe rack) opens with mangga and puts the shoes first, but keeps ordinary ngoko words such as ana ing and the prefix di-."
   ],
   "ex": [
    [
     "Tulisa kuwi.",
     "Write that down. (informal)"
    ],
    [
     "Punika dipunserat.",
     "Write that down. (formal)"
    ],
    [
     "Anggona jus limun katimbang werak.",
     "Use lemon juice instead of vinegar. (informal)"
    ],
    [
     "Sumangga jus limunipun dipunanggé, sanes werakipun.",
     "Use lemon juice instead of vinegar. (formal)"
    ],
    [
     "Jajal ambekan liwat irungmu.",
     "Please breathe through your nose. (informal)"
    ],
    [
     "Cobi Panjenengan ambekan saking grana.",
     "Please breathe through your nose. (formal)"
    ]
   ],
   "drills": [
    [
     "Tell a friend: Write that down.",
     [
      "Tulisa kuwi."
     ]
    ],
    [
     "Ask your older teacher formally to write this down. (two words, start with Punika)",
     [
      "Punika dipunserat."
     ]
    ],
    [
     "You are a nurse. Ask an elderly patient: Please breathe through your nose. (start with Cobi)",
     [
      "Cobi Panjenengan ambekan saking grana."
     ]
    ],
    [
     "Ask your little brother: Please breathe through your nose. (start with Jajal)",
     [
      "Jajal ambekan liwat irungmu."
     ]
    ],
    [
     "Say formally: This hall holds 2,000 people. (start with Graha)",
     [
      "Graha punika awrat kanggé tiyang 2.000."
     ]
    ],
    [
     "Say informally: This hall holds 2,000 people. (start with Balé)",
     [
      "Balé iki amot kanggo wong 2.000."
     ]
    ]
   ],
   "mistake": [
    "Cobi Panjenengan ambekan liwat irungmu.",
    "Cobi Panjenengan ambekan saking grana.",
    "Panjenengan and irungmu clash: -mu belongs with kowé. Keep every word that refers to the listener at the same level."
   ]
  },
  "dialogue": {
   "title": "Ing dhokter: ambekan saking grana",
   "lines": [
    [
     "A",
     "Sugeng enjing, Pak. Mangga lenggah. Panjenengan gerah menapa?",
     "Good morning, sir. Please sit down. What is troubling you?"
    ],
    [
     "B",
     "Sampun tigang dinten kula watuk, Pak Dhokter, lan sirah kula sakit.",
     "I have been coughing for three days, doctor, and my head hurts."
    ],
    [
     "A",
     "Cobi Panjenengan ambekan saking grana.",
     "Please breathe through your nose."
    ],
    [
     "B",
     "Saged, Pak Dhokter, nanging rada sakit.",
     "I can, doctor, but it hurts a little."
    ],
    [
     "A",
     "Panjenengan alèrgi pènisilin napa mboten?",
     "Are you allergic to penicillin or not?"
    ],
    [
     "B",
     "Boten, Pak Dhokter. Kula boten alèrgi.",
     "No, doctor. I am not allergic."
    ],
    [
     "A",
     "Saé. Menika obat panjenengan, Pak.",
     "Good. Here is your medicine, sir."
    ],
    [
     "B",
     "Inggih. Matur nuwun sanget, Pak Dhokter.",
     "Yes. Thank you very much, doctor."
    ]
   ],
   "qs": [
    {
     "q": "How long has the patient been coughing?",
     "a": [
      "three days",
      "for three days",
      "3 days"
     ]
    },
    {
     "q": "What does the doctor ask about before giving the medicine?",
     "a": [
      "penicillin",
      "a penicillin allergy",
      "whether he is allergic to penicillin"
     ]
    },
    {
     "q": "Which word for being ill or hurting does the doctor use about the patient, and which does the patient use about himself?",
     "a": [
      "gerah and sakit",
      "gerah, sakit",
      "doctor gerah, patient sakit"
     ]
    }
   ]
  },
  "text": {
   "title": "Siji acara, rong pengumuman",
   "kind": "Article",
   "paras": [
    [
     "Minggu ngarep ana konser gamelan ing sawijining balé gedhé. Dimas kudu nulis rong pengumuman: siji kanggo kanca-kancané, lan siji manèh kanggo para tamu sing diurmati.",
     "Next week there is a gamelan concert in a large hall. Dimas has to write two announcements: one for his friends, and another for the respected guests."
    ],
    [
     "Marang kanca-kancané, Dimas nulis: “Konser iki jam pitu bengi. Balé iki amot kanggo wong 2.000, nanging sing teka mesthi akèh. Tekaa mruput, lan aja lali nggawa tiket!”",
     "To his friends, Dimas wrote: “This concert is at seven in the evening. This hall holds 2,000 people, but a lot of people are sure to come. Come early, and don’t forget to bring a ticket!”"
    ],
    [
     "Kanggo para tamu, Dimas nulis: “Para rawuh ingkang kinurmatan, konser gamelan punika jam pitu dalu. Graha punika awrat kanggé tiyang 2.000. Menawi panjenengan badhe mundhut tiket, sumangga rawuh jam gangsal sonten. Matur nuwun sanget.”",
     "For the guests, Dimas wrote: “Respected guests, this gamelan concert is at seven in the evening. This hall holds 2,000 people. If you would like to buy a ticket, please come at five in the afternoon. Thank you very much.”"
    ]
   ],
   "qs": [
    {
     "q": "Which Javanese command to his friends corresponds to “sumangga rawuh” in the formal announcement?",
     "a": [
      "tekaa",
      "tekaa mruput"
     ]
    },
    {
     "q": "What should guests do at five o’clock?",
     "a": [
      "come if they want to buy a ticket",
      "come to buy a ticket",
      "buy a ticket",
      "buy tickets"
     ]
    },
    {
     "q": "Which piece of information is the same in both announcements, apart from the time?",
     "a": [
      "the hall holds 2,000 people",
      "2,000 people",
      "the size of the hall",
      "the capacity of the hall"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are holding a cooking afternoon at your home on Sunday. Write two invitations (80–120 words together): an informal one to a friend and a formal one to your former teacher, Bu Sari. In both, give the time and one cooking instruction.",
   "sub": "Command forms for the friend; sumangga with rawuh, and a dipun- verb, for the teacher; kula never takes an honorific verb.",
   "use": [
    "sumangga",
    "werak",
    "dipunanggé"
   ],
   "model": [
    "Dina Minggu ayo masak bareng ing omah. Tekaa jam lima sore, aja telat! Awake dhewe arep masak iwak. Aja lali nggawa lombok sethithik, ya. Anggona jus limun katimbang werak, supaya rasane luwih seger. Sawise iku, ayo mangan bareng! / Bu Sari ingkang kinurmatan, dinten Minggu kula badhe masak ulam wonten griya kaliyan kanca-kanca. Menawi wonten wekdal, sumangga rawuh jam gangsal sonten. Panjenengan boten perlu ngasta punapa-punapa. Sumangga jus limunipun dipunanggé, sanes werakipun, supados raosipun langkung seger. Kula saestu remen menawi panjenengan saged rawuh. Matur nuwun sanget, Bu.",
    "The orders tekaa and anggona become sumangga rawuh and sumangga … dipunanggé; the honorific verbs rawuh and ngasta are only for Bu Sari, and the writer’s own actions stay at plain krama."
   ]
  },
  "situations": [
   {
    "prompt": "You are a nurse examining an elderly man you have never met. Excuse yourself and ask him to breathe through his nose.",
    "criteria": [
     "Opens politely and uses cobi, not a command form",
     "Uses Panjenengan and grana, not -mu and irung"
    ],
    "model": [
     "Nuwun sewu, Pak. Cobi Panjenengan ambekan saking grana.",
     "Excuse me, sir. Please breathe through your nose."
    ],
    "evidence": [
     "Cobi Panjenengan ambekan saking grana.",
     "Please breathe through your nose."
    ]
   },
   {
    "prompt": "You are cooking at home with your younger brother, who is reaching for the vinegar. Tell him to use lemon juice instead.",
    "criteria": [
     "Uses the informal command form anggona",
     "Does not use sumangga or a dipun- verb"
    ],
    "model": [
     "Anggona jus limun katimbang werak.",
     "Use lemon juice instead of vinegar."
    ],
    "evidence": [
     "Anggona jus limun katimbang cokak.",
     "Use lemon juice instead of vinegar."
    ]
   },
   {
    "prompt": "At a meeting you read out an important date to the village head, Pak Lurah, who is sitting beside your friend Tom. Ask Pak Lurah to write it down, then turn to Tom and tell him the same.",
    "criteria": [
     "Asks Pak Lurah with a dipun- verb and no command form",
     "Tells Tom with the command form tulisa",
     "Keeps the two registers apart"
    ],
    "model": [
     "Nuwun sewu, Pak. Punika dipunserat. Tom, tulisa kuwi!",
     "Excuse me, sir. Please write this down. Tom, write that down!"
    ],
    "evidence": [
     "Punika dipunserat.",
     "Write that down."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Kanthi tembung liya: summarising and paraphrasing a source",
  "goal": "Summarise and paraphrase a written source accurately, keep its degree of certainty, and separate its claims from your own opinion.",
  "can": [
   "Condense with intine and reformulate with kanthi tembung liya",
   "Report a claim at its original strength with diusulne minangka, nuduhake and bisa",
   "Block a wrong conclusion with dudu ateges and correct a description with dudu … nanging"
  ],
  "words": [
   [
    "kanthi tembung liya",
    "in other words",
    "phrase"
   ],
   [
    "intine",
    "in essence, the main point is",
    "adv"
   ],
   [
    "tuladhane",
    "for example",
    "adv"
   ],
   [
    "dudu ateges",
    "does not mean that",
    "phrase"
   ],
   [
    "diusulne",
    "to be suggested, to be proposed",
    "v"
   ],
   [
    "panliten",
    "research, study",
    "n"
   ],
   [
    "pasinaon",
    "learning, study",
    "n"
   ],
   [
    "piranti",
    "tool, device",
    "n"
   ],
   [
    "pamaca",
    "reader",
    "n"
   ],
   [
    "tulisan",
    "writing, written text",
    "n"
   ],
   [
    "semrawut",
    "messy, disorderly",
    "adj"
   ],
   [
    "ngundhakake",
    "to raise, to improve",
    "v"
   ],
   [
    "nyengkuyung",
    "to support, to encourage",
    "v"
   ],
   [
    "nliti",
    "to examine, to investigate",
    "v"
   ],
   [
    "ngritig",
    "to criticise",
    "v"
   ],
   [
    "njlentrehake",
    "to set out, to explain in detail",
    "v"
   ]
  ],
  "grammar": {
   "title": "Summary and paraphrase: intine, kanthi tembung liya, dudu ateges",
   "summary": "Intine introduces the main point, kanthi tembung liya (in other words) says it again differently, and dudu ateges (does not mean that) stops a conclusion the source does not support.",
   "body": [
    "Condense with **intine**. In **Intine, jaman Renaissance gawe owah-owahan sing penting kanggo cara sinau lan nyebarke ilmu**, a whole passage is reduced to one judgement. Names, dates and examples are left out.",
    "Reformulate with **kanthi tembung liya**. In **Perancah bisa dadi virtual lan nyata, kanthi tembung liya, guru minangka bentuk perancah …**, the abstract pair “virtual and real” is restated through a concrete case. (Perancah is “scaffold”, here a support for learners.) A good paraphrase changes the wording and the angle but keeps the claim.",
    "Keep the strength of the source. **Diusulne minangka** (is suggested as) leaves the claim with its authors, whose names follow in brackets: **… iku diusulne minangka motivasi penting kanggo nganggo internet (James et al., 1995)**. **Wis nuduhake manawa** (has shown that) presents a finding. If the source says **bisa** (can), as in **Blog uga bisa ngewangi …**, a summary without bisa claims too much.",
    "Mark what does not follow. **Dudu ateges** rejects an inference, not the fact behind it: **Nanging, pengurangan tingkat ancaman menyang parah dudu ateges kabeh ancaman wis ilang** accepts that the threat level was lowered but denies that the danger is over. To replace a wrong description with the right one, use **dudu … nanging …**: **Basa ibuné Tom dudu basa Prancis, nanging basa Inggris** (Tom’s native language isn’t French, but English)."
   ],
   "ex": [
    [
     "Intine, jaman Renaissance gawe owah-owahan sing penting kanggo cara sinau lan nyebarke ilmu.",
     "In essence, the Renaissance made a significant change in the approach to learning and the dissemination of knowledge."
    ],
    [
     "Perancah bisa dadi virtual lan nyata, kanthi tembung liya, guru minangka bentuk perancah nanging uga paperclip cilik sing ana ing Microsoft Office.",
     "Scaffolds can be both virtual and real, in other words, a teacher is a form of scaffold but so is the little paperclip man in Microsoft Office."
    ],
    [
     "Tuladhane, “sinau” lan “sosialisasi” iku diusulne minangka motivasi penting kanggo nganggo internet (James et al., 1995).",
     "For example, “learning” and “socialization” are suggested as important motivations for Internet use (James et al., 1995)."
    ],
    [
     "Panliten abad rong puluhan wis nuduhake manawa ana rong kumpulan jinis genetik: didhelikake lan dituduhake.",
     "Twentieth century research has shown that there are two pools of genetic variation: hidden and expressed."
    ],
    [
     "Nanging, pengurangan tingkat ancaman menyang parah dudu ateges kabeh ancaman wis ilang.",
     "However, the reduction of the threat level to severe does not mean the overall threat has gone away."
    ],
    [
     "Basa ibuné Tom dudu basa Prancis, nanging basa Inggris.",
     "Tom’s native language isn’t French, but English."
    ]
   ],
   "drills": [
    [
     "Give the phrase that introduces a paraphrase: in other words",
     [
      "kanthi tembung liya"
     ]
    ],
    [
     "Give the one word that opens a summary: in essence",
     [
      "intine"
     ]
    ],
    [
     "Reject the inference: That does not mean all the threats have gone. (start with Iku; use ancaman and ilang)",
     [
      "Iku dudu ateges kabeh ancaman wis ilang."
     ]
    ],
    [
     "The source says “Blogs can help students.” Report it at the same strength. (use blog, ngewangi, siswa)",
     [
      "Blog bisa ngewangi siswa."
     ]
    ],
    [
     "Leave the claim with its authors: Learning is suggested as an important motivation. (start with Sinau)",
     [
      "Sinau diusulne minangka motivasi penting.",
      "Sinau iku diusulne minangka motivasi penting."
     ]
    ],
    [
     "Correct a misreading: Tom’s native language isn’t French, but English. (start with Basa ibuné Tom)",
     [
      "Basa ibuné Tom dudu basa Prancis, nanging basa Inggris."
     ]
    ]
   ],
   "mistake": [
    "Miturut tulisan iki, blog mesthi ngewangi siswa.",
    "Miturut tulisan iki, blog bisa ngewangi siswa.",
    "The first sentence is correct Javanese but a false summary of the article below: the source says bisa (can), not mesthi (certainly). Keep the source’s degree of certainty."
   ]
  },
  "dialogue": {
   "title": "Intine apa?",
   "lines": [
    [
     "A",
     "Kowe wis maca tulisan babagan blog ing sekolah? Intine apa?",
     "Have you read the piece about blogs at school? What’s the main point?"
    ],
    [
     "B",
     "Intine, blog bisa ngewangi siswa supaya nulis luwih apik.",
     "In essence, a blog can help students to write better."
    ],
    [
     "A",
     "Dadi, yen siswa duwe blog, tulisane mesthi apik?",
     "So if a student has a blog, their writing is sure to be good?"
    ],
    [
     "B",
     "Ora ngono. Ing tulisan iku ana tembung “bisa”, dudu “mesthi”. Kanthi tembung liya, blog iku mung piranti.",
     "Not like that. The word in the piece is “can”, not “certainly”. In other words, a blog is only a tool."
    ],
    [
     "A",
     "Banjur, apa sing marakake tulisane siswa owah?",
     "Then what makes the students’ writing change?"
    ],
    [
     "B",
     "Anane pamaca. Siswa ngerti yen tulisane bakal diwaca wong liya, mula dheweke luwih ati-ati.",
     "Having readers. The students know that other people will read their writing, so they are more careful."
    ],
    [
     "A",
     "Nanging kritig uga bisa marakake siswa wedi nulis, ta?",
     "But criticism can also make students afraid to write, can’t it?"
    ],
    [
     "B",
     "Bisa wae, nanging bab iku ora ana ing tulisan kasebut. Iku panemumu dhewe, mula kudu ditulis ing bagean liyane.",
     "Possibly, but that isn’t in the piece. It’s your own opinion, so it has to be written in another section."
    ]
   ],
   "qs": [
    {
     "q": "Which word of A’s does B reject as too strong?",
     "a": [
      "mesthi",
      "certainly",
      "sure"
     ]
    },
    {
     "q": "According to B, what makes the students’ writing change?",
     "a": [
      "having readers",
      "the presence of readers",
      "readers",
      "an audience"
     ]
    },
    {
     "q": "Why should the remark about fear go in another section?",
     "a": [
      "it is A’s own opinion, not in the source",
      "it is not in the source",
      "it is A’s opinion",
      "it is her own opinion",
      "it is his own opinion"
     ]
    }
   ]
  },
  "text": {
   "title": "Blog ing sekolah",
   "kind": "Article",
   "paras": [
    [
     "Blog uga bisa ngewangi ngundhakake keterampilan nulise siswa. Sanadyan siswa kerep miwiti pengalaman bloge kanthi tata basa lan ejaan sing semrawut, anane pamaca umume ngowahi iku.",
     "Blogs can also help improve student writing. While students often begin their blog experience with sloppy grammar and spelling, the presence of an audience generally changes that."
    ],
    [
     "Ngeblog iku piranti sing ngilhami kolaborasi, lan nyengkuyung murid-murid kanggo ngambakake pasinaon kanthi apik sanjabaning dina sekolah tradisional. Panggunaan blog sing cocog bisa menehi kakuwatan marang murid dadi luwih seneng nliti lan ngritig. Kanthi aktif mangsuli materi Internet, murid bisa njlentrehake wawasane dhewe babagan masalah tartamtu (Oravec, 2002).",
     "Blogging is a tool that inspires collaboration, and encourages students to extend learning well beyond the traditional school day. Appropriate use of blogs can empower students to become more analytical and critical. Through actively responding to Internet materials, students can outline their own perspectives on particular issues (Oravec, 2002)."
    ],
    [
     "Kabeh iku dudu ateges blog bisa ngganti guru. Pamaca bisa ngritig tulisan, nanging durung mesthi bisa nerangake apa sing salah. Intine, blog iku piranti: asile gumantung marang cara nggunakake.",
     "None of this means that a blog can replace the teacher. Readers can criticise a piece of writing, but they cannot necessarily explain what is wrong. In essence, a blog is a tool: the result depends on how it is used."
    ]
   ],
   "qs": [
    {
     "q": "What generally changes the students’ sloppy grammar and spelling?",
     "a": [
      "the presence of an audience",
      "having readers",
      "an audience",
      "readers"
     ]
    },
    {
     "q": "According to the last paragraph, what can readers not necessarily do?",
     "a": [
      "explain what is wrong",
      "explain the mistakes",
      "explain what is wrong in the writing"
     ]
    },
    {
     "q": "Which Javanese word in “Panggunaan blog sing cocog” limits the claim, so that it does not cover every use of blogs?",
     "a": [
      "cocog",
      "sing cocog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Summarise the article “Blog ing sekolah” for a colleague who has not read it, then give your own assessment in a separate closing part (120–150 words). Do not copy whole sentences.",
   "sub": "The main point after intine; at least one paraphrase with kanthi tembung liya; the source’s bisa kept; one inference rejected with dudu ateges; your own view clearly marked as yours.",
   "use": [
    "intine",
    "kanthi tembung liya",
    "pamaca",
    "dudu ateges"
   ],
   "model": [
    "Intine, tulisan iki ngandhakake menawa blog bisa ngewangi siswa supaya nulis luwih apik. Salah siji alesan yaiku anane pamaca. Wiwitane, tulisane siswa kerep isih akeh salahe, nanging umume dadi luwih tliti yen ana wong liya sing maca. Kanthi tembung liya, dudu mung blog sing penting, nanging uga pamaca. Miturut tulisan kasebut, blog uga bisa nyengkuyung siswa sinau bareng ing njaban jam sekolah lan ngandharake panemune dhewe. Nanging, iku dudu ateges blog bisa ngganti guru, amarga pamaca durung mesthi bisa nerangake salahe.\n\nSaiki panemuku dhewe. Miturut aku, tulisan iki migunani, nanging isih ana siji masalah sing ora dirembug: kritig uga bisa marakake siswa wedi nulis. Mula, aku luwih seneng yen blog kasebut wiwitane mung diwaca dening kanca sakelas. Sawise siswa wani, lagi dibukak kanggo wong akeh. Kanthi cara iki, guru tetep penting, lan siswa tetep seneng nulis.",
    "The paraphrase shifts the focus from the blog to its readers without strengthening the claim (bisa, umume and durung mesthi are kept), and Saiki panemuku dhewe and miturut aku mark where the summary stops and the opinion starts."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal talk about other people: dhèwèké, piyambakipun, panjenenganipun",
  "goal": "Talk about a third person at work at the right level, choosing separately for the person you speak to and the person you speak about.",
  "can": [
   "Choose between dhèwèké, piyambakipun and panjenenganipun for “he” or “she”",
   "Honour a person you mention even in informal speech: Ramané Tom pulisi",
   "Pass on the same information to a friend and to a superior, switching register within one task"
  ],
  "words": [
   [
    "piyambakipun",
    "he, she, they (polite)",
    "pron"
   ],
   [
    "panjenenganipun",
    "he, she (polite and respectful)",
    "pron"
   ],
   [
    "saged",
    "can, to be able to (polite)",
    "v"
   ],
   [
    "abasa",
    "to speak a language",
    "v"
   ],
   [
    "tuwin",
    "and (formal)",
    "conj"
   ],
   [
    "ugi",
    "also (polite)",
    "adv"
   ],
   [
    "ramanipun",
    "his or her father (polite, respectful)",
    "n"
   ],
   [
    "asmanipun",
    "his or her name (polite, respectful)",
    "n"
   ],
   [
    "sujana",
    "suspicious",
    "adj"
   ],
   [
    "sédané",
    "the death of (a respected person)",
    "n"
   ],
   [
    "patiné",
    "the death of",
    "n"
   ],
   [
    "pangarsa",
    "superior, leader",
    "n"
   ],
   [
    "pagawe",
    "employee, worker",
    "n"
   ],
   [
    "resmi",
    "official, formal",
    "adj"
   ],
   [
    "rerukunan",
    "harmony",
    "n"
   ],
   [
    "pitunjuke",
    "the instructions of",
    "n"
   ],
   [
    "manut",
    "to obey, to follow",
    "v"
   ]
  ],
  "grammar": {
   "title": "Two choices at once: the listener and the person mentioned",
   "summary": "Bapaké Tom pulisi, Ramané Tom pulisi and Ramanipun Tom punika pulisi all say “Tom’s father is a police officer”; the second adds respect for the father, the third also politeness to the listener.",
   "body": [
    "Compare the three sentences about Tom’s father. **Bapaké Tom pulisi** is plain ngoko. **Ramané Tom pulisi** is still ngoko, as the ending -é shows, but rama honours the father. **Ramanipun Tom punika pulisi** honours the father and is also krama, as **-ipun** and **punika** show. So there are two separate decisions: the listener sets the endings and small words, and the person mentioned sets the respectful nouns and verbs.",
    "The same split can carry delicate news. **Aku sujana marang patiné dhéké** and **Aku sujana marang sédané Panjenengané** both mean “I have a suspicion about his death”, and both use aku, so the listener is spoken to in ngoko. Only the second speaks of the dead person with respect: **séda** instead of pati, and **Panjenengané** instead of dhéké.",
    "In krama, the plain polite “he” or “she” is **piyambakipun**; **panjenenganipun** honours the person. The verb can show respect as well. The corpus has both **Piyambakipun gadhah gendhis** and **Piyambakipun kagungan gendhis** (They have sugar): gadhah is neutral, kagungan honours the owner.",
    "Formal krama also changes the small words of a report: isa becomes **saged**, lan can become **tuwin** and uga becomes **ugi**. A report about a respected guest could begin **Panjenenganipun saged abasa Perancis** (He can speak French), where a friend would hear **Dhèwèké isa basa Perancis**.",
    "However formal the talk, you never honour yourself. In **Kula pembantunipun Tom** (I’m Tom’s nanny) the endings and kula are polite towards the listener, but no word raises the speaker."
   ],
   "ex": [
    [
     "Bapaké Tom pulisi.",
     "Tom’s father is a police officer. (informal, plain)"
    ],
    [
     "Ramané Tom pulisi.",
     "Tom’s father is a police officer. (informal, respectful to the father)"
    ],
    [
     "Ramanipun Tom punika pulisi.",
     "Tom’s father is a police officer. (formal, respectful to the father)"
    ],
    [
     "Aku sujana marang patiné dhéké.",
     "I have a suspicion about his death. (informal, plain)"
    ],
    [
     "Aku sujana marang sédané Panjenengané.",
     "I have a suspicion about his death. (informal, respectful to the dead person)"
    ],
    [
     "Piyambakipun gadhah gendhis.",
     "They have sugar. (polite, neutral)"
    ]
   ],
   "drills": [
    [
     "To a friend, with respect for the father: Tom’s father is a police officer.",
     [
      "Ramané Tom pulisi."
     ]
    ],
    [
     "To your director, with respect for the father: Tom’s father is a police officer. (include punika)",
     [
      "Ramanipun Tom punika pulisi."
     ]
    ],
    [
     "To a friend, with respect for the dead man: I have a suspicion about his death.",
     [
      "Aku sujana marang sédané Panjenengané."
     ]
    ],
    [
     "To your director, about a guest you honour: His name is Muhammad.",
     [
      "Asmanipun Muhammad."
     ]
    ],
    [
     "To a friend, plainly: His name is Muhammad.",
     [
      "Jenengé Muhammad."
     ]
    ],
    [
     "To your director, about a guest you honour: He can speak French. (use abasa)",
     [
      "Panjenenganipun saged abasa Perancis."
     ]
    ]
   ],
   "mistake": [
    "Kula kagungan montor ageng.",
    "Kula gadhah montor ageng.",
    "Kagungan honours the owner, so it cannot go with kula. However formal the situation, use gadhah for yourself."
   ]
  },
  "dialogue": {
   "title": "Matur bab pagawe enggal",
   "lines": [
    [
     "A",
     "Nuwun sewu, Bu. Kula badhe matur bab pagawe enggal.",
     "Excuse me, ma’am. I would like to speak to you about the new employee."
    ],
    [
     "B",
     "Inggih, mangga. Asmanipun sinten?",
     "Yes, please do. What is his name?"
    ],
    [
     "A",
     "Muhammad, Bu. Piyambakipun saged abasa Perancis tuwin Inggris.",
     "Muhammad, ma’am. He can speak French and English."
    ],
    [
     "B",
     "Saé. Pak Dhirektur sampun pirsa?",
     "Good. Does the director know already?"
    ],
    [
     "A",
     "Sampun, Bu. Panjenenganipun ngendika bilih Muhammad saged nyambut damel wiwit dinten Senin.",
     "Yes, ma’am. He said that Muhammad can work from Monday."
    ],
    [
     "B",
     "Lajeng, menapa tantangan ingkang paling ageng?",
     "And what is the biggest challenge?"
    ],
    [
     "A",
     "Muhammad dèrèng saged basa krama, Bu. Kula badhe mbiyantu.",
     "Muhammad can’t speak krama yet, ma’am. I am going to help."
    ],
    [
     "B",
     "Saé sanget. Kula ugi badhe mbiyantu.",
     "Very good. I am going to help too."
    ]
   ],
   "qs": [
    {
     "q": "Whom does A mean by piyambakipun, and whom by panjenenganipun?",
     "a": [
      "Muhammad and the director",
      "piyambakipun is Muhammad, panjenenganipun is the director",
      "Muhammad, the director"
     ]
    },
    {
     "q": "What can the new employee not do yet?",
     "a": [
      "speak krama",
      "speak polite Javanese",
      "krama"
     ]
    },
    {
     "q": "From when can Muhammad work?",
     "a": [
      "Monday",
      "from Monday"
     ]
    }
   ]
  },
  "text": {
   "title": "Ngurmati pangarsa ing papan kerja",
   "kind": "Article",
   "paras": [
    [
     "Kabudayan nyambut gawe ing Jepang luwih hirarkis lan resmi tinimbang kabiyasane wong Eropa. Setelan jas iku busana bisnis sing standar, lan kanca kerja nyebut siji lan liyane kanthi jeneng kulawarga utawa gelar kerjane.",
     "Work culture in Japan is more hierarchical and formal than what Europeans are used to. Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    [
     "Rerukunan ing papan kerja iku penting banget: sing diutamakake yaiku upaya klompok, dudu asil pribadi. Para pagawe asring kudu nyuwun idin marang pangarsa, lan samesthine bakal manut pitunjuke pangarsa tanpa pitakonan.",
     "Workplace harmony is crucial: what comes first is group effort, not individual results. Workers must often ask their superiors for permission, and are expected to obey their superiors’ instructions without question."
    ],
    [
     "Ing basa Jawa, cara ngajeni wong liya uga katon saka tembung sing digunakake. Nalika ngomong karo kanca, pagawe bisa kandha: “Dhèwèké isa basa Perancis.” Nanging nalika matur marang pangarsa babagan tamu sing diurmati, ukarane dadi: “Panjenenganipun saged abasa Perancis.” Isine padha, nanging tembung sing digunakake beda.",
     "In Javanese, the way of respecting others also shows in the words that are used. When talking with a friend, an employee can say: “Dhèwèké isa basa Perancis.” But when speaking to a superior about a respected guest, the sentence becomes: “Panjenenganipun saged abasa Perancis.” The content is the same, but the words used are different."
    ]
   ],
   "qs": [
    {
     "q": "In the Japanese workplace described here, what comes before individual results?",
     "a": [
      "group effort",
      "the effort of the group",
      "teamwork"
     ]
    },
    {
     "q": "What do coworkers in Japan call each other by?",
     "a": [
      "family names or job titles",
      "family names and job titles",
      "family name or job title"
     ]
    },
    {
     "q": "The last paragraph changes two things between its two sentences. Who is the listener in the second, and who is spoken about?",
     "a": [
      "a superior and a respected guest",
      "the listener is a superior, the person spoken about is a respected guest",
      "superior, guest"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your director asks what you know about an important guest who is arriving today. Tell the director that the guest can speak French and English.",
    "criteria": [
     "Refers to the guest as panjenenganipun",
     "Uses saged and abasa, not isa and basa",
     "Uses no informal word"
    ],
    "model": [
     "Panjenenganipun saged abasa Perancis tuwin Inggris.",
     "He can speak French and English."
    ],
    "evidence": [
     "Panjenenganipun saged abasa Perancis.",
     "He can speak French."
    ]
   },
   {
    "prompt": "A close friend asks you over coffee whether you know Tom. You do, and you think highly of Tom’s father. Answer, and say what his father does: he is a police officer.",
    "criteria": [
     "Speaks ngoko to the friend (aku, -é)",
     "Honours the father with rama instead of bapak",
     "Does not switch to krama"
    ],
    "model": [
     "Iya, aku kenal Tom. Ramané Tom pulisi.",
     "Yes, I know Tom. Tom’s father is a police officer."
    ],
    "evidence": [
     "Ramané Tom pulisi.",
     "Tom’s father is a police officer."
    ]
   },
   {
    "prompt": "In the corridor a friend asks what Tom’s father, a man you respect, does for a living. Just then your head of department, an older woman, comes up and asks the same question. Answer your friend first, then her.",
    "criteria": [
     "Answers the friend in ngoko with ramané",
     "Answers the head of department in krama with ramanipun and punika",
     "Honours the father in both answers"
    ],
    "model": [
     "Ramané Tom pulisi. Nuwun sewu, Bu. Ramanipun Tom punika pulisi.",
     "Tom’s father is a police officer. Excuse me, ma’am. Tom’s father is a police officer."
    ],
    "evidence": [
     "Ramanipun Tom punika pulisi.",
     "Tom’s father is a police officer."
    ]
   }
  ]
 }
]);
