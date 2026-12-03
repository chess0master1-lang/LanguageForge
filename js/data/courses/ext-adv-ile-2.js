import { advBlock } from './_adv.js';

// Interlingue (Occidental) B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ILE_2 = advBlock('ile', 27, [
 {
  "level": "A2",
  "title": "Informal tu and polite Vu: two ways to address someone",
  "goal": "I can address a friend with tu and a person I respect with Vu, and ask for help in both ways.",
  "can": [
   "I can say Tu es un ver amíco to a friend.",
   "I can say Vu es un heróe in mi ocules with respect.",
   "I can ask for help with Avisa me ca tu besona auxilie and Ples avisar me ca vu besona auxilie."
  ],
  "words": [
   [
    "parla",
    "speak",
    "v"
   ],
   [
    "pote",
    "are able",
    "v"
   ],
   [
    "numerar",
    "to count",
    "v"
   ],
   [
    "avisar",
    "to let know",
    "v"
   ],
   [
    "ples",
    "please",
    "particle"
   ],
   [
    "ver",
    "real",
    "adj"
   ],
   [
    "Ido",
    "Ido",
    "n"
   ],
   [
    "deci",
    "ten",
    "n"
   ],
   [
    "til",
    "until",
    "prep"
   ],
   [
    "tu",
    "you (informal)",
    "pron"
   ],
   [
    "vu",
    "you (polite)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Tu and Vu: informal and polite address",
   "summary": "Tu es un ver amíco means You're a real friend.",
   "body": [
    "Interlingue has two words for you in the sentences of this course. **Tu** is the informal one: **Tu es un ver amíco.** (You're a real friend.) The verb does not change: only the pronoun tells you the register.",
    "**Vu** is the more respectful one, as in **Vu es un heróe in mi ocules.** (You're a hero in my eyes.) The verb **es** is the same as after tu. Questions work alike: **Esque tu parla Ido?** (Do you speak Ido?) with tu, and **Esque Vu pote numerar til deci?** (Are you able to count to ten?) with Vu. This register reading awaits native-speaker review.",
    "A request shows the contrast clearly. Informally: **Avisa me ca tu besona auxilie.** (Let me know if you need any help.) The command **avisa** goes with tu. More politely: **Ples avisar me ca vu besona auxilie.** (Let me know if you need any help.) Here **ples** comes before the infinitive **avisar** and the pronoun is vu.",
    "To choose: use tu with a friend and vu or ples with a stranger or someone you respect. In both requests the rest of the sentence, **ca ... besona auxilie**, is the same."
   ],
   "ex": [
    [
     "Tu es un ver amíco.",
     "You're a real friend."
    ],
    [
     "Vu es un heróe in mi ocules.",
     "You're a hero in my eyes."
    ],
    [
     "Esque tu parla Ido?",
     "Do you speak Ido?"
    ],
    [
     "Esque Vu pote numerar til deci?",
     "Are you able to count to ten?"
    ],
    [
     "Avisa me ca tu besona auxilie.",
     "Let me know if you need any help."
    ],
    [
     "Ples avisar me ca vu besona auxilie.",
     "Let me know if you need any help."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: You're a real friend.",
     [
      "Tu es un ver amíco.",
      "Tu es un ver amíco"
     ]
    ],
    [
     "Say in Interlingue: You're a hero in my eyes.",
     [
      "Vu es un heróe in mi ocules.",
      "Vu es un heróe in mi ocules"
     ]
    ],
    [
     "Say in Interlingue: Do you speak Ido?",
     [
      "Esque tu parla Ido?",
      "Esque tu parla Ido"
     ]
    ],
    [
     "Say in Interlingue: Are you able to count to ten?",
     [
      "Esque Vu pote numerar til deci?",
      "Esque Vu pote numerar til deci"
     ]
    ],
    [
     "Say in Interlingue: Let me know if you need any help (informal, with a command).",
     [
      "Avisa me ca tu besona auxilie.",
      "Avisa me ca tu besona auxilie"
     ]
    ],
    [
     "Say in Interlingue: Let me know if you need any help (polite, with ples).",
     [
      "Ples avisar me ca vu besona auxilie.",
      "Ples avisar me ca vu besona auxilie"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Amíco o Vu?",
   "lines": [
    [
     "A",
     "Pardon, yo ne posset audir te.",
     "Sorry, I couldn't hear you."
    ],
    [
     "B",
     "Esque tu parla Ido?",
     "Do you speak Ido?"
    ],
    [
     "A",
     "Tu es un ver amíco.",
     "You're a real friend."
    ],
    [
     "B",
     "Avisa me ca tu besona auxilie.",
     "Let me know if you need any help."
    ],
    [
     "A",
     "Vu es un heróe in mi ocules.",
     "You're a hero in my eyes."
    ],
    [
     "B",
     "Ples avisar me ca vu besona auxilie.",
     "Let me know if you need any help."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A first?",
     "a": [
      "If A speaks Ido",
      "Whether he speaks Ido"
     ]
    },
    {
     "q": "What does A call B in the third line?",
     "a": [
      "A real friend",
      "A friend"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 5 short sentences in Interlingue to a friend and then to someone you respect. Tell the friend that he or she is a real friend, ask if the friend speaks Ido, and offer help with Avisa me ca tu besona auxilie. Then address the respected person with Vu and offer help with ples. A full answer of 80 to 150 words would add English notes.",
   "sub": "A good answer uses tu with the informal forms and vu with ples for the polite forms.",
   "use": [
    "parla",
    "avisar",
    "ples"
   ],
   "model": [
    "Tu es un ver amíco. Esque tu parla Ido? Avisa me ca tu besona auxilie. Vu es un heróe in mi ocules. Ples avisar me ca vu besona auxilie.",
    "The model keeps tu for the friend and vu with ples for the respected person."
   ]
  },
  "situations": [
   {
    "prompt": "You are chatting with a close friend and ask whether they speak Ido.",
    "criteria": [
     "Uses informal tu",
     "Question opens with esque"
    ],
    "model": [
     "Esque tu parla Ido?",
     "Do you speak Ido?"
    ],
    "evidence": [
     "Esque tu parla Ido?",
     "Do you speak Ido?"
    ]
   },
   {
    "prompt": "You are addressing someone you greatly respect and ask whether they are able to count to ten.",
    "criteria": [
     "Uses the respectful Vu",
     "Question opens with esque"
    ],
    "model": [
     "Esque Vu pote numerar til deci?",
     "Are you able to count to ten?"
    ],
    "evidence": [
     "Esque Vu pote numerar til deci?",
     "Are you able to count to ten?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite requests: Da me versus Ples dar me",
  "goal": "I can make a request as a bare command and as a polite request with ples and an infinitive.",
  "can": [
   "I can ask directly with Da me un motive.",
   "I can request politely with Ples dar me un cap-cussine e un lett-covritura.",
   "I can apologise with Pardon and ask for repetition."
  ],
  "words": [
   [
    "da",
    "give",
    "v"
   ],
   [
    "dar",
    "to give",
    "v"
   ],
   [
    "motive",
    "reason",
    "n"
   ],
   [
    "cap-cussine",
    "pillow",
    "n"
   ],
   [
    "lett-covritura",
    "blanket",
    "n"
   ],
   [
    "herbe",
    "grass",
    "n"
   ],
   [
    "marchar",
    "to walk",
    "v"
   ],
   [
    "pardon",
    "sorry",
    "phrase"
   ],
   [
    "audir",
    "to hear",
    "v"
   ],
   [
    "posset",
    "could",
    "v"
   ],
   [
    "alquó",
    "something",
    "pron"
   ],
   [
    "voler",
    "to want",
    "v"
   ]
  ],
  "grammar": {
   "title": "Bare commands and ples requests",
   "summary": "Ples dar me un cap-cussine e un lett-covritura means Please give me a pillow and a blanket.",
   "body": [
    "A bare command uses the plain verb form. **Da me un motive.** (Give me a reason.) is short and direct, and suits an informal setting.",
    "A polite request puts **ples** before the infinitive: **Ples dar me un cap-cussine e un lett-covritura.** (Please give me a pillow and a blanket.) Compare **da me** with **ples dar me**: the infinitive **dar** replaces the command **da**. This register reading awaits native-speaker review.",
    "A request can also be negative. **Ples ne marchar sur li herbe.** (Please don't walk on the grass.) puts **ne** after ples and before the infinitive. For an apology, **Pardon, yo ne posset audir te.** (Sorry, I couldn't hear you.) opens with **pardon**.",
    "A longer command can include a wish: **Di me alquó quel yo vell voler audir.** (Tell me something I'd want to hear.) Here the plain command **di** has the same shape as **da**."
   ],
   "ex": [
    [
     "Da me un motive.",
     "Give me a reason."
    ],
    [
     "Ples dar me un cap-cussine e un lett-covritura.",
     "Please give me a pillow and a blanket."
    ],
    [
     "Ples ne marchar sur li herbe.",
     "Please don't walk on the grass."
    ],
    [
     "Pardon, yo ne posset audir te.",
     "Sorry, I couldn't hear you."
    ],
    [
     "Di me alquó quel yo vell voler audir.",
     "Tell me something I'd want to hear."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: Give me a reason.",
     [
      "Da me un motive.",
      "Da me un motive"
     ]
    ],
    [
     "Say in Interlingue: Please give me a pillow and a blanket.",
     [
      "Ples dar me un cap-cussine e un lett-covritura.",
      "Ples dar me un cap-cussine e un lett-covritura"
     ]
    ],
    [
     "Say in Interlingue: Please don't walk on the grass.",
     [
      "Ples ne marchar sur li herbe.",
      "Ples ne marchar sur li herbe"
     ]
    ],
    [
     "Say in Interlingue: Sorry, I couldn't hear you.",
     [
      "Pardon, yo ne posset audir te.",
      "Pardon, yo ne posset audir te"
     ]
    ],
    [
     "Say in Interlingue: Tell me something I'd want to hear.",
     [
      "Di me alquó quel yo vell voler audir.",
      "Di me alquó quel yo vell voler audir"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ad un hotel",
   "lines": [
    [
     "A",
     "Pardon, yo ne posset audir te.",
     "Sorry, I couldn't hear you."
    ],
    [
     "B",
     "Ples dar me un cap-cussine e un lett-covritura.",
     "Please give me a pillow and a blanket."
    ],
    [
     "A",
     "Ples ne marchar sur li herbe.",
     "Please don't walk on the grass."
    ],
    [
     "B",
     "Da me un motive.",
     "Give me a reason."
    ],
    [
     "A",
     "Di me alquó quel yo vell voler audir.",
     "Tell me something I'd want to hear."
    ],
    [
     "B",
     "Ples avisar me ca vu besona auxilie.",
     "Let me know if you need any help."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask for in the second line?",
     "a": [
      "A pillow and a blanket",
      "A pillow and blanket"
     ]
    },
    {
     "q": "What does A ask B not to do?",
     "a": [
      "Walk on the grass",
      "To walk on the grass"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 5 short sentences in Interlingue to a hotel guest and to a friend. Use ples with an infinitive for polite requests, one direct command for the friend, and pardon once. Add English notes if you write 80 to 150 words in total.",
   "sub": "A good answer uses ples with an infinitive for the polite request and a bare command for the informal one.",
   "use": [
    "cap-cussine",
    "herbe",
    "pardon"
   ],
   "model": [
    "Pardon, yo ne posset audir te. Ples dar me un cap-cussine e un lett-covritura. Ples ne marchar sur li herbe. Da me un motive.",
    "The model apologises, makes two polite requests and ends with a direct command."
   ]
  },
  "situations": [
   {
    "prompt": "Informally, tell someone to give you a reason, with a short bare command.",
    "criteria": [
     "Plain command form da",
     "Does not use ples"
    ],
    "model": [
     "Da me un motive.",
     "Give me a reason."
    ],
    "evidence": [
     "Da me un motive.",
     "Give me a reason."
    ]
   },
   {
    "prompt": "At a hotel desk, ask the staff politely for a pillow and a blanket.",
    "criteria": [
     "Uses ples before the infinitive",
     "Infinitive dar replaces the command da"
    ],
    "model": [
     "Ples dar me un cap-cussine e un lett-covritura.",
     "Please give me a pillow and a blanket."
    ],
    "evidence": [
     "Ples dar me un cap-cussine e un lett-covritura.",
     "Please give me a pillow and a blanket."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: personal and impersonal statements",
  "goal": "I can switch between a personal informal voice and an impersonal formal one.",
  "can": [
   "I can introduce myself informally with Mi nómine es Cyril; yo es pleset incontrar te.",
   "I can state a rule impersonally with Bigotteríe ne es tolerat ci.",
   "I can ask about the subject line of an e-mail."
  ],
  "words": [
   [
    "pleset",
    "pleased",
    "adj"
   ],
   [
    "incontrar",
    "to meet",
    "v"
   ],
   [
    "tolerat",
    "tolerated",
    "adj"
   ],
   [
    "bigotteríe",
    "bigotry",
    "n"
   ],
   [
    "prohibit",
    "forbidden",
    "adj"
   ],
   [
    "porc",
    "pig",
    "n"
   ],
   [
    "copies",
    "copies",
    "n"
   ],
   [
    "canzon",
    "song",
    "n"
   ],
   [
    "vendit",
    "sold",
    "v"
   ],
   [
    "resumé",
    "resume",
    "n"
   ],
   [
    "e-post",
    "e-mail",
    "n"
   ]
  ],
  "grammar": {
   "title": "Personal and impersonal register",
   "summary": "Bigotteríe ne es tolerat ci means Bigotry is not tolerated here.",
   "body": [
    "In personal, informal speech the speaker says yo and speaks to te: **Mi nómine es Cyril; yo es pleset incontrar te.** (My name's Cyril; pleased to meet you!) Opinions use the same voice: **Yo pensa que Tom es senil.** (I think Tom is senile.)",
    "In impersonal, formal statements nobody speaks. **Bigotteríe ne es tolerat ci.** (Bigotry is not tolerated here.) uses **es** plus the -t participle **tolerat**. **Li carne de porc es prohibit in li islam.** (Pork is forbidden in Islam.) uses the same pattern with **prohibit**.",
    "The past passive has **esset** plus a participle: **Plu quam deci milliones de copies del canzon esset vendit.** (Over ten million copies of the song were sold.) The agent is not named. This register reading awaits native-speaker review.",
    "Written work such as an application uses the same careful voice. **Quo yo deve metter in li subject-linea por mi resumé per e-post?** (What should I put in the subject line for my email application?) is a personal question about a formal task."
   ],
   "ex": [
    [
     "Mi nómine es Cyril; yo es pleset incontrar te.",
     "My name's Cyril; pleased to meet you!"
    ],
    [
     "Yo pensa que Tom es senil.",
     "I think Tom is senile."
    ],
    [
     "Bigotteríe ne es tolerat ci.",
     "Bigotry is not tolerated here."
    ],
    [
     "Li carne de porc es prohibit in li islam.",
     "Pork is forbidden in Islam."
    ],
    [
     "Plu quam deci milliones de copies del canzon esset vendit.",
     "Over ten million copies of the song were sold."
    ],
    [
     "Quo yo deve metter in li subject-linea por mi resumé per e-post?",
     "What should I put in the subject line for my email application?"
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: My name's Cyril; pleased to meet you!",
     [
      "Mi nómine es Cyril; yo es pleset incontrar te.",
      "Mi nómine es Cyril; yo es pleset incontrar te"
     ]
    ],
    [
     "Say in Interlingue: I think Tom is senile.",
     [
      "Yo pensa que Tom es senil.",
      "Yo pensa que Tom es senil"
     ]
    ],
    [
     "Say in Interlingue: Bigotry is not tolerated here.",
     [
      "Bigotteríe ne es tolerat ci.",
      "Bigotteríe ne es tolerat ci"
     ]
    ],
    [
     "Say in Interlingue: Pork is forbidden in Islam.",
     [
      "Li carne de porc es prohibit in li islam.",
      "Li carne de porc es prohibit in li islam"
     ]
    ],
    [
     "Say in Interlingue: Over ten million copies of the song were sold.",
     [
      "Plu quam deci milliones de copies del canzon esset vendit.",
      "Plu quam deci milliones de copies del canzon esset vendit"
     ]
    ],
    [
     "Say in Interlingue: What should I put in the subject line for my email application?",
     [
      "Quo yo deve metter in li subject-linea por mi resumé per e-post?",
      "Quo yo deve metter in li subject-linea por mi resumé per e-post"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un introduction",
   "lines": [
    [
     "A",
     "Mi nómine es Cyril; yo es pleset incontrar te.",
     "My name's Cyril; pleased to meet you!"
    ],
    [
     "B",
     "Yo pensa que Tom es senil.",
     "I think Tom is senile."
    ],
    [
     "A",
     "Bigotteríe ne es tolerat ci.",
     "Bigotry is not tolerated here."
    ],
    [
     "B",
     "Li carne de porc es prohibit in li islam.",
     "Pork is forbidden in Islam."
    ],
    [
     "A",
     "Plu quam deci milliones de copies del canzon esset vendit.",
     "Over ten million copies of the song were sold."
    ],
    [
     "B",
     "Quo yo deve metter in li subject-linea por mi resumé per e-post?",
     "What should I put in the subject line for my email application?"
    ]
   ],
   "qs": [
    {
     "q": "Who introduces himself in the first line?",
     "a": [
      "Cyril",
      "A"
     ]
    },
    {
     "q": "What does B ask about at the end?",
     "a": [
      "What to put in the subject line",
      "The subject line of an email"
     ]
    }
   ]
  },
  "text": {
   "title": "Regules e nómines",
   "kind": "Article",
   "paras": [
    [
     "Bigotteríe ne es tolerat ci. Li carne de porc es prohibit in li islam.",
     "Bigotry is not tolerated here. Pork is forbidden in Islam."
    ],
    [
     "Plu quam deci milliones de copies del canzon esset vendit. Yo pensa que Tom es senil.",
     "Over ten million copies of the song were sold. I think Tom is senile."
    ],
    [
     "Mi nómine es Cyril; yo es pleset incontrar te. Quo yo deve metter in li subject-linea por mi resumé per e-post?",
     "My name's Cyril; pleased to meet you! What should I put in the subject line for my email application?"
    ]
   ],
   "qs": [
    {
     "q": "What is forbidden in Islam according to the text?",
     "a": [
      "Pork",
      "The meat of pork"
     ]
    },
    {
     "q": "How many copies of the song were sold?",
     "a": [
      "Over ten million",
      "More than ten million"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 5 sentences in Interlingue: introduce yourself informally, give an opinion in the personal voice, and state one rule in the impersonal voice with es plus a participle. A full answer of 80 to 150 words would add English notes about register.",
   "sub": "A good answer shows the personal voice with yo and the impersonal voice with es plus a participle.",
   "use": [
    "pleset",
    "tolerat"
   ],
   "model": [
    "Mi nómine es Cyril; yo es pleset incontrar te. Yo pensa que Tom es senil. Bigotteríe ne es tolerat ci. Li carne de porc es prohibit in li islam.",
    "The model uses the personal voice for the introduction and opinion, then the impersonal voice for two rules."
   ]
  },
  "situations": [
   {
    "prompt": "You meet someone new at a party and introduce yourself in a personal, informal voice.",
    "criteria": [
     "Personal voice with yo and te",
     "States your name and that you are pleased to meet them"
    ],
    "model": [
     "Mi nómine es Cyril; yo es pleset incontrar te.",
     "My name's Cyril; pleased to meet you!"
    ],
    "evidence": [
     "Mi nómine es Cyril; yo es pleset incontrar te.",
     "My name's Cyril; pleased to meet you!"
    ]
   },
   {
    "prompt": "You post a notice for a venue stating impersonally that bigotry is not accepted there.",
    "criteria": [
     "Impersonal es plus the -t participle (tolerat)",
     "No yo or te"
    ],
    "model": [
     "Bigotteríe ne es tolerat ci.",
     "Bigotry is not tolerated here."
    ],
    "evidence": [
     "Bigotteríe ne es tolerat ci.",
     "Bigotry is not tolerated here."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Long sentences with que, si and quel",
  "goal": "I can read and build longer sentences that hold a main clause and a subordinate clause.",
  "can": [
   "I can use que after jurat and significa.",
   "I can use si with a future in a long sentence.",
   "I can use de qui and quel to attach a relative clause."
  ],
  "words": [
   [
    "nequande",
    "never",
    "adv"
   ],
   [
    "jurat",
    "swore",
    "v"
   ],
   [
    "rapiere",
    "rapier",
    "n"
   ],
   [
    "retrovar",
    "to find again",
    "v"
   ],
   [
    "ínconosset",
    "the unknown",
    "n"
   ],
   [
    "strax",
    "right away",
    "adv"
   ],
   [
    "significa",
    "means",
    "v"
   ],
   [
    "passate",
    "past",
    "n"
   ],
   [
    "salutar",
    "to greet",
    "v"
   ],
   [
    "genitores",
    "parents",
    "n"
   ]
  ],
  "grammar": {
   "title": "Complex subordination in long sentences",
   "summary": "Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it means He swore that if he ever found the rapier, he would kill the person right away on whom he found it.",
   "body": [
    "A long sentence in Interlingue is built by stacking clauses. In **Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it.** the verb **jurat** is followed by **que**, then a condition with **si**, then a result, then a relative clause with **che quel**.",
    "The same que opens a statement about a fact: **Li facte que yo dit adío a alquí in li passate ne necessimen significa que yo ne va salutar le in li futur.** (The fact that I said farewell to someone in the past doesn't necessarily mean I won't greet them in the future.) Here **que** appears twice, once after **facte** and once after **significa**.",
    "A condition can also sit inside a long sentence: **Vu va dir e far coses que vor genitores dit e fat, mem si vu jurat que vu vell nequande far les.** (You will say and do things your parents said and did, even if you swore you would never do them.) Notice **mem si** (even if) and **que** after jurat.",
    "Shorter relative clauses use **de qui** or **quel**: **Li mann de qui Tom furat li bicicle esset John.** (The man whose bike Tom stole was John.) and **Il arivat a un ponte, quel ductet trans un fluvie.** (He arrived at a bridge that led across a river.) Reading a long sentence means finding each que, si and quel first."
   ],
   "ex": [
    [
     "Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it.",
     "He swore that if he ever found the rapier, he would kill the person right away on whom he found it."
    ],
    [
     "Li facte que yo dit adío a alquí in li passate ne necessimen significa que yo ne va salutar le in li futur.",
     "The fact that I said farewell to someone in the past doesn't necessarily mean I won't greet them in the future."
    ],
    [
     "Vu va dir e far coses que vor genitores dit e fat, mem si vu jurat que vu vell nequande far les.",
     "You will say and do things your parents said and did, even if you swore you would never do them."
    ],
    [
     "Li mann de qui Tom furat li bicicle esset John.",
     "The man whose bike Tom stole was John."
    ],
    [
     "Il arivat a un ponte, quel ductet trans un fluvie.",
     "He arrived at a bridge that led across a river."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: The man whose bike Tom stole was John.",
     [
      "Li mann de qui Tom furat li bicicle esset John.",
      "Li mann de qui Tom furat li bicicle esset John"
     ]
    ],
    [
     "Say in Interlingue: He arrived at a bridge that led across a river.",
     [
      "Il arivat a un ponte, quel ductet trans un fluvie.",
      "Il arivat a un ponte, quel ductet trans un fluvie"
     ]
    ],
    [
     "Say in Interlingue: You will say and do things your parents said and did, even if you swore you would never do them.",
     [
      "Vu va dir e far coses que vor genitores dit e fat, mem si vu jurat que vu vell nequande far les.",
      "Vu va dir e far coses que vor genitores dit e fat, mem si vu jurat que vu vell nequande far les"
     ]
    ],
    [
     "Say in Interlingue: He swore that if he ever found the rapier, he would kill the person right away on whom he found it.",
     [
      "Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it.",
      "Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it"
     ]
    ],
    [
     "Say in Interlingue: The fact that I said farewell to someone in the past doesn't necessarily mean I won't greet them in the future.",
     [
      "Li facte que yo dit adío a alquí in li passate ne necessimen significa que yo ne va salutar le in li futur.",
      "Li facte que yo dit adío a alquí in li passate ne necessimen significa que yo ne va salutar le in li futur"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un conversation sur timore",
   "lines": [
    [
     "A",
     "Li max old e max fort emotion de homanité es timore, e li max old e max fort specie de timore es li timore del ínconosset.",
     "The oldest and strongest emotion of mankind is fear, and the oldest and strongest kind of fear is fear of the unknown."
    ],
    [
     "B",
     "Il arivat a un ponte, quel ductet trans un fluvie.",
     "He arrived at a bridge that led across a river."
    ],
    [
     "A",
     "Li mann de qui Tom furat li bicicle esset John.",
     "The man whose bike Tom stole was John."
    ],
    [
     "B",
     "Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it.",
     "He swore that if he ever found the rapier, he would kill the person right away on whom he found it."
    ],
    [
     "A",
     "Li facte que yo dit adío a alquí in li passate ne necessimen significa que yo ne va salutar le in li futur.",
     "The fact that I said farewell to someone in the past doesn't necessarily mean I won't greet them in the future."
    ],
    [
     "B",
     "Vu va dir e far coses que vor genitores dit e fat, mem si vu jurat que vu vell nequande far les.",
     "You will say and do things your parents said and did, even if you swore you would never do them."
    ]
   ],
   "qs": [
    {
     "q": "What is the oldest and strongest kind of fear?",
     "a": [
      "Fear of the unknown",
      "The fear of the unknown"
     ]
    },
    {
     "q": "Whose bike did Tom steal?",
     "a": [
      "John's",
      "The man John's bike"
     ]
    }
   ]
  },
  "text": {
   "title": "Un conta curt",
   "kind": "Story",
   "paras": [
    [
     "Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it. Il arivat a un ponte, quel ductet trans un fluvie.",
     "He swore that if he ever found the rapier, he would kill the person right away on whom he found it. He arrived at a bridge that led across a river."
    ],
    [
     "Li max old e max fort emotion de homanité es timore, e li max old e max fort specie de timore es li timore del ínconosset. Surprisantmen, a unesim vise li chambre esset vacui.",
     "The oldest and strongest emotion of mankind is fear, and the oldest and strongest kind of fear is fear of the unknown. Surprisingly, at first glance the room was empty."
    ],
    [
     "Li facte que yo dit adío a alquí in li passate ne necessimen significa que yo ne va salutar le in li futur. Ella venit in un forest u it ja hat devenit obscur.",
     "The fact that I said farewell to someone in the past doesn't necessarily mean I won't greet them in the future. She entered a forest where it had already gotten dark."
    ]
   ],
   "qs": [
    {
     "q": "What did he swear to do if he found the rapier?",
     "a": [
      "Kill the person right away",
      "To kill the person he found it on"
     ]
    },
    {
     "q": "What was the room like at first glance?",
     "a": [
      "Empty",
      "It was empty"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 sentences in Interlingue that each contain at least two clauses. Use que, si, quel or de qui in them, and add English notes if you write 80 to 150 words in total.",
   "sub": "A good answer shows que after a verb, a si clause and a relative clause with quel or de qui.",
   "use": [
    "nequande",
    "retrovar"
   ],
   "model": [
    "Il jurat, que si il jamá va retrovar li rapiere, il va mortar strax li person che quel il trova it. Li mann de qui Tom furat li bicicle esset John. Il arivat a un ponte, quel ductet trans un fluvie. Vu va dir e far coses que vor genitores dit e fat, mem si vu jurat que vu vell nequande far les. Li max old e max fort emotion de homanité es timore.",
    "The model shows que with si, a relative clause with de qui and a relative clause with quel."
   ]
  }
 }
]);
