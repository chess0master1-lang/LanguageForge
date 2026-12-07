import { advBlock } from './_adv.js';

// French B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FR_5 = advBlock('fr', 50, [
 {
  "level": "A2",
  "title": "Sous la table, derrière le canapé : house and home",
  "goal": "You can describe your home and say where people and things are in it.",
  "can": [
   "Name the rooms and furniture: le salon, la cuisine, le canapé",
   "Say where something is with sous, derrière, à côté de, en face de: Le chat dort à côté du canapé",
   "Use du and de l' after à côté de and en face de"
  ],
  "words": [
   [
    "le salon",
    "living room",
    "n"
   ],
   [
    "la cuisine",
    "kitchen",
    "n"
   ],
   [
    "la chambre",
    "bedroom, room",
    "n"
   ],
   [
    "le canapé",
    "sofa, couch",
    "n"
   ],
   [
    "le placard",
    "cupboard",
    "n"
   ],
   [
    "le loyer",
    "rent",
    "n"
   ],
   [
    "l'ascenseur",
    "lift, elevator",
    "n"
   ],
   [
    "le voisin",
    "neighbour",
    "n"
   ],
   [
    "le portefeuille",
    "wallet",
    "n"
   ],
   [
    "à côté de",
    "next to",
    "prep"
   ],
   [
    "en face de",
    "opposite, in front of",
    "prep"
   ],
   [
    "au-dessus de",
    "above",
    "prep"
   ],
   [
    "derrière",
    "behind",
    "prep"
   ],
   [
    "sous",
    "under",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Where things are: sous, derrière, à côté de, en face de",
   "summary": "A place word goes before the noun: C'est sous la table means “It's under the table”.",
   "body": [
    "Some place words stand directly before the noun: **dans** (in), **sur** (on), **sous** (under), **derrière** (behind). **Ma mère est dans la cuisine.** (My mother is in the kitchen.) **C'est sous la table.** (It's under the table.)",
    "Others end in **de**: **à côté de** (next to), **en face de** (opposite), **au-dessus de** (above). With la or l' nothing joins up: **à côté de la table**, **La maison est en face de l'église.** (The house is opposite the church.)",
    "With a masculine noun, **de + le** becomes **du**: le canapé, but **Le chat dort à côté du canapé.** (The cat sleeps next to the couch.) Compare **derrière le canapé**: derrière has no de, so le stays.",
    "For a person, use the same words with **moi**: **Elle s'est assise à côté de moi.** (She sat next to me.) For a person's home, add **chez**: **Tom habite au-dessus de chez moi.** (Tom lives above me.)"
   ],
   "ex": [
    [
     "C'est sous la table.",
     "It's under the table."
    ],
    [
     "Mes lunettes sont sur ma table de nuit.",
     "My glasses are on my nightstand."
    ],
    [
     "Le chat dort à côté du canapé.",
     "The cat sleeps next to the couch."
    ],
    [
     "J'ai trouvé ton portefeuille derrière le canapé.",
     "I found your wallet behind the sofa."
    ],
    [
     "La maison est en face de l'église. Vous ne pouvez pas la rater.",
     "The house is opposite the church. You can't miss it."
    ],
    [
     "Tom habite au-dessus de chez moi.",
     "Tom lives above me."
    ]
   ],
   "drills": [
    [
     "Say in French: My mother is in the kitchen.",
     [
      "Ma mère est dans la cuisine."
     ]
    ],
    [
     "Say in French: It's under the table. (start with C'est)",
     [
      "C'est sous la table."
     ]
    ],
    [
     "Say in French: The cat sleeps next to the couch. (use canapé)",
     [
      "Le chat dort à côté du canapé."
     ]
    ],
    [
     "Say in French: The house is opposite the church.",
     [
      "La maison est en face de l'église."
     ]
    ],
    [
     "Tell a friend: I found your wallet behind the sofa. (use canapé)",
     [
      "J'ai trouvé ton portefeuille derrière le canapé."
     ]
    ],
    [
     "Say in French: Tom lives above me. (au-dessus de chez…)",
     [
      "Tom habite au-dessus de chez moi."
     ]
    ]
   ],
   "mistake": [
    "Le chat dort à côté de le canapé.",
    "Le chat dort à côté du canapé.",
    "de + le joins into du, also after à côté de and en face de."
   ]
  },
  "dialogue": {
   "title": "Où est mon portefeuille ?",
   "lines": [
    [
     "A",
     "Où est mon portefeuille ? Je dois partir !",
     "Where is my wallet? I have to leave!"
    ],
    [
     "B",
     "Il est peut-être sur la table, dans la cuisine.",
     "Maybe it's on the table, in the kitchen."
    ],
    [
     "A",
     "Non. Et dans la chambre, il y a seulement mes lunettes.",
     "No. And in the bedroom there are only my glasses."
    ],
    [
     "B",
     "Je vais voir dans le salon. Le chat dort à côté du canapé.",
     "I'll go and look in the living room. The cat is sleeping next to the couch."
    ],
    [
     "A",
     "Et sous le canapé, il y a quelque chose ?",
     "And under the sofa, is there anything?"
    ],
    [
     "B",
     "Non, rien. Ah ! J'ai trouvé ton portefeuille derrière le canapé.",
     "No, nothing. Ah! I found your wallet behind the sofa."
    ],
    [
     "A",
     "Merci ! Ce soir, je fais la vaisselle.",
     "Thank you! Tonight I'm doing the dishes."
    ]
   ],
   "qs": [
    {
     "q": "Where was the wallet?",
     "a": [
      "behind the sofa",
      "behind the couch"
     ]
    },
    {
     "q": "What is in the bedroom?",
     "a": [
      "the glasses",
      "glasses",
      "A's glasses"
     ]
    },
    {
     "q": "What will A do tonight?",
     "a": [
      "the dishes",
      "wash the dishes",
      "do the dishes"
     ]
    }
   ]
  },
  "text": {
   "title": "Mon nouvel appartement",
   "kind": "Story",
   "paras": [
    [
     "Mon nouvel appartement est en face de la gare. Il est petit, mais le salon est grand et le canapé est confortable. Le loyer n'est pas cher.",
     "My new flat is opposite the station. It is small, but the living room is big and the sofa is comfortable. The rent isn't expensive."
    ],
    [
     "J'habite au troisième étage. Il y a un ascenseur, mais je prends souvent les escaliers. Mon voisin s'appelle Tom : il habite au-dessus de chez moi.",
     "I live on the third floor. There is a lift, but I often take the stairs. My neighbour is called Tom: he lives above me."
    ],
    [
     "Samedi, Tom m'a aidé à faire le ménage. Il a trouvé une vieille photo derrière le placard de la cuisine et mes lunettes sous le canapé ! Le soir, il a préparé le dîner et j'ai fait la vaisselle.",
     "On Saturday Tom helped me clean up. He found an old photo behind the kitchen cupboard, and my glasses under the sofa! In the evening he cooked dinner and I did the dishes."
    ]
   ],
   "qs": [
    {
     "q": "What is opposite the flat?",
     "a": [
      "the station",
      "a station",
      "the train station"
     ]
    },
    {
     "q": "Where does Tom live?",
     "a": [
      "above the narrator",
      "above",
      "upstairs",
      "on the floor above"
     ]
    },
    {
     "q": "What did Tom find under the sofa?",
     "a": [
      "the glasses",
      "glasses",
      "the narrator's glasses"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "J'aurais dû… Regret, reproach and missed chances",
  "goal": "You can say what you or others should or could have done and imagine how things would have turned out.",
  "can": [
   "Express regret and reproach with j'aurais dû, tu aurais pu + infinitive",
   "Imagine a different past with si + plus-que-parfait and the past conditional: Si tu m'avais demandé, je te l'aurais dit",
   "Say what you are sorry you did with regretter de + past infinitive: Je regrette d'avoir mangé ces huîtres"
  ],
  "words": [
   [
    "une occasion",
    "an opportunity, a chance",
    "n"
   ],
   [
    "la date limite",
    "the deadline",
    "n"
   ],
   [
    "rater",
    "to miss; to fail",
    "v"
   ],
   [
    "échouer à",
    "to fail (an exam)",
    "v"
   ],
   [
    "faute de",
    "for lack of",
    "prep"
   ],
   [
    "deviner",
    "to guess",
    "v"
   ],
   [
    "regretter",
    "to regret",
    "v"
   ],
   [
    "commettre une erreur",
    "to make a mistake",
    "v"
   ],
   [
    "le conseil",
    "advice",
    "n"
   ],
   [
    "les encouragements",
    "encouragement",
    "n"
   ],
   [
    "laisser tomber",
    "to give up, to drop",
    "v"
   ],
   [
    "prudent",
    "careful",
    "adj"
   ],
   [
    "se noyer",
    "to drown",
    "v"
   ],
   [
    "différemment",
    "differently",
    "adv"
   ],
   [
    "avec du recul",
    "with hindsight",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Regret and reproach: aurais dû, aurais pu, si + plus-que-parfait",
   "summary": "The conditional of avoir + dû or pu looks back at what did not happen: Tu aurais dû téléphoner means “You should have called”.",
   "body": [
    "Put **devoir** in the past conditional (**aurais dû**) and add an infinitive. About yourself it is regret; about the other person it is a reproach: **J'aurais dû changer l'huile.** (I should've changed the oil.) **Vous auriez dû être plus prudents.** (You should have been more careful.)",
    "**Aurais pu** says something was possible but did not happen, and context decides the tone. **Tu aurais pu frapper.** (You could've knocked.) complains; **J'aurais pu me noyer.** (I could've drowned.) looks back at a narrow escape; **J'aurais pu choisir un meilleur moment.** (I could have picked a better time.) is self-criticism.",
    "To rewrite the past, the **si** clause takes the plus-que-parfait and the result takes the past conditional: **Si tu m'avais demandé, je te l'aurais dit.** Verbs that use être keep it: **Si j'avais su que tu étais là, je ne serais pas venu.** If the result is about now, use the simple conditional: **Si j'avais travaillé dur dans ma jeunesse, j'aurais du succès maintenant.** (If I had worked hard in my youth, I would be successful now.)",
    "A noun can replace the whole si clause: **Sans tes encouragements, j'aurais laissé tomber ce projet.** (Without your encouragement, I would have given up this plan.) For something you really did and are sorry about, use **regretter de** + avoir or être + participle: **Je regrette d'avoir mangé ces huîtres.** (I regret eating those oysters.)"
   ],
   "ex": [
    [
     "Tu aurais dû téléphoner.",
     "You should've called."
    ],
    [
     "J'aurais pu choisir un meilleur moment.",
     "I could have picked a better time."
    ],
    [
     "Si tu m'avais demandé, je te l'aurais dit.",
     "If you'd asked me, I'd have told you."
    ],
    [
     "Si j'avais su que tu étais là, je ne serais pas venu.",
     "Had I known you'd be here, I wouldn't have come."
    ],
    [
     "Sans tes encouragements, j'aurais laissé tomber ce projet.",
     "Without your encouragement, I would have given up this plan."
    ],
    [
     "Je regrette d'avoir mangé ces huîtres.",
     "I regret eating those oysters."
    ]
   ],
   "drills": [
    [
     "Reproach a friend: You should have called. (téléphoner)",
     [
      "Tu aurais dû téléphoner."
     ]
    ],
    [
     "Reproach a friend: You could have knocked.",
     [
      "Tu aurais pu frapper."
     ]
    ],
    [
     "Say in French: I could have picked a better time. (choisir, un meilleur moment)",
     [
      "J'aurais pu choisir un meilleur moment."
     ]
    ],
    [
     "Tell a friend: If you had asked me, I would have told you. (je te l'…)",
     [
      "Si tu m'avais demandé, je te l'aurais dit."
     ]
    ],
    [
     "Put the verb in brackets in the right form and write the whole sentence (a man is speaking): Si j'avais su que tu étais là, je (ne pas venir).",
     [
      "Si j'avais su que tu étais là, je ne serais pas venu."
     ]
    ],
    [
     "Say in French: I regret eating those oysters.",
     [
      "Je regrette d'avoir mangé ces huîtres."
     ]
    ]
   ],
   "mistake": [
    "Si tu m'aurais demandé, je te l'aurais dit.",
    "Si tu m'avais demandé, je te l'aurais dit.",
    "The conditional belongs in the result; the si clause takes the plus-que-parfait (avais demandé)."
   ]
  },
  "dialogue": {
   "title": "Après l'examen",
   "lines": [
    [
     "A",
     "Marie a échoué à l'examen, faute de préparation.",
     "Marie failed the exam because of a lack of preparation."
    ],
    [
     "B",
     "Quel dommage ! Tu aurais pu l'aider, non ?",
     "What a pity! You could have helped her, couldn't you?"
    ],
    [
     "A",
     "Si elle m'avait demandé, je l'aurais fait. Mais j'aurais dû deviner qu'elle avait des ennuis.",
     "If she had asked me, I would have done it. But I should have guessed she was in trouble."
    ],
    [
     "B",
     "Moi, je lui ai donné des conseils, mais elle ne les a pas suivis.",
     "I gave her advice, but she didn't follow it."
    ],
    [
     "A",
     "Je sais. Elle regrette de ne pas t'avoir écouté.",
     "I know. She regrets not having listened to you."
    ],
    [
     "B",
     "Avec du recul, j'aurais dû lui parler différemment.",
     "With hindsight, I should have talked to her differently."
    ],
    [
     "A",
     "Appelle-la ce soir. Sans nos encouragements, elle va tout laisser tomber.",
     "Call her tonight. Without our encouragement, she's going to give everything up."
    ],
    [
     "B",
     "Tu as raison. C'est l'occasion ou jamais.",
     "You're right. Now is my chance."
    ]
   ],
   "qs": [
    {
     "q": "Why did Marie fail the exam?",
     "a": [
      "lack of preparation",
      "she was not prepared",
      "she didn't prepare"
     ]
    },
    {
     "q": "What does B wish he had done?",
     "a": [
      "talked to her differently",
      "spoken to her differently"
     ]
    },
    {
     "q": "What does Marie regret?",
     "a": [
      "not listening to B",
      "not having listened to him",
      "not listening"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend about an opportunity you missed: what happened, what you should or could have done, and how things would be different now (80–150 words).",
   "sub": "Uses aurais dû and aurais pu + infinitive, at least one si + plus-que-parfait sentence, and ends with what you think of it now.",
   "use": [
    "une occasion",
    "la date limite",
    "avec du recul"
   ],
   "model": [
    "Cher Tom, l'année dernière, j'ai raté une occasion unique. On m'avait proposé un bon poste à Boston, mais j'ai trop hésité et j'ai manqué la date limite. J'aurais dû répondre tout de suite, ou bien j'aurais pu demander quelques jours de plus. Si j'avais suivi tes conseils, je serais peut-être à Boston maintenant ! Pourtant, avec du recul, je ne regrette pas d'être resté. Si j'étais parti, je n'aurais jamais rencontré Marie. Elle est formidable ! Nous viendrons te voir ensemble cet été.",
    "Separates what should have been done (aurais dû) from what was possible (aurais pu), uses one result about now and one about the past, then turns the regret around."
   ]
  }
 },
 {
  "level": "B2",
  "title": "On m'a dit de ne pas refaire ça : passing on advice and requests",
  "goal": "You can report what people advised, asked, promised, prevented or forced others to do.",
  "can": [
   "Report advice and requests with conseiller, demander or dire à quelqu'un de + infinitive",
   "Report a negative request with ne pas before the infinitive: On m'a dit de ne pas refaire ça",
   "Choose lui or l' and de or à: il lui a conseillé de…, on l'a forcé à…"
  ],
  "words": [
   [
    "conseiller",
    "to advise",
    "v"
   ],
   [
    "déconseillé",
    "discouraged, not advised",
    "adj"
   ],
   [
    "recommander",
    "to recommend, to advise",
    "v"
   ],
   [
    "promettre",
    "to promise",
    "v"
   ],
   [
    "convaincre",
    "to convince",
    "v"
   ],
   [
    "persuader",
    "to persuade",
    "v"
   ],
   [
    "empêcher",
    "to prevent, to stop",
    "v"
   ],
   [
    "encourager",
    "to encourage",
    "v"
   ],
   [
    "forcer",
    "to force",
    "v"
   ],
   [
    "démissionner",
    "to resign",
    "v"
   ],
   [
    "un congé",
    "a rest, time off",
    "n"
   ],
   [
    "l'exercice",
    "exercise",
    "n"
   ],
   [
    "refaire",
    "to do again",
    "v"
   ],
   [
    "la proposition",
    "offer, proposal",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported advice, requests and pressure: verb + person + de or à + infinitive",
   "summary": "The reported words become an infinitive: Il nous a déconseillé de le faire means “He advised us against doing it”.",
   "body": [
    "With **conseiller, déconseiller, recommander, demander** and **dire**, the person is an indirect object (**lui** for him or her) and the action follows **de**: **Elle lui a conseillé de prendre un congé, mais il n'a pas suivi son conseil.** With **promettre de**, the one who promises is the one who will act: **Tom a promis de nous aider.** (Tom promised to help us.)",
    "To report “don't…”, keep **ne pas** together in front of the infinitive, and in front of its pronoun: **On m'a dit de ne pas refaire ça.** / **Marie a essayé de convaincre Tom de ne pas le faire, mais elle n'a pas pu.** Déconseiller already contains the “not”: **Il nous a déconseillé de le faire.**",
    "With **convaincre** and **empêcher**, the person is a direct object, but the action still follows **de**: **Les fortes pluies m'ont empêché de sortir.** With **forcer** and **encourager**, the person is direct and the action follows **à**: **L'armée l'a forcé à démissionner.** / **Je vous encourage à le faire.** (I encourage you to do so.)",
    "When you do not name the source, **on** can do the work of an English passive: **On m'a forcé à y aller.** is “I was forced to go”; **on m'a demandé de ne pas vous le dire** is “I've been asked not to tell you”."
   ],
   "ex": [
    [
     "Elle lui a conseillé de prendre un congé, mais il n'a pas suivi son conseil.",
     "She advised him to take a rest, but he didn't follow her advice."
    ],
    [
     "Il nous a déconseillé de le faire.",
     "He advised us against doing it."
    ],
    [
     "On m'a dit de ne pas refaire ça.",
     "I've been told not to do that again."
    ],
    [
     "Marie a essayé de convaincre Tom de ne pas le faire, mais elle n'a pas pu.",
     "Mary tried to convince Tom not to do that, but she was unable to."
    ],
    [
     "Les fortes pluies m'ont empêché de sortir.",
     "The heavy rain kept me from going."
    ],
    [
     "L'armée l'a forcé à démissionner.",
     "The army forced him to resign."
    ]
   ],
   "drills": [
    [
     "Report with déconseiller: He advised us against doing it.",
     [
      "Il nous a déconseillé de le faire."
     ]
    ],
    [
     "Report with on and dire: I've been told not to do that again. (refaire ça)",
     [
      "On m'a dit de ne pas refaire ça."
     ]
    ],
    [
     "Say in French: The army forced him to resign. (passé composé)",
     [
      "L'armée l'a forcé à démissionner."
     ]
    ],
    [
     "Say in French: Tom promised to help us. (passé composé)",
     [
      "Tom a promis de nous aider."
     ]
    ],
    [
     "Say in French: The heavy rain kept me from going out. (les fortes pluies; a man is speaking)",
     [
      "Les fortes pluies m'ont empêché de sortir."
     ]
    ],
    [
     "Say with vous: I encourage you to do so. (le faire)",
     [
      "Je vous encourage à le faire."
     ]
    ]
   ],
   "mistake": [
    "On m'a dit de ne refaire pas ça.",
    "On m'a dit de ne pas refaire ça.",
    "Before an infinitive, ne and pas stay together; they do not surround it."
   ]
  },
  "dialogue": {
   "title": "Prends un congé !",
   "lines": [
    [
     "A",
     "Alors, qu'est-ce que le médecin t'a dit ?",
     "So, what did the doctor tell you?"
    ],
    [
     "B",
     "Il m'a conseillé de prendre un congé et de faire davantage d'exercice.",
     "He advised me to take a rest and get more exercise."
    ],
    [
     "A",
     "Et tu vas suivre son conseil ?",
     "And are you going to follow his advice?"
    ],
    [
     "B",
     "Je ne peux pas. Mon patron m'a demandé de finir ce rapport. Il ne m'a pas forcé, mais j'ai promis de le faire.",
     "I can't. My boss asked me to finish this report. He didn't force me, but I promised to do it."
    ],
    [
     "A",
     "Tom aussi promettait toujours tout, et il a fini par démissionner.",
     "Tom always promised everything too, and he ended up resigning."
    ],
    [
     "B",
     "Je sais. J'ai essayé de le convaincre de rester, mais il a refusé ma proposition.",
     "I know. I tried to convince him to stay, but he refused my offer."
    ],
    [
     "A",
     "Alors je te déconseille de faire la même erreur. Rien ne t'empêche de parler à ton patron.",
     "Then I advise you against making the same mistake. Nothing is stopping you from talking to your boss."
    ],
    [
     "B",
     "D'accord, tu m'as convaincu. Je lui parlerai demain.",
     "All right, you've convinced me. I'll talk to him tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise?",
     "a": [
      "a rest and more exercise",
      "to take a rest and get more exercise",
      "time off and exercise"
     ]
    },
    {
     "q": "Why does B feel he has to finish the report?",
     "a": [
      "he promised",
      "because he promised to do it",
      "he promised his boss"
     ]
    },
    {
     "q": "What happened to Tom?",
     "a": [
      "he resigned",
      "he ended up resigning",
      "he quit"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Avoir beau, alors que, au lieu de : contrast and concession",
  "goal": "You can set two facts against each other and show that an effort or obstacle did not change the result.",
  "can": [
   "Say that an effort is in vain with avoir beau + infinitive: Elle avait beau essayer…",
   "Contrast two facts with alors que, tandis que and contrairement à",
   "Contrast a choice with au lieu de and plutôt que, and insist with quand même"
  ],
  "words": [
   [
    "avoir beau",
    "to do something in vain, no matter how hard",
    "phrase"
   ],
   [
    "alors que",
    "even though; while",
    "conj"
   ],
   [
    "tandis que",
    "while, whereas",
    "conj"
   ],
   [
    "au lieu de",
    "instead of",
    "prep"
   ],
   [
    "plutôt que",
    "rather than",
    "conj"
   ],
   [
    "contrairement à",
    "unlike",
    "prep"
   ],
   [
    "en dépit de",
    "in spite of",
    "prep"
   ],
   [
    "quand même",
    "all the same",
    "adv"
   ],
   [
    "nier",
    "to deny",
    "v"
   ],
   [
    "se faire du souci",
    "to worry, to fret",
    "v"
   ],
   [
    "agir",
    "to act, to take action",
    "v"
   ],
   [
    "une tombe",
    "a tomb",
    "n"
   ],
   [
    "une célébrité",
    "a celebrity",
    "n"
   ],
   [
    "intacte",
    "intact, undisturbed (feminine)",
    "adj"
   ],
   [
    "conserver",
    "to preserve",
    "v"
   ]
  ],
  "grammar": {
   "title": "Contrast and useless effort: avoir beau, alors que, au lieu de, quand même",
   "summary": "Avoir beau + infinitive presents an effort that fails: Elle avait beau essayer, elle ne pouvait le contenter means “No matter how hard she tried, she couldn't please him”.",
   "body": [
    "**Avoir beau** + infinitive opens the sentence, and the disappointing result follows after a comma, with no **mais**. Only **avoir** changes tense: **Elle avait beau essayer, elle ne pouvait le contenter.** / **Tu auras beau essayer, tu ne seras pas capable de finir cela en un jour.**",
    "**Alors que** sets a fact against what someone says or expects: **Elle a nié l'avoir rencontré alors que nous les avons vus discuter l'un avec l'autre.** With an action in progress it can simply mean “when”: **Je suis tombé alors que je courais.** (I fell when I was running.) **Tandis que** puts two parallel facts side by side: **L’italien est également la langue de tous les jours utilisée par la plupart des personnes qui travaillent dans l’état, tandis que le latin est souvent utilisé dans les cérémonies religieuses.** (Italian is the everyday language at the Vatican, while Latin is often used in religious ceremonies.)",
    "**Au lieu de** rejects one action for another: **Au lieu de te faire du souci, agis.** **Plutôt que** ranks two things: **Je préfère utiliser de l'huile d'olive plutôt que du beurre.** (I'd rather use olive oil than butter.) **Contrairement à** marks out the one that differs: **La grue, contrairement au chien, n'a jamais rêvé de voler.** (The crane, unlike the dog, has never dreamed of flying.)",
    "Before a noun, **en dépit de** names the obstacle: **Il est venu en dépit du mauvais temps.** In the main clause, **quand même** insists that the thing happened anyway, and it can reinforce bien que: **Bien qu'elle ait été très occupée, elle est quand même venue me voir partir.** Here it stands between the auxiliary and the participle (**est quand même venue**)."
   ],
   "ex": [
    [
     "Elle avait beau essayer, elle ne pouvait le contenter.",
     "No matter how hard she tried, she couldn't please him."
    ],
    [
     "Tu auras beau essayer, tu ne seras pas capable de finir cela en un jour.",
     "No matter how hard you try, you won't be able to finish that in one day."
    ],
    [
     "Elle a nié l'avoir rencontré alors que nous les avons vus discuter l'un avec l'autre.",
     "She denied having met him even though we saw them talking to each other."
    ],
    [
     "Au lieu de te faire du souci, agis.",
     "Instead of fretting, take action."
    ],
    [
     "Il est venu en dépit du mauvais temps.",
     "He came in spite of bad weather."
    ],
    [
     "Bien qu'elle ait été très occupée, elle est quand même venue me voir partir.",
     "Even though she was very busy, she came to see me off all the same."
    ]
   ],
   "drills": [
    [
     "Rewrite with avoir beau, keeping the tenses: Elle essayait, mais elle ne pouvait le contenter.",
     [
      "Elle avait beau essayer, elle ne pouvait le contenter."
     ]
    ],
    [
     "Tell a friend: Instead of fretting, take action. (se faire du souci, agir)",
     [
      "Au lieu de te faire du souci, agis."
     ]
    ],
    [
     "Say with en dépit de: He came in spite of bad weather. (passé composé)",
     [
      "Il est venu en dépit du mauvais temps."
     ]
    ],
    [
     "Join the two facts with the two-word conjunction that means “even though” and write the whole sentence: Elle a nié l'avoir rencontré. Nous les avons vus discuter l'un avec l'autre.",
     [
      "Elle a nié l'avoir rencontré alors que nous les avons vus discuter l'un avec l'autre."
     ]
    ],
    [
     "Say with plutôt que: I'd rather use olive oil than butter. (Je préfère utiliser…)",
     [
      "Je préfère utiliser de l'huile d'olive plutôt que du beurre."
     ]
    ]
   ],
   "mistake": [
    "Elle avait beau essayer, mais elle ne pouvait le contenter.",
    "Elle avait beau essayer, elle ne pouvait le contenter.",
    "Avoir beau already carries the “but”; link the result with a comma only."
   ]
  },
  "dialogue": {
   "title": "Tom ne répond pas",
   "lines": [
    [
     "A",
     "Marie a fini son rapport, alors que Tom n'a même pas commencé le sien.",
     "Marie has finished her report, while Tom hasn't even started his."
    ],
    [
     "B",
     "J'ai beau lui téléphoner, il ne répond jamais.",
     "No matter how often I phone him, he never answers."
    ],
    [
     "A",
     "Au lieu de te faire du souci, agis. Va le voir !",
     "Instead of fretting, take action. Go and see him!"
    ],
    [
     "B",
     "Je l'ai vu hier. Il a nié avoir reçu mes messages, alors que je les ai vus sur son téléphone.",
     "I saw him yesterday. He denied having received my messages, even though I saw them on his phone."
    ],
    [
     "A",
     "Tu vois ! Contrairement à toi, je ne lui fais pas confiance.",
     "You see! Unlike you, I don't trust him."
    ],
    [
     "B",
     "L'hiver dernier, il est quand même venu m'aider en dépit du mauvais temps.",
     "Last winter he came to help me all the same, in spite of the bad weather."
    ],
    [
     "A",
     "C'est vrai. Mais je préfère demander à Marie plutôt que d'attendre Tom.",
     "That's true. But I'd rather ask Marie than wait for Tom."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom deny?",
     "a": [
      "receiving the messages",
      "having received B's messages",
      "getting the messages"
     ]
    },
    {
     "q": "Why does B still defend Tom?",
     "a": [
      "he came to help in bad weather",
      "he helped last winter",
      "he helped him last winter in spite of the weather"
     ]
    },
    {
     "q": "What does A prefer to do?",
     "a": [
      "ask Marie",
      "ask Marie rather than wait for Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Toutankhamon, une célébrité des temps modernes",
   "kind": "Article",
   "paras": [
    [
     "Le roi Toutankhamon, parfois appelé « Roi Tout » ou « L’Enfant roi », est l’un des anciens monarques égyptiens les plus connus des temps modernes. Il est intéressant de noter qu’il n’était pas considéré comme très important dans l’Antiquité et n’était pas inscrit sur la plupart des anciennes listes de rois.",
     "King Tutankhamun, sometimes referred to as “King Tut” or “The Boy King”, is one of the most well known ancient Egyptian kings in modern times. Interestingly, he was not considered to be very important in ancient times and was not recorded on most ancient king lists."
    ],
    [
     "Cependant, la découverte de sa tombe en 1922 a fait de lui une célébrité. Alors que de nombreuses tombes du passé ont été pillées, cette tombe est restée pratiquement intacte.",
     "However, the discovery of his tomb in 1922 made him a celebrity. While many tombs of the past were robbed, this tomb was left virtually undisturbed."
    ],
    [
     "La plupart des objets enterrés avec Toutankhamon ont été bien conservés, y compris des milliers d'artefacts faits de métaux précieux et de pierres rares. Cependant, comparé à la plupart des autres tombes royales, le tombeau de Toutankhamon ne vaut guère la peine d'être visité, étant beaucoup plus petit et avec une décoration limitée.",
     "Most of the items buried with Tutankhamun have been well preserved, including thousands of artefacts made from precious metals and rare stones. Compared to most of the other royal tombs, however, the tomb of Tutankhamun is barely worth visiting, being much smaller and with limited decoration."
    ]
   ],
   "qs": [
    {
     "q": "How was Tutankhamun regarded in ancient times?",
     "a": [
      "not very important",
      "as not very important",
      "unimportant"
     ]
    },
    {
     "q": "What made his tomb different from many others?",
     "a": [
      "it was not robbed",
      "it was left intact",
      "it was virtually undisturbed"
     ]
    },
    {
     "q": "Why does the writer say the tomb is barely worth visiting?",
     "a": [
      "it is small with limited decoration",
      "it is much smaller and has little decoration",
      "small and little decoration"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ces derniers, celui de, le faire : reference and substitution",
  "goal": "You can keep a text tight by pointing back to nouns, actions and whole statements instead of repeating them.",
  "can": [
   "Point to the last thing named with ce dernier, cette dernière, ces derniers",
   "Replace a repeated noun with celui de, celle de, ceux de, and an action with le faire",
   "Comment on a whole statement with , ce qui… and leave out what is understood: d'autres non, elle non plus"
  ],
  "words": [
   [
    "ces derniers",
    "the latter, they (last mentioned)",
    "phrase"
   ],
   [
    "se révéler",
    "to prove, to turn out (to be)",
    "v"
   ],
   [
    "une circonstance",
    "a circumstance",
    "n"
   ],
   [
    "une décennie",
    "a decade",
    "n"
   ],
   [
    "dépasser",
    "to exceed, to overtake",
    "v"
   ],
   [
    "il suffit de",
    "it is enough to",
    "phrase"
   ],
   [
    "autrement dit",
    "in other words",
    "phrase"
   ],
   [
    "à bas prix",
    "on the cheap",
    "phrase"
   ],
   [
    "un défi",
    "a challenge",
    "n"
   ],
   [
    "en gros",
    "basically, roughly",
    "phrase"
   ],
   [
    "limiter",
    "to limit",
    "v"
   ],
   [
    "les dépenses",
    "expenses, spending",
    "n"
   ],
   [
    "porter sur",
    "to be about, to focus on",
    "v"
   ],
   [
    "essentiellement",
    "essentially, mainly",
    "adv"
   ],
   [
    "sacrifier",
    "to sacrifice",
    "v"
   ],
   [
    "partir du principe que",
    "to work on the assumption that",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reference, substitution and ellipsis: ces derniers, celui de, le faire, ce qui",
   "summary": "A demonstrative stands in for a noun already named: Le PIB de la Chine pourrait dépasser celui des États-Unis uses celui for “the GDP” the second time.",
   "body": [
    "**Ce dernier** picks out the last of the things just named and agrees with it: **En général, les familles n’utilisent pas de taxis à Charlotte, bien que ces derniers puissent se révéler utiles dans certaines circonstances.** Two nouns could be meant, familles and taxis; **ces derniers** settles it as the taxis. **Celui-ci** does the same job for the noun just before it: **ils préfèrent un produit même si celui-ci n'apporte aucun réel avantage** (they prefer a product even when it provides no real benefits).",
    "To compare like with like, replace the repeated noun with **celui, celle, ceux** or **celles** + **de**: **Le PIB de la Chine pourrait dépasser celui des États-Unis au cours des deux décennies à venir.** English may drop the word and compare China's GDP with “the United States”; the French sentence compares one GDP with another. In conversation: **Ce n'est pas le mien. C'est celui de mon frère.** (It's not mine. It's my brother's.)",
    "**Le faire** replaces a whole verb phrase: **Dans certaines localités, il suffit de faire bouillir l'eau pendant une minute ; dans d'autres, il faut le faire pendant plusieurs minutes.** Here le is not the water but the boiling, and **d'autres** stands for d'autres localités. **En … un** replaces “a + noun”: **un professeur est une forme de soutien, mais le petit homme trombone de Microsoft Office en est un aussi** (a teacher is a form of scaffold but so is the little paperclip man in Microsoft Office).",
    "**Ce qui** after a comma takes up the whole statement, not one noun: **Il ne dit rien, ce qui la mit en colère.** What angered her was that he said nothing.",
    "Sometimes the neatest link is silence. After a contrast, French leaves the verb out and keeps only **non** or **non plus**: **certains arrêtent de dessiner et d'autres non** (some stop drawing and some don't); **Je n'aime pas le café glacé, et elle non plus.** (I don't like iced coffee, and she doesn't either.)"
   ],
   "ex": [
    [
     "En général, les familles n’utilisent pas de taxis à Charlotte, bien que ces derniers puissent se révéler utiles dans certaines circonstances.",
     "Taxis are not generally used by families in Charlotte, though they can be of some use in certain circumstances."
    ],
    [
     "Le PIB de la Chine pourrait dépasser celui des États-Unis au cours des deux décennies à venir.",
     "China's GDP could be larger than the United States within two decades."
    ],
    [
     "Les athlètes peuvent avoir le sentiment qu'ils préfèrent un produit même si celui-ci n'apporte aucun réel avantage.",
     "Athletes may feel that they prefer a product even when it provides no real benefits."
    ],
    [
     "Dans certaines localités, il suffit de faire bouillir l'eau pendant une minute ; dans d'autres, il faut le faire pendant plusieurs minutes.",
     "In some areas boiling water for a minute is enough, in others several minutes are needed."
    ],
    [
     "Il ne dit rien, ce qui la mit en colère.",
     "He said nothing, which made her angry."
    ],
    [
     "Je n'aime pas le café glacé, et elle non plus.",
     "I don't like iced coffee, and she doesn't either."
    ]
   ],
   "drills": [
    [
     "Rewrite without repeating “le PIB”: Le PIB de la Chine pourrait dépasser le PIB des États-Unis.",
     [
      "Le PIB de la Chine pourrait dépasser celui des États-Unis."
     ]
    ],
    [
     "Join with a comma and a word that takes up the whole first statement: Il ne dit rien. Cela la mit en colère.",
     [
      "Il ne dit rien, ce qui la mit en colère."
     ]
    ],
    [
     "Shorten the second half to three words: Je n'aime pas le café glacé, et elle n'aime pas le café glacé.",
     [
      "Je n'aime pas le café glacé, et elle non plus."
     ]
    ],
    [
     "Rewrite without repeating “un produit”, using a -ci form: Ils préfèrent un produit même si ce produit n'apporte aucun réel avantage.",
     [
      "Ils préfèrent un produit même si celui-ci n'apporte aucun réel avantage."
     ]
    ],
    [
     "Say about a glass: It's not mine. It's my brother's.",
     [
      "Ce n'est pas le mien. C'est celui de mon frère."
     ]
    ]
   ],
   "mistake": [
    "Le PIB de la Chine pourrait dépasser les États-Unis.",
    "Le PIB de la Chine pourrait dépasser celui des États-Unis.",
    "Compare a GDP with a GDP: celui de stands for the repeated noun le PIB."
   ]
  },
  "dialogue": {
   "title": "On relit l'article",
   "lines": [
    [
     "A",
     "J'ai relu ton article. Dans la première phrase, tu parles des voyageurs, puis des hôtels, et tu continues avec « ces derniers ».",
     "I've read your article again. In the first sentence you talk about travellers, then hotels, and you go on with “ces derniers”."
    ],
    [
     "B",
     "Oui, les voyageurs. Ce n'est pas clair ?",
     "Yes, the travellers. Isn't that clear?"
    ],
    [
     "A",
     "Non : « ces derniers », ce sont les hôtels, ce qui change tout !",
     "No: “ces derniers” means the hotels, which changes everything!"
    ],
    [
     "B",
     "Tu as raison. Et ici : « Les prix de Paris dépassent ceux de Boston » ?",
     "You're right. And here: “Prices in Paris exceed those in Boston”?"
    ],
    [
     "A",
     "Ça, c'est parfait. Mais l'article est trop long. Certains lecteurs iront jusqu'à la fin, d'autres non.",
     "That's perfect. But the article is too long. Some readers will go all the way to the end, others won't."
    ],
    [
     "B",
     "Je veux bien le limiter à deux pages, si je peux le faire sans sacrifier mes exemples.",
     "I'm willing to limit it to two pages, if I can do so without sacrificing my examples."
    ],
    [
     "A",
     "En gros, ton article porte sur les dépenses, pas sur l'histoire des hôtels.",
     "Basically, your article is about expenses, not the history of hotels."
    ],
    [
     "B",
     "Autrement dit, il suffit d'oublier la deuxième page. Ça me fait mal, mais d'accord.",
     "In other words, I just have to forget the second page. It hurts, but all right."
    ]
   ],
   "qs": [
    {
     "q": "Who did B mean by “ces derniers”, and who does it actually refer to?",
     "a": [
      "he meant the travellers but it refers to the hotels",
      "travellers; hotels",
      "the travellers, but it means the hotels"
     ]
    },
    {
     "q": "What is the second page about, as A implies?",
     "a": [
      "the history of hotels",
      "hotel history",
      "history"
     ]
    },
    {
     "q": "On what condition will B shorten the article?",
     "a": [
      "if he can keep his examples",
      "without sacrificing the examples",
      "if he doesn't have to sacrifice his examples"
     ]
    }
   ]
  },
  "text": {
   "title": "Voir le monde à bas prix",
   "kind": "Article",
   "paras": [
    [
     "Si vous voulez voir le monde à bas prix, par nécessité, mode de vie ou défi, il existe quelques moyens de le faire.",
     "If you want to see the world on the cheap, for necessity, lifestyle or challenge, there are some ways to do that."
    ],
    [
     "En gros, on peut les classer en deux catégories : soit vous travaillez pendant votre voyage, soit vous essayez de limiter vos dépenses. Le présent article porte essentiellement sur cette dernière catégorie.",
     "Basically, they fall into two categories: Either work while you travel or try and limit your expenses. This article is focused on the latter."
    ],
    [
     "Pour ceux qui sont prêts à sacrifier le confort, le temps et la prévisibilité pour réduire les dépenses à près de zéro, consultez le voyage à budget minimum. Ces conseils partent du principe que les voyageurs ne volent pas, ne s’introduisent pas dans un lieu public, ne participent pas au marché illégal, ne mendient pas ou n’exploitent pas d’autres personnes à leur profit.",
     "For those willing to sacrifice comfort, time and predictability to push expenses down close to zero, see minimum budget travel. The advice assumes that travellers do not steal, trespass, participate in the illegal market, beg, or otherwise exploit other people for their own gain."
    ]
   ],
   "qs": [
    {
     "q": "What does “le faire” in the first paragraph stand for?",
     "a": [
      "seeing the world on the cheap",
      "to see the world on the cheap",
      "travelling cheaply"
     ]
    },
    {
     "q": "In “on peut les classer”, what does “les” refer to?",
     "a": [
      "the ways of travelling cheaply",
      "the ways",
      "the ways to see the world on the cheap"
     ]
    },
    {
     "q": "Which of the two categories is the article about?",
     "a": [
      "limiting expenses",
      "limiting your expenses",
      "the second",
      "spending less"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Arrête de tourner autour du pot ! Idioms of conflict and patience",
  "goal": "You can follow and use common idioms about quarrels, pride and patience, and hear what they imply.",
  "can": [
   "Name evasive behaviour: tourner autour du pot, faire la sourde oreille",
   "Say that patience has run out: être à bout de patience, en avoir par-dessus la tête, perdre son sang-froid",
   "Offer peace or refuse to insist: passer l'éponge, inutile de remuer le couteau dans la plaie"
  ],
  "words": [
   [
    "tourner autour du pot",
    "to beat about the bush",
    "phrase"
   ],
   [
    "faire la sourde oreille",
    "to turn a deaf ear",
    "phrase"
   ],
   [
    "rembourser",
    "to pay back",
    "v"
   ],
   [
    "remuer le couteau dans la plaie",
    "to rub salt in the wound",
    "phrase"
   ],
   [
    "passer l'éponge",
    "to wipe the slate clean",
    "phrase"
   ],
   [
    "faire comme si de rien n'était",
    "to pretend nothing happened",
    "phrase"
   ],
   [
    "perdre la face",
    "to lose face",
    "phrase"
   ],
   [
    "perdre son sang-froid",
    "to lose one's temper",
    "phrase"
   ],
   [
    "être à bout de patience",
    "to have run out of patience",
    "phrase"
   ],
   [
    "être dans de beaux draps",
    "to be in a pickle, in trouble",
    "phrase"
   ],
   [
    "en avoir par-dessus la tête",
    "to have had it up to here",
    "phrase"
   ],
   [
    "découvrir le pot aux roses",
    "to discover the truth",
    "phrase"
   ],
   [
    "quand les poules auront des dents",
    "when pigs fly",
    "phrase"
   ],
   [
    "pour un rien",
    "over nothing, at the slightest thing",
    "phrase"
   ],
   [
    "comme une traînée de poudre",
    "like wildfire",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions: what may change and what may not",
   "summary": "The verb of an idiom is conjugated, the rest is frozen: Il fait la sourde oreille means “He turns a deaf ear”, and no other article or adjective will do.",
   "body": [
    "Treat an idiom as one verb with a frozen tail. The verb takes the tense and person you need; the article, number and adjective stay. Compare **perdre la face** in **Comme il ne voulait pas perdre la face, il a refusé ma proposition de l'aider.** with **J'ai perdu la face.** (I lost face.): the tense changes, **la face** does not.",
    "In **perdre son sang-froid** the possessive is the one slot that moves, and it follows the subject: **Désolé, j'ai perdu mon sang-froid.** but **L'anarchiste a tendance à perdre son sang-froid.** (The anarchist is apt to lose his temper.) Learn which type each idiom belongs to.",
    "A small pronoun can change the meaning. With **en**, **J'en ai par-dessus la tête.** means “I've had it up to here”: you are fed up with whatever was just mentioned. Without it, **J'ai du travail par-dessus la tête.** means “I'm up to my neck in work”: there is a lot of it, and nobody is being blamed.",
    "Some idioms say the opposite of what they mean. The “fine sheets” of **Je suis dans de beaux draps.** (I'm in a pickle.) are ironic, and the future tense in **Quand les poules auront des dents !** (When pigs fly!) is a date that will never come, so as an answer it means “never”.",
    "Idioms also carry an attitude. **Arrête de tourner autour du pot et dis-moi quel est le problème !** accuses the other person of avoiding the point. **Inutile de remuer le couteau dans la plaie.** asks them not to make the pain worse. **Passons l'éponge.** (Let's wipe the slate clean.) admits there was a fault and drops it, while **Faisons comme si de rien n'était.** (Let's just pretend this didn't happen.) settles nothing."
   ],
   "ex": [
    [
     "Quand je lui demande de me rembourser, il fait la sourde oreille.",
     "When I ask him to pay me back, he turns a deaf ear."
    ],
    [
     "Arrête de tourner autour du pot et dis-moi quel est le problème !",
     "Stop beating about the bush and tell me what the problem is!"
    ],
    [
     "Inutile de remuer le couteau dans la plaie.",
     "You don't need to rub salt in the wound."
    ],
    [
     "Comme il ne voulait pas perdre la face, il a refusé ma proposition de l'aider.",
     "Because he didn't want to lose face, he refused my offer to help him."
    ],
    [
     "La rumeur s'est répandue dans la ville comme une traînée de poudre.",
     "The rumour spread through the town like wildfire."
    ],
    [
     "Il s'énerve pour un rien.",
     "He gets angry at the slightest thing."
    ]
   ],
   "drills": [
    [
     "A friend keeps avoiding the point. Use the idiom with “pot”: Stop beating about the bush and tell me what the problem is!",
     [
      "Arrête de tourner autour du pot et dis-moi quel est le problème !"
     ]
    ],
    [
     "Apologise for your outburst (a man is speaking): Sorry, I lost my temper. (sang-froid)",
     [
      "Désolé, j'ai perdu mon sang-froid."
     ]
    ],
    [
     "You are fed up with all of it. Use the idiom with “tête”: I've had it up to here.",
     [
      "J'en ai par-dessus la tête."
     ]
    ],
    [
     "You have far too much to do, but you are not complaining about anyone: I'm up to my neck in work. (the same idiom, without en)",
     [
      "J'ai du travail par-dessus la tête."
     ]
    ],
    [
     "Offer peace after a quarrel, using the idiom with “éponge”: Let's wipe the slate clean.",
     [
      "Passons l'éponge."
     ]
    ],
    [
     "Someone asks if your brother will ever tidy up. Answer ironically with the idiom about hens: When pigs fly!",
     [
      "Quand les poules auront des dents !"
     ]
    ]
   ],
   "mistake": [
    "Désolé, j'ai perdu son sang-froid.",
    "Désolé, j'ai perdu mon sang-froid.",
    "Son in the dictionary form is a slot: it changes with the subject (je … mon, il … son)."
   ]
  },
  "dialogue": {
   "title": "L'argent de Marc",
   "lines": [
    [
     "A",
     "Arrête de tourner autour du pot et dis-moi quel est le problème !",
     "Stop beating about the bush and tell me what the problem is!"
    ],
    [
     "B",
     "C'est Marc. Quand je lui demande de me rembourser, il fait la sourde oreille.",
     "It's Marc. When I ask him to pay me back, he turns a deaf ear."
    ],
    [
     "A",
     "Marc ? Il te remboursera quand les poules auront des dents !",
     "Marc? He'll pay you back when pigs fly!"
    ],
    [
     "B",
     "Merci, mais inutile de remuer le couteau dans la plaie.",
     "Thanks, but you don't need to rub salt in the wound."
    ],
    [
     "A",
     "Pardon. Il est peut-être dans de beaux draps, lui aussi, et il ne veut pas perdre la face.",
     "Sorry. Maybe he's in a pickle too, and he doesn't want to lose face."
    ],
    [
     "B",
     "Peut-être. Mais je suis à bout de patience. Hier, j'ai perdu mon sang-froid devant tout le monde.",
     "Maybe. But my patience is worn out. Yesterday I lost my temper in front of everybody."
    ],
    [
     "A",
     "Et maintenant, vous faites comme si de rien n'était ?",
     "And now you're both pretending nothing happened?"
    ],
    [
     "B",
     "Non. S'il me dit la vérité, je passe l'éponge. Sinon… j'en ai par-dessus la tête.",
     "No. If he tells me the truth, I'll wipe the slate clean. Otherwise… I've had it up to here."
    ]
   ],
   "qs": [
    {
     "q": "Does A expect Marc to pay the money back?",
     "a": [
      "no",
      "no, never",
      "never"
     ]
    },
    {
     "q": "What kinder explanation does A then suggest?",
     "a": [
      "Marc may be in trouble too and not want to lose face",
      "he is in trouble and is proud",
      "he may be in trouble himself"
     ]
    },
    {
     "q": "What would make B forgive Marc?",
     "a": [
      "the truth",
      "if Marc tells him the truth",
      "telling the truth"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal register in one exchange: du boulot aux plus brefs délais",
  "goal": "You can move between familiar and formal French within the same exchange by changing words, grammar and the way you frame a request.",
  "can": [
   "Recognise informal French by what it drops and by its words: J'ai pas besoin…, Faut que…, un truc, le boulot",
   "Frame a formal request: Verriez-vous un inconvénient à ce que…, Seriez-vous assez aimable pour…",
   "Give the same message to a friend and to a client in one go, without mixing the two styles"
  ],
  "words": [
   [
    "le boulot",
    "work, job (informal)",
    "n"
   ],
   [
    "le fric",
    "money, cash (informal)",
    "n"
   ],
   [
    "un truc",
    "a thing, something (informal)",
    "n"
   ],
   [
    "claqué",
    "exhausted, worn out (informal)",
    "adj"
   ],
   [
    "un coup de main",
    "a hand, some help (informal)",
    "n"
   ],
   [
    "un coup de fil",
    "a phone call (informal)",
    "n"
   ],
   [
    "laisse tomber !",
    "forget it!, drop it! (informal)",
    "phrase"
   ],
   [
    "s'entretenir avec",
    "to talk with (formal)",
    "v"
   ],
   [
    "voir un inconvénient à",
    "to mind, to object to",
    "phrase"
   ],
   [
    "dans les plus brefs délais",
    "as soon as possible (formal)",
    "phrase"
   ],
   [
    "faire part de",
    "to share, to tell of (formal)",
    "phrase"
   ],
   [
    "faire savoir",
    "to let (someone) know",
    "v"
   ],
   [
    "tardivement",
    "late (formal)",
    "adv"
   ],
   [
    "aimable",
    "kind",
    "adj"
   ],
   [
    "le moindre",
    "the least, any … at all",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register beyond tu and vous: words, dropped words and framed requests",
   "summary": "Choosing vous does not make a sentence formal: Faut que vous soyez plus organisé ! means “You gotta get more organized” and is informal all the same.",
   "body": [
    "Tu and vous say who you are talking to; they do not decide the style. **Verrais-tu un inconvénient à ce que je rentre tôt à la maison ?** (Would you mind if I went home early?) is careful, elaborate French to someone you call tu. **Faut que vous soyez plus organisé !** (You gotta get more organized.) is loose, informal French to someone you call vous.",
    "Informal French drops small words. **J'ai pas besoin de savoir qui vous a donné ça.** (I don't need to know who gave that to you.) has no **n'**, and **Faut que je file.** (Gotta go.) has no **il**. To change register, put them back: je **n'**ai pas besoin, **il** faut que.",
    "The words change too. Informal **On n'a plus de fric.** (We're broke.) and **C'est mon boulot.** (It's my job.) become argent and travail. Going up, parler becomes **s'entretenir**: **Je veux m'entretenir avec vous à propos de ce rapport.** (I want to talk to you about this report.) One wrong word is enough to spoil the effect: **Cela vous dérangerait-il de me dire un truc ?** (Would you mind telling me one thing?) starts in formal dress and ends with the familiar **truc**.",
    "Formal requests are wrapped in a frame. Compare the same need at three distances: **Donne-moi un coup de main.** (Lend me a hand.); **je ne refuserais pas un coup de main** (I could use some help); **Je serais très reconnaissant si vous pouviez m'aider.** (I'd be very grateful if you could help me.)",
    "When two listeners are present, change everything at the moment you turn from one to the other: the pronoun, the small words, the vocabulary and the frame. The dialogue does this twice."
   ],
   "ex": [
    [
     "Verriez-vous un inconvénient à ce que je rentre tôt chez moi ?",
     "Would you mind if I went home early?"
    ],
    [
     "Faut que vous soyez plus organisé !",
     "You gotta get more organized."
    ],
    [
     "J'ai pas besoin de savoir qui vous a donné ça.",
     "I don't need to know who gave that to you."
    ],
    [
     "Je veux m'entretenir avec vous à propos de ce rapport.",
     "I want to talk to you about this report."
    ],
    [
     "Seriez-vous assez aimable pour me donner votre numéro de téléphone ?",
     "Would you be so kind as to give me your phone number?"
    ],
    [
     "Donne-moi un coup de main.",
     "Lend me a hand."
    ]
   ],
   "drills": [
    [
     "Ask your director with the formal frame voir un inconvénient: Would you mind if I went home early? (…je rentre tôt chez moi)",
     [
      "Verriez-vous un inconvénient à ce que je rentre tôt chez moi ?"
     ]
    ],
    [
     "Make this formal with s'entretenir: Je veux parler avec vous à propos de ce rapport.",
     [
      "Je veux m'entretenir avec vous à propos de ce rapport."
     ]
    ],
    [
     "Ask a stranger very politely with aimable: Would you be so kind as to give me your phone number?",
     [
      "Seriez-vous assez aimable pour me donner votre numéro de téléphone ?"
     ]
    ],
    [
     "Ask a friend informally with passer: Lend me a hand.",
     [
      "Donne-moi un coup de main."
     ]
    ],
    [
     "Put back the missing word so that the sentence fits a formal conversation: J'ai pas besoin de savoir qui vous a donné ça.",
     [
      "Je n'ai pas besoin de savoir qui vous a donné ça."
     ]
    ],
    [
     "Write to a client with veuillez and faire savoir: Please let me know if you have any questions. (la moindre question)",
     [
      "Veuillez me faire savoir si vous avez la moindre question."
     ]
    ]
   ],
   "mistake": [
    "Seriez-vous assez aimable pour me dire un truc ?",
    "Seriez-vous assez aimable pour me dire quelque chose ?",
    "The frame is formal, so the familiar word truc clashes with it; changing only the verb form is not changing register."
   ]
  },
  "dialogue": {
   "title": "On joue la directrice",
   "lines": [
    [
     "A",
     "Je suis claquée, et demain je dois parler à la directrice. Tu me donnes un coup de main ?",
     "I'm worn out, and tomorrow I have to talk to the director. Will you give me a hand?"
    ],
    [
     "B",
     "Mais ouais ! Je suis la directrice. Vas-y, parle-moi.",
     "Of course! I'm the director. Go on, talk to me."
    ],
    [
     "A",
     "Faut que je parte plus tôt vendredi, j'ai un truc à faire.",
     "Gotta leave earlier on Friday, I've got something to do."
    ],
    [
     "B",
     "Ah non, laisse tomber ! Elle, elle n'a pas besoin de ton « truc ». Recommence.",
     "Oh no, forget it! She doesn't need your “truc”. Start again."
    ],
    [
     "A",
     "Madame, verriez-vous un inconvénient à ce que je parte plus tôt vendredi ?",
     "Madam, would you mind if I left earlier on Friday?"
    ],
    [
     "B",
     "Pas du tout. Mais je voulais m'entretenir avec vous à propos de votre rapport.",
     "Not at all. But I wanted to talk to you about your report."
    ],
    [
     "A",
     "Je vous l'enverrai dans les plus brefs délais, madame. Alors, j'étais bonne, non ?",
     "I'll send it to you as soon as possible, madam. So, I was good, wasn't I?"
    ],
    [
     "B",
     "Parfaite ! Passe-moi un coup de fil demain. Et maintenant, au boulot : le rapport !",
     "Perfect! Give me a ring tomorrow. And now, to work: the report!"
    ]
   ],
   "qs": [
    {
     "q": "What are A and B doing?",
     "a": [
      "rehearsing a conversation with the director",
      "practising",
      "role-playing the meeting with the director"
     ]
    },
    {
     "q": "Which word does B object to?",
     "a": [
      "truc",
      "un truc"
     ]
    },
    {
     "q": "In A's last line, where does she stop speaking to “the director”?",
     "a": [
      "at Alors",
      "after madame",
      "after \"madame\""
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You forgot a meeting with a client, Madame Martin. Write two messages about it: a quick text to your colleague Paul, then a formal email to Madame Martin with an apology, a request for a new date and a closing line (100–130 words in all).",
   "sub": "The text message uses informal words; the email has no informal word, keeps every ne, and frames the request.",
   "use": [
    "un coup de fil",
    "tardivement",
    "dans les plus brefs délais"
   ],
   "model": [
    "Salut Paul ! J'ai complètement oublié la réunion avec Mme Martin, je suis dans de beaux draps ! Passe-moi un coup de fil dès que tu peux, j'ai besoin d'un coup de main pour le rapport. Madame, veuillez m'excuser d'avoir oublié notre réunion d'hier et de répondre si tardivement à votre e-mail. Je regrette sincèrement de vous avoir fait perdre votre temps. J'aimerais m'entretenir avec vous et vous faire part de mes réflexions à propos du rapport. Seriez-vous assez aimable pour me proposer une autre date ? Je vous répondrai dans les plus brefs délais. Si vous avez la moindre question, n'hésitez pas à me contacter. Je vous prie d'agréer, Madame, mes salutations distinguées. Thomas Petit",
    "The same facts twice: the text to Paul is direct and idiomatic, and from “Madame” on every word, verb and request changes register."
   ]
  },
  "situations": [
   {
    "prompt": "You are on the phone with a client, Madame Martin, when your friend Paul comes in and starts telling you about a problem with the coffee machine. In one turn, tell Paul to forget it because you have to work, then return to Madame Martin, excuse yourself and ask her to let you know if she has any questions.",
    "criteria": [
     "Dismisses Paul briefly with informal words such as laisse tomber or bosser",
     "Switches completely when addressing Madame Martin: no informal word",
     "Frames the request with veuillez me faire savoir or an equally formal form"
    ],
    "model": [
     "Laisse tomber, Paul, je dois bosser ! Excusez-moi, madame. Veuillez me faire savoir si vous avez la moindre question.",
     "Forget it, Paul, I have to work! Excuse me, madam. Please let me know if you have any questions."
    ],
    "evidence": [
     "Veuillez me faire savoir si vous avez la moindre question.",
     "Please let me know if you have any questions."
    ]
   },
   {
    "prompt": "You are leaving a meeting with your friend Marie, and the director is standing at the door. In one turn, tell Marie you will give her a ring tonight, then ask the director whether she would mind if you went home early.",
    "criteria": [
     "Tells Marie with an informal expression such as un coup de fil",
     "Asks the director with a formal frame such as verriez-vous un inconvénient à ce que",
     "Does not carry any informal word over into the question to the director"
    ],
    "model": [
     "Marie, je te passe un coup de fil ce soir. Madame, verriez-vous un inconvénient à ce que je rentre tôt chez moi ?",
     "Marie, I'll give you a ring tonight. Madam, would you mind if I went home early?"
    ],
    "evidence": [
     "Verriez-vous un inconvénient à ce que je rentre tôt chez moi ?",
     "Would you mind if I went home early?"
    ]
   }
  ]
 }
]);
