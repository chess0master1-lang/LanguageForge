import { advBlock } from './_adv.js';

// Swedish B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SV_2 = advBlock('sv', 37, [
 {
  "level": "A1",
  "title": "Jag älskar, jag gillar, jag vill ha",
  "goal": "Say what you love, like and want with älskar, gillar, tycker om and vill ha.",
  "can": [
   "Say Jag älskar dig and Jag gillar hundar",
   "Say Jag tycker om vin for a liking",
   "Say Jag vill ha vin for a want"
  ],
  "words": [
   [
    "älskar",
    "love (present)",
    "v"
   ],
   [
    "gillar",
    "like (present)",
    "v"
   ],
   [
    "tycker om",
    "like",
    "phrase"
   ],
   [
    "vill ha",
    "want",
    "phrase"
   ],
   [
    "vin",
    "wine",
    "n"
   ],
   [
    "skinka",
    "ham",
    "n"
   ],
   [
    "hundar",
    "dogs",
    "n"
   ],
   [
    "ägg",
    "eggs",
    "n"
   ],
   [
    "jazz",
    "jazz",
    "n"
   ],
   [
    "dig",
    "you (object)",
    "pron"
   ],
   [
    "mera",
    "more",
    "det"
   ]
  ],
  "grammar": {
   "title": "Loves, likes and wants",
   "summary": "Use älskar, gillar, tycker om or vill ha before the thing: Jag älskar dig means I love you.",
   "body": [
    "Swedish says what you love with **älskar** and the object after it: **Jag älskar dig** (I love you). The same word order works for a milder liking with **gillar**: **Jag gillar hundar** (I like dogs) and **Jag gillar skinka** (I like ham).",
    "A second way to say you like something is **tycker om**, which has two words: **Jag tycker om vin** (I like wine). Gillar and tycker om can both be followed by food, drink or music, as in **Jag gillar jazz**.",
    "To say what you want, use **vill ha**: **Jag vill ha vin** (I want wine). To ask the question, put vill first: **Vill du ha mera?** (Do you want more?)."
   ],
   "ex": [
    [
     "Jag älskar dig.",
     "I love you."
    ],
    [
     "Jag gillar hundar.",
     "I like dogs."
    ],
    [
     "Jag gillar skinka.",
     "I like ham."
    ],
    [
     "Jag tycker om vin.",
     "I like wine."
    ],
    [
     "Jag vill ha vin.",
     "I want wine."
    ],
    [
     "Vill du ha mera?",
     "Do you want more?"
    ]
   ],
   "drills": [
    [
     "Say in Swedish: I love you.",
     [
      "Jag älskar dig."
     ]
    ],
    [
     "Say in Swedish: I like dogs.",
     [
      "Jag gillar hundar."
     ]
    ],
    [
     "Say in Swedish: I like wine (use tycker om).",
     [
      "Jag tycker om vin."
     ]
    ],
    [
     "Say in Swedish: I want wine.",
     [
      "Jag vill ha vin."
     ]
    ],
    [
     "Say in Swedish: I like jazz.",
     [
      "Jag gillar jazz."
     ]
    ],
    [
     "Say in Swedish: Do you want more?",
     [
      "Vill du ha mera?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Vad gillar du?",
   "lines": [
    [
     "A",
     "Jag gillar jazz.",
     "I like jazz."
    ],
    [
     "B",
     "Jag tycker om vin.",
     "I like wine."
    ],
    [
     "A",
     "Vill du ha vin?",
     "Do you want wine?"
    ],
    [
     "B",
     "Ja, jag vill ha vin.",
     "Yes, I want wine."
    ],
    [
     "A",
     "Jag gillar hundar.",
     "I like dogs."
    ],
    [
     "B",
     "Jag älskar dig.",
     "I love you."
    ]
   ],
   "qs": [
    {
     "q": "What does A like first?",
     "a": [
      "jazz"
     ]
    },
    {
     "q": "What does B want?",
     "a": [
      "wine"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you love, like and want. Use älskar, gillar, tycker om and vill ha.",
   "sub": "A good answer uses älskar, gillar, tycker om or vill ha with a clear object each time.",
   "use": [
    "älskar",
    "gillar",
    "vill ha"
   ],
   "model": [
    "Jag älskar min familj. Jag gillar hundar. Min syster gillar katter. Vi tycker om musik. Jag vill ha en hund. Min syster vill ha två katter.",
    "Each sentence uses a verb from the unit and a simple object."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite requests and formal address: ursäkta, vänligen, herr",
  "goal": "Choose polite wording for strangers, titles and notices: ursäkta, skulle jag kunna, herr, fröken, vänligen, varsågod.",
  "can": [
   "Open a question to a stranger with Ursäkta",
   "Ask for a person by title: Skulle jag kunna få tala med fröken Brown?",
   "Tell notice wording (Vänligen …) from a personal plea (Snälla, …)"
  ],
  "words": [
   [
    "ursäkta",
    "excuse me",
    "phrase"
   ],
   [
    "förlåt",
    "sorry",
    "phrase"
   ],
   [
    "vänligen",
    "please (notices)",
    "adv"
   ],
   [
    "snälla",
    "please (a plea)",
    "adv"
   ],
   [
    "varsågod",
    "please, go ahead",
    "phrase"
   ],
   [
    "herr",
    "Mr",
    "n"
   ],
   [
    "fröken",
    "Miss, Ms",
    "n"
   ],
   [
    "skulle jag kunna",
    "may I",
    "phrase"
   ],
   [
    "tala med",
    "talk to",
    "phrase"
   ],
   [
    "toalett",
    "toilet",
    "n"
   ],
   [
    "i närheten",
    "nearby",
    "phrase"
   ],
   [
    "uppge",
    "state",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite requests and formal address",
   "summary": "Mark respect with ursäkta, a title and a softened request: Skulle jag kunna få tala med fröken Brown? means May I talk to Ms. Brown?",
   "body": [
    "To get a stranger's attention, open with **Ursäkta** before the question: **Ursäkta, finns det en toalett i närheten?** (Excuse me, is there a toilet near here?). To apologise for a mistake the attested sentences use **Förlåt**: **Förlåt, jag missförstod** (I'm sorry, I misunderstood).",
    "Respect for a person shows in the title: **herr** with a surname, **fröken** with a surname. **Är herr Nakamura hemma?** asks about a Mr, and **Skulle jag kunna få tala med fröken Brown?** is a softened request. Its **Skulle jag kunna få** means May I, and it is longer than a plain question such as Hjälper du fröken Hansson?",
    "Please-words differ by situation in the attested sentences. **Vänligen** appears in notices and written instructions: **Vänligen uppge ditt namn** (Please state your name), **Vänligen stör ej!** **Varsågod** invites someone: **Varsågod och sitt ner** (Please sit down). **Snälla** appears in a personal plea: **Snälla, förlåt mig** (Please, forgive me)."
   ],
   "ex": [
    [
     "Ursäkta, finns det en toalett i närheten?",
     "Excuse me, is there a toilet near here?"
    ],
    [
     "Skulle jag kunna få tala med fröken Brown?",
     "May I talk to Ms. Brown?"
    ],
    [
     "Är herr Nakamura hemma?",
     "Is Mr Nakamura at home?"
    ],
    [
     "Vänligen uppge ditt namn.",
     "Please state your name."
    ],
    [
     "Varsågod och sitt ner.",
     "Please sit down."
    ],
    [
     "Snälla, förlåt mig.",
     "Please, forgive me."
    ]
   ],
   "drills": [
    [
     "Say in Swedish to a stranger: Excuse me, is there a toilet near here?",
     [
      "Ursäkta, finns det en toalett i närheten?",
      "Ursäkta, finns det någon toalett i närheten?"
     ]
    ],
    [
     "Say in Swedish on the phone: May I talk to Ms. Brown?",
     [
      "Skulle jag kunna få tala med fröken Brown?"
     ]
    ],
    [
     "Say in Swedish: Is Mr Nakamura at home?",
     [
      "Är herr Nakamura hemma?"
     ]
    ],
    [
     "Write in Swedish on a notice: Please state your name.",
     [
      "Vänligen uppge ditt namn."
     ]
    ],
    [
     "Say in Swedish to a guest: Please sit down.",
     [
      "Varsågod och sitt ner."
     ]
    ],
    [
     "Say in Swedish to someone close: Please, forgive me.",
     [
      "Snälla, förlåt mig."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "På kontoret",
   "lines": [
    [
     "A",
     "Hej! Skulle jag kunna få tala med fröken Brown?",
     "Hello! May I talk to Ms. Brown?"
    ],
    [
     "B",
     "Vänligen uppge ditt namn.",
     "Please state your name."
    ],
    [
     "A",
     "Jag heter Tom.",
     "My name is Tom."
    ],
    [
     "B",
     "Förlåt, jag missförstod.",
     "I'm sorry, I misunderstood."
    ],
    [
     "A",
     "Ursäkta, är herr Nakamura hemma?",
     "Excuse me, is Mr Nakamura at home?"
    ],
    [
     "B",
     "Varsågod och sitt ner.",
     "Please sit down."
    ]
   ],
   "qs": [
    {
     "q": "Who does A want to talk to?",
     "a": [
      "Ms. Brown",
      "fröken Brown"
     ]
    },
    {
     "q": "What does B apologise for?",
     "a": [
      "misunderstanding"
     ]
    }
   ]
  },
  "text": {
   "title": "Hälsa med respekt",
   "kind": "Story",
   "paras": [
    [
     "Ursäkta, finns det en toalett i närheten? Förlåt, jag missförstod.",
     "Excuse me, is there a toilet near here? I'm sorry, I misunderstood."
    ],
    [
     "Är herr Nakamura hemma? Skulle jag kunna få tala med fröken Brown?",
     "Is Mr Nakamura at home? May I talk to Ms. Brown?"
    ],
    [
     "Vänligen uppge ditt namn. Varsågod och sitt ner.",
     "Please state your name. Please sit down."
    ]
   ],
   "qs": [
    {
     "q": "Which word opens the question about the toilet?",
     "a": [
      "Ursäkta"
     ]
    },
    {
     "q": "Whom does the writer want to talk to?",
     "a": [
      "Ms. Brown"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange for a visit to an office (6–8 sentences). Ask a stranger for the toilet, ask to talk to a person by title, and write the notice for visitors.",
   "sub": "A good answer uses ursäkta for the stranger, a title with a polite request, and vänligen on the notice.",
   "use": [
    "ursäkta",
    "vänligen",
    "varsågod"
   ],
   "model": [
    "– Ursäkta, finns det en toalett i närheten? – Ja, den ligger till höger, bredvid hissen. – Tack! Skulle jag kunna få tala med doktor Lind? – Ja, hon kommer snart. Varsågod och sitt ner så länge. På skylten: Vänligen skriv ditt namn i besöksboken.",
    "The model uses ursäkta, a title, vänligen and varsågod, each in its own situation."
   ]
  },
  "situations": [
   {
    "prompt": "You are lost in a town and stop a stranger in the street to ask whether there is a toilet nearby. Ask the question.",
    "criteria": [
     "Opens with Ursäkta to get the stranger's attention",
     "Asks with finns det … i närheten"
    ],
    "model": [
     "Ursäkta, finns det någon toalett i närheten?",
     "Excuse me, are there any toilets near here?"
    ],
    "evidence": [
     "Ursäkta, finns det en toalett i närheten?",
     "Excuse me, is there a toilet near here?"
    ]
   },
   {
    "prompt": "You phone an office and want to talk to Ms. Brown. Ask for her by her title in a softened request.",
    "criteria": [
     "Uses the title fröken with the surname",
     "Uses Skulle jag kunna få for the softened request"
    ],
    "model": [
     "Skulle jag kunna få tala med fröken Brown?",
     "May I talk to Ms. Brown?"
    ],
    "evidence": [
     "Skulle jag kunna få tala med fröken Brown?",
     "May I talk to Ms. Brown?"
    ]
   },
   {
    "prompt": "You write a notice for visitors at a front desk and ask them to give their name. Write the sentence on the notice.",
    "criteria": [
     "Uses vänligen for the notice",
     "Gives the instruction with uppge ditt namn"
    ],
    "model": [
     "Vänligen uppge ditt namn.",
     "Please state your name."
    ],
    "evidence": [
     "Vänligen uppge ditt namn.",
     "Please state your name."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Jag önskar att: wishes and unreal situations",
  "goal": "Express wishes about things that are not true with Jag önskar att and a past-tense verb.",
  "can": [
   "Say Jag önskar att jag hade en bil",
   "Say Jag önskar att det vore så enkelt",
   "Wish someone well with Vi önskar dig lycka till"
  ],
  "words": [
   [
    "önskar",
    "wish",
    "v"
   ],
   [
    "hade",
    "had",
    "v"
   ],
   [
    "vore",
    "were",
    "v"
   ],
   [
    "gillade",
    "liked",
    "v"
   ],
   [
    "lång",
    "tall",
    "adj"
   ],
   [
    "lika",
    "as, equally",
    "adv"
   ],
   [
    "enkelt",
    "simple",
    "adj"
   ],
   [
    "lycka",
    "luck",
    "n"
   ],
   [
    "god jul",
    "Merry Christmas",
    "phrase"
   ],
   [
    "bil",
    "car",
    "n"
   ],
   [
    "alla",
    "everybody",
    "pron"
   ],
   [
    "hjälp",
    "help",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal situations",
   "summary": "Use Jag önskar att with a past-tense verb for an unreal wish: Jag önskar att jag hade en bil means I wish I had a car.",
   "body": [
    "To wish for something that is not true, say **Jag önskar att** and put the verb of the att clause in a past form: **Jag önskar att jag hade en bil** (I wish I had a car) and **Jag önskar att alla gillade mig** (I wish everybody liked me). The past form here does not mean past time; it marks the wish as unreal.",
    "With vara the attested sentences show both **var** and **vore**: **Jag önskar att jag var lika lång som Tom** (I wish I were as tall as Tom) and **Jag önskar att det vore så enkelt** (I wish it were that easy).",
    "Önska also wishes something for another person, with no att clause: **Vi önskar dig lycka till** (We wish you luck) and **Vi önskar dig en god jul** (We wish you a Merry Christmas). Do not confuse the two patterns."
   ],
   "ex": [
    [
     "Jag önskar att jag hade en bil.",
     "I wish I had a car."
    ],
    [
     "Jag önskar att det vore så enkelt.",
     "I wish it were that easy."
    ],
    [
     "Jag önskar att alla gillade mig.",
     "I wish everybody liked me."
    ],
    [
     "Jag önskar att jag var lika lång som Tom.",
     "I wish I were as tall as Tom."
    ],
    [
     "Vi önskar dig lycka till.",
     "We wish you luck."
    ],
    [
     "Vi önskar dig en god jul.",
     "We wish you a Merry Christmas."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: I wish I had a car.",
     [
      "Jag önskar att jag hade en bil."
     ]
    ],
    [
     "Say in Swedish: I wish it were that easy.",
     [
      "Jag önskar att det vore så enkelt."
     ]
    ],
    [
     "Say in Swedish: I wish everybody liked me.",
     [
      "Jag önskar att alla gillade mig."
     ]
    ],
    [
     "Say in Swedish: I wish I were as tall as Tom.",
     [
      "Jag önskar att jag var lika lång som Tom."
     ]
    ],
    [
     "Say in Swedish: We wish you luck.",
     [
      "Vi önskar dig lycka till.",
      "Vi önskar er lycka till."
     ]
    ],
    [
     "Say in Swedish: We wish you a Merry Christmas.",
     [
      "Vi önskar dig en god jul."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Jag önskar att",
   "lines": [
    [
     "A",
     "Jag önskar att jag hade en bil.",
     "I wish I had a car."
    ],
    [
     "B",
     "Jag önskar att jag var lika lång som Tom.",
     "I wish I were as tall as Tom."
    ],
    [
     "A",
     "Jag önskar att alla gillade mig.",
     "I wish everybody liked me."
    ],
    [
     "B",
     "Jag önskar att det vore så enkelt.",
     "I wish it were that easy."
    ],
    [
     "A",
     "Vi önskar dig lycka till.",
     "We wish you luck."
    ],
    [
     "B",
     "Tack.",
     "Thanks."
    ]
   ],
   "qs": [
    {
     "q": "What does A wish to have?",
     "a": [
      "a car"
     ]
    },
    {
     "q": "What does B wish to be?",
     "a": [
      "as tall as Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Önskningar",
   "kind": "Opinion",
   "paras": [
    [
     "Jag önskar att jag hade en bil. Jag önskar att alla gillade mig.",
     "I wish I had a car. I wish everybody liked me."
    ],
    [
     "Jag önskar att det vore så enkelt. Vi önskar dig lycka till.",
     "I wish it were that easy. We wish you luck."
    ]
   ],
   "qs": [
    {
     "q": "Which wish is about a car?",
     "a": [
      "the first"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five wishes about things that are not true, and end with a good wish to a friend. Use Jag önskar att with a past-tense verb. Aim for about 80 words.",
   "sub": "A good answer puts every unreal wish in the past form after att and ends with önska + person.",
   "use": [
    "önskar",
    "hade",
    "lika"
   ],
   "model": [
    "Hej Sara! Nu sitter jag på bussen igen, och den är sen som vanligt. Jag önskar att jag hade en bil, men det är för dyrt. Jag önskar också att jag bodde närmare dig, så att vi kunde träffas oftare. På jobbet har vi fått en ny chef, och jag önskar att jag var lika lugn som hon. Ibland önskar jag att jag vore modig nog att byta jobb, precis som du. Men det är inte så enkelt. Jag önskar dig lycka till på din första dag i morgon!",
    "The model uses att with hade, bodde, var and vore for what is not true, gives each wish a reason or a setting, and ends with önska + person for a real good wish."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Endast då, det var inte förrän: emphasis and inversion",
  "goal": "Put a time or a thing in focus with endast då, inte förrän … som and det var … som, and give strong warnings with aldrig.",
  "can": [
   "Say Endast då förstod jag with the verb before the subject",
   "Say Det var inte förrän i går som jag nåddes av nyheten",
   "Give a warning: Vänd aldrig ryggen mot Tom"
  ],
  "words": [
   [
    "endast",
    "only",
    "adv"
   ],
   [
    "förrän",
    "until",
    "conj"
   ],
   [
    "nyheten",
    "the news",
    "n"
   ],
   [
    "nåddes",
    "was reached",
    "v"
   ],
   [
    "menade",
    "meant",
    "v"
   ],
   [
    "ryggen",
    "the back",
    "n"
   ],
   [
    "ljug",
    "lie (command)",
    "v"
   ],
   [
    "vänd",
    "turn (command)",
    "v"
   ],
   [
    "sönder",
    "broken",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Emphasis and inversion",
   "summary": "Front a word for emphasis and put the verb next: Endast då förstod jag means Only then did I understand.",
   "body": [
    "Putting a time word first gives it emphasis, and the verb then stands before the subject: **Endast då förstod jag vad han menade** (Only then did I realize what he meant). Compare the plain order Jag förstod …",
    "To stress when something happened, use the frame **Det var inte förrän** + time + **som**: **Det var inte förrän i går som jag nåddes av nyheten** (It was not until yesterday that I got the news). The same frame with a noun appears in **Det var hans bil, inte min, som gick sönder igår** (It was his car, not mine, that broke down yesterday).",
    "For a strong warning put the verb first and **aldrig** after it: **Ljug aldrig igen** (Never tell a lie again) and **Vänd aldrig ryggen mot Tom** (Never turn your back on Tom)."
   ],
   "ex": [
    [
     "Endast då förstod jag vad han menade.",
     "Only then did I realize what he meant."
    ],
    [
     "Det var inte förrän i går som jag nåddes av nyheten.",
     "It was not until yesterday that I got the news."
    ],
    [
     "Det var inte förrän i går som jag nåddes av nyheterna.",
     "It was not until yesterday that I got the news."
    ],
    [
     "Det var hans bil, inte min, som gick sönder igår.",
     "It was his car, not mine, that broke down yesterday."
    ],
    [
     "Ljug aldrig igen.",
     "Never tell a lie again."
    ],
    [
     "Vänd aldrig ryggen mot Tom.",
     "Never turn your back on Tom."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: Only then did I realize what he meant.",
     [
      "Endast då förstod jag vad han menade."
     ]
    ],
    [
     "Say in Swedish: It was not until yesterday that I got the news (singular nyheten).",
     [
      "Det var inte förrän i går som jag nåddes av nyheten."
     ]
    ],
    [
     "Say in Swedish: It was his car, not mine, that broke down yesterday.",
     [
      "Det var hans bil, inte min, som gick sönder igår."
     ]
    ],
    [
     "Say in Swedish: Never tell a lie again.",
     [
      "Ljug aldrig igen."
     ]
    ],
    [
     "Say in Swedish: Never turn your back on Tom.",
     [
      "Vänd aldrig ryggen mot Tom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nyheten",
   "lines": [
    [
     "A",
     "Hörde du nyheten?",
     "Did you hear the news?"
    ],
    [
     "B",
     "Det var inte förrän i går som jag nåddes av nyheten.",
     "It was not until yesterday that I got the news."
    ],
    [
     "A",
     "Vad hände?",
     "What happened?"
    ],
    [
     "B",
     "Det var hans bil, inte min, som gick sönder igår.",
     "It was his car, not mine, that broke down yesterday."
    ],
    [
     "A",
     "Endast då förstod jag vad han menade.",
     "Only then did I realize what he meant."
    ],
    [
     "B",
     "Ljug aldrig igen.",
     "Never tell a lie again."
    ]
   ],
   "qs": [
    {
     "q": "When did B get the news?",
     "a": [
      "yesterday"
     ]
    },
    {
     "q": "Whose car broke down?",
     "a": [
      "his"
     ]
    }
   ]
  },
  "text": {
   "title": "Ett råd",
   "kind": "Opinion",
   "paras": [
    [
     "Endast då förstod jag vad han menade. Ljug aldrig igen.",
     "Only then did I realize what he meant. Never tell a lie again."
    ],
    [
     "Vänd aldrig ryggen mot Tom. Det var inte förrän i går som jag nåddes av nyheten.",
     "Never turn your back on Tom. It was not until yesterday that I got the news."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer warn against?",
     "a": [
      "turning your back on Tom",
      "lying"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short story with a moral (100–130 words) that uses emphasis. Use endast då or det var inte förrän … som for time, one det var … som sentence, and two warnings with aldrig.",
   "sub": "A good answer fronts the time word, keeps the verb before the subject, and puts aldrig after the command verb.",
   "use": [
    "endast",
    "förrän"
   ],
   "model": [
    "I våras köpte jag en bil av en granne. Han sa att den var i perfekt skick, men att jag måste bestämma mig samma dag. Priset var lågt, så jag ställde inga frågor. Allt gick bra i två månader. Det var inte förrän i juli, mitt på motorvägen, som motorn plötsligt dog. På verkstaden berättade de att bilen hade varit med om en allvarlig olycka. Endast då förstod jag varför grannen hade haft så bråttom. Det var hans lögn, inte min otur, som kostade mig tjugo tusen kronor. Två saker har jag lärt mig av detta. Köp aldrig en bil utan att låta en mekaniker titta på den. Och lita aldrig på någon som inte ger dig tid att tänka.",
    "The model fronts the time (endast då förstod jag), uses the som frame for a time and for a cause, and ends with two aldrig commands."
   ]
  }
 }
]);
