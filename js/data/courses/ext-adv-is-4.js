import { advBlock } from './_adv.js';

// Icelandic B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IS_4 = advBlock('is', 39, [
 {
  "level": "A1",
  "title": "Stór, lítill, hvítur: describing things",
  "goal": "Describe animals and things by size, age and colour with the right adjective ending.",
  "can": [
   "Say Hundurinn er hvítur, Hún er hvít and Tréð er grænt",
   "Ask Er kötturinn stór? and answer",
   "Say what you own with ég á and describe it"
  ],
  "words": [
   [
    "stór",
    "big, large",
    "adj"
   ],
   [
    "lítill",
    "small, little",
    "adj"
   ],
   [
    "gamall",
    "old",
    "adj"
   ],
   [
    "nýr",
    "new",
    "adj"
   ],
   [
    "fallegur",
    "beautiful",
    "adj"
   ],
   [
    "hvítur",
    "white",
    "adj"
   ],
   [
    "svartur",
    "black",
    "adj"
   ],
   [
    "rauður",
    "red",
    "adj"
   ],
   [
    "blár",
    "blue",
    "adj"
   ],
   [
    "grænn",
    "green",
    "adj"
   ],
   [
    "köttur",
    "cat",
    "n"
   ],
   [
    "hundur",
    "dog",
    "n"
   ],
   [
    "hestur",
    "horse",
    "n"
   ],
   [
    "bíll",
    "car",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjectives after vera: hvítur, hvít, hvítt",
   "summary": "An adjective after er matches the gender of its noun: Tréð er grænt means “The tree is green.”",
   "body": [
    "Every Icelandic noun is masculine, feminine or neuter, and the adjective changes to match it. With a masculine noun many adjectives end in **-ur**: **Hundurinn er hvítur.** (The dog is white.)",
    "With a feminine noun the **-ur** disappears: **Hún er hvít.** (She is white.) In the same way **Tölvan er ný.** (The computer is new), because **tölva** is feminine.",
    "With a neuter noun the adjective ends in **-t**: **Tréð er grænt.** (The tree is green.) Some short adjectives, such as **blár**, have **-tt**: **Hjólið hans er blátt.** (His bicycle is blue.)",
    "**Stór** is already complete without **-ur**: **Kötturinn er stór.** (The cat is big.) The neuter still adds -t: **Rússland er stórt.** (Russia is big.)"
   ],
   "ex": [
    [
     "Hundurinn er hvítur.",
     "The dog is white."
    ],
    [
     "Hún er hvít.",
     "She is white."
    ],
    [
     "Tréð er grænt.",
     "The tree is green."
    ],
    [
     "Kötturinn er stór.",
     "The cat is big."
    ],
    [
     "Tölvan er ný.",
     "The computer is new."
    ],
    [
     "Hjólið hans er blátt.",
     "His bicycle is blue."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: The dog is white.",
     [
      "Hundurinn er hvítur."
     ]
    ],
    [
     "Say in Icelandic: The cat is big.",
     [
      "Kötturinn er stór."
     ]
    ],
    [
     "Say in Icelandic: The tree is green.",
     [
      "Tréð er grænt."
     ]
    ],
    [
     "Say in Icelandic: The computer is new.",
     [
      "Tölvan er ný."
     ]
    ],
    [
     "Say in Icelandic: Life is beautiful. (life = lífið, neuter)",
     [
      "Lífið er fallegt."
     ]
    ],
    [
     "Say in Icelandic: My horse is white.",
     [
      "Hesturinn minn er hvítur."
     ]
    ]
   ],
   "mistake": [
    "Tréð er grænn.",
    "Tréð er grænt.",
    "Tré is neuter, so the adjective takes the neuter ending -t."
   ]
  },
  "dialogue": {
   "title": "Áttu hund?",
   "lines": [
    [
     "A",
     "Áttu hund?",
     "Do you have a dog?"
    ],
    [
     "B",
     "Ég á hund og kött. Kötturinn er svartur og hundurinn er hvítur.",
     "I have a dog and a cat. The cat is black and the dog is white."
    ],
    [
     "A",
     "Er kötturinn stór?",
     "Is the cat big?"
    ],
    [
     "B",
     "Já, kötturinn er stór. Hundurinn er lítill og gamall.",
     "Yes, the cat is big. The dog is small and old."
    ],
    [
     "A",
     "Þetta er hesturinn minn.",
     "This is my horse."
    ],
    [
     "B",
     "Hann er mjög fallegur! Er hann gamall?",
     "He is very beautiful! Is he old?"
    ],
    [
     "A",
     "Nei, hann er ungur.",
     "No, he is young."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the cat?",
     "a": [
      "black",
      "it is black"
     ]
    },
    {
     "q": "What is the dog like, besides white?",
     "a": [
      "small and old",
      "it is small and old"
     ]
    },
    {
     "q": "Which animal does A have?",
     "a": [
      "a horse",
      "horse"
     ]
    }
   ]
  },
  "text": {
   "title": "Húsið mitt",
   "kind": "Story",
   "paras": [
    [
     "Ég á lítið hús. Húsið mitt er gamalt en það er mjög fallegt.",
     "I have a small house. My house is old but it is very beautiful."
    ],
    [
     "Ég á hund og kött. Kötturinn er svartur og hundurinn er hvítur.",
     "I have a dog and a cat. The cat is black and the dog is white."
    ],
    [
     "Hjólið mitt er blátt og bíllinn minn er rauður. Tölvan er ný.",
     "My bicycle is blue and my car is red. The computer is new."
    ]
   ],
   "qs": [
    {
     "q": "Is the house new or old?",
     "a": [
      "old",
      "it is old"
     ]
    },
    {
     "q": "What colour is the car?",
     "a": [
      "red",
      "it is red"
     ]
    },
    {
     "q": "What is new?",
     "a": [
      "the computer",
      "computer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe five things or animals that you own or know. Write five or six short sentences (about 30 words at this level) with a size, an age or a colour in each.",
   "sub": "Uses ég á for owning and gives each adjective the ending of its noun: -ur, no ending, or -t.",
   "use": [
    "svartur",
    "fallegur",
    "rauður"
   ],
   "model": [
    "Ég á hund og bíl. Hundurinn minn er svartur og mjög fallegur. Bíllinn minn er gamall og rauður. Tölvan mín er ný en lítil. Húsið mitt er hvítt og tréð er grænt.",
    "Masculine, feminine and neuter nouns each get a matching adjective: svartur, ný, hvítt."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Stærri en, jafn gamall: comparing",
  "goal": "Compare people and things by size, age and quality, and say by how much.",
  "can": [
   "Say Sólin er stærri en tunglið and Kína er stærra en Japan",
   "Say tveimur árum eldri, miklu betri and mun hærri",
   "Say the same or the best: jafn gamall, besti vinur minn"
  ],
  "words": [
   [
    "stærri",
    "bigger",
    "adj"
   ],
   [
    "minni",
    "smaller; shorter",
    "adj"
   ],
   [
    "eldri",
    "older",
    "adj"
   ],
   [
    "yngri",
    "younger",
    "adj"
   ],
   [
    "betri",
    "better",
    "adj"
   ],
   [
    "hærri",
    "taller, higher",
    "adj"
   ],
   [
    "þyngri",
    "heavier",
    "adj"
   ],
   [
    "hávaxinn",
    "tall (of a person)",
    "adj"
   ],
   [
    "miklu",
    "much (before a comparative)",
    "adv"
   ],
   [
    "jafn",
    "equally, just as",
    "adv"
   ],
   [
    "besti vinur",
    "best friend (man or boy)",
    "phrase"
   ],
   [
    "tveimur árum",
    "by two years",
    "phrase"
   ],
   [
    "tunglið",
    "the moon",
    "n"
   ],
   [
    "sólin",
    "the sun",
    "n"
   ]
  ],
  "grammar": {
   "title": "Comparatives with -ri en, and jafn",
   "summary": "The comparative ends in -ri and “than” is en: Mamma er eldri en pabbi means “Mom is older than Dad.”",
   "body": [
    "To compare two people or things, use the form in **-ri** and then **en** (than): **Sólin er stærri en tunglið.** (The sun is larger than the moon.) Learn these common pairs by heart: **stór, stærri**; **lítill, minni**; **gamall, eldri**; **ungur, yngri**; **góður, betri**.",
    "Masculine and feminine share one form, but the neuter ends in **-a**: **stærra, betra, minna**. Country names such as **Kína** are neuter: **Kína er stærra en Japan.** (China is bigger than Japan.)",
    "Say “much” with **miklu** or **mun**: **Tom er miklu betri en þú.** (Tom is much better than you.) An exact difference goes before the comparative, in the dative: **Bill er tveimur árum eldri en ég.** (Bill is two years older than I am.)",
    "Use **jafn** for “equally”: **Ég er jafn gamall.** (I am the same age, said by a man.) “Best” is **besti** before a masculine noun: **John er besti vinur minn.** (John is my best friend.)"
   ],
   "ex": [
    [
     "Mamma er eldri en pabbi.",
     "Mom is older than Dad."
    ],
    [
     "Sólin er stærri en tunglið.",
     "The sun is larger than the moon."
    ],
    [
     "Kína er stærra en Japan.",
     "China is bigger than Japan."
    ],
    [
     "Bill er tveimur árum eldri en ég.",
     "Bill is two years older than I am."
    ],
    [
     "Tom er miklu betri en þú.",
     "Tom is much better than you."
    ],
    [
     "Ég er jafn gamall.",
     "I am the same age. (a man speaking)"
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: Mom is older than Dad.",
     [
      "Mamma er eldri en pabbi."
     ]
    ],
    [
     "Say in Icelandic: The sun is larger than the moon.",
     [
      "Sólin er stærri en tunglið."
     ]
    ],
    [
     "Say in Icelandic: China is bigger than Japan.",
     [
      "Kína er stærra en Japan."
     ]
    ],
    [
     "Say in Icelandic: Are you younger than him?",
     [
      "Ertu yngri en hann?"
     ]
    ],
    [
     "Say in Icelandic: Bill is two years older than I am.",
     [
      "Bill er tveimur árum eldri en ég."
     ]
    ],
    [
     "Say in Icelandic: John is my best friend.",
     [
      "John er besti vinur minn."
     ]
    ]
   ],
   "mistake": [
    "Kína er stærri en Japan.",
    "Kína er stærra en Japan.",
    "Country names such as Kína are neuter, and the neuter comparative is stærra."
   ]
  },
  "dialogue": {
   "title": "Bróðir þinn og systir þín",
   "lines": [
    [
     "A",
     "Er bróðir þinn yngri en þú?",
     "Is your brother younger than you?"
    ],
    [
     "B",
     "Nei, hann er tveimur árum eldri en ég.",
     "No, he is two years older than me."
    ],
    [
     "A",
     "Er hann hávaxinn?",
     "Is he tall?"
    ],
    [
     "B",
     "Já. Ég er hávaxin en hann er enn hærri.",
     "Yes. I am tall, but he is still taller. (a woman speaking)"
    ],
    [
     "A",
     "Er systir þín líka eldri en þú?",
     "Is your sister also older than you?"
    ],
    [
     "B",
     "Nei, hún er yngri en ég.",
     "No, she is younger than me."
    ],
    [
     "A",
     "Ég á eldri bróður og yngri systur.",
     "I have an older brother and a younger sister."
    ],
    [
     "B",
     "Ég líka!",
     "Me too!"
    ]
   ],
   "qs": [
    {
     "q": "How much older is B’s brother?",
     "a": [
      "two years",
      "by two years"
     ]
    },
    {
     "q": "Who is taller, B or the brother?",
     "a": [
      "the brother",
      "her brother"
     ]
    },
    {
     "q": "Is B’s sister older or younger than B?",
     "a": [
      "younger",
      "she is younger"
     ]
    }
   ]
  },
  "text": {
   "title": "Fjölskyldan mín",
   "kind": "Story",
   "paras": [
    [
     "Mamma er eldri en pabbi. Pabbi er hávaxinn en bróðir minn er enn hærri.",
     "Mom is older than Dad. Dad is tall, but my brother is still taller."
    ],
    [
     "Ég á eldri bróður og yngri systur. Bróðir minn er tveimur árum eldri en ég.",
     "I have an older brother and a younger sister. My brother is two years older than me."
    ],
    [
     "Við eigum hund og kött. Hundurinn er stærri en kötturinn en kötturinn er miklu eldri.",
     "We have a dog and a cat. The dog is bigger than the cat, but the cat is much older."
    ]
   ],
   "qs": [
    {
     "q": "Who is older, the mother or the father?",
     "a": [
      "the mother",
      "mom"
     ]
    },
    {
     "q": "Who is the taller, the father or the brother?",
     "a": [
      "the brother",
      "brother"
     ]
    },
    {
     "q": "Which pet is older?",
     "a": [
      "the cat",
      "cat"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Viltu koma með mér? Invitations and plans",
  "goal": "Invite someone, suggest doing something together, and accept or refuse politely.",
  "can": [
   "Invite with Viltu …? and Langar þig …?",
   "Suggest with Eigum við að …?",
   "Accept with já, gjarnan and refuse with því miður and takk fyrir boðið"
  ],
  "words": [
   [
    "viltu",
    "do you want, would you like",
    "v"
   ],
   [
    "eigum við að",
    "shall we",
    "phrase"
   ],
   [
    "mig langar",
    "I want, I would like",
    "phrase"
   ],
   [
    "saman",
    "together",
    "adv"
   ],
   [
    "veisla",
    "party",
    "n"
   ],
   [
    "tónleikar",
    "concert",
    "n"
   ],
   [
    "leigubíll",
    "taxi",
    "n"
   ],
   [
    "kvöldmatur",
    "dinner, evening meal",
    "n"
   ],
   [
    "horfa á mynd",
    "to watch a film",
    "phrase"
   ],
   [
    "því miður",
    "unfortunately",
    "phrase"
   ],
   [
    "gjarnan",
    "gladly, with pleasure",
    "adv"
   ],
   [
    "í næstu viku",
    "next week",
    "phrase"
   ],
   [
    "boð",
    "invitation, offer",
    "n"
   ],
   [
    "hugmynd",
    "idea",
    "n"
   ]
  ],
  "grammar": {
   "title": "Inviting: viltu, eigum við að, langar þig",
   "summary": "Viltu takes a bare infinitive: Viltu koma með mér? means “Do you want to come with me?”",
   "body": [
    "**Viltu** (do you want) is followed by the infinitive without **að**: **Viltu horfa á mynd?** (Do you want to watch a film?) It can also take a thing: **Viltu eitthvað að drekka?** (Do you want anything to drink?)",
    "**Eigum við að** and an infinitive suggests something for both of you, like “shall we”: **Eigum við að taka leigubíl?** (Shall we take a taxi?)",
    "**Langar** has its person in the accusative, so it is **mig langar** and **þig langar**, not ég or þú. Use **í** before a thing: **Langar þig í eitthvað?** (Do you want anything?) Use **að** or **til að** before a verb: **Hvað langar þig til að gera?** (What would you like to do?)",
    "To refuse kindly, thank the person for the invitation: **„Viltu eitthvað að drekka?“ „Nei, en takk fyrir boðið.“** (“Would you like something to drink?” “No, but thanks for offering.”) **Því miður** means “unfortunately”: **Það rigndi því miður.** (Unfortunately, it rained.)"
   ],
   "ex": [
    [
     "Viltu koma með mér?",
     "Do you want to come with me?"
    ],
    [
     "Viltu horfa á mynd?",
     "Do you want to watch a film?"
    ],
    [
     "Eigum við að taka leigubíl?",
     "Shall we take a taxi?"
    ],
    [
     "Langar þig í eitthvað?",
     "Do you want anything?"
    ],
    [
     "Hvað langar þig til að gera?",
     "What would you like to do?"
    ],
    [
     "Það rigndi því miður.",
     "Unfortunately, it rained."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic (viltu): Do you want to come with me?",
     [
      "Viltu koma með mér?"
     ]
    ],
    [
     "Say in Icelandic: Shall we take a taxi?",
     [
      "Eigum við að taka leigubíl?"
     ]
    ],
    [
     "Say in Icelandic (viltu): Do you want to watch a film?",
     [
      "Viltu horfa á mynd?"
     ]
    ],
    [
     "Say in Icelandic: Shall we work together tomorrow?",
     [
      "Eigum við að vinna saman á morgun?"
     ]
    ],
    [
     "Say in Icelandic (langar): Do you want anything?",
     [
      "Langar þig í eitthvað?"
     ]
    ],
    [
     "Say in Icelandic (langar): What would you like to do?",
     [
      "Hvað langar þig til að gera?",
      "Hvað langar þig að gera?"
     ]
    ]
   ],
   "mistake": [
    "Ég langar í kaffi.",
    "Mig langar í kaffi.",
    "The person who wants something is in the accusative with langar: mig, þig, hann, hana."
   ]
  },
  "dialogue": {
   "title": "Mynd á morgun",
   "lines": [
    [
     "A",
     "Hvað langar þig til að gera á morgun?",
     "What would you like to do tomorrow?"
    ],
    [
     "B",
     "Viltu horfa á mynd?",
     "Do you want to watch a film?"
    ],
    [
     "A",
     "Já, gjarnan. Hvenær byrjar hún?",
     "Yes, gladly. When does it start?"
    ],
    [
     "B",
     "Klukkan átta. Eigum við að borða kvöldmat saman fyrst?",
     "At eight o’clock. Shall we eat dinner together first?"
    ],
    [
     "A",
     "Já, það er góð hugmynd.",
     "Yes, that is a good idea."
    ],
    [
     "B",
     "Eigum við að taka leigubíl?",
     "Shall we take a taxi?"
    ],
    [
     "A",
     "Nei, við getum tekið strætó.",
     "No, we can take the bus."
    ]
   ],
   "qs": [
    {
     "q": "What time does the film start?",
     "a": [
      "at eight",
      "eight o’clock",
      "8"
     ]
    },
    {
     "q": "What will they do before the film?",
     "a": [
      "eat dinner",
      "have dinner together"
     ]
    },
    {
     "q": "How will they travel?",
     "a": [
      "by bus",
      "bus"
     ]
    }
   ]
  },
  "text": {
   "title": "Boð í veislu",
   "kind": "Letter",
   "paras": [
    [
     "Halló María. Ég ætla að halda veislu í næstu viku og mig langar að bjóða þér.",
     "Hello María. I am going to have a party next week and I would like to invite you."
    ],
    [
     "Veislan byrjar klukkan sex á sunnudaginn. Við borðum kvöldmat saman og svo förum við á tónleika.",
     "The party starts at six on Sunday. We will eat dinner together and then go to a concert."
    ],
    [
     "Bróðir þinn má líka koma. Ég hlakka til að heyra frá þér bráðlega.",
     "Your brother may come too. I look forward to hearing from you soon."
    ]
   ],
   "qs": [
    {
     "q": "When does the party start?",
     "a": [
      "at six on Sunday",
      "Sunday at six",
      "six o’clock"
     ]
    },
    {
     "q": "What will they do after dinner?",
     "a": [
      "go to a concert",
      "a concert"
     ]
    },
    {
     "q": "Who else may come?",
     "a": [
      "her brother",
      "María’s brother"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to a party next week, but you cannot come. Write a short reply (40–60 words at this level): thank your friend, say why you cannot come, and suggest another day.",
   "sub": "Thanks for the invitation, refuses with því miður and a reason, and makes a new suggestion with eigum við að or mig langar.",
   "use": [
    "því miður",
    "eigum við að",
    "í næstu viku"
   ],
   "model": [
    "Kæri Jón. Takk fyrir boðið. Því miður get ég ekki komið í næstu viku af því að ég verð að vinna. Eigum við að hittast á mánudaginn? Mig langar að bjóða þér í mat. Ég hlakka til að heyra frá þér.",
    "The refusal is softened by thanks, a reason and a new plan."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Áður en, eftir að, að lokum: telling a story in order",
  "goal": "Tell what happened in order, linking events with when, before, after and finally.",
  "can": [
   "Open and move a story with einn daginn, nokkrum mínútum síðar and að lokum, verb second",
   "Link clauses with þegar, áður en and eftir að",
   "Show an interrupted action with var að: Hún kom rétt þegar ég var að fara"
  ],
  "words": [
   [
    "áður en",
    "before (something happens)",
    "conj"
   ],
   [
    "eftir að",
    "after (something happens)",
    "conj"
   ],
   [
    "rétt þegar",
    "just as",
    "phrase"
   ],
   [
    "um leið og",
    "as soon as",
    "conj"
   ],
   [
    "síðan",
    "then, after that",
    "adv"
   ],
   [
    "að lokum",
    "finally, in the end",
    "phrase"
   ],
   [
    "einn daginn",
    "one day",
    "phrase"
   ],
   [
    "nokkrum mínútum síðar",
    "a few minutes later",
    "phrase"
   ],
   [
    "skömmu síðar",
    "shortly afterwards",
    "phrase"
   ],
   [
    "á leiðinni",
    "on the way",
    "phrase"
   ],
   [
    "ferðalangur",
    "traveller",
    "n"
   ],
   [
    "áfangastaður",
    "destination",
    "n"
   ],
   [
    "þorp",
    "village",
    "n"
   ],
   [
    "vakna",
    "to wake up",
    "v"
   ],
   [
    "sofna",
    "to fall asleep",
    "v"
   ],
   [
    "fara í háttinn",
    "to go to bed",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "A time phrase at the front is followed directly by the verb: Einn daginn hitti ég hann means “One day I met him.”",
   "body": [
    "Start a step of the story with a time phrase and put the verb straight after it: **Einn daginn hitti ég hann.** (One day I met him.) **Nokkrum mínútum síðar hringdi síminn.** (A few minutes later the telephone rang.)",
    "**Áður en** and **eftir að** introduce a whole clause with its own subject and verb: **Það var þorp hérna áður en stíflan var byggð.** (There was a village here before the dam was built.) With eftir að: **Heilsa hans breyttist smám saman til hins betra eftir að hann fluttist út í sveit.** (His health gradually changed for the better after he moved to the countryside.)",
    "For an action that was going on or about to happen when something else took place, use **var að** and an infinitive: **Hún kom rétt þegar ég var að fara.** (She arrived just as I was leaving.)",
    "**Að lokum** closes the story. It can stand after the verb: **Ferðalangurinn náði að lokum áfangastað sínum.** (The traveller reached his destination at last.)"
   ],
   "ex": [
    [
     "Einn daginn hitti ég hann.",
     "One day I met him."
    ],
    [
     "Nokkrum mínútum síðar hringdi síminn.",
     "A few minutes later the telephone rang."
    ],
    [
     "Hún kom rétt þegar ég var að fara.",
     "She arrived just as I was leaving."
    ],
    [
     "Það var þorp hérna áður en stíflan var byggð.",
     "There was a village here before the dam was built."
    ],
    [
     "Heilsa hans breyttist smám saman til hins betra eftir að hann fluttist út í sveit.",
     "His health gradually changed for the better after he moved to the countryside."
    ],
    [
     "Ferðalangurinn náði að lokum áfangastað sínum.",
     "The traveller reached his destination at last."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: One day I met him.",
     [
      "Einn daginn hitti ég hann."
     ]
    ],
    [
     "Say in Icelandic: A few minutes later the telephone rang.",
     [
      "Nokkrum mínútum síðar hringdi síminn."
     ]
    ],
    [
     "Say in Icelandic: She arrived just as I was leaving. (koma)",
     [
      "Hún kom rétt þegar ég var að fara."
     ]
    ],
    [
     "Say in Icelandic: Close the window before you go to bed. (fara í háttinn)",
     [
      "Lokaðu glugganum áður en þú ferð í háttinn."
     ]
    ],
    [
     "Say in Icelandic: You should eat something before you go.",
     [
      "Þú ættir að borða eitthvað áður en þú ferð."
     ]
    ],
    [
     "Say in Icelandic: The traveller reached his destination at last. (að lokum after the verb)",
     [
      "Ferðalangurinn náði að lokum áfangastað sínum."
     ]
    ]
   ],
   "mistake": [
    "Einn daginn ég hitti hann.",
    "Einn daginn hitti ég hann.",
    "The verb stays in second place, so after a time phrase it comes before the subject."
   ]
  },
  "dialogue": {
   "title": "Hvað gerðist í gær?",
   "lines": [
    [
     "A",
     "Hvað gerðist í gær?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Ég var að borða morgunmat þegar síminn hringdi.",
     "I was eating breakfast when the phone rang."
    ],
    [
     "A",
     "Hver var það?",
     "Who was it?"
    ],
    [
     "B",
     "Það var bróðir minn. Hann var veikur og ég fór strax til hans.",
     "It was my brother. He was ill and I went to him straight away."
    ],
    [
     "A",
     "Hvað gerðir þú síðan?",
     "What did you do then?"
    ],
    [
     "B",
     "Fyrst fórum við til læknisins og síðan í apótek.",
     "First we went to the doctor and then to a pharmacy."
    ],
    [
     "A",
     "Líður honum betur núna?",
     "Is he feeling better now?"
    ],
    [
     "B",
     "Já. Hann sofnaði um leið og við komum heim.",
     "Yes. He fell asleep as soon as we got home."
    ]
   ],
   "qs": [
    {
     "q": "What was B doing when the phone rang?",
     "a": [
      "eating breakfast",
      "having breakfast"
     ]
    },
    {
     "q": "Where did they go after the doctor?",
     "a": [
      "to the pharmacy",
      "the pharmacy"
     ]
    },
    {
     "q": "When did the brother fall asleep?",
     "a": [
      "as soon as they got home",
      "when they got home"
     ]
    }
   ]
  },
  "text": {
   "title": "Ferðalangurinn",
   "kind": "Story",
   "paras": [
    [
     "Einn daginn fór ungur maður í langa ferð. Hann lagði af stað snemma um morguninn, áður en sólin kom upp.",
     "One day a young man went on a long journey. He set off early in the morning, before the sun came up."
    ],
    [
     "Þegar hann var á leiðinni byrjaði að rigna. Skömmu síðar kom hann í lítið þorp og þar hitti hann gamla konu.",
     "When he was on the way it began to rain. Shortly afterwards he came to a small village, and there he met an old woman."
    ],
    [
     "Konan gaf honum heitt te og hann sofnaði í stólnum. Eftir að hann vaknaði sagði hann takk við hana, og að lokum náði hann áfangastað sínum.",
     "The woman gave him hot tea and he fell asleep in the chair. After he woke up he thanked her, and in the end he reached his destination."
    ]
   ],
   "qs": [
    {
     "q": "When did the young man set off?",
     "a": [
      "before sunrise",
      "early in the morning",
      "before the sun came up"
     ]
    },
    {
     "q": "What did the old woman give him?",
     "a": [
      "hot tea",
      "tea"
     ]
    },
    {
     "q": "What did he do after he woke up?",
     "a": [
      "thanked her",
      "he thanked the woman"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell the story of a day when your plans changed (80–120 words). Say what you were going to do, what interrupted you, what you did next and how it ended.",
   "sub": "At least four linked events, the verb second after time phrases, one áður en or eftir að clause and an ending with að lokum.",
   "use": [
    "áður en",
    "síðan",
    "að lokum"
   ],
   "model": [
    "Einn daginn ætlaði ég að heimsækja vin minn. Ég borðaði morgunmat áður en ég fór. Rétt þegar ég var að fara hringdi síminn. Það var vinur minn og hann var veikur. Hann sagði að ég ætti ekki að koma, en ég vildi hjálpa honum. Síðan fór ég í apótek og keypti lyf. Að lokum kom ég til hans og þá leið honum betur. Hann þakkaði mér fyrir hjálpina og brosti. Ég var lengi hjá honum. Við drukkum te og horfðum á sjónvarpið.",
    "Each event is placed in time, and the verb follows directly after einn daginn, síðan and að lokum."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Vegna, sökum, valda: cause and effect",
  "goal": "Explain what caused something and what it led to, with the right case after each cause word.",
  "can": [
   "Give a cause with vegna þess að + clause, or vegna and sökum + genitive",
   "Say what caused something with valda + dative: Hvað olli slysinu?",
   "Name a result or a reason: afleiðing óveðursins, ástæðan fyrir því að …"
  ],
  "words": [
   [
    "vegna þess að",
    "because",
    "conj"
   ],
   [
    "sökum",
    "because of, owing to (formal, + genitive)",
    "prep"
   ],
   [
    "valda",
    "to cause (+ dative)",
    "v"
   ],
   [
    "leiða til",
    "to lead to (+ genitive)",
    "phrase"
   ],
   [
    "afleiðing",
    "consequence, result",
    "n"
   ],
   [
    "orsök",
    "cause",
    "n"
   ],
   [
    "ástæða",
    "reason",
    "n"
   ],
   [
    "tjón",
    "damage, loss",
    "n"
   ],
   [
    "óveður",
    "storm, severe weather",
    "n"
   ],
   [
    "hávaði",
    "noise",
    "n"
   ],
   [
    "slys",
    "accident",
    "n"
   ],
   [
    "umferð",
    "traffic",
    "n"
   ],
   [
    "vonbrigði",
    "disappointment",
    "n"
   ],
   [
    "fresta",
    "to postpone (+ dative)",
    "v"
   ],
   [
    "aflýst",
    "cancelled (the thing cancelled is in the dative)",
    "adj"
   ],
   [
    "heiðarlegur",
    "honest",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cause words and their cases",
   "summary": "Vegna and sökum take the genitive: Ég heyri ekkert vegna hávaðans means “I can’t hear anything because of the noise.”",
   "body": [
    "Before a whole clause use **vegna þess að**: **Ég kann vel við Tom vegna þess að hann er heiðarlegur.** (I like Tom because he’s honest.)",
    "Before a noun use **vegna** or the more formal **sökum**, both with the genitive: **vegna hávaðans** (because of the noise), **sökum slyssins** (because of the accident), as in **Öll umferð stöðvaðist sökum slyssins.**",
    "**Valda** (to cause; past **olli**) takes the dative. The person affected and the thing caused can both be dative: **Hún féll á prófinu og það olli mér miklum vonbrigðum.** (She failed the test, and that caused me great disappointment.)",
    "To name the result, use **afleiðing** with the genitive: **Allt tjónið er afleiðing óveðursins.** To name the reason for a whole event, use **ástæðan fyrir því að**: **Þetta er ástæðan fyrir því að ég kom aftur.** (This is why I came back.)",
    "**Leiða til** (to lead to) also takes the genitive: **Atvikið leiddi til falls hreyfingarinnar.** (The incident led to the fall of the movement.)"
   ],
   "ex": [
    [
     "Ég heyri ekkert vegna hávaðans.",
     "I can’t hear anything because of the noise."
    ],
    [
     "Öll umferð stöðvaðist sökum slyssins.",
     "All traffic was brought to a halt because of the accident."
    ],
    [
     "Allt tjónið er afleiðing óveðursins.",
     "All the damage is the result of the storm."
    ],
    [
     "Hún féll á prófinu og það olli mér miklum vonbrigðum.",
     "She failed the test, and that was a great disappointment to me."
    ],
    [
     "Þetta er ástæðan fyrir því að ég kom aftur.",
     "This is why I came back."
    ],
    [
     "Atvikið leiddi til falls hreyfingarinnar.",
     "The incident led to the fall of the movement."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I can’t hear anything because of the noise.",
     [
      "Ég heyri ekkert vegna hávaðans.",
      "Ég heyri ekki neitt vegna hávaðans."
     ]
    ],
    [
     "Say in Icelandic (sökum): All traffic stopped because of the accident.",
     [
      "Öll umferð stöðvaðist sökum slyssins."
     ]
    ],
    [
     "Say in Icelandic: I like Tom because he is honest. (kunna vel við)",
     [
      "Ég kann vel við Tom vegna þess að hann er heiðarlegur."
     ]
    ],
    [
     "Say in Icelandic: All the damage is the result of the storm. (tjón)",
     [
      "Allt tjónið er afleiðing óveðursins."
     ]
    ],
    [
     "Say in Icelandic (ástæða): This is the reason why I came back.",
     [
      "Þetta er ástæðan fyrir því að ég kom aftur."
     ]
    ],
    [
     "Say in Icelandic (valda): He often caused his mother worry.",
     [
      "Hann olli móður sinni oft áhyggjum."
     ]
    ]
   ],
   "mistake": [
    "Ég heyri ekkert vegna hávaðinn.",
    "Ég heyri ekkert vegna hávaðans.",
    "Vegna governs the genitive, so hávaðinn becomes hávaðans."
   ]
  },
  "dialogue": {
   "title": "Af hverju kemur þú svona seint?",
   "lines": [
    [
     "A",
     "Af hverju kemur þú svona seint?",
     "Why are you so late?"
    ],
    [
     "B",
     "Það varð slys í morgun og öll umferð stöðvaðist.",
     "There was an accident this morning and all the traffic stopped."
    ],
    [
     "A",
     "Hvað olli slysinu?",
     "What caused the accident?"
    ],
    [
     "B",
     "Slysinu olli vangá bílstjórans.",
     "The accident was caused by the driver’s carelessness."
    ],
    [
     "A",
     "Slasaðist einhver?",
     "Was anyone hurt?"
    ],
    [
     "B",
     "Nei, enginn slasaðist, en tjónið er mikið.",
     "No, nobody was hurt, but the damage is great."
    ],
    [
     "A",
     "Þá verðum við að fresta fundinum.",
     "Then we must postpone the meeting."
    ]
   ],
   "qs": [
    {
     "q": "Why is B late?",
     "a": [
      "there was an accident",
      "the traffic stopped",
      "an accident stopped the traffic"
     ]
    },
    {
     "q": "What caused the accident?",
     "a": [
      "the driver’s carelessness",
      "driver carelessness",
      "driver negligence"
     ]
    },
    {
     "q": "What must they do with the meeting?",
     "a": [
      "postpone it",
      "postpone the meeting"
     ]
    }
   ]
  },
  "text": {
   "title": "Óveðrið",
   "kind": "Article",
   "paras": [
    [
     "Í gær var mikið óveður í bænum. Öll umferð stöðvaðist og skólanum var lokað vegna veðurs.",
     "Yesterday there was a great storm in the town. All traffic stopped and the school was closed because of the weather."
    ],
    [
     "Mörg tré féllu á götuna og það olli miklum vandræðum. Allt tjónið er afleiðing óveðursins.",
     "Many trees fell onto the street and this caused great trouble. All the damage is the result of the storm."
    ],
    [
     "Fundinum um kvöldið var aflýst. Ástæðan er sú að margir komust ekki út úr húsi.",
     "The meeting in the evening was cancelled. The reason is that many people could not get out of their houses."
    ]
   ],
   "qs": [
    {
     "q": "Why was the school closed?",
     "a": [
      "because of the weather",
      "the weather",
      "the storm"
     ]
    },
    {
     "q": "What fell onto the street?",
     "a": [
      "trees",
      "many trees"
     ]
    },
    {
     "q": "Why was the meeting cancelled?",
     "a": [
      "many people could not get out",
      "people could not leave their houses"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Það var ekki ég sem …: focus and clefts",
  "goal": "Put the important part of a sentence in focus with það er … sem, það sem and ekki bara … heldur líka.",
  "can": [
   "Correct someone with Það var ekki ég sem …",
   "Say what with það sem and the only thing with það eina sem",
   "Add weight with ekki bara … heldur líka and Það var ekki fyrr en … að …"
  ],
  "words": [
   [
    "það sem",
    "what, that which",
    "phrase"
   ],
   [
    "það eina sem",
    "the only thing that",
    "phrase"
   ],
   [
    "einmitt",
    "exactly, just",
    "adv"
   ],
   [
    "nákvæmlega",
    "exactly, precisely",
    "adv"
   ],
   [
    "ekki bara",
    "not just",
    "phrase"
   ],
   [
    "heldur líka",
    "but also",
    "phrase"
   ],
   [
    "hafa í huga",
    "to have in mind, to bear in mind",
    "phrase"
   ],
   [
    "skorta",
    "to lack (person in the accusative)",
    "v"
   ],
   [
    "vilji",
    "will, willingness",
    "n"
   ],
   [
    "þýða",
    "to translate; to mean",
    "v"
   ],
   [
    "texti",
    "text",
    "n"
   ],
   [
    "rakur",
    "damp",
    "adj"
   ],
   [
    "leita að",
    "to look for (+ dative)",
    "phrase"
   ],
   [
    "mig vantar",
    "I need, I lack",
    "phrase"
   ],
   [
    "ekki fyrr en",
    "not until",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Clefts and focus with sem",
   "summary": "Það er/var … sem lifts one part of the sentence out: Það var ekki ég sem þýddi þennan texta means “It wasn’t me who translated this text.”",
   "body": [
    "Put the part you want to stress between **það er / það var** and **sem**: **Það var ekki ég sem þýddi þennan texta.** (It wasn’t me who translated this text.) A reason can be stressed in the same way: **Það er þess vegna sem ég sagði þér að fara ekki einn.** (That’s why I told you not to go alone.)",
    "The stressed words can keep the case that the verb after **sem** gives them. **Skorta** (to lack) takes the accusative, and this corpus sentence has **tíma** and **vilja**, not **tími** and **vilji**: **Það er ekki tíma heldur vilja sem þig skortir.** (It’s not time but will that you lack.)",
    "**Það sem** means “what, the thing that”: **Það er einmitt það sem ég hafði í huga!** (That’s exactly what I had in mind!) With **eina** it becomes “the only thing that”: **Það eina sem þú þarft að gera er að bíða til myrkurs.** (All you have to do is wait until dark.)",
    "**Ekki bara … heldur líka** adds a second, stronger point: **Það var ekki bara kalt úti, heldur líka rakt.** (It wasn’t just cold outside, but damp as well.)",
    "**Það var ekki fyrr en … að …** means “not until”: **Það var ekki fyrr en ég las bókina að ég vissi um það.** (It wasn’t until I read the book that I knew about it.)"
   ],
   "ex": [
    [
     "Það var ekki ég sem þýddi þennan texta.",
     "It wasn’t me who translated this text."
    ],
    [
     "Það er ekki tíma heldur vilja sem þig skortir.",
     "It’s not time but will that you lack."
    ],
    [
     "Það er einmitt það sem ég hafði í huga!",
     "That’s exactly what I had in mind!"
    ],
    [
     "Það eina sem þú þarft að gera er að bíða til myrkurs.",
     "All you have to do is wait until dark."
    ],
    [
     "Það var ekki bara kalt úti, heldur líka rakt.",
     "It wasn’t just cold outside, but damp as well."
    ],
    [
     "Það var ekki fyrr en ég las bókina að ég vissi um það.",
     "It wasn’t until I read the book that I knew about it."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: It wasn’t me who translated this text.",
     [
      "Það var ekki ég sem þýddi þennan texta."
     ]
    ],
    [
     "Say in Icelandic: This is what I need. (vanta)",
     [
      "Þetta er það sem mig vantar."
     ]
    ],
    [
     "Say in Icelandic: This isn’t what I’m looking for.",
     [
      "Þetta er ekki það sem ég er að leita að."
     ]
    ],
    [
     "Say in Icelandic: It wasn’t just cold outside, but damp as well.",
     [
      "Það var ekki bara kalt úti, heldur líka rakt."
     ]
    ],
    [
     "Say in Icelandic: All you have to do is wait until dark.",
     [
      "Það eina sem þú þarft að gera er að bíða til myrkurs."
     ]
    ],
    [
     "Say in Icelandic: That’s what people say. (fólk)",
     [
      "Það er það sem fólk segir."
     ]
    ]
   ],
   "mistake": [
    "Það var ekki mig sem þýddi þennan texta.",
    "Það var ekki ég sem þýddi þennan texta.",
    "The stressed word is the subject of þýddi, so it is the nominative ég, although English says “me”."
   ]
  },
  "dialogue": {
   "title": "Hver þýddi þennan texta?",
   "lines": [
    [
     "A",
     "Hver þýddi þennan texta? Varst það þú?",
     "Who translated this text? Was it you?"
    ],
    [
     "B",
     "Nei, það var ekki ég sem þýddi þennan texta. Það var María.",
     "No, it wasn’t me who translated this text. It was María."
    ],
    [
     "A",
     "Þetta er ekki það sem ég er að leita að.",
     "This isn’t what I’m looking for."
    ],
    [
     "B",
     "Hvað er það sem þig vantar?",
     "What is it that you need?"
    ],
    [
     "A",
     "Mig vantar ekki bara textann, heldur líka bókina.",
     "I need not just the text, but also the book."
    ],
    [
     "B",
     "Er það þessi bók hérna?",
     "Is it this book here?"
    ],
    [
     "A",
     "Já! Það er einmitt það sem ég hafði í huga!",
     "Yes! That’s exactly what I had in mind!"
    ]
   ],
   "qs": [
    {
     "q": "Who translated the text?",
     "a": [
      "María",
      "Maria"
     ]
    },
    {
     "q": "What does A need besides the text?",
     "a": [
      "the book",
      "a book"
     ]
    },
    {
     "q": "Does B find the right thing in the end?",
     "a": [
      "yes",
      "yes, the book"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Hún ráðlagði honum að …: reporting advice and requests",
  "goal": "Report what someone advised, asked, promised or suggested.",
  "can": [
   "Report advice with ráðleggja + dative + að",
   "Report a request with biðja + accusative + um að, choosing sig or sér for the subject",
   "Report a promise or suggestion with lofa að and leggja til að"
  ],
  "words": [
   [
    "ráðlagði",
    "advised (from ráðleggja, + dative)",
    "v"
   ],
   [
    "biðja um",
    "to ask for, to request",
    "phrase"
   ],
   [
    "lofa",
    "to promise (+ dative)",
    "v"
   ],
   [
    "leggja til",
    "to suggest, to propose",
    "phrase"
   ],
   [
    "stinga upp á",
    "to suggest (+ dative)",
    "phrase"
   ],
   [
    "hvetja",
    "to encourage, to urge",
    "v"
   ],
   [
    "hunsa",
    "to ignore",
    "v"
   ],
   [
    "ráðleggingar",
    "advice (plural)",
    "n"
   ],
   [
    "hvíld",
    "rest",
    "n"
   ],
   [
    "líkamsrækt",
    "exercise, physical training",
    "n"
   ],
   [
    "reykja",
    "to smoke",
    "v"
   ],
   [
    "þrífa",
    "to clean",
    "v"
   ],
   [
    "brottför",
    "departure",
    "n"
   ],
   [
    "sjúkrahús",
    "hospital",
    "n"
   ],
   [
    "notaður",
    "used, second-hand",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Reported advice, requests, promises and suggestions",
   "summary": "Ráðleggja takes a dative person and að + infinitive: Hún ráðlagði honum að fara heim snemma means “She advised him to go home early.”",
   "body": [
    "**Ráðleggja** (past **ráðlagði**) takes the person in the dative and then **að** and an infinitive: **Hún ráðlagði honum að taka sér hvíld.** (She advised him to take a rest.)",
    "For negative advice, **ekki** comes after the infinitive: **Hún ráðlagði honum að reykja ekki.** (She advised him not to smoke.)",
    "**Biðja** (past **bað**) takes the person in the accusative, then **um að**: **Hún bað hann um að lesa það fyrir sig.** (She asked him to read it for her.) The reflexive **sig** points back here to the one who asks, **hún**.",
    "**Lofa** (promise) takes a dative person: **Hann lofaði mér að koma hingað klukkan fimm.** (He promised me to come here at five.)",
    "**Leggja til að** (suggest) is followed by a full clause: **Hann lagði til að við frestuðum brottförinni.** (He suggested that we should put off our departure.) After the past **lagði**, the verb **frestuðum** is in the past form too."
   ],
   "ex": [
    [
     "Hún ráðlagði honum að taka sér hvíld.",
     "She advised him to take a rest."
    ],
    [
     "Hún ráðlagði honum að reykja ekki.",
     "She advised him not to smoke."
    ],
    [
     "Hún bað hann um að lesa það fyrir sig.",
     "She asked him to read it for her."
    ],
    [
     "Hann lofaði mér að koma hingað klukkan fimm.",
     "He promised me to come here at five."
    ],
    [
     "Hann lagði til að við frestuðum brottförinni.",
     "He suggested that we should put off our departure."
    ],
    [
     "Hann hunsaði ráðleggingar hennar.",
     "He ignored her advice."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: She advised him to take a rest.",
     [
      "Hún ráðlagði honum að taka sér hvíld."
     ]
    ],
    [
     "Say in Icelandic: She advised him not to smoke.",
     [
      "Hún ráðlagði honum að reykja ekki."
     ]
    ],
    [
     "Say in Icelandic: She asked him to read it for her. (her = the one asking)",
     [
      "Hún bað hann um að lesa það fyrir sig."
     ]
    ],
    [
     "Say in Icelandic: He promised to come after Christmas.",
     [
      "Hann lofaði að koma eftir jól."
     ]
    ],
    [
     "Say in Icelandic (leggja til): He suggested that we put off our departure.",
     [
      "Hann lagði til að við frestuðum brottförinni."
     ]
    ],
    [
     "Say in Icelandic: She advised him not to buy a used car.",
     [
      "Hún ráðlagði honum að kaupa ekki notaðan bíl."
     ]
    ]
   ],
   "mistake": [
    "Hún ráðlagði hann að fara heim.",
    "Hún ráðlagði honum að fara heim.",
    "Ráðleggja takes the person in the dative, honum, not the accusative hann."
   ]
  },
  "dialogue": {
   "title": "Hvað sagði læknirinn?",
   "lines": [
    [
     "A",
     "Hvað sagði læknirinn við pabba þinn?",
     "What did the doctor say to your father?"
    ],
    [
     "B",
     "Hún ráðlagði honum að reykja ekki.",
     "She advised him not to smoke."
    ],
    [
     "A",
     "Er hann hættur að reykja?",
     "Has he stopped smoking?"
    ],
    [
     "B",
     "Nei, hann hunsaði ráðleggingar hennar.",
     "No, he ignored her advice."
    ],
    [
     "A",
     "Hvað ætlar þú að gera?",
     "What are you going to do?"
    ],
    [
     "B",
     "Ég bað hann um að fara aftur til læknisins og hann lofaði að gera það.",
     "I asked him to go back to the doctor and he promised to do it."
    ],
    [
     "A",
     "Það er gott að heyra.",
     "That is good to hear."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise?",
     "a": [
      "not to smoke",
      "that he should not smoke",
      "stop smoking"
     ]
    },
    {
     "q": "Did the father follow the advice?",
     "a": [
      "no",
      "no, he ignored it"
     ]
    },
    {
     "q": "What did the father promise?",
     "a": [
      "to go back to the doctor",
      "to see the doctor again"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You have been tired for weeks. Write to a friend (80–150 words) and report what your doctor, your family and a friend advised, asked or suggested, and what you promised to do.",
   "sub": "At least four reporting verbs with the right case: ráðleggja and lofa with the dative, biðja with the accusative, leggja til að with a clause.",
   "use": [
    "hvíld",
    "líkamsrækt",
    "sjúkrahús"
   ],
   "model": [
    "Kæri Jón! Ég hef verið þreyttur í margar vikur og fór á sjúkrahús í gær. Læknirinn ráðlagði mér að taka mér hvíld. Hún ráðlagði mér líka að stunda líkamsrækt og borða ekki á milli mála. Mamma bað mig um að hætta að reykja og pabbi bað mig um að fara fyrr að sofa. Vinur minn lagði til að við færum saman í langt frí. Ég lofaði þeim að fara betur með sjálfan mig. Á morgun ætla ég að ganga í vinnuna. Viltu koma með mér í sund um helgina?",
    "Four people’s words are reported with ráðleggja, biðja and leggja til, each with its own case. A woman would write þreytt and sjálfa mig."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Þú kannt að hafa rétt fyrir þér: degrees of agreement",
  "goal": "Agree fully, agree in part, or disagree, and say whether you are for or against a proposal.",
  "can": [
   "Say someone is right or wrong with hafa rétt / rangt fyrir sér",
   "Agree with a person or an idea with sammála + dative",
   "Take a side with fylgjandi, andvígur and á móti, all with the dative"
  ],
  "words": [
   [
    "hafa rétt fyrir sér",
    "to be right",
    "phrase"
   ],
   [
    "hafa rangt fyrir sér",
    "to be wrong",
    "phrase"
   ],
   [
    "skoðun",
    "opinion",
    "n"
   ],
   [
    "skipta um skoðun",
    "to change one’s mind",
    "phrase"
   ],
   [
    "á móti",
    "against (+ dative)",
    "prep"
   ],
   [
    "fylgjandi",
    "in favour of (+ dative)",
    "adj"
   ],
   [
    "andvíg",
    "opposed to (+ dative; from andvígur)",
    "adj"
   ],
   [
    "auðvitað",
    "of course",
    "adv"
   ],
   [
    "vissulega",
    "certainly",
    "adv"
   ],
   [
    "engan veginn",
    "not at all, by no means",
    "phrase"
   ],
   [
    "viðurkenna",
    "to admit, to acknowledge",
    "v"
   ],
   [
    "styðja",
    "to support",
    "v"
   ],
   [
    "kostir og gallar",
    "advantages and drawbacks",
    "phrase"
   ],
   [
    "lög",
    "law, laws (plural)",
    "n"
   ],
   [
    "frumvarp",
    "bill (proposed law)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Being right, agreeing and taking sides",
   "summary": "“To be right” is hafa rétt fyrir sér, with the pronoun matching the subject: Þú kannt að hafa rétt fyrir þér means “You may be right.”",
   "body": [
    "“Be right” and “be wrong” are **hafa rétt / rangt fyrir** and a dative pronoun that matches the subject: **Ég hafði rangt fyrir mér.** (I was wrong.) **Tom hafði rétt fyrir sér.** (Tom was right.)",
    "**Sammála** takes the dative, both for a person and for an idea: **Ég var henni sammála.** (I agreed with her.) **Ertu sammála nýju lögunum?** (Do you agree with the new law?)",
    "To take a side, use **fylgjandi** (for) or **andvígur** (opposed), both with the dative, or the everyday **með** and **á móti**: **Ertu með eða á móti frumvarpinu?** (Are you for or against the bill?) **Ákveðin trúarbrögð eru andvíg líffæragjöfum.** (Certain religions are opposed to organ donation.)",
    "To agree only in part, grant one point and then add **en**: **Þú kannt að hafa rétt fyrir þér en ég er á móti þinni skoðun.** (You may be right, but I am against your opinion.) **Kannt að** makes the first half cautious."
   ],
   "ex": [
    [
     "Ég hafði rangt fyrir mér.",
     "I was wrong."
    ],
    [
     "Tom hafði rétt fyrir sér.",
     "Tom was right."
    ],
    [
     "Ég var henni sammála.",
     "I agreed with her."
    ],
    [
     "Ertu með eða á móti frumvarpinu?",
     "Are you for or against the bill?"
    ],
    [
     "Þú kannt að hafa rétt fyrir þér en ég er á móti þinni skoðun.",
     "You may be right, but I am against your opinion."
    ],
    [
     "Ég er sammála því sem þú sagðir en mér líkar ekki við hvernig þú sagðir það.",
     "I agree with what you said, but I don’t like how you said it."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I was wrong.",
     [
      "Ég hafði rangt fyrir mér."
     ]
    ],
    [
     "Say in Icelandic: You may be right. (kunna að)",
     [
      "Þú kannt að hafa rétt fyrir þér."
     ]
    ],
    [
     "Say in Icelandic: I agreed with her.",
     [
      "Ég var henni sammála.",
      "Ég var sammála henni."
     ]
    ],
    [
     "Say in Icelandic: Are you for or against the bill?",
     [
      "Ertu með eða á móti frumvarpinu?"
     ]
    ],
    [
     "Say in Icelandic: Do you agree with the new law?",
     [
      "Ertu sammála nýju lögunum?"
     ]
    ],
    [
     "Say in Icelandic: You are not at all wrong. (engan veginn)",
     [
      "Þú hefur engan veginn rangt fyrir þér."
     ]
    ]
   ],
   "mistake": [
    "Ég hafði rangt fyrir sér.",
    "Ég hafði rangt fyrir mér.",
    "The pronoun matches the subject: ég … mér, þú … þér, and sér only with the third person."
   ]
  },
  "dialogue": {
   "title": "Með eða á móti?",
   "lines": [
    [
     "A",
     "Ertu með eða á móti frumvarpinu?",
     "Are you for or against the bill?"
    ],
    [
     "B",
     "Ég er á móti frumvarpinu. Ertu sammála?",
     "I am against the bill. Do you agree?"
    ],
    [
     "A",
     "Nei, ég er fylgjandi því. Það hefur marga kosti.",
     "No, I am in favour of it. It has many advantages."
    ],
    [
     "B",
     "Þú kannt að hafa rétt fyrir þér, en það hefur líka marga galla.",
     "You may be right, but it also has many drawbacks."
    ],
    [
     "A",
     "Auðvitað. Allt hefur kosti og galla.",
     "Of course. Everything has advantages and drawbacks."
    ],
    [
     "B",
     "Ég ætla að hugsa um það sem þú sagðir.",
     "I am going to think about what you said."
    ],
    [
     "A",
     "Þú getur alltaf skipt um skoðun!",
     "You can always change your mind!"
    ]
   ],
   "qs": [
    {
     "q": "Who is in favour of the bill?",
     "a": [
      "A",
      "speaker A"
     ]
    },
    {
     "q": "What does B say the bill also has?",
     "a": [
      "drawbacks",
      "many drawbacks"
     ]
    },
    {
     "q": "What does A say B can always do?",
     "a": [
      "change their mind",
      "change his mind",
      "change her mind"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ekki er allt gull sem glóir: proverbs and idioms",
  "goal": "Understand and use common proverbs and idioms, and recognise the older word order that proverbs keep.",
  "can": [
   "Read proverbs with sá … sem and a fronted word: Sá hlær best sem síðast hlær",
   "Use fara í taugarnar á, eiga efni á and koma á óvart with the right case",
   "Comment on a situation with a fitting proverb"
  ],
  "words": [
   [
    "glóir",
    "glows, glitters (from glóa)",
    "v"
   ],
   [
    "gull",
    "gold",
    "n"
   ],
   [
    "hálfnaður",
    "half finished",
    "adj"
   ],
   [
    "verk",
    "work, task, deed",
    "n"
   ],
   [
    "þögn",
    "silence",
    "n"
   ],
   [
    "samþykki",
    "consent",
    "n"
   ],
   [
    "hlæja",
    "to laugh",
    "v"
   ],
   [
    "gullin",
    "golden (feminine form)",
    "adj"
   ],
   [
    "stormur í vatnsglasi",
    "a storm in a teacup",
    "phrase"
   ],
   [
    "fara í taugarnar á",
    "to get on someone’s nerves (+ dative)",
    "phrase"
   ],
   [
    "eiga efni á",
    "to be able to afford (+ dative)",
    "phrase"
   ],
   [
    "koma á óvart",
    "to surprise, to come as a surprise",
    "phrase"
   ],
   [
    "gefa upp á bátinn",
    "to give up, to abandon",
    "phrase"
   ],
   [
    "ganga á bak",
    "to go back on (a promise)",
    "phrase"
   ],
   [
    "steinsnar",
    "a stone’s throw",
    "n"
   ],
   [
    "til einskis",
    "in vain, for nothing",
    "phrase"
   ],
   [
    "asi",
    "haste, rush",
    "n"
   ],
   [
    "í glerhýsum",
    "in glass houses",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The language of proverbs, and idioms with fixed cases",
   "summary": "Proverbs often front a word and split sá from its sem clause: Sá hlær best sem síðast hlær means “He who laughs last, laughs best.”",
   "body": [
    "Many proverbs use **sá … sem** (the one who). The main verb can come between the two halves: **Sá hlær best sem síðast hlær.** (He who laughs last, laughs best.) The plural is **þeir sem**: **Þeir sem búa í glerhýsum ættu ekki að kasta steinum.** (Those who live in glass houses should not throw stones.)",
    "Proverbs like to put the key word first, with the verb straight after it: **Betra er seint en aldrei.** (Better late than never.) **Hálfnað er verk þá hafið er.** (A task begun is half done.) Here **þá** means “when”, an old use which everyday Icelandic replaces with **þegar**.",
    "A negative can be fronted too: **Ekki er allt gull sem glóir.** (All that glitters is not gold.)",
    "Idioms fix both their words and their cases. The person annoyed and the thing afforded are dative: **Þessi gaur fer í taugarnar á mér.** (That guy gets on my nerves.) **Loksins eigum við efni á húsi.** (At last we can afford a house.) With **koma á óvart** the person surprised is dative: **Ég vil koma honum á óvart.** (I want to surprise him.)"
   ],
   "ex": [
    [
     "Sá hlær best sem síðast hlær.",
     "He who laughs last, laughs best."
    ],
    [
     "Hálfnað er verk þá hafið er.",
     "A task begun is half done."
    ],
    [
     "Ekki er allt gull sem glóir.",
     "All that glitters is not gold."
    ],
    [
     "Þögn er sama og samþykki.",
     "Silence gives consent."
    ],
    [
     "Þessi gaur fer í taugarnar á mér.",
     "That guy gets on my nerves."
    ],
    [
     "Loksins eigum við efni á húsi.",
     "At last we can afford a house."
    ]
   ],
   "drills": [
    [
     "Give the Icelandic proverb: All that glitters is not gold.",
     [
      "Ekki er allt gull sem glóir."
     ]
    ],
    [
     "Give the Icelandic proverb: He who laughs last, laughs best.",
     [
      "Sá hlær best sem síðast hlær."
     ]
    ],
    [
     "Give the Icelandic proverb: A task begun is half done.",
     [
      "Hálfnað er verk þá hafið er."
     ]
    ],
    [
     "Give the Icelandic proverb: Better late than never.",
     [
      "Betra er seint en aldrei."
     ]
    ],
    [
     "Say in Icelandic: At last we can afford a house. (begin with loksins)",
     [
      "Loksins eigum við efni á húsi."
     ]
    ],
    [
     "Say in Icelandic: I want to surprise him.",
     [
      "Ég vil koma honum á óvart."
     ]
    ]
   ],
   "mistake": [
    "Ég vil koma hann á óvart.",
    "Ég vil koma honum á óvart.",
    "In koma á óvart the person surprised is in the dative."
   ]
  },
  "dialogue": {
   "title": "Betra er seint en aldrei",
   "lines": [
    [
     "A",
     "Ég er loksins byrjuð að skrifa bókina mína.",
     "I have finally started writing my book. (a woman speaking)"
    ],
    [
     "B",
     "Það kemur á óvart! Hálfnað er verk þá hafið er.",
     "That’s a surprise! A task begun is half done."
    ],
    [
     "A",
     "Ég ætlaði að byrja fyrir tíu árum.",
     "I was going to start ten years ago."
    ],
    [
     "B",
     "Betra er seint en aldrei.",
     "Better late than never."
    ],
    [
     "A",
     "En bróðir minn segir að enginn vilji lesa hana. Hann fer í taugarnar á mér.",
     "But my brother says that nobody wants to read it. He gets on my nerves."
    ],
    [
     "B",
     "Ekki hlusta á hann. Sá hlær best sem síðast hlær.",
     "Don’t listen to him. He who laughs last, laughs best."
    ],
    [
     "A",
     "Það er satt. Ég ætla ekki að gefa bókina upp á bátinn.",
     "That is true. I am not going to give up the book."
    ]
   ],
   "qs": [
    {
     "q": "What has A finally begun?",
     "a": [
      "writing her book",
      "writing a book",
      "her book"
     ]
    },
    {
     "q": "When was she going to start?",
     "a": [
      "ten years ago",
      "10 years ago"
     ]
    },
    {
     "q": "Who gets on A’s nerves?",
     "a": [
      "her brother",
      "the brother"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Þriðjungur, fækka, lækka um helming: data and trends",
  "goal": "Describe shares, increases and decreases precisely, with the case that each verb and number word requires.",
  "can": [
   "Give shares: þriðjungur mannkyns, tveir þriðju, nærri fjórðungur",
   "Report change with fjölga and fækka + dative, aukast, hækka and lækka um",
   "Write a short factual description of figures"
  ],
  "words": [
   [
    "prósent",
    "per cent",
    "n"
   ],
   [
    "þriðjungur",
    "a third",
    "n"
   ],
   [
    "fjórðungur",
    "a quarter",
    "n"
   ],
   [
    "fimmtungur",
    "a fifth",
    "n"
   ],
   [
    "lækkað um helming",
    "reduced by half",
    "phrase"
   ],
   [
    "hlutfall",
    "proportion, ratio",
    "n"
   ],
   [
    "meirihluti",
    "majority",
    "n"
   ],
   [
    "fjöldi",
    "number, quantity",
    "n"
   ],
   [
    "íbúi",
    "inhabitant",
    "n"
   ],
   [
    "aukast",
    "to increase",
    "v"
   ],
   [
    "hækka",
    "to rise; to raise",
    "v"
   ],
   [
    "fækkaði",
    "decreased in number (from fækka, what decreases is dative)",
    "v"
   ],
   [
    "fjölgaði",
    "increased in number (from fjölga, what increases is dative)",
    "v"
   ],
   [
    "lækkun",
    "drop, reduction",
    "n"
   ],
   [
    "sala",
    "sale, sales",
    "n"
   ],
   [
    "tæplega",
    "just under, barely",
    "adv"
   ],
   [
    "undanfarið",
    "recently, of late",
    "adv"
   ],
   [
    "atvinnulausir",
    "unemployed (plural)",
    "adj"
   ],
   [
    "landbúnaður",
    "agriculture",
    "n"
   ]
  ],
  "grammar": {
   "title": "Shares, increases and decreases",
   "summary": "A change is measured with um + accusative: Verðið á þessari bók hefur verið lækkað um helming means “The price of this book has been reduced by half.”",
   "body": [
    "Fractions are nouns followed by a genitive, and the verb is singular with **þriðjungur**: **Meira en þriðjungur mannkyns býr nærri strönd.** (More than a third of humankind lives near a coast.)",
    "The size of a change is given with **um** and the accusative: **Verðið á þessari bók hefur verið lækkað um helming.** (The price of this book has been reduced by half.) As a noun phrase, the percentage stands before the noun in the genitive: **Fyrirtækið varð fyrir fimmtán prósenta lækkun í sölu.** (The company suffered a fifteen per cent drop in sales.)",
    "**Fækka** (become fewer) and **fjölga** (become more) have no nominative subject. What decreases or increases is in the dative: **Viðskiptavinum hans fækkaði eftir að nýja verslunarmiðstöðin hóf starfsemi.** (His customers dropped off after the new shopping centre opened.)",
    "**Aukast** (increase) has an ordinary subject, often **fjöldi** and a genitive. The corpus gives **Fjöldi japanskra nemenda á heimleið … hefur verið að aukast undanfarið** (The number of Japanese students returning home … has been increasing recently). For a forecast, use **gert er ráð fyrir að**: **Fjöldi látinna er ekki færri en 15 manns og gert er ráð fyrir að sú tala muni hækka.**"
   ],
   "ex": [
    [
     "Meira en þriðjungur mannkyns býr nærri strönd.",
     "More than a third of humankind lives near a coast."
    ],
    [
     "Verðið á þessari bók hefur verið lækkað um helming.",
     "The price of this book has been reduced by half."
    ],
    [
     "Fyrirtækið varð fyrir fimmtán prósenta lækkun í sölu.",
     "The company suffered a fifteen per cent drop in sales."
    ],
    [
     "Viðskiptavinum hans fækkaði eftir að nýja verslunarmiðstöðin hóf starfsemi.",
     "His customers dropped off after the new shopping centre opened."
    ],
    [
     "Meirihluti nefndarinnar kaus gegn frumvarpinu.",
     "The majority of the committee voted against the bill."
    ],
    [
     "Verðin hækka dag frá degi.",
     "Prices rise from day to day."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: The price of this book has been reduced by half.",
     [
      "Verðið á þessari bók hefur verið lækkað um helming."
     ]
    ],
    [
     "Say in Icelandic: More than a third of humankind lives near a coast.",
     [
      "Meira en þriðjungur mannkyns býr nærri strönd."
     ]
    ],
    [
     "Say in Icelandic: The company suffered a fifteen per cent drop in sales. (verða fyrir)",
     [
      "Fyrirtækið varð fyrir fimmtán prósenta lækkun í sölu."
     ]
    ],
    [
     "Say in Icelandic: Prices rise from day to day.",
     [
      "Verðin hækka dag frá degi."
     ]
    ],
    [
     "Say in Icelandic: The majority of the committee voted against the bill.",
     [
      "Meirihluti nefndarinnar kaus gegn frumvarpinu."
     ]
    ]
   ],
   "mistake": [
    "Viðskiptavinir hans fækkaði.",
    "Viðskiptavinum hans fækkaði.",
    "With fækka and fjölga, what decreases or increases is in the dative."
   ]
  },
  "dialogue": {
   "title": "Salan í ár",
   "lines": [
    [
     "A",
     "Hvernig gengur fyrirtækinu?",
     "How is the company doing?"
    ],
    [
     "B",
     "Því miður ekki vel. Við urðum fyrir fimmtán prósenta lækkun í sölu.",
     "Unfortunately not well. We suffered a fifteen per cent drop in sales."
    ],
    [
     "A",
     "Hver er ástæðan?",
     "What is the reason?"
    ],
    [
     "B",
     "Viðskiptavinum fækkaði eftir að nýja verslunarmiðstöðin hóf starfsemi.",
     "The number of customers fell after the new shopping centre opened."
    ],
    [
     "A",
     "Getið þið lækkað verðið?",
     "Can you lower the price?"
    ],
    [
     "B",
     "Já, verðið á mörgum bókum hefur þegar verið lækkað um helming.",
     "Yes, the price of many books has already been reduced by half."
    ],
    [
     "A",
     "Og hefur salan aukist?",
     "And have sales increased?"
    ],
    [
     "B",
     "Já, hún hefur verið að aukast undanfarið.",
     "Yes, they have been increasing recently."
    ]
   ],
   "qs": [
    {
     "q": "By how much did sales drop?",
     "a": [
      "fifteen per cent",
      "15 per cent",
      "15%"
     ]
    },
    {
     "q": "What made customers fewer?",
     "a": [
      "the new shopping centre",
      "a new shopping centre opened"
     ]
    },
    {
     "q": "By how much have many books been reduced?",
     "a": [
      "by half",
      "half"
     ]
    }
   ]
  },
  "text": {
   "title": "Atvinna í Venesúela (figures from an undated source text)",
   "kind": "Article",
   "paras": [
    [
     "Átján prósent Venesúelabúa eru atvinnulausir og flestir þeirra sem eru með atvinnu starfa í svarta hagkerfinu.",
     "Eighteen per cent of Venezuelans are unemployed, and most of those who have work are employed in the informal economy."
    ],
    [
     "Tveir þriðju íbúa Venezúela sem eru með atvinnu eru í þjónustugreinum, nærri fjórðungur er í iðnaði og um fimmtungur í landbúnaði.",
     "Two thirds of Venezuelans who work are in services, nearly a quarter are in industry and about a fifth in agriculture."
    ],
    [
     "Olíuiðnaðurinn er Venesúela afar mikilvægur, en landið er stór olíuútflytjandi þrátt fyrir að aðeins um eitt prósent landsmanna starfi í olíuiðnaðinum.",
     "The oil industry is very important to Venezuela, and the country is a large oil exporter even though only about one per cent of the population works in the oil industry."
    ]
   ],
   "qs": [
    {
     "q": "What share of Venezuelans is unemployed, according to the text?",
     "a": [
      "eighteen per cent",
      "18 per cent",
      "18%"
     ]
    },
    {
     "q": "In which sector do two thirds of working people work?",
     "a": [
      "services",
      "the service sector"
     ]
    },
    {
     "q": "About what share works in the oil industry?",
     "a": [
      "one per cent",
      "1 per cent",
      "1%"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (100–130 words) on a company’s year. State how sales changed, why customers became fewer or more, what the company did about its prices, and what is expected next.",
   "sub": "At least four figures or trends, um before the size of a change, the dative with fækka or fjölga, and one forecast with gert er ráð fyrir að.",
   "use": [
    "undanfarið",
    "lækkun",
    "lækkað um helming"
   ],
   "model": [
    "Síðasta ár var erfitt fyrir fyrirtækið, sem selur bækur og blöð. Fyrirtækið varð fyrir fimmtán prósenta lækkun í sölu. Viðskiptavinum fækkaði um þriðjung eftir að nýja verslunarmiðstöðin hóf starfsemi í mars. Auk þess sögðu margir að bækurnar væru of dýrar. Verðið á mörgum bókum hefur þess vegna verið lækkað um helming. Einnig var ákveðið að hafa verslunina opna á sunnudögum. Þetta virðist hafa hjálpað, því að fjöldi viðskiptavina hefur verið að aukast undanfarið. Í nóvember fjölgaði þeim um tíu prósent miðað við mánuðinn á undan. Starfsmönnum hefur hins vegar hvorki fjölgað né fækkað á árinu. Gert er ráð fyrir að salan muni aukast um fimm prósent á næsta ári. Verðið verður ekki hækkað aftur fyrr en næsta haust.",
    "It moves from figure to cause, response and forecast, with the dative viðskiptavinum after fækkaði. The company and its figures are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ég hafði ekki fyrr lokað hurðinni en …: shifting time in narrative",
  "goal": "Tell a story that moves back in time with the past perfect and links events tightly.",
  "can": [
   "Step back in time with hafði + supine",
   "Link two quick events with hafði ekki fyrr … en",
   "Use hafði verið að for a background that had lasted until then"
  ],
  "words": [
   [
    "kannast við",
    "to recognise, to be familiar with",
    "phrase"
   ],
   [
    "ekki fyrr",
    "no sooner",
    "phrase"
   ],
   [
    "banka",
    "to knock",
    "v"
   ],
   [
    "ímynda sér",
    "to imagine",
    "phrase"
   ],
   [
    "rölta",
    "to stroll",
    "v"
   ],
   [
    "hljóðlátur",
    "quiet",
    "adj"
   ],
   [
    "heimakær",
    "home-loving",
    "adj"
   ],
   [
    "persónuleiki",
    "personality",
    "n"
   ],
   [
    "eftir fáeina mánuði",
    "after a few months",
    "phrase"
   ],
   [
    "tilefni",
    "occasion",
    "n"
   ],
   [
    "geyma",
    "to keep, to save (for later)",
    "v"
   ],
   [
    "sérstakur",
    "special, particular",
    "adj"
   ],
   [
    "augnablik",
    "moment",
    "n"
   ],
   [
    "markaður",
    "market",
    "n"
   ],
   [
    "mörgum sinnum",
    "many times",
    "phrase"
   ],
   [
    "undir eins",
    "at once, immediately",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The past perfect and earlier events",
   "summary": "Hafði + supine steps back behind the story: Ég hafði aldrei séð hann áður means “I had never seen him before.”",
   "body": [
    "When a story is already in the past and you need to go further back, use **hafði** (plural **höfðu**) and the supine: **Ég hafði aldrei séð hann áður.** (I had never seen him before.)",
    "The past perfect often explains a past event: **Ég kannaðist undir eins við kennarann vegna þess að ég hafði hitt hann áður.** (I recognised the teacher at once, because I had met him before.) The recognition is the story; the meeting lies behind it.",
    "**Ekki fyrr … en** joins two events with no pause between them: **Ég hafði ekki fyrr lokað hurðinni en einhver tók að banka á hana.** (I had no sooner closed the door than somebody started knocking on it.)",
    "For something that had been going on up to that point, use **hafði verið að** and an infinitive. The corpus has **kampavínsflöskuna sem hún hafði verið að geyma fyrir sérstakt tilefni** (the bottle of champagne she had been saving for a special occasion).",
    "In reported questions and thoughts, **hafði** becomes the subjunctive **hefði**: **Hún spurði mig hvað hefði orðið af honum.** (She asked me what had become of him.)"
   ],
   "ex": [
    [
     "Ég hafði aldrei séð hann áður.",
     "I had never seen him before."
    ],
    [
     "Ég hafði ekki beðið lengi þegar vagninn kom.",
     "I had not waited long when the bus came."
    ],
    [
     "Ég kannaðist undir eins við kennarann vegna þess að ég hafði hitt hann áður.",
     "I recognised the teacher at once, because I had met him before."
    ],
    [
     "Ég hafði ekki fyrr lokað hurðinni en einhver tók að banka á hana.",
     "I had no sooner closed the door than somebody started knocking on it."
    ],
    [
     "Bill hafði alltaf verið hljóðlátur, heimakær maður en eftir fáeina mánuði í starfinu breyttist persónuleiki hans.",
     "Bill had always been a quiet, home-loving man, but after a few months in the job his personality changed."
    ],
    [
     "Hún spurði mig hvað hefði orðið af honum.",
     "She asked me what had become of him."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I had never seen him before.",
     [
      "Ég hafði aldrei séð hann áður."
     ]
    ],
    [
     "Say in Icelandic: I had not waited long when the bus came. (vagninn)",
     [
      "Ég hafði ekki beðið lengi þegar vagninn kom."
     ]
    ],
    [
     "Say in Icelandic: I had met him many times before.",
     [
      "Ég hafði hitt hann mörgum sinnum áður."
     ]
    ],
    [
     "Say in Icelandic: Tom hadn’t gone to the market.",
     [
      "Tom hafði ekki farið á markaðinn."
     ]
    ],
    [
     "Say in Icelandic: She asked me what had become of him.",
     [
      "Hún spurði mig hvað hefði orðið af honum."
     ]
    ],
    [
     "Say in Icelandic: I had no sooner closed the door than somebody started knocking on it. (taka að)",
     [
      "Ég hafði ekki fyrr lokað hurðinni en einhver tók að banka á hana."
     ]
    ]
   ],
   "mistake": [
    "Ég hafði aldrei sá hann áður.",
    "Ég hafði aldrei séð hann áður.",
    "After hafði comes the supine séð, not the past tense sá."
   ]
  },
  "dialogue": {
   "title": "Hvernig þekktir þú hann?",
   "lines": [
    [
     "A",
     "Ég sá herra Jones í skólanum í gær.",
     "I saw Mr Jones at the school yesterday."
    ],
    [
     "B",
     "Hvernig vissir þú að það var hann?",
     "How did you know that it was him?"
    ],
    [
     "A",
     "Ég kannaðist undir eins við hann vegna þess að ég hafði hitt hann áður.",
     "I recognised him at once, because I had met him before."
    ],
    [
     "B",
     "Hafði hann breyst?",
     "Had he changed?"
    ],
    [
     "A",
     "Já. Hann hafði alltaf verið hljóðlátur maður, en nú talaði hann mikið.",
     "Yes. He had always been a quiet man, but now he talked a lot."
    ],
    [
     "B",
     "Hvað sagði hann?",
     "What did he say?"
    ],
    [
     "A",
     "Hann spurði mig hvað hefði orðið af þér.",
     "He asked me what had become of you."
    ]
   ],
   "qs": [
    {
     "q": "Why did A recognise Mr Jones at once?",
     "a": [
      "they had met before",
      "A had met him before"
     ]
    },
    {
     "q": "What had Mr Jones always been like?",
     "a": [
      "quiet",
      "a quiet man"
     ]
    },
    {
     "q": "What did Mr Jones ask about?",
     "a": [
      "what had become of B",
      "B"
     ]
    }
   ]
  },
  "text": {
   "title": "Gamall vinur",
   "kind": "Story",
   "paras": [
    [
     "Ég hafði ekki beðið lengi þegar vagninn kom. Ég var þreyttur því ég hafði ekki sofið vel.",
     "I had not waited long when the bus came. I was tired because I had not slept well."
    ],
    [
     "Í vagninum sat gamall maður. Ég kannaðist undir eins við hann vegna þess að ég hafði hitt hann mörgum sinnum áður.",
     "An old man was sitting in the bus. I recognised him at once, because I had met him many times before."
    ],
    [
     "Hann hafði verið kennarinn minn fyrir tuttugu árum. Eitt augnablik hélt ég að hann hefði ekki séð mig, en þá brosti hann og sagði: „Þú kemur of seint í skólann.“",
     "He had been my teacher twenty years before. For a moment I thought he had not seen me, but then he smiled and said: “You’re late for school.”"
    ]
   ],
   "qs": [
    {
     "q": "Why was the narrator tired?",
     "a": [
      "he had not slept well",
      "he slept badly"
     ]
    },
    {
     "q": "Who was the old man?",
     "a": [
      "his teacher",
      "his former teacher",
      "a teacher"
     ]
    },
    {
     "q": "What did the narrator think for a moment?",
     "a": [
      "that the man had not seen him",
      "the old man had not seen him"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Rannsóknir benda til þess að …: reporting research",
  "goal": "Report findings, theories and expectations in an academic style, matching the verb to the strength of the claim.",
  "can": [
   "Report a finding with leiða í ljós and sýna fram á",
   "Report weaker evidence with benda til þess að + subjunctive",
   "State what is assumed with gera ráð fyrir and telja að"
  ],
  "words": [
   [
    "rannsókn",
    "research, study, investigation",
    "n"
   ],
   [
    "vísindamaður",
    "scientist",
    "n"
   ],
   [
    "niðurstaða",
    "result, conclusion",
    "n"
   ],
   [
    "kenning",
    "theory",
    "n"
   ],
   [
    "benda til",
    "to point to, to suggest (+ genitive)",
    "phrase"
   ],
   [
    "leitt í ljós",
    "brought to light, shown",
    "phrase"
   ],
   [
    "sýna fram á",
    "to demonstrate, to show",
    "phrase"
   ],
   [
    "gera ráð fyrir",
    "to assume, to expect (+ dative)",
    "phrase"
   ],
   [
    "komast að þeirri niðurstöðu",
    "to come to the conclusion",
    "phrase"
   ],
   [
    "hafa áhrif á",
    "to affect, to influence",
    "phrase"
   ],
   [
    "telja",
    "to consider, to believe",
    "v"
   ],
   [
    "halda því fram",
    "to claim, to maintain",
    "phrase"
   ],
   [
    "hugtak",
    "concept, term",
    "n"
   ],
   [
    "skýrsla",
    "report",
    "n"
   ],
   [
    "sjúkdómur",
    "disease",
    "n"
   ],
   [
    "aðferð",
    "method",
    "n"
   ],
   [
    "hegðun",
    "behaviour",
    "n"
   ]
  ],
  "grammar": {
   "title": "Findings, evidence and assumptions",
   "summary": "Benda til þess að introduces what evidence suggests: Hreimurinn hans bendir til að hann sé útlendingur means “His accent suggests that he is a foreigner.”",
   "body": [
    "For a firm result use **leiða í ljós** (bring to light), with an ordinary indicative verb after **að**: **Rannsóknir hafa leitt í ljós að konur eru tvisvar sinnum líklegri til að fá MS en karlar.** (Research has found that women are twice as likely to get MS as men.) **Sýna fram á** works in the same way.",
    "For weaker evidence use **benda til þess að** and the subjunctive: **Þessar kenningar benda til þess að fólk hafi ákveðnar þarfir** (These theories suggest that people have certain needs). In **Hreimurinn hans bendir til að hann sé útlendingur**, **sé** is the subjunctive of **er**.",
    "**Telja að** (believe) also takes the subjunctive: **Sumir vísindamenn telja að Triceratops hafi étið köngulpálma** (Some scientists think that Triceratops ate cycads). The writer reports the view without vouching for it.",
    "For assumptions use **gera ráð fyrir**: **Ég geri ráð fyrir því að þið þekkið hvort annað.** (I assume that you know each other.) The passive **gert er ráð fyrir að** leaves the person out and sounds neutral.",
    "A conclusion is reached with **komast að þeirri niðurstöðu að**: **Vísindamennirnir komust að þeirri niðurstöðu að hulduefnið hafði áhrif á annað hulduefni á sama máta og venjulegt efni.**"
   ],
   "ex": [
    [
     "Rannsóknir hafa leitt í ljós að konur eru tvisvar sinnum líklegri til að fá MS en karlar.",
     "Research has found that women are twice as likely to get MS as men."
    ],
    [
     "Hreimurinn hans bendir til að hann sé útlendingur.",
     "His accent suggests that he is a foreigner."
    ],
    [
     "Ég geri ráð fyrir því að þið þekkið hvort annað.",
     "I assume that you know each other."
    ],
    [
     "Vísindamenn segja að sprengingin af völdum árekstursins hafi verið gríðarmikil.",
     "Scientists say that the explosion caused by the collision was massive."
    ],
    [
     "Vísindamennirnir komust að þeirri niðurstöðu að hulduefnið hafði áhrif á annað hulduefni á sama máta og venjulegt efni.",
     "The scientists came to the conclusion that the dark matter affected other dark matter in the same way as ordinary matter."
    ],
    [
     "Ekkert bendir hins vegar til þess að slíkt hafi valdið skemmdum á skutlunni.",
     "However, nothing suggests that this caused damage to the shuttle."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: His accent suggests that he is a foreigner. (benda til að)",
     [
      "Hreimurinn hans bendir til að hann sé útlendingur.",
      "Hreimurinn hans bendir til þess að hann sé útlendingur."
     ]
    ],
    [
     "Say in Icelandic: I assume that you know each other. (gera ráð fyrir því að, þið)",
     [
      "Ég geri ráð fyrir því að þið þekkið hvort annað."
     ]
    ],
    [
     "Say in Icelandic: What led you to this conclusion?",
     [
      "Hvað leiddi þig að þessari niðurstöðu?"
     ]
    ],
    [
     "Say in Icelandic: This is all that is known so far.",
     [
      "Þetta er allt sem er vitað hingað til."
     ]
    ],
    [
     "Say in Icelandic: We must look into the matter at once. (rannsaka)",
     [
      "Við verðum að rannsaka málið undir eins."
     ]
    ]
   ],
   "mistake": [
    "Hreimurinn hans bendir til að hann er útlendingur.",
    "Hreimurinn hans bendir til að hann sé útlendingur.",
    "After benda til (þess) að the claim is in the subjunctive: sé, not er."
   ]
  },
  "dialogue": {
   "title": "Hvað segja vísindamennirnir?",
   "lines": [
    [
     "A",
     "Hvað segja rannsóknir um sjúkdóminn?",
     "What do studies say about the disease?"
    ],
    [
     "B",
     "Þær benda til þess að hann sé ekki hættulegur.",
     "They suggest that it is not dangerous."
    ],
    [
     "A",
     "Hefur verið sýnt fram á það?",
     "Has that been demonstrated?"
    ],
    [
     "B",
     "Nei, ekki enn. Sumir vísindamenn telja að hann hafi áhrif á hegðun.",
     "No, not yet. Some scientists believe that it affects behaviour."
    ],
    [
     "A",
     "Hvað leiddi þá að þeirri niðurstöðu?",
     "What led them to that conclusion?"
    ],
    [
     "B",
     "Það er ekki vitað. Það kemur ekki fram í skýrslunni.",
     "It is not known. It does not appear in the report."
    ],
    [
     "A",
     "Þá er þetta bara kenning.",
     "Then this is just a theory."
    ]
   ],
   "qs": [
    {
     "q": "What do studies suggest about the disease?",
     "a": [
      "it is not dangerous",
      "that it is not dangerous"
     ]
    },
    {
     "q": "What do some scientists believe it affects?",
     "a": [
      "behaviour",
      "behavior"
     ]
    },
    {
     "q": "What does A call the claim at the end?",
     "a": [
      "just a theory",
      "a theory"
     ]
    }
   ]
  },
  "text": {
   "title": "Rannsóknir og vísindi",
   "kind": "Article",
   "paras": [
    [
     "Rannsóknir hafa leitt í ljós að konur eru tvisvar sinnum líklegri til að fá MS en karlar. MS er sjúkdómur sem hefur áhrif á miðtaugakerfið sem samanstendur af heilanum, mænunni og sjóntauginni.",
     "Research has found that women are twice as likely to get MS as men. MS is a disease that affects the central nervous system, which consists of the brain, the spinal cord and the optic nerve."
    ],
    [
     "Sumar rannsóknir benda til þess að sjúkdómurinn verði að verða minna banvænn áður en hann getur skapað heimsfaraldur, sagði hann.",
     "Some studies suggest that the disease must become less lethal before it can cause a global epidemic, he said. (about another disease)"
    ],
    [
     "Meginmarkmið vísindanna er að átta sig á því hvernig heimurinn virkar með vísindalegri nálgun. Þessi aðferð stýrir í raun flestum vísindarannsóknum.",
     "The main goal of science is to figure out how the world works through a scientific approach. This method in fact guides most scientific research."
    ]
   ],
   "qs": [
    {
     "q": "Who is more likely to get MS, according to the text?",
     "a": [
      "women",
      "females"
     ]
    },
    {
     "q": "What must a disease become before it can cause a global epidemic, according to some studies?",
     "a": [
      "less lethal",
      "less deadly"
     ]
    },
    {
     "q": "What is the main goal of science?",
     "a": [
      "to figure out how the world works",
      "to understand how the world works"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Nema, án þess að, sama hve: complex subordination",
  "goal": "Build long, precise sentences with conditions, exceptions, proportions and “no matter how”.",
  "can": [
   "State an exception with nema + subjunctive and a condition with svo lengi sem",
   "Say without doing and instead of doing with án þess að and í stað þess að",
   "Express proportion and “no matter” with því … því, eftir því sem, sama hve and hvert sem"
  ],
  "words": [
   [
    "nema",
    "unless; except",
    "conj"
   ],
   [
    "án þess að",
    "without (doing something)",
    "phrase"
   ],
   [
    "í stað þess að",
    "instead of (doing something)",
    "phrase"
   ],
   [
    "svo lengi sem",
    "as long as",
    "conj"
   ],
   [
    "eftir því sem",
    "as, in step with",
    "conj"
   ],
   [
    "sama hve",
    "no matter how",
    "phrase"
   ],
   [
    "hvað sem",
    "whatever",
    "pron"
   ],
   [
    "hver sem er",
    "anyone",
    "phrase"
   ],
   [
    "hvert sem",
    "wherever (to)",
    "conj"
   ],
   [
    "hvort sem",
    "whether (… or)",
    "conj"
   ],
   [
    "leggja hart að sér",
    "to work hard, to exert oneself",
    "phrase"
   ],
   [
    "undirbúa",
    "to prepare",
    "v"
   ],
   [
    "áhugaverð",
    "interesting (feminine form)",
    "adj"
   ],
   [
    "láta",
    "to let, to make (someone do)",
    "v"
   ],
   [
    "drengilega",
    "fairly, honourably",
    "adv"
   ],
   [
    "nokkuð",
    "anything; rather",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Exceptions, conditions, proportion and concession in long sentences",
   "summary": "Nema is followed by the subjunctive when it means “unless”: Það gerist ekkert nema þú látir það gerast means “Nothing happens unless you make it happen.”",
   "body": [
    "**Nema** (unless) takes the subjunctive: **Það gerist ekkert nema þú látir það gerast.** (Nothing happens unless you make it happen.) Before a noun it means “except” and the noun keeps its case: **Ég stenst allt nema freistingu.** (I can resist everything except temptation.)",
    "**Svo lengi sem** (as long as) has the ordinary indicative: **Hver sem er getur gert það svo lengi sem hann reynir.** (Anyone can do it as long as they try.)",
    "**Án þess að** and **í stað þess að** are followed by an infinitive when the subject is the same: **Nemandinn fór án þess að segja nokkuð.** (The student left without saying anything.) **John lá í rúminu allan daginn í stað þess að fara í vinnuna.** (John lay in bed all day instead of going to work.)",
    "**Sama hve** opens a clause of “no matter how”. The whole clause counts as the first element, so the main verb follows at once: **Sama hve hart hann leggur að sér mun hann ekki geta náð prófunum.** **Hvert sem** and **hvað sem** build similar clauses: **Hundurinn fylgdi honum hvert sem hann fór.**",
    "Two things that change together are linked with **því** and a comparative in each half: **Því meiri ostur, því fleiri holur.** (The more cheese, the more holes.) With a full clause use **eftir því sem**: **Eftir því sem Sadako varð veikari hugsaði hún meira um dauðann.**"
   ],
   "ex": [
    [
     "Það gerist ekkert nema þú látir það gerast.",
     "Nothing happens unless you make it happen."
    ],
    [
     "Hver sem er getur gert það svo lengi sem hann reynir.",
     "Anyone can do it as long as they try."
    ],
    [
     "Nemandinn fór án þess að segja nokkuð.",
     "The student left without saying anything."
    ],
    [
     "John lá í rúminu allan daginn í stað þess að fara í vinnuna.",
     "John lay in bed all day instead of going to work."
    ],
    [
     "Sama hve hart hann leggur að sér mun hann ekki geta náð prófunum.",
     "No matter how hard he works, he will not be able to pass the exams."
    ],
    [
     "Eftir því sem Sadako varð veikari hugsaði hún meira um dauðann.",
     "As Sadako grew weaker, she thought more about death."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: Nothing happens unless you make it happen. (Begin with það.)",
     [
      "Það gerist ekkert nema þú látir það gerast.",
      "Það gerist ekkert nema maður láti það gerast."
     ]
    ],
    [
     "Say in Icelandic: The student left without saying anything. (nokkuð)",
     [
      "Nemandinn fór án þess að segja nokkuð."
     ]
    ],
    [
     "Say in Icelandic: The dog followed him wherever he went.",
     [
      "Hundurinn fylgdi honum hvert sem hann fór."
     ]
    ],
    [
     "Say in Icelandic: Any book will do as long as it is interesting. (duga)",
     [
      "Hvaða bók dugar svo lengi sem hún er áhugaverð."
     ]
    ],
    [
     "Say in Icelandic: John lay in bed all day instead of going to work.",
     [
      "John lá í rúminu allan daginn í stað þess að fara í vinnuna."
     ]
    ],
    [
     "Say in Icelandic: I can resist everything except temptation.",
     [
      "Ég stenst allt nema freistingu."
     ]
    ]
   ],
   "mistake": [
    "Það gerist ekkert nema þú lætur það gerast.",
    "Það gerist ekkert nema þú látir það gerast.",
    "Nema meaning “unless” takes the subjunctive látir, not the indicative lætur."
   ]
  },
  "dialogue": {
   "title": "Prófið á morgun",
   "lines": [
    [
     "A",
     "Ætlar þú að taka prófið án þess að undirbúa þig?",
     "Are you going to take the exam without preparing?"
    ],
    [
     "B",
     "Já. Sama hve mikið ég les, ég man ekki neitt.",
     "Yes. No matter how much I read, I remember nothing."
    ],
    [
     "A",
     "Það gerist ekkert nema þú látir það gerast.",
     "Nothing happens unless you make it happen."
    ],
    [
     "B",
     "Hvað ætti ég að gera?",
     "What should I do?"
    ],
    [
     "A",
     "Lestu bókina í stað þess að horfa á sjónvarpið.",
     "Read the book instead of watching television."
    ],
    [
     "B",
     "En bókin er ekki áhugaverð.",
     "But the book is not interesting."
    ],
    [
     "A",
     "Hver sem er getur gert það svo lengi sem hann reynir.",
     "Anyone can do it as long as they try."
    ]
   ],
   "qs": [
    {
     "q": "What is B about to do without preparing?",
     "a": [
      "take an exam",
      "the exam",
      "take the exam"
     ]
    },
    {
     "q": "What should B do instead of watching television?",
     "a": [
      "read the book",
      "read"
     ]
    },
    {
     "q": "What is B’s complaint about the book?",
     "a": [
      "it is not interesting",
      "it is boring"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Hvorki … né, slíkt, með öðrum orðum: cohesion",
  "goal": "Tie sentences and paragraphs together by pairing, referring back, exemplifying and rephrasing.",
  "can": [
   "Pair ideas with hvorki … né, annað hvort … eða and hvort tveggja … og",
   "Refer back to a whole idea with slíkt",
   "Rephrase and specify with með öðrum orðum, það er að segja, þar á meðal and þar af"
  ],
  "words": [
   [
    "hvorki",
    "neither (… nor)",
    "conj"
   ],
   [
    "né",
    "nor",
    "conj"
   ],
   [
    "annað hvort",
    "either (… or)",
    "conj"
   ],
   [
    "hvort tveggja",
    "both",
    "pron"
   ],
   [
    "slíkur",
    "such",
    "adj"
   ],
   [
    "með öðrum orðum",
    "in other words",
    "phrase"
   ],
   [
    "það er að segja",
    "that is to say",
    "phrase"
   ],
   [
    "þar á meðal",
    "including, among them",
    "phrase"
   ],
   [
    "þar af",
    "of which, of them",
    "phrase"
   ],
   [
    "heldur einnig",
    "but also (formal)",
    "phrase"
   ],
   [
    "á hinn bóginn",
    "on the other hand",
    "phrase"
   ],
   [
    "eftirfarandi",
    "the following",
    "adj"
   ],
   [
    "innanlands",
    "within the country, at home",
    "adv"
   ],
   [
    "erlendis",
    "abroad",
    "adv"
   ],
   [
    "aðstæður",
    "circumstances, conditions",
    "n"
   ],
   [
    "á almannafæri",
    "in public",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Pairing, referring back and rephrasing",
   "summary": "Hvorki … né joins two negatives: Ég hitti hvorki hann né bróður hans means “I met neither him nor his brother.”",
   "body": [
    "**Hvorki … né** already contains the negative, so there is no **ekki**: **Ég hitti hvorki hann né bróður hans.** (I met neither him nor his brother.) **Annað hvort … eða** offers two choices: **Dyr verða að vera annað hvort opnar eða lokaðar.** (A door must be either open or shut.)",
    "**Hvort tveggja … og** joins two positives in formal style: **Vísindamaðurinn er frægur hvort tveggja innanlands og erlendis.** (The scientist is famous both at home and abroad.) The formal **ekki bara … heldur einnig** adds the second point as the weightier one.",
    "**Slíkt** refers back to a whole idea, so you need not repeat it: **Þú ættir ekki að segja slíkt á almannafæri.** (You ought not to say such things in public.) With a noun it agrees like an adjective: **við slíkar aðstæður** (in such circumstances), as in **Það er erfitt að halda ró sinni við slíkar aðstæður.**",
    "To give members of a group, use **þar á meðal**: **Níu reikistjörnur, þar á meðal jörðin, snúast um sólina.** To give a share, use **þar af**; the corpus has **yfir 5.000 mismunandi tungumál, þar af meira en tuttugu** (over 5,000 different languages, of which more than twenty).",
    "To rephrase, use **með öðrum orðum** (in other words) or **það er að segja** (that is to say). One corpus sentence opens with it: **Það er að segja, þau áttu nokkur hundruð pund** (That is to say, they had a few hundred pounds)."
   ],
   "ex": [
    [
     "Ég hitti hvorki hann né bróður hans.",
     "I met neither him nor his brother."
    ],
    [
     "Dyr verða að vera annað hvort opnar eða lokaðar.",
     "A door must be either open or shut."
    ],
    [
     "Vísindamaðurinn er frægur hvort tveggja innanlands og erlendis.",
     "The scientist is famous both at home and abroad."
    ],
    [
     "Þú ættir ekki að segja slíkt á almannafæri.",
     "You ought not to say such things in public."
    ],
    [
     "Það er erfitt að halda ró sinni við slíkar aðstæður.",
     "It is hard to stay calm in such circumstances."
    ],
    [
     "Ástæðurnar eru eftirfarandi.",
     "The reasons are as follows."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I met neither him nor his brother.",
     [
      "Ég hitti hvorki hann né bróður hans."
     ]
    ],
    [
     "Say in Icelandic: A door must be either open or shut. (dyr, plural)",
     [
      "Dyr verða að vera annað hvort opnar eða lokaðar."
     ]
    ],
    [
     "Say in Icelandic: You ought not to say such things in public. (slíkt)",
     [
      "Þú ættir ekki að segja slíkt á almannafæri."
     ]
    ],
    [
     "Say in Icelandic: The scientist is famous both at home and abroad. (hvort tveggja)",
     [
      "Vísindamaðurinn er frægur hvort tveggja innanlands og erlendis."
     ]
    ],
    [
     "Say in Icelandic: The reasons are as follows.",
     [
      "Ástæðurnar eru eftirfarandi."
     ]
    ],
    [
     "Say in Icelandic: I don’t believe that such things exist. (slíkir hlutir, trúa)",
     [
      "Ég trúi því ekki að slíkir hlutir séu til."
     ]
    ]
   ],
   "mistake": [
    "Ég hitti ekki hvorki hann né bróður hans.",
    "Ég hitti hvorki hann né bróður hans.",
    "Hvorki is already negative, so ekki is left out."
   ]
  },
  "dialogue": {
   "title": "Frægur vísindamaður",
   "lines": [
    [
     "A",
     "Hefur þú hitt herra Jones eða bróður hans?",
     "Have you met Mr Jones or his brother?"
    ],
    [
     "B",
     "Nei, ég hef hvorki hitt hann né bróður hans.",
     "No, I have met neither him nor his brother."
    ],
    [
     "A",
     "Hann er vísindamaður og er frægur hvort tveggja innanlands og erlendis.",
     "He is a scientist and is famous both at home and abroad."
    ],
    [
     "B",
     "Ég veit það. En hann sagði að allir aðrir væru flón.",
     "I know that. But he said that everyone else was a fool. (literally: all others were fools)"
    ],
    [
     "A",
     "Hann ætti ekki að segja slíkt á almannafæri.",
     "He ought not to say such things in public."
    ],
    [
     "B",
     "Með öðrum orðum, þú ert mér sammála.",
     "In other words, you agree with me."
    ],
    [
     "A",
     "Já, það er að segja, ég er sammála þér um þetta mál.",
     "Yes, that is to say, I agree with you on this matter."
    ]
   ],
   "qs": [
    {
     "q": "Has B met the scientist’s brother?",
     "a": [
      "no",
      "no, neither of them"
     ]
    },
    {
     "q": "Where is the scientist famous?",
     "a": [
      "at home and abroad",
      "both at home and abroad"
     ]
    },
    {
     "q": "What does A say he should not do?",
     "a": [
      "say such things in public",
      "say that in public"
     ]
    }
   ]
  },
  "text": {
   "title": "Tungumál heimsins",
   "kind": "Article",
   "paras": [
    [
     "Í heiminum finnast yfir 5.000 mismunandi tungumál, þar af meira en tuttugu sem töluð eru af 50 milljón manns eða meira.",
     "There are over 5,000 different languages in the world, of which more than twenty are spoken by 50 million people or more."
    ],
    [
     "Mörg heimsins hér um bil sjö þúsund tungumála eru töluð af einungis örfáum manneskjum og eru í útrýmingarhættu.",
     "Many of the world’s roughly seven thousand languages are spoken by only a handful of people and are in danger of extinction."
    ],
    [
     "Með öðrum orðum eru sum tungumál töluð af mörgum milljónum, en önnur af mjög fáum. Tölurnar í þessum texta eru hvorki nákvæmar né þær sömu: önnur er yfir fimm þúsund en hin um sjö þúsund.",
     "In other words, some languages are spoken by many millions, but others by very few. The figures in this text are neither exact nor the same: one is over five thousand, the other about seven thousand."
    ]
   ],
   "qs": [
    {
     "q": "How many languages have 50 million speakers or more, according to the text?",
     "a": [
      "more than twenty",
      "over twenty"
     ]
    },
    {
     "q": "What danger do many languages face?",
     "a": [
      "extinction",
      "dying out"
     ]
    },
    {
     "q": "Are the two totals in the text the same?",
     "a": [
      "no",
      "no, they differ"
     ]
    }
   ]
  }
 }
]);
