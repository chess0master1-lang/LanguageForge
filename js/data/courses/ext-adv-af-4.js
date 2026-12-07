import { advBlock } from './_adv.js';

// Afrikaans B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AF_4 = advBlock('af', 39, [
 {
  "level": "A1",
  "title": "Hierdie en daardie: this, that and colours",
  "goal": "Point at things and people's belongings and say what colour or size they are.",
  "can": [
   "I can point with hierdie and daardie: Hierdie boks is leeg.",
   "I can say what colour something is: My hond is wit.",
   "I can put a colour before a thing: Jy het 'n groen boek."
  ],
  "words": [
   [
    "hierdie",
    "this, these",
    "det"
   ],
   [
    "daardie",
    "that, those",
    "det"
   ],
   [
    "kleur",
    "colour",
    "n"
   ],
   [
    "rooi",
    "red",
    "adj"
   ],
   [
    "blou",
    "blue",
    "adj"
   ],
   [
    "groen",
    "green",
    "adj"
   ],
   [
    "geel",
    "yellow",
    "adj"
   ],
   [
    "wit",
    "white",
    "adj"
   ],
   [
    "swart",
    "black",
    "adj"
   ],
   [
    "bruin",
    "brown",
    "adj"
   ],
   [
    "groot",
    "big",
    "adj"
   ],
   [
    "klein",
    "small",
    "adj"
   ],
   [
    "hond",
    "dog",
    "n"
   ],
   [
    "kat",
    "cat",
    "n"
   ]
  ],
  "grammar": {
   "title": "This, that and colours",
   "summary": "Hierdie means this or these and daardie means that or those: Hierdie koffie is koud. (This coffee is cold.)",
   "body": [
    "**Hierdie** points at something near you and **daardie** at something further away: **Hierdie boks is leeg.** (This box is empty.) **Daardie boek is myne.** (That book's mine.)",
    "The same word does for one thing and for many. Compare **hierdie boks** (this box) with **Hierdie pruime is ryp.** (These plums are ripe.) Both words can also stand alone: **Hierdie is my rekenaar.** (This is my computer.)",
    "A colour after **is** never changes: **My hond is wit.** (My dog is white.) **Die bome is groen.** (The trees are green.)",
    "These colour words, and **groot** (big) and **klein** (small), also stay the same before a noun: **Jy het 'n groen boek.** (You have a green book.) **Sy het groot blou oë.** (She has large blue eyes.)"
   ],
   "ex": [
    [
     "Hierdie boks is leeg.",
     "This box is empty."
    ],
    [
     "Daardie boek is myne.",
     "That book's mine."
    ],
    [
     "My hond is wit.",
     "My dog is white."
    ],
    [
     "Die bome is groen.",
     "The trees are green."
    ],
    [
     "Sy het groot blou oë.",
     "She has large blue eyes."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: This coffee is cold.",
     [
      "Hierdie koffie is koud."
     ]
    ],
    [
     "Say in Afrikaans: That book's mine.",
     [
      "Daardie boek is myne."
     ]
    ],
    [
     "Say in Afrikaans: My dog is white.",
     [
      "My hond is wit."
     ]
    ],
    [
     "Say in Afrikaans: The leaves are brown.",
     [
      "Die blare is bruin."
     ]
    ],
    [
     "Say in Afrikaans: I like the colour yellow.",
     [
      "Ek hou van die kleur geel."
     ]
    ],
    [
     "Say in Afrikaans: You (one person, informal) have a green book.",
     [
      "Jy het 'n groen boek."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Watter een is jou sak?",
   "lines": [
    [
     "A",
     "Watter een is jou sak?",
     "Which is your bag?"
    ],
    [
     "B",
     "Hierdie een is myne. Dit is swart.",
     "This one is mine. It is black."
    ],
    [
     "A",
     "En daardie blou sak?",
     "And that blue bag?"
    ],
    [
     "B",
     "Daardie een is Tom se sak.",
     "That one is Tom's bag."
    ],
    [
     "A",
     "Is dit groot of klein?",
     "Is it big or small?"
    ],
    [
     "B",
     "Dit is klein, maar dit is mooi.",
     "It is small, but it is pretty."
    ],
    [
     "A",
     "Ek hou van die kleur.",
     "I like the colour."
    ]
   ],
   "qs": [
    {
     "q": "What colour is B's bag?",
     "a": [
      "black",
      "It is black"
     ]
    },
    {
     "q": "Whose bag is blue?",
     "a": [
      "Tom's",
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "My huis, my kat en my hond",
   "kind": "Story",
   "paras": [
    [
     "Hierdie is my huis. Dit is klein, maar dit is mooi. Die mure is wit.",
     "This is my house. It is small, but it is pretty. The walls are white."
    ],
    [
     "Ek het 'n kat en 'n hond. Die kat is swart en die hond is wit.",
     "I have a cat and a dog. The cat is black and the dog is white."
    ],
    [
     "Daar is 'n groot boom by die huis. Die blare is groen. Die kat slaap onder die boom.",
     "There is a big tree by the house. The leaves are green. The cat sleeps under the tree."
    ]
   ],
   "qs": [
    {
     "q": "What colour are the walls?",
     "a": [
      "white"
     ]
    },
    {
     "q": "Which animal is black?",
     "a": [
      "the cat",
      "cat"
     ]
    },
    {
     "q": "Where does the cat sleep?",
     "a": [
      "under the tree",
      "under a tree"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home, or a home you would like, and an animal in it. Write four to six short sentences with sizes and colours.",
   "sub": "Uses hierdie or daardie, at least two colours and groot or klein.",
   "use": [
    "hierdie",
    "groot",
    "hond"
   ],
   "model": [
    "Hierdie is my huis. Dit is nie groot nie, maar dit is mooi. Die deur is rooi en die mure is wit. Ek het 'n hond. My hond is bruin. Ek hou van my huis.",
    "Short is-sentences with the colour last, and nie ... nie to say what the house is not."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ek is van plan om …: plans and decisions",
  "goal": "Say what you plan, decide, promise or refuse to do.",
  "can": [
   "I can state a plan: Ek beplan om vroeg te wees.",
   "I can report a decision: Sy het besluit om na België te trek.",
   "I can keep om … te away from wil, kan and sal: Ek wil nie swem nie."
  ],
  "words": [
   [
    "beplan",
    "to plan",
    "v"
   ],
   [
    "van plan wees",
    "to intend",
    "phrase"
   ],
   [
    "besluit",
    "to decide",
    "v"
   ],
   [
    "trek",
    "to move (house)",
    "v"
   ],
   [
    "soontoe",
    "there (going there)",
    "adv"
   ],
   [
    "alleen",
    "alone",
    "adv"
   ],
   [
    "vroeg",
    "early",
    "adv"
   ],
   [
    "vanaand",
    "tonight",
    "adv"
   ],
   [
    "aandete",
    "dinner, supper",
    "n"
   ],
   [
    "restaurant",
    "restaurant",
    "n"
   ],
   [
    "drankie",
    "drink (usually alcoholic)",
    "n"
   ],
   [
    "daarna",
    "after that",
    "adv"
   ],
   [
    "tuis",
    "at home",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Plans and promises with om … te",
   "summary": "After beplan, besluit, belowe and van plan wees, what you will do comes in om … te: Ek beplan om vroeg te wees. (I plan on being early.)",
   "body": [
    "English says plan to, decide to, promise to. Afrikaans opens with **om**, and puts **te** and the verb at the end: **Ek beplan om vroeg te wees.** (I plan on being early.)",
    "Everything else stands between **om** and **te**: **Hy het belowe om elke dag te skryf.** (He promised to write every day.) **Sy het besluit om na België te trek.** (She decided to move to Belgium.)",
    "**Van plan wees** means to intend: **Tom is van plan om alleen soontoe te gaan.** (Tom plans to go there alone.) To name where you are going, you can put **toe** after the place: **Het jy besluit om Japan toe te gaan?** (Have you decided to go to Japan?)",
    "**Wil**, **kan**, **sal** and **moet** take the verb with no **om** and no **te**: **Ek wil nie swem nie.** (I don't want to swim.)"
   ],
   "ex": [
    [
     "Ek beplan om vroeg te wees.",
     "I plan on being early."
    ],
    [
     "Tom is van plan om alleen soontoe te gaan.",
     "Tom plans to go there alone."
    ],
    [
     "Sy het besluit om na België te trek.",
     "She decided to move to Belgium."
    ],
    [
     "Hy het belowe om elke dag te skryf.",
     "He promised to write every day."
    ],
    [
     "Het jy besluit om Japan toe te gaan?",
     "Have you decided to go to Japan?"
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I plan on being early. (use beplan)",
     [
      "Ek beplan om vroeg te wees.",
      "Ek beplan om vroeg daar te wees."
     ]
    ],
    [
     "Say in Afrikaans: She decided to move to Belgium.",
     [
      "Sy het besluit om na België te trek.",
      "Sy het besluit om België toe te trek."
     ]
    ],
    [
     "Say in Afrikaans: He promised to write every day.",
     [
      "Hy het belowe om elke dag te skryf."
     ]
    ],
    [
     "Say in Afrikaans: Tom intends to go there alone. (use van plan and soontoe)",
     [
      "Tom is van plan om alleen soontoe te gaan."
     ]
    ],
    [
     "Say in Afrikaans: I don't want to swim.",
     [
      "Ek wil nie swem nie."
     ]
    ]
   ],
   "mistake": [
    "Ek wil om te swem.",
    "Ek wil swem.",
    "wil, like kan, sal and moet, takes the bare verb; om … te follows verbs such as beplan and besluit."
   ]
  },
  "dialogue": {
   "title": "Planne vir vanaand",
   "lines": [
    [
     "A",
     "Wat gaan jy vanaand doen?",
     "What are you going to do tonight?"
    ],
    [
     "B",
     "Ek is van plan om tuis te bly. Ek is moeg.",
     "I intend to stay home. I am tired."
    ],
    [
     "A",
     "Hoekom sluit jy nie by ons aan vir aandete vanaand nie?",
     "Why don't you join us for dinner tonight?"
    ],
    [
     "B",
     "Dankie, maar ek het belowe om my ma te bel.",
     "Thank you, but I promised to call my mum."
    ],
    [
     "A",
     "Beplan jy om saam met ons daarna 'n drankie te kom kry?",
     "Do you plan to join us for a drink afterwards?"
    ],
    [
     "B",
     "Ja, graag! Na watter restaurant gaan julle?",
     "Yes, gladly! Which restaurant are you going to?"
    ],
    [
     "A",
     "Die nuwe een by die stasie.",
     "The new one by the station."
    ],
    [
     "B",
     "Goed. Ek beplan om vroeg te wees.",
     "Good. I plan on being early."
    ]
   ],
   "qs": [
    {
     "q": "What did B promise to do?",
     "a": [
      "call his mum",
      "call her mum",
      "phone mum",
      "call their mum"
     ]
    },
    {
     "q": "Where is the restaurant?",
     "a": [
      "by the station",
      "near the station",
      "at the station"
     ]
    }
   ]
  },
  "text": {
   "title": "'n Nuwe begin",
   "kind": "Story",
   "paras": [
    [
     "Sara is nog jonk. Sy het besluit om na België te trek. Sy is van plan om daar te werk.",
     "Sara is still young. She has decided to move to Belgium. She intends to work there."
    ],
    [
     "Haar ma is hartseer, maar sy verstaan. Sara het belowe om elke dag te skryf.",
     "Her mum is sad, but she understands. Sara has promised to write every day."
    ],
    [
     "Haar broer beplan om haar in die somer te besoek. Hy kan nie wag om haar nuwe huis te sien nie.",
     "Her brother plans to visit her in the summer. He can't wait to see her new house."
    ]
   ],
   "qs": [
    {
     "q": "What does Sara intend to do in Belgium?",
     "a": [
      "work",
      "to work",
      "she intends to work"
     ]
    },
    {
     "q": "What has she promised?",
     "a": [
      "to write every day",
      "write every day"
     ]
    },
    {
     "q": "When does her brother plan to visit?",
     "a": [
      "in the summer",
      "summer"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Briewe en boodskappe: letters and calls",
  "goal": "Write a short letter or message and handle a simple phone call.",
  "can": [
   "I can say who gets something with vir: Ek het vir Mary 'n brief geskryf.",
   "I can say who I write to with aan: Tom skryf selde aan sy ouers.",
   "I can promise to call back: Ek sal gou terugbel."
  ],
  "words": [
   [
    "brief",
    "letter",
    "n"
   ],
   [
    "briewe",
    "letters",
    "n"
   ],
   [
    "skryf",
    "to write",
    "v"
   ],
   [
    "stuur",
    "to send",
    "v"
   ],
   [
    "bel",
    "to phone",
    "v"
   ],
   [
    "terugbel",
    "to call back",
    "v"
   ],
   [
    "boodskap",
    "message",
    "n"
   ],
   [
    "e-pos",
    "email",
    "n"
   ],
   [
    "nommer",
    "number",
    "n"
   ],
   [
    "adres",
    "address",
    "n"
   ],
   [
    "koevert",
    "envelope",
    "n"
   ],
   [
    "ouers",
    "parents",
    "n"
   ],
   [
    "foto",
    "photo",
    "n"
   ],
   [
    "selde",
    "seldom",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Sending and telling: vir and aan",
   "summary": "Vir marks the person who gets something: Stuur vir my geld. (Send me some money.)",
   "body": [
    "Where English says send me or write Mary, Afrikaans very often puts **vir** before the person, and the thing comes after: **Ek het vir Mary 'n brief geskryf.** (I wrote Mary a letter.) **Gee vir my die nommer.** (Give me the number.)",
    "In everyday Afrikaans **vir** can also stand before the person you phone: **Ek dink ek moet eers vir Tom bel.** (I think that I should call Tom first.) It can be left out too: **Moenie haar nou bel nie.** (Don't phone her now.)",
    "With **skryf**, the person you write to can also take **aan**: **Tom skryf selde aan sy ouers.** (Tom seldom writes to his parents.) The question is **Aan wie het jy die brief geskryf?** (To whom did you write the letter?)",
    "**Terugbel** (call back) stays one word at the end after **sal**: **Ek sal gou terugbel.** (I'll call back soon.)"
   ],
   "ex": [
    [
     "Ek het vir Mary 'n brief geskryf.",
     "I wrote Mary a letter."
    ],
    [
     "Gee vir my die nommer.",
     "Give me the number."
    ],
    [
     "Tom skryf selde aan sy ouers.",
     "Tom seldom writes to his parents."
    ],
    [
     "Baie dankie vir jou brief.",
     "Thank you very much for your letter."
    ],
    [
     "Tom stuur vir my dikwels e-pos met grappe.",
     "Tom often emails me jokes."
    ],
    [
     "Ek sal gou terugbel.",
     "I'll call back soon."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: Give me the number. (use vir)",
     [
      "Gee vir my die nommer.",
      "Gee asseblief vir my die nommer."
     ]
    ],
    [
     "Say in Afrikaans: I wrote Mary a letter. (use vir)",
     [
      "Ek het vir Mary 'n brief geskryf."
     ]
    ],
    [
     "Say in Afrikaans: Thank you very much for your letter.",
     [
      "Baie dankie vir jou brief."
     ]
    ],
    [
     "Say in Afrikaans: Does he write letters in English?",
     [
      "Skryf hy briewe in Engels?"
     ]
    ],
    [
     "Say in Afrikaans: Your letter made me happy.",
     [
      "Jou brief het my gelukkig gemaak."
     ]
    ],
    [
     "Say in Afrikaans: I'll call back soon.",
     [
      "Ek sal gou terugbel."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "'n Oproep vir Tom",
   "lines": [
    [
     "A",
     "Hallo, kan ek met Tom praat, asseblief?",
     "Hello, can I speak to Tom, please?"
    ],
    [
     "B",
     "Ek is jammer, hy het sopas gegaan.",
     "I'm sorry, he has just left."
    ],
    [
     "A",
     "Weet jy wanneer hy terugkom?",
     "Do you know when he is coming back?"
    ],
    [
     "B",
     "Nee, maar jy kan vir my 'n boodskap gee.",
     "No, but you can give me a message."
    ],
    [
     "A",
     "Dankie. Sê vir hom dat ek sy brief gekry het.",
     "Thank you. Tell him that I got his letter."
    ],
    [
     "B",
     "Goed. Het hy jou nommer?",
     "All right. Does he have your number?"
    ],
    [
     "A",
     "Ja, hy het my nommer. Ek sal later weer bel.",
     "Yes, he has my number. I'll phone again later."
    ],
    [
     "B",
     "Goed. Totsiens!",
     "All right. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Why can't A speak to Tom?",
     "a": [
      "he has just left",
      "he just left",
      "Tom has left"
     ]
    },
    {
     "q": "What did A receive from Tom?",
     "a": [
      "a letter",
      "his letter"
     ]
    }
   ]
  },
  "text": {
   "title": "'n Brief aan Anna",
   "kind": "Letter",
   "paras": [
    [
     "Hallo Anna! Baie dankie vir jou brief. Jou brief het my gelukkig gemaak.",
     "Hello Anna! Thank you very much for your letter. Your letter made me happy."
    ],
    [
     "Ek woon nou in 'n klein woonstel naby die see. Elke oggend stap ek langs die strand. Ek het 'n foto vir jou geneem.",
     "I now live in a small flat near the sea. Every morning I walk along the beach. I took a photo for you."
    ],
    [
     "My nuwe adres is op die koevert. Skryf asseblief gou vir my, of stuur vir my 'n boodskap. Jou vriend, Paul",
     "My new address is on the envelope. Please write to me soon, or send me a message. Your friend, Paul"
    ]
   ],
   "qs": [
    {
     "q": "Where does Paul live now?",
     "a": [
      "in a small flat near the sea",
      "a flat near the sea",
      "near the sea"
     ]
    },
    {
     "q": "Where is his new address?",
     "a": [
      "on the envelope"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has written to you after a long time. Answer with a short letter: thank them, give one or two pieces of news and ask them to write or phone.",
   "sub": "Thanks the friend, gives news and makes one request with vir my.",
   "use": [
    "brief",
    "foto",
    "nommer"
   ],
   "model": [
    "Hallo Sara! Baie dankie vir jou brief. Ek was baie bly om van jou te hoor. Ek werk nou by 'n skool en ek hou van my werk. Stuur asseblief vir my 'n foto van jou nuwe huis. Het jy my nuwe nommer? Ek sal jou vanaand bel.",
    "Thanks first, then news, then a request with stuur vir my and a promise with sal."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Jy hoef nie, jy behoort: advice",
  "goal": "Tell people what they need not do, what they ought to do and what they should have done.",
  "can": [
   "I can lift an obligation: Mens hoef nie alles te verstaan nie.",
   "I can recommend: Jy behoort self te gaan kyk.",
   "I can say what should have happened: Jy moes die vergadering bygewoon het."
  ],
  "words": [
   [
    "hoef nie",
    "need not, don't have to",
    "v"
   ],
   [
    "behoort",
    "ought to",
    "v"
   ],
   [
    "mag",
    "may, be allowed to",
    "v"
   ],
   [
    "eerder",
    "rather, instead",
    "adv"
   ],
   [
    "aangesien",
    "since, because",
    "conj"
   ],
   [
    "seer keel",
    "sore throat",
    "n"
   ],
   [
    "rook",
    "to smoke",
    "v"
   ],
   [
    "benadeel",
    "to harm",
    "v"
   ],
   [
    "gesondheid",
    "health",
    "n"
   ],
   [
    "vergadering",
    "meeting",
    "n"
   ],
   [
    "bygewoon",
    "attended",
    "v"
   ],
   [
    "sarkasties",
    "sarcastic",
    "adj"
   ],
   [
    "versigtig",
    "careful",
    "adj"
   ],
   [
    "rus",
    "to rest",
    "v"
   ]
  ],
  "grammar": {
   "title": "Need not, ought to, should have",
   "summary": "Hoef nie … te … nie removes an obligation and behoort te gives advice: Jy behoort self te gaan kyk. (You should go and have a look yourself.)",
   "body": [
    "To say that something is not necessary, use **hoef nie … te … nie**: **Jy hoef nie sarkasties te wees nie.** (You don't have to be sarcastic.) **Mens hoef nie alles te verstaan nie.** (You don't have to understand everything.)",
    "**Behoort te** recommends: **Jy behoort self te gaan kyk.** (You should go and have a look yourself.) It is less of an order than **Jy moet versigtig wees.** (You must be careful.)",
    "**Moet eerder** proposes a better choice: **Aangesien jy 'n seer keel en koors het moet jy eerder in die bed bly.** (Since you have a sore throat and a fever, you should probably stay in bed.)",
    "**Mag** gives permission: **Jy mag my nuwe motor gebruik.** (You may use my new car.)",
    "For something that should have happened but did not, use **moes** with the participle and **het** at the end: **Jy moes die vergadering bygewoon het.** (You should have attended the meeting.)"
   ],
   "ex": [
    [
     "Mens hoef nie alles te verstaan nie.",
     "You don't have to understand everything."
    ],
    [
     "Jy hoef nie sarkasties te wees nie.",
     "You don't have to be sarcastic."
    ],
    [
     "Jy behoort self te gaan kyk.",
     "You should go and have a look yourself."
    ],
    [
     "Aangesien jy 'n seer keel en koors het moet jy eerder in die bed bly.",
     "Since you have a sore throat and a fever, you should probably stay in bed."
    ],
    [
     "Jy moes die vergadering bygewoon het.",
     "You should have attended the meeting."
    ],
    [
     "Jy mag my nuwe motor gebruik.",
     "You may use my new car."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: You don't have to be sarcastic. (use hoef)",
     [
      "Jy hoef nie sarkasties te wees nie."
     ]
    ],
    [
     "Say in Afrikaans: One doesn't have to understand everything. (start with Mens)",
     [
      "Mens hoef nie alles te verstaan nie."
     ]
    ],
    [
     "Say in Afrikaans: You ought to go and have a look yourself. (use behoort)",
     [
      "Jy behoort self te gaan kyk."
     ]
    ],
    [
     "Say in Afrikaans: You should have attended the meeting.",
     [
      "Jy moes die vergadering bygewoon het."
     ]
    ],
    [
     "Say in Afrikaans: You may use my new car.",
     [
      "Jy mag my nuwe motor gebruik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bly eerder in die bed",
   "lines": [
    [
     "A",
     "Ek het koors en 'n seer keel.",
     "I have a fever and a sore throat."
    ],
    [
     "B",
     "Dan behoort jy in die bed te bly.",
     "Then you ought to stay in bed."
    ],
    [
     "A",
     "Maar daar is vandag 'n vergadering.",
     "But there is a meeting today."
    ],
    [
     "B",
     "Jy hoef dit nie by te woon nie. Jou baas sal verstaan.",
     "You don't have to attend it. Your boss will understand."
    ],
    [
     "A",
     "Mag ek ten minste rook?",
     "May I at least smoke?"
    ],
    [
     "B",
     "Nee! Rook benadeel ons gesondheid.",
     "No! Smoking affects our health."
    ],
    [
     "A",
     "Jy is reg. Ek moes gister al gerus het.",
     "You're right. I should already have rested yesterday."
    ],
    [
     "B",
     "Drink baie water en probeer om te slaap.",
     "Drink a lot of water and try to sleep."
    ]
   ],
   "qs": [
    {
     "q": "What does A not have to attend?",
     "a": [
      "the meeting",
      "a meeting"
     ]
    },
    {
     "q": "What should A have done yesterday?",
     "a": [
      "rested",
      "rest"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend who works too hard has asked for your advice. Write 80 to 100 words: what the friend need not do, what the friend ought to do, and what should have happened earlier.",
   "sub": "Uses hoef nie … te … nie, behoort te and one moes … het.",
   "use": [
    "behoort",
    "eerder",
    "gesondheid"
   ],
   "model": [
    "Ek bekommer my oor jou gesondheid. Jy werk elke dag tot laat, en jy slaap te min. Jy hoef nie alles alleen te doen nie. Jy moes al lank gelede vir jou baas gesê het dat jy moeg is. Jy behoort môre met hom te praat, en jy behoort vanaand vroeg te gaan slaap. Jy hoef ook nie elke naweek te werk nie. As hy nie wil luister nie, moet jy eerder 'n ander werk soek. Bel my as jy hulp nodig het.",
    "Moves from concern to advice, using hoef nie, moes … het, behoort te and moet eerder once each."
   ]
  }
 },
 {
  "level": "B2",
  "title": "As gevolg van, veroorsaak, lei tot: cause and effect",
  "goal": "Explain what caused something and what followed from it.",
  "can": [
   "I can name a cause with as gevolg van, weens or vanweë.",
   "I can say what something causes or leads to: veroorsaak, lei tot.",
   "I can give a known reason with aangesien and the verb at the end."
  ],
  "words": [
   [
    "as gevolg van",
    "because of, as a result of",
    "prep"
   ],
   [
    "vanweë",
    "owing to",
    "prep"
   ],
   [
    "weens",
    "due to",
    "prep"
   ],
   [
    "veroorsaak",
    "to cause",
    "v"
   ],
   [
    "lei tot",
    "to lead to",
    "v"
   ],
   [
    "oorsaak",
    "cause",
    "n"
   ],
   [
    "rede",
    "reason",
    "n"
   ],
   [
    "sukses",
    "success",
    "n"
   ],
   [
    "ongelukke",
    "accidents",
    "n"
   ],
   [
    "botsing",
    "collision",
    "n"
   ],
   [
    "ontploffing",
    "explosion",
    "n"
   ],
   [
    "gladde",
    "slippery, smooth (before a noun)",
    "adj"
   ],
   [
    "sypaadjies",
    "pavements",
    "n"
   ],
   [
    "noodwendig",
    "necessarily",
    "adv"
   ],
   [
    "strokiesprente",
    "comics",
    "n"
   ],
   [
    "mees algemene",
    "most common",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across the sentence",
   "summary": "As gevolg van comes before a noun, veroorsaak and lei tot are verbs: Studente lees nie baie boeke nie as gevolg van TV en strokiesprente. (Students don't read many books because of TV and comics.)",
   "body": [
    "**As gevolg van** is followed by a thing, not by a clause: **Studente lees nie baie boeke nie as gevolg van TV en strokiesprente.** (Students don't read many books because of TV and comics.) **Weens** and **vanweë** work the same way and are more at home in news and reports: **vanweë die effek** (because of the effect).",
    "When the reason is a whole clause, use **omdat**, or **aangesien** (since) when the listener already knows it. The verb of the reason clause goes to the end: **Aangesien jy 'n seer keel en koors het moet jy eerder in die bed bly.** (Since you have a sore throat and a fever, you should probably stay in bed.)",
    "**Veroorsaak** (cause) begins with **ver-**, so its participle has no **ge-**: **Wetenskaplikes sê dat die ontploffing wat deur die botsing veroorsaak is, massief was.** (Scientists say the explosion caused by the collision was massive.)",
    "**Lei tot** (lead to) has the participle **gelei**, and **tot** stands before the result: **Byvoorbeeld, 'n mens mag sê dat die motorkar noodwendig tot die ontwikkeling van paaie gelei het.** (For example, one might say that the motor car necessarily leads to the development of roads.)",
    "As nouns use **oorsaak van** (cause of) and **rede vir** (reason for): **Ons dink die rede vir sy sukses was harde werk.** (We think the reason for his success was hard work.)"
   ],
   "ex": [
    [
     "Studente lees nie baie boeke nie as gevolg van TV en strokiesprente.",
     "Students don't read many books because of TV and comics."
    ],
    [
     "Die mees algemene oorsaak van ongelukke in die winter is gladde paaie, sypaadjies en veral trappe.",
     "The most common cause of accidents in winter is slippery roads, pavements and especially steps."
    ],
    [
     "Wetenskaplikes sê dat die ontploffing wat deur die botsing veroorsaak is, massief was.",
     "Scientists say the explosion caused by the collision was massive."
    ],
    [
     "Byvoorbeeld, 'n mens mag sê dat die motorkar noodwendig tot die ontwikkeling van paaie gelei het.",
     "For example, one might say that the motor car necessarily led to the development of roads."
    ],
    [
     "Ons dink die rede vir sy sukses was harde werk.",
     "We think the reason for his success was hard work."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: Students don't read many books because of TV and comics.",
     [
      "Studente lees nie baie boeke nie as gevolg van TV en strokiesprente."
     ]
    ],
    [
     "Say in Afrikaans: We think the reason for his success was hard work.",
     [
      "Ons dink die rede vir sy sukses was harde werk."
     ]
    ],
    [
     "Complete with one word: Wetenskaplikes sê dat die ontploffing wat deur die botsing … is, massief was. (caused)",
     [
      "veroorsaak"
     ]
    ],
    [
     "Give the participle: lei tot → Die motorkar het tot die ontwikkeling van paaie … . (led)",
     [
      "gelei"
     ]
    ],
    [
     "Complete with one word: … jy 'n seer keel en koors het, moet jy eerder in die bed bly. (since; begins with a-)",
     [
      "Aangesien"
     ]
    ]
   ],
   "mistake": [
    "Die reën het baie probleme geveroorsaak.",
    "Die reën het baie probleme veroorsaak.",
    "Verbs that begin with an unstressed ver- take no ge- in the participle."
   ]
  },
  "dialogue": {
   "title": "Hoekom is jy so laat?",
   "lines": [
    [
     "A",
     "Hoekom is jy so laat?",
     "Why are you so late?"
    ],
    [
     "B",
     "Daar was 'n botsing naby die stasie.",
     "There was a collision near the station."
    ],
    [
     "A",
     "Wat was die oorsaak?",
     "What was the cause?"
    ],
    [
     "B",
     "Die polisie sê die pad was nat as gevolg van die reën.",
     "The police say the road was wet because of the rain."
    ],
    [
     "A",
     "Is iemand beseer?",
     "Is anyone injured?"
    ],
    [
     "B",
     "Nee, maar dit het groot probleme vir die busse veroorsaak.",
     "No, but it caused big problems for the buses."
    ],
    [
     "A",
     "Dan verstaan ek. Aangesien jy nou hier is, kan ons begin.",
     "Then I understand. Since you are here now, we can begin."
    ]
   ],
   "qs": [
    {
     "q": "Why was the road wet?",
     "a": [
      "because of the rain",
      "rain",
      "the rain"
     ]
    },
    {
     "q": "What had problems because of the collision?",
     "a": [
      "the buses",
      "buses"
     ]
    }
   ]
  },
  "text": {
   "title": "Die winter en die paaie",
   "kind": "Article",
   "paras": [
    [
     "Die mees algemene oorsaak van ongelukke in die winter is gladde paaie, sypaadjies en veral trappe. Baie mense stap of ry dan net so vinnig soos in die somer.",
     "The most common cause of accidents in winter is slippery roads, pavements and especially steps. Many people then walk or drive just as fast as in summer."
    ],
    [
     "As gevolg van die sneeu kan 'n motor nie vinnig stop nie. Een klein fout kan 'n groot botsing veroorsaak.",
     "Because of the snow a car cannot stop quickly. One small mistake can cause a big collision."
    ],
    [
     "Slegte weer lei egter nie noodwendig tot ongelukke nie. Mense wat stadig ry en versigtig is, kom gewoonlik veilig by die huis.",
     "Bad weather does not necessarily lead to accidents, however. People who drive slowly and are careful usually get home safely."
    ]
   ],
   "qs": [
    {
     "q": "Besides roads and pavements, what is especially dangerous in winter?",
     "a": [
      "steps",
      "stairs"
     ]
    },
    {
     "q": "Why can a car not stop quickly?",
     "a": [
      "because of the snow",
      "snow",
      "the snow"
     ]
    },
    {
     "q": "Does bad weather always lead to accidents, according to the text?",
     "a": [
      "no",
      "not necessarily"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Eers, daarna, uiteindelik: describing a process",
  "goal": "Explain step by step how something is done or made.",
  "can": [
   "I can order steps with eers or eerstens, daarna and uiteindelik.",
   "I can describe a step without naming the doer: moet afgeskakel word.",
   "I can reduce a procedure to one step: Al wat jy moet doen, is om …"
  ],
  "words": [
   [
    "eerstens",
    "firstly",
    "adv"
   ],
   [
    "uiteindelik",
    "eventually, finally",
    "adv"
   ],
   [
    "gewoonlik",
    "usually",
    "adv"
   ],
   [
    "knoppie",
    "button",
    "n"
   ],
   [
    "skakelaar",
    "switch",
    "n"
   ],
   [
    "afgeskakel",
    "switched off",
    "v"
   ],
   [
    "kabel",
    "cable",
    "n"
   ],
   [
    "ontkoppel",
    "disconnect(ed)",
    "v"
   ],
   [
    "ketel",
    "kettle",
    "n"
   ],
   [
    "vol",
    "full",
    "adj"
   ],
   [
    "goedere",
    "goods",
    "n"
   ],
   [
    "voordeur",
    "front door",
    "n"
   ],
   [
    "afgelewer",
    "delivered",
    "v"
   ],
   [
    "spookasem",
    "candyfloss",
    "n"
   ],
   [
    "pretparke",
    "funfairs",
    "n"
   ],
   [
    "suiker",
    "sugar",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing a process step by step",
   "summary": "Eers opens a procedure and moet … word gives a step without a doer: Jy moet eers die ketel vol water maak. (First you have to fill the kettle with water.)",
   "body": [
    "**Eers** (first) usually stands after the verb: **Wil jy tee maak? Jy moet eers die ketel vol water maak.** (Do you want to make tea? First you have to fill the kettle with water.)",
    "In written instructions, **eerstens** can open the sentence. The verb then comes straight after it: **Eerstens moet die skakelaar vir die armatuur afgeskakel word of die kabel ontkoppel word.** (First, the switch for the light fixture needs to be turned off or the cable disconnected.)",
    "To say what is generally done, use **word** and a participle: **Spookasem word gewoonlik verkoop en gemaak in pretparke.** (Candyfloss is usually sold and made at funfairs.) With a second helping verb, **word** goes to the end: **Die goedere sal by die voordeur afgelewer word.** (The goods will be delivered to the front door.)",
    "To show that something is easy, begin with **al wat jy moet doen**: **Al wat jy moet doen om 'n foto te neem, is om hierdie knoppie te druk.** (All you have to do is push this button to take a picture.)",
    "**Uiteindelik** closes the chain, again with the verb straight after it: **Uiteindelik het hy sy plan uitgevoer.** (Finally, he carried out his plan.)"
   ],
   "ex": [
    [
     "Wil jy tee maak? Jy moet eers die ketel vol water maak.",
     "Do you want to make tea? First you have to fill the kettle with water."
    ],
    [
     "Eerstens moet die skakelaar vir die armatuur afgeskakel word of die kabel ontkoppel word.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Spookasem word gewoonlik verkoop en gemaak in pretparke.",
     "Candyfloss is usually sold and made at funfairs."
    ],
    [
     "Al wat jy moet doen om 'n foto te neem, is om hierdie knoppie te druk.",
     "All you have to do is push this button to take a picture."
    ],
    [
     "Die goedere sal by die voordeur afgelewer word.",
     "The goods will be delivered to the front door."
    ],
    [
     "Uiteindelik het hy sy plan uitgevoer.",
     "Finally, he carried out his plan."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: The goods will be delivered to the front door.",
     [
      "Die goedere sal by die voordeur afgelewer word."
     ]
    ],
    [
     "Say in Afrikaans: Finally, he carried out his plan. (begin with Uiteindelik)",
     [
      "Uiteindelik het hy sy plan uitgevoer."
     ]
    ],
    [
     "Say in Afrikaans: All you have to do to take a picture is to push this button.",
     [
      "Al wat jy moet doen om 'n foto te neem, is om hierdie knoppie te druk."
     ]
    ],
    [
     "Say in Afrikaans: Candyfloss is usually sold and made at funfairs.",
     [
      "Spookasem word gewoonlik verkoop en gemaak in pretparke."
     ]
    ],
    [
     "Complete with one word: Jy moet … die ketel vol water maak. (first)",
     [
      "eers"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Die nuwe masjien",
   "lines": [
    [
     "A",
     "Weet jy hoe hierdie masjien werk?",
     "Do you know how this machine works?"
    ],
    [
     "B",
     "Ja, dit is maklik. Eers moet dit aangeskakel word.",
     "Yes, it's easy. First it has to be switched on."
    ],
    [
     "A",
     "En daarna?",
     "And after that?"
    ],
    [
     "B",
     "Daarna moet jy 'n bietjie water in die masjien gooi.",
     "After that you have to pour a little water into the machine."
    ],
    [
     "A",
     "Moet ek nou op hierdie knoppie druk?",
     "Do I have to press this button now?"
    ],
    [
     "B",
     "Ja, en dan word die koffie gemaak.",
     "Yes, and then the coffee is made."
    ],
    [
     "A",
     "Voeg jy nie suiker by nie?",
     "Don't you add some sugar?"
    ],
    [
     "B",
     "Nee, ek drink my koffie sonder suiker.",
     "No, I drink my coffee without sugar."
    ]
   ],
   "qs": [
    {
     "q": "What is the first step?",
     "a": [
      "switch it on",
      "switch on the machine",
      "switching it on",
      "turn it on"
     ]
    },
    {
     "q": "How does B drink coffee?",
     "a": [
      "without sugar",
      "no sugar"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain in 80 to 120 words how to make a drink or use a machine you know well. Give the steps in order for someone who has never done it.",
   "sub": "Orders at least three steps and includes one step with word and a participle.",
   "use": [
    "ketel",
    "uiteindelik",
    "suiker"
   ],
   "model": [
    "Wil jy tee maak? Jy moet eers die ketel vol water maak. Daarna word die ketel aangeskakel. Sit intussen 'n teesakkie in 'n koppie. Wanneer die water kook, word dit in die koppie gegooi. Wees versigtig, want die water is baie warm. Laat die tee dan 'n paar minute staan en haal die teesakkie uit. As jy wil, kan jy melk en suiker in die koppie gooi. Uiteindelik is die tee gereed, en al wat jy nog moet doen, is om dit te drink.",
    "Time words such as eers, daarna and dan keep the steps in order; word and a participle keep the focus on the tea."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dit is ek wat …: emphasis and focus",
  "goal": "Put the weight of a sentence on the person, thing or fact that matters.",
  "can": [
   "I can single out a person: Dit is ek wat verantwoordelik is.",
   "I can open with a wat-clause: Wat Tom gesê het is 'n leuen.",
   "I can narrow or stretch a claim with slegs, veral and selfs."
  ],
  "words": [
   [
    "verantwoordelik",
    "responsible",
    "adj"
   ],
   [
    "ongeluk",
    "accident",
    "n"
   ],
   [
    "al wat",
    "all that",
    "phrase"
   ],
   [
    "opdaag",
    "to turn up",
    "v"
   ],
   [
    "polisie",
    "police",
    "n"
   ],
   [
    "leuen",
    "lie",
    "n"
   ],
   [
    "gelieg",
    "lied",
    "v"
   ],
   [
    "selfs",
    "even",
    "adv"
   ],
   [
    "slegs",
    "only",
    "adv"
   ],
   [
    "veral",
    "especially",
    "adv"
   ],
   [
    "klinkers",
    "vowels",
    "n"
   ],
   [
    "studie",
    "study",
    "n"
   ],
   [
    "siektes",
    "diseases",
    "n"
   ],
   [
    "gebak",
    "baked",
    "v"
   ]
  ],
  "grammar": {
   "title": "Focus with dit is … wat, al wat and selfs",
   "summary": "Dit is … wat singles out one person or thing: Dit is ek wat verantwoordelik is vir die ongeluk. (I'm the one responsible for the accident.)",
   "body": [
    "**Dit is … wat** puts one person or thing in the spotlight, and the verb of the **wat** clause moves back: **Dit is ek wat verantwoordelik is vir die ongeluk.** (I'm the one responsible for the accident.) The pronoun stays **ek**, not my.",
    "A clause with **wat** can be the topic of the whole sentence: **Wat Tom gesê het is 'n leuen.** (What Tom said was a lie.) If it is the object, the main verb comes straight after it: **Wat ons weet oor gesondheid het ons deur die studie van siektes geleer.** (What we know of health we have learned from the study of disease.)",
    "**Al wat** means all that: **Al wat ons kan doen is wag vir die polisie om op te daag.** (All we can do is wait for the police to arrive.)",
    "**Selfs** (even), **slegs** (only) and **veral** (especially) stand directly before the words they highlight: **Selfs Tom het gelieg.** (Even Tom lied.) **Veral die klinkers verander.** (In particular, the vowels change.)",
    "**Self**, without -s, means personally and follows the person: **Hierdie is koeke wat sy self gebak het.** (These are cakes that she baked herself.)"
   ],
   "ex": [
    [
     "Dit is ek wat verantwoordelik is vir die ongeluk.",
     "I'm the one responsible for the accident."
    ],
    [
     "Wat Tom gesê het is 'n leuen.",
     "What Tom said was a lie."
    ],
    [
     "Al wat ons kan doen is wag vir die polisie om op te daag.",
     "All we can do is wait for the police to arrive."
    ],
    [
     "Selfs Tom het gelieg.",
     "Even Tom lied."
    ],
    [
     "Ek het hulle slegs twee keer gesien.",
     "I've only seen them twice."
    ],
    [
     "Hierdie is koeke wat sy self gebak het.",
     "These are cakes that she baked herself."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I'm the one responsible for the accident. (begin with Dit is)",
     [
      "Dit is ek wat verantwoordelik is vir die ongeluk.",
      "Dit is ek wat vir die ongeluk verantwoordelik is."
     ]
    ],
    [
     "Say in Afrikaans: Even Tom lied.",
     [
      "Selfs Tom het gelieg."
     ]
    ],
    [
     "Say in Afrikaans: What Tom said is a lie.",
     [
      "Wat Tom gesê het is 'n leuen.",
      "Wat Tom gesê het, is 'n leuen."
     ]
    ],
    [
     "Say in Afrikaans: I've only seen them twice. (use slegs)",
     [
      "Ek het hulle slegs twee keer gesien."
     ]
    ],
    [
     "Say in Afrikaans: In particular, the vowels change. (begin with Veral)",
     [
      "Veral die klinkers verander."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na die ongeluk",
   "lines": [
    [
     "A",
     "Was dit Tom wat die motor bestuur het?",
     "Was it Tom who was driving the car?"
    ],
    [
     "B",
     "Nee. Dit is ek wat verantwoordelik is vir die ongeluk.",
     "No. I'm the one responsible for the accident."
    ],
    [
     "A",
     "Maar Tom sê dit was hy.",
     "But Tom says it was him."
    ],
    [
     "B",
     "Wat Tom gesê het is 'n leuen. Hy wou my net help.",
     "What Tom said is a lie. He only wanted to help me."
    ],
    [
     "A",
     "Het jy al die polisie gebel?",
     "Have you called the police yet?"
    ],
    [
     "B",
     "Ja. Al wat ons kan doen is wag vir die polisie om op te daag.",
     "Yes. All we can do is wait for the police to arrive."
    ],
    [
     "A",
     "Ek is net bly dat jy nie beseer is nie.",
     "I'm just glad that you aren't injured."
    ]
   ],
   "qs": [
    {
     "q": "Who was driving the car?",
     "a": [
      "B",
      "B was"
     ]
    },
    {
     "q": "Why did Tom lie?",
     "a": [
      "to help B",
      "he wanted to help B",
      "he wanted to help"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Vryheid, waarheid, verduideliking: abstract nouns",
  "goal": "Turn qualities and actions into nouns and use them in an argument.",
  "can": [
   "I can build and recognise nouns in -heid: vry, vryheid.",
   "I can recognise nouns in -ing: verduidelik, verduideliking.",
   "I can make an action the subject: Om te deel is belangrik."
  ],
  "words": [
   [
    "vryheid",
    "freedom",
    "n"
   ],
   [
    "waarheid",
    "truth",
    "n"
   ],
   [
    "veiligheid",
    "safety",
    "n"
   ],
   [
    "werklikheid",
    "reality",
    "n"
   ],
   [
    "onafhanklikheid",
    "independence",
    "n"
   ],
   [
    "vaardigheid",
    "skill",
    "n"
   ],
   [
    "geleentheid",
    "opportunity, occasion",
    "n"
   ],
   [
    "besienswaardigheid",
    "sight, place of interest",
    "n"
   ],
   [
    "verduideliking",
    "explanation",
    "n"
   ],
   [
    "ontdekking",
    "discovery",
    "n"
   ],
   [
    "keuse",
    "choice",
    "n"
   ],
   [
    "kosbaarste",
    "most precious",
    "adj"
   ],
   [
    "bekommer",
    "to worry",
    "v"
   ],
   [
    "aanleer",
    "to acquire, to learn",
    "v"
   ],
   [
    "geskiedenis",
    "history",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nouns in -heid and -ing",
   "summary": "Add -heid to a quality to get its noun: vry (free) becomes vryheid: Die kosbaarste goed is vryheid. (The most precious good is freedom.)",
   "body": [
    "**-heid** turns an adjective into a noun for the quality: **vry** (free), **vryheid**; **waar** (true), **waarheid**; **veilig** (safe), **veiligheid**. Example: **Ek bekommer my oor sy veiligheid.** (I'm anxious about his safety.)",
    "The plural of **-heid** is **-hede**. Compare **Die Eiffeltoring is 'n besienswaardigheid.** (The Eiffel Tower is a tourist attraction.) with **Wat is die belangrikste besienswaardighede?** (What are the main attractions?)",
    "**-ing** makes a noun from a verb: **verduidelik** (explain), **verduideliking** (explanation). Some verbs have a noun without it: the noun of **besluit** (decide) is also **besluit**, and you take one: **Ons het nog nie 'n besluit geneem nie.** (We haven't made a decision yet.)",
    "A whole action can be the subject with **om te**: **Om te deel is belangrik.** (Sharing is important.)"
   ],
   "ex": [
    [
     "Die kosbaarste goed is vryheid.",
     "The most precious good is freedom."
    ],
    [
     "Ek bekommer my oor sy veiligheid.",
     "I'm anxious about his safety."
    ],
    [
     "Ek wonder wat hy in werklikheid dink.",
     "I wonder what he actually thinks."
    ],
    [
     "Ons het nog nie 'n besluit geneem nie.",
     "We haven't made a decision yet."
    ],
    [
     "Om te deel is belangrik.",
     "Sharing is important."
    ],
    [
     "Luxemburg het 'n lang geskiedenis, maar die land se onafhanklikheid dateer vanaf 1839.",
     "Luxembourg has a long history but its independence dates from 1839."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: The most precious good is freedom.",
     [
      "Die kosbaarste goed is vryheid."
     ]
    ],
    [
     "Say in Afrikaans: I'm anxious about his safety.",
     [
      "Ek bekommer my oor sy veiligheid."
     ]
    ],
    [
     "Say in Afrikaans: We haven't made a decision yet.",
     [
      "Ons het nog nie 'n besluit geneem nie."
     ]
    ],
    [
     "Say in Afrikaans: Sharing is important.",
     [
      "Om te deel is belangrik."
     ]
    ],
    [
     "Say in Afrikaans: What are the most important places of interest?",
     [
      "Wat is die belangrikste besienswaardighede?"
     ]
    ],
    [
     "Say in Afrikaans: You (one person, informal) always have a choice.",
     [
      "Jy het altyd 'n keuse."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "'n Moeilike keuse",
   "lines": [
    [
     "A",
     "Het jy al 'n besluit geneem oor die werk in Kanada?",
     "Have you made a decision yet about the job in Canada?"
    ],
    [
     "B",
     "Nee, nog nie. Dit is 'n goeie geleentheid, maar dit is ver.",
     "No, not yet. It's a good opportunity, but it's far."
    ],
    [
     "A",
     "Jy het altyd 'n keuse.",
     "You always have a choice."
    ],
    [
     "B",
     "Ja, maar vryheid is nie altyd maklik nie.",
     "Yes, but freedom isn't always easy."
    ],
    [
     "A",
     "Wat dink jou ouers in werklikheid?",
     "What do your parents actually think?"
    ],
    [
     "B",
     "Hulle bekommer hulle oor my veiligheid.",
     "They worry about my safety."
    ],
    [
     "A",
     "Vertel hulle die waarheid: jy wil gaan.",
     "Tell them the truth: you want to go."
    ]
   ],
   "qs": [
    {
     "q": "Where is the job?",
     "a": [
      "in Canada",
      "Canada"
     ]
    },
    {
     "q": "What do the parents worry about?",
     "a": [
      "safety",
      "B's safety"
     ]
    }
   ]
  },
  "text": {
   "title": "'n Nuwe vaardigheid",
   "kind": "Opinion",
   "paras": [
    [
     "Om 'n nuwe taal aan te leer is meer as 'n vaardigheid. Dit is 'n geleentheid om ander mense te verstaan.",
     "Learning a new language is more than a skill. It is an opportunity to understand other people."
    ],
    [
     "Baie mense sê dat hulle geen tyd het nie. In werklikheid is dit dikwels 'n keuse. Selfs tien minute per dag help.",
     "Many people say that they have no time. In reality it is often a choice. Even ten minutes a day helps."
    ],
    [
     "Elke nuwe woord is 'n klein ontdekking. Mens hoef nie op die eerste dag alles te verstaan nie, en 'n fout is nie die einde van die wêreld nie.",
     "Every new word is a small discovery. You don't have to understand everything on the first day, and a mistake is not the end of the world."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, lack of time is often really what?",
     "a": [
      "a choice",
      "choice"
     ]
    },
    {
     "q": "How much time a day already helps?",
     "a": [
      "ten minutes",
      "10 minutes"
     ]
    },
    {
     "q": "What is every new word?",
     "a": [
      "a small discovery",
      "a discovery"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ek hou daarvan om …: pointing ahead with daar-",
  "goal": "Link a verb and its preposition to a whole clause, and refer back neatly with daar- and hier-.",
  "can": [
   "I can announce a clause: Ons stel daarin belang om …",
   "I can keep the preposition of the verb: daarop aandring, daaraan herinner.",
   "I can refer back with daarmee and daarvan."
  ],
  "words": [
   [
    "daarvan",
    "of it, about it",
    "adv"
   ],
   [
    "daarin",
    "in it",
    "adv"
   ],
   [
    "daarop",
    "on it",
    "adv"
   ],
   [
    "daaraan",
    "of it, to it",
    "adv"
   ],
   [
    "daarmee",
    "with it, by that",
    "adv"
   ],
   [
    "hiervan",
    "of this",
    "adv"
   ],
   [
    "aangedring",
    "insisted",
    "v"
   ],
   [
    "herinner",
    "to remind",
    "v"
   ],
   [
    "wekker",
    "alarm clock",
    "n"
   ],
   [
    "gebruike",
    "customs",
    "n"
   ],
   [
    "streke",
    "regions",
    "n"
   ],
   [
    "observeer",
    "to observe",
    "v"
   ],
   [
    "arbeiders",
    "workers",
    "n"
   ],
   [
    "eienaar",
    "owner",
    "n"
   ],
   [
    "platteland",
    "countryside",
    "n"
   ],
   [
    "bedoel",
    "to mean",
    "v"
   ]
  ],
  "grammar": {
   "title": "Daarvan, daarin, daarop before a clause",
   "summary": "A verb that needs a preposition takes daar- plus that preposition before an om … te clause: Ek hou daarvan om vleis te eet. (I like to eat meat.)",
   "body": [
    "**Hou van** can take a simple object: **Ek hou van reën.** (I really love rain.) When the thing liked is an action, **daarvan** announces it and **om … te** follows: **Ek hou daarvan om vleis te eet.** (I like to eat meat.)",
    "Each verb keeps its own preposition. **Belang stel in** gives **daarin**: **Ons stel daarin belang om die gebruike van verskillende streke te observeer.** (We're interested in observing the customs of different regions.) With **op** you get **daarop**: **Die arbeiders het daarop aangedring om met die eienaar te praat.** (The workers insisted on talking with the owner.)",
    "The person comes before the **daar-** word: **Tom het my daaraan herinner om my wekker te stel.** (Tom reminded me to set my alarm clock.)",
    "The same words also refer back to something already said. **Met** changes to **-mee**: **Ek wonder wat Tom daarmee bedoel het.** (I wonder what Tom meant by that.) For something close at hand use **hier-**: **Het enigiemand 'n foto hiervan?** (Does anyone have a picture of this?)"
   ],
   "ex": [
    [
     "Ons stel daarin belang om die gebruike van verskillende streke te observeer.",
     "We're interested in observing the customs of different regions."
    ],
    [
     "Die arbeiders het daarop aangedring om met die eienaar te praat.",
     "The workers insisted on talking with the owner."
    ],
    [
     "Tom het my daaraan herinner om my wekker te stel.",
     "Tom reminded me to set my alarm clock."
    ],
    [
     "Ek hou nie daarvan om in die platteland te woon nie.",
     "I don't like living in the country."
    ],
    [
     "Ek wonder wat Tom daarmee bedoel het.",
     "I wonder what Tom meant by that."
    ],
    [
     "Het enigiemand 'n foto hiervan?",
     "Does anyone have a picture of this?"
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: Tom reminded me to set my alarm clock.",
     [
      "Tom het my daaraan herinner om my wekker te stel."
     ]
    ],
    [
     "Say in Afrikaans: I wonder what Tom meant by that.",
     [
      "Ek wonder wat Tom daarmee bedoel het."
     ]
    ],
    [
     "Say in Afrikaans: The workers insisted on talking with the owner.",
     [
      "Die arbeiders het daarop aangedring om met die eienaar te praat."
     ]
    ],
    [
     "Say in Afrikaans: Does anyone have a picture of this?",
     [
      "Het enigiemand 'n foto hiervan?"
     ]
    ],
    [
     "Complete with one word: Ek hou nie … om in die platteland te woon nie.",
     [
      "daarvan"
     ]
    ],
    [
     "Complete with one word: Ons stel … belang om die gebruike van verskillende streke te observeer.",
     [
      "daarin"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "'n Artikel oor die platteland",
   "lines": [
    [
     "A",
     "Ek wil 'n artikel oor die platteland skryf.",
     "I want to write an article about the countryside."
    ],
    [
     "B",
     "Hoekom? Jy hou nie daarvan om daar te woon nie.",
     "Why? You don't like living there."
    ],
    [
     "A",
     "Nee, maar ek stel daarin belang om die gebruike van verskillende streke te verstaan.",
     "No, but I'm interested in understanding the customs of different regions."
    ],
    [
     "B",
     "Het jy al met die mense gepraat?",
     "Have you talked to the people yet?"
    ],
    [
     "A",
     "Ja. Die eienaar van 'n plaas het daarop aangedring om my alles te vertel.",
     "Yes. The owner of a farm insisted on telling me everything."
    ],
    [
     "B",
     "Moenie vergeet om foto's te neem nie.",
     "Don't forget to take photos."
    ],
    [
     "A",
     "Dankie dat jy my daaraan herinner.",
     "Thank you for reminding me of that."
    ]
   ],
   "qs": [
    {
     "q": "What is A interested in understanding?",
     "a": [
      "the customs of different regions",
      "customs",
      "regional customs"
     ]
    },
    {
     "q": "Who insisted on telling A everything?",
     "a": [
      "the owner of a farm",
      "a farm owner",
      "the farm owner"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Waarin, waaroor, waaruit: precise relative clauses",
  "goal": "Pack definitions and background into one sentence with waar- relatives.",
  "can": [
   "I can relate with a preposition: die tydskrif waaroor ek gepraat het.",
   "I can define a thing: 'n spel waarin …",
   "I can use wie after a preposition for people: Met wie het jy gepraat?"
  ],
  "words": [
   [
    "waarin",
    "in which",
    "adv"
   ],
   [
    "waaroor",
    "about which",
    "adv"
   ],
   [
    "waarna",
    "for which, to which",
    "adv"
   ],
   [
    "waaruit",
    "out of which",
    "adv"
   ],
   [
    "waarmee",
    "with which",
    "adv"
   ],
   [
    "waarvan",
    "of which, whose",
    "adv"
   ],
   [
    "waardeur",
    "through which",
    "adv"
   ],
   [
    "tydskrif",
    "magazine",
    "n"
   ],
   [
    "spelers",
    "players",
    "n"
   ],
   [
    "gholf",
    "golf",
    "n"
   ],
   [
    "kolwe",
    "clubs (golf)",
    "n"
   ],
   [
    "fotone",
    "photons",
    "n"
   ],
   [
    "atome",
    "atoms",
    "n"
   ],
   [
    "geniet",
    "to enjoy",
    "v"
   ],
   [
    "medium",
    "medium",
    "n"
   ],
   [
    "funksie",
    "function",
    "n"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with waar- and a preposition",
   "summary": "For things, the preposition joins waar-: Hierdie is die tydskrif waaroor ek met jou gepraat het. (This is the magazine I spoke to you about.)",
   "body": [
    "English can leave a preposition at the end: the magazine I spoke to you about. Formal and written Afrikaans joins it to **waar-** at the start of the clause, and the verb goes to the end: **Hierdie is die tydskrif waaroor ek met jou gepraat het.**",
    "This is the natural shape of a definition: **Gholf is 'n spel waarin spelers kolwe gebruik om balle in gate in te slaan.** (Golf is a game in which players use clubs to hit balls into holes.) The verb decides the preposition: **bestaan uit** (consist of) gives **waaruit**: **Fotone is selfs kleiner as die goed waaruit atome bestaan!** (Photons are even smaller than the stuff that makes up atoms!)",
    "**Met** becomes **-mee**: **iets waarmee jy goed is** (something that you are good at). **Waarvan** covers of which and whose for things: **'n reeks klein strukture waarvan die funksie onbekend is** (a series of small structures whose function is unknown).",
    "For people, put the preposition before **wie**: **Met wie het jy gepraat?** (With whom did you talk?) The **waar-** words also ask about things: **Waarvan praat jy?** (What are you talking about?)"
   ],
   "ex": [
    [
     "Hierdie is die tydskrif waaroor ek met jou gepraat het.",
     "This is the magazine I spoke to you about."
    ],
    [
     "Hierdie is waarskynlik die sleutel waarna Tom en Maria soek.",
     "This is probably the key that Tom and Mary are looking for."
    ],
    [
     "Gholf is 'n spel waarin spelers kolwe gebruik om balle in gate in te slaan.",
     "Golf is a game in which players use clubs to hit balls into holes."
    ],
    [
     "Fotone is selfs kleiner as die goed waaruit atome bestaan!",
     "Photons are even smaller than the stuff that makes up atoms!"
    ],
    [
     "Die medium waardeur jou stem beweeg is lug.",
     "The medium through which your voice travels is air."
    ],
    [
     "My vriend het my 'n brief geskryf waarin hy my gevra het of dit goed gaan met my.",
     "My friend sent me a letter in which he asked me if I'm well."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: This is the magazine I spoke to you about.",
     [
      "Hierdie is die tydskrif waaroor ek met jou gepraat het."
     ]
    ],
    [
     "Say in Afrikaans: This is probably the key that Tom and Maria are looking for.",
     [
      "Hierdie is waarskynlik die sleutel waarna Tom en Maria soek."
     ]
    ],
    [
     "Complete with one word: Gholf is 'n spel … spelers kolwe gebruik. (in which)",
     [
      "waarin"
     ]
    ],
    [
     "Complete with one word: die goed … atome bestaan (out of which)",
     [
      "waaruit"
     ]
    ],
    [
     "Say in Afrikaans: I didn't understand what she was talking about.",
     [
      "Ek het nie verstaan waarvan sy gepraat het nie.",
      "Ek het nie verstaan waaroor sy gepraat het nie."
     ]
    ],
    [
     "Say in Afrikaans: With whom did you (one person, informal) talk?",
     [
      "Met wie het jy gepraat?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Die tydskrif",
   "lines": [
    [
     "A",
     "Hierdie is die tydskrif waaroor ek met jou gepraat het.",
     "This is the magazine I spoke to you about."
    ],
    [
     "B",
     "Is dit die een waarin daar 'n artikel oor gholf is?",
     "Is it the one in which there is an article about golf?"
    ],
    [
     "A",
     "Ja. Dit is 'n spel waarvan ek min weet, maar die artikel is interessant.",
     "Yes. It is a game I know little about, but the article is interesting."
    ],
    [
     "B",
     "Met wie het die skrywer gepraat?",
     "Whom did the writer talk to?"
    ],
    [
     "A",
     "Met 'n man wat die kolwe maak waarmee die beste spelers speel.",
     "To a man who makes the clubs with which the best players play."
    ],
    [
     "B",
     "Dit klink soos 'n werk wat hy geniet.",
     "It sounds like a job that he enjoys."
    ],
    [
     "A",
     "Ja. As jy iets vind waarmee jy goed is en wat jy geniet, dit is 'n wonderlike ding.",
     "Yes. When you find something that you are good at and that you enjoy, it's a great thing."
    ]
   ],
   "qs": [
    {
     "q": "What is the article about?",
     "a": [
      "golf"
     ]
    },
    {
     "q": "What does the man in the article make?",
     "a": [
      "golf clubs",
      "clubs"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dit hou nie steek nie: idioms in a sentence",
  "goal": "Understand common idioms and fit them into your own sentences.",
  "can": [
   "I can reject an argument: dit hou nie steek nie.",
   "I can turn something down: van die hand wys.",
   "I can use a fixed saying as a whole reply: Stadig oor die klippe."
  ],
  "words": [
   [
    "steek hou",
    "to hold water (of an argument)",
    "phrase"
   ],
   [
    "van die hand wys",
    "to turn down",
    "phrase"
   ],
   [
    "olie op die vuur gooi",
    "to add fuel to the fire",
    "phrase"
   ],
   [
    "stoom afgeblaas",
    "let off steam (past)",
    "phrase"
   ],
   [
    "stadig oor die klippe",
    "not so fast, take it easy",
    "phrase"
   ],
   [
    "so gewonne, so geronne",
    "easy come, easy go",
    "phrase"
   ],
   [
    "'n wolf in skaapsklere",
    "a wolf in sheep's clothing",
    "phrase"
   ],
   [
    "so blind soos 'n mol",
    "as blind as a bat",
    "phrase"
   ],
   [
    "'n sagte plekkie",
    "a soft spot",
    "phrase"
   ],
   [
    "wonders doen",
    "to do wonders",
    "phrase"
   ],
   [
    "aanneemlik",
    "plausible",
    "adj"
   ],
   [
    "argument",
    "argument",
    "n"
   ],
   [
    "uitnodiging",
    "invitation",
    "n"
   ],
   [
    "gemoed",
    "mood, spirits",
    "n"
   ]
  ],
  "grammar": {
   "title": "How idioms behave in a sentence",
   "summary": "The verb in an idiom behaves like any other verb, while the rest stays fixed: dit hou net nie steek nie (it just doesn't hold water).",
   "body": [
    "In **steek hou** only the verb changes. Present: **Jou verduideliking klink aanneemlik, maar dit hou net nie steek nie.** (Your explanation sounds plausible, but it just doesn't hold water.) Past: **sy argument het nie steek gehou nie** (his argument did not hold water).",
    "**Van die hand wys** stays together, but a helping verb can stand before **wys**: **Robert was so besig dat hy 'n uitnodiging om golf te speel van die hand moes wys.** (Robert was so busy he had to turn down an invitation to play golf.)",
    "To let off steam has a separable verb, so **ge-** goes inside it: **Ek het net 'n bietjie stoom afgeblaas.** (I was just blowing off steam.) The fire idiom has oil where English has fuel: **Tom het olie op die vuur gegooi.** (Tom threw oil on the fire.)",
    "A comparison is built with **so … soos 'n**, and Afrikaans has a mole where English has a bat: **Hy is so blind soos 'n mol.** (He's as blind as a bat.)",
    "Some sayings are complete replies and never change: **Stadig oor die klippe.** (Hold your horses.) **So gewonne, so geronne.** (Easy come, easy go.)"
   ],
   "ex": [
    [
     "Jou verduideliking klink aanneemlik, maar dit hou net nie steek nie.",
     "Your explanation sounds plausible, but it just doesn't hold water."
    ],
    [
     "Robert was so besig dat hy 'n uitnodiging om golf te speel van die hand moes wys.",
     "Robert was so busy he had to turn down an invitation to play golf."
    ],
    [
     "Ek het net 'n bietjie stoom afgeblaas.",
     "I was just blowing off steam."
    ],
    [
     "Hy is 'n wolf in skaapsklere.",
     "He is a wolf in sheep's clothing."
    ],
    [
     "Die vars lug en die natuur het wonders vir hulle gemoed gedoen.",
     "The fresh air and nature did wonders for their mood."
    ],
    [
     "Ek het nog altyd 'n sagte plekkie vir Mary gehad.",
     "I have always had a soft spot in my heart for Mary."
    ]
   ],
   "drills": [
    [
     "Use the idiom: He's as blind as a bat.",
     [
      "Hy is so blind soos 'n mol."
     ]
    ],
    [
     "Use the idiom: I was just blowing off a bit of steam.",
     [
      "Ek het net 'n bietjie stoom afgeblaas."
     ]
    ],
    [
     "Use the idiom: He is a wolf in sheep's clothing.",
     [
      "Hy is 'n wolf in skaapsklere."
     ]
    ],
    [
     "Someone wants to rush ahead. Use the idiom with klippe: Hold your horses.",
     [
      "Stadig oor die klippe."
     ]
    ],
    [
     "A friend wins money and loses it the same day. Use the saying: Easy come, easy go.",
     [
      "So gewonne, so geronne."
     ]
    ],
    [
     "Complete with one word: Jou verduideliking klink aanneemlik, maar dit hou net nie … nie.",
     [
      "steek"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na die vergadering",
   "lines": [
    [
     "A",
     "Hoekom was jy so kwaad op die vergadering?",
     "Why were you so angry at the meeting?"
    ],
    [
     "B",
     "Jammer. Ek het net 'n bietjie stoom afgeblaas.",
     "Sorry. I was just blowing off steam."
    ],
    [
     "A",
     "Ek verstaan, maar jy het olie op die vuur gegooi.",
     "I understand, but you added fuel to the fire."
    ],
    [
     "B",
     "Sy argument het nie steek gehou nie!",
     "His argument didn't hold water!"
    ],
    [
     "A",
     "Dit klink aanneemlik. Moenie sy plan nou al van die hand wys nie.",
     "It sounds plausible. Don't turn down his plan just yet."
    ],
    [
     "B",
     "Goed. Dan sê ek môre vir hom dat ons dit sal doen.",
     "All right. Then I'll tell him tomorrow that we'll do it."
    ],
    [
     "A",
     "Stadig oor die klippe. Ons moet eers oor die geld praat.",
     "Not so fast. We have to talk about the money first."
    ]
   ],
   "qs": [
    {
     "q": "What did B think of the argument?",
     "a": [
      "it didn't hold water",
      "it did not hold water",
      "it made no sense"
     ]
    },
    {
     "q": "What must they discuss first?",
     "a": [
      "the money",
      "money"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Neem toe, neem af: figures and trends",
  "goal": "Describe quantities, proportions and change precisely.",
  "can": [
   "I can describe a trend: Die bevolking neem baie vinnig toe.",
   "I can give an approximate figure with omtrent, ongeveer or ten minste.",
   "I can link two changes: Hoe ouer …, hoe meer …"
  ],
  "words": [
   [
    "persent",
    "per cent",
    "n"
   ],
   [
    "toeneem",
    "to increase",
    "v"
   ],
   [
    "afneem",
    "to decrease",
    "v"
   ],
   [
    "verdubbel",
    "to double",
    "v"
   ],
   [
    "bevolking",
    "population",
    "n"
   ],
   [
    "stedelike",
    "urban (before a noun)",
    "adj"
   ],
   [
    "ontwikkelende",
    "developing (before a noun)",
    "adj"
   ],
   [
    "omtrent",
    "about, roughly",
    "adv"
   ],
   [
    "ongeveer",
    "approximately",
    "adv"
   ],
   [
    "ten minste",
    "at least",
    "phrase"
   ],
   [
    "helfte",
    "half",
    "n"
   ],
   [
    "oppervlakte",
    "surface, area",
    "n"
   ],
   [
    "sprekers",
    "speakers",
    "n"
   ],
   [
    "verskillende",
    "different",
    "adj"
   ],
   [
    "insluitend",
    "including",
    "prep"
   ],
   [
    "bedek",
    "to cover",
    "v"
   ]
  ],
  "grammar": {
   "title": "Figures, proportions and trends",
   "summary": "Toeneem and afneem split in a main clause: Die gewig neem af. (The weight is decreasing.)",
   "body": [
    "**Toeneem** (increase) and **afneem** (decrease) are separable. In a main clause in the present the first part goes to the end: **Die gewig neem af.** (The weight is decreasing.) **Die stedelike bevolking in die meeste ontwikkelende lande neem baie vinnig toe.** (The urban population in most developing countries is increasing very fast.)",
    "**Verdubbel** begins with **ver-** and never splits: **Die aarde se bevolking gaan gou verdubbel.** (Earth's population will soon double.)",
    "Soften a figure with **omtrent** or **ongeveer**, set a lower limit with **ten minste**, and go past it with **meer as**: **Grond bedek omtrent 30 persent van die wêreld se oppervlakte.** (Land covers about 30 percent of the surface of the earth.)",
    "After **die helfte van die klas** (half the class), a plural pronoun can follow, because people are meant: **Die helfte van die klas sê dat hulle koffie drink.** (Half the class say that they drink coffee.)",
    "Two linked changes take **hoe** and a comparative in both halves: **Hoe ouer jy word, hoe meer moet jy jou oor jou gesondheid bekommer.** (The older you become, the more you have to worry about your health.) In this example the verb is last in the first half and follows **meer** in the second."
   ],
   "ex": [
    [
     "Die stedelike bevolking in die meeste ontwikkelende lande neem baie vinnig toe.",
     "The urban population in most developing countries is increasing very fast."
    ],
    [
     "Die gewig neem af.",
     "The weight is decreasing."
    ],
    [
     "Grond bedek omtrent 30 persent van die wêreld se oppervlakte.",
     "Land covers about 30 percent of the surface of the earth."
    ],
    [
     "Die aarde se bevolking gaan gou verdubbel.",
     "Earth's population will soon double."
    ],
    [
     "Die helfte van die klas sê dat hulle koffie drink.",
     "Half the class say that they drink coffee."
    ],
    [
     "Hoe ouer jy word, hoe meer moet jy jou oor jou gesondheid bekommer.",
     "The older you become, the more you have to worry about your health."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: The weight is decreasing.",
     [
      "Die gewig neem af."
     ]
    ],
    [
     "Say in Afrikaans: Earth's population will soon double. (use gaan)",
     [
      "Die aarde se bevolking gaan gou verdubbel."
     ]
    ],
    [
     "Say in Afrikaans: Half the class say that they drink coffee.",
     [
      "Die helfte van die klas sê dat hulle koffie drink."
     ]
    ],
    [
     "Say in Afrikaans: Land covers about 30 percent of the world's surface. (use omtrent)",
     [
      "Grond bedek omtrent 30 persent van die wêreld se oppervlakte."
     ]
    ],
    [
     "Complete with one word: Die stedelike bevolking in die meeste ontwikkelende lande neem baie vinnig … . (is increasing)",
     [
      "toe"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hoeveel studente?",
   "lines": [
    [
     "A",
     "Hoeveel kinders is daar nou by die skool?",
     "How many children are there at the school now?"
    ],
    [
     "B",
     "Ongeveer driehonderd. Die getal neem elke jaar toe.",
     "Approximately three hundred. The number increases every year."
    ],
    [
     "A",
     "En hoeveel van hulle leer Afrikaans?",
     "And how many of them are learning Afrikaans?"
    ],
    [
     "B",
     "Omtrent die helfte. Ten minste tien persent praat dit by die huis.",
     "About half. At least ten per cent speak it at home."
    ],
    [
     "A",
     "Gaan die klasse volgende jaar groter wees?",
     "Are the classes going to be bigger next year?"
    ],
    [
     "B",
     "Ja, en hoe groter die klas, hoe minder tyd het ons vir elke kind.",
     "Yes, and the bigger the class, the less time we have for each child."
    ],
    [
     "A",
     "Dan het ons nog 'n onderwyser nodig.",
     "Then we need another teacher."
    ]
   ],
   "qs": [
    {
     "q": "About what share of the children learn Afrikaans?",
     "a": [
      "about half",
      "half"
     ]
    },
    {
     "q": "What do they need?",
     "a": [
      "another teacher",
      "one more teacher",
      "a teacher"
     ]
    }
   ]
  },
  "text": {
   "title": "Duisende tale",
   "kind": "Article",
   "paras": [
    [
     "Die wêreld het meer as 5000 verskillende tale, insluitend meer as twintig wat meer as 50 miljoen sprekers het. Die meeste tale het egter baie minder sprekers.",
     "The world has over 5,000 different languages, including more than twenty with more than 50 million speakers. Most languages, however, have far fewer speakers."
    ],
    [
     "Die stedelike bevolking in die meeste ontwikkelende lande neem baie vinnig toe. Wanneer 'n familie na die stad trek, leer die kinders soms 'n ander taal op skool.",
     "The urban population in most developing countries is increasing very fast. When a family moves to the city, the children sometimes learn another language at school."
    ],
    [
     "Hoe minder kinders 'n taal leer, hoe kleiner is die kans dat dit sal oorleef. Hoe belangrik is dit dat kinders grootword met hierdie taal?",
     "The fewer children learn a language, the smaller the chance that it will survive. How important is it that children grow up with this language?"
    ]
   ],
   "qs": [
    {
     "q": "How many languages have more than 50 million speakers?",
     "a": [
      "more than twenty",
      "over twenty",
      "more than 20"
     ]
    },
    {
     "q": "What is growing very fast in most developing countries?",
     "a": [
      "the urban population",
      "urban population"
     ]
    },
    {
     "q": "What makes a language less likely to survive, according to the text?",
     "a": [
      "fewer children learn it",
      "fewer children learning it",
      "when fewer children learn it"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Skaars … toe: moving through time in a story",
  "goal": "Tell a story that moves back and forward in time without losing the reader.",
  "can": [
   "I can show that one event had only just happened: Ek het skaars … toe …",
   "I can look back from a point in the past: Teen die tyd dat … was … al …",
   "I can look ahead to a finished action: Hy sal … uitgegee het."
  ],
  "words": [
   [
    "skaars",
    "hardly, scarcely",
    "adv"
   ],
   [
    "voordat",
    "before",
    "conj"
   ],
   [
    "sodra",
    "as soon as",
    "conj"
   ],
   [
    "totdat",
    "until",
    "conj"
   ],
   [
    "terwyl",
    "while",
    "conj"
   ],
   [
    "skielik",
    "suddenly",
    "adv"
   ],
   [
    "aan die slaap raak",
    "to fall asleep",
    "phrase"
   ],
   [
    "gelui",
    "rung, rang",
    "v"
   ],
   [
    "herken",
    "to recognise",
    "v"
   ],
   [
    "oorlede",
    "deceased",
    "adj"
   ],
   [
    "getrou",
    "married",
    "v"
   ],
   [
    "kinderdae",
    "childhood days",
    "n"
   ],
   [
    "stories",
    "stories",
    "n"
   ],
   [
    "uitgegee",
    "spent",
    "v"
   ],
   [
    "betyds",
    "in time",
    "adv"
   ],
   [
    "die oomblik wat",
    "the moment that",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Earlier, later and finished actions",
   "summary": "Al, skaars and voordat show which past event came first: Ek het skaars aan die slaap geraak toe die telefoon gelui het. (I had hardly fallen asleep when the telephone rang.)",
   "body": [
    "English separates sent from had sent. Afrikaans normally uses the same **het** and participle for both, and small words show the order: **Ek het vergeet om die seël aan die brief te plak voordat ek dit gestuur het.** (I forgot to stick the stamp to the letter before sending it off.)",
    "**Skaars … toe** joins two events that almost touch: **Ek het skaars aan die slaap geraak toe die telefoon gelui het.** (I had hardly fallen asleep when the telephone rang.)",
    "**Al** (already) looks back from a point in the past: **Teen die tyd dat ons getrou het, was sy ouers al oorlede.** (At the time we got married, his parents had already died.)",
    "To look ahead to something that will be finished, use **sal** with the participle and **het** at the end: **Hy sal teen die einde van die maand al sy geld uitgegee het.** (He will have spent all his money by the end of the month.)",
    "When the time clause comes first, the main clause begins with its verb, so two verbs can meet at the comma: **Die oomblik wat ek haar gesien het, het ek haar herken.** (I recognized her the moment I saw her.)"
   ],
   "ex": [
    [
     "Ek het skaars aan die slaap geraak toe die telefoon gelui het.",
     "I had hardly fallen asleep when the telephone rang."
    ],
    [
     "Teen die tyd dat ons getrou het, was sy ouers al oorlede.",
     "At the time we got married, his parents had already died."
    ],
    [
     "Hy sal teen die einde van die maand al sy geld uitgegee het.",
     "He will have spent all his money by the end of the month."
    ],
    [
     "Die oomblik wat ek haar gesien het, het ek haar herken.",
     "I recognized her the moment I saw her."
    ],
    [
     "Mary sal moontlik beter voel sodra sy iets te ete gekry het.",
     "Mary will probably feel better once she gets something to eat."
    ],
    [
     "Hulle het stories van hulle kinderdae gedeel.",
     "They shared stories from their childhood."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I had hardly fallen asleep when the telephone rang.",
     [
      "Ek het skaars aan die slaap geraak toe die telefoon gelui het."
     ]
    ],
    [
     "Say in Afrikaans: The moment I saw her, I recognized her.",
     [
      "Die oomblik wat ek haar gesien het, het ek haar herken."
     ]
    ],
    [
     "Say in Afrikaans: They shared stories from their childhood.",
     [
      "Hulle het stories van hulle kinderdae gedeel."
     ]
    ],
    [
     "Say in Afrikaans: You (one person, informal) should always think before you speak. (use moet and voordat)",
     [
      "Jy moet altyd dink voordat jy praat."
     ]
    ],
    [
     "Complete with one word: Teen die tyd dat ons getrou het, was sy ouers … oorlede. (already)",
     [
      "al",
      "reeds"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Die oproep in die nag",
   "lines": [
    [
     "A",
     "Jy lyk moeg. Het jy nie geslaap nie?",
     "You look tired. Didn't you sleep?"
    ],
    [
     "B",
     "Ek het skaars aan die slaap geraak toe die telefoon gelui het.",
     "I had hardly fallen asleep when the telephone rang."
    ],
    [
     "A",
     "Wie was dit?",
     "Who was that?"
    ],
    [
     "B",
     "My ou vriend Paul. Die oomblik wat hy begin praat het, het ek sy stem herken.",
     "My old friend Paul. The moment he started to talk, I recognised his voice."
    ],
    [
     "A",
     "Hoe lank het julle gepraat?",
     "How long did you talk?"
    ],
    [
     "B",
     "Totdat dit lig geword het. Ons het stories van ons kinderdae gedeel.",
     "Until it got light. We shared stories from our childhood."
    ],
    [
     "A",
     "Jy sal beter voel sodra jy koffie gedrink het.",
     "You'll feel better once you've had coffee."
    ]
   ],
   "qs": [
    {
     "q": "How did B know who was calling?",
     "a": [
      "by his voice",
      "he recognised the voice",
      "she recognised the voice",
      "the voice"
     ]
    },
    {
     "q": "How long did they talk?",
     "a": [
      "until it got light",
      "until morning",
      "till morning"
     ]
    }
   ]
  },
  "text": {
   "title": "Die laaste trein",
   "kind": "Story",
   "paras": [
    [
     "Dit was 'n koue aand en ek was laat. Teen die tyd dat ek by die stasie aangekom het, was die ander mense al op die trein. Ek was net betyds.",
     "It was a cold evening and I was late. By the time I arrived at the station, the other people were already on the train. I was just in time."
    ],
    [
     "Ek het skaars gaan sit toe 'n vrou skielik my naam sê. Vir 'n oomblik het ek vergeet wat haar naam was. Toe het ek haar herken: ons was as kinders bure.",
     "I had hardly sat down when a woman suddenly said my name. For a moment I forgot what her name was. Then I recognised her: we were neighbours as children."
    ],
    [
     "Terwyl die trein deur die nag gery het, het ons stories van ons kinderdae gedeel. Voordat sy gegaan het, het sy belowe om te skryf. Sodra haar brief kom, sal ek jou alles vertel.",
     "While the train travelled through the night, we shared stories from our childhood. Before she left, she promised to write. As soon as her letter comes, I'll tell you everything."
    ]
   ],
   "qs": [
    {
     "q": "What happened just after the narrator sat down?",
     "a": [
      "a woman said his name",
      "a woman said her name",
      "a woman said the narrator's name"
     ]
    },
    {
     "q": "How did they know each other?",
     "a": [
      "they were neighbours as children",
      "neighbours",
      "they were neighbours"
     ]
    },
    {
     "q": "What did the woman promise?",
     "a": [
      "to write",
      "she promised to write"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ek is jammer om te sê, maar …: tactful complaints",
  "goal": "Complain clearly and tactfully by understating the problem and then stating your point.",
  "can": [
   "I can open a complaint gently: Ek is jammer om te sê, maar …",
   "I can understate a fault: nie so goed nie, nogal kort, 'n bietjie te rou.",
   "I can make a firm point: Ek wil dit duidelik stel dat …"
  ],
  "words": [
   [
    "jammer om te sê",
    "sorry to say",
    "phrase"
   ],
   [
    "ongelukkig",
    "unfortunately",
    "adv"
   ],
   [
    "nogal",
    "rather, quite",
    "adv"
   ],
   [
    "bietjie",
    "little bit",
    "n"
   ],
   [
    "diens",
    "service",
    "n"
   ],
   [
    "rou",
    "raw, rare",
    "adj"
   ],
   [
    "gebraai",
    "fried, grilled",
    "v"
   ],
   [
    "kelner",
    "waiter",
    "n"
   ],
   [
    "onderbreek",
    "to interrupt",
    "v"
   ],
   [
    "uitslag",
    "result",
    "n"
   ],
   [
    "kredietkaart",
    "credit card",
    "n"
   ],
   [
    "geweier",
    "refused, rejected",
    "v"
   ],
   [
    "duidelik stel",
    "to make clear",
    "phrase"
   ],
   [
    "voorwoord",
    "foreword",
    "n"
   ],
   [
    "tevrede",
    "satisfied",
    "adj"
   ],
   [
    "hoflik",
    "polite",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Understatement in a complaint",
   "summary": "Nie so … nie says bad politely: Ek is jammer om te sê, maar die diens is nie so goed nie. (I'm sorry to say, but the service is not very good.)",
   "body": [
    "Begin by apologising for what you are about to say: **Ek is jammer om te sê, maar die diens is nie so goed nie.** (I'm sorry to say, but the service is not very good.) **Nie so goed nie** is softer than **sleg** (bad).",
    "**'n Bietjie te** shrinks the fault: **My steak is 'n bietjie te rou gebraai.** (My steak was cooked a little too rare.) **Nogal** means rather: **Hierdie boek se voorwoord is nogal kort.** (The foreword to this book is quite short.)",
    "Compare the result with what you expected instead of calling it bad: **Die uitslag van my eksamens is nie wat ek verwag het nie.** (The result of my exams was not what I had expected.)",
    "**Ongelukkig** (unfortunately) prepares the listener for bad news. At the start of the sentence the verb follows it directly: **Ongelukkig sal Tom nie kan kom nie.** (I'm afraid Tom won't be able to come.)",
    "When softness is not enough, say where you stand: **Ek wil dit duidelik stel dat ek nie van plan verander het nie.** (I want to make it clear that I have not changed my mind.)"
   ],
   "ex": [
    [
     "Ek is jammer om te sê, maar die diens is nie so goed nie.",
     "I'm sorry to say, but the service is not very good."
    ],
    [
     "My steak is 'n bietjie te rou gebraai.",
     "My steak was cooked a little too rare."
    ],
    [
     "Hierdie boek se voorwoord is nogal kort.",
     "The foreword to this book is quite short."
    ],
    [
     "Die uitslag van my eksamens is nie wat ek verwag het nie.",
     "The result of my exams was not what I had expected."
    ],
    [
     "Ongelukkig sal Tom nie kan kom nie.",
     "I'm afraid Tom won't be able to come."
    ],
    [
     "Ek wil dit duidelik stel dat ek nie van plan verander het nie.",
     "I want to make it clear that I have not changed my mind."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I'm sorry to say, but the service is not so good.",
     [
      "Ek is jammer om te sê, maar die diens is nie so goed nie."
     ]
    ],
    [
     "Say in Afrikaans: My steak was cooked a little too rare.",
     [
      "My steak is 'n bietjie te rou gebraai."
     ]
    ],
    [
     "Say in Afrikaans: Unfortunately Tom won't be able to come. (begin with Ongelukkig)",
     [
      "Ongelukkig sal Tom nie kan kom nie."
     ]
    ],
    [
     "Say in Afrikaans: The foreword to this book is rather short. (use nogal)",
     [
      "Hierdie boek se voorwoord is nogal kort."
     ]
    ],
    [
     "Say in Afrikaans: I hate to interrupt you, but I have to say something. (use jou)",
     [
      "Ek haat dit om jou te onderbreek, maar ek moet iets sê."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In die restaurant",
   "lines": [
    [
     "A",
     "Is alles reg met u kos?",
     "Is everything all right with your food?"
    ],
    [
     "B",
     "Ek is jammer om te sê, maar my steak is 'n bietjie te rou gebraai.",
     "I'm sorry to say, but my steak is a little too rare."
    ],
    [
     "A",
     "Ek is jammer, meneer. Ek sal dadelik met die kok praat.",
     "I'm sorry, sir. I will speak to the cook right away."
    ],
    [
     "B",
     "Dankie. Ons het ook nogal lank gewag.",
     "Thank you. We also waited rather long."
    ],
    [
     "A",
     "Ongelukkig is die ander kelner vandag siek.",
     "Unfortunately the other waiter is ill today."
    ],
    [
     "B",
     "Ek verstaan. Dit is net nie wat ons verwag het nie.",
     "I understand. It's just not what we expected."
    ],
    [
     "A",
     "Kan ek vir u nog koffie bring? U hoef nie daarvoor te betaal nie.",
     "Can I bring you more coffee? You don't have to pay for it."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the steak?",
     "a": [
      "it is a little too rare",
      "too rare",
      "it is too rare"
     ]
    },
    {
     "q": "Why did they wait so long?",
     "a": [
      "the other waiter is ill",
      "a waiter is ill",
      "a waiter is sick"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You stayed in a hotel and several things went wrong. Write a tactful letter of complaint of 100 to 130 words to the manager. Understate two faults, state one point firmly and mention one thing that was good.",
   "sub": "Addresses the manager with u, understates with nogal, nie so … nie or 'n bietjie te, and makes one firm point.",
   "use": [
    "diens",
    "nogal",
    "ongelukkig"
   ],
   "model": [
    "Geagte bestuurder, ek skryf aan u oor my verblyf in u hotel verlede naweek. Ek is jammer om te sê, maar die diens was nie so goed nie. Die kamer was nogal klein en die water was 'n bietjie te koud. Ongelukkig is my kredietkaart ook twee keer geweier, en ek moes in die reën na 'n bank gaan soek. Ek wil dit duidelik stel dat dit nie is wat ek van so 'n goeie hotel verwag nie. Die kelner was egter baie hoflik, en ek was tevrede met die ontbyt. Ek sal dit waardeer as u my kan laat weet wat u aan die probleme gaan doen. Vriendelike groete, Anna Smit",
    "Keeps u throughout, softens each fault, makes one firm point, adds fair praise and ends with a polite request."
   ]
  }
 }
]);
