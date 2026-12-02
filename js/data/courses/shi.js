import { makeCourse } from './_make.js';
import { advBlock } from './_adv.js';

// Tachelhit A1–A2 foundation course: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs)
// from the language's licensed corpora; every target-language string attested by scripts/curriculum/attest.mjs (96% of its sentences are quoted verbatim from the corpora, the rest composed from attested words).
// Model-assisted authoring; awaiting native-speaker review.
const b = advBlock('shi', 1, [
 {
  "level": "A1",
  "title": "Hello and names",
  "goal": "Greet someone, ask their name and say goodbye.",
  "can": [
   "Use Azul to greet someone.",
   "Ask Ma ism nnm? and recognise ism.",
   "Close an exchange with Ard daɣ nmmẓṛa."
  ],
  "words": [
   [
    "Azul",
    "hello",
    "phrase"
   ],
   [
    "ism",
    "name",
    "n"
   ],
   [
    "nnm",
    "your, in the name question",
    "particle"
   ],
   [
    "Ini",
    "say",
    "v"
   ],
   [
    "nns",
    "his, in the name example",
    "particle"
   ],
   [
    "daɣ",
    "again",
    "adv"
   ],
   [
    "Tanmmirt",
    "thank you",
    "phrase"
   ],
   [
    "Waxxa",
    "got it",
    "phrase"
   ],
   [
    "Sawl",
    "talk",
    "v"
   ],
   [
    "Ard daɣ nmmẓṛa",
    "see you then",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "A name followed by its possessor",
   "summary": "Ma ism nnm? means “What is your name?”",
   "body": [
    "Start with **Azul**, as in **Azul, tifrxin.** (Hello, girls). For a name, learn the complete question **Ma ism nnm?** (What is your name?).",
    "In **Ma ism nnm?**, **ism** means name and **nnm** identifies whose name is meant. In **Ini ism nns.** (Say his name), **nns** follows the same noun. Learn these two attested combinations without changing their endings.",
    "The order in **ism nnm** and **ism nns** puts the possessor after the noun, consistent with the documented WALS Noun-Genitive feature. To finish an introduction, use the separate fixed expression **Ard daɣ nmmẓṛa.** (See you then)."
   ],
   "ex": [
    [
     "Ma ism nnm?",
     "What is your name?"
    ],
    [
     "Ini ism nns.",
     "Say his name."
    ],
    [
     "Sawl!",
     "Talk!"
    ],
    [
     "Waxxa!",
     "Got it!"
    ],
    [
     "Tanmmirt nnk, yuda iy.",
     "Thank you, I've had enough."
    ],
    [
     "Ard daɣ nmmẓṛa.",
     "See you then."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: What is your name?",
     [
      "Ma ism nnm?"
     ]
    ],
    [
     "Say in Tachelhit: Say his name.",
     [
      "Ini ism nns."
     ]
    ],
    [
     "Say in Tachelhit: Talk!",
     [
      "Sawl!"
     ]
    ],
    [
     "Say in Tachelhit: Got it!",
     [
      "Waxxa!"
     ]
    ],
    [
     "Say in Tachelhit: Thank you, I've had enough.",
     [
      "Tanmmirt nnk, yuda iy."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A first introduction",
   "lines": [
    [
     "A",
     "Azul.",
     "Hello."
    ],
    [
     "B",
     "Azul.",
     "Hello."
    ],
    [
     "A",
     "Ma ism nnm?",
     "What is your name?"
    ],
    [
     "B",
     "Ṭum.",
     "Tom."
    ],
    [
     "A",
     "Waxxa!",
     "Got it!"
    ],
    [
     "B",
     "Ard daɣ nmmẓṛa.",
     "See you then."
    ]
   ],
   "qs": [
    {
     "q": "What name is given?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does the final line do?",
     "a": [
      "Says goodbye"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "People around you",
  "goal": "Identify a person and recognise simple information about people.",
  "can": [
   "Ask Man argaz? to identify a man.",
   "Recognise Tga tafṛansist.",
   "Understand Issn Ṭum. as knowing Tom."
  ],
  "words": [
   [
    "argaz",
    "man",
    "n"
   ],
   [
    "Man",
    "which, before argaz",
    "phrase"
   ],
   [
    "Tga",
    "she is, in the French example",
    "v"
   ],
   [
    "tafṛansist",
    "French, describing a woman",
    "adj"
   ],
   [
    "Issn",
    "he knows",
    "v"
   ],
   [
    "iyi",
    "me, in the knowing example",
    "particle"
   ],
   [
    "mliḥ",
    "well",
    "adv"
   ],
   [
    "Manik",
    "how",
    "adv"
   ],
   [
    "Mari",
    "Mary",
    "n"
   ],
   [
    "Ṭum",
    "Tom",
    "n"
   ]
  ],
  "grammar": {
   "title": "Recognising whole person descriptions",
   "summary": "Tga tafṛansist. means “She is French.”",
   "body": [
    "Use **Tga tafṛansist.** (She is French) as a complete description. The supplied sentence supports this particular form; it does not provide a full set of nationality endings.",
    "**Manik tga Mari?** means How is Mary? Compare its **tga** with **Tga tafṛansist.** Keep the complete question intact when asking about Mary.",
    "People can also be named with an action: **Issn Ṭum.** means He knows Tom, while **Ṭum issn iyi mliḥ.** means Tom knows me pretty well. The different placements of **Ṭum** show why position alone is not enough to identify its role; WALS documents no dominant basic word order."
   ],
   "ex": [
    [
     "Man argaz?",
     "Which man?"
    ],
    [
     "Tga tafṛansist.",
     "She is French."
    ],
    [
     "Manik tga Mari?",
     "How is Mary?"
    ],
    [
     "Issn Ṭum.",
     "He knows Tom."
    ],
    [
     "Ṭum issn iyi mliḥ.",
     "Tom knows me pretty well."
    ],
    [
     "Iga Ṭum amdus.",
     "Tom's healthy."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: Which man?",
     [
      "Man argaz?"
     ]
    ],
    [
     "Say in Tachelhit: She is French.",
     [
      "Tga tafṛansist."
     ]
    ],
    [
     "Say in Tachelhit: How is Mary?",
     [
      "Manik tga Mari?"
     ]
    ],
    [
     "Say in Tachelhit: He knows Tom.",
     [
      "Issn Ṭum."
     ]
    ],
    [
     "Say in Tachelhit: Tom knows me pretty well.",
     [
      "Ṭum issn iyi mliḥ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Identifying Tom",
   "lines": [
    [
     "A",
     "Man argaz?",
     "Which man?"
    ],
    [
     "B",
     "Ṭum.",
     "Tom."
    ],
    [
     "A",
     "Iga Ṭum amdus.",
     "Tom's healthy."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Ṭum issn iyi mliḥ.",
     "Tom knows me pretty well."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ]
   ],
   "qs": [
    {
     "q": "Who knows the speaker well?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "How is Tom described?",
     "a": [
      "Healthy"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Food and drink",
  "goal": "Request a drink or food and recognise a polite offer.",
  "can": [
   "Say Riɣ lqhwa. to ask for coffee.",
   "Order with Islman, ɛafak.",
   "Recognise I ṛbbi su atay. as a polite request."
  ],
  "words": [
   [
    "Riɣ",
    "I want",
    "v"
   ],
   [
    "lqhwa",
    "coffee",
    "n"
   ],
   [
    "Islman",
    "fish",
    "n"
   ],
   [
    "ɛafak",
    "please",
    "phrase"
   ],
   [
    "su",
    "drink",
    "v"
   ],
   [
    "atay",
    "tea",
    "n"
   ],
   [
    "imnsi",
    "dinner",
    "n"
   ],
   [
    "Rnu",
    "add",
    "v"
   ],
   [
    "tifiyi",
    "meat",
    "n"
   ],
   [
    "sskkʷar",
    "sugar",
    "n"
   ]
  ],
  "grammar": {
   "title": "Short requests and politeness",
   "summary": "Islman, ɛafak. means “Fish, please.”",
   "body": [
    "A food request can be very short: **Islman, ɛafak.** means Fish, please. **ɛafak** supplies the politeness in this attested request.",
    "**Su!** means Drink! The longer **I ṛbbi su atay.** means Please drink tea. The same attested **su** occurs with the drink **atay**; learn the polite expression as a whole.",
    "Another direct request is **Rnu tifiyi.** (Add meat). These are examples of requests addressed to another person; WALS documents singular and plural second-person imperatives, but these examples alone do not supply a full imperative paradigm."
   ],
   "ex": [
    [
     "Riɣ lqhwa.",
     "I want coffee."
    ],
    [
     "Islman, ɛafak.",
     "Fish, please."
    ],
    [
     "I ṛbbi su atay.",
     "Please drink tea."
    ],
    [
     "Rnu tifiyi.",
     "Add meat."
    ],
    [
     "Is trit sskkʷar?",
     "Do you want sugar?"
    ],
    [
     "Ar ukan ttqqlɣ s imnsi.",
     "I'm waiting for dinner."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: I want coffee.",
     [
      "Riɣ lqhwa."
     ]
    ],
    [
     "Say in Tachelhit: Fish, please.",
     [
      "Islman, ɛafak."
     ]
    ],
    [
     "Say in Tachelhit: Please drink tea.",
     [
      "I ṛbbi su atay."
     ]
    ],
    [
     "Say in Tachelhit: Add meat.",
     [
      "Rnu tifiyi."
     ]
    ],
    [
     "Say in Tachelhit: Do you want sugar?",
     [
      "Is trit sskkʷar?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the table",
   "lines": [
    [
     "A",
     "Riɣ lqhwa.",
     "I want coffee."
    ],
    [
     "B",
     "Is trit sskkʷar?",
     "Do you want sugar?"
    ],
    [
     "A",
     "Yah.",
     "Yes."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Islman, ɛafak.",
     "Fish, please."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Rnu tifiyi.",
     "Add meat."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ]
   ],
   "qs": [
    {
     "q": "What drink is requested?",
     "a": [
      "Coffee"
     ]
    },
    {
     "q": "Does the speaker want sugar?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Finding your way",
  "goal": "Ask where something is and recognise here, there and distance.",
  "can": [
   "Ask Manza tt? about a location.",
   "Recognise Llan ɣid.",
   "Ask Is yaggug? about distance."
  ],
  "words": [
   [
    "Manza",
    "where is, in Manza tt?",
    "phrase"
   ],
   [
    "tt",
    "it, in the location question",
    "particle"
   ],
   [
    "Llan",
    "they are",
    "v"
   ],
   [
    "ɣid",
    "here",
    "adv"
   ],
   [
    "Mani",
    "where",
    "adv"
   ],
   [
    "ɣ",
    "in, at",
    "prep"
   ],
   [
    "lliɣ",
    "I am",
    "v"
   ],
   [
    "ɣinn",
    "there",
    "adv"
   ],
   [
    "Ftu",
    "go",
    "v"
   ],
   [
    "yaggug",
    "far, in the distance question",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Location expressions",
   "summary": "Llan ɣid. means “They are here.”",
   "body": [
    "In **Llan ɣid.** (They are here), **ɣid** identifies the location. Learn **ɣid** alongside **ɣinn**, which occurs in **Yucka nn Ṭum s ɣinn.** (Tom is going there).",
    "**Mani ɣ lliɣ?** means Where am I? Keep this attested question together: **ɣ** is the in/at word in the supplied core vocabulary, but the complete expression is translated as Where am I?",
    "For an object, the supplied question is **Manza tt?** (Where is it?). For distance, it is **Is yaggug?** (Is it far?). Use these as distinct fixed questions rather than swapping their words."
   ],
   "ex": [
    [
     "Llan ɣid.",
     "They are here."
    ],
    [
     "Mani ɣ lliɣ?",
     "Where am I?"
    ],
    [
     "Manza tt?",
     "Where is it?"
    ],
    [
     "Is yaggug?",
     "Is it far?"
    ],
    [
     "Yucka nn Ṭum s ɣinn.",
     "Tom is going there."
    ],
    [
     "Ftu af t.",
     "Go find him."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: They are here.",
     [
      "Llan ɣid."
     ]
    ],
    [
     "Say in Tachelhit: Where am I?",
     [
      "Mani ɣ lliɣ?"
     ]
    ],
    [
     "Say in Tachelhit: Where is it?",
     [
      "Manza tt?"
     ]
    ],
    [
     "Say in Tachelhit: Is it far?",
     [
      "Is yaggug?"
     ]
    ],
    [
     "Say in Tachelhit: Tom is going there.",
     [
      "Yucka nn Ṭum s ɣinn."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking the location",
   "lines": [
    [
     "A",
     "Mani ɣ lliɣ?",
     "Where am I?"
    ],
    [
     "B",
     "Ɣ tsdlist.",
     "At the library."
    ],
    [
     "A",
     "Waxxa!",
     "Got it!"
    ],
    [
     "B",
     "Llan ɣid.",
     "They are here."
    ],
    [
     "A",
     "Is yaggug?",
     "Is it far?"
    ],
    [
     "B",
     "Uhu.",
     "No."
    ],
    [
     "A",
     "Waxxa!",
     "Got it!"
    ],
    [
     "B",
     "Ftu af t.",
     "Go find him."
    ]
   ],
   "qs": [
    {
     "q": "Where is the first speaker?",
     "a": [
      "At the library"
     ]
    },
    {
     "q": "Is the destination far?",
     "a": [
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Wants and needs",
  "goal": "Say what you want and what your group needs.",
  "can": [
   "Use Nusr mayad. for a shared need.",
   "Contrast Riɣ mayann. with Nusr mayad.",
   "Recognise Nra tt. as a group wanting something."
  ],
  "words": [
   [
    "Nusr",
    "we need",
    "v"
   ],
   [
    "mayad",
    "this",
    "phrase"
   ],
   [
    "mayann",
    "that",
    "phrase"
   ],
   [
    "Nra",
    "we want",
    "v"
   ],
   [
    "Nssn",
    "we know",
    "v"
   ],
   [
    "Aynna tramt",
    "whatever you like",
    "phrase"
   ],
   [
    "kra",
    "some, something",
    "phrase"
   ],
   [
    "yan",
    "one, a",
    "phrase"
   ],
   [
    "n",
    "of",
    "prep"
   ],
   [
    "t",
    "it, in Nusr t",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Attested want and need frames",
   "summary": "Nusr mayad. means “We need this.”",
   "body": [
    "Compare **Riɣ mayann.** (I want that) with **Nusr mayad.** (We need this). These examples give you two ready-made statements; **mayann** points to that and **mayad** to this.",
    "**Nra tt.** means We want it. **Nusr t.** means We need it. Learn the complete combinations shown here instead of trying to infer all the possible object-pronoun forms.",
    "A need can name a person rather than an object: **Nusr kra n yan.** means We need somebody. For your own need to know, the attested expression is **Riɣ ad ssnɣ.** (I need to know)."
   ],
   "ex": [
    [
     "Nusr mayad.",
     "We need this."
    ],
    [
     "Riɣ mayann.",
     "I want that."
    ],
    [
     "Nra tt.",
     "We want it."
    ],
    [
     "Nssn mayann.",
     "We know that."
    ],
    [
     "Nusr kra n yan.",
     "We need somebody."
    ],
    [
     "Riɣ ad ssnɣ.",
     "I need to know."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: We need this.",
     [
      "Nusr mayad."
     ]
    ],
    [
     "Say in Tachelhit: I want that.",
     [
      "Riɣ mayann."
     ]
    ],
    [
     "Say in Tachelhit: We want it.",
     [
      "Nra tt."
     ]
    ],
    [
     "Say in Tachelhit: We know that.",
     [
      "Nssn mayann."
     ]
    ],
    [
     "Say in Tachelhit: We need somebody.",
     [
      "Nusr kra n yan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Choosing what is needed",
   "lines": [
    [
     "A",
     "Nusr mayad.",
     "We need this."
    ],
    [
     "B",
     "Is d ɣayad ad tramt?",
     "Is this what you want?"
    ],
    [
     "A",
     "Nra tt.",
     "We want it."
    ],
    [
     "B",
     "Nusr t.",
     "We need it."
    ],
    [
     "A",
     "Riɣ mayann.",
     "I want that."
    ],
    [
     "B",
     "Aynna tramt.",
     "Whatever you like."
    ],
    [
     "A",
     "Nusr kra n yan.",
     "We need somebody."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ]
   ],
   "qs": [
    {
     "q": "What does the group need first?",
     "a": [
      "This"
     ]
    },
    {
     "q": "Who is needed at the end?",
     "a": [
      "Somebody"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Yes and no",
  "goal": "Give a clear yes or no and recognise two negative statements.",
  "can": [
   "Choose yah or uhu.",
   "Recognise Ur jju cciɣ.",
   "Identify Is at the start of the supplied yes/no questions."
  ],
  "words": [
   [
    "yah",
    "yes",
    "phrase"
   ],
   [
    "uhu",
    "no",
    "phrase"
   ],
   [
    "nɣ",
    "or",
    "conj"
   ],
   [
    "Inna",
    "he said",
    "v"
   ],
   [
    "issumk",
    "means, in the no example",
    "v"
   ],
   [
    "Ur",
    "negative word in the examples",
    "particle"
   ],
   [
    "jju",
    "ever, in the negative examples",
    "adv"
   ],
   [
    "cciɣ",
    "I eat, in the negative example",
    "v"
   ],
   [
    "skrksɣ",
    "I lie, in the negative example",
    "v"
   ],
   [
    "Is",
    "question marker in the examples",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Recognising negative statements",
   "summary": "Ur jju skrksɣ. means “I never lie.”",
   "body": [
    "The answer words are visible together in **Yah nɣ d uhu?** (Yes or no?). **Inna uhu.** means He said no, and **Uhu issumk uhu.** means No means no.",
    "In **Ur jju cciɣ.** (I never eat) and **Ur jju skrksɣ.** (I never lie), the repeated opening **Ur jju** corresponds to never. Learn these as complete negative statements.",
    "Both examples place **Ur** before the verb. This illustrates one attested negative pattern; WALS documents variation between negative words and affixes, so these examples do not establish a single rule for every negative sentence."
   ],
   "ex": [
    [
     "Yah nɣ d uhu?",
     "Yes or no?"
    ],
    [
     "Inna uhu.",
     "He said no."
    ],
    [
     "Uhu issumk uhu.",
     "No means no."
    ],
    [
     "Ur jju cciɣ.",
     "I never eat."
    ],
    [
     "Ur jju skrksɣ.",
     "I never lie."
    ],
    [
     "Is d kyyi aya?",
     "Is it you?"
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: Yes or no?",
     [
      "Yah nɣ d uhu?"
     ]
    ],
    [
     "Say in Tachelhit: He said no.",
     [
      "Inna uhu."
     ]
    ],
    [
     "Say in Tachelhit: No means no.",
     [
      "Uhu issumk uhu."
     ]
    ],
    [
     "Say in Tachelhit: I never eat.",
     [
      "Ur jju cciɣ."
     ]
    ],
    [
     "Say in Tachelhit: I never lie.",
     [
      "Ur jju skrksɣ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Confirming a choice",
   "lines": [
    [
     "A",
     "Is d kyyi aya?",
     "Is it you?"
    ],
    [
     "B",
     "Yah.",
     "Yes."
    ],
    [
     "A",
     "Is tga tamaynut?",
     "Is it new?"
    ],
    [
     "B",
     "Yah.",
     "Yes."
    ],
    [
     "A",
     "Is yaggug?",
     "Is it far?"
    ],
    [
     "B",
     "Uhu.",
     "No."
    ],
    [
     "A",
     "Yah nɣ d uhu?",
     "Yes or no?"
    ],
    [
     "B",
     "Uhu issumk uhu.",
     "No means no."
    ]
   ],
   "qs": [
    {
     "q": "Is the item new?",
     "a": [
      "Yes"
     ]
    },
    {
     "q": "What is the final answer about distance?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word English learning journal about a short conversation in which you confirm who someone is and whether an item is new or far away. Include four to six short Tachelhit sentences quoted from this unit or earlier units. Explain in English what each quotation contributes. End by describing the difference between a no answer and a statement containing never. The word target applies to the whole journal, including your English explanation.",
   "sub": "Use the supplied forms accurately, explain yes and no clearly, and keep the Tachelhit quotations short.",
   "use": [
    "yah",
    "uhu",
    "Ur"
   ],
   "model": [
    "Is tga tamaynut? Is yaggug? Yah nɣ d uhu? Inna uhu. Uhu issumk uhu. Ur jju skrksɣ.",
    "The short Tachelhit model gives clear answers and a separate negative statement; expand the journal with English explanation."
   ]
  }
 },
 {
  "level": "A2",
  "title": "What happened",
  "goal": "Recognise short reports of completed events and respond to them.",
  "can": [
   "Report seeing with Nẓṛa t.",
   "Recognise Ftan yad. as an already completed departure.",
   "Use Nniɣ mayann. to report what you said."
  ],
  "words": [
   [
    "Ẓṛiɣ",
    "I saw",
    "v"
   ],
   [
    "Nẓṛa",
    "we saw",
    "v"
   ],
   [
    "Nniɣ",
    "I said",
    "v"
   ],
   [
    "Ssnɣ",
    "I knew, in the supplied past example",
    "v"
   ],
   [
    "yadlli",
    "past-time word in Ssnɣ tt yadlli",
    "adv"
   ],
   [
    "Ftan",
    "they left",
    "v"
   ],
   [
    "yad",
    "already, in the departure example",
    "adv"
   ],
   [
    "Tswit",
    "you drank",
    "v"
   ],
   [
    "Kʷtiɣ",
    "I remember",
    "v"
   ],
   [
    "tnna",
    "she said",
    "v"
   ]
  ],
  "grammar": {
   "title": "Learning completed-event forms",
   "summary": "Nẓṛa t. means “We saw it.”",
   "body": [
    "The supplied past examples include **Ẓṛiɣ tt.** (I saw it) and **Nẓṛa t.** (We saw it). Learn each complete form with its English meaning; these two examples do not justify inventing other person forms.",
    "**Ftan yad.** means They already left. Here **yad** contributes already. **Ssnɣ tt yadlli.** is supplied as I knew it; keep **yadlli** in this attested past expression.",
    "**Nniɣ mayann.** (I said so) reports an earlier statement, while **Is tt tnna?** asks Did she say it? These show two attested forms connected with saying; they are vocabulary to recognise before attempting a wider tense pattern."
   ],
   "ex": [
    [
     "Ẓṛiɣ tt.",
     "I saw it."
    ],
    [
     "Nẓṛa t.",
     "We saw it."
    ],
    [
     "Nniɣ mayann.",
     "I said so."
    ],
    [
     "Ssnɣ tt yadlli.",
     "I knew it."
    ],
    [
     "Ftan yad.",
     "They already left."
    ],
    [
     "Tswit.",
     "You drank."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: I saw it.",
     [
      "Ẓṛiɣ tt."
     ]
    ],
    [
     "Say in Tachelhit: We saw it.",
     [
      "Nẓṛa t."
     ]
    ],
    [
     "Say in Tachelhit: I said so.",
     [
      "Nniɣ mayann."
     ]
    ],
    [
     "Say in Tachelhit: I knew it.",
     [
      "Ssnɣ tt yadlli."
     ]
    ],
    [
     "Say in Tachelhit: They already left.",
     [
      "Ftan yad."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Remembering a departure",
   "lines": [
    [
     "A",
     "Ftan yad.",
     "They already left."
    ],
    [
     "B",
     "Kʷtiɣ.",
     "I remember."
    ],
    [
     "A",
     "Is tt tnna?",
     "Did she say it?"
    ],
    [
     "B",
     "Yah.",
     "Yes."
    ],
    [
     "A",
     "Ssnɣ tt yadlli.",
     "I knew it."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Nniɣ mayann.",
     "I said so."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ]
   ],
   "qs": [
    {
     "q": "What had the people already done?",
     "a": [
      "Left"
     ]
    },
    {
     "q": "Did she say it?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Tomorrow and plans",
  "goal": "State a simple future intention and recognise someone else’s plan.",
  "can": [
   "Say Rad swuriɣ. about work.",
   "Say Rad lmdɣ. about learning.",
   "Recognise azkka in a travel plan."
  ],
  "words": [
   [
    "Rad",
    "future marker in the examples",
    "particle"
   ],
   [
    "armɣ",
    "I try, after rad",
    "v"
   ],
   [
    "iẓṛ",
    "he sees, after rad",
    "v"
   ],
   [
    "swuriɣ",
    "I work, after rad",
    "v"
   ],
   [
    "tcct",
    "you eat, after rad",
    "v"
   ],
   [
    "lmdɣ",
    "I learn, after rad",
    "v"
   ],
   [
    "izzigz",
    "he walks, after rad",
    "v"
   ],
   [
    "azkka",
    "tomorrow",
    "adv"
   ],
   [
    "gliɣ",
    "I drive, in the future travel example",
    "v"
   ],
   [
    "Baris",
    "Paris",
    "n"
   ]
  ],
  "grammar": {
   "title": "Future statements with rad",
   "summary": "Rad lmdɣ. means “I will learn.”",
   "body": [
    "Compare **Rad swuriɣ.** (I will work) and **Rad lmdɣ.** (I will learn). Both put **Rad** before the supplied verb form to express a future action.",
    "The same opening occurs in **Rad tcct.** (You will eat) and **Rad izzigz.** (He will walk). Keep the attested verb forms: the examples do not license replacing their endings by guesswork.",
    "A fuller plan is **Rad gliɣ tihirit inu s Baris azkka.** (I am driving to Paris tomorrow). The final **azkka** supplies tomorrow; **Rad armɣ.** (I will try) is a shorter intention with the same future opening."
   ],
   "ex": [
    [
     "Rad swuriɣ.",
     "I will work."
    ],
    [
     "Rad lmdɣ.",
     "I will learn."
    ],
    [
     "Rad armɣ.",
     "I will try."
    ],
    [
     "Rad tcct.",
     "You will eat."
    ],
    [
     "Rad izzigz.",
     "He will walk."
    ],
    [
     "Rad gliɣ tihirit inu s Baris azkka.",
     "I'm driving to Paris tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: I will work.",
     [
      "Rad swuriɣ."
     ]
    ],
    [
     "Say in Tachelhit: I will learn.",
     [
      "Rad lmdɣ."
     ]
    ],
    [
     "Say in Tachelhit: I will try.",
     [
      "Rad armɣ."
     ]
    ],
    [
     "Say in Tachelhit: You will eat.",
     [
      "Rad tcct."
     ]
    ],
    [
     "Say in Tachelhit: He will walk.",
     [
      "Rad izzigz."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sharing plans",
   "lines": [
    [
     "A",
     "Rad gliɣ tihirit inu s Baris azkka.",
     "I'm driving to Paris tomorrow."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Rad swuriɣ.",
     "I will work."
    ],
    [
     "B",
     "Rad lmdɣ.",
     "I will learn."
    ],
    [
     "A",
     "Rad armɣ.",
     "I will try."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Rad iẓṛ.",
     "He will see."
    ],
    [
     "B",
     "Ard daɣ nmmẓṛa.",
     "See you then."
    ]
   ],
   "qs": [
    {
     "q": "Where will one speaker drive?",
     "a": [
      "Paris"
     ]
    },
    {
     "q": "When is the drive planned?",
     "a": [
      "Tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "At home",
  "goal": "Recognise household locations and simple requests involving belongings.",
  "can": [
   "Recognise Ɣ unwal. as a household location.",
   "Understand Kcm s tgmmi.",
   "Identify tasarut inu and aqrab inu as belongings."
  ],
  "words": [
   [
    "unwal",
    "kitchen, after ɣ",
    "n"
   ],
   [
    "tsdlist",
    "library, after ɣ",
    "n"
   ],
   [
    "Kcm",
    "go in",
    "v"
   ],
   [
    "tgmmi",
    "house, in the supplied location expressions",
    "n"
   ],
   [
    "Amẓ",
    "take, hold",
    "v"
   ],
   [
    "tasarut",
    "key",
    "n"
   ],
   [
    "inu",
    "my",
    "particle"
   ],
   [
    "aqrab",
    "bag",
    "n"
   ],
   [
    "taggurt",
    "door",
    "n"
   ],
   [
    "Tṛẓm",
    "she opened",
    "v"
   ]
  ],
  "grammar": {
   "title": "Noun forms in location phrases",
   "summary": "Kcm s tgmmi. means “Go in the house.”",
   "body": [
    "The core word for house is **tigmmi**, but the attested instruction is **Kcm s tgmmi.** (Go in the house). Use the form **tgmmi** in this learned expression; do not replace it with the dictionary form.",
    "The supplied location answers are **Ɣ unwal.** (In the kitchen) and **Ɣ tsdlist.** (At the library). WALS documents case prefixes, but these short examples only support learning the actual noun forms shown, not a general rule for making new ones.",
    "Compare **Ur lliɣ ɣilad ɣ tgmmi.** (I am not at home now) with **Kcm s tgmmi.** Both contain **tgmmi**, while the surrounding words distinguish being at home from going into the house."
   ],
   "ex": [
    [
     "Ɣ unwal.",
     "In the kitchen."
    ],
    [
     "Ɣ tsdlist.",
     "At the library."
    ],
    [
     "Kcm s tgmmi.",
     "Go in the house."
    ],
    [
     "Amẓ tasarut inu.",
     "Take my key."
    ],
    [
     "Amẓ aqrab inu.",
     "Hold my bag."
    ],
    [
     "Tṛẓm aɣ taggurt.",
     "She opened the door for us."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: In the kitchen.",
     [
      "Ɣ unwal."
     ]
    ],
    [
     "Say in Tachelhit: At the library.",
     [
      "Ɣ tsdlist."
     ]
    ],
    [
     "Say in Tachelhit: Go in the house.",
     [
      "Kcm s tgmmi."
     ]
    ],
    [
     "Say in Tachelhit: Take my key.",
     [
      "Amẓ tasarut inu."
     ]
    ],
    [
     "Say in Tachelhit: Hold my bag.",
     [
      "Amẓ aqrab inu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Coming inside",
   "lines": [
    [
     "A",
     "Kcm s tgmmi.",
     "Go in the house."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Amẓ tasarut inu.",
     "Take my key."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Amẓ aqrab inu.",
     "Hold my bag."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Tṛẓm aɣ taggurt.",
     "She opened the door for us."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ]
   ],
   "qs": [
    {
     "q": "Which belongings are mentioned?",
     "a": [
      "A key and a bag"
     ]
    },
    {
     "q": "What did she open?",
     "a": [
      "The door"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Making arrangements",
  "goal": "Respond to an invitation and recognise permission to come or wait.",
  "can": [
   "Ask Is rad d tack? about someone coming.",
   "Recognise Tẓḍaṛt ad d tackt askka.",
   "Offer to wait with Ẓḍaṛɣ ad qqlɣ."
  ],
  "words": [
   [
    "tack",
    "she comes, in the future question",
    "v"
   ],
   [
    "Tẓḍaṛt",
    "you can, in the examples",
    "v"
   ],
   [
    "tackt",
    "you come, after ad d",
    "v"
   ],
   [
    "askka",
    "tomorrow",
    "adv"
   ],
   [
    "Ẓḍaṛɣ",
    "I can",
    "v"
   ],
   [
    "ad",
    "linking particle in the ability examples",
    "particle"
   ],
   [
    "qqlɣ",
    "I wait, after ad",
    "v"
   ],
   [
    "awsɣ",
    "I help, after ad",
    "v"
   ],
   [
    "ɣamaɣ",
    "I stay, after ad",
    "v"
   ],
   [
    "Illa fllak",
    "you should, in the coming example",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Ability and permission with ad",
   "summary": "Ẓḍaṛɣ ad qqlɣ. means “I can wait.”",
   "body": [
    "Compare **Ẓḍaṛɣ ad qqlɣ.** (I can wait) and **Ẓḍaṛɣ ad awsɣ.** (I can help). The opening **Ẓḍaṛɣ ad** is shared by these two statements of ability.",
    "**Ẓḍaṛɣ ad ɣamaɣ.** means I can stay. Learn **qqlɣ**, **awsɣ** and **ɣamaɣ** in the attested frame rather than trying to create further verb forms.",
    "**Tẓḍaṛt ad d tackt askka.** means You may come tomorrow. This supplied sentence uses an ability expression for permission. The different **Tẓḍaṛt** and **tackt** belong to this you-addressed example."
   ],
   "ex": [
    [
     "Ẓḍaṛɣ ad qqlɣ.",
     "I can wait."
    ],
    [
     "Ẓḍaṛɣ ad awsɣ.",
     "I can help."
    ],
    [
     "Ẓḍaṛɣ ad ɣamaɣ.",
     "I can stay."
    ],
    [
     "Tẓḍaṛt ad d tackt askka.",
     "You may come tomorrow."
    ],
    [
     "Is rad d tack?",
     "Will she come?"
    ],
    [
     "Illa fllak ad d tackt.",
     "You should come."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: I can wait.",
     [
      "Ẓḍaṛɣ ad qqlɣ."
     ]
    ],
    [
     "Say in Tachelhit: I can help.",
     [
      "Ẓḍaṛɣ ad awsɣ."
     ]
    ],
    [
     "Say in Tachelhit: I can stay.",
     [
      "Ẓḍaṛɣ ad ɣamaɣ."
     ]
    ],
    [
     "Say in Tachelhit: You may come tomorrow.",
     [
      "Tẓḍaṛt ad d tackt askka."
     ]
    ],
    [
     "Say in Tachelhit: Will she come?",
     [
      "Is rad d tack?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An invitation for tomorrow",
   "lines": [
    [
     "A",
     "Tẓḍaṛt ad d tackt askka.",
     "You may come tomorrow."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Illa fllak ad d tackt.",
     "You should come."
    ],
    [
     "B",
     "Ẓḍaṛɣ ad ɣamaɣ.",
     "I can stay."
    ],
    [
     "A",
     "Is rad d tack?",
     "Will she come?"
    ],
    [
     "B",
     "Yah.",
     "Yes."
    ],
    [
     "A",
     "Ẓḍaṛɣ ad qqlɣ.",
     "I can wait."
    ],
    [
     "B",
     "Ard daɣ nmmẓṛa.",
     "See you then."
    ]
   ],
   "qs": [
    {
     "q": "When may the visitor come?",
     "a": [
      "Tomorrow"
     ]
    },
    {
     "q": "What can the second speaker do at the end?",
     "a": [
      "Wait"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "More and better",
  "goal": "Ask for more and recognise simple comparisons of quantity or quality.",
  "can": [
   "Ask Ml iyi uggar.",
   "Recognise Rant uggar.",
   "Understand Af tiguriwin yufn."
  ],
  "words": [
   [
    "Ml",
    "show",
    "v"
   ],
   [
    "uggar",
    "more",
    "adv"
   ],
   [
    "aɣ",
    "us, in the showing request",
    "particle"
   ],
   [
    "Rant",
    "they want",
    "v"
   ],
   [
    "Iswa",
    "he drank",
    "v"
   ],
   [
    "sul",
    "more, in the fruit request",
    "adv"
   ],
   [
    "igumma",
    "fruit",
    "n"
   ],
   [
    "Af",
    "find",
    "v"
   ],
   [
    "tiguriwin",
    "words, in the supplied request",
    "n"
   ],
   [
    "yufn",
    "better, in the supplied request",
    "adj"
   ]
  ],
  "grammar": {
   "title": "More with uggar",
   "summary": "Ml iyi uggar. means “Show me more.”",
   "body": [
    "Compare **Ml iyi uggar.** (Show me more) and **Ml aɣ uggar.** (Show us more). **uggar** remains more; **iyi** and **aɣ** distinguish the recipients in these two supplied requests.",
    "**Rant uggar.** means They want more, while **Iswa Sami uggar.** means Sami drank more. These examples show **uggar** with both wanting and a completed drinking event.",
    "The corpus also gives **Cc sul igumma.** (Eat more fruit) and **Af tiguriwin yufn.** (Find better words). Learn these separately: neither example establishes that **sul**, **uggar** and **yufn** can be freely exchanged."
   ],
   "ex": [
    [
     "Ml iyi uggar.",
     "Show me more."
    ],
    [
     "Ml aɣ uggar.",
     "Show us more."
    ],
    [
     "Rant uggar.",
     "They want more."
    ],
    [
     "Iswa Sami uggar.",
     "Sami drank more."
    ],
    [
     "Cc sul igumma.",
     "Eat more fruit."
    ],
    [
     "Af tiguriwin yufn.",
     "Find better words."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: Show me more.",
     [
      "Ml iyi uggar."
     ]
    ],
    [
     "Say in Tachelhit: Show us more.",
     [
      "Ml aɣ uggar."
     ]
    ],
    [
     "Say in Tachelhit: They want more.",
     [
      "Rant uggar."
     ]
    ],
    [
     "Say in Tachelhit: Sami drank more.",
     [
      "Iswa Sami uggar."
     ]
    ],
    [
     "Say in Tachelhit: Eat more fruit.",
     [
      "Cc sul igumma."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking to see more",
   "lines": [
    [
     "A",
     "Ml iyi uggar.",
     "Show me more."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Ml aɣ uggar.",
     "Show us more."
    ],
    [
     "B",
     "Rant uggar.",
     "They want more."
    ],
    [
     "A",
     "Yah.",
     "Yes."
    ],
    [
     "B",
     "Af tiguriwin yufn.",
     "Find better words."
    ],
    [
     "A",
     "Waxxa!",
     "Got it!"
    ],
    [
     "B",
     "Ard daɣ nmmẓṛa.",
     "See you then."
    ]
   ],
   "qs": [
    {
     "q": "Who asks to see more in the third line?",
     "a": [
      "A speaker asking for the group"
     ]
    },
    {
     "q": "What should be better?",
     "a": [
      "The words"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Calls and messages",
  "goal": "Recognise a call, a message reply and a request not to phone now.",
  "can": [
   "Report a call with Sawlɣ ɣ tilifun.",
   "Recognise Irar Sami f tbratt n Layla.",
   "Understand Ad as ur tɣrt ɣil ad."
  ],
  "words": [
   [
    "Sawlɣ",
    "I spoke, I phoned",
    "v"
   ],
   [
    "tilifun",
    "telephone",
    "n"
   ],
   [
    "isawl",
    "talk, call, in the examples",
    "v"
   ],
   [
    "Irar",
    "replied",
    "v"
   ],
   [
    "tbratt",
    "message, in the reply example",
    "n"
   ],
   [
    "Layla",
    "Layla",
    "n"
   ],
   [
    "tɣrt",
    "phone, in the negative request",
    "v"
   ],
   [
    "ɣil ad",
    "now",
    "adv"
   ],
   [
    "Sami",
    "Sami",
    "n"
   ],
   [
    "Mary",
    "Mary",
    "n"
   ]
  ],
  "grammar": {
   "title": "Recognising phone expressions in context",
   "summary": "Sawlɣ ɣ tilifun. means “I phoned.”",
   "body": [
    "Use **Sawlɣ ɣ tilifun.** (I phoned) as a complete report. The telephone context makes the meaning specific; compare **Sawlɣ s Ṭum, ur t yaɣ yat.** (I have spoken to Tom and he is fine).",
    "**Rad isawl Tom s Mary.** means Tom will call Mary. Compare **Ṭum isawl yad s Mary.** (Tom has already talked to Mary): the future **Rad** and the already word **yad** help distinguish the two supplied messages.",
    "For a request about calling, learn **Ad as ur tɣrt ɣil ad.** (Do not phone her now). Keep the whole expression, including **ur** and **ɣil ad**; it is evidence for this particular negative request, not a reason to invent additional command forms."
   ],
   "ex": [
    [
     "Sawlɣ ɣ tilifun.",
     "I phoned."
    ],
    [
     "Rad isawl Tom s Mary.",
     "Tom will call Mary."
    ],
    [
     "Ṭum isawl yad s Mary.",
     "Tom has already talked to Mary."
    ],
    [
     "Irar Sami f tbratt n Layla.",
     "Sami messaged back Layla."
    ],
    [
     "Ad as ur tɣrt ɣil ad.",
     "Don't phone her now."
    ],
    [
     "Sawlɣ s Ṭum, ur t yaɣ yat.",
     "I've spoken to Tom and he's fine."
    ]
   ],
   "drills": [
    [
     "Say in Tachelhit: I phoned.",
     [
      "Sawlɣ ɣ tilifun."
     ]
    ],
    [
     "Say in Tachelhit: Tom will call Mary.",
     [
      "Rad isawl Tom s Mary."
     ]
    ],
    [
     "Say in Tachelhit: Tom has already talked to Mary.",
     [
      "Ṭum isawl yad s Mary."
     ]
    ],
    [
     "Say in Tachelhit: Sami messaged back Layla.",
     [
      "Irar Sami f tbratt n Layla."
     ]
    ],
    [
     "Say in Tachelhit: Don't phone her now.",
     [
      "Ad as ur tɣrt ɣil ad."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking after a call",
   "lines": [
    [
     "A",
     "Sawlɣ ɣ tilifun.",
     "I phoned."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Sawlɣ s Ṭum, ur t yaɣ yat.",
     "I've spoken to Tom and he's fine."
    ],
    [
     "B",
     "Waxxa!",
     "Got it!"
    ],
    [
     "A",
     "Ṭum isawl yad s Mary.",
     "Tom has already talked to Mary."
    ],
    [
     "B",
     "Ad as ur tɣrt ɣil ad.",
     "Don't phone her now."
    ],
    [
     "A",
     "Waxxa!",
     "Got it!"
    ],
    [
     "B",
     "Ard daɣ nmmẓṛa.",
     "See you then."
    ]
   ],
   "qs": [
    {
     "q": "How is Tom?",
     "a": [
      "Fine"
     ]
    },
    {
     "q": "What should not happen now?",
     "a": [
      "Phoning her"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word English note explaining a short phone-message exchange for another beginner. Include four to six Tachelhit sentences from this unit as the message itself. Say in English who has already talked, what is known about Tom, and why a listener should notice the request about not phoning now. Use only the supplied Tachelhit sentences. The word target applies to the complete note, including your English explanation.",
   "sub": "Distinguish a completed call from a future call, reproduce the negative request accurately, and give a clear English explanation.",
   "use": [
    "Sawlɣ",
    "tilifun",
    "ɣil ad"
   ],
   "model": [
    "Sawlɣ ɣ tilifun. Sawlɣ s Ṭum, ur t yaɣ yat. Ṭum isawl yad s Mary. Ad as ur tɣrt ɣil ad.",
    "The message reports completed calls, gives reassurance and preserves the full negative request."
   ]
  },
  "text": {
   "title": "A short call log",
   "kind": "Story",
   "paras": [
    [
     "Sawlɣ ɣ tilifun. Sawlɣ s Ṭum, ur t yaɣ yat.",
     "I phoned. I have spoken to Tom and he is fine."
    ],
    [
     "Ṭum isawl yad s Mary. Irar Sami f tbratt n Layla.",
     "Tom has already talked to Mary. Sami replied to Layla’s message."
    ],
    [
     "Rad isawl Tom s Mary. Ad as ur tɣrt ɣil ad.",
     "Tom will call Mary. Do not phone her now."
    ]
   ],
   "qs": [
    {
     "q": "Who is reported to be fine?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Whose message did Sami reply to?",
     "a": [
      "Layla’s"
     ]
    },
    {
     "q": "Who will call Mary?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 }
])['shi'];
export default makeCourse({
  id: 'shi', catalogId: 'shi', name: "Tachelhit", variety: "Tachelhit — foundation course built from attested corpus material",
  script: 'latin', dir: 'ltr', bcp47: "shi", tts: ["shi"], sr: "shi", hue: 181, emblem: "T", translit: false, charTokens: false,
  review: 'Model-assisted authoring from the language’s licensed corpora, every word and sentence attested there (96% of its sentences are quoted verbatim from the corpora, the rest composed from attested words); awaiting native-speaker review. Report any error from the item menu.',
  sources: b.sources, persons: [],
  units: b.units, vocab: b.vocab, grammar: b.grammar, dialogues: b.dialogues, texts: b.texts, scenarios: b.scenarios || [], writing: b.writing || [],
});
