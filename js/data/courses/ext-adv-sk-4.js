import { advBlock } from './_adv.js';

// Slovak B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SK_4 = advBlock('sk', 42, [
 {
  "level": "A1",
  "title": "Aký? Aká? Aké? Describing people and things",
  "goal": "You can describe your family, your home and everyday things with adjectives that match the noun.",
  "can": [
   "Say Dom je nový, Kniha je nová, Auto je nové",
   "Describe things in the plural: Jej oči sú modré",
   "Ask Aký je? Aká je? Aké je?"
  ],
  "words": [
   [
    "rodina",
    "family",
    "n"
   ],
   [
    "záhrada",
    "garden",
    "n"
   ],
   [
    "strom",
    "tree",
    "n"
   ],
   [
    "vlasy",
    "hair (plural in Slovak)",
    "n"
   ],
   [
    "oči",
    "eyes",
    "n"
   ],
   [
    "nový",
    "new",
    "adj"
   ],
   [
    "starý",
    "old",
    "adj"
   ],
   [
    "veľký",
    "big, large",
    "adj"
   ],
   [
    "malý",
    "small",
    "adj"
   ],
   [
    "mladý",
    "young",
    "adj"
   ],
   [
    "vysoký",
    "tall, high",
    "adj"
   ],
   [
    "pekný",
    "nice, pretty",
    "adj"
   ],
   [
    "modrý",
    "blue",
    "adj"
   ],
   [
    "biely",
    "white",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Adjectives: nový, nová, nové",
   "summary": "An adjective takes the gender of its noun: Dom je nový (The house is new), Moja kniha je nová (My book is new).",
   "body": [
    "The dictionary form ends in **-ý** and goes with masculine nouns: **Dom je nový.** With feminine nouns the ending is **-á**: **Moja kniha je nová.** With neuter nouns it is **-é**: **Jazero je modré** (The lake is blue).",
    "The endings are the same before the noun and after **je**: **veľký strom** (a big tree), **Strom je zelený** (The tree is green).",
    "Slovak usually avoids two long syllables in a row. After a long syllable the ending is short, so it is **Mačka je biela** and **Táto záhrada je krásna**, with **-a** and not -á.",
    "In the plural, things and animals take **-é** (short **-e** after a long syllable): **Jej oči sú modré.** Groups with men in them take **-í**: **Všetci naši susedia sú veľmi milí** (All our neighbours are very nice).",
    "To ask what something is like, use **aký**, **aká** or **aké**: **Aký bol výlet?** (How was the trip?)"
   ],
   "ex": [
    [
     "Dom je nový.",
     "The house is new."
    ],
    [
     "Moja kniha je nová.",
     "My book is new."
    ],
    [
     "Jazero je modré.",
     "The lake is blue."
    ],
    [
     "Mačka je biela.",
     "The cat is white."
    ],
    [
     "Jej oči sú modré.",
     "Her eyes are blue."
    ],
    [
     "Všetci naši susedia sú veľmi milí.",
     "All our neighbours are very nice."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: The house is small.",
     [
      "Dom je malý."
     ]
    ],
    [
     "Say in Slovak: The woman is young.",
     [
      "Žena je mladá."
     ]
    ],
    [
     "Say in Slovak: The books are small.",
     [
      "Knihy sú malé."
     ]
    ],
    [
     "Say in Slovak: The tree is green.",
     [
      "Strom je zelený."
     ]
    ],
    [
     "Say in Slovak: Her hair is long.",
     [
      "Jej vlasy sú dlhé."
     ]
    ],
    [
     "Say in Slovak: This garden is beautiful. (use krásny)",
     [
      "Táto záhrada je krásna.",
      "Tá záhrada je krásna."
     ]
    ]
   ],
   "mistake": [
    "Táto záhrada je krásná.",
    "Táto záhrada je krásna.",
    "The syllable krás- is long, so the ending after it must be short: krásna."
   ]
  },
  "dialogue": {
   "title": "Fotografia",
   "lines": [
    [
     "A",
     "Kto je to?",
     "Who is it?"
    ],
    [
     "B",
     "To je moja sestra.",
     "This is my sister."
    ],
    [
     "A",
     "Je veľmi pekná. Koľko má rokov?",
     "She is very pretty. How old is she?"
    ],
    [
     "B",
     "Má dvadsať rokov.",
     "She is twenty."
    ],
    [
     "A",
     "A kto je ten vysoký muž?",
     "And who is the tall man?"
    ],
    [
     "B",
     "To je môj otec.",
     "This is my father."
    ],
    [
     "A",
     "Je to váš dom?",
     "Is it your house?"
    ],
    [
     "B",
     "Áno. Dom je starý, ale záhrada je krásna.",
     "Yes. The house is old, but the garden is beautiful."
    ]
   ],
   "qs": [
    {
     "q": "Who is the tall man?",
     "a": [
      "B’s father",
      "her father",
      "his father",
      "the father"
     ]
    },
    {
     "q": "What is the house like?",
     "a": [
      "old",
      "it is old"
     ]
    }
   ]
  },
  "text": {
   "title": "Moja rodina",
   "kind": "Article",
   "paras": [
    [
     "Moja rodina je veľká. Mám jednu sestru a troch bratov. Sestra je ešte malá, ale bratia sú už veľkí.",
     "My family is large. I have one sister and three brothers. My sister is still little, but my brothers are already big."
    ],
    [
     "Náš dom je starý, ale pekný. Za domom je záhrada. V záhrade je vysoký strom a sú tam pekné kvety.",
     "Our house is old but nice. Behind the house there is a garden. In the garden there is a tall tree and there are pretty flowers."
    ],
    [
     "Máme aj psa a mačku. Pes je čierny a mačka je biela. Mačka má zelené oči a veľmi rada spí na mojej posteli.",
     "We also have a dog and a cat. The dog is black and the cat is white. The cat has green eyes and loves sleeping on my bed."
    ]
   ],
   "qs": [
    {
     "q": "How many brothers does the writer have?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "What colour is the cat?",
     "a": [
      "white"
     ]
    },
    {
     "q": "Where is the garden?",
     "a": [
      "behind the house"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your family and your home. Say what the people, the house and one animal look like.",
   "sub": "Adjectives in the right gender (-ý, -á, -é) and at least one plural (vlasy, oči).",
   "use": [
    "vysoký",
    "vlasy",
    "záhrada"
   ],
   "model": [
    "Volám sa Mária a mám malú rodinu. Môj otec je vysoký a moja mama má dlhé vlasy. Môj brat Peter je ešte mladý, má iba desať rokov. Náš dom je starý a za domom je pekná záhrada. V záhrade máme psa. Je malý a biely a má veľké oči.",
    "Moves from the people to the house and then to the dog, and every adjective agrees with its noun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Dva, dve, dvaja: counting people and things",
  "goal": "You can count people and things and say how many there are.",
  "can": [
   "Choose dva, dve or dvaja",
   "Use the genitive plural from five up: desať vajec",
   "Say je / bolo after päť, veľa and niekoľko"
  ],
  "words": [
   [
    "chlapec",
    "boy",
    "n"
   ],
   [
    "dievča",
    "girl",
    "n"
   ],
   [
    "muž",
    "man",
    "n"
   ],
   [
    "hosť",
    "guest",
    "n"
   ],
   [
    "fľaša",
    "bottle",
    "n"
   ],
   [
    "mlieko",
    "milk",
    "n"
   ],
   [
    "vajce",
    "egg",
    "n"
   ],
   [
    "jablko",
    "apple",
    "n"
   ],
   [
    "hruška",
    "pear",
    "n"
   ],
   [
    "tanier",
    "plate",
    "n"
   ],
   [
    "pohár",
    "glass",
    "n"
   ],
   [
    "obraz",
    "painting, picture",
    "n"
   ],
   [
    "veľa",
    "a lot of, many, much",
    "adv"
   ],
   [
    "niekoľko",
    "several, a few",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Numbers with nouns",
   "summary": "Two, three and four take the plural; from five up the noun is in the genitive plural: Kúpil som desať vajec (I bought ten eggs).",
   "body": [
    "**Dva** goes with masculine things, **dve** with feminine and neuter nouns: **Na stole sú dva taniere** (two plates), **Máme dve dcéry** (two daughters), **Izba má dve okná** (two windows). After 2, 3 and 4 the verb is plural: **sú**.",
    "For men and for groups with men in them, use **dvaja**, **traja**, **štyria**: **traja chlapci** (three boys). As the object of the verb they become **dvoch**, **troch**, **štyroch**: **Mám troch bratov.**",
    "From five up, the noun goes into the genitive plural: **Kúpil som desať vajec.** The same happens after **koľko**, **veľa** and **niekoľko**: **Koľko máte bratov?**",
    "With these genitives the verb is singular, **je** or **bolo**: **Na stene je veľa obrazov** (There are many paintings on the wall).",
    "What is in the bottle stands in the genitive too: **dve fľaše mlieka** (two bottles of milk)."
   ],
   "ex": [
    [
     "Izba má dve okná.",
     "The room has two windows."
    ],
    [
     "Na stole sú dva taniere.",
     "There are two plates on the table."
    ],
    [
     "Mám troch bratov.",
     "I have three brothers."
    ],
    [
     "V knižnici je deväť dievčat a traja chlapci.",
     "There are nine girls and three boys in the library."
    ],
    [
     "Kúpil som dve fľaše mlieka.",
     "I bought two bottles of milk."
    ],
    [
     "Na stene je veľa obrazov.",
     "There are many paintings on the wall."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: There are two plates on the table.",
     [
      "Na stole sú dva taniere.",
      "Sú na stole dva taniere."
     ]
    ],
    [
     "Say in Slovak: We have two daughters.",
     [
      "Máme dve dcéry."
     ]
    ],
    [
     "Say in Slovak: I have three brothers.",
     [
      "Mám troch bratov."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I bought ten eggs.",
     [
      "Kúpil som desať vajec."
     ]
    ],
    [
     "Ask politely (vy): How many brothers do you have?",
     [
      "Koľko máte bratov?",
      "Koľko bratov máte?"
     ]
    ],
    [
     "Say in Slovak: There are many paintings on the wall.",
     [
      "Na stene je veľa obrazov."
     ]
    ]
   ],
   "mistake": [
    "Mám päť bratia.",
    "Mám päť bratov.",
    "After five and higher numbers the noun is in the genitive plural."
   ]
  },
  "dialogue": {
   "title": "V obchode",
   "lines": [
    [
     "A",
     "Dobrý deň. Čo si prosíte?",
     "Hello. What would you like?"
    ],
    [
     "B",
     "Dobrý deň. Dve fľaše mlieka a desať vajec, prosím.",
     "Hello. Two bottles of milk and ten eggs, please."
    ],
    [
     "A",
     "Ešte niečo?",
     "Anything else?"
    ],
    [
     "B",
     "Áno. Koľko stoja hrušky?",
     "Yes. How much are the pears?"
    ],
    [
     "A",
     "Kilogram stojí päť eur.",
     "A kilogram costs five euros."
    ],
    [
     "B",
     "Dobre, vezmem si štyri hrušky a päť jabĺk.",
     "Good, I will take four pears and five apples."
    ],
    [
     "A",
     "Spolu je to dvanásť eur.",
     "That is twelve euros altogether."
    ],
    [
     "B",
     "Nech sa páči. Ďakujem, dovidenia.",
     "Here you are. Thank you, goodbye."
    ]
   ],
   "qs": [
    {
     "q": "How many eggs does the customer buy?",
     "a": [
      "ten",
      "10"
     ]
    },
    {
     "q": "How much does the customer pay?",
     "a": [
      "twelve euros",
      "12 euros",
      "twelve"
     ]
    }
   ]
  },
  "text": {
   "title": "Šesť ľudí a štyri stoličky",
   "kind": "Story",
   "paras": [
    [
     "V sobotu mala Mária narodeniny. Pozvala dvoch bratov, jednu sestru a dve priateľky. Spolu s Máriou to bolo šesť ľudí.",
     "On Saturday it was Mária’s birthday. She invited two brothers, one sister and two friends. With Mária that made six people."
    ],
    [
     "Ale v kuchyni boli len štyri stoličky. Sused Tom preto priniesol ešte dve. Na stole bolo šesť tanierov, niekoľko fliaš a veľa jedla.",
     "But there were only four chairs in the kitchen. So Tom, the neighbour, brought two more. On the table there were six plates, a few bottles and a lot of food."
    ],
    [
     "O siedmej prišli traja hostia a o ôsmej ich bolo už päť. Všetci boli hladní a šťastní. Po večeri ostal na stole len jeden kúsok mäsa a ten dostal pes.",
     "Three guests came at seven, and by eight there were five of them. Everyone was hungry and happy. After dinner only one piece of meat was left on the table, and the dog got it."
    ]
   ],
   "qs": [
    {
     "q": "How many chairs did Tom bring?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "How many guests had come by eight?",
     "a": [
      "five",
      "5"
     ]
    },
    {
     "q": "Who got the last piece of meat?",
     "a": [
      "the dog",
      "dog",
      "a dog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 sentences about a dinner you cooked for friends: who you invited, what you bought and how the evening went.",
   "sub": "Past tense, numbers below and above five with the right noun forms, veľa or niekoľko.",
   "use": [
    "veľa",
    "niekoľko"
   ],
   "model": [
    "V piatok som varila večeru pre dvoch priateľov a tri priateľky. Ráno som išla do obchodu. Kúpila som desať vajec, dve fľaše vína a niekoľko jabĺk. Večer prišli najprv obaja priatelia, ale priateľky meškali. Čakali sme na ne pol hodiny. Nakoniec bolo pri stole šesť ľudí. Zjedli sme veľa polievky a celý jablkový koláč. Bol to veľmi pekný večer.",
    "Tells the evening in order and uses both patterns: dve fľaše, but desať vajec and bolo šesť ľudí."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Kam? Kde? Odkiaľ? Travel and holidays",
  "goal": "You can say where you are going, where you are staying and where you are coming back from.",
  "can": [
   "Say Idem do Nemecka, Bývam v hoteli, Som z Bostonu",
   "Say Idem na letisko but Som na letisku",
   "Use k / ku, u and od with people"
  ],
  "words": [
   [
    "hotel",
    "hotel",
    "n"
   ],
   [
    "dovolenka",
    "holiday, vacation",
    "n"
   ],
   [
    "more",
    "sea",
    "n"
   ],
   [
    "pláž",
    "beach",
    "n"
   ],
   [
    "trh",
    "market",
    "n"
   ],
   [
    "cesta",
    "journey, road",
    "n"
   ],
   [
    "noc",
    "night",
    "n"
   ],
   [
    "osoba",
    "person",
    "n"
   ],
   [
    "cestovať",
    "to travel",
    "v"
   ],
   [
    "trvať",
    "to last, to take (time)",
    "v"
   ],
   [
    "ovocie",
    "fruit",
    "n"
   ],
   [
    "pešo",
    "on foot",
    "adv"
   ],
   [
    "pri mori",
    "by the sea",
    "phrase"
   ],
   [
    "výhľad",
    "view",
    "n"
   ]
  ],
  "grammar": {
   "title": "To, in and from a place",
   "summary": "Slovak changes the preposition or the ending for going to, being in and coming from: Idem do Nemecka (I’m going to Germany).",
   "body": [
    "With towns, most countries and most buildings use **do** for going to, **v** for being in and **z** (or **zo**) for coming from: **Idem do Nemecka. Bývam v hoteli. Môj priateľ je z Bostonu.** After **do** and **z** the noun is in the genitive; after **v** it is in the locative.",
    "Some places take **na**: the airport, the station, the market, holidays. Going there is **na** with the accusative, being there is **na** with the locative: **Idem na letisko**, but **Som na letisku.**",
    "Coming away from one of these places is **z** or **zo**: **Vlak už odišiel zo stanice** (The train has already left the station).",
    "People have their own set: **k** or **ku** for going to someone, **u** for being at their place, **od** for from: **O ôsmej príď ku mne** (Come to my place at eight). **Nebol som u lekára** (I haven’t been to the doctor’s). **Nič som od neho nepočul** (I have heard nothing from him)."
   ],
   "ex": [
    [
     "Idem do Nemecka.",
     "I’m going to Germany."
    ],
    [
     "Bývam v hoteli.",
     "I live in a hotel."
    ],
    [
     "Idem na letisko.",
     "I’m going to the airport."
    ],
    [
     "Som na letisku.",
     "I’m at the airport."
    ],
    [
     "Vlak už odišiel zo stanice.",
     "The train has already left the station."
    ],
    [
     "O ôsmej príď ku mne.",
     "Come to my place at eight."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: I’m going to Germany.",
     [
      "Idem do Nemecka."
     ]
    ],
    [
     "Say in Slovak: I’m at the airport.",
     [
      "Som na letisku."
     ]
    ],
    [
     "Say in Slovak: I’m going to the airport.",
     [
      "Idem na letisko."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I was on holiday.",
     [
      "Bol som na dovolenke."
     ]
    ],
    [
     "Say in Slovak: My friend is from Boston. (use priateľ)",
     [
      "Môj priateľ je z Bostonu."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I haven’t been to the doctor’s.",
     [
      "Nebol som u lekára."
     ]
    ]
   ],
   "mistake": [
    "Som na letisko.",
    "Som na letisku.",
    "Being in a place needs the locative; na letisko means to the airport."
   ]
  },
  "dialogue": {
   "title": "V hoteli pri mori",
   "lines": [
    [
     "A",
     "Dobrý večer. Potrebujem izbu pre dve osoby.",
     "Good evening. I need a room for two people."
    ],
    [
     "B",
     "Dobrý večer. Ako dlho chcete zostať?",
     "Good evening. How long do you want to stay?"
    ],
    [
     "A",
     "Tri dni. Má izba výhľad na more?",
     "Three days. Does the room have a view of the sea?"
    ],
    [
     "B",
     "Áno, má. Odkiaľ ste?",
     "Yes, it does. Where are you from?"
    ],
    [
     "A",
     "Sme zo Slovenska, z Košíc.",
     "We’re from Slovakia, from Košice."
    ],
    [
     "B",
     "A ako ste cestovali?",
     "And how did you travel?"
    ],
    [
     "A",
     "Najprv vlakom a zo stanice sme išli pešo.",
     "First by train, and from the station we walked."
    ],
    [
     "B",
     "Tak vitajte u nás!",
     "Well, welcome to our place!"
    ]
   ],
   "qs": [
    {
     "q": "How long do they want to stay?",
     "a": [
      "three days",
      "3 days",
      "three"
     ]
    },
    {
     "q": "How did they get from the station to the hotel?",
     "a": [
      "on foot",
      "they walked",
      "walking"
     ]
    }
   ]
  },
  "text": {
   "title": "Pozdrav od mora",
   "kind": "Letter",
   "paras": [
    [
     "Milá Anna, sme na dovolenke v Chorvátsku. Cestovali sme autobusom z Košíc a cesta trvala celú noc. Bývame v malom hoteli pri mori.",
     "Dear Anna, we are on holiday in Croatia. We travelled by bus from Košice and the journey took the whole night. We are staying in a small hotel by the sea."
    ],
    [
     "Ráno chodíme na pláž a poobede do mesta. Včera sme boli na trhu a kúpili sme veľa ovocia. Tomáš bol aj u lekára, lebo mal horúčku, ale dnes je mu už lepšie.",
     "In the morning we go to the beach and in the afternoon into town. Yesterday we were at the market and bought a lot of fruit. Tomáš also went to the doctor’s because he had a fever, but today he already feels better."
    ],
    [
     "V piatok musíme byť na letisku, pretože domov ideme lietadlom. V sobotu budem u mamy a v nedeľu môžem prísť k tebe. Teším sa na teba! Eva",
     "On Friday we have to be at the airport, because we are flying home. On Saturday I will be at my mum’s and on Sunday I can come to your place. Looking forward to seeing you! Eva"
    ]
   ],
   "qs": [
    {
     "q": "How did they travel to Croatia?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "Why did Tomáš go to the doctor’s?",
     "a": [
      "he had a fever",
      "fever",
      "a fever"
     ]
    },
    {
     "q": "When can Eva visit Anna?",
     "a": [
      "on Sunday",
      "Sunday"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Začal som, zvykol som: habits and change",
  "goal": "You can describe your habits, how often you do things and what has changed in your life.",
  "can": [
   "Use začať and prestať with an imperfective infinitive",
   "Describe past habits with zvykol som / zvykla som",
   "Say how often with zvyčajne, občas, zriedka and málokedy"
  ],
  "words": [
   [
    "začať",
    "to begin, to start",
    "v"
   ],
   [
    "zvyknúť",
    "to be in the habit of; (with si) to get used to",
    "v"
   ],
   [
    "zvyk",
    "habit, custom",
    "n"
   ],
   [
    "stať sa",
    "to become; to happen",
    "v"
   ],
   [
    "zmeniť",
    "to change",
    "v"
   ],
   [
    "vstávať",
    "to get up",
    "v"
   ],
   [
    "cvičiť",
    "to exercise, to practise",
    "v"
   ],
   [
    "behať",
    "to run, to go running",
    "v"
   ],
   [
    "sťažovať sa",
    "to complain",
    "v"
   ],
   [
    "zvyčajne",
    "usually",
    "adv"
   ],
   [
    "občas",
    "now and then",
    "adv"
   ],
   [
    "zriedka",
    "rarely",
    "adv"
   ],
   [
    "málokedy",
    "seldom",
    "adv"
   ],
   [
    "odvtedy",
    "since then",
    "adv"
   ],
   [
    "kedysi",
    "once, in the past",
    "adv"
   ],
   [
    "trikrát",
    "three times",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change",
   "summary": "Začať and prestať take an imperfective infinitive: Už som sa začal učiť rusky (I’ve already started learning Russian).",
   "body": [
    "After **začať** (begin) and **prestať** (stop) the second verb is always an imperfective infinitive, because it names an activity and not a finished result: **Už som sa začal učiť rusky. Prestala hovoriť.**",
    "A past habit can be expressed with **zvykol / zvykla / zvykli** and an infinitive: **Zvykli sme sa prechádzať pred raňajkami** (We used to take a walk before breakfast).",
    "Some verbs also have a special habitual form: **chodiť** (go) has **chodievať**: **Tom chodieva do knižnice každý pondelok** (Tom goes to the library every Monday).",
    "**Zriedka** and **málokedy** mean seldom, but unlike **nikdy** they leave the verb positive: **Málokedy chodím do knižnice** (I seldom go to a library).",
    "For becoming something, use **stať sa** with the instrumental: **Stal som sa novým človekom** (I’ve become a new man). **Odvtedy** marks the turning point: **Odvtedy som s ňou nehovoril** (I haven’t talked to her since)."
   ],
   "ex": [
    [
     "Už som sa začal učiť rusky.",
     "I’ve already started learning Russian."
    ],
    [
     "Prestala hovoriť.",
     "She stopped talking."
    ],
    [
     "Zvykli sme sa prechádzať pred raňajkami.",
     "We used to take a walk before breakfast."
    ],
    [
     "Málokedy chodím do knižnice.",
     "I seldom go to a library."
    ],
    [
     "Stal som sa novým človekom.",
     "I’ve become a new man."
    ],
    [
     "Odvtedy som s ňou nehovoril.",
     "I haven’t talked to her since."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: She stopped talking.",
     [
      "Prestala hovoriť.",
      "Prestala rozprávať."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I’ve already started learning Russian.",
     [
      "Už som sa začal učiť rusky.",
      "Už som sa začal učiť po rusky."
     ]
    ],
    [
     "Say in Slovak: I seldom go to a library. (use málokedy)",
     [
      "Málokedy chodím do knižnice.",
      "Málokedy chodievam do knižnice.",
      "Do knižnice chodím málokedy."
     ]
    ],
    [
     "Say in Slovak: I usually get up at six.",
     [
      "Zvyčajne vstávam o šiestej."
     ]
    ],
    [
     "Say in Slovak: Tom rarely complains. (use zriedka)",
     [
      "Tom sa zriedka sťažuje."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I’ve become a new man.",
     [
      "Stal som sa novým človekom."
     ]
    ]
   ],
   "mistake": [
    "Začal som sa naučiť rusky.",
    "Začal som sa učiť rusky.",
    "Naučiť sa is perfective (learn completely); after začať only the imperfective učiť sa is possible."
   ]
  },
  "dialogue": {
   "title": "Nový človek",
   "lines": [
    [
     "A",
     "Vyzeráš dobre. Čo si zmenil?",
     "You look well. What have you changed?"
    ],
    [
     "B",
     "Prestal som fajčiť a začal som behať.",
     "I stopped smoking and started running."
    ],
    [
     "A",
     "Naozaj? Kedysi si šport nemal rád.",
     "Really? You used to dislike sport."
    ],
    [
     "B",
     "To je pravda. Zvykol som celý večer pozerať televíziu.",
     "That’s true. I used to watch TV all evening."
    ],
    [
     "A",
     "A ako často beháš?",
     "And how often do you run?"
    ],
    [
     "B",
     "Zvyčajne trikrát za týždeň.",
     "Usually three times a week."
    ],
    [
     "A",
     "Možno začnem aj ja. Ale ráno nerada vstávam.",
     "Maybe I’ll start too. But I don’t like getting up in the morning."
    ],
    [
     "B",
     "Tak poď so mnou zajtra večer!",
     "Then come with me tomorrow evening!"
    ]
   ],
   "qs": [
    {
     "q": "What did B stop doing?",
     "a": [
      "smoking",
      "he stopped smoking"
     ]
    },
    {
     "q": "How often does B run?",
     "a": [
      "three times a week",
      "usually three times a week"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about a habit you have changed: how you used to live, why you changed and what your life is like now.",
   "sub": "Zvykol / zvykla som for the past habit, začať and prestať with imperfective verbs, and at least two frequency words.",
   "use": [
    "zvyčajne",
    "občas",
    "odvtedy"
   ],
   "model": [
    "Pred dvoma rokmi som žil úplne inak ako dnes. Zvykol som chodiť spať po polnoci a ráno som často meškal do práce. Cez deň som pil veľa kávy, večer som pozeral televíziu a málokedy som išiel von. Potom som bol dlho chorý a lekár mi povedal, že musím niečo zmeniť. Najprv som prestal piť kávu po obede. Po mesiaci som začal behať, hoci to bolo na začiatku veľmi ťažké. Dnes zvyčajne vstávam o šiestej a trikrát za týždeň chodím behať do parku. Občas zostanem ráno v posteli dlhšie, ale odvtedy som nebol ani raz chorý.",
    "Contrasts then and now, gives the reason for the change, and keeps every verb after začať and prestať imperfective."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kiežby som vedel: wishes and regrets",
  "goal": "You can express wishes and regrets and imagine how things could have turned out.",
  "can": [
   "Make wishes with kiež by and kiežby",
   "Use the past conditional: bol by som prišiel",
   "Use aj keby and ako keby"
  ],
  "words": [
   [
    "kiežby",
    "if only, I wish",
    "particle"
   ],
   [
    "aj keby",
    "even if (unreal)",
    "conj"
   ],
   [
    "ako keby",
    "as if",
    "conj"
   ],
   [
    "príležitosť",
    "opportunity",
    "n"
   ],
   [
    "ponuka",
    "offer",
    "n"
   ],
   [
    "odvaha",
    "courage",
    "n"
   ],
   [
    "minulosť",
    "the past",
    "n"
   ],
   [
    "bohatý",
    "rich",
    "adj"
   ],
   [
    "účet",
    "bill, account",
    "n"
   ],
   [
    "odmietnuť",
    "to refuse, to turn down",
    "v"
   ],
   [
    "prijať",
    "to accept",
    "v"
   ],
   [
    "ľutovať",
    "to regret",
    "v"
   ],
   [
    "spoznať",
    "to get to know; to recognise",
    "v"
   ],
   [
    "stratiť",
    "to lose",
    "v"
   ],
   [
    "vtedy",
    "then, at that time",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Wishes, regrets and the past conditional",
   "summary": "Kiežby with a past form makes a wish: Kiežby som vedel plávať (I wish I could swim).",
   "body": [
    "**Kiežby** (or **kiež by**) opens a wish about something that is not so. The verb has the past form, and **som, si, sme, ste** follow straight after **by**: **Kiežby som vedel plávať. Kiež by som sa mohla vrátiť** (I wish I could go back).",
    "In everyday Slovak the ordinary conditional also covers the unreal past: **Keby som vedela, že je Tom v nemocnici, navštívila by som ho** (If I had known Tom was in hospital, I would have visited him).",
    "When the past must be clear, add **bol / bola / boli**: **Keby som to bol vedel, bol by som prišiel** (If I had known, I would have come). In the negative, **ne-** goes on that form: **nebol by som prišiel**.",
    "**Aj keby** means even if, for something unreal: **Aj keby som to chcel urobiť, nemohol by som.** **Ako keby** means as if: **Vyzeráš, ako keby si práve stratil svojho najlepšieho kamaráta.**",
    "**Keby** already contains **by**, so never add a second one in the same clause: **keby som mal**, not keby by som mal."
   ],
   "ex": [
    [
     "Kiežby som vedel plávať.",
     "I wish I could swim."
    ],
    [
     "Kiež by som sa mohla vrátiť.",
     "I wish I could go back."
    ],
    [
     "Keby som vedela, že je Tom v nemocnici, navštívila by som ho.",
     "If I’d known that Tom was in the hospital, I’d have visited him."
    ],
    [
     "Keby som to bol vedel, bol by som prišiel.",
     "If I had known, I would have come."
    ],
    [
     "Aj keby som to chcel urobiť, nemohol by som.",
     "Even if I wanted to, I couldn’t do that."
    ],
    [
     "Vyzeráš, ako keby si práve stratil svojho najlepšieho kamaráta.",
     "You look as though you have just lost your best friend."
    ]
   ],
   "drills": [
    [
     "Say in Slovak (a man speaking): I wish I could swim.",
     [
      "Kiežby som vedel plávať.",
      "Kiež by som vedel plávať."
     ]
    ],
    [
     "Say in Slovak: I wish it weren’t true.",
     [
      "Kiežby to nebola pravda.",
      "Kiež by to nebola pravda."
     ]
    ],
    [
     "Say in Slovak (a woman speaking): I wish I could go back.",
     [
      "Kiež by som sa mohla vrátiť.",
      "Kiežby som sa mohla vrátiť."
     ]
    ],
    [
     "Say in Slovak (a woman speaking): Even if I saw it, I wouldn’t believe it.",
     [
      "Aj keby som to videla, neverila by som.",
      "Aj keby som to videla, neverila by som tomu."
     ]
    ],
    [
     "Say in Slovak (a man speaking): If only I were rich! (start with keby)",
     [
      "Keby som bol bohatý!",
      "Keby som len bol bohatý!"
     ]
    ],
    [
     "Say in Slovak (a man speaking): I wish I had paid my bills on time.",
     [
      "Kiežby som zaplatil účty včas.",
      "Kiežby som bol zaplatil účty včas.",
      "Kiež by som zaplatil účty včas.",
      "Kiež by som bol zaplatil účty včas."
     ]
    ]
   ],
   "mistake": [
    "Keby by som mal odvahu, odišiel by som.",
    "Keby som mal odvahu, odišiel by som.",
    "Keby already contains by; the second by belongs only to the main clause."
   ]
  },
  "dialogue": {
   "title": "Odmietnutá ponuka",
   "lines": [
    [
     "A",
     "Vyzeráš, ako keby si práve stratila prácu.",
     "You look as if you had just lost your job."
    ],
    [
     "B",
     "Skoro. Mohla som ísť pracovať do Nemecka a odmietla som. Teraz to ľutujem.",
     "Almost. I could have gone to work in Germany and I turned it down. Now I regret it."
    ],
    [
     "A",
     "Prečo si tú ponuku odmietla?",
     "Why did you turn the offer down?"
    ],
    [
     "B",
     "Bála som sa. Kiežby som mala odvahu!",
     "I was afraid. I wish I had the courage!"
    ],
    [
     "A",
     "Keby si bola vtedy odišla, neboli by sme sa stretli.",
     "If you had left then, we wouldn’t have met."
    ],
    [
     "B",
     "To je pravda. Ale aj keby sa mi tam nepáčilo, vedela by som, aké to je.",
     "That’s true. But even if I didn’t like it there, I would know what it is like."
    ],
    [
     "A",
     "Tak im zavolaj. Možno to miesto ešte majú.",
     "Then call them. Maybe they still have the job."
    ],
    [
     "B",
     "Keby to bolo také jednoduché!",
     "If only it were that simple!"
    ]
   ],
   "qs": [
    {
     "q": "Why did B turn the offer down?",
     "a": [
      "she was afraid",
      "fear",
      "she lacked courage"
     ]
    },
    {
     "q": "What does A suggest?",
     "a": [
      "calling them",
      "call them",
      "that she call them"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words about an opportunity you did not take: what it was, how your life might have turned out and whether you regret it.",
   "sub": "At least one wish with kiežby, one unreal past condition and one sentence with aj keby.",
   "use": [
    "kiežby",
    "príležitosť",
    "minulosť"
   ],
   "model": [
    "Pred piatimi rokmi som dostal príležitosť pracovať v malej škole v Taliansku. Mal som dva týždne na rozhodnutie a nakoniec som ponuku odmietol, lebo som sa bál, že nebudem nikomu rozumieť. Dnes si často hovorím: kiežby som mal vtedy odvahu! Keby som bol odišiel, bol by som sa naučil po taliansky a spoznal by som nových ľudí. Možno by som tam zostal iba rok, ale aj keby to nebola dobrá práca, vedel by som aspoň, aké je žiť v inej krajine. Na druhej strane by som nebol stretol svoju ženu, ktorú som spoznal práve v tom roku. Minulosť teda nechcem zmeniť. Keby však podobná ponuka prišla dnes, určite by som ju prijal.",
    "Weighs the regret against what was gained, and keeps the unreal past (bol by som sa naučil) apart from the unreal present (určite by som ju prijal)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Musel to byť on: deduction and speculation",
  "goal": "You can draw conclusions from evidence and say how sure you are.",
  "can": [
   "Conclude with musí byť and musel / musela + infinitive",
   "Rule something out with nemôže byť and nemohol",
   "Grade certainty with očividne, zrejme and možno"
  ],
  "words": [
   [
    "zrejme",
    "probably, apparently",
    "adv"
   ],
   [
    "zjavne",
    "obviously, evidently",
    "adv"
   ],
   [
    "očividne",
    "obviously, clearly",
    "adv"
   ],
   [
    "možno",
    "maybe",
    "adv"
   ],
   [
    "dôkaz",
    "proof, piece of evidence",
    "n"
   ],
   [
    "podozrenie",
    "suspicion",
    "n"
   ],
   [
    "stopa",
    "trace, footprint",
    "n"
   ],
   [
    "zlodej",
    "thief",
    "n"
   ],
   [
    "podlaha",
    "floor",
    "n"
   ],
   [
    "ukradnúť",
    "to steal",
    "v"
   ],
   [
    "mýliť sa",
    "to be mistaken",
    "v"
   ],
   [
    "ublížiť",
    "to hurt, to harm (+ dative)",
    "v"
   ],
   [
    "všimnúť si",
    "to notice",
    "v"
   ],
   [
    "zamknutý",
    "locked",
    "adj"
   ],
   [
    "úzky",
    "narrow",
    "adj"
   ],
   [
    "požičať si",
    "to borrow",
    "v"
   ]
  ],
  "grammar": {
   "title": "Drawing conclusions: musieť, môcť, zrejme",
   "summary": "Musieť with an infinitive can express a conclusion: Musel byť chorý (He must have been ill).",
   "body": [
    "For something you conclude rather than know, use **musieť**: **To musí byť Tom** (It must be Tom). About the past, only **musieť** changes: **Musel byť chorý** (He must have been ill), **Tom musel niečo počuť** (Tom must have heard something).",
    "The same form can also mean had to: **Musel som to predať** (I had to sell it). The situation shows which is meant.",
    "To rule something out, negate **môcť**: **To nemôže byť!** (It can’t be!), **Tom jej nemohol ublížiť** (Tom couldn’t have hurt her). The opposite of **musí byť** is therefore **nemôže byť**; **nemusí byť** means does not have to be.",
    "For a mere possibility use **možno** with an ordinary tense, or the conditional of **môcť**: **Možno si to rozmyslí** (He might change his mind), **Tom by mohol ochorieť** (Tom might get sick).",
    "Adverbs grade your certainty. **Očividne** and **zjavne** point to something everyone can see: **Očividne sa mýlite** (Clearly you are mistaken). **Zrejme** is a likely guess: **Tom bol zrejme opitý, keď to urobil** (Tom was probably drunk when he did that)."
   ],
   "ex": [
    [
     "To musí byť Tom.",
     "It must be Tom."
    ],
    [
     "Musel byť chorý.",
     "He must have been ill."
    ],
    [
     "Tom jej nemohol ublížiť.",
     "Tom couldn’t have hurt her."
    ],
    [
     "Možno si to rozmyslí.",
     "He might change his mind."
    ],
    [
     "Tom by mohol ochorieť.",
     "Tom might get sick."
    ],
    [
     "Očividne sa mýlite.",
     "Clearly you are mistaken."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: He must have been ill.",
     [
      "Musel byť chorý."
     ]
    ],
    [
     "Say in Slovak: Tom must have heard something.",
     [
      "Tom musel niečo počuť."
     ]
    ],
    [
     "Say in Slovak: She must have done it yesterday.",
     [
      "Musela to urobiť včera.",
      "Včera to musela urobiť."
     ]
    ],
    [
     "Say in Slovak: Tom couldn’t have hurt her.",
     [
      "Tom jej nemohol ublížiť."
     ]
    ],
    [
     "Say in Slovak: He might change his mind. (use možno)",
     [
      "Možno si to rozmyslí."
     ]
    ],
    [
     "Say politely (vy): Clearly you are mistaken.",
     [
      "Očividne sa mýlite.",
      "Zjavne sa mýlite."
     ]
    ]
   ],
   "mistake": [
    "Dvere sú zamknuté a nikto neodpovedá. Nemusí byť doma.",
    "Dvere sú zamknuté a nikto neodpovedá. Nemôže byť doma.",
    "To conclude that something is impossible use nemôže byť; nemusí byť only says he is not necessarily at home."
   ]
  },
  "dialogue": {
   "title": "Kde je môj bicykel?",
   "lines": [
    [
     "A",
     "Kde je môj bicykel? Ráno bol ešte pred domom.",
     "Where is my bicycle? It was still in front of the house this morning."
    ],
    [
     "B",
     "Niekto ho musel ukradnúť.",
     "Somebody must have stolen it."
    ],
    [
     "A",
     "To nemôže byť! Bol zamknutý.",
     "It can’t be! It was locked."
    ],
    [
     "B",
     "Pozri, tu je stopa. Zlodej zrejme odišiel cez záhradu.",
     "Look, here’s a trace. The thief probably left through the garden."
    ],
    [
     "A",
     "Alebo si ho možno požičal tvoj brat.",
     "Or maybe your brother borrowed it."
    ],
    [
     "B",
     "Nemohol. Je celý týždeň v Košiciach.",
     "He couldn’t have. He has been in Košice all week."
    ],
    [
     "A",
     "Tak to musel byť niekto, kto má kľúč.",
     "Then it must have been someone who has the key."
    ],
    [
     "B",
     "Pozri, tvoj otec sa práve vrátil domov. A má tvoj bicykel!",
     "Look, your father has just come home. And he has your bicycle!"
    ]
   ],
   "qs": [
    {
     "q": "Why can’t it have been B’s brother?",
     "a": [
      "he is in Košice",
      "he has been in Košice all week",
      "he is away"
     ]
    },
    {
     "q": "Who had the bicycle?",
     "a": [
      "A’s father",
      "the father",
      "father",
      "his father",
      "her father"
     ]
    }
   ]
  },
  "text": {
   "title": "Kto zjedol koláč?",
   "kind": "Story",
   "paras": [
    [
     "Keď sa moja teta vrátila z trhu, koláč na stole chýbal. Dvere boli zamknuté a okno v kuchyni bolo len trochu otvorené. Niekto musel byť v dome.",
     "When my aunt came back from the market, the cake was missing from the table. The door was locked and the kitchen window was only slightly open. Somebody must have been in the house."
    ],
    [
     "Manžel to nemohol urobiť, pretože bol v práci. Syn by koláč možno zjedol, ale po škole išiel rovno k babke. Zlodej bol zrejme veľmi malý, lebo cez také úzke okno by človek nemohol prejsť.",
     "Her husband couldn’t have done it, because he was at work. Her son might have eaten the cake, but after school he went straight to his grandmother’s. The thief was probably very small, because a person could not get through such a narrow window."
    ],
    [
     "Potom si všimla biele stopy na podlahe. Viedli do záhrady a očividne to neboli stopy človeka. V záhrade bol susedov pes a vyzeral veľmi šťastný. Na hlave mal cukor a to bol jasný dôkaz.",
     "Then she noticed white footprints on the floor. They led into the garden and were obviously not the footprints of a human. In the garden was the neighbour’s dog, looking very happy. He had sugar on his head, and that was clear proof."
    ]
   ],
   "qs": [
    {
     "q": "Why couldn’t the husband have eaten the cake?",
     "a": [
      "he was at work",
      "because he was at work"
     ]
    },
    {
     "q": "Why must the thief have been small?",
     "a": [
      "the window was narrow",
      "a person could not get through the window",
      "the window was only slightly open"
     ]
    },
    {
     "q": "What was the clear proof?",
     "a": [
      "sugar on the dog’s head",
      "the dog had sugar on his head",
      "sugar on his head",
      "sugar"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Rozhodnutie, stretnutie, parkovanie: nouns from verbs",
  "goal": "You can turn actions into nouns and understand notices and official requests that use them.",
  "can": [
   "Form and recognise nouns in -nie and -tie",
   "Use them after prepositions: pred pridaním, na parkovanie",
   "Read notices such as Zákaz parkovania"
  ],
  "words": [
   [
    "rozhodnutie",
    "decision",
    "n"
   ],
   [
    "stretnutie",
    "meeting",
    "n"
   ],
   [
    "povolenie",
    "permission, permit",
    "n"
   ],
   [
    "parkovanie",
    "parking",
    "n"
   ],
   [
    "varenie",
    "cooking",
    "n"
   ],
   [
    "cestovanie",
    "travelling",
    "n"
   ],
   [
    "zbieranie",
    "collecting",
    "n"
   ],
   [
    "koníček",
    "hobby",
    "n"
   ],
   [
    "zákaz",
    "ban, prohibition",
    "n"
   ],
   [
    "úrad",
    "office, public authority",
    "n"
   ],
   [
    "žiadosť",
    "application, request",
    "n"
   ],
   [
    "poplatok",
    "fee",
    "n"
   ],
   [
    "známka",
    "stamp; mark at school",
    "n"
   ],
   [
    "požiadať o",
    "to ask for, to apply for (+ accusative)",
    "v"
   ],
   [
    "informovať",
    "to inform",
    "v"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns in -nie and -tie",
   "summary": "Verbs form neuter nouns in -nie or -tie: Milujem cestovanie (I love travelling).",
   "body": [
    "Very many verbs can become a neuter noun. Most take **-nie**: **cestovať** gives **cestovanie**, **variť** gives **varenie**. Verbs in **-núť** usually take **-tie**: **rozhodnúť** gives **rozhodnutie**, **stretnúť** gives **stretnutie**: **Bolo to ťažké rozhodnutie** (It was a difficult decision).",
    "What was the object of the verb goes into the genitive: **zbierať známky** becomes **zbieranie známok**: **Jej koníčkom je zbieranie známok** (Her hobby is collecting stamps).",
    "After a preposition the noun replaces a whole clause: **Pred pridaním rezancov priveďte vodu do varu** (Before adding the noodles, bring the water to a boil). With **na** it gives the purpose: **Tom našiel miesto na parkovanie** (Tom found a place to park).",
    "The endings follow the preposition: **varenie**, **bez varenia**, **s varením**: **Mária pomohla mame s varením** (Mary helped her mother with the cooking).",
    "Notices and offices like these nouns because they are short and impersonal: **Zákaz parkovania!** (No parking!) **Musíte požiadať o povolenie** (You must ask for permission)."
   ],
   "ex": [
    [
     "Milujem cestovanie.",
     "I love traveling."
    ],
    [
     "Bolo to ťažké rozhodnutie.",
     "It was a difficult decision."
    ],
    [
     "Jej koníčkom je zbieranie známok.",
     "Her hobby is collecting stamps."
    ],
    [
     "Tom našiel miesto na parkovanie.",
     "Tom found a place to park."
    ],
    [
     "Mária pomohla mame s varením.",
     "Mary helped her mother with the cooking."
    ],
    [
     "Pred pridaním rezancov priveďte vodu do varu.",
     "Bring the water to a boil before adding the noodles."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: It was a difficult decision.",
     [
      "Bolo to ťažké rozhodnutie."
     ]
    ],
    [
     "Say in Slovak: Her hobby is collecting stamps. (use koníček)",
     [
      "Jej koníčkom je zbieranie známok.",
      "Zbieranie známok je jej koníčkom.",
      "Jej koníček je zbieranie známok."
     ]
    ],
    [
     "Say in Slovak: Tom found a place to park. (use a noun)",
     [
      "Tom našiel miesto na parkovanie."
     ]
    ],
    [
     "Say politely (vy): You must ask for permission.",
     [
      "Musíte požiadať o povolenie."
     ]
    ],
    [
     "Write the sign: No parking!",
     [
      "Zákaz parkovania!"
     ]
    ],
    [
     "Say in Slovak: The meeting begins at three.",
     [
      "Stretnutie sa začína o tretej.",
      "Stretnutie začína o tretej."
     ]
    ]
   ],
   "mistake": [
    "Jej koníčkom je zbieranie známky.",
    "Jej koníčkom je zbieranie známok.",
    "Collecting stamps needs the genitive plural známok; známky here would be one single stamp."
   ]
  },
  "dialogue": {
   "title": "Na úrade",
   "lines": [
    [
     "A",
     "Dobrý deň, chcel by som parkovať pred domom.",
     "Hello, I would like to park in front of my house."
    ],
    [
     "B",
     "Musíte požiadať o povolenie.",
     "You must ask for permission."
    ],
    [
     "A",
     "Ako dlho trvá vybavenie žiadosti?",
     "How long does it take to process the application?"
    ],
    [
     "B",
     "Zvyčajne dva týždne, keď zaplatíte poplatok.",
     "Usually two weeks, once you have paid the fee."
    ],
    [
     "A",
     "A dovtedy tam nemôžem parkovať?",
     "And until then I’m not allowed to park there?"
    ],
    [
     "B",
     "Bohužiaľ nie. Je tam zákaz parkovania.",
     "Unfortunately not. Parking is prohibited there."
    ],
    [
     "A",
     "Rozumiem. Ďakujem vám za vysvetlenie.",
     "I understand. Thank you for your explanation."
    ],
    [
     "B",
     "Nie je za čo. O rozhodnutí vás budeme informovať.",
     "You’re welcome. We will inform you of the decision."
    ]
   ],
   "qs": [
    {
     "q": "What does A need?",
     "a": [
      "a parking permit",
      "permission to park",
      "a permit"
     ]
    },
    {
     "q": "How long does the application usually take?",
     "a": [
      "two weeks",
      "two weeks after payment"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ceny vzrástli: figures and trends",
  "goal": "You can describe figures, proportions and trends precisely in a report.",
  "can": [
   "Report change with vzrásť, stúpať, klesnúť, zvýšiť sa and znížiť sa",
   "Give the size of a difference with o + accusative",
   "Use percentages and fractions with the right verb form"
  ],
  "words": [
   [
    "vzrástli",
    "went up (plural; verb: vzrásť)",
    "v"
   ],
   [
    "rásť",
    "to grow",
    "v"
   ],
   [
    "stúpa",
    "is rising (verb: stúpať)",
    "v"
   ],
   [
    "klesol",
    "fell, dropped (verb: klesnúť)",
    "v"
   ],
   [
    "zvýšiť sa",
    "to increase",
    "v"
   ],
   [
    "znížiť sa",
    "to decrease",
    "v"
   ],
   [
    "nárast",
    "increase",
    "n"
   ],
   [
    "pokles",
    "decrease, drop",
    "n"
   ],
   [
    "podiel",
    "share, proportion",
    "n"
   ],
   [
    "prieskum",
    "survey",
    "n"
   ],
   [
    "polovica",
    "half",
    "n"
   ],
   [
    "tretina",
    "a third",
    "n"
   ],
   [
    "štvrtina",
    "a quarter",
    "n"
   ],
   [
    "priemerný",
    "average",
    "adj"
   ],
   [
    "približne",
    "approximately",
    "adv"
   ],
   [
    "takmer",
    "almost, nearly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends",
   "summary": "Perfective verbs report a completed change, imperfective ones a trend still going on: Ceny vzrástli (Prices went up), Cena benzínu stúpa (The price of petrol is rising).",
   "body": [
    "Choose the aspect by asking whether the change is complete. **Ceny vzrástli** and **Priemerná teplota sa zvýšila** (The average temperature has gone up) report a result; **Cena benzínu stúpa** describes a trend that continues.",
    "The size of a difference is given by **o** with the accusative: **Som od neho starší o tri roky** (I am older than he is by three years). Trends work the same way: **zvýšiť sa o desať percent** means to rise by ten per cent.",
    "After five or more per cent the verb is neuter singular, as after other numbers from five up: **Osemnásť percent Venezuelčanov je nezamestnaných** (Eighteen percent of Venezuelans are unemployed).",
    "Fractions are nouns followed by the genitive or by **z**: **polovica čitateľov** (half of the readers), **Polovica z nich sú študenti** (Half of them are students). In the last sentence the verb agrees with **študenti**.",
    "Estimates are softened with **približne**, **asi**, **takmer** or **viac ako**: **Austrália je približne dvadsaťkrát väčšia ako Japonsko. Čína má viac ako miliardu obyvateľov.**"
   ],
   "ex": [
    [
     "Priemerná teplota sa zvýšila.",
     "The average temperature has gone up."
    ],
    [
     "Cena benzínu stúpa.",
     "The price of petrol is rising."
    ],
    [
     "Som od neho starší o tri roky.",
     "I am older than he by three years."
    ],
    [
     "Polovica z nich sú študenti.",
     "Half of them are students."
    ],
    [
     "Austrália je približne dvadsaťkrát väčšia ako Japonsko.",
     "Australia is about twenty times as large as Japan."
    ],
    [
     "Osemnásť percent Venezuelčanov je nezamestnaných a väčšina zamestnaných pracuje v neformálnej ekonomike.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: The average temperature has gone up. (use zvýšiť sa)",
     [
      "Priemerná teplota sa zvýšila."
     ]
    ],
    [
     "Say in Slovak: The price of petrol is rising. (use stúpať)",
     [
      "Cena benzínu stúpa."
     ]
    ],
    [
     "Say in Slovak: Prices went up. (use vzrásť)",
     [
      "Ceny vzrástli."
     ]
    ],
    [
     "Say in Slovak: Half of them are students.",
     [
      "Polovica z nich sú študenti."
     ]
    ],
    [
     "Say in Slovak: China has more than a billion inhabitants.",
     [
      "Čína má viac ako miliardu obyvateľov.",
      "Čína má viac než miliardu obyvateľov."
     ]
    ]
   ],
   "mistake": [
    "Osemnásť percent ľudí sú nezamestnaní.",
    "Osemnásť percent ľudí je nezamestnaných.",
    "After numbers from five up the verb is singular (je) and the adjective stays in the genitive plural."
   ]
  },
  "dialogue": {
   "title": "Výsledky prieskumu",
   "lines": [
    [
     "A",
     "Máte už výsledky prieskumu?",
     "Do you have the results of the survey yet?"
    ],
    [
     "B",
     "Áno. Počet návštevníkov sa zvýšil o desať percent.",
     "Yes. The number of visitors has increased by ten per cent."
    ],
    [
     "A",
     "To je pekný nárast. A kto sú noví návštevníci?",
     "That’s a nice increase. And who are the new visitors?"
    ],
    [
     "B",
     "Polovica z nich sú študenti.",
     "Half of them are students."
    ],
    [
     "A",
     "A čo starší ľudia?",
     "And what about older people?"
    ],
    [
     "B",
     "Ich podiel klesol, ale len mierne.",
     "Their share has fallen, but only slightly."
    ],
    [
     "A",
     "Viete prečo?",
     "Do you know why?"
    ],
    [
     "B",
     "Takmer tretina z nich uviedla, že v budove chýba výťah.",
     "Almost a third of them stated that the building has no lift."
    ]
   ],
   "qs": [
    {
     "q": "By how much did the number of visitors increase?",
     "a": [
      "ten per cent",
      "10%",
      "by ten per cent",
      "ten percent"
     ]
    },
    {
     "q": "What do almost a third of the older people say is missing?",
     "a": [
      "a lift",
      "an elevator",
      "the lift"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Imagine that your library has run a survey of its readers. Write a 120–150 word report on the results: what has changed, what may explain it and what should be done.",
   "sub": "Figures with o + accusative, at least two fractions or proportions, verbs of change in the right aspect, and a conclusion drawn from the data.",
   "use": [
    "prieskum",
    "nárast",
    "pokles"
   ],
   "model": [
    "Naša knižnica urobila prieskum, na ktorom sa zúčastnilo tristo čitateľov. Výsledky ukazujú, že záujem o knihy je stále veľký, čo je dobrá správa. Počet čitateľov sa za päť rokov zvýšil o desať percent, pričom najväčší nárast vidíme medzi študentmi. Približne polovica opýtaných chodí do knižnice raz za mesiac a takmer tretina každý týždeň. Naopak, podiel ľudí starších ako sedemdesiat rokov sa mierne znížil. Tento pokles možno vysvetliť tým, že v budove nie je výťah a knihy sa nachádzajú na druhom poschodí. Zaujímavé je aj to, že štvrtina návštevníkov neprišla kvôli knihám, ale chcela iba pracovať alebo si oddýchnuť. Knižnica teda už nie je len miestom, kde si ľudia môžu požičať knihu. Ak má počet návštevníkov ďalej rásť, mali by sme najprv zlepšiť prístup pre starších ľudí a potom vytvoriť viac miesta na prácu.",
    "Presents the figures, explains one of them and ends with a recommendation; zvýšil sa o gives the size of the change."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Muž hrajúci na husliach: active participles",
  "goal": "You can read and write compact descriptions that use participles in -úci and -iaci instead of relative clauses.",
  "can": [
   "Form participles: hrajú → hrajúci, spia → spiaci",
   "Make them agree: dvoch priateľov žijúcich v Nemecku",
   "Recognise participles that have become nouns: cestujúci, okoloidúci"
  ],
  "words": [
   [
    "spiaci",
    "sleeping",
    "adj"
   ],
   [
    "žijúci",
    "living",
    "adj"
   ],
   [
    "kvitnúca",
    "in bloom, flowering (feminine)",
    "adj"
   ],
   [
    "usmievajúca sa",
    "smiling (feminine)",
    "adj"
   ],
   [
    "sediaca",
    "sitting (feminine)",
    "adj"
   ],
   [
    "vynikajúci",
    "excellent",
    "adj"
   ],
   [
    "znepokojujúci",
    "worrying, disturbing",
    "adj"
   ],
   [
    "vzrušujúci",
    "exciting",
    "adj"
   ],
   [
    "cestujúci",
    "passenger, traveller",
    "n"
   ],
   [
    "okoloidúci",
    "passer-by",
    "n"
   ],
   [
    "spolubývajúci",
    "flatmate, roommate",
    "n"
   ],
   [
    "anjel",
    "angel",
    "n"
   ],
   [
    "husle",
    "violin (plural in Slovak)",
    "n"
   ],
   [
    "maliarka",
    "painter (woman)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Participles in -úci and -iaci",
   "summary": "A participle can replace a ktorý clause: Chlapec hrajúci na gitare je môj mladší brat (The boy playing the guitar is my younger brother).",
   "body": [
    "Take the third person plural of an imperfective verb and add **-ci**: **hrajú** gives **hrajúci**, **žijú** gives **žijúci**, **spia** gives **spiaci**. It means the same as a clause with **ktorý** in the present: **hrajúci** is **ktorý hrá**.",
    "The participle declines like an adjective and agrees with its noun: **Mám dvoch priateľov žijúcich v Nemecku** (plural, in the same case as **priateľov**), **spiace dieťa** (neuter), **Kvitnúca broskyňa je krásna** (feminine; A peach tree in bloom is beautiful).",
    "On its own it usually stands before the noun: **Spiace dieťa vyzerá ako anjel.** With words of its own it usually follows: **Chlapec hrajúci na gitare je môj mladší brat.**",
    "Reflexive verbs keep **sa**: **Kto je tá dievčina usmievajúca sa na Toma?** (Who’s that girl smiling at Tom?)",
    "Some of these forms now live as nouns or plain adjectives: **Cestujúci ostali pokojní** (The passengers remained calm), **Toma zachránil okoloidúci** (Tom was rescued by a passer-by), **Jeho angličtina je vynikajúca** (His English is excellent). Long participle phrases belong to writing; in conversation a clause with **ktorý** sounds more natural."
   ],
   "ex": [
    [
     "Chlapec hrajúci na gitare je môj mladší brat.",
     "The boy playing the guitar is my younger brother."
    ],
    [
     "Mám dvoch priateľov žijúcich v Nemecku.",
     "I have two friends who live in Germany."
    ],
    [
     "Spiace dieťa vyzerá ako anjel.",
     "A sleeping child looks like an angel."
    ],
    [
     "Kto je tá dievčina usmievajúca sa na Toma?",
     "Who’s that girl smiling at Tom?"
    ],
    [
     "Cestujúci ostali pokojní.",
     "The passengers remained calm."
    ],
    [
     "Veda je veľmi vzrušujúca.",
     "Science is very exciting."
    ]
   ],
   "drills": [
    [
     "Say in Slovak with a participle: A sleeping child looks like an angel.",
     [
      "Spiace dieťa vyzerá ako anjel."
     ]
    ],
    [
     "Say in Slovak with a participle (use hrať): The boy playing the guitar is my younger brother.",
     [
      "Chlapec hrajúci na gitare je môj mladší brat."
     ]
    ],
    [
     "Say in Slovak with a participle (use žiť): I have two friends living in Germany.",
     [
      "Mám dvoch priateľov žijúcich v Nemecku."
     ]
    ],
    [
     "Say in Slovak: The passengers remained calm. (use ostať)",
     [
      "Cestujúci ostali pokojní."
     ]
    ],
    [
     "Say in Slovak: Science is very exciting.",
     [
      "Veda je veľmi vzrušujúca."
     ]
    ]
   ],
   "mistake": [
    "Mám dvoch priateľov žijúci v Nemecku.",
    "Mám dvoch priateľov žijúcich v Nemecku.",
    "The participle must agree with priateľov in case and number."
   ]
  },
  "dialogue": {
   "title": "V galérii",
   "lines": [
    [
     "A",
     "Čo je na tom obraze?",
     "What is in that painting?"
    ],
    [
     "B",
     "Rodina sediaca pri stole.",
     "A family sitting at a table."
    ],
    [
     "A",
     "A kto je tá dievčina usmievajúca sa na hostí?",
     "And who is the girl smiling at the guests?"
    ],
    [
     "B",
     "To je maliarka. Vedľa nej je spiace dieťa.",
     "That is the painter. Next to her is a sleeping child."
    ],
    [
     "A",
     "A ten muž hrajúci na husliach?",
     "And the man playing the violin?"
    ],
    [
     "B",
     "To je okoloidúci, ktorého pozvali na večeru.",
     "That is a passer-by whom they invited to dinner."
    ],
    [
     "A",
     "Je to vynikajúci obraz.",
     "It is an excellent painting."
    ],
    [
     "B",
     "Súhlasím. Ale poďme, ostatní cestujúci už čakajú v autobuse.",
     "I agree. But let’s go, the other passengers are already waiting on the bus."
    ]
   ],
   "qs": [
    {
     "q": "Who is the girl in the painting?",
     "a": [
      "the painter",
      "a painter",
      "the painter herself"
     ]
    },
    {
     "q": "What is the passer-by doing in the painting?",
     "a": [
      "playing the violin",
      "he is playing the violin"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Čo, pričom, zatiaľ čo: linking back",
  "goal": "You can connect long stretches of text by referring back to whole statements and summing them up.",
  "can": [
   "Comment on a whole statement with , čo",
   "Add a circumstance with pričom and a contrast with zatiaľ čo",
   "Restate with inými slovami, to isté and skrátka"
  ],
  "words": [
   [
    "pričom",
    "while, with (adds an accompanying fact)",
    "conj"
   ],
   [
    "zatiaľ čo",
    "whereas, while",
    "conj"
   ],
   [
    "čo znamená",
    "which means",
    "phrase"
   ],
   [
    "inými slovami",
    "in other words",
    "phrase"
   ],
   [
    "skrátka",
    "in short",
    "adv"
   ],
   [
    "to isté platí",
    "the same applies",
    "phrase"
   ],
   [
    "v skutočnosti",
    "in fact, actually",
    "phrase"
   ],
   [
    "podobne ako",
    "just like, similarly to",
    "phrase"
   ],
   [
    "gesto",
    "gesture",
    "n"
   ],
   [
    "pozdrav",
    "greeting",
    "n"
   ],
   [
    "význam",
    "meaning, significance",
    "n"
   ],
   [
    "prikyvovanie",
    "nodding",
    "n"
   ],
   [
    "mávanie",
    "waving",
    "n"
   ],
   [
    "naľavo",
    "on the left",
    "adv"
   ],
   [
    "napravo",
    "on the right",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Referring back to whole statements",
   "summary": "After a comma, čo can pick up what was just said: Slovo bunka pochádza z latinského slova cella, čo je malá miestnosť (… which is a small room).",
   "body": [
    "**Ktorý** refers to a noun and agrees with it. To comment on a whole statement or to explain an expression, use a comma and **čo**: **Slovo bunka pochádza z latinského slova cella, čo je malá miestnosť.** The same pattern gives **čo znamená** (which means).",
    "**Pričom** adds a fact that belongs to the same situation. English often has with or an -ing form here: **Scotturb Bus 403 pravidelne jazdí do Sintry, pričom stojí v Cabo da Roca** (… stopping at Cabo da Roca).",
    "**Zatiaľ čo** sets two facts against each other: **Napravo je jačmenné pole, zatiaľ čo naľavo pšeničné.** The second half can leave out what is already known: here **je** and **pole** are simply dropped.",
    "**To isté** saves you from repeating a whole idea: **Na začiatku som si myslel to isté** (I initially thought the same thing).",
    "To restate or sum up, start with **inými slovami** or **skrátka**: **Inými slovami, ponuku chce odmietnuť** (In other words, she wants to reject the proposal)."
   ],
   "ex": [
    [
     "Slovo bunka pochádza z latinského slova cella, čo je malá miestnosť.",
     "Cell comes from the Latin word cella which means small room."
    ],
    [
     "Scotturb Bus 403 pravidelne jazdí do Sintry, pričom stojí v Cabo da Roca.",
     "Scotturb Bus 403 travels regularly to Sintra, stopping at Cabo da Roca."
    ],
    [
     "Napravo je jačmenné pole, zatiaľ čo naľavo pšeničné.",
     "On the right, there is a field of barley; while on the left, there is a field of wheat."
    ],
    [
     "Na začiatku som si myslel to isté.",
     "I initially thought the same thing."
    ],
    [
     "Inými slovami, ponuku chce odmietnuť.",
     "In other words, she wants to reject the proposal."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: In other words, she wants to reject the proposal. (use ponuka)",
     [
      "Inými slovami, ponuku chce odmietnuť.",
      "Inými slovami, chce ponuku odmietnuť.",
      "Inými slovami, chce odmietnuť ponuku."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I initially thought the same thing. (start with Na začiatku)",
     [
      "Na začiatku som si myslel to isté."
     ]
    ],
    [
     "Say in Slovak: On the right there is a field of barley, whereas on the left there is a field of wheat.",
     [
      "Napravo je jačmenné pole, zatiaľ čo naľavo pšeničné.",
      "Napravo je jačmenné pole, zatiaľ čo naľavo je pšeničné."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I did the same.",
     [
      "Urobil som to isté."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I would say the same thing. (start with Ja)",
     [
      "Ja by som povedal to isté."
     ]
    ]
   ],
   "mistake": [
    "Tom prišiel včas, ktoré je dobré.",
    "Tom prišiel včas, čo je dobré.",
    "There is no noun for ktorý to refer to; a whole statement is picked up by čo."
   ]
  },
  "dialogue": {
   "title": "Dva byty",
   "lines": [
    [
     "A",
     "Ktorý byt sa ti páči viac?",
     "Which flat do you like more?"
    ],
    [
     "B",
     "Prvý je v centre, zatiaľ čo druhý je pri lese.",
     "The first is in the centre, whereas the second is by the forest."
    ],
    [
     "A",
     "Ten druhý je však lacnejší, čo je pre nás dôležité.",
     "But the second is cheaper, which is important for us."
    ],
    [
     "B",
     "Áno, pričom má aj väčšiu kuchyňu.",
     "Yes, and it has a bigger kitchen as well."
    ],
    [
     "A",
     "Inými slovami, chceš bývať pri lese.",
     "In other words, you want to live by the forest."
    ],
    [
     "B",
     "V skutočnosti ešte neviem. Autobus tam jazdí len raz za hodinu.",
     "Actually I don’t know yet. The bus only runs there once an hour."
    ],
    [
     "A",
     "To isté platí pre vlak.",
     "The same applies to the train."
    ],
    [
     "B",
     "Skrátka, musíme si kúpiť auto!",
     "In short, we have to buy a car!"
    ]
   ],
   "qs": [
    {
     "q": "Which flat is cheaper?",
     "a": [
      "the second",
      "the second one",
      "the one by the forest"
     ]
    },
    {
     "q": "How often does the bus run?",
     "a": [
      "once an hour",
      "every hour"
     ]
    }
   ]
  },
  "text": {
   "title": "Áno alebo nie?",
   "kind": "Article",
   "paras": [
    [
     "Gesto nemá všade rovnaký význam, čo môže cestujúceho ľahko prekvapiť. Napríklad v Bulharsku točenie hlavou znamená áno, zatiaľ čo prikyvovanie znamená nie. Kto o tom nevie, môže dostať v reštaurácii niečo, čo vôbec nechcel.",
     "A gesture does not have the same meaning everywhere, which can easily surprise a traveller. In Bulgaria, for example, shaking one’s head means yes, whereas nodding means no. Anyone who doesn’t know this may be given something in a restaurant that they did not want at all."
    ],
    [
     "Mávanie je priateľské gesto na vyjadrenie pozdravu „ahoj“ v mnohých častiach sveta. Rozumejú mu aj malé deti, pričom slová vôbec nie sú potrebné. Podobne ako úsmev pomáha ľuďom, ktorí nehovoria rovnakým jazykom.",
     "In many parts of the world, waving is a friendly gesture for saying “hello”. Even small children understand it, with no need for words at all. Like a smile, it helps people who do not speak the same language."
    ],
    [
     "Inými slovami, hovoríme nielen slovami, ale aj rukami a tvárou. Kto cestuje do inej krajiny, mal by si to všímať, čo však nie je vždy jednoduché. Skrátka, keď si nie sme istí, je lepšie opýtať sa.",
     "In other words, we talk not only with words but also with our hands and faces. Anyone who travels to another country should pay attention to this, which is not always easy, however. In short, when we are not sure, it is better to ask."
    ]
   ],
   "qs": [
    {
     "q": "What does nodding mean in Bulgaria?",
     "a": [
      "no",
      "it means no"
     ]
    },
    {
     "q": "What does waving express in many parts of the world?",
     "a": [
      "hello",
      "a greeting",
      "a friendly greeting"
     ]
    },
    {
     "q": "What should you do when you are not sure?",
     "a": [
      "ask",
      "it is better to ask"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Bez toho, aby: clauses after prepositions",
  "goal": "You can attach a whole clause to a preposition or a verb with a form of to.",
  "can": [
   "Use bez toho, aby and namiesto toho, aby",
   "Use na to, že and od toho, či / ako",
   "Use kým with a negative perfective verb for until"
  ],
  "words": [
   [
    "bez toho, aby",
    "without (doing)",
    "conj"
   ],
   [
    "namiesto toho, aby",
    "instead of (doing)",
    "conj"
   ],
   [
    "na to, aby",
    "in order to, for (doing)",
    "conj"
   ],
   [
    "napriek tomu, že",
    "despite the fact that",
    "conj"
   ],
   [
    "skôr než",
    "before",
    "conj"
   ],
   [
    "kým",
    "until; while",
    "conj"
   ],
   [
    "bez ohľadu na",
    "regardless of (+ accusative)",
    "prep"
   ],
   [
    "závisí od",
    "depends on (+ genitive)",
    "v"
   ],
   [
    "podpísať",
    "to sign",
    "v"
   ],
   [
    "prečítať si",
    "to read through",
    "v"
   ],
   [
    "zmluva",
    "contract",
    "n"
   ],
   [
    "podmienka",
    "condition",
    "n"
   ],
   [
    "výhoda",
    "advantage",
    "n"
   ],
   [
    "výsledok",
    "result",
    "n"
   ],
   [
    "dokument",
    "document",
    "n"
   ]
  ],
  "grammar": {
   "title": "To as a bridge to a clause",
   "summary": "A form of to links a preposition to a clause: Nikdy nehovorí anglicky bez toho, aby robil chyby (He never speaks English without making mistakes).",
   "body": [
    "A Slovak preposition cannot stand directly before an infinitive. The bridge is **to** in the case the preposition asks for, followed by a comma and a clause: **bez toho, aby** (genitive), **na to, aby** (accusative), **napriek tomu, že** (dative).",
    "Choose **aby** for something that does not happen or is only intended; the verb then has the past form: **Nikdy nehovorí anglicky bez toho, aby robil chyby.** Choose **že** for a fact: **Som hrdý na to, že je mojím priateľom** (I’m proud to have him as a friend).",
    "An open question keeps its question word: **Výsledok závisí od toho, ako často sa váš mozog v noci pokúša jasne snívať.** For whether use **či**: **v závislosti od toho, či …** (depending on whether …).",
    "After **bez ohľadu na to** comes a question word as well: **Vyzerá pekne bez ohľadu na to, čo nosí** (She looks pretty no matter what she wears).",
    "**Kým** needs no bridge. Meaning until, it is often followed by a negative perfective verb which English leaves positive: **Počkaj tu, kým sa nevrátim** (Wait here until I come back), **Nepodpisuj dokument, kým si ho neprečítaš** (Don’t sign the document until you’ve read it)."
   ],
   "ex": [
    [
     "Nikdy nehovorí anglicky bez toho, aby robil chyby.",
     "He never speaks English without making mistakes."
    ],
    [
     "Som hrdý na to, že je mojím priateľom.",
     "I’m proud to have him as a friend."
    ],
    [
     "Výsledok závisí od toho, ako často sa váš mozog v noci pokúša jasne snívať.",
     "The effect is dependent on how often your brain attempts to lucidly dream per night."
    ],
    [
     "Vyzerá pekne bez ohľadu na to, čo nosí.",
     "She looks pretty no matter what she wears."
    ],
    [
     "Nepodpisuj dokument, kým si ho neprečítaš.",
     "Don’t sign the document until you’ve read it."
    ],
    [
     "Počkaj tu, kým sa nevrátim.",
     "Wait here until I come back."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: He never speaks English without making mistakes.",
     [
      "Nikdy nehovorí anglicky bez toho, aby robil chyby.",
      "Nikdy nehovorí po anglicky bez toho, aby robil chyby."
     ]
    ],
    [
     "Say to a friend: Wait here until I come back.",
     [
      "Počkaj tu, kým sa nevrátim."
     ]
    ],
    [
     "Say to a friend: Don’t sign the document until you’ve read it.",
     [
      "Nepodpisuj dokument, kým si ho neprečítaš."
     ]
    ],
    [
     "Say in Slovak: She looks pretty no matter what she wears. (use bez ohľadu na)",
     [
      "Vyzerá pekne bez ohľadu na to, čo nosí."
     ]
    ],
    [
     "Say in Slovak (a man speaking): I’m proud that he is my friend. (use na to, že)",
     [
      "Som hrdý na to, že je mojím priateľom.",
      "Som hrdý na to, že je môj priateľ."
     ]
    ]
   ],
   "mistake": [
    "Odišiel bez povedať nám pravdu.",
    "Odišiel bez toho, aby nám povedal pravdu.",
    "A preposition cannot stand before an infinitive; use bez toho, aby with the past form."
   ]
  },
  "dialogue": {
   "title": "Skôr než podpíšeš",
   "lines": [
    [
     "A",
     "Môžem tú zmluvu podpísať hneď?",
     "Can I sign the contract right away?"
    ],
    [
     "B",
     "Nepodpisuj dokument, kým si ho neprečítaš.",
     "Don’t sign the document until you’ve read it."
    ],
    [
     "A",
     "Na to, aby som všetko prečítala, potrebujem celý deň.",
     "I need a whole day to read everything."
    ],
    [
     "B",
     "Namiesto toho, aby si čítala všetko, začni cenou a podmienkami.",
     "Instead of reading everything, start with the price and the conditions."
    ],
    [
     "A",
     "A od čoho závisí cena?",
     "And what does the price depend on?"
    ],
    [
     "B",
     "Od toho, či chceš platiť hneď, alebo postupne.",
     "On whether you want to pay straight away or gradually."
    ],
    [
     "A",
     "Dobre. Nechcem podpísať nič bez toho, aby som tomu rozumela.",
     "All right. I don’t want to sign anything without understanding it."
    ],
    [
     "B",
     "Presne tak. Výhoda je v tom, že máš ešte týždeň.",
     "Exactly. The advantage is that you still have a week."
    ]
   ],
   "qs": [
    {
     "q": "What does the price depend on?",
     "a": [
      "how she pays",
      "whether she pays straight away or gradually",
      "paying straight away or gradually"
     ]
    },
    {
     "q": "How much time does A still have?",
     "a": [
      "a week",
      "one week"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Vďaka, kvôli, v dôsledku: cause in formal Slovak",
  "goal": "You can name causes and consequences precisely in reports and news.",
  "can": [
   "Choose vďaka for a welcome cause and kvôli for a neutral or unwelcome one",
   "Use z dôvodu and v dôsledku with the genitive",
   "Use byť spôsobený with the instrumental and viesť k with the dative"
  ],
  "words": [
   [
    "vďaka",
    "thanks to (+ dative)",
    "prep"
   ],
   [
    "kvôli",
    "because of (+ dative)",
    "prep"
   ],
   [
    "v dôsledku",
    "as a result of (+ genitive)",
    "prep"
   ],
   [
    "z dôvodu",
    "by reason of, due to (+ genitive)",
    "prep"
   ],
   [
    "na základe",
    "on the basis of (+ genitive)",
    "prep"
   ],
   [
    "príčina",
    "cause",
    "n"
   ],
   [
    "následok",
    "consequence",
    "n"
   ],
   [
    "nedostatok",
    "lack, shortage",
    "n"
   ],
   [
    "nepozorný",
    "inattentive, careless",
    "adj"
   ],
   [
    "hmla",
    "fog",
    "n"
   ],
   [
    "únik",
    "leak, escape",
    "n"
   ],
   [
    "nehoda",
    "accident",
    "n"
   ],
   [
    "spôsobiť",
    "to cause",
    "v"
   ],
   [
    "viesť k",
    "to lead to (+ dative)",
    "v"
   ],
   [
    "zrušený",
    "cancelled",
    "adj"
   ],
   [
    "neznámy",
    "unknown",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Prepositions and verbs of cause",
   "summary": "Formal Slovak packs a cause into a preposition and a noun: Zápas bol zrušený kvôli dažďu (The match was cancelled due to rain).",
   "body": [
    "**Vďaka** and **kvôli** both take the dative. **Vďaka** is for something welcome: **Vďaka vám sa cítim omnoho lepšie** (Thanks to you I feel a lot better). **Kvôli** suits a neutral or unwelcome cause: **Zápas bol zrušený kvôli dažďu.**",
    "Reports and offices prefer longer prepositions with the genitive. **Z dôvodu** gives the reason: **Podľa správ byt na Macbethovej ulici explodoval z dôvodu úniku plynu** (… due to a gas leak). **V dôsledku** presents something as a result: **Ryby často hynú v dôsledku vysokej koncentrácie toxických látok vo vodách** (Fish often die as a result of …).",
    "The verb **spôsobiť** takes a direct object: **Čo to spôsobilo?** (What caused that?) In the passive the cause is in the instrumental: **Väčšina autonehôd je spôsobená nepozornosťou vodiča.**",
    "**Viesť k** with the dative names where something leads: **Čo myslíte, že ho viedlo k porušeniu sľubu?** (What do you think made him break his promise?)",
    "To link back to a whole sentence, use **vďaka tomu** or **v dôsledku toho**: **Vďaka tomu máme vlak, automobil a mnoho ďalších dopravných prostriedkov** (Thanks to that we have the train, the car and many other means of transport)."
   ],
   "ex": [
    [
     "Zápas bol zrušený kvôli dažďu.",
     "The match was cancelled due to rain."
    ],
    [
     "Vďaka vám sa cítim omnoho lepšie.",
     "You’ve made me feel a lot better."
    ],
    [
     "Podľa správ byt na Macbethovej ulici explodoval z dôvodu úniku plynu.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Väčšina autonehôd je spôsobená nepozornosťou vodiča.",
     "Most car accidents occur due to the inattention of the driver."
    ],
    [
     "Ryby často hynú v dôsledku vysokej koncentrácie toxických látok vo vodách.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Kvôli hustej hmle sme ledva videli cestu pred nami.",
     "Because of the heavy fog, we could barely see the road in front of us."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: The match was cancelled due to rain. (use kvôli)",
     [
      "Zápas bol zrušený kvôli dažďu.",
      "Kvôli dažďu bol zápas zrušený."
     ]
    ],
    [
     "Say politely (vy): Thanks to you I feel a lot better. (use omnoho)",
     [
      "Vďaka vám sa cítim omnoho lepšie."
     ]
    ],
    [
     "Say in Slovak: Most car accidents are caused by the inattention of the driver.",
     [
      "Väčšina autonehôd je spôsobená nepozornosťou vodiča."
     ]
    ],
    [
     "Ask in Slovak: What caused that?",
     [
      "Čo to spôsobilo?"
     ]
    ],
    [
     "Say in Slovak: The cause of the fire is unknown.",
     [
      "Príčina požiaru je neznáma."
     ]
    ]
   ],
   "mistake": [
    "Väčšina autonehôd je spôsobená od nepozornosti vodiča.",
    "Väčšina autonehôd je spôsobená nepozornosťou vodiča.",
    "The cause after spôsobený is in the instrumental, without a preposition."
   ]
  },
  "dialogue": {
   "title": "Prečo autobus mešká?",
   "lines": [
    [
     "A",
     "Prečo autobus do Košíc ešte neprišiel?",
     "Why hasn’t the bus to Košice arrived yet?"
    ],
    [
     "B",
     "Mešká v dôsledku nehody na ceste.",
     "It is late as a result of an accident on the road."
    ],
    [
     "A",
     "A aká bola príčina nehody?",
     "And what was the cause of the accident?"
    ],
    [
     "B",
     "Zatiaľ je neznáma. Možno ju spôsobila hmla.",
     "For now it is unknown. Perhaps it was caused by fog."
    ],
    [
     "A",
     "Je niekto zranený?",
     "Is anyone hurt?"
    ],
    [
     "B",
     "Našťastie nie, vďaka dobrej reakcii vodiča.",
     "Fortunately not, thanks to the driver’s good reaction."
    ],
    [
     "A",
     "Kvôli tomu však prídem na stretnutie neskoro.",
     "But because of that I will get to my meeting late."
    ],
    [
     "B",
     "Ospravedlňujeme sa za spôsobené nepríjemnosti.",
     "We apologize to you for the inconvenience caused."
    ]
   ],
   "qs": [
    {
     "q": "Why is the bus late?",
     "a": [
      "an accident",
      "because of an accident",
      "an accident on the road"
     ]
    },
    {
     "q": "Why was nobody hurt?",
     "a": [
      "the driver reacted well",
      "the driver’s good reaction",
      "thanks to the driver"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "V núdzi poznáš priateľa: proverbs and fixed expressions",
  "goal": "You can understand common Slovak proverbs and drop them into a conversation at the right moment.",
  "can": [
   "Use proverbs such as Niet dymu bez ohňa and Steny majú uši",
   "Recognise the bookish niet + genitive",
   "Use expressions with the hands: mať obe ruky ľavé, mať plné ruky"
  ],
  "words": [
   [
    "niet",
    "there is no (+ genitive)",
    "v"
   ],
   [
    "príslovie",
    "proverb",
    "n"
   ],
   [
    "v núdzi",
    "in need",
    "phrase"
   ],
   [
    "dym",
    "smoke",
    "n"
   ],
   [
    "oheň",
    "fire",
    "n"
   ],
   [
    "stena",
    "wall",
    "n"
   ],
   [
    "breh",
    "bank, shore",
    "n"
   ],
   [
    "výnimka",
    "exception",
    "n"
   ],
   [
    "pravidlo",
    "rule",
    "n"
   ],
   [
    "potvrdzovať",
    "to confirm",
    "v"
   ],
   [
    "preskočiť",
    "to jump over",
    "v"
   ],
   [
    "ranné vtáča",
    "early bird",
    "phrase"
   ],
   [
    "mať plné ruky",
    "to have one's hands full",
    "phrase"
   ],
   [
    "mať obe ruky ľavé",
    "to be all thumbs, to be clumsy",
    "phrase"
   ],
   [
    "tvárou v tvár",
    "face to face",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The grammar inside proverbs",
   "summary": "Proverbs keep patterns that ordinary speech rarely uses: Niet dymu bez ohňa (There’s no smoke without fire).",
   "body": [
    "**Niet** means there is no and takes the genitive: **Niet dymu bez ohňa.** It also has the form **nieto**: **Nieto pravidla bez výnimky** (There is no rule without exceptions). In everyday speech **nie je** is usual.",
    "Many proverbs need no verb. The pair **aký … taký** balances two halves: **Aký otec, taký syn** (Like father, like son). Repetition does the same: **Iné krajiny, iné zvyky** (Other lands, other customs).",
    "The **ty** form in a proverb speaks to everybody: **V núdzi poznáš priateľa** (A friend in need is a friend indeed), **Nehovor hop, kým nepreskočíš** (literally: Don’t say hop until you have jumped over).",
    "Word order may be turned round for rhythm: **Tichá voda brehy myje** (Still waters run deep; literally: Quiet water washes the banks) puts the object before the verb.",
    "In fixed expressions with **ruky** only the verb **mať** changes: **Tom má obe ruky ľavé** (Tom is all thumbs), **Viem, že máš plné ruky** (I know you have your hands full)."
   ],
   "ex": [
    [
     "Niet dymu bez ohňa.",
     "There’s no smoke without fire."
    ],
    [
     "Aký otec, taký syn.",
     "Like father, like son."
    ],
    [
     "V núdzi poznáš priateľa.",
     "A friend in need is a friend indeed."
    ],
    [
     "Tichá voda brehy myje.",
     "Still waters run deep."
    ],
    [
     "Výnimky potvrdzujú pravidlo.",
     "Exceptions prove the rule."
    ],
    [
     "Tom má obe ruky ľavé.",
     "Tom’s fingers are all thumbs."
    ]
   ],
   "drills": [
    [
     "Say the proverb: There’s no smoke without fire.",
     [
      "Niet dymu bez ohňa."
     ]
    ],
    [
     "Say the proverb: A friend in need is a friend indeed.",
     [
      "V núdzi poznáš priateľa."
     ]
    ],
    [
     "Say the proverb: Like father, like son.",
     [
      "Aký otec, taký syn."
     ]
    ],
    [
     "Warn a friend that someone may be listening: Walls have ears.",
     [
      "Steny majú uši."
     ]
    ],
    [
     "Say the proverb: Better late than never.",
     [
      "Lepšie neskoro ako nikdy.",
      "Lepšie neskôr ako nikdy."
     ]
    ],
    [
     "Say the proverb: Exceptions prove the rule.",
     [
      "Výnimky potvrdzujú pravidlo."
     ]
    ]
   ],
   "mistake": [
    "Niet dym bez ohňa.",
    "Niet dymu bez ohňa.",
    "Niet always takes the genitive: dym becomes dymu."
   ]
  },
  "dialogue": {
   "title": "Steny majú uši",
   "lines": [
    [
     "A",
     "Počula som, že Peter odchádza z práce. Je to pravda?",
     "I heard that Peter is leaving his job. Is it true?"
    ],
    [
     "B",
     "Niet dymu bez ohňa. Ale hovor tichšie, steny majú uši.",
     "There’s no smoke without fire. But speak more quietly, walls have ears."
    ],
    [
     "A",
     "Vraj chce otvoriť reštauráciu, ako jeho otec.",
     "They say he wants to open a restaurant, like his father."
    ],
    [
     "B",
     "Aký otec, taký syn.",
     "Like father, like son."
    ],
    [
     "A",
     "A kto mu požičal peniaze?",
     "And who lent him the money?"
    ],
    [
     "B",
     "Jeho sestra. V núdzi poznáš priateľa.",
     "His sister. A friend in need is a friend indeed."
    ],
    [
     "A",
     "Už si vraj kúpil aj nové auto!",
     "Apparently he has already bought a new car as well!"
    ],
    [
     "B",
     "Nehovor hop, kým nepreskočíš. To by mal vedieť aj on.",
     "Don’t count your chickens before they are hatched. He should know that too."
    ]
   ],
   "qs": [
    {
     "q": "What does Peter want to open?",
     "a": [
      "a restaurant",
      "restaurant"
     ]
    },
    {
     "q": "Who lent him money?",
     "a": [
      "his sister",
      "Peter’s sister"
     ]
    }
   ]
  }
 }
]);
