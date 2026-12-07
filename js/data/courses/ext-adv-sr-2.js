import { advBlock } from './_adv.js';

// Serbian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SR_2 = advBlock('sr', 36, [
 {
  "level": "A1",
  "title": "Ne, niko, nikad: saying no",
  "goal": "Negate sentences with ne, nisam, niko, nikad and ništa.",
  "can": [
   "Put ne before the verb: Ne vidim ništa",
   "Use niko, nikad and ništa together with a negated verb",
   "Say nisam for “I am not”"
  ],
  "words": [
   [
    "niko",
    "nobody",
    "pron"
   ],
   [
    "ništa",
    "nothing",
    "pron"
   ],
   [
    "nikome",
    "to nobody",
    "pron"
   ],
   [
    "nisam",
    "I am not",
    "v"
   ],
   [
    "video",
    "seen (masculine)",
    "v"
   ],
   [
    "vidim",
    "I see",
    "v"
   ],
   [
    "znam",
    "I know",
    "v"
   ],
   [
    "razumem",
    "I understand",
    "v"
   ],
   [
    "slažem",
    "I agree",
    "v"
   ],
   [
    "reci",
    "say (imperative)",
    "v"
   ],
   [
    "skoro",
    "almost",
    "adv"
   ],
   [
    "želim",
    "I want",
    "v"
   ]
  ],
  "grammar": {
   "title": "Negation with ne, niko, nikad and ništa",
   "summary": "Serbian negates with ne before the verb: Ne vidim ništa means “I don’t see anything.”",
   "body": [
    "The particle **ne** stands directly before the verb: **Ne vidim** ništa (“I don’t see anything”) and **Ne znam** skoro ništa o tebi (“I know almost nothing about you”). Do not move it to the end of the sentence.",
    "The verb “to be” has a fused negative form: **Nisam** bogata (“I’m not rich”). The negative word can come first and the verb is still negated: **Ništa nisam** video (“I haven’t seen a thing”).",
    "Words that start with **ni-** such as **niko** (nobody), **nikad** (never) and **ništa** (nothing) are used together with a negated verb: **Niko me ne zna** u Bostonu (“Nobody knows me in Boston”) and **Nikad ne reci nikad** (“Never say never”). Serbian therefore has a double negative where English has one.",
    "Use **Ne** alone for a short refusal and add the verb you reject: **Ne slažem se** (“I disagree”)."
   ],
   "ex": [
    [
     "Ne vidim ništa.",
     "I don't see anything."
    ],
    [
     "Ništa nisam video.",
     "I haven't seen a thing."
    ],
    [
     "Niko me ne zna u Bostonu.",
     "Nobody knows me in Boston."
    ],
    [
     "Nikad ne reci nikad.",
     "Never say never."
    ],
    [
     "Nisam bogata.",
     "I'm not rich."
    ],
    [
     "Ne znam skoro ništa o tebi.",
     "I know almost nothing about you."
    ]
   ],
   "drills": [
    [
     "Say in Serbian: I don't see anything.",
     [
      "Ne vidim ništa."
     ]
    ],
    [
     "Say in Serbian: I haven't seen a thing.",
     [
      "Ništa nisam video."
     ]
    ],
    [
     "Say in Serbian: Nobody knows me in Boston.",
     [
      "Niko me ne zna u Bostonu."
     ]
    ],
    [
     "Say in Serbian: Never say never.",
     [
      "Nikad ne reci nikad."
     ]
    ],
    [
     "Say in Serbian (a woman speaking): I'm not rich.",
     [
      "Nisam bogata."
     ]
    ],
    [
     "Say in Serbian: I disagree.",
     [
      "Ne slažem se."
     ]
    ]
   ],
   "mistake": [
    "Niko me zna u Bostonu.",
    "Niko me ne zna u Bostonu.",
    "With niko the verb still needs ne: Niko me ne zna."
   ]
  },
  "dialogue": {
   "title": "Ne želim ništa",
   "lines": [
    [
     "A",
     "Ne želim ništa od tebe.",
     "I don't want anything from you."
    ],
    [
     "B",
     "Ne razumem.",
     "I don't understand."
    ],
    [
     "A",
     "Ne znam skoro ništa o tebi.",
     "I know almost nothing about you."
    ],
    [
     "B",
     "Niko me ne zna u Bostonu.",
     "Nobody knows me in Boston."
    ],
    [
     "A",
     "Ne slažem se.",
     "I disagree."
    ],
    [
     "B",
     "Nikad ne reci nikad.",
     "Never say never."
    ]
   ],
   "qs": [
    {
     "q": "What does A want from B?",
     "a": [
      "nothing",
      "Nothing"
     ]
    },
    {
     "q": "Who does not know B in Boston?",
     "a": [
      "nobody",
      "no one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you do not see, do not know and never do. Use ne, niko, nikad and ništa as in the unit.",
   "sub": "A good answer puts ne before every verb and uses at least one of niko, nikad or ništa with it.",
   "use": [
    "niko",
    "ništa"
   ],
   "model": [
    "Nisam bogata. Ne znam nikoga u ovom gradu. Niko me ne zove. Ništa ne vidim bez svetla. Nikad ne pijem kafu. Ne znam skoro ništa o tebi.",
    "The model puts ne or nisam before every verb and combines it with niko, nikoga, ništa and nikad."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal ti and polite Vi: molim te, molim vas",
  "goal": "Choose between informal ti and polite Vi forms when you ask for something.",
  "can": [
   "Use molim te with an informal imperative: dođi",
   "Use molim vas with the -ite imperative: dođite",
   "Write polite Vas and Vi with a capital"
  ],
  "words": [
   [
    "dođite",
    "come (polite)",
    "v"
   ],
   [
    "budi",
    "be (informal)",
    "v"
   ],
   [
    "budite",
    "be (polite)",
    "v"
   ],
   [
    "iskrena",
    "honest (feminine)",
    "adj"
   ],
   [
    "iskreni",
    "honest (plural or polite)",
    "adj"
   ],
   [
    "trenutak",
    "moment",
    "n"
   ],
   [
    "sačekaj",
    "wait (informal)",
    "v"
   ],
   [
    "sedite",
    "sit (polite)",
    "v"
   ],
   [
    "požuri",
    "hurry (informal)",
    "v"
   ],
   [
    "ponovite",
    "repeat (polite)",
    "v"
   ],
   [
    "vas",
    "you (polite or plural)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Molim te or molim vas: informal and polite address",
   "summary": "To a friend say Molim te, dođi; to someone you address politely say Molim vas, dođite (“Please come”).",
   "body": [
    "Serbian has an informal “you” (**ti**) and a polite “you” (**Vi**). The word after **molim** shows which one you use: **Molim te**, dođi is informal and **Molim vas**, dođite is polite; both mean “Please come.”",
    "The imperative changes as well. With ti it is short: **dođi**, **sačekaj**, **požuri**, **budi**. With Vi it ends in **-ite**: **dođite**, **sedite**, **budite**. Compare **Molim te, budi iskrena prema meni** with **Molim Vas, budite iskreni prema meni** (both “Please be honest with me”).",
    "In writing the polite pronoun can be capitalised: **Sedite, molim Vas.** The same request can also be written with a small letter: **Samo trenutak, molim vas.**",
    "The polite phrase can follow the request instead of coming first: **Glasnije, molim vas** (“Louder, please”). The informal version keeps te: **Još samo jednu, molim te.**"
   ],
   "ex": [
    [
     "Molim te, dođi.",
     "Please come."
    ],
    [
     "Molim vas, dođite.",
     "Please come."
    ],
    [
     "Molim te, budi iskrena prema meni.",
     "Please be honest with me."
    ],
    [
     "Molim Vas, budite iskreni prema meni.",
     "Please be honest with me."
    ],
    [
     "Samo trenutak, molim vas.",
     "Just one moment, please."
    ],
    [
     "Molim te, sačekaj još malo.",
     "Please wait a while longer."
    ]
   ],
   "drills": [
    [
     "To a friend, say in Serbian: Please come.",
     [
      "Molim te, dođi."
     ]
    ],
    [
     "To a stranger, say in Serbian: Please come.",
     [
      "Molim vas, dođite."
     ]
    ],
    [
     "To a friend, say: Please be honest with me.",
     [
      "Molim te, budi iskrena prema meni."
     ]
    ],
    [
     "To a stranger, say: Please be honest with me.",
     [
      "Molim Vas, budite iskreni prema meni."
     ]
    ],
    [
     "To a clerk, say: Just one moment, please.",
     [
      "Samo trenutak, molim vas."
     ]
    ],
    [
     "To a friend, say: Please wait a while longer.",
     [
      "Molim te, sačekaj još malo."
     ]
    ]
   ],
   "mistake": [
    "Molim te, dođite.",
    "Molim te, dođi.",
    "Molim te goes with the short informal dođi; the -ite form dođite goes with molim vas."
   ]
  },
  "dialogue": {
   "title": "U kancelariji",
   "lines": [
    [
     "A",
     "Dobro veče.",
     "Good evening."
    ],
    [
     "B",
     "Dobro veče. Sedite, molim Vas.",
     "Good evening. Sit back down, please."
    ],
    [
     "A",
     "Samo trenutak, molim vas.",
     "Just one moment, please."
    ],
    [
     "B",
     "Molim vas, budite iskreni sa mnom.",
     "Please be honest with me."
    ],
    [
     "A",
     "Glasnije, molim vas.",
     "Louder, please."
    ],
    [
     "B",
     "Hvala vam.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A to do first?",
     "a": [
      "to sit",
      "sit down"
     ]
    },
    {
     "q": "Do A and B address each other with ti or Vi?",
     "a": [
      "Vi",
      "polite Vi",
      "the polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask a close friend to come to your place. Use the informal form.",
    "criteria": [
     "Uses molim te",
     "Uses the short imperative dođi",
     "Does not use dođite"
    ],
    "model": [
     "Molim te, dođi.",
     "Please come."
    ],
    "evidence": [
     "Molim te, dođi.",
     "Please come."
    ]
   },
   {
    "prompt": "You invite a guest you address politely to come in. Use the polite form.",
    "criteria": [
     "Uses molim vas",
     "Uses the -ite imperative dođite"
    ],
    "model": [
     "Molim vas, dođite.",
     "Please come."
    ],
    "evidence": [
     "Molim vas, dođite.",
     "Please come."
    ]
   },
   {
    "prompt": "You ask a customer you do not know to sit down. Be polite.",
    "criteria": [
     "Uses the -ite imperative sedite",
     "Ends with molim Vas"
    ],
    "model": [
     "Sedite, molim Vas.",
     "Sit back down, please."
    ],
    "evidence": [
     "Sedite, molim Vas.",
     "Sit back down, please."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: ti or Vi in apologies, questions and possessives",
  "goal": "Keep the same address form (ti or Vi) across apologies, polite questions and possessives.",
  "can": [
   "Apologise with Izvini (ti) or Izvinite (Vi)",
   "Ask Možeš li … molim te or Možete li … molim vas",
   "Choose tvoj or vaš to match the address form"
  ],
  "words": [
   [
    "izvini",
    "sorry (informal)",
    "v"
   ],
   [
    "dodaš",
    "you pass (informal)",
    "v"
   ],
   [
    "odvedete",
    "you take (polite)",
    "v"
   ],
   [
    "rečnik",
    "dictionary",
    "n"
   ],
   [
    "vaša",
    "your (polite)",
    "adj"
   ],
   [
    "tvoja",
    "your (informal)",
    "adj"
   ],
   [
    "muzika",
    "music",
    "n"
   ],
   [
    "pomoć",
    "help",
    "n"
   ],
   [
    "vodu",
    "water",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: ti and Vi across the sentence",
   "summary": "Izvini, što kasnim is for a friend and Izvinite što kasnim is for someone you address politely; the possessive, the question and the verb follow the same choice.",
   "body": [
    "Keep one address form through the whole exchange. For apologies, **Izvini** (ti) and **Izvinite** (Vi): **Izvini što sam uopšte probao** (“I’m sorry I even tried”) and **Izvinite što kasnim** (“Sorry I’m late”).",
    "Questions with “can you” follow the same pattern: **Možeš li da mi dodaš vodu, molim te?** is informal and **Možete li da me odvedete kući, molim vas?** is polite. The verb ending **-š** shows ti and **-te** shows Vi.",
    "Possessives agree in register: **tvoja** for ti and **vaša** for Vi. Compare **Zaista mi se sviđa tvoja muzika** (informal) and **Stvarno mi se sviđa vaša muzika** (polite), both “I really like your music”.",
    "The same applies to the thing you need: **Treba nam tvoja pomoć** (ti) and **Treba nam vaša pomoć** (Vi). Choose once and do not switch in the same sentence."
   ],
   "ex": [
    [
     "Izvini što sam uopšte probao.",
     "I'm sorry I even tried."
    ],
    [
     "Izvinite što kasnim.",
     "Sorry I'm late."
    ],
    [
     "Možeš li da mi dodaš vodu, molim te?",
     "Could you pass me the water, please?"
    ],
    [
     "Možete li da me odvedete kući, molim vas?",
     "Could you take me home, please?"
    ],
    [
     "Zaista mi se sviđa tvoja muzika.",
     "I really like your music."
    ],
    [
     "Stvarno mi se sviđa vaša muzika.",
     "I really like your music."
    ]
   ],
   "drills": [
    [
     "To a friend, say: I’m sorry I even tried.",
     [
      "Izvini što sam uopšte probao."
     ]
    ],
    [
     "To a teacher you address politely, say: Sorry I’m late.",
     [
      "Izvinite što kasnim."
     ]
    ],
    [
     "To a friend, ask: Could you pass me the water, please?",
     [
      "Možeš li da mi dodaš vodu, molim te?"
     ]
    ],
    [
     "To a stranger, ask: Could you take me home, please?",
     [
      "Možete li da me odvedete kući, molim vas?"
     ]
    ],
    [
     "To a friend, say: I really like your music.",
     [
      "Zaista mi se sviđa tvoja muzika."
     ]
    ],
    [
     "To a stranger, say: I really like your music.",
     [
      "Stvarno mi se sviđa vaša muzika."
     ]
    ]
   ],
   "mistake": [
    "Izvinite što kasnim, molim te.",
    "Izvinite što kasnim, molim vas.",
    "Izvinite is polite, so the closing molim vas matches; molim te is informal."
   ]
  },
  "dialogue": {
   "title": "Na sastanku",
   "lines": [
    [
     "A",
     "Izvinite što kasnim.",
     "Sorry I'm late."
    ],
    [
     "B",
     "Možete li da nam pomognete?",
     "Can you give us a hand?"
    ],
    [
     "A",
     "Treba nam vaša pomoć.",
     "We need your help."
    ],
    [
     "B",
     "Stvarno mi se sviđa vaša muzika.",
     "I really like your music."
    ],
    [
     "A",
     "Možete li da nam kažete još?",
     "Could you tell us more?"
    ],
    [
     "B",
     "Hvala vam.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Why does A apologise?",
     "a": [
      "for being late",
      "A is late"
     ]
    },
    {
     "q": "Do the speakers use ti or Vi?",
     "a": [
      "Vi",
      "polite Vi"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You arrive late to a meeting with people you address politely. Apologise.",
    "criteria": [
     "Uses Izvinite, not Izvini",
     "Mentions being late with kasnim"
    ],
    "model": [
     "Izvinite što kasnim.",
     "Sorry I'm late."
    ],
    "evidence": [
     "Izvinite što kasnim.",
     "Sorry I'm late."
    ]
   },
   {
    "prompt": "You ask a close friend at dinner to pass you the water.",
    "criteria": [
     "Uses the informal Možeš li",
     "Ends with molim te"
    ],
    "model": [
     "Možeš li da mi dodaš vodu, molim te?",
     "Could you pass me the water, please?"
    ],
    "evidence": [
     "Možeš li da mi dodaš vodu, molim te?",
     "Could you pass me the water, please?"
    ]
   },
   {
    "prompt": "You ask a stranger in a taxi to take you home. Be polite.",
    "criteria": [
     "Uses Možete li",
     "Ends with molim vas"
    ],
    "model": [
     "Možete li da me odvedete kući, molim vas?",
     "Could you take me home, please?"
    ],
    "evidence": [
     "Možete li da me odvedete kući, molim vas?",
     "Could you take me home, please?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Upravo, konačno, nikada više: marking the moment",
  "goal": "Mark when something happens with upravo, konačno and nikada više.",
  "can": [
   "Say that something has just happened with upravo",
   "Say finally with konačno",
   "Say never again with nikada više"
  ],
  "words": [
   [
    "konačno",
    "finally",
    "adv"
   ],
   [
    "večerali",
    "had dinner (plural)",
    "v"
   ],
   [
    "novine",
    "newspaper",
    "n"
   ],
   [
    "sednem",
    "I sit down",
    "v"
   ],
   [
    "pročitam",
    "I read (through)",
    "v"
   ],
   [
    "složio",
    "agreed (masculine)",
    "v"
   ],
   [
    "otkrije",
    "reveals",
    "v"
   ],
   [
    "tajnu",
    "secret (accusative)",
    "n"
   ],
   [
    "zaspala",
    "fell asleep (feminine)",
    "v"
   ],
   [
    "srela",
    "met (feminine)",
    "v"
   ],
   [
    "nikada",
    "never",
    "adv"
   ],
   [
    "našao",
    "found (masculine)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Marking the moment: upravo, konačno, nikada više",
   "summary": "Upravo smo večerali means “We just ate dinner”; konačno adds the sense of “at last.”",
   "body": [
    "**Upravo** places an event right before now: **Upravo smo večerali** (“We just ate dinner”) and **Da li si je upravo srela?** (“Did you just meet her?”). It also fits a past thought: **Upravo sam mislio na tebe** (“I was just thinking about you”).",
    "**Konačno** means “finally” and marks something long awaited: **Konačno je zaspala** (“She finally fell asleep”) and **Tom se konačno složio da otkrije tajnu Meri** (“Tom finally agreed to let Mary in on the secret”). It can stand first in a clause or after the subject.",
    "To say you will never do something again, use **nikada više** with a negated future: **Nikada je više neću videti** (“Never will I see her again”).",
    "Place these adverbs next to the verb they colour: **Konačno sam našao vremena da sednem i pročitam novine** (“I finally found time to sit down and read the newspaper”)."
   ],
   "ex": [
    [
     "Upravo smo večerali.",
     "We just ate dinner."
    ],
    [
     "Da li si je upravo srela?",
     "Did you just meet her?"
    ],
    [
     "Konačno je zaspala.",
     "She finally fell asleep."
    ],
    [
     "Tom se konačno složio da otkrije tajnu Meri.",
     "Tom finally agreed to let Mary in on the secret."
    ],
    [
     "Nikada je više neću videti.",
     "Never will I see her again."
    ],
    [
     "Konačno sam našao vremena da sednem i pročitam novine.",
     "I finally found time to sit down and read the newspaper."
    ]
   ],
   "drills": [
    [
     "Say in Serbian: We just ate dinner.",
     [
      "Upravo smo večerali."
     ]
    ],
    [
     "Say in Serbian: Did you just meet her?",
     [
      "Da li si je upravo srela?"
     ]
    ],
    [
     "Say in Serbian: She finally fell asleep.",
     [
      "Konačno je zaspala."
     ]
    ],
    [
     "Say in Serbian: Never will I see her again.",
     [
      "Nikada je više neću videti."
     ]
    ],
    [
     "Say in Serbian: I was just thinking about you.",
     [
      "Upravo sam mislio na tebe."
     ]
    ]
   ],
   "mistake": [
    "Nikada je više ću videti.",
    "Nikada je više neću videti.",
    "With nikada the verb must be negated: neću videti, not ću videti."
   ]
  },
  "dialogue": {
   "title": "Konačno!",
   "lines": [
    [
     "A",
     "Konačno je zaspala.",
     "She finally fell asleep."
    ],
    [
     "B",
     "Konačno!",
     "Finally!"
    ],
    [
     "A",
     "Upravo smo večerali.",
     "We just ate dinner."
    ],
    [
     "B",
     "Upravo sam mislio na tebe.",
     "I was just thinking about you."
    ],
    [
     "A",
     "Tom se konačno složio da otkrije tajnu Meri.",
     "Tom finally agreed to let Mary in on the secret."
    ],
    [
     "B",
     "Nikada je više neću videti.",
     "Never will I see her again."
    ]
   ],
   "qs": [
    {
     "q": "Who finally fell asleep?",
     "a": [
      "she",
      "a woman",
      "the girl"
     ]
    },
    {
     "q": "What did Tom finally agree to?",
     "a": [
      "to reveal the secret to Mary",
      "to let Mary in on the secret"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words about something that has just happened and something that finally happened. Use upravo, konačno and nikada više.",
   "sub": "A good answer uses upravo for a very recent event and konačno for a long-awaited one.",
   "use": [
    "konačno",
    "nikada"
   ],
   "model": [
    "Upravo smo večerali i u kući je konačno tišina. Ćerka je zaspala pre pet minuta, posle tri priče i dve čaše vode. Muž pere sudove, a ja sedim za stolom i pišem ti ovo pismo. Imam lepu vest: konačno sam našla posao! Tražila sam ga skoro godinu dana i već sam mislila da nikada neću uspeti. Jutros me je pozvala direktorka jedne male škole i rekla da mogu da počnem u ponedeljak. Upravo sam htela da odustanem kada je zazvonio telefon. Odmah sam pozvala majku, koja je plakala od sreće. Predavaću francuski, baš ono što sam oduvek želela. Znaš koliko sam se plašila razgovora za posao. E pa, nikada više neću reći da nemam sreće. Sada me čeka drugi problem: nemam šta da obučem! Dođi u subotu da zajedno idemo u kupovinu.",
    "The model marks very recent events with upravo, the long-awaited ones with konačno, and turns nikada više into a promise. It is a letter to a close friend, so ti is used throughout."
   ]
  }
 }
]);
