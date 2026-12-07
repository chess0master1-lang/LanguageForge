import { advBlock } from './_adv.js';

// Italian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IT_4 = advBlock('it', 50, [
 {
  "level": "A2",
  "title": "Pronto? Informal tu and polite Lei on the phone",
  "goal": "Make a phone call or leave a message, choosing tu for friends and Lei for people you do not know well.",
  "can": [
   "I can ask a friend Mi puoi …? and a stranger Mi può …? on the phone or in a message.",
   "I can ask someone to pass on a message with the polite Gli può dire di richiamare?",
   "I can match the small words to the register: ti or la, la tua or la sua."
  ],
  "words": [
   [
    "pronto?",
    "hello? (answering the phone)",
    "phrase"
   ],
   [
    "telefono",
    "telephone, phone",
    "n"
   ],
   [
    "numero di telefono",
    "phone number",
    "n"
   ],
   [
    "messaggio",
    "message",
    "n"
   ],
   [
    "lasciare",
    "to leave",
    "v"
   ],
   [
    "richiamare",
    "to call back",
    "v"
   ],
   [
    "mandare",
    "to send",
    "v"
   ],
   [
    "rispondere",
    "to answer",
    "v"
   ],
   [
    "risposta",
    "answer, reply",
    "n"
   ],
   [
    "signora",
    "madam, Mrs",
    "n"
   ],
   [
    "un momento",
    "one moment",
    "phrase"
   ],
   [
    "lezione",
    "lesson, class",
    "n"
   ],
   [
    "compiti",
    "homework",
    "n"
   ],
   [
    "malato",
    "ill, sick",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register on the phone: puoi or può, ti or la",
   "summary": "Change the verb and you change the register: Mi puoi mandare uno screenshot? is for a friend, Mi può mandare uno screenshot? is for a stranger (Can you send me a screenshot?).",
   "body": [
    "English has one word, 'you'. Italian makes you choose: **tu** for friends, family and children, **Lei** for adults you do not know well. The verb shows the choice, so you can usually leave out the pronoun: **Mi puoi mandare uno screenshot?** (tu) and **Mi può mandare uno screenshot?** (Lei) both mean 'Can you send me a screenshot?'",
    "The Lei form of the verb is the same as the he/she form: **hai** becomes **ha**, **puoi** becomes **può**, **stai** becomes **sta**. Compare **Come stai oggi?** with **Come sta oggi?**",
    "The small words change too. 'You' as an object is **ti** for a friend but **la** for a stranger: **La posso richiamare tra venti minuti?** (Can I call you back in twenty minutes?). 'Your' is **il tuo / la tua** for a friend but **il suo / la sua** for a stranger: **Grazie per la tua risposta** and **Grazie per la sua risposta**.",
    "Choose the register for each person, not for the whole call. Say **Gli può dire di richiamare?** if you do not know the person who answers the phone, and **Gli puoi dire di richiamare?** if it is a friend."
   ],
   "ex": [
    [
     "Mi puoi mandare uno screenshot?",
     "Can you send me a screenshot? (tu, informal)"
    ],
    [
     "Mi può mandare uno screenshot?",
     "Can you send me a screenshot? (Lei, polite)"
    ],
    [
     "Buongiorno. Come sta oggi?",
     "Good day. How are you today? (Lei, polite)"
    ],
    [
     "Gli può dire di richiamare?",
     "Can you tell him to call back? (Lei, polite)"
    ],
    [
     "La posso richiamare tra venti minuti?",
     "Can I call you back in twenty minutes? (Lei, polite)"
    ],
    [
     "Grazie per la tua risposta.",
     "Thanks for your reply. (tu, informal)"
    ]
   ],
   "drills": [
    [
     "Ask a customer (Lei): Can you send me a screenshot?",
     [
      "Mi può mandare uno screenshot?",
      "Può mandarmi uno screenshot?"
     ]
    ],
    [
     "Ask a friend (tu): Can you send me a screenshot?",
     [
      "Mi puoi mandare uno screenshot?",
      "Puoi mandarmi uno screenshot?"
     ]
    ],
    [
     "A woman you do not know answers the phone. Ask her (Lei): Can you tell him to call back?",
     [
      "Gli può dire di richiamare?",
      "Può dirgli di richiamare?"
     ]
    ],
    [
     "Write to your teacher (Lei): Thanks for your reply.",
     [
      "Grazie per la sua risposta."
     ]
    ],
    [
     "Tell a customer on the phone (Lei): Can I call you back in twenty minutes?",
     [
      "La posso richiamare tra venti minuti?",
      "Posso richiamarla tra venti minuti?"
     ]
    ],
    [
     "Ask, in the same words for everybody: Can I leave a message?",
     [
      "Posso lasciare un messaggio?"
     ]
    ]
   ],
   "mistake": [
    "Buongiorno, signora. Come stai oggi?",
    "Buongiorno, signora. Come sta oggi?",
    "Signora shows polite distance, so the verb must be the Lei form sta, not the tu form stai."
   ]
  },
  "dialogue": {
   "title": "Posso parlare con Tom?",
   "lines": [
    [
     "A",
     "Pronto?",
     "Hello?"
    ],
    [
     "B",
     "Buongiorno, signora. Sono Marco Neri. Posso parlare con Tom?",
     "Good morning, madam. This is Marco Neri. Can I speak to Tom?"
    ],
    [
     "A",
     "Un momento, per favore. Tom, puoi rispondere al telefono?",
     "One moment, please. Tom, can you answer the phone?"
    ],
    [
     "B",
     "Va bene, grazie.",
     "All right, thank you."
    ],
    [
     "A",
     "Mi dispiace, Tom non può venire adesso. Vuole lasciare un messaggio?",
     "I'm sorry, Tom can't come now. Would you like to leave a message?"
    ],
    [
     "B",
     "Sì, grazie. Gli può dire di richiamare?",
     "Yes, thank you. Can you tell him to call back?"
    ],
    [
     "A",
     "Certo. Tom ha il suo numero di telefono?",
     "Of course. Does Tom have your phone number?"
    ],
    [
     "B",
     "Sì, ha il mio numero. Grazie, signora.",
     "Yes, he has my number. Thank you, madam."
    ]
   ],
   "qs": [
    {
     "q": "What does Marco want Tom to do?",
     "a": [
      "call back",
      "call him back",
      "phone him"
     ]
    },
    {
     "q": "Who does the woman address with tu (puoi)?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Tre messaggi",
   "kind": "Letter",
   "paras": [
    [
     "Buongiorno, signora Rossi. Come sta? Domani non posso venire a lezione perché sono malato. Mi può mandare i compiti? Grazie, Marco Neri",
     "Good morning, Mrs Rossi. How are you? I can't come to class tomorrow because I'm ill. Can you send me the homework? Thank you, Marco Neri"
    ],
    [
     "Ciao Anna! Come stai? Sono malato e domani non vengo a lezione. Mi puoi mandare una foto del tuo libro? Ti chiamo stasera. Marco",
     "Hi Anna! How are you? I'm ill and I'm not coming to class tomorrow. Can you send me a photo of your book? I'll call you this evening. Marco"
    ],
    [
     "Buongiorno, Marco. Grazie per il suo messaggio. Posso mandarle i compiti stasera. Se ha una domanda, mi può chiamare domani. Maria Rossi",
     "Good morning, Marco. Thank you for your message. I can send you the homework this evening. If you have a question, you can call me tomorrow. Maria Rossi"
    ]
   ],
   "qs": [
    {
     "q": "Why can't Marco go to class?",
     "a": [
      "he is ill",
      "he's sick",
      "he is sick"
     ]
    },
    {
     "q": "What does he ask his friend Anna for?",
     "a": [
      "a photo of her book",
      "a photo of the book"
     ]
    },
    {
     "q": "Does the teacher address Marco with tu or with Lei?",
     "a": [
      "Lei",
      "with Lei",
      "formal"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You cannot go to your Italian class tomorrow. Write two short messages: one to your teacher, Mrs Rossi, and one to a friend in the class. Say why you are not coming and ask each of them for something.",
   "sub": "Lei forms (può, la, suo) all through the first message; tu forms (puoi, ti, tuo) all through the second; a fitting greeting for each.",
   "use": [
    "lezione",
    "malato",
    "mandare"
   ],
   "model": [
    "Buongiorno, signora Rossi. Domani non posso venire a lezione perché sono malato. Mi può mandare i compiti? La posso chiamare stasera? Ciao Anna! Domani non vengo a lezione. Mi puoi mandare una foto del tuo libro? Ti chiamo stasera.",
    "The same request appears twice, and the verb, the greeting and the pronoun (la, then ti) all change together."
   ]
  },
  "situations": [
   {
    "prompt": "You phone your doctor with a question. A receptionist you have never met answers and says the doctor (a man) is out. Ask her to tell him to call back.",
    "criteria": [
     "Uses the Lei form può, not puoi",
     "Uses gli for 'him'",
     "Asks for a call back with richiamare"
    ],
    "model": [
     "Gli può dire di richiamare?",
     "Can you tell him to call back?"
    ],
    "evidence": [
     "Gli può dire di richiamare?",
     "Can you tell him to call back?"
    ]
   },
   {
    "prompt": "At work you are on the phone with a customer, an adult you do not know. You have to stop now. Ask if you can call back in twenty minutes.",
    "criteria": [
     "Uses la (Lei), not ti, for 'you'",
     "Asks permission with posso",
     "Says when: tra venti minuti"
    ],
    "model": [
     "La posso richiamare tra venti minuti?",
     "Can I call you back in twenty minutes?"
    ],
    "evidence": [
     "La posso richiamare tra venti minuti?",
     "Can I call you back in twenty minutes?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "In albergo: polite Lei instructions, informal tu instructions",
  "goal": "Report a problem in a hotel and give instructions in the right register, switching between a stranger and a friend.",
  "can": [
   "I can turn a tu instruction (Aspetta, Leggi, Non fare) into a Lei instruction (Aspetti, Legga, Non faccia).",
   "I can place the pronoun correctly: chiamami to a friend, mi chiami to a guest.",
   "I can report a problem and ask politely for a solution with Potrebbe …?"
  ],
  "words": [
   [
    "albergo",
    "hotel",
    "n"
   ],
   [
    "camera",
    "room, bedroom",
    "n"
   ],
   [
    "chiave",
    "key",
    "n"
   ],
   [
    "chiudere a chiave",
    "to lock",
    "v"
   ],
   [
    "asciugamano",
    "towel",
    "n"
   ],
   [
    "riscaldamento",
    "heating",
    "n"
   ],
   [
    "funzionare",
    "to work (of a machine)",
    "v"
   ],
   [
    "riparare",
    "to repair, to fix",
    "v"
   ],
   [
    "rumore",
    "noise",
    "n"
   ],
   [
    "prenotazione",
    "reservation, booking",
    "n"
   ],
   [
    "aspettare",
    "to wait (for)",
    "v"
   ],
   [
    "bottiglia",
    "bottle",
    "n"
   ],
   [
    "avere bisogno di",
    "to need",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register in instructions: aspetta or aspetti, non fare or non faccia",
   "summary": "The same instruction has two forms: Chiamami se hai bisogno di me to a friend, Mi chiami se ha bisogno di me to a guest (Call me if you need me).",
   "body": [
    "You already know that tu and Lei have different imperatives. Now you must switch between them in one conversation. With regular verbs in -are, tu ends in **-a** and Lei in **-i**: **Aspetta** / **Aspetti**. With verbs like leggere and aprire it is the other way round, tu in **-i** and Lei in **-a**: **Leggi il contratto** / **Legga il contratto** (Read the contract), **Apri** / **Apra**.",
    "The pronoun moves. It is attached to the end of the tu form but stands before the Lei form: **Dammi la chiave della macchina, per favore** to a friend, **Mi dia la chiave della macchina, per favore** to a stranger.",
    "To say 'don't', tu uses **non** + infinitive and Lei uses **non** + the Lei imperative: **Non fare rumore!** / **Non faccia rumore!** (Don't make noise!)",
    "Everything else in the sentence follows the same choice. In **Mi chiami se ha bisogno di me**, both **chiami** and **ha** are Lei forms; to a friend both change: **Chiamami se hai bisogno di me**.",
    "When you want a service, a question with **potrebbe** is softer than an imperative, even a Lei imperative: **Potrebbe portare un'altra bottiglia d'acqua?** (Could you bring another bottle of water?)"
   ],
   "ex": [
    [
     "Aspetti qui finché non torno.",
     "Wait here until I come back. (Lei, polite)"
    ],
    [
     "Mi chiami se ha bisogno di me.",
     "Call me if you need me. (Lei, polite)"
    ],
    [
     "Chiamami se hai bisogno di me.",
     "Call me if you need me. (tu, informal)"
    ],
    [
     "Non faccia rumore!",
     "Don't make noise! (Lei, polite)"
    ],
    [
     "Non fare rumore!",
     "Don't make noise! (tu, informal)"
    ],
    [
     "Potrebbe portare un'altra bottiglia d'acqua?",
     "Could you bring another bottle of water? (Lei, polite request)"
    ]
   ],
   "drills": [
    [
     "Tell a hotel guest (Lei): Call me if you need me.",
     [
      "Mi chiami se ha bisogno di me."
     ]
    ],
    [
     "Tell a friend (tu): Don't make noise!",
     [
      "Non fare rumore!"
     ]
    ],
    [
     "Make it polite (Lei): Dammi la chiave della macchina, per favore.",
     [
      "Mi dia la chiave della macchina, per favore.",
      "Mi dia la chiave della macchina, per piacere."
     ]
    ],
    [
     "Make it informal (tu): Legga il contratto.",
     [
      "Leggi il contratto."
     ]
    ],
    [
     "Tell a guest (Lei): Give me just a minute.",
     [
      "Mi dia solo un minuto.",
      "Mi dia soltanto un minuto."
     ]
    ],
    [
     "Ask a waiter (Lei, with potrebbe): Could you bring another bottle of water?",
     [
      "Potrebbe portare un'altra bottiglia d'acqua?",
      "Potrebbe portare un'altra bottiglia di acqua?"
     ]
    ]
   ],
   "mistake": [
    "Chiamami se ha bisogno di me.",
    "Mi chiami se ha bisogno di me.",
    "Said to a hotel guest, chiamami is tu while ha is Lei. Use one register for one person: mi chiami goes with ha, chiamami goes with hai."
   ]
  },
  "dialogue": {
   "title": "Il riscaldamento non funziona",
   "lines": [
    [
     "A",
     "Buonasera. Ha una prenotazione?",
     "Good evening. Do you have a reservation?"
    ],
    [
     "B",
     "Sono già in camera, grazie. Ma il riscaldamento non funziona, e ci serve un asciugamano.",
     "I'm already in my room, thank you. But the heating doesn't work, and we need a towel."
    ],
    [
     "A",
     "Mi dispiace molto. Mi dia solo un minuto: chiamo qualcuno per ripararlo.",
     "I'm very sorry. Give me just a minute: I'll call someone to fix it."
    ],
    [
     "B",
     "Grazie. Potrebbe portare un'altra bottiglia d'acqua?",
     "Thank you. Could you bring another bottle of water?"
    ],
    [
     "A",
     "Certo. Aspetti qui, per favore.",
     "Of course. Wait here, please."
    ],
    [
     "B",
     "Pronto, Anna? Aspetta in camera e non chiudere a chiave la porta. Viene qualcuno a riparare il riscaldamento.",
     "Hello, Anna? Wait in the room and don't lock the door. Someone is coming to fix the heating."
    ],
    [
     "A",
     "Ecco l'acqua e l'asciugamano. Mi chiami se ha bisogno di me.",
     "Here are the water and the towel. Call me if you need me."
    ],
    [
     "B",
     "Grazie mille. È un albergo molto bello.",
     "Thank you very much. It's a very nice hotel."
    ]
   ],
   "qs": [
    {
     "q": "What is the problem with the room?",
     "a": [
      "the heating doesn't work",
      "the heating",
      "no heating"
     ]
    },
    {
     "q": "What does the guest tell Anna not to do?",
     "a": [
      "lock the door",
      "not lock the door"
     ]
    },
    {
     "q": "Which person does the guest address with tu?",
     "a": [
      "Anna"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are lending your flat to two people on two different weekends: Mrs Neri, whom you have never met, and your friend Anna. Write each of them a note with instructions about the key, the heating and noise (80–100 words in all).",
   "sub": "Lei imperatives with the pronoun before the verb for Mrs Neri; tu imperatives with the pronoun attached for Anna; at least one instruction with non in either note.",
   "use": [
    "riscaldamento",
    "rumore",
    "chiave"
   ],
   "model": [
    "Buongiorno, signora Neri. Apra la porta con la chiave piccola. Il riscaldamento fa un po' di rumore, ma non si preoccupi: funziona bene. Per cortesia, non faccia rumore dopo le dieci di sera. Mi chiami se ha bisogno di aiuto. Grazie e buon fine settimana! Ciao Anna! Apri la porta con la chiave piccola. Il riscaldamento fa un po' di rumore, ma non preoccuparti. Tu, però, non fare rumore dopo le dieci, per favore! Chiamami se hai bisogno di me.",
    "Each note keeps one register to the end: apra, non si preoccupi, non faccia, mi chiami, ha for Mrs Neri; apri, non preoccuparti, non fare, chiamami, hai for Anna."
   ]
  },
  "situations": [
   {
    "prompt": "You work at the front desk of a hotel. An elderly guest is going up to his room with his key. Tell him to call you if he needs help.",
    "criteria": [
     "Uses the Lei imperative chiami with mi before it",
     "Uses the Lei form ha, not hai",
     "Offers help without a tu form anywhere"
    ],
    "model": [
     "Mi chiami se ha bisogno di aiuto.",
     "Call me if you need help."
    ],
    "evidence": [
     "Mi chiami se ha bisogno di me.",
     "Call me if you need me."
    ]
   },
   {
    "prompt": "You are at the front desk. A guest you do not know asks for a towel while your little brother Luca is shouting beside you. Ask the guest for just a minute, then tell Luca not to make noise.",
    "criteria": [
     "Uses mi dia (Lei) with the guest, not dammi",
     "Uses non + infinitive (tu) with Luca",
     "Switches register between the two sentences"
    ],
    "model": [
     "Mi dia solo un minuto, per favore. Luca, non fare rumore!",
     "Give me just a minute, please. Luca, don't make noise!"
    ],
    "evidence": [
     "Non fare rumore!",
     "Don't make noise! (tu, informal)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Le dispiacerebbe …? Formal and informal requests at work",
  "goal": "Make delicate requests at work in either register and handle the moment when colleagues move from Lei to tu.",
  "can": [
   "I can ask someone to do something with Ti / Le dispiacerebbe + infinitive, and ask leave to do something with Ti / Le dispiace se …?",
   "I can make a request very courteous with Saresti / Sarebbe così gentile da + infinitive.",
   "I can propose a less formal footing with Vorrei che mi chiamasse … and then switch to tu."
  ],
  "words": [
   [
    "le dispiacerebbe",
    "would you mind (polite)",
    "phrase"
   ],
   [
    "prestare",
    "to lend",
    "v"
   ],
   [
    "così gentile da",
    "so kind as to",
    "phrase"
   ],
   [
    "tradurre",
    "to translate",
    "v"
   ],
   [
    "lentamente",
    "slowly",
    "adv"
   ],
   [
    "riunione",
    "meeting",
    "n"
   ],
   [
    "rapporto",
    "report",
    "n"
   ],
   [
    "ufficio",
    "office",
    "n"
   ],
   [
    "scrivania",
    "desk",
    "n"
   ],
   [
    "collega",
    "colleague",
    "n"
   ],
   [
    "direttore",
    "manager, director",
    "n"
   ],
   [
    "in privato",
    "in private",
    "adv"
   ],
   [
    "disturbare",
    "to disturb",
    "v"
   ],
   [
    "rimandare",
    "to postpone",
    "v"
   ],
   [
    "dare del tu",
    "to address someone as tu",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register in indirect requests: ti or le dispiacerebbe, così gentile da",
   "summary": "An indirect request can be informal or formal: Ti dispiacerebbe chiudere la porta? and Le dispiacerebbe chiudere la porta? both mean 'Would you mind shutting the door?'",
   "body": [
    "Indirect does not mean formal. **Ti dispiacerebbe chiudere la porta?** is indirect and informal; **Le dispiacerebbe chiudere la porta?** is indirect and formal. The verb **dispiacerebbe** stays the same in both; only **ti** or **le** shows the register. What you want the other person to do follows in the infinitive: **Le dispiacerebbe parlare più lentamente?**",
    "When you are the one who will do something and you want permission, use **se** + a verb that shows who acts: **Le dispiace se diamo un'occhiata?** (Do you mind if we have a look?) Compare the two: with the infinitive the listener acts, with **se diamo** we act.",
    "**Saresti così gentile da** (tu) and **Sarebbe così gentile da** (Lei) + infinitive are more elaborate. Watch the possessive, which must match: **Saresti così gentile da prestarmi il tuo libro?** but **Sarebbe così gentile da prestarmi il suo libro?**",
    "To suggest a less formal footing, you can say **Vorrei che mi chiamasse Tom** (I'd like you to call me Tom). After **vorrei che** the verb is in the imperfect subjunctive, and it too shows the register: **chiamasse** is said to someone you still address as Lei, **chiamassi** to someone you address as tu."
   ],
   "ex": [
    [
     "Le dispiacerebbe parlare più lentamente?",
     "Would you mind speaking more slowly? (Lei, formal)"
    ],
    [
     "Ti dispiacerebbe chiudere la porta?",
     "Would you mind shutting the door? (tu, informal)"
    ],
    [
     "Le dispiace se diamo un'occhiata?",
     "Do you mind if we have a look? (Lei, formal)"
    ],
    [
     "Saresti così gentile da prestarmi il tuo libro?",
     "Would you be so kind as to lend me your book? (tu, informal)"
    ],
    [
     "Sarebbe così gentile da prestarmi il suo libro?",
     "Would you be so kind as to lend me your book? (Lei, formal)"
    ],
    [
     "Vorrei che mi chiamasse Tom.",
     "I'd like you to call me Tom. (said to someone addressed as Lei)"
    ]
   ],
   "drills": [
    [
     "Ask a client (Lei, with dispiacerebbe): Would you mind speaking more slowly?",
     [
      "Le dispiacerebbe parlare più lentamente?"
     ]
    ],
    [
     "Ask a close colleague (tu, with dispiacerebbe): Would you mind shutting the door?",
     [
      "Ti dispiacerebbe chiudere la porta?"
     ]
    ],
    [
     "Make it formal (Lei): Saresti così gentile da prestarmi il tuo libro?",
     [
      "Sarebbe così gentile da prestarmi il suo libro?"
     ]
    ],
    [
     "Ask a client for permission (Lei, with dispiace se): Do you mind if we sit down?",
     [
      "Le dispiace se ci sediamo?"
     ]
    ],
    [
     "You still address a new colleague as Lei. Say, with vorrei che: I'd like you to call me Tom.",
     [
      "Vorrei che mi chiamasse Tom."
     ]
    ],
    [
     "Make it informal (tu): Potrei parlarle per un secondo?",
     [
      "Potrei parlarti per un secondo?",
      "Ti potrei parlare per un secondo?"
     ]
    ]
   ],
   "mistake": [
    "Sarebbe così gentile da prestarmi il tuo libro?",
    "Sarebbe così gentile da prestarmi il suo libro?",
    "Sarebbe is addressed to Lei, so 'your' must be il suo. A formal opening followed by il tuo mixes two registers in one sentence."
   ]
  },
  "dialogue": {
   "title": "Il primo giorno in ufficio",
   "lines": [
    [
     "A",
     "Mi scusi, la sto disturbando?",
     "Excuse me, am I disturbing you?"
    ],
    [
     "B",
     "No, si sieda. Come posso aiutarla?",
     "No, sit down. How can I help you?"
    ],
    [
     "A",
     "Le dispiacerebbe dare un'occhiata al mio rapporto?",
     "Would you mind taking a look at my report?"
    ],
    [
     "B",
     "Volentieri. Però vorrei che mi chiamasse Tom. Tra colleghi ci diamo del tu.",
     "Gladly. But I'd like you to call me Tom. Among colleagues we say tu to each other."
    ],
    [
     "A",
     "Grazie. Allora, Tom, ti dispiace se uso la tua scrivania per un minuto?",
     "Thank you. So, Tom, do you mind if I use your desk for a minute?"
    ],
    [
     "B",
     "No, per niente. Ma ecco il direttore. A lui diamo tutti del Lei.",
     "No, not at all. But here comes the manager. We all address him as Lei."
    ],
    [
     "A",
     "Buongiorno, direttore. Potrei parlarle per un secondo? Vorrei rimandare la riunione.",
     "Good morning, sir. Could I talk to you for a second? I'd like to postpone the meeting."
    ]
   ],
   "qs": [
    {
     "q": "What does the new colleague ask Tom to look at?",
     "a": [
      "a report",
      "her report",
      "his report",
      "the report"
     ]
    },
    {
     "q": "What does Tom suggest?",
     "a": [
      "calling him Tom",
      "using tu",
      "using first names"
     ]
    },
    {
     "q": "Why does the new colleague return to the Lei form at the end?",
     "a": [
      "because the manager is addressed as Lei",
      "she is talking to the manager",
      "he is talking to the manager"
     ]
    }
   ]
  },
  "text": {
   "title": "La nuova collega",
   "kind": "Story",
   "paras": [
    [
     "Quando Anna ha iniziato a lavorare nel nostro ufficio, dava del Lei a tutti. «Le dispiacerebbe chiudere la porta?», mi ha chiesto il primo giorno. Io mi sono girato per vedere con chi stesse parlando.",
     "When Anna started working in our office, she addressed everyone as Lei. 'Would you mind shutting the door?' she asked me on the first day. I turned round to see who she was talking to."
    ],
    [
     "«Vorrei che mi chiamassi Tom», le ho detto. Da quel giorno mi dà del tu, ma con il direttore è ancora molto formale. Se vuole rimandare una riunione, comincia sempre così: «Potrei parlarle in privato?»",
     "'I'd like you to call me Tom,' I told her. Since that day she has called me tu, but with the manager she is still very formal. If she wants to postpone a meeting, she always starts like this: 'Could I talk to you in private?'"
    ],
    [
     "Ieri, però, era stanca e ha confuso le due cose. A me ha chiesto: «Sarebbe così gentile da prestarmi il suo libro?» Al direttore, invece, ha detto: «Ti dispiace se uso la tua scrivania?» Lui ha sorriso e ha risposto: «No, per niente. Ma allora chiamami Marco anche in riunione!»",
     "Yesterday, though, she was tired and mixed the two things up. She asked me, 'Would you be so kind as to lend me your book?' (Lei). To the manager, on the other hand, she said, 'Do you mind if I use your desk?' (tu). He smiled and replied, 'Not at all. But then call me Marco in meetings too!'"
    ]
   ],
   "qs": [
    {
     "q": "Why did the narrator turn round on Anna's first day?",
     "a": [
      "to see who she was talking to",
      "because she addressed him as Lei",
      "he thought she was talking to someone else"
     ]
    },
    {
     "q": "Which register does the narrator himself use when he asks Anna to call him Tom?",
     "a": [
      "tu",
      "informal",
      "informal tu"
     ]
    },
    {
     "q": "How does the manager react to Anna's mistake?",
     "a": [
      "he smiles and asks her to call him Marco",
      "he smiles",
      "he jokes about it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You need more time for a report. Write two short messages (80–120 words in all): one to your manager, whom you address as Lei, asking to postpone a meeting; one to a colleague you are on tu terms with, asking for two favours.",
   "sub": "At least one request with dispiacerebbe + infinitive, one with dispiace se, and one with così gentile da; a reason for the manager; possessives and pronouns that match the register of each message.",
   "use": [
    "rimandare",
    "riunione",
    "rapporto"
   ],
   "model": [
    "Buongiorno, direttore. Le dispiacerebbe rimandare la riunione a giovedì? Non ho ancora finito di scrivere il rapporto, perché ieri il mio computer non funzionava. Se vuole, potrei parlarle in privato domani mattina e mostrarle la prima parte. La ringrazio per la comprensione. Ciao Anna, ti dispiace se domani uso la tua scrivania? La mia è vicino alla porta e c'è troppo rumore. Saresti anche così gentile da prestarmi il tuo dizionario? Devo tradurre il rapporto in inglese. Grazie mille! A domani!",
    "The manager gets a request, a reason and an offer, all in Lei; Anna gets the same kind of indirect request with ti, tua and tuo."
   ]
  },
  "situations": [
   {
    "prompt": "At a conference you meet a professor you have never spoken to. You would like to read the book she is holding. Ask her, very courteously, to lend it to you.",
    "criteria": [
     "Opens with Sarebbe così gentile da, or Le dispiacerebbe",
     "Uses il suo, not il tuo",
     "States the request in the infinitive"
    ],
    "model": [
     "Sarebbe così gentile da prestarmi il suo libro?",
     "Would you be so kind as to lend me your book?"
    ],
    "evidence": [
     "Sarebbe così gentile da prestarmi il suo libro?",
     "Would you be so kind as to lend me your book? (Lei, formal)"
    ]
   },
   {
    "prompt": "You are on a video call with a new client who speaks very fast, and there is noise from the corridor. First ask your friend and colleague Anna, beside you, whether she would mind shutting the door. Then ask the client whether he would mind speaking more slowly.",
    "criteria": [
     "Uses ti dispiacerebbe (tu) with Anna",
     "Uses le dispiacerebbe (Lei) with the client",
     "Keeps both requests indirect, with an infinitive"
    ],
    "model": [
     "Anna, ti dispiacerebbe chiudere la porta? Mi scusi, le dispiacerebbe parlare più lentamente?",
     "Anna, would you mind shutting the door? Excuse me, would you mind speaking more slowly?"
    ],
    "evidence": [
     "Le dispiacerebbe parlare più lentamente?",
     "Would you mind speaking more slowly? (Lei, formal)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal correspondence: a complaint in professional register",
  "goal": "Conduct a dispute in writing in professional Italian, firm about the facts and neutral about blame, and retell it informally to a friend.",
  "can": [
   "I can write in an institutional voice with Ci scusiamo per … and La ringraziamo per …, and judge how much such a sentence really admits.",
   "I can state a failure without accusing anyone, using the passive: Il contratto non è stato firmato.",
   "I can press a claim with ritenere che + congiuntivo, in tal senso and entro, then retell the same dispute to a friend in tu."
  ],
  "words": [
   [
    "reclamo",
    "complaint",
    "n"
   ],
   [
    "rimborso",
    "refund, reimbursement",
    "n"
   ],
   [
    "clausola",
    "clause",
    "n"
   ],
   [
    "contratto di locazione",
    "lease, tenancy agreement",
    "n"
   ],
   [
    "in tal senso",
    "to that effect, in that regard",
    "phrase"
   ],
   [
    "disagio",
    "inconvenience; unease",
    "n"
   ],
   [
    "scusarsi",
    "to apologise",
    "v"
   ],
   [
    "malinteso",
    "misunderstanding",
    "n"
   ],
   [
    "segnalare",
    "to report, to point out",
    "v"
   ],
   [
    "ritenere",
    "to consider, to hold (an opinion)",
    "v"
   ],
   [
    "fino a nuovo avviso",
    "until further notice",
    "phrase"
   ],
   [
    "entro",
    "by, within (a deadline)",
    "prep"
   ],
   [
    "assistenza",
    "assistance",
    "n"
   ],
   [
    "in attesa di",
    "awaiting, pending",
    "phrase"
   ],
   [
    "danneggiare",
    "to damage",
    "v"
   ],
   [
    "soffitto",
    "ceiling",
    "n"
   ]
  ],
  "grammar": {
   "title": "Professional register: institutional voice, neutral blame, firm claims",
   "summary": "Professional Italian can leave the person responsible unnamed: Il contratto non è stato firmato (The contract hasn't been signed) states the failure without saying whose it is.",
   "body": [
    "**The institutional voice.** An organisation can write as 'we', even when one person holds the pen: **Ci scusiamo per qualsiasi disagio** and **La ringraziamo per la sua assistenza**. Read such sentences critically. **Qualsiasi disagio** ('any inconvenience') apologises without admitting that a particular inconvenience took place.",
    "**Apologising and thanking for an act.** After **scusarsi per** and **grazie per**, a completed act can go into the past infinitive, **aver(e)** + participle: **Devo scusarmi per non aver scritto per così tanto tempo**. The negative **non** comes before **aver**. The structure is not formal in itself; compare the everyday **Grazie per avermi chiamato**.",
    "**Neutral about blame.** Compare **Avrebbe dovuto partecipare alla riunione** (You should have attended the meeting) with **Il contratto non è stato firmato**. The first is a reproach, even though it uses Lei. The second names no agent: the reader may know very well who did not sign, but the sentence does not say so. Register is therefore not only a matter of pronouns.",
    "**Firm about the claim.** To commit yourself to a position, use **ritenere che** + congiuntivo: **Riteniamo che l'affido rappresenti una zona sicura per questi bambini**. To ask for evidence without raising your voice, refer back with **in tal senso**: **C'è una clausola in tal senso nel contratto di locazione?** Three words sum up the claim the other side has just made, and the question asks where it is written.",
    "**Capitals.** Some writers give the polite forms a capital, even inside the sentence: **Grazie per la Sua risposta**. Others write **Grazie per la sua risposta**. Choose one and keep to it throughout a letter."
   ],
   "ex": [
    [
     "Ci scusiamo per qualsiasi disagio.",
     "We apologize for any inconvenience."
    ],
    [
     "La ringraziamo per la sua assistenza.",
     "We thank you for your guidance."
    ],
    [
     "Devo scusarmi per non aver scritto per così tanto tempo.",
     "I must apologize for not having written for such a long time."
    ],
    [
     "Il contratto non è stato firmato.",
     "The contract hasn't been signed."
    ],
    [
     "C'è una clausola in tal senso nel contratto di locazione?",
     "Is there a clause in the lease regarding that?"
    ],
    [
     "Riteniamo che l'affido rappresenti una zona sicura per questi bambini.",
     "We perceive the Foster Care System to be a safety zone for these children."
    ]
   ],
   "drills": [
    [
     "Write for a company: We apologize for any inconvenience.",
     [
      "Ci scusiamo per qualsiasi disagio.",
      "Ci scusiamo per qualunque disagio."
     ]
    ],
    [
     "Remove the accusation. Use the passive with il contratto as subject: Lei non ha firmato il contratto.",
     [
      "Il contratto non è stato firmato."
     ]
    ],
    [
     "Begin with Devo: I must apologize for not having written for such a long time.",
     [
      "Devo scusarmi per non aver scritto per così tanto tempo.",
      "Devo scusarmi per non avere scritto per così tanto tempo."
     ]
    ],
    [
     "The landlord's office claims that you must pay. Ask, with in tal senso: Is there a clause in the lease regarding that?",
     [
      "C'è una clausola in tal senso nel contratto di locazione?"
     ]
    ],
    [
     "Rewrite for someone you address as Lei: Ti ringrazio per l'avvertimento.",
     [
      "La ringrazio per l'avvertimento."
     ]
    ],
    [
     "Write for a shop: We are closed until further notice.",
     [
      "Siamo chiusi fino a nuovo avviso.",
      "Siamo chiuse fino a nuovo avviso."
     ]
    ]
   ],
   "mistake": [
    "Riteniamo che il tetto deve essere riparato.",
    "Riteniamo che il tetto debba essere riparato.",
    "In careful written Italian, ritenere che is followed by the subjunctive: debba, not deve, just as in Riteniamo che l'affido rappresenti …"
   ]
  },
  "dialogue": {
   "title": "Un reclamo",
   "lines": [
    [
     "A",
     "Buongiorno. Ha presentato un reclamo?",
     "Good morning. Have you filed a complaint?"
    ],
    [
     "B",
     "Sì, tre settimane fa, ma non ho ancora ricevuto una risposta. Entra acqua dal tetto e mi è stato detto che dovrei pagare io.",
     "Yes, three weeks ago, but I haven't received a reply yet. Water is coming in through the roof, and I was told that I would have to pay."
    ],
    [
     "A",
     "È sicuramente un malinteso. Ci scusiamo per qualsiasi disagio.",
     "That's surely a misunderstanding. We apologize for any inconvenience."
    ],
    [
     "B",
     "La ringrazio, ma vorrei una risposta precisa. C'è una clausola in tal senso nel contratto di locazione?",
     "Thank you, but I would like a precise answer. Is there a clause in the lease to that effect?"
    ],
    [
     "A",
     "Mi dia solo un minuto. Luca, dammi il contratto del signor Neri e controlla se c'è scritto qualcosa sul tetto.",
     "Give me just a minute. Luca, give me Mr Neri's contract and check whether anything is written about the roof."
    ],
    [
     "B",
     "Aspetto volentieri. Ritengo però che il tetto debba essere riparato entro venerdì.",
     "I'm happy to wait. I do, however, consider that the roof must be repaired by Friday."
    ],
    [
     "A",
     "Ha ragione, signor Neri: non c'è nessuna clausola in tal senso. Per il rimborso, le suggerisco di scrivere al direttore.",
     "You are right, Mr Neri: there is no clause to that effect. For the refund, I suggest you write to the manager."
    ],
    [
     "B",
     "Lo farò oggi stesso. La ringrazio per la sua assistenza.",
     "I'll do so this very day. Thank you for your assistance."
    ]
   ],
   "qs": [
    {
     "q": "Which claim does in tal senso refer back to in Mr Neri's question?",
     "a": [
      "that he has to pay",
      "that he would have to pay for the repair",
      "that the tenant must pay"
     ]
    },
    {
     "q": "To whom does the employee switch to tu, and for what?",
     "a": [
      "Luca, to get and check the contract",
      "to Luca, for the contract",
      "her colleague Luca, to check the contract"
     ]
    },
    {
     "q": "What does the employee concede?",
     "a": [
      "there is no such clause",
      "that there is no clause to that effect",
      "Mr Neri is right"
     ]
    }
   ]
  },
  "text": {
   "title": "La stessa storia, due volte",
   "kind": "Letter",
   "paras": [
    [
     "Gentile direttore, devo scusarmi per non aver scritto prima. Da qualche settimana, nell'appartamento che ho preso in affitto due anni fa, entra acqua dal tetto, e il soffitto della camera da letto è stato gravemente danneggiato. Il problema è già stato segnalato due volte al Suo ufficio, ma finora non è arrivata alcuna risposta.",
     "Dear Sir, I must apologise for not having written sooner. For some weeks, in the flat that I rented two years ago, water has been coming in through the roof, and the bedroom ceiling has been seriously damaged. The problem has already been reported to your office twice, but so far no reply has arrived."
    ],
    [
     "Secondo un Suo collega, dovrei essere io a pagare la riparazione. Sono certo che si tratti di un malinteso, poiché nel contratto di locazione non c'è alcuna clausola in tal senso. Ritengo pertanto che il tetto debba essere riparato entro la fine del mese, prima che la situazione diventi pericolosa, e Le chiedo il rimborso di quanto ho già pagato per il soffitto. In attesa di una Sua risposta, La ringrazio per l'assistenza. Cordiali saluti, Marco Neri",
     "According to a colleague of yours, I should be the one to pay for the repair. I am certain that this is a misunderstanding, since the lease contains no clause to that effect. I therefore consider that the roof must be repaired by the end of the month, before the situation becomes dangerous, and I ask you to refund what I have already paid for the ceiling. Awaiting your reply, I thank you for your assistance. Kind regards, Marco Neri"
    ],
    [
     "Ciao Anna, scusami se non ti ho ancora chiamata, ma qui è un disastro. Entra acqua dal tetto, l'ho detto due volte a quelli dell'ufficio e non mi ha risposto nessuno. E adesso uno di loro vuole che paghi io! Ma io il contratto l'ho letto, e non c'è scritto niente del genere. Ho appena mandato una lettera al direttore, tutta «ritengo» e «cordiali saluti». Se non mi danno i soldi, la prossima sarà meno cordiale.",
     "Hi Anna, sorry I haven't called you yet, but it's a disaster here. Water is coming in through the roof, I've told the people at the office twice and nobody has answered me. And now one of them wants me to pay! But I've read the contract, and nothing of the kind is written there. I've just sent the manager a letter, all 'I consider' and 'kind regards'. If they don't give me the money, the next one will be less cordial."
    ]
   ],
   "qs": [
    {
     "q": "In the letter, how does Marco avoid saying that the office ignored him?",
     "a": [
      "he says no reply has arrived",
      "with 'no reply has arrived'",
      "he makes the reply the subject"
     ]
    },
    {
     "q": "Which two things does he ask the manager for?",
     "a": [
      "repair of the roof and a refund",
      "the roof repaired by the end of the month and a refund",
      "roof repair and refund"
     ]
    },
    {
     "q": "What does the letter call a misunderstanding?",
     "a": [
      "that he should pay for the repair",
      "the claim that he must pay",
      "that he has to pay"
     ]
    },
    {
     "q": "What does the last sentence of the message to Anna imply?",
     "a": [
      "he will be tougher if he is not refunded",
      "his next letter will be harsher",
      "he is ready to get angry"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Something in your rented flat no longer works and the landlord's office has not replied. Write (a) a formal letter to the manager and (b) a short message to a friend about the same problem, 120–170 words in all. The letter must press a claim without accusing anyone directly; the message may say what you really think.",
   "sub": "In the letter: a past infinitive after scusarsi per, at least one agentless passive, ritenere che + congiuntivo, a deadline with entro, consistent Lei forms. In the message: tu, active verbs with the people responsible as subjects, and the same facts.",
   "use": [
    "rimborso",
    "malinteso",
    "in tal senso"
   ],
   "model": [
    "Gentile direttore, devo scusarmi per non aver scritto prima. Il riscaldamento del mio appartamento non funziona da dieci giorni, e il problema è già stato segnalato al Suo ufficio. Mi è stato detto che dovrei pagare io la riparazione. Si tratta sicuramente di un malinteso, perché nel contratto di locazione non c'è alcuna clausola in tal senso. Ritengo che il riscaldamento debba essere riparato entro venerdì; altrimenti Le chiederò il rimborso di una parte dei soldi che ho pagato questo mese. In attesa di una Sua risposta, La ringrazio. Cordiali saluti, Marco Neri. Ciao Anna, il riscaldamento non funziona da dieci giorni e quelli dell'ufficio non fanno niente! Vogliono anche che paghi io. Ho scritto una lettera molto formale, ma sono davvero arrabbiato. Posso venire da te a fare una doccia calda?",
    "The letter keeps every failure agentless (è già stato segnalato, mi è stato detto) yet sets a deadline and a consequence; the message names the culprits as subjects: quelli dell'ufficio non fanno niente."
   ]
  },
  "situations": [
   {
    "prompt": "You run the office of a small museum that has to close because of damage to the roof. Write the two-sentence notice for the door: closed until further notice, and an apology to the public.",
    "criteria": [
     "Uses the institutional noi (siamo, ci scusiamo), not io",
     "Uses fino a nuovo avviso",
     "Apologises for inconvenience with disagio, without naming anyone at fault"
    ],
    "model": [
     "Siamo chiusi fino a nuovo avviso. Ci scusiamo per qualsiasi disagio.",
     "We are closed until further notice. We apologize for any inconvenience."
    ],
    "evidence": [
     "Ci scusiamo per qualsiasi disagio.",
     "We apologize for any inconvenience."
    ]
   },
   {
    "prompt": "You are in the office of the company that owns your flat. The manager, whom you address as Lei, warns you that tenants must pay for the roof. Thank him for the warning and challenge the claim by asking whether the lease says so. Then turn to your flatmate Anna, who is about to sign a paper, and tell her not to sign anything.",
    "criteria": [
     "Thanks the manager with La ringrazio, not ti ringrazio",
     "Challenges the claim with a question containing in tal senso, not an accusation",
     "Switches to tu with Anna: non + infinitive"
    ],
    "model": [
     "La ringrazio per l'avvertimento. C'è una clausola in tal senso nel contratto di locazione? Anna, non firmare niente!",
     "Thank you for the warning. Is there a clause in the lease to that effect? Anna, don't sign anything!"
    ],
    "evidence": [
     "C'è una clausola in tal senso nel contratto di locazione?",
     "Is there a clause in the lease regarding that?"
    ]
   }
  ]
 }
]);
