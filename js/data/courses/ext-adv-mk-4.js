import { advBlock } from './_adv.js';

// Macedonian B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MK_4 = advBlock('mk', 41, [
 {
  "level": "A1",
  "title": "Моето семејство: мајка ми, брат ми",
  "goal": "Introduce your family and ask about someone else’s.",
  "can": [
   "Say Ова е мајка ми. (This is my mother.)",
   "Ask Како е брат ти? (How is your brother?) and Имаш ли деца? (Do you have any kids?)",
   "Write a few sentences about your family"
  ],
  "words": [
   [
    "семејство",
    "family",
    "n",
    "semejstvo"
   ],
   [
    "родители",
    "parents",
    "n",
    "roditeli"
   ],
   [
    "баба",
    "grandmother",
    "n",
    "baba"
   ],
   [
    "дедо",
    "grandfather",
    "n",
    "dedo"
   ],
   [
    "син",
    "son",
    "n",
    "sin"
   ],
   [
    "ќерка",
    "daughter",
    "n",
    "ḱerka"
   ],
   [
    "дете",
    "child",
    "n",
    "dete"
   ],
   [
    "деца",
    "children, kids",
    "n",
    "deca"
   ],
   [
    "жена",
    "woman; wife",
    "n",
    "žena"
   ],
   [
    "братучед",
    "cousin (male)",
    "n",
    "bratučed"
   ],
   [
    "роднини",
    "relatives",
    "n",
    "rodnini"
   ],
   [
    "бавно",
    "slowly",
    "adv",
    "bavno"
   ],
   [
    "мало",
    "small (neuter)",
    "adj",
    "malo"
   ]
  ],
  "grammar": {
   "title": "My mother, your brother: мајка ми, брат ти",
   "summary": "Put ми (my) or ти (your) after a close family word: Ова е мајка ми. means “This is my mother.”",
   "body": [
    "With close family words, the short form comes after the noun: **мајка ми** (my mother), **брат ти** (your brother). Example: **Ова е мајка ми.** (This is my mother.)",
    "These family words take no article here: you say **син ми**, with nothing added to **син**. Example: **Син ми се вика Том.** (My son’s name is Tom.)",
    "The word **семејство** (family) is different. It uses the longer word for “my” or “your”, which carries the article -то: **моето семејство** (my family), **твоето семејство** (your family). Example: **Каде е твоето семејство?** (Where is your family?)",
    "To ask a friend about children, put **ли** after the verb: **Имаш ли деца?** (Do you have any kids?)"
   ],
   "ex": [
    [
     "Ова е мајка ми.",
     "Ova e majka mi. — This is my mother."
    ],
    [
     "Како е брат ти?",
     "Kako e brat ti? — How's your brother?"
    ],
    [
     "Син ми се вика Том.",
     "Sin mi se vika Tom. — My son's name is Tom."
    ],
    [
     "Баба ми зборува бавно.",
     "Baba mi zboruva bavno. — My grandmother speaks slowly."
    ],
    [
     "Каде е твоето семејство?",
     "Kade e tvoeto semejstvo? — Where is your family?"
    ],
    [
     "Имаш ли деца?",
     "Imaš li deca? — Do you have any kids?"
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: This is my mother.",
     [
      "Ова е мајка ми."
     ]
    ],
    [
     "Ask a friend: How is your brother?",
     [
      "Како е брат ти?"
     ]
    ],
    [
     "Say in Macedonian: My son’s name is Tom.",
     [
      "Син ми се вика Том."
     ]
    ],
    [
     "Ask a friend: Where is your family?",
     [
      "Каде е твоето семејство?"
     ]
    ],
    [
     "Ask a friend: Do you have any kids?",
     [
      "Имаш ли деца?",
      "Дали имаш деца?"
     ]
    ]
   ],
   "mistake": [
    "Ова е мајката ми.",
    "Ова е мајка ми.",
    "Close family words take no article before ми, ти, му: мајка ми, брат ти."
   ]
  },
  "dialogue": {
   "title": "Ова е мајка ми",
   "lines": [
    [
     "A",
     "Здраво! Ова е мајка ми.",
     "Zdravo! Ova e majka mi. — Hello! This is my mother."
    ],
    [
     "B",
     "Мило ми е! Како е брат ти?",
     "Milo mi e! Kako e brat ti? — Pleased to meet you! How is your brother?"
    ],
    [
     "A",
     "Добро, благодарам. Имаш ли деца?",
     "Dobro, blagodaram. Imaš li deca? — Fine, thank you. Do you have any kids?"
    ],
    [
     "B",
     "Да, имам син и ќерка. Син ми се вика Том.",
     "Da, imam sin i ḱerka. Sin mi se vika Tom. — Yes, I have a son and a daughter. My son's name is Tom."
    ],
    [
     "A",
     "Каде е твоето семејство?",
     "Kade e tvoeto semejstvo? — Where is your family?"
    ],
    [
     "B",
     "Дома. Децата се со баба ми.",
     "Doma. Decata se so baba mi. — At home. The children are with my grandmother."
    ]
   ],
   "qs": [
    {
     "q": "What is the name of B’s son?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who is with the children?",
     "a": [
      "B’s grandmother",
      "the grandmother",
      "grandmother"
     ]
    }
   ]
  },
  "text": {
   "title": "Моето семејство",
   "kind": "Story",
   "paras": [
    [
     "Ова е моето семејство. Мајка ми се вика Марија. Татко ми е учител.",
     "Ova e moeto semejstvo. Majka mi se vika Marija. Tatko mi e učitel. — This is my family. My mother's name is Marija. My father is a teacher."
    ],
    [
     "Имам брат и сестра. Брат ми живее во Бостон. Сестра ми има три деца.",
     "Imam brat i sestra. Brat mi živee vo Boston. Sestra mi ima tri deca. — I have a brother and a sister. My brother lives in Boston. My sister has three children."
    ],
    [
     "Баба ми има 75 години. Баба ми зборува бавно. Многу ја сакам баба ми.",
     "Baba mi ima 75 godini. Baba mi zboruva bavno. Mnogu ja sakam baba mi. — My grandmother is 75 years old. My grandmother speaks slowly. I love my grandmother very much."
    ]
   ],
   "qs": [
    {
     "q": "What is the father’s job?",
     "a": [
      "teacher",
      "he is a teacher"
     ]
    },
    {
     "q": "Who has three children?",
     "a": [
      "the sister",
      "sister"
     ]
    },
    {
     "q": "How old is the grandmother?",
     "a": [
      "75",
      "seventy-five"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your family: who they are, what they are called and where one of them lives.",
   "sub": "Family words with ми after them (мајка ми, брат ми), a name with се вика, and one sentence with семејство.",
   "use": [
    "семејство",
    "баба"
   ],
   "model": [
    "Јас сум Марија. Имам мало семејство. Мајка ми е учителка, а татко ми е готвач. Брат ми се вика Том и живее во Бостон. Баба ми има 75 години и зборува бавно. Многу го сакам моето семејство.",
    "Uses мајка ми, брат ми and баба ми without the article, but моето семејство with it."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Патување: поради, затоа, затоа што",
  "goal": "Explain what happened on a trip and why.",
  "can": [
   "Give a reason with поради + noun: поради децата",
   "Give a reason with затоа што + clause: затоа што имам други планови",
   "Give a result with затоа: Патиштата се лизгави, затоа внимавај."
  ],
  "words": [
   [
    "поради",
    "because of",
    "prep",
    "poradi"
   ],
   [
    "хотел",
    "hotel",
    "n",
    "hótel"
   ],
   [
    "пасош",
    "passport",
    "n",
    "pasoš"
   ],
   [
    "куфер",
    "suitcase",
    "n",
    "kufer"
   ],
   [
    "багаж",
    "luggage, baggage",
    "n",
    "bagaž"
   ],
   [
    "адреса",
    "address",
    "n",
    "ádresa"
   ],
   [
    "гужва",
    "crowd, crush of people",
    "n",
    "gužva"
   ],
   [
    "покана",
    "invitation",
    "n",
    "pokana"
   ],
   [
    "планови",
    "plans",
    "n",
    "planovi"
   ],
   [
    "сообраќајна несреќа",
    "traffic accident",
    "n",
    "soobraḱajna nesreḱa"
   ],
   [
    "пристигне",
    "to arrive",
    "v",
    "pristigne"
   ],
   [
    "задоцни",
    "to be late",
    "v",
    "zadocni"
   ],
   [
    "лизгави",
    "slippery (plural)",
    "adj",
    "lizgavi"
   ],
   [
    "внимавај",
    "be careful (to a friend)",
    "v",
    "vnimavaj"
   ]
  ],
  "grammar": {
   "title": "Reasons and results: поради, затоа што, затоа",
   "summary": "поради comes before a noun: Том остана дома поради децата. means “Tom stayed home because of the kids.”",
   "body": [
    "Use **поради** (because of) before a noun: **Том остана дома поради децата.** (Tom stayed home because of the kids.)",
    "Use **затоа што** (because) before a whole clause with a verb: **Не можам да ја прифатам поканата затоа што имам други планови.** (I can’t accept the invitation because I have other plans.)",
    "**Затоа** without **што** points the other way. It gives the result, like English “so” or “that’s why”: **Патиштата се лизгави, затоа внимавај.** (The roads are slippery, so please be careful.)",
    "When the object is a definite thing, the short object form repeats it: **Го имам пасошот.** (I have my passport.) Here **го** doubles **пасошот**, just as **ја** doubles **поканата** above."
   ],
   "ex": [
    [
     "Том остана дома поради децата.",
     "Tom ostana doma poradi decata. — Tom stayed home because of the kids."
    ],
    [
     "Задоцни на состанокот поради сообраќајна несреќа.",
     "Zadocni na sostanokot poradi soobraḱajna nesreḱa. — He was late to the appointment due to a traffic accident."
    ],
    [
     "Не можам да ја прифатам поканата затоа што имам други планови.",
     "Ne možam da ja prifatam pokanata zatoa što imam drugi planovi. — I can't accept the invitation because I have other plans."
    ],
    [
     "Патиштата се лизгави, затоа внимавај.",
     "Patištata se lizgavi, zatoa vnimavaj. — The roads are slippery, so please be careful."
    ],
    [
     "Го имам пасошот.",
     "Go imam pasošot. — I have my passport."
    ],
    [
     "Штотуку ми пристигна багажот.",
     "Štotuku mi pristigna bagažot. — My luggage has just arrived."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: Tom stayed home because of the kids.",
     [
      "Том остана дома поради децата."
     ]
    ],
    [
     "Tell a friend: The roads are slippery, so be careful.",
     [
      "Патиштата се лизгави, затоа внимавај."
     ]
    ],
    [
     "Say in Macedonian: I have my passport.",
     [
      "Го имам пасошот."
     ]
    ],
    [
     "Complete with one word (because of): Задоцни на состанокот ___ сообраќајна несреќа.",
     [
      "поради"
     ]
    ],
    [
     "Complete with two words (because): Не можам да ја прифатам поканата ___ имам други планови.",
     [
      "затоа што"
     ]
    ],
    [
     "Say in Macedonian, starting with Штотуку: My luggage has just arrived.",
     [
      "Штотуку ми пристигна багажот."
     ]
    ]
   ],
   "mistake": [
    "Том остана дома поради има деца.",
    "Том остана дома поради децата.",
    "поради needs a noun after it; before a verb use затоа што."
   ]
  },
  "dialogue": {
   "title": "Во хотелот",
   "lines": [
    [
     "A",
     "Здраво! Каде си?",
     "Zdravo! Kade si? — Hi! Where are you?"
    ],
    [
     "B",
     "Во хотелот. Штотуку ми пристигна багажот.",
     "Vo hotelot. Štotuku mi pristigna bagažot. — At the hotel. My luggage has just arrived."
    ],
    [
     "A",
     "Зошто пристигна толку доцна?",
     "Zošto pristigna tolku docna? — Why did you arrive so late?"
    ],
    [
     "B",
     "Поради снегот. Немаше автобус, затоа дојдов со воз.",
     "Poradi snegot. Nemaše avtobus, zatoa dojdov so voz. — Because of the snow. There was no bus, so I came by train."
    ],
    [
     "A",
     "Каде ти е пасошот?",
     "Kade ti e pasošot? — Where is your passport?"
    ],
    [
     "B",
     "Не грижи се, го имам пасошот.",
     "Ne griži se, go imam pasošot. — Don't worry, I have my passport."
    ],
    [
     "A",
     "Патиштата се лизгави, затоа внимавај.",
     "Patištata se lizgavi, zatoa vnimavaj. — The roads are slippery, so please be careful."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "because of the snow",
      "snow",
      "the snow"
     ]
    },
    {
     "q": "How did B travel?",
     "a": [
      "by train",
      "train"
     ]
    }
   ]
  },
  "text": {
   "title": "Со воз во Битола",
   "kind": "Story",
   "paras": [
    [
     "Во петок отидов во Битола со воз. Возот задоцни поради снегот, затоа пристигнав многу доцна.",
     "Vo petok otidov vo Bitola so voz. Vozot zadocni poradi snegot, zatoa pristignav mnogu docna. — On Friday I went to Bitola by train. The train was late because of the snow, so I arrived very late."
    ],
    [
     "Не можев да го најдам хотелот затоа што ја немав адресата. Една жена ми помогна.",
     "Ne možev da go najdam hotelot zatoa što ja nemav adresata. Edna žena mi pomogna. — I couldn't find the hotel because I didn't have the address. A woman helped me."
    ],
    [
     "Хотелот беше мал, но собата беше топла. Останав три дена и бев многу среќен.",
     "Hotelot beše mal, no sobata beše topla. Ostanav tri dena i bev mnogu sreḱen. — The hotel was small, but the room was warm. I stayed three days and was very happy."
    ]
   ],
   "qs": [
    {
     "q": "Why was the train late?",
     "a": [
      "because of the snow",
      "the snow",
      "snow"
     ]
    },
    {
     "q": "Why couldn’t he find the hotel?",
     "a": [
      "he didn’t have the address",
      "no address",
      "he did not have the address"
     ]
    },
    {
     "q": "How long did he stay?",
     "a": [
      "three days",
      "3 days"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: formal and informal questions and invitations (Имаш ли, Имате ли)",
  "goal": "Ask, invite and make arrangements with a friend and with a stranger, choosing the right verb ending.",
  "can": [
   "Ask a friend Имаш ли …? and a stranger Имате ли …?",
   "Say Не зборувај толку брзо. informally and Ве молам, зборувајте побавно. formally",
   "Invite a friend with дојди and a respected person with дојдете"
  ],
  "words": [
   [
    "чаша",
    "glass",
    "n",
    "čaša"
   ],
   [
    "пијалаци",
    "drinks",
    "n",
    "pijalaci"
   ],
   [
    "безалкохолни",
    "non-alcoholic (plural)",
    "adj",
    "bezalkoholni"
   ],
   [
    "отворени",
    "open (plural or formal)",
    "adj",
    "otvoreni"
   ],
   [
    "побавно",
    "more slowly",
    "adv",
    "pobavno"
   ],
   [
    "погласно",
    "louder",
    "adv",
    "poglasno"
   ],
   [
    "брзо",
    "fast, quickly",
    "adv",
    "brzo"
   ],
   [
    "поефтино",
    "cheaper",
    "adj",
    "poeftino"
   ],
   [
    "англиски",
    "English",
    "adj",
    "angliski"
   ],
   [
    "кај мене",
    "at/to my place",
    "phrase",
    "kaj mene"
   ],
   [
    "сабота",
    "Saturday",
    "n",
    "sabota"
   ],
   [
    "следната сабота",
    "next Saturday",
    "phrase",
    "slednata sabota"
   ],
   [
    "госпоѓо",
    "madam, Mrs (addressing someone)",
    "n",
    "gospoǵo"
   ]
  ],
  "grammar": {
   "title": "Formal and informal verb endings: -ш and -те",
   "summary": "To a friend the verb ends in -ш, to a stranger in -те: Имаш ли деца? but Имате ли нешто поефтино? (Do you have anything a little cheaper?)",
   "body": [
    "You already know Ти and Вие in thanks and apologies. The verb shows the same choice. To a friend it ends in **-ш**: **Имаш ли деца?** (Do you have any kids?) To a stranger it ends in **-те**: **Имате ли нешто поефтино?** (Do you have anything a little cheaper?)",
    "The verb “to be” changes too: **си** for a friend, **сте** for a stranger or for several people. In a shop you ask **До кога сте отворени?** (How late are you open?)",
    "Commands follow the same line. To a friend: **Не зборувај толку брзо.** (Don’t speak so fast.) To a stranger: **Ве молам, зборувајте побавно.** (Please speak more slowly.)",
    "Keep the whole message in one register. An invitation to a friend has **те молам**, **дојди** and **сакаш** together: **Те молам дојди кај мене следната сабота, ако сакаш.** (Please come to my house next Saturday if you care to.)"
   ],
   "ex": [
    [
     "Имаш ли деца?",
     "Imaš li deca? — Do you have any kids? (informal)"
    ],
    [
     "Имате ли нешто поефтино?",
     "Imate li nešto poeftino? — Do you have anything a little cheaper? (formal)"
    ],
    [
     "До кога сте отворени?",
     "Do koga ste otvoreni? — How late are you open? (to shop staff)"
    ],
    [
     "Не зборувај толку брзо.",
     "Ne zboruvaj tolku brzo. — Don't speak so fast. (informal)"
    ],
    [
     "Ве молам, зборувајте побавно.",
     "Ve molam, zboruvajte pobavno. — Please speak more slowly. (formal)"
    ],
    [
     "Те молам дојди кај мене следната сабота, ако сакаш.",
     "Te molam dojdi kaj mene slednata sabota, ako sakaš. — Please come to my house next Saturday if you care to. (informal)"
    ]
   ],
   "drills": [
    [
     "Ask a shop assistant you don’t know: Do you have anything cheaper?",
     [
      "Имате ли нешто поефтино?"
     ]
    ],
    [
     "Ask in a shop: How late are you open?",
     [
      "До кога сте отворени?"
     ]
    ],
    [
     "Tell a friend: Don’t speak so fast.",
     [
      "Не зборувај толку брзо."
     ]
    ],
    [
     "Ask a stranger politely: Please speak more slowly.",
     [
      "Ве молам, зборувајте побавно.",
      "Зборувајте побавно, Ве молам."
     ]
    ],
    [
     "Ask a stranger, starting with Дали: Do you speak English?",
     [
      "Дали зборувате англиски?"
     ]
    ]
   ],
   "mistake": [
    "Ве молам, зборувај побавно.",
    "Ве молам, зборувајте побавно.",
    "Ве молам is formal, so the command must end in -те as well."
   ]
  },
  "dialogue": {
   "title": "Во кафулето",
   "lines": [
    [
     "A",
     "Добар ден! Дали зборувате англиски?",
     "Dobar den! Dali zboruvate angliski? — Good day! Do you speak English?"
    ],
    [
     "B",
     "Малку. Повелете, госпоѓо.",
     "Malku. Povelete, gospoǵo. — A little. Go ahead, madam."
    ],
    [
     "A",
     "Имате ли безалкохолни пијалаци?",
     "Imate li bezalkoholni pijalaci? — Do you have any non-alcoholic drinks?"
    ],
    [
     "B",
     "Да, имаме. Што сакате?",
     "Da, imame. Što sakate? — Yes, we do. What would you like?"
    ],
    [
     "A",
     "Чаша вода, ќе ве молам. До кога сте отворени?",
     "Čaša voda, ḱe ve molam. Do koga ste otvoreni? — A glass of water, please. How late are you open?"
    ],
    [
     "B",
     "До десет часот.",
     "Do deset časot. — Until ten o'clock."
    ],
    [
     "A",
     "Марија, слушаш ли? Имаме време. Седни!",
     "Marija, slušaš li? Imame vreme. Sedni! — Marija, do you hear? We have time. Sit down! (to her friend)"
    ]
   ],
   "qs": [
    {
     "q": "What does A order?",
     "a": [
      "a glass of water",
      "water"
     ]
    },
    {
     "q": "Until what time is the café open?",
     "a": [
      "ten",
      "ten o’clock",
      "10"
     ]
    },
    {
     "q": "Who does A speak to informally?",
     "a": [
      "Marija",
      "her friend",
      "her friend Marija"
     ]
    }
   ]
  },
  "text": {
   "title": "Две покани",
   "kind": "Letter",
   "paras": [
    [
     "Здраво, Том! Како си? Те молам дојди кај мене следната сабота, ако сакаш.",
     "Zdravo, Tom! Kako si? Te molam dojdi kaj mene slednata sabota, ako sakaš. — Hi, Tom! How are you? Please come to my place next Saturday, if you want. (informal)"
    ],
    [
     "Добар ден, госпоѓо! Како сте? Ве молам, дојдете кај нас на вечера во сабота, ако имате време.",
     "Dobar den, gospoǵo! Kako ste? Ve molam, dojdete kaj nas na večera vo sabota, ako imate vreme. — Good day, madam! How are you? Please come to our place for dinner on Saturday, if you have time. (formal)"
    ],
    [
     "Здраво! Фала ти многу. Ќе дојдам во седум часот. Имаш ли кафе?",
     "Zdravo! Fala ti mnogu. Ḱe dojdam vo sedum časot. Imaš li kafe? — Hi! Thanks a lot. I'll come at seven o'clock. Do you have coffee? (Tom's answer, informal)"
    ]
   ],
   "qs": [
    {
     "q": "Which day are both people invited for?",
     "a": [
      "Saturday",
      "next Saturday"
     ]
    },
    {
     "q": "Is the third message formal or informal?",
     "a": [
      "informal"
     ]
    },
    {
     "q": "When will Tom come?",
     "a": [
      "at seven",
      "seven o’clock",
      "7"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 sentences: first invite a friend to dinner, then invite your teacher. Change the register between the two messages.",
   "sub": "си, имаш, те молам and дојди for the friend; сте, имате, Ве молам and дојдете for the teacher.",
   "use": [
    "кај мене",
    "сабота",
    "госпоѓо"
   ],
   "model": [
    "Здраво, Том! Како си? Имаш ли време во сабота? Те молам, дојди кај мене на вечера. Добар ден, госпоѓо! Како сте? Имате ли време во недела? Ве молам, дојдете кај нас на вечера.",
    "Each message keeps one register from the greeting to the command: си – имаш – дојди, then сте – имате – дојдете."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a shop. The assistant is an older woman you have never met, and the bag she shows you costs too much. Ask whether there is anything cheaper.",
    "criteria": [
     "Uses Имате, not Имаш, with a stranger",
     "Asks for поефтино"
    ],
    "model": [
     "Имате ли нешто поефтино?",
     "Imate li nešto poeftino? — Do you have anything a little cheaper?"
    ],
    "evidence": [
     "Имате ли безалкохолни пијалаци?",
     "Imate li bezalkoholni pijalaci? — Do you have any non-alcoholic drinks?"
    ]
   },
   {
    "prompt": "A close friend is telling you a story much too fast. Tell your friend not to speak so fast.",
    "criteria": [
     "Uses the informal command зборувај, not зборувајте",
     "Puts не before the verb"
    ],
    "model": [
     "Не зборувај толку брзо.",
     "Ne zboruvaj tolku brzo. — Don’t speak so fast."
    ],
    "evidence": [
     "Не вози толку брзо.",
     "Ne vozi tolku brzo. — Don’t drive so fast."
    ]
   },
   {
    "prompt": "At a hotel desk, a receptionist you do not know speaks very fast Macedonian. Ask her politely to speak more slowly.",
    "criteria": [
     "Uses Ве молам, not те молам",
     "Uses the polite command in -те",
     "Asks for побавно"
    ],
    "model": [
     "Ве молам, зборувајте побавно.",
     "Ve molam, zboruvajte pobavno. — Please speak more slowly."
    ],
    "evidence": [
     "Ве молам говорете погласно!",
     "Ve molam govorete poglasno! — Please speak louder!"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: formal and informal requests and complaints (Можеш ли, Можете ли, Би сакал)",
  "goal": "Ask for help, an explanation or your money back in the register the situation calls for.",
  "can": [
   "Ask a friend Можеш ли да го појасниш тоа? and staff Можете ли да ни кажете …?",
   "Soften a complaint with Би сакал … ако може",
   "Switch from a direct demand (Врати ми ја книгата.) to a formal one (Сакаме да ни ги вратите парите.)"
  ],
  "words": [
   [
    "појасни",
    "to clarify",
    "v",
    "pojasni"
   ],
   [
    "објаснување",
    "explanation",
    "n",
    "objasnuvanje"
   ],
   [
    "состојки",
    "ingredients",
    "n",
    "sostojki"
   ],
   [
    "ладилник",
    "refrigerator",
    "n",
    "ladilnik"
   ],
   [
    "расипан",
    "broken, out of order",
    "adj",
    "rasipan"
   ],
   [
    "поправи",
    "to repair, fix",
    "v",
    "popravi"
   ],
   [
    "разговара",
    "to talk, converse",
    "v",
    "razgovara"
   ],
   [
    "подаде",
    "to hand, pass",
    "v",
    "podade"
   ],
   [
    "бибер",
    "pepper",
    "n",
    "biber"
   ],
   [
    "веднаш",
    "immediately",
    "adv",
    "vednaš"
   ],
   [
    "минатата недела",
    "last week",
    "phrase",
    "minatata nedela"
   ],
   [
    "ако може",
    "if possible",
    "phrase",
    "ako može"
   ],
   [
    "пари",
    "money",
    "n",
    "pari"
   ],
   [
    "купи",
    "to buy",
    "v",
    "kupi"
   ],
   [
    "господине",
    "sir (addressing someone)",
    "n",
    "gospodine"
   ]
  ],
  "grammar": {
   "title": "Formal and informal requests: Можеш ли, Можете ли, Би сакал",
   "summary": "The same request has a friend’s form and a formal one: Можеш ли да го појасниш тоа? (Can you clarify that?) but Можете ли да ни кажете кои се состојките? (Can you tell us what the ingredients are?)",
   "body": [
    "A request with **може** has two verbs, and both show the register. To a friend: **Можеш ли да го појасниш тоа?** (Can you clarify that?) To staff or a stranger: **Можете ли да ни кажете кои се состојките?** (Can you tell us what the ingredients are?)",
    "**Би сакал** (I would like) is softer than **сакам**. A man says **би сакал** and a woman says **би сакала**. Adding **ако може** softens a complaint further: **Би сакал објаснување, ако може.** (If possible, I would like an explanation.)",
    "A plain command is fine between friends: **Врати ми ја книгата.** (Give me back my book.) With a company, keep the **-те** ending after **да**: **Сакаме да ни ги вратите парите.** (We want our money back.)",
    "In these sentences the person comes first and the thing second: **ми ја**, **ни ги**, **ми го**. Compare **Може ли да те замолам да ми го подадеш биберот?** (May I trouble you to pass me the pepper?) It is very polite, but **те** and **подадеш** show that it is said to someone you call **ти**: polite wording and formal address are separate choices."
   ],
   "ex": [
    [
     "Можеш ли да го појасниш тоа?",
     "Možeš li da go pojasniš toa? — Can you clarify that? (informal)"
    ],
    [
     "Можете ли да ни кажете кои се состојките?",
     "Možete li da ni kažete koi se sostojkite? — Can you tell us what the ingredients are? (formal)"
    ],
    [
     "Би сакал објаснување, ако може.",
     "Bi sakal objasnuvanje, ako može. — If possible, I would like an explanation."
    ],
    [
     "Врати ми ја книгата.",
     "Vrati mi ja knigata. — Give me back my book. (informal)"
    ],
    [
     "Сакаме да ни ги вратите парите.",
     "Sakame da ni gi vratite parite. — We want our money back. (formal or plural)"
    ],
    [
     "Дајте ми да разговарам со Вашиот управник.",
     "Dajte mi da razgovaram so Vašiot upravnik. — Let me talk to your manager. (formal, firm)"
    ]
   ],
   "drills": [
    [
     "Ask a friend, using појасни: Can you clarify that?",
     [
      "Можеш ли да го појасниш тоа?"
     ]
    ],
    [
     "Ask a waiter: Can you tell us what the ingredients are?",
     [
      "Можете ли да ни кажете кои се состојките?"
     ]
    ],
    [
     "A man asks an office politely: I would like an explanation, if possible.",
     [
      "Би сакал објаснување, ако може."
     ]
    ],
    [
     "Tell a friend: Give me back my book.",
     [
      "Врати ми ја книгата."
     ]
    ],
    [
     "Complete the formal demand (We want you to give us back our money): Сакаме да ни ги ___ парите.",
     [
      "вратите"
     ]
    ],
    [
     "Say in Macedonian, starting with Расипан: My refrigerator is out of order.",
     [
      "Расипан ми е ладилникот."
     ]
    ]
   ],
   "mistake": [
    "Можете ли да ни кажеш кои се состојките?",
    "Можете ли да ни кажете кои се состојките?",
    "Both verbs must match: можете goes with кажете, можеш with кажеш."
   ]
  },
  "dialogue": {
   "title": "Расипан ми е ладилникот",
   "lines": [
    [
     "A",
     "Добар ден. Расипан ми е ладилникот. Би сакал објаснување, ако може.",
     "Dobar den. Rasipan mi e ladilnikot. Bi sakal objasnuvanje, ako može. — Good day. My refrigerator is out of order. I would like an explanation, if possible."
    ],
    [
     "B",
     "Добар ден. Кога го купивте?",
     "Dobar den. Koga go kupivte? — Good day. When did you buy it?"
    ],
    [
     "A",
     "Минатата недела. Можете ли да го поправите?",
     "Minatata nedela. Možete li da go popravite? — Last week. Can you repair it?"
    ],
    [
     "B",
     "Можеме, но не денес.",
     "Možeme, no ne denes. — We can, but not today."
    ],
    [
     "A",
     "Тогаш, Ве молам, вратете ми ги парите.",
     "Togaš, Ve molam, vratete mi gi parite. — Then please give me back my money."
    ],
    [
     "B",
     "Не можам да го направам тоа, господине.",
     "Ne možam da go napravam toa, gospodine. — I can't do that, sir."
    ],
    [
     "A",
     "Дајте ми да разговарам со Вашиот управник.",
     "Dajte mi da razgovaram so Vašiot upravnik. — Let me talk to your manager."
    ]
   ],
   "qs": [
    {
     "q": "What is broken?",
     "a": [
      "the refrigerator",
      "refrigerator",
      "the fridge",
      "fridge"
     ]
    },
    {
     "q": "When did A buy it?",
     "a": [
      "last week"
     ]
    },
    {
     "q": "Who does A ask to speak to?",
     "a": [
      "the manager",
      "manager"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal letter of complaint of 80–100 words to a shop: say what you bought, what went wrong, what you have already done and what you want.",
   "sub": "Вие forms throughout, би сакал/би сакала, a request with Можете ли, and a clear solution.",
   "use": [
    "објаснување",
    "веднаш",
    "минатата недела"
   ],
   "model": [
    "Добар ден. Ви пишувам бидејќи имам проблем со ладилникот што го купив кај вас минатата недела. Првиот ден сѐ беше во ред, но вчера ладилникот престана да работи. Ви се јавив двапати, но никој не ми одговори. Би сакала објаснување, ако може. Можете ли да го поправите ладилникот оваа недела? Ако не можете да го поправите, Ве молам вратете ми ги парите. Дома имам две мали деца и ладилникот ми треба веднаш. Можете да дојдете кај мене секој ден после пет часот. Ви благодарам и очекувам одговор. Марија",
    "Stays in the Вие register from the first line to the thanks, gives the facts in order and offers two solutions."
   ]
  },
  "situations": [
   {
    "prompt": "You are eating in a restaurant with your family and one of you has an allergy. Ask the waiter, whom you do not know, to tell you what the ingredients are.",
    "criteria": [
     "Uses Можете, not Можеш",
     "Uses кажете after да",
     "Asks about состојките"
    ],
    "model": [
     "Можете ли да ни кажете кои се состојките?",
     "Možete li da ni kažete koi se sostojkite? — Can you tell us what the ingredients are?"
    ],
    "evidence": [
     "Можете ли да си го приуштите?",
     "Možete li da si go priuštite? — Can you afford it?"
    ]
   },
   {
    "prompt": "A close friend explains a plan to you over coffee and you do not follow one point. Ask your friend to clarify it.",
    "criteria": [
     "Uses Можеш, not Можете",
     "Uses појасниш after да"
    ],
    "model": [
     "Можеш ли да го појасниш тоа?",
     "Možeš li da go pojasniš toa? — Can you clarify that?"
    ],
    "evidence": [
     "Можеш ли да ни го разјасниш тоа?",
     "Možeš li da ni go razjasniš toa? — Can you clarify that for us?"
    ]
   },
   {
    "prompt": "In a shop, an assistant you do not know refuses to solve your problem. Firmly but formally, ask to speak to the manager.",
    "criteria": [
     "Uses the formal command Дајте, not Дај",
     "Uses Вашиот, not твојот",
     "Asks to talk to the manager"
    ],
    "model": [
     "Дајте ми да разговарам со Вашиот управник.",
     "Dajte mi da razgovaram so Vašiot upravnik. — Let me talk to your manager."
    ],
    "evidence": [
     "Дајте им сѐ што имаме.",
     "Dajte im sè što imame. — Give them everything we’ve got."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Сигурно, мора да е, не може да е: drawing conclusions",
  "goal": "Say how sure you are about what is happening or what must have happened.",
  "can": [
   "Conclude about now with сигурно, мора да е and не може да е",
   "Conclude about the past with сигурно or најверојатно + -л form: Сигурно грешно сум разбрал.",
   "Keep a guess open with можеби: Можеби сум заспал."
  ],
  "words": [
   [
    "сигурно",
    "surely, must (be)",
    "adv",
    "sigurno"
   ],
   [
    "најверојатно",
    "most probably",
    "adv",
    "najverojatno"
   ],
   [
    "мора да е",
    "it must be",
    "phrase",
    "mora da e"
   ],
   [
    "не може да е",
    "it can't be",
    "phrase",
    "ne može da e"
   ],
   [
    "возбудливо",
    "exciting (neuter)",
    "adj",
    "vozbudlivo"
   ],
   [
    "предупредување",
    "warning",
    "n",
    "predupreduvanje"
   ],
   [
    "заспие",
    "to fall asleep",
    "v",
    "zaspie"
   ],
   [
    "грешно",
    "wrongly",
    "adv",
    "grešno"
   ],
   [
    "заклучена",
    "locked (feminine)",
    "adj",
    "zaklučena"
   ],
   [
    "светло",
    "light",
    "n",
    "svetlo"
   ],
   [
    "сосед",
    "neighbour",
    "n",
    "sosed"
   ],
   [
    "вклучи",
    "to turn on",
    "v",
    "vkluči"
   ],
   [
    "исклучи",
    "to turn off",
    "v",
    "iskluči"
   ],
   [
    "заборави",
    "to forget",
    "v",
    "zaboravi"
   ],
   [
    "разбере",
    "to understand",
    "v",
    "razbere"
   ]
  ],
  "grammar": {
   "title": "Deduction: сигурно, мора да, не може да",
   "summary": "сигурно turns a statement into a confident conclusion: Сигурно грешно сум разбрал. means “I must have misunderstood.”",
   "body": [
    "**Сигурно** often does the work of English “must”. The verb stays as it is: **Сигурно е предупредување.** (It must be a warning.)",
    "**Мора да** and **не може да** form a pair. The first says that only one conclusion is possible, the second rules it out: **Тоа мора да е многу возбудливо.** (That must be very exciting.) **Давид не може да е дома.** (David can’t be at home.)",
    "When you work out something past that you did not witness, use the -л form: **Том најверојатно отишол на лекар.** (Tom has probably gone to the doctor.) In the first person **сум** appears with it: **Сигурно грешно сум разбрал.** (I must have misunderstood.)",
    "**Можеби** (maybe) leaves the question open and fits both present and past: **Можеби се зафатени.** (Maybe they’re busy.) **Можеби сум заспал.** (Maybe I fell asleep.)"
   ],
   "ex": [
    [
     "Сигурно е предупредување.",
     "Sigurno e predupreduvanje. — It must be a warning."
    ],
    [
     "Тоа мора да е многу возбудливо.",
     "Toa mora da e mnogu vozbudlivo. — That must be very exciting."
    ],
    [
     "Давид не може да е дома.",
     "David ne može da e doma. — David can't be at home."
    ],
    [
     "Том најверојатно отишол на лекар.",
     "Tom najverojatno otišol na lekar. — Tom has probably gone to the doctor."
    ],
    [
     "Сигурно грешно сум разбрал.",
     "Sigurno grešno sum razbral. — I must have misunderstood."
    ],
    [
     "Можеби сум заспал.",
     "Možebi sum zaspal. — Maybe I fell asleep."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian with сигурно: It must be a warning.",
     [
      "Сигурно е предупредување."
     ]
    ],
    [
     "Say in Macedonian: David can’t be at home.",
     [
      "Давид не може да е дома."
     ]
    ],
    [
     "A man says, using сигурно: I must have misunderstood.",
     [
      "Сигурно грешно сум разбрал."
     ]
    ],
    [
     "Complete with the -л form of отиде (to go): Том најверојатно ___ на лекар.",
     [
      "отишол"
     ]
    ],
    [
     "A man says: Maybe I fell asleep.",
     [
      "Можеби сум заспал."
     ]
    ],
    [
     "Say in Macedonian: Maybe they’re busy.",
     [
      "Можеби се зафатени."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Каде е Давид?",
   "lines": [
    [
     "A",
     "Се јавив три пати. Давид не може да е дома.",
     "Se javiv tri pati. David ne može da e doma. — I called three times. David can't be at home."
    ],
    [
     "B",
     "Можеби спие.",
     "Možebi spie. — Maybe he's asleep."
    ],
    [
     "A",
     "Во пет часот попладне? Сигурно е на работа.",
     "Vo pet časot popladne? Sigurno e na rabota. — At five in the afternoon? He must be at work."
    ],
    [
     "B",
     "Не, денес е сабота. Најверојатно отишол на лекар.",
     "Ne, denes e sabota. Najverojatno otišol na lekar. — No, today is Saturday. He has most probably gone to the doctor."
    ],
    [
     "A",
     "На лекар во сабота? Тоа не може да е вистина.",
     "Na lekar vo sabota? Toa ne može da e vistina. — To the doctor on Saturday? That can't be true."
    ],
    [
     "B",
     "Тогаш сигурно грешно сум разбрал.",
     "Togaš sigurno grešno sum razbral. — Then I must have misunderstood."
    ]
   ],
   "qs": [
    {
     "q": "How many times did A call?",
     "a": [
      "three",
      "three times",
      "3"
     ]
    },
    {
     "q": "What does B finally admit?",
     "a": [
      "he must have misunderstood",
      "that he misunderstood",
      "he misunderstood"
     ]
    }
   ]
  },
  "text": {
   "title": "Заклучена врата",
   "kind": "Story",
   "paras": [
    [
     "Вратата беше заклучена, но светлото во кујната беше вклучено. Марија сигурно заборавила да го исклучи.",
     "Vratata beše zaklučena, no svetloto vo kujnata beše vklučeno. Marija sigurno zaboravila da go iskluči. — The door was locked, but the light in the kitchen was on. Marija must have forgotten to turn it off."
    ],
    [
     "Колата не беше пред куќата. Соседот мислеше дека Марија најверојатно отишла на лекар. Јас мислев дека мора да е на работа.",
     "Kolata ne beše pred kuḱata. Sosedot misleše deka Marija najverojatno otišla na lekar. Jas mislev deka mora da e na rabota. — The car was not in front of the house. The neighbour thought Marija had most probably gone to the doctor. I thought she must be at work."
    ],
    [
     "Потоа таа ми се јави. „Сигурно грешно си разбрал“, рече таа. „Јас сум во Охрид. Вечерата е утре!“",
     "Potoa taa mi se javi. „Sigurno grešno si razbral“, reče taa. „Jas sum vo Ohrid. Večerata e utre!“ — Then she called me. \"You must have misunderstood,\" she said. \"I'm in Ohrid. The dinner is tomorrow!\""
    ]
   ],
   "qs": [
    {
     "q": "What had Marija probably forgotten?",
     "a": [
      "to turn off the light",
      "the light",
      "to switch off the kitchen light"
     ]
    },
    {
     "q": "Where did the neighbour think she was?",
     "a": [
      "at the doctor’s",
      "the doctor",
      "she had gone to the doctor"
     ]
    },
    {
     "q": "Where was she really?",
     "a": [
      "in Ohrid",
      "Ohrid"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ми се спие, не ми се верува: impersonal feelings",
  "goal": "Say what you feel like doing, what you don’t feel like doing and what you can’t believe.",
  "can": [
   "Say Ми се одмора. (I feel like a rest.) and ask Ти се игра ли тенис?",
   "Say Не ми се верува дека … (I can’t believe that …)",
   "Say that someone is in no mood for something: не му беше до смеење"
  ],
  "words": [
   [
    "ми се спие",
    "I feel sleepy",
    "phrase",
    "mi se spie"
   ],
   [
    "ми се одмора",
    "I feel like a rest",
    "phrase",
    "mi se odmora"
   ],
   [
    "не ми се верува",
    "I can't believe it",
    "phrase",
    "ne mi se veruva"
   ],
   [
    "не ми е до",
    "I'm in no mood for",
    "phrase",
    "ne mi e do"
   ],
   [
    "дипломира",
    "to graduate",
    "v",
    "diplomira"
   ],
   [
    "математика",
    "mathematics",
    "n",
    "matematika"
   ],
   [
    "тенис",
    "tennis",
    "n",
    "tenis"
   ],
   [
    "смеење",
    "laughing, laughter",
    "n",
    "smeenje"
   ],
   [
    "напорен",
    "tiring, strenuous",
    "adj",
    "naporen"
   ],
   [
    "испит",
    "exam",
    "n",
    "ispit"
   ],
   [
    "одмор",
    "rest, holiday",
    "n",
    "odmor"
   ],
   [
    "учи",
    "to study, learn",
    "v",
    "uči"
   ]
  ],
  "grammar": {
   "title": "Feeling like it: ми се + verb, не ми е до",
   "summary": "The person is in the indirect form and the verb is in the third person: Ми се одмора. means “I feel like a rest.”",
   "body": [
    "To say what you feel like doing, Macedonian does not make “I” the subject. The person becomes **ми, ти, му, ѝ, ни, ви, им**, followed by **се** and a third-person verb: **Ми се одмора.** (I feel like a rest.)",
    "You can name the thing after the verb: **Ми се учи математика.** (I want to study maths.) For a question, put **ли** after the verb: **Ти се игра ли тенис попладнево?** (Do you feel like playing tennis this afternoon?)",
    "**Не** comes before the whole group: **Не ми се прави ништо.** (I don’t feel like doing anything.) The fixed phrase **не ми се верува** means “I can’t believe it” and takes **дека**: **Не ми се верува дека ќе дипломираш.** (I can’t believe you’re graduating.)",
    "**Не ми е до** + noun says that you are in no mood for something. With a name, use **на** and also **му**: **На Том не му беше до смеење.** (Tom didn’t feel much like laughing.)"
   ],
   "ex": [
    [
     "Ми се одмора.",
     "Mi se odmora. — I feel like a rest."
    ],
    [
     "Ми се учи математика.",
     "Mi se uči matematika. — I want to study math."
    ],
    [
     "Ти се игра ли тенис попладнево?",
     "Ti se igra li tenis popladnevo? — Do you feel like playing tennis this afternoon?"
    ],
    [
     "Не ми се прави ништо.",
     "Ne mi se pravi ništo. — I don't feel like doing anything."
    ],
    [
     "Не ми се верува дека ќе дипломираш.",
     "Ne mi se veruva deka ḱe diplomiraš. — I can't believe you're graduating."
    ],
    [
     "На Том не му беше до смеење.",
     "Na Tom ne mu beše do smeenje. — Tom didn't feel much like laughing."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian with ми се: I feel like a rest.",
     [
      "Ми се одмора."
     ]
    ],
    [
     "Ask a friend: Do you feel like playing tennis this afternoon?",
     [
      "Ти се игра ли тенис попладнево?"
     ]
    ],
    [
     "Say in Macedonian with ми се: I don’t feel like doing anything.",
     [
      "Не ми се прави ништо."
     ]
    ],
    [
     "Tell a friend: I can’t believe you’re graduating.",
     [
      "Не ми се верува дека ќе дипломираш."
     ]
    ],
    [
     "Complete with the short form for Tom: На Том не ___ беше до смеење.",
     [
      "му"
     ]
    ],
    [
     "Tell a friend with сигурно: You must be sleepy.",
     [
      "Сигурно ти се спие."
     ]
    ]
   ],
   "mistake": [
    "Јас се спие.",
    "Ми се спие.",
    "The person is not the subject here: use ми, not јас."
   ]
  },
  "dialogue": {
   "title": "После испитот",
   "lines": [
    [
     "A",
     "Сигурно ти се спие. Како беше испитот?",
     "Sigurno ti se spie. Kako beše ispitot? — You must be sleepy. How was the exam?"
    ],
    [
     "B",
     "Напорен. Сега не ми се прави ништо.",
     "Naporen. Sega ne mi se pravi ništo. — Tiring. Now I don't feel like doing anything."
    ],
    [
     "A",
     "Ти се игра ли тенис попладнево?",
     "Ti se igra li tenis popladnevo? — Do you feel like playing tennis this afternoon?"
    ],
    [
     "B",
     "Не, не ми е до тенис. Ми се одмора.",
     "Ne, ne mi e do tenis. Mi se odmora. — No, I'm not in the mood for tennis. I feel like a rest."
    ],
    [
     "A",
     "Не ми се верува дека ќе дипломираш.",
     "Ne mi se veruva deka ḱe diplomiraš. — I can't believe you're graduating."
    ],
    [
     "B",
     "И мене не ми се верува!",
     "I mene ne mi se veruva! — I can't believe it either!"
    ]
   ],
   "qs": [
    {
     "q": "What does A suggest?",
     "a": [
      "tennis",
      "playing tennis"
     ]
    },
    {
     "q": "What does B feel like doing?",
     "a": [
      "resting",
      "having a rest",
      "a rest"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Пушењето, знаењето: verbal nouns in -ње",
  "goal": "Talk about activities as topics and argue about habits and health.",
  "can": [
   "Turn a verb into a noun in -ње: чита → читање",
   "Use it as a subject with -то: Пушењето може да биде смртоносно.",
   "Use it after a preposition: Го бива за готвење."
  ],
  "words": [
   [
    "пушење",
    "smoking",
    "n",
    "pušenje"
   ],
   [
    "читање",
    "reading",
    "n",
    "čitanje"
   ],
   [
    "готвење",
    "cooking",
    "n",
    "gotvenje"
   ],
   [
    "пливање",
    "swimming",
    "n",
    "plivanje"
   ],
   [
    "спиење",
    "sleeping, sleep",
    "n",
    "spienje"
   ],
   [
    "пиење",
    "drinking",
    "n",
    "pienje"
   ],
   [
    "знаење",
    "knowledge",
    "n",
    "znaenje"
   ],
   [
    "подобрување",
    "improvement",
    "n",
    "podobruvanje"
   ],
   [
    "жалење",
    "complaining; regret",
    "n",
    "žalenje"
   ],
   [
    "движење",
    "movement, exercise",
    "n",
    "dviženje"
   ],
   [
    "смртоносно",
    "deadly, fatal (neuter)",
    "adj",
    "smrtonosno"
   ],
   [
    "влијае",
    "to influence, affect",
    "v",
    "vlijae"
   ],
   [
    "предизвика",
    "to cause",
    "v",
    "predizvika"
   ],
   [
    "здравје",
    "health",
    "n",
    "zdravje"
   ],
   [
    "навика",
    "habit",
    "n",
    "navika"
   ],
   [
    "бели дробови",
    "lungs",
    "n",
    "beli drobovi"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns: пушење, читање, знаење",
   "summary": "-ње makes a neuter noun from a verb: Пушењето може да биде смртоносно. means “Smoking may be fatal.”",
   "body": [
    "Macedonian names an activity with a noun in **-ње**: **чита → читање**, **готви → готвење**, **пуши → пушење**. These nouns are neuter, so the article is **-то**: **Знаењето е сила.** (Knowledge is power.)",
    "As the subject of a general statement, the verbal noun has the article in all these examples, where English has none: **Пушењето може да биде смртоносно.** (Smoking may be fatal.)",
    "An object can follow directly: **Читањето книги ми е хоби.** (Reading books is my hobby.) **Спиењето е подобро од пиењето лекови.** (Sleep is better than medicine.) You will also meet **на** before the object: **Мешањето на реченици е смешно.** (Sentence mixing is funny.)",
    "After a preposition the noun often stands without the article: **Го бива за готвење.** (He is good at cooking.) **Нема причина за жалење.** (There is no cause for complaint.)"
   ],
   "ex": [
    [
     "Пушењето може да биде смртоносно.",
     "Pušenjeto može da bide smrtonosno. — Smoking may be fatal."
    ],
    [
     "Знаењето е сила.",
     "Znaenjeto e sila. — Knowledge is power."
    ],
    [
     "Читањето книги ми е хоби.",
     "Čitanjeto knigi mi e hobi. — Reading books is my hobby."
    ],
    [
     "Спиењето е подобро од пиењето лекови.",
     "Spienjeto e podobro od pienjeto lekovi. — Sleep is better than medicine."
    ],
    [
     "Го бива за готвење.",
     "Go biva za gotvenje. — He is good at cooking."
    ],
    [
     "Нема причина за жалење.",
     "Nema pričina za žalenje. — There is no cause for complaint."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: Knowledge is power.",
     [
      "Знаењето е сила."
     ]
    ],
    [
     "Say in Macedonian: Reading books is my hobby.",
     [
      "Читањето книги ми е хоби.",
      "Читањето на книги ми е хоби."
     ]
    ],
    [
     "Complete with the noun from пуши, with the article: ___ може да биде смртоносно.",
     [
      "Пушењето"
     ]
    ],
    [
     "Complete with the noun from готви: Го бива за ___.",
     [
      "готвење"
     ]
    ],
    [
     "Say in Macedonian, starting with Нема: There is no cause for complaint.",
     [
      "Нема причина за жалење."
     ]
    ],
    [
     "Suggest with Ајде and the noun from плива: Let’s go swimming.",
     [
      "Ајде на пливање."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Нова навика",
   "lines": [
    [
     "A",
     "Ајде на пливање!",
     "Ajde na plivanje! — Let's go swimming!"
    ],
    [
     "B",
     "Не можам. Пушењето ми влијаеше на белите дробови.",
     "Ne možam. Pušenjeto mi vlijaeše na belite drobovi. — I can't. Smoking has affected my lungs."
    ],
    [
     "A",
     "Тогаш престани. Пушењето може да биде смртоносно.",
     "Togaš prestani. Pušenjeto može da bide smrtonosno. — Then stop. Smoking may be fatal."
    ],
    [
     "B",
     "Знам, но тоа ми е стара навика.",
     "Znam, no toa mi e stara navika. — I know, but it's an old habit of mine."
    ],
    [
     "A",
     "Имаш ли некое хоби?",
     "Imaš li nekoe hobi? — Do you have a hobby?"
    ],
    [
     "B",
     "Читањето книги ми е хоби. Добро, ќе пробам и со пливање.",
     "Čitanjeto knigi mi e hobi. Dobro, ḱe probam i so plivanje. — Reading books is my hobby. All right, I'll try swimming too."
    ]
   ],
   "qs": [
    {
     "q": "Why does B not want to swim at first?",
     "a": [
      "smoking has affected his lungs",
      "smoking",
      "his lungs",
      "because of smoking"
     ]
    },
    {
     "q": "What does B agree to try?",
     "a": [
      "swimming"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion text of 100–130 words: which everyday habits matter most for health, and why?",
   "sub": "At least four verbal nouns in -ње, one concession (точно е дека … но) and a conclusion.",
   "use": [
    "здравје",
    "навика",
    "подобрување"
   ],
   "model": [
    "За добро здравје многу се важни малите работи. Секоја навика влијае на нашиот живот. Пушењето може да предизвика тешки болести, а сепак многу луѓе сѐ уште пушат. Спиењето е исто толку важно колку и движењето. Ако човек не спие доволно, не може добро ни да работи, ни да учи. Готвењето дома е исто така добра навика, бидејќи знаеме што јадеме и ни требаат помалку пари. Точно е дека немаме секогаш време за готвење, но и едноставна храна може да биде многу добра. Јас го сакам пливањето и одам на базен секоја сабота. Пливањето ми помага да ги заборавам проблемите. Секако, не треба да менуваме сѐ одеднаш. Секој може да почне со една мала промена, бидејќи секогаш има простор за подобрување.",
    "Verbal nouns carry the argument (пушењето, спиењето, готвењето, пливањето), with one honest concession before the conclusion."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Веќе беше отишол: the past before the past",
  "goal": "Tell a story that moves back and forth in time, marking what had already happened.",
  "can": [
   "Form the pluperfect with бев/беше + -л form: Веќе беше отишол.",
   "Place го, ја, се before беше: Том го беше заборавил тоа.",
   "Use it in relative clauses: парите што Мери му ги беше понудила"
  ],
  "words": [
   [
    "беше отишол",
    "he had gone",
    "phrase",
    "beše otišol"
   ],
   [
    "се договори",
    "to agree, make an arrangement",
    "v",
    "se dogovori"
   ],
   [
    "се беше задржал",
    "it had been delayed (masculine)",
    "phrase",
    "se beše zadržal"
   ],
   [
    "понуди",
    "to offer",
    "v",
    "ponudi"
   ],
   [
    "прифати",
    "to accept",
    "v",
    "prifati"
   ],
   [
    "очекува",
    "to expect",
    "v",
    "očekuva"
   ],
   [
    "одошто",
    "than (before a clause)",
    "conj",
    "odošto"
   ],
   [
    "обрне внимание",
    "to pay attention",
    "phrase",
    "obrne vnimanie"
   ],
   [
    "легне",
    "to lie down, go to bed",
    "v",
    "legne"
   ],
   [
    "падне",
    "to fall",
    "v",
    "padne"
   ],
   [
    "говор",
    "speech",
    "n",
    "govor"
   ],
   [
    "подготви",
    "to prepare",
    "v",
    "podgotvi"
   ],
   [
    "се појави",
    "to appear",
    "v",
    "se pojavi"
   ],
   [
    "позабавно",
    "more fun",
    "adj",
    "pozabavno"
   ]
  ],
  "grammar": {
   "title": "The pluperfect: беше + -л form",
   "summary": "беше + -л form marks an event that was already over: Веќе беше отишол. means “He had already gone.”",
   "body": [
    "Macedonian builds “had done” from the past of **сум** (**бев, беше, бевме, бевте, беа**) and the -л form: **Веќе беше отишол.** (He had already gone.) **Бев паднал во водата.** (I had fallen into the water.)",
    "Short pronouns and **се** stand before the form of **сум**: **Том го беше заборавил тоа.** (Tom had forgotten it.) **Се бевме договориле.** (We had an agreement.) The -л form agrees with the subject: **отишол** for a man, **договориле** for several people.",
    "In a narrative the plain past moves the story forward, and the pluperfect steps back to the cause: **Затоа што автобусот се беше задржал, долго чекавме на дождот.** (Since the bus had been delayed, we had a long wait in the rain.)",
    "It is frequent in relative clauses, where the object is still doubled: **Том ги прифати парите што Мери му ги беше понудила.** (Tom accepted the money Mary had offered him.) It also follows **одошто** in comparisons: **Всушност беше многу позабавно одошто бев очекувал.** (It was actually a lot more fun than I had expected.)"
   ],
   "ex": [
    [
     "Веќе беше отишол.",
     "Veḱe beše otišol. — He had already gone."
    ],
    [
     "Том го беше заборавил тоа.",
     "Tom go beše zaboravil toa. — Tom had forgotten it."
    ],
    [
     "Се бевме договориле.",
     "Se bevme dogovorile. — We had an agreement."
    ],
    [
     "Затоа што автобусот се беше задржал, долго чекавме на дождот.",
     "Zatoa što avtobusot se beše zadržal, dolgo čekavme na doždot. — Since the bus had been delayed, we had a long wait in the rain."
    ],
    [
     "Том ги прифати парите што Мери му ги беше понудила.",
     "Tom gi prifati parite što Meri mu gi beše ponudila. — Tom accepted the money Mary had offered him."
    ],
    [
     "Всушност беше многу позабавно одошто бев очекувал.",
     "Vsušnost beše mnogu pozabavno odošto bev očekuval. — It was actually a lot more fun than I had expected."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: He had already gone.",
     [
      "Веќе беше отишол."
     ]
    ],
    [
     "Say in Macedonian: Tom had forgotten it.",
     [
      "Том го беше заборавил тоа."
     ]
    ],
    [
     "A man says: I had fallen into the water.",
     [
      "Бев паднал во водата."
     ]
    ],
    [
     "Complete with two words, using се договори (We had agreed): Се ___.",
     [
      "бевме договориле"
     ]
    ],
    [
     "Complete with the pluperfect of понуди, two words: Том ги прифати парите што Мери му ги ___.",
     [
      "беше понудила"
     ]
    ],
    [
     "Complete with one word (than): Беше многу позабавно ___ бев очекувал.",
     [
      "одошто"
     ]
    ]
   ],
   "mistake": [
    "Том беше го заборавил тоа.",
    "Том го беше заборавил тоа.",
    "The short pronoun goes before беше, not between беше and the -л form."
   ]
  },
  "dialogue": {
   "title": "На забавата",
   "lines": [
    [
     "A",
     "Зошто не дојде на забавата? Се бевме договориле!",
     "Zošto ne dojde na zabavata? Se bevme dogovorile! — Why didn't you come to the party? We had an agreement!"
    ],
    [
     "B",
     "Дојдов, но ти веќе беше отишол.",
     "Dojdov, no ti veḱe beše otišol. — I came, but you had already gone."
    ],
    [
     "A",
     "Во колку часот дојде?",
     "Vo kolku časot dojde? — What time did you come?"
    ],
    [
     "B",
     "Во единаесет. Не бев обрнал внимание на тоа колку е часот.",
     "Vo edinaeset. Ne bev obrnal vnimanie na toa kolku e časot. — At eleven. I hadn't paid attention to what time it was."
    ],
    [
     "A",
     "А говорот? Го слушна ли?",
     "A govorot? Go slušna li? — And the speech? Did you hear it?"
    ],
    [
     "B",
     "Не. Том беше подготвил говор, но го беше заборавил дома.",
     "Ne. Tom beše podgotvil govor, no go beše zaboravil doma. — No. Tom had prepared a speech, but he had left it at home."
    ],
    [
     "A",
     "Значи, ништо не си пропуштил.",
     "Znači, ništo ne si propuštil. — So you haven't missed anything."
    ]
   ],
   "qs": [
    {
     "q": "What had A already done when B arrived?",
     "a": [
      "left",
      "gone",
      "he had gone",
      "he had left"
     ]
    },
    {
     "q": "Where was Tom’s speech?",
     "a": [
      "at home",
      "home"
     ]
    }
   ]
  },
  "text": {
   "title": "Двајца на станицата",
   "kind": "Story",
   "paras": [
    [
     "Кога пристигнав на станицата, возот веќе беше отишол. Не бев обрнал внимание на тоа колку е часот.",
     "Koga pristignav na stanicata, vozot veḱe beše otišol. Ne bev obrnal vnimanie na toa kolku e časot. — When I arrived at the station, the train had already gone. I hadn't paid attention to what time it was."
    ],
    [
     "Со Марија се бевме договориле да се најдеме во Битола, но телефонот го бев заборавил дома. Седнав и почнав да го чекам следниот воз.",
     "So Marija se bevme dogovorile da se najdeme vo Bitola, no telefonot go bev zaboravil doma. Sednav i počnav da go čekam sledniot voz. — Marija and I had agreed to meet in Bitola, but I had forgotten my phone at home. I sat down and began to wait for the next train."
    ],
    [
     "После еден час, таа се појави на станицата. И таа го беше заборавила времето. Заедно отидовме на вечера, и беше многу позабавно одошто бев очекувал.",
     "Posle eden čas, taa se pojavi na stanicata. I taa go beše zaboravila vremeto. Zaedno otidovme na večera, i beše mnogu pozabavno odošto bev očekuval. — After an hour she appeared at the station. She too had forgotten the time. We went to dinner together, and it was a lot more fun than I had expected."
    ]
   ],
   "qs": [
    {
     "q": "Why did he miss the train?",
     "a": [
      "he hadn’t paid attention to the time",
      "he wasn’t paying attention to the time",
      "he did not notice the time"
     ]
    },
    {
     "q": "Where had they agreed to meet?",
     "a": [
      "in Bitola",
      "Bitola"
     ]
    },
    {
     "q": "Why had Marija not left either?",
     "a": [
      "she forgot the time too",
      "she had forgotten the time",
      "she was late too",
      "she missed the train too",
      "she was late"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Гледајќи, чекајќи: one sentence, two actions",
  "goal": "Join simultaneous actions, means and circumstances in one sentence with the -јќи form.",
  "can": [
   "Say how something was done: гледајќи филмови",
   "Add a negative circumstance: не сакајќи да каже ништо",
   "Attach a pronoun after the form: оставајќи го Џон сам"
  ],
  "words": [
   [
    "гледајќи",
    "(by) watching, looking",
    "v",
    "gledajḱi"
   ],
   [
    "чекајќи",
    "waiting",
    "v",
    "čekajḱi"
   ],
   [
    "оставајќи",
    "leaving (behind)",
    "v",
    "ostavajḱi"
   ],
   [
    "користејќи",
    "using",
    "v",
    "koristejḱi"
   ],
   [
    "сакајќи",
    "wanting",
    "v",
    "sakajḱi"
   ],
   [
    "можејќи",
    "being able",
    "v",
    "možejḱi"
   ],
   [
    "вклучувајќи",
    "including",
    "v",
    "vklučuvajḱi"
   ],
   [
    "имајќи предвид",
    "bearing in mind",
    "phrase",
    "imajḱi predvid"
   ],
   [
    "таван",
    "ceiling",
    "n",
    "tavan"
   ],
   [
    "под",
    "floor",
    "n",
    "pod"
   ],
   [
    "дупка",
    "hole",
    "n",
    "dupka"
   ],
   [
    "лопата",
    "shovel",
    "n",
    "lopata"
   ],
   [
    "ископа",
    "to dig (out)",
    "v",
    "iskopa"
   ],
   [
    "зјапа",
    "to stare, gape",
    "v",
    "zjapa"
   ]
  ],
  "grammar": {
   "title": "The verbal adverb in -јќи",
   "summary": "-јќи adds a second action to the main verb: Научив многу француски гледајќи филмови на француски. means “I’ve learned a lot of French by watching movies in French.”",
   "body": [
    "The form in **-јќи** never changes for person or number. It tells you how, or while doing what, the subject acts: **Научив многу француски гледајќи филмови на француски.** (I’ve learned a lot of French by watching movies in French.)",
    "Verbs in **-а** give **-ајќи** (**гледа → гледајќи**, **чека → чекајќи**). Verbs in **-и** change the vowel to **-е-**: **користи → користејќи**, as in **Ископа дупка користејќи лопата.** (He dug a hole using a shovel.)",
    "Pronouns normally stand before a Macedonian verb, but they follow this form: **Том и Мери излегоа од собата, оставајќи го Џон сам.** (Tom and Mary walked out of the room, leaving John alone.) The doubling of the definite object stays.",
    "**Не** goes in front: **Том зјапаше во подот, не сакајќи да каже ништо.** (Tom stared at the floor, not wanting to say anything.) In all these examples the person behind the -јќи form is the subject of the main verb. If the second action has another subject, use a clause with **додека** or **кога**."
   ],
   "ex": [
    [
     "Не можам веќе да седам тука чекајќи.",
     "Ne možam veḱe da sedam tuka čekajḱi. — I can't sit around waiting any longer."
    ],
    [
     "Научив многу француски гледајќи филмови на француски.",
     "Naučiv mnogu francuski gledajḱi filmovi na francuski. — I've learned a lot of French by watching movies in French."
    ],
    [
     "Ископа дупка користејќи лопата.",
     "Iskopa dupka koristejḱi lopata. — He dug a hole using a shovel."
    ],
    [
     "Том и Мери излегоа од собата, оставајќи го Џон сам.",
     "Tom i Meri izlegoa od sobata, ostavajḱi go Džon sam. — Tom and Mary walked out of the room, leaving John alone."
    ],
    [
     "Том зјапаше во подот, не сакајќи да каже ништо.",
     "Tom zjapaše vo podot, ne sakajḱi da kaže ništo. — Tom stared at the floor, not wanting to say anything."
    ],
    [
     "Том ѕуреше во таванот, не можејќи да заспие.",
     "Tom dzureše vo tavanot, ne možejḱi da zaspie. — Tom stared at the ceiling, unable to sleep."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: I can’t sit here waiting any longer.",
     [
      "Не можам веќе да седам тука чекајќи."
     ]
    ],
    [
     "Complete with the -јќи form of гледа: Научив многу француски ___ филмови на француски.",
     [
      "гледајќи"
     ]
    ],
    [
     "Complete with the -јќи form of користи: Ископа дупка ___ лопата.",
     [
      "користејќи"
     ]
    ],
    [
     "Complete with two words (leaving him, John): Том и Мери излегоа од собата, ___ Џон сам.",
     [
      "оставајќи го"
     ]
    ],
    [
     "Complete with two words (not wanting): Том зјапаше во подот, ___ да каже ништо.",
     [
      "не сакајќи"
     ]
    ]
   ],
   "mistake": [
    "Том и Мери излегоа од собата, го оставајќи Џон сам.",
    "Том и Мери излегоа од собата, оставајќи го Џон сам.",
    "Short pronouns follow the -јќи form."
   ]
  },
  "dialogue": {
   "title": "Како научи француски?",
   "lines": [
    [
     "A",
     "Како научи толку добро француски?",
     "Kako nauči tolku dobro francuski? — How did you learn French so well?"
    ],
    [
     "B",
     "Научив многу гледајќи филмови на француски.",
     "Naučiv mnogu gledajḱi filmovi na francuski. — I learned a lot by watching movies in French."
    ],
    [
     "A",
     "Без учител?",
     "Bez učitel? — Without a teacher?"
    ],
    [
     "B",
     "Имав учител, но најмногу научив слушајќи и зборувајќи.",
     "Imav učitel, no najmnogu naučiv slušajḱi i zboruvajḱi. — I had a teacher, but I learned most by listening and speaking."
    ],
    [
     "A",
     "Јас секогаш чекам некој да ми помогне.",
     "Jas sekogaš čekam nekoj da mi pomogne. — I always wait for someone to help me."
    ],
    [
     "B",
     "Не можеш само да седиш чекајќи. Почни денес!",
     "Ne možeš samo da sediš čekajḱi. Počni denes! — You can't just sit waiting. Start today!"
    ],
    [
     "A",
     "Добро. Вечерва ќе гледам филм, не користејќи речник.",
     "Dobro. Večerva ḱe gledam film, ne koristejḱi rečnik. — All right. Tonight I'll watch a film without using a dictionary."
    ]
   ],
   "qs": [
    {
     "q": "How did B learn a lot of French?",
     "a": [
      "by watching films",
      "watching movies",
      "by watching movies in French",
      "watching films in French"
     ]
    },
    {
     "q": "What will A not use tonight?",
     "a": [
      "a dictionary",
      "dictionary"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Златно срце, низ прсти: idioms in use",
  "goal": "Understand and use common Macedonian idioms, and judge where they fit.",
  "can": [
   "Describe people: има златно срце, плукнат на татко му",
   "Describe reactions: му пукна филмот, не им е гајле",
   "Turn something down flatly: не доаѓа во обѕир"
  ],
  "words": [
   [
    "прогледај му низ прсти",
    "cut him some slack, turn a blind eye",
    "phrase",
    "progledaj mu niz prsti"
   ],
   [
    "златно срце",
    "a heart of gold",
    "phrase",
    "zlatno srce"
   ],
   [
    "му пукна филмот",
    "he lost his temper",
    "phrase",
    "mu pukna filmot"
   ],
   [
    "плукнат на",
    "the spitting image of",
    "phrase",
    "pluknat na"
   ],
   [
    "гајле",
    "care, worry (colloquial)",
    "n",
    "gajle"
   ],
   [
    "не ми е гајле",
    "I don't care",
    "phrase",
    "ne mi e gajle"
   ],
   [
    "излезе на крај со",
    "to handle, cope with",
    "phrase",
    "izleze na kraj so"
   ],
   [
    "не доаѓа во обѕир",
    "it is out of the question",
    "phrase",
    "ne doaǵa vo obdzir"
   ],
   [
    "врие од",
    "to be teeming with",
    "phrase",
    "vrie od"
   ],
   [
    "трпение",
    "patience",
    "n",
    "trpenie"
   ],
   [
    "доблест",
    "virtue",
    "n",
    "doblest"
   ],
   [
    "поседува",
    "to possess",
    "v",
    "poseduva"
   ],
   [
    "правење",
    "doing, making",
    "n",
    "pravenje"
   ]
  ],
  "grammar": {
   "title": "Idioms and their grammar: the person in the indirect form",
   "summary": "Many idioms put the person in the indirect form: На Том му пукна филмот. means “Tom lost his temper” (literally, “the film snapped on Tom”).",
   "body": [
    "In several idioms the person affected is not the subject. He or she appears with **на** and **му, ѝ, им**: **На Том му пукна филмот.** (Tom lost his temper.) **На Том и Мери не им е гајле.** (Tom and Mary just don’t care.) The subject of the first sentence is **филмот**.",
    "**Прогледај му низ прсти** (“look at him through your fingers”) also takes the person in the indirect form, with **му** after the command form: **Прогледај му на Том низ прсти.** (Cut Tom some slack.)",
    "Others behave like ordinary verbs or adjectives. **Има** takes an object: **Татко ми има златно срце.** (My father has a heart of gold.) **Плукнат** agrees with the person and takes **на**: **Том беше плукнат на татко му.** (Tom looked just like his father.)",
    "Mind the register. **Гајле** and **му пукна филмот** belong to conversation. **Не доаѓа во обѕир** is firm but works in any setting: **Правењето таква услуга не доаѓа во обѕир.** (Granting that favor is out of the question.)"
   ],
   "ex": [
    [
     "На Том му пукна филмот.",
     "Na Tom mu pukna filmot. — Tom lost his temper."
    ],
    [
     "На Том и Мери не им е гајле.",
     "Na Tom i Meri ne im e gajle. — Tom and Mary just don't care."
    ],
    [
     "Прогледај му на Том низ прсти.",
     "Progledaj mu na Tom niz prsti. — Cut Tom some slack."
    ],
    [
     "Татко ми има златно срце.",
     "Tatko mi ima zlatno srce. — My father has a heart of gold."
    ],
    [
     "Том беше плукнат на татко му.",
     "Tom beše pluknat na tatko mu. — Tom looked just like his father."
    ],
    [
     "Правењето таква услуга не доаѓа во обѕир.",
     "Pravenjeto takva usluga ne doaǵa vo obdzir. — Granting that favor is out of the question."
    ]
   ],
   "drills": [
    [
     "Use an idiom with срце: My father has a heart of gold.",
     [
      "Татко ми има златно срце."
     ]
    ],
    [
     "Use the idiom with филм: Tom lost his temper.",
     [
      "На Том му пукна филмот."
     ]
    ],
    [
     "Tell a friend, using прсти: Cut Tom some slack.",
     [
      "Прогледај му на Том низ прсти."
     ]
    ],
    [
     "Complete with the short form for two people: На Том и Мери не ___ е гајле.",
     [
      "им"
     ]
    ],
    [
     "Complete with two words (the spitting image of): Том беше ___ татко му.",
     [
      "плукнат на"
     ]
    ],
    [
     "Say in Macedonian: Patience is a virtue.",
     [
      "Трпението е доблест."
     ]
    ]
   ],
   "mistake": [
    "Том му пукна филмот.",
    "На Том му пукна филмот.",
    "The film is the subject; the person needs на as well as му."
   ]
  },
  "dialogue": {
   "title": "Прогледај му низ прсти",
   "lines": [
    [
     "A",
     "Том пак задоцни. Ми пукна филмот!",
     "Tom pak zadocni. Mi pukna filmot! — Tom was late again. I lost my temper!"
    ],
    [
     "B",
     "Прогледај му низ прсти. Тој има златно срце.",
     "Progledaj mu niz prsti. Toj ima zlatno srce. — Cut him some slack. He has a heart of gold."
    ],
    [
     "A",
     "Не му е гајле за работата.",
     "Ne mu e gajle za rabotata. — He doesn't care about the work."
    ],
    [
     "B",
     "Не е така. Трпението е доблест.",
     "Ne e taka. Trpenieto e doblest. — That's not so. Patience is a virtue."
    ],
    [
     "A",
     "Доблест којашто јас не ја поседувам.",
     "Doblest kojašto jas ne ja poseduvam. — A virtue that I don't possess."
    ],
    [
     "B",
     "Дај јас да излезам на крај со Том.",
     "Daj jas da izlezam na kraj so Tom. — Let me handle Tom."
    ],
    [
     "A",
     "Не доаѓа во обѕир. Ќе зборувам со него утре.",
     "Ne doaǵa vo obdzir. Ḱe zboruvam so nego utre. — Out of the question. I'll talk to him tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Why is A angry?",
     "a": [
      "Tom was late again",
      "Tom was late"
     ]
    },
    {
     "q": "What does B say about Tom’s character?",
     "a": [
      "he has a heart of gold",
      "heart of gold"
     ]
    },
    {
     "q": "Does A accept B’s offer?",
     "a": [
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Токму, не само што … туку и: emphasis in argument",
  "goal": "Put the weight of a sentence where your argument needs it.",
  "can": [
   "Single out a person: Јас сум тој што греши.",
   "Add a stronger point: не само што … туку и",
   "Correct a wrong reason: не затоа што …, туку затоа што …"
  ],
  "words": [
   [
    "токму",
    "exactly, precisely",
    "adv",
    "tokmu"
   ],
   [
    "спротивното",
    "the opposite",
    "n",
    "sprotivnoto"
   ],
   [
    "не само што",
    "not only (before a clause)",
    "phrase",
    "ne samo što"
   ],
   [
    "туку",
    "but rather",
    "conj",
    "tuku"
   ],
   [
    "оној што",
    "the one who",
    "phrase",
    "onoj što"
   ],
   [
    "казна",
    "fine; punishment",
    "n",
    "kazna"
   ],
   [
    "отштета",
    "damages, compensation",
    "n",
    "otšteta"
   ],
   [
    "примораа",
    "they forced",
    "v",
    "primoraa"
   ],
   [
    "присуствува",
    "to attend",
    "v",
    "prisustvuva"
   ],
   [
    "интересира",
    "to interest",
    "v",
    "interesíra"
   ],
   [
    "се труди",
    "to try hard, make an effort",
    "v",
    "se trudi"
   ],
   [
    "садови",
    "dishes",
    "n",
    "sadovi"
   ],
   [
    "важното",
    "the important thing",
    "n",
    "važnoto"
   ],
   [
    "дури и",
    "even",
    "phrase",
    "duri i"
   ]
  ],
  "grammar": {
   "title": "Emphasis: тој што, токму, не само што … туку и",
   "summary": "Јас сум тој што … picks out the person: Јас сум тој што греши. means “It’s me that’s wrong.”",
   "body": [
    "To single someone out, use **сум** + **тој што** or **оној што/којшто**: **Јас сум тој што греши.** (It’s me that’s wrong.) **Том беше оној којшто го скрши прозорецот вчера.** (It was Tom that broke the window yesterday.) In these sentences the verb after **што** is in the third person, even after **јас**. A woman says **таа што** or **онаа што**.",
    "**Токму** stands directly before the word it stresses: **Токму спротивното е вистината.** (The very opposite is the truth.)",
    "**Не само што … туку и** adds a second, stronger point: **Не само што му напишаа казна туку и го примораа да плати отштета.** (He wasn’t only fined, he also had to pay for damages.)",
    "**Туку** replaces what you have just denied, where **но** would merely add a contrast: **Не присуствувам почесто, не затоа што не ме интересира, туку затоа што не наоѓам време.** (I don’t attend more often, not because I’m not interested, but because I can’t find the time.)"
   ],
   "ex": [
    [
     "Јас сум тој што греши.",
     "Jas sum toj što greši. — It's me that's wrong."
    ],
    [
     "Том беше оној којшто го скрши прозорецот вчера.",
     "Tom beše onoj kojšto go skrši prozorecot včera. — It was Tom that broke the window yesterday."
    ],
    [
     "Токму спротивното е вистината.",
     "Tokmu sprotivnoto e vistinata. — The very opposite is the truth."
    ],
    [
     "Не само што му напишаа казна туку и го примораа да плати отштета.",
     "Ne samo što mu napišaa kazna tuku i go primoraa da plati otšteta. — He wasn't only fined, he also had to pay for damages."
    ],
    [
     "Не присуствувам почесто, не затоа што не ме интересира, туку затоа што не наоѓам време.",
     "Ne prisustvuvam počesto, ne zatoa što ne me interesira, tuku zatoa što ne naoǵam vreme. — I don't attend more often, not because I'm not interested, but because I can't find the time."
    ],
    [
     "Важното е тоа што се трудиш.",
     "Važnoto e toa što se trudiš. — What's important is that you're trying."
    ]
   ],
   "drills": [
    [
     "A man says, using тој што: It’s me that’s wrong.",
     [
      "Јас сум тој што греши."
     ]
    ],
    [
     "Say in Macedonian with токму: The very opposite is the truth.",
     [
      "Токму спротивното е вистината."
     ]
    ],
    [
     "Tell a friend, starting with Важното: What’s important is that you’re trying.",
     [
      "Важното е тоа што се трудиш."
     ]
    ],
    [
     "Complete with one word (but rather): Не затоа што не ме интересира, ___ затоа што не наоѓам време.",
     [
      "туку"
     ]
    ],
    [
     "A man says, using оној што: I’m the one who always washes the dishes.",
     [
      "Јас сум оној што секогаш ги мие садовите."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Кој ги мие садовите?",
   "lines": [
    [
     "A",
     "Ти никогаш не помагаш дома.",
     "Ti nikogaš ne pomagaš doma. — You never help at home."
    ],
    [
     "B",
     "Токму спротивното е вистината! Јас сум оној што секогаш ги мие садовите.",
     "Tokmu sprotivnoto e vistinata! Jas sum onoj što sekogaš gi mie sadovite. — The very opposite is the truth! I'm the one who always washes the dishes."
    ],
    [
     "A",
     "А кој готви?",
     "A koj gotvi? — And who cooks?"
    ],
    [
     "B",
     "Не само што ги мијам садовите, туку и готвам.",
     "Ne samo što gi mijam sadovite, tuku i gotvam. — Not only do I wash the dishes, I also cook."
    ],
    [
     "A",
     "Вчера не готвеше.",
     "Včera ne gotveše. — You didn't cook yesterday."
    ],
    [
     "B",
     "Не затоа што не сакав, туку затоа што немав време.",
     "Ne zatoa što ne sakav, tuku zatoa što nemav vreme. — Not because I didn't want to, but because I didn't have time."
    ],
    [
     "A",
     "Добро, јас сум таа што греши.",
     "Dobro, jas sum taa što greši. — All right, I'm the one who's wrong."
    ]
   ],
   "qs": [
    {
     "q": "What does B say he always does?",
     "a": [
      "wash the dishes",
      "washes the dishes",
      "the dishes"
     ]
    },
    {
     "q": "Why didn’t B cook yesterday?",
     "a": [
      "he didn’t have time",
      "no time",
      "he had no time"
     ]
    },
    {
     "q": "Who admits being wrong?",
     "a": [
      "A",
      "the woman"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an argument of 120–150 words against a claim people often make (for example, “young people no longer read”). Answer the claim, correct the wrong reason and close with what matters.",
   "sub": "токму, не само што … туку и, one не затоа што … туку затоа што, a concession and a conclusion.",
   "use": [
    "токму",
    "туку",
    "спротивното"
   ],
   "model": [
    "Често слушам дека младите луѓе веќе не читаат. Според мене, токму спротивното е вистината. Тие читаат секој ден, но не секогаш книги, туку пораки, весници и текстови на компјутер. Не само што читаат, туку и пишуваат многу. Точно е дека една голема книга бара време и трпение. Меѓутоа, многу млади не читаат книги не затоа што не ги интересира, туку затоа што никој не им покажал зошто се важни. Училиштето е местото каде што тоа може да се промени. Учителот не треба само да прашува, туку и да зборува со децата за тоа што го читаат. Дури и една добра книга може да биде почеток. Накратко, младите не се тие што ги заборавиле книгите. Можеби ние сме ги заборавиле нив. Важното е да се трудиме и да читаме заедно со нив.",
    "Rejects the claim with токму, corrects the reason with не затоа што … туку затоа што, and ends on важното е."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Порасна за 8 проценти: describing data and trends",
  "goal": "Report figures precisely: size, share, range and change.",
  "can": [
   "Give a change with за: порасна за 8 проценти",
   "Give a range with се движи од … до",
   "Comment on a figure with над, најмалку and дури"
  ],
  "words": [
   [
    "процент",
    "percent",
    "n",
    "procent"
   ],
   [
    "милион",
    "million",
    "n",
    "milion"
   ],
   [
    "говорители",
    "speakers (of a language)",
    "n",
    "govoriteli"
   ],
   [
    "процените",
    "the estimates",
    "n",
    "procenite"
   ],
   [
    "се движи од",
    "to range from",
    "phrase",
    "se dviži od"
   ],
   [
    "порасна",
    "it grew, rose",
    "v",
    "porasna"
   ],
   [
    "се зголеми",
    "to increase",
    "v",
    "se zgolemi"
   ],
   [
    "се намали",
    "to decrease",
    "v",
    "se namali"
   ],
   [
    "најмалку",
    "at least",
    "adv",
    "najmalku"
   ],
   [
    "над",
    "over, above",
    "prep",
    "nad"
   ],
   [
    "дури",
    "as many as, even",
    "adv",
    "duri"
   ],
   [
    "популација",
    "population (formal)",
    "n",
    "populacija"
   ],
   [
    "население",
    "population, inhabitants",
    "n",
    "naselenie"
   ],
   [
    "потекнува",
    "to originate, come from",
    "v",
    "poteknuva"
   ],
   [
    "смртен случај",
    "death, fatality",
    "phrase",
    "smrten slučaj"
   ],
   [
    "економски",
    "economic",
    "adj",
    "ekonomski"
   ]
  ],
  "grammar": {
   "title": "Figures and change: порасна за, се движи од … до",
   "summary": "за gives the size of a change: Економската големина на Кина порасна за 90 пати. means “China’s economic size has grown by 90 times.”",
   "body": [
    "The size of a change follows **за**: **Оттогаш, економската големина на Кина порасна за 90 пати.** (Since then, China’s economic size has grown by 90 times.) The same **за** serves for percentages, as in the poll report **порасна за 8 проценти** (grew by 8 per cent).",
    "**Се движи од … до** gives a range, and **дури** marks a figure as surprisingly high: **Процените се движат од 340 до 500 милиони говорители, а дури 800 милиони луѓе го разбираат јазикот.** (Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language.)",
    "**Над** (over), **околу** (about) and **најмалку** (at least) stand straight before the number: **Популацијата на Ватикан е околу 800 луѓе.** (Vatican City’s population is around 800.)",
    "Forecasts use the impersonal **се очекува да**: **Бројот на смртни случаи е најмалку 15, број што се очекува да се зголеми.** (The death toll is at least 15, a figure which is expected to rise.) A share is followed by **од**: **20 проценти од водата** (20 percent of the water)."
   ],
   "ex": [
    [
     "Оттогаш, економската големина на Кина порасна за 90 пати.",
     "Ottogaš, ekonomskata golemina na Kina porasna za 90 pati. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "Процените се движат од 340 до 500 милиони говорители, а дури 800 милиони луѓе го разбираат јазикот.",
     "Procenite se dvižat od 340 do 500 milioni govoriteli, a duri 800 milioni luǵe go razbiraat jazikot. — Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language."
    ],
    [
     "Популацијата на Ватикан е околу 800 луѓе.",
     "Populacijata na Vatikan e okolu 800 luǵe. — Vatican City's population is around 800."
    ],
    [
     "Бројот на смртни случаи е најмалку 15, број што се очекува да се зголеми.",
     "Brojot na smrtni slučai e najmalku 15, broj što se očekuva da se zgolemi. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Цели 20 проценти од водата што се слева од реките низ светот во океаните потекнува од Амазон.",
     "Celi 20 procenti od vodata što se sleva od rekite niz svetot vo okeanite poteknuva od Amazon. — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ],
    [
     "Светот има над 5000 различни јазици, меѓу кои над дваесет со над 50 милиони говорители.",
     "Svetot ima nad 5000 različni jazici, meǵu koi nad dvaeset so nad 50 milioni govoriteli. — The world has over 5,000 different languages, including more than twenty with 50 million or more speakers."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian, using популација: The population of the Vatican is about 800 people.",
     [
      "Популацијата на Ватикан е околу 800 луѓе."
     ]
    ],
    [
     "Complete with one word (by): Економската големина на Кина порасна ___ 90 пати.",
     [
      "за"
     ]
    ],
    [
     "Complete with one word (at least): Бројот на смртни случаи е ___ 15.",
     [
      "најмалку"
     ]
    ],
    [
     "Complete with one word (as many as): ___ 800 милиони луѓе го разбираат јазикот.",
     [
      "Дури"
     ]
    ],
    [
     "Complete with two words (range): Процените ___ од 340 до 500 милиони говорители.",
     [
      "се движат"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Бројките",
   "lines": [
    [
     "A",
     "Колку јазици има светот?",
     "Kolku jazici ima svetot? — How many languages does the world have?"
    ],
    [
     "B",
     "Над 5000. Над дваесет од нив имаат над 50 милиони говорители.",
     "Nad 5000. Nad dvaeset od niv imaat nad 50 milioni govoriteli. — Over 5,000. More than twenty of them have over 50 million speakers."
    ],
    [
     "A",
     "А бројот на јазици, се зголемува или се намалува?",
     "A brojot na jazici, se zgolemuva ili se namaluva? — And the number of languages, is it increasing or decreasing?"
    ],
    [
     "B",
     "Мислам дека се намалува.",
     "Mislam deka se namaluva. — I think it's decreasing."
    ],
    [
     "A",
     "Колку луѓе живеат во Ватикан?",
     "Kolku luǵe živeat vo Vatikan? — How many people live in the Vatican?"
    ],
    [
     "B",
     "Популацијата на Ватикан е околу 800 луѓе.",
     "Populacijata na Vatikan e okolu 800 luǵe. — Vatican City's population is around 800."
    ]
   ],
   "qs": [
    {
     "q": "How many languages does B say the world has?",
     "a": [
      "over 5000",
      "more than 5000",
      "over 5,000"
     ]
    },
    {
     "q": "How many people live in the Vatican, roughly?",
     "a": [
      "800",
      "about 800",
      "around 800"
     ]
    }
   ]
  },
  "text": {
   "title": "Еден мал град",
   "kind": "Article",
   "paras": [
    [
     "Во еден мал град живеат околу 5000 луѓе. Пред десет години, населението беше многу поголемо.",
     "Vo eden mal grad živeat okolu 5000 luǵe. Pred deset godini, naselenieto beše mnogu pogolemo. — About 5,000 people live in a small town. Ten years ago, the population was much larger."
    ],
    [
     "Во последните три години, бројот на деца во училиштето се намали за 20 проценти. Во исто време, бројот на туристи порасна, и сега се движи од 800 до 900 луѓе секоја недела.",
     "Vo poslednite tri godini, brojot na deca vo učilišteto se namali za 20 procenti. Vo isto vreme, brojot na turisti porasna, i sega se dviži od 800 do 900 luǵe sekoja nedela. — In the last three years, the number of children at the school fell by 20 percent. At the same time, the number of tourists rose, and now ranges from 800 to 900 people every week."
    ],
    [
     "Се очекува бројот на туристи пак да се зголеми. Прашањето е дали тоа е доволно за младите да останат.",
     "Se očekuva brojot na turisti pak da se zgolemi. Prašanjeto e dali toa e dovolno za mladite da ostanat. — The number of tourists is expected to increase again. The question is whether that is enough for the young people to stay."
    ]
   ],
   "qs": [
    {
     "q": "By how much did the number of schoolchildren fall?",
     "a": [
      "20 percent",
      "by 20 percent",
      "20%"
     ]
    },
    {
     "q": "What is the weekly range of tourists?",
     "a": [
      "800 to 900",
      "from 800 to 900",
      "800–900"
     ]
    },
    {
     "q": "What question does the article end with?",
     "a": [
      "whether it is enough for young people to stay",
      "whether the young will stay",
      "will young people stay"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "При што, со што, чија: linking long sentences",
  "goal": "Read and build long formal sentences in which a second clause comments on the first.",
  "can": [
   "Add an accompanying detail with при што",
   "Add a result with со што",
   "Link a possession with чиј, чија, чие"
  ],
  "words": [
   [
    "при што",
    "whereby, with (a further detail)",
    "conj",
    "pri što"
   ],
   [
    "со што",
    "thereby, and so",
    "conj",
    "so što"
   ],
   [
    "чија",
    "whose (feminine)",
    "pron",
    "čija"
   ],
   [
    "чие",
    "whose (neuter)",
    "pron",
    "čie"
   ],
   [
    "тврдина",
    "fortress",
    "n",
    "tvrdina"
   ],
   [
    "пожар",
    "fire (blaze)",
    "n",
    "požar"
   ],
   [
    "заштитена",
    "protected (feminine)",
    "adj",
    "zaštitena"
   ],
   [
    "атракција",
    "attraction",
    "n",
    "atrakcija"
   ],
   [
    "вредност",
    "value",
    "n",
    "vrednost"
   ],
   [
    "валута",
    "currency",
    "n",
    "valuta"
   ],
   [
    "еднаква",
    "equal (feminine)",
    "adj",
    "ednakva"
   ],
   [
    "моќ",
    "power",
    "n",
    "moḱ"
   ],
   [
    "широка",
    "wide (feminine)",
    "adj",
    "široka"
   ],
   [
    "река",
    "river",
    "n",
    "reka"
   ],
   [
    "и понатаму",
    "still, as before",
    "phrase",
    "i ponatamu"
   ]
  ],
  "grammar": {
   "title": "Linking clauses: при што, со што, чиј",
   "summary": "при што adds a detail to a whole clause: Амазон е и најшироката река на Земјата, при што на некои места е широка и по шест милји. (The Amazon is also the widest river on Earth, at times six miles wide.)",
   "body": [
    "**При што** refers to the whole clause before it and adds a detail or a circumstance: **Амазон е и најшироката река на Земјата, при што на некои места е широка и по шест милји.** (The Amazon is also the widest river on Earth, at times six miles wide.) English often uses “with” or an -ing form here.",
    "**Со што** adds what follows from the first clause: **По пожарот, тврдината била реставрирана и заштитена со што и понатаму е една од највосхитувачките атракции на Бутан.** (After the fire, the fortress was preserved and protected, remaining one of Bhutan’s most sensational attractions.)",
    "**Чиј** (whose) agrees with the thing possessed, not with the owner. **Вредност** is feminine, so you read **валута …, чија вредност е еднаква на** (a currency whose value is equal to). **Прашање** is neuter, so you read **војна чие главно прашање беше** (a war whose main issue was).",
    "You also meet this word in plain questions: **Чија вина е тоа?** (Whose fault is that?) **Чие пиво е ова?** (Whose beer is this?) The agreement is the same; only the long sentence is formal."
   ],
   "ex": [
    [
     "Амазон е и најшироката река на Земјата, при што на некои места е широка и по шест милји.",
     "Amazon e i najširokata reka na Zemjata, pri što na nekoi mesta e široka i po šest milji. — The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "Се очекува повеќето билети да чинат помеѓу ¥2.500 и ¥130.000, при што вообичаените билети ќе чинат околу ¥7.000.",
     "Se očekuva poveḱeto bileti da činat pomeǵu ¥2.500 i ¥130.000, pri što voobičaenite bileti ḱe činat okolu ¥7.000. — It's expected that most event tickets will cost between ¥2,500 and ¥130,000, with typical tickets costing around ¥7,000."
    ],
    [
     "По пожарот, тврдината била реставрирана и заштитена со што и понатаму е една од највосхитувачките атракции на Бутан.",
     "Po požarot, tvrdinata bila restavrirana i zaštitena so što i ponatamu e edna od najvoshituvačkite atrakcii na Butan. — After the fire, the fortress was preserved and protected, remaining to be one of Bhutan's most sensational attractions."
    ],
    [
     "Службената фолкландска валута е фолкландска фунта (ФКП), чија вредност е еднаква на онаа на една британска фунта (ГБП).",
     "Službenata folklandska valuta e folklandska funta (FKP), čija vrednost e ednakva na onaa na edna britanska funta (GBP). — The official Falklands currency is the Falkland pound (FKP) whose value is set equivalent to that of one British pound (GBP)."
    ],
    [
     "Војната за шпанската круна ја одбележа првата војна чие главно прашање беше балансот на моќ.",
     "Vojnata za španskata kruna ja odbeleža prvata vojna čie glavno prašanje beše balansot na moḱ. — The War of Spanish Succession marked the first war whose central issue was the balance of power."
    ]
   ],
   "drills": [
    [
     "Complete with two words (an added detail): Амазон е најшироката река на Земјата, ___ на некои места е широка и по шест милји.",
     [
      "при што"
     ]
    ],
    [
     "Complete with the right form of чиј: валута ___ вредност е еднаква на онаа на една британска фунта",
     [
      "чија"
     ]
    ],
    [
     "Complete with the right form of чиј: првата војна ___ главно прашање беше балансот на моќ",
     [
      "чие"
     ]
    ],
    [
     "Say in Macedonian: Whose fault is that?",
     [
      "Чија вина е тоа?"
     ]
    ],
    [
     "Say in Macedonian: Whose beer is this?",
     [
      "Чие пиво е ова?"
     ]
    ]
   ],
   "mistake": [
    "војна чија главно прашање беше балансот на моќ",
    "војна чие главно прашање беше балансот на моќ",
    "чиј agrees with прашање (neuter), not with војна (feminine)."
   ]
  },
  "dialogue": {
   "title": "Старата тврдина",
   "lines": [
    [
     "A",
     "Чија идеја беше да дојдеме тука?",
     "Čija ideja beše da dojdeme tuka? — Whose idea was it to come here?"
    ],
    [
     "B",
     "Моја. Ова е тврдина чија вредност е огромна.",
     "Moja. Ova e tvrdina čija vrednost e ogromna. — Mine. This is a fortress whose value is enormous."
    ],
    [
     "A",
     "Што се случи со неа?",
     "Što se sluči so nea? — What happened to it?"
    ],
    [
     "B",
     "Имаше голем пожар, при што изгоре еден дел од тврдината.",
     "Imaše golem požar, pri što izgore eden del od tvrdinata. — There was a big fire, in which part of the fortress burned."
    ],
    [
     "A",
     "И потоа?",
     "I potoa? — And then?"
    ],
    [
     "B",
     "Потоа била реставрирана и заштитена, со што и понатаму е голема атракција.",
     "Potoa bila restavrirana i zaštitena, so što i ponatamu e golema atrakcija. — Afterwards it was restored and protected, and so it is still a great attraction."
    ]
   ],
   "qs": [
    {
     "q": "Whose idea was the visit?",
     "a": [
      "B’s",
      "B"
     ]
    },
    {
     "q": "What damaged the fortress?",
     "a": [
      "a fire",
      "fire",
      "a big fire"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Истражувањата покажале: reporting research",
  "goal": "Report scientific findings carefully, showing who claims what and how certain it is.",
  "can": [
   "Name the source: Научниците велат дека …",
   "Stay impersonal: се претпоставува дека …, може да се утврди",
   "Report a finding with the -л form: била огромна"
  ],
  "words": [
   [
    "истражување",
    "research, study",
    "n",
    "istražuvanje"
   ],
   [
    "научник",
    "scientist",
    "n",
    "naučnik"
   ],
   [
    "научно",
    "scientific (neuter)",
    "adj",
    "naučno"
   ],
   [
    "се претпоставува",
    "it is assumed",
    "phrase",
    "se pretpostavuva"
   ],
   [
    "утврди",
    "to establish, determine",
    "v",
    "utvrdi"
   ],
   [
    "заклучи",
    "to conclude",
    "v",
    "zakluči"
   ],
   [
    "покаже",
    "to show",
    "v",
    "pokaže"
   ],
   [
    "докази",
    "evidence, proof",
    "n",
    "dokazi"
   ],
   [
    "старост",
    "age",
    "n",
    "starost"
   ],
   [
    "карпи",
    "rocks",
    "n",
    "karpi"
   ],
   [
    "површина",
    "surface",
    "n",
    "površina"
   ],
   [
    "изнесува",
    "to amount to",
    "v",
    "iznesuva"
   ],
   [
    "експлозија",
    "explosion",
    "n",
    "eksplozija"
   ],
   [
    "судир",
    "collision",
    "n",
    "sudir"
   ],
   [
    "веројатност",
    "probability",
    "n",
    "verojatnost"
   ],
   [
    "преку",
    "through, by means of",
    "prep",
    "preku"
   ]
  ],
  "grammar": {
   "title": "Reporting findings: научниците велат дека, се претпоставува дека",
   "summary": "Се претпоставува дека … reports an assumption without naming anyone: Се претпоставува дека температурата на површината на сонцето изнесува околу 6,000 целзиусови степени. (The surface temperature of the sun is assumed to be about 6000°C.)",
   "body": [
    "Name the source and add **дека**: **Научниците велат дека експлозијата предизвикана од судирот била огромна.** (Scientists say the explosion caused by the collision was massive.) The -л form **била** fits, because the writer passes on what others found and did not see it.",
    "To leave the source out, use **се** + third person: **Се претпоставува дека температурата на површината на сонцето изнесува околу 6,000 целзиусови степени.** (The surface temperature of the sun is assumed to be about 6000°C.)",
    "**Може да се** + verb says what a method allows, and **преку** names the method: **Може да се утврди староста на овие карпи преку научно истражување.** (It is possible to determine the age of these rocks through scientific studies.)",
    "Match the verb to the strength of the claim. **Се претпоставува** marks an assumption and **велат** simply passes on a statement. **Покаже** points to a result, as in **Доказите ќе покажат дека Том бил единствениот таму.** (Evidence will show Tom was the only one there.)"
   ],
   "ex": [
    [
     "Научниците велат дека експлозијата предизвикана од судирот била огромна.",
     "Naučnicite velat deka eksplozijata predizvikana od sudirot bila ogromna. — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "Се претпоставува дека температурата на површината на сонцето изнесува околу 6,000 целзиусови степени.",
     "Se pretpostavuva deka temperaturata na površinata na sonceto iznesuva okolu 6,000 celziusovi stepeni. — The surface temperature of the sun is assumed to be about 6000°C."
    ],
    [
     "Може да се утврди староста на овие карпи преку научно истражување.",
     "Može da se utvrdi starosta na ovie karpi preku naučno istražuvanje. — It is possible to determine the age of these rocks through scientific studies."
    ],
    [
     "Сѐ уште се обидуваат да утврдат колку голем бил судирот и каков ефект ќе има на Земјата.",
     "Sè ušte se obiduvaat da utvrdat kolku golem bil sudirot i kakov efekt ḱe ima na Zemjata. — They are still trying to determine just how large the crash was and how the Earth will be affected."
    ],
    [
     "Доказите ќе покажат дека Том бил единствениот таму.",
     "Dokazite ḱe pokažat deka Tom bil edinstveniot tamu. — Evidence will show Tom was the only one there."
    ],
    [
     "Толку е очигледно што не ни требаат докази.",
     "Tolku e očigledno što ne ni trebaat dokazi. — It's so obvious we don't need proof."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: It’s so obvious that we don’t need proof.",
     [
      "Толку е очигледно што не ни требаат докази."
     ]
    ],
    [
     "Complete with the -л form of сум: Научниците велат дека експлозијата ___ огромна.",
     [
      "била"
     ]
    ],
    [
     "Complete with two words (it is assumed): ___ дека температурата на површината на сонцето изнесува околу 6,000 степени.",
     [
      "Се претпоставува"
     ]
    ],
    [
     "Complete with one word (through): Може да се утврди староста на овие карпи ___ научно истражување.",
     [
      "преку"
     ]
    ],
    [
     "Say in Macedonian: Evidence will show Tom was the only one there.",
     [
      "Доказите ќе покажат дека Том бил единствениот таму."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Стари карпи",
   "lines": [
    [
     "A",
     "Колку се стари овие карпи?",
     "Kolku se stari ovie karpi? — How old are these rocks?"
    ],
    [
     "B",
     "Не знаеме, но може да се утврди староста на овие карпи преку научно истражување.",
     "Ne znaeme, no može da se utvrdi starosta na ovie karpi preku naučno istražuvanje. — We don't know, but it is possible to determine the age of these rocks through scientific studies."
    ],
    [
     "A",
     "А што велат научниците за дупката?",
     "A što velat naučnicite za dupkata? — And what do the scientists say about the hole?"
    ],
    [
     "B",
     "Се претпоставува дека имало судир. Научниците велат дека експлозијата била огромна.",
     "Se pretpostavuva deka imalo sudir. Naučnicite velat deka eksplozijata bila ogromna. — It is assumed that there was a collision. Scientists say the explosion was massive."
    ],
    [
     "A",
     "Имаат ли докази?",
     "Imaat li dokazi? — Do they have evidence?"
    ],
    [
     "B",
     "Имаат, но сѐ уште се обидуваат да утврдат колку голем бил судирот.",
     "Imaat, no sè ušte se obiduvaat da utvrdat kolku golem bil sudirot. — They do, but they are still trying to determine how large the collision was."
    ]
   ],
   "qs": [
    {
     "q": "How can the age of the rocks be determined?",
     "a": [
      "through scientific research",
      "scientific studies",
      "by research",
      "through scientific studies"
     ]
    },
    {
     "q": "What is assumed to have made the hole?",
     "a": [
      "a collision",
      "collision"
     ]
    },
    {
     "q": "What is still not known?",
     "a": [
      "how large the collision was",
      "the size of the collision"
     ]
    }
   ]
  },
  "text": {
   "title": "Што знаеме за судирот?",
   "kind": "Article",
   "paras": [
    [
     "Научниците велат дека експлозијата предизвикана од судирот била огромна. Сѐ уште се обидуваат да утврдат колку голем бил судирот и каков ефект ќе има на Земјата.",
     "Naučnicite velat deka eksplozijata predizvikana od sudirot bila ogromna. Sè ušte se obiduvaat da utvrdat kolku golem bil sudirot i kakov efekt ḱe ima na Zemjata. — Scientists say the explosion caused by the collision was massive. They are still trying to determine just how large the crash was and how the Earth will be affected."
    ],
    [
     "Староста на карпите може да се утврди преку научно истражување. Меѓутоа, за тоа треба време, а доказите не се секогаш јасни.",
     "Starosta na karpite može da se utvrdi preku naučno istražuvanje. Meǵutoa, za toa treba vreme, a dokazite ne se sekogaš jasni. — The age of the rocks can be determined through scientific research. However, that takes time, and the evidence is not always clear."
    ],
    [
     "Затоа научниците зборуваат внимателно. Тие не велат дека знаат сѐ, туку дека нешто се претпоставува или дека е можно.",
     "Zatoa naučnicite zboruvaat vnimatelno. Tie ne velat deka znaat sè, tuku deka nešto se pretpostavuva ili deka e možno. — That is why the scientists speak carefully. They do not say that they know everything, but that something is assumed or that it is possible."
    ]
   ],
   "qs": [
    {
     "q": "What was massive?",
     "a": [
      "the explosion",
      "explosion"
     ]
    },
    {
     "q": "Why does dating the rocks not give a quick answer?",
     "a": [
      "it takes time",
      "research takes time",
      "it takes time and the evidence is not always clear"
     ]
    },
    {
     "q": "How do the scientists word their claims?",
     "a": [
      "carefully",
      "as assumptions or possibilities",
      "something is assumed or possible"
     ]
    }
   ]
  }
 }
]);
