import { advBlock } from './_adv.js';

// Dutch B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NL_3 = advBlock('nl', 42, [
 {
  "level": "B2",
  "title": "Formal and informal register: u and je when you ask, complain and thank",
  "goal": "Choose u / uw or je in requests, complaints and thanks, in speech and in writing, and switch inside one task.",
  "can": [
   "I can ask a stranger Kunt u dit formulier invullen? and a friend Kun je opstaan?",
   "I can keep a firm complaint polite: Het spijt me, maar uw excuses zijn onaanvaardbaar.",
   "I can thank in writing with uw (Bij voorbaat hartelijk dank voor uw medewerking) and in speech with je (Alvast bedankt voor je samenwerking)."
  ],
  "words": [
   [
    "formulier",
    "form (document)",
    "n"
   ],
   [
    "akkoord",
    "in agreement",
    "adj"
   ],
   [
    "onaanvaardbaar",
    "unacceptable",
    "adj"
   ],
   [
    "medewerking",
    "cooperation",
    "n"
   ],
   [
    "samenwerking",
    "cooperation (teamwork)",
    "n"
   ],
   [
    "goedkeuring",
    "approval",
    "n"
   ],
   [
    "betaling",
    "payment",
    "n"
   ],
   [
    "gelieve",
    "please (in notices)",
    "phrase"
   ],
   [
    "bij voorbaat",
    "in advance",
    "phrase"
   ],
   [
    "alvast",
    "in advance, already",
    "adv"
   ],
   [
    "hartelijk",
    "warm, hearty",
    "adj"
   ],
   [
    "excuses",
    "apology, excuses",
    "n"
   ],
   [
    "in principe",
    "in principle",
    "phrase"
   ],
   [
    "waardeer",
    "I appreciate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Choosing u or je when you ask, complain and thank",
   "summary": "A stranger or a client gets u and uw, as in Kunt u dit formulier invullen?, and a friend gets je, as in Kun je opstaan?.",
   "body": [
    "The course already taught the contrast: **je** for a friend and **u** for a stranger. At B2 you apply it to harder jobs: a request, a complaint and a thank-you, and you keep one register through the whole message. With u the verb ends in -t even when it comes first: **Kunt u dit formulier invullen?** With je the question verb loses it: **Kun je opstaan?** (the corpus also shows Kan je).",
    "The possessive follows the pronoun: **uw** goes with u (**Ik waardeer uw snelle betaling.**) and **je** with a friend (**Mag ik je aantekeningen lenen?**). Please follows too: **alstublieft** goes with u (**Corrigeert u me als ik fouten maak, alstublieft.**) and **alsjeblieft** with je (**Wil je het licht uitdoen alsjeblieft?**).",
    "A complaint is still polite when it is firm. The sentence **Het spijt me, maar uw excuses zijn onaanvaardbaar.** is blunt in content, but it opens with an apology and keeps **uw**. Switching to je in the same message would change the register. Softer requests use **Zou u in principe akkoord gaan met het plan?** for u and **Zou je een goed restaurant kunnen aanbevelen?** for a friend.",
    "Writing and speaking differ too. The corpus shows **Bij voorbaat hartelijk dank voor uw medewerking.** and **Wij danken u voor uw medewerking.** with u, and **Alvast bedankt voor je samenwerking.** and **Dank je.** with je. A sentence such as **Mijn naam is William, maar u mag me Bill noemen.** shows u and the offer of a first name together."
   ],
   "ex": [
    [
     "Kunt u dit formulier invullen?",
     "Can you fill out this form?"
    ],
    [
     "Kun je opstaan?",
     "Can you stand up?"
    ],
    [
     "Ik waardeer uw snelle betaling.",
     "I appreciate your prompt payment."
    ],
    [
     "Mag ik je aantekeningen lenen?",
     "Can I borrow your notes?"
    ],
    [
     "Corrigeert u me als ik fouten maak, alstublieft.",
     "Correct me if I make mistakes, please."
    ],
    [
     "Wil je het licht uitdoen alsjeblieft?",
     "Could you turn off the lights?"
    ]
   ],
   "drills": [
    [
     "Politely, to a stranger at a counter: Can you fill out this form?",
     [
      "Kunt u dit formulier invullen?"
     ]
    ],
    [
     "To your friend: Can you stand up?",
     [
      "Kun je opstaan?"
     ]
    ],
    [
     "To a client you do not know: I appreciate your prompt payment.",
     [
      "Ik waardeer uw snelle betaling."
     ]
    ],
    [
     "To a classmate: Can I borrow your notes?",
     [
      "Mag ik je aantekeningen lenen?"
     ]
    ],
    [
     "To a teacher you address as u: Correct me if I make mistakes, please.",
     [
      "Corrigeert u me als ik fouten maak, alstublieft."
     ]
    ],
    [
     "To a friend: Could you turn off the lights?",
     [
      "Wil je het licht uitdoen alsjeblieft?"
     ]
    ]
   ],
   "mistake": [
    "Ik waardeer je snelle betaling.",
    "Ik waardeer uw snelle betaling.",
    "To a client you address as u, the possessive is uw. Je would belong to a friend and changes the register."
   ]
  },
  "dialogue": {
   "title": "Een akkoord met een leverancier",
   "lines": [
    [
     "A",
     "Zou u in principe akkoord gaan met het plan?",
     "Would you agree to the plan in principle?"
    ],
    [
     "B",
     "Ik ben echt blij met uw precieze vragen.",
     "I really enjoy your accurate questions."
    ],
    [
     "A",
     "Ik waardeer uw snelle betaling.",
     "I appreciate your prompt payment."
    ],
    [
     "B",
     "Wij danken u voor uw medewerking.",
     "We thank you for your cooperation."
    ],
    [
     "A",
     "Mijn naam is William, maar u mag me Bill noemen.",
     "My name is William, but you can call me Bill."
    ],
    [
     "B",
     "Dank je. Kun je me helpen deze zinnen in het Chinees te vertalen?",
     "Thanks. Can you help me to translate these sentences into Chinese?"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun do A and B use for each other in the first four lines?",
     "a": [
      "u",
      "the polite u"
     ]
    },
    {
     "q": "What does A offer in line 5?",
     "a": [
      "to be called Bill",
      "a first name"
     ]
    },
    {
     "q": "Which pronoun does B use in the last line?",
     "a": [
      "je",
      "the informal je"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a hotel desk and the manager, whom you do not know, has apologised twice with no result. Tell the manager politely but firmly that the excuses are not acceptable.",
    "criteria": [
     "Uses uw, not je, with the manager",
     "Opens with an apology (Het spijt me) before the objection",
     "States that the excuses are onaanvaardbaar"
    ],
    "model": [
     "Het spijt me, maar uw excuses zijn onaanvaardbaar.",
     "I'm sorry but your excuses are unacceptable."
    ],
    "evidence": [
     "Het spijt me, maar uw excuses zijn onaanvaardbaar.",
     "I'm sorry but your excuses are unacceptable."
    ]
   },
   {
    "prompt": "You are at a municipal counter and need the clerk, a stranger, to complete a form for you. Ask politely whether the clerk can fill it out.",
    "criteria": [
     "Uses kunt u, with the -t of the u form",
     "Mentions dit formulier",
     "Phrases it as a question"
    ],
    "model": [
     "Kunt u dit formulier invullen?",
     "Can you fill out this form?"
    ],
    "evidence": [
     "Kunt u dit formulier invullen?",
     "Can you fill out this form?"
    ]
   },
   {
    "prompt": "You are writing a short formal note to a supplier you have never met, thanking in advance for their help with your order. Write the thanks.",
    "criteria": [
     "Uses uw (formal) with the supplier",
     "Thanks in advance (Bij voorbaat)",
     "Names the medewerking"
    ],
    "model": [
     "Bij voorbaat hartelijk dank voor uw medewerking.",
     "Thank you for your cooperation in advance."
    ],
    "evidence": [
     "Bij voorbaat hartelijk dank voor uw medewerking.",
     "Thank you for your cooperation in advance."
    ]
   },
   {
    "prompt": "In a shop you ask the assistant, a stranger, to show you a tie, and then you turn to the friend who came with you and ask whether she wants to come along. Do both in one answer.",
    "criteria": [
     "Uses u (zou u) with the shop assistant",
     "Uses je (wil je) with the friend",
     "Changes register between the two sentences"
    ],
    "model": [
     "Zou u me die das kunnen tonen? Wil je meekomen?",
     "Could you show me that tie? Do you want to come along?"
    ],
    "evidence": [
     "Zou u me die das kunnen tonen?",
     "Could you show me that tie?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal register under pressure: u in disputes, je among friends",
  "goal": "Dispute a claim, apologise and ask for information with u / uw, and recognise the same sentence in the je form among friends.",
  "can": [
   "I can challenge a claim politely with Waarop baseert u deze aanname? and De bewijslast ligt bij u.",
   "I can say U verdraait mijn woorden. to an official and Je verdraait mijn woorden. to a friend.",
   "I can apologise formally (Ik hoop dat ik niets misdaan heb om u van streek te maken) and informally (Het spijt me dat ik je zo lang heb laten wachten)."
  ],
  "words": [
   [
    "bewijslast",
    "burden of proof",
    "n"
   ],
   [
    "aanname",
    "assumption",
    "n"
   ],
   [
    "verdraait",
    "twists",
    "v"
   ],
   [
    "misdaan",
    "done wrong",
    "v"
   ],
   [
    "van streek",
    "upset",
    "phrase"
   ],
   [
    "afwerken",
    "to finalize",
    "v"
   ],
   [
    "eerlijkheid",
    "honesty",
    "n"
   ],
   [
    "nogmaals",
    "once more",
    "adv"
   ],
   [
    "geboortedatum",
    "date of birth",
    "n"
   ],
   [
    "burgerlijke staat",
    "marital status",
    "phrase"
   ],
   [
    "lastig vallen",
    "to bother",
    "phrase"
   ],
   [
    "op de hoogte",
    "informed",
    "phrase"
   ],
   [
    "baseert",
    "bases",
    "v"
   ]
  ],
  "grammar": {
   "title": "u and je in disputes, apologies and questions",
   "summary": "The same message changes pronoun with the listener: U verdraait mijn woorden. to an official and Je verdraait mijn woorden. to a friend.",
   "body": [
    "At C1 the register contrast is tested when the tone becomes sharp. The sentence **U verdraait mijn woorden.** and the sentence **Je verdraait mijn woorden.** say the same thing; only the pronoun shows whom you are addressing. An official, a client or a stranger gets **u**, a friend gets **je**, and the verb follows: **verdraait** is the same form for both.",
    "In a dispute the formal speaker keeps u and also uses neutral, factual questions and statements: **Waarop baseert u deze aanname?** and **De bewijslast ligt bij u.** Forms ask for information with u in the same way: **Wat is uw burgerlijke staat?** and **Schrijf alstublieft hier uw geboortedatum.** Note **uw** and **alstublieft** in these sentences.",
    "Apologies and thanks keep the contrast. A formal apology is **Ik hoop dat ik niets misdaan heb om u van streek te maken.** and among friends it is **Het spijt me dat ik je zo lang heb laten wachten.** Thanks follow the same split: **Nogmaals bedankt voor uw hulp.** and **Bedankt voor uw eerlijkheid.** to someone addressed as u, against **Zij waardeert je hulp.** with je.",
    "A written notice also uses u: **U zult te zijner tijd op de hoogte worden gebracht.** The old fixed phrase te zijner tijd appears here in an official message addressed to u. When one task has two listeners, change the pronoun with the listener, as in **Ik realiseer me dat u graag de details wilt afwerken.** for a client."
   ],
   "ex": [
    [
     "U verdraait mijn woorden.",
     "You're twisting my words."
    ],
    [
     "Je verdraait mijn woorden.",
     "You're twisting my words."
    ],
    [
     "Waarop baseert u deze aanname?",
     "What do you base this assumption on?"
    ],
    [
     "De bewijslast ligt bij u.",
     "The burden of proof is on you."
    ],
    [
     "Ik hoop dat ik niets misdaan heb om u van streek te maken.",
     "I hope I didn't do anything to upset you."
    ],
    [
     "Het spijt me dat ik je zo lang heb laten wachten.",
     "I am sorry to have kept you waiting so long."
    ]
   ],
   "drills": [
    [
     "To an official you do not know: You're twisting my words.",
     [
      "U verdraait mijn woorden."
     ]
    ],
    [
     "To a friend: You're twisting my words.",
     [
      "Je verdraait mijn woorden."
     ]
    ],
    [
     "To a manager you address as u: What do you base this assumption on?",
     [
      "Waarop baseert u deze aanname?"
     ]
    ],
    [
     "To a stranger at a desk: The burden of proof is on you.",
     [
      "De bewijslast ligt bij u."
     ]
    ],
    [
     "To a client: I hope I didn't do anything to upset you.",
     [
      "Ik hoop dat ik niets misdaan heb om u van streek te maken."
     ]
    ],
    [
     "To a friend: I am sorry to have kept you waiting so long.",
     [
      "Het spijt me dat ik je zo lang heb laten wachten."
     ]
    ]
   ],
   "mistake": [
    "Wat is je burgerlijke staat?",
    "Wat is uw burgerlijke staat?",
    "On an official form or from an official, the possessive is uw. Je would be the informal form."
   ]
  },
  "dialogue": {
   "title": "Een geschil op kantoor",
   "lines": [
    [
     "A",
     "U verdraait mijn woorden.",
     "You're twisting my words."
    ],
    [
     "B",
     "Waarop baseert u deze aanname?",
     "What do you base this assumption on?"
    ],
    [
     "A",
     "De bewijslast ligt bij u.",
     "The burden of proof is on you."
    ],
    [
     "B",
     "Ik hoop dat ik niets misdaan heb om u van streek te maken.",
     "I hope I didn't do anything to upset you."
    ],
    [
     "A",
     "Nogmaals bedankt voor uw hulp.",
     "Thank you again for your help."
    ],
    [
     "B",
     "Het spijt me dat ik je zo lang heb laten wachten.",
     "I am sorry to have kept you waiting so long."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun do A and B use for each other in the first five lines?",
     "a": [
      "u",
      "the polite u"
     ]
    },
    {
     "q": "Which pronoun does B use in the last line?",
     "a": [
      "je",
      "the informal je"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a dispute with an insurance clerk you do not know, who has made a claim about you without proof. Ask politely on what the clerk bases that assumption.",
    "criteria": [
     "Uses u with the clerk",
     "Asks what the assumption is based on (baseert)",
     "Uses the word aanname"
    ],
    "model": [
     "Waarop baseert u deze aanname?",
     "What do you base this assumption on?"
    ],
    "evidence": [
     "Waarop baseert u deze aanname?",
     "What do you base this assumption on?"
    ]
   },
   {
    "prompt": "An official you do not know has repeated your statement wrongly. Tell the official, formally, that your words are being twisted.",
    "criteria": [
     "Uses u, not je",
     "Uses verdraait",
     "Keeps mijn woorden as the object"
    ],
    "model": [
     "U verdraait mijn woorden.",
     "You're twisting my words."
    ],
    "evidence": [
     "U verdraait mijn woorden.",
     "You're twisting my words."
    ]
   },
   {
    "prompt": "A close friend has just repeated your statement wrongly in a chat. Tell your friend in the informal register that your words are being twisted.",
    "criteria": [
     "Uses je, not u",
     "Uses verdraait",
     "Keeps mijn woorden as the object"
    ],
    "model": [
     "Je verdraait mijn woorden.",
     "You're twisting my words."
    ],
    "evidence": [
     "Je verdraait mijn woorden.",
     "You're twisting my words."
    ]
   },
   {
    "prompt": "After a meeting you first tell a client, whom you address as u, that you hope you did not upset them, and then you tell your friend, who waited a long time, that you are sorry. Do both in one answer.",
    "criteria": [
     "Uses u with the client",
     "Uses je with the friend",
     "Changes register between the two sentences"
    ],
    "model": [
     "Ik hoop dat ik niets misdaan heb om u van streek te maken. Het spijt me dat ik je zo lang heb laten wachten.",
     "I hope I didn't do anything to upset you. I am sorry to have kept you waiting so long."
    ],
    "evidence": [
     "Ik hoop dat ik niets misdaan heb om u van streek te maken.",
     "I hope I didn't do anything to upset you."
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Mediating register: the same message to u and to je in letters and talk",
  "goal": "Move one kind of message between u / uw and je within a single task, in letters, requests, questions and thanks.",
  "can": [
   "I can tell a client Ik heb zojuist uw brief ontvangen. and a colleague Ik heb je planning hier liggen.",
   "I can ask a stranger Zou u zo aardig willen zijn het zout door te geven? and a friend Mag ik je een indiscrete vraag stellen?",
   "I can thank a friend with Ik wil je hartelijk danken voor je bijzondere hulp. and then address a client with u in the same answer."
  ],
  "words": [
   [
    "zojuist",
    "just now",
    "adv"
   ],
   [
    "ontvangen",
    "to receive",
    "v"
   ],
   [
    "indiscrete",
    "indiscreet",
    "adj"
   ],
   [
    "bijzondere",
    "special",
    "adj"
   ],
   [
    "aardig",
    "kind",
    "adj"
   ],
   [
    "planning",
    "schedule",
    "n"
   ],
   [
    "citeren",
    "to quote",
    "v"
   ],
   [
    "danken",
    "to thank",
    "v"
   ],
   [
    "vergezellen",
    "to accompany",
    "v"
   ],
   [
    "geklaag",
    "complaining",
    "n"
   ],
   [
    "gum",
    "eraser",
    "n"
   ],
   [
    "doorgeven",
    "to pass on",
    "v"
   ],
   [
    "brief",
    "letter",
    "n"
   ],
   [
    "vraag",
    "question",
    "n"
   ]
  ],
  "grammar": {
   "title": "Mediating between u and je in one task",
   "summary": "One speaker can address a client with uw, as in Ik heb zojuist uw brief ontvangen., and a friend with je, as in Ik heb je planning hier liggen.",
   "body": [
    "The course has taught the contrast between **u / uw** and **je** at A2, B2 and C1. The C2 skill is mediation: you serve two listeners in one task and keep each of them in their own register. A client who wrote a letter gets **Ik heb zojuist uw brief ontvangen.** A colleague gets the same kind of statement as **Ik heb je planning hier liggen.** Only the possessive changes, **uw** against **je**.",
    "Requests show the same split. To a stranger the polite wording is **Zou u zo aardig willen zijn het zout door te geven?** and to a friend it is **Mag ik je een indiscrete vraag stellen?** or **Mag ik je gum even lenen?** The u sentence uses a long, softened construction with zou; the je sentences are direct with mag ik.",
    "Thanks can be warm and still informal: **Ik wil je hartelijk danken voor je bijzondere hulp.** keeps je twice. Permission follows the pronoun as well: **Je mag me citeren.** is addressed to a friend, and the u counterpart in the corpus is **Mijn naam is William, maar u mag me Bill noemen.**",
    "When you mediate, finish one listener before turning to the next, and change pronoun and possessive together, as in the situations below. The words in a sentence such as **Ik heb je planning hier liggen.** do not change when addressed to a client except for **je** becoming **uw**; do not mix je with uw in one clause."
   ],
   "ex": [
    [
     "Ik heb zojuist uw brief ontvangen.",
     "I just received your letter."
    ],
    [
     "Ik heb je planning hier liggen.",
     "I have your schedule here."
    ],
    [
     "Zou u zo aardig willen zijn het zout door te geven?",
     "Would you be kind enough to pass the salt?"
    ],
    [
     "Mag ik je een indiscrete vraag stellen?",
     "May I ask you an indiscreet question?"
    ],
    [
     "Ik wil je hartelijk danken voor je bijzondere hulp.",
     "I would like to thank you very much for your special support."
    ],
    [
     "Je mag me citeren.",
     "You may quote me."
    ]
   ],
   "drills": [
    [
     "To a client you do not know: I just received your letter.",
     [
      "Ik heb zojuist uw brief ontvangen."
     ]
    ],
    [
     "To a colleague you call je: I have your schedule here.",
     [
      "Ik heb je planning hier liggen."
     ]
    ],
    [
     "To a stranger at dinner: Would you be kind enough to pass the salt?",
     [
      "Zou u zo aardig willen zijn het zout door te geven?"
     ]
    ],
    [
     "To a friend: May I ask you an indiscreet question?",
     [
      "Mag ik je een indiscrete vraag stellen?"
     ]
    ],
    [
     "To a friend: I would like to thank you very much for your special support.",
     [
      "Ik wil je hartelijk danken voor je bijzondere hulp."
     ]
    ]
   ],
   "mistake": [
    "Ik heb zojuist je brief ontvangen.",
    "Ik heb zojuist uw brief ontvangen.",
    "To a client you address as u, the possessive is uw. Je belongs to a friend."
   ]
  },
  "dialogue": {
   "title": "Een brief en een gunst",
   "lines": [
    [
     "A",
     "Ik heb zojuist uw brief ontvangen.",
     "I just received your letter."
    ],
    [
     "B",
     "Zou u zo aardig willen zijn het zout door te geven?",
     "Would you be kind enough to pass the salt?"
    ],
    [
     "A",
     "Mag ik je een indiscrete vraag stellen?",
     "May I ask you an indiscreet question?"
    ],
    [
     "B",
     "Je mag me citeren.",
     "You may quote me."
    ],
    [
     "A",
     "Ik wil je hartelijk danken voor je bijzondere hulp.",
     "I would like to thank you very much for your special support."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun appears in B's request in line 2?",
     "a": [
      "u",
      "the polite u"
     ]
    },
    {
     "q": "Which pronoun appears in A's question in line 3?",
     "a": [
      "je",
      "the informal je"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A client you do not know has sent you a letter, and you meet them in person. Tell them politely that you have just received it.",
    "criteria": [
     "Uses uw, not je, for the client's letter",
     "Says zojuist",
     "Uses ontvangen"
    ],
    "model": [
     "Ik heb zojuist uw brief ontvangen.",
     "I just received your letter."
    ],
    "evidence": [
     "Ik heb zojuist uw brief ontvangen.",
     "I just received your letter."
    ]
   },
   {
    "prompt": "At a formal dinner a stranger sits next to the salt. Ask them to pass it with the polite, softened form.",
    "criteria": [
     "Uses zou u",
     "Uses aardig willen zijn",
     "Asks for het zout"
    ],
    "model": [
     "Zou u zo aardig willen zijn het zout door te geven?",
     "Would you be kind enough to pass the salt?"
    ],
    "evidence": [
     "Zou u zo aardig willen zijn het zout door te geven?",
     "Would you be kind enough to pass the salt?"
    ]
   },
   {
    "prompt": "You want to ask a close friend something very personal. Ask for permission to put an indiscreet question, informally.",
    "criteria": [
     "Uses je, not u",
     "Starts with mag ik",
     "Uses indiscrete vraag"
    ],
    "model": [
     "Mag ik je een indiscrete vraag stellen?",
     "May I ask you an indiscreet question?"
    ],
    "evidence": [
     "Mag ik je een indiscrete vraag stellen?",
     "May I ask you an indiscreet question?"
    ]
   },
   {
    "prompt": "First thank the friend who helped you, informally and warmly. Then tell the client, whom you address as u, that you have just received their letter. Do both in one answer.",
    "criteria": [
     "Uses je with the friend",
     "Uses uw with the client",
     "Changes register between the two sentences"
    ],
    "model": [
     "Ik wil je hartelijk danken voor je bijzondere hulp. Ik heb zojuist uw brief ontvangen.",
     "I would like to thank you very much for your special support. I just received your letter."
    ],
    "evidence": [
     "Ik heb zojuist uw brief ontvangen.",
     "I just received your letter."
    ]
   }
  ]
 }
]);
