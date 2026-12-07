import { advBlock } from './_adv.js';

// Catalan B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CA_2 = advBlock('ca', 50, [
 {
  "level": "A1",
  "title": "No i mai: saying no",
  "goal": "Say no to an offer and say what you do not have, want or do, with no, mai, res and cap.",
  "can": [
   "Say No, gràcies to refuse politely",
   "Put no before the verb: No tinc família",
   "Add mai, res or cap to say never, nothing, not any"
  ],
  "words": [
   [
    "família",
    "family",
    "n"
   ],
   [
    "mai",
    "never",
    "adv"
   ],
   [
    "res",
    "nothing, not anything",
    "pron"
   ],
   [
    "cap",
    "no, not any",
    "det"
   ],
   [
    "ja no",
    "no longer",
    "phrase"
   ],
   [
    "en comú",
    "in common",
    "phrase"
   ],
   [
    "Déu",
    "God",
    "n"
   ],
   [
    "estudia",
    "he studies",
    "v"
   ],
   [
    "francès",
    "French",
    "n"
   ],
   [
    "filles",
    "daughters",
    "n"
   ],
   [
    "sucre",
    "sugar",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying no: negation",
   "summary": "Catalan puts the negative particle no before the verb: No tinc família means I have no family.",
   "body": [
    "The negative particle is **no**, and it goes directly before the verb: **No tinc família.** (I have no family.) and **No vull sucre.** (I don't want sugar.). Catalan marks no with a particle rather than by changing the verb.",
    "To say you never do something, keep **no** before the verb and add **mai** after it: **No em canso mai de parlar.** (I never get tired of talking.). To say nothing, use **res**: **No tinc res en comú amb ella.** (I have nothing in common with her.). To say not any, use **cap** before the noun: **No tinc cap gat.** (I don't have a cat.). So the negative word comes after the verb and no stays in front of it.",
    "To say that something is no longer true, put **ja** before **no**: **En Tom ja no estudia francès.** (Tom is no longer studying French.).",
    "On its own, **No, gràcies.** is the short way to refuse an offer politely (No, thank you.). A plain answer to a question can also be just **No.**"
   ],
   "ex": [
    [
     "No tinc família.",
     "I have no family."
    ],
    [
     "No em canso mai de parlar.",
     "I never get tired of talking."
    ],
    [
     "No tinc res en comú amb ella.",
     "I have nothing in common with her."
    ],
    [
     "No tinc cap gat.",
     "I don't have a cat."
    ],
    [
     "En Tom ja no estudia francès.",
     "Tom is no longer studying French."
    ],
    [
     "No, gràcies.",
     "No, thank you."
    ]
   ],
   "drills": [
    [
     "Say in Catalan: I have no family.",
     [
      "No tinc família."
     ]
    ],
    [
     "Say in Catalan: No, thank you.",
     [
      "No, gràcies."
     ]
    ],
    [
     "Say in Catalan: I never get tired of talking.",
     [
      "No em canso mai de parlar."
     ]
    ],
    [
     "Say in Catalan: I have nothing in common with her.",
     [
      "No tinc res en comú amb ella."
     ]
    ],
    [
     "Say in Catalan: Tom is no longer studying French.",
     [
      "En Tom ja no estudia francès."
     ]
    ],
    [
     "Say in Catalan: I don't have a cat.",
     [
      "No tinc cap gat."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tens família?",
   "lines": [
    [
     "A",
     "Quants fills tens?",
     "How many children do you have?"
    ],
    [
     "B",
     "No tinc cap fill.",
     "I have no children."
    ],
    [
     "A",
     "Tens família?",
     "Do you have family?"
    ],
    [
     "B",
     "No tinc família.",
     "I have no family."
    ],
    [
     "A",
     "Vols sucre?",
     "Do you want sugar?"
    ],
    [
     "B",
     "No vull sucre.",
     "I don't want sugar."
    ],
    [
     "A",
     "Vols treballar?",
     "Do you want to work?"
    ],
    [
     "B",
     "No vull treballar.",
     "I don't want to work."
    ]
   ],
   "qs": [
    {
     "q": "Does the speaker have children?",
     "a": [
      "No",
      "No, none"
     ]
    },
    {
     "q": "What does the speaker not want in the third exchange?",
     "a": [
      "Sugar",
      "He does not want sugar"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 or 6 short sentences about what you do not have and do not want. Use no before every verb and at least one of mai, res or cap.",
   "sub": "Each sentence puts no before the verb; one sentence uses mai, res or cap; the sentences are short and complete.",
   "use": [
    "família",
    "mai",
    "cap"
   ],
   "model": [
    "No tinc família en aquesta ciutat. No tinc cap gat. No vull sucre. No vull treballar avui. No tinc res a la cuina. No em canso mai de parlar.",
    "The model puts no before every verb and uses cap, res and mai after it."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Tu or vostè: informal and polite you",
  "goal": "Choose between informal tu and polite vostè when you ask, answer and give a command.",
  "can": [
   "Say Qui ets tu? to a friend and Qui és vostè? politely",
   "Use the third-person verb with vostè: Vostè és, Escrigui",
   "Choose deixa or deixi, escriu or escrigui by who you address"
  ],
  "words": [
   [
    "vostè",
    "you (polite)",
    "pron"
   ],
   [
    "tu",
    "you (informal)",
    "pron"
   ],
   [
    "senyor",
    "Mr, sir",
    "n"
   ],
   [
    "escrigui",
    "write (polite command)",
    "v"
   ],
   [
    "escriu",
    "write (informal command)",
    "v"
   ],
   [
    "deixi",
    "stop (polite command)",
    "v"
   ],
   [
    "deixa",
    "stop (informal command)",
    "v"
   ],
   [
    "saps",
    "you know (informal)",
    "v"
   ],
   [
    "sap",
    "he or she knows; you know (polite)",
    "v"
   ],
   [
    "sigui",
    "be (polite command)",
    "v"
   ],
   [
    "alta",
    "tall (feminine)",
    "adj"
   ],
   [
    "llibre",
    "book",
    "n"
   ]
  ],
  "grammar": {
   "title": "Tu and vostè: informal and polite you",
   "summary": "Catalan has informal tu and polite vostè: Qui ets tu? to a friend, Qui és vostè? to someone you address politely.",
   "body": [
    "For one person you can say **tu** (informal) or **vostè** (polite). With tu the verb has its own second-person form: **Qui ets tu?** and **Ets una dona alta.** With vostè the verb is the third-person form: **Qui és vostè?** and **Vostè és una dona alta.** Both pairs mean the same thing in English (Who are you?, You're a tall woman.); only the register changes.",
    "Commands show the same split. The informal command is **Escriu el que saps.** and the polite one is **Escrigui el que sap.** (Write what you know.). Two things change: the command ends in -ui instead of -u, and the verb saps becomes **sap**, the third-person form, as in En Tom no sap nedar (Tom can't swim).",
    "The same happens with si us plau: **Si us plau, deixa de menjar.** is informal and **Si us plau, deixi de menjar.** is polite (Please stop eating.). The earlier imperative unit of this course already teaches the vostè forms ending in -i.",
    "Informal speech also uses teu: **Deixa'm el teu llibre, si us plau.** (Lend me your book, please.). Use the polite forms for someone you address with a title such as **senyor** (El senyor Smith beu cafè, Mr Smith is drinking coffee), and the informal forms for a friend."
   ],
   "ex": [
    [
     "Qui ets tu?",
     "Who are you?"
    ],
    [
     "Qui és vostè?",
     "Who are you? (polite)"
    ],
    [
     "Ets una dona alta.",
     "You're a tall woman."
    ],
    [
     "Vostè és una dona alta.",
     "You're a tall woman. (polite)"
    ],
    [
     "Escriu el que saps.",
     "Write what you know."
    ],
    [
     "Escrigui el que sap.",
     "Write what you know. (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Who are you? (informal)",
     [
      "Qui ets tu?"
     ]
    ],
    [
     "Ask someone you address politely: Who are you?",
     [
      "Qui és vostè?"
     ]
    ],
    [
     "Tell a friend: Write what you know.",
     [
      "Escriu el que saps."
     ]
    ],
    [
     "Tell someone you address politely: Write what you know.",
     [
      "Escrigui el que sap."
     ]
    ],
    [
     "Politely: Please stop eating.",
     [
      "Si us plau, deixi de menjar."
     ]
    ],
    [
     "To a friend: Please stop eating.",
     [
      "Si us plau, deixa de menjar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Senyor Smith i en Tom",
   "lines": [
    [
     "A",
     "Bon dia, senyor Smith.",
     "Good morning, Mr Smith."
    ],
    [
     "B",
     "Bon dia.",
     "Good morning."
    ],
    [
     "A",
     "Escrigui el que sap, si us plau.",
     "Write what you know, please."
    ],
    [
     "B",
     "D'acord.",
     "All right."
    ],
    [
     "A",
     "Escriu el que saps, Tom.",
     "Write what you know, Tom."
    ],
    [
     "B",
     "D'acord, ho faré de nou.",
     "All right, I will do it again."
    ],
    [
     "A",
     "Deixa'm el teu llibre, si us plau.",
     "Lend me your book, please."
    ],
    [
     "B",
     "Aquí és el teu llibre.",
     "Here is your book."
    ]
   ],
   "qs": [
    {
     "q": "Which command does A use with Mr Smith?",
     "a": [
      "Escrigui el que sap",
      "The polite one, escrigui"
     ]
    },
    {
     "q": "Which command does A use with Tom?",
     "a": [
      "Escriu el que saps",
      "The informal one, escriu"
     ]
    }
   ]
  },
  "text": {
   "title": "Una carta al senyor Smith",
   "kind": "Letter",
   "paras": [
    [
     "Bon dia, senyor Smith. Moltes gràcies per la invitació.",
     "Good morning, Mr Smith. Thank you so much for inviting me."
    ],
    [
     "Ell és el director d'un hotel. El senyor Smith beu cafè.",
     "He is the manager of a hotel. Mr Smith is drinking coffee."
    ],
    [
     "Si us plau, escrigui el que sap. Moltes gràcies.",
     "Please write what you know. Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What does Mr Smith do?",
     "a": [
      "He is the manager of a hotel",
      "He manages a hotel"
     ]
    },
    {
     "q": "Which form of the command does the letter use, tu or vostè?",
     "a": [
      "Vostè",
      "The polite form, escrigui"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short requests, one to Mr Smith and one to your friend Tom (6 to 8 sentences in all). Use the polite command for Mr Smith and the informal command for Tom.",
   "sub": "The note to Mr Smith uses escrigui and senyor; the note to Tom uses escriu; both say please.",
   "use": [
    "senyor",
    "escrigui",
    "escriu"
   ],
   "model": [
    "Bon dia, senyor Smith. Escrigui el seu nom i la seva adreça en aquest paper, si us plau. Escrigui també el seu número de telèfon. Moltes gràcies per la seva ajuda. Hola, Tom! Escriu el que saps del viatge, si us plau. Deixa'm també el teu llibre, perquè no trobo el meu. Gràcies i fins demà!",
    "The model uses escrigui and seu with senyor, escriu and teu with Tom, and says please in both."
   ]
  },
  "situations": [
   {
    "prompt": "A stranger at a café table whom you address as vostè is eating where eating is not allowed. Ask politely, with please, that they stop eating.",
    "criteria": [
     "Uses the polite command deixi, not deixa",
     "Includes si us plau",
     "Does not use tu forms"
    ],
    "model": [
     "Si us plau, deixi de menjar.",
     "Please stop eating."
    ],
    "evidence": [
     "Si us plau, deixi de menjar.",
     "Please stop eating."
    ]
   },
   {
    "prompt": "Your classmate Tom, a friend you address as tu, has not started the exercise. Tell him to write what he knows.",
    "criteria": [
     "Uses the informal command escriu",
     "Uses saps, the second-person form",
     "Does not use the polite escrigui"
    ],
    "model": [
     "Escriu el que saps.",
     "Write what you know."
    ],
    "evidence": [
     "Escriu el que saps.",
     "Write what you know."
    ]
   },
   {
    "prompt": "You meet a man you address as vostè at a reception and want to know who he is. Ask him politely.",
    "criteria": [
     "Uses vostè",
     "Uses the third-person verb és, not ets"
    ],
    "model": [
     "Qui és vostè?",
     "Who are you?"
    ],
    "evidence": [
     "Qui és vostè?",
     "Who are you? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite vostè with other verbs: formal address",
  "goal": "Use vostè with the third-person verb in questions, statements and obligations, and recognise the informal forms.",
  "can": [
   "Ask Què desitja vostè? politely and Què vols? informally",
   "Say Vostè ho necessita and Vostè no ha de menjar-ho with the third-person verb",
   "Open with Disculpi to a stranger and Disculpa to a friend"
  ],
  "words": [
   [
    "desitja",
    "he or she wants; you want (polite)",
    "v"
   ],
   [
    "necessita",
    "he or she needs; you need (polite)",
    "v"
   ],
   [
    "vols",
    "you want (informal)",
    "v"
   ],
   [
    "disculpi",
    "excuse me (polite)",
    "v"
   ],
   [
    "disculpa",
    "excuse me, sorry (informal)",
    "v"
   ],
   [
    "voldria",
    "I would like",
    "v"
   ],
   [
    "aspirina",
    "aspirin",
    "n"
   ],
   [
    "hora",
    "hour, time",
    "n"
   ],
   [
    "malalt",
    "ill",
    "adj"
   ],
   [
    "menjar-ho",
    "to eat it",
    "v"
   ],
   [
    "necessitar",
    "to need",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal address: vostè with other verbs",
   "summary": "Vostè takes the third-person verb: Què desitja vostè? to a stranger, Què vols? to a friend.",
   "body": [
    "The polite pronoun **vostè** goes with the third-person verb, not the second-person one. The question **Què desitja vostè?** (What would you like?) uses desitja, and the informal question **Què vols?** uses vols. In the same way **Vostè ho necessita.** (You need it.) uses necessita.",
    "The pattern holds for obligation. The informal form is **Has de menjar més a poc a poc.** (You should eat slower.), with has. The polite form is **Vostè no ha de menjar-ho.** (You don't have to eat it.), with ha, the third-person form of the same verb.",
    "To get a stranger's attention, use the polite command **Disculpi, quina hora és?** (Excuse me, what time is it?). Between friends the informal command **Disculpa?** (Sorry?) ends in -a. This is the same -i against -a contrast you met with deixi and deixa.",
    "Choose the register from who you are speaking to: vostè and the third-person verb for a stranger, customer or someone you address politely; tu and the second-person verb for a friend. Always keep the same register through a whole exchange."
   ],
   "ex": [
    [
     "Què vols?",
     "What would you like?"
    ],
    [
     "Què desitja vostè?",
     "What would you like? (polite)"
    ],
    [
     "Vostè ho necessita.",
     "You need it. (polite)"
    ],
    [
     "Has de menjar més a poc a poc.",
     "You should eat slower."
    ],
    [
     "Vostè no ha de menjar-ho.",
     "You don't have to eat it. (polite)"
    ],
    [
     "Disculpi, quina hora és?",
     "Excuse me, what time is it?"
    ]
   ],
   "drills": [
    [
     "Ask a friend: What do you want?",
     [
      "Què vols?"
     ]
    ],
    [
     "Ask a stranger politely: What would you like?",
     [
      "Què desitja vostè?"
     ]
    ],
    [
     "Tell a customer politely: You need it.",
     [
      "Vostè ho necessita."
     ]
    ],
    [
     "Tell a friend: You should eat slower.",
     [
      "Has de menjar més a poc a poc."
     ]
    ],
    [
     "Tell someone politely: You don't have to eat it.",
     [
      "Vostè no ha de menjar-ho."
     ]
    ],
    [
     "Excuse yourself politely to a stranger and ask the time.",
     [
      "Disculpi, quina hora és?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A la farmàcia",
   "lines": [
    [
     "A",
     "Bon dia. Què desitja vostè?",
     "Good morning. What would you like?"
    ],
    [
     "B",
     "Voldria una aspirina.",
     "I'd like some aspirin."
    ],
    [
     "A",
     "Vostè està malalt?",
     "Are you ill?"
    ],
    [
     "B",
     "Sí, estic malalt.",
     "Yes, I am ill."
    ],
    [
     "A",
     "Vostè ho necessita.",
     "You need it."
    ],
    [
     "B",
     "Moltes gràcies.",
     "Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What does the customer ask for?",
     "a": [
      "Aspirin",
      "An aspirin"
     ]
    },
    {
     "q": "Does the pharmacist use tu or vostè?",
     "a": [
      "Vostè",
      "The polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a counter and a customer you do not know comes up. Ask politely what they would like.",
    "criteria": [
     "Uses vostè",
     "Uses desitja, the third-person verb, not vols"
    ],
    "model": [
     "Què desitja vostè?",
     "What would you like?"
    ],
    "evidence": [
     "Què desitja vostè?",
     "What would you like? (polite)"
    ]
   },
   {
    "prompt": "You stop a stranger in the street and need to know the time. Get their attention politely and ask.",
    "criteria": [
     "Opens with the polite command disculpi",
     "Asks quina hora és"
    ],
    "model": [
     "Disculpi, quina hora és?",
     "Excuse me, what time is it?"
    ],
    "evidence": [
     "Disculpi, quina hora és?",
     "Excuse me, what time is it?"
    ]
   },
   {
    "prompt": "A friend you address as tu eats too fast. Advise your friend to eat slower, using the informal form.",
    "criteria": [
     "Uses has, the second-person form",
     "Does not use vostè or ha"
    ],
    "model": [
     "Has de menjar més a poc a poc.",
     "You should eat slower."
    ],
    "evidence": [
     "Has de menjar més a poc a poc.",
     "You should eat slower."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register across a sentence: vostè, seu and teu",
  "goal": "Keep polite or informal address consistent across pronouns, possessives and prepositions, and write a short polite note.",
  "can": [
   "Use amb vostè against amb tu after a preposition",
   "Use el seu with vostè and el teu or la teva with tu",
   "Write a short polite note that keeps vostè and the third-person verb throughout"
  ],
  "words": [
   [
    "cònjuge",
    "spouse",
    "n"
   ],
   [
    "heroïna",
    "hero, heroine",
    "n"
   ],
   [
    "heroi",
    "hero",
    "n"
   ],
   [
    "amb vostè",
    "with you (polite)",
    "phrase"
   ],
   [
    "amb tu",
    "with you (informal)",
    "phrase"
   ],
   [
    "com que",
    "as, since",
    "conj"
   ],
   [
    "hi aniré",
    "I will go there",
    "phrase"
   ],
   [
    "bossa",
    "bag",
    "n"
   ],
   [
    "passa",
    "he or she spends; you spend (polite)",
    "v"
   ],
   [
    "còpia",
    "copy",
    "n"
   ],
   [
    "informe",
    "report",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register across a sentence",
   "summary": "Polite address stays consistent through the whole sentence: Vostè és una heroïna als meus ulls, but Ets un heroi als meus ulls.",
   "body": [
    "After a preposition, the polite pronoun is **vostè** and the informal one is **tu**: **Com que estic malalt, no hi aniré amb vostè.** (As I'm sick, I won't go with you.) and **Voldria sortir amb tu.** (I'd like to go out with you.). The pronoun is what signals the register here, because the verb does not change.",
    "The possessive follows the same choice. With vostè the possessive is **seu**: **Quant de temps passa vostè amb el seu cònjuge?** (How much time do you spend with your spouse?). With tu the possessive is **teu** or **teva**: **Aquí és la teva bossa.** (Here is your bag.). Here seu is the possessive of the person addressed politely.",
    "Even a compliment changes register. The informal sentence is **Ets un heroi als meus ulls.** and the polite one is **Vostè és una heroïna als meus ulls.** (You're a hero in my eyes.). Notice that the noun heroi or heroïna agrees with the gender of the person addressed, just as in **Ets una heroïna als meus ulls.**",
    "A polite note keeps one register from the greeting to the end: the title senyor, vostè, the third-person verb and the possessive seu. Do not mix in tu forms halfway through."
   ],
   "ex": [
    [
     "Com que estic malalt, no hi aniré amb vostè.",
     "As I'm sick, I won't go with you. (polite)"
    ],
    [
     "Voldria sortir amb tu.",
     "I'd like to go out with you."
    ],
    [
     "Quant de temps passa vostè amb el seu cònjuge?",
     "How much time do you spend with your spouse? (polite)"
    ],
    [
     "Aquí és la teva bossa.",
     "Here is your bag."
    ],
    [
     "Vostè és una heroïna als meus ulls.",
     "You're a hero in my eyes. (polite)"
    ],
    [
     "Ets un heroi als meus ulls.",
     "You're a hero in my eyes."
    ]
   ],
   "drills": [
    [
     "Tell a friend (a man): You're a hero in my eyes.",
     [
      "Ets un heroi als meus ulls."
     ]
    ],
    [
     "Tell a woman you address politely: You're a hero in my eyes.",
     [
      "Vostè és una heroïna als meus ulls."
     ]
    ],
    [
     "Tell someone you address politely: As I'm sick, I won't go with you.",
     [
      "Com que estic malalt, no hi aniré amb vostè."
     ]
    ],
    [
     "Tell a friend: I'd like to go out with you.",
     [
      "Voldria sortir amb tu."
     ]
    ],
    [
     "Ask someone politely: How much time do you spend with your spouse?",
     [
      "Quant de temps passa vostè amb el seu cònjuge?"
     ]
    ],
    [
     "Tell a friend: Here is your bag.",
     [
      "Aquí és la teva bossa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A la recepció",
   "lines": [
    [
     "A",
     "Qui és vostè?",
     "Who are you?"
    ],
    [
     "B",
     "Sóc el senyor Smith.",
     "I am Mr Smith."
    ],
    [
     "A",
     "Què desitja vostè?",
     "What would you like?"
    ],
    [
     "B",
     "Voldria una còpia de l'informe.",
     "I'd like a copy of the report."
    ],
    [
     "A",
     "Vostè ho necessita?",
     "Do you need it?"
    ],
    [
     "B",
     "Sí. Moltes gràcies.",
     "Yes. Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What does Mr Smith want?",
     "a": [
      "A copy of the report",
      "A copy of the informe"
     ]
    },
    {
     "q": "Does A address him as tu or vostè?",
     "a": [
      "Vostè",
      "Politely, with vostè"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a polite note (80–150 words) to a man you do not know, Mr Smith. Greet him with his title, ask what he would like, and thank him. Keep vostè and the third-person verb throughout.",
   "sub": "The note uses senyor, vostè and the third-person verb desitja or necessita, with no tu forms.",
   "use": [
    "còpia",
    "informe"
   ],
   "model": [
    "Bon dia, senyor Smith. Hem rebut el seu missatge, però no hem entès del tot què desitja vostè. Necessita una còpia de l'informe o prefereix parlar abans amb la directora? Si vol la còpia, la podem enviar avui mateix a la seva adreça. Si, en canvi, desitja parlar amb ella, pot venir a l'oficina dijous a les deu del matí. Digui'ns, si us plau, què li va més bé. Estem a la seva disposició. Disculpi les molèsties i moltes gràcies per la seva paciència.",
    "The model keeps vostè and the third-person verb from the greeting to the thanks."
   ]
  },
  "situations": [
   {
    "prompt": "You admire a woman you address as vostè, the head of a clinic. Tell her politely that she is a hero in your eyes.",
    "criteria": [
     "Uses vostè with és",
     "Uses heroïna, the feminine noun",
     "Does not use ets"
    ],
    "model": [
     "Vostè és una heroïna als meus ulls.",
     "You're a hero in my eyes."
    ],
    "evidence": [
     "Vostè és una heroïna als meus ulls.",
     "You're a hero in my eyes."
    ]
   },
   {
    "prompt": "You are ill and cannot attend a visit that an official you address as vostè proposed. Tell them you will not go with them.",
    "criteria": [
     "Uses amb vostè, not amb tu",
     "Gives the reason with com que estic malalt"
    ],
    "model": [
     "Com que estic malalt, no hi aniré amb vostè.",
     "As I'm sick, I won't go with you."
    ],
    "evidence": [
     "Com que estic malalt, no hi aniré amb vostè.",
     "As I'm sick, I won't go with you."
    ]
   },
   {
    "prompt": "Your old friend, a man you address as tu, has helped you a great deal. Tell him he is a hero in your eyes.",
    "criteria": [
     "Uses ets, the informal verb",
     "Uses heroi, the masculine noun",
     "Does not use vostè"
    ],
    "model": [
     "Ets un heroi als meus ulls.",
     "You're a hero in my eyes."
    ],
    "evidence": [
     "Ets un heroi als meus ulls.",
     "You're a hero in my eyes."
    ]
   }
  ]
 }
]);
