import { advBlock } from './_adv.js';

// Polish B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PL_3 = advBlock('pl', 45, [
 {
  "level": "C1",
  "title": "Formal and informal register: Pan, Pani and Państwo against ty in requests and letters",
  "goal": "Make requests, offers and thanks in Pan / Pani / Państwo form with third-person verbs, and in ty form with a friend, including inside one task.",
  "can": [
   "I can offer Wolałby pan herbatę czy kawę? to a man and ask a friend Czy mógłbyś poświęcić mi kilka minut twego cennego czasu?",
   "I can write Proponuję spotkanie w dogodnym dla pana terminie to a client and thank a friend with Dziękuję za twoją szybką odpowiedź.",
   "I can tell a stranger Niech pani zaczeka! and a friend Zaczekaj!"
  ],
  "words": [
   [
    "dogodnym",
    "convenient (instrumental)",
    "adj"
   ],
   [
    "termin",
    "date, deadline",
    "n"
   ],
   [
    "poruszoną",
    "raised (a matter)",
    "adj"
   ],
   [
    "poświęcić",
    "to spare, devote",
    "v"
   ],
   [
    "cennego",
    "valuable",
    "adj"
   ],
   [
    "przysługę",
    "favour",
    "n"
   ],
   [
    "skargę",
    "complaint",
    "n"
   ],
   [
    "kierownikowi",
    "to the manager",
    "n"
   ],
   [
    "prenumeruje",
    "subscribes",
    "v"
   ],
   [
    "przypominamy",
    "we remind",
    "v"
   ],
   [
    "zwrócone",
    "returned",
    "adj"
   ],
   [
    "wolałby",
    "would prefer",
    "v"
   ],
   [
    "tańszego",
    "cheaper",
    "adj"
   ],
   [
    "niestety",
    "unfortunately",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Pan, Pani, Państwo or ty in offers, requests and written notices",
   "summary": "A man or woman you address formally gets pan or pani with a third-person verb, as in Wolałby pan herbatę czy kawę?, and a friend gets the ty form, as in Czy mógłbyś mnie dodać do swojej listy kontaktów?.",
   "body": [
    "The course already taught the contrast between **pan / pani** with the third-person verb and **ty** with the second-person verb. At C1 you apply it to offers, written notices and requests for a favour. A formal offer is **Wolałby pan herbatę czy kawę?** and a formal question is **Czy ma pan coś tańszego?** The verb is third person (**ma**, **wolałby**) and pan stands beside it. To a friend you use the second person: **Czy mógłbyś mnie dodać do swojej listy kontaktów?** and **Masz coś na przeziębienie?**",
    "The possessive and the case forms follow the same split. The written offer **Proponuję spotkanie w dogodnym dla pana terminie, by omówić sprawę poruszoną w mailu.** uses **pana** after dla, while the request **Czy mógłbyś poświęcić mi kilka minut twego cennego czasu?** uses **twego** and the ty form. A woman is **pani**: **Czy mogłaby pani pokazać mi tańszy aparat?** A group is **państwo**: **Przypominamy państwu, że wszystkie wypożyczone z biblioteki książki powinny być zwrócone do 15 października.**",
    "Commands follow the same split. With a stranger the course uses **niech** plus pan or pani: **Niech pan zaczeka!** and **Niech pani zaczeka!** With a friend the plain imperative appears: **Zaczekaj!** The request for a favour **Przepraszam, czy mógłbyś mi wyświadczyć przysługę?** is a ty sentence, and the same request to a stranger would use the pan form.",
    "Thanks and replies also differ. **Dziękuję za twoją szybką odpowiedź.** is a ty sentence because of **twoją**, while **Dziękuję za poświęcony czas.** and **Przepraszam za późną odpowiedź.** carry no pronoun and fit either register. When a task has two listeners, change the form with the listener, not in the middle of one sentence."
   ],
   "ex": [
    [
     "Wolałby pan herbatę czy kawę?",
     "Would you like tea or coffee?"
    ],
    [
     "Czy ma pan coś tańszego?",
     "Have you got anything cheaper?"
    ],
    [
     "Niech pani zaczeka!",
     "Wait!"
    ],
    [
     "Zaczekaj!",
     "Wait!"
    ],
    [
     "Czy mógłbyś poświęcić mi kilka minut twego cennego czasu?",
     "Can you spare me a few minutes of your valuable time?"
    ],
    [
     "Dziękuję za twoją szybką odpowiedź.",
     "Thank you for your prompt reply."
    ]
   ],
   "drills": [
    [
     "Offer tea or coffee to a man you do not know.",
     [
      "Wolałby pan herbatę czy kawę?"
     ]
    ],
    [
     "Ask a man in a shop whether he has anything cheaper.",
     [
      "Czy ma pan coś tańszego?"
     ]
    ],
    [
     "Tell a woman you do not know to wait.",
     [
      "Niech pani zaczeka!"
     ]
    ],
    [
     "Tell your friend to wait.",
     [
      "Zaczekaj!"
     ]
    ],
    [
     "Ask a friend to spare you a few minutes of their valuable time.",
     [
      "Czy mógłbyś poświęcić mi kilka minut twego cennego czasu?"
     ]
    ],
    [
     "Thank your friend for the prompt reply.",
     [
      "Dziękuję za twoją szybką odpowiedź."
     ]
    ]
   ],
   "mistake": [
    "Czy masz pan coś tańszego?",
    "Czy ma pan coś tańszego?",
    "With pan the verb is third person: ma, not masz. Masz belongs to a friend (ty) and cannot be combined with pan."
   ]
  },
  "dialogue": {
   "title": "Spotkanie z klientem",
   "lines": [
    [
     "A",
     "Niech pan wejdzie.",
     "Come in."
    ],
    [
     "B",
     "Przepraszam za późną odpowiedź.",
     "I'm sorry for the late response."
    ],
    [
     "A",
     "Wolałby pan herbatę czy kawę?",
     "Would you like tea or coffee?"
    ],
    [
     "B",
     "Dziękuję za poświęcony czas.",
     "Thank you for your time."
    ],
    [
     "A",
     "Proponuję spotkanie w dogodnym dla pana terminie, by omówić sprawę poruszoną w mailu.",
     "I want to see you, when convenient, to discuss the matter you emailed me about."
    ]
   ],
   "qs": [
    {
     "q": "How does A address B throughout?",
     "a": [
      "with pan",
      "formally as pan"
     ]
    },
    {
     "q": "What does A offer B to drink?",
     "a": [
      "tea or coffee"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write a short note to a client, a man you do not know, proposing a meeting on a date that suits him to discuss his email. Use the formal form for him.",
    "criteria": [
     "Uses pana, the formal form, for the client",
     "Proposes a spotkanie",
     "Refers to the matter in the mail"
    ],
    "model": [
     "Proponuję spotkanie w dogodnym dla pana terminie, by omówić sprawę poruszoną w mailu.",
     "I want to see you, when convenient, to discuss the matter you emailed me about."
    ],
    "evidence": [
     "Proponuję spotkanie w dogodnym dla pana terminie, by omówić sprawę poruszoną w mailu.",
     "I want to see you, when convenient, to discuss the matter you emailed me about."
    ]
   },
   {
    "prompt": "You are at a shop counter and want to know whether the seller, a man you do not know, has anything cheaper. Ask him politely.",
    "criteria": [
     "Uses Czy ma pan with a third-person verb",
     "Does not use the ty form masz",
     "Asks for something tańszego"
    ],
    "model": [
     "Czy ma pan coś tańszego?",
     "Have you got anything cheaper?"
    ],
    "evidence": [
     "Czy ma pan coś tańszego?",
     "Have you got anything cheaper?"
    ]
   },
   {
    "prompt": "You ask a close friend to spare you a few minutes of their valuable time. Use the informal form.",
    "criteria": [
     "Uses the ty form mógłbyś",
     "Mentions kilka minut",
     "Uses the possessive twego"
    ],
    "model": [
     "Czy mógłbyś poświęcić mi kilka minut twego cennego czasu?",
     "Can you spare me a few minutes of your valuable time?"
    ],
    "evidence": [
     "Czy mógłbyś poświęcić mi kilka minut twego cennego czasu?",
     "Can you spare me a few minutes of your valuable time?"
    ]
   },
   {
    "prompt": "A woman you do not know and your friend are leaving the room together. Call after the woman formally and after your friend informally to wait. Do both in one answer.",
    "criteria": [
     "Uses niech pani with the woman",
     "Uses the plain imperative Zaczekaj with the friend",
     "Changes register between the two sentences"
    ],
    "model": [
     "Niech pani zaczeka! Zaczekaj!",
     "Wait! Wait!"
    ],
    "evidence": [
     "Niech pani zaczeka!",
     "Wait!"
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Mediating register: pański and pani against twój and ci in one task",
  "goal": "Serve a formally addressed listener and a friend in one answer, with pański / pani and third-person verbs for the first and twój, ci for the second.",
  "can": [
   "I can say Oto pańskie klucze. to a man and Teraz Twoja kolej. to a friend.",
   "I can ask a woman Pomoże mi pani rozwiązać tę zagadkę? and tell a friend Mogę ci to udowodnić.",
   "I can thank a friend with Dziękuję ci z całego serca. and then turn formally to a man in the same answer."
  ],
  "words": [
   [
    "pański",
    "your (to a man)",
    "adj"
   ],
   [
    "klucze",
    "keys",
    "n"
   ],
   [
    "zagadkę",
    "puzzle",
    "n"
   ],
   [
    "rozwiązać",
    "to solve",
    "v"
   ],
   [
    "wdzięczny",
    "grateful",
    "adj"
   ],
   [
    "udowodnić",
    "to prove",
    "v"
   ],
   [
    "kolej",
    "turn",
    "n"
   ],
   [
    "serca",
    "heart (genitive)",
    "n"
   ],
   [
    "weekendy",
    "weekends",
    "n"
   ],
   [
    "lubi",
    "likes",
    "v"
   ],
   [
    "domowego",
    "home (genitive)",
    "adj"
   ],
   [
    "powód",
    "reason",
    "n"
   ],
   [
    "pomysł",
    "idea",
    "n"
   ],
   [
    "poprzedniej",
    "previous",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Pański, pani, twój and ci in one task",
   "summary": "A man addressed formally gets pański, as in Oto pańskie klucze., and a friend gets twój, as in Teraz Twoja kolej.",
   "body": [
    "The course already taught pan / pani with a third-person verb and ty with a second-person verb. At C2 you mediate: one answer serves a formal and an informal listener. For a man the possessive is built on pan: **To był pański pomysł.** and **Oto pańskie klucze.** For a friend it is built on ty: **Teraz Twoja kolej.** and **Twoja pomoc nie jest już potrzebna.**",
    "For a woman you use pani with a third-person verb: **Pomoże mi pani rozwiązać tę zagadkę?** and **Co najbardziej pani lubi robić w weekendy?** The sentence **Nie ma pani nic lepszego do roboty?** also keeps ma, not masz. The possessive of pani appears as **pani**: **Co najbardziej się pani podobało w pani poprzedniej pracy?**",
    "To a friend, the object forms are **ci** and **cię**: **Dziękuję ci z całego serca.** and **Mogę ci to udowodnić.** Warm thanks keep twój: **Jestem wdzięczny za Twoją pomoc.** The capital letter in Twoją and Twoja in these sentences is how they appear in the corpus.",
    "When you change listener inside a task, change the whole form with them: ci and twój for the friend, pański or pani with a third-person verb for the other person. Do not mix **masz** with **pan** in one clause."
   ],
   "ex": [
    [
     "Oto pańskie klucze.",
     "Here are your keys."
    ],
    [
     "To był pański pomysł.",
     "This was your idea."
    ],
    [
     "Pomoże mi pani rozwiązać tę zagadkę?",
     "Will you help me solve this puzzle?"
    ],
    [
     "Teraz Twoja kolej.",
     "Now it's your turn."
    ],
    [
     "Dziękuję ci z całego serca.",
     "Thank you from the bottom of my heart."
    ],
    [
     "Mogę ci to udowodnić.",
     "I can prove it to you."
    ]
   ],
   "drills": [
    [
     "Hand a man you do not know his keys.",
     [
      "Oto pańskie klucze."
     ]
    ],
    [
     "Tell a man you do not know that it was his idea.",
     [
      "To był pański pomysł."
     ]
    ],
    [
     "Ask a woman you do not know to help you solve a puzzle.",
     [
      "Pomoże mi pani rozwiązać tę zagadkę?"
     ]
    ],
    [
     "Tell your friend it is now their turn.",
     [
      "Teraz Twoja kolej."
     ]
    ],
    [
     "Thank your friend from the bottom of your heart.",
     [
      "Dziękuję ci z całego serca."
     ]
    ],
    [
     "Tell your friend you can prove it to them.",
     [
      "Mogę ci to udowodnić."
     ]
    ]
   ],
   "mistake": [
    "Oto twoje klucze, proszę pana.",
    "Oto pańskie klucze.",
    "For a man you address as pan, the possessive is pański (pańskie before a plural noun). Twój belongs to a friend."
   ]
  },
  "dialogue": {
   "title": "Klucze i zagadka",
   "lines": [
    [
     "A",
     "Oto pańskie klucze.",
     "Here are your keys."
    ],
    [
     "B",
     "To był pański pomysł.",
     "This was your idea."
    ],
    [
     "A",
     "Pomoże mi pani rozwiązać tę zagadkę?",
     "Will you help me solve this puzzle?"
    ],
    [
     "B",
     "Teraz Twoja kolej.",
     "Now it's your turn."
    ],
    [
     "A",
     "Dziękuję ci z całego serca.",
     "Thank you from the bottom of my heart."
    ]
   ],
   "qs": [
    {
     "q": "Which possessive does A use for the keys?",
     "a": [
      "pańskie",
      "the formal pański"
     ]
    },
    {
     "q": "How does A thank B at the end?",
     "a": [
      "Dziękuję ci z całego serca",
      "with ci, informally"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You return a set of keys to a man you do not know who dropped them. Hand them back using the formal form for him.",
    "criteria": [
     "Uses pańskie, the formal possessive",
     "Says Oto",
     "Names the klucze"
    ],
    "model": [
     "Oto pańskie klucze.",
     "Here are your keys."
    ],
    "evidence": [
     "Oto pańskie klucze.",
     "Here are your keys."
    ]
   },
   {
    "prompt": "You need help with a puzzle and a woman you do not know is nearby. Ask her politely, using the formal form and a third-person verb.",
    "criteria": [
     "Uses pani, not ty",
     "Uses the third-person verb pomoże",
     "Mentions the zagadkę"
    ],
    "model": [
     "Pomoże mi pani rozwiązać tę zagadkę?",
     "Will you help me solve this puzzle?"
    ],
    "evidence": [
     "Pomoże mi pani rozwiązać tę zagadkę?",
     "Will you help me solve this puzzle?"
    ]
   },
   {
    "prompt": "You and a close friend are taking turns at a game. Tell your friend informally that it is their turn.",
    "criteria": [
     "Uses Twoja, the ty possessive",
     "Says kolej",
     "Does not use pański"
    ],
    "model": [
     "Teraz Twoja kolej.",
     "Now it's your turn."
    ],
    "evidence": [
     "Teraz Twoja kolej.",
     "Now it's your turn."
    ]
   },
   {
    "prompt": "First thank your friend informally from the bottom of your heart. Then hand a man you do not know his keys, formally. Do both in one answer.",
    "criteria": [
     "Uses ci with the friend",
     "Uses pańskie with the man",
     "Changes register between the two sentences"
    ],
    "model": [
     "Dziękuję ci z całego serca. Oto pańskie klucze.",
     "Thank you from the bottom of my heart. Here are your keys."
    ],
    "evidence": [
     "Oto pańskie klucze.",
     "Here are your keys."
    ]
   }
  ]
 }
]);
