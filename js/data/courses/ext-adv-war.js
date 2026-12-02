import { advBlock } from './_adv.js';

// Waray B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_WAR = advBlock('war', 18, [
 {
  "level": "A1",
  "title": "Hin-o ka? Question words",
  "goal": "You can ask who, what, why, when and where with the Waray question words.",
  "can": [
   "I can ask who someone is with Hin-o ka?",
   "I can ask why and where with kay-ano and háin",
   "I can ask about a sound, a number or a problem with ano"
  ],
  "words": [
   [
    "hin-o",
    "who",
    "pron"
   ],
   [
    "ano",
    "what",
    "pron"
   ],
   [
    "kay-ano",
    "why",
    "adv"
   ],
   [
    "san-o",
    "when (future)",
    "adv"
   ],
   [
    "háin",
    "where",
    "adv"
   ],
   [
    "numero",
    "number",
    "n"
   ],
   [
    "tunog",
    "sound",
    "n"
   ],
   [
    "problema",
    "problem",
    "n"
   ],
   [
    "kahón",
    "box",
    "n"
   ],
   [
    "naghímò",
    "made",
    "v"
   ],
   [
    "aanhi",
    "is here",
    "adv"
   ],
   [
    "líbro",
    "book",
    "n"
   ]
  ],
  "grammar": {
   "title": "Asking questions with hin-o, ano, kay-ano, san-o and háin",
   "summary": "Waray questions open with the question word: Hin-o ka? means Who are you?",
   "body": [
    "The question word comes first in the sentence. **Hin-o** asks who: **Hin-o ka?** means Who are you? When the question is who did something, **an** follows: **Hin-o an naghímò hiní nga kahón?** (Who made this box?).",
    "**Ano** asks what: **Ano iton numero?** (What's the number?) and **Anó an iya ginbúhat?** (What has he done?). Some writers mark stress with accents (**Anó**, **Háin**, **líbro**); the corpus shows both spellings of the same words, so do not worry about the accents when you write.",
    "**Kay-ano** asks why, and it is also written as two words, **kay ano**: **Kay-ano aanhi hi Tom?** (Why is Tom here?) and **Kay ano aanhi ka?** (Why were you here?).",
    "**Háin** asks where something is: **Háin an ákòn mga líbro?** (Where are my books?). **San-o** asks when something will happen: **San-o mo it' kuhaon?** (When are you picking it up?).",
    "Written Waray often puts an opening **¿** before a question, as in **¿Hin-o ka?**, and a closing question mark after it. The words themselves do not change."
   ],
   "ex": [
    [
     "¿Hin-o ka?",
     "Who are you?"
    ],
    [
     "¿Hin-o an naghímò hiní nga kahón?",
     "Who made this box?"
    ],
    [
     "Kay-ano aanhi hi Tom?",
     "Why is Tom here?"
    ],
    [
     "¿Anó an iya ginbúhat?",
     "What has he done?"
    ],
    [
     "¿Háin an ákòn mga líbro?",
     "Where are my books?"
    ],
    [
     "¿San-o mo it' kuhaon?",
     "When are you picking it up?"
    ]
   ],
   "drills": [
    [
     "Ask in Waray: Who are you?",
     [
      "Hin-o ka?"
     ]
    ],
    [
     "Ask in Waray: Why is Tom here?",
     [
      "Kay-ano aanhi hi Tom?",
      "Kay ano aanhi hi Tom?"
     ]
    ],
    [
     "Ask in Waray: Where are my books?",
     [
      "Háin an ákòn mga líbro?",
      "Hain an akon mga libro?"
     ]
    ],
    [
     "Ask in Waray: What's the number?",
     [
      "Ano iton numero?"
     ]
    ],
    [
     "Ask in Waray: Who made this box?",
     [
      "Hin-o an naghímò hiní nga kahón?"
     ]
    ],
    [
     "Ask in Waray: When are you picking it up? (use kuhaon)",
     [
      "San-o mo it' kuhaon?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who is at the door?",
   "lines": [
    [
     "A",
     "¿Ano it nga tunog?",
     "What's that sound?"
    ],
    [
     "B",
     "Aanhi hi Tom.",
     "Tom is here."
    ],
    [
     "A",
     "Kay ano aanhi hi Tom yana?",
     "Why is Tom here today?"
    ],
    [
     "B",
     "Diri ko gud nahihinumduman.",
     "I don't really remember."
    ],
    [
     "A",
     "¿Ano man it problema Tom?",
     "Well, what's the problem, Tom?"
    ],
    [
     "Tom",
     "¿Háin an ákòn mga líbro?",
     "Where are my books?"
    ],
    [
     "A",
     "Waray ko iton abata.",
     "I didn't notice it."
    ]
   ],
   "qs": [
    {
     "q": "Who has arrived?",
     "a": [
      "Tom",
      "Tom has arrived"
     ]
    },
    {
     "q": "What is Tom looking for?",
     "a": [
      "His books",
      "books"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Naayon ako: likes, love and needs",
  "goal": "You can say whom you love and like and what you need.",
  "can": [
   "I can say I love you with Nahigugma akó ha imo or Ginhihigugma ko hi ikaw",
   "I can say we like someone with naayon and naruruyag",
   "I can say I need something with Kinahánglan ko hin"
  ],
  "words": [
   [
    "nahigugma",
    "in love; loves",
    "v"
   ],
   [
    "ginhihigugma",
    "love (someone)",
    "v"
   ],
   [
    "naayon",
    "like",
    "v"
   ],
   [
    "naruruyag",
    "like",
    "v"
   ],
   [
    "mansanas",
    "apple",
    "n"
   ],
   [
    "misay",
    "cat",
    "n"
   ],
   [
    "uding",
    "cat",
    "n"
   ],
   [
    "lalaki",
    "male; man",
    "n"
   ],
   [
    "ikaw",
    "you",
    "pron"
   ],
   [
    "kami",
    "we (not including you)",
    "pron"
   ],
   [
    "imo",
    "you; your",
    "pron"
   ],
   [
    "iya",
    "him; his; her",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Saying you love, like and need",
   "summary": "Nahigugma akó ha imo means I love you.",
   "body": [
    "**Nahigugma** means to be in love. On its own, **Nahigugma ako** means I am in love. Add **ha** and the person to say whom you love: **Nahigugma akó ha imo** (I love you).",
    "A second pattern puts the lover as **ko** and marks the loved person with **hi**: **Ginhihigugma ko hi ikaw** also means I love you. Compare **Hinigugma ko hiya** (I love her).",
    "For liking, use **naayon** or **naruruyag** with **ha** and the person: **Naayon kami ha iya** and **Naruruyag kami ha iya** both mean We do like him. **Kami** is we without the listener.",
    "For needs, use **Kinahánglan ko hin** and the thing, just as you used **hin** after Karuyag ko at the market: **Kinahánglan ko hin usá nga mansanas** (I need one apple)."
   ],
   "ex": [
    [
     "Nahigugma akó ha imo.",
     "I love you."
    ],
    [
     "Ginhihigugma ko hi ikaw.",
     "I love you."
    ],
    [
     "Naayon kami ha iya.",
     "We do like him."
    ],
    [
     "Naruruyag kami ha iya.",
     "We do like him."
    ],
    [
     "Kinahánglan ko hin usá nga mansanas.",
     "I need one apple."
    ],
    [
     "Nahigugma ako.",
     "I am in love."
    ]
   ],
   "drills": [
    [
     "Say in Waray with nahigugma: I love you.",
     [
      "Nahigugma akó ha imo.",
      "Nahigugma ako ha imo."
     ]
    ],
    [
     "Say in Waray with ginhihigugma: I love you.",
     [
      "Ginhihigugma ko hi ikaw."
     ]
    ],
    [
     "Say in Waray with naayon: We do like him.",
     [
      "Naayon kami ha iya."
     ]
    ],
    [
     "Say in Waray with naruruyag: We do like him.",
     [
      "Naruruyag kami ha iya."
     ]
    ],
    [
     "Say in Waray: I need one apple.",
     [
      "Kinahánglan ko hin usá nga mansanas.",
      "Kinahanglan ko hin usa nga mansanas."
     ]
    ],
    [
     "Say in Waray: I am in love.",
     [
      "Nahigugma ako."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cats",
   "lines": [
    [
     "A",
     "¿May-ada ka uding?",
     "Do you have a cat?"
    ],
    [
     "B",
     "Waray hi akó uding.",
     "I don't have a cat."
    ],
    [
     "A",
     "May-ada akó duha nga misay.",
     "I have two cats."
    ],
    [
     "B",
     "¿Naruruyag ka ha ira?",
     "Do you like them?"
    ],
    [
     "A",
     "Oo. Naayon ako ha ira.",
     "Yes. I like them."
    ],
    [
     "B",
     "Kinahánglan ko hin usá nga uding.",
     "I need a cat."
    ]
   ],
   "qs": [
    {
     "q": "Does B have a cat?",
     "a": [
      "No",
      "No, B has no cat"
     ]
    },
    {
     "q": "How many cats does A have?",
     "a": [
      "Two",
      "2"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note about the people and animals you love and like, and one thing you need today.",
   "sub": "A good answer says whom you love with nahigugma or ginhihigugma, whom you like with naayon, and one need with Kinahánglan ko hin.",
   "use": [
    "nahigugma",
    "naayon",
    "misay"
   ],
   "model": [
    "Nahigugma ako. Ginhihigugma ko hi Mary. Naayon kami ha iya. May-ada akó duha nga misay. Kinahánglan ko hin usá nga mansanas.",
    "The model uses all three patterns: love, liking and need, each with the right marker."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Kana kalangoy kita! Invitations",
  "goal": "You can invite people, accept an invitation and make simple arrangements.",
  "can": [
   "I can suggest an activity with Kana … kita and Pagtikang kita",
   "I can accept with Karuyag ko updan ka",
   "I can arrange a meeting with makigkita and mapakanhi"
  ],
  "words": [
   [
    "kana",
    "come on; let's",
    "particle"
   ],
   [
    "kalangoy",
    "go swimming",
    "v"
   ],
   [
    "updan",
    "join; go with",
    "v"
   ],
   [
    "makigkita",
    "meet (someone)",
    "v"
   ],
   [
    "pagtikang",
    "start",
    "v"
   ],
   [
    "diretso",
    "right away",
    "adv"
   ],
   [
    "mapakanhi",
    "will come over",
    "v"
   ],
   [
    "niyan",
    "later; this (evening)",
    "adv"
   ],
   [
    "andam",
    "ready",
    "adj"
   ],
   [
    "sabado",
    "Saturday",
    "n"
   ],
   [
    "pamilinga",
    "look for; find",
    "v"
   ],
   [
    "lumakat",
    "left; went",
    "v"
   ]
  ],
  "grammar": {
   "title": "Invitations and arrangements",
   "summary": "Kana kalangoy kita means Let's go swimming.",
   "body": [
    "To suggest doing something together, start with **Kana**, add the activity and end with **kita** (we, including you): **Kana kalangoy kita** (Let's go swimming). With **na ngan** you can add a second step: **Kana na ngan pamilinga ta hi Tom** (Let's go and find Tom).",
    "Another way to suggest is a **pag-** verb followed by **kita**: **Pagtikang kita diretso** (Let's start right away).",
    "To accept, say you want to go along: **Karuyag ko updan ka** (I want to join you) to one person, and **Karuyag ko updan kamó** to several.",
    "To arrange a meeting, use **makigkita** (meet): **Karuyag mo pa makigkita ha am'?** (Do you still want us to meet?). To say someone will come over, use **mapakanhi**; both orders are attested: **Mapakanhi hi Tom buwas** and **Hi Tom mapakanhi buwas** (Tom is coming over tomorrow)."
   ],
   "ex": [
    [
     "Kana kalangoy kita.",
     "Let's go swimming."
    ],
    [
     "Kana na ngan pamilinga ta hi Tom.",
     "Let's go and find Tom."
    ],
    [
     "Pagtikang kita diretso.",
     "Let's start right away."
    ],
    [
     "Karuyag ko updan ka.",
     "I want to join you."
    ],
    [
     "¿Karuyag mo pa makigkita ha am'?",
     "Do you still want us to meet?"
    ],
    [
     "Hi Tom mapakanhi buwas.",
     "Tom is coming over tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Waray: Let's go swimming.",
     [
      "Kana kalangoy kita."
     ]
    ],
    [
     "Say in Waray: Let's start right away.",
     [
      "Pagtikang kita diretso."
     ]
    ],
    [
     "Say to one friend in Waray: I want to join you.",
     [
      "Karuyag ko updan ka."
     ]
    ],
    [
     "Say to several friends in Waray: I want to join you.",
     [
      "Karuyag ko updan kamó.",
      "Karuyag ko updan kamo."
     ]
    ],
    [
     "Say in Waray: Tom is coming over tomorrow.",
     [
      "Mapakanhi hi Tom buwas.",
      "Hi Tom mapakanhi buwas."
     ]
    ],
    [
     "Say in Waray: Let's go and find Tom.",
     [
      "Kana na ngan pamilinga ta hi Tom.",
      "Kana na ngan bilinga naton hi Tom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A Saturday plan",
   "lines": [
    [
     "A",
     "Sabado yana. Kana kalangoy kita.",
     "It's Saturday today. Let's go swimming."
    ],
    [
     "B",
     "Karuyag ko updan ka.",
     "I want to join you."
    ],
    [
     "A",
     "¿Ándam ka bà?",
     "Are you ready?"
    ],
    [
     "B",
     "Diri pa ako andam.",
     "I'm not ready yet."
    ],
    [
     "A",
     "Kana na ngan pamilinga ta hi Tom.",
     "Let's go and find Tom."
    ],
    [
     "B",
     "Hi Tom mapakanhi buwas.",
     "Tom is coming over tomorrow."
    ],
    [
     "A",
     "Pagtikang kita diretso.",
     "Let's start right away."
    ]
   ],
   "qs": [
    {
     "q": "What day is it?",
     "a": [
      "Saturday"
     ]
    },
    {
     "q": "When is Tom coming over?",
     "a": [
      "Tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "An Sabado",
   "kind": "Story",
   "paras": [
    [
     "Sabado yana. Nagpatukar kami hin radyo. Karuyag ko makigkita kan Tom.",
     "It's Saturday today. We turned on the radio. I want to meet Tom."
    ],
    [
     "Gintawagan ko hi Tom. Siring niya: Kana kalangoy kita.",
     "I called Tom. He said: Let's go swimming."
    ],
    [
     "Diri pa ako andam, pero lumakat kami. Nagin maúpay an ádlaw.",
     "I wasn't ready yet, but we left. The day turned out to be fine."
    ]
   ],
   "qs": [
    {
     "q": "Whom did the narrator call?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What did Tom suggest?",
     "a": [
      "Going swimming",
      "To go swimming",
      "swimming"
     ]
    },
    {
     "q": "How did the day turn out?",
     "a": [
      "Fine",
      "It turned out fine",
      "good"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend inviting them to do something this weekend and saying who else is coming.",
   "sub": "A good answer names the day, makes a suggestion with Kana … kita, says who is coming with mapakanhi and asks whether the friend wants to meet.",
   "use": [
    "kana",
    "makigkita",
    "mapakanhi"
   ],
   "model": [
    "Maupay nga aga! Sabado yana. Kana kalangoy kita. Pagtikang kita diretso. Hi Tom mapakanhi buwas. ¿Karuyag mo pa makigkita ha am'?",
    "The model invites, suggests a start and asks a clear question at the end."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Siring ni Tom: reporting speech",
  "goal": "You can report what someone said, told or asked.",
  "can": [
   "I can report statements with siring ni and nga",
   "I can report questions with kun ano and kun diin",
   "I can say who told or asked whom with sumati and magpakiana"
  ],
  "words": [
   [
    "siring",
    "says; said",
    "v"
   ],
   [
    "nasiring",
    "said",
    "v"
   ],
   [
    "nagsiring",
    "told; said",
    "v"
   ],
   [
    "sinumatan",
    "told (someone)",
    "v"
   ],
   [
    "sumati",
    "tell",
    "v"
   ],
   [
    "nagsumát",
    "told",
    "v"
   ],
   [
    "magpakiana",
    "ask",
    "v"
   ],
   [
    "pakianhi",
    "ask",
    "v"
   ],
   [
    "nahitabo",
    "happened",
    "v"
   ],
   [
    "paghuna-huna",
    "thinking; opinion",
    "n"
   ],
   [
    "angay",
    "should",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said or asked",
   "summary": "Siring ni Tom … means Tom says …",
   "body": [
    "**Siring ni** plus a name introduces what that person says: **Siring ni Tom may-ada niya maaram kan Mary nga diri pa kita mag-aram** (Tom says he knows something about Mary that we don't know yet). With a pronoun it is **siring niya**, and it can follow the quote, as in the news sentence ending **siring niya sumala ha kopya han news conference**.",
    "**Nga** links a verb of saying to the reported statement: **Nasiring kita nga angay kita dumaog** (We said we should win) and **Hin-o an nagsumát haim nga masakít ako?** (Who told you that I was sick?).",
    "A reported question is linked with **kun** and the question word: **kun ano** (what) in **Hi Tom ba an nagsiring ha imo kun ano an nahitabo?** (Was Tom the one who told you what happened?) and **kun diin** (where) in **Maaram ka kun diin gintagu ni Tom an aspirin?**",
    "For telling, use **sumati**: **Waray pa ako nira sumati hin bisan ano** (They haven't told me anything yet). For asking, use **magpakiana ha**: **Waray pa ako magpakiana ha iya** (I haven't asked her yet)."
   ],
   "ex": [
    [
     "Siring ni Tom may-ada niya maaram kan Mary nga diri pa kita mag-aram.",
     "Tom says he knows something about Mary that we don't know yet."
    ],
    [
     "Nasiring kita nga angay kita dumaog.",
     "We said we should win."
    ],
    [
     "¿Hin-o an nagsumát haim nga masakít ako?",
     "Who told you that I was sick?"
    ],
    [
     "Hi Tom ba an nagsiring ha imo kun ano an nahitabo?",
     "Was Tom the one who told you what happened?"
    ],
    [
     "Waray pa ako nira sumati hin bisan ano.",
     "They haven't told me anything yet."
    ],
    [
     "Waray pa ako magpakiana ha iya.",
     "I haven't asked her yet."
    ]
   ],
   "drills": [
    [
     "Say in Waray: We said we should win.",
     [
      "Nasiring kita nga angay kita dumaog."
     ]
    ],
    [
     "Ask in Waray: Who told you that I was sick?",
     [
      "Hin-o an nagsumát haim nga masakít ako?",
      "Hin-o an nagsumat haim nga masakit ako?"
     ]
    ],
    [
     "Say in Waray with magpakiana: I haven't asked her yet.",
     [
      "Waray pa ako magpakiana ha iya."
     ]
    ],
    [
     "Say in Waray: They haven't told me anything yet.",
     [
      "Waray pa ako nira sumati hin bisan ano."
     ]
    ],
    [
     "Ask in Waray: Was Tom the one who told you what happened?",
     [
      "Hi Tom ba an nagsiring ha imo kun ano an nahitabo?"
     ]
    ],
    [
     "Ask in Waray: Do you know where Tom keeps the aspirin?",
     [
      "Maaram ka kun diin gintagu ni Tom an aspirin?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Tom say?",
   "lines": [
    [
     "A",
     "¿Sinumatan ka ni Tom?",
     "Did Tom tell you?"
    ],
    [
     "B",
     "Waray pa ako nira sumati hin bisan ano.",
     "They haven't told me anything yet."
    ],
    [
     "A",
     "Siring ni Tom may-ada niya maaram kan Mary nga diri pa kita mag-aram.",
     "Tom says he knows something about Mary that we don't know yet."
    ],
    [
     "B",
     "Waray ko pa hiya pakianhi.",
     "I haven't asked her yet."
    ],
    [
     "A",
     "Sumati ako ano it imo masisiring kan Tom.",
     "Tell me how you feel about Tom."
    ],
    [
     "B",
     "Diri ako maaram hiton akon angay buhaton.",
     "I didn't know what I should be doing."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom say he knows?",
     "a": [
      "Something about Mary",
      "something about Mary that they don't know yet"
     ]
    },
    {
     "q": "Has B asked Mary yet?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Na and waray pa: already and not yet",
  "goal": "You can say what has already happened, what has not happened yet and what someone has never done.",
  "can": [
   "I can say already with na",
   "I can say not yet with waray pa",
   "I can ask whether something is finished with … na?"
  ],
  "words": [
   [
    "nanngita",
    "looked for",
    "v"
   ],
   [
    "nawawara",
    "missing",
    "v"
   ],
   [
    "umabot",
    "arrived",
    "v"
   ],
   [
    "tren",
    "train",
    "n"
   ],
   [
    "pala",
    "just; it turns out",
    "particle"
   ],
   [
    "kasimana",
    "weeks",
    "n"
   ],
   [
    "nahuman",
    "finished",
    "v"
   ],
   [
    "tapusa",
    "finish",
    "v"
   ],
   [
    "manhugas",
    "wash",
    "v"
   ],
   [
    "plato",
    "dishes; plate",
    "n"
   ],
   [
    "medyo",
    "a little; rather",
    "adv"
   ],
   [
    "urhi",
    "late",
    "adj"
   ],
   [
    "makakadto",
    "has gone; can go",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: na, waray pa",
   "summary": "Nanngita na kami bisan diin means We've looked everywhere.",
   "body": [
    "**Na** after the first word marks something that has already happened or is now the case: **Nanngita na kami bisan diin** (We've looked everywhere). With a length of time it says how long something has been going on: **Tuló na kasimana nawawara hi Tom** (Tom has been missing three weeks).",
    "**Waray pa** says something has not happened yet: **Waray pa iton tapusa ni Tom** (Tom hasn't done that yet) and **Waray pa ako manhugas han plato** (I haven't washed the dishes yet).",
    "To ask whether something is done, put **na** into the question: **Nahuman mo na an' im' homework?** (Have you finished your homework yet?).",
    "**Waray pa** also covers never so far: **Sigurado ako waray pa makakadto hi Tom ha Boston** (I'm sure that Tom has never been to Boston). **Pala** adds that something has just happened: **Umabot pala an tren nganhi** (The train has just arrived here)."
   ],
   "ex": [
    [
     "Nanngita na kami bisan diin.",
     "We've looked everywhere."
    ],
    [
     "Tuló na kasimana nawawara hi Tom.",
     "Tom has been missing three weeks."
    ],
    [
     "Waray pa iton tapusa ni Tom.",
     "Tom hasn't done that yet."
    ],
    [
     "Waray pa ako manhugas han plato.",
     "I haven't washed the dishes yet."
    ],
    [
     "¿Nahuman mo na an' im' homework?",
     "Have you finished your homework yet?"
    ],
    [
     "Umabot pala an tren nganhi.",
     "The train has just arrived here."
    ]
   ],
   "drills": [
    [
     "Say in Waray: We've looked everywhere.",
     [
      "Nanngita na kami bisan diin."
     ]
    ],
    [
     "Say in Waray: Tom hasn't done that yet.",
     [
      "Waray pa iton tapusa ni Tom."
     ]
    ],
    [
     "Say in Waray: I haven't washed the dishes yet.",
     [
      "Waray pa ako manhugas han plato."
     ]
    ],
    [
     "Ask in Waray: Have you finished your homework yet?",
     [
      "Nahuman mo na an' im' homework?"
     ]
    ],
    [
     "Say in Waray: Tom has been missing three weeks.",
     [
      "Tuló na kasimana nawawara hi Tom.",
      "Tulo na kasimana nawawara hi Tom."
     ]
    ],
    [
     "Say in Waray: I'm sure that Tom has never been to Boston.",
     [
      "Sigurado ako waray pa makakadto hi Tom ha Boston."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the station",
   "lines": [
    [
     "A",
     "Medyo urhi kami na umabot.",
     "We've arrived a little late."
    ],
    [
     "B",
     "Umabot pala an tren nganhi.",
     "The train has just arrived here."
    ],
    [
     "A",
     "¿Nakit-an mo na hi Tom?",
     "Have you seen Tom yet?"
    ],
    [
     "B",
     "Waray pa. Nanngita na kami bisan diin.",
     "Not yet. We've looked everywhere."
    ],
    [
     "A",
     "Lumakat na ha Boston hi Tom.",
     "Tom has left Boston already."
    ],
    [
     "B",
     "Salamat na la.",
     "Thanks anyway."
    ]
   ],
   "qs": [
    {
     "q": "Has B found Tom yet?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Which city has Tom already left?",
     "a": [
      "Boston"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Katapos han karisyohan: telling events in order",
  "goal": "You can tell what happened before, after and when something else happened.",
  "can": [
   "I can say after with katapos han and kahuman",
   "I can say when I got home with pag-uli",
   "I can ask when something happened with kakan-o"
  ],
  "words": [
   [
    "kahuman",
    "after; then",
    "conj"
   ],
   [
    "katapos",
    "after",
    "prep"
   ],
   [
    "antes",
    "before",
    "conj"
   ],
   [
    "hulát",
    "wait",
    "v"
   ],
   [
    "mahuman",
    "be done",
    "v"
   ],
   [
    "kahulog",
    "fall",
    "n"
   ],
   [
    "pag-uli",
    "on getting home",
    "phrase"
   ],
   [
    "nasabotan",
    "realized",
    "v"
   ],
   [
    "nawara",
    "lost; got lost",
    "v"
   ],
   [
    "pitaka",
    "wallet",
    "n"
   ],
   [
    "kakan-o",
    "when (in the past)",
    "adv"
   ],
   [
    "karisyohan",
    "party",
    "n"
   ],
   [
    "nanhámis",
    "cleaned up",
    "v"
   ],
   [
    "kirigta",
    "meeting",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrating past events in sequence",
   "summary": "Nanhámis akó katapos han karisyohan means I cleaned up after the party.",
   "body": [
    "**Katapos han** plus a noun means after that event: **Nanhámis akó katapos han karisyohan** (I cleaned up after the party).",
    "**Kahuman** introduces a whole clause that happened first: **Kahuman nahitabo an aksidente, gindara hi Gibson ha usa ka ospital** (After the accident occurred, Gibson was transported to a hospital). **Antes** does the opposite: **Antes pa umabot an mga sundalo** (Prior to the arrival of troops).",
    "Short time phrases can open the sentence: **han kahulog ko** (after I fell) in **Maul-ul an akon luyo han kahulog ko**, and **pag-uli** (when I got home) in **Pag-uli nasabotan ko nga nawara an akon pitaka**.",
    "To say until, use **hulát nga**: **Hulát nga mahuman akó káon** (Wait until I'm done eating). To ask when something happened in the past, use **kakan-o**: **Kakan-o nimo hira urhi nga nahikit-an?** (When did you last see them?); compare **san-o**, which the course uses for things still to come."
   ],
   "ex": [
    [
     "Nanhámis akó katapos han karisyohan.",
     "I cleaned up after the party."
    ],
    [
     "Maul-ul an akon luyo han kahulog ko.",
     "After I fell, my back hurt."
    ],
    [
     "Pag-uli nasabotan ko nga nawara an akon pitaka.",
     "When I got home, I realized I had lost my wallet."
    ],
    [
     "Hulát nga mahuman akó káon.",
     "Wait until I'm done eating."
    ],
    [
     "Kakan-o nimo hira urhi nga nahikit-an?",
     "When did you last see them?"
    ],
    [
     "Kahuman nahitabo an aksidente, gindara hi Gibson ha usa ka ospital pero namatay waray la pag-iha.",
     "After the accident occurred, Gibson was transported to a hospital but died shortly afterwards."
    ]
   ],
   "drills": [
    [
     "Say in Waray: I cleaned up after the party.",
     [
      "Nanhámis akó katapos han karisyohan."
     ]
    ],
    [
     "Say in Waray: After I fell, my back hurt.",
     [
      "Maul-ul an akon luyo han kahulog ko."
     ]
    ],
    [
     "Say in Waray: Wait until I'm done eating.",
     [
      "Hulát nga mahuman akó káon."
     ]
    ],
    [
     "Ask in Waray: When did you last see them?",
     [
      "Kakan-o nimo hira urhi nga nahikit-an?"
     ]
    ],
    [
     "Say in Waray: When I got home, I realized I had lost my wallet.",
     [
      "Pag-uli nasabotan ko nga nawara an akon pitaka."
     ]
    ],
    [
     "Ask in Waray: When did you translate this letter?",
     [
      "Kakan-o niyo ginhubad iní nga surat?",
      "Kakan-o niyo ginhubad ini nga surat?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The lost wallet",
   "lines": [
    [
     "A",
     "Kakan-o nimo hira urhi nga nahikit-an?",
     "When did you last see them?"
    ],
    [
     "B",
     "Kakulop an kirigta.",
     "The meeting took place yesterday."
    ],
    [
     "A",
     "¿Ano an imo ginbuhat katapos han kirigta?",
     "What did you do after the meeting?"
    ],
    [
     "B",
     "Pag-uli nasabotan ko nga nawara an akon pitaka.",
     "When I got home, I realized I had lost my wallet."
    ],
    [
     "A",
     "¡Ayaw gad!",
     "Oh no!"
    ],
    [
     "B",
     "Nanngita na kami bisan diin.",
     "We've looked everywhere."
    ],
    [
     "A",
     "Kitáun ko.",
     "Let me find out."
    ]
   ],
   "qs": [
    {
     "q": "When was the meeting?",
     "a": [
      "Yesterday"
     ]
    },
    {
     "q": "What did B lose?",
     "a": [
      "A wallet",
      "wallet",
      "B's wallet"
     ]
    }
   ]
  },
  "text": {
   "title": "An nawara nga pitaka",
   "kind": "Story",
   "paras": [
    [
     "Kakulop an kirigta. Katapos han kirigta, umuli ako.",
     "The meeting took place yesterday. After the meeting, I went home."
    ],
    [
     "Pag-uli nasabotan ko nga nawara an akon pitaka. Nanngita ako bisan diin.",
     "When I got home, I realized I had lost my wallet. I looked everywhere."
    ],
    [
     "Kahuman, gintawagan ko hi Tom. Siring niya adto an pitaka ha iya balay.",
     "Then I called Tom. He said the wallet was at his house."
    ]
   ],
   "qs": [
    {
     "q": "When was the meeting?",
     "a": [
      "Yesterday"
     ]
    },
    {
     "q": "What did the narrator realize on getting home?",
     "a": [
      "That the wallet was lost",
      "They had lost their wallet"
     ]
    },
    {
     "q": "Where was the wallet?",
     "a": [
      "At Tom's house",
      "Tom's house"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Permi, masúkot: habits and change",
  "goal": "You can describe how often people do things and what is changing.",
  "can": [
   "I can say always with permi and permanente",
   "I can say often with masúkot and usually with kasagaran",
   "I can describe a change with verbs like nagtitiraot"
  ],
  "words": [
   [
    "permi",
    "always",
    "adv"
   ],
   [
    "permanente",
    "always; constantly",
    "adv"
   ],
   [
    "kasagaran",
    "often; usually",
    "adv"
   ],
   [
    "masúkot",
    "often",
    "adv"
   ],
   [
    "kada",
    "every; each",
    "particle"
   ],
   [
    "nagtitiraot",
    "getting worse",
    "v"
   ],
   [
    "pangitaan",
    "eyesight",
    "n"
   ],
   [
    "nareklamo",
    "complains",
    "v"
   ],
   [
    "namamati",
    "listens",
    "v"
   ],
   [
    "natrabaho",
    "works",
    "v"
   ],
   [
    "makápoy",
    "exhausting",
    "adj"
   ],
   [
    "magpinanhunahuna",
    "think about",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing habits, frequency and change",
   "summary": "Permanente natrabaho hi Tom means Tom is always working.",
   "body": [
    "**Permi** and **permanente** mean always and stand before the verb: **Hi Tom permi nareklamo mahitungod kan Mary** (Tom is always complaining about Mary) and **Permanente natrabaho hi Tom** (Tom is always working).",
    "**Masúkot** means often: **Masúkot ako magpinanhunahuna kan Tom** (I think about Tom often). **Kasagaran** means often or usually and can open a sentence: **Kasagaran may-ada simple nga solusyon ha sugad hin komplikado nga problema** (There's often a simple solution to what seems like a complicated problem).",
    "**Kada** means every: **Makápoy han kada ádlaw** (Every day was exhausting). For never as a habit, put **diri** before the verb: **Diri namamati hi Tom kan Mary** (Tom never listens to Mary).",
    "Several verbs for ongoing habits and changes repeat a syllable: **namamati** (listens), **nagtitiraot** (is getting worse). Learn them as whole words: **Iton ákòn pangitaan nagtitiraot** (My eyesight is getting worse)."
   ],
   "ex": [
    [
     "Hi Tom permi nareklamo mahitungod kan Mary.",
     "Tom is always complaining about Mary."
    ],
    [
     "Permanente natrabaho hi Tom.",
     "Tom is always working."
    ],
    [
     "Masúkot ako magpinanhunahuna kan Tom.",
     "I think about Tom often."
    ],
    [
     "Makápoy han kada ádlaw.",
     "Every day was exhausting."
    ],
    [
     "Diri namamati hi Tom kan Mary.",
     "Tom never listens to Mary."
    ],
    [
     "Iton ákòn pangitaan nagtitiraot.",
     "My eyesight is getting worse."
    ]
   ],
   "drills": [
    [
     "Say in Waray with permanente: Tom is always working.",
     [
      "Permanente natrabaho hi Tom."
     ]
    ],
    [
     "Say in Waray: Tom is always complaining about Mary.",
     [
      "Hi Tom permi nareklamo mahitungod kan Mary."
     ]
    ],
    [
     "Say in Waray: I think about Tom often.",
     [
      "Masúkot ako magpinanhunahuna kan Tom."
     ]
    ],
    [
     "Say in Waray: My eyesight is getting worse.",
     [
      "Iton ákòn pangitaan nagtitiraot.",
      "Iton akon pangitaan nagtitiraot."
     ]
    ],
    [
     "Say in Waray: Every day was exhausting.",
     [
      "Makápoy han kada ádlaw."
     ]
    ],
    [
     "Say in Waray with namamati: Tom never listens to Mary.",
     [
      "Diri namamati hi Tom kan Mary."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "About Tom",
   "lines": [
    [
     "A",
     "Permanente natrabaho hi Tom.",
     "Tom is always working."
    ],
    [
     "B",
     "Ngan hi Tom permi nareklamo mahitungod kan Mary.",
     "And Tom is always complaining about Mary."
    ],
    [
     "A",
     "Diri namamati hi Tom kan Mary.",
     "Tom never listens to Mary."
    ],
    [
     "B",
     "Masúkot ako magpinanhunahuna kan Tom.",
     "I think about Tom often."
    ],
    [
     "A",
     "¿Nahigugma ka?",
     "Are you in love?"
    ],
    [
     "B",
     "Oo. Nahigugma ako.",
     "Yes. I am in love."
    ]
   ],
   "qs": [
    {
     "q": "What is Tom always doing?",
     "a": [
      "Working",
      "Complaining about Mary",
      "working and complaining about Mary"
     ]
    },
    {
     "q": "How does B feel about Tom?",
     "a": [
      "B is in love",
      "in love",
      "thinks about him often"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a person you know: what they always do, what they never do, and something about you that is changing.",
   "sub": "A good answer uses permi or permanente for always, diri with a habit verb for never, masúkot for often, and one change verb such as nagtitiraot.",
   "use": [
    "permi",
    "masúkot",
    "nagtitiraot"
   ],
   "model": [
    "Permanente natrabaho hi Tom. Hi Tom permi nareklamo mahitungod kan Mary. Diri namamati hi Tom kan Mary. Masúkot ako magpinanhunahuna kan Tom. Iton ákòn pangitaan nagtitiraot.",
    "The model moves from always to never to often, then ends with a change."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Unta: wishes and regrets",
  "goal": "You can express wishes, hopes and regrets about what did or did not happen.",
  "can": [
   "I can make a wish with Unta …",
   "I can express regret with unta and a completed verb",
   "I can talk about an unreal past with Kon … mahimo unta"
  ],
  "words": [
   [
    "unta",
    "I wish; I hope; should have",
    "particle"
   ],
   [
    "hinaot",
    "may it be; hopefully",
    "particle"
   ],
   [
    "nakakagkayakan",
    "could talk",
    "v"
   ],
   [
    "ginpalit",
    "bought",
    "v"
   ],
   [
    "bisikleta",
    "bicycle",
    "n"
   ],
   [
    "nala",
    "just; only",
    "particle"
   ],
   [
    "napakyas",
    "failed",
    "v"
   ],
   [
    "ginpapadaug",
    "let win",
    "v"
   ],
   [
    "baraha",
    "cards",
    "n"
   ],
   [
    "magmaupay",
    "get well",
    "v"
   ],
   [
    "talwas",
    "safe",
    "adj"
   ],
   [
    "ngatanan",
    "everyone; all",
    "pron"
   ],
   [
    "kaso",
    "but",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Unreal and hypothetical situations with unta",
   "summary": "Unta nakakagkayakan ako ha imo means I wish I could talk to you.",
   "body": [
    "**Unta** at the start of a sentence turns it into a wish or a hope: **Unta nakakagkayakan ako ha imo** (I wish I could talk to you) and **Unta talwas ngatanan** (I hope everyone is safe).",
    "With a completed verb, **unta** expresses regret about the past: **Unta ginpalit ko nala iton nga bisikleta** (I wish I'd bought that bicycle).",
    "Inside a sentence, **unta** marks what should have happened, and **kaso** (but) gives the reason it did not: **Ginpapadaug ko nala unta hiya kaso maupay gudla liwat tak mga baraha** (I should have let her win but my cards were too good).",
    "For an unreal past condition, the attested pattern is **Kon** plus a completed verb, then **mahimo unta**: **Kon napakyas an mga kaalyado, bangen mahimo unta nga masakop han Germany an Britanya** (Had the Allies failed, Germany probably would have been able to conquer Britain). For a formal good wish, use **Hinaot unta nga**: **Hinaot unta nga magmaupay ka diretso** (I wish you a quick recovery)."
   ],
   "ex": [
    [
     "Unta nakakagkayakan ako ha imo.",
     "I wish I could talk to you."
    ],
    [
     "Unta talwas ngatanan.",
     "I hope everyone is safe."
    ],
    [
     "Unta ginpalit ko nala iton nga bisikleta.",
     "I wish I'd bought that bicycle."
    ],
    [
     "Ginpapadaug ko nala unta hiya kaso maupay gudla liwat tak mga baraha.",
     "I should have let her win but my cards were too good."
    ],
    [
     "Kon napakyas an mga kaalyado, bangen mahimo unta nga masakop han Germany an Britanya sugad la han nahibibilin nga bahin han Europa.",
     "Had the Allies failed, Germany probably would have been able to conquer Britain as it had the rest of Europe."
    ],
    [
     "Hinaot unta nga magmaupay ka diretso.",
     "I wish you a quick recovery."
    ]
   ],
   "drills": [
    [
     "Say in Waray: I wish I could talk to you.",
     [
      "Unta nakakagkayakan ako ha imo."
     ]
    ],
    [
     "Say in Waray: I wish I'd bought that bicycle.",
     [
      "Unta ginpalit ko nala iton nga bisikleta."
     ]
    ],
    [
     "Say in Waray: I hope everyone is safe.",
     [
      "Unta talwas ngatanan."
     ]
    ],
    [
     "Wish someone a quick recovery in Waray.",
     [
      "Hinaot unta nga magmaupay ka diretso."
     ]
    ],
    [
     "Say in Waray: I should have let her win but my cards were too good.",
     [
      "Ginpapadaug ko nala unta hiya kaso maupay gudla liwat tak mga baraha."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the card game",
   "lines": [
    [
     "A",
     "Nagdaog ka.",
     "You won."
    ],
    [
     "B",
     "Ginpapadaug ko nala unta hiya kaso maupay gudla liwat tak mga baraha.",
     "I should have let her win but my cards were too good."
    ],
    [
     "A",
     "¿Háin hi Mary yana?",
     "Where is Mary now?"
    ],
    [
     "B",
     "Tipakadto hiya ha ospital.",
     "She's going to the hospital."
    ],
    [
     "A",
     "¡Ayaw gad! Unta talwas hiya.",
     "Oh no! I hope she's safe."
    ],
    [
     "B",
     "Hinaot unta nga magmaupay hiya diretso.",
     "I hope she makes a quick recovery."
    ]
   ],
   "qs": [
    {
     "q": "Who won the card game?",
     "a": [
      "B",
      "the second speaker"
     ]
    },
    {
     "q": "Where is Mary going?",
     "a": [
      "To the hospital",
      "the hospital"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about something you regret, something you wish for now, and a hope for other people.",
   "sub": "A good answer uses unta with a completed verb for regret, Unta at the start for a wish, and a hope such as Unta talwas ngatanan.",
   "use": [
    "unta",
    "ginpalit",
    "talwas"
   ],
   "model": [
    "Unta ginpalit ko nala iton nga bisikleta. Ginpapadaug ko nala unta hiya kaso maupay gudla liwat tak mga baraha. Unta nakakagkayakan ako ha imo. Unta talwas ngatanan.",
    "The model separates two regrets, a present wish and a hope for others."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kahilaba, kalaksi: abstract nouns",
  "goal": "You can recognise and use ka- nouns that name qualities, measures and abstract ideas.",
  "can": [
   "I can name a measure with kahilaba and kahalapad",
   "I can tell malaksi (quickly) from kalaksi (speed)",
   "I can use abstract nouns such as kadaugan and kagawasan with an, hin and han"
  ],
  "words": [
   [
    "kahilaba",
    "length",
    "n"
   ],
   [
    "kahalapad",
    "width",
    "n"
   ],
   [
    "kalaksi",
    "speed",
    "n"
   ],
   [
    "malaksi",
    "quickly; rapidly",
    "adv"
   ],
   [
    "kadamuon",
    "amount",
    "n"
   ],
   [
    "kadaugan",
    "victory",
    "n"
   ],
   [
    "kagawasan",
    "freedom",
    "n"
   ],
   [
    "kasaysayan",
    "history",
    "n"
   ],
   [
    "kamatayon",
    "death",
    "n"
   ],
   [
    "kataposan",
    "end",
    "n"
   ],
   [
    "ginsukol",
    "measured",
    "v"
   ],
   [
    "kwarto",
    "room",
    "n"
   ],
   [
    "pakiana",
    "question",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: abstract nouns with ka-",
   "summary": "Iya ginsukol an kahilaba han kwarto means She measured the length of the room.",
   "body": [
    "Many Waray nouns for measures and qualities begin with **ka-**: **kahilaba** (length) in **Iya ginsukol an kahilaba han kwarto** (She measured the length of the room), and **kahalapad** (width) in **An hubang diyes piyes an kahalapad** (The ditch is ten feet wide). The thing measured follows **han**.",
    "Compare a describing word with its noun. **Malaksi** means rapidly in **An tigda nga mga batasan han mga Parisian malaksi la mawawara** (Parisians' abrupt exteriors will rapidly evaporate), while **kalaksi** names the speed itself in **An kalaksi han 802.11n mas makusog hin duro**. Treat this as a pattern to notice in what you read, not a rule for making new words.",
    "Other abstract nouns end in **-an**, such as **kadaugan** (victory) in **Naka-angkon hira hin kadaugan** and **kasaysayan** (history), or in **-on**, such as **kadamuon** (amount) and **kamatayon** (death).",
    "Abstract nouns take the same markers as any noun: **an** for the topic, **hin** for an indefinite object (**hin kagawasan**, **hin kadaugan**) and **han** for of (**an kahilaba han kwarto**, **han kadamuon han Hydrogen**)."
   ],
   "ex": [
    [
     "Iya ginsukol an kahilaba han kwarto.",
     "She measured the length of the room."
    ],
    [
     "An hubang diyes piyes an kahalapad.",
     "The ditch is ten feet wide."
    ],
    [
     "Naka-angkon hira hin kadaugan.",
     "They gained a victory."
    ],
    [
     "An tigda nga mga batasan han mga Parisian malaksi la mawawara kon magpakita ka hin patiuna nga mga katalahoran.",
     "Parisians' abrupt exteriors will rapidly evaporate if you display some basic courtesies."
    ],
    [
     "An postmodern nga diskarte ha paghibaro naghahatag hin kagawasan tikang ha kahingpitan. Waray usa nga maopay nga paagi para mahibaro.",
     "The postmodern approach to learning offers the freedom from absolutes. There is no one good way to learn."
    ],
    [
     "Asya ini an pinakadako nga pagpalit ha kasaysayan han eBay.",
     "It is the biggest acquisition in eBay's history."
    ]
   ],
   "drills": [
    [
     "Say in Waray: She measured the length of the room.",
     [
      "Iya ginsukol an kahilaba han kwarto."
     ]
    ],
    [
     "Say in Waray: The ditch is ten feet wide.",
     [
      "An hubang diyes piyes an kahalapad."
     ]
    ],
    [
     "Say in Waray: They gained a victory.",
     [
      "Naka-angkon hira hin kadaugan."
     ]
    ],
    [
     "Say in Waray: It is the biggest acquisition in eBay's history.",
     [
      "Asya ini an pinakadako nga pagpalit ha kasaysayan han eBay."
     ]
    ],
    [
     "Ask in Waray: What's the length of the room?",
     [
      "Ano an kahilaba han kwarto?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A hard question",
   "lines": [
    [
     "A",
     "¿Ano man it problema Tom?",
     "Well, what's the problem, Tom?"
    ],
    [
     "Tom",
     "Makuri iton nga pakiana.",
     "That's a hard question."
    ],
    [
     "A",
     "¿Ano an pakiana?",
     "What is the question?"
    ],
    [
     "Tom",
     "¿Ano an kahilaba han kwarto?",
     "What's the length of the room?"
    ],
    [
     "A",
     "Kasagaran may-ada simple nga solusyon ha sugad hin komplikado nga problema.",
     "There's often a simple solution to what seems like a complicated problem."
    ],
    [
     "Tom",
     "Salamat na la.",
     "Thanks anyway."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom find hard?",
     "a": [
      "A question",
      "the question about the length of the room"
     ]
    },
    {
     "q": "What does Tom need to know?",
     "a": [
      "The length of the room",
      "how long the room is"
     ]
    }
   ]
  },
  "text": {
   "title": "Atom, tubig ngan bulawan",
   "kind": "Article",
   "paras": [
    [
     "Gudtiay hinduro an mga atom nga an trilyon ha ira mahimo umigo ha punto ha kataposan hini nga mga pulong. An nucleus ginkokompwesto hin duha nga particle - an mga neutron ngan proton.",
     "Atoms are so incredibly tiny that trillions of them could fit into the period at the end of this sentence. The nucleus consists of two particles: neutrons and protons."
    ],
    [
     "An tubig usa gihapon nga pananglitan. An compound nga tubig hinimo hin duha nga hydrogen atoms ngan usa nga oxygen atom. Bisan kon an pisikal nga estado hini mahimo magbag-o, an kemikal nga estado hini nagpapabilin nga amo la gihapon.",
     "Water is another example. The compound water is made up of two hydrogen atoms and one oxygen atom. Although its physical state may change, its chemical state remains the same."
    ],
    [
     "An bulawan in puydi himoon ha magkadirodilain nga porma. Puydi ini i-rolyo ngadto ha gudtiay nga mga porma.",
     "Gold may be worked into all sorts of shapes. It can be rolled into tiny shapes."
    ]
   ],
   "qs": [
    {
     "q": "Which two particles make up the nucleus?",
     "a": [
      "Neutrons and protons",
      "protons and neutrons"
     ]
    },
    {
     "q": "What is water made of?",
     "a": [
      "Two hydrogen atoms and one oxygen atom"
     ]
    },
    {
     "q": "What stays the same when water changes its physical state?",
     "a": [
      "Its chemical state",
      "the chemical state"
     ]
    }
   ]
  }
 }
]);
