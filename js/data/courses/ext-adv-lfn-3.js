import { advBlock } from './_adv.js';

// Lingua Franca Nova B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LFN_3 = advBlock('lfn', 30, [
 {
  "level": "A2",
  "title": "Polite address: senior, seniorel and pardona me",
  "goal": "Greet and address a stranger politely with a title and open a question with pardona me.",
  "can": [
   "I can greet a person by name (Bon dia, Tom.) or by title (Bon matina, senior. / Bon matina, seniorel.).",
   "I can hand something over with a title at the end: Ave asi tua nota de reseta, senior.",
   "I can excuse myself before speaking with Pardona me or Pardona la interompe."
  ],
  "words": [
   [
    "senior",
    "sir",
    "n"
   ],
   [
    "seniorel",
    "ma'am",
    "n"
   ],
   [
    "pardona",
    "pardon, excuse",
    "v"
   ],
   [
    "disturba",
    "bother, disturb",
    "v"
   ],
   [
    "interompe",
    "interrupt",
    "v"
   ],
   [
    "reseta",
    "receipt, recipe",
    "n"
   ],
   [
    "nota",
    "note, bill",
    "n"
   ],
   [
    "consela",
    "advice",
    "n"
   ],
   [
    "valuosa",
    "valuable",
    "adj"
   ],
   [
    "stranjer",
    "stranger",
    "n"
   ],
   [
    "grasias",
    "thanks",
    "n"
   ]
  ],
  "grammar": {
   "title": "Titles and pardona me for polite address",
   "summary": "Bon matina, senior. means Good morning, sir.: a title after a comma addresses the person politely.",
   "body": [
    "A greeting can address a person by name or by title. **Bon dia, Tom.** (Good morning, Tom.) names the person. **Bon matina, senior.** (Good morning, sir.) and **Bon matina, seniorel.** (Good morning, ma'am.) use a title instead of a name, written after a comma. The corpus glosses senior as sir and seniorel as ma'am.",
    "A title can also close a statement made to a customer: **Ave asi tua nota de reseta, senior.** (Here's your receipt, sir.) The title comes last, after a comma, and the rest of the sentence is unchanged.",
    "To speak to someone who is busy or who you do not know, open with **Pardona me**. The corpus shows **Pardona me, ce me disturba tu.** (Excuse me for bothering you.) and **Pardona la interompe.** (Pardon the interruption.) You say it first and then give your question or statement.",
    "Thanks are expressed with grasias: **Multe grasias; acel ia es perfeta.** (Thank you very much; that was perfect.) and **Grasias per tua consela valuosa.** (Thanks for your valuable advice.) The sentences show the title, pardona me and grasias used in different positions; this unit teaches what is attested and does not claim more rules than that."
   ],
   "ex": [
    [
     "Bon dia, Tom.",
     "Good morning, Tom."
    ],
    [
     "Bon matina, senior.",
     "Good morning, sir."
    ],
    [
     "Bon matina, seniorel.",
     "Good morning, ma'am."
    ],
    [
     "Ave asi tua nota de reseta, senior.",
     "Here's your receipt, sir."
    ],
    [
     "Pardona me, ce me disturba tu.",
     "Excuse me for bothering you."
    ],
    [
     "Pardona la interompe.",
     "Pardon the interruption."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Good morning, sir.",
     [
      "Bon matina, senior."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Good morning, ma'am.",
     [
      "Bon matina, seniorel."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Here's your receipt, sir.",
     [
      "Ave asi tua nota de reseta, senior."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Excuse me for bothering you.",
     [
      "Pardona me, ce me disturba tu."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Pardon the interruption.",
     [
      "Pardona la interompe."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Thank you very much; that was perfect.",
     [
      "Multe grasias; acel ia es perfeta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the shop counter",
   "lines": [
    [
     "A",
     "Bon matina, seniorel.",
     "Good morning, ma'am."
    ],
    [
     "B",
     "Pardona me, ce me disturba tu.",
     "Excuse me for bothering you."
    ],
    [
     "A",
     "Ave asi tua nota de reseta, seniorel.",
     "Here's your receipt, ma'am."
    ],
    [
     "B",
     "Multe grasias; acel ia es perfeta.",
     "Thank you very much; that was perfect."
    ],
    [
     "A",
     "Grasias denova.",
     "Thanks again."
    ]
   ],
   "qs": [
    {
     "q": "What title does the clerk use for the customer?",
     "a": [
      "seniorel",
      "ma'am"
     ]
    },
    {
     "q": "How does the customer open her words?",
     "a": [
      "Pardona me",
      "with pardona me"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You greet a woman you do not know at a shop counter early in the morning. Address her politely with a title.",
    "criteria": [
     "Greets with Bon matina",
     "Uses the title seniorel after a comma",
     "Does not use a first name"
    ],
    "model": [
     "Bon matina, seniorel.",
     "Good morning, ma'am."
    ],
    "evidence": [
     "Bon matina, seniorel.",
     "Good morning, ma'am."
    ]
   },
   {
    "prompt": "You are a clerk handing a man you do not know his receipt. Address him politely at the end of the sentence.",
    "criteria": [
     "Says Ave asi tua nota de reseta",
     "Ends with the title senior after a comma"
    ],
    "model": [
     "Ave asi tua nota de reseta, senior.",
     "Here's your receipt, sir."
    ],
    "evidence": [
     "Ave asi tua nota de reseta, senior.",
     "Here's your receipt, sir."
    ]
   },
   {
    "prompt": "You must speak to a stranger who is busy and you want to excuse yourself for bothering them first.",
    "criteria": [
     "Opens with Pardona me",
     "Adds ce me disturba tu to name the bother"
    ],
    "model": [
     "Pardona me, ce me disturba tu.",
     "Excuse me for bothering you."
    ],
    "evidence": [
     "Pardona me, ce me disturba tu.",
     "Excuse me for bothering you."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite requests: per favore, esce tu pote and ta pote",
  "goal": "Make a request as a command with per favore or as a question with esce tu pote, esce me pote or ta pote.",
  "can": [
   "I can add per favore to a command, at the start or the end: Contata me plu tarde, per favore.",
   "I can ask Esce tu pote ...? or Esce tu ta pote ...? to ask someone to do something.",
   "I can ask for permission with Esce me pote ...? and Esce me ta pote ...?."
  ],
  "words": [
   [
    "servor",
    "waiter",
    "n"
   ],
   [
    "menu",
    "menu",
    "n"
   ],
   [
    "caxa",
    "box",
    "n"
   ],
   [
    "salon",
    "living room",
    "n"
   ],
   [
    "patatas",
    "potatoes",
    "n"
   ],
   [
    "talia",
    "slice, cut",
    "v"
   ],
   [
    "trae",
    "bring",
    "v"
   ],
   [
    "contata",
    "contact",
    "v"
   ],
   [
    "lava",
    "wash",
    "v"
   ],
   [
    "atende",
    "look after",
    "v"
   ],
   [
    "vejetales",
    "vegetables",
    "n"
   ],
   [
    "tradui",
    "translate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Requests: per favore, esce tu pote and ta pote",
   "summary": "Esce tu pote trae esta caxa a en la salon, per favore? means Can you bring this box into the living room, please?",
   "body": [
    "A request can be a command with **per favore**. The corpus shows it at the start, **Per favore, tradui esta a engles.** (Please translate this into English.), and at the end, **Contata me plu tarde, per favore.** (Please contact me later.) A command to a waiter looks the same: **Servor, la fatura, per favore.** (Waiter, check please.)",
    "A request can also be a question with **Esce tu pote ...?**, glossed Can you ...? in **Esce tu pote atende la enfantes per un momento?** (Can you take care of the children for a moment?) Per favore can be added at the end: **Esce tu pote trae esta caxa a en la salon, per favore?** (Can you bring this box into the living room, please?) and **Esce tu pote fa acel en otra loca, per favore?** (Can you please do that somewhere else?)",
    "Putting **ta** before pote changes the gloss from Can you to Could you: **Esce tu ta pote talia la patatas?** (Could you slice the potatoes?) and **Esce tu ta pote espeta asi, per favore?** (Could you please wait here?) The corpus shows ta pote glossed with could; it does not state a rule beyond that.",
    "To ask for permission, put me after esce: **Esce me pote abri la cortina?** (Can I open the curtain?) and **Esce me ta pote vide la menu, per favore?** (May I see a menu, please?) Compare the three frames: the command with per favore, the question with pote, and the question with ta pote. All three are attested requests; choose the question forms when the situation asks you to ask rather than to instruct."
   ],
   "ex": [
    [
     "Per favore, tradui esta a engles.",
     "Please translate this into English."
    ],
    [
     "Contata me plu tarde, per favore.",
     "Please contact me later."
    ],
    [
     "Esce tu pote trae esta caxa a en la salon, per favore?",
     "Can you bring this box into the living room, please?"
    ],
    [
     "Esce tu pote fa acel en otra loca, per favore?",
     "Can you please do that somewhere else?"
    ],
    [
     "Esce tu ta pote talia la patatas?",
     "Could you slice the potatoes?"
    ],
    [
     "Esce me ta pote vide la menu, per favore?",
     "May I see a menu, please?"
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Please translate this into English.",
     [
      "Per favore, tradui esta a engles."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Please contact me later.",
     [
      "Contata me plu tarde, per favore."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Can you please do that somewhere else?",
     [
      "Esce tu pote fa acel en otra loca, per favore?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: Could you slice the potatoes?",
     [
      "Esce tu ta pote talia la patatas?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: May I see a menu, please?",
     [
      "Esce me ta pote vide la menu, per favore?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: Waiter, check please.",
     [
      "Servor, la fatura, per favore."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the restaurant",
   "lines": [
    [
     "A",
     "Esce me ta pote vide la menu, per favore?",
     "May I see a menu, please?"
    ],
    [
     "B",
     "Esce tu ta pote espeta asi, per favore?",
     "Could you please wait here?"
    ],
    [
     "A",
     "Servor, tre cafes, per favore.",
     "Waiter, three coffees, please."
    ],
    [
     "B",
     "Me va aida tu.",
     "I will help you."
    ],
    [
     "A",
     "Servor, la fatura, per favore.",
     "Waiter, check please."
    ],
    [
     "B",
     "Ave asi tua nota de reseta, senior.",
     "Here's your receipt, sir."
    ],
    [
     "A",
     "Multe grasias; acel ia es perfeta.",
     "Thank you very much; that was perfect."
    ]
   ],
   "qs": [
    {
     "q": "What does the customer first ask to see?",
     "a": [
      "the menu",
      "a menu"
     ]
    },
    {
     "q": "What does the customer ask for at the end of the meal?",
     "a": [
      "the check",
      "the bill",
      "la fatura"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask a colleague you do not know well to bring a box into the living room. Ask politely as a question, not as an order.",
    "criteria": [
     "Uses the question frame Esce tu pote",
     "Adds per favore at the end",
     "Names the box and the living room"
    ],
    "model": [
     "Esce tu pote trae esta caxa a en la salon, per favore?",
     "Can you bring this box into the living room, please?"
    ],
    "evidence": [
     "Esce tu pote trae esta caxa a en la salon, per favore?",
     "Can you bring this box into the living room, please?"
    ]
   },
   {
    "prompt": "You are a guest at a restaurant and want to look at the menu. Ask permission with a question.",
    "criteria": [
     "Uses Esce me ta pote to ask permission",
     "Adds per favore at the end"
    ],
    "model": [
     "Esce me ta pote vide la menu, per favore?",
     "May I see a menu, please?"
    ],
    "evidence": [
     "Esce me ta pote vide la menu, per favore?",
     "May I see a menu, please?"
    ]
   },
   {
    "prompt": "You ask a stranger to wait for you. Use the could-form of the question and add the polite word.",
    "criteria": [
     "Uses Esce tu ta pote",
     "Adds per favore at the end"
    ],
    "model": [
     "Esce tu ta pote espeta asi, per favore?",
     "Could you please wait here?"
    ],
    "evidence": [
     "Esce tu ta pote talia la patatas?",
     "Could you slice the potatoes?"
    ]
   }
  ]
 }
]);
