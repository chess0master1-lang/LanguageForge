import { advBlock } from './_adv.js';

// Finnish B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FI_2 = advBlock('fi', 34, [
 {
  "level": "A1",
  "title": "Haluan, tarvitsen, pidän: wants, needs and likes",
  "goal": "Say what you want, need, like and love with haluan, tarvitsen, pidän and rakastan.",
  "can": [
   "I can say what I want: Haluan lisää rahaa; Haluan oppia ranskaa.",
   "I can say what I need: Tarvitsen paljon kirjoja.",
   "I can say what I like with the elative: Pidän lumesta; Pidän hänestä kovasti."
  ],
  "words": [
   [
    "haluan",
    "I want",
    "verb"
   ],
   [
    "tarvitsen",
    "I need",
    "verb"
   ],
   [
    "pidän",
    "I like",
    "verb"
   ],
   [
    "rakastan",
    "I love",
    "verb"
   ],
   [
    "oppia",
    "to learn",
    "verb"
   ],
   [
    "lisää",
    "more",
    "adv"
   ],
   [
    "rahaa",
    "money",
    "n"
   ],
   [
    "ruokaa",
    "food",
    "n"
   ],
   [
    "kirjoja",
    "books",
    "n"
   ],
   [
    "lumesta",
    "snow (elative)",
    "n"
   ],
   [
    "matematiikkaa",
    "mathematics",
    "n"
   ],
   [
    "todisteita",
    "proof, evidence",
    "n"
   ],
   [
    "kovasti",
    "very much",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Wanting, needing and liking",
   "summary": "Finnish says Haluan lisää rahaa for “I want more money” and Pidän lumesta for “I like snow”.",
   "body": [
    "Use **haluan** (“I want”) and **tarvitsen** (“I need”) with the thing you want or need: **Haluan lisää ruokaa** (“I want more food”), **Haluan lisää rahaa** (“I want more money”), **Tarvitsen paljon kirjoja** (“I need a lot of books”). With a verb, haluan is followed by the infinitive: **Haluan oppia ranskaa** (“I want to learn French”).",
    "To ask, add **-ko** to the verb: **Haluatko oppia ranskaa?** (“Do you want to learn French?”), **Haluatko tulla kanssani?** (“Do you want to go with me?”). To say no, use **en halua**: **En halua mennä kouluun** (“I don’t want to go to school”).",
    "**Pitää** (“to like”) takes the elative ending -sta / -stä on the thing or person you like: **Pidän lumesta** (“I like snow”), **Pidän hänestä kovasti** (“I like him very much”), **Pidän sinusta todella paljon!** (“I like you very much!”). **Rakastan** (\"I love\") is used without the elative ending in the example: **Rakastan matematiikkaa** (“I love math”)."
   ],
   "ex": [
    [
     "Haluan lisää ruokaa.",
     "I want more food."
    ],
    [
     "Haluan oppia ranskaa.",
     "I want to learn French."
    ],
    [
     "Tarvitsen paljon kirjoja.",
     "I need a lot of books."
    ],
    [
     "Pidän lumesta.",
     "I like snow."
    ],
    [
     "Pidän hänestä kovasti.",
     "I like him very much."
    ],
    [
     "En halua mennä kouluun.",
     "I don't want to go to school."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: I want more money.",
     [
      "Haluan lisää rahaa."
     ]
    ],
    [
     "Say in Finnish: I want to learn French.",
     [
      "Haluan oppia ranskaa."
     ]
    ],
    [
     "Say in Finnish: I need a lot of books.",
     [
      "Tarvitsen paljon kirjoja."
     ]
    ],
    [
     "Say in Finnish: I like snow.",
     [
      "Pidän lumesta."
     ]
    ],
    [
     "Say in Finnish: I like him very much.",
     [
      "Pidän hänestä kovasti."
     ]
    ],
    [
     "Say in Finnish: I don’t want to go to school.",
     [
      "En halua mennä kouluun."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Mitä haluat?",
   "lines": [
    [
     "A",
     "Haluatko oppia ranskaa?",
     "Do you want to learn French?"
    ],
    [
     "B",
     "Haluan oppia ranskaa.",
     "I want to learn French."
    ],
    [
     "A",
     "Mitä haluat ostaa?",
     "What do you want to buy?"
    ],
    [
     "B",
     "Tarvitsen paljon kirjoja.",
     "I need a lot of books."
    ],
    [
     "A",
     "Pidätkö sinä Tomista?",
     "Do you like Tom?"
    ],
    [
     "B",
     "Pidän hänestä kovasti.",
     "I like him very much."
    ],
    [
     "A",
     "Haluatko tulla meille?",
     "Do you want to come to my place?"
    ],
    [
     "B",
     "Haluan olla kanssasi milloin vain voin.",
     "I want to be with you whenever I can."
    ]
   ],
   "qs": [
    {
     "q": "What does B want to learn?",
     "a": [
      "french"
     ]
    },
    {
     "q": "What does B need?",
     "a": [
      "a lot of books",
      "books"
     ]
    },
    {
     "q": "How much does B like Tom?",
     "a": [
      "very much",
      "a lot"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Finnish about what you want, what you need and what you like. Use haluan and tarvitsen at least once, and use pidän with the elative (-sta / -stä) for something you like.",
   "sub": "Each sentence is built with haluan, tarvitsen or pidän; the liked thing takes -sta / -stä.",
   "use": [
    "haluan",
    "tarvitsen",
    "pidän"
   ],
   "model": [
    "Haluan oppia ranskaa. Tarvitsen paljon kirjoja. Pidän lumesta. En halua mennä kouluun. Rakastan matematiikkaa.",
    "Wants, needs and likes each use their own verb, and the liked thing (lumesta) carries the elative."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: saisinko, voisinko, haluaisitko",
  "goal": "Ask for things and permission politely with saisinko, voisinko and haluaisitko, and add kiitos.",
  "can": [
   "I can ask for something politely: Saisinko vähän lisää maitoa?",
   "I can ask permission politely: Voisinko puhua Tomin kanssa?",
   "I can offer politely: Haluaisitko vettä?"
  ],
  "words": [
   [
    "saisinko",
    "may I have",
    "verb"
   ],
   [
    "voisinko",
    "could I",
    "verb"
   ],
   [
    "haluaisitko",
    "would you like",
    "verb"
   ],
   [
    "voisitko",
    "could you",
    "verb"
   ],
   [
    "olkaa hyvä",
    "please, here you are",
    "phrase"
   ],
   [
    "maitoa",
    "milk",
    "n"
   ],
   [
    "teetä",
    "tea",
    "n"
   ],
   [
    "vettä",
    "water",
    "n"
   ],
   [
    "kakkua",
    "cake",
    "n"
   ],
   [
    "nimesi",
    "your name",
    "n"
   ],
   [
    "odottaa",
    "to wait",
    "verb"
   ],
   [
    "tulkaa sisään",
    "come in",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register: polite requests with the conditional",
   "summary": "Saisinko vähän lisää maitoa? means “Can I have some more milk?”, a softer request than Haluan lisää ruokaa.",
   "body": [
    "A plain statement of what you want is direct: **Haluan lisää ruokaa** (“I want more food”). To ask politely, Finnish turns the verb into a question with the conditional ending -isi- and -ko: **Saisinko vähän lisää maitoa?** (“Can I have some more milk?”), **Saisinko teetä?** (“Can I have some tea?”).",
    "Use **voisinko** to ask for permission and **haluaisitko** to offer: **Voisinko puhua Tomin kanssa?** (“Could I speak to Tom, please?”), **Voisinko vastata puhelimeen?** (“Can I answer the phone, please?”), **Haluaisitko vettä?** (“Would you like some water?”). To ask someone to do something, use **voisitko**: **Voisitko odottaa kunnes hän tulee takaisin, kiitos.** (“Please wait till he comes back.”).",
    "**Kiitos** can end a request or an order of food: **Vettä, kiitos.** (“Water, please.”), **Kylmää vettä, kiitos.** (“Cold water, please.”). **Ole hyvä ja** before a command also makes it polite: **Ole hyvä ja ota kakkua.** (“Please eat some cake.”). The plural form is **Olkaa hyvät ja ottakaa kakkua.**; both sentences carry the English “please”."
   ],
   "ex": [
    [
     "Saisinko vähän lisää maitoa?",
     "Can I have some more milk?"
    ],
    [
     "Voisinko puhua Tomin kanssa?",
     "Could I speak to Tom, please?"
    ],
    [
     "Haluaisitko vettä?",
     "Would you like some water?"
    ],
    [
     "Voisitko odottaa kunnes hän tulee takaisin, kiitos.",
     "Please wait till he comes back."
    ],
    [
     "Vettä, kiitos.",
     "Water, please."
    ],
    [
     "Ole hyvä ja ota kakkua.",
     "Please eat some cake."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: Can I have some more milk?",
     [
      "Saisinko vähän lisää maitoa?"
     ]
    ],
    [
     "Say in Finnish: Could I speak to Tom, please?",
     [
      "Voisinko puhua Tomin kanssa?"
     ]
    ],
    [
     "Say in Finnish: Would you like some water?",
     [
      "Haluaisitko vettä?"
     ]
    ],
    [
     "Say in Finnish: Cold water, please.",
     [
      "Kylmää vettä, kiitos."
     ]
    ],
    [
     "Say in Finnish: Can I have some tea?",
     [
      "Saisinko teetä?"
     ]
    ],
    [
     "Say in Finnish: Please eat some cake. (to one person)",
     [
      "Ole hyvä ja ota kakkua."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Kahvilassa",
   "lines": [
    [
     "A",
     "Terve! Hyvää huomenta!",
     "Hi! Good morning!"
    ],
    [
     "B",
     "Saisinko teetä?",
     "Can I have some tea?"
    ],
    [
     "A",
     "Haluaisitko jotain juotavaa?",
     "Would you like something to drink?"
    ],
    [
     "B",
     "Vettä, kiitos.",
     "Water, please."
    ],
    [
     "A",
     "Ole hyvä ja ota kakkua.",
     "Please eat some cake."
    ],
    [
     "B",
     "Saisinko vähän lisää maitoa?",
     "Can I have some more milk?"
    ],
    [
     "A",
     "Haluaisitko lisää olutta?",
     "Would you like some more beer?"
    ],
    [
     "B",
     "Voisinko saada nimesi, kiitos.",
     "May I have your name, please?"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask for first?",
     "a": [
      "tea"
     ]
    },
    {
     "q": "What does A offer to eat?",
     "a": [
      "cake"
     ]
    },
    {
     "q": "What does B ask for last?",
     "a": [
      "your name",
      "name"
     ]
    }
   ]
  },
  "text": {
   "title": "Voisinko puhua Tomin kanssa?",
   "kind": "Story",
   "paras": [
    [
     "Terve! Hyvää huomenta! Voisinko puhua Tomin kanssa?",
     "Hi! Good morning! Could I speak to Tom, please?"
    ],
    [
     "Voisitko odottaa kunnes hän tulee takaisin, kiitos. Haluaisitko jotain juotavaa?",
     "Please wait till he comes back. Would you like something to drink?"
    ],
    [
     "Saisinko lisää teetä? Ole hyvä ja ota kakkua. Kiitos kun tulit!",
     "Can I have some more tea? Please eat some cake. Thanks for coming!"
    ]
   ],
   "qs": [
    {
     "q": "Who does the visitor want to talk to?",
     "a": [
      "tom"
     ]
    },
    {
     "q": "What is the visitor asked to do?",
     "a": [
      "wait",
      "wait until he comes back"
     ]
    },
    {
     "q": "What does the visitor ask for?",
     "a": [
      "more tea",
      "tea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five polite sentences in Finnish for a visit: greet the host, ask to speak to someone, ask for something to drink and ask for your host’s name. Use saisinko or voisinko, and end one request with kiitos.",
   "sub": "Requests use the conditional saisinko / voisinko, not a plain statement of want, and kiitos closes at least one.",
   "use": [
    "saisinko",
    "voisinko"
   ],
   "model": [
    "Terve! Hyvää huomenta! Saisinko lisää teetä? Voisinko puhua Tomin kanssa? Voisinko saada nimesi, kiitos.",
    "Every request uses saisinko or voisinko and the last one ends with kiitos."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a café and want a waiter to bring you more tea. Ask for it politely.",
    "criteria": [
     "Uses the conditional saisinko, not a plain statement of want",
     "Names the thing asked for in the partitive (teetä)",
     "Phrases it as a question"
    ],
    "model": [
     "Saisinko lisää teetä?",
     "Can I have some more tea?"
    ],
    "evidence": [
     "Saisinko vähän lisää maitoa?",
     "Can I have some more milk?"
    ]
   },
   {
    "prompt": "You phone a household and want to speak to Tom. Ask permission politely.",
    "criteria": [
     "Uses voisinko to ask permission",
     "Asks to speak to Tom with kanssa",
     "Phrases it as a question"
    ],
    "model": [
     "Voisinko puhua Tomin kanssa?",
     "Could I speak to Tom, please?"
    ],
    "evidence": [
     "Voisinko vastata puhelimeen?",
     "Can I answer the phone, please?"
    ]
   },
   {
    "prompt": "You are a guest and want to ask your host one more question. Ask permission politely.",
    "criteria": [
     "Uses voisinko to ask permission",
     "Contains the verb kysyä",
     "Phrases it as a question"
    ],
    "model": [
     "Voisinko kysyä vielä toisen kysymyksen?",
     "Could I ask another question?"
    ],
    "evidence": [
     "Voisinko saada nimesi, kiitos.",
     "May I have your name, please?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Informal register: spoken Finnish beside standard Finnish",
  "goal": "Recognise and use the spoken (puhekieli) forms mä, sä, mun, mul and oon beside the standard minä, sinä, minun, minulla and olen.",
  "can": [
   "I can pair a standard sentence with its spoken form: En ole kotona / Mä en oo kotona.",
   "I can use spoken possession: Mul on kissa; Mun vaimo on kasvissyöjä.",
   "I can choose the standard form for a written note and the spoken form for casual speech."
  ],
  "words": [
   [
    "mä",
    "I (spoken)",
    "pron"
   ],
   [
    "sä",
    "you (spoken)",
    "pron"
   ],
   [
    "mun",
    "my (spoken)",
    "pron"
   ],
   [
    "mul",
    "I have (spoken)",
    "pron"
   ],
   [
    "oon",
    "I am (spoken)",
    "verb"
   ],
   [
    "oot",
    "you are (spoken)",
    "verb"
   ],
   [
    "ollaan",
    "we are (spoken)",
    "verb"
   ],
   [
    "lumest",
    "of snow (spoken)",
    "n"
   ],
   [
    "taskus",
    "in the pocket (spoken)",
    "n"
   ],
   [
    "kissa",
    "cat",
    "n"
   ],
   [
    "kasvissyöjä",
    "vegetarian",
    "n"
   ],
   [
    "sanakirja",
    "dictionary",
    "n"
   ],
   [
    "tykkää",
    "likes (spoken)",
    "verb"
   ]
  ],
  "grammar": {
   "title": "Spoken and standard Finnish side by side",
   "summary": "Mä en oo kotona and En ole kotona both mean “I’m not home”: the first is spoken, the second standard.",
   "body": [
    "The same meaning can be written in two registers. Standard Finnish: **En ole kotona.** Spoken Finnish (**puhekieli**): **Mä en oo kotona.** Both are glossed “I’m not home.” The spoken pronouns are shorter: **mä** for minä, **sä** for sinä (**Sä oot niin tyhmä.** “You’re so stupid.”), **mun** for minun.",
    "Possession shows the same pairs: **Minulla on auto.** (standard) and **Mul on auto.** (spoken), both “I have a car.” Compare also **Se on minun taskussani.** and **Se on mun taskus.**, both “It’s in my pocket”: the spoken form drops the ending and the possessive suffix. The verb olla shortens too: **Me olemme muuttuneet.** (standard) and **Me ollaan muututtu.** (spoken) both mean “We have changed.”",
    "Cases lose their final vowel: **Pidän lumesta.** (standard) and **Mä tykkään lumest.** (spoken) both mean “I like snow”; note that the spoken sentence also swaps pitää for tykätä. **Tomi pitää minusta.** and **Tomi tykkää musta.** are both “Tom likes me”. Choose the standard forms for what you write carefully and expect the spoken forms in casual talk and chat."
   ],
   "ex": [
    [
     "En ole kotona.",
     "I'm not home."
    ],
    [
     "Mä en oo kotona.",
     "I'm not home."
    ],
    [
     "Minulla on auto.",
     "I have a car."
    ],
    [
     "Mul on auto.",
     "I have a car."
    ],
    [
     "Pidän lumesta.",
     "I like snow."
    ],
    [
     "Mä tykkään lumest.",
     "I like snow."
    ]
   ],
   "drills": [
    [
     "Say in Finnish, in spoken Finnish: I’m not home.",
     [
      "Mä en oo kotona."
     ]
    ],
    [
     "Say in Finnish, in standard Finnish: I’m not home.",
     [
      "En ole kotona."
     ]
    ],
    [
     "Say in Finnish, in spoken Finnish: I have a car.",
     [
      "Mul on auto."
     ]
    ],
    [
     "Say in Finnish, in standard Finnish: I have a car.",
     [
      "Minulla on auto."
     ]
    ],
    [
     "Say in Finnish, in spoken Finnish: I like snow.",
     [
      "Mä tykkään lumest."
     ]
    ],
    [
     "Say in Finnish, in spoken Finnish: You’re so stupid.",
     [
      "Sä oot niin tyhmä."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Puhekieltä",
   "lines": [
    [
     "A",
     "Moi kaikki, mä oon Tomi.",
     "Hi everyone, I'm Tom."
    ],
    [
     "B",
     "Mä oon japanilainen.",
     "I am a Japanese."
    ],
    [
     "A",
     "Mul on kissa.",
     "I have a cat."
    ],
    [
     "B",
     "Mulla on sanakirja.",
     "I have a dictionary."
    ],
    [
     "A",
     "Mä tykkään lumest.",
     "I like snow."
    ],
    [
     "B",
     "Sä oot fiksu kaveri.",
     "You're a smart guy."
    ],
    [
     "A",
     "Mun vaimo on kasvissyöjä.",
     "My wife is a vegetarian."
    ],
    [
     "B",
     "Mulla on tosi hauskaa.",
     "I'm having lots of fun."
    ]
   ],
   "qs": [
    {
     "q": "What does A say about a pet?",
     "a": [
      "has a cat",
      "a cat"
     ]
    },
    {
     "q": "What does B have?",
     "a": [
      "a dictionary"
     ]
    },
    {
     "q": "What does A like?",
     "a": [
      "snow"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are texting a friend and want to say that you have a cat. Use the spoken form of the sentence.",
    "criteria": [
     "Uses the spoken form mul instead of minulla",
     "Says on kissa",
     "Writes a complete short sentence"
    ],
    "model": [
     "Mul on kissa.",
     "I have a cat."
    ],
    "evidence": [
     "Mul on auto.",
     "I have a car."
    ]
   },
   {
    "prompt": "You are leaving a careful written note and want to say that you are not at home. Use the standard form.",
    "criteria": [
     "Uses the standard En ole, not Mä en oo",
     "Includes kotona",
     "Writes a complete short sentence"
    ],
    "model": [
     "En ole kotona.",
     "I'm not home."
    ],
    "evidence": [
     "En ole kotona.",
     "I'm not home."
    ]
   },
   {
    "prompt": "You are chatting with a friend and want to say that you like snow. Use the spoken forms.",
    "criteria": [
     "Uses the spoken pronoun mä",
     "Uses tykkään and the shortened ending lumest",
     "Writes a complete short sentence"
    ],
    "model": [
     "Mä tykkään lumest.",
     "I like snow."
    ],
    "evidence": [
     "Mä tykkään lumest.",
     "I like snow."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite and informal address: sinä or te",
  "goal": "Address one person politely with te and the -tte verb ending, and use sinä with the -t ending in familiar address.",
  "can": [
   "I can ask a stranger for help politely: Anteeksi, mutta voisitteko auttaa?",
   "I can address a titled person with te forms: Olette aivan oikeassa, herra pääministeri!",
   "I can use the familiar form: Voisitko odottaa kunnes hän tulee takaisin, kiitos."
  ],
  "words": [
   [
    "te",
    "you (polite singular or plural)",
    "pron"
   ],
   [
    "teitä",
    "you (polite or plural object)",
    "pron"
   ],
   [
    "teille",
    "to you (polite or plural)",
    "pron"
   ],
   [
    "olette",
    "you are (polite or plural)",
    "verb"
   ],
   [
    "voisitteko",
    "could you (polite or plural)",
    "verb"
   ],
   [
    "herra",
    "sir, Mr",
    "n"
   ],
   [
    "pääministeri",
    "prime minister",
    "n"
   ],
   [
    "oikeassa",
    "right, correct",
    "adj"
   ],
   [
    "anteeksi",
    "excuse me, sorry",
    "intj"
   ],
   [
    "haluatte",
    "you want (polite or plural)",
    "verb"
   ],
   [
    "istua",
    "to sit",
    "verb"
   ],
   [
    "mielellämme",
    "gladly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: sinä and te address",
   "summary": "Oletko sinä kuollut? uses the familiar sinä, while Oletteko te Tomi? uses te to ask one person “Are you Tom?”.",
   "body": [
    "Finnish has two ways to say “you” to one person. The familiar one is **sinä** with the verb ending -t: **Oletko sinä kuollut?** (“Are you dead?”), **Voisitko odottaa kunnes hän tulee takaisin, kiitos.** (“Please wait till he comes back.”). The documented feature for Finnish is a binary politeness distinction in pronouns, and the corpus shows the other form too.",
    "Te takes the ending -tte: **Oletteko te Tomi?** (“Are you Tom?”), **Anteeksi, mutta voisitteko auttaa?** (“Excuse me, but can you help me?”), **Olette aivan oikeassa, herra pääministeri!** (“You are absolutely right, Mr Prime Minister!”). These sentences address a single person, with a title or an opening apology, so te is the polite form for one person.",
    "The same word te is also the plural: **Minne te kaikki olette menossa?** (“Where are you all going?”). Its other forms are **teitä**, **teille** and **teidän**: **Autamme teitä mielellämme.** (“We are glad to help you.”), **Teidän tulee tulla nopeasti.** (“You need to come quickly.”). Context tells you whether te means one person or several."
   ],
   "ex": [
    [
     "Oletko sinä kuollut?",
     "Are you dead?"
    ],
    [
     "Oletteko te Tomi?",
     "Are you Tom?"
    ],
    [
     "Voisitko odottaa kunnes hän tulee takaisin, kiitos.",
     "Please wait till he comes back."
    ],
    [
     "Anteeksi, mutta voisitteko auttaa?",
     "Excuse me, but can you help me?"
    ],
    [
     "Olette aivan oikeassa, herra pääministeri!",
     "You are absolutely right, Mr Prime Minister!"
    ],
    [
     "Autamme teitä mielellämme.",
     "We are glad to help you."
    ]
   ],
   "drills": [
    [
     "Say in Finnish, politely to one stranger: Excuse me, but can you help me?",
     [
      "Anteeksi, mutta voisitteko auttaa?"
     ]
    ],
    [
     "Say in Finnish, politely: Are you Tom?",
     [
      "Oletteko te Tomi?"
     ]
    ],
    [
     "Say in Finnish, familiar: Are you dead?",
     [
      "Oletko sinä kuollut?"
     ]
    ],
    [
     "Say in Finnish, politely to Mr Prime Minister: You are absolutely right.",
     [
      "Olette aivan oikeassa, herra pääministeri!"
     ]
    ],
    [
     "Say in Finnish: We are glad to help you.",
     [
      "Autamme teitä mielellämme."
     ]
    ],
    [
     "Say in Finnish, familiar: Please wait till he comes back.",
     [
      "Voisitko odottaa kunnes hän tulee takaisin, kiitos."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Te vai sinä?",
   "lines": [
    [
     "A",
     "Anteeksi, mutta voisitteko auttaa?",
     "Excuse me, but can you help me?"
    ],
    [
     "B",
     "Autamme teitä mielellämme.",
     "We are glad to help you."
    ],
    [
     "A",
     "Oletteko te Tomi?",
     "Are you Tom?"
    ],
    [
     "B",
     "Minä olen Tomi, Marin mies.",
     "I'm Tom, Mary's husband."
    ],
    [
     "A",
     "Olette aivan oikeassa.",
     "You are absolutely right."
    ],
    [
     "B",
     "Missä haluatte istua?",
     "What seats do you want?"
    ],
    [
     "A",
     "Teidän tulee tulla nopeasti.",
     "You need to come quickly."
    ],
    [
     "B",
     "Mihin olette menossa?",
     "Where are you guys going?"
    ]
   ],
   "qs": [
    {
     "q": "What does A first ask?",
     "a": [
      "for help",
      "can you help"
     ]
    },
    {
     "q": "Which pronoun does A use to ask whether B is Tom?",
     "a": [
      "te"
     ]
    },
    {
     "q": "What does B ask about sitting?",
     "a": [
      "where they want to sit"
     ]
    }
   ]
  },
  "text": {
   "title": "Herra pääministeri",
   "kind": "Story",
   "paras": [
    [
     "Anteeksi, mutta voisitteko auttaa? Oletteko te Tomi?",
     "Excuse me, but can you help me? Are you Tom?"
    ],
    [
     "Olette aivan oikeassa, herra pääministeri! Autamme teitä mielellämme.",
     "You are absolutely right, Mr Prime Minister! We are glad to help you."
    ],
    [
     "Oletko sinä kuollut? Voisitko odottaa kunnes hän tulee takaisin, kiitos.",
     "Are you dead? Please wait till he comes back."
    ]
   ],
   "qs": [
    {
     "q": "Who is addressed as herra pääministeri?",
     "a": [
      "the prime minister",
      "a single person"
     ]
    },
    {
     "q": "Which pronoun begins the first question?",
     "a": [
      "te"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You stop a stranger in the street to ask for help. Address the one person politely.",
    "criteria": [
     "Uses the polite te ending -tte (voisitteko)",
     "Opens with anteeksi",
     "Phrases it as a request"
    ],
    "model": [
     "Anteeksi, mutta voisitteko auttaa?",
     "Excuse me, but can you help me?"
    ],
    "evidence": [
     "Anteeksi, mutta voisitteko auttaa?",
     "Excuse me, but can you help me?"
    ]
   },
   {
    "prompt": "You are speaking to the prime minister and want to say that he is absolutely right. Address him politely.",
    "criteria": [
     "Uses olette, the polite verb ending",
     "Includes the title herra pääministeri",
     "Says aivan oikeassa"
    ],
    "model": [
     "Olette aivan oikeassa, herra pääministeri!",
     "You are absolutely right, Mr Prime Minister!"
    ],
    "evidence": [
     "Olette aivan oikeassa, herra pääministeri!",
     "You are absolutely right, Mr Prime Minister!"
    ]
   },
   {
    "prompt": "You are speaking to a friend and want to ask them to wait until someone comes back. Use the familiar form.",
    "criteria": [
     "Uses the familiar -t verb ending (voisitko), not -tte",
     "Ends the request with kiitos",
     "Phrases it as a request"
    ],
    "model": [
     "Voisitko odottaa kunnes hän tulee takaisin, kiitos.",
     "Please wait till he comes back."
    ],
    "evidence": [
     "Voisitko odottaa kunnes hän tulee takaisin, kiitos.",
     "Please wait till he comes back."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Word order for emphasis: harvoin, koskaan, vihdoinkin",
  "goal": "Front an adverb such as harvoin, koskaan or vihdoinkin to emphasise it, and recognise the emphatic word order.",
  "can": [
   "I can front a time or frequency adverb: Harvoin minä häntä tapaan.",
   "I can place vihdoinkin for relief: Vihdoinkin perjantai!",
   "I can use älä koskaan for a strong warning."
  ],
  "words": [
   [
    "harvoin",
    "seldom",
    "adv"
   ],
   [
    "vihdoinkin",
    "at last",
    "adv"
   ],
   [
    "vihdoin",
    "finally",
    "adv"
   ],
   [
    "toivoa",
    "hope (partitive)",
    "n"
   ],
   [
    "menetä",
    "lose",
    "verb"
   ],
   [
    "luovuttaa",
    "to give up",
    "verb"
   ],
   [
    "kahden",
    "alone together, the two of us",
    "adv"
   ],
   [
    "keskenämme",
    "between ourselves",
    "adv"
   ],
   [
    "vapaa",
    "free",
    "adj"
   ],
   [
    "perjantai",
    "Friday",
    "n"
   ],
   [
    "työpaikan",
    "a job (object)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Fronting for emphasis",
   "summary": "Harvoin minä häntä tapaan puts harvoin first, like “Seldom do I see him”.",
   "body": [
    "Finnish word order is flexible, and putting an adverb first gives it emphasis. **Harvoin minä häntä tapaan.** is glossed “Seldom do I see him”, and **Koskaan hän ei ollut niin peloissaan.** is “Never was she so frightened”. The adverb comes first and the subject follows.",
    "The corpus shows the same idea with several orders of one sentence: **Te ette voi lopettaa nyt.** and **Ette te voi enää tehdä tuota.** and **Enää ette te voi tehdä tuota.** all mean “You can’t do that anymore” or “You can’t quit now”. Fronting **enää** puts the stress on “anymore”.",
    "For a strong warning use **älä koskaan** with a verb: **Älä koskaan menetä toivoa.** (“Never lose hope.”), **Älä koskaan valehtele!** (“Never tell a lie!”). For relief, **vihdoinkin** marks the moment something finally happens: **Vihdoinkin perjantai!** (“Finally, it’s Friday!”), **Sain vihdoinkin työpaikan.** (“Finally, I found a job.”), **Olemme vihdoinkin kahden.** (“We’re finally alone.”)."
   ],
   "ex": [
    [
     "Harvoin minä häntä tapaan.",
     "Seldom do I see him."
    ],
    [
     "Koskaan hän ei ollut niin peloissaan.",
     "Never was she so frightened."
    ],
    [
     "Enää ette te voi tehdä tuota.",
     "You can't do that anymore."
    ],
    [
     "Älä koskaan menetä toivoa.",
     "Never lose hope."
    ],
    [
     "Vihdoinkin perjantai!",
     "Finally, it's Friday!"
    ],
    [
     "Sain vihdoinkin työpaikan.",
     "Finally, I found a job."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: Seldom do I see him.",
     [
      "Harvoin minä häntä tapaan."
     ]
    ],
    [
     "Say in Finnish: Never was she so frightened.",
     [
      "Koskaan hän ei ollut niin peloissaan."
     ]
    ],
    [
     "Say in Finnish: Never lose hope.",
     [
      "Älä koskaan menetä toivoa."
     ]
    ],
    [
     "Say in Finnish: Finally, it’s Friday!",
     [
      "Vihdoinkin perjantai!"
     ]
    ],
    [
     "Say in Finnish: Finally, I found a job.",
     [
      "Sain vihdoinkin työpaikan."
     ]
    ],
    [
     "Say in Finnish: We’re finally alone.",
     [
      "Olemme vihdoinkin kahden."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Vihdoinkin",
   "lines": [
    [
     "A",
     "Vihdoinkin perjantai!",
     "Finally, it's Friday!"
    ],
    [
     "B",
     "Olen vihdoinkin vapaa.",
     "I'm finally free now."
    ],
    [
     "A",
     "Sain vihdoinkin työpaikan.",
     "Finally, I found a job."
    ],
    [
     "B",
     "Älä koskaan menetä toivoa.",
     "Never lose hope."
    ],
    [
     "A",
     "Harvoin minä häntä tapaan.",
     "Seldom do I see him."
    ],
    [
     "B",
     "Olemme vihdoinkin kahden.",
     "We're finally alone."
    ]
   ],
   "qs": [
    {
     "q": "What day is it?",
     "a": [
      "friday"
     ]
    },
    {
     "q": "What did A finally get?",
     "a": [
      "a job"
     ]
    }
   ]
  },
  "text": {
   "title": "Harvoin ja vihdoin",
   "kind": "Story",
   "paras": [
    [
     "Vihdoinkin perjantai! Olen vihdoinkin vapaa.",
     "Finally, it's Friday! I'm finally free now."
    ],
    [
     "Sain vihdoinkin työpaikan. Harvoin minä häntä tapaan.",
     "Finally, I found a job. Seldom do I see him."
    ],
    [
     "Älä koskaan menetä toivoa. Älä koskaan valehtele!",
     "Never lose hope. Never tell a lie!"
    ]
   ],
   "qs": [
    {
     "q": "What did the speaker finally get?",
     "a": [
      "a job"
     ]
    },
    {
     "q": "What should one never lose?",
     "a": [
      "hope"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words in Finnish about a week that ended well. Use vihdoinkin at least once, front harvoin or koskaan once for emphasis, and end with a warning using älä koskaan.",
   "sub": "At least one fronted adverb, vihdoinkin used for relief, and a closing älä koskaan warning.",
   "use": [
    "vihdoinkin",
    "harvoin"
   ],
   "model": [
    "Vihdoinkin on viikonloppu! Viikko alkoi huonosti. Maanantaina myöhästyin junasta, ja tiistaina tietokoneeni meni rikki kesken tärkeän työn. Harvoin olen ollut niin väsynyt kuin keskiviikkona. Olin etsinyt uutta työpaikkaa jo puoli vuotta, eikä kukaan ollut vastannut hakemuksiini. Torstaina puhelin kuitenkin soi, ja ystävällinen ääni pyysi minua haastatteluun heti seuraavana aamuna. Koskaan ennen en ollut jännittänyt mitään niin paljon. Haastattelu kesti melkein tunnin, ja jo iltapäivällä sain kuulla tuloksen: minulla on vihdoinkin uusi työpaikka! Illalla söin vanhempieni luona. Harvoin minä heitä tapaan, sillä he asuvat kaukana, mutta nyt oli syytä juhlia. Isä ei sanonut paljon, hän vain hymyili ja kaatoi lisää kahvia. Jos sinullakin on ollut raskas viikko, muista tämä: älä koskaan menetä toivoa keskiviikkona.",
    "Vihdoinkin carries the relief, harvoin is fronted for emphasis and the last sentence is the älä koskaan warning."
   ]
  }
 }
]);
