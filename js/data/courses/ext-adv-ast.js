import { advBlock } from './_adv.js';

// Asturian B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AST = advBlock('ast', 18, [
 {
  "level": "A1",
  "title": "Préstame: likes, wants and needs",
  "goal": "Say what you like, want and need with préstame, quiero and preciso.",
  "can": [
   "Say what you like with préstame + infinitive",
   "Ask what someone likes with ¿Préstate …?",
   "Say what you want or need with quiero, quies, preciso and necesites"
  ],
  "words": [
   [
    "préstame",
    "I like (it pleases me)",
    "phrase"
   ],
   [
    "préstate",
    "do you like (it pleases you)",
    "phrase"
   ],
   [
    "quiero",
    "I want",
    "v"
   ],
   [
    "quies",
    "you want",
    "v"
   ],
   [
    "preciso",
    "I need",
    "v"
   ],
   [
    "necesites",
    "you need",
    "v"
   ],
   [
    "fame",
    "hunger",
    "n"
   ],
   [
    "llaves",
    "keys",
    "n"
   ],
   [
    "correr",
    "to run",
    "v"
   ],
   [
    "compres",
    "shopping, purchases",
    "n"
   ],
   [
    "güevos",
    "eggs",
    "n"
   ],
   [
    "ocena",
    "dozen",
    "n"
   ]
  ],
  "grammar": {
   "title": "Likes and needs: préstame, quiero, preciso",
   "summary": "Asturian says 'I like' with préstame, literally 'it pleases me': Préstame trabayar means 'I like to work'.",
   "body": [
    "To say you like doing something, put **préstame** before an infinitive. The word means 'it pleases me', so the activity is what pleases you: **Préstame trabayar.** (I like to work.) **Préstame tar contigo.** (I like to be with you.)",
    "To ask someone else, change the ending to **-te**: **préstate** means 'it pleases you'. **¿Préstate correr?** (Do you like to run?) The rising question marks **¿ … ?** frame the whole question.",
    "For wanting, use **quiero** (I want) and **quies** (you want), again followed by an infinitive: **Nun quiero trabayar mañana.** (I don't want to work tomorrow.) **¿Quies dir de compres?** (Do you want to go shopping?)",
    "For needing a thing, use **preciso** (I need) or **necesites** (you need) with a noun: **Preciso una ocena güevos.** (I need a dozen eggs.) **¿Necesites les llaves?** (Do you need the keys?)",
    "Hunger is something you have: **Tengo fame.** (I'm hungry, literally 'I have hunger'.)"
   ],
   "ex": [
    [
     "Préstame trabayar.",
     "I like to work."
    ],
    [
     "Préstame tar contigo.",
     "I like to be with you."
    ],
    [
     "¿Préstate correr?",
     "Do you like to run?"
    ],
    [
     "Nun quiero trabayar mañana.",
     "I don't want to work tomorrow."
    ],
    [
     "¿Quies dir de compres?",
     "Do you want to go shopping?"
    ],
    [
     "Preciso una ocena güevos.",
     "I need a dozen eggs."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: I like to work.",
     [
      "Préstame trabayar."
     ]
    ],
    [
     "Ask a friend in Asturian: Do you like to run?",
     [
      "¿Préstate correr?"
     ]
    ],
    [
     "Say in Asturian: I need a dozen eggs.",
     [
      "Preciso una ocena güevos."
     ]
    ],
    [
     "Ask in Asturian: Do you want to go shopping?",
     [
      "¿Quies dir de compres?"
     ]
    ],
    [
     "Say in Asturian: I'm hungry.",
     [
      "Tengo fame."
     ]
    ],
    [
     "Ask in Asturian: Do you need the keys?",
     [
      "¿Necesites les llaves?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the shops",
   "lines": [
    [
     "A",
     "Tengo fame.",
     "I'm hungry."
    ],
    [
     "B",
     "¿Quies un café?",
     "Do you want a coffee?"
    ],
    [
     "A",
     "Sí. Y preciso una ocena güevos.",
     "Yes. And I need a dozen eggs."
    ],
    [
     "B",
     "¿Quies dir de compres?",
     "Do you want to go shopping?"
    ],
    [
     "A",
     "Sí. ¿Necesites les llaves?",
     "Yes. Do you need the keys?"
    ],
    [
     "B",
     "Non, gracies. ¿Préstate correr?",
     "No, thanks. Do you like to run?"
    ],
    [
     "A",
     "Non. Préstame trabayar.",
     "No. I like to work."
    ]
   ],
   "qs": [
    {
     "q": "What does A need to buy?",
     "a": [
      "a dozen eggs",
      "eggs"
     ]
    },
    {
     "q": "What does A like doing?",
     "a": [
      "working",
      "to work"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note about yourself for a language partner: say what you like doing, what you do not want to do, and what you need to buy today.",
   "sub": "A good answer uses préstame + infinitive, quiero or nun quiero, and preciso + a noun.",
   "use": [
    "préstame",
    "quiero",
    "preciso"
   ],
   "model": [
    "Préstame trabayar. Préstame tar con mios pás. Nun quiero trabayar mañana. Quiero dir de compres porque preciso una ocena güevos.",
    "The model separates liking (préstame + infinitive), wanting (quiero) and needing (preciso + noun)."
   ]
  }
 },
 {
  "level": "A1",
  "title": "¿Quién? ¿Qué? ¿Ulu? Question words",
  "goal": "Ask who, what, where, which and why with the basic Asturian question words.",
  "can": [
   "Ask who and what with quién and qué",
   "Ask where someone is with ¿Ulu? and ¿Ula?",
   "Ask which and why with cual and por qué"
  ],
  "words": [
   [
    "quién",
    "who",
    "adv"
   ],
   [
    "qué",
    "what",
    "adv"
   ],
   [
    "ulu",
    "where is he",
    "adv"
   ],
   [
    "ula",
    "where is she",
    "adv"
   ],
   [
    "ulo",
    "where is it",
    "adv"
   ],
   [
    "aende",
    "there",
    "adv"
   ],
   [
    "cual",
    "which",
    "adv"
   ],
   [
    "feria",
    "fair",
    "n"
   ],
   [
    "faes",
    "you do, you are doing",
    "v"
   ],
   [
    "equí",
    "here",
    "adv"
   ],
   [
    "pá",
    "father",
    "n"
   ],
   [
    "oficina",
    "office",
    "n"
   ]
  ],
  "grammar": {
   "title": "Question words: quién, qué, ulu, cual",
   "summary": "Questions open with ¿ and use a question word: ¿Quién yes tú? means 'Who are you?'.",
   "body": [
    "Written questions open with **¿** and close with **?**. **Quién** asks 'who': **¿Quién yes tú?** (Who are you?) **¿Quién ye'l to pá?** (Who is your father?) Notice that **ye** + **el** is written **ye'l**.",
    "**Qué** asks 'what': **¿Qué faes aende?** (What are you doing there?) **¿Qué escueyiesti?** (What did you choose?)",
    "Asturian has one-word questions for 'where is …?': **¿Ulu?** (Where is he?), **¿Ula?** (Where is she?) and **¿Ulo?** (Where is it?). The last vowel follows the person or thing you are asking about.",
    "**Cual** asks 'which', before a noun: **¿Cual día ye la feria?** (What day is the fair?) **Por qué** asks 'why': **¿Por qué nun fuiste a la oficina?** (Why did you not go to the office?)"
   ],
   "ex": [
    [
     "¿Quién yes tú?",
     "Who are you?"
    ],
    [
     "¿Quién ye'l to pá?",
     "Who is your father?"
    ],
    [
     "¿Qué faes aende?",
     "What are you doing there?"
    ],
    [
     "¿Ula?",
     "Where is she?"
    ],
    [
     "¿Cual día ye la feria?",
     "What day is the fair?"
    ],
    [
     "¿Por qué nun fuiste a la oficina?",
     "Why did you not go to the office?"
    ]
   ],
   "drills": [
    [
     "Ask in Asturian: Who are you?",
     [
      "¿Quién yes tú?"
     ]
    ],
    [
     "Ask in one word, about a woman: Where is she?",
     [
      "¿Ula?"
     ]
    ],
    [
     "Ask in one word, about a man: Where is he?",
     [
      "¿Ulu?"
     ]
    ],
    [
     "Ask in Asturian: What are you doing there?",
     [
      "¿Qué faes aende?"
     ]
    ],
    [
     "Ask in Asturian: What day is the fair?",
     [
      "¿Cual día ye la feria?"
     ]
    ],
    [
     "Ask in Asturian: What did you choose?",
     [
      "¿Qué escueyiesti?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the door",
   "lines": [
    [
     "A",
     "Hola! ¿Quién yes tú?",
     "Hello! Who are you?"
    ],
    [
     "B",
     "Soi yo, Tom. ¿Ula?",
     "It's me, Tom. Where is she?"
    ],
    [
     "A",
     "¿María? María ta equí.",
     "Mary? Mary is here."
    ],
    [
     "B",
     "¿Qué faes aende?",
     "What are you doing there?"
    ],
    [
     "A",
     "Nada. ¿Cual día ye la feria?",
     "Nothing. What day is the fair?"
    ],
    [
     "B",
     "Mañana. ¿Quies dir?",
     "Tomorrow. Do you want to go?"
    ]
   ],
   "qs": [
    {
     "q": "Who is at the door?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When is the fair?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Toi bien namoráu: feelings with tar",
  "goal": "Say how you feel now, felt before and will feel, using tar with adjectives.",
  "can": [
   "Say how you feel with toi and tas + adjective",
   "Talk about past and future feelings with taba and va tar",
   "Strengthen an adjective with bien or the prefix per-"
  ],
  "words": [
   [
    "namoráu",
    "in love (man)",
    "adj"
   ],
   [
    "namorada",
    "in love (woman)",
    "adj"
   ],
   [
    "fartu",
    "fed up, sick of",
    "adj"
   ],
   [
    "vergoña",
    "shame",
    "n"
   ],
   [
    "perarguyosu",
    "really proud",
    "adj"
   ],
   [
    "pergayoleru",
    "really very happy",
    "adj"
   ],
   [
    "nerviosu",
    "nervous",
    "adj"
   ],
   [
    "contentu",
    "happy, glad",
    "adj"
   ],
   [
    "cansu",
    "tired",
    "adj"
   ],
   [
    "esáme",
    "exam",
    "n"
   ],
   [
    "selmana",
    "week",
    "n"
   ],
   [
    "vémonos",
    "we see each other",
    "v"
   ]
  ],
  "grammar": {
   "title": "Feelings with tar: toi, tas, taba",
   "summary": "Feelings use tar 'to be (in a state)': Toi bien namorada means 'I'm so in love'.",
   "body": [
    "Moods and states are expressed with **tar**. **Toi** means 'I am' and **tas** means 'you are': **Toi bien namorada.** (I'm so in love.) **¿Tas fartu d'ello?** (Are you sick of it?)",
    "The adjective matches the person: a man says **Toi bien namoráu**, a woman says **Toi bien namorada**. **Bien** before the adjective strengthens it ('so, really').",
    "For the past, use **taba**: **Taba pergayoleru.** (I was really very happy.) For the future, use **va tar**: **Tom va tar perarguyosu.** (Tom is going to be really proud.) The prefix **per-** makes the adjective stronger, as in **perarguyosu** 'really proud' and **percansaos** 'exhausted'.",
    "Some feelings are things you have, with **tener**: **Tengo muncha vergoña del mio pasáu.** (I'm ashamed of my past.) To tell someone not to feel something, use **nun has de tar**: **Nun has de tar nerviosu pol esáme de mañana.** (You mustn't be nervous about tomorrow's exam.)"
   ],
   "ex": [
    [
     "Toi bien namorada.",
     "I'm so in love!"
    ],
    [
     "¿Tas fartu d'ello?",
     "Are you sick of it?"
    ],
    [
     "Taba pergayoleru.",
     "I was really very happy."
    ],
    [
     "Tom va tar perarguyosu.",
     "Tom is going to be really proud."
    ],
    [
     "Tengo muncha vergoña del mio pasáu.",
     "I'm ashamed of my past."
    ],
    [
     "Nun has de tar nerviosu pol esáme de mañana.",
     "You mustn't be nervous about tomorrow's exam."
    ]
   ],
   "drills": [
    [
     "A woman says in Asturian: I'm so in love!",
     [
      "Toi bien namorada."
     ]
    ],
    [
     "A man says in Asturian: I'm so in love!",
     [
      "Toi bien namoráu."
     ]
    ],
    [
     "Ask in Asturian: Are you sick of it?",
     [
      "¿Tas fartu d'ello?"
     ]
    ],
    [
     "Say in Asturian: I was really very happy.",
     [
      "Taba pergayoleru."
     ]
    ],
    [
     "Say in Asturian: Tom is going to be really proud.",
     [
      "Tom va tar perarguyosu."
     ]
    ],
    [
     "Say in Asturian: I'm ashamed of my past.",
     [
      "Tengo muncha vergoña del mio pasáu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The night before the exam",
   "lines": [
    [
     "A",
     "¿Afiguro cansu?",
     "Do I look tired?"
    ],
    [
     "B",
     "Sí. ¿Por qué?",
     "Yes. Why?"
    ],
    [
     "A",
     "Mañana tengo un esáme.",
     "I have an exam tomorrow."
    ],
    [
     "B",
     "Nun has de tar nerviosu pol esáme de mañana.",
     "You mustn't be nervous about tomorrow's exam."
    ],
    [
     "A",
     "¿Y tú? ¿Cómo tas?",
     "And you? How are you?"
    ],
    [
     "B",
     "Toi bien namorada.",
     "I'm so in love!"
    ],
    [
     "A",
     "¡Norabona!",
     "Congratulations!"
    ]
   ],
   "qs": [
    {
     "q": "What does A have tomorrow?",
     "a": [
      "an exam",
      "exam"
     ]
    },
    {
     "q": "How does B feel?",
     "a": [
      "in love",
      "she is in love"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Hola, amigu! Pel momentu, quiero quedar n'un hotel. Inda nun atopé trabayu.",
     "Hi, friend! For the time being, I intend to stay at a hotel. I still haven't found work."
    ],
    [
     "Ayeri fui al cine con Tom. Taba pergayoleru. Toi bien namoráu.",
     "Yesterday I went to the cinema with Tom. I was really very happy. I'm so in love."
    ],
    [
     "Mañana tengo un esáme, pero nun toi nerviosu. Vémonos la selmana que vien.",
     "Tomorrow I have an exam, but I'm not nervous. We'll see each other next week."
    ]
   ],
   "qs": [
    {
     "q": "Where is the writer staying for now?",
     "a": [
      "at a hotel",
      "in a hotel"
     ]
    },
    {
     "q": "How did the writer feel at the cinema?",
     "a": [
      "really very happy",
      "very happy"
     ]
    },
    {
     "q": "When will the friends see each other?",
     "a": [
      "next week"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about your week: how you feel today, how you felt yesterday, and how you feel about something coming up tomorrow.",
   "sub": "A good answer uses toi and taba with adjectives that match you, and nun to say what you do not feel.",
   "use": [
    "contentu",
    "cansu",
    "nerviosu"
   ],
   "model": [
    "Esta selmana toi contentu. Ayeri taba cansu, pero güei toi bien. Mañana tengo un esáme, pero nun toi nerviosu. Préstame tar con mios amigos.",
    "The model moves through past (taba), present (toi) and a future event, using tar each time."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dixo que…: reporting what people said",
  "goal": "Report what someone said or thought, shifting the tense of the reported words.",
  "can": [
   "Report statements with dixo que and dixeron que",
   "Shift future into -ría and present into the imperfect when reporting",
   "Report thoughts with nun creyo que and nun cudiaba que"
  ],
  "words": [
   [
    "dixo",
    "he said, she said",
    "v"
   ],
   [
    "dixeron",
    "they said",
    "v"
   ],
   [
    "diz",
    "says",
    "v"
   ],
   [
    "marchaban",
    "they were leaving",
    "v"
   ],
   [
    "mentiría",
    "would lie",
    "v"
   ],
   [
    "arrepiente",
    "regrets",
    "v"
   ],
   [
    "res",
    "nothing",
    "n"
   ],
   [
    "cuntó",
    "told",
    "v"
   ],
   [
    "cuadraba",
    "made sense, fitted",
    "v"
   ],
   [
    "creyo",
    "I think, I believe",
    "v"
   ],
   [
    "cudiaba",
    "I thought, I expected",
    "v"
   ],
   [
    "mano",
    "hand",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech: dixo que",
   "summary": "To report words, use dixo que and shift the tense: Tom dixo que María mentiría means 'Tom said that Mary would lie'.",
   "body": [
    "Reported speech is introduced by a verb of saying + **que**: **Tom dixo que María mentiría.** (Tom said that Mary would lie.) Before a vowel, **que** is written **qu'**.",
    "When the reporting verb is in the past, the reported verb moves back. A future becomes the **-ría** form: **mentiría** 'would lie'. A present becomes the imperfect: **Tom y Mary dixeron que marchaban.** (Tom and Mary said that they were leaving.) A plan with 'going to' becomes **diba a** + infinitive: **Dixo que diba a echa-yos una mano.** (He said he would give them a hand.)",
    "When the reporting verb is in the present, the tense stays: **Diz Tom que nun se arrepiente de res.** (Tom says he doesn't have any regrets.) The subject can come after the verb, as in **Diz Tom**.",
    "Thoughts work the same way: **Nun cudiaba que me diríes.** (I didn't think you'd tell me.) **Nun creyo qu'entenderíes.** (I don't think you'd understand.) To report the content of a story without que, use **lo que**: **Lo que mos cuntó Tom ayeri nun cuadraba muncho.**"
   ],
   "ex": [
    [
     "Tom dixo que María mentiría.",
     "Tom said that Mary would lie."
    ],
    [
     "Tom y Mary dixeron que marchaban.",
     "Tom and Mary said that they were leaving."
    ],
    [
     "Dixo que diba a echa-yos una mano.",
     "He said he would give a helping hand to them."
    ],
    [
     "Diz Tom que nun se arrepiente de res.",
     "Tom says he doesn't have any regrets."
    ],
    [
     "Nun cudiaba que me diríes.",
     "I didn't think you'd tell me."
    ],
    [
     "Lo que mos cuntó Tom ayeri nun cuadraba muncho.",
     "What Tom told us yesterday didn't make much sense."
    ]
   ],
   "drills": [
    [
     "Report in Asturian: Tom said that Mary would lie.",
     [
      "Tom dixo que María mentiría."
     ]
    ],
    [
     "Report in Asturian: Tom and Mary said that they were leaving.",
     [
      "Tom y Mary dixeron que marchaban."
     ]
    ],
    [
     "Say in Asturian: Tom says he doesn't have any regrets.",
     [
      "Diz Tom que nun se arrepiente de res."
     ]
    ],
    [
     "Say in Asturian: I didn't think you'd tell me.",
     [
      "Nun cudiaba que me diríes."
     ]
    ],
    [
     "Say in Asturian: I don't think you'd understand.",
     [
      "Nun creyo qu'entenderíes."
     ]
    ],
    [
     "Say in Asturian: What Tom told us yesterday didn't make much sense.",
     [
      "Lo que mos cuntó Tom ayeri nun cuadraba muncho."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Tom say?",
   "lines": [
    [
     "A",
     "¿Qué dixo Tom?",
     "What did Tom say?"
    ],
    [
     "B",
     "Tom dixo que María mentiría.",
     "Tom said that Mary would lie."
    ],
    [
     "A",
     "¿Y qué dixo María?",
     "And what did Mary say?"
    ],
    [
     "B",
     "Dixo que diba a echa-yos una mano.",
     "She said she would give them a hand."
    ],
    [
     "A",
     "Lo que mos cuntó Tom ayeri nun cuadraba muncho.",
     "What Tom told us yesterday didn't make much sense."
    ],
    [
     "B",
     "Sicasí, diz Tom que nun se arrepiente de res.",
     "Anyway, Tom says he doesn't have any regrets."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say about Mary?",
     "a": [
      "that she would lie",
      "Mary would lie"
     ]
    },
    {
     "q": "What did Mary say she would do?",
     "a": [
      "give them a hand",
      "help them"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph reporting a conversation you had yesterday: who you spoke with, what each person said, and what one of them says now.",
   "sub": "A good answer uses dixo que or dixeron que with shifted tenses, and diz que for what someone says now.",
   "use": [
    "dixo",
    "dixeron",
    "diz"
   ],
   "model": [
    "Ayeri falé con Tom y Mary. Dixeron que marchaban. Tom dixo que diba a echa-yos una mano a mios pás. Diz Mary que nun se arrepiente de res.",
    "The model shifts reported present to marchaban and a plan to diba a, but keeps the present after diz."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Primero, dempués, desque: telling events in order",
  "goal": "Narrate past events in sequence with primero, dempués, desque, hasta and de la que.",
  "can": [
   "Order events with primero and dempués",
   "Say since when with desque and until when with hasta",
   "Link two events in time with de la que and al poco de"
  ],
  "words": [
   [
    "primero",
    "first",
    "adv"
   ],
   [
    "dempués",
    "afterwards, later",
    "adv"
   ],
   [
    "desque",
    "since, ever since",
    "conj"
   ],
   [
    "hasta",
    "until",
    "prep"
   ],
   [
    "al poco",
    "soon after",
    "phrase"
   ],
   [
    "salió",
    "went out, got out",
    "v"
   ],
   [
    "quedó",
    "stayed",
    "v"
   ],
   [
    "aportó",
    "arrived",
    "v"
   ],
   [
    "axuntóse",
    "joined",
    "v"
   ],
   [
    "treslladáu",
    "moved, transferred",
    "adj"
   ],
   [
    "entamar",
    "to begin, to start",
    "v"
   ],
   [
    "ficisti",
    "you did",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events: primero, dempués, desque",
   "summary": "Dempués moves a story forward: Dempués foi treslladáu al Addenbrooke's Hospital en Cambridge means 'He was subsequently relocated to Addenbrooke's Hospital in Cambridge'.",
   "body": [
    "**Primero** marks the first step: **Pa ver a la víctima, primero has comprobar la escena.** (To check the victim, you must first survey the scene.) **Pa entamar** (to begin) can open a list too: **Pa entamar, tienes que dexar de fumar.**",
    "**Dempués** (afterwards) moves the story on: **Dempués foi treslladáu al Addenbrooke's Hospital en Cambridge.** With a noun, use **dempués de**: **Echaron a Piquet Jr. dempués del Gran premiu d'Hungría de 2009.**",
    "**Desque** + a past verb means 'since' or 'ever since': **Nun falé con Tom desque salió del hospital.** (I haven't spoken with Tom since he got out of the hospital.) **Hasta** marks the end point: **Axuntóse a ellos en 1945 y quedó hasta 1958.**",
    "**De la que** links two events that happen at the same moment: **L’apartamentu españó de la qu’aportó l’oficial.** (When the official arrived, the apartment exploded.) **Al poco de** + infinitive means 'soon after': **Al poco d'entamar l'amarraza, Gran Bretaña anició'l bloquéu naval d'Alemaña.**"
   ],
   "ex": [
    [
     "Dempués foi treslladáu al Addenbrooke's Hospital en Cambridge.",
     "He was subsequently relocated to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "Echaron a Piquet Jr. dempués del Gran premiu d'Hungría de 2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Nun falé con Tom desque salió del hospital",
     "I haven't spoken with Tom since he got out of the hospital."
    ],
    [
     "Axuntóse a ellos en 1945 y quedó hasta 1958.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "L’apartamentu españó de la qu’aportó l’oficial.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Al poco d'entamar l'amarraza, Gran Bretaña anició'l bloquéu naval d'Alemaña.",
     "Soon after the outbreak of hostilities, Britain initiated a naval blockade of Germany."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: He joined them in 1945 and stayed until 1958.",
     [
      "Axuntóse a ellos en 1945 y quedó hasta 1958."
     ]
    ],
    [
     "Say in Asturian: I haven't spoken with Tom since he got out of the hospital.",
     [
      "Nun falé con Tom desque salió del hospital"
     ]
    ],
    [
     "Say in Asturian: He was subsequently relocated to Addenbrooke's Hospital in Cambridge.",
     [
      "Dempués foi treslladáu al Addenbrooke's Hospital en Cambridge."
     ]
    ],
    [
     "Say in Asturian: When the official arrived, the apartment exploded.",
     [
      "L’apartamentu españó de la qu’aportó l’oficial."
     ]
    ],
    [
     "Say in Asturian: First, you have to stop smoking.",
     [
      "Pa entamar, tienes que dexar de fumar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did you do yesterday?",
   "lines": [
    [
     "A",
     "¿Qué ficisti ayeri?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Primero fui a la oficina.",
     "First I went to the office."
    ],
    [
     "A",
     "¿Y dempués?",
     "And afterwards?"
    ],
    [
     "B",
     "Dempués fui al cine con Tom.",
     "Afterwards I went to the cinema with Tom."
    ],
    [
     "A",
     "Tom tien bona salú, ¿non?",
     "Tom is in good health, isn't he?"
    ],
    [
     "B",
     "Sí. Desque salió del hospital, ta bien.",
     "Yes. Since he got out of the hospital, he is fine."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "to the office",
      "the office"
     ]
    },
    {
     "q": "Who did B go to the cinema with?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yá, inda, enxamás: experiences and results",
  "goal": "Talk about what has or has not happened so far with yá, inda, entá, enxamás and dende.",
  "can": [
   "Say what has not happened yet with inda nun",
   "Say not anymore and never with yá nun and enxamás",
   "Say how long something has been true with dende"
  ],
  "words": [
   [
    "yá",
    "already; anymore (with nun)",
    "adv"
   ],
   [
    "inda",
    "still, yet",
    "adv"
   ],
   [
    "entá",
    "still",
    "adv"
   ],
   [
    "enxamás",
    "never",
    "adv"
   ],
   [
    "atopé",
    "I found",
    "v"
   ],
   [
    "vives",
    "you live",
    "v"
   ],
   [
    "vivo",
    "I live",
    "v"
   ],
   [
    "restu",
    "rest, remainder",
    "n"
   ],
   [
    "sufrió",
    "suffered",
    "v"
   ],
   [
    "xira",
    "tour",
    "n"
   ],
   [
    "fundóse",
    "was founded",
    "v"
   ],
   [
    "capital",
    "capital city",
    "n"
   ]
  ],
  "grammar": {
   "title": "So far: yá, inda nun, enxamás",
   "summary": "Asturian uses the simple past where English uses 'have done': Inda nun atopé trabayu means 'I still haven't found work'.",
   "body": [
    "Where English says 'have done', the Asturian sentences use the simple past: **Inda nun atopé trabayu.** (I still haven't found work.) **Aerosmith canceló'l restu de conciertos de la so xira.** (Aerosmith have cancelled their remaining concerts on their tour.)",
    "**Inda** and **entá** mean 'still': **Inda nun atopé trabayu**; **La Gran Pirámide de Giza ye la única de les siete maraviyes qu’entá queda en pie.** (… the only one of the seven wonders that is still standing today.)",
    "**Yá** means 'already'; with **nun** it means 'not anymore': **Sé que yá nun vives equí.** (I know that you don't live here anymore.)",
    "**Enxamás** means 'never'. After the verb it needs **nun** before the verb: **Nun falamos enxamás depués d'eso.** (We never talked again after that.) At the start of the sentence it stands alone: **Enxamás violaré una llei.**",
    "To say how long something has been true, use **dende** + a date: **Apia fundóse na década de 1850 y ye la capital oficial de Samoa dende 1959.** (… has been the official capital of Samoa since 1959.)"
   ],
   "ex": [
    [
     "Inda nun atopé trabayu.",
     "I still haven't found work."
    ],
    [
     "Sé que yá nun vives equí.",
     "I know that you don't live here anymore."
    ],
    [
     "Nun falamos enxamás depués d'eso.",
     "We never talked again after that."
    ],
    [
     "Aerosmith canceló'l restu de conciertos de la so xira.",
     "Aerosmith have cancelled their remaining concerts on their tour."
    ],
    [
     "La Gran Pirámide de Giza ye la única de les siete maraviyes qu’entá queda en pie.",
     "The Great Pyramid at Giza is the only one of the seven wonders that is still standing today."
    ],
    [
     "Apia fundóse na década de 1850 y ye la capital oficial de Samoa dende 1959.",
     "Apia was founded in the 1850s and has been the official capital of Samoa since 1959."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: I still haven't found work.",
     [
      "Inda nun atopé trabayu."
     ]
    ],
    [
     "Say in Asturian: I know that you don't live here anymore.",
     [
      "Sé que yá nun vives equí."
     ]
    ],
    [
     "Say in Asturian: We never talked again after that.",
     [
      "Nun falamos enxamás depués d'eso."
     ]
    ],
    [
     "Say in Asturian, starting with 'never': I'll never violate a law again.",
     [
      "Enxamás violaré una llei."
     ]
    ],
    [
     "Say in Asturian: Moldova is a multi-ethnic republic that has suffered from ethnic conflict.",
     [
      "Moldavia ye una república pluriétnica que sufrió conflictos étnicos."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Catching up",
   "lines": [
    [
     "A",
     "¿Vives equí?",
     "Do you live here?"
    ],
    [
     "B",
     "Non, yá nun vivo equí.",
     "No, I don't live here anymore."
    ],
    [
     "A",
     "¿Y el trabayu?",
     "And work?"
    ],
    [
     "B",
     "Inda nun atopé trabayu.",
     "I still haven't found work."
    ],
    [
     "A",
     "¿Y Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Nun falé con Tom desque salió del hospital",
     "I haven't spoken with Tom since he got out of the hospital."
    ]
   ],
   "qs": [
    {
     "q": "Does B still live here?",
     "a": [
      "no",
      "not anymore"
     ]
    },
    {
     "q": "Has B found work?",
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
  "title": "Porque, pola, por mor de: giving reasons",
  "goal": "Explain why something happens with porque + clause and with por causa de, pola and por mor de + noun.",
  "can": [
   "Give a reason as a clause with porque",
   "Give a reason as a noun with por causa de, pol, pola and polos",
   "Recognise the formal por mor de"
  ],
  "words": [
   [
    "porque",
    "because",
    "conj"
   ],
   [
    "por causa de",
    "because of",
    "phrase"
   ],
   [
    "por mor de",
    "because of, due to",
    "phrase"
   ],
   [
    "tormenta",
    "storm",
    "n"
   ],
   [
    "tarde",
    "late",
    "adv"
   ],
   [
    "llegaron",
    "they arrived",
    "v"
   ],
   [
    "aguya",
    "needle",
    "n"
   ],
   [
    "flota",
    "floats",
    "v"
   ],
   [
    "tensión",
    "tension",
    "n"
   ],
   [
    "pexes",
    "fish",
    "n"
   ],
   [
    "morrer",
    "to die",
    "v"
   ],
   [
    "lluz",
    "light",
    "n"
   ],
   [
    "átomos",
    "atoms",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving reasons: porque and por causa de",
   "summary": "A reason can be a noun after por causa de: Ellos llegaron tarde por causa de la tormenta means 'They arrived late because of the storm'.",
   "body": [
    "**Porque** introduces a full clause with its own verb: **Encelandus ye l'oxetu más reflectante del Sistema Solar porque reflexa al rodiu'l 90 por cientu de la lluz solar.** (… because it reflects about 90 percent of the sunlight.)",
    "**Por causa de** introduces a noun: **Ellos llegaron tarde por causa de la tormenta.** (They arrived late because of the storm.)",
    "**Por** joins with the article: **pol**, **pola**, **polos**. Alone it can give the cause: **L'aguya d'aceru flota sobre l'agua pola tensión superficial.** (… because of surface tension.) **Los pexes pueden morrer polos altos niveles de sustancies tóxiques nel agua.**",
    "**Por mor de** is another way to say 'because of' before a noun, common in news and descriptions: **Tien una variedá notablemente alta de comunidaes vexetales, por mor de los munchos microclimes, diferentes suelos y variedá de niveles d’altitú.**",
    "To ask for a reason, use **por qué**: **¿Por qué nun fuiste a la oficina?** The answer can be a noun phrase: **Por causa de la tormenta.**"
   ],
   "ex": [
    [
     "Ellos llegaron tarde por causa de la tormenta.",
     "They arrived late because of the storm."
    ],
    [
     "L'aguya d'aceru flota sobre l'agua pola tensión superficial.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Los pexes pueden morrer polos altos niveles de sustancies tóxiques nel agua.",
     "Fish can die because of high levels of toxic substances in the water."
    ],
    [
     "Encelandus ye l'oxetu más reflectante del Sistema Solar porque reflexa al rodiu'l 90 por cientu de la lluz solar.",
     "Enceladus is the most reflective object in the solar system, because it reflects about 90 percent of the sunlight."
    ],
    [
     "Tien una variedá notablemente alta de comunidaes vexetales, por mor de los munchos microclimes, diferentes suelos y variedá de niveles d’altitú.",
     "It has a notably wide variety of plant communities, due to its range of microclimates, differing soils and varying levels of altitude."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: They arrived late because of the storm.",
     [
      "Ellos llegaron tarde por causa de la tormenta."
     ]
    ],
    [
     "Say in Asturian: The steel needle floats on top of the water because of surface tension.",
     [
      "L'aguya d'aceru flota sobre l'agua pola tensión superficial."
     ]
    ],
    [
     "Say in Asturian: Fish can die because of high levels of toxic substances in the water.",
     [
      "Los pexes pueden morrer polos altos niveles de sustancies tóxiques nel agua."
     ]
    ],
    [
     "Ask in Asturian: Why did you not go to the office?",
     [
      "¿Por qué nun fuiste a la oficina?"
     ]
    ],
    [
     "Answer in Asturian with a noun phrase: Because of the storm.",
     [
      "Por causa de la tormenta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A stormy day",
   "lines": [
    [
     "A",
     "¿Por qué nun fuiste a la oficina?",
     "Why did you not go to the office?"
    ],
    [
     "B",
     "Por causa de la tormenta.",
     "Because of the storm."
    ],
    [
     "A",
     "¿Y Tom y Mary?",
     "And Tom and Mary?"
    ],
    [
     "B",
     "Ellos llegaron tarde por causa de la tormenta.",
     "They arrived late because of the storm."
    ],
    [
     "A",
     "¿Por qué flota l'aguya sobre l'agua?",
     "Why does the needle float on the water?"
    ],
    [
     "B",
     "L'aguya d'aceru flota sobre l'agua pola tensión superficial.",
     "The steel needle floats on top of the water because of surface tension."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B go to the office?",
     "a": [
      "because of the storm",
      "the storm"
     ]
    },
    {
     "q": "Why does the needle float?",
     "a": [
      "surface tension",
      "because of surface tension"
     ]
    }
   ]
  },
  "text": {
   "title": "Three questions for science",
   "kind": "Article",
   "paras": [
    [
     "L'aguya d'aceru flota sobre l'agua pola tensión superficial. Les molécules d’agua formen un pelleyu invisible na superficie del agua que permite que coses como una aguya puedan flotar enriba d’ello.",
     "The steel needle floats on top of the water because of surface tension. The water molecules make an invisible skin on the water's surface that allows things like a needle to float on top of it."
    ],
    [
     "Encelandus ye l'oxetu más reflectante del Sistema Solar porque reflexa al rodiu'l 90 por cientu de la lluz solar.",
     "Enceladus is the most reflective object in the solar system, because it reflects about 90 percent of the sunlight."
    ],
    [
     "Los científicos llamen esti procesu “emisión estimulada de radiación” porque los átomos estimúlense con lluz fuerte, que provoca la emisión d'un fotón de lluz, y la lluz ye un tipu de radiación.",
     "Scientists call this process (the one used in lasers) \"stimulated emission of radiation\" because the atoms are stimulated by bright light, causing the emission of a photon of light, and light is a type of radiation."
    ]
   ],
   "qs": [
    {
     "q": "What lets a needle float on water?",
     "a": [
      "surface tension",
      "an invisible skin of water molecules"
     ]
    },
    {
     "q": "About how much sunlight does Enceladus reflect?",
     "a": [
      "about 90 percent",
      "90 percent"
     ]
    },
    {
     "q": "What is light, according to the third paragraph?",
     "a": [
      "a type of radiation",
      "radiation"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Úsase, dizse: impersonal se",
  "goal": "Make statements without naming who does the action, using a verb with se.",
  "can": [
   "Say what is used, found or known with úsase, atopóse and conócense",
   "Report beliefs and rumours with dizse, piénsase and especúlase",
   "Place se after the verb in a main clause and before it after que or nun"
  ],
  "words": [
   [
    "úsase",
    "is used",
    "v"
   ],
   [
    "úsense",
    "are used",
    "v"
   ],
   [
    "dizse",
    "it is said",
    "v"
   ],
   [
    "piénsase",
    "it is thought",
    "v"
   ],
   [
    "especúlase",
    "it is speculated",
    "v"
   ],
   [
    "conócense",
    "are known",
    "v"
   ],
   [
    "atopóse",
    "was found",
    "v"
   ],
   [
    "cocínase",
    "is cooked",
    "v"
   ],
   [
    "ordenadores",
    "computers",
    "n"
   ],
   [
    "naufraxu",
    "shipwreck",
    "n"
   ],
   [
    "grafitis",
    "graffiti",
    "n"
   ],
   [
    "furacu",
    "hole, pit",
    "n"
   ],
   [
    "asáu",
    "roast",
    "n"
   ]
  ],
  "grammar": {
   "title": "Impersonal se: úsase, dizse, atopóse",
   "summary": "A verb with se leaves the doer unnamed: L'español úsase nel tresporte públicu means 'Spanish is used in public transport'.",
   "body": [
    "Adding **-se** to a third-person verb makes a statement where no one is named as the doer: **Sicasí, l'español úsase nel tresporte públicu y n'otros servicios.** (Yet Spanish is also widely used in public transport and other facilities.) This expresses the same kind of meaning as the **foi construyida** passive taught earlier.",
    "The verb agrees with the thing it describes: singular **úsase**, plural **úsense**: **Anguaño los ordenadores úsense pa manipuliar semeyes y vídeos.** Likewise **Los murales indeseyaos o espintarraquios conócense como grafitis.**",
    "It works in the past too: **Depués de facer la cartografía del fondu marín, atopóse’l naufraxu emplegando un ROV.** (… the wreck was found using an ROV.)",
    "With verbs of saying and thinking it reports beliefs without a source: **Dizse qu'en 1649 Zhabdrung Ngawang Namgyel creó'l fuerte …** (It is said that …), **Piénsase que'l tifón va dir hacia China a once kph.**",
    "In a main clause **se** is attached after the verb (**úsase**, **dizse**). After **que** or **nun** it stands before the verb as a separate word: **Especúlase que se presentará a la presidencia en 2016.** Compare **Diz Tom que nun se arrepiente de res.**"
   ],
   "ex": [
    [
     "Sicasí, l'español úsase nel tresporte públicu y n'otros servicios.",
     "Yet, Spanish is also widely used in public transport and other facilities."
    ],
    [
     "Anguaño los ordenadores úsense pa manipuliar semeyes y vídeos.",
     "Computers today are used to manipulate pictures and videos."
    ],
    [
     "Los murales indeseyaos o espintarraquios conócense como grafitis.",
     "Unwanted murals or scribble is known as graffiti."
    ],
    [
     "Depués de facer la cartografía del fondu marín, atopóse’l naufraxu emplegando un ROV.",
     "Following seabed mapping the wreck was found using an ROV."
    ],
    [
     "Piénsase que'l tifón va dir hacia China a once kph.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "Especúlase que se presentará a la presidencia en 2016.",
     "He is speculated to make a run for president in 2016."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: Computers today are used to manipulate pictures and videos.",
     [
      "Anguaño los ordenadores úsense pa manipuliar semeyes y vídeos."
     ]
    ],
    [
     "Say in Asturian: Unwanted murals or scribble is known as graffiti.",
     [
      "Los murales indeseyaos o espintarraquios conócense como grafitis."
     ]
    ],
    [
     "Say in Asturian: He is speculated to make a run for president in 2016.",
     [
      "Especúlase que se presentará a la presidencia en 2016."
     ]
    ],
    [
     "Say in Asturian: A Hangi meal is cooked in a hot pit in the ground.",
     [
      "La comida Hangi cocínase nun furacu caliente nel suelu."
     ]
    ],
    [
     "Say in Asturian: The typhoon is estimated to be moving toward China at eleven kph.",
     [
      "Piénsase que'l tifón va dir hacia China a once kph."
     ]
    ]
   ],
   "mistake": [
    "Anguaño los ordenadores úsase pa manipuliar semeyes y vídeos.",
    "Anguaño los ordenadores úsense pa manipuliar semeyes y vídeos.",
    "The se-verb agrees with the plural noun ordenadores, so it must be úsense, not singular úsase."
   ]
  },
  "dialogue": {
   "title": "A traditional meal",
   "lines": [
    [
     "A",
     "¿Qué ye'l ḥangi?",
     "What is the hangi?"
    ],
    [
     "B",
     "El ḥangi úsase davezu pa facer un asáu tradicional pa la cena.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "A",
     "¿Y la comida Hangi?",
     "And the Hangi meal?"
    ],
    [
     "B",
     "La comida Hangi cocínase nun furacu caliente nel suelu.",
     "A Hangi meal is cooked in a hot pit in the ground."
    ],
    [
     "A",
     "¿Y pue facese equí?",
     "And can it be done here?"
    ],
    [
     "B",
     "Sí. Préstame facelo cola familia.",
     "Yes. I like doing it with the family."
    ]
   ],
   "qs": [
    {
     "q": "What is the hangi often used for?",
     "a": [
      "a traditional roast dinner",
      "to cook a traditional roast"
     ]
    },
    {
     "q": "Where is a Hangi meal cooked?",
     "a": [
      "in a hot pit in the ground",
      "in a pit in the ground"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Asina que, polo que, lo que: consequences",
  "goal": "Link a cause to its consequence across clauses with asina que, polo que, lo que and fai que.",
  "can": [
   "Draw a practical conclusion with asina que",
   "Add a consequence with polo que and lo que",
   "Say what something causes with fai que + subjunctive"
  ],
  "words": [
   [
    "asina que",
    "so, and so",
    "phrase"
   ],
   [
    "polo que",
    "so, which is why",
    "phrase"
   ],
   [
    "lo que",
    "which (referring to a whole clause)",
    "phrase"
   ],
   [
    "entós",
    "so, then",
    "adv"
   ],
   [
    "camudar",
    "to change, to exchange",
    "v"
   ],
   [
    "moneda",
    "currency",
    "n"
   ],
   [
    "dineru",
    "money",
    "n"
   ],
   [
    "rexistrase",
    "to register",
    "v"
   ],
   [
    "llei",
    "law",
    "n"
   ],
   [
    "complicada",
    "complicated",
    "adj"
   ],
   [
    "encriptaos",
    "encrypted",
    "adj"
   ],
   [
    "difícil",
    "difficult",
    "adj"
   ],
   [
    "sollerte",
    "alert, careful",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cause and consequence: asina que, polo que, lo que",
   "summary": "Asina que draws a conclusion: … asina que camuda'l dineru enantes de marchar d'ellí means '… so exchange money before leaving'.",
   "body": [
    "**Asina que** (so) introduces the practical conclusion of what came before, often an instruction: **Ye práuticamente imposible camudar moneda de les Falkland fuera de les islles, asina que camuda'l dineru enantes de marchar d'ellí.** Before a vowel it is written **asina qu'**: **asina qu'averígualo con tiempu**.",
    "**Polo que** (so, which is why) adds a consequence that follows from a fact: **Tán encriptaos, polo que ye más difícil esclucalos.** (They are encrypted and thus harder to spy on.)",
    "**Lo que** after a comma refers back to the whole previous clause: **Podríes vete utilizáu como tresportista de droga ensin sabelo, lo que te diba trayer munchos problemes.** (… which will land you in a great deal of trouble.) Before a vowel: **lo qu'impidió** (which prevented).",
    "**Fai que** + subjunctive says what a cause makes happen: **Sicasí, esto fai que la llei seya más complicada.** Note **seya**, not **ye**, after **fai que**. **Entós** at the start of a sentence draws a conclusion: **Entós, paez probable que la notación namás s’amestare como una etiqueta.**"
   ],
   "ex": [
    [
     "Ye práuticamente imposible camudar moneda de les Falkland fuera de les islles, asina que camuda'l dineru enantes de marchar d'ellí.",
     "It is nearly impossible to exchange Falklands currency outside of the islands, so exchange money prior to leaving the islands."
    ],
    [
     "Podríes vete utilizáu como tresportista de droga ensin sabelo, lo que te diba trayer munchos problemes.",
     "You could find yourself being used as a drug carrier without your knowledge, which will land you in a great deal of trouble."
    ],
    [
     "N'otros casos, namái necesiten rexistrase los que nun queden n'instalaciones turístiques. Sicasí, esto fai que la llei seya más complicada, asina qu'averígualo con tiempu.",
     "In other cases, only those staying outside of tourist accommodations need to register. However, this makes the law much more obscure, so find out beforehand."
    ],
    [
     "Polo xeneral ufierten un mayor anchu de banda y una meyor calidá del serviciu. Tán encriptaos, polo que ye más difícil esclucalos.",
     "They normally offer higher bandwidth and better quality of service. They are encrypted and thus harder to spy on."
    ],
    [
     "Entós, paez probable que la notación namás s’amestare como una etiqueta.",
     "So, it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: They are encrypted and thus harder to spy on.",
     [
      "Tán encriptaos, polo que ye más difícil esclucalos."
     ]
    ],
    [
     "Say in Asturian: It is nearly impossible to exchange Falklands currency outside of the islands, so exchange money prior to leaving the islands.",
     [
      "Ye práuticamente imposible camudar moneda de les Falkland fuera de les islles, asina que camuda'l dineru enantes de marchar d'ellí."
     ]
    ],
    [
     "Say in Asturian: However, this makes the law much more obscure, so find out beforehand.",
     [
      "Sicasí, esto fai que la llei seya más complicada, asina qu'averígualo con tiempu."
     ]
    ],
    [
     "Say in Asturian: You could find yourself being used as a drug carrier without your knowledge, which will land you in a great deal of trouble.",
     [
      "Podríes vete utilizáu como tresportista de droga ensin sabelo, lo que te diba trayer munchos problemes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a trip",
   "lines": [
    [
     "A",
     "Hai munches coses a tener en cuenta antes de viaxar ayuri.",
     "There are many things you have to take into consideration before you travel somewhere."
    ],
    [
     "B",
     "¿Por exemplu?",
     "For example?"
    ],
    [
     "A",
     "Cualesquier persona que vaya a conducir en llatitúes altes o en puertos de monte ha de considerar la posibilidá de ñeve, xelu o temperatures mui baxes.",
     "Anyone who's going to drive at high latitudes or over mountain passes should consider the possibility of snow, ice, or freezing temperatures."
    ],
    [
     "B",
     "Entós, nun voi conducir.",
     "So I won't drive."
    ],
    [
     "A",
     "Sicasí, sigue les recomendaciones, respeta les señales y tate sollerte coles midides de seguridá.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "B",
     "Bien, tengo que facer esto.",
     "All right, I need to do this."
    ]
   ],
   "qs": [
    {
     "q": "What should drivers at high latitudes consider?",
     "a": [
      "snow, ice or freezing temperatures",
      "snow and ice"
     ]
    },
    {
     "q": "What does B decide?",
     "a": [
      "not to drive",
      "he won't drive"
     ]
    }
   ]
  },
  "text": {
   "title": "Three tips for travellers",
   "kind": "Article",
   "paras": [
    [
     "Ye práuticamente imposible camudar moneda de les Falkland fuera de les islles, asina que camuda'l dineru enantes de marchar d'ellí.",
     "Tip one, on money: it is nearly impossible to exchange Falklands currency outside of the islands, so exchange money prior to leaving the islands."
    ],
    [
     "N'otros casos, namái necesiten rexistrase los que nun queden n'instalaciones turístiques. Sicasí, esto fai que la llei seya más complicada, asina qu'averígualo con tiempu.",
     "Tip two, on registering with the authorities: in other cases, only those staying outside of tourist accommodations need to register. However, this makes the law much more obscure, so find out beforehand."
    ],
    [
     "Podríes vete utilizáu como tresportista de droga ensin sabelo, lo que te diba trayer munchos problemes.",
     "Tip three, on luggage: you could find yourself being used as a drug carrier without your knowledge, which will land you in a great deal of trouble."
    ]
   ],
   "qs": [
    {
     "q": "When should you exchange Falklands money?",
     "a": [
      "before leaving the islands",
      "before you leave"
     ]
    },
    {
     "q": "Why should you find out about registration beforehand?",
     "a": [
      "because the law is complicated",
      "the rules are obscure"
     ]
    },
    {
     "q": "What risk does the third tip describe?",
     "a": [
      "being used as a drug carrier without knowing",
      "carrying drugs unknowingly"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short travel tip sheet for a friend: give two or three facts about a trip and, for each, the practical consequence or the advice that follows from it.",
   "sub": "A good answer links each fact to its consequence with asina que, polo que or lo que, not just with y.",
   "use": [
    "asina que",
    "polo que",
    "lo que"
   ],
   "model": [
    "Ye práuticamente imposible camudar moneda fuera de les islles, asina que camuda'l dineru enantes de marchar. L’agua del grifu de la zona puede bebese con seguridá, polo que nun ye preciso mercar agua. Podríes vete utilizáu como tresportista de droga ensin sabelo, lo que te diba trayer munchos problemes.",
    "Each fact is followed by a different connector, and asina que is used for advice while polo que and lo que state results."
   ]
  }
 }
]);
