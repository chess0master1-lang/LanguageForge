import { advBlock } from './_adv.js';

// Ilocano B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ILO = advBlock('ilo', 30, [
 {
  "level": "A2",
  "title": "Pangngaasim ta…: polite requests",
  "goal": "Ask people politely to do things for you and ask permission, using pangngaasim ta and the softener man.",
  "can": [
   "I can make a polite request with Pangngaasim ta agulimekka.",
   "I can soften a command or ask permission with man: Iserram man daydiay ridaw; Bulodek man ti diksionariom?",
   "I can ask someone to do something for me with -nak: Pangngaasim ta pakawanennak."
  ],
  "words": [
   [
    "pangngaasim",
    "please (polite request)",
    "phrase"
   ],
   [
    "man",
    "softening particle in requests (please, if you would)",
    "particle"
   ],
   [
    "iserram",
    "close it",
    "v"
   ],
   [
    "ridaw",
    "door",
    "n"
   ],
   [
    "sangabaso",
    "a glass of",
    "n"
   ],
   [
    "bulodek",
    "let me borrow, may I borrow",
    "v"
   ],
   [
    "diksionariom",
    "your dictionary",
    "n"
   ],
   [
    "isurom",
    "teach (it)",
    "v"
   ],
   [
    "ikkannak",
    "give me",
    "v"
   ],
   [
    "yalaannak",
    "get me, fetch me",
    "v"
   ],
   [
    "pakawanennak",
    "forgive me",
    "v"
   ],
   [
    "agulimekka",
    "be quiet (you)",
    "v"
   ],
   [
    "agan-annadka",
    "be careful (you)",
    "v"
   ],
   [
    "mangayabka",
    "call someone, summon (you)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite requests with pangngaasim and man",
   "summary": "Put pangngaasim ta before a request to make it polite: Pangngaasim ta agulimekka (Please be quiet).",
   "body": [
    "The most common polite opener is **pangngaasim ta**, followed by the request itself. In **Pangngaasim ta agulimekka** (Please be quiet) the verb **agulimek** carries **-ka**, the word for 'you', so the sentence names who should act. The same pattern gives **Pangngaasim ta agan-annadka, Tom** (Tom, please be careful).",
    "The small word **man** softens a request. It comes right after the verb: **Iserram man daydiay ridaw** (Please close the door) and **Yalaannak man iti kape** (Get me some coffee). It also follows a noun when you simply ask for something: **Sangabaso man a danum, pangngaasim** (A glass of water, please).",
    "To ask permission, put **man** into a question about what you would like to do: **Bulodek man ti diksionariom?** (May I borrow your dictionary?). The verb **bulodek** ends in **-k**, 'I', so you are asking about your own action.",
    "When you want something done for you, the verb often ends in **-nak**, 'me': **Pangngaasim ta pakawanennak** (Please forgive me) and **Pangngaasim ta ikkannak iti mabalin nga inumek** (Please give me something to drink). You can combine both devices, as in **Pangngaasim ta mangayabka man iti doktor** (Could you call a doctor, please?)."
   ],
   "ex": [
    [
     "Pangngaasim ta agulimekka.",
     "Please be quiet."
    ],
    [
     "Iserram man daydiay ridaw.",
     "Please close the door."
    ],
    [
     "Sangabaso man a danum, pangngaasim.",
     "A glass of water, please."
    ],
    [
     "Bulodek man ti diksionariom?",
     "May I borrow your dictionary?"
    ],
    [
     "Pangngaasim ta mangayabka man iti doktor.",
     "Could you call a doctor, please?"
    ],
    [
     "Pangngaasim ta isurom kaniak no kasano nga ay-ayamen daytoy nga ay-ayam.",
     "Please teach me how to play this game."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: Please be quiet.",
     [
      "Pangngaasim ta agulimekka."
     ]
    ],
    [
     "Say in Ilocano: Please forgive me.",
     [
      "Pangngaasim ta pakawanennak."
     ]
    ],
    [
     "Say in Ilocano: Please close the door.",
     [
      "Iserram man daydiay ridaw."
     ]
    ],
    [
     "Say in Ilocano: A glass of water, please.",
     [
      "Sangabaso man a danum, pangngaasim."
     ]
    ],
    [
     "Say in Ilocano: May I borrow your dictionary?",
     [
      "Bulodek man ti diksionariom?"
     ]
    ],
    [
     "Say in Ilocano: Tom, please be careful.",
     [
      "Pangngaasim ta agan-annadka, Tom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Iti balay ti gayyem",
   "lines": [
    [
     "A",
     "Sangabaso man a danum, pangngaasim.",
     "A glass of water, please."
    ],
    [
     "B",
     "Wen, mayat.",
     "Okay."
    ],
    [
     "A",
     "Agyamanak unay!",
     "Thank you very much!"
    ],
    [
     "B",
     "Iserram man daydiay ridaw.",
     "Please close the door."
    ],
    [
     "A",
     "Bulodek man ti diksionariom?",
     "May I borrow your dictionary?"
    ],
    [
     "B",
     "Wen. Adda ti libro iti lamisaan.",
     "Yes. The book is on the table."
    ],
    [
     "A",
     "Pangngaasim ta isurom kaniak no kasano nga ay-ayamen daytoy nga ay-ayam.",
     "Please teach me how to play this game."
    ],
    [
     "B",
     "Padasentayo!",
     "Let's try!"
    ]
   ],
   "qs": [
    {
     "q": "What does the guest ask for first?",
     "a": [
      "a glass of water",
      "water"
     ]
    },
    {
     "q": "Where is the book?",
     "a": [
      "on the table",
      "the table"
     ]
    }
   ]
  },
  "text": {
   "title": "Surat iti gayyem",
   "kind": "Letter",
   "paras": [
    [
     "Komustaka? Nabannogak unay. Agsakitak ita.",
     "How are you? I am very tired. I am sick now."
    ],
    [
     "Pangngaasim ta mangayabka man iti doktor. Yalaannak man iti kape. Agyamanak unay!",
     "Could you call a doctor, please? Get me some coffee. Thank you very much!"
    ],
    [
     "No adda orasmo, pakaammuannak. Sapay ta agkitata manen.",
     "If you will have time, let me know. I hope to see you again."
    ]
   ],
   "qs": [
    {
     "q": "Who does the writer ask the friend to call?",
     "a": [
      "a doctor",
      "the doctor"
     ]
    },
    {
     "q": "What drink does the writer ask for?",
     "a": [
      "coffee",
      "some coffee"
     ]
    },
    {
     "q": "How does the writer feel?",
     "a": [
      "very tired and sick",
      "sick",
      "tired"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a friend who is staying in your house. Ask them politely to do three or four things for you, and thank them.",
   "sub": "A good answer opens with a greeting, uses pangngaasim ta and man in at least two requests, asks permission once, and closes with thanks.",
   "use": [
    "pangngaasim",
    "man",
    "ridaw"
   ],
   "model": [
    "Komustaka? Pangngaasim ta agan-annadka. Iserram man daydiay ridaw. Yalaannak man iti kape. Sangabaso man a danum, pangngaasim. Agyamanak unay!",
    "The model mixes pangngaasim ta with the softener man and ends politely with thanks."
   ]
  },
  "situations": [
   {
    "prompt": "You are asking a stranger politely to be quiet in a library.",
    "criteria": [
     "Opens with the polite opener for please",
     "Names the person who should act with the you ending"
    ],
    "model": [
     "Pangngaasim ta agulimekka.",
     "Please be quiet."
    ],
    "evidence": [
     "Pangngaasim ta agulimekka.",
     "Please be quiet."
    ]
   },
   {
    "prompt": "You are at a table and ask politely for a glass of water, using the softening word.",
    "criteria": [
     "Asks for the water as a noun phrase",
     "Uses the softening word and the polite word"
    ],
    "model": [
     "Sangabaso man a danum, pangngaasim.",
     "A glass of water, please."
    ],
    "evidence": [
     "Sangabaso man a danum, pangngaasim.",
     "A glass of water, please."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Kunana a…: reporting what people said",
  "goal": "Report what someone said, asked or told another person to do.",
  "can": [
   "I can report a statement with kunana a and imbaga: Kunana a naragsak isuna.",
   "I can report a question with no: Dinamagna no manon ti tawenko.",
   "I can report an instruction with ibagam … nga: Ibagam kadakuada nga agannadda."
  ],
  "words": [
   [
    "kunana",
    "he said, she said",
    "v"
   ],
   [
    "imbaga",
    "said, told",
    "v"
   ],
   [
    "imbagak",
    "I told",
    "v"
   ],
   [
    "kinunam",
    "you said",
    "v"
   ],
   [
    "dinamagna",
    "he asked, she asked",
    "v"
   ],
   [
    "saludsod",
    "question",
    "n"
   ],
   [
    "saludsodem",
    "ask (someone)",
    "v"
   ],
   [
    "nagsaludsod",
    "asked",
    "v"
   ],
   [
    "ibagam",
    "tell (someone)",
    "v"
   ],
   [
    "kunak",
    "I thought",
    "v"
   ],
   [
    "dumar-ay",
    "attend, come to",
    "v"
   ],
   [
    "miting",
    "meeting",
    "n"
   ],
   [
    "kadakuada",
    "to them",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Reported statements, questions and instructions",
   "summary": "Report a statement with kunana a: Kunana a naragsak isuna (He said that he was happy).",
   "body": [
    "To report a statement, use a verb of saying and then the linker **a** or **nga** before what was said. **Kunana a naragsak isuna** means 'He said that he was happy'; **Imbagam a mabalinmi ti mapan** means 'You said we could go'. Ilocano does not change the reported words into a past tense: **naragsak** stays as it is.",
    "The person who was told comes after the verb, with **ken ni** before a name or an oblique pronoun such as **kaniak** or **kadakuada**: **Imbagak ken ni Tom a takrot isuna** (I told Tom he was a coward); **Imbaga ni Tom ti amin ken ni Mary** (Tom told Mary everything).",
    "A reported yes or no question is introduced with **no** (if, whether): **Saludsodem ken ni Tom no dumar-ay isuna iti miting** (Ask Tom if he'll attend the meeting). A reported question with a question word keeps that word after **no** or after the verb: **Dinamagna no manon ti tawenko** (She asked me how old I was); **Ammok no ania ti imbaga ni Tom** (I know what Tom said).",
    "Instructions are reported with a verb such as **ibagam** or **imbagak** plus **nga** and the action: **Ibagam kadakuada nga agannadda** (Tell them to be careful); **Imbagak ken ni Tom nga agtalinaed iti siledna** (I told Tom to stay in his room). Note that the action verb carries the person who must act, here **-da** (they) in **agannadda**."
   ],
   "ex": [
    [
     "Kunana a naragsak isuna.",
     "He said that he was happy."
    ],
    [
     "Imbagak ken ni Tom a takrot isuna.",
     "I told Tom he was a coward."
    ],
    [
     "Dinamagna no manon ti tawenko.",
     "She asked me how old I was."
    ],
    [
     "Saludsodem ken ni Tom no dumar-ay isuna iti miting.",
     "Ask Tom if he'll attend the meeting."
    ],
    [
     "Ibagam kadakuada nga agannadda.",
     "Tell them to be careful."
    ],
    [
     "Imbagam a mabalinmi ti mapan.",
     "You said we could go."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: He said that he was happy.",
     [
      "Kunana a naragsak isuna."
     ]
    ],
    [
     "Say in Ilocano: What did you say?",
     [
      "Ania ti kinunam?"
     ]
    ],
    [
     "Say in Ilocano: Who asked you?",
     [
      "Asino ti nagsaludsod kenka?"
     ]
    ],
    [
     "Say in Ilocano: Tell them to be careful.",
     [
      "Ibagam kadakuada nga agannadda."
     ]
    ],
    [
     "Say in Ilocano: I know what Tom said.",
     [
      "Ammok no ania ti imbaga ni Tom."
     ]
    ],
    [
     "Say in Ilocano: Did Tom say why he wasn't coming?",
     [
      "Imbaga kadi ni Tom no apay a saan nga umay isuna?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ania ti kinunam?",
   "lines": [
    [
     "A",
     "Ania ti kinunam?",
     "What did you say?"
    ],
    [
     "B",
     "Imbaga ni Tom ti amin ken ni Mary.",
     "Tom told Mary everything."
    ],
    [
     "A",
     "Imbaga kadi ni Tom no apay a saan nga umay isuna?",
     "Did Tom say why he wasn't coming?"
    ],
    [
     "B",
     "Kunana a masakit isuna.",
     "He said that he was sick."
    ],
    [
     "A",
     "Saludsodem ken ni Tom no dumar-ay isuna iti miting.",
     "Ask Tom if he'll attend the meeting."
    ],
    [
     "B",
     "Wen, mayat.",
     "Okay."
    ],
    [
     "A",
     "Ibagam ken ni Tom nga agan-annad.",
     "Tell Tom to be careful."
    ],
    [
     "B",
     "Agyamanak.",
     "Thanks."
    ]
   ],
   "qs": [
    {
     "q": "Why is Tom not coming, according to B?",
     "a": [
      "he is sick",
      "he said he was sick"
     ]
    },
    {
     "q": "What should B ask Tom?",
     "a": [
      "if he will attend the meeting",
      "whether he'll attend the meeting"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nakapanka kadin…? Experiences and results",
  "goal": "Ask and say whether something has ever happened, has already happened or has not happened yet.",
  "can": [
   "I can ask about experiences with naka- and kadin: Nakapanka kadin idiay Paris?",
   "I can say something is already done with -n, -en or -on: Pinadasmin; Nalpaskon a nabasa daytoy a libro.",
   "I can say not yet and still with saan pay and pay laeng."
  ],
  "words": [
   [
    "nakapanka",
    "you have been (to a place)",
    "v"
   ],
   [
    "kadin",
    "question particle with 'already, ever'",
    "particle"
   ],
   [
    "inulim",
    "you climbed",
    "v"
   ],
   [
    "nakabasaka",
    "you have read",
    "v"
   ],
   [
    "nakangngegka",
    "you have heard",
    "v"
   ],
   [
    "nakabuyaakon",
    "I have already seen",
    "v"
   ],
   [
    "nalpaskon",
    "I have already finished",
    "v"
   ],
   [
    "pinadasmin",
    "we have already tried",
    "v"
   ],
   [
    "nakarugikamin",
    "we have already started",
    "v"
   ],
   [
    "saan pay",
    "not yet",
    "phrase"
   ],
   [
    "pay laeng",
    "still",
    "phrase"
   ],
   [
    "nalpasda",
    "they have finished",
    "v"
   ],
   [
    "istoria",
    "story",
    "n"
   ],
   [
    "nabayagen",
    "long ago, a long time already",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Experiences, already and not yet",
   "summary": "Ask about an experience with kadin: Nakapanka kadin idiay Paris? (Have you ever been to Paris?)",
   "body": [
    "To ask whether someone has ever done something, Ilocano uses the question particle **kadi** with the ending **-n**, giving **kadin**: **Nakapanka kadin idiay Paris?** (Have you ever been to Paris?); **Nakangngegka kadin iti kasta nga istoria?** (Have you ever heard such a story?).",
    "Many experience sentences use a verb beginning with **naka-**, with the person attached at the end: **nakapan-ka** (you have been), **nakabasa-ka** (you have read), **nakabuyaak-on** (I have already seen). Compare **Nakabasaka kadin iti uray ania a daniw nga Intsik?** (Have you ever read any Chinese poems?) and **Nakabuyaakon iti dua a pelikula ni Kurusawa** (I've seen a couple of Kurosawa's films).",
    "The ending **-n**, **-en** or **-on** on the first word means 'already': **Pinadasmin** (We've already tried), **Nakarugikamin** (We've already started), **Nalpaskon a nabasa daytoy a libro** (I have already finished reading this book). In a question it asks 'yet?': **Nalpasda kadin?** (Are they done already?).",
    "For 'not yet' put **pay** after **saan**: **Saan pay a nalpas ni Tom** (Tom isn't finished). For 'still', use **pay laeng** after the predicate: **Ubbingda pay laeng** (They're still young)."
   ],
   "ex": [
    [
     "Nakapanka kadin idiay Paris?",
     "Have you ever been to Paris?"
    ],
    [
     "Nakangngegka kadin iti kasta nga istoria?",
     "Have you ever heard such a story?"
    ],
    [
     "Nakabuyaakon iti dua a pelikula ni Kurusawa.",
     "I've seen a couple of Kurosawa's films."
    ],
    [
     "Nalpaskon a nabasa daytoy a libro.",
     "I have already finished reading this book."
    ],
    [
     "Pinadasmin.",
     "We've already tried."
    ],
    [
     "Saan pay a nalpas ni Tom.",
     "Tom isn't finished."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: Have you ever been to Mexico?",
     [
      "Nakapanka kadin idiay Mexico?"
     ]
    ],
    [
     "Say in Ilocano: Have you ever climbed Mt. Fuji?",
     [
      "Inulim kadin ti Bantay Fuji?"
     ]
    ],
    [
     "Say in Ilocano: We've already started.",
     [
      "Nakarugikamin.",
      "Nairugimin."
     ]
    ],
    [
     "Say in Ilocano: Are they done already?",
     [
      "Nalpasda kadin?"
     ]
    ],
    [
     "Say in Ilocano: They're still young.",
     [
      "Ubbingda pay laeng."
     ]
    ],
    [
     "Say in Ilocano: Have you (plural) reached a decision?",
     [
      "Nakaikeddengkayo kadin?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nakapanka kadin?",
   "lines": [
    [
     "A",
     "Nakapanka kadin idiay Paris?",
     "Have you ever been to Paris?"
    ],
    [
     "B",
     "Wen. Sinarungkarak ti Paris idi nabayagen a panawen.",
     "Yes. I visited Paris long ago."
    ],
    [
     "A",
     "Nakabasaka kadin iti uray ania a daniw nga Intsik?",
     "Have you ever read any Chinese poems?"
    ],
    [
     "B",
     "Saan pay. Ngem nakabuyaakon iti dua a pelikula ni Kurusawa.",
     "Not yet. But I've seen a couple of Kurosawa's films."
    ],
    [
     "A",
     "Nalpaskon a nabasa daytoy a libro.",
     "I have already finished reading this book."
    ],
    [
     "B",
     "Bay-am a kitaek dagiti ladawan.",
     "Let me see the pictures."
    ]
   ],
   "qs": [
    {
     "q": "When did B visit Paris?",
     "a": [
      "long ago",
      "a long time ago"
     ]
    },
    {
     "q": "Has B read Chinese poems?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kalpasanna: telling events in order",
  "goal": "Narrate past events in sequence with after, then, before, when and while.",
  "can": [
   "I can order events with kalpasan ti, kalpasanna and sakbay: Nagretiro isuna iti kompania kalpasan ti tallopulo a tawen a serbisiona.",
   "I can say when something happened with idi and kabayatan: Agsagsagawisiw isuna kabayatan a magmagna.",
   "I can open a story with Idi un-unana a panawen."
  ],
  "words": [
   [
    "kalpasan",
    "after",
    "prep"
   ],
   [
    "kalpasanna",
    "then, after that",
    "adv"
   ],
   [
    "sakbay",
    "before",
    "prep"
   ],
   [
    "kabayatan",
    "while, during",
    "conj"
   ],
   [
    "un-unana",
    "earliest, long ago (in idi un-unana a panawen)",
    "adj"
   ],
   [
    "lakay",
    "old man",
    "n"
   ],
   [
    "away",
    "village",
    "n"
   ],
   [
    "nagretiro",
    "retired",
    "v"
   ],
   [
    "nagparang",
    "turned up, appeared",
    "v"
   ],
   [
    "magmagna",
    "walking",
    "v"
   ],
   [
    "nagbuteng",
    "became scared",
    "v"
   ],
   [
    "sipud",
    "since",
    "conj"
   ],
   [
    "pagkapean",
    "coffee shop",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Use kalpasan ti for 'after': Nagretiro isuna iti kompania kalpasan ti tallopulo a tawen a serbisiona (He retired from the company after 30 years' service).",
   "body": [
    "**Kalpasan ti** plus a noun means 'after': **Nagretiro isuna iti kompania kalpasan ti tallopulo a tawen a serbisiona** (He retired from the company after 30 years' service); **Nagparang isuna kalpasan ti 30 a minutos** (He turned up after 30 minutes). With a whole clause, use **kalpasan a**: **Kalpasan a naaramid ti dam idi 1963, nagsardeng dagiti layos …** (After the dam was built in 1963, the floods stopped …).",
    "At the start of a sentence, **Kalpasanna** means 'then, after that' and moves the story forward: **Kalpasanna, sinublat ni Lakkha Singh ti panangidaulo iti panagkanta iti bhajans** (Then, Lakkha Singh took the lead in singing the bhajans).",
    "**Sakbay** means 'before'. It links to a verb with **a** or **nga**: **Ikagumaanna ti maaddaan iti degree ti kinadoktor sakbay nga agtallopulo** (He's bent on having a doctor's degree before he's thirty).",
    "**Idi** marks a past time, either a date (**idi kalman**, yesterday) or a clause meaning 'when': **Nagbuteng isuna idi madlawna nga adda tao a mangsursurot kenkuana** (She became scared when she noticed the man following her). **Kabayatan a** means 'while': **Agsagsagawisiw isuna kabayatan a magmagna** (He whistled as he walked).",
    "Stories traditionally open with **Idi un-unana a panawen** (Once upon a time): **Idi un-unana a panawen, adda maysa a lakay iti daytoy nga away.** For 'since', use **sipud pay idi**: **Adun ti nagbaliw sipud pay idi maysaak nga ubing** (A lot has changed since I was a kid)."
   ],
   "ex": [
    [
     "Nagretiro isuna iti kompania kalpasan ti tallopulo a tawen a serbisiona.",
     "He retired from the company after 30 years' service."
    ],
    [
     "Kalpasanna, sinublat ni Lakkha Singh ti panangidaulo iti panagkanta iti bhajans.",
     "Then, Lakkha Singh took the lead in singing the bhajans."
    ],
    [
     "Ikagumaanna ti maaddaan iti degree ti kinadoktor sakbay nga agtallopulo.",
     "He's bent on having a doctor's degree before he's thirty."
    ],
    [
     "Nagbuteng isuna idi madlawna nga adda tao a mangsursurot kenkuana.",
     "She became scared when she noticed the man following her."
    ],
    [
     "Agsagsagawisiw isuna kabayatan a magmagna.",
     "He whistled as he walked."
    ],
    [
     "Idi un-unana a panawen, adda maysa a lakay iti daytoy nga away.",
     "Once upon a time, there was an old man in this village."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: He retired from the company after 30 years' service.",
     [
      "Nagretiro isuna iti kompania kalpasan ti tallopulo a tawen a serbisiona."
     ]
    ],
    [
     "Say in Ilocano: Once upon a time, there was an old man in this village.",
     [
      "Idi un-unana a panawen, adda maysa a lakay iti daytoy nga away."
     ]
    ],
    [
     "Say in Ilocano: He whistled as he walked.",
     [
      "Agsagsagawisiw isuna kabayatan a magmagna."
     ]
    ],
    [
     "Say in Ilocano: He turned up after 30 minutes.",
     [
      "Nagparang isuna kalpasan ti 30 a minutos."
     ]
    ],
    [
     "Say in Ilocano: A lot has changed since I was a kid.",
     [
      "Adun ti nagbaliw sipud pay idi maysaak nga ubing."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ania ti napasamak idi kalman?",
   "lines": [
    [
     "A",
     "Ania ti napasamak?",
     "What happened?"
    ],
    [
     "B",
     "Napanak idiay zoo idi kalman.",
     "I went to the zoo yesterday."
    ],
    [
     "A",
     "Ket kalpasanna?",
     "And after that?"
    ],
    [
     "B",
     "Kalpasanna, napanak sadiay pagkapean.",
     "After that, I went to the coffee shop."
    ],
    [
     "A",
     "Komustaka itan?",
     "How are you now?"
    ],
    [
     "B",
     "Nabannogak unay.",
     "I am very tired."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "to the zoo",
      "the zoo"
     ]
    },
    {
     "q": "Where did B go after that?",
     "a": [
      "to the coffee shop",
      "the coffee shop"
     ]
    }
   ]
  },
  "text": {
   "title": "Ti lakay",
   "kind": "Story",
   "paras": [
    [
     "Idi un-unana a panawen, adda maysa a lakay iti daytoy nga away. Agsagsagawisiw isuna kabayatan a magmagna.",
     "Once upon a time, there was an old man in this village. He whistled as he walked."
    ],
    [
     "Maysa nga aldaw, napan isuna iti pagtagilakuan. Kalpasanna, napan isuna iti baybay.",
     "One day, he went to the store. After that, he went to the sea."
    ],
    [
     "Nagbuteng isuna idi madlawna nga adda tao a mangsursurot kenkuana. Ngem ni Tom laeng dayta.",
     "He became scared when he noticed a man following him. But it was only Tom."
    ]
   ],
   "qs": [
    {
     "q": "What did the old man do while he walked?",
     "a": [
      "he whistled",
      "whistled"
     ]
    },
    {
     "q": "Where did he go first?",
     "a": [
      "to the store",
      "the store"
     ]
    },
    {
     "q": "Why did he become scared?",
     "a": [
      "someone was following him",
      "he noticed a man following him"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kanayon ken masansan: habits and change",
  "goal": "Describe how often you do things, what you are used to and how things have changed.",
  "can": [
   "I can say how often with kanayon, masansan, inaldaw and tinawen: Inaldaw nga agbuyaak iti telebision.",
   "I can say what I am used to with nairuam: Nairuamak nga agpuypuyat iti rabii.",
   "I can describe change with agbalin and nagbalin: Nagbalinak a gayyem ni Tom."
  ],
  "words": [
   [
    "kanayon",
    "always",
    "adv"
   ],
   [
    "masansan",
    "often",
    "adv"
   ],
   [
    "inaldaw",
    "every day",
    "adv"
   ],
   [
    "tinawen",
    "every year",
    "adv"
   ],
   [
    "maminsan",
    "once (no maminsan: sometimes)",
    "adv"
   ],
   [
    "nairuamak",
    "I am used to",
    "adj"
   ],
   [
    "naruam",
    "used to, accustomed",
    "adj"
   ],
   [
    "agbalin",
    "become",
    "v"
   ],
   [
    "nagbalin",
    "became",
    "v"
   ],
   [
    "pulos",
    "ever (with a negative: never)",
    "adv"
   ],
   [
    "agpuypuyat",
    "stay up late",
    "v"
   ],
   [
    "tartarayek",
    "I run (regularly)",
    "v"
   ],
   [
    "gagangay",
    "usual, usually",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change",
   "summary": "Put a frequency word first and link it to the verb: Inaldaw nga agbuyaak iti telebision (I watch television every day).",
   "body": [
    "A frequency word can open the sentence and is joined to the verb with **a** or **nga**: **Inaldaw nga agbuyaak iti telebision** (I watch television every day); **Kanayon nga agbuya iti TV ni Tom** (Tom is always watching TV); **Tinawen a mapmapanak idiay** (I go there every year). The same word can also come at the end with **iti**: **Rambakantayo ti Paskua iti tinawen** (We celebrate Christmas every year).",
    "The person can attach to the frequency word itself: **Kanayonka nga agulbod kaniak** (You always lie to me). For 'sometimes', use **No maminsan** at the start: **No maminsan, kedngantayo ti dadduma maibatay kadagiti tignayda** (We sometimes judge others based on their actions).",
    "For 'never', put **pulos** after the negative: **Diak pulos kinayat ti Paskua** (I never liked Christmas). Notice also the repeated first syllable in many habit sentences, as in **tartarayek** (from **taray**, run) in **Inaldaw a tartarayek ti sangapulo a kilometro** (I run ten kilometers daily).",
    "To say what you are used to, use **naruam** or **nairuam** with **nga** and a verb: **Naruam isunan nga agriing a nasapa** (He is used to getting up early); **Nairuamak nga agpuypuyat iti rabii** (I'm used to staying up late at night).",
    "Change is expressed with **agbalin** (become) and its past **nagbalin**, followed by **a** and a noun or adjective: **Nagbalinak a gayyem ni Tom** (I became Tom's friend); **Nagbalinen a narikut ti biag** (Life has become very difficult); **Agbalin a tukak dagiti bayyek** (Tadpoles become frogs)."
   ],
   "ex": [
    [
     "Kanayon nga agbuya iti TV ni Tom.",
     "Tom is always watching TV."
    ],
    [
     "Inaldaw a tartarayek ti sangapulo a kilometro.",
     "I run ten kilometers daily."
    ],
    [
     "Tinawen a mapmapanak idiay.",
     "I go there every year."
    ],
    [
     "Naruam isunan nga agriing a nasapa.",
     "He is used to getting up early."
    ],
    [
     "Nagbalinen a narikut ti biag.",
     "Life has become very difficult."
    ],
    [
     "No maminsan, kedngantayo ti dadduma maibatay kadagiti tignayda.",
     "We sometimes judge others based on their actions."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: I watch television every day.",
     [
      "Inaldaw nga agbuyaak iti telebision."
     ]
    ],
    [
     "Say in Ilocano: You always lie to me.",
     [
      "Kanayonka nga agulbod kaniak."
     ]
    ],
    [
     "Say in Ilocano: I never liked Christmas.",
     [
      "Diak pulos kinayat ti Paskua."
     ]
    ],
    [
     "Say in Ilocano: I'm used to staying up late at night.",
     [
      "Nairuamak nga agpuypuyat iti rabii."
     ]
    ],
    [
     "Say in Ilocano: I became Tom's friend.",
     [
      "Nagbalinak a gayyem ni Tom."
     ]
    ],
    [
     "Say in Ilocano: Tadpoles become frogs.",
     [
      "Agbalin a tukak dagiti bayyek."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ania ti ar-aramidem?",
   "lines": [
    [
     "A",
     "Ania ti ar-aramidem kalpasan ti panageskuelam?",
     "What do you do after school?"
    ],
    [
     "B",
     "Inaldaw nga agbuyaak iti telebision.",
     "I watch television every day."
    ],
    [
     "A",
     "Kanayon nga agbuya iti TV ni Tom.",
     "Tom is always watching TV."
    ],
    [
     "B",
     "Wen. Ngem inaldaw a tartarayek ti sangapulo a kilometro.",
     "Yes. But I run ten kilometers daily."
    ],
    [
     "A",
     "Nairuamak nga agpuypuyat iti rabii.",
     "I'm used to staying up late at night."
    ],
    [
     "B",
     "Masapul a maturogka.",
     "You should sleep."
    ],
    [
     "A",
     "Nagbalinen a narikut ti biag.",
     "Life has become very difficult."
    ]
   ],
   "qs": [
    {
     "q": "What does B do every day besides watching television?",
     "a": [
      "runs ten kilometers",
      "runs"
     ]
    },
    {
     "q": "What is A used to doing?",
     "a": [
      "staying up late at night",
      "staying up late"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your weekly routine: what you do every day, what you always or never do, what you are used to, and one way your life has changed.",
   "sub": "A good answer uses at least three frequency words (inaldaw, kanayon, pulos), one sentence with nairuam, and one with nagbalin.",
   "use": [
    "inaldaw",
    "kanayon",
    "pulos"
   ],
   "model": [
    "Inaldaw nga agbuyaak iti telebision. Kanayon nga agbuya iti TV ni Tom. Nairuamak nga agpuypuyat iti rabii. Diak pulos kinayat ti Paskua. Nagbalinak a gayyem ni Tom.",
    "The model covers daily habits, a never sentence, being used to something and a change with nagbalin."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Naipadamag: passive and impersonal",
  "goal": "Say what was done to something without naming who did it, and report what is said or reported.",
  "can": [
   "I can use na- and nai- forms for things that were done: Naaramid dagiti piramide kadagiti duog a panawen.",
   "I can give dates of events with idi: Nabangon ti Disneyland idi 1955.",
   "I can report impersonally with naipadamag a and makunkuna nga."
  ],
  "words": [
   [
    "naaramid",
    "was made, was built",
    "v"
   ],
   [
    "nabangon",
    "was established",
    "v"
   ],
   [
    "naipasngay",
    "was born",
    "v"
   ],
   [
    "naaresto",
    "was arrested",
    "v"
   ],
   [
    "napakaammuan",
    "was notified",
    "v"
   ],
   [
    "naipadamag",
    "was reported, it is reported",
    "v"
   ],
   [
    "makunkuna",
    "it is said",
    "v"
   ],
   [
    "naawis",
    "was invited",
    "v"
   ],
   [
    "naadaw",
    "was derived",
    "v"
   ],
   [
    "natiliw",
    "was captured",
    "v"
   ],
   [
    "arkitektura",
    "architecture",
    "n"
   ],
   [
    "piramide",
    "pyramid",
    "n"
   ],
   [
    "publiko",
    "the public",
    "n"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal statements",
   "summary": "A na- verb puts the thing affected in focus: Naaramid dagiti piramide kadagiti duog a panawen (The pyramids were built in ancient times).",
   "body": [
    "Verbs beginning with **na-** often describe something that was done to the subject, without saying who did it. In **Naaramid dagiti piramide kadagiti duog a panawen** (The pyramids were built in ancient times) the pyramids are the subject and no builder is named. Ilocano keeps its usual verb-first order (WALS lists VSO), so the verb still opens the sentence.",
    "Some of these verbs add **-i-** or **-pa-** after **na-**: **Naipasngay ni Margit idiay Bordeaux idi 1908** (Margit was born in Bordeaux in 1908); **Napakaammuan ti publiko idi maika-20 ti Oktubre** (The public was notified on October 20th). Learn each form as you meet it rather than building new ones.",
    "The time of the event follows with **idi**: **Nabangon ti Disneyland idi 1955**; **Naaresto ni Tom idi Oktubre**. The person affected is marked with **ni** for a name and **ti** or **dagiti** for other nouns, exactly as in active sentences.",
    "For impersonal reporting ('it is said', 'it is reported') put **Naipadamag a** or **Makunkuna nga** before the whole statement: **Naipadamag a dandani 9400 a balbalay iti rehion ket awanan iti danum** (It is reported that some 9400 homes in the region are without water); **Makunkuna nga isu ti kalalaingan nga agay-ayam iti tennis iti Francia** (It is said that she is the best tennis player in France)."
   ],
   "ex": [
    [
     "Naaramid dagiti piramide kadagiti duog a panawen.",
     "The pyramids were built in ancient times."
    ],
    [
     "Nabangon ti Disneyland idi 1955.",
     "Disneyland was established in 1955."
    ],
    [
     "Naipasngay ni Margit idiay Bordeaux idi 1908.",
     "Margit was born in Bordeaux in 1908."
    ],
    [
     "Naawis amin da Tom, Mary ken John.",
     "Tom, Mary and John have all been invited."
    ],
    [
     "Naipadamag a dandani 9400 a balbalay iti rehion ket awanan iti danum ken agarup 100 ti awanan koriente.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "Makunkuna nga isu ti kalalaingan nga agay-ayam iti tennis iti Francia.",
     "It is said that she is the best tennis player in France."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: The pyramids were built in ancient times.",
     [
      "Naaramid dagiti piramide kadagiti duog a panawen."
     ]
    ],
    [
     "Say in Ilocano: Disneyland was established in 1955.",
     [
      "Nabangon ti Disneyland idi 1955."
     ]
    ],
    [
     "Say in Ilocano: Margit was born in Bordeaux in 1908.",
     [
      "Naipasngay ni Margit idiay Bordeaux idi 1908."
     ]
    ],
    [
     "Say in Ilocano: The public was notified on October 20th.",
     [
      "Napakaammuan ti publiko idi maika-20 ti Oktubre."
     ]
    ],
    [
     "Say in Ilocano: Tom was arrested in October.",
     [
      "Naaresto ni Tom idi Oktubre."
     ]
    ],
    [
     "Say in Ilocano: The word is derived from Latin.",
     [
      "Naadaw daytoy a balikas iti Latin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Damag",
   "lines": [
    [
     "A",
     "Ania ti napasamak?",
     "What happened?"
    ],
    [
     "B",
     "Naaresto ni Tom idi Oktubre.",
     "Tom was arrested in October."
    ],
    [
     "A",
     "Agpayso kadi dayta?",
     "Is that true?"
    ],
    [
     "B",
     "Wen. Agarup natiliw met la a dagus ni Tom.",
     "Yes. Tom was captured almost immediately."
    ],
    [
     "A",
     "Napakaammuan kadi ti publiko?",
     "Was the public notified?"
    ],
    [
     "B",
     "Napakaammuan ti publiko idi maika-20 ti Oktubre.",
     "The public was notified on October 20th."
    ]
   ],
   "qs": [
    {
     "q": "When was Tom arrested?",
     "a": [
      "in October",
      "October"
     ]
    },
    {
     "q": "When was the public notified?",
     "a": [
      "on October 20th",
      "October 20"
     ]
    }
   ]
  },
  "text": {
   "title": "Arkitektura ken turismo",
   "kind": "Article",
   "paras": [
    [
     "Pakaseknan ti arkitektura ti disenio ken pannakaaramid dagiti pasdek. Masansan a pangawis iti turista ti mismo nga arkitektura ti maysa a lugar.",
     "Architecture is concerned with the design and construction of buildings. The architecture of a place is often a tourist attraction in its own right."
    ],
    [
     "Naaramid dagiti piramide kadagiti duog a panawen. Ita, adu a turista ti mapan sadiay.",
     "The pyramids were built in ancient times. Today, many tourists go there."
    ],
    [
     "Kas gagangay idi a panawen, ti Kastilo ti Kirby Muxloe ket ad-adda a nausar kas nasarikedkedan a balay imbes a kas agpaypayso a kastilo.",
     "Typical for the period, Kirby Muxloe Castle is more of a fortified house than a true castle."
    ]
   ],
   "qs": [
    {
     "q": "What is architecture concerned with?",
     "a": [
      "the design and construction of buildings",
      "design and construction of buildings"
     ]
    },
    {
     "q": "When were the pyramids built?",
     "a": [
      "in ancient times",
      "ancient times"
     ]
    },
    {
     "q": "What was Kirby Muxloe Castle used as?",
     "a": [
      "a fortified house",
      "fortified house"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Koma: wishes, regrets and unreal conditions",
  "goal": "Express wishes, say what should or should not have happened, and describe unreal situations with koma.",
  "can": [
   "I can express a wish with koma: Kayatko nga addaak koma idiay Boston.",
   "I can express regret with a past verb and koma: Nagsaludsodak koma kadakuada nga immuna.",
   "I can build an unreal condition with koma in both halves: Bassit la koman nga anus, nagballigika koman."
  ],
  "words": [
   [
    "koma",
    "would, should (unreal or wished-for)",
    "particle"
   ],
   [
    "koman",
    "would (unreal, with -n)",
    "particle"
   ],
   [
    "sapay",
    "may it be, I hope",
    "particle"
   ],
   [
    "nagballigi",
    "succeeded",
    "v"
   ],
   [
    "anus",
    "patience",
    "n"
   ],
   [
    "pammagbagam",
    "your advice",
    "n"
   ],
   [
    "nagul-ulbod",
    "lied",
    "v"
   ],
   [
    "nagsaludsodak",
    "I asked",
    "v"
   ],
   [
    "arapaapko",
    "I wish, my dream",
    "v"
   ],
   [
    "naikasar",
    "married, got married",
    "v"
   ],
   [
    "immuna",
    "first, beforehand",
    "adv"
   ],
   [
    "pinanawan",
    "left (someone)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Unreal situations with koma",
   "summary": "Koma marks a situation as wished-for or unreal: Kayatko nga addaak koma idiay Boston (I wish I was in Boston).",
   "body": [
    "**Koma** is a particle that marks something as not real: wished for, expected or imagined. It usually comes right after the first word or phrase. With **kayatko nga** it expresses a wish: **Kayatko nga addaak koma idiay Boston** (I wish I was in Boston).",
    "With a past verb, **koma** says what should have happened but did not: **Nagsaludsodak koma kadakuada nga immuna** (I should've asked them first). With a negative it says what should not have happened: **Saanak koma a nagul-ulbod kenka** (I shouldn't have lied to you); **Diak koma ngamin pinanawan ni Tom nga is-isuna** (I shouldn't have left Tom alone).",
    "In an unreal condition, **koma** (or **koman**) appears in both halves: **No saan koma a gapu iti pammagbagam, saan koma a nagballigi ti negosiok** (If not for your advice, my business would not have succeeded). A short form without **no** is also attested: **Bassit la koman nga anus, nagballigika koman** (With a little more patience, you would have succeeded).",
    "**No laeng koma** means 'if only': **No laeng koma saanak a naikasar** (I wish I had never gotten married). For hopes about the future, Ilocano uses **sapay ta**: **Sapay ta agkitata manen** (I hope to see you again); **arapaapko** expresses a strong wish: **Arapaapko la unay a masursurok no kasano nga aramiden dayta** (I really wish I knew how to do that)."
   ],
   "ex": [
    [
     "Kayatko nga addaak koma idiay Boston.",
     "I wish I was in Boston."
    ],
    [
     "Nagsaludsodak koma kadakuada nga immuna.",
     "I should've asked them first."
    ],
    [
     "Saanak koma a nagul-ulbod kenka.",
     "I shouldn't have lied to you."
    ],
    [
     "No saan koma a gapu iti pammagbagam, saan koma a nagballigi ti negosiok.",
     "If it had not been for your advice, my business would not have succeeded."
    ],
    [
     "Bassit la koman nga anus, nagballigika koman.",
     "With a little more patience, you would have succeeded."
    ],
    [
     "No laeng koma saanak a naikasar.",
     "I wish I had never gotten married."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: I should've asked them first.",
     [
      "Nagsaludsodak koma kadakuada nga immuna."
     ]
    ],
    [
     "Say in Ilocano: I shouldn't have lied to you.",
     [
      "Saanak koma a nagul-ulbod kenka."
     ]
    ],
    [
     "Say in Ilocano: I wish I was in Boston.",
     [
      "Kayatko nga addaak koma idiay Boston."
     ]
    ],
    [
     "Say in Ilocano: With a little more effort, he would have succeeded.",
     [
      "Bassit laengen a panangigannuat, nagballigi koman."
     ]
    ],
    [
     "Say in Ilocano: I shouldn't have left Tom alone.",
     [
      "Diak koma ngamin pinanawan ni Tom nga is-isuna."
     ]
    ],
    [
     "Say in Ilocano: You could've said no.",
     [
      "Imbagam latta koma a saan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Apay a dimo imbaga?",
   "lines": [
    [
     "A",
     "Apay a dimo latta koman imbaga ti agpayso?",
     "Why didn't you just tell the truth?"
    ],
    [
     "B",
     "Saanak koma a nagul-ulbod kenka.",
     "I shouldn't have lied to you."
    ],
    [
     "A",
     "Imbagam latta koma a saan.",
     "You could've said no."
    ],
    [
     "B",
     "Diak ammo ti sawek.",
     "I'm at a loss for words."
    ],
    [
     "A",
     "Bassit la koman nga anus, nagballigika koman.",
     "With a little more patience, you would have succeeded."
    ],
    [
     "B",
     "Arapaapko la unay a masursurok no kasano nga aramiden dayta.",
     "I really wish I knew how to do that."
    ]
   ],
   "qs": [
    {
     "q": "What does B regret?",
     "a": [
      "lying",
      "lying to A"
     ]
    },
    {
     "q": "What would have helped B succeed, according to A?",
     "a": [
      "a little more patience",
      "patience"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about a wish and a regret: where you wish you were, what you should or should not have done, and what would have happened with more patience.",
   "sub": "A good answer uses koma for a wish, koma with a past verb for a regret, an unreal condition with koman, and a hope with sapay ta.",
   "use": [
    "koma",
    "sapay",
    "anus"
   ],
   "model": [
    "Kayatko nga addaak koma idiay Boston. Nagsaludsodak koma kadakuada nga immuna. Saanak koma a nagul-ulbod kenka. Bassit la koman nga anus, nagballigika koman. Sapay ta agkitata manen.",
    "The model moves from a wish to two regrets, an unreal condition and a closing hope."
   ]
  }
 }
]);
