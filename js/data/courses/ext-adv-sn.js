import { advBlock } from './_adv.js';

// Shona B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SN = advBlock('sn', 24, [
 {
  "level": "A1",
  "title": "Chakadini? Describing things",
  "goal": "Ask what a thing or place is like with -kadini? and describe it with an adjective that agrees with the noun.",
  "can": [
   "Ask Mune imba yakadini? and Chitoro chenyu chakadini?",
   "Describe with chikuru, mikuru, hombe and chitsva",
   "Make the adjective agree with its noun: chitoro chikuru, mipanda mikuru"
  ],
  "words": [
   [
    "chitoro",
    "store, shop",
    "n"
   ],
   [
    "chivakwa",
    "building",
    "n"
   ],
   [
    "mipanda",
    "rooms",
    "n"
   ],
   [
    "chakadini?",
    "what is it like? (chi- nouns)",
    "phrase"
   ],
   [
    "yakadini?",
    "what is it like? what are they like? (imba, mi- nouns)",
    "phrase"
   ],
   [
    "chikuru",
    "large (with chi- nouns)",
    "adj"
   ],
   [
    "mikuru",
    "large (with mi- nouns)",
    "adj"
   ],
   [
    "chihombe",
    "very big (with chi- nouns)",
    "adj"
   ],
   [
    "hombe",
    "big",
    "adj"
   ],
   [
    "chitsva",
    "new (with chi- nouns)",
    "adj"
   ],
   [
    "chedu",
    "our (with chi- nouns)",
    "adj"
   ],
   [
    "chenyu",
    "your, plural or polite (with chi- nouns)",
    "adj"
   ],
   [
    "mitatu",
    "three (with mi- nouns)",
    "adj"
   ],
   [
    "pasirose",
    "in the whole world",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Describing things: -kadini? and agreeing adjectives",
   "summary": "Ask Chitoro chenyu chakadini? (What is your store like?) and answer Chitoro chedu chikuru. (Our store is large.)",
   "body": [
    "To ask what something is like, Shona puts **-kadini?** after the noun, and the front of that word changes to match the noun. **Chitoro chenyu chakadini?** (What is your store like?) has **cha-** because **chitoro** is a chi- noun; **Mipanda yakadini?** (What are the rooms like?) has **ya-** to match the mi- noun **mipanda**.",
    "**Imba** (house) also takes **ya-**: **Mune imba yakadini?** means What sort of house do you have? For a person the form is **wa-**: **Wakadini mukunda?** asks How is your daughter?",
    "Adjectives come after the noun (Shona puts the adjective after the noun) and carry the noun's prefix. In **Chitoro chedu chikuru** (Our store is large) the root **-kuru** takes **chi-** to agree with **chitoro**; with **mipanda** the same root becomes **mikuru**: **Mipanda mikuru** (The rooms are large). No separate word for is is needed.",
    "Possessives agree in the same way: **chedu** (our) and **chenyu** (your) both start with **che-** because they belong to a chi- noun. The same agreement gives **chivakwa chihombe** (a very big building) in **Burj Khalifa ndicho chivakwa chihombe pasirose**."
   ],
   "ex": [
    [
     "Mipanda yakadini?",
     "What are the rooms like?"
    ],
    [
     "Chitoro chenyu chakadini?",
     "What is your store like?"
    ],
    [
     "Mune imba yakadini?",
     "What sort of house do you have?"
    ],
    [
     "Chitoro chedu chikuru.",
     "Our store is large."
    ],
    [
     "Wakadini mukunda?",
     "How is your daughter?"
    ],
    [
     "Burj Khalifa ndicho chivakwa chihombe pasirose.",
     "Burj Khalifa is the biggest building in the world."
    ]
   ],
   "drills": [
    [
     "Ask in Shona: What are the rooms like?",
     [
      "Mipanda yakadini?"
     ]
    ],
    [
     "Ask a shopkeeper politely in Shona: What is your store like?",
     [
      "Chitoro chenyu chakadini?"
     ]
    ],
    [
     "Ask in Shona: What sort of house do you have?",
     [
      "Mune imba yakadini?"
     ]
    ],
    [
     "Say in Shona: Our store is large.",
     [
      "Chitoro chedu chikuru."
     ]
    ],
    [
     "Say in Shona: The rooms are large.",
     [
      "Mipanda mikuru."
     ]
    ],
    [
     "Ask in Shona: How is your daughter?",
     [
      "Wakadini mukunda?"
     ]
    ]
   ],
   "mistake": [
    "Chitoro chedu mikuru.",
    "Chitoro chedu chikuru.",
    "The adjective must carry the chi- prefix of chitoro; mi- belongs to mi- nouns such as mipanda."
   ]
  },
  "dialogue": {
   "title": "Imba nechitoro",
   "lines": [
    [
     "A",
     "Mune imba yakadini?",
     "What sort of house do you have?"
    ],
    [
     "B",
     "Imba yangu hombe.",
     "My house is big."
    ],
    [
     "B",
     "Ine mipanda mitatu.",
     "It has three rooms."
    ],
    [
     "A",
     "Mipanda yakadini?",
     "What are the rooms like?"
    ],
    [
     "B",
     "Mipanda mikuru.",
     "The rooms are large."
    ],
    [
     "A",
     "Chitoro chenyu chakadini?",
     "What is your store like?"
    ],
    [
     "B",
     "Chitoro chedu chikuru.",
     "Our store is large."
    ],
    [
     "A",
     "Chitoro chedu chitsva.",
     "Our store is new."
    ]
   ],
   "qs": [
    {
     "q": "How many rooms does B's house have?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "What is B's store like?",
     "a": [
      "large",
      "big",
      "it is large"
     ]
    },
    {
     "q": "What does A say about A's own store?",
     "a": [
      "it is new",
      "new"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and a store you know for a new friend. Say what your house is like, how many rooms it has and what the rooms are like, then describe the store. End with a question to your friend about their house.",
   "sub": "Short sentences with agreeing adjectives (hombe, mikuru, chikuru, chitsva) and one -kadini? question.",
   "use": [
    "mipanda",
    "chitoro",
    "chikuru"
   ],
   "model": [
    "Imba yangu hombe. Ine mipanda mitatu. Mipanda mikuru. Chitoro chedu chikuru uye chitsva. Mune imba yakadini?",
    "Each adjective carries the prefix of its noun, and the question uses ya- to match imba."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Guta rinonzi Apia: describing places",
  "goal": "Say what a place is, what it is called, where it lies and what it has.",
  "can": [
   "Say what a place is with i-: Goma iguta revashanyi",
   "Give a name with rinonzi and a location with riri pa- and pedyo ne-",
   "Say what a place has with rine or ine"
  ],
  "words": [
   [
    "iguta",
    "it is a city",
    "phrase"
   ],
   [
    "rinonzi",
    "it is called (guta and other ri- nouns)",
    "phrase"
   ],
   [
    "guta guru",
    "capital city, big city",
    "phrase"
   ],
   [
    "nzvimbo",
    "place, area",
    "n"
   ],
   [
    "chitsuwa",
    "island",
    "n"
   ],
   [
    "vashanyi",
    "visitors, tourists",
    "n"
   ],
   [
    "pedyo",
    "near",
    "adv"
   ],
   [
    "nyika",
    "country",
    "n"
   ],
   [
    "nhoroondo",
    "history",
    "n"
   ],
   [
    "chiteshi chengarava",
    "harbour",
    "phrase"
   ],
   [
    "zvikepe",
    "ships, boats",
    "n"
   ],
   [
    "mazana",
    "hundreds",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing a place: i-, rinonzi, riri and rine",
   "summary": "Guta guru resamoa rinonzi Apia. (The capital of Samoa is called Apia.)",
   "body": [
    "To say what a place is, put **i-** in front of the noun; no separate word for is is needed: **Goma iguta revashanyi** (Goma is a tourist city). In the past, use **-aiva**: **Japan yaiva nyika inechitsuwa** (Japan was an island country).",
    "To give a name, use **-nonzi** (is called) with the subject prefix of the noun. **Guta** (town) takes **ri-**, so the capital of Samoa **rinonzi Apia**: **Guta guru resamoa rinonzi Apia** (The capital of Samoa is called Apia).",
    "To say where a place lies, use **-ri** (be) with a place word: **Guta iri riri pachitsuwa cheUpolu** (This town is on the island of Upolu). **Pedyo ne-** means near: Goma lies **pedyo neRwanda** (near Rwanda).",
    "To say what a place has, use **-ne** (with, have) with the noun's prefix: **rine vanhu** (it has people) for a town, and **ine** for a country: **Vatican City ine vanhu vanosvika mazana masere** (Vatican City has about eight hundred people); **Luxembourg ine nhoroondo yakareba** (Luxembourg has a long history)."
   ],
   "ex": [
    [
     "Guta guru resamoa rinonzi Apia. Guta iri riri pachitsuwa cheUpolu, uye rine vanhu vangada kusvika 40 000.",
     "Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "Goma iguta revashanyi reNyika Yakasununguka yeCongo iyo irikwekupedzisira kwemabvazuva pedyo neRwanda.",
     "Goma is a tourist city of the Democratic Republic of Congo in the far east, near Rwanda."
    ],
    [
     "Vatican City ine vanhu vanosvika mazana masere. Ndiyo nyika dikisa yakazvimiririra pasi rose uye nyika ine vanhu vashoma kupfuura dzimwe dzese.",
     "Vatican City has about 800 people. It is the smallest independent country in the world and the country with the fewest people."
    ],
    [
     "Zvino kuJapan. Japan yaiva nyika inechitsuwa, izvo zvakafanana neBritain.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "Luxembourg ine nhoroondo yakareba, asi yakava nyika yakazvimirira mugore ra1839.",
     "Luxembourg has a long history, but it became an independent country in 1839."
    ]
   ],
   "drills": [
    [
     "Say in Shona: The capital of Samoa is called Apia.",
     [
      "Guta guru resamoa rinonzi Apia."
     ]
    ],
    [
     "Say in Shona: This town is on the island of Upolu.",
     [
      "Guta iri riri pachitsuwa cheUpolu."
     ]
    ],
    [
     "Say in Shona: Vatican City has about eight hundred people.",
     [
      "Vatican City ine vanhu vanosvika mazana masere."
     ]
    ],
    [
     "Say in Shona: Luxembourg has a long history.",
     [
      "Luxembourg ine nhoroondo yakareba."
     ]
    ],
    [
     "Say in Shona: Japan was an island country.",
     [
      "Japan yaiva nyika inechitsuwa."
     ]
    ]
   ],
   "mistake": [
    "Guta guru resamoa inonzi Apia.",
    "Guta guru resamoa rinonzi Apia.",
    "Guta is a ri- noun, so the verb starts with ri-: rinonzi, riri, rine."
   ]
  },
  "dialogue": {
   "title": "Guta reApia",
   "lines": [
    [
     "A",
     "Apia iguta rei?",
     "What city is Apia?"
    ],
    [
     "B",
     "Iguta guru resamoa.",
     "It is the capital of Samoa."
    ],
    [
     "A",
     "Riri kupi?",
     "Where is it?"
    ],
    [
     "B",
     "Guta iri riri pachitsuwa cheUpolu.",
     "This town is on the island of Upolu."
    ],
    [
     "A",
     "Rine vanhu vangani?",
     "How many people does it have?"
    ],
    [
     "B",
     "Rine vanhu vangada kusvika 40 000.",
     "It has just under 40,000 people."
    ],
    [
     "A",
     "Rine nhoroondo refu here?",
     "Does it have a long history?"
    ],
    [
     "B",
     "Hongu. Apia rakatangwa kumakore ekuma 1850.",
     "Yes. Apia was founded in the 1850s."
    ]
   ],
   "qs": [
    {
     "q": "On which island is Apia?",
     "a": [
      "Upolu",
      "on Upolu"
     ]
    },
    {
     "q": "About how many people live in Apia?",
     "a": [
      "just under 40,000",
      "40,000",
      "almost 40 000"
     ]
    },
    {
     "q": "When was Apia founded?",
     "a": [
      "in the 1850s",
      "1850s"
     ]
    }
   ]
  },
  "text": {
   "title": "Apia",
   "kind": "Article",
   "paras": [
    [
     "Guta guru resamoa rinonzi Apia. Guta iri riri pachitsuwa cheUpolu, uye rine vanhu vangada kusvika 40 000.",
     "Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "Apia rakatangwa kumakore ekuma 1850 uye ndiro raiva guta hombe rinozivikanwa reSamoa kutangira muna 1959. Chiteshi chengarava chaiva nzvimbo yekumisirikidzana kwengarava dzemugungwa muna 1889 apo ngarava nomwe dzeku Germany, neUS, uye Britain dzakaramba kusiya chiteshi chengarava.",
     "Apia was founded in the 1850s and has been the official capital of Samoa since 1959. The harbour was the site of a naval standoff in 1889, when seven ships from Germany, the US and Britain refused to leave the harbour."
    ],
    [
     "Zvikepe zvese zvakanyura kunze kwechimwe chete chekuBritain. Vanhu vanoda kusvika 200 vekuGermany neAmerica vakafa.",
     "All the ships sank except one British ship. Nearly 200 Germans and Americans died."
    ]
   ],
   "qs": [
    {
     "q": "Since when has Apia been the official capital of Samoa?",
     "a": [
      "since 1959",
      "1959"
     ]
    },
    {
     "q": "How many ships refused to leave the harbour in 1889?",
     "a": [
      "seven",
      "7"
     ]
    },
    {
     "q": "How many ships did not sink?",
     "a": [
      "one",
      "one British ship"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of a town for a visitor's guide. Say what kind of town it is, where it lies, roughly how many people it has, what it has (a harbour, a long history) and who comes there.",
   "sub": "A place described with i- (iguta), -ri pedyo ne- (location), -ne (what it has) and vashanyi.",
   "use": [
    "iguta",
    "vashanyi",
    "pedyo"
   ],
   "model": [
    "Guta rangu iguta revashanyi. Riri pedyo negungwa uye rine chiteshi chengarava. Rine vanhu vangada kusvika 40 000. Rine nhoroondo refu. Vashanyi vazhinji vanouya kuno.",
    "It moves from what the town is, to where it is, to what it has, keeping ri- agreement with guta throughout."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Zvadaro: telling events in order",
  "goal": "Tell a sequence of past events with kutanga, zvadaro, zvino, -bva and -zo-.",
  "can": [
   "Open and continue a sequence with kutanga, zvadaro and zvino",
   "Use -bva + a second verb for then at once: yakabva yapinda",
   "Mark a later or final step with -zo-: chakazopedzisa"
  ],
  "words": [
   [
    "kutanga",
    "first, at first",
    "adv"
   ],
   [
    "zvadaro",
    "then, after that",
    "adv"
   ],
   [
    "zvino",
    "now, then (moving the story on)",
    "adv"
   ],
   [
    "mushure me-",
    "after",
    "prep"
   ],
   [
    "mhemberero",
    "celebrations",
    "n"
   ],
   [
    "pasiteji",
    "onto the stage, on stage",
    "phrase"
   ],
   [
    "vaimbi",
    "singers",
    "n"
   ],
   [
    "chikwata",
    "group, team",
    "n"
   ],
   [
    "bhendi",
    "band",
    "n"
   ],
   [
    "yakateverwa",
    "it was followed (by)",
    "v"
   ],
   [
    "mukurumbira",
    "fame",
    "n"
   ],
   [
    "njanji",
    "rails, railway",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: kutanga, zvadaro, -bva and -zo-",
   "summary": "Zvino Whirling Dervishes yakabva yapinda pasiteji. (Then the Whirling Dervishes took to the stage.)",
   "body": [
    "**Kutanga** (first) opens a sequence: **Kutanga, chekubatidzisa mwenje chinoda kudzimwa** (First, the light switch needs to be turned off). **Zvadaro** (after that, then) moves on to the next step: **Zvadaro, Lakkha Singh akatungamirira pakuimba bhajans** (Then Lakkha Singh took the lead in singing the bhajans).",
    "**Zvino** at the start of a sentence also moves the story on. In **Zvino Whirling Dervishes yakabva yapinda pasiteji** notice **yakabva yapinda**: the past of **-bva** followed by a second verb says what happened next. The same pattern appears in **njanji ... dzakabva dzatanga kushandiswa** (the rails then started to be used).",
    "**Mushure me-** means after: **Mushure menguva refu** (after a long time) sets the next event in time.",
    "**-zo-** inside a past verb marks a later or final step: **Chikwata ... cheFire of Anatolia ndicho chakazopedzisa** (the Fire of Anatolia group was the one that finished). To link one act to the next you can also say who followed: **Yakateverwa neIstanbul State Symphony Orchestra** (It was followed by the Istanbul State Symphony Orchestra)."
   ],
   "ex": [
    [
     "Zvadaro, Lakkha Singh akatungamirira pakuimba bhajans.",
     "Then, Lakkha Singh took the lead in singing the bhajans."
    ],
    [
     "Zvino Whirling Dervishes yakabva yapinda pasiteji.",
     "Then the Whirling Dervishes took to the stage."
    ],
    [
     "Kutanga, chekubatidzisa mwenje chinoda kudzimwa kana tambo inofanirwa kusunungurwa.",
     "First, the light switch needs to be turned off or the cable disconnected."
    ],
    [
     "Mushure menguva refu, mavhiri emapuranga akatorwa nzvimbo neesimbi. Muna 1767, njanji dzine simbi kwese dzakabva dzatanga kushandiswa.",
     "After a long time, wooden wheels were replaced by iron ones. In 1767, the first all-iron rails then came into use."
    ],
    [
     "Chikwata chinoita zvekutamba cheFire of Anatolia ndicho chakazopedzisa nemutambo we \"Troy\".",
     "To finish, the dance group Fire of Anatolia performed the show \"Troy\"."
    ]
   ],
   "drills": [
    [
     "Say in Shona: Then the Whirling Dervishes took to the stage.",
     [
      "Zvino Whirling Dervishes yakabva yapinda pasiteji."
     ]
    ],
    [
     "Say in Shona: Then, Lakkha Singh took the lead in singing the bhajans.",
     [
      "Zvadaro, Lakkha Singh akatungamirira pakuimba bhajans."
     ]
    ],
    [
     "Say in Shona: After a long time, wooden wheels were replaced by iron ones.",
     [
      "Mushure menguva refu, mavhiri emapuranga akatorwa nzvimbo neesimbi."
     ]
    ],
    [
     "Say in Shona: It was followed by the Istanbul State Symphony Orchestra.",
     [
      "Yakateverwa neIstanbul State Symphony Orchestra."
     ]
    ],
    [
     "Say in Shona: The celebrations were opened by the world-famous group Cirque du Soleil.",
     [
      "Mhemberero dzacho dzakatangwa nechikwata chinozivikanwa munyika dzese cheCirque du Soleil."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mhemberero dzacho",
   "lines": [
    [
     "A",
     "Mhemberero dzakatanga sei?",
     "How did the celebrations begin?"
    ],
    [
     "B",
     "Mhemberero dzacho dzakatangwa nechikwata chinozivikanwa munyika dzese cheCirque du Soleil.",
     "The celebrations were opened by the world-famous group Cirque du Soleil."
    ],
    [
     "A",
     "Zvadaro?",
     "And after that?"
    ],
    [
     "B",
     "Yakateverwa neIstanbul State Symphony Orchestra, bhendi reJanissary, uye vaimbi Fatih Erkoç naMüslüm Gürses.",
     "It was followed by the Istanbul State Symphony Orchestra, a Janissary band, and the singers Fatih Erkoç and Müslüm Gürses."
    ],
    [
     "A",
     "Whirling Dervishes yakapinda rini?",
     "When did the Whirling Dervishes come on?"
    ],
    [
     "B",
     "Zvino Whirling Dervishes yakabva yapinda pasiteji.",
     "Then the Whirling Dervishes took to the stage."
    ],
    [
     "B",
     "Chikwata chinoita zvekutamba cheFire of Anatolia ndicho chakazopedzisa nemutambo we \"Troy\".",
     "To finish, the dance group Fire of Anatolia performed the show \"Troy\"."
    ]
   ],
   "qs": [
    {
     "q": "Who opened the celebrations?",
     "a": [
      "Cirque du Soleil",
      "the group Cirque du Soleil"
     ]
    },
    {
     "q": "Which group finished the show?",
     "a": [
      "Fire of Anatolia",
      "the dance group Fire of Anatolia"
     ]
    }
   ]
  },
  "text": {
   "title": "Mhemberero muIstanbul",
   "kind": "Article",
   "paras": [
    [
     "Mhemberero dzacho dzakatangwa nechikwata chinozivikanwa munyika dzese cheCirque du Soleil. Yakateverwa neIstanbul State Symphony Orchestra, bhendi reJanissary, uye vaimbi Fatih Erkoç naMüslüm Gürses.",
     "The celebrations were opened by the world-famous group Cirque du Soleil. It was followed by the Istanbul State Symphony Orchestra, a Janissary band, and the singers Fatih Erkoç and Müslüm Gürses."
    ],
    [
     "Zvino Whirling Dervishes yakabva yapinda pasiteji. Mushauri ane mukurumbira wechiTurkish Sezen Aksu akashaura na Alessandro Safina tenor wekuItaly uye muimbi wechiGreek Haris Alexiou.",
     "Then the Whirling Dervishes took to the stage. The famous Turkish singer Sezen Aksu performed with the Italian tenor Alessandro Safina and the Greek singer Haris Alexiou."
    ],
    [
     "Chikwata chinoita zvekutamba cheFire of Anatolia ndicho chakazopedzisa nemutambo we \"Troy\".",
     "To finish, the dance group Fire of Anatolia performed the show \"Troy\"."
    ]
   ],
   "qs": [
    {
     "q": "Who performed straight after the opening?",
     "a": [
      "the Istanbul State Symphony Orchestra",
      "the orchestra, a Janissary band and two singers"
     ]
    },
    {
     "q": "Who sang with Sezen Aksu?",
     "a": [
      "Alessandro Safina and Haris Alexiou",
      "an Italian tenor and a Greek singer"
     ]
    },
    {
     "q": "What was the last show called?",
     "a": [
      "Troy"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Akati: reporting what people said",
  "goal": "Report statements with akati, vakati, -taura kuti and -udza ... kuti.",
  "can": [
   "Report speech with akati and vakati",
   "Use -taura kuti (say that) with the right subject prefix: yakataura kuti",
   "Say who was told with -udza ... kuti"
  ],
  "words": [
   [
    "akati",
    "he or she said",
    "v"
   ],
   [
    "vakati",
    "they said",
    "v"
   ],
   [
    "yakataura",
    "it said (an office, an expert)",
    "v"
   ],
   [
    "akaudza",
    "he or she told",
    "v"
   ],
   [
    "mapurisa",
    "police",
    "n"
   ],
   [
    "chiratidzo",
    "sign, indication",
    "n"
   ],
   [
    "hapana",
    "there is no, nothing",
    "particle"
   ],
   [
    "chakaparadzwa",
    "(anything) that was destroyed",
    "v"
   ],
   [
    "mutongi",
    "judge",
    "n"
   ],
   [
    "mutyairi",
    "driver",
    "n"
   ],
   [
    "akakuvara",
    "he or she was injured",
    "v"
   ],
   [
    "zvakanyanyisisa",
    "very seriously, extremely",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reported speech: akati, -taura kuti, -udza kuti",
   "summary": "Akati akagadzira bhero repadhoo rinoshandisa masaisai eWifi. (He said he had built a WiFi door bell.)",
   "body": [
    "**-ti** (say) introduces what someone said, and its prefix shows who spoke: **akati** (he or she said), **vakati** (they said). **Akati akagadzira bhero repadhoo** (He said he had built a door bell); **vehofisi ... vakati hapana chiratidzo cheTsunami** (the office staff said there was no sign of a tsunami).",
    "**-taura kuti** (say that) is the fuller verb: **kuti** introduces the content. The prefix agrees with the speaker: **hofisi** and **nyanzvi** are class 9 nouns, so they take **yakataura**: **Hofisi ... yakataura kuti hapana chakaparadzwa munyika yacho** (The office said that nothing was destroyed in the country).",
    "To say who was told, use **-udza** + the person + **kuti**: **Mutongi akaudza Blake kuti ...** (The judge told Blake that ...).",
    "To quote the exact words, put them in quotation marks after **akati,**: **Akati, \"Hapana chinoratidza ...\"** (She said, \"There is nothing to suggest ...\")."
   ],
   "ex": [
    [
     "Akati akagadzira bhero repadhoo rinoshandisa masaisai eWifi.",
     "He said he had built a WiFi door bell."
    ],
    [
     "Hofisi yagavhuna yakataura kuti gumi nevapfumbamwe vevakakuvara vaive mapurisa.",
     "The governor's office said that nineteen of the injured were police officers."
    ],
    [
     "Zvakare vehofisi yekuyambira Tsunami yemuPacific vakati hapana chiratidzo cheTsunami.",
     "Also the Pacific Tsunami Warning Centre said there was no sign of a tsunami."
    ],
    [
     "Hofisi inoona nezvenjodzi yeNorthern Mariana yakataura kuti hapana chakaparadzwa munyika yacho.",
     "The Northern Marianas emergency office said that nothing was destroyed in the country."
    ],
    [
     "Kare kare, imwe nyanzvi yesainzi inonzi Aristarchus yakataura kuti Solar System inotenderera zuva.",
     "Long ago, a scientist called Aristarchus said that the Solar System moves around the Sun."
    ],
    [
     "Akati, \"Hapana chinoratidza kuti pane kurwisa kunogona kuitika nekukurumidza.\"",
     "She said, \"There is nothing to suggest that an attack is expected soon.\""
    ]
   ],
   "drills": [
    [
     "Report in Shona: He said he had built a WiFi door bell.",
     [
      "Akati akagadzira bhero repadhoo rinoshandisa masaisai eWifi."
     ]
    ],
    [
     "Report in Shona: The governor's office said that nineteen of the injured were police officers.",
     [
      "Hofisi yagavhuna yakataura kuti gumi nevapfumbamwe vevakakuvara vaive mapurisa."
     ]
    ],
    [
     "Report in Shona: The Northern Marianas emergency office said that nothing was destroyed in the country.",
     [
      "Hofisi inoona nezvenjodzi yeNorthern Mariana yakataura kuti hapana chakaparadzwa munyika yacho."
     ]
    ],
    [
     "Report in Shona: Long ago, a scientist called Aristarchus said that the Solar System moves around the Sun.",
     [
      "Kare kare, imwe nyanzvi yesainzi inonzi Aristarchus yakataura kuti Solar System inotenderera zuva."
     ]
    ],
    [
     "Report in Shona with vakati: They said there was no sign of a tsunami.",
     [
      "Vakati hapana chiratidzo cheTsunami."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nhau dzanhasi",
   "lines": [
    [
     "A",
     "Mapurisa akati chii?",
     "What did the police say?"
    ],
    [
     "B",
     "Mapurisa akati hapana munhu aiva mukati memba.",
     "The police said no one was inside the apartment."
    ],
    [
     "A",
     "Mutyairi akakuvara here?",
     "Was the driver injured?"
    ],
    [
     "B",
     "Vakati aityaira akakuvara musoro zvakanyanyisisa.",
     "They said the driver was very seriously injured in the head."
    ],
    [
     "A",
     "Hofisi yakataura kuti chii?",
     "What did the office say?"
    ],
    [
     "B",
     "Hofisi yakataura kuti hapana chakaparadzwa.",
     "The office said that nothing was destroyed."
    ]
   ],
   "qs": [
    {
     "q": "Who was inside the apartment, according to the police?",
     "a": [
      "no one",
      "nobody"
     ]
    },
    {
     "q": "How was the driver hurt?",
     "a": [
      "seriously, in the head",
      "a serious head injury"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend missed the news. Write a short message reporting what the police, an office and an expert said about the day's events. Use reported speech for every statement and say who said what.",
   "sub": "Several statements introduced with akati or vakati and with yakataura kuti, each with the right subject prefix.",
   "use": [
    "mapurisa",
    "vakati",
    "yakataura"
   ],
   "model": [
    "Mapurisa akati hapana munhu aiva mukati memba. Vakati aityaira akakuvara musoro zvakanyanyisisa. Hofisi yakataura kuti hapana chakaparadzwa munyika yacho. Nyanzvi yakataura kuti hapana chiratidzo cheTsunami.",
    "Every sentence names its source and uses a reporting verb whose prefix agrees with that source."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Akamboshanya: experiences and results so far",
  "goal": "Talk about past experiences, things not yet done and results so far.",
  "can": [
   "Say someone has been somewhere with -mbo-: akamboshanya",
   "Say not yet with -sati and never with haina kumbobvira",
   "Report results so far with va- and kusvika parizvino"
  ],
  "words": [
   [
    "akamboshanya",
    "he or she had once visited",
    "v"
   ],
   [
    "amboshanda",
    "(had) once worked",
    "v"
   ],
   [
    "haasati",
    "he or she has not yet",
    "particle"
   ],
   [
    "asati",
    "before he or she (did)",
    "conj"
   ],
   [
    "kumbobvira",
    "ever (in negative sentences: never)",
    "adv"
   ],
   [
    "kusvika parizvino",
    "so far, until now",
    "phrase"
   ],
   [
    "murwere",
    "patient, sick person",
    "n"
   ],
   [
    "chirwere",
    "disease, sickness",
    "n"
   ],
   [
    "vatapwa",
    "hostages, captives",
    "n"
   ],
   [
    "vanunurwa",
    "they have been rescued",
    "v"
   ],
   [
    "vafa",
    "they have died",
    "v"
   ],
   [
    "nhamba",
    "number, figure",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experience and results: -mbo-, -sati and kusvika parizvino",
   "summary": "Murwere wacho akamboshanya kuNigeria. (The patient had been to Nigeria.)",
   "body": [
    "**-mbo-** inside a past verb says that something happened at some time, an experience: **Murwere wacho akamboshanya kuNigeria** (The patient had been to Nigeria). In **Simon ainge amboshanda nemamwe mashow** (Simon had worked on other shows) it follows **ainge** (had).",
    "For never, the corpus shows the negative **haina kumbobvira** before the verb: **nyika yeHaiti haina kumbobvira yaita dambudziko rechirwere ichi** (Haiti had never had a problem with this disease).",
    "**-sati** means not yet: **Haasati azivikanwa nevakuru kuti ndiyani** (The authorities do not yet know who he is). With **asati** at the start of a clause it means before: **Asati atanga kushandira The Simpsons** (Before he started working on The Simpsons).",
    "To report a result that holds now, Shona uses the **va-** form you met as **nda-** (just now): **Vatapwa vazhinji vanunurwa** (Many hostages have been rescued). Add **kusvika parizvino** (so far): **Vanhu vafa kusvika parizvino vava 15** (The death toll so far is 15)."
   ],
   "ex": [
    [
     "Murwere wacho akamboshanya kuNigeria, uko kwakabatwa vamwe vanhu nechirwere cheEbola.",
     "The patient had been to Nigeria, where some people have caught the Ebola virus."
    ],
    [
     "Asati atanga kushandira The Simpsons, Simon ainge amboshanda nemamwe mashow akasiyana siyana.",
     "Before The Simpsons, Simon had worked on several different shows."
    ],
    [
     "Haasati azivikanwa nevakuru kuti ndiyani, asi zvavo vachiziva kuti ari muboka rerudzi rweUighur.",
     "The authorities do not yet know who he is, although they know he is a member of the Uighur ethnic group."
    ],
    [
     "Vatapwa vazhinji vanunurwa uye vanosvika vatanhatu vataurwa kuti vanga vafa kusvika parizvino.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Mauto paainge asati avako, nyika yeHaiti haina kumbobvira yaita dambudziko rechirwere ichi kubvira kumakore ema1800.",
     "Before the troops arrived, Haiti had not had problems with this disease since the 1800s."
    ],
    [
     "Vanhu vafa kusvika parizvino vava 15 uye nhamba yacho iri kutarisirwa kuti ichawedzera.",
     "The death toll so far is 15, a figure which is expected to rise."
    ]
   ],
   "drills": [
    [
     "Say in Shona: The patient had been to Nigeria.",
     [
      "Murwere wacho akamboshanya kuNigeria."
     ]
    ],
    [
     "Say in Shona: Many hostages have been rescued.",
     [
      "Vatapwa vazhinji vanunurwa."
     ]
    ],
    [
     "Say in Shona: The authorities do not yet know who he is.",
     [
      "Haasati azivikanwa nevakuru kuti ndiyani."
     ]
    ],
    [
     "Say in Shona: Before The Simpsons, Simon had worked on several different shows.",
     [
      "Asati atanga kushandira The Simpsons, Simon ainge amboshanda nemamwe mashow akasiyana siyana."
     ]
    ],
    [
     "Say in Shona: The death toll so far is 15, a figure which is expected to rise.",
     [
      "Vanhu vafa kusvika parizvino vava 15 uye nhamba yacho iri kutarisirwa kuti ichawedzera."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mushumo wenhau",
   "lines": [
    [
     "A",
     "Murwere wacho akamboshanya kuNigeria here?",
     "Had the patient been to Nigeria?"
    ],
    [
     "B",
     "Hongu. Murwere wacho akamboshanya kuNigeria, uko kwakabatwa vamwe vanhu nechirwere cheEbola.",
     "Yes. The patient had been to Nigeria, where some people have caught Ebola."
    ],
    [
     "A",
     "Vanhu vangani vanunurwa?",
     "How many people have been rescued?"
    ],
    [
     "B",
     "Vatapwa vazhinji vanunurwa uye vanosvika vatanhatu vataurwa kuti vanga vafa kusvika parizvino.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "A",
     "Munhu akabhomba azivikanwa here?",
     "Is the bomber known?"
    ],
    [
     "B",
     "Haasati azivikanwa nevakuru kuti ndiyani.",
     "The authorities do not yet know who he is."
    ]
   ],
   "qs": [
    {
     "q": "Where had the patient been?",
     "a": [
      "Nigeria",
      "to Nigeria"
     ]
    },
    {
     "q": "How many hostages are confirmed dead so far?",
     "a": [
      "at least six",
      "six",
      "6"
     ]
    },
    {
     "q": "Do the authorities know who the bomber is?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-wanzo-: habits and how often",
  "goal": "Describe what usually happens, what used to happen and what is rarely seen.",
  "can": [
   "Say usually or often with -wanzo-: dzinowanzofa",
   "Describe past habits with -aiwanzo-: dzaiwanzoitira",
   "Say not often with hadziwanzo- and sometimes with dzimwe nguva"
  ],
  "words": [
   [
    "hove",
    "fish",
    "n"
   ],
   [
    "mhuri",
    "families, family",
    "n"
   ],
   [
    "panze",
    "outside, in the open air",
    "adv"
   ],
   [
    "hangi",
    "hangi (earth oven)",
    "n"
   ],
   [
    "kubika",
    "to cook",
    "v"
   ],
   [
    "kudya kwemanheru",
    "dinner, evening meal",
    "phrase"
   ],
   [
    "dzechinyakare",
    "traditional",
    "adj"
   ],
   [
    "mahositeri",
    "hostels",
    "n"
   ],
   [
    "mumakamuri",
    "in rooms",
    "phrase"
   ],
   [
    "dzimwe nguva",
    "other times, sometimes",
    "phrase"
   ],
   [
    "kazhinji",
    "often, usually",
    "adv"
   ],
   [
    "mitambo",
    "matches, games",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency: -wanzo-",
   "summary": "Hove dzinowanzofa nekuda kwehuvepo hwakanyanya hwetsvina mumvura. (Fish often die because of high concentrations of the toxin in the water.)",
   "body": [
    "**-wanzo-** placed after the tense prefix means usually or often: **Hove dzinowanzofa** (Fish often die) is **dzino-** + **wanzo** + **-fa**. The same slot works with a passive verb: **Hangi inowanzoshandiswa kubika kudya kwemanheru** (The hangi is usually used to cook dinner).",
    "With the past habitual **-ai-** it describes what used to happen: **Mhuri dzevaHebheru dzaiwanzoitira zvinhu zvakawanda panze** (Hebrew families usually did many things outside).",
    "In the negative, **ha-** comes first and the verb ends in **-i**: **Mhuri dzine vana hadziwanzoonekwa** (Families with children are not often seen). For not always, the corpus uses **-gara**: **mabhawa emaguta madiki haagari ari nzvimbo dzakanaka** (small-town bars are not always good places).",
    "For sometimes or at other times, use **dzimwe nguva**: **pane dzimwe nguva dzegore** (at other times of the year). **Kazhinji** (often) can open a sentence on its own, as in **Kazhinji mudzidzisi anoda kuendesa vadzidzi vake ...** (Quite often a teacher would love to take her students ...)."
   ],
   "ex": [
    [
     "Hove dzinowanzofa nekuda kwehuvepo hwakanyanya hwetsvina mumvura.",
     "Fish often die because of the high concentrations of the toxin in the water."
    ],
    [
     "Hangi inowanzoshandiswa kubika kudya kwemanheru pachishandiswa nzira dzechinyakare dzekugocha.",
     "The hangi is often used to cook a traditional roast-style dinner."
    ],
    [
     "Mhuri dzevaHebheru dzaiwanzoitira zvinhu zvakawanda panze.",
     "Hebrew families usually did many things in the open air."
    ],
    [
     "Mhuri dzine vana hadziwanzoonekwa, asi mamwe mahositeri anotendera vana mumakamuri akavanzika.",
     "Families with children are a rare sight, but some hostels do allow them in private rooms."
    ],
    [
     "Unogona kuona mitambo mishoma kuno, pane dzimwe nguva dzegore.",
     "Smaller matches can also be seen here at other times of the year."
    ],
    [
     "Chenjera: mabhawa emaguta madiki haagari ari nzvimbo dzakanaka dzekuti vashanyi vekunze kweguta vatandare.",
     "Beware: small-town bars are not always good places for visitors from out of town to hang out."
    ]
   ],
   "drills": [
    [
     "Say in Shona: Fish often die because of the high concentrations of the toxin in the water.",
     [
      "Hove dzinowanzofa nekuda kwehuvepo hwakanyanya hwetsvina mumvura."
     ]
    ],
    [
     "Say in Shona: The hangi is often used to cook a traditional roast-style dinner.",
     [
      "Hangi inowanzoshandiswa kubika kudya kwemanheru pachishandiswa nzira dzechinyakare dzekugocha."
     ]
    ],
    [
     "Say in Shona: Hebrew families usually did many things in the open air.",
     [
      "Mhuri dzevaHebheru dzaiwanzoitira zvinhu zvakawanda panze."
     ]
    ],
    [
     "Say in Shona: Families with children are not often seen.",
     [
      "Mhuri dzine vana hadziwanzoonekwa."
     ]
    ],
    [
     "Say in Shona: Smaller matches can also be seen here at other times of the year.",
     [
      "Unogona kuona mitambo mishoma kuno, pane dzimwe nguva dzegore."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pahositeri",
   "lines": [
    [
     "A",
     "Mahositeri anotendera vana here?",
     "Do hostels allow children?"
    ],
    [
     "B",
     "Mhuri dzine vana hadziwanzoonekwa, asi mamwe mahositeri anotendera vana mumakamuri akavanzika.",
     "Families with children are a rare sight, but some hostels do allow them in private rooms."
    ],
    [
     "A",
     "Kudya kwemanheru kunobikwa sei?",
     "How is dinner cooked?"
    ],
    [
     "B",
     "Hangi inowanzoshandiswa kubika kudya kwemanheru pachishandiswa nzira dzechinyakare dzekugocha.",
     "The hangi is often used to cook a traditional roast-style dinner."
    ],
    [
     "A",
     "Mitambo inoonekwa rini?",
     "When can matches be seen?"
    ],
    [
     "B",
     "Unogona kuona mitambo mishoma kuno, pane dzimwe nguva dzegore.",
     "You can see smaller matches here at other times of the year."
    ]
   ],
   "qs": [
    {
     "q": "Where can children stay in some hostels?",
     "a": [
      "in private rooms",
      "private rooms"
     ]
    },
    {
     "q": "What is often used to cook dinner?",
     "a": [
      "the hangi",
      "a hangi"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Anofanira kunge: deduction and speculation",
  "goal": "Draw conclusions about what must, may or probably did happen.",
  "can": [
   "State a confident deduction with -fanira kunge: kunofanira kunge kwakakonzerwa",
   "State a possibility with -gona kunge",
   "Say probably and perhaps with -ngangove and zvichida"
  ],
  "words": [
   [
    "anofanira kunge",
    "he or she must have (deduction)",
    "phrase"
   ],
   [
    "anogona kunge",
    "he or she may be, might have",
    "phrase"
   ],
   [
    "angangove",
    "is probably",
    "v"
   ],
   [
    "zvingangove",
    "it is probably, it is likely",
    "v"
   ],
   [
    "zvichida",
    "perhaps",
    "adv"
   ],
   [
    "anofungidzira",
    "suspects, estimates",
    "v"
   ],
   [
    "nyanzvi",
    "expert",
    "n"
   ],
   [
    "mauto",
    "troops, soldiers",
    "n"
   ],
   [
    "utachiona",
    "germs, infection",
    "n"
   ],
   [
    "runyararo",
    "peace",
    "n"
   ],
   [
    "mhosva",
    "blame, charge, guilt",
    "n"
   ],
   [
    "marara",
    "waste, rubbish",
    "n"
   ],
   [
    "rwizi",
    "river",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: -fanira kunge, -gona kunge, -ngangove",
   "summary": "Kutanga kwechirwere ichi kunofanira kunge kwakakonzerwa nevanhu vanoda runyararo. (The outbreak must have been caused by the peacekeepers.)",
   "body": [
    "At B1 you used **-fanira ku-** for obligation. Followed by **kunge** and a past form it becomes a confident conclusion, must have: **kutanga kwechirwere ichi kunofanira kunge kwakakonzerwa nevanhu vanoda runyararo** (the outbreak must have been caused by the peacekeepers). The prefix **ku-** agrees with the subject **kutanga** (the start).",
    "With a person the prefix is **a-**: **Mapurisa akati munhu wacho akanga afa, anofanira kunge akaita zuva rimwe chete aripo** (Police said the man had died and must have been there for about a day). With a place noun it is **mu-**: **munofanira kunge makaputika** (they must have burst).",
    "**-gona kunge** is weaker, may or might: **musoja ... anogona kunge ariye akabhomba** (the soldier may be the one who set off the bomb). The main verb **anofungidzira** (suspects) often frames such a guess.",
    "**-ngangove** means probably: **MaSafari angangove chikwezvo chekushanya muAfrica** (Safaris are probably the greatest tourist draw in Africa); **zvingangove sekuti** means it is likely that. **Zvichida** (perhaps) opens a sentence as a softer guess."
   ],
   "ex": [
    [
     "Danielle Lantagne, nyanzvi yeUnited Nations inoona nezvechirwere ichi, yakati kutanga kwechirwere ichi kunofanira kunge kwakakonzerwa nevanhu vanoda runyararo.",
     "Danielle Lantagne, a UN expert on the disease, said the outbreak must have been caused by the peacekeepers."
    ],
    [
     "Mapurisa akati munhu wacho akanga afa, anofanira kunge akaita zuva rimwe chete aripo.",
     "Police said that the man had died and must have been there for about a day."
    ],
    [
     "Mapurisa anofungidzira kuti musoja anoshanda neDaesh (ISIL) anogona kunge ariye akabhomba.",
     "Police suspect that a soldier working with Daesh (ISIL) may be the one who carried out the bombing."
    ],
    [
     "Vakuru vakuru vemunzvimbo yacho vaiti izvi zvinoratidza kuti maichengeterwa uranium munofanira kunge makaputika uye iri kurasika.",
     "Local authorities said this shows that the containers holding uranium must have burst and are leaking."
    ],
    [
     "MaSafari angangove chikwezvo chekushanya muAfrica uye achinakidzisisa kuvashanyi vazhinji.",
     "Safaris are probably the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Saka, zvingangove sekuti vara racho rakangoiswa sechiratidzo chebasa.",
     "So, it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Say in Shona (a confident deduction): The outbreak must have been caused by the peacekeepers.",
     [
      "Kutanga kwechirwere ichi kunofanira kunge kwakakonzerwa nevanhu vanoda runyararo."
     ]
    ],
    [
     "Say in Shona (a possibility, not certain): The soldier may be the one who set off the bomb.",
     [
      "Musoja anogona kunge ariye akabhomba."
     ]
    ],
    [
     "Say in Shona: Safaris are probably the greatest tourism draw in Africa.",
     [
      "MaSafari angangove chikwezvo chekushanya muAfrica."
     ]
    ],
    [
     "Say in Shona: So, it is likely that the notation was added simply as a label.",
     [
      "Saka, zvingangove sekuti vara racho rakangoiswa sechiratidzo chebasa."
     ]
    ],
    [
     "Report in Shona: Police said that the man had died and must have been there for about a day.",
     [
      "Mapurisa akati munhu wacho akanga afa, anofanira kunge akaita zuva rimwe chete aripo."
     ]
    ]
   ],
   "mistake": [
    "Kutanga kwechirwere ichi chinofanira kunge kwakakonzerwa nevanhu vanoda runyararo.",
    "Kutanga kwechirwere ichi kunofanira kunge kwakakonzerwa nevanhu vanoda runyararo.",
    "The subject kutanga is a ku- noun, so the deduction verb must agree with ku-: kunofanira, not chinofanira."
   ]
  },
  "dialogue": {
   "title": "Chirwere muHaiti",
   "lines": [
    [
     "A",
     "Chirwere ichi chakatangira kupi?",
     "Where did this disease start?"
    ],
    [
     "B",
     "Chakatangira pedyo nepakembi reuto.",
     "It started near the troops' camp."
    ],
    [
     "A",
     "Mauto paainge asati avako, nyika yeHaiti haina kumbobvira yaita dambudziko rechirwere ichi kubvira kumakore ema1800.",
     "Before the troops arrived, Haiti had not had problems with this disease since the 1800s."
    ],
    [
     "B",
     "Saka mauto anofanira kunge akaunza chirwere.",
     "So the troops must have brought the disease."
    ],
    [
     "A",
     "Zvichida mauto ndiwo akaunza chirwere asingazive.",
     "Perhaps it was the troops who brought the disease without knowing."
    ],
    [
     "B",
     "Danielle Lantagne, nyanzvi yeUnited Nations inoona nezvechirwere ichi, yakati kutanga kwechirwere ichi kunofanira kunge kwakakonzerwa nevanhu vanoda runyararo.",
     "Danielle Lantagne, a UN expert on the disease, said the outbreak must have been caused by the peacekeepers."
    ]
   ],
   "qs": [
    {
     "q": "Where did the disease start?",
     "a": [
      "near the troops' camp",
      "near the camp"
     ]
    },
    {
     "q": "Who does the expert think must have caused the outbreak?",
     "a": [
      "the peacekeepers",
      "the UN peacekeepers",
      "the troops"
     ]
    }
   ]
  },
  "text": {
   "title": "Chirwere muHaiti",
   "kind": "Article",
   "paras": [
    [
     "Vanochengetedza runyararo weUN, vakasvika muHaiti pashure pekudengenyeka kwenyika kwa2010, vari kupiwa mhosva yekupararira kwechirwere chakatangira pedyo nepakembi reuto ravo. Maererano nenyaya iyi yakapinda mudare, marara airaswa achibva mumusasa weUN ainge asina kuiswa mishonga inouraya utachiona, zvekuti akaita kuti utachiona hupinde mumvura inonodira murwizi rwaArtibonite, runova rwizi rukuru chaizvo munyika yeHaiti.",
     "UN peacekeepers, who arrived in Haiti after the 2010 earthquake, are being blamed for the spread of the disease, which started near their troops' camp. According to the lawsuit, waste from the UN camp had not been treated with disinfectant, so germs got into water flowing into the Artibonite River, one of the largest rivers in Haiti."
    ],
    [
     "Mauto paainge asati avako, nyika yeHaiti haina kumbobvira yaita dambudziko rechirwere ichi kubvira kumakore ema1800. Chikoro cheHaiti Institute for Justice nedemocracy chataura pamusoro pezvidzidzo zvakazvimiririra zvirikuratidza sekuti mauto ekuchengetedza eNepalese UN ndiwo akaunza asingazive, chirwere muHaiti.",
     "Before the troops arrived, Haiti had not had problems with this disease since the 1800s. The Haitian Institute for Justice and Democracy has pointed to independent studies suggesting that the Nepalese UN peacekeeping troops unknowingly brought the disease to Haiti."
    ],
    [
     "Danielle Lantagne, nyanzvi yeUnited Nations inoona nezvechirwere ichi, yakati kutanga kwechirwere ichi kunofanira kunge kwakakonzerwa nevanhu vanoda runyararo.",
     "Danielle Lantagne, a UN expert on the disease, said the outbreak must have been caused by the peacekeepers."
    ]
   ],
   "qs": [
    {
     "q": "How did the germs reach the river, according to the lawsuit?",
     "a": [
      "through untreated waste from the UN camp",
      "waste from the camp was not disinfected"
     ]
    },
    {
     "q": "When had Haiti last had problems with this disease before the troops came?",
     "a": [
      "in the 1800s",
      "not since the 1800s"
     ]
    },
    {
     "q": "Which troops do the studies say brought the disease?",
     "a": [
      "the Nepalese UN troops",
      "Nepalese peacekeepers"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short analysis for a news site about where an outbreak came from. Give the facts first, then draw a confident conclusion and finish with a more cautious possibility. Make clear which statements are facts and which are deductions.",
   "sub": "Facts in plain past forms, a deduction with -fanira kunge, and a softer guess with zvichida.",
   "use": [
    "zvichida",
    "mauto"
   ],
   "model": [
    "Chirwere ichi chakatangira pedyo nepakembi reuto. Mauto paainge asati avako, nyika yeHaiti haina kumbobvira yaita dambudziko rechirwere ichi kubvira kumakore ema1800. Saka mauto anofanira kunge akaunza chirwere. Zvichida mauto ndiwo akaunza chirwere asingazive.",
    "It separates the evidence from the conclusion and moves from a firm deduction to a cautious guess."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kududza manzwi: nominalisation and abstract nouns",
  "goal": "Pack ideas into nouns with ku- and hu- and make the rest of the sentence agree with them.",
  "can": [
   "Turn a verb into a noun with ku-: kududza, kukura, kupikisana",
   "Make verbs and possessives agree with a ku- noun: kuri, kwakapetwa, kukura kweChina",
   "Use hu- abstract nouns such as hupfumi and hutongi"
  ],
  "words": [
   [
    "kududza",
    "pronouncing, pronunciation",
    "n"
   ],
   [
    "manzwi",
    "sounds, words",
    "n"
   ],
   [
    "kukura",
    "growth, growing",
    "n"
   ],
   [
    "hupfumi",
    "economy, wealth",
    "n"
   ],
   [
    "hutongi",
    "rule, leadership",
    "n"
   ],
   [
    "chinjo",
    "changes, reforms",
    "n"
   ],
   [
    "kupikisana",
    "disagreement, arguing",
    "n"
   ],
   [
    "kuwirirana",
    "relations, getting along",
    "n"
   ],
   [
    "kushaya",
    "lacking, lack",
    "n"
   ],
   [
    "mukana",
    "chance, possibility",
    "n"
   ],
   [
    "nyore",
    "easy",
    "adj"
   ],
   [
    "kwakapetwa",
    "has multiplied",
    "v"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: ku- and hu- nouns",
   "summary": "Kududza manzwi emutauro weItalian kuri nyore. (Pronouncing Italian is easy.)",
   "body": [
    "Any verb becomes a noun with **ku-**: **kududza** (pronouncing), **kukura** (growth), **kupikisana** (arguing). Such a noun takes **ku-/kw-** agreement on its verb: **Kududza manzwi emutauro weItalian kuri nyore** (Pronouncing Italian is easy); **kukura kweChina pahupfumi kwakapetwa kanoita ka90** (China's economic growth has multiplied ninety times).",
    "Its possessive is **kwe-**: **kukura kweChina** (China's growth), **Kupikisana kwevakuru vakuru** (the officials' disagreement). To focus on such a noun, use **ndiko**: **Kupikisana kwevakuru vakuru ... ndiko kuri kuwondonga kuwirirana** (It is the officials' disagreement that is spoiling relations).",
    "A ku- noun keeps the object of its verb, so a whole idea can be the subject: **Kutya kushaya chekufambisa kwakaita kuti ...** (Fear of lacking transport meant that ...). Here **kutya** (fear) takes **kushaya** (lacking), itself a ku- noun, and the verb **kwakaita** agrees with **kutya**.",
    "Abstract nouns of state or quality often begin with **hu-**: **hupfumi** (economy, wealth) and **hutongi** (rule, leadership). Their possessive is **hw-**: **pasi pehutongi hwaDeng Xiaoping** (under the leadership of Deng Xiaoping)."
   ],
   "ex": [
    [
     "Kududza manzwi emutauro weItalian kuri nyore sezvo mashoko anodudzwa sekunyorwa kwaanenge akaitwa.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly as they are written."
    ],
    [
     "Zvichibva panguva iyoyo, kukura kweChina pahupfumi kwakapetwa kanoita ka90.",
     "Since then, China's economic size has grown ninety times."
    ],
    [
     "Chinjo dzekutanga mune zvehupfumi dzakaitwa pasi pehutongi hwaDeng Xiaoping.",
     "The first economic reforms were made under the leadership of Deng Xiaoping."
    ],
    [
     "Kupikisana kwevakuru vakuru pamusana penharaunda iyi ndiko kuri kuwondonga kuwirirana kwenyika yeArmenia neAzerbaijan.",
     "Diplomatic arguments over the region continue to spoil relations between Armenia and Azerbaijan."
    ],
    [
     "Kutya kushaya chekufambisa kwakaita kuti pave nemukana wekuti mutambo wacho umanikidzwe kutambirwa mukati makavharwa musina masapota echikwata.",
     "Fears of lack of transport raised the possibility that the game would be played behind closed doors without the team's supporters."
    ]
   ],
   "drills": [
    [
     "Say in Shona: Pronunciation is easy in Italian since words are pronounced as they are written.",
     [
      "Kududza manzwi emutauro weItalian kuri nyore sezvo mashoko anodudzwa sekunyorwa kwaanenge akaitwa."
     ]
    ],
    [
     "Say in Shona: The first economic reforms were made under the leadership of Deng Xiaoping.",
     [
      "Chinjo dzekutanga mune zvehupfumi dzakaitwa pasi pehutongi hwaDeng Xiaoping."
     ]
    ],
    [
     "Say in Shona: Since then, China's economic growth has multiplied ninety times.",
     [
      "Zvichibva panguva iyoyo, kukura kweChina pahupfumi kwakapetwa kanoita ka90."
     ]
    ],
    [
     "Say in Shona, focusing with ndiko: It is the officials' disagreement over this region that is spoiling relations between Armenia and Azerbaijan.",
     [
      "Kupikisana kwevakuru vakuru pamusana penharaunda iyi ndiko kuri kuwondonga kuwirirana kwenyika yeArmenia neAzerbaijan."
     ]
    ],
    [
     "Say in Shona: Fears of lack of transport raised the possibility that the game would be played behind closed doors without the team's supporters.",
     [
      "Kutya kushaya chekufambisa kwakaita kuti pave nemukana wekuti mutambo wacho umanikidzwe kutambirwa mukati makavharwa musina masapota echikwata."
     ]
    ]
   ],
   "mistake": [
    "Kukura kweChina pahupfumi chakapetwa kanoita ka90.",
    "Kukura kweChina pahupfumi kwakapetwa kanoita ka90.",
    "Kukura is a ku- noun, so its verb takes kw-: kwakapetwa, not a chi- form."
   ]
  },
  "dialogue": {
   "title": "Hupfumi hweChina",
   "lines": [
    [
     "A",
     "Chinjo dzekutanga dzakaitwa rini?",
     "When were the first reforms made?"
    ],
    [
     "B",
     "Chinjo dzekutanga mune zvehupfumi dzakaitwa pasi pehutongi hwaDeng Xiaoping.",
     "The first economic reforms were made under the leadership of Deng Xiaoping."
    ],
    [
     "A",
     "Kukura kweChina pahupfumi kwakawanda here?",
     "Has China's economic growth been large?"
    ],
    [
     "B",
     "Zvichibva panguva iyoyo, kukura kweChina pahupfumi kwakapetwa kanoita ka90.",
     "Since then, China's economic size has grown ninety times."
    ],
    [
     "A",
     "Kududza manzwi emutauro weItalian kuri nyore here?",
     "Is pronouncing Italian easy?"
    ],
    [
     "B",
     "Kududza manzwi emutauro weItalian kuri nyore sezvo mashoko anodudzwa sekunyorwa kwaanenge akaitwa.",
     "Pronunciation is easy in Italian since words are pronounced as they are written."
    ]
   ],
   "qs": [
    {
     "q": "Under whose leadership were the first economic reforms made?",
     "a": [
      "Deng Xiaoping",
      "Deng Xiaoping's"
     ]
    },
    {
     "q": "Why is Italian pronunciation easy?",
     "a": [
      "words are pronounced as they are written",
      "because words are said as written"
     ]
    }
   ]
  }
 }
]);
