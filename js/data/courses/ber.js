import { makeCourse } from './_make.js';
import { advBlock } from './_adv.js';

// Berber (Tatoeba collective) A1–A2 foundation course: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs)
// from the language's licensed corpora; every target-language string attested by scripts/curriculum/attest.mjs (94% of its sentences are quoted verbatim from the corpora, the rest composed from attested words).
// Model-assisted authoring; awaiting native-speaker review.
const b = advBlock('ber', 1, [
 {
  "level": "A1",
  "title": "Greetings and names",
  "goal": "Greet someone politely, introduce yourself and check a name.",
  "can": [
   "Use Ass ameggaz as a polite wish.",
   "Introduce yourself with Nekk d and check a name with D Rima aya?"
  ],
  "words": [
   [
    "Ass ameggaz",
    "Have a nice day",
    "phrase"
   ],
   [
    "Nekk",
    "I",
    "phrase"
   ],
   [
    "d",
    "identity linking word",
    "particle"
   ],
   [
    "aya",
    "this; that",
    "phrase"
   ],
   [
    "maci",
    "not",
    "particle"
   ],
   [
    "Anwa",
    "who",
    "phrase"
   ],
   [
    "Anwa ay k-ilan?",
    "Who are you?",
    "phrase"
   ],
   [
    "Anwa ay kem-ilan?",
    "Who are you?",
    "phrase"
   ],
   [
    "Uhu",
    "no",
    "particle"
   ],
   [
    "tanemmirt",
    "thank you",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Introducing and checking identity",
   "summary": "D Rima aya? means “Is this Rima?” and checks an identity.",
   "body": [
    "Start with a polite expression: **Ass ameggaz.** means “Have a nice day.” The supplied material gives this day wish; learn it as a complete expression for greeting or leave-taking.",
    "To ask about identity, learn **Anwa ay k-ilan?** and **Anwa ay kem-ilan?**, both supplied as “Who are you?” Keep each whole expression together; the examples do not explain the difference between the two addressee forms.",
    "In **D Rima aya?**, **d** links the person to the name, and the question asks “Is this Rima?” The negative example **Nekk maci d Tom.** means “I’m not Tom.” The dialogue removes **maci** from that pattern and substitutes the attested name Rima to make a minimal introduction.",
    "Close politely with **Uhu, tanemmirt.**, “No, thank you,” when declining something. Learn the two words together before using them separately."
   ],
   "ex": [
    [
     "Ass ameggaz.",
     "Have a nice day."
    ],
    [
     "Anwa ay k-ilan?",
     "Who are you?"
    ],
    [
     "Anwa ay kem-ilan?",
     "Who are you?"
    ],
    [
     "D Rima aya?",
     "Is this Rima?"
    ],
    [
     "Nekk maci d Tom.",
     "I'm not Tom."
    ],
    [
     "Uhu, tanemmirt.",
     "No, thank you."
    ]
   ],
   "drills": [
    [
     "Say in Berber: Have a nice day.",
     [
      "Ass ameggaz."
     ]
    ],
    [
     "Say in Berber: Who are you?",
     [
      "Anwa ay k-ilan?"
     ]
    ],
    [
     "Say in Berber: Who are you?",
     [
      "Anwa ay kem-ilan?"
     ]
    ],
    [
     "Say in Berber: Is this Rima?",
     [
      "D Rima aya?"
     ]
    ],
    [
     "Say in Berber: I'm not Tom.",
     [
      "Nekk maci d Tom."
     ]
    ],
    [
     "Say in Berber: No, thank you.",
     [
      "Uhu, tanemmirt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting at the entrance",
   "lines": [
    [
     "A",
     "Ass ameggaz.",
     "Have a nice day."
    ],
    [
     "B",
     "Ass ameggaz.",
     "Have a nice day."
    ],
    [
     "A",
     "Anwa ay kem-ilan?",
     "Who are you?"
    ],
    [
     "B",
     "Nekk d Rima.",
     "I am Rima."
    ],
    [
     "A",
     "D Rima aya?",
     "Is this Rima?"
    ],
    [
     "B",
     "D Rima aya.",
     "This is Rima."
    ],
    [
     "A",
     "Anwa ay k-ilan?",
     "Who are you?"
    ],
    [
     "B",
     "Nekk d Tom.",
     "I am Tom."
    ]
   ],
   "qs": [
    {
     "q": "What names do the two speakers give?",
     "a": [
      "Rima and Tom.",
      "Tom and Rima."
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Family and familiar people",
  "goal": "Identify a family connection and talk about children and pets.",
  "can": [
   "Recognize baba-s in a family description.",
   "Use Sɛiɣ aydi and Sɛiɣ amcic to name pets you have."
  ],
  "words": [
   [
    "baba-s",
    "his or her father",
    "n"
   ],
   [
    "Ssneɣ",
    "I know",
    "v"
   ],
   [
    "am",
    "like",
    "prep"
   ],
   [
    "Netta",
    "he",
    "phrase"
   ],
   [
    "ila",
    "has",
    "v"
   ],
   [
    "igerdan",
    "children",
    "n"
   ],
   [
    "Sɛiɣ",
    "I have",
    "v"
   ],
   [
    "aydi",
    "dog",
    "n"
   ],
   [
    "amcic",
    "cat",
    "n"
   ],
   [
    "Nettat",
    "she",
    "phrase"
   ],
   [
    "swaswa",
    "exactly; just",
    "adv"
   ],
   [
    "kečč",
    "you",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Saying who has something",
   "summary": "Sɛiɣ aydi. means “I have a dog.”",
   "body": [
    "Use **Sɛiɣ** with a pet noun: **Sɛiɣ aydi.** is “I have a dog,” and **Sɛiɣ amcic.** is “I have a cat.” These examples show the same first-person form with two different nouns.",
    "**Netta ila igerdan.**, “He has children,” supplies a different expression for a third-person owner. Learn **ila igerdan** as this observed combination; do not construct a full verb table from these few examples.",
    "Family references also appear in **Ssneɣ baba-s.**, “I know her father,” and **Tom am baba-s.**, “Tom is like his father.” The supplied translations show that **baba-s** can refer to either his or her father; the surrounding situation tells you whose father is meant."
   ],
   "ex": [
    [
     "Ssneɣ baba-s.",
     "I know her father."
    ],
    [
     "Tom am baba-s.",
     "Tom is like his father."
    ],
    [
     "Netta ila igerdan.",
     "He has children."
    ],
    [
     "Sɛiɣ aydi.",
     "I have a dog."
    ],
    [
     "Sɛiɣ amcic.",
     "I have a cat."
    ],
    [
     "Nettat swaswa am kečč.",
     "She's just like you."
    ]
   ],
   "drills": [
    [
     "Say in Berber: I know her father.",
     [
      "Ssneɣ baba-s."
     ]
    ],
    [
     "Say in Berber: Tom is like his father.",
     [
      "Tom am baba-s."
     ]
    ],
    [
     "Say in Berber: He has children.",
     [
      "Netta ila igerdan."
     ]
    ],
    [
     "Say in Berber: I have a dog.",
     [
      "Sɛiɣ aydi."
     ]
    ],
    [
     "Say in Berber: I have a cat.",
     [
      "Sɛiɣ amcic."
     ]
    ],
    [
     "Say in Berber: She's just like you.",
     [
      "Nettat swaswa am kečč."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at family and pet photographs",
   "lines": [
    [
     "A",
     "D Rima aya?",
     "Is this Rima?"
    ],
    [
     "B",
     "D Rima aya.",
     "This is Rima."
    ],
    [
     "A",
     "Nettat swaswa am kečč.",
     "She's just like you."
    ],
    [
     "B",
     "Ssneɣ baba-s.",
     "I know her father."
    ],
    [
     "A",
     "Sɛiɣ aydi.",
     "I have a dog."
    ],
    [
     "B",
     "Sɛiɣ amcic.",
     "I have a cat."
    ],
    [
     "A",
     "D amcic aya?",
     "Is this a cat?"
    ],
    [
     "B",
     "D amcic aya.",
     "This is a cat."
    ]
   ],
   "qs": [
    {
     "q": "Which pet does speaker B have?",
     "a": [
      "A cat.",
      "A cat"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Food and drink",
  "goal": "Ask for a drink and state simple food and water needs.",
  "can": [
   "Use Nebɣa aksum to say what a group wants.",
   "Request a drink with Tabyirt, ma ulac aɣilif."
  ],
  "words": [
   [
    "aman",
    "water",
    "n"
   ],
   [
    "aksum",
    "meat",
    "n"
   ],
   [
    "Nebɣa",
    "we want",
    "v"
   ],
   [
    "Ḥwajeɣ",
    "I need",
    "v"
   ],
   [
    "Tesɛiḍ",
    "you have",
    "v"
   ],
   [
    "Ulac",
    "there is no",
    "particle"
   ],
   [
    "Tabyirt",
    "a beer",
    "n"
   ],
   [
    "ma ulac aɣilif",
    "please",
    "phrase"
   ],
   [
    "cwiṭ",
    "some; a little",
    "phrase"
   ],
   [
    "n waman",
    "of water",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Putting a need before its object",
   "summary": "Ḥwajeɣ aman. means “I need water.”",
   "body": [
    "In **Ḥwajeɣ aman.**, the expression for “I need” comes before **aman**, “water.” Begin with this complete two-word sentence rather than trying to conjugate a new verb.",
    "**Nebɣa aksum.**, “We want meat,” uses the same visible order: a wanting expression followed by the food. Compare **Tesɛiḍ aksum.**, “You have meat”; changing the first word changes the message and the person.",
    "For a small quantity, copy **Ḥwajeɣ cwiṭ n waman.**, “I need some water.” Notice the attested combination **n waman**, which differs from standalone **aman**. Keep that combination intact.",
    "For service encounters, learn **Tabyirt, ma ulac aɣilif.**, “A beer, please,” as a complete request. **Ulac aman.**, “There is no water,” gives a useful response when a drink is unavailable."
   ],
   "ex": [
    [
     "Ḥwajeɣ aman.",
     "I need water."
    ],
    [
     "Nebɣa aksum.",
     "We want meat."
    ],
    [
     "Tesɛiḍ aksum.",
     "You have meat."
    ],
    [
     "Ḥwajeɣ cwiṭ n waman.",
     "I need some water."
    ],
    [
     "Tabyirt, ma ulac aɣilif.",
     "A beer, please."
    ],
    [
     "Ulac aman.",
     "There is no water."
    ]
   ],
   "drills": [
    [
     "Say in Berber: I need water.",
     [
      "Ḥwajeɣ aman."
     ]
    ],
    [
     "Say in Berber: We want meat.",
     [
      "Nebɣa aksum."
     ]
    ],
    [
     "Say in Berber: You have meat.",
     [
      "Tesɛiḍ aksum."
     ]
    ],
    [
     "Say in Berber: I need some water.",
     [
      "Ḥwajeɣ cwiṭ n waman."
     ]
    ],
    [
     "Say in Berber: A beer, please.",
     [
      "Tabyirt, ma ulac aɣilif."
     ]
    ],
    [
     "Say in Berber: There is no water.",
     [
      "Ulac aman."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a small café",
   "lines": [
    [
     "A",
     "Ḥwajeɣ cwiṭ n waman.",
     "I need some water."
    ],
    [
     "B",
     "Ulac aman.",
     "There is no water."
    ],
    [
     "A",
     "Tabyirt, ma ulac aɣilif.",
     "A beer, please."
    ],
    [
     "B",
     "Uhu, tanemmirt.",
     "No, thank you."
    ],
    [
     "A",
     "Nebɣa aksum.",
     "We want meat."
    ],
    [
     "B",
     "Tesɛiḍ aksum.",
     "You have meat."
    ]
   ],
   "qs": [
    {
     "q": "Which drink is unavailable?",
     "a": [
      "Water.",
      "Water"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Finding places",
  "goal": "Ask where someone or a useful place is and recognize a location reply.",
  "can": [
   "Ask Anda ay telliḍ? to locate someone.",
   "Recognize deg uxxam and deg yiwen n usakal as location expressions."
  ],
  "words": [
   [
    "Anda",
    "where",
    "adv"
   ],
   [
    "telliḍ",
    "you are",
    "v"
   ],
   [
    "Aql-iyi",
    "here I am; I am",
    "phrase"
   ],
   [
    "deg uxxam",
    "in the house",
    "phrase"
   ],
   [
    "usegnaf",
    "hospital",
    "n"
   ],
   [
    "tnarit",
    "office",
    "n"
   ],
   [
    "Nella",
    "we were; we are",
    "v"
   ],
   [
    "deg",
    "in; on",
    "prep"
   ],
   [
    "yiwen",
    "one",
    "phrase"
   ],
   [
    "usakal",
    "bus",
    "n"
   ],
   [
    "yella",
    "is; was",
    "v"
   ],
   [
    "tella",
    "is; was",
    "v"
   ]
  ],
  "grammar": {
   "title": "Asking where with Anda",
   "summary": "Anda ay telliḍ? means “Where are you?”",
   "body": [
    "Use **Anda ay telliḍ?**, “Where are you?”, for a person’s location. **Aql-iyi deg uxxam.**, “I’m in the house,” is a useful answer. Learn the whole question and answer first.",
    "For a place, the corpus gives **Anda yella usegnaf?**, “Where is a hospital?” It also gives **Anda tella tnarit n Tom?**, “Where’s Tom’s office?” Keep **yella usegnaf** and **tella tnarit** as the combinations shown; these examples alone are not a complete agreement lesson.",
    "**Anda nella?** asks “Where are we?” The location statement **Nella deg yiwen n usakal.**, “We were on the same bus,” shows **deg** in a bus expression. The English tense differs across these supplied sentences, so interpret the complete example in its situation."
   ],
   "ex": [
    [
     "Anda ay telliḍ?",
     "Where are you?"
    ],
    [
     "Aql-iyi deg uxxam.",
     "I'm in the house."
    ],
    [
     "Anda yella usegnaf?",
     "Where is a hospital?"
    ],
    [
     "Anda tella tnarit n Tom?",
     "Where's Tom's office?"
    ],
    [
     "Anda nella?",
     "Where are we?"
    ],
    [
     "Nella deg yiwen n usakal.",
     "We were on the same bus."
    ]
   ],
   "drills": [
    [
     "Say in Berber: Where are you?",
     [
      "Anda ay telliḍ?"
     ]
    ],
    [
     "Say in Berber: I'm in the house.",
     [
      "Aql-iyi deg uxxam."
     ]
    ],
    [
     "Say in Berber: Where is a hospital?",
     [
      "Anda yella usegnaf?"
     ]
    ],
    [
     "Say in Berber: Where's Tom's office?",
     [
      "Anda tella tnarit n Tom?"
     ]
    ],
    [
     "Say in Berber: Where are we?",
     [
      "Anda nella?"
     ]
    ],
    [
     "Say in Berber: We were on the same bus.",
     [
      "Nella deg yiwen n usakal."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking where everyone is",
   "lines": [
    [
     "A",
     "Anda ay telliḍ?",
     "Where are you?"
    ],
    [
     "B",
     "Aql-iyi deg uxxam.",
     "I'm in the house."
    ],
    [
     "A",
     "D Rima aya?",
     "Is this Rima?"
    ],
    [
     "B",
     "Nekk d Rima.",
     "I am Rima."
    ],
    [
     "A",
     "Anda ay telliḍ?",
     "Where are you?"
    ],
    [
     "B",
     "Aql-iyi deg uxxam.",
     "I'm in the house."
    ]
   ],
   "qs": [
    {
     "q": "Where do both speakers say they are?",
     "a": [
      "In the house.",
      "At home."
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Work and study",
  "goal": "Say who is a teacher and recognize simple statements about work.",
  "can": [
   "Recognize Imir-a, kečč d aselmad. as a present role.",
   "Understand Ziri ixeddem akked Rima. as working with someone."
  ],
  "words": [
   [
    "Imir-a",
    "now",
    "adv"
   ],
   [
    "aselmad",
    "teacher",
    "n"
   ],
   [
    "ixeddem",
    "works",
    "v"
   ],
   [
    "akked",
    "with",
    "prep"
   ],
   [
    "Ḥemmleɣ",
    "I like",
    "v"
   ],
   [
    "mahleɣ",
    "work, after ad",
    "v"
   ],
   [
    "yid-s",
    "with him",
    "phrase"
   ],
   [
    "umahil",
    "work",
    "n"
   ],
   [
    "neɣ",
    "or",
    "conj"
   ],
   [
    "ttmahaleɣ",
    "I used to work, with Lliɣ",
    "v"
   ],
   [
    "Ustṛalya",
    "Australia",
    "n"
   ],
   [
    "ɣer-sent",
    "for them",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "A role expressed with d",
   "summary": "Imir-a, kečč d aselmad. means “You’re a teacher now.”",
   "body": [
    "In **Imir-a, kečč d aselmad.**, the words **d aselmad** identify a role: “a teacher.” You have already seen **d** in a name question; this example shows it with a job noun.",
    "The same sentence, **Imir-a, kečč d aselmad.**, places **Imir-a**, “now,” first. Keep **kečč**, “you,” in the model when telling someone their present role.",
    "A work action uses a different pattern: **Ziri ixeddem akked Rima.**, “Ziri works with Rima.” Compare the role sentence with this action sentence, and learn **akked Rima** as “with Rima.”",
    "**Ḥemmleɣ ad mahleɣ yid-s.**, “I like to work with him,” adds a preference about working together. For now, copy the complete phrase rather than deriving new work forms from **ixeddem** or **mahleɣ**."
   ],
   "ex": [
    [
     "Imir-a, kečč d aselmad.",
     "You're a teacher now."
    ],
    [
     "Ziri ixeddem akked Rima.",
     "Ziri works with Rima."
    ],
    [
     "Ḥemmleɣ ad mahleɣ yid-s.",
     "I like to work with him."
    ],
    [
     "Deg umahil ay yella, neɣ uhu?",
     "He's at work, isn't he?"
    ],
    [
     "Lliɣ ttmahaleɣ deg Ustṛalya.",
     "I used to work in Australia."
    ],
    [
     "Lliɣ ttmahaleɣ ɣer-sent.",
     "I used to work for them."
    ]
   ],
   "drills": [
    [
     "Say in Berber: You're a teacher now.",
     [
      "Imir-a, kečč d aselmad."
     ]
    ],
    [
     "Say in Berber: Ziri works with Rima.",
     [
      "Ziri ixeddem akked Rima."
     ]
    ],
    [
     "Say in Berber: I like to work with him.",
     [
      "Ḥemmleɣ ad mahleɣ yid-s."
     ]
    ],
    [
     "Say in Berber: He's at work, isn't he?",
     [
      "Deg umahil ay yella, neɣ uhu?"
     ]
    ],
    [
     "Say in Berber: I used to work in Australia.",
     [
      "Lliɣ ttmahaleɣ deg Ustṛalya."
     ]
    ],
    [
     "Say in Berber: I used to work for them.",
     [
      "Lliɣ ttmahaleɣ ɣer-sent."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking about a colleague",
   "lines": [
    [
     "A",
     "D aselmad aya?",
     "Is this a teacher?"
    ],
    [
     "B",
     "D aselmad aya.",
     "This is a teacher."
    ],
    [
     "A",
     "Ziri ixeddem akked Rima.",
     "Ziri works with Rima."
    ],
    [
     "B",
     "Ḥemmleɣ ad mahleɣ yid-s.",
     "I like to work with him."
    ],
    [
     "A",
     "Lliɣ ttmahaleɣ deg Ustṛalya.",
     "I used to work in Australia."
    ],
    [
     "B",
     "Lliɣ ttmahaleɣ ɣer-sent.",
     "I used to work for them."
    ]
   ],
   "qs": [
    {
     "q": "Who works with Rima?",
     "a": [
      "Ziri.",
      "Ziri"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Wants and needs",
  "goal": "Express a need and say that you want to sit or go home.",
  "can": [
   "Use Neḥwaj akud for a shared need.",
   "Recognize Ɣseɣ ad qqimeɣ cwiṭ da. and Yessefk ad dduɣ s axxam."
  ],
  "words": [
   [
    "Neḥwaj",
    "we need",
    "v"
   ],
   [
    "akud",
    "time",
    "n"
   ],
   [
    "takeṛṛust",
    "car",
    "n"
   ],
   [
    "Sriɣ",
    "I need",
    "v"
   ],
   [
    "Ɣseɣ",
    "I want; I would like",
    "v"
   ],
   [
    "qqimeɣ",
    "sit; stay, after ad",
    "v"
   ],
   [
    "da",
    "here",
    "adv"
   ],
   [
    "Yessefk",
    "it is necessary",
    "v"
   ],
   [
    "dduɣ",
    "go, after ad",
    "v"
   ],
   [
    "s axxam",
    "home; to the house",
    "phrase"
   ],
   [
    "ad",
    "particle before the following verb",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Following a wish with ad and an action",
   "summary": "Ɣseɣ ad qqimeɣ cwiṭ da. means “I’d like to sit here for a moment.”",
   "body": [
    "For a thing you need, start with a short model: **Ḥwajeɣ takeṛṛust.**, “I need a car.” **Neḥwaj akud.**, “We need time,” shows a group need. These are separate attested forms to learn.",
    "For an action you want, copy **Ɣseɣ ad qqimeɣ cwiṭ da.**, “I’d like to sit here for a moment.” The action **qqimeɣ** follows **ad**. Do not drop **ad** when reproducing this sentence.",
    "The necessary action in **Yessefk ad dduɣ s axxam.**, “I need to go home,” also follows **ad**. Compare it with **Yessefk ad dduɣ?**, “Should I go?”: the question is supplied as a complete short formula."
   ],
   "ex": [
    [
     "Neḥwaj akud.",
     "We need time."
    ],
    [
     "Ḥwajeɣ takeṛṛust.",
     "I need a car."
    ],
    [
     "Sriɣ aman.",
     "I need water."
    ],
    [
     "Ɣseɣ ad qqimeɣ cwiṭ da.",
     "I'd like to sit here for a moment."
    ],
    [
     "Yessefk ad dduɣ s axxam.",
     "I need to go home."
    ],
    [
     "Yessefk ad dduɣ?",
     "Should I go?"
    ]
   ],
   "drills": [
    [
     "Say in Berber: We need time.",
     [
      "Neḥwaj akud."
     ]
    ],
    [
     "Say in Berber: I need a car.",
     [
      "Ḥwajeɣ takeṛṛust."
     ]
    ],
    [
     "Say in Berber: I need water.",
     [
      "Sriɣ aman."
     ]
    ],
    [
     "Say in Berber: I'd like to sit here for a moment.",
     [
      "Ɣseɣ ad qqimeɣ cwiṭ da."
     ]
    ],
    [
     "Say in Berber: I need to go home.",
     [
      "Yessefk ad dduɣ s axxam."
     ]
    ],
    [
     "Say in Berber: Should I go?",
     [
      "Yessefk ad dduɣ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A pause before leaving",
   "lines": [
    [
     "A",
     "Ɣseɣ ad qqimeɣ cwiṭ da.",
     "I'd like to sit here for a moment."
    ],
    [
     "B",
     "Neḥwaj akud.",
     "We need time."
    ],
    [
     "A",
     "Sriɣ aman.",
     "I need water."
    ],
    [
     "B",
     "Ulac aman.",
     "There is no water."
    ],
    [
     "A",
     "Yessefk ad dduɣ s axxam.",
     "I need to go home."
    ],
    [
     "B",
     "Ass ameggaz.",
     "Have a nice day."
    ]
   ],
   "qs": [
    {
     "q": "What does speaker A need to do at the end?",
     "a": [
      "Go home.",
      "Go to the house."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word practice note about a pause before going home. Build it from the supplied sentences: state needs for time, water and transport, say you would like to sit, and explain that you need to go home. You may repeat those sentences in several short situations to reach the practice length. Keep all Berber forms attested; do not invent extra vocabulary to increase the word count.",
   "sub": "A good answer groups the needs clearly, uses ad in the two action expressions, and preserves the attested forms. The short model below shows one possible core note to reuse across the practice situations.",
   "use": [
    "Neḥwaj",
    "akud",
    "s axxam"
   ],
   "model": [
    "Neḥwaj akud. Ḥwajeɣ takeṛṛust. Sriɣ aman. Ɣseɣ ad qqimeɣ cwiṭ da. Yessefk ad dduɣ s axxam.",
    "The note moves from immediate needs to a wish to rest and a need to go home."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Past events",
  "goal": "Report a simple encounter and say what happened yesterday.",
  "can": [
   "Use Tom yeẓra Mary. for a past encounter.",
   "Recognize iḍelli in a report about yesterday."
  ],
  "words": [
   [
    "yeẓra",
    "saw",
    "v"
   ],
   [
    "iḍelli",
    "yesterday",
    "adv"
   ],
   [
    "iwet wenẓar",
    "it rained",
    "phrase"
   ],
   [
    "Ẓriɣ",
    "I saw; I have seen",
    "v"
   ],
   [
    "kan",
    "just; only",
    "adv"
   ],
   [
    "yeqqim",
    "stayed; sat",
    "v"
   ],
   [
    "Lliɣ",
    "I was",
    "v"
   ],
   [
    "ttedduɣ",
    "I was going, with Lliɣ",
    "v"
   ],
   [
    "yiman-nnes",
    "himself",
    "phrase"
   ],
   [
    "i yiman-nnes",
    "alone",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Time expressions in reports of past events",
   "summary": "Iḍelli iwet wenẓar. means “It rained yesterday.”",
   "body": [
    "**Iḍelli iwet wenẓar.**, “It rained yesterday,” begins with the time word **Iḍelli**. Learn **iwet wenẓar** as the complete weather expression in this example.",
    "**Imir-a kan ay ẓriɣ Tom.**, “I just saw Tom,” reports something very recent. Compare **Tom yeẓra Mary.**, “Tom saw Mary”: **ẓriɣ** and **yeẓra** are the specific forms supplied for these speakers and subjects.",
    "**Lliɣ ttedduɣ ad dduɣ.**, “I was just leaving,” presents an action already under way. **Ziri yeqqim.**, “Ziri stayed,” is a shorter completed-event report. Learn each as an attested past expression rather than treating one word as a universal past marker."
   ],
   "ex": [
    [
     "Tom yeẓra Mary.",
     "Tom saw Mary."
    ],
    [
     "Iḍelli iwet wenẓar.",
     "It rained yesterday."
    ],
    [
     "Imir-a kan ay ẓriɣ Tom.",
     "I just saw Tom."
    ],
    [
     "Ziri yeqqim.",
     "Ziri stayed."
    ],
    [
     "Lliɣ ttedduɣ ad dduɣ.",
     "I was just leaving."
    ],
    [
     "Yella i yiman-nnes.",
     "He was alone."
    ]
   ],
   "drills": [
    [
     "Say in Berber: Tom saw Mary.",
     [
      "Tom yeẓra Mary."
     ]
    ],
    [
     "Say in Berber: It rained yesterday.",
     [
      "Iḍelli iwet wenẓar."
     ]
    ],
    [
     "Say in Berber: I just saw Tom.",
     [
      "Imir-a kan ay ẓriɣ Tom."
     ]
    ],
    [
     "Say in Berber: Ziri stayed.",
     [
      "Ziri yeqqim."
     ]
    ],
    [
     "Say in Berber: I was just leaving.",
     [
      "Lliɣ ttedduɣ ad dduɣ."
     ]
    ],
    [
     "Say in Berber: He was alone.",
     [
      "Yella i yiman-nnes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Exchanging news about Tom",
   "lines": [
    [
     "A",
     "Imir-a kan ay ẓriɣ Tom.",
     "I just saw Tom."
    ],
    [
     "B",
     "Tom yeẓra Mary.",
     "Tom saw Mary."
    ],
    [
     "A",
     "Iḍelli iwet wenẓar.",
     "It rained yesterday."
    ],
    [
     "B",
     "Lliɣ ttedduɣ ad dduɣ.",
     "I was just leaving."
    ],
    [
     "A",
     "Ziri yeqqim.",
     "Ziri stayed."
    ],
    [
     "B",
     "Yella i yiman-nnes.",
     "He was alone."
    ]
   ],
   "qs": [
    {
     "q": "Who did Tom see?",
     "a": [
      "Mary.",
      "Mary"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Plans and the future",
  "goal": "Recognize a future plan and ask about a future location or bus.",
  "can": [
   "Use Tom ad yeg aya. to report a plan.",
   "Ask Mani ad tilid ass n letniyen? about Monday."
  ],
  "words": [
   [
    "yeddu",
    "walk; go, after ad",
    "v"
   ],
   [
    "yeg",
    "do, after ad",
    "v"
   ],
   [
    "Mani",
    "where",
    "adv"
   ],
   [
    "tilid",
    "you will be, after ad",
    "v"
   ],
   [
    "ass n letniyen",
    "Monday",
    "phrase"
   ],
   [
    "D acu n usakal",
    "what bus",
    "phrase"
   ],
   [
    "aydeg",
    "in which",
    "phrase"
   ],
   [
    "ara",
    "particle in the attested future question",
    "particle"
   ],
   [
    "d-yas",
    "come; arrive",
    "v"
   ],
   [
    "Sanda",
    "wherever, in this example",
    "adv"
   ],
   [
    "teddam",
    "you go",
    "v"
   ],
   [
    "teddum",
    "you will come, after ad",
    "v"
   ]
  ],
  "grammar": {
   "title": "Future statements with ad",
   "summary": "Tom ad yeg aya. means “Tom will do it.”",
   "body": [
    "**Ad yeddu.**, “He will walk,” and **Tom ad yeg aya.**, “Tom will do it,” both use **ad** before the action. These complete examples support future statements; earlier wish expressions also used **ad**, so it does not mean “will” in every context.",
    "For a future location, use **Mani ad tilid ass n letniyen?**, “Where will you be on Monday?” Keep the day expression **ass n letniyen** together and retain the supplied spelling **tilid**.",
    "**D acu n usakal aydeg ara d-yas Tom?**, “What bus will Tom be on?”, uses **ara** in this question. Copy that question as a whole instead of swapping **ad** and **ara** freely."
   ],
   "ex": [
    [
     "Ad yeddu.",
     "He will walk."
    ],
    [
     "Tom ad yeg aya.",
     "Tom will do it."
    ],
    [
     "Mani ad tilid ass n letniyen?",
     "Where will you be on Monday?"
    ],
    [
     "D acu n usakal aydeg ara d-yas Tom?",
     "What bus will Tom be on?"
    ],
    [
     "Sanda ay teddam, ad dduɣ.",
     "I'll follow you everywhere."
    ],
    [
     "Ad teddum yid-i?",
     "Will you come with me?"
    ]
   ],
   "drills": [
    [
     "Say in Berber: He will walk.",
     [
      "Ad yeddu."
     ]
    ],
    [
     "Say in Berber: Tom will do it.",
     [
      "Tom ad yeg aya."
     ]
    ],
    [
     "Say in Berber: Where will you be on Monday?",
     [
      "Mani ad tilid ass n letniyen?"
     ]
    ],
    [
     "Say in Berber: What bus will Tom be on?",
     [
      "D acu n usakal aydeg ara d-yas Tom?"
     ]
    ],
    [
     "Say in Berber: I'll follow you everywhere.",
     [
      "Sanda ay teddam, ad dduɣ."
     ]
    ],
    [
     "Say in Berber: Will you come with me?",
     [
      "Ad teddum yid-i?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Going together",
   "lines": [
    [
     "A",
     "Ad teddum yid-i?",
     "Will you come with me?"
    ],
    [
     "B",
     "Sanda ay teddam, ad dduɣ.",
     "I'll follow you everywhere."
    ],
    [
     "A",
     "D acu n usakal aydeg ara d-yas Tom?",
     "What bus will Tom be on?"
    ],
    [
     "B",
     "Tom ad yeddu.",
     "Tom will walk."
    ],
    [
     "A",
     "Yessefk ad dduɣ?",
     "Should I go?"
    ],
    [
     "B",
     "D lawan ad tedduḍ.",
     "It's high time you got going."
    ]
   ],
   "qs": [
    {
     "q": "How will Tom travel, according to the reply?",
     "a": [
      "He will walk.",
      "On foot."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "House and home",
  "goal": "Describe a house and follow simple statements about doors and windows.",
  "can": [
   "Recognize Yelha uxxam-nni. as a comment about a house.",
   "Identify taddart-nni and usakal-nni as nouns with the observed -nni ending."
  ],
  "words": [
   [
    "Yelha",
    "is nice; is cool",
    "v"
   ],
   [
    "uxxam-nni",
    "this house",
    "n"
   ],
   [
    "Tettwalim",
    "you see",
    "v"
   ],
   [
    "taddart-nni",
    "the house",
    "n"
   ],
   [
    "Yerẓem",
    "he opened",
    "v"
   ],
   [
    "tawwurt",
    "door",
    "n"
   ],
   [
    "Teldey",
    "is open",
    "v"
   ],
   [
    "tzewwut",
    "window",
    "n"
   ],
   [
    "Yeɣleq",
    "he shut",
    "v"
   ],
   [
    "deffir-s",
    "behind him",
    "phrase"
   ],
   [
    "usakal-nni",
    "that bus",
    "n"
   ]
  ],
  "grammar": {
   "title": "Recognizing a particular thing with -nni",
   "summary": "Yelha uxxam-nni. means “This house is cool.”",
   "body": [
    "In **Yelha uxxam-nni.**, the noun **uxxam-nni** refers to a particular house. The supplied translation calls it “this house”; keep the ending attached to the noun.",
    "**Tettwalim taddart-nni imir-a?**, “Can you see the house now?”, shows the same ending on **taddart-nni**. Both house examples refer to an identifiable house, although their English translations use different determiners.",
    "Compare **Tom ur yelli ara deg usakal-nni.**, “Tom wasn’t on that bus.” The same visible **-nni** ending appears with a bus. These examples support recognizing a particular referent, without requiring a general rule that it always translates as “this” or “that.”"
   ],
   "ex": [
    [
     "Yelha uxxam-nni.",
     "This house is cool."
    ],
    [
     "Tettwalim taddart-nni imir-a?",
     "Can you see the house now?"
    ],
    [
     "Yerẓem tawwurt!",
     "He opened the door!"
    ],
    [
     "Teldey tzewwut.",
     "The window is open."
    ],
    [
     "Yeɣleq tawwurt deffir-s.",
     "He shut the door behind him."
    ],
    [
     "Tom ur yelli ara deg usakal-nni.",
     "Tom wasn't on that bus."
    ]
   ],
   "drills": [
    [
     "Say in Berber: This house is cool.",
     [
      "Yelha uxxam-nni."
     ]
    ],
    [
     "Say in Berber: Can you see the house now?",
     [
      "Tettwalim taddart-nni imir-a?"
     ]
    ],
    [
     "Say in Berber: He opened the door!",
     [
      "Yerẓem tawwurt!"
     ]
    ],
    [
     "Say in Berber: The window is open.",
     [
      "Teldey tzewwut."
     ]
    ],
    [
     "Say in Berber: He shut the door behind him.",
     [
      "Yeɣleq tawwurt deffir-s."
     ]
    ],
    [
     "Say in Berber: Tom wasn't on that bus.",
     [
      "Tom ur yelli ara deg usakal-nni."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Arriving at a house",
   "lines": [
    [
     "A",
     "Tettwalim taddart-nni imir-a?",
     "Can you see the house now?"
    ],
    [
     "B",
     "Yelha uxxam-nni.",
     "This house is cool."
    ],
    [
     "A",
     "Tom atan da.",
     "Tom is here."
    ],
    [
     "B",
     "Yerẓem tawwurt!",
     "He opened the door!"
    ],
    [
     "A",
     "Teldey tzewwut.",
     "The window is open."
    ],
    [
     "B",
     "Yeɣleq tawwurt deffir-s.",
     "He shut the door behind him."
    ]
   ],
   "qs": [
    {
     "q": "What is open apart from the door being opened?",
     "a": [
      "The window.",
      "A window."
     ]
    }
   ]
  },
  "text": {
   "title": "An arrival at the house",
   "kind": "Story",
   "paras": [
    [
     "Yelha uxxam-nni. Tettwalim taddart-nni imir-a?",
     "This house is cool. Can you see the house now?"
    ],
    [
     "Yerẓem tawwurt! Yeɣleq tawwurt deffir-s.",
     "He opened the door! He shut the door behind him."
    ],
    [
     "Teldey tzewwut. Tom yeqqim, yettmuqqul seg tzewwut.",
     "The window is open. Tom sat looking out of the window."
    ]
   ],
   "qs": [
    {
     "q": "What does the man shut behind him?",
     "a": [
      "The door.",
      "A door."
     ]
    },
    {
     "q": "What does Tom look out of?",
     "a": [
      "The window.",
      "A window."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Health and the body",
  "goal": "Say that you are not sick and understand a need for medical care.",
  "can": [
   "Use Ur uḍineɣ. to say that you are not sick.",
   "Recognize Ur sɛiɣ ara asihaṛ. and Ilaq ad qqimeɣ deg usegnaf."
  ],
  "words": [
   [
    "uḍineɣ",
    "be sick, in Ur uḍineɣ",
    "v"
   ],
   [
    "asihaṛ",
    "appointment",
    "n"
   ],
   [
    "zmireɣ",
    "can, in Ur zmireɣ",
    "v"
   ],
   [
    "waliɣ",
    "see, after ad",
    "v"
   ],
   [
    "mliḥ",
    "well",
    "adv"
   ],
   [
    "Ilaq",
    "it is necessary",
    "v"
   ],
   [
    "Ur uḍineɣ",
    "I am not sick",
    "phrase"
   ],
   [
    "ɣer yimsujji",
    "to a doctor",
    "phrase"
   ],
   [
    "yezga",
    "was always, with yella",
    "v"
   ],
   [
    "yuḍen",
    "sick; was sick",
    "v"
   ]
  ],
  "grammar": {
   "title": "Learning attested negative health expressions",
   "summary": "Ur uḍineɣ. means “I’m not sick.”",
   "body": [
    "**Ur uḍineɣ.**, “I’m not sick,” is a complete short negative sentence. Notice that the supplied example has **Ur** and no **ara**; preserve this expression as given.",
    "**Ur sɛiɣ ara asihaṛ.**, “I don’t have an appointment,” contains both **Ur** and **ara**. This example places **sɛiɣ** between them. Learn this useful appointment sentence without adding **ara** to every other negative expression.",
    "**Ur zmireɣ ad waliɣ mliḥ.**, “I can’t see well,” is another supplied negative without **ara**. The phrase **ad waliɣ mliḥ** tells what the speaker cannot do. These examples show why copying complete attested negatives is safer than applying one blanket rule."
   ],
   "ex": [
    [
     "Ur uḍineɣ.",
     "I'm not sick."
    ],
    [
     "Ur sɛiɣ ara asihaṛ.",
     "I don't have an appointment."
    ],
    [
     "Ur zmireɣ ad waliɣ mliḥ.",
     "I can't see well."
    ],
    [
     "Ilaq ad qqimeɣ deg usegnaf.",
     "I've got to stay in the hospital."
    ],
    [
     "Yessefk ad teddum ɣer yimsujji.",
     "You need to get to a doctor."
    ],
    [
     "Yella yezga yuḍen.",
     "He was sick all the time."
    ]
   ],
   "drills": [
    [
     "Say in Berber: I'm not sick.",
     [
      "Ur uḍineɣ."
     ]
    ],
    [
     "Say in Berber: I don't have an appointment.",
     [
      "Ur sɛiɣ ara asihaṛ."
     ]
    ],
    [
     "Say in Berber: I can't see well.",
     [
      "Ur zmireɣ ad waliɣ mliḥ."
     ]
    ],
    [
     "Say in Berber: I've got to stay in the hospital.",
     [
      "Ilaq ad qqimeɣ deg usegnaf."
     ]
    ],
    [
     "Say in Berber: You need to get to a doctor.",
     [
      "Yessefk ad teddum ɣer yimsujji."
     ]
    ],
    [
     "Say in Berber: He was sick all the time.",
     [
      "Yella yezga yuḍen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Explaining a difficulty with sight",
   "lines": [
    [
     "A",
     "Ur zmireɣ ad waliɣ mliḥ.",
     "I can't see well."
    ],
    [
     "B",
     "Yessefk ad teddum ɣer yimsujji.",
     "You need to get to a doctor."
    ],
    [
     "A",
     "Ur sɛiɣ ara asihaṛ.",
     "I don't have an appointment."
    ],
    [
     "B",
     "D lawan ad tedduḍ.",
     "It's high time you got going."
    ],
    [
     "A",
     "Ilaq ad qqimeɣ deg usegnaf.",
     "I've got to stay in the hospital."
    ],
    [
     "B",
     "Ass ameggaz.",
     "Have a nice day."
    ]
   ],
   "qs": [
    {
     "q": "What difficulty does speaker A report?",
     "a": [
      "They cannot see well.",
      "Difficulty seeing well."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Comparing and preferences",
  "goal": "Ask about tea preferences and request more milk or water.",
  "can": [
   "Use ugar in Neḥwaj ugar.",
   "Recognize the choice between atay azegzaw and aberkan."
  ],
  "words": [
   [
    "ugar",
    "more",
    "adv"
   ],
   [
    "rnuɣ",
    "have more; add, after ad",
    "v"
   ],
   [
    "akeffay",
    "milk",
    "n"
   ],
   [
    "Rnu",
    "have more; add",
    "v"
   ],
   [
    "sew",
    "drink",
    "v"
   ],
   [
    "atay",
    "tea",
    "n"
   ],
   [
    "azegzaw",
    "green",
    "adj"
   ],
   [
    "aberkan",
    "black",
    "adj"
   ],
   [
    "tḥemmlemt",
    "you prefer; you like",
    "v"
   ],
   [
    "Winna-nnek",
    "yours",
    "phrase"
   ],
   [
    "diri-t",
    "is bad",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "More and worse with ugar",
   "summary": "Neḥwaj ugar. means “More is needed.”",
   "body": [
    "**Neḥwaj ugar.**, “More is needed,” introduces **ugar**, “more.” Compare **Winna-nnek diri-t ugar.**, “Yours is worse”: the same word increases the negative quality in this supplied comparison.",
    "Requests for an additional quantity use another attested pattern: **Ɣseɣ ad rnuɣ akeffay.**, “I want more milk.” Do not insert **ugar** into that sentence; learn **ad rnuɣ akeffay** as the observed expression.",
    "**Rnu sew aman.**, “Drink more water,” gives a short instruction about quantity. A choice rather than a quantity appears in **D atay azegzaw ay tḥemmlemt neɣ d aberkan?**, “Do you prefer green or black tea?” Here **neɣ** separates the two choices."
   ],
   "ex": [
    [
     "Neḥwaj ugar.",
     "More is needed."
    ],
    [
     "Winna-nnek diri-t ugar.",
     "Yours is worse."
    ],
    [
     "Ɣseɣ ad rnuɣ akeffay.",
     "I want more milk."
    ],
    [
     "Bɣiɣ ad rnuɣ akeffay.",
     "I want more milk."
    ],
    [
     "Rnu sew aman.",
     "Drink more water."
    ],
    [
     "D atay azegzaw ay tḥemmlemt neɣ d aberkan?",
     "Do you prefer green or black tea?"
    ]
   ],
   "drills": [
    [
     "Say in Berber: More is needed.",
     [
      "Neḥwaj ugar."
     ]
    ],
    [
     "Say in Berber: Yours is worse.",
     [
      "Winna-nnek diri-t ugar."
     ]
    ],
    [
     "Say in Berber: I want more milk.",
     [
      "Ɣseɣ ad rnuɣ akeffay.",
      "Bɣiɣ ad rnuɣ akeffay."
     ]
    ],
    [
     "Say in Berber: I want more milk.",
     [
      "Ɣseɣ ad rnuɣ akeffay.",
      "Bɣiɣ ad rnuɣ akeffay."
     ]
    ],
    [
     "Say in Berber: Drink more water.",
     [
      "Rnu sew aman."
     ]
    ],
    [
     "Say in Berber: Do you prefer green or black tea?",
     [
      "D atay azegzaw ay tḥemmlemt neɣ d aberkan?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Choosing another drink",
   "lines": [
    [
     "A",
     "D atay azegzaw ay tḥemmlemt neɣ d aberkan?",
     "Do you prefer green or black tea?"
    ],
    [
     "B",
     "Ɣseɣ ad rnuɣ akeffay.",
     "I want more milk."
    ],
    [
     "A",
     "Rnu sew aman.",
     "Drink more water."
    ],
    [
     "B",
     "Uhu, tanemmirt.",
     "No, thank you."
    ],
    [
     "A",
     "Ḥwajeɣ cwiṭ n waman.",
     "I need some water."
    ],
    [
     "B",
     "Neḥwaj ugar.",
     "More is needed."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask for after the tea question?",
     "a": [
      "More milk.",
      "Milk."
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Instructions and requests",
  "goal": "Make a polite request and suggest beginning a shared activity.",
  "can": [
   "Use Ttxil-k, eg aya. for a polite request.",
   "Use Nezmer ad nebdu. and Nezmer ad nɣer. to propose possible activities."
  ],
  "words": [
   [
    "Ttxil-k",
    "please",
    "phrase"
   ],
   [
    "eg",
    "do",
    "v"
   ],
   [
    "ṣeggem-it",
    "fix it",
    "v"
   ],
   [
    "Ɣer",
    "read",
    "v"
   ],
   [
    "Nezmer",
    "we can",
    "v"
   ],
   [
    "nebdu",
    "begin, after ad",
    "v"
   ],
   [
    "nɣer",
    "read, after ad",
    "v"
   ],
   [
    "Aset-d",
    "come, in this invitation",
    "v"
   ],
   [
    "nemlil",
    "meet, after ad",
    "v"
   ],
   [
    "Aset-d ad nemlil ad Tom",
    "Let's meet Tom",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite requests with Ttxil-k",
   "summary": "Ttxil-k, eg aya. means “Please do that.”",
   "body": [
    "**Ɣer!**, “Read!”, is a short direct instruction. **Ttxil-k, eg aya.**, “Please do that,” shows **Ttxil-k** before an instruction to make the request polite.",
    "The same opening appears in **Ttxil-k, ṣeggem-it.**, “Please fix it.” Keep **ṣeggem-it** together: the supplied expression already includes the object “it.” These two examples provide ready-made polite requests.",
    "For a shared activity, **Nezmer ad nebdu.**, “We can begin,” and **Nezmer ad nɣer.**, “We could read,” show **Nezmer ad** followed by the action. They state what is possible; **Aset-d ad nemlil ad Tom.**, “Let’s meet Tom,” is a separate attested invitation to learn whole."
   ],
   "ex": [
    [
     "Ɣer!",
     "Read!"
    ],
    [
     "Ttxil-k, eg aya.",
     "Please do that."
    ],
    [
     "Ttxil-k, ṣeggem-it.",
     "Please fix it."
    ],
    [
     "Nezmer ad nebdu.",
     "We can begin."
    ],
    [
     "Nezmer ad nɣer.",
     "We could read."
    ],
    [
     "Aset-d ad nemlil ad Tom.",
     "Let's meet Tom."
    ]
   ],
   "drills": [
    [
     "Say in Berber: Read!",
     [
      "Ɣer!"
     ]
    ],
    [
     "Say in Berber: Please do that.",
     [
      "Ttxil-k, eg aya."
     ]
    ],
    [
     "Say in Berber: Please fix it.",
     [
      "Ttxil-k, ṣeggem-it."
     ]
    ],
    [
     "Say in Berber: We can begin.",
     [
      "Nezmer ad nebdu."
     ]
    ],
    [
     "Say in Berber: We could read.",
     [
      "Nezmer ad nɣer."
     ]
    ],
    [
     "Say in Berber: Let's meet Tom.",
     [
      "Aset-d ad nemlil ad Tom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Beginning a reading activity",
   "lines": [
    [
     "A",
     "Nezmer ad nebdu.",
     "We can begin."
    ],
    [
     "B",
     "Nezmer ad nɣer.",
     "We could read."
    ],
    [
     "A",
     "Ɣer!",
     "Read!"
    ],
    [
     "B",
     "Yessefk ad aruɣ aya?",
     "Should I write that down?"
    ],
    [
     "A",
     "Ttxil-k, eg aya.",
     "Please do that."
    ],
    [
     "B",
     "D takti yelhan.",
     "Nice idea."
    ]
   ],
   "qs": [
    {
     "q": "What activity do the speakers propose?",
     "a": [
      "Reading.",
      "They propose reading."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word practice script for several short sessions with a study partner. Use the supplied sentences to suggest beginning and reading, ask politely for an action or a repair, and suggest meeting Tom. Repeat these small exchanges across the sessions if needed to reach the practice length. Use only the attested expressions; do not invent new instructions or verb forms.",
   "sub": "A good answer gives each short session a clear purpose and places Ttxil-k before its attested instruction. The model is a compact six-sentence sequence that can be reused in the longer practice script.",
   "use": [
    "Ttxil-k",
    "Nezmer",
    "nɣer"
   ],
   "model": [
    "Nezmer ad nebdu. Nezmer ad nɣer. Ɣer! Ttxil-k, eg aya. Ttxil-k, ṣeggem-it. Aset-d ad nemlil ad Tom.",
    "The script combines possible shared activities, direct instructions and polite requests using complete attested sentences."
   ]
  }
 }
])['ber'];
export default makeCourse({
  id: 'ber', catalogId: 'ber', name: "Berber (Tatoeba collective)", variety: "Berber (Tatoeba collective) — foundation course built from attested corpus material",
  script: 'latin', dir: 'ltr', bcp47: "ber", tts: ["ber"], sr: "ber", hue: 320, emblem: "B", translit: false, charTokens: false,
  review: 'Model-assisted authoring from the language’s licensed corpora, every word and sentence attested there (94% of its sentences are quoted verbatim from the corpora, the rest composed from attested words); awaiting native-speaker review. Report any error from the item menu.',
  sources: b.sources, persons: [],
  units: b.units, vocab: b.vocab, grammar: b.grammar, dialogues: b.dialogues, texts: b.texts, scenarios: b.scenarios || [], writing: b.writing || [],
});
