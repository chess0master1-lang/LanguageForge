import { advBlock } from './_adv.js';

// Interlingue (Occidental) B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ILE = advBlock('ile', 18, [
 {
  "level": "A1",
  "title": "Esque? Asking questions",
  "goal": "Ask simple yes/no questions with esque and information questions with qui, u, quande and quel.",
  "can": [
   "I can turn a statement into a yes/no question with esque.",
   "I can ask who, where, when and which with qui, u, quande and quel."
  ],
  "words": [
   [
    "esque",
    "question word that starts a yes/no question",
    "particle"
   ],
   [
    "qui",
    "who",
    "particle"
   ],
   [
    "u",
    "where",
    "adv"
   ],
   [
    "quande",
    "when",
    "adv"
   ],
   [
    "quel",
    "which",
    "particle"
   ],
   [
    "corect",
    "correct",
    "adj"
   ],
   [
    "labora",
    "works",
    "v"
   ],
   [
    "habita",
    "lives",
    "v"
   ],
   [
    "dormi",
    "sleeps",
    "v"
   ],
   [
    "studia",
    "studies",
    "v"
   ],
   [
    "nov",
    "new",
    "adj"
   ],
   [
    "arte",
    "art",
    "n"
   ],
   [
    "cessar",
    "to stop",
    "v"
   ]
  ],
  "grammar": {
   "title": "Yes/no questions with esque and question words",
   "summary": "Put esque in front of a statement to ask a yes/no question: Esque Tom dormi? means Is Tom sleeping?",
   "body": [
    "A yes/no question keeps the normal word order of a statement and simply puts **esque** in front. **Esque Tom dormi?** means Is Tom sleeping?, and **Esque il habita ci?** means Does he live here?",
    "Nothing else changes: there is no extra helper verb like English do. Compare **Esque vu labora?** (Do you work?) with **Esque to es corect?** (Is this correct?): both are just esque plus an ordinary sentence.",
    "For information questions, start with a question word. **Qui** asks who (**Qui videt te?**, Who saw you?), **u** asks where (**U es ili?**, Where are they?) and **quande** asks when (**Quande it va cessar?**, When will it stop?).",
    "**Quel** asks which: **Quel es corect?** means Which is correct? The verb follows the question word directly, as in all these examples."
   ],
   "ex": [
    [
     "Esque Tom dormi?",
     "Is Tom sleeping?"
    ],
    [
     "Esque il habita ci?",
     "Does he live here?"
    ],
    [
     "Esque to es corect?",
     "Is this correct?"
    ],
    [
     "Qui videt te?",
     "Who saw you?"
    ],
    [
     "U es ili?",
     "Where are they?"
    ],
    [
     "Quel es corect?",
     "Which is correct?"
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: Is Tom sleeping?",
     [
      "Esque Tom dormi?"
     ]
    ],
    [
     "Say in Interlingue: Where are they?",
     [
      "U es ili?"
     ]
    ],
    [
     "Say in Interlingue: Who saw you? (you = te)",
     [
      "Qui videt te?"
     ]
    ],
    [
     "Say in Interlingue: Is this new?",
     [
      "Esque to es nov?"
     ]
    ],
    [
     "Say in Interlingue, using the polite vu: Do you work?",
     [
      "Esque vu labora?"
     ]
    ],
    [
     "Say in Interlingue: When will it stop?",
     [
      "Quande it va cessar?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Questions about Tom",
   "lines": [
    [
     "A",
     "Esque Tom dormi?",
     "Is Tom sleeping?"
    ],
    [
     "B",
     "No, ne vermen.",
     "No, not really."
    ],
    [
     "B",
     "Tom studia.",
     "Tom's studying."
    ],
    [
     "A",
     "Esque il habita ci?",
     "Does he live here?"
    ],
    [
     "B",
     "Il habita in li cité.",
     "He lives in the city."
    ],
    [
     "A",
     "Quel es vor labor?",
     "What is your job?"
    ],
    [
     "B",
     "Yo labora in un hospitale.",
     "I work in a hospital."
    ],
    [
     "A",
     "Esque to es arte?",
     "Is this art?"
    ]
   ],
   "qs": [
    {
     "q": "What is Tom doing?",
     "a": [
      "Studying",
      "He is studying"
     ]
    },
    {
     "q": "Where does Tom live?",
     "a": [
      "In the city"
     ]
    },
    {
     "q": "Where does B work?",
     "a": [
      "In a hospital",
      "At a hospital"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Yo ama, yo besona: likes and needs",
  "goal": "Say what you love, dislike and need with ama, ne ama and besona.",
  "can": [
   "I can say what I like or love with ama and what I dislike with ne ama.",
   "I can say what I need with besona."
  ],
  "words": [
   [
    "ama",
    "loves, likes",
    "v"
   ],
   [
    "besona",
    "needs",
    "v"
   ],
   [
    "torte",
    "cake",
    "n"
   ],
   [
    "canes",
    "dogs",
    "n"
   ],
   [
    "trinca",
    "drinks",
    "v"
   ],
   [
    "oves",
    "eggs",
    "n"
   ],
   [
    "carne",
    "meat",
    "n"
   ],
   [
    "chocolate",
    "chocolate",
    "n"
   ],
   [
    "trincage",
    "drink",
    "n"
   ],
   [
    "manja",
    "eats",
    "v"
   ]
  ],
  "grammar": {
   "title": "Loving, disliking and needing",
   "summary": "Use ama for liking and loving and besona for needing: Yo ama torte means I love cake.",
   "body": [
    "**Ama** covers both love and like. **Yo ama torte** is I love cake, **Noi ama canes** is We love dogs, and **Yo ama China** is I like China. The thing liked follows the verb directly, with no preposition.",
    "To say you do not like something, put **ne** before the verb: **Yo ne ama tui cane** means I don't like your dog. The same pattern works with other verbs: **Ili ne manja carne** (They don't eat meat).",
    "**Besona** means need. It too takes the thing directly: **Noi besona Tom** (We need Tom) and **Yo besona un medico!** (I need a doctor!).",
    "A useful whole phrase is **Yo have quo yo besona**, I have what I need: **quo** here means what."
   ],
   "ex": [
    [
     "Yo ama torte.",
     "I love cake."
    ],
    [
     "Noi ama canes.",
     "We love dogs."
    ],
    [
     "Yo ne ama tui cane.",
     "I don't like your dog."
    ],
    [
     "Yo besona un medico!",
     "I need a doctor!"
    ],
    [
     "Ili ne manja carne.",
     "They don't eat meat."
    ],
    [
     "Yo have quo yo besona.",
     "I have what I need."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: I love cake.",
     [
      "Yo ama torte."
     ]
    ],
    [
     "Say in Interlingue: We need Tom.",
     [
      "Noi besona Tom."
     ]
    ],
    [
     "Say in Interlingue: I don't like your dog. (your = tui)",
     [
      "Yo ne ama tui cane."
     ]
    ],
    [
     "Say in Interlingue: I drink water.",
     [
      "Yo trinca aqua."
     ]
    ],
    [
     "Say in Interlingue: I want eggs.",
     [
      "Yo vole oves."
     ]
    ],
    [
     "Say in Interlingue: They love it.",
     [
      "Ili ama it."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A drink and some cake",
   "lines": [
    [
     "A",
     "Esque tu vole un trincage?",
     "Want a drink?"
    ],
    [
     "B",
     "Yo trinca aqua.",
     "I drink water."
    ],
    [
     "A",
     "Yo ama torte.",
     "I love cake."
    ],
    [
     "B",
     "Yo ama chocolate.",
     "I love chocolate."
    ],
    [
     "A",
     "Yo save que tu ama chocolate.",
     "I know you like chocolate."
    ],
    [
     "B",
     "Yo have quo yo besona.",
     "I have what I need."
    ]
   ],
   "qs": [
    {
     "q": "What does B drink?",
     "a": [
      "Water"
     ]
    },
    {
     "q": "What does B love?",
     "a": [
      "Chocolate"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a new friend about food, drink and animals: say what you love, what you do not like and what you need.",
   "sub": "Use ama at least twice, one sentence with ne ama or ne manja, and one sentence with besona.",
   "use": [
    "ama",
    "besona"
   ],
   "model": [
    "Yo ama torte. Yo ama anc chocolate. Yo ne manja carne. Yo trinca aqua. Noi ama canes, ma yo ne ama tui cane. Yo have quo yo besona.",
    "The model mixes ama, ne ama and besona and keeps each sentence short and clear."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Yo pensa que: feelings and opinions",
  "goal": "Give simple opinions with yo pensa que and yo save que, and say how you feel with es plus an adjective.",
  "can": [
   "I can give an opinion with yo pensa que and yo ne pensa que.",
   "I can say how I feel with yo es tre furiosi, felici and similar."
  ],
  "words": [
   [
    "pensa",
    "thinks",
    "v"
   ],
   [
    "save",
    "knows",
    "v"
   ],
   [
    "furiosi",
    "angry",
    "adj"
   ],
   [
    "importa",
    "matters",
    "v"
   ],
   [
    "normal",
    "normal",
    "adj"
   ],
   [
    "strangi",
    "weird",
    "adj"
   ],
   [
    "plorar",
    "to cry",
    "v"
   ],
   [
    "esperantie",
    "hope",
    "n"
   ],
   [
    "heróe",
    "hero",
    "n"
   ],
   [
    "amíco",
    "friend",
    "n"
   ],
   [
    "secrete",
    "secret",
    "n"
   ],
   [
    "ocules",
    "eyes",
    "n"
   ],
   [
    "carpentero",
    "carpenter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Opinions with pensa que and feelings with es",
   "summary": "Put que after pensa or save to give an opinion: Yo ne pensa que to importa tant means I don't think that matters much.",
   "body": [
    "To give an opinion, use **pensa** (think) followed by **que** and a whole sentence. **Yo ne pensa que to importa tant** means I don't think that matters much.",
    "To say you do not think something, put **ne** before **pensa**, not in the second part: **Yo ne pensa que to importa tant**. A comma may stand before que, as in **Yo ne pensa, que yo va vider Tom** (I don't think I'm going to see Tom).",
    "**Save que** works the same way for things you know: **Yo save que tu ama chocolate** (I know you like chocolate).",
    "Feelings use **es** plus an adjective, often with **tre** (very): **Yo es tre furiosi** means I am very angry. A feeling can also be a verb: **Yo vole plorar** (I want to cry).",
    "Some feelings are things that happen to you: **To dat esperantie a me** means That gave me hope."
   ],
   "ex": [
    [
     "Yo ne pensa que to importa tant.",
     "I don't think that matters much."
    ],
    [
     "Yo save que tu ama chocolate.",
     "I know you like chocolate."
    ],
    [
     "Yo es tre furiosi.",
     "I am very angry."
    ],
    [
     "It es normal esser strangi.",
     "It's normal to be weird."
    ],
    [
     "To dat esperantie a me.",
     "That gave me hope."
    ],
    [
     "Vu es un heróe in mi ocules.",
     "You're a hero in my eyes."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: I am very angry.",
     [
      "Yo es tre furiosi."
     ]
    ],
    [
     "Say in Interlingue: I don't think that matters much.",
     [
      "Yo ne pensa que to importa tant."
     ]
    ],
    [
     "Say in Interlingue, using tu: You're a real friend.",
     [
      "Tu es un ver amíco."
     ]
    ],
    [
     "Say in Interlingue: That gave me hope.",
     [
      "To dat esperantie a me."
     ]
    ],
    [
     "Say in Interlingue: I want to cry.",
     [
      "Yo vole plorar."
     ]
    ],
    [
     "Say in Interlingue: It's normal to be weird.",
     [
      "It es normal esser strangi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom's secret",
   "lines": [
    [
     "A",
     "Qualmen tu standa?",
     "How are you?"
    ],
    [
     "B",
     "Yo es tre furiosi.",
     "I am very angry."
    ],
    [
     "A",
     "Pro quo?",
     "Why?"
    ],
    [
     "B",
     "Tom have un secrete.",
     "Tom has a secret."
    ],
    [
     "A",
     "Yo ne pensa que to importa tant.",
     "I don't think that matters much."
    ],
    [
     "B",
     "Tu es un ver amíco.",
     "You're a real friend."
    ],
    [
     "A",
     "Yo va dir te to quo yo pensa.",
     "I'll tell you what I think."
    ],
    [
     "B",
     "Di me alquó quel yo vell voler audir.",
     "Tell me something I'd want to hear."
    ]
   ],
   "qs": [
    {
     "q": "How does B feel?",
     "a": [
      "Very angry",
      "Angry"
     ]
    },
    {
     "q": "Why?",
     "a": [
      "Tom has a secret",
      "Because Tom has a secret"
     ]
    }
   ]
  },
  "text": {
   "title": "Mi amíco Tom",
   "kind": "Story",
   "paras": [
    [
     "Tom es un ver amíco. Il labora in un hospitale. Il avigila se tost.",
     "Tom is a real friend. He works in a hospital. He wakes up early."
    ],
    [
     "Yer Tom esset tre fatigat. Il dit me: \"Yo vole plorar.\" Yo inbrassat le.",
     "Yesterday Tom was very tired. He told me: \"I want to cry.\" I hugged him."
    ],
    [
     "Tom standa plu bon hodie. Yo pensa que il es un heróe. To dat esperantie a me.",
     "Tom is doing better today. I think he is a hero. That gave me hope."
    ]
   ],
   "qs": [
    {
     "q": "Where does Tom work?",
     "a": [
      "In a hospital",
      "At a hospital"
     ]
    },
    {
     "q": "What did the writer do when Tom wanted to cry?",
     "a": [
      "Hugged him",
      "The writer hugged him"
     ]
    },
    {
     "q": "How is Tom today?",
     "a": [
      "Better",
      "He is doing better"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about a friend: say what work they do, what you think of them and how they make you feel.",
   "sub": "A good answer uses yo pensa que at least once, one sentence with es plus an adjective and one sentence about a feeling.",
   "use": [
    "pensa",
    "amíco",
    "esperantie"
   ],
   "model": [
    "Mi amíco es Tom. Yo pensa que il es un bon carpentero. Il es tre fort. Yo save que il ama chocolate. Il es un heróe in mi ocules, e to dat esperantie a me.",
    "The model gives an opinion with pensa que, describes the friend with es and ends with a feeling."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yo ha ja provat it: experiences and results",
  "goal": "Talk about experiences and results up to now with ha plus the -t form, ja, antey and just.",
  "can": [
   "I can say what I have done with ha plus the -t form, as in yo ha fat it.",
   "I can add ja (already), antey (before) and just (just) to perfect sentences."
  ],
  "words": [
   [
    "ha",
    "has, have (with a past form)",
    "v"
   ],
   [
    "ja",
    "already",
    "adv"
   ],
   [
    "antey",
    "before",
    "adv"
   ],
   [
    "just",
    "just",
    "adv"
   ],
   [
    "provat",
    "tried",
    "v"
   ],
   [
    "retornat",
    "returned",
    "v"
   ],
   [
    "studiat",
    "studied",
    "v"
   ],
   [
    "avigilat",
    "woken up",
    "v"
   ],
   [
    "teorie",
    "theory",
    "n"
   ],
   [
    "evolution",
    "evolution",
    "n"
   ],
   [
    "retardat",
    "delayed",
    "v"
   ],
   [
    "fungos",
    "mushrooms",
    "n"
   ]
  ],
  "grammar": {
   "title": "The perfect with ha: experiences and results",
   "summary": "Use ha with the -t form for what has happened up to now: Yo ha ja provat it means I've already tried it.",
   "body": [
    "The perfect is made with **ha** plus the past form in **-t**: **Yo ha fat it** (I've done it), **Tom ha retornat** (Tom has returned). Ha does not change for the person.",
    "Use it for experiences: **Yo ha esset ta antey** means I've been there before. **Antey** (before) comes at the end here.",
    "**Ja** (already) sits between ha and the -t form: **Yo ha ja provat it** (I've already tried it). **Just** in the same place means just now: **Yo ha just avigilat me** (I just woke up).",
    "To ask about experience, put **esque** in front: **Esque tu ha studiat li teorie de evolution de Darwin?** (Have you studied Darwin's theory of evolution?). For the negative, put **ne** before ha: **Tom ne ha esset retardat** (Tom hasn't been delayed).",
    "The simple past in -t is also common where English uses the perfect: the corpus has both **Yo trovat quelc fungos** and **Yo ha trovat quelc fungos**, each glossed I found some mushrooms."
   ],
   "ex": [
    [
     "Yo ha ja provat it.",
     "I've already tried it."
    ],
    [
     "Yo ha esset ta antey.",
     "I've been there before."
    ],
    [
     "Tom ha retornat.",
     "Tom has returned."
    ],
    [
     "Yo ha just avigilat me.",
     "I just woke up."
    ],
    [
     "Tom ne ha esset retardat.",
     "Tom hasn't been delayed."
    ],
    [
     "Esque tu ha studiat li teorie de evolution de Darwin?",
     "Have you studied Darwin's theory of evolution?"
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: I've already tried it.",
     [
      "Yo ha ja provat it."
     ]
    ],
    [
     "Say in Interlingue: I've been there before.",
     [
      "Yo ha esset ta antey."
     ]
    ],
    [
     "Say in Interlingue: Tom has returned.",
     [
      "Tom ha retornat."
     ]
    ],
    [
     "Say in Interlingue: We've talked about this.",
     [
      "Noi ha parlat pri to."
     ]
    ],
    [
     "Say in Interlingue: I've done it.",
     [
      "Yo ha fat it."
     ]
    ],
    [
     "Say in Interlingue: Tom hasn't been delayed.",
     [
      "Tom ne ha esset retardat."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Back from the trip",
   "lines": [
    [
     "A",
     "Tom ha retornat.",
     "Tom has returned."
    ],
    [
     "B",
     "Tom ne ha esset retardat.",
     "Tom hasn't been delayed."
    ],
    [
     "A",
     "Yo ha just avigilat me.",
     "I just woke up."
    ],
    [
     "B",
     "Yo ha ja provat it.",
     "I've already tried it."
    ],
    [
     "A",
     "Esque tu ha studiat li teorie de evolution de Darwin?",
     "Have you studied Darwin's theory of evolution?"
    ],
    [
     "B",
     "Noi ha parlat pri to.",
     "We've talked about this."
    ],
    [
     "A",
     "Yo ha trovat quelc fungos.",
     "I found some mushrooms."
    ],
    [
     "B",
     "Yo ha esset ta antey.",
     "I've been there before."
    ]
   ],
   "qs": [
    {
     "q": "Who has returned?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What has A found?",
     "a": [
      "Some mushrooms",
      "Mushrooms"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Il dit me que: reporting what was said",
  "goal": "Report what someone said, thought or knew with dit que, pensat que and savet.",
  "can": [
   "I can report speech with il dit me que ella esset malad.",
   "I can report thoughts and knowledge with yo pensat que and yo save que Tom ne savet."
  ],
  "words": [
   [
    "dit",
    "said, told",
    "v"
   ],
   [
    "pensat",
    "thought",
    "v"
   ],
   [
    "savet",
    "knew",
    "v"
   ],
   [
    "narrat",
    "told, recounted",
    "v"
   ],
   [
    "omnicos",
    "everything",
    "n"
   ],
   [
    "paisan",
    "peasant",
    "n"
   ],
   [
    "filios",
    "sons",
    "n"
   ],
   [
    "ponte",
    "bridge",
    "n"
   ],
   [
    "fluvie",
    "river",
    "n"
   ],
   [
    "evenit",
    "happened",
    "v"
   ],
   [
    "auxilie",
    "help",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech and thought",
   "summary": "Report speech with dit and que: Il dit me que ella esset malad means He told me that she was sick.",
   "body": [
    "To report what someone said, use **dit** (said, told) with **que** and the reported sentence: **Il dit me que ella esset malad** (He told me that she was sick). The person told comes straight after dit, as **me** does here.",
    "In this example the reported verb is past too: **esset** (was). Reported thoughts follow the same pattern: **Yo pensat que tu savet** (I thought you knew).",
    "A reported question about a reason uses **pro quo**: **Yo save que Tom ne savet pro quo il deve far to** (I know Tom didn't know why he should do that).",
    "Direct speech is also common in stories: **Il pensat por se: \"Quo ha evenit?\"** (He thought to himself: \"What happened?\"). The verb of saying can even come first: **Dit li cat al can: ...** (Said the cat to the dog: ...).",
    "**Narrat** reports a whole account: **Tom narrat me omnicos** (Tom told me everything)."
   ],
   "ex": [
    [
     "Il dit me que ella esset malad.",
     "He told me that she was sick."
    ],
    [
     "Yo pensat que tu savet.",
     "I thought you knew."
    ],
    [
     "Tom narrat me omnicos.",
     "Tom told me everything."
    ],
    [
     "Yo save que Tom ne savet pro quo il deve far to.",
     "I know Tom didn't know why he should do that."
    ],
    [
     "Il pensat por se: \"Quo ha evenit?\"",
     "He thought to himself: \"What happened?\""
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: He told me that she was sick.",
     [
      "Il dit me que ella esset malad."
     ]
    ],
    [
     "Say in Interlingue: I thought you knew.",
     [
      "Yo pensat que tu savet."
     ]
    ],
    [
     "Say in Interlingue: Tom told me everything.",
     [
      "Tom narrat me omnicos."
     ]
    ],
    [
     "Say in Interlingue: He said no.",
     [
      "Il dit no."
     ]
    ],
    [
     "Say in Interlingue: Tom knows we know.",
     [
      "Tom save que noi save."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Tom say?",
   "lines": [
    [
     "A",
     "Tom narrat me omnicos.",
     "Tom told me everything."
    ],
    [
     "B",
     "Yo pensat que tu savet.",
     "I thought you knew."
    ],
    [
     "A",
     "Il dit me que ella esset malad.",
     "He told me that she was sick."
    ],
    [
     "B",
     "Quande to evenit?",
     "When did that happen?"
    ],
    [
     "A",
     "It esset yer.",
     "It was yesterday."
    ],
    [
     "B",
     "Crede tu que tu va besonar li auxilie de Tom?",
     "Do you think you'll need Tom's help?"
    ],
    [
     "A",
     "Il dit no.",
     "He said no."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom tell A about her?",
     "a": [
      "That she was sick",
      "She was sick"
     ]
    },
    {
     "q": "When did it happen?",
     "a": [
      "Yesterday"
     ]
    }
   ]
  },
  "text": {
   "title": "Li paisan e su filios",
   "kind": "Story",
   "paras": [
    [
     "Unquande esset un paisan, qui havet tri filios. Li paisan esset old e tre fatigat. Il dit les que il besona auxilie.",
     "Once there was a peasant who had three sons. The peasant was old and very tired. He told them that he needed help."
    ],
    [
     "Li max yun filio dit: \"Yo va auxiliar te.\" Il comensat li retro-via al cité.",
     "The youngest son said: \"I will help you.\" He began heading back to the city."
    ],
    [
     "Il arivat a un ponte, quel ductet trans un fluvie. Il pensat por se: \"Quo ha evenit?\"",
     "He arrived at a bridge that led across a river. He thought to himself: \"What happened?\""
    ]
   ],
   "qs": [
    {
     "q": "How many sons did the peasant have?",
     "a": [
      "Three",
      "3"
     ]
    },
    {
     "q": "What did the peasant tell his sons?",
     "a": [
      "That he needed help",
      "He needed help"
     ]
    },
    {
     "q": "Which son offered to help?",
     "a": [
      "The youngest",
      "The youngest son"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Si tu invita le: real conditions",
  "goal": "Talk about real possibilities with si plus a present verb and va in the result, and ask whether with ca.",
  "can": [
   "I can say what will happen if something is true with si ... va.",
   "I can use ca for if and whether, as in avisa me ca tu besona auxilie."
  ],
  "words": [
   [
    "ca",
    "if, whether",
    "conj"
   ],
   [
    "invita",
    "invite",
    "v"
   ],
   [
    "questiona",
    "ask",
    "v"
   ],
   [
    "desira",
    "want, wish",
    "v"
   ],
   [
    "forear",
    "to go away",
    "v"
   ],
   [
    "avisa",
    "let know, inform",
    "v"
   ],
   [
    "morir",
    "to die",
    "v"
   ],
   [
    "ho-nocte",
    "tonight",
    "adv"
   ],
   [
    "saber",
    "to know",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions with si and ca",
   "summary": "Put si before the condition and va in the result: Si tu invita le, il va probabilmen venir means If you invite him, he'll probably come.",
   "body": [
    "A real condition has two parts. The **si** part uses the present: **Si tu invita le**. The result uses **va** plus the infinitive for the future: **il va probabilmen venir**. Together: **Si tu invita le, il va probabilmen venir**.",
    "A comma separates the parts when si comes first: **Si tu manja to, tu va morir** (If you eat that, you'll die). The si part can also come second, with no comma: **Tu va nequande saber si tu ne questiona** (You'll never know if you don't ask).",
    "**Ca** also means if, especially after verbs like let know: **Avisa me ca tu besona auxilie** (Let me know if you need any help).",
    "**Ca** also means whether in indirect questions: **Yo ne save ca il va venir ho-nocte** (I don't know if he'll come tonight)."
   ],
   "ex": [
    [
     "Si tu invita le, il va probabilmen venir.",
     "If you invite him, he'll probably come."
    ],
    [
     "Si tu manja to, tu va morir.",
     "If you eat that, you'll die."
    ],
    [
     "Tu va nequande saber si tu ne questiona.",
     "You'll never know if you don't ask."
    ],
    [
     "Avisa me ca tu besona auxilie.",
     "Let me know if you need any help."
    ],
    [
     "Yo ne save ca il va venir ho-nocte.",
     "I don't know if he'll come tonight."
    ],
    [
     "Si tu desira que yo forea, yo va forear.",
     "If you want me to go, I'll go."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: If you invite him, he'll probably come.",
     [
      "Si tu invita le, il va probabilmen venir."
     ]
    ],
    [
     "Say in Interlingue: If you eat that, you'll die.",
     [
      "Si tu manja to, tu va morir."
     ]
    ],
    [
     "Say in Interlingue: You'll never know if you don't ask.",
     [
      "Tu va nequande saber si tu ne questiona."
     ]
    ],
    [
     "Say in Interlingue, using tu: Let me know if you need any help.",
     [
      "Avisa me ca tu besona auxilie."
     ]
    ],
    [
     "Say in Interlingue: I don't know if he'll come tonight.",
     [
      "Yo ne save ca il va venir ho-nocte."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Will he come tonight?",
   "lines": [
    [
     "A",
     "Yo ne save ca il va venir ho-nocte.",
     "I don't know if he'll come tonight."
    ],
    [
     "B",
     "Si tu invita le, il va probabilmen venir.",
     "If you invite him, he'll probably come."
    ],
    [
     "A",
     "Esque tu save?",
     "Do you know?"
    ],
    [
     "B",
     "Tu va nequande saber si tu ne questiona.",
     "You'll never know if you don't ask."
    ],
    [
     "A",
     "Avisa me ca tu besona auxilie.",
     "Let me know if you need any help."
    ],
    [
     "B",
     "Si tu desira que yo forea, yo va forear.",
     "If you want me to go, I'll go."
    ]
   ],
   "qs": [
    {
     "q": "What is A unsure about?",
     "a": [
      "Whether he will come tonight",
      "If he will come tonight"
     ]
    },
    {
     "q": "What does B advise A to do?",
     "a": [
      "Invite him",
      "Ask"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sempre, sovente, quelcvez: habits",
  "goal": "Describe habits and how often things happen with sempre, sovente, quelcvez, chascun die and omni matine.",
  "can": [
   "I can say how often I do things with sempre, sovente and quelcvez.",
   "I can describe routines with chascun die and omni matine."
  ],
  "words": [
   [
    "sovente",
    "often",
    "adv"
   ],
   [
    "quelcvez",
    "sometimes",
    "adv"
   ],
   [
    "chascun die",
    "every day",
    "phrase"
   ],
   [
    "omni matine",
    "every morning",
    "phrase"
   ],
   [
    "perdi",
    "loses",
    "v"
   ],
   [
    "porta",
    "wears",
    "v"
   ],
   [
    "jupes",
    "skirts",
    "n"
   ],
   [
    "fumat",
    "smoked",
    "v"
   ],
   [
    "papá",
    "dad",
    "n"
   ],
   [
    "tost",
    "early",
    "adv"
   ],
   [
    "rarmen",
    "rarely",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Frequency adverbs and routines",
   "summary": "Put sempre or sovente before the verb to say how often: Yo sempre perdi means I always lose.",
   "body": [
    "**Sempre** (always) usually comes before the verb: **Yo sempre perdi** (I always lose). **Sovente** (often) does too: **Mary sovente porta long jupes** (Mary often wears long skirts). **Rarmen** (rarely) behaves the same: **Anglesos rarmen parla a ínconossetes in li tren**.",
    "With the perfect, sempre can come at the end: **Ella ha fumat sempre** (She has always smoked).",
    "**Quelcvez** (sometimes) appears after the verb in **Yo studia quelcvez!** (I study sometimes!).",
    "Routines use time phrases at the end of the sentence: **Yo di to chascun die** (I say this every day) and **Papá trinca café omni matine** (Dad drinks coffee every morning).",
    "To ask how often, put **sovente** into an esque question: **Esque ili fa to sovente?** (Do they do that often?)."
   ],
   "ex": [
    [
     "Yo sempre perdi.",
     "I always lose."
    ],
    [
     "Mary sovente porta long jupes.",
     "Mary often wears long skirts."
    ],
    [
     "Yo studia quelcvez!",
     "I study sometimes!"
    ],
    [
     "Yo di to chascun die.",
     "I say this every day."
    ],
    [
     "Papá trinca café omni matine.",
     "Dad drinks coffee every morning."
    ],
    [
     "Esque ili fa to sovente?",
     "Do they do that often?"
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: I always lose.",
     [
      "Yo sempre perdi."
     ]
    ],
    [
     "Say in Interlingue: I study sometimes!",
     [
      "Yo studia quelcvez!"
     ]
    ],
    [
     "Say in Interlingue: Dad drinks coffee every morning.",
     [
      "Papá trinca café omni matine."
     ]
    ],
    [
     "Say in Interlingue: Do they do that often?",
     [
      "Esque ili fa to sovente?"
     ]
    ],
    [
     "Say in Interlingue: She has always smoked.",
     [
      "Ella ha fumat sempre."
     ]
    ],
    [
     "Say in Interlingue: I say this every day.",
     [
      "Yo di to chascun die."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Morning routines",
   "lines": [
    [
     "A",
     "Il avigila se tost.",
     "He wakes up early."
    ],
    [
     "B",
     "Papá trinca café omni matine.",
     "Dad drinks coffee every morning."
    ],
    [
     "A",
     "Yo trinca aqua.",
     "I drink water."
    ],
    [
     "B",
     "Esque tu studia sovente?",
     "Do you study often?"
    ],
    [
     "A",
     "Yo studia quelcvez!",
     "I study sometimes!"
    ],
    [
     "B",
     "Yo studia chascun die.",
     "I study every day."
    ],
    [
     "A",
     "Tu tarda, quam sempre.",
     "You're late, as always."
    ]
   ],
   "qs": [
    {
     "q": "What does Dad drink every morning?",
     "a": [
      "Coffee"
     ]
    },
    {
     "q": "How often does A study?",
     "a": [
      "Sometimes"
     ]
    },
    {
     "q": "How often does B study?",
     "a": [
      "Every day"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your weekly routine and the habits of someone in your family: what they always, often, sometimes or every day do.",
   "sub": "A good answer uses at least three different frequency words, places sempre and sovente before the verb and ends with a routine phrase such as chascun die.",
   "use": [
    "sovente",
    "quelcvez",
    "chascun die"
   ],
   "model": [
    "Papá trinca café omni matine. Il avigila se tost. Yo trinca aqua. Yo studia francés chascun die, e quelcvez yo lee un libre. Mi sestra sovente porta long jupes. Yo sempre perdi in hockey.",
    "The model combines several frequency words and keeps sempre and sovente before the verb."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Povitá, solitá, pigresse: abstract nouns",
  "goal": "Recognise and use abstract nouns ending in -itá, -ion, -esse and -ie in general statements.",
  "can": [
   "I can read and use abstract nouns such as povitá, isolation, pigresse and intelligentie.",
   "I can make general statements about ideas, as in povitá ne es un vicie."
  ],
  "words": [
   [
    "povitá",
    "poverty",
    "n"
   ],
   [
    "solitá",
    "solitude",
    "n"
   ],
   [
    "isolation",
    "isolation",
    "n"
   ],
   [
    "pigresse",
    "laziness",
    "n"
   ],
   [
    "invention",
    "invention",
    "n"
   ],
   [
    "proprietá",
    "property",
    "n"
   ],
   [
    "furte",
    "theft",
    "n"
   ],
   [
    "emotion",
    "emotion",
    "n"
   ],
   [
    "vicie",
    "vice",
    "n"
   ],
   [
    "intelligentie",
    "intelligence",
    "n"
   ],
   [
    "timore",
    "fear",
    "n"
   ],
   [
    "homanité",
    "mankind",
    "n"
   ],
   [
    "evaluation",
    "estimate, evaluation",
    "n"
   ],
   [
    "vitalisa",
    "vitalizes",
    "v"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns and general statements",
   "summary": "Abstract nouns often end in -itá, -ion or -esse: Povitá ne es un vicie means Poverty is no vice.",
   "body": [
    "Many abstract nouns end in **-itá**: **povitá** (poverty), **solitá** (solitude), **proprietá** (property). The corpus also spells this ending **-ité**, as in **homanité** (mankind) and **majorité** (majority).",
    "Nouns in **-ion** name actions and ideas: **isolation**, **invention**, **emotion**, **evaluation**. Compare **Solitá vitalisa; isolation morta** (Solitude vitalizes; isolation kills).",
    "Other endings are **-esse** in **pigresse** (laziness) and **-ie** in **intelligentie** (intelligence) and **esperantie** (hope).",
    "In general statements an abstract noun can stand with or without **li**: **Povitá ne es un vicie** (Poverty is no vice) has no article, but **Li pigresse es li matre del invention** (Laziness is the mother of invention) and **Li proprietá es un furte** (Property is theft) use li.",
    "Abstract nouns can be chained with **de** and **del** (de + li): **li timore del ínconosset** (fear of the unknown)."
   ],
   "ex": [
    [
     "Povitá ne es un vicie.",
     "Poverty is no vice."
    ],
    [
     "Solitá vitalisa; isolation morta.",
     "Solitude vitalizes; isolation kills."
    ],
    [
     "Li pigresse es li matre del invention.",
     "Laziness is the mother of invention."
    ],
    [
     "Li proprietá es un furte.",
     "Property is theft."
    ],
    [
     "Furie es un emotion.",
     "Anger is an emotion."
    ],
    [
     "Li artificial intelligentie ne existe.",
     "There's no such thing as Artificial Intelligence."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: Poverty is no vice.",
     [
      "Povitá ne es un vicie."
     ]
    ],
    [
     "Say in Interlingue: Laziness is the mother of invention.",
     [
      "Li pigresse es li matre del invention."
     ]
    ],
    [
     "Say in Interlingue: Property is theft.",
     [
      "Li proprietá es un furte."
     ]
    ],
    [
     "Say in Interlingue: Anger is an emotion.",
     [
      "Furie es un emotion."
     ]
    ],
    [
     "Say in Interlingue: Solitude vitalizes; isolation kills.",
     [
      "Solitá vitalisa; isolation morta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Big ideas over dinner",
   "lines": [
    [
     "A",
     "Li pigresse es li matre del invention.",
     "Laziness is the mother of invention."
    ],
    [
     "B",
     "Yo posse apreciar to.",
     "I can appreciate that."
    ],
    [
     "A",
     "Povitá ne es un vicie.",
     "Poverty is no vice."
    ],
    [
     "B",
     "Solitá vitalisa; isolation morta.",
     "Solitude vitalizes; isolation kills."
    ],
    [
     "A",
     "Li artificial intelligentie ne existe.",
     "There's no such thing as Artificial Intelligence."
    ],
    [
     "B",
     "Vice flattada, da nos un honest e sinceri evaluation!",
     "Instead of flattery, give us an honest and sincere estimate!"
    ]
   ],
   "qs": [
    {
     "q": "According to A, what is the mother of invention?",
     "a": [
      "Laziness"
     ]
    },
    {
     "q": "What does B say isolation does?",
     "a": [
      "It kills",
      "Kills"
     ]
    }
   ]
  },
  "text": {
   "title": "Timore e solitá",
   "kind": "Opinion",
   "paras": [
    [
     "Li max old e max fort emotion de homanité es timore, e li max old e max fort specie de timore es li timore del ínconosset. Furie es anc un emotion.",
     "The oldest and strongest emotion of mankind is fear, and the oldest and strongest kind of fear is fear of the unknown. Anger is also an emotion."
    ],
    [
     "Ma solitá ne es isolation. Solitá vitalisa; isolation morta.",
     "But solitude is not isolation. Solitude vitalizes; isolation kills."
    ],
    [
     "Povitá ne es un vicie. Li pigresse es li matre del invention. Mem li max long die fini a un cert punctu.",
     "Poverty is no vice. Laziness is the mother of invention. Even the longest day ends at some point."
    ]
   ],
   "qs": [
    {
     "q": "What is the oldest and strongest emotion of mankind, according to the text?",
     "a": [
      "Fear"
     ]
    },
    {
     "q": "What does the writer say about solitude and isolation?",
     "a": [
      "Solitude vitalizes and isolation kills",
      "Solitude is not isolation"
     ]
    },
    {
     "q": "What is laziness the mother of?",
     "a": [
      "Invention"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Quo causa? Cause and effect",
  "goal": "Explain causes and effects with causa, causes, far plus an infinitive and permisse plus an infinitive.",
  "can": [
   "I can ask about causes with quo causa and name one cause with un del causes.",
   "I can say what made something happen with far or permisse plus an infinitive."
  ],
  "words": [
   [
    "causa",
    "causes",
    "v"
   ],
   [
    "causes",
    "causes",
    "n"
   ],
   [
    "cap-dolore",
    "headache",
    "n"
   ],
   [
    "hesitar",
    "to hesitate",
    "v"
   ],
   [
    "unit",
    "united",
    "v"
   ],
   [
    "popul",
    "people",
    "n"
   ],
   [
    "guerra",
    "war",
    "n"
   ],
   [
    "grel",
    "hail",
    "n"
   ],
   [
    "destructet",
    "destroyed",
    "v"
   ],
   [
    "recolte",
    "harvest",
    "n"
   ],
   [
    "permisse",
    "enable, allow",
    "v"
   ],
   [
    "diagnose",
    "diagnosis",
    "n"
   ],
   [
    "convalescer",
    "to recover",
    "v"
   ],
   [
    "incendie",
    "fire",
    "n"
   ]
  ],
  "grammar": {
   "title": "Expressing cause and effect",
   "summary": "Ask for a cause with causa: Quo causa un cap-dolore? means What causes a headache?",
   "body": [
    "The verb **causa** links a cause to its effect: **Quo causa un cap-dolore?** (What causes a headache?). The noun is **cause**, plural **causes**: **To esset un del causes** (That was one of the causes).",
    "Often the cause is simply the subject of an action verb: **Grel destructet li recolte** (Hail destroyed the harvest) and **Li guerra ha unit li popul** (The war united the people).",
    "To say that something made someone do something, use **far** plus an infinitive: **To ha fat me hesitar** (That made me hesitate). The person affected (**me**) comes between fat and the infinitive.",
    "**Permisse** plus an infinitive says what something makes possible: **Li ales de ti avie permisse it volar tre rapidmen** (This bird's large wings enable it to fly very fast).",
    "A result can also be stated as a gift: **To dat esperantie a me** (That gave me hope)."
   ],
   "ex": [
    [
     "Quo causa un cap-dolore?",
     "What causes a headache?"
    ],
    [
     "To esset un del causes.",
     "That was one of the causes."
    ],
    [
     "Grel destructet li recolte.",
     "Hail destroyed the harvest."
    ],
    [
     "Li guerra ha unit li popul.",
     "The war united the people."
    ],
    [
     "To ha fat me hesitar.",
     "That made me hesitate."
    ],
    [
     "Li ales de ti avie permisse it volar tre rapidmen.",
     "This bird's large wings enable it to fly very fast."
    ]
   ],
   "drills": [
    [
     "Say in Interlingue: What causes a headache?",
     [
      "Quo causa un cap-dolore?"
     ]
    ],
    [
     "Say in Interlingue: That was one of the causes.",
     [
      "To esset un del causes."
     ]
    ],
    [
     "Say in Interlingue: Hail destroyed the harvest.",
     [
      "Grel destructet li recolte."
     ]
    ],
    [
     "Say in Interlingue: The war united the people.",
     [
      "Li guerra ha unit li popul."
     ]
    ],
    [
     "Say in Interlingue: That made me hesitate.",
     [
      "To ha fat me hesitar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the doctor's",
   "lines": [
    [
     "A",
     "Mi panse dole.",
     "My stomach hurts."
    ],
    [
     "B",
     "Quel es li diagnose?",
     "What is the diagnosis?"
    ],
    [
     "A",
     "Yo manjat til satietá.",
     "I ate until I was full."
    ],
    [
     "B",
     "To esset un del causes.",
     "That was one of the causes."
    ],
    [
     "A",
     "Pro quo yo es tant fatigat?",
     "Why am I so tired?"
    ],
    [
     "B",
     "Tu deve har reposat in hem.",
     "You should've rested at home."
    ],
    [
     "A",
     "To ha fat me hesitar.",
     "That made me hesitate."
    ],
    [
     "B",
     "Tu posse convalescer.",
     "You can recover."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with A?",
     "a": [
      "A's stomach hurts",
      "Stomach ache"
     ]
    },
    {
     "q": "What should A have done?",
     "a": [
      "Rested at home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report on a difficult year in a village: explain what caused the problems and what effects they had on the people.",
   "sub": "A good answer names at least two causes, uses causes or causa and includes one sentence where a cause is the subject of an action verb.",
   "use": [
    "causes",
    "grel",
    "popul"
   ],
   "model": [
    "Yer grel destructet li recolte. To esset un del causes de nor problema. Li popul es tre fatigat. Ma li guerra ha unit li popul, e to dat esperantie a me. Yo pensa que noi posse convalescer.",
    "The model links causes and effects across sentences and ends with a hopeful conclusion."
   ]
  }
 }
]);
