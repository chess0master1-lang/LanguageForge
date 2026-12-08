import { advBlock } from './_adv.js';

// Zulu B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ZU_3 = advBlock('zu', 55, [
 {
  "level": "C1",
  "title": "Polite and blunt register under pressure: service, strangers and a rude remark",
  "goal": "Choose the polite service and request forms for customers and strangers, recognise blunt wena talk, and switch between them within one task.",
  "can": [
   "Offer help with Sawubona. Ngingakusiza? and Ngingakusiza ngani?",
   "Request politely with Ngicela and Uxolo, as in Uxolo, liphi ibhange? and Uweta, ngicela imenyu",
   "Tell polite service language from blunt talk such as Wena ukhulumisa okwesilima, and switch within one scene"
  ],
  "words": [
   [
    "ngani",
    "with what",
    "phrase"
   ],
   [
    "lapha",
    "here",
    "adv"
   ],
   [
    "liphi",
    "where is it",
    "phrase"
   ],
   [
    "nesinkwa",
    "and bread",
    "phrase"
   ],
   [
    "nginguJabu",
    "I am Jabu",
    "phrase"
   ],
   [
    "ngubani",
    "who is it",
    "phrase"
   ],
   [
    "lakho",
    "your",
    "pron"
   ],
   [
    "uxolo",
    "excuse me",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite service forms against blunt talk",
   "summary": "A shop or service voice is gentle, Sawubona. Ngingakusiza? (Hello. Can I help you?); a blunt voice names the hearer and judges: Wena ukhulumisa okwesilima (You are talking like a fool).",
   "body": [
    "Service language in the corpus opens with a greeting and offers help: **Sawubona. Ngingakusiza?** (Hello. Can I help you?) and **Ngingakusiza ngani?** (How can I help you?). The ending **-ku-** inside **ngingakusiza** means 'you'.",
    "A customer or stranger asks with **Ngicela** (I ask for) or opens with **Uxolo** (excuse me): **Uxolo, liphi ibhange?** (Excuse me, where is the bank?), **Uweta, ngicela imenyu** (Waiter, may I have the menu?) and **Ngicela ukwehla lapha** (Please let me off here). The request is always softened by **Ngicela** or **Uxolo**; none of these sentences simply gives an order.",
    "Blunt speech does the opposite. In **Wena ukhulumisa okwesilima** (You are talking like a fool) the pronoun **wena** (you) points at the hearer and the speaker judges him; the course marks this as blunt speech, not courtesy. A welcome such as **Umbingelelo!** (Welcome.) stays on the polite side.",
    "A harder task moves between them. Greet and offer help to a customer with **Ngingakusiza?**, ask a stranger with **Uxolo**, and, if you only have to recognise rudeness, notice **wena** with no softener. Choose the form from who you address and keep it for the whole turn."
   ],
   "ex": [
    [
     "Sawubona. Ngingakusiza?",
     "Hello. Can I help you?"
    ],
    [
     "Ngingakusiza ngani?",
     "How can I help you?"
    ],
    [
     "Uxolo, liphi ibhange?",
     "Excuse me, where is the bank?"
    ],
    [
     "Uweta, ngicela imenyu.",
     "Waiter, may I have the menu?"
    ],
    [
     "Ngicela ukwehla lapha.",
     "Please let me off here."
    ],
    [
     "Wena ukhulumisa okwesilima.",
     "You are talking like a fool."
    ]
   ],
   "drills": [
    [
     "Say as a shop assistant: Hello. Can I help you?",
     [
      "Sawubona. Ngingakusiza?"
     ]
    ],
    [
     "Say as a shop assistant: How can I help you?",
     [
      "Ngingakusiza ngani?"
     ]
    ],
    [
     "Say to a stranger: Excuse me, where is the bank?",
     [
      "Uxolo, liphi ibhange?"
     ]
    ],
    [
     "Say to a waiter: Waiter, may I have the menu?",
     [
      "Uweta, ngicela imenyu."
     ]
    ],
    [
     "Say to the driver: Please let me off here.",
     [
      "Ngicela ukwehla lapha."
     ]
    ],
    [
     "Say the blunt remark: You are talking like a fool.",
     [
      "Wena ukhulumisa okwesilima."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A customer, a stranger and a blunt remark",
   "lines": [
    [
     "A",
     "Sawubona. Ngingakusiza?",
     "Hello. Can I help you?"
    ],
    [
     "B",
     "Ngicela ikhofi nesinkwa.",
     "Coffee and bread, please."
    ],
    [
     "A",
     "Ngingakusiza ngani?",
     "How can I help you?"
    ],
    [
     "B",
     "Uxolo, liphi ibhange?",
     "Excuse me, where is the bank?"
    ],
    [
     "A",
     "Umbingelelo!",
     "Welcome."
    ],
    [
     "B",
     "Wena ukhulumisa okwesilima.",
     "You are talking like a fool."
    ]
   ],
   "qs": [
    {
     "q": "Which line offers help politely?",
     "a": [
      "Sawubona. Ngingakusiza",
      "Ngingakusiza ngani"
     ]
    },
    {
     "q": "Which line is blunt and not polite?",
     "a": [
      "Wena ukhulumisa okwesilima",
      "You are talking like a fool"
     ]
    }
   ]
  },
  "text": {
   "title": "Gentle words and blunt words",
   "kind": "Article",
   "paras": [
    [
     "Sawubona. Ngingakusiza? Ngicela ikhofi nesinkwa.",
     "Hello. Can I help you? Coffee and bread, please."
    ],
    [
     "Uxolo, liphi ibhange? Uweta, ngicela imenyu.",
     "Excuse me, where is the bank? Waiter, may I have the menu?"
    ],
    [
     "Wena ukhulumisa okwesilima. Umbingelelo!",
     "You are talking like a fool. Welcome."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is a customer asking for something?",
     "a": [
      "the first",
      "the second"
     ]
    },
    {
     "q": "Which paragraph contrasts a blunt remark with a welcome?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short scene (120–150 words). A shop assistant greets a customer and offers help, the customer asks politely for something, then a stranger on the street is asked politely where something is. End by quoting one blunt remark so that the polite and blunt voices are clear.",
   "sub": "A good answer uses Ngingakusiza and Ngicela or Uxolo for the polite parts, and keeps wena talk only as the blunt contrast.",
   "use": [
    "uxolo",
    "nesinkwa"
   ],
   "model": [
    "Ekuseni umama wangena esitolo esincane. Umthengisi wathi: “Sawubona, mama. Ngingakusiza ngani?” Umama waphendula wathi: “Sawubona. Ngicela ikhofi nesinkwa. Ngicela futhi ubisi olusha.” Umthengisi wathi: “Yebo, mama. Ngicela uqaphele, ikhofi liyashisa. Ufuna okunye futhi?” “Cha, ngiyabonga,” kusho umama. Wakhokha, wathi: “Sala kahle.” “Hamba kahle, mama,” kuphendula umthengisi. Ngaphandle kwesitolo umama wabona indoda endala esitobhini. Wayengazi ukuthi ibhange likuphi, ngakho wakhuluma nayo ngenhlonipho. “Sawubona, baba. Uxolo, ngicela ukubuza. Liphi ibhange?” Indoda endala yathi: “Yebo, sawubona, mama. Hamba uqonde phambili, bese ujika ngakwesokudla. Uzobona ibhange eduze kwesikole.” “Ngiyabonga kakhulu, baba. Sala kahle,” kusho umama. Eduze kwabo kwakukhona umfana. Walalela yonke ingxoxo yabo. Akazange athi sawubona, futhi akazange athi uxolo. Umama wabuza umfana ngomusa: “Uxolo, ngingakusiza?” Umfana wahleka, wabuka umama, wathi: “Wena ukhulumisa okwesilima.”",
    "The model keeps every request softened with Ngicela or Uxolo and uses wena talk only as the blunt contrast."
   ]
  },
  "situations": [
   {
    "prompt": "You work in a shop. A customer walks in. Greet and offer help politely.",
    "criteria": [
     "Greets with Sawubona",
     "Offers help with Ngingakusiza",
     "Does not use blunt wena talk"
    ],
    "model": [
     "Sawubona. Ngingakusiza?",
     "Hello. Can I help you?"
    ],
    "evidence": [
     "Sawubona. Ngingakusiza?",
     "Hello. Can I help you?"
    ]
   },
   {
    "prompt": "You are in a restaurant and want the menu from the waiter. Ask politely.",
    "criteria": [
     "Addresses the waiter as Uweta",
     "Uses Ngicela",
     "Does not give a bare order"
    ],
    "model": [
     "Uweta, ngicela imenyu.",
     "Waiter, may I have the menu?"
    ],
    "evidence": [
     "Uweta, ngicela imenyu.",
     "Waiter, may I have the menu?"
    ]
   },
   {
    "prompt": "You are on a minibus and want to get off. Ask politely, then ask a stranger on the street where the bank is.",
    "criteria": [
     "Uses Ngicela for getting off",
     "Uses Uxolo for the stranger",
     "Keeps both requests polite"
    ],
    "model": [
     "Ngicela ukwehla lapha.",
     "Please let me off here."
    ],
    "evidence": [
     "Uweta, ngicela imenyu.",
     "Waiter, may I have the menu?"
    ]
   },
   {
    "prompt": "You are a clerk. First offer help to a customer, then, as a rude person speaks, say what a blunt voice would say, keeping the two voices apart.",
    "criteria": [
     "Offers help with Ngingakusiza",
     "Uses Wena only for the blunt voice",
     "Switches register inside one task"
    ],
    "model": [
     "Ngingakusiza ngani? Wena ukhulumisa okwesilima.",
     "How can I help you? You are talking like a fool."
    ],
    "evidence": [
     "Sawubona. Ngingakusiza? Wena ukhulumisa okwesilima.",
     "Hello. Can I help you? You are talking like a fool."
    ]
   }
  ]
 }
]);
