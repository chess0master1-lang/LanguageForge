import { advBlock } from './_adv.js';

// Nigerian Pidgin B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PCM = advBlock('pcm', 24, [
 {
  "level": "A1",
  "title": "Wetin, who, shey: asking questions",
  "goal": "Ask simple questions with question words, with shey and abi, and with a rising voice.",
  "can": [
   "Ask questions with wetin, who, where and how many",
   "Ask yes/no questions with shey at the start or abi at the end",
   "Ask how something was done with How you take do am?"
  ],
  "words": [
   [
    "who",
    "who",
    "pron"
   ],
   [
    "where",
    "where",
    "adv"
   ],
   [
    "how many",
    "how many",
    "phrase"
   ],
   [
    "shey",
    "is it that, do (starts a yes/no question)",
    "particle"
   ],
   [
    "abi",
    "right?, isn't it? (ends a question)",
    "particle"
   ],
   [
    "understand",
    "understand",
    "v"
   ],
   [
    "help",
    "help",
    "v"
   ],
   [
    "mamaput",
    "cheap food stall, cafeteria",
    "n"
   ],
   [
    "pay",
    "pay",
    "v"
   ]
  ],
  "grammar": {
   "title": "Asking questions",
   "summary": "Put the question word first and keep the normal word order: Who go help? means Who will help?",
   "body": [
    "A question word such as **wetin** (what), **who**, **where** or **how many** comes at the start of the sentence, and the rest keeps the order of an ordinary statement. Compare **Who go help?** (Who will help?) and **Wetin I go do?** (What can I do?).",
    "**Where** works the same way: **Where im dey see di money?** asks where he gets the money. **How many** can stand with just a noun: **How many cows?**",
    "A yes/no question can be an ordinary sentence said with a rising voice. **You no understand?** (You don't understand?) and **Na children food?** (Is it food for children?) have no special question word at all.",
    "You can open a yes/no question with **shey**: **Shey una understand?** (Do you all understand?). You can also close a sentence with **abi** to ask for agreement: **Na person wey sit down abi?** (It's the one who sat down, right?).",
    "To ask how something was done, the attested sentence **How you take do am?** (How did you do it?) puts **take** between the person and the verb. Learn it as a whole phrase."
   ],
   "ex": [
    [
     "Who go help?",
     "Who will help?"
    ],
    [
     "Wetin I go do?",
     "What can I do?"
    ],
    [
     "Shey una understand?",
     "Do you (all) understand?"
    ],
    [
     "Where im dey see di money?",
     "Where does he get the money?"
    ],
    [
     "How you take do am?",
     "How did you do it?"
    ],
    [
     "You no understand?",
     "You don't understand?"
    ]
   ],
   "drills": [
    [
     "Ask a group in Nigerian Pidgin, starting with shey: Do you understand?",
     [
      "Shey una understand?"
     ]
    ],
    [
     "Ask in Nigerian Pidgin: Who will help?",
     [
      "Who go help?"
     ]
    ],
    [
     "Ask in Nigerian Pidgin: What can I do?",
     [
      "Wetin I go do?"
     ]
    ],
    [
     "Ask in Nigerian Pidgin: How did you do it?",
     [
      "How you take do am?"
     ]
    ],
    [
     "Ask in Nigerian Pidgin: Where does he get the money?",
     [
      "Where im dey see di money?"
     ]
    ],
    [
     "Ask in Nigerian Pidgin: How many cows?",
     [
      "How many cows?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wetin we go do?",
   "lines": [
    [
     "A",
     "Ah babe, how far?",
     "Ah, babe, how are you?"
    ],
    [
     "B",
     "I dey wait! Wetin I go do?",
     "I'm waiting! What can I do?"
    ],
    [
     "A",
     "Moh we go mamaput.",
     "Let's go to the cafeteria."
    ],
    [
     "B",
     "Who go pay?",
     "Who will pay?"
    ],
    [
     "A",
     "I go pay. Who no wan chop food?",
     "I will pay. Who doesn't want to eat?"
    ],
    [
     "B",
     "Na so o! We go chop well, well.",
     "That's right! We will eat really well."
    ]
   ],
   "qs": [
    {
     "q": "Where does A suggest they go?",
     "a": [
      "to the mamaput",
      "to the cafeteria",
      "mamaput"
     ]
    },
    {
     "q": "Who will pay?",
     "a": [
      "A",
      "speaker A"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "I like, I wan, I need",
  "goal": "Say what you like, love, want and need.",
  "can": [
   "Say what you like or love with like and love: I love di job",
   "Say what you want to do with wan: I wan comot",
   "Say what you need with need: We need anoder country"
  ],
  "words": [
   [
    "like",
    "like",
    "v"
   ],
   [
    "love",
    "love",
    "v"
   ],
   [
    "need",
    "need",
    "v"
   ],
   [
    "comot",
    "leave, go out",
    "v"
   ],
   [
    "job",
    "job",
    "n"
   ],
   [
    "state",
    "state",
    "n"
   ],
   [
    "anoder",
    "another",
    "adj"
   ],
   [
    "country",
    "country",
    "n"
   ],
   [
    "starch",
    "starch (a swallow food)",
    "n"
   ],
   [
    "well, well",
    "a lot, really well",
    "adv"
   ],
   [
    "pleasure",
    "pleasure",
    "n"
   ]
  ],
  "grammar": {
   "title": "Likes, wants and needs",
   "summary": "Use wan before a verb to say what you want to do: I wan comot means I want to leave.",
   "body": [
    "**Like** and **love** take a thing straight after them, with no extra word: **I like dis state** (I like this state), **I love di job** (I love the job).",
    "**Wan** goes before another verb to say what you want to do: **I wan comot** (I want to leave), **I wan go dere** (I want to go there).",
    "**Need** takes a thing: **We need anoder country** (We need another country).",
    "To say you like something a lot, add **well, well** at the end; with a habit, **dey** comes before the verb: **I dey like starch well, well** (I like starch a lot).",
    "Put **no** before the verb for the negative. In a question it sounds like a challenge: **Who no like pleasure?** (Who doesn't like pleasure?)."
   ],
   "ex": [
    [
     "I like dis state.",
     "I like this state."
    ],
    [
     "I love di job.",
     "I love the job."
    ],
    [
     "I wan comot.",
     "I want to leave."
    ],
    [
     "We need anoder country.",
     "We need another country."
    ],
    [
     "I dey like starch well, well.",
     "I like starch a lot."
    ],
    [
     "Who no like pleasure?",
     "Who doesn't like pleasure?"
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: I like this state.",
     [
      "I like dis state."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I love the job.",
     [
      "I love di job."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I want to leave.",
     [
      "I wan comot."
     ]
    ],
    [
     "Say in Nigerian Pidgin: We need another country.",
     [
      "We need anoder country."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I want to go there.",
     [
      "I wan go dere."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I like starch a lot.",
     [
      "I dey like starch well, well."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I no wan chop",
   "lines": [
    [
     "A",
     "Moh we go mamaput.",
     "Let's go to the cafeteria."
    ],
    [
     "B",
     "I no wan chop food. I wan sleep.",
     "I don't want to eat. I want to sleep."
    ],
    [
     "A",
     "Who no wan chop food?",
     "Who doesn't want to eat?"
    ],
    [
     "B",
     "Abeg, I wan comot.",
     "Please, I want to leave."
    ],
    [
     "A",
     "Una go like am.",
     "You (all) will like it."
    ],
    [
     "B",
     "Okay, I go do am.",
     "Okay, I'll do it."
    ],
    [
     "A",
     "We go chop well, well.",
     "We will eat really well."
    ]
   ],
   "qs": [
    {
     "q": "What does B say he wants to do at first?",
     "a": [
      "sleep",
      "to sleep"
     ]
    },
    {
     "q": "Does B agree in the end?",
     "a": [
      "yes",
      "yes, he says okay"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note about what you like, what you love, what you want to do and what you need.",
   "sub": "A good answer uses like or love with a thing, wan before a verb, and need with a thing.",
   "use": [
    "like",
    "love",
    "need"
   ],
   "model": [
    "I like dis state. I love di job. I dey like starch well, well. I wan go dere. We need anoder country.",
    "The model uses like and love with a noun, wan before a verb, and need with a noun, and adds well, well for emphasis."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Because: giving reasons",
  "goal": "Give simple reasons with because and ask why.",
  "can": [
   "Give a reason with because: Because banga na natural oil",
   "Ask why with why: Why I no go go tell?",
   "Soften a reason with you know: Because you know, motor na iron"
  ],
  "words": [
   [
    "because",
    "because",
    "conj"
   ],
   [
    "why",
    "why",
    "adv"
   ],
   [
    "nobody",
    "nobody",
    "pron"
   ],
   [
    "describe",
    "describe",
    "v"
   ],
   [
    "iron",
    "iron",
    "n"
   ],
   [
    "natural",
    "natural",
    "adj"
   ],
   [
    "oil",
    "oil",
    "n"
   ],
   [
    "banga",
    "banga (palm-nut soup)",
    "n"
   ],
   [
    "palm fruit",
    "palm fruit",
    "n"
   ],
   [
    "weather",
    "weather",
    "n"
   ],
   [
    "place",
    "place",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving reasons and explanations",
   "summary": "Start a reason with because: Because banga na natural oil means Because banga is natural oil.",
   "body": [
    "**Because** introduces a reason. In speech the reason often stands on its own as an answer: **Because nobody fit describe am** (Because nobody could describe it).",
    "The reason can be a simple **na** sentence: **Because banga na natural oil** (Because banga is natural oil).",
    "Speakers often add **you know** after **because** to share the reason as common knowledge: **Because you know, motor na iron** (Because, you know, motor vehicles are made of iron).",
    "To ask for a reason, put **why** first: **Why I no go go tell?** (Why won't I report it?). The answer then starts with **because**.",
    "A reason can also follow the main statement in the same sentence: **No need of palm oil because di palm fruit go bring palm oil out** (You don't need palm oil because the palm fruits will let out oil)."
   ],
   "ex": [
    [
     "Because banga na natural oil.",
     "Because banga is natural oil."
    ],
    [
     "Because nobody fit describe am.",
     "Because nobody could describe it."
    ],
    [
     "Because you know, motor na iron.",
     "Because, you know, motor vehicles are made of iron."
    ],
    [
     "Why I no go go tell?",
     "Why won't I report it?"
    ],
    [
     "No need of palm oil because di palm fruit go bring palm oil out.",
     "You don't need to add palm oil because the palm fruits will let out palm oil."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: Because banga is natural oil.",
     [
      "Because banga na natural oil."
     ]
    ],
    [
     "Say in Nigerian Pidgin: Because nobody could describe it.",
     [
      "Because nobody fit describe am."
     ]
    ],
    [
     "Say in Nigerian Pidgin: Because, you know, motor vehicles are made of iron.",
     [
      "Because you know, motor na iron."
     ]
    ],
    [
     "Ask in Nigerian Pidgin: Why won't I report it?",
     [
      "Why I no go go tell?"
     ]
    ],
    [
     "Say in Nigerian Pidgin: You don't need to add palm oil because the palm fruits will let out palm oil.",
     [
      "No need of palm oil because di palm fruit go bring palm oil out."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why you like Abuja?",
   "lines": [
    [
     "A",
     "Why you like Abuja?",
     "Why do you like Abuja?"
    ],
    [
     "B",
     "Abuja na very good place to stay.",
     "Abuja is a very good place to stay."
    ],
    [
     "A",
     "Why you no dey Lagos again?",
     "Why aren't you in Lagos any more?"
    ],
    [
     "B",
     "Because nobody fit describe di wahala for Lagos.",
     "Because nobody can describe the trouble in Lagos."
    ],
    [
     "A",
     "And di weather?",
     "And the weather?"
    ],
    [
     "B",
     "Na better weather dey here.",
     "The weather is good here."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live now?",
     "a": [
      "Abuja",
      "in Abuja"
     ]
    },
    {
     "q": "What does B say about the weather?",
     "a": [
      "it is good",
      "the weather is good here"
     ]
    }
   ]
  },
  "text": {
   "title": "Why I like banga",
   "kind": "Story",
   "paras": [
    [
     "Na Warri girl I be. I dey like starch well, well. Na starch na im go wit banga.",
     "I am a Warri girl. I like starch a lot. Starch is what goes with banga."
    ],
    [
     "Banga no need palm oil. Because banga na natural oil. No need of palm oil because di palm fruit go bring palm oil out.",
     "Banga does not need palm oil. Because banga is natural oil. You don't need to add palm oil because the palm fruits will let out palm oil."
    ],
    [
     "After e don, you go con put your ugwu, or waterleaf. We go chop well, well. Who no like pleasure?",
     "When it's done, you will put in your ugwu (fluted pumpkin), or waterleaf. We will eat really well. Who doesn't like pleasure?"
    ]
   ],
   "qs": [
    {
     "q": "Why does banga not need palm oil?",
     "a": [
      "because it is natural oil",
      "the palm fruit brings out the oil"
     ]
    },
    {
     "q": "What goes with banga?",
     "a": [
      "starch"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend explaining why you like a food or a place, giving at least two reasons with because.",
   "sub": "A good answer names the food or place, gives two reasons with because, and can ask a why question.",
   "use": [
    "because",
    "natural",
    "oil"
   ],
   "model": [
    "Abuja na very good place to stay. Na better weather dey here. I dey like starch well, well. Because banga na natural oil. Who no like pleasure?",
    "The model gives a place and a food, and explains the food with a because sentence."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Con and naim: telling a story in order",
  "goal": "Narrate past events in sequence with con, naim and after.",
  "can": [
   "Link events with con: We con go dere, we con meet di man",
   "Mark the result or the moment with naim: Naim I comot for dere",
   "Place an event in time with after: And after one week, dem sack am o"
  ],
  "words": [
   [
    "con",
    "then (marks the next event)",
    "particle"
   ],
   [
    "naim",
    "so then, that's when",
    "particle"
   ],
   [
    "after",
    "after",
    "prep"
   ],
   [
    "week",
    "week",
    "n"
   ],
   [
    "sack",
    "dismiss from a job",
    "v"
   ],
   [
    "meet",
    "meet",
    "v"
   ],
   [
    "enter",
    "get into (a vehicle)",
    "v"
   ],
   [
    "collect",
    "take, receive",
    "v"
   ],
   [
    "radio station",
    "radio station",
    "n"
   ],
   [
    "learn",
    "learn",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "Put con before each new event: We con go dere, we con meet di man means So we went there and met the man.",
   "body": [
    "In a story, **con** goes before the verb to show that this is the next thing that happened: **We con go dere, we con meet di man** (So we went there and met the man).",
    "**Con** can join a chain of verbs for one journey: **Two of us con enter motor come Abuja** (So the two of us got on the bus for Abuja). Here **come** points to the destination.",
    "**Naim** at the start of a clause means 'so then' or 'that's when': **Naim I comot for dere** (So I left), **So naim I meet di man** (That's when I met the man).",
    "**After** plus a time phrase moves the story forward: **And after one week, dem sack am o** (And he was sacked after one week).",
    "Two short clauses side by side can also give the order of events, with no linking word: **Di woman give me something, I collect am** (The woman gave me something and I took it)."
   ],
   "ex": [
    [
     "We con go dere, we con meet di man.",
     "So we went there and met the guy."
    ],
    [
     "Two of us con enter motor come Abuja.",
     "So the two of us got on the bus for Abuja."
    ],
    [
     "Naim I comot for dere.",
     "So I left."
    ],
    [
     "So naim I meet di man.",
     "That's when I met the man."
    ],
    [
     "And after one week, dem sack am o.",
     "And he was sacked after one week."
    ],
    [
     "Di woman give me something, I collect am.",
     "The woman gave me something and I took it."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: So we went there and met the man.",
     [
      "We con go dere, we con meet di man."
     ]
    ],
    [
     "Say in Nigerian Pidgin: And he was sacked after one week.",
     [
      "And after one week, dem sack am o.",
      "And after one week, dem sack am."
     ]
    ],
    [
     "Say in Nigerian Pidgin, with naim: That's when I met the man.",
     [
      "So naim I meet di man."
     ]
    ],
    [
     "Say in Nigerian Pidgin, with naim: So I left.",
     [
      "Naim I comot for dere."
     ]
    ],
    [
     "Say in Nigerian Pidgin: So the two of us got on the bus for Abuja.",
     [
      "Two of us con enter motor come Abuja."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wetin happen for Abuja?",
   "lines": [
    [
     "A",
     "Wetin happen?",
     "What happened?"
    ],
    [
     "B",
     "Two of us con enter motor come Abuja.",
     "So the two of us got on the bus for Abuja."
    ],
    [
     "A",
     "And den?",
     "And then?"
    ],
    [
     "B",
     "We con go dere, we con meet di man.",
     "So we went there and met the guy."
    ],
    [
     "A",
     "How you take do am?",
     "How did you do it?"
    ],
    [
     "B",
     "Di man give me something, I collect am.",
     "The man gave me something and I took it."
    ],
    [
     "A",
     "And after?",
     "And after that?"
    ],
    [
     "B",
     "Naim I comot for dere.",
     "So I left."
    ]
   ],
   "qs": [
    {
     "q": "How did B travel to Abuja?",
     "a": [
      "by bus",
      "in a motor"
     ]
    },
    {
     "q": "What did B do at the end?",
     "a": [
      "left",
      "B left"
     ]
    }
   ]
  },
  "text": {
   "title": "My first work for Abuja",
   "kind": "Story",
   "paras": [
    [
     "Two of us con enter motor come Abuja. We con go dere, we con meet di man.",
     "So the two of us got on the bus for Abuja. So we went there and met the guy."
    ],
    [
     "I con tell am sey I wan learn work for im hand. Di man give me work, I collect am.",
     "I told him I wanted to learn a job from him. The man gave me work and I took it."
    ],
    [
     "And after one week, dem sack me o. Naim I comot for dere. So I con go radio station.",
     "And after one week, they sacked me. So I left. So I went to a radio station."
    ]
   ],
   "qs": [
    {
     "q": "What did the narrator want from the man?",
     "a": [
      "to learn a job from him",
      "to learn work"
     ]
    },
    {
     "q": "Where did the narrator go after leaving?",
     "a": [
      "to a radio station",
      "radio station"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tell am sey: reporting what people said",
  "goal": "Report what someone said, asked or heard with tell, sey and hear sey.",
  "can": [
   "Report speech with tell + person + sey: I go tell dem sey my name na Uche",
   "Report with sey alone: Sey my oga just wan test me",
   "Report hearsay with hear sey"
  ],
  "words": [
   [
    "tell",
    "tell",
    "v"
   ],
   [
    "sey",
    "that (introduces reported words)",
    "conj"
   ],
   [
    "hear",
    "hear",
    "v"
   ],
   [
    "ask",
    "ask",
    "v"
   ],
   [
    "test",
    "test",
    "v"
   ],
   [
    "hand",
    "hand",
    "n"
   ],
   [
    "exam",
    "exam",
    "n"
   ],
   [
    "none",
    "none, nobody",
    "pron"
   ],
   [
    "year",
    "year",
    "n"
   ],
   [
    "just",
    "just, only",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said",
   "summary": "Use tell + person + sey: So I tell am sey no wahala means So I told him, no problem.",
   "body": [
    "To report what was said, use **tell** + the person + **sey** + the words: **So I tell am sey no wahala** (So I told him, no problem). The same pattern works for the future: **I go tell dem sey my name na Uche** (I will tell them that my name is Uche).",
    "The reported part can be a whole sentence with its own verbs: **I con tell am sey I wan learn work for im hand** (I told him I wanted to learn a job from him).",
    "In a story, **sey** can open the sentence on its own, meaning 'he said that': **Sey my oga just wan test me** (He said my boss just wanted to test me).",
    "**Hear sey** reports something you heard from others: **I hear sey from year one to year three, none dey pass im exam** (I heard that from year one to year three, nobody passes his exam).",
    "**Ask** reports questions: **So, we con dey ask dem o** (So, we asked them). To say you have already told someone, use **don**: **I don tell dem** (I've told them)."
   ],
   "ex": [
    [
     "So I tell am sey no wahala.",
     "So, I told him, \"no problem.\""
    ],
    [
     "I go tell dem sey my name na Uche.",
     "I will tell them that my name is Uche."
    ],
    [
     "I con tell am sey I wan learn work for im hand.",
     "I told him I wanted to learn a job from him."
    ],
    [
     "Sey my oga just wan test me.",
     "He said my boss just wanted to test me."
    ],
    [
     "I hear sey from year one to year three, none dey pass im exam.",
     "I heard that from year one to year three, nobody passes his exam."
    ],
    [
     "I don tell dem.",
     "I've told them."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: So I told him, \"no problem.\"",
     [
      "So I tell am sey no wahala."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I will tell them that my name is Uche.",
     [
      "I go tell dem sey my name na Uche."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I told him I wanted to learn a job from him.",
     [
      "I con tell am sey I wan learn work for im hand."
     ]
    ],
    [
     "Say in Nigerian Pidgin, starting with sey: He said my boss just wanted to test me.",
     [
      "Sey my oga just wan test me."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I've told them.",
     [
      "I don tell dem."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wetin di oga talk?",
   "lines": [
    [
     "A",
     "Wetin di oga talk?",
     "What did the boss say?"
    ],
    [
     "B",
     "E tell me sey e just wan test me.",
     "He told me that he just wanted to test me."
    ],
    [
     "A",
     "And wetin you tell am?",
     "And what did you tell him?"
    ],
    [
     "B",
     "So I tell am sey no wahala.",
     "So I told him, no problem."
    ],
    [
     "A",
     "I hear sey e dey sack people.",
     "I heard that he sacks people."
    ],
    [
     "B",
     "I don tell you now. No wahala.",
     "I have told you. No problem."
    ]
   ],
   "qs": [
    {
     "q": "What did the boss say he wanted to do?",
     "a": [
      "test B",
      "just test him"
     ]
    },
    {
     "q": "What has A heard about the boss?",
     "a": [
      "that he sacks people",
      "he sacks people"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Always, sometimes, never: habits",
  "goal": "Describe habits and how often things happen.",
  "can": [
   "Describe habits with dey: I dey work for here",
   "Say how often with always, sometimes and at times",
   "Say something has never happened with never: Me, I never register"
  ],
  "words": [
   [
    "always",
    "always",
    "adv"
   ],
   [
    "sometimes",
    "sometimes",
    "adv"
   ],
   [
    "at times",
    "at times, sometimes",
    "adv"
   ],
   [
    "never",
    "never, not yet",
    "particle"
   ],
   [
    "register",
    "register",
    "v"
   ],
   [
    "wonder",
    "wonder",
    "v"
   ],
   [
    "orange",
    "orange",
    "adj"
   ],
   [
    "colour",
    "colour",
    "n"
   ],
   [
    "area",
    "area",
    "n"
   ],
   [
    "trouble",
    "trouble",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency",
   "summary": "Put dey before a verb for a habit and add always or sometimes: Even at times, I dey do orange colour means Sometimes I even use orange.",
   "body": [
    "**Dey** before a verb describes what someone regularly does: **I dey work for here** (I work here).",
    "**Always** sits between **dey** and the verb, and **dey** can appear twice: **For dat area, Alaska Pepper dey always dey cause trouble** (In that area, Alaska Pepper was always causing trouble).",
    "**Sometimes** and **at times** come at the start: **Sometimes, you go dey wonder** (Sometimes, you wonder); **Even at times, I dey do orange colour** (Sometimes I even use orange).",
    "**Never** before a verb says something has not happened (yet): **Me, I never register** (I never registered).",
    "**Dey dey** can mean 'always be' somewhere: **Na house we dey dey** (We're always in the house)."
   ],
   "ex": [
    [
     "I dey work for here.",
     "I work here."
    ],
    [
     "For dat area, Alaska Pepper dey always dey cause trouble.",
     "In that area, Alaska Pepper was always causing trouble."
    ],
    [
     "Sometimes, you go dey wonder.",
     "Sometimes, you wonder."
    ],
    [
     "Even at times, I dey do orange colour.",
     "Sometimes I even use orange."
    ],
    [
     "Me, I never register.",
     "I never registered."
    ],
    [
     "Na house we dey dey.",
     "We're always in the house."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: Sometimes, you wonder.",
     [
      "Sometimes, you go dey wonder."
     ]
    ],
    [
     "Say in Nigerian Pidgin, with at times: Sometimes I even use orange.",
     [
      "Even at times, I dey do orange colour."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I never registered.",
     [
      "Me, I never register.",
      "I never register."
     ]
    ],
    [
     "Say in Nigerian Pidgin: We're always in the house.",
     [
      "Na house we dey dey."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I work here.",
     [
      "I dey work for here."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na house we dey dey",
   "lines": [
    [
     "A",
     "Wetin una dey do?",
     "What do you all do?"
    ],
    [
     "B",
     "Na house we dey dey.",
     "We're always in the house."
    ],
    [
     "A",
     "You no dey go school?",
     "Don't you go to school?"
    ],
    [
     "B",
     "Me, I never register.",
     "I never registered."
    ],
    [
     "A",
     "Why?",
     "Why?"
    ],
    [
     "B",
     "I no see money to go back to school again.",
     "I don't have any money to go back to school."
    ],
    [
     "A",
     "Sometimes, you go dey wonder.",
     "Sometimes, you wonder."
    ]
   ],
   "qs": [
    {
     "q": "Where is B always?",
     "a": [
      "at home",
      "in the house"
     ]
    },
    {
     "q": "Why hasn't B gone back to school?",
     "a": [
      "no money",
      "B has no money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your weekly habits: what you always do, what you do sometimes and something you have never done.",
   "sub": "A good answer uses dey for habits, always or sometimes for frequency, and never for something that has not happened.",
   "use": [
    "always",
    "sometimes",
    "never"
   ],
   "model": [
    "I dey work for here. I always dey go market. Sometimes, you go dey wonder. Even at times, I dey do orange colour. Me, I never register.",
    "The model combines dey for habits with always, sometimes, at times and never."
   ]
  }
 },
 {
  "level": "B1",
  "title": "I get mind say: plans and intentions",
  "goal": "Talk about plans, intentions and arrangements.",
  "can": [
   "Say what you intend with get mind say: I get mind say I go join politics",
   "Say where you are going now with dey go: I dey go dere now",
   "Suggest a plan with moh we: Moh we go dere now"
  ],
  "words": [
   [
    "mind",
    "mind, intention",
    "n"
   ],
   [
    "join",
    "join",
    "v"
   ],
   [
    "politics",
    "politics",
    "n"
   ],
   [
    "next year",
    "next year",
    "phrase"
   ],
   [
    "till",
    "until",
    "prep"
   ],
   [
    "write",
    "write, sit (an exam)",
    "v"
   ],
   [
    "session",
    "session",
    "n"
   ],
   [
    "moh",
    "let's",
    "particle"
   ],
   [
    "risk",
    "risk",
    "n"
   ]
  ],
  "grammar": {
   "title": "Plans, intentions and arrangements",
   "summary": "Use get mind say to state an intention: I get mind say I go join politics means I'm planning to go into politics.",
   "body": [
    "**Get mind say** + a clause with **go** states an intention: **I get mind say I go join politics** (I'm planning to go into politics).",
    "**Dey go** says you are on your way or about to do something now: **I dey go dere now, I dey go take my own session** (I am going there right away, I am going to take my own session).",
    "**Wan** + verb gives a simple wish or plan: **I wan go dere** (I want to go there).",
    "A plan for later can be placed in time with **till next year**, and **fit go** adds possibility: **Till next year me I fit go write** (The following year, I might be able to take the exam).",
    "To propose an arrangement to others, start with **moh we**: **Moh we go dere now** (Let's go there)."
   ],
   "ex": [
    [
     "I get mind say I go join politics.",
     "I'm planning to go into politics as well."
    ],
    [
     "I dey go dere now, I dey go take my own session.",
     "I am going there right away, I am going to take my own session."
    ],
    [
     "I wan go dere.",
     "I want to go there."
    ],
    [
     "Till next year me I fit go write.",
     "The following year, I might be able to take the exam."
    ],
    [
     "Moh we go dere now.",
     "Let's go there."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: I'm planning to go into politics.",
     [
      "I get mind say I go join politics."
     ]
    ],
    [
     "Say in Nigerian Pidgin: The following year, I might be able to take the exam.",
     [
      "Till next year me I fit go write."
     ]
    ],
    [
     "Say in Nigerian Pidgin, with moh: Let's go there.",
     [
      "Moh we go dere now."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I am going there right away, I am going to take my own session.",
     [
      "I dey go dere now, I dey go take my own session."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I want to go there.",
     [
      "I wan go dere."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Politics?",
   "lines": [
    [
     "A",
     "Wetin you wan do next year?",
     "What do you want to do next year?"
    ],
    [
     "B",
     "I get mind say I go join politics.",
     "I'm planning to go into politics."
    ],
    [
     "A",
     "Na risk on its own.",
     "It's a risk in itself."
    ],
    [
     "B",
     "I know. But I go do am.",
     "I know. But I will do it."
    ],
    [
     "A",
     "Okay. I dey go market now.",
     "Okay. I'm going to the market now."
    ],
    [
     "B",
     "Moh we go dere now.",
     "Let's go there."
    ]
   ],
   "qs": [
    {
     "q": "What does B plan to do?",
     "a": [
      "go into politics",
      "join politics"
     ]
    },
    {
     "q": "What does A think of the plan?",
     "a": [
      "it is a risk",
      "a risk in itself"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "I for show you: unreal situations",
  "goal": "Talk about unreal and hypothetical situations with for and if na.",
  "can": [
   "Say what would have happened with for: Aha I for show you serious",
   "Say what would not have happened with for no: e for no dey easy",
   "Imagine being someone else with if na you be: If na you be Mama"
  ],
  "words": [
   [
    "show",
    "show",
    "v"
   ],
   [
    "serious",
    "seriously",
    "adv"
   ],
   [
    "creche",
    "daycare",
    "n"
   ],
   [
    "office",
    "office",
    "n"
   ],
   [
    "easy",
    "easy",
    "adj"
   ],
   [
    "complain",
    "complain",
    "v"
   ],
   [
    "mistakes",
    "mistakes",
    "n"
   ],
   [
    "avoid",
    "avoid",
    "v"
   ],
   [
    "poor",
    "poor (people)",
    "n"
   ],
   [
    "government",
    "government",
    "n"
   ]
  ],
  "grammar": {
   "title": "Unreal and hypothetical situations",
   "summary": "Put for before the verb for what would have happened: Aha I for show you serious means Aha, I would have shown you, seriously.",
   "body": [
    "**For** before a verb marks something that would happen or would have happened, but did not: **Aha I for show you serious** (Aha, I would have shown you, seriously).",
    "The negative is **for no**: **Creche no dey my office now, e for no dey easy** (If I hadn't had a daycare in my office, it wouldn't have been easy). Notice that the condition here has no **if**: the first clause sets up the situation.",
    "To imagine being someone else, use **if na you be** + person: **If na you be Mama, abi di Mama na your mama, sey you go complain?** (If you were Mama, or if Mama were your mother, would you complain?).",
    "**Go don** + verb pictures a result that would exist by now: **You know how much wey we go don get now?** (Do you know how much we would have gathered by now?).",
    "**Go fit** can also carry the 'would have' meaning in context: **Di mistakes wey dem do as dem come, dem go fit avoid am** (They would have avoided their mistakes)."
   ],
   "ex": [
    [
     "Aha I for show you serious.",
     "Aha, I would have shown you, seriously."
    ],
    [
     "Creche no dey my office now, e for no dey easy.",
     "If I hadn't had a daycare in my office, it wouldn't have been easy."
    ],
    [
     "If na you be Mama, abi di Mama na your mama, sey you go complain?",
     "If you were Mama, or if Mama were your mother, would you complain?"
    ],
    [
     "You know how much wey we go don get now?",
     "Do you know how much we would have gathered by now?"
    ],
    [
     "Di mistakes wey dem do as dem come, dem go fit avoid am.",
     "They would have avoided their mistakes."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: Aha, I would have shown you, seriously.",
     [
      "Aha I for show you serious."
     ]
    ],
    [
     "Say in Nigerian Pidgin: If I hadn't had a daycare in my office, it wouldn't have been easy.",
     [
      "Creche no dey my office now, e for no dey easy."
     ]
    ],
    [
     "Ask in Nigerian Pidgin: If you were Mama, or if Mama were your mother, would you complain?",
     [
      "If na you be Mama, abi di Mama na your mama, sey you go complain?"
     ]
    ],
    [
     "Ask in Nigerian Pidgin: Do you know how much we would have gathered by now?",
     [
      "You know how much wey we go don get now?"
     ]
    ],
    [
     "Say in Nigerian Pidgin: They would have avoided their mistakes.",
     [
      "Di mistakes wey dem do as dem come, dem go fit avoid am."
     ]
    ]
   ],
   "mistake": [
    "Creche no dey my office now, e go no dey easy.",
    "Creche no dey my office now, e for no dey easy.",
    "For an outcome that did not happen, use for (for no in the negative), as the attested sentence does."
   ]
  },
  "dialogue": {
   "title": "Creche for office",
   "lines": [
    [
     "A",
     "My office get creche.",
     "My office has a daycare."
    ],
    [
     "B",
     "E good well, well.",
     "That's really good."
    ],
    [
     "A",
     "Creche no dey my office now, e for no dey easy.",
     "If I hadn't had a daycare in my office, it wouldn't have been easy."
    ],
    [
     "B",
     "Some people no fit do am if creche no dey your office.",
     "Some people cannot do it if there's no daycare in the office."
    ],
    [
     "A",
     "If na you be me, wetin you for do?",
     "If you were me, what would you have done?"
    ],
    [
     "B",
     "I for stay for house.",
     "I would have stayed at home."
    ]
   ],
   "qs": [
    {
     "q": "What does A's office have?",
     "a": [
      "a daycare",
      "a creche"
     ]
    },
    {
     "q": "What would B have done?",
     "a": [
      "stayed at home",
      "stay at home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion: if you were in government, what would you have done for people? Use for and if na.",
   "sub": "A good answer imagines an unreal situation with if na, says what would happen with for, and gives a reason.",
   "use": [
    "government",
    "poor",
    "office"
   ],
   "model": [
    "If na me be government, I for help di poor. I for reduce medicine money for us. Creche no dey my office now, e for no dey easy. You know how much wey we go don get now?",
    "The model sets up an unreal situation with if na and uses for and for no for outcomes that did not happen."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Na my sister wey cause am: emphasis",
  "goal": "Focus on a person, place or time with na-clefts.",
  "can": [
   "Focus a person with na ... wey: Na my sister wey cause am",
   "Focus a place or time with na: Na just last week wey we go family prayer",
   "Deny a focus with no be sey: No be sey di money dey vex me"
  ],
  "words": [
   [
    "sister",
    "sister",
    "n"
   ],
   [
    "cause",
    "cause, start (trouble)",
    "v"
   ],
   [
    "burkutu",
    "burkutu (a local beer)",
    "n"
   ],
   [
    "take care of",
    "take care of",
    "phrase"
   ],
   [
    "last week",
    "last week",
    "phrase"
   ],
   [
    "prayer",
    "prayer",
    "n"
   ],
   [
    "station",
    "station",
    "n"
   ],
   [
    "language",
    "language",
    "n"
   ],
   [
    "Pidgin",
    "Pidgin",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus with na",
   "summary": "Put na before the thing you want to stress: Na my sister wey cause am means It was my sister who started it.",
   "body": [
    "To stress who did something, put **na** before the person and **wey** after it: **Na my sister wey cause am** (It was my sister who started it).",
    "The **wey** can be left out: **Na dem dey make burkutu** (They are the ones who make burkutu); **Na woman dey take care of am** (It's the woman that takes care of it); **Toh na me dey do am** (Well, I'm the one who makes it).",
    "Time and place can be focused the same way: **Na just last week wey we go family prayer** (It was just last week that we went for a family prayer).",
    "For a negative focus, use **no be sey**: **No be sey di money dey vex me** (It's not the money that annoys me).",
    "**Na** can also pick out the right thing in a description: **na di language wey everybody dey speak** (it's the language everybody speaks), as in the reading below."
   ],
   "ex": [
    [
     "Na my sister wey cause am.",
     "It was my sister who started it."
    ],
    [
     "Na dem dey make burkutu.",
     "They are the ones who make burkutu."
    ],
    [
     "Na woman dey take care of am.",
     "It's the woman that takes care of it."
    ],
    [
     "Na just last week wey we go family prayer.",
     "It was just last week that we went for a family prayer."
    ],
    [
     "No be sey di money dey vex me.",
     "It's not the money that annoys me."
    ],
    [
     "Toh na me dey do am.",
     "Well, I'm the one who makes it."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: It was my sister who started it.",
     [
      "Na my sister wey cause am."
     ]
    ],
    [
     "Say in Nigerian Pidgin: They are the ones who make burkutu.",
     [
      "Na dem dey make burkutu."
     ]
    ],
    [
     "Say in Nigerian Pidgin: It was just last week that we went for a family prayer.",
     [
      "Na just last week wey we go family prayer."
     ]
    ],
    [
     "Say in Nigerian Pidgin, starting with toh: Well, I'm the one who makes it.",
     [
      "Toh na me dey do am."
     ]
    ],
    [
     "Say in Nigerian Pidgin: It's not the money that annoys me.",
     [
      "No be sey di money dey vex me."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who cause am?",
   "lines": [
    [
     "A",
     "Who cause dis wahala?",
     "Who caused this trouble?"
    ],
    [
     "B",
     "Na my sister wey cause am.",
     "It was my sister who started it."
    ],
    [
     "A",
     "No be you?",
     "Wasn't it you?"
    ],
    [
     "B",
     "No, no, no. No be me o.",
     "No, no, no. It wasn't me."
    ],
    [
     "A",
     "Na di money?",
     "Is it the money?"
    ],
    [
     "B",
     "No be sey di money dey vex me.",
     "It's not the money that annoys me."
    ]
   ],
   "qs": [
    {
     "q": "Who started the trouble, according to B?",
     "a": [
      "B's sister",
      "her sister",
      "his sister"
     ]
    },
    {
     "q": "Is B annoyed about the money?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Na Pidgin I go dey speak",
   "kind": "Opinion",
   "paras": [
    [
     "For Nigeria, plenty people dey speak Pidgin. De con still open Wazobia Mass TV, and na Pidgin station.",
     "In Nigeria, a lot of people speak Pidgin. They opened Wazobia Mass TV, and it's a Pidgin station."
    ],
    [
     "If I wan go new area, na Pidgin I go dey speak. E dey easy for me to learn am when I dey dere because na di language wey everybody dey speak.",
     "If I want to go to a new place, it's Pidgin I'll speak. It was easy for me to learn it when I was there because that's the language everybody speaks."
    ],
    [
     "Na im make me like am. Na di only way we fit move forward be dat o.",
     "That's what makes me like it. That's the only way we can move forward."
    ]
   ],
   "qs": [
    {
     "q": "What kind of station is Wazobia Mass TV?",
     "a": [
      "a Pidgin station",
      "Pidgin"
     ]
    },
    {
     "q": "Why was Pidgin easy for the writer to learn?",
     "a": [
      "because everybody speaks it",
      "it's the language everybody speaks"
     ]
    }
   ]
  }
 }
]);
