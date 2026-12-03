import { advBlock } from './_adv.js';

// Setswana B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TN = advBlock('tn', 30, [
 {
  "level": "A2",
  "title": "Ke ka rata: invitations, wishes and thanks",
  "goal": "Accept an invitation, say what you would like to do, promise to try, ask for help and close politely.",
  "can": [
   "Say what I would like with ke ka rata: Ke ka rata go ya kwa Gaborone",
   "Accept with Ke a leboga, ke ka rata jalo and promise with Ke tla leka go …",
   "Ask for help with Ke kopa … and close with Nna le letsatsi le le monate"
  ],
  "words": [
   [
    "ke ka rata",
    "I would like",
    "phrase"
   ],
   [
    "jalo",
    "like that, so",
    "adv"
   ],
   [
    "leka",
    "try",
    "v"
   ],
   [
    "morago ga tiro",
    "after work",
    "phrase"
   ],
   [
    "go siame",
    "OK, all right",
    "phrase"
   ],
   [
    "kopa",
    "ask for, request",
    "v"
   ],
   [
    "gontle",
    "nice, good",
    "adj"
   ],
   [
    "utlwa",
    "hear",
    "v"
   ],
   [
    "wetsho",
    "my dear",
    "n"
   ],
   [
    "nthusa",
    "help me",
    "v"
   ],
   [
    "diholiday",
    "holidays",
    "n"
   ],
   [
    "simolotse",
    "began, started",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite wishes and arrangements",
   "summary": "Use ke ka rata for a polite wish: Ke ka rata go ya kwa Gaborone (I'd like to go to Gaborone).",
   "body": [
    "You already know **ke batla** (I want). When you want to sound polite, say **ke ka rata**, literally \"I could like\": **Ke ka rata go ya kwa Gaborone** (I'd like to go to Gaborone). After **ke ka rata** comes **go** plus a verb, exactly as after ke batla.",
    "To accept an invitation, thank the person and add **ke ka rata jalo** (I'd like that). The word **jalo** means \"like that, so\" and stands for the whole plan the other person suggested: **Ke a leboga, ke ka rata jalo** (Thanks, I'd like that).",
    "When you cannot promise, say **ke tla leka go** plus a verb (I will try to): **Go siame. Ke tla leka go tla morago ga tiro** (OK. I'll try to come after work). **Go siame** means \"OK, all right\", and **morago ga tiro** means \"after work\".",
    "To ask for something politely, use **ke kopa** (I ask for) plus a noun: **Ke kopa thuso ya gago** (I'd like your help, literally I ask for your help). Notice **ya gago** (your) agreeing with **thuso**.",
    "Two useful closing lines: **Go gontle go utlwa seo** (It's nice to hear that) and the wish **Nna le letsatsi le le monate, wetsho** (Have a nice day, my dear), where **nna le** is the command \"be with, have\"."
   ],
   "ex": [
    [
     "Ke ka rata go ya kwa Gaborone.",
     "I'd like to go to Gaborone."
    ],
    [
     "Ke a leboga, ke ka rata jalo.",
     "Thanks, I'd like that."
    ],
    [
     "Go siame. Ke tla leka go tla morago ga tiro.",
     "OK. I'll try to come after work."
    ],
    [
     "Ke kopa thuso ya gago.",
     "I need your help."
    ],
    [
     "Go gontle go utlwa seo.",
     "It's nice to hear that."
    ],
    [
     "Nna le letsatsi le le monate, wetsho.",
     "Have a nice day, my dear."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: I'd like to go to Gaborone.",
     [
      "Ke ka rata go ya kwa Gaborone."
     ]
    ],
    [
     "Accept an invitation in Setswana: Thanks, I'd like that.",
     [
      "Ke a leboga, ke ka rata jalo."
     ]
    ],
    [
     "Say in Setswana: I need your help.",
     [
      "Ke kopa thuso ya gago."
     ]
    ],
    [
     "Say in Setswana: It's nice to hear that.",
     [
      "Go gontle go utlwa seo."
     ]
    ],
    [
     "Say in Setswana: Have a nice day, my dear.",
     [
      "Nna le letsatsi le le monate, wetsho."
     ]
    ],
    [
     "Say in Setswana: OK. I'll try to come after work.",
     [
      "Go siame. Ke tla leka go tla morago ga tiro."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An invitation",
   "lines": [
    [
     "A",
     "Dumela, wetsho!",
     "Hello, my dear!"
    ],
    [
     "B",
     "Dumela! Diholiday tsa me di simolotse beke e fetileng.",
     "Hello! My holiday started last week."
    ],
    [
     "A",
     "Ke ka rata go ya kwa Gaborone. A o batla go tla?",
     "I'd like to go to Gaborone. Do you want to come?"
    ],
    [
     "B",
     "Ke a leboga, ke ka rata jalo.",
     "Thanks, I'd like that."
    ],
    [
     "A",
     "Re tla ya ka Labotlhano.",
     "We will go on Friday."
    ],
    [
     "B",
     "Go siame. Ke tla leka go tla morago ga tiro.",
     "OK. I'll try to come after work."
    ],
    [
     "A",
     "Go gontle go utlwa seo.",
     "It's nice to hear that."
    ],
    [
     "B",
     "Nna le letsatsi le le monate, wetsho.",
     "Have a nice day, my dear."
    ]
   ],
   "qs": [
    {
     "q": "Where would A like to go?",
     "a": [
      "To Gaborone",
      "Gaborone"
     ]
    },
    {
     "q": "When will they go?",
     "a": [
      "On Friday",
      "Friday"
     ]
    },
    {
     "q": "When will B try to come?",
     "a": [
      "After work"
     ]
    }
   ]
  },
  "text": {
   "title": "A short letter to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Dumela, wetsho. Diholiday tsa me di simolotse beke e fetileng. Ke ka rata go ya kwa Gaborone.",
     "Hello, my dear. My holiday started last week. I'd like to go to Gaborone."
    ],
    [
     "Ke na le tsala e e buang Setswana, o a nthusa. Ke ithuta Setswana.",
     "I have a friend who speaks Tswana, she helps me. I am learning Setswana."
    ],
    [
     "Ke a leboga, ke ka rata jalo. Nna le letsatsi le le monate, wetsho.",
     "Thanks, I'd like that. Have a nice day, my dear."
    ]
   ],
   "qs": [
    {
     "q": "When did the writer's holiday start?",
     "a": [
      "Last week"
     ]
    },
    {
     "q": "Who helps the writer?",
     "a": [
      "A friend who speaks Setswana",
      "a friend"
     ]
    },
    {
     "q": "Where would the writer like to go?",
     "a": [
      "To Gaborone",
      "Gaborone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to go out. Write a short reply (80 to 150 words in English terms, a few Setswana sentences): greet your friend, accept the invitation, say when you will try to come, and close with a friendly wish.",
   "sub": "A greeting, an acceptance with ke ka rata jalo, a promise with ke tla leka go …, and a closing wish.",
   "use": [
    "ke ka rata",
    "leka",
    "wetsho"
   ],
   "model": [
    "Dumela, wetsho. Ke a leboga, ke ka rata jalo. Go siame. Ke tla leka go tla morago ga tiro. Ke na le tsala e e buang Setswana, o a nthusa. Nna le letsatsi le le monate, wetsho.",
    "The model greets, accepts politely, sets a time with ke tla leka go and ends with a set wish."
   ]
  },
  "situations": [
   {
    "prompt": "A host asks where you would like to travel, and you answer politely rather than bluntly saying you want to go to Gaborone.",
    "criteria": [
     "Uses the polite phrase meaning I could like",
     "Names Gaborone"
    ],
    "model": [
     "Ke ka rata go ya kwa Gaborone.",
     "I'd like to go to Gaborone."
    ],
    "evidence": [
     "Ke ka rata go ya kwa Gaborone.",
     "I'd like to go to Gaborone."
    ]
   },
   {
    "prompt": "You need help from a neighbour and want to ask for it politely.",
    "criteria": [
     "Uses the polite phrase meaning I ask for",
     "Includes your (the neighbour's) help"
    ],
    "model": [
     "Ke kopa thuso ya gago.",
     "I need your help."
    ],
    "evidence": [
     "Ke kopa thuso ya gago.",
     "I need your help."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "A re: reporting what people said",
  "goal": "Report what someone said, explained or suspected, in plain and in direct speech.",
  "can": [
   "Report speech with a re and o ne a re",
   "Report a statement with go re and tlhalositse fa",
   "Quote direct speech with o ne a tswelela a re"
  ],
  "words": [
   [
    "a re",
    "said (he, she, they said)",
    "phrase"
   ],
   [
    "o ne a re",
    "he or she said",
    "phrase"
   ],
   [
    "go re",
    "that (introducing a report)",
    "conj"
   ],
   [
    "tlhalositse",
    "explained",
    "v"
   ],
   [
    "tswelela",
    "continue, go on",
    "v"
   ],
   [
    "belaela",
    "suspect",
    "v"
   ],
   [
    "nganga",
    "argue",
    "v"
   ],
   [
    "supa",
    "imply, point out",
    "v"
   ],
   [
    "tlhaselo",
    "attack",
    "n"
   ],
   [
    "tlhaloganyo",
    "sense, understanding",
    "n"
   ],
   [
    "tekatekano",
    "fairness",
    "n"
   ],
   [
    "kgetse",
    "case",
    "n"
   ],
   [
    "masisi",
    "serious",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Reporting speech",
   "summary": "Use o ne a re to report words: Aristarchus o ne a re mabopo a dipolanete a dikologa letsatsi (Aristarchus said that the Solar System moved around the Sun).",
   "body": [
    "The everyday way to report speech is the verb **re** (say). In the past it appears as **o ne a re** (he or she said): **monna mongwe yo o bidiwang Aristarchus o ne a re mabopo a dipolanete a dikologa letsatsi** (a man called Aristarchus said that the Solar System moved around the Sun). The reported words follow straight after **re**.",
    "The subject concord in front of **re** agrees with the speaker. With **mapodise** (police) it is **a**: **Mapodise a re go lebega mmele o ne o sale o nna foo letsatsi lotlhe** (Police said that the body appeared to have been there for about a day). A short report can even put **a re** after the content: **A re o dirile tshitswana e e kokotang ya WiFi** (He built a WiFi door bell, he said).",
    "Inside a report, **go re** introduces a further clause, like English \"that\": **Mapodisi a re ba belaela go re tlhaselo e dirilwe ke bangwe …** (Police said they suspect that the attack was carried out by …). Other reporting verbs follow the same pattern: **ba tlhalositse fa …** (they explained that …), **o ne a supa go re …** (he implied that …).",
    "For direct speech, keep the speaker's words in quotation marks after **a re**, often with **o ne a tswelela a re** (he went on to say): **O ne a tswelela a re, \"kgetse e e masisi …\"** (He went on to say, \"This case is serious …\")."
   ],
   "ex": [
    [
     "Diketekete tsa dingwaga tse di fetileng monna mongwe yo o bidiwang Aristarchus o ne a re mabopo a dipolanete a dikologa letsatsi.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "Mapodise a re go lebega mmele o ne o sale o nna foo letsatsi lotlhe.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "A re o dirile tshitswana e e kokotang ya WiFi.",
     "He built a WiFi door bell, he said."
    ],
    [
     "Mapodisi a re ba belaela go re tlhaselo e dirilwe ke bangwe ba go tweng ke masole a Daesh (ISIL).",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "Ba ofisi ya tsamaiso ya diemo tsa tshoganetso ya kgaolo ya Mariana bokone, ba tlhalositse fa go sa nna le ditshenyegelo dipe tse di diragatseng mo sechabeng.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "O ne a tswelela a re, \"kgetse e e masisi. Ke tshepa go re tsamaiso ya rona e dira ka natla jaaka e tshwanetse.\"",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ]
   ],
   "drills": [
    [
     "Say in Setswana: He built a WiFi door bell, he said.",
     [
      "A re o dirile tshitswana e e kokotang ya WiFi."
     ]
    ],
    [
     "Say in Setswana: Police said that the body appeared to have been there for about a day.",
     [
      "Mapodise a re go lebega mmele o ne o sale o nna foo letsatsi lotlhe."
     ]
    ],
    [
     "Say in Setswana: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Mapodisi a re ba belaela go re tlhaselo e dirilwe ke bangwe ba go tweng ke masole a Daesh (ISIL)."
     ]
    ],
    [
     "Say in Setswana: Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun.",
     [
      "Diketekete tsa dingwaga tse di fetileng monna mongwe yo o bidiwang Aristarchus o ne a re mabopo a dipolanete a dikologa letsatsi."
     ]
    ],
    [
     "Say in Setswana: He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\"",
     [
      "O ne a tswelela a re, \"kgetse e e masisi. Ke tshepa go re tsamaiso ya rona e dira ka natla jaaka e tshwanetse.\""
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Hsieh say?",
   "lines": [
    [
     "A",
     "Hsieh o ne a nganga a re Ma ke wa dinepe fela le go ikgabisa mme a re ga a na boleng.",
     "Hsieh argued that Ma was more style than substance."
    ],
    [
     "B",
     "Hsieh o ne a supa go re Ma o ka nna a sia a tswa mo lefatsheng le o ka nako ya dikgoberego.",
     "Hsieh implied that Ma might flee the country during a time of crisis."
    ],
    [
     "A",
     "Bangwe ba ka nna ba seke ba dumela.",
     "Some may not agree."
    ],
    [
     "B",
     "Ke boammaaruri.",
     "That is true."
    ],
    [
     "A",
     "Seo se ne se sa dire tlhaloganyo mo go nna, ruri go ne go sena tekatekano.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "B",
     "Ke a utlwa.",
     "I understand."
    ]
   ],
   "qs": [
    {
     "q": "What did Hsieh argue about Ma?",
     "a": [
      "That Ma was more style than substance",
      "style over substance"
     ]
    },
    {
     "q": "What did Hsieh imply Ma might do in a crisis?",
     "a": [
      "Flee the country",
      "leave the country"
     ]
    },
    {
     "q": "Does A think the claim was fair?",
     "a": [
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Setse, kile, ga ise: experiences and results",
  "goal": "Say what has already happened, what someone had once done, and what has not happened yet.",
  "can": [
   "Say already with setse: o setse a kile a ya",
   "Talk about past experience with kile",
   "Say not yet with ga … ise … : ga di ise di tlhomamisiwe"
  ],
  "words": [
   [
    "setse",
    "already",
    "particle"
   ],
   [
    "kile",
    "once, ever (past experience)",
    "particle"
   ],
   [
    "ise",
    "not yet",
    "particle"
   ],
   [
    "tlhomamisiwe",
    "be confirmed",
    "v"
   ],
   [
    "molwetsi",
    "patient",
    "n"
   ],
   [
    "mogare",
    "virus",
    "n"
   ],
   [
    "dikgetsi",
    "cases",
    "n"
   ],
   [
    "latofatswa",
    "be accused",
    "v"
   ],
   [
    "falotsiwa",
    "be rescued",
    "v"
   ],
   [
    "tlhokafetse",
    "have died",
    "v"
   ],
   [
    "kopile",
    "applied for",
    "v"
   ],
   [
    "ithutile",
    "learned",
    "v"
   ],
   [
    "iponagaditse",
    "has appeared, shown itself",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences, already and not yet",
   "summary": "Use ga … ise … for not yet: Dikgetsi … ga di ise di tlhomamisiwe (The cases have not yet been confirmed).",
   "body": [
    "The perfect ending **-ile** (and its variants) gives a result that is now true: **O kopile tirô semmusô** (He has applied for a job). Put **o ne a** in front and it moves one step further back, to a \"had done\": **Pele ga The Simpsons Simon o ne a berekile mo dipontshong di le mmalwa** (Before The Simpsons Simon had worked on several shows).",
    "**Kile** marks an experience, something that happened at some time before: **O ne a kile a latofatswa ka go tlola molao …** (He has also been accused previously of …). Combined with **setse** (already) it stresses that the experience lies behind the person: **Molwetsi o setse a kile a ya kwa Nigeria** (The patient had been to Nigeria). The same sentence shows **setse** inside a relative: **mogare wa Ebola o o setseng o iponagaditse** (the Ebola virus, which has already appeared).",
    "For \"not yet\", Setswana uses **ga** + subject concord + **ise** + subject concord + verb ending in **-e**: **Dikgetsi tse belaelwang tsa bolwetse jwa H5N1 … ga di ise di tlhomamisiwe** (Suspected cases of H5N1 remain unconfirmed). Notice that **di** (agreeing with **dikgetsi**) appears twice.",
    "A result so far can also be told with **ile ba** / **ile ga**: **Batshwarwakananyo ba le mmalwa ba ile ba falotsiwa mme go ile ga netefadiwa fa batho ba feta ba le barataro ba tlhokafetse** (Several hostages have been rescued and at least six have been confirmed dead so far)."
   ],
   "ex": [
    [
     "Molwetsi o setse a kile a ya kwa Nigeria, koo go nang le mathata a mogare wa Ebola o o setseng o iponagaditse.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ],
    [
     "Dikgetsi tse belaelwang tsa bolwetse jwa H5N1 mo Croatia le Denmark ga di ise di tlhomamisiwe.",
     "Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed."
    ],
    [
     "O ne a kile a latofatswa ka go tlola molao tshireletso wa go kopisa tiro ya ba bangwe, le fa a ne a seka a lebisiwa molato.",
     "He has also been accused previously of copyright infringement, but was not charged."
    ],
    [
     "Pele ga The Simpsons Simon o ne a berekile mo dipontshong di le mmalwa mo maemong a a farologaneng.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Batshwarwakananyo ba le mmalwa ba ile ba falotsiwa mme go ile ga netefadiwa fa batho ba feta ba le barataro ba tlhokafetse.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed.",
     [
      "Dikgetsi tse belaelwang tsa bolwetse jwa H5N1 mo Croatia le Denmark ga di ise di tlhomamisiwe."
     ]
    ],
    [
     "Say in Setswana: He has applied for a job.",
     [
      "O kopile tirô semmusô."
     ]
    ],
    [
     "Say in Setswana: The patient had been to Nigeria, where some cases of the Ebola virus have occurred.",
     [
      "Molwetsi o setse a kile a ya kwa Nigeria, koo go nang le mathata a mogare wa Ebola o o setseng o iponagaditse."
     ]
    ],
    [
     "Say in Setswana: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "Pele ga The Simpsons Simon o ne a berekile mo dipontshong di le mmalwa mo maemong a a farologaneng."
     ]
    ],
    [
     "Say in Setswana: Several hostages have been rescued and at least six have been confirmed dead so far.",
     [
      "Batshwarwakananyo ba le mmalwa ba ile ba falotsiwa mme go ile ga netefadiwa fa batho ba feta ba le barataro ba tlhokafetse."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Have you ever been to Gaborone?",
   "lines": [
    [
     "A",
     "O bua Setswana sentle. O se ithutile kae?",
     "You speak Tswana well. Where did you learn it?"
    ],
    [
     "B",
     "Ke na le tsala e e buang Setswana, o a nthusa.",
     "I have a friend who speaks Tswana, she helps me."
    ],
    [
     "A",
     "A o kile wa ya kwa Gaborone?",
     "Have you ever been to Gaborone?"
    ],
    [
     "B",
     "Nnyaa, ga ke ise ke ye. Ke ka rata go ya kwa Gaborone.",
     "No, I haven't been yet. I'd like to go to Gaborone."
    ],
    [
     "A",
     "Ke kile ka ya kwa Gaborone.",
     "I have been to Gaborone."
    ],
    [
     "B",
     "Go gontle go utlwa seo.",
     "It's nice to hear that."
    ]
   ],
   "qs": [
    {
     "q": "Who helps B with Setswana?",
     "a": [
      "A friend who speaks Setswana",
      "a friend"
     ]
    },
    {
     "q": "Has B been to Gaborone?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Has A been to Gaborone?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Pele ga, morago ga: telling events in order",
  "goal": "Narrate past events in sequence with before, after, then, when and since.",
  "can": [
   "Order events with pele ga and morago ga",
   "Move a story on with go tswa foo",
   "Say when and since with fa … and fa … sale"
  ],
  "words": [
   [
    "morago ga",
    "after",
    "prep"
   ],
   [
    "pele ga",
    "before",
    "prep"
   ],
   [
    "go tswa foo",
    "then, after that",
    "phrase"
   ],
   [
    "kobiwa",
    "be dismissed, sacked",
    "v"
   ],
   [
    "gobetse",
    "was injured",
    "v"
   ],
   [
    "makgetlho",
    "times (occasions)",
    "n"
   ],
   [
    "gae",
    "home",
    "n"
   ],
   [
    "batlhankedi",
    "officials",
    "n"
   ],
   [
    "goroga",
    "arrive",
    "v"
   ],
   [
    "fudugela",
    "move to",
    "v"
   ],
   [
    "thunya",
    "explode",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Use morago ga for after: Piquet Jr o ne a kobiwa morago ga tikologo ya Hungary ya 2009 (Piquet Jr was sacked after the 2009 Hungarian Grand Prix).",
   "body": [
    "**Morago ga** (after) and **pele ga** (before) are followed by a noun: **Piquet Jr o ne a kobiwa morago ga tikologo ya Hungary ya 2009** (Piquet Jr was sacked after the 2009 Hungarian Grand Prix); **Metsotso e ka nna lesome pele ga nako …** (About ten minutes before the time …).",
    "To move a story on, start the next sentence with **go tswa foo** (then, after that): **Go tswa foo, Lakka Singh o ne a tsaya ketapelo mo go opelweng ga difela** (Then, Lakkha Singh took the lead in singing the bhajans).",
    "**Fa** + clause means \"when\". With **ke fa** in the main clause it stresses that the second event happened at that very moment: **Fa batlhankedi ba goroga ke fa ntlo e thunya** (When the official arrived, the apartment exploded).",
    "For \"since\", use **fa … sale** or **fa e sa le**: **Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49** (Since moving to the Catalan capital, Vidal had played 49 games for the club); **Fa e sa le nako eo** (since then)."
   ],
   "ex": [
    [
     "Piquet Jr o ne a kobiwa morago ga tikologo ya Hungary ya 2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Metsotso e ka nna lesome pele ga nako e se neng e solofetswe go leka lwa bobedi go kotama, se ne sa nyelela.",
     "About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "Go tswa foo, Lakka Singh o ne a tsaya ketapelo mo go opelweng ga difela.",
     "Then, Lakkha Singh took the lead in singing the bhajans."
    ],
    [
     "Fa batlhankedi ba goroga ke fa ntlo e thunya.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49.",
     "Since moving to the Catalan capital, Vidal had played 49 games for the club."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "Piquet Jr o ne a kobiwa morago ga tikologo ya Hungary ya 2009."
     ]
    ],
    [
     "Say in Setswana: Then, Lakkha Singh took the lead in singing the bhajans.",
     [
      "Go tswa foo, Lakka Singh o ne a tsaya ketapelo mo go opelweng ga difela."
     ]
    ],
    [
     "Say in Setswana: When the official arrived, the apartment exploded.",
     [
      "Fa batlhankedi ba goroga ke fa ntlo e thunya."
     ]
    ],
    [
     "Say in Setswana: Since then, China's economic size has grown by 90 times.",
     [
      "Fa e sa le nako eo, itsholelo ya lefatshe la China e godile ka seelo sa ga 90."
     ]
    ],
    [
     "Say in Setswana: Since moving to the Catalan capital, Vidal had played 49 games for the club.",
     [
      "Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yesterday",
   "lines": [
    [
     "A",
     "O dirile eng maabane?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Ke berekile thata maabane.",
     "I worked a lot yesterday."
    ],
    [
     "A",
     "Morago ga tiro, o dirile eng?",
     "After work, what did you do?"
    ],
    [
     "B",
     "Morago ga tiro, ke ile kwa mmarakeng.",
     "After work, I went to the market."
    ],
    [
     "A",
     "Go tswa foo?",
     "And then?"
    ],
    [
     "B",
     "Go tswa foo, ke ile gae.",
     "Then I went home."
    ],
    [
     "A",
     "Go siame.",
     "All right."
    ]
   ],
   "qs": [
    {
     "q": "What did B do after work?",
     "a": [
      "Went to the market",
      "went to the market"
     ]
    },
    {
     "q": "Where did B go after that?",
     "a": [
      "Home"
     ]
    }
   ]
  },
  "text": {
   "title": "Hungary 2009: after the crash",
   "kind": "Article",
   "paras": [
    [
     "Motho wa letso lwa Brazil o gobetse tlhogo morago ga go nna le kotsi ko dikgaisanong tsa Hungarian Grand Prix ka ngwaga wa 2009.",
     "The Brazilian suffered a serious head injury after a crash during the 2009 Hungarian Grand Prix."
    ],
    [
     "Schumacher yo o tlogetseng tiro ka 2006 morago ga go fenya bommampodi jwa Formula 1 ka makgetlho a le supa, o ne a eme sentle go tsena mo maemong a ga Felipe Massa.",
     "Schumacher, who retired in 2006 after winning the Formula 1 championship seven times, was due to replace the injured Felipe Massa."
    ],
    [
     "Piquet Jr o ne a kobiwa morago ga tikologo ya Hungary ya 2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ]
   ],
   "qs": [
    {
     "q": "What injury did the Brazilian driver suffer?",
     "a": [
      "A head injury",
      "head injury"
     ]
    },
    {
     "q": "Whom was Schumacher due to replace?",
     "a": [
      "Felipe Massa",
      "Massa"
     ]
    },
    {
     "q": "What happened to Piquet Jr after the Hungarian Grand Prix?",
     "a": [
      "He was sacked",
      "sacked"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell the story of one day last week in order: what you did before work, what you did after work, and what you did after that. Use before, after and then.",
   "sub": "At least three events in clear order, linked with pele ga, morago ga and go tswa foo.",
   "use": [
    "morago ga",
    "pele ga",
    "go tswa foo"
   ],
   "model": [
    "Ke berekile thata maabane. Pele ga tiro, ke ile kwa mmarakeng. Morago ga tiro, ke ile kwa sekolong. Go tswa foo, ke ile gae.",
    "The model orders four events with pele ga, morago ga and go tswa foo, keeping every verb in the past."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Gantsi, nako dingwe: habits and frequency",
  "goal": "Say how often things happen: often, frequently, sometimes, typically and always.",
  "can": [
   "Say often with gantsi and ga ntsi",
   "Say frequently with kgapetsakgapetsa and sometimes with nako dingwe",
   "Say typically with ka tlwaelo"
  ],
  "words": [
   [
    "gantsi",
    "often, usually",
    "adv"
   ],
   [
    "ga ntsi",
    "often",
    "adv"
   ],
   [
    "kgapetsakgapetsa",
    "frequently",
    "adv"
   ],
   [
    "gapetsa kgapetsa",
    "again and again",
    "adv"
   ],
   [
    "nako dingwe",
    "sometimes",
    "adv"
   ],
   [
    "ka dinako dingwe",
    "sometimes, at times",
    "adv"
   ],
   [
    "ka tlwaelo",
    "typically, usually",
    "adv"
   ],
   [
    "maitsiboa",
    "evening",
    "n"
   ],
   [
    "apaya",
    "cook",
    "v"
   ],
   [
    "dijo tsa setso",
    "traditional food",
    "phrase"
   ],
   [
    "bosigo",
    "night",
    "n"
   ],
   [
    "motshegare",
    "daytime",
    "n"
   ],
   [
    "ditlhapi",
    "fish (plural)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency",
   "summary": "Use gantsi for often: Khuthi gantsi e dirisetswa go apaya dijo tsa setso tsa maitsiboa (The hangi is often used to cook a traditional dinner).",
   "body": [
    "**Gantsi** (often, usually) can stand at the start of the sentence or between the subject and the verb: **Gantsi ditlhapi di swa ka ntlha ya …** (Fish often die because of …); **Khuthi gantsi e dirisetswa go apaya dijo tsa setso tsa maitsiboa** (The hangi is often used to cook a traditional dinner). It is also written as two words, **ga ntsi**: **Mmino ga ntsi o gatisiwa ka dikhomputara …** (Music is often recorded using computers).",
    "**Kgapetsakgapetsa** means \"frequently, again and again\": **modiredi yo kgapetsakgapetsa a dirang dipeeletso tse di tshwanang tsa mesepele** (an agent who frequently books similar trips). A related form is **gapetsa kgapetsa**: **Iwasaki ka nako ya loeto o tsene mo mathateng gapetsa kgapetsa** (During his trip, Iwasaki ran into trouble on many occasions).",
    "For \"sometimes\", say **nako dingwe** or **ka dinako dingwe**: **Ditau, dinkwe le matotse di na le ditlhong nako dingwe** (Lions, cheetahs and leopards are sometimes shy).",
    "**Ka tlwaelo** means \"typically, as a rule\": **Ka tlwaelo go tla nna le madi a a duelwang …** (Typically there will be a fee …). For something that is always going on, Setswana uses **nna** with a second verb: **e nna e na le dilo di le dintsi tse di diragalang mo go yone, motshegare le bosigo** (it always has a lot going on, day and night)."
   ],
   "ex": [
    [
     "Khuthi gantsi e dirisetswa go apaya dijo tsa setso tsa maitsiboa.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Gantsi ditlhapi di swa ka ntlha ya bontsi jwa botlhole jo bo topeletsegeng mo metsing.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Mmino ga ntsi o gatisiwa ka dikhomputara tse di tlhatlhameng go tsamaisa le go tswakanya medumo mmogo.",
     "Music is often recorded using sophisticated computers to process and mix sounds together."
    ],
    [
     "Go ka nna botoka go dirisa modiredi yo kgapetsakgapetsa a dirang dipeeletso tse di tshwanang tsa mesepele.",
     "It can be better to use an agent who frequently books similar trips to yours."
    ],
    [
     "Ka tlwaelo go tla nna le madi a a duelwang go ikwadisetsa dithulaganyo tsa dithuto tseo.",
     "Typically there will be a tuition fee to enroll in these educational programs."
    ],
    [
     "Ga jaana e dirisiwa jaaka marekelo a konokono, mme e nna e na le dilo di le dintsi tse di diragalang mo go yone, motshegare le bosigo.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: The hangi is often used to cook a traditional roast style dinner.",
     [
      "Khuthi gantsi e dirisetswa go apaya dijo tsa setso tsa maitsiboa."
     ]
    ],
    [
     "Say in Setswana: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Gantsi ditlhapi di swa ka ntlha ya bontsi jwa botlhole jo bo topeletsegeng mo metsing."
     ]
    ],
    [
     "Say in Setswana: Lions, cheetahs and leopards are sometimes shy and you will see them better with binoculars.",
     [
      "Ditau, dinkwe le matotse di na le ditlhong nako dingwe mme o ka se bona botoka fa o dirisa dibonela-kgakala."
     ]
    ],
    [
     "Say in Setswana: It can be better to use an agent who frequently books similar trips to yours.",
     [
      "Go ka nna botoka go dirisa modiredi yo kgapetsakgapetsa a dirang dipeeletso tse di tshwanang tsa mesepele."
     ]
    ],
    [
     "Say in Setswana: During his trip, Iwasaki ran into trouble on many occasions.",
     [
      "Iwasaki ka nako ya loeto o tsene mo mathateng gapetsa kgapetsa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Evenings",
   "lines": [
    [
     "A",
     "Gantsi o dira eng maitsiboa?",
     "What do you usually do in the evening?"
    ],
    [
     "B",
     "Gantsi ke ithuta Setswana. Ka dinako dingwe ke tshameka kgwele ya dinao.",
     "I usually study Setswana. Sometimes I play football."
    ],
    [
     "A",
     "Kgapetsakgapetsa ke bereka bosigo.",
     "I often work at night."
    ],
    [
     "B",
     "O dira eng ka Labotlhano?",
     "What do you do on Friday?"
    ],
    [
     "A",
     "Ka tlwaelo ke apaya dijo tsa setso.",
     "Typically I cook traditional food."
    ],
    [
     "B",
     "Go gontle go utlwa seo.",
     "It's nice to hear that."
    ]
   ],
   "qs": [
    {
     "q": "What does B usually do in the evening?",
     "a": [
      "Studies Setswana",
      "learns Setswana"
     ]
    },
    {
     "q": "What does B sometimes do?",
     "a": [
      "Plays football"
     ]
    },
    {
     "q": "What does A typically do on Friday?",
     "a": [
      "Cooks traditional food",
      "cooks"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Go ka tswa: deduction and probability",
  "goal": "Say what might be, could be, is likely or is believed to be the case.",
  "can": [
   "Speculate with ka tswa and ka nna",
   "Say it is likely that with go ka direga go re",
   "Report a belief with go dumelwa go re"
  ],
  "words": [
   [
    "ka tswa",
    "might, may be (likely)",
    "phrase"
   ],
   [
    "ka nna",
    "could, may",
    "phrase"
   ],
   [
    "go ka direga go re",
    "it is possible that, it is likely that",
    "phrase"
   ],
   [
    "go dumelwa go re",
    "it is believed that",
    "phrase"
   ],
   [
    "timetse",
    "is lost",
    "v"
   ],
   [
    "mogala",
    "phone",
    "n"
   ],
   [
    "magaga",
    "caves",
    "n"
   ],
   [
    "dikgoka",
    "aggressive, aggression",
    "n"
   ],
   [
    "bakilwe",
    "was caused",
    "v"
   ],
   [
    "thulano",
    "crash, collision",
    "n"
   ],
   [
    "tsididi",
    "cold",
    "adj"
   ],
   [
    "mogote",
    "heat, hot",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability",
   "summary": "Use ka tswa for a likely explanation: di ka tswa e le magaga (they are likely caves).",
   "body": [
    "**Ka tswa** after the subject concord expresses a likely deduction, \"might be, is probably\": **e supa fa di ka tswa e le magaga** (it shows that they are likely caves). With an adjective or noun, a copula follows: **Diphologolo tse di tlhaga di ka tswa di le ditlhong kgotsa di le dikgoka** (Wild animals might either be shy or aggressive).",
    "**Ka nna** expresses possibility, \"could, may\": **Seemo se ka nna tsididi, mogote kgotsa go seng jalo** (The environment might be cold, hot, or otherwise). Before a verb it is followed by a concord such as **ya**: **GDP ya China e ka nna ya feta ya Amerika** (China's GDP could be larger than that of the United States).",
    "To make a whole statement probable, use the impersonal **go ka direga go re** (it is likely that): **Ka gone, go ka direga go re mokwalonyana ono o tsentswe fela go nna letshwao** (So, it is likely that the notation was added simply as a label).",
    "To report what people generally believe without naming them, use the passive **go dumelwa go re** (it is believed that): **Thulano e diragetse kwa godimo mo dithabeng, go dumelwa go re e bakilwe ke molelo o o bogale** (The crash happened high in the mountains, and is believed to have been the result of hostile fire). An expert's deduction can be reported the same way: **go runya ga bolwetse go ka tswa go bakilwe ke babolokakagiso** (the outbreak was likely caused by the peacekeepers)."
   ],
   "ex": [
    [
     "Pharologanyo ya ditshwantsho tsa mogote le botsididi tse di tserweng bosigo le motshegare e supa fa di ka tswa e le magaga.",
     "Infrared images show that the temperature variations from night and day show that they are likely caves."
    ],
    [
     "Diphologolo tse di tlhaga di ka tswa di le ditlhong kgotsa di le dikgoka. Seemo se ka nna tsididi, mogote kgotsa go seng jalo, se se tletseng letlhoo.",
     "Wild animals might either be shy or aggressive. The environment might be cold, hot, or otherwise hostile."
    ],
    [
     "GDP ya China e ka nna ya feta ya Amerika mo dingwageng tse di masome a mabedi tse di tlang.",
     "China's GDP could be larger than the United States within two decades."
    ],
    [
     "Ka gone, go ka direga go re mokwalonyana ono o tsentswe fela go nna letshwao.",
     "So, it is likely that the notation was added simply as a label."
    ],
    [
     "Thulano e diragetse kwa godimo mo dithabeng, go dumelwa go re e bakilwe ke molelo o o bogale.",
     "The crash occurred high up in mountainous terrain, and is believed to have been the result of hostile fire."
    ],
    [
     "Danielle Lantagne, moitse wa malwetse wa Lekgotla la Dichaba tse di Kopaneng, o bontshitse go re go runya ga bolwetse go ka tswa go bakilwe ke babolokakagiso.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: Wild animals might either be shy or aggressive. The environment might be cold, hot, or otherwise hostile.",
     [
      "Diphologolo tse di tlhaga di ka tswa di le ditlhong kgotsa di le dikgoka. Seemo se ka nna tsididi, mogote kgotsa go seng jalo, se se tletseng letlhoo."
     ]
    ],
    [
     "Say in Setswana: So, it is likely that the notation was added simply as a label.",
     [
      "Ka gone, go ka direga go re mokwalonyana ono o tsentswe fela go nna letshwao."
     ]
    ],
    [
     "Say in Setswana: China's GDP could be larger than the United States within two decades.",
     [
      "GDP ya China e ka nna ya feta ya Amerika mo dingwageng tse di masome a mabedi tse di tlang."
     ]
    ],
    [
     "Say in Setswana: The crash occurred high up in mountainous terrain, and is believed to have been the result of hostile fire.",
     [
      "Thulano e diragetse kwa godimo mo dithabeng, go dumelwa go re e bakilwe ke molelo o o bogale."
     ]
    ],
    [
     "Say in Setswana: Infrared images show that the temperature variations from night and day show that they are likely caves.",
     [
      "Pharologanyo ya ditshwantsho tsa mogote le botsididi tse di tserweng bosigo le motshegare e supa fa di ka tswa e le magaga."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is my phone?",
   "lines": [
    [
     "A",
     "Mogala wa me o kae?",
     "Where is my phone?"
    ],
    [
     "B",
     "O ka tswa o le mo koloing.",
     "It might be in the car."
    ],
    [
     "A",
     "Nnyaa, ga o yo mo koloing.",
     "No, it isn't in the car."
    ],
    [
     "B",
     "Go ka direga go re o mo ntlong.",
     "It is possible that it is in the house."
    ],
    [
     "A",
     "Ga o yo. O timetse.",
     "It isn't there. It is lost."
    ],
    [
     "B",
     "O ka nna wa o bona ka moso.",
     "You may find it tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Where does B first think the phone might be?",
     "a": [
      "In the car"
     ]
    },
    {
     "q": "What is B's second guess?",
     "a": [
      "In the house",
      "the house"
     ]
    },
    {
     "q": "What does B say about tomorrow?",
     "a": [
      "A may find it tomorrow",
      "you may find it tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Something of yours has gone missing. Write a short paragraph speculating about where it might be and what probably happened, and say what you will do next.",
   "sub": "At least two guesses with ka tswa, one statement with go ka direga go re, and a plan with ke tla leka go.",
   "use": [
    "ka tswa",
    "go ka direga go re",
    "timetse"
   ],
   "model": [
    "Mogala wa me o timetse maabane. O ka tswa o le mo koloing, kgotsa o ka tswa o le mo ntlong. Go ka direga go re o kwa mmarakeng. Ke tla leka go o bona ka moso.",
    "The model separates two likely places with ka tswa, raises a third possibility with go ka direga go re and ends with a plan."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ka ntlha ya, go baka: cause and effect",
  "goal": "Explain what causes what across sentences: because of, caused by, make something happen, consequences.",
  "can": [
   "Give a cause with ka ntlha ya and ka ntata ya",
   "Name a cause with bakilwe ke and go baka",
   "Describe a result with dira gore and ditlamorago"
  ],
  "words": [
   [
    "ka ntlha ya",
    "because of",
    "prep"
   ],
   [
    "ka ntata ya",
    "because of, owing to",
    "prep"
   ],
   [
    "baka",
    "cause",
    "v"
   ],
   [
    "ditlamorago",
    "effects, consequences",
    "n"
   ],
   [
    "dira gore",
    "make (something happen)",
    "phrase"
   ],
   [
    "loso",
    "death",
    "n"
   ],
   [
    "dikotla",
    "nutrients",
    "n"
   ],
   [
    "bojalwa",
    "alcohol",
    "n"
   ],
   [
    "boroko",
    "sleep",
    "n"
   ],
   [
    "tleloko",
    "clock",
    "n"
   ],
   [
    "kgonagalo",
    "possibility",
    "n"
   ],
   [
    "okediwa",
    "be increased",
    "v"
   ],
   [
    "maswe",
    "bad",
    "adj"
   ],
   [
    "sebete",
    "liver",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect",
   "summary": "Use ka ntlha ya for because of: Nnale ya tshipi e kokobala mo godimo ga metsi ka ntlha ya kgagamalo ya boalo (The steel needle floats because of surface tension).",
   "body": [
    "**Ka ntlha ya** + noun gives the cause, \"because of\": **Nnale ya tshipi e kokobala mo godimo ga metsi ka ntlha ya kgagamalo ya boalo** (The steel needle floats on top of the water because of surface tension). A second form is **ka ntata ya**: **… ka ntata ya katlego e le neng le nnile le yone mo tirisong ya dikepe tse** (because of their success with these submarines).",
    "To name the cause of an event, use the passive **bakilwe ke** (was caused by), from **baka** (cause): **Go boletswe fa loso lo bakilwe ke kankere …** (The cause of death was announced as cancer). Notice **lo** agreeing with **loso** (death). The active verb appears in **phefo le bongola di a tlhakana go baka serame** (wind and humidity combine to cause cold).",
    "To say that something makes a result happen, use **dira gore** + a verb in the subjunctive: **o ka tswa o direla fela go dira gore dilo di nne maswe le go feta** (you may only serve to make matters worse). Here **di nne** is the subjunctive of **nna** (be, become).",
    "The noun **ditlamorago** means \"effects, consequences\" and lets you point back to a cause across sentences: **Go nna teng ga yone go itsege fela ka ntlha ya ditlamorago tsa yone …** (Its existence is known only because of its effects …)."
   ],
   "ex": [
    [
     "Nnale ya tshipi e kokobala mo godimo ga metsi ka ntlha ya kgagamalo ya boalo.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Go boletswe fa loso lo bakilwe ke kankere ya mola o kopanyang sebete le santlhokwe, o o tsamaisang gala.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Fa o utlwa botlhoko o leka go thusa, o ka tswa o direla fela go dira gore dilo di nne maswe le go feta.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "Go nna teng ga yone go itsege fela ka ntlha ya ditlamorago tsa yone mo go oketsegeng ga lebopo.",
     "Its existence is known only because of its effects on the expansion of the universe."
    ],
    [
     "Morago ga ntwa, lefatshe la Jerenane le ne le sa tshepiwe go ka nna le dikepe tsa ka fa tlase ga metsi di le dintsi, ka ntata ya katlego e le neng le nnile le yone mo tirisong ya dikepe tse.",
     "Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: The steel needle floats on top of the water because of surface tension.",
     [
      "Nnale ya tshipi e kokobala mo godimo ga metsi ka ntlha ya kgagamalo ya boalo."
     ]
    ],
    [
     "Say in Setswana: The cause of death was announced as intrahepatic bile duct cancer.",
     [
      "Go boletswe fa loso lo bakilwe ke kankere ya mola o kopanyang sebete le santlhokwe, o o tsamaisang gala."
     ]
    ],
    [
     "Say in Setswana: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Fa o utlwa botlhoko o leka go thusa, o ka tswa o direla fela go dira gore dilo di nne maswe le go feta."
     ]
    ],
    [
     "Say in Setswana: Its existence is known only because of its effects on the expansion of the universe.",
     [
      "Go nna teng ga yone go itsege fela ka ntlha ya ditlamorago tsa yone mo go oketsegeng ga lebopo."
     ]
    ],
    [
     "Say in Setswana: Because of their success with submarines, after the war Germans aren't trusted to have many of them.",
     [
      "Morago ga ntwa, lefatshe la Jerenane le ne le sa tshepiwe go ka nna le dikepe tsa ka fa tlase ga metsi di le dintsi, ka ntata ya katlego e le neng le nnile le yone mo tirisong ya dikepe tse."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A headache",
   "lines": [
    [
     "A",
     "Tlhogo e a opa.",
     "My head hurts."
    ],
    [
     "B",
     "Ka ntlha ya eng?",
     "Because of what?"
    ],
    [
     "A",
     "Ke berekile thata maabane.",
     "I worked a lot yesterday."
    ],
    [
     "B",
     "E re ka o sa robale boroko, tlhogo ya gago e a opa.",
     "Because you don't sleep, your head hurts."
    ],
    [
     "A",
     "Ee, ke bereka bosigo.",
     "Yes, I work at night."
    ],
    [
     "B",
     "Seo se ka dira gore dilo di nne maswe le go feta.",
     "That can make things even worse."
    ],
    [
     "A",
     "Ke a leboga. Ke tla leka.",
     "Thank you. I will try."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think A's head hurts?",
     "a": [
      "Because A does not sleep",
      "lack of sleep"
     ]
    },
    {
     "q": "When does A work?",
     "a": [
      "At night"
     ]
    }
   ]
  },
  "text": {
   "title": "Food, alcohol and sleep",
   "kind": "Article",
   "paras": [
    [
     "Go ja dijo tse di nang le dikotla ka bogone fela go ka seka ga dira go re o diragatse sentle, mme go ka dira go ka ama thata boitekanelo ka kakaretso jwa batsayakarolo ba metshameko ba ba saleng basha.",
     "Proper nutritional practices alone cannot generate elite performances, but they can significantly affect young athletes' overall wellness."
    ],
    [
     "Kgonagalo ya ditiragalo tsa nako e telele tsa botsogo tse di bakwang ke go nwa nnotagi phetelela di ka akaretsa go senyega ga sebete le e leng bofofu le loso. Kotsi e e ka nnang gone e a okediwa ke fa o nwa bojalwa jo bo dirwang ka tsela e e sa letlelesegang ka fa molaong.",
     "Possible long term health events from excessive drinking can include liver damage and even blindness and death. The potential danger is increased when consuming illegally produced alcohol."
    ],
    [
     "Fa o ka iphitlhela o tima tleloko o ntse o le mo borokong, e ka nna ya bewa mo letlhakoreng le lengwe la phaposi, e go pateletsa go re o tswe mo bolaong go re o e time.",
     "If you find yourself resetting the clock in your sleep, it can be placed on the other side of the room, forcing you to get out of bed to turn it off."
    ]
   ],
   "qs": [
    {
     "q": "Can good nutrition alone produce elite performance?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What can excessive drinking cause in the long term?",
     "a": [
      "Liver damage, blindness and death",
      "liver damage"
     ]
    },
    {
     "q": "Where can the clock be placed?",
     "a": [
      "On the other side of the room",
      "the other side of the room"
     ]
    }
   ]
  }
 }
]);
