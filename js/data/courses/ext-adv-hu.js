import { advBlock } from './_adv.js';

// Hungarian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HU = advBlock('hu', 28, [
 {
  "level": "B1",
  "title": "Indulnom kell: must and have to",
  "goal": "Say what you, we and others must do with kell plus a personal infinitive, and with muszáj.",
  "can": [
   "Say Indulnom kell and Várakoznunk kell, putting the person on the infinitive",
   "Ask Miért kell itt lennem? and say Muszáj mennem",
   "Set a deadline with Fél háromra ott kell lennem and give advice with kellett volna"
  ],
  "words": [
   [
    "muszáj",
    "must, have to",
    "adv"
   ],
   [
    "indulnom",
    "for me to set off",
    "v"
   ],
   [
    "indulnunk",
    "for us to set off",
    "v"
   ],
   [
    "szaladnod",
    "for you to run",
    "v"
   ],
   [
    "cselekednünk",
    "for us to act",
    "v"
   ],
   [
    "engedelmeskednem",
    "for me to obey",
    "v"
   ],
   [
    "várakoznunk",
    "for us to wait",
    "v"
   ],
   [
    "várakozni",
    "to wait",
    "v"
   ],
   [
    "végeznünk",
    "for us to finish",
    "v"
   ],
   [
    "lennem",
    "for me to be",
    "v"
   ],
   [
    "tudnom",
    "for me to know",
    "v"
   ],
   [
    "azonnal",
    "at once, immediately",
    "adv"
   ],
   [
    "fél háromra",
    "by half past two",
    "phrase"
   ],
   [
    "kellett volna",
    "should have",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Must and have to: kell with personal infinitives",
   "summary": "Hungarian puts the person on the infinitive after kell: Indulnom kell means I have to go.",
   "body": [
    "**Kell** means 'must, it is necessary'. It does not change for the person who must act; instead the infinitive carries a personal ending. Compare **Indulnom kell** (I have to go) with **Indulnunk kell** (We must go): the same verb, with -om for 'me' and -unk for 'us'.",
    "The endings follow vowel harmony. Back-vowel verbs take **-nom, -nod, -nunk**: **Szaladnod kell** (You must run). Front-vowel verbs take **-nem, -nünk**: **Engedelmeskednem kell** (I must obey), **Cselekednünk kell** (We must act). The third person plural ends in -niuk / -niük, as in **Boldognak kell lenniük** (They must be happy).",
    "In a plain statement the personal infinitive usually comes first: **Várakoznunk kell** (We must wait). In a question the question word pulls **kell** forward: **Miért kell itt lennem?** (Why do I have to be here?). A deadline takes -ra / -re: **Fél háromra ott kell lennem** (I need to be there by 2:30).",
    "**Muszáj** is an everyday alternative to kell and takes the same personal infinitive: **Muszáj mennem** (I must leave).",
    "For advice about the past, use **kellett volna** with the personal infinitive: **Többet kellett volna enned ebédre** (You should've eaten more for lunch)."
   ],
   "ex": [
    [
     "Indulnom kell.",
     "I have to go."
    ],
    [
     "Cselekednünk kell.",
     "We must act."
    ],
    [
     "Szaladnod kell.",
     "You must run."
    ],
    [
     "Miért kell itt lennem?",
     "Why do I have to be here?"
    ],
    [
     "Fél háromra ott kell lennem.",
     "I need to be there by 2:30."
    ],
    [
     "Többet kellett volna enned ebédre.",
     "You should've eaten more for lunch."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: We must wait.",
     [
      "Várakoznunk kell."
     ]
    ],
    [
     "Say in Hungarian: I must obey.",
     [
      "Engedelmeskednem kell."
     ]
    ],
    [
     "Say in Hungarian: We must leave at once.",
     [
      "Azonnal indulnunk kell."
     ]
    ],
    [
     "Say in Hungarian, using muszáj: I must leave.",
     [
      "Muszáj mennem."
     ]
    ],
    [
     "Say in Hungarian: I need to know what the language of origin is.",
     [
      "Tudnom kell, mi a forrás nyelve."
     ]
    ],
    [
     "Say in Hungarian: Why do I have to be here?",
     [
      "Miért kell itt lennem?"
     ]
    ]
   ],
   "mistake": [
    "Indulni kellek.",
    "Indulnom kell.",
    "Kell does not take the person; the personal ending goes on the infinitive."
   ]
  },
  "dialogue": {
   "title": "Sietni kell",
   "lines": [
    [
     "A",
     "Ma reggel kell valamit csinálnunk?",
     "Is there anything we need to do this morning?"
    ],
    [
     "B",
     "Igen. Azonnal indulnunk kell.",
     "Yes. We must leave at once."
    ],
    [
     "A",
     "Miért? A reggeli fél tízkor van.",
     "Why? Breakfast is at half past nine."
    ],
    [
     "B",
     "Fél háromra ott kell lennem.",
     "I need to be there by 2:30."
    ],
    [
     "A",
     "Nincs több időnk várakozni?",
     "Don't we have more time to wait?"
    ],
    [
     "B",
     "Nincs. Jobb lesz sietni.",
     "No. We'd better hurry."
    ],
    [
     "A",
     "Rendben. Indulnom kell.",
     "OK. I have to go."
    ],
    [
     "B",
     "Szia!",
     "Bye."
    ]
   ],
   "qs": [
    {
     "q": "By what time does B need to be there?",
     "a": [
      "By 2:30",
      "half past two",
      "2:30"
     ]
    },
    {
     "q": "When is breakfast?",
     "a": [
      "At half past nine",
      "9:30",
      "half past nine"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Maradok, ha esik: real conditions",
  "goal": "Talk about real, likely conditions with ha and the ordinary present or the fog future.",
  "can": [
   "Say Maradok, ha esik and Maradni fogok, ha esik",
   "Add ha tudsz, ha kell and ha lehetséges to requests and offers",
   "Put the ha clause first or second: Ha akarod, most segíthetek neked"
  ],
  "words": [
   [
    "maradok",
    "I stay, I'll stay",
    "v"
   ],
   [
    "maradni",
    "to stay",
    "v"
   ],
   [
    "lehetséges",
    "possible",
    "adj"
   ],
   [
    "szigorú",
    "strict",
    "adj"
   ],
   [
    "visszajövök",
    "I'll come back",
    "v"
   ],
   [
    "segíthetek",
    "I can help",
    "v"
   ],
   [
    "akarod",
    "you want it",
    "v"
   ],
   [
    "aludj",
    "sleep (command)",
    "v"
   ],
   [
    "valamennyit",
    "some, a bit",
    "adv"
   ],
   [
    "gyere",
    "come (command)",
    "v"
   ],
   [
    "tudsz",
    "you can",
    "v"
   ],
   [
    "tudok",
    "I can",
    "v"
   ],
   [
    "befejezni",
    "to finish",
    "v"
   ],
   [
    "holnapra",
    "by tomorrow",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Real conditions with ha",
   "summary": "Ha means if for a real, open condition: Maradok, ha esik means I'll stay if it rains.",
   "body": [
    "**Ha** means 'if' when the condition may really happen. Both halves use the ordinary present, which also covers the English future here: **Maradok, ha esik** (I'll stay if it rains).",
    "You can put the main clause in the **fog** + infinitive future instead; the meaning stays the same: **Maradni fogok, ha esik** (I'll stay if it rains).",
    "The ha clause can come second or first; in the attested examples a comma always separates the two clauses: **Visszajövök holnap, ha tudok** and **Ha akarod, most segíthetek neked** (If you want, I can help you now).",
    "Short ha clauses soften requests and offers: **ha tudsz** (if you can), **ha kell** (if necessary), **ha lehetséges** (if possible). **Aludj valamennyit, ha tudsz.** **Hétfőn gyere, ha lehetséges.** **Tudok szigorú lenni, ha kell.**",
    "Keep this apart from the -na / -ne conditional you met earlier (**lennék, mennék**). With a real, likely condition the verb stays in the plain present: **Maradok, ha esik**."
   ],
   "ex": [
    [
     "Maradok, ha esik.",
     "I'll stay if it rains."
    ],
    [
     "Maradni fogok, ha esik.",
     "I'll stay if it rains."
    ],
    [
     "Visszajövök holnap, ha tudok.",
     "I'll come back tomorrow if I can."
    ],
    [
     "Tudok szigorú lenni, ha kell.",
     "I can be strict when necessary."
    ],
    [
     "Hétfőn gyere, ha lehetséges.",
     "Come on Monday if possible."
    ],
    [
     "Ha akarod, most segíthetek neked.",
     "If you want, I can help you now."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian, with the present tense: I'll stay if it rains.",
     [
      "Maradok, ha esik."
     ]
    ],
    [
     "Say in Hungarian, using fog: I'll stay if it rains.",
     [
      "Maradni fogok, ha esik."
     ]
    ],
    [
     "Say in Hungarian: Get some sleep if you can.",
     [
      "Aludj valamennyit, ha tudsz."
     ]
    ],
    [
     "Say in Hungarian: Come on Monday if possible.",
     [
      "Hétfőn gyere, ha lehetséges."
     ]
    ],
    [
     "Say in Hungarian: I can be strict when necessary.",
     [
      "Tudok szigorú lenni, ha kell."
     ]
    ],
    [
     "Say in Hungarian: I'll come back tomorrow if I can.",
     [
      "Visszajövök holnap, ha tudok."
     ]
    ]
   ],
   "mistake": [
    "Maradnék, ha esik.",
    "Maradok, ha esik.",
    "For a real, likely condition use the plain present, not the -nék conditional."
   ]
  },
  "dialogue": {
   "title": "Ha tudsz",
   "lines": [
    [
     "A",
     "Fáradt vagyok.",
     "I'm tired."
    ],
    [
     "B",
     "Aludj valamennyit, ha tudsz.",
     "Get some sleep if you can."
    ],
    [
     "A",
     "Nem tudom befejezni holnapra.",
     "I can't finish this by tomorrow."
    ],
    [
     "B",
     "Ha akarod, most segíthetek neked.",
     "If you want, I can help you now."
    ],
    [
     "A",
     "Köszönöm! Visszajövök holnap, ha tudok.",
     "Thank you! I'll come back tomorrow if I can."
    ],
    [
     "B",
     "Hétfőn gyere, ha lehetséges.",
     "Come on Monday if possible."
    ],
    [
     "A",
     "Rendben. Szia!",
     "OK. Bye!"
    ],
    [
     "B",
     "Szia!",
     "Bye!"
    ]
   ],
   "qs": [
    {
     "q": "What does B offer to do?",
     "a": [
      "Help now",
      "help A now",
      "help"
     ]
    },
    {
     "q": "When does B suggest coming back?",
     "a": [
      "On Monday",
      "Monday"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Amikor megérkeztem: telling events in order",
  "goal": "Tell what happened in order with amikor / mikor clauses, előtt, után and nem sokkal azután.",
  "can": [
   "Join two past events with amikor: Amikor megérkeztem a házhoz, bekopogtam",
   "Say what was going on when something happened: Mikor Tom felébredt, Mari zuhanyozott",
   "Sequence events with vacsora előtt, halála után and nem sokkal azután"
  ],
  "words": [
   [
    "amikor",
    "when (in statements)",
    "conj"
   ],
   [
    "megérkeztem",
    "I arrived",
    "v"
   ],
   [
    "bekopogtam",
    "I knocked",
    "v"
   ],
   [
    "bejárati",
    "front, entrance (of a door)",
    "adj"
   ],
   [
    "felébredt",
    "woke up",
    "v"
   ],
   [
    "zuhanyozott",
    "was taking a shower",
    "v"
   ],
   [
    "vacsora",
    "supper, dinner",
    "n"
   ],
   [
    "tanultam",
    "I studied",
    "v"
   ],
   [
    "azután",
    "after that",
    "adv"
   ],
   [
    "elmentünk",
    "we left",
    "v"
   ],
   [
    "halála",
    "his death",
    "n"
   ],
   [
    "folytattam",
    "I continued",
    "v"
   ],
   [
    "végre",
    "finally",
    "adv"
   ],
   [
    "megérkezett",
    "arrived",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: amikor, előtt, után",
   "summary": "Amikor joins two past events: Amikor megérkeztem a házhoz, bekopogtam a bejárati ajtón means When I arrived at the house, I knocked at the front door.",
   "body": [
    "**Amikor** introduces a 'when' clause in a statement. The clause usually comes first and a comma separates it from the main clause: **Amikor megérkeztem a házhoz, bekopogtam a bejárati ajtón** (When I arrived at the house, I knocked at the front door). Both verbs use the past -t / -tt you learned at A2.",
    "**Mikor** is the question word 'when?' (**Mikor mész?**), but it also works as a shorter 'when' in statements: **Mikor Tom felébredt, Mari zuhanyozott** (When Tom woke up, Mary was taking a shower). Hungarian has no separate progressive form, so **zuhanyozott** covers both 'showered' and 'was taking a shower'; context gives the background reading.",
    "For 'before' and 'after' a noun, use the postpositions **előtt** and **után**, placed after the noun: **Vacsora előtt tanultam** (I studied before supper); **Tom halála után felesége újra férjhez ment** (Tom's wife remarried after his death).",
    "To link a new event to the previous sentence, use **azután** 'after that': **Nem sokkal azután elmentünk** (We left soon after that). **Végre** marks a long-awaited end: **A vonat végre megérkezett** (The train finally arrived)."
   ],
   "ex": [
    [
     "Amikor megérkeztem a házhoz, bekopogtam a bejárati ajtón.",
     "When I arrived at the house, I knocked at the front door."
    ],
    [
     "Mikor Tom felébredt, Mari zuhanyozott.",
     "When Tom woke up, Mary was taking a shower."
    ],
    [
     "Vacsora előtt tanultam.",
     "I studied before supper."
    ],
    [
     "Nem sokkal azután elmentünk.",
     "We left soon after that."
    ],
    [
     "Tom halála után felesége újra férjhez ment.",
     "Tom's wife remarried after his death."
    ],
    [
     "A vonat végre megérkezett.",
     "The train finally arrived."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: I studied before supper.",
     [
      "Vacsora előtt tanultam."
     ]
    ],
    [
     "Say in Hungarian: When Tom woke up, Mary was taking a shower.",
     [
      "Mikor Tom felébredt, Mari zuhanyozott.",
      "Amikor Tom felébredt, Mari zuhanyozott."
     ]
    ],
    [
     "Say in Hungarian, using elmentünk: We left soon after that.",
     [
      "Nem sokkal azután elmentünk."
     ]
    ],
    [
     "Say in Hungarian: The train finally arrived.",
     [
      "A vonat végre megérkezett."
     ]
    ],
    [
     "Say in Hungarian: I was tired, but continued working.",
     [
      "Fáradt voltam, de folytattam a munkát."
     ]
    ],
    [
     "Say in Hungarian: When I arrived at the house, I knocked at the front door.",
     [
      "Amikor megérkeztem a házhoz, bekopogtam a bejárati ajtón."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mi történt?",
   "lines": [
    [
     "A",
     "Mi történt?",
     "What happened?"
    ],
    [
     "B",
     "Amikor megérkeztem a házhoz, bekopogtam a bejárati ajtón.",
     "When I arrived at the house, I knocked at the front door."
    ],
    [
     "A",
     "És Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Mikor Tom felébredt, Mari zuhanyozott.",
     "When Tom woke up, Mary was taking a shower."
    ],
    [
     "A",
     "És azután?",
     "And after that?"
    ],
    [
     "B",
     "Nem sokkal azután elmentünk.",
     "We left soon after that."
    ],
    [
     "A",
     "Fáradt voltál?",
     "Were you tired?"
    ],
    [
     "B",
     "Igen. Mind fáradtak voltunk.",
     "Yes. We were all tired."
    ]
   ],
   "qs": [
    {
     "q": "What did B do on arriving at the house?",
     "a": [
      "Knocked at the front door",
      "knocked on the door",
      "knocked"
     ]
    },
    {
     "q": "What was Mary doing when Tom woke up?",
     "a": [
      "Taking a shower",
      "showering"
     ]
    }
   ]
  },
  "text": {
   "title": "Egy hosszú nap",
   "kind": "Story",
   "paras": [
    [
     "Vacsora előtt tanultam. Fáradt voltam, de folytattam a munkát. Mind fáradtak voltunk.",
     "I studied before supper. I was tired, but continued working. We were all tired."
    ],
    [
     "Amikor megérkeztem a házhoz, bekopogtam a bejárati ajtón. Mikor Tom felébredt, Mari zuhanyozott.",
     "When I arrived at the house, I knocked at the front door. When Tom woke up, Mary was taking a shower."
    ],
    [
     "Nem sokkal azután elmentünk. A vonat végre megérkezett. Végre itthon vagyunk!",
     "We left soon after that. The train finally arrived. We're finally home!"
    ]
   ],
   "qs": [
    {
     "q": "What did the narrator do before supper?",
     "a": [
      "Studied",
      "studied"
     ]
    },
    {
     "q": "What was Mary doing when Tom woke up?",
     "a": [
      "Taking a shower",
      "showering"
     ]
    },
    {
     "q": "How did they travel home?",
     "a": [
      "By train",
      "train",
      "the train"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Szerintem, azt hiszem, mert: opinions with reasons",
  "goal": "Give an opinion, say whose opinion it is, and back it with a reason using mert.",
  "can": [
   "Introduce opinions with szerintem, azt hiszem and Tom szerint",
   "Give a reason with mert: Dühös vagyok, mert ellopta valaki a biciklim",
   "Judge briefly with Ez nyilvánvalóan egy hiba, Ez nem logikus, Ez túlzás"
  ],
  "words": [
   [
    "szerintem",
    "in my opinion, I think",
    "adv"
   ],
   [
    "szerint",
    "according to",
    "postp"
   ],
   [
    "azt hiszem",
    "I think",
    "phrase"
   ],
   [
    "nyilvánvalóan",
    "obviously",
    "adv"
   ],
   [
    "hiba",
    "mistake",
    "n"
   ],
   [
    "logikus",
    "logical",
    "adj"
   ],
   [
    "túlzás",
    "exaggeration, too much",
    "n"
   ],
   [
    "dühös",
    "angry",
    "adj"
   ],
   [
    "ellopta",
    "stole it",
    "v"
   ],
   [
    "jobban szeretem",
    "I prefer",
    "phrase"
   ],
   [
    "kedvelem",
    "I like",
    "v"
   ],
   [
    "kedvenced",
    "your favourite",
    "n"
   ],
   [
    "általában",
    "usually",
    "adv"
   ],
   [
    "téved",
    "is wrong, is mistaken",
    "v"
   ]
  ],
  "grammar": {
   "title": "Opinions and reasons: szerintem, azt hiszem, mert",
   "summary": "Szerintem introduces your own view: Szerintem elmegy means I think it's OK.",
   "body": [
    "**Szerint** means 'according to' and, like other Hungarian postpositions, follows its noun: **Tom szerint** (according to Tom). With a personal ending it gives your own view: **Szerintem elmegy** (I think it's OK).",
    "**Azt hiszem, …** means 'I think (that) …'. The word **azt** points forward to the clause after the comma: **Azt hiszem, találtam valami jobbat** (I think I've found something better). **Remélem, …** works the same way: **Remélem, győzöl** (I hope you win).",
    "**Mert** gives the reason and follows a comma: **Dühös vagyok, mert ellopta valaki a biciklim** (I'm angry because someone stole my bicycle). Ask for a reason with **Miért?**: **Miért ez a film a kedvenced?** (Why is this movie your favourite?).",
    "To set your view against someone else's, use **én pedig**: **Tom szerint jól tudsz franciául, én pedig tudom, hogy ez nem így van** (Tom thinks you're good at French, but I know you're not). For a preference, use **jobban szeretem**: **Én a francia filmeket jobban szeretem** (I prefer French movies).",
    "Short verdicts need no verb 'is' after **ez** + adjective or noun phrase in these examples: **Ez nem logikus** (It's not logical), **Ez túlzás** (This is extreme), **Ez nyilvánvalóan egy hiba** (It's obviously a mistake)."
   ],
   "ex": [
    [
     "Szerintem elmegy.",
     "I think it's OK."
    ],
    [
     "Azt hiszem, találtam valami jobbat.",
     "I think I've found something better."
    ],
    [
     "Dühös vagyok, mert ellopta valaki a biciklim.",
     "I'm angry because someone stole my bicycle."
    ],
    [
     "Én a francia filmeket jobban szeretem.",
     "I prefer French movies."
    ],
    [
     "Ez nyilvánvalóan egy hiba.",
     "It's obviously a mistake."
    ],
    [
     "Tom szerint jól tudsz franciául, én pedig tudom, hogy ez nem így van.",
     "Tom thinks you're good at French, but I know you're not."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: I think I've found something better.",
     [
      "Azt hiszem, találtam valami jobbat."
     ]
    ],
    [
     "Say in Hungarian: I'm angry because someone stole my bicycle.",
     [
      "Dühös vagyok, mert ellopta valaki a biciklim."
     ]
    ],
    [
     "Say in Hungarian: It's obviously a mistake.",
     [
      "Ez nyilvánvalóan egy hiba."
     ]
    ],
    [
     "Say in Hungarian: I prefer French movies.",
     [
      "Én a francia filmeket jobban szeretem.",
      "A francia filmeket jobban szeretem."
     ]
    ],
    [
     "Say in Hungarian: Why is this movie your favourite?",
     [
      "Miért ez a film a kedvenced?"
     ]
    ],
    [
     "Say in Hungarian: It's not logical.",
     [
      "Ez nem logikus."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Milyen filmeket nézel?",
   "lines": [
    [
     "A",
     "Általában milyen filmeket nézel?",
     "What kind of movies do you usually watch?"
    ],
    [
     "B",
     "Én a francia filmeket jobban szeretem.",
     "I prefer French movies."
    ],
    [
     "A",
     "Miért?",
     "Why?"
    ],
    [
     "B",
     "Kedvelem a francia nyelvet, de még nem beszélem jól.",
     "I like French, but I can't speak it well yet."
    ],
    [
     "A",
     "Tom szerint jól tudsz franciául.",
     "Tom thinks you're good at French."
    ],
    [
     "B",
     "Ez túlzás. Azt hiszem, Tom téved.",
     "That's going too far. I think Tom is wrong."
    ],
    [
     "A",
     "Miért?",
     "Why?"
    ],
    [
     "B",
     "Mert még nem beszélem jól.",
     "Because I can't speak it well yet."
    ]
   ],
   "qs": [
    {
     "q": "What kind of films does B prefer?",
     "a": [
      "French films",
      "French movies"
     ]
    },
    {
     "q": "Why does B think Tom is wrong?",
     "a": [
      "B can't speak French well yet",
      "B doesn't speak it well yet",
      "because B can't speak it well yet"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend asks what kind of films you watch and why. Write a short reply (80–150 words): give your preference, a reason with mert, report what someone else thinks with … szerint, and say whether you agree.",
   "sub": "States a preference with jobban szeretem, gives at least one reason with mert, reports another person's view with szerint, reacts with szerintem or azt hiszem, and asks the friend back.",
   "use": [
    "jobban szeretem",
    "szerint",
    "szerintem"
   ],
   "model": [
    "Szia, Mari! Kérdezted, milyen filmeket nézek. Én a francia filmeket jobban szeretem, mint az amerikaiakat, mert kedvelem a francia nyelvet. Sajnos még nem beszélem jól, ezért nem mindig értek mindent. A vígjátékokat is szeretem, de a háborús filmeket nem, mert túl szomorúak. Tom szerint a francia filmek unalmasak, mert túl sokat beszélnek bennük. Szerintem nincs igaza. Azt hiszem, egy jó film akkor is érdekes, ha kevés dolog történik benne. Tegnap este is vitatkoztunk erről, de végül együtt megnéztünk egy régi francia filmet. Te általában milyen filmeket nézel, és miért?",
    "States a preference with a reason, reports Tom's view and disagrees with it, then asks the friend back."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Elfoglalt lehetsz: deduction and speculation",
  "goal": "Draw conclusions about people's states with lehet, biztos and kell lenni forms, and mark what is only probable with valószínűleg.",
  "can": [
   "Say Elfoglalt lehetsz and Éhes lehetsz (you must be …)",
   "Make a confident guess with biztos: Tom biztos mérges",
   "Conclude with kell and a personal infinitive: Boldognak kell lenniük"
  ],
  "words": [
   [
    "lehetsz",
    "you must be, you may be",
    "v"
   ],
   [
    "elfoglalt",
    "busy",
    "adj"
   ],
   [
    "álmos",
    "sleepy",
    "adj"
   ],
   [
    "éhes",
    "hungry",
    "adj"
   ],
   [
    "biztos",
    "surely, must (be)",
    "adv"
   ],
   [
    "boldognak",
    "happy (with lenni)",
    "adj"
   ],
   [
    "lenniük",
    "for them to be",
    "v"
   ],
   [
    "óvakodnunk",
    "for us to be careful",
    "v"
   ],
   [
    "hiányzik",
    "is missing",
    "v"
   ],
   [
    "útlevelem",
    "my passport",
    "n"
   ],
   [
    "felelősnek",
    "responsible (with érez)",
    "adj"
   ],
   [
    "mitévő legyek",
    "what I should do",
    "phrase"
   ],
   [
    "sietni",
    "to hurry",
    "v"
   ]
  ],
  "grammar": {
   "title": "Deduction: lehetsz, biztos, kell lenniük",
   "summary": "Lehet forms draw a conclusion: Elfoglalt lehetsz means You must be busy.",
   "body": [
    "**Lehet** is the 'possible' form of the verb 'to be'. With an adjective it states a conclusion about someone's state, and it takes the ordinary person endings: **Elfoglalt lehetsz** (You must be busy), **Álmos lehetsz** (You must be sleepy), **Éhes lehetsz** (You must be hungry).",
    "**Biztos** before an adjective makes a confident guess: **Tom biztos mérges** and **Tom biztos dühös** (Tom must be angry). As in **Vajon Tom fáradt?**, no 'is' verb appears in the third person present before the adjective.",
    "**Kell** with a personal infinitive, the B1 pattern of **Indulnom kell**, can also state a logical conclusion: **Boldognak kell lenniük** (They must be happy). With the infinitive **lenni** the adjective takes **-nak / -nek**: boldog becomes **boldognak**. The same ending appears with érez and tűnik: **Felelősnek éreztem magamat** (I felt responsible), **Annyira ismerősnek tűnik** (It seems so familiar).",
    "Context separates duty from deduction: **Óvakodnunk kell** is advice (We must be careful), while **Boldognak kell lenniük** is a conclusion. For a likely future, add **valószínűleg** to the fog future: **Valószínűleg sírni fogok** (I'll probably cry)."
   ],
   "ex": [
    [
     "Elfoglalt lehetsz.",
     "You must be busy."
    ],
    [
     "Álmos lehetsz.",
     "You must be sleepy."
    ],
    [
     "Tom biztos mérges.",
     "Tom must be angry."
    ],
    [
     "Boldognak kell lenniük.",
     "They must be happy."
    ],
    [
     "Valószínűleg sírni fogok.",
     "I'll probably cry."
    ],
    [
     "Felelősnek éreztem magamat.",
     "I felt responsible."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian, using lehet: You must be busy.",
     [
      "Elfoglalt lehetsz."
     ]
    ],
    [
     "Say in Hungarian, using lehet: You must be sleepy.",
     [
      "Álmos lehetsz."
     ]
    ],
    [
     "Say in Hungarian, using biztos and mérges: Tom must be angry.",
     [
      "Tom biztos mérges."
     ]
    ],
    [
     "Say in Hungarian: They must be happy.",
     [
      "Boldognak kell lenniük."
     ]
    ],
    [
     "Say in Hungarian: I'll probably cry.",
     [
      "Valószínűleg sírni fogok."
     ]
    ],
    [
     "Say in Hungarian: We must be careful.",
     [
      "Óvakodnunk kell."
     ]
    ]
   ],
   "mistake": [
    "Tom biztos mérges van.",
    "Tom biztos mérges.",
    "In the third person present the verb van is left out before an adjective."
   ]
  },
  "dialogue": {
   "title": "Hol az útlevelem?",
   "lines": [
    [
     "A",
     "Az útlevelem hiányzik.",
     "My passport is missing."
    ],
    [
     "B",
     "Tom biztos dühös.",
     "Tom must be angry."
    ],
    [
     "A",
     "Igen. Felelősnek éreztem magamat.",
     "Yes. I felt responsible."
    ],
    [
     "B",
     "Fáradt vagy. Álmos lehetsz.",
     "You're tired. You must be sleepy."
    ],
    [
     "A",
     "Nem. Mondd meg, hogy mitévő legyek.",
     "No. Tell me what to do."
    ],
    [
     "B",
     "Azonnal indulnunk kell. Jobb lesz sietni.",
     "We must leave at once. We'd better hurry."
    ],
    [
     "A",
     "Valószínűleg sírni fogok.",
     "I'll probably cry."
    ],
    [
     "B",
     "Ne törődj vele! Bárki véthet hibát.",
     "Never mind. Anyone can make mistakes."
    ]
   ],
   "qs": [
    {
     "q": "What is missing?",
     "a": [
      "A's passport",
      "the passport",
      "passport"
     ]
    },
    {
     "q": "What does B say they must do?",
     "a": [
      "Leave at once",
      "leave immediately",
      "hurry"
     ]
    }
   ]
  },
  "text": {
   "title": "Hiányzik az útlevelem",
   "kind": "Story",
   "paras": [
    [
     "Az útlevelem hiányzik. Mi történt? Engem leszámítva senki sincs itt.",
     "My passport is missing. What happened? There's no one but me here."
    ],
    [
     "Tom biztos dühös. Nem tudtam, mitévő legyek. Felelősnek éreztem magamat.",
     "Tom must be angry. I was at my wit's end as to how to act. I felt responsible."
    ],
    [
     "Azonnal indulnunk kell. Jobb lesz sietni. Fél háromra ott kell lennem.",
     "We must leave at once. We'd better hurry. I need to be there by 2:30."
    ]
   ],
   "qs": [
    {
     "q": "Who else is there with the narrator?",
     "a": [
      "No one",
      "nobody"
     ]
    },
    {
     "q": "How does the narrator feel?",
     "a": [
      "Responsible",
      "responsible"
     ]
    },
    {
     "q": "By what time must the narrator be there?",
     "a": [
      "By 2:30",
      "half past two",
      "2:30"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tom has not listened to you all day. Write a short note to a friend (80–150 words) guessing why, using lehet and biztos, giving advice with kell, and saying what will probably happen.",
   "sub": "Makes at least two deductions with lehet and biztos, gives a reason with mert, uses one kell + personal infinitive, and ends with a likely next step using valószínűleg.",
   "use": [
    "elfoglalt",
    "biztos"
   ],
   "model": [
    "Szia, Mari! Nem tudom, mi történt Tommal. Egész nap nem figyelt rám: kétszer is kérdeztem tőle valamit, de csak nézett ki az ablakon. Elfoglalt lehet, mert holnap utazunk, és még sok dolga van. Éhes is lehet, mert ma nem ebédelt. Vagy talán haragszik rám. Igen, biztos mérges, mert nem találom az útlevelemet, pedig tegnap is mondta, hogy keressem meg. Ha este felhív téged, kedvesnek kell lenned hozzá, és nem szabad az útlevélről kérdezned. Vacsora után valószínűleg bocsánatot kérek tőle, és holnap már együtt nevetünk az egészen.",
    "Moves from an observation to deductions with lehet and biztos, each with a reason, then gives advice with kedvesnek kell lenned and a probable next step with valószínűleg."
   ]
  }
 }
]);
