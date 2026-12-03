import { advBlock } from './_adv.js';

// Galician B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GL_3 = advBlock('gl', 36, [
 {
  "level": "B1",
  "title": "Register in practice: ti or vostede inside one conversation",
  "goal": "Choose between the informal ti forms and the polite vostede forms for each person you speak to, and switch between them within one task.",
  "can": [
   "I can ask a friend Como te chamas? and a stranger Como se chama?.",
   "I can ask a friend Podo facerche unha última pregunta? and a stranger Podo preguntarlle o seu nome?.",
   "I can make a polite request to a stranger with Desculpe or Por favor, fale máis amodo."
  ],
  "words": [
   [
    "desculpe",
    "excuse me (polite)",
    "phrase"
   ],
   [
    "amodo",
    "slowly",
    "adv"
   ],
   [
    "dereita",
    "right",
    "n"
   ],
   [
    "esquerda",
    "left",
    "n"
   ],
   [
    "estación",
    "station",
    "n"
   ],
   [
    "repítao",
    "repeat it (polite command)",
    "v"
   ],
   [
    "preguntarlle",
    "to ask him or her (polite you)",
    "v"
   ],
   [
    "leite",
    "milk",
    "n"
   ],
   [
    "relixioso",
    "religious",
    "adj"
   ],
   [
    "bolígrafo",
    "ballpoint pen",
    "n"
   ],
   [
    "algo",
    "something, any",
    "adv"
   ],
   [
    "axúdeme",
    "help me (polite command)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Switching address inside one conversation",
   "summary": "Use Como te chamas? with a friend and Como se chama? with a person you address politely: the choice follows the person, not the topic.",
   "body": [
    "You already know that a friend gets the ti form and a person addressed politely gets the vostede form. In this unit you practise choosing between them inside one task. Compare **Como te chamas?** (What is your name?, to a friend) with **Como se chama?** (to a person addressed politely): the polite question uses the same verb ending that the corpus shows with ela and el, as in Como se chama ela?.",
    "Questions with podo show the same split. To a friend you attach **che** to the infinitive: **Podo facerche unha última pregunta?** To a person you address politely you attach **lle** and use **o seu**: **Podo preguntarlle o seu nome?**. The friend form uses túa/teu, the polite form uses seu.",
    "Polite requests and questions often add the word **vostede** or open with **Desculpe**: **Ten vostede algo de leite?** and **Desculpe, onde está a estación?**. Polite commands end in -e or -a (**fale**, **repita**, **xire**), while the friend commands in the same corpus are **ven**, **saca** and **senta**: compare **Por favor, fale máis amodo.** with **Por favor, ven tan axiña como sexa posíbel.**",
    "When one task has two addressees, decide for each sentence who is listening. A stranger gets Desculpe, … and the polite form; the friend next to you gets the ti form."
   ],
   "ex": [
    [
     "Como te chamas?",
     "What is your name? (to a friend)"
    ],
    [
     "Como se chama?",
     "What is your name? (to a person addressed politely)"
    ],
    [
     "Podo facerche unha última pregunta?",
     "Can I ask you one final question? (to a friend)"
    ],
    [
     "Podo preguntarlle o seu nome?",
     "May I ask your name? (to a person addressed politely)"
    ],
    [
     "Ten vostede algo de leite?",
     "Do you have any milk? (polite)"
    ],
    [
     "Por favor, ven tan axiña como sexa posíbel.",
     "Please come as soon as possible. (to a friend)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: What is your name?",
     [
      "Como te chamas?"
     ]
    ],
    [
     "Ask a stranger politely: What is your name?",
     [
      "Como se chama?"
     ]
    ],
    [
     "Ask a friend whether you may ask one final question.",
     [
      "Podo facerche unha última pregunta?"
     ]
    ],
    [
     "Ask a person you address politely whether you may ask their name.",
     [
      "Podo preguntarlle o seu nome?"
     ]
    ],
    [
     "Ask a shop assistant politely (with vostede) whether they have any milk.",
     [
      "Ten vostede algo de leite?"
     ]
    ],
    [
     "Ask a friend where he lives.",
     [
      "Onde vives?"
     ]
    ]
   ],
   "mistake": [
    "Como te chamas? (to a stranger at a conference)",
    "Como se chama?",
    "Te chamas belongs to a friend (ti); a person addressed politely gets se chama."
   ]
  },
  "dialogue": {
   "title": "At the station, with a stranger",
   "lines": [
    [
     "A",
     "Desculpe, onde está a estación?",
     "Excuse me, where is the station?"
    ],
    [
     "B",
     "Xire á esquerda, por favor.",
     "Turn left, please."
    ],
    [
     "A",
     "Por favor, repítao de novo.",
     "Please repeat it again."
    ],
    [
     "B",
     "Xire á esquerda, por favor.",
     "Turn left, please."
    ],
    [
     "A",
     "Podo preguntarlle o seu nome?",
     "May I ask your name?"
    ],
    [
     "B",
     "Que quere dicir?",
     "What do you mean?"
    ],
    [
     "A",
     "Como se chama?",
     "What is your name?"
    ]
   ],
   "qs": [
    {
     "q": "Which word opens the first question to the stranger?",
     "a": [
      "Desculpe",
      "Excuse me"
     ]
    },
    {
     "q": "Does the speaker address the stranger as a friend or politely?",
     "a": [
      "politely",
      "polite",
      "vostede form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You stop a stranger outside a station and want to ask where the station is. Choose the polite opening.",
    "criteria": [
     "Opens with the polite Desculpe",
     "Asks where the station is"
    ],
    "model": [
     "Desculpe, onde está a estación?",
     "Excuse me, where is the station?"
    ],
    "evidence": [
     "Desculpe, onde está a estación?",
     "Excuse me, where is the station?"
    ]
   },
   {
    "prompt": "You are with a friend and want to ask his name for a form. Use the form for a friend.",
    "criteria": [
     "Uses te chamas, not se chama",
     "Asks for the name"
    ],
    "model": [
     "Como te chamas?",
     "What is your name?"
    ],
    "evidence": [
     "Como te chamas?",
     "What is your name?"
    ]
   },
   {
    "prompt": "At a party an older stranger stands next to your friend. Ask the stranger politely whether you may ask their name, then ask your friend where he lives.",
    "criteria": [
     "Uses preguntarlle o seu nome for the stranger",
     "Uses vives for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Podo preguntarlle o seu nome? Onde vives?",
     "May I ask your name? Where do you live?"
    ],
    "evidence": [
     "Podo preguntarlle o seu nome?",
     "May I ask your name?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal register in practice: notices, service and letters",
  "goal": "Address readers and customers with the polite forms used in formal writing and service, and rewrite a message for a friend instead.",
  "can": [
   "I can open a formal letter with A quen poida interesar.",
   "I can recognise formal address to a reader: Tal vez queira consultar … o seu propio país.",
   "I can tell a customer politely Está seguro de que non quere … and tell a friend Ven tan axiña como sexa posíbel."
  ],
  "words": [
   [
    "recoméndase",
    "it is recommended",
    "v"
   ],
   [
    "encarecidamente",
    "strongly, earnestly",
    "adv"
   ],
   [
    "viaxeiros",
    "travellers",
    "n"
   ],
   [
    "adversa",
    "adverse",
    "adj"
   ],
   [
    "rutina",
    "routine",
    "n"
   ],
   [
    "consello",
    "advice, council",
    "n"
   ],
   [
    "interesar",
    "to concern, to interest",
    "v"
   ],
   [
    "queira",
    "you may wish (polite subjunctive)",
    "v"
   ],
   [
    "descubra",
    "you will discover (polite)",
    "v"
   ],
   [
    "dependenta",
    "shop assistant (woman)",
    "n"
   ],
   [
    "versións",
    "versions",
    "n"
   ],
   [
    "cidadáns",
    "citizens",
    "n"
   ],
   [
    "sinxela",
    "simple",
    "adj"
   ],
   [
    "gobernos",
    "governments",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite address in formal writing and service",
   "summary": "Formal texts address the reader with polite forms: Tal vez queira consultar o consello means Perhaps you may wish to consult the advice.",
   "body": [
    "Formal Galician speaks to the reader or customer with the polite forms, not with ti. Two sentences that address the reader directly are **Tal vez queira consultar o consello dos gobernos ademais do do seu propio país** and **Tal vez descubra unha bebida sinxela**: the verbs **queira** and **descubra** and the possessives **seu** and **súa** are the polite counterparts of the ti forms.",
    "Notices and travel advice add a further step by speaking about the reader in the third person: **Recoméndase encarecidamente aos viaxeiros que se informen sobre calquera condición climatolóxica adversa** … Letters to an unknown reader open with **A quen poida interesar**.",
    "In service, the shop assistant keeps the polite form throughout: **Vostede ten un gusto caro, exclamou a dependenta. Está seguro de que non quere mirar as nosas versións máis baratas primeiro?** The verbs **ten**, **está** and **quere** are the same forms a friend would not hear: a friend gets **ven**, **saca** or **non che achegues**, as in **Por favor, saca a túa bicicleta de aquí.**",
    "To rewrite a formal message for a friend, change the verb and the possessive together: polite fale, repita or queira become the friend forms ven or saca, and seu or súa become teu or túa."
   ],
   "ex": [
    [
     "A quen poida interesar.",
     "To whom it may concern."
    ],
    [
     "Tal vez queira consultar o consello dos gobernos ademais do do seu propio país, pero o seu consello está dirixido aos seus cidadáns.",
     "Perhaps you may wish to consult the advice of governments besides that of your own country, but their advice is aimed at their citizens."
    ],
    [
     "Tal vez descubra unha bebida sinxela que poida preparar para o almorzo e xa estará de volta na súa rutina diaria.",
     "Perhaps you will discover a simple drink you can prepare for breakfast and you will be back in your daily routine."
    ],
    [
     "Recoméndase encarecidamente aos viaxeiros que se informen sobre calquera condición climatolóxica adversa grave que poida afectar á súa area, xa que isto podería influír sobre os seus plans de viaxe.",
     "Travellers are strongly advised to find out about any severe adverse weather that may affect their area, since this could influence their travel plans."
    ],
    [
     "Vostede ten un gusto caro, exclamou a dependenta. Está seguro de que non quere mirar as nosas versións máis baratas primeiro?",
     "\"You have expensive taste,\" exclaimed the shop assistant. \"Are you sure you do not want to look at our cheaper versions first?\""
    ],
    [
     "Por favor, saca a túa bicicleta de aquí.",
     "Please take your bicycle out of here. (to a friend)"
    ]
   ],
   "drills": [
    [
     "Open a formal letter to an unknown reader.",
     [
      "A quen poida interesar."
     ]
    ],
    [
     "Say to a customer politely: Are you sure you do not want to look at our cheaper versions first?",
     [
      "Está seguro de que non quere mirar as nosas versións máis baratas primeiro?"
     ]
    ],
    [
     "Tell a friend to come as soon as possible, please.",
     [
      "Por favor, ven tan axiña como sexa posíbel."
     ]
    ],
    [
     "Tell a friend to take his bicycle away from here, please.",
     [
      "Por favor, saca a túa bicicleta de aquí."
     ]
    ],
    [
     "Say to a person you address politely: Please speak more slowly.",
     [
      "Por favor, fale máis amodo."
     ]
    ]
   ],
   "mistake": [
    "Por favor, saca a súa bicicleta de aquí. (to a friend)",
    "Por favor, saca a túa bicicleta de aquí.",
    "A friend has túa; súa belongs with the polite or formal address (da súa rutina, á súa area)."
   ]
  },
  "dialogue": {
   "title": "A shop assistant and a friend",
   "lines": [
    [
     "A",
     "Está seguro de que non quere mirar as nosas versións máis baratas primeiro?",
     "Are you sure you do not want to look at our cheaper versions first?"
    ],
    [
     "B",
     "Por favor, repítao de novo.",
     "Please repeat it again."
    ],
    [
     "A",
     "Desculpe, onde está a estación?",
     "Excuse me, where is the station?"
    ],
    [
     "B",
     "Xire á esquerda, por favor.",
     "Turn left, please."
    ],
    [
     "A",
     "Por favor, ven tan axiña como sexa posíbel.",
     "Please come as soon as possible."
    ],
    [
     "B",
     "Por favor, fale máis amodo.",
     "Please speak more slowly."
    ]
   ],
   "qs": [
    {
     "q": "Which line is addressed to a friend?",
     "a": [
      "Por favor, ven tan axiña como sexa posíbel",
      "the line with ven"
     ]
    },
    {
     "q": "Which verb form does the shop assistant use for the customer?",
     "a": [
      "quere",
      "quere and está"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write to an organisation whose reader you do not know. Open the letter in the formal way.",
    "criteria": [
     "Uses A quen poida interesar",
     "Addresses no one by name"
    ],
    "model": [
     "A quen poida interesar.",
     "To whom it may concern."
    ],
    "evidence": [
     "A quen poida interesar.",
     "To whom it may concern."
    ]
   },
   {
    "prompt": "You are a shop assistant and the customer wants to leave. Ask politely whether she is sure she does not want to see the cheaper versions first.",
    "criteria": [
     "Uses the polite está and quere",
     "Mentions the cheaper versions"
    ],
    "model": [
     "Está seguro de que non quere mirar as nosas versións máis baratas primeiro?",
     "Are you sure you do not want to look at our cheaper versions first?"
    ],
    "evidence": [
     "Vostede ten un gusto caro, exclamou a dependenta. Está seguro de que non quere mirar as nosas versións máis baratas primeiro?",
     "\"You have expensive taste,\" exclaimed the shop assistant. \"Are you sure you do not want to look at our cheaper versions first?\""
    ]
   },
   {
    "prompt": "Ask your friend to come as soon as possible, then ask a stranger politely to speak more slowly. Change the verb form between the two requests.",
    "criteria": [
     "Uses ven for the friend",
     "Uses fale for the stranger",
     "Switches register between the two requests"
    ],
    "model": [
     "Por favor, ven tan axiña como sexa posíbel. Por favor, fale máis amodo.",
     "Please come as soon as possible. Please speak more slowly."
    ],
    "evidence": [
     "Por favor, ven tan axiña como sexa posíbel.",
     "Please come as soon as possible."
    ]
   }
  ]
 }
]);
