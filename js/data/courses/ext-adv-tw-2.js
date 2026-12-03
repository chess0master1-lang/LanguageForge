import { advBlock } from './_adv.js';

// Twi (Akan) B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TW_2 = advBlock('tw', 37, [
 {
  "level": "A1",
  "title": "Te sɛ: saying 'like'",
  "goal": "Say what something is like or looks like, using te sɛ and sɛ.",
  "can": [
   "Say that something looks like something else with ɛte sɛ",
   "Say that something works like something with te sɛ",
   "Use sɛ before a noun to mean 'like'"
  ],
  "words": [
   [
    "adanmu",
    "rooms",
    "n"
   ],
   [
    "ɔman",
    "country",
    "n"
   ],
   [
    "abɛdua",
    "palm tree",
    "n"
   ],
   [
    "ahaban",
    "leaves",
    "n"
   ],
   [
    "nipa",
    "person",
    "n"
   ],
   [
    "afifide",
    "plants",
    "n"
   ],
   [
    "hunu",
    "to see",
    "v"
   ],
   [
    "te sɛ",
    "to be like",
    "phrase"
   ],
   [
    "ara pɛ",
    "just, exactly",
    "phrase"
   ],
   [
    "odi kan",
    "first (he/she is first)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Te sɛ and sɛ: like",
   "summary": "Use te sɛ for 'like': Ɛte sɛ adanmu means They were like rooms.",
   "body": [
    "The pair **te sɛ** means 'to be like'. In **Na ɛte sɛ adanmu** (They looked like rooms), it says what the things resembled. The same pair appears in **Wohwɛ mu a wohunu mu te sɛ nsu ara pɛ** (It's transparent just the way water is), where **ara pɛ** adds 'just, exactly'.",
    "With a verb of working, te sɛ compares one thing to another: **Schengen mpɔtam no yɛ adwuma te sɛ ɔman baako** (The Schengen zone works somewhat like one country). In this example **ɔman baako** 'one country' follows te sɛ.",
    "Short **sɛ** alone can also mean 'like' before a noun. **Saa afifide yi sɛ abɛdua ketewa** (These plants look like a small palm tree) uses sɛ without te, and **ayɛ ne ho sɛ nsu** (behave like water) uses sɛ after a phrase. Compare the two forms in the examples below."
   ],
   "ex": [
    [
     "Na ɛte sɛ adanmu. Ɔno ne nipa a odi kan a ɔhuu nkwanmoa a wɔn awuwu.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "Ɛbɛkɔ so ara ayɛ ne ho sɛ nsu. Wohwɛ mu a wohunu mu te sɛ nsu ara pɛ.",
     "\"It's going to behave like water. It's transparent just the way water is."
    ],
    [
     "Nnanso, wɔ saa kwan yi so no,Schengen mpɔtam no yɛ adwuma te sɛ ɔman baako.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ],
    [
     "Saa afifide yi sɛ abɛdua ketewa a ɛwɔ ahenkyɛw, na ahaban no yɛ nkasɛɛnkasɛɛ.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ]
   ],
   "drills": [
    [
     "Say in Twi: They looked like rooms. He was the first person to observe dead cells.",
     [
      "Na ɛte sɛ adanmu. Ɔno ne nipa a odi kan a ɔhuu nkwanmoa a wɔn awuwu."
     ]
    ],
    [
     "Say in Twi: It's going to behave like water. It's transparent just the way water is.",
     [
      "Ɛbɛkɔ so ara ayɛ ne ho sɛ nsu. Wohwɛ mu a wohunu mu te sɛ nsu ara pɛ."
     ]
    ],
    [
     "Say in Twi: The Schengen zone, however, works somewhat like one country in this respect.",
     [
      "Nnanso, wɔ saa kwan yi so no,Schengen mpɔtam no yɛ adwuma te sɛ ɔman baako."
     ]
    ],
    [
     "Say in Twi: These plants look like a small palm tree with a crown of sharp, spiky leaves.",
     [
      "Saa afifide yi sɛ abɛdua ketewa a ɛwɔ ahenkyɛw, na ahaban no yɛ nkasɛɛnkasɛɛ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Like what?",
   "lines": [
    [
     "A",
     "Saa afifide yi sɛ abɛdua ketewa a ɛwɔ ahenkyɛw, na ahaban no yɛ nkasɛɛnkasɛɛ.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "B",
     "Na ɛte sɛ adanmu. Ɔno ne nipa a odi kan a ɔhuu nkwanmoa a wɔn awuwu.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "A",
     "Ɛbɛkɔ so ara ayɛ ne ho sɛ nsu. Wohwɛ mu a wohunu mu te sɛ nsu ara pɛ.",
     "\"It's going to behave like water. It's transparent just the way water is."
    ],
    [
     "B",
     "Nnanso, wɔ saa kwan yi so no,Schengen mpɔtam no yɛ adwuma te sɛ ɔman baako.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ],
    [
     "A",
     "Medaase!",
     "Thank you!"
    ],
    [
     "B",
     "Medaase!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What do the plants look like?",
     "a": [
      "a small palm tree"
     ]
    },
    {
     "q": "What is said to be transparent like water?",
     "a": [
      "it",
      "the thing that will behave like water"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe two or three things using te sɛ or sɛ: what a plant or an object looks like, and what a place works like. Write a few sentences in Twi, about 80 to 150 words if you can, reusing the patterns from this unit.",
   "sub": "A good answer uses ɛte sɛ or te sɛ for resemblance, names the thing compared after te sɛ or sɛ, and keeps each sentence short.",
   "use": [
    "te sɛ",
    "adanmu"
   ],
   "model": [
    "Saa afifide yi sɛ abɛdua ketewa a ɛwɔ ahenkyɛw, na ahaban no yɛ nkasɛɛnkasɛɛ. Na ɛte sɛ adanmu. Ɔno ne nipa a odi kan a ɔhuu nkwanmoa a wɔn awuwu. Ɛbɛkɔ so ara ayɛ ne ho sɛ nsu. Wohwɛ mu a wohunu mu te sɛ nsu ara pɛ. Nnanso, wɔ saa kwan yi so no,Schengen mpɔtam no yɛ adwuma te sɛ ɔman baako.",
    "The model quotes attested sentences that use sɛ for plants, ɛte sɛ for rooms and te sɛ for water and a country."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal register: describing a person with a title",
  "goal": "Recognise how news Twi introduces a person with a role and contrast it with a bare name.",
  "can": [
   "Introduce a person with a role phrase such as a ɔyɛ lasamafo",
   "Name an office after ne in a sentence like Deɛ na ɔreka wimhyɛn no ne ...",
   "Contrast a role with a bare name before kaa sɛ"
  ],
  "words": [
   [
    "lasamafo",
    "spokesperson",
    "n"
   ],
   [
    "panin",
    "leader, senior",
    "n"
   ],
   [
    "wimhyɛn",
    "aeroplane",
    "n"
   ],
   [
    "animdefo",
    "experts",
    "n"
   ],
   [
    "baanodani",
    "chief executive",
    "n"
   ],
   [
    "apolisifo",
    "police",
    "n"
   ],
   [
    "tebea",
    "conditions, situation",
    "n"
   ],
   [
    "nneduadan",
    "prison",
    "n"
   ],
   [
    "afotu",
    "advice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Roles and formal address in news register",
   "summary": "A formal sentence names a role: Leslie Aun a ɔyɛ lasamafo kaa sɛ means Leslie Aun, who is a spokesperson, said.",
   "body": [
    "In news Twi a person is often named and then given a role in a clause with **a**: **Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se ...** (Danielle Lantagne, a UN expert on the disease, stated ...). **Leslie Aun a ɔyɛ lasamafo ɛma Komen Foundation kaa sɛ ...** has the same shape, naming the person first and the role after **a ɔyɛ**. Note that these examples come from news writing, not everyday speech.",
    "An office can also be named with **ne**: **Deɛ na ɔreka wimhyɛn no ne Squadron Panin Dilokrit Pattavee** (The pilot was identified as Squadron Leader Dilokrit Pattavee). The court example **Otemmufo no ka kyerɛ Blake se ...** (The judge told Blake that ...) uses the role **otemmufo** 'judge' as the speaker.",
    "Compare the bare name in **Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn nkɔsi nnawɔtwe a edi hɔ baabi** (Pittman suggested that conditions wouldn't improve until next week). No role is added. The sources do not say which is more polite, so read the role phrase as the fuller, formal choice only in this news register."
   ],
   "ex": [
    [
     "Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se, ɛda adi sɛ, banbɔfo no na ɛde yare no bae.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Deɛ na ɔreka wimhyɛn no ne Squadron Panin Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Otemmufo no ka kyerɛ Blake se ɔrentumi nsiw nneduadan a wɔde no kɔto ano kwan.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn nkɔsi nnawɔtwe a edi hɔ baabi.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   ],
   "drills": [
    [
     "Say in Twi: Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers.",
     [
      "Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se, ɛda adi sɛ, banbɔfo no na ɛde yare no bae."
     ]
    ],
    [
     "Say in Twi: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "Deɛ na ɔreka wimhyɛn no ne Squadron Panin Dilokrit Pattavee."
     ]
    ],
    [
     "Say in Twi (the judge as speaker): The judge told Blake it was almost inevitable he was going to be sent to jail.",
     [
      "Otemmufo no ka kyerɛ Blake se ɔrentumi nsiw nneduadan a wɔde no kɔto ano kwan."
     ]
    ],
    [
     "Say in Twi, with no role, only the surname: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn nkɔsi nnawɔtwe a edi hɔ baabi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the news",
   "lines": [
    [
     "A",
     "Deɛ na ɔreka wimhyɛn no ne Squadron Panin Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "B",
     "Otemmufo no ka kyerɛ Blake se ɔrentumi nsiw nneduadan a wɔde no kɔto ano kwan.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "A",
     "Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se, ɛda adi sɛ, banbɔfo no na ɛde yare no bae.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "B",
     "Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn nkɔsi nnawɔtwe a edi hɔ baabi.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "Medaase!",
     "Thank you!"
    ],
    [
     "B",
     "Medaase!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Who was identified as the pilot?",
     "a": [
      "Squadron Leader Dilokrit Pattavee",
      "Dilokrit Pattavee"
     ]
    },
    {
     "q": "Who was said to be an expert on the disease?",
     "a": [
      "Danielle Lantagne"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report naming a UN expert on a disease, Danielle Lantagne, and giving her role in a clause before what she stated.",
    "criteria": [
     "Names the person first and then the role clause",
     "Reports what she stated about the outbreak"
    ],
    "model": [
     "Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se, ɛda adi sɛ, banbɔfo no na ɛde yare no bae.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    "evidence": [
     "Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se, ɛda adi sɛ, banbɔfo no na ɛde yare no bae.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ]
   },
   {
    "prompt": "You are reporting that Pittman suggested conditions would not improve until next week, naming him with no role added.",
    "criteria": [
     "Uses the bare name with no role",
     "Reports the forecast about conditions"
    ],
    "model": [
     "Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn nkɔsi nnawɔtwe a edi hɔ baabi.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    "evidence": [
     "Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn nkɔsi nnawɔtwe a edi hɔ baabi.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: wo (you) versus akwantufo (travellers)",
  "goal": "Contrast addressing the reader as wo with speaking about travellers or someone in general in guide and reference writing.",
  "can": [
   "Address the reader with wo- (you can, you know)",
   "Speak generally with obi (someone) and akwantufo (travellers)",
   "Choose between the two in a short text"
  ],
  "words": [
   [
    "ɔkwantufo",
    "traveller",
    "n"
   ],
   [
    "obi",
    "someone",
    "pron"
   ],
   [
    "wiase",
    "world",
    "n"
   ],
   [
    "nneɛma",
    "things",
    "n"
   ],
   [
    "ahorow",
    "kinds",
    "n"
   ],
   [
    "pira",
    "to get hurt",
    "v"
   ],
   [
    "hyia",
    "to meet, to encounter",
    "v"
   ],
   [
    "ankasa",
    "oneself, in person",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Direct and general address: wo and obi",
   "summary": "Guide texts say wobetumi for 'you can' and obi betumi for 'someone can': Wobetumi anya emu ahorow means You can find many kinds.",
   "body": [
    "Guide and reference writing can speak straight to the reader or stay general. The direct form uses **wo-** 'you', as in **Kɔfe yɛ nneɛma a wodi ho dwa wɔ wiase paa no mu baako, na wobetumi anya emu ahorow ahorow wɔ mpɔtam a wofi no** (Coffee is one of the world's most traded commodities, and you can probably find many types in your home region) and **Wonim w'ankasa kaa a woka no yiye** (you know your own car you drive well).",
    "The general form uses **obi** 'someone' or a group noun: **Nea obi betumi ayɛ ne sɛ ɔbɛ dwen nea ɛbɛto keyboard no ...** (One can only wonder what the keyboard will become ...), **Akwantufo betumi ahyia mmoa a wɔsɛe ade ...** (Travellers may encounter animal pests ...) and **Ɔkwantufo a ɔwɔ sika bebree bɛpɛ sɛ ɔfa wimhyɛn ...** (A traveller with piles of money might consider a flight ...).",
    "Both sit side by side in guide writing, so a learner should be able to read each. One more direct example is **Sɛ wopira bere a woreboa obi a, wobɛma neama agye nsam koraa** (If you get hurt trying to help, you may only make matters worse), where wo- is the reader and obi is the person helped. The sources do not label either style as more polite."
   ],
   "ex": [
    [
     "Kɔfe yɛ nneɛma a wodi ho dwa wɔ wiase paa no mu baako, na wobetumi anya emu ahorow ahorow wɔ mpɔtam a wofi no.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Nea obi betumi ayɛ ne sɛ ɔbɛ dwen nea ɛbɛto keyboard no sɛ ade foforo san ba abere a mmere rekɔ so no a.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "Akwantufo betumi ahyia mmoa a wɔsɛe ade a wonhuu bi da wɔ mpɔtam a wofi.",
     "Travellers may encounter animal pests that they are not familiar with in their home regions."
    ],
    [
     "Ɔkwantufo a ɔwɔ sika bebree bɛpɛ sɛ ɔfa wimhyɛn a ɛbɛkɔ wiase afanan nyinaa, na egyina mmeae ma wɔtena saa ahɔhogyebea ahorow yi mu.",
     "A traveller with piles of money might consider a round the world flight, broken up with stays in many of these hotels."
    ],
    [
     "Wonim w’ankasa kaa a woka no yiye ne nea etumi yɛ ne nea entumi nyɛ, nanso ɛnte saa wɔ kaa akɛse ho.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Sɛ wopira bere a woreboa obi a, wobɛma neama agye nsam koraa.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ]
   ],
   "drills": [
    [
     "Say in Twi (addressing 'you'): Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "Kɔfe yɛ nneɛma a wodi ho dwa wɔ wiase paa no mu baako, na wobetumi anya emu ahorow ahorow wɔ mpɔtam a wofi no."
     ]
    ],
    [
     "Say in Twi (general, 'one'): One can only wonder what the keyboard will become when something newer comes along.",
     [
      "Nea obi betumi ayɛ ne sɛ ɔbɛ dwen nea ɛbɛto keyboard no sɛ ade foforo san ba abere a mmere rekɔ so no a."
     ]
    ],
    [
     "Say in Twi (general, 'travellers'): Travellers may encounter animal pests that they are not familiar with in their home regions.",
     [
      "Akwantufo betumi ahyia mmoa a wɔsɛe ade a wonhuu bi da wɔ mpɔtam a wofi."
     ]
    ],
    [
     "Say in Twi (addressing 'you'): If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Sɛ wopira bere a woreboa obi a, wobɛma neama agye nsam koraa."
     ]
    ],
    [
     "Say in Twi (addressing 'you'): Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations.",
     [
      "Wonim w’ankasa kaa a woka no yiye ne nea etumi yɛ ne nea entumi nyɛ, nanso ɛnte saa wɔ kaa akɛse ho."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tips and general statements",
   "lines": [
    [
     "A",
     "Kɔfe yɛ nneɛma a wodi ho dwa wɔ wiase paa no mu baako, na wobetumi anya emu ahorow ahorow wɔ mpɔtam a wofi no.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "B",
     "Akwantufo betumi ahyia mmoa a wɔsɛe ade a wonhuu bi da wɔ mpɔtam a wofi.",
     "Travellers may encounter animal pests that they are not familiar with in their home regions."
    ],
    [
     "A",
     "Sɛ wopira bere a woreboa obi a, wobɛma neama agye nsam koraa.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "B",
     "Nea obi betumi ayɛ ne sɛ ɔbɛ dwen nea ɛbɛto keyboard no sɛ ade foforo san ba abere a mmere rekɔ so no a.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "A",
     "Wonim w’ankasa kaa a woka no yiye ne nea etumi yɛ ne nea entumi nyɛ, nanso ɛnte saa wɔ kaa akɛse ho.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "B",
     "Medaase!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What can you probably find in your home region?",
     "a": [
      "many types of coffee",
      "many types"
     ]
    },
    {
     "q": "Who may encounter animal pests, according to speaker B?",
     "a": [
      "travellers"
     ]
    }
   ]
  },
  "text": {
   "title": "Tips and general statements",
   "kind": "Article",
   "paras": [
    [
     "Kɔfe yɛ nneɛma a wodi ho dwa wɔ wiase paa no mu baako, na wobetumi anya emu ahorow ahorow wɔ mpɔtam a wofi no. Akwantufo betumi ahyia mmoa a wɔsɛe ade a wonhuu bi da wɔ mpɔtam a wofi.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region. Travellers may encounter animal pests that they are not familiar with in their home regions."
    ],
    [
     "Sɛ wopira bere a woreboa obi a, wobɛma neama agye nsam koraa.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "Ɔkwantufo a ɔwɔ sika bebree bɛpɛ sɛ ɔfa wimhyɛn a ɛbɛkɔ wiase afanan nyinaa, na egyina mmeae ma wɔtena saa ahɔhogyebea ahorow yi mu. Nea obi betumi ayɛ ne sɛ ɔbɛ dwen nea ɛbɛto keyboard no sɛ ade foforo san ba abere a mmere rekɔ so no a.",
     "A traveller with piles of money might consider a round the world flight, broken up with stays in many of these hotels. One can only wonder what the keyboard will become when something newer comes along."
    ]
   ],
   "qs": [
    {
     "q": "What can happen if you get hurt trying to help?",
     "a": [
      "you may only make matters worse"
     ]
    },
    {
     "q": "What might a traveller with piles of money consider?",
     "a": [
      "a round the world flight",
      "a flight around the world"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a tip speaking straight to the reader, that they can probably find many types of coffee in their home region.",
    "criteria": [
     "Addresses the reader directly with the you prefix",
     "Says many types can be found at home"
    ],
    "model": [
     "Kɔfe yɛ nneɛma a wodi ho dwa wɔ wiase paa no mu baako, na wobetumi anya emu ahorow ahorow wɔ mpɔtam a wofi no.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    "evidence": [
     "Kɔfe yɛ nneɛma a wodi ho dwa wɔ wiase paa no mu baako, na wobetumi anya emu ahorow ahorow wɔ mpɔtam a wofi no.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ]
   },
   {
    "prompt": "You are writing general guide text, not addressed to the reader, that travellers may meet animal pests they do not know from home.",
    "criteria": [
     "Uses the group noun for travellers as the subject",
     "Does not address the reader as you"
    ],
    "model": [
     "Akwantufo betumi ahyia mmoa a wɔsɛe ade a wonhuu bi da wɔ mpɔtam a wofi.",
     "Travellers may encounter animal pests that they are not familiar with in their home regions."
    ],
    "evidence": [
     "Akwantufo betumi ahyia mmoa a wɔsɛe ade a wonhuu bi da wɔ mpɔtam a wofi.",
     "Travellers may encounter animal pests that they are not familiar with in their home regions."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures: bɛyɛ, ano si and nkunim",
  "goal": "Report numbers, estimates and scores precisely, and write a short digest of figures from attested patterns.",
  "can": [
   "Give an estimate with bɛyɛ before a number",
   "Say a number amounts to something with ano si",
   "Report a score or a streak with the figures themselves"
  ],
  "words": [
   [
    "bɛyɛ",
    "about, approximately",
    "adv"
   ],
   [
    "susuw",
    "to estimate",
    "v"
   ],
   [
    "mpem",
    "thousand",
    "num"
   ],
   [
    "duru",
    "thickness, weight",
    "n"
   ],
   [
    "ɔpepem",
    "million",
    "num"
   ],
   [
    "atwam",
    "past",
    "adj"
   ],
   [
    "nkunim",
    "victory",
    "n"
   ],
   [
    "ɔyɛkyerɛ",
    "protest",
    "n"
   ],
   [
    "asɔretiafo",
    "protesters",
    "n"
   ],
   [
    "awiee",
    "end",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise figures: bɛyɛ, ano si and scores",
   "summary": "Put bɛyɛ before a figure for 'about': duru bɛyɛ 70 km means about 70 km thick.",
   "body": [
    "An estimate is marked with **bɛyɛ** before the figure. **Asase a ani yɛ abotan no mu duru bɛyɛ 70 km wɔ ne nkyɛn mu na emu duru yɛ 100 km wɔ akyirikyiri** (The crust is about 70 km thick on the near side and 100 km thick on the far side) gives an estimate and an exact figure side by side. **Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no** (Goats seem to have been domesticated roughly 10,000 years ago) uses bɛyɛ before the number of years.",
    "A total can be given with **ano si**: **nnipa ... ano si 100,000** (about 100,000 people turned up). A count can also be spelled out and repeated in digits, as in **apolisifo asusuw nipa dowdow bɛyɛ mpem asia ne ahanum(6,500) a wɔyɛ asɔretiafo** (police estimated 6,500 protestors), where **asusuw** 'estimated' also signals an estimate.",
    "Scores are stated with the figures and a verb for the outcome: **Sokɔɔ a etwa to yɛ pɔint-biako, 21 kɔ si 20, na ɛmaa All Black nkunim a wɔdi toatoaa so 15 ba awiee** (The final score was a one-point victory, 21 to 20, ending the All Blacks' 15 game winning streak). The word **nkunim** 'victory' names the win and the figures follow."
   ],
   "ex": [
    [
     "Wɔn wɔyɛɛ ɔyɛkyerɛ no ho ntotoe no kyerɛ sɛ nnipa a wɔde wɔn ho hyɛɛ ɔyɛkyerɛ no mu no wɔ German nkuro te sɛ Berlin, Cologne, Hamburg ne Hanover ano si 100,000.",
     "Organisers of the protest said about 100,000 people turned up in German cities such as Berlin, Cologne, Hamburg, and Hanover."
    ],
    [
     "Wɔ Berlin no, apolisifo asusuw nipa dowdow bɛyɛ mpem asia ne ahanum(6,500) a wɔyɛ asɔretiafo.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "Asase a ani yɛ abotan no mu duru bɛyɛ 70 km wɔ ne nkyɛn mu na emu duru yɛ 100 km wɔ akyirikyiri.",
     "The crust is about 70 km thick on the near side and 100 km thick on the far side."
    ],
    [
     "Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran.",
     "Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran."
    ],
    [
     "Sokɔɔ a etwa to yɛ pɔint-biako, 21 kɔ si 20, na ɛmaa All Black nkunim a wɔdi toatoaa so 15 ba awiee.",
     "The final score was a one-point victory, 21 to 20, ending the All Blacks' 15 game winning streak."
    ]
   ],
   "drills": [
    [
     "Say in Twi: In Berlin, police estimated 6,500 protestors.",
     [
      "Wɔ Berlin no, apolisifo asusuw nipa dowdow bɛyɛ mpem asia ne ahanum(6,500) a wɔyɛ asɔretiafo."
     ]
    ],
    [
     "Say in Twi: The crust is about 70 km thick on the near side and 100 km thick on the far side.",
     [
      "Asase a ani yɛ abotan no mu duru bɛyɛ 70 km wɔ ne nkyɛn mu na emu duru yɛ 100 km wɔ akyirikyiri."
     ]
    ],
    [
     "Say in Twi: Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran.",
     [
      "Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran."
     ]
    ],
    [
     "Say in Twi: The final score was a one-point victory, 21 to 20, ending the All Blacks' 15 game winning streak.",
     [
      "Sokɔɔ a etwa to yɛ pɔint-biako, 21 kɔ si 20, na ɛmaa All Black nkunim a wɔdi toatoaa so 15 ba awiee."
     ]
    ],
    [
     "Say in Twi: Organisers of the protest said about 100,000 people turned up in German cities such as Berlin, Cologne, Hamburg, and Hanover.",
     [
      "Wɔn wɔyɛɛ ɔyɛkyerɛ no ho ntotoe no kyerɛ sɛ nnipa a wɔde wɔn ho hyɛɛ ɔyɛkyerɛ no mu no wɔ German nkuro te sɛ Berlin, Cologne, Hamburg ne Hanover ano si 100,000."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Figures",
   "lines": [
    [
     "A",
     "Wɔ Berlin no, apolisifo asusuw nipa dowdow bɛyɛ mpem asia ne ahanum(6,500) a wɔyɛ asɔretiafo.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "B",
     "Wɔn wɔyɛɛ ɔyɛkyerɛ no ho ntotoe no kyerɛ sɛ nnipa a wɔde wɔn ho hyɛɛ ɔyɛkyerɛ no mu no wɔ German nkuro te sɛ Berlin, Cologne, Hamburg ne Hanover ano si 100,000.",
     "Organisers of the protest said about 100,000 people turned up in German cities such as Berlin, Cologne, Hamburg, and Hanover."
    ],
    [
     "A",
     "Asase a ani yɛ abotan no mu duru bɛyɛ 70 km wɔ ne nkyɛn mu na emu duru yɛ 100 km wɔ akyirikyiri.",
     "The crust is about 70 km thick on the near side and 100 km thick on the far side."
    ],
    [
     "B",
     "Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran.",
     "Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran."
    ],
    [
     "A",
     "Sokɔɔ a etwa to yɛ pɔint-biako, 21 kɔ si 20, na ɛmaa All Black nkunim a wɔdi toatoaa so 15 ba awiee.",
     "The final score was a one-point victory, 21 to 20, ending the All Blacks' 15 game winning streak."
    ],
    [
     "B",
     "Medaase!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "How many protestors did the police estimate in Berlin?",
     "a": [
      "6,500"
     ]
    },
    {
     "q": "What was the final score?",
     "a": [
      "21 to 20"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Wɔ Berlin no, apolisifo asusuw nipa dowdow bɛyɛ mpem asia ne ahanum(6,500) a wɔyɛ asɔretiafo. Wɔn wɔyɛɛ ɔyɛkyerɛ no ho ntotoe no kyerɛ sɛ nnipa a wɔde wɔn ho hyɛɛ ɔyɛkyerɛ no mu no wɔ German nkuro te sɛ Berlin, Cologne, Hamburg ne Hanover ano si 100,000.",
     "In Berlin, police estimated 6,500 protestors. Organisers of the protest said about 100,000 people turned up in German cities such as Berlin, Cologne, Hamburg, and Hanover."
    ],
    [
     "Asase a ani yɛ abotan no mu duru bɛyɛ 70 km wɔ ne nkyɛn mu na emu duru yɛ 100 km wɔ akyirikyiri.",
     "The crust is about 70 km thick on the near side and 100 km thick on the far side."
    ],
    [
     "Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran. Sokɔɔ a etwa to yɛ pɔint-biako, 21 kɔ si 20, na ɛmaa All Black nkunim a wɔdi toatoaa so 15 ba awiee.",
     "Goats seem to have been first domesticated roughly 10,000 years ago in the Zagros Mountains of Iran. The final score was a one-point victory, 21 to 20, ending the All Blacks' 15 game winning streak."
    ]
   ],
   "qs": [
    {
     "q": "How thick is the crust on the far side?",
     "a": [
      "100 km"
     ]
    },
    {
     "q": "When were goats first domesticated, according to the text?",
     "a": [
      "roughly 10,000 years ago"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short digest of figures: an estimate of a crowd, a measurement with bɛyɛ, a date in years and a score. Use the patterns from this unit and keep each sentence to one figure. Aim for about 80 to 150 words if you can.",
   "sub": "A good digest puts bɛyɛ before an estimated figure, uses ano si for a total, and states a score with the figures and nkunim.",
   "use": [
    "bɛyɛ",
    "nkunim"
   ],
   "model": [
    "Wɔ Berlin no, apolisifo asusuw nipa dowdow bɛyɛ mpem asia ne ahanum(6,500) a wɔyɛ asɔretiafo. Asase a ani yɛ abotan no mu duru bɛyɛ 70 km wɔ ne nkyɛn mu na emu duru yɛ 100 km wɔ akyirikyiri. Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran. Sokɔɔ a etwa to yɛ pɔint-biako, 21 kɔ si 20, na ɛmaa All Black nkunim a wɔdi toatoaa so 15 ba awiee.",
    "The model quotes four attested sentences, one for each pattern: a police estimate, a measurement, a date in years and a score."
   ]
  }
 }
]);
