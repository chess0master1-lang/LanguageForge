import { advBlock } from './_adv.js';

// Serbian B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SR_4 = advBlock('sr', 41, [
 {
  "level": "A1",
  "title": "Imamo dvoje dece: family and numbers",
  "goal": "Say who is in your family, how many brothers, sisters and children there are, and how old people are.",
  "can": [
   "Say imam brata, imam dve ćerke, imamo dva sina",
   "Use the right form after 2–4 and after 5 and more: tri godine, deset godina",
   "Ask Koliko imaš godina? and Kako se zoveš?"
  ],
  "words": [
   [
    "porodica",
    "family",
    "n"
   ],
   [
    "roditelji",
    "parents",
    "n"
   ],
   [
    "sin",
    "son",
    "n"
   ],
   [
    "ćerka",
    "daughter",
    "n"
   ],
   [
    "žena",
    "woman; wife",
    "n"
   ],
   [
    "dete",
    "child",
    "n"
   ],
   [
    "deca",
    "children",
    "n"
   ],
   [
    "deda",
    "grandfather",
    "n"
   ],
   [
    "selo",
    "village; countryside",
    "n"
   ],
   [
    "mačka",
    "cat",
    "n"
   ],
   [
    "pas",
    "dog",
    "n"
   ],
   [
    "godina",
    "year",
    "n"
   ],
   [
    "osamdeset",
    "eighty",
    "num"
   ]
  ],
  "grammar": {
   "title": "Counting people and years: dva sina, tri godine, deset godina",
   "summary": "After 2, 3 and 4 the noun takes one form, after 5 and more another: Imamo dva sina (We have two sons).",
   "body": [
    "After **dva**, **tri** and **četiri**, the noun stands in the genitive singular. One son is **sin**, but: **Imamo dva sina.** (We have two sons.)",
    "The word for two is **dva** with masculine and neuter nouns and **dve** with feminine nouns: **Imam dve ćerke.** (I have two daughters.) **Imamo dve mačke.** (We have two cats.)",
    "From **pet** (five) up, and after **mnogo** and **nekoliko**, use the genitive plural. Compare **Učim francuski oko tri godine.** (I’ve been studying French for about three years.) with **Otišla je tamo pre deset godina.** (She went there ten years ago.) Numbers such as 22 or 34 follow their last word; 12, 13 and 14 take the genitive plural.",
    "Children are counted with a special form of the number: **Imamo dvoje dece.** (We have two children.) For age, Serbian says how many years you have: **Koliko imaš godina?** (How old are you?)"
   ],
   "ex": [
    [
     "Imam dve ćerke.",
     "I have two daughters."
    ],
    [
     "Imamo dva sina.",
     "We have two sons."
    ],
    [
     "Imamo dvoje dece.",
     "We have two children."
    ],
    [
     "Imamo dve mačke.",
     "We have two cats."
    ],
    [
     "Imam mnogo prijatelja.",
     "I have many friends."
    ],
    [
     "Koliko imaš godina?",
     "How old are you?"
    ]
   ],
   "drills": [
    [
     "Say in Serbian: We have two sons.",
     [
      "Imamo dva sina.",
      "Mi imamo dva sina."
     ]
    ],
    [
     "Say in Serbian: I have two daughters.",
     [
      "Imam dve ćerke.",
      "Ja imam dve ćerke."
     ]
    ],
    [
     "Say in Serbian: We have two children.",
     [
      "Imamo dvoje dece.",
      "Mi imamo dvoje dece."
     ]
    ],
    [
     "Ask a child: How old are you?",
     [
      "Koliko imaš godina?",
      "Koliko godina imaš?"
     ]
    ],
    [
     "Complete with the right form of godina: deset …",
     [
      "godina"
     ]
    ],
    [
     "Complete with the right form of godina: tri …",
     [
      "godine"
     ]
    ]
   ],
   "mistake": [
    "Imam dva ćerke.",
    "Imam dve ćerke.",
    "Ćerka is feminine, so “two” is dve, not dva."
   ]
  },
  "dialogue": {
   "title": "Two classmates talk about family",
   "lines": [
    [
     "A",
     "Da li imaš brata?",
     "Do you have a brother?"
    ],
    [
     "B",
     "Da, imam brata i sestru.",
     "Yes, I have a brother and a sister."
    ],
    [
     "A",
     "Kako se zove tvoj brat?",
     "What is your brother called?"
    ],
    [
     "B",
     "Zove se Marko. On ima deset godina.",
     "His name is Marko. He is ten years old."
    ],
    [
     "A",
     "Gde ti je sestra?",
     "Where is your sister?"
    ],
    [
     "B",
     "Ona je u školi. A ti, imaš li psa?",
     "She is at school. And you, do you have a dog?"
    ],
    [
     "A",
     "Ne, ali imamo dve mačke.",
     "No, but we have two cats."
    ],
    [
     "B",
     "Volim mačke.",
     "I like cats."
    ]
   ],
   "qs": [
    {
     "q": "How old is Marko?",
     "a": [
      "ten",
      "10",
      "He is ten"
     ]
    },
    {
     "q": "Where is the sister?",
     "a": [
      "at school",
      "in school"
     ]
    },
    {
     "q": "What pets does A’s family have?",
     "a": [
      "two cats",
      "cats"
     ]
    }
   ]
  },
  "text": {
   "title": "Moja porodica",
   "kind": "Story",
   "paras": [
    [
     "Ovo je moja porodica. Moj otac je lekar, a majka radi u školi. Imam brata i sestru.",
     "This is my family. My father is a doctor, and my mother works in a school. I have a brother and a sister."
    ],
    [
     "Moj brat živi u malom selu. On ima ženu i dvoje dece. Imaju i tri psa.",
     "My brother lives in a small village. He has a wife and two children. They also have three dogs."
    ],
    [
     "Moj deda živi sa nama. On ima osamdeset godina i voli muziku. Volim svoju porodicu.",
     "My grandfather lives with us. He is eighty years old and loves music. I love my family."
    ]
   ],
   "qs": [
    {
     "q": "What is the father’s job?",
     "a": [
      "doctor",
      "He is a doctor"
     ]
    },
    {
     "q": "How many children does the brother have?",
     "a": [
      "two",
      "2",
      "two children"
     ]
    },
    {
     "q": "Who lives with the writer’s family?",
     "a": [
      "grandfather",
      "the grandfather",
      "his grandfather",
      "her grandfather"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your family: who is in it, what someone’s name is, how old they are, and one thing someone likes.",
   "sub": "A good answer uses imam with the accusative, one number with the right noun form, and zove se.",
   "use": [
    "porodica",
    "mačka"
   ],
   "model": [
    "Ovo je moja porodica. Imam brata i sestru. Moj brat se zove Marko i ima dvadeset godina. Moja majka voli muziku. Imamo i dve mačke. Jedna mačka je bela.",
    "The model uses the accusative (brata, sestru), numbers with the right noun form (dvadeset godina, dve mačke) and keeps every sentence short."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Pozovi me, reci mi: calls and messages",
  "goal": "Arrange calls and messages, using the short pronouns me, te, ga, je and mi, ti, mu, joj in the right place.",
  "can": [
   "Choose me / ga / je (accusative) or mi / mu / joj (dative)",
   "Put the short pronoun in second place: Zvala sam ga",
   "Ask someone to call, write or send a message"
  ],
  "words": [
   [
    "poruka",
    "message",
    "n"
   ],
   [
    "telefon",
    "telephone",
    "n"
   ],
   [
    "broj",
    "number",
    "n"
   ],
   [
    "adresa",
    "address",
    "n"
   ],
   [
    "rođendan",
    "birthday",
    "n"
   ],
   [
    "poklon",
    "present, gift",
    "n"
   ],
   [
    "istina",
    "truth",
    "n"
   ],
   [
    "pozovi me",
    "call me (informal)",
    "phrase"
   ],
   [
    "pošalji",
    "send (informal command)",
    "v"
   ],
   [
    "pomozi",
    "help (informal command)",
    "v"
   ],
   [
    "zvala",
    "called, rang (a woman)",
    "v"
   ],
   [
    "poslala",
    "sent (a woman)",
    "v"
   ],
   [
    "dao",
    "gave (a man)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Short pronouns and their place: me or mi, ga or mu",
   "summary": "Me and ga are objects, mi and mu mean “to me, to him”, and all of them stand in second place: Zvala sam ga (I called him).",
   "body": [
    "Verbs such as **zvati** (call) and **tražiti** (look for) take the accusative: me, te, ga (him), je (her), nas, vas, ih. **Zvala sam ga.** (I called him.) **Tražila sam te.** (I have been looking for you.)",
    "With verbs of giving, saying and helping, the person is in the dative: mi, ti, mu (to him), joj (to her), nam, vam, im. **Reci mi istinu.** (Tell me the truth.) **Pomozi mu.** (Help him.)",
    "These short words never start a sentence. They stand after the first word or phrase: **Našla sam mu knjigu.** (I found him the book.) In the past tense, sam, si, smo, ste and su come before the pronoun: **Dao sam im poklon za godišnjicu.** (I gave them a present for their anniversary.)",
    "The form **je** of the past tense is different: it comes after the pronoun. **Tom mi je obećao to.** (Tom promised me that.)",
    "When two pronouns meet, the dative comes first: **Kupio sam ti ih.** (I bought them for you.)"
   ],
   "ex": [
    [
     "Zvala sam ga.",
     "I called him. (a woman speaking)"
    ],
    [
     "Pošalji mi poruku.",
     "Send me a message."
    ],
    [
     "Našla sam mu knjigu.",
     "I found him the book. (a woman speaking)"
    ],
    [
     "Tom mi je obećao to.",
     "Tom promised me that."
    ],
    [
     "Kupio sam ti ih.",
     "I bought them for you. (a man speaking)"
    ],
    [
     "Da li si zvala Toma ili si mu poslala poruku?",
     "Did you call Tom or send him a message? (to a woman)"
    ]
   ],
   "drills": [
    [
     "Say to a friend: Send me a message.",
     [
      "Pošalji mi poruku."
     ]
    ],
    [
     "Say to a friend: Help him.",
     [
      "Pomozi mu."
     ]
    ],
    [
     "Say in Serbian (a woman speaking, use zvati): I called him.",
     [
      "Zvala sam ga."
     ]
    ],
    [
     "Say to a friend (use reći): Tell me the truth.",
     [
      "Reci mi istinu."
     ]
    ],
    [
     "Say to a friend: Give me the number.",
     [
      "Daj mi broj."
     ]
    ],
    [
     "Put in order, starting with Tom: mi / Tom / obećao / je / to",
     [
      "Tom mi je obećao to.",
      "Tom mi je to obećao."
     ]
    ]
   ],
   "mistake": [
    "Ga sam zvala.",
    "Zvala sam ga.",
    "A short pronoun cannot open the sentence, and sam comes before it."
   ]
  },
  "dialogue": {
   "title": "Da li si zvala Anu?",
   "lines": [
    [
     "A",
     "Da li si zvala Anu?",
     "Did you call Ana?"
    ],
    [
     "B",
     "Da, zvala sam je, ali se nije javila.",
     "Yes, I called her, but she didn’t answer."
    ],
    [
     "A",
     "Pošalji joj poruku.",
     "Send her a message."
    ],
    [
     "B",
     "Nemam njen broj u ovom telefonu.",
     "I don’t have her number in this phone."
    ],
    [
     "A",
     "Daću ti ga. Imam i njenu adresu.",
     "I’ll give it to you. I have her address too."
    ],
    [
     "B",
     "Hvala ti. Šta da joj kažem?",
     "Thank you. What should I say to her?"
    ],
    [
     "A",
     "Reci joj da dođe u pet.",
     "Tell her to come at five."
    ],
    [
     "B",
     "Dobro. Pozovi me kasnije.",
     "Good. Call me later."
    ]
   ],
   "qs": [
    {
     "q": "Did Ana answer the call?",
     "a": [
      "no",
      "No, she did not",
      "no she didn’t"
     ]
    },
    {
     "q": "When should Ana come?",
     "a": [
      "at five",
      "five",
      "at 5"
     ]
    },
    {
     "q": "What will A give B?",
     "a": [
      "Ana’s number",
      "the number",
      "her number"
     ]
    }
   ]
  },
  "text": {
   "title": "Poruka za Toma",
   "kind": "Letter",
   "paras": [
    [
     "Zdravo, Tome! Juče sam te zvala, ali se nisi javio. Poslala sam ti i poruku.",
     "Hello, Tom! I called you yesterday, but you did not answer. I sent you a message too."
    ],
    [
     "U subotu mi je rođendan. Pozvala sam nekoliko prijatelja i želim da i ti dođeš. Doći će i moja sestra, a ti je ne poznaješ.",
     "My birthday is on Saturday. I have invited a few friends and I want you to come too. My sister is coming as well, and you don’t know her."
    ],
    [
     "Imaš moju adresu, zar ne? Ako je nemaš, pozovi me i daću ti je. Vidimo se!",
     "You have my address, don’t you? If you don’t have it, call me and I’ll give it to you. See you!"
    ]
   ],
   "qs": [
    {
     "q": "What is happening on Saturday?",
     "a": [
      "a birthday",
      "the writer’s birthday",
      "her birthday"
     ]
    },
    {
     "q": "Who does Tom not know?",
     "a": [
      "her sister",
      "the sister",
      "the writer’s sister"
     ]
    },
    {
     "q": "What should Tom do if he does not have the address?",
     "a": [
      "call her",
      "call",
      "phone her"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 6–8 sentences to a friend you could not reach by phone: say that you called, tell them your news, and ask them to call you or send you something.",
   "sub": "A good answer uses at least three short pronouns in second place (te, ti, mi, ga, je) and the past tense with sam.",
   "use": [
    "broj",
    "poruka",
    "pozovi me"
   ],
   "model": [
    "Zdravo, Ana! Juče sam te zvala, ali se nisi javila. Da li ti je stigla moja poruka? Imam novi telefon i novi broj. Našla sam i knjigu koju si tražila. Daću ti je u petak. Molim te, pošalji mi svoju adresu. Pozovi me večeras!",
    "The model keeps every short pronoun in second place (sam te zvala, Daću ti je) and stays with ti throughout."
   ]
  }
 },
 {
  "level": "A2",
  "title": "U školu, u školi, iz škole: going, being, coming back",
  "goal": "Say where you are going, where you are and where you are coming from, and tell a friend about a trip.",
  "can": [
   "Use u and na + accusative for where to, and + locative for where",
   "Use iz and s(a) + genitive for where from",
   "Use kod + genitive for someone’s place or the doctor’s"
  ],
  "words": [
   [
    "škola",
    "school",
    "n"
   ],
   [
    "bolnica",
    "hospital",
    "n"
   ],
   [
    "prodavnica",
    "shop",
    "n"
   ],
   [
    "plaža",
    "beach",
    "n"
   ],
   [
    "hotel",
    "hotel",
    "n"
   ],
   [
    "odmor",
    "holiday; rest",
    "n"
   ],
   [
    "reka",
    "river",
    "n"
   ],
   [
    "kofer",
    "suitcase",
    "n"
   ],
   [
    "večera",
    "dinner",
    "n"
   ],
   [
    "kod kuće",
    "at home",
    "phrase"
   ],
   [
    "kod lekara",
    "at / to the doctor’s",
    "phrase"
   ],
   [
    "vratila se",
    "came back (a woman)",
    "v"
   ],
   [
    "odmorna",
    "rested (a woman)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Where to, where, where from: u školu, u školi, iz škole",
   "summary": "The same preposition takes the accusative for movement and the locative for place: Idem u školu ovde (I go to school here).",
   "body": [
    "For **where to?**, u and na take the accusative: **Hoću da idem u hotel.** (I want to go to the hotel.) **Sutra ne mogu da dođem na posao.** (I can’t come to work tomorrow.)",
    "For **where?**, u and na take the locative: **Naučio je to u školi.** (He learnt that at school.) **Na plaži sam.** (I’m at the beach.) **Previše sam zauzet na poslu.** (I’m too busy at work.)",
    "For **where from?**, places with u use iz and places with na use s or sa, both with the genitive: **Danas ću ranije otići s posla.** (I’m going to leave work early today.) One sentence shows going to and coming out: **Tom će se vratiti na posao čim izađe iz bolnice.** (Tom will go back to work as soon as he gets out of the hospital.)",
    "For people, use **kod** + genitive, both for going and for being there: **Tom treba da ide kod lekara.** (Tom needs to see a doctor.) **Kod roditelja sam.** (I’m at my parents’ place.)"
   ],
   "ex": [
    [
     "Hoću da idem u hotel.",
     "I want to go to the hotel."
    ],
    [
     "Na plaži sam.",
     "I’m at the beach."
    ],
    [
     "Naučio je to u školi.",
     "He learnt that at school."
    ],
    [
     "Danas ću ranije otići s posla.",
     "I’m going to leave work early today."
    ],
    [
     "Kod roditelja sam.",
     "I’m at my parents’ place."
    ],
    [
     "Tom će se vratiti na posao čim izađe iz bolnice.",
     "Tom will go back to work as soon as he gets out of the hospital."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (use hoću and ići): I want to go to the hotel.",
     [
      "Hoću da idem u hotel."
     ]
    ],
    [
     "Say in Serbian: I’m at the beach.",
     [
      "Na plaži sam.",
      "Ja sam na plaži."
     ]
    ],
    [
     "Complete with the right form of škola: Naučio je to u …",
     [
      "školi"
     ]
    ],
    [
     "Complete with the right form of škola: Volim da idem u …",
     [
      "školu"
     ]
    ],
    [
     "Complete with the right form of posao: Danas ću ranije otići s …",
     [
      "posla"
     ]
    ],
    [
     "Say in Serbian: Tom needs to go to the doctor’s.",
     [
      "Tom treba da ide kod lekara."
     ]
    ]
   ],
   "mistake": [
    "Idem u školi.",
    "Idem u školu.",
    "Ići means movement, so u takes the accusative: školu. U školi answers the question “where?”."
   ]
  },
  "dialogue": {
   "title": "Gde si bila?",
   "lines": [
    [
     "A",
     "Zdravo! Gde si bila?",
     "Hi! Where have you been?"
    ],
    [
     "B",
     "Bila sam na moru. Vratila sam se juče.",
     "I was at the seaside. I came back yesterday."
    ],
    [
     "A",
     "Da li si bila u hotelu?",
     "Were you in a hotel?"
    ],
    [
     "B",
     "Da, u malom hotelu blizu plaže.",
     "Yes, in a small hotel near the beach."
    ],
    [
     "A",
     "A kuda ideš sada?",
     "And where are you going now?"
    ],
    [
     "B",
     "Idem u prodavnicu, a onda kod roditelja.",
     "I’m going to the shop, and then to my parents’."
    ],
    [
     "A",
     "Ja idem na posao. Vidimo se!",
     "I’m going to work. See you!"
    ],
    [
     "B",
     "Vidimo se!",
     "See you!"
    ]
   ],
   "qs": [
    {
     "q": "Where was B on holiday?",
     "a": [
      "at the seaside",
      "the seaside",
      "by the sea",
      "at the sea"
     ]
    },
    {
     "q": "Where is B going after the shop?",
     "a": [
      "to her parents",
      "her parents’",
      "her parents’ place"
     ]
    },
    {
     "q": "Where is A going?",
     "a": [
      "to work",
      "work"
     ]
    }
   ]
  },
  "text": {
   "title": "Odmor na selu",
   "kind": "Story",
   "paras": [
    [
     "Ana radi u velikom gradu. Svakog leta ide na selo, kod roditelja. Ove godine je došla autobusom.",
     "Ana works in a big city. Every summer she goes to the countryside, to her parents’. This year she came by bus."
    ],
    [
     "Otac ju je čekao na stanici. Uzeo je njen kofer i otišli su kući. Kod kuće ih je čekala večera.",
     "Her father was waiting for her at the station. He took her suitcase and they went home. Dinner was waiting for them at home."
    ],
    [
     "Ana je na selu ostala nedelju dana. Svakog dana je išla na reku. Kada se vratila u grad, bila je odmorna i srećna.",
     "Ana stayed in the countryside for a week. Every day she went to the river. When she came back to the city, she was rested and happy."
    ]
   ],
   "qs": [
    {
     "q": "How did Ana travel this year?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "Who was waiting at the station?",
     "a": [
      "her father",
      "father",
      "the father"
     ]
    },
    {
     "q": "How long did Ana stay?",
     "a": [
      "a week",
      "one week",
      "for a week"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Pitao me je da li imam ključ: passing on questions and requests",
  "goal": "Report what people asked, asked for, advised and promised, keeping the tense of the original words.",
  "can": [
   "Report a yes/no question with da li: Tom me je pitao da li imam ključ",
   "Report requests and advice with da + present: Zamolio me je da mu pomognem",
   "Report a promise with da + future: Obećao si da ćeš mi pomoći"
  ],
  "words": [
   [
    "pitao",
    "asked (a man)",
    "v"
   ],
   [
    "pitala",
    "asked (a woman)",
    "v"
   ],
   [
    "zamolio",
    "asked, requested (a man)",
    "v"
   ],
   [
    "obećao",
    "promised (a man)",
    "v"
   ],
   [
    "obećala",
    "promised (a woman)",
    "v"
   ],
   [
    "objasnio",
    "explained (a man)",
    "v"
   ],
   [
    "odgovorila",
    "answered (a woman)",
    "v"
   ],
   [
    "pobedio",
    "won (a man)",
    "v"
   ],
   [
    "ključ",
    "key",
    "n"
   ],
   [
    "nastavnik",
    "teacher (in school)",
    "n"
   ],
   [
    "značenje",
    "meaning",
    "n"
   ],
   [
    "reč",
    "word",
    "n"
   ],
   [
    "pitam se",
    "I wonder",
    "phrase"
   ],
   [
    "savetujem",
    "I advise",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported questions, requests and promises",
   "summary": "Serbian keeps the tense of the original words: Tom me je pitao da li imam ključ (Tom asked me if I had a key).",
   "body": [
    "A reported yes/no question starts with **da li**. The original question was “Da li imaš ključ?”, and the present tense stays: **Tom me je pitao da li imam ključ.** (Tom asked me if I had a key.) English moves the verb back to “had”; Serbian does not.",
    "A question with a question word keeps that word: **Pitao sam Toma zašto hoće ovo.** (I asked Tom why he wanted this.) **Tom se pitao ko je pobedio.** (Tom wondered who won.)",
    "Requests and advice use **da** + present, with the verb in the person who should act: **Zamolio me je da mu pomognem.** (He asked me to help him.) **Savetujem ti da probaš da uradiš to.** (I recommend that you try to do that.)",
    "Promises use **da** + future: **Obećao si da ćeš mi pomoći.** (You promised you would help me.)",
    "Keep the two verbs apart: **pitati** is to ask a question, **zamoliti** is to ask for something. **Tom hoće da zamoli Meri za pomoć.** (Tom wants to ask Mary for help.)"
   ],
   "ex": [
    [
     "Tom me je pitao da li imam ključ.",
     "Tom asked me if I had a key."
    ],
    [
     "Pitao sam Toma zašto hoće ovo.",
     "I asked Tom why he wanted this. (a man speaking)"
    ],
    [
     "Zamolio me je da mu pomognem.",
     "He asked me to help him."
    ],
    [
     "Obećao si da ćeš mi pomoći.",
     "You promised you would help me. (to a man)"
    ],
    [
     "Tom je obećao da neće kasniti.",
     "Tom promised he wouldn’t be late."
    ],
    [
     "Nastavnik nam je objasnio značenje reči.",
     "The teacher explained the meaning of the word to us."
    ]
   ],
   "drills": [
    [
     "Report it. Tom said to you: „Da li imaš ključ?“ (Tom asked me if I had a key.)",
     [
      "Tom me je pitao da li imam ključ."
     ]
    ],
    [
     "Say in Serbian: He asked me to help him.",
     [
      "Zamolio me je da mu pomognem.",
      "On me je zamolio da mu pomognem."
     ]
    ],
    [
     "Report it. Tom: „Neću kasniti.“ (Tom promised he wouldn’t be late.)",
     [
      "Tom je obećao da neće kasniti."
     ]
    ],
    [
     "Say in Serbian: Tom wondered who won.",
     [
      "Tom se pitao ko je pobedio."
     ]
    ],
    [
     "Say to a male friend: You promised you would help me.",
     [
      "Obećao si da ćeš mi pomoći.",
      "Obećao si da ćeš da mi pomogneš."
     ]
    ]
   ],
   "mistake": [
    "Tom me je pitao ako imam ključ.",
    "Tom me je pitao da li imam ključ.",
    "English “asked if” is not a condition: a reported yes/no question takes da li, never ako."
   ]
  },
  "dialogue": {
   "title": "Šta te je pitao nastavnik?",
   "lines": [
    [
     "A",
     "Šta te je pitao nastavnik?",
     "What did the teacher ask you?"
    ],
    [
     "B",
     "Pitao me je zašto kasnim.",
     "He asked me why I was late."
    ],
    [
     "A",
     "I šta si mu odgovorila?",
     "And what did you answer him?"
    ],
    [
     "B",
     "Rekla sam mu da sam izgubila ključ od stana.",
     "I told him that I had lost the key to my flat."
    ],
    [
     "A",
     "Da li je bio ljut?",
     "Was he angry?"
    ],
    [
     "B",
     "Ne. Samo me je zamolio da sutra dođem ranije.",
     "No. He just asked me to come earlier tomorrow."
    ],
    [
     "A",
     "I šta si mu obećala?",
     "And what did you promise him?"
    ],
    [
     "B",
     "Obećala sam da više neću kasniti.",
     "I promised that I wouldn’t be late any more."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "she lost her key",
      "she lost the key to her flat",
      "lost key",
      "She had lost her key"
     ]
    },
    {
     "q": "What did the teacher ask B to do tomorrow?",
     "a": [
      "come earlier",
      "to come earlier",
      "come early"
     ]
    },
    {
     "q": "What did B promise?",
     "a": [
      "not to be late any more",
      "that she won’t be late",
      "not to be late"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Prvo, zatim, na kraju: telling a story in order",
  "goal": "Tell what happened step by step, using prvo, zatim and na kraju and time clauses with dok, čim, pre nego što and nakon što.",
  "can": [
   "Order events with prvo, onda, zatim and na kraju",
   "Link events with dok, čim, pre nego što and nakon što",
   "Choose the imperfective verb for the background and the perfective verb for each event"
  ],
  "words": [
   [
    "prvo",
    "first",
    "adv"
   ],
   [
    "zatim",
    "then, after that",
    "adv"
   ],
   [
    "na kraju",
    "in the end",
    "phrase"
   ],
   [
    "odjednom",
    "suddenly",
    "adv"
   ],
   [
    "dok",
    "while",
    "conj"
   ],
   [
    "čim",
    "as soon as",
    "conj"
   ],
   [
    "pre nego što",
    "before (+ verb)",
    "conj"
   ],
   [
    "nakon što",
    "after (+ verb)",
    "conj"
   ],
   [
    "policija",
    "police",
    "n"
   ],
   [
    "svetla",
    "lights",
    "n"
   ],
   [
    "žurka",
    "party",
    "n"
   ],
   [
    "vruća",
    "hot (feminine)",
    "adj"
   ],
   [
    "sinoć",
    "last night",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Sequence and time clauses: dok, čim, pre nego što, nakon što",
   "summary": "A time clause shows how two events fit together: Stigao sam nakon što se završila žurka (I arrived after the party was over).",
   "body": [
    "The order of events is marked with **prvo** (first), **onda** or **zatim** (then) and **na kraju** (in the end): **Na kraju sam pozvao policiju.** (I ended up calling the police.) Because the phrase fills first place, **sam** follows it directly.",
    "**Dok** means while. The verb after it is imperfective, because it paints the background: **Ne zovi me dok sam u kancelariji.** (Don’t call me when I’m at the office.) **Naporno sam učio dok sam bio u školi.** (I studied hard when I was in school.)",
    "**Pre nego što** means before and **nakon što** means after; a clause with a verb follows: **Stigla sam nakon što je Tom otišao.** (I arrived after Tom had left.) Serbian needs no special tense here: the ordinary past is enough.",
    "**Čim** means as soon as. For the future, it takes the present tense of a perfective verb: **Tom će se vratiti na posao čim izađe iz bolnice.** (Tom will go back to work as soon as he gets out of the hospital.)",
    "Surprise comes with **odjednom** and a perfective verb: **Pas je odjednom pojurio ka detetu.** (The dog suddenly charged at the child.)"
   ],
   "ex": [
    [
     "Na kraju sam pozvao policiju.",
     "I ended up calling the police. (a man speaking)"
    ],
    [
     "Stigao sam nakon što se završila žurka.",
     "I arrived after the party was over. (a man speaking)"
    ],
    [
     "Ne zovi me dok sam u kancelariji.",
     "Don’t call me when I’m at the office."
    ],
    [
     "Stigla sam nakon što je Tom otišao.",
     "I arrived after Tom had left. (a woman speaking)"
    ],
    [
     "Pas je odjednom pojurio ka detetu.",
     "The dog suddenly charged at the child."
    ],
    [
     "Tom će se vratiti na posao čim izađe iz bolnice.",
     "Tom will go back to work as soon as he gets out of the hospital."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (a man speaking, start with “in the end”): In the end I called the police.",
     [
      "Na kraju sam pozvao policiju."
     ]
    ],
    [
     "Say in Serbian (a woman speaking, use nakon što): I arrived after Tom had left.",
     [
      "Stigla sam nakon što je Tom otišao."
     ]
    ],
    [
     "Say to a friend: Don’t call me while I’m at the office.",
     [
      "Ne zovi me dok sam u kancelariji."
     ]
    ],
    [
     "Say in Serbian (a man speaking, use nakon što): I arrived after the party was over.",
     [
      "Stigao sam nakon što se završila žurka.",
      "Stigao sam nakon što se žurka završila."
     ]
    ],
    [
     "Complete with the word for “while”: Popij kafu … je vruća.",
     [
      "dok"
     ]
    ]
   ],
   "mistake": [
    "Pre što sam otišao, zaključao sam vrata.",
    "Pre nego što sam otišao, zaključao sam vrata.",
    "Before a clause with a verb, pre needs nego što."
   ]
  },
  "dialogue": {
   "title": "Šta se desilo sinoć?",
   "lines": [
    [
     "A",
     "Šta se desilo sinoć?",
     "What happened last night?"
    ],
    [
     "B",
     "Dok smo večerali, odjednom su se ugasila sva svetla.",
     "While we were having dinner, all the lights suddenly went out."
    ],
    [
     "A",
     "I šta ste uradili?",
     "And what did you all do?"
    ],
    [
     "B",
     "Prvo smo čekali. Zatim sam pozvala brata.",
     "First we waited. Then I called my brother."
    ],
    [
     "A",
     "Da li je došao?",
     "Did he come?"
    ],
    [
     "B",
     "Da, došao je čim je završio posao.",
     "Yes, he came as soon as he finished work."
    ],
    [
     "A",
     "I šta je bilo na kraju?",
     "And what happened in the end?"
    ],
    [
     "B",
     "Svetla su se upalila pre nego što je stigao!",
     "The lights came on before he arrived!"
    ]
   ],
   "qs": [
    {
     "q": "What were they doing when the lights went out?",
     "a": [
      "having dinner",
      "eating dinner",
      "dinner"
     ]
    },
    {
     "q": "Who did B call?",
     "a": [
      "her brother",
      "brother"
     ]
    },
    {
     "q": "When did the lights come back on?",
     "a": [
      "before he arrived",
      "before her brother arrived",
      "before the brother came"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about an evening that did not go as planned: what happened first, what happened then, and how it ended.",
   "sub": "A good answer orders the events with prvo, zatim and na kraju and uses at least two of dok, čim, pre nego što and nakon što.",
   "use": [
    "prvo",
    "na kraju",
    "čim"
   ],
   "model": [
    "Prošle subote sam htela da idem na žurku kod Ane. Prvo sam kupila poklon, a zatim sam čekala autobus. Dok sam čekala, počela je da pada kiša. Autobus je kasnio skoro sat vremena. Čim sam ušla u autobus, videla sam da nemam telefon. Nisam znala adresu, pa sam morala da se vratim kući. Našla sam telefon na stolu i odmah pozvala Anu. Rekla mi je da svi čekaju samo mene. Na kraju je njen brat došao po mene kolima. Stigla sam kasno, ali pre nego što se žurka završila. Bilo je to odlično veče!",
    "The model sets the background with dok, marks each step (prvo, a zatim, čim, na kraju) and keeps the short verb forms in second place."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Učenje, pušenje, mladost: turning verbs and adjectives into nouns",
  "goal": "Use nouns in -nje and -ost to talk about activities, qualities and stages of life in a more abstract way.",
  "can": [
   "Form and decline activity nouns in -nje: učenje, sa čitanjem, od šivenja",
   "Recognise feminine nouns in -ost and their ending -i: u mladosti, od prošlosti",
   "Choose between a noun and a da clause"
  ],
  "words": [
   [
    "učenje",
    "studying, learning",
    "n"
   ],
   [
    "čitanje",
    "reading",
    "n"
   ],
   [
    "pisanje",
    "writing",
    "n"
   ],
   [
    "pušenje",
    "smoking",
    "n"
   ],
   [
    "kuvanje",
    "cooking",
    "n"
   ],
   [
    "iskustvo",
    "experience",
    "n"
   ],
   [
    "iskrenost",
    "honesty",
    "n"
   ],
   [
    "mladost",
    "youth",
    "n"
   ],
   [
    "prošlost",
    "the past",
    "n"
   ],
   [
    "budućnost",
    "the future",
    "n"
   ],
   [
    "odgovornost",
    "responsibility",
    "n"
   ],
   [
    "strpljenje",
    "patience",
    "n"
   ],
   [
    "navika",
    "habit",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nouns in -nje and -ost",
   "summary": "An activity can be named with a noun in -nje: Nikada nije kasno za učenje (It is never too late to learn).",
   "body": [
    "From imperfective verbs, Serbian makes neuter nouns in **-nje** that name the activity: kuvati gives **kuvanje**. **Kuvanje je zanimljivo.** (Cooking is interesting.) **Plakanje neće da pomogne.** (Crying won’t help.)",
    "They decline like other neuter nouns, so the preposition decides the ending. Instrumental: **Prestani sa pušenjem.** (Stop smoking.) **Već sam završio sa čitanjem ove knjige.** (I have already finished reading this book.) Genitive: **Meri živi od šivenja.** (Mary makes her living by sewing.)",
    "Many qualities and states end in **-ost** and are feminine, although they end in a consonant: **Iskrenost nije uvek dobrodošla.** (Honesty is not always welcome.) The feminine form dobrodošla shows the gender.",
    "Nouns in -ost end in **-i** in the genitive, dative and locative: **Ne možeš pobeći od prošlosti.** (You can’t run from the past.) **Žalim što nisam učio više u mladosti.** (I regret that I didn’t study more in my youth.) The accusative is the same as the nominative: **Jesi li spreman da preuzmeš odgovornost?** (Are you prepared to take responsibility?)",
    "A noun sounds more general or more formal than a clause. Compare **Počni s pisanjem.** (Start writing.) with **Nastavi da pišeš.** (Keep writing.)"
   ],
   "ex": [
    [
     "Nikada nije kasno za učenje.",
     "It is never too late to learn."
    ],
    [
     "Kuvanje je zanimljivo.",
     "Cooking is interesting."
    ],
    [
     "Već sam završio sa čitanjem ove knjige.",
     "I have already finished reading this book. (a man speaking)"
    ],
    [
     "Iskrenost nije uvek dobrodošla.",
     "Honesty is not always welcome."
    ],
    [
     "Žalim što nisam učio više u mladosti.",
     "I regret that I didn’t study more in my youth. (a man speaking)"
    ],
    [
     "Jesi li spreman da preuzmeš odgovornost?",
     "Are you prepared to take responsibility? (to a man)"
    ]
   ],
   "drills": [
    [
     "Say in Serbian (use učenje): It is never too late to learn.",
     [
      "Nikada nije kasno za učenje.",
      "Nikad nije kasno za učenje."
     ]
    ],
    [
     "Say to a friend (use sa and pušenje): Stop smoking.",
     [
      "Prestani sa pušenjem.",
      "Prestani s pušenjem."
     ]
    ],
    [
     "Complete with the right form of prošlost: Ne možeš pobeći od …",
     [
      "prošlosti"
     ]
    ],
    [
     "Complete with the right form of čitanje: Već sam završio sa … ove knjige.",
     [
      "čitanjem"
     ]
    ],
    [
     "Say in Serbian: Cooking is interesting.",
     [
      "Kuvanje je zanimljivo."
     ]
    ],
    [
     "Complete with the right form of mladost: Žalim što nisam učio više u …",
     [
      "mladosti"
     ]
    ]
   ],
   "mistake": [
    "Prestani sa pušenje.",
    "Prestani sa pušenjem.",
    "Sa takes the instrumental, and nouns in -nje decline: pušenjem."
   ]
  },
  "dialogue": {
   "title": "Nikada nije kasno",
   "lines": [
    [
     "A",
     "Čujem da opet ideš na časove.",
     "I hear you are going to classes again."
    ],
    [
     "B",
     "Da. Žalim što nisam učio više u mladosti.",
     "Yes. I regret that I didn’t study more in my youth."
    ],
    [
     "A",
     "Nikada nije kasno za učenje.",
     "It is never too late to learn."
    ],
    [
     "B",
     "Tako je. Čitanje mi ide dobro, ali pisanje je teško.",
     "That’s right. Reading is going well, but writing is hard."
    ],
    [
     "A",
     "Za to je potrebno strpljenje.",
     "That takes patience."
    ],
    [
     "B",
     "I dobra navika: pišem svako veče.",
     "And a good habit: I write every evening."
    ],
    [
     "A",
     "A šta planiraš za budućnost?",
     "And what are you planning for the future?"
    ],
    [
     "B",
     "Hoću da radim sa decom. Spreman sam da preuzmem odgovornost.",
     "I want to work with children. I’m ready to take responsibility."
    ]
   ],
   "qs": [
    {
     "q": "What does B regret?",
     "a": [
      "not studying more in his youth",
      "that he did not study more when young",
      "not studying more"
     ]
    },
    {
     "q": "Which skill is hard for B?",
     "a": [
      "writing"
     ]
    },
    {
     "q": "Who does B want to work with?",
     "a": [
      "children",
      "with children"
     ]
    }
   ]
  },
  "text": {
   "title": "Čitanje kao navika",
   "kind": "Opinion",
   "paras": [
    [
     "Mnogi ljudi kažu da nemaju vremena za čitanje. Ipak, svako veče provode sate uz telefon. Mislim da problem nije vreme, nego navika.",
     "Many people say that they have no time for reading. Still, every evening they spend hours with their phones. I think the problem is not time but habit."
    ],
    [
     "U mladosti sam i ja čitao samo ono što sam morao za školu. Učenje mi je bilo dosadno. Kasnije sam shvatio da mi nedostaje iskustvo koje dobra knjiga može da pruži.",
     "In my youth I too read only what I had to for school. Studying bored me. Later I realised that I was missing the experience a good book can give."
    ],
    [
     "Zato svima preporučujem jednostavno pravilo: deset strana svakog dana. Za to nije potrebna velika mudrost, samo malo strpljenja. Nikada nije kasno za učenje.",
     "So I recommend a simple rule to everyone: ten pages every day. It does not take great wisdom, only a little patience. It is never too late to learn."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what is the real problem?",
     "a": [
      "habit",
      "habits",
      "the habit",
      "not time but habit"
     ]
    },
    {
     "q": "What did the writer read when he was young?",
     "a": [
      "only what he had to for school",
      "only school books",
      "what school required"
     ]
    },
    {
     "q": "What rule does he recommend?",
     "a": [
      "ten pages a day",
      "ten pages every day",
      "10 pages a day"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Potrebno je, treba, može se: describing how something is done",
  "goal": "Describe a procedure in a neutral way, without saying who does it.",
  "can": [
   "Give steps with se: supa se kuva, lonac se stavi na vatru",
   "State what is necessary with potrebno je, neophodno je and treba + infinitive",
   "Order the steps with prvo, onda, zatim and tek na kraju"
  ],
  "words": [
   [
    "potrebno je",
    "it is necessary",
    "phrase"
   ],
   [
    "neophodno je",
    "it is essential",
    "phrase"
   ],
   [
    "može se",
    "one can",
    "phrase"
   ],
   [
    "sijalica",
    "light bulb",
    "n"
   ],
   [
    "prekidač",
    "switch",
    "n"
   ],
   [
    "kabl",
    "cable, lead",
    "n"
   ],
   [
    "struja",
    "electricity",
    "n"
   ],
   [
    "zameniti",
    "to replace",
    "v"
   ],
   [
    "dodati",
    "to add",
    "v"
   ],
   [
    "uputstvo",
    "instructions, manual",
    "n"
   ],
   [
    "korak",
    "step",
    "n"
   ],
   [
    "pažljiv",
    "careful",
    "adj"
   ],
   [
    "lonac",
    "pot",
    "n"
   ],
   [
    "nekoliko minuta",
    "a few minutes",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Impersonal instructions: treba, potrebno je, se",
   "summary": "Serbian leaves out the person who acts: Sijalicu onda treba zameniti (The light bulb then needs replacing).",
   "body": [
    "Impersonal **treba** never changes. In written instructions it often takes an infinitive, and the thing handled stands in the accusative: **Sijalicu onda treba zameniti.** (The light bulb then needs replacing.)",
    "After **treba da** you can also use se, and then the thing becomes the subject, in the nominative: **Prvo treba da se isključi prekidač za svetlo.** (First, the light switch needs to be turned off.) In speech: **Treba da se opere.** (It needs washing.)",
    "**Potrebno je** and **neophodno je** say what is required: **Potrebno je mnogo novca da to uradi.** (It will take a lot of money for him to do that.) **Neophodno je biti pažljiv pri zameni sijalice.** (It is necessary to be careful in replacing the light bulb.)",
    "**Može se** and **ne može se** say what is or is not possible for anyone: **Ne može se svako spasiti.** (Not everyone can be saved.)",
    "With se, the verb agrees with the thing: sijalica se zameni, but sijalice se zamene. Advice to the public uses the same pattern: **savetuje se da kartu kupite nekoliko dana unapred** (it is advisable to buy a ticket a few days in advance)."
   ],
   "ex": [
    [
     "Prvo treba da se isključi prekidač za svetlo ili da se izvuče kabl.",
     "First, the light switch needs to be turned off or the cable pulled out."
    ],
    [
     "Sijalicu onda treba zameniti. Neophodno je biti pažljiv pri zameni sijalice.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Treba da se opere.",
     "It needs washing."
    ],
    [
     "Tom će da odluči šta treba da se uradi.",
     "Tom will decide what needs to be done."
    ],
    [
     "U nekim oblastima kuvanje vode jedan minut je dovoljno, a u drugim treba nekoliko minuta.",
     "In some areas boiling water for a minute is enough, in others several minutes are needed."
    ],
    [
     "Kako su međumesni autobusi često puni, savetuje se da kartu kupite nekoliko dana unapred.",
     "As the intercity buses are often full, it is advisable to buy a ticket a few days in advance."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (use treba da se): It needs washing.",
     [
      "Treba da se opere.",
      "To treba da se opere."
     ]
    ],
    [
     "Complete with the right form of sijalica: … onda treba zameniti.",
     [
      "Sijalicu"
     ]
    ],
    [
     "Say in Serbian (use neophodno je and biti): It is essential to be careful.",
     [
      "Neophodno je biti pažljiv."
     ]
    ],
    [
     "Say in Serbian (use će da): Tom will decide what needs to be done.",
     [
      "Tom će da odluči šta treba da se uradi."
     ]
    ],
    [
     "Complete with the impersonal form of “one can”: Ne … se svako spasiti.",
     [
      "može"
     ]
    ]
   ],
   "mistake": [
    "Sijalica treba zameniti.",
    "Sijalicu treba zameniti.",
    "With treba + infinitive, the thing is the object, so it takes the accusative."
   ]
  },
  "dialogue": {
   "title": "Nova sijalica",
   "lines": [
    [
     "A",
     "Svetlo u kuhinji ne radi. Šta treba da se uradi?",
     "The light in the kitchen isn’t working. What needs to be done?"
    ],
    [
     "B",
     "Treba zameniti sijalicu. Prvo isključi prekidač.",
     "The bulb needs replacing. First turn off the switch."
    ],
    [
     "A",
     "Da li je to dovoljno?",
     "Is that enough?"
    ],
    [
     "B",
     "Ne uvek. Najbolje je da se isključi i struja.",
     "Not always. It’s best to turn off the electricity too."
    ],
    [
     "A",
     "Dobro. Šta je sledeći korak?",
     "Good. What’s the next step?"
    ],
    [
     "B",
     "Potrebno je sačekati nekoliko minuta, jer je sijalica vruća.",
     "You need to wait a few minutes, because the bulb is hot."
    ],
    [
     "A",
     "A onda?",
     "And then?"
    ],
    [
     "B",
     "Onda se stavi nova. Budi pažljiv!",
     "Then the new one goes in. Be careful!"
    ]
   ],
   "qs": [
    {
     "q": "Which room has no light?",
     "a": [
      "the kitchen",
      "kitchen"
     ]
    },
    {
     "q": "Why must A wait?",
     "a": [
      "the bulb is hot",
      "because the bulb is hot",
      "it is hot"
     ]
    },
    {
     "q": "What is it best to turn off besides the switch?",
     "a": [
      "the electricity",
      "electricity",
      "the power"
     ]
    }
   ]
  },
  "text": {
   "title": "Kako se menja sijalica",
   "kind": "Article",
   "paras": [
    [
     "Prvo treba da se isključi prekidač za svetlo ili da se izvuče kabl. Najbolje je da se isključi i struja u toj sobi. Rad u mraku nije siguran, pa je dobro imati još jedno svetlo.",
     "First, the light switch needs to be turned off or the cable pulled out. It is best to turn off the electricity in that room too. Working in the dark is not safe, so it is good to have another light."
    ],
    [
     "Zatim je potrebno sačekati nekoliko minuta, jer stara sijalica može biti veoma vruća. Sijalicu onda treba zameniti. Neophodno je biti pažljiv, zato što se staklo lako slomi.",
     "Then it is necessary to wait a few minutes, because the old bulb can be very hot. The bulb then needs replacing. It is essential to be careful, because the glass breaks easily."
    ],
    [
     "Tek na kraju se ponovo uključi struja. Ako svetlo i dalje ne radi, problem verovatno nije u sijalici. Tada je potrebno pozvati majstora.",
     "Only at the end is the electricity turned on again. If the light still doesn’t work, the problem is probably not the bulb. Then it is necessary to call a repairman."
    ]
   ],
   "qs": [
    {
     "q": "Why should you wait a few minutes?",
     "a": [
      "the old bulb can be very hot",
      "the bulb may be hot",
      "because the bulb is hot"
     ]
    },
    {
     "q": "What breaks easily?",
     "a": [
      "the glass",
      "glass"
     ]
    },
    {
     "q": "Who should you call if the light still doesn’t work?",
     "a": [
      "a repairman",
      "an electrician",
      "a handyman"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words explaining how to make a simple dish or how to do a small job at home. Do not address the reader directly: describe the procedure impersonally.",
   "sub": "A good answer lists what is needed with potrebno je, gives the steps with se or treba + infinitive, and marks their order.",
   "use": [
    "potrebno je",
    "dodati",
    "lonac"
   ],
   "model": [
    "Supa od povrća je jednostavno jelo koje se brzo pravi. Potrebno je nekoliko krompira, jedan luk, malo ulja, so i voda. Prvo se povrće dobro opere i iseče na male komade. Zatim se luk kratko prži u ulju. U lonac se onda stavi ostalo povrće i sipa se topla voda. Supa se kuva oko trideset minuta na tihoj vatri. So treba dodati tek na kraju, jer je tada lakše proceniti koliko je potrebno. Pre nego što se supa posluži, lonac treba skloniti s vatre i sačekati nekoliko minuta. Neophodno je biti pažljiv, jer je lonac i tada veoma vruć. Ako nešto ostane, supa se može čuvati u frižideru do sutradan. Uz nju se obično jede svež hleb.",
    "The model never names the person who cooks: it uses potrebno je, se-forms and treba + infinitive, and orders the steps with prvo, zatim, onda and tek na kraju."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Zbog toga, tako da, usled: cause and effect",
  "goal": "Link causes and results across sentences and choose a spoken or a written way to do it.",
  "can": [
   "Name a cause with zbog, usled and zahvaljujući",
   "Introduce a result with pa, tako da, zato and toliko … da",
   "Name causes and results with uzrok, posledica and dovesti do"
  ],
  "words": [
   [
    "zbog",
    "because of",
    "prep"
   ],
   [
    "usled",
    "due to, as a result of",
    "prep"
   ],
   [
    "zahvaljujući",
    "thanks to",
    "prep"
   ],
   [
    "tako da",
    "so that, and so",
    "conj"
   ],
   [
    "toliko … da",
    "so … that",
    "conj"
   ],
   [
    "pa",
    "so, and so",
    "conj"
   ],
   [
    "uzrok",
    "cause",
    "n"
   ],
   [
    "posledica",
    "consequence",
    "n"
   ],
   [
    "nedostatak",
    "lack; drawback",
    "n"
   ],
   [
    "dovesti do",
    "to lead to, to result in",
    "phrase"
   ],
   [
    "gužva",
    "crowd; heavy traffic",
    "n"
   ],
   [
    "saobraćaj",
    "traffic",
    "n"
   ],
   [
    "razlog",
    "reason",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and result: zbog, usled, zahvaljujući, pa, tako da",
   "summary": "Zbog + genitive names the cause: Zbog lošeg vremena, avion je kasnio (Due to bad weather, the plane was late).",
   "body": [
    "**Zbog** takes the genitive and works everywhere: **Zbog lošeg vremena, avion je kasnio.** (Due to bad weather, the plane was late.) **Usled**, also with the genitive, belongs to written and official style: **Riba često umire usled velike koncentracije otrova u vodi.** (Fish often die because of the high concentration of toxin in the water.)",
    "For a good result use **zahvaljujući** + dative: **Njeno postojanje je poznato samo zahvaljujući njenom efektu na širenje univerzuma.** (Its existence is known only thanks to its effect on the expansion of the universe.)",
    "To give the result after the cause, speech uses **pa**: **Bio sam umoran pa sam otišao pravo u krevet.** (I was tired, so I went straight to bed.) **Tako da** suits both speech and writing: **Nije bilo velikih šuma u zemlji Hanan, tako da je drvo bilo izuzetno skupo.** (There were no large forests in the land of Canaan, so wood was extremely expensive.)",
    "**Toliko … da** measures the cause by its result: **Bol je bio toliko jak da nisam mogao da spavam.** (The pain was so strong that I couldn’t sleep.)",
    "A new sentence can start with **zato** or **zbog toga**: **Zato moraš opet da polažeš test.** (That’s why you have to take the test again.) In writing, the verb **dovesti do** + genitive does the same work: **to je dovelo do** (this led to). To ask about a cause: **Šta bi moglo da bude uzrok tome što se kuća zapalila?** (What could have caused the house to catch fire?)"
   ],
   "ex": [
    [
     "Zbog lošeg vremena, avion je kasnio.",
     "Due to bad weather, the plane was late."
    ],
    [
     "Bio sam umoran pa sam otišao pravo u krevet.",
     "I was tired, so I went straight to bed. (a man speaking)"
    ],
    [
     "Firma je propala zbog nedostatka kapitala.",
     "The firm went under due to lack of capital."
    ],
    [
     "Bol je bio toliko jak da nisam mogao da spavam.",
     "The pain was so strong that I couldn’t sleep. (a man speaking)"
    ],
    [
     "Nije bilo velikih šuma u zemlji Hanan, tako da je drvo bilo izuzetno skupo.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Riba često umire usled velike koncentracije otrova u vodi.",
     "Fish often die because of the high concentration of toxin in the water."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (start with zbog): Due to bad weather, the plane was late.",
     [
      "Zbog lošeg vremena, avion je kasnio.",
      "Zbog lošeg vremena je avion kasnio."
     ]
    ],
    [
     "Say in Serbian (a man speaking, use pa): I was tired, so I went straight to bed.",
     [
      "Bio sam umoran pa sam otišao pravo u krevet."
     ]
    ],
    [
     "Complete with the right form of nedostatak: Firma je propala zbog … kapitala.",
     [
      "nedostatka"
     ]
    ],
    [
     "Complete with the word for “so (much)”: Bol je bio … jak da nisam mogao da spavam.",
     [
      "toliko"
     ]
    ],
    [
     "Say to a friend (start with zato, use opet and polagati): That’s why you have to take the test again.",
     [
      "Zato moraš opet da polažeš test."
     ]
    ]
   ],
   "mistake": [
    "Zbog loše vreme, avion je kasnio.",
    "Zbog lošeg vremena, avion je kasnio.",
    "Zbog takes the genitive: lošeg vremena."
   ]
  },
  "dialogue": {
   "title": "Zašto kasniš?",
   "lines": [
    [
     "A",
     "Opet kasniš. Koji je razlog danas?",
     "You’re late again. What’s the reason today?"
    ],
    [
     "B",
     "Gužva. Autobus je bio toliko pun da nisam mogao da uđem.",
     "The crowds. The bus was so full that I couldn’t get in."
    ],
    [
     "A",
     "A zašto nisi krenuo ranije?",
     "And why didn’t you set off earlier?"
    ],
    [
     "B",
     "Padala je kiša pa sam čekao da prestane.",
     "It was raining, so I waited for it to stop."
    ],
    [
     "A",
     "Zbog toga smo počeli sastanak bez tebe.",
     "Because of that we started the meeting without you."
    ],
    [
     "B",
     "Žao mi je. Da li je bilo nekih posledica?",
     "I’m sorry. Were there any consequences?"
    ],
    [
     "A",
     "Nije. Zahvaljujući Ani, sve smo završili na vreme.",
     "No. Thanks to Ana, we finished everything on time."
    ],
    [
     "B",
     "Onda Ani dugujem kafu.",
     "Then I owe Ana a coffee."
    ]
   ],
   "qs": [
    {
     "q": "Why couldn’t B get on the bus?",
     "a": [
      "it was too full",
      "the bus was full",
      "It was so full"
     ]
    },
    {
     "q": "Why didn’t he leave earlier?",
     "a": [
      "it was raining",
      "because of the rain",
      "he waited for the rain to stop"
     ]
    },
    {
     "q": "Thanks to whom was everything finished on time?",
     "a": [
      "Ana",
      "thanks to Ana"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Znajući, koristeći, rekavši: telling two actions at once",
  "goal": "Compress a second action into a verbal adverb in -ći or -vši, and use fixed phrases such as uopšteno govoreći.",
  "can": [
   "Form the present verbal adverb from the they-form: znaju, znajući",
   "Recognise the past verbal adverb in -vši: rekavši, započevši",
   "Keep one subject for both actions"
  ],
  "words": [
   [
    "znajući",
    "knowing",
    "adv"
   ],
   [
    "koristeći",
    "using",
    "adv"
   ],
   [
    "govoreći",
    "speaking, saying",
    "adv"
   ],
   [
    "sedeći",
    "(while) sitting",
    "adv"
   ],
   [
    "slušajući",
    "listening",
    "adv"
   ],
   [
    "buljeći",
    "staring",
    "adv"
   ],
   [
    "sudeći po",
    "judging by",
    "phrase"
   ],
   [
    "uopšteno govoreći",
    "generally speaking",
    "phrase"
   ],
   [
    "rekavši",
    "having said; saying",
    "adv"
   ],
   [
    "započevši",
    "having begun; beginning",
    "adv"
   ],
   [
    "ostati bez teksta",
    "to be lost for words",
    "phrase"
   ],
   [
    "istovremeno",
    "at the same time",
    "adv"
   ],
   [
    "mornarica",
    "navy",
    "n"
   ],
   [
    "podmornice",
    "submarines",
    "n"
   ],
   [
    "tišina",
    "silence",
    "n"
   ]
  ],
  "grammar": {
   "title": "Verbal adverbs in -ći and -vši",
   "summary": "The form in -ći shows a second action at the same time: Robert je sedeo za stolom, buljeći u svoj mobilni telefon (Robert sat at the table, staring at his phone).",
   "body": [
    "The present verbal adverb is made from the they-form of an **imperfective** verb plus **-ći**: znaju gives **znajući**, koriste gives **koristeći**. **Ostala je bez teksta, ne znajući šta da kaže sledeće.** (She was lost for words, not knowing what to say next.)",
    "It never changes for person, gender or number. **Robert je sedeo za stolom, buljeći u svoj mobilni telefon.** (Robert sat at the table, staring at his phone.) **Istovremeno je nemačka mornarica, koristeći uglavnom podmornice, pokušavala da zaustavi ovaj saobraćaj.** (At the same time, the German navy, using mainly submarines, was trying to stop this traffic.)",
    "The past verbal adverb in **-vši** comes from a **perfective** verb: reći, rekao gives **rekavši**, započeti gives **započevši**. It belongs mostly to writing and news: the conservative government refused, **rekavši da bi to naštetilo ekonomiji** (saying that it would harm the economy).",
    "Both actions must have the same subject. “Sitting at the table, the phone rang” is a mistake in Serbian too: say **Dok sam sedeo za stolom, zazvonio je telefon.**",
    "Some adverbs have become fixed phrases that stand outside this rule: **Sudeći po nebu, ja bih rekao da će uskoro padati kiša.** (Judging from the sky, I’d say it’s going to rain soon.) **Uopšteno govoreći** (generally speaking) opens many formal sentences."
   ],
   "ex": [
    [
     "Robert je sedeo za stolom, buljeći u svoj mobilni telefon.",
     "Robert sat at the table, staring at his phone."
    ],
    [
     "Ostala je bez teksta, ne znajući šta da kaže sledeće.",
     "She was lost for words, not knowing what to say next."
    ],
    [
     "Sudeći po nebu, ja bih rekao da će uskoro padati kiša.",
     "Judging from the sky, I’d say it’s going to rain soon. (a man speaking)"
    ],
    [
     "Istovremeno je nemačka mornarica, koristeći uglavnom podmornice, pokušavala da zaustavi ovaj saobraćaj.",
     "At the same time, the German navy, using mainly submarines, was trying to stop this traffic."
    ],
    [
     "Uopšteno govoreći, boravak u bilo kojoj stranoj zemlji na duži vremenski period zahteva da unapred nabavite vizu.",
     "Generally speaking, a longer stay in any foreign country requires you to obtain a visa in advance."
    ]
   ],
   "drills": [
    [
     "Complete with the verbal adverb of znati: Ostala je bez teksta, ne … šta da kaže sledeće.",
     [
      "znajući"
     ]
    ],
    [
     "Complete with the verbal adverb of koristiti: Mornarica je, … podmornice, pokušavala da zaustavi saobraćaj.",
     [
      "koristeći"
     ]
    ],
    [
     "Complete with the fixed phrase “judging by”: … nebu, ja bih rekao da će uskoro padati kiša.",
     [
      "Sudeći po",
      "Sudeći prema"
     ]
    ],
    [
     "Say in Serbian (use buljeći and mobilni telefon): Robert sat at the table, staring at his mobile phone.",
     [
      "Robert je sedeo za stolom, buljeći u svoj mobilni telefon.",
      "Robert je sedeo za stolom buljeći u svoj mobilni telefon."
     ]
    ],
    [
     "Give the past verbal adverb of reći (“having said”).",
     [
      "rekavši"
     ]
    ]
   ],
   "mistake": [
    "Sedeći za stolom, zazvonio je telefon.",
    "Dok sam sedeo za stolom, zazvonio je telefon.",
    "The telephone was not sitting at the table: with two subjects, use a clause with dok."
   ]
  },
  "dialogue": {
   "title": "Večera bez reči",
   "lines": [
    [
     "A",
     "Kako je bilo na večeri kod Roberta?",
     "How was dinner at Robert’s?"
    ],
    [
     "B",
     "Čudno. Sedeo je za stolom, buljeći u telefon.",
     "Strange. He sat at the table, staring at his phone."
    ],
    [
     "A",
     "Celo veče?",
     "The whole evening?"
    ],
    [
     "B",
     "Skoro. Ostala sam bez teksta, ne znajući šta da kažem.",
     "Almost. I was lost for words, not knowing what to say."
    ],
    [
     "A",
     "Sudeći po svemu, imao je neki problem.",
     "Judging by everything, he had some problem."
    ],
    [
     "B",
     "Možda. Uopšteno govoreći, on je dobar domaćin.",
     "Maybe. Generally speaking, he is a good host."
    ],
    [
     "A",
     "I kako se završilo?",
     "And how did it end?"
    ],
    [
     "B",
     "Jeli smo u tišini, slušajući muziku.",
     "We ate in silence, listening to music."
    ]
   ],
   "qs": [
    {
     "q": "What was Robert doing at the table?",
     "a": [
      "staring at his phone",
      "looking at his phone"
     ]
    },
    {
     "q": "What is Robert usually like as a host?",
     "a": [
      "good",
      "a good host",
      "generally good"
     ]
    },
    {
     "q": "How did they eat?",
     "a": [
      "in silence",
      "in silence, listening to music",
      "listening to music"
     ]
    }
   ]
  },
  "text": {
   "title": "Jutro u autobusu",
   "kind": "Story",
   "paras": [
    [
     "Svakog jutra putujem na posao istim autobusom. Neki ljudi spavaju sedeći, a drugi čitaju vesti, buljeći u telefone. Uopšteno govoreći, niko ne razgovara.",
     "Every morning I travel to work on the same bus. Some people sleep sitting up, and others read the news, staring at their phones. Generally speaking, nobody talks."
    ],
    [
     "Jednog jutra je ušao stariji čovek, noseći ogroman buket cveća. Stao je pored vrata, ne znajući gde da sedne. Jedna devojka je ustala, rekavši da ionako uskoro izlazi.",
     "One morning an older man got on, carrying a huge bouquet of flowers. He stopped by the door, not knowing where to sit. A girl stood up, saying that she was getting off soon anyway."
    ],
    [
     "Sudeći po cveću, pomislio sam da ide na venčanje. On se nasmejao i objasnio da danas slavi pedeset godina braka. Autobus je odjednom bio pun glasova, kao da se svi oduvek poznajemo.",
     "Judging by the flowers, I thought he was going to a wedding. He laughed and explained that he was celebrating fifty years of marriage today. Suddenly the bus was full of voices, as if we had all known each other for ever."
    ]
   ],
   "qs": [
    {
     "q": "What was the older man carrying?",
     "a": [
      "flowers",
      "a bouquet",
      "a huge bouquet of flowers",
      "a bouquet of flowers"
     ]
    },
    {
     "q": "What reason did the girl give for standing up?",
     "a": [
      "she was getting off soon",
      "she was getting off soon anyway"
     ]
    },
    {
     "q": "What was the man celebrating?",
     "a": [
      "fifty years of marriage",
      "50 years of marriage",
      "his wedding anniversary"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Porastao je za osam procenata: describing data and trends",
  "goal": "Describe figures, shares and changes precisely and interpret them with care.",
  "can": [
   "Give shares with procenat, odsto and čini",
   "Describe change with porasti, opadati and za + accusative",
   "Round figures with oko, otprilike, svega, čitavih and nešto manje od"
  ],
  "words": [
   [
    "procenat",
    "per cent; percentage",
    "n"
   ],
   [
    "odsto",
    "per cent",
    "adv"
   ],
   [
    "anketa",
    "survey, poll",
    "n"
   ],
   [
    "ispitanika",
    "of those surveyed",
    "n"
   ],
   [
    "trećina",
    "a third",
    "n"
   ],
   [
    "četvrtina",
    "a quarter",
    "n"
   ],
   [
    "stanovnika",
    "of inhabitants",
    "n"
   ],
   [
    "količina",
    "quantity, amount",
    "n"
   ],
   [
    "porasti",
    "to grow, to rise",
    "v"
   ],
   [
    "opada",
    "falls, is decreasing",
    "v"
   ],
   [
    "čini",
    "makes up",
    "v"
   ],
   [
    "svega",
    "only, just (with figures)",
    "adv"
   ],
   [
    "čitavih",
    "a full, as much as (with figures)",
    "adj"
   ],
   [
    "nešto manje od",
    "just under",
    "phrase"
   ],
   [
    "rezultat",
    "result",
    "n"
   ],
   [
    "podaci",
    "data",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures, shares and changes",
   "summary": "The size of a change stands after za: porastao je za 8 procenata (it grew by 8 per cent).",
   "body": [
    "After a number, **procenat** follows the usual counting rule: **dva procenta**, but **pet procenata**. **Odsto** means the same and never changes: **29 odsto ispitanika veruje** (29 per cent of those surveyed believe). What is counted stands in the genitive: **dvadeset procenata vode**.",
    "A change takes **za** + accusative for its size and od for its starting point: the number **porastao je za 8 procenata od 2008. godine** (has grown by 8 per cent since 2008). A process in progress needs the imperfective verb: **Temperatura počinje da opada.** (The temperature begins to drop.)",
    "A share of a whole uses the verb **čini** + accusative: **Evropska Turska čini 3% zemlje.** (European Turkey makes up 3% of the country.)",
    "Small words show your attitude to the figure. **Svega** says it is little: **Svega dva procenta tornada su najrazornija.** (Only two per cent of tornadoes are the most destructive.) **Čitavih** says it is a lot: **Čitavih dvadeset procenata vode koja teče iz svetskih reka u okeane potiče iz Amazona.** (A full 20 per cent of the water flowing from the world’s rivers into the oceans comes from the Amazon.)",
    "Rounding is done with **oko**, **otprilike**, **preko** and **nešto manje od** + genitive: the town **ima nešto manje od 40.000 stanovnika** (has just under 40,000 inhabitants). Serbian writes a point for thousands and a comma for decimals."
   ],
   "ex": [
    [
     "Temperatura počinje da opada.",
     "The temperature begins to drop."
    ],
    [
     "Tom čuva preko 80% od onoga što zaradi.",
     "Tom saves over 80% of what he earns."
    ],
    [
     "Čitavih dvadeset procenata vode koja teče iz svetskih reka u okeane potiče iz Amazona.",
     "A full 20 per cent of the water flowing from the world’s rivers into the oceans comes from the Amazon."
    ],
    [
     "Apija je glavni grad Samoe. Grad se nalazi na ostrvu Upolu i ima nešto manje od 40.000 stanovnika.",
     "Apia is the capital of Samoa. The town is on the island of Upolu and has just under 40,000 inhabitants."
    ],
    [
     "Do 1976. godine, trideset procenata Maču Pikčua je obnovljeno, a obnova traje do danas.",
     "By 1976, thirty per cent of Machu Picchu had been restored, and restoration continues to this day."
    ],
    [
     "Ne postoje posebne „kišne“ i „sušne“ sezone: količina padavina je otprilike ista tokom cele godine.",
     "There are no particular “rainy” and “dry” seasons: the amount of rain is roughly the same throughout the year."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (use opadati): The temperature begins to drop.",
     [
      "Temperatura počinje da opada."
     ]
    ],
    [
     "Complete with the right form of procenat: pet …",
     [
      "procenata"
     ]
    ],
    [
     "Complete with the right form of procenat: dva …",
     [
      "procenta"
     ]
    ],
    [
     "Complete with the missing preposition: Broj je porastao … 8 procenata.",
     [
      "za"
     ]
    ],
    [
     "Complete with the phrase for “just under”: Grad ima … 40.000 stanovnika.",
     [
      "nešto manje od"
     ]
    ]
   ],
   "mistake": [
    "Broj je porastao sa osam procenata.",
    "Broj je porastao za osam procenata.",
    "The size of a change takes za. Sa … na gives the start and end points: sa osam na deset procenata."
   ]
  },
  "dialogue": {
   "title": "Rezultati ankete",
   "lines": [
    [
     "A",
     "Da li su stigli rezultati ankete?",
     "Have the survey results arrived?"
    ],
    [
     "B",
     "Jesu. Skoro polovina ispitanika ide na posao kolima.",
     "They have. Almost half of those surveyed go to work by car."
    ],
    [
     "A",
     "A koliko njih koristi autobus?",
     "And how many of them use the bus?"
    ],
    [
     "B",
     "Oko trećina. Svega pet odsto ide biciklom.",
     "About a third. Only five per cent go by bicycle."
    ],
    [
     "A",
     "To je malo. Da li je taj broj porastao?",
     "That’s low. Has that figure grown?"
    ],
    [
     "B",
     "Jeste, za dva procenta od prošle godine.",
     "Yes, by two per cent since last year."
    ],
    [
     "A",
     "Koliko je ljudi odgovorilo na pitanja?",
     "How many people answered the questions?"
    ],
    [
     "B",
     "Nešto manje od hiljadu, pa podatke treba čitati pažljivo.",
     "Just under a thousand, so the data should be read with care."
    ]
   ],
   "qs": [
    {
     "q": "How do almost half of the people get to work?",
     "a": [
      "by car",
      "car"
     ]
    },
    {
     "q": "What share goes by bicycle?",
     "a": [
      "five per cent",
      "5%",
      "only five per cent",
      "five percent"
     ]
    },
    {
     "q": "How many people answered?",
     "a": [
      "just under a thousand",
      "almost a thousand",
      "just under 1000"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words reporting the results of a small survey among students (you may make up the survey): the main shares, one change since last year, and a careful conclusion.",
   "sub": "A good answer uses procenat or odsto with the right noun forms, porasti or opadati with za, at least two rounding expressions and one hedge such as verovatno or čini se.",
   "use": [
    "anketa",
    "odsto",
    "trećina"
   ],
   "model": [
    "Prošlog meseca je u našoj školi sprovedena anketa o učenju stranih jezika. Na pitanja je odgovorilo nešto manje od dvesta učenika. Prema rezultatima, oko 60 odsto ispitanika uči engleski, dok otprilike četvrtina uči nemački. Francuski uči svega osam odsto učenika. Zanimljivo je da trećina ispitanika uči dva strana jezika istovremeno. Od prošle godine broj onih koji uče nemački porastao je za pet procenata, a interesovanje za francuski i dalje opada. Čini se da mladi ljudi biraju jezik koji će im kasnije trebati na poslu, ali to anketa ne može da potvrdi, jer učenike nismo pitali za razloge. Osim toga, čitavih deset odsto ispitanika nije odgovorilo na sva pitanja. Zbog toga ove podatke treba čitati pažljivo. Verovatno bi bilo korisno da se anketa ponovi sledeće godine, sa više pitanja i u nekoliko škola.",
    "The model gives shares (oko 60 odsto, trećina), a change with za, an attitude to the figures (svega, čitavih) and a hedged conclusion with čini se and verovatno. The survey is invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Budući da, ukoliko, bez obzira na: building long sentences",
  "goal": "Build clear long sentences of reason, condition, purpose and concession in formal Serbian.",
  "can": [
   "Open with a reason: budući da, s obzirom na to",
   "Set conditions with ukoliko and u zavisnosti od",
   "Concede with premda, mada and bez obzira na, and give a purpose with kako bi"
  ],
  "words": [
   [
    "budući da",
    "since, given that",
    "conj"
   ],
   [
    "s obzirom na to",
    "in view of the fact",
    "phrase"
   ],
   [
    "ukoliko",
    "if, in case (formal)",
    "conj"
   ],
   [
    "u zavisnosti od",
    "depending on",
    "phrase"
   ],
   [
    "zavisi od",
    "depends on",
    "phrase"
   ],
   [
    "bez obzira na",
    "regardless of",
    "phrase"
   ],
   [
    "premda",
    "although (formal)",
    "conj"
   ],
   [
    "mada",
    "though",
    "conj"
   ],
   [
    "kako bi",
    "in order to, so that",
    "conj"
   ],
   [
    "nepotrebno je reći",
    "needless to say",
    "phrase"
   ],
   [
    "uslov",
    "condition",
    "n"
   ],
   [
    "predlog",
    "proposal",
    "n"
   ],
   [
    "troškovi",
    "costs",
    "n"
   ],
   [
    "biblioteka",
    "library",
    "n"
   ],
   [
    "stabilno",
    "stable (neuter)",
    "adj"
   ],
   [
    "otkriće",
    "discovery",
    "n"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: reason, condition, purpose, concession",
   "summary": "A long sentence starts from a clear link word: Budući da su u istoj vremenskoj zoni kao Havaji … (Since they are in the same time zone as Hawaii …).",
   "body": [
    "Reason first: **budući da** opens the sentence and a comma closes the clause. **Budući da su u istoj vremenskoj zoni kao Havaji, ova ostrva se ponekad smatraju „novozelandskim Havajima“.** (Since they are in the same time zone as Hawaii, these islands are sometimes considered the “New Zealand Hawaii”.) **S obzirom na to** continues with da or with a question word: **S obzirom na to koliko su udaljeni mnogi pueblosi …** (Given how remote many of the pueblos are …).",
    "Condition: **ukoliko** is the formal partner of ako: **Nepotrebno je reći da ukoliko govorite neki romanski jezik, biće vam lakše da naučite portugalski.** (Needless to say, if you speak a Romance language, it will be easier for you to learn Portuguese.) **U zavisnosti od** and **zavisi od** take the genitive: **Kilometraža zavisi od uslova na putu.** (Mileage depends on road conditions.)",
    "Concession: **premda** and **mada** introduce a clause: **Predsednikovo stanje je stabilno, premda će biti u izolaciji u svom domu nekoliko dana.** (The president’s condition is stable, although he will be in isolation at home for several days.) **Bez obzira na** takes the accusative: **bez obzira na njegovo otkriće** (regardless of his discovery).",
    "Purpose: **kako bi** takes the l-participle and belongs to writing; speech prefers da: **Preko 4 miliona ljudi je otišlo u Rim kako bi prisustvovali sahrani.** (Over four million people went to Rome to attend the funeral.) In kako bih, kako bismo and kako biste the ending shows the person.",
    "The short verb forms stand right after the link word: budući da **su**, premda **će**. Keep at most two link words in one sentence, or the reader gets lost."
   ],
   "ex": [
    [
     "Budući da su u istoj vremenskoj zoni kao Havaji, ova ostrva se ponekad smatraju „novozelandskim Havajima“.",
     "Since they are in the same time zone as Hawaii, these islands are sometimes considered the “New Zealand Hawaii”."
    ],
    [
     "Kilometraža zavisi od uslova na putu.",
     "Mileage depends on road conditions."
    ],
    [
     "Kari može biti „suv” ili „mokar”, u zavisnosti od količine tečnosti.",
     "A curry can be “dry” or “wet”, depending on the amount of liquid."
    ],
    [
     "Predsednikovo stanje je stabilno, premda će biti u izolaciji u svom domu nekoliko dana.",
     "The president’s condition is stable, although he will be in isolation at home for several days."
    ],
    [
     "Preko 4 miliona ljudi je otišlo u Rim kako bi prisustvovali sahrani.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Ali bez obzira na njegovo otkriće, u to vreme su tamo već živela eskimska plemena.",
     "But regardless of his discovery, Eskimo tribes were already living there at the time."
    ]
   ],
   "drills": [
    [
     "Say in Serbian: Mileage depends on road conditions (conditions on the road).",
     [
      "Kilometraža zavisi od uslova na putu."
     ]
    ],
    [
     "Complete with the right form of količina: u zavisnosti od … tečnosti",
     [
      "količine"
     ]
    ],
    [
     "Complete with the formal word for “although” that starts with p: Predsednikovo stanje je stabilno, … će biti u izolaciji u svom domu nekoliko dana.",
     [
      "premda"
     ]
    ],
    [
     "Complete with the purpose link: Preko 4 miliona ljudi je otišlo u Rim … prisustvovali sahrani.",
     [
      "kako bi",
      "da bi"
     ]
    ],
    [
     "Complete with the right form of njegovo otkriće: bez obzira na …",
     [
      "njegovo otkriće"
     ]
    ]
   ],
   "mistake": [
    "Bez obzira od troškova, predlog je dobar.",
    "Bez obzira na troškove, predlog je dobar.",
    "Bez obzira is followed by na + accusative; od goes with zavisi and u zavisnosti."
   ]
  },
  "dialogue": {
   "title": "Predlog za biblioteku",
   "lines": [
    [
     "A",
     "Kakav je Vaš predlog za biblioteku?",
     "What is your proposal for the library?"
    ],
    [
     "B",
     "Predlažem da bude otvorena i nedeljom, budući da mnogi rade subotom.",
     "I propose that it open on Sundays too, since many people work on Saturdays."
    ],
    [
     "A",
     "Razumem. Ali šta je sa troškovima?",
     "I understand. But what about the costs?"
    ],
    [
     "B",
     "To zavisi od broja sati. Ukoliko radimo samo pre podne, troškovi su mali.",
     "That depends on the number of hours. If we open only in the morning, the costs are small."
    ],
    [
     "A",
     "Mada će i za to biti potreban novac.",
     "Though even that will require money."
    ],
    [
     "B",
     "Tačno. Nepotrebno je reći da nam je potrebna i pomoć studenata.",
     "True. Needless to say, we also need help from students."
    ],
    [
     "A",
     "Bez obzira na to, predlog mi se sviđa.",
     "Regardless of that, I like the proposal."
    ],
    [
     "B",
     "Hvala Vam. Napisaću sve kako biste mogli da odlučite.",
     "Thank you. I’ll write everything down so that you can decide."
    ]
   ],
   "qs": [
    {
     "q": "When should the library also open?",
     "a": [
      "on Sundays",
      "Sundays",
      "Sunday"
     ]
    },
    {
     "q": "On what do the costs depend?",
     "a": [
      "the number of hours",
      "number of hours",
      "hours"
     ]
    },
    {
     "q": "Whose help is needed?",
     "a": [
      "students’",
      "the students’ help",
      "students"
     ]
    }
   ]
  },
  "text": {
   "title": "Biblioteka otvorena i nedeljom?",
   "kind": "Opinion",
   "paras": [
    [
     "Budući da mnogi ljudi rade i subotom, biblioteka im je praktično uvek zatvorena. S obzirom na to, predlog da se otvori i nedeljom zaslužuje pažnju. Nepotrebno je reći da bi od toga najviše koristi imali studenti.",
     "Since many people work on Saturdays too, the library is practically always closed to them. In view of this, the proposal to open it on Sundays as well deserves attention. Needless to say, students would benefit most."
    ],
    [
     "Troškovi, naravno, postoje, premda nisu veliki kao što se misli. Sve zavisi od broja sati i broja zaposlenih. Ukoliko bi zgrada bila otvorena samo pre podne, jedan čovek bi bio dovoljan.",
     "There are costs, of course, although they are not as big as people think. Everything depends on the number of hours and the number of staff. If the building were open only in the morning, one person would be enough."
    ],
    [
     "Bez obzira na konačnu odluku, dobro je što se o tome razgovara. Predlažem da se sve proba na tri meseca, kako bismo videli koliko ljudi zaista dolazi. Tek tada možemo da donesemo dobru odluku.",
     "Regardless of the final decision, it is good that people are discussing it. I propose trying it all out for three months, so that we can see how many people really come. Only then can we make a good decision."
    ]
   ],
   "qs": [
    {
     "q": "Who would benefit most?",
     "a": [
      "students",
      "the students"
     ]
    },
    {
     "q": "How many staff would be enough for a morning opening?",
     "a": [
      "one",
      "one person",
      "1"
     ]
    },
    {
     "q": "How long should the trial last?",
     "a": [
      "three months",
      "3 months"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Time, takav, odnosno: holding a text together",
  "goal": "Refer back precisely, so that a text does not repeat itself and the reader never loses the thread.",
  "can": [
   "Pick up a whole idea with time, što and pritom",
   "Replace a description with takav in the right form",
   "Restate or pair items with odnosno, and contrast with za razliku od and nasuprot tome"
  ],
  "words": [
   [
    "time",
    "by that, with that",
    "pron"
   ],
   [
    "takav",
    "such, like that (masculine)",
    "pron"
   ],
   [
    "takve",
    "such (feminine plural)",
    "pron"
   ],
   [
    "odnosno",
    "that is; respectively; or",
    "conj"
   ],
   [
    "pritom",
    "at the same time, in doing so",
    "adv"
   ],
   [
    "što znači",
    "which means",
    "phrase"
   ],
   [
    "za razliku od",
    "unlike",
    "phrase"
   ],
   [
    "nasuprot tome",
    "in contrast",
    "phrase"
   ],
   [
    "kao što je gore pomenuto",
    "as mentioned above",
    "phrase"
   ],
   [
    "promena",
    "change",
    "n"
   ],
   [
    "primer",
    "example",
    "n"
   ],
   [
    "niz",
    "series, string",
    "n"
   ],
   [
    "potiče",
    "comes from, originates",
    "v"
   ],
   [
    "sklonost",
    "inclination",
    "n"
   ],
   [
    "umesto",
    "instead of",
    "prep"
   ],
   [
    "zadovoljan",
    "satisfied, pleased (a man)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Reference words: time, takav, odnosno",
   "summary": "Takav points back to a description already given: Takvih je primera mnogo (There are many examples like that).",
   "body": [
    "**Time** is the instrumental of to and picks up a whole action or idea: **Vrlo sam zadovoljan time.** (I’m very happy with that.) At the start of a sentence it gives the result: **Time je za Springbokse završen niz od pet poraza na pet prethodnih mečeva.** (With that, the Springboks’ run of five defeats in five earlier matches ended.)",
    "**Takav** replaces a description and agrees with its noun in gender, number and case: **Takav primer nemamo.** (We have no such example.) **Takvih je primera mnogo.** (There are many examples like that.) **Takve priče o uspehu umanjile su strah od promena, pritom stvarajući pozitivnu sklonost ka promenama u budućnosti.** (Such success stories lessened the fear of change, at the same time creating a positive inclination toward change in the future.)",
    "**Odnosno** has two main jobs. It restates more precisely: **badžane, odnosno pesme odanosti** (bhajans, that is, devotional songs). It also pairs items in order: **Gosling i Stoun su nominovani u kategoriji za najboljeg glumca odnosno glumicu.** (Gosling and Stone were nominated for Best Actor and Best Actress respectively.)",
    "**Što** can refer to the whole clause before it: **Reč ćelija potiče od latinske reči „cella“, što znači „mala soba“** (the word ćelija comes from the Latin word cella, which means small room). A comma always stands before it.",
    "To contrast two items, use **za razliku od** + genitive or **nasuprot tome**. To point back inside a formal text, use **kao što je gore pomenuto** (as mentioned above)."
   ],
   "ex": [
    [
     "Vrlo sam zadovoljan time.",
     "I’m very happy with that. (a man speaking)"
    ],
    [
     "Takav primer nemamo.",
     "We have no such example."
    ],
    [
     "Takvih je primera mnogo.",
     "There are many examples like that."
    ],
    [
     "Gosling i Stoun su nominovani u kategoriji za najboljeg glumca odnosno glumicu.",
     "Gosling and Stone were nominated for Best Actor and Best Actress respectively."
    ],
    [
     "Takve priče o uspehu umanjile su strah od promena, pritom stvarajući pozitivnu sklonost ka promenama u budućnosti.",
     "Such success stories lessened the fear of change, at the same time creating a positive inclination toward change in the future."
    ],
    [
     "Time je za Springbokse završen niz od pet poraza na pet prethodnih mečeva.",
     "With that, the Springboks’ run of five defeats in five earlier matches ended."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (a man speaking, use vrlo): I’m very happy with that.",
     [
      "Vrlo sam zadovoljan time."
     ]
    ],
    [
     "Say in Serbian (use takav and primer): We have no such example.",
     [
      "Takav primer nemamo.",
      "Nemamo takav primer."
     ]
    ],
    [
     "Complete with the right form of takav: … je primera mnogo.",
     [
      "Takvih"
     ]
    ],
    [
     "Complete with the right form of takav: … priče o uspehu umanjile su strah od promena.",
     [
      "Takve"
     ]
    ],
    [
     "Complete with the word for “respectively”: Gosling i Stoun su nominovani u kategoriji za najboljeg glumca … glumicu.",
     [
      "odnosno"
     ]
    ]
   ],
   "mistake": [
    "Takvi primera je mnogo.",
    "Takvih je primera mnogo.",
    "Mnogo asks for the genitive plural, and takav must agree: takvih primera."
   ]
  },
  "dialogue": {
   "title": "Ispravljanje teksta",
   "lines": [
    [
     "A",
     "Da li si pročitala moj tekst o radu kod kuće?",
     "Have you read my text about working from home?"
    ],
    [
     "B",
     "Jesam. Dobar je, ali tri puta kažeš isto.",
     "I have. It’s good, but you say the same thing three times."
    ],
    [
     "A",
     "Gde tačno?",
     "Where exactly?"
    ],
    [
     "B",
     "Ovde. Umesto „rad kod kuće“ napiši samo „takav rad“.",
     "Here. Instead of “working from home”, just write “such work”."
    ],
    [
     "A",
     "Dobra ideja. Time tekst postaje kraći.",
     "Good idea. That makes the text shorter."
    ],
    [
     "B",
     "Tako je. Nedostaje i neki primer, odnosno priča iz života.",
     "Right. An example is missing too, that is, a story from life."
    ],
    [
     "A",
     "Takvih primera imam mnogo.",
     "I have many examples like that."
    ],
    [
     "B",
     "Odlično. Biće dovoljan jedan.",
     "Great. One will be enough."
    ]
   ],
   "qs": [
    {
     "q": "What is the text about?",
     "a": [
      "working from home",
      "work from home"
     ]
    },
    {
     "q": "What is wrong with it?",
     "a": [
      "it repeats itself",
      "it says the same thing three times",
      "repetition"
     ]
    },
    {
     "q": "How many examples will be enough?",
     "a": [
      "one",
      "1"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Izjavio, ističe, tvrdi: reporting what sources say",
  "goal": "Report statements from news and official sources and show how far you trust them.",
  "can": [
   "Choose between izjaviti, isticati, tvrditi, dodati, potvrditi and priznati",
   "Name the source with prema rečima and prema našim saznanjima",
   "Place the reporting verb after the quoted words: izjavili su zvaničnici"
  ],
  "words": [
   [
    "izjavio",
    "stated (a man)",
    "v"
   ],
   [
    "tvrdi",
    "claims",
    "v"
   ],
   [
    "ističe",
    "points out, stresses",
    "v"
   ],
   [
    "navode",
    "state, cite (they)",
    "v"
   ],
   [
    "dodao",
    "added (a man)",
    "v"
   ],
   [
    "potvrdio",
    "confirmed (a man)",
    "v"
   ],
   [
    "priznao",
    "admitted (a man)",
    "v"
   ],
   [
    "saopštio",
    "announced (a man)",
    "v"
   ],
   [
    "procenila",
    "estimated (a woman; police)",
    "v"
   ],
   [
    "upozoravaju",
    "warn (they)",
    "v"
   ],
   [
    "ispituje",
    "investigates",
    "v"
   ],
   [
    "prema rečima",
    "according to (what someone says)",
    "phrase"
   ],
   [
    "izveštaj",
    "report",
    "n"
   ],
   [
    "zvaničnici",
    "officials",
    "n"
   ],
   [
    "izvor",
    "source",
    "n"
   ],
   [
    "portparol",
    "spokesperson",
    "n"
   ],
   [
    "vlasti",
    "authorities",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting verbs and sources",
   "summary": "The verb shows your distance from the claim: Ona ističe da ovaj poslednji potez vlade ima višestruko značenje (She points out that this latest move by the government has several meanings).",
   "body": [
    "**Izjaviti** is the neutral verb of the news: **Zatim je izjavio: „Ovo je ozbiljan slučaj.“** (He then stated: “This case is serious.”) **Dodati** adds a second statement from the same source: **Američka mornarica je dodala i da ispituje taj slučaj.** (The US Navy also added that it was investigating the incident.)",
    "Some verbs take a position. **Isticati** suggests that the point matters: **Ona ističe da ovaj poslednji potez vlade ima višestruko značenje.** (She points out that this latest move by the government has several meanings.) **Tvrditi** leaves the claim open: the writer does not say that it is true. **Priznati** treats it as true and perhaps embarrassing: **Tom je priznao to.** (Tom admitted that.)",
    "Documents can speak too: **Rani izveštaji navode da je avion preusmeren** (early reports state that the plane was diverted). With numbers, use **proceniti**: **Policija je procenila da je u Berlinu bilo 6500 demonstranata.** (Police estimated that there were 6,500 protesters in Berlin.)",
    "The source can stand apart: **prema rečima svedoka** (according to witnesses), with rečima in the dative and the source in the genitive, or **prema našim saznanjima** (as far as we know).",
    "After the quoted words, the verb comes before its subject: **izjavili su zvaničnici** (officials stated). As everywhere in Serbian, the verb after da keeps its original tense."
   ],
   "ex": [
    [
     "Ona ističe da ovaj poslednji potez vlade ima višestruko značenje.",
     "She points out that this latest move by the government has several meanings."
    ],
    [
     "Američka mornarica je dodala i da ispituje taj slučaj.",
     "The US Navy also added that it was investigating the incident."
    ],
    [
     "Policija je procenila da je u Berlinu bilo 6500 demonstranata.",
     "Police estimated that there were 6,500 protesters in Berlin."
    ],
    [
     "Obeležavanje svečane godišnjice je zakazano za kasniji termin, izjavili su zvaničnici.",
     "The formal anniversary event has been scheduled for a later date, officials stated."
    ],
    [
     "Zatim je izjavio: „Ovo je ozbiljan slučaj. Budite uvereni da naš sistem dobro funkcioniše.“",
     "He then stated: “This case is serious. Rest assured that our system is working well.”"
    ],
    [
     "Rani izveštaji navode da je avion preusmeren nazad u Avganistan nakon što nije dobio dozvolu za hitno sletanje u Urumći.",
     "Early reports state that the plane was diverted back to Afghanistan after being denied permission for an emergency landing in Ürümqi."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (use priznati): Tom admitted that.",
     [
      "Tom je priznao to.",
      "Tom je to priznao."
     ]
    ],
    [
     "Complete with “points out” (present of isticati): Ona … da ovaj poslednji potez vlade ima višestruko značenje.",
     [
      "ističe"
     ]
    ],
    [
     "Complete with the past of proceniti: Policija je … da je u Berlinu bilo 6500 demonstranata.",
     [
      "procenila"
     ]
    ],
    [
     "Complete with the past of izjaviti: Godišnjica je zakazana za kasniji termin, … su zvaničnici.",
     [
      "izjavili"
     ]
    ],
    [
     "Complete with the right form of reči: prema … svedoka",
     [
      "rečima"
     ]
    ]
   ],
   "mistake": [
    "Zvaničnici su tvrdili godišnjicu.",
    "Zvaničnici su tvrdili da je godišnjica zakazana.",
    "Tvrditi needs a claim, normally a da clause; it does not mean “announce something”."
   ]
  },
  "dialogue": {
   "title": "U redakciji",
   "lines": [
    [
     "A",
     "Šta imamo o požaru u hotelu?",
     "What do we have on the fire at the hotel?"
    ],
    [
     "B",
     "Prema rečima svedoka, požar je počeo u kuhinji.",
     "According to witnesses, the fire started in the kitchen."
    ],
    [
     "A",
     "Da li je policija to potvrdila?",
     "Have the police confirmed that?"
    ],
    [
     "B",
     "Još nije. Portparol je izjavio da se slučaj ispituje.",
     "Not yet. The spokesman stated that the case is being investigated."
    ],
    [
     "A",
     "A šta kaže vlasnik?",
     "And what does the owner say?"
    ],
    [
     "B",
     "Tvrdi da je sve bilo u redu, ali je priznao da stari kabl nije zamenjen.",
     "He claims that everything was in order, but he admitted that an old cable had not been replaced."
    ],
    [
     "A",
     "Onda napiši „tvrdi“, a ne „zna se“.",
     "Then write “claims”, not “it is known”."
    ],
    [
     "B",
     "Naravno. Navešću i oba izvora.",
     "Of course. I’ll cite both sources too."
    ]
   ],
   "qs": [
    {
     "q": "Where did the fire start, according to witnesses?",
     "a": [
      "in the kitchen",
      "the kitchen"
     ]
    },
    {
     "q": "Have the police confirmed it?",
     "a": [
      "no",
      "not yet"
     ]
    },
    {
     "q": "What did the owner admit?",
     "a": [
      "an old cable had not been replaced",
      "that an old cable was not replaced",
      "the old cable was not replaced"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Bolje vrabac u ruci: proverbs and idioms",
  "goal": "Understand common Serbian proverbs and idioms, see how they are built and use them at the right moment.",
  "can": [
   "Recognise proverb patterns: bolje … nego, gde … tu, kako … tako",
   "Use idioms such as za dlaku, guram nos and mešaš babe i žabe",
   "Introduce a proverb in an argument: kako se kaže"
  ],
  "words": [
   [
    "vrabac",
    "sparrow",
    "n"
   ],
   [
    "golub",
    "pigeon",
    "n"
   ],
   [
    "grana",
    "branch",
    "n"
   ],
   [
    "dim",
    "smoke",
    "n"
   ],
   [
    "milom",
    "by kindness, gently",
    "adv"
   ],
   [
    "silom",
    "by force",
    "adv"
   ],
   [
    "voće",
    "fruit",
    "n"
   ],
   [
    "poslovica",
    "proverb",
    "n"
   ],
   [
    "za dlaku",
    "by a hair’s breadth, narrowly",
    "phrase"
   ],
   [
    "uhvatiti na delu",
    "to catch red-handed",
    "phrase"
   ],
   [
    "guram nos",
    "I stick my nose (into)",
    "phrase"
   ],
   [
    "mešati babe i žabe",
    "to compare apples and oranges",
    "phrase"
   ],
   [
    "gladan kao vuk",
    "hungry as a wolf",
    "phrase"
   ],
   [
    "ptičica mi je rekla",
    "a little bird told me",
    "phrase"
   ],
   [
    "o tom potom",
    "we’ll cross that bridge when we come to it",
    "phrase"
   ],
   [
    "kako se kaže",
    "as they say",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Patterns in proverbs: bolje … nego, gde … i, kako … tako",
   "summary": "Many proverbs are a comparison without a verb: Bolje vrabac u ruci, nego golub na grani (A bird in the hand is worth two in the bush).",
   "body": [
    "**Bolje … nego** compares two things and drops the verb: **Bolje vrabac u ruci, nego golub na grani.** (literally: better a sparrow in the hand than a pigeon on the branch). The shortest version uses two instrumentals that rhyme: **Bolje milom nego silom.** (Better by kindness than by force.)",
    "Paired words link two halves of equal weight: **Gde ima dima, ima i vatre.** (Where there’s smoke, there’s fire.) **Kako došlo, tako i otišlo.** (Easy come, easy go.) Note the neuter participle without je: no one in particular is meant.",
    "The present tense states a general truth: **Čovek se uči dok je živ.** (Live and learn.) **Gde je mnogo babica, kilava su deca.** (Too many cooks spoil the broth; literally: where there are many midwives, the children are weak.)",
    "Idioms, unlike proverbs, fit into your own sentence, and the verb takes the tense and person you need: **Uhvatili smo ga na delu.** (We caught him red-handed.) **Ne želim da guram nos u tvoja posla.** (I don’t want to stick my nose into your business.) The rest of the phrase stays fixed.",
    "They belong to conversation, columns and speeches, not to reports. **Mešaš babe i žabe.** (You are comparing apples and oranges; literally: you are mixing grandmothers and frogs.) is fine among friends and too direct with a superior."
   ],
   "ex": [
    [
     "Bolje vrabac u ruci, nego golub na grani.",
     "A bird in the hand is worth two in the bush."
    ],
    [
     "Gde ima dima, ima i vatre.",
     "Where there’s smoke there’s fire."
    ],
    [
     "Bolje milom nego silom.",
     "Better by kindness than by force."
    ],
    [
     "Mešaš babe i žabe.",
     "You are comparing apples and oranges."
    ],
    [
     "Ne želim da guram nos u tvoja posla.",
     "I don’t want to stick my nose into your business."
    ],
    [
     "Za dlaku smo pobegli.",
     "We had a narrow escape."
    ]
   ],
   "drills": [
    [
     "Give the Serbian proverb about a sparrow and a pigeon (A bird in the hand is worth two in the bush).",
     [
      "Bolje vrabac u ruci, nego golub na grani.",
      "Bolje vrabac u ruci nego golub na grani."
     ]
    ],
    [
     "Complete the proverb: Gde ima dima, ima i …",
     [
      "vatre"
     ]
    ],
    [
     "Tell a friend with an idiom: You are comparing apples and oranges.",
     [
      "Mešaš babe i žabe."
     ]
    ],
    [
     "Complete the proverb: Bolje milom nego …",
     [
      "silom"
     ]
    ],
    [
     "Complete the proverb: Kako došlo, tako i …",
     [
      "otišlo"
     ]
    ],
    [
     "Say in Serbian (men or a mixed group): We caught him red-handed.",
     [
      "Uhvatili smo ga na delu."
     ]
    ]
   ],
   "mistake": [
    "Gde ima dim, ima i vatra.",
    "Gde ima dima, ima i vatre.",
    "After ima (there is), the proverb uses the genitive: dima, vatre."
   ]
  },
  "dialogue": {
   "title": "Novi posao?",
   "lines": [
    [
     "A",
     "Ptičica mi je rekla da si dobio ponudu za novi posao.",
     "A little bird told me that you got an offer for a new job."
    ],
    [
     "B",
     "Jesam, ali još nisam odlučio. Znaš kako se kaže: bolje vrabac u ruci, nego golub na grani.",
     "I did, but I haven’t decided yet. You know what they say: a bird in the hand is worth two in the bush."
    ],
    [
     "A",
     "Ne želim da guram nos u tvoja posla, ali čula sam loše priče o toj firmi.",
     "I don’t want to stick my nose into your business, but I’ve heard bad stories about that company."
    ],
    [
     "B",
     "I ja. Gde ima dima, ima i vatre.",
     "So have I. Where there’s smoke, there’s fire."
    ],
    [
     "A",
     "A tvoj šef? Šta ako sazna?",
     "And your boss? What if he finds out?"
    ],
    [
     "B",
     "O tom potom.",
     "We’ll cross that bridge when we come to it."
    ],
    [
     "A",
     "U redu. Hoćemo li na ručak? Gladna sam kao vuk.",
     "All right. Shall we go for lunch? I’m as hungry as a wolf."
    ],
    [
     "B",
     "Hajde. Danas ja plaćam.",
     "Let’s go. It’s on me today."
    ]
   ],
   "qs": [
    {
     "q": "What has B been offered?",
     "a": [
      "a new job",
      "a job",
      "new job"
     ]
    },
    {
     "q": "What has A heard about the company?",
     "a": [
      "bad stories",
      "bad things"
     ]
    },
    {
     "q": "What do they decide to do now?",
     "a": [
      "have lunch",
      "go for lunch",
      "eat lunch"
     ]
    }
   ]
  }
 }
]);
