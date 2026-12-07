import { advBlock } from './_adv.js';

// Hungarian B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HU_4 = advBlock('hu', 48, [
 {
  "level": "A2",
  "title": "Hívj fel! Phone calls and messages",
  "goal": "Make and answer a simple phone call, ask someone to call back, and leave a message.",
  "can": [
   "Say I’ll call you with -lak: Hamarosan felhívlak.",
   "Ask a friend to call: Hívj fel az irodában! Kérlek, hívj vissza!",
   "Leave a message with -nak / -nek: Hagyhatok Tomnak egy üzenetet?"
  ],
  "words": [
   [
    "felhív",
    "to call, to phone (someone)",
    "v"
   ],
   [
    "felhívlak",
    "I’ll call you (to one friend)",
    "v"
   ],
   [
    "hívj vissza",
    "call back! (to a friend)",
    "phrase"
   ],
   [
    "telefon",
    "telephone",
    "n"
   ],
   [
    "telefonszám",
    "phone number",
    "n"
   ],
   [
    "üzenet",
    "message",
    "n"
   ],
   [
    "csörög",
    "to ring",
    "v"
   ],
   [
    "téves szám",
    "wrong number",
    "phrase"
   ],
   [
    "hamarosan",
    "soon",
    "adv"
   ],
   [
    "később",
    "later",
    "adv"
   ],
   [
    "telefonon",
    "on the phone, by phone",
    "adv"
   ],
   [
    "megkap",
    "to get, to receive",
    "v"
   ],
   [
    "irodában",
    "in the office",
    "n"
   ]
  ],
  "grammar": {
   "title": "Phoning people: felhív, felhívlak, hívj fel",
   "summary": "felhív means to call someone; its first part, fel, moves behind the verb in a request: Hívj fel az irodában! (Call me at the office!)",
   "body": [
    "The person or place you call is the object and takes **-t**: **Felhívtam a kórházat.** (I’ve called the hospital.) **Felhívom a férjemet.** (I’ll call my husband.) Because you call a definite person or place, the verb has its definite form: felhívom, not felhívok.",
    "When “I” call “you” (a friend), the verb ends in **-lak**: **Holnap hívlak.** (I’ll call you tomorrow.) **Hamarosan felhívlak.** (I’ll call you soon.) One word says I, call and you.",
    "In a request, **fel** and **vissza** come after the verb: **Hívj fel az irodában!** (Call me at the office!) **Kérlek, hívj vissza!** (Please call me back.) The same happens with ne: **Tíz óra után ne hívjál fel!** (Don’t call me after ten o’clock.) hívj and hívjál are two forms of the same request.",
    "The person who gets a message takes **-nak / -nek**: **Hagyhatok Tomnak egy üzenetet?** (Can I leave Tom a message?) If someone has called the wrong person, say: **Elnézést, téves szám!** (Sorry, wrong number.)"
   ],
   "ex": [
    [
     "Felhívtam a kórházat.",
     "I’ve called the hospital."
    ],
    [
     "Hamarosan felhívlak.",
     "I’ll call you soon."
    ],
    [
     "Hívj fel az irodában!",
     "Call me at the office!"
    ],
    [
     "Kérlek, hívj vissza!",
     "Please call me back."
    ],
    [
     "Hagyhatok Tomnak egy üzenetet?",
     "Can I leave Tom a message?"
    ],
    [
     "Elnézést, téves szám!",
     "Sorry, wrong number."
    ]
   ],
   "drills": [
    [
     "Say to a friend: Please call me back. (Begin with Kérlek.)",
     [
      "Kérlek, hívj vissza!"
     ]
    ],
    [
     "Say to a friend: I’ll call you soon. (hamarosan + fel…)",
     [
      "Hamarosan felhívlak."
     ]
    ],
    [
     "Say in Hungarian: Can I leave Tom a message? (Hagyhatok …)",
     [
      "Hagyhatok Tomnak egy üzenetet?",
      "Hagyhatok egy üzenetet Tomnak?"
     ]
    ],
    [
     "Say in Hungarian: Sorry, wrong number. (Elnézést, …)",
     [
      "Elnézést, téves szám!"
     ]
    ],
    [
     "Say to a friend: Call me at the office!",
     [
      "Hívj fel az irodában!"
     ]
    ],
    [
     "Say in Hungarian: We spoke on the phone. (one word for “on the phone”, placed first)",
     [
      "Telefonon beszéltünk."
     ]
    ]
   ],
   "mistake": [
    "Kérlek, visszahívj!",
    "Kérlek, hívj vissza!",
    "In a request the first part of the verb (vissza, fel) goes behind the verb."
   ]
  },
  "dialogue": {
   "title": "Ki beszél?",
   "lines": [
    [
     "A",
     "Jó napot! Beszélhetnék Tommal?",
     "Hello! Could I speak to Tom?"
    ],
    [
     "B",
     "Sajnálom, Tom most nincs itthon. Ki beszél?",
     "I’m sorry, Tom isn’t at home now. Who’s speaking?"
    ],
    [
     "A",
     "Mary vagyok. Hagyhatok Tomnak egy üzenetet?",
     "This is Mary. Can I leave Tom a message?"
    ],
    [
     "B",
     "Igen, természetesen.",
     "Yes, of course."
    ],
    [
     "A",
     "Kérem, mondja meg neki, hogy hívjon fel az irodában.",
     "Please tell him to call me at the office."
    ],
    [
     "B",
     "Rendben. Tudja Tom az ön telefonszámát?",
     "All right. Does Tom know your phone number?"
    ],
    [
     "A",
     "Igen, tudja. Köszönöm szépen!",
     "Yes, he does. Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Where should Tom call Mary?",
     "a": [
      "at the office",
      "the office",
      "at her office"
     ]
    },
    {
     "q": "Why can’t Mary speak to Tom?",
     "a": [
      "he is not at home",
      "he isn’t at home",
      "Tom is not at home"
     ]
    }
   ]
  },
  "text": {
   "title": "Mari nem hív vissza",
   "kind": "Story",
   "paras": [
    [
     "Tegnap este felhívtam Marit, de nem vette fel a telefont. Hagytam neki egy üzenetet: „Szia, Mari! Kérlek, hívj vissza!”",
     "Yesterday evening I called Mari, but she didn’t answer the phone. I left her a message: “Hi, Mari! Please call me back!”"
    ],
    [
     "Ma reggel csörgött a telefonom, de nem Mari volt az. Egy férfi Tomival akart beszélni. „Elnézést, téves szám!” – mondtam.",
     "This morning my phone rang, but it wasn’t Mari. A man wanted to speak to Tomi. “Sorry, wrong number!” I said."
    ],
    [
     "Délután végre Mari is telefonált. Tegnap nem működött a telefonja, és csak ma kapta meg az üzenetemet. Holnap négykor találkozunk a kávézóban.",
     "In the afternoon Mari finally called too. Her phone wasn’t working yesterday, and she only got my message today. We’re meeting at four tomorrow in the café."
    ]
   ],
   "qs": [
    {
     "q": "Who did the man on the phone want to speak to?",
     "a": [
      "Tomi",
      "Tom"
     ]
    },
    {
     "q": "Why didn’t Mari call back yesterday?",
     "a": [
      "her phone was not working",
      "her phone wasn’t working",
      "her phone didn’t work"
     ]
    },
    {
     "q": "When will they meet?",
     "a": [
      "tomorrow at four",
      "at four tomorrow",
      "at four"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You called a friend, but there was no answer. Write a message (6–8 sentences): say that you called, why, and when your friend can call you back.",
   "sub": "A greeting, a past-tense sentence with hív or felhív, one reason, and a request with hívj vissza.",
   "use": [
    "hívj vissza",
    "később",
    "irodában"
   ],
   "model": [
    "Szia, Tomi! Ma délután kétszer hívtalak, de nem vetted fel a telefont. Szeretnék holnap moziba menni veled. Van egy új magyar film, és azt mondják, nagyon jó. Most még az irodában vagyok, de később otthon leszek. Kérlek, hívj vissza este hétkor! Ha nem tudsz telefonálni, írj egy üzenetet! Mari",
    "Says “I called you” in one word (hívtalak), gives the reason and the time, and puts vissza after the verb."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Az eső miatt: cause and effect",
  "goal": "Link causes and results precisely, choosing between a noun with miatt and a clause with mert or mivel.",
  "can": [
   "Give a cause as a noun: Az eső miatt késtem el.",
   "Name a good cause with köszönhetően and a serious one with következtében.",
   "Link back to the previous sentence with emiatt."
  ],
  "words": [
   [
    "miatt",
    "because of",
    "prep"
   ],
   [
    "emiatt",
    "because of this, for this reason",
    "adv"
   ],
   [
    "miattad",
    "because of you; about you",
    "adv"
   ],
   [
    "következtében",
    "as a result of",
    "prep"
   ],
   [
    "köszönhetően",
    "thanks to",
    "adv"
   ],
   [
    "köszönhető",
    "due to, owed to",
    "adj"
   ],
   [
    "következmény",
    "consequence",
    "n"
   ],
   [
    "okoz",
    "to cause",
    "v"
   ],
   [
    "mivel",
    "since, as (giving a reason)",
    "conj"
   ],
   [
    "aggódik",
    "to worry",
    "v"
   ],
   [
    "baleset",
    "accident",
    "n"
   ],
   [
    "forgalom",
    "traffic",
    "n"
   ],
   [
    "vihar",
    "storm",
    "n"
   ],
   [
    "elmarad",
    "to be cancelled, not to take place",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause as a noun: miatt, következtében, köszönhetően",
   "summary": "miatt stands after the noun that names the cause: Az eső miatt késtem el. (I was late because of the rain.)",
   "body": [
    "**mert** and **mivel** introduce a clause with its own verb; **miatt** follows a noun. Compare **Mivel vasárnap volt, nem keltem fel korán.** (As it was Sunday, I didn’t get up early.) with **Az eső miatt késtem el.** (I was late because of the rain.) In the second sentence the cause is the focus, so it stands right before the verb and the prefix el follows the verb.",
    "With a person, use the personal forms: **Miattad késtünk.** (We’re late because of you.) After **aggódik**, miatt names what you worry about: **Tom mindig a pénz miatt aggódik.** (Tom always worries about money.)",
    "**emiatt** points back to something already said: **Nem érzem magam bűnösnek emiatt.** (I don’t feel guilty about that.) At the start of a sentence it links a result to the sentence before without repeating the cause.",
    "**következtében** (as a result of) belongs to reports and serious events: **Sokan elvesztették otthonaikat a földrengés következtében.** (Many people lost their homes after the earthquake.)",
    "With **köszönhető** (due to) and **köszönhetően** (thanks to) the cause takes **-nak / -nek**: **A sikere részben a szerencsének köszönhető.** (His success was due in part to good luck.) Both are related to köszön (to thank), so keep them for good results; for an accident choose miatt or következtében."
   ],
   "ex": [
    [
     "Az eső miatt késtem el.",
     "I was late because of the rain."
    ],
    [
     "Nem tudtam aludni a zaj miatt.",
     "I could not sleep because of the noise."
    ],
    [
     "Mivel vasárnap volt, nem keltem fel korán.",
     "As it was Sunday, I didn’t get up early."
    ],
    [
     "Sokan elvesztették otthonaikat a földrengés következtében.",
     "Many people lost their homes after the earthquake."
    ],
    [
     "A sikere részben a szerencsének köszönhető.",
     "His success was due in part to good luck."
    ],
    [
     "A földrengés jelentős károkat okozott.",
     "The earthquake caused considerable damage."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian, with the cause first and in focus: I was late because of the rain. (elkésik)",
     [
      "Az eső miatt késtem el."
     ]
    ],
    [
     "Say in Hungarian, starting with Nem tudtam: I could not sleep because of the noise.",
     [
      "Nem tudtam aludni a zaj miatt.",
      "Nem tudtam a zaj miatt aludni."
     ]
    ],
    [
     "Ask in Hungarian: What caused the accident? (okoz)",
     [
      "Mi okozta a balesetet?"
     ]
    ],
    [
     "Say to a friend: I was worried about you. (past of aggódik + one word)",
     [
      "Aggódtam miattad."
     ]
    ],
    [
     "Say in Hungarian: His success was due in part to good luck. (A sikere részben …)",
     [
      "A sikere részben a szerencsének köszönhető."
     ]
    ],
    [
     "Say in Hungarian: The train was late because of an accident. (A vonat …)",
     [
      "A vonat egy baleset miatt késett.",
      "A vonat baleset miatt késett."
     ]
    ]
   ],
   "mistake": [
    "Elkéstem, mert az eső.",
    "Az eső miatt késtem el.",
    "mert needs a clause with a verb; a bare noun as the cause takes miatt after it."
   ]
  },
  "dialogue": {
   "title": "Áll a forgalom",
   "lines": [
    [
     "A",
     "Végre itt vagy! Kezdtem aggódni miattad.",
     "You’re here at last! I was beginning to worry about you."
    ],
    [
     "B",
     "Ne haragudj! Egy baleset miatt állt a forgalom.",
     "Sorry! The traffic was at a standstill because of an accident."
    ],
    [
     "A",
     "Mi okozta a balesetet?",
     "What caused the accident?"
    ],
    [
     "B",
     "Azt mondják, hogy a jég. Reggel nagyon csúszós volt az út.",
     "They say it was the ice. The road was very slippery this morning."
    ],
    [
     "A",
     "Megsérült valaki?",
     "Was anyone hurt?"
    ],
    [
     "B",
     "Szerencsére senki. A rendőröknek köszönhetően fél óra múlva tovább tudtunk menni.",
     "Luckily nobody. Thanks to the police officers, we were able to go on after half an hour."
    ],
    [
     "A",
     "Akkor jó. A hó miatt a többiek is késnek, úgyhogy még van időnk egy kávéra.",
     "That’s good, then. The others are late too because of the snow, so we still have time for a coffee."
    ]
   ],
   "qs": [
    {
     "q": "What do people say caused the accident?",
     "a": [
      "the ice",
      "ice",
      "ice on the road"
     ]
    },
    {
     "q": "Why is there still time for a coffee?",
     "a": [
      "the others are late too",
      "the others are also late",
      "the others are late because of the snow"
     ]
    }
   ]
  },
  "text": {
   "title": "Vihar a városban",
   "kind": "Story",
   "paras": [
    [
     "Vasárnap este nagy vihar volt a városban. A vihar következtében több utcában elment az áram, és néhány ház is megsérült.",
     "On Sunday evening there was a big storm in the town. As a result of the storm the power went out in several streets, and some houses were damaged too."
    ],
    [
     "A rossz idő miatt a vonatok órákat késtek, az esti koncert pedig elmaradt. Emiatt sokan az állomáson töltötték az éjszakát.",
     "Because of the bad weather the trains were hours late, and the evening concert was cancelled. For this reason many people spent the night at the station."
    ],
    [
     "Hétfőn reggel végre elállt az eső. A gyors munkának köszönhetően délben már mindenhol volt áram. Szerencsére senki sem halt meg, de a vihar jelentős károkat okozott.",
     "On Monday morning the rain finally stopped. Thanks to quick work, there was power everywhere again by noon. Luckily nobody died, but the storm caused considerable damage."
    ]
   ],
   "qs": [
    {
     "q": "Where did many people spend the night?",
     "a": [
      "at the station",
      "the station",
      "at the train station"
     ]
    },
    {
     "q": "What was the power being back by noon due to?",
     "a": [
      "quick work",
      "the quick work",
      "fast work"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A plan of yours failed because of something outside your control. Write an email to a friend (80–120 words): explain the cause, at least two consequences, and one thing that turned out well.",
   "sub": "At least three different ways of linking cause and result: miatt, emiatt, következtében, köszönhetően or mivel.",
   "use": [
    "miatt",
    "emiatt",
    "köszönhetően"
   ],
   "model": [
    "Kedves Mari! Sajnos a hétvégi utazás a vihar miatt elmaradt. Már az állomáson voltam, amikor megtudtam, hogy a vonatok több órát késnek. Mivel nem akartam éjszaka érkezni, végül hazamentem. Emiatt a szállodában a foglalásomat is le kellett mondanom, és a színházba sem jutottunk el. Nagyon sajnálom, hogy hiába vártál rám! Biztosan te is csalódott voltál. Szerencsére egy kedves hölgynek köszönhetően a szálloda visszaadta a pénzt, így jövő héten újra megpróbálhatjuk. Remélem, hogy akkor jobb idő lesz, és végre találkozunk. Ráérsz szombaton? Ölel: Anna",
    "Uses a noun cause (a vihar miatt), a clause (Mivel …) and a link to the previous sentence (Emiatt), and keeps köszönhetően for the good result."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal in one complaint: volna szíves, megkérhetlek",
  "goal": "Handle a complaint in formal Hungarian and switch to informal te within the same situation without mixing the two.",
  "can": [
   "Grade a formal request: legyen szíves, volna szíves, megkérhetném önöket, szíveskedjenek.",
   "Switch at once to the informal form: Megkérhetlek valamire? Kérlek, maradj csendben!",
   "Turn a spoken relative clause (amit javasoltál) into the formal az ön által javasolt."
  ],
  "words": [
   [
    "panaszt tesz",
    "to make a complaint",
    "phrase"
   ],
   [
    "panasszal él",
    "to lodge a complaint (formal)",
    "phrase"
   ],
   [
    "volna szíves",
    "would you be so kind (formal)",
    "phrase"
   ],
   [
    "szíveskedjenek",
    "kindly … (very formal, to several people)",
    "v"
   ],
   [
    "megkérhetném",
    "might I ask (you, formal)",
    "v"
   ],
   [
    "megkérhetlek",
    "may I ask you (informal, one person)",
    "v"
   ],
   [
    "elnézését kérem",
    "I beg your pardon (formal)",
    "phrase"
   ],
   [
    "kapcsolatba lép",
    "to get in touch",
    "phrase"
   ],
   [
    "tájékoztat",
    "to inform",
    "v"
   ],
   [
    "javasol",
    "to suggest, to recommend",
    "v"
   ],
   [
    "igazgató",
    "director, manager",
    "n"
   ],
   [
    "megoldás",
    "solution",
    "n"
   ],
   [
    "szálloda",
    "hotel",
    "n"
   ],
   [
    "tisztelettel",
    "respectfully; Yours faithfully",
    "adv"
   ],
   [
    "zaj",
    "noise",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register in requests and complaints: from kérlek to szíveskedjenek",
   "summary": "Formal requests get more distant step by step, and every verb, pronoun and ending must stay on the same side: Volna szíves segíteni nekünk? (Would you mind helping us?)",
   "body": [
    "To a friend, a request is **kérlek** plus the te imperative: **Kérlek, maradj csendben!** (Please keep quiet.) Addressed formally to a whole room, the same wish is **Szíveskedjenek csöndben maradni!** Here the action is an infinitive, and only szíveskedjenek shows who is meant.",
    "In conversation with a stranger, **legyen szíves** plus infinitive is polite but direct: **Legyen szíves megmondani, hogyan tudok vele kapcsolatba lépni.** (Please tell me how I can get in touch with him.) The conditional **volna szíves** or **lenne szíves** turns it into a question: **Volna szíves segíteni nekünk?** (Would you mind helping us?)",
    "The verb megkér shows the two registers in its ending. **Megkérhetlek valamire?** (May I ask you to do something?) already contains the informal you in **-lek**. The formal version needs **önt** or **önöket** as a separate word, and the hogy clause goes into the third person: **Megkérhetném önöket, hogy jöjjenek közelebb?** (May I ask you to come closer?)",
    "In writing, formal Hungarian also packs a clause in front of the noun: **Sajnos, az ön által javasolt szálloda teljesen megtelt.** (Unfortunately, the hotel that you suggested was completely booked up.) To a friend you would say **az a szálloda, amit javasoltál**.",
    "Disagreement follows the same split. Formal: azt hiszem, ön **téved**. Informal: **Sajnálom, de szerintem tévedsz.** (I’m sorry, but I think you’re mistaken.) Choose one side and hold it: ön with tévedsz would be a slip."
   ],
   "ex": [
    [
     "Panaszt szeretnék tenni.",
     "I have a complaint to make."
    ],
    [
     "Volna szíves segíteni nekünk?",
     "Would you mind helping us? (formal)"
    ],
    [
     "Megkérhetném önöket, hogy jöjjenek közelebb?",
     "May I ask you to come closer? (formal, to several people)"
    ],
    [
     "Megkérhetlek valamire?",
     "May I ask you to do something? (informal)"
    ],
    [
     "Sajnos, az ön által javasolt szálloda teljesen megtelt.",
     "Unfortunately, the hotel that you suggested was completely booked up. (formal)"
    ],
    [
     "Szíveskedjenek csöndben maradni!",
     "Please keep quiet. (very formal, to several people)"
    ]
   ],
   "drills": [
    [
     "Formal, to a hotel manager: I have a complaint to make. (Use szeretnék and tenni.)",
     [
      "Panaszt szeretnék tenni.",
      "Szeretnék panaszt tenni."
     ]
    ],
    [
     "Formal, as a tentative question: Would you mind helping us? (Volna …)",
     [
      "Volna szíves segíteni nekünk?",
      "Volna szíves nekünk segíteni?"
     ]
    ],
    [
     "Informal, to a friend: May I ask you to do something? (one verb + valamire)",
     [
      "Megkérhetlek valamire?"
     ]
    ],
    [
     "Formal, to a group of strangers: May I ask you to come closer? (Megkérhetném …)",
     [
      "Megkérhetném önöket, hogy jöjjenek közelebb?"
     ]
    ],
    [
     "Make it informal, to one friend: Szíveskedjenek csöndben maradni! (Begin with Kérlek and use csendben.)",
     [
      "Kérlek, maradj csendben!"
     ]
    ],
    [
     "Make it informal: Sajnálom, de szerintem ön téved. (Begin: Sajnálom, de …)",
     [
      "Sajnálom, de szerintem tévedsz.",
      "Sajnálom, de szerintem te tévedsz."
     ]
    ]
   ],
   "mistake": [
    "Megkérhetném önt, hogy várj egy percet?",
    "Megkérhetném önt, hogy várjon egy percet?",
    "ön takes third-person verbs, in the hogy clause as well; várj belongs to te."
   ]
  },
  "dialogue": {
   "title": "Egy szállodában",
   "lines": [
    [
     "A",
     "Jó estét! Panaszt szeretnék tenni.",
     "Good evening. I have a complaint to make."
    ],
    [
     "B",
     "Jó estét, uram! Nagyon sajnálom. Elmondaná, hogy mi történt?",
     "Good evening, sir. I’m very sorry. Would you tell me what happened?"
    ],
    [
     "A",
     "Nem működik a légkondicionáló, és a zaj miatt aludni sem tudunk. Volna szíves segíteni nekünk?",
     "The air conditioning doesn’t work, and because of the noise we can’t even sleep. Would you mind helping us?"
    ],
    [
     "B",
     "Elnézését kérem. Megkérhetném önöket, hogy menjenek át egy másik szobába?",
     "I beg your pardon. Might I ask you to move to another room?"
    ],
    [
     "A",
     "Természetesen. Azonnal felhívom a feleségemet.",
     "Of course. I’ll call my wife right away."
    ],
    [
     "A",
     "Szia! Másik szobát kaptunk. Megkérhetlek valamire? Kérlek, várj meg a szobában!",
     "Hi! We’ve got another room. Can I ask you to do something? Please wait for me in the room."
    ],
    [
     "B",
     "Én viszem majd a bőröndjét a szobájába, uram.",
     "I’ll take your suitcase to your room, sir."
    ]
   ],
   "qs": [
    {
     "q": "What does the manager ask the guests to do?",
     "a": [
      "move to another room",
      "change rooms",
      "go to another room"
     ]
    },
    {
     "q": "At which point does the guest switch to the informal te?",
     "a": [
      "when he calls his wife",
      "on the phone to his wife",
      "when he speaks to his wife"
     ]
    }
   ]
  },
  "text": {
   "title": "Két üzenet, egy probléma",
   "kind": "Letter",
   "paras": [
    [
     "Tisztelt Igazgató Úr! A múlt hétvégét az önök szállodájában töltöttük, és sajnos panasszal szeretnék élni.",
     "Dear Sir, We spent last weekend in your hotel, and unfortunately I would like to lodge a complaint."
    ],
    [
     "A szobában nem működött a légkondicionáló, az éjszakai zaj miatt pedig aludni sem tudtunk. Az ön által javasolt másik szoba sem volt jobb. Szíveskedjenek tájékoztatni arról, hogy milyen megoldást tudnak ajánlani. Tisztelettel: Tom Jackson",
     "In the room the air conditioning did not work, and because of the noise at night we could not even sleep. The other room that you suggested was no better either. Kindly inform me what solution you can offer. Yours faithfully, Tom Jackson"
    ],
    [
     "Szia, Mari! Az a szálloda, amit javasoltál, szörnyű volt! Egész éjjel nem tudtunk aludni, úgyhogy panaszt tettem. Megkérhetlek valamire? Legközelebb keress nekünk egy csendesebb helyet!",
     "Hi, Mari! The hotel you suggested was terrible! We couldn’t sleep all night, so I made a complaint. Can I ask you to do something? Next time find us a quieter place!"
    ]
   ],
   "qs": [
    {
     "q": "What does Tom ask the hotel to tell him?",
     "a": [
      "what solution they can offer",
      "which solution they can offer",
      "what they can offer"
     ]
    },
    {
     "q": "Who recommended the hotel?",
     "a": [
      "Mari"
     ]
    },
    {
     "q": "Which phrase in the letter to the manager corresponds to the informal amit javasoltál?",
     "a": [
      "az ön által javasolt"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You and your wife are at the reception desk of a hotel. You do not know the older receptionist. Ask, as tentatively as you can, whether she would be so kind as to help the two of you.",
    "criteria": [
     "Uses the conditional volna szíves or lenne szíves with an infinitive",
     "Contains no te form such as segíts or kérlek"
    ],
    "model": [
     "Volna szíves segíteni nekünk?",
     "Would you mind helping us?"
    ],
    "evidence": [
     "Lenne szíves egy pillanatot várni?",
     "Could you wait a moment?"
    ]
   },
   {
    "prompt": "You are complaining to a hotel manager while your young son talks loudly beside you. First excuse yourself formally to the manager for a moment, then turn to your son and tell him to keep quiet, please.",
    "criteria": [
     "Addresses the manager with the formal elnézését kérem",
     "Switches to kérlek and a te imperative for the child",
     "Does not mix the two registers inside one sentence"
    ],
    "model": [
     "Elnézését kérem egy pillanatra! Kérlek, maradj csendben!",
     "Excuse me for a moment. (to the son) Please keep quiet."
    ],
    "evidence": [
     "Kérlek, maradj csendben!",
     "Please keep quiet. (informal)"
    ]
   },
   {
    "prompt": "You phone a company about a letter that nobody has answered. A clerk you have never met says the man in charge is away. Ask her politely to tell you how you can get in touch with him.",
    "criteria": [
     "Uses legyen szíves (or volna szíves) with the infinitive megmondani",
     "Uses kapcsolatba lépni for getting in touch",
     "Contains no te form such as mondd"
    ],
    "model": [
     "Legyen szíves megmondani, hogyan tudok vele kapcsolatba lépni.",
     "Please tell me how I can get in touch with him."
    ],
    "evidence": [
     "Legyen szíves lassan beszélni.",
     "Please speak slowly. (formal)"
    ]
   }
  ],
  "writing": {
   "prompt": "You ordered furniture, the wrong item arrived, and nobody answers your calls. Write a formal letter of complaint to the shop’s manager (120–150 words), then one informal sentence about it to a friend.",
   "sub": "A formal salutation and closing, the facts in order, one request with szíveskedjenek or volna szíves, ön forms throughout the letter, and a clear switch to te at the end.",
   "use": [
    "igazgató",
    "megoldás",
    "tisztelettel"
   ],
   "model": [
    "Tisztelt Igazgató Úr! Két héttel ezelőtt egy barna íróasztalt rendeltem az önök üzletében. A bútor pénteken megérkezett, de sajnos nem azt kaptam, amit kértem: íróasztal helyett egy fehér konyhaasztalt hoztak. Ez az asztal ráadásul túl nagy, és nem fér be a szobámba. Azóta ötször telefonáltam önöknek, válasz azonban nem érkezett. Mivel otthon dolgozom, sürgősen szükségem van az íróasztalra. Jelenleg az ágyon ülve dolgozom, ami nagyon kényelmetlen. Remélem, hogy hamarosan találunk egy mindenki számára jó megoldást. Kérem, hogy vigyék el a konyhaasztalt, és még ezen a héten küldjék el azt a bútort, amelyet rendeltem. A konyhaasztalt nem használtam, és még mindig az eredeti dobozában van. Szíveskedjenek arról is tájékoztatni, hogy melyik napon érkezik. Ha ez nem lehetséges, kérem, hogy adják vissza a teljes vételárat. Válaszát előre is köszönöm. Tisztelettel: Kovács Tamás – Szia, Mari! Képzeld, íróasztal helyett konyhaasztalt kaptam, úgyhogy panaszt tettem, te pedig addig is gyere át hozzám vacsorázni!",
    "States the facts before the request, keeps the formal forms to the end of the letter, and switches completely with Szia and Képzeld."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kiment a fejemből: idioms of the head, hand and foot",
  "goal": "Understand and use common body idioms, change the part that varies, and replace them with a neutral phrase when the situation calls for it.",
  "can": [
   "Make the forgotten thing the subject: Ez teljesen kiment a fejemből.",
   "Strengthen a denial with sem: Ez meg sem fordult a fejemben.",
   "Judge and grumble idiomatically: Ennek a történetnek se füle, se farka; Torkig vagyok mindennel!"
  ],
  "words": [
   [
    "kimegy a fejemből",
    "to slip my mind",
    "phrase"
   ],
   [
    "jár a fejemben",
    "to be on my mind",
    "phrase"
   ],
   [
    "meg sem fordult a fejemben",
    "it never even crossed my mind",
    "phrase"
   ],
   [
    "esze ágában sincs",
    "to have no intention at all",
    "phrase"
   ],
   [
    "se füle, se farka",
    "it makes no sense at all",
    "phrase"
   ],
   [
    "bal lábbal kel fel",
    "to get up on the wrong side of the bed",
    "phrase"
   ],
   [
    "meg van kötve a kezem",
    "my hands are tied",
    "phrase"
   ],
   [
    "szemmel tart",
    "to keep an eye on",
    "phrase"
   ],
   [
    "torkig vagyok",
    "I’m fed up",
    "phrase"
   ],
   [
    "rá se ránts",
    "don’t let it bother you (casual)",
    "phrase"
   ],
   [
    "bevall",
    "to admit, to confess",
    "v"
   ],
   [
    "mostanában",
    "lately, these days",
    "adv"
   ],
   [
    "hazudik",
    "to lie, to tell a lie",
    "v"
   ],
   [
    "főnök",
    "boss",
    "n"
   ]
  ],
  "grammar": {
   "title": "How body idioms bend: kiment a fejemből, meg sem fordult a fejemben",
   "summary": "In a body idiom the possessive ending shows whose mind or hand it is, and the thing itself can be the subject: Ez teljesen kiment a fejemből. (That totally slipped my mind.)",
   "body": [
    "English “I forgot it” has a person as subject. In **Ez teljesen kiment a fejemből.** the subject is **ez**, the thing that left; I appear only in **fejemből**. The same pattern gives **A neve gyakran kimegy a fejemből.** (Her name often escapes me.) and **Mostanában túl sok dolog jár a fejemben.** (I have too many things on my mind these days.)",
    "Two endings do two jobs: -ből is movement out, -ben is place. So things go out of the head (**kimegy a fejemből**) but walk about or turn round in it (**jár a fejemben**, **meg sem fordult a fejemben**).",
    "To strengthen a denial, **sem** slips between the prefix and the verb: **Ez meg sem fordult a fejemben.** (That didn’t cross my mind.) In **Tomnak esze ágában sem volt feladni.** (Tom had no intention of quitting.) the person takes -nak, and **esze** carries the possessive ending that matches him.",
    "Some idioms are frozen. In **Tomi bal lábbal kelt fel.** (Tom woke up on the wrong side of the bed.) only the verb changes. In **Ennek a történetnek se füle, se farka.** (This story makes no sense; literally it has neither ear nor tail.) the thing you judge takes -nak / -nek, and the present-tense sentence has no verb.",
    "All these are conversational. **Torkig vagyok mindennel!** (I’m fed up with everything.) suits friends, not a letter to an office. Keep a neutral wording ready: **elfelejtettem** for kiment a fejemből, and **Ennek nincs értelme.** for se füle, se farka."
   ],
   "ex": [
    [
     "Ez teljesen kiment a fejemből.",
     "That totally slipped my mind."
    ],
    [
     "Mostanában túl sok dolog jár a fejemben.",
     "I have too many things on my mind these days."
    ],
    [
     "Ez meg sem fordult a fejemben.",
     "That didn’t cross my mind."
    ],
    [
     "Tomnak esze ágában sem volt feladni.",
     "Tom had no intention of quitting."
    ],
    [
     "Tom kérte Marit, hogy tartsa szemmel Jánost.",
     "Tom asked Mary to keep an eye on John."
    ],
    [
     "Meg van kötve a kezem ebben.",
     "My hands are tied with this."
    ]
   ],
   "drills": [
    [
     "Say with an idiom: That totally slipped my mind. (Ez teljesen …)",
     [
      "Ez teljesen kiment a fejemből."
     ]
    ],
    [
     "Say with an idiom: That didn’t even cross my mind. (Ez …)",
     [
      "Ez meg sem fordult a fejemben."
     ]
    ],
    [
     "Say with an idiom: Tomi got up on the wrong side of the bed.",
     [
      "Tomi bal lábbal kelt fel."
     ]
    ],
    [
     "Say with an idiom: This story makes no sense at all. (Ennek a …)",
     [
      "Ennek a történetnek se füle, se farka."
     ]
    ],
    [
     "Say with an idiom: I’m fed up with everything! (torkig)",
     [
      "Torkig vagyok mindennel!"
     ]
    ],
    [
     "Replace the idiom with one neutral verb: Kiment a fejemből.",
     [
      "Elfelejtettem."
     ]
    ]
   ],
   "mistake": [
    "Ezt teljesen kimentem a fejemből.",
    "Ez teljesen kiment a fejemből.",
    "The forgotten thing is the subject, so it has no -t, and the verb agrees with it, not with me."
   ]
  },
  "dialogue": {
   "title": "Bal lábbal keltél fel?",
   "lines": [
    [
     "A",
     "Mi a baj? Bal lábbal keltél fel?",
     "What’s wrong? Did you get up on the wrong side of the bed?"
    ],
    [
     "B",
     "Torkig vagyok mindennel! Teljesen kiment a fejemből a tegnapi megbeszélés.",
     "I’m fed up with everything! Yesterday’s meeting completely slipped my mind."
    ],
    [
     "A",
     "Rá se ránts! Mondd azt, hogy beteg voltál.",
     "Don’t let it bother you! Say you were ill."
    ],
    [
     "B",
     "Eszem ágában sincs hazudni. Különben is láttak a kávézóban.",
     "I have no intention of lying. Besides, I was seen in the café."
    ],
    [
     "A",
     "Akkor kérdezd meg a főnököt! Ő biztosan segít.",
     "Then ask the boss! He’s sure to help."
    ],
    [
     "B",
     "Már beszéltem vele. Azt mondta, hogy meg van kötve a keze.",
     "I’ve already talked to him. He said his hands were tied."
    ],
    [
     "A",
     "Ennek se füle, se farka! Hiszen ő a főnök!",
     "That makes no sense at all! After all, he’s the boss!"
    ]
   ],
   "qs": [
    {
     "q": "Why won’t B say that he was ill?",
     "a": [
      "he has no intention of lying",
      "he does not want to lie",
      "he was seen in the café"
     ]
    },
    {
     "q": "What excuse does the boss give?",
     "a": [
      "his hands are tied",
      "that his hands are tied"
     ]
    }
   ]
  },
  "text": {
   "title": "Egy rossz reggel",
   "kind": "Story",
   "paras": [
    [
     "Aznap bal lábbal keltem fel. Túl sok dolog járt a fejemben, és éppen az ment ki belőle, ami igazán fontos volt: az új igazgató kilenckor várt rám.",
     "That day I got up on the wrong side of the bed. I had too many things on my mind, and the very one that really mattered had slipped out of it: the new director was expecting me at nine."
    ],
    [
     "Mire megérkeztem az irodába, az egyik kolléga már egy olyan történetet mesélt neki, amelynek se füle, se farka nem volt: azért nem vagyok még ott, mert megmentettem egy macskát egy égő házban. Meg sem fordult a fejemben, hogy rajtam akar segíteni.",
     "By the time I got to the office, one of my colleagues was already telling him a story that made no sense at all: I wasn’t there yet because I had saved a cat in a burning house. It didn’t even cross my mind that he was trying to help me."
    ],
    [
     "Eszem ágában sem volt hazudni, ezért mindent bevallottam. Az igazgató egy ideig hallgatott, aztán elmosolyodott: „Kár. A macska jobban tetszett.”",
     "I had no intention of lying, so I admitted everything. The director was silent for a while, then he smiled: “Pity. I liked the cat better.”"
    ]
   ],
   "qs": [
    {
     "q": "What had the narrator forgotten?",
     "a": [
      "the meeting with the new director",
      "a meeting with the director at nine",
      "that the new director was expecting him at nine"
     ]
    },
    {
     "q": "Why did the colleague invent the story?",
     "a": [
      "to help the narrator",
      "he wanted to help the narrator",
      "to help him"
     ]
    },
    {
     "q": "Is the director angry at the end?",
     "a": [
      "no",
      "no, he is amused",
      "no, he is joking"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Anélkül, hogy: long sentences with pointing words",
  "goal": "Build and follow long sentences in which a case-marked az announces a hogy clause, and choose the right mood in that clause.",
  "can": [
   "Say without and instead of doing: Anélkül, hogy bármit is mondott volna, becsapta az ajtót.",
   "Say too … to: Tom túl makacs ahhoz, hogy bocsánatot kérjen.",
   "Say by doing and regardless of with azzal, hogy and függetlenül attól, hogy."
  ],
  "words": [
   [
    "anélkül, hogy",
    "without (doing)",
    "conj"
   ],
   [
    "ahelyett, hogy",
    "instead of (doing)",
    "conj"
   ],
   [
    "azzal, hogy",
    "by (doing)",
    "conj"
   ],
   [
    "attól, hogy",
    "from the fact that, just because",
    "conj"
   ],
   [
    "ahhoz, hogy",
    "in order to; (too, enough) to",
    "conj"
   ],
   [
    "függetlenül",
    "regardless, independently",
    "adv"
   ],
   [
    "meg van győződve",
    "to be convinced",
    "phrase"
   ],
   [
    "ragaszkodik",
    "to insist (on -hoz), to cling",
    "v"
   ],
   [
    "semmire nem jut",
    "to get nowhere",
    "phrase"
   ],
   [
    "elégedett",
    "satisfied",
    "adj"
   ],
   [
    "türelem",
    "patience",
    "n"
   ],
   [
    "vita",
    "argument, debate",
    "n"
   ],
   [
    "ártatlan",
    "innocent",
    "adj"
   ],
   [
    "becsap",
    "to slam; to cheat",
    "v"
   ]
  ],
  "grammar": {
   "title": "Pointing word + hogy: anélkül, ahelyett, azzal, attól, ahhoz",
   "summary": "A form of az in the main clause carries the case, and the hogy clause fills it with content: Tom túl makacs ahhoz, hogy bocsánatot kérjen. (Tom is too stubborn to apologize.)",
   "body": [
    "When a whole clause fills a place that needs a case ending, the ending goes on **az** and hogy follows: **arról, hogy**, **azzal, hogy**, **ahhoz, hogy**. The word it goes with decides the case. meg van győződve takes -ról / -ről: **Meg vagyok győződve arról, hogy ártatlan.** (I am convinced that he is innocent.)",
    "**anélkül, hogy** and **ahelyett, hogy** introduce something that does not happen, and these examples put it in the conditional. Past: **Anélkül, hogy bármit is mondott volna, becsapta az ajtót.** (Without saying anything, he slammed the door.) Present: **Anélkül, hogy elgondolkodnának, mindenkinek megvan már a véleménye.** (Without stopping to think, everyone already has an opinion.)",
    "**túl … ahhoz, hogy** and **elég … ahhoz, hogy** take the subjunctive: **Elég idős vagyok ahhoz, hogy vezessek.** (I’m old enough to drive.) Where English has a bare “to drive”, the Hungarian verb shows its person.",
    "**azzal, hogy** (by doing) and **attól, hogy** (from the fact that) state facts here, so the verb is indicative: **Semmire nem jutunk azzal, hogy megbeszéljük a témát.** (Discussing the matter won’t get us anywhere.) **Attól, hogy dolgokat veszek, nem leszek boldog.** (Buying things doesn’t make me happy.)",
    "**függetlenül attól, hogy** plus a question word sets a condition aside: **Függetlenül attól, hogy mennyi mindent elért, soha nem elégedett saját magával.** (He’s never satisfied with himself no matter how much he’s accomplished.) When you read a long sentence, find the pointing word first; it tells you what role the hogy clause plays."
   ],
   "ex": [
    [
     "Anélkül, hogy bármit is mondott volna, becsapta az ajtót.",
     "Without saying anything, he slammed the door."
    ],
    [
     "Egész nap otthon volt, ahelyett hogy elment volna.",
     "He stayed at home all day instead of going out."
    ],
    [
     "Tom túl makacs ahhoz, hogy bocsánatot kérjen.",
     "Tom is too stubborn to apologize."
    ],
    [
     "Semmire nem jutunk azzal, hogy megbeszéljük a témát.",
     "Discussing the matter won’t get us anywhere."
    ],
    [
     "Attól, hogy dolgokat veszek, nem leszek boldog.",
     "Buying things doesn’t make me happy."
    ],
    [
     "Függetlenül attól, hogy mennyi mindent elért, soha nem elégedett saját magával.",
     "He’s never satisfied with himself no matter how much he’s accomplished."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: Tom is too stubborn to apologize. (bocsánatot kér)",
     [
      "Tom túl makacs ahhoz, hogy bocsánatot kérjen."
     ]
    ],
    [
     "Say in Hungarian: I’m old enough to drive. (Elég idős …)",
     [
      "Elég idős vagyok ahhoz, hogy vezessek."
     ]
    ],
    [
     "Say in Hungarian: I am convinced that he is innocent. (Meg vagyok …, ártatlan)",
     [
      "Meg vagyok győződve arról, hogy ártatlan."
     ]
    ],
    [
     "Complete with the right form of elmegy (two words): Egész nap otthon volt, ahelyett hogy … (instead of going out)",
     [
      "elment volna"
     ]
    ],
    [
     "Complete with the pointing word that means “by”: Semmire nem jutunk …, hogy megbeszéljük a témát.",
     [
      "azzal"
     ]
    ],
    [
     "Complete with the right form of mond (two words): Anélkül, hogy bármit is …, becsapta az ajtót.",
     [
      "mondott volna"
     ]
    ]
   ],
   "mistake": [
    "Tom túl makacs bocsánatot kérni.",
    "Tom túl makacs ahhoz, hogy bocsánatot kérjen.",
    "English “too stubborn to apologize” does not translate word for word; ahhoz announces a hogy clause with the subjunctive."
   ]
  },
  "dialogue": {
   "title": "Ki kérjen bocsánatot?",
   "lines": [
    [
     "A",
     "Beszéltél már Tommal a vita óta?",
     "Have you talked to Tom since the argument?"
    ],
    [
     "B",
     "Nem. Elment anélkül, hogy bármit is mondott volna.",
     "No. He left without saying anything."
    ],
    [
     "A",
     "Ahelyett, hogy dühös lennél rá, miért nem hívod fel?",
     "Instead of being angry with him, why don’t you call him?"
    ],
    [
     "B",
     "Azért, mert neki kellene bocsánatot kérnie.",
     "Because he’s the one who should apologize."
    ],
    [
     "A",
     "Tom túl makacs ahhoz, hogy bocsánatot kérjen.",
     "Tom is too stubborn to apologize."
    ],
    [
     "B",
     "Attól, hogy makacs, még nincs igaza.",
     "Being stubborn doesn’t make him right."
    ],
    [
     "A",
     "Persze, de azzal, hogy hallgatsz, semmit sem érsz el.",
     "Of course, but you won’t achieve anything by keeping silent."
    ],
    [
     "B",
     "Jó, felhívom. De ragaszkodom ahhoz, hogy ő is figyeljen rám.",
     "All right, I’ll call him. But I insist that he listen to me too."
    ]
   ],
   "qs": [
    {
     "q": "How did Tom leave?",
     "a": [
      "without saying anything",
      "without a word",
      "without saying a word"
     ]
    },
    {
     "q": "What does B insist on?",
     "a": [
      "that Tom listen to him too",
      "that Tom listens too",
      "Tom must listen too"
     ]
    }
   ]
  },
  "text": {
   "title": "Vita és megértés",
   "kind": "Opinion",
   "paras": [
    [
     "Sokan meg vannak győződve arról, hogy egy vitát csak megnyerni vagy elveszíteni lehet. Szerintem azonban attól, hogy valaki hangosabban beszél, még nincs igaza.",
     "Many people are convinced that an argument can only be won or lost. In my opinion, however, someone is not right just because they speak louder."
    ],
    [
     "Ahelyett, hogy türelmesek lennének, az emberek gyakran már azon gondolkodnak, hogy mit válaszoljanak. Így sokan mondanak véleményt anélkül, hogy értenék, mitől fél vagy mit szeretne a másik.",
     "Instead of being patient, people are often already thinking about what to answer. In this way many give an opinion without understanding what the other person fears or wants."
    ],
    [
     "Ahhoz, hogy valóban megértsük egymást, időre és türelemre van szükség. Függetlenül attól, hogy a végén kinek van igaza, azzal, hogy kérdezni merünk, többre jutunk, mint azzal, hogy mindenáron nyerni akarunk.",
     "To really understand each other, we need time and patience. Regardless of who is right in the end, we get further by daring to ask questions than by wanting to win at all costs."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what does speaking louder not prove?",
     "a": [
      "that you are right",
      "being right",
      "that someone is right"
     ]
    },
    {
     "q": "What do people often do instead of being patient?",
     "a": [
      "think about what to answer",
      "think about their answer",
      "think about their own answer"
     ]
    },
    {
     "q": "According to the writer, does it matter who turns out to be right in the end?",
     "a": [
      "no",
      "no, asking helps in any case"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "A változástól való félelem: dense written style",
  "goal": "Read and write the compact noun phrases of articles and official texts, and unpack them into ordinary clauses.",
  "can": [
   "Link a modifier to its noun with való, lévő or szóló: Egy állatokról szóló könyvet olvasok.",
   "Put the doer before a participle with által: a Tom által ajánlott könyv.",
   "Replace a ha clause with esetén: Az esemény eső esetén elmarad."
  ],
  "words": [
   [
    "való",
    "being, relating to (links a modifier to a noun)",
    "adj"
   ],
   [
    "lévő",
    "being, located",
    "adj"
   ],
   [
    "szóló",
    "about, dealing with (after -ról / -ről)",
    "adj"
   ],
   [
    "által",
    "by (the doer)",
    "prep"
   ],
   [
    "esetén",
    "in case of",
    "prep"
   ],
   [
    "során",
    "in the course of, during",
    "prep"
   ],
   [
    "félelem",
    "fear",
    "n"
   ],
   [
    "változás",
    "change",
    "n"
   ],
   [
    "részvétel",
    "participation",
    "n"
   ],
   [
    "alkalmazkodik",
    "to adapt (to -hoz)",
    "v"
   ],
   [
    "hazatérő",
    "returning home",
    "adj"
   ],
   [
    "kultúra",
    "culture",
    "n"
   ],
   [
    "megértés",
    "understanding",
    "n"
   ],
   [
    "szöveg",
    "text",
    "n"
   ],
   [
    "esemény",
    "event",
    "n"
   ]
  ],
  "grammar": {
   "title": "Linking modifiers to nouns: való, lévő, szóló, által and esetén",
   "summary": "Written Hungarian moves whole clauses in front of the noun and ties them on with a participle: Egy állatokról szóló könyvet olvasok. (I am reading a book about animals.)",
   "body": [
    "English hangs “about animals” or “near the hotel” on the end of the noun. Written Hungarian puts it in front and ties it on with a participle. For the topic of a book or text the link is **szóló**: **Egy állatokról szóló könyvet olvasok.** For a place it is **lévő**: **Tom a szálloda közelében lévő étterembe ment.** (Tom went to a restaurant near the hotel.)",
    "**való** does the same for nouns that name an action or feeling, and the modifier keeps its case ending: -tól in **a változástól való félelem** (fear of change), -ban in **Az ezekben az oktatási programokban való részvétel általában tandíjas.** (Taking part in these educational programmes usually costs a tuition fee.)",
    "If somebody did the action, name the doer with **által** and use the past participle: **Sajnos, az ön által javasolt szálloda teljesen megtelt.** (Unfortunately, the hotel that you suggested was completely booked up.) Unpacked, this is a szálloda, amelyet ön javasolt. The order is doer, által, participle, noun.",
    "**esetén** (in case of) and **során** (in the course of) do in one word what a clause with ha or amikor does: **Az esemény eső esetén elmarad.** (If it rains, the event will be cancelled.) **Nemzetközi nyelv létezése esetén a népek jobban megérthetnék egymást.** (If an international language existed, peoples could understand each other better.)",
    "To read such a phrase, go to the noun at the end first, then work backwards. When you write, use these phrases sparingly; a clause with **amely** or **ami** is easier to follow, above all in conversation."
   ],
   "ex": [
    [
     "Egy állatokról szóló könyvet olvasok.",
     "I am reading a book about animals."
    ],
    [
     "Tom a szálloda közelében lévő étterembe ment.",
     "Tom went to a restaurant near the hotel."
    ],
    [
     "Az ezekben az oktatási programokban való részvétel általában tandíjas.",
     "Taking part in these educational programmes usually costs a tuition fee."
    ],
    [
     "Az esemény eső esetén elmarad.",
     "If it rains, the event will be cancelled."
    ],
    [
     "Nemzetközi nyelv létezése esetén a népek jobban megérthetnék egymást.",
     "If an international language existed, peoples could understand each other better."
    ],
    [
     "Remélem, hogy a svédországi utam során látok rénszarvast.",
     "I hope to see reindeer on my trip to Sweden."
    ]
   ],
   "drills": [
    [
     "Say in written style: I am reading a book about animals. (Egy állatokról …)",
     [
      "Egy állatokról szóló könyvet olvasok."
     ]
    ],
    [
     "Join into one sentence with lévő: Tom étterembe ment. Az étterem a szálloda közelében van. (Begin: Tom a szálloda …)",
     [
      "Tom a szálloda közelében lévő étterembe ment."
     ]
    ],
    [
     "Rewrite with esetén: Ha esik az eső, az esemény elmarad. (Begin: Az esemény …)",
     [
      "Az esemény eső esetén elmarad."
     ]
    ],
    [
     "Rewrite as a noun phrase with által: a könyv, amelyet Tom ajánlott",
     [
      "a Tom által ajánlott könyv"
     ]
    ],
    [
     "Say as a noun phrase with való: the fear of change (változás, félelem)",
     [
      "a változástól való félelem"
     ]
    ],
    [
     "Unpack with amelyet: az ön által javasolt szálloda (Begin: a szálloda, …)",
     [
      "a szálloda, amelyet ön javasolt"
     ]
    ]
   ],
   "mistake": [
    "a félelem a változástól való",
    "a változástól való félelem",
    "The linked modifier stands before its noun, with való between the two."
   ]
  },
  "dialogue": {
   "title": "Túl sok az „amely”",
   "lines": [
    [
     "A",
     "Elolvastam a külföldi életről szóló szöveget, amit írtál.",
     "I’ve read the text you wrote about life abroad."
    ],
    [
     "B",
     "És mit gondolsz róla? Légy velem őszinte!",
     "And what do you think of it? Be honest with me!"
    ],
    [
     "A",
     "Érdekes, de túl sok benne az „amely”. Például itt: „az a könyv, amelyet Tom ajánlott”.",
     "It’s interesting, but there are too many amelys in it. For example here: “the book that Tom recommended”."
    ],
    [
     "B",
     "Írjam inkább azt, hogy „a Tom által ajánlott könyv”?",
     "Should I write “the book recommended by Tom” instead?"
    ],
    [
     "A",
     "Igen. És itt is jobb lenne „a változástól való félelem”.",
     "Yes. And here too, “the fear of change” would be better."
    ],
    [
     "B",
     "Rendben. De ha mindent így írok, senki sem fogja megérteni.",
     "All right. But if I write everything like this, nobody will understand it."
    ],
    [
     "A",
     "Igazad van. Egy mondatban egy ilyen szerkezet elég.",
     "You’re right. One such construction per sentence is enough."
    ]
   ],
   "qs": [
    {
     "q": "What is A’s criticism of the text?",
     "a": [
      "there are too many amely clauses",
      "too many amely",
      "too many relative clauses"
     ]
    },
    {
     "q": "What danger does B see in writing everything this way?",
     "a": [
      "nobody will understand the text",
      "nobody will understand it",
      "the text will be hard to understand"
     ]
    }
   ]
  },
  "text": {
   "title": "A visszatérés is nehéz lehet",
   "kind": "Article",
   "paras": [
    [
     "Aki külföldre utazik, általában számít arra, hogy az új kultúrához való alkalmazkodás időbe telik. Arra azonban sokan nem gondolnak, hogy a visszatérés is nehéz lehet.",
     "People who travel abroad generally expect that adapting to the new culture will take time. Many, however, do not consider that coming back can be hard too."
    ],
    [
     "Azoknak az utazóknak, akik könnyedén alkalmazkodtak az új kultúrához, időnként különösen nehezükre esik ismét alkalmazkodni saját, eredeti kultúrájukhoz.",
     "Travellers who had an easy time adjusting to the new culture sometimes have a particularly hard time readjusting to their native culture."
    ],
    [
     "A külföldön töltött idő során ugyanis nemcsak új szokásokat tanulunk, hanem a régiek közül néhányat el is felejtünk. A barátok által mutatott türelem és megértés ezért a hazatérő utazók számára is fontos lehet.",
     "For in the course of the time spent abroad we not only learn new habits but also forget some of the old ones. The patience and understanding shown by friends can therefore be important for returning travellers too."
    ]
   ],
   "qs": [
    {
     "q": "Who may find coming home especially hard?",
     "a": [
      "travellers who adapted easily abroad",
      "those who adapted easily to the new culture",
      "people who adjusted easily to the new culture"
     ]
    },
    {
     "q": "What happens to our habits while we are abroad?",
     "a": [
      "we learn new ones and lose some old ones",
      "we learn new ones and forget some old ones"
     ]
    },
    {
     "q": "In a barátok által mutatott türelem, who shows patience?",
     "a": [
      "the friends",
      "friends"
     ]
    }
   ]
  }
 }
]);
