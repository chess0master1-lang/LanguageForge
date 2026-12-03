import { advBlock } from './_adv.js';

// Ilocano B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ILO_2 = advBlock('ilo', 37, [
 {
  "level": "A1",
  "title": "Kadi, asino, ayan: asking simple questions",
  "goal": "Ask yes/no questions with kadi and ask who and where with asino and ayan.",
  "can": [
   "Ask a yes/no question with kadi: Kukuam kadi?",
   "Ask who with asino: Asino ti immay ditoy?",
   "Ask where with ayan: Ayanmo?"
  ],
  "words": [
   [
    "kadi",
    "question particle (marks a yes/no question)",
    "particle"
   ],
   [
    "asino",
    "who",
    "particle"
   ],
   [
    "ayan",
    "where",
    "adv"
   ],
   [
    "agpayso",
    "true",
    "adj"
   ],
   [
    "sigurado",
    "sure",
    "adj"
   ],
   [
    "natayag",
    "tall",
    "adj"
   ],
   [
    "kukua",
    "own, belong to",
    "v"
   ],
   [
    "immay",
    "came",
    "v"
   ],
   [
    "ditoy",
    "here",
    "adv"
   ],
   [
    "arak",
    "wine",
    "n"
   ]
  ],
  "grammar": {
   "title": "Yes/no questions with kadi; who and where",
   "summary": "Put kadi after the word you are asking about, as in Kukuam kadi? (Is it yours?).",
   "body": [
    "To turn a statement into a yes/no question, add **kadi** after the key word: **Nalidayka kadi?** (Are you sad?), **Kukuam kadi?** (Is it yours?) and **Agpayso kadi dayta?** (Is that true?). In each example kadi comes straight after the word being asked about.",
    "Kadi is not always needed. A rising voice is enough in short questions such as **Siguradoka?** (Are you sure?) and **Kayatmo ti arak?** (Do you want some wine?).",
    "Question words come at the front, as the documented feature of Ilocano says (initial interrogative phrase): **Asino ti immay ditoy?** (Who came here?) and **Ayanmo?** (Where are you?). Here -mo is the short form meaning you.",
    "Answer a yes/no question with **Wen** (yes) or **Saan** (no)."
   ],
   "ex": [
    [
     "Nalidayka kadi?",
     "Are you sad?"
    ],
    [
     "Kukuam kadi?",
     "Is it yours?"
    ],
    [
     "Agpayso kadi dayta?",
     "Is that true?"
    ],
    [
     "Siguradoka?",
     "Are you sure?"
    ],
    [
     "Asino ti immay ditoy?",
     "Who came here?"
    ],
    [
     "Ayanmo?",
     "Where are you?"
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: Is it yours?",
     [
      "Kukuam kadi?"
     ]
    ],
    [
     "Say in Ilocano: Is that true?",
     [
      "Agpayso kadi dayta?"
     ]
    ],
    [
     "Say in Ilocano: Who came here?",
     [
      "Asino ti immay ditoy?"
     ]
    ],
    [
     "Say in Ilocano: Where are you?",
     [
      "Ayanmo?"
     ]
    ],
    [
     "Say in Ilocano: Are you sure?",
     [
      "Siguradoka?"
     ]
    ],
    [
     "Say in Ilocano: Do you want some wine?",
     [
      "Kayatmo ti arak?"
     ]
    ]
   ],
   "mistake": [
    "Kadi nalidayka?",
    "Nalidayka kadi?",
    "In the examples kadi follows the word it asks about (Nalidayka kadi?, Kukuam kadi?), it does not start the question."
   ]
  },
  "dialogue": {
   "title": "Are you all right?",
   "lines": [
    [
     "A",
     "Nalidayka kadi?",
     "Are you sad?"
    ],
    [
     "B",
     "Wen, nabannogak unay.",
     "Yes, I am very tired."
    ],
    [
     "A",
     "Kayatmo ti arak?",
     "Do you want some wine?"
    ],
    [
     "B",
     "Wen, mayat.",
     "Okay."
    ],
    [
     "A",
     "Siguradoka?",
     "Are you sure?"
    ],
    [
     "B",
     "Wen. Agyamanak unay!",
     "Yes. Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "How does B feel?",
     "a": [
      "very tired",
      "tired"
     ]
    },
    {
     "q": "What does A offer B?",
     "a": [
      "wine"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short questions in Ilocano that you could ask a new friend. Use kadi for a yes/no question, and ask who or where with asino or ayan. Aim for about 80 words if you add the answers you expect.",
   "sub": "A good answer has yes/no questions with kadi and at least one question with asino or ayan.",
   "use": [
    "kadi",
    "asino",
    "ayan"
   ],
   "model": [
    "Asinoka? Ayanmo? Nalidayka kadi? Natayag kadi ni Tom? Kayatmo ti arak? Makasaoka iti Ingles? Masapulmo ti kuarta? Siguradoka?",
    "The model asks who and where first, then uses kadi and short yes/no questions."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Register: addressing one person or a group (-m and -yo)",
  "goal": "Choose between -m and -yo when addressing one person or several people.",
  "can": [
   "Address one person with -m: Suratam ni Tom",
   "Address several people with -yo: Tulonganyo ni Tom",
   "Say you all with -kayo: Kasla makumikomkayo amin"
  ],
  "words": [
   [
    "surat",
    "write",
    "v"
   ],
   [
    "wayawaya",
    "release, freedom",
    "n"
   ],
   [
    "makumikom",
    "busy",
    "adj"
   ],
   [
    "amin",
    "all",
    "det"
   ],
   [
    "ikeddeng",
    "decide",
    "v"
   ],
   [
    "kaniak",
    "to me",
    "pron"
   ],
   [
    "manen",
    "again",
    "adv"
   ],
   [
    "pudno",
    "truth",
    "n"
   ],
   [
    "ita",
    "now",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: -m for one person, -yo for several",
   "summary": "Add -m to address one person and -yo to address a group, as in Suratam ni Tom (Write Tom) and Tulonganyo ni Tom (Help Tom).",
   "body": [
    "Ilocano shows who you are addressing with a short ending. To address one person, the examples use **-m**: **Suratam ni Tom.** (Write Tom.) and **Wayawayaam ni Tom.** (Release Tom.).",
    "To address several people, use **-yo**: **Tulonganyo ni Tom.** (Help Tom.). The same group meaning appears with the independent form **-kayo**, as in **Kasla makumikomkayo amin.** (You all look so busy.), where amin (all) confirms that more than one person is meant.",
    "Choose the ending by who is listening: **Ibagam kadin ti pudno ita?** (Will you tell the truth now?) speaks to one person, while **Kasla makumikomkayo amin.** speaks to a group. The examples in this course do not show -yo used for a single respected person, so use it for groups.",
    "With a first-person group (we) the form is -tayo, as in **Masapul nga aramidentayo manen.** (We must do it again.)."
   ],
   "ex": [
    [
     "Suratam ni Tom.",
     "Write Tom."
    ],
    [
     "Tulonganyo ni Tom.",
     "Help Tom."
    ],
    [
     "Wayawayaam ni Tom.",
     "Release Tom."
    ],
    [
     "Kasla makumikomkayo amin.",
     "You all look so busy."
    ],
    [
     "Ibagam kadin ti pudno ita?",
     "Will you tell the truth now?"
    ],
    [
     "Masapul nga aramidentayo manen.",
     "We must do it again."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: Write Tom (to one person).",
     [
      "Suratam ni Tom."
     ]
    ],
    [
     "Say in Ilocano: Help Tom (to several people).",
     [
      "Tulonganyo ni Tom."
     ]
    ],
    [
     "Say in Ilocano: You all look so busy.",
     [
      "Kasla makumikomkayo amin."
     ]
    ],
    [
     "Say in Ilocano: Will you tell the truth now (to one person)?",
     [
      "Ibagam kadin ti pudno ita?"
     ]
    ],
    [
     "Say in Ilocano: We must do it again.",
     [
      "Masapul nga aramidentayo manen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "One person or many",
   "lines": [
    [
     "A",
     "Kasla makumikomkayo amin.",
     "You all look so busy."
    ],
    [
     "B",
     "Wen, masapul nga aramidentayo manen.",
     "Yes, we must do it again."
    ],
    [
     "A",
     "Tulonganyo ni Tom.",
     "Help Tom."
    ],
    [
     "B",
     "Ammo kadi ni Tom?",
     "Does Tom know?"
    ],
    [
     "A",
     "Ibagam kadin ti pudno ita?",
     "Will you tell the truth now?"
    ],
    [
     "B",
     "Agyamanak unay!",
     "Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Who does A think looks busy?",
     "a": [
      "all of them",
      "the group"
     ]
    },
    {
     "q": "What does B say they must do?",
     "a": [
      "do it again"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal: news reporting and everyday talk",
  "goal": "Tell the formal language of news reports from short everyday remarks.",
  "can": [
   "Recognise news reporting with impadamag, naipadamag and imbaga ti opisina",
   "Report figures and sources in full sentences",
   "Use short everyday remarks such as Ket, ammom itan and Saan a dakes"
  ],
  "words": [
   [
    "lokal",
    "local",
    "adj"
   ],
   [
    "media",
    "media",
    "n"
   ],
   [
    "opisina",
    "office",
    "n"
   ],
   [
    "gobernador",
    "governor",
    "n"
   ],
   [
    "dandani",
    "almost",
    "adv"
   ],
   [
    "agarup",
    "approximately",
    "adv"
   ],
   [
    "koriente",
    "electricity",
    "n"
   ],
   [
    "nadangran",
    "injured",
    "adj"
   ],
   [
    "opisial",
    "official",
    "n"
   ],
   [
    "puor",
    "fire",
    "n"
   ],
   [
    "eropuerto",
    "airport",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: reporting the news versus everyday talk",
   "summary": "News reports name the source and give figures, as in Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis (The governor's office said nineteen of the injured were police officers).",
   "body": [
    "Formal reports name their source and report in full sentences. In **Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis.** the verb **imbaga** is followed by the source (the governor's office) and then the facts.",
    "The same register uses **naipadamag a** (it is reported that) and **impadamag** (reported), together with figures: **Naipadamag a dandani 9400 a balbalay iti rehion ket awanan iti danum ken agarup 100 ti awanan koriente.** and **Impadamag ti lokal a media a ti lugan para ti puor ti eropuerto ket nagtulatid kabayatan nga agresresponde.**",
    "Everyday talk is shorter and more personal. **Ket, ammom itan.** (Well, now you know.), **Saan a dakes.** (Not bad.) and **Diak maawatan.** (I don't understand.) are brief remarks with no named source and no figures.",
    "When you write for readers, name the source and use full sentences as in the first group; when you talk to a friend, the short forms are enough."
   ],
   "ex": [
    [
     "Naipadamag a dandani 9400 a balbalay iti rehion ket awanan iti danum ken agarup 100 ti awanan koriente.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "Impadamag ti lokal a media a ti lugan para ti puor ti eropuerto ket nagtulatid kabayatan nga agresresponde.",
     "Local media reports an airport fire vehicle rolled over while responding."
    ],
    [
     "Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Ket, ammom itan.",
     "Well, now you know."
    ],
    [
     "Saan a dakes.",
     "Not bad."
    ],
    [
     "Diak maawatan.",
     "I don't understand."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: Well, now you know.",
     [
      "Ket, ammom itan."
     ]
    ],
    [
     "Say in Ilocano: Not bad.",
     [
      "Saan a dakes."
     ]
    ],
    [
     "Say in Ilocano: I don't understand.",
     [
      "Diak maawatan."
     ]
    ],
    [
     "Say in Ilocano: It is reported that some 9400 homes in the region are without water and approximately 100 without electricity.",
     [
      "Naipadamag a dandani 9400 a balbalay iti rehion ket awanan iti danum ken agarup 100 ti awanan koriente."
     ]
    ],
    [
     "Say in Ilocano: The governor's office said nineteen of the injured were police officers.",
     [
      "Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened?",
   "lines": [
    [
     "A",
     "Ania ti napasamak?",
     "What happened?"
    ],
    [
     "B",
     "Naipadamag a dandani 9400 a balbalay iti rehion ket awanan iti danum ken agarup 100 ti awanan koriente.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "A",
     "Diak maawatan.",
     "I don't understand."
    ],
    [
     "B",
     "Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "A",
     "Siguradoka?",
     "Are you sure?"
    ],
    [
     "B",
     "Impadamag ti lokal a media a ti lugan para ti puor ti eropuerto ket nagtulatid kabayatan nga agresresponde.",
     "Local media reports an airport fire vehicle rolled over while responding."
    ]
   ],
   "qs": [
    {
     "q": "What is reported about homes in the region?",
     "a": [
      "they are without water and electricity",
      "about 9400 homes have no water"
     ]
    },
    {
     "q": "Who said nineteen of the injured were police officers?",
     "a": [
      "the governor's office"
     ]
    }
   ]
  },
  "text": {
   "title": "Damag: news",
   "kind": "Article",
   "paras": [
    [
     "Naipadamag a dandani 9400 a balbalay iti rehion ket awanan iti danum ken agarup 100 ti awanan koriente. Impadamag ti lokal a media a ti lugan para ti puor ti eropuerto ket nagtulatid kabayatan nga agresresponde.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity. Local media reports an airport fire vehicle rolled over while responding."
    ],
    [
     "Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis. Kunada nga idi 1649, ni Zhabdrung Ngawag Namgyel ket nangaramid ti baluarte tapno malagip ti pannakaparmek ti puersa ti Tibetan-Mongol.",
     "The governor's office said nineteen of the injured were police officers. It is said that in 1649, Zhabdrung Ngawang Namgyel created the fortress to commemorate his victory against the Tibetan-Mongol forces."
    ],
    [
     "Pinagsapata ni Martelly idi kalman ti baro a Provisional Electoral Council (CEP) nga addaan siam a miembro. Ti umuna a panagbasa para iti publiko ti dokumento ket inaramid ni John Nixon idiay paraangan ti Independence Hall idi July 8.",
     "Martelly swore in a new Provisional Electoral Council (CEP) of nine members yesterday. The first public reading of the document was by John Nixon in the yard of Independence Hall on July 8."
    ]
   ],
   "qs": [
    {
     "q": "What did local media report about the airport?",
     "a": [
      "a fire vehicle rolled over",
      "an airport fire vehicle rolled over while responding"
     ]
    },
    {
     "q": "How many members does the new council have?",
     "a": [
      "nine",
      "siam"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report that the governor's office gave the number of injured who were police officers; name the source.",
    "criteria": [
     "Uses the reporting verb for said",
     "Names the governor's office as the source"
    ],
    "model": [
     "Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    "evidence": [
     "Imbaga ti opisina ti gobernador a sangapulo ket siyam kadagiti nadangran ket opisial ti polis.",
     "The governor's office said nineteen of the injured were police officers."
    ]
   },
   {
    "prompt": "You are chatting with a friend who says they do not follow a thing; reply briefly in everyday speech that you do not understand.",
    "criteria": [
     "Gives a very short remark",
     "Says you do not understand"
    ],
    "model": [
     "Diak maawatan.",
     "I don't understand."
    ],
    "evidence": [
     "Diak maawatan.",
     "I don't understand."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ni Tom ti...: emphasis and focus",
  "goal": "Put a person, thing or time in focus with ti, mismo and laeng.",
  "can": [
   "Focus a person with ni ... ti: Ni Tom ti nakabirok kadagiti tulbekmo",
   "Stress identity with a mismo: Sika a mismo ti nangibaga",
   "Focus a time with idi laeng: Idi laeng a naamirisna a naallilaw isuna"
  ],
  "words": [
   [
    "birok",
    "find",
    "v"
   ],
   [
    "tulbek",
    "key",
    "n"
   ],
   [
    "laban",
    "match, fight",
    "n"
   ],
   [
    "mismo",
    "self, very",
    "particle"
   ],
   [
    "maudi",
    "last, final",
    "adj"
   ],
   [
    "naamirisna",
    "he realised",
    "v"
   ],
   [
    "naallilaw",
    "deceived",
    "adj"
   ],
   [
    "singasing",
    "suggest",
    "v"
   ],
   [
    "panawen",
    "time, period",
    "n"
   ],
   [
    "napateg",
    "important",
    "adj"
   ],
   [
    "tropeo",
    "trophy",
    "n"
   ],
   [
    "bagbagi",
    "self, body",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: ti, mismo, laeng",
   "summary": "Name the person first, then ti and the verb, as in Ni Tom ti nakabirok kadagiti tulbekmo (It was Tom who found your keys).",
   "body": [
    "To focus a person, name them first and follow with **ti** and the verb: **Ni Tom ti nakabirok kadagiti tulbekmo.** (It was Tom who found your keys.). The same shape works with pronouns: **Sika ti nangisingasing nga aramidek dayta iti kasta.** (You're the one who suggested that I do it that way.).",
    "The cleft also forms questions, as in **Ni kadi Tom ti akin-aramid iti daytoy?** (Was Tom the one who did this?), where kadi follows the focused word.",
    "To stress that it was the person themselves, add **a mismo**: **Sika a mismo ti nangibaga.** (You said so yourself.).",
    "To focus on a time, put **laeng** after the time word: **Idi laeng a naamirisna a naallilaw isuna.** (Only then did he realize he had been deceived.). A thing can be focused with a demonstrative first: **Daydiay ti maudi a laban para iti All Blacks, a nangabaken iti tropeo dua a lawasen ti napalabas.**"
   ],
   "ex": [
    [
     "Ni Tom ti nakabirok kadagiti tulbekmo.",
     "It was Tom who found your keys."
    ],
    [
     "Sika ti nangisingasing nga aramidek dayta iti kasta.",
     "You're the one who suggested that I do it that way."
    ],
    [
     "Sika a mismo ti nangibaga.",
     "You said so yourself."
    ],
    [
     "Idi laeng a naamirisna a naallilaw isuna.",
     "Only then did he realize he had been deceived."
    ],
    [
     "Ni kadi Tom ti akin-aramid iti daytoy?",
     "Was Tom the one who did this?"
    ],
    [
     "Daydiay ti maudi a laban para iti All Blacks, a nangabaken iti tropeo dua a lawasen ti napalabas.",
     "It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ]
   ],
   "drills": [
    [
     "Say in Ilocano: It was Tom who found your keys.",
     [
      "Ni Tom ti nakabirok kadagiti tulbekmo."
     ]
    ],
    [
     "Say in Ilocano: You said so yourself.",
     [
      "Sika a mismo ti nangibaga."
     ]
    ],
    [
     "Say in Ilocano: Only then did he realize he had been deceived.",
     [
      "Idi laeng a naamirisna a naallilaw isuna."
     ]
    ],
    [
     "Say in Ilocano: Was Tom the one who did this?",
     [
      "Ni kadi Tom ti akin-aramid iti daytoy?"
     ]
    ],
    [
     "Say in Ilocano: You're the one who suggested that I do it that way.",
     [
      "Sika ti nangisingasing nga aramidek dayta iti kasta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who did it?",
   "lines": [
    [
     "A",
     "Ni kadi Tom ti nangisingasing iti daytoy?",
     "Was Tom the one who suggested this?"
    ],
    [
     "B",
     "Sika ti nangisingasing nga aramidek dayta iti kasta.",
     "You're the one who suggested that I do it that way."
    ],
    [
     "A",
     "Sika a mismo ti nangibaga.",
     "You said so yourself."
    ],
    [
     "B",
     "Idi laeng a naamirisna a naallilaw isuna.",
     "Only then did he realize he had been deceived."
    ],
    [
     "A",
     "Ni Tom ti nakabirok kadagiti tulbekmo.",
     "It was Tom who found your keys."
    ],
    [
     "B",
     "Agyamanak unay!",
     "Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Who found the keys?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When did he realize he had been deceived?",
     "a": [
      "only then"
     ]
    }
   ]
  },
  "text": {
   "title": "Dagiti napateg a banag",
   "kind": "Article",
   "paras": [
    [
     "Daydiay ti maudi a laban para iti All Blacks, a nangabaken iti tropeo dua a lawasen ti napalabas. Makunkuna nga isu ti kalalaingan nga agay-ayam iti tennis iti Francia.",
     "It was the final match for the All Blacks, who had already won the trophy two weeks ago. It is said that she is the best tennis player in France."
    ],
    [
     "Ni Tom ti nakabirok kadagiti tulbekmo. Idi laeng a naamirisna a naallilaw isuna.",
     "It was Tom who found your keys. Only then did he realize he had been deceived."
    ],
    [
     "Ti kastoy a panawen naaramid ti panagiakar ti titulo nga Fashion Capital manipud Constantinople mapan iti Paris. Agpayso a napintas isuna, ngem bagbagina la ti napateg kenkuana.",
     "It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made. It is true that she is pretty, but she is selfish."
    ]
   ],
   "qs": [
    {
     "q": "Who found the keys?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Which title moved from Constantinople to Paris?",
     "a": [
      "Fashion Capital"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph of about 80 to 150 words in Ilocano in which you sort out who did what. Focus a person with ti, stress that someone did it themselves with a mismo, and focus a moment with idi laeng. Use only forms you have met in this unit.",
   "sub": "A good answer puts at least one person in focus with ti, uses a mismo once, and focuses a time with idi laeng.",
   "use": [
    "mismo",
    "naallilaw"
   ],
   "model": [
    "Sika ti nangisingasing nga aramidek dayta iti kasta. Sika a mismo ti nangibaga. Ni Tom ti nakabirok kadagiti tulbekmo. Idi laeng a naamirisna a naallilaw isuna. Agpayso a napintas isuna, ngem bagbagina la ti napateg kenkuana.",
    "The model focuses people with ti, stresses a mismo, and focuses a moment with idi laeng."
   ]
  }
 }
]);
