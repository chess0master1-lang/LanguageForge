import { advBlock } from './_adv.js';

// Polish B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PL_2 = advBlock('pl', 40, [
 {
  "level": "A1",
  "title": "Rodzina: mój ojciec, moja matka",
  "goal": "Introduce the members of your family with To jest … and ask about someone's relatives.",
  "can": [
   "I can say To mój ojciec and To moja matka.",
   "I can ask Czy to twoja siostra?",
   "I can say where a relative lives: Mój brat mieszka w Tokio."
  ],
  "words": [
   [
    "ojciec",
    "father",
    "n"
   ],
   [
    "matka",
    "mother",
    "n"
   ],
   [
    "brat",
    "brother",
    "n"
   ],
   [
    "siostra",
    "sister",
    "n"
   ],
   [
    "córka",
    "daughter",
    "n"
   ],
   [
    "syn",
    "son",
    "n"
   ],
   [
    "młodszy",
    "younger",
    "adj"
   ],
   [
    "mieszka",
    "lives",
    "v"
   ],
   [
    "wysoki",
    "tall",
    "adj"
   ],
   [
    "zajęty",
    "busy",
    "adj"
   ],
   [
    "telewizję",
    "television (accusative)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Introducing family: To jest mój / moja",
   "summary": "Polish introduces a relative with to and a possessive that matches the noun: To mój ojciec, To moja matka.",
   "body": [
    "To introduce someone, say **to** and the possessive plus the family word: **To mój ojciec** (“This is my father”), **To mój brat** (“This is my brother”). A masculine family word takes **mój**.",
    "A feminine family word takes **moja**: **To moja matka** (“This is my mother”), **To moja siostra** (“This is my sister”), **To moja córka** (“This is my daughter”). With **twój / twoja** you ask: **Czy to twoja siostra?** (“Is she your sister?”).",
    "To say more, use a verb after the family word: **Mój brat mieszka w Tokio** (“My brother lives in Tokyo”), **Mój ojciec jest bardzo zmęczony** (“My father is very tired”), **Mój ojciec jest wysoki** (“My father is tall”). The adjective stays in the masculine form because ojciec is masculine.",
    "An adjective can stand before the family word: **Mój młodszy brat ogląda telewizję** (“My younger brother watches TV”). The proverb **Jaki ojciec, taki syn** (“Like father, like son”) pairs ojciec with syn."
   ],
   "ex": [
    [
     "To mój ojciec.",
     "This is my father."
    ],
    [
     "To moja matka.",
     "This is my mother."
    ],
    [
     "To moja siostra.",
     "This is my sister."
    ],
    [
     "Czy to twoja siostra?",
     "Is she your sister?"
    ],
    [
     "Mój brat mieszka w Tokio.",
     "My brother lives in Tokyo."
    ],
    [
     "Mój ojciec jest wysoki.",
     "My father is tall."
    ]
   ],
   "drills": [
    [
     "Say in Polish: This is my father.",
     [
      "To mój ojciec."
     ]
    ],
    [
     "Say in Polish: This is my mother.",
     [
      "To moja matka."
     ]
    ],
    [
     "Say in Polish: This is my sister.",
     [
      "To moja siostra."
     ]
    ],
    [
     "Say in Polish: Is she your sister?",
     [
      "Czy to twoja siostra?"
     ]
    ],
    [
     "Say in Polish: My brother lives in Tokyo.",
     [
      "Mój brat mieszka w Tokio."
     ]
    ],
    [
     "Say in Polish: My father is tall.",
     [
      "Mój ojciec jest wysoki."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "To moja rodzina",
   "lines": [
    [
     "A",
     "Czy to twoja siostra?",
     "Is she your sister?"
    ],
    [
     "B",
     "Tak, to moja siostra.",
     "Yes, she is my sister."
    ],
    [
     "A",
     "Gdzie jest twój brat?",
     "Where is your brother?"
    ],
    [
     "B",
     "Mój brat mieszka w Tokio.",
     "My brother lives in Tokyo."
    ],
    [
     "A",
     "Czy twoja matka jest w domu?",
     "Is your mother at home?"
    ],
    [
     "B",
     "Mój ojciec jest w domu.",
     "My father is at home."
    ],
    [
     "A",
     "Jaki jest twój ojciec?",
     "What is your father like?"
    ],
    [
     "B",
     "Mój ojciec jest wysoki.",
     "My father is tall."
    ]
   ],
   "qs": [
    {
     "q": "Where does B's brother live?",
     "a": [
      "Tokyo",
      "in Tokyo"
     ]
    },
    {
     "q": "Who is at home?",
     "a": [
      "his father",
      "her father",
      "the father"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Polish introducing your family: your father, your mother, your brother or sister, and one thing about one of them.",
   "sub": "Uses To mój / To moja with the right family word and one sentence with a verb or adjective.",
   "use": [
    "ojciec",
    "matka",
    "brat",
    "siostra"
   ],
   "model": [
    "To mój ojciec. To moja matka. To mój brat. To moja siostra. Mój ojciec jest wysoki. To moja córka.",
    "The model uses mój with masculine and moja with feminine family words, then describes the father."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Zaproszenia: inviting and answering",
  "goal": "Invite someone to a meal or a party, and accept or politely refuse an invitation.",
  "can": [
   "I can say Tom zaprosił Mary na obiad and ask Kto zaprosił Toma na imprezę?",
   "I can say Przyjdziesz jutro? and Zapraszam do środka.",
   "I can answer Dziękuję za zaproszenie, ale…"
  ],
  "words": [
   [
    "zaprosił",
    "invited",
    "v"
   ],
   [
    "zaproszenie",
    "invitation",
    "n"
   ],
   [
    "zapraszam",
    "I invite",
    "v"
   ],
   [
    "przyjęcie",
    "party, reception",
    "n"
   ],
   [
    "imprezę",
    "party (accusative)",
    "n"
   ],
   [
    "przyjął",
    "accepted",
    "v"
   ],
   [
    "otrzymałem",
    "I received",
    "v"
   ],
   [
    "przyjaciół",
    "friends (accusative)",
    "n"
   ],
   [
    "wszystkich",
    "everyone (accusative)",
    "pron"
   ],
   [
    "spotkamy",
    "we will meet",
    "v"
   ]
  ],
  "grammar": {
   "title": "Inviting: zaprosić na + accusative",
   "summary": "Polish invites with zaprosić, the person invited, and na with the occasion: Tom zaprosił Mary na obiad.",
   "body": [
    "The verb **zaprosić** (“invite”) takes the person invited as a direct object and **na** plus the occasion: **Tom zaprosił Mary na obiad** (“Tom invited Mary over to eat dinner”), **Kto zaprosił Toma na imprezę?** (“Who invited Tom to the party?”). The person invited has an object form: Mary, Toma, wszystkich.",
    "A longer list works the same way: **Tom zaprosił Mary i jej przyjaciół na obiad** (“Tom invited Mary and her friends to dinner”) and **Król zaprosił wszystkich na przyjęcie** (“The king invited everyone to a party”). The occasion after na changes shape (obiad, imprezę, przyjęcie) as the examples show.",
    "To invite someone yourself, say **Zapraszam** (“I invite”): **Zapraszam do środka** (“Come in”). You can also ask whether the person will come: **Przyjdziesz jutro?** (“Are you going to come tomorrow?”) or tell them to: **Przyjdź do nas** (“Come to us”).",
    "To answer, use **zaproszenie**: **Otrzymałem zaproszenie** (“I got an invitation”), **Tom przyjął nasze zaproszenie** (“Tom accepted our invitation”), and the polite refusal **Dziękuję za zaproszenie, ale...** (“I appreciate your invitation, but...”)."
   ],
   "ex": [
    [
     "Tom zaprosił Mary na obiad.",
     "Tom invited Mary over to eat dinner."
    ],
    [
     "Kto zaprosił Toma na imprezę?",
     "Who invited Tom to the party?"
    ],
    [
     "Król zaprosił wszystkich na przyjęcie.",
     "The king invited everyone to a party."
    ],
    [
     "Przyjdziesz jutro?",
     "Are you going to come tomorrow?"
    ],
    [
     "Tom przyjął nasze zaproszenie.",
     "Tom accepted our invitation."
    ],
    [
     "Dziękuję za zaproszenie, ale...",
     "I appreciate your invitation, but..."
    ]
   ],
   "drills": [
    [
     "Say in Polish: Tom invited Mary over to eat dinner.",
     [
      "Tom zaprosił Mary na obiad."
     ]
    ],
    [
     "Say in Polish: Who invited Tom to the party?",
     [
      "Kto zaprosił Toma na imprezę?"
     ]
    ],
    [
     "Say in Polish: The king invited everyone to a party.",
     [
      "Król zaprosił wszystkich na przyjęcie."
     ]
    ],
    [
     "Say in Polish: Are you going to come tomorrow?",
     [
      "Przyjdziesz jutro?"
     ]
    ],
    [
     "Say in Polish: Tom accepted our invitation.",
     [
      "Tom przyjął nasze zaproszenie."
     ]
    ],
    [
     "Say in Polish: I got an invitation.",
     [
      "Otrzymałem zaproszenie."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dziękuję za zaproszenie",
   "lines": [
    [
     "A",
     "Otrzymałem zaproszenie.",
     "I got an invitation."
    ],
    [
     "B",
     "Kto zaprosił Toma na imprezę?",
     "Who invited Tom to the party?"
    ],
    [
     "A",
     "Tom zaprosił Mary na obiad.",
     "Tom invited Mary over to eat dinner."
    ],
    [
     "B",
     "Przyjdziesz jutro?",
     "Are you going to come tomorrow?"
    ],
    [
     "A",
     "Dziękuję za zaproszenie, ale...",
     "I appreciate your invitation, but..."
    ],
    [
     "B",
     "Przyjdź do nas.",
     "Come to us."
    ],
    [
     "A",
     "Spotkamy się jutro?",
     "We're meeting up tomorrow?"
    ],
    [
     "B",
     "Zapraszam do środka.",
     "Come in."
    ]
   ],
   "qs": [
    {
     "q": "Whom did Tom invite to dinner?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "What does A say before the word but?",
     "a": [
      "thank you for the invitation",
      "I appreciate your invitation"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Polish about an invitation: who invited whom to what, whether you accepted, and what you say to a guest who arrives.",
   "sub": "Uses zaprosił with na and an occasion, zaproszenie, and one invitation to come in.",
   "use": [
    "zaprosił",
    "zaproszenie"
   ],
   "model": [
    "Tom zaprosił Mary na obiad. Otrzymałem zaproszenie. Tom przyjął nasze zaproszenie. Przyjdziesz jutro? Zapraszam do środka.",
    "The model uses zaprosił na obiad, two uses of zaproszenie and two invitations to come."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Register: pan, pani and państwo, or ty",
  "goal": "Address a stranger politely with pan, pani or państwo and a third-person verb, and a friend with ty.",
  "can": [
   "I can ask a man Czy ma pan psa? and a woman Czy wie pani, kim jestem?",
   "I can ask a friend Masz psa? with the ty form of the verb.",
   "I can ask a group Lubią państwo tenis?"
  ],
  "words": [
   [
    "psa",
    "dog (accusative)",
    "n"
   ],
   [
    "jabłka",
    "apples",
    "n"
   ],
   [
    "owoce",
    "fruit",
    "n"
   ],
   [
    "sprzedaje",
    "sells",
    "v"
   ],
   [
    "pracuje",
    "works",
    "v"
   ],
   [
    "głodny",
    "hungry",
    "adj"
   ],
   [
    "wiadomość",
    "message",
    "n"
   ],
   [
    "zostawić",
    "leave",
    "v"
   ],
   [
    "drobne",
    "small change",
    "n"
   ],
   [
    "rezerwację",
    "reservation (accusative)",
    "n"
   ],
   [
    "tenis",
    "tennis",
    "n"
   ],
   [
    "francusku",
    "French (in)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite address: pan, pani, państwo with the third person",
   "summary": "Polish addresses a stranger with pan or pani and a third-person verb: Czy ma pan psa? against Masz psa?",
   "body": [
    "To a friend you use the **ty** form: **Masz psa?** (“Have you got a dog?”), **Czy mówisz po angielsku?** (“Do you speak English?”), **Chcesz iść z nami?** (“Do you want to come with us?”). The verb ends in -sz.",
    "To a stranger you use **pan** (to a man) or **pani** (to a woman) with the third-person verb, which has no -sz ending: **Czy ma pan psa?** (“Do you have a dog?”), **Czy mówi pan po francusku?** (“Do you speak French?”), **Pracuje pan?** (“Are you working?”), **Czy wie pani, kim jestem?** (“Do you know who I am?”).",
    "The pronoun may stand late or after the verb: **Jest pan jeszcze głodny?** (“Are you still hungry?”), **Ma pan drobne?** (“Have you got any change?”), **Chce pan zostawić wiadomość?** (“Would you like to leave a message?”). The pronoun can also stand first: **Pan pracuje za dużo** (“You work too much”).",
    "For a group or a couple, use **państwo** with a plural verb: **Lubią państwo tenis?** (“Do you like tennis?”). Choose the form by whom you address: a stranger, a customer or an older person gets pan, pani or państwo; a friend gets ty."
   ],
   "ex": [
    [
     "Czy ma pan psa?",
     "Do you have a dog?"
    ],
    [
     "Masz psa?",
     "Have you got a dog?"
    ],
    [
     "Czy mówi pan po francusku?",
     "Do you speak French?"
    ],
    [
     "Czy mówisz po angielsku?",
     "Do you speak English?"
    ],
    [
     "Czy wie pani, kim jestem?",
     "Do you know who I am?"
    ],
    [
     "Lubią państwo tenis?",
     "Do you like tennis?"
    ],
    [
     "Ma pan drobne?",
     "Have you got any change?"
    ]
   ],
   "drills": [
    [
     "Ask a man you do not know politely in Polish: Do you have a dog?",
     [
      "Czy ma pan psa?"
     ]
    ],
    [
     "Ask a friend in Polish: Have you got a dog?",
     [
      "Masz psa?"
     ]
    ],
    [
     "Ask a man you do not know politely in Polish: Do you speak French?",
     [
      "Czy mówi pan po francusku?"
     ]
    ],
    [
     "Ask a friend in Polish: Do you speak English?",
     [
      "Czy mówisz po angielsku?"
     ]
    ],
    [
     "Ask a woman you do not know politely in Polish: Do you know who I am?",
     [
      "Czy wie pani, kim jestem?"
     ]
    ],
    [
     "Ask a couple politely in Polish: Do you like tennis?",
     [
      "Lubią państwo tenis?"
     ]
    ]
   ],
   "mistake": [
    "Czy masz pan psa?",
    "Czy ma pan psa?",
    "Pan takes the third-person verb ma, not the ty form masz."
   ]
  },
  "dialogue": {
   "title": "W sklepie",
   "lines": [
    [
     "A",
     "Czy ma pan jabłka?",
     "Do you have any apples?"
    ],
    [
     "B",
     "Czy sprzedaje pan owoce?",
     "Do you sell fruit?"
    ],
    [
     "A",
     "Jest pan jeszcze głodny?",
     "Are you still hungry?"
    ],
    [
     "B",
     "Ma pan drobne?",
     "Have you got any change?"
    ],
    [
     "A",
     "Chce pan zostawić wiadomość?",
     "Would you like to leave a message?"
    ],
    [
     "B",
     "Czy mówi pan po francusku?",
     "Do you speak French?"
    ],
    [
     "A",
     "Pracuje pan?",
     "Are you working?"
    ],
    [
     "B",
     "Czy wie pani, kim jestem?",
     "Do you know who I am?"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the speaker use for a man?",
     "a": [
      "pan"
     ]
    },
    {
     "q": "Which question uses pani?",
     "a": [
      "do you know who I am",
      "czy wie pani kim jestem"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a market stall and want to ask the man behind the counter, whom you do not know, whether he has any apples.",
    "criteria": [
     "Uses pan, not ty",
     "Uses the third-person verb ma"
    ],
    "model": [
     "Czy ma pan jabłka?",
     "Do you have any apples?"
    ],
    "evidence": [
     "Czy ma pan psa?",
     "Do you have a dog?"
    ]
   },
   {
    "prompt": "You are talking with a close friend. Ask whether he has a dog.",
    "criteria": [
     "Uses the ty form masz",
     "Does not use pan or pani"
    ],
    "model": [
     "Masz psa?",
     "Have you got a dog?"
    ],
    "evidence": [
     "Czy masz samochód?",
     "Do you have a car?"
    ]
   },
   {
    "prompt": "At a reception you meet an older woman and want to ask politely whether she knows who you are.",
    "criteria": [
     "Uses pani",
     "Uses the third-person verb wie"
    ],
    "model": [
     "Czy wie pani, kim jestem?",
     "Do you know who I am?"
    ],
    "evidence": [
     "Pamięta mnie pani, prawda?",
     "You remember me, don't you?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: polite requests to Pan, informal to ty",
  "goal": "Make requests and offers in a polite form with Pan or Pani and in an informal form with ty.",
  "can": [
   "I can say Czy mogę Panu pomóc? to a stranger and Czy mogę ci pomóc? to a friend.",
   "I can say Mógłby pan trochę ściszyć telewizor? and Mógłbyś zostać i pomóc.",
   "I can say Niech pan wejdzie to a stranger and Zostaw to to a friend."
  ],
  "words": [
   [
    "ściszyć",
    "turn down",
    "v"
   ],
   [
    "telewizor",
    "television set",
    "n"
   ],
   [
    "powtórzyć",
    "repeat",
    "v"
   ],
   [
    "pomóc",
    "help",
    "v"
   ],
   [
    "wejdzie",
    "enters",
    "v"
   ],
   [
    "powoli",
    "slowly",
    "adv"
   ],
   [
    "pożyczyć",
    "borrow",
    "v"
   ],
   [
    "ołówek",
    "pencil",
    "n"
   ],
   [
    "zostaw",
    "leave (imperative)",
    "v"
   ],
   [
    "zadzwoń",
    "call (imperative)",
    "v"
   ],
   [
    "zapytać",
    "ask",
    "v"
   ],
   [
    "trochę",
    "a bit",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Polite requests: niech pan, mógłby pan, Panu",
   "summary": "Polish makes a request polite with niech pan, mógłby pan or the object form Panu: Mógłby pan trochę ściszyć telewizor?",
   "body": [
    "To a friend you use the plain imperative or a ty question: **Zostaw to!** (“Leave it!”), **Zadzwoń do mnie** (“Call me”), **Usiądź tutaj** (“Sit right there”). To a stranger you say **Niech pan wejdzie** (“Come in”) or **Niech pani wejdzie**; the verb is third person with **niech**. The short form **Proszę wejść** (“Come in”) uses proszę with an infinitive.",
    "To ask for something politely, use the conditional with pan: **Mógłby pan trochę ściszyć telewizor?** (“Could you turn the television down a bit?”), **Mógłby to Pan powtórzyć?** (“Could you please repeat that?”). To a friend the same request uses -byś: **Mógłbyś zostać i pomóc** (“You could stay and help”), **Mógłbyś iść z psem?** (“Could you walk the dog?”).",
    "Offers show the same split. To a stranger: **Czy mogę Panu pomóc?** (“Can I help you, sir?”); to a friend: **Czy mogę ci pomóc?** (“Can I help you?”). Panu is the object form of Pan; ci is the object form of ty. **Przepraszam panią** (“Excuse me, lady”) also uses an object form.",
    "In writing, Pan and Panu are often capitalised: **Dziękuję, że Pan zadzwonił** (“Thanks for phoning”). Choose the polite form for a stranger, a customer or an older person, and the plain form for a friend."
   ],
   "ex": [
    [
     "Niech pan wejdzie.",
     "Come in."
    ],
    [
     "Zostaw to!",
     "Leave it!"
    ],
    [
     "Mógłby pan trochę ściszyć telewizor?",
     "Could you turn the television down a bit?"
    ],
    [
     "Mógłbyś zostać i pomóc.",
     "You could stay and help."
    ],
    [
     "Czy mogę Panu pomóc?",
     "Can I help you, sir?"
    ],
    [
     "Czy mogę ci pomóc?",
     "Can I help you?"
    ],
    [
     "Mógłby to Pan powtórzyć?",
     "Could you please repeat that?"
    ]
   ],
   "drills": [
    [
     "Tell a stranger politely in Polish to come in: Come in.",
     [
      "Niech pan wejdzie."
     ]
    ],
    [
     "Tell a friend in Polish: Leave it!",
     [
      "Zostaw to!"
     ]
    ],
    [
     "Ask a man you do not know politely in Polish: Could you turn the television down a bit?",
     [
      "Mógłby pan trochę ściszyć telewizor?"
     ]
    ],
    [
     "Offer to help a man you do not know in Polish: Can I help you, sir?",
     [
      "Czy mogę Panu pomóc?"
     ]
    ],
    [
     "Offer to help a friend in Polish: Can I help you?",
     [
      "Czy mogę ci pomóc?"
     ]
    ],
    [
     "Ask a man you do not know politely in Polish: Could you please repeat that?",
     [
      "Mógłby to Pan powtórzyć?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Proszę pana",
   "lines": [
    [
     "A",
     "Czy mogę Panu pomóc?",
     "Can I help you, sir?"
    ],
    [
     "B",
     "Mógłby to Pan powtórzyć?",
     "Could you please repeat that?"
    ],
    [
     "A",
     "Mógłby pan trochę ściszyć telewizor?",
     "Could you turn the television down a bit?"
    ],
    [
     "B",
     "Niech pan wejdzie.",
     "Come in."
    ],
    [
     "A",
     "Czy mogę ci pomóc?",
     "Can I help you?"
    ],
    [
     "B",
     "Mógłbyś zostać i pomóc.",
     "You could stay and help."
    ],
    [
     "A",
     "Zostaw to!",
     "Leave it!"
    ],
    [
     "B",
     "Przepraszam panią.",
     "Excuse me, lady."
    ]
   ],
   "qs": [
    {
     "q": "Which line offers help politely to a man?",
     "a": [
      "can I help you sir",
      "czy mogę panu pomóc"
     ]
    },
    {
     "q": "Which request is in the plain form?",
     "a": [
      "leave it",
      "zostaw to"
     ]
    }
   ]
  },
  "text": {
   "title": "Pan czy ty?",
   "kind": "Letter",
   "paras": [
    [
     "Dziękuję, że Pan zadzwonił. Czy mogę Panu pomóc?",
     "Thanks for phoning. Can I help you, sir?"
    ],
    [
     "Mógłby to Pan powtórzyć? Niech pan wejdzie.",
     "Could you please repeat that? Come in."
    ],
    [
     "Czy mogę ci pomóc? Zostaw to!",
     "Can I help you? Leave it!"
    ]
   ],
   "qs": [
    {
     "q": "Which two paragraphs use the polite form?",
     "a": [
      "the first two",
      "one and two"
     ]
    },
    {
     "q": "Which paragraph is plain?",
     "a": [
      "the last",
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 70–100 words in Polish: first speak politely to a man you do not know (an offer to help and a request), then plainly to a friend.",
   "sub": "Uses Panu or pan with a conditional or niech, and ci or the -byś form with the friend.",
   "use": [
    "pomóc",
    "powtórzyć",
    "zostaw"
   ],
   "model": [
    "Dzień dobry, czy mogę Panu pomóc? Widzę, że szuka Pan drogi. Przepraszam, jest tu bardzo głośno. Mógłby to Pan powtórzyć? Ach, dworzec! To niedaleko, pięć minut pieszo. Niech Pan idzie prosto, a potem skręci w lewo. Życzę Panu miłej podróży!\n\nCześć, Tom! Czy mogę ci pomóc? Masz strasznie dużo rzeczy. Zostaw tę ciężką torbę, ja ją wezmę. Mógłbyś mi tylko otworzyć drzwi? Dzięki! Usiądź i opowiedz mi, jak minęła podróż. Zrobię ci herbatę, a ty zadzwoń do mamy, bo na pewno się martwi.",
    "The same offer in two registers: Panu, mógłby Pan and niech Pan for the stranger; ci, mógłbyś and plain imperatives (zostaw, usiądź) for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "A stranger, an older man, is at your door. Offer to help him politely.",
    "criteria": [
     "Uses the object form Panu",
     "Starts with Czy mogę"
    ],
    "model": [
     "Czy mogę Panu pomóc?",
     "Can I help you, sir?"
    ],
    "evidence": [
     "Czy mogę Pani pomóc?",
     "Can I help you, madam?"
    ]
   },
   {
    "prompt": "Your friend is making noise with a game. Tell him in the plain form to leave it.",
    "criteria": [
     "Uses the plain imperative Zostaw",
     "Does not use pan or niech"
    ],
    "model": [
     "Zostaw to!",
     "Leave it!"
    ],
    "evidence": [
     "Zostaw to.",
     "Leave it."
    ]
   },
   {
    "prompt": "A man you do not know at a hotel says something quickly. Ask him politely to repeat it.",
    "criteria": [
     "Uses pan or Pan",
     "Uses the conditional Mógłby"
    ],
    "model": [
     "Mógłby to Pan powtórzyć?",
     "Could you please repeat that?"
    ],
    "evidence": [
     "Mógłby pan trochę ściszyć telewizor?",
     "Could you turn the television down a bit?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Stąd, co więcej, w połączeniu z: linking claims",
  "goal": "Link sentences and paragraphs with connectors that draw a conclusion or add a point.",
  "can": [
   "I can draw a conclusion with Dlatego and Stąd.",
   "I can add a point with Co więcej.",
   "I can link two causes with w połączeniu z."
  ],
  "words": [
   [
    "stąd",
    "hence",
    "adv"
   ],
   [
    "konsekwencje",
    "consequences",
    "n"
   ],
   [
    "zaniechanie",
    "failure to act",
    "n"
   ],
   [
    "poważne",
    "serious",
    "adj"
   ],
   [
    "warunki",
    "conditions",
    "n"
   ],
   [
    "przeszkodę",
    "obstacle (accusative)",
    "n"
   ],
   [
    "konkurują",
    "compete",
    "v"
   ],
   [
    "rynku",
    "market (locative)",
    "n"
   ],
   [
    "pozwolenie",
    "permission, permit",
    "n"
   ]
  ],
  "grammar": {
   "title": "Linking claims: dlatego, stąd, co więcej, w połączeniu z",
   "summary": "Polish links claims with dlatego and stąd for results, co więcej for a further point, and w połączeniu z for a combination: Co więcej, zaniechanie tego może mieć poważne konsekwencje.",
   "body": [
    "**Dlatego** and **stąd** open a sentence that gives a result: **Dlatego konkurują na tym samym rynku** (“Hence, they compete in the same market”), **Stąd plagi Delhi Belly, klątwa faraona, zemsta Montuzemy** (“Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge”). Stąd points back to what the text has just explained.",
    "**Co więcej** adds a stronger point: **Co więcej, zaniechanie tego może mieć poważne konsekwencje** (“Moreover, failure to do so has serious consequences”). It sits at the start of the sentence, followed by a comma.",
    "**Zatem** and **Tak więc** also draw a conclusion: **Nie czuje się całkiem dobrze, zatem nie będzie dzisiaj uczestniczył** (“He is not completely well and thus won't participate today”). **Tak więc kiedy pojawił się ołówek, stał się dobrym przyjacielem wielu osób** (“Thus, the pencil was a good friend to many people when it came out”).",
    "**W połączeniu z** joins two causes in one phrase: **Skrajnie trudne warunki pogodowe w połączeniu z naporem lodu stanowią znaczną przeszkodę** (“In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts”). The second element is in the instrumental after z."
   ],
   "ex": [
    [
     "Dlatego konkurują na tym samym rynku.",
     "Hence, they compete in the same market."
    ],
    [
     "Co więcej, zaniechanie tego może mieć poważne konsekwencje: zatrzymanie wzrostu, niedożywienie, a w końcu śmierć.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Nie czuje się całkiem dobrze, zatem nie będzie dzisiaj uczestniczył.",
     "He is not completely well and thus won't participate today."
    ],
    [
     "Tak więc kiedy pojawił się ołówek, stał się dobrym przyjacielem wielu osób.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Skrajnie trudne warunki pogodowe w połączeniu z naporem lodu stanowią znaczną przeszkodę w uskutecznieniu akcji ratunkowej.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ]
   ],
   "drills": [
    [
     "Say in Polish: Hence, they compete in the same market.",
     [
      "Dlatego konkurują na tym samym rynku."
     ]
    ],
    [
     "Say in Polish: He is not completely well and thus won't participate today.",
     [
      "Nie czuje się całkiem dobrze, zatem nie będzie dzisiaj uczestniczył."
     ]
    ],
    [
     "Say in Polish: Thus, the pencil was a good friend to many people when it came out.",
     [
      "Tak więc kiedy pojawił się ołówek, stał się dobrym przyjacielem wielu osób."
     ]
    ],
    [
     "Say in Polish: Moreover, failure to do so has serious consequences.",
     [
      "Co więcej, zaniechanie tego może mieć poważne konsekwencje."
     ]
    ],
    [
     "Say in Polish: Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends.",
     [
      "Stąd plagi Delhi Belly, klątwa faraona, zemsta Montuzemy i inne im pokrewne."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dlatego i zatem",
   "lines": [
    [
     "A",
     "Nie czuje się całkiem dobrze, zatem nie będzie dzisiaj uczestniczył.",
     "He is not completely well and thus won't participate today."
    ],
    [
     "B",
     "Dlatego konkurują na tym samym rynku.",
     "Hence, they compete in the same market."
    ],
    [
     "A",
     "Co więcej, zaniechanie tego może mieć poważne konsekwencje.",
     "Moreover, failure to do so has serious consequences."
    ],
    [
     "B",
     "Tak więc kiedy pojawił się ołówek, stał się dobrym przyjacielem wielu osób.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "A",
     "Wreszcie uciekłem.",
     "I finally escaped."
    ],
    [
     "B",
     "W skrócie, nie zgadzam się.",
     "In short, I disagree."
    ]
   ],
   "qs": [
    {
     "q": "Which connector adds a further point?",
     "a": [
      "co więcej",
      "moreover"
     ]
    },
    {
     "q": "Which connector draws a conclusion about someone not feeling well?",
     "a": [
      "zatem",
      "thus"
     ]
    }
   ]
  },
  "text": {
   "title": "Z jednego wynika drugie",
   "kind": "Article",
   "paras": [
    [
     "Skrajnie trudne warunki pogodowe w połączeniu z naporem lodu stanowią znaczną przeszkodę w uskutecznieniu akcji ratunkowej.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Co więcej, zaniechanie tego może mieć poważne konsekwencje: zatrzymanie wzrostu, niedożywienie, a w końcu śmierć.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Dlatego konkurują na tym samym rynku. Stąd plagi Delhi Belly, klątwa faraona, zemsta Montuzemy i inne im pokrewne.",
     "Hence, they compete in the same market. Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends."
    ]
   ],
   "qs": [
    {
     "q": "What does the first paragraph say hinders the rescue?",
     "a": [
      "weather and ice",
      "extreme weather conditions with the pressure of ice"
     ]
    },
    {
     "q": "What are the consequences of failing to act?",
     "a": [
      "growth depression, malnutrition and death",
      "serious consequences"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short argument in Polish (100–130 words) that links claims: give a result with dlatego, add a stronger point with co więcej, and draw a conclusion with zatem or tak więc.",
   "sub": "Uses dlatego, co więcej and zatem or tak więc in the right positions.",
   "use": [
    "konsekwencje",
    "konkurują"
   ],
   "model": [
    "W naszym mieście są dwie małe piekarnie. Obie sprzedają podobny chleb i mają podobne ceny, dlatego konkurują na tym samym rynku. Kiedy jedna obniżyła ceny, druga musiała zrobić to samo. Stąd coraz mniejsze zyski obu firm. Co więcej, w zeszłym roku otwarto obok duży supermarket, który sprzedaje chleb jeszcze taniej. Właściciele wiedzą, że trzeba coś zmienić. Zaniechanie tego może mieć poważne konsekwencje: ludzie stracą pracę, a miasto straci dobry chleb. Piekarnie mają jednak coś, czego nie ma supermarket: doświadczenie w połączeniu z zaufaniem klientów. Zatem zamiast ze sobą walczyć, powinny zacząć współpracować. Mogłyby na przykład razem kupować mąkę i razem dostarczać chleb do szkół. Tak więc dzisiejszy rywal może się jutro okazać najlepszym partnerem.",
    "One invented example carries the whole chain: a result (dlatego, stąd), a stronger point (co więcej), a conclusion (zatem) and a closing generalisation (tak więc)."
   ]
  }
 }
]);
