import { advBlock } from './_adv.js';

// Interlingua B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_INA = advBlock('ina', 18, [
 {
  "level": "A1",
  "title": "Que? Qui? Ubi? Asking questions",
  "goal": "Ask simple questions with question words and with esque or an.",
  "can": [
   "I can ask what, who, where and why with que, qui, ubi and proque.",
   "I can turn a statement into a yes/no question with esque, an or by putting es first."
  ],
  "words": [
   [
    "que",
    "what",
    "pron"
   ],
   [
    "qui",
    "who",
    "pron"
   ],
   [
    "ubi",
    "where",
    "adv"
   ],
   [
    "proque",
    "why",
    "adv"
   ],
   [
    "qual",
    "which, what",
    "det"
   ],
   [
    "esque",
    "question particle (is it that)",
    "particle"
   ],
   [
    "an",
    "question particle (whether)",
    "particle"
   ],
   [
    "hic",
    "here",
    "adv"
   ],
   [
    "illac",
    "there",
    "adv"
   ],
   [
    "ancora",
    "still",
    "adv"
   ],
   [
    "castello",
    "castle",
    "n"
   ],
   [
    "guida",
    "guide",
    "n"
   ]
  ],
  "grammar": {
   "title": "Question words and yes/no questions",
   "summary": "Put the question word first: Que vole ille? means What does he want?",
   "body": [
    "To ask for information, start the sentence with a question word: **que** (what), **qui** (who), **ubi** (where), **proque** (why) or **qual** (which, what). Compare **Que vole ille?** (What does he want?) and **Qui essera ibi?** (Who'll be there?).",
    "After the question word the verb usually comes before the subject: **Ubi son les W.C.?** (Where are the toilets?) and **Proque es vos ancora hic, Tom?** (Why are you still here, Tom?). The verb form itself does not change.",
    "For a yes/no question you can put **esque** in front of an ordinary statement: **Esque vos ambes parla germano?** (Do you both speak German?). The word **an** does the same job: **An illo es rubie?** (Is it red?).",
    "You can also simply put the verb first: **Es ille grande?** (Is he tall?). All three patterns are correct; esque is the clearest for a beginner."
   ],
   "ex": [
    [
     "Que vole ille?",
     "What does he want?"
    ],
    [
     "Qui essera ibi?",
     "Who'll be there?"
    ],
    [
     "Ubi son les W.C.?",
     "Where are the toilets?"
    ],
    [
     "Proque es vos ancora hic, Tom?",
     "Why are you still here, Tom?"
    ],
    [
     "Esque vos ambes parla germano?",
     "Do you both speak German?"
    ],
    [
     "An illo es rubie?",
     "Is it red?"
    ]
   ],
   "drills": [
    [
     "Say in Interlingua: What does he want?",
     [
      "Que vole ille?"
     ]
    ],
    [
     "Say in Interlingua: Who'll be there?",
     [
      "Qui essera ibi?"
     ]
    ],
    [
     "Say in Interlingua: Where are the toilets?",
     [
      "Ubi son les W.C.?"
     ]
    ],
    [
     "Ask with an: Is it red?",
     [
      "An illo es rubie?"
     ]
    ],
    [
     "Ask with the verb first: Is he tall?",
     [
      "Es ille grande?"
     ]
    ],
    [
     "Say in Interlingua: Why am I sad?",
     [
      "Proque es io triste?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Qui es ille?",
   "lines": [
    [
     "A",
     "Que vole ille?",
     "What does he want?"
    ],
    [
     "B",
     "Io non sape. Esque tu cognosce Tom?",
     "I don't know. Do you know Tom?"
    ],
    [
     "A",
     "No. Qui es ille?",
     "No. Who is he?"
    ],
    [
     "B",
     "Ille es un guida.",
     "He is a guide."
    ],
    [
     "A",
     "Ubi es illo?",
     "Where is it?"
    ],
    [
     "B",
     "Ille es in le castello.",
     "He's in the castle."
    ],
    [
     "A",
     "Proque es ille illac?",
     "Why is he there?"
    ],
    [
     "B",
     "Io ha nulle idea.",
     "I have no idea."
    ]
   ],
   "qs": [
    {
     "q": "What is Tom's job?",
     "a": [
      "He is a guide",
      "a guide"
     ]
    },
    {
     "q": "Where is he?",
     "a": [
      "In the castle",
      "in the castle"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Il me place: likes and needs",
  "goal": "Say what you love, like, want and need.",
  "can": [
   "I can say what I love with ama: Io ama cattos.",
   "I can say what I like with il me place and what I need with ha besonio de."
  ],
  "words": [
   [
    "ama",
    "loves",
    "v"
   ],
   [
    "il me place",
    "I like (it pleases me)",
    "phrase"
   ],
   [
    "besonio",
    "need",
    "n"
   ],
   [
    "favor",
    "favour",
    "n"
   ],
   [
    "cattos",
    "cats",
    "n"
   ],
   [
    "alimento",
    "food",
    "n"
   ],
   [
    "libros",
    "books",
    "n"
   ],
   [
    "cocina",
    "cooking, cuisine",
    "n"
   ],
   [
    "tote le duo",
    "both",
    "phrase"
   ],
   [
    "prende",
    "take",
    "v"
   ]
  ],
  "grammar": {
   "title": "Loving, liking and needing",
   "summary": "Use ama for love and il me place for liking: Io ama cattos means I love cats.",
   "body": [
    "**ama** means love and is used like any other verb: **Io ama cattos.** (I love cats.) and **Nos ama tu libros.** (We love your books.). A person as object pronoun goes before the verb: **Io te ama multo.** (I love you a lot.).",
    "To say that you like something, Interlingua often says that it pleases you: **Il me place parlar con te.** (I like talking to you, literally it pleases me to talk with you). The thing liked can be a noun too: **Il me place le cocina letton.** (I like Latvian food.).",
    "Need is expressed with **haber besonio de**, literally to have need of: **Io ha besonio de un favor.** (I need a favor.).",
    "Wanting uses **vole**: **Io vole tote le duo.** (I want both.)."
   ],
   "ex": [
    [
     "Io ama cattos.",
     "I love cats."
    ],
    [
     "Nos ama tu libros.",
     "We love your books."
    ],
    [
     "Io te ama multo.",
     "I love you a lot."
    ],
    [
     "Il me place parlar con te.",
     "I like talking to you."
    ],
    [
     "Io ha besonio de un favor.",
     "I need a favor."
    ],
    [
     "Io vole tote le duo.",
     "I want both."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua: I love cats.",
     [
      "Io ama cattos."
     ]
    ],
    [
     "Say in Interlingua: I need a favor.",
     [
      "Io ha besonio de un favor."
     ]
    ],
    [
     "Say with il me place: I like talking to you (tu).",
     [
      "Il me place parlar con te."
     ]
    ],
    [
     "Say in Interlingua: I want both.",
     [
      "Io vole tote le duo."
     ]
    ],
    [
     "Say in Interlingua: We love your books.",
     [
      "Nos ama tu libros."
     ]
    ],
    [
     "Say in Interlingua: I like Latvian food.",
     [
      "Il me place le cocina letton."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un favor",
   "lines": [
    [
     "A",
     "Vole tu plus de caffe?",
     "Would you like more coffee?"
    ],
    [
     "B",
     "No, gratias. Io ha besonio de un favor.",
     "No, thanks. I need a favor."
    ],
    [
     "A",
     "Que?",
     "What?"
    ],
    [
     "B",
     "Nos ama tu libros.",
     "We love your books."
    ],
    [
     "A",
     "Prende toto, si tu vole.",
     "Take everything, if you want."
    ],
    [
     "B",
     "Io vole tote le duo.",
     "I want both."
    ],
    [
     "A",
     "Il me place parlar con te.",
     "I like talking to you."
    ]
   ],
   "qs": [
    {
     "q": "What does B need?",
     "a": [
      "A favor",
      "a favour"
     ]
    },
    {
     "q": "What do they love?",
     "a": [
      "A's books",
      "your books",
      "the books"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a new friend about what you love, what you like and what you need. Use ama, il me place and ha besonio de.",
   "sub": "Four to six simple sentences: two things you love, one or two things you like, one thing you need.",
   "use": [
    "ama",
    "besonio",
    "alimento"
   ],
   "model": [
    "Io ama cattos. Io ama alimento. Il me place le cocina letton. Il me place parlar con te. Io ha besonio de un favor.",
    "Each sentence uses one of the three patterns: ama, il me place and ha besonio de."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Iste loco es meraviliose: describing people and places",
  "goal": "Describe people, houses and places with adjectives and intensifiers.",
  "can": [
   "I can place adjectives after or before the noun: un homine debile, le grande casas.",
   "I can make descriptions stronger with multo and tanto, keeping adjectives unchanged in the plural."
  ],
  "words": [
   [
    "loco",
    "place",
    "n"
   ],
   [
    "meraviliose",
    "wonderful",
    "adj"
   ],
   [
    "tecto",
    "roof",
    "n"
   ],
   [
    "basse",
    "low",
    "adj"
   ],
   [
    "debile",
    "weak, puny",
    "adj"
   ],
   [
    "obstinate",
    "stubborn",
    "adj"
   ],
   [
    "independente",
    "independent",
    "adj"
   ],
   [
    "feminas",
    "women",
    "n"
   ],
   [
    "monte",
    "mountain",
    "n"
   ],
   [
    "blau",
    "blue",
    "adj"
   ],
   [
    "silente",
    "quiet",
    "adj"
   ],
   [
    "tanto",
    "so",
    "adv"
   ],
   [
    "vista",
    "view",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing with adjectives",
   "summary": "Adjectives do not change for plural: Illas es feminas independente means They're independent women.",
   "body": [
    "Describe with **esser** plus an adjective: **Iste loco es meraviliose.** (This place is wonderful.). Make it stronger with **multo** (very): **Le tecto es multo basse.** (The roof is very low.), or with **tanto** (so): **Vos es tanto obstinate.** (You're so stubborn.).",
    "An adjective usually follows its noun: **Ille era un homine debile.** (He was a puny man.). Some common adjectives such as **grande** can stand before it: **Le grande casas sur le monte es blau.** (The big houses on the mountain are blue.).",
    "The noun takes the plural ending, but the adjective stays the same: **Illas es feminas independente.** (They're independent women.) and **casas ... es blau**, not blaus. The same is true after a plural subject: **Illes es silente.** (They're quiet.)."
   ],
   "ex": [
    [
     "Iste loco es meraviliose.",
     "This place is wonderful."
    ],
    [
     "Le tecto es multo basse.",
     "The roof is very low."
    ],
    [
     "Ille era un homine debile.",
     "He was a puny man."
    ],
    [
     "Vos es tanto obstinate.",
     "You're so stubborn."
    ],
    [
     "Illas es feminas independente.",
     "They're independent women."
    ],
    [
     "Le grande casas sur le monte es blau.",
     "The big houses on the mountain are blue."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua: This place is wonderful.",
     [
      "Iste loco es meraviliose."
     ]
    ],
    [
     "Say in Interlingua: The roof is very low.",
     [
      "Le tecto es multo basse."
     ]
    ],
    [
     "Say in Interlingua: He was a puny man.",
     [
      "Ille era un homine debile."
     ]
    ],
    [
     "Say in Interlingua: They're independent women (illas).",
     [
      "Illas es feminas independente."
     ]
    ],
    [
     "Say with vos and tanto: You're so stubborn.",
     [
      "Vos es tanto obstinate."
     ]
    ],
    [
     "Say in Interlingua: They're quiet (illes).",
     [
      "Illes es silente."
     ]
    ]
   ],
   "mistake": [
    "Illas es feminas independentes.",
    "Illas es feminas independente.",
    "Only the noun takes the plural ending; the adjective stays unchanged."
   ]
  },
  "dialogue": {
   "title": "Le casa sur le monte",
   "lines": [
    [
     "A",
     "Como es le casa?",
     "What is the house like?"
    ],
    [
     "B",
     "Le tecto es multo basse.",
     "The roof is very low."
    ],
    [
     "A",
     "E le loco?",
     "And the place?"
    ],
    [
     "B",
     "Iste loco es meraviliose. Le vista es fantastic.",
     "This place is wonderful. The view is amazing."
    ],
    [
     "A",
     "Qui habita illac?",
     "Who lives there?"
    ],
    [
     "B",
     "Duo feminas. Illas es feminas independente.",
     "Two women. They're independent women."
    ],
    [
     "A",
     "Illas es silente?",
     "Are they quiet?"
    ],
    [
     "B",
     "Si, ma illas es tanto obstinate!",
     "Yes, but they're so stubborn!"
    ]
   ],
   "qs": [
    {
     "q": "What is the roof like?",
     "a": [
      "Very low",
      "very low"
     ]
    },
    {
     "q": "Who lives in the house?",
     "a": [
      "Two women",
      "two independent women"
     ]
    }
   ]
  },
  "text": {
   "title": "Le casas sur le monte",
   "kind": "Story",
   "paras": [
    [
     "Iste loco es meraviliose. Le grande casas sur le monte es blau. Le vista es fantastic.",
     "This place is wonderful. The big houses on the mountain are blue. The view is amazing."
    ],
    [
     "Mi matre cresceva multo povre. Illa es un femina independente.",
     "My mother grew up very poor. She is an independent woman."
    ],
    [
     "Su casa es parve e le tecto es multo basse. Il ha un catto super le portico.",
     "Her house is small and the roof is very low. There's a cat on the porch."
    ]
   ],
   "qs": [
    {
     "q": "What colour are the houses on the mountain?",
     "a": [
      "Blue",
      "blue"
     ]
    },
    {
     "q": "What is on the porch?",
     "a": [
      "A cat",
      "a cat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a place you know and a person who lives there. Use at least three adjectives, and make one description stronger with multo or tanto.",
   "sub": "A good answer names the place, describes it with adjectives after esser, and describes one person.",
   "use": [
    "loco",
    "meraviliose",
    "tecto"
   ],
   "model": [
    "Iste loco es meraviliose. Le vista es fantastic. Le tecto es multo basse. Illa es un femina independente. Illa es tanto obstinate.",
    "The model keeps adjectives unchanged and strengthens them with multo and tanto."
   ]
  }
 },
 {
  "level": "B1",
  "title": "A pena io arrivava: narrating in sequence",
  "goal": "Tell a past story in order with quando, a pena, ante de, primo and finalmente.",
  "can": [
   "I can link past events with quando and a pena: Io iva al lecto a pena io arrivava a casa.",
   "I can order events with ante de, post, primo and finalmente."
  ],
  "words": [
   [
    "a pena",
    "as soon as",
    "conj"
   ],
   [
    "ante de",
    "before",
    "prep"
   ],
   [
    "primo",
    "first of all",
    "adv"
   ],
   [
    "finalmente",
    "finally",
    "adv"
   ],
   [
    "arrivava",
    "arrived",
    "v"
   ],
   [
    "lecto",
    "bed",
    "n"
   ],
   [
    "momento",
    "moment",
    "n"
   ],
   [
    "tristessa",
    "sorrow",
    "n"
   ],
   [
    "joia",
    "joy",
    "n"
   ],
   [
    "reflecte",
    "think, reflect",
    "v"
   ],
   [
    "alora",
    "then, at that time",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Use a pena for as soon as: Io iva al lecto a pena io arrivava a casa means I went to sleep as soon as I got home.",
   "body": [
    "**quando** (when) joins two events: **Quando nos lucta, nos gania.** (When we fight, we win.). In a past story both verbs take the past ending -va.",
    "**a pena** before a clause means as soon as: **Io iva al lecto a pena io arrivava a casa.** (I went to sleep as soon as I got home.).",
    "**ante de** is followed by an infinitive: **Reflecte ante de parlar.** (Think before you speak.). **post** is followed by a noun: **Post tristessa il veni joia.** (After sorrow comes joy.).",
    "To mark stages, use **primo** (first of all) and **finalmente** (finally): **Primo nos debe dimitter le cocinero.** (First of all, we must dismiss the cook.) and **Finalmente, illa discoperiva le veritate.** (Finally, she found out the truth.). **In celle momento** means at this point: **In celle momento, ille arrivava.**"
   ],
   "ex": [
    [
     "Io iva al lecto a pena io arrivava a casa.",
     "I went to sleep as soon as I got home."
    ],
    [
     "Quando nos lucta, nos gania.",
     "When we fight, we win."
    ],
    [
     "Reflecte ante de parlar.",
     "Think before you speak."
    ],
    [
     "Post tristessa il veni joia.",
     "After sorrow comes joy."
    ],
    [
     "In celle momento, ille arrivava.",
     "At this point, he arrived."
    ],
    [
     "Finalmente, illa discoperiva le veritate.",
     "Finally, she found out the truth."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua: I went to sleep as soon as I got home.",
     [
      "Io iva al lecto a pena io arrivava a casa."
     ]
    ],
    [
     "Say in Interlingua: Think before you speak.",
     [
      "Reflecte ante de parlar."
     ]
    ],
    [
     "Say in Interlingua: After sorrow comes joy.",
     [
      "Post tristessa il veni joia."
     ]
    ],
    [
     "Say in Interlingua: When we fight, we win.",
     [
      "Quando nos lucta, nos gania."
     ]
    ],
    [
     "Say in Interlingua: At this point, he arrived.",
     [
      "In celle momento, ille arrivava."
     ]
    ],
    [
     "Say in Interlingua: Finally she's here.",
     [
      "Finalmente illa es hic."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Heri nocte",
   "lines": [
    [
     "A",
     "Quando arrivava tu a casa?",
     "When did you get home?"
    ],
    [
     "B",
     "Io iva al lecto a pena io arrivava a casa.",
     "I went to sleep as soon as I got home."
    ],
    [
     "A",
     "E Tom? Quando arrivava ille?",
     "And Tom? When did he arrive?"
    ],
    [
     "B",
     "Ille arrivava post me.",
     "He arrived after me."
    ],
    [
     "A",
     "Que faceva ille ante de dormir?",
     "What did he do before sleeping?"
    ],
    [
     "B",
     "Primo ille mangiava ris. Alora ille iva al lecto.",
     "First he ate rice. Then he went to bed."
    ],
    [
     "A",
     "E ubi es ille ora?",
     "And where is he now?"
    ],
    [
     "B",
     "Ille dormi ancora.",
     "He is still sleeping."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom eat?",
     "a": [
      "Rice",
      "rice"
     ]
    },
    {
     "q": "Who arrived first?",
     "a": [
      "B",
      "the speaker B"
     ]
    }
   ]
  },
  "text": {
   "title": "Un nocte estranie",
   "kind": "Story",
   "paras": [
    [
     "Heri io iva a casa de Tom. Quando io arrivava, Tom non era illac.",
     "Yesterday I went to Tom's house. When I arrived, Tom wasn't there."
    ],
    [
     "In celle momento, alcuno me sequeva. Il me semblava que alique esseva estranie.",
     "At that moment, someone was following me. I thought something was strange."
    ],
    [
     "Primo io videva necuno. Finalmente io videva Tom con su can. Io iva al lecto a pena io arrivava a casa.",
     "At first I saw nobody. Finally I saw Tom with his dog. I went to sleep as soon as I got home."
    ]
   ],
   "qs": [
    {
     "q": "Was Tom at home when the narrator arrived?",
     "a": [
      "No",
      "no, he wasn't"
     ]
    },
    {
     "q": "Who was following the narrator?",
     "a": [
      "Tom with his dog",
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ille dice que: reporting speech and questions",
  "goal": "Report what someone said or asked with dice que, diceva que and demandava an.",
  "can": [
   "I can report statements with dice que and diceva que.",
   "I can report yes/no questions with demandar an or si."
  ],
  "words": [
   [
    "dice",
    "says",
    "v"
   ],
   [
    "diceva",
    "said",
    "v"
   ],
   [
    "demandava",
    "asked",
    "v"
   ],
   [
    "clave",
    "key",
    "n"
   ],
   [
    "accidente",
    "accident",
    "n"
   ],
   [
    "stava ben",
    "was OK",
    "phrase"
   ],
   [
    "sapeva",
    "knew",
    "v"
   ],
   [
    "tote le mundo",
    "everyone",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reported statements and questions",
   "summary": "Report a statement with que: Ille dice que io es belle means He says I'm pretty.",
   "body": [
    "To report a statement, use a verb of saying or knowing followed by **que** (that) and an ordinary clause: **Ille dice que io es belle.** (He says I'm pretty.).",
    "When the reporting verb is past, the reported verb is usually past too: **Tote le mundo sapeva que le francese de Tom era bon.** (Everyone knew that Tom's French was good.). The impersonal **on** reports something without naming the speaker: **On nos diceva que ille ha habite un accidente.** (We learned that he had an accident.).",
    "A reported yes/no question uses **an** (whether) after **demandar**: **Io demandava a Tom an ille stava ben.** (I asked Tom if he was OK.) and **Tom me demandava an io habeva un clave.** (Tom asked me if I had a key.).",
    "After **saper** you can also use **si** for whether: **Io non sape si ille lo sape.** (I don't know if he knows it.)."
   ],
   "ex": [
    [
     "Ille dice que io es belle.",
     "He says I'm pretty."
    ],
    [
     "Tote le mundo sapeva que le francese de Tom era bon.",
     "Everyone knew that Tom's French was good."
    ],
    [
     "On nos diceva que ille ha habite un accidente.",
     "We learned that he had an accident."
    ],
    [
     "Io demandava a Tom an ille stava ben.",
     "I asked Tom if he was OK."
    ],
    [
     "Tom me demandava an io habeva un clave.",
     "Tom asked me if I had a key."
    ],
    [
     "Io non sape si ille lo sape.",
     "I don't know if he knows it."
    ]
   ],
   "drills": [
    [
     "Report in Interlingua: He says I'm pretty.",
     [
      "Ille dice que io es belle."
     ]
    ],
    [
     "Say in Interlingua: I asked Tom if he was OK.",
     [
      "Io demandava a Tom an ille stava ben."
     ]
    ],
    [
     "Say in Interlingua: Tom asked me if I had a key.",
     [
      "Tom me demandava an io habeva un clave."
     ]
    ],
    [
     "Say in Interlingua: I don't know if he knows it.",
     [
      "Io non sape si ille lo sape."
     ]
    ],
    [
     "Say with on: We learned that he had an accident.",
     [
      "On nos diceva que ille ha habite un accidente."
     ]
    ],
    [
     "Say in Interlingua: Everyone knew that Tom's French was good.",
     [
      "Tote le mundo sapeva que le francese de Tom era bon."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Que diceva Tom?",
   "lines": [
    [
     "A",
     "Que diceva Tom?",
     "What did Tom say?"
    ],
    [
     "B",
     "Tom me demandava an io habeva un clave.",
     "Tom asked me if I had a key."
    ],
    [
     "A",
     "E tu?",
     "And you?"
    ],
    [
     "B",
     "Io diceva que no.",
     "I said no."
    ],
    [
     "A",
     "On nos diceva que ille ha habite un accidente.",
     "We learned that he had an accident."
    ],
    [
     "B",
     "Io demandava a Tom an ille stava ben.",
     "I asked Tom if he was OK."
    ],
    [
     "A",
     "E que diceva ille?",
     "And what did he say?"
    ],
    [
     "B",
     "Ille diceva que ille stava ben.",
     "He said that he was OK."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom ask B?",
     "a": [
      "If B had a key",
      "whether B had a key"
     ]
    },
    {
     "q": "What did Tom say about himself?",
     "a": [
      "That he was OK",
      "he was OK"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report of a conversation you had yesterday: what someone asked you and what you said, and what you heard from other people.",
   "sub": "A good answer uses demandava an for a question, diceva que for a statement, and keeps the reported verbs in the past.",
   "use": [
    "demandava",
    "diceva",
    "clave"
   ],
   "model": [
    "Tom me demandava an io habeva un clave. Io diceva que io non habeva un clave. On nos diceva que ille ha habite un accidente. Io demandava a Tom an ille stava ben. Ille diceva que ille stava ben.",
    "The model reports questions with an and statements with que, keeping past tense throughout."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ha vos jam votate? experiences and results",
  "goal": "Talk about experiences and recent results with jam, ancora, nunquam and justo nunc.",
  "can": [
   "I can ask whether something has already happened with jam: Ha vos jam votate?",
   "I can say what has never or just happened with nunquam and justo nunc."
  ],
  "words": [
   [
    "jam",
    "already, yet",
    "adv"
   ],
   [
    "nunquam",
    "never",
    "adv"
   ],
   [
    "justo nunc",
    "just now",
    "phrase"
   ],
   [
    "jammais",
    "ever",
    "adv"
   ],
   [
    "sempre",
    "always",
    "adv"
   ],
   [
    "trovate",
    "found",
    "v"
   ],
   [
    "fungos",
    "mushrooms",
    "n"
   ],
   [
    "apprendite",
    "learned",
    "v"
   ],
   [
    "passate",
    "passed",
    "v"
   ],
   [
    "mense",
    "month",
    "n"
   ],
   [
    "retardate",
    "delayed",
    "adj"
   ],
   [
    "nemo",
    "nobody",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Experience and results so far",
   "summary": "Use ha + participle with jam: Ha vos jam votate? means Did you vote yet?",
   "body": [
    "The present of **haber** with a past participle tells what has happened up to now: **Io ha trovate fungos.** (I found some mushrooms.) and **Il ha passate un mense.** (It's been a month.).",
    "**jam** (already, yet) sits between **ha** and the participle in a question: **Ha vos jam votate?** (Did you vote yet?). **ancora** with a negative word means not yet: **Ancora nemo es hic.** (Nobody is here yet.).",
    "**nunquam** (never) comes before ha: **Io nunquam ha miaulate.** (I've never meowed.). **sempre** (always) comes after it: **Tom ha sempre essite un nonconformista.** (Tom has always been a nonconformist.).",
    "**justo nunc** marks something that has just happened: **Tom ha justo nunc collabite.** (Tom just collapsed.). **finalmente** marks a result reached at last: **Io ha finalmente apprendite como facer lo.**"
   ],
   "ex": [
    [
     "Ha vos jam votate?",
     "Did you vote yet?"
    ],
    [
     "Ancora nemo es hic.",
     "Nobody is here yet."
    ],
    [
     "Io nunquam ha miaulate.",
     "I've never meowed."
    ],
    [
     "Tom ha justo nunc collabite.",
     "Tom just collapsed."
    ],
    [
     "Il ha passate un mense.",
     "It's been a month."
    ],
    [
     "Io ha finalmente apprendite como facer lo.",
     "I've finally learned how to do that."
    ]
   ],
   "drills": [
    [
     "Ask with vos: Did you vote yet?",
     [
      "Ha vos jam votate?"
     ]
    ],
    [
     "Say in Interlingua: Nobody is here yet.",
     [
      "Ancora nemo es hic."
     ]
    ],
    [
     "Say in Interlingua: I've never meowed.",
     [
      "Io nunquam ha miaulate."
     ]
    ],
    [
     "Say in Interlingua: Tom just collapsed.",
     [
      "Tom ha justo nunc collabite."
     ]
    ],
    [
     "Say in Interlingua: It's been a month.",
     [
      "Il ha passate un mense."
     ]
    ],
    [
     "Say in Interlingua: Tom has always been a nonconformist.",
     [
      "Tom ha sempre essite un nonconformista."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Fungos",
   "lines": [
    [
     "A",
     "Ha tu jam mangiate?",
     "Have you eaten yet?"
    ],
    [
     "B",
     "No. Io ha trovate fungos.",
     "No. I found some mushrooms."
    ],
    [
     "A",
     "Ha tu jammais mangiate fungos?",
     "Have you ever eaten mushrooms?"
    ],
    [
     "B",
     "No, io nunquam ha mangiate fungos.",
     "No, I've never eaten mushrooms."
    ],
    [
     "A",
     "Io ha finalmente apprendite como facer lo.",
     "I've finally learned how to do that."
    ],
    [
     "B",
     "E Tom? Ubi es ille?",
     "And Tom? Where is he?"
    ],
    [
     "A",
     "Tom ha essite retardate.",
     "Tom has been delayed."
    ],
    [
     "B",
     "Ancora nemo es hic.",
     "Nobody is here yet."
    ]
   ],
   "qs": [
    {
     "q": "What did B find?",
     "a": [
      "Mushrooms",
      "some mushrooms"
     ]
    },
    {
     "q": "Why is Tom not there?",
     "a": [
      "He has been delayed",
      "he was delayed"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Io rarmente mangia carne: habits and change",
  "goal": "Describe habits, how often things happen and how people change.",
  "can": [
   "I can say how often with sempre, rarmente, usualmente and vices per die.",
   "I can describe change with deveni and deveniva."
  ],
  "words": [
   [
    "rarmente",
    "rarely",
    "adv"
   ],
   [
    "usualmente",
    "usually",
    "adv"
   ],
   [
    "preste",
    "ready",
    "adj"
   ],
   [
    "carne",
    "meat",
    "n"
   ],
   [
    "vices",
    "times",
    "n"
   ],
   [
    "per die",
    "a day, per day",
    "phrase"
   ],
   [
    "deveni",
    "becomes",
    "v"
   ],
   [
    "deveniva",
    "became",
    "v"
   ],
   [
    "celebre",
    "famous",
    "adj"
   ],
   [
    "fatigate",
    "tired",
    "adj"
   ],
   [
    "occupate",
    "busy",
    "adj"
   ],
   [
    "labora",
    "works",
    "v"
   ]
  ],
  "grammar": {
   "title": "Frequency and change",
   "summary": "Put a frequency adverb near the verb: Io rarmente mangia carne means I rarely eat meat.",
   "body": [
    "Frequency adverbs such as **rarmente** (rarely) and **usualmente** (usually) normally stand just before the verb: **Io rarmente mangia carne.** (I rarely eat meat.) and **Cattos usualmente miaula.** (Cats usually meow.).",
    "With **esser** the adverb **sempre** (always) can follow the verb: **Io es sempre preste.** (I'm always ready.). With other verbs it can come first: **Ille sempre mantene su camera ben ordinate.** (He always keeps his room as neat as a pin.).",
    "To count, use a number with **vices** (times) and **per die** (a day): **Le posta interior esseva livrate quatro vices per die.** (Domestic mail was delivered four times a day.).",
    "Change is expressed with **devenir** (to become): **Ille deveniva celebre.** (He became famous.) and **Io nunquam deveniva fatigate.** (I never got tired.)."
   ],
   "ex": [
    [
     "Io rarmente mangia carne.",
     "I rarely eat meat."
    ],
    [
     "Cattos usualmente miaula.",
     "Cats usually meow."
    ],
    [
     "Io es sempre preste.",
     "I'm always ready."
    ],
    [
     "Ille sempre mantene su camera ben ordinate.",
     "He always keeps his room as neat as a pin."
    ],
    [
     "Ille deveniva celebre.",
     "He became famous."
    ],
    [
     "Io nunquam deveniva fatigate.",
     "I never got tired."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua: I rarely eat meat.",
     [
      "Io rarmente mangia carne."
     ]
    ],
    [
     "Say in Interlingua: Cats usually meow.",
     [
      "Cattos usualmente miaula."
     ]
    ],
    [
     "Say in Interlingua: I'm always ready.",
     [
      "Io es sempre preste."
     ]
    ],
    [
     "Say in Interlingua: He became famous.",
     [
      "Ille deveniva celebre."
     ]
    ],
    [
     "Say in Interlingua: I never got tired.",
     [
      "Io nunquam deveniva fatigate."
     ]
    ],
    [
     "Say in Interlingua: I rarely see him.",
     [
      "Io le vide rarmente."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom deveniva celebre",
   "lines": [
    [
     "A",
     "Mangia tu carne?",
     "Do you eat meat?"
    ],
    [
     "B",
     "Io rarmente mangia carne.",
     "I rarely eat meat."
    ],
    [
     "A",
     "E Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Tom mangia carne cata die.",
     "Tom eats meat every day."
    ],
    [
     "A",
     "Ille deveniva celebre, nonne?",
     "He became famous, didn't he?"
    ],
    [
     "B",
     "Si, e ora io le vide rarmente.",
     "Yes, and now I rarely see him."
    ],
    [
     "A",
     "Esque ille es sempre occupate?",
     "Is he always busy?"
    ],
    [
     "B",
     "Si, ille sempre labora.",
     "Yes, he always works."
    ]
   ],
   "qs": [
    {
     "q": "How often does Tom eat meat?",
     "a": [
      "Every day",
      "every day"
     ]
    },
    {
     "q": "Why does B rarely see Tom?",
     "a": [
      "He became famous and always works",
      "he is always busy"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tu parolas me faceva plorar: cause and effect",
  "goal": "Express causes and their effects with facer + infinitive, lassar, perque and a causa de.",
  "can": [
   "I can say what made someone do or feel something with facer: Tu parolas me faceva plorar.",
   "I can give causes with perque, a causa de and esser causate per."
  ],
  "words": [
   [
    "faceva",
    "made",
    "v"
   ],
   [
    "lassa",
    "let",
    "v"
   ],
   [
    "reposar",
    "to rest",
    "v"
   ],
   [
    "perque",
    "because",
    "conj"
   ],
   [
    "a causa de",
    "because of",
    "prep"
   ],
   [
    "retardo",
    "delay, lateness",
    "n"
   ],
   [
    "traffico",
    "traffic",
    "n"
   ],
   [
    "congestionate",
    "congested",
    "adj"
   ],
   [
    "genera",
    "begets, generates",
    "v"
   ],
   [
    "ricchessa",
    "wealth",
    "n"
   ],
   [
    "potentia",
    "power",
    "n"
   ],
   [
    "persistentia",
    "persistence",
    "n"
   ],
   [
    "possibile",
    "possible",
    "adj"
   ],
   [
    "causate",
    "caused",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Causing, letting and giving causes",
   "summary": "Use facer + infinitive for making someone do something: Tu parolas me faceva plorar means Your words made me cry.",
   "body": [
    "**facer** plus an infinitive means to make someone do something; the person is an object pronoun before the verb: **Tu parolas me faceva plorar.** (Your words made me cry.) and **Tu me ha facite suffrer.** (You've made me suffer.). With an adjective it means to make someone feel: **Vos me faceva felice.** (You made me happy.).",
    "**lassar** plus an infinitive means to let: **Lassa me reposar.** (Let me rest.).",
    "A cause inside the sentence follows **perque** (because): **Nos esseva in retardo perque le traffico esseva congestionate.** (We were late as a result of the traffic jam.). Before a noun use **a causa de**: **A causa de su mal gestion, su interprisa esseva al bordo del bancarupta.**",
    "In formal writing a cause can be the subject: **Ricchessa genera potentia.** (Wealth begets power.) and **Le persistentia face que toto deveni possibile.** (Persistence makes anything possible.). The passive **es causate per** names the cause last."
   ],
   "ex": [
    [
     "Tu parolas me faceva plorar.",
     "Your words made me cry."
    ],
    [
     "Vos me faceva felice.",
     "You made me happy."
    ],
    [
     "Lassa me reposar.",
     "Let me rest."
    ],
    [
     "Nos esseva in retardo perque le traffico esseva congestionate.",
     "We were late as a result of the traffic jam."
    ],
    [
     "Ricchessa genera potentia.",
     "Wealth begets power."
    ],
    [
     "Le persistentia face que toto deveni possibile.",
     "Persistence makes anything possible."
    ]
   ],
   "drills": [
    [
     "Say with vos: You made me happy.",
     [
      "Vos me faceva felice."
     ]
    ],
    [
     "Say in Interlingua: Your words made me cry.",
     [
      "Tu parolas me faceva plorar."
     ]
    ],
    [
     "Say in Interlingua: Let me rest.",
     [
      "Lassa me reposar."
     ]
    ],
    [
     "Say in Interlingua: We were late because the traffic was congested.",
     [
      "Nos esseva in retardo perque le traffico esseva congestionate."
     ]
    ],
    [
     "Say in Interlingua: Wealth begets power.",
     [
      "Ricchessa genera potentia."
     ]
    ],
    [
     "Say in Interlingua: Persistence makes anything possible.",
     [
      "Le persistentia face que toto deveni possibile."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In retardo",
   "lines": [
    [
     "A",
     "Proque esseva vos in retardo?",
     "Why were you late?"
    ],
    [
     "B",
     "Nos esseva in retardo perque le traffico esseva congestionate.",
     "We were late as a result of the traffic jam."
    ],
    [
     "A",
     "Vos me faceva attender.",
     "You made me wait."
    ],
    [
     "B",
     "Io lo sape. Lassa me reposar un pauc.",
     "I know. Let me rest a little."
    ],
    [
     "A",
     "Proque es tu tanto fatigate?",
     "Why are you so tired?"
    ],
    [
     "B",
     "Mi labor me ha facite suffrer.",
     "My work has made me suffer."
    ],
    [
     "A",
     "Le persistentia face que toto deveni possibile.",
     "Persistence makes anything possible."
    ],
    [
     "B",
     "Tu me face felice.",
     "You make me happy."
    ]
   ],
   "qs": [
    {
     "q": "Why were they late?",
     "a": [
      "Because of the traffic",
      "the traffic jam"
     ]
    },
    {
     "q": "What has made B suffer?",
     "a": [
      "B's work",
      "work"
     ]
    }
   ]
  },
  "text": {
   "title": "Le causas del mal",
   "kind": "Opinion",
   "paras": [
    [
     "Ricchessa genera potentia. Le maladia es con extreme frequentia un del companias del povressa.",
     "Wealth begets power. Disease is all too often one of the concomitants of poverty."
    ],
    [
     "Le medietate del mal que existe in iste mundo es causate per personas qui vole sentir se importante.",
     "Half the harm that is done in this world is due to people who want to feel important."
    ],
    [
     "Malgrado toto, io crede que nos ancora pote reparar le situation. Le persistentia face que toto deveni possibile.",
     "In spite of everything, I believe we can still fix the situation. Persistence makes anything possible."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what causes half the harm in the world?",
     "a": [
      "People who want to feel important",
      "people wanting to feel important"
     ]
    },
    {
     "q": "Why is the writer still hopeful?",
     "a": [
      "Persistence makes anything possible",
      "because of persistence"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Il es ille qui: emphasis and focus",
  "goal": "Highlight a person, a fact or a contrast with clefts, emphatic si and totevia.",
  "can": [
   "I can focus on a person with il es ... qui: Il es ille qui lo ha dicite.",
   "I can stress a fact with emphatic si and il es evidente que, and contrast with totevia."
  ],
  "words": [
   [
    "il es ... qui",
    "it is ... who",
    "phrase"
   ],
   [
    "mentiva",
    "lied",
    "v"
   ],
   [
    "totevia",
    "nevertheless",
    "adv"
   ],
   [
    "evidente",
    "evident",
    "adj"
   ],
   [
    "necessari",
    "necessary",
    "adj"
   ],
   [
    "confidential",
    "confidential",
    "adj"
   ],
   [
    "consulta",
    "consults",
    "v"
   ],
   [
    "pro si dicer",
    "as it were",
    "phrase"
   ],
   [
    "curiositate",
    "curiosity",
    "n"
   ],
   [
    "eterne",
    "eternal",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Emphasis, clefts and focus",
   "summary": "Use il es ... qui to focus on a person: Il es ille qui lo ha dicite means It was him who said that.",
   "body": [
    "To put one person in focus, use **il es** + person + **qui**: **Il es ille qui lo ha dicite.** (It was him who said that.). With a pronoun subject the frame can be shorter: **Io era qui debeva dicer lo a Tom.** (I was the one who had to tell Tom.).",
    "A thing can be focused with **isto que** at the front: **Isto que io te dice es confidential.** (I'm telling you this confidentially.).",
    "To insist that something really happened, put **si** before the verb: **Tom si mentiva.** (Tom did lie.) or **Tom ha si mentite.** The same si answers a negative: **Ille non parla finnese, mais su granpatre si.** (He doesn't speak Finnish, but his grandfather does.).",
    "Impersonal frames present a fact as certain or required: **Il es evidente que le terra es rotunde.** (It is evident that the Earth is round.) and **Es necessari que tu consulta un medico.** (It is necessary that you see a doctor.). **Totevia** at the start sets up a contrast: **Totevia, io la vole vider.** (Nevertheless, I want to see her.)."
   ],
   "ex": [
    [
     "Il es ille qui lo ha dicite.",
     "It was him who said that."
    ],
    [
     "Tom si mentiva.",
     "Tom did lie."
    ],
    [
     "Isto que io te dice es confidential.",
     "I'm telling you this confidentially."
    ],
    [
     "Il es evidente que le terra es rotunde.",
     "It is evident that the Earth is round."
    ],
    [
     "Es necessari que tu consulta un medico.",
     "It is necessary that you see a doctor."
    ],
    [
     "Totevia, io la vole vider.",
     "Nevertheless, I want to see her."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua: It was him who said that.",
     [
      "Il es ille qui lo ha dicite."
     ]
    ],
    [
     "Say emphatically: Tom did lie.",
     [
      "Tom si mentiva.",
      "Tom ha si mentite."
     ]
    ],
    [
     "Say in Interlingua: Nevertheless, I want to see her.",
     [
      "Totevia, io la vole vider."
     ]
    ],
    [
     "Say in Interlingua: It is evident that the Earth is round.",
     [
      "Il es evidente que le terra es rotunde."
     ]
    ],
    [
     "Say with tu: It is necessary that you see a doctor.",
     [
      "Es necessari que tu consulta un medico."
     ]
    ],
    [
     "Say in Interlingua: I'm telling you this confidentially.",
     [
      "Isto que io te dice es confidential."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Qui lo ha dicite?",
   "lines": [
    [
     "A",
     "Qui diceva isto a Maria?",
     "Who told Mary this?"
    ],
    [
     "B",
     "Il es ille qui lo ha dicite.",
     "It was him who said that."
    ],
    [
     "A",
     "Tom? Tom non mentiva.",
     "Tom? Tom didn't lie."
    ],
    [
     "B",
     "Tom si mentiva.",
     "Tom did lie."
    ],
    [
     "A",
     "Isto que io te dice es confidential: io non le crede.",
     "I'm telling you this confidentially: I don't believe him."
    ],
    [
     "B",
     "Totevia, io la vole vider.",
     "Nevertheless, I want to see her."
    ],
    [
     "A",
     "Es necessari que tu parla con illa.",
     "It is necessary that you talk with her."
    ],
    [
     "B",
     "Io era qui debeva dicer lo a Tom.",
     "I was the one who had to tell Tom."
    ]
   ],
   "qs": [
    {
     "q": "Does B think Tom lied?",
     "a": [
      "Yes",
      "yes, Tom did lie"
     ]
    },
    {
     "q": "Who does B want to see?",
     "a": [
      "Mary",
      "Maria"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about a misunderstanding: who said something, what really happened, and what must be done now. Use a cleft, emphatic si and one impersonal frame.",
   "sub": "A good answer focuses one person with il es ... qui, insists on one fact with si, contrasts with totevia and ends with es necessari que.",
   "use": [
    "totevia",
    "necessari",
    "confidential"
   ],
   "model": [
    "Isto que io te dice es confidential. Il es ille qui lo ha dicite. Tom si mentiva. Totevia, io la vole vider. Es necessari que tu consulta un medico.",
    "The model uses three different emphasis devices and one contrast in five short sentences."
   ]
  }
 }
]);
