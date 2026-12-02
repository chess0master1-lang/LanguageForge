import { advBlock } from './_adv.js';

// Basque B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EU = advBlock('eu', 25, [
 {
  "level": "A2",
  "title": "Zer ari zara? Actions in progress",
  "goal": "Say what you and others are doing right now or were doing at a moment in the past.",
  "can": [
   "I can say what someone is doing with -t(z)en ari da: Emily gutun bat idazten ari da",
   "I can say what we were doing with ari ginen",
   "I can say what I am looking for with ... bila nabil"
  ],
  "words": [
   [
    "gutun",
    "letter",
    "n"
   ],
   [
    "eskutitz",
    "letter",
    "n"
   ],
   [
    "idazten",
    "writing",
    "v"
   ],
   [
    "jaten",
    "eating",
    "v"
   ],
   [
    "jolasten",
    "playing",
    "v"
   ],
   [
    "Hondartzan",
    "on the beach",
    "n"
   ],
   [
    "nabil",
    "I am going about, I am busy (with)",
    "v"
   ],
   [
    "bila",
    "in search of, looking for",
    "prep"
   ],
   [
    "telefonoz",
    "by phone",
    "adv"
   ],
   [
    "laranja",
    "orange",
    "n"
   ],
   [
    "giltzen",
    "of the keys",
    "n"
   ],
   [
    "Hitz berriak",
    "new words",
    "phrase"
   ],
   [
    "arratsalde guztian",
    "all afternoon",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Ongoing actions with ari and nabil",
   "summary": "To say what is happening now, use the -t(z)en form plus ari and izan: Emily gutun bat idazten ari da (Emily is writing a letter).",
   "body": [
    "To describe an action in progress, Basque takes the **-t(z)en** form of the verb (the same form you know from **lan egiten dut**) and adds **ari** followed by the verb izan: **Emily gutun bat idazten ari da** (Emily is writing a letter). The object (gutun bat) comes before the verb group, as in all Basque sentences.",
    "Notice that **ari** always takes forms of izan (**da**, **zara**, **ginen**), even when the main verb is one like idatzi that normally takes du. That is why the doer has no -k ending: **Emily gutun bat idazten ari da**, not Emilyk. Compare **Hitz berriak ikasten ari da** (He is learning new words).",
    "Change the izan form for the person and the time. **Zure laranja jaten ari zara** (You're eating your orange) uses zara for you; **Hondartzan jolasten ari ginen** (We were playing on the beach) uses ginen, the past of gara.",
    "A second way to say you are busy doing something is **nabil** (I am going about), often with **bila** (in search of): **Etxe berri baten bila nabil** (I am looking for a new house), **Nire giltzen bila nabil** (I'm looking for my keys). The thing you look for takes the genitive ending (baten, giltzen). The past of the same verb with a -t(z)en form describes a long activity: **Gau erdira arte ibili zen telefonoz hitz egiten** (She was talking on the phone until midnight)."
   ],
   "ex": [
    [
     "Emily gutun bat idazten ari da.",
     "Emily is writing a letter."
    ],
    [
     "Hitz berriak ikasten ari da.",
     "He is learning new words."
    ],
    [
     "Zure laranja jaten ari zara.",
     "You're eating your orange."
    ],
    [
     "Hondartzan jolasten ari ginen.",
     "We were playing on the beach."
    ],
    [
     "Etxe berri baten bila nabil.",
     "I am looking for a new house."
    ],
    [
     "Gau erdira arte ibili zen telefonoz hitz egiten.",
     "She was talking on the phone until midnight."
    ]
   ],
   "drills": [
    [
     "Say in Basque, using gutun: Emily is writing a letter.",
     [
      "Emily gutun bat idazten ari da."
     ]
    ],
    [
     "Say in Basque: He is learning new words.",
     [
      "Hitz berriak ikasten ari da."
     ]
    ],
    [
     "Say in Basque: We were playing on the beach.",
     [
      "Hondartzan jolasten ari ginen."
     ]
    ],
    [
     "Say in Basque: I am looking for a new house.",
     [
      "Etxe berri baten bila nabil."
     ]
    ],
    [
     "Say in Basque: You're eating your orange.",
     [
      "Zure laranja jaten ari zara."
     ]
    ],
    [
     "Say in Basque: I'm looking for my keys.",
     [
      "Nire giltzen bila nabil."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zer ari zara?",
   "lines": [
    [
     "A",
     "Zer ari zara?",
     "What are you doing?"
    ],
    [
     "B",
     "Etxe berri baten bila nabil.",
     "I am looking for a new house."
    ],
    [
     "A",
     "Hirian bizi zara?",
     "Do you live in the city?"
    ],
    [
     "B",
     "Ez, nire gurasoekin bizi naiz.",
     "No, I live with my parents."
    ],
    [
     "A",
     "Eta Emily?",
     "And Emily?"
    ],
    [
     "B",
     "Emily gutun bat idazten ari da.",
     "Emily is writing a letter."
    ],
    [
     "A",
     "Eta zu?",
     "And you?"
    ],
    [
     "B",
     "Hitz berriak ikasten ari naiz.",
     "I am learning new words."
    ]
   ],
   "qs": [
    {
     "q": "What is B looking for?",
     "a": [
      "A new house",
      "a house"
     ]
    },
    {
     "q": "What is Emily doing?",
     "a": [
      "Writing a letter",
      "She is writing a letter"
     ]
    }
   ]
  },
  "text": {
   "title": "Arratsalde bat",
   "kind": "Story",
   "paras": [
    [
     "Hondartzan jolasten ari ginen. Itsasoan igeri egin genuen.",
     "We were playing on the beach. We swam in the sea."
    ],
    [
     "Gaur Emily gutun bat idazten ari da. Hitz berriak ikasten ari da.",
     "Today Emily is writing a letter. She is learning new words."
    ],
    [
     "Nire giltzen bila nabil. Agian etxean utzi ditut.",
     "I'm looking for my keys. I might have left them at home."
    ]
   ],
   "qs": [
    {
     "q": "Where were they playing?",
     "a": [
      "On the beach",
      "at the beach"
     ]
    },
    {
     "q": "What did they do in the sea?",
     "a": [
      "They swam",
      "swam"
     ]
    },
    {
     "q": "What is the narrator looking for?",
     "a": [
      "Keys",
      "the keys",
      "their keys"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend saying what you and the people around you are doing at the moment, and what you will do this afternoon.",
   "sub": "A good answer uses -t(z)en ari + izan for at least two people, one sentence with ... bila nabil, and one future sentence.",
   "use": [
    "gutun",
    "nabil",
    "bila"
   ],
   "model": [
    "Etxe berri baten bila nabil. Nire gurasoekin bizi naiz. Emily gutun bat idazten ari da. Hitz berriak ikasten ari da. Hemen egongo naiz arratsalde guztian.",
    "The model changes the izan form for each person and ends with a plan in the future."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Esan nizun ... zela: reporting speech and thought",
  "goal": "Report what someone said, thought or believed, and say whose words you are passing on.",
  "can": [
   "I can report a statement with -(e)la: Esan nizun barregarria zela",
   "I can say what I do not think with -(e)nik: Ez dut uste ... duenik",
   "I can name a source with -en esanean"
  ],
  "words": [
   [
    "esan zion",
    "he/she told him/her",
    "v"
   ],
   [
    "esan nizun",
    "I told you",
    "phrase"
   ],
   [
    "uste dut",
    "I think",
    "phrase"
   ],
   [
    "pentsatzen dut",
    "I think",
    "phrase"
   ],
   [
    "sinetsi",
    "to believe",
    "v"
   ],
   [
    "Seguru nago",
    "I'm sure",
    "phrase"
   ],
   [
    "gezurra",
    "lie, untruth",
    "n"
   ],
   [
    "barregarria",
    "funny",
    "adj"
   ],
   [
    "eroa",
    "crazy",
    "adj"
   ],
   [
    "esanean",
    "according to (after a genitive)",
    "prep"
   ],
   [
    "frantsesa",
    "French (language)",
    "n"
   ],
   [
    "aldatuko",
    "will change",
    "v"
   ],
   [
    "Egia",
    "truth, true",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting statements with -(e)la and -(e)nik",
   "summary": "Add -(e)la to the verb of the reported clause: Esan nizun barregarria zela (I told you it was funny).",
   "body": [
    "To report what someone said, put the reported clause first and attach **-(e)la** (that) to its verb: **Esan nizun barregarria zela** (I told you it was funny). Here zen (was) becomes **zela**. In **Tomek hori egin nuela esan zuen** (Tom said I did that) the reported clause hori egin nuela comes before esan zuen, following the verb-final order of Basque.",
    "The same ending follows verbs of thinking and believing. **Uste dut jende asko hori egiten duela** (I think many people do that) turns du into **duela**; **Hobeto egin ahal dudala pentsatzen dut** (I think I can do better) turns dut into **dudala**. With sinetsi: **Laylak Sami eroa zela sinetsi egin zuen** (Layla believed Sami was crazy).",
    "When the main verb is negative, the reported verb takes **-(e)nik** instead: **Ez dut uste hau zerbait aldatuko duenik** (I don't think that this changes anything). Compare the positive **Uste dut ulertu nuela** (I think I understood).",
    "If the person is told something, the main verb carries the listener: **Tomek Mary-ri frantsesa ikasi zuela esan zion** (Tom told Mary he studied French), where Mary-ri is the listener and **zion** means he said it to her.",
    "To pass on information from a source without a full reporting clause, use genitive + **esanean** (according to what ... said): **Pittman-en esanean, kondizioak ez dira hobetuko datorren astera arte** (Pittman suggested that conditions wouldn't improve until sometime next week)."
   ],
   "ex": [
    [
     "Esan nizun barregarria zela.",
     "I told you it was funny."
    ],
    [
     "Tomek hori egin nuela esan zuen.",
     "Tom said I did that."
    ],
    [
     "Uste dut jende asko hori egiten duela.",
     "I think many people do that."
    ],
    [
     "Ez dut uste hau zerbait aldatuko duenik.",
     "I don't think that this changes anything."
    ],
    [
     "Tomek Mary-ri frantsesa ikasi zuela esan zion.",
     "Tom told Mary he studied French."
    ],
    [
     "Laylak Sami eroa zela sinetsi egin zuen.",
     "Layla believed Sami was crazy."
    ]
   ],
   "drills": [
    [
     "Say in Basque: I told you it was funny.",
     [
      "Esan nizun barregarria zela."
     ]
    ],
    [
     "Say in Basque, starting with Uste dut: I think many people do that.",
     [
      "Uste dut jende asko hori egiten duela."
     ]
    ],
    [
     "Say in Basque: I don't think that this changes anything.",
     [
      "Ez dut uste hau zerbait aldatuko duenik."
     ]
    ],
    [
     "Say in Basque: Tom said I did that.",
     [
      "Tomek hori egin nuela esan zuen."
     ]
    ],
    [
     "Say in Basque, starting with Uste dut: I think I understood.",
     [
      "Uste dut ulertu nuela."
     ]
    ],
    [
     "Say in Basque: I'm sure that is a lie.",
     [
      "Seguru nago hori gezurra dela."
     ]
    ]
   ],
   "mistake": [
    "Ez dut uste hau zerbait aldatuko duela.",
    "Ez dut uste hau zerbait aldatuko duenik.",
    "After a negative verb of thinking such as ez dut uste, the reported verb takes -(e)nik, not -(e)la."
   ]
  },
  "dialogue": {
   "title": "Frantsesa ikasi zuela esan zion",
   "lines": [
    [
     "A",
     "Tomek Mary-ri frantsesa ikasi zuela esan zion.",
     "Tom told Mary he studied French."
    ],
    [
     "B",
     "Egia al da?",
     "Is it true?"
    ],
    [
     "A",
     "Seguru nago hori gezurra dela.",
     "I'm sure that is a lie."
    ],
    [
     "B",
     "Zergatik?",
     "Why?"
    ],
    [
     "A",
     "Ez dut uste frantsesez hitz egiten duenik.",
     "I don't think he speaks French."
    ],
    [
     "B",
     "Esan nizun barregarria zela.",
     "I told you it was funny."
    ],
    [
     "A",
     "Tomek badaki zer esan behar duen.",
     "Tom knows what he has to say."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom tell Mary?",
     "a": [
      "That he studied French",
      "He studied French"
     ]
    },
    {
     "q": "Does A believe Tom?",
     "a": [
      "No",
      "No, A thinks it is a lie"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Zerbait ikusten baduzu: real conditions",
  "goal": "Make real conditions about the present and future with the prefix ba-.",
  "can": [
   "I can say if with ba- on the verb: baduzu, badu, bada, bazaude",
   "I can make a negative condition: ez badidazu laguntzen",
   "I can follow a condition with a command, a future or an obligation"
  ],
  "words": [
   [
    "edonork",
    "anyone (as doer)",
    "n"
   ],
   [
    "baduzu",
    "if you (do, have)",
    "v"
   ],
   [
    "badu",
    "if he/she (does, has)",
    "v"
   ],
   [
    "bada",
    "if it is",
    "v"
   ],
   [
    "bazaude",
    "if you are",
    "v"
   ],
   [
    "badidazu",
    "if you (do) to me",
    "v"
   ],
   [
    "Abenturarako",
    "for adventure",
    "n"
   ],
   [
    "gogoz",
    "keen, in the mood",
    "adv"
   ],
   [
    "laguntzen",
    "helping",
    "v"
   ],
   [
    "Geometria",
    "geometry",
    "n"
   ],
   [
    "arretaz",
    "carefully",
    "adv"
   ],
   [
    "busti",
    "to get wet",
    "v"
   ],
   [
    "Ziur",
    "sure, certainly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Real conditions with ba-",
   "summary": "Put ba- in front of the conjugated verb to say if: Zerbait ikusten baduzu, zerbait esan! (If you see something, say something!)",
   "body": [
    "A real condition is made by attaching **ba-** to the front of the conjugated verb of the if-clause: **Zerbait ikusten baduzu, zerbait esan!** (If you see something, say something!). Here **baduzu** is ba + duzu. The if-clause usually comes first and the result follows.",
    "Any auxiliary or verb can take ba-: **badu** in **Edonork egin ahal badu, nik ahal dut** (If anyone can do it, I can); **bada** in **Geometria espazioaren zientzia bada, zein da denboraren zientzia?** (If geometry is the science of space, what is the science of time?); **bazaude** in **Abenturarako gogoz bazaude, egin zukua edo irabiakiak** (If you're feeling adventurous, make juice or smoothies).",
    "For a negative condition, **ez** comes before the ba- form and the main verb moves after it: **Hil egingo naiz ez badidazu laguntzen** (I'll die if you don't help me). Here **ez badidazu** comes first and laguntzen follows.",
    "The result can be a command (**zerbait esan!**), a future with -ko/-go (**Ziur busti egingo zarela zubia pasatzen baduzu ...**, You are guaranteed to get wet if you cross the bridge) or an obligation with behar: **Drone bat erabiltzen baduzu, arretaz aztertu behar duzu zer graba dezakezun** (If using a drone, check what you are allowed to film). These real conditions use present forms like baduzu, unlike the unreal banu ... nuke you already know."
   ],
   "ex": [
    [
     "Zerbait ikusten baduzu, zerbait esan!",
     "If you see something, say something!"
    ],
    [
     "Edonork egin ahal badu, nik ahal dut.",
     "If anyone can do it, I can."
    ],
    [
     "Hil egingo naiz ez badidazu laguntzen.",
     "I'll die if you don't help me."
    ],
    [
     "Abenturarako gogoz bazaude, egin zukua edo irabiakiak.",
     "If you're feeling adventurous, make juice or smoothies."
    ],
    [
     "Geometria espazioaren zientzia bada, zein da denboraren zientzia?",
     "If geometry is the science of space, what is the science of time?"
    ]
   ],
   "drills": [
    [
     "Say in Basque: If you see something, say something!",
     [
      "Zerbait ikusten baduzu, zerbait esan!"
     ]
    ],
    [
     "Say in Basque: If anyone can do it, I can.",
     [
      "Edonork egin ahal badu, nik ahal dut."
     ]
    ],
    [
     "Say in Basque: If anyone can do it, they can.",
     [
      "Edonork egin ahal badu, haiek ahal dute."
     ]
    ],
    [
     "Say in Basque: I'll die if you don't help me.",
     [
      "Hil egingo naiz ez badidazu laguntzen."
     ]
    ],
    [
     "Say in Basque: If you're feeling adventurous, make juice or smoothies.",
     [
      "Abenturarako gogoz bazaude, egin zukua edo irabiakiak."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Laguntza behar duzu?",
   "lines": [
    [
     "A",
     "Hori konpondu behar dut.",
     "I have to fix it."
    ],
    [
     "B",
     "Laguntza behar duzu?",
     "Do you need help?"
    ],
    [
     "A",
     "Bai, mesedez. Ezin dut bakarrik egin.",
     "Yes, please. I can't do it alone."
    ],
    [
     "B",
     "Edonork egin ahal badu, nik ahal dut.",
     "If anyone can do it, I can."
    ],
    [
     "A",
     "Eskerrik asko. Hil egingo naiz ez badidazu laguntzen!",
     "Thank you. I'll die if you don't help me!"
    ],
    [
     "B",
     "Lasai zaitez! Zerbait ikusten baduzu, zerbait esan!",
     "Calm down! If you see something, say something!"
    ]
   ],
   "qs": [
    {
     "q": "What does A have to do?",
     "a": [
      "Fix it",
      "fix something"
     ]
    },
    {
     "q": "Who says they can do it?",
     "a": [
      "B",
      "the helper"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Jan eta gero, -(e)nean, -(e)netik: events in order",
  "goal": "Tell a story in order, linking events with after, when, since, until and while.",
  "can": [
   "I can say after with ondoren and eta gero",
   "I can say when and on doing with -(e)nean and -tean",
   "I can say since and until with -(e)netik and arte"
  ],
  "words": [
   [
    "jaio",
    "to be born",
    "v"
   ],
   [
    "hazi",
    "to grow up, be brought up",
    "v"
   ],
   [
    "eta gero",
    "after",
    "phrase"
   ],
   [
    "iristean",
    "on arriving",
    "v"
   ],
   [
    "bitartean",
    "while",
    "conj"
   ],
   [
    "nagoenetik",
    "since I have been",
    "v"
   ],
   [
    "jakin nuenetik",
    "since I found out",
    "phrase"
   ],
   [
    "Betidanik",
    "from the very beginning, always",
    "adv"
   ],
   [
    "irribarre",
    "smile",
    "n"
   ],
   [
    "ohera",
    "to bed",
    "n"
   ],
   [
    "gogoa",
    "desire, wish",
    "n"
   ],
   [
    "bertara",
    "there, to that place",
    "adv"
   ],
   [
    "zenean",
    "when he/she/it was",
    "v"
   ]
  ],
  "grammar": {
   "title": "Linking events in time",
   "summary": "Use the participle with ondoren or eta gero for after: Jan eta gero Tom ohera joan zen (After he ate, Tom went to bed).",
   "body": [
    "To say one thing happened after another, put the participle before **ondoren** or **eta gero**: **Mary ikusi ondoren Tomek irribarre egin zuen** (Tom smiled when he saw Mary), **Jan eta gero Tom ohera joan zen** (After he ate, Tom went to bed). The earlier event always comes first in the sentence.",
    "For when, add **-(e)nean** to the conjugated verb: **Tomek hamahiru urte zituen hil zenean** (Tom was thirteen when he died), where zen becomes **zenean**. With the verbal noun, **-tean** means on doing something: **Langilea iristean, apartamentuak eztanda egin zuen** (When the official arrived, the apartment exploded).",
    "For since, add **-(e)netik** to the conjugated verb: **Hemen nagoenetik bakarrik hitz egin dut aldi batez Tomekin** (I've only spoken to Tom once since I got here). The same ending appears in **Unibertsitatearen existitzen dela jakin nuenetik, bertara joateko gogoa izan dut** (As long as I've known about the existence of the university, I've wanted to go there).",
    "For until, put **arte** after the participle or the place: **Hemen geratuko naiz Tom joan arte** (I'll stay until Tom leaves). For while, put **bitartean** after the conjugated verb: **Bidaiariei ura eman zitzaien 90(F) gradutan zain zeuden bitartean** (Passengers were given water as they waited in 90(F)-degree heat)."
   ],
   "ex": [
    [
     "Mary ikusi ondoren Tomek irribarre egin zuen.",
     "Tom smiled when he saw Mary."
    ],
    [
     "Jan eta gero Tom ohera joan zen.",
     "After he ate, Tom went to bed."
    ],
    [
     "Tomek hamahiru urte zituen hil zenean",
     "Tom was thirteen when he died."
    ],
    [
     "Langilea iristean, apartamentuak eztanda egin zuen.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Hemen geratuko naiz Tom joan arte.",
     "I'll stay until Tom leaves."
    ],
    [
     "Hemen nagoenetik bakarrik hitz egin dut aldi batez Tomekin.",
     "I've only spoken to Tom once since I got here."
    ]
   ],
   "drills": [
    [
     "Say in Basque: After he ate, Tom went to bed.",
     [
      "Jan eta gero Tom ohera joan zen."
     ]
    ],
    [
     "Say in Basque, using ondoren: Tom smiled when he saw Mary.",
     [
      "Mary ikusi ondoren Tomek irribarre egin zuen."
     ]
    ],
    [
     "Say in Basque: I'll stay until Tom leaves.",
     [
      "Hemen geratuko naiz Tom joan arte."
     ]
    ],
    [
     "Say in Basque: Tom was thirteen when he died.",
     [
      "Tomek hamahiru urte zituen hil zenean."
     ]
    ],
    [
     "Say in Basque: I was born in Osaka, but I was brought up in Tokyo.",
     [
      "Osakan jaio nintzen, baina Tokion hazi nintzen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nongoa zara?",
   "lines": [
    [
     "A",
     "Nongoa zara?",
     "Where are you from?"
    ],
    [
     "B",
     "Osakan jaio nintzen, baina Tokion hazi nintzen.",
     "I was born in Osaka, but I was brought up in Tokyo."
    ],
    [
     "A",
     "Noiz etorri zara?",
     "When did you come?"
    ],
    [
     "B",
     "Duela aspaldi zen. Hemen bizi izan naiz urteetan.",
     "That was ages ago. I've lived here for years."
    ],
    [
     "A",
     "Tomekin hitz egin duzu?",
     "Have you spoken with Tom?"
    ],
    [
     "B",
     "Hemen nagoenetik bakarrik hitz egin dut aldi batez Tomekin.",
     "I've only spoken to Tom once since I got here."
    ],
    [
     "A",
     "Zer izango da hurrengoa?",
     "What's likely to happen next?"
    ],
    [
     "B",
     "Unibertsitatearen existitzen dela jakin nuenetik, bertara joateko gogoa izan dut.",
     "As long as I've known about the existence of the university, I've wanted to go there."
    ]
   ],
   "qs": [
    {
     "q": "Where was B born?",
     "a": [
      "Osaka",
      "In Osaka"
     ]
    },
    {
     "q": "How many times has B spoken to Tom?",
     "a": [
      "Once",
      "only once"
     ]
    }
   ]
  },
  "text": {
   "title": "Nire bidea",
   "kind": "Story",
   "paras": [
    [
     "Osakan jaio nintzen, baina Tokion hazi nintzen. Abokatua izatea nahi nuen.",
     "I was born in Osaka, but I was brought up in Tokyo. I wanted to be a lawyer."
    ],
    [
     "Betidanik, unibertsitatearen existentziaz jakin nuenetik, bertara joateko gogoa izan dut. Oso gogor egin dut lan.",
     "Ever since I learned about the existence of the university, I wanted to go there. I've worked very hard."
    ],
    [
     "Hemen bizi izan naiz urteetan. Nire gurasoekin bizi naiz.",
     "I've lived here for years. I live with my parents."
    ]
   ],
   "qs": [
    {
     "q": "What did the narrator want to be?",
     "a": [
      "A lawyer",
      "lawyer"
     ]
    },
    {
     "q": "Where did the narrator grow up?",
     "a": [
      "Tokyo",
      "In Tokyo"
     ]
    },
    {
     "q": "Since when has the narrator wanted to go to the university?",
     "a": [
      "Since learning it existed",
      "since they learned about it"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Inoiz, dagoeneko: experiences and results",
  "goal": "Talk about what you have and have never done, what has already happened and how long something has been going on.",
  "can": [
   "I can use inoiz with ez for never: hori ez da inoiz gertatu",
   "I can ask about already and yet with dagoeneko",
   "I can say how long with bizi izan naiz"
  ],
  "words": [
   [
    "dagoeneko",
    "already, yet",
    "adv"
   ],
   [
    "nonbaiten",
    "somewhere",
    "adv"
   ],
   [
    "aurretik",
    "before",
    "adv"
   ],
   [
    "aldizkaria",
    "magazine",
    "n"
   ],
   [
    "Noski",
    "of course",
    "adv"
   ],
   [
    "xahutzen",
    "wasted",
    "v"
   ],
   [
    "Ergel",
    "stupid",
    "adj"
   ],
   [
    "gogor",
    "hard",
    "adv"
   ],
   [
    "lasaitu",
    "to relax",
    "v"
   ],
   [
    "Jostagarria",
    "fun",
    "adj"
   ],
   [
    "nekatzen",
    "getting tired",
    "v"
   ],
   [
    "bisitatu",
    "to visit",
    "v"
   ],
   [
    "oraindik",
    "still, yet",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Experiences, already and never",
   "summary": "Use inoiz with ez to say never: Noski, hori ez da inoiz gertatu (That never happened, of course).",
   "body": [
    "The perfect you already know (participle + present auxiliary) also talks about life experience. With **ez ... inoiz** it means never: **Noski, hori ez da inoiz gertatu** (That never happened, of course). In the past it describes a whole period: **Laylak ez zuen inoiz lan egin** (Layla never worked).",
    "**dagoeneko** means already, and in questions yet: **Etorri da dagoeneko?** (Has he come yet?). It also works in the past: **tribu eskimalak dagoeneko han bizi ziren** (Eskimo tribes were already living there).",
    "To say how long a situation has lasted up to now, put **izan** after the participle and use the auxiliary: **Hemen bizi izan naiz urteetan** (I've lived here for years). Bizi izan naiz uses naiz because bizi takes izan.",
    "Results of past effort are also told with the perfect: **Oso gogor egin dut lan** (I've worked very hard), **Nola lasaitu ikasi dut** (I've learned how to relax), **Ikusi zaitut nonbaiten aurretik** (I've seen you somewhere before), where zaitut shows that you are the one seen."
   ],
   "ex": [
    [
     "Noski, hori ez da inoiz gertatu.",
     "That never happened, of course."
    ],
    [
     "Etorri da dagoeneko?",
     "Has he come yet?"
    ],
    [
     "Hemen bizi izan naiz urteetan.",
     "I've lived here for years."
    ],
    [
     "Ikusi zaitut nonbaiten aurretik.",
     "I've seen you somewhere before."
    ],
    [
     "Nola lasaitu ikasi dut.",
     "I've learned how to relax."
    ],
    [
     "Maitasuna ez da inoiz xahutzen.",
     "Love is never wasted."
    ]
   ],
   "drills": [
    [
     "Say in Basque: Has he come yet?",
     [
      "Etorri da dagoeneko?"
     ]
    ],
    [
     "Say in Basque: That never happened, of course.",
     [
      "Noski, hori ez da inoiz gertatu."
     ]
    ],
    [
     "Say in Basque: I've seen you somewhere before.",
     [
      "Ikusi zaitut nonbaiten aurretik."
     ]
    ],
    [
     "Say in Basque: I've lived here for years.",
     [
      "Hemen bizi izan naiz urteetan."
     ]
    ],
    [
     "Say in Basque: I've learned how to relax.",
     [
      "Nola lasaitu ikasi dut."
     ]
    ],
    [
     "Say in Basque: Have you seen my magazine?",
     [
      "Nire aldizkaria ikusi duzu?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ikusi zaitut nonbaiten aurretik",
   "lines": [
    [
     "A",
     "Ikusi zaitut nonbaiten aurretik.",
     "I've seen you somewhere before."
    ],
    [
     "B",
     "Ez dut uste. Hemen bizi izan naiz urteetan.",
     "I don't think so. I've lived here for years."
    ],
    [
     "A",
     "Tom etorri da dagoeneko?",
     "Has Tom come yet?"
    ],
    [
     "B",
     "Ez, oraindik ez.",
     "No, not yet."
    ],
    [
     "A",
     "Nire aldizkaria ikusi duzu?",
     "Have you seen my magazine?"
    ],
    [
     "B",
     "Noski, mahai gainean dago.",
     "Of course, it's on the table."
    ]
   ],
   "qs": [
    {
     "q": "How long has B lived here?",
     "a": [
      "For years",
      "years"
     ]
    },
    {
     "q": "Where is the magazine?",
     "a": [
      "On the table",
      "on the table"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about your experiences: where you were born and have lived, what you have learned, and something that never tires you or never happens to you.",
   "sub": "A good answer uses the perfect for results, bizi izan naiz for duration, and ez ... inoiz for never.",
   "use": [
    "gogor",
    "lasaitu",
    "nekatzen"
   ],
   "model": [
    "Osakan jaio nintzen, baina Tokion hazi nintzen. Hemen bizi izan naiz urteetan. Oso gogor egin dut lan. Nola lasaitu ikasi dut. Ez naiz inoiz nekatzen horretaz.",
    "The model moves from past events to a duration up to now and ends with never."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Esker, -gatik, eragin: cause and effect",
  "goal": "Link causes and effects within and across sentences in speech and in formal writing.",
  "can": [
   "I can say what caused a feeling with eragin: Argazkiek negarra eragin zidaten",
   "I can give a cause with esker, -gatik and horrexegatik",
   "I can use formal links: dela eta, -en eraginez, -en ondorioz"
  ],
  "words": [
   [
    "eragin",
    "to cause, make (happen)",
    "v"
   ],
   [
    "esker",
    "thanks to",
    "prep"
   ],
   [
    "Horrexegatik",
    "that's exactly why",
    "adv"
   ],
   [
    "dela eta",
    "because of, owing to",
    "phrase"
   ],
   [
    "direla eta",
    "because of (plural cause)",
    "phrase"
   ],
   [
    "eraginez",
    "as a result of",
    "prep"
   ],
   [
    "ondorioz",
    "as a consequence of",
    "prep"
   ],
   [
    "izateagatik",
    "for being",
    "v"
   ],
   [
    "ekarri",
    "to bring (about)",
    "v"
   ],
   [
    "lankidetza",
    "cooperation",
    "n"
   ],
   [
    "negarra",
    "crying, tears",
    "n"
   ],
   [
    "babestuta",
    "protected",
    "adj"
   ],
   [
    "aldendu",
    "to move apart",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Use eragin for what something makes happen: Argazkiek negarra eragin zidaten (The photos made me cry).",
   "body": [
    "**eragin** means to cause; the cause is the doer (with -k) and the person affected appears in the verb: **Argazkiek negarra eragin zidaten** (The photos made me cry). Argazkiek is the plural doer, negarra is what was caused, and **zidaten** shows they did it to me.",
    "For a helpful cause, put the cause in the dative and add **esker** (thanks to): **Teknologia berrien gorakadari esker, ...** (The rise of new technologies allows us ...). **horri esker** points back to the previous clause: **... eta, horri esker, mehatxu posibleetatik babestuta dago gorputza** (which helps keep the body safe from any potential threat).",
    "The ending **-gatik** gives the reason for a feeling or reputation: **Samik Layla maite zuen bere europar irudiagatik** (Sami loved Layla for her European looks). On a verbal noun it becomes **izateagatik** (for being): **Argentina oso ezaguna da poloko talde eta jokalaririk onenak izateagatik**. **Horrexegatik** opens a sentence that follows from the previous one: **Horrexegatik ez da gertatu** (That's why it hasn't happened).",
    "Formal writing uses postpositions after the cause: **dela eta / direla eta** (because of) as in **gorabeherak direla eta**, and genitive + **eraginez** or **ondorioz**: **alemaniarren aire-erasoen eraginez** (by German air attack), **kulturan zeuden talken ondorioz** (as a result of the clashes of culture). **Hori dela eta** begins a conclusion: **Hori dela eta, litekeena da oharra etiketa gisa gehitu izana, besterik gabe**.",
    "A demonstrative doer can carry a whole earlier clause forward as the cause: **Alemania askoren etsaia zen II. Mundu Gerran, eta horrek SESB eta AEBen arteko lankidetza ekarri zuen** (Germany was a common enemy in World War 2, leading to cooperation between the USSR and USA). Here **horrek** (that, as doer) is the cause and **ekarri** (bring) the effect."
   ],
   "ex": [
    [
     "Argazkiek negarra eragin zidaten.",
     "The photos made me cry."
    ],
    [
     "Horrexegatik ez da gertatu.",
     "That's why it hasn't happened."
    ],
    [
     "Samik Layla maite zuen bere europar irudiagatik.",
     "Sami loved Layla for her European looks."
    ],
    [
     "Argentina oso ezaguna da poloko talde eta jokalaririk onenak izateagatik.",
     "Argentina is well known for having one of the best polo teams and players in the world."
    ],
    [
     "Northern Rock-ek laguntza behar izan zuen 2007ko arrisku handiko hipotekekin izan zituen gorabeherak direla eta.",
     "Northern Rock had required support due to its exposure during the subprime mortgage crisis in 2007."
    ],
    [
     "Hori dela eta, litekeena da oharra etiketa gisa gehitu izana, besterik gabe.",
     "So, it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Say in Basque: The photos made me cry.",
     [
      "Argazkiek negarra eragin zidaten."
     ]
    ],
    [
     "Say in Basque: That's why it hasn't happened.",
     [
      "Horrexegatik ez da gertatu."
     ]
    ],
    [
     "Say in Basque: Sami loved Layla for her European looks.",
     [
      "Samik Layla maite zuen bere europar irudiagatik."
     ]
    ],
    [
     "Say in Basque: They call me Figaro because I eat so many figs every day.",
     [
      "Figaro deitzen didate egunero piku asko jaten ditudalako."
     ]
    ],
    [
     "Say in Basque, starting with Hori dela eta: So, it is likely that the notation was added simply as a label.",
     [
      "Hori dela eta, litekeena da oharra etiketa gisa gehitu izana, besterik gabe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Argazkiak",
   "lines": [
    [
     "A",
     "Zer gertatu da?",
     "What happened?"
    ],
    [
     "B",
     "Argazkiek negarra eragin zidaten.",
     "The photos made me cry."
    ],
    [
     "A",
     "Zergatik?",
     "Why?"
    ],
    [
     "B",
     "Tomen ama pasa den astean hil zen.",
     "Tom's mother passed away last week."
    ],
    [
     "A",
     "Horrexegatik ez zara etorri?",
     "Is that why you didn't come?"
    ],
    [
     "B",
     "Bai, horrexegatik.",
     "Yes, that's exactly why."
    ],
    [
     "A",
     "Laguntza behar duzu?",
     "Do you need help?"
    ],
    [
     "B",
     "Ez, eskerrik asko.",
     "No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "What made B cry?",
     "a": [
      "The photos",
      "photos"
     ]
    },
    {
     "q": "Who died last week?",
     "a": [
      "Tom's mother",
      "Tom's mum"
     ]
    }
   ]
  },
  "text": {
   "title": "Gerra eta haren ondorioak",
   "kind": "Article",
   "paras": [
    [
     "Gerraren hasieran itsaso gainean bidaiatzen zuten batez ere, baina radarra garatzen eta zehatzagoa bihurtzen joan zen heinean, itsaspekoak urpera sartzera behartu zituzten, arerioek ikus ez zitzaten. Hala ere, Errege Marinako itsasontzi gutxi zeuden inbasiorako probabilitate gehien zituzten ibilbideetan, alemaniarren aire-erasoen eraginez hondoratzeko beldur baitziren almiranteak.",
     "In the beginning of the war they mostly travelled on top of the sea, but as radar began developing and becoming more accurate the submarines were forced to go under water to avoid being seen. However, very few Royal Navy ships were based near the likely invasion routes as the admirals were afraid they would be sunk by German air attack."
    ],
    [
     "Alemania askoren etsaia zen II. Mundu Gerran, eta horrek SESB eta AEBen arteko lankidetza ekarri zuen. Gerra amaitzean, sisteman, prozesuetan eta kulturan zeuden talken ondorioz, herrialdeak elkarrengandik aldendu egin ziren.",
     "Germany was a common enemy in World War 2, leading to cooperation between the USSR and USA. With the end of the war the clashes of system, process and culture led to the countries falling out."
    ],
    [
     "Hala ere, 1956ko ekainean, Krushev-ek egindako promesak probatu egin ziren; Polonian elikagai-gabeziaren eta soldaten jaitsieraren kontrako langileen protesta komunismoaren aurkako protesta orokor bihurtu ziren.",
     "However, in June 1956, Krushchev's promises were put to the test when riots in Poland, where workers were protesting against food shortages and wage cuts, turned into a general protest against Communism."
    ]
   ],
   "qs": [
    {
     "q": "Why were the submarines forced to go under water?",
     "a": [
      "Because radar improved",
      "radar became more accurate"
     ]
    },
    {
     "q": "Why were few Royal Navy ships near the invasion routes?",
     "a": [
      "The admirals feared German air attack",
      "fear of being sunk by German air attack"
     ]
    },
    {
     "q": "What did the common enemy lead to?",
     "a": [
      "Cooperation between the USSR and USA",
      "cooperation"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Gaixorik egotea gorroto dut: nominalisation",
  "goal": "Turn actions and qualities into nouns with -t(z)ea and -tasun, and use them as subjects and objects.",
  "can": [
   "I can use a verbal noun in -t(z)ea as object: Gaixorik egotea gorroto dut",
   "I can use a verbal noun as subject: Eraztun bat eramatea ere lagungarria da",
   "I can recognise abstract nouns in -tasun"
  ],
  "words": [
   [
    "egotea",
    "being (in a state)",
    "v"
   ],
   [
    "izatea",
    "being",
    "v"
   ],
   [
    "jartzea",
    "getting, becoming",
    "v"
   ],
   [
    "bisitatzea",
    "visiting",
    "v"
   ],
   [
    "eramatea",
    "wearing, carrying",
    "v"
   ],
   [
    "aritzea",
    "being engaged in",
    "v"
   ],
   [
    "lortzeak",
    "achieving (as doer)",
    "v"
   ],
   [
    "maitasuna",
    "love",
    "n"
   ],
   [
    "bakezaletasuna",
    "pacifism",
    "n"
   ],
   [
    "ergatibotasuna",
    "ergativity",
    "n"
   ],
   [
    "lagungarria",
    "helpful",
    "adj"
   ],
   [
    "merezi",
    "worth",
    "n"
   ],
   [
    "gorroto",
    "hatred, hate",
    "n"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns in -t(z)ea and abstract nouns in -tasun",
   "summary": "Add -t(z)ea to a verb to make it a noun: Gaixorik egotea gorroto dut (I hate being sick).",
   "body": [
    "A verb becomes a noun with **-t(z)e** plus the article **-a**: egon gives **egotea**, izan gives **izatea**. The verbal noun can be the object of a verb of feeling: **Gaixorik egotea gorroto dut** (I hate being sick), **Korrika egitea ez du batere gogoko** (She hates running).",
    "It also works as the subject of a sentence with izan: **Oso ohikoa da Tom gaixorik jartzea** (Tom quite often gets sick, literally: Tom getting sick is very common) and **Eraztun bat eramatea ere lagungarria da** (It is helpful to also wear a ring). As the subject of a transitive verb it takes the doer ending -k: **ez lortzeak ondorio larriak izan ditzake** (failure to do so has serious consequences).",
    "Verbs of wanting and hoping take a verbal noun when the action is wished for: **Abokatua izatea nahi nuen** (I wanted to be a lawyer), **Espero dut guk ez galtzea** (I hope we don't miss it). A negative ez stands right before the verbal noun.",
    "Abstract nouns for qualities and states often end in **-tasun**, which also takes the article -a: **ergatibotasuna** in **Betitik esan izan da ergatibotasuna dela euskararen gune-guneko ezaugarri bat** (It has always been stated that ergativity is a core feature of the Basque language), and **bakezaletasuna** in **jarrera nagusia bakezaletasuna eta isolamendua ziren** (the prevailing attitudes were pacifism and isolation)."
   ],
   "ex": [
    [
     "Gaixorik egotea gorroto dut.",
     "I hate being sick."
    ],
    [
     "Oso ohikoa da Tom gaixorik jartzea.",
     "Tom quite often gets sick."
    ],
    [
     "Abokatua izatea nahi nuen.",
     "I wanted to be a lawyer."
    ],
    [
     "Roma bisitatzea merezi duen hiria da.",
     "Rome is a city worth visiting."
    ],
    [
     "Maitasuna ez da inoiz xahutzen.",
     "Love is never wasted."
    ],
    [
     "Betitik esan izan da ergatibotasuna dela euskararen gune-guneko ezaugarri bat.",
     "It has always been stated that ergativity is a core feature of the Basque language."
    ]
   ],
   "drills": [
    [
     "Say in Basque: I hate being sick.",
     [
      "Gaixorik egotea gorroto dut."
     ]
    ],
    [
     "Say in Basque: I wanted to be a lawyer.",
     [
      "Abokatua izatea nahi nuen."
     ]
    ],
    [
     "Say in Basque, using ohikoa: Tom quite often gets sick.",
     [
      "Oso ohikoa da Tom gaixorik jartzea."
     ]
    ],
    [
     "Say in Basque: Rome is a city worth visiting.",
     [
      "Roma bisitatzea merezi duen hiria da."
     ]
    ],
    [
     "Say in Basque: I hope we don't miss it.",
     [
      "Espero dut guk ez galtzea."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gaixorik egotea",
   "lines": [
    [
     "A",
     "Zer egingo duzu gaur gauean?",
     "What are you going to do tonight?"
    ],
    [
     "B",
     "Ez dakit. Gaixorik egotea gorroto dut.",
     "I don't know. I hate being sick."
    ],
    [
     "A",
     "Gaixorik zaude?",
     "Are you ill?"
    ],
    [
     "B",
     "Bai. Oso ohikoa da ni gaixorik jartzea.",
     "Yes. I quite often get sick."
    ],
    [
     "A",
     "Korrika egitea ez duzu gogoko?",
     "Don't you like running?"
    ],
    [
     "B",
     "Ez. Gauza berriak ikastea maite dut.",
     "No. I love learning new things."
    ],
    [
     "A",
     "Roma bisitatzea merezi duen hiria da.",
     "Rome is a city worth visiting."
    ]
   ],
   "qs": [
    {
     "q": "What does B hate?",
     "a": [
      "Being sick",
      "being ill"
     ]
    },
    {
     "q": "What does B love?",
     "a": [
      "Learning new things",
      "learning"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion piece on what makes travelling worthwhile, using verbal nouns in -t(z)ea as subjects and objects of your sentences.",
   "sub": "A good answer uses at least three verbal nouns, one as the subject of izan, and states a personal preference.",
   "use": [
    "bisitatzea",
    "eramatea",
    "aritzea"
   ],
   "model": [
    "Roma bisitatzea merezi duen hiria da. Eraztun bat eramatea ere lagungarria da (baina oso garestia ez dirudien bat). Bidaiatu bitartean boluntario lanetan aritzea izugarri aproposa da zeure aletxoa jartzeko, baina honen oinarria ez datza soilik ekarpenetan. Gaixorik egotea gorroto dut.",
    "The model makes verbal nouns the subjects of its judgements and ends with a personal view."
   ]
  }
 }
]);
