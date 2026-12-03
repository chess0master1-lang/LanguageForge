import { advBlock } from './_adv.js';

// Waray B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_WAR_2 = advBlock('war', 27, [
 {
  "level": "A2",
  "title": "Register of address: ka and kamó (you)",
  "goal": "I can address one person or several people correctly with ka, kamó, nimo and niyo.",
  "can": [
   "I can say \"you\" for one person with ka and for several people with kamó.",
   "I can say \"by you\" with nimo (one person) and niyo (several people), as in Kakan-o nimo … and Kakan-o niyo …."
  ],
  "words": [
   [
    "kamó",
    "you (more than one person)",
    "pron"
   ],
   [
    "niyo",
    "by you, your (more than one person)",
    "pron"
   ],
   [
    "nimo",
    "by you, your (one person)",
    "pron"
   ],
   [
    "bisíta",
    "guest, visitor",
    "n"
   ],
   [
    "babayaan",
    "to leave alone, to let be",
    "v"
   ],
   [
    "tulô",
    "three",
    "adj"
   ],
   [
    "ginhubad",
    "translated",
    "v"
   ],
   [
    "surat",
    "letter",
    "n"
   ],
   [
    "nahikit-an",
    "was seen, was found",
    "v"
   ],
   [
    "hira",
    "they, them",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Register of address: ka, kamó, nimo, niyo",
   "summary": "One person is ka, several are kamó: Karuyag ko updan kamó. (I want to join you.)",
   "body": [
    "Waray marks how many people you are addressing. **ka** is \"you\" for one person and **kamó** is \"you\" for more than one. The pair **Karuyag ko updan ka** and **Karuyag ko updan kamó** both mean \"I want to join you\"; the only difference is the number of people addressed.",
    "The plural form is shown clearly when the group is counted or described. **Babayaan ta kamó la nga tulô** means \"I'm going to leave the three of you alone\": **kamó** goes with **tulô** (three). In the same way **Magigin bisíta ko kamó** (You'll be my guests) addresses several people, since guests are plural.",
    "The \"by you\" forms follow the same split. **nimo** is for one person: **Kakan-o nimo hira urhi nga nahikit-an?** (When did you last see them?). **niyo** is for several people: **Kakan-o niyo ginhubad iní nga surat?** (When did you translate this letter?). Compare the two questions: same opening **Kakan-o**, but **nimo** versus **niyo**.",
    "Register note: the corpus sentences here show only the number distinction. Many languages also use a plural \"you\" to be respectful to one person, but nothing in these sentences shows that for Waray, so check with a native speaker before using **kamó** as a polite singular."
   ],
   "ex": [
    [
     "Karuyag ko updan ka.",
     "I want to join you."
    ],
    [
     "Karuyag ko updan kamó.",
     "I want to join you."
    ],
    [
     "Magigin bisíta ko kamó.",
     "You'll be my guests."
    ],
    [
     "Babayaan ta kamó la nga tulô.",
     "I'm going to leave the three of you alone."
    ],
    [
     "Kakan-o nimo hira urhi nga nahikit-an?",
     "When did you last see them?"
    ],
    [
     "¿Kakan-o niyo ginhubad iní nga surat?",
     "When did you translate this letter?"
    ]
   ],
   "drills": [
    [
     "Say in Waray: I want to join you.",
     [
      "Karuyag ko updan ka.",
      "Karuyag ko updan kamó."
     ]
    ],
    [
     "Say in Waray: You'll be my guests.",
     [
      "Magigin bisíta ko kamó."
     ]
    ],
    [
     "Say in Waray: I'm going to leave the three of you alone.",
     [
      "Babayaan ta kamó la nga tulô."
     ]
    ],
    [
     "Say in Waray: When did you last see them?",
     [
      "Kakan-o nimo hira urhi nga nahikit-an?"
     ]
    ],
    [
     "Say in Waray: When did you translate this letter?",
     [
      "¿Kakan-o niyo ginhubad iní nga surat?"
     ]
    ],
    [
     "Say in Waray: Do you still want us to meet?",
     [
      "¿Karuyag mo pa makigkita ha am'?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting friends",
   "lines": [
    [
     "A",
     "¿Karuyag mo pa makigkita ha am'?",
     "Do you still want us to meet?"
    ],
    [
     "B",
     "Karuyag ko updan ka.",
     "I want to join you."
    ],
    [
     "A",
     "Magigin bisíta ko kamó.",
     "You'll be my guests."
    ],
    [
     "B",
     "¿Kakan-o niyo ginhubad iní nga surat?",
     "When did you translate this letter?"
    ],
    [
     "A",
     "Kakan-o nimo hira urhi nga nahikit-an?",
     "When did you last see them?"
    ],
    [
     "B",
     "Babayaan ta kamó la nga tulô.",
     "I'm going to leave the three of you alone."
    ]
   ],
   "qs": [
    {
     "q": "What does the guest-host say about the listeners?",
     "a": [
      "You will be my guests",
      "They will be guests"
     ]
    },
    {
     "q": "What is asked about the letter?",
     "a": [
      "When they translated it",
      "When the letter was translated"
     ]
    }
   ]
  },
  "text": {
   "title": "Speaking to one and to many",
   "kind": "Story",
   "paras": [
    [
     "Karuyag ko updan ka. Karuyag ko updan kamó.",
     "I want to join you. I want to join you."
    ],
    [
     "Magigin bisíta ko kamó. Babayaan ta kamó la nga tulô.",
     "You'll be my guests. I'm going to leave the three of you alone."
    ],
    [
     "Kakan-o nimo hira urhi nga nahikit-an? ¿Kakan-o niyo ginhubad iní nga surat?",
     "When did you last see them? When did you translate this letter?"
    ]
   ],
   "qs": [
    {
     "q": "Which word means you for several people?",
     "a": [
      "kamó",
      "kamó (you plural)"
     ]
    },
    {
     "q": "How many people are left alone?",
     "a": [
      "Three",
      "Three of them"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4-5 short sentences addressing first one friend and then a group of friends. Use ka for one person and kamó for the group, and use nimo or niyo in one question. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer chooses ka or kamó according to the number of people addressed and keeps nimo and niyo apart.",
   "use": [
    "bisíta",
    "kamó"
   ],
   "model": [
    "Karuyag ko updan ka. Karuyag ko updan kamó. Magigin bisíta ko kamó. Babayaan ta kamó la nga tulô. ¿Kakan-o niyo ginhubad iní nga surat?",
    "The model shows the same sentence for one and for several people and then uses kamó, nimo and niyo for a group."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and informal register: please, do not, and direct commands",
  "goal": "I can tell the polite written request and warning from the short spoken command.",
  "can": [
   "I can recognise Alayon (please) and Ayaw hingalimot ha (do not forget to) in written notices.",
   "I can give a short direct command such as Tawága, Iwasa or Abrehi."
  ],
  "words": [
   [
    "alayon",
    "please (polite request)",
    "particle"
   ],
   [
    "pagtahod",
    "respect",
    "n"
   ],
   [
    "tahuron",
    "to be respected",
    "v"
   ],
   [
    "dignidad",
    "dignity",
    "n"
   ],
   [
    "hinumdumi",
    "remember",
    "v"
   ],
   [
    "hingalimot",
    "forget",
    "v"
   ],
   [
    "pagdugang",
    "adding",
    "n"
   ],
   [
    "obligado",
    "obliged",
    "adj"
   ],
   [
    "pumahoway",
    "to rest",
    "v"
   ],
   [
    "tawága",
    "call (command)",
    "v"
   ],
   [
    "iwasa",
    "get out of the way, move (command)",
    "v"
   ],
   [
    "abrehi",
    "turn on, open (command)",
    "v"
   ],
   [
    "kalugaringon",
    "own, oneself",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Polite notices versus direct commands",
   "summary": "A written notice starts with Alayon: Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini. Ayaw pag-intrimis mahitungod han Holocaust o mga Nazi. (Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis.)",
   "body": [
    "Written notices and guides use a polite, formal register. The sentence **Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini** means \"Please treat the site with all of the dignity, solemnity and respect it deserves\"; **Alayon** opens the polite request, and the sentence is followed by a warning that begins **Ayaw pag-** (\"Do not ...\").",
    "Another written pattern is **Ayaw hingalimot ha pagdugang ...** (\"Don't forget to add ...\"): **Ayaw** plus a verb-noun such as **hingalimot** or **pag-**plus-verb gives a prohibition or reminder. A related written sentence is **Ayaw pag-alang paglapis hit imo kalugaringon nga mga marka, pero hinumdumi ...** (Feel free to pencil in your own marks, but remember ...), where **hinumdumi** is a direct \"remember!\".",
    "Spoken, everyday commands are short and have no opening polite word. **Tawága it' im' amáy yana dayon** is \"You should call your father as soon as possible\", **Abrehi't suga** is \"Turn on the light\" and **Iwasa iton bisekleta ha aragian** is \"Get the bicycle out of the way\". Each is just the verb with the command ending (-a or -i) followed by what it affects.",
    "So the register contrast is visible in the attested forms: **Alayon ...** and **Ayaw hingalimot ha ...** belong to notices; **Tawága ...**, **Abrehi ...** and **Iwasa ...** are direct spoken commands. Also compare **Kun an alarma tumunog, paglakat ayaw pagdalagan** (If the alarm rings, walk, don't run), a clear safety instruction."
   ],
   "ex": [
    [
     "Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini. Ayaw pag-intrimis mahitungod han Holocaust o mga Nazi.",
     "Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis."
    ],
    [
     "Ayaw hingalimot ha pagdugang han sobra nga mga baraydan han dugang nga mga visa, mga buhis ha paglarga, transportasyon ha tuna, ngan iba pa, para ha mga lugar nga aadto ha gawas han Africa.",
     "Don't forget to add in the extra costs of additional visas, departure taxes, ground transportation, etc. for all those places outside of Africa."
    ],
    [
     "Ayaw pag-alang paglapis hit imo kalugaringon nga mga marka, pero hinumdumi nga an naka-print nga mga marka hin pag-bow aada para ha panmusika nga mga rason, salit sadang gud hira tahuron.",
     "Feel free to pencil in your own marks, but remember the printed bowing marks are there for a musical reason, so they should usually be respected."
    ],
    [
     "Tawága it' im' amáy yana dayon.",
     "You should call your father as soon as possible."
    ],
    [
     "Abrehi't suga. Waray ko nakikit'an.",
     "Turn on the light. I can't see anything."
    ],
    [
     "Iwasa iton bisekleta ha aragian.",
     "Get the bicycle out of the way."
    ]
   ],
   "drills": [
    [
     "Say in Waray: Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis.",
     [
      "Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini. Ayaw pag-intrimis mahitungod han Holocaust o mga Nazi."
     ]
    ],
    [
     "Say in Waray: Don't forget to add in the extra costs of additional visas, departure taxes, ground transportation, etc. for all those places outside of Africa.",
     [
      "Ayaw hingalimot ha pagdugang han sobra nga mga baraydan han dugang nga mga visa, mga buhis ha paglarga, transportasyon ha tuna, ngan iba pa, para ha mga lugar nga aadto ha gawas han Africa."
     ]
    ],
    [
     "Say in Waray: You should call your father as soon as possible.",
     [
      "Tawága it' im' amáy yana dayon."
     ]
    ],
    [
     "Say in Waray: Turn on the light. I can't see anything.",
     [
      "Abrehi't suga. Waray ko nakikit'an."
     ]
    ],
    [
     "Say in Waray: Get the bicycle out of the way.",
     [
      "Iwasa iton bisekleta ha aragian."
     ]
    ],
    [
     "Say in Waray: If the alarm rings, walk, don't run.",
     [
      "Kun an alarma tumunog, paglakat ayaw pagdalagan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rules and requests",
   "lines": [
    [
     "A",
     "Abrehi't suga. Waray ko nakikit'an.",
     "Turn on the light. I can't see anything."
    ],
    [
     "B",
     "Iwasa iton bisekleta ha aragian.",
     "Get the bicycle out of the way."
    ],
    [
     "A",
     "Tawága it' im' amáy yana dayon.",
     "You should call your father as soon as possible."
    ],
    [
     "B",
     "Kun an alarma tumunog, paglakat ayaw pagdalagan.",
     "If the alarm rings, walk, don't run."
    ],
    [
     "A",
     "Masakít ka. Kinahánglan mo pumahoway.",
     "You're sick. You have to rest."
    ],
    [
     "B",
     "Diri ako obligado mag-eksplikar kan Tom.",
     "I don't owe Tom any explanations."
    ]
   ],
   "qs": [
    {
     "q": "What should be done if the alarm rings?",
     "a": [
      "Walk, not run",
      "Walk and do not run"
     ]
    },
    {
     "q": "What does the speaker have to do when sick?",
     "a": [
      "Rest",
      "They must rest"
     ]
    }
   ]
  },
  "text": {
   "title": "A visitor notice",
   "kind": "Article",
   "paras": [
    [
     "Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini. Ayaw pag-intrimis mahitungod han Holocaust o mga Nazi.",
     "Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis."
    ],
    [
     "Ayaw hingalimot ha pagdugang han sobra nga mga baraydan han dugang nga mga visa, mga buhis ha paglarga, transportasyon ha tuna, ngan iba pa, para ha mga lugar nga aadto ha gawas han Africa.",
     "Don't forget to add in the extra costs of additional visas, departure taxes, ground transportation, etc. for all those places outside of Africa."
    ],
    [
     "Ayaw pag-alang paglapis hit imo kalugaringon nga mga marka, pero hinumdumi nga an naka-print nga mga marka hin pag-bow aada para ha panmusika nga mga rason, salit sadang gud hira tahuron.",
     "Feel free to pencil in your own marks, but remember the printed bowing marks are there for a musical reason, so they should usually be respected."
    ]
   ],
   "qs": [
    {
     "q": "What should visitors show the site?",
     "a": [
      "Dignity, solemnity and respect",
      "Respect"
     ]
    },
    {
     "q": "What should you not forget?",
     "a": [
      "To add the extra costs",
      "Extra costs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short notice for visitors of 4-5 sentences: one polite request, one reminder with Ayaw hingalimot, and two direct commands for a friend. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer separates the polite written request from the short spoken command.",
   "use": [
    "alayon",
    "hinumdumi"
   ],
   "model": [
    "Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini. Ayaw pag-intrimis mahitungod han Holocaust o mga Nazi. Ayaw hingalimot ha pagdugang han sobra nga mga baraydan han dugang nga mga visa, mga buhis ha paglarga, transportasyon ha tuna, ngan iba pa, para ha mga lugar nga aadto ha gawas han Africa. Ayaw pag-alang paglapis hit imo kalugaringon nga mga marka, pero hinumdumi nga an naka-print nga mga marka hin pag-bow aada para ha panmusika nga mga rason, salit sadang gud hira tahuron. Tawága it' im' amáy yana dayon. Abrehi't suga. Waray ko nakikit'an.",
    "The model moves from a polite notice to direct everyday commands and keeps the two registers distinct."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a notice at a memorial site asking visitors to behave respectfully and not to joke about the Holocaust or Nazis.",
    "criteria": [
     "Opens the polite written request with Alayon",
     "Includes a prohibition with Ayaw"
    ],
    "model": [
     "Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini. Ayaw pag-intrimis mahitungod han Holocaust o mga Nazi.",
     "Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis."
    ],
    "evidence": [
     "Alayon tagda ini nga lugar nga may bug-os nga dignidad, solemnidad ngan pagtahod nga kaangayan hini. Ayaw pag-intrimis mahitungod han Holocaust o mga Nazi.",
     "Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis."
    ]
   },
   {
    "prompt": "In everyday spoken talk, tell a family member that someone should call their father as soon as possible.",
    "criteria": [
     "Short spoken command with no opening polite word",
     "Uses the command form Tawága"
    ],
    "model": [
     "Tawága it' im' amáy yana dayon.",
     "You should call your father as soon as possible."
    ],
    "evidence": [
     "Tawága it' im' amáy yana dayon.",
     "You should call your father as soon as possible."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal register: letting and making with pa-",
  "goal": "I can say that someone lets or makes someone else do something, in everyday speech.",
  "can": [
   "I can say \"let them in\" and \"don't let her\" with pa- verbs such as Pasudla hira and Ayaw hiya patakasa.",
   "I can say who made or let someone act with gin-pa-, as in Ginpatuok ko hi Tom."
  ],
  "words": [
   [
    "pasudla",
    "let in (command)",
    "v"
   ],
   [
    "patakasa",
    "let escape, let run away",
    "v"
   ],
   [
    "ginpatuok",
    "made cry",
    "v"
   ],
   [
    "ginpaandar",
    "started, turned on",
    "v"
   ],
   [
    "anay",
    "for a moment, first",
    "adv"
   ],
   [
    "kitáun",
    "find out, see",
    "v"
   ],
   [
    "ginpalitan",
    "bought for",
    "v"
   ],
   [
    "radyo",
    "radio",
    "n"
   ],
   [
    "ginpagawas",
    "liberated, made go out",
    "v"
   ],
   [
    "papag-manihoa",
    "let drive",
    "v"
   ]
  ],
  "grammar": {
   "title": "Letting and causing with pa-",
   "summary": "Letting someone act uses pa-: Pasudla hira. (Let them come in.)",
   "body": [
    "Everyday speech has a short way to say \"let\" or \"make\": a **pa-** form of the verb. **Pasudla hira** means \"Let them come in\" and **Ayaw hiya patakasa** means \"Don't let her run away\". The negative uses **Ayaw** with the **pa-** verb.",
    "The same **pa-** appears with a longer object: **Ayaw hiya papag-manihoa hiton imo kotse** (Don't let her drive your car). In the past, the verb takes **gin-** as well: **Ginpatuok ko hi Tom** (I made Tom cry), **Ginpaandar namon an radyo** (We turned on the radio) and **Ginpapadaug ko nala unta hiya** (I should have let her win).",
    "Requests to be given a moment are informal and clipped: **Anay daw** and **Anay ha** both mean \"Let me think for just a second\", and **Kitáun ko** means \"Let me find out\". Both **daw** and **ha** appear after **Anay** in the corpus with the same meaning.",
    "Because these forms are spoken, short and clipped, they sound informal. In written news the same idea appears with longer verbs, for example **ginpagawas** in the sentence about the Americans and Free French forces liberating southern France."
   ],
   "ex": [
    [
     "Pasudla hira.",
     "Let them come in."
    ],
    [
     "Ayaw hiya patakasa.",
     "Don't let her run away."
    ],
    [
     "Ayaw hiya papag-manihoa hiton imo kotse.",
     "Don't let her drive your car."
    ],
    [
     "Anay daw.",
     "Let me think for just a second."
    ],
    [
     "Ginpatuok ko hi Tom.",
     "I made Tom cry."
    ],
    [
     "Ginpapadaug ko nala unta hiya kaso maupay gudla liwat tak mga baraha.",
     "I should have let her win but my cards were too good."
    ]
   ],
   "drills": [
    [
     "Say in Waray: Let them come in.",
     [
      "Pasudla hira."
     ]
    ],
    [
     "Say in Waray: Don't let her run away.",
     [
      "Ayaw hiya patakasa."
     ]
    ],
    [
     "Say in Waray: Don't let her drive your car.",
     [
      "Ayaw hiya papag-manihoa hiton imo kotse."
     ]
    ],
    [
     "Say in Waray: Let me think for just a second.",
     [
      "Anay daw.",
      "Anay ha."
     ]
    ],
    [
     "Say in Waray: I made Tom cry.",
     [
      "Ginpatuok ko hi Tom."
     ]
    ],
    [
     "Say in Waray: We turned on the radio.",
     [
      "Ginpaandar namon an radyo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Friendly requests",
   "lines": [
    [
     "A",
     "Kitáun ko.",
     "Let me find out."
    ],
    [
     "B",
     "Pasudla hira.",
     "Let them come in."
    ],
    [
     "A",
     "Anay daw.",
     "Let me think for just a second."
    ],
    [
     "B",
     "Ayaw hiya patakasa.",
     "Don't let her run away."
    ],
    [
     "A",
     "Ginpaandar namon an radyo.",
     "We turned on the radio."
    ],
    [
     "B",
     "Ginpatuok ko hi Tom.",
     "I made Tom cry."
    ]
   ],
   "qs": [
    {
     "q": "What does the first speaker want to do?",
     "a": [
      "Find out",
      "Find out something"
     ]
    },
    {
     "q": "Who is not to be let run away?",
     "a": [
      "Her",
      "She"
     ]
    }
   ]
  },
  "text": {
   "title": "Letting and making",
   "kind": "Story",
   "paras": [
    [
     "Pasudla hira. Ayaw hiya patakasa.",
     "Let them come in. Don't let her run away."
    ],
    [
     "Ayaw hiya papag-manihoa hiton imo kotse. Ginpapadaug ko nala unta hiya kaso maupay gudla liwat tak mga baraha.",
     "Don't let her drive your car. I should have let her win but my cards were too good."
    ],
    [
     "Ginpatuok ko hi Tom. Ginpaandar namon an radyo.",
     "I made Tom cry. We turned on the radio."
    ]
   ],
   "qs": [
    {
     "q": "What did the speaker make Tom do?",
     "a": [
      "Cry",
      "Made him cry"
     ]
    },
    {
     "q": "What was turned on?",
     "a": [
      "The radio",
      "A radio"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4-5 informal sentences about letting or making someone do something: one command with pa-, one with Ayaw, and one past sentence with gin-pa-. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer uses pa- for letting or making, Ayaw for the prohibition and gin- for the past.",
   "use": [
    "pasudla",
    "ginpatuok"
   ],
   "model": [
    "Pasudla hira. Ayaw hiya patakasa. Ayaw hiya papag-manihoa hiton imo kotse. Ginpatuok ko hi Tom. Ginpaandar namon an radyo.",
    "The model gives a command, a prohibition and two past sentences, all with the pa- pattern."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dates and durations in narrative: tikang, ha sulod, ha paglabay",
  "goal": "I can place events in time in a historical narrative with dates, durations and the passing of centuries.",
  "can": [
   "I can give a starting point with tikang and a date with Han Marso 18, 1965.",
   "I can give a time frame with ha sulod hin and the passing of time with ha paglabay han."
  ],
  "words": [
   [
    "siglo",
    "century",
    "n"
   ],
   [
    "semana",
    "week",
    "n"
   ],
   [
    "katuigan",
    "years",
    "n"
   ],
   [
    "sulod",
    "inside, within",
    "n"
   ],
   [
    "paglabay",
    "passing, lapse",
    "n"
   ],
   [
    "tikang",
    "since, from",
    "prep"
   ],
   [
    "minuto",
    "minute",
    "n"
   ],
   [
    "Hunyo",
    "June",
    "n"
   ],
   [
    "Marso",
    "March",
    "n"
   ],
   [
    "milyon",
    "million",
    "n"
   ],
   [
    "kadaogan",
    "victory, gain",
    "n"
   ],
   [
    "populasyon",
    "population",
    "n"
   ]
  ],
  "grammar": {
   "title": "Dating and timing events in narrative",
   "summary": "A start date is given with tikang: Tikang hadton 1966 an Sundarbans nagin usa nga wildlife sanctuary, ngan ginbabana-bana nga may-ada na yana 400 Royal Bengal nga mga tigre ngan mga 30,000 nga batik-batik nga bugsok ha lugar. (Since 1966 the Sundarbans have been a wildlife sanctuary, and it is estimated that there are now 400 Royal Bengal tigers and about 30,000 spotted deer in the area.)",
   "body": [
    "A narrative moves through time with fixed phrases. **Tikang hadton 1966 an Sundarbans nagin usa nga wildlife sanctuary** means \"Since 1966 the Sundarbans have been a wildlife sanctuary\": **tikang hadton** plus a year marks the starting point.",
    "A particular date opens a sentence with **Han**: **Han Hunyo 28, ...** (On June 28, ...) and **Han Marso 18, 1965, iya ginbuhat ...** (On March 18, 1965, he performed ...). The month and day follow **Han** directly.",
    "A time frame uses **ha sulod hin** or **ha sulod la hin**: **Ha sulod la hin duha ka semana** (In just two weeks) and **Ha sulod hin pira ka halipot nga mga katuigan** (Within a few short years). The phrase **ha sulod la hin** adds the idea of \"just\".",
    "A long span uses **Ha paglabay han**: **Ha paglabay han damo nga mga siglo** (Over multiple centuries) and **Ha paglabay han mga siglo** (Over the centuries). Combine these markers to move a story forward from a date, through a short period, to a long one."
   ],
   "ex": [
    [
     "Tikang hadton 1966 an Sundarbans nagin usa nga wildlife sanctuary, ngan ginbabana-bana nga may-ada na yana 400 Royal Bengal nga mga tigre ngan mga 30,000 nga batik-batik nga bugsok ha lugar.",
     "Since 1966 the Sundarbans have been a wildlife sanctuary, and it is estimated that there are now 400 Royal Bengal tigers and about 30,000 spotted deer in the area."
    ],
    [
     "Han Hunyo 28, an Gobernador-Heneral han Libya ngan klaro nga eredero ni Mussolini, nga hi Marshall Italo Balbo, namatay tungod han makisangkayon nga buto hin pusil samtang nalanding ha Tobruk.",
     "On June 28, Marshal Italo Balbo, the Governor-General of Libya and apparent heir to Mussolini, was killed by friendly fire while landing in Tobruk."
    ],
    [
     "Han Marso 18, 1965, iya ginbuhat an siyahan nga may tawo nga extravehicular activity (EVA), o \"spacewalk\", nga nagpabilin nga nag-uusahan ha gawas han spacecraft ha sulod la hin dose ka minuto.",
     "On March 18, 1965, he performed the first manned extravehicular activity (EVA), or \"spacewalk\", remaining alone outside the spacecraft for just over twelve minutes."
    ],
    [
     "Ha sulod la hin duha ka semana an mga Amerikano ngan pwersa han Libre nga French ginpagawas an sur nga bahin han France ngan naglingi tikadto ha Germany.",
     "In just two weeks the Americans and Free French forces had liberated southern France and were turning towards Germany."
    ],
    [
     "Ha sulod hin pira ka halipot nga mga katuigan kahuman umabot an European nga mga eksplorador, gin-ibanan hin dako han Espanyol nga mga mananakop an populasyon han Tainos.",
     "Within a few short years following the arrival of European explorers, the population of Tainos had significantly been reduced by the Spanish conquerors"
    ],
    [
     "Ha paglabay han damo nga mga siglo, nanguna an imperyo han Roma hin daku nga kadaogan ha ngaran han medisina ngan nakaporma han damu nga kinaadman nga aton nahibabaroan yana.",
     "Over multiple centuries, the Roman empire led to great gains in the field of medicine and formed much of the knowledge we know today."
    ]
   ],
   "drills": [
    [
     "Say in Waray: Since 1966 the Sundarbans have been a wildlife sanctuary, and it is estimated that there are now 400 Royal Bengal tigers and about 30,000 spotted deer in the area.",
     [
      "Tikang hadton 1966 an Sundarbans nagin usa nga wildlife sanctuary, ngan ginbabana-bana nga may-ada na yana 400 Royal Bengal nga mga tigre ngan mga 30,000 nga batik-batik nga bugsok ha lugar."
     ]
    ],
    [
     "Say in Waray: On June 28, Marshal Italo Balbo, the Governor-General of Libya and apparent heir to Mussolini, was killed by friendly fire while landing in Tobruk.",
     [
      "Han Hunyo 28, an Gobernador-Heneral han Libya ngan klaro nga eredero ni Mussolini, nga hi Marshall Italo Balbo, namatay tungod han makisangkayon nga buto hin pusil samtang nalanding ha Tobruk."
     ]
    ],
    [
     "Say in Waray: On March 18, 1965, he performed the first manned extravehicular activity (EVA), or \"spacewalk\", remaining alone outside the spacecraft for just over twelve minutes.",
     [
      "Han Marso 18, 1965, iya ginbuhat an siyahan nga may tawo nga extravehicular activity (EVA), o \"spacewalk\", nga nagpabilin nga nag-uusahan ha gawas han spacecraft ha sulod la hin dose ka minuto."
     ]
    ],
    [
     "Say in Waray: In just two weeks the Americans and Free French forces had liberated southern France and were turning towards Germany.",
     [
      "Ha sulod la hin duha ka semana an mga Amerikano ngan pwersa han Libre nga French ginpagawas an sur nga bahin han France ngan naglingi tikadto ha Germany."
     ]
    ],
    [
     "Say in Waray: Within a few short years following the arrival of European explorers, the population of Tainos had significantly been reduced by the Spanish conquerors",
     [
      "Ha sulod hin pira ka halipot nga mga katuigan kahuman umabot an European nga mga eksplorador, gin-ibanan hin dako han Espanyol nga mga mananakop an populasyon han Tainos."
     ]
    ],
    [
     "Say in Waray: Over multiple centuries, the Roman empire led to great gains in the field of medicine and formed much of the knowledge we know today.",
     [
      "Ha paglabay han damo nga mga siglo, nanguna an imperyo han Roma hin daku nga kadaogan ha ngaran han medisina ngan nakaporma han damu nga kinaadman nga aton nahibabaroan yana."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking history",
   "lines": [
    [
     "A",
     "Tikang hadton 1966 an Sundarbans nagin usa nga wildlife sanctuary, ngan ginbabana-bana nga may-ada na yana 400 Royal Bengal nga mga tigre ngan mga 30,000 nga batik-batik nga bugsok ha lugar.",
     "Since 1966 the Sundarbans have been a wildlife sanctuary, and it is estimated that there are now 400 Royal Bengal tigers and about 30,000 spotted deer in the area."
    ],
    [
     "B",
     "Ha sulod la hin duha ka semana an mga Amerikano ngan pwersa han Libre nga French ginpagawas an sur nga bahin han France ngan naglingi tikadto ha Germany.",
     "In just two weeks the Americans and Free French forces had liberated southern France and were turning towards Germany."
    ],
    [
     "A",
     "Han Hunyo 28, an Gobernador-Heneral han Libya ngan klaro nga eredero ni Mussolini, nga hi Marshall Italo Balbo, namatay tungod han makisangkayon nga buto hin pusil samtang nalanding ha Tobruk.",
     "On June 28, Marshal Italo Balbo, the Governor-General of Libya and apparent heir to Mussolini, was killed by friendly fire while landing in Tobruk."
    ],
    [
     "B",
     "Ha sulod hin pira ka halipot nga mga katuigan kahuman umabot an European nga mga eksplorador, gin-ibanan hin dako han Espanyol nga mga mananakop an populasyon han Tainos.",
     "Within a few short years following the arrival of European explorers, the population of Tainos had significantly been reduced by the Spanish conquerors"
    ],
    [
     "A",
     "Han Marso 18, 1965, iya ginbuhat an siyahan nga may tawo nga extravehicular activity (EVA), o \"spacewalk\", nga nagpabilin nga nag-uusahan ha gawas han spacecraft ha sulod la hin dose ka minuto.",
     "On March 18, 1965, he performed the first manned extravehicular activity (EVA), or \"spacewalk\", remaining alone outside the spacecraft for just over twelve minutes."
    ],
    [
     "B",
     "Ha paglabay han damo nga mga siglo, nanguna an imperyo han Roma hin daku nga kadaogan ha ngaran han medisina ngan nakaporma han damu nga kinaadman nga aton nahibabaroan yana.",
     "Over multiple centuries, the Roman empire led to great gains in the field of medicine and formed much of the knowledge we know today."
    ]
   ],
   "qs": [
    {
     "q": "Since when has the Sundarbans been a wildlife sanctuary?",
     "a": [
      "Since 1966",
      "1966"
     ]
    },
    {
     "q": "How long did the Americans and Free French take to liberate the south of France?",
     "a": [
      "Two weeks",
      "In just two weeks"
     ]
    }
   ]
  },
  "text": {
   "title": "A short history",
   "kind": "Article",
   "paras": [
    [
     "Tikang hadton 1966 an Sundarbans nagin usa nga wildlife sanctuary, ngan ginbabana-bana nga may-ada na yana 400 Royal Bengal nga mga tigre ngan mga 30,000 nga batik-batik nga bugsok ha lugar. Ha sulod la hin duha ka semana an mga Amerikano ngan pwersa han Libre nga French ginpagawas an sur nga bahin han France ngan naglingi tikadto ha Germany.",
     "Since 1966 the Sundarbans have been a wildlife sanctuary, and it is estimated that there are now 400 Royal Bengal tigers and about 30,000 spotted deer in the area. In just two weeks the Americans and Free French forces had liberated southern France and were turning towards Germany."
    ],
    [
     "Han Hunyo 28, an Gobernador-Heneral han Libya ngan klaro nga eredero ni Mussolini, nga hi Marshall Italo Balbo, namatay tungod han makisangkayon nga buto hin pusil samtang nalanding ha Tobruk. Han Marso 18, 1965, iya ginbuhat an siyahan nga may tawo nga extravehicular activity (EVA), o \"spacewalk\", nga nagpabilin nga nag-uusahan ha gawas han spacecraft ha sulod la hin dose ka minuto.",
     "On June 28, Marshal Italo Balbo, the Governor-General of Libya and apparent heir to Mussolini, was killed by friendly fire while landing in Tobruk. On March 18, 1965, he performed the first manned extravehicular activity (EVA), or \"spacewalk\", remaining alone outside the spacecraft for just over twelve minutes."
    ],
    [
     "Ha sulod hin pira ka halipot nga mga katuigan kahuman umabot an European nga mga eksplorador, gin-ibanan hin dako han Espanyol nga mga mananakop an populasyon han Tainos. Ha paglabay han damo nga mga siglo, nanguna an imperyo han Roma hin daku nga kadaogan ha ngaran han medisina ngan nakaporma han damu nga kinaadman nga aton nahibabaroan yana.",
     "Within a few short years following the arrival of European explorers, the population of Tainos had significantly been reduced by the Spanish conquerors Over multiple centuries, the Roman empire led to great gains in the field of medicine and formed much of the knowledge we know today."
    ]
   ],
   "qs": [
    {
     "q": "How long did the spacewalker remain outside?",
     "a": [
      "Just over twelve minutes",
      "About twelve minutes"
     ]
    },
    {
     "q": "What happened over several centuries?",
     "a": [
      "The Roman empire led to great gains in medicine",
      "Gains in medicine"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5-6 sentences of historical narrative: give a starting year with tikang, an exact date with Han, a short period with ha sulod, and a long period with ha paglabay. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer uses a different time marker for a year, a date, a short time frame and a long span.",
   "use": [
    "siglo",
    "semana"
   ],
   "model": [
    "Tikang hadton 1966 an Sundarbans nagin usa nga wildlife sanctuary, ngan ginbabana-bana nga may-ada na yana 400 Royal Bengal nga mga tigre ngan mga 30,000 nga batik-batik nga bugsok ha lugar. Ha sulod la hin duha ka semana an mga Amerikano ngan pwersa han Libre nga French ginpagawas an sur nga bahin han France ngan naglingi tikadto ha Germany. Han Hunyo 28, an Gobernador-Heneral han Libya ngan klaro nga eredero ni Mussolini, nga hi Marshall Italo Balbo, namatay tungod han makisangkayon nga buto hin pusil samtang nalanding ha Tobruk. Han Marso 18, 1965, iya ginbuhat an siyahan nga may tawo nga extravehicular activity (EVA), o \"spacewalk\", nga nagpabilin nga nag-uusahan ha gawas han spacecraft ha sulod la hin dose ka minuto. Ha paglabay han damo nga mga siglo, nanguna an imperyo han Roma hin daku nga kadaogan ha ngaran han medisina ngan nakaporma han damu nga kinaadman nga aton nahibabaroan yana.",
    "The model moves from a year to a short period, to exact dates, to the passing of centuries."
   ]
  }
 }
]);
