import { advBlock } from './_adv.js';

// Toki Pona B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TOK = advBlock('tok', 18, [
 {
  "level": "A1",
  "title": "kule: colours",
  "goal": "Describe things by their colour and ask what colour something is.",
  "can": [
   "Put a colour word after a noun: kasi kule lili li laso",
   "Combine colours: loje walo (pink), pimeja walo (grey)",
   "Ask: sinpin len sina li jo e kule seme?"
  ],
  "words": [
   [
    "kule",
    "colour",
    "n"
   ],
   [
    "loje",
    "red",
    "adj"
   ],
   [
    "laso",
    "blue, green",
    "adj"
   ],
   [
    "walo",
    "white, light-coloured",
    "adj"
   ],
   [
    "jelo",
    "yellow",
    "adj"
   ],
   [
    "pimeja",
    "black, dark",
    "adj"
   ],
   [
    "loje walo",
    "pink",
    "adj"
   ],
   [
    "kasi kule",
    "flower",
    "n"
   ],
   [
    "soweli suwi",
    "cat",
    "n"
   ],
   [
    "sinpin len",
    "shirt",
    "n"
   ]
  ],
  "grammar": {
   "title": "Colour words as describing words",
   "summary": "Colour words follow the noun or come after li, as in lipu li loje walo (The book is pink).",
   "body": [
    "A colour word in Toki Pona is an ordinary describing word, so it comes **after** the noun it describes. In **len meli loje li sin** (The red skirt is new), **loje** follows **len meli**. Several describing words can pile up: **kasi kule lili li laso** (The little flower is blue).",
    "To say that something *is* a colour, put the colour after **li**: **ona li jelo** (It's yellow). After **mi** or **sina** alone, **li** is left out, as in **sina jelo** (You're yellow).",
    "Two colour words can be combined to name a mixed colour. **loje walo** (red + white) is pink: **lipu li loje walo** (The book is pink). **pimeja walo** (dark + light) is grey: **kon sewi li pimeja walo mute lon ma** (It's very gray outside).",
    "To ask about colour, use **kule seme** (what colour): **sinpin len sina li jo e kule seme?** (What color is your shirt?). To say something *turns* a colour, use **kama**: **jan Ton li kama loje** (Tom turned red)."
   ],
   "ex": [
    [
     "kasi kule lili li laso.",
     "The little flower is blue."
    ],
    [
     "tomo tawa sin mi li walo.",
     "My new car is white."
    ],
    [
     "len meli loje li sin.",
     "The red skirt is new."
    ],
    [
     "soweli suwi walo li moku e pan.",
     "The white cat is eating bread."
    ],
    [
     "lipu li loje walo.",
     "The book is pink."
    ],
    [
     "kon sewi li pimeja walo mute lon ma.",
     "It's very gray outside."
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: The book is pink.",
     [
      "lipu li loje walo."
     ]
    ],
    [
     "Say in Toki Pona: It's yellow.",
     [
      "ona li jelo."
     ]
    ],
    [
     "Say in Toki Pona: Tom's car is blue.",
     [
      "tomo tawa pi jan Ton li laso."
     ]
    ],
    [
     "Say in Toki Pona: The white cat is eating bread.",
     [
      "soweli suwi walo li moku e pan."
     ]
    ],
    [
     "Say in Toki Pona: Tom turned red.",
     [
      "jan Ton li kama loje."
     ]
    ],
    [
     "Ask in Toki Pona: What color is your shirt?",
     [
      "sinpin len sina li jo e kule seme?"
     ]
    ]
   ],
   "mistake": [
    "sina li jelo.",
    "sina jelo.",
    "After sina (or mi) on its own, li is left out."
   ]
  },
  "dialogue": {
   "title": "What colour do you like?",
   "lines": [
    [
     "A",
     "sinpin len sina li jo e kule seme?",
     "What color is your shirt?"
    ],
    [
     "B",
     "ona li jelo.",
     "It's yellow."
    ],
    [
     "A",
     "laso anu loje la kule seme li pona tawa sina?",
     "Blue or red: which colour do you like?"
    ],
    [
     "B",
     "laso li pona tawa mi.",
     "I like blue."
    ],
    [
     "A",
     "kasi kule lili li laso.",
     "The little flower is blue."
    ],
    [
     "B",
     "ni li kasi kule pi pona lukin.",
     "This is a beautiful flower."
    ]
   ],
   "qs": [
    {
     "q": "What colour is B's shirt?",
     "a": [
      "Yellow",
      "yellow"
     ]
    },
    {
     "q": "Which colour does B like?",
     "a": [
      "Blue",
      "blue"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe five things around you or that you own, giving the colour of each one, and say which colour you like.",
   "sub": "Five short sentences with a colour word after li or after the noun, and one sentence with pona tawa mi.",
   "use": [
    "walo",
    "laso",
    "kasi kule"
   ],
   "model": [
    "soweli tomo mi li walo. tomo tawa pi jan Ton li laso. kasi kule mute li lon ma kasi. len meli loje li sin. laso li pona tawa mi.",
    "Each sentence puts the colour after li or after the noun, and the last one states a preference."
   ]
  }
 },
 {
  "level": "A1",
  "title": "anu seme? Yes/no questions",
  "goal": "Ask and answer yes/no questions in two ways.",
  "can": [
   "Ask with anu seme: ni li soweli tomo anu seme?",
   "Ask with the X ala X pattern: sina jo ala jo e ilo open ni?",
   "Answer with lon or ala"
  ],
  "words": [
   [
    "anu seme",
    "or what? (turns a statement into a yes/no question)",
    "phrase"
   ],
   [
    "ken ala ken",
    "can ... ? may ... ?",
    "phrase"
   ],
   [
    "ilo open",
    "key",
    "n"
   ],
   [
    "len noka",
    "shoe, sock; to wear shoes",
    "n"
   ],
   [
    "lipu moku",
    "menu",
    "n"
   ],
   [
    "ilo toki",
    "telephone",
    "n"
   ],
   [
    "kili suwi",
    "apple",
    "n"
   ],
   [
    "waso",
    "bird",
    "n"
   ],
   [
    "soweli tomo",
    "dog, pet",
    "n"
   ],
   [
    "sitelen",
    "to write; picture",
    "v"
   ]
  ],
  "grammar": {
   "title": "Yes/no questions: anu seme and X ala X",
   "summary": "Add anu seme to a statement or repeat the verb with ala, as in sina jo ala jo e ilo open ni? (Is this your key?).",
   "body": [
    "The easiest yes/no question is a statement with **anu seme?** (or what?) on the end: **sina sitelen anu seme?** (Do you write?), **ni li soweli tomo anu seme?** (Is that a dog?). Nothing else in the sentence changes.",
    "The second way repeats the verb with **ala** in between: **ona li waso ala waso?** (Is it a bird?), **sina jo ala jo e ilo open ni?** (Is this your key?). The object with **e** comes after the repeated verb.",
    "When the sentence has a helper verb such as **ken** or **wile**, it is the helper that is repeated: **mi ken ala ken lukin e lipu moku?** (Can I see the menu?), **sina wile ala wile e kili suwi?** (Do you want an apple?).",
    "To answer, say **lon** for yes, as in **lon. mi kama.** (Yes, I'm coming.), or **ala** for no, as in **ala. sina pona.** (No, thank you.). You can also answer by repeating the verb: to **mi ken ala ken ...?** a speaker can reply **ken a!** (By all means.)."
   ],
   "ex": [
    [
     "sina sitelen anu seme?",
     "Do you write?"
    ],
    [
     "ni li soweli tomo anu seme?",
     "Is that a dog?"
    ],
    [
     "sina jo ala jo e ilo open ni?",
     "Is this your key?"
    ],
    [
     "ona li waso ala waso?",
     "Is it a bird?"
    ],
    [
     "mi ken ala ken lukin e lipu moku?",
     "Can I see the menu?"
    ],
    [
     "sina len ala len noka?",
     "Are you wearing shoes?"
    ]
   ],
   "drills": [
    [
     "Ask in Toki Pona with the X ala X pattern: Is it a bird?",
     [
      "ona li waso ala waso?"
     ]
    ],
    [
     "Ask in Toki Pona: Can I see the menu?",
     [
      "mi ken ala ken lukin e lipu moku?"
     ]
    ],
    [
     "Ask in Toki Pona with the X ala X pattern: Are you wearing shoes?",
     [
      "sina len ala len noka?"
     ]
    ],
    [
     "Ask in Toki Pona with anu seme: Is that a dog?",
     [
      "ni li soweli tomo anu seme?"
     ]
    ],
    [
     "Ask in Toki Pona with the X ala X pattern: Do you want an apple?",
     [
      "sina wile ala wile e kili suwi?"
     ]
    ],
    [
     "Answer in Toki Pona: No, thank you.",
     [
      "ala. sina pona."
     ]
    ]
   ],
   "mistake": [
    "sina jo e ilo open ni ala jo?",
    "sina jo ala jo e ilo open ni?",
    "The repeated verb comes straight after the first one, before e and the object."
   ]
  },
  "dialogue": {
   "title": "At a café",
   "lines": [
    [
     "A",
     "mi ken ala ken lukin e lipu moku?",
     "Can I see the menu?"
    ],
    [
     "B",
     "ken a!",
     "Of course!"
    ],
    [
     "B",
     "sina wile ala wile e kili suwi?",
     "Do you want an apple?"
    ],
    [
     "A",
     "ala. sina pona.",
     "No, thank you."
    ],
    [
     "A",
     "mi ken ala ken kepeken ilo toki?",
     "May I use the phone?"
    ],
    [
     "B",
     "lon. ni li ilo toki.",
     "Yes. This is the phone."
    ],
    [
     "A",
     "sina jo ala jo e ilo open ni?",
     "Is this your key?"
    ],
    [
     "B",
     "lon. sina pona!",
     "Yes. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to see first?",
     "a": [
      "The menu",
      "the menu"
     ]
    },
    {
     "q": "Does A want an apple?",
     "a": [
      "No",
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "tomo tawa: getting around",
  "goal": "Talk about travelling by plane, train and bus and about staying in a hotel.",
  "can": [
   "Say how you travel with kepeken: mi tawa tomo pali kepeken tomo tawa kulupu",
   "Name vehicles and places: tomo tawa kon, tomo tawa linja, ma pi tomo tawa kon",
   "Say where you are staying: mi awen lon tomo lape pi jan tawa"
  ],
  "words": [
   [
    "tomo tawa kon",
    "aeroplane",
    "n"
   ],
   [
    "tomo tawa linja",
    "train",
    "n"
   ],
   [
    "tomo tawa kulupu",
    "bus",
    "n"
   ],
   [
    "kepeken",
    "using, by means of",
    "prep"
   ],
   [
    "ma pi tomo tawa kon",
    "airport",
    "n"
   ],
   [
    "tomo lape pi jan tawa",
    "hotel",
    "n"
   ],
   [
    "poki len",
    "suitcase",
    "n"
   ],
   [
    "tawa weka",
    "trip; to go away",
    "n"
   ],
   [
    "insa",
    "inside",
    "n"
   ],
   [
    "mani lili",
    "cheap; little money",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Getting around with kepeken and tomo tawa",
   "summary": "Put kepeken before the means of transport, as in ona li kama kepeken tomo tawa kulupu (He comes by bus).",
   "body": [
    "**kepeken** means 'using'. Put it after the verb phrase and before the vehicle: **ona li kama kepeken tomo tawa kulupu** (He comes by bus), **ona li tawa ma Pasila kepeken tomo tawa kon** (He will go to Brazil by plane).",
    "Vehicles are all built on **tomo tawa** (moving room, car) with one more word: **tomo tawa kon** (air: plane), **tomo tawa linja** (line: train), **tomo tawa kulupu** (group: bus). Places are built the same way with **pi**: **ma pi tomo tawa kon** is the airport, as in **tomo tawa linja anpa ma li tawa ma pi tomo tawa kon anu seme?** (Does the subway go to the airport?).",
    "Direction comes from **tawa** (to) and **tan** (from), and 'into' is **tawa insa pi**: **jan Ton li tawa insa pi tomo tawa** (Tom got into the car). A vehicle can be the subject too: **tomo tawa kulupu ni li tawa ma tomo** (This bus goes to the city).",
    "A hotel is **tomo lape pi jan tawa** (sleeping house of travellers). To say you are staying there, use **awen lon**: **mi awen lon tomo lape pi jan tawa lon ma tomo Pasen** (I'm staying at a hotel in Boston)."
   ],
   "ex": [
    [
     "ona li kama kepeken tomo tawa kulupu.",
     "He comes by bus."
    ],
    [
     "ona li tawa ma Pasila kepeken tomo tawa kon.",
     "He will go to Brazil by plane."
    ],
    [
     "tomo tawa kulupu ni li tawa ma tomo.",
     "This bus goes to the city."
    ],
    [
     "jan Ton li tawa insa pi tomo tawa.",
     "Tom got into the car."
    ],
    [
     "mi awen lon tomo lape pi jan tawa lon ma tomo Pasen.",
     "I'm staying at a hotel in Boston."
    ],
    [
     "tomo tawa linja anpa ma li tawa ma pi tomo tawa kon anu seme?",
     "Does the subway go to the airport?"
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: He comes by bus.",
     [
      "ona li kama kepeken tomo tawa kulupu."
     ]
    ],
    [
     "Say in Toki Pona: I go to work by bus.",
     [
      "mi tawa tomo pali kepeken tomo tawa kulupu."
     ]
    ],
    [
     "Say in Toki Pona: He will go to Brazil by plane.",
     [
      "ona li tawa ma Pasila kepeken tomo tawa kon."
     ]
    ],
    [
     "Say in Toki Pona: I'm staying at a hotel in Boston.",
     [
      "mi awen lon tomo lape pi jan tawa lon ma tomo Pasen."
     ]
    ],
    [
     "Say in Toki Pona: The bus has just left.",
     [
      "tomo tawa kulupu li tawa lon tenpo pini lili."
     ]
    ],
    [
     "Ask in Toki Pona: Window or aisle?",
     [
      "lupa suno anu nasin?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "To the airport",
   "lines": [
    [
     "A",
     "mi mute li tawa ma pi tomo tawa kon.",
     "We're going to the airport."
    ],
    [
     "B",
     "tomo tawa linja anpa ma li tawa ma pi tomo tawa kon anu seme?",
     "Does the subway go to the airport?"
    ],
    [
     "A",
     "mi sona ala. mi tawa kepeken tomo tawa kulupu.",
     "I don't know. We're going by bus."
    ],
    [
     "B",
     "tomo tawa kulupu li tawa lon tenpo pini lili.",
     "The bus has just left."
    ],
    [
     "A",
     "tawa weka kepeken tomo tawa linja li ijo pi mani seme?",
     "How much does a trip by train cost?"
    ],
    [
     "B",
     "lipu pi tomo tawa linja anpa ma li ijo pi mani lili.",
     "The ticket for the subway is cheap."
    ],
    [
     "A",
     "pona. mi tawa kepeken tomo tawa linja.",
     "Good. We'll go by train."
    ]
   ],
   "qs": [
    {
     "q": "Where are A and their companions going?",
     "a": [
      "To the airport",
      "the airport"
     ]
    },
    {
     "q": "Why can't they take the bus?",
     "a": [
      "It has just left",
      "the bus has just left"
     ]
    },
    {
     "q": "How do they decide to travel?",
     "a": [
      "By train",
      "by subway"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter from Boston",
   "kind": "Letter",
   "paras": [
    [
     "mi tawa ma tomo Pasen kepeken tomo tawa kon. mi awen lon tomo lape pi jan tawa lon ma tomo Pasen. poki len mi li lon insa pi tomo lape.",
     "I went to Boston by plane. I'm staying at a hotel in Boston. My suitcase is inside the hotel."
    ],
    [
     "tenpo suno ale la mi tawa kepeken tomo tawa kulupu. tomo tawa kulupu ni li tawa ma tomo. jan mute li lon insa pi tomo tawa kulupu.",
     "Every day I travel by bus. This bus goes to the city. Many people are inside the bus."
    ],
    [
     "lipu pi tomo tawa linja anpa ma li ijo pi mani lili. tenpo kama la mi tawa ma pi tomo tawa kon. tawa weka ali li tawa weka musi.",
     "The ticket for the subway is cheap. Later I will go to the airport. Every trip is an adventure."
    ]
   ],
   "qs": [
    {
     "q": "How did the writer get to Boston?",
     "a": [
      "By plane",
      "by aeroplane"
     ]
    },
    {
     "q": "How does the writer travel every day?",
     "a": [
      "By bus",
      "bus"
     ]
    },
    {
     "q": "What does the writer say about the subway ticket?",
     "a": [
      "It is cheap",
      "cheap"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend about a trip: how you travelled, where you are staying and how you get around each day.",
   "sub": "Name at least two kinds of transport with kepeken, say where you are staying with awen lon, and end with a comment on the trip.",
   "use": [
    "tomo tawa kon",
    "tomo tawa kulupu",
    "tawa weka"
   ],
   "model": [
    "mi tawa ma tomo Pasen kepeken tomo tawa kon. mi awen lon tomo lape pi jan tawa. tenpo suno ale la mi tawa kepeken tomo tawa kulupu. lipu pi tomo tawa linja anpa ma li ijo pi mani lili. tawa weka ali li tawa weka musi.",
    "It uses kepeken twice, names the hotel and closes with a quoted saying about travel."
   ]
  }
 },
 {
  "level": "B1",
  "title": "jan ni: relative clauses",
  "goal": "Describe people, places and things with a whole sentence after ni:.",
  "can": [
   "Build 'the person who' with jan ni: ona li ...",
   "Build 'a place where' with tomo ni: ... lon ona",
   "Build 'whose' with ... pi sijelo ona"
  ],
  "words": [
   [
    "pana e sona",
    "to teach",
    "phrase"
   ],
   [
    "nimi pona",
    "kind words, thanks",
    "n"
   ],
   [
    "utala musi",
    "sport, competitive game",
    "n"
   ],
   [
    "supa sitelen",
    "desk",
    "n"
   ],
   [
    "telo oko",
    "tears",
    "n"
   ],
   [
    "pilin akesi",
    "to be afraid",
    "phrase"
   ],
   [
    "kama jo",
    "to get, to find",
    "phrase"
   ],
   [
    "weka",
    "missing, away",
    "adj"
   ],
   [
    "nasin",
    "way, method",
    "n"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with ni: and ona",
   "summary": "Put ni: after a noun and follow it with a full sentence that uses ona, as in jan Ton li jan ni: ona li toki e nasin pi pali ni tawa mi mute (Tom is the one who told us how to do that).",
   "body": [
    "Toki Pona has no word for 'who' or 'which'. Instead, put **ni:** after the noun and follow it with a complete sentence. Inside that sentence, **ona** points back to the noun: **mi mute li wile e jan ni: ona li pana e sona pi utala musi** (We need a person who teaches sport, a coach).",
    "The sentence after **ni:** uses normal **li** and **e**. In **mi wile pana e nimi pona tawa jan ni: ona li awen e mi** (I want to thank the people who saved me), **ona** is the subject; in **lipu ni li weka: mi kama jo e ona lon tenpo lili** (The book that I borrowed is missing), **ona** is the object.",
    "For 'a place where', end the clause with **lon ona** (at it): **sina kama jo e tomo ni: sina ken awen lon ona** (You'll find a place where you can stay). For 'whose', use **pi ... ona**: **jan seme li meli ni: sitelen pi sijelo ona li lon supa sitelen sina?** (Who is the woman whose picture is on your desk?).",
    "When the person in the clause is **mi** or **sina**, that pronoun is used instead of **ona**: **mi jan ni: mi pilin e ike taso tan tenpo kama** (I'm a person who only expects bad things from the future)."
   ],
   "ex": [
    [
     "mi mute li wile e jan ni: ona li pana e sona pi utala musi.",
     "We need a person who teaches sport (a coach)."
    ],
    [
     "jan Ton li jan ni: ona li toki e nasin pi pali ni tawa mi mute.",
     "Tom is the one who told us how to do that."
    ],
    [
     "mi wile pana e nimi pona tawa jan ni: ona li awen e mi.",
     "I want to thank the people who saved me."
    ],
    [
     "o pilin akesi ala. sina kama jo e tomo ni: sina ken awen lon ona.",
     "Don't be scared. You'll find a place where you can stay."
    ],
    [
     "lipu ni li weka: mi kama jo e ona lon tenpo lili.",
     "The book that I borrowed is missing."
    ],
    [
     "jan seme li meli ni: sitelen pi sijelo ona li lon supa sitelen sina?",
     "Who is the woman whose picture is on your desk?"
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: Tom is the one who told us how to do that.",
     [
      "jan Ton li jan ni: ona li toki e nasin pi pali ni tawa mi mute."
     ]
    ],
    [
     "Say in Toki Pona: We need a person who teaches sport.",
     [
      "mi mute li wile e jan ni: ona li pana e sona pi utala musi."
     ]
    ],
    [
     "Say in Toki Pona: I want to thank the people who saved me.",
     [
      "mi wile pana e nimi pona tawa jan ni: ona li awen e mi."
     ]
    ],
    [
     "Say in Toki Pona: The book that I borrowed is missing.",
     [
      "lipu ni li weka: mi kama jo e ona lon tenpo lili."
     ]
    ],
    [
     "Say in Toki Pona: I'm a person who only expects bad things from the future.",
     [
      "mi jan ni: mi pilin e ike taso tan tenpo kama."
     ]
    ]
   ],
   "mistake": [
    "mi mute li wile e jan ni: li pana e sona pi utala musi.",
    "mi mute li wile e jan ni: ona li pana e sona pi utala musi.",
    "The sentence after ni: needs its own subject; ona points back to the person."
   ]
  },
  "dialogue": {
   "title": "In the office",
   "lines": [
    [
     "A",
     "jan seme li meli ni: sitelen pi sijelo ona li lon supa sitelen sina?",
     "Who is the woman whose picture is on your desk?"
    ],
    [
     "B",
     "ona li mama meli mi. ona li jan ni: ona li pana e sona pi toki Inli tawa mi.",
     "She's my mother. She is the person who taught me English."
    ],
    [
     "A",
     "lipu ni li weka: mi kama jo e ona lon tenpo lili.",
     "The book that I borrowed is missing."
    ],
    [
     "B",
     "o pilin akesi ala. sina kama jo e ona.",
     "Don't be scared. You'll find it."
    ],
    [
     "A",
     "mi mute li wile e jan ni: ona li pana e sona pi utala musi.",
     "We need a person who teaches sport (a coach)."
    ],
    [
     "B",
     "jan Ton li jan ni: ona li toki e nasin pi pali ni tawa mi mute.",
     "Tom is the one who told us how to do that."
    ],
    [
     "A",
     "pona. mi wile toki tawa jan Ton.",
     "Good. I want to talk to Tom."
    ]
   ],
   "qs": [
    {
     "q": "Who is the woman in the picture?",
     "a": [
      "B's mother",
      "her mother"
     ]
    },
    {
     "q": "What did she teach B?",
     "a": [
      "English"
     ]
    },
    {
     "q": "Who does A want to talk to?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "tenpo nanpa wan la: telling events in order",
  "goal": "Narrate a sequence of past events: first, then, after that, before.",
  "can": [
   "Order events with tenpo nanpa wan la and tenpo nanpa tu la",
   "Say 'after X' with X li pini la and 'eventually' with pini la",
   "Chain actions with a second li: jan Ton li uta e jan Mewi li tawa tomo pali"
  ],
  "words": [
   [
    "tenpo nanpa wan la",
    "first, at first",
    "phrase"
   ],
   [
    "tenpo nanpa tu la",
    "second, then",
    "phrase"
   ],
   [
    "pini la",
    "finally, afterwards, eventually",
    "phrase"
   ],
   [
    "luka",
    "hand",
    "n"
   ],
   [
    "uta",
    "to kiss; mouth",
    "v"
   ],
   [
    "tomo pali",
    "workplace",
    "n"
   ],
   [
    "sitelen tawa",
    "film, movie",
    "n"
   ],
   [
    "tenpo seli",
    "summer",
    "n"
   ],
   [
    "tenpo pi lete lili",
    "autumn",
    "n"
   ],
   [
    "kama sin",
    "to come back",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "Mark the order of events with la-phrases, as in tenpo nanpa wan la mi telo e luka mi. tenpo nanpa tu la mi moku. (First we wash our hands, and then we eat.)",
   "body": [
    "To list steps, start each sentence with a numbered time phrase and **la**: **tenpo nanpa wan la mi telo e luka mi. tenpo nanpa tu la mi moku.** (First, we wash our hands, and then we eat.)",
    "To say 'after X', make X a little sentence with **pini** and put **la** after it: **pali li pini la mi lukin e sina** (I'll see you after work). The same works with seasons: **tenpo seli li pini la tenpo pi lete lili li kama** (When summer ends, autumn comes). On its own, **pini la** means 'in the end, eventually': **pini la jan Ton li kama sin** (Eventually, Tom will be back).",
    "Two actions done one after the other by the same person can share one subject, each introduced by **li**: **jan Ton li uta e jan Mewi li tawa tomo pali** (After kissing Mary, Tom left for work); **jan Ton li pini e kama sona li kama jan utala** (After graduating, Tom enlisted).",
    "'Before' can be expressed by naming the later event with **lon kama ni:**: **jan Ton li tawa weka lon kama ni: mi kama** (Tom left before I arrived)."
   ],
   "ex": [
    [
     "tenpo nanpa wan la mi telo e luka mi. tenpo nanpa tu la mi moku.",
     "First, we wash our hands, and then we eat."
    ],
    [
     "jan Ton li uta e jan Mewi li tawa tomo pali.",
     "After kissing Mary, Tom left for work."
    ],
    [
     "jan Ton li pini e kama sona li kama jan utala.",
     "After graduating, Tom enlisted."
    ],
    [
     "pali li pini la mi lukin e sina.",
     "I'll see you after work."
    ],
    [
     "jan Ton li tawa weka lon kama ni: mi kama.",
     "Tom left before I arrived."
    ],
    [
     "tenpo seli li pini la tenpo pi lete lili li kama.",
     "When summer ends, autumn comes."
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: First, we wash our hands, and then we eat.",
     [
      "tenpo nanpa wan la mi telo e luka mi. tenpo nanpa tu la mi moku."
     ]
    ],
    [
     "Say in Toki Pona: I'll see you after work.",
     [
      "pali li pini la mi lukin e sina."
     ]
    ],
    [
     "Say in Toki Pona: Tom left before I arrived.",
     [
      "jan Ton li tawa weka lon kama ni: mi kama."
     ]
    ],
    [
     "Say in Toki Pona with two li: After kissing Mary, Tom left for work.",
     [
      "jan Ton li uta e jan Mewi li tawa tomo pali."
     ]
    ],
    [
     "Say in Toki Pona: Eventually, Tom will be back.",
     [
      "pini la jan Ton li kama sin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where were you?",
   "lines": [
    [
     "A",
     "tenpo pini la sina lon seme? jan ali li kepeken ilo toki tawa sina.",
     "Where were you? We were all calling you."
    ],
    [
     "B",
     "tenpo nanpa wan la mi lon tomo pali. pali li pini la mi tawa poka pi jan pona mi.",
     "First I was at work. After work I went to see my friends."
    ],
    [
     "A",
     "pini la sina seme?",
     "And then what did you do?"
    ],
    [
     "B",
     "pini la mi lukin e sitelen tawa lon poka pi jan pona mi.",
     "Afterwards I watched a movie with my friends."
    ],
    [
     "A",
     "jan Ton li lon anu seme?",
     "Was Tom there?"
    ],
    [
     "B",
     "ala. jan Ton li tawa weka lon kama ni: mi kama.",
     "No. Tom left before I arrived."
    ]
   ],
   "qs": [
    {
     "q": "Where was B first?",
     "a": [
      "At work",
      "at the workplace"
     ]
    },
    {
     "q": "What did B do afterwards?",
     "a": [
      "Watched a movie with friends",
      "watched a movie"
     ]
    },
    {
     "q": "Why didn't B see Tom?",
     "a": [
      "Tom left before B arrived",
      "he had left"
     ]
    }
   ]
  },
  "text": {
   "title": "Yesterday",
   "kind": "Story",
   "paras": [
    [
     "tenpo suno pini la mi pali mute. tenpo nanpa wan la mi telo e luka mi. tenpo nanpa tu la mi moku.",
     "Yesterday I worked a lot. First I washed my hands. Then I ate."
    ],
    [
     "mi tawa tomo pali kepeken tomo tawa kulupu. pali li pini la mi tawa poka pi jan pona mi.",
     "I went to work by bus. After work I went to see my friends."
    ],
    [
     "pini la mi lukin e sitelen tawa lon poka pi jan pona mi. tenpo pimeja la mi tawa lape.",
     "Afterwards I watched a movie with my friends. At night I went to sleep."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer do before eating?",
     "a": [
      "Washed their hands",
      "washed hands"
     ]
    },
    {
     "q": "How did the writer get to work?",
     "a": [
      "By bus",
      "bus"
     ]
    },
    {
     "q": "What did the writer do with friends?",
     "a": [
      "Watched a movie",
      "watched a film"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "lon tenpo pini: experiences",
  "goal": "Ask and talk about experiences: have you ever, never before, already.",
  "can": [
   "Ask 'have you ever' with lon tenpo pini anu seme?",
   "Say 'never before' with lon tenpo pini ala",
   "Ask 'already finished?' with pini pali"
  ],
  "words": [
   [
    "lon tenpo pini ala",
    "never before",
    "phrase"
   ],
   [
    "tenpo ala la",
    "never",
    "phrase"
   ],
   [
    "pini pali",
    "to finish doing",
    "phrase"
   ],
   [
    "kiwen nanpa",
    "dominoes",
    "n"
   ],
   [
    "linja",
    "hair; line, thread",
    "n"
   ],
   [
    "musi",
    "to play",
    "v"
   ],
   [
    "pipi",
    "insect, spider",
    "n"
   ],
   [
    "ona mute",
    "they",
    "phrase"
   ],
   [
    "pana e pona",
    "to help",
    "phrase"
   ],
   [
    "kule e",
    "to dye, to colour",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Experiences: lon tenpo pini and lon tenpo pini ala",
   "summary": "Add lon tenpo pini to a question to ask about experience, as in sina pali e ona lon tenpo pini anu seme? (Have you ever done it?).",
   "body": [
    "Toki Pona has no perfect tense. To ask whether someone has *ever* done something, add **lon tenpo pini** (in the past) to a yes/no question: **sina pali e ona lon tenpo pini anu seme?** (Have you ever done it?), **sina musi ala musi e kiwen nanpa lon tenpo pini?** (Have you ever played dominoes?).",
    "The time phrase can also come first with **la**: **tenpo pini la sina lon ma Pasiju anu seme?** (Were you ever in Brazil?). A question with **lukin ala lukin e ni:** asks about something seen: **sina lukin ala lukin e ni: pipi li pali e linja mute?** (Have you ever seen a spider making a web?).",
    "To say 'never before', put **ala** after **tenpo pini**: **mi kule e linja mi lon tenpo pini ala** (I've never dyed my hair before). For a general 'never', open with **tenpo ala la**: **tenpo ala la ni li pana e pona tawa mi** (That's never been of any help to me).",
    "'Already' is often expressed by **pini** as a helper verb or by **tenpo pini**: **tenpo ni la sina pini pali e ona anu seme?** (Have you finished it already?), **ona mute li tawa weka lon tenpo pini** (They have already left)."
   ],
   "ex": [
    [
     "sina pali e ona lon tenpo pini anu seme?",
     "Have you ever done it?"
    ],
    [
     "sina musi ala musi e kiwen nanpa lon tenpo pini?",
     "Have you ever played dominoes?"
    ],
    [
     "tenpo pini la sina lon ma Pasiju anu seme?",
     "Were you ever in Brazil?"
    ],
    [
     "mi kule e linja mi lon tenpo pini ala.",
     "I've never dyed my hair before."
    ],
    [
     "tenpo ni la sina pini pali e ona anu seme?",
     "Have you finished it already?"
    ],
    [
     "sina lukin ala lukin e ni: pipi li pali e linja mute?",
     "Have you ever seen a spider making a web?"
    ]
   ],
   "drills": [
    [
     "Ask in Toki Pona with anu seme: Have you ever done it?",
     [
      "sina pali e ona lon tenpo pini anu seme?"
     ]
    ],
    [
     "Ask in Toki Pona with the X ala X pattern: Have you ever played dominoes?",
     [
      "sina musi ala musi e kiwen nanpa lon tenpo pini?"
     ]
    ],
    [
     "Say in Toki Pona: I've never dyed my hair before.",
     [
      "mi kule e linja mi lon tenpo pini ala."
     ]
    ],
    [
     "Ask in Toki Pona: Have you finished it already?",
     [
      "tenpo ni la sina pini pali e ona anu seme?"
     ]
    ],
    [
     "Say in Toki Pona: They have already left.",
     [
      "ona mute li tawa weka lon tenpo pini."
     ]
    ],
    [
     "Say in Toki Pona: That's never been of any help to me.",
     [
      "tenpo ala la ni li pana e pona tawa mi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Have you ever...?",
   "lines": [
    [
     "A",
     "jan Takuja o, sina tawa ala tawa ma Awaje?",
     "Have you ever been to Hawaii, Takuya?"
    ],
    [
     "B",
     "ala. mi tawa ma Awaje lon tenpo pini ala.",
     "No. I've never been to Hawaii."
    ],
    [
     "A",
     "tenpo pini la sina lon ma Pasiju anu seme?",
     "Were you ever in Brazil?"
    ],
    [
     "B",
     "lon. mi lon ma Pasiju lon tenpo pini.",
     "Yes. I was in Brazil once."
    ],
    [
     "A",
     "sina musi ala musi e kiwen nanpa lon tenpo pini?",
     "Have you ever played dominoes?"
    ],
    [
     "B",
     "musi. tenpo mute la mi musi e kiwen nanpa.",
     "Yes. I often play dominoes."
    ]
   ],
   "qs": [
    {
     "q": "Has Takuya been to Hawaii?",
     "a": [
      "No",
      "never"
     ]
    },
    {
     "q": "Which country has Takuya been to?",
     "a": [
      "Brazil"
     ]
    },
    {
     "q": "How does Takuya answer yes to the dominoes question?",
     "a": [
      "By repeating the verb musi",
      "musi"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "tenpo mute la: habits and change",
  "goal": "Say how often you do things and how your life has changed.",
  "can": [
   "Give frequency with tenpo ale la, tenpo mute la, tenpo la, tenpo pi mute lili la",
   "Ask about daily habits with tenpo suno ale la",
   "Contrast then and now with tenpo pini la and tenpo ni la"
  ],
  "words": [
   [
    "tenpo ale la",
    "always",
    "phrase"
   ],
   [
    "tenpo mute la",
    "often",
    "phrase"
   ],
   [
    "tenpo la",
    "sometimes",
    "phrase"
   ],
   [
    "tenpo pi mute lili la",
    "rarely, not often",
    "phrase"
   ],
   [
    "tenpo suno ale",
    "every day",
    "phrase"
   ],
   [
    "tawa wawa",
    "to run",
    "v"
   ],
   [
    "pali kulupu",
    "to work together",
    "v"
   ],
   [
    "en",
    "and (joins subjects)",
    "conj"
   ],
   [
    "lawa e",
    "to drive, to steer",
    "v"
   ],
   [
    "ma tomo",
    "town, city",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change with tenpo ... la",
   "summary": "Put a frequency phrase with la before the sentence, as in tenpo mute la mi en jan Ton li pali kulupu (I often work with Tom).",
   "body": [
    "How often something happens is said with a **tenpo** phrase plus **la** at the start of the sentence. The scale runs from **tenpo ale la** (always) through **tenpo mute la** (often) and **tenpo la** (sometimes) to **tenpo pi mute lili la** (rarely): **tenpo pi mute lili la mi lawa e tomo tawa** (I don't drive often).",
    "The rest of the sentence is unchanged: **tenpo ale la ona li kama sona mute** (He always studies hard). When two people share the action, join them with **en**: **tenpo mute la mi en jan Ton li pali kulupu** (I often work with Tom). Note that **mi en jan Ton** takes **li**.",
    "For 'every day', use **tenpo suno ale la**: **tenpo suno ale la sina tawa wawa ala tawa wawa?** (Do you run daily?). Because **tawa wawa** is a two-word verb, the whole pair is repeated in the question.",
    "To describe change, set **tenpo pini la** (back then) against **tenpo ni la** (now): **tenpo pini la mi jo ala e tomo** (I used to be homeless) and **tenpo ni la mi jo e tomo** (Now I have a home)."
   ],
   "ex": [
    [
     "tenpo la mi pali e ni.",
     "I do that sometimes."
    ],
    [
     "tenpo pi mute lili la mi lawa e tomo tawa.",
     "I don't drive often."
    ],
    [
     "tenpo mute la mi en jan Ton li pali kulupu.",
     "I often work with Tom."
    ],
    [
     "tenpo ale la ona li kama sona mute.",
     "He always studies hard."
    ],
    [
     "tenpo pini la mi jo ala e tomo.",
     "I used to be homeless."
    ],
    [
     "tenpo ni la mi jo e tomo.",
     "Now I have a home."
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: I do that sometimes.",
     [
      "tenpo la mi pali e ni."
     ]
    ],
    [
     "Say in Toki Pona: I don't drive often.",
     [
      "tenpo pi mute lili la mi lawa e tomo tawa."
     ]
    ],
    [
     "Say in Toki Pona: I often work with Tom.",
     [
      "tenpo mute la mi en jan Ton li pali kulupu."
     ]
    ],
    [
     "Ask in Toki Pona with the X ala X pattern: Do you run daily?",
     [
      "tenpo suno ale la sina tawa wawa ala tawa wawa?"
     ]
    ],
    [
     "Say in Toki Pona: I used to be poor.",
     [
      "tenpo pini la mi jo e mani lili."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Daily life",
   "lines": [
    [
     "A",
     "tenpo suno ale la sina tawa wawa ala tawa wawa?",
     "Do you run daily?"
    ],
    [
     "B",
     "ala. tenpo la mi tawa wawa.",
     "No. I run sometimes."
    ],
    [
     "A",
     "tenpo pini la sina lon ma tomo lili anu seme?",
     "Did you live in a small town before?"
    ],
    [
     "B",
     "lon. tenpo pini la mi lon ma tomo lili. tenpo ni la mi lon ma tomo suli.",
     "Yes. I used to live in a small town. Now I live in a big city."
    ],
    [
     "A",
     "tenpo ni la sina pali seme?",
     "What is your work now?"
    ],
    [
     "B",
     "tenpo mute la mi en jan Ton li pali kulupu.",
     "I often work with Tom."
    ],
    [
     "A",
     "sina lawa e tomo tawa anu seme?",
     "Do you drive?"
    ],
    [
     "B",
     "tenpo pi mute lili la mi lawa e tomo tawa.",
     "I don't drive often."
    ]
   ],
   "qs": [
    {
     "q": "How often does B run?",
     "a": [
      "Sometimes"
     ]
    },
    {
     "q": "Where did B live before?",
     "a": [
      "In a small town",
      "a small town"
     ]
    },
    {
     "q": "Who does B often work with?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your weekly routine and how it has changed: what you always, often, sometimes and rarely do, and one thing that was different in the past.",
   "sub": "At least three different frequency phrases with la, and a tenpo pini la / tenpo ni la contrast.",
   "use": [
    "tenpo mute la",
    "tawa wawa",
    "tenpo pi mute lili la"
   ],
   "model": [
    "tenpo pini la mi lon ma tomo lili. tenpo ni la mi lon ma tomo suli. tenpo ale la mi tawa tomo pali kepeken tomo tawa kulupu. tenpo mute la mi tawa wawa. tenpo pi mute lili la mi lawa e tomo tawa.",
    "It moves from past to present and grades frequency from always to rarely."
   ]
  }
 },
 {
  "level": "B2",
  "title": "jan li ...: impersonal and passive meaning",
  "goal": "Express passive and impersonal ideas without a passive voice.",
  "can": [
   "Use generic jan as subject: jan li pana e lipu ni lon ni",
   "Make the affected thing the subject: sewi li pini",
   "Report general knowledge with jan li sona e ni:"
  ],
  "words": [
   [
    "ilo pi sitelen tawa",
    "television",
    "n"
   ],
   [
    "supa moku",
    "plate; dining table",
    "n"
   ],
   [
    "mun",
    "moon",
    "n"
   ],
   [
    "lete e",
    "to freeze, to chill",
    "v"
   ],
   [
    "weka e",
    "to remove, to evict",
    "v"
   ],
   [
    "walo e",
    "to whiten, to paint white",
    "v"
   ],
   [
    "jan ale",
    "everyone",
    "phrase"
   ],
   [
    "sike",
    "ball, sphere",
    "n"
   ],
   [
    "ko",
    "paste, soft substance",
    "n"
   ]
  ],
  "grammar": {
   "title": "Impersonal jan li and passive meaning",
   "summary": "Use jan (someone, people) as the subject where English uses a passive, as in jan li pana e lipu ni lon ni (This book is sold here).",
   "body": [
    "Toki Pona has no passive form of the verb. Where English says 'X is done', Toki Pona usually says 'people/someone do X', with **jan** as a vague subject: **jan li pana e lipu ni lon ni** (This book is sold here), **jan li weka e mi tan tomo** (I've been evicted).",
    "The same works with **ken** for 'can be done': **jan li ken lete e kili** (Berries can be frozen), **jan li ken lukin e ona lon ilo pi sitelen tawa** (They can be seen on TV). Any describing word can become a verb with **e**: **jan li walo e supa moku** (The plate is colored white).",
    "When the doer does not matter at all, make the affected thing the subject and describe its state: **sewi li pini** (The lid is closed), **kili li jaki** (The apples are rotten). A completed change can use **kama**: **jan li kama jo e tomo lon esun** (The house has been sold).",
    "'It is known that ...' is **jan li sona e ni:** followed by the fact: **jan li sona e ni: mun li sike suli ala pi ko tan telo walo soweli** (It is known that the Moon is not a big ball of cheese)."
   ],
   "ex": [
    [
     "jan li pana e lipu ni lon ni.",
     "This book is sold here."
    ],
    [
     "jan li kama jo e tomo lon esun.",
     "The house has been sold."
    ],
    [
     "jan li weka e mi tan tomo.",
     "I've been evicted."
    ],
    [
     "jan li ken lete e kili.",
     "Berries can be frozen."
    ],
    [
     "jan li ken lukin e ona lon ilo pi sitelen tawa.",
     "They can be seen on TV."
    ],
    [
     "jan li walo e supa moku.",
     "The plate is colored white."
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona with jan as subject: This book is sold here.",
     [
      "jan li pana e lipu ni lon ni."
     ]
    ],
    [
     "Say in Toki Pona with jan as subject: The house has been sold.",
     [
      "jan li kama jo e tomo lon esun."
     ]
    ],
    [
     "Say in Toki Pona with jan as subject: Berries can be frozen.",
     [
      "jan li ken lete e kili."
     ]
    ],
    [
     "Say in Toki Pona with jan as subject: I've been evicted.",
     [
      "jan li weka e mi tan tomo."
     ]
    ],
    [
     "Say in Toki Pona: It is known that the Moon is not a big ball of cheese.",
     [
      "jan li sona e ni: mun li sike suli ala pi ko tan telo walo soweli."
     ]
    ],
    [
     "Say in Toki Pona: The lid is closed.",
     [
      "sewi li pini."
     ]
    ]
   ],
   "mistake": [
    "lipu ni li pana lon ni.",
    "jan li pana e lipu ni lon ni.",
    "Use jan as the doer and keep the book as the object; pana with the book as subject would mean the book itself gives."
   ]
  },
  "dialogue": {
   "title": "News about Tom",
   "lines": [
    [
     "A",
     "jan li pana e lipu ni lon ni anu seme?",
     "Is this book sold here?"
    ],
    [
     "B",
     "lon. jan li pana e lipu ni lon ni.",
     "Yes. This book is sold here."
    ],
    [
     "A",
     "tomo pi jan Ton li seme?",
     "What about Tom's house?"
    ],
    [
     "B",
     "jan li kama jo e tomo lon esun.",
     "The house has been sold."
    ],
    [
     "A",
     "a! jan Ton li lon seme?",
     "Oh! Where is Tom?"
    ],
    [
     "B",
     "jan li ken lukin e ona lon ilo pi sitelen tawa.",
     "He can be seen on TV."
    ],
    [
     "A",
     "jan ale li sona e ona anu seme?",
     "Does everyone know him?"
    ]
   ],
   "qs": [
    {
     "q": "Is the book sold in this shop?",
     "a": [
      "Yes"
     ]
    },
    {
     "q": "What has happened to Tom's house?",
     "a": [
      "It has been sold",
      "sold"
     ]
    },
    {
     "q": "Where can Tom be seen?",
     "a": [
      "On TV",
      "on television"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe what is sold, made or done in your town without naming who does it, using impersonal jan li sentences.",
   "sub": "Four or five sentences with jan as a vague subject, including one with ken and one with jan li sona e ni:.",
   "use": [
    "lete e",
    "walo e",
    "ilo pi sitelen tawa"
   ],
   "model": [
    "ma mi la jan li pana e lipu ni lon esun. jan li ken lete e kili. jan li walo e supa moku. jan ale li sona e ni: kili li pona tawa sijelo. jan li ken lukin e ni lon ilo pi sitelen tawa.",
    "Every action is told without a specific doer, as a passive would be in English."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ona o ...: reported requests and permission",
  "goal": "Report requests and advice, and say who lets whom do what.",
  "can": [
   "Report a request with toki e ni tawa X: X o ...",
   "Report advice with toki pona e ni tawa X: X o ...",
   "Express permission with ken e ni: and pana e ken ni tawa X:"
  ],
  "words": [
   [
    "toki pona e",
    "to advise, to say kindly",
    "phrase"
   ],
   [
    "ken e ni",
    "to allow this, to let",
    "phrase"
   ],
   [
    "pana e ken",
    "to give permission",
    "phrase"
   ],
   [
    "palisa luka",
    "finger",
    "n"
   ],
   [
    "palisa ike",
    "splinter",
    "n"
   ],
   [
    "sitelen e",
    "to draw",
    "v"
   ],
   [
    "lukin pali",
    "to try to do",
    "v"
   ],
   [
    "toki e wile",
    "to ask for, to request",
    "phrase"
   ],
   [
    "ona tu",
    "the two of them",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reported requests, advice and permission",
   "summary": "Keep o inside the reported clause, as in ona li toki e ni tawa ona: ona o tawa weka (She told him to go away).",
   "body": [
    "A reported request is **toki e ni tawa X:** followed by the request itself, which keeps **o** after its subject: **ona li toki e ni tawa ona: ona o tawa weka** (She told him to go away). A negative request puts **ala** after the verb: **mi toki e ni tawa jan Ton: ona o pali ala e ni** (I've asked Tom not to do that).",
    "Compare a reported fact, which uses **li**: **mi toki e ni tawa ona: ona li nasa** (I told him he is crazy). The choice between **o** and **li** is what separates 'told him to' from 'told him that'.",
    "Advice is reported the same way with **toki pona** (speak kindly): **ona li toki pona e ni tawa mi: mi o tawa ni** (She advised me to go there). A request can also be named as a wish: **jan Ton li toki e wile ni: mi sitelen e ma** (Tom asked me to draw a map).",
    "Permission uses **ken** as a verb, 'to allow': **jan Ton li ken e ni: mi kalama musi** (Tom let me sing); **o ken ala e ni: ona li lawa e tomo tawa!** (Don't let him drive!). Another way is **pana e ken ni tawa X:** (give X this permission): **o pana e ken ni tawa ona: ona li toki e pilin ona** (Let her say what she thinks)."
   ],
   "ex": [
    [
     "ona li toki e ni tawa ona: ona o tawa weka.",
     "She told him to go away."
    ],
    [
     "mi toki e ni tawa jan Ton: ona o pali ala e ni.",
     "I've asked Tom not to do that."
    ],
    [
     "ona li toki pona e ni tawa mi: mi o tawa ni.",
     "She advised me to go there."
    ],
    [
     "jan Ton li toki e wile ni: mi sitelen e ma.",
     "Tom asked me to draw a map."
    ],
    [
     "jan Ton li ken e ni: mi kalama musi.",
     "Tom let me sing."
    ],
    [
     "o pana e ken ni tawa ona: ona li toki e pilin ona.",
     "Let her say what she thinks."
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: She told him to go away.",
     [
      "ona li toki e ni tawa ona: ona o tawa weka."
     ]
    ],
    [
     "Say in Toki Pona: I've asked Tom not to do that.",
     [
      "mi toki e ni tawa jan Ton: ona o pali ala e ni."
     ]
    ],
    [
     "Say in Toki Pona: She advised me to go there.",
     [
      "ona li toki pona e ni tawa mi: mi o tawa ni."
     ]
    ],
    [
     "Say in Toki Pona using ken e ni: Tom let me sing.",
     [
      "jan Ton li ken e ni: mi kalama musi."
     ]
    ],
    [
     "Say in Toki Pona: Don't let him drive!",
     [
      "o ken ala e ni: ona li lawa e tomo tawa!"
     ]
    ],
    [
     "Say in Toki Pona using pana e ken: We will let him try.",
     [
      "mi pana e ken ni tawa ona: ona li lukin pali."
     ]
    ]
   ],
   "mistake": [
    "mi toki e ni tawa jan Ton: ona li pali ala e ni.",
    "mi toki e ni tawa jan Ton: ona o pali ala e ni.",
    "A reported request keeps o; with li the clause reports a fact (that he does not do it)."
   ]
  },
  "dialogue": {
   "title": "Drawing a map",
   "lines": [
    [
     "A",
     "jan Ton li toki e wile ni: mi sitelen e ma.",
     "Tom asked me to draw a map."
    ],
    [
     "B",
     "sina sitelen ala sitelen e ma lon tenpo pini?",
     "Have you ever drawn a map?"
    ],
    [
     "A",
     "ala. taso mi wile lukin pali.",
     "No. But I want to try."
    ],
    [
     "B",
     "pona. mi toki e ni tawa jan Ton: ona o pana e pona tawa sina.",
     "Good. I'll ask Tom to help you."
    ],
    [
     "A",
     "ala. o pana e ken ni tawa mi: mi pali e ni taso.",
     "No. Let me do this alone."
    ],
    [
     "B",
     "pona. mi pana e ken ni tawa sina: sina lukin pali.",
     "OK. I'll let you try."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom ask A to do?",
     "a": [
      "Draw a map",
      "to draw a map"
     ]
    },
    {
     "q": "Has A drawn a map before?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What does A want instead of help?",
     "a": [
      "To do it alone",
      "to try alone"
     ]
    }
   ]
  },
  "text": {
   "title": "The splinter",
   "kind": "Story",
   "paras": [
    [
     "palisa ike lili li lon palisa luka pi jan Ton. ni la, ona li toki e ni tawa jan Mewi: ona tu o weka e palisa ike ni.",
     "Tom had a splinter in his finger, so he asked Mary to help him get it out."
    ],
    [
     "jan Mewi li toki e ni tawa jan Ton: o awen. jan Mewi li lukin e palisa luka ona li weka e palisa ike.",
     "Mary told Tom to keep still. Mary looked at his finger and removed the splinter."
    ],
    [
     "jan Mewi li toki pona e ni tawa jan Ton: sina o lukin. jan Ton li pana e nimi pona tawa jan Mewi.",
     "Mary advised Tom to be careful. Tom thanked Mary."
    ]
   ],
   "qs": [
    {
     "q": "What was in Tom's finger?",
     "a": [
      "A splinter",
      "splinter"
     ]
    },
    {
     "q": "What did Mary tell Tom to do first?",
     "a": [
      "Keep still",
      "to wait"
     ]
    },
    {
     "q": "What advice did Mary give at the end?",
     "a": [
      "To be careful",
      "pay attention"
     ]
    }
   ]
  }
 }
]);
