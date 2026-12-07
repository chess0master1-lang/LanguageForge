import { advBlock } from './_adv.js';

// Hungarian B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HU_3 = advBlock('hu', 38, [
 {
  "level": "A1",
  "title": "A családom: van egy bátyám",
  "goal": "Name the people in your family, including older and younger brothers and sisters, and say who someone is.",
  "can": [
   "I can say Van egy bátyám and Három húgom van.",
   "I can say who someone is: Mary a nővérem; Tom nem a fiam.",
   "I can ask Van testvéred? and Hol vannak a szüleim?"
  ],
  "words": [
   [
    "bátyám",
    "my older brother",
    "n"
   ],
   [
    "öcsém",
    "my younger brother",
    "n"
   ],
   [
    "nővérem",
    "my older sister",
    "n"
   ],
   [
    "húgom",
    "my younger sister",
    "n"
   ],
   [
    "fiam",
    "my son",
    "n"
   ],
   [
    "lányom",
    "my daughter",
    "n"
   ],
   [
    "szüleim",
    "my parents",
    "n"
   ],
   [
    "szüleid",
    "your parents",
    "n"
   ],
   [
    "nagyapám",
    "my grandfather",
    "n"
   ],
   [
    "nagymamám",
    "my grandmother",
    "n"
   ],
   [
    "családom",
    "my family",
    "n"
   ],
   [
    "feleségem",
    "my wife",
    "n"
   ],
   [
    "férjem",
    "my husband",
    "n"
   ]
  ],
  "grammar": {
   "title": "Family words: bátyám, húgom and van egy …",
   "summary": "Hungarian names brothers and sisters by age: Van egy bátyám means I have an older brother.",
   "body": [
    "Hungarian has four words where English says brother or sister: **bátyám** (my older brother), **öcsém** (my younger brother), **nővérem** (my older sister) and **húgom** (my younger sister). The corpus sentence \"Van két nővérem és egy bátyám.\" means I have two older sisters and one older brother. When age does not matter, the general word is **testvér**: \"Nincs testvérem.\" (I have no brothers or sisters.)",
    "To say that you have a family member, use **van** with the family word: \"Van egy fiam.\" (I have a son.) With a number, the noun stays singular: \"Két fiam van.\" (I have two sons.) and \"Három húgom van.\" (I have three younger sisters.)",
    "The ending **-m**, **-am** or **-em** on these words means my: **fiam**, **lányom**, **feleségem**, **családom**. You will meet the whole possessive system at A2; at this stage learn the words as they stand. To say who someone is, put the person, then **a** / **az** and the family word, with no verb: \"Mary a nővérem.\" (Mary is my older sister.)",
    "To say no, put **nem** before the family word: \"Tom nem a fiam.\" (Tom is not my son.) To ask where your family is, use **vannak** for more than one person: \"Hol vannak a szüleim?\" (Where are my parents?)"
   ],
   "ex": [
    [
     "Van két nővérem és egy bátyám.",
     "I have two older sisters and one older brother."
    ],
    [
     "Három húgom van.",
     "I have three younger sisters."
    ],
    [
     "Mary a nővérem.",
     "Mary is my older sister."
    ],
    [
     "Tom nem a fiam.",
     "Tom is not my son."
    ],
    [
     "Van egy fiam és egy lányom.",
     "I have a son and a daughter."
    ],
    [
     "Nincs testvérem.",
     "I have no brothers or sisters."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: I have an older brother.",
     [
      "Van egy bátyám."
     ]
    ],
    [
     "Say in Hungarian: I have a younger sister.",
     [
      "Van egy húgom."
     ]
    ],
    [
     "Say in Hungarian: Tom is my son.",
     [
      "Tom a fiam."
     ]
    ],
    [
     "Say in Hungarian, number first: I have two sons.",
     [
      "Két fiam van."
     ]
    ],
    [
     "Ask in Hungarian: Where are my parents?",
     [
      "Hol vannak a szüleim?"
     ]
    ],
    [
     "Say in Hungarian: My family is small.",
     [
      "A családom kicsi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Van testvéred?",
   "lines": [
    [
     "A",
     "Van testvéred?",
     "Have you got a brother or a sister?"
    ],
    [
     "B",
     "Van egy bátyám és egy húgom.",
     "I have an older brother and a younger sister."
    ],
    [
     "A",
     "Itt vannak a szüleid?",
     "Are your parents here?"
    ],
    [
     "B",
     "Nem. A szüleim vidéken élnek.",
     "No. My parents live in the country."
    ],
    [
     "A",
     "És a bátyád?",
     "And your older brother?"
    ],
    [
     "B",
     "A bátyám egy kis faluban lakik.",
     "My older brother lives in a small village."
    ],
    [
     "A",
     "Ki az?",
     "Who is that?"
    ],
    [
     "B",
     "A lány ott a húgom.",
     "The girl over there is my younger sister."
    ]
   ],
   "qs": [
    {
     "q": "Where do B's parents live?",
     "a": [
      "in the country",
      "in the countryside"
     ]
    },
    {
     "q": "Where does B's older brother live?",
     "a": [
      "in a small village",
      "a small village"
     ]
    }
   ]
  },
  "text": {
   "title": "A családom",
   "kind": "Story",
   "paras": [
    [
     "A családom kicsi. Van egy bátyám és egy húgom. A szüleim vidéken élnek.",
     "My family is small. I have an older brother and a younger sister. My parents live in the country."
    ],
    [
     "A nagyapám nagyon lassan beszél. A nagymamám idős, de egészséges.",
     "My grandfather speaks very slowly. My grandmother is old but healthy."
    ],
    [
     "A bátyám egy kis faluban lakik. A húgom szereti a zenét. Szeretem a szüleimet.",
     "My older brother lives in a small village. My younger sister loves music. I love my parents."
    ]
   ],
   "qs": [
    {
     "q": "How does the grandfather speak?",
     "a": [
      "very slowly",
      "slowly"
     ]
    },
    {
     "q": "What does the younger sister love?",
     "a": [
      "music"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Senki, semmi, soha: saying no",
  "goal": "Say that nobody, nothing or never applies, and say not yet, not at all and me neither.",
  "can": [
   "I can say Senki sem jött and Semmit sem mondtam.",
   "I can put nem before the verb: Nem tudok semmit.",
   "I can say Én sem tudom, Egyáltalán nem fáj and Még nem vagyok kész."
  ],
  "words": [
   [
    "semmi",
    "nothing",
    "n"
   ],
   [
    "semmit",
    "nothing (as object)",
    "n"
   ],
   [
    "sosem",
    "never",
    "adv"
   ],
   [
    "sem",
    "not, not either (after a negative word)",
    "particle"
   ],
   [
    "sincs",
    "there isn't any (either)",
    "v"
   ],
   [
    "sehol",
    "nowhere",
    "adv"
   ],
   [
    "egyáltalán",
    "at all",
    "adv"
   ],
   [
    "én sem",
    "me neither, nor do I",
    "phrase"
   ],
   [
    "még nem",
    "not yet",
    "phrase"
   ],
   [
    "nem is",
    "not even",
    "phrase"
   ],
   [
    "jött",
    "came",
    "v"
   ],
   [
    "mondtam",
    "I said",
    "v"
   ]
  ],
  "grammar": {
   "title": "Negative words: senki sem, semmit sem, soha nem",
   "summary": "In Hungarian negative words go together with a negative: Senki sem jön means No one is coming.",
   "body": [
    "Words such as **senki** (nobody), **semmi** / **semmit** (nothing) and **soha** / **sosem** (never) do not replace the negative: they come with it. \"Senki sem jön.\" (No one is coming.) \"Semmit sem mondtam.\" (I said nothing.) \"Soha nem láttam őt.\" (I have never seen him.) Hungarian marks negation with a particle placed before the verb.",
    "When the negative word stands first, the corpus shows both **sem** and **nem** after it: \"Senki sem jött.\" and \"Senki nem jött.\" (Nobody came.); \"Semmit sem tett.\" (She did nothing.) and \"Semmit nem kaptam.\" (I got nothing.)",
    "When the negative word comes after the verb, put **nem** before the verb and the negative word later: \"Nem mondtam semmit.\" (I didn't say anything.) \"Nem tudok semmit.\" (I don't know anything.)",
    "Three short patterns are worth learning whole: **én sem** (me neither): \"Én sem tudom.\"; **egyáltalán nem** (not at all): \"Egyáltalán nem fáj.\" (It doesn't hurt at all.); **még nem** (not yet): \"Még nem vagyok kész.\" (I'm not ready yet.)"
   ],
   "ex": [
    [
     "Senki sem jön.",
     "No one is coming."
    ],
    [
     "Semmit sem mondtam.",
     "I said nothing."
    ],
    [
     "Nem mondtam semmit.",
     "I didn't say anything."
    ],
    [
     "Soha nem láttam őt.",
     "I have never seen him."
    ],
    [
     "Én sem tudom.",
     "I don't know either."
    ],
    [
     "Egyáltalán nem fáj.",
     "It doesn't hurt at all."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: Nobody came.",
     [
      "Senki sem jött.",
      "Senki nem jött."
     ]
    ],
    [
     "Say in Hungarian, with nem before the verb: I don't know anything.",
     [
      "Nem tudok semmit."
     ]
    ],
    [
     "Say in Hungarian: I don't know either.",
     [
      "Én sem tudom."
     ]
    ],
    [
     "Say in Hungarian: It doesn't hurt at all.",
     [
      "Egyáltalán nem fáj."
     ]
    ],
    [
     "Say in Hungarian: I'm not ready yet.",
     [
      "Még nem vagyok kész."
     ]
    ],
    [
     "Say in Hungarian: Nothing is working.",
     [
      "Semmi sem működik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hol van mindenki?",
   "lines": [
    [
     "A",
     "Hol van mindenki?",
     "Where is everybody?"
    ],
    [
     "B",
     "Nem tudom. Senki sem jött.",
     "I don't know. Nobody came."
    ],
    [
     "A",
     "Tom sem? Nem mondott semmit?",
     "Not Tom either? Didn't he say anything?"
    ],
    [
     "B",
     "Nem mondott semmit.",
     "He didn't say anything."
    ],
    [
     "A",
     "Semmi sem működik.",
     "Nothing's working."
    ],
    [
     "B",
     "Nem is tudtam.",
     "I didn't even know that."
    ],
    [
     "A",
     "Még nem tudok semmit.",
     "I know nothing yet."
    ],
    [
     "B",
     "Én sem.",
     "Me neither."
    ]
   ],
   "qs": [
    {
     "q": "Who came?",
     "a": [
      "nobody",
      "no one"
     ]
    },
    {
     "q": "What did Tom say?",
     "a": [
      "nothing",
      "he didn't say anything"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a bad day at work: nobody came, you got nothing, and you still know nothing.",
   "sub": "Uses at least three negative words (senki, semmit, soha / sosem) with sem or nem, and one of egyáltalán nem or még nem.",
   "use": [
    "semmit",
    "egyáltalán",
    "még nem"
   ],
   "model": [
    "Senki sem jött. Semmit nem kaptam. Még nem tudok semmit. Egyáltalán nem tudok aludni. Soha senki sem mond nekem semmit!",
    "Each sentence pairs a negative word with sem or nem, and the last one stacks soha, senki and semmit as the corpus does."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Magasabb, mint én: comparing",
  "goal": "Compare people and things with -bb and mint or -nál / -nél, say by how much, name the best, and state a preference with inkább.",
  "can": [
   "I can compare with -bb, mint: A fiam magasabb, mint én.",
   "I can use -nál / -nél and a difference: Ő öt évvel fiatalabb nálam.",
   "I can say the best and a preference: Te vagy a legjobb; Inkább kávét kérek."
  ],
  "words": [
   [
    "magasabb",
    "taller",
    "adj"
   ],
   [
    "idősebb",
    "older",
    "adj"
   ],
   [
    "fiatalabb",
    "younger",
    "adj"
   ],
   [
    "fontosabb",
    "more important",
    "adj"
   ],
   [
    "kisebb",
    "smaller",
    "adj"
   ],
   [
    "jobb",
    "better",
    "adj"
   ],
   [
    "legjobb",
    "best",
    "adj"
   ],
   [
    "legszebb",
    "most beautiful",
    "adj"
   ],
   [
    "mint",
    "than",
    "conj"
   ],
   [
    "nálad",
    "than you",
    "pron"
   ],
   [
    "sokkal",
    "much (with a comparative)",
    "adv"
   ],
   [
    "inkább",
    "rather",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Comparing: -bb, mint, -nál / -nél and leg-",
   "summary": "Add -bb to compare: A fiam magasabb, mint én means My son is taller than I am.",
   "body": [
    "The comparative adds **-bb**, usually with a linking vowel: magas becomes **magasabb**, idős becomes **idősebb**, fontos becomes **fontosabb**. \"A fiam magasabb, mint én.\" (My son is taller than I am.) Good is irregular: jó becomes **jobb**: \"A valami jobb, mint a semmi.\" (Something is better than nothing.)",
    "There are two ways to say than. With **mint**, the compared thing keeps its plain form and a comma comes before mint: \"Az ember fontosabb, mint a pénz.\" Or add **-nál** / **-nél** to the compared thing, with no mint: \"Idősebb nálam.\" (He is older than I am.) and \"Idősebb Tomnál.\" (She's older than Tom.)",
    "To say by how much, add **-val** / **-vel** to the amount: \"Ő öt évvel fiatalabb nálam.\" (She is five years younger than me.) For a big difference use **sokkal**: \"Sokkal fiatalabb nálad.\" (He's much younger than you.)",
    "The superlative puts **leg-** before the comparative: **legjobb**, **legszebb**: \"Mari a legszebb nő, akit ismerek.\" To prefer one thing to another, use **inkább … mint**: \"Inkább iszom kávét, mint teát.\" (I'd rather drink coffee than tea.)"
   ],
   "ex": [
    [
     "A fiam magasabb, mint én.",
     "My son is taller than I am."
    ],
    [
     "Az ember fontosabb, mint a pénz.",
     "People are more important than money."
    ],
    [
     "Idősebb nálam.",
     "He is older than I am."
    ],
    [
     "Ő öt évvel fiatalabb nálam.",
     "She is five years younger than me."
    ],
    [
     "Mari a legszebb nő, akit ismerek.",
     "Mary is the most beautiful woman I know."
    ],
    [
     "Inkább iszom kávét, mint teát.",
     "I'd rather drink coffee than tea."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian with mint: A cat is smaller than a dog.",
     [
      "Egy macska kisebb, mint egy kutya."
     ]
    ],
    [
     "Say in Hungarian with -nál / -nél and no mint: He is taller than you.",
     [
      "Magasabb nálad."
     ]
    ],
    [
     "Say in Hungarian: He's much younger than you.",
     [
      "Sokkal fiatalabb nálad."
     ]
    ],
    [
     "Say in Hungarian: You're the best.",
     [
      "Te vagy a legjobb."
     ]
    ],
    [
     "Say in Hungarian: I'd rather have coffee.",
     [
      "Inkább kávét kérek."
     ]
    ],
    [
     "Say in Hungarian with mint: Tom is a bit older than Mary.",
     [
      "Tom egy kicsit idősebb, mint Mary."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A bátyám",
   "lines": [
    [
     "A",
     "Ő idősebb vagy fiatalabb, mint te?",
     "Is he older or younger than you?"
    ],
    [
     "B",
     "Idősebb nálam. Két évvel idősebb nálam.",
     "He's older than me. He's two years older than me."
    ],
    [
     "A",
     "És magasabb?",
     "And taller?"
    ],
    [
     "B",
     "Igen, egy fejjel magasabb nálam.",
     "Yes, he's taller than me by a head."
    ],
    [
     "A",
     "Mindenben jobb nálad?",
     "Is he better than you at everything?"
    ],
    [
     "B",
     "Nem! Én vagyok a legjobb!",
     "No! I am the best!"
    ],
    [
     "A",
     "Kávét vagy teát kérsz?",
     "Would you like coffee or tea?"
    ],
    [
     "B",
     "Inkább iszom kávét, mint teát.",
     "I'd rather drink coffee than tea."
    ]
   ],
   "qs": [
    {
     "q": "How much older is B's brother?",
     "a": [
      "two years",
      "two years older"
     ]
    },
    {
     "q": "What does B prefer to drink?",
     "a": [
      "coffee"
     ]
    }
   ]
  },
  "text": {
   "title": "Testvérek",
   "kind": "Story",
   "paras": [
    [
     "Van egy bátyám és egy húgom. A bátyám két évvel idősebb nálam, és magasabb, mint én. A húgom öt évvel fiatalabb nálam.",
     "I have an older brother and a younger sister. My brother is two years older than me and taller than I am. My sister is five years younger than me."
    ],
    [
     "Nem vagyok olyan nagy, mint a testvérem, de nagyobb vagyok, mint az apám. A bátyám mindenben jobb nálam.",
     "I am not as big as my brother, but I am bigger than my dad. My brother is better than me at everything."
    ],
    [
     "A húgom szereti a zenét. Ő a legjobb barátom. A legfontosabb, hogy együtt vagyunk.",
     "My sister loves music. She is my best friend. The most important thing is that we're together."
    ]
   ],
   "qs": [
    {
     "q": "Who is the narrator's best friend?",
     "a": [
      "the younger sister",
      "his younger sister",
      "the sister"
     ]
    },
    {
     "q": "How much younger than the narrator is the sister?",
     "a": [
      "five years"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Compare two people in your family: who is older, who is taller, who is better at something, and what matters most to you.",
   "sub": "Uses a comparative with mint and one with -nál / -nél, a difference with -val / -vel, and a superlative with leg-.",
   "use": [
    "idősebb",
    "legjobb",
    "mint"
   ],
   "model": [
    "A bátyám két évvel idősebb nálam. Magasabb, mint én, és mindenben jobb nálam. A húgom öt évvel fiatalabb nálam. Ő a legjobb barátom. A legfontosabb, hogy együtt vagyunk.",
    "The model uses both ways of saying than, gives a difference with évvel, and ends with two superlatives."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Jártál már valaha …? Experiences",
  "goal": "Ask and answer about life experiences and results with már, valaha, még nem and még soha.",
  "can": [
   "I can ask Jártál már valaha Brazíliában? and Ettél már nyers halat?",
   "I can say not yet and never with még nem and még sosem: Még nem találkoztunk; Még sosem voltam szerelmes.",
   "I can report a result with már: Ez már háromszor megtörtént velem."
  ],
  "words": [
   [
    "valaha",
    "ever",
    "adv"
   ],
   [
    "ezelőtt",
    "before, previously",
    "adv"
   ],
   [
    "korábban",
    "earlier, before",
    "adv"
   ],
   [
    "életemben",
    "in my life",
    "adv"
   ],
   [
    "jártál",
    "you have been (somewhere)",
    "v"
   ],
   [
    "ettél",
    "you ate, have you eaten",
    "v"
   ],
   [
    "láttál",
    "you saw, have you seen",
    "v"
   ],
   [
    "hallottál",
    "you heard, have you heard",
    "v"
   ],
   [
    "próbáltam",
    "I tried",
    "v"
   ],
   [
    "találkoztunk",
    "we met",
    "v"
   ],
   [
    "döntöttél",
    "you decided",
    "v"
   ],
   [
    "nyers",
    "raw",
    "adj"
   ],
   [
    "havat",
    "snow (as object)",
    "n"
   ],
   [
    "háromszor",
    "three times",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Experiences: már, valaha, még nem, még soha",
   "summary": "Hungarian asks about experiences with the past tense and már: Ettél már nyers halat? means Have you ever eaten raw fish?",
   "body": [
    "Hungarian has one past tense and no separate perfect: the past form does the work of English have done. To ask about an experience, use the past with **már**: \"Ettél már nyers halat?\" (Have you ever eaten raw fish?) \"Voltál már a tévében?\" (Have you ever been on TV?)",
    "**valaha** adds ever and makes the question about a whole life: \"Jártál már valaha Brazíliában?\" (Have you ever been in Brazil?) After a superlative it means ever too: \"A legrosszabb vicc, amit valaha hallottam.\" (That's the worst joke I've ever heard.)",
    "For not yet, use **még nem** with the past: \"Még nem láttuk.\" (We haven't seen it yet.) \"Még nem tanultam meg.\" For never so far, use **még soha** or **még sosem**: \"Még sosem voltam szerelmes.\" and \"Nem voltam még soha Magyarországon.\" (I've never been to Hungary.)",
    "**már** with the past also reports a result or a count so far: \"Ez már háromszor megtörtént velem.\" (That's already happened to me three times.) In a question it asks whether something is done: \"Találtál már munkát?\" (Have you found a job yet?)"
   ],
   "ex": [
    [
     "Ettél már nyers halat?",
     "Have you ever eaten raw fish?"
    ],
    [
     "Jártál már valaha Brazíliában?",
     "Have you ever been in Brazil?"
    ],
    [
     "A legrosszabb vicc, amit valaha hallottam.",
     "That's the worst joke I've ever heard."
    ],
    [
     "Még nem láttuk.",
     "We haven't seen it yet."
    ],
    [
     "Nem voltam még soha Magyarországon.",
     "I've never been to Hungary."
    ],
    [
     "Ez már háromszor megtörtént velem.",
     "That's already happened to me three times."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Hungarian, with valaha: Have you ever seen snow?",
     [
      "Láttál már valaha havat?"
     ]
    ],
    [
     "Ask a friend in Hungarian: Have you found a job yet?",
     [
      "Találtál már munkát?"
     ]
    ],
    [
     "Say in Hungarian with még sosem: I've never been in love.",
     [
      "Még sosem voltam szerelmes."
     ]
    ],
    [
     "Say in Hungarian: We haven't met.",
     [
      "Még nem találkoztunk."
     ]
    ],
    [
     "Say in Hungarian: I haven't tried.",
     [
      "Még nem próbáltam."
     ]
    ],
    [
     "Ask a friend in Hungarian: Have you ever heard of them?",
     [
      "Hallottál már róluk?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Utazások",
   "lines": [
    [
     "A",
     "Jártál már Brazíliában?",
     "Have you ever been in Brazil?"
    ],
    [
     "B",
     "Még nem. De voltam már Rómában.",
     "Not yet. But I've been to Rome."
    ],
    [
     "A",
     "Ettél már japán kaját?",
     "Have you ever eaten Japanese food?"
    ],
    [
     "B",
     "Igen, és ettem már nyers halat is.",
     "Yes, and I've eaten raw fish too."
    ],
    [
     "A",
     "Láttál már valaha havat?",
     "Have you ever seen snow?"
    ],
    [
     "B",
     "Még soha nem láttam.",
     "I've never seen it."
    ],
    [
     "A",
     "Döntöttél már?",
     "Have you decided?"
    ],
    [
     "B",
     "Még nem tudom egészen biztosan.",
     "I'm not quite sure yet."
    ]
   ],
   "qs": [
    {
     "q": "Which city has B already visited?",
     "a": [
      "Rome"
     ]
    },
    {
     "q": "Has B ever seen snow?",
     "a": [
      "no",
      "never"
     ]
    }
   ]
  },
  "text": {
   "title": "Életemben először",
   "kind": "Letter",
   "paras": [
    [
     "Nem voltam még soha Magyarországon. Még sosem voltam ilyen boldog.",
     "I've never been to Hungary before. I've never been so happy."
    ],
    [
     "Ettem már nyers halat és japán kaját is. Ez a legjobb dolog, amit valaha tettem.",
     "I've already eaten raw fish and Japanese food too. It's the best thing I ever did."
    ],
    [
     "Még nem láttam mindent. Még nem tanultam meg. Jártál már valaha Brazíliában?",
     "I haven't seen everything yet. I haven't learnt it yet. Have you ever been in Brazil?"
    ]
   ],
   "qs": [
    {
     "q": "Had the writer been to Hungary before?",
     "a": [
      "no",
      "never"
     ]
    },
    {
     "q": "What has the writer eaten?",
     "a": [
      "raw fish and Japanese food",
      "raw fish"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend (50–80 words) about things you have already done and things you have never done or not done yet, and ask about their experiences.",
   "sub": "Uses már with the past, at least one még nem and one még soha / még sosem, and a question with valaha.",
   "use": [
    "valaha",
    "nyers",
    "háromszor"
   ],
   "model": [
    "Szia, Peti! Képzeld, múlt héten megint Rómában voltam! Már háromszor jártam ott, de még mindig nem láttam mindent. Ettem finom halat is, de nyers halat még soha nem ettem. Te már kóstoltad? Jövőre messzebbre szeretnék utazni. Jártál már valaha Brazíliában? Én még nem voltam ott, de már elkezdtem portugálul tanulni. Ez a legjobb dolog, amit valaha tettem! Írj, és mesélj az utazásaidról!",
    "The model mixes a valaha question, még nem, még soha and a count with már, all in the past tense."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ha tudtam volna: the unreal past",
  "goal": "Talk about things that did not happen: unreal past conditions, regrets with bárcsak and as-if clauses with mintha.",
  "can": [
   "I can build the past conditional: Igent mondtam volna; Ha tudtam volna, elmondtam volna önnek.",
   "I can mix times: Ha az igazat mondta volna nekem, most nem lennék mérges.",
   "I can wish and pretend: Bárcsak tovább maradtunk volna Bostonban; Úgy teszek, mintha nem hallottam volna."
  ],
  "words": [
   [
    "bárcsak",
    "if only, I wish",
    "conj"
   ],
   [
    "mintha",
    "as if",
    "conj"
   ],
   [
    "volna",
    "would have (with a past-tense verb)",
    "particle"
   ],
   [
    "igent",
    "yes (as object)",
    "n"
   ],
   [
    "bárki",
    "anyone",
    "pron"
   ],
   [
    "másképp",
    "differently",
    "adv"
   ],
   [
    "térkép",
    "map",
    "n"
   ],
   [
    "türelmesebb",
    "more patient",
    "adj"
   ],
   [
    "sikerült",
    "succeeded, worked out",
    "v"
   ],
   [
    "kölcsön",
    "on loan, lent",
    "adv"
   ],
   [
    "leírtam",
    "I wrote down",
    "v"
   ],
   [
    "olcsóbb",
    "cheaper",
    "adj"
   ],
   [
    "reggelire",
    "for breakfast",
    "n"
   ]
  ],
  "grammar": {
   "title": "The unreal past: ha … volna, bárcsak and mintha",
   "summary": "A past-tense verb plus volna talks about what did not happen: Igent mondtam volna means I would've said yes.",
   "body": [
    "The past conditional is the ordinary past-tense form followed by **volna**: \"Igent mondtam volna.\" (I would've said yes.) \"Bárki lehetett volna.\" (It could have been anyone.) It describes something that could have happened but did not.",
    "In an unreal past condition, both halves take **volna**: \"Ha tudtam volna, elmondtam volna önnek.\" (If I had known it, I would have told you.) \"Ha leírtam volna, akkor nem felejtettem volna el.\" (Had I written it down, I wouldn't have forgotten it.) With a prefix verb the prefix may move behind nem, as in nem felejtettem volna el.",
    "The two halves can belong to different times. A past condition can have a present result with the -na / -ne conditional you met at B1: \"Ha az igazat mondta volna nekem, most nem lennék mérges.\" (If you had told me the truth, I would not be angry now.) The reverse also occurs: \"Ha egy kissé türelmesebb lennél, sikerült volna.\"",
    "**Bárcsak** with the past conditional is a regret about the past: \"Bárcsak tovább maradtunk volna Bostonban.\" (I wish we had stayed in Boston longer.) **Mintha** with it means as if: \"Úgy teszek, mintha nem hallottam volna.\" (I'll pretend I didn't hear that.)",
    "**lett volna** is the past conditional of van: \"Olcsóbb lett volna busszal menni, mint taxival.\" (It would've been cheaper to take a bus than a taxi.)"
   ],
   "ex": [
    [
     "Ha tudtam volna, elmondtam volna önnek.",
     "If I had known it, I would have told you."
    ],
    [
     "Ha leírtam volna, akkor nem felejtettem volna el.",
     "Had I written it down, I wouldn't have forgotten it."
    ],
    [
     "Ha az igazat mondta volna nekem, most nem lennék mérges.",
     "If you had told me the truth, I would not be angry now."
    ],
    [
     "Bárcsak tovább maradtunk volna Bostonban.",
     "I wish we had stayed in Boston longer."
    ],
    [
     "Úgy teszek, mintha nem hallottam volna.",
     "I'll pretend I didn't hear that."
    ],
    [
     "Olcsóbb lett volna busszal menni, mint taxival.",
     "It would've been cheaper to take a bus than a taxi."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: I would've said yes.",
     [
      "Igent mondtam volna."
     ]
    ],
    [
     "Say in Hungarian, formally: If I had known it, I would have told you.",
     [
      "Ha tudtam volna, elmondtam volna önnek."
     ]
    ],
    [
     "Say in Hungarian with bárcsak: I wish we had stayed in Boston longer.",
     [
      "Bárcsak tovább maradtunk volna Bostonban."
     ]
    ],
    [
     "Say in Hungarian with mintha: I'll pretend I didn't hear that.",
     [
      "Úgy teszek, mintha nem hallottam volna."
     ]
    ],
    [
     "Say in Hungarian: It could have been anyone.",
     [
      "Bárki lehetett volna."
     ]
    ],
    [
     "Say in Hungarian: I could have done better if I had had more time.",
     [
      "Jobban meg tudtam volna csinálni, ha több időm lett volna."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Taxival jöttünk",
   "lines": [
    [
     "A",
     "Miért nem hívtál korábban?",
     "Why didn't you call earlier?"
    ],
    [
     "B",
     "Ha nincs a térkép, nem találtuk volna meg az utat.",
     "If it hadn't been for the map, we wouldn't have found the way."
    ],
    [
     "A",
     "Olcsóbb lett volna busszal menni, mint taxival.",
     "It would've been cheaper to take a bus than a taxi."
    ],
    [
     "B",
     "Tudom. Bárcsak busszal mentünk volna!",
     "I know. I wish we had gone by bus!"
    ],
    [
     "A",
     "Boldog lettem volna, ha veled megyek.",
     "I would've been happy to go with you."
    ],
    [
     "B",
     "Igazad van. Korábban el kellett volna mondanom.",
     "You're right. I should have told you earlier."
    ]
   ],
   "qs": [
    {
     "q": "How did they find the way?",
     "a": [
      "with the map",
      "thanks to the map"
     ]
    },
    {
     "q": "What would have been cheaper?",
     "a": [
      "the bus",
      "going by bus",
      "taking a bus"
     ]
    }
   ]
  },
  "text": {
   "title": "Mit tettem volna másképp?",
   "kind": "Opinion",
   "paras": [
    [
     "Nem kellett volna ezt tennem, mégis megtettem. Ha leírtam volna, akkor nem felejtettem volna el.",
     "I shouldn't have done that, but I did. Had I written it down, I wouldn't have forgotten it."
    ],
    [
     "Ha tudtam volna, hogyan kell, magam is megcsináltam volna. Jobban meg tudtam volna csinálni, ha több időm lett volna.",
     "If I had known how to do it, I would've done it myself. I could have done better if I had had more time."
    ],
    [
     "Ha akkor tudtad volna, amit most tudsz, mit tettél volna másképp? Bárcsak tovább maradtunk volna Bostonban.",
     "If you'd known then what you know now, what would you have done differently? I wish we had stayed in Boston longer."
    ]
   ],
   "qs": [
    {
     "q": "Why did the writer forget?",
     "a": [
      "because they didn't write it down",
      "they didn't write it down"
     ]
    },
    {
     "q": "What would have helped the writer do better?",
     "a": [
      "more time"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ellopták a biciklimet: passive meaning",
  "goal": "Express passive meaning the Hungarian way: the third-person plural with no subject, azt mondják, and states with nyitva / zárva van.",
  "can": [
   "I can say what was done to something: Ellopták a kocsimat; A hidat a rómaiak építették.",
   "I can say what was done to me: Megkértek, hogy menjek el; Mindenkit meghívtak rajtam kívül.",
   "I can describe states and hearsay: Az iskola zárva van; Azt mondják, a szerelem vak."
  ],
  "words": [
   [
    "ellopták",
    "(it) was stolen, they stole",
    "v"
   ],
   [
    "építették",
    "(it) was built, they built",
    "v"
   ],
   [
    "letartóztatták",
    "(he) was arrested",
    "v"
   ],
   [
    "kirúgták",
    "(he) was fired",
    "v"
   ],
   [
    "meghívtak",
    "(people) were invited, they invited",
    "v"
   ],
   [
    "megkértek",
    "I was asked, they asked me",
    "v"
   ],
   [
    "találták",
    "(it) was found",
    "v"
   ],
   [
    "mondják",
    "they say, people say",
    "v"
   ],
   [
    "nyitva",
    "open",
    "adv"
   ],
   [
    "zárva",
    "closed, locked",
    "adv"
   ],
   [
    "csukva",
    "shut",
    "adv"
   ],
   [
    "bizonyítékot",
    "evidence (as object)",
    "n"
   ],
   [
    "rendőrség",
    "police",
    "n"
   ]
  ],
  "grammar": {
   "title": "Passive meaning: the subjectless they and -va / -ve van",
   "summary": "Hungarian often uses an impersonal they for the English passive: Ellopták a kocsimat means My car's been stolen.",
   "body": [
    "The most common way to say what was done to something is the verb in the third-person plural with no subject. The object keeps its **-t** and the verb takes the definite ending: \"Ellopták a kocsimat.\" (My car's been stolen.) \"A folyó alján találták.\" (It was found at the bottom of the river.)",
    "If you want to name who did it, make the doer the subject: \"A hidat a rómaiak építették.\" (The bridge was built by the Romans.) Hungarian word order is free, so the object can stand first, as here.",
    "When the person affected is me, the verb is indefinite and there is no object word: \"Megkértek, hogy menjek el.\" (I was asked to leave.) For other people, the object takes **-t**: \"Tomot kirúgták, miután háromszor elkésett.\" \"Mindenkit meghívtak rajtam kívül.\" (Everyone was invited except me.)",
    "For hearsay, **azt mondják** means they say or it is said: \"Azt mondják, a szerelem vak.\" (They say love is blind.)",
    "A state that results from an action uses an adverb in **-va** / **-ve** with **van**: \"Az iskola zárva van.\" (The school is closed.) \"Nyitva van ma a múzeum?\" \"Csukva voltak a szemeim, de nem aludtam.\""
   ],
   "ex": [
    [
     "Ellopták a kocsimat.",
     "My car's been stolen."
    ],
    [
     "A hidat a rómaiak építették.",
     "The bridge was built by the Romans."
    ],
    [
     "Megkértek, hogy menjek el.",
     "I was asked to leave."
    ],
    [
     "Mindenkit meghívtak rajtam kívül.",
     "Everyone was invited except me."
    ],
    [
     "Azt mondják, a szerelem vak.",
     "They say love is blind."
    ],
    [
     "Az iskola zárva van.",
     "The school is closed."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: My bag was stolen.",
     [
      "Ellopták a táskámat."
     ]
    ],
    [
     "Say in Hungarian: This bridge was built two years ago.",
     [
      "Ezt a hidat két évvel ezelőtt építették."
     ]
    ],
    [
     "Say in Hungarian: I was asked to be quiet.",
     [
      "Megkértek, hogy maradjak csendben."
     ]
    ],
    [
     "Say in Hungarian: Tom was arrested for drunken driving.",
     [
      "Tomot letartóztatták ittas vezetés miatt."
     ]
    ],
    [
     "Say in Hungarian: The restaurant is closed.",
     [
      "Az étterem zárva van."
     ]
    ],
    [
     "Say in Hungarian: No evidence was found.",
     [
      "Nem találtak bizonyítékot."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rossz hét",
   "lines": [
    [
     "A",
     "Mi történt?",
     "What happened?"
    ],
    [
     "B",
     "Tomot kirúgták, miután háromszor elkésett.",
     "Tom was fired after being late three times."
    ],
    [
     "A",
     "És a buli?",
     "And the party?"
    ],
    [
     "B",
     "Engem kivéve mindenkit meghívtak.",
     "All were invited but me."
    ],
    [
     "A",
     "Ellopták a biciklimet is.",
     "My bicycle was stolen too."
    ],
    [
     "B",
     "Az ajtó nyitva volt?",
     "Was the door open?"
    ],
    [
     "A",
     "Nem, az ajtók zárva voltak.",
     "No, the doors were closed."
    ]
   ],
   "qs": [
    {
     "q": "Why was Tom fired?",
     "a": [
      "he was late three times",
      "for being late three times"
     ]
    },
    {
     "q": "Who was not invited to the party?",
     "a": [
      "B",
      "the second speaker"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a report (70–100 words) for a local news page about a theft: what was stolen, what state the doors were in, what the police did and what people say.",
   "sub": "Uses at least two subjectless they verbs for passive meaning, one -va / -ve van state and azt mondják.",
   "use": [
    "ellopták",
    "zárva",
    "mondják"
   ],
   "model": [
    "Tegnap éjjel betörtek egy boltba a főutcán. Ellopták az összes új biciklit, sőt a tulajdonos számítógépét is elvitték. Reggel, amikor a tulajdonos megérkezett, az ajtók zárva voltak, de a hátsó ablak nyitva volt. Azonnal kihívták a rendőrséget. A rendőrök több órát töltöttek a boltban, és a szomszédokkal is beszéltek, de eddig nem találtak bizonyítékot. Azt mondják, éjfél után egy fehér autót láttak a ház előtt. Azt is mondják, hogy idén már a harmadik boltot rabolták ki a környéken. A rendőrök azt kérik, hogy aki látott valamit, hívja fel őket.",
    "The theft is told with the subjectless third-person plural (betörtek, ellopták, kihívták), the doors are described with zárva voltak, and azt mondják adds hearsay. The case is invented for the exercise."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Hagyd, engedd: letting and allowing",
  "goal": "Let, allow and forbid with hagy and enged, using an infinitive or hogy with the subjunctive.",
  "can": [
   "I can say Hagyd beszélni! and Hagyd Tomot énekelni.",
   "I can use hagy / enged with hogy: Tom nem hagyta, hogy segítsek; Engedd meg, hogy segítsek.",
   "I can say let in and let go: Engedd be Tomot! Engedd el a kutyát!"
  ],
  "words": [
   [
    "hagyd",
    "let (imperative, definite)",
    "v"
   ],
   [
    "hagyj",
    "let me, leave (imperative)",
    "v"
   ],
   [
    "hagyta",
    "(he) let",
    "v"
   ],
   [
    "hagyom",
    "I let",
    "v"
   ],
   [
    "engedd",
    "let, allow (imperative, definite)",
    "v"
   ],
   [
    "engedj",
    "let me (imperative)",
    "v"
   ],
   [
    "engedte",
    "(he) allowed",
    "v"
   ],
   [
    "békén",
    "alone, in peace",
    "adv"
   ],
   [
    "cserben",
    "down (in cserben hagy: let down)",
    "adv"
   ],
   [
    "vezessen",
    "(that he) drive",
    "v"
   ],
   [
    "válassz",
    "(that you) choose",
    "v"
   ],
   [
    "segítsek",
    "(that I) help",
    "v"
   ],
   [
    "énekelni",
    "to sing",
    "v"
   ]
  ],
  "grammar": {
   "title": "Letting and allowing: hagy and enged",
   "summary": "Hagy with an infinitive means let: Hagyd beszélni! means Let him speak.",
   "body": [
    "**hagy** (let) can take the person and an infinitive: \"Hagyd beszélni!\" (Let him speak.) \"Hagyd Tomot énekelni.\" (Let Tom sing.) \"Tom hagyta Maryt hazamenni.\" (Tom let Mary go home.)",
    "Both **hagy** and **enged** (allow) can also take **hogy** with the subjunctive you met at B1: \"Tom nem hagyta, hogy segítsek.\" (Tom wouldn't let me help.) \"Tamás nem engedte, hogy segítsek Máriának.\" \"Hagyom, hogy válassz.\" (I will let you choose.)",
    "With me, the imperative is indefinite: \"Hagyj aludni!\" (Let me sleep.) \"Engedj be!\" (Let me in.) With a prefix, **enged** means let in or let go: \"Engedd be Tomot!\" \"Engedd el a kutyát!\"",
    "To forbid, put **ne** before the imperative: \"Ne hagyd, hogy ő vezessen!\" (Don't let her drive.) \"Ne engedj be senkit ebbe az épületbe.\" Fixed phrases: \"Hagyjál békén!\" (Leave me alone!) and \"Most ne hagyd cserben Tomot.\" (Don't let Tom down now.)",
    "**Engedd meg, hogy …** is a polite way to offer: \"Engedd meg, hogy segítsek.\" (Allow me to help.) \"Engedd meg, hogy elmagyarázzam, miért.\" (Let me explain why.)"
   ],
   "ex": [
    [
     "Hagyd beszélni!",
     "Let him speak."
    ],
    [
     "Tom nem hagyta, hogy segítsek.",
     "Tom wouldn't let me help."
    ],
    [
     "Engedd be Tomot!",
     "Let Tom in."
    ],
    [
     "Ne hagyd, hogy ő vezessen!",
     "Don't let her drive."
    ],
    [
     "Engedd meg, hogy segítsek.",
     "Allow me to help."
    ],
    [
     "Hagyom, hogy válassz.",
     "I will let you choose."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian with hagy and an infinitive: Let Tom sing.",
     [
      "Hagyd Tomot énekelni."
     ]
    ],
    [
     "Say in Hungarian: Let me sleep!",
     [
      "Hagyj aludni!"
     ]
    ],
    [
     "Say in Hungarian with enged: Let the dog go.",
     [
      "Engedd el a kutyát!"
     ]
    ],
    [
     "Say in Hungarian with hagy: Leave me alone!",
     [
      "Hagyjál békén!"
     ]
    ],
    [
     "Say in Hungarian: Don't let anyone in this building.",
     [
      "Ne engedj be senkit ebbe az épületbe."
     ]
    ],
    [
     "Say in Hungarian with hagy: I'll let you tell Tom.",
     [
      "Hagyom, hogy elmondd Tomnak."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ki vezessen?",
   "lines": [
    [
     "A",
     "Hagyj aludni!",
     "Let me sleep!"
    ],
    [
     "B",
     "Kelj fel! Tom már itt van.",
     "Get up! Tom is already here."
    ],
    [
     "A",
     "Engedd be Tomot!",
     "Let Tom in."
    ],
    [
     "B",
     "Már bejött. Vezetni akar.",
     "He has already come in. He wants to drive."
    ],
    [
     "A",
     "Ne hagyd, hogy ő vezessen!",
     "Don't let him drive!"
    ],
    [
     "B",
     "Miért nem?",
     "Why not?"
    ],
    [
     "A",
     "Engedd meg, hogy elmagyarázzam, miért.",
     "Let me explain why."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom want to do?",
     "a": [
      "drive",
      "to drive"
     ]
    },
    {
     "q": "What does A first ask for?",
     "a": [
      "to sleep",
      "to be let sleep"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Mire megérkeztem, már elment: time in narrative",
  "goal": "Move a story backwards and forwards in time with mire, amint, amíg … nem, miközben, azóta and addigra.",
  "can": [
   "I can say what had already happened: Mire én megérkeztem, ő már elment.",
   "I can say as soon as and until: Amint meglátott, elrohant; Tom velem maradt, amíg a mentő meg nem érkezett.",
   "I can link to a later time: Nem beszéltem Tommal azóta, hogy visszajött Ausztráliából; Nem tudtam, hogy Tomi addigra már halott volt."
  ],
  "words": [
   [
    "mire",
    "by the time",
    "conj"
   ],
   [
    "addigra",
    "by then",
    "adv"
   ],
   [
    "azóta",
    "since then",
    "adv"
   ],
   [
    "amint",
    "as soon as",
    "conj"
   ],
   [
    "amíg",
    "while, until (with nem)",
    "conj"
   ],
   [
    "miközben",
    "while",
    "conj"
   ],
   [
    "felébredtem",
    "I woke up",
    "v"
   ],
   [
    "elrohant",
    "ran away",
    "v"
   ],
   [
    "eláll",
    "stops (of rain)",
    "v"
   ],
   [
    "visszaköltözött",
    "moved back",
    "v"
   ],
   [
    "mentő",
    "ambulance",
    "n"
   ],
   [
    "távol",
    "away",
    "adv"
   ],
   [
    "kirabolták",
    "(it) was robbed",
    "v"
   ],
   [
    "csekket",
    "cheque (as object)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses in narrative: mire, amint, amíg … nem, azóta",
   "summary": "Mire with már shows an earlier event: Mire én megérkeztem, ő már elment means By the time I arrived, he had already left.",
   "body": [
    "**mire** means by the time. Hungarian has one past tense, so the earlier of two past events is shown by **már** rather than by a special tense: \"Mire én megérkeztem, ő már elment.\" (By the time I arrived, he had already left.) \"Majdnem dél volt már, mire felébredtem.\"",
    "**amint** means as soon as. With the present it points to the future: \"Felhívlak, amint a reptérre érek.\" (I'll phone you as soon as I get to the airport.) With the past it narrates: \"Amint meglátott, elrohant.\" (As soon as he saw me, he ran away.)",
    "**amíg** alone means while: \"Amíg Londonban volt, angolt tanult.\" With **nem** it means until, and a verb prefix moves after nem: \"Tom velem maradt, amíg a mentő meg nem érkezett.\" \"Ne nyisd ki az ajtót, amíg a vonat meg nem áll.\" **miközben** stresses that two actions ran at the same time: \"Levelet írt, miközben zenét hallgatott.\"",
    "**azóta, hogy** means since: \"Nem beszéltem Tommal azóta, hogy visszajött Ausztráliából.\" Alone, **azóta** means since then: \"Tom azóta visszaköltözött Bostonba.\" **addigra** looks back from a point in the past: \"Nem tudtam, hogy Tomi addigra már halott volt.\""
   ],
   "ex": [
    [
     "Mire én megérkeztem, ő már elment.",
     "By the time I arrived, he had already left."
    ],
    [
     "Amint meglátott, elrohant.",
     "As soon as he saw me, he ran away."
    ],
    [
     "Tom velem maradt, amíg a mentő meg nem érkezett.",
     "Tom stayed with me until the ambulance arrived."
    ],
    [
     "Nem beszéltem Tommal azóta, hogy visszajött Ausztráliából.",
     "I haven't talked to Tom since he got back from Australia."
    ],
    [
     "Nem tudtam, hogy Tomi addigra már halott volt.",
     "I didn't know Tom was already dead by then."
    ],
    [
     "Levelet írt, miközben zenét hallgatott.",
     "He wrote a letter while listening to music."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian with mire: By the time I woke up, she wasn't there any more.",
     [
      "Mire felébredtem, már nem volt ott."
     ]
    ],
    [
     "Say in Hungarian with amint: We'll leave as soon as it stops raining.",
     [
      "Azonnal elindulunk, amint eláll az eső."
     ]
    ],
    [
     "Say in Hungarian with amíg: Don't open the door till the train stops.",
     [
      "Ne nyisd ki az ajtót, amíg a vonat meg nem áll."
     ]
    ],
    [
     "Say in Hungarian with azóta: Tom has since moved back to Boston.",
     [
      "Tom azóta visszaköltözött Bostonba."
     ]
    ],
    [
     "Say in Hungarian: Two months have passed since he left for France.",
     [
      "Két hónap múlt el azóta, hogy Franciaországba ment."
     ]
    ],
    [
     "Say in Hungarian with amíg: My house was robbed while I was away.",
     [
      "Kirabolták a házam, amíg távol voltam."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Elkéstem",
   "lines": [
    [
     "A",
     "Láttad Tomot?",
     "Did you see Tom?"
    ],
    [
     "B",
     "Nem. Mire én megérkeztem, ő már elment.",
     "No. By the time I arrived, he had already left."
    ],
    [
     "A",
     "Azóta nem beszéltél vele?",
     "Haven't you talked to him since?"
    ],
    [
     "B",
     "Nem beszéltem Tommal azóta, hogy visszajött Ausztráliából.",
     "I haven't talked to Tom since he got back from Australia."
    ],
    [
     "A",
     "Tom azóta visszaköltözött Bostonba.",
     "Tom has since moved back to Boston."
    ],
    [
     "B",
     "Nem tudtam. Felhívlak, amint hazaérek.",
     "I didn't know. I'll phone you as soon as I get home."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B see Tom?",
     "a": [
      "Tom had already left",
      "he had already left when B arrived"
     ]
    },
    {
     "q": "Where has Tom moved back to?",
     "a": [
      "Boston"
     ]
    }
   ]
  },
  "text": {
   "title": "Egy hosszú nap",
   "kind": "Story",
   "paras": [
    [
     "Majdnem dél volt már, mire felébredtem. Mire felébredtem, már nem volt ott.",
     "It was almost noon when I woke up. By the time I woke up, she wasn't there any more."
    ],
    [
     "Amint megkaptam a csekket, a bankba mentem. Kirabolták a házam, amíg távol voltam.",
     "As soon as I received the cheque, I went to the bank. My house was robbed while I was away."
    ],
    [
     "Itt kell várnom, amíg Tom ideér. Nem tudtam, hogy Tomi addigra már elment.",
     "I have to wait here until Tom gets here. I didn't know Tom had already left by then."
    ]
   ],
   "qs": [
    {
     "q": "When did the narrator wake up?",
     "a": [
      "almost noon",
      "nearly at noon"
     ]
    },
    {
     "q": "What happened while the narrator was at the bank?",
     "a": [
      "the house was robbed",
      "the house was burgled"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Nem igazán, nem túl: understatement",
  "goal": "Soften criticism and praise with nem túl, nem valami, nem igazán, nem rossz and meglehetősen.",
  "can": [
   "I can criticise mildly: Tom nem túl szorgalmas; Tom nem valami megbízható.",
   "I can say not really: Nem igazán élveztem a bulit.",
   "I can praise by understatement and qualify: Az angol tudása nem rossz; Párizs egy meglehetősen drága város."
  ],
  "words": [
   [
    "igazán",
    "really",
    "adv"
   ],
   [
    "nem igazán",
    "not really",
    "phrase"
   ],
   [
    "nem túl",
    "not very",
    "phrase"
   ],
   [
    "nem valami",
    "not very, not much of a",
    "phrase"
   ],
   [
    "nem rossz",
    "not bad",
    "phrase"
   ],
   [
    "meglehetősen",
    "rather, fairly",
    "adv"
   ],
   [
    "szorgalmas",
    "diligent, hard-working",
    "adj"
   ],
   [
    "megbízható",
    "reliable",
    "adj"
   ],
   [
    "lelkes",
    "enthusiastic",
    "adj"
   ],
   [
    "makacs",
    "stubborn",
    "adj"
   ],
   [
    "romantikus",
    "romantic",
    "adj"
   ],
   [
    "élveztem",
    "I enjoyed",
    "v"
   ],
   [
    "szomjas",
    "thirsty",
    "adj"
   ],
   [
    "sőt",
    "in fact, what is more",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Understatement: nem túl, nem valami, nem igazán, meglehetősen",
   "summary": "Negating a positive word softens criticism: Tom nem túl szorgalmas means Tom isn't very diligent.",
   "body": [
    "A gentle way to criticise is to negate a positive adjective with **nem túl** (not very): \"Tom nem túl szorgalmas.\" (Tom isn't very diligent.) \"Ez nem túl romantikus.\" The speaker avoids saying lazy or unromantic outright.",
    "**nem valami** + adjective works the same way: \"Tom nem valami megbízható.\" (Tom isn't very reliable.)",
    "**nem igazán** (not really) softens a verb or a feeling: \"Nem igazán élveztem a bulit.\" (I didn't really enjoy the party.) \"Nem igazán vagyok szomjas.\" A speaker can then drop the softening with **sőt**: \"Nem igazán kedvelem őt, sőt, ami azt illeti, utálom.\" (I don't like him much; in fact, I hate him.)",
    "Praise can be understated too: **nem rossz** means good, often with a qualification: \"Az angol tudása nem rossz, ahhoz képest, hogy csak két éve tanulja.\" (His English is not bad, seeing that he has studied for only two years.)",
    "**meglehetősen** (rather, fairly) qualifies an adjective: \"Párizs egy meglehetősen drága város.\" With an opinion it is blunter: \"Szerintem a terved meglehetősen ostoba.\""
   ],
   "ex": [
    [
     "Tom nem túl szorgalmas.",
     "Tom isn't very diligent."
    ],
    [
     "Tom nem valami megbízható.",
     "Tom isn't very reliable."
    ],
    [
     "Nem igazán élveztem a bulit.",
     "I didn't really enjoy the party."
    ],
    [
     "Nem igazán kedvelem őt, sőt, ami azt illeti, utálom.",
     "I don't like him much; in fact, I hate him."
    ],
    [
     "Az angol tudása nem rossz, ahhoz képest, hogy csak két éve tanulja.",
     "His English is not bad, seeing that he has studied for only two years."
    ],
    [
     "Párizs egy meglehetősen drága város.",
     "Paris is a rather expensive city."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian with nem túl: Tom isn't very enthusiastic.",
     [
      "Tom nem túl lelkes."
     ]
    ],
    [
     "Say in Hungarian with nem igazán: I'm not really that thirsty.",
     [
      "Nem igazán vagyok szomjas."
     ]
    ],
    [
     "Say in Hungarian: That's not really my job.",
     [
      "Ez nem igazán az én dolgom."
     ]
    ],
    [
     "Say in Hungarian, starting with Nem rossz: This game is not bad.",
     [
      "Nem rossz ez a játék."
     ]
    ],
    [
     "Say in Hungarian with meglehetősen: Tom is rather conservative, isn't he?",
     [
      "Tom meglehetősen konzervatív, nem igaz?"
     ]
    ],
    [
     "Say in Hungarian: I hope Tom isn't too stubborn.",
     [
      "Remélem, Tom nem túl makacs."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A buli után",
   "lines": [
    [
     "A",
     "Milyen volt a buli?",
     "How was the party?"
    ],
    [
     "B",
     "Nem igazán élveztem a bulit.",
     "I didn't really enjoy the party."
    ],
    [
     "A",
     "Miért? Tom nem volt ott?",
     "Why? Wasn't Tom there?"
    ],
    [
     "B",
     "Ott volt, de Tom nem túl lelkes.",
     "He was there, but Tom isn't very enthusiastic."
    ],
    [
     "A",
     "És a zene?",
     "And the music?"
    ],
    [
     "B",
     "A zene nem rossz.",
     "The music isn't bad."
    ],
    [
     "A",
     "Az igazat megvallva, én sem élveztem.",
     "To tell the truth, I didn't enjoy it either."
    ]
   ],
   "qs": [
    {
     "q": "Did B enjoy the party?",
     "a": [
      "not really",
      "no"
     ]
    },
    {
     "q": "What did B think of the music?",
     "a": [
      "not bad",
      "it was not bad"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Emelkedik, csökken: data and trends",
  "goal": "Describe figures and trends: percentages of a group, prices rising and falling, steady change and proportions.",
  "can": [
   "I can give a share: Az angol szavak nyolcvan százaléka idegen eredetű.",
   "I can describe rises and falls: A benzin ára folyamatosan emelkedik; A rizs ára csökkent.",
   "I can describe proportion and change: Kétszer annyit keres, mint én; Egyre rosszabb."
  ],
  "words": [
   [
    "százalék",
    "percent",
    "n"
   ],
   [
    "százaléka",
    "percent of (it)",
    "n"
   ],
   [
    "emelkedik",
    "rises, goes up",
    "v"
   ],
   [
    "emelkednek",
    "(they) rise",
    "v"
   ],
   [
    "csökken",
    "falls, goes down",
    "v"
   ],
   [
    "csökkent",
    "fell, went down",
    "v"
   ],
   [
    "ára",
    "its price, the price of",
    "n"
   ],
   [
    "árak",
    "prices",
    "n"
   ],
   [
    "infláció",
    "inflation",
    "n"
   ],
   [
    "folyamatosan",
    "steadily, continuously",
    "adv"
   ],
   [
    "továbbra is",
    "still, further",
    "phrase"
   ],
   [
    "egyre",
    "increasingly, more and more",
    "adv"
   ],
   [
    "átlag",
    "on average",
    "adv"
   ],
   [
    "kétszer annyi",
    "twice as much",
    "phrase"
   ],
   [
    "túlsúlyos",
    "overweight",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Describing data: százaléka, emelkedik, csökken and egyre",
   "summary": "A percentage of a group takes the possessive: Az angol szavak nyolcvan százaléka idegen eredetű means 80% of English words come from other languages.",
   "body": [
    "A percentage on its own is number + **százalék**: \"Kilencven százalék így gondolja.\" A percentage of something is a possessive, with the group first and **százaléka** after it: \"Az angol szavak nyolcvan százaléka idegen eredetű.\" \"Az amerikai felnőttek hatvankilenc százaléka túlsúlyos.\"",
    "Rises and falls use the -ik verbs **emelkedik** (goes up) and **csökken** (goes down), with the price as subject in **ára** (the price of): \"A benzin ára folyamatosan emelkedik.\" \"Az infláció csökken.\" In the past: \"A rizs ára csökkent.\" In the plural: \"Az árak továbbra is emelkednek.\"",
    "A steady trend is **egyre** + comparative (more and more): \"Az idő csak egyre rosszabb lett.\" (The weather was getting worse and worse.) \"Tom egyre jobban úszik.\" **folyamatosan** (steadily) and **továbbra is** (still) describe a trend that continues.",
    "Proportions use **-szor** with **annyi** or **akkora**: \"Kétszer annyit keres, mint én.\" (He earns twice as much as me.) \"A szobám háromszor akkora, mint a tiéd.\" An average is **átlag**: \"Naponta átlag két órát tanulok angolul.\""
   ],
   "ex": [
    [
     "Az angol szavak nyolcvan százaléka idegen eredetű.",
     "80% of all English words come from other languages."
    ],
    [
     "A benzin ára folyamatosan emelkedik.",
     "The cost of gasoline keeps on going up."
    ],
    [
     "Az árak továbbra is emelkednek.",
     "Prices are still rising."
    ],
    [
     "A rizs ára csökkent.",
     "The price of rice has come down."
    ],
    [
     "Kétszer annyit keres, mint én.",
     "He earns twice as much as me."
    ],
    [
     "Naponta átlag két órát tanulok angolul.",
     "I study English two hours a day on average."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: Inflation is down.",
     [
      "Az infláció csökken."
     ]
    ],
    [
     "Say in Hungarian, verb first: The price of eggs is going up.",
     [
      "Emelkedik a tojás ára."
     ]
    ],
    [
     "Say in Hungarian: The price of oil is down this week.",
     [
      "Az olaj ára e héten csökkent."
     ]
    ],
    [
     "Say in Hungarian: Sixty-nine percent of adult Americans are overweight.",
     [
      "Az amerikai felnőttek hatvankilenc százaléka túlsúlyos."
     ]
    ],
    [
     "Say in Hungarian: My room is three times as large as yours.",
     [
      "A szobám háromszor akkora, mint a tiéd."
     ]
    ],
    [
     "Say in Hungarian: This is getting worse.",
     [
      "Egyre rosszabb."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Az árak",
   "lines": [
    [
     "A",
     "Emelkedik a tojás ára.",
     "The price of eggs is going up."
    ],
    [
     "B",
     "Az árak továbbra is emelkednek.",
     "Prices are still rising."
    ],
    [
     "A",
     "De az olaj ára e héten csökkent.",
     "But the price of oil is down this week."
    ],
    [
     "B",
     "És a rizs ára is csökkent.",
     "And the price of rice has come down too."
    ],
    [
     "A",
     "Az infláció csökken, nem?",
     "Inflation is down, isn't it?"
    ],
    [
     "B",
     "Kilencven százalék így gondolja.",
     "Ninety percent of people think that way."
    ],
    [
     "A",
     "Akkor kilencven százalék rosszul gondolja.",
     "Then ninety percent are wrong."
    ]
   ],
   "qs": [
    {
     "q": "Which prices went down?",
     "a": [
      "oil and rice",
      "the price of oil and rice"
     ]
    },
    {
     "q": "Which price is going up?",
     "a": [
      "eggs",
      "the price of eggs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a report (100–130 words) on prices this week for a neighbourhood newsletter: what is going up, what has come down and what the general trend is.",
   "sub": "Uses emelkedik / emelkednek and csökken / csökkent with ára, a trend word (folyamatosan, továbbra is or egyre) and one figure.",
   "use": [
    "emelkedik",
    "csökkent",
    "folyamatosan"
   ],
   "model": [
    "Az árak a környékünkön továbbra is emelkednek, de már lassabban, mint a nyáron. A benzin ára folyamatosan emelkedik: egy hónap alatt öt százalékkal lett magasabb. Emelkedik a tojás ára is, és a piacon azt mondják, hogy karácsonyig nem lesz olcsóbb. A kenyér szintén egyre drágább. Vannak azonban jó hírek is. Az olaj ára e héten csökkent, és a rizs ára is csökkent egy kicsit. Az alma most különösen olcsó, hiszen idén sok termett. Az infláció tehát csökken. Ez persze nem azt jelenti, hogy minden olcsóbb lesz, csak azt, hogy az árak lassabban emelkednek. Aki pénzt szeretne megtakarítani, szombaton, zárás előtt menjen a piacra: ilyenkor sokan olcsóbban adják, ami megmaradt. Jövő héten újra megnézzük az árakat, és megírjuk, mi változott.",
    "The model states the overall trend first, then rises and falls price by price with ára as subject, and explains what falling inflation means. All prices and the five per cent figure are invented for the exercise."
   ]
  }
 }
]);
