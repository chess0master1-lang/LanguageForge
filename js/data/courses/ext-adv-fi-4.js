import { advBlock } from './_adv.js';

// Finnish B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FI_4 = advBlock('fi', 40, [
 {
  "level": "A1",
  "title": "Perhe: Tomi on Marin veli",
  "goal": "Introduce your family and say whose relative someone is.",
  "can": [
   "Say whose relative someone is with the genitive -n: Tomi on Marin veli.",
   "Say how many family members you have: Minulla on yksi veli; Olen naimisissa ja minulla on kaksi lasta.",
   "Introduce a family member: Tässä on minun tyttäreni; Tämä on vaimoni."
  ],
  "words": [
   [
    "perhe",
    "family",
    "n"
   ],
   [
    "vaimo",
    "wife",
    "n"
   ],
   [
    "tytär",
    "daughter",
    "n"
   ],
   [
    "poika",
    "son; boy",
    "n"
   ],
   [
    "isoäiti",
    "grandmother",
    "n"
   ],
   [
    "lapsi",
    "child",
    "n"
   ],
   [
    "vanhemmat",
    "parents",
    "n"
   ],
   [
    "setä",
    "uncle",
    "n"
   ],
   [
    "naimisissa",
    "married",
    "adj"
   ],
   [
    "tyttöystävä",
    "girlfriend",
    "n"
   ],
   [
    "iso",
    "big",
    "adj"
   ],
   [
    "kuorossa",
    "in the choir",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Whose relative? The genitive -n before the noun",
   "summary": "Put the owner first with -n: Tomi on Marin veli (Tom is Mary's brother).",
   "body": [
    "To say whose relative someone is, Finnish puts the owner **first** and adds **-n** to it: **Marin veli** is 'Mary's brother', in **Tomi on Marin veli.** The owner always comes before the noun (Finnish is a genitive–noun language).",
    "The same **-n** works with any name: **Tomin perhe** is 'Tom's family', as in **Tomin perhe asuu Bostonissa.** Two owners can share one noun: **Tomin ja Marin vanhemmat ovat ystäviä.** (Tom's and Mary's parents are friends.)",
    "With 'my', Finnish says **minun** and the family word also takes **-ni**: **Hän on minun siskoni.** (She's my sister.) You will learn these endings in detail at A2; for now learn the whole phrase.",
    "To say how many relatives you have, use **minulla on** + number + word: **Minulla on yksi veli.** After **kaksi** the noun takes the partitive, so 'two children' is **kaksi lasta**: **Olen naimisissa ja minulla on kaksi lasta.**"
   ],
   "ex": [
    [
     "Tomi on Marin veli.",
     "Tom is Mary's brother."
    ],
    [
     "Tomin perhe asuu Bostonissa.",
     "Tom's family lives in Boston."
    ],
    [
     "Tomilla on iso perhe.",
     "Tom has a big family."
    ],
    [
     "Hän on minun siskoni.",
     "She's my sister."
    ],
    [
     "Minulla on yksi veli.",
     "I have one brother."
    ],
    [
     "Olen naimisissa ja minulla on kaksi lasta.",
     "I am married and have two children."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: Tom is Mary's brother.",
     [
      "Tomi on Marin veli.",
      "Tom on Marin veli."
     ]
    ],
    [
     "Say in Finnish: I have one brother.",
     [
      "Minulla on yksi veli."
     ]
    ],
    [
     "Say in Finnish: Tom's family lives in Boston.",
     [
      "Tomin perhe asuu Bostonissa."
     ]
    ],
    [
     "Say in Finnish: She's my sister.",
     [
      "Hän on minun siskoni.",
      "Hän on siskoni."
     ]
    ],
    [
     "Say in Finnish: I'm married and I have a daughter.",
     [
      "Olen naimisissa ja minulla on tytär."
     ]
    ],
    [
     "Say in Finnish: Tom has a big family.",
     [
      "Tomilla on iso perhe."
     ]
    ]
   ],
   "mistake": [
    "Tomi on veli Marin.",
    "Tomi on Marin veli.",
    "The owner with -n comes before the noun, never after it."
   ]
  },
  "dialogue": {
   "title": "Valokuvia perheestä",
   "lines": [
    [
     "A",
     "Onko sinulla lapsia?",
     "Do you have children?"
    ],
    [
     "B",
     "Minulla on vaimo ja lapsia.",
     "I have a wife and kids."
    ],
    [
     "B",
     "Tässä on minun tyttäreni.",
     "This is my daughter."
    ],
    [
     "A",
     "Hän on kaunis.",
     "She is beautiful."
    ],
    [
     "B",
     "Tyttäreni laulaa kuorossa.",
     "My daughter sings in the choir."
    ],
    [
     "A",
     "Minulla ei ole lapsia.",
     "I have no children."
    ],
    [
     "A",
     "Minulla on yksi veli.",
     "I have one brother."
    ]
   ],
   "qs": [
    {
     "q": "What does B's daughter do?",
     "a": [
      "She sings in a choir",
      "sings in the choir"
     ]
    },
    {
     "q": "Does A have children?",
     "a": [
      "No",
      "No, A has no children"
     ]
    }
   ]
  },
  "text": {
   "title": "Minun perheeni",
   "kind": "Letter",
   "paras": [
    [
     "Olen naimisissa ja minulla on kaksi lasta. Vaimoni on lääkäri. Tyttäreni laulaa kuorossa.",
     "I am married and have two children. My wife is a doctor. My daughter sings in the choir."
    ],
    [
     "Minun isäni asuu ja työskentelee Tokiossa. Isäni on kaksi vuotta nuorempi kuin äitini. Isoäitini puhuu hitaasti.",
     "My father lives and works in Tokyo. My father is two years younger than my mother. My grandmother speaks slowly."
    ],
    [
     "Minulla on yksi veli. Veljeni puhuu liikaa. Tom on veljeni ystävä.",
     "I have one brother. My brother talks too much. Tom is my brother's friend."
    ]
   ],
   "qs": [
    {
     "q": "What is the writer's wife's job?",
     "a": [
      "She is a doctor",
      "doctor"
     ]
    },
    {
     "q": "Where does the writer's father live?",
     "a": [
      "In Tokyo",
      "Tokyo"
     ]
    },
    {
     "q": "Who is Tom?",
     "a": [
      "The brother's friend",
      "his brother's friend"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a new Finnish pen friend introducing your family: who is in it, who is married, and one fact about each person.",
   "sub": "A good answer names at least four relatives, says whose relative someone is, and uses minulla on with a number.",
   "use": [
    "perhe",
    "naimisissa",
    "tytär"
   ],
   "model": [
    "Minulla on iso perhe. Olen naimisissa ja minulla on tytär. Vaimoni on lääkäri. Minun isäni asuu ja työskentelee Tokiossa. Minulla on yksi veli.",
    "The model moves from the whole family to each person and uses minulla on, olen naimisissa and the -ni forms."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Parempi kuin: comparing and preferring",
  "goal": "Compare people and things and say what you prefer.",
  "can": [
   "Compare with -mpi kuin: Tom on pidempi kuin Mari.",
   "Compare with the partitive and no kuin: Hän on Tomia vanhempi.",
   "Say the best and what you prefer: Hän on minun paras ystäväni; Juon mieluummin kahvia kuin teetä."
  ],
  "words": [
   [
    "vanhempi",
    "older",
    "adj"
   ],
   [
    "nuorempi",
    "younger",
    "adj"
   ],
   [
    "pidempi",
    "taller",
    "adj"
   ],
   [
    "parempi",
    "better",
    "adj"
   ],
   [
    "paras",
    "best",
    "adj"
   ],
   [
    "vanhin",
    "oldest",
    "adj"
   ],
   [
    "kaunein",
    "most beautiful",
    "adj"
   ],
   [
    "mieluummin",
    "rather, preferably",
    "adv"
   ],
   [
    "hitaammin",
    "more slowly",
    "adv"
   ],
   [
    "hiukan",
    "a little",
    "adv"
   ],
   [
    "isoveli",
    "big brother",
    "n"
   ],
   [
    "ehdottomasti",
    "definitely",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Comparatives with kuin or the partitive, superlatives and mieluummin",
   "summary": "Add -mpi and use kuin: Tom on pidempi kuin Mari (Tom is taller than Mary).",
   "body": [
    "The comparative ends in **-mpi**: **pidempi** (taller), **vanhempi** (older), **nuorempi** (younger). The thing compared with follows **kuin** and keeps its basic form: **Tom on pidempi kuin Mari.** **Isäni on kaksi vuotta nuorempi kuin äitini.**",
    "You can also drop **kuin** and put the compared person in the **partitive** before the adjective: **Hän on Tomia vanhempi.** **Tomi on vähän Maria pidempi.** With pronouns this gives **minua vanhempi** (older than me): **Hän on kaksi vuotta minua vanhempi.**",
    "'Good' has the irregular comparative **parempi** and superlative **paras**: **Tämä on hyvä kirja, mutta tuo on parempi.** **Hän on minun paras ystäväni.** Other superlatives end in **-in**: **Olen vanhin.** **Mari on kaunein tyttö, jonka tunnen.**",
    "To say what you prefer, add **mieluummin** to the verb and the alternative after **kuin**: **Juon mieluummin kahvia kuin teetä.** Adverbs compare with **-mmin**: **Kävele hitaammin.**"
   ],
   "ex": [
    [
     "Tom on pidempi kuin Mari.",
     "Tom is taller than Mary."
    ],
    [
     "Hän on Tomia vanhempi.",
     "He is older than Tom."
    ],
    [
     "Isäni on kaksi vuotta nuorempi kuin äitini.",
     "My father is two years younger than my mother is."
    ],
    [
     "Tämä on hyvä kirja, mutta tuo on parempi.",
     "This is a good book, but that one is better."
    ],
    [
     "Hän on minun paras ystäväni.",
     "She's my best friend."
    ],
    [
     "Juon mieluummin kahvia kuin teetä.",
     "I prefer coffee to tea."
    ]
   ],
   "drills": [
    [
     "Say in Finnish with kuin: Tom is taller than Mary.",
     [
      "Tom on pidempi kuin Mari.",
      "Tomi on pidempi kuin Mari."
     ]
    ],
    [
     "Say in Finnish with the partitive, without kuin: He is older than Tom.",
     [
      "Hän on Tomia vanhempi."
     ]
    ],
    [
     "Say in Finnish: I prefer coffee to tea.",
     [
      "Juon mieluummin kahvia kuin teetä."
     ]
    ],
    [
     "Say in Finnish: She's my best friend.",
     [
      "Hän on minun paras ystäväni.",
      "Hän on paras ystäväni."
     ]
    ],
    [
     "Say in Finnish: I'm the oldest.",
     [
      "Olen vanhin."
     ]
    ],
    [
     "Say in Finnish: Walk more slowly.",
     [
      "Kävele hitaammin."
     ]
    ]
   ],
   "mistake": [
    "Tom on pidempi kuin Maria.",
    "Tom on pidempi kuin Mari.",
    "After kuin the compared person keeps the basic form; the partitive Maria is used only without kuin: Tomi on vähän Maria pidempi."
   ]
  },
  "dialogue": {
   "title": "Kuka teistä on vanhin?",
   "lines": [
    [
     "A",
     "Oletko Tomia vanhempi?",
     "Are you older than Tom?"
    ],
    [
     "B",
     "Tom on hiukan minua vanhempi.",
     "Tom is a little older than me."
    ],
    [
     "A",
     "Kuka teistä on vanhin?",
     "Which one of you is the oldest?"
    ],
    [
     "B",
     "Mari on paljon vanhempi kuin minä.",
     "Mary is much older than I am."
    ],
    [
     "A",
     "Haluatko teetä?",
     "Do you want tea?"
    ],
    [
     "B",
     "Juon mieluummin kahvia kuin teetä.",
     "I prefer coffee to tea."
    ],
    [
     "A",
     "Tämä on ehdottomasti parempi.",
     "This one is definitely better."
    ]
   ],
   "qs": [
    {
     "q": "Who is the oldest?",
     "a": [
      "Mary",
      "Mari"
     ]
    },
    {
     "q": "What does B prefer to drink?",
     "a": [
      "Coffee",
      "coffee rather than tea"
     ]
    }
   ]
  },
  "text": {
   "title": "Minun isoveljeni",
   "kind": "Story",
   "paras": [
    [
     "Minun paras ystäväni on itse asiassa minun isoveljeni. Hän on kaksi vuotta minua vanhempi. Hän on vähän minua pidempi.",
     "My best friend is in fact my elder brother. He is two years older than me. He is a little taller than me."
    ],
    [
     "Hän on minua paljon parempi kokki. Isoveljeni juo mieluummin teetä kuin kahvia.",
     "He is a much better cook than I am. My elder brother prefers tea to coffee."
    ],
    [
     "Isäni on kaksi vuotta nuorempi kuin äitini. Kuka teistä on vanhin?",
     "My father is two years younger than my mother. Which one of you is the oldest?"
    ]
   ],
   "qs": [
    {
     "q": "Who is the writer's best friend?",
     "a": [
      "The elder brother",
      "his big brother"
     ]
    },
    {
     "q": "How much older is the brother?",
     "a": [
      "Two years",
      "2 years"
     ]
    },
    {
     "q": "Who is the better cook?",
     "a": [
      "The brother",
      "the elder brother"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph comparing two people in your family: age, height and what each of them prefers.",
   "sub": "A good answer uses one comparative with kuin, one with the partitive, a superlative and mieluummin.",
   "use": [
    "vanhempi",
    "pidempi",
    "mieluummin"
   ],
   "model": [
    "Minun paras ystäväni on itse asiassa minun isoveljeni. Hän on kaksi vuotta minua vanhempi. Hän on vähän minua pidempi. Isäni on kaksi vuotta nuorempi kuin äitini. Juon mieluummin kahvia kuin teetä.",
    "The model uses both comparison patterns (minua vanhempi, nuorempi kuin) and mieluummin … kuin."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Oletko koskaan käynyt…? Experiences so far",
  "goal": "Ask and tell about life experiences, what has already happened and what has not happened yet.",
  "can": [
   "Ask about experiences with Oletko koskaan …?: Oletko koskaan käynyt Australiassa?",
   "Say how often with kertaa, kahdesti, kerran: Olen käynyt Australiassa kolme kertaa.",
   "Say already and not yet: Olen jo syönyt lounaan; En ole vielä valmistunut."
  ],
  "words": [
   [
    "koskaan",
    "ever; never (with a negative)",
    "adv"
   ],
   [
    "ikinä",
    "ever; never (with a negative)",
    "adv"
   ],
   [
    "vielä",
    "yet; still",
    "adv"
   ],
   [
    "kerran",
    "once",
    "adv"
   ],
   [
    "kertaa",
    "times",
    "n"
   ],
   [
    "kahdesti",
    "twice",
    "adv"
   ],
   [
    "ulkomailla",
    "abroad",
    "adv"
   ],
   [
    "aiemmin",
    "before, earlier",
    "adv"
   ],
   [
    "aikaisemmin",
    "before, previously",
    "adv"
   ],
   [
    "kaikkialla",
    "everywhere",
    "adv"
   ],
   [
    "romaani",
    "novel",
    "n"
   ],
   [
    "golfia",
    "golf (partitive)",
    "n"
   ],
   [
    "laivassa",
    "on a ship",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Experiences so far: koskaan, jo, vielä and kertaa with the perfect",
   "summary": "Ask about experience with the perfect and koskaan: Oletko koskaan käynyt Australiassa? (Have you ever visited Australia?)",
   "body": [
    "Life experience uses the **perfect** (**olen** + **-nut**), which you met at A2, plus **koskaan** 'ever': **Oletko koskaan käynyt Australiassa?** The verb **käydä** in the perfect means 'have been to / visited': **Oletko käynyt Lontoossa?**",
    "In a negative sentence **koskaan** means 'never': **En ole koskaan pelannut golfia.** **ikinä** works the same way: **En ole ikinä ollut Afrikassa.** Add **aikaisemmin** or **aiemmin** for 'before': **En ole koskaan aikaisemmin ollut laivassa.**",
    "Count experiences with **kerran** (once), **kahdesti** (twice) or a number + **kertaa**: **Olen käynyt Australiassa kolme kertaa.** **Olen käynyt kahdesti Kiotossa.** **Olen ollut siellä vain kerran.**",
    "**jo** 'already' and **vielä** 'yet' report results: **Olen jo syönyt lounaan.** **Oletko jo lukenut tämän kirjan?** For 'not yet', put **vielä** after the negative: **En ole vielä valmistunut.**"
   ],
   "ex": [
    [
     "Oletko koskaan käynyt Australiassa?",
     "Have you ever visited Australia?"
    ],
    [
     "En ole koskaan pelannut golfia.",
     "I've never played golf."
    ],
    [
     "Olen käynyt Australiassa kolme kertaa.",
     "I've been to Australia three times."
    ],
    [
     "Olen käynyt kahdesti Kiotossa.",
     "I've visited Kyoto twice."
    ],
    [
     "Olen jo syönyt lounaan.",
     "I have already eaten lunch."
    ],
    [
     "En ole vielä valmistunut.",
     "I haven't yet graduated."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Finnish, with koskaan: Have you ever been to France?",
     [
      "Oletko koskaan käynyt Ranskassa?",
      "Oletko käynyt koskaan Ranskassa?"
     ]
    ],
    [
     "Say in Finnish: I've never played golf.",
     [
      "En ole koskaan pelannut golfia."
     ]
    ],
    [
     "Say in Finnish: I've visited Kyoto twice.",
     [
      "Olen käynyt kahdesti Kiotossa."
     ]
    ],
    [
     "Say in Finnish: I haven't graduated yet.",
     [
      "En ole vielä valmistunut."
     ]
    ],
    [
     "Say in Finnish: I have already eaten lunch.",
     [
      "Olen jo syönyt lounaan."
     ]
    ],
    [
     "Say in Finnish: I've seen this movie three times.",
     [
      "Olen nähnyt tämän elokuvan kolme kertaa."
     ]
    ]
   ],
   "mistake": [
    "En olen koskaan käynyt Oslossa.",
    "En ole koskaan käynyt Oslossa.",
    "After the negative verb en, olla appears as the bare stem ole, so the negative perfect is en ole + -nut."
   ]
  },
  "dialogue": {
   "title": "Matkoista",
   "lines": [
    [
     "A",
     "Oletko koskaan käynyt Australiassa?",
     "Have you ever visited Australia?"
    ],
    [
     "B",
     "Olen käynyt Australiassa kolme kertaa.",
     "I've been to Australia three times."
    ],
    [
     "A",
     "Oletko käynyt Lontoossa?",
     "Have you been to London?"
    ],
    [
     "B",
     "Olen ollut siellä vain kerran.",
     "I've only been there once."
    ],
    [
     "A",
     "En ole koskaan käynyt ulkomailla.",
     "I've never traveled abroad."
    ],
    [
     "B",
     "Oletko koskaan pelannut golfia?",
     "Have you ever played golf?"
    ],
    [
     "A",
     "En ole koskaan pelannut golfia.",
     "I've never played golf."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Australia?",
     "a": [
      "Three times",
      "3 times"
     ]
    },
    {
     "q": "Has A ever been abroad?",
     "a": [
      "No",
      "Never"
     ]
    }
   ]
  },
  "text": {
   "title": "Missä olen käynyt",
   "kind": "Story",
   "paras": [
    [
     "Olen käynyt kaikkialla Euroopassa. Olen käynyt kahdesti Kiotossa. Olen käynyt Australiassa kolme kertaa.",
     "I've been everywhere in Europe. I've visited Kyoto twice. I've been to Australia three times."
    ],
    [
     "En ole ikinä ollut Afrikassa. En ole koskaan käynyt Yhdysvalloissa.",
     "I've never been to Africa. I have never been to the States."
    ],
    [
     "En ole koskaan aikaisemmin ollut laivassa. Olen jo käyttänyt kaikki rahat. En ole vielä valmistunut.",
     "I've never been on a ship before. I've already spent all my money. I haven't yet graduated."
    ]
   ],
   "qs": [
    {
     "q": "How often has the writer been to Kyoto?",
     "a": [
      "Twice",
      "two times"
     ]
    },
    {
     "q": "Which continent has the writer never visited?",
     "a": [
      "Africa"
     ]
    },
    {
     "q": "What has the writer already done with the money?",
     "a": [
      "Spent it all",
      "spent all of it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a post (50–80 words) for a travel forum about the places you have and have not visited, and ask another traveller about their experience.",
   "sub": "A good answer uses the perfect with koskaan or ikinä, counts visits with kertaa or kahdesti, and ends with an Oletko koskaan …? question.",
   "use": [
    "koskaan",
    "kahdesti",
    "ikinä"
   ],
   "model": [
    "Hei kaikki! Rakastan matkustamista, ja olen käynyt melkein kaikkialla Euroopassa. Italiassa olen käynyt ainakin viisi kertaa. Olen käynyt myös kahdesti Kiotossa, ja haluaisin mennä sinne uudelleen, koska kaupunki on niin kaunis. En ole kuitenkaan koskaan käynyt Yhdysvalloissa, enkä ole ikinä ollut Afrikassa. Ensi vuonna aion matkustaa Australiaan ensimmäistä kertaa. Oletko koskaan käynyt siellä? Mikä paikka oli mielestäsi paras, ja kuinka kauan olit siellä? Kiitos jo etukäteen!",
    "The model contrasts places visited and never visited and closes with a question that invites a reply."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Jos olisin tiennyt: unreal past conditions",
  "goal": "Talk about what would have happened if the past had been different, and express regret.",
  "can": [
   "Build an unreal past condition with jos olisi + -nut: Jos olisin tiennyt tuon, en olisi sanonut sellaista hänelle.",
   "Say what could have happened: Se olisi voinut mennä huonommin; Olisit voinut varoittaa minua.",
   "Express regret with kunpa and toivon, että: Kunpa olisit soittanut ensin."
  ],
  "words": [
   [
    "kunpa",
    "if only",
    "particle"
   ],
   [
    "varoittaa",
    "to warn",
    "v"
   ],
   [
    "epäonnistua",
    "to fail",
    "v"
   ],
   [
    "huonommin",
    "worse",
    "adv"
   ],
   [
    "järkevä",
    "reasonable, sensible",
    "adj"
   ],
   [
    "ilman",
    "without",
    "prep"
   ],
   [
    "kuvitella",
    "to imagine",
    "v"
   ],
   [
    "ystävällisempi",
    "kinder",
    "adj"
   ],
   [
    "ahkerammin",
    "harder, more diligently",
    "adv"
   ],
   [
    "sellaista",
    "such a thing",
    "phrase"
   ],
   [
    "pyytää",
    "to ask (for)",
    "v"
   ],
   [
    "apua",
    "help (partitive)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Unreal past: olisi + -nut and regrets with kunpa",
   "summary": "Both halves take olisi + -nut: Jos olisin tiennyt tuon, en olisi sanonut sellaista hänelle (Had I known that, I wouldn't have said such a thing to her).",
   "body": [
    "The **past conditional** is the conditional of **olla** (**olisin, olisit, olisi, olisimme**) + the **-nut** participle: **olisin sanonut** 'I would have said'. In an unreal past condition both the **jos** clause and the result clause use it: **Jos olisin halunnut mennä, olisin sanonut niin.**",
    "The negative uses **en / et / ei olisi** + **-nut**: **Jos olisin tiennyt tuon, en olisi sanonut sellaista hänelle.** The condition itself can be negative too: **Jos et olisi auttanut, olisin epäonnistunut.**",
    "**olisi voinut** + infinitive says what could have happened: **Se olisi voinut mennä huonommin.** As a reproach to someone: **Olisit voinut varoittaa minua.**",
    "Regret about the past uses **kunpa** + past conditional, or **toivon, että** + past conditional: **Kunpa olisit soittanut ensin.** **Toivon, että olisin ollut ystävällisempi tytölle.**"
   ],
   "ex": [
    [
     "Jos olisin tiennyt tuon, en olisi sanonut sellaista hänelle.",
     "Had I known that, I wouldn't have said such a thing to her."
    ],
    [
     "Jos Tom olisi pyytänyt minulta apua, olisin auttanut häntä.",
     "If Tom had asked me for help, I would've helped him."
    ],
    [
     "Olisin tullut, jos ei olisi satanut.",
     "I would have come if it hadn't rained."
    ],
    [
     "Kunpa olisit soittanut ensin.",
     "I wish you'd called first."
    ],
    [
     "Se olisi voinut mennä huonommin.",
     "It could've been worse."
    ],
    [
     "Toivon, että olisin ollut ystävällisempi tytölle.",
     "I wish I had treated the girl more kindly."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: If I'd wanted to go, I would've said so.",
     [
      "Jos olisin halunnut mennä, olisin sanonut niin."
     ]
    ],
    [
     "Say in Finnish: I wish you'd called first.",
     [
      "Kunpa olisit soittanut ensin."
     ]
    ],
    [
     "Say in Finnish: You could've warned me.",
     [
      "Olisit voinut varoittaa minua."
     ]
    ],
    [
     "Say in Finnish: It could've been worse.",
     [
      "Se olisi voinut mennä huonommin."
     ]
    ],
    [
     "Say in Finnish: Had it not been for your help, I would have failed.",
     [
      "Jos et olisi auttanut, olisin epäonnistunut."
     ]
    ],
    [
     "Say in Finnish: A reasonable person wouldn't have done that.",
     [
      "Järkevä ihminen ei olisi tehnyt tuota."
     ]
    ]
   ],
   "mistake": [
    "Jos olisin tiennyt tuon, en sanonut sellaista hänelle.",
    "Jos olisin tiennyt tuon, en olisi sanonut sellaista hänelle.",
    "In an unreal past condition the result clause also takes olisi + -nut; en sanonut would report what actually happened."
   ]
  },
  "dialogue": {
   "title": "Miksi et tullut?",
   "lines": [
    [
     "A",
     "Miksi et tullut?",
     "Why didn't you come?"
    ],
    [
     "B",
     "Olisin tullut, jos ei olisi satanut.",
     "I would have come if it hadn't rained."
    ],
    [
     "A",
     "Olisit voinut varoittaa minua.",
     "You could've warned me."
    ],
    [
     "B",
     "Olisi ollut kiva, jos olisit vähän varoittanut.",
     "A little warning would've been nice."
    ],
    [
     "A",
     "Jos Tom olisi pyytänyt minulta apua, olisin auttanut häntä.",
     "If Tom had asked me for help, I would've helped him."
    ],
    [
     "B",
     "Se olisi voinut mennä huonommin.",
     "It could've been worse."
    ],
    [
     "A",
     "Kunpa olisit tullut meidän mukaamme.",
     "I wish you had come with us."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B come?",
     "a": [
      "Because it rained",
      "it was raining"
     ]
    },
    {
     "q": "What does A say B could have done?",
     "a": [
      "Warned A",
      "given a warning"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a reflective paragraph (70–100 words) about a past decision you regret: what you did, what would have happened otherwise, and what you wish now.",
   "sub": "A good answer contains at least one full jos … olisi + -nut sentence, one olisi voinut sentence and one wish with kunpa or toivon, että.",
   "use": [
    "kunpa",
    "huonommin"
   ],
   "model": [
    "Kadun vieläkin sitä, että lopetin opinnot kesken. Olin silloin kaksikymmentävuotias, ja sain hyvän työpaikan ulkomailta. Halusin lähteä heti, enkä kuunnellut ketään. Jos olisin odottanut vuoden, olisin saanut opinnot valmiiksi. Olisin voinut lähteä ulkomaille myöhemminkin. Jos olisin tiennyt, miten vaikeaa on opiskella työn ohella, en olisi tehnyt sellaista päätöstä. Kunpa olisin kysynyt neuvoa vanhemmiltani! Kaikki olisi tietysti voinut mennä paljon huonommin, sillä opin uuden kielen ja tapasin vaimoni. Silti toivon, että lapseni ajattelevat asioita pidempään kuin minä.",
    "The model combines a regret, two unreal conditions, a wish with kunpa, a consoling olisi voinut and a hope for the future with toivon, että."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Anna minun auttaa: letting, telling and asking",
  "goal": "Say who let, told, asked or made someone do something.",
  "can": [
   "Let someone act with antaa + genitive + infinitive: Tomi antoi Marin maksaa laskun.",
   "Report requests and orders with pyytää / käskeä + partitive + -maan: Pyysin Tomia soittamaan kitaraa.",
   "Say someone was made to act with pakottaa + -maan: Tom pakotti minut nousemaan ylös sängystä."
  ],
  "words": [
   [
    "antaa",
    "to let; to give",
    "v"
   ],
   [
    "käskeä",
    "to tell, order",
    "v"
   ],
   [
    "pakottaa",
    "to force, make",
    "v"
   ],
   [
    "neuvoa",
    "to advise",
    "v"
   ],
   [
    "allekirjoittaa",
    "to sign",
    "v"
   ],
   [
    "lasku",
    "bill",
    "n"
   ],
   [
    "kitara",
    "guitar",
    "n"
   ],
   [
    "kunnolla",
    "properly",
    "adv"
   ],
   [
    "keskittyä",
    "to concentrate",
    "v"
   ],
   [
    "levätä",
    "to rest",
    "v"
   ],
   [
    "sängystä",
    "out of bed",
    "phrase"
   ],
   [
    "ravintolassa",
    "at the restaurant",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Letting and making people act: antaa, käskeä, pyytää, pakottaa",
   "summary": "antaa takes the genitive and the basic infinitive: Tomi antoi Marin maksaa laskun (Tom let Mary pay the bill).",
   "body": [
    "**antaa** 'let' puts the person who acts in the **genitive** and the action in the basic infinitive: **Tomi antoi Marin maksaa laskun.** With pronouns: **Anna minun auttaa.** **Anna hänen puhua.** **En anna sinun lähteä.**",
    "**pyytää** 'ask' and **käskeä** 'tell' usually take the person in the **partitive** and the action in the **-maan** form: **Pyysin Tomia soittamaan kitaraa.** **Isäni pyysi minua avaamaan oven.** **Käskin teitä menemään.**",
    "**käskeä** also appears with the genitive + basic infinitive, like **antaa**: **Äitini käski minun käyttäytyä kunnolla.** **Käskin sinun allekirjoittaa asiakirjan.** Learn both patterns from these sentences.",
    "**pakottaa** 'force, make' takes the person as a total object and the **-maan** form: **Tom pakotti minut nousemaan ylös sängystä.** **neuvoa** 'advise' follows the partitive pattern: **Hän neuvoi häntä menemään poliisin luo.**"
   ],
   "ex": [
    [
     "Tomi antoi Marin maksaa laskun.",
     "Tom let Mary pay the bill."
    ],
    [
     "Anna minun auttaa.",
     "Let me help you."
    ],
    [
     "Pyysin Tomia soittamaan kitaraa.",
     "I asked Tom to play the guitar."
    ],
    [
     "Käskin teitä menemään.",
     "I told you to leave."
    ],
    [
     "Äitini käski minun käyttäytyä kunnolla.",
     "My mother told me I have to behave myself."
    ],
    [
     "Tom pakotti minut nousemaan ylös sängystä.",
     "Tom made me get out of bed."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: Let him talk.",
     [
      "Anna hänen puhua."
     ]
    ],
    [
     "Say in Finnish: Tom let Mary pay the bill.",
     [
      "Tomi antoi Marin maksaa laskun."
     ]
    ],
    [
     "Say in Finnish: I asked Tom to play the guitar.",
     [
      "Pyysin Tomia soittamaan kitaraa."
     ]
    ],
    [
     "Say in Finnish: My father asked me to open the door.",
     [
      "Isäni pyysi minua avaamaan oven."
     ]
    ],
    [
     "Say in Finnish: Tom made me get out of bed.",
     [
      "Tom pakotti minut nousemaan ylös sängystä."
     ]
    ],
    [
     "Say in Finnish: I won't let you leave.",
     [
      "En anna sinun lähteä."
     ]
    ]
   ],
   "mistake": [
    "Pyysin Tomia soittaa kitaraa.",
    "Pyysin Tomia soittamaan kitaraa.",
    "After pyytää + partitive the action takes the -maan form; the basic infinitive goes with antaa + genitive."
   ]
  },
  "dialogue": {
   "title": "Kuka käski?",
   "lines": [
    [
     "A",
     "Anna minun auttaa.",
     "Let me help you."
    ],
    [
     "B",
     "Anna kun mietin hetken.",
     "Let me think for a while."
    ],
    [
     "A",
     "Tom pyysi minua pitämään huolta Marysta.",
     "Tom asked me to look after Mary."
    ],
    [
     "B",
     "Hän käski minun tavata hänet ravintolassa.",
     "He told me to meet him at the restaurant."
    ],
    [
     "A",
     "Tomi antoi Marin maksaa laskun.",
     "Tom let Mary pay the bill."
    ],
    [
     "B",
     "Anna minun keskittyä.",
     "Let me concentrate."
    ],
    [
     "A",
     "Anna minun levätä vähän.",
     "Let me rest a bit."
    ]
   ],
   "qs": [
    {
     "q": "Where was B told to meet Tom?",
     "a": [
      "At the restaurant",
      "in a restaurant"
     ]
    },
    {
     "q": "Who paid the bill?",
     "a": [
      "Mary",
      "Mari"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Oppiminen vaatii aikaa: verbs as nouns with -minen",
  "goal": "Talk about activities as things, with the -minen noun and its genitive object.",
  "can": [
   "Turn a verb into a noun with -minen: puhuminen, oppiminen, lukeminen.",
   "Put the object before it in the genitive: Ranskan puhuminen, Sen tekeminen.",
   "Read and write rules and signs: Uiminen kielletty; Kirjastossa puhuminen ei ole sallittua."
  ],
  "words": [
   [
    "oppiminen",
    "learning",
    "n"
   ],
   [
    "puhuminen",
    "speaking, talking",
    "n"
   ],
   [
    "lukeminen",
    "reading",
    "n"
   ],
   [
    "tekeminen",
    "doing",
    "n"
   ],
   [
    "ajaminen",
    "driving",
    "n"
   ],
   [
    "uiminen",
    "swimming",
    "n"
   ],
   [
    "oleminen",
    "being, staying",
    "n"
   ],
   [
    "valittaminen",
    "complaining",
    "n"
   ],
   [
    "kielletty",
    "forbidden",
    "adj"
   ],
   [
    "sallittua",
    "allowed",
    "adj"
   ],
   [
    "vaatia",
    "to require",
    "v"
   ],
   [
    "kärsivällisyys",
    "patience",
    "n"
   ],
   [
    "vaarallinen",
    "dangerous",
    "adj"
   ],
   [
    "vakava",
    "serious",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: the -minen noun",
   "summary": "A verb becomes a noun with -minen: Ranskan puhuminen on todella hauskaa (Speaking French is a lot of fun).",
   "body": [
    "Finnish turns a verb into a noun with **-minen**: **puhua → puhuminen**, **oppia → oppiminen**, **lukea → lukeminen**, **tehdä → tekeminen**. The noun names the activity: **Lukeminen tekee minut onnelliseksi.**",
    "The verb's object comes **before** the noun in the **genitive -n**: **Ranskan puhuminen on todella hauskaa.** **Vieraan kielen oppiminen vaatii kärsivällisyyttä.** **Sen tekeminen maksaa paljon.**",
    "A place or manner also goes before it, in its usual case: **Kirjastossa puhuminen ei ole sallittua.** **Humalassa ajaminen on vakava ongelma.** **Kotona oleminen on tylsää.**",
    "Short notices use the noun with **kielletty** and no verb: **Uiminen kielletty.** After **Lopeta** (stop) the noun stays in its basic form: **Lopeta valittaminen.**"
   ],
   "ex": [
    [
     "Ranskan puhuminen on todella hauskaa.",
     "Speaking French is a lot of fun."
    ],
    [
     "Vieraan kielen oppiminen vaatii kärsivällisyyttä.",
     "Learning a foreign language requires patience."
    ],
    [
     "Lukeminen tekee minut onnelliseksi.",
     "Reading makes me happy."
    ],
    [
     "Uiminen kielletty.",
     "No swimming."
    ],
    [
     "Kirjastossa puhuminen ei ole sallittua.",
     "Talking in the library isn't allowed."
    ],
    [
     "Lopeta valittaminen.",
     "Stop complaining."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: Learning Finnish takes time.",
     [
      "Suomen kielen oppiminen vaatii aikaa."
     ]
    ],
    [
     "Say in Finnish: Reading makes me happy.",
     [
      "Lukeminen tekee minut onnelliseksi."
     ]
    ],
    [
     "Write the sign in Finnish: No swimming.",
     [
      "Uiminen kielletty."
     ]
    ],
    [
     "Say in Finnish to one person: Stop complaining.",
     [
      "Lopeta valittaminen."
     ]
    ],
    [
     "Say in Finnish: Speaking English is not easy.",
     [
      "Englannin puhuminen ei ole helppoa."
     ]
    ],
    [
     "Say in Finnish: Drunken driving is a serious problem.",
     [
      "Humalassa ajaminen on vakava ongelma."
     ]
    ]
   ],
   "mistake": [
    "Ranska puhuminen on todella hauskaa.",
    "Ranskan puhuminen on todella hauskaa.",
    "The object of a -minen noun stands before it in the genitive -n."
   ]
  },
  "dialogue": {
   "title": "Kirjastossa",
   "lines": [
    [
     "A",
     "Kirjastossa puhuminen ei ole sallittua.",
     "Talking in the library isn't allowed."
    ],
    [
     "B",
     "Anteeksi. Ranskan puhuminen on minulle hyvin vaikeaa.",
     "Sorry. Speaking French is very difficult for me."
    ],
    [
     "A",
     "Ranskan oppiminen vaatii aikaa.",
     "Learning French takes time."
    ],
    [
     "B",
     "Lukeminen tekee minut onnelliseksi.",
     "Reading makes me happy."
    ],
    [
     "A",
     "Kotona oleminen on tylsää.",
     "Staying home isn't fun."
    ],
    [
     "B",
     "Auton ajaminen on todella hauskaa.",
     "It is a lot of fun to drive a car."
    ]
   ],
   "qs": [
    {
     "q": "What is not allowed in the library?",
     "a": [
      "Talking",
      "speaking"
     ]
    },
    {
     "q": "What makes B happy?",
     "a": [
      "Reading"
     ]
    }
   ]
  },
  "text": {
   "title": "Kielen oppiminen",
   "kind": "Article",
   "paras": [
    [
     "Vieraan kielen oppiminen vaatii kärsivällisyyttä. Suomen kielen oppiminen vaatii aikaa. Ranskan puhuminen on minulle hyvin vaikeaa.",
     "Learning a foreign language requires patience. Learning Finnish takes time. Speaking French is very difficult for me."
    ],
    [
     "Lukeminen tekee minut onnelliseksi. Englannin puhuminen ei ole helppoa. Ranskan puhuminen on todella hauskaa.",
     "Reading makes me happy. Speaking English is not easy. Speaking French is a lot of fun."
    ],
    [
     "Kirjastossa puhuminen ei ole sallittua. Maryn vanhemmat sanoivat hänelle, että tulella leikkiminen on vaarallista.",
     "Talking in the library isn't allowed. Mary's parents told her that playing with fire was dangerous."
    ]
   ],
   "qs": [
    {
     "q": "What does learning a foreign language require?",
     "a": [
      "Patience"
     ]
    },
    {
     "q": "What makes the writer happy?",
     "a": [
      "Reading"
     ]
    },
    {
     "q": "What did Mary's parents say was dangerous?",
     "a": [
      "Playing with fire"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Hän oli jo lähtenyt: narrating with the pluperfect",
  "goal": "Tell a story that steps back in time, marking what had happened before a past moment.",
  "can": [
   "Form the pluperfect with oli + -nut: Tomi oli unohtanut sen; Jotkut heistä olivat tulleet kuudelta.",
   "Place an earlier event inside a past story: Hän oli juuri tullut kotiin kun soitin.",
   "Report earlier events after a past verb: Kysyin Tomilta minne hän oli mennyt."
  ],
  "words": [
   [
    "unohtaa",
    "to forget",
    "v"
   ],
   [
    "huomata",
    "to notice",
    "v"
   ],
   [
    "myöntää",
    "to admit",
    "v"
   ],
   [
    "väittää",
    "to claim",
    "v"
   ],
   [
    "kadottaa",
    "to lose",
    "v"
   ],
   [
    "tapahtua",
    "to happen",
    "v"
   ],
   [
    "sairastua",
    "to fall ill",
    "v"
   ],
   [
    "samanlainen",
    "similar, the same kind of",
    "adj"
   ],
   [
    "niinpä",
    "so, thus",
    "adv"
   ],
   [
    "juuri",
    "just",
    "adv"
   ],
   [
    "lipputoimistoon",
    "to the ticket office",
    "phrase"
   ],
   [
    "ihmetteli",
    "wondered",
    "v"
   ],
   [
    "lahjuksia",
    "bribes (partitive)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Shifting back in time: the pluperfect oli + -nut",
   "summary": "The past of olla + -nut marks an earlier past: Hän oli juuri tullut kotiin kun soitin (He had just come home when I called).",
   "body": [
    "The **pluperfect** is the past tense of **olla** + the **-nut** participle: **olin unohtanut** 'I had forgotten', **oli mennyt**, plural **olivat tulleet**. It marks an event that came **before** another past event: **Kyllä. Hän oli juuri tullut kotiin kun soitin.**",
    "In a narrative it lets you step back from the main line: **Kun tulin lipputoimistoon kahdeksalta aamulla, siellä oli jo monta ihmistä. Jotkut heistä olivat tulleet kuudelta.** The main line is in the imperfect (**tulin**), the background in the pluperfect (**olivat tulleet**).",
    "After a past verb of saying, asking or noticing, an earlier event takes the pluperfect: **Kysyin Tomilta minne hän oli mennyt.** **Tom huomasi, että Mari oli itkenyt.** **Hän myönsi, että oli ottanut lahjuksia.**",
    "The negative uses **ei ollut** + **-nut**: **Tom ei ollut huomannut, että Mari oli jo mennyt kotiin.** With **koska** it gives the earlier cause: **Työ oli helppoa, koska olin tehnyt samanlaisia töitä aikaisemminkin.**"
   ],
   "ex": [
    [
     "Kyllä. Hän oli juuri tullut kotiin kun soitin.",
     "Yes. He had just come home when I called."
    ],
    [
     "Olin unohtanut, kuinka kaunis sinä olet.",
     "I had forgotten how beautiful you are."
    ],
    [
     "Tom ei ollut huomannut, että Mari oli jo mennyt kotiin.",
     "Tom wasn't aware that Mary had already gone home."
    ],
    [
     "Työ oli helppoa, koska olin tehnyt samanlaisia töitä aikaisemminkin.",
     "I found the work easy, since I had done that kind of work before."
    ],
    [
     "Heti kun hän oli mennyt sinne, hän sairastui.",
     "No sooner had she gone there than she was taken ill."
    ],
    [
     "Tom huomasi, että Mari oli itkenyt.",
     "Tom could tell that Mary had been crying."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: Tom had forgotten it.",
     [
      "Tomi oli unohtanut sen."
     ]
    ],
    [
     "Say in Finnish: I had lost my pen.",
     [
      "Olin kadottanut kynäni."
     ]
    ],
    [
     "Say in Finnish: I asked Tom where he had gone.",
     [
      "Kysyin Tomilta minne hän oli mennyt."
     ]
    ],
    [
     "Say in Finnish: He admitted he had taken bribes.",
     [
      "Hän myönsi, että oli ottanut lahjuksia."
     ]
    ],
    [
     "Say in Finnish: We were worried something had happened.",
     [
      "Olimme huolissamme että jotakin oli tapahtunut."
     ]
    ],
    [
     "Say in Finnish: Tom could tell that Mary had been crying.",
     [
      "Tom huomasi, että Mari oli itkenyt."
     ]
    ]
   ],
   "mistake": [
    "Tom huomasi, että Mari on itkenyt.",
    "Tom huomasi, että Mari oli itkenyt.",
    "After a past verb such as huomasi, an earlier event takes the pluperfect oli + -nut, not the present perfect on + -nut."
   ]
  },
  "dialogue": {
   "title": "Mitä oli tapahtunut?",
   "lines": [
    [
     "A",
     "Tom halusi tietää, mitä oli tapahtunut.",
     "Tom wanted to know what had happened."
    ],
    [
     "B",
     "Tom huomasi, että Mari oli itkenyt.",
     "Tom could tell that Mary had been crying."
    ],
    [
     "A",
     "Tomi ihmetteli, mikä oli tehnyt Marin niin surulliseksi.",
     "Tom wondered what had made Mary so unhappy."
    ],
    [
     "B",
     "Olimme huolissamme että jotakin oli tapahtunut.",
     "We were worried something had happened."
    ],
    [
     "A",
     "Tom ei ollut huomannut, että Mari oli jo mennyt kotiin.",
     "Tom wasn't aware that Mary had already gone home."
    ],
    [
     "B",
     "Tom oli ollut väärässä paikassa väärään aikaan.",
     "Tom had been in the wrong place at the wrong time."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom notice about Mary?",
     "a": [
      "That she had been crying",
      "she had cried"
     ]
    },
    {
     "q": "Where had Mary gone?",
     "a": [
      "Home",
      "she had gone home"
     ]
    }
   ]
  },
  "text": {
   "title": "Liian myöhään",
   "kind": "Story",
   "paras": [
    [
     "Kun tulin lipputoimistoon kahdeksalta aamulla, siellä oli jo monta ihmistä. Jotkut heistä olivat tulleet kuudelta. Niinpä en saanut Peterille lupaamiani lippuja.",
     "When I came to the ticket office at 8 in the morning there were many people there already. Some of them had come at 6. So I didn't get the tickets I had promised Peter."
    ],
    [
     "Olin mennyt käymään kaupungissa sinä päivänä, mutta palasin kello 2.40 kello 3.36 junan sijasta, mikä on tavallinen junani. Kun astuin sisään taloon, sisäkkö juoksi eteishalliin säikähtänyt ilme kasvoillaan.",
     "I had gone into town on that day, but I returned by the 2.40 instead of the 3.36, which is my usual train. As I entered the house the maid ran into the hall with a startled face."
    ],
    [
     "Olimme huolissamme että jotakin oli tapahtunut. Kuulin heidän sanovan, että labrassa oli tapahtunut jotain.",
     "We were worried something had happened. I heard them say something had happened in the lab."
    ]
   ],
   "qs": [
    {
     "q": "When had some people come to the ticket office?",
     "a": [
      "At six",
      "at 6"
     ]
    },
    {
     "q": "Which train did the narrator take home?",
     "a": [
      "The 2.40",
      "an earlier train than usual"
     ]
    },
    {
     "q": "Where had something happened?",
     "a": [
      "In the lab",
      "lab"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an account (100–130 words) of a day when you arrived somewhere and found that things had already happened before you came.",
   "sub": "A good answer keeps the main events in the imperfect, steps back with the pluperfect (oli / olivat + -nut) and links the two with kun or koska.",
   "use": [
    "niinpä",
    "tapahtua"
   ],
   "model": [
    "Olin luvannut ostaa Peterille ja minulle liput lauantain konserttiin. Kun tulin lipputoimistoon kahdeksalta aamulla, luulin olevani ensimmäinen. Siellä oli kuitenkin jo monta ihmistä. Jotkut heistä olivat tulleet kuudelta, ja eräs nainen oli tuonut mukanaan jopa tuolin. Odotin kaksi tuntia sateessa, koska olin unohtanut sateenvarjoni kotiin. Kun vihdoin pääsin sisään, viimeiset liput oli juuri myyty. Niinpä en saanut Peterille lupaamiani lippuja. Soitin hänelle heti, mutta hän ei vastannut koko päivänä. Olin huolissani ja pelkäsin, että hänelle oli tapahtunut jotakin. Kun illalla menin hänen luokseen, hän avasi oven ja nauroi. Hän oli unohtanut puhelimensa töihin, eikä hän ollut edes huomannut sitä. Sitä paitsi hänen siskonsa oli ostanut meille liput netistä jo edellisenä päivänä.",
    "The model keeps two time layers apart: the day itself in the imperfect, what had come before in the pluperfect (olivat tulleet, oli tuonut, oli myyty, oli ostanut)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Toisin sanoen: clarifying and summing up",
  "goal": "Ask what something means, rephrase a point and sum up.",
  "can": [
   "Talk about meaning with tarkoittaa: Tämä sana tarkoittaa useita eri asioita; Mitä tarkoitat?",
   "Rephrase with toisin sanoen and ask Voiko sen muotoilla toisin?",
   "Sum up with lyhyesti sanottuna and kaiken kaikkiaan."
  ],
  "words": [
   [
    "tarkoittaa",
    "to mean",
    "v"
   ],
   [
    "toisin sanoen",
    "in other words",
    "phrase"
   ],
   [
    "lyhyesti sanottuna",
    "in short",
    "phrase"
   ],
   [
    "kaiken kaikkiaan",
    "all things considered; in total",
    "phrase"
   ],
   [
    "muotoilla",
    "to phrase, formulate",
    "v"
   ],
   [
    "toisin",
    "differently",
    "adv"
   ],
   [
    "sana",
    "word",
    "n"
   ],
   [
    "tulos",
    "result",
    "n"
   ],
   [
    "lahjakas",
    "talented",
    "adj"
   ],
   [
    "hölmö",
    "fool",
    "n"
   ],
   [
    "tarkoituksella",
    "on purpose",
    "adv"
   ],
   [
    "päätarkoitusta",
    "main purpose (partitive)",
    "n"
   ],
   [
    "eri",
    "different",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Clarifying meaning and summing up: tarkoittaa, toisin sanoen, lyhyesti sanottuna",
   "summary": "Rephrase with toisin sanoen: Toisin sanoen, olet hölmö (In other words, you're a fool).",
   "body": [
    "**tarkoittaa** 'mean' is used both for words and for speakers: **Tämä sana tarkoittaa useita eri asioita.** **Tarkoitan, että rakastan sinua.** To check someone's meaning, ask **Mitä tarkoitat?** or **Tarkoitatko minua?**",
    "To deny a conclusion, say **se ei tarkoita, että** … and put the rejected conclusion in the **conditional**: **Vain koska hän pitää maalaamisesta, niin se ei tarkoita, että hän olisi hyvä siinä.** A simpler version keeps the indicative: **Tämä ei tarkoita sitä etten ole onnellinen.**",
    "**Toisin sanoen** introduces a rephrasing of what was just said: **Toisin sanoen, olet hölmö.** To ask for one, say **Voiko sen muotoilla toisin?**",
    "**Lyhyesti sanottuna** sums up in a sentence: **Lyhyesti sanottuna hän on lahjakas mies.** **Kaiken kaikkiaan** weighs everything together: **Kaiken kaikkiaan hän on melko hyvä vaimo.** With numbers it means 'in total': **Kaiken kaikkiaan perheessäni on yhdeksän henkeä.**"
   ],
   "ex": [
    [
     "Tämä sana tarkoittaa useita eri asioita.",
     "This word means several different things."
    ],
    [
     "Tarkoitan, että rakastan sinua.",
     "What I mean is that I love you."
    ],
    [
     "Vain koska hän pitää maalaamisesta, niin se ei tarkoita, että hän olisi hyvä siinä.",
     "Just because he likes painting doesn't mean he's good at painting."
    ],
    [
     "Toisin sanoen, olet hölmö.",
     "In other words, you're a fool."
    ],
    [
     "Lyhyesti sanottuna hän on lahjakas mies.",
     "In short, he is a man of great ability."
    ],
    [
     "Kaiken kaikkiaan hän on melko hyvä vaimo.",
     "All things considered, she is a fairly good wife."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: In other words, you're a fool.",
     [
      "Toisin sanoen, olet hölmö."
     ]
    ],
    [
     "Say in Finnish: In short, he is a man of great ability.",
     [
      "Lyhyesti sanottuna hän on lahjakas mies."
     ]
    ],
    [
     "Say in Finnish: This word means several different things.",
     [
      "Tämä sana tarkoittaa useita eri asioita."
     ]
    ],
    [
     "Ask in Finnish: Can it be phrased in another way?",
     [
      "Voiko sen muotoilla toisin?"
     ]
    ],
    [
     "Say in Finnish: What I mean is that I love you.",
     [
      "Tarkoitan, että rakastan sinua."
     ]
    ],
    [
     "Say in Finnish: It doesn't mean what you think it means.",
     [
      "Se ei tarkoita sitä mitä luulet."
     ]
    ]
   ],
   "mistake": [
    "Se ei tarkoita, että hän on hyvä siinä.",
    "Se ei tarkoita, että hän olisi hyvä siinä.",
    "When se ei tarkoita, että rejects a conclusion, the corpus sentences put that conclusion in the conditional (olisi)."
   ]
  },
  "dialogue": {
   "title": "Kokouksessa",
   "lines": [
    [
     "A",
     "Ei unohdeta tämän tapaamisen päätarkoitusta.",
     "Let's not forget the main purpose of this meeting."
    ],
    [
     "B",
     "Mitä tarkoitat?",
     "What do you mean?"
    ],
    [
     "A",
     "Tämä tulos tarkoittaa, että vastoin ennakko-odotuksia, muuttujien määrä ei vaikuta prosessointinopeuteen.",
     "This result means, contrary to prior expectations, that the number of variables does not affect the processing speed."
    ],
    [
     "B",
     "Voiko sen muotoilla toisin?",
     "Can it be phrased in another way?"
    ],
    [
     "A",
     "Toisin sanoen muuttujien määrä ei vaikuta.",
     "In other words, the number of variables does not matter."
    ],
    [
     "B",
     "Tiedän mitä tarkoitat.",
     "I know what you mean."
    ]
   ],
   "qs": [
    {
     "q": "What does the result show about the number of variables?",
     "a": [
      "It does not affect the processing speed",
      "it has no effect on speed"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "Phrase it another way",
      "rephrase it"
     ]
    }
   ]
  },
  "text": {
   "title": "Mitä sana tarkoittaa?",
   "kind": "Opinion",
   "paras": [
    [
     "Filosofia on kreikan sana, joka tarkoittaa viisauden rakastamista. Tämä sana tarkoittaa useita eri asioita.",
     "'Philosophy' is a Greek word that means the love of wisdom. This word means several different things."
    ],
    [
     "”Epälineaarinen” ei todellakaan tarkoita ”epäkonveksia”. Vain koska hän pitää maalaamisesta, niin se ei tarkoita, että hän olisi hyvä siinä.",
     "\"Nonlinear\" does NOT mean \"nonconvex\". Just because he likes painting doesn't mean he's good at painting."
    ],
    [
     "Toisin sanoen sana ei aina tarkoita sitä mitä luulet. Lyhyesti sanottuna: kysy, mitä se tarkoittaa.",
     "In other words, a word does not always mean what you think. In short: ask what it means."
    ]
   ],
   "qs": [
    {
     "q": "What does the word 'philosophy' mean?",
     "a": [
      "The love of wisdom",
      "love of wisdom"
     ]
    },
    {
     "q": "What does the writer advise in the end?",
     "a": [
      "To ask what a word means",
      "ask what it means"
     ]
    }
   ]
  }
 }
]);
