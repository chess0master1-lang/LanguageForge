import { advBlock } from './_adv.js';

// Portuguese B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PT_2 = advBlock('pt', 36, [
 {
  "level": "A1",
  "title": "Saying no: não, nunca, ninguém",
  "goal": "I can say what is not true about me with não, nunca and ninguém.",
  "can": [
   "I can say Não sou alto and Não estou velho.",
   "I can say Nunca choro for something that never happens.",
   "I can say Ninguém me viu."
  ],
  "words": [
   [
    "alto",
    "tall",
    "adj"
   ],
   [
    "careca",
    "bald",
    "adj"
   ],
   [
    "velho",
    "old",
    "adj"
   ],
   [
    "frio",
    "cold",
    "n"
   ],
   [
    "nunca",
    "never",
    "adv"
   ],
   [
    "ninguém",
    "nobody",
    "n"
   ],
   [
    "choro",
    "I cry",
    "v"
   ],
   [
    "ocupado",
    "busy",
    "adj"
   ],
   [
    "verdade",
    "truth",
    "n"
   ],
   [
    "nem",
    "not even",
    "adv"
   ],
   [
    "saber",
    "to know",
    "v"
   ]
  ],
  "grammar": {
   "title": "Negation with não",
   "summary": "Put não before the verb: Não sou alto. (I'm not tall.)",
   "body": [
    "Portuguese makes a sentence negative with the particle **não**, placed directly before the verb. Compare Não sou alto. (I'm not tall.) and Não sou careca. (I'm not bald.)",
    "The same word works with estar: Não estou velho. (I am not old.) and with weather: Não faz frio. (It's not cold.) Não está fazendo frio. says the same thing.",
    "Some negative words stand alone before the verb, with no não: **Nunca choro.** (I never cry.) and **Ninguém me viu.** (Nobody saw me.)",
    "Use **nem** to mean not even: Não quero nem saber. (I don't even want to know.) A question needs no special word: Ele está ocupado? (Is he busy?) only changes the intonation."
   ],
   "ex": [
    [
     "Não estou velho.",
     "I am not old."
    ],
    [
     "Não sou alto.",
     "I'm not tall."
    ],
    [
     "Não sou careca.",
     "I'm not bald."
    ],
    [
     "Não faz frio.",
     "It's not cold."
    ],
    [
     "Nunca choro.",
     "I never cry."
    ],
    [
     "Ninguém me viu.",
     "Nobody saw me."
    ]
   ],
   "drills": [
    [
     "Say in Portuguese: I am not tall.",
     [
      "Não sou alto."
     ]
    ],
    [
     "Say in Portuguese: I am not old.",
     [
      "Não estou velho."
     ]
    ],
    [
     "Say in Portuguese: I'm not bald.",
     [
      "Não sou careca."
     ]
    ],
    [
     "Say in Portuguese: It's not cold.",
     [
      "Não faz frio.",
      "Não está fazendo frio."
     ]
    ],
    [
     "Say in Portuguese: I never cry.",
     [
      "Nunca choro.",
      "Eu nunca choro."
     ]
    ],
    [
     "Say in Portuguese: Nobody saw me.",
     [
      "Ninguém me viu."
     ]
    ]
   ],
   "mistake": [
    "Eu sou não alto.",
    "Não sou alto.",
    "Não goes directly before the verb: Não sou alto."
   ]
  },
  "dialogue": {
   "title": "Você é alto?",
   "lines": [
    [
     "A",
     "Você é alto?",
     "Are you tall?"
    ],
    [
     "B",
     "Não sou alto.",
     "I'm not tall."
    ],
    [
     "A",
     "Você é careca?",
     "Are you bald?"
    ],
    [
     "B",
     "Não sou careca.",
     "I'm not bald."
    ],
    [
     "A",
     "Está velho?",
     "Are you old?"
    ],
    [
     "B",
     "Não estou velho.",
     "I am not old."
    ]
   ],
   "qs": [
    {
     "q": "Is B tall?",
     "a": [
      "No",
      "He is not tall"
     ]
    },
    {
     "q": "Is B old?",
     "a": [
      "No",
      "He is not old"
     ]
    }
   ]
  },
  "text": {
   "title": "Nunca choro",
   "kind": "Story",
   "paras": [
    [
     "Não sou alto. Não sou careca. Não estou velho.",
     "I'm not tall. I'm not bald. I am not old."
    ],
    [
     "Não faz frio. Não está fazendo frio.",
     "It's not cold. It's not cold."
    ],
    [
     "Tom disse não. Nunca choro. Ninguém me viu.",
     "Tom said no. I never cry. Nobody saw me."
    ]
   ],
   "qs": [
    {
     "q": "Is the speaker old?",
     "a": [
      "No",
      "He is not old"
     ]
    },
    {
     "q": "Who saw the speaker?",
     "a": [
      "Nobody",
      "No one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about yourself, saying what you are not and what you never do. Use não or nunca before the verb each time.",
   "sub": "Each sentence is negative, with não, nunca or ninguém before the verb, and uses words from this unit.",
   "use": [
    "alto",
    "velho",
    "nunca"
   ],
   "model": [
    "Não sou alto. Não sou velho e não sou careca. Nunca choro. Nunca bebo café à noite. Não trabalho no domingo. Ninguém me chama de senhor.",
    "Every sentence is negative and puts the negative word before the verb."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Can and know how: poder and saber",
  "goal": "I can say what I can do, what I may do, and what I know how to do.",
  "can": [
   "I can ask Posso usar isso?",
   "I can say Nós não podemos ir.",
   "I can say Eu sei cantar for a learned skill."
  ],
  "words": [
   [
    "cantar",
    "to sing",
    "v"
   ],
   [
    "esquiar",
    "to ski",
    "v"
   ],
   [
    "nadar",
    "to swim",
    "v"
   ],
   [
    "usar",
    "to use",
    "v"
   ],
   [
    "ler",
    "to read",
    "v"
   ],
   [
    "vir",
    "to come",
    "v"
   ],
   [
    "ficar",
    "to stay",
    "v"
   ],
   [
    "consegue",
    "can, manages to",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ability and permission",
   "summary": "Use posso, pode, podemos with an infinitive: Eu posso esperar. (I can wait.)",
   "body": [
    "The verb **poder** is followed directly by an infinitive: Eu posso esperar. (I can wait.) and Ela pode vir. (She can come.) It also asks for permission: Posso usar isso? (Can I use it?) and Posso ir? (May I go?)",
    "The negative puts não first: Nós não podemos ir. (We can't go.)",
    "For a learned skill use **saber** with an infinitive: Eu sei cantar. (I can sing.) and Eu não sei esquiar. (I can't ski.)",
    "To ask whether someone manages to do something, use **conseguir**: Você consegue ler? (Can you read?)"
   ],
   "ex": [
    [
     "Eu posso esperar.",
     "I can wait."
    ],
    [
     "Eu sei cantar.",
     "I can sing."
    ],
    [
     "Nós não podemos ir.",
     "We can't go."
    ],
    [
     "Eu não sei esquiar.",
     "I can't ski."
    ],
    [
     "Você consegue ler?",
     "Can you read?"
    ],
    [
     "Posso usar isso?",
     "Can I use it?"
    ]
   ],
   "drills": [
    [
     "Say in Portuguese: I can wait.",
     [
      "Eu posso esperar."
     ]
    ],
    [
     "Say in Portuguese: I can sing (I know how).",
     [
      "Eu sei cantar."
     ]
    ],
    [
     "Say in Portuguese: We can't go.",
     [
      "Nós não podemos ir."
     ]
    ],
    [
     "Say in Portuguese: I can't ski (I don't know how).",
     [
      "Eu não sei esquiar."
     ]
    ],
    [
     "Say in Portuguese: Can you read?",
     [
      "Você consegue ler?"
     ]
    ],
    [
     "Say in Portuguese: Can I use it?",
     [
      "Posso usar isso?"
     ]
    ]
   ],
   "mistake": [
    "Eu posso a esperar.",
    "Eu posso esperar.",
    "Poder takes the infinitive directly, with no a: Eu posso esperar."
   ]
  },
  "dialogue": {
   "title": "Posso usar isso?",
   "lines": [
    [
     "A",
     "Posso usar isso?",
     "Can I use it?"
    ],
    [
     "B",
     "Pode usar.",
     "You can use it."
    ],
    [
     "A",
     "Eu posso ficar?",
     "Can I stay?"
    ],
    [
     "B",
     "Pode ficar.",
     "You can stay."
    ],
    [
     "A",
     "Você sabe esquiar?",
     "Do you know how to ski?"
    ],
    [
     "B",
     "Eu não sei esquiar.",
     "I can't ski."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to use?",
     "a": [
      "It",
      "This"
     ]
    },
    {
     "q": "Can B ski?",
     "a": [
      "No",
      "B cannot ski"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write six to eight short sentences about what you can and cannot do, and ask one question with posso.",
   "sub": "Uses posso, pode or podemos with an infinitive, saber for a skill, and não for what is not possible.",
   "use": [
    "cantar",
    "esquiar"
   ],
   "model": [
    "Eu sei cantar e sei tocar piano. Não sei esquiar, mas quero aprender. Hoje não posso sair, porque tenho que trabalhar. Amanhã posso ajudar você. Minha irmã também pode vir. Ela sabe cozinhar muito bem. Nós podemos jantar juntos. Posso usar a sua cozinha?",
    "The model uses poder and saber with an infinitive, one permission question, and não for a limit."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Formal and informal register: tu, você, o senhor, and polite requests",
  "goal": "I can choose tu, você or o senhor / a senhora, and a polite request or a bare command, to fit who I address, and switch within one task.",
  "can": [
   "I can tell tu (Tu és forte.) from você (Você tem meu dinheiro?) and o senhor / a senhora (A senhora fala alemão?).",
   "I can ask politely with Poderia falar mais rápido, por favor? rather than a bare command like Tem cuidado!",
   "I can switch register inside one task: A senhora fala alemão? to a stranger, Tu estás comigo? to a friend."
  ],
  "words": [
   [
    "senhor",
    "sir, Mr (formal you)",
    "n"
   ],
   [
    "senhora",
    "madam, Mrs (formal you)",
    "n"
   ],
   [
    "rápido",
    "fast, quickly",
    "adv"
   ],
   [
    "cuidado",
    "care, caution",
    "n"
   ],
   [
    "fica",
    "stay (tu command)",
    "v"
   ],
   [
    "diga",
    "say, tell (formal command)",
    "v"
   ],
   [
    "momento",
    "moment",
    "n"
   ],
   [
    "alemão",
    "German",
    "n"
   ],
   [
    "comigo",
    "with me",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register: tu, você, o senhor, request or command",
   "summary": "Three ways to say you: Tu és forte. (informal), Você tem meu dinheiro? (neutral), A senhora fala alemão? (formal).",
   "body": [
    "The course already teaches the contrast. At this level the task is to keep the choice consistent and to switch it deliberately. Informal tu takes its own verb forms: **Tu és forte.** (You're strong.) and **Tu estás comigo?** (Are you with me?). **Você** is the everyday form: **Você tem meu dinheiro?** (Do you have my money?)",
    "For a formal address use **o senhor** or **a senhora** with the third-person verb: **O senhor fala francês?** (Do you know French?) and **A senhora fala alemão?** (Do you speak German?) The glosses show the same meaning, you; what changes is the register.",
    "A request to someone you address formally is softened with the conditional **poderia** and por favor: **Poderia falar mais rápido, por favor?** (Could you please speak faster?) and **Por favor, você poderia falar um pouco mais devagar?** (Could you please speak a little bit more slowly?)",
    "Among friends a bare command is normal: **Tem cuidado!** (Be careful!) and **Por favor, fica!** (Please stay!) With someone you address formally the command takes por favor and the formal form: **Diga isso em francês, por favor.** (Please say it in French.)",
    "In one task, keep each person in their own register: a stranger gets A senhora fala alemão?, a friend next to you gets Tu estás comigo?"
   ],
   "ex": [
    [
     "Tu és forte.",
     "You're strong. (tu, informal)"
    ],
    [
     "Você tem meu dinheiro?",
     "Do you have my money? (você)"
    ],
    [
     "A senhora fala alemão?",
     "Do you speak German? (formal)"
    ],
    [
     "O senhor fala francês?",
     "Do you know French? (formal)"
    ],
    [
     "Poderia falar mais rápido, por favor?",
     "Could you please speak faster? (polite request)"
    ],
    [
     "Tem cuidado!",
     "Be careful! (bare command to a friend)"
    ]
   ],
   "drills": [
    [
     "To a friend (tu), say: You're strong.",
     [
      "Tu és forte."
     ]
    ],
    [
     "To a woman you address formally, say: Do you speak German?",
     [
      "A senhora fala alemão?"
     ]
    ],
    [
     "To a man you address formally, say: Do you know French?",
     [
      "O senhor fala francês?"
     ]
    ],
    [
     "Politely, to someone you address formally, say: Could you please speak faster?",
     [
      "Poderia falar mais rápido, por favor?"
     ]
    ],
    [
     "To a friend, as a plain command, say: Be careful!",
     [
      "Tem cuidado!"
     ]
    ],
    [
     "To a friend (tu), say: Are you with me?",
     [
      "Tu estás comigo?"
     ]
    ]
   ],
   "mistake": [
    "Tu estás aí dentro?",
    "A senhora está aí dentro?",
    "To a woman you address formally use a senhora, not tu, with the third-person verb."
   ]
  },
  "dialogue": {
   "title": "No balcão",
   "lines": [
    [
     "A",
     "Poderia falar mais rápido, por favor?",
     "Could you please speak faster?"
    ],
    [
     "B",
     "Só um momento, por favor.",
     "Just one moment, please."
    ],
    [
     "A",
     "O senhor fala francês?",
     "Do you know French?"
    ],
    [
     "B",
     "A senhora fala alemão?",
     "Do you speak German?"
    ],
    [
     "A",
     "Uma vez mais, por favor.",
     "One more time, please."
    ],
    [
     "B",
     "Pode falar comigo se quiser.",
     "Talk to me if you want."
    ]
   ],
   "qs": [
    {
     "q": "How does A ask B to speak faster?",
     "a": [
      "With poderia and por favor",
      "Politely"
     ]
    },
    {
     "q": "Which register do A and B use with each other?",
     "a": [
      "Formal",
      "O senhor / a senhora"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a negotiation with a client you address formally. Ask politely that they speak faster, without a bare command.",
    "criteria": [
     "Uses the polite request with poderia",
     "Adds por favor",
     "Does not use tu or a bare command"
    ],
    "model": [
     "Poderia falar mais rápido, por favor?",
     "Could you please speak faster?"
    ],
    "evidence": [
     "Poderia falar mais rápido, por favor?",
     "Could you please speak faster?"
    ]
   },
   {
    "prompt": "You are with a close friend who is about to rush off. Warn them informally with a plain command, as friends do.",
    "criteria": [
     "Uses the tu command tem cuidado",
     "Does not use senhor or poderia",
     "Keeps the tone casual"
    ],
    "model": [
     "Tem cuidado!",
     "Be careful!"
    ],
    "evidence": [
     "Tem cuidado!",
     "Be careful!"
    ]
   },
   {
    "prompt": "Held-back task. At a counter you first ask an older woman, addressed formally, whether she speaks German, then you turn to your friend and ask in tu whether he is with you. Switch register between the two.",
    "criteria": [
     "Uses a senhora with the woman",
     "Uses tu with the friend: Tu estás",
     "Switches register cleanly in one task"
    ],
    "model": [
     "A senhora fala alemão? Tu estás comigo?",
     "Do you speak German? Are you with me?"
    ],
    "evidence": [
     "A senhora fala alemão?",
     "Do you speak German?"
    ]
   }
  ]
 }
]);
