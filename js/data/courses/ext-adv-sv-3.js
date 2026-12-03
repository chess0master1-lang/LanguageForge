import { advBlock } from './_adv.js';

// Swedish B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SV_3 = advBlock('sv', 41, [
 {
  "level": "B1",
  "title": "Register in practice: softening a request for a friend or a stranger",
  "goal": "Choose a direct or a softened request depending on whom you ask, and order politely with jag skulle vilja ha … tack.",
  "can": [
   "I can ask a friend Kan du hjälpa mig hitta det? and ask more softly Skulle du kunna låna mig din cykel?.",
   "I can ask permission with Får jag låna din bil?.",
   "I can order politely: Jag skulle vilja ha lite vitt vin, tack."
  ],
  "words": [
   [
    "skulle",
    "would",
    "v"
   ],
   [
    "låna",
    "to lend, to borrow",
    "v"
   ],
   [
    "vitt",
    "white",
    "adj"
   ],
   [
    "snäll",
    "kind",
    "adj"
   ],
   [
    "hitta",
    "to find",
    "v"
   ],
   [
    "också",
    "also, too",
    "adv"
   ],
   [
    "äta",
    "to eat",
    "v"
   ],
   [
    "något",
    "something",
    "pron"
   ],
   [
    "lite",
    "a little",
    "adv"
   ]
  ],
  "grammar": {
   "title": "The request ladder: kan du, skulle du kunna, får jag",
   "summary": "Kan du hjälpa mig hitta det? is a plain request; Skulle du kunna låna mig din cykel? is softer.",
   "body": [
    "A plain request to a friend is **Kan du hjälpa mig hitta det?** (Can you help me find it?). Adding **skulle** gives a softer request: **Skulle du kunna låna mig din cykel?** (Could you lend me your bicycle?). Use the softer frame with someone you know less well or when the favour is bigger.",
    "To ask permission, begin with **Får jag**: **Får jag låna din bil?** (May I borrow your car?). When you want to order or ask for something, **Jag skulle vilja ha lite vitt vin, tack.** (I would like some white wine, please) is softer than the bare Jag vill ha you met at A1.",
    "You can also name the kindness: **Kan du vara snäll och hjälpa mig?** (Can you be kind and help me?). And an invitation can be softened the same way: **Skulle du vilja äta något?** (Would you like to eat something?).",
    "Switching inside one task means choosing the frame for each listener: a friend next to you may get Kan du …, a waiter or neighbour gets Skulle du kunna … or Jag skulle vilja ha … tack."
   ],
   "ex": [
    [
     "Kan du hjälpa mig hitta det?",
     "Can you help me find it?"
    ],
    [
     "Skulle du kunna låna mig din cykel?",
     "Could you lend me your bicycle?"
    ],
    [
     "Får jag låna din bil?",
     "May I borrow your car?"
    ],
    [
     "Jag skulle vilja ha lite vitt vin, tack.",
     "I would like some white wine, please."
    ],
    [
     "Kan du vara snäll och hjälpa mig?",
     "Can you be kind and help me?"
    ],
    [
     "Skulle du vilja äta något?",
     "Would you like to eat something?"
    ]
   ],
   "drills": [
    [
     "Ask a friend plainly to help you find it.",
     [
      "Kan du hjälpa mig hitta det?"
     ]
    ],
    [
     "Ask more softly whether someone could lend you their bicycle.",
     [
      "Skulle du kunna låna mig din cykel?"
     ]
    ],
    [
     "Ask permission to borrow a car.",
     [
      "Får jag låna din bil?"
     ]
    ],
    [
     "Order white wine politely.",
     [
      "Jag skulle vilja ha lite vitt vin, tack."
     ]
    ],
    [
     "Ask someone to be kind and help you.",
     [
      "Kan du vara snäll och hjälpa mig?"
     ]
    ],
    [
     "Ask someone politely whether they would like to eat something.",
     [
      "Skulle du vilja äta något?"
     ]
    ]
   ],
   "mistake": [
    "Jag vill ha vitt vin. (to a waiter)",
    "Jag skulle vilja ha lite vitt vin, tack.",
    "Jag vill ha is the bare want from A1; ordering from a waiter takes the softer skulle vilja and tack."
   ]
  },
  "dialogue": {
   "title": "A meal and a favour",
   "lines": [
    [
     "A",
     "Skulle du vilja äta något?",
     "Would you like to eat something?"
    ],
    [
     "B",
     "Jag skulle vilja ha lite vitt vin, tack.",
     "I would like some white wine, please."
    ],
    [
     "A",
     "Kan du hjälpa mig hitta det?",
     "Can you help me find it?"
    ],
    [
     "B",
     "Skulle du kunna låna mig din cykel?",
     "Could you lend me your bicycle?"
    ],
    [
     "A",
     "Får jag låna din bil?",
     "May I borrow your car?"
    ],
    [
     "B",
     "Kan du vara snäll och hjälpa mig?",
     "Can you be kind and help me?"
    ]
   ],
   "qs": [
    {
     "q": "What does the second speaker order?",
     "a": [
      "white wine",
      "a little white wine"
     ]
    },
    {
     "q": "Which line is the softer way to ask for a bicycle?",
     "a": [
      "Skulle du kunna låna mig din cykel",
      "the one with skulle du kunna"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A waiter asks what you would like. Order a little white wine politely.",
    "criteria": [
     "Uses skulle vilja",
     "Ends with tack"
    ],
    "model": [
     "Jag skulle vilja ha lite vitt vin, tack.",
     "I would like some white wine, please."
    ],
    "evidence": [
     "Jag skulle vilja ha lite vitt vin, tack.",
     "I would like some white wine, please."
    ]
   },
   {
    "prompt": "A neighbour you hardly know has a bicycle. Ask softly whether they could lend it to you.",
    "criteria": [
     "Uses skulle du kunna",
     "Asks for the bicycle"
    ],
    "model": [
     "Skulle du kunna låna mig din cykel?",
     "Could you lend me your bicycle?"
    ],
    "evidence": [
     "Skulle du kunna låna mig din cykel?",
     "Could you lend me your bicycle?"
    ]
   },
   {
    "prompt": "You and a friend look for something you lost, then a waiter comes. Ask your friend plainly to help you find it, then order white wine from the waiter politely.",
    "criteria": [
     "Uses kan du for the friend",
     "Uses skulle vilja ha and tack for the waiter",
     "Switches frame between the two sentences"
    ],
    "model": [
     "Kan du hjälpa mig hitta det? Jag skulle vilja ha lite vitt vin, tack.",
     "Can you help me find it? I would like some white wine, please."
    ],
    "evidence": [
     "Kan du hjälpa mig hitta det?",
     "Can you help me find it?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register in practice: var vänlig, vänligen and snälla in notices and messages",
  "goal": "Switch between the wording of a notice or business message and the wording of a personal plea.",
  "can": [
   "I can write notice wording: Vänligen stör ej. and Var vänlig och stäng dörren efter dig.",
   "I can write business wording: Var god och bekräfta annulleringen via e-post.",
   "I can make a personal plea: Snälla, förlåt mig."
  ],
  "words": [
   [
    "vänlig",
    "kind",
    "adj"
   ],
   [
    "god",
    "good (in var god)",
    "adj"
   ],
   [
    "bekräfta",
    "to confirm",
    "v"
   ],
   [
    "annulleringen",
    "the cancellation",
    "n"
   ],
   [
    "adressen",
    "the address",
    "n"
   ],
   [
    "upprepa",
    "to repeat",
    "v"
   ],
   [
    "stör",
    "disturb",
    "v"
   ],
   [
    "kontakta",
    "to contact",
    "v"
   ],
   [
    "ursäkt",
    "apology",
    "n"
   ],
   [
    "sena",
    "late",
    "adj"
   ],
   [
    "svaret",
    "the answer",
    "n"
   ],
   [
    "dörren",
    "the door",
    "n"
   ]
  ],
  "grammar": {
   "title": "Notice and business wording against a personal plea",
   "summary": "Vänligen stör ej is notice wording, Snälla, förlåt mig is a personal plea.",
   "body": [
    "Notices and business messages use **vänligen**, **var vänlig och** and **var god och** with an ordinary verb: **Vänligen stör ej.**, **Vänligen upprepa efter mig.**, **Var vänlig och stäng dörren efter dig.** and **Var god och bekräfta annulleringen via e-post.**",
    "A condition can come first and the formal request after it: **Om adressen ändras, var vänlig och kontakta oss.** (If the address changes, please contact us.) The same wording reads naturally in an email to a customer.",
    "A personal plea is different: **Snälla, förlåt mig.** (Please forgive me.) and the child who says Pappa, ge mig pengar, snälla use **snälla**, not vänligen. For a formal apology the corpus uses **Jag ber om ursäkt för det sena svaret.**",
    "Switching register in one task means that a message to a customer carries var vänlig or var god, while a message to a sister or friend carries snälla."
   ],
   "ex": [
    [
     "Vänligen stör ej.",
     "Please do not disturb."
    ],
    [
     "Var vänlig och stäng dörren efter dig.",
     "Please close the door behind you."
    ],
    [
     "Om adressen ändras, var vänlig och kontakta oss.",
     "If the address changes, please contact us."
    ],
    [
     "Var god och bekräfta annulleringen via e-post.",
     "Please confirm the cancellation by email."
    ],
    [
     "Snälla, förlåt mig.",
     "Please forgive me."
    ],
    [
     "Jag ber om ursäkt för det sena svaret.",
     "I apologise for the late reply."
    ]
   ],
   "drills": [
    [
     "Write the notice for a hotel door: Please do not disturb.",
     [
      "Vänligen stör ej."
     ]
    ],
    [
     "Ask a customer in writing to contact you if the address changes.",
     [
      "Om adressen ändras, var vänlig och kontakta oss."
     ]
    ],
    [
     "Ask a customer in writing to confirm the cancellation by email.",
     [
      "Var god och bekräfta annulleringen via e-post."
     ]
    ],
    [
     "Plead with a family member: Please forgive me.",
     [
      "Snälla, förlåt mig."
     ]
    ],
    [
     "Apologise formally for a late reply.",
     [
      "Jag ber om ursäkt för det sena svaret."
     ]
    ],
    [
     "Say in a notice: Please repeat after me.",
     [
      "Vänligen upprepa efter mig."
     ]
    ]
   ],
   "mistake": [
    "Vänligen förlåt mig. (to your sister)",
    "Snälla, förlåt mig.",
    "Vänligen belongs to notice wording; a personal plea between family uses snälla."
   ]
  },
  "dialogue": {
   "title": "At the office",
   "lines": [
    [
     "A",
     "Var vänlig och stäng dörren efter dig.",
     "Please close the door behind you."
    ],
    [
     "B",
     "Jag ber om ursäkt för det sena svaret.",
     "I apologise for the late reply."
    ],
    [
     "A",
     "Var god och bekräfta annulleringen via e-post.",
     "Please confirm the cancellation by email."
    ],
    [
     "B",
     "Om adressen ändras, var vänlig och kontakta oss.",
     "If the address changes, please contact us."
    ],
    [
     "A",
     "Snälla, förlåt mig.",
     "Please forgive me."
    ],
    [
     "B",
     "Kom och hälsa på mig snart.",
     "Come and see me soon."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a personal plea?",
     "a": [
      "Snälla, förlåt mig",
      "the line with snälla"
     ]
    },
    {
     "q": "What does the speaker apologise for?",
     "a": [
      "the late reply",
      "a late answer"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write a sign for a hotel door asking guests not to be disturbed. Use notice wording.",
    "criteria": [
     "Uses vänligen",
     "Does not use snälla"
    ],
    "model": [
     "Vänligen stör ej.",
     "Please do not disturb."
    ],
    "evidence": [
     "Vänligen stör ej.",
     "Please do not disturb."
    ]
   },
   {
    "prompt": "You write to a customer and ask in business wording to contact you if the address changes.",
    "criteria": [
     "Uses var vänlig och",
     "Mentions the address"
    ],
    "model": [
     "Om adressen ändras, var vänlig och kontakta oss.",
     "If the address changes, please contact us."
    ],
    "evidence": [
     "Om adressen ändras, var vänlig och kontakta oss.",
     "If the address changes, please contact us."
    ]
   },
   {
    "prompt": "Plead with your sister to forgive you, then ask a client formally to confirm the cancellation by email.",
    "criteria": [
     "Uses snälla for the sister",
     "Uses var god och for the client",
     "Switches wording between the two sentences"
    ],
    "model": [
     "Snälla, förlåt mig. Var god och bekräfta annulleringen via e-post.",
     "Please forgive me. Please confirm the cancellation by email."
    ],
    "evidence": [
     "Snälla, förlåt mig.",
     "Please forgive me."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Register in practice: thanks and apology from friend to formal letter",
  "goal": "Match thanks and apologies to the situation, from a friend at the door to a formal letter.",
  "can": [
   "I can thank a friend: Tack för att du kom. and Tusen tack.",
   "I can write formally: Jag är tacksam för din hjälp. and Jag vore mycket tacksam.",
   "I can apologise formally: Jag ber om ursäkt för det sena svaret."
  ],
  "words": [
   [
    "tacksam",
    "grateful",
    "adj"
   ],
   [
    "mycket",
    "very, much",
    "adv"
   ],
   [
    "tusen",
    "thousand",
    "num"
   ],
   [
    "orsak",
    "cause, reason",
    "n"
   ],
   [
    "undertecknad",
    "the undersigned",
    "n"
   ],
   [
    "välkommen",
    "welcome",
    "adj"
   ],
   [
    "åter",
    "again",
    "adv"
   ],
   [
    "kom",
    "came",
    "v"
   ],
   [
    "stort",
    "big",
    "adj"
   ],
   [
    "allt",
    "everything",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Everyday thanks against formal thanks and apology",
   "summary": "Tusen tack is everyday thanks; Jag vore mycket tacksam is formal.",
   "body": [
    "Everyday thanks to a friend are short: **Tack för att du kom.**, **Tusen tack.** and the reply **Tack, det var så lite.** A warmer version adds the size of the thanks: **Ett stort tack för din hjälp.**",
    "Formal writing says that you are grateful: **Jag är tacksam för din hjälp.** and, more softly, **Jag vore mycket tacksam.** (I would be very grateful). The form **vore** makes the request conditional.",
    "An apology in a business letter is **Jag ber om ursäkt för det sena svaret.** (I apologise for the late reply); a plea between friends is Snälla, förlåt mig.",
    "Rewriting a message for another reader means keeping the content and changing the frame: Tack för att du kom becomes a formal letter with Jag är tacksam för …, and a casual Tusen tack becomes Jag vore mycket tacksam."
   ],
   "ex": [
    [
     "Tack för att du kom.",
     "Thank you for coming."
    ],
    [
     "Tusen tack.",
     "Thank you very much."
    ],
    [
     "Ett stort tack för din hjälp.",
     "A big thank you for your help."
    ],
    [
     "Jag är tacksam för din hjälp.",
     "I am grateful for your help."
    ],
    [
     "Jag vore mycket tacksam.",
     "I would be very grateful."
    ],
    [
     "Jag ber om ursäkt för det sena svaret.",
     "I apologise for the late reply."
    ]
   ],
   "drills": [
    [
     "Thank a friend for coming.",
     [
      "Tack för att du kom."
     ]
    ],
    [
     "Say a big thank you for someone's help.",
     [
      "Ett stort tack för din hjälp."
     ]
    ],
    [
     "Say formally that you are grateful for someone's help.",
     [
      "Jag är tacksam för din hjälp."
     ]
    ],
    [
     "Say formally in a letter that you would be very grateful.",
     [
      "Jag vore mycket tacksam."
     ]
    ],
    [
     "Apologise formally for a late reply.",
     [
      "Jag ber om ursäkt för det sena svaret."
     ]
    ],
    [
     "Thank a friend very much, informally.",
     [
      "Tusen tack."
     ]
    ]
   ],
   "mistake": [
    "Snälla, förlåt mig för det sena svaret. (in a business letter)",
    "Jag ber om ursäkt för det sena svaret.",
    "A personal plea (snälla) is for friends; a business letter apologises with jag ber om ursäkt."
   ]
  },
  "dialogue": {
   "title": "Thanks at the door and in writing",
   "lines": [
    [
     "A",
     "Tack för att du kom.",
     "Thank you for coming."
    ],
    [
     "B",
     "Tack, det var så lite.",
     "You are welcome."
    ],
    [
     "A",
     "Ett stort tack för din hjälp.",
     "A big thank you for your help."
    ],
    [
     "B",
     "Tack, ingen orsak.",
     "Thanks, no reason to thank me."
    ],
    [
     "A",
     "Jag är tacksam för din hjälp.",
     "I am grateful for your help."
    ],
    [
     "B",
     "Jag ber om ursäkt för det sena svaret.",
     "I apologise for the late reply."
    ]
   ],
   "qs": [
    {
     "q": "Which line apologises formally?",
     "a": [
      "Jag ber om ursäkt för det sena svaret",
      "the last line"
     ]
    },
    {
     "q": "What does the second speaker say in reply to the first thanks?",
     "a": [
      "it was nothing",
      "you are welcome"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A friend has just arrived at your party. Thank them for coming.",
    "criteria": [
     "Uses tack för att du kom",
     "Stays informal"
    ],
    "model": [
     "Tack för att du kom.",
     "Thank you for coming."
    ],
    "evidence": [
     "Tack för att du kom.",
     "Thank you for coming."
    ]
   },
   {
    "prompt": "You write a business letter and your answer was late. Apologise in the formal way.",
    "criteria": [
     "Uses jag ber om ursäkt",
     "Mentions the late reply"
    ],
    "model": [
     "Jag ber om ursäkt för det sena svaret.",
     "I apologise for the late reply."
    ],
    "evidence": [
     "Jag ber om ursäkt för det sena svaret.",
     "I apologise for the late reply."
    ]
   },
   {
    "prompt": "In a formal letter say that you would be very grateful, then thank your friend very much in the next message.",
    "criteria": [
     "Uses jag vore mycket tacksam for the letter",
     "Uses tusen tack for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Jag vore mycket tacksam. Tusen tack.",
     "I would be very grateful. Thank you very much."
    ],
    "evidence": [
     "Jag vore mycket tacksam.",
     "I would be very grateful."
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Register in practice: inviting and welcoming, from friend to host",
  "goal": "Phrase an invitation as a bare command to a friend or as a soft conditional or formal welcome to a guest.",
  "can": [
   "I can invite a friend: Kom och hälsa på mig snart.",
   "I can soften an invitation: Det vore trevligt om du kunde komma.",
   "I can write a host's welcome: Om du någonsin kommer till Boston är du välkommen att bo hos oss."
  ],
  "words": [
   [
    "trevligt",
    "nice, pleasant",
    "adj"
   ],
   [
    "träffas",
    "to meet",
    "v"
   ],
   [
    "hälsa",
    "to greet, to visit",
    "v"
   ],
   [
    "någonsin",
    "ever",
    "adv"
   ],
   [
    "tillbaka",
    "back",
    "adv"
   ],
   [
    "hem",
    "home",
    "adv"
   ],
   [
    "kul",
    "fun",
    "adj"
   ],
   [
    "igen",
    "again",
    "adv"
   ],
   [
    "bo",
    "to live, to stay",
    "v"
   ]
  ],
  "grammar": {
   "title": "Invitation: bare command, soft conditional and formal welcome",
   "summary": "Kom och hälsa på mig snart is a friend's invitation; Det vore trevligt om du kunde komma is softer.",
   "body": [
    "Between friends an invitation can be a plain command: **Kom och hälsa på mig snart.** (Come and visit me soon.) or **Hälsa till Tom från mig.** (Give Tom my greetings.)",
    "A softer invitation uses **vore** and a clause with om: **Det vore trevligt om du kunde komma.** (It would be nice if you could come.) and **Det vore kul om vi kunde träffas igen.** (It would be fun if we could meet again.)",
    "A host who writes more formally promises a welcome in the present: **Om du någonsin kommer till Boston är du välkommen att bo hos oss.** (If you ever come to Boston, you are welcome to stay with us.) Short formulas are **Välkommen tillbaka.**, **Välkommen hem.** and **Välkommen åter.**",
    "To switch register inside one task, keep the content and change the frame: the bare Kom … becomes Det vore trevligt om du kunde komma for someone you hardly know, and Om du någonsin kommer … är du välkommen … for a guest you host."
   ],
   "ex": [
    [
     "Kom och hälsa på mig snart.",
     "Come and visit me soon."
    ],
    [
     "Det vore trevligt om du kunde komma.",
     "It would be nice if you could come."
    ],
    [
     "Det vore kul om vi kunde träffas igen.",
     "It would be fun if we could meet again."
    ],
    [
     "Om du någonsin kommer till Boston är du välkommen att bo hos oss.",
     "If you ever come to Boston, you are welcome to stay with us."
    ],
    [
     "Välkommen tillbaka.",
     "Welcome back."
    ],
    [
     "Välkommen åter.",
     "Welcome again."
    ]
   ],
   "drills": [
    [
     "Invite a friend plainly to come and visit soon.",
     [
      "Kom och hälsa på mig snart."
     ]
    ],
    [
     "Say softly that it would be nice if the listener could come.",
     [
      "Det vore trevligt om du kunde komma."
     ]
    ],
    [
     "Say softly that it would be fun if you could meet again.",
     [
      "Det vore kul om vi kunde träffas igen."
     ]
    ],
    [
     "Write to a guest: if you ever come to Boston, you are welcome to stay with us.",
     [
      "Om du någonsin kommer till Boston är du välkommen att bo hos oss."
     ]
    ],
    [
     "Welcome someone back.",
     [
      "Välkommen tillbaka."
     ]
    ],
    [
     "Say on a sign: Welcome again.",
     [
      "Välkommen åter."
     ]
    ]
   ],
   "mistake": [
    "Kom och hälsa på mig snart. (in a formal letter to a stranger)",
    "Det vore trevligt om du kunde komma.",
    "The bare command is the friend's invitation; to someone you hardly know the corpus softens it with det vore … om du kunde."
   ]
  },
  "dialogue": {
   "title": "An invitation, three ways",
   "lines": [
    [
     "A",
     "Kom och hälsa på mig snart.",
     "Come and visit me soon."
    ],
    [
     "B",
     "Det vore kul om vi kunde träffas igen.",
     "It would be fun if we could meet again."
    ],
    [
     "A",
     "Det vore trevligt om du kunde komma.",
     "It would be nice if you could come."
    ],
    [
     "B",
     "Om du någonsin kommer till Boston är du välkommen att bo hos oss.",
     "If you ever come to Boston, you are welcome to stay with us."
    ],
    [
     "A",
     "Välkommen tillbaka.",
     "Welcome back."
    ],
    [
     "B",
     "Hälsa till Tom från mig.",
     "Give Tom my greetings."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a plain command to a friend?",
     "a": [
      "Kom och hälsa på mig snart",
      "the first line"
     ]
    },
    {
     "q": "Which line is the host's more formal promise?",
     "a": [
      "Om du någonsin kommer till Boston är du välkommen att bo hos oss",
      "the one with är du välkommen"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Invite a close friend to visit you soon, in the plain friendly way.",
    "criteria": [
     "Uses the bare command kom",
     "Mentions visiting soon"
    ],
    "model": [
     "Kom och hälsa på mig snart.",
     "Come and visit me soon."
    ],
    "evidence": [
     "Kom och hälsa på mig snart.",
     "Come and visit me soon."
    ]
   },
   {
    "prompt": "You write to someone you hardly know and want to say that it would be nice if they could come.",
    "criteria": [
     "Uses det vore",
     "Uses om du kunde"
    ],
    "model": [
     "Det vore trevligt om du kunde komma.",
     "It would be nice if you could come."
    ],
    "evidence": [
     "Det vore trevligt om du kunde komma.",
     "It would be nice if you could come."
    ]
   },
   {
    "prompt": "Write a host's welcome to a guest: if she ever comes to Boston she can stay with you. Then greet a friend at the station with the short formula for coming back.",
    "criteria": [
     "Uses är du välkommen att bo hos oss",
     "Uses a short welcome formula",
     "Switches from the formal sentence to the short one"
    ],
    "model": [
     "Om du någonsin kommer till Boston är du välkommen att bo hos oss. Välkommen tillbaka.",
     "If you ever come to Boston, you are welcome to stay with us. Welcome back."
    ],
    "evidence": [
     "Om du någonsin kommer till Boston är du välkommen att bo hos oss.",
     "If you ever come to Boston, you are welcome to stay with us."
    ]
   }
  ]
 }
]);
