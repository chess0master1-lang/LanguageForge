import { advBlock } from './_adv.js';

// Scots B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SCO = advBlock('sco', 18, [
 {
  "level": "A1",
  "title": "Whit, whaur, fit: asking questions",
  "goal": "Ask what something is, what was said and where something is.",
  "can": [
   "I can ask Whit’s this? and Whit’s thon?",
   "I can ask Whit did ye say? and An whaur’s ma camera?",
   "I can ask Fit ye spikkin aboot?"
  ],
  "words": [
   [
    "camera",
    "camera",
    "n"
   ],
   [
    "spikkin",
    "speaking",
    "v"
   ],
   [
    "denner",
    "lunch",
    "n"
   ],
   [
    "bittie",
    "a little bit",
    "n"
   ],
   [
    "roond",
    "around",
    "adv"
   ],
   [
    "thon",
    "that",
    "adj"
   ],
   [
    "whaur's",
    "where is",
    "adv"
   ],
   [
    "haein",
    "having",
    "v"
   ],
   [
    "faraboot",
    "where",
    "adv"
   ],
   [
    "tell",
    "tell",
    "v"
   ],
   [
    "say",
    "say",
    "v"
   ]
  ],
  "grammar": {
   "title": "Question words: whit, whaur and fit",
   "summary": "Scots asks with whit, whaur and fit: Whit’s this ?",
   "body": [
    "**Whit** asks what: **Whit’s this ?** (“What’s this?”), **Whit’s thon ?** (“What’s that?”), **Whit did ye say?** and **Whit did A tell ye?**. The pair this and thon points near and far.",
    "**Fit** is also what in the sentences: **Fit ye spikkin aboot?** (“What are you talking about?”) and **Fit time are we haein wir denner?** (“What time are we having our lunch?”). The course’s word list marks fit as the Doric Scots form of whit.",
    "**Whaur** and **faraboot** both give where: **An whaur’s ma camera?** (“And where’s my camera?”) and **Faraboot can we mak a bittie siller roond here?** (“Where can we make some money around here?”)."
   ],
   "ex": [
    [
     "Whit's this ?",
     "What's this?"
    ],
    [
     "Whit's thon ?",
     "What's that?"
    ],
    [
     "Whit did ye say?",
     "What did you say?"
    ],
    [
     "Fit ye spikkin aboot?",
     "What are you talking about?"
    ],
    [
     "An whaur's ma camera?",
     "And where's my camera?"
    ],
    [
     "Faraboot can we mak a bittie siller roond here?",
     "Where can we make some money around here?"
    ]
   ],
   "drills": [
    [
     "Say in Scots: What’s this?",
     [
      "Whit's this ?"
     ]
    ],
    [
     "Say in Scots: What’s that?",
     [
      "Whit's thon ?"
     ]
    ],
    [
     "Say in Scots: What did you say?",
     [
      "Whit did ye say?"
     ]
    ],
    [
     "Say in Scots: What are you talking about?",
     [
      "Fit ye spikkin aboot?"
     ]
    ],
    [
     "Say in Scots: And where’s my camera?",
     [
      "An whaur's ma camera?"
     ]
    ],
    [
     "Say in Scots: Where can we make some money around here?",
     [
      "Faraboot can we mak a bittie siller roond here?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Whit an whaur",
   "lines": [
    [
     "A",
     "Fit ye spikkin aboot?",
     "What are you talking about?"
    ],
    [
     "B",
     "Whit did A tell ye?",
     "What did I tell you?"
    ],
    [
     "A",
     "Whit did ye say?",
     "What did you say?"
    ],
    [
     "B",
     "An whaur's ma camera?",
     "And where's my camera?"
    ],
    [
     "A",
     "Whit's thon ?",
     "What's that?"
    ],
    [
     "B",
     "Fit time are we haein wir denner?",
     "What time are we having our lunch?"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask about at the end of the exchange?",
     "a": [
      "the time of lunch",
      "lunch"
     ]
    },
    {
     "q": "What is A looking for?",
     "a": [
      "her camera",
      "the camera"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Guid tae see ye: meeting and parting",
  "goal": "Greet, ask how someone is, say you are glad to see them and say goodbye.",
  "can": [
   "I can say Guid tae see ye !",
   "I can say See ye efter and See yes themorn.",
   "I can ask Whit like? and answer Jist rare."
  ],
  "words": [
   [
    "efter",
    "after, later",
    "adv"
   ],
   [
    "themorn",
    "tomorrow",
    "adv"
   ],
   [
    "wiss",
    "wish",
    "v"
   ],
   [
    "happy",
    "happy",
    "adj"
   ],
   [
    "rare",
    "fine",
    "adj"
   ],
   [
    "jist",
    "just",
    "adv"
   ],
   [
    "ne'er",
    "new year",
    "n"
   ],
   [
    "yes",
    "you (in See yes themorn)",
    "pron"
   ],
   [
    "guid",
    "good",
    "adj"
   ],
   [
    "see",
    "see",
    "v"
   ],
   [
    "tae",
    "to",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Meeting and parting",
   "summary": "Scots greets with Guid tae see ye ! and parts with See ye efter.",
   "body": [
    "To say you are glad to meet someone, the sentences give **Guid tae see ye !** (“Good to see you!”). To ask how someone is, they give **Whit like?** (“How are you?”), and the answer **Jist rare.** (“Just fine.”).",
    "To part, **See ye efter.** (“See you later.”) and **See yes themorn.** (“See you tomorrow.”) both end in a time word, **efter** or **themorn**. The sentences give ye in one and yes in the other for the same English you and do not say why.",
    "A wish uses **A wiss ye Happy Ne’er.** (“I wish you a Happy New Year.”): **A wiss ye** and then the thing wished."
   ],
   "ex": [
    [
     "Guid tae see ye !",
     "Good to see you!"
    ],
    [
     "Whit like?",
     "How are you?"
    ],
    [
     "Jist rare.",
     "Just fine."
    ],
    [
     "See ye efter.",
     "See you later."
    ],
    [
     "See yes themorn.",
     "See you tomorrow."
    ],
    [
     "A wiss ye Happy Ne'er.",
     "I wish you a Happy New Year."
    ]
   ],
   "drills": [
    [
     "Say in Scots: Good to see you!",
     [
      "Guid tae see ye !"
     ]
    ],
    [
     "Say in Scots: How are you?",
     [
      "Whit like?"
     ]
    ],
    [
     "Say in Scots: Just fine.",
     [
      "Jist rare."
     ]
    ],
    [
     "Say in Scots: See you later.",
     [
      "See ye efter."
     ]
    ],
    [
     "Say in Scots: See you tomorrow.",
     [
      "See yes themorn."
     ]
    ],
    [
     "Say in Scots: I wish you a Happy New Year.",
     [
      "A wiss ye Happy Ne'er."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meetin an pairtin",
   "lines": [
    [
     "A",
     "Guid tae see ye !",
     "Good to see you!"
    ],
    [
     "B",
     "Whit like?",
     "How are you?"
    ],
    [
     "A",
     "Jist rare.",
     "Just fine."
    ],
    [
     "B",
     "See ye efter.",
     "See you later."
    ],
    [
     "A",
     "See yes themorn.",
     "See you tomorrow."
    ],
    [
     "B",
     "A wiss ye Happy Ne'er.",
     "I wish you a Happy New Year."
    ]
   ],
   "qs": [
    {
     "q": "How does B say they are fine?",
     "a": [
      "Jist rare"
     ]
    },
    {
     "q": "When will they meet again in the second to last line?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short lines in Scots in which you meet a friend, ask how they are, say you are glad to see them and say goodbye. Use Guid tae see ye, Whit like and See ye efter.",
   "sub": "Greets, asks how they are, and says goodbye with efter or themorn.",
   "use": [
    "efter",
    "themorn"
   ],
   "model": [
    "Guid tae see ye ! Whit like? Jist rare. See ye efter. See yes themorn. A wiss ye Happy Ne'er.",
    "The model greets, asks and answers, and parts with a time word."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Addressing one person: ye, you and yer to one person",
  "goal": "Address one person with ye, you and yer in questions and statements.",
  "can": [
   "I can ask Whit did ye say? and Fit’s yer name?",
   "I can say Guid tae see ye ! and Ah’ve putten yer washin oot tae dry.",
   "I can use you after tae: it wisna you A wis talkin tae."
  ],
  "words": [
   [
    "yer",
    "your",
    "det"
   ],
   [
    "you",
    "you (after tae)",
    "pron"
   ],
   [
    "hello",
    "hello",
    "intj"
   ],
   [
    "fit's",
    "what’s",
    "pron"
   ],
   [
    "hiv",
    "have",
    "v"
   ],
   [
    "hin",
    "had",
    "v"
   ],
   [
    "piece",
    "sandwich",
    "n"
   ],
   [
    "washin",
    "washing",
    "n"
   ],
   [
    "putten",
    "put",
    "v"
   ],
   [
    "smit",
    "give an illness to",
    "v"
   ],
   [
    "cald",
    "cold",
    "n"
   ],
   [
    "dae",
    "do",
    "v"
   ]
  ],
  "grammar": {
   "title": "Speaking to one person: ye, you and yer",
   "summary": "Scots addresses one person with ye and yer: Fit’s yer name?",
   "body": [
    "The sentences address a person with **ye** as the subject or object: **Whit did ye say?**, **Hiv ye hin yer piece theday?** and **Guid tae see ye !**. For your belonging to that person they give **yer**: **Fit’s yer name?** (“What’s your name?”) and **Ah’ve putten yer washin oot tae dry** (“I’ve put your washing out to dry”).",
    "After tae the sentences give **you**: **Na, it wisna you A wis talkin tae.** (“No, it wasn’t you I was talking to.”). The same sentence set has **Ah da want tae smit ye wi the cald!** with ye after smit.",
    "The word list marks yez, yiz and youz as plural-you forms in the dictionary."
   ],
   "ex": [
    [
     "Whit did ye say?",
     "What did you say?"
    ],
    [
     "Hello, ma name is José Silva. Fit's yer name?",
     "Hello. My name is José Silva. What's your name?"
    ],
    [
     "Hiv ye hin yer piece theday?",
     "Have you had your sandwich today?"
    ],
    [
     "Ah've putten yer washin oot tae dry.",
     "I've put your washing out to dry."
    ],
    [
     "Na, it wisna you A wis talkin tae.",
     "No, it wasn't you I was talking to."
    ],
    [
     "Ah da want tae smit ye wi the cald!",
     "I don't want to give you the cold!"
    ]
   ],
   "drills": [
    [
     "Say in Scots to one person: What did you say?",
     [
      "Whit did ye say?"
     ]
    ],
    [
     "Say in Scots: Hello. My name is José Silva. What’s your name?",
     [
      "Hello, ma name is José Silva. Fit's yer name?"
     ]
    ],
    [
     "Say in Scots to one person: Have you had your sandwich today?",
     [
      "Hiv ye hin yer piece theday?"
     ]
    ],
    [
     "Say in Scots: I’ve put your washing out to dry.",
     [
      "Ah've putten yer washin oot tae dry."
     ]
    ],
    [
     "Say in Scots: No, it wasn’t you I was talking to.",
     [
      "Na, it wisna you A wis talkin tae."
     ]
    ],
    [
     "Say in Scots: I don’t want to give you the cold!",
     [
      "Ah da want tae smit ye wi the cald!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ye an yer",
   "lines": [
    [
     "A",
     "Hello, ma name is José Silva. Fit's yer name?",
     "Hello. My name is José Silva. What's your name?"
    ],
    [
     "B",
     "Guid tae see ye !",
     "Good to see you!"
    ],
    [
     "A",
     "Hiv ye hin yer piece theday?",
     "Have you had your sandwich today?"
    ],
    [
     "B",
     "Whit did ye say?",
     "What did you say?"
    ],
    [
     "A",
     "Ah've putten yer washin oot tae dry.",
     "I've put your washing out to dry."
    ],
    [
     "B",
     "See ye efter.",
     "See you later."
    ]
   ],
   "qs": [
    {
     "q": "Which word means your in the first line?",
     "a": [
      "yer"
     ]
    },
    {
     "q": "What did A put out to dry?",
     "a": [
      "yer washin",
      "the washing"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter hame",
   "kind": "Letter",
   "paras": [
    [
     "Hello, ma name is José Silva. Fit's yer name? Guid tae see ye !",
     "Hello. My name is José Silva. What's your name? Good to see you!"
    ],
    [
     "Whit did ye say? Hiv ye hin yer piece theday?",
     "What did you say? Have you had your sandwich today?"
    ],
    [
     "Ah've putten yer washin oot tae dry. See ye efter.",
     "I've put your washing out to dry. See you later."
    ]
   ],
   "qs": [
    {
     "q": "Which word marks your in the first paragraph?",
     "a": [
      "yer"
     ]
    },
    {
     "q": "Which sentence says goodbye?",
     "a": [
      "See ye efter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short lines to one person you know. Ask their name, ask what they said and say you have put their washing out. Use ye and yer.",
   "sub": "Uses ye as subject or object and yer for your.",
   "use": [
    "yer",
    "washin"
   ],
   "model": [
    "Hello, ma name is José Silva. Fit's yer name? Whit did ye say? Ah've putten yer washin oot tae dry.",
    "The model addresses one person with ye and yer."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Greeting variants: Whit like?, Aight wee min? and Foo ye daein?",
  "goal": "Ask how someone is with the four wordings the sentences give and answer.",
  "can": [
   "I can ask Whit like? and Aight wee min?",
   "I can ask Foo ye daein theday? and An ye, hou’s aw wi ye?",
   "I can answer Jist rare."
  ],
  "words": [
   [
    "aight",
    "how (a greeting)",
    "adv"
   ],
   [
    "min",
    "man (addressed)",
    "n"
   ],
   [
    "foo",
    "how",
    "adv"
   ],
   [
    "theday",
    "today",
    "adv"
   ],
   [
    "hou's",
    "how is",
    "adv"
   ],
   [
    "like",
    "like",
    "n"
   ],
   [
    "aw",
    "all",
    "adv"
   ],
   [
    "wi",
    "with",
    "prep"
   ],
   [
    "daein",
    "doing",
    "v"
   ]
  ],
  "grammar": {
   "title": "Four ways to ask how someone is",
   "summary": "The sentences give four wordings for How are you?: Whit like?",
   "body": [
    "The English “How are you?” is glossed for four Scots wordings: **Whit like?**, **Aight wee min?**, **Foo ye daein theday?** (“How are you doing today?”) and **An ye, hou’s aw wi ye?** (“And you, how are you?”). Each starts with a different word for how or what: whit, aight, foo, hou’s.",
    "**Aight wee min?** adds **wee min**, a way of addressing the other person. **An ye, hou’s aw wi ye?** begins with **An ye** (“and you”) and so answers a question just put to the speaker.",
    "The sentences do not show which wording is used with whom. They show only that all four are attested and that **Jist rare.** (“Just fine.”) answers one of them."
   ],
   "ex": [
    [
     "Whit like?",
     "How are you?"
    ],
    [
     "Aight wee min?",
     "How are you?"
    ],
    [
     "Foo ye daein theday?",
     "How are you doing today?"
    ],
    [
     "An ye, hou's aw wi ye?",
     "And you, how are you?"
    ],
    [
     "Jist rare.",
     "Just fine."
    ],
    [
     "Guid tae see ye !",
     "Good to see you!"
    ]
   ],
   "drills": [
    [
     "Say in Scots: How are you? (with whit)",
     [
      "Whit like?"
     ]
    ],
    [
     "Say in Scots: How are you? (with aight and wee min)",
     [
      "Aight wee min?"
     ]
    ],
    [
     "Say in Scots: How are you doing today? (with foo)",
     [
      "Foo ye daein theday?"
     ]
    ],
    [
     "Say in Scots: And you, how are you? (with hou’s)",
     [
      "An ye, hou's aw wi ye?"
     ]
    ],
    [
     "Say in Scots: Just fine.",
     [
      "Jist rare."
     ]
    ],
    [
     "Say in Scots: Good to see you!",
     [
      "Guid tae see ye !"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hou’s aw wi ye?",
   "lines": [
    [
     "A",
     "Aight wee min?",
     "How are you?"
    ],
    [
     "B",
     "Jist rare.",
     "Just fine."
    ],
    [
     "A",
     "Foo ye daein theday?",
     "How are you doing today?"
    ],
    [
     "B",
     "Jist rare.",
     "Just fine."
    ],
    [
     "A",
     "An ye, hou's aw wi ye?",
     "And you, how are you?"
    ],
    [
     "B",
     "Guid tae see ye !",
     "Good to see you!"
    ]
   ],
   "qs": [
    {
     "q": "How does B answer the first question?",
     "a": [
      "Jist rare",
      "just fine"
     ]
    },
    {
     "q": "Which line starts with An ye?",
     "a": [
      "the fifth",
      "the second to last"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "A’m wantin, geez we: asking for food",
  "goal": "Ask for food in a shop and say what someone ate.",
  "can": [
   "I can say A’m wantin twa pund o jeelie.",
   "I can ask Geez we twa pehs.",
   "I can say what someone had for their tea."
  ],
  "words": [
   [
    "wantin",
    "wanting",
    "v"
   ],
   [
    "jeelie",
    "jelly",
    "n"
   ],
   [
    "pund",
    "pound",
    "n"
   ],
   [
    "geez",
    "give me",
    "v"
   ],
   [
    "pehs",
    "pies",
    "n"
   ],
   [
    "bridie",
    "bridie (a pastry)",
    "n"
   ],
   [
    "ingin",
    "onion",
    "n"
   ],
   [
    "plen",
    "plain",
    "adj"
   ],
   [
    "puckle",
    "a few",
    "n"
   ],
   [
    "ribbit",
    "rabbit",
    "n"
   ],
   [
    "roastit",
    "roasted",
    "v"
   ],
   [
    "tatties",
    "potatoes",
    "n"
   ]
  ],
  "grammar": {
   "title": "Asking for food: A’m wantin, Geez we",
   "summary": "Scots asks with A’m wantin or Geez we: A’m wantin twa pund o jeelie.",
   "body": [
    "A request can use **A’m wantin** plus an amount: **A’m wantin twa pund o jeelie.** (“I want two pounds of jelly.”). The weight word **pund** stays after twa.",
    "A shop request can start with **Geez we**: **Geez we twa pehs, ain plen bridie an an ingin ain an aw.** (“Please may I have two pies, a plain bridie and an onion one as well.”). The list is joined with **an**.",
    "To say what someone ate, the sentences use the past: **Jock roastit a ribbit an a puckle tatties for his tea.** (“Jock roasted a rabbit and a couple of potatoes for his dinner.”)."
   ],
   "ex": [
    [
     "A'm wantin twa pund o jeelie.",
     "I want two pounds of jelly."
    ],
    [
     "Geez we twa pehs, ain plen bridie an an ingin ain an aw.",
     "Please may I have two pies, a plain bridie and an onion one as well."
    ],
    [
     "Jock roastit a ribbit an a puckle tatties for his tea.",
     "Jock roasted a rabbit and a couple of potatoes for his dinner."
    ],
    [
     "Alistair hid a wee pucklie tae eat afore he gid hame.",
     "Alistair had a little bit to eat before he went home."
    ],
    [
     "Euan's piece wis made o' breid an jeely.",
     "Euan's sandwich was made of bread and jelly."
    ],
    [
     "We hid a plate fu' o' neeps an tatties.",
     "We had a plate full of swedes and potatoes."
    ]
   ],
   "drills": [
    [
     "Say in Scots: I want two pounds of jelly.",
     [
      "A'm wantin twa pund o jeelie."
     ]
    ],
    [
     "Say in Scots: Please may I have two pies, a plain bridie and an onion one as well.",
     [
      "Geez we twa pehs, ain plen bridie an an ingin ain an aw."
     ]
    ],
    [
     "Say in Scots: Jock roasted a rabbit and a couple of potatoes for his dinner.",
     [
      "Jock roastit a ribbit an a puckle tatties for his tea."
     ]
    ],
    [
     "Say in Scots: Alistair had a little bit to eat before he went home.",
     [
      "Alistair hid a wee pucklie tae eat afore he gid hame."
     ]
    ],
    [
     "Say in Scots: Euan’s sandwich was made of bread and jelly.",
     [
      "Euan's piece wis made o' breid an jeely."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the shop",
   "lines": [
    [
     "A",
     "A'm wantin twa pund o jeelie.",
     "I want two pounds of jelly."
    ],
    [
     "B",
     "Geez we twa pehs, ain plen bridie an an ingin ain an aw.",
     "Please may I have two pies, a plain bridie and an onion one as well."
    ],
    [
     "A",
     "Alistair hid a wee pucklie tae eat afore he gid hame.",
     "Alistair had a little bit to eat before he went home."
    ],
    [
     "B",
     "Jock roastit a ribbit an a puckle tatties for his tea.",
     "Jock roasted a rabbit and a couple of potatoes for his dinner."
    ],
    [
     "A",
     "We hid a plate fu' o' neeps an tatties.",
     "We had a plate full of swedes and potatoes."
    ],
    [
     "B",
     "Euan's piece wis made o' breid an jeely.",
     "Euan's sandwich was made of bread and jelly."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to buy first?",
     "a": [
      "jelly",
      "two pounds of jelly"
     ]
    },
    {
     "q": "What did Jock roast?",
     "a": [
      "a rabbit"
     ]
    }
   ]
  },
  "text": {
   "title": "Food an tea",
   "kind": "Story",
   "paras": [
    [
     "A'm wantin twa pund o jeelie. Geez we twa pehs, ain plen bridie an an ingin ain an aw.",
     "I want two pounds of jelly. Please may I have two pies, a plain bridie and an onion one as well."
    ],
    [
     "Jock roastit a ribbit an a puckle tatties for his tea. Alistair hid a wee pucklie tae eat afore he gid hame.",
     "Jock roasted a rabbit and a couple of potatoes for his dinner. Alistair had a little bit to eat before he went home."
    ],
    [
     "We hid a plate fu' o' neeps an tatties. Euan's piece wis made o' breid an jeely.",
     "We had a plate full of swedes and potatoes. Euan's sandwich was made of bread and jelly."
    ]
   ],
   "qs": [
    {
     "q": "What was Euan’s sandwich made of?",
     "a": [
      "bread and jelly"
     ]
    },
    {
     "q": "What did the family have on the plate?",
     "a": [
      "swedes and potatoes",
      "neeps and tatties"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Loons, lassies an bairns: describing people",
  "goal": "Name people and say how many children someone has with the attested words.",
  "can": [
   "I can say a lassie an a loon.",
   "I can say twa loons an twa lassies.",
   "I can call someone a coothie chiel."
  ],
  "words": [
   [
    "loons",
    "boys",
    "n"
   ],
   [
    "lassies",
    "girls",
    "n"
   ],
   [
    "lassie",
    "girl",
    "n"
   ],
   [
    "loon",
    "boy",
    "n"
   ],
   [
    "bairns",
    "children",
    "n"
   ],
   [
    "auld",
    "old",
    "adj"
   ],
   [
    "lass",
    "girl, young woman",
    "n"
   ],
   [
    "chiel",
    "young man",
    "n"
   ],
   [
    "coothie",
    "friendly",
    "adj"
   ],
   [
    "airmy",
    "army",
    "n"
   ],
   [
    "fleet",
    "navy",
    "n"
   ]
  ],
  "grammar": {
   "title": "People words: loon, lassie, chiel",
   "summary": "Scots names people with loon, lassie and chiel: Fiona an Jock hid twa bra bairns: a lassie an a loon.",
   "body": [
    "Children are named by sex in two sentences: **Fiona an Jock hid twa bra bairns: a lassie an a loon.** (“a girl and a boy”) and **He brocht up twa loons an twa lassies by hissel.** (“two boys and two girls on his own”). The plurals are **loons** and **lassies**.",
    "Adults and descriptions: **That auld lass** (“that old maid”) in **That auld lass can milk aw the kye up the loanin.**, and **He’s a richt coothie chiel.** (“He’s a very friendly young man”).",
    "One sentence uses the word leid in a definition: **A leid is a dialect wi an airmy an fleet.** (“A language is a dialect with an army and navy.”). It shows is joining two nouns."
   ],
   "ex": [
    [
     "Fiona an Jock hid twa bra bairns: a lassie an a loon.",
     "Fiona and Jock had two beautiful children: a girl and a boy."
    ],
    [
     "He brocht up twa loons an twa lassies by hissel.",
     "He brought up two boys and two girls on his own."
    ],
    [
     "That auld lass can milk aw the kye up the loanin.",
     "That old maid can milk all the cows up at the pasture."
    ],
    [
     "He's a richt coothie chiel.",
     "He's a very friendly young man."
    ],
    [
     "A leid is a dialect wi an airmy an fleet.",
     "A language is a dialect with an army and navy."
    ]
   ],
   "drills": [
    [
     "Say in Scots: Fiona and Jock had two beautiful children: a girl and a boy.",
     [
      "Fiona an Jock hid twa bra bairns: a lassie an a loon."
     ]
    ],
    [
     "Say in Scots: He brought up two boys and two girls on his own.",
     [
      "He brocht up twa loons an twa lassies by hissel."
     ]
    ],
    [
     "Say in Scots: That old maid can milk all the cows up at the pasture.",
     [
      "That auld lass can milk aw the kye up the loanin."
     ]
    ],
    [
     "Say in Scots: He’s a very friendly young man.",
     [
      "He's a richt coothie chiel."
     ]
    ],
    [
     "Say in Scots: A language is a dialect with an army and navy.",
     [
      "A leid is a dialect wi an airmy an fleet."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Whae’s whae",
   "lines": [
    [
     "A",
     "Fiona an Jock hid twa bra bairns: a lassie an a loon.",
     "Fiona and Jock had two beautiful children: a girl and a boy."
    ],
    [
     "B",
     "He brocht up twa loons an twa lassies by hissel.",
     "He brought up two boys and two girls on his own."
    ],
    [
     "A",
     "That auld lass can milk aw the kye up the loanin.",
     "That old maid can milk all the cows up at the pasture."
    ],
    [
     "B",
     "He's a richt coothie chiel.",
     "He's a very friendly young man."
    ],
    [
     "A",
     "A leid is a dialect wi an airmy an fleet.",
     "A language is a dialect with an army and navy."
    ],
    [
     "B",
     "Morag brocht fower freends hame fae scale.",
     "Morag brought four friends home from school."
    ]
   ],
   "qs": [
    {
     "q": "How many children did Fiona and Jock have?",
     "a": [
      "two"
     ]
    },
    {
     "q": "What does the last line say Morag brought home?",
     "a": [
      "four friends"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about a family. Say how many boys and girls there are and call one person a coothie chiel. Use loons, lassies and chiel.",
   "sub": "Uses loons, lassies and coothie chiel with the attested plurals.",
   "use": [
    "loons",
    "chiel"
   ],
   "model": [
    "Fiona an Jock hid twa bra bairns: a lassie an a loon. He brocht up twa loons an twa lassies by hissel. He's a richt coothie chiel.",
    "The model counts children with loon and lassie and describes a man with coothie chiel."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Affa, fell, feard: strong feelings",
  "goal": "Say that something is awful, very windy or frightening with the attested words.",
  "can": [
   "I can say It’s an affa yoke.",
   "I can say Thon sweeties are affa dear.",
   "I can say he wis feard o beasties."
  ],
  "words": [
   [
    "affa",
    "very, awful",
    "adv"
   ],
   [
    "fleg",
    "fright",
    "n"
   ],
   [
    "feard",
    "afraid",
    "adj"
   ],
   [
    "beasties",
    "insects",
    "n"
   ],
   [
    "forkytail",
    "earwig",
    "n"
   ],
   [
    "teuch",
    "tough",
    "adj"
   ],
   [
    "yoke",
    "hassle",
    "n"
   ],
   [
    "cha",
    "chew",
    "v"
   ],
   [
    "fell",
    "very",
    "adv"
   ],
   [
    "windy",
    "windy",
    "adj"
   ],
   [
    "sweeties",
    "sweets",
    "n"
   ]
  ],
  "grammar": {
   "title": "Intensifiers: affa and fell",
   "summary": "Scots strengthens with affa and fell: It’s fell windy theday.",
   "body": [
    "**Affa** strengthens an adjective or noun: **Thon sweeties are affa dear.** (“Those sweets are awfully dear.”) and **It’s an affa yoke.** (“It’s an awful hassle.”). In **Thon meat’s affa teuch; it’s an affa yoke tae cha.** it appears twice.",
    "**Fell** does the same job in **It’s fell windy theday.** (“It’s very windy today.”).",
    "Fear is told with **fleg** and **feard**: **The forkytail gied Jock a fleg - he wis feard o’ beasties.** (“The earwig gave Jock a scare - he was afraid of insects.”)."
   ],
   "ex": [
    [
     "It's an affa yoke.",
     "It's an awful hassle."
    ],
    [
     "Thon sweeties are affa dear.",
     "Those sweets are awfully dear."
    ],
    [
     "It's fell windy theday.",
     "It's very windy today."
    ],
    [
     "Thon meat's affa teuch; it's an affa yoke tae cha.",
     "That meat's awfully tough; it's very difficult to chew."
    ],
    [
     "The forkytail gied Jock a fleg - he wis feard o' beasties.",
     "The earwig gave Jock a scare - he was afraid of insects."
    ]
   ],
   "drills": [
    [
     "Say in Scots: It’s an awful hassle.",
     [
      "It's an affa yoke."
     ]
    ],
    [
     "Say in Scots: Those sweets are awfully dear.",
     [
      "Thon sweeties are affa dear."
     ]
    ],
    [
     "Say in Scots: It’s very windy today.",
     [
      "It's fell windy theday."
     ]
    ],
    [
     "Say in Scots: That meat’s awfully tough; it’s very difficult to chew.",
     [
      "Thon meat's affa teuch; it's an affa yoke tae cha."
     ]
    ],
    [
     "Say in Scots: The earwig gave Jock a scare - he was afraid of insects.",
     [
      "The forkytail gied Jock a fleg - he wis feard o' beasties."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Affa weather",
   "lines": [
    [
     "A",
     "It's fell windy theday.",
     "It's very windy today."
    ],
    [
     "B",
     "Thon sweeties are affa dear.",
     "Those sweets are awfully dear."
    ],
    [
     "A",
     "Thon meat's affa teuch; it's an affa yoke tae cha.",
     "That meat's awfully tough; it's very difficult to chew."
    ],
    [
     "B",
     "It's an affa yoke.",
     "It's an awful hassle."
    ],
    [
     "A",
     "The forkytail gied Jock a fleg - he wis feard o' beasties.",
     "The earwig gave Jock a scare - he was afraid of insects."
    ],
    [
     "B",
     "Jock was gey sweir tae ging tae the toon.",
     "Jock was very reluctant to go to the town."
    ]
   ],
   "qs": [
    {
     "q": "What is very windy?",
     "a": [
      "today"
     ]
    },
    {
     "q": "What gave Jock a scare?",
     "a": [
      "an earwig",
      "the forkytail"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Wording variants: A, Ah, I and the wordings dinnae and nae fain",
  "goal": "Match the attested wordings for I don’t know and I don’t like this.",
  "can": [
   "I can say A didnae ken and I dinnae ken.",
   "I can say Ah dinnae like this and Am nae fain ae this.",
   "I can say Ah ca be fashed."
  ],
  "words": [
   [
    "didnae",
    "didn’t",
    "v"
   ],
   [
    "dinnae",
    "don’t",
    "v"
   ],
   [
    "fain",
    "fond",
    "adj"
   ],
   [
    "nae",
    "not",
    "adv"
   ],
   [
    "ae",
    "of",
    "prep"
   ],
   [
    "ca",
    "can’t",
    "v"
   ],
   [
    "fashed",
    "bothered",
    "adj"
   ],
   [
    "am",
    "I’m",
    "v"
   ],
   [
    "ah",
    "I (Ah)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Two wordings for the same meaning",
   "summary": "The same English is given in two Scots wordings: Ah dinnae like this and Am nae fain ae this.",
   "body": [
    "The English “I don’t like this” is glossed for two sentences: **Ah dinnae like this.** and **Am nae fain ae this.** The first uses the verb like with **dinnae**; the second uses **nae fain ae** (“not fond of”).",
    "For “I don’t know” the sentences give **A didnae ken.** (“I didn’t know.”) and **I dinnae ken.** (“I don’t know.”). The speaker word changes among **A**, **Ah** and **I**, while **ken** stays.",
    "**Ah ca be fashed.** (“I can’t be bothered.”) uses fashed with ca. The sentences show the variety but not who says which."
   ],
   "ex": [
    [
     "A didnae ken.",
     "I didn't know."
    ],
    [
     "I dinnae ken.",
     "I don't know."
    ],
    [
     "Ah dinnae like this.",
     "I don't like this."
    ],
    [
     "Am nae fain ae this.",
     "I don't like this."
    ],
    [
     "Ah ca be fashed.",
     "I can't be bothered."
    ]
   ],
   "drills": [
    [
     "Say in Scots: I didn’t know. (with A)",
     [
      "A didnae ken."
     ]
    ],
    [
     "Say in Scots: I don’t know. (with I)",
     [
      "I dinnae ken."
     ]
    ],
    [
     "Say in Scots: I don’t like this. (with dinnae)",
     [
      "Ah dinnae like this."
     ]
    ],
    [
     "Say in Scots: I don’t like this. (with nae fain)",
     [
      "Am nae fain ae this."
     ]
    ],
    [
     "Say in Scots: I can’t be bothered.",
     [
      "Ah ca be fashed."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ken an dinnae ken",
   "lines": [
    [
     "A",
     "A didnae ken.",
     "I didn't know."
    ],
    [
     "B",
     "I dinnae ken.",
     "I don't know."
    ],
    [
     "A",
     "Ah dinnae like this.",
     "I don't like this."
    ],
    [
     "B",
     "Am nae fain ae this.",
     "I don't like this."
    ],
    [
     "A",
     "Ah ca be fashed.",
     "I can't be bothered."
    ],
    [
     "B",
     "Whit did ye say?",
     "What did you say?"
    ]
   ],
   "qs": [
    {
     "q": "Which line says “not fond of this”?",
     "a": [
      "the fourth",
      "Am nae fain ae this"
     ]
    },
    {
     "q": "Which speaker word does the first line use?",
     "a": [
      "A"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dae ye want …? and Should …?: asking about a choice",
  "goal": "Ask yes or no questions about a vote with the attested wordings.",
  "can": [
   "I can ask Dae ye want Catalonie tae acome …?",
   "I can ask Should the Unitit Kinrick remain …?",
   "I can say or leave a union with remain and leave."
  ],
  "words": [
   [
    "republic",
    "republic",
    "n"
   ],
   [
    "state",
    "state",
    "n"
   ],
   [
    "independent",
    "independent",
    "adj"
   ],
   [
    "member",
    "member",
    "n"
   ],
   [
    "union",
    "union",
    "n"
   ],
   [
    "leave",
    "leave",
    "v"
   ],
   [
    "remain",
    "remain",
    "v"
   ],
   [
    "should",
    "should",
    "v"
   ],
   [
    "catalonie",
    "Catalonia",
    "n"
   ],
   [
    "acome",
    "become",
    "v"
   ],
   [
    "unitit",
    "united",
    "adj"
   ],
   [
    "kinrick",
    "kingdom",
    "n"
   ]
  ],
  "grammar": {
   "title": "Questions about a choice: dae ye want and should",
   "summary": "A ballot question begins with Dae ye want or Should: Should the Unitit Kinrick remain a member o the European Union?",
   "body": [
    "One question begins with **Dae ye want** and then the thing wanted: **Dae ye want Catalonie tae acome an independent state in the form o a republic?** (“Do you want Catalonia to become an independent state in the form of a republic?”). The change is told with **tae acome**.",
    "The other begins with **Should**: **Should the Unitit Kinrick remain a member o the European Union or leave the European Union?** (“Should the United Kingdom remain a member of the European Union or leave the European Union?”). The two choices are joined by **or**.",
    "Both are yes or no questions that start with a helping word. The sentences give no further rules for them."
   ],
   "ex": [
    [
     "Dae ye want Catalonie tae acome an independent state in the form o a republic?",
     "Do you want Catalonia to become an independent state in the form of a republic?"
    ],
    [
     "Should the Unitit Kinrick remain a member o the European Union or leave the European Union?",
     "Should the United Kingdom remain a member of the European Union or leave the European Union?"
    ],
    [
     "Whit did ye say?",
     "What did you say?"
    ],
    [
     "Fit ye spikkin aboot?",
     "What are you talking about?"
    ]
   ],
   "drills": [
    [
     "Say in Scots: Do you want Catalonia to become an independent state in the form of a republic?",
     [
      "Dae ye want Catalonie tae acome an independent state in the form o a republic?"
     ]
    ],
    [
     "Say in Scots: Should the United Kingdom remain a member of the European Union or leave the European Union?",
     [
      "Should the Unitit Kinrick remain a member o the European Union or leave the European Union?"
     ]
    ],
    [
     "Say in Scots: What did you say?",
     [
      "Whit did ye say?"
     ]
    ],
    [
     "Say in Scots: What are you talking about?",
     [
      "Fit ye spikkin aboot?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A vote",
   "lines": [
    [
     "A",
     "Dae ye want Catalonie tae acome an independent state in the form o a republic?",
     "Do you want Catalonia to become an independent state in the form of a republic?"
    ],
    [
     "B",
     "Should the Unitit Kinrick remain a member o the European Union or leave the European Union?",
     "Should the United Kingdom remain a member of the European Union or leave the European Union?"
    ],
    [
     "A",
     "Whit did ye say?",
     "What did you say?"
    ],
    [
     "B",
     "Fit ye spikkin aboot?",
     "What are you talking about?"
    ],
    [
     "A",
     "Whit did A tell ye?",
     "What did I tell you?"
    ],
    [
     "B",
     "An whaur's ma camera?",
     "And where's my camera?"
    ]
   ],
   "qs": [
    {
     "q": "Which country is named in the first line?",
     "a": [
      "Catalonia"
     ]
    },
    {
     "q": "How many choices does the second line give?",
     "a": [
      "two",
      "remain or leave"
     ]
    }
   ]
  },
  "text": {
   "title": "Twa ballot questions",
   "kind": "Article",
   "paras": [
    [
     "Dae ye want Catalonie tae acome an independent state in the form o a republic? Should the Unitit Kinrick remain a member o the European Union or leave the European Union?",
     "Do you want Catalonia to become an independent state in the form of a republic? Should the United Kingdom remain a member of the European Union or leave the European Union?"
    ],
    [
     "Whit did ye say? Fit ye spikkin aboot?",
     "What did you say? What are you talking about?"
    ]
   ],
   "qs": [
    {
     "q": "What choices does the second ballot question offer?",
     "a": [
      "remain or leave"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences. Ask two ballot questions of your own in the attested wordings and ask one friend what they said.",
   "sub": "Uses Dae ye want and Should in questions with or.",
   "use": [
    "remain",
    "leave"
   ],
   "model": [
    "Dae ye want Catalonie tae acome an independent state in the form o a republic? Should the Unitit Kinrick remain a member o the European Union or leave the European Union? Whit did ye say?",
    "The model asks two questions with Dae ye want and Should, then asks what was said."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Rights in writing: mayna, arisan and contrair til",
  "goal": "Read a rights clause with mayna and arisan and build sentences from its parts.",
  "can": [
   "I can read This richt mayna be cried on …",
   "I can name the parts: arisan ower the heids o and contrair til.",
   "I can write about rights with the attested words."
  ],
  "words": [
   [
    "mayna",
    "may not",
    "v"
   ],
   [
    "cried",
    "called, invoked",
    "v"
   ],
   [
    "prosecutions",
    "prosecutions",
    "n"
   ],
   [
    "genuinely",
    "genuinely",
    "adv"
   ],
   [
    "arisan",
    "arising",
    "v"
   ],
   [
    "heids",
    "heads, kinds",
    "n"
   ],
   [
    "nonpolitical",
    "non-political",
    "adj"
   ],
   [
    "crimes",
    "crimes",
    "n"
   ],
   [
    "acts",
    "acts",
    "n"
   ],
   [
    "contrair",
    "contrary",
    "adj"
   ],
   [
    "til",
    "to",
    "prep"
   ],
   [
    "purposes",
    "purposes",
    "n"
   ],
   [
    "principles",
    "principles",
    "n"
   ],
   [
    "nations",
    "nations",
    "n"
   ]
  ],
  "grammar": {
   "title": "A rights clause: mayna, arisan, contrair til",
   "summary": "A rights clause says what may not be done: This richt mayna be cried on …",
   "body": [
    "The one C1 sentence in the corpus is a rights clause: **This richt mayna be cried on in the case o prosecutions genuinely arisan ower the heids o nonpolitical crimes or o acts contrair til the purposes and principles o the Unitit Nations.** Its English is “This right may not be invoked in the case of prosecutions genuinely arising from non-political crimes or from acts contrary to the purposes and principles of the United Nations.”",
    "**Mayna** ends in -na like the forms the course already shows (dinna, canna) and means “may not”. **Be cried on** is the passive “be invoked”. **Genuinely arisan ower the heids o** means arising from and **contrair til** means contrary to; the two kinds of act are joined by **or o**.",
    "The sentence is the only one of its kind in the sentences, so this unit teaches reading it, not a wider rule."
   ],
   "ex": [
    [
     "This richt mayna be cried on in the case o prosecutions genuinely arisan ower the heids o nonpolitical crimes or o acts contrair til the purposes and principles o the Unitit Nations.",
     "This right may not be invoked in the case of prosecutions genuinely arising from non-political crimes or from acts contrary to the purposes and principles of the United Nations."
    ],
    [
     "Should the Unitit Kinrick remain a member o the European Union or leave the European Union?",
     "Should the United Kingdom remain a member of the European Union or leave the European Union?"
    ],
    [
     "Dae ye want Catalonie tae acome an independent state in the form o a republic?",
     "Do you want Catalonia to become an independent state in the form of a republic?"
    ],
    [
     "A leid is a dialect wi an airmy an fleet.",
     "A language is a dialect with an army and navy."
    ]
   ],
   "drills": [
    [
     "Say in Scots: This right may not be invoked in the case of prosecutions genuinely arising from non-political crimes or from acts contrary to the purposes and principles of the United Nations.",
     [
      "This richt mayna be cried on in the case o prosecutions genuinely arisan ower the heids o nonpolitical crimes or o acts contrair til the purposes and principles o the Unitit Nations."
     ]
    ],
    [
     "Say in Scots: Should the United Kingdom remain a member of the European Union or leave the European Union?",
     [
      "Should the Unitit Kinrick remain a member o the European Union or leave the European Union?"
     ]
    ],
    [
     "Say in Scots: Do you want Catalonia to become an independent state in the form of a republic?",
     [
      "Dae ye want Catalonie tae acome an independent state in the form o a republic?"
     ]
    ],
    [
     "Say in Scots: A language is a dialect with an army and navy.",
     [
      "A leid is a dialect wi an airmy an fleet."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rights an questions",
   "lines": [
    [
     "A",
     "Dae ye want Catalonie tae acome an independent state in the form o a republic?",
     "Do you want Catalonia to become an independent state in the form of a republic?"
    ],
    [
     "B",
     "Should the Unitit Kinrick remain a member o the European Union or leave the European Union?",
     "Should the United Kingdom remain a member of the European Union or leave the European Union?"
    ],
    [
     "A",
     "This richt mayna be cried on in the case o prosecutions genuinely arisan ower the heids o nonpolitical crimes or o acts contrair til the purposes and principles o the Unitit Nations.",
     "This right may not be invoked in the case of prosecutions genuinely arising from non-political crimes or from acts contrary to the purposes and principles of the United Nations."
    ],
    [
     "B",
     "Whit did ye say?",
     "What did you say?"
    ],
    [
     "A",
     "A leid is a dialect wi an airmy an fleet.",
     "A language is a dialect with an army and navy."
    ],
    [
     "B",
     "Whit's this ?",
     "What's this?"
    ]
   ],
   "qs": [
    {
     "q": "Which line is the rights clause?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "text": {
   "title": "Whit the richt says",
   "kind": "Article",
   "paras": [
    [
     "This richt mayna be cried on in the case o prosecutions genuinely arisan ower the heids o nonpolitical crimes or o acts contrair til the purposes and principles o the Unitit Nations. Should the Unitit Kinrick remain a member o the European Union or leave the European Union?",
     "This right may not be invoked in the case of prosecutions genuinely arising from non-political crimes or from acts contrary to the purposes and principles of the United Nations. Should the United Kingdom remain a member of the European Union or leave the European Union?"
    ],
    [
     "Dae ye want Catalonie tae acome an independent state in the form o a republic? A leid is a dialect wi an airmy an fleet.",
     "Do you want Catalonia to become an independent state in the form of a republic? A language is a dialect with an army and navy."
    ]
   ],
   "qs": [
    {
     "q": "What may not be invoked?",
     "a": [
      "the right",
      "this right"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences using the attested wording: state the rights clause, then ask one question about a union and one about a state.",
   "sub": "Uses mayna in the clause and the question wordings.",
   "use": [
    "mayna",
    "nations"
   ],
   "model": [
    "This richt mayna be cried on in the case o prosecutions genuinely arisan ower the heids o nonpolitical crimes or o acts contrair til the purposes and principles o the Unitit Nations. Should the Unitit Kinrick remain a member o the European Union or leave the European Union? Dae ye want Catalonie tae acome an independent state in the form o a republic?",
    "The model states the clause and then asks two questions."
   ]
  }
 }
]);
