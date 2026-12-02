import { advBlock } from './_adv.js';

// Māori B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MI = advBlock('mi', 34, [
 {
  "level": "A2",
  "title": "Waea atu: calls and messages",
  "goal": "Pass on a message, report a phone call and thank someone for letting you know.",
  "can": [
   "Report a call with I waea atu ahau ki a ia",
   "Pass on a message with Kī atu ki a rātou …",
   "Thank someone with Kia ora mō tō whakamōhio mai i a au"
  ],
  "words": [
   [
    "waea atu",
    "to phone someone",
    "phrase"
   ],
   [
    "nama waea",
    "phone number",
    "n"
   ],
   [
    "whakamōhio",
    "to inform, let know",
    "v"
   ],
   [
    "kī atu",
    "tell (someone)",
    "phrase"
   ],
   [
    "mea nui",
    "something important",
    "phrase"
   ],
   [
    "maharatia",
    "remember (command)",
    "v"
   ],
   [
    "tuhia",
    "write down (command or passive)",
    "v"
   ],
   [
    "hoatu",
    "to give (away from the speaker)",
    "v"
   ],
   [
    "homai",
    "give (to me)",
    "v"
   ],
   [
    "ināianei",
    "now",
    "adv"
   ],
   [
    "hoki atu",
    "to go back",
    "phrase"
   ],
   [
    "wātea",
    "free, available",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Atu and mai: messages and direction",
   "summary": "Atu points away from the speaker and mai points toward the speaker: Kia ora mō tō whakamōhio mai i a au means Thanks for letting me know.",
   "body": [
    "Māori adds a small direction word after the verb. **atu** means away from the speaker, toward someone else. When you phone another person the call goes away from you: **I waea atu ahau ki a ia mā te waea** (I called him on the telephone).",
    "**mai** means toward the speaker. When someone informs you, the news comes toward you: **Kia ora mō tō whakamōhio mai i a au** (Thanks for letting me know). Compare **Haere mai i a au ināianei** (Come with me now), where the movement is toward the speaker.",
    "To pass on a message, use **kī atu** (tell, away from you) with **ki a** before the people: **Kī atu ki a rāua he mea nui** (Tell the two of them it's important). For three or more people say **ki a rātou**.",
    "The same direction idea is built into two common verbs of giving: **hoatu** (give away from the speaker) and **homai** (give to me). **Ka hoatu au ki a koe he tauira** (I'll give you some examples); **Homai te pīkau** (Give me the backpack).",
    "For a written note, **tuhia** (written down) appears with **kua**: **Kua tuhia e au tana nama waea** (I have written down his phone number). A reminder uses **maharatia**: **Maharatia ki te kite i a ia āpōpō** (Remember to see him tomorrow)."
   ],
   "ex": [
    [
     "I waea atu ahau ki a ia mā te waea.",
     "I called him on the telephone."
    ],
    [
     "Kia ora mō tō whakamōhio mai i a au.",
     "Thanks for the heads-up."
    ],
    [
     "Kī atu ki a rāua he mea nui.",
     "Please tell the two of them it's important."
    ],
    [
     "Kua tuhia e au tana nama waea.",
     "I have written down his phone number."
    ],
    [
     "Ka hoatu au ki a koe he tauira.",
     "I'll give you some examples."
    ],
    [
     "Haere mai i a au ināianei.",
     "Come with me now."
    ]
   ],
   "drills": [
    [
     "Say in Māori: I called him on the telephone.",
     [
      "I waea atu ahau ki a ia mā te waea."
     ]
    ],
    [
     "Say in Māori: Please tell them (three or more people) it's important.",
     [
      "Kī atu ki a rātou he mea nui."
     ]
    ],
    [
     "Say in Māori: Thanks for letting me know.",
     [
      "Kia ora mō tō whakamōhio mai i a au."
     ]
    ],
    [
     "Say in Māori: I have written down his phone number.",
     [
      "Kua tuhia e au tana nama waea."
     ]
    ],
    [
     "Say in Māori: Remember to see him tomorrow.",
     [
      "Maharatia ki te kite i a ia āpōpō."
     ]
    ],
    [
     "Say in Māori: Give me the backpack.",
     [
      "Homai te pīkau."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "He karere mō Tom",
   "lines": [
    [
     "A",
     "Kei te wātea koe āpōpō?",
     "Are you free tomorrow?"
    ],
    [
     "B",
     "Āe. He aha te raru?",
     "Yes. What's the problem?"
    ],
    [
     "A",
     "Kei te māuiui a Tom. I waea atu ahau ki a ia mā te waea.",
     "Tom is sick. I called him on the telephone."
    ],
    [
     "B",
     "Kia ora mō tō whakamōhio mai i a au.",
     "Thanks for letting me know."
    ],
    [
     "A",
     "Maharatia ki te kite i a ia āpōpō.",
     "Remember to see him tomorrow."
    ],
    [
     "B",
     "Āe. Kei a koe tana nama waea?",
     "Yes. Do you have his phone number?"
    ],
    [
     "A",
     "Kua tuhia e au tana nama waea.",
     "I have written down his phone number."
    ],
    [
     "B",
     "Ka pai. Ka waea atu ahau ki a ia.",
     "Good. I'll phone him."
    ]
   ],
   "qs": [
    {
     "q": "Who is sick?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What has A written down?",
     "a": [
      "Tom's phone number",
      "his phone number"
     ]
    },
    {
     "q": "What will B do?",
     "a": [
      "phone Tom",
      "call him",
      "see Tom tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "He reta ki tōku hoa",
   "kind": "Letter",
   "paras": [
    [
     "Kia ora e hoa! Kei te pēhea koe? Kei te pai ahau.",
     "Hello, friend! How are you? I'm well."
    ],
    [
     "I waea atu ahau ki a Tom inanahi. Kei te māuiui ia. Maharatia ki te kite i a ia āpōpō.",
     "I phoned Tom yesterday. He is sick. Remember to see him tomorrow."
    ],
    [
     "Ka hoatu au ki a koe tana nama waea. Ka kite anō!",
     "I'll give you his phone number. See you again!"
    ]
   ],
   "qs": [
    {
     "q": "Who did the writer phone?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When should the friend see Tom?",
     "a": [
      "tomorrow"
     ]
    },
    {
     "q": "What will the writer give the friend?",
     "a": [
      "Tom's phone number",
      "his phone number"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend (80–150 words) passing on news: say who you phoned, what you learned, and what your friend should remember to do.",
   "sub": "A greeting, a sentence with waea atu, a thank-you or a reminder with maharatia, and a phone number mentioned with nama waea.",
   "use": [
    "whakamōhio",
    "nama waea",
    "maharatia"
   ],
   "model": [
    "Kia ora e hoa. Kia ora mō tō whakamōhio mai i a au. I waea atu ahau ki a Tom mā te waea. Kei te māuiui ia. Maharatia ki te kite i a ia āpōpō. Kua tuhia e au tana nama waea.",
    "The model uses atu and mai correctly for the direction of each message and ends with a clear reminder."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kua roa: experiences and results",
  "goal": "Say what has happened so far, how long something has been going on, and what you have never done.",
  "can": [
   "Say how long with Kua roa ahau e tatari ana",
   "Count days with Kua toru ngā rā … e … ana",
   "Say never with Kāore kau ahau i kite i …"
  ],
  "words": [
   [
    "tatari",
    "to wait",
    "v"
   ],
   [
    "kua roa",
    "for a long time (so far)",
    "phrase"
   ],
   [
    "huaruatia",
    "doubled",
    "v"
   ],
   [
    "mai i tērā wā",
    "since then",
    "phrase"
   ],
   [
    "kua kore",
    "no longer",
    "phrase"
   ],
   [
    "oranga",
    "life",
    "n"
   ],
   [
    "pērā rawa",
    "so, to that extent",
    "phrase"
   ],
   [
    "kātahi anō",
    "just (now)",
    "phrase"
   ],
   [
    "ngaro",
    "absent, missing",
    "v"
   ],
   [
    "kitea",
    "seen (passive of kite)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Kua: what has happened so far",
   "summary": "Kua marks a change that has happened and still matters now: Kua roa ahau e tatari ana ki a Tom means I've been waiting for Tom for a long time.",
   "body": [
    "**kua** goes before the verb, like **i** and **ka**, but it marks an action that has happened and whose result is still true now. **Kua huaruatia te utu o te kawhe mai i tērā wā** (The price of coffee has doubled since then): the price is still double.",
    "To say how long something has been going on, put **kua roa** first and the ongoing action in **e … ana**: **Kua roa ahau e tatari ana ki a Tom** (I've been waiting for Tom for a long time). A number can take the place of **roa**: **Kua toru ngā rā a Tom e ngaro ana i te kura** (Tom has been absent from school for three days).",
    "**kua kore** means no longer: **Kua kore ahau i tōu kaiako** (I'm not your teacher anymore). For experiences, the passive **kitea** with **kua** describes what someone has seen: **He maha ngā mea o te ao kua kitea e ia** (He has seen much of the world).",
    "To say you have never done something, the course corpus shows **kāore kau … i …**: **Kāore kau ahau i kite i tētahi tangata pērā rawa te riri i tōku oranga** (I've never seen anyone so angry in my life). For something that has only just happened, **kātahi anō … ka** is used: **Kātahi anō a ia ka kai** (He just ate)."
   ],
   "ex": [
    [
     "Kua roa ahau e tatari ana ki a Tom.",
     "I've been waiting for Tom for a long time."
    ],
    [
     "Kua toru ngā rā a Tom e ngaro ana i te kura.",
     "Tom has been absent from school for three days."
    ],
    [
     "Kua huaruatia te utu o te kawhe mai i tērā wā.",
     "The price of coffee has doubled since then."
    ],
    [
     "He maha ngā mea o te ao kua kitea e ia.",
     "He has seen much of the world."
    ],
    [
     "Kāore kau ahau i kite i tētahi tangata pērā rawa te riri i tōku oranga.",
     "I've never seen anyone look so angry in my life."
    ],
    [
     "Kua kore ahau i tōu kaiako.",
     "I'm not your teacher anymore."
    ]
   ],
   "drills": [
    [
     "Say in Māori: I've been waiting for Tom for a long time.",
     [
      "Kua roa ahau e tatari ana ki a Tom."
     ]
    ],
    [
     "Say in Māori: Tom has been absent from school for three days.",
     [
      "Kua toru ngā rā a Tom e ngaro ana i te kura."
     ]
    ],
    [
     "Say in Māori: The price of coffee has doubled since then.",
     [
      "Kua huaruatia te utu o te kawhe mai i tērā wā."
     ]
    ],
    [
     "Say in Māori: He has seen much of the world.",
     [
      "He maha ngā mea o te ao kua kitea e ia."
     ]
    ],
    [
     "Say in Māori: I'm not your teacher anymore.",
     [
      "Kua kore ahau i tōu kaiako."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I te toa kawhe",
   "lines": [
    [
     "A",
     "Kua roa ahau e tatari ana ki a Tom.",
     "I've been waiting for Tom for a long time."
    ],
    [
     "B",
     "Kua toru ngā rā a Tom e ngaro ana i te kura.",
     "Tom has been absent from school for three days."
    ],
    [
     "A",
     "He aha te raru? Kei te māuiui ia?",
     "What's the problem? Is he sick?"
    ],
    [
     "B",
     "Kāore au i te mōhio.",
     "I don't know."
    ],
    [
     "A",
     "Ka pai. Ka waea atu ahau ki a ia.",
     "All right. I'll phone him."
    ],
    [
     "B",
     "He kawhe māu?",
     "A coffee for you?"
    ],
    [
     "A",
     "Kāo, kia ora. Kātahi anō ahau ka kai.",
     "No, thanks. I've just eaten."
    ]
   ],
   "qs": [
    {
     "q": "How long has Tom been absent from school?",
     "a": [
      "three days",
      "3 days"
     ]
    },
    {
     "q": "Why does A not want a coffee?",
     "a": [
      "A has just eaten",
      "just ate"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "I mua i, i muri i: telling a story in order",
  "goal": "Narrate past events in order with before, after, until, at first and in the end.",
  "can": [
   "Use i mua i and i muri i for before and after",
   "Use tae noa ki for until",
   "Frame a story with i te tuatahi and i te mutunga"
  ],
  "words": [
   [
    "i mua i",
    "before",
    "phrase"
   ],
   [
    "i muri i",
    "after",
    "phrase"
   ],
   [
    "tae noa ki",
    "until",
    "phrase"
   ],
   [
    "i te tuatahi",
    "at first",
    "phrase"
   ],
   [
    "i te mutunga",
    "in the end",
    "phrase"
   ],
   [
    "tēneti",
    "tent",
    "n"
   ],
   [
    "whakatūria",
    "set up, pitched (passive)",
    "v"
   ],
   [
    "mātakitaki",
    "to watch",
    "v"
   ],
   [
    "pikitia",
    "movie",
    "n"
   ],
   [
    "oma",
    "to run",
    "v"
   ],
   [
    "mārena",
    "marriage, to marry",
    "n"
   ],
   [
    "matenga",
    "death",
    "n"
   ],
   [
    "kai hapa",
    "to have dinner",
    "phrase"
   ],
   [
    "pō",
    "night",
    "n"
   ]
  ],
  "grammar": {
   "title": "Before, after and until: events in order",
   "summary": "I mua i means before and i muri i means after: I haere māua ko Tom ki te mātakitaki i tētahi pikitia i muri i te mahi means I went to see a movie with Tom after work.",
   "body": [
    "Māori places time phrases after the main clause, built from **mua** (front) and **muri** (behind) with **i**. **i mua i** means before: **I whakatūria ā māua tēneti e māua i mua i te pō** (We pitched our tents before it got dark).",
    "**i muri i** means after: **I haere māua ko Tom ki te mātakitaki i tētahi pikitia i muri i te mahi** (I went to see a movie with Tom after work). Both are prepositions, so a noun follows them, matching the prepositional word order WALS records for Māori.",
    "**tae noa ki** means until (literally reaching as far as): **I mau tonu te mārena tae noa ki tōna matenga** (The marriage lasted until his death).",
    "A clause giving the time can also come first, separated by a comma: **E 15 ōna tau, i oma atu ia i te kāinga** (When he was 15, he ran away from home). A date uses **i te**: **I tīmata te hanganga o te whare i te 21 o Hānuere 1929**.",
    "To frame a whole story, start with **i te tuatahi** (at first) and close with **i te mutunga** (in the end): **I te tuatahi ka kitea tēnei āhuatanga i te tau 1960s** (This feature was first observed in the 1960s)."
   ],
   "ex": [
    [
     "I whakatūria ā māua tēneti e māua i mua i te pō.",
     "We pitched our tents before it got dark."
    ],
    [
     "I haere māua ko Tom ki te mātakitaki i tētahi pikitia i muri i te mahi.",
     "I went to see a movie with Tom after work."
    ],
    [
     "I mau tonu te mārena tae noa ki tōna matenga.",
     "The marriage lasted until his death."
    ],
    [
     "E 15 ōna tau, i oma atu ia i te kāinga.",
     "When he was 15, he ran away from home."
    ],
    [
     "I tīmata te hanganga o te whare i te 21 o Hānuere 1929.",
     "Construction of the building began on 21 January 1929."
    ],
    [
     "I te tuatahi ka kitea tēnei āhuatanga i te tau 1960s, engari kāore tonu tōna take i te mātauria.",
     "This feature was first observed in the 1960s, but its origin is still not well understood."
    ]
   ],
   "drills": [
    [
     "Say in Māori: We (two of us, not you) pitched our tents before it got dark.",
     [
      "I whakatūria ā māua tēneti e māua i mua i te pō."
     ]
    ],
    [
     "Say in Māori: I went to see a movie with Tom after work.",
     [
      "I haere māua ko Tom ki te mātakitaki i tētahi pikitia i muri i te mahi."
     ]
    ],
    [
     "Say in Māori: The marriage lasted until his death.",
     [
      "I mau tonu te mārena tae noa ki tōna matenga."
     ]
    ],
    [
     "Say in Māori: When he was 15, he ran away from home.",
     [
      "E 15 ōna tau, i oma atu ia i te kāinga."
     ]
    ],
    [
     "Say in Māori: He went again.",
     [
      "I haere anō ia."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I te wīkene",
   "lines": [
    [
     "A",
     "I aha koe inanahi?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "I haere māua ko Tom ki te mātakitaki i tētahi pikitia i muri i te mahi.",
     "I went to see a movie with Tom after work."
    ],
    [
     "A",
     "He pai te pikitia?",
     "Was the movie good?"
    ],
    [
     "B",
     "Āe. I kai hapa ahau i a ia i muri i te pikitia.",
     "Yes. I had dinner with him after the movie."
    ],
    [
     "A",
     "Ā, i te Rāhoroi?",
     "And on Saturday?"
    ],
    [
     "B",
     "I haere māua ki te tātahi. I whakatūria ā māua tēneti e māua i mua i te pō.",
     "We went to the beach. We pitched our tents before it got dark."
    ],
    [
     "A",
     "He pai ki a au.",
     "I like it."
    ]
   ],
   "qs": [
    {
     "q": "What did B do after work?",
     "a": [
      "went to a movie with Tom",
      "saw a movie"
     ]
    },
    {
     "q": "When did they pitch their tents?",
     "a": [
      "before dark",
      "before night"
     ]
    }
   ]
  },
  "text": {
   "title": "Te haerenga ki te tātahi",
   "kind": "Story",
   "paras": [
    [
     "I te tuatahi, i haere māua ko Tom ki te tātahi i te Rāhoroi. I whakatūria ā māua tēneti e māua i mua i te pō.",
     "First, Tom and I went to the beach on Saturday. We pitched our tents before it got dark."
    ],
    [
     "I muri i te kai, i kōrero māua tae noa ki te pō. Kei te harikoa māua.",
     "After the meal, we talked until night. We are happy."
    ],
    [
     "I te mutunga, i hoki atu māua ki te kāinga i te Rātapu. He pai ki a au!",
     "In the end, we went back home on Sunday. I liked it!"
    ]
   ],
   "qs": [
    {
     "q": "Where did they go on Saturday?",
     "a": [
      "to the beach",
      "the beach"
     ]
    },
    {
     "q": "What did they do after the meal?",
     "a": [
      "talked until night",
      "talked"
     ]
    },
    {
     "q": "When did they go home?",
     "a": [
      "on Sunday",
      "Sunday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short account (80–150 words) of a day out, telling the events in the order they happened: what you did first, what came before and after, and how the day ended.",
   "sub": "Past-tense sentences with i, at least one i mua i and one i muri i, and a closing sentence with i te mutunga.",
   "use": [
    "i mua i",
    "i muri i",
    "i te mutunga"
   ],
   "model": [
    "I te tuatahi, i haere māua ko Tom ki te tātahi. I whakatūria ā māua tēneti e māua i mua i te pō. I muri i te kai, i kōrero māua tae noa ki te pō. I te mutunga, i hoki atu māua ki te kāinga. He pai ki a au!",
    "The model frames the story with i te tuatahi and i te mutunga and orders each event with i mua i, i muri i and tae noa ki."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Nā Tom i mahi: focusing on the doer",
  "goal": "Put the person who did something first for emphasis, and deny who did it.",
  "can": [
   "Stress the doer with Nā Tom tērā mahi i mahi",
   "Deny it with Ehara nā Tom ngā rīhi i horoi",
   "Focus a noun with ko: Ko tēnei te … kua kitea e au"
  ],
  "words": [
   [
    "rīhi",
    "dishes",
    "n"
   ],
   [
    "horoi",
    "to wash",
    "v"
   ],
   [
    "nā wai",
    "by whom, whose",
    "phrase"
   ],
   [
    "tūpāpaku",
    "dead body",
    "n"
   ],
   [
    "takoto",
    "to lie (down)",
    "v"
   ],
   [
    "whakamātau",
    "testing, to test",
    "v"
   ],
   [
    "whakarite",
    "to ensure, arrange",
    "v"
   ],
   [
    "tūmanakohia",
    "expected, hoped for",
    "v"
   ],
   [
    "pukumahi",
    "hard-working",
    "adj"
   ],
   [
    "paihikara",
    "bicycle",
    "n"
   ],
   [
    "kē",
    "then, instead",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Emphasis on the doer: nā … i and mā … e",
   "summary": "Nā plus the doer, then i plus the verb, stresses who did something: Nā Tom tērā mahi i mahi means Tom is the one who did that.",
   "body": [
    "Ordinary Māori sentences start with the verb (WALS: VSO order). To make the doer the focus, move the doer to the front with **nā** and keep the verb after **i**: **Nā Tom tērā mahi i mahi** (Tom is the one who did that). The thing done sits between the doer and the verb.",
    "To deny that a particular person did it, put **ehara** in front: **Ehara nā Tom ngā rīhi i horoi** (It wasn't Tom who did the dishes). The same frame reports who said something: **Nā ngā pirihimana i kī …** (It was the police who said …).",
    "For an action that is still to happen or holds in general, the corpus shows **mā** with **e** before the verb: **Mā te whakamātau e whakarite ka mahia ngā hua ki tāu e tūmanakohia ana** (Testing ensures that products will perform as expected).",
    "To focus a noun rather than a doer, begin with **ko**: **Ko tēnei te ngeru tino nui kua kitea e au** (This is the biggest cat that I've ever seen). The focused word comes first and the rest of the sentence describes it."
   ],
   "ex": [
    [
     "Nā Tom tērā mahi i mahi.",
     "Tom is the one who did that."
    ],
    [
     "Ehara nā Tom ngā rīhi i horoi.",
     "It wasn't Tom who did the dishes."
    ],
    [
     "Nā ngā pirihimana i kī ko te āhua nei kua takoto te tūpāpaku ki reira mō te tata ki te rangi kotahi.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Mā te whakamātau e whakarite ka mahia ngā hua ki tāu e tūmanakohia ana.",
     "Testing ensures that products will perform as expected."
    ],
    [
     "Ko tēnei te ngeru tino nui kua kitea e au.",
     "This is the biggest cat that I've ever seen."
    ]
   ],
   "drills": [
    [
     "Say in Māori, stressing who did it: Tom is the one who did that.",
     [
      "Nā Tom tērā mahi i mahi."
     ]
    ],
    [
     "Say in Māori: It wasn't Tom who did the dishes.",
     [
      "Ehara nā Tom ngā rīhi i horoi."
     ]
    ],
    [
     "Say in Māori, stressing who did it: Tom did the dishes.",
     [
      "Nā Tom ngā rīhi i horoi."
     ]
    ],
    [
     "Say in Māori: This is the biggest cat that I've ever seen.",
     [
      "Ko tēnei te ngeru tino nui kua kitea e au."
     ]
    ],
    [
     "Ask in Māori: Whose bike is this?",
     [
      "Nā wai tēnei paihikara?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nā wai ngā rīhi i horoi?",
   "lines": [
    [
     "A",
     "Ehara nā Tom ngā rīhi i horoi.",
     "It wasn't Tom who did the dishes."
    ],
    [
     "B",
     "Nā wai kē?",
     "Who did, then?"
    ],
    [
     "A",
     "Nā Mary ngā rīhi i horoi.",
     "Mary is the one who did the dishes."
    ],
    [
     "B",
     "Nā Tom tērā mahi i mahi?",
     "Is Tom the one who did that?"
    ],
    [
     "A",
     "Kāo. Nā Mary anō.",
     "No. Mary again."
    ],
    [
     "B",
     "He tino pukumahi a Mary ki tana mahi!",
     "Mary works really hard at her job!"
    ],
    [
     "A",
     "Āe. Ko tēnei te whare tino mā kua kitea e au.",
     "Yes. This is the cleanest house I've ever seen."
    ]
   ],
   "qs": [
    {
     "q": "Who did the dishes?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "Did Tom do the other job?",
     "a": [
      "No",
      "no, Mary did"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Nā te āwhā: cause and effect",
  "goal": "Explain why something happened and link a cause to its result across sentences.",
  "can": [
   "Give a cause first with Nā te … i … ai",
   "Give a reason with Nā te mea …",
   "Link sentences with Ko te take i … ai, Nā tēnei i hua ai and Ko te hua"
  ],
  "words": [
   [
    "āwhā",
    "storm",
    "n"
   ],
   [
    "tōmuri",
    "late",
    "adj"
   ],
   [
    "nā te mea",
    "because, since",
    "conj"
   ],
   [
    "ko te take",
    "the reason (why)",
    "phrase"
   ],
   [
    "ko te hua",
    "as a result",
    "phrase"
   ],
   [
    "koia",
    "thus, that is why",
    "particle"
   ],
   [
    "tūtukitanga",
    "collision",
    "n"
   ],
   [
    "kati",
    "to close",
    "v"
   ],
   [
    "ngāwari",
    "easy",
    "adj"
   ],
   [
    "āhei",
    "to be able, allow",
    "v"
   ],
   [
    "mākū",
    "wet",
    "adj"
   ],
   [
    "hekenga",
    "decrease",
    "n"
   ],
   [
    "raruraru",
    "problem, trouble",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: nā te … i … ai",
   "summary": "Nā plus the cause, then i plus the verb and ai, puts the cause first: Nā te āwhā rāua i tae tōmuri mai ai means They arrived late because of the storm.",
   "body": [
    "To put a cause at the front, use **nā** + the cause, then **i** + the verb, usually with **ai** after it: **Nā te āwhā rāua/rātou i tae tōmuri mai ai** (They arrived late because of the storm; rāua for two people, rātou for three or more). The **ai** is not always present: **Na te tūtukitanga o Āwherika me Uropi i kati te Moana o Teti** has none.",
    "**nā te mea** introduces a reason clause, which can come first: **Nā te mea kāore ia i haere mai, kāore hoki au i haere atu** (Since he didn't come, I didn't go either).",
    "To name the reason itself, use **ko te take i … ai** (the reason why …): **Ko te take i whakamahia ai te SCNT mō te tāruatanga, he ngāwari noa iho te whiwhi …** (The reason SCNT is used for cloning is that the cells are easily acquired).",
    "Across sentences, a result can point back to what was just said: **Nā tēnei i hua ai …** (This resulted in …), **Koia rātau i ako ai i te pāngarau …** (Thus they studied mathematics …) and **Ko te hua, …** (As a result, …): **Ko te hua, ma nga taiao mākū e āhei ai te tipu**."
   ],
   "ex": [
    [
     "Nā te āwhā rāua/rātou i tae tōmuri mai ai.",
     "They arrived late because of the storm."
    ],
    [
     "Nā te mea kāore ia i haere mai, kāore hoki au i haere atu.",
     "Since he didn't come, I didn't go either."
    ],
    [
     "Na te tūtukitanga o Āwherika me Uropi i kati te Moana o Teti.",
     "The Tethys Sea was closed off by the collision of Africa and Europe."
    ],
    [
     "Ko te take i whakamahia ai te SCNT mō te tāruatanga, he ngāwari noa iho te whiwhi, te tikanga rānei o ngā pūtau tāwhara i te taiwhanga.",
     "The reason why SCNT is used for cloning is because somatic cells can be easily acquired and cultured in the lab."
    ],
    [
     "Koia rātau i ako ai i te pāngarau, te ahupūngao, te matuhi, te koiora me nga kaiaka mīhini.",
     "Thus they studied mathematics, physics, chemistry, biology and mechanics."
    ],
    [
     "Ko te hua, ma nga taiao mākū e āhei ai te tipu.",
     "As a result, wet environments allow for lush vegetation to grow."
    ]
   ],
   "drills": [
    [
     "Say in Māori: They (two people) arrived late because of the storm.",
     [
      "Nā te āwhā rāua i tae tōmuri mai ai."
     ]
    ],
    [
     "Say in Māori: Since he didn't come, I didn't go either.",
     [
      "Nā te mea kāore ia i haere mai, kāore hoki au i haere atu."
     ]
    ],
    [
     "Say in Māori: The Tethys Sea was closed off by the collision of Africa and Europe.",
     [
      "Na te tūtukitanga o Āwherika me Uropi i kati te Moana o Teti."
     ]
    ],
    [
     "Say in Māori: As a result, wet environments allow for lush vegetation to grow.",
     [
      "Ko te hua, ma nga taiao mākū e āhei ai te tipu."
     ]
    ],
    [
     "Say in Māori: Thus they studied mathematics, physics, chemistry, biology and mechanics.",
     [
      "Koia rātau i ako ai i te pāngarau, te ahupūngao, te matuhi, te koiora me nga kaiaka mīhini."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "He aha koe i tōmuri ai?",
   "lines": [
    [
     "A",
     "He aha koe i tae tōmuri mai ai?",
     "Why did you arrive late?"
    ],
    [
     "B",
     "Nā te āwhā ahau i tae tōmuri mai ai.",
     "Because of the storm."
    ],
    [
     "A",
     "I kati ngā huarahi?",
     "Were the roads closed?"
    ],
    [
     "B",
     "Āe. Ko te take i kati ai ngā huarahi, he nui te ua.",
     "Yes. The reason the roads were closed is that there was a lot of rain."
    ],
    [
     "B",
     "I haere mai a Tom?",
     "Did Tom come?"
    ],
    [
     "A",
     "Nā te mea kāore ia i haere mai, kāore hoki au i haere atu.",
     "Since he didn't come, I didn't go either."
    ],
    [
     "B",
     "Ka pai. Ka haere tāua āpōpō.",
     "All right. We'll go tomorrow, you and I."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "because of the storm",
      "the storm"
     ]
    },
    {
     "q": "Why were the roads closed?",
     "a": [
      "a lot of rain",
      "heavy rain"
     ]
    }
   ]
  },
  "text": {
   "title": "Te āwhā i tērā pō",
   "kind": "Article",
   "paras": [
    [
     "I tērā pō, i pā mai tētahi āwhā nui ki te tāone. Nā te āwhā i kati ai ngā huarahi, ā, i tae tōmuri mai ngā tamariki ki te kura.",
     "Last night a big storm hit the town. Because of the storm the roads were closed, and the children arrived late at school."
    ],
    [
     "Ko te take i kati ai ngā huarahi, he nui te ua. Nā tēnei i hua ai he raruraru mō ngā kaimahi.",
     "The reason the roads were closed is that there was a lot of rain. This caused problems for the workers."
    ],
    [
     "Heoi anō, kāore he tangata i whara. I tēnei rā, kua hoki anō ngā tamariki ki te kura.",
     "However, no one was hurt. Today the children have gone back to school."
    ]
   ],
   "qs": [
    {
     "q": "Why did the children arrive late?",
     "a": [
      "because of the storm",
      "the roads were closed"
     ]
    },
    {
     "q": "Why were the roads closed?",
     "a": [
      "a lot of rain",
      "heavy rain"
     ]
    },
    {
     "q": "Was anyone hurt?",
     "a": [
      "No",
      "no one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (80–150 words) explaining why you were late for something: give the cause, the reason behind it, and what you will do as a result.",
   "sub": "A cause fronted with nā … i … ai, a reason with ko te take i … ai or nā te mea, and a result sentence.",
   "use": [
    "āwhā",
    "tōmuri",
    "nā te mea"
   ],
   "model": [
    "I tae tōmuri mai ahau ki te mahi inanahi. Nā te āwhā ahau i tae tōmuri mai ai. Ko te take i kati ai ngā huarahi, he nui te ua. Nā te mea he nui te ua, kāore au i haere ki te toa. Nā reira, ka haere au āpōpō.",
    "The model fronts the cause with nā … i … ai, names the reason with ko te take i … ai, and closes with a result."
   ]
  }
 }
]);
