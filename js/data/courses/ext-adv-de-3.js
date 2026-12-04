import { advBlock } from './_adv.js';

// German B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DE_3 = advBlock('de', 40, [
 {
  "level": "C2",
  "title": "Formal and informal register under pressure: du and Sie",
  "goal": "Keep one register through a whole demanding exchange, and switch cleanly between du and Sie when the audience changes.",
  "can": [
   "Make a polite Konjunktiv II request with Sie: Könnten Sie mir Toms Adresse mitteilen?",
   "Open a formal request with Sie and Ihnen: Ich möchte Sie um einen Gefallen bitten",
   "Repair a register slip by changing every marker at once: dir, du and -st to Ihnen, Sie and -n"
  ],
  "words": [
   [
    "Gefallen",
    "favour",
    "n"
   ],
   [
    "bitten",
    "to ask, to request",
    "v"
   ],
   [
    "behilflich",
    "helpful, of assistance",
    "adj"
   ],
   [
    "mitteilen",
    "to tell, to inform",
    "v"
   ],
   [
    "dagegen",
    "against it",
    "adv"
   ],
   [
    "wiederholen",
    "to repeat",
    "v"
   ],
   [
    "kontaktieren",
    "to contact",
    "v"
   ],
   [
    "Adresse",
    "address",
    "n"
   ],
   [
    "Aufmerksamkeit",
    "attention",
    "n"
   ],
   [
    "Frage",
    "question",
    "n"
   ],
   [
    "Zeit",
    "time",
    "n"
   ],
   [
    "Würden",
    "would (formal, Sie)",
    "v"
   ],
   [
    "Hätten",
    "would have (formal, Sie)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Switching register: du and Sie under pressure",
   "summary": "The same request changes in every marker when the person changes: Hättest du etwas dagegen, wenn ich dir eine Frage stellte? to a friend, Hätten Sie etwas dagegen, wenn ich Ihnen eine Frage stellte? to a superior.",
   "body": [
    "The course already taught du and Sie. At mastery level the skill is to change **every** marker together. Compare **Hättest du etwas dagegen, wenn ich dir eine Frage stellte?** (du, informal) with **Hätten Sie etwas dagegen, wenn ich Ihnen eine Frage stellte?** (Sie, formal): the verb ending (-st / -n), the subject (du / Sie) and the object pronoun (dir / Ihnen) all switch. Sie and Ihnen are written with a capital letter.",
    "Konjunktiv II is the polite softener in both registers, and the person shows in the ending: **Könntest du mir Toms Adresse mitteilen?** (du, informal) and **Könnten Sie mir Toms Adresse mitteilen?** (Sie, formal). Likewise **Würdest du mich begleiten?** (du) against Hätten Sie Lust, mich zu begleiten? (Sie) show different verbs but the same softening.",
    "The register also follows the person into a subordinate clause, where the verb goes to the end: **Würdest du mir sagen, warum du das nicht getan hast?** (du, informal) and **Würden Sie mir sagen, warum Sie das nicht getan haben?** (Sie, formal). This is the form for demanding an explanation without rudeness.",
    "A formal opening names the person addressed with Sie: **Ich möchte Sie um einen Gefallen bitten.** (I'd like to ask a favor of you, formal).",
    "A register slip is repaired by redoing the whole phrase, not one word. If you began **Hättest du...** to an official, restart as **Hätten Sie...** and change dir to Ihnen; do not leave du or a -st ending beside Sie."
   ],
   "ex": [
    [
     "Könntest du mir Toms Adresse mitteilen?",
     "Could you tell me Tom's address? (du, informal)"
    ],
    [
     "Könnten Sie mir Toms Adresse mitteilen?",
     "Could you tell me Tom's address? (Sie, formal)"
    ],
    [
     "Hättest du etwas dagegen, wenn ich dir eine Frage stellte?",
     "Would you mind if I ask you a question? (du, informal)"
    ],
    [
     "Hätten Sie etwas dagegen, wenn ich Ihnen eine Frage stellte?",
     "Would you mind if I ask you a question? (Sie, formal)"
    ],
    [
     "Würden Sie mir sagen, warum Sie das nicht getan haben?",
     "Would you tell me why you didn't do that? (Sie, formal)"
    ],
    [
     "Ich möchte Sie um einen Gefallen bitten.",
     "I'd like to ask a favor of you. (Sie, formal)"
    ]
   ],
   "drills": [
    [
     "Say in German, to a superior you address as Sie: Could you tell me Tom's address?",
     [
      "Könnten Sie mir Toms Adresse mitteilen?"
     ]
    ],
    [
     "Say in German, to a friend you address as du: Could you tell me Tom's address?",
     [
      "Könntest du mir Toms Adresse mitteilen?"
     ]
    ],
    [
     "Say in German, to a friend (du): Would you mind if I ask you a question?",
     [
      "Hättest du etwas dagegen, wenn ich dir eine Frage stellte?"
     ]
    ],
    [
     "Say in German, to an official you address as Sie: Would you mind if I ask you a question?",
     [
      "Hätten Sie etwas dagegen, wenn ich Ihnen eine Frage stellte?"
     ]
    ],
    [
     "Say in German, to a friend (du): Would you tell me why you didn't do that?",
     [
      "Würdest du mir sagen, warum du das nicht getan hast?",
      "Würdest du mir sagen, warum du das nicht gemacht hast?"
     ]
    ],
    [
     "Say in German, to a manager you address as Sie: Would you tell me why you didn't do that?",
     [
      "Würden Sie mir sagen, warum Sie das nicht getan haben?",
      "Würden Sie mir sagen, warum Sie das nicht gemacht haben?"
     ]
    ]
   ],
   "mistake": [
    "Hättest Sie etwas dagegen, wenn ich Ihnen eine Frage stellte?",
    "Hätten Sie etwas dagegen, wenn ich Ihnen eine Frage stellte?",
    "Hättest is the du form; with Sie the verb must be hätten. Mixing a du ending with Sie is a register slip, so change the verb together with the pronoun."
   ]
  },
  "dialogue": {
   "title": "A formal request at the office",
   "lines": [
    [
     "A",
     "Ich möchte Sie um einen Gefallen bitten.",
     "I'd like to ask a favor of you. (formal)"
    ],
    [
     "B",
     "Könnten Sie das wiederholen?",
     "Could you repeat that? (formal)"
    ],
    [
     "A",
     "Hätten Sie Zeit, mir bei einer Sache behilflich zu sein?",
     "Would you have time to help me with something? (formal)"
    ],
    [
     "B",
     "Wir haben jetzt gerade Besuch. Könnten Sie ein bisschen warten?",
     "We have a visitor right now. Would you mind waiting for a while? (formal)"
    ],
    [
     "A",
     "Hätten Sie etwas dagegen, wenn ich es später machen würde?",
     "Do you mind if I do it later? (formal)"
    ],
    [
     "B",
     "Könnten Sie mir Toms Adresse mitteilen?",
     "Could you tell me Tom's address? (formal)"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use to address B?",
     "a": [
      "Sie",
      "you formal"
     ]
    },
    {
     "q": "What does A ask B for at the start?",
     "a": [
      "a favour",
      "a favor"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal complaint to a manager you do not know. Politely but firmly ask them, using the formal Sie, to tell you why they did not do it.",
    "criteria": [
     "Uses the Konjunktiv II Würden Sie",
     "Uses Sie and the verb haben with it, not du or hast",
     "Keeps the verb at the end of the warum clause"
    ],
    "model": [
     "Würden Sie mir sagen, warum Sie das nicht getan haben?",
     "Would you tell me why you didn't do that? (formal)"
    ],
    "evidence": [
     "Würden Sie mir sagen, warum Sie das nicht getan haben?",
     "Would you tell me why you didn't do that? (formal)"
    ]
   },
   {
    "prompt": "In a negotiation with a senior official you address as Sie, open by saying politely that you would like to ask them a favour.",
    "criteria": [
     "Uses the polite möchte instead of a bare will",
     "Uses Sie as the object",
     "Contains no du forms"
    ],
    "model": [
     "Ich möchte Sie um einen Gefallen bitten.",
     "I'd like to ask a favor of you. (formal)"
    ],
    "evidence": [
     "Ich möchte Sie um einen Gefallen bitten.",
     "I'd like to ask a favor of you. (formal)"
    ]
   },
   {
    "prompt": "At the office you ask your manager, whom you address as Sie, whether they would mind a question from you. Then you turn to your colleague and friend, whom you address as du, and ask them to tell you why they did not do it. Use the right register for each person.",
    "criteria": [
     "Uses Hätten Sie and Ihnen for the manager, not Hättest or dir",
     "Uses Würdest du and du for the friend, not Würden Sie",
     "Keeps each register consistent within its own sentence"
    ],
    "model": [
     "Hätten Sie etwas dagegen, wenn ich Ihnen eine Frage stellte? Würdest du mir sagen, warum du das nicht getan hast?",
     "Would you mind if I ask you a question? Would you tell me why you didn't do that?"
    ],
    "evidence": [
     "Würdest du mir sagen, warum du das nicht gemacht hast?",
     "Would you tell me why you didn't do that? (du, informal)"
    ]
   }
  ]
 }
]);
