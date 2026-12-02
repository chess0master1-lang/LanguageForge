import { makeCourse } from './_make.js';
import { advBlock } from './_adv.js';

// Gronings A1–A2 foundation course: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs)
// from the language's licensed corpora; every target-language string attested by scripts/curriculum/attest.mjs (89% of its sentences are quoted verbatim from the corpora, the rest composed from attested words).
// Model-assisted authoring; awaiting native-speaker review.
const b = advBlock('gos', 1, [
 {
  "level": "A1",
  "title": "Greetings and names",
  "goal": "Greet someone, give your name and introduce a teacher.",
  "can": [
   "I can greet someone with Moi.",
   "I can introduce myself with Ik bin and a name.",
   "I can ask how someone is with Hou wordt t?"
  ],
  "words": [
   [
    "Moi",
    "hi",
    "phrase"
   ],
   [
    "Hou wordt t",
    "how are you",
    "phrase"
   ],
   [
    "Ik bin",
    "I am",
    "phrase"
   ],
   [
    "k Bin",
    "I am",
    "phrase"
   ],
   [
    "Tom",
    "Tom",
    "n"
   ],
   [
    "doe",
    "you",
    "phrase"
   ],
   [
    "bist",
    "are, with doe",
    "v"
   ],
   [
    "jong",
    "young",
    "adj"
   ],
   [
    "ook",
    "also",
    "adv"
   ],
   [
    "leroar",
    "teacher",
    "n"
   ]
  ],
  "grammar": {
   "title": "Introducing someone with bin and is",
   "summary": "Ik bin ook leroar. means “I am also a teacher.”",
   "body": [
    "Start with **Moi.**, meaning “Hi.” The attested question **Hou wordt t?** means “How are you?” Learn this greeting as a whole expression.",
    "The sentence **Ik bin ook leroar.** means “I am also a teacher”: **Ik bin** supplies “I am”, and **ook** adds “also”. For a minimal name introduction, reuse that pattern as **Ik bin Tom.**",
    "Compare **Tom is jong.** with **Doe bist vroug.** The first uses **is** with Tom; the second uses **bist** with **doe**, “you”. The short first-person form appears in **k Bin staark.** Learn these observed combinations rather than guessing other forms."
   ],
   "ex": [
    [
     "Moi.",
     "Hi."
    ],
    [
     "Hou wordt t?",
     "How are you?"
    ],
    [
     "Ik bin ook leroar.",
     "I'm also a teacher."
    ],
    [
     "Tom is jong.",
     "Tom's young."
    ],
    [
     "k Bin staark.",
     "I'm strong."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: Hi.",
     [
      "Moi."
     ]
    ],
    [
     "Say in Gronings: How are you?",
     [
      "Hou wordt t?"
     ]
    ],
    [
     "Say in Gronings: I'm also a teacher.",
     [
      "Ik bin ook leroar."
     ]
    ],
    [
     "Say in Gronings: Tom's young.",
     [
      "Tom is jong."
     ]
    ],
    [
     "Say in Gronings: I'm strong.",
     [
      "k Bin staark."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting a teacher",
   "lines": [
    [
     "A",
     "Moi.",
     "Hi."
    ],
    [
     "B",
     "Moi.",
     "Hi."
    ],
    [
     "A",
     "Ik bin Tom.",
     "I am Tom."
    ],
    [
     "B",
     "Hou wordt t?",
     "How are you?"
    ],
    [
     "A",
     "k Bin staark.",
     "I am strong."
    ],
    [
     "B",
     "Doe bist leroar?",
     "You are a teacher?"
    ],
    [
     "A",
     "Ik bin ook leroar.",
     "I'm also a teacher."
    ],
    [
     "B",
     "Doe bist jong.",
     "You are young."
    ]
   ],
   "qs": [
    {
     "q": "What is speaker A’s name?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What job does speaker B mention?",
     "a": [
      "Teacher",
      "A teacher"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Family and people",
  "goal": "Identify family members and say whose relative someone is.",
  "can": [
   "I can recognize mien, dien and joen in family phrases.",
   "I can ask about parents with Binnen dat dien olders?"
  ],
  "words": [
   [
    "mien",
    "my",
    "phrase"
   ],
   [
    "dien",
    "your",
    "phrase"
   ],
   [
    "joen",
    "your",
    "phrase"
   ],
   [
    "voader",
    "father",
    "n"
   ],
   [
    "moeke",
    "mom",
    "n"
   ],
   [
    "femilie",
    "family",
    "n"
   ],
   [
    "olders",
    "parents",
    "n"
   ],
   [
    "kiender",
    "children",
    "n"
   ],
   [
    "man",
    "husband",
    "n"
   ],
   [
    "kennen",
    "know",
    "v"
   ]
  ],
  "grammar": {
   "title": "Possessive words before family nouns",
   "summary": "k Ken joen voader. means “I know your father.”",
   "body": [
    "In **k Ken joen voader.**, **joen voader** means “your father”. Keep the possessive word before the family noun, as in this example.",
    "**Binnen dat dien olders?** asks “Are those your parents?” Here **dien olders** is another attested phrase for talking about someone’s family. The examples contain both **dien** and **joen**; they do not establish when a speaker must choose one over the other.",
    "**Mien man is Kanadees.** gives **mien man**, “my husband”, while **Woar is zien femilie?** gives **zien femilie**, “his family”. These phrases let you identify a relationship before saying more about the person."
   ],
   "ex": [
    [
     "k Ken joen voader.",
     "I know your father."
    ],
    [
     "Binnen dat dien olders?",
     "Are those your parents?"
    ],
    [
     "Mien man is Kanadees.",
     "My husband is Canadian."
    ],
    [
     "Woar is zien femilie?",
     "Where is his family?"
    ],
    [
     "Wie kennen heur nait.",
     "We don't know her."
    ],
    [
     "Tom haar gain kiender.",
     "Tom didn't have any children."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: I know your father.",
     [
      "k Ken joen voader."
     ]
    ],
    [
     "Say in Gronings: Are those your parents?",
     [
      "Binnen dat dien olders?"
     ]
    ],
    [
     "Say in Gronings: My husband is Canadian.",
     [
      "Mien man is Kanadees."
     ]
    ],
    [
     "Say in Gronings: Where is his family?",
     [
      "Woar is zien femilie?"
     ]
    ],
    [
     "Say in Gronings: We don't know her.",
     [
      "Wie kennen heur nait."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at family photographs",
   "lines": [
    [
     "A",
     "Binnen dat dien olders?",
     "Are those your parents?"
    ],
    [
     "B",
     "Ja!",
     "Yes!"
    ],
    [
     "A",
     "k Ken joen voader.",
     "I know your father."
    ],
    [
     "B",
     "Moeke is hier.",
     "Mom is here."
    ],
    [
     "A",
     "Woar is dien man?",
     "Where is your husband?"
    ],
    [
     "B",
     "Mien man is hier.",
     "My husband is here."
    ],
    [
     "A",
     "Woar is zien femilie?",
     "Where is his family?"
    ],
    [
     "B",
     "Zien kiender binnen hier.",
     "His children are here."
    ]
   ],
   "qs": [
    {
     "q": "Who does speaker A already know?",
     "a": [
      "Speaker B’s father",
      "The father"
     ]
    },
    {
     "q": "Where is the husband?",
     "a": [
      "Here"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Food and drink",
  "goal": "Ask for coffee and say which simple foods you want or like.",
  "can": [
   "I can ask for coffee with Mag k n kop kovvie?",
   "I can say k Wil aaier and k Hol van aaier."
  ],
  "words": [
   [
    "kovvie",
    "coffee",
    "n"
   ],
   [
    "kop",
    "cup",
    "n"
   ],
   [
    "aaier",
    "eggs",
    "n"
   ],
   [
    "eten",
    "eat",
    "v"
   ],
   [
    "lekker",
    "tasty",
    "adj"
   ],
   [
    "drinken",
    "drink",
    "v"
   ],
   [
    "bier",
    "beer",
    "n"
   ],
   [
    "k Hol van",
    "I like or love",
    "phrase"
   ],
   [
    "k Wil",
    "I want",
    "phrase"
   ],
   [
    "Mag k",
    "may I have",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Food after Wil and Hol van",
   "summary": "k Wil aaier. means “I want eggs.”",
   "body": [
    "The attested pair **k Wil aaier.** and **k Hol van aaier.** contrasts a wish with a liking: “I want eggs” and “I like eggs”. Keep **van** in the second expression.",
    "**k Mag bier.** means “I like beer”. Learn this as another attested way to express a liking; compare its whole meaning with **k Hol van aaier.**",
    "For a request, learn **Mag k n kop kovvie?**, “A cup of coffee, please.” The order **Mag k** occurs in this question, while **k Mag** occurs in the statement **k Mag bier.**"
   ],
   "ex": [
    [
     "k Wil aaier.",
     "I want eggs."
    ],
    [
     "k Hol van aaier.",
     "I like eggs."
    ],
    [
     "k Mag bier.",
     "I like beer."
    ],
    [
     "Mag k n kop kovvie?",
     "A cup of coffee, please."
    ],
    [
     "Is t lekker?",
     "Is it tasty?"
    ],
    [
     "Kin k eten?",
     "Can I eat?"
    ]
   ],
   "drills": [
    [
     "Say in Gronings: I want eggs.",
     [
      "k Wil aaier."
     ]
    ],
    [
     "Say in Gronings: I like eggs.",
     [
      "k Hol van aaier."
     ]
    ],
    [
     "Say in Gronings: I like beer.",
     [
      "k Mag bier."
     ]
    ],
    [
     "Say in Gronings: A cup of coffee, please.",
     [
      "Mag k n kop kovvie?"
     ]
    ],
    [
     "Say in Gronings: Is it tasty?",
     [
      "Is t lekker?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the table",
   "lines": [
    [
     "A",
     "Mag k n kop kovvie?",
     "A cup of coffee, please."
    ],
    [
     "B",
     "Ja!",
     "Yes!"
    ],
    [
     "A",
     "k Wil aaier.",
     "I want eggs."
    ],
    [
     "B",
     "Kin k eten?",
     "Can I eat?"
    ],
    [
     "A",
     "Ja, k Hol van aaier.",
     "Yes, I like eggs."
    ],
    [
     "B",
     "Is t lekker?",
     "Is it tasty?"
    ],
    [
     "A",
     "Ja, t is lekker.",
     "Yes, it is tasty."
    ],
    [
     "B",
     "Zellen wie n kop kovvie drinken?",
     "Shall we drink a cup of coffee?"
    ]
   ],
   "qs": [
    {
     "q": "What drink does speaker A request?",
     "a": [
      "Coffee",
      "A cup of coffee"
     ]
    },
    {
     "q": "What food does speaker A want?",
     "a": [
      "Eggs"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Getting around",
  "goal": "Ask where someone is and request permission to walk or sit.",
  "can": [
   "I can ask Woar is hai?",
   "I can ask permission with Kin k hier zitten?",
   "I can recognize mit bus as “by bus”."
  ],
  "words": [
   [
    "woar",
    "where",
    "adv"
   ],
   [
    "hier",
    "here",
    "adv"
   ],
   [
    "doar",
    "there",
    "adv"
   ],
   [
    "bus",
    "bus",
    "n"
   ],
   [
    "mit",
    "with or by",
    "prep"
   ],
   [
    "lopen",
    "walk",
    "v"
   ],
   [
    "zitten",
    "sit",
    "v"
   ],
   [
    "goan",
    "go",
    "v"
   ],
   [
    "komt",
    "comes",
    "v"
   ],
   [
    "ons",
    "our",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Questions with Kin k",
   "summary": "Kin k hier zitten? means “Can I sit here?”",
   "body": [
    "**Kin k hier zitten?** asks permission to sit here. The question begins with **Kin k**, and the action word **zitten** comes after **hier**.",
    "The same frame appears in **Kin k doar lopen?**, “Can I walk there?” Compare **hier**, “here”, with **doar**, “there”, in these two attested questions.",
    "In the statement **k Kin goan.**, “I can go”, **k** comes before **Kin**. Compare this order with **Kin k doar lopen?**; practise these short statement and question patterns."
   ],
   "ex": [
    [
     "Kin k hier zitten?",
     "Can I sit here?"
    ],
    [
     "Kin k doar lopen?",
     "Can I walk there?"
    ],
    [
     "k Kin goan.",
     "I can go."
    ],
    [
     "Doar is ons bus.",
     "There's our bus."
    ],
    [
     "Hai komt mit bus.",
     "He comes by bus."
    ],
    [
     "Woar is hai?",
     "Where is he?"
    ]
   ],
   "drills": [
    [
     "Say in Gronings: Can I sit here?",
     [
      "Kin k hier zitten?"
     ]
    ],
    [
     "Say in Gronings: Can I walk there?",
     [
      "Kin k doar lopen?"
     ]
    ],
    [
     "Say in Gronings: I can go.",
     [
      "k Kin goan."
     ]
    ],
    [
     "Say in Gronings: There's our bus.",
     [
      "Doar is ons bus."
     ]
    ],
    [
     "Say in Gronings: He comes by bus.",
     [
      "Hai komt mit bus."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the bus stop",
   "lines": [
    [
     "A",
     "Woar is hai?",
     "Where is he?"
    ],
    [
     "B",
     "Hai komt mit bus.",
     "He comes by bus."
    ],
    [
     "A",
     "Doar is ons bus.",
     "There's our bus."
    ],
    [
     "B",
     "Kin k doar lopen?",
     "Can I walk there?"
    ],
    [
     "A",
     "Ja!",
     "Yes!"
    ],
    [
     "B",
     "Kin k hier zitten?",
     "Can I sit here?"
    ],
    [
     "A",
     "Ja!",
     "Yes!"
    ],
    [
     "B",
     "k Kin goan.",
     "I can go."
    ]
   ],
   "qs": [
    {
     "q": "How does the person they are waiting for travel?",
     "a": [
      "By bus"
     ]
    },
    {
     "q": "What does B ask permission to do after walking?",
     "a": [
      "Sit here",
      "Sit"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Colours and qualities",
  "goal": "Ask about an object’s colour and describe a few visible qualities.",
  "can": [
   "I can ask Is dit blaauw? and Is t rood?",
   "I can describe an object with Dit is nij."
  ],
  "words": [
   [
    "dit",
    "this",
    "phrase"
   ],
   [
    "t",
    "it, in Is t rood?",
    "phrase"
   ],
   [
    "blaauw",
    "blue",
    "adj"
   ],
   [
    "rood",
    "red",
    "adj"
   ],
   [
    "gruin",
    "green",
    "adj"
   ],
   [
    "wit",
    "white",
    "adj"
   ],
   [
    "nij",
    "new",
    "adj"
   ],
   [
    "toavel",
    "table",
    "n"
   ],
   [
    "mooi",
    "beautiful",
    "adj"
   ],
   [
    "genog",
    "enough",
    "adv"
   ]
  ],
  "grammar": {
   "title": "A quality after is",
   "summary": "Dit is nij. means “This is new.”",
   "body": [
    "In **Dit is nij.**, the quality **nij**, “new”, follows **is**. The same sequence appears in **Toavel is gruin.**, where **gruin** means “green”.",
    "The question **Is dit blaauw?** puts **Is** before **dit**. Compare the opening with **Dit is nij.** to see how these attested statement and question patterns differ.",
    "**Is t rood?** uses **t** where the English gloss has “it”. **t Was wit.** supplies the colour **wit**, “white”; save the past form **Was** for the later past-events unit."
   ],
   "ex": [
    [
     "Dit is nij.",
     "This is new."
    ],
    [
     "Toavel is gruin.",
     "The table is green."
    ],
    [
     "Is dit blaauw?",
     "Is this blue?"
    ],
    [
     "Is t rood?",
     "Is it red?"
    ],
    [
     "t Was wit.",
     "It was white."
    ],
    [
     "Bin ik mooi genog veur die?",
     "Am I beautiful enough for you?"
    ]
   ],
   "drills": [
    [
     "Say in Gronings: This is new.",
     [
      "Dit is nij."
     ]
    ],
    [
     "Say in Gronings: The table is green.",
     [
      "Toavel is gruin."
     ]
    ],
    [
     "Say in Gronings: Is this blue?",
     [
      "Is dit blaauw?"
     ]
    ],
    [
     "Say in Gronings: Is it red?",
     [
      "Is t rood?"
     ]
    ],
    [
     "Say in Gronings: It was white.",
     [
      "t Was wit."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at a table",
   "lines": [
    [
     "A",
     "Dit is nij.",
     "This is new."
    ],
    [
     "B",
     "Is dit blaauw?",
     "Is this blue?"
    ],
    [
     "A",
     "Toavel is gruin.",
     "The table is green."
    ],
    [
     "B",
     "Is t mooi?",
     "Is it beautiful?"
    ],
    [
     "A",
     "Ja, t is mooi.",
     "Yes, it is beautiful."
    ],
    [
     "B",
     "Is t wit?",
     "Is it white?"
    ],
    [
     "A",
     "Toavel is gruin.",
     "The table is green."
    ],
    [
     "B",
     "Ja, mooi genog.",
     "Yes, beautiful enough."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the table?",
     "a": [
      "Green"
     ]
    },
    {
     "q": "Is the object new?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Time and everyday routine",
  "goal": "Say when everyday activities happen and recognize simple frequency words.",
  "can": [
   "I can use voak in k Eet voak tuut.",
   "I can recognize vroug and vandoag in short statements."
  ],
  "words": [
   [
    "vroug",
    "early",
    "adv"
   ],
   [
    "vandoag",
    "today",
    "adv"
   ],
   [
    "voak",
    "often",
    "adv"
   ],
   [
    "tuut",
    "chicken",
    "n"
   ],
   [
    "aan t waark",
    "working",
    "phrase"
   ],
   [
    "televisie",
    "television",
    "n"
   ],
   [
    "geern",
    "with pleasure",
    "adv"
   ],
   [
    "grootmoe",
    "grandma",
    "n"
   ],
   [
    "kiekt",
    "watches",
    "v"
   ],
   [
    "regent",
    "rains",
    "v"
   ]
  ],
  "grammar": {
   "title": "Adding voak to an activity",
   "summary": "k Eet voak tuut. means “I often eat chicken.”",
   "body": [
    "In **k Eet voak tuut.**, **voak**, “often”, follows the activity word **Eet** and precedes the food **tuut**. This is a useful complete pattern for describing a recurring meal.",
    "**Tom proat voak mit zien hond.** also places **voak** after the activity word, here **proat**, “talks”. These two examples support the pattern; they do not establish every possible position of **voak**.",
    "Distinguish frequency from enjoyment: **Grootmoe kiekt geern televisie.** says that Grandma likes watching television. **geern** contributes enjoyment here, whereas **voak** contributes “often” in **k Eet voak tuut.**"
   ],
   "ex": [
    [
     "k Eet voak tuut.",
     "I often eat chicken."
    ],
    [
     "Tom proat voak mit zien hond.",
     "Tom often talks to his dog."
    ],
    [
     "Grootmoe kiekt geern televisie.",
     "Grandma likes watching TV."
    ],
    [
     "Doe bist vroug.",
     "You are early."
    ],
    [
     "Vandoag regent t.",
     "Today it's raining."
    ],
    [
     "Moeke is aan t waark.",
     "Mom's working."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: I often eat chicken.",
     [
      "k Eet voak tuut."
     ]
    ],
    [
     "Say in Gronings: Tom often talks to his dog.",
     [
      "Tom proat voak mit zien hond."
     ]
    ],
    [
     "Say in Gronings: Grandma likes watching TV.",
     [
      "Grootmoe kiekt geern televisie."
     ]
    ],
    [
     "Say in Gronings: You are early.",
     [
      "Doe bist vroug."
     ]
    ],
    [
     "Say in Gronings: Today it's raining.",
     [
      "Vandoag regent t."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An early visit",
   "lines": [
    [
     "A",
     "Doe bist vroug.",
     "You are early."
    ],
    [
     "B",
     "Vandoag regent t.",
     "Today it's raining."
    ],
    [
     "A",
     "Moeke is aan t waark.",
     "Mom is working."
    ],
    [
     "B",
     "Woar is grootmoe?",
     "Where is Grandma?"
    ],
    [
     "A",
     "Grootmoe is hier.",
     "Grandma is here."
    ],
    [
     "B",
     "Grootmoe kiekt geern televisie.",
     "Grandma likes watching TV."
    ],
    [
     "A",
     "Kin k eten?",
     "Can I eat?"
    ],
    [
     "B",
     "k Eet voak tuut.",
     "I often eat chicken."
    ]
   ],
   "qs": [
    {
     "q": "Who is working?",
     "a": [
      "Mom"
     ]
    },
    {
     "q": "What does Grandma enjoy?",
     "a": [
      "Watching television",
      "Watching TV"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words in Gronings for a beginner’s everyday-life notebook. Introduce yourself, greet a visitor, mention the weather today, and describe a family member’s activity and food you often eat. Reuse the taught sentences; repetition is welcome. The short model shows a possible opening.",
   "sub": "Use familiar complete sentences, one time expression and one frequency expression. Keep all word forms within the taught material.",
   "use": [
    "vandoag",
    "voak",
    "tuut"
   ],
   "model": [
    "Ik bin Tom. Doe bist vroug. Vandoag regent t. Moeke is aan t waark. Grootmoe kiekt geern televisie. k Eet voak tuut.",
    "The opening links a self-introduction with time, family activities and a recurring meal."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Past events",
  "goal": "Give a short account of a past outing and how someone felt.",
  "can": [
   "I can describe a past state with was muide.",
   "I can recognize gong and atten in a short account."
  ],
  "words": [
   [
    "was",
    "was",
    "v"
   ],
   [
    "muide",
    "tired",
    "adj"
   ],
   [
    "vergrèld",
    "angry",
    "adj"
   ],
   [
    "schieterg",
    "shy",
    "adj"
   ],
   [
    "gong",
    "went",
    "v"
   ],
   [
    "noar",
    "to",
    "prep"
   ],
   [
    "bibeltaik",
    "library",
    "n"
   ],
   [
    "atten",
    "ate",
    "v"
   ],
   [
    "wachtte",
    "waited",
    "v"
   ],
   [
    "guster",
    "yesterday",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Past states with was",
   "summary": "k Was muide. means “I was tired.”",
   "body": [
    "**k Was muide.** describes a past state: “I was tired.” Compare the present **k Bin staark.** from the first unit. Learn **Was** as the form used in this attested past statement.",
    "**Hai was muide.** and **Tom was schieterg.** show **was** with a person other than the speaker. The descriptive word follows it in both examples.",
    "**k Was vergrèld.** changes the feeling to “angry” while retaining the same frame. Other past actions have separately attested forms, such as **gong** in **k Gong noar bibeltaik.** and **atten** in **Wie atten aaier.** Do not derive their forms from **was**."
   ],
   "ex": [
    [
     "k Was muide.",
     "I was tired."
    ],
    [
     "Hai was muide.",
     "He was tired."
    ],
    [
     "Tom was schieterg.",
     "Tom was shy."
    ],
    [
     "k Was vergrèld.",
     "I was angry."
    ],
    [
     "k Gong noar bibeltaik.",
     "I went to the library."
    ],
    [
     "Wie atten aaier.",
     "We ate eggs."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: I was tired.",
     [
      "k Was muide."
     ]
    ],
    [
     "Say in Gronings: He was tired.",
     [
      "Hai was muide."
     ]
    ],
    [
     "Say in Gronings: Tom was shy.",
     [
      "Tom was schieterg."
     ]
    ],
    [
     "Say in Gronings: I was angry.",
     [
      "k Was vergrèld."
     ]
    ],
    [
     "Say in Gronings: I went to the library.",
     [
      "k Gong noar bibeltaik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yesterday’s outing",
   "lines": [
    [
     "A",
     "k Gong noar bibeltaik.",
     "I went to the library."
    ],
    [
     "B",
     "Was t guster kold?",
     "Was it cold yesterday?"
    ],
    [
     "A",
     "Ja, k Was muide.",
     "Yes, I was tired."
    ],
    [
     "B",
     "Tom was schieterg.",
     "Tom was shy."
    ],
    [
     "A",
     "Hai wachtte.",
     "He waited."
    ],
    [
     "B",
     "Wie atten aaier.",
     "We ate eggs."
    ]
   ],
   "qs": [
    {
     "q": "Where did speaker A go?",
     "a": [
      "To the library",
      "The library"
     ]
    },
    {
     "q": "What did they eat?",
     "a": [
      "Eggs"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Plans for tomorrow",
  "goal": "Say what will happen and offer to come tomorrow.",
  "can": [
   "I can use zel with a planned action.",
   "I can recognize zellen in Wie zellen dailen.",
   "I can offer k Kin mörgen kommen."
  ],
  "words": [
   [
    "mörgen",
    "tomorrow",
    "adv"
   ],
   [
    "kommen",
    "come",
    "v"
   ],
   [
    "zel",
    "will",
    "v"
   ],
   [
    "zellen",
    "will, with wie",
    "v"
   ],
   [
    "dailen",
    "share",
    "v"
   ],
   [
    "appelsienen",
    "oranges",
    "n"
   ],
   [
    "bezuiken",
    "visit",
    "v"
   ],
   [
    "Austroalie",
    "Australia",
    "n"
   ],
   [
    "hulp",
    "help",
    "n"
   ],
   [
    "neudeg",
    "needed",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Future actions with zel and zellen",
   "summary": "k Zel appelsienen eten. means “I will eat oranges.”",
   "body": [
    "**k Zel appelsienen eten.** places **Zel** after the speaker and **eten** after the food. In this sentence **Zel** contributes “will”.",
    "**Tom zel Austroalie bezuiken.** uses **zel** with Tom and puts the visit action **bezuiken** after the destination. **Wie zellen dailen.** shows the corresponding attested combination **Wie zellen**, “we will”.",
    "**Ik zel dien hulp neudeg hebben.** means “I will need your help”. For a less definite offer, use the already attested **k Kin mörgen kommen.**, “I can come tomorrow”; **Kin** expresses ability here, while **zel** expresses “will” in the help sentence."
   ],
   "ex": [
    [
     "k Zel appelsienen eten.",
     "I will eat oranges."
    ],
    [
     "Wie zellen dailen.",
     "We will share."
    ],
    [
     "Tom zel Austroalie bezuiken.",
     "Tom will visit Australia."
    ],
    [
     "Ik zel dien hulp neudeg hebben.",
     "I will need your help."
    ],
    [
     "k Kin mörgen kommen.",
     "I can come tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: I will eat oranges.",
     [
      "k Zel appelsienen eten."
     ]
    ],
    [
     "Say in Gronings: We will share.",
     [
      "Wie zellen dailen."
     ]
    ],
    [
     "Say in Gronings: Tom will visit Australia.",
     [
      "Tom zel Austroalie bezuiken."
     ]
    ],
    [
     "Say in Gronings: I will need your help.",
     [
      "Ik zel dien hulp neudeg hebben."
     ]
    ],
    [
     "Say in Gronings: I can come tomorrow.",
     [
      "k Kin mörgen kommen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Making a plan",
   "lines": [
    [
     "A",
     "Ik zel dien hulp neudeg hebben.",
     "I will need your help."
    ],
    [
     "B",
     "k Kin mörgen kommen.",
     "I can come tomorrow."
    ],
    [
     "A",
     "Gain probleem.",
     "No problem."
    ],
    [
     "B",
     "Tom zel Austroalie bezuiken.",
     "Tom will visit Australia."
    ],
    [
     "A",
     "k Zel appelsienen eten.",
     "I will eat oranges."
    ],
    [
     "B",
     "Wie zellen dailen.",
     "We will share."
    ]
   ],
   "qs": [
    {
     "q": "When can speaker B come?",
     "a": [
      "Tomorrow"
     ]
    },
    {
     "q": "Where will Tom go?",
     "a": [
      "Australia"
     ]
    },
    {
     "q": "What will the speakers share?",
     "a": [
      "Oranges"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Health and the body",
  "goal": "Name a few symptoms and say when movement is difficult.",
  "can": [
   "I can report pain with Mien knij dut zeer.",
   "I can say k Kin mien tonen nait bewegen."
  ],
  "words": [
   [
    "knij",
    "knee",
    "n"
   ],
   [
    "dut",
    "does, in a pain expression",
    "v"
   ],
   [
    "zeer",
    "painfully, in dut zeer",
    "adv"
   ],
   [
    "scholder",
    "shoulder",
    "n"
   ],
   [
    "pien",
    "pain",
    "n"
   ],
   [
    "tonen",
    "toes",
    "n"
   ],
   [
    "bewegen",
    "move",
    "v"
   ],
   [
    "koeskillen",
    "toothache",
    "n"
   ],
   [
    "verkòllen",
    "having a cold",
    "adj"
   ],
   [
    "zaikenhuus",
    "hospital",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying cannot with Kin and nait",
   "summary": "k Kin mien tonen nait bewegen. means “I cannot move my toes.”",
   "body": [
    "Compare **k Kin goan.**, “I can go”, with **k Kin mien tonen nait bewegen.**, “I cannot move my toes”. The second sentence adds **nait** to express inability.",
    "In **k Kin mien tonen nait bewegen.**, the body-part phrase **mien tonen** comes before **nait**, and the action **bewegen** comes last. Learn this complete order for reporting the difficulty.",
    "Pain reports use different attested expressions: **Mien knij dut zeer.** and **Tom zien scholder dut pien.** They mean “My knee aches” and “Tom’s shoulder hurts”. Keep these expressions intact instead of treating **nait** as part of every symptom report."
   ],
   "ex": [
    [
     "k Kin mien tonen nait bewegen.",
     "I cannot move my toes."
    ],
    [
     "Mien knij dut zeer.",
     "My knee aches."
    ],
    [
     "Tom zien scholder dut pien.",
     "Tom's shoulder hurts."
    ],
    [
     "Hest koeskillen?",
     "Do you have a toothache?"
    ],
    [
     "k Bin voak verkòllen.",
     "I often catch colds."
    ],
    [
     "Ik bin in t zaikenhuus.",
     "I'm in the hospital."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: I cannot move my toes.",
     [
      "k Kin mien tonen nait bewegen."
     ]
    ],
    [
     "Say in Gronings: My knee aches.",
     [
      "Mien knij dut zeer."
     ]
    ],
    [
     "Say in Gronings: Tom's shoulder hurts.",
     [
      "Tom zien scholder dut pien."
     ]
    ],
    [
     "Say in Gronings: Do you have a toothache?",
     [
      "Hest koeskillen?"
     ]
    ],
    [
     "Say in Gronings: I often catch colds.",
     [
      "k Bin voak verkòllen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking on a friend",
   "lines": [
    [
     "A",
     "Hest koeskillen?",
     "Do you have a toothache?"
    ],
    [
     "B",
     "Mien knij dut zeer.",
     "My knee aches."
    ],
    [
     "A",
     "Kinst mie zain?",
     "Can you see me?"
    ],
    [
     "B",
     "Ja, k Kin mie bewegen.",
     "Yes, I can move myself."
    ],
    [
     "A",
     "k Bin voak verkòllen.",
     "I often catch colds."
    ],
    [
     "B",
     "Ik bin in t zaikenhuus.",
     "I am in the hospital."
    ]
   ],
   "qs": [
    {
     "q": "Which body part does B say aches?",
     "a": [
      "The knee",
      "Their knee"
     ]
    },
    {
     "q": "Where is B?",
     "a": [
      "In the hospital",
      "Hospital"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "House and home",
  "goal": "Describe a home and locate household objects.",
  "can": [
   "I can recognize achter in Kiek achter geutstaine!",
   "I can describe a broken object with is kepot."
  ],
  "words": [
   [
    "hoes",
    "house",
    "n"
   ],
   [
    "kepot",
    "broken",
    "adj"
   ],
   [
    "kwastjed",
    "painted",
    "v"
   ],
   [
    "achter",
    "behind",
    "prep"
   ],
   [
    "geutstaine",
    "sink",
    "n"
   ],
   [
    "op",
    "on",
    "prep"
   ],
   [
    "vlouer",
    "floor",
    "n"
   ],
   [
    "noaberske",
    "female neighbour",
    "n"
   ],
   [
    "stevels",
    "boots",
    "n"
   ],
   [
    "kiek",
    "look",
    "v"
   ]
  ],
  "grammar": {
   "title": "Location phrases with achter and op",
   "summary": "Kiek achter geutstaine! means “Look behind the sink!”",
   "body": [
    "**Kiek achter geutstaine!** gives a location to look in. **achter**, “behind”, comes before **geutstaine**, “sink”. Learn the short phrase in the form supplied by this example.",
    "**Hai ston op vlouer.** places **op**, “on”, before **vlouer**, “floor”. Compare **op vlouer** with **achter geutstaine**: changing the location word changes the spatial relationship.",
    "**Woar binnen mien stevels?** asks for a location without giving it. A short answer can reuse the location phrase from **Kiek achter geutstaine!** These examples support finding objects without requiring a new verb form."
   ],
   "ex": [
    [
     "Kiek achter geutstaine!",
     "Look behind the sink!"
    ],
    [
     "Hai ston op vlouer.",
     "He stood on the floor."
    ],
    [
     "Woar binnen mien stevels?",
     "Where are my boots?"
    ],
    [
     "Mien televisie is kepot.",
     "My television is broken."
    ],
    [
     "t Hoes is wit kwastjed.",
     "The house is painted white."
    ],
    [
     "Zai is ons noaberske.",
     "She's our neighbour."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: Look behind the sink!",
     [
      "Kiek achter geutstaine!"
     ]
    ],
    [
     "Say in Gronings: He stood on the floor.",
     [
      "Hai ston op vlouer."
     ]
    ],
    [
     "Say in Gronings: Where are my boots?",
     [
      "Woar binnen mien stevels?"
     ]
    ],
    [
     "Say in Gronings: My television is broken.",
     [
      "Mien televisie is kepot."
     ]
    ],
    [
     "Say in Gronings: The house is painted white.",
     [
      "t Hoes is wit kwastjed."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A neighbour visits",
   "lines": [
    [
     "A",
     "t Hoes is wit kwastjed.",
     "The house is painted white."
    ],
    [
     "B",
     "Zai is ons noaberske.",
     "She's our neighbour."
    ],
    [
     "A",
     "Mien televisie is kepot.",
     "My television is broken."
    ],
    [
     "B",
     "Gain probleem.",
     "No problem."
    ],
    [
     "A",
     "Woar binnen mien stevels?",
     "Where are my boots?"
    ],
    [
     "B",
     "Kiek achter geutstaine!",
     "Look behind the sink!"
    ]
   ],
   "qs": [
    {
     "q": "What is broken?",
     "a": [
      "The television",
      "The TV"
     ]
    },
    {
     "q": "Where should A look for the boots?",
     "a": [
      "Behind the sink"
     ]
    }
   ]
  },
  "text": {
   "title": "At home",
   "kind": "Story",
   "paras": [
    [
     "t Hoes is wit kwastjed. Zai is ons noaberske.",
     "The house is painted white. She is our neighbour."
    ],
    [
     "Mien televisie is kepot. Grootmoe kiekt geern televisie.",
     "My television is broken. Grandma likes watching television."
    ],
    [
     "Woar binnen mien stevels? Kiek achter geutstaine!",
     "Where are my boots? Look behind the sink!"
    ]
   ],
   "qs": [
    {
     "q": "What colour is the house?",
     "a": [
      "White"
     ]
    },
    {
     "q": "Why is a broken television inconvenient for Grandma?",
     "a": [
      "She likes watching television",
      "She enjoys watching TV"
     ]
    },
    {
     "q": "What is the speaker looking for?",
     "a": [
      "Boots",
      "Their boots"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Comparing people and choices",
  "goal": "Compare ages and abilities and recognize a request for more.",
  "can": [
   "I can compare ages with oller as.",
   "I can compare ability with beter as.",
   "I can recognize meer in Eet meer gruinte."
  ],
  "words": [
   [
    "beter",
    "better",
    "adj"
   ],
   [
    "as",
    "than, in comparisons",
    "conj"
   ],
   [
    "oller",
    "older",
    "adj"
   ],
   [
    "pabbe",
    "dad",
    "n"
   ],
   [
    "meer",
    "more",
    "adv"
   ],
   [
    "gruinte",
    "vegetables",
    "n"
   ],
   [
    "mienent",
    "mine",
    "phrase"
   ],
   [
    "slimmer",
    "worse",
    "adj"
   ],
   [
    "keer",
    "time, occasion",
    "n"
   ],
   [
    "doun",
    "do",
    "v"
   ]
  ],
  "grammar": {
   "title": "Comparisons with as",
   "summary": "Tom is oller as ik. means “Tom is older than I.”",
   "body": [
    "**Tom is oller as ik.** uses **oller**, “older”, followed by **as**, “than”, and the person being compared. Learn **oller as** as the attested age-comparison phrase.",
    "**Moeke is oller as pabbe.** repeats the same structure with two family members. **Hai is beter as ik.** keeps **as** but changes the quality to **beter**, “better”.",
    "Not every comparison names a second person: **Mienent binnen slimmer.** means “Mine are worse”. **Eet meer gruinte.** uses **meer**, “more”, for an amount. These are separate attested forms; the examples do not supply a general ending for making comparisons."
   ],
   "ex": [
    [
     "Tom is oller as ik.",
     "Tom is older than I."
    ],
    [
     "Moeke is oller as pabbe.",
     "Mom is older than Dad."
    ],
    [
     "Hai is beter as ik.",
     "He is better than me."
    ],
    [
     "Mienent binnen slimmer.",
     "Mine are worse."
    ],
    [
     "Eet meer gruinte.",
     "Eat more vegetables."
    ],
    [
     "Hai kin t beter doun.",
     "He can do better."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: Tom is older than I.",
     [
      "Tom is oller as ik."
     ]
    ],
    [
     "Say in Gronings: Mom is older than Dad.",
     [
      "Moeke is oller as pabbe."
     ]
    ],
    [
     "Say in Gronings: He is better than me.",
     [
      "Hai is beter as ik."
     ]
    ],
    [
     "Say in Gronings: Mine are worse.",
     [
      "Mienent binnen slimmer."
     ]
    ],
    [
     "Say in Gronings: Eat more vegetables.",
     [
      "Eet meer gruinte."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Comparing at the table",
   "lines": [
    [
     "A",
     "Tom is oller as ik.",
     "Tom is older than I."
    ],
    [
     "B",
     "Moeke is oller as pabbe.",
     "Mom is older than Dad."
    ],
    [
     "A",
     "Hai kin t beter doun.",
     "He can do better."
    ],
    [
     "B",
     "Dou dat nog n keer.",
     "Do that one more time."
    ],
    [
     "A",
     "Eet meer gruinte.",
     "Eat more vegetables."
    ],
    [
     "B",
     "Ja, k Hol van gruinte.",
     "Yes, I like vegetables."
    ]
   ],
   "qs": [
    {
     "q": "Who is older than speaker A?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who is older than Dad?",
     "a": [
      "Mom"
     ]
    },
    {
     "q": "What does A ask B to eat more of?",
     "a": [
      "Vegetables"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Messages and letters",
  "goal": "Recognize a received email and describe sending or writing a message.",
  "can": [
   "I can ask Hebben ie mien e-mail kregen?",
   "I can recognize stuurde mie and schrift mie in messages."
  ],
  "words": [
   [
    "e-mail",
    "email",
    "n"
   ],
   [
    "kregen",
    "received",
    "v"
   ],
   [
    "stuurde",
    "sent",
    "v"
   ],
   [
    "körte",
    "short, before bosschop",
    "adj"
   ],
   [
    "bosschop",
    "message",
    "n"
   ],
   [
    "schrift",
    "writes",
    "v"
   ],
   [
    "òf en tou",
    "once in a while",
    "phrase"
   ],
   [
    "braif",
    "letter",
    "n"
   ],
   [
    "van belang",
    "important",
    "phrase"
   ],
   [
    "schreef",
    "wrote",
    "v"
   ]
  ],
  "grammar": {
   "title": "The recipient mie after a writing verb",
   "summary": "Hai schrift mie òf en tou. means “He writes to me once in a while.”",
   "body": [
    "**Hai schrift mie òf en tou.** names the writer with **Hai** and the recipient with **mie**. In the English gloss, **mie** corresponds to “to me”.",
    "**Hai stuurde mie n körte bosschop.** again puts **mie** after the verb. The message itself follows: **n körte bosschop**, “a short message”. This example describes a past sending.",
    "**k Schreef dat.** says “I wrote that” without naming a recipient. Compare it with **Hai schrift mie òf en tou.** Learn the two attested forms **Schreef** and **schrift** as supplied, without inventing other past forms."
   ],
   "ex": [
    [
     "Hai schrift mie òf en tou.",
     "He writes to me once in a while."
    ],
    [
     "Hai stuurde mie n körte bosschop.",
     "He sent me a short message."
    ],
    [
     "k Schreef dat.",
     "I wrote that."
    ],
    [
     "Hebben ie mien e-mail kregen?",
     "Did you get my email?"
    ],
    [
     "t Is n braif van belang.",
     "It is an important letter."
    ]
   ],
   "drills": [
    [
     "Say in Gronings: He writes to me once in a while.",
     [
      "Hai schrift mie òf en tou."
     ]
    ],
    [
     "Say in Gronings: He sent me a short message.",
     [
      "Hai stuurde mie n körte bosschop."
     ]
    ],
    [
     "Say in Gronings: I wrote that.",
     [
      "k Schreef dat."
     ]
    ],
    [
     "Say in Gronings: Did you get my email?",
     [
      "Hebben ie mien e-mail kregen?"
     ]
    ],
    [
     "Say in Gronings: It is an important letter.",
     [
      "t Is n braif van belang."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking a message",
   "lines": [
    [
     "A",
     "Hebben ie mien e-mail kregen?",
     "Did you get my email?"
    ],
    [
     "B",
     "Ja!",
     "Yes!"
    ],
    [
     "A",
     "k Schreef dat.",
     "I wrote that."
    ],
    [
     "B",
     "Hai stuurde mie n körte bosschop.",
     "He sent me a short message."
    ],
    [
     "A",
     "Hai schrift mie òf en tou.",
     "He writes to me once in a while."
    ],
    [
     "B",
     "t Is n braif van belang.",
     "It is an important letter."
    ]
   ],
   "qs": [
    {
     "q": "Did B receive the email?",
     "a": [
      "Yes"
     ]
    },
    {
     "q": "How long was the message he sent?",
     "a": [
      "Short",
      "It was short"
     ]
    },
    {
     "q": "How often does he write to A?",
     "a": [
      "Once in a while",
      "Occasionally"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–100-word notebook entry in Gronings about your correspondence and tomorrow’s plans. Mention an email, someone who writes to you, a short message, and an important letter. Add familiar sentences about a past activity and a future plan to reach the length. Reuse taught forms and repeat simple sentences where useful. The model is a short opening.",
   "sub": "Include a received-email question, a statement about a message and a familiar future sentence. Use only attested or taught forms.",
   "use": [
    "e-mail",
    "bosschop",
    "braif"
   ],
   "model": [
    "Hebben ie mien e-mail kregen? k Schreef dat. Hai stuurde mie n körte bosschop. Hai schrift mie òf en tou. t Is n braif van belang. k Kin mörgen kommen.",
    "The opening combines an email check, a past message, writing frequency and a future offer."
   ]
  }
 }
])['gos'];
export default makeCourse({
  id: 'gos', catalogId: 'gos', name: "Gronings", variety: "Gronings — foundation course built from attested corpus material",
  script: 'latin', dir: 'ltr', bcp47: "gos", tts: ["gos"], sr: "gos", hue: 36, emblem: "G", translit: false, charTokens: false,
  review: 'Model-assisted authoring from the language’s licensed corpora, every word and sentence attested there (89% of its sentences are quoted verbatim from the corpora, the rest composed from attested words); awaiting native-speaker review. Report any error from the item menu.',
  sources: b.sources, persons: [],
  units: b.units, vocab: b.vocab, grammar: b.grammar, dialogues: b.dialogues, texts: b.texts, scenarios: b.scenarios || [], writing: b.writing || [],
});
