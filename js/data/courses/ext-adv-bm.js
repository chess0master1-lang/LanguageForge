import { advBlock } from './_adv.js';

// Bambara B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BM = advBlock('bm', 18, [
 {
  "level": "A1",
  "title": "Kelen, fila, saba: counting things",
  "goal": "Count people and things by putting the number after the noun, and say how many there are.",
  "can": [
   "I can say a noun with a number after it, such as dɔgɔkun duuru (five weeks).",
   "I can say how many there are with … fila bɛ yen and how many someone has with … bɛ a bolo."
  ],
  "words": [
   [
    "kelen",
    "one",
    "adj"
   ],
   [
    "fila",
    "two",
    "adj"
   ],
   [
    "saba",
    "three",
    "adj"
   ],
   [
    "naani",
    "four",
    "adj"
   ],
   [
    "duuru",
    "five",
    "adj"
   ],
   [
    "wolonfila",
    "seven",
    "adj"
   ],
   [
    "tan",
    "ten",
    "adj"
   ],
   [
    "kɛmɛ",
    "hundred",
    "adj"
   ],
   [
    "dɔgɔkun",
    "week",
    "n"
   ],
   [
    "dogomuso",
    "younger sister",
    "n"
   ],
   [
    "taabolo",
    "method; way of proceeding",
    "n"
   ],
   [
    "kabakoyɔrɔ",
    "wonder (place of marvels)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Noun + number",
   "summary": "The number comes after the noun: dɔgɔkun duuru means five weeks.",
   "body": [
    "In Bambara the number follows the noun it counts, as the WALS feature 'Numeral and noun: Noun-Numeral' records. Look at **dɔgɔkun duuru** 'five weeks' in *Tess of the Storm Country bora dɔgɔkun duuru kɔfɛ* and **taabolo fila** 'two methods' in *Taabolo fila bɛ yen a kɛli la.*",
    "When a number counts the noun, the noun in these examples keeps its plain form, without the plural ending **-w**: **dogomuso fila** 'two younger sisters', **kabakoyɔrɔ wolonfila** 'seven wonders'. The number already tells you there is more than one.",
    "To say that a number of things exist, put **bɛ yen** 'are there' after the counted noun: *Taabolo fila bɛ yen a kɛli la* 'There are two ways of doing it.'",
    "To say that someone has a number of things, Bambara says they are 'in his hand', **bɛ a bolo**: *Dogomuso fila bɛ a bolo* 'He has two younger sisters.' You already know the other 'have' pattern with **fɛ**: *Den fila bɛ n fɛ.*"
   ],
   "ex": [
    [
     "Taabolo fila bɛ yen a kɛli la.",
     "There are two ways of doing it."
    ],
    [
     "Tess of the Storm Country bora dɔgɔkun duuru kɔfɛ.",
     "Tess of the Storm Country came out five weeks later."
    ],
    [
     "Dogomuso fila bɛ a bolo: Frances (\"Pat\") ani Catherine Elizabeth (\"Kay\").",
     "He has two younger sisters: Frances (\"Pat\") and Catherine Elizabeth (\"Kay\")."
    ],
    [
     "Kabakoyɔrɔ wolonfila cɛman, Gise PiramidiBa dɔrɔn de bɛ ye hali bi.",
     "Of the seven wonders, only the Great Pyramid of Giza can still be seen today."
    ],
    [
     "Den fila bɛ n fɛ.",
     "I have two children."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: five weeks",
     [
      "dɔgɔkun duuru"
     ]
    ],
    [
     "Say in Bambara: two younger sisters",
     [
      "dogomuso fila"
     ]
    ],
    [
     "Say in Bambara: seven wonders",
     [
      "kabakoyɔrɔ wolonfila"
     ]
    ],
    [
     "Say in Bambara: ten years",
     [
      "san tan"
     ]
    ],
    [
     "Say in Bambara: There are two ways of doing it.",
     [
      "Taabolo fila bɛ yen a kɛli la."
     ]
    ],
    [
     "Say in Bambara: I have two children.",
     [
      "Den fila bɛ n fɛ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Den joli bɛ i fɛ?",
   "lines": [
    [
     "A",
     "I ni sɔgɔma!",
     "Good morning!"
    ],
    [
     "B",
     "Nba, i ni sɔgɔma. I ka kɛnɛ wa?",
     "Good morning to you. How are you?"
    ],
    [
     "A",
     "Tɔɔrɔ si tɛ. Den joli bɛ i fɛ?",
     "Fine. How many children do you have?"
    ],
    [
     "B",
     "Den saba bɛ n fɛ: dencɛ fila ani denmuso kelen.",
     "I have three children: two sons and one daughter."
    ],
    [
     "A",
     "Badenkɛ kelen bɛ n fɛ.",
     "I have one brother."
    ],
    [
     "B",
     "Dogomuso fila bɛ n fɛ.",
     "I have two younger sisters."
    ],
    [
     "A",
     "K’an bɛn!",
     "See you!"
    ]
   ],
   "qs": [
    {
     "q": "How many children does B have?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "How many daughters does B have?",
     "a": [
      "one",
      "1"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Zanwiyekalo tile 10: months and dates",
  "goal": "Say the month, day and year of an event.",
  "can": [
   "I can name months with -kalo, such as zuwekalo (July).",
   "I can give a full date with kalo + tile + number + san + year.",
   "I can say 'every six months' with kalo wɔrɔ o kalo wɔrɔ."
  ],
  "words": [
   [
    "kalo",
    "month; moon",
    "n"
   ],
   [
    "san",
    "year",
    "n"
   ],
   [
    "zanwiyekalo",
    "January",
    "n"
   ],
   [
    "zuwekalo",
    "July",
    "n"
   ],
   [
    "sɛtanburukalo",
    "September",
    "n"
   ],
   [
    "nowanburukalo",
    "November",
    "n"
   ],
   [
    "desanburukalo",
    "December",
    "n"
   ],
   [
    "daminɛ",
    "to begin",
    "v"
   ],
   [
    "ban",
    "to finish, end",
    "v"
   ],
   [
    "jɔli",
    "building, construction",
    "n"
   ],
   [
    "wolo",
    "to be born; to give birth",
    "v"
   ],
   [
    "kalo wɔrɔ o kalo wɔrɔ",
    "every six months",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Dates: month, day and year",
   "summary": "A date runs month, tile and the day, then san and the year: sɛtanburukalo tile 9, san 1943 means 9 September 1943.",
   "body": [
    "Month names end in **-kalo** 'month': **zuwekalo** 'July', **nowanburukalo** 'November'. The first part comes from the French month name. Example: *Brando ni Teriipaia ka furu sara Zuwekalo san 1972* 'Brando and Teriipaia's marriage ended in July 1972.'",
    "The day of the month is **tile** 'day' + the number, placed after the month: *sɛtanburukalo tile 9, san 1943* '9 September 1943'.",
    "The year is **san** 'year' + the number. It can stand alone and may take **la** 'in': *A jɔli daminɛna san 1960 ani a banna san 1966 la* 'Its construction began in 1960 and ended in 1966.'",
    "Repeating a time word around **o** gives 'every': *kalo wɔrɔ o kalo wɔrɔ* 'every six months' in *Jamana masinw bɛɛ bɛ bɔ dugu dɔ la ka taa dɔ wɛrɛ la kalo wɔrɔ o kalo wɔrɔ.*"
   ],
   "ex": [
    [
     "\"Marry for Murder\" waati kunguruni bora sɛtanburukalo tile 9, san 1943.",
     "The episode \"Marry for Murder\" came out on 9 September 1943."
    ],
    [
     "Brando ni Teriipaia ka furu sara Zuwekalo san 1972.",
     "Brando and Teriipaia's marriage ended in July 1972."
    ],
    [
     "A jɔli daminɛna san 1960 ani a banna san 1966 la.",
     "Its construction began in 1960 and ended in 1966."
    ],
    [
     "A ye sirurzi wɛrɛ kɛ nowanburukalo san 1956, waati min cancer bonyana.",
     "He had another operation in November 1956, when the cancer had grown."
    ],
    [
     "Jamana masinw bɛɛ bɛ bɔ dugu dɔ la ka taa dɔ wɛrɛ la kalo wɔrɔ o kalo wɔrɔ.",
     "The whole state machinery moves from one town to another every six months."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: in July 1972",
     [
      "Zuwekalo san 1972"
     ]
    ],
    [
     "Say in Bambara: in November 1956",
     [
      "nowanburukalo san 1956"
     ]
    ],
    [
     "Say in Bambara: 9 September 1943",
     [
      "sɛtanburukalo tile 9, san 1943"
     ]
    ],
    [
     "Say in Bambara: every six months",
     [
      "kalo wɔrɔ o kalo wɔrɔ"
     ]
    ],
    [
     "Say in Bambara: Its construction began in 1960 and ended in 1966.",
     [
      "A jɔli daminɛna san 1960 ani a banna san 1966 la."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I wolola kalo jumɛn na?",
   "lines": [
    [
     "A",
     "I ni ce! I tɔgɔ ye di?",
     "Hello! What's your name?"
    ],
    [
     "B",
     "N tɔgɔ ye Moussa ye.",
     "My name is Moussa."
    ],
    [
     "A",
     "I wolola kalo jumɛn na?",
     "In which month were you born?"
    ],
    [
     "B",
     "N wolola zanwiyekalo tile 10. I dun?",
     "I was born on 10 January. And you?"
    ],
    [
     "A",
     "N wolola nowanburukalo san 1990.",
     "I was born in November 1990."
    ],
    [
     "B",
     "N bɛna taa Segu desanburukalo.",
     "I will go to Ségou in December."
    ],
    [
     "A",
     "K’an bɛn!",
     "See you!"
    ]
   ],
   "qs": [
    {
     "q": "In which month was Moussa born?",
     "a": [
      "January",
      "in January"
     ]
    },
    {
     "q": "When will Moussa go to Ségou?",
     "a": [
      "in December",
      "December"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note about the important dates in your year: when you and a family member were born, when something began or ended, and something you do every few months.",
   "sub": "A good answer gives at least three dates with -kalo month names, tile + day and san + year, and uses daminɛ or ban once.",
   "use": [
    "zanwiyekalo",
    "nowanburukalo"
   ],
   "model": [
    "N tɔgɔ ye Awa ye. N wolola zanwiyekalo tile 10. N ba wolola nowanburukalo. N ka baara daminɛna san 2008 ani a banna san 2012. Sini n bɛna taa Segu.",
    "The model gives three dates in the right order: month, tile and day, then san and year."
   ]
  }
 },
 {
  "level": "A2",
  "title": "A kɛra … ye: describing someone's life",
  "goal": "Describe what a person was and what they became, and follow a short life story.",
  "can": [
   "I can say what someone became with kɛra … ye.",
   "I can say what someone was in the past with tun ye … ye.",
   "I can follow a short biography with dates."
  ],
  "words": [
   [
    "kɛ … ye",
    "to become",
    "phrase"
   ],
   [
    "tun",
    "past marker (was, used to)",
    "particle"
   ],
   [
    "furu",
    "marriage; to marry",
    "n"
   ],
   [
    "kalanso",
    "school",
    "n"
   ],
   [
    "diplom",
    "diploma",
    "n"
   ],
   [
    "tiyatiri",
    "theatre",
    "n"
   ],
   [
    "filimu",
    "film",
    "n"
   ],
   [
    "ɲɛmaba",
    "head, executive",
    "n"
   ],
   [
    "sɔrɔ",
    "to get, obtain",
    "v"
   ],
   [
    "ɲɛnamaya",
    "life",
    "n"
   ],
   [
    "bɔ",
    "to leave, come out",
    "v"
   ]
  ],
  "grammar": {
   "title": "Kɛra … ye and tun ye … ye",
   "summary": "To say what someone became, use kɛra … ye: A kera filimu ɲɛmaba ye means he became a film executive.",
   "body": [
    "You know **X ye Y ye** 'X is Y'. To say what someone *became*, replace the first ye with **kɛra** (the completed form of kɛ 'do, become'); the final **ye** stays: *A kera filimu ɲɛmaba ye Pathé (USA) la France* 'He became a film executive for Pathé (USA) in France.' The corpus spells it kera or kɛra.",
    "To say what someone *was* at some time in the past, put **tun** before the first ye: *Burke tun ye Ameriki murutili dɛmɛbaa ba dɔ ye* 'Burke was one of the great supporters of the American Revolution.'",
    "**dɔ** after a noun phrase means 'one of, a': *dɛmɛbaa ba dɔ* 'one of the great supporters'. Possession goes before the noun with **ka** (WALS: Genitive-Noun): *Pickford Film Corporation ka ɲɛmafilana* 'the vice-president of Pickford Film Corporation'.",
    "The same ye … ye frame defines things: *Biyogarafi, walima bio dɔrɔn, ye mɔgɔ ka ɲɛnamaya ɲɛfɔli ye ka fɛsɛfɛsɛ* 'A biography is a detailed account of a person's life.'"
   ],
   "ex": [
    [
     "A kera filimu ɲɛmaba ye Pathé (USA) la France.",
     "He became a film executive for Pathé (USA) in France."
    ],
    [
     "Wa a kera Pickford Film Corporation ka ɲɛmafilana ye.",
     "And she became vice-president of Pickford Film Corporation."
    ],
    [
     "Burke tun ye Ameriki murutili dɛmɛbaa ba dɔ ye.",
     "Burke was one of the great supporters of the American Revolution."
    ],
    [
     "Biyogarafi, walima bio dɔrɔn, ye mɔgɔ ka ɲɛnamaya ɲɛfɔli ye ka fɛsɛfɛsɛ.",
     "A biography, or simply bio, is a detailed account of a person's life."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: He became a film executive for Pathé (USA) in France.",
     [
      "A kera filimu ɲɛmaba ye Pathé (USA) la France."
     ]
    ],
    [
     "Say in Bambara: Burke was one of the great supporters of the American Revolution.",
     [
      "Burke tun ye Ameriki murutili dɛmɛbaa ba dɔ ye."
     ]
    ],
    [
     "Say in Bambara: My mother became a teacher.",
     [
      "N ba kɛra karamɔgɔ ye."
     ]
    ],
    [
     "Say in Bambara: a person's life",
     [
      "mɔgɔ ka ɲɛnamaya"
     ]
    ],
    [
     "Say in Bambara: And she became vice-president of Pickford Film Corporation.",
     [
      "Wa a kera Pickford Film Corporation ka ɲɛmafilana ye."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I ka denbaya",
   "lines": [
    [
     "A",
     "I ba bɛ baara jumɛn kɛ?",
     "What work does your mother do?"
    ],
    [
     "B",
     "N ba ye karamɔgɔ ye lakɔli la.",
     "My mother is a teacher at a school."
    ],
    [
     "A",
     "I fa tun ye sɛnɛkɛla ye wa?",
     "Was your father a farmer?"
    ],
    [
     "B",
     "Awɔ, nka a kɛra dɔgɔtɔrɔ ye.",
     "Yes, but he became a doctor."
    ],
    [
     "A",
     "N badenmuso kɛra filimu kela ye.",
     "My sister became a film actress."
    ],
    [
     "B",
     "A sigilen bɛ Bamakɔ wa?",
     "Does she live in Bamako?"
    ],
    [
     "A",
     "Ayi, a sigilen bɛ Segu.",
     "No, she lives in Ségou."
    ]
   ],
   "qs": [
    {
     "q": "What did B's father become?",
     "a": [
      "a doctor",
      "doctor"
     ]
    },
    {
     "q": "Where does A's sister live?",
     "a": [
      "in Ségou",
      "Ségou"
     ]
    }
   ]
  },
  "text": {
   "title": "Asta Nielsen: a life in films",
   "kind": "Story",
   "paras": [
    [
     "San 1901, Nielsen san 21 ye kɔnɔ taa ka sɔrɔ den muso sɔrɔ o tɔgɔ ye Jesta. Nielsen ye a ka diplom sɔrɔ Tiyatiri ekol la san 1902.",
     "In 1901, Nielsen, aged 21, became pregnant and had a daughter named Jesta. Nielsen got her diploma from the theatre school in 1902."
    ],
    [
     "Nielsen ni Gad furula, ka sɔrɔ filimu naani kɛ ɲogon fɛ. A ye baarakɛ Alemaɲ filimu kan fo mankan filimu daminɛni.",
     "Nielsen and Gad married, then made four films together. She worked in German films until sound films began."
    ],
    [
     "A ye baara tabolo famu, Nielsen ye a ban wa a bora Alemaɲ san 1936. O kɔfɛ, Nielsen ye filimubaara kɛ jama dron de la.",
     "Understanding what the work would involve, Nielsen refused and left Germany in 1936. After that, Nielsen acted only on stage."
    ]
   ],
   "qs": [
    {
     "q": "What did Nielsen get in 1902?",
     "a": [
      "her diploma",
      "a diploma from the theatre school"
     ]
    },
    {
     "q": "How many films did Nielsen and Gad make together?",
     "a": [
      "four",
      "4"
     ]
    },
    {
     "q": "When did Nielsen leave Germany?",
     "a": [
      "in 1936",
      "1936"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short life story of someone in your family: where and when they were born, where they studied, what they became, and when they married.",
   "sub": "A good answer uses kɛra … ye for what the person became, gives at least two years with san, and mentions school (kalanso) and marriage (furu).",
   "use": [
    "furu",
    "kalanso"
   ],
   "model": [
    "N ba tɔgɔ ye Awa ye. A wolola Segu san 1960. A ye kalan kɛ kalanso la Bamakɔ. A kɛra karamɔgɔ ye. A ni n fa ka furu kɛra san 1985. Den saba bɛ u fɛ.",
    "The model moves through a life in time order and uses kɛra … ye and dates with san."
   ]
  }
 },
 {
  "level": "B1",
  "title": "A y'a fɔ ko …: reporting what someone said",
  "goal": "Report what a named person or organisation said, using ko and y'a fɔ ko.",
  "can": [
   "I can report speech with X ko … (X said that …).",
   "I can use the fuller X y'a fɔ ko … and keep past-progressive tun bɛ … la inside the report."
  ],
  "words": [
   [
    "ko",
    "to say; that (introducing a report)",
    "v"
   ],
   [
    "y'a fɔ ko",
    "said that",
    "phrase"
   ],
   [
    "fɔ",
    "to say, tell",
    "v"
   ],
   [
    "polisi",
    "police",
    "n"
   ],
   [
    "kɛlɛbolo",
    "army, armed force",
    "n"
   ],
   [
    "kunafoniso",
    "news agency",
    "n"
   ],
   [
    "sɛgɛsɛgɛli",
    "investigation, examination",
    "n"
   ],
   [
    "dugukolo",
    "earth",
    "n"
   ],
   [
    "koolilen",
    "round, spherical",
    "adj"
   ],
   [
    "pankurun",
    "aeroplane",
    "n"
   ],
   [
    "su",
    "corpse, body",
    "n"
   ],
   [
    "fɔlɔ",
    "first",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Reported speech with ko",
   "summary": "Put ko after the speaker to report what was said: Polisi ko … means the police said that ….",
   "body": [
    "The shortest way to report speech is speaker + **ko** + the reported sentence. **ko** here works as a verb of saying with no tense marker: *Polisi ko su in bɛ i n'a fɔ a ye tile kelen kɛ yɔrɔ in na* 'The police said the body seemed to have been there for about a day.'",
    "A fuller form is speaker + **y'a fɔ ko** (ye a fɔ ko, 'said it, that'), followed by the content: *Ale de fɔlɔ y'a fɔ ko dugukolo koolilen don* 'He was the first to say that the earth is round.' Here **ko** introduces the content.",
    "Inside the report the original tense is kept. A past ongoing action uses **tun bɛ … la**: *Ameriki Kɔkɔji kɛlɛbolo fana tun y'a fɔ ko a tun be sɛgɛsɛgɛli la ni ko in na* 'The US Navy also said that it was investigating the incident.'",
    "This differs from the hearsay **u ko** 'they say' you met at C1: here a named source is reported, as in *Yani o cɛ Sini kunafoniso Xinhua y'a fɔ ko pankurun dɔ tun kunmayɛlɛmana* 'Earlier, the Chinese news agency Xinhua reported that a plane had been hijacked.'"
   ],
   "ex": [
    [
     "Polisi ko su in bɛ i n'a fɔ a ye tile kelen kɛ yɔrɔ in na.",
     "The police said the body seemed to have been there for about a day."
    ],
    [
     "Ale de fɔlɔ y'a fɔ ko dugukolo koolilen don.",
     "He was the first to say that the earth is round."
    ],
    [
     "Ameriki Kɔkɔji kɛlɛbolo fana tun y'a fɔ ko a tun be sɛgɛsɛgɛli la ni ko in na.",
     "The US Navy also said that it was investigating the incident."
    ],
    [
     "Yani o cɛ Sini kunafoniso Xinhua y'a fɔ ko  pankurun dɔ tun kunmayɛlɛmana.",
     "Earlier, the Chinese news agency Xinhua reported that a plane had been hijacked."
    ],
    [
     "A ko npogotigi filaniw, Lulu ni Nana, wolola dogokun damadɔw yan ni u ka wati ka se.",
     "He said that twin girls, Lulu and Nana, had been born a few weeks early."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: He was the first to say that the earth is round.",
     [
      "Ale de fɔlɔ y'a fɔ ko dugukolo koolilen don."
     ]
    ],
    [
     "Report it: The police said that the body seemed to have been there for about a day.",
     [
      "Polisi ko su in bɛ i n'a fɔ a ye tile kelen kɛ yɔrɔ in na."
     ]
    ],
    [
     "Say in Bambara: He said that the earth is round.",
     [
      "A y'a fɔ ko dugukolo koolilen don.",
      "A ko dugukolo koolilen don."
     ]
    ],
    [
     "Say in Bambara: My friend said that tomorrow he will go to Ségou.",
     [
      "N teri ko sini a bɛna taa Segu."
     ]
    ],
    [
     "Say in Bambara: The doctor said that she must stay at home.",
     [
      "Dɔgɔtɔrɔ y'a fɔ ko a ka kan ka to so."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Awa ko mun?",
   "lines": [
    [
     "A",
     "Awa ko mun?",
     "What did Awa say?"
    ],
    [
     "B",
     "A ko sini a bɛna taa Segu.",
     "She said that tomorrow she will go to Ségou."
    ],
    [
     "A",
     "A y'a fɔ ko a bɛna taa ni mobili ye wa?",
     "Did she say she will go by car?"
    ],
    [
     "B",
     "Ayi, a ko a bɛna taa ni sotrama ye.",
     "No, she said she will go by minibus."
    ],
    [
     "A",
     "A badenkɛ dun? Dɔgɔtɔrɔ y'a fɔ ko a ka kan ka to so.",
     "And her brother? The doctor said that he must stay at home."
    ],
    [
     "B",
     "N t’a dɔn, n ka kan ka ɲininka.",
     "I don't know; I have to ask."
    ]
   ],
   "qs": [
    {
     "q": "Where did Awa say she would go?",
     "a": [
      "to Ségou",
      "Ségou"
     ]
    },
    {
     "q": "How will Awa travel?",
     "a": [
      "by minibus",
      "minibus"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tuma min … , o kɔfɛ: telling events in order",
  "goal": "Tell a sequence of past events with when-clauses, 'after', 'after that' and 'until'.",
  "can": [
   "I can start a when-clause with tuma min or waati min.",
   "I can link events with X kɔfɛ, o kɔfɛ and fo (until)."
  ],
  "words": [
   [
    "tuma min",
    "when (the time that)",
    "conj"
   ],
   [
    "waati min",
    "when, at the time that",
    "conj"
   ],
   [
    "kɔfɛ",
    "after; behind",
    "prep"
   ],
   [
    "o kɔfɛ",
    "after that, then",
    "adv"
   ],
   [
    "fo",
    "until",
    "prep"
   ],
   [
    "baarakɛla",
    "worker, official",
    "n"
   ],
   [
    "sɔn",
    "to accept, agree",
    "v"
   ],
   [
    "dusu bana",
    "heart disease",
    "n"
   ],
   [
    "segin",
    "to return",
    "v"
   ],
   [
    "kanu",
    "love",
    "n"
   ],
   [
    "terikɛ",
    "friend",
    "n"
   ],
   [
    "saya",
    "death",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: tuma min, kɔfɛ, fo",
   "summary": "Start a when-clause with tuma min: Tuma min baarakɛla in naara, so pɛrɛnna means when the official arrived, the apartment exploded.",
   "body": [
    "**Tuma min** or **waati min** 'the time that' opens a when-clause at the start of the sentence; it is a relative clause on 'time' (WALS: correlative relative clauses). *Tuma min baarakƐla in naara, so pƐrƐnna* 'When the official arrived, the apartment exploded.' *Waati min dɔkɔtɔrɔ bɛ ka Bogart furakɛ, jolifɔn kera* 'By the time a doctor was treating Bogart, a scar had formed.'",
    "**kɔfɛ** 'after' is a postposition, so it follows what it governs: *san fila kɔfɛ* 'two years later' in *Dusu bana de ye Davis faga san 1969, san fila kɔfɛ Lloyd sara.*",
    "**O kɔfɛ** 'after that' links a new sentence to the one before: *O kɔfɛ Huston sɔnna jona jona ka Bogart kɛ a ka Sam Spade ye* 'Then Huston eagerly accepted Bogart as his Sam Spade.'",
    "**fo** 'until' marks the end point: *A farala u kan san 1945 ni ka to yen fo san 1958* 'He joined them in 1945 and stayed there until 1958.' Note how **ka** adds a second verb with the same subject (ka to yen 'and stayed there')."
   ],
   "ex": [
    [
     "Tuma min baarakƐla in naara, so pƐrƐnna.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Waati min dɔkɔtɔrɔ bɛ ka Bogart furakɛ, jolifɔn kera.",
     "By the time a doctor was treating Bogart, a scar had formed."
    ],
    [
     "Dusu bana de ye Davis faga san 1969, san fila kɔfɛ Lloyd sara.",
     "Heart disease killed Davis in 1969; two years later Lloyd died."
    ],
    [
     "O kɔfɛ Huston sɔnna jona jona ka Bogart kɛ a ka Sam Spade ye.",
     "Then Huston eagerly accepted Bogart as his Sam Spade."
    ],
    [
     "A farala u kan san 1945 ni ka to yen fo san 1958.",
     "He joined them in 1945 and stayed there until 1958."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: two years later",
     [
      "san fila kɔfɛ"
     ]
    ],
    [
     "Say in Bambara: When the official arrived, the apartment exploded.",
     [
      "Tuma min baarakƐla in naara, so pƐrƐnna."
     ]
    ],
    [
     "Say in Bambara: He joined them in 1945 and stayed there until 1958.",
     [
      "A farala u kan san 1945 ni ka to yen fo san 1958."
     ]
    ],
    [
     "Say in Bambara: after that",
     [
      "o kɔfɛ"
     ]
    ],
    [
     "Say in Bambara: until 1958",
     [
      "fo san 1958"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kunu i taara min?",
   "lines": [
    [
     "A",
     "Kunu i taara min?",
     "Where did you go yesterday?"
    ],
    [
     "B",
     "Kunu n taara sugu la ni n teri ye.",
     "Yesterday I went to the market with my friend."
    ],
    [
     "A",
     "O kɔfɛ, i ye mun kɛ?",
     "After that, what did you do?"
    ],
    [
     "B",
     "Tuma min n seginna so, n ye gafe kalan.",
     "When I got back home, I read a book."
    ],
    [
     "A",
     "N ye baara kɛ lakɔli la, o kɔfɛ n taara dɔgɔtɔrɔso la.",
     "I worked at the school, then I went to the clinic."
    ],
    [
     "B",
     "I man kɛnɛ wa?",
     "Are you not well?"
    ],
    [
     "A",
     "Ayi, n ba de bɛ dɔgɔtɔrɔso la.",
     "No, it's my mother who is at the clinic."
    ]
   ],
   "qs": [
    {
     "q": "What did B do after getting home?",
     "a": [
      "read a book",
      "B read a book"
     ]
    },
    {
     "q": "Where did A go after work?",
     "a": [
      "to the clinic",
      "the clinic"
     ]
    }
   ]
  },
  "text": {
   "title": "Marlon Brando: scenes from a life",
   "kind": "Story",
   "paras": [
    [
     "Brando temɛna bè kan tiyatiri la wa a bɛ kalan kɛ kɔsɔbɛ. Brando ka sɛgɛsɛgɛli ɲuma ani a ka tiɲɛtigikela kun jelendo.",
     "Brando excelled at theatre and studied well at school. His remarkable insight and sense of realism were clear early on."
    ],
    [
     "A ye Napoleon kɛ filimu do la san 1954 Désirée. Brando ye filimu kelamuso Rita Moreno ye san 1954, u ye kanu do daminɛ.",
     "He played Napoleon in the 1954 film Désirée. Brando met the actress Rita Moreno in 1954, and they began a love affair."
    ],
    [
     "Brando ni Teriipaia ka furu sara Zuwekalo san 1972. San 1973, Brando dusu cɛna ni a terikɛ ɲuma ka saya Wally Cox.",
     "Brando and Teriipaia separated in July 1972. In 1973, Brando was devastated by the death of his close friend Wally Cox."
    ]
   ],
   "qs": [
    {
     "q": "Whom did Brando meet in 1954?",
     "a": [
      "Rita Moreno",
      "the actress Rita Moreno"
     ]
    },
    {
     "q": "What devastated Brando in 1973?",
     "a": [
      "the death of his friend Wally Cox",
      "Wally Cox's death"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ma deli ka …, kaban: never and already",
  "goal": "Talk about things you have never done, things you are not used to, and things that had already happened.",
  "can": [
   "I can say 'I have never …' with ma deli ka + verb.",
   "I can say 'usually' with bɛ deli ka and 'not used to' with ma deli.",
   "I can say 'already' with kaban at the end of the clause."
  ],
  "words": [
   [
    "deli",
    "to be used to; to do habitually",
    "v"
   ],
   [
    "ma deli ka",
    "have never (done)",
    "phrase"
   ],
   [
    "bɛ deli ka",
    "usually (does)",
    "phrase"
   ],
   [
    "kaban",
    "already",
    "adv"
   ],
   [
    "miiri",
    "to think, imagine",
    "v"
   ],
   [
    "janto",
    "to take care, pay attention",
    "v"
   ],
   [
    "sigilen",
    "settled, living (somewhere)",
    "adj"
   ],
   [
    "kabilaw",
    "tribes, clans",
    "n"
   ],
   [
    "tugun",
    "again",
    "adv"
   ],
   [
    "sira",
    "road, path",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experience: ma deli ka and kaban",
   "summary": "Ma deli ka + verb means 'have never': Ne ma deli ka miiri ko … means I never imagined that ….",
   "body": [
    "**deli** means 'be used to, do habitually'. With the past negative **ma** and **ka** + verb it gives 'have never (done)': *Ne ma deli ka miiri ko a bi na bɔ filimu la* 'I never imagined that it would appear in the film.'",
    "Without a following event, **ma deli** keeps its basic sense 'not be used to': *Nin i ma deli kunkokɔnɔna siraw bolilila, i janto kosɛbɛ* 'If you are not used to driving on country roads, take great care.'",
    "In the positive present, **bɛ deli ka** means 'usually': *Sisitɛmuw kalanni min ka bon ni dugukolo yɛrɛ ye bɛ deli ka Dolow kalan wala Duniya kalan fan dɔ dilan* 'The study of systems larger than the earth usually forms part of astronomy or cosmology.'",
    "**kaban** 'already' comes at the end of its clause. With **tun** it sets the result before a past moment, 'had already': *Nka aka yeli in kɛrɛfɛ, Eskimo kabilaw tun sigilen be yen o waati in na kaban* 'But apart from his discovery, Eskimo tribes were already living there at that time.'"
   ],
   "ex": [
    [
     "Ne ma deli ka miiri ko a bi na bɔ filimu la.",
     "I never imagined that it would appear in the film."
    ],
    [
     "Nin i ma deli kunkokɔnɔna siraw bolilila, i janto kosɛbɛ: yɛlɛ ka jigi garo garolen, sira fitiniw, ani sirafaran tileninw be fan bɛɛ.",
     "If you are not used to driving on country roads, take great care: steep slopes, narrow lanes and sharp bends are everywhere."
    ],
    [
     "Sisitɛmuw kalanni min ka bon ni dugukolo yɛrɛ ye bɛ deli ka Dolow kalan wala Duniya kalan fan dɔ dilan.",
     "The study of systems larger than the earth itself usually forms part of astronomy or cosmology."
    ],
    [
     "O tun ye ALL Blacks ka tulɔnta laban, minw tun ye jonjon sɔrɔ kaban nin ye a dɔgɔkun fila ye.",
     "It was the last match for the All Blacks, who had already won the trophy two weeks earlier."
    ],
    [
     "Nka aka yeli in kɛrɛfɛ, Eskimo kabilaw tun sigilen be yen o waati in na kaban.",
     "But apart from his discovery, Eskimo tribes were already living there at that time."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: I never imagined that it would appear in the film.",
     [
      "Ne ma deli ka miiri ko a bi na bɔ filimu la."
     ]
    ],
    [
     "Say in Bambara: I have never gone to Ségou.",
     [
      "N ma deli ka taa Segu."
     ]
    ],
    [
     "Say in Bambara: I have never read this book.",
     [
      "N ma deli ka gafe in kalan."
     ]
    ],
    [
     "Which word in this sentence means 'already'? … minw tun ye jonjon sɔrɔ kaban …",
     [
      "kaban"
     ]
    ],
    [
     "Say in Bambara: Eskimo tribes were already living there at that time.",
     [
      "Eskimo kabilaw tun sigilen be yen o waati in na kaban."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I ma deli ka taa Segu wa?",
   "lines": [
    [
     "A",
     "I ma deli ka taa Segu wa?",
     "Have you never been to Ségou?"
    ],
    [
     "B",
     "Ayi, n ma deli ka taa yen.",
     "No, I have never gone there."
    ],
    [
     "A",
     "Kunu n taara Segu.",
     "Yesterday I went to Ségou."
    ],
    [
     "B",
     "N teri sigilen bɛ yen kaban.",
     "My friend already lives there."
    ],
    [
     "A",
     "Sini n bɛna taa Segu tugun.",
     "Tomorrow I will go to Ségou again."
    ],
    [
     "B",
     "N bɛna taa ni i ye!",
     "I will go with you!"
    ],
    [
     "A",
     "K’an bɛn sini!",
     "See you tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been to Ségou?",
     "a": [
      "no",
      "no, never"
     ]
    },
    {
     "q": "Who already lives in Ségou?",
     "a": [
      "B's friend",
      "a friend of B"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Bawo, sabu, kɔsɔn: giving reasons",
  "goal": "Give the reason for something with bawo and sabu, and say 'because of' with kɔsɔn.",
  "can": [
   "I can add a reason clause with bawo or (ka) sabu (kɛ).",
   "I can say 'because of that' with o kɔsɔn after a noun phrase."
  ],
  "words": [
   [
    "bawo",
    "because",
    "conj"
   ],
   [
    "sabu",
    "because; cause",
    "conj"
   ],
   [
    "kɔsɔn",
    "because of",
    "prep"
   ],
   [
    "lafiya",
    "to rest",
    "v"
   ],
   [
    "sariya",
    "law",
    "n"
   ],
   [
    "politiki",
    "politics",
    "n"
   ],
   [
    "ɲininikɛlaw",
    "researchers, scientists",
    "n"
   ],
   [
    "sanfɛ",
    "above; up in space",
    "adv"
   ],
   [
    "man gɛlɛn",
    "is not expensive, is not hard",
    "phrase"
   ],
   [
    "nɔgɔn",
    "easy",
    "adj"
   ],
   [
    "cogoya",
    "state, manner",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reason clauses: bawo, sabu and kɔsɔn",
   "summary": "Add a reason after the main clause with bawo: … bawo u sɔngɔ man gɛlɛn means … because they are cheap.",
   "body": [
    "**bawo** 'because' opens a reason clause after the main clause: *ɲininikɛlaw bɛ baara kɛ ni telescopes ye sanfɛ bawo dugukolo lahala bɛ anw ka yeelen ni filɛli lafili* 'Scientists use telescopes in space because the earth's atmosphere distorts our light and view.'",
    "The reason clause is a full sentence with its own subject and predicate: *bawo u sɔngɔ man gɛlɛn ani a ka nɔgɔn ka baara kɛ ni a ye* 'because they are cheap and easy to work with'.",
    "**sabu**, or the fuller **ka sabu kɛ**, works the same way: *Sariyaberew yɛ politikiw yɛ, ka sabu kɛ politikimɔgɔw dɛ yɛ u dan* 'Laws are politics, because politicians create them.'",
    "**kɔsɔn** 'because of' is a postposition, so it follows a noun phrase: *o cogoya kɔsɔn* 'because of that state of things' in *… yen lasɔrɔ ka gƐlƐn o cogoya kɔsɔn polosi fila bilara ka jigin kungokolo kɔnɔ …*. Compare **o de kosɔn** 'that is why', taught at B2."
   ],
   "ex": [
    [
     "Sariyaberew yɛ politikiw yɛ, ka sabu kɛ politikimɔgɔw dɛ yɛ u dan.",
     "Laws are politics, because politicians create them."
    ],
    [
     "Ɲinɛ bamayɛlɛmalenw joli sira fɛ de kɛra baganw ye minnu tara ka caya biyomedisini ɲininiw na, bawo u sɔngɔ man gɛlɛn ani a ka nɔgɔn ka baara kɛ ni a ye.",
     "Genetically modified mice have been the animals most used in biomedical research, because they are cheap and easy to work with."
    ],
    [
     "Satellite cira sanfɛ filikurun dɔ fɛ. ɲininikɛlaw bɛ baara kɛ ni telescopes ye sanfɛ bawo dugukolo lahala bɛ anw ka yeelen ni filɛli lafili.",
     "The satellite was sent into space by a rocket. Scientists use telescopes in space because the earth's atmosphere distorts our light and view."
    ],
    [
     "Kasara in kƐyɔrɔ yera bii wa yen lasɔrɔ ka gƐlƐn o cogoya kɔsɔn polosi fila bilara ka jigin kungokolo kɔnɔ yasa ka taa a yɔrɔw ani ka mɔgɔnilamaw ɲinni.",
     "The crash site was found today and is so hard to reach that two police officers were dropped into the jungle to hike to the scene and look for survivors."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: Laws are politics, because politicians create them.",
     [
      "Sariyaberew yɛ politikiw yɛ, ka sabu kɛ politikimɔgɔw dɛ yɛ u dan."
     ]
    ],
    [
     "Say in Bambara: because they are cheap (their price is not high)",
     [
      "bawo u sɔngɔ man gɛlɛn"
     ]
    ],
    [
     "Say in Bambara: because of that",
     [
      "o kɔsɔn",
      "o cogoya kɔsɔn"
     ]
    ],
    [
     "Say in Bambara: I am staying at home because I am not well.",
     [
      "N bɛ to so bawo n man kɛnɛ."
     ]
    ],
    [
     "Say in Bambara: Scientists use telescopes in space because the earth's atmosphere distorts our light and view.",
     [
      "ɲininikɛlaw bɛ baara kɛ ni telescopes ye sanfɛ bawo dugukolo lahala bɛ anw ka yeelen ni filɛli lafili."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mun kɔsɔn?",
   "lines": [
    [
     "A",
     "I ma na lakɔli la kunu. Mun kɔsɔn?",
     "You didn't come to school yesterday. Why?"
    ],
    [
     "B",
     "N ma na bawo n man kɛnɛ. N kun tun bɛ n dimi.",
     "I didn't come because I'm not well. My head was hurting."
    ],
    [
     "A",
     "I taara dɔgɔtɔrɔso la wa?",
     "Did you go to the clinic?"
    ],
    [
     "B",
     "Awɔ, dɔgɔtɔrɔ ye fura di n ma.",
     "Yes, the doctor gave me medicine."
    ],
    [
     "A",
     "Bi i bɛ baara kɛ wa?",
     "Are you working today?"
    ],
    [
     "B",
     "Ayi, n bɛ to so bi, bawo dɔgɔtɔrɔ ko n ka kan ka lafiya.",
     "No, I'm staying at home today, because the doctor said I must rest."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B come to school?",
     "a": [
      "because B was not well",
      "B had a headache"
     ]
    },
    {
     "q": "Why is B staying at home today?",
     "a": [
      "the doctor said B must rest",
      "to rest"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph explaining why you are learning this language. Give at least three reasons, and link them with bawo, sabu and kɔsɔn.",
   "sub": "A good answer states the main fact first, then adds reasons with bawo and sabu, and uses o kɔsɔn once to show a consequence.",
   "use": [
    "bawo",
    "kɔsɔn"
   ],
   "model": [
    "N bɛ kan in kalan bawo n teri caman sigilen bɛ Bamakɔ. N b'a fɛ ka kuma ni u ye. Sini n bɛna taa Segu, o kɔsɔn n bɛ kalan kɛ kosɛbɛ. Kan in ka di n ye, sabu jeliw bɛ a kuma.",
    "The model gives one fact and backs it with three linked reasons."
   ]
  }
 },
 {
  "level": "B2",
  "title": "A jɔra … fɛ: saying what was done",
  "goal": "Say what was built, set up or named without a passive voice, and name the doer with fɛ.",
  "can": [
   "I can make the affected thing the subject with an intransitive completed verb: jɔra (was built), sabatira (was established).",
   "I can name the doer with … fɛ and say what something is called with bɛ wele ko."
  ],
  "words": [
   [
    "jɔ",
    "to build, set up",
    "v"
   ],
   [
    "wele",
    "to call",
    "v"
   ],
   [
    "bɛ wele ko",
    "is called",
    "phrase"
   ],
   [
    "sabati",
    "to establish, make firm",
    "v"
   ],
   [
    "laɲini",
    "plan, intention; inquiry",
    "n"
   ],
   [
    "ɲinini",
    "research, investigation",
    "n"
   ],
   [
    "shato",
    "castle",
    "n"
   ],
   [
    "misiri",
    "mosque",
    "n"
   ],
   [
    "fɛ",
    "by (the doer)",
    "prep"
   ],
   [
    "kɛra",
    "was done, was made",
    "v"
   ]
  ],
  "grammar": {
   "title": "Impersonal statements without a passive",
   "summary": "Make the affected thing the subject and add the doer with fɛ: Shato ɲɛnɛma dɔw jɔra … koloniw fɛ means some castles were built by the colonies.",
   "body": [
    "Bambara has no passive voice (WALS: Passive absent). Instead, a transitive verb can be used without an object: the thing affected becomes the subject and the verb takes the intransitive completed ending **-ra/-la/-na**: *Doniya-so sabatira Abbasid-la Baghdad, Iraq* 'The House of Wisdom was established in Abbasid-era Baghdad, Iraq.'",
    "If you want to name the doer, add it with the postposition **fɛ** 'by': *Shato ɲɛnɛma dɔw jɔra Amerikijamanaw kan Ɛsipaɲi ni faransi koloniw fɛ* 'Some true castles were built in the Americas by the Spanish and French colonies.'",
    "**kɛra** 'was done, was made' often combines with **walasa** for purpose: *Laɲini dɔ kɛra walasa ka ɲininiw kɛ* 'An inquiry was set up to investigate.'",
    "For names, use **bɛ wele ko** 'is called' + the name: *O ko in bɛ Weele ko datum shift* 'This phenomenon is called datum shift.' Add **bi** 'today' or **ka caya** 'mostly' to compare names: *Dugu in bɛ wele ka caya ko Kɔnsitantinɔpili ani bi a bɛ wele ko Isitanbulu).*"
   ],
   "ex": [
    [
     "Shato ɲɛnɛma dɔw jɔra Amerikijamanaw kan Ɛsipaɲi ni faransi koloniw fɛ.",
     "Some true castles were built in the Americas by the Spanish and French colonies."
    ],
    [
     "Doniya-so sabatira Abbasid-la Baghdad, Iraq.",
     "The House of Wisdom was established in Abbasid-era Baghdad, Iraq."
    ],
    [
     "Laɲini dɔ kɛra walasa ka ɲininiw kɛ",
     "An inquiry was set up to investigate."
    ],
    [
     "O ko in bɛ Weele ko datum shift.",
     "This phenomenon is called datum shift."
    ],
    [
     "Dugu in bɛ wele ka caya ko Kɔnsitantinɔpili ani bi a bɛ wele ko Isitanbulu).",
     "The city is more often called Constantinople and today it is called Istanbul."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: Some true castles were built in the Americas by the Spanish and French colonies.",
     [
      "Shato ɲɛnɛma dɔw jɔra Amerikijamanaw kan Ɛsipaɲi ni faransi koloniw fɛ."
     ]
    ],
    [
     "Say in Bambara: This phenomenon is called datum shift.",
     [
      "O ko in bɛ Weele ko datum shift."
     ]
    ],
    [
     "Say in Bambara: An inquiry was set up to investigate.",
     [
      "Laɲini dɔ kɛra walasa ka ɲininiw kɛ"
     ]
    ],
    [
     "Say in Bambara: This house was built in 1960.",
     [
      "So in jɔra san 1960."
     ]
    ],
    [
     "Say in Bambara: This city is also called Istanbul.",
     [
      "Dugu in fana bɛ wele ko Isitanbulu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lakɔli in jɔra tuma jumɛn?",
   "lines": [
    [
     "A",
     "Lakɔli in jɔra tuma jumɛn?",
     "When was this school built?"
    ],
    [
     "B",
     "A jɔra san 1960.",
     "It was built in 1960."
    ],
    [
     "A",
     "A jɔra mɔgɔ jumɛn fɛ?",
     "Who was it built by?"
    ],
    [
     "B",
     "A jɔra dugu mɔgɔw fɛ.",
     "It was built by the people of the town."
    ],
    [
     "A",
     "Misiri in dun?",
     "And this mosque?"
    ],
    [
     "B",
     "U ko misiri in sannaba ye waa kelen ye.",
     "They say this mosque is a thousand years old."
    ],
    [
     "A",
     "Laɲini dɔ kɛra walasa ka lakɔli kura jɔ.",
     "A plan was made to build a new school."
    ]
   ],
   "qs": [
    {
     "q": "Who built the school?",
     "a": [
      "the people of the town",
      "the town's people"
     ]
    },
    {
     "q": "When was the school built?",
     "a": [
      "in 1960",
      "1960"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a building or place in your town for a visitor's guide: when it was built, who built it if you know, what it is called, and what is planned for it now. Do not invent facts; write about a place you know.",
   "sub": "A good answer makes the place the subject of jɔra or sabatira, names the doer with fɛ, gives the name with bɛ wele ko, and adds one purpose with walasa.",
   "use": [
    "jɔ",
    "wele"
   ],
   "model": [
    "Lakɔli kura bɛ n ka dugu kɔnɔ. A jɔra san 1960 dugu mɔgɔw fɛ. A bɛ wele ko Lakɔli Kura. Bi kalanden caman bɛ yen. Laɲini dɔ kɛra walasa ka kalanso wɛrɛ jɔ.",
    "The model never says who did what as a grammatical subject except with fɛ, which is how Bambara avoids a passive."
   ]
  }
 },
 {
  "level": "B2",
  "title": "O nana ni … ye: cause and effect",
  "goal": "Link causes and effects across sentences with nana ni … ye, b'a to and bɔ … la.",
  "can": [
   "I can say that something led to something else with X nana ni Y ye.",
   "I can say that something causes a result with o b'a to.",
   "I can say that a result comes from a cause with bɔra … la and sababu."
  ],
  "words": [
   [
    "nana ni … ye",
    "led to, brought about",
    "phrase"
   ],
   [
    "b'a to",
    "makes it so that, causes",
    "phrase"
   ],
   [
    "sababu",
    "cause, reason",
    "n"
   ],
   [
    "taɲɛw",
    "developments, events",
    "n"
   ],
   [
    "fanga",
    "power",
    "n"
   ],
   [
    "cayali",
    "increase",
    "n"
   ],
   [
    "jago",
    "trade",
    "n"
   ],
   [
    "sanu",
    "gold",
    "n"
   ],
   [
    "kɔgɔ",
    "salt",
    "n"
   ],
   [
    "jula",
    "trader, merchant",
    "n"
   ],
   [
    "gɛlɛya",
    "difficulty",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "X nana ni Y ye means X led to Y: Nin taɲɛw nunun de nana ni dugu maraw ni jamana maraw ye means these developments led to states and empires.",
   "body": [
    "**X nana ni Y ye**, literally 'X came with Y', means 'X led to Y, X brought Y': *Nin taɲɛw nunun de nana ni dugu maraw ni jamana maraw ye* 'These developments led to territorial states and empires.' The particle **de** puts the focus on the cause.",
    "Begin a new sentence with **o** 'that' to point back to the cause: *O nana ni politiki fanga ba ye sanfɛ hɔrɔn ma* 'This brought great political power to the higher nobility.'",
    "**O b'a to** (o bɛ a to) + a clause means 'that makes it so that': *O b'a to u be seka dogo yɔrɔw camana kabɔ fɛnɲɛnɛmani minɛnaw ma* 'This gives them many more small places to hide from predators.'",
    "To go from the effect back to the cause, make the result the subject of **bɔ … la** 'come from': *Takulu kela cayali bɔra Rodinia karili la o waati kelen lamini la* 'Increased volcanic activity resulted from the break-up of Rodinia.' With **sababu** 'cause': *O sababu bɛ bɔ minɛni la …* 'The cause of this is annexation …'."
   ],
   "ex": [
    [
     "Nin taɲɛw nunun de nana ni dugu maraw ni jamana maraw ye.",
     "These developments led to the rise of territorial states and empires."
    ],
    [
     "O nana ni politiki fanga ba ye sanfɛ hɔrɔn ma.",
     "This brought great political power to the higher nobility."
    ],
    [
     "O b'a to u be seka dogo yɔrɔw camana kabɔ fɛnɲɛnɛmani minɛnaw ma.",
     "This gives them a wider range of small places to hide from predators."
    ],
    [
     "Takulu kela cayali bɔra Rodinia karili la o waati kelen lamini la.",
     "Increased volcanic activity resulted from the break-up of Rodinia at about the same time."
    ],
    [
     "O sababu bɛ bɔ minɛni la ani bolonɔ bila dugukolo la dugu dancɛw kɔnɔ.",
     "This is due to annexation and a large land footprint within the town's borders."
    ]
   ],
   "drills": [
    [
     "Say in Bambara: These developments led to the rise of territorial states and empires.",
     [
      "Nin taɲɛw nunun de nana ni dugu maraw ni jamana maraw ye."
     ]
    ],
    [
     "Say in Bambara: This brought great political power to the higher nobility.",
     [
      "O nana ni politiki fanga ba ye sanfɛ hɔrɔn ma."
     ]
    ],
    [
     "Say in Bambara: Increased volcanic activity resulted from the break-up of Rodinia at about the same time.",
     [
      "Takulu kela cayali bɔra Rodinia karili la o waati kelen lamini la."
     ]
    ],
    [
     "Say in Bambara: The rain brought a lot of water.",
     [
      "Sanji nana ni ji caman ye."
     ]
    ],
    [
     "Say in Bambara: This is due to annexation and a large land footprint within the town's borders.",
     [
      "O sababu bɛ bɔ minɛni la ani bolonɔ bila dugukolo la dugu dancɛw kɔnɔ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sanji ni sira",
   "lines": [
    [
     "A",
     "Sanji nana ni ji caman ye kunu.",
     "Yesterday the rain brought a lot of water."
    ],
    [
     "B",
     "Awɔ, o kɔsɔn sira ka gɛlɛn bi.",
     "Yes, because of that the road is difficult today."
    ],
    [
     "A",
     "Mobili caman ma se ka taa sugu la.",
     "Many cars could not get to the market."
    ],
    [
     "B",
     "O nana ni gɛlɛya caman ye julaw ma.",
     "That brought many difficulties to the traders."
    ],
    [
     "A",
     "Gɛlɛya in sababu bɛ bɔ sanji la dɔrɔn wa?",
     "Does the cause of this difficulty come only from the rain?"
    ],
    [
     "B",
     "Ayi, sira fana man ɲi.",
     "No, the road is also not good."
    ]
   ],
   "qs": [
    {
     "q": "What did the rain lead to for the traders?",
     "a": [
      "many difficulties",
      "problems"
     ]
    },
    {
     "q": "What other cause does B give?",
     "a": [
      "the road is not good",
      "the bad road"
     ]
    }
   ]
  },
  "text": {
   "title": "Dugubaw ani jago",
   "kind": "Article",
   "paras": [
    [
     "Dugu baw kun ye feere yɔrɔ baw ye, bololabaara minew ni politiki ɲɛmaw. Tali nɔgɔyara jisiraw fɛ-baw ni kɔkɔjiw fɛ.",
     "Cities were centres of trade, manufacturing and political power. Transport was made easier by waterways, by rivers and seas."
    ],
    [
     "Nin taɲɛw nunun de nana ni dugu maraw ni jamana maraw ye. Nin san bafila nata, siwilisasiɔnw walakatara diɲɛ kɔnɔ.",
     "These developments led to the rise of territorial states and empires. Over the following millennia, civilizations developed across the world."
    ],
    [
     "Siwilizasiyɔn wɛrɛ minnu kɛra Afiriki kɔnɔ, olu ye ɲɛtaa sɔrɔ o waati la. U ye taransi-Sahara jago tigiyata sanu na, sama kolola, kɔgɔla ani jɔnyala.",
     "Other civilizations in Africa advanced during this period. They controlled the trans-Saharan trade in gold, ivory, salt and slaves."
    ]
   ],
   "qs": [
    {
     "q": "What were cities centres of?",
     "a": [
      "trade, manufacturing and political power",
      "trade and power"
     ]
    },
    {
     "q": "What made transport easier?",
     "a": [
      "waterways",
      "rivers and seas"
     ]
    },
    {
     "q": "Which goods were part of the trans-Saharan trade?",
     "a": [
      "gold, ivory, salt and slaves",
      "gold and salt"
     ]
    }
   ]
  }
 }
]);
