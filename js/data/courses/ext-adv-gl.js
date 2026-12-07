import { advBlock } from './_adv.js';

// Galician B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GL = advBlock('gl', 27, [
 {
  "level": "B1",
  "title": "Debes ir ao médico: advice and obligation",
  "goal": "Give advice and state obligations with deber, ter que and cómpre followed by an infinitive.",
  "can": [
   "Give advice with debes and the softer deberías + infinitive",
   "State a duty with teño que / tiña que + infinitive",
   "Say what a group must do with debemos and attach pronouns to the infinitive (levantarnos, facelo)"
  ],
  "words": [
   [
    "debes",
    "you must, you should",
    "v"
   ],
   [
    "deberías",
    "you should (softer advice)",
    "v"
   ],
   [
    "debemos",
    "we must, we ought to",
    "v"
   ],
   [
    "teño que",
    "I have to",
    "phrase"
   ],
   [
    "tiña que",
    "I had to",
    "phrase"
   ],
   [
    "cómpre",
    "it is necessary",
    "v"
   ],
   [
    "permiso",
    "permit, permission",
    "n"
   ],
   [
    "marchar",
    "to leave, to go away",
    "v"
   ],
   [
    "madrugada",
    "dawn, early morning",
    "n"
   ],
   [
    "levantarnos",
    "to get (ourselves) up",
    "v"
   ],
   [
    "durmir",
    "to sleep",
    "v"
   ],
   [
    "pronto",
    "soon",
    "adv"
   ],
   [
    "esperar",
    "to wait; to expect",
    "v"
   ]
  ],
  "grammar": {
   "title": "Advice and obligation: deber and ter que",
   "summary": "Galician gives advice with deber + infinitive: **Debes ir ao médico** means 'You must go to the doctor.'",
   "body": [
    "To tell someone what they should or must do, use a form of **deber** followed directly by an infinitive, with no preposition in between: **Debes ir ao traballo** (You should go to work), **Debes ir ao médico** (You must go to the doctor). Only deber changes for the person; the infinitive stays the same.",
    "For a group that includes you, use **debemos**: **Debemos marchar agora** (We ought to leave now) and **Debemos levantarnos de madrugada** (We must get up at dawn). In the second example the pronoun **nos** is attached to the end of the infinitive: **levantarnos**.",
    "To soften advice, use the conditional form **deberías**: **Deberías facelo pronto** (You should do that soon). Notice that the pronoun meaning 'it' is attached to the infinitive as **-lo**: **facelo**.",
    "When the obligation comes from circumstances rather than from someone's advice, use **ter que** + infinitive: **Teño que ir durmir** (I have to go to sleep). In the past it becomes **tiña que**: **Fíxeno porque tiña que facelo** (I did that because I had to).",
    "For a general requirement that applies to everyone, written Galician uses **cómpre** + infinitive, with no personal subject: **Para acampar fóra do bordo do Gran Canón cómpre dispoñer dun permiso forestal** (Any camping below the rim in Grand Canyon requires a backcountry permit)."
   ],
   "ex": [
    [
     "Debes ir ao médico.",
     "You must go to the doctor."
    ],
    [
     "Debes ir ao traballo.",
     "You should go to work."
    ],
    [
     "Debemos marchar agora.",
     "We ought to leave now."
    ],
    [
     "Debemos levantarnos de madrugada.",
     "We must get up at dawn."
    ],
    [
     "Deberías facelo pronto.",
     "You should do that soon."
    ],
    [
     "Teño que ir durmir.",
     "I have to go to sleep."
    ]
   ],
   "drills": [
    [
     "Say in Galician: You must go to the doctor.",
     [
      "Debes ir ao médico.",
      "Debes ir ó médico."
     ]
    ],
    [
     "Say in Galician: We ought to leave now.",
     [
      "Debemos marchar agora."
     ]
    ],
    [
     "Say in Galician, as soft advice with the conditional: You should do that soon.",
     [
      "Deberías facelo pronto."
     ]
    ],
    [
     "Say in Galician: I have to go to sleep.",
     [
      "Teño que ir durmir."
     ]
    ],
    [
     "Say in Galician: We must get up at dawn.",
     [
      "Debemos levantarnos de madrugada."
     ]
    ],
    [
     "Say in Galician: I did that because I had to.",
     [
      "Fíxeno porque tiña que facelo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Que che pasa?",
   "lines": [
    [
     "A",
     "Que che pasa?",
     "What's the matter?"
    ],
    [
     "B",
     "Dóeme a cabeza e teño febre.",
     "I have a headache and a fever."
    ],
    [
     "A",
     "Debes ir ao médico.",
     "You must go to the doctor."
    ],
    [
     "B",
     "Non podo, teño que ir ao traballo.",
     "I can't, I have to go to work."
    ],
    [
     "A",
     "Deberías facelo pronto. O traballo pode esperar.",
     "You should do it soon. Work can wait."
    ],
    [
     "B",
     "Tes razón. Debemos marchar agora?",
     "You're right. Should we leave now?"
    ],
    [
     "A",
     "Si. Eu vou contigo.",
     "Yes. I'll go with you."
    ]
   ],
   "qs": [
    {
     "q": "Why does B first say no to the doctor?",
     "a": [
      "B has to go to work",
      "because B has to go to work",
      "work"
     ]
    },
    {
     "q": "What does A advise B to do?",
     "a": [
      "go to the doctor",
      "to go to the doctor soon",
      "see a doctor"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has been feeling ill and working too hard. Write a short message giving advice: say what they must do, what they should do soon, and what you yourself have to do.",
   "sub": "A good answer uses debes for firm advice, deberías for softer advice and teño que for your own obligation, each followed by an infinitive.",
   "use": [
    "debes",
    "deberías",
    "teño que"
   ],
   "model": [
    "Ola, Xoán: Estiven pensando no que me contaches e estou preocupada. Debes ir ao médico, porque levas unha semana enfermo e estás moi canso. Deberías facelo pronto, mañá mesmo se podes. Tamén deberías durmir máis e traballar menos. O traballo pode esperar; a saúde, non. Eu teño que traballar mañá, pero podo ir contigo pola tarde. Agora teño que ir durmir. Un bico!",
    "The model moves from firm advice (debes) to softer advice (deberías) and ends with the writer's own obligation (teño que)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Se non comes, morres: real conditions",
  "goal": "State real conditions and their results with se + present tense, and ask whether something is true with se.",
  "can": [
   "Say what happens if a condition is met with se + present: Se non comes, morres",
   "Give a condition followed by a polite command: Se vai acampar, leve …",
   "Wonder whether something is true with pregúntome se …"
  ],
  "words": [
   [
    "comes",
    "you eat",
    "v"
   ],
   [
    "morres",
    "you die",
    "v"
   ],
   [
    "feliz",
    "happy",
    "adj"
   ],
   [
    "pregúntome",
    "I wonder",
    "v"
   ],
   [
    "pregunteime",
    "I wondered",
    "v"
   ],
   [
    "tenis",
    "tennis",
    "n"
   ],
   [
    "historia",
    "story",
    "n"
   ],
   [
    "certa",
    "true (feminine)",
    "adj"
   ],
   [
    "acampar",
    "to camp",
    "v"
   ],
   [
    "consigo",
    "with you, with oneself",
    "pron"
   ],
   [
    "hamaca",
    "hammock",
    "n"
   ],
   [
    "evitar",
    "to avoid",
    "v"
   ],
   [
    "serpes",
    "snakes",
    "n"
   ]
  ],
  "grammar": {
   "title": "Real conditions with se",
   "summary": "A real condition uses **se** + present tense: **Se non comes, morres** means 'If you don't eat, you die.'",
   "body": [
    "A real condition states what does happen whenever the condition is met. Galician introduces it with **se** and keeps both verbs in the present indicative: **Se non comes, morres** (If you don't eat, you die). The **se** clause comes first and is followed by a comma.",
    "The same pattern works with any verb: **Se estás feliz, eu estou feliz** (If you're happy, I'm happy). Negation goes directly before the verb inside the clause: **se non comes**.",
    "The result can also be an instruction. In written advice it often uses the polite command form: **Se vai acampar, leve consigo unha cama de cámping ou unha hamaca para evitar serpes, escorpións, etc.** (If you are going to camp out, bring a camp cot or hammock to keep you away from snakes, scorpions and such). Here **se vai acampar** is a plan, and **leve** is the instruction.",
    "After verbs of asking and wondering, **se** means 'whether' and there is no result clause: **Pregúntome se Tom xoga ao tenis** (I wonder if Tom plays tennis); **Pregunteime se a súa historia era certa** (I wondered if her story was true). Hypothetical conditions such as **se tivese …** are a separate B2 topic; real conditions keep the indicative."
   ],
   "ex": [
    [
     "Se non comes, morres.",
     "If you don't eat, you die."
    ],
    [
     "Se estás feliz, eu estou feliz.",
     "If you're happy, I'm happy."
    ],
    [
     "Se vai acampar, leve consigo unha cama de cámping ou unha hamaca para evitar serpes, escorpións, etc.",
     "If you are going to camp out, bring a camp cot or hammock to keep you away from snakes, scorpions and such."
    ],
    [
     "Pregúntome se Tom xoga ao tenis.",
     "I wonder if Tom plays tennis."
    ],
    [
     "Pregunteime se a súa historia era certa.",
     "I wondered if her story was true."
    ]
   ],
   "drills": [
    [
     "Say in Galician: If you don't eat, you die.",
     [
      "Se non comes, morres."
     ]
    ],
    [
     "Say in Galician: If you're happy, I'm happy.",
     [
      "Se estás feliz, eu estou feliz.",
      "Se estás feliz, estou feliz."
     ]
    ],
    [
     "Say in Galician: I wonder if Tom plays tennis.",
     [
      "Pregúntome se Tom xoga ao tenis."
     ]
    ],
    [
     "Say in Galician: I wondered if her story was true.",
     [
      "Pregunteime se a súa historia era certa."
     ]
    ],
    [
     "Say in Galician: If it rains, we stay at home.",
     [
      "Se chove, quedamos na casa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Imos acampar?",
   "lines": [
    [
     "A",
     "Se non chove, imos acampar o sábado.",
     "If it doesn't rain, we're going camping on Saturday."
    ],
    [
     "B",
     "E se chove?",
     "And if it rains?"
    ],
    [
     "A",
     "Se chove, quedamos na casa.",
     "If it rains, we stay at home."
    ],
    [
     "B",
     "Pregúntome se Tom vai connosco.",
     "I wonder if Tom is coming with us."
    ],
    [
     "A",
     "Se Tom vai, eu estou feliz.",
     "If Tom goes, I'm happy."
    ],
    [
     "B",
     "Aquí di: Se vai acampar, leve consigo unha cama de cámping ou unha hamaca para evitar serpes, escorpións, etc.",
     "It says here: if you are going to camp out, bring a camp cot or hammock to keep you away from snakes, scorpions and such."
    ],
    [
     "A",
     "Entón levo a miña hamaca.",
     "Then I'll take my hammock."
    ]
   ],
   "qs": [
    {
     "q": "What will they do if it rains?",
     "a": [
      "stay at home",
      "they stay home",
      "stay home"
     ]
    },
    {
     "q": "What does the guide tell campers to bring?",
     "a": [
      "a camp cot or a hammock",
      "a hammock",
      "a camp cot"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Porque, por iso, por que? Giving reasons",
  "goal": "Give causes with porque, present consequences with por iso and logo, and ask why with por que.",
  "can": [
   "Give a reason with porque: Eu como porque teño fame",
   "Present a result with por iso or logo: Ela está perdida, por iso chora",
   "Ask and report why with por que"
  ],
  "words": [
   [
    "porque",
    "because",
    "conj"
   ],
   [
    "por iso",
    "that's why, so",
    "phrase"
   ],
   [
    "por que",
    "why",
    "phrase"
   ],
   [
    "logo",
    "therefore",
    "conj"
   ],
   [
    "fame",
    "hunger",
    "n"
   ],
   [
    "enferma",
    "ill (feminine)",
    "adj"
   ],
   [
    "perdida",
    "lost (feminine)",
    "adj"
   ],
   [
    "chora",
    "cries",
    "v"
   ],
   [
    "sufro",
    "I suffer",
    "v"
   ],
   [
    "abellas",
    "bees",
    "n"
   ],
   [
    "picar",
    "to sting",
    "v"
   ],
   [
    "martelo",
    "hammer",
    "n"
   ],
   [
    "entendo",
    "I understand",
    "v"
   ],
   [
    "existo",
    "I exist",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reasons and consequences: porque, por iso, por que?",
   "summary": "**Porque** gives a reason: **Eu como porque teño fame** means 'I eat because I'm hungry.'",
   "body": [
    "**porque**, written as one word, introduces a cause after the main statement: **Eu como porque teño fame** (I eat because I'm hungry); **Fíxeno porque tiña que facelo** (I did that because I had to). It can also follow a comma: **Non puiden ir aí, porque a miña nai estaba enferma** (Because my mother was ill, I could not go there).",
    "**por que**, written as two words, asks 'why': **Por que non usas un martelo?** (Why don't you use a hammer?); **Por que morren as abellas despois de picar?** (Why do bees die after stinging?). It also introduces an indirect 'why' inside a statement: **Eu non entendo por que Alemaña gañou Eurovisión** (I don't understand why Germany won the Eurovision).",
    "To present the result rather than the cause, put **por iso** ('that's why') before the consequence: **Ela está perdida, por iso chora** (She's lost, that's why she's crying). The cause comes first, then **por iso**, then the result.",
    "In a more formal or philosophical style, **logo** links a premise to its conclusion: **Penso, logo existo** (I think, therefore I am). The same sentence is attested with **polo tanto** in place of **logo**: **Penso, polo tanto existo**. With a noun, **por** alone can mean 'because of': **Sufro por ti** (I suffer because of you)."
   ],
   "ex": [
    [
     "Eu como porque teño fame.",
     "I eat because I'm hungry."
    ],
    [
     "Fíxeno porque tiña que facelo.",
     "I did that because I had to."
    ],
    [
     "Por que non usas un martelo?",
     "Why don't you use a hammer?"
    ],
    [
     "Ela está perdida, por iso chora.",
     "She's lost, that's why she's crying."
    ],
    [
     "Penso, logo existo.",
     "I think, therefore I am."
    ],
    [
     "Eu non entendo por que Alemaña gañou Eurovisión.",
     "I don't understand why Germany won the Eurovision."
    ]
   ],
   "drills": [
    [
     "Say in Galician: I eat because I'm hungry.",
     [
      "Eu como porque teño fame.",
      "Como porque teño fame."
     ]
    ],
    [
     "Ask in Galician: Why don't you use a hammer?",
     [
      "Por que non usas un martelo?"
     ]
    ],
    [
     "Say in Galician: She's lost, that's why she's crying.",
     [
      "Ela está perdida, por iso chora."
     ]
    ],
    [
     "Say in Galician, using logo: I think, therefore I am.",
     [
      "Penso, logo existo."
     ]
    ],
    [
     "Say in Galician: I suffer because of you.",
     [
      "Sufro por ti."
     ]
    ],
    [
     "Ask in Galician: Why do bees die after stinging?",
     [
      "Por que morren as abellas despois de picar?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Por que non viñeches?",
   "lines": [
    [
     "A",
     "Por que non estiveches no teatro o sábado pasado?",
     "Why weren't you at the theatre last Saturday?"
    ],
    [
     "B",
     "Non puiden ir aí, porque a miña nai estaba enferma.",
     "I couldn't go there, because my mother was ill."
    ],
    [
     "A",
     "E como está agora?",
     "And how is she now?"
    ],
    [
     "B",
     "Está mellor. Pasei todo o día na súa casa.",
     "She's better. I spent all day at her house."
    ],
    [
     "A",
     "Por iso non te vin.",
     "That's why I didn't see you."
    ],
    [
     "B",
     "Si, por iso.",
     "Yes, that's why."
    ]
   ],
   "qs": [
    {
     "q": "Why did B miss the theatre?",
     "a": [
      "B's mother was ill",
      "because B's mother was ill",
      "the mother was ill"
     ]
    },
    {
     "q": "Where did B spend the day?",
     "a": [
      "at the mother's house",
      "at her mother's house",
      "at the mother's"
     ]
    }
   ]
  },
  "text": {
   "title": "Un sábado na casa da miña nai",
   "kind": "Story",
   "paras": [
    [
     "O sábado pasado non puiden ir ao teatro, porque a miña nai estaba enferma. Pasei todo o día na súa casa.",
     "Last Saturday I couldn't go to the theatre, because my mother was ill. I spent all day at her house."
    ],
    [
     "Ela non quería comer, por iso chamei ao médico. El chegou pronto e falou con ela moito tempo.",
     "She didn't want to eat, so I called the doctor. He came quickly and talked with her for a long time."
    ],
    [
     "Agora a miña nai está mellor. Eu estou canso, pero estou feliz, porque ela está ben.",
     "Now my mother is better. I'm tired, but I'm happy, because she is well."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't the writer go to the theatre?",
     "a": [
      "the mother was ill",
      "because the writer's mother was ill",
      "mother was ill"
     ]
    },
    {
     "q": "Why did the writer call the doctor?",
     "a": [
      "the mother didn't want to eat",
      "because she didn't want to eat",
      "she wouldn't eat"
     ]
    },
    {
     "q": "Why is the writer happy?",
     "a": [
      "the mother is well",
      "because the mother is better",
      "she is well"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Cando, mentres, antes, despois: time clauses",
  "goal": "Link events in time with cando, mentres, sempre que, antes de and despois de.",
  "can": [
   "Say when something happened with cando: Eu tiña can cando era cativo",
   "Say what happens at the same time with mentres",
   "Order events with antes de and despois de + noun or infinitive"
  ],
  "words": [
   [
    "cando",
    "when",
    "conj"
   ],
   [
    "mentres",
    "while",
    "conj"
   ],
   [
    "antes de",
    "before",
    "prep"
   ],
   [
    "despois de",
    "after",
    "prep"
   ],
   [
    "sempre que",
    "whenever",
    "conj"
   ],
   [
    "viaxe",
    "trip, journey",
    "n"
   ],
   [
    "cortei",
    "I cut",
    "v"
   ],
   [
    "pelo",
    "hair",
    "n"
   ],
   [
    "aire",
    "air",
    "n"
   ],
   [
    "limpo",
    "clean",
    "adj"
   ],
   [
    "cativo",
    "little boy, child",
    "n"
   ],
   [
    "ensina",
    "teaches",
    "v"
   ],
   [
    "síntome",
    "I feel",
    "v"
   ],
   [
    "perdido",
    "lost",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Time clauses: cando, mentres, antes de, despois de",
   "summary": "**cando** links two events in time: **Eu tiña can cando era cativo** means 'I had a puppy when I was a boy.'",
   "body": [
    "**cando** ('when') links two events in time. For a past background situation both verbs go in the imperfect: **Eu tiña can cando era cativo** (I had a puppy when I was a boy). For a present situation both are present: **Cando non estás, síntome perdido** (When you are away, I feel lost). The **cando** clause can come first or second.",
    "**mentres** ('while') presents two actions happening at the same time: **A xente aprende mentres ensina** (People learn when they teach).",
    "**antes de** and **despois de** can be followed by a noun. Then **de** joins the article: de + a becomes **da**, as in **Cortei o pelo antes da viaxe** (I cut my hair before the trip) and **O aire é máis limpo despois da choiva** (The air is cleaner after rain).",
    "They can also be followed by an infinitive: **Por que morren as abellas despois de picar?** (Why do bees die after stinging?). The fixed phrase **antes de nada** means 'first of all': **Antes de nada, aprende a fórmula de memoria**.",
    "**sempre que** means 'whenever': **El estivo ao meu carón sempre que eu tiña problemas** (He stood by me whenever I was in trouble)."
   ],
   "ex": [
    [
     "Eu tiña can cando era cativo.",
     "I had a puppy when I was a boy."
    ],
    [
     "Cando non estás, síntome perdido.",
     "When you are away, I feel lost."
    ],
    [
     "A xente aprende mentres ensina.",
     "People learn when they teach."
    ],
    [
     "Cortei o pelo antes da viaxe.",
     "I cut my hair before the trip."
    ],
    [
     "O aire é máis limpo despois da choiva.",
     "The air is cleaner after rain."
    ],
    [
     "El estivo ao meu carón sempre que eu tiña problemas.",
     "He stood by me whenever I was in trouble."
    ]
   ],
   "drills": [
    [
     "Say in Galician: I had a puppy when I was a boy.",
     [
      "Eu tiña can cando era cativo.",
      "Tiña can cando era cativo."
     ]
    ],
    [
     "Say in Galician: When you are away, I feel lost.",
     [
      "Cando non estás, síntome perdido."
     ]
    ],
    [
     "Say in Galician, using mentres: People learn while they teach.",
     [
      "A xente aprende mentres ensina."
     ]
    ],
    [
     "Say in Galician: I cut my hair before the trip.",
     [
      "Cortei o pelo antes da viaxe."
     ]
    ],
    [
     "Say in Galician: The air is cleaner after rain.",
     [
      "O aire é máis limpo despois da choiva."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Que tal a viaxe?",
   "lines": [
    [
     "A",
     "Que tal a viaxe?",
     "How was the trip?"
    ],
    [
     "B",
     "Moi ben. Cortei o pelo antes da viaxe.",
     "Very good. I cut my hair before the trip."
    ],
    [
     "A",
     "E que fixestes despois da choiva?",
     "And what did you do after the rain?"
    ],
    [
     "B",
     "Camiñamos moito. O aire é máis limpo despois da choiva.",
     "We walked a lot. The air is cleaner after rain."
    ],
    [
     "A",
     "Eu tamén camiñaba moito cando era cativo.",
     "I also used to walk a lot when I was a boy."
    ],
    [
     "B",
     "E agora ensinas aos teus fillos?",
     "And now you teach your children?"
    ],
    [
     "A",
     "Si. A xente aprende mentres ensina.",
     "Yes. People learn while they teach."
    ]
   ],
   "qs": [
    {
     "q": "What did B do before the trip?",
     "a": [
      "cut their hair",
      "B cut their hair",
      "a haircut"
     ]
    },
    {
     "q": "What does A say about teaching?",
     "a": [
      "people learn while they teach",
      "you learn when you teach",
      "people learn when they teach"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Debeu chover: deduction and speculation",
  "goal": "Draw conclusions with deber + infinitive and speculate with pode que, é posible que and é probable que + subjunctive.",
  "can": [
   "Deduce from evidence with debe ser and debeu + infinitive: debeu chover esta noite",
   "Speculate with pode que and é posible que + present subjunctive",
   "Report a past judgement with era probable que + imperfect subjunctive"
  ],
  "words": [
   [
    "debeu",
    "must have (deduction about the past)",
    "v"
   ],
   [
    "chover",
    "to rain",
    "v"
   ],
   [
    "estrada",
    "road",
    "n"
   ],
   [
    "húmida",
    "wet (feminine)",
    "adj"
   ],
   [
    "soño",
    "dream",
    "n"
   ],
   [
    "probable",
    "likely",
    "adj"
   ],
   [
    "posible",
    "possible",
    "adj"
   ],
   [
    "pode que",
    "it may be that",
    "phrase"
   ],
   [
    "chisco",
    "a little while, a bit",
    "n"
   ],
   [
    "veña",
    "comes, will come (subjunctive)",
    "v"
   ],
   [
    "festa",
    "party",
    "n"
   ],
   [
    "obtivese",
    "got, would get (imperfect subjunctive)",
    "v"
   ],
   [
    "peteiro",
    "beak",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: debeu, pode que, é probable que",
   "summary": "**deber** in the preterite draws a conclusion about the past: **debeu chover esta noite** means 'it must have rained last night.'",
   "body": [
    "In the B1 advice unit, **debes** + infinitive expressed obligation. The same verb also expresses a logical conclusion: **Isto debe ser un soño** (This must be a dream). Nobody is obliged to do anything here; the speaker is deducing.",
    "To deduce something about the past from present evidence, put **deber** in the preterite: **Como a estrada está húmida esta mañá, debeu chover esta noite** (Since the road is wet this morning, it must have rained last night). The evidence comes in the **como** clause, the conclusion in the main clause with **debeu**.",
    "For a weaker possibility, use **pode que** or **é posible que** followed by the subjunctive: **Pode que lle leve un chisco** (It might take a little while); **É posible que veña á nosa festa** (It is possible that he will come to our party). **leve** and **veña** are subjunctive forms.",
    "**é probable que** also takes the subjunctive: **Así pois, é probable que esa anotación se engadise simplemente a modo de etiqueta** (So, it is likely that the notation was added simply as a label). When the judgement itself is in the past, the subjunctive is in the imperfect: **Tom creu que era probable que Mary obtivese o traballo** (Tom thought that Mary was likely to get the job).",
    "Speculation about the distant past often uses the conditional instead: **Un tricerátops ben podería usar o seu resistente peteiro para arrincar as follas antes de comer o tronco** (A Triceratops could have used its strong beak to strip off the leaves before eating the trunk)."
   ],
   "ex": [
    [
     "Isto debe ser un soño.",
     "This must be a dream."
    ],
    [
     "Como a estrada está húmida esta mañá, debeu chover esta noite.",
     "Since the road is wet this morning, it must have rained last night."
    ],
    [
     "Pode que lle leve un chisco.",
     "It might take a little while."
    ],
    [
     "É posible que veña á nosa festa.",
     "It is possible that he will come to our party."
    ],
    [
     "Tom creu que era probable que Mary obtivese o traballo.",
     "Tom thought that Mary was likely to get the job."
    ],
    [
     "Un tricerátops ben podería usar o seu resistente peteiro para arrincar as follas antes de comer o tronco.",
     "A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ]
   ],
   "drills": [
    [
     "Say in Galician: This must be a dream.",
     [
      "Isto debe ser un soño."
     ]
    ],
    [
     "Say in Galician, using pode que: It might take a little while.",
     [
      "Pode que lle leve un chisco."
     ]
    ],
    [
     "Say in Galician: It is possible that he will come to our party.",
     [
      "É posible que veña á nosa festa."
     ]
    ],
    [
     "Say in Galician: Since the road is wet this morning, it must have rained last night.",
     [
      "Como a estrada está húmida esta mañá, debeu chover esta noite."
     ]
    ],
    [
     "Say in Galician: Tom thought that Mary was likely to get the job.",
     [
      "Tom creu que era probable que Mary obtivese o traballo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Debeu chover",
   "lines": [
    [
     "A",
     "Mira, a estrada está húmida.",
     "Look, the road is wet."
    ],
    [
     "B",
     "Como a estrada está húmida esta mañá, debeu chover esta noite.",
     "Since the road is wet this morning, it must have rained last night."
    ],
    [
     "A",
     "E Tom? Vén á festa?",
     "And Tom? Is he coming to the party?"
    ],
    [
     "B",
     "É posible que veña á nosa festa, pero pode que lle leve un chisco.",
     "It is possible that he will come to our party, but it might take him a little while."
    ],
    [
     "A",
     "E Mary? Obtivo o traballo?",
     "And Mary? Did she get the job?"
    ],
    [
     "B",
     "Tom creu que era probable que Mary obtivese o traballo.",
     "Tom thought that Mary was likely to get the job."
    ],
    [
     "A",
     "Isto debe ser un soño!",
     "This must be a dream!"
    ]
   ],
   "qs": [
    {
     "q": "How does B know it rained?",
     "a": [
      "the road is wet",
      "because the road is wet this morning",
      "wet road"
     ]
    },
    {
     "q": "What did Tom think about Mary?",
     "a": [
      "she was likely to get the job",
      "that Mary would probably get the job",
      "likely to get the job"
     ]
    }
   ]
  },
  "text": {
   "title": "Que comía o tricerátops?",
   "kind": "Article",
   "paras": [
    [
     "O tricerátops debeu comer plantas. Un tricerátops ben podería usar o seu resistente peteiro para arrincar as follas antes de comer o tronco.",
     "The triceratops must have eaten plants. A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ],
    [
     "Os dentes dos tricerátops serían capaces de esmagar non só as follas, senón tamén pólas e raíces moi duras. Así pois, é probable que comese plantas moi duras.",
     "A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots. So it is likely that it ate very tough plants."
    ],
    [
     "Non sabemos todo. Algún día, quizais, saberemos máis.",
     "We do not know everything. Someday, perhaps, we will know more."
    ]
   ],
   "qs": [
    {
     "q": "What could a triceratops use its beak for?",
     "a": [
      "to strip off leaves",
      "stripping the leaves before eating the trunk",
      "strip off the leaves"
     ]
    },
    {
     "q": "What could its teeth crush?",
     "a": [
      "leaves, branches and roots",
      "very tough branches and roots",
      "tough branches and roots"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You come home and notice several clues: the road is wet, a friend has not arrived yet, and you heard some news about a job. Write a short paragraph (70–100 words) drawing conclusions and speculating about what has happened.",
   "sub": "A good answer separates firm deductions (debeu, debe ser) from weaker possibilities (pode que, é posible que, é probable que + subjunctive).",
   "use": [
    "debeu",
    "posible",
    "probable"
   ],
   "model": [
    "Como a estrada está húmida esta mañá, debeu chover esta noite. Na casa non hai ninguén: Tom aínda non chegou. É posible que veña á nosa festa, pero pode que lle leve un chisco, porque con chuva hai máis tráfico. No autobús escoitei que unha amiga nosa ten un traballo novo. Tom cría que era probable que Mary obtivese o traballo, así que debe ser ela. É probable que os dous estean xuntos agora e que cheguen moi contentos. Unha festa e unha boa noticia no mesmo día: isto debe ser un soño!",
    "The model moves from a firm deduction with debeu to weaker speculation with é posible que and pode que, and reports a past judgement with era probable que + imperfect subjunctive."
   ]
  }
 }
]);
