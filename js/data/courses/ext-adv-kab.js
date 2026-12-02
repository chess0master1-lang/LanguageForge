import { advBlock } from './_adv.js';

// Kabyle B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KAB = advBlock('kab', 20, [
 {
  "level": "A1",
  "title": "Ḥemmleɣ: likes and dislikes",
  "goal": "Say what you like, love, want and do not want, and what someone else loves or hates.",
  "can": [
   "Say what I like with ḥemmleɣ: Ḥemmleɣ adfel",
   "Refuse politely with Ala, ur bɣiɣ ara",
   "Say what someone else loves or hates: Tettḥibbi lqahwa, Yekṛeh Tom tazzla"
  ],
  "words": [
   [
    "ḥemmleɣ",
    "I like, I love",
    "v"
   ],
   [
    "tutlayin",
    "languages",
    "n"
   ],
   [
    "tudert",
    "life",
    "n"
   ],
   [
    "ttay",
    "tea",
    "n"
   ],
   [
    "aseqqi",
    "soup",
    "n"
   ],
   [
    "igḍaḍ",
    "birds",
    "n"
   ],
   [
    "idlisen",
    "books",
    "n"
   ],
   [
    "tettḥibbi",
    "she loves",
    "v"
   ],
   [
    "lqahwa",
    "coffee",
    "n"
   ],
   [
    "yekṛeh",
    "he hates",
    "v"
   ],
   [
    "tazzla",
    "running",
    "n"
   ],
   [
    "yecbeḥ",
    "it is beautiful",
    "v"
   ],
   [
    "tebɣiḍ",
    "you want",
    "v"
   ]
  ],
  "grammar": {
   "title": "Liking, loving and not wanting",
   "summary": "Put the thing you like straight after the verb: Ḥemmleɣ adfel (I love snow).",
   "body": [
    "The verb **ḥemmleɣ** means 'I like' or 'I love'. The ending **-eɣ** marks 'I', so no separate word for 'I' is needed. The thing you like simply follows the verb: **Ḥemmleɣ ttay** (I like tea), **Ḥemmleɣ tudert** (I love life), **Ḥemmleɣ igḍaḍ** (I love birds).",
    "You can also like doing something: add **ad** and the action, as in **Ḥemmleɣ ad ɣreɣ idlisen** (I like reading books) and **Ḥemmleɣ ad lemdeɣ tutlayin** (I like learning languages).",
    "Other people take other forms of the verb. A woman who loves coffee: **Tettḥibbi lqahwa** (She loves coffee). For dislike, **yekṛeh** means 'he hates': **Yekṛeh Tom tazzla** (Tom hates running). Notice that the verb comes first and the person (Tom) after it, which matches Kabyle's usual verb-first order.",
    "To say no, Kabyle wraps the verb in **ur ... ara**: **Ala, ur bɣiɣ ara** (No, I don't want to). To ask someone if they want something, use **tebɣiḍ** with a rising voice: **Tebɣiḍ ad teččeḍ?** (Do you want food?)."
   ],
   "ex": [
    [
     "Ḥemmleɣ ttay",
     "I like tea."
    ],
    [
     "Ḥemmleɣ tudert.",
     "I love life."
    ],
    [
     "Ḥemmleɣ adfel. Yecbeḥ aṭas!",
     "I like snow. It's so beautiful!"
    ],
    [
     "Tettḥibbi lqahwa.",
     "She loves coffee."
    ],
    [
     "Yekṛeh Tom tazzla.",
     "Tom hates running."
    ],
    [
     "Ala, ur bɣiɣ ara.",
     "No, I don't want to."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle: I love snow.",
     [
      "Ḥemmleɣ adfel."
     ]
    ],
    [
     "Say in Kabyle: I like languages.",
     [
      "Ḥemmleɣ tutlayin."
     ]
    ],
    [
     "Say in Kabyle: She loves coffee.",
     [
      "Tettḥibbi lqahwa."
     ]
    ],
    [
     "Say in Kabyle: Tom hates running.",
     [
      "Yekṛeh Tom tazzla."
     ]
    ],
    [
     "Say in Kabyle: I love soup.",
     [
      "Ḥemmleɣ aseqqi."
     ]
    ],
    [
     "Say in Kabyle: No, I don't want to.",
     [
      "Ala, ur bɣiɣ ara."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Coffee or soup?",
   "lines": [
    [
     "A",
     "Ad tesweḍ cwiṭ n lqahwa?",
     "Would you like some coffee?"
    ],
    [
     "B",
     "Ala, ur bɣiɣ ara.",
     "No, I don't want to."
    ],
    [
     "A",
     "Tebɣiḍ ad teččeḍ?",
     "Do you want food?"
    ],
    [
     "B",
     "Ih. Ḥemmleɣ aseqqi.",
     "Yes. I love soup."
    ],
    [
     "A",
     "Ḥemmleɣ adfel. Yecbeḥ aṭas!",
     "I like snow. It's so beautiful!"
    ],
    [
     "B",
     "Ḥemmleɣ igḍaḍ.",
     "I love birds."
    ]
   ],
   "qs": [
    {
     "q": "Does B want coffee?",
     "a": [
      "No",
      "No, B does not want any"
     ]
    },
    {
     "q": "What food does B love?",
     "a": [
      "Soup"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note introducing yourself through the things you like: drinks, food, the weather, hobbies. Use ḥemmleɣ several times and finish with something you like doing.",
   "sub": "Several sentences with ḥemmleɣ + a noun, one with ḥemmleɣ ad + an action, and one exclamation.",
   "use": [
    "ḥemmleɣ",
    "tutlayin",
    "idlisen"
   ],
   "model": [
    "Ḥemmleɣ tutlayin. Ḥemmleɣ ttay. Ḥemmleɣ adfel. Yecbeḥ aṭas! Ḥemmleɣ ad ɣreɣ idlisen.",
    "The model repeats one verb with different objects and ends with ḥemmleɣ ad + an action."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Feṛḥeɣ mliḥ: feelings",
  "goal": "Say how you and others feel, ask about someone's feelings, and describe a feeling with 'as if'.",
  "can": [
   "Say how I feel: Feṛḥeɣ mliḥ, Ugadeɣ mliḥ, Zhiɣ aṭas",
   "Ask about feelings: Ɛni teɛyam?, Ur telluẓeḍ ara?",
   "Describe a feeling with ḥulfaɣ amzun"
  ],
  "words": [
   [
    "feṛḥeɣ",
    "I am happy",
    "v"
   ],
   [
    "zhiɣ",
    "I am happy, I enjoy myself",
    "v"
   ],
   [
    "ugadeɣ",
    "I am afraid",
    "v"
   ],
   [
    "tefreḥ",
    "she is happy",
    "v"
   ],
   [
    "teɛyam",
    "you (plural) are tired",
    "v"
   ],
   [
    "telluẓeḍ",
    "you are hungry",
    "v"
   ],
   [
    "ḥulfaɣ",
    "I felt",
    "v"
   ],
   [
    "amzun",
    "as if",
    "conj"
   ],
   [
    "targit",
    "dream",
    "n"
   ],
   [
    "tumert",
    "happiness",
    "n"
   ],
   [
    "lfeṛḥ",
    "joy",
    "n"
   ],
   [
    "guǧǧeɣ",
    "I moved (house)",
    "v"
   ],
   [
    "ssarameɣ",
    "I hope",
    "v"
   ]
  ],
  "grammar": {
   "title": "Feeling verbs and intensifiers",
   "summary": "Kabyle says feelings with verbs, not adjectives: Ugadeɣ mliḥ (I'm so afraid).",
   "body": [
    "English says 'I am happy' with an adjective; Kabyle uses a single verb whose ending shows the person. **Feṛḥeɣ**, **zhiɣ** and **ugadeɣ** all end in **-eɣ/-iɣ**, the 'I' ending you already know from **ḥemmleɣ**: **Zhiɣ aṭas** (I'm so happy).",
    "Other persons change the verb. **Tefreḥ** is 'she's happy'; **teɛyam** is 'you (plural) are tired', as in **Ɛni teɛyam?** (Are you tired?). The question word **ɛni** introduces a yes/no question, and a rising voice alone also works: **Ur telluẓeḍ ara?** (Aren't you hungry?).",
    "To strengthen a feeling, add **mliḥ** or **aṭas** after the verb: **Feṛḥeɣ mliḥ** (I'm so happy), **Ugadeɣ mliḥ** (I'm so afraid). Both mean 'very, so much' here.",
    "To describe what a feeling was like, use **ḥulfaɣ** (I felt) with **amzun** (as if): **Ḥulfaɣ amzun lliɣ di targit** (I felt as if I were in a dream). For a third person, Kabyle can name the feeling as a noun: **Iḥuss-as Tom i lfeṛḥ** (Tom felt happy, literally 'Tom felt joy')."
   ],
   "ex": [
    [
     "Feṛḥeɣ mliḥ.",
     "I'm so happy."
    ],
    [
     "Ugadeɣ mliḥ.",
     "I'm so afraid."
    ],
    [
     "Tefreḥ.",
     "She's happy."
    ],
    [
     "Ɛni teɛyam?",
     "Are you tired?"
    ],
    [
     "Ḥulfaɣ amzun lliɣ di targit.",
     "I felt as if I were in a dream."
    ],
    [
     "Iḥuss-as Tom i lfeṛḥ.",
     "Tom felt happy."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle (using a feeling verb with an intensifier): I'm so happy.",
     [
      "Feṛḥeɣ mliḥ.",
      "Zhiɣ aṭas."
     ]
    ],
    [
     "Say in Kabyle: I'm so afraid.",
     [
      "Ugadeɣ mliḥ."
     ]
    ],
    [
     "Say in Kabyle: She's happy.",
     [
      "Tefreḥ."
     ]
    ],
    [
     "Ask a group in Kabyle: Are you tired?",
     [
      "Ɛni teɛyam?"
     ]
    ],
    [
     "Ask in Kabyle: Aren't you hungry?",
     [
      "Ur telluẓeḍ ara?"
     ]
    ],
    [
     "Say in Kabyle: I felt as if I were in a dream.",
     [
      "Ḥulfaɣ amzun lliɣ di targit."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How are you all?",
   "lines": [
    [
     "A",
     "Amek tellam?",
     "How are you?"
    ],
    [
     "B",
     "Nekk zhiɣ.",
     "I am happy."
    ],
    [
     "A",
     "Ɛni teɛyam?",
     "Are you tired?"
    ],
    [
     "B",
     "Ala. Ḥulfaɣ amzun lliɣ di targit.",
     "No. I felt as if I were in a dream."
    ],
    [
     "A",
     "Ur telluẓeḍ ara?",
     "Aren't you hungry?"
    ],
    [
     "B",
     "Ih. Zemreɣ ad ččeɣ.",
     "Yes. I can eat."
    ]
   ],
   "qs": [
    {
     "q": "How does B feel?",
     "a": [
      "Happy",
      "B is happy"
     ]
    },
    {
     "q": "Is B hungry?",
     "a": [
      "Yes",
      "Yes, B can eat"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter after moving",
   "kind": "Letter",
   "paras": [
    [
     "Guǧǧeɣ. Tlata iseggasen aya segmi zedɣeɣ deg Boston. Ḥemmleɣ ad lemdeɣ tutlayin.",
     "I moved. I've been living in Boston for three years. I like learning languages."
    ],
    [
     "Aṭas i lliɣ ttxemmimeɣ fell-ak. Ḥulfaɣ amzun lliɣ di targit.",
     "I've thought about you a lot. I felt as if I were in a dream."
    ],
    [
     "Ad d-yuɣal Tom ssmana i d-iteddun. Zhiɣ aṭas. Ssarameɣ talwit.",
     "Tom is going to be back next week. I'm so happy. I hope for peace."
    ]
   ],
   "qs": [
    {
     "q": "How long has the writer lived in Boston?",
     "a": [
      "Three years",
      "For three years"
     ]
    },
    {
     "q": "When is Tom coming back?",
     "a": [
      "Next week"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend after a big change in your life (a move, a new job). Say how you feel, what the change felt like, and what you hope for.",
   "sub": "At least two feeling verbs, one ḥulfaɣ amzun sentence, and a closing wish with ssarameɣ.",
   "use": [
    "zhiɣ",
    "ḥulfaɣ",
    "targit"
   ],
   "model": [
    "Guǧǧeɣ. Tlata iseggasen aya segmi zedɣeɣ deg Boston. Ḥulfaɣ amzun lliɣ di targit. Zhiɣ aṭas. Ssarameɣ talwit.",
    "The model states the change, describes the feeling with ḥulfaɣ amzun and closes with a hope."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tenna-d dakken: reporting speech",
  "goal": "Report what someone said or told you, and ask who said something.",
  "can": [
   "Report a statement with dakken or belli: Mary tenna-d dakken tḥulfa i tumert",
   "Say who you told: Nniɣ-as i Tom",
   "Ask who said something: Anwa i d-yennan aya?"
  ],
  "words": [
   [
    "dakken",
    "that (introducing reported speech)",
    "conj"
   ],
   [
    "belli",
    "that (introducing reported speech)",
    "conj"
   ],
   [
    "tenna-iyi-d",
    "she told me",
    "phrase"
   ],
   [
    "tenna-d",
    "she said",
    "phrase"
   ],
   [
    "nniɣ-as",
    "I told him/her",
    "phrase"
   ],
   [
    "yakan",
    "already",
    "adv"
   ],
   [
    "sliɣ",
    "I heard",
    "v"
   ],
   [
    "tḥulfa",
    "she felt",
    "v"
   ],
   [
    "tezmer",
    "she might, she can",
    "v"
   ],
   [
    "terbeḥ",
    "she wins",
    "v"
   ],
   [
    "yimdanen",
    "people",
    "n"
   ],
   [
    "wissen",
    "I wonder",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Reported speech with dakken and belli",
   "summary": "Report a statement with dakken: Mary tenna-d dakken tḥulfa i tumert (Mary said that she felt happy).",
   "body": [
    "The verb 'say' appears as **tenna-d** (she said) or **yennan** in **Anwa i d-yennan aya?** (Who said that?). The little **-d** points the speech towards the speaker. To report the content, add **dakken** (that): **Mary tenna-d dakken tḥulfa i tumert** (Mary said that she felt happy).",
    "**Belli** also means 'that' after verbs of saying or finding out: **Nniɣ-ak-d yakan belli mačči d nekk i tt-ixedmen** (I've already told you that I'm not the one who did that). The same 'that' follows verbs of hearing: **Sliɣ dakken iṭaksiyen ɣlayit deg Ustṛalya** (I've heard taxis are expensive in Australia).",
    "The person told is attached to the verb. **Nniɣ-as** is 'I told him/her', and the person is then named with **i**: **Nniɣ-as i Tom** (I told Tom). In **Mary tenna-iyi-d tezmer ad terbeḥ** (Mary told me she might win), **-iyi-** is 'me', and here the report follows directly without dakken.",
    "Reported questions keep their question word: **Nniɣ-as i Tom acimi i d-ruḥeɣ zik** (I told Tom why I'd left early). If you doubt what was said, **wissen ma** means 'I wonder if': **Wissen ma d tidet** (I wonder if it's true)."
   ],
   "ex": [
    [
     "Mary tenna-d dakken tḥulfa i tumert.",
     "Mary said that she felt happy."
    ],
    [
     "Mary tenna-iyi-d tezmer ad terbeḥ.",
     "Mary told me she might win."
    ],
    [
     "Nniɣ-as i Tom acimi i d-ruḥeɣ zik.",
     "I told Tom why I'd left early."
    ],
    [
     "Sliɣ dakken iṭaksiyen ɣlayit deg Ustṛalya.",
     "I've heard taxis are expensive in Australia."
    ],
    [
     "Nniɣ-ak-d yakan belli mačči d nekk i tt-ixedmen.",
     "I've already told you that I'm not the one who did that."
    ],
    [
     "Aṭas n yimdanen i d-yennan aya.",
     "Many people said that."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle: Mary said that she felt happy.",
     [
      "Mary tenna-d dakken tḥulfa i tumert."
     ]
    ],
    [
     "Say in Kabyle: Mary told me she might win.",
     [
      "Mary tenna-iyi-d tezmer ad terbeḥ."
     ]
    ],
    [
     "Say in Kabyle: I told Tom why I'd left early.",
     [
      "Nniɣ-as i Tom acimi i d-ruḥeɣ zik."
     ]
    ],
    [
     "Ask in Kabyle (about a man): Who said that?",
     [
      "Anwa i d-yennan aya?",
      "Anwa i d-yennan akka?"
     ]
    ],
    [
     "Say in Kabyle: Many people said that.",
     [
      "Aṭas n yimdanen i d-yennan aya."
     ]
    ],
    [
     "Say in Kabyle: I told you so!",
     [
      "Nniɣ-ak-d akka!",
      "Nniɣ-ak akka!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who said that?",
   "lines": [
    [
     "A",
     "Mary tenna-iyi-d tezmer ad terbeḥ.",
     "Mary told me she might win."
    ],
    [
     "B",
     "Anwa i d-yennan aya?",
     "Who said that?"
    ],
    [
     "A",
     "Aṭas n yimdanen i d-yennan aya.",
     "Many people said that."
    ],
    [
     "B",
     "Ɛni d tidet?",
     "Is it true?"
    ],
    [
     "A",
     "Wissen ma d tidet.",
     "I wonder if it's true."
    ],
    [
     "B",
     "Mary tenna-d dakken tḥulfa i tumert.",
     "Mary said that she felt happy."
    ]
   ],
   "qs": [
    {
     "q": "What did Mary tell A?",
     "a": [
      "That she might win",
      "She might win"
     ]
    },
    {
     "q": "Is A sure it is true?",
     "a": [
      "No",
      "No, A wonders if it is true"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yella wasmi…? Experiences",
  "goal": "Ask and answer about experiences: ever, never, already and not yet.",
  "can": [
   "Ask about experience with Yella wasmi … ? and yewwas",
   "Say never with werǧin",
   "Use yakan (already) and mazal ur … ara (not yet)"
  ],
  "words": [
   [
    "wasmi",
    "ever, a time when",
    "adv"
   ],
   [
    "yewwas",
    "ever, once",
    "adv"
   ],
   [
    "werǧin",
    "never",
    "adv"
   ],
   [
    "mazal",
    "still",
    "adv"
   ],
   [
    "tekfiḍ",
    "you finished",
    "v"
   ],
   [
    "yerzef",
    "he visited",
    "v"
   ],
   [
    "ilindi",
    "last summer",
    "adv"
   ],
   [
    "anebdu",
    "summer",
    "n"
   ],
   [
    "iɛeddan",
    "last, past",
    "adj"
   ],
   [
    "ubrid",
    "road",
    "n"
   ],
   [
    "yekkaw",
    "it is dry",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ever, never, already and not yet",
   "summary": "Ask about experience with yella wasmi: Yella wasmi iṛuḥ Tom ɣer Boston? (Has Tom been to Boston?)",
   "body": [
    "To ask 'have you ever …?', Kabyle opens with **yella wasmi** (literally 'there was a time when') followed by a past verb: **Yella wasmi iṛuḥ Tom ɣer Boston?** (Has Tom been to Boston?), **Yella wasmi i teqqimem iman-nwen?** (Have you ever been lonely?).",
    "A shorter way uses **yewwas** (ever, once) after the verb: **Tṛuḥemt yewwas ɣer Kanada?** (Have you ever been to Canada?).",
    "'Never' is **werǧin** before a past verb, and no **ur … ara** is needed: **Werǧin ẓriɣ tameṭṭut am tin** (I never saw such a woman), **Werǧin iruḥ Tom** (Tom never left).",
    "**Yakan** means 'already' or, in questions, 'yet': **Teččiḍ yakan?** (Did you eat yet?). 'Not yet' combines **mazal** (still) with the negation **ur … ara**: **Mazal ur yekkaw ara** (It's not dry yet), **Mazal ur tekfiḍ ara učči?** (Haven't you finished eating yet?)."
   ],
   "ex": [
    [
     "Yella wasmi iṛuḥ Tom ɣer Boston?",
     "Has Tom been to Boston?"
    ],
    [
     "Tṛuḥemt yewwas ɣer Kanada?",
     "Have you ever been to Canada?"
    ],
    [
     "Werǧin ẓriɣ tameṭṭut am tin.",
     "I never saw such a woman."
    ],
    [
     "Teččiḍ yakan?",
     "Did you eat yet?"
    ],
    [
     "Mazal ur tekfiḍ ara učči?",
     "Haven't you finished eating yet?"
    ],
    [
     "Tom yerzef ɣer Ustṛalya ilindi.",
     "Tom visited Australia last summer."
    ]
   ],
   "drills": [
    [
     "Ask in Kabyle with yella wasmi: Has Tom been to Boston?",
     [
      "Yella wasmi iṛuḥ Tom ɣer Boston?"
     ]
    ],
    [
     "Ask a group of women in Kabyle: Have you ever been to Canada?",
     [
      "Tṛuḥemt yewwas ɣer Kanada?"
     ]
    ],
    [
     "Say in Kabyle: I never saw such a woman.",
     [
      "Werǧin ẓriɣ tameṭṭut am tin."
     ]
    ],
    [
     "Ask in Kabyle: Did you eat yet?",
     [
      "Teččiḍ yakan?"
     ]
    ],
    [
     "Say in Kabyle (about something masculine): It's not dry yet.",
     [
      "Mazal ur yekkaw ara."
     ]
    ],
    [
     "Say in Kabyle: Tom visited Australia last summer.",
     [
      "Tom yerzef ɣer Ustṛalya ilindi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Travels",
   "lines": [
    [
     "A",
     "Tṛuḥemt yewwas ɣer Kanada?",
     "Have you ever been to Canada?"
    ],
    [
     "B",
     "Ala. Lliɣ deg ubrid anebdu iɛeddan.",
     "No. I was on the road last summer."
    ],
    [
     "A",
     "Yella wasmi iṛuḥ Tom ɣer Boston?",
     "Has Tom been to Boston?"
    ],
    [
     "B",
     "Tom yerzef ɣer Ustṛalya ilindi.",
     "Tom visited Australia last summer."
    ],
    [
     "A",
     "Teččiḍ yakan?",
     "Did you eat yet?"
    ],
    [
     "B",
     "Ur nečči acemma.",
     "We didn't eat anything."
    ],
    [
     "A",
     "Ad tesweḍ cwiṭ n lqahwa?",
     "Would you like some coffee?"
    ]
   ],
   "qs": [
    {
     "q": "Where did Tom go last summer?",
     "a": [
      "Australia",
      "To Australia"
     ]
    },
    {
     "q": "Have B and the others eaten?",
     "a": [
      "No",
      "No, they didn't eat anything"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about your travel experiences: where you have been, where you have never been, and what you did last summer.",
   "sub": "One sentence with werǧin, one about last summer, and at least one other past experience.",
   "use": [
    "werǧin",
    "anebdu",
    "iɛeddan"
   ],
   "model": [
    "Tlata iseggasen aya segmi zedɣeɣ deg Boston. Lliɣ deg ubrid anebdu iɛeddan. Werǧin ẓriɣ tameṭṭut am tin. Tom yerzef ɣer Ustṛalya ilindi. Bɣiɣ ad beddleɣ tudert.",
    "The model mixes a duration, a past trip, a never-statement and a wish for change."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yal ass: habits and frequency",
  "goal": "Describe what you do regularly, how often, and what you are used to doing.",
  "can": [
   "Use the habitual tt- form: Ttazzaleɣ yal ass",
   "Say how often: tikkelt i waggur, dima, zgiɣ",
   "Say what you usually do with uɣeɣ tanumi"
  ],
  "words": [
   [
    "ttazzaleɣ",
    "I run (habitually)",
    "v"
   ],
   [
    "yal",
    "every",
    "adv"
   ],
   [
    "rezzuɣ",
    "I visit",
    "v"
   ],
   [
    "tikkelt",
    "once, one time",
    "n"
   ],
   [
    "waggur",
    "month",
    "n"
   ],
   [
    "tanumi",
    "habit",
    "n"
   ],
   [
    "ttruḥuɣ",
    "I go (habitually)",
    "v"
   ],
   [
    "zgiɣ",
    "I often, I always",
    "v"
   ],
   [
    "qqaṛeɣ",
    "I read",
    "v"
   ],
   [
    "taṣebḥit",
    "morning",
    "n"
   ],
   [
    "tettbeddil",
    "it is changing",
    "v"
   ],
   [
    "dqiqa",
    "minute",
    "n"
   ],
   [
    "ssikileɣ",
    "I travel",
    "v"
   ]
  ],
  "grammar": {
   "title": "Habits with the tt- form and frequency words",
   "summary": "Habits use a verb form with tt-: Ttazzaleɣ yal ass (I run every day).",
   "body": [
    "Kabyle has a special verb form for repeated or ongoing actions, often recognisable by a **tt-** at the start. Compare **Zemreɣ ad azzleɣ** (I can run) with the habit **Ttazzaleɣ yal ass** (I run every day); likewise **ttruḥuɣ** (I go, habitually) and **tettbeddil** (it is changing) in **Tettbeddil ddunit mkul dqiqa** (The world is changing every minute).",
    "Frequency is added with **yal** (every): **yal ass** (every day), **yal taṣebḥit** (every morning). A number of times uses **tikkelt i**: **Rezzuɣ ɣer Boston tikkelt i waggur** (I visit Boston once a month).",
    "'Usually' is expressed with **uɣeɣ tanumi** (I have the habit) followed by the habitual verb: **Uɣeɣ tanumi ttruḥuɣ ɣer Boston deg Tubeṛ** (I usually go to Boston in October). For 'we': **Nuɣ tanumi neggan deg texxamt-a** (We usually sleep in this room).",
    "**Zgiɣ** before a verb means 'I often / always do': **Zgiɣ qqaṛeɣ** (I often read). To deny a habit, use **ur … ara**: **Ur tetteɣ ara ṛṛuz yal ass** (I don't eat rice every day)."
   ],
   "ex": [
    [
     "Ttazzaleɣ yal ass.",
     "I run every day."
    ],
    [
     "Rezzuɣ ɣer Boston tikkelt i waggur.",
     "I visit Boston once a month."
    ],
    [
     "Uɣeɣ tanumi ttruḥuɣ ɣer Boston deg Tubeṛ.",
     "I usually go to Boston in October."
    ],
    [
     "Nuɣ tanumi neggan deg texxamt-a.",
     "We usually sleep in this room."
    ],
    [
     "Zgiɣ qqaṛeɣ.",
     "I often read."
    ],
    [
     "Ur tetteɣ ara ṛṛuz yal ass.",
     "I don't eat rice every day."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle: I run every day.",
     [
      "Ttazzaleɣ yal ass."
     ]
    ],
    [
     "Say in Kabyle: I visit Boston once a month.",
     [
      "Rezzuɣ ɣer Boston tikkelt i waggur."
     ]
    ],
    [
     "Say in Kabyle: I usually go to Boston in October.",
     [
      "Uɣeɣ tanumi ttruḥuɣ ɣer Boston deg Tubeṛ."
     ]
    ],
    [
     "Say in Kabyle: We usually sleep in this room.",
     [
      "Nuɣ tanumi neggan deg texxamt-a."
     ]
    ],
    [
     "Say in Kabyle: I often read.",
     [
      "Zgiɣ qqaṛeɣ."
     ]
    ],
    [
     "Say in Kabyle: I don't eat rice every day.",
     [
      "Ur tetteɣ ara ṛṛuz yal ass."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Routines",
   "lines": [
    [
     "A",
     "Ɣef acḥal i tettazzaleḍ?",
     "When do you run?"
    ],
    [
     "B",
     "Ttazzaleɣ yal ass.",
     "I run every day."
    ],
    [
     "A",
     "Ssikileɣ s waṭas. Rezzuɣ ɣer Boston tikkelt i waggur.",
     "I often travel. I visit Boston once a month."
    ],
    [
     "B",
     "Uɣeɣ tanumi ttruḥuɣ ɣer Boston deg Tubeṛ.",
     "I usually go to Boston in October."
    ],
    [
     "A",
     "Yal taṣebḥit qqareɣ i yiman-iw acuɣer.",
     "Every morning I ask myself why."
    ],
    [
     "B",
     "Zgiɣ tedduɣ f uḍaṛ.",
     "I always walk."
    ]
   ],
   "qs": [
    {
     "q": "How often does B run?",
     "a": [
      "Every day"
     ]
    },
    {
     "q": "How often does A visit Boston?",
     "a": [
      "Once a month"
     ]
    }
   ]
  },
  "text": {
   "title": "Every morning",
   "kind": "Story",
   "paras": [
    [
     "Yal taṣebḥit qqareɣ i yiman-iw acuɣer. Bɣiɣ ad beddleɣ tudert.",
     "Every morning I ask myself why. I want to change my life."
    ],
    [
     "Ttazzaleɣ yal ass. Zgiɣ qqaṛeɣ. Ur tetteɣ ara ṛṛuz yal ass.",
     "I run every day. I often read. I don't eat rice every day."
    ],
    [
     "Rezzuɣ ɣer Boston tikkelt i waggur. Uɣeɣ tanumi ttruḥuɣ ɣer Boston deg Tubeṛ. Tettbeddil ddunit mkul dqiqa.",
     "I visit Boston once a month. I usually go to Boston in October. The world is changing every minute."
    ]
   ],
   "qs": [
    {
     "q": "What does the narrator want to change?",
     "a": [
      "Their life",
      "Life"
     ]
    },
    {
     "q": "How often does the narrator visit Boston?",
     "a": [
      "Once a month"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Cukkeɣ: giving opinions",
  "goal": "Give and soften an opinion, agree, and support a view with a reason.",
  "can": [
   "Give an opinion with cukkeɣ and ur cukkeɣ ara",
   "State what I know with ẓriɣ",
   "Give a first reason with tamezwarut akk"
  ],
  "words": [
   [
    "cukkeɣ",
    "I think",
    "v"
   ],
   [
    "ttxemmimeɣ",
    "I think, I reflect",
    "v"
   ],
   [
    "ẓriɣ",
    "I know",
    "v"
   ],
   [
    "yelhan",
    "good",
    "adj"
   ],
   [
    "ɣlay",
    "it is expensive",
    "v"
   ],
   [
    "ɣlayet",
    "it (feminine) is expensive",
    "v"
   ],
   [
    "tamezwarut",
    "first",
    "adj"
   ],
   [
    "asteqsi",
    "question",
    "n"
   ],
   [
    "isehlen",
    "easy",
    "adj"
   ],
   [
    "waya",
    "this, that",
    "n"
   ],
   [
    "lḥeqq",
    "right",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving opinions with cukkeɣ",
   "summary": "Give a view with cukkeɣ: Cukkeɣ akken-nni, ih (I think so).",
   "body": [
    "**Cukkeɣ** means 'I think'. To agree, say **Cukkeɣ akken-nni, ih** (I think so); another way is **Akken i s-ttxemmimeɣ** (I think so, literally 'that is how I think of it'). **Cukkeɣ** can also come at the end, as an afterthought: **Ad naweḍ ar Boston send ad d-yeɣli yiḍ, cukkeɣ** (We'll get to Boston before it gets dark, I think).",
    "A negative opinion wraps **cukkeɣ** in **ur … ara**, followed by what you think: **Ur cukkeɣ ara ad as-teɛǧeb Boston i Tom** (I don't think Tom will like Boston).",
    "To state a firmer view, use **ẓriɣ** (I know): **Ẓriɣ mačči d tidet waya** (I know that isn't the truth). Judgements often use **mačči d** (it isn't): **Mačči d ayen yelhan mliḥ** (This isn't very good).",
    "Support an opinion with a reason, starting with **Tamezwarut akk** (First of all): **Tamezwarut akk, ɣlayet aṭas** (First of all, it is too expensive). The opposite judgement uses negation: **Ur ɣlay ara** (It isn't expensive)."
   ],
   "ex": [
    [
     "Cukkeɣ akken-nni, ih.",
     "I think so."
    ],
    [
     "Ur cukkeɣ ara ad as-teɛǧeb Boston i Tom.",
     "I don't think Tom will like Boston."
    ],
    [
     "Ẓriɣ mačči d tidet waya.",
     "I know that isn't the truth."
    ],
    [
     "Mačči d ayen yelhan mliḥ.",
     "This isn't very good."
    ],
    [
     "Tamezwarut akk, ɣlayet aṭas.",
     "First of all, it is too expensive."
    ],
    [
     "D asteqsi isehlen mliḥ.",
     "This is a very easy question."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle, using cukkeɣ: I think so.",
     [
      "Cukkeɣ akken-nni, ih."
     ]
    ],
    [
     "Say in Kabyle: I don't think Tom will like Boston.",
     [
      "Ur cukkeɣ ara ad as-teɛǧeb Boston i Tom."
     ]
    ],
    [
     "Say in Kabyle: I know that isn't the truth.",
     [
      "Ẓriɣ mačči d tidet waya."
     ]
    ],
    [
     "Say in Kabyle: This isn't very good.",
     [
      "Mačči d ayen yelhan mliḥ."
     ]
    ],
    [
     "Say in Kabyle: First of all, it is too expensive.",
     [
      "Tamezwarut akk, ɣlayet aṭas."
     ]
    ],
    [
     "Say in Kabyle: This is a very easy question.",
     [
      "D asteqsi isehlen mliḥ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is it worth it?",
   "lines": [
    [
     "A",
     "Ur ɣlay ara.",
     "It isn't expensive."
    ],
    [
     "B",
     "Tamezwarut akk, ɣlayet aṭas.",
     "First of all, it is too expensive."
    ],
    [
     "A",
     "Ɛni d tidet?",
     "Is it true?"
    ],
    [
     "B",
     "Mačči d ayen yelhan mliḥ.",
     "This isn't very good."
    ],
    [
     "A",
     "Ahat tesεiḍ lḥeqq.",
     "Maybe you're right."
    ],
    [
     "B",
     "Cukkeɣ akken-nni, ih.",
     "I think so."
    ]
   ],
   "qs": [
    {
     "q": "What is B's first reason?",
     "a": [
      "It is too expensive",
      "It's too expensive"
     ]
    },
    {
     "q": "Does A agree in the end?",
     "a": [
      "Yes, maybe",
      "A says B may be right"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tili, lemmer, awufan: unreal situations",
  "goal": "Talk about things that would have happened, wishes and unreal situations.",
  "can": [
   "Say what would or should have happened with tili: Tili gziɣ",
   "Express a wish with awufan and sarameɣ ad",
   "Recognise lemmer … tili for an unreal condition"
  ],
  "words": [
   [
    "tili",
    "would have (unreal marker)",
    "particle"
   ],
   [
    "gziɣ",
    "I understood",
    "v"
   ],
   [
    "yedda",
    "he went along",
    "v"
   ],
   [
    "lemmer",
    "if (unreal)",
    "conj"
   ],
   [
    "yeqqel",
    "he became",
    "v"
   ],
   [
    "amcic",
    "cat",
    "n"
   ],
   [
    "awufan",
    "if only, I wish",
    "particle"
   ],
   [
    "yeshel",
    "it is easy",
    "v"
   ],
   [
    "sarameɣ",
    "I wish, I hope",
    "v"
   ],
   [
    "agiṭar",
    "guitar",
    "n"
   ],
   [
    "sirem",
    "wish! (imperative)",
    "v"
   ],
   [
    "tɣawsa",
    "thing",
    "n"
   ],
   [
    "leqraya",
    "learning, study",
    "n"
   ]
  ],
  "grammar": {
   "title": "Unreal past, wishes and lemmer",
   "summary": "Put tili before a past verb for something that would have happened: Tili gziɣ (I would have understood).",
   "body": [
    "**Tili** before a past (perfective) verb turns a fact into something that would or should have happened but did not: **Tili gziɣ** (I would have understood), **Tili yedda yid-s** (He should've gone with her). Without tili, **yedda** would simply mean 'he went'.",
    "An unreal condition can be opened with **lemmer** and completed with a **tili** clause: **Lemmer yufa Tom tili yeqqel d amcic** (Tom wished he could be a cat, literally 'if Tom could, he would have become a cat').",
    "For a wish about how things are, use **awufan**: **Awufan akka i yeshel** (I wish it were that easy). For a wish about what you would like to be able to do, use **sarameɣ ad** with the action: **Sarameɣ ad urareɣ agiṭar** (I wish I could play guitar).",
    "The imperative **sirem** asks someone to make a wish: **Sirem kra n tɣawsa** (Make a wish). The related **ssarameɣ** appears in **Ssarameɣ talwit** (I hope for peace)."
   ],
   "ex": [
    [
     "Tili gziɣ.",
     "I would have understood."
    ],
    [
     "Tili yedda yid-s.",
     "He should've gone with her."
    ],
    [
     "Lemmer yufa Tom tili yeqqel d amcic.",
     "Tom wished he could be a cat."
    ],
    [
     "Awufan akka i yeshel.",
     "I wish it were that easy."
    ],
    [
     "Sarameɣ ad urareɣ agiṭar.",
     "I wish I could play guitar."
    ],
    [
     "Sirem kra n tɣawsa.",
     "Make a wish."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle: I would have understood.",
     [
      "Tili gziɣ."
     ]
    ],
    [
     "Say in Kabyle: He should've gone with her.",
     [
      "Tili yedda yid-s."
     ]
    ],
    [
     "Say in Kabyle: I wish it were that easy.",
     [
      "Awufan akka i yeshel."
     ]
    ],
    [
     "Say in Kabyle: I wish I could play guitar.",
     [
      "Sarameɣ ad urareɣ agiṭar."
     ]
    ],
    [
     "Say in Kabyle: Make a wish.",
     [
      "Sirem kra n tɣawsa."
     ]
    ],
    [
     "Say in Kabyle: Tom wished he could be a cat.",
     [
      "Lemmer yufa Tom tili yeqqel d amcic."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Make a wish",
   "lines": [
    [
     "A",
     "Sirem kra n tɣawsa.",
     "Make a wish."
    ],
    [
     "B",
     "Sarameɣ ad urareɣ agiṭar.",
     "I wish I could play guitar."
    ],
    [
     "A",
     "Awufan akka i yeshel.",
     "I wish it were that easy."
    ],
    [
     "B",
     "Lemmer yufa Tom tili yeqqel d amcic.",
     "Tom wished he could be a cat."
    ],
    [
     "A",
     "D awezɣi!",
     "Unbelievable!"
    ],
    [
     "B",
     "Ssarameɣ talwit.",
     "I hope for peace."
    ]
   ],
   "qs": [
    {
     "q": "What does B wish to be able to do?",
     "a": [
      "Play guitar",
      "To play the guitar"
     ]
    },
    {
     "q": "What did Tom wish he could be?",
     "a": [
      "A cat"
     ]
    }
   ]
  },
  "text": {
   "title": "There is no single way to learn",
   "kind": "Opinion",
   "paras": [
    [
     "Tamuɣli mbeɛd-tatrarit n leqraya tefka tilelli seg umagdaz. Mačči yiwet n tarrayt ilhan n leqraya i yellan.",
     "The postmodern approach to learning offers the freedom from absolutes. There is no one good way to learn."
    ],
    [
     "Ḥemmleɣ ad lemdeɣ tutlayin. Tamaziɣt teḥwaǧ tilelli.",
     "I like learning languages. Amazigh needs freedom."
    ],
    [
     "Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ. Kemmel asleɣmu.",
     "That which does not kill us makes us stronger. Keep practicing."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, how many good ways to learn are there?",
     "a": [
      "No single one",
      "There is no one good way"
     ]
    },
    {
     "q": "What does the writer say Amazigh needs?",
     "a": [
      "Freedom"
     ]
    },
    {
     "q": "What advice ends the text?",
     "a": [
      "Keep practicing",
      "Keep practising"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short reflection on things you wish were different: a skill you wish you had, something you would have understood or done differently, and a hope for the future.",
   "sub": "One sarameɣ ad wish, one awufan sentence, one tili sentence, and a closing hope.",
   "use": [
    "sarameɣ",
    "awufan",
    "tili"
   ],
   "model": [
    "Sarameɣ ad urareɣ agiṭar. Awufan akka i yeshel. Tili gziɣ. Bɣiɣ ad beddleɣ tudert. Ssarameɣ talwit.",
    "The model moves from a wish, through an unreal past, to a hope."
   ]
  }
 },
 {
  "level": "B2",
  "title": "D Tom i…: emphasis and clefts",
  "goal": "Highlight who or what did something with the cleft construction d … i, in statements, questions and denials.",
  "can": [
   "Focus a person or thing with d … i: D Tom i ixedmen aya",
   "Deny a focus with mačči d … i",
   "Ask a focused question: D Tom i k-yewten?"
  ],
  "words": [
   [
    "ixedmen",
    "who did",
    "v"
   ],
   [
    "igan",
    "who did",
    "v"
   ],
   [
    "yessawḍen",
    "that drove, that led",
    "v"
   ],
   [
    "laẓ",
    "hunger",
    "n"
   ],
   [
    "tmenɣiwt",
    "crime, killing",
    "n"
   ],
   [
    "ifazen",
    "who is best",
    "adj"
   ],
   [
    "yir",
    "bad",
    "adj"
   ],
   [
    "amdan",
    "person",
    "n"
   ],
   [
    "yeẓṛan",
    "who knows",
    "v"
   ],
   [
    "yenɣan",
    "who killed",
    "v"
   ],
   [
    "iban",
    "it is clear",
    "v"
   ],
   [
    "netta",
    "he",
    "n"
   ]
  ],
  "grammar": {
   "title": "Clefts with d … i for emphasis",
   "summary": "Put the focus after d and the rest after i: D Tom i ixedmen aya (It was Tom who did it).",
   "body": [
    "To stress who did something, Kabyle moves that person to the front with **d** and continues with **i** plus a special 'who'-form of the verb: **D Tom i ixedmen aya** (It was Tom who did it). Compare the ordinary verb **xedmeɣ** (I did) with **ixedmen** (who did).",
    "Any noun can be focused, not only people: **D laẓ i yessawḍen Tom ɣer tmenɣiwt** (It was hunger that drove Tom to crime). Pronouns work too: **D nekk i d yir amdan** (It is I that am bad), and **D kečč i yeẓṛan** (It's up to you, literally 'it is you who knows').",
    "To deny the focus, replace **d** with **mačči d**: **Neẓṛa d akken mačči d kečč i yenɣan Tom** (We know you didn't kill Tom, literally 'that it is not you who killed Tom').",
    "Clefts also make sharp questions and superlatives: **D Tom i k-yewten?** (Was Tom the one who beat you up?), **D Tom i ifazen akk** (Tom's the best). A whole cleft can follow **iban akk** (it was clear): **Iban akk d Tom i ixedmen aya imir-n** (It was clear that Tom was the one who did that)."
   ],
   "ex": [
    [
     "D Tom i ixedmen aya.",
     "It was Tom who did it."
    ],
    [
     "D laẓ i yessawḍen Tom ɣer tmenɣiwt.",
     "It was hunger that drove Tom to crime."
    ],
    [
     "D nekk i d yir amdan.",
     "It is I that am bad."
    ],
    [
     "D Tom i ifazen akk.",
     "Tom's the best."
    ],
    [
     "Neẓṛa d akken mačči d kečč i yenɣan Tom.",
     "We know you didn't kill Tom."
    ],
    [
     "Iban akk d Tom i ixedmen aya imir-n.",
     "It was clear that Tom was the one who did that."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle: It was hunger that drove Tom to crime.",
     [
      "D laẓ i yessawḍen Tom ɣer tmenɣiwt."
     ]
    ],
    [
     "Say in Kabyle: Tom is the one that did that.",
     [
      "D Tom i igan akken.",
      "D Tom i tt-ixedmen."
     ]
    ],
    [
     "Say in Kabyle: It is I that am bad.",
     [
      "D nekk i d yir amdan.",
      "D nekk i diri."
     ]
    ],
    [
     "Say in Kabyle: Tom's the best.",
     [
      "D Tom i ifazen akk."
     ]
    ],
    [
     "Ask in Kabyle: Was Tom the one who beat you up?",
     [
      "D Tom i k-yewten?"
     ]
    ],
    [
     "Say in Kabyle: It's up to you.",
     [
      "D kečč i yeẓṛan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who did it?",
   "lines": [
    [
     "A",
     "D netta i ixedmen aya, neɣ ala ?",
     "He's the one who did this, isn't he?"
    ],
    [
     "B",
     "Ahat d Tom i ixedmen aya.",
     "Tom might be the guy who did this."
    ],
    [
     "A",
     "Mačči d kečč i d Tom?",
     "Aren't you Tom?"
    ],
    [
     "B",
     "Nekk mačči d Tom.",
     "I'm not Tom."
    ],
    [
     "A",
     "D acu ara geɣ?",
     "What am I to do?"
    ],
    [
     "B",
     "D kečč i yeẓṛan.",
     "It's up to you."
    ]
   ],
   "qs": [
    {
     "q": "Who does B think might have done it?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Is B Tom?",
     "a": [
      "No"
     ]
    }
   ]
  }
 }
]);
