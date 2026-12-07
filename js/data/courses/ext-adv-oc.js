import { advBlock } from './_adv.js';

// Occitan B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_OC = advBlock('oc', 24, [
 {
  "level": "A1",
  "title": "Wanting, liking and needing: Vòli, M’agrada, Me cal",
  "goal": "Say what you want, what you like and what you need.",
  "can": [
   "Say Vòli … for what I want",
   "Say M’agrada … or M’agradan … for what I like",
   "Say Me cal … for what I need"
  ],
  "words": [
   [
    "vòli",
    "I want",
    "v"
   ],
   [
    "m’agrada",
    "I like it; it pleases me",
    "phrase"
   ],
   [
    "m'agradan",
    "I like them; they please me",
    "phrase"
   ],
   [
    "me cal",
    "I need",
    "phrase"
   ],
   [
    "nos agradan",
    "we like them",
    "phrase"
   ],
   [
    "chuc",
    "juice",
    "n"
   ],
   [
    "capèl",
    "hat",
    "n"
   ],
   [
    "farina",
    "flour",
    "n"
   ],
   [
    "musica",
    "music",
    "n"
   ],
   [
    "aimi",
    "I like; I love",
    "v"
   ],
   [
    "fred",
    "cold",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Wanting, liking and needing",
   "summary": "Vòli un chuc. means “I want juice.”",
   "body": [
    "To say what you want, use **vòli** followed by the thing: **Vòli un chuc.** (“I want juice.”). **Vòli aqueste gat.** (“I want that cat.”) works the same way.",
    "To say what you like, the thing liked is the subject and the verb agrees with it. A singular thing takes **m’agrada**: **M’agrada la musica.** A plural thing takes **m’agradan**, and with “we” it is **nos agradan**: **Nos agradan las arts.** Add **pas** after the verb to negate: **M’agrada pas lo cafè fred.**",
    "To say what you need, use **me cal** and the thing: **Me cal un capèl.** (“I need a hat.”). In the examples a mass noun comes with **de**: **Me cal de farina.** (“I need flour.”) and **Me cal de chuc.** (“I need juice.”).",
    "**Aimi** (“I like, I love”) takes a direct object: **Aimi la lenga occitana.** (“I like the Occitan language.”)."
   ],
   "ex": [
    [
     "Vòli un chuc.",
     "I want juice."
    ],
    [
     "M’agrada la musica.",
     "I love music."
    ],
    [
     "Nos agradan las arts.",
     "We love arts."
    ],
    [
     "Me cal un capèl.",
     "I need a hat."
    ],
    [
     "Me cal de farina.",
     "I need flour."
    ],
    [
     "M’agrada pas lo cafè fred.",
     "I don’t like cold coffee."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: I want juice.",
     [
      "Vòli un chuc."
     ]
    ],
    [
     "Say in Occitan: I love music.",
     [
      "M’agrada la musica."
     ]
    ],
    [
     "Say in Occitan: We love arts.",
     [
      "Nos agradan las arts."
     ]
    ],
    [
     "Say in Occitan: I need a hat.",
     [
      "Me cal un capèl."
     ]
    ],
    [
     "Say in Occitan: I need flour.",
     [
      "Me cal de farina."
     ]
    ],
    [
     "Say in Occitan: I don’t like cold coffee.",
     [
      "M’agrada pas lo cafè fred."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Çò que m’agrada",
   "lines": [
    [
     "A",
     "M’agrada la musica. E tu ?",
     "I love music. And you?"
    ],
    [
     "B",
     "M'agradan las arts.",
     "I love arts."
    ],
    [
     "A",
     "Aimi la lenga occitana.",
     "I like the Occitan language."
    ],
    [
     "B",
     "Vòli un chuc, se vos plai.",
     "I want juice, please."
    ],
    [
     "A",
     "M’agrada pas lo cafè fred.",
     "I don’t like cold coffee."
    ],
    [
     "B",
     "En vòli mai.",
     "I want more."
    ]
   ],
   "qs": [
    {
     "q": "What does A love?",
     "a": [
      "music"
     ]
    },
    {
     "q": "What does B want to drink?",
     "a": [
      "juice"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about yourself: one thing you want, two things you like, one thing you do not like and one thing you need.",
   "sub": "A good answer uses vòli, m’agrada or m’agradan, a negative with pas, and me cal.",
   "use": [
    "vòli",
    "m’agrada",
    "me cal"
   ],
   "model": [
    "Vòli un chuc. M’agrada la musica. Aimi la lenga occitana e m’agradan las arts. M’agrada pas lo cafè fred. Me cal un capèl. Vòli tanben de pan.",
    "Uses want, like, dislike and need in short, correct sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal tu and polite vos: register",
  "goal": "Choose between informal tu and polite vos when asking, requesting and thanking.",
  "can": [
   "Ask a friend Siás en vacanças ? and a stranger Volètz prendre un veire ?",
   "Say please with se te plai (informal) or se vos plai (polite)",
   "Beg with Te prègui (informal) or Vos prègui (polite)"
  ],
  "words": [
   [
    "se vos plai",
    "please (polite)",
    "phrase"
   ],
   [
    "se te plai",
    "please (informal)",
    "phrase"
   ],
   [
    "vos prègui",
    "I beg you (polite)",
    "phrase"
   ],
   [
    "te prègui",
    "I beg you (informal)",
    "phrase"
   ],
   [
    "volètz",
    "you want (polite)",
    "v"
   ],
   [
    "vòls",
    "you want (informal)",
    "v"
   ],
   [
    "sètz",
    "you are (polite)",
    "v"
   ],
   [
    "siás",
    "you are (informal)",
    "v"
   ],
   [
    "avètz",
    "you have (polite)",
    "v"
   ],
   [
    "tu",
    "you (informal)",
    "pron"
   ],
   [
    "vacanças",
    "vacation; holidays",
    "n"
   ],
   [
    "veire",
    "glass; to see",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal tu and polite vos",
   "summary": "Siás en vacanças ? is informal (tu) and Volètz prendre un veire ? is polite (vos).",
   "body": [
    "Occitan has two ways of saying “you”. With a friend or family member you use **tu**, and the verb ends in -s: **Siás en vacanças ?** (“Are you here on vacation?”) and **Vòls metre de ventre ?** With a stranger, an older person or several people you use **vos**, and the verb ends in -tz: **Volètz prendre un veire ?** (“Do you want to go get a drink?”) and **Avètz un fraire mai grand ?** This register note is model-assisted and awaits native-speaker review.",
    "“Please” changes with the pronoun. To a stranger or a waiter: **Cafè, se vos plai.** (“Coffee, please.”). To a friend: **Atuda lo lum, se te plai.** (“Turn off the light, please.”).",
    "“I beg you” follows the same split: informal **Te prègui.** and polite **Vos prègui, desiratz-me bona escaduda.** (“Please wish me luck.”). The polite sentence also uses the -atz command form.",
    "In a café or shop the customer uses vos with the person serving: **Dos cafès, se vos plai.** (“Two coffees, please.”). Use tu only when you are invited to or are with people you know well."
   ],
   "ex": [
    [
     "Siás en vacanças ?",
     "Are you here on vacation?"
    ],
    [
     "Volètz prendre un veire ?",
     "Do you want to go get a drink?"
    ],
    [
     "Cafè, se vos plai.",
     "Coffee, please."
    ],
    [
     "Atuda lo lum, se te plai.",
     "Turn off the light, please."
    ],
    [
     "Te prègui.",
     "I’m begging you."
    ],
    [
     "Vos prègui, desiratz-me bona escaduda.",
     "Please wish me luck."
    ]
   ],
   "drills": [
    [
     "Say in Occitan to a friend: Are you here on vacation?",
     [
      "Siás en vacanças ?"
     ]
    ],
    [
     "Say in Occitan politely: Do you want to go get a drink?",
     [
      "Volètz prendre un veire ?"
     ]
    ],
    [
     "Say in Occitan politely: Coffee, please.",
     [
      "Cafè, se vos plai."
     ]
    ],
    [
     "Say in Occitan to a friend: Turn off the light, please.",
     [
      "Atuda lo lum, se te plai."
     ]
    ],
    [
     "Say in Occitan politely: Please wish me luck.",
     [
      "Vos prègui, desiratz-me bona escaduda."
     ]
    ],
    [
     "Say in Occitan to a friend: I’m begging you.",
     [
      "Te prègui."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Al cafè",
   "lines": [
    [
     "A",
     "Volètz prendre un veire ?",
     "Do you want to go get a drink?"
    ],
    [
     "B",
     "Òc, un cafè, se vos plai.",
     "Yes, a coffee, please."
    ],
    [
     "A",
     "Sètz en vacanças ?",
     "Are you here on vacation?"
    ],
    [
     "B",
     "Òc. E tu ?",
     "Yes. And you? (switching to informal tu)"
    ],
    [
     "A",
     "Soi en vacanças tanben.",
     "I’m on vacation too."
    ],
    [
     "B",
     "Mercés.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does B order?",
     "a": [
      "a coffee"
     ]
    },
    {
     "q": "How does B change the way of saying “you”?",
     "a": [
      "switches to tu",
      "uses informal tu"
     ]
    }
   ]
  },
  "text": {
   "title": "Al cafè",
   "kind": "Story",
   "paras": [
    [
     "Soi en vacanças a Tolosa. Vòli un cafè.",
     "I’m on vacation in Toulouse. I want a coffee."
    ],
    [
     "Cafè, se vos plai. Quant còsta ?",
     "Coffee, please. How much is it?"
    ],
    [
     "Tres èuros. Mercé ! Un amic ditz : Siás en vacanças ?",
     "Three euros. Thank you! A friend says: Are you here on vacation?"
    ]
   ],
   "qs": [
    {
     "q": "Where is the speaker on vacation?",
     "a": [
      "Toulouse"
     ]
    },
    {
     "q": "How does the speaker ask for a coffee?",
     "a": [
      "politely, with se vos plai",
      "Cafè, se vos plai"
     ]
    },
    {
     "q": "Does the friend use tu or vos?",
     "a": [
      "tu"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are in a café with a friend. Write six to eight sentences: order politely from the waiter, ask your friend informally whether he is on vacation, ask him informally to turn off the light, and beg him once.",
   "sub": "A good answer uses se vos plai with the waiter, siás and se te plai with the friend, and keeps tu and vos separate.",
   "use": [
    "se vos plai",
    "se te plai",
    "siás"
   ],
   "model": [
    "Bonjorn ! Dos cafès, se vos plai. E un pauc de pastís, se vos plai. Paul, siás en vacanças ? Ieu, trabalhi cada jorn e soi plan fatigat. Atuda lo lum, se te plai. Te prègui !",
    "Uses vos with the waiter and tu with the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You are ordering at a cafe counter and want a coffee from the person serving you, a stranger.",
    "criteria": [
     "Names the coffee",
     "Uses the polite softener for strangers"
    ],
    "model": [
     "Cafè, se vos plai.",
     "Coffee, please."
    ],
    "evidence": [
     "Cafè, se vos plai.",
     "Coffee, please."
    ]
   },
   {
    "prompt": "You are with a close friend who is next to the light switch and you want them to turn the light off, politely.",
    "criteria": [
     "Gives the request about the light",
     "Uses the softener for a friend, not the one for strangers"
    ],
    "model": [
     "Atuda lo lum, se te plai.",
     "Turn off the light, please."
    ],
    "evidence": [
     "Atuda lo lum, se te plai.",
     "Turn off the light, please."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Reporting what people say and think: diguèt que, pensi que",
  "goal": "Report what someone said, asked or thinks.",
  "can": [
   "Report speech with diguèt que and ditz que",
   "Give an opinion with pensi que",
   "Report a request with demandèt d’ajuda"
  ],
  "words": [
   [
    "diguèt",
    "he said",
    "v"
   ],
   [
    "ditz",
    "he says",
    "v"
   ],
   [
    "pensi",
    "I think",
    "v"
   ],
   [
    "pensa",
    "he thinks",
    "v"
   ],
   [
    "sabon",
    "they know",
    "v"
   ],
   [
    "demandèt",
    "he asked",
    "v"
   ],
   [
    "creire",
    "to believe",
    "v"
   ],
   [
    "creses",
    "you believe",
    "v"
   ],
   [
    "fòl",
    "crazy",
    "adj"
   ],
   [
    "trist",
    "sad",
    "adj"
   ],
   [
    "just",
    "fair; right",
    "adj"
   ],
   [
    "ajuda",
    "help",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting what people say and think",
   "summary": "Diguèt qu’èra trist. means “He said he was sad.”",
   "body": [
    "To report speech, put **que** after the verb of saying: **Diguèt qu’èra trist.** (“He said he was sad.”). Note that **èra** (“was”) is past because the saying was in the past. The same pattern works with a name: **Tom diguèt qu’èra trist.**",
    "A present report uses **ditz que**: **Mary ditz que li agrada.** (“Mary says she likes it.”). The reported clause follows **que** and keeps its own verb.",
    "An opinion is reported with **pensi que**: **Pensi que siás fòl.** (“I think you’re crazy.”) and, in the past, **Pensi qu’èra just.** (“I think it was fair.”). A third person is **pensa que**: **Tom pensa que Maria o farà.**",
    "A request is reported with the verb and the thing asked for: **Nos demandèt d’ajuda.** (“He asked us for help.”)."
   ],
   "ex": [
    [
     "Diguèt qu’èra trist.",
     "He said he was sad."
    ],
    [
     "Tom diguèt qu’èra trist.",
     "Tom said he was sad."
    ],
    [
     "Pensi que siás fòl.",
     "I think you’re crazy."
    ],
    [
     "Pensi qu’èra just.",
     "I think it was fair."
    ],
    [
     "Mary ditz que li agrada.",
     "Mary says she likes it."
    ],
    [
     "Nos demandèt d’ajuda.",
     "He asked us for help."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: He said he was sad.",
     [
      "Diguèt qu’èra trist."
     ]
    ],
    [
     "Say in Occitan: I think you’re crazy.",
     [
      "Pensi que siás fòl."
     ]
    ],
    [
     "Say in Occitan: I think it was fair.",
     [
      "Pensi qu’èra just."
     ]
    ],
    [
     "Say in Occitan: Mary says she likes it.",
     [
      "Mary ditz que li agrada."
     ]
    ],
    [
     "Say in Occitan: He asked us for help.",
     [
      "Nos demandèt d’ajuda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "De qué diguèt ?",
   "lines": [
    [
     "A",
     "De qué diguèt Tom ?",
     "What did Tom say?"
    ],
    [
     "B",
     "Tom diguèt qu’èra trist.",
     "Tom said he was sad."
    ],
    [
     "A",
     "E Mary ?",
     "And Mary?"
    ],
    [
     "B",
     "Mary ditz que li agrada.",
     "Mary says she likes it."
    ],
    [
     "A",
     "Pensi qu’èra just.",
     "I think it was fair."
    ],
    [
     "B",
     "Nos demandèt d’ajuda.",
     "He asked us for help."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say?",
     "a": [
      "that he was sad"
     ]
    },
    {
     "q": "What does Mary say?",
     "a": [
      "that she likes it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Report in five or six sentences what three people said, asked or think. Use diguèt que, ditz que, pensi que and one sentence about a request. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer keeps the reported clause after que, uses a past verb for past saying, and includes a request.",
   "use": [
    "diguèt",
    "ditz",
    "pensi"
   ],
   "model": [
    "Tom diguèt qu’èra trist, perque sa sòrre demòra luènh e li parla pas sovent. Mary ditz que li agrada son trabalh novèl, mas que comença tròp d’ora lo matin e qu’es totjorn fatigada lo ser. Ièr, nos demandèt d’ajuda per portar un paquet plan pesuc fins a la gara. Mon fraire li diguèt que la podiá ajudar, e faguèron lo camin ensemble. Pensi qu’èra just, perque Mary nos a ajudats fòrça còps. Ara, Tom ditz que vòl far una fèsta amb totes sos amics, e pensi qu’es una bona idèa.",
    "Reports speech, opinion and a request with que."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Experiences and results: ja and the participle",
  "goal": "Say what has already happened and ask whether someone has ever done something.",
  "can": [
   "Ask As ja manjat … ? and Vos an ja …?",
   "Say Ai trobat and Un paquet es arribat",
   "Say Èi acabat de … for “I have just finished”"
  ],
  "words": [
   [
    "ja",
    "already; ever",
    "adv"
   ],
   [
    "acabat",
    "finished",
    "adj"
   ],
   [
    "arribat",
    "arrived",
    "v"
   ],
   [
    "trobat",
    "found",
    "v"
   ],
   [
    "manjat",
    "eaten",
    "v"
   ],
   [
    "esperar",
    "to wait",
    "v"
   ],
   [
    "paquet",
    "package",
    "n"
   ],
   [
    "clau",
    "key",
    "n"
   ],
   [
    "prètzfach",
    "job; task",
    "n"
   ],
   [
    "diagnosticat",
    "diagnosed",
    "v"
   ],
   [
    "epatiti",
    "hepatitis",
    "n"
   ],
   [
    "anueit",
    "last night",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: ja and the participle",
   "summary": "As ja manjat una pizza de flan ? means “Have you ever eaten a custard pizza?”",
   "body": [
    "**Ja** sits between the helper verb and the participle: **As ja manjat una pizza de flan ?** (“Have you ever eaten a custard pizza?”). In a question it means “ever” or “yet”.",
    "The polite form is the same pattern: **Vos an ja diagnosticat una epatiti ?** (“Have you ever been diagnosed with hepatitis?”). **Tom es ja a esperar.** (“Tom is already waiting.”) uses **ja** with a present state.",
    "A result is shown with a participle: **Un paquet es arribat.** (“A package has arrived.”) and **Aqueste prètzfach es acabat.** (“That job’s finished.”) use **es**, while **Ai trobat la clau.** (“I’ve found the key.”) uses **ai**.",
    "**Èi acabat de léger lo líber anueit.** (“I finished reading the book last night.”) shows **acabat de** followed by an infinitive, “finished doing”."
   ],
   "ex": [
    [
     "As ja manjat una pizza de flan ?",
     "Have you ever eaten a custard pizza?"
    ],
    [
     "Vos an ja diagnosticat una epatiti ?",
     "Have you ever been diagnosed with hepatitis?"
    ],
    [
     "Tom es ja a esperar.",
     "Tom is already waiting."
    ],
    [
     "Un paquet es arribat.",
     "A package has arrived."
    ],
    [
     "Ai trobat la clau.",
     "I’ve found the key."
    ],
    [
     "Èi acabat de léger lo líber anueit.",
     "I finished reading the book last night."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: Have you ever eaten a custard pizza?",
     [
      "As ja manjat una pizza de flan ?"
     ]
    ],
    [
     "Say in Occitan: Tom is already waiting.",
     [
      "Tom es ja a esperar."
     ]
    ],
    [
     "Say in Occitan: A package has arrived.",
     [
      "Un paquet es arribat."
     ]
    ],
    [
     "Say in Occitan: I’ve found the key.",
     [
      "Ai trobat la clau."
     ]
    ],
    [
     "Say in Occitan: That job’s finished.",
     [
      "Aqueste prètzfach es acabat."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Es ja arribat",
   "lines": [
    [
     "A",
     "As ja manjat ?",
     "Have you eaten yet?"
    ],
    [
     "B",
     "Òc, ai ja manjat.",
     "Yes, I have already eaten."
    ],
    [
     "A",
     "Un paquet es arribat.",
     "A package has arrived."
    ],
    [
     "B",
     "Ai trobat la clau.",
     "I’ve found the key."
    ],
    [
     "A",
     "Tom es ja a esperar.",
     "Tom is already waiting."
    ],
    [
     "B",
     "Èi acabat de léger lo líber anueit.",
     "I finished reading the book last night."
    ]
   ],
   "qs": [
    {
     "q": "What has arrived?",
     "a": [
      "a package"
     ]
    },
    {
     "q": "What has B found?",
     "a": [
      "the key"
     ]
    }
   ]
  },
  "text": {
   "title": "Un jorn",
   "kind": "Story",
   "paras": [
    [
     "Tom es tornat de Boston.",
     "Tom has come back from Boston."
    ],
    [
     "Un paquet es arribat. Ai trobat la clau.",
     "A package has arrived. I’ve found the key."
    ],
    [
     "Aqueste prètzfach es acabat. Tom es ja a esperar.",
     "That job’s finished. Tom is already waiting."
    ]
   ],
   "qs": [
    {
     "q": "Where has Tom come back from?",
     "a": [
      "Boston"
     ]
    },
    {
     "q": "What has arrived?",
     "a": [
      "a package"
     ]
    },
    {
     "q": "What is Tom doing?",
     "a": [
      "waiting"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Time and sequence: quan, abans, aprèp, dempuèi",
  "goal": "Place events in time with quan, abans que, aprèp que, tre que and dempuèi.",
  "can": [
   "Ask Quan …?",
   "Say “after” and “before” with aprèp que and abans que",
   "Say “since” with dempuèi and “as soon as” with tre que"
  ],
  "words": [
   [
    "quan",
    "when",
    "adv"
   ],
   [
    "abans que",
    "before",
    "conj"
   ],
   [
    "aprèp que",
    "after",
    "conj"
   ],
   [
    "dempuèi",
    "since",
    "prep"
   ],
   [
    "tre que",
    "as soon as",
    "conj"
   ],
   [
    "pendent",
    "during",
    "prep"
   ],
   [
    "minutas",
    "minutes",
    "n"
   ],
   [
    "anóncia",
    "announcement",
    "n"
   ],
   [
    "conversacion",
    "conversation",
    "n"
   ],
   [
    "partidas",
    "games; matches",
    "n"
   ],
   [
    "installacion",
    "installation; move",
    "n"
   ],
   [
    "universitat",
    "university",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time and sequence: quan, abans, aprèp, dempuèi",
   "summary": "Quan tribalhas ? means “When do you work?”",
   "body": [
    "**Quan** asks “when”: **Quan tribalhas ?** (“When do you work?”) and **Quan s’acaba ?** (“When does it end?”).",
    "**Dempuèi** (“since”) gives the starting point of a situation that lasts: **Los coneissi dempuèi l’universitat.** (“I’ve known them since college.”). In **Dempuèi son installacion dins la capitala catalana, Vidal a jogat 49 partidas amb lo club.** it opens the sentence.",
    "**Aprèp que** (“after”) and **abans que** (“before”) link two events: **L’anóncia foguèt facha aprèp que Trump aguèsse una conversacion telefonica …** and **Aperaquí dètz minutas abans que deguèsse aterrar … desapareguèt.** The clause with the other event follows **que**.",
    "**Tre que** (“as soon as”, also “when”) is used in **Tre que telefonatz a qualqu’un …, utilizatz un satellit.** The time clause comes first, then the main clause."
   ],
   "ex": [
    [
     "Quan tribalhas ?",
     "When do you work?"
    ],
    [
     "Quan s'acaba ?",
     "When does it end?"
    ],
    [
     "Los coneissi dempuèi l’universitat.",
     "I’ve known them since college."
    ],
    [
     "Dempuèi son installacion dins la capitala catalana, Vidal a jogat 49 partidas amb lo club.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "L’anóncia foguèt facha aprèp que Trump aguèsse una conversacion telefonica amb lo President turc Recep Tayyip Erdoğan.",
     "The announcement was made after Trump had a phone conversation with Turkish President Recep Tayyip Erdoğan."
    ],
    [
     "Aperaquí dètz minutas abans que deguèsse aterrar a son segond apròchi desapareguèt.",
     "About ten minutes before it was due to land from its second approach it disapeared."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: When do you work?",
     [
      "Quan tribalhas ?"
     ]
    ],
    [
     "Say in Occitan: When does it end?",
     [
      "Quan s'acaba ?"
     ]
    ],
    [
     "Say in Occitan: I’ve known them since college.",
     [
      "Los coneissi dempuèi l’universitat."
     ]
    ],
    [
     "Say in Occitan: Since moving to the Catalan-capital, Vidal had played 49 games for the club.",
     [
      "Dempuèi son installacion dins la capitala catalana, Vidal a jogat 49 partidas amb lo club."
     ]
    ],
    [
     "Say in Occitan: About ten minutes before it was due to land from its second approach it disapeared.",
     [
      "Aperaquí dètz minutas abans que deguèsse aterrar a son segond apròchi desapareguèt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Quan ?",
   "lines": [
    [
     "A",
     "Quan tribalhas ?",
     "When do you work?"
    ],
    [
     "B",
     "Quan s'acaba ?",
     "When does it end?"
    ],
    [
     "A",
     "Los coneissi dempuèi l’universitat.",
     "I’ve known them since college."
    ],
    [
     "B",
     "Quan foguèt facha l’anóncia ?",
     "When was the announcement made?"
    ],
    [
     "A",
     "Aprèp la conversacion telefonica.",
     "After the phone conversation."
    ],
    [
     "B",
     "Es tròp tard.",
     "It’s too late."
    ]
   ],
   "qs": [
    {
     "q": "Since when does A know them?",
     "a": [
      "since college"
     ]
    },
    {
     "q": "When was the announcement made?",
     "a": [
      "after the phone conversation"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal commands: tu and vos imperatives",
  "goal": "Give commands and requests to a friend and to strangers or groups.",
  "can": [
   "Give an informal command with the bare stem: Agacha, Pren, Atuda",
   "Give a polite or plural command with -tz: Implicatz-vos, Esitetz pas",
   "Attach me and vos to a command with a hyphen"
  ],
  "words": [
   [
    "neteja",
    "clean! (informal)",
    "v"
   ],
   [
    "agacha",
    "look! (informal)",
    "v"
   ],
   [
    "pren",
    "take! (informal)",
    "v"
   ],
   [
    "daissa-me",
    "let me (informal)",
    "v"
   ],
   [
    "implicatz-vos",
    "get involved (polite or plural)",
    "v"
   ],
   [
    "esitetz",
    "hesitate (polite or plural)",
    "v"
   ],
   [
    "desiratz-me",
    "wish me (polite or plural)",
    "v"
   ],
   [
    "getatz",
    "take (a look) (polite or plural)",
    "v"
   ],
   [
    "visitatz",
    "visit (polite or plural)",
    "v"
   ],
   [
    "verificatz",
    "check (polite or plural)",
    "v"
   ],
   [
    "donatz",
    "give (polite or plural)",
    "v"
   ],
   [
    "plànher",
    "to complain",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal and informal commands: tu and vos imperatives",
   "summary": "Agacha lo miralh. is a command to one friend; Implicatz-vos. is a command to a stranger or a group.",
   "body": [
    "To one person you know well, the command is the bare stem: **Agacha lo miralh.** (“Look in the mirror.”), **Pren un tiquet.** (“Take a ticket.”) and **Neteja aquesta fenèstra.** (“Clean that window.”). This matches the documented feature that Occitan has a second-person singular imperative.",
    "To a stranger, a customer or several people, the command ends in **-tz**: **Implicatz-vos.** (“Get involved.”) and **Esitetz pas de vos plànher.** (“Don’t hesitate to complain.”). This register note is model-assisted and awaits native-speaker review.",
    "Pronouns join the command with a hyphen: **Daissa-me pagar se te plai.** (“Please let me pay.”) for a friend, and **Vos prègui, desiratz-me bona escaduda.** (“Please wish me luck.”) for the polite form.",
    "A softener makes a command a request. With a friend it is **se te plai**: **Atuda lo lum, se te plai.** (“Turn off the light, please.”). With strangers use **se vos plai**."
   ],
   "ex": [
    [
     "Agacha lo miralh.",
     "Look in the mirror."
    ],
    [
     "Pren un tiquet.",
     "Take a ticket."
    ],
    [
     "Atuda lo lum, se te plai.",
     "Turn off the light, please."
    ],
    [
     "Implicatz-vos.",
     "Get involved."
    ],
    [
     "Esitetz pas de vos plànher.",
     "Don’t hesitate to complain."
    ],
    [
     "Vos prègui, desiratz-me bona escaduda.",
     "Please wish me luck."
    ]
   ],
   "drills": [
    [
     "Say in Occitan to a friend: Look in the mirror.",
     [
      "Agacha lo miralh."
     ]
    ],
    [
     "Say in Occitan to a friend: Take a ticket.",
     [
      "Pren un tiquet."
     ]
    ],
    [
     "Say in Occitan to a friend: Turn off the light, please.",
     [
      "Atuda lo lum, se te plai."
     ]
    ],
    [
     "Say in Occitan to a group: Get involved.",
     [
      "Implicatz-vos."
     ]
    ],
    [
     "Say in Occitan politely: Don’t hesitate to complain.",
     [
      "Esitetz pas de vos plànher."
     ]
    ],
    [
     "Say in Occitan politely: Please wish me luck.",
     [
      "Vos prègui, desiratz-me bona escaduda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Esitetz pas",
   "lines": [
    [
     "A",
     "Bonjorn. Esitetz pas de vos plànher.",
     "Good day. Don’t hesitate to complain."
    ],
    [
     "B",
     "Mercés.",
     "Thank you."
    ],
    [
     "A",
     "Pren un tiquet.",
     "Take a ticket."
    ],
    [
     "B",
     "Agacha lo miralh.",
     "Look in the mirror."
    ],
    [
     "A",
     "Atuda lo lum, se te plai.",
     "Turn off the light, please."
    ],
    [
     "B",
     "Implicatz-vos.",
     "Get involved."
    ]
   ],
   "qs": [
    {
     "q": "What does A tell the customers not to do?",
     "a": [
      "hesitate to complain"
     ]
    },
    {
     "q": "Which command is informal?",
     "a": [
      "Pren un tiquet",
      "take a ticket"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a clerk speaking to a customer you do not know and want to tell them not to hesitate to complain.",
    "criteria": [
     "Uses the command ending used with strangers or several people",
     "Tells them not to hesitate"
    ],
    "model": [
     "Esitetz pas de vos plànher.",
     "Don't hesitate to complain."
    ],
    "evidence": [
     "Esitetz pas de vos plànher.",
     "Don't hesitate to complain."
    ]
   },
   {
    "prompt": "You are with a close friend at the machine and want to tell them to take a ticket.",
    "criteria": [
     "Uses the bare command to one person you know well",
     "Mentions the ticket"
    ],
    "model": [
     "Pren un tiquet.",
     "Take a ticket."
    ],
    "evidence": [
     "Pren un tiquet.",
     "Take a ticket."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Wishes and unreal situations: m’agradariá, voldriái, auriá",
  "goal": "Express wishes and say what would have happened or what should have been done.",
  "can": [
   "Say a wish with M’agradariá d’èsser …",
   "Say Voldriái èsser … for “I wish I were …”",
   "Say what would have or should have been done with auriá and auriás degut"
  ],
  "words": [
   [
    "m'agradariá",
    "I would like; I wish",
    "phrase"
   ],
   [
    "voldriái",
    "I would want",
    "v"
   ],
   [
    "voliás",
    "you wished",
    "v"
   ],
   [
    "auriá",
    "he would have",
    "v"
   ],
   [
    "deuriás",
    "you should",
    "v"
   ],
   [
    "degut",
    "had to; owed",
    "v"
   ],
   [
    "ric",
    "rich",
    "adj"
   ],
   [
    "jove",
    "young",
    "adj"
   ],
   [
    "poder",
    "to be able",
    "v"
   ],
   [
    "caminat",
    "walked",
    "v"
   ],
   [
    "aital",
    "so; thus",
    "adv"
   ],
   [
    "ajudar",
    "to help",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal situations",
   "summary": "M’agradariá d’èsser ric. means “I wish I were rich.”",
   "body": [
    "A wish uses **m’agradariá** followed by **de** and an infinitive: **M’agradariá d’èsser ric.** (“I wish I were rich.”), **M’agradariá d’aver una veitura.** (“I wish I had a car.”) and **M’agradariá de te poder ajudar.** (“I wish I could help you.”).",
    "Another wish is **Voldriái èsser jove.** (“I wish I were young.”): **voldriái** (“I would want”) plus an infinitive. A question with the imperfect asks about a past wish: **Me voliás veire ?** (“You wished to see me?”).",
    "What would have happened uses **auriá** with a participle: **Tom auriá caminat.** (“Tom would’ve walked.”).",
    "A missed duty is **auriás degut** plus **o far aital**: **Auriás degut o far aital.** (“You should’ve done so.”)."
   ],
   "ex": [
    [
     "M'agradariá d'èsser ric.",
     "I wish I were rich."
    ],
    [
     "M'agradariá d’aver una veitura.",
     "I wish I had a car."
    ],
    [
     "Voldriái èsser jove.",
     "I wish I were young."
    ],
    [
     "M'agradariá de te poder ajudar.",
     "I wish I could help you."
    ],
    [
     "Tom auriá caminat.",
     "Tom would’ve walked."
    ],
    [
     "Auriás degut o far aital.",
     "You should’ve done so."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: I wish I were rich.",
     [
      "M'agradariá d'èsser ric."
     ]
    ],
    [
     "Say in Occitan: I wish I had a car.",
     [
      "M'agradariá d’aver una veitura."
     ]
    ],
    [
     "Say in Occitan: I wish I were young.",
     [
      "Voldriái èsser jove."
     ]
    ],
    [
     "Say in Occitan: Tom would’ve walked.",
     [
      "Tom auriá caminat."
     ]
    ],
    [
     "Say in Occitan: You should’ve done so.",
     [
      "Auriás degut o far aital."
     ]
    ],
    [
     "Say in Occitan: You wished to see me?",
     [
      "Me voliás veire ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "M’agradariá",
   "lines": [
    [
     "A",
     "M'agradariá d'èsser ric.",
     "I wish I were rich."
    ],
    [
     "B",
     "M'agradariá d’aver una veitura.",
     "I wish I had a car."
    ],
    [
     "A",
     "Voldriái èsser jove.",
     "I wish I were young."
    ],
    [
     "B",
     "M'agradariá de te poder ajudar.",
     "I wish I could help you."
    ],
    [
     "A",
     "Tom auriá caminat.",
     "Tom would’ve walked."
    ],
    [
     "B",
     "Auriás degut o far aital.",
     "You should’ve done so."
    ]
   ],
   "qs": [
    {
     "q": "What does A wish to be?",
     "a": [
      "rich"
     ]
    },
    {
     "q": "What does B wish to have?",
     "a": [
      "a car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six sentences about wishes and regrets: two things you wish you were or had, one thing a friend would have done, and one thing someone should have done. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer uses m’agradariá d’ plus an infinitive, voldriái, auriá with a participle and auriás degut.",
   "use": [
    "m'agradariá",
    "voldriái",
    "auriá"
   ],
   "model": [
    "Sovent, quand soi fatigat, me disi : « Voldriái èsser mai jove ! » M’agradariá d’èsser ric, e m’agradariá tanben d’aver una veitura novèla per viatjar en Euròpa amb ma familha. Voldriái tanben veire la mar cada estiu e cada ivèrn. Ièr ser, manquèrem lo darrièr bus, e nos calguèt tornar a l’ostal en taxi. Tom auriá caminat, perque li agrada de caminar la nuèch, mas ieu èri plan fatigat. Mon fraire auriá degut venir amb sa veitura, mas aviá oblidat son telefòn al trabalh.",
    "Uses m’agradariá de and voldriái with an infinitive for wishes, auriá with a participle for what would have happened, and auriá degut for a past duty."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Register: news style and everyday speech",
  "goal": "Tell a news-style sentence from short everyday speech and read a short news report.",
  "can": [
   "Recognise news markers: segon, per encausa de, a prepaus de",
   "Read a long news sentence with a number and a subordinate clause",
   "Say short everyday sentences such as Soi plen and Es tròp tard"
  ],
  "words": [
   [
    "rapòrts",
    "reports",
    "n"
   ],
   [
    "segon",
    "according to",
    "prep"
   ],
   [
    "explosèt",
    "it exploded",
    "v"
   ],
   [
    "per encausa de",
    "because of; due to",
    "prep"
   ],
   [
    "escapament",
    "leak",
    "n"
   ],
   [
    "bilanç",
    "death toll; balance",
    "n"
   ],
   [
    "chifra",
    "figure",
    "n"
   ],
   [
    "emplegat",
    "official; employee",
    "n"
   ],
   [
    "companhiá",
    "company",
    "n"
   ],
   [
    "vesin",
    "neighbour",
    "n"
   ],
   [
    "a prepaus de",
    "about; concerning",
    "prep"
   ],
   [
    "d'almens",
    "at least",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: news style and everyday speech",
   "summary": "A news sentence names its source and gives figures: Segon los rapòrts, un apartament … explosèt per encausa d’un escapament de gas.",
   "body": [
    "News style names a source and a cause. **Segon los rapòrts, un apartament de Macbeth Street explosèt per encausa d’un escapament de gas.** (“According to reports, an apartment on Macbeth Street exploded due to a gas leak.”) opens with **segon** and gives the cause with **per encausa de**.",
    "News style gives figures and expectations: **Lo bilanç de las mòrts es d’almens 15 personas, una chifra que deuriá montar.** (“The death toll is at least 15, a figure which is expected to rise.”). **D’almens** means “at least” and **deuriá** means “is expected to”.",
    "It also builds long sentences with subordinate clauses: **Un emplegat de la companhiá de gas se presentava sul lòc aprèp qu’un vesin telefonèsse a prepaus d’un escapament de gas.** The clause after **aprèp que** gives the earlier event.",
    "Everyday speech is short and personal: **Soi plen.** (“I’m full.”), **Es tròp tard.** (“It’s too late.”) and the polite refusal **Non mercés, soi plen.** This register note is model-assisted and awaits native-speaker review."
   ],
   "ex": [
    [
     "Segon los rapòrts, un apartament de Macbeth Street explosèt per encausa d’un escapament de gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Lo bilanç de las mòrts es d'almens 15 personas, una chifra que deuriá montar.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Un emplegat de la companhiá de gas se presentava sul lòc aprèp qu’un vesin telefonèsse a prepaus d’un escapament de gas.",
     "An official with the gas company was reporting to the scene after a neighbor called about a gas leak."
    ],
    [
     "Soi plen.",
     "I’m full."
    ],
    [
     "Es tròp tard.",
     "It’s too late."
    ],
    [
     "Non mercés, soi plen.",
     "No thank you, I’m full."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: I’m full.",
     [
      "Soi plen."
     ]
    ],
    [
     "Say in Occitan: It’s too late.",
     [
      "Es tròp tard."
     ]
    ],
    [
     "Say in Occitan: No thank you, I’m full.",
     [
      "Non mercés, soi plen."
     ]
    ],
    [
     "Say in Occitan: What’s going on here?",
     [
      "De qué se passa aicí ?"
     ]
    ],
    [
     "Say in Occitan: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Lo bilanç de las mòrts es d'almens 15 personas, una chifra que deuriá montar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "De qué se passa aicí ?",
   "lines": [
    [
     "A",
     "De qué se passa aicí ?",
     "What’s going on here?"
    ],
    [
     "B",
     "Un apartament explosèt per encausa d’un escapament de gas.",
     "An apartment exploded because of a gas leak."
    ],
    [
     "A",
     "Es verai ?",
     "Is this real?"
    ],
    [
     "B",
     "Segon los rapòrts, òc.",
     "According to reports, yes."
    ],
    [
     "A",
     "Es tròp tard.",
     "It’s too late."
    ],
    [
     "B",
     "Lo bilanç de las mòrts es d'almens 15 personas.",
     "The death toll is at least 15."
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion?",
     "a": [
      "a gas leak"
     ]
    },
    {
     "q": "What is the death toll?",
     "a": [
      "at least 15"
     ]
    }
   ]
  },
  "text": {
   "title": "Un escapament de gas",
   "kind": "Article",
   "paras": [
    [
     "Segon los rapòrts, un apartament de Macbeth Street explosèt per encausa d’un escapament de gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Lo bilanç de las mòrts es d'almens 15 personas, una chifra que deuriá montar.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Un emplegat de la companhiá de gas se presentava sul lòc aprèp qu’un vesin telefonèsse a prepaus d’un escapament de gas.",
     "An official with the gas company was reporting to the scene after a neighbor called about a gas leak."
    ]
   ],
   "qs": [
    {
     "q": "Where did the apartment explode?",
     "a": [
      "on Macbeth Street"
     ]
    },
    {
     "q": "What is the death toll?",
     "a": [
      "at least 15"
     ]
    },
    {
     "q": "Who telephoned about the leak?",
     "a": [
      "a neighbour"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report and want to open with the source of the information about an apartment explosion caused by a gas leak.",
    "criteria": [
     "Opens by naming the source of the report",
     "Gives the cause of the explosion"
    ],
    "model": [
     "Segon los rapòrts, un apartament de Macbeth Street explosèt per encausa d’un escapament de gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    "evidence": [
     "Segon los rapòrts, un apartament de Macbeth Street explosèt per encausa d’un escapament de gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ]
   },
   {
    "prompt": "A friend offers you more food at the table and you politely refuse in short everyday speech.",
    "criteria": [
     "Refuses politely",
     "Says you are full"
    ],
    "model": [
     "Non mercés, soi plen.",
     "No thank you, I’m full."
    ],
    "evidence": [
     "Non mercés, soi plen.",
     "No thank you, I’m full."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Long sentences: mentre que, aprèp que, estant que, tre que",
  "goal": "Read and write long sentences that carry two or more clauses.",
  "can": [
   "Contrast two clauses with mentre que",
   "Order events with aprèp que and tre que",
   "Give a reason with estant que"
  ],
  "words": [
   [
    "mentre que",
    "while; whereas",
    "conj"
   ],
   [
    "estant que",
    "since; as",
    "conj"
   ],
   [
    "abitualament",
    "usually",
    "adv"
   ],
   [
    "utilizatz",
    "you use",
    "v"
   ],
   [
    "satellit",
    "satellite",
    "n"
   ],
   [
    "exportador",
    "exporter",
    "n"
   ],
   [
    "industria",
    "industry",
    "n"
   ],
   [
    "populacion",
    "population",
    "n"
   ],
   [
    "distància",
    "distance",
    "n"
   ]
  ],
  "grammar": {
   "title": "Long sentences with subordinate clauses",
   "summary": "Un arquet naut genèra un son mai doç, mentre qu’un arquet bas es mai fòrt contrasts two clauses with mentre que.",
   "body": [
    "**Mentre que** (“while, whereas”) joins two statements that contrast: **Un arquet naut genèra abitualament un son mai doç, mentre qu’un arquet bas es mai fòrt e mai assertiu.** Each half has its own subject and verb, with a comma before **mentre que**.",
    "**Aprèp que** gives the earlier event of a pair: **L’anóncia foguèt facha aprèp que Trump aguèsse una conversacion telefonica amb lo President turc Recep Tayyip Erdoğan.** The main clause comes first and the subordinate clause ends the sentence.",
    "**Estant que** gives a reason, and the long sentence **Estant que la pollucion luminosa dins lor apogèu èra pas lo tipe de problèma qu’es uèi, son abitualament situats dins las vilas …** shows the reason clause first, then the result.",
    "**Tre que** puts the time clause first: **Tre que telefonatz a qualqu’un que se tròba a de milièrs de quilomètres de distància, utilizatz un satellit.** A relative clause with **que** can sit inside it. Another long example adds **ont** and **e mai se**: **Lo petròli es una industria importanta pels veneçolans, ont lo país es un exportador net …**"
   ],
   "ex": [
    [
     "Un arquet naut genèra abitualament un son mai doç, mentre qu’un arquet bas es mai fòrt e mai assertiu.",
     "An up-bow usually generates a softer sound, while a down-bow is stronger and more assertive."
    ],
    [
     "L’anóncia foguèt facha aprèp que Trump aguèsse una conversacion telefonica amb lo President turc Recep Tayyip Erdoğan.",
     "The announcement was made after Trump had a phone conversation with Turkish President Recep Tayyip Erdoğan."
    ],
    [
     "Estant que la pollucion luminosa dins lor apogèu èra pas lo tipe de problèma qu’es uèi, son abitualament situats dins las vilas o suls campuses, mai aisits d’aténher que los que foguèron construches durant l’epòca modèrna.",
     "As light pollution in their heyday was not the kind of problem it is today, they are usually located in cities or at campuses, easier to reach than those built in modern times."
    ],
    [
     "Tre que telefonatz a qualqu’un que se tròba a de milièrs de quilomètres de distància, utilizatz un satellit.",
     "When you call someone who is thousands of miles away, you are using a satellite."
    ],
    [
     "Lo petròli es una industria importanta pels veneçolans, ont lo país es un exportador net, e mai se sonque un per cent de la populacion trabalha dins l’industria petrolièra.",
     "An important industry for Venezuelans is oil, where the country is a net exporter, even though only one percent work in the oil industry."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: An up-bow usually generates a softer sound, while a down-bow is stronger and more assertive.",
     [
      "Un arquet naut genèra abitualament un son mai doç, mentre qu’un arquet bas es mai fòrt e mai assertiu."
     ]
    ],
    [
     "Say in Occitan: The announcement was made after Trump had a phone conversation with Turkish President Recep Tayyip Erdoğan.",
     [
      "L’anóncia foguèt facha aprèp que Trump aguèsse una conversacion telefonica amb lo President turc Recep Tayyip Erdoğan."
     ]
    ],
    [
     "Say in Occitan: When you call someone who is thousands of miles away, you are using a satellite.",
     [
      "Tre que telefonatz a qualqu’un que se tròba a de milièrs de quilomètres de distància, utilizatz un satellit."
     ]
    ],
    [
     "Say in Occitan: An important industry for Venezuelans is oil, where the country is a net exporter, even though only one percent work in the oil industry.",
     [
      "Lo petròli es una industria importanta pels veneçolans, ont lo país es un exportador net, e mai se sonque un per cent de la populacion trabalha dins l’industria petrolièra."
     ]
    ],
    [
     "Say in Occitan: Have you ever eaten a custard pizza?",
     [
      "As ja manjat una pizza de flan ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "L’anóncia",
   "lines": [
    [
     "A",
     "De qué se passa aicí ?",
     "What’s going on here?"
    ],
    [
     "B",
     "L’anóncia foguèt facha aprèp que Trump aguèsse una conversacion telefonica amb lo President turc Recep Tayyip Erdoğan.",
     "The announcement was made after Trump had a phone conversation with Turkish President Recep Tayyip Erdoğan."
    ],
    [
     "A",
     "Quan foguèt facha l’anóncia ?",
     "When was the announcement made?"
    ],
    [
     "B",
     "Aprèp la conversacion telefonica.",
     "After the phone conversation."
    ],
    [
     "A",
     "Es verai ?",
     "Is this real?"
    ],
    [
     "B",
     "Òc, es verai.",
     "Yes, it is true."
    ]
   ],
   "qs": [
    {
     "q": "When was the announcement made?",
     "a": [
      "after the phone conversation"
     ]
    },
    {
     "q": "Who had the conversation?",
     "a": [
      "Trump and the Turkish president"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of three or four long sentences. Use aprèp que to order two events, mentre que to contrast two things and tre que for a time clause. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer keeps each clause with its own verb, puts the time clause before the main clause with tre que, and uses mentre que with a comma.",
   "use": [
    "mentre que"
   ],
   "model": [
    "Aprèp que la pluèja se foguèsse arrestada, mos dos fraires e ieu sortiguèrem de l’ostal per anar caminar dins la montanha, estant que voliam veire lo vièlh castèl qu’es a la cima. Mon fraire grand s’estima mai caminar viste e parla pas gaire, mentre que lo pichon s’arrèsta totjorn per agachar las flors, los aucèls e los nívols, e demanda lo nom de cada causa. Tre que sortiguèrem de la selva, lo solelh tornèt, e vegèrem lo castèl, lo riu e totes los ostals de la vila. Demorèrem aquí pendent una ora, e puèi tornèrem a l’ostal, fatigats mas contents, estant que la nuèch arribava e qu’aviam pas cap de fanal.",
    "Orders events with aprèp que, contrasts two people with mentre que, and opens the third sentence with a tre que clause."
   ]
  }
 }
]);
