import { advBlock } from './_adv.js';

// Esperanto B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EO = advBlock('eo', 52, [
 {
  "level": "A1",
  "title": "Saying no: ne, neniu and neniam",
  "goal": "Deny a statement with ne and say no one and never with neniu and neniam.",
  "can": [
   "Say Mi ne liberas and Ni ne estas frenezaj with ne before the word it negates",
   "Say Neniu sciis tion for no one",
   "Say Mi neniam gajnas and Neniam forgesu tion for never"
  ],
  "words": [
   [
    "neniu",
    "no one",
    "pron"
   ],
   [
    "neniam",
    "never",
    "adv"
   ],
   [
    "frenezaj",
    "mad (plural)",
    "adj"
   ],
   [
    "perdis",
    "lost",
    "v"
   ],
   [
    "vojon",
    "way, road (accusative)",
    "n"
   ],
   [
    "mortinta",
    "dead",
    "adj"
   ],
   [
    "forgesu",
    "forget (command)",
    "v"
   ],
   [
    "aŭskultis",
    "listened",
    "v"
   ],
   [
    "sciis",
    "knew",
    "v"
   ],
   [
    "gajnas",
    "wins",
    "v"
   ],
   [
    "liberas",
    "is free",
    "v"
   ],
   [
    "tion",
    "that (accusative)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Negation: ne, neniu and neniam",
   "summary": "Put ne before the word it negates: Mi ne liberas. (I'm not free.)",
   "body": [
    "**ne** stands before the word it negates, usually the verb: **Mi ne liberas.** (I'm not free.) and **Vi ne perdis la vojon.** (You're not lost.) With esti it comes before the adjective or participle: **Ni ne estas frenezaj.** and **Tomo ne estas mortinta.**",
    "**neniu** means no one and works as the subject: **Neniu sciis tion.** (No one knew it.) and **Neniu aŭskultis.** (No one listened.) The verb is not negated a second time: these sentences have no ne.",
    "**neniam** means never and goes before the verb: **Mi neniam gajnas.** (I never win.) It also strengthens a command: **Neniam forgesu tion.** (Never forget it.)"
   ],
   "ex": [
    [
     "Mi ne liberas.",
     "I'm not free."
    ],
    [
     "Ni ne estas frenezaj.",
     "We're not mad."
    ],
    [
     "Vi ne perdis la vojon.",
     "You're not lost."
    ],
    [
     "Neniu sciis tion.",
     "No one knew it."
    ],
    [
     "Mi neniam gajnas.",
     "I never win."
    ],
    [
     "Neniam forgesu tion.",
     "Never forget it."
    ]
   ],
   "drills": [
    [
     "Say in Esperanto: I'm not free.",
     [
      "Mi ne liberas."
     ]
    ],
    [
     "Say in Esperanto: We're not mad.",
     [
      "Ni ne estas frenezaj."
     ]
    ],
    [
     "Say in Esperanto: You're not lost.",
     [
      "Vi ne perdis la vojon."
     ]
    ],
    [
     "Say in Esperanto: No one knew it.",
     [
      "Neniu sciis tion."
     ]
    ],
    [
     "Say in Esperanto: I never win.",
     [
      "Mi neniam gajnas."
     ]
    ],
    [
     "Say in Esperanto: Never forget it.",
     [
      "Neniam forgesu tion."
     ]
    ]
   ],
   "mistake": [
    "Mi ne neniam gajnas.",
    "Mi neniam gajnas.",
    "neniam already carries the negation, so ne is not added."
   ]
  },
  "dialogue": {
   "title": "Are you lost?",
   "lines": [
    [
     "A",
     "Ĉu vi perdis la vojon?",
     "Are you lost?"
    ],
    [
     "B",
     "Ne, mi ne perdis la vojon.",
     "No, I'm not lost."
    ],
    [
     "A",
     "Ĉu Tom estas tie?",
     "Is Tom there?"
    ],
    [
     "B",
     "Ne, Tomo ne estas tie.",
     "No, Tom is not there."
    ],
    [
     "A",
     "Kiu sciis tion?",
     "Who knew it?"
    ],
    [
     "B",
     "Neniu sciis tion.",
     "No one knew it."
    ]
   ],
   "qs": [
    {
     "q": "Is B lost?",
     "a": [
      "No"
     ]
    },
    {
     "q": "Who knew?",
     "a": [
      "No one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write six short sentences saying what you are not, that you are not lost, that no one knew something, that you never win, and give one command with never.",
   "sub": "ne before the word negated, neniu as subject, neniam before the verb.",
   "use": [
    "neniu",
    "neniam"
   ],
   "model": [
    "Mi ne liberas. Ni ne estas frenezaj. Vi ne perdis la vojon. Neniu sciis tion. Mi neniam gajnas. Neniam forgesu tion.",
    "The model uses ne before the verb or adjective, neniu as a subject, and neniam before a verb and in a command."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal register: names Tomo and Toĉjo",
  "goal": "Tell a casual pet name from a full name and use either with the normal endings.",
  "can": [
   "Say Toĉjo ĉiam estas okupita in a casual statement",
   "Use Tomo in a polite request: Tomo, bonvolu veni ĉi tien",
   "Add -n to pet names: Toĉjo finfine trovis Manjon"
  ],
  "words": [
   [
    "Toĉjo",
    "Tom (pet form)",
    "n"
   ],
   [
    "Manjo",
    "Mary (pet form)",
    "n"
   ],
   [
    "okupita",
    "busy",
    "adj"
   ],
   [
    "amuze",
    "amusingly, fun",
    "adv"
   ],
   [
    "viziti",
    "to visit",
    "v"
   ],
   [
    "finfine",
    "finally",
    "adv"
   ],
   [
    "trovis",
    "found",
    "v"
   ],
   [
    "volis",
    "wanted",
    "v"
   ],
   [
    "skribis",
    "wrote",
    "v"
   ],
   [
    "leteron",
    "letter (accusative)",
    "n"
   ],
   [
    "hundon",
    "dog (accusative)",
    "n"
   ],
   [
    "malamas",
    "hates",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal register: pet names Toĉjo and Manjo",
   "summary": "The same person has a full name and a pet form: Tomo estas nia filo. and Toĉjo ĉiam estas okupita. (Tom is always busy.)",
   "body": [
    "The corpus gives one person two names, both glossed Tom: **Tomo estas nia filo.** and **Toĉjo ĉiam estas okupita.** **Toĉjo** is the pet form, ending in -ĉjo; the corpus also has **Manjo** for Mary, ending in -njo, as in **Tomo malamas la hundon de Manjo.**",
    "Pet names take the usual endings. The object ends in -n: **Toĉjo finfine trovis Manjon.** (Tom finally found Mary.) and **Viziti Toĉjon estis tre amuze.** After al and de there is no ending: **Mi skribis leteron al Manjo.**",
    "The corpus puts the full name in a polite request: **Tomo, bonvolu veni ĉi tien.** (Tom, could you come in here, please?), while the pet form turns up in everyday talk: **Mi faris tion, kion Toĉjo volis.**",
    "So pick the pet form for casual talk about someone close, and the full name when you ask politely."
   ],
   "ex": [
    [
     "Tomo estas nia filo.",
     "Tom is our son."
    ],
    [
     "Toĉjo ĉiam estas okupita.",
     "Tom is always busy."
    ],
    [
     "Toĉjo finfine trovis Manjon.",
     "Tom finally found Mary."
    ],
    [
     "Viziti Toĉjon estis tre amuze.",
     "Visiting Tom was a lot of fun."
    ],
    [
     "Mi skribis leteron al Manjo.",
     "I wrote Mary a letter."
    ],
    [
     "Tomo, bonvolu veni ĉi tien.",
     "Tom, could you come in here, please?"
    ]
   ],
   "drills": [
    [
     "Say with the full name: Tom is our son.",
     [
      "Tomo estas nia filo."
     ]
    ],
    [
     "Say casually, with the pet form: Tom is always busy.",
     [
      "Toĉjo ĉiam estas okupita."
     ]
    ],
    [
     "Say casually: Tom finally found Mary.",
     [
      "Toĉjo finfine trovis Manjon."
     ]
    ],
    [
     "Say casually: Visiting Tom was a lot of fun.",
     [
      "Viziti Toĉjon estis tre amuze."
     ]
    ],
    [
     "Say in Esperanto: I wrote Mary a letter.",
     [
      "Mi skribis leteron al Manjo."
     ]
    ],
    [
     "Ask politely, with the full name: Tom, could you come in here, please?",
     [
      "Tomo, bonvolu veni ĉi tien."
     ]
    ]
   ],
   "mistake": [
    "Toĉjo finfine trovis Manjo.",
    "Toĉjo finfine trovis Manjon.",
    "A pet name is a noun, so as the object it takes -n."
   ]
  },
  "dialogue": {
   "title": "Where is Toĉjo?",
   "lines": [
    [
     "A",
     "Kie estas Toĉjo?",
     "Where is Tom?"
    ],
    [
     "B",
     "Toĉjo finfine trovis Manjon.",
     "Tom finally found Mary."
    ],
    [
     "A",
     "Ĉu Toĉjo ĉiam estas okupita?",
     "Is Tom always busy?"
    ],
    [
     "B",
     "Jes, Toĉjo ĉiam estas okupita.",
     "Yes, Tom is always busy."
    ],
    [
     "A",
     "Mi skribis leteron al Manjo.",
     "I wrote Mary a letter."
    ],
    [
     "B",
     "Mi faris tion, kion Toĉjo volis.",
     "I did what Tom wanted."
    ]
   ],
   "qs": [
    {
     "q": "Who did Tom find?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "Is Tom always busy?",
     "a": [
      "Yes"
     ]
    }
   ]
  },
  "text": {
   "title": "Toĉjo and Manjo",
   "kind": "Story",
   "paras": [
    [
     "Toĉjo ĉiam estas okupita. Tomo estas nia filo.",
     "Tom is always busy. Tom is our son."
    ],
    [
     "Toĉjo finfine trovis Manjon. Viziti Toĉjon estis tre amuze.",
     "Tom finally found Mary. Visiting Tom was a lot of fun."
    ],
    [
     "Mi skribis leteron al Manjo. Tomo malamas la hundon de Manjo.",
     "I wrote Mary a letter. Tom hates Mary's dog."
    ]
   ],
   "qs": [
    {
     "q": "Who did Tom finally find?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "What does Tom hate?",
     "a": [
      "Mary's dog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short sentences about Tom: say casually that he is always busy, that he finally found Mary, that visiting him was fun, then politely ask Tom to come here.",
   "sub": "The pet form Toĉjo in casual sentences, -n on the object, and the full name Tomo in the polite request.",
   "use": [
    "finfine",
    "okupita"
   ],
   "model": [
    "Toĉjo ĉiam estas okupita. Toĉjo finfine trovis Manjon. Viziti Toĉjon estis tre amuze. Mi skribis leteron al Manjo. Tomo, bonvolu veni ĉi tien.",
    "The model keeps the pet form Toĉjo for casual statements and uses the full name Tomo for the polite request."
   ]
  },
  "situations": [
   {
    "prompt": "You ask your colleague Tom, politely and with his full name, to come over to where you are.",
    "criteria": [
     "Uses the full name Tomo, not the pet form",
     "Uses bonvolu with an infinitive",
     "Asks him to come here"
    ],
    "model": [
     "Tomo, bonvolu veni ĉi tien.",
     "Tom, could you come in here, please?"
    ],
    "evidence": [
     "Tomo, bonvolu veni ĉi tien.",
     "Tom, could you come in here, please?"
    ]
   },
   {
    "prompt": "You chat casually about your close relative Tom and say he is always busy, using the pet form of his name.",
    "criteria": [
     "Uses the pet form Toĉjo",
     "Does not use Tomo",
     "Says he is always busy"
    ],
    "model": [
     "Toĉjo ĉiam estas okupita.",
     "Tom is always busy."
    ],
    "evidence": [
     "Toĉjo ĉiam estas okupita.",
     "Tom is always busy."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite register: volas, ŝatus and mi petas",
  "goal": "Ask for things bluntly, politely with ŝatus and mi petas, or most politely with bonvolu.",
  "can": [
   "Tell Mi volas rumon from Mi ŝatus havi aŭtomobilon",
   "Soften a command with mi petas: Foriru nun, mi petas",
   "Request with Bonvolu doni al mi ĉi tiun plumon"
  ],
  "words": [
   [
    "ŝatus",
    "would like",
    "v"
   ],
   [
    "dezirus",
    "would wish",
    "v"
   ],
   [
    "petas",
    "ask (as in mi petas)",
    "v"
   ],
   [
    "vespermanĝu",
    "have dinner",
    "v"
   ],
   [
    "aŭtomobilon",
    "car (accusative)",
    "n"
   ],
   [
    "rumon",
    "rum (accusative)",
    "n"
   ],
   [
    "foriru",
    "leave (command)",
    "v"
   ],
   [
    "eniri",
    "to go in",
    "v"
   ],
   [
    "plumon",
    "pen (accusative)",
    "n"
   ],
   [
    "doni",
    "to give",
    "v"
   ],
   [
    "lasu",
    "let (command)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite register: volas versus ŝatus, and mi petas",
   "summary": "Plain: Mi volas rumon. (I want rum.) Polite: Mi ŝatus havi aŭtomobilon. (I wish I had a car.)",
   "body": [
    "**volas** says what you want outright: **Mi volas rumon.** (I want rum.) and **Mi volas ĝin.** (I want it.) A bare command is just as direct: **Lasu min eniri.** (Let me in.)",
    "**ŝatus** (would like) is the polite way to say what you wish: **Mi ŝatus havi aŭtomobilon.** and **Mi ŝatus, ke vi vespermanĝu kun mi.** (I'd like you to have dinner with me.) A similar wish is **Mi dezirus ke vi ne iru.**",
    "Soften a command with **mi petas** after it: **Foriru nun, mi petas.** (Please leave now.) Or begin with **bonvolu** and an infinitive: **Bonvolu doni al mi ĉi tiun plumon.** (Please give me this pen.) and **Tomo, bonvolu veni ĉi tien.**",
    "So there are steps: the bare command, the command with mi petas, and the request with bonvolu; for wishes, volas is plain and ŝatus is polite."
   ],
   "ex": [
    [
     "Mi volas rumon.",
     "I want rum."
    ],
    [
     "Mi ŝatus havi aŭtomobilon.",
     "I wish I had a car."
    ],
    [
     "Mi ŝatus, ke vi vespermanĝu kun mi.",
     "I'd like you to have dinner with me."
    ],
    [
     "Lasu min eniri.",
     "Let me in."
    ],
    [
     "Foriru nun, mi petas.",
     "Please leave now."
    ],
    [
     "Bonvolu doni al mi ĉi tiun plumon.",
     "Please give me this pen."
    ]
   ],
   "drills": [
    [
     "Say plainly: I want rum.",
     [
      "Mi volas rumon."
     ]
    ],
    [
     "Say politely: I wish I had a car.",
     [
      "Mi ŝatus havi aŭtomobilon."
     ]
    ],
    [
     "Say politely: I'd like you to have dinner with me.",
     [
      "Mi ŝatus, ke vi vespermanĝu kun mi."
     ]
    ],
    [
     "Say bluntly: Let me in.",
     [
      "Lasu min eniri."
     ]
    ],
    [
     "Say politely with mi petas: Please leave now.",
     [
      "Foriru nun, mi petas."
     ]
    ],
    [
     "Say politely with bonvolu: Please give me this pen.",
     [
      "Bonvolu doni al mi ĉi tiun plumon."
     ]
    ]
   ],
   "mistake": [
    "Mi ŝatus havas aŭtomobilon.",
    "Mi ŝatus havi aŭtomobilon.",
    "ŝatus is followed by the infinitive havi, not by a present-tense verb."
   ]
  },
  "dialogue": {
   "title": "At the counter",
   "lines": [
    [
     "A",
     "Kion vi deziras?",
     "What would you like?"
    ],
    [
     "B",
     "Mi ŝatus rumon, mi petas.",
     "I would like rum, please."
    ],
    [
     "A",
     "Bonvolu atendi.",
     "Please wait."
    ],
    [
     "B",
     "Mi povas atendi.",
     "I can wait."
    ],
    [
     "A",
     "Bonvolu doni al mi ĉi tiun plumon.",
     "Please give me this pen."
    ],
    [
     "B",
     "Jen.",
     "Here you are."
    ],
    [
     "A",
     "Dankon.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does B want?",
     "a": [
      "Rum"
     ]
    },
    {
     "q": "What does A ask B to hand over?",
     "a": [
      "A pen"
     ]
    }
   ]
  },
  "text": {
   "title": "An invitation",
   "kind": "Letter",
   "paras": [
    [
     "Tomo, bonvolu veni ĉi tien. Mi ŝatus, ke vi vespermanĝu kun mi.",
     "Tom, could you come in here, please? I'd like you to have dinner with me."
    ],
    [
     "Mi ŝatas la bluan koloron. Mi ŝatus havi aŭtomobilon.",
     "I like blue. I wish I had a car."
    ],
    [
     "Mi neniam posedis aŭton. Bonvolu doni al mi ĉi tiun plumon.",
     "I never had a car. Please give me this pen."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer invite Tom to do?",
     "a": [
      "Have dinner"
     ]
    },
    {
     "q": "What does the writer wish to have?",
     "a": [
      "A car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an invitation of five short sentences: politely ask Tom to come, say you would like him to have dinner with you, say what you want to drink, and ask politely for a pen.",
   "sub": "Polite requests use bonvolu or ŝatus; plain statements use volas.",
   "use": [
    "vespermanĝu",
    "plumon"
   ],
   "model": [
    "Tomo, bonvolu veni ĉi tien. Mi ŝatus, ke vi vespermanĝu kun mi. Mi volas rumon. Bonvolu doni al mi ĉi tiun plumon. Dankon.",
    "The model combines bonvolu and ŝatus for politeness with a plain volas statement."
   ]
  },
  "situations": [
   {
    "prompt": "At a shop you politely express that you would like a car, rather than stating a plain demand.",
    "criteria": [
     "Uses ŝatus, not volas",
     "Includes the infinitive havi",
     "Mentions the car"
    ],
    "model": [
     "Mi ŝatus havi aŭtomobilon.",
     "I wish I had a car."
    ],
    "evidence": [
     "Mi ŝatus havi aŭtomobilon.",
     "I wish I had a car."
    ]
   },
   {
    "prompt": "You hand over a pen request to a clerk and politely ask the clerk to give it to you.",
    "criteria": [
     "Begins with bonvolu",
     "Follows with an infinitive",
     "Asks for this pen"
    ],
    "model": [
     "Bonvolu doni al mi ĉi tiun plumon.",
     "Please give me this pen."
    ],
    "evidence": [
     "Bonvolu doni al mi ĉi tiun plumon.",
     "Please give me this pen."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: permesu al mi and sinjorino",
  "goal": "Turn a blunt lasu min into a formal permesu al mi and ask permission with ĉu vi permesas.",
  "can": [
   "Tell Lasu min eniri from Permesu al mi preni vian mantelon",
   "Ask Ĉu vi permesas al mi preterpasi vin?",
   "Say Mi estus honorata and name a lady with sinjorino"
  ],
  "words": [
   [
    "permesu",
    "allow (command)",
    "v"
   ],
   [
    "permesas",
    "allow",
    "v"
   ],
   [
    "preni",
    "to take",
    "v"
   ],
   [
    "mantelon",
    "coat (accusative)",
    "n"
   ],
   [
    "preterpasi",
    "to pass by",
    "v"
   ],
   [
    "sinjorinon",
    "lady (accusative)",
    "n"
   ],
   [
    "honorata",
    "honored",
    "adj"
   ],
   [
    "igu",
    "make (command)",
    "v"
   ],
   [
    "atendi",
    "to wait",
    "v"
   ],
   [
    "trankvile",
    "in peace, calmly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Formal register: permesu al mi and sinjorino",
   "summary": "Formal: Permesu al mi preni vian mantelon. (Let me take your coat.) Blunt: Lasu min eniri. (Let me in.)",
   "body": [
    "The blunt way to ask for room to act is **lasu** with the accusative: **Lasu min eniri.** (Let me in.) and **Lasu min trankvile labori.** (Let me work in peace.)",
    "The formal way is **permesu** with al: **Permesu al mi preni vian mantelon.** (Let me take your coat.) Notice **al mi** where lasu has **min**. A question is gentler still: **Ĉu vi permesas al mi preterpasi vin?** (Can you let me pass?)",
    "A formal reply or wish uses the conditional: **Mi estus honorata.** (I'd be honored.)",
    "For a lady the corpus uses **sinjorino**: **Neniam igu atendi sinjorinon.** (Never keep a lady waiting.) The ending -n marks it as the object of igu."
   ],
   "ex": [
    [
     "Lasu min eniri.",
     "Let me in."
    ],
    [
     "Lasu min trankvile labori.",
     "Let me work in peace."
    ],
    [
     "Permesu al mi preni vian mantelon.",
     "Let me take your coat."
    ],
    [
     "Ĉu vi permesas al mi preterpasi vin?",
     "Can you let me pass?"
    ],
    [
     "Mi estus honorata.",
     "I'd be honored."
    ],
    [
     "Neniam igu atendi sinjorinon.",
     "Never keep a lady waiting."
    ]
   ],
   "drills": [
    [
     "Say bluntly: Let me in.",
     [
      "Lasu min eniri."
     ]
    ],
    [
     "Say bluntly: Let me work in peace.",
     [
      "Lasu min trankvile labori."
     ]
    ],
    [
     "Say formally: Let me take your coat.",
     [
      "Permesu al mi preni vian mantelon."
     ]
    ],
    [
     "Ask formally with a question: Can you let me pass?",
     [
      "Ĉu vi permesas al mi preterpasi vin?"
     ]
    ],
    [
     "Say in Esperanto: I'd be honored.",
     [
      "Mi estus honorata."
     ]
    ],
    [
     "Say in Esperanto: Never keep a lady waiting.",
     [
      "Neniam igu atendi sinjorinon."
     ]
    ]
   ],
   "mistake": [
    "Permesu min preni vian mantelon.",
    "Permesu al mi preni vian mantelon.",
    "permesu takes al mi (to me); the form min belongs with lasu."
   ]
  },
  "dialogue": {
   "title": "At the door",
   "lines": [
    [
     "A",
     "Ĉu vi permesas al mi preterpasi vin?",
     "Can you let me pass?"
    ],
    [
     "B",
     "Jes, mi petas.",
     "Yes, please."
    ],
    [
     "A",
     "Permesu al mi preni vian mantelon.",
     "Let me take your coat."
    ],
    [
     "B",
     "Mi estus honorata.",
     "I'd be honored."
    ],
    [
     "A",
     "Bonvolu atendi.",
     "Please wait."
    ],
    [
     "B",
     "Mi povas atendi.",
     "I can wait."
    ]
   ],
   "qs": [
    {
     "q": "What does A offer to take?",
     "a": [
      "B's coat"
     ]
    },
    {
     "q": "How does B reply?",
     "a": [
      "I'd be honored"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal exchange of five sentences: ask to pass, offer to take someone's coat, say you would be honored, ask them politely to wait, and add a rule about a lady.",
   "sub": "Use permesu al mi and ĉu vi permesas al mi rather than lasu min; use the conditional estus.",
   "use": [
    "permesu",
    "honorata"
   ],
   "model": [
    "Ĉu vi permesas al mi preterpasi vin? Permesu al mi preni vian mantelon. Mi estus honorata. Bonvolu atendi. Neniam igu atendi sinjorinon.",
    "The model uses the formal permesu al mi and a permission question, the conditional estus, and ends with the sinjorino rule."
   ]
  },
  "situations": [
   {
    "prompt": "At a party you offer to help a guest by taking her coat, in the formal way.",
    "criteria": [
     "Uses permesu with al mi",
     "Does not use lasu min",
     "Mentions the coat"
    ],
    "model": [
     "Permesu al mi preni vian mantelon.",
     "Let me take your coat."
    ],
    "evidence": [
     "Permesu al mi preni vian mantelon.",
     "Let me take your coat."
    ]
   },
   {
    "prompt": "You are annoyed and bluntly demand to be let in.",
    "criteria": [
     "Uses the blunt lasu with min",
     "Does not use permesu",
     "Says to let you in"
    ],
    "model": [
     "Lasu min eniri.",
     "Let me in."
    ],
    "evidence": [
     "Lasu min eniri.",
     "Let me in."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Hedging and attribution: ŝajnas, verŝajne and laŭdire",
  "goal": "Grade how sure you are with ŝajnas, ŝajne, verŝajne and evidente and soften agreement with iagrade.",
  "can": [
   "Say Ŝajnas, ke li estas feliĉa and Tio ŝajnas al mi sufiĉe multekosta",
   "Use ŝajne, verŝajne and evidente as adverbs of doubt",
   "Agree partly: Mi konsentas kun vi, iagrade"
  ],
  "words": [
   [
    "ŝajnas",
    "seems",
    "v"
   ],
   [
    "ŝajne",
    "apparently",
    "adv"
   ],
   [
    "verŝajne",
    "probably",
    "adv"
   ],
   [
    "evidente",
    "apparently, evidently",
    "adv"
   ],
   [
    "iagrade",
    "to some extent",
    "adv"
   ],
   [
    "aspektas",
    "looks",
    "v"
   ],
   [
    "sufiĉe",
    "rather, enough",
    "adv"
   ],
   [
    "konsentas",
    "agrees",
    "v"
   ],
   [
    "hantata",
    "haunted",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Hedging and attribution",
   "summary": "Hedge with ŝajnas: Ŝajnas, ke li estas feliĉa. (It seems that he's happy.)",
   "body": [
    "**Ŝajnas, ke …** introduces what seems true: **Ŝajnas, ke li estas feliĉa.** (It seems that he's happy.) To say it seems so to you, add al mi: **Tio ŝajnas al mi sufiĉe multekosta.** (It seems rather expensive to me.) The adverb **ŝajne** works inside the clause: **Tom ŝajne devis fari tion.**",
    "**verŝajne** and **evidente** mark a guess or an inference: **Ĝi verŝajne estas hantata.** (It's probably haunted.) and **Evidente mi estas adoptita.** (Apparently I'm adopted.)",
    "**laŭdire** marks a claim as hearsay, as in the corpus sentence Laŭdire, ŝi mortigis lin (She allegedly killed him). Use it when you pass on what someone else says.",
    "To soften a judgement or agreement, add **sufiĉe** or **iagrade**: **Tio aspektas sufiĉe trankvila.** and **Mi konsentas kun vi, iagrade.** (I agree with you to some extent.)"
   ],
   "ex": [
    [
     "Ŝajnas, ke li estas feliĉa.",
     "It seems that he's happy."
    ],
    [
     "Tio ŝajnas al mi sufiĉe multekosta.",
     "It seems rather expensive to me."
    ],
    [
     "Tom ŝajne devis fari tion.",
     "Tom apparently had to do that."
    ],
    [
     "Ĝi verŝajne estas hantata.",
     "It's probably haunted."
    ],
    [
     "Evidente mi estas adoptita.",
     "Apparently I'm adopted."
    ],
    [
     "Mi konsentas kun vi, iagrade.",
     "I agree with you to some extent."
    ]
   ],
   "drills": [
    [
     "Say in Esperanto: It seems that he's happy.",
     [
      "Ŝajnas, ke li estas feliĉa."
     ]
    ],
    [
     "Say in Esperanto: It seems rather expensive to me.",
     [
      "Tio ŝajnas al mi sufiĉe multekosta."
     ]
    ],
    [
     "Say in Esperanto: Tom apparently had to do that.",
     [
      "Tom ŝajne devis fari tion."
     ]
    ],
    [
     "Say in Esperanto: It's probably haunted.",
     [
      "Ĝi verŝajne estas hantata."
     ]
    ],
    [
     "Say in Esperanto: Apparently I'm adopted.",
     [
      "Evidente mi estas adoptita."
     ]
    ],
    [
     "Say in Esperanto: I agree with you to some extent.",
     [
      "Mi konsentas kun vi, iagrade."
     ]
    ]
   ],
   "mistake": [
    "Ŝajnas li estas feliĉa.",
    "Ŝajnas, ke li estas feliĉa.",
    "After ŝajnas the clause saying what seems true is introduced by a comma and ke."
   ]
  },
  "dialogue": {
   "title": "Is it true?",
   "lines": [
    [
     "A",
     "Ĉu li estas feliĉa?",
     "Is he happy?"
    ],
    [
     "B",
     "Ŝajnas, ke li estas feliĉa.",
     "It seems that he's happy."
    ],
    [
     "A",
     "Ĉu tio estas multekosta?",
     "Is that expensive?"
    ],
    [
     "B",
     "Tio ŝajnas al mi sufiĉe multekosta.",
     "It seems rather expensive to me."
    ],
    [
     "A",
     "Ĉu vi konsentas kun mi?",
     "Do you agree with me?"
    ],
    [
     "B",
     "Mi konsentas kun vi, iagrade.",
     "I agree with you to some extent."
    ]
   ],
   "qs": [
    {
     "q": "What seems expensive to B?",
     "a": [
      "That"
     ]
    },
    {
     "q": "Does B fully agree?",
     "a": [
      "No, only to some extent"
     ]
    }
   ]
  },
  "text": {
   "title": "An uncertain judgement",
   "kind": "Opinion",
   "paras": [
    [
     "Tio aspektas sufiĉe trankvila. Ŝajnas, ke li estas feliĉa.",
     "It looks quiet enough. It seems that he's happy."
    ],
    [
     "Tio ŝajnas al mi sufiĉe multekosta. Tom ŝajne devis fari tion.",
     "It seems rather expensive to me. Tom apparently had to do that."
    ],
    [
     "Ĝi verŝajne estas hantata. Mi konsentas kun vi, iagrade.",
     "It's probably haunted. I agree with you to some extent."
    ]
   ],
   "qs": [
    {
     "q": "What is probably haunted?",
     "a": [
      "It, the place"
     ]
    },
    {
     "q": "How far does the writer agree?",
     "a": [
      "To some extent"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short sentences that hedge: say what seems true, what seems expensive to you, what someone apparently had to do, what is probably so, and that you agree only partly.",
   "sub": "A variety of hedges: ŝajnas, ŝajne, verŝajne, and iagrade for partial agreement.",
   "use": [
    "ŝajnas",
    "verŝajne"
   ],
   "model": [
    "Ŝajnas, ke li estas feliĉa. Tio ŝajnas al mi sufiĉe multekosta. Tom ŝajne devis fari tion. Ĝi verŝajne estas hantata. Mi konsentas kun vi, iagrade.",
    "The model grades certainty with ŝajnas, ŝajne and verŝajne and ends with a partial agreement."
   ]
  }
 }
]);
