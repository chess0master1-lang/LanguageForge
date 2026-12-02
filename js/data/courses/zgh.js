import { makeCourse } from './_make.js';
import { advBlock } from './_adv.js';

// Standard Moroccan Tamazight A1–A2 foundation course: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs)
// from the language's licensed corpora; every target-language string attested by scripts/curriculum/attest.mjs (97% of its sentences are quoted verbatim from the corpora, the rest composed from attested words).
// Model-assisted authoring; awaiting native-speaker review.
const b = advBlock('zgh', 1, [
 {
  "level": "A1",
  "title": "Hello and names",
  "goal": "Greet someone and recognize simple statements about names.",
  "can": [
   "Greet Tom with ⴰⵣⵓⵍ and thank him with ⵜⴰⵏⵎⵎⵉⵔⵜ.",
   "Recognize ⵉⵙⵎ ⵉⵏⵓ and ⵉⵙⵎ ⵏⵏⵙ when names are mentioned."
  ],
  "words": [
   [
    "ⴰⵣⵓⵍ",
    "hello",
    "phrase",
    "azul"
   ],
   [
    "ⵜⴰⵏⵎⵎⵉⵔⵜ",
    "thanks",
    "phrase",
    "tanmmirt"
   ],
   [
    "ⵉⵏⵉ",
    "say",
    "v",
    "ini"
   ],
   [
    "ⵉⵙⵎ",
    "name",
    "n",
    "ism"
   ],
   [
    "ⵉⵏⵓ",
    "my; mine",
    "particle",
    "inu"
   ],
   [
    "ⵏⵏⵙ",
    "his; her",
    "particle",
    "nns"
   ],
   [
    "ⵜⴳⵉⴷ",
    "you are",
    "v",
    "tgid"
   ],
   [
    "ⵊⵓⵏ",
    "John",
    "n",
    "jun"
   ],
   [
    "ⵟⵓⵎ",
    "Tom",
    "n",
    "ṭum"
   ],
   [
    "ⵏⴽⴽⵉ",
    "I; me",
    "phrase",
    "nkki"
   ],
   [
    "ⴰⵢⴰⴷ",
    "this",
    "phrase",
    "ayad"
   ]
  ],
  "grammar": {
   "title": "My name and his name",
   "summary": "In ⵉⵏⵉ ⵉⵙⵎ ⵉⵏⵓ., “Say my name,” the possessive follows “name.”",
   "body": [
    "Start with the greeting word **ⴰⵣⵓⵍ**. The attested instruction **ⵉⵏⵉ ⴰⵣⵓⵍ.** means “Say hello.” For thanks, learn the complete expression **ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.**, “Thanks, Tom.”",
    "In **ⵉⵏⵉ ⵉⵙⵎ ⵉⵏⵓ.**, “Say my name,” **ⵉⵙⵎ** is “name” and **ⵉⵏⵓ** supplies “my.” Keep that order when recognizing the phrase.",
    "Compare **ⵉⵏⵉ ⵉⵙⵎ ⵏⵏⵙ.**, “Say his name.” Only the possessive changes in this pair. The separate statement **ⵜⴳⵉⴷ ⵊⵓⵏ.**, “You are John,” lets you identify the person you are addressing; learn this form as given."
   ],
   "ex": [
    [
     "ⵉⵏⵉ ⴰⵣⵓⵍ.",
     "ini azul. — Say hello."
    ],
    [
     "ⵉⵏⵉ ⵉⵙⵎ ⵉⵏⵓ.",
     "ini ism inu. — Say my name."
    ],
    [
     "ⵉⵏⵉ ⵉⵙⵎ ⵏⵏⵙ.",
     "ini ism nns. — Say his name."
    ],
    [
     "ⵜⴳⵉⴷ ⵊⵓⵏ.",
     "tgid jun. — You are John."
    ],
    [
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ],
    [
     "ⵏⴽⴽⵉ ⴰⵢⴰⴷ.",
     "nkki ayad. — It's me."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: Say hello.",
     [
      "ⵉⵏⵉ ⴰⵣⵓⵍ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Say my name.",
     [
      "ⵉⵏⵉ ⵉⵙⵎ ⵉⵏⵓ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Say his name.",
     [
      "ⵉⵏⵉ ⵉⵙⵎ ⵏⵏⵙ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: You are John.",
     [
      "ⵜⴳⵉⴷ ⵊⵓⵏ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Thanks, Tom.",
     [
      "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom and John recognize each other",
   "lines": [
    [
     "A",
     "ⴰⵣⵓⵍ ⴰ ⵟⵓⵎ.",
     "azul a ṭum. — Hello, Tom."
    ],
    [
     "B",
     "ⵜⴳⵉⴷ ⵊⵓⵏ.",
     "tgid jun. — You are John."
    ],
    [
     "A",
     "ⵏⴽⴽⵉ ⴰⵢⴰⴷ.",
     "nkki ayad. — It's me."
    ],
    [
     "B",
     "ⵉⵏⵉ ⵉⵙⵎ ⵉⵏⵓ.",
     "ini ism inu. — Say my name."
    ],
    [
     "A",
     "ⴰⵣⵓⵍ ⴰ ⵟⵓⵎ.",
     "azul a ṭum. — Hello, Tom."
    ],
    [
     "B",
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ]
   ],
   "qs": [
    {
     "q": "Who is identified as John?",
     "a": [
      "Speaker A."
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "At the table",
  "goal": "Ask for coffee politely and understand simple eating expressions.",
  "can": [
   "Order with ⵜⴰⵖⵍⵓⵙⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ.",
   "Recognize ⵛⵛ in instructions about food."
  ],
  "words": [
   [
    "ⵜⴰⵖⵍⵓⵙⵜ",
    "coffee",
    "n",
    "taɣlust"
   ],
   [
    "ⴰⵎⵓⵔ ⵏⵏⴽ",
    "please",
    "phrase",
    "amur nnk"
   ],
   [
    "ⵛⵛ",
    "eat",
    "v",
    "cc"
   ],
   [
    "ⴰⵎⵜⵛⵓ",
    "food",
    "n",
    "amtcu"
   ],
   [
    "ⵏⵏⵎ",
    "your",
    "particle",
    "nnm"
   ],
   [
    "ⵉⵎⵉⴽⴽ",
    "a little; less in this instruction",
    "adv",
    "imikk"
   ],
   [
    "ⴽⵔⴰ ⵏ ⵢⴰⵏ",
    "somebody",
    "phrase",
    "kra n yan"
   ],
   [
    "ⵉⵛⵜⵜⴰ",
    "is eating (after ar)",
    "v",
    "ictta"
   ],
   [
    "ⵉⵙⵡⴰ",
    "drank",
    "v",
    "iswa"
   ],
   [
    "ⴰⴱⵉⵙⴽⵡⵉ",
    "biscuit",
    "n",
    "abiskwi"
   ]
  ],
  "grammar": {
   "title": "A polite order",
   "summary": "ⵜⴰⵖⵍⵓⵙⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ. means “Coffee, please.”",
   "body": [
    "The order **ⵜⴰⵖⵍⵓⵙⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ.** gives the drink first and the polite expression second. You can use this complete request without adding a verb.",
    "The same polite expression appears in **ⴰⵡⵉ ⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ.**, “Take it, please.” Learn **ⴰⵎⵓⵔ ⵏⵏⴽ** as a whole expression rather than translating each part separately.",
    "An offer can use the short command **ⵛⵛ**: **ⵛⵛ ⴰⴱⵉⵙⴽⵡⵉ.** means “Have a biscuit.” Compare **ⵛⵛ ⴰⵎⵜⵛⵓ ⵏⵏⵎ.**, “Eat your food,” and **ⵛⵛ ⵉⵎⵉⴽⴽ.**, “Eat less.” These are fixed examples to recognize at the table."
   ],
   "ex": [
    [
     "ⵜⴰⵖⵍⵓⵙⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ.",
     "taɣlust, amur nnk. — Coffee, please."
    ],
    [
     "ⵛⵛ ⴰⵎⵜⵛⵓ ⵏⵏⵎ.",
     "cc amtcu nnm. — Eat your food."
    ],
    [
     "ⵛⵛ ⵉⵎⵉⴽⴽ.",
     "cc imikk. — Eat less."
    ],
    [
     "ⵛⵛ ⴰⴱⵉⵙⴽⵡⵉ.",
     "cc abiskwi. — Have a biscuit."
    ],
    [
     "ⴽⵔⴰ ⵏ ⵢⴰⵏ ⴰⵔ ⵉⵛⵜⵜⴰ.",
     "kra n yan ar ictta. — Somebody is eating."
    ],
    [
     "ⵟⵓⵎ ⵉⵙⵡⴰ.",
     "ṭum iswa. — Tom drank."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: Coffee, please.",
     [
      "ⵜⴰⵖⵍⵓⵙⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Eat your food.",
     [
      "ⵛⵛ ⴰⵎⵜⵛⵓ ⵏⵏⵎ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Eat less.",
     [
      "ⵛⵛ ⵉⵎⵉⴽⴽ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Have a biscuit.",
     [
      "ⵛⵛ ⴰⴱⵉⵙⴽⵡⵉ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Somebody is eating.",
     [
      "ⴽⵔⴰ ⵏ ⵢⴰⵏ ⴰⵔ ⵉⵛⵜⵜⴰ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A host offers a snack",
   "lines": [
    [
     "A",
     "ⵛⵛ ⴰⴱⵉⵙⴽⵡⵉ.",
     "cc abiskwi. — Have a biscuit."
    ],
    [
     "B",
     "ⵜⴰⵖⵍⵓⵙⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ.",
     "taɣlust, amur nnk. — Coffee, please."
    ],
    [
     "A",
     "ⴰⵡⵉ ⵜ, ⴰⵎⵓⵔ ⵏⵏⴽ.",
     "awi t, amur nnk. — Take it, please."
    ],
    [
     "B",
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ],
    [
     "A",
     "ⵛⵛ ⴰⵎⵜⵛⵓ ⵏⵏⵎ.",
     "cc amtcu nnm. — Eat your food."
    ],
    [
     "B",
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ]
   ],
   "qs": [
    {
     "q": "What drink does the guest request?",
     "a": [
      "Coffee."
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Wants and needs",
  "goal": "Say that you want or need something and distinguish one person from a group.",
  "can": [
   "Use ⵓⵙⵔⵖ ⵜ. to say “I need it.”",
   "Recognize ⵏⵔⴰ and ⵏⵓⵙⵔ as group expressions."
  ],
  "words": [
   [
    "ⵓⵙⵔⵖ",
    "I need",
    "v",
    "usrɣ"
   ],
   [
    "ⵏⵔⴰ",
    "we want",
    "v",
    "nra"
   ],
   [
    "ⵔⵉⵖ",
    "I want",
    "v",
    "riɣ"
   ],
   [
    "ⵏⵓⵙⵔ",
    "we need",
    "v",
    "nusr"
   ],
   [
    "ⵜⵓⵙⵔ",
    "she needs",
    "v",
    "tusr"
   ],
   [
    "ⵜⵔⴰ",
    "she wants",
    "v",
    "tra"
   ],
   [
    "ⵢⴰⵏ",
    "one",
    "phrase",
    "yan"
   ],
   [
    "ⵢⴰⵜ",
    "one (another form)",
    "phrase",
    "yat"
   ],
   [
    "ⵜ",
    "it (object form)",
    "particle",
    "t"
   ],
   [
    "ⵜⵜ",
    "it (another object form)",
    "particle",
    "tt"
   ],
   [
    "ⴰⵢⴰⵏⵏ",
    "that",
    "phrase",
    "ayann"
   ]
  ],
  "grammar": {
   "title": "Who wants or needs it?",
   "summary": "ⵓⵙⵔⵖ ⵜ. means “I need it,” while ⵏⵓⵙⵔ ⵜⵜ. means “We need it.”",
   "body": [
    "The verb itself identifies the person in **ⵓⵙⵔⵖ ⵜ.**, “I need it.” Compare **ⵜⵓⵙⵔ ⵜ.**, “She needs it.” Keep these two attested verb forms distinct.",
    "For a group, learn **ⵏⵓⵙⵔ ⵜⵜ.**, “We need it,” and **ⵏⵔⴰ ⴰⵢⴰⵏⵏ.**, “We want that.” These examples do not require a separate word for “we.”",
    "**ⵔⵉⵖ ⵢⴰⵏ!** and **ⵔⵉⵖ ⵢⴰⵜ!** are both supplied as “I want one!” The corpus also has **ⵜⵔⴰ ⵢⴰⵏ.**, “She wants one.” Memorize the complete phrases; these examples alone do not tell you which form of “one” fits every noun."
   ],
   "ex": [
    [
     "ⵓⵙⵔⵖ ⵜ.",
     "usrɣ t. — I need it."
    ],
    [
     "ⵏⵓⵙⵔ ⵜⵜ.",
     "nusr tt. — We need it."
    ],
    [
     "ⵏⵔⴰ ⴰⵢⴰⵏⵏ.",
     "nra ayann. — We want that."
    ],
    [
     "ⵔⵉⵖ ⵢⴰⵜ!",
     "riɣ yat! — I want one!"
    ],
    [
     "ⵜⵔⴰ ⵢⴰⵏ.",
     "tra yan. — She wants one."
    ],
    [
     "ⵜⵓⵙⵔ ⵜ.",
     "tusr t. — She needs it."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: I need it.",
     [
      "ⵓⵙⵔⵖ ⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: We need it.",
     [
      "ⵏⵓⵙⵔ ⵜⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: We want that.",
     [
      "ⵏⵔⴰ ⴰⵢⴰⵏⵏ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I want one!",
     [
      "ⵔⵉⵖ ⵢⴰⵜ!"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: She wants one.",
     [
      "ⵜⵔⴰ ⵢⴰⵏ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Choosing items for a group",
   "lines": [
    [
     "A",
     "ⵏⵔⴰ ⴰⵢⴰⵏⵏ.",
     "nra ayann. — We want that."
    ],
    [
     "B",
     "ⵜⵔⴰ ⵢⴰⵏ.",
     "tra yan. — She wants one."
    ],
    [
     "A",
     "ⵔⵉⵖ ⵢⴰⵜ!",
     "riɣ yat! — I want one!"
    ],
    [
     "B",
     "ⵜⵓⵙⵔ ⵜ.",
     "tusr t. — She needs it."
    ],
    [
     "A",
     "ⵓⵙⵔⵖ ⵜ.",
     "usrɣ t. — I need it."
    ],
    [
     "B",
     "ⵏⵓⵙⵔ ⵜⵜ.",
     "nusr tt. — We need it."
    ]
   ],
   "qs": [
    {
     "q": "Does the final line express a want or a need?",
     "a": [
      "A need."
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Getting around",
  "goal": "Recognize a location and follow a short direction on foot.",
  "can": [
   "Recognize ⴳ in a statement about location.",
   "Follow ⴷⴷⵓ ⵙ ⵓⴹⴰⵕ. and ⴰⵛⴽ ⴷ ⵙ ⴱⵕⵕⴰ."
  ],
  "words": [
   [
    "ⴷⴷⵓ",
    "go",
    "v",
    "ddu"
   ],
   [
    "ⵙ",
    "to; by (in these travel phrases)",
    "prep",
    "s"
   ],
   [
    "ⵓⴹⴰⵕ",
    "foot (form after s)",
    "n",
    "uḍaṛ"
   ],
   [
    "ⴰⵛⴽ",
    "come",
    "v",
    "ack"
   ],
   [
    "ⴱⵕⵕⴰ",
    "outside; abroad",
    "adv",
    "bṛṛa"
   ],
   [
    "ⴳ",
    "in; at",
    "prep",
    "g"
   ],
   [
    "ⵓⵅⵅⴰⵎ",
    "home (form in the example)",
    "n",
    "uxxam"
   ],
   [
    "ⵜⵉⵏⵎⵍ",
    "school",
    "n",
    "tinml"
   ],
   [
    "ⵎⵉⴷⴷⵏ",
    "people",
    "n",
    "middn"
   ],
   [
    "ⴷⵉⵏⵏ",
    "there",
    "adv",
    "dinn"
   ],
   [
    "ⴷⴷⵔⵖ",
    "I live",
    "v",
    "ddrɣ"
   ],
   [
    "ⵍⵍⴰⵏ",
    "there are",
    "v",
    "llan"
   ]
  ],
  "grammar": {
   "title": "Location with a short place phrase",
   "summary": "ⵉⵍⵍⴰ ⵟⵓⵎ ⴳ ⵓⵅⵅⴰⵎ. means “Tom is home.”",
   "body": [
    "In **ⵉⵍⵍⴰ ⵟⵓⵎ ⴳ ⵓⵅⵅⴰⵎ.**, “Tom is home,” **ⴳ ⵓⵅⵅⴰⵎ** supplies the location. Keep the noun form exactly as it appears here.",
    "Compare **ⵍⵍⴰⵏ ⵎⵉⴷⴷⵏ ⴳ ⵜⵉⵏⵎⵍ.**, “There are people at school.” The place phrase again starts with **ⴳ**. Learn **ⵍⵍⴰⵏ ⵎⵉⴷⴷⵏ** as the attested group expression.",
    "**ⴷⵉⵏⵏ ⴰ ⴳ ⴷⴷⵔⵖ.**, “That is where I live,” points to a place already in view or under discussion. For movement, use the separate fixed instructions **ⴷⴷⵓ ⵙ ⵓⴹⴰⵕ.**, “Go on foot,” and **ⴰⵛⴽ ⴷ ⵙ ⴱⵕⵕⴰ.**, “Come outside.”"
   ],
   "ex": [
    [
     "ⵉⵍⵍⴰ ⵟⵓⵎ ⴳ ⵓⵅⵅⴰⵎ.",
     "illa ṭum g uxxam. — Tom's home."
    ],
    [
     "ⵍⵍⴰⵏ ⵎⵉⴷⴷⵏ ⴳ ⵜⵉⵏⵎⵍ.",
     "llan middn g tinml. — There are people at school."
    ],
    [
     "ⴷⵉⵏⵏ ⴰ ⴳ ⴷⴷⵔⵖ.",
     "dinn a g ddrɣ. — That's where I live."
    ],
    [
     "ⴷⴷⵓ ⵙ ⵓⴹⴰⵕ.",
     "ddu s uḍaṛ. — Go on foot."
    ],
    [
     "ⴰⵛⴽ ⴷ ⵙ ⴱⵕⵕⴰ.",
     "ack d s bṛṛa. — Come outside."
    ],
    [
     "ⵉⴷⴷⴰ ⵙ ⴱⵕⵕⴰ.",
     "idda s bṛṛa. — He went abroad."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: Tom's home.",
     [
      "ⵉⵍⵍⴰ ⵟⵓⵎ ⴳ ⵓⵅⵅⴰⵎ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: There are people at school.",
     [
      "ⵍⵍⴰⵏ ⵎⵉⴷⴷⵏ ⴳ ⵜⵉⵏⵎⵍ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: That's where I live.",
     [
      "ⴷⵉⵏⵏ ⴰ ⴳ ⴷⴷⵔⵖ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Go on foot.",
     [
      "ⴷⴷⵓ ⵙ ⵓⴹⴰⵕ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Come outside.",
     [
      "ⴰⵛⴽ ⴷ ⵙ ⴱⵕⵕⴰ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Outside a friend’s home",
   "lines": [
    [
     "A",
     "ⴰⵛⴽ ⴷ ⵙ ⴱⵕⵕⴰ.",
     "ack d s bṛṛa. — Come outside."
    ],
    [
     "B",
     "ⴷⵉⵏⵏ ⴰ ⴳ ⴷⴷⵔⵖ.",
     "dinn a g ddrɣ. — That's where I live."
    ],
    [
     "A",
     "ⴷⴷⵓ ⵙ ⵓⴹⴰⵕ.",
     "ddu s uḍaṛ. — Go on foot."
    ],
    [
     "B",
     "ⵉⵙ ⵏⵥⴹⴰⵕ ⴰⴷ ⵏⴼⵜⵓ?",
     "is nẓḍaṛ ad nftu? — Can we go?"
    ],
    [
     "A",
     "ⵜⵥⴹⴰⵕⴷ ⴰⴷ ⵜⴷⴷⵓⴷ.",
     "tẓḍaṛd ad tddud. — You can go."
    ],
    [
     "B",
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ]
   ],
   "qs": [
    {
     "q": "How is the person told to travel?",
     "a": [
      "On foot."
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Simple questions",
  "goal": "Ask who or what something is and check whether something is good.",
  "can": [
   "Ask ⵎⴰⵏⵡⴰ ⵉⴳⴰ? and ⵎⴰⵢⴷ ⵉⴳⴰ?",
   "Recognize ⵉⵙ at the start of yes/no questions."
  ],
  "words": [
   [
    "ⵎⴰⵏⵡⴰ",
    "who",
    "phrase",
    "manwa"
   ],
   [
    "ⵎⴰⵢⴷ",
    "what",
    "phrase",
    "mayd"
   ],
   [
    "ⵎⴰⵏⵉⵎⴽ",
    "how",
    "adv",
    "manimk"
   ],
   [
    "ⵉⵙ",
    "yes/no question marker (here)",
    "particle",
    "is"
   ],
   [
    "ⵉⴳⴰ",
    "he is; it is",
    "v",
    "iga"
   ],
   [
    "ⵉⴼⵓⵍⴽⵉ",
    "is good",
    "v",
    "ifulki"
   ],
   [
    "ⵉⵅⵅⴰ",
    "is bad",
    "v",
    "ixxa"
   ],
   [
    "ⵜⴳⴰ",
    "is (in the truth question)",
    "v",
    "tga"
   ],
   [
    "ⵜⵉⴷⵜ",
    "truth",
    "n",
    "tidt"
   ],
   [
    "ⵉⵙⵇⵙⵉⵜⵏ",
    "questions",
    "n",
    "isqsitn"
   ],
   [
    "ⵖⵓⵔⵉ",
    "I have",
    "phrase",
    "ɣuri"
   ]
  ],
  "grammar": {
   "title": "Information questions and yes/no questions",
   "summary": "ⵎⴰⵢⴷ ⵉⴳⴰ? asks “What is it?”; ⵉⵙ ⵉⴼⵓⵍⴽⵉ? asks “Is it good?”",
   "body": [
    "For information, learn **ⵎⴰⵏⵡⴰ ⵉⴳⴰ?**, “Who is he?”, and **ⵎⴰⵢⴷ ⵉⴳⴰ?**, “What is it?” The opening word changes the information requested.",
    "The supplied **ⵎⴰⵏⵉⵎⴽ ⵉⴳⴰ?** means “How is it?” Compare it with **ⵎⴰⵢⴷ ⵉⴳⴰ?**: asking how something is differs from asking what it is.",
    "For a yes/no check, the examples begin with **ⵉⵙ**: **ⵉⵙ ⵉⴼⵓⵍⴽⵉ?**, “Is it good?”, **ⵉⵙ ⵉⵅⵅⴰ?**, “Is it bad?”, and **ⵉⵙ ⵜⴳⴰ ⵜⵉⴷⵜ?**, “Is it true?” Learn these complete questions before trying longer ones."
   ],
   "ex": [
    [
     "ⵎⴰⵏⵡⴰ ⵉⴳⴰ?",
     "manwa iga? — Who is he?"
    ],
    [
     "ⵎⴰⵢⴷ ⵉⴳⴰ?",
     "mayd iga? — What is it?"
    ],
    [
     "ⵎⴰⵏⵉⵎⴽ ⵉⴳⴰ?",
     "manimk iga? — How is it?"
    ],
    [
     "ⵉⵙ ⵉⴼⵓⵍⴽⵉ?",
     "is ifulki? — Is it good?"
    ],
    [
     "ⵉⵙ ⵉⵅⵅⴰ?",
     "is ixxa? — Is it bad?"
    ],
    [
     "ⵉⵙ ⵜⴳⴰ ⵜⵉⴷⵜ?",
     "is tga tidt? — Is it true?"
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: Who is he?",
     [
      "ⵎⴰⵏⵡⴰ ⵉⴳⴰ?"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: What is it?",
     [
      "ⵎⴰⵢⴷ ⵉⴳⴰ?"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: How is it?",
     [
      "ⵎⴰⵏⵉⵎⴽ ⵉⴳⴰ?"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Is it good?",
     [
      "ⵉⵙ ⵉⴼⵓⵍⴽⵉ?"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Is it bad?",
     [
      "ⵉⵙ ⵉⵅⵅⴰ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking a surprising report",
   "lines": [
    [
     "A",
     "ⵖⵓⵔⵉ ⵉⵙⵇⵙⵉⵜⵏ.",
     "ɣuri isqsitn. — I have questions."
    ],
    [
     "B",
     "ⵙⵇⵙⴰ ⵉ.",
     "sqsa i. — Ask me."
    ],
    [
     "A",
     "ⵉⵙ ⵜⴳⴰ ⵜⵉⴷⵜ?",
     "is tga tidt? — Is it true?"
    ],
    [
     "B",
     "ⵎⴰⵏⵡⴰ ⵉⵙⵙⵏⵏ.",
     "manwa issnn. — Who knows."
    ],
    [
     "A",
     "ⵉⵙ ⵉⵅⵅⴰ?",
     "is ixxa? — Is it bad?"
    ],
    [
     "B",
     "ⵎⴰⵏⵡⴰ ⵉⵙⵙⵏⵏ.",
     "manwa issnn. — Who knows."
    ]
   ],
   "qs": [
    {
     "q": "Does B confirm whether the report is true?",
     "a": [
      "No; B says “Who knows.”"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Daily routine",
  "goal": "Understand simple statements about regular activities and time.",
  "can": [
   "Recognize ⴷⴰ in recurring activities.",
   "Use ⵣⵉⴽⴽ, ⴱⴷⴷⴰ and ⵙ ⵜⵓⴳⵜ in the supplied routine phrases."
  ],
  "words": [
   [
    "ⴷⴰ",
    "marker in these activity statements",
    "particle",
    "da"
   ],
   [
    "ⵏⵛⵜⵜⴰ",
    "we eat",
    "v",
    "nctta"
   ],
   [
    "ⵣⵉⴽⴽ",
    "early",
    "adv",
    "zikk"
   ],
   [
    "ⴱⴷⴷⴰ",
    "always",
    "adv",
    "bdda"
   ],
   [
    "ⵜⴷⴷⵓⵖ",
    "I walk (in the example)",
    "v",
    "tdduɣ"
   ],
   [
    "ⴰⵇⵇⵔⴰⵖ",
    "I read (in the example)",
    "v",
    "aqqraɣ"
   ],
   [
    "ⵙ ⵜⵓⴳⵜ",
    "often",
    "adv",
    "s tugt"
   ],
   [
    "ⴽⵓ",
    "every",
    "particle",
    "ku"
   ],
   [
    "ⴰⵙⴳⴳⵯⴰⵙ",
    "year",
    "n",
    "asggʷas"
   ],
   [
    "ⵜⵜⴷⴷⵓⵖ",
    "I go (in the example)",
    "v",
    "ttdduɣ"
   ],
   [
    "ⵜⵉⵣⵉ",
    "time",
    "n",
    "tizi"
   ],
   [
    "ⵜⵍⴽⵎ ⵜⵉⵣⵉ",
    "it is time",
    "phrase",
    "tlkm tizi"
   ]
  ],
  "grammar": {
   "title": "Recurring activities with da",
   "summary": "ⴷⴰ ⵏⵛⵜⵜⴰ ⵣⵉⴽⴽ. means “We eat early.”",
   "body": [
    "The example **ⴷⴰ ⵏⵛⵜⵜⴰ ⵣⵉⴽⴽ.**, “We eat early,” describes a routine. Learn **ⴷⴰ ⵏⵛⵜⵜⴰ** together and add the attested time word **ⵣⵉⴽⴽ**.",
    "In **ⴷⴰ ⴱⴷⴷⴰ ⵜⴷⴷⵓⵖ.**, “I always walk,” **ⴱⴷⴷⴰ** supplies “always.” In **ⴷⴰ ⴰⵇⵇⵔⴰⵖ ⵙ ⵜⵓⴳⵜ.**, “I often read,” the frequency expression comes at the end. Preserve the order of each model.",
    "**ⴷⴰ ⵜⵜⴷⴷⵓⵖ ⴽⵓ ⴰⵙⴳⴳⵯⴰⵙ.**, “I go every year,” uses **ⴽⵓ ⴰⵙⴳⴳⵯⴰⵙ** for a repeating interval. The separate fixed phrase **ⵜⵍⴽⵎ ⵜⵉⵣⵉ.** means “It is time.”"
   ],
   "ex": [
    [
     "ⴷⴰ ⵏⵛⵜⵜⴰ ⵣⵉⴽⴽ.",
     "da nctta zikk. — We eat early."
    ],
    [
     "ⴷⴰ ⴱⴷⴷⴰ ⵜⴷⴷⵓⵖ.",
     "da bdda tdduɣ. — I always walk."
    ],
    [
     "ⴷⴰ ⴰⵇⵇⵔⴰⵖ ⵙ ⵜⵓⴳⵜ.",
     "da aqqraɣ s tugt. — I often read."
    ],
    [
     "ⴷⴰ ⵜⵜⴷⴷⵓⵖ ⴽⵓ ⴰⵙⴳⴳⵯⴰⵙ.",
     "da ttdduɣ ku asggʷas. — I go every year."
    ],
    [
     "ⵜⵍⴽⵎ ⵜⵉⵣⵉ.",
     "tlkm tizi. — It's time."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: We eat early.",
     [
      "ⴷⴰ ⵏⵛⵜⵜⴰ ⵣⵉⴽⴽ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I always walk.",
     [
      "ⴷⴰ ⴱⴷⴷⴰ ⵜⴷⴷⵓⵖ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I often read.",
     [
      "ⴷⴰ ⴰⵇⵇⵔⴰⵖ ⵙ ⵜⵓⴳⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I go every year.",
     [
      "ⴷⴰ ⵜⵜⴷⴷⵓⵖ ⴽⵓ ⴰⵙⴳⴳⵯⴰⵙ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: It's time.",
     [
      "ⵜⵍⴽⵎ ⵜⵉⵣⵉ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Time to set off",
   "lines": [
    [
     "A",
     "ⵜⵍⴽⵎ ⵜⵉⵣⵉ.",
     "tlkm tizi. — It's time."
    ],
    [
     "B",
     "ⵉⵙ ⵏⵥⴹⴰⵕ ⴰⴷ ⵏⴼⵜⵓ?",
     "is nẓḍaṛ ad nftu? — Can we go?"
    ],
    [
     "A",
     "ⵜⵥⴹⴰⵕⴷ ⴰⴷ ⵜⴷⴷⵓⴷ.",
     "tẓḍaṛd ad tddud. — You can go."
    ],
    [
     "B",
     "ⴷⴰ ⴱⴷⴷⴰ ⵜⴷⴷⵓⵖ.",
     "da bdda tdduɣ. — I always walk."
    ],
    [
     "A",
     "ⴷⴷⵓ ⵙ ⵓⴹⴰⵕ.",
     "ddu s uḍaṛ. — Go on foot."
    ],
    [
     "B",
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ]
   ],
   "qs": [
    {
     "q": "Which activity does B say is habitual?",
     "a": [
      "Walking."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words in Standard Moroccan Tamazight as a simple routine notebook. Organize several short entries around eating, walking, reading and leaving. Reuse the supplied sentences across entries where an activity repeats, and include earlier greetings or location statements where useful. Keep the attested verb forms.",
   "sub": "Short supported sentences, a clear distinction between often and always, and at least one recurring interval. The model is a short starting entry; add further entries to reach the requested length.",
   "use": [
    "ⴱⴷⴷⴰ",
    "ⵣⵉⴽⴽ",
    "ⴰⵙⴳⴳⵯⴰⵙ"
   ],
   "model": [
    "ⴷⴰ ⵏⵛⵜⵜⴰ ⵣⵉⴽⴽ. ⴷⴰ ⴱⴷⴷⴰ ⵜⴷⴷⵓⵖ. ⴷⴰ ⴰⵇⵇⵔⴰⵖ ⵙ ⵜⵓⴳⵜ. ⴷⴰ ⵜⵜⴷⴷⵓⵖ ⴽⵓ ⴰⵙⴳⴳⵯⴰⵙ. ⵜⵍⴽⵎ ⵜⵉⵣⵉ. ⵉⴼⵜⴰ ⵣⵉⴽⴽ.",
    "The short model distinguishes four routines with the supplied frequency and time expressions."
   ]
  }
 },
 {
  "level": "A2",
  "title": "What happened",
  "goal": "Report a few completed events using the exact supplied verb forms.",
  "can": [
   "Say ⵥⵕⵉⵖ ⵜⵜ. and ⵓⵔⵎⵖ ⵜⵜ.",
   "Recognize completed travel and waiting in ⴼⵜⵉⵖ and ⵏⵇⵇⵍ."
  ],
  "words": [
   [
    "ⵥⵕⵉⵖ",
    "I saw",
    "v",
    "ẓṛiɣ"
   ],
   [
    "ⵛⵛⵉⵖ",
    "I ate",
    "v",
    "cciɣ"
   ],
   [
    "ⵓⵔⵎⵖ",
    "I tried",
    "v",
    "urmɣ"
   ],
   [
    "ⵏⵥⵕⴰ",
    "we saw",
    "v",
    "nẓṛa"
   ],
   [
    "ⴼⵜⵉⵖ",
    "I went",
    "v",
    "ftiɣ"
   ],
   [
    "ⵖⵉⵏⵏ",
    "there (in the travel example)",
    "adv",
    "ɣinn"
   ],
   [
    "ⵏⵇⵇⵍ",
    "we waited",
    "v",
    "nqql"
   ],
   [
    "ⴰⴽⴷ",
    "with",
    "prep",
    "akd"
   ],
   [
    "ⵜⵎⵙⴰⵔ",
    "it happened",
    "v",
    "tmsar"
   ],
   [
    "ⵉⵙⵎⴷ",
    "finished",
    "v",
    "ismd"
   ]
  ],
  "grammar": {
   "title": "Completed actions: learn the verb form",
   "summary": "ⵥⵕⵉⵖ ⵜⵜ. means “I saw it”; ⵏⵥⵕⴰ ⵜⵜ. means “We saw it.”",
   "body": [
    "Compare **ⵥⵕⵉⵖ ⵜⵜ.**, “I saw it,” with **ⵏⵥⵕⴰ ⵜⵜ.**, “We saw it.” The verb form changes with the person or group, while the object remains the same.",
    "**ⵛⵛⵉⵖ ⵜ.**, “I ate it,” and **ⵓⵔⵎⵖ ⵜⵜ.**, “I tried it,” are two more complete reports of an event. Memorize their attested forms; do not build a past form by adding an English-style ending.",
    "An event report can include a place or companion: **ⴼⵜⵉⵖ ⵙ ⵖⵉⵏⵏ.** means “I went there,” and **ⵏⵇⵇⵍ ⴰⴽⴷ ⵟⵓⵎ.** means “We waited with Tom.” Both sentences tell you the completed action first."
   ],
   "ex": [
    [
     "ⵥⵕⵉⵖ ⵜⵜ.",
     "ẓṛiɣ tt. — I saw it."
    ],
    [
     "ⵏⵥⵕⴰ ⵜⵜ.",
     "nẓṛa tt. — We saw it."
    ],
    [
     "ⵛⵛⵉⵖ ⵜ.",
     "cciɣ t. — I ate it."
    ],
    [
     "ⵓⵔⵎⵖ ⵜⵜ.",
     "urmɣ tt. — I tried it."
    ],
    [
     "ⴼⵜⵉⵖ ⵙ ⵖⵉⵏⵏ.",
     "ftiɣ s ɣinn. — I went there."
    ],
    [
     "ⵏⵇⵇⵍ ⴰⴽⴷ ⵟⵓⵎ.",
     "nqql akd ṭum. — We waited with Tom."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: I saw it.",
     [
      "ⵥⵕⵉⵖ ⵜⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: We saw it.",
     [
      "ⵏⵥⵕⴰ ⵜⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I ate it.",
     [
      "ⵛⵛⵉⵖ ⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I tried it.",
     [
      "ⵓⵔⵎⵖ ⵜⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I went there.",
     [
      "ⴼⵜⵉⵖ ⵙ ⵖⵉⵏⵏ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Remembering the event",
   "lines": [
    [
     "A",
     "ⵜⵎⵙⴰⵔ ⴷⴰ.",
     "tmsar da. — It happened here."
    ],
    [
     "B",
     "ⵥⵕⵉⵖ ⵜⵜ.",
     "ẓṛiɣ tt. — I saw it."
    ],
    [
     "A",
     "ⵏⵇⵇⵍ ⴰⴽⴷ ⵟⵓⵎ.",
     "nqql akd ṭum. — We waited with Tom."
    ],
    [
     "B",
     "ⵉⵙⵎⴷ ⵟⵓⵎ.",
     "ismd ṭum. — Tom finished."
    ],
    [
     "A",
     "ⵓⵔⵎⵖ ⵜⵜ.",
     "urmɣ tt. — I tried it."
    ],
    [
     "B",
     "ⵉⴼⵓⵍⴽⵉ ⴰⴽ.",
     "ifulki ak. — Good for you."
    ]
   ],
   "qs": [
    {
     "q": "Who did the group wait with?",
     "a": [
      "Tom."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Plans for later",
  "goal": "Understand a future plan and ask whether someone will go.",
  "can": [
   "Recognize ⵔⴰⴷ before a future action.",
   "Ask ⵉⵙ ⵔⴰⴷ ⵜⴼⵜⵓⴷ? and recognize a future reply."
  ],
  "words": [
   [
    "ⵔⴰⴷ",
    "future marker",
    "particle",
    "rad"
   ],
   [
    "ⵜⴼⵜⵓⴷ",
    "you go (in the future question)",
    "v",
    "tftud"
   ],
   [
    "ⵉⵛⵛ",
    "he eats (after rad)",
    "v",
    "icc"
   ],
   [
    "ⵢⴰⵛⴽ",
    "he comes (in these phrases)",
    "v",
    "yack"
   ],
   [
    "ⵉⵇⵇⵍ",
    "he waits (after rad)",
    "v",
    "iqql"
   ],
   [
    "ⵉⵔⵎⵙ",
    "he understands (after rad)",
    "v",
    "irms"
   ],
   [
    "ⴷⵉⴽ",
    "with you",
    "prep",
    "dik"
   ],
   [
    "ⴰⵛⴽⵖ",
    "I come (in these phrases)",
    "v",
    "ackɣ"
   ],
   [
    "ⴽⵯⵜⵉⵖ",
    "I remember (after rad)",
    "v",
    "kʷtiɣ"
   ],
   [
    "ⵥⵕⵖ",
    "I see (after rad)",
    "v",
    "ẓṛɣ"
   ]
  ],
  "grammar": {
   "title": "Future actions with rad",
   "summary": "ⵔⴰⴷ ⵉⵛⵛ. means “He will eat.”",
   "body": [
    "The examples **ⵔⴰⴷ ⵉⵛⵛ.**, “He will eat,” and **ⵔⴰⴷ ⵉⵇⵇⵍ.**, “He will wait,” place **ⵔⴰⴷ** before the future action. Learn the verb forms in these models.",
    "A future yes/no question keeps the earlier question marker: **ⵉⵙ ⵔⴰⴷ ⵜⴼⵜⵓⴷ?** means “Will you go?” Notice the order **ⵉⵙ ⵔⴰⴷ** before the verb.",
    "**ⵔⴰⴷ ⴷ ⵢⴰⵛⴽ.**, “He will come,” and **ⵔⴰⴷ ⴷ ⴷⵉⴽ ⴰⵛⴽⵖ.**, “I will come with you,” include small words between the future marker and the verb. Preserve each complete phrase rather than assuming the verb always immediately follows **ⵔⴰⴷ**."
   ],
   "ex": [
    [
     "ⵔⴰⴷ ⵉⵛⵛ.",
     "rad icc. — He will eat."
    ],
    [
     "ⵔⴰⴷ ⵉⵇⵇⵍ.",
     "rad iqql. — He will wait."
    ],
    [
     "ⵉⵙ ⵔⴰⴷ ⵜⴼⵜⵓⴷ?",
     "is rad tftud? — Will you go?"
    ],
    [
     "ⵔⴰⴷ ⴷ ⵢⴰⵛⴽ.",
     "rad d yack. — He will come."
    ],
    [
     "ⵔⴰⴷ ⴷ ⴷⵉⴽ ⴰⵛⴽⵖ.",
     "rad d dik ackɣ. — I will come with you."
    ],
    [
     "ⵔⴰⴷ ⴽⵯⵜⵉⵖ ⴰⵢⴰⵏⵏ.",
     "rad kʷtiɣ ayann. — I'll remember that."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: He will eat.",
     [
      "ⵔⴰⴷ ⵉⵛⵛ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: He will wait.",
     [
      "ⵔⴰⴷ ⵉⵇⵇⵍ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Will you go?",
     [
      "ⵉⵙ ⵔⴰⴷ ⵜⴼⵜⵓⴷ?"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: He will come.",
     [
      "ⵔⴰⴷ ⴷ ⵢⴰⵛⴽ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I will come with you.",
     [
      "ⵔⴰⴷ ⴷ ⴷⵉⴽ ⴰⵛⴽⵖ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Agreeing on a plan",
   "lines": [
    [
     "A",
     "ⵉⵙ ⵔⴰⴷ ⵜⴼⵜⵓⴷ?",
     "is rad tftud? — Will you go?"
    ],
    [
     "B",
     "ⵔⴰⴷ ⴷ ⴷⵉⴽ ⴰⵛⴽⵖ.",
     "rad d dik ackɣ. — I will come with you."
    ],
    [
     "A",
     "ⵔⴰⴷ ⵉⵇⵇⵍ.",
     "rad iqql. — He will wait."
    ],
    [
     "B",
     "ⵔⴰⴷ ⴽⵯⵜⵉⵖ ⴰⵢⴰⵏⵏ.",
     "rad kʷtiɣ ayann. — I'll remember that."
    ],
    [
     "A",
     "ⵔⴰⴷ ⵉⵔⵎⵙ.",
     "rad irms. — He'll understand."
    ],
    [
     "B",
     "ⵔⴰⴷ ⵥⵕⵖ!",
     "rad ẓṛɣ! — I will see!"
    ]
   ],
   "qs": [
    {
     "q": "What does B promise in the first reply?",
     "a": [
      "To come with A."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "House and home",
  "goal": "Identify a home and recognize where objects and people are located.",
  "can": [
   "Recognize ⵜⵉⴳⵎⵎⵉ ⵉⵏⵓ as “my house.”",
   "Understand ⴳ ⵜⴰⵎⴰ ⵏ ⵜⵉⵏⵎⵍ as “near the school.”"
  ],
  "words": [
   [
    "ⵜⵉⴳⵎⵎⵉ",
    "house",
    "n",
    "tigmmi"
   ],
   [
    "ⵜⵖⵔⵎⵜ",
    "village (form in the example)",
    "n",
    "tɣrmt"
   ],
   [
    "ⵜⵍⵍⴰ",
    "is located (in the house example)",
    "v",
    "tlla"
   ],
   [
    "ⵏⵣⴷⵖ",
    "we live",
    "v",
    "nzdɣ"
   ],
   [
    "ⵜⴰⵎⴰ",
    "side; vicinity",
    "n",
    "tama"
   ],
   [
    "ⵏ",
    "of (in the location phrase)",
    "prep",
    "n"
   ],
   [
    "ⴽⵛⵎ",
    "enter",
    "v",
    "kcm"
   ],
   [
    "ⵜⴳⵎⵎⵉ",
    "house (form after s)",
    "n",
    "tgmmi"
   ],
   [
    "ⵜⵉⵙⵉⵜ",
    "mirror",
    "n",
    "tisit"
   ],
   [
    "ⵉⵇⵇⵉⵎ",
    "he sat",
    "v",
    "iqqim"
   ],
   [
    "ⵡⴰⴽⴰⵍ",
    "floor (form in the example)",
    "n",
    "wakal"
   ]
  ],
  "grammar": {
   "title": "A location after the home",
   "summary": "ⵜⵉⴳⵎⵎⵉ ⵉⵏⵓ ⵜⵍⵍⴰ ⴳ ⵜⵖⵔⵎⵜ ⴰⴷ. means “My house is in this village.”",
   "body": [
    "In **ⵜⵉⴳⵎⵎⵉ ⵉⵏⵓ ⵜⵍⵍⴰ ⴳ ⵜⵖⵔⵎⵜ ⴰⴷ.**, “My house is in this village,” the familiar possessive **ⵉⵏⵓ** follows the thing possessed. The location comes after **ⵜⵍⵍⴰ**.",
    "**ⵏⵣⴷⵖ ⴳ ⵜⴰⵎⴰ ⵏ ⵜⵉⵏⵎⵍ.** means “We live near the school.” Learn **ⴳ ⵜⴰⵎⴰ ⵏ** as the location expression demonstrated here.",
    "The noun for house appears differently in **ⴽⵛⵎ ⵙ ⵜⴳⵎⵎⵉ.**, “Go in the house.” Retain **ⵜⴳⵎⵎⵉ** in that phrase and **ⵜⵉⴳⵎⵎⵉ** in the statement about my house; these examples do not supply a complete rule for changing other nouns."
   ],
   "ex": [
    [
     "ⵜⵉⴳⵎⵎⵉ ⵉⵏⵓ ⵜⵍⵍⴰ ⴳ ⵜⵖⵔⵎⵜ ⴰⴷ.",
     "tigmmi inu tlla g tɣrmt ad. — My house is in this village."
    ],
    [
     "ⵏⵣⴷⵖ ⴳ ⵜⴰⵎⴰ ⵏ ⵜⵉⵏⵎⵍ.",
     "nzdɣ g tama n tinml. — We live near the school."
    ],
    [
     "ⴽⵛⵎ ⵙ ⵜⴳⵎⵎⵉ.",
     "kcm s tgmmi. — Go in the house."
    ],
    [
     "ⵙⵎⵓⵇⵇⵍ ⴳ ⵜⵉⵙⵉⵜ!",
     "smuqql g tisit! — Look in the mirror!"
    ],
    [
     "ⵉⵇⵇⵉⵎ ⴳ ⵡⴰⴽⴰⵍ.",
     "iqqim g wakal. — He sat on the floor."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: My house is in this village.",
     [
      "ⵜⵉⴳⵎⵎⵉ ⵉⵏⵓ ⵜⵍⵍⴰ ⴳ ⵜⵖⵔⵎⵜ ⴰⴷ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: We live near the school.",
     [
      "ⵏⵣⴷⵖ ⴳ ⵜⴰⵎⴰ ⵏ ⵜⵉⵏⵎⵍ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Go in the house.",
     [
      "ⴽⵛⵎ ⵙ ⵜⴳⵎⵎⵉ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Look in the mirror!",
     [
      "ⵙⵎⵓⵇⵇⵍ ⴳ ⵜⵉⵙⵉⵜ!"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: He sat on the floor.",
     [
      "ⵉⵇⵇⵉⵎ ⴳ ⵡⴰⴽⴰⵍ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A visitor arrives",
   "lines": [
    [
     "A",
     "ⴱⵔⵔⴽ.",
     "brrk. — Welcome."
    ],
    [
     "B",
     "ⵜⵉⴳⵎⵎⵉ ⵉⵏⵓ ⵜⵍⵍⴰ ⴳ ⵜⵖⵔⵎⵜ ⴰⴷ.",
     "tigmmi inu tlla g tɣrmt ad. — My house is in this village."
    ],
    [
     "A",
     "ⵏⵣⴷⵖ ⴳ ⵜⴰⵎⴰ ⵏ ⵜⵉⵏⵎⵍ.",
     "nzdɣ g tama n tinml. — We live near the school."
    ],
    [
     "B",
     "ⴷⵉⵏⵏ ⴰ ⴳ ⴷⴷⵔⵖ.",
     "dinn a g ddrɣ. — That's where I live."
    ],
    [
     "A",
     "ⴽⵛⵎ ⵙ ⵜⴳⵎⵎⵉ.",
     "kcm s tgmmi. — Go in the house."
    ],
    [
     "B",
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ]
   ],
   "qs": [
    {
     "q": "What landmark is near the speakers’ home?",
     "a": [
      "The school."
     ]
    }
   ]
  },
  "text": {
   "title": "A home near the school",
   "kind": "Article",
   "paras": [
    [
     "ⵜⵉⴳⵎⵎⵉ ⵉⵏⵓ ⵜⵍⵍⴰ ⴳ ⵜⵖⵔⵎⵜ ⴰⴷ. ⵏⵣⴷⵖ ⴳ ⵜⴰⵎⴰ ⵏ ⵜⵉⵏⵎⵍ.",
     "tigmmi inu tlla g tɣrmt ad. nzdɣ g tama n tinml. — My house is in this village. We live near the school."
    ],
    [
     "ⵉⵍⵍⴰ ⵟⵓⵎ ⴳ ⵓⵅⵅⴰⵎ. ⵉⵇⵇⵉⵎ ⴳ ⵡⴰⴽⴰⵍ.",
     "illa ṭum g uxxam. iqqim g wakal. — Tom's home. He sat on the floor."
    ],
    [
     "ⴽⵛⵎ ⵙ ⵜⴳⵎⵎⵉ. ⵙⵎⵓⵇⵇⵍ ⴳ ⵜⵉⵙⵉⵜ!",
     "kcm s tgmmi. smuqql g tisit! — Go in the house. Look in the mirror!"
    ]
   ],
   "qs": [
    {
     "q": "Where is the house?",
     "a": [
      "In this village."
     ]
    },
    {
     "q": "What is near the home?",
     "a": [
      "The school."
     ]
    },
    {
     "q": "Where did he sit?",
     "a": [
      "On the floor."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Invitations and arrangements",
  "goal": "Ask about going together and recognize whether someone can come.",
  "can": [
   "Recognize ⵥⴹⴰⵕⵖ ⴰⴷ ⴷ ⴰⵛⴽⵖ. as an offer to come.",
   "Understand ⵏⵖⵉⵢ ⴰⴷ ⵏⴷⴷⵓ. when making an arrangement."
  ],
  "words": [
   [
    "ⵥⴹⴰⵕⵖ",
    "I can",
    "v",
    "ẓḍaṛɣ"
   ],
   [
    "ⴰⴷ",
    "link before the action in these ability phrases",
    "particle",
    "ad"
   ],
   [
    "ⴰⵡⵙⵖ",
    "I help (after ad)",
    "v",
    "awsɣ"
   ],
   [
    "ⵏⵖⵉⵢ",
    "we can",
    "v",
    "nɣiy"
   ],
   [
    "ⵏⴷⴷⵓ",
    "we go (after ad)",
    "v",
    "nddu"
   ],
   [
    "ⵜⵖⵉⵢⴷ",
    "you may; you can",
    "v",
    "tɣiyd"
   ],
   [
    "ⵜⴷⴷⵓⴷ",
    "you go (after ad)",
    "v",
    "tddud"
   ],
   [
    "ⵉⵣⵎⵔ",
    "he can",
    "v",
    "izmr"
   ],
   [
    "ⵟⵓⵎ ⵉⵔⴰ ⴽⵏ ⵖⵉⴷ",
    "Tom wants you here",
    "phrase",
    "ṭum ira kn ɣid"
   ],
   [
    "ⵖⵉⴷ",
    "here",
    "adv",
    "ɣid"
   ]
  ],
  "grammar": {
   "title": "Ability followed by ad",
   "summary": "ⵥⴹⴰⵕⵖ ⴰⴷ ⴷ ⴰⵛⴽⵖ. means “I can come.”",
   "body": [
    "To accept an arrangement, learn **ⵥⴹⴰⵕⵖ ⴰⴷ ⴷ ⴰⵛⴽⵖ.**, “I can come.” The ability expression is followed by **ⴰⴷ** and the action phrase.",
    "Compare **ⵥⴹⴰⵕⵖ ⴰⴷ ⴰⵡⵙⵖ.**, “I can help,” with **ⵏⵖⵉⵢ ⴰⴷ ⵏⴷⴷⵓ.**, “We can go.” Each has its own attested forms for the speaker or group. Learn both sides of **ⴰⴷ** together.",
    "**ⵉⵣⵎⵔ ⴰⴷ ⴷ ⵢⴰⵛⴽ.** reports “He can come.” **ⵜⵖⵉⵢⴷ ⴰⴷ ⵜⴷⴷⵓⴷ.** gives permission: “You may go.” The English function differs, so use the complete model that fits the arrangement."
   ],
   "ex": [
    [
     "ⵥⴹⴰⵕⵖ ⴰⴷ ⴷ ⴰⵛⴽⵖ.",
     "ẓḍaṛɣ ad d ackɣ. — I can come."
    ],
    [
     "ⵥⴹⴰⵕⵖ ⴰⴷ ⴰⵡⵙⵖ.",
     "ẓḍaṛɣ ad awsɣ. — I can help."
    ],
    [
     "ⵏⵖⵉⵢ ⴰⴷ ⵏⴷⴷⵓ.",
     "nɣiy ad nddu. — We can go."
    ],
    [
     "ⵉⵣⵎⵔ ⴰⴷ ⴷ ⵢⴰⵛⴽ.",
     "izmr ad d yack. — He can come."
    ],
    [
     "ⵜⵖⵉⵢⴷ ⴰⴷ ⵜⴷⴷⵓⴷ.",
     "tɣiyd ad tddud. — You may go."
    ],
    [
     "ⵟⵓⵎ ⵉⵔⴰ ⴽⵏ ⵖⵉⴷ.",
     "ṭum ira kn ɣid. — Tom wants you here."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: I can come.",
     [
      "ⵥⴹⴰⵕⵖ ⴰⴷ ⴷ ⴰⵛⴽⵖ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I can help.",
     [
      "ⵥⴹⴰⵕⵖ ⴰⴷ ⴰⵡⵙⵖ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: We can go.",
     [
      "ⵏⵖⵉⵢ ⴰⴷ ⵏⴷⴷⵓ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: He can come.",
     [
      "ⵉⵣⵎⵔ ⴰⴷ ⴷ ⵢⴰⵛⴽ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: You may go.",
     [
      "ⵜⵖⵉⵢⴷ ⴰⴷ ⵜⴷⴷⵓⴷ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Joining Tom",
   "lines": [
    [
     "A",
     "ⵟⵓⵎ ⵉⵔⴰ ⴽⵏ ⵖⵉⴷ.",
     "ṭum ira kn ɣid. — Tom wants you here."
    ],
    [
     "B",
     "ⵥⴹⴰⵕⵖ ⴰⴷ ⴷ ⴰⵛⴽⵖ.",
     "ẓḍaṛɣ ad d ackɣ. — I can come."
    ],
    [
     "A",
     "ⵜⵍⴽⵎ ⵜⵉⵣⵉ.",
     "tlkm tizi. — It's time."
    ],
    [
     "B",
     "ⵉⵙ ⵏⵥⴹⴰⵕ ⴰⴷ ⵏⴼⵜⵓ?",
     "is nẓḍaṛ ad nftu? — Can we go?"
    ],
    [
     "A",
     "ⵏⵖⵉⵢ ⴰⴷ ⵏⴷⴷⵓ.",
     "nɣiy ad nddu. — We can go."
    ],
    [
     "B",
     "ⵔⴰⴷ ⴷ ⴷⵉⴽ ⴰⵛⴽⵖ.",
     "rad d dik ackɣ. — I will come with you."
    ]
   ],
   "qs": [
    {
     "q": "Who wants the other people to come?",
     "a": [
      "Tom."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Requests and instructions",
  "goal": "Ask for help and follow simple instructions involving books or keys.",
  "can": [
   "Use ⴰⵎⵓⵔ ⵏⵏⴽ ⴰⵡⵙ ⵉⵢⵉ. for help.",
   "Recognize instructions beginning ⵖⵔ, ⵇⵇⵏ and ⵙⵉⵜⵜⵉ."
  ],
  "words": [
   [
    "ⴰⵡⵙ",
    "help",
    "v",
    "aws"
   ],
   [
    "ⵉⵢⵉ",
    "me; to me (in these requests)",
    "particle",
    "iyi"
   ],
   [
    "ⵖⵔ",
    "read; call (depending on phrase)",
    "v",
    "ɣr"
   ],
   [
    "ⵇⵇⵏ",
    "close",
    "v",
    "qqn"
   ],
   [
    "ⵙⵙⴼⵍⴷ",
    "listen",
    "v",
    "ssfld"
   ],
   [
    "ⵙⵉⵜⵜⵉ",
    "put away (in the example)",
    "v",
    "sitti"
   ],
   [
    "ⵉⴷⵍⵉⵙⵏ",
    "books",
    "n",
    "idlisn"
   ],
   [
    "ⵏⵏⴽ",
    "your",
    "particle",
    "nnk"
   ],
   [
    "ⵜⵉⵙⵓⵔⴰ",
    "keys",
    "n",
    "tisura"
   ],
   [
    "ⴰⵎⵥ",
    "get; take",
    "v",
    "amẓ"
   ]
  ],
  "grammar": {
   "title": "A short instruction and its object",
   "summary": "ⵖⵔ ⵜ. means “Read it,” with the object after the instruction.",
   "body": [
    "Compare **ⵖⵔ ⵜ.**, “Read it,” and **ⵇⵇⵏ ⵜ!**, “Close it!” In both short instructions the action comes first and **ⵜ** stands for the object.",
    "A named object can follow the instruction: **ⴰⵎⵥ ⵜⵉⵙⵓⵔⴰ ⵏⵏⴽ.** means “Get your keys.” The possessive **ⵏⵏⴽ** comes after the keys. Keep the longer instruction **ⵙⵉⵜⵜⵉ ⵏⵏ ⵉⴷⵍⵉⵙⵏ ⵏⵏⴽ.**, “Put your books away,” as a complete model.",
    "For a polite request, **ⴰⵎⵓⵔ ⵏⵏⴽ ⴰⵡⵙ ⵉⵢⵉ.** means “Please help me.” The polite expression comes first here. The one-word instruction **ⵙⵙⴼⵍⴷ!**, “Listen!”, needs no object in the supplied example."
   ],
   "ex": [
    [
     "ⵖⵔ ⵜ.",
     "ɣr t. — Read it."
    ],
    [
     "ⵇⵇⵏ ⵜ!",
     "qqn t! — Close it!"
    ],
    [
     "ⴰⵎⵥ ⵜⵉⵙⵓⵔⴰ ⵏⵏⴽ.",
     "amẓ tisura nnk. — Get your keys."
    ],
    [
     "ⵙⵉⵜⵜⵉ ⵏⵏ ⵉⴷⵍⵉⵙⵏ ⵏⵏⴽ.",
     "sitti nn idlisn nnk. — Put your books away."
    ],
    [
     "ⴰⵎⵓⵔ ⵏⵏⴽ ⴰⵡⵙ ⵉⵢⵉ.",
     "amur nnk aws iyi. — Please help me."
    ],
    [
     "ⵙⵙⴼⵍⴷ!",
     "ssfld! — Listen!"
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: Read it.",
     [
      "ⵖⵔ ⵜ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Close it!",
     [
      "ⵇⵇⵏ ⵜ!"
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Get your keys.",
     [
      "ⴰⵎⵥ ⵜⵉⵙⵓⵔⴰ ⵏⵏⴽ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Put your books away.",
     [
      "ⵙⵉⵜⵜⵉ ⵏⵏ ⵉⴷⵍⵉⵙⵏ ⵏⵏⴽ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Please help me.",
     [
      "ⴰⵎⵓⵔ ⵏⵏⴽ ⴰⵡⵙ ⵉⵢⵉ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Packing up before leaving",
   "lines": [
    [
     "A",
     "ⴰⵎⵓⵔ ⵏⵏⴽ ⴰⵡⵙ ⵉⵢⵉ.",
     "amur nnk aws iyi. — Please help me."
    ],
    [
     "B",
     "ⵥⴹⴰⵕⵖ ⴰⴷ ⴰⵡⵙⵖ.",
     "ẓḍaṛɣ ad awsɣ. — I can help."
    ],
    [
     "A",
     "ⵙⵉⵜⵜⵉ ⵏⵏ ⵉⴷⵍⵉⵙⵏ ⵏⵏⴽ.",
     "sitti nn idlisn nnk. — Put your books away."
    ],
    [
     "B",
     "ⵜⵉⵙⵓⵔⴰ, ⴰⵎⵓⵔ ⵏⵏⴽ.",
     "tisura, amur nnk. — The keys, please."
    ],
    [
     "A",
     "ⴰⵎⵥ ⵜⵉⵙⵓⵔⴰ ⵏⵏⴽ.",
     "amẓ tisura nnk. — Get your keys."
    ],
    [
     "B",
     "ⵜⴰⵏⵎⵎⵉⵔⵜ ⴰ ⵟⵓⵎ.",
     "tanmmirt a ṭum. — Thanks, Tom."
    ]
   ],
   "qs": [
    {
     "q": "What needs to be put away?",
     "a": [
      "The books."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Feelings and opinions",
  "goal": "Recognize a feeling and distinguish an impression from a direct statement.",
  "can": [
   "Recognize ⵉⵔⵡⴰⵙ ⵉⵙ ⵉⵔⴼⴰ. as an impression of anger.",
   "Understand ⴷⴰ ⵉⵜⵜⵓⵎⴰⵏ ⵟⵓⵎ ⵉⵖⵉⵍⴼ. and a short expression of trust."
  ],
  "words": [
   [
    "ⵉⵔⵡⴰⵙ",
    "it seems; sounds",
    "v",
    "irwas"
   ],
   [
    "ⵉⵔⴼⴰ",
    "he is angry",
    "v",
    "irfa"
   ],
   [
    "ⵉⵜⵜⵓⵎⴰⵏ",
    "looks; appears (in this example)",
    "v",
    "ittuman"
   ],
   [
    "ⵉⵖⵉⵍⴼ",
    "sad (in this example)",
    "v",
    "iɣilf"
   ],
   [
    "ⵜⵜⴼⵍⴰⵙⵖ",
    "I trust",
    "v",
    "ttflasɣ"
   ],
   [
    "ⴳⵉⵙ",
    "in him (in the trust phrase)",
    "prep",
    "gis"
   ],
   [
    "ⵜⵓⴷⵔⵜ",
    "life",
    "n",
    "tudrt"
   ],
   [
    "ⵜⵎⵔⴰ",
    "is hard",
    "v",
    "tmra"
   ],
   [
    "ⵉⵛⵡⴰ",
    "marvellous",
    "phrase",
    "icwa"
   ],
   [
    "ⵎⵎⵔⵖ",
    "I am glad",
    "v",
    "mmrɣ"
   ],
   [
    "ⵍⵍⵉⵖ",
    "when (in the glad-to-see-you phrase)",
    "conj",
    "lliɣ"
   ]
  ],
  "grammar": {
   "title": "Expressing an impression",
   "summary": "ⵉⵔⵡⴰⵙ ⵉⵙ ⵉⵔⴼⴰ. means “He sounds angry.”",
   "body": [
    "The complete phrase **ⵉⵔⵡⴰⵙ ⵉⵙ ⵉⵔⴼⴰ.** reports an impression: “He sounds angry.” Here **ⵉⵙ** occurs inside a statement, so its function is different from the question opener learned earlier.",
    "Another impression is **ⴷⴰ ⵉⵜⵜⵓⵎⴰⵏ ⵟⵓⵎ ⵉⵖⵉⵍⴼ.**, “Tom looks sad.” The sentence names Tom between the expression for appearing and the feeling. Learn this sequence without inventing new adjective forms.",
    "For a direct personal stance, use **ⴷⴰ ⴳⵉⵙ ⵜⵜⴼⵍⴰⵙⵖ.**, “I trust him.” For a welcoming feeling, learn **ⵎⵎⵔⵖ ⵍⵍⵉⵖ ⴽⵎ ⵥⵕⵉⵖ.**, “I am glad to see you,” as a complete expression."
   ],
   "ex": [
    [
     "ⵉⵔⵡⴰⵙ ⵉⵙ ⵉⵔⴼⴰ.",
     "irwas is irfa. — He sounds angry."
    ],
    [
     "ⴷⴰ ⵉⵜⵜⵓⵎⴰⵏ ⵟⵓⵎ ⵉⵖⵉⵍⴼ.",
     "da ittuman ṭum iɣilf. — Tom looks sad."
    ],
    [
     "ⴷⴰ ⴳⵉⵙ ⵜⵜⴼⵍⴰⵙⵖ.",
     "da gis ttflasɣ. — I trust him."
    ],
    [
     "ⵎⵎⵔⵖ ⵍⵍⵉⵖ ⴽⵎ ⵥⵕⵉⵖ.",
     "mmrɣ lliɣ km ẓṛiɣ. — I'm glad to see you."
    ],
    [
     "ⵜⵓⴷⵔⵜ ⵜⵎⵔⴰ.",
     "tudrt tmra. — Life is hard."
    ],
    [
     "ⵉⵛⵡⴰ.",
     "icwa. — Marvellous."
    ]
   ],
   "drills": [
    [
     "Say in Standard Moroccan Tamazight: He sounds angry.",
     [
      "ⵉⵔⵡⴰⵙ ⵉⵙ ⵉⵔⴼⴰ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Tom looks sad.",
     [
      "ⴷⴰ ⵉⵜⵜⵓⵎⴰⵏ ⵟⵓⵎ ⵉⵖⵉⵍⴼ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I trust him.",
     [
      "ⴷⴰ ⴳⵉⵙ ⵜⵜⴼⵍⴰⵙⵖ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: I'm glad to see you.",
     [
      "ⵎⵎⵔⵖ ⵍⵍⵉⵖ ⴽⵎ ⵥⵕⵉⵖ."
     ]
    ],
    [
     "Say in Standard Moroccan Tamazight: Life is hard.",
     [
      "ⵜⵓⴷⵔⵜ ⵜⵎⵔⴰ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Friends discuss Tom",
   "lines": [
    [
     "A",
     "ⵎⵎⵔⵖ ⵍⵍⵉⵖ ⴽⵎ ⵥⵕⵉⵖ.",
     "mmrɣ lliɣ km ẓṛiɣ. — I'm glad to see you."
    ],
    [
     "B",
     "ⴱⵔⵔⴽ.",
     "brrk. — Welcome."
    ],
    [
     "A",
     "ⴷⴰ ⵉⵜⵜⵓⵎⴰⵏ ⵟⵓⵎ ⵉⵖⵉⵍⴼ.",
     "da ittuman ṭum iɣilf. — Tom looks sad."
    ],
    [
     "B",
     "ⵜⵓⴷⵔⵜ ⵜⵎⵔⴰ.",
     "tudrt tmra. — Life is hard."
    ],
    [
     "A",
     "ⵉⵣⵎⵔ ⴰⴷ ⴷ ⵢⴰⵛⴽ.",
     "izmr ad d yack. — He can come."
    ],
    [
     "B",
     "ⵉⵛⵡⴰ.",
     "icwa. — Marvellous."
    ]
   ],
   "qs": [
    {
     "q": "How does Tom look?",
     "a": [
      "Sad."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words in Standard Moroccan Tamazight as several short notes about meeting friends. Use the supplied sentences for greetings, feelings, impressions, trust and plans to meet again. Reuse complete expressions when the same situation recurs. Keep the people referred to clear and preserve attested verb forms.",
   "sub": "Supported expressions for a feeling and an impression, a statement of trust, and familiar meeting or future expressions. Expand beyond the short model with additional notes to reach the requested length.",
   "use": [
    "ⵉⵔⵡⴰⵙ",
    "ⵉⵖⵉⵍⴼ",
    "ⵜⵜⴼⵍⴰⵙⵖ"
   ],
   "model": [
    "ⵎⵎⵔⵖ ⵍⵍⵉⵖ ⴽⵎ ⵥⵕⵉⵖ. ⴷⴰ ⵉⵜⵜⵓⵎⴰⵏ ⵟⵓⵎ ⵉⵖⵉⵍⴼ. ⵉⵔⵡⴰⵙ ⵉⵙ ⵉⵔⴼⴰ. ⴷⴰ ⴳⵉⵙ ⵜⵜⴼⵍⴰⵙⵖ. ⵜⵓⴷⵔⵜ ⵜⵎⵔⴰ. ⵉⵛⵡⴰ.",
    "The model separates a personal feeling, two impressions of Tom, and an expression of trust."
   ]
  }
 }
])['zgh'];
export default makeCourse({
  id: 'zgh', catalogId: 'zgh', name: "Standard Moroccan Tamazight", variety: "Standard Moroccan Tamazight — foundation course built from attested corpus material",
  script: 'tifinagh', dir: 'ltr', bcp47: "zgh", tts: ["zgh"], sr: "zgh", hue: 36, emblem: "ⴰ", translit: true, charTokens: false,
  review: 'Model-assisted authoring from the language’s licensed corpora, every word and sentence attested there (97% of its sentences are quoted verbatim from the corpora, the rest composed from attested words); awaiting native-speaker review. Report any error from the item menu.',
  sources: b.sources, persons: [],
  units: b.units, vocab: b.vocab, grammar: b.grammar, dialogues: b.dialogues, texts: b.texts, scenarios: b.scenarios || [], writing: b.writing || [],
});
