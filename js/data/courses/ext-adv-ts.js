import { advBlock } from './_adv.js';

// Xitsonga B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TS = advBlock('ts', 18, [
 {
  "level": "A1",
  "title": "Lava, rhandza, tsakela: wants and likes",
  "goal": "Say what you and other people want, like and enjoy doing.",
  "can": [
   "Say what someone likes doing with rhandza ku …: va swi rhandza ku famba",
   "Say what someone wants to do with lava ku …: va swi lava ku dyondza",
   "Say “if you feel like it” with loko u swi tsakela"
  ],
  "words": [
   [
    "rhandza",
    "to like, to love",
    "v"
   ],
   [
    "tsakela",
    "to like, to feel like",
    "v"
   ],
   [
    "tiphina",
    "to enjoy oneself",
    "v"
   ],
   [
    "ehandle",
    "outside, outdoors",
    "adv"
   ],
   [
    "vaendzi",
    "travellers, visitors",
    "n"
   ],
   [
    "vo tala",
    "many (people)",
    "phrase"
   ],
   [
    "ringeta",
    "to try",
    "v"
   ],
   [
    "tijuzi",
    "juices",
    "n"
   ],
   [
    "mihandzu",
    "fruits",
    "n"
   ],
   [
    "ndlela",
    "way, road",
    "n"
   ],
   [
    "yo leha",
    "long",
    "adj"
   ],
   [
    "swinene",
    "very, a lot",
    "adv"
   ],
   [
    "hoxa",
    "to throw",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wanting and liking: lava, rhandza and tsakela",
   "summary": "Put ku before the second verb after lava or rhandza: va swi rhandza ku famba means “they like to walk”.",
   "body": [
    "Three verbs carry most wants and likes: **lava** (want), **rhandza** (like, love) and **tsakela** (like, feel like). You already know **Ndzi lava mati** (I want water), where lava takes a noun.",
    "When the thing you want or like is an action, the second verb takes **ku** (to): **va swi rhandza ku famba hi ndlela yo leha swinene**, “they like to walk a very long way”, and **va swi lava ku dyondza**, “they want to learn”.",
    "Notice the little word **swi** in front of the verb: **va swi rhandza**, **va swi lava**, **u swi tsakela**. It means “it” and points forward to the action. The attested sentences use it every time an action follows.",
    "The person comes first as a prefix: **va** (they) in **vaendzi vo tala va swi lava**, **u** (you) in **loko u swi tsakela**. **Loko u swi tsakela** means “if you feel like it” and is a polite way to suggest something."
   ],
   "ex": [
    [
     "Vaendzi vo tala va swi lava ku dyondza ku hoxa ximhandzana lexi vatliweke lexi vitaniwaka Boomerang.",
     "Many tourists want to learn to throw the carved stick called a boomerang."
    ],
    [
     "Lava rhandza ku tiphina ehandle, va swi rhandza ku famba hi ndlela yo leha swinene.",
     "Those who like to enjoy themselves outdoors like to walk a very long way."
    ],
    [
     "Loko u swi tsakela u nga ringeta ku n’wana tijuzi leti endliweke hi mihandzu yo hambanahambana.",
     "If you feel like it, you can try drinking juices made from different fruits."
    ],
    [
     "Xihlala xa le Hong Kong xi nyika Hong Kong vito naswona i ndhawu leyi vampfhumba vo tala va yi tsakelaka ngopfu.",
     "Hong Kong Island gives Hong Kong its name and is the place that many tourists like most."
    ],
    [
     "Ndzi lava mati",
     "I want water."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: they like it (they like to do it).",
     [
      "va swi rhandza"
     ]
    ],
    [
     "Say in Xitsonga: if you feel like it",
     [
      "loko u swi tsakela"
     ]
    ],
    [
     "Say in Xitsonga: to enjoy oneself outdoors",
     [
      "ku tiphina ehandle"
     ]
    ],
    [
     "Say in Xitsonga: many travellers",
     [
      "vaendzi vo tala"
     ]
    ],
    [
     "Say in Xitsonga: “Those who like to enjoy themselves outdoors like to walk a very long way.”",
     [
      "Lava rhandza ku tiphina ehandle, va swi rhandza ku famba hi ndlela yo leha swinene."
     ]
    ],
    [
     "Say in Xitsonga: “If you feel like it, you can try drinking juices made from different fruits.”",
     [
      "Loko u swi tsakela u nga ringeta ku n’wana tijuzi leti endliweke hi mihandzu yo hambanahambana."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What do you like?",
   "lines": [
    [
     "A",
     "Avuxeni! Ku njhani?",
     "Good morning! How are you?"
    ],
    [
     "B",
     "Ndzi kona. U lava yini?",
     "I am fine. What do you want?"
    ],
    [
     "A",
     "Ndzi lava mati.",
     "I want water."
    ],
    [
     "B",
     "U rhandza ku famba ehandle?",
     "Do you like to walk outdoors?"
    ],
    [
     "A",
     "Ina, ndzi swi rhandza ku famba hi ndlela yo leha.",
     "Yes, I like to walk a long way."
    ],
    [
     "B",
     "Loko u swi tsakela, u nga ringeta tijuzi.",
     "If you feel like it, you can try the juices."
    ],
    [
     "A",
     "Inkomu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want first?",
     "a": [
      "Water",
      "water"
     ]
    },
    {
     "q": "What does A like to do?",
     "a": [
      "Walk a long way outdoors",
      "walk outdoors",
      "walking"
     ]
    },
    {
     "q": "What does B suggest A can try?",
     "a": [
      "Juices",
      "the juices"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note introducing yourself: where you live, what you like to do and what you want.",
   "sub": "A good answer uses ndzi swi rhandza ku … for a liked activity, ndzi lava … for a want, and one place name.",
   "use": [
    "rhandza",
    "ehandle",
    "tijuzi"
   ],
   "model": [
    "Ndzi tshama eGiyani. Ndzi rhandza ku famba ehandle. Ndzi swi rhandza ku famba hi ndlela yo leha swinene. Loko ndzi swi tsakela, ndzi ringeta tijuzi leti endliweke hi mihandzu. Ndzi lava mati.",
    "The model links a place, two likes and a want, using ku before each action verb."
   ]
  }
 },
 {
  "level": "A1",
  "title": "Ku fana na: saying what something is like",
  "goal": "Describe things by saying what they look like or resemble.",
  "can": [
   "Say what something is like with fana na: swi fana na murhi",
   "Say “just like” with ku fana ni",
   "Say what something looks like with languteka tanihi"
  ],
  "words": [
   [
    "fana na",
    "to be like, resemble",
    "v"
   ],
   [
    "ku fana ni",
    "just like",
    "phrase"
   ],
   [
    "languteka",
    "to look, appear",
    "v"
   ],
   [
    "tanihi",
    "like, as",
    "prep"
   ],
   [
    "onge",
    "as if, like",
    "conj"
   ],
   [
    "nyeleti",
    "star",
    "n"
   ],
   [
    "tilo",
    "sky",
    "n"
   ],
   [
    "etilweni",
    "in the sky",
    "adv"
   ],
   [
    "swimila",
    "plants",
    "n"
   ],
   [
    "lowutsongo",
    "small",
    "adj"
   ],
   [
    "swinyenyana",
    "birds",
    "n"
   ],
   [
    "dayinasora",
    "dinosaur",
    "n"
   ],
   [
    "xihlala",
    "island",
    "n"
   ]
  ],
  "grammar": {
   "title": "Resemblance: fana na, ku fana ni, tanihi",
   "summary": "Use fana na to say what something resembles: Yi ta fana na mati means “It will be like water”.",
   "body": [
    "**fana na** (or **fana ni**) means “be like, resemble”. The thing described comes first, then its subject prefix, then **fana na** and the comparison: **Swimila leswi swi fana na murhi** “these plants are like a tree”. The prefix **swi** agrees with **swimila**.",
    "With another kind of noun the prefix changes: **Yi ta fana na mati** “it will be like water” uses **yi**. Listen for the prefix and copy it from the noun you are describing.",
    "**ku fana ni** at the end of a sentence means “just like”: **Japani a ku ri tiko ra xihlala, ku fana ni Britain** “Japan was an island country, just like Britain”.",
    "To say what something looks like, use **languteka tanihi**: **xi ta languteka tanihi nyeleti** “it will look like a star”. **onge** means “as if”: **yi tirha onge i tiko rinwe** “it works as if it were one country”."
   ],
   "ex": [
    [
     "Yi ta fana na mati. Yi vonaka ku fana na mati.",
     "It will be like water. It looks just like water."
    ],
    [
     "Swimila leswi swi fana na murhi wa ncindzu lowutsongo lowu nga ni harhi ya matluka lama tlhavaka, ni lama nga tsontswa.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "Sweswi hi ta eka Japani. Japani a ku ri tiko ra xihlala, ku fana ni Britain.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "Kambe ku ni swilo swo tala eka swinyenyana leswi fanaka ni swa dayinasora",
     "But there are many things about birds that are like those of a dinosaur."
    ],
    [
     "Xitirhisiwa lexi xi ta languteka tanihi nyeleti leyi bulukaka yi tsemakanya lwangu ra tilo.",
     "The capsule will look like a shooting star crossing the sky."
    ],
    [
     "Hambiswiritano, ndhawu ya le Schengen, yi tirha onge i tiko rinwe emhakeni leyi.",
     "The Schengen zone, however, works as if it were one country in this respect."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: it will be like water",
     [
      "Yi ta fana na mati"
     ]
    ],
    [
     "Say in Xitsonga: these plants are like a tree",
     [
      "Swimila leswi swi fana na murhi"
     ]
    ],
    [
     "Say in Xitsonga: just like Britain",
     [
      "ku fana ni Britain"
     ]
    ],
    [
     "Say in Xitsonga: “Now for Japan. Japan was an island country, just like Britain.”",
     [
      "Sweswi hi ta eka Japani. Japani a ku ri tiko ra xihlala, ku fana ni Britain."
     ]
    ],
    [
     "Say in Xitsonga: “The capsule will look like a shooting star crossing the sky.”",
     [
      "Xitirhisiwa lexi xi ta languteka tanihi nyeleti leyi bulukaka yi tsemakanya lwangu ra tilo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the park",
   "lines": [
    [
     "A",
     "Languta etilweni!",
     "Look at the sky!"
    ],
    [
     "B",
     "Ina! Xi languteka tanihi nyeleti.",
     "Yes! It looks like a star."
    ],
    [
     "A",
     "Swimila leswi swi fana na murhi wa ncindzu lowutsongo.",
     "These plants are like a small palm tree."
    ],
    [
     "B",
     "Ina, swi fana na murhi.",
     "Yes, they are like a tree."
    ],
    [
     "A",
     "Kambe ku ni swilo swo tala eka swinyenyana leswi fanaka ni swa dayinasora",
     "But there are many things about birds that are like those of a dinosaur."
    ],
    [
     "B",
     "Ina, swinyenyana swi fana na dayinasora.",
     "Yes, birds are like dinosaurs."
    ]
   ],
   "qs": [
    {
     "q": "What does the thing in the sky look like?",
     "a": [
      "A star",
      "a star"
     ]
    },
    {
     "q": "What are the plants like?",
     "a": [
      "A small palm tree",
      "a tree"
     ]
    },
    {
     "q": "Which animals are compared to dinosaurs?",
     "a": [
      "Birds",
      "birds"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ku dzima tende: camping and places to stay",
  "goal": "Talk about where to stay on a trip, using ku- verb forms as the subject of a sentence.",
  "can": [
   "Use a ku- verb as a subject: Ku etlela emovheni swa koteka",
   "Say what is needed: mpfumelelo wo dzima tende",
   "Ask about rooms for a family in a hostel"
  ],
  "words": [
   [
    "ku dzima tende",
    "to pitch a tent",
    "phrase"
   ],
   [
    "ku etlela",
    "to sleep",
    "v"
   ],
   [
    "emovheni",
    "in the car",
    "adv"
   ],
   [
    "swa koteka",
    "it is possible",
    "phrase"
   ],
   [
    "mpfumelelo",
    "permit, permission",
    "n"
   ],
   [
    "tihositela",
    "hostels",
    "n"
   ],
   [
    "makamara",
    "rooms",
    "n"
   ],
   [
    "mindyangu",
    "families",
    "n"
   ],
   [
    "ku vhakela",
    "to visit",
    "v"
   ],
   [
    "xikepe",
    "boat",
    "n"
   ],
   [
    "tiva",
    "lake",
    "n"
   ],
   [
    "edorobeni lerikulu",
    "in a big town",
    "phrase"
   ],
   [
    "movha lowukulu",
    "a big car",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Ku- verbs as subjects: Ku etlela emovheni swa koteka",
   "summary": "A verb with ku can be the subject of a sentence: Ku etlela emovheni swa koteka means “Sleeping in the car is possible”.",
   "body": [
    "Xitsonga can make an activity the subject of a sentence with the **ku** form of the verb, much like English “-ing”: **Ku etlela emovheni swa koteka** “sleeping in the car is possible”.",
    "What you say about the activity often follows with **swa** or **swi**: **swa koteka** “it is possible”, **swi nga ku kokela mahlo** “it can attract attention to you”, as in **Ku dzima tende endhawini yin’wana … swi nga ku kokela mahlo hi ku olova**.",
    "After a noun, the activity is joined with **wo**: **mpfumelelo wo dzima tende** “a permit to pitch a tent”. Compare **ndhawu yo tshama** “a place to stay”, where **yo** agrees with **ndhawu**.",
    "The ku- form can also stand after another verb: **ta yi pfumelela mindyangu ku tshama eka makamara ya le tlhelo** “they allow families to stay in private rooms”."
   ],
   "ex": [
    [
     "Ku etlela emovheni swa koteka loko u ri ni movha lowukulu wo tanihi vheni, SUV, Sedan kumbe Station Wagon lowu nga ni switulu leswi etlerisiwaka.",
     "Sleeping in the car is possible if you have a big car such as a van, SUV, sedan or station wagon with seats that lie flat."
    ],
    [
     "Ku dzima tende endhawini yin’wana kumbe edorobeni lerikulu swi nga ku kokela mahlo hi ku olova.",
     "Pitching a tent on someone's land or in a big town can easily attract unwanted attention."
    ],
    [
     "Ku vhakela ndhawu leyi ku nga hlanganisiwa na riendzo ra xikepe ra kuya eka tiva.",
     "A visit to this place can be combined with a boat trip to the lake."
    ],
    [
     "U fanele u kuma mpfumelelo wo dzima tende ra wena emalayinini ya le Grand Canyon.",
     "You must get a permit to pitch your tent below the rim of the Grand Canyon."
    ],
    [
     "A swi tolovelekanga ku vona mindyangu leyi nga ni vana, kambe tihositela tin’wana ta yi pfumelela mindyangu ku tshama eka makamara ya le tlhelo.",
     "Families with children are a rare sight, but some hostels do allow families to stay in private rooms."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: sleeping in the car is possible",
     [
      "Ku etlela emovheni swa koteka"
     ]
    ],
    [
     "Say in Xitsonga: a permit to pitch a tent",
     [
      "mpfumelelo wo dzima tende"
     ]
    ],
    [
     "Say in Xitsonga: in a big town",
     [
      "edorobeni lerikulu"
     ]
    ],
    [
     "Say in Xitsonga: “Pitching a tent on someone's land or in a big town can easily attract unwanted attention.”",
     [
      "Ku dzima tende endhawini yin’wana kumbe edorobeni lerikulu swi nga ku kokela mahlo hi ku olova."
     ]
    ],
    [
     "Say in Xitsonga: “A visit to this place can be combined with a boat trip to the lake.”",
     [
      "Ku vhakela ndhawu leyi ku nga hlanganisiwa na riendzo ra xikepe ra kuya eka tiva."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking for a place to stay",
   "lines": [
    [
     "A",
     "Avuxeni! Ndzi lava ndhawu yo tshama.",
     "Good morning! I want a place to stay."
    ],
    [
     "B",
     "U lava ku dzima tende?",
     "Do you want to pitch a tent?"
    ],
    [
     "A",
     "Ina. Ndzi fanele ndzi kuma mpfumelelo?",
     "Yes. Must I get a permit?"
    ],
    [
     "B",
     "Ina, u fanele u kuma mpfumelelo wo dzima tende ra wena.",
     "Yes, you must get a permit to pitch your tent."
    ],
    [
     "A",
     "Ndzi na vana vambirhi.",
     "I have two children."
    ],
    [
     "B",
     "Tihositela tin’wana ta yi pfumelela mindyangu ku tshama eka makamara ya le tlhelo.",
     "Some hostels allow families to stay in private rooms."
    ],
    [
     "A",
     "Inkomu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A need in order to pitch a tent?",
     "a": [
      "A permit",
      "a permit"
     ]
    },
    {
     "q": "How many children does A have?",
     "a": [
      "Two",
      "two children"
     ]
    },
    {
     "q": "Where can families stay in some hostels?",
     "a": [
      "In private rooms",
      "private rooms"
     ]
    }
   ]
  },
  "text": {
   "title": "Sleeping outdoors",
   "kind": "Article",
   "paras": [
    [
     "Ku dzima tende endhawini yin’wana kumbe edorobeni lerikulu swi nga ku kokela mahlo hi ku olova. U fanele u kuma mpfumelelo wo dzima tende ra wena.",
     "Pitching a tent on someone's land or in a big town can easily attract unwanted attention. You must get a permit to pitch your tent."
    ],
    [
     "Ku etlela emovheni swa koteka loko u ri ni movha lowukulu wo tanihi vheni, SUV, Sedan kumbe Station Wagon lowu nga ni switulu leswi etlerisiwaka. Ku vhakela ndhawu leyi ku nga hlanganisiwa na riendzo ra xikepe ra kuya eka tiva.",
     "Sleeping in the car is possible if you have a big car such as a van, SUV, sedan or station wagon with seats that lie flat. A visit to the place can be combined with a boat trip to the lake."
    ],
    [
     "A swi tolovelekanga ku vona mindyangu leyi nga ni vana, kambe tihositela tin’wana ta yi pfumelela mindyangu ku tshama eka makamara ya le tlhelo. Vaendzi va tsundzuxiwa ku tshama va veke tihlo eka maxelo yo biha ya le ndhawini ya ka vona hikuva ma nga sivela maendzo.",
     "Families with children are a rare sight, but some hostels allow families to stay in private rooms. Travellers are advised to keep an eye on bad weather in their area because it can stop trips."
    ]
   ],
   "qs": [
    {
     "q": "What can easily attract unwanted attention?",
     "a": [
      "Pitching a tent in a big town",
      "pitching a tent"
     ]
    },
    {
     "q": "When is sleeping in the car possible?",
     "a": [
      "If you have a big car",
      "with a big car"
     ]
    },
    {
     "q": "Why should travellers watch the weather?",
     "a": [
      "Bad weather can stop trips",
      "it can stop trips"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a trip: where you will sleep, what you need and what you will visit.",
   "sub": "A good answer uses at least two ku- verbs as subjects (ku dzima tende, ku etlela emovheni) and names a permit or a place.",
   "use": [
    "mpfumelelo",
    "emovheni",
    "tiva"
   ],
   "model": [
    "Ndzi rhandza ku tiphina ehandle. Ku dzima tende swa tsakisa, kambe u fanele u kuma mpfumelelo. Ku etlela emovheni swa koteka loko u ri ni movha lowukulu. Ku vhakela ndhawu leyi ku nga hlanganisiwa na riendzo ra xikepe ra kuya eka tiva.",
    "The model makes each activity the subject with ku and adds what is possible or needed."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Eku sunguleni … kutani: telling events in order",
  "goal": "Narrate past events in sequence with first, then, until and eventually.",
  "can": [
   "Open a story with eku sunguleni (at first)",
   "Move it on with kutani (then) and naswona (and also)",
   "Close it with ku fikela (until), hi hetelele (eventually) and endzhaku ka (after)"
  ],
  "words": [
   [
    "eku sunguleni",
    "at first, at the beginning",
    "phrase"
   ],
   [
    "endzhaku ka",
    "after",
    "prep"
   ],
   [
    "hetelele",
    "eventually, in the end (hi hetelele)",
    "adv"
   ],
   [
    "ku fikela",
    "until",
    "prep"
   ],
   [
    "naswona",
    "and also",
    "conj"
   ],
   [
    "hlangane",
    "joined, met (past)",
    "v"
   ],
   [
    "nghene",
    "entered (past)",
    "v"
   ],
   [
    "exitejini",
    "onto the stage",
    "adv"
   ],
   [
    "exibedlhela",
    "to hospital",
    "adv"
   ],
   [
    "mayikhirosikopi",
    "microscope",
    "n"
   ],
   [
    "khokho",
    "cork",
    "n"
   ],
   [
    "swikwayere",
    "squares",
    "n"
   ],
   [
    "tisele",
    "cells",
    "n"
   ],
   [
    "mutivi",
    "expert, scientist",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing a narrative",
   "summary": "Start with eku sunguleni and continue with kutani: Kutani Whirling Dervishes va nghene exitejini means “Then the Whirling Dervishes took to the stage”.",
   "body": [
    "**Eku sunguleni** (at first) opens a sequence: **Eku sunguleni u yisiwe exibedlhela** “at first he was taken to hospital”. The verb is in the past form ending in **-e**.",
    "**Kutani** (then) moves the story on: **Kutani Whirling Dervishes va nghene exitejini** “then the Whirling Dervishes took to the stage”. It can also stand after the subject: **Maroochydore kutani u hlurile Caboolture** “Maroochydore then defeated Caboolture”.",
    "**naswona** joins two events, and **ku fikela** marks the end point: **U hlangane na vona hi 1945 naswona u tshame ku fikela 1958** “he joined them in 1945 and stayed until 1958”.",
    "**hi hetelele** means “in the end, eventually”: **hi hetelele yi time ndzilo hi 11:35 nivusiku** “eventually they put out the fire by 11:35 pm”. **endzhaku ka** (after) takes a noun or a ku- verb: **Endzhaku ka ku va na ndzilo** “after the fire”, and **Malembe ya khume endzhaku** means “ten years later”."
   ],
   "ex": [
    [
     "Eku sunguleni u yisiwe exibedlhela xa James Paget eGreat Yarmouth.",
     "At first he was taken to the James Paget Hospital in Great Yarmouth."
    ],
    [
     "Kutani Whirling Dervishes va nghene exitejini.",
     "Then the Whirling Dervishes took to the stage."
    ],
    [
     "U hlangane na vona hi 1945 naswona u tshame ku fikela 1958.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "Mintlawa yo sirhelela endzilweni hi hetelele yi time ndzilo hi 11:35 nivusiku.",
     "Fire rescue crews eventually put out the fire by 11:35 pm."
    ],
    [
     "Endzhaku ka ku va na ndzilo, khokholo ri hlayisiwile ni ku sirheleriwa, ri tshama ku ri swin’wana swa leswi hlamarisaka leswi rhandziwaka ngopfu swa Bhutan.",
     "After the fire, the fortress was preserved and protected, and remains one of Bhutan's best-loved attractions."
    ],
    [
     "Malembe ya khume endzhaku, u rhangele xiyenge xa Soviet xa Apollo–Soyuz leswi a swi kombisa leswaku mphikizano wa le xibakabakeni wu herile.",
     "Ten years later, he led the Soviet part of the Apollo–Soyuz mission, which showed that the Space Race was over."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: “Then the Whirling Dervishes took to the stage.”",
     [
      "Kutani Whirling Dervishes va nghene exitejini."
     ]
    ],
    [
     "Say in Xitsonga: “He joined them in 1945 and stayed until 1958.”",
     [
      "U hlangane na vona hi 1945 naswona u tshame ku fikela 1958."
     ]
    ],
    [
     "Say in Xitsonga: “At first he was taken to the James Paget Hospital in Great Yarmouth.”",
     [
      "Eku sunguleni u yisiwe exibedlhela xa James Paget eGreat Yarmouth."
     ]
    ],
    [
     "Say in Xitsonga: “Fire rescue crews eventually put out the fire by 11:35 pm.”",
     [
      "Mintlawa yo sirhelela endzilweni hi hetelele yi time ndzilo hi 11:35 nivusiku."
     ]
    ],
    [
     "Say in Xitsonga: after the fire",
     [
      "Endzhaku ka ku va na ndzilo"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The show last night",
   "lines": [
    [
     "A",
     "Ku njhani? U yile edorobeni tolo?",
     "How are you? Did you go to town yesterday?"
    ],
    [
     "B",
     "Ina, ndzi yile edorobeni tolo.",
     "Yes, I went to town yesterday."
    ],
    [
     "A",
     "Ku endleke yini?",
     "What happened?"
    ],
    [
     "B",
     "Nongonoko wu sungule hi 8:30 nivusiku.",
     "The programme started at 8:30 pm."
    ],
    [
     "A",
     "Endzhaku ka sweswo?",
     "After that?"
    ],
    [
     "B",
     "Kutani Whirling Dervishes va nghene exitejini.",
     "Then the Whirling Dervishes took to the stage."
    ],
    [
     "A",
     "Naswona hi hetelele?",
     "And in the end?"
    ],
    [
     "B",
     "Hi hetelele hi tlhele ekaya.",
     "In the end we went back home."
    ]
   ],
   "qs": [
    {
     "q": "When did the programme start?",
     "a": [
      "At 8:30 pm",
      "8:30 in the evening"
     ]
    },
    {
     "q": "Who took to the stage?",
     "a": [
      "The Whirling Dervishes",
      "Whirling Dervishes"
     ]
    },
    {
     "q": "What did they do in the end?",
     "a": [
      "They went back home",
      "went home"
     ]
    }
   ]
  },
  "text": {
   "title": "Robert Hooke and the cell",
   "kind": "Story",
   "paras": [
    [
     "Robert Hooke, mutivi a dyondzo ya bayoloji wale Ngilandhi, u vone swikwayere switsongo eka khokho hi mayikhirosikopi. A swi vonaka onge i makamara.",
     "Robert Hooke, a biologist from England, saw small squares in cork with a microscope. They looked like rooms."
    ],
    [
     "A a ri munhu wo sungula ku vona tisele leti feke. Sele ri huma eka rito ra Xintariyani cella leri vulaka kamara leri tsongo.",
     "He was the first person to see dead cells. Cell comes from the Latin word cella, which means small room."
    ],
    [
     "Hikwalaho, ti vitaniwa tisele. Namuntlha vanhu vo tala va dyondza hi tisele exikolweni.",
     "So they are called cells. Today many people learn about cells at school."
    ]
   ],
   "qs": [
    {
     "q": "What did Hooke look at with a microscope?",
     "a": [
      "Cork",
      "cork"
     ]
    },
    {
     "q": "What did the squares look like?",
     "a": [
      "Rooms",
      "rooms"
     ]
    },
    {
     "q": "What does the Latin word cella mean?",
     "a": [
      "Small room",
      "a small room"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "U vule leswaku: reporting what people said",
  "goal": "Report what someone said, using vule leswaku, te and byele.",
  "can": [
   "Report a statement with u vule leswaku …",
   "Quote directly with u te, “…” or “…,” u vule tano",
   "Report what someone told a person with u byele X leswaku …"
  ],
  "words": [
   [
    "vule",
    "said (past of vula)",
    "v"
   ],
   [
    "te",
    "said (introduces a quote)",
    "v"
   ],
   [
    "byele",
    "told (past)",
    "v"
   ],
   [
    "tano",
    "so, thus",
    "adv"
   ],
   [
    "maphorisa",
    "police",
    "n"
   ],
   [
    "muavanyisi",
    "judge",
    "n"
   ],
   [
    "ejele",
    "to jail",
    "adv"
   ],
   [
    "hlamarile",
    "were shocked",
    "v"
   ],
   [
    "mana",
    "mother",
    "n"
   ],
   [
    "ntsumbu",
    "body (dead)",
    "n"
   ],
   [
    "khomeriwe",
    "was convicted",
    "v"
   ],
   [
    "vululami",
    "justice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech: vule leswaku, te, byele",
   "summary": "Report a statement with vule leswaku: Maphorisa ma vule leswaku … means “The police said that …”.",
   "body": [
    "The commonest frame is **subject + vule leswaku + statement**: **Maphorisa ma vule leswaku ntsumbu a wu languteka wu ve kwalaho kwalomu ka siku** “the police said that the body seemed to have been there for about a day”.",
    "For a direct quotation, use **te** before the quote, **u te Xiyimo xa Sola yi rhendzeleka hi Dyambu** “he said the Solar System moves around the Sun”, or put the quote first and close with **u vule tano** “she said so”: **“Hinkwerhu a hi hlamarile,” mana wa yena u vule tano**.",
    "To say whom someone spoke to, use **byele** (told) + person + **leswaku**: **Muavanyisi u byele Blake leswaku … u ta ya ejele** “the judge told Blake that … he was going to jail”. Note that the reported part keeps **u ta** (will) here; the English gloss shifts it to “was going to”.",
    "**U ri** can also follow a statement like English “he said”: **U ri, u endle bele ra le nyangweni ra WiFi** “he built a WiFi doorbell, he said”."
   ],
   "ex": [
    [
     "Maphorisa ma vule leswaku ntsumbu a wu languteka wu ve kwalaho kwalomu ka siku.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "\"Hinkwerhu a hi hlamarile,\" mana wa yena u vule tano.",
     "“We were all simply in shock,” the mother said."
    ],
    [
     "Eka magidi ya malembe lama hundzeke, nuna wun’wana loyi a vitaniwaka Aristarchus u te Xiyimo xa Sola yi rhendzeleka hi Dyambu.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "Muavanyisi u byele Blake leswaku “swi tikomba swi nga kanakanisi” leswaku u ta ya ejele.",
     "The judge told Blake it was “almost inevitable” that he was going to jail."
    ],
    [
     "U ri, u endle bele ra le nyangweni ra WiFi.",
     "He built a WiFi doorbell, he said."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: “Police said that the body appeared to have been there for about a day.”",
     [
      "Maphorisa ma vule leswaku ntsumbu a wu languteka wu ve kwalaho kwalomu ka siku."
     ]
    ],
    [
     "Say in Xitsonga: “He built a WiFi doorbell, he said.”",
     [
      "U ri, u endle bele ra le nyangweni ra WiFi."
     ]
    ],
    [
     "Say in Xitsonga: “The judge told Blake it was ‘almost inevitable’ that he was going to jail.”",
     [
      "Muavanyisi u byele Blake leswaku “swi tikomba swi nga kanakanisi” leswaku u ta ya ejele."
     ]
    ],
    [
     "Say in Xitsonga: the police said that",
     [
      "Maphorisa ma vule leswaku"
     ]
    ],
    [
     "Say in Xitsonga: he will go to jail",
     [
      "u ta ya ejele"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did the judge say?",
   "lines": [
    [
     "A",
     "Ku endleke yini eka Blake?",
     "What happened to Blake?"
    ],
    [
     "B",
     "Blake na yena a khomeriwe ku ringeta ku onha ndlela ya vululami.",
     "Blake was also convicted of attempting to pervert the course of justice."
    ],
    [
     "A",
     "Muavanyisi u vule yini?",
     "What did the judge say?"
    ],
    [
     "B",
     "Muavanyisi u byele Blake leswaku “swi tikomba swi nga kanakanisi” leswaku u ta ya ejele.",
     "The judge told Blake it was “almost inevitable” that he was going to jail."
    ],
    [
     "A",
     "Hi swona? A ndzi swi tivi.",
     "Really? I didn't know."
    ],
    [
     "B",
     "Ina, u ta ya ejele.",
     "Yes, he will go to jail."
    ]
   ],
   "qs": [
    {
     "q": "What was Blake convicted of?",
     "a": [
      "Attempting to pervert the course of justice",
      "perverting the course of justice"
     ]
    },
    {
     "q": "Who spoke to Blake?",
     "a": [
      "The judge",
      "the judge"
     ]
    },
    {
     "q": "Where will Blake go?",
     "a": [
      "To jail",
      "jail"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Report a conversation you had with a family member: what they said, what they told someone else and how people reacted.",
   "sub": "A good answer uses u vule leswaku, one direct quote with u te, and u byele … leswaku.",
   "use": [
    "vule",
    "byele",
    "mana"
   ],
   "model": [
    "Tolo ndzi vulavule na makwerhu. U vule leswaku u ta ya edorobeni mundzuku. U te, “Ndzi ta ya mundzuku.” Mana wa mina u byele makwerhu leswaku u fanele ku famba kahle. Hinkwerhu a hi hlamarile.",
    "The model mixes reported and direct speech and names who told whom."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ku fika sweswi: results so far",
  "goal": "Say what has happened so far and what someone is already used to.",
  "can": [
   "Report results with -ile forms: va ponisiwile, va lovile",
   "Say “so far” with ku fika sweswi or ku fikela sweswi",
   "Say “already” with ana se"
  ],
  "words": [
   [
    "ku fika sweswi",
    "so far, up to now",
    "phrase"
   ],
   [
    "ku fikela sweswi",
    "up until now",
    "phrase"
   ],
   [
    "ana se",
    "already",
    "adv"
   ],
   [
    "ponisiwile",
    "have been rescued",
    "v"
   ],
   [
    "lovile",
    "have died",
    "v"
   ],
   [
    "toloverile",
    "be used to, familiar with",
    "v"
   ],
   [
    "hisiwile",
    "has been set alight",
    "v"
   ],
   [
    "yimisiwile",
    "have been set up",
    "v"
   ],
   [
    "hasahasa",
    "riot",
    "n"
   ],
   [
    "rivoni",
    "light",
    "n"
   ],
   [
    "tsevu",
    "six",
    "n"
   ],
   [
    "matshalatshala",
    "efforts",
    "n"
   ],
   [
    "kavanyete",
    "hampered",
    "v"
   ]
  ],
  "grammar": {
   "title": "Results and “so far”: -ile, ku fika sweswi, ana se",
   "summary": "The -ile form reports a result: va ponisiwile means “they have been rescued”.",
   "body": [
    "In these news sentences the verb ending **-ile** is translated with English “has/have been”: **va ponisiwile** “they have been rescued”, **va lovile** “they have died”, **ri hisiwile** “it has been set alight”.",
    "**ku fika sweswi** (so far, up to now) frames a running total: **ku fika sweswi tsevu va lovile** “so far six have died”. **ku fikela sweswi** works the same way: **ku fikela sweswi, ku hava swidzidzirisi …** “up until now there are no drugs …”.",
    "**ana se** means “already” and goes before the verb: **ana se u swi toloverile ku chayela movha wa wena** “you are already used to driving your car”. Here **toloverile** also has the -ile ending: a state that has been reached.",
    "Compare the plain past in **-e**: **swiyimo swo biha swa maxelo swi kavanyete matshalatshala** “bad weather conditions have been hampering the efforts”. The -e form tells what happened; the -ile forms above stress the state that results."
   ],
   "ex": [
    [
     "Vanhu vo hlayanyana lava tlhakisiweke va ponisiwile naswona ku fika sweswi tsevu va lovile.",
     "Several hostages have been rescued and so far at least six have been confirmed dead."
    ],
    [
     "Khotso ra le Iraq ku nga Abu Ghraib ri hisiwile hi ndzilo hi nkarhi wa hasahasa.",
     "Iraq's Abu Ghraib prison has been set alight during a riot."
    ],
    [
     "Tiphuphu timbirhi ta rivoni ti yimisiwile ti languta etilweni nivusiku.",
     "Two beams of light have been set up to point at the sky overnight."
    ],
    [
     "Ku engetela eku fayeni ayisi, swiyimo swo biha swa maxelo swi kavanyete matshalatshala yo nyika mpfuno wo ponisa.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Hambileswi ntlhavelo wa nsawutiso wun’we wa ndzingeto wu tikombaka wu swi kota ku hunguta mafu lama vangiwaka hi Ebola, ku fikela sweswi, ku hava swidzidzirisi leswi swi koteke kahle ku tshungula ntluleto lowu nga kona.",
     "While one experimental vaccine appears able to reduce Ebola deaths, up until now no drugs have been clearly shown to treat existing infection."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: “Several hostages have been rescued and so far at least six have been confirmed dead.”",
     [
      "Vanhu vo hlayanyana lava tlhakisiweke va ponisiwile naswona ku fika sweswi tsevu va lovile."
     ]
    ],
    [
     "Say in Xitsonga: “Iraq's Abu Ghraib prison has been set alight during a riot.”",
     [
      "Khotso ra le Iraq ku nga Abu Ghraib ri hisiwile hi ndzilo hi nkarhi wa hasahasa."
     ]
    ],
    [
     "Say in Xitsonga: “Two beams of light have been set up to point at the sky overnight.”",
     [
      "Tiphuphu timbirhi ta rivoni ti yimisiwile ti languta etilweni nivusiku."
     ]
    ],
    [
     "Say in Xitsonga: so far six have died",
     [
      "ku fika sweswi tsevu va lovile"
     ]
    ],
    [
     "Say in Xitsonga: you are already used to it",
     [
      "ana se u swi toloverile"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A new car",
   "lines": [
    [
     "A",
     "Ana se u swi toloverile ku chayela movha wa wena?",
     "Are you already used to driving your car?"
    ],
    [
     "B",
     "Ina, ana se ndzi swi toloverile.",
     "Yes, I'm already used to it."
    ],
    [
     "A",
     "Ku fika sweswi u yile edorobeni?",
     "So far, have you been to town?"
    ],
    [
     "B",
     "Ina, ndzi yile edorobeni tolo.",
     "Yes, I went to town yesterday."
    ],
    [
     "A",
     "Maxelo a ma ri njhani?",
     "What was the weather like?"
    ],
    [
     "B",
     "Swiyimo swo biha swa maxelo swi kavanyete riendzo ra mina.",
     "Bad weather conditions hampered my trip."
    ]
   ],
   "qs": [
    {
     "q": "Is B used to driving the car yet?",
     "a": [
      "Yes",
      "yes, already"
     ]
    },
    {
     "q": "When did B go to town?",
     "a": [
      "Yesterday",
      "yesterday"
     ]
    },
    {
     "q": "What hampered B's trip?",
     "a": [
      "Bad weather",
      "bad weather conditions"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Hakanyingi, minkarhi hinkwayo: habits and frequency",
  "goal": "Say how often things happen: often, always, sometimes, every year, normally.",
  "can": [
   "Say “often” with hakanyingi and “normally” with hi ntolovelo",
   "Say “always / every time” with minkarhi hinkwayo and “sometimes” with nkarhi wun’wana",
   "Say “every year” with lembe ni lembe"
  ],
  "words": [
   [
    "minkarhi hinkwayo",
    "always, every time",
    "phrase"
   ],
   [
    "nkarhi wun’wana",
    "sometimes",
    "phrase"
   ],
   [
    "lembe ni lembe",
    "every year",
    "phrase"
   ],
   [
    "hi ntolovelo",
    "normally, usually",
    "phrase"
   ],
   [
    "vusiku ni nhlikanhi",
    "night and day",
    "phrase"
   ],
   [
    "tinhlampfi",
    "fish (plural)",
    "n"
   ],
   [
    "chefu",
    "poison, toxin",
    "n"
   ],
   [
    "khumbeka",
    "be moved, touched",
    "v"
   ],
   [
    "titoloveta",
    "to practise, rehearse",
    "v"
   ],
   [
    "tshinela",
    "to come close",
    "v"
   ],
   [
    "vaviseka",
    "to get hurt",
    "v"
   ],
   [
    "madzolonga",
    "violence",
    "n"
   ]
  ],
  "grammar": {
   "title": "Frequency words",
   "summary": "Hakanyingi means “often”: Hakanyingi tinhlampfi ta fa … means “Fish often die …”.",
   "body": [
    "**Hakanyingi** (often) usually opens the sentence: **Hakanyingi tinhlampfi ta fa hikwalaho ka ku tala ka chefu ematini** “fish often die because of the high level of toxin in the water”.",
    "**minkarhi hinkwayo** (always, every time) follows the verb phrase: **Mbilu ya mina a yi khumbeka ngopfu minkarhi hinkwayo** “my heart was deeply moved every time”.",
    "**nkarhi wun’wana** (sometimes) can sit inside a relative clause: **Switereko leswi nkarhi wun’wana swi vaka ni madzolonga** “the protests, which were sometimes violent”.",
    "**lembe ni lembe** (every year) and **hi ntolovelo** (normally) frame a regular pattern: **Lembe ni lembe vanhu vo tala va vaviseka** “every year many people get hurt”; **Swiendlakalo leswi hi ntolovelo swi teka …** “these events normally last …”. **vusiku ni nhlikanhi** means “night and day”."
   ],
   "ex": [
    [
     "Hakanyingi tinhlampfi ta fa hikwalaho ka ku tala ka chefu ematini.",
     "Fish often die because of the high concentration of the toxin in the water."
    ],
    [
     "Mbilu ya mina a yi khumbeka ngopfu minkarhi hinkwayo hi titoloveta leswi.",
     "My heart was deeply moved every time we rehearsed this."
    ],
    [
     "Lembe ni lembe vanhu vo tala va vaviseka hikuva va tshinela ngopfu ekusuhi ni swiharhi. Swiharhi leswi i swikulu, swa kariha naswona swi nga vanga nghozi, kutani u nga swi tshineleli ngopfu.",
     "Each year many visitors are hurt because they come too close to the animals. These animals are large, wild and potentially dangerous, so do not go too close to them."
    ],
    [
     "Sweswi wu tirha tanihi plaza, naswona ku tshama ku ri bizi vusiku ni nhlikanhi.",
     "It now works as the central plaza, and it is always busy, night and day."
    ],
    [
     "Swiendlakalo leswi hi ntolovelo swi teka nkarhi lowu nga exikarhi ka tin’hweti tinharhu ni ta tsevu naswona swi khomiwa etindhawini leti nga ehansi ka 50 wa tihekitara.",
     "These events normally last between three and six months, and are held on sites no smaller than 50 hectares."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: “Fish often die because of the high concentration of the toxin in the water.”",
     [
      "Hakanyingi tinhlampfi ta fa hikwalaho ka ku tala ka chefu ematini."
     ]
    ],
    [
     "Say in Xitsonga: “My heart was deeply moved every time we rehearsed this.”",
     [
      "Mbilu ya mina a yi khumbeka ngopfu minkarhi hinkwayo hi titoloveta leswi."
     ]
    ],
    [
     "Say in Xitsonga: “It now works as the central plaza, and it is always busy, night and day.”",
     [
      "Sweswi wu tirha tanihi plaza, naswona ku tshama ku ri bizi vusiku ni nhlikanhi."
     ]
    ],
    [
     "Say in Xitsonga: every year",
     [
      "lembe ni lembe"
     ]
    ],
    [
     "Say in Xitsonga: sometimes",
     [
      "nkarhi wun’wana"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Evenings and holidays",
   "lines": [
    [
     "A",
     "Hakanyingi u endla yini nivusiku?",
     "What do you often do in the evening?"
    ],
    [
     "B",
     "Nkarhi wun’wana ndzi languta TV.",
     "Sometimes I watch TV."
    ],
    [
     "A",
     "Minkarhi hinkwayo?",
     "Every time?"
    ],
    [
     "B",
     "A hi minkarhi hinkwayo. Hi ntolovelo ndzi dyondza.",
     "Not always. Normally I study."
    ],
    [
     "A",
     "Lembe ni lembe ndzi endzela tiko rin’wana.",
     "Every year I visit another country."
    ],
    [
     "B",
     "Swa tsakisa swinene!",
     "That's very interesting!"
    ]
   ],
   "qs": [
    {
     "q": "What does B sometimes do in the evening?",
     "a": [
      "Watches TV",
      "watch TV"
     ]
    },
    {
     "q": "What does B normally do?",
     "a": [
      "Studies",
      "study"
     ]
    },
    {
     "q": "How often does A visit another country?",
     "a": [
      "Every year",
      "once a year"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Swi nga endleka: deduction and speculation",
  "goal": "Speculate about what is possible, likely or certain from the evidence.",
  "can": [
   "Say “it is possible that” with swi nga endleka leswaku",
   "Say “it is likely that” with swi nga ha endleka leswaku",
   "Say “there is no doubt that” with a swi kanakanisi leswaku"
  ],
  "words": [
   [
    "swi nga endleka",
    "it may be, it is possible",
    "phrase"
   ],
   [
    "swi nga ha endleka",
    "it is likely",
    "phrase"
   ],
   [
    "a swi kanakanisi",
    "there is no doubt",
    "phrase"
   ],
   [
    "mabako",
    "caves",
    "n"
   ],
   [
    "tingana",
    "shyness",
    "n"
   ],
   [
    "kariha",
    "to be fierce, aggressive",
    "v"
   ],
   [
    "vuvabyi",
    "disease",
    "n"
   ],
   [
    "ku hlota",
    "hunting",
    "v"
   ],
   [
    "ninhlikanhi",
    "by day",
    "adv"
   ],
   [
    "mfungho",
    "label, sign",
    "n"
   ],
   [
    "rivalekiki",
    "forgotten (lowu nga rivalekiki: unforgettable)",
    "v"
   ],
   [
    "tshineleli",
    "go close to (negative command form)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Degrees of likelihood: swi nga endleka, swi nga ha endleka, a swi kanakanisi",
   "summary": "Swi nga endleka leswaku … means “it is possible that …”, as in swi nga endleka leswaku vuvabyi byi te ni vanhu …",
   "body": [
    "**swi nga endleka leswaku** + clause states a possibility drawn from evidence: **Danielle Lantagne … u vule leswaku swi nga endleka leswaku vuvabyi byi te ni vanhu va ku tisa ku rhula** “the outbreak was likely caused by the peacekeepers”.",
    "Without **leswaku**, **swi nga endleka** can be followed by a subject and a **ri / ku ri** phrase: **Swi nga endleka swiharhi swi ri na tingana kumbe swi kariha** “wild animals might be shy or aggressive”; **swi nga endleka ku ri mabako** “they may be caves”.",
    "Adding **ha** makes the guess more confident: **swi nga ha endleka leswaku leswi nga tsariwa swi nghenisiwile tanihi mfungho ntsena** “it is likely that the notation was added simply as a label”.",
    "At the certain end, **a swi kanakanisi leswaku** means “there is no doubt that, surely”: **a swi kanakanisi leswaku ana se u swi toloverile ku chayela movha wa wena** “you are surely already used to driving your car”."
   ],
   "ex": [
    [
     "Danielle Lantagne, mutivi wa mavabyi wa le UN, u vule leswaku swi nga endleka leswaku vuvabyi byi te ni vanhu va ku tisa ku rhula.",
     "Danielle Lantagne, a UN expert on the disease, said the outbreak was likely brought by the peacekeepers."
    ],
    [
     "Hikwalaho, swi nga ha endleka leswaku leswi nga tsariwa swi nghenisiwile tanihi mfungho ntsena.",
     "So it is likely that the notation was added simply as a label."
    ],
    [
     "Swifaniso swa infrared swi kombisa leswaku ku cincacinca ka maxelo ku suka nivusiku ku ya ninhlikanhi ku kombisa leswaku swi nga endleka ku ri mabako.",
     "Infrared images show that the temperature changes from night to day suggest they are likely caves."
    ],
    [
     "Ku hlota swiharhi swi nga endleka ku ri swona leswi kokaka vapfhumba vo tala eAfrika naswona i nchumu lowu nga rivalekiki eka vona.",
     "Safaris may well be what draws most tourists to Africa, and they are unforgettable for them."
    ],
    [
     "Ku hambana ni timovha letikulu, a swi kanakanisi leswaku ana se u swi toloverile ku chayela movha wa wena naswona wa wu tivela.",
     "Unlike larger vehicles, you are surely already used to driving your own car and know it well."
    ],
    [
     "Swi nga endleka swiharhi swi ri na tingana kumbe swi kariha. Swi nga endleka maxelo ma titimela, ku hisa kumbe maxelo ma nga ri kahle hi ndlela yo karhi.",
     "Wild animals might be shy or aggressive. The weather might be cold, hot or otherwise bad."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: “So it is likely that the notation was added simply as a label.”",
     [
      "Hikwalaho, swi nga ha endleka leswaku leswi nga tsariwa swi nghenisiwile tanihi mfungho ntsena."
     ]
    ],
    [
     "Say in Xitsonga: “Wild animals might be shy or aggressive. The weather might be cold, hot or otherwise bad.”",
     [
      "Swi nga endleka swiharhi swi ri na tingana kumbe swi kariha. Swi nga endleka maxelo ma titimela, ku hisa kumbe maxelo ma nga ri kahle hi ndlela yo karhi."
     ]
    ],
    [
     "Say in Xitsonga: “Danielle Lantagne, a UN expert on the disease, said the outbreak was likely brought by the peacekeepers.”",
     [
      "Danielle Lantagne, mutivi wa mavabyi wa le UN, u vule leswaku swi nga endleka leswaku vuvabyi byi te ni vanhu va ku tisa ku rhula."
     ]
    ],
    [
     "Say in Xitsonga: there is no doubt",
     [
      "a swi kanakanisi"
     ]
    ],
    [
     "Say in Xitsonga: they may be caves",
     [
      "swi nga endleka ku ri mabako"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a safari",
   "lines": [
    [
     "A",
     "Ku hlota swiharhi swi nga endleka ku ri swona leswi kokaka vapfhumba vo tala eAfrika.",
     "Safaris may well be what draws most tourists to Africa."
    ],
    [
     "B",
     "Ina, a swi kanakanisi.",
     "Yes, no doubt."
    ],
    [
     "A",
     "Swiharhi swi ta va na tingana?",
     "Will the animals be shy?"
    ],
    [
     "B",
     "Swi nga endleka swiharhi swi ri na tingana kumbe swi kariha.",
     "The animals might be shy or aggressive."
    ],
    [
     "A",
     "Kutani hi fanele ku endla yini?",
     "So what must we do?"
    ],
    [
     "B",
     "U nga swi tshineleli ngopfu.",
     "Don't go too close to them."
    ],
    [
     "A",
     "Inkomu, ndzi ta tsundzuka.",
     "Thanks, I will remember."
    ]
   ],
   "qs": [
    {
     "q": "What draws many tourists to Africa, according to A?",
     "a": [
      "Safaris",
      "hunting or viewing animals"
     ]
    },
    {
     "q": "How might the animals behave?",
     "a": [
      "Shy or aggressive",
      "they might be shy or aggressive"
     ]
    },
    {
     "q": "What is B's advice?",
     "a": [
      "Don't go too close",
      "keep your distance"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph speculating about a trip you might take: what the weather and animals might be like and what is certain.",
   "sub": "A good answer uses swi nga endleka, swi nga ha endleka and a swi kanakanisi for different degrees of certainty.",
   "use": [
    "a swi kanakanisi",
    "tingana",
    "mabako"
   ],
   "model": [
    "Swi nga endleka leswaku maxelo ma titimela mundzuku. A swi kanakanisi leswaku vapfhumba vo tala va ta endzela ndhawu leyi. Swi nga ha endleka leswaku swiharhi swi ri na tingana. Hikwalaho, u nga swi tshineleli ngopfu. Swi nga endleka ku ri mabako laha.",
    "The model moves from possible to likely to certain and gives advice that follows."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ku andza ka vanhu: nouns made from verbs",
  "goal": "Read and use abstract nouns built from verbs with ku … ka and with vu-.",
  "can": [
   "Use ku + verb + ka + noun for “the X-ing of”: ku andza ka vanhu",
   "Recognise vu- abstract nouns: vurhangeri, vuxaka, vutshunguri",
   "Follow a factual article on winter travel"
  ],
  "words": [
   [
    "ku andza",
    "growth, increase",
    "n"
   ],
   [
    "ku lunghisiwa",
    "reform, being put right",
    "n"
   ],
   [
    "ku lehisa mbilu",
    "patience",
    "phrase"
   ],
   [
    "vurhangeri",
    "leadership",
    "n"
   ],
   [
    "vuxaka",
    "relations",
    "n"
   ],
   [
    "vutshunguri",
    "medicine",
    "n"
   ],
   [
    "nhluvuko",
    "development",
    "n"
   ],
   [
    "ikhonomi",
    "economy",
    "n"
   ],
   [
    "mahanyelo",
    "way of life",
    "n"
   ],
   [
    "xivangelo",
    "cause",
    "n"
   ],
   [
    "tingozi",
    "accidents",
    "n"
   ],
   [
    "xixika",
    "winter",
    "n"
   ],
   [
    "gamboko",
    "snow",
    "n"
   ],
   [
    "ayisi",
    "ice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: ku … ka and vu- nouns",
   "summary": "Ku + verb + ka + noun means “the X-ing of”: ku andza ka vanhu means “the growth of the population”.",
   "body": [
    "A ku- verb becomes a noun, and **ka** links what it applies to: **ku andza ka vanhu** “the growth of the population”, **ku lunghisiwa ka ikhonomi** “the reform of the economy”. Words that agree with it use **ku / ko**: **Ku lunghisiwa ka ikhonomi ko sungula ku endliwe …** “the first economic reforms were made …”.",
    "The same pattern names events: **Ku tseka tseka ka misava ku ve kona eMariana** “the shaking of the earth (the earthquake) took place in Mariana”.",
    "Two ku- nouns can be joined with **ni**: **ku lehisa mbilu ni ku twisisa i swa nkoka** “patience and understanding are important”. The phrase acts as one subject.",
    "Many abstract nouns begin with **vu-**: **vurhangeri** (leadership), **vuxaka** (relations), **vutshunguri** (medicine). Their possessive is **bya**: **ehansi ka vurhangeri bya Deng Xiaoping** “under the leadership of Deng Xiaoping”."
   ],
   "ex": [
    [
     "Ku lunghisiwa ka ikhonomi ko sungula ku endliwe ehansi ka vurhangeri bya Deng Xiaoping.",
     "The first economic reforms were made under the leadership of Deng Xiaoping."
    ],
    [
     "Swi le rivaleni leswaku misava yi cincile hikwalaho ka leswi vanhu va antswiseke sayense na thekinoloji, naswona swiphiqo swi ye switala hikwalaho ka ku andza ka vanhu na mahanyelo ya vulovolovo ya vanhu.",
     "It is obvious that the world has changed because people have advanced science and technology, and problems have grown because of overpopulation and people's extravagant way of life."
    ],
    [
     "Nhlaselo wu tsanise swinene vuxaka exikarhi ka India na Pakistan.",
     "The attack put a huge strain on relations between India and Pakistan."
    ],
    [
     "Xiyimo xa vusocha xa mfumo wa Roma xi pfunile eku endliweni ka nhluvuko eka swa vutshunguri.",
     "The military nature of the Roman empire helped in the development of medical advances."
    ],
    [
     "Vanhu a va nge swi tivi leswaku ku lehisa mbilu ni ku twisisa i swa nkoka eka vafambi lava vuyelaka ekaya.",
     "People may not realise that patience and understanding are also important for travellers returning home."
    ]
   ],
   "drills": [
    [
     "Say in Xitsonga: “The first economic reforms were made under the leadership of Deng Xiaoping.”",
     [
      "Ku lunghisiwa ka ikhonomi ko sungula ku endliwe ehansi ka vurhangeri bya Deng Xiaoping."
     ]
    ],
    [
     "Say in Xitsonga: “The attack put a huge strain on relations between India and Pakistan.”",
     [
      "Nhlaselo wu tsanise swinene vuxaka exikarhi ka India na Pakistan."
     ]
    ],
    [
     "Say in Xitsonga: “The military nature of the Roman empire helped in the development of medical advances.”",
     [
      "Xiyimo xa vusocha xa mfumo wa Roma xi pfunile eku endliweni ka nhluvuko eka swa vutshunguri."
     ]
    ],
    [
     "Say in Xitsonga: the growth of the population",
     [
      "ku andza ka vanhu"
     ]
    ],
    [
     "Say in Xitsonga: patience and understanding",
     [
      "ku lehisa mbilu ni ku twisisa"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A changing world",
   "lines": [
    [
     "A",
     "Swi le rivaleni leswaku misava yi cincile.",
     "It is obvious that the world has changed."
    ],
    [
     "B",
     "Ina, hikwalaho ka leswi vanhu va antswiseke sayense na thekinoloji.",
     "Yes, because people have advanced science and technology."
    ],
    [
     "A",
     "Kambe swiphiqo swi ye switala hikwalaho ka ku andza ka vanhu.",
     "But problems have grown because of the growth of the population."
    ],
    [
     "B",
     "Naswona hikwalaho ka mahanyelo ya vulovolovo ya vanhu.",
     "And because of people's extravagant way of life."
    ],
    [
     "A",
     "Ku lehisa mbilu ni ku twisisa i swa nkoka.",
     "Patience and understanding are important."
    ],
    [
     "B",
     "I ntiyiso.",
     "That is true."
    ]
   ],
   "qs": [
    {
     "q": "Why has the world changed, according to B?",
     "a": [
      "Because people advanced science and technology",
      "science and technology"
     ]
    },
    {
     "q": "What two causes of problems are mentioned?",
     "a": [
      "Population growth and extravagant lifestyles",
      "overpopulation and lifestyle"
     ]
    },
    {
     "q": "What does A say is important?",
     "a": [
      "Patience and understanding",
      "patience"
     ]
    }
   ]
  },
  "text": {
   "title": "Travelling in winter",
   "kind": "Article",
   "paras": [
    [
     "Xivangelo nkulu xa tingozi hi xixika i mapatu lama rhetaka, ti phayivimente (tindlela ta le tlhelo) na magoza. Vaendzi va tsundzuxiwa ku tshama va veke tihlo eka maxelo yo biha ya le ndhawini ya ka vona hikuva ma nga sivela maendzo.",
     "The most common cause of accidents in winter is slippery roads, pavements (sidewalks) and steps. Travellers are advised to keep an eye on bad weather in their area because it can disrupt travel plans."
    ],
    [
     "Xo sungula, u fanele u va na tintanghu leti nga na solo leyi faneleke. Minkarhi yo tala tintanghu ta ximumu ta rhetisa eka gwitsi na gamboko, na tibutsu tin’wana ta xixika a ti enelanga.",
     "At a minimum, you need footwear with suitable soles. Summer shoes are usually very slippery on ice and snow, and even some winter boots are not good enough."
    ],
    [
     "Loko ku ri ni xidzedze, gamboko yitsongo leyi nga endlaka leswaku movha wu tsandzeka ku famba yi nga na hi nkarhi wutsongo swinene. Hi hala tlhelo, maxelo lama fambisanaka ni ayisi ni gamboko ma tolovelekile ematikweni yo tala, naswona timovha ta famba handle ko kavanyetiwa lembe hinkwaro.",
     "During blizzards, enough snow to get a car stuck can fall in very little time. On the other hand, icy and snowy conditions are normal in many countries, and traffic goes on mostly uninterrupted all year round."
    ]
   ],
   "qs": [
    {
     "q": "What is the most common cause of winter accidents?",
     "a": [
      "Slippery roads, pavements and steps",
      "slippery roads"
     ]
    },
    {
     "q": "What kind of shoes does the article warn about?",
     "a": [
      "Summer shoes",
      "summer shoes on ice and snow"
     ]
    },
    {
     "q": "Is snowy weather always a problem for traffic?",
     "a": [
      "No, in many countries traffic goes on all year",
      "no"
     ]
    }
   ]
  }
 }
]);
