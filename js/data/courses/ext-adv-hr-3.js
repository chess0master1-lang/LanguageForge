import { advBlock } from './_adv.js';

// Croatian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HR_3 = advBlock('hr', 40, [
 {
  "level": "C1",
  "title": "Formal and informal register: ti and vi in longer requests",
  "goal": "Keep ti or vi consistent through the question, the verb ending and molim te / molim vas when a request is more demanding.",
  "can": [
   "Ask Možete li mi reći gdje živite? to someone you address as vi and Možeš li mi reći gdje živiš? to a friend",
   "Choose molim vas with -ite commands or molim te with a bare command",
   "Switch between ti and vi inside one task"
  ],
  "words": [
   [
    "tanjur",
    "plate",
    "n"
   ],
   [
    "krumpira",
    "of potatoes",
    "n"
   ],
   [
    "paket",
    "package",
    "n"
   ],
   [
    "primili",
    "received (plural, polite)",
    "v"
   ],
   [
    "pripazi",
    "keep an eye on (to ti)",
    "v"
   ],
   [
    "kofer",
    "suitcase",
    "n"
   ],
   [
    "fotografirajte",
    "take photos (to vi)",
    "v"
   ],
   [
    "dar",
    "gift",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ti and vi with questions, commands and molim te / molim vas",
   "summary": "A friend gets Možeš li mi reći gdje živiš?; someone you address politely gets Možete li mi reći gdje živite? (Can you tell me where you live?).",
   "body": [
    "The course already teaches that ti is informal and vi polite. At this level the choice must run through the whole request. Compare **Možeš li mi reći gdje živiš?** with **Možete li mi reći gdje živite?**: the question word, the ending (-š / -te) and the verb in the subordinate clause all change together.",
    "Requests also carry the register in the word for please. A friend hears **Molim te, primi ovaj mali dar** or **Molim te, ne plači**, with a bare command; a stranger hears **Molim vas, dajte mi tanjur krumpira** or **Molim vas, ne fotografirajte tu**, with a command in -te.",
    "Offers and questions follow the same rule: **Hoćeš li nam pomoći ili ne?** to a friend, **Hoćete li uključiti TV?** to someone you address as vi. Likewise **Oprosti** and **Oprostite** in **Oprosti, tko je ova žena?** and **Oprostite, tko je ova žena?**.",
    "When you speak to a friend and an official in one task, keep each person's forms apart: Molim te … with the friend, Možete li mi … with the official."
   ],
   "ex": [
    [
     "Možete li mi reći gdje živite?",
     "Can you tell me where you live?"
    ],
    [
     "Možeš li mi reći gdje živiš?",
     "Can you tell me where you live?"
    ],
    [
     "Molim vas, dajte mi tanjur krumpira.",
     "Please give me the plate of potatoes."
    ],
    [
     "Molim te, primi ovaj mali dar.",
     "Please accept this little gift."
    ],
    [
     "Molim vas, ne fotografirajte tu.",
     "Please do not take photos here."
    ],
    [
     "Molim te, ne plači.",
     "Please don't cry."
    ]
   ],
   "drills": [
    [
     "Say in Croatian (to someone you address as vi): Can you tell me where you live?",
     [
      "Možete li mi reći gdje živite?"
     ]
    ],
    [
     "Say in Croatian (to a friend): Can you tell me where you live?",
     [
      "Možeš li mi reći gdje živiš?"
     ]
    ],
    [
     "Say in Croatian (to a stranger): Please give me the plate of potatoes.",
     [
      "Molim vas, dajte mi tanjur krumpira."
     ]
    ],
    [
     "Say in Croatian (to a friend): Please accept this little gift.",
     [
      "Molim te, primi ovaj mali dar."
     ]
    ],
    [
     "Say in Croatian (to a friend): Are you going to help us or not?",
     [
      "Hoćeš li nam pomoći ili ne?"
     ]
    ],
    [
     "Say in Croatian (to a stranger): Will you turn on the TV?",
     [
      "Hoćete li uključiti TV?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the reception and with a friend",
   "lines": [
    [
     "A",
     "Oprostite, tko je ova žena?",
     "Excuse me, who is this woman?"
    ],
    [
     "B",
     "Možete li mi poslati brošuru?",
     "Could you send me a brochure?"
    ],
    [
     "A",
     "Jeste li primili paket koji sam vam poslao?",
     "Did you get the package I sent you?"
    ],
    [
     "B",
     "Molim te pripazi na moj kofer.",
     "Please keep an eye on my suitcase."
    ],
    [
     "A",
     "Molim te, ne plači.",
     "Please don't cry."
    ],
    [
     "B",
     "Molim te, primi ovaj mali dar.",
     "Please accept this little gift."
    ]
   ],
   "qs": [
    {
     "q": "Which register does A use in the first line?",
     "a": [
      "Polite (vi)",
      "Oprostite"
     ]
    },
    {
     "q": "What does B ask to have watched in the fourth line?",
     "a": [
      "A suitcase",
      "Kofer"
     ]
    }
   ]
  },
  "text": {
   "title": "Please",
   "kind": "Letter",
   "paras": [
    [
     "Molim vas, dajte mi tanjur krumpira. Molim vas, ne fotografirajte tu.",
     "Please give me the plate of potatoes. Please do not take photos here."
    ],
    [
     "Molim te, primi ovaj mali dar. Molim te, ne plači.",
     "Please accept this little gift. Please don't cry."
    ],
    [
     "Isključite molim vas Vaš motor. Jeste li primili paket koji sam vam poslao?",
     "Please shut off your engine. Did you get the package I sent you?"
    ]
   ],
   "qs": [
    {
     "q": "What is the polite reader asked for in the first paragraph?",
     "a": [
      "A plate of potatoes",
      "Potatoes"
     ]
    },
    {
     "q": "Which pair of words marks a friend: molim te or molim vas?",
     "a": [
      "Molim te",
      "molim te"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words with two requests: one to a friend, whom you address as ti with molim te, and one to a hotel clerk, whom you address as vi with molim vas. Keep each part in one register.",
   "sub": "Friend part uses ti forms and molim te; clerk part uses vi forms and molim vas; no mixing.",
   "use": [
    "pripazi",
    "fotografirajte"
   ],
   "model": [
    "1) Bok, Marko! Imam jednu molbu. Idem na recepciju i ne mogu nositi sve stvari. Molim te, pripazi na moj kofer, vraćam se za deset minuta. U njemu su putovnica i računalo, pa te molim da ne ideš nikamo dok se ne vratim. Ako si žedan, uzmi moju vodu, u torbi je. I nazovi me ako dođe taksi. Hvala ti, ti si pravi prijatelj! 2) Dobra večer, gospodine. Oprostite što smetam, ali imam jedno pitanje. Čula sam da večeras fotografirate goste za stranicu hotela. Molim vas, ne fotografirajte moju djecu. Ako ste nas već snimili, možete li, molim vas, izbrisati te slike? Možete li mi također reći u koliko sati počinje večera i imate li slobodan stol za četiri osobe? Hvala vam na razumijevanju i želim vam ugodnu večer.",
    "To Marko, the friend: please keep an eye on my suitcase, take my water if you are thirsty, call me if the taxi comes. To the clerk: please do not photograph my children, could you delete any pictures, when is dinner, and is there a table for four? (The model gives the friend bare commands with molim te and the clerk polite forms with molim vas)"
   ]
  },
  "situations": [
   {
    "prompt": "You meet a visitor you address as vi. Ask whether they can tell you where they live.",
    "criteria": [
     "Uses Možete li, not Možeš li",
     "Uses živite, not živiš"
    ],
    "model": [
     "Možete li mi reći gdje živite?",
     "Can you tell me where you live?"
    ],
    "evidence": [
     "Možete li mi reći gdje živite?",
     "Can you tell me where you live?"
    ]
   },
   {
    "prompt": "You are with a close friend. Ask whether they can tell you where they live.",
    "criteria": [
     "Uses Možeš li",
     "Uses živiš"
    ],
    "model": [
     "Možeš li mi reći gdje živiš?",
     "Can you tell me where you live?"
    ],
    "evidence": [
     "Možeš li mi reći gdje živiš?",
     "Can you tell me where you live?"
    ]
   },
   {
    "prompt": "You ask a waiter you address politely to give you a plate of potatoes.",
    "criteria": [
     "Uses molim vas",
     "Uses the command dajte, not daj"
    ],
    "model": [
     "Molim vas, dajte mi tanjur krumpira.",
     "Please give me the plate of potatoes."
    ],
    "evidence": [
     "Molim vas, dajte mi tanjur krumpira.",
     "Please give me the plate of potatoes."
    ]
   },
   {
    "prompt": "You are with a friend who is about to leave. Ask them kindly to keep an eye on your suitcase.",
    "criteria": [
     "Uses molim te",
     "Uses the bare command pripazi"
    ],
    "model": [
     "Molim te pripazi na moj kofer.",
     "Please keep an eye on my suitcase."
    ],
    "evidence": [
     "Molim te pripazi na moj kofer.",
     "Please keep an eye on my suitcase."
    ]
   },
   {
    "prompt": "In one task: ask your friend to tell you why Tom did that, then ask a clerk you address as vi to send you a brochure.",
    "criteria": [
     "Friend part uses Možeš li",
     "Clerk part uses Možete li",
     "Does not mix the two registers"
    ],
    "model": [
     "Možeš li mi reći zašto je Tom to učinio? Možete li mi poslati brošuru?",
     "Can you tell me why Tom did that? Could you send me a brochure?"
    ],
    "evidence": [
     "Možete li mi poslati brošuru?",
     "Could you send me a brochure?"
    ]
   }
  ]
 }
]);
