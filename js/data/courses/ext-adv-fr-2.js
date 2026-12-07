import { advBlock } from './_adv.js';

// French B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FR_2 = advBlock('fr', 39, [
 {
  "level": "A1",
  "title": "Needs and states: avoir besoin de, avoir faim",
  "goal": "Say what you or others need and when someone is hungry.",
  "can": [
   "Say what you need with avoir besoin de",
   "Say the children are hungry with avoir faim",
   "Say I have to stay with il me faut"
  ],
  "words": [
   [
    "besoin",
    "need",
    "n"
   ],
   [
    "avoir besoin de",
    "to need",
    "phrase"
   ],
   [
    "faim",
    "hunger",
    "n"
   ],
   [
    "nourriture",
    "food",
    "n"
   ],
   [
    "enfants",
    "children",
    "n"
   ],
   [
    "travail",
    "work",
    "n"
   ],
   [
    "il me faut",
    "I have to",
    "phrase"
   ],
   [
    "nous",
    "we",
    "pron"
   ],
   [
    "avait",
    "had",
    "v"
   ],
   [
    "ici",
    "here",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Needs and states with avoir",
   "summary": "French says have need: Nous avons besoin de vous. means We need you.",
   "body": [
    "French uses the verb **avoir** (to have) with a noun to say what you need: **Nous avons besoin de vous.** means We need you. Literally: we have need of you.",
    "Put the thing needed after **de**: **Tom avait besoin de travail.** means Tom needed work. The past form **avait** shows the time. The small word **en** can stand for the thing: **J'en ai besoin hier.**",
    "Hunger works the same way: **Les enfants ont faim.** means The children are hungry. Having food is **J'ai de la nourriture.**",
    "For something you must do, use **il me faut** and an infinitive: **Il me faut rester ici.** means I have to stay here."
   ],
   "ex": [
    [
     "Nous avons besoin de vous.",
     "We need you."
    ],
    [
     "Tom avait besoin de travail.",
     "Tom needed work."
    ],
    [
     "J'en ai besoin hier.",
     "I need it yesterday."
    ],
    [
     "Les enfants ont faim.",
     "The children are hungry."
    ],
    [
     "J'ai de la nourriture.",
     "I have food."
    ],
    [
     "Il me faut rester ici.",
     "I have to stay here."
    ]
   ],
   "drills": [
    [
     "Say in French: We need you.",
     [
      "Nous avons besoin de vous."
     ]
    ],
    [
     "Say in French: Tom needed work.",
     [
      "Tom avait besoin de travail."
     ]
    ],
    [
     "Say in French: The children are hungry.",
     [
      "Les enfants ont faim."
     ]
    ],
    [
     "Say in French: I have food.",
     [
      "J'ai de la nourriture."
     ]
    ],
    [
     "Say in French: I have to stay here.",
     [
      "Il me faut rester ici."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At home",
   "lines": [
    [
     "A",
     "Les enfants ont faim.",
     "The children are hungry."
    ],
    [
     "B",
     "J'ai de la nourriture.",
     "I have food."
    ],
    [
     "A",
     "Nous avons besoin de vous.",
     "We need you."
    ],
    [
     "B",
     "Il me faut rester ici.",
     "I have to stay here."
    ],
    [
     "A",
     "Tom avait besoin de travail.",
     "Tom needed work."
    ],
    [
     "B",
     "J'en ai besoin hier.",
     "I need it yesterday."
    ]
   ],
   "qs": [
    {
     "q": "Who is hungry?",
     "a": [
      "The children"
     ]
    },
    {
     "q": "What does B have?",
     "a": [
      "Food"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 or 6 short sentences about a family at home: who is hungry, what you have, what is needed and what you must do.",
   "sub": "A good answer uses avoir faim, avoir besoin de and il me faut.",
   "use": [
    "besoin",
    "faim",
    "nourriture"
   ],
   "model": [
    "Nous sommes à la maison. Les enfants ont faim. J'ai de la nourriture, mais je n'ai pas de pain. Nous avons besoin de pain et de lait. Il me faut aller au magasin. Mon mari reste avec les enfants.",
    "The model uses avoir faim, avoir besoin de and il me faut."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite questions: tu and vous",
  "goal": "Ask the same question to a friend with tu and to a stranger with vous.",
  "can": [
   "Ask a friend with a tu verb and inversion: Aimes-tu… ?",
   "Ask a stranger with vous: Aimez-vous… ?",
   "Use est-ce que tu / est-ce que vous"
  ],
  "words": [
   [
    "aimes-tu",
    "do you like (tu)",
    "phrase"
   ],
   [
    "aimez-vous",
    "do you like (vous)",
    "phrase"
   ],
   [
    "es-tu",
    "are you (tu)",
    "phrase"
   ],
   [
    "êtes-vous",
    "are you (vous)",
    "phrase"
   ],
   [
    "avez-vous",
    "do you have (vous)",
    "phrase"
   ],
   [
    "voulez-vous",
    "do you want (vous)",
    "phrase"
   ],
   [
    "heureuse",
    "happy",
    "adj"
   ],
   [
    "sûr",
    "sure",
    "adj"
   ],
   [
    "problème",
    "problem",
    "n"
   ],
   [
    "manger",
    "to eat",
    "v"
   ],
   [
    "tout",
    "all",
    "pron"
   ],
   [
    "lu",
    "read (participle)",
    "v"
   ]
  ],
  "grammar": {
   "title": "The same question for a friend and for a stranger",
   "summary": "Aimes-tu le vin français ? is for a friend; Aimez-vous la mienne ? is for a stranger.",
   "body": [
    "Choose the pronoun by the person you talk to. With a friend, ask with tu: **Aimes-tu le vin français ?** With a stranger, ask with vous: **Aimez-vous la mienne ?**",
    "The verb changes with the pronoun. Compare **Es-tu sûr ?** with **Êtes-vous toujours heureuse ?** The pronoun comes after the verb in this question form.",
    "You can also keep the order and add est-ce que: **Est-ce que tu as un problème ?** to a friend, **Est-ce que vous voulez manger ?** to a stranger.",
    "Never mix the two in one sentence. Pick tu or vous and keep to it, as in **Avez-vous tout lu ?** (vous) and **Où as-tu appris le français ?** (tu)."
   ],
   "ex": [
    [
     "Aimes-tu le vin français ?",
     "Do you like French wine?"
    ],
    [
     "Aimez-vous la mienne ?",
     "Do you like mine?"
    ],
    [
     "Est-ce que tu as un problème ?",
     "Do you have a problem?"
    ],
    [
     "Est-ce que vous voulez manger ?",
     "Do you want to eat?"
    ],
    [
     "Es-tu sûr ?",
     "Are you sure?"
    ],
    [
     "Êtes-vous toujours heureuse?",
     "Are you still happy?"
    ]
   ],
   "drills": [
    [
     "To a friend (tu), say in French: Do you like French wine?",
     [
      "Aimes-tu le vin français ?"
     ]
    ],
    [
     "To a stranger (vous), say in French: Do you like mine?",
     [
      "Aimez-vous la mienne ?"
     ]
    ],
    [
     "To a friend (tu), say in French: Are you sure?",
     [
      "Es-tu sûr ?"
     ]
    ],
    [
     "To a stranger (vous), say in French: Do you want to eat?",
     [
      "Est-ce que vous voulez manger ?"
     ]
    ],
    [
     "To a friend (tu), say in French: Do you have a problem?",
     [
      "Est-ce que tu as un problème ?"
     ]
    ],
    [
     "To a stranger (vous), say in French: Did you read all of it?",
     [
      "Avez-vous tout lu ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Between friends",
   "lines": [
    [
     "A",
     "Tu es nouveau ?",
     "Are you new?"
    ],
    [
     "B",
     "Où as-tu été ?",
     "Where've you been?"
    ],
    [
     "A",
     "Es-tu perdu ?",
     "Are you lost?"
    ],
    [
     "B",
     "Tu es en retard.",
     "You are late."
    ],
    [
     "A",
     "Est-ce que tu as un problème ?",
     "Do you have a problem?"
    ],
    [
     "B",
     "Où as-tu appris le français ?",
     "Where did you learn French?"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "Whether B is new",
      "If B is new"
     ]
    },
    {
     "q": "What does B say about A at the end of the line Tu es en retard?",
     "a": [
      "That A is late",
      "You are late"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You meet a guest you do not know. Write 6 to 8 short questions to this person. Use vous each time.",
   "sub": "A good answer uses vous with the right verb, e.g. avez-vous, êtes-vous, voulez-vous, and no tu.",
   "use": [
    "avez-vous",
    "voulez-vous",
    "tout"
   ],
   "model": [
    "Comment vous appelez-vous ? Êtes-vous un ami de Marie ? D'où venez-vous ? Avez-vous trouvé la maison facilement ? Voulez-vous boire quelque chose ? Est-ce que vous voulez manger avec nous ? Est-ce que vous mangez de tout ? Avez-vous froid ?",
    "All eight questions use vous for a stranger, with inversion (avez-vous, voulez-vous) or est-ce que."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older guest you do not know. Ask her whether she is still happy.",
    "criteria": [
     "Uses vous with the verb êtes",
     "Does not use tu"
    ],
    "model": [
     "Êtes-vous toujours heureuse?",
     "Are you still happy?"
    ],
    "evidence": [
     "Êtes-vous toujours heureuse?",
     "Are you still happy?"
    ]
   },
   {
    "prompt": "You are with a close friend who has just spoken. Ask whether he is sure.",
    "criteria": [
     "Uses tu with the verb es",
     "Does not use vous"
    ],
    "model": [
     "Es-tu sûr ?",
     "Are you sure?"
    ],
    "evidence": [
     "Es-tu sûr ?",
     "Are you sure?"
    ]
   },
   {
    "prompt": "At a table with strangers, ask whether they want to eat.",
    "criteria": [
     "Uses vous with voulez",
     "Uses est-ce que"
    ],
    "model": [
     "Est-ce que vous voulez manger ?",
     "Do you want to eat?"
    ],
    "evidence": [
     "Est-ce que vous voulez manger ?",
     "Do you want to eat?"
    ]
   },
   {
    "prompt": "Ask a friend whether he likes French wine.",
    "criteria": [
     "Uses tu in the inverted form aimes-tu",
     "Does not use vous"
    ],
    "model": [
     "Aimes-tu le vin français ?",
     "Do you like French wine?"
    ],
    "evidence": [
     "Aimes-tu le vin français ?",
     "Do you like French wine?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Informal and polite: te and vous as objects",
  "goal": "Use te with a friend and vous with a stranger as the object of the verb.",
  "can": [
   "Say I'll see you with te for a friend: Je te verrai",
   "Say we need you with vous for a stranger: Nous avons besoin de vous",
   "Use t' before a vowel: t'avoir rencontré"
  ],
  "words": [
   [
    "te",
    "you (friend, object)",
    "pron"
   ],
   [
    "t'",
    "you (friend, before a vowel)",
    "pron"
   ],
   [
    "vous",
    "you (stranger, object or subject)",
    "pron"
   ],
   [
    "verrai",
    "I will see",
    "v"
   ],
   [
    "rêves",
    "dreams",
    "n"
   ],
   [
    "rencontré",
    "met",
    "v"
   ],
   [
    "revoir",
    "to see again",
    "v"
   ],
   [
    "apprécie",
    "likes, appreciates",
    "v"
   ],
   [
    "aider",
    "to help",
    "v"
   ],
   [
    "surprise",
    "surprise",
    "n"
   ],
   [
    "occupé",
    "busy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "te or vous after the verb is chosen",
   "summary": "Je te verrai dans mes rêves. is for a friend; Je me réjouis de vous revoir bientôt. is for a stranger.",
   "body": [
    "The choice of pronoun shows who you are talking to. For a friend, the object is **te**: **Je te verrai dans mes rêves.** (I'll see you in my dreams) or **Je te veux hors d'ici.**",
    "Before a vowel te becomes **t'**: **Je suis si content de t'avoir rencontré.** means I am so happy that I met you.",
    "For a stranger, the object is **vous**: **Je me réjouis de vous revoir bientôt.** and **Nous avons besoin de vous.** Here vous follows de; in **Je pense qu'il vous apprécie.** it comes before the verb.",
    "Keep to one pronoun in a conversation. In **Je suis certaine que vous êtes occupé.** vous is the subject and again points to a stranger."
   ],
   "ex": [
    [
     "Je te verrai dans mes rêves.",
     "I'll see you in my dreams."
    ],
    [
     "Je pense qu'il vous apprécie.",
     "I think he likes you."
    ],
    [
     "Je suis si content de t'avoir rencontré.",
     "I am so happy that I met you."
    ],
    [
     "Je me réjouis de vous revoir bientôt.",
     "I look forward to meeting you again soon."
    ],
    [
     "Nous avons besoin de vous.",
     "We need you."
    ],
    [
     "Je te veux hors d'ici.",
     "I want you out of here."
    ]
   ],
   "drills": [
    [
     "To a friend (tu), say in French: I'll see you in my dreams.",
     [
      "Je te verrai dans mes rêves."
     ]
    ],
    [
     "To a stranger (vous), say in French: I look forward to meeting you again soon.",
     [
      "Je me réjouis de vous revoir bientôt."
     ]
    ],
    [
     "To a friend (tu), say in French: I am so happy that I met you.",
     [
      "Je suis si content de t'avoir rencontré."
     ]
    ],
    [
     "To a stranger (vous), say in French: We need you.",
     [
      "Nous avons besoin de vous."
     ]
    ],
    [
     "To a friend (tu), say in French: I want you out of here.",
     [
      "Je te veux hors d'ici."
     ]
    ],
    [
     "About a stranger you address as vous, say in French: I think he likes you.",
     [
      "Je pense qu'il vous apprécie."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting a stranger",
   "lines": [
    [
     "A",
     "En effet, c'est une belle surprise de vous voir ici.",
     "In fact, it's a great surprise to see you here."
    ],
    [
     "B",
     "Je me réjouis de vous revoir bientôt.",
     "I look forward to meeting you again soon."
    ],
    [
     "A",
     "Je suis certaine que vous êtes occupé.",
     "I'm sure you're busy."
    ],
    [
     "B",
     "Nous avons besoin de vous.",
     "We need you."
    ],
    [
     "A",
     "Cette personne va vous aider.",
     "This person will help you."
    ],
    [
     "B",
     "Laissez-moi vous aider.",
     "Let me help you."
    ]
   ],
   "qs": [
    {
     "q": "What does A say it is to see B here?",
     "a": [
      "A great surprise",
      "A surprise"
     ]
    },
    {
     "q": "What does B offer at the end?",
     "a": [
      "To help",
      "To help A"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet a stranger and tell them you look forward to seeing them again soon. Use the polite pronoun.",
    "criteria": [
     "Uses the polite pronoun vous",
     "Does not use the informal te"
    ],
    "model": [
     "Je me réjouis de vous revoir bientôt.",
     "I look forward to meeting you again soon."
    ],
    "evidence": [
     "Je me réjouis de vous revoir bientôt.",
     "I look forward to meeting you again soon."
    ]
   },
   {
    "prompt": "You say goodbye to a close friend and tell them you will see them in your dreams. Use the informal pronoun.",
    "criteria": [
     "Uses the informal object pronoun te",
     "Does not use the polite pronoun vous"
    ],
    "model": [
     "Je te verrai dans mes rêves.",
     "I'll see you in my dreams."
    ],
    "evidence": [
     "Je te verrai dans mes rêves.",
     "I'll see you in my dreams."
    ]
   },
   {
    "prompt": "You tell a stranger that your team needs them. Use the polite pronoun after de.",
    "criteria": [
     "Uses the polite pronoun vous after de",
     "Does not use the informal te"
    ],
    "model": [
     "Nous avons besoin de vous.",
     "We need you."
    ],
    "evidence": [
     "Nous avons besoin de vous.",
     "We need you."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite and informal requests: pourriez-vous, veuillez, peux-tu",
  "goal": "Make a request to a stranger with vous and to a friend with tu.",
  "can": [
   "Ask a stranger with the conditional: Pourriez-vous… ?",
   "Ask a friend with the present: Peux-tu… ?",
   "Add s'il vous plaît for a stranger and use veuillez + infinitive"
  ],
  "words": [
   [
    "peux-tu",
    "can you (tu)",
    "phrase"
   ],
   [
    "veuillez",
    "please (+ infinitive)",
    "phrase"
   ],
   [
    "reculer",
    "to step back",
    "v"
   ],
   [
    "répéter",
    "to repeat",
    "v"
   ],
   [
    "suivre",
    "to follow",
    "v"
   ],
   [
    "doigt",
    "finger",
    "n"
   ],
   [
    "vin",
    "wine",
    "n"
   ],
   [
    "raison",
    "reason",
    "n"
   ],
   [
    "dis-moi",
    "tell me (tu)",
    "phrase"
   ],
   [
    "parlez-moi",
    "talk to me (vous)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Requests for a stranger and for a friend",
   "summary": "Pourriez-vous reculer, s'il vous plaît ? is for a stranger; Peux-tu répéter ça ? is for a friend.",
   "body": [
    "To ask a stranger, use **vous** and the conditional with **s'il vous plaît**: **Pourriez-vous reculer, s'il vous plaît ?** means Would you please step back?",
    "To ask a friend, use **tu** and the present: **Peux-tu répéter ça ?** means Could you repeat that? No s'il vous plaît is needed.",
    "Orders show the same split. A friend hears **Dis-moi la raison pour laquelle tu étais en retard à l'école.** A stranger hears **Veuillez suivre mon doigt sans bouger votre tête.** Veuillez comes before an infinitive.",
    "In a shop, the short form is **Du vin rouge, s'il vous plait.** Vous appears even in the fixed phrase. With **Parlez-moi !** the imperative also takes the vous ending -ez."
   ],
   "ex": [
    [
     "Pourriez-vous reculer, s'il vous plaît ?",
     "Would you please step back?"
    ],
    [
     "Peux-tu répéter ça ?",
     "Could you repeat that?"
    ],
    [
     "Veuillez suivre mon doigt sans bouger votre tête.",
     "Please follow my finger without moving your head."
    ],
    [
     "Dis-moi la raison pour laquelle tu étais en retard à l'école.",
     "Tell me the reason why you were late for school."
    ],
    [
     "Du vin rouge, s'il vous plait.",
     "Red wine, please."
    ],
    [
     "Parlez-moi !",
     "Talk to me!"
    ]
   ],
   "drills": [
    [
     "To a stranger (vous), say in French: Would you please step back?",
     [
      "Pourriez-vous reculer, s'il vous plaît ?"
     ]
    ],
    [
     "To a friend (tu), say in French: Could you repeat that?",
     [
      "Peux-tu répéter ça ?"
     ]
    ],
    [
     "To a stranger (vous), say in French: Please follow my finger without moving your head.",
     [
      "Veuillez suivre mon doigt sans bouger votre tête."
     ]
    ],
    [
     "To a friend (tu), say in French: Tell me the reason why you were late for school.",
     [
      "Dis-moi la raison pour laquelle tu étais en retard à l'école."
     ]
    ],
    [
     "To a stranger (vous), say in French: Red wine, please.",
     [
      "Du vin rouge, s'il vous plait."
     ]
    ],
    [
     "To a stranger (vous), say in French: Talk to me!",
     [
      "Parlez-moi !"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a clinic",
   "lines": [
    [
     "A",
     "Veuillez suivre mon doigt sans bouger votre tête.",
     "Please follow my finger without moving your head."
    ],
    [
     "B",
     "Peux-tu répéter ça ?",
     "Could you repeat that?"
    ],
    [
     "A",
     "Pourriez-vous reculer, s'il vous plaît ?",
     "Would you please step back?"
    ],
    [
     "B",
     "Parlez-moi !",
     "Talk to me!"
    ],
    [
     "A",
     "Du vin rouge, s'il vous plait.",
     "Red wine, please."
    ],
    [
     "B",
     "Dis-moi la raison pour laquelle tu étais en retard à l'école.",
     "Tell me the reason why you were late for school."
    ]
   ],
   "qs": [
    {
     "q": "What does A first ask B to follow?",
     "a": [
      "The finger",
      "A finger",
      "My finger"
     ]
    },
    {
     "q": "What does A order at the end?",
     "a": [
      "Red wine"
     ]
    }
   ]
  },
  "text": {
   "title": "Two sets of requests",
   "kind": "Article",
   "paras": [
    [
     "Veuillez suivre mon doigt sans bouger votre tête. Pourriez-vous reculer, s'il vous plaît ?",
     "Please follow my finger without moving your head. Would you please step back?"
    ],
    [
     "Peux-tu répéter ça ? Dis-moi la raison pour laquelle tu étais en retard à l'école.",
     "Could you repeat that? Tell me the reason why you were late for school."
    ],
    [
     "Du vin rouge, s'il vous plait. Parlez-moi !",
     "Red wine, please. Talk to me!"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the second paragraph use?",
     "a": [
      "Tu"
     ]
    },
    {
     "q": "Which pronoun does the first paragraph use?",
     "a": [
      "Vous"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a gate. A stranger stands too close. Ask them politely to step back.",
    "criteria": [
     "Uses vous with the conditional pourriez",
     "Includes s'il vous plaît"
    ],
    "model": [
     "Pourriez-vous reculer, s'il vous plaît ?",
     "Would you please step back?"
    ],
    "evidence": [
     "Pourriez-vous reculer, s'il vous plaît ?",
     "Would you please step back?"
    ]
   },
   {
    "prompt": "Your friend has mumbled. Ask whether they can repeat it.",
    "criteria": [
     "Uses tu with peux",
     "Does not use s'il vous plaît"
    ],
    "model": [
     "Peux-tu répéter ça ?",
     "Could you repeat that?"
    ],
    "evidence": [
     "Peux-tu répéter ça ?",
     "Could you repeat that?"
    ]
   },
   {
    "prompt": "You order at a counter from a stranger. Ask for red wine politely.",
    "criteria": [
     "Names the wine",
     "Ends with s'il vous plait"
    ],
    "model": [
     "Du vin rouge, s'il vous plait.",
     "Red wine, please."
    ],
    "evidence": [
     "Du vin rouge, s'il vous plait.",
     "Red wine, please."
    ]
   },
   {
    "prompt": "You are a doctor and ask a patient you do not know to follow your finger.",
    "criteria": [
     "Uses veuillez with an infinitive",
     "Uses votre, not ta"
    ],
    "model": [
     "Veuillez suivre mon doigt sans bouger votre tête.",
     "Please follow my finger without moving your head."
    ],
    "evidence": [
     "Veuillez suivre mon doigt sans bouger votre tête.",
     "Please follow my finger without moving your head."
    ]
   }
  ]
 }
]);
