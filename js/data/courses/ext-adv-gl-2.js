import { advBlock } from './_adv.js';

// Galician B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GL_2 = advBlock('gl', 32, [
 {
  "level": "A1",
  "title": "Non: saying no",
  "goal": "Say that something is not so, using non before the verb and the negative words ningún, ninguén, nada and nunca.",
  "can": [
   "I can negate a verb with non: Non son médico; Non entendo.",
   "I can say I need nothing: Non preciso nada.",
   "I can say there is none with Non hai ningún / ningunha."
  ],
  "words": [
   [
    "nada",
    "nothing, anything",
    "pron"
   ],
   [
    "ningún",
    "none, no (masculine)",
    "pron"
   ],
   [
    "ningunha",
    "none, no (feminine)",
    "pron"
   ],
   [
    "ninguén",
    "nobody, no one",
    "pron"
   ],
   [
    "nunca",
    "never",
    "adv"
   ],
   [
    "nin",
    "nor, not even",
    "conj"
   ],
   [
    "tampouco",
    "neither, not either",
    "adv"
   ],
   [
    "preciso",
    "I need",
    "verb"
   ],
   [
    "estúpido",
    "stupid",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Negation with non",
   "summary": "Put non before the verb: Non son médico means “I am not a doctor”.",
   "body": [
    "To make a sentence negative, put **non** directly before the verb: **Non son médico** (“I’m not a doctor”), **Non entendo** (“I don’t understand”), **Non ten fame** (“He is not hungry”). When a subject pronoun is added it comes before non: **El non é estúpido** (“He’s not stupid”).",
    "Negative words such as **nada** (“nothing”) stay after the verb together with non: **Non preciso nada** means “I don’t need anything”. In the same way **Non hai ningún** and **Non hai ningunha** both mean “There aren’t any”; ningún goes with masculine nouns and ningunha with feminine ones.",
    "**Ninguén** (“nobody”) can stand in front of the verb: **A ninguén lle gusta a guerra** (“No one likes war”). Likewise **Nunca coñeceu o amor** (“He has never known love”) has nunca before the verb and no non beside it. Nin (“not even”) appears in **Non teño nin idea de onde estou** (“I have no idea where I am”)."
   ],
   "ex": [
    [
     "Non son médico.",
     "I'm not a doctor."
    ],
    [
     "El non é estúpido.",
     "He's not stupid."
    ],
    [
     "Non ten fame.",
     "He is not hungry."
    ],
    [
     "Non preciso nada.",
     "I don't need anything."
    ],
    [
     "Non hai ningún.",
     "There aren't any."
    ],
    [
     "A ninguén lle gusta a guerra.",
     "No one likes war."
    ]
   ],
   "drills": [
    [
     "Say in Galician: I’m not a doctor.",
     [
      "Non son médico."
     ]
    ],
    [
     "Say in Galician: I don’t understand.",
     [
      "Non entendo."
     ]
    ],
    [
     "Say in Galician: He is not hungry.",
     [
      "Non ten fame."
     ]
    ],
    [
     "Say in Galician: I don’t need anything.",
     [
      "Non preciso nada."
     ]
    ],
    [
     "Say in Galician: He’s not stupid.",
     [
      "El non é estúpido."
     ]
    ],
    [
     "Say in Galician: No one likes war.",
     [
      "A ninguén lle gusta a guerra."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Non, grazas",
   "lines": [
    [
     "A",
     "Que pasou?",
     "What happened?"
    ],
    [
     "B",
     "Non entendo.",
     "I don't understand."
    ],
    [
     "A",
     "Tes fame?",
     "Are you hungry?"
    ],
    [
     "B",
     "Non teño fame.",
     "I'm not hungry."
    ],
    [
     "A",
     "Necesitas axuda.",
     "You need help."
    ],
    [
     "B",
     "Non preciso nada.",
     "I don't need anything."
    ],
    [
     "A",
     "Tes frío?",
     "Are you cold?"
    ],
    [
     "B",
     "Non, grazas.",
     "No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about needing help?",
     "a": [
      "nothing is needed",
      "he does not need anything"
     ]
    },
    {
     "q": "Is B hungry?",
     "a": [
      "no",
      "he is not hungry"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Galician saying what you are not and what you do not have or need, for example that you are not a doctor, do not understand and need nothing. Put non directly before each verb.",
   "sub": "Each sentence has non before the verb; at least one uses a negative word such as nada or ningún.",
   "use": [
    "nada"
   ],
   "model": [
    "Non son médico. Non entendo. Non teño nin idea de onde estou. Non preciso nada. Non hai ningún.",
    "Every verb has non before it, and the text ends with a negative word after the verb."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite you: estás and está",
  "goal": "Pick the informal or the polite way of asking someone a question about themselves.",
  "can": [
   "I can ask a friend ¿Estás ocupado hoxe? and a person I address politely ¿Está ocupado hoxe?.",
   "I can ask Onde vas? informally and Que vai tomar? politely.",
   "I can ask politely for something with Gustaríame un vaso de auga."
  ],
  "words": [
   [
    "vostede",
    "you (polite)",
    "pron"
   ],
   [
    "estás",
    "you are (informal)",
    "verb"
   ],
   [
    "está",
    "you are (polite), he/she is",
    "verb"
   ],
   [
    "ocupado",
    "busy",
    "adj"
   ],
   [
    "traballas",
    "you work (informal)",
    "verb"
   ],
   [
    "tes",
    "you have (informal)",
    "verb"
   ],
   [
    "onde",
    "where",
    "adv"
   ],
   [
    "vas",
    "you go (informal)",
    "verb"
   ],
   [
    "vai",
    "you go (polite), he/she goes",
    "verb"
   ],
   [
    "gustaríame",
    "I would like",
    "verb"
   ],
   [
    "vaso",
    "glass",
    "n"
   ],
   [
    "auga",
    "water",
    "n"
   ],
   [
    "benvido",
    "welcome",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal ti, polite vostede",
   "summary": "Galician asks friends ¿Estás ocupado hoxe? and addresses others politely with the third-person form ¿Está ocupado hoxe?.",
   "body": [
    "Galician has an informal “you” (**ti**, with verb forms like **estás**, **vas**, **traballas**, **tes**) and a polite “you” (**vostede**), which takes the same verb forms as “he/she”. The course summary lists vostede next to el / ela, and the corpus shows the effect in a pair glossed identically: **¿Estás ocupado hoxe?** and **¿Está ocupado hoxe?** both mean “Are you busy today?”. The difference is register: -s for a friend, no -s for a polite “you”.",
    "The same holds for “go”: the informal **Onde vas?** (“Where are you going?”) has vas, while the café phrase **Que vai tomar?** (“What will you have?”) uses vai. Compare the informal **Traballas esta noite?** (“Are you working tonight?”).",
    "For a plural “you” the corpus has a vós form: **Tendes frío?** and the informal singular **Tes frío?** are both glossed “Are you cold?”. So -des is not the polite form; it addresses more than one person.",
    "Polite requests soften the verb. **Gustaríame un vaso de auga** (“I’d like a glass of water”) is more courteous than blunt **Eu quero sobremesa** (“I want dessert”). Add **por favor** (“please”) as in **Só auga, por favor**."
   ],
   "ex": [
    [
     "¿Estás ocupado hoxe?",
     "Are you busy today?"
    ],
    [
     "¿Está ocupado hoxe?",
     "Are you busy today?"
    ],
    [
     "Onde vas?",
     "Where are you going?"
    ],
    [
     "Traballas esta noite?",
     "Are you working tonight?"
    ],
    [
     "Tes frío?",
     "Are you cold?"
    ],
    [
     "Tendes frío?",
     "Are you cold?"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Galician: Are you busy today?",
     [
      "¿Estás ocupado hoxe?",
      "Estás ocupado hoxe?"
     ]
    ],
    [
     "Ask politely in Galician: Are you busy today?",
     [
      "¿Está ocupado hoxe?",
      "Está ocupado hoxe?"
     ]
    ],
    [
     "Ask a friend in Galician: Where are you going?",
     [
      "Onde vas?"
     ]
    ],
    [
     "Ask a friend in Galician: Are you working tonight?",
     [
      "Traballas esta noite?"
     ]
    ],
    [
     "Ask a friend in Galician: Are you cold?",
     [
      "Tes frío?"
     ]
    ],
    [
     "Politely say in Galician: I’d like a glass of water.",
     [
      "Gustaríame un vaso de auga."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un amigo e un descoñecido",
   "lines": [
    [
     "A",
     "Bos días, que vai tomar?",
     "Good morning, what will you have?"
    ],
    [
     "B",
     "Gustaríame un vaso de auga.",
     "I'd like a glass of water."
    ],
    [
     "A",
     "Algo máis?",
     "Anything else?"
    ],
    [
     "B",
     "Máis café, por favor.",
     "More coffee, please."
    ],
    [
     "C",
     "Ola, miña luz.",
     "Hello, my light."
    ],
    [
     "C",
     "¿Estás ocupado hoxe?",
     "Are you busy today?"
    ],
    [
     "B",
     "Non, grazas.",
     "No, thank you."
    ],
    [
     "C",
     "Traballas esta noite?",
     "Are you working tonight?"
    ]
   ],
   "qs": [
    {
     "q": "What does B order first?",
     "a": [
      "a glass of water"
     ]
    },
    {
     "q": "How does C greet B: informally or politely?",
     "a": [
      "informally",
      "with estás, the informal form"
     ]
    }
   ]
  },
  "text": {
   "title": "Dúas maneiras de falar",
   "kind": "Story",
   "paras": [
    [
     "Bos días, que vai tomar? Gustaríame un vaso de auga.",
     "Good morning, what will you have? I would like a glass of water."
    ],
    [
     "Ola, miña luz. ¿Estás ocupado hoxe? Traballas esta noite?",
     "Hello, my light. Are you busy today? Are you working tonight?"
    ],
    [
     "Benvido ao noso fogar. ¿Está ocupado hoxe? Grazas por axudarme onte.",
     "Welcome to our home. Are you busy today? Thank you for helping me yesterday."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses the informal form of you?",
     "a": [
      "the second one"
     ]
    },
    {
     "q": "What does the speaker ask in the last paragraph?",
     "a": [
      "whether the person is busy today",
      "if he is busy today"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short messages in Galician. First write to a friend and ask whether he is busy today. Then write to a person you address politely: welcome them to your home and ask whether they are busy today. Use the informal forms with the friend and the polite forms with the other person.",
   "sub": "The friend gets estás; the polite message uses está and a courtesy phrase such as gustaríame or benvido.",
   "use": [
    "estás",
    "está",
    "benvido"
   ],
   "model": [
    "Ola, miña luz. ¿Estás ocupado hoxe? Benvido ao noso fogar. ¿Está ocupado hoxe? Gustaríame un vaso de auga.",
    "The model uses estás for the friend and está plus benvido for the polite message."
   ]
  },
  "situations": [
   {
    "prompt": "You meet your friend in the street and ask whether she is busy today.",
    "criteria": [
     "Uses the informal form estás",
     "Does not use está as the polite form"
    ],
    "model": [
     "¿Estás ocupado hoxe?",
     "Are you busy today?"
    ],
    "evidence": [
     "¿Está ocupado hoxe?",
     "Are you busy today? (polite counterpart)"
    ]
   },
   {
    "prompt": "A stranger sits next to you at a conference and you ask politely whether he is busy today.",
    "criteria": [
     "Uses the polite third-person form está",
     "Does not use estás"
    ],
    "model": [
     "¿Está ocupado hoxe?",
     "Are you busy today?"
    ],
    "evidence": [
     "¿Estás ocupado hoxe?",
     "Are you busy today? (informal counterpart)"
    ]
   },
   {
    "prompt": "You are a guest at a stranger home and ask politely for water.",
    "criteria": [
     "Uses Gustaríame",
     "Does not use the blunt Quero"
    ],
    "model": [
     "Gustaríame un vaso de auga.",
     "I'd like a glass of water."
    ],
    "evidence": [
     "Gustaríame un vaso de auga.",
     "I'd like a glass of water."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal requests",
  "goal": "Choose between blunt informal commands and courteous requests with the polite command, the conditional and por favor.",
  "can": [
   "I can give informal commands: Dáme un biscoito; Usa o meu teléfono.",
   "I can make a polite request: Por favor, elimine esta publicación.",
   "I can soften a request: Non o arranxarías, por favor? and Gustaríame un vaso de auga."
  ],
  "words": [
   [
    "elimine",
    "delete (polite command)",
    "verb"
   ],
   [
    "publicación",
    "post, publication",
    "n"
   ],
   [
    "arranxarías",
    "you would arrange",
    "verb"
   ],
   [
    "dáme",
    "give me",
    "verb"
   ],
   [
    "biscoito",
    "cookie, biscuit",
    "n"
   ],
   [
    "usa",
    "use (informal command)",
    "verb"
   ],
   [
    "teléfono",
    "phone",
    "n"
   ],
   [
    "abre",
    "open (informal command)",
    "verb"
   ],
   [
    "ollos",
    "eyes",
    "n"
   ],
   [
    "sobremesa",
    "dessert",
    "n"
   ],
   [
    "café",
    "coffee",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal requests",
   "summary": "Informal Galician commands the bare form, Dáme un biscoito; polite Galician adds por favor, a polite command (elimine) or the conditional (arranxarías).",
   "body": [
    "Between friends the command form is short and direct: **Dáme un biscoito** (“Please give me a cookie”), **Usa o meu teléfono** (“Use my phone”), **Abre os ollos** (“Open your eyes”). The corpus glosses even the first one with “please”, but the sentence itself has no marker of politeness beyond the friendly tone.",
    "A polite request names the courtesy word and uses the polite command: **Por favor, elimine esta publicación** (“Please delete this post”). The ending of **elimine** differs from the informal command forms above and matches the polite command seen in the B1 unit (Se vai acampar, leve …). The phrase **por favor** can also stand at the end: **Máis café, por favor**.",
    "The conditional softens a request into a question: **Non o arranxarías, por favor?** is glossed “Won’t you please arrange it?”. The same softening works for wishes: **Gustaríame un vaso de auga** (“I’d like a glass of water”) is far more courteous than the direct **Eu quero sobremesa** (“I want dessert”). Advice is softened the same way in **Deberías ter máis coidado** (“You should be more careful”).",
    "In writing to strangers or in service settings prefer por favor plus the polite command or the conditional; with friends the short command is normal."
   ],
   "ex": [
    [
     "Dáme un biscoito.",
     "Please give me a cookie."
    ],
    [
     "Usa o meu teléfono.",
     "Use my phone."
    ],
    [
     "Abre os ollos.",
     "Open your eyes."
    ],
    [
     "Por favor, elimine esta publicación.",
     "Please delete this post."
    ],
    [
     "Non o arranxarías, por favor?",
     "Won't you please arrange it?"
    ],
    [
     "Gustaríame un vaso de auga.",
     "I'd like a glass of water."
    ]
   ],
   "drills": [
    [
     "Say informally in Galician: Please give me a cookie.",
     [
      "Dáme un biscoito."
     ]
    ],
    [
     "Say informally in Galician: Use my phone.",
     [
      "Usa o meu teléfono."
     ]
    ],
    [
     "Say politely in Galician: Please delete this post.",
     [
      "Por favor, elimine esta publicación."
     ]
    ],
    [
     "Soften in Galician: Won’t you please arrange it?",
     [
      "Non o arranxarías, por favor?"
     ]
    ],
    [
     "Say politely in Galician: I’d like a glass of water.",
     [
      "Gustaríame un vaso de auga."
     ]
    ],
    [
     "Say in Galician: More coffee, please.",
     [
      "Máis café, por favor."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pedir con cortesía",
   "lines": [
    [
     "A",
     "Bos días, que vai tomar?",
     "Good morning, what will you have?"
    ],
    [
     "B",
     "Gustaríame un vaso de auga.",
     "I'd like a glass of water."
    ],
    [
     "A",
     "Algo máis?",
     "Anything else?"
    ],
    [
     "B",
     "Máis café, por favor.",
     "More coffee, please."
    ],
    [
     "A",
     "Non o arranxarías, por favor?",
     "Won't you please arrange it?"
    ],
    [
     "B",
     "Dáme un biscoito.",
     "Please give me a cookie."
    ],
    [
     "A",
     "Usa o meu teléfono.",
     "Use my phone."
    ],
    [
     "B",
     "Grazas por axudarme onte.",
     "Thank you for helping me yesterday."
    ]
   ],
   "qs": [
    {
     "q": "How does B ask for coffee?",
     "a": [
      "with por favor",
      "more coffee, please"
     ]
    },
    {
     "q": "Which request is blunt and informal?",
     "a": [
      "dáme un biscoito",
      "give me a cookie"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a service desk and ask the clerk to delete a post, being polite.",
    "criteria": [
     "Uses por favor",
     "Uses the polite command elimine"
    ],
    "model": [
     "Por favor, elimine esta publicación.",
     "Please delete this post."
    ],
    "evidence": [
     "Por favor, elimine esta publicación.",
     "Please delete this post."
    ]
   },
   {
    "prompt": "You ask a close friend to give you a cookie.",
    "criteria": [
     "Uses the short informal command dáme",
     "No formal courtesy phrasing needed"
    ],
    "model": [
     "Dáme un biscoito.",
     "Please give me a cookie."
    ],
    "evidence": [
     "Dáme un biscoito.",
     "Please give me a cookie."
    ]
   },
   {
    "prompt": "You ask a waiter politely for a glass of water.",
    "criteria": [
     "Uses Gustaríame",
     "Sounds courteous rather than blunt"
    ],
    "model": [
     "Gustaríame un vaso de auga.",
     "I'd like a glass of water."
    ],
    "evidence": [
     "Gustaríame un vaso de auga.",
     "I'd like a glass of water."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Foi nesta época cando: emphasis with clefts",
  "goal": "Highlight one element of a sentence with a Foi … cando or É … que cleft.",
  "can": [
   "I can focus a time with Foi nesta época cando …",
   "I can focus a topic with Iso é o que …",
   "I can contrast a cleft with a plain sentence."
  ],
  "words": [
   [
    "época",
    "time, era",
    "n"
   ],
   [
    "título",
    "title",
    "n"
   ],
   [
    "capital",
    "capital",
    "n"
   ],
   [
    "moda",
    "fashion",
    "n"
   ],
   [
    "mudou",
    "changed, moved",
    "verb"
   ],
   [
    "partido",
    "match, game",
    "n"
   ],
   [
    "final",
    "final",
    "adj"
   ],
   [
    "trofeo",
    "trophy",
    "n"
   ],
   [
    "gañaran",
    "had won",
    "verb"
   ],
   [
    "significa",
    "means",
    "verb"
   ],
   [
    "compartir",
    "to share",
    "verb"
   ],
   [
    "responsabilidade",
    "responsibility",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis with clefts: foi … cando, é o que",
   "summary": "Galician stresses one piece of information by opening with foi or é and a relative link: Foi nesta época cando o título mudou.",
   "body": [
    "A cleft puts the stressed element first: **Foi nesta época cando o título de capital da moda mudou de Constantinopla a París** is glossed “It was at this time that the transfer of the title of Fashion Capital … was made”. The stressed time phrase follows **foi** and **cando** introduces the rest.",
    "The same frame highlights a thing: **Foi o partido final para os All Blacks, que xa gañaran o trofeo había dúas semanas** (“It was the final match for the All Blacks …”). The cleft opens the sentence and names what the speaker wants the reader to notice.",
    "For a statement about what something means, use **é o que**: **Iso é o que significa compartir o mundo no século 21. Esa é a responsabilidade que temos uns cos outros como seres humanos.** (“That is what it means to share this world … That is the responsibility we have to one another …”).",
    "Reserve clefts for argument and narrative where you need to mark the key fact; in neutral statements use plain word order."
   ],
   "ex": [
    [
     "Foi nesta época cando o título de capital da moda mudou de Constantinopla a París.",
     "It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made."
    ],
    [
     "Foi o partido final para os All Blacks, que xa gañaran o trofeo había dúas semanas.",
     "It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "Iso é o que significa compartir o mundo no século 21. Esa é a responsabilidade que temos uns cos outros como seres humanos.",
     "That is what it means to share this world in the 21st century. That is the responsibility we have to one another as human beings."
    ]
   ],
   "drills": [
    [
     "Say in Galician: It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made.",
     [
      "Foi nesta época cando o título de capital da moda mudou de Constantinopla a París."
     ]
    ],
    [
     "Say in Galician: It was the final match for the All Blacks, who had already won the trophy two weeks ago.",
     [
      "Foi o partido final para os All Blacks, que xa gañaran o trofeo había dúas semanas."
     ]
    ],
    [
     "Say in Galician: That is what it means to share this world in the 21st century. That is the responsibility we have to one another as human beings.",
     [
      "Iso é o que significa compartir o mundo no século 21. Esa é a responsabilidade que temos uns cos outros como seres humanos."
     ]
    ],
    [
     "Say in Galician: Easier said than done.",
     [
      "Máis fácil dicir que facer."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Que significa isto?",
   "lines": [
    [
     "A",
     "Que é isto?",
     "What is this?"
    ],
    [
     "B",
     "Foi nesta época cando o título de capital da moda mudou de Constantinopla a París.",
     "It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made."
    ],
    [
     "A",
     "Quen o recibiu?",
     "Who received it?"
    ],
    [
     "B",
     "Foi o partido final para os All Blacks, que xa gañaran o trofeo había dúas semanas.",
     "It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "A",
     "Que pasou?",
     "What happened?"
    ],
    [
     "B",
     "Iso é o que significa compartir o mundo no século 21. Esa é a responsabilidade que temos uns cos outros como seres humanos.",
     "That is what it means to share this world in the 21st century. That is the responsibility we have to one another as human beings."
    ]
   ],
   "qs": [
    {
     "q": "What does the first answer say changed hands?",
     "a": [
      "the title of fashion capital",
      "from Constantinople to Paris"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 100–130 words in Galician in which you stress key facts with Foi … cando and Iso é o que …: say when a change happened, name an important match, and state what it means to share the world.",
   "sub": "Each sentence opens with foi or é and puts the stressed element before the relative link.",
   "use": [
    "época",
    "partido",
    "compartir"
   ],
   "model": [
    "Foi Constantinopla a cidade que a Europa feudal consideraba a capital da moda. Foi no século XII cando comezou a perder ese prestixio, e foi nesta época cando o título de capital da moda mudou de Constantinopla a París. Foi en Rustenburg, moitos séculos despois, onde Sudáfrica venceu os All Blacks por un só punto. Foi o partido final para os All Blacks, que xa gañaran o trofeo había dúas semanas. É o trofeo, e non un só partido, o que queda na memoria. É na moda, no deporte e nas viaxes onde atopamos persoas doutros países, e é alí onde aprendemos a respectar outros costumes. Iso é o que significa compartir o mundo no século XXI.",
    "Almost every sentence opens with a cleft (foi, é or iso é o que) to mark the stressed fact. The facts about fashion and rugby come from the course sentences."
   ]
  }
 }
]);
