import { makeCourse } from './_make.js';
import { advBlock } from './_adv.js';

// Lingua Franca Nova A1–A2 foundation course: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs)
// from the language's licensed corpora; every target-language string attested by scripts/curriculum/attest.mjs (74% of its sentences are quoted verbatim from the corpora, the rest composed from attested words).
// Model-assisted authoring; awaiting native-speaker review.
const b = advBlock('lfn', 1, [
 {
  "level": "A1",
  "title": "Greetings and names",
  "goal": "Introduce yourself by name and greet someone politely.",
  "can": [
   "I can introduce myself with mea nom es.",
   "I can use Encantada and Asta revide in a first meeting."
  ],
  "words": [
   [
    "Encantada",
    "nice to meet you",
    "phrase"
   ],
   [
    "mea",
    "my",
    "adj"
   ],
   [
    "nom",
    "name",
    "n"
   ],
   [
    "es",
    "am; is; are",
    "v"
   ],
   [
    "me",
    "I; me",
    "phrase"
   ],
   [
    "tu",
    "you",
    "phrase"
   ],
   [
    "Carlos",
    "Carlos",
    "n"
   ],
   [
    "per favore",
    "please",
    "phrase"
   ],
   [
    "Asta revide",
    "goodbye",
    "phrase"
   ],
   [
    "Adio",
    "goodbye",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Introducing yourself with es",
   "summary": "Mea nom es Carlos means My name is Carlos.",
   "body": [
    "Begin with **Encantada**, meaning nice to meet you. The attested introduction **Encantada, mea nom es Carlos.** combines a polite greeting with a name.",
    "In **Encantada, mea nom es Carlos.**, **mea nom** means my name and **es** connects it to Carlos. Keep this pattern together when giving a name.",
    "The same **es** appears with a person in **Tu es Tom Jackson, no?**, meaning You're Tom Jackson, aren't you? For now, use **Me es Carlos.** as a short introduction, then finish with the attested farewell **Asta revide!**."
   ],
   "ex": [
    [
     "Encantada, mea nom es Carlos.",
     "Nice to meet you, my name is Carlos."
    ],
    [
     "Me es Carlos.",
     "I am Carlos."
    ],
    [
     "Mea nom es Tom.",
     "My name is Tom."
    ],
    [
     "Asta revide!",
     "Goodbye!"
    ],
    [
     "Tua nom, per favore.",
     "Your name, please."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Nice to meet you, my name is Carlos.",
     [
      "Encantada, mea nom es Carlos."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I am Carlos.",
     [
      "Me es Carlos."
     ]
    ],
    [
     "Say in Lingua Franca Nova: My name is Tom.",
     [
      "Mea nom es Tom."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Goodbye!",
     [
      "Asta revide!",
      "Adio!"
     ]
    ],
    [
     "Say in Lingua Franca Nova: Your name, please.",
     [
      "Tua nom, per favore."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A first meeting",
   "lines": [
    [
     "A",
     "Encantada, mea nom es Carlos.",
     "Nice to meet you, my name is Carlos."
    ],
    [
     "B",
     "Encantada, mea nom es Tom.",
     "Nice to meet you, my name is Tom."
    ],
    [
     "A",
     "Tu es Tom?",
     "Are you Tom?"
    ],
    [
     "B",
     "Me es Tom.",
     "I am Tom."
    ],
    [
     "A",
     "Tua nom, per favore.",
     "Your name, please."
    ],
    [
     "B",
     "Mea nom es Carlos.",
     "My name is Carlos."
    ],
    [
     "A",
     "Asta revide!",
     "Goodbye!"
    ],
    [
     "B",
     "Adio!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What are the two people's names?",
     "a": [
      "Carlos and Tom",
      "Tom and Carlos"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Family and people",
  "goal": "Identify family members and say whose family they belong to.",
  "can": [
   "I can use mea, tua, sua and nosa with family words.",
   "I can ask where a daughter is with Do es mea fia?"
  ],
  "words": [
   [
    "fia",
    "daughter",
    "n"
   ],
   [
    "madre",
    "mother",
    "n"
   ],
   [
    "jenitores",
    "parents",
    "n"
   ],
   [
    "enfante",
    "child",
    "n"
   ],
   [
    "fio",
    "son",
    "n"
   ],
   [
    "tua",
    "your",
    "adj"
   ],
   [
    "sua",
    "his; her; their",
    "adj"
   ],
   [
    "nosa",
    "our",
    "adj"
   ],
   [
    "xico",
    "boy",
    "n"
   ],
   [
    "ensenior",
    "teacher",
    "n"
   ]
  ],
  "grammar": {
   "title": "Possessive words before family nouns",
   "summary": "Do es mea fia? means Where is my daughter?",
   "body": [
    "Place **mea** before a family word to say my: **Do es mea fia?** asks Where is my daughter? The words **mea fia** stay together.",
    "The attested question **Esce sua jenitores es ala?** means Are their parents there? Here **sua** stands before **jenitores**. The example shows that possession can also refer to someone other than the speaker.",
    "In **Cura tua enfantes.**, meaning Look after your children, **tua** comes before the family noun. For our, compare **Nosa ensenior nova es ala.**, meaning Our new teacher is there; the same position gives **nosa madre**."
   ],
   "ex": [
    [
     "Do es mea fia?",
     "Where is my daughter?"
    ],
    [
     "Esce sua jenitores es ala?",
     "Are their parents there?"
    ],
    [
     "Me es la ensenior.",
     "I am the teacher."
    ],
    [
     "La xico labora.",
     "The boy is working."
    ],
    [
     "Cura tua enfantes.",
     "Look after your children."
    ],
    [
     "Nosa ensenior nova es ala.",
     "Our new teacher is there."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Where is my daughter?",
     [
      "Do es mea fia?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: Are their parents there?",
     [
      "Esce sua jenitores es ala?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: I am the teacher.",
     [
      "Me es la ensenior."
     ]
    ],
    [
     "Say in Lingua Franca Nova: The boy is working.",
     [
      "La xico labora."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Look after your children.",
     [
      "Cura tua enfantes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting the family",
   "lines": [
    [
     "A",
     "Tu es la ensenior?",
     "Are you the teacher?"
    ],
    [
     "B",
     "Me es la ensenior.",
     "I am the teacher."
    ],
    [
     "A",
     "Do es mea fia?",
     "Where is my daughter?"
    ],
    [
     "B",
     "Tua fia es ala.",
     "Your daughter is there."
    ],
    [
     "A",
     "Esce sua jenitores es ala?",
     "Are their parents there?"
    ],
    [
     "B",
     "Nosa madre es ala.",
     "Our mother is there."
    ],
    [
     "A",
     "La xico es tua fio?",
     "Is the boy your son?"
    ],
    [
     "B",
     "La enfante es mea fio.",
     "The child is my son."
    ]
   ],
   "qs": [
    {
     "q": "Where is the daughter?",
     "a": [
      "There"
     ]
    },
    {
     "q": "Who is the boy?",
     "a": [
      "The speaker's son",
      "B's son"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Food and drink",
  "goal": "Say what you would like to eat and make a simple food request.",
  "can": [
   "I can use desira to say what I want.",
   "I can order with a food word and per favore."
  ],
  "words": [
   [
    "desira",
    "want; would like",
    "v"
   ],
   [
    "poma",
    "apple",
    "n"
   ],
   [
    "come",
    "eat",
    "v"
   ],
   [
    "carne",
    "meat",
    "n"
   ],
   [
    "cresente",
    "croissant",
    "n"
   ],
   [
    "bagel",
    "bagel",
    "n"
   ],
   [
    "sopa",
    "soup",
    "n"
   ],
   [
    "fria",
    "cold",
    "adj"
   ],
   [
    "alio",
    "garlic",
    "n"
   ],
   [
    "te",
    "tea",
    "n"
   ],
   [
    "acua",
    "water",
    "n"
   ],
   [
    "cual",
    "what",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Saying what you want",
   "summary": "Tom desira un poma means Tom wants an apple.",
   "body": [
    "In **Tom desira un poma.**, **desira** follows the person and comes before the desired food. Use this small pattern to say **Me desira un poma.**, meaning I want an apple.",
    "To ask what someone wants, use **Cual vos desira?**, meaning What would you like? The attested **Cual tu desira?** also uses **desira**, so the verb has the same visible form with **Tom**, **vos** and **tu** in these examples.",
    "A simple order can leave the verb out. **Un bagel, per favore.** means One bagel, please. Compare this short request with **Tom desira un poma.**, which states someone's wish."
   ],
   "ex": [
    [
     "Cual vos desira?",
     "What would you like?"
    ],
    [
     "Tom desira un poma.",
     "Tom wants an apple."
    ],
    [
     "Me no come carne.",
     "I do not eat meat."
    ],
    [
     "Come un cresente.",
     "Have a croissant."
    ],
    [
     "Un bagel, per favore.",
     "One bagel, please."
    ],
    [
     "Mea sopa es fria.",
     "My soup is cold."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: What would you like?",
     [
      "Cual vos desira?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: Tom wants an apple.",
     [
      "Tom desira un poma."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I do not eat meat.",
     [
      "Me no come carne."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Have a croissant.",
     [
      "Come un cresente."
     ]
    ],
    [
     "Say in Lingua Franca Nova: One bagel, please.",
     [
      "Un bagel, per favore."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A small meal",
   "lines": [
    [
     "A",
     "Cual vos desira?",
     "What would you like?"
    ],
    [
     "B",
     "Un bagel, per favore.",
     "One bagel, please."
    ],
    [
     "A",
     "Tu desira te?",
     "Do you want tea?"
    ],
    [
     "B",
     "Me desira acua.",
     "I want water."
    ],
    [
     "A",
     "Tu gusta alio?",
     "Do you like garlic?"
    ],
    [
     "B",
     "Me desira sopa.",
     "I want soup."
    ],
    [
     "A",
     "Mea sopa es fria.",
     "My soup is cold."
    ],
    [
     "B",
     "Come un cresente.",
     "Have a croissant."
    ]
   ],
   "qs": [
    {
     "q": "What drink does B want?",
     "a": [
      "Water"
     ]
    },
    {
     "q": "What is the soup like?",
     "a": [
      "Cold"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Numbers and shopping",
  "goal": "Count small quantities and ask about prices and payment.",
  "can": [
   "I can count with un, du, tre, cuatro and sinco.",
   "I can ask Cuanto la pomas custa? and request la fatura."
  ],
  "words": [
   [
    "un",
    "one; a",
    "adj"
   ],
   [
    "du",
    "two",
    "adj"
   ],
   [
    "tre",
    "three",
    "adj"
   ],
   [
    "cuatro",
    "four",
    "adj"
   ],
   [
    "sinco",
    "five",
    "adj"
   ],
   [
    "des",
    "ten",
    "adj"
   ],
   [
    "cuanto",
    "how much",
    "adv"
   ],
   [
    "custa",
    "cost",
    "v"
   ],
   [
    "pomas",
    "apples",
    "n"
   ],
   [
    "fatura",
    "bill",
    "n"
   ],
   [
    "mone",
    "money",
    "n"
   ],
   [
    "carta de credito",
    "credit card",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Numbers before things",
   "summary": "Esce tu ave biletas de des euros? means Do you have ten euro bills?",
   "body": [
    "Learn the first five numbers from **Un, du, tre, cuatro, sinco, ses, sete, oto, nove, des.** They are **un**, **du**, **tre**, **cuatro** and **sinco**. The same attested sequence ends with **des**, ten.",
    "A number can come before the thing counted: **La tre amis abita en la mesma aparte.** means The three friends live in the same apartment. Notice **tre amis**; for apples, we can similarly use the already attested plural **pomas** in **tre pomas**.",
    "For money, **Esce tu ave biletas de des euros?** shows **des euros**, ten euros. Ask a price with the fixed question **Cuanto la pomas custa?**, meaning How much do the apples cost?"
   ],
   "ex": [
    [
     "Cuanto la pomas custa?",
     "How much do the apples cost?"
    ],
    [
     "Per favore, dona la fatura.",
     "The bill, please."
    ],
    [
     "Par carta de credito, per favore.",
     "By credit card, please."
    ],
    [
     "Esce tu ave biletas de des euros?",
     "Do you have ten euro bills?"
    ],
    [
     "Me ave tre pomas.",
     "I have three apples."
    ],
    [
     "Un, du, tre, cuatro, sinco, ses, sete, oto, nove, des.",
     "One, two, three, four, five, six, seven, eight, nine, ten."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: How much do the apples cost?",
     [
      "Cuanto la pomas custa?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: The bill, please.",
     [
      "Per favore, dona la fatura."
     ]
    ],
    [
     "Say in Lingua Franca Nova: By credit card, please.",
     [
      "Par carta de credito, per favore."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Do you have ten euro bills?",
     [
      "Esce tu ave biletas de des euros?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: I have three apples.",
     [
      "Me ave tre pomas."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Buying apples",
   "lines": [
    [
     "A",
     "Cuanto la pomas custa?",
     "How much do the apples cost?"
    ],
    [
     "B",
     "La pomas custa du euros.",
     "The apples cost two euros."
    ],
    [
     "A",
     "Me desira tre pomas.",
     "I want three apples."
    ],
    [
     "B",
     "Tu ave mone?",
     "Do you have money?"
    ],
    [
     "A",
     "Par carta de credito, per favore.",
     "By credit card, please."
    ],
    [
     "B",
     "Si. Tu desira la fatura?",
     "Yes. Do you want the bill?"
    ],
    [
     "A",
     "Per favore, dona la fatura.",
     "The bill, please."
    ],
    [
     "B",
     "Asta revide!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "How many apples does A want?",
     "a": [
      "Three"
     ]
    },
    {
     "q": "How will A pay?",
     "a": [
      "By credit card",
      "With a credit card"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Places and directions",
  "goal": "Ask where someone is and understand simple locations and destinations.",
  "can": [
   "I can ask about location with Do es and Esce.",
   "I can distinguish asi, ala and prosima."
  ],
  "words": [
   [
    "do",
    "where",
    "adv"
   ],
   [
    "asi",
    "here",
    "adv"
   ],
   [
    "ala",
    "there",
    "adv"
   ],
   [
    "prosima",
    "nearby",
    "adv"
   ],
   [
    "vade",
    "go",
    "v"
   ],
   [
    "a",
    "to; at",
    "prep"
   ],
   [
    "casa",
    "house; home",
    "n"
   ],
   [
    "rio",
    "river",
    "n"
   ],
   [
    "longa",
    "long",
    "adj"
   ],
   [
    "pais",
    "country",
    "n"
   ],
   [
    "esce",
    "question marker",
    "particle"
   ],
   [
    "abita",
    "live; reside",
    "v"
   ]
  ],
  "grammar": {
   "title": "Location and destination",
   "summary": "El vade a casa means He is going home.",
   "body": [
    "To say where someone is, put a location after **es**. **Esce Tom es prosima?** asks Is Tom nearby? The word **prosima** gives his location.",
    "The attested **Nosa ensenior nova es ala.** places the teacher there with **ala**. For here, **Tu no ta debe es asi.** contains **es asi**. Practise just the location pattern **Tom es asi.**, meaning Tom is here.",
    "A destination follows **vade a** in **El vade a casa.**, meaning He is going home. Keep this separate from the location pattern in **Esce Tom es prosima?**: one describes going somewhere and the other describes being somewhere."
   ],
   "ex": [
    [
     "Esce Tom es prosima?",
     "Is Tom nearby?"
    ],
    [
     "El vade a casa.",
     "He is going home."
    ],
    [
     "Los abita prosima.",
     "They live nearby."
    ],
    [
     "La rio es longa.",
     "The river is long."
    ],
    [
     "Esce vos gusta acel pais?",
     "Do you like that country?"
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Is Tom nearby?",
     [
      "Esce Tom es prosima?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: He is going home.",
     [
      "El vade a casa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: They live nearby.",
     [
      "Los abita prosima."
     ]
    ],
    [
     "Say in Lingua Franca Nova: The river is long.",
     [
      "La rio es longa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Do you like that country?",
     [
      "Esce vos gusta acel pais?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Finding Tom",
   "lines": [
    [
     "A",
     "Do es Tom?",
     "Where is Tom?"
    ],
    [
     "B",
     "Tom es ala.",
     "Tom is there."
    ],
    [
     "A",
     "Esce Tom es prosima?",
     "Is Tom nearby?"
    ],
    [
     "B",
     "Si. La casa es prosima.",
     "Yes. The house is nearby."
    ],
    [
     "A",
     "Tu abita asi?",
     "Do you live here?"
    ],
    [
     "B",
     "Me abita asi.",
     "I live here."
    ],
    [
     "A",
     "Tom vade a casa?",
     "Is Tom going home?"
    ],
    [
     "B",
     "El vade a casa.",
     "He is going home."
    ]
   ],
   "qs": [
    {
     "q": "Is the house nearby?",
     "a": [
      "Yes"
     ]
    },
    {
     "q": "Where is Tom going?",
     "a": [
      "Home",
      "To his house"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Daily routine",
  "goal": "Describe a few everyday activities and say how regularly they happen.",
  "can": [
   "I can use a cada dia to ask about a daily activity.",
   "I can describe routines with dial, sempre and a alga veses."
  ],
  "words": [
   [
    "core",
    "run",
    "v"
   ],
   [
    "a cada dia",
    "every day",
    "phrase"
   ],
   [
    "labora",
    "work",
    "v"
   ],
   [
    "leje",
    "read",
    "v"
   ],
   [
    "sin sesa",
    "non-stop",
    "phrase"
   ],
   [
    "dormi",
    "sleep",
    "v"
   ],
   [
    "nada",
    "swim",
    "v"
   ],
   [
    "dial",
    "daily",
    "adv"
   ],
   [
    "sempre",
    "always",
    "adv"
   ],
   [
    "studia",
    "study",
    "v"
   ],
   [
    "a alga veses",
    "sometimes",
    "phrase"
   ],
   [
    "soldi",
    "Sunday",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adding frequency to activities",
   "summary": "Me nada dial means I swim every day.",
   "body": [
    "Start with a person and an activity. **Tom nada.** means Tom is swimming. **Me nada dial.** adds **dial**, every day, after the activity to describe a routine.",
    "The longer expression **a cada dia** also describes a daily routine. In **Esce tu core a cada dia?**, meaning Do you run daily?, it follows **core**, run. Compare **Me jua tenis a cada soldi.**, where **a cada soldi** means every Sunday.",
    "Other frequency expressions have positions shown by the examples. **Me studia a alga veses!** puts sometimes after study. **Tu cexa sempre.** puts always after complain, while **El leje sin sesa.** adds non-stop after read."
   ],
   "ex": [
    [
     "Esce tu core a cada dia?",
     "Do you run daily?"
    ],
    [
     "Me nada dial.",
     "I swim every day."
    ],
    [
     "Me studia a alga veses!",
     "I study sometimes!"
    ],
    [
     "El leje sin sesa.",
     "He reads non-stop."
    ],
    [
     "Me jua tenis a cada soldi.",
     "I play tennis every Sunday."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Do you run daily?",
     [
      "Esce tu core a cada dia?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: I swim every day.",
     [
      "Me nada dial."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I study sometimes!",
     [
      "Me studia a alga veses!"
     ]
    ],
    [
     "Say in Lingua Franca Nova: He reads non-stop.",
     [
      "El leje sin sesa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I play tennis every Sunday.",
     [
      "Me jua tenis a cada soldi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking about a routine",
   "lines": [
    [
     "A",
     "Esce tu core a cada dia?",
     "Do you run daily?"
    ],
    [
     "B",
     "Me nada dial.",
     "I swim every day."
    ],
    [
     "A",
     "Tu studia a cada dia?",
     "Do you study every day?"
    ],
    [
     "B",
     "Me studia a alga veses!",
     "I study sometimes!"
    ],
    [
     "A",
     "Tom labora a cada soldi?",
     "Does Tom work every Sunday?"
    ],
    [
     "B",
     "Tom labora a cada soldi.",
     "Tom works every Sunday."
    ],
    [
     "A",
     "Tom dormi aora?",
     "Is Tom sleeping now?"
    ],
    [
     "B",
     "El leje sempre.",
     "He always reads."
    ]
   ],
   "qs": [
    {
     "q": "What does B do every day?",
     "a": [
      "Swim",
      "Swimming"
     ]
    },
    {
     "q": "How often does B study?",
     "a": [
      "Sometimes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words introducing yourself and describing a simple weekly routine. Use short sentences about reading, studying, swimming, work and sleep. You may include a short exchange about another person's routine. Reuse only words and sentence patterns from the course; repetition is welcome.",
   "sub": "Give a name, describe at least three activities, and include both a daily activity and an occasional activity. The short model shows the sentence patterns to repeat and expand.",
   "use": [
    "dial",
    "studia",
    "a alga veses"
   ],
   "model": [
    "Encantada, mea nom es Carlos. Me nada dial. Me studia a alga veses. Me leje a cada dia. Me labora a cada soldi.",
    "The model gives a name and attaches frequency expressions to familiar activities."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Past events",
  "goal": "Describe a short past outing and how someone felt.",
  "can": [
   "I can place ia before an activity to locate it in the past.",
   "I can describe a past feeling with ia es or ia pare."
  ],
  "words": [
   [
    "ia",
    "past marker",
    "particle"
   ],
   [
    "pasea",
    "walk",
    "v"
   ],
   [
    "encontra",
    "meet",
    "v"
   ],
   [
    "acaso",
    "by chance",
    "adv"
   ],
   [
    "triste",
    "sad",
    "adj"
   ],
   [
    "adormi",
    "fall asleep",
    "v"
   ],
   [
    "reclina",
    "lie down",
    "v"
   ],
   [
    "se",
    "oneself",
    "phrase"
   ],
   [
    "can",
    "dog",
    "n"
   ],
   [
    "estende",
    "stretch",
    "v"
   ],
   [
    "Maria",
    "Mary",
    "n"
   ],
   [
    "contente",
    "content; satisfied",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Past events with ia",
   "summary": "Me ia pasea means I took a walk.",
   "body": [
    "Place **ia** before an activity to talk about a past event. **Me ia pasea.** means I took a walk. The short word **ia** supplies the past meaning.",
    "The same marker appears before other verbs: **El ia adormi.** means He dozed off, and **Me ia encontra acaso el.** means I ran into her. Notice that **ia** stays before **adormi** and **encontra**.",
    "You can also describe a past state. **Me ia es triste.** means I was sad, with **ia** before **es**. In **Maria ia pare contente.**, meaning Mary looked satisfied, **ia** comes before **pare**."
   ],
   "ex": [
    [
     "Me ia pasea.",
     "I took a walk."
    ],
    [
     "El ia adormi.",
     "He dozed off."
    ],
    [
     "Me ia encontra acaso el.",
     "I ran into her."
    ],
    [
     "Me ia es triste.",
     "I was sad."
    ],
    [
     "Maria ia pare contente.",
     "Mary looked satisfied."
    ],
    [
     "Tom ia reclina se.",
     "Tom lay down."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: I took a walk.",
     [
      "Me ia pasea."
     ]
    ],
    [
     "Say in Lingua Franca Nova: He dozed off.",
     [
      "El ia adormi."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I ran into her.",
     [
      "Me ia encontra acaso el."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I was sad.",
     [
      "Me ia es triste."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Mary looked satisfied.",
     [
      "Maria ia pare contente."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After a walk",
   "lines": [
    [
     "A",
     "Me ia pasea.",
     "I took a walk."
    ],
    [
     "B",
     "Esce tu ia encontra Maria?",
     "Did you meet Mary?"
    ],
    [
     "A",
     "Me ia encontra acaso Maria.",
     "I met Mary by chance."
    ],
    [
     "B",
     "Maria ia pare contente?",
     "Did Mary look satisfied?"
    ],
    [
     "A",
     "Maria ia pare contente.",
     "Mary looked satisfied."
    ],
    [
     "B",
     "La can ia estende?",
     "Did the dog stretch?"
    ],
    [
     "A",
     "La can ia estende.",
     "The dog stretched."
    ],
    [
     "B",
     "Tom ia reclina se.",
     "Tom lay down."
    ]
   ],
   "qs": [
    {
     "q": "Whom did A meet by chance?",
     "a": [
      "Mary",
      "Maria"
     ]
    },
    {
     "q": "How did Mary look?",
     "a": [
      "Satisfied",
      "Content"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Plans and the future",
  "goal": "Describe plans to go, wait or stay and ask about another person's plans.",
  "can": [
   "I can use va before a verb to describe a future action.",
   "I can ask about future actions with Esce and va."
  ],
  "words": [
   [
    "va",
    "future marker",
    "particle"
   ],
   [
    "espeta",
    "wait",
    "v"
   ],
   [
    "resta",
    "stay",
    "v"
   ],
   [
    "repara",
    "repair; fix",
    "v"
   ],
   [
    "nesesa",
    "need",
    "v"
   ],
   [
    "posible",
    "possibly",
    "adv"
   ],
   [
    "a pos",
    "later",
    "phrase"
   ],
   [
    "veni",
    "come",
    "v"
   ],
   [
    "Bon fortuna",
    "good luck",
    "phrase"
   ],
   [
    "viaja",
    "trip",
    "n"
   ]
  ],
  "grammar": {
   "title": "Future actions with va",
   "summary": "Me va espeta means I will wait.",
   "body": [
    "Put **va** before the activity to talk about the future. **Me va vade.** means I will go, while **Me va espeta.** means I will wait.",
    "The pattern also works for a plan to stay or walk: **Me va resta.** means I will stay and **Me va pasea.** means I will walk. Each example uses **va** followed by the activity word.",
    "To ask about the future, keep **va** before the verb inside a question. **Esce los va repara los?** means Will they fix them? **Tu va nesesa posible acel a pos!** also shows **a pos**, later, with a future statement."
   ],
   "ex": [
    [
     "Me va vade.",
     "I will go."
    ],
    [
     "Me va espeta.",
     "I will wait."
    ],
    [
     "Me va pasea.",
     "I will walk."
    ],
    [
     "Me va resta.",
     "I will stay."
    ],
    [
     "Esce los va repara los?",
     "Will they fix them?"
    ],
    [
     "Tu va nesesa posible acel a pos!",
     "You may need that later!"
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: I will go.",
     [
      "Me va vade."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I will wait.",
     [
      "Me va espeta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I will walk.",
     [
      "Me va pasea."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I will stay.",
     [
      "Me va resta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Will they fix them?",
     [
      "Esce los va repara los?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before leaving",
   "lines": [
    [
     "A",
     "Me va vade.",
     "I will go."
    ],
    [
     "B",
     "Esce tu va veni a pos?",
     "Will you come later?"
    ],
    [
     "A",
     "Me va veni a pos.",
     "I will come later."
    ],
    [
     "B",
     "Me va espeta.",
     "I will wait."
    ],
    [
     "A",
     "Me va nesesa acua.",
     "I will need water."
    ],
    [
     "B",
     "Tu va nesesa posible acel a pos!",
     "You may need that later!"
    ],
    [
     "A",
     "Bon fortuna, Tom.",
     "Good luck, Tom."
    ],
    [
     "B",
     "Bon viaja!",
     "Have a good trip!"
    ]
   ],
   "qs": [
    {
     "q": "When will A come?",
     "a": [
      "Later"
     ]
    },
    {
     "q": "What will A need?",
     "a": [
      "Water"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "House and home",
  "goal": "Describe a home and say where rooms and household things are.",
  "can": [
   "I can describe a table with Esta table es limpa.",
   "I can place things with en and a supra."
  ],
  "words": [
   [
    "table",
    "table",
    "n"
   ],
   [
    "limpa",
    "clean",
    "adj"
   ],
   [
    "saleta",
    "small room",
    "n"
   ],
   [
    "privata",
    "private",
    "adj"
   ],
   [
    "a supra",
    "upstairs; above",
    "phrase"
   ],
   [
    "aparte",
    "apartment",
    "n"
   ],
   [
    "mesma",
    "same",
    "adj"
   ],
   [
    "stufa",
    "stove",
    "n"
   ],
   [
    "comuta",
    "switch on",
    "v"
   ],
   [
    "grande",
    "big",
    "adj"
   ],
   [
    "en",
    "in",
    "prep"
   ],
   [
    "saleta privata",
    "bathroom",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Locating rooms and things",
   "summary": "La saleta privata es a supra means The bathroom is upstairs.",
   "body": [
    "For a room's location, use **es** followed by a location expression. **La saleta privata es a supra.** means The bathroom is upstairs. Learn **saleta privata** together as the room name in this example.",
    "Use **en** before a place to say in. **Nos es en un discoteca.** means We're in a club. The same preposition appears in **La tre amis abita en la mesma aparte.**, meaning The three friends live in the same apartment.",
    "A location and a description both follow **es**, but they answer different questions. **La saleta privata es a supra.** tells where the bathroom is; **Esta table es limpa.** tells what the table is like. Use these two attested patterns to describe a home."
   ],
   "ex": [
    [
     "La saleta privata es a supra.",
     "The bathroom is upstairs."
    ],
    [
     "Esta table es limpa.",
     "This table is clean."
    ],
    [
     "Me ave un grande casa.",
     "I have a big house."
    ],
    [
     "La tre amis abita en la mesma aparte.",
     "The three friends live in the same apartment."
    ],
    [
     "Comuta la stufa.",
     "Turn on the stove."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: The bathroom is upstairs.",
     [
      "La saleta privata es a supra."
     ]
    ],
    [
     "Say in Lingua Franca Nova: This table is clean.",
     [
      "Esta table es limpa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I have a big house.",
     [
      "Me ave un grande casa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: The three friends live in the same apartment.",
     [
      "La tre amis abita en la mesma aparte."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Turn on the stove.",
     [
      "Comuta la stufa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A visit at home",
   "lines": [
    [
     "A",
     "Me ave un grande casa.",
     "I have a big house."
    ],
    [
     "B",
     "Do es la saleta privata?",
     "Where is the bathroom?"
    ],
    [
     "A",
     "La saleta privata es a supra.",
     "The bathroom is upstairs."
    ],
    [
     "B",
     "Esta table es limpa.",
     "This table is clean."
    ],
    [
     "A",
     "La stufa es ala.",
     "The stove is there."
    ],
    [
     "B",
     "Comuta la stufa.",
     "Turn on the stove."
    ]
   ],
   "qs": [
    {
     "q": "Where is the bathroom?",
     "a": [
      "Upstairs"
     ]
    },
    {
     "q": "What is clean?",
     "a": [
      "The table"
     ]
    }
   ]
  },
  "text": {
   "title": "At home with friends",
   "kind": "Story",
   "paras": [
    [
     "La tre amis abita en la mesma aparte. La aparte es grande.",
     "The three friends live in the same apartment. The apartment is big."
    ],
    [
     "Esta table es limpa. La stufa es ala.",
     "This table is clean. The stove is there."
    ],
    [
     "La saleta privata es a supra. Tom es en la saleta privata.",
     "The bathroom is upstairs. Tom is in the bathroom."
    ]
   ],
   "qs": [
    {
     "q": "How many friends share the apartment?",
     "a": [
      "Three"
     ]
    },
    {
     "q": "Where is Tom?",
     "a": [
      "In the bathroom"
     ]
    },
    {
     "q": "What is the apartment like?",
     "a": [
      "Big",
      "Large"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Health and the body",
  "goal": "Say that you feel unwell, describe a simple symptom and ask for help.",
  "can": [
   "I can use no pote with dormi to say I cannot sleep.",
   "I can ask Esce tu nesesa aida? and say Tu nesesa reposa."
  ],
  "words": [
   [
    "dotor",
    "doctor",
    "n"
   ],
   [
    "reposa",
    "rest",
    "v"
   ],
   [
    "fatigada",
    "tired",
    "adj"
   ],
   [
    "testa",
    "head",
    "n"
   ],
   [
    "dole",
    "ache; hurt",
    "v"
   ],
   [
    "multe",
    "a lot; very",
    "adv"
   ],
   [
    "pote",
    "can; be able to",
    "v"
   ],
   [
    "aida",
    "help",
    "n"
   ],
   [
    "cura",
    "look after",
    "v"
   ],
   [
    "stornui",
    "sneeze",
    "v"
   ],
   [
    "continua",
    "continue; keep",
    "v"
   ]
  ],
  "grammar": {
   "title": "Saying what you cannot do",
   "summary": "Me no pote dormi means I cannot sleep.",
   "body": [
    "The ability word **pote** comes before another verb. **Nos pote fa lo.** means We can do it. In **Me no pote dormi.**, **pote** is followed by **dormi**, sleep.",
    "To say cannot, put **no** immediately before **pote**. **Me no pote dormi.** means I cannot sleep. The same arrangement appears in **Me no pote salta.**, meaning I cannot jump.",
    "A different useful pattern describes a need: **Tu nesesa reposa.** means You need to rest. Here **nesesa** is followed directly by **reposa**. Compare it with **Me no pote dormi.** when explaining a difficulty and responding to it."
   ],
   "ex": [
    [
     "Me no pote dormi.",
     "I cannot sleep."
    ],
    [
     "Tu nesesa reposa.",
     "You need to rest."
    ],
    [
     "Esce tu nesesa aida?",
     "Do you need help?"
    ],
    [
     "Mea testa dole multe.",
     "My head aches a lot."
    ],
    [
     "Me es sempre fatigada.",
     "I am always tired."
    ],
    [
     "Me continua stornui.",
     "I keep sneezing."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: I cannot sleep.",
     [
      "Me no pote dormi."
     ]
    ],
    [
     "Say in Lingua Franca Nova: You need to rest.",
     [
      "Tu nesesa reposa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Do you need help?",
     [
      "Esce tu nesesa aida?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: My head aches a lot.",
     [
      "Mea testa dole multe."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I am always tired.",
     [
      "Me es sempre fatigada."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking for help",
   "lines": [
    [
     "A",
     "Tu es un dotor?",
     "Are you a doctor?"
    ],
    [
     "B",
     "Me es un dotor.",
     "I am a doctor."
    ],
    [
     "A",
     "Me no pote dormi.",
     "I cannot sleep."
    ],
    [
     "B",
     "Esce tu nesesa aida?",
     "Do you need help?"
    ],
    [
     "A",
     "Mea testa dole multe.",
     "My head aches a lot."
    ],
    [
     "B",
     "Tu nesesa reposa.",
     "You need to rest."
    ],
    [
     "A",
     "Me es sempre fatigada.",
     "I am always tired."
    ],
    [
     "B",
     "Me cura tu.",
     "I look after you."
    ]
   ],
   "qs": [
    {
     "q": "What can A not do?",
     "a": [
      "Sleep"
     ]
    },
    {
     "q": "Which part of A's body hurts?",
     "a": [
      "The head",
      "A's head"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Comparing and preferences",
  "goal": "Ask what matters more and request a smaller amount or more of something.",
  "can": [
   "I can use plu with peti and importante.",
   "I can ask for more with Ajunta plu peper."
  ],
  "words": [
   [
    "plu",
    "more",
    "adv"
   ],
   [
    "ca",
    "than",
    "conj"
   ],
   [
    "peti",
    "small",
    "adj"
   ],
   [
    "bon",
    "good",
    "adj"
   ],
   [
    "importante",
    "important",
    "adj"
   ],
   [
    "cosa",
    "thing",
    "n"
   ],
   [
    "peper",
    "pepper",
    "n"
   ],
   [
    "ajunta",
    "add",
    "v"
   ],
   [
    "mostra",
    "show",
    "v"
   ],
   [
    "detalias",
    "details",
    "n"
   ],
   [
    "vole",
    "want",
    "v"
   ]
  ],
  "grammar": {
   "title": "Comparisons with plu",
   "summary": "Fa lo plu peti means Make it smaller.",
   "body": [
    "Put **plu** before a describing word to express a higher degree. **Fa lo plu peti.** means Make it smaller. In **Cual cosa es plu importante?**, **plu importante** means more important.",
    "Before a noun, **plu** asks for an increased amount. **Ajunta plu peper.** means Add more pepper, while **Mostra plu detalias.** means Show more details. Use the attested nouns unchanged.",
    "The attested **On ave plu ca un dio.** means There is more than one god. It shows the sequence **plu ca**, more than. In **El vole plu.**, meaning She wants more, the thing wanted is left unstated."
   ],
   "ex": [
    [
     "Fa lo plu peti.",
     "Make it smaller."
    ],
    [
     "Ajunta plu peper.",
     "Add more pepper."
    ],
    [
     "Mostra plu detalias.",
     "Show more details."
    ],
    [
     "Cual cosa es plu importante?",
     "What is more important?"
    ],
    [
     "El vole plu.",
     "She wants more."
    ],
    [
     "On ave plu ca un dio.",
     "There is more than one god."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Make it smaller.",
     [
      "Fa lo plu peti."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Add more pepper.",
     [
      "Ajunta plu peper."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Show more details.",
     [
      "Mostra plu detalias."
     ]
    ],
    [
     "Say in Lingua Franca Nova: What is more important?",
     [
      "Cual cosa es plu importante?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: She wants more.",
     [
      "El vole plu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Adjusting a meal",
   "lines": [
    [
     "A",
     "La sopa es bon?",
     "Is the soup good?"
    ],
    [
     "B",
     "La sopa es bon.",
     "The soup is good."
    ],
    [
     "A",
     "Tu vole plu?",
     "Do you want more?"
    ],
    [
     "B",
     "Ajunta plu peper.",
     "Add more pepper."
    ],
    [
     "A",
     "Tu desira un bagel?",
     "Do you want a bagel?"
    ],
    [
     "B",
     "Fa lo plu peti.",
     "Make it smaller."
    ]
   ],
   "qs": [
    {
     "q": "What does B want added?",
     "a": [
      "More pepper",
      "Pepper"
     ]
    },
    {
     "q": "What change does B request for the bagel?",
     "a": [
      "Make it smaller",
      "A smaller bagel"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Instructions and requests",
  "goal": "Give short instructions for listening, writing and handling a book.",
  "can": [
   "I can start a short instruction with Escuta, Clui or Reteni.",
   "I can add per favore to make a request polite."
  ],
  "words": [
   [
    "scrive",
    "write",
    "v"
   ],
   [
    "escuta",
    "listen",
    "v"
   ],
   [
    "clui",
    "close",
    "v"
   ],
   [
    "libro",
    "book",
    "n"
   ],
   [
    "reteni",
    "keep",
    "v"
   ],
   [
    "xerca",
    "search; seek",
    "v"
   ],
   [
    "comensa",
    "begin",
    "v"
   ],
   [
    "avisa",
    "warning",
    "n"
   ],
   [
    "responde",
    "answer; reply",
    "n"
   ],
   [
    "consisa",
    "concise",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Starting an instruction with a verb",
   "summary": "Clui tua libro means Close your book.",
   "body": [
    "A direct instruction can start with an activity word, without a stated person. **Escuta esta.** means Listen to this. **Clui tua libro.** means Close your book. The first words tell the listener what to do.",
    "Put the thing affected after the instruction word. In **Reteni esta.**, meaning Keep this, **esta** follows **reteni**. In **Clui tua libro.**, the words **tua libro** follow **clui**.",
    "For a polite request, **Per favore, dona la fatura.** places please before the instruction. **Comensa xerca.**, meaning Start searching, shows another compact instruction: **comensa** is followed by the activity **xerca**."
   ],
   "ex": [
    [
     "Escuta esta.",
     "Listen to this."
    ],
    [
     "Clui tua libro.",
     "Close your book."
    ],
    [
     "Reteni esta.",
     "Keep this."
    ],
    [
     "Comensa xerca.",
     "Start searching."
    ],
    [
     "Xerca la veria.",
     "Seek the truth."
    ],
    [
     "Sua responde ia es consisa.",
     "Her answer was concise."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Listen to this.",
     [
      "Escuta esta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Close your book.",
     [
      "Clui tua libro."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Keep this.",
     [
      "Reteni esta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Start searching.",
     [
      "Comensa xerca."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Seek the truth.",
     [
      "Xerca la veria."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A short writing task",
   "lines": [
    [
     "A",
     "Escuta esta.",
     "Listen to this."
    ],
    [
     "B",
     "Me escuta tu.",
     "I am listening to you."
    ],
    [
     "A",
     "Scrive tua nom, per favore.",
     "Write your name, please."
    ],
    [
     "B",
     "Me scrive mea nom.",
     "I am writing my name."
    ],
    [
     "A",
     "Clui tua libro.",
     "Close your book."
    ],
    [
     "B",
     "Me clui mea libro.",
     "I am closing my book."
    ],
    [
     "A",
     "Escuta la avisa.",
     "Listen to the warning."
    ],
    [
     "B",
     "Me escuta la avisa.",
     "I am listening to the warning."
    ]
   ],
   "qs": [
    {
     "q": "What must B write?",
     "a": [
      "Their name",
      "B's name"
     ]
    },
    {
     "q": "What must B close?",
     "a": [
      "Their book",
      "The book"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words as a simple practice dialogue between a teacher and a learner. Ask the learner to listen, write a name and close a book. Add familiar requests about food or a daily activity to reach the length. Reuse taught vocabulary and short sentence patterns, and make at least one request polite.",
   "sub": "Include clear instructions, short responses and per favore. Repeat familiar patterns as needed. The brief model supplies a starting sequence, not the full target length.",
   "use": [
    "escuta",
    "scrive",
    "libro"
   ],
   "model": [
    "Escuta esta. Scrive tua nom, per favore. Me scrive mea nom. Clui tua libro. Me clui mea libro. Reteni esta.",
    "The model pairs short instructions with clear responses and includes a polite request."
   ]
  }
 }
])['lfn'];
export default makeCourse({
  id: 'lfn', catalogId: 'lfn', name: "Lingua Franca Nova", variety: "Lingua Franca Nova — foundation course built from attested corpus material",
  script: 'latin', dir: 'ltr', bcp47: "lfn", tts: ["lfn"], sr: "lfn", hue: 237, emblem: "L", translit: false, charTokens: false,
  review: 'Model-assisted authoring from the language’s licensed corpora, every word and sentence attested there (74% of its sentences are quoted verbatim from the corpora, the rest composed from attested words); awaiting native-speaker review. Report any error from the item menu.',
  sources: b.sources, persons: [],
  units: b.units, vocab: b.vocab, grammar: b.grammar, dialogues: b.dialogues, texts: b.texts, scenarios: b.scenarios || [], writing: b.writing || [],
});
