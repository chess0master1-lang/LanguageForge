import { advBlock } from './_adv.js';

// Afrikaans B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AF_3 = advBlock('af', 38, [
 {
  "level": "C1",
  "title": "Register at C1: u in service and notices, jy with friends",
  "goal": "Choose u or jy in questions, offers and advice, and switch between them inside one task.",
  "can": [
   "I can ask a stranger Hoe was u verblyf? and Kan ek u 'n voorstel maak? and a friend Waar het jy so geleer dans?",
   "I can give advice in the polite frame As u nie gewoond is ... hou u afstand and in the friendly frame As jy ... besoek, sal jy ...",
   "I can switch from Praat jy Frans? to Praat U Frans? when the listener changes."
  ],
  "words": [
   [
    "bekommernis",
    "concern, worry",
    "n"
   ],
   [
    "oorweeg",
    "to consider",
    "v"
   ],
   [
    "verwag",
    "to expect",
    "v"
   ],
   [
    "afstand",
    "distance",
    "n"
   ],
   [
    "gewoond",
    "used to, accustomed",
    "adj"
   ],
   [
    "voorstel",
    "proposal",
    "n"
   ],
   [
    "verblyf",
    "stay",
    "n"
   ],
   [
    "verhuur",
    "to rent out",
    "v"
   ],
   [
    "belowe",
    "to promise",
    "v"
   ],
   [
    "aanbieding",
    "presentation",
    "n"
   ],
   [
    "selfoon",
    "mobile phone",
    "n"
   ],
   [
    "maatskappy",
    "company",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register at C1: u and jy in the same frame",
   "summary": "The same sentence frame takes jy with a friend and u with a stranger: Praat jy Frans? against Praat U Frans?",
   "body": [
    "The A2 unit taught jy for friends and u for respected people. At C1 you meet the contrast in longer sentences and must keep it up throughout. Compare **Praat jy Frans?** (to a friend) with **Praat U Frans?** (to a stranger), and **Kan ek jou 'n voorstel maak?** with **Kan ek u 'n voorstel maak?**. Only the pronoun changes.",
    "Service and public questions use u: **Hoe was u verblyf?** (How was your stay?), **Het u 'n selfoon?** (Do you have a smartphone?), **Ons het iets besonders vir u, meneer.** (We have something special for you, sir). With a friend the same questions take jy: **Hoe lank het jy daar gebly?** (How long did you stay there?).",
    "Advice and notices keep one pronoun to the end of the sentence. The friendly version uses jy twice: **As jy die Arktiese of Antarktiese areas in die winter besoek, sal jy die polêre nag ervaar ...**. The polite version uses u twice: **As u nie gewoond is om op landelike paaie te ry nie, hou u afstand ...** and **as u bekommernis het, moet u dit oorweeg ...**. Do not start with u and slip into jy.",
    "When the listener changes, the pronoun changes with them: **Ek het gekom om met jou te praat.** to a friend, **Ek het gekom om met U te praat.** to someone you address formally. The capital U in some sentences marks the same polite pronoun."
   ],
   "ex": [
    [
     "Praat jy Frans?",
     "Do you speak French?"
    ],
    [
     "Praat U Frans?",
     "Do you speak French?"
    ],
    [
     "Kan ek u 'n voorstel maak?",
     "Can I make you a proposal?"
    ],
    [
     "Hoe was u verblyf?",
     "How was your stay?"
    ],
    [
     "As u nie gewoond is om op landelike paaie te ry nie, hou u afstand: steil grade, smal bane, en skerp kurwes oorheers.",
     "If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate."
    ],
    [
     "As jy die Arktiese of Antarktiese areas in die winter besoek, sal jy die polêre nag ervaar, wat beteken dat die son nie bo die horison rys nie.",
     "If you visit the Arctic or Antarctic areas in the winter you will experience the polar night, which means that the sun doesn't rise above the horizon."
    ]
   ],
   "drills": [
    [
     "Ask a stranger politely whether she speaks French.",
     [
      "Praat U Frans?",
      "Praat u Frans?"
     ]
    ],
    [
     "Ask a friend whether he speaks French.",
     [
      "Praat jy Frans?"
     ]
    ],
    [
     "Ask a guest politely how his stay was.",
     [
      "Hoe was u verblyf?"
     ]
    ],
    [
     "Offer a proposal to a respected person.",
     [
      "Kan ek u 'n voorstel maak?"
     ]
    ],
    [
     "Offer a proposal to a friend.",
     [
      "Kan ek jou 'n voorstel maak?"
     ]
    ],
    [
     "Tell a friend you came to talk with him.",
     [
      "Ek het gekom om met jou te praat."
     ]
    ]
   ],
   "mistake": [
    "Praat jy Frans? (to a customer you do not know)",
    "Praat U Frans?",
    "With a stranger or a respected person the polite pronoun u is used; jy belongs to friends."
   ]
  },
  "dialogue": {
   "title": "At the front desk: u throughout",
   "lines": [
    [
     "A",
     "Hoe was u verblyf?",
     "How was your stay?"
    ],
    [
     "B",
     "Dankie. Het u 'n oomblik?",
     "Thank you. Have you got a moment?"
    ],
    [
     "A",
     "Ons het iets besonders vir u, meneer.",
     "We have something special for you, sir."
    ],
    [
     "B",
     "Kan ek u 'n voorstel maak?",
     "Can I make you a proposal?"
    ],
    [
     "A",
     "Weet u hiermee om te gaan?",
     "Do you know how to use it?"
    ],
    [
     "B",
     "Ek het gekom om met U te praat.",
     "I've come to talk with you."
    ]
   ],
   "qs": [
    {
     "q": "How does the clerk address the guest?",
     "a": [
      "with u",
      "politely with u"
     ]
    },
    {
     "q": "What does the guest ask the clerk for in line 2?",
     "a": [
      "a moment",
      "an oomblik"
     ]
    }
   ]
  },
  "text": {
   "title": "Advice to you",
   "kind": "Article",
   "paras": [
    [
     "As u nie gewoond is om op landelike paaie te ry nie, hou u afstand: steil grade, smal bane, en skerp kurwes oorheers.",
     "If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate."
    ],
    [
     "Filters wissel in effektiwiteit, en as u bekommernis het, moet u dit oorweeg om u water in 'n verseëlde bottel te koop by 'n bekende maatskappy.",
     "Filters vary in effectiveness, and should you have a concern, then you should consider buying your water in a sealed bottle from a reputable company."
    ],
    [
     "As jy die Arktiese of Antarktiese areas in die winter besoek, sal jy die polêre nag ervaar, wat beteken dat die son nie bo die horison rys nie.",
     "If you visit the Arctic or Antarctic areas in the winter you will experience the polar night, which means that the sun doesn't rise above the horizon."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the first paragraph use for the reader?",
     "a": [
      "u"
     ]
    },
    {
     "q": "Which pronoun does the third paragraph use?",
     "a": [
      "jy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note in two parts (100–130 words in all). First greet a hotel guest you do not know: ask how his stay was, say you have something special for him and offer a proposal, using the polite pronoun u. Then write to a friend, using jy: ask whether he speaks French and whether he has a mobile phone. Keep u in the first part and jy in the second, and do not mix them. A good answer keeps one pronoun for each person addressed.",
   "sub": "Uses u with the guest and jy with the friend, with no mixing inside a part.",
   "use": [
    "verblyf",
    "voorstel"
   ],
   "model": [
    "Goeiemiddag, meneer. Hoe was u verblyf? Ek hoop dat u goed geslaap het en dat u tevrede was met die kamer. Ons het iets besonders vir u, meneer. Kan ek u 'n voorstel maak? U vlug vertrek eers vanaand, en ons kan u bagasie solank hier hou. Dan kan u nog rustig in ons restaurant eet voordat u lughawe toe gaan. Laat my asseblief weet of dit u pas. Haai Pieter! Praat jy Frans? Hier is 'n gas uit Parys, en my Frans is maar swak. Het jy 'n selfoon by jou? Ek wil jou graag netnou bel, want jy kan my dalk help om met haar te praat. As jy klaar gewerk het, kan jy sommer hier kom koffie drink. Jy skuld my mos nog een!",
    "The model uses u for the guest and jy for the friend, and keeps each pronoun in its own part."
   ]
  },
  "situations": [
   {
    "prompt": "You are a receptionist and a guest you have never met comes to the desk. Ask him politely how his stay was.",
    "criteria": [
     "Uses the polite pronoun u",
     "Asks about the stay (verblyf)"
    ],
    "model": [
     "Hoe was u verblyf?",
     "How was your stay?"
    ],
    "evidence": [
     "Hoe was u verblyf?",
     "How was your stay?"
    ]
   },
   {
    "prompt": "A customer you do not know is looking at phones in your shop. Politely offer to make him a proposal.",
    "criteria": [
     "Uses u, not jy",
     "Offers a proposal (voorstel)"
    ],
    "model": [
     "Kan ek u 'n voorstel maak?",
     "Can I make you a proposal?"
    ],
    "evidence": [
     "Kan ek u 'n voorstel maak?",
     "Can I make you a proposal?"
    ]
   },
   {
    "prompt": "You meet a friend and then a visiting official. Ask the friend whether he speaks French, then ask the official the same question politely.",
    "criteria": [
     "Uses jy for the friend",
     "Uses u for the official",
     "Switches pronoun between the two questions"
    ],
    "model": [
     "Praat jy Frans? Praat U Frans?",
     "Do you speak French? Do you speak French?"
    ],
    "evidence": [
     "Praat U Frans?",
     "Do you speak French?"
    ]
   }
  ]
 }
]);
