import { advBlock } from './_adv.js';

// Guarani B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GN = advBlock('gn', 34, [
 {
  "level": "A1",
  "title": "Mávapa? Mba'érepa? Asking questions",
  "goal": "Ask simple yes/no questions and who, what, why, when and how many questions in Guarani.",
  "can": [
   "Turn a statement into a question with -pa or piko: Rehendúpa peteĩ mba'e?",
   "Ask with question words: Mávapa ha'e? Mba'érepa? Araka'épa rehóta?",
   "Check a fact with ajépa and añetépa"
  ],
  "words": [
   [
    "mávapa",
    "who?",
    "pron"
   ],
   [
    "máva",
    "who",
    "pron"
   ],
   [
    "mba'érepa",
    "why?",
    "adv"
   ],
   [
    "araka'épa",
    "when? what time?",
    "adv"
   ],
   [
    "piko",
    "question particle",
    "particle"
   ],
   [
    "mba'épa",
    "what?",
    "pron"
   ],
   [
    "mboy",
    "how many, how much",
    "pron"
   ],
   [
    "ajépa",
    "isn't it? (tag question)",
    "particle"
   ],
   [
    "añetépa",
    "really?",
    "phrase"
   ],
   [
    "moõgui",
    "from where",
    "adv"
   ],
   [
    "ndaikuaái",
    "I don't know",
    "phrase"
   ],
   [
    "rehóta",
    "you will go",
    "v"
   ]
  ],
  "grammar": {
   "title": "Question particles and question words",
   "summary": "Add -pa or piko to make a question: Rehendúpa peteĩ mba'e? (Do you hear any sound?)",
   "body": [
    "Guarani marks a yes/no question with a question particle (WALS: question particle). The particle can be the ending **-pa** on the first word or the separate word **piko** after it, with no change in meaning: **Rehendúpa peteĩ mba'e?** and **Rehendu piko peteĩ mba'e?** both mean 'Do you hear any sound?'. In the same way **Rehechakuaápa?** and **Ikatúpa rehecha?** both mean 'Can you see?'.",
    "Question words carry the same ending -pa: **mávapa** 'who?', **mba'épa** 'what?', **mba'érepa** 'why?', **araka'épa** 'when?'. Examples: **Mávapa ha'e?** 'Who is he?', **Araka'épa rehóta?** 'What time are you going?', and on its own **Mba'érepa?** 'Why?'.",
    "A question word can also be followed by **piko** instead of -pa: **Mba'ére piko yvága hovy?** 'How come the sky is blue?' and **Máva piko ohendu chupe?** 'Who listens to him?'. **Mboy** 'how many' can stand without a particle: **Mboy sevói?** 'How many onions?'. In all these attested examples the question word comes first.",
    "To check something, add the tag **ajépa** 'isn't it?' at the end: **Tom imitãite gueteri, ajépa?** 'Tom is still too young, isn't he?'. To react with surprise, say **Añetépa?** 'Really?'."
   ],
   "ex": [
    [
     "Rehendúpa peteĩ mba'e?",
     "Do you hear any sound?"
    ],
    [
     "Rehendu piko peteĩ mba'e?",
     "Do you hear any sound?"
    ],
    [
     "Mávapa ha'e?",
     "Who is he?"
    ],
    [
     "Araka'épa rehóta?",
     "What time are you going?"
    ],
    [
     "Mba'ére piko yvága hovy?",
     "How come the sky is blue?"
    ],
    [
     "Tom imitãite gueteri, ajépa?",
     "Tom is still too young, isn't he?"
    ]
   ],
   "drills": [
    [
     "Ask in Guarani: Who is he?",
     [
      "Mávapa ha'e?"
     ]
    ],
    [
     "Ask in Guarani: Why?",
     [
      "Mba'érepa?"
     ]
    ],
    [
     "Ask in Guarani: What time are you going?",
     [
      "Araka'épa rehóta?"
     ]
    ],
    [
     "Ask in Guarani: Really?",
     [
      "Añetépa?"
     ]
    ],
    [
     "Ask in Guarani: Have you eaten?",
     [
      "Rekarúmapa?"
     ]
    ],
    [
     "Ask in Guarani with piko: Are you still listening?",
     [
      "Rehendu piko gueteri?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ko ára",
   "lines": [
    [
     "A",
     "Mba'ére piko yvága hovy?",
     "How come the sky is blue?"
    ],
    [
     "B",
     "Ndaikuaái.",
     "I don't know."
    ],
    [
     "A",
     "Hi'ã piko ndéve okytaha ko ára?",
     "Do you think it's going to rain today?"
    ],
    [
     "B",
     "Nahi'ãi chéve okytaha ko ára.",
     "I don't think it's going to rain today."
    ],
    [
     "A",
     "Araka'épa rehóta?",
     "What time are you going?"
    ],
    [
     "B",
     "Ko'ãga. Jajohecháta ko'ẽrõ!",
     "Now. See you tomorrow!"
    ],
    [
     "A",
     "Jajohecháta!",
     "See you!"
    ]
   ],
   "qs": [
    {
     "q": "Does B think it will rain today?",
     "a": [
      "No",
      "No, B does not think so"
     ]
    },
    {
     "q": "When is B going?",
     "a": [
      "Now",
      "Right now"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You meet a new classmate. Write five or six short questions you could ask them in Guarani: who someone is, when they are going, whether they are still listening, and whether a place is beautiful.",
   "sub": "Each question uses -pa or piko or a question word, and ends with a question mark.",
   "use": [
    "mávapa",
    "araka'épa"
   ],
   "model": [
    "Maitei, Tom. Mávapa ha'e? Araka'épa rehóta? Upe ypa'ũ piko iporã? Rehendu piko gueteri? Jajohecháta ko'ẽrõ.",
    "The model mixes question words with -pa and yes/no questions with piko."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ejumíkena: polite requests",
  "goal": "Make polite requests and say please and don't in Guarani.",
  "can": [
   "Soften a command with -mi and -kena: Ejumíkena javete",
   "Say please with ikatúrõ, ikatumírõ and ikatumína",
   "Say don't with ani: Ani epoko che rehe"
  ],
  "words": [
   [
    "ikatumína",
    "please",
    "phrase"
   ],
   [
    "ikatúrõ",
    "please, if possible",
    "phrase"
   ],
   [
    "ikatumírõ",
    "please",
    "phrase"
   ],
   [
    "javete",
    "on time",
    "adv"
   ],
   [
    "tenondépe",
    "forward, in front",
    "adv"
   ],
   [
    "ani",
    "don't (prohibitive)",
    "particle"
   ],
   [
    "eha'arõ",
    "wait!",
    "v"
   ],
   [
    "eha'ã",
    "try!",
    "v"
   ],
   [
    "chéve",
    "to me, for me",
    "pron"
   ],
   [
    "ko'ãga",
    "now",
    "adv"
   ],
   [
    "pya'e",
    "quickly",
    "adv"
   ],
   [
    "eme'ẽ",
    "give!",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite requests: -mi, -kena and ikatúrõ",
   "summary": "Add -mi and -kena to a command to make it polite: Ejumíkena javete (Please come on time).",
   "body": [
    "You already know the command prefix e-. A bare command such as **Ehendu!** 'Listen!' is direct. Adding **-mi** softens it: **Ehendumi, ikatúrõ** 'Listen, please' and **Ehendumi guyrakuéra** 'Listen to the birds.'",
    "The endings **-kena**, **-ke** and **-na** also make a request. Together with -mi they give a very polite form: **Eikemíkena ko'ãga** 'Please enter now', **Ejumíkena javete** 'Please come on time'. The plain **-ke** is more urgent: **Ko'ãga, ehendúke!** 'Now, listen!'; **Chehendúna!** 'Listen to me!'.",
    "With a noun, say please with **ikatúrõ**, **ikatumírõ** or **ikatumína** after it: **Y añónte, ikatumírõ** 'Just water, please' and **Víno pytã, ikatumína** 'Red wine, please.'",
    "To tell someone not to do something, put **ani** before the command: **Ani epoko che rehe** 'Don't touch me', **Ani reho!** 'Don't go!'. For several people use the pe- prefix: **Ani peho!** and **Pehendumíkena!** 'Please listen!'."
   ],
   "ex": [
    [
     "Ehendumi, ikatúrõ.",
     "Listen, please."
    ],
    [
     "Eikemíkena ko'ãga.",
     "Please enter now."
    ],
    [
     "Ejumíkena javete.",
     "Please come on time."
    ],
    [
     "Y añónte, ikatumírõ.",
     "Just water, please."
    ],
    [
     "Ani epoko che rehe.",
     "Don't touch me."
    ],
    [
     "Pehendumíkena!",
     "Please listen!"
    ]
   ],
   "drills": [
    [
     "Say politely in Guarani: Please come on time.",
     [
      "Ejumíkena javete."
     ]
    ],
    [
     "Order politely in Guarani: Just water, please.",
     [
      "Y añónte, ikatumírõ."
     ]
    ],
    [
     "Say politely in Guarani: Please do it quickly.",
     [
      "Ejapomíkena pya'e."
     ]
    ],
    [
     "Say to one person in Guarani: Don't touch me.",
     [
      "Ani epoko che rehe."
     ]
    ],
    [
     "Say politely in Guarani: Look forward, please.",
     [
      "Emañamíkena tenondépe."
     ]
    ],
    [
     "Say politely in Guarani: Please give me something to drink.",
     [
      "Eme'ẽmíkena chéve che ha'umirã.",
      "Eme'ẽmíkena chéve che hay'urã."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ógape",
   "lines": [
    [
     "A",
     "Maitei. Kóva piko Goto róga?",
     "Hello. Is this the Gotos' residence?"
    ],
    [
     "B",
     "Héẽ. Eikemíkena ko'ãga.",
     "Yes. Please come in now."
    ],
    [
     "A",
     "Aguyje. Eme'ẽmíkena chéve che ha'umirã.",
     "Thank you. Please give me something to drink."
    ],
    [
     "B",
     "Mba'épa reipota?",
     "What would you like?"
    ],
    [
     "A",
     "Y añónte, ikatumírõ.",
     "Just water, please."
    ],
    [
     "B",
     "Oĩma. Eha'arõ sapy'ami.",
     "OK. Wait a moment."
    ],
    [
     "A",
     "Aguyje reime haguére ko'ápe.",
     "Thank you for being here."
    ]
   ],
   "qs": [
    {
     "q": "What does the visitor ask for?",
     "a": [
      "Something to drink",
      "Water",
      "Just water"
     ]
    },
    {
     "q": "What does B ask the visitor to do first?",
     "a": [
      "Come in",
      "Enter"
     ]
    }
   ]
  },
  "text": {
   "title": "Kuatia Ana-pe",
   "kind": "Letter",
   "paras": [
    [
     "Maitei, Ana. Ko'ẽrõ aha Paraguáipe ha apytáta Paraguaýpe. Epyta che rógape, ikatúrõ.",
     "Hello, Ana. Tomorrow I go to Paraguay and I will stay in Asunción. Stay at my house, please."
    ],
    [
     "Che jagua oikotevẽ ñeñangareko ára ha ára. Eme'ẽmíkena chupe y ha tembi'u. Eñangarekomíke ýre.",
     "My dog needs care every day. Please give him water and food. Save water."
    ],
    [
     "Ani epoko umívare mesa ári. Ejumíkena javete arakõi. Aguyje, ha jajohecháta!",
     "Don't touch those things on the table. Please come on time on Monday. Thank you, and see you!"
    ]
   ],
   "qs": [
    {
     "q": "Where is the writer going?",
     "a": [
      "To Paraguay",
      "To Asunción",
      "Paraguay"
     ]
    },
    {
     "q": "What does the dog need?",
     "a": [
      "Care every day",
      "Water and food",
      "Daily care"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is coming to visit you. Write a short polite note in Guarani asking them to come in, to give you something, to come on time and not to touch something.",
   "sub": "A good note uses -mi and -kena on commands, ani for don't, and ends with thanks.",
   "use": [
    "javete",
    "ko'ãga"
   ],
   "model": [
    "Maitei, Tom. Eikemíkena ko'ãga. Eme'ẽmíkena chéve che ha'umirã. Ani epoko che rehe. Ejumíkena javete ko'ẽrõ. Aguyje!",
    "The model softens every command with -mi and -kena and uses ani for the prohibition."
   ]
  },
  "situations": [
   {
    "prompt": "A guest has arrived at your door. Politely invite the guest to come in right now.",
    "criteria": [
     "Uses the polite ending -mi plus -kena on the verb for enter",
     "Includes ko'ãga for now",
     "Does not use the bare command"
    ],
    "model": [
     "Eikemíkena ko'ãga.",
     "Please enter now."
    ],
    "evidence": [
     "Eikemíkena ko'ãga.",
     "Please enter now."
    ]
   },
   {
    "prompt": "You are asking a new colleague, very politely, to arrive on time for the meeting.",
    "criteria": [
     "Uses the polite ending -mi plus -kena on the verb for come",
     "Includes javete for on time",
     "Does not use the bare command"
    ],
    "model": [
     "Ejumíkena javete.",
     "Please come on time."
    ],
    "evidence": [
     "Ejumíkena javete.",
     "Please come on time."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Akóinte, py'ỹinte: habits and frequency",
  "goal": "Say how often you and others do things, from always to never.",
  "can": [
   "Describe habits with akóinte, py'ỹinte and meme",
   "Say never with araka'eve",
   "Use routine expressions such as ára ha ára and mokõi-kõi ára"
  ],
  "words": [
   [
    "akóinte",
    "always",
    "adv"
   ],
   [
    "py'ỹinte",
    "often",
    "adv"
   ],
   [
    "meme",
    "always, frequently",
    "adv"
   ],
   [
    "araka'eve",
    "never",
    "adv"
   ],
   [
    "haimete",
    "almost",
    "adv"
   ],
   [
    "ára ha ára",
    "every day, day after day",
    "phrase"
   ],
   [
    "mokõi-kõi ára",
    "every other day",
    "phrase"
   ],
   [
    "aguata",
    "I walk",
    "v"
   ],
   [
    "opukavy",
    "she smiles, he smiles",
    "v"
   ],
   [
    "repurahéi",
    "you sing",
    "v"
   ],
   [
    "oyta",
    "swims",
    "v"
   ],
   [
    "oñoipytyvõ",
    "they help each other",
    "v"
   ]
  ],
  "grammar": {
   "title": "How often: akóinte, py'ỹinte, meme",
   "summary": "Put akóinte before the verb for a habit: Akóinte aguata (I always walk).",
   "body": [
    "**Akóinte** 'always' comes before the verb, and the verb keeps its ordinary form: **Akóinte aguata** 'I always walk', **Akóinte opukavy** 'She always smiles', **Akóinte repurahéi** 'You always sing'.",
    "**Py'ỹinte** 'often' can follow the subject or open the sentence: **Ha'ekuéra py'ỹinte oñoipytyvõ** and **Py'ỹinte oñoipytyvõ hikuái** both mean 'They often help each other.'",
    "**Meme** follows the verb: **Ko'ág̃a rupi, oky meme** 'These days, it rains frequently.' With the intensifier -ite it becomes 'very often': **Mba'e umivagua oiko memeitéva** 'Such things happen very often.'",
    "For 'never' use **araka'eve**. The attested sentences show it with the negative frame nd(o)-…-i, **Tom araka'eve nohendúi** 'Tom never listens', and also without it, **Ha'e araka'eve ojapu** 'He never lies.'",
    "Routine expressions go at the end: **ára ha ára** 'every day' in **Tamanakuna oikotevẽ ñeñangareko ára ha ára** 'Orchids demand daily care', and **mokõi-kõi ára** 'every other day' in **Tom oyta mokõi-kõi ára**. **Haimete opa ára** means 'almost always'."
   ],
   "ex": [
    [
     "Akóinte aguata.",
     "I always walk."
    ],
    [
     "Ha'ekuéra py'ỹinte oñoipytyvõ.",
     "They often help each other."
    ],
    [
     "Ko'ág̃a rupi, oky meme.",
     "These days, it rains frequently."
    ],
    [
     "Tom araka'eve nohendúi.",
     "Tom never listens."
    ],
    [
     "Ha'e araka'eve ojapu.",
     "He never lies."
    ],
    [
     "Tom oyta mokõi-kõi ára.",
     "Tom swims every other day."
    ]
   ],
   "drills": [
    [
     "Say in Guarani: You always sing.",
     [
      "Akóinte repurahéi."
     ]
    ],
    [
     "Say in Guarani: She always smiles.",
     [
      "Akóinte opukavy."
     ]
    ],
    [
     "Say in Guarani, starting with py'ỹinte: They often help each other.",
     [
      "Py'ỹinte oñoipytyvõ hikuái."
     ]
    ],
    [
     "Say in Guarani: Tom swims every other day.",
     [
      "Tom oyta mokõi-kõi ára."
     ]
    ],
    [
     "Say in Guarani: You never listen.",
     [
      "Nde araka'eve nderehendúi."
     ]
    ],
    [
     "Say in Guarani: Almost always.",
     [
      "Haimete opa ára."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mboy jey?",
   "lines": [
    [
     "A",
     "Akóinte repurahéi!",
     "You always sing!"
    ],
    [
     "B",
     "Héẽ. Ha nde, akóinte reguata?",
     "Yes. And you, do you always walk?"
    ],
    [
     "A",
     "Akóinte aguata, ha py'ỹinte aguata mbo'ehaópe.",
     "I always walk, and I often walk to school."
    ],
    [
     "B",
     "Ha Tom?",
     "And Tom?"
    ],
    [
     "A",
     "Tom oyta mokõi-kõi ára.",
     "Tom swims every other day."
    ],
    [
     "B",
     "Ko'ág̃a rupi, oky meme.",
     "These days, it rains frequently."
    ],
    [
     "A",
     "Upéicha mante oho upéva.",
     "That's just the way it goes."
    ]
   ],
   "qs": [
    {
     "q": "How often does Tom swim?",
     "a": [
      "Every other day"
     ]
    },
    {
     "q": "What is the weather like these days?",
     "a": [
      "It rains frequently",
      "It rains a lot"
     ]
    }
   ]
  },
  "text": {
   "title": "Ana ára ha ára",
   "kind": "Story",
   "paras": [
    [
     "Ana oiko távape. Akóinte oguata mbo'ehaópe ha akóinte oguahẽ javete.",
     "Ana lives in the city. She always walks to school and always arrives on time."
    ],
    [
     "Ko'ág̃a rupi, oky meme. Upévare Ana oguereko ao amarã.",
     "These days it rains frequently. That is why Ana has rain gear."
    ],
    [
     "Ana ha isy py'ỹinte oñoipytyvõ. Ana araka'eve ojapu, ha akóinte opukavy.",
     "Ana and her mother often help each other. Ana never lies, and she always smiles."
    ]
   ],
   "qs": [
    {
     "q": "How does Ana get to school?",
     "a": [
      "She walks",
      "On foot"
     ]
    },
    {
     "q": "Why does Ana have rain gear?",
     "a": [
      "Because it rains frequently",
      "It rains a lot these days"
     ]
    },
    {
     "q": "Who does Ana often help?",
     "a": [
      "Her mother"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your weekly routine in Guarani: what you always do, what you often do, what you do every other day and something you never do.",
   "sub": "A good answer uses at least three frequency words (akóinte, py'ỹinte, meme, araka'eve) and one routine expression.",
   "use": [
    "akóinte",
    "py'ỹinte",
    "mokõi-kõi ára"
   ],
   "model": [
    "Akóinte aguata mbo'ehaópe ha akóinte aguahẽ javete. Ko'ág̃a rupi, oky meme. Ayta mokõi-kõi ára. Che sy ha che ru py'ỹinte oñoipytyvõ. Che araka'eve ajapu.",
    "The model places each frequency word where the attested sentences put it."
   ]
  }
 },
 {
  "level": "B1",
  "title": "He'i …-ha: reporting what people say",
  "goal": "Report what someone said, thought, knew or asked.",
  "can": [
   "Report a statement with he'i and -ha: Ha'e he'i oguataseha hógape",
   "Report a past event with -hague",
   "Report a question or an order with the question word or hag̃ua"
  ],
  "words": [
   [
    "he'i",
    "says, said",
    "v"
   ],
   [
    "he'íkuri",
    "said",
    "v"
   ],
   [
    "oporandu",
    "asks",
    "v"
   ],
   [
    "oimo'ã",
    "thinks",
    "v"
   ],
   [
    "aimo'ã",
    "I think",
    "v"
   ],
   [
    "aikuaa",
    "I know",
    "v"
   ],
   [
    "cheporandu",
    "I wonder, I ask myself",
    "v"
   ],
   [
    "aguapy",
    "I sit down",
    "v"
   ],
   [
    "añetehápe",
    "truly, in truth",
    "adv"
   ],
   [
    "ijapu",
    "is lying, is false",
    "v"
   ],
   [
    "naiñañetéi",
    "it is not true",
    "phrase"
   ],
   [
    "upéva",
    "that",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Reported speech with -ha and -hague",
   "summary": "Add -ha to the reported verb: Ha'e he'i oguataseha hógape (He says he wants to walk home).",
   "body": [
    "To report a statement, use **he'i** 'says' (past **he'íkuri**) and add **-ha** to the verb of the reported clause: **Ha'e he'i oguataseha hógape** 'He says he wants to walk home' (oguatase 'wants to walk' + -ha).",
    "The same -ha clause follows verbs of knowing and thinking: **Aikuaa rehaiha peteĩ aranduka** 'I know you're writing a book'; **Oimo'ã oikuaapaha** 'He thinks he knows everything.'",
    "A negative reported clause keeps the nd(o)-…-i frame and adds -ha after it: **Ha'e he'i ndaikatuveiha okaru** 'She says that she can't eat any more'; **Tom he'i chéve ndoikuaaiha mba'éichapa ojejapo upéva** 'Tom told me he didn't know how to do that.'",
    "When the reported event lies in the past, the examples use **-hague**: **Tom he'íkuri ha'e oimo'ã Mary ika'uhague** 'Tom said he thought Mary was drunk'; **Che aikuaa rejepy'apy hague Tom rehe** 'I know you've been worried about Tom.'",
    "A reported question keeps its question word: **Tom oporandu Mary-pe mávapa imbo'ehára Hyãsiañe'ẽre** 'Tom asked Mary who her French teacher was.' A reported order uses hag̃ua: **Tom he'i chéve aguapy hag̃ua** 'Tom told me to sit down.'"
   ],
   "ex": [
    [
     "Ha'e he'i oguataseha hógape",
     "He says he wants to walk home."
    ],
    [
     "Ha'e he'i ndaikatuveiha okaru.",
     "She says that she can't eat any more."
    ],
    [
     "Aikuaa rehaiha peteĩ aranduka.",
     "I know you're writing a book."
    ],
    [
     "Tom he'íkuri ha'e oimo'ã Mary ika'uhague.",
     "Tom said he thought Mary was drunk."
    ],
    [
     "Tom oporandu Mary-pe mávapa imbo'ehára Hyãsiañe'ẽre.",
     "Tom asked Mary who her French teacher was."
    ],
    [
     "Tom he'i chéve aguapy hag̃ua.",
     "Tom told me to sit down."
    ]
   ],
   "drills": [
    [
     "Say in Guarani: I know you're writing a book.",
     [
      "Aikuaa rehaiha peteĩ aranduka."
     ]
    ],
    [
     "Say in Guarani: He thinks he knows everything.",
     [
      "Oimo'ã oikuaapaha."
     ]
    ],
    [
     "Say in Guarani: I know my father will help me.",
     [
      "Aikuaa che ru chepytyvõtaha."
     ]
    ],
    [
     "Say in Guarani: Tom told me to sit down.",
     [
      "Tom he'i chéve aguapy hag̃ua.",
      "Tom he'i chéve aguapy arã."
     ]
    ],
    [
     "Say in Guarani: It's true that he said that.",
     [
      "Añetehápe he'íkuri upéva."
     ]
    ],
    [
     "Say in Guarani: I know you've been worried about Tom.",
     [
      "Che aikuaa rejepy'apy hague Tom rehe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mba'épa he'i Tom?",
   "lines": [
    [
     "A",
     "Tom he'íkuri ha'e oimo'ã Mary ika'uhague.",
     "Tom said he thought Mary was drunk."
    ],
    [
     "B",
     "Añetehápe he'íkuri upéva?",
     "Did he really say that?"
    ],
    [
     "A",
     "Héẽ. Taha'e ha'éva he'íkuri, naiñañetéi.",
     "Yes. Whatever he said, it's not true."
    ],
    [
     "B",
     "Che aimo'ã Tom ha Mary ijapu hína.",
     "I think Tom and Mary are both lying."
    ],
    [
     "A",
     "Che cheporandu mamópa Tom oĩ ko'ãgaite.",
     "I wonder where Tom is right now."
    ],
    [
     "B",
     "Ha'e he'i oguataseha hógape",
     "He says he wants to walk home."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say about Mary?",
     "a": [
      "That he thought she was drunk",
      "He thought Mary was drunk"
     ]
    },
    {
     "q": "Where does Tom say he wants to walk?",
     "a": [
      "Home",
      "To his home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-vo, rire, peve: telling events in order",
  "goal": "Tell a short story in order with when, while, after, until and before.",
  "can": [
   "Join two events with -vo: Ha'ekuéra oñepyrũ oñani ohechávo tahachikuéra",
   "Order events with rire, aja and peve",
   "Say before with -mboyve and future when with vove"
  ],
  "words": [
   [
    "rire",
    "after",
    "prep"
   ],
   [
    "peve",
    "until",
    "prep"
   ],
   [
    "aja",
    "while, during",
    "prep"
   ],
   [
    "vove",
    "when (future)",
    "conj"
   ],
   [
    "upéi",
    "then, afterwards",
    "adv"
   ],
   [
    "oñani",
    "runs",
    "v"
   ],
   [
    "ohechávo",
    "when seeing",
    "v"
   ],
   [
    "oha'arõ",
    "waits",
    "v"
   ],
   [
    "oguahẽ",
    "arrives",
    "v"
   ],
   [
    "tahachikuéra",
    "the police",
    "n"
   ],
   [
    "añemongeta",
    "I talked",
    "v"
   ],
   [
    "mbo'eha",
    "class, lesson",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses: when, while, after, until",
   "summary": "Add -vo to a verb for 'when' or 'while': Ehendúke añe'ẽvo (Listen while I talk).",
   "body": [
    "**-vo** on a verb makes a 'when/while' clause that shares the time of the main verb: **Ehendúke añe'ẽvo** 'Listen while I talk'; **Ha'ekuéra oñepyrũ oñani ohechávo tahachikuéra** 'They began to run when they saw the police.'",
    "Guarani uses postpositions (WALS), so 'after' comes after its noun: **Añemongeta Tom rehe mbo'eha rire** 'I talked to Tom after class' (mbo'eha rire 'after class').",
    "**aja** 'while' closes a whole clause: **Aime akue Boston-pe ojehu aja upéva** 'I was in Boston when it happened.'",
    "**peve** 'until' also comes last: **Tom oha'arõ Mary oguahẽ peve** 'Tom waited until Mary came'; **Imenda oikove ha'e omano peve** 'The marriage lasted until his death.'",
    "**-mboyve** 'before' attaches to the verb: **Apáyta ko'êmbamboyve** 'I will get up before the day is breaking.' For a future 'when', the example uses **vove**: **Aha vove Paraguáipe apytáta Paraguaýpe** 'When I go to Paraguay I will stay in Asunción.'"
   ],
   "ex": [
    [
     "Ehendúke añe'ẽvo.",
     "Listen while I talk."
    ],
    [
     "Ha'ekuéra oñepyrũ oñani ohechávo tahachikuéra.",
     "They began to run when they saw the police."
    ],
    [
     "Añemongeta Tom rehe mbo'eha rire.",
     "I talked to Tom after class."
    ],
    [
     "Aime akue Boston-pe ojehu aja upéva.",
     "I was in Boston when it happened."
    ],
    [
     "Tom oha'arõ Mary oguahẽ peve.",
     "Tom waited until Mary came."
    ],
    [
     "Aha vove Paraguáipe apytáta Paraguaýpe.",
     "When I go to Paraguay I will stay in Asunción."
    ]
   ],
   "drills": [
    [
     "Say to several people in Guarani: Listen while I talk.",
     [
      "Pehendúke añe'ẽvo."
     ]
    ],
    [
     "Say in Guarani: I talked to Tom after class.",
     [
      "Añemongeta Tom rehe mbo'eha rire."
     ]
    ],
    [
     "Say in Guarani: Tom waited until Mary came.",
     [
      "Tom oha'arõ Mary oguahẽ peve.",
      "Tom oha'arõkuri Mary oguahẽkuri peve."
     ]
    ],
    [
     "Say in Guarani: I will get up before the day is breaking.",
     [
      "Apáyta ko'êmbamboyve."
     ]
    ],
    [
     "Say in Guarani: The marriage lasted until his death.",
     [
      "Imenda oikove ha'e omano peve."
     ]
    ],
    [
     "Say in Guarani: I was in Boston when it happened.",
     [
      "Aime akue Boston-pe ojehu aja upéva."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mba'épa ojehu kuehe?",
   "lines": [
    [
     "A",
     "Mba'épa ojehu kuehe?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Mokõi kuimba'e omondákuri che mba'enguéra.",
     "Two men stole my things."
    ],
    [
     "A",
     "Ha upéi?",
     "And then?"
    ],
    [
     "B",
     "Ha'ekuéra oñepyrũ oñani ohechávo tahachikuéra.",
     "They began to run when they saw the police."
    ],
    [
     "A",
     "Ha nde, mba'épa rejapo?",
     "And you, what did you do?"
    ],
    [
     "B",
     "Añemongeta tahachikuéra rehe, ha upéi aha che rógape.",
     "I talked to the police, and then I went home."
    ],
    [
     "A",
     "Ndaivaietéi nga'u.",
     "I hope it isn't that bad."
    ]
   ],
   "qs": [
    {
     "q": "What did the men do when they saw the police?",
     "a": [
      "They ran",
      "They began to run"
     ]
    },
    {
     "q": "What did B do after talking to the police?",
     "a": [
      "Went home",
      "B went home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ikatu and -kuaa: can and may",
  "goal": "Say what people can and cannot do, and ask and give permission.",
  "can": [
   "Express skill with -kuaa: Jaguakuéra oytakuaa",
   "Ask permission with Ikatúpa …?",
   "Say cannot in two ways: Ndaikatúi apoko tatáre, Ndapokokuaái tatáre"
  ],
  "words": [
   [
    "oytakuaa",
    "can swim",
    "v"
   ],
   [
    "ahaikuaa",
    "I can write",
    "v"
   ],
   [
    "reñe'ẽkuaa",
    "you can speak",
    "v"
   ],
   [
    "avañe'ẽme",
    "in Guarani",
    "phrase"
   ],
   [
    "ndaikatúi",
    "cannot, it is not possible",
    "v"
   ],
   [
    "ndapokokuaái",
    "I cannot touch",
    "v"
   ],
   [
    "avave",
    "nobody",
    "pron"
   ],
   [
    "aipuru",
    "I use",
    "v"
   ],
   [
    "apoko",
    "I touch",
    "v"
   ],
   [
    "reñeno",
    "you lie down",
    "v"
   ],
   [
    "apyka puku",
    "sofa",
    "n"
   ],
   [
    "yperana",
    "penguin",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ability and permission",
   "summary": "Add -kuaa to a verb for a skill: Jaguakuéra oytakuaa (Dogs can swim).",
   "body": [
    "**-kuaa** after a verb root expresses knowing how to do something: **Jaguakuéra oytakuaa** 'Dogs can swim'; **Che ahaikuaa popa irundy Chína ñe'ẽ taikuéra** 'I know how to write fifty-four Chinese characters'; **Reñe'ẽkuaa avañe'ẽme?** 'Do you speak Guarani?'.",
    "**ikatu** 'it is possible' followed by a fully inflected verb expresses possibility or permission: **Opavave ikatu ohecha** 'Anyone can see'; with the question ending -pa, **Ikatúpa aipuru nde haiha?** 'May I use your pencil?'.",
    "For 'cannot' two patterns are attested with the same meaning: **Ndaikatúi apoko tatáre** and **Ndapokokuaái tatáre**, both 'I cannot touch fire.' The second wraps the -kuaa verb in the negative frame nd(a)-…-i; so does **Yperana ha'e guyra ndovevekuaáiva** 'A penguin is a bird that cannot fly.'",
    "To give permission, use ikatu with a second-person verb: **Nde ikatu reñeno apyka puku ári nekane'õrõ** 'You can crash on the sofa if you're tired.' Past inability adds kuri: **Avave ndaikatúi kuri ñanepytyvõ** 'No one was able to help us.'"
   ],
   "ex": [
    [
     "Jaguakuéra oytakuaa.",
     "Dogs can swim."
    ],
    [
     "Opavave ikatu ohecha.",
     "Anyone can see."
    ],
    [
     "Ikatúpa aipuru nde haiha?",
     "May I use your pencil?"
    ],
    [
     "Ndaikatúi apoko tatáre.",
     "I cannot touch fire."
    ],
    [
     "Ndapokokuaái tatáre.",
     "I cannot touch fire."
    ],
    [
     "Nde ikatu reñeno apyka puku ári nekane'õrõ.",
     "You can crash on the sofa if you're tired."
    ]
   ],
   "drills": [
    [
     "Say in Guarani: Dogs can swim.",
     [
      "Jaguakuéra oytakuaa."
     ]
    ],
    [
     "Ask in Guarani: May I use your pencil?",
     [
      "Ikatúpa aipuru nde haiha?"
     ]
    ],
    [
     "Ask in Guarani: Can I touch it?",
     [
      "Ikatu apoko?"
     ]
    ],
    [
     "Say in Guarani using -kuaa: I cannot touch fire.",
     [
      "Ndapokokuaái tatáre."
     ]
    ],
    [
     "Ask in Guarani using -kuaa: Do you speak Guarani?",
     [
      "Reñe'ẽkuaa avañe'ẽme?"
     ]
    ],
    [
     "Say in Guarani: No one was able to help us.",
     [
      "Avave ndaikatúi kuri ñanepytyvõ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reñe'ẽkuaa avañe'ẽme?",
   "lines": [
    [
     "A",
     "Reñe'ẽkuaa avañe'ẽme?",
     "Do you speak Guarani?"
    ],
    [
     "B",
     "Héẽ, ha ahaikuaa avei.",
     "Yes, and I can write it too."
    ],
    [
     "A",
     "Ikatúpa aipuru nde haiha?",
     "May I use your pencil?"
    ],
    [
     "B",
     "Héẽ. Ha nde, reñe'ẽkuaa Ingyaterrañe'ẽme?",
     "Yes. And you, can you speak English?"
    ],
    [
     "A",
     "Nahániri. Avave ndaikatúi kuri chepytyvõ.",
     "No. No one was able to help me."
    ],
    [
     "B",
     "Ndaipóri problema. Reñe'ê porãitereíma.",
     "That's all right. You speak very well."
    ],
    [
     "A",
     "Aguyje! Chekane'õ.",
     "Thank you! I'm tired."
    ],
    [
     "B",
     "Nde ikatu reñeno apyka puku ári nekane'õrõ.",
     "You can crash on the sofa if you're tired."
    ]
   ],
   "qs": [
    {
     "q": "What can B do besides speak Guarani?",
     "a": [
      "Write it",
      "Write"
     ]
    },
    {
     "q": "What does B offer when A is tired?",
     "a": [
      "The sofa",
      "To lie down on the sofa"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ne, -mo'ã: would and as if",
  "goal": "Talk about hypothetical and unreal situations: what would or would not happen, and as if.",
  "can": [
   "Mark a conjecture with -ne: Kóva ha'éne raka'e ogaguasu",
   "Say would not with nd(o)-…-mo'ã-i: Avave nohendumo'ãi",
   "Say as if with -ramóicha"
  ],
  "words": [
   [
    "ha'éne",
    "would be",
    "v"
   ],
   [
    "raka'e",
    "in the past (narrative particle)",
    "particle"
   ],
   [
    "ajapóne",
    "I would do, should I do",
    "v"
   ],
   [
    "nohendumo'ãi",
    "would not listen",
    "v"
   ],
   [
    "ndojapomo'ãvéi",
    "will not do any more",
    "v"
   ],
   [
    "ndaha'umo'ãvéima",
    "I would not drink any more",
    "v"
   ],
   [
    "cheñe'ẽme'ẽ",
    "I promise, I promised",
    "v"
   ],
   [
    "imitãramóicha",
    "as if he were a child",
    "adv"
   ],
   [
    "oñe'ẽ",
    "speaks, talks",
    "v"
   ],
   [
    "rejavy",
    "you make a mistake",
    "v"
   ],
   [
    "ojehúta",
    "will happen",
    "v"
   ]
  ],
  "grammar": {
   "title": "Hypothetical -ne, negative -mo'ã and as if",
   "summary": "-ne marks what would be the case: Kóva ha'éne raka'e ogaguasu Caillié ohechava'ekue (This would have been the building that Caillié saw).",
   "body": [
    "**-ne** on a verb marks a conjecture or a hypothetical 'would': **Kóva ha'éne raka'e ogaguasu Caillié ohechava'ekue** 'This would have been the building that Caillié saw.' Here **raka'e** places the conjecture in the past.",
    "In a question of doubt, -ne combines with katu: **Che cheporandu ajapóne katu upéva** 'I wonder if I should really do that.'",
    "**-mo'ã** inside the negative frame gives 'would not, will not': **Avave nohendumo'ãi** 'No one would listen'; **Tom ndojapomo'ãvéi upeva** 'Tom won't do it anymore' (-ve 'any more'). In a promise: **Che cheñe'ẽme'ẽ ndaha'umo'ãvéima** 'I promised myself I wouldn't drink anymore.'",
    "Ability in an unreal past uses **ikatu raka'e** 'could have': **Peteĩ Triceratops ikatu raka'e oipuru pico oguerekóva oipo'o hag̃ua hoguekue ho'umboyve hakãngue** 'A Triceratops could have used its strong beak to strip off the leaves before eating the trunk.'",
    "An unreal comparison 'as if' adds **-ramo** and **-icha** to the predicate: **Ha'e oñe'ẽ chupe imitãramóicha** 'She talks to him as if he were a child.'"
   ],
   "ex": [
    [
     "Kóva ha'éne raka'e ogaguasu Caillié ohechava'ekue.",
     "This would have been the building that Caillié saw."
    ],
    [
     "Che cheporandu ajapóne katu upéva.",
     "I wonder if I should really do that."
    ],
    [
     "Avave nohendumo'ãi.",
     "No one would listen."
    ],
    [
     "Che cheñe'ẽme'ẽ ndaha'umo'ãvéima.",
     "I promised myself I wouldn't drink anymore."
    ],
    [
     "Ha'e oñe'ẽ chupe imitãramóicha.",
     "She talks to him as if he were a child."
    ],
    [
     "Tom ndojapomo'ãvéi upeva.",
     "Tom won't do it anymore."
    ]
   ],
   "drills": [
    [
     "Say in Guarani: No one would listen.",
     [
      "Avave nohendumo'ãi."
     ]
    ],
    [
     "Say in Guarani: She talks to him as if he were a child.",
     [
      "Ha'e oñe'ẽ chupe imitãramóicha."
     ]
    ],
    [
     "Say in Guarani: I wonder if I should really do that.",
     [
      "Che cheporandu ajapóne katu upéva."
     ]
    ],
    [
     "Say in Guarani: Tom won't do it anymore.",
     [
      "Tom ndojapomo'ãvéi upeva."
     ]
    ],
    [
     "Say in Guarani: I promised myself I wouldn't drink anymore.",
     [
      "Che cheñe'ẽme'ẽ ndaha'umo'ãvéima."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ajapóne katu?",
   "lines": [
    [
     "A",
     "Che cheporandu ajapóne katu upéva.",
     "I wonder if I should really do that."
    ],
    [
     "B",
     "Mba'érepa?",
     "Why?"
    ],
    [
     "A",
     "Avave nohendumo'ãi.",
     "No one would listen."
    ],
    [
     "B",
     "Nde rejavy hína upe jepe",
     "You're making a mistake, however."
    ],
    [
     "A",
     "Che ru nohendumo'ãi.",
     "My father would not listen."
    ],
    [
     "B",
     "Eha'ã jey. Mba'eve ojehúta nde rehe.",
     "Try again. Nothing will happen to you."
    ],
    [
     "A",
     "Oĩma. Che aiméta porã.",
     "OK. I'll be all right."
    ]
   ],
   "qs": [
    {
     "q": "Why does A hesitate?",
     "a": [
      "A thinks no one would listen",
      "Because no one would listen",
      "The father would not listen"
     ]
    },
    {
     "q": "What does B advise?",
     "a": [
      "To try again",
      "Try again"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Niko, -ite, -nte: focus and emphasis",
  "goal": "Highlight the topic of a sentence and intensify or narrow what you say.",
  "can": [
   "Mark the topic with niko or ningo: Pe mba'e hepyvéva niko teko sãso",
   "Intensify with -ite: Hũ iporãite",
   "Narrow the focus with -nte: Tom ohendúnte"
  ],
  "words": [
   [
    "niko",
    "emphatic particle (it is … that)",
    "particle"
   ],
   [
    "ningo",
    "emphatic particle, variant of niko",
    "particle"
   ],
   [
    "hepyvéva",
    "the most precious",
    "adj"
   ],
   [
    "teko sãso",
    "freedom",
    "n"
   ],
   [
    "iporãvéva",
    "the most beautiful, the best",
    "adj"
   ],
   [
    "itavusu",
    "its capital",
    "n"
   ],
   [
    "ñemonda",
    "theft",
    "n"
   ],
   [
    "tarova",
    "crazy, pathetic",
    "adj"
   ],
   [
    "ohendúnte",
    "just listens",
    "v"
   ],
   [
    "iporãite",
    "very beautiful",
    "adj"
   ],
   [
    "iñe'ẽ tee",
    "its own language, official language",
    "phrase"
   ],
   [
    "upeichaite",
    "definitely, exactly so",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Focus and emphasis: niko, -ite, -nte",
   "summary": "Put niko after the phrase you highlight: Pe mba'e hepyvéva niko teko sãso (The most precious good is freedom).",
   "body": [
    "**niko** (also written **ningo**) follows the phrase the speaker highlights, and the rest of the sentence comments on it: **Pe mba'e hepyvéva niko teko sãso** 'The most precious good is freedom'; **Funafuti niko Tuválu itavusu** 'Funafuti is the capital of Tuvalu.'",
    "It is common in definitions, marking the term being defined: **Mba'erekopy ijárava niko ñemonda** 'Private property is theft.' The course data also give **Kóva niko tarova reko** and **Kóva hína tarova reko** with the same meaning, 'This is pathetic', so hína can fill the same slot.",
    "**-ite** intensifies an adjective or a verb: **Hũ iporãite** 'Black is beautiful', **Ijukyite!** 'So cute!', and **Ojohayhuite hikuái** beside plain **Ojohayhu hikuái** 'They love each other.'",
    "**-nte** 'only, just' narrows the focus to the verb: **Tom ohendúnte** 'Tom just listened'; **Jaguakuéra ohechánte hũ ha morotĩ** 'Dogs see in black and white.' It often appears with **voi**: **Kuñataĩ ovy'asénte voi** 'The girls just want to have fun.'"
   ],
   "ex": [
    [
     "Pe mba'e hepyvéva niko teko sãso.",
     "The most precious good is freedom."
    ],
    [
     "Funafuti niko Tuválu itavusu.",
     "Funafuti is the capital of Tuvalu."
    ],
    [
     "Mba'erekopy ijárava niko ñemonda.",
     "Private property is theft."
    ],
    [
     "Kóva niko tarova reko.",
     "This is pathetic."
    ],
    [
     "Tom ohendúnte.",
     "Tom just listened."
    ],
    [
     "Kuñataĩ ovy'asénte voi.",
     "The girls just want to have fun."
    ]
   ],
   "drills": [
    [
     "Say in Guarani with niko: Paraguay has two official languages: Spanish and Guarani.",
     [
      "Paraguái niko iñe'ẽ tee mokõi: Karaiñe'ẽ ha Guarani.",
      "Paraguái niko iñe'ẽ tee mokõi: Karaiñe'ẽ ha Avañe'ẽ."
     ]
    ],
    [
     "Say in Guarani with niko: Orchids are my favorite flower.",
     [
      "Tamanakuna niko pe yvoty iporãvéva chéve."
     ]
    ],
    [
     "Say in Guarani: Tom just listened.",
     [
      "Tom ohendúnte."
     ]
    ],
    [
     "Say in Guarani: Dogs see in black and white.",
     [
      "Jaguakuéra ohechánte hũ ha morotĩ."
     ]
    ],
    [
     "Say in Guarani with -ite: So cute!",
     [
      "Ijukyite!"
     ]
    ],
    [
     "Say in Guarani with niko: Paris is the most beautiful city in the world.",
     [
      "Parĩ niko upe táva iporãvéva opa yvórape."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ñane ñe'ẽ",
   "lines": [
    [
     "A",
     "Paraguái niko iñe'ẽ tee mokõi: Karaiñe'ẽ ha Guarani.",
     "Paraguay has two official languages: Spanish and Guarani."
    ],
    [
     "B",
     "Reñe'ẽ piko avañe'ẽ?",
     "Do you speak Guarani?"
    ],
    [
     "A",
     "Héẽ. Avañe'ẽ niko che ñe'ẽ.",
     "Yes. Guarani is my language."
    ],
    [
     "B",
     "Pe mba'e hepyvéva niko teko sãso, ha ñe'ẽ avei.",
     "The most precious thing is freedom, and language too."
    ],
    [
     "A",
     "Upeichaite!",
     "Definitely!"
    ],
    [
     "B",
     "Ñavõ tetã hembiasakue tee hína.",
     "Every country has its own history."
    ],
    [
     "A",
     "Ha ñavõ tetã iñe'ẽ tee avei.",
     "And every country its own language too."
    ]
   ],
   "qs": [
    {
     "q": "How many official languages does Paraguay have?",
     "a": [
      "Two",
      "2"
     ]
    },
    {
     "q": "Which language does A call 'my language'?",
     "a": [
      "Guarani"
     ]
    }
   ]
  },
  "text": {
   "title": "Ñe'ẽ ha teko sãso",
   "kind": "Opinion",
   "paras": [
    [
     "Paraguái niko iñe'ẽ tee mokõi: Karaiñe'ẽ ha Guarani. Opa tetãnguéra hembiasakue tee hína.",
     "Paraguay has two official languages: Spanish and Guarani. Every country has its own history."
    ],
    [
     "Oĩ tapichakuéra oimo'ã Hyãsiañe'ẽ ha'e peteĩ ñe'ẽ hasy. Che aimo'ã avañe'ẽ niko ñe'ẽ iporãitéva.",
     "Some people think that French is a difficult language. I think Guarani is a very beautiful language."
    ],
    [
     "Pe mba'e hepyvéva niko teko sãso, ha ñe'ẽ tee avei. Upévare jaiporu va'erã avañe'ẽ ógape ha távape.",
     "The most precious good is freedom, and one's own language too. That is why we must use Guarani at home and in the city."
    ]
   ],
   "qs": [
    {
     "q": "What are Paraguay's two official languages?",
     "a": [
      "Spanish and Guarani"
     ]
    },
    {
     "q": "Where does the writer say Guarani must be used?",
     "a": [
      "At home and in the city",
      "At home and in town"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion in Guarani about what you value most and about the languages of a country you know. Highlight your main point with niko and intensify one word with -ite.",
   "sub": "A good answer uses niko at least twice, one -ite form and a conclusion with upévare.",
   "use": [
    "niko",
    "hepyvéva"
   ],
   "model": [
    "Pe mba'e hepyvéva niko teko sãso. Paraguái niko iñe'ẽ tee mokõi: Karaiñe'ẽ ha Guarani. Che aimo'ã avañe'ẽ niko ñe'ẽ iporãitéva. Opa tetãnguéra hembiasakue tee hína. Upévare jaiporu va'erã avañe'ẽ.",
    "The model puts niko after each highlighted topic and ends with a reasoned conclusion."
   ]
  }
 }
]);
