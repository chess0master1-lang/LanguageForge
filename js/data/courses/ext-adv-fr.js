import { advBlock } from './_adv.js';

// French B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FR = advBlock('fr', 33, [
 {
  "level": "B1",
  "title": "Si tu te dépêches… Real conditions",
  "goal": "Say what happens, or what to do, if a real condition is met, using si with the present tense, and ask whether something is the case.",
  "can": [
   "Build a real condition with si + present and a present, future or imperative result: Mange si tu as faim",
   "Ask an indirect yes/no question with si: Je vais voir s'il est là",
   "Ask What if…? with Et si: Et si elle dit non ?"
  ],
  "words": [
   [
    "si",
    "if, whether",
    "conj"
   ],
   [
    "se dépêcher",
    "to hurry",
    "v"
   ],
   [
    "disponible",
    "available",
    "adj"
   ],
   [
    "en retard",
    "late",
    "phrase"
   ],
   [
    "sans",
    "without",
    "prep"
   ],
   [
    "commencer",
    "to start, to begin",
    "v"
   ],
   [
    "avoir faim",
    "to be hungry",
    "phrase"
   ],
   [
    "trouver",
    "to find",
    "v"
   ],
   [
    "mort",
    "dead",
    "adj"
   ],
   [
    "essayer",
    "to try",
    "v"
   ],
   [
    "seul",
    "alone, single",
    "adj"
   ],
   [
    "un groupe",
    "a group",
    "n"
   ],
   [
    "le tarif",
    "the rate, the price",
    "n"
   ],
   [
    "ignorer",
    "to not know",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions: si + present",
   "summary": "A real condition takes si + the present tense, and the result can be present, future or an order: Mange si tu as faim (Eat if you're hungry).",
   "body": [
    "French marks a real, open condition with **si** followed by the present tense, even when the whole situation points to the future. The result clause often stays in the present too: **S'ils nous trouvent, nous sommes morts** (If they find us, we're dead). Note that **si** drops its vowel before **il** and **ils** (**s'il**, **s'ils**) but never before **elle** or **elles**: **Si elles nous trouvent, nous sommes morts**.",
    "The result can be an order. The imperative sits in the main clause and the **si** clause gives the condition: **Mange si tu as faim** (to a friend) or **Mangez si vous avez faim** (to several people or politely). The condition can come first or second; when it comes first it is set off by a comma, as in **S'il est en retard, on peut commencer la réunion sans lui** (If he's late, it's OK to start the meeting without him).",
    "When the result is a possibility rather than a certainty, French keeps a present-tense statement or **pouvoir**: **Des tickets sont toujours disponibles si tu te dépêches** (Tickets are still available if you hurry). The longer travel advice **si vous êtes seul ou avec un seul ami, essayez de rencontrer d'autres personnes et de former un groupe de quatre à six personnes pour obtenir un meilleur tarif par personne** shows the same present-tense condition with an imperative result.",
    "**Si** also introduces an indirect yes/no question after verbs of knowing or finding out: **Je ne sais pas si je peux le faire** and **J'ignore si je peux le faire** (I don't know if I can do it), **Je vais voir s'il est là** (I'll see if he is in). Here **si** means \"whether\", and the verb after it stays in the tense of the direct question.",
    "A lone **Et si … ?** asks \"What if…?\": **Et si elle dit non ?** (What if she says no?). WALS records that French keeps SVO order and marks yes/no questions with a particle rather than by moving words around; the **si** clause likewise keeps the plain subject-verb order of a statement."
   ],
   "ex": [
    [
     "Mange si tu as faim.",
     "Eat if you're hungry."
    ],
    [
     "S'ils nous trouvent, nous sommes morts.",
     "If they find us, we're dead."
    ],
    [
     "S'il est en retard, on peut commencer la réunion sans lui.",
     "If he's late, it's OK to start the meeting without him."
    ],
    [
     "Des tickets sont toujours disponibles si tu te dépêches.",
     "Tickets are still available if you hurry."
    ],
    [
     "Je vais voir s'il est là.",
     "I'll see if he is in."
    ],
    [
     "Et si elle dit non ?",
     "What if she says no?"
    ]
   ],
   "drills": [
    [
     "Say in French: Eat if you're hungry (to a friend).",
     [
      "Mange si tu as faim."
     ]
    ],
    [
     "Say in French: If they find us, we're dead (they = ils).",
     [
      "S'ils nous trouvent, nous sommes morts."
     ]
    ],
    [
     "Say in French: I'll see if he is in.",
     [
      "Je vais voir s'il est là."
     ]
    ],
    [
     "Say in French: What if she says no?",
     [
      "Et si elle dit non ?"
     ]
    ],
    [
     "Say in French: I don't know if I can do it.",
     [
      "Je ne sais pas si je peux le faire.",
      "J'ignore si je peux le faire."
     ]
    ],
    [
     "Say in French: Tickets are still available if you hurry (to a friend).",
     [
      "Des tickets sont toujours disponibles si tu te dépêches."
     ]
    ]
   ],
   "mistake": [
    "Si il est en retard, on peut commencer la réunion sans lui.",
    "S'il est en retard, on peut commencer la réunion sans lui.",
    "Si loses its vowel before il and ils: s'il, s'ils. The attested sentence is S'il est en retard, on peut commencer la réunion sans lui."
   ]
  },
  "dialogue": {
   "title": "Avant la réunion",
   "lines": [
    [
     "A",
     "Tom arrivera bientôt ?",
     "Will Tom be arriving soon?"
    ],
    [
     "B",
     "Je vais voir s'il est là.",
     "I'll see if he is in."
    ],
    [
     "A",
     "S'il est en retard, on peut commencer la réunion sans lui.",
     "If he's late, we can start the meeting without him."
    ],
    [
     "B",
     "D'accord. Et si la patronne dit non ?",
     "OK. What if the boss says no?"
    ],
    [
     "A",
     "Je ne sais pas si je peux le faire. J'attends un appel très important.",
     "I don't know if I can do it. I'm waiting for a very important call."
    ],
    [
     "B",
     "Mange si tu as faim, nous avons le temps.",
     "Eat if you're hungry, we have time."
    ],
    [
     "A",
     "Je suis quasiment prêt.",
     "I'm about ready."
    ],
    [
     "B",
     "Si tu te dépêches, on commence à dix heures.",
     "If you hurry, we start at ten."
    ]
   ],
   "qs": [
    {
     "q": "What will B do first?",
     "a": [
      "See if Tom is in",
      "Check whether Tom is there"
     ]
    },
    {
     "q": "What does A suggest if Tom is late?",
     "a": [
      "Start the meeting without him"
     ]
    },
    {
     "q": "Why is A unsure about starting?",
     "a": [
      "A is waiting for a very important call"
     ]
    }
   ]
  },
  "text": {
   "title": "Un message pour Tom",
   "kind": "Letter",
   "paras": [
    [
     "Tom, j'écris ce message parce que j'attends un appel très important. Si tu arrives avant moi, commence la réunion sans moi. Je ne sais pas si je peux arriver à l'heure.",
     "Tom, I'm writing this message because I'm waiting for a very important call. If you arrive before me, start the meeting without me. I don't know if I can arrive on time."
    ],
    [
     "Pour le voyage, les visites sont moins chères pour les grands groupes. Si vous êtes seul ou avec un seul ami, essayez de rencontrer d'autres personnes et de former un groupe de quatre à six personnes pour obtenir un meilleur tarif par personne.",
     "For the trip, tours are cheaper for large groups. If you are by yourself or with just one friend, try to meet other people and form a group of four to six for a better per-person rate."
    ],
    [
     "Et si Marie dit non ? Je vais voir si elle est là ce soir. Des tickets sont toujours disponibles si tu te dépêches. Je me réjouis de vous revoir bientôt.",
     "What if Marie says no? I'll see if she is in tonight. Tickets are still available if you hurry. I look forward to seeing you all again soon."
    ]
   ],
   "qs": [
    {
     "q": "Why is the writer unsure of arriving on time?",
     "a": [
      "They are waiting for a very important call",
      "An important phone call"
     ]
    },
    {
     "q": "What should Tom do if he arrives first?",
     "a": [
      "Start the meeting without the writer"
     ]
    },
    {
     "q": "What is the advice for someone travelling alone?",
     "a": [
      "Meet other people and form a group of four to six",
      "Form a group to get a better rate"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (80–150 words) to a friend who may be late for an outing: say what you will do if they are late, what they should do if they are hungry, mention that tickets are still available if they hurry, and ask what happens if a third person says no.",
   "sub": "A good answer uses si + present at least three times, with a present, an imperative and a future result, keeps s'il / s'ils before il and ils, and includes one indirect question with si (je ne sais pas si…).",
   "use": [
    "en retard",
    "disponible",
    "sans"
   ],
   "model": [
    "Salut Marie ! Le concert commence à huit heures. Si tu es en retard, on entrera sans toi, mais je te garderai une place. Si tu as faim, mange quelque chose avant de venir. Des tickets sont toujours disponibles si tu te dépêches. Je ne sais pas si Tom peut venir : il travaille souvent le samedi. Et s'il dit non ? Si tu veux, on peut inviter ta sœur. Après le concert, nous irons boire un verre près de la gare. À ce soir !",
    "Every condition is si + present; the results move from a future (on entrera) to an imperative (mange) to a present, and je ne sais pas si and et s'il … ? show si as whether and as What if."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ça doit être la grippe : deduction and speculation",
  "goal": "Draw conclusions from evidence and speculate about what is probably true, using devoir + infinitive, peut-être, probablement and je suppose que.",
  "can": [
   "Deduce with devoir + infinitive: Ça doit être la grippe",
   "Speculate with peut-être, after the verb or with inversion: Il viendra peut-être, Peut-être viendra-t-il",
   "Grade likelihood with probablement, plus ou moins, pas nécessairement and je suppose que"
  ],
  "words": [
   [
    "peut-être",
    "perhaps, maybe",
    "adv"
   ],
   [
    "probablement",
    "probably",
    "adv"
   ],
   [
    "supposer",
    "to suppose, to assume",
    "v"
   ],
   [
    "plus ou moins",
    "more or less",
    "phrase"
   ],
   [
    "la grippe",
    "the flu",
    "n"
   ],
   [
    "avoir tort",
    "to be wrong",
    "phrase"
   ],
   [
    "mentir",
    "to lie",
    "v"
   ],
   [
    "nécessairement",
    "necessarily",
    "adv"
   ],
   [
    "saoul",
    "drunk",
    "adj"
   ],
   [
    "vrai",
    "true",
    "adj"
   ],
   [
    "refuser",
    "to refuse, to decline",
    "v"
   ],
   [
    "disposer de",
    "to have at one's disposal",
    "v"
   ],
   [
    "malade",
    "ill, sick",
    "adj"
   ],
   [
    "l'offre",
    "the offer",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: devoir, peut-être, probablement",
   "summary": "To deduce, French uses devoir + infinitive, Ça doit être la grippe (It must be the flu); to speculate, it adds peut-être or probablement.",
   "body": [
    "When the evidence leads you to a conclusion, use **devoir** in the present followed by an infinitive: **Ça doit être la grippe** (It must be the flu), **Ça doit être ici** (It must be here). The verb does not express obligation here; nobody is forced to be ill. The speaker is reasoning from symptoms, and the infinitive **être** carries the actual claim.",
    "For a weaker guess, add the adverb **peut-être**. In everyday speech it follows the verb: **Il viendra peut-être** (Perhaps he will come). In a negative sentence it sits between the verb and **pas**: **Tu n'as peut-être pas tort** (You may have a point). A sentence can also open with **peut-être que** and continue with normal word order: **Peut-être que vous n'aurez pas à le faire** (Perhaps you won't have to do that).",
    "In careful or written French, a bare **peut-être** at the head of the sentence triggers inversion of subject pronoun and verb: **Peut-être viendra-t-il** (Perhaps he will come), **Peut-être devrions-nous parler** (Maybe we should talk). The **-t-** in **viendra-t-il** is inserted between the two vowels for pronunciation, exactly as in a question.",
    "**Probablement** states what you consider likely: **Cela est probablement vrai** (That's probably true), **Je vais probablement refuser** (I'll probably refuse). It can also trail the sentence as an afterthought: **L'une d'elles ment, probablement** (One of them is probably lying).",
    "Other hedges let you grade a deduction. **Je suppose que vous disposez d'un plan** (I'm assuming you have a plan) marks the conclusion as an assumption; **Il est plus ou moins saoul** (He is more or less drunk) softens a judgement; **Ce n'est pas nécessairement une mauvaise chose** (That's not necessarily a bad thing) denies that a conclusion follows."
   ],
   "ex": [
    [
     "Ça doit être la grippe.",
     "It must be the flu."
    ],
    [
     "Il viendra peut-être.",
     "Perhaps he will come."
    ],
    [
     "Peut-être viendra-t-il.",
     "Perhaps he will come."
    ],
    [
     "Tu n'as peut-être pas tort.",
     "You may have a point."
    ],
    [
     "Cela est probablement vrai.",
     "That's probably true."
    ],
    [
     "Je suppose que vous disposez d'un plan.",
     "I'm assuming you have a plan."
    ]
   ],
   "drills": [
    [
     "Say in French: It must be the flu.",
     [
      "Ça doit être la grippe."
     ]
    ],
    [
     "Say in French: Perhaps he will come (adverb after the verb, or inversion).",
     [
      "Il viendra peut-être.",
      "Peut-être viendra-t-il."
     ]
    ],
    [
     "Say in French: That's probably true.",
     [
      "Cela est probablement vrai."
     ]
    ],
    [
     "Say in French: You may have a point (literally: you are perhaps not wrong, to a friend).",
     [
      "Tu n'as peut-être pas tort."
     ]
    ],
    [
     "Say in French: I'm assuming you have a plan (formal you).",
     [
      "Je suppose que vous disposez d'un plan."
     ]
    ],
    [
     "Say in French: Maybe we should talk (with inversion).",
     [
      "Peut-être devrions-nous parler."
     ]
    ]
   ],
   "mistake": [
    "Peut-être il viendra.",
    "Peut-être viendra-t-il.",
    "When a bare peut-être opens the sentence, subject and verb invert (Peut-être viendra-t-il); the non-inverted order needs peut-être que, as in Peut-être que vous n'aurez pas à le faire."
   ]
  },
  "dialogue": {
   "title": "Tom n'est pas là",
   "lines": [
    [
     "A",
     "Tom n'est pas là. Il est peut-être malade.",
     "Tom isn't here. Perhaps he's ill."
    ],
    [
     "B",
     "Ça doit être la grippe. Il avait l'air fatigué hier.",
     "It must be the flu. He looked tired yesterday."
    ],
    [
     "A",
     "Tu n'as peut-être pas tort. Peut-être viendra-t-il cet après-midi.",
     "You may have a point. Perhaps he will come this afternoon."
    ],
    [
     "B",
     "Je suppose que vous disposez d'un plan sans lui ?",
     "I'm assuming you have a plan without him?"
    ],
    [
     "A",
     "Plus ou moins. Je vais probablement refuser l'offre sans son avis.",
     "More or less. I'll probably decline the offer without his opinion."
    ],
    [
     "B",
     "Ce n'est pas nécessairement une mauvaise chose. Peut-être devrions-nous parler à la patronne.",
     "That's not necessarily a bad thing. Maybe we should talk to the boss."
    ],
    [
     "A",
     "Cela est probablement vrai. Je vais voir si elle est là.",
     "That's probably true. I'll see if she is in."
    ]
   ],
   "qs": [
    {
     "q": "What does B think is wrong with Tom?",
     "a": [
      "The flu",
      "He has the flu"
     ]
    },
    {
     "q": "What does A say they will probably do?",
     "a": [
      "Refuse the offer",
      "Decline the offer"
     ]
    },
    {
     "q": "Who does B suggest talking to?",
     "a": [
      "The boss"
     ]
    }
   ]
  },
  "text": {
   "title": "Encore en fuite",
   "kind": "Article",
   "paras": [
    [
     "Le prisonnier qui s'est échappé il y a deux jours est encore en fuite. La police suppose qu'il est toujours dans la ville. Ça doit être difficile de sortir sans argent.",
     "The prisoner who escaped two days ago is still at large. The police assume he is still in the city. It must be hard to get out without money."
    ],
    [
     "Il a peut-être des amis ici. Peut-être est-il déjà loin. Cela est probablement vrai, mais personne ne le sait.",
     "Perhaps he has friends here. Perhaps he is already far away. That's probably true, but nobody knows."
    ],
    [
     "L'une d'elles ment, probablement : sa sœur dit qu'elle ne l'a pas vu, mais sa mère n'est pas d'accord. Ce n'est pas nécessairement une mauvaise chose pour la police.",
     "One of them is probably lying: his sister says she hasn't seen him, but his mother disagrees. That's not necessarily a bad thing for the police."
    ]
   ],
   "qs": [
    {
     "q": "When did the prisoner escape?",
     "a": [
      "Two days ago"
     ]
    },
    {
     "q": "What do the police assume?",
     "a": [
      "That he is still in the city"
     ]
    },
    {
     "q": "Who do the two women disagree about?",
     "a": [
      "Whether the sister has seen him",
      "The prisoner"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague has not come to work and has not called. Write 80–150 words speculating about what happened, moving from a firm deduction (devoir + infinitive) to weaker guesses (peut-être, probablement) and one assumption (je suppose que).",
   "sub": "A good answer uses devoir + infinitive once, peut-être both after the verb and with inversion, probablement, plus ou moins and je suppose que, and ends with pas nécessairement.",
   "use": [
    "peut-être",
    "probablement",
    "plus ou moins"
   ],
   "model": [
    "Il est dix heures et Tom n'est toujours pas au bureau. Il n'a même pas appelé. Ça doit être la grippe : il avait l'air fatigué hier. Il a peut-être éteint son téléphone pour dormir. Peut-être devrions-nous parler à la patronne. Je suppose qu'elle a un plan. Elle le connaît bien. S'il n'arrive pas avant onze heures, je vais probablement commencer la réunion sans lui ; nous sommes plus ou moins prêts. Son absence est gênante, mais ce n'est pas nécessairement une catastrophe.",
    "Moves from a firm deduction with devoir to softer guesses, uses peut-être in both positions, and closes with a graded judgement."
   ]
  }
 },
 {
  "level": "C1",
  "title": "En un sens… Hedging and stance",
  "goal": "Qualify a claim, attribute it to others without endorsing it, and signal how far you stand behind it, with il semble que, prétendument, en un sens and avoir l'air.",
  "can": [
   "Hedge a claim with il semble que + subjunctive: Il semble qu'il connaisse la vérité",
   "Attribute a claim without endorsing it: Elle l'a prétendument tué",
   "Concede partially with en un sens, dans un certain sens, and contrast appearance and reality with sembler … mais en vérité"
  ],
  "words": [
   [
    "il semble que",
    "it seems that",
    "phrase"
   ],
   [
    "prétendument",
    "allegedly",
    "adv"
   ],
   [
    "en un sens",
    "in a sense",
    "phrase"
   ],
   [
    "dans un certain sens",
    "in a certain sense",
    "phrase"
   ],
   [
    "avoir l'air",
    "to seem, to look",
    "phrase"
   ],
   [
    "sembler",
    "to seem",
    "v"
   ],
   [
    "la vérité",
    "the truth",
    "n"
   ],
   [
    "avoir raison",
    "to be right",
    "phrase"
   ],
   [
    "réservé",
    "reserved",
    "adj"
   ],
   [
    "en vérité",
    "in truth, actually",
    "phrase"
   ],
   [
    "assez",
    "fairly, enough",
    "adv"
   ],
   [
    "la volonté",
    "the will",
    "n"
   ],
   [
    "partial",
    "biased",
    "adj"
   ],
   [
    "croire",
    "to believe",
    "v"
   ]
  ],
  "grammar": {
   "title": "Hedging, stance and degrees of certainty",
   "summary": "French softens a claim with il semble que + subjunctive, as in Il semble qu'il connaisse la vérité (It seems that he knows the truth).",
   "body": [
    "The most formal hedge is impersonal **il semble que**, which takes the subjunctive: **Il semble qu'il connaisse la vérité** (It seems that he knows the truth). The subjunctive **connaisse** signals that the speaker presents the knowledge as an impression, not a fact. With a personal subject, **sembler** takes an adjective and no subjunctive is involved: **Elle semble réservée** (She seems reserved).",
    "**Avoir l'air** reports an appearance the speaker has judged: **Ça m'a l'air bien** (It seems fine to me). The pronoun **me** names whose impression it is. **Ça semble assez sécurisant** (It seems safe enough) adds **assez** to grade the judgement downwards: the thing is fairly safe, not certainly safe.",
    "To report an accusation you do not vouch for, French uses the adverb **prétendument**: **Elle l'a prétendument tué** (She allegedly killed him). The adverb sits between the auxiliary **a** and the participle **tué**, the same slot that **probablement** and **jamais** occupy in **Ça n'a jamais été ainsi**.",
    "Partial agreement is expressed with **en un sens** or **dans un certain sens**: **C'est vrai, en un sens** (It is true in a sense), **Dans un certain sens, vous avez raison** (In a sense, you are right). These phrases concede the point while keeping room to object, which the fuller sentence makes explicit with **mais**: **Ce que vous avez dit est vrai, en un sens, mais ça l'a mise en colère**.",
    "A claim can also be denied at the level of appearance, **Ce n'est pas ce que tu crois** (It isn't how it seems), or corrected with **en vérité**: **Elle semble réservée mais elle a en vérité une forte volonté** (She seems reserved, but she's actually strong-willed). The frame **sembler … mais … en vérité** is the standard way to set appearance against reality."
   ],
   "ex": [
    [
     "Il semble qu'il connaisse la vérité.",
     "It seems that he knows the truth."
    ],
    [
     "Elle l'a prétendument tué.",
     "She allegedly killed him."
    ],
    [
     "Ça m'a l'air bien.",
     "It seems fine to me."
    ],
    [
     "C'est vrai, en un sens.",
     "It is true in a sense."
    ],
    [
     "Dans un certain sens, vous avez raison.",
     "In a sense, you are right."
    ],
    [
     "Elle semble réservée mais elle a en vérité une forte volonté.",
     "She seems reserved, but she's actually a strong-willed person."
    ]
   ],
   "drills": [
    [
     "Say in French: It seems that he knows the truth.",
     [
      "Il semble qu'il connaisse la vérité."
     ]
    ],
    [
     "Say in French: She allegedly killed him.",
     [
      "Elle l'a prétendument tué."
     ]
    ],
    [
     "Say in French: It seems fine to me.",
     [
      "Ça m'a l'air bien."
     ]
    ],
    [
     "Say in French: In a sense, you are right (formal you, hedge first).",
     [
      "Dans un certain sens, vous avez raison."
     ]
    ],
    [
     "Say in French: It is true in a sense (hedge at the end).",
     [
      "C'est vrai, en un sens."
     ]
    ],
    [
     "Say in French: It isn't how it seems (literally: it is not what you believe, to a friend).",
     [
      "Ce n'est pas ce que tu crois."
     ]
    ]
   ],
   "mistake": [
    "Il semble qu'il connaît la vérité.",
    "Il semble qu'il connaisse la vérité.",
    "Impersonal il semble que takes the subjunctive (connaisse); a personal subject with sembler takes an adjective instead, as in Elle semble réservée."
   ]
  },
  "dialogue": {
   "title": "Une étude partiale",
   "lines": [
    [
     "A",
     "Tu as lu l'étude ? Ça m'a l'air bien.",
     "Have you read the study? It seems fine to me."
    ],
    [
     "B",
     "L'étude est partiale. Il semble que l'auteur connaisse déjà la réponse.",
     "The study is biased. It seems that the author already knows the answer."
    ],
    [
     "A",
     "C'est vrai, en un sens. Mais les chiffres sont justes.",
     "It is true in a sense. But the figures are right."
    ],
    [
     "B",
     "Dans un certain sens, tu as raison. Et l'auteur a prétendument reçu de l'argent de l'entreprise.",
     "In a sense, you are right. And the author allegedly received money from the company."
    ],
    [
     "A",
     "Ce n'est pas ce que tu crois. Elle semble réservée mais elle a en vérité une forte volonté.",
     "It isn't how it seems. She seems reserved, but she actually has a strong will."
    ],
    [
     "B",
     "Ça semble assez sécurisant, alors ?",
     "It seems safe enough, then?"
    ],
    [
     "A",
     "Il semble qu'elle dise la vérité, mais je ne suis pas sûr.",
     "It seems that she is telling the truth, but I'm not sure."
    ]
   ],
   "qs": [
    {
     "q": "Why does B call the study biased?",
     "a": [
      "The author seems to know the answer already",
      "The author allegedly received money from the company"
     ]
    },
    {
     "q": "How does A describe the author?",
     "a": [
      "Reserved but strong-willed",
      "She seems reserved but has a strong will"
     ]
    }
   ]
  },
  "text": {
   "title": "Ce que l'on dit de Schubert",
   "kind": "Opinion",
   "paras": [
    [
     "Schubert fut peu connu de son vivant. Il semble qu'il ait écrit ses meilleures œuvres sans argent et sans public.",
     "Schubert was little known in his lifetime. It seems that he wrote his best works without money and without an audience."
    ],
    [
     "Ses amis le disent réservé. C'est vrai, en un sens, mais il avait en vérité une forte volonté.",
     "His friends say he was reserved. It is true in a sense, but he actually had a strong will."
    ],
    [
     "L'étude récente sur sa vie est partiale, prétendument écrite pour vendre des livres. Dans un certain sens, les critiques ont raison : ce n'est pas ce que l'on croit.",
     "The recent study of his life is biased, allegedly written to sell books. In a sense, the critics are right: it isn't what people think."
    ]
   ],
   "qs": [
    {
     "q": "How well known was Schubert in his lifetime?",
     "a": [
      "Little known",
      "Not well known"
     ]
    },
    {
     "q": "What is the recent study allegedly written for?",
     "a": [
      "To sell books"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words reviewing a study or article you distrust: say what it seems to show, what it allegedly claims, where it is right in a sense, and where appearance differs from reality.",
   "sub": "A good answer uses il semble que + subjunctive, prétendument between auxiliary and participle, en un sens or dans un certain sens followed by mais, and the frame sembler … mais en vérité.",
   "use": [
    "prétendument",
    "en un sens",
    "la vérité"
   ],
   "model": [
    "À première vue, cette étude sur le chocolat est convaincante. Elle a prétendument prouvé que deux carrés par jour rendent plus heureux. Les chiffres ont l'air justes et, en un sens, ils le sont, mais il semble que l'auteur connaisse la réponse avant de poser la question. Il n'a interrogé que quarante personnes, qui aimaient toutes le chocolat. De plus, la recherche aurait été payée par un fabricant, et l'article n'en dit pas un mot. Dans un certain sens, l'auteur a raison de rappeler que le plaisir compte, mais cela ne prouve rien sur la santé. Il semble chercher la vérité, mais en vérité il cherche surtout à vendre. Je ne parlerais pas de mensonge ; je dirais plutôt que l'étude est partiale.",
    "Each claim is hedged differently: prétendument between auxiliary and participle, il semble que + subjunctive, a concession with en un sens … mais, the conditional aurait été payée for an unconfirmed report, and the appearance-versus-reality frame sembler … mais en vérité."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ainsi, en outre, en fin de compte : cohesion",
  "goal": "Link sentences and paragraphs with additive and consequential connectors, and frame a sentence with phrases like en ce qui me concerne.",
  "can": [
   "Add a point with en outre, de plus and en plus de + noun",
   "Draw a consequence with ainsi, en conséquence and en fin de compte",
   "Frame and rank what you say with en ce qui me concerne, à propos de, surtout and enfin"
  ],
  "words": [
   [
    "ainsi",
    "thus, so",
    "adv"
   ],
   [
    "en outre",
    "moreover",
    "adv"
   ],
   [
    "de plus",
    "in addition",
    "adv"
   ],
   [
    "en plus de",
    "in addition to",
    "prep"
   ],
   [
    "en fin de compte",
    "ultimately, in the end",
    "phrase"
   ],
   [
    "en conséquence",
    "accordingly",
    "adv"
   ],
   [
    "en ce qui me concerne",
    "as far as I am concerned",
    "phrase"
   ],
   [
    "surtout",
    "above all",
    "adv"
   ],
   [
    "enfin",
    "finally, at last",
    "adv"
   ],
   [
    "à propos de",
    "about, regarding",
    "prep"
   ],
   [
    "une conséquence",
    "a consequence",
    "n"
   ],
   [
    "constituer",
    "to constitute, to form",
    "v"
   ],
   [
    "la source",
    "the source",
    "n"
   ],
   [
    "satisfait",
    "satisfied",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cohesion: additive and consequential connectors",
   "summary": "Sentence-initial connectors tie a paragraph together: Ainsi, le crayon était un bon ami pour beaucoup de gens (Thus, the pencil was a good friend to many people).",
   "body": [
    "**Ainsi** at the head of a sentence presents what follows as the outcome or illustration of what came before: **Ainsi, le crayon était un bon ami pour beaucoup de gens lorsqu'il est sorti** (Thus, the pencil was a good friend to many people when it came out). In administrative prose it introduces a worked case: **Ainsi, un permis d'entrée dans l'arrière-pays pour toute date de début au cours du mois de mai devient valable le 1er janvier**.",
    "To add a further point, formal French prefers **en outre** or **de plus** to a bare **et**: **En outre, une absence de réaction a de graves conséquences** (Moreover, failure to do so has serious consequences); **De plus, il y a moins de restrictions horaires** (In addition, there are fewer time restrictions). The preposition **en plus de** + noun does the same job inside the sentence: **En plus de la glace dévastatrice, les conditions météorologiques extrêmes ont entravé les efforts de sauvetage**.",
    "Consequences are drawn with **en conséquence** and rounded off with **en fin de compte** (ultimately): **Maintenant je sais ce que me réserve l'avenir et je peux agir en conséquence** (…and I can act accordingly); **troubles de la croissance, malnutrition et en fin de compte, la mort**. The colon before such a list is itself a cohesive device: **a de graves conséquences : troubles de la croissance, …**",
    "A framing phrase can limit a claim to the speaker or shift the topic. **En ce qui me concerne, je suis satisfait** (As for me, I am satisfied) restricts the judgement to the speaker. **À propos de** names the topic: **« À propos de quoi ? » « À propos de ce que Marie a fait. »** (\"About what?\" \"About what Mary did.\").",
    "The adverbs **surtout** and **enfin** rank and close. **Surtout, soyez patient** (Above all, be patient) marks the main point. **Enfin** inside the verb phrase means \"at last\": **Tom est enfin arrivé** (Tom finally arrived), **Nous sommes enfin seuls** (We're finally alone); as the first word of a paragraph it announces the last item of a list."
   ],
   "ex": [
    [
     "Ainsi, le crayon était un bon ami pour beaucoup de gens lorsqu’il est sorti.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "En outre, une absence de réaction a de graves conséquences : troubles de la croissance, malnutrition et en fin de compte, la mort.",
     "Moreover, failure to react has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "De plus, il y a moins de restrictions horaires avec la possibilité de travailler avec des horaires flexibles.",
     "In addition, there are fewer time restrictions with the possibility of flexible working hours."
    ],
    [
     "En plus de la glace dévastatrice, les conditions météorologiques extrêmes ont entravé les efforts de sauvetage.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Maintenant je sais ce que me réserve l'avenir et je peux agir en conséquence.",
     "Now I know what's in store for me and can act accordingly."
    ],
    [
     "En ce qui me concerne, je suis satisfait.",
     "As for me, I am satisfied."
    ]
   ],
   "drills": [
    [
     "Say in French: As for me, I am satisfied.",
     [
      "En ce qui me concerne, je suis satisfait."
     ]
    ],
    [
     "Say in French: Above all, be patient (formal you).",
     [
      "Surtout, soyez patient."
     ]
    ],
    [
     "Say in French: Tom finally arrived.",
     [
      "Tom est enfin arrivé."
     ]
    ],
    [
     "Say in French: Now I know what the future holds for me and I can act accordingly.",
     [
      "Maintenant je sais ce que me réserve l'avenir et je peux agir en conséquence."
     ]
    ],
    [
     "Say in French: In addition, there are fewer time restrictions (start with de plus).",
     [
      "De plus, il y a moins de restrictions horaires."
     ]
    ],
    [
     "Say in French: We're finally alone (nous, masculine).",
     [
      "Nous sommes enfin seuls."
     ]
    ]
   ],
   "mistake": [
    "En plus, une absence de réaction a de graves conséquences.",
    "En outre, une absence de réaction a de graves conséquences.",
    "In the attested formal prose the sentence-initial additive is en outre or de plus; en plus appears only as the preposition en plus de before a noun (En plus de la glace dévastatrice, …)."
   ]
  },
  "dialogue": {
   "title": "Pourquoi cette mission ?",
   "lines": [
    [
     "A",
     "Pourquoi avez-vous accepté cette mission ?",
     "Why did you accept this assignment?"
    ],
    [
     "B",
     "En ce qui me concerne, le salaire est bon. De plus, il y a moins de restrictions horaires avec la possibilité de travailler avec des horaires flexibles.",
     "As far as I am concerned, the pay is good. In addition, there are fewer time restrictions with the possibility of flexible working hours."
    ],
    [
     "A",
     "Et à propos de votre patronne ?",
     "And what about your boss?"
    ],
    [
     "B",
     "Elle semble réservée mais elle a en vérité une forte volonté. Ainsi, nous avons eu un débat très vif la semaine dernière.",
     "She seems reserved but she actually has a strong will. So we had a very vigorous debate last week."
    ],
    [
     "A",
     "En outre, vous travaillez trop ces derniers temps. N'êtes-vous donc pas fatigué ?",
     "Moreover, you work too hard these days. Aren't you tired?"
    ],
    [
     "B",
     "Surtout, soyez patient. Maintenant je sais ce que me réserve l'avenir et je peux agir en conséquence.",
     "Above all, be patient. Now I know what's in store for me and I can act accordingly."
    ],
    [
     "A",
     "En fin de compte, vous êtes satisfait ?",
     "Ultimately, are you satisfied?"
    ],
    [
     "B",
     "Oui. En ce qui me concerne, je suis satisfait.",
     "Yes. As for me, I am satisfied."
    ]
   ],
   "qs": [
    {
     "q": "Give two reasons B accepted the assignment.",
     "a": [
      "Good pay and flexible hours",
      "The salary and fewer time restrictions"
     ]
    },
    {
     "q": "What happened with the boss last week?",
     "a": [
      "A very vigorous debate",
      "They had a lively debate"
     ]
    }
   ]
  },
  "text": {
   "title": "Le tourisme en Laponie",
   "kind": "Article",
   "paras": [
    [
     "De nos jours, de nombreux Sâmes pratiquent des métiers modernes. Le tourisme constitue une importante source de revenus en Laponie, la région sâme.",
     "Today many Sámi work in modern trades. Tourism is an important source of income in Lapland, the Sámi area."
    ],
    [
     "Les visites sont moins chères pour les grands groupes. Ainsi, si vous êtes seul ou avec un seul ami, essayez de rencontrer d'autres personnes et de former un groupe de quatre à six personnes pour obtenir un meilleur tarif par personne.",
     "Tours are cheaper for large groups. So if you are by yourself or with just one friend, try to meet other people and form a group of four to six for a better per-person rate."
    ],
    [
     "En outre, les conditions météorologiques extrêmes ont parfois entravé les efforts des guides. En fin de compte, surtout, soyez patient : le nombre de visiteurs ne cesse d'augmenter.",
     "Moreover, extreme weather conditions have sometimes hampered the guides' efforts. Ultimately, above all, be patient: the number of visitors keeps on increasing."
    ]
   ],
   "qs": [
    {
     "q": "What is an important source of income in Lapland?",
     "a": [
      "Tourism"
     ]
    },
    {
     "q": "How can a solo traveller get a better rate?",
     "a": [
      "Form a group of four to six people",
      "Meet other people and form a group"
     ]
    },
    {
     "q": "What has sometimes hampered the guides?",
     "a": [
      "Extreme weather conditions"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "A déclaré le ministre : journalistic style",
  "goal": "Read and write news prose: attribution after the statement with inversion, appositive titles, lors de and quant à, après avoir été + participle, and quotation in guillemets.",
  "can": [
   "Attribute a statement after the fact with inversion: …, a déclaré le ministre présidentiel Rodrigo Arias",
   "Name people with an appositive title: Adam Cuerden, directeur de Commons, a exprimé sa frustration",
   "Frame events with lors de, quant à, après avoir été + participle and « guillemets »"
  ],
  "words": [
   [
    "déclarer",
    "to declare, to state",
    "v"
   ],
   [
    "a affirmé que",
    "claimed that, asserted that",
    "phrase"
   ],
   [
    "lors de",
    "during, at the time of",
    "prep"
   ],
   [
    "quant à",
    "as for, regarding",
    "prep"
   ],
   [
    "le ministre",
    "the minister",
    "n"
   ],
   [
    "le directeur",
    "the director",
    "n"
   ],
   [
    "exprimer",
    "to express",
    "v"
   ],
   [
    "la frustration",
    "the frustration",
    "n"
   ],
   [
    "reconnu coupable de",
    "found guilty of",
    "phrase"
   ],
   [
    "emprisonné",
    "imprisoned",
    "adj"
   ],
   [
    "la corruption",
    "corruption",
    "n"
   ],
   [
    "les autorités",
    "the authorities",
    "n"
   ],
   [
    "un cas bénin",
    "a mild case",
    "n"
   ],
   [
    "initialement",
    "initially",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Journalistic style: attribution, apposition and quotation",
   "summary": "News prose puts the source after the statement with the verb before its subject: …, a déclaré le ministre présidentiel Rodrigo Arias (…, Presidential Minister Rodrigo Arias said).",
   "body": [
    "In reported news the statement comes first and the source follows, with the verb placed before its subject: **Arias a été testé positif à un cas bénin du virus, a déclaré le ministre présidentiel Rodrigo Arias**. This inversion, **a déclaré le ministre**, is the signature of agency prose. When the attribution opens the sentence instead, the verb takes **que**: **Un ancien étudiant a affirmé qu'il « utilisait de l'argot en classe … »**.",
    "People are identified by an appositive title set off by commas right after the name: **Adam Cuerden, directeur de Commons, a exprimé sa frustration**; **le juge en chef, Evangelos Kalousis, a été emprisonné**. The title has no article when it follows the name (**directeur de Commons**) but keeps one when it precedes (**le juge en chef**). WALS lists French as Noun-Genitive, which is why the affiliation follows the title: **directeur de Commons**.",
    "Circumstances are packed into prepositional phrases rather than clauses. **Lors de** situates an event in time: **Lors de son discours sur Wikinews le mois dernier**; the dated passive with its agent **par** does the same for history: **Le temple d'Artémis à Ephèse a été détruit le 21 juillet 356 avant J.-C. lors d'un incendie criminel commis par Herostratus**. **Quant à** narrows the topic, contracting with **les** to **aux**: **sa frustration quant aux suppressions qui avaient été faites**.",
    "Legal outcomes are compressed with **après avoir été + participle**: **a été emprisonné après avoir été reconnu coupable de corruption et de malversations** (was imprisoned after being found guilty of corruption and embezzlement). Official concern is reported with **redouter que** and an expletive **ne**: **les autorités redoutaient initialement qu'il ne déverse son carburant dans la mer** (officials initially feared the vessel could spill its fuel).",
    "Direct quotation uses French guillemets with a space inside each: **« utilisait de l'argot en classe, enseignait les techniques de drague dans des écrits, et se comportait comme l'ami des étudiants »**. The quoted words keep the tense of the reported clause (imperfect **utilisait**, **enseignait**), so the quotation slots into the reporter's own sentence after **qu'il**."
   ],
   "ex": [
    [
     "Arias a été testé positif à un cas bénin du virus, a déclaré le ministre présidentiel Rodrigo Arias.",
     "Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said."
    ],
    [
     "Lors de son discours sur Wikinews le mois dernier, Adam Cuerden, directeur de Commons, a exprimé sa frustration quant aux suppressions qui avaient été faites.",
     "Commons administrator Adam Cuerden expressed his frustration over the deletions when he spoke to Wikinews last month."
    ],
    [
     "En outre, le juge en chef, Evangelos Kalousis, a été emprisonné après avoir été reconnu coupable de corruption et de malversations.",
     "Moreover, the chief judge, Evangelos Kalousis, was imprisoned after being found guilty of corruption and embezzlement."
    ],
    [
     "Le temple d'Artémis à Ephèse a été détruit le 21 juillet 356 avant J.-C. lors d'un incendie criminel commis par Herostratus.",
     "The temple of Artemis at Ephesus was destroyed on 21 July 356 BC in an act of arson committed by Herostratus."
    ],
    [
     "Un ancien étudiant a affirmé qu’il « utilisait de l’argot en classe, enseignait les techniques de drague dans des écrits, et se comportait comme l’ami des étudiants ».",
     "A former student said that he 'used slang in class, taught dating skills in notes, and was just like the students' friend'."
    ],
    [
     "Le navire de 100 mètres était en chemin pour récupérer sa cargaison d'engrais habituelle, et les autorités redoutaient initialement qu'il ne déverse son carburant dans la mer.",
     "The 100-metre ship was en route to pick up its usual fertiliser cargo, and the authorities initially feared it could spill its fuel into the sea."
    ]
   ],
   "drills": [
    [
     "Say in French: Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said (attribution after the statement).",
     [
      "Arias a été testé positif à un cas bénin du virus, a déclaré le ministre présidentiel Rodrigo Arias."
     ]
    ],
    [
     "Say in French: Moreover, the chief judge, Evangelos Kalousis, was imprisoned after being found guilty of corruption and embezzlement.",
     [
      "En outre, le juge en chef, Evangelos Kalousis, a été emprisonné après avoir été reconnu coupable de corruption et de malversations."
     ]
    ],
    [
     "Say in French: The temple of Artemis at Ephesus was destroyed on 21 July 356 BC in an act of arson committed by Herostratus.",
     [
      "Le temple d'Artémis à Ephèse a été détruit le 21 juillet 356 avant J.-C. lors d'un incendie criminel commis par Herostratus."
     ]
    ],
    [
     "Say in French: A former student claimed that he 'used slang in class' (quote with guillemets).",
     [
      "Un ancien étudiant a affirmé qu'il « utilisait de l'argot en classe »."
     ]
    ],
    [
     "Say in French: During his speech on Wikinews last month, Adam Cuerden, Commons director, expressed his frustration.",
     [
      "Lors de son discours sur Wikinews le mois dernier, Adam Cuerden, directeur de Commons, a exprimé sa frustration."
     ]
    ],
    [
     "Say in French: He was put in a cell (literally: placed in isolation).",
     [
      "Il a été placé en isolement."
     ]
    ]
   ],
   "mistake": [
    "Le navire était en chemin, le ministre a déclaré.",
    "Le navire était en chemin, a déclaré le ministre.",
    "After a reported statement, news French inverts verb and subject in the attribution (a déclaré le ministre); subject-first order belongs at the start of the sentence with que: Le ministre a déclaré que…"
   ]
  },
  "dialogue": {
   "title": "Tom étudie le journalisme",
   "lines": [
    [
     "A",
     "Tom étudie le journalisme. Il a écrit : « Le ministre a déclaré que le navire était en chemin. »",
     "Tom studies journalism. He wrote: 'The minister said that the ship was en route.'"
    ],
    [
     "B",
     "Non. Écris plutôt : « Le navire était en chemin, a déclaré le ministre. »",
     "No. Write instead: 'The ship was en route, the minister said.'"
    ],
    [
     "A",
     "Et le juge ?",
     "And the judge?"
    ],
    [
     "B",
     "« Le juge en chef, Evangelos Kalousis, a été emprisonné après avoir été reconnu coupable de corruption. »",
     "'The chief judge, Evangelos Kalousis, was imprisoned after being found guilty of corruption.'"
    ],
    [
     "A",
     "Quant aux autorités ? Elles redoutaient initialement qu'il ne déverse son carburant dans la mer.",
     "As for the authorities? They initially feared it would spill its fuel into the sea."
    ],
    [
     "B",
     "Bien. Lors de son discours le mois dernier, le directeur a exprimé sa frustration. C'est du journalisme.",
     "Good. During his speech last month, the director expressed his frustration. That's journalism."
    ],
    [
     "A",
     "Un ancien étudiant a affirmé qu'il « utilisait de l'argot en classe ».",
     "A former student claimed that he 'used slang in class'."
    ],
    [
     "B",
     "Parfait. Les guillemets, surtout.",
     "Perfect. The guillemets, above all."
    ]
   ],
   "qs": [
    {
     "q": "What correction does B make to Tom's first sentence?",
     "a": [
      "Put the attribution after the statement with inversion",
      "Move a déclaré le ministre to the end"
     ]
    },
    {
     "q": "What did the authorities initially fear?",
     "a": [
      "That the ship would spill its fuel into the sea"
     ]
    }
   ]
  },
  "text": {
   "title": "Le navire de 100 mètres",
   "kind": "Article",
   "paras": [
    [
     "Le navire de 100 mètres était en chemin pour récupérer sa cargaison d'engrais habituelle, et les autorités redoutaient initialement qu'il ne déverse son carburant dans la mer. Il n'y a pas eu de victimes, a déclaré le ministre.",
     "The 100-metre ship was en route to pick up its usual fertiliser cargo, and the authorities initially feared it could spill its fuel into the sea. There were no victims, the minister said."
    ],
    [
     "Lors de son discours le mois dernier, le directeur du port a exprimé sa frustration quant aux décisions qui avaient été prises. Un ancien marin a affirmé que le capitaine « se comportait comme l'ami des autorités ».",
     "During his speech last month, the port director expressed his frustration over the decisions that had been taken. A former sailor claimed that the captain 'behaved like the authorities' friend'."
    ],
    [
     "En outre, le capitaine a été placé en isolement après avoir été reconnu coupable de corruption. Il a été testé positif à un cas bénin du virus, a déclaré le ministre.",
     "Moreover, the captain was placed in isolation after being found guilty of corruption. He tested positive for a mild case of the virus, the minister said."
    ]
   ],
   "qs": [
    {
     "q": "What was the ship on its way to do?",
     "a": [
      "Pick up its usual fertiliser cargo"
     ]
    },
    {
     "q": "Who expressed frustration, and about what?",
     "a": [
      "The port director, about the decisions that had been taken"
     ]
    },
    {
     "q": "What happened to the captain?",
     "a": [
      "He was placed in isolation after being found guilty of corruption"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word news item about a ship incident: open with the event, attribute statements with inverted a déclaré, give one official an appositive title, use lors de and quant à, and include one direct quotation in guillemets.",
   "sub": "A good answer uses the inverted attribution a déclaré le ministre at least once, one appositive title between commas, lors de, quant à or quant aux, après avoir été + participle, and a quotation in « … ».",
   "use": [
    "lors de",
    "les autorités",
    "initialement"
   ],
   "model": [
    "Un navire de 100 mètres s'est échoué mardi soir à l'entrée du port, alors qu'il était en chemin pour récupérer sa cargaison d'engrais habituelle. Les autorités redoutaient initialement qu'il ne déverse son carburant dans la mer, mais aucune fuite n'a été constatée, a déclaré le ministre des Transports. Lors de sa conférence de presse, Paul Martin, directeur du port, a exprimé sa frustration quant aux décisions qui avaient été prises malgré la tempête. « Ce navire n'aurait jamais dû essayer d'entrer dans le port », a-t-il affirmé. Quant au capitaine, il a été conduit à l'hôpital après avoir été secouru par hélicoptère. Le reste de l'équipage est sain et sauf. Une enquête a été ouverte, et le port restera fermé jusqu'à nouvel ordre.",
    "Opens with the event, inverts the attribution (a déclaré le ministre), names an invented official with an appositive title, frames time with lors de and topic with quant aux and quant au, and quotes in guillemets."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Est un syndrome dont… Specialist registers",
  "goal": "Read and produce definitional and administrative French: scientific definitions with superlatives and dont, penal and financial formulas, and the impersonal il est prévu que.",
  "can": [
   "Define a term: Une cellule est la plus petite unité structurelle et fonctionnelle d'un organisme vivant",
   "Use administrative formulas: devient valable le 1er janvier, il est prévu que … soit absent",
   "Cite and list like a specialist: (Bremer, 1998), a de graves conséquences : …"
  ],
  "words": [
   [
    "une cellule",
    "a cell",
    "n"
   ],
   [
    "une unité",
    "a unit",
    "n"
   ],
   [
    "un organisme",
    "an organism",
    "n"
   ],
   [
    "un syndrome",
    "a syndrome",
    "n"
   ],
   [
    "un symptôme",
    "a symptom",
    "n"
   ],
   [
    "caractéristique",
    "characteristic, defining",
    "adj"
   ],
   [
    "valable",
    "valid",
    "adj"
   ],
   [
    "un permis",
    "a permit, a licence",
    "n"
   ],
   [
    "il est prévu que",
    "it is planned that, it is expected that",
    "phrase"
   ],
   [
    "financer",
    "to finance",
    "v"
   ],
   [
    "à court terme",
    "short-term",
    "phrase"
   ],
   [
    "des chercheurs",
    "researchers",
    "n"
   ],
   [
    "un sujet",
    "a subject (of a study)",
    "n"
   ],
   [
    "la croissance",
    "growth",
    "n"
   ]
  ],
  "grammar": {
   "title": "Specialist registers: science, law and administration",
   "summary": "A scientific definition names the class and narrows it: Une cellule est la plus petite unité structurelle et fonctionnelle d'un organisme vivant (A cell is the smallest structural and functional unit of a living organism).",
   "body": [
    "Definitions follow a fixed shape: an indefinite subject, **est**, then a noun phrase narrowed by adjectives and a **de** complement. **Une cellule est la plus petite unité structurelle et fonctionnelle d'un organisme vivant** stacks a superlative (**la plus petite**) and two technical adjectives after the noun, in the Noun-Adjective order WALS records for French. The simplest version is **Un fichier WMV est un fichier vidéo** (A WMV file is a video file).",
    "A longer definition continues with a relative clause in **dont**: **Le trouble déficitaire de l'attention « est un syndrome neurologique dont les trois symptômes caractéristiques sont l'impulsivité, la difficulté à se concentrer et l'hyperactivité »**. The listed symptoms are nominalisations (**l'impulsivité**, **la difficulté à se concentrer**), typical of scientific prose, which prefers nouns to verbs.",
    "Administrative texts state when a right starts and what it covers, using the present tense as a rule rather than a description: **un permis d'entrée dans l'arrière-pays pour toute date de début au cours du mois de mai devient valable le 1er janvier** (a backcountry permit for any start date in May becomes valid on 1 January). The impersonal **il est prévu que** + subjunctive announces a decision: **Il est prévu que Massa soit absent au moins jusqu'à la fin de la saison**.",
    "Penal formulas rely on the passive and set participles: **Il a été placé en isolement** (He was put in a cell); **reconnu coupable de corruption et de malversations** (found guilty of corruption and embezzlement). Financial prose uses the same noun-heavy style: **Le prêt personnel est une option flexible pour financer des projets à court terme** (The personal loan is a flexible option for financing short-term projects).",
    "Research writing attributes findings to **des chercheurs** and to a parenthetical citation: **Des chercheurs ont découvert que des sujets pouvaient collecter deux fois plus de dons** (Researchers found that subjects could collect twice as many donations); **(Bremer, 1998)** closes a sentence with author and year. Lists of outcomes follow a colon, **a de graves conséquences : troubles de la croissance, malnutrition et en fin de compte, la mort**, and the gérondif frames a method: **En évaluant les succès et en prenant conscience des échecs, les individus … découvrent plus profondément les valeurs**."
   ],
   "ex": [
    [
     "Une cellule est la plus petite unité structurelle et fonctionnelle d'un organisme vivant.",
     "A cell is the smallest structural and functional unit of a living organism."
    ],
    [
     "Le trouble déficitaire de l'attention « est un syndrome neurologique dont les trois symptômes caractéristiques sont l'impulsivité, la difficulté à se concentrer et l'hyperactivité (ou excès d'énergie) ».",
     "Attention deficit disorder 'is a neurological syndrome whose three defining symptoms are impulsivity, difficulty concentrating and hyperactivity (or excess energy)'."
    ],
    [
     "Ainsi, un permis d’entrée dans l’arrière-pays pour toute date de début au cours du mois de mai devient valable le 1er janvier.",
     "Thus, a backcountry permit for any start date in May becomes valid on 1 January."
    ],
    [
     "Il est prévu que Massa soit absent au moins jusqu'à la fin de la saison 2019.",
     "Massa is expected to be out for at least the rest of the 2019 season."
    ],
    [
     "Le prêt personnel est une option flexible pour financer des projets à court terme.",
     "The personal loan is a flexible option for financing short-term projects."
    ],
    [
     "Des chercheurs ont découvert que des sujets pouvaient collecter deux fois plus de dons pour les œuvres lorsqu'ils portaient des vêtements de marques.",
     "Researchers found that subjects could collect twice as many donations for charity when they were wearing designer clothes."
    ]
   ],
   "drills": [
    [
     "Say in French: A cell is the smallest structural and functional unit of a living organism.",
     [
      "Une cellule est la plus petite unité structurelle et fonctionnelle d'un organisme vivant."
     ]
    ],
    [
     "Say in French: The personal loan is a flexible option for financing short-term projects.",
     [
      "Le prêt personnel est une option flexible pour financer des projets à court terme."
     ]
    ],
    [
     "Say in French: Massa is expected to be out at least until the end of the season (use il est prévu que).",
     [
      "Il est prévu que Massa soit absent au moins jusqu'à la fin de la saison."
     ]
    ],
    [
     "Say in French: He was placed in isolation.",
     [
      "Il a été placé en isolement."
     ]
    ],
    [
     "Say in French: Researchers found that subjects could collect twice as many donations.",
     [
      "Des chercheurs ont découvert que des sujets pouvaient collecter deux fois plus de dons."
     ]
    ],
    [
     "Say in French: A WMV file is a video file.",
     [
      "Un fichier WMV est un fichier vidéo."
     ]
    ]
   ],
   "mistake": [
    "Il est prévu que Massa est absent jusqu'à la fin de la saison.",
    "Il est prévu que Massa soit absent jusqu'à la fin de la saison.",
    "Impersonal il est prévu que takes the subjunctive (soit), as the attested sentence shows."
   ]
  },
  "dialogue": {
   "title": "Au laboratoire",
   "lines": [
    [
     "A",
     "Qu'est-ce qu'une cellule ?",
     "What is a cell?"
    ],
    [
     "B",
     "Une cellule est la plus petite unité structurelle et fonctionnelle d'un organisme vivant.",
     "A cell is the smallest structural and functional unit of a living organism."
    ],
    [
     "A",
     "Et le trouble déficitaire de l'attention ?",
     "And attention deficit disorder?"
    ],
    [
     "B",
     "C'est un syndrome neurologique dont les trois symptômes caractéristiques sont l'impulsivité, la difficulté à se concentrer et l'hyperactivité.",
     "It is a neurological syndrome whose three defining symptoms are impulsivity, difficulty concentrating and hyperactivity."
    ],
    [
     "A",
     "Des chercheurs ont découvert que des sujets pouvaient collecter deux fois plus de dons lorsqu'ils portaient des vêtements de marques.",
     "Researchers found that subjects could collect twice as many donations when they wore designer clothes."
    ],
    [
     "B",
     "L'étude est partiale. Il est prévu que notre équipe soit prête avant la fin de la saison.",
     "The study is biased. It is planned that our team will be ready before the end of the season."
    ],
    [
     "A",
     "Et le permis ?",
     "And the permit?"
    ],
    [
     "B",
     "Le permis devient valable le 1er janvier.",
     "The permit becomes valid on 1 January."
    ]
   ],
   "qs": [
    {
     "q": "What are the three defining symptoms B lists?",
     "a": [
      "Impulsivity, difficulty concentrating and hyperactivity"
     ]
    },
    {
     "q": "When does the permit become valid?",
     "a": [
      "On 1 January"
     ]
    }
   ]
  },
  "text": {
   "title": "Le prêt et le permis",
   "kind": "Article",
   "paras": [
    [
     "Le prêt personnel est une option flexible pour financer des projets à court terme. Il est prévu que le nouveau tarif soit valable au moins jusqu'à la fin de l'année.",
     "The personal loan is a flexible option for financing short-term projects. The new rate is expected to be valid at least until the end of the year."
    ],
    [
     "Ainsi, un permis d'entrée dans l’arrière-pays pour toute date de début au cours du mois de mai devient valable le 1er janvier. De plus, il y a moins de restrictions horaires avec la possibilité de travailler avec des horaires flexibles (Bremer, 1998).",
     "Thus, a backcountry permit for any start date in May becomes valid on 1 January. In addition, there are fewer time restrictions with the possibility of flexible working hours (Bremer, 1998)."
    ],
    [
     "En outre, une absence de réaction a de graves conséquences : troubles de la croissance, malnutrition et en fin de compte, la mort. En évaluant les succès et en prenant conscience des échecs, les individus découvrent plus profondément les valeurs de l'organisation.",
     "Moreover, failure to react has serious consequences: growth depression, malnutrition and ultimately death. While assessing successes and becoming aware of failures, individuals discover more deeply the values of the organization."
    ]
   ],
   "qs": [
    {
     "q": "What is the personal loan described as?",
     "a": [
      "A flexible option for financing short-term projects"
     ]
    },
    {
     "q": "When does a May backcountry permit become valid?",
     "a": [
      "On 1 January"
     ]
    },
    {
     "q": "Name one serious consequence of failing to react.",
     "a": [
      "Growth depression",
      "Malnutrition",
      "Death"
     ]
    }
   ]
  }
 }
]);
