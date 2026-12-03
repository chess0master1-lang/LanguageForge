import { advBlock } from './_adv.js';

// Esperanto B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EO_2 = advBlock('eo', 57, [
 {
  "level": "C1",
  "title": "Register in practice: bare, softened and polite requests",
  "goal": "Choose between a bare command, a softened request (Bonvolu …, … mi petas, Mi ŝatus …, Ĉu vi povus …?) and a courteous address (sinjoro) for the listener and the situation, and switch inside one task.",
  "can": [
   "I can give a bare order such as Restu en via ĉambro. and soften it with Bonvolu atendi ĝis morgaŭ matene.",
   "I can ask Ĉu vi povus malfermi la fenestron? and say Mi ŝatus iom da teo, mi petas.",
   "I can address a doctor politely with Ĉu vi estas kuracisto, sinjoro? and switch register inside one task."
  ],
  "words": [
   [
    "sinjoro",
    "sir, Mr",
    "n"
   ],
   [
    "nokton",
    "night (object)",
    "n"
   ],
   [
    "iomete",
    "a little",
    "adv"
   ],
   [
    "malfermi",
    "to open",
    "v"
   ],
   [
    "promeni",
    "to walk, to stroll",
    "v"
   ],
   [
    "glason",
    "glass (object)",
    "n"
   ],
   [
    "kafon",
    "coffee (object)",
    "n"
   ],
   [
    "teon",
    "tea (object)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Bare, softened and polite: choosing the register of a request",
   "summary": "Restu en via ĉambro. is a bare order, while Bonvolu atendi ĝis morgaŭ matene. is a softened request.",
   "body": [
    "The course already teaches the softeners **bonvolu**, **mi petas** and **ŝatus**. This unit applies them to more demanding situations, where you must decide how direct to be. Compare the bare order **Diru al mi kio vere okazis.** (Tell me what really happened.) with **Bonvolu diri la veron al mi.** (Please tell me the truth.): the second opens with bonvolu.",
    "A request can also be softened at the end: **Ne diru tion denove, mi petas.** (Do not say that again, please.) keeps the command form and adds **mi petas**. In the same way **Atendu ĝis morgaŭ matene, mi petas.** is softer than a bare **Restu en via ĉambro.**",
    "Wants follow the same scale. **Mi volas iri hejmen nun.** (I want to go home now.) states the wish directly, while **Mi ŝatus iri naĝi.** (I would like to go swimming.) and **Ĉu vi ŝatus trinki teon aŭ kafon?** (Would you like tea or coffee?) use ŝatus. **Ĉu vi povus malfermi la fenestron?** (Could you open the window?) softens a request into a question.",
    "A courteous address adds a title: **Ĉu vi estas kuracisto, sinjoro?** (Are you a doctor, sir?). When one task has two listeners, choose the form for each sentence: a bare order for someone close, a softened request or ŝatus for a guest."
   ],
   "ex": [
    [
     "Diru al mi kio vere okazis.",
     "Tell me what really happened. (bare command)"
    ],
    [
     "Bonvolu diri la veron al mi.",
     "Please tell me the truth. (softened with bonvolu)"
    ],
    [
     "Ne diru tion denove mi petas.",
     "Do not say that again, please. (softened with mi petas)"
    ],
    [
     "Mi volas iri hejmen nun.",
     "I want to go home now. (direct wish)"
    ],
    [
     "Ĉu vi povus malfermi la fenestron?",
     "Could you open the window? (question form)"
    ],
    [
     "Ĉu vi estas kuracisto sinjoro?",
     "Are you a doctor, sir? (courteous address)"
    ]
   ],
   "drills": [
    [
     "Give a bare order: Stay in your room.",
     [
      "Restu en via ĉambro."
     ]
    ],
    [
     "Ask politely with bonvolu: Please wait until tomorrow morning.",
     [
      "Bonvolu atendi ĝis morgaŭ matene."
     ]
    ],
    [
     "Ask politely with ŝatus for some tea, adding mi petas.",
     [
      "Mi ŝatus iom da teo mi petas."
     ]
    ],
    [
     "Offer a guest tea or coffee with ŝatus.",
     [
      "Ĉu vi ŝatus trinki teon aŭ kafon?"
     ]
    ],
    [
     "Say plainly with volas that you want to go home now.",
     [
      "Mi volas iri hejmen nun."
     ]
    ],
    [
     "Address a doctor courteously: Are you a doctor, sir?",
     [
      "Ĉu vi estas kuracisto sinjoro?"
     ]
    ]
   ],
   "mistake": [
    "Mi petas atendu iomete.",
    "Bonvolu atendi iomete.",
    "Bonvolu is followed by the infinitive; mi petas follows a command."
   ]
  },
  "dialogue": {
   "title": "Tea for a guest",
   "lines": [
    [
     "A",
     "Ĉu vi ŝatus trinki teon aŭ kafon?",
     "Would you like tea or coffee?"
    ],
    [
     "B",
     "Mi ŝatus iom da teo mi petas.",
     "I would like some tea, please."
    ],
    [
     "A",
     "Bonvolu atendi iomete.",
     "Please wait a little."
    ],
    [
     "B",
     "Dankon.",
     "Thank you."
    ],
    [
     "A",
     "Ĉu vi ŝatus veni al mia festo?",
     "Would you like to come to my party?"
    ],
    [
     "B",
     "Mi ŝatus veni. Dankon pro ĉio kion vi faris.",
     "I would like to come. Thank you for everything you did."
    ]
   ],
   "qs": [
    {
     "q": "What does the guest choose to drink?",
     "a": [
      "tea"
     ]
    },
    {
     "q": "Which softening phrase does the host use for the request to wait?",
     "a": [
      "bonvolu",
      "Bonvolu atendi"
     ]
    }
   ]
  },
  "text": {
   "title": "Three notes: a bare order, a softened one and an invitation",
   "kind": "Letter",
   "paras": [
    [
     "Restu en via ĉambro. Diru al mi kio vere okazis.",
     "Stay in your room. Tell me what really happened. (bare commands)"
    ],
    [
     "Bonvolu atendi ĝis morgaŭ matene. Ne diru tion denove mi petas.",
     "Please wait until tomorrow morning. Do not say that again, please. (softened)"
    ],
    [
     "Ĉu vi ŝatus veni al mia festo? Ĉu vi povus malfermi la fenestron?",
     "Would you like to come to my party? Could you open the window? (polite questions)"
    ]
   ],
   "qs": [
    {
     "q": "Which note has bare commands?",
     "a": [
      "the first",
      "the first note"
     ]
    },
    {
     "q": "Which phrase softens the second command in the second note?",
     "a": [
      "mi petas"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences to a guest in your home. Offer something to drink, ask politely for a small favour with bonvolu or a polite question, and thank the guest. Do not use bare orders.",
   "sub": "A good answer uses ŝatus, mi petas, bonvolu or Ĉu vi povus …? and avoids bare imperatives.",
   "use": [
    "teon"
   ],
   "model": [
    "Mi ŝatus iom da teo mi petas. Bonvolu atendi iomete. Ĉu vi povus malfermi la fenestron? Dankon pro ĉio kion vi faris.",
    "It softens every request with ŝatus, mi petas, bonvolu or a polite question, and thanks the guest."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a hotel desk and speak to the clerk, whom you do not know. Ask politely that he wait until tomorrow morning.",
    "criteria": [
     "Uses Bonvolu",
     "Does not use a bare command"
    ],
    "model": [
     "Bonvolu atendi ĝis morgaŭ matene.",
     "Please wait until tomorrow morning."
    ],
    "evidence": [
     "Bonvolu atendi ĝis morgaŭ matene.",
     "Please wait until tomorrow morning."
    ]
   },
   {
    "prompt": "Your close friend is in the way. Tell him plainly to go away.",
    "criteria": [
     "Uses a bare imperative",
     "Does not add bonvolu or mi petas"
    ],
    "model": [
     "Iru for.",
     "Go away."
    ],
    "evidence": [
     "Iru for.",
     "Go away."
    ]
   },
   {
    "prompt": "Tell a close friend to stay in his room, then ask a guest politely whether she would like tea or coffee.",
    "criteria": [
     "Uses a bare imperative for the friend",
     "Uses ŝatus for the guest",
     "Switches register between the two sentences"
    ],
    "model": [
     "Restu en via ĉambro. Ĉu vi ŝatus trinki teon aŭ kafon?",
     "Stay in your room. Would you like tea or coffee?"
    ],
    "evidence": [
     "Restu en via ĉambro. Ĉu vi ŝatus trinki teon aŭ kafon?",
     "Stay in your room. Would you like tea or coffee?"
    ]
   }
  ]
 }
]);
