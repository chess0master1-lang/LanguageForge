import { advBlock } from './_adv.js';

// French B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FR_3 = advBlock('fr', 43, [
 {
  "level": "C2",
  "title": "Formal and informal register under pressure: tu and vous",
  "goal": "Keep one register through a whole demanding exchange, and switch cleanly between tu and vous when the audience changes.",
  "can": [
   "Make a polite request with the conditional and vous: Pourriez-vous me rendre un service, s'il vous plaît ?",
   "Phrase a formal demand with veuillez and vous: Veuillez trouver une solution à ce problème",
   "Repair a register slip by changing every marker at once: te and -ais to vous and -iez"
  ],
  "words": [
   [
    "prie",
    "I beg, I ask",
    "v"
   ],
   [
    "solution",
    "solution",
    "n"
   ],
   [
    "service",
    "favour, service",
    "n"
   ],
   [
    "sujet",
    "subject",
    "n"
   ],
   [
    "excuser",
    "to excuse",
    "v"
   ],
   [
    "utile",
    "useful",
    "adj"
   ],
   [
    "restez",
    "stay (to vous)",
    "v"
   ],
   [
    "envoyé",
    "sent",
    "v"
   ],
   [
    "fenêtre",
    "window",
    "n"
   ],
   [
    "pourrais-tu",
    "could you (informal)",
    "phrase"
   ],
   [
    "voudrais",
    "I would like",
    "v"
   ]
  ],
  "grammar": {
   "title": "Switching register: tu and vous under pressure",
   "summary": "The same request changes in every marker when the person changes: Pourrais-tu me rendre un service, s'il te plaît ? to a friend, Pourriez-vous me rendre un service, s'il vous plaît ? to a superior.",
   "body": [
    "The course already taught tu and vous. At mastery level the skill is to change **every** marker together. Compare **Je te l'ai envoyé il y a deux jours.** (tu, informal) with **Je vous l'ai envoyé il y a deux jours.** (vous, formal): only the object pronoun changes here, but in most sentences the verb ending and the closing formula change as well.",
    "A polite request uses the conditional, and the ending shows the person: **Pourrais-tu me rendre un service s'il te plaît ?** (tu, informal) and **Pourriez-vous me rendre un service, s'il vous plaît ?** (vous, formal). Both pronouns (tu / vous), the verb ending (-ais / -iez) and the closing formula (s'il te plaît / s'il vous plaît) switch together.",
    "The imperative can be softened with je prie, and the pronoun in the formula follows the person: **Chante, je te prie !** (tu, informal) and **Chantez, je vous prie !** (vous, formal). A formal alternative is **Veuillez** plus an infinitive, which asks the same thing with vous: **Veuillez ouvrir la porte.** (formal) beside **Ouvre la porte, je te prie !** (informal).",
    "In formal writing and negotiation, open with the conditional of vouloir and vous: **Je voudrais vous parler à ce sujet.** (I would like to talk with you about this matter, formal). A demand for action uses veuillez: **Veuillez trouver une solution à ce problème.** (Please find a solution to the problem, formal).",
    "A register slip is repaired by redoing the whole phrase, not one word. If you began **Pourrais-tu...** to a superior, restart as **Pourriez-vous...**; do not leave a tu ending (-ais) beside vous."
   ],
   "ex": [
    [
     "Pourrais-tu me rendre un service s'il te plaît ?",
     "Could you do me a favour please? (tu, informal)"
    ],
    [
     "Pourriez-vous me rendre un service, s’il vous plaît ?",
     "Could you do me a favour please? (vous, formal)"
    ],
    [
     "Chante, je te prie !",
     "Please sing. (tu, informal)"
    ],
    [
     "Chantez, je vous prie !",
     "Please sing. (vous, formal)"
    ],
    [
     "Veuillez trouver une solution à ce problème.",
     "Please find a solution to the problem. (formal demand with veuillez)"
    ],
    [
     "Je voudrais vous parler à ce sujet.",
     "I would like to talk with you about this matter. (formal opening)"
    ]
   ],
   "drills": [
    [
     "Say in French, to a superior you address as vous: Could you do me a favour please?",
     [
      "Pourriez-vous me rendre un service, s’il vous plaît ?",
      "Pourriez-vous me rendre un service ?"
     ]
    ],
    [
     "Say in French, to a friend you address as tu: Could you do me a favour please?",
     [
      "Pourrais-tu me rendre un service s'il te plaît ?"
     ]
    ],
    [
     "Say in French, to a friend (tu): Please sing.",
     [
      "Chante, je te prie !"
     ]
    ],
    [
     "Say in French, to a stranger you address as vous: Please sing.",
     [
      "Chantez, je vous prie !"
     ]
    ],
    [
     "Say in French, to a friend (tu): I sent it to you two days ago.",
     [
      "Je te l'ai envoyé il y a deux jours."
     ]
    ],
    [
     "Say in French, to a client you address as vous: I sent it to you two days ago.",
     [
      "Je vous l'ai envoyé il y a deux jours."
     ]
    ]
   ],
   "mistake": [
    "Pourrais-vous me rendre un service, s'il vous plaît ?",
    "Pourriez-vous me rendre un service, s'il vous plaît ?",
    "Pourrais is the tu form; with vous the conditional ends in -iez (pourriez). Mixing a tu ending with vous is a register slip, so change the verb together with the pronoun."
   ]
  },
  "dialogue": {
   "title": "A formal complaint at the counter",
   "lines": [
    [
     "A",
     "Je voudrais vous parler à ce sujet.",
     "I would like to talk with you about this matter. (formal)"
    ],
    [
     "B",
     "Comment puis-je vous être utile ?",
     "How can I help you? (formal)"
    ],
    [
     "A",
     "Veuillez trouver une solution à ce problème.",
     "Please find a solution to the problem. (formal)"
    ],
    [
     "B",
     "Pourriez-vous me dire ce qui se passe ?",
     "Can you tell me what is happening? (formal)"
    ],
    [
     "A",
     "Je vous ai demandé de ne pas faire cela.",
     "I've asked you not to do that. (formal)"
    ],
    [
     "B",
     "Restez assis, je vous prie.",
     "Remain seated, please. (formal)"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use to address the clerk?",
     "a": [
      "vous",
      "you formal"
     ]
    },
    {
     "q": "What does A ask the clerk to find?",
     "a": [
      "a solution",
      "a solution to the problem"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal letter of complaint to a company director you do not know. Demand, formally and using vous, that they find a solution to the problem.",
    "criteria": [
     "Uses the formal Veuillez plus an infinitive",
     "Contains no tu forms (no te, tu, -ais endings)",
     "Names the problem with ce problème"
    ],
    "model": [
     "Veuillez trouver une solution à ce problème.",
     "Please find a solution to the problem. (formal)"
    ],
    "evidence": [
     "Veuillez trouver une solution à ce problème.",
     "Please find a solution to the problem. (formal)"
    ]
   },
   {
    "prompt": "In a negotiation with a senior official you address as vous, open by saying politely that you would like to talk with them about this matter.",
    "criteria": [
     "Uses the polite conditional voudrais instead of a bare veux",
     "Uses vous as the object",
     "Contains no tu forms"
    ],
    "model": [
     "Je voudrais vous parler à ce sujet.",
     "I would like to talk with you about this matter. (formal)"
    ],
    "evidence": [
     "Je voudrais vous parler à ce sujet.",
     "I would like to talk with you about this matter. (formal)"
    ]
   },
   {
    "prompt": "At the office you ask your manager, whom you address as vous, politely to do you a favour. Then you turn to your colleague and friend, whom you address as tu, and say you need to talk to them about it. Use the right register for each person.",
    "criteria": [
     "Uses pourriez-vous and s'il vous plaît for the manager, not pourrais",
     "Uses te for the friend, not vous",
     "Keeps each register consistent within its own sentence"
    ],
    "model": [
     "Pourriez-vous me rendre un service, s'il vous plaît ? Il faut que je te parle de ça.",
     "Could you do me a favour please? I need to talk to you about this."
    ],
    "evidence": [
     "Il faut que je te parle de ça.",
     "I need to talk to you about this. (informal)"
    ]
   }
  ]
 }
]);
