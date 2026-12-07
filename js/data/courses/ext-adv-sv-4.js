import { advBlock } from './_adv.js';

// Swedish B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SV_4 = advBlock('sv', 45, [
 {
  "level": "A1",
  "cat": "family",
  "title": "Toms familj: family and the possessive -s",
  "goal": "Talk about your family and say whose sister, house or dog it is.",
  "can": [
   "Say whose something is with -s: Toms familj, Marys hund",
   "Name family members: syster, bror, farfar, morbror",
   "Ask and tell ages: Hur gammal är din morbror?"
  ],
  "words": [
   [
    "familj",
    "family",
    "n"
   ],
   [
    "syster",
    "sister",
    "n"
   ],
   [
    "bror",
    "brother",
    "n"
   ],
   [
    "syskon",
    "brothers and sisters, siblings",
    "n"
   ],
   [
    "föräldrar",
    "parents",
    "n"
   ],
   [
    "son",
    "son",
    "n"
   ],
   [
    "dotter",
    "daughter",
    "n"
   ],
   [
    "farfar",
    "grandfather (father’s father)",
    "n"
   ],
   [
    "morfar",
    "grandfather (mother’s father)",
    "n"
   ],
   [
    "mormor",
    "grandmother (mother’s mother)",
    "n"
   ],
   [
    "farmor",
    "grandmother (father’s mother)",
    "n"
   ],
   [
    "morbror",
    "uncle (mother’s brother)",
    "n"
   ],
   [
    "gift",
    "married",
    "adj"
   ],
   [
    "gammal",
    "old",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Whose is it? The possessive -s",
   "summary": "Add -s to the owner and put the owner first: Toms familj bor i Australien (Tom’s family lives in Australia).",
   "body": [
    "Swedish adds **-s** straight onto the owner, with no apostrophe: **Toms familj**, **Marys hund**. Example: **Toms familj bor i Australien.**",
    "The thing that is owned stands bare after the -s: no **en** or **ett** before it and no **-en** or **-et** on the end. So “Tom’s house” is **Toms hus**, as in **Jag har en nyckel till Toms hus.**",
    "The -s works on ordinary nouns too, not only on names: **En kungs dotter är en prinsessa.** (A king’s daughter is a princess.) The owner is **en kung**; add -s and you get **en kungs dotter**.",
    "Swedish says which side of the family a grandparent belongs to by joining two short words: **far** (father) + **far** = **farfar**, **mor** (mother) + **far** = **morfar**. The sentence **Min fars far är min farfar** explains the word. In the same way **morbror** is mor + bror, your mother’s brother.",
    "Ask someone’s age with **Hur gammal är …?** and answer with the number + **år gammal**: **Mary är trettiosex år gammal.** (Mary is thirty-six years old.)"
   ],
   "ex": [
    [
     "Toms familj bor i Australien.",
     "Tom’s family lives in Australia."
    ],
    [
     "Jag har en nyckel till Toms hus.",
     "I have a key to Tom’s house."
    ],
    [
     "Min fars far är min farfar.",
     "My father’s father is my grandfather."
    ],
    [
     "Det här är en bild på Toms familj.",
     "This is a picture of Tom’s family."
    ],
    [
     "Hur gammal är din morbror?",
     "How old is your uncle?"
    ],
    [
     "Jag är gift och jag har en dotter.",
     "I am married and I have a daughter."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: Tom’s house",
     [
      "Toms hus"
     ]
    ],
    [
     "Say in Swedish: Tom has two siblings.",
     [
      "Tom har två syskon."
     ]
    ],
    [
     "Say in Swedish: Do you know Tom’s family? (to one person)",
     [
      "Känner du Toms familj?"
     ]
    ],
    [
     "Complete with one word: Min fars far är min …",
     [
      "farfar"
     ]
    ],
    [
     "Say in Swedish: How old is your uncle? (your mother’s brother; to one person)",
     [
      "Hur gammal är din morbror?"
     ]
    ],
    [
     "Make it possessive: Mary har en hund. → Det är …",
     [
      "Marys hund",
      "Det är Marys hund."
     ]
    ]
   ],
   "mistake": [
    "Toms huset",
    "Toms hus",
    "After an owner with -s the noun takes no definite ending."
   ]
  },
  "dialogue": {
   "title": "En bild på familjen",
   "lines": [
    [
     "A",
     "Har du syskon?",
     "Do you have any brothers or sisters?"
    ],
    [
     "B",
     "Ja, jag har en bror och en syster.",
     "Yes, I have a brother and a sister."
    ],
    [
     "A",
     "Hur gammal är din bror?",
     "How old is your brother?"
    ],
    [
     "B",
     "Han är tio år gammal.",
     "He is ten years old."
    ],
    [
     "A",
     "Vem är det här på bilden?",
     "Who is this in the picture?"
    ],
    [
     "B",
     "Det är min farfar. Han tycker om att promenera.",
     "That’s my grandfather. He likes to walk."
    ],
    [
     "A",
     "Var bor din morbror?",
     "Where does your uncle live?"
    ],
    [
     "B",
     "Min morbror bor i New York City.",
     "My uncle lives in New York City."
    ]
   ],
   "qs": [
    {
     "q": "How old is B’s brother?",
     "a": [
      "ten",
      "10",
      "ten years old"
     ]
    },
    {
     "q": "What does B’s grandfather like to do?",
     "a": [
      "walk",
      "to walk",
      "go for walks"
     ]
    }
   ]
  },
  "text": {
   "title": "Min familj",
   "kind": "Story",
   "paras": [
    [
     "Jag heter Mary och jag är trettiosex år gammal. Jag är gift och jag har en dotter. Vi bor i en liten lägenhet.",
     "My name is Mary and I am thirty-six years old. I am married and I have a daughter. We live in a small flat."
    ],
    [
     "Min bror heter Tom. Toms familj bor i Australien. Tom har två döttrar och en hund.",
     "My brother is called Tom. Tom’s family lives in Australia. Tom has two daughters and a dog."
    ],
    [
     "Min mormor och min morfar bor i ett gammalt hus. Min mormor har inget internet, men hon har en telefon. Vi pratar varje dag.",
     "My grandmother and grandfather live in an old house. My grandmother has no internet, but she has a telephone. We talk every day."
    ]
   ],
   "qs": [
    {
     "q": "Where does Tom’s family live?",
     "a": [
      "Australia",
      "in Australia"
     ]
    },
    {
     "q": "What does the grandmother not have?",
     "a": [
      "internet",
      "the internet"
     ]
    },
    {
     "q": "How many daughters does Tom have?",
     "a": [
      "two",
      "2"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 30–50 words about your family for a new Swedish friend. Say who is in it, how old one person is and where somebody lives.",
   "sub": "At least three family words, one possessive with -s (Toms …), one age and one place.",
   "use": [
    "bror",
    "syster",
    "gammal"
   ],
   "model": [
    "Hej! Jag heter Anna. Jag har en bror och en syster. Min bror heter Tom och han är trettio år gammal. Toms familj bor i Australien. Min syster är gift och har en son. Mina föräldrar bor i Sverige. Har du syskon?",
    "Short complete sentences, several family words, one -s possessive (Toms familj), an age, two places and a question back to the reader."
   ]
  }
 },
 {
  "level": "A2",
  "cat": "travel",
  "title": "Hem or hemma? Going somewhere and being there",
  "goal": "Choose the right short word for movement (hem, hit, dit, ut) and for place (hemma, här, där, ute).",
  "can": [
   "Say where you are going with hem, hit, dit, ut and vart",
   "Say where you are with hemma, här, där, ute and var",
   "Ask Är vi framme än? and ask about distance with härifrån"
  ],
  "words": [
   [
    "hemma",
    "at home",
    "adv"
   ],
   [
    "hit",
    "here (coming to this place)",
    "adv"
   ],
   [
    "dit",
    "there (going to that place)",
    "adv"
   ],
   [
    "vart",
    "where to",
    "adv"
   ],
   [
    "ute",
    "outside, out (being there)",
    "adv"
   ],
   [
    "inne",
    "inside (being there)",
    "adv"
   ],
   [
    "uppe",
    "up; up and awake (being there)",
    "adv"
   ],
   [
    "nere",
    "down, downstairs (being there)",
    "adv"
   ],
   [
    "borta",
    "away, gone (being there)",
    "adv"
   ],
   [
    "härifrån",
    "from here",
    "adv"
   ],
   [
    "framme",
    "there, at the destination",
    "adv"
   ],
   [
    "på väg",
    "on the way",
    "phrase"
   ],
   [
    "följa med",
    "to come along",
    "v"
   ],
   [
    "hellre",
    "rather, preferably",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Movement or place: hem and hemma, dit and där",
   "summary": "Movement takes one form and place another: Gå hem! (Go home!) but Är hon hemma? (Is she at home?).",
   "body": [
    "English uses “home”, “here” and “there” both for going and for being. Swedish keeps two sets. Going somewhere: **hem, hit, dit, ut, in, upp, ner, bort**. Compare **Gå hem!** with **Jag är hemma just nu.**",
    "Being somewhere: **hemma, här, där, ute, inne, uppe, nere, borta**. Most of these are the movement word with an extra ending: ut → **ute**, in → **inne**, upp → **uppe**, bort → **borta**. Example: **Tom är ute.** **Här** and **där** are the odd ones out and must simply be learnt with **hit** and **dit**.",
    "The questions follow the same split. **Vart** asks about a destination: **Vart gick Tom?** **Var** asks about a place: **Var är ni?**",
    "**Stanna** (stay) is about being in a place, so it takes the place form: **Tom vill stanna hemma.** With **åka, komma, gå** and **köra** you are moving: **Jag åker dit med flygplan. Jag kommer hit varje dag.**",
    "Two useful extras. **Härifrån** means “from here”: **Ligger hotellet långt härifrån?** **Framme** means that you have reached your destination: **”Är vi framme än?” ”Inte än.”**"
   ],
   "ex": [
    [
     "Jag kommer hit varje dag.",
     "I come here every day."
    ],
    [
     "Jag måste vara hemma vid tio.",
     "I need to be home by ten."
    ],
    [
     "Jag åker dit med flygplan.",
     "I’ll go there by plane."
    ],
    [
     "Låt hunden vara ute en stund.",
     "Leave the dog out for a while."
    ],
    [
     "Ligger hotellet långt härifrån?",
     "Is the hotel far from here?"
    ],
    [
     "Jag stannar hellre hemma och tittar på TV.",
     "I’d rather stay home and watch TV."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: Go home! (to one person)",
     [
      "Gå hem!"
     ]
    ],
    [
     "Say in Swedish: Is she at home?",
     [
      "Är hon hemma?"
     ]
    ],
    [
     "Say in Swedish: I come here every day.",
     [
      "Jag kommer hit varje dag."
     ]
    ],
    [
     "Choose dit or där and write the whole sentence: Jag åker … varje år.",
     [
      "Jag åker dit varje år."
     ]
    ],
    [
     "Say in Swedish: Tom is out. (outside, not at home)",
     [
      "Tom är ute."
     ]
    ],
    [
     "You are in the car and impatient. Say in Swedish: Are we there yet?",
     [
      "Är vi framme än?"
     ]
    ]
   ],
   "mistake": [
    "Jag går hemma nu.",
    "Jag går hem nu.",
    "Going is movement, so use hem. Hemma only says where you are."
   ]
  },
  "dialogue": {
   "title": "Vart ska du?",
   "lines": [
    [
     "A",
     "Hej! Är du hemma?",
     "Hi! Are you at home?"
    ],
    [
     "B",
     "Nej, jag är på väg hem. Vart ska du?",
     "No, I’m on my way home. Where are you going?"
    ],
    [
     "A",
     "Jag ska till Toms fest. Han bor långt härifrån.",
     "I’m going to Tom’s party. He lives a long way from here."
    ],
    [
     "B",
     "Hur kommer du dit?",
     "How are you getting there?"
    ],
    [
     "A",
     "Jag åker dit med buss. Vill du följa med?",
     "I’m going there by bus. Do you want to come along?"
    ],
    [
     "B",
     "Nej tack. Jag stannar hellre hemma och tittar på TV.",
     "No thanks. I’d rather stay home and watch TV."
    ],
    [
     "A",
     "Okej. Vi ses senare!",
     "OK. See you later!"
    ]
   ],
   "qs": [
    {
     "q": "How is A getting to the party?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "What does B prefer to do?",
     "a": [
      "stay home and watch TV",
      "watch TV",
      "stay at home",
      "stay home"
     ]
    }
   ]
  },
  "text": {
   "title": "En kall dag",
   "kind": "Story",
   "paras": [
    [
     "Det är kallt i dag och allt är vitt ute. Tom vill stanna hemma. Han sitter inne och dricker en kopp te.",
     "It is cold today and everything is white outside. Tom wants to stay at home. He is sitting indoors drinking a cup of tea."
    ],
    [
     "Klockan tio ringer telefonen. Det är Mary. ”Kom hit!” säger hon. ”Jag är ensam hemma och det är tråkigt.”",
     "At ten o’clock the phone rings. It is Mary. “Come here!” she says. “I’m home alone and it’s boring.”"
    ],
    [
     "Tom går ut, men bussen är sen. När han äntligen är framme står Mary ute och väntar. ”Kom in!” säger hon. ”Det är varmt här inne.”",
     "Tom goes out, but the bus is late. When he finally gets there Mary is standing outside waiting. “Come in!” she says. “It’s warm in here.”"
    ]
   ],
   "qs": [
    {
     "q": "Why does Mary want Tom to come?",
     "a": [
      "she is home alone and it is boring",
      "she is alone",
      "she is bored",
      "she is home alone"
     ]
    },
    {
     "q": "What is wrong with the bus?",
     "a": [
      "it is late",
      "the bus is late",
      "late"
     ]
    },
    {
     "q": "Where is Mary when Tom arrives?",
     "a": [
      "outside",
      "standing outside",
      "outside waiting"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "cat": "essentials",
  "title": "Kan du be honom ringa mig? Calls and messages",
  "goal": "Handle a simple phone call, leave a message and pass on what somebody wants.",
  "can": [
   "Ask somebody to do something with be: Jag bad honom göra te",
   "Tell somebody to do or not do something with säga åt … att",
   "Leave and pass on a message: Säg till Tom att det är brådskande"
  ],
  "words": [
   [
    "telefon",
    "telephone",
    "n"
   ],
   [
    "telefonnummer",
    "telephone number",
    "n"
   ],
   [
    "meddelande",
    "message",
    "n"
   ],
   [
    "samtal",
    "call, conversation",
    "n"
   ],
   [
    "mejl",
    "e-mail",
    "n"
   ],
   [
    "brev",
    "letter",
    "n"
   ],
   [
    "ringa",
    "to call, to ring",
    "v"
   ],
   [
    "ringa upp",
    "to call up, to call back",
    "v"
   ],
   [
    "svara",
    "to answer",
    "v"
   ],
   [
    "lämna",
    "to leave (something)",
    "v"
   ],
   [
    "skicka",
    "to send",
    "v"
   ],
   [
    "be",
    "to ask (somebody to do something)",
    "v"
   ],
   [
    "säga åt",
    "to tell (somebody to do something)",
    "v"
   ],
   [
    "säga till",
    "to tell, to let (somebody) know",
    "v"
   ],
   [
    "brådskande",
    "urgent",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Asking and telling people to do things: be, säga åt, säga till",
   "summary": "Use be + person + infinitive to pass on a request: Jag bad honom göra te (I asked him to make tea).",
   "body": [
    "**Be** (present **ber**, past **bad**) asks a person to do something. The person comes straight after it, then the infinitive. **Att** is optional: **Jag bad honom göra te.** **Tom bad mig att göra det här.**",
    "When you ask for a thing, not an action, use **be om**: **Hon bad honom om hjälp.** Keep **fråga** for asking a question: **Låt oss fråga varandra.**",
    "**Säga åt** is stronger: you tell somebody what to do. Use **att** + infinitive: **Tom sade åt oss att vänta.** For “not to”, put **inte** between **att** and the verb: **Tom sade åt dem att inte göra det.** **Sade** and **sa** are the same word; **sa** is the usual spoken form.",
    "**Säga till** + person + **att** + a full clause passes on information: **Säg till Tom att det är brådskande.**",
    "**Ringa** can take the person directly, **Kan jag ringa dig?**, or with **till**: **Varför ringde Tom till dig?**"
   ],
   "ex": [
    [
     "Jag bad honom göra te.",
     "I asked him to make tea."
    ],
    [
     "Hon bad honom om hjälp.",
     "She asked him for help."
    ],
    [
     "Tom sade åt oss att vänta.",
     "Tom told us to wait."
    ],
    [
     "Tom sade åt dem att inte göra det.",
     "Tom told them not to do that."
    ],
    [
     "Säg till Tom att det är brådskande.",
     "Tell Tom it’s urgent."
    ],
    [
     "Kan jag ringa upp dig?",
     "Can I call you back?"
    ]
   ],
   "drills": [
    [
     "Say in Swedish: Tom told us to wait. (use åt)",
     [
      "Tom sade åt oss att vänta.",
      "Tom sa åt oss att vänta."
     ]
    ],
    [
     "Say in Swedish: She asked him for help.",
     [
      "Hon bad honom om hjälp."
     ]
    ],
    [
     "Say in Swedish: Tell Tom it’s urgent. (to one person)",
     [
      "Säg till Tom att det är brådskande."
     ]
    ],
    [
     "Say in Swedish: I asked him to make tea.",
     [
      "Jag bad honom göra te.",
      "Jag bad honom att göra te."
     ]
    ],
    [
     "Offer it on the phone, to one person: Do you want to leave a message?",
     [
      "Vill du lämna ett meddelande?"
     ]
    ],
    [
     "Say in Swedish: Tom told them not to do that. (use åt)",
     [
      "Tom sade åt dem att inte göra det.",
      "Tom sa åt dem att inte göra det."
     ]
    ]
   ],
   "mistake": [
    "Jag frågade honom göra te.",
    "Jag bad honom göra te.",
    "Fråga means to ask a question. To ask somebody to do something, use be."
   ]
  },
  "dialogue": {
   "title": "Ett samtal till Tom",
   "lines": [
    [
     "A",
     "Hej, det är Mary. Får jag tala med Tom?",
     "Hi, this is Mary. Can I speak to Tom?"
    ],
    [
     "B",
     "Han är inte hemma. Vill du lämna ett meddelande?",
     "He isn’t at home. Do you want to leave a message?"
    ],
    [
     "A",
     "Ja, tack. Kan du be honom ringa mig?",
     "Yes, please. Can you ask him to call me?"
    ],
    [
     "B",
     "Visst. Har han ditt telefonnummer?",
     "Sure. Does he have your phone number?"
    ],
    [
     "A",
     "Ja, det har han. Säg till honom att det är brådskande.",
     "Yes, he does. Tell him it’s urgent."
    ],
    [
     "B",
     "Okej. Jag ska säga det när han kommer hem.",
     "OK. I’ll tell him when he comes home."
    ],
    [
     "A",
     "Tack för hjälpen! Hej då!",
     "Thanks for the help! Bye!"
    ]
   ],
   "qs": [
    {
     "q": "What should Tom do?",
     "a": [
      "call Mary",
      "ring Mary",
      "phone Mary",
      "call her"
     ]
    },
    {
     "q": "What else should Tom be told?",
     "a": [
      "it is urgent",
      "that it is urgent",
      "it’s urgent"
     ]
    }
   ]
  },
  "text": {
   "title": "Ett mejl till Mary",
   "kind": "Letter",
   "paras": [
    [
     "Hej Mary! Jag försökte ringa dig i morse, men ingen svarade. Jag tror att jag har fel telefonnummer.",
     "Hi Mary! I tried to call you this morning, but nobody answered. I think I have the wrong phone number."
    ],
    [
     "Din syster ringde till mig i går kväll. Hon bad mig skicka ett brev till dig, och hon sade åt mig att inte glömma det. Men var bor du nu?",
     "Your sister called me yesterday evening. She asked me to send a letter to you, and she told me not to forget it. But where do you live now?"
    ],
    [
     "Kan du svara på mitt mejl och ge mig ditt nya nummer? Säg också till Tom att jag kommer i morgon klockan fem. Vi ses! Anna",
     "Can you answer my e-mail and give me your new number? Also tell Tom that I’m coming tomorrow at five o’clock. See you! Anna"
    ]
   ],
   "qs": [
    {
     "q": "Who asked Anna to send a letter?",
     "a": [
      "Mary’s sister",
      "her sister",
      "the sister"
     ]
    },
    {
     "q": "What does Anna want Mary to give her?",
     "a": [
      "her new number",
      "her phone number",
      "her new phone number",
      "new number"
     ]
    },
    {
     "q": "When is Anna coming?",
     "a": [
      "tomorrow at five",
      "tomorrow at five o’clock",
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your flatmate Tom is out and his sister has just phoned. Write him a message (50–70 words): who called, what she asked you to pass on, and what he should do.",
   "sub": "A greeting, one sentence with bad or sade åt, what the sister wants, one clear request with a time, and a friendly ending.",
   "use": [
    "telefon",
    "ringa",
    "brådskande"
   ],
   "model": [
    "Hej Tom! Din syster ringde klockan tre. Hon försökte ringa dig i morse, men du svarade inte. Hon bad mig säga till dig att hon kommer hit i morgon, inte på måndag. Kan du ringa henne i kväll? Det är brådskande. Hon har en ny telefon, och hennes nya nummer ligger på bordet. Jag är hemma vid tio. Vi ses! Anna",
    "The caller comes first, then the message (Hon bad mig säga till dig att …), then one clear request with a time."
   ]
  }
 },
 {
  "level": "B1",
  "cat": "time",
  "title": "Först, sedan, till slut: telling a story in order",
  "goal": "Tell what happened step by step, with the background and the interruption in the right tenses.",
  "can": [
   "Order events with först, sedan, därefter and till slut",
   "Use innan, medan and efter att ha to link two events",
   "Set a scene with höll på att and step back in time with hade"
  ],
  "words": [
   [
    "först",
    "first, at first",
    "adv"
   ],
   [
    "därefter",
    "after that",
    "adv"
   ],
   [
    "plötsligt",
    "suddenly",
    "adv"
   ],
   [
    "till slut",
    "in the end, finally",
    "phrase"
   ],
   [
    "medan",
    "while",
    "conj"
   ],
   [
    "innan",
    "before",
    "conj"
   ],
   [
    "efter att ha",
    "after (doing something)",
    "phrase"
   ],
   [
    "hålla på att",
    "to be in the middle of (doing something)",
    "phrase"
   ],
   [
    "hinna",
    "to have time to, to make it",
    "v"
   ],
   [
    "städa",
    "to tidy, to clean",
    "v"
   ],
   [
    "försov sig",
    "overslept",
    "v"
   ],
   [
    "vakna",
    "to wake up",
    "v"
   ],
   [
    "busshållplats",
    "bus stop",
    "n"
   ],
   [
    "stiga upp",
    "to get up",
    "v"
   ],
   [
    "genast",
    "at once",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Sequence, background and interruption in a story",
   "summary": "Put the time word first and the verb second: Först trodde jag att han var lärare (At first I thought he was a teacher).",
   "body": [
    "Order words often open the sentence, and then the verb must come second, before the subject: **Först trodde jag att han var lärare, men det var han inte.** The same happens after **sedan**, **därefter**, **plötsligt** and **till slut**.",
    "A whole clause can also fill that first place. After an opening **innan** or **när** clause the main verb comes at once: **Innan hon flyttade till Frankrike bodde hon i Sverige.** Swedish sometimes adds **så** before the verb: **När jag kom till busshållplatsen, så hade bussen redan gått.**",
    "When the same person does both things, use **efter att ha** + the supine (the form used after **har**): **Tom kände sig trött efter att ha jobbat hela dagen.**",
    "Swedish has no separate “was -ing” form. For an action in progress when something else happened, use **höll på att** + infinitive: **Jag höll på att titta på tv när telefonen ringde.** With **medan**, the simple past is enough: **Yanni tittade på tv medan han åt frukost.**",
    "To step back to something earlier than your story, use **hade** + supine: **bussen hade redan gått** (the bus had already left). **Hinna** (past **hann**) says whether there was time: **Han hann inte städa färdigt innan jag kom hem.**"
   ],
   "ex": [
    [
     "Först trodde jag att han var lärare, men det var han inte.",
     "At first, I thought he was a teacher, but he wasn’t."
    ],
    [
     "Innan hon flyttade till Frankrike bodde hon i Sverige.",
     "Before she moved to France, she lived in Sweden."
    ],
    [
     "Tom kände sig trött efter att ha jobbat hela dagen.",
     "Tom felt tired after working all day."
    ],
    [
     "Jag höll på att titta på tv när telefonen ringde.",
     "I was watching TV when the telephone rang."
    ],
    [
     "När jag kom till busshållplatsen, så hade bussen redan gått.",
     "When I got to the bus stop, the bus had already left."
    ],
    [
     "Han hann inte städa färdigt innan jag kom hem.",
     "He didn’t have time to finish tidying before I came home."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: I was watching TV when the telephone rang. (use höll på att)",
     [
      "Jag höll på att titta på tv när telefonen ringde."
     ]
    ],
    [
     "Say in Swedish: Tom felt tired after working all day.",
     [
      "Tom kände sig trött efter att ha jobbat hela dagen."
     ]
    ],
    [
     "Start with Innan: She lived in Sweden before she moved to France.",
     [
      "Innan hon flyttade till Frankrike bodde hon i Sverige."
     ]
    ],
    [
     "Put the words in order, starting with Plötsligt: telefonen / ringde / plötsligt",
     [
      "Plötsligt ringde telefonen."
     ]
    ],
    [
     "Say in Swedish: I overslept yesterday.",
     [
      "Jag försov mig i går.",
      "Jag försov mig igår."
     ]
    ],
    [
     "Say in Swedish: He suddenly fell ill. (start with Han)",
     [
      "Han blev plötsligt sjuk."
     ]
    ]
   ],
   "mistake": [
    "Sedan jag gick hem.",
    "Sedan gick jag hem.",
    "Sedan (then) fills the first place, so the verb must come before the subject."
   ]
  },
  "dialogue": {
   "title": "Varför kom du så sent?",
   "lines": [
    [
     "A",
     "Varför kom du så sent i morse?",
     "Why did you come so late this morning?"
    ],
    [
     "B",
     "Jag försov mig. När jag vaknade var klockan redan nio.",
     "I overslept. When I woke up it was already nine."
    ],
    [
     "A",
     "Tog du inte bussen?",
     "Didn’t you take the bus?"
    ],
    [
     "B",
     "När jag kom till busshållplatsen, så hade bussen redan gått.",
     "When I got to the bus stop, the bus had already left."
    ],
    [
     "A",
     "Vad gjorde du då?",
     "What did you do then?"
    ],
    [
     "B",
     "Först väntade jag, men till slut gick jag hela vägen.",
     "At first I waited, but in the end I walked all the way."
    ],
    [
     "A",
     "Hann du äta frukost?",
     "Did you have time to eat breakfast?"
    ],
    [
     "B",
     "Nej, och plötsligt började det regna.",
     "No, and suddenly it started to rain."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late for the bus?",
     "a": [
      "B overslept",
      "overslept",
      "woke up at nine"
     ]
    },
    {
     "q": "How did B get there in the end?",
     "a": [
      "walked",
      "on foot",
      "by walking",
      "walked all the way"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–120 words to a friend about a day when everything went wrong. Tell it in order, from the moment you woke up to how it ended.",
   "sub": "At least three order words with the verb second, one höll på att … när, one hade + supine, one efter att ha, and an ending.",
   "use": [
    "därefter",
    "plötsligt",
    "till slut"
   ],
   "model": [
    "I går försov jag mig. Först trodde jag att klockan var sju, men den var redan nio. Jag steg genast upp och sprang till busshållplatsen, men då hade bussen redan gått. Medan jag väntade på nästa buss började det regna. Därefter upptäckte jag att jag hade glömt mina nycklar hemma. Jag höll på att ringa min syster när min telefon plötsligt dog. Till slut gick jag till jobbet. Efter att ha jobbat hela dagen kände jag mig väldigt trött. När jag kom hem stod min syster ute med mina nycklar och en pizza. Då kunde jag äntligen skratta åt allt.",
    "The order words open the sentences with the verb second, hade gått and hade glömt step back in time, and the last lines give the story an end."
   ]
  }
 },
 {
  "level": "B2",
  "cat": "opinion",
  "title": "Om jag hade vetat: unreal conditions and regrets",
  "goal": "Say what you would do in an unreal situation, what would have happened, and what you regret.",
  "can": [
   "Imagine the present: Om jag vore rik, skulle jag åka utomlands",
   "Imagine a different past with hade + supine and skulle ha + supine",
   "Drop om and start with the verb: Hade Tom sett någonting, skulle han ha sagt det",
   "Express regret with borde ha and ångra att"
  ],
  "words": [
   [
    "rik",
    "rich",
    "adj"
   ],
   [
    "utomlands",
    "abroad",
    "adv"
   ],
   [
    "ångra",
    "to regret",
    "v"
   ],
   [
    "råd",
    "advice; piece of advice",
    "n"
   ],
   [
    "chans",
    "chance",
    "n"
   ],
   [
    "missa",
    "to miss (a bus, a chance)",
    "v"
   ],
   [
    "lyssna på",
    "to listen to",
    "v"
   ],
   [
    "instruktionerna",
    "the instructions",
    "n"
   ],
   [
    "erbjudande",
    "offer",
    "n"
   ],
   [
    "annorlunda",
    "different, differently",
    "adj"
   ],
   [
    "situation",
    "situation",
    "n"
   ],
   [
    "lita på",
    "to trust",
    "v"
   ],
   [
    "vem som helst",
    "anyone at all",
    "phrase"
   ],
   [
    "flytta",
    "to move (to a new home)",
    "v"
   ],
   [
    "tacka nej",
    "to say no, to decline",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions: vore, hade and skulle ha",
   "summary": "An unreal om clause goes one step back in tense: Om jag vore rik, skulle jag åka utomlands (If I were rich, I would go abroad).",
   "body": [
    "For something untrue now, put the **om** clause in the past and the result in **skulle** + infinitive: **Om jag vore rik, skulle jag åka utomlands.** **Vore** is a special unreal form of **vara**. Plain **var** is also common: **Vad skulle du säga om du var i den här situationen?** With **skulle kunna** you imagine an ability: **Om världen inte vore som den nu är skulle jag kunna lita på vem som helst.**",
    "For something that did not happen, use **hade** + supine in the om clause and **skulle ha** + supine in the result: **Vi skulle ha hjälpt dig, om du hade bett om det.** They did not help, because you did not ask.",
    "You can leave out **om** and put **hade** first. This sounds a little more formal, like English “Had Tom seen …”: **Hade Tom sett någonting, skulle han ha sagt det till oss.**",
    "In the result, **hade** + supine can replace **skulle ha** + supine. Swedes do this all the time: **Jag hade aldrig kunnat gissa att Tom och Mary skulle bli kära i varandra.** (I would never have guessed …)",
    "To criticise or regret a past choice, use **borde ha** + supine: **Jag borde ha lyssnat på ditt råd.** Or name the feeling: **Jag ångrar att jag inte åkte dit.** Note the order inside the att clause: **inte** before the verb."
   ],
   "ex": [
    [
     "Om jag vore rik, skulle jag åka utomlands.",
     "If I were rich, I would go abroad."
    ],
    [
     "Vad skulle du säga om du var i den här situationen?",
     "What would you say if you were in this situation?"
    ],
    [
     "Vi skulle ha hjälpt dig, om du hade bett om det.",
     "We would have helped you if you had asked."
    ],
    [
     "Hade Tom sett någonting, skulle han ha sagt det till oss.",
     "If Tom had seen anything, he would have told us."
    ],
    [
     "Jag borde ha lyssnat på ditt råd.",
     "I should have listened to your advice."
    ],
    [
     "Jag ångrar att jag inte åkte dit.",
     "I regret that I didn’t go there."
    ]
   ],
   "drills": [
    [
     "Say in Swedish, starting with Om: If I were rich, I would go abroad.",
     [
      "Om jag vore rik, skulle jag åka utomlands.",
      "Om jag var rik, skulle jag åka utomlands."
     ]
    ],
    [
     "Say in Swedish: I should have listened to your advice.",
     [
      "Jag borde ha lyssnat på ditt råd."
     ]
    ],
    [
     "Rewrite without om: Om Tom hade sett någonting, skulle han ha sagt det till oss.",
     [
      "Hade Tom sett någonting, skulle han ha sagt det till oss."
     ]
    ],
    [
     "Say in Swedish: I regret that I didn’t go there. (by vehicle)",
     [
      "Jag ångrar att jag inte åkte dit."
     ]
    ],
    [
     "Say in Swedish, starting with Vi: We would have helped you if you had asked for it. (to one person)",
     [
      "Vi skulle ha hjälpt dig, om du hade bett om det.",
      "Vi hade hjälpt dig, om du hade bett om det."
     ]
    ],
    [
     "Say in Swedish: I should have read the instructions.",
     [
      "Jag borde ha läst instruktionerna."
     ]
    ]
   ],
   "mistake": [
    "Om jag skulle ha vetat, skulle jag ha hjälpt dig.",
    "Om jag hade vetat, skulle jag ha hjälpt dig.",
    "The om clause takes hade + supine; skulle ha belongs in the result."
   ]
  },
  "dialogue": {
   "title": "Jag borde ha lyssnat",
   "lines": [
    [
     "A",
     "Du ser ledsen ut. Vad är det?",
     "You look sad. What is it?"
    ],
    [
     "B",
     "Jag fick ett erbjudande om ett jobb i Boston, men jag tackade nej. Nu ångrar jag mig.",
     "I got an offer of a job in Boston, but I said no. Now I regret it."
    ],
    [
     "A",
     "Vad skulle ha hänt om du hade sagt ja?",
     "What would have happened if you had said yes?"
    ],
    [
     "B",
     "Då skulle jag ha flyttat dit, och mitt liv skulle vara helt annorlunda.",
     "Then I would have moved there, and my life would be completely different."
    ],
    [
     "A",
     "Jag sade ju att du skulle ta chansen.",
     "I did tell you to take the chance."
    ],
    [
     "B",
     "Jag vet. Jag borde ha lyssnat på ditt råd.",
     "I know. I should have listened to your advice."
    ],
    [
     "A",
     "Om jag var du, skulle jag ringa dem i morgon.",
     "If I were you, I would call them tomorrow."
    ],
    [
     "B",
     "Kanske det. Hade du inte sagt det, skulle jag ha gett upp.",
     "Maybe. If you hadn’t said that, I would have given up."
    ]
   ],
   "qs": [
    {
     "q": "What does B regret?",
     "a": [
      "turning down a job in Boston",
      "saying no to a job in Boston",
      "saying no to a job",
      "turning down a job"
     ]
    },
    {
     "q": "What does A suggest doing tomorrow?",
     "a": [
      "calling them",
      "call them",
      "phoning them",
      "ring them"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 130–170 words about a decision you regret, or one you are glad you made. Explain what happened, what would have happened if you had chosen differently, and what you would tell someone in the same situation today.",
   "sub": "A clear decision, at least two unreal past conditions (one without om), one borde ha or ångra att, one unreal present with skulle, and a conclusion.",
   "use": [
    "ångra",
    "utomlands",
    "chans"
   ],
   "model": [
    "För tio år sedan fick jag chansen att arbeta utomlands. Ett företag i Japan ville ha mig, men jag tackade nej eftersom jag inte kunde språket och var rädd för att vara ensam. I flera år ångrade jag mitt beslut. Om jag hade tagit jobbet, skulle jag ha lärt mig japanska och träffat många nya människor. Kanske skulle jag fortfarande bo där. Samtidigt vet jag att jag också skulle ha förlorat något. Hade jag flyttat, skulle jag aldrig ha träffat min man, och då skulle vi inte ha vår dotter. Det jag verkligen ångrar är därför inte att jag stannade, utan att jag lät min rädsla bestämma. Jag borde ha bett andra om råd och tänkt på saken i lugn och ro. Om en vän var i samma situation i dag, skulle jag säga: Lyssna på dig själv, men låt inte rädslan svara åt dig. Det finns nästan alltid en chans till, men man vet aldrig när den kommer.",
    "It weighs both outcomes instead of only complaining, uses unreal conditions with and without om, and ends with advice in the unreal present."
   ]
  }
 },
 {
  "level": "B2",
  "cat": "opinion",
  "title": "Tom måste ha glömt det: deduction and probability",
  "goal": "Work out what probably happened and show how sure you are.",
  "can": [
   "Draw conclusions about the past: måste ha, kan ha, kan inte ha",
   "Grade your certainty with säkert, antagligen, kanske and knappast",
   "Place kanske correctly, with or without inversion"
  ],
  "words": [
   [
    "antagligen",
    "probably",
    "adv"
   ],
   [
    "säkert",
    "surely, certainly; safely",
    "adv"
   ],
   [
    "kanske",
    "maybe, perhaps",
    "adv"
   ],
   [
    "knappast",
    "hardly",
    "adv"
   ],
   [
    "sannolikt",
    "probably, likely",
    "adv"
   ],
   [
    "misstänka",
    "to suspect",
    "v"
   ],
   [
    "bevis",
    "proof, evidence",
    "n"
   ],
   [
    "gissa",
    "to guess",
    "v"
   ],
   [
    "ta fel",
    "to be mistaken",
    "phrase"
   ],
   [
    "blanda ihop",
    "to mix up, to confuse",
    "v"
   ],
   [
    "paraply",
    "umbrella",
    "n"
   ],
   [
    "granne",
    "neighbour",
    "n"
   ],
   [
    "halsband",
    "necklace",
    "n"
   ],
   [
    "rykte",
    "rumour",
    "n"
   ],
   [
    "utesluta",
    "to rule out",
    "v"
   ]
  ],
  "grammar": {
   "title": "How sure are you? Måste ha, kan ha and kanske",
   "summary": "A modal + ha + supine is a conclusion about the past: Tom måste ha lämnat sitt paraply på bussen (Tom must have left his umbrella on the bus).",
   "body": [
    "To conclude what happened, use a modal + **ha** + supine. **Måste ha** is a firm conclusion: **Tom måste ha lämnat sitt paraply på bussen.** **Kan ha** is a possibility: **Hon kan ha ljugit för mig.** **Kan inte ha** rules something out: **Han kan inte ha sagt något så dumt.**",
    "Keep **borde ha** apart from these. It usually criticises instead of guessing: **Tom borde ha följt Marys råd** means that he did not follow it.",
    "Adverbs grade your certainty. From sure to doubtful: **säkert** (**Han vet säkert om det redan**), **antagligen** or **sannolikt** (**Det är antagligen bara ett rykte**), **kanske** and finally **knappast**, “hardly”. In a main clause they stand after the verb and before **inte**: **Tom vet antagligen inte att Mary är kanadensisk.**",
    "**Kanske** is freer than other adverbs. It can stand after the verb, **Bussen blir kanske sen**, or before it, **Han kanske inte kommer**. At the start of the sentence both orders occur: **Kanske jag kan hjälpa till** and **Kanske inser hon senare vad jag menade.**",
    "Be careful with **säkert**. As a comment on the sentence it means “I’m fairly sure” and is weaker than English “certainly”. **Helt säkert** removes the doubt: **Dina föräldrar känner helt säkert till det.** If you cannot decide, say **Det kan jag inte utesluta** (I can’t rule that out)."
   ],
   "ex": [
    [
     "Tom måste ha lämnat sitt paraply på bussen.",
     "Tom must have left his umbrella on the bus."
    ],
    [
     "Hon kan ha ljugit för mig.",
     "She may have lied to me."
    ],
    [
     "Han kan inte ha sagt något så dumt.",
     "He can’t have said such a stupid thing."
    ],
    [
     "Du måste ha blandat ihop mig med någon annan.",
     "You must have me confused with someone else."
    ],
    [
     "Det är antagligen bara ett rykte.",
     "It’s probably just a rumour."
    ],
    [
     "Han kanske inte kommer.",
     "He may not come."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: Tom must have left his umbrella on the bus.",
     [
      "Tom måste ha lämnat sitt paraply på bussen."
     ]
    ],
    [
     "Say in Swedish: She may have lied to me. (use kan)",
     [
      "Hon kan ha ljugit för mig."
     ]
    ],
    [
     "Say in Swedish: It’s probably just a rumour. (use antagligen)",
     [
      "Det är antagligen bara ett rykte."
     ]
    ],
    [
     "Say in Swedish: He can’t have said such a stupid thing.",
     [
      "Han kan inte ha sagt något så dumt."
     ]
    ],
    [
     "Add antagligen in the right place: Tom vet inte att Mary är kanadensisk.",
     [
      "Tom vet antagligen inte att Mary är kanadensisk."
     ]
    ],
    [
     "Say in Swedish: I could be mistaken. (use kan ha tagit)",
     [
      "Jag kan ha tagit fel."
     ]
    ]
   ],
   "mistake": [
    "Tom vet inte antagligen det.",
    "Tom vet antagligen inte det.",
    "Adverbs of certainty stand before inte."
   ]
  },
  "dialogue": {
   "title": "Var är halsbandet?",
   "lines": [
    [
     "A",
     "Mitt halsband är borta! Någon måste ha varit här.",
     "My necklace is gone! Somebody must have been here."
    ],
    [
     "B",
     "Vänta lite. Du kan ha tappat bort det.",
     "Wait a moment. You may have lost it."
    ],
    [
     "A",
     "Nej, det låg på bordet i morse. Det kanske var vår nya granne.",
     "No, it was on the table this morning. Maybe it was our new neighbour."
    ],
    [
     "B",
     "Det tror jag knappast. Han har varit borta hela dagen.",
     "I hardly think so. He has been away all day."
    ],
    [
     "A",
     "Men fönstret är öppet. Jag misstänker att någon kom in där.",
     "But the window is open. I suspect that somebody got in there."
    ],
    [
     "B",
     "Har du några bevis? Du har antagligen glömt att stänga det.",
     "Do you have any proof? You probably forgot to close it."
    ],
    [
     "A",
     "Titta, vad är det som katten leker med?",
     "Look, what is that the cat is playing with?"
    ],
    [
     "B",
     "Ditt halsband! Det måste ha varit katten som tog det.",
     "Your necklace! It must have been the cat that took it."
    ]
   ],
   "qs": [
    {
     "q": "Whom does A suspect first?",
     "a": [
      "the neighbour",
      "the new neighbour",
      "neighbour",
      "neighbor",
      "the new neighbor"
     ]
    },
    {
     "q": "Why does B reject that idea?",
     "a": [
      "he has been away all day",
      "he was away",
      "the neighbour has been away all day"
     ]
    },
    {
     "q": "Who took the necklace?",
     "a": [
      "the cat",
      "cat"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "cat": "work",
  "title": "Du fick mig att le: making, letting and forcing",
  "goal": "Say what people make, let, force or forbid others to do.",
  "can": [
   "Use få någon att for causing: Du fick mig att le",
   "Use låta without att: Låt mig betala",
   "Describe pressure and bans with tvinga, förbjuda and hindra"
  ],
  "words": [
   [
    "le",
    "to smile",
    "v"
   ],
   [
    "låta",
    "to let; to sound",
    "v"
   ],
   [
    "låta bli",
    "to refrain from, to leave alone",
    "phrase"
   ],
   [
    "tvinga",
    "to force",
    "v"
   ],
   [
    "förbjuder",
    "forbids, prohibits",
    "v"
   ],
   [
    "förbjudet",
    "forbidden, prohibited",
    "adj"
   ],
   [
    "tillåtet",
    "allowed, permitted",
    "adj"
   ],
   [
    "tillåtelse",
    "permission",
    "n"
   ],
   [
    "hindra",
    "to prevent, to stop",
    "v"
   ],
   [
    "ändra sig",
    "to change one’s mind",
    "v"
   ],
   [
    "förgäves",
    "in vain",
    "adv"
   ],
   [
    "kontrakt",
    "contract",
    "n"
   ],
   [
    "minderårig",
    "under age",
    "adj"
   ],
   [
    "åsikt",
    "opinion",
    "n"
   ],
   [
    "må illa",
    "to feel sick",
    "phrase"
   ],
   [
    "skräddaren",
    "the tailor",
    "n"
   ]
  ],
  "grammar": {
   "title": "Causing and letting: få, låta, tvinga",
   "summary": "Få takes att but låta does not: Du fick mig att le (You made me smile), Låt mig betala (Let me pay).",
   "body": [
    "**Få** + person + **att** + infinitive means to make or get somebody to do something, whether by charm, persuasion or accident: **Du fick mig att le.** **Jag fick honom att måla staketet.** Things can be the cause too: **Stanken får mig att må illa.**",
    "**Låta** (låter, **lät**, **låtit**) means to allow. The infinitive follows with no **att**: **Låt mig betala.** **Tom låter inte Mary gå och shoppa ensam.**",
    "With a professional as the object, **låta** can also mean having something done: **Jag har låtit skräddaren sy upp en ny kostym åt mig.** (I had the tailor make me a suit.)",
    "**Tvinga** (force) and **förbjuda** (forbid) take the person and **att**: **Tom tvingade Mary att skriva på kontraktet.** **Lagen förbjuder minderåriga att röka.** In the passive, the forced person becomes the subject: **Hon tvingades att ge upp planen.** Rules themselves are described with adjectives: **Rökning är förbjudet. Är detta verkligen tillåtet?** A person who may do something has **fått tillåtelse att** do it.",
    "Two relatives of **låta**: **låta bli att** means to refrain from, so **Hon kunde inte låta bli att skratta** is “She couldn’t help laughing”. And with an adjective **låta** means “to sound”: **Det låter logiskt.**"
   ],
   "ex": [
    [
     "Du fick mig att le.",
     "You made me smile."
    ],
    [
     "Jag fick honom att måla staketet.",
     "I got him to paint the fence."
    ],
    [
     "Tom låter inte Mary gå och shoppa ensam.",
     "Tom doesn’t let Mary go shopping by herself."
    ],
    [
     "Tom tvingade Mary att skriva på kontraktet.",
     "Tom forced Mary to sign the contract."
    ],
    [
     "Lagen förbjuder minderåriga att röka.",
     "The law prohibits minors from smoking."
    ],
    [
     "Hon kunde inte låta bli att skratta.",
     "She could not help but laugh."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: You made me smile. (to one person)",
     [
      "Du fick mig att le."
     ]
    ],
    [
     "Say in Swedish: Let me pay.",
     [
      "Låt mig betala."
     ]
    ],
    [
     "Say in Swedish: Tom forced Mary to sign the contract. (use skriva på)",
     [
      "Tom tvingade Mary att skriva på kontraktet."
     ]
    ],
    [
     "Say in Swedish: She couldn’t help laughing.",
     [
      "Hon kunde inte låta bli att skratta."
     ]
    ],
    [
     "Say in Swedish: The law prohibits minors from smoking.",
     [
      "Lagen förbjuder minderåriga att röka."
     ]
    ],
    [
     "Say in Swedish: I tried to get Tom to laugh.",
     [
      "Jag försökte få Tom att skratta."
     ]
    ]
   ],
   "mistake": [
    "Låt mig att betala.",
    "Låt mig betala.",
    "After låta (let) the infinitive has no att."
   ]
  },
  "dialogue": {
   "title": "Han vill inte skriva på",
   "lines": [
    [
     "A",
     "Har Tom skrivit på kontraktet?",
     "Has Tom signed the contract?"
    ],
    [
     "B",
     "Nej. Vi försökte förgäves få Tom att ändra sig.",
     "No. We tried in vain to get Tom to change his mind."
    ],
    [
     "A",
     "Vi kan ju inte tvinga honom.",
     "We can’t force him, after all."
    ],
    [
     "B",
     "Det är sant. Men vad får honom att tro att vi vill lura honom?",
     "That’s true. But what makes him think we want to trick him?"
    ],
    [
     "A",
     "Låt mig tala med honom ensam.",
     "Let me talk to him alone."
    ],
    [
     "B",
     "Tror du att han låter dig förklara?",
     "Do you think he’ll let you explain?"
    ],
    [
     "A",
     "Ja. Förra gången fick jag honom att skratta.",
     "Yes. Last time I got him to laugh."
    ],
    [
     "B",
     "Det låter bra. Jag tänker inte hindra dig.",
     "That sounds good. I’m not going to stop you."
    ]
   ],
   "qs": [
    {
     "q": "What did B try to get Tom to do?",
     "a": [
      "change his mind",
      "to change his mind",
      "sign the contract",
      "sign"
     ]
    },
    {
     "q": "What does A want to do?",
     "a": [
      "talk to him alone",
      "talk to Tom alone",
      "speak to him alone"
     ]
    }
   ]
  },
  "text": {
   "title": "Den nya regeln",
   "kind": "Opinion",
   "paras": [
    [
     "I vår skola är det nu förbjudet att använda telefonen under dagen. Eleverna tvingas lämna den till läraren varje morgon. Ingen frågade dem om deras åsikt.",
     "At our school it is now forbidden to use a phone during the day. The pupils are forced to hand it to the teacher every morning. Nobody asked them for their opinion."
    ],
    [
     "Många föräldrar är glada. De säger att regeln får barnen att prata med varandra och att läsa mer. Andra tycker att skolan borde låta eleverna ta eget ansvar.",
     "Many parents are happy. They say that the rule makes the children talk to each other and read more. Others think the school should let the pupils take responsibility themselves."
    ],
    [
     "Jag hatar när människor försöker tvinga sin åsikt på mig, men i går ändrade jag mig. Jag såg min son skratta med sina vänner hela vägen hem. Det fick mig att le.",
     "I hate it when people try to force their opinion on me, but yesterday I changed my mind. I saw my son laughing with his friends all the way home. That made me smile."
    ]
   ],
   "qs": [
    {
     "q": "What must the pupils do every morning?",
     "a": [
      "hand in their phone",
      "give their phone to the teacher",
      "hand their phone to the teacher",
      "leave their phone with the teacher"
     ]
    },
    {
     "q": "What do the happy parents say the children now do?",
     "a": [
      "talk to each other and read more",
      "talk to each other",
      "read more"
     ]
    },
    {
     "q": "What changed the writer’s mind?",
     "a": [
      "seeing their son laugh with his friends",
      "the son laughing with friends",
      "seeing his son laughing with his friends",
      "seeing her son laughing with her friends"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "cat": "academic",
  "title": "Beror på, leder till: cause and effect",
  "goal": "Explain why something happened and what it led to, from either end of the chain.",
  "can": [
   "Name a cause with på grund av and bero på",
   "Name an effect with leda till, orsaka and medföra",
   "Show a result with så … att, därför and följden blev att"
  ],
  "words": [
   [
    "på grund av",
    "because of",
    "phrase"
   ],
   [
    "bero på",
    "to be due to; to depend on",
    "v"
   ],
   [
    "leda till",
    "to lead to",
    "v"
   ],
   [
    "orsaka",
    "to cause",
    "v"
   ],
   [
    "orsaken",
    "the cause, the reason",
    "n"
   ],
   [
    "medförde",
    "resulted in, brought with it",
    "v"
   ],
   [
    "bidra till",
    "to contribute to",
    "v"
   ],
   [
    "följden",
    "the consequence",
    "n"
   ],
   [
    "frånvaro",
    "absence",
    "n"
   ],
   [
    "sjukdom",
    "illness, disease",
    "n"
   ],
   [
    "dimma",
    "fog",
    "n"
   ],
   [
    "snöfall",
    "snowfall",
    "n"
   ],
   [
    "inställd",
    "cancelled",
    "adj"
   ],
   [
    "uppskjuten",
    "postponed",
    "adj"
   ],
   [
    "vårdslös",
    "careless, reckless",
    "adj"
   ],
   [
    "oro",
    "worry, concern",
    "n"
   ]
  ],
  "grammar": {
   "title": "From cause to effect and back: bero på, leda till, så att",
   "summary": "Bero på starts from the effect, leda till from the cause: Hans frånvaro berodde på sjukdom (His absence was due to illness).",
   "body": [
    "Decide which end you start from. Effect first: **bero på** (past **berodde på**). **Olyckan berodde på vårdslös körning.** Cause first: **leda till** (past **ledde till**), **orsaka** or **medföra**. **Begär leder till lidande.** **Våra ansträngningar medförde inte någon framgång.** If the cause is only one of several, use **bidra till**: **Kan Tatoeba bidra till att rädda utrotningshotade språk?**",
    "**På grund av** goes with a noun, never with a clause: **Tåget är försenat på grund av snön.** For a clause, use **eftersom**. When **på grund av** opens the sentence, the verb still comes before the subject: **På grund av sjukdom kunde jag inte delta i mötet.** It is common with cancelled and delayed events: **Matchen blev uppskjuten på grund av regn.**",
    "**Bero på** also means “depend on”. The context decides: **Vårt öde beror på våra beslut** is about what our fate depends on, not about what caused it.",
    "For a strong result, use **så** + adjective + **att**: **Dimman var så tät att jag inte kunde se var jag gick.** Without an adjective, **så att** means “with the result that”: **Det ösregnade så att basebollmatchen ställdes in.**",
    "Across two sentences, point back with **därför** or name the result: **Följden blev att hon förlorade jobbet.** For good results Swedish prefers **tack vare** (thanks to) to **på grund av**."
   ],
   "ex": [
    [
     "Hans frånvaro berodde på sjukdom.",
     "His absence was due to illness."
    ],
    [
     "Olyckan berodde på vårdslös körning.",
     "The accident was due to careless driving."
    ],
    [
     "På grund av sjukdom kunde jag inte delta i mötet.",
     "I couldn’t take part in the meeting because of illness."
    ],
    [
     "Begär leder till lidande.",
     "Desire leads to suffering."
    ],
    [
     "Dimman var så tät att jag inte kunde se var jag gick.",
     "The fog was so thick that I couldn’t see where I was going."
    ],
    [
     "Följden blev att hon förlorade jobbet.",
     "The consequence was that she lost her job."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: His absence was due to illness.",
     [
      "Hans frånvaro berodde på sjukdom."
     ]
    ],
    [
     "Say in Swedish: The train is late because of the snow.",
     [
      "Tåget är försenat på grund av snön."
     ]
    ],
    [
     "Say in Swedish: What caused the explosion?",
     [
      "Vad orsakade explosionen?"
     ]
    ],
    [
     "Say in Swedish: The consequence was that she lost her job.",
     [
      "Följden blev att hon förlorade jobbet."
     ]
    ],
    [
     "Start from the effect, using bero på: Vårdslös körning orsakade olyckan.",
     [
      "Olyckan berodde på vårdslös körning."
     ]
    ],
    [
     "Say in Swedish: There’s no reason to worry. (use orsak till oro)",
     [
      "Det finns ingen orsak till oro."
     ]
    ]
   ],
   "mistake": [
    "På grund av jag var sjuk kunde jag inte delta.",
    "Eftersom jag var sjuk kunde jag inte delta.",
    "På grund av takes a noun. Before a clause use eftersom."
   ]
  },
  "dialogue": {
   "title": "Försenat igen",
   "lines": [
    [
     "A",
     "Är tåget försenat?",
     "Is the train delayed?"
    ],
    [
     "B",
     "Ja, på grund av snön. Det har orsakat stora problem i hela landet.",
     "Yes, because of the snow. It has caused big problems all over the country."
    ],
    [
     "A",
     "I går berodde det på dimman. Vad beror det på i morgon?",
     "Yesterday it was due to the fog. What will it be due to tomorrow?"
    ],
    [
     "B",
     "Jag förstår att du är arg. Ett stopp leder ofta till nästa.",
     "I understand that you’re angry. One stoppage often leads to the next."
    ],
    [
     "A",
     "Följden blir att jag missar mitt möte.",
     "The consequence is that I’ll miss my meeting."
    ],
    [
     "B",
     "Mötet blir kanske inställt. Ingen annan kommer heller fram i tid.",
     "Maybe the meeting will be cancelled. Nobody else will get there on time either."
    ],
    [
     "A",
     "Sant. Det finns alltså ingen orsak till oro.",
     "True. So there’s no reason to worry."
    ]
   ],
   "qs": [
    {
     "q": "What delayed the train yesterday?",
     "a": [
      "fog",
      "the fog"
     ]
    },
    {
     "q": "What is A afraid of missing?",
     "a": [
      "a meeting",
      "the meeting",
      "their meeting"
     ]
    }
   ]
  },
  "text": {
   "title": "En dag av snö",
   "kind": "Article",
   "paras": [
    [
     "Kraftigt snöfall ledde i går till stora problem i vår stad. Snön orsakade flera olyckor, och på grund av dåliga vägar kunde bussarna inte köra. Flygplatsen var stängd hela dagen.",
     "Heavy snowfall led to big problems in our town yesterday. The snow caused several accidents, and because of bad roads the buses could not run. The airport was closed all day."
    ],
    [
     "Polisen säger att de flesta olyckor berodde på att bilarna körde för fort. På en väg var vädret så dåligt att man inte kunde se någonting. Följden blev att vägen stängdes i fem timmar.",
     "The police say that most of the accidents were due to cars driving too fast. On one road the weather was so bad that you could not see anything. The consequence was that the road was closed for five hours."
    ],
    [
     "Men snön medförde också något gott. Många stannade hemma och hjälpte sina grannar med snön. Tack vare dem kunde alla gamla i området få mat och medicin.",
     "But the snow also brought something good. Many people stayed at home and helped their neighbours with the snow. Thanks to them, all the old people in the area could get food and medicine."
    ]
   ],
   "qs": [
    {
     "q": "What were most of the accidents due to, according to the police?",
     "a": [
      "driving too fast",
      "cars driving too fast",
      "speed",
      "speeding"
     ]
    },
    {
     "q": "How long was the road closed?",
     "a": [
      "five hours",
      "5 hours",
      "for five hours"
     ]
    },
    {
     "q": "Thanks to whom did the old people get food?",
     "a": [
      "neighbours",
      "their neighbours",
      "the neighbours",
      "people who stayed at home",
      "neighbors"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "cat": "academic",
  "title": "Andelen ökade: describing figures and trends",
  "goal": "Report figures, shares and changes precisely, with the right preposition and the right degree of rounding.",
  "can": [
   "Describe change with öka, minska, sjunka and stiga, plus med, från and till",
   "Separate andelen (share) from antalet (number)",
   "Round and compare: närmare 100, strax under 40 000, jämfört med"
  ],
  "words": [
   [
    "andel",
    "share, proportion",
    "n"
   ],
   [
    "antalet",
    "the number (of)",
    "n"
   ],
   [
    "öka",
    "to increase",
    "v"
   ],
   [
    "minska",
    "to decrease, to reduce",
    "v"
   ],
   [
    "sjunka",
    "to fall, to sink",
    "v"
   ],
   [
    "stiga",
    "to rise",
    "v"
   ],
   [
    "gradvis",
    "gradually",
    "adv"
   ],
   [
    "procent",
    "per cent",
    "n"
   ],
   [
    "i genomsnitt",
    "on average",
    "phrase"
   ],
   [
    "hälften",
    "half",
    "n"
   ],
   [
    "jämfört med",
    "compared with",
    "phrase"
   ],
   [
    "lägsta nivå",
    "lowest level",
    "phrase"
   ],
   [
    "undersökning",
    "survey, study",
    "n"
   ],
   [
    "uppskattningsvis",
    "approximately, at an estimate",
    "adv"
   ],
   [
    "strax under",
    "just under",
    "phrase"
   ],
   [
    "levnadskostnaderna",
    "the cost of living",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: andelen, med, till, i genomsnitt",
   "summary": "Name the measure, the verb and the period: Andelen människor som röker ökade under de senaste tio åren (The proportion of people who smoke increased in the last ten years).",
   "body": [
    "Choose the measure first. **Andelen** is a share of a whole, **antalet** is a count. **Andelen människor som röker ökade under de senaste tio åren** says nothing about how many smokers there are, only how large a part they make up.",
    "**Öka** and **minska** work alone, without **sig**: **Solljuset minskade gradvis.** For prices, temperatures and levels **stiga** and **sjunka** are just as natural: **Levnadskostnaderna har sjunkit.** Use the perfect for a change up to now and the past tense for a closed period.",
    "Prepositions carry the arithmetic. **Med** gives the size of the change, as in a report that a group had **vuxit med 8 procent sedan 2008**. **Till** gives the level reached: exports of oil had **minskat till sin lägsta nivå på två årtionden**. Mixing up **med** and **till** changes the figure.",
    "Fractions and percentages take **av** + a definite noun: **Hälften av äpplena är ruttna. Cirka två tredjedelar av vår kropp består av vatten.** Decimals are written with a comma: **12,5 liter**.",
    "Show how exact you are. **Närmare 100** and **strax under 40 000** lie below the figure, **cirka** and **uppskattningsvis** around it. **Hela** before a figure shows that you find it large: **Hela 20 procent av vattnet** is “as much as 20 per cent”."
   ],
   "ex": [
    [
     "Andelen människor som röker ökade under de senaste tio åren.",
     "The proportion of people who smoke increased in the last ten years."
    ],
    [
     "Levnadskostnaderna har sjunkit.",
     "The cost of living has gone down."
    ],
    [
     "Solljuset minskade gradvis.",
     "The sunlight gradually decreased."
    ],
    [
     "Hälften av äpplena är ruttna.",
     "Half of the apples are rotten."
    ],
    [
     "Européer dricker 12,5 liter ren alkohol per år i genomsnitt.",
     "Europeans drink, on average, 12.5 litres of pure alcohol per year."
    ],
    [
     "Hela 20 procent av vattnet som rinner ut i haven från jordens floder kommer från Amazonas.",
     "As much as 20 per cent of the water that flows into the oceans from the earth’s rivers comes from the Amazon."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: The cost of living has gone down. (one word for “the cost of living”)",
     [
      "Levnadskostnaderna har sjunkit.",
      "Levnadskostnaderna har minskat."
     ]
    ],
    [
     "Say in Swedish: Half of the apples are rotten.",
     [
      "Hälften av äpplena är ruttna."
     ]
    ],
    [
     "Andelen or antalet? Complete with one word: … människor som röker ökade från 10 till 12 procent.",
     [
      "Andelen"
     ]
    ],
    [
     "Med or till? The figure was 10 per cent and is now 15: Andelen har ökat … 15 procent. Write the preposition.",
     [
      "till"
     ]
    ],
    [
     "Say in Swedish: The sunlight gradually decreased.",
     [
      "Solljuset minskade gradvis."
     ]
    ],
    [
     "Say in Swedish: The temperature has fallen since this morning. (use sjunka)",
     [
      "Temperaturen har sjunkit sedan i morse."
     ]
    ]
   ],
   "mistake": [
    "Priset ökade till 10 procent, från 100 till 110.",
    "Priset ökade med 10 procent, från 100 till 110.",
    "Med gives the size of the change; till gives the level it reaches."
   ]
  },
  "dialogue": {
   "title": "Vad säger siffrorna?",
   "lines": [
    [
     "A",
     "Har du läst den nya undersökningen om våra elever?",
     "Have you read the new survey about our pupils?"
    ],
    [
     "B",
     "Ja. Andelen som cyklar till skolan har ökat med tio procent.",
     "Yes. The share who cycle to school has increased by ten per cent."
    ],
    [
     "A",
     "Är det mycket jämfört med förra året?",
     "Is that a lot compared with last year?"
    ],
    [
     "B",
     "Ja, då låg den på sin lägsta nivå på tio år.",
     "Yes, it was then at its lowest level in ten years."
    ],
    [
     "A",
     "Och hur många barn åker bil?",
     "And how many children go by car?"
    ],
    [
     "B",
     "Ungefär hälften. Men antalet minskar gradvis.",
     "About half. But the number is gradually decreasing."
    ],
    [
     "A",
     "Hur många frågade ni?",
     "How many did you ask?"
    ],
    [
     "B",
     "Närmare 100 barn. Vi måste alltså vara försiktiga med siffrorna.",
     "Nearly 100 children. So we have to be careful with the figures."
    ]
   ],
   "qs": [
    {
     "q": "By how much has the share of cyclists increased?",
     "a": [
      "ten per cent",
      "10 percent",
      "10%",
      "ten percent"
     ]
    },
    {
     "q": "Why does B want to be careful?",
     "a": [
      "only nearly 100 children were asked",
      "few children were asked",
      "the survey was small",
      "they asked only nearly 100 children"
     ]
    }
   ]
  },
  "text": {
   "title": "Så läser vi i vår stad",
   "kind": "Article",
   "paras": [
    [
     "Andelen unga som läser böcker varje dag har minskat i vår stad. Det visar en ny undersökning på tre skolor. För tio år sedan läste hälften av eleverna varje dag. I dag är siffran 30 procent, den lägsta nivån sedan undersökningen började.",
     "The share of young people who read books every day has fallen in our town. This is shown by a new survey at three schools. Ten years ago half of the pupils read every day. Today the figure is 30 per cent, the lowest level since the survey began."
    ],
    [
     "Samtidigt har antalet besök på biblioteket ökat med 8 procent jämfört med förra året. De unga kommer alltså dit, men inte alltid för att låna böcker. Uppskattningsvis en tredjedel av dem använder biblioteket som en plats att studera på.",
     "At the same time the number of visits to the library has increased by 8 per cent compared with last year. So the young people do go there, but not always to borrow books. An estimated third of them use the library as a place to study."
    ],
    [
     "Man bör dock vara försiktig med siffrorna. Undersökningen frågade bara om böcker, inte om tidningar eller texter på nätet. I genomsnitt läser unga kanske lika mycket som förr, fast på ett annat sätt.",
     "One should, however, be careful with the figures. The survey only asked about books, not about newspapers or texts online. On average, young people may read as much as before, only in a different way."
    ]
   ],
   "qs": [
    {
     "q": "What share of the pupils read every day now?",
     "a": [
      "30 per cent",
      "30 percent",
      "30%",
      "thirty per cent"
     ]
    },
    {
     "q": "What has increased by 8 per cent?",
     "a": [
      "visits to the library",
      "library visits",
      "the number of visits to the library"
     ]
    },
    {
     "q": "Why should one be careful with the figures?",
     "a": [
      "the survey only asked about books",
      "it only asked about books",
      "it did not ask about newspapers or texts online"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "cat": "academic",
  "title": "Efter att olyckan inträffat: leaving out har and hade",
  "goal": "Read and write dense written sentences where har or hade is left out, and link clauses with såvida, oavsett, genom att and utan att.",
  "can": [
   "Leave out har and hade in subordinate clauses: vad jag förväntat mig",
   "Recognise a bare supine and tell it from the past tense",
   "Build long sentences with såvida inte, oavsett om, genom att and utan att"
  ],
  "words": [
   [
    "såvida",
    "provided that; såvida … inte = unless",
    "conj"
   ],
   [
    "oavsett",
    "regardless of, whether",
    "prep"
   ],
   [
    "utan att",
    "without (doing)",
    "phrase"
   ],
   [
    "genom att",
    "by (doing)",
    "phrase"
   ],
   [
    "istället för att",
    "instead of (doing)",
    "phrase"
   ],
   [
    "inträffat",
    "happened, occurred (supine)",
    "v"
   ],
   [
    "förvänta sig",
    "to expect",
    "v"
   ],
   [
    "provresultat",
    "test result",
    "n"
   ],
   [
    "det faktum att",
    "the fact that",
    "phrase"
   ],
   [
    "stolt över",
    "proud of",
    "phrase"
   ],
   [
    "trafikolycka",
    "traffic accident",
    "n"
   ],
   [
    "smittsam",
    "contagious",
    "adj"
   ],
   [
    "överförs",
    "is transmitted",
    "v"
   ],
   [
    "tilltalad",
    "spoken to, addressed",
    "adj"
   ],
   [
    "strax därefter",
    "shortly afterwards",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The bare supine: har and hade left out in subordinate clauses",
   "summary": "In a written subordinate clause har or hade can disappear: Provresultatet var inte vad jag förväntat mig (The test result wasn’t what I had expected).",
   "body": [
    "In a subordinate clause Swedish may leave out **har** or **hade** and let the supine stand alone. **Provresultatet var inte vad jag förväntat mig** means exactly the same as **vad jag hade förväntat mig**. The full form is always correct; the short one is typical of writing.",
    "Never do this in a main clause. In **Efter att olyckan inträffat fördes Gibson till sjukhus**, the first verb is a bare supine inside the **efter att** clause, while the main verb **fördes** is an ordinary past tense.",
    "The clause shows its type by its word order. Adverbs such as **aldrig** and **inte** come before the bare supine, where the missing verb would have stood: **det faktum att han aldrig varit i en trafikolycka**. If you can insert **har** or **hade** after the adverb, you have read the sentence correctly.",
    "**Såvida … inte** means “unless” and belongs to careful style: **Han talade inte såvida han inte blivit tilltalad.** Here too **hade** is understood. **Oavsett om** means “no matter whether”: **Den har samma molekylstruktur oavsett om den är gas, vätska eller fast.**",
    "Two more links keep long sentences tight, because they need no new subject: **genom att** + infinitive for the method, **En smittsam sjukdom är en sjukdom som enkelt överförs genom att befinna sig nära en smittad person**, and **utan att** + infinitive for what does not happen, **Han gick ut ur rummet utan att säga ett ord.**"
   ],
   "ex": [
    [
     "Provresultatet var inte vad jag förväntat mig.",
     "The test result wasn’t what I had expected."
    ],
    [
     "Efter att olyckan inträffat fördes Gibson till sjukhus, men dog strax därefter.",
     "After the accident had occurred, Gibson was taken to hospital, but died shortly afterwards."
    ],
    [
     "Min far är stolt över det faktum att han aldrig varit i en trafikolycka.",
     "My father is proud of the fact that he has never been in a traffic accident."
    ],
    [
     "Han talade inte såvida han inte blivit tilltalad.",
     "He did not speak unless spoken to."
    ],
    [
     "Den har samma molekylstruktur oavsett om den är gas, vätska eller fast.",
     "It has the same molecular structure whether it is a gas, a liquid or a solid."
    ],
    [
     "Han gick ut ur rummet utan att säga ett ord.",
     "He left the room without saying a word."
    ]
   ],
   "drills": [
    [
     "Leave out the auxiliary: Provresultatet var inte vad jag hade förväntat mig.",
     [
      "Provresultatet var inte vad jag förväntat mig."
     ]
    ],
    [
     "Put the auxiliary back: Han talade inte såvida han inte blivit tilltalad.",
     [
      "Han talade inte såvida han inte hade blivit tilltalad."
     ]
    ],
    [
     "Say in Swedish: He left the room without saying a word. (use gick ut ur)",
     [
      "Han gick ut ur rummet utan att säga ett ord."
     ]
    ],
    [
     "Which single word is missing from the full form? … det faktum att han aldrig … varit i en trafikolycka (he is still driving today)",
     [
      "har"
     ]
    ],
    [
     "Say in Swedish, with the short written form: After the accident had occurred … (four words, starting with Efter)",
     [
      "Efter att olyckan inträffat"
     ]
    ],
    [
     "Complete with one word meaning “no matter”: Den har samma molekylstruktur … om den är gas, vätska eller fast.",
     [
      "oavsett"
     ]
    ]
   ],
   "mistake": [
    "Olyckan inträffat i går.",
    "Olyckan inträffade i går.",
    "A main clause needs a finite verb. The bare supine is only possible in a subordinate clause."
   ]
  },
  "dialogue": {
   "title": "Läraren och texten",
   "lines": [
    [
     "A",
     "Har du läst min text? Jag är rädd att den är för lång.",
     "Have you read my text? I’m afraid it is too long."
    ],
    [
     "B",
     "Den är bra. Men du skriver ”efter att olyckan hade inträffat”. Du kan ta bort ”hade”.",
     "It’s good. But you write “after the accident had occurred”. You can take out “had”."
    ],
    [
     "A",
     "Kan man göra det utan att det blir fel?",
     "Can you do that without it being wrong?"
    ],
    [
     "B",
     "Ja, i en bisats går det bra, oavsett om det är ”har” eller ”hade”.",
     "Yes, in a subordinate clause it’s fine, whether it is “har” or “hade”."
    ],
    [
     "A",
     "Men inte i en huvudsats?",
     "But not in a main clause?"
    ],
    [
     "B",
     "Nej, aldrig. Där måste verbet stå kvar.",
     "No, never. There the verb has to stay."
    ],
    [
     "A",
     "Det var inte vad jag förväntat mig.",
     "That wasn’t what I had expected."
    ],
    [
     "B",
     "Där ser du! Nu gjorde du det själv.",
     "There you are! Now you did it yourself."
    ]
   ],
   "qs": [
    {
     "q": "Which word does B suggest taking out?",
     "a": [
      "hade",
      "had"
     ]
    },
    {
     "q": "Where is the auxiliary not allowed to disappear?",
     "a": [
      "in a main clause",
      "main clause",
      "main clauses",
      "in main clauses"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "cat": "academic",
  "title": "Den senare, detsamma, vilket: tying a text together",
  "goal": "Refer back to people, things and whole ideas without repeating yourself, and keep each reference clear.",
  "can": [
   "Point back with den förra, den senare and detsamma",
   "Refer to a whole statement with vilket, detta and trots detta",
   "Use vars for “whose” and sådan for “of that kind”"
  ],
  "words": [
   [
    "den förra",
    "the former",
    "phrase"
   ],
   [
    "den senare",
    "the latter",
    "phrase"
   ],
   [
    "detsamma",
    "the same (thing)",
    "pron"
   ],
   [
    "vars",
    "whose",
    "pron"
   ],
   [
    "sådan",
    "such, of that kind",
    "pron"
   ],
   [
    "trots detta",
    "despite this, nevertheless",
    "phrase"
   ],
   [
    "i grund och botten",
    "basically, at bottom",
    "phrase"
   ],
   [
    "antingen",
    "either",
    "conj"
   ],
   [
    "begränsa",
    "to limit",
    "v"
   ],
   [
    "utgifter",
    "expenses",
    "n"
   ],
   [
    "kategori",
    "category",
    "n"
   ],
   [
    "innebära",
    "to mean, to entail",
    "v"
   ],
   [
    "förbli",
    "to remain",
    "v"
   ],
   [
    "änka",
    "widow",
    "n"
   ],
   [
    "make",
    "husband, spouse",
    "n"
   ],
   [
    "tidskrift",
    "magazine, journal",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reference and cohesion: den senare, vilket, vars, detsamma",
   "summary": "A relative vilket can refer to a whole statement: … än ett äkta slott, vilket är typiskt för perioden (… than a true castle, which is typical of the period).",
   "body": [
    "When you have named two things, **den förra** points to the first and **den senare** to the second. A travel guide names two ways of travelling and goes on: **Den här artikeln är fokuserad på den senare.** Use the pair only when exactly two things have just been named.",
    "To comment on a whole clause, use **vilket** after a comma, never **som**: **Kirby Muxloe-slottet är mer av ett förstärkt hus än ett äkta slott, vilket är typiskt för perioden.** What is typical is the whole fact, not the castle.",
    "In a new sentence, **detta** does the same job. It often stands with a preposition as a bridge between paragraphs: **Trots detta finns det många särskilda sätt att dricka kaffe.** The phrase fills the first place, so the verb follows it.",
    "**Vars** is “whose” and stands directly before its noun, which has no article or definite ending: **En änka är en kvinna vars make har avlidit.** **Sådan** agrees with its noun (**en sådan tidskrift, något sådant, sådana saker**) and lets you refer to a type without describing it again.",
    "**Detsamma** means “the same” when no noun follows: **så förblir dess kemiska tillstånd detsamma**. Before a noun, use **samma**: **De har båda dragit samma slutsats.** Short answers use **det** in place of a whole predicate: **Nej, det är jag inte; det är du som är det!**"
   ],
   "ex": [
    [
     "En änka är en kvinna vars make har avlidit.",
     "A widow is a woman whose husband has died."
    ],
    [
     "Kirby Muxloe-slottet är mer av ett förstärkt hus än ett äkta slott, vilket är typiskt för perioden.",
     "Kirby Muxloe Castle is more of a fortified house than a true castle, which is typical of the period."
    ],
    [
     "I grund och botten kan de delas in i två kategorier: Antingen arbetar du medan du reser, eller så försöker du begränsa dina utgifter. Den här artikeln är fokuserad på den senare.",
     "Basically, they fall into two categories: either you work while you travel, or you try to limit your expenses. This article focuses on the latter."
    ],
    [
     "Även om dess fysikaliska tillstånd kan förändras, så förblir dess kemiska tillstånd detsamma.",
     "Although its physical state may change, its chemical state remains the same."
    ],
    [
     "Trots detta finns det många särskilda sätt att dricka kaffe runt om i världen som är värda att uppleva.",
     "Nevertheless, there are many distinctive ways of drinking coffee around the world that are worth experiencing."
    ],
    [
     "Det är dumt att läsa en sådan tidskrift.",
     "It is foolish to read such a magazine."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: A widow is a woman whose husband has died. (use make and avlidit)",
     [
      "En änka är en kvinna vars make har avlidit.",
      "En änka är en kvinna vars make avlidit."
     ]
    ],
    [
     "Som or vilket? Write the missing word: Han kom inte, … gjorde mig orolig.",
     [
      "vilket"
     ]
    ],
    [
     "Samma or detsamma? Write the missing word: De har båda dragit … slutsats.",
     [
      "samma"
     ]
    ],
    [
     "Say in Swedish: It is foolish to read such a magazine.",
     [
      "Det är dumt att läsa en sådan tidskrift."
     ]
    ],
    [
     "You have named a train and a bus, in that order. Refer to the bus with two words, “the latter”.",
     [
      "den senare"
     ]
    ],
    [
     "Write the two-word bridge meaning “nevertheless, despite this”: … finns det många särskilda sätt att dricka kaffe.",
     [
      "Trots detta"
     ]
    ]
   ],
   "mistake": [
    "Hon talar fem språk, som är ovanligt.",
    "Hon talar fem språk, vilket är ovanligt.",
    "Som refers to a noun. To comment on the whole statement, use vilket."
   ]
  },
  "dialogue": {
   "title": "Tåg eller flyg?",
   "lines": [
    [
     "A",
     "Vi kan antingen ta tåget eller flyga. Vad tycker du?",
     "We can either take the train or fly. What do you think?"
    ],
    [
     "B",
     "Det förra är billigare, men det senare går mycket snabbare.",
     "The former is cheaper, but the latter is much quicker."
    ],
    [
     "A",
     "Tåget tar två dagar, vilket är för lång tid för mig.",
     "The train takes two days, which is too long for me."
    ],
    [
     "B",
     "Trots detta tycker jag att vi ska ta det. Vi måste begränsa våra utgifter.",
     "Despite that I think we should take it. We have to limit our expenses."
    ],
    [
     "A",
     "Det sade du förra året också, och då blev resan dyr.",
     "You said that last year too, and then the trip was expensive."
    ],
    [
     "B",
     "Nej, det gjorde jag inte. Det var du som sade det!",
     "No, I didn’t. You were the one who said it!"
    ],
    [
     "A",
     "Kanske det. Men i grund och botten vill vi detsamma.",
     "Maybe. But basically we want the same thing."
    ],
    [
     "B",
     "Ja, en lugn resa. Och en sådan får man bara på tåget.",
     "Yes, a calm journey. And you only get one like that on the train."
    ]
   ],
   "qs": [
    {
     "q": "Which way of travelling is “det förra”?",
     "a": [
      "the train",
      "train",
      "taking the train",
      "by train"
     ]
    },
    {
     "q": "Why does B want to take the train?",
     "a": [
      "to limit expenses",
      "it is cheaper",
      "to save money",
      "they must limit their expenses",
      "for a calm journey"
     ]
    }
   ]
  },
  "text": {
   "title": "Två sätt att lära sig ett språk",
   "kind": "Opinion",
   "paras": [
    [
     "I grund och botten finns det två sorters elever: de som vill förstå alla regler först och de som börjar tala genast. De förra gör få fel men säger inte mycket. De senare gör många fel men alla förstår vad de menar.",
     "Basically there are two kinds of learners: those who want to understand all the rules first and those who start speaking at once. The former make few mistakes but do not say much. The latter make many mistakes, but everyone understands what they mean."
    ],
    [
     "Jag har en vän vars svenska är full av små fel, vilket inte hindrar honom från att ha hundra svenska vänner. Trots detta säger han ofta att han önskar att han hade studerat mer grammatik. En sådan önskan är lätt att förstå.",
     "I have a friend whose Swedish is full of small mistakes, which does not stop him from having a hundred Swedish friends. Despite this he often says that he wishes he had studied more grammar. Such a wish is easy to understand."
    ],
    [
     "Själv gjorde jag tvärtom, och resultatet blev inte detsamma. Jag kunde alla regler men hade ingen att tala med. Detta innebär inte att regler är onödiga. Det innebär att man behöver båda delarna, och helst samtidigt.",
     "I myself did the opposite, and the result was not the same. I knew all the rules but had nobody to talk to. This does not mean that rules are unnecessary. It means that you need both, and preferably at the same time."
    ]
   ],
   "qs": [
    {
     "q": "Which learners make few mistakes?",
     "a": [
      "those who want to understand the rules first",
      "the ones who learn the rules first",
      "those who learn the rules first",
      "the former"
     ]
    },
    {
     "q": "What does the friend wish?",
     "a": [
      "that he had studied more grammar",
      "he had studied more grammar",
      "to have studied more grammar"
     ]
    },
    {
     "q": "What is the writer’s conclusion?",
     "a": [
      "you need both",
      "both are needed",
      "you need both at the same time",
      "one needs both rules and speaking"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "cat": "opinion",
  "title": "Fatta beslut, ta itu med: fixed verb phrases",
  "goal": "Use the verbs that Swedish fixes to particular nouns, and say things the way Swedes put them.",
  "can": [
   "Pair the right verb with its noun: fatta ett beslut, ställa en fråga, hålla ett löfte",
   "Use phrases with ta: ta itu med, ta på allvar, ta för givet",
   "Describe relations with komma överens and på god fot"
  ],
  "words": [
   [
    "fatta ett beslut",
    "to make a decision",
    "phrase"
   ],
   [
    "ta itu med",
    "to deal with, to tackle",
    "phrase"
   ],
   [
    "lägga märke till",
    "to notice",
    "phrase"
   ],
   [
    "ta för givet",
    "to take for granted",
    "phrase"
   ],
   [
    "dra en slutsats",
    "to draw a conclusion",
    "phrase"
   ],
   [
    "spela ingen roll",
    "to make no difference, not to matter",
    "phrase"
   ],
   [
    "löfte",
    "promise",
    "n"
   ],
   [
    "tappa tålamodet",
    "to lose one’s patience",
    "phrase"
   ],
   [
    "ta ansvar för",
    "to take responsibility for",
    "phrase"
   ],
   [
    "på allvar",
    "seriously",
    "phrase"
   ],
   [
    "hålla kontakten",
    "to keep in touch",
    "phrase"
   ],
   [
    "stå ut med",
    "to put up with",
    "phrase"
   ],
   [
    "på egen hand",
    "on one’s own",
    "phrase"
   ],
   [
    "med flit",
    "on purpose",
    "phrase"
   ],
   [
    "komma överens",
    "to get along; to agree",
    "phrase"
   ],
   [
    "på god fot",
    "on good terms",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Verb and noun that belong together",
   "summary": "Swedish chooses its own verb for each noun: Tom var tvungen att fatta ett beslut (Tom had to make a decision).",
   "body": [
    "English “make”, “ask” and “keep” do not translate word for word. A decision is “grasped”: **fatta ett beslut** (**Tom var tvungen att fatta ett beslut**), though **ta ett beslut** is also used. A question is “put”: **ställa en fråga** (**Pojken ställde en fråga till sin mor**), with **till** before the person. A promise is “held”: **hålla sitt löfte**. Never use **göra** with these nouns.",
    "In many of these phrases the noun is bare, with no article, and has merged with the verb: **lägga märke till** (**Tom lade märke till skillnaden**), **spela roll** (**Det spelar ingen roll vad hon sa**), **ta ansvar för**. Only the verb changes form: lägger, **lade**, lagt.",
    "**Ta** builds a whole family. **Ta itu med** is to start dealing with something unpleasant: **Vi måste ta itu med det här problemet.** **Ta på allvar** and **ta för givet** put the object in the middle: **att ni inte tar mig på allvar**; **Jag tog hans närvaro för givet.** If what you take for granted is a whole clause, **det** holds its place: **Jag tog det för givet att du skulle följa med.**",
    "**Tappa** (drop) covers losing things you cannot hold: **Jag tappade tålamodet**, **tappa kontakten**, **tappa intresset**. These nouns take the definite form where English says “my patience”.",
    "For relations, **komma överens med** is to get along with somebody: **Jag kommer inte överens med min chef.** Its opposite number is **vara på god fot med**: **De är på god fot med sina grannar.** Three more to learn whole: **Klarar du dig på egen hand?** (alone), **Mary gjorde det med flit** (on purpose) and **Det som är svårt att stå ut med är hans överdrivna artighet** (put up with)."
   ],
   "ex": [
    [
     "Tom var tvungen att fatta ett beslut.",
     "Tom had to make a decision."
    ],
    [
     "Tom lade märke till skillnaden.",
     "Tom noticed the difference."
    ],
    [
     "Vi måste ta itu med det här problemet.",
     "We must deal with this problem."
    ],
    [
     "Jag tog det för givet att du skulle följa med.",
     "I took it for granted that you would come with us."
    ],
    [
     "Det spelar ingen roll vad hon sa.",
     "It doesn’t matter what she said."
    ],
    [
     "De är på god fot med sina grannar.",
     "They’re on good terms with their neighbours."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: We must deal with this problem. (use ta itu med)",
     [
      "Vi måste ta itu med det här problemet.",
      "Vi måste ta itu med detta problem."
     ]
    ],
    [
     "Say in Swedish: Tom noticed the difference. (use märke)",
     [
      "Tom lade märke till skillnaden.",
      "Tom la märke till skillnaden."
     ]
    ],
    [
     "Say in Swedish: It doesn’t matter what she said. (use roll)",
     [
      "Det spelar ingen roll vad hon sa.",
      "Det spelar ingen roll vad hon sade."
     ]
    ],
    [
     "Say in Swedish: I lost my patience.",
     [
      "Jag tappade tålamodet."
     ]
    ],
    [
     "Say in Swedish: I don’t get along with my boss.",
     [
      "Jag kommer inte överens med min chef."
     ]
    ],
    [
     "Complete with one verb in the infinitive: Tom var tvungen att … ett beslut.",
     [
      "fatta",
      "ta"
     ]
    ]
   ],
   "mistake": [
    "Jag gjorde ett beslut.",
    "Jag fattade ett beslut.",
    "Beslut goes with fatta (or ta), never with göra."
   ]
  },
  "dialogue": {
   "title": "Problemet med chefen",
   "lines": [
    [
     "A",
     "Jag kommer inte överens med min chef.",
     "I don’t get along with my boss."
    ],
    [
     "B",
     "Vad är det han gör?",
     "What is it he does?"
    ],
    [
     "A",
     "Han tar mig inte på allvar, och han håller aldrig sina löften.",
     "He doesn’t take me seriously, and he never keeps his promises."
    ],
    [
     "B",
     "Har han lagt märke till att du är arg?",
     "Has he noticed that you are angry?"
    ],
    [
     "A",
     "Nej, han tar mitt arbete för givet. I går tappade jag tålamodet.",
     "No, he takes my work for granted. Yesterday I lost my patience."
    ],
    [
     "B",
     "Du måste ta itu med det här. Ställ frågan till honom: vad vill han?",
     "You have to deal with this. Put the question to him: what does he want?"
    ],
    [
     "A",
     "Spelar det någon roll vad jag säger?",
     "Does it matter what I say?"
    ],
    [
     "B",
     "Ja. Men vänta tills du är lugn innan du fattar ett beslut.",
     "Yes. But wait until you are calm before you make a decision."
    ]
   ],
   "qs": [
    {
     "q": "What does the boss never do?",
     "a": [
      "keep his promises",
      "keeps his promises",
      "keep promises"
     ]
    },
    {
     "q": "What happened yesterday?",
     "a": [
      "A lost patience",
      "A lost their patience",
      "lost patience",
      "A lost his patience",
      "A lost her patience"
     ]
    },
    {
     "q": "When does B think A should decide?",
     "a": [
      "when A is calm",
      "when calm",
      "after calming down",
      "once A is calm"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "cat": "work",
  "title": "Varorna har inte anlänt: complaints in writing",
  "goal": "Write a factual letter of complaint that states the problem, the demand and the deadline without losing its temper.",
  "can": [
   "State what went wrong in neutral passives: som beställdes, har inte anlänt",
   "Say what you expected and what you demand with leva upp till, anse and kräva",
   "Set a deadline with senast, inom and omgående"
  ],
  "words": [
   [
    "beställning",
    "order",
    "n"
   ],
   [
    "faktura",
    "invoice",
    "n"
   ],
   [
    "varor",
    "goods",
    "n"
   ],
   [
    "anlända",
    "to arrive",
    "v"
   ],
   [
    "felaktig",
    "incorrect, faulty",
    "adj"
   ],
   [
    "ersättning",
    "compensation; substitute",
    "n"
   ],
   [
    "kräva",
    "to demand, to require",
    "v"
   ],
   [
    "anse",
    "to consider, to be of the opinion",
    "v"
   ],
   [
    "kundtjänst",
    "customer service",
    "n"
   ],
   [
    "omgående",
    "immediately, without delay",
    "adv"
   ],
   [
    "senast",
    "at the latest; last",
    "adv"
   ],
   [
    "inom",
    "within",
    "prep"
   ],
   [
    "angående",
    "concerning, regarding",
    "prep"
   ],
   [
    "besvär",
    "trouble, inconvenience",
    "n"
   ],
   [
    "förväntningarna",
    "the expectations",
    "n"
   ],
   [
    "besviken",
    "disappointed",
    "adj"
   ]
  ],
  "grammar": {
   "title": "A letter of complaint: facts, expectation, demand, deadline",
   "summary": "Let the goods be the subject: Varorna som beställdes från England förra månaden har inte anlänt än (The goods ordered from England last month have not arrived yet).",
   "body": [
    "Open with the matter, not the feeling. **Angående min beställning** works as a subject line. Then state the facts with the goods as the subject and the verb in the passive, so that nobody is accused: **Varorna som beställdes från England förra månaden har inte anlänt än.** Compare the direct **Ni har inte skickat mina varor**.",
    "Choose precise, calm adjectives. **Det här är felaktigt** (This is incorrect) is stronger in a letter than an angry word, because it can be checked. The adjective agrees: **en felaktig faktura, ett felaktigt svar, Båda svaren är felaktiga.**",
    "Measure the result against what was promised. **Leva upp till** takes the definite **förväntningarna**: **Han levde inte upp till förväntningarna.** **Anse** gives your formal view and is heavier than **tycka**: **Jag anser att …**",
    "Make one clear demand. **Kräva** takes its object directly, with **från** or **av** before the person: **Jag kräver en ursäkt från Tom.** Because **kräva** is strong, many writers begin with **Jag skulle vilja ha** and save **kräver** for the second letter.",
    "Finish with a time limit: **omgående** (**Det måste göras omgående**), **inom tio dagar** (within ten days) or **senast på måndag** (by Monday at the latest). Close with **Med vänlig hälsning** and your name."
   ],
   "ex": [
    [
     "Varorna som beställdes från England förra månaden har inte anlänt än.",
     "The goods ordered from England last month have not arrived yet."
    ],
    [
     "Ditt paket kan anlända senare än väntat.",
     "Your package might arrive later than expected."
    ],
    [
     "Båda svaren är felaktiga.",
     "Both answers are incorrect."
    ],
    [
     "Han levde inte upp till förväntningarna.",
     "He did not live up to expectations."
    ],
    [
     "Jag kräver en ursäkt från Tom.",
     "I demand an apology from Tom."
    ],
    [
     "Det måste göras omgående.",
     "It must be done immediately."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: It must be done immediately. (use omgående)",
     [
      "Det måste göras omgående."
     ]
    ],
    [
     "Say in Swedish: I demand an apology from Tom.",
     [
      "Jag kräver en ursäkt från Tom."
     ]
    ],
    [
     "Say in Swedish: This is incorrect. (use det här)",
     [
      "Det här är felaktigt."
     ]
    ],
    [
     "Say in Swedish: He did not live up to expectations.",
     [
      "Han levde inte upp till förväntningarna."
     ]
    ],
    [
     "Say in Swedish: Your package might arrive later than expected. (to one person; use kan anlända)",
     [
      "Ditt paket kan anlända senare än väntat."
     ]
    ],
    [
     "Write in three words: by Monday at the latest",
     [
      "senast på måndag"
     ]
    ]
   ],
   "mistake": [
    "Jag kräver för en ursäkt.",
    "Jag kräver en ursäkt.",
    "Kräva takes its object directly, without för."
   ]
  },
  "dialogue": {
   "title": "Samtal med kundtjänst",
   "lines": [
    [
     "A",
     "Kundtjänst, vad kan jag hjälpa dig med?",
     "Customer service, what can I help you with?"
    ],
    [
     "B",
     "Det gäller en beställning. Varorna skulle komma i måndags, men de har inte anlänt än.",
     "It’s about an order. The goods were supposed to come on Monday, but they haven’t arrived yet."
    ],
    [
     "A",
     "Jag ser här att din beställning har skickats.",
     "I can see here that your order has been sent."
    ],
    [
     "B",
     "Det sade ni förra veckan också. Dessutom är fakturan felaktig.",
     "You said that last week too. Besides, the invoice is incorrect."
    ],
    [
     "A",
     "Jag förstår att du är besviken. Jag ber om ursäkt för besväret.",
     "I understand that you are disappointed. I apologise for the inconvenience."
    ],
    [
     "B",
     "Tack, men jag behöver ett svar. När kommer varorna?",
     "Thank you, but I need an answer. When will the goods come?"
    ],
    [
     "A",
     "Inom tre dagar. Och jag skickar en ny faktura omgående.",
     "Within three days. And I’ll send a new invoice immediately."
    ],
    [
     "B",
     "Bra. Om de inte är här senast på fredag vill jag ha pengarna tillbaka.",
     "Good. If they aren’t here by Friday at the latest, I want my money back."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong apart from the missing goods?",
     "a": [
      "the invoice",
      "the invoice is incorrect",
      "the invoice is wrong",
      "incorrect invoice"
     ]
    },
    {
     "q": "What does B want if the goods are not there by Friday?",
     "a": [
      "the money back",
      "money back",
      "a refund",
      "their money back"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You ordered a table and four chairs online. They came two weeks late, one chair was broken and the invoice was wrong. Customer service has not answered you. Write a letter of complaint (150–200 words).",
   "sub": "A subject line, the facts in order with dates or times, what you expected, one clear demand, a deadline, what you will do otherwise, and a polite closing. No insults.",
   "use": [
    "angående",
    "beställning",
    "kräva"
   ],
   "model": [
    "Angående min beställning av ett bord och fyra stolar\n\nHej!\n\nDen 3 maj beställde jag ett bord och fyra stolar från er. Enligt er hemsida skulle varorna skickas inom en vecka. De anlände först den 24 maj, det vill säga två veckor för sent.\n\nNär jag öppnade paketet upptäckte jag att en av stolarna var trasig. Dessutom är fakturan felaktig: jag har fått betala för sex stolar i stället för fyra. Jag har ringt er kundtjänst tre gånger och även skickat ett mejl, men ingen har svarat.\n\nJag har handlat hos er tidigare och har alltid varit nöjd. Den här gången anser jag dock att ni inte har levt upp till förväntningarna. Jag kräver därför att ni skickar en ny stol och en korrekt faktura, och att jag får tillbaka pengarna för de två stolar som jag aldrig beställde. Med tanke på allt besvär vore det också rimligt med någon form av ersättning.\n\nJag ser fram emot ert svar senast den 10 juni. Om jag inte har hört något från er då kommer jag att lämna tillbaka alla varor och kräva hela summan.\n\nMed vänlig hälsning\nAnna Berg",
    "Facts and dates come before opinions, dock and därför carry the argument, and the demand is specific, dated and polite."
   ]
  }
 },
 {
  "level": "C1",
  "cat": "time",
  "title": "Det dröjde länge innan: moving through time in a story",
  "goal": "Tell a story that moves between then, earlier and later, and between the narrator now and the person they were.",
  "can": [
   "Step back with hade + supine and forward with skulle",
   "Turn a story with så småningom, ett år senare and det dröjde länge innan",
   "Set the past against the present with på den tiden and numera"
  ],
  "words": [
   [
    "så småningom",
    "eventually, in time",
    "phrase"
   ],
   [
    "på den tiden",
    "in those days",
    "phrase"
   ],
   [
    "numera",
    "nowadays, now",
    "adv"
   ],
   [
    "dröja",
    "to take time, to be long in coming",
    "v"
   ],
   [
    "minnas",
    "to remember",
    "v"
   ],
   [
    "ögonblick",
    "moment",
    "n"
   ],
   [
    "det förflutna",
    "the past",
    "phrase"
   ],
   [
    "barndom",
    "childhood",
    "n"
   ],
   [
    "för länge sedan",
    "long ago",
    "phrase"
   ],
   [
    "ett år senare",
    "a year later",
    "phrase"
   ],
   [
    "ansikte",
    "face",
    "n"
   ],
   [
    "galen",
    "mad, crazy",
    "adj"
   ],
   [
    "älg",
    "elk, moose",
    "n"
   ],
   [
    "föddes",
    "was born",
    "v"
   ],
   [
    "dagbok",
    "diary",
    "n"
   ],
   [
    "bli kär i",
    "to fall in love with",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Then, earlier, later: shifting time and viewpoint in narrative",
   "summary": "From a point in the past, hade looks back and skulle looks ahead: Jag visste att du skulle misstänka dem (I knew you would suspect them).",
   "body": [
    "A Swedish story normally runs in the simple past. From there, **hade** + supine looks back: **Hon hade glömt sitt paraply, så jag lånade henne mitt.** The forgetting came first, though it would be hard to tell from the verbs alone if both were in the simple past.",
    "**Skulle** looks ahead from the same point: **Jag visste att du skulle misstänka dem.** One sentence can do both. In **Jag hade aldrig kunnat gissa att Tom och Mary skulle bli kära i varandra** the narrator knows the end of the story, but shows us a time when nobody did.",
    "**Aldrig … förrän** ties a long stretch of time to its turning point: **Tom hade aldrig sett en älg förrän han flyttade till Alaska.** English says “until”; after a negative Swedish uses **förrän**, not **tills**.",
    "Control the speed. **Det dröjde länge innan barnen hittade Lisa** stretches time, with **det** as an empty subject. **Ett år senare föddes Paul** jumps over it, and **så småningom** lets it pass quietly: **Dan och Linda flyttade så småningom till London.**",
    "Signal whose view we have. **På den tiden** places us with the younger self: **På den tiden gick jag och lade mig tidigare.** **Numera** and the present tense bring us back to the narrator: **Jag minns hans ansikte, men jag kommer inte ihåg hans namn.** **För ett ögonblick trodde jag …** warns the reader that the thought was wrong."
   ],
   "ex": [
    [
     "Tom hade aldrig sett en älg förrän han flyttade till Alaska.",
     "Tom had never seen a moose until he moved to Alaska."
    ],
    [
     "Jag visste att du skulle misstänka dem.",
     "I knew you would suspect them."
    ],
    [
     "Det dröjde länge innan barnen hittade Lisa.",
     "It took a long time for the children to find Lisa."
    ],
    [
     "Dan och Linda flyttade så småningom till London.",
     "Dan and Linda eventually moved to London."
    ],
    [
     "På den tiden gick jag och lade mig tidigare.",
     "In those days, I went to bed earlier."
    ],
    [
     "För ett ögonblick trodde jag att han hade blivit galen.",
     "For a moment I thought he had gone mad."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: I knew you would suspect them. (to one person)",
     [
      "Jag visste att du skulle misstänka dem."
     ]
    ],
    [
     "Say in Swedish: Tom had never seen a moose until he moved to Alaska.",
     [
      "Tom hade aldrig sett en älg förrän han flyttade till Alaska."
     ]
    ],
    [
     "Say in Swedish: One year later, Paul was born. (start with Ett)",
     [
      "Ett år senare föddes Paul."
     ]
    ],
    [
     "Say in Swedish: Dan and Linda eventually moved to London. (use så småningom after the verb)",
     [
      "Dan och Linda flyttade så småningom till London."
     ]
    ],
    [
     "Say in Swedish: It took a long time for the children to find Lisa. (start with Det dröjde)",
     [
      "Det dröjde länge innan barnen hittade Lisa."
     ]
    ],
    [
     "Say in Swedish: For a moment I thought he had gone mad. (start with För; mad = galen)",
     [
      "För ett ögonblick trodde jag att han hade blivit galen."
     ]
    ]
   ],
   "mistake": [
    "Tom hade aldrig sett en älg tills han flyttade till Alaska.",
    "Tom hade aldrig sett en älg förrän han flyttade till Alaska.",
    "After a negative such as aldrig or inte, “until” is förrän."
   ]
  },
  "dialogue": {
   "title": "Hur ni träffades",
   "lines": [
    [
     "A",
     "Mormor, hur träffade du morfar?",
     "Grandma, how did you meet Grandpa?"
    ],
    [
     "B",
     "Det var för länge sedan. På den tiden bodde jag ensam i Boston.",
     "It was long ago. In those days I lived alone in Boston."
    ],
    [
     "A",
     "Blev du kär i honom genast?",
     "Did you fall in love with him at once?"
    ],
    [
     "B",
     "Nej! Han hade glömt sitt paraply, så jag lånade honom mitt. Sedan såg jag varken honom eller paraplyet.",
     "No! He had forgotten his umbrella, so I lent him mine. After that I saw neither him nor the umbrella."
    ],
    [
     "A",
     "Men han kom tillbaka?",
     "But he came back?"
    ],
    [
     "B",
     "Ja, men det dröjde länge. Jag trodde aldrig att jag skulle få se honom igen.",
     "Yes, but it took a long time. I never thought I would see him again."
    ],
    [
     "A",
     "Vad hände då?",
     "What happened then?"
    ],
    [
     "B",
     "Ett år senare stod han där med mitt paraply. Numera har vi två.",
     "A year later he was standing there with my umbrella. Nowadays we have two."
    ]
   ],
   "qs": [
    {
     "q": "What did the grandmother lend him?",
     "a": [
      "an umbrella",
      "her umbrella",
      "umbrella"
     ]
    },
    {
     "q": "How long did it take him to return?",
     "a": [
      "a year",
      "one year",
      "1 year"
     ]
    }
   ]
  },
  "text": {
   "title": "Dagboken",
   "kind": "Story",
   "paras": [
    [
     "För en vecka sedan hittade jag min gamla dagbok. Jag hade skrivit den när jag var tolv år, och jag hade inte öppnat den sedan dess. Jag satte mig på golvet och började läsa. Det dröjde länge innan jag reste mig igen.",
     "A week ago I found my old diary. I had written it when I was twelve, and I had not opened it since. I sat down on the floor and began to read. It was a long time before I got up again."
    ],
    [
     "På varje sida stod samma namn: Lisa. Vi hade bestämt att vi alltid skulle vara vänner, att vi skulle bo i samma hus och att vi aldrig skulle gifta oss. Jag minns hennes ansikte, men inte hennes röst. Ett år senare flyttade hennes familj till London, och så småningom slutade vi skriva.",
     "On every page was the same name: Lisa. We had decided that we would always be friends, that we would live in the same house and that we would never marry. I remember her face, but not her voice. A year later her family moved to London, and eventually we stopped writing."
    ],
    [
     "På den sista sidan hade jag skrivit: ”När jag är gammal ska jag ringa Lisa.” För ett ögonblick kunde jag inte andas. Numera är det ju lätt att hitta folk. När telefonen hade ringt tre gånger svarade en röst som jag genast kände igen.",
     "On the last page I had written: “When I am old I’m going to call Lisa.” For a moment I could not breathe. Nowadays, of course, it is easy to find people. When the phone had rung three times, a voice that I recognised at once answered."
    ]
   ],
   "qs": [
    {
     "q": "What had the two girls decided never to do?",
     "a": [
      "marry",
      "get married",
      "to marry"
     ]
    },
    {
     "q": "What had the writer promised on the last page?",
     "a": [
      "to call Lisa when old",
      "to call Lisa",
      "to ring Lisa",
      "to phone Lisa"
     ]
    },
    {
     "q": "Which earlier statement does the last sentence contradict?",
     "a": [
      "that she does not remember Lisa’s voice",
      "not remembering her voice",
      "that the writer did not remember her voice",
      "the writer does not remember her voice"
     ]
    }
   ]
  }
 }
]);
