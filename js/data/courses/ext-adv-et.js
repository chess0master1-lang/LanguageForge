import { advBlock } from './_adv.js';

// Estonian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ET = advBlock('et', 29, [
 {
  "level": "A2",
  "title": "Helista mulle! Calls, letters and thanks",
  "goal": "You can say who you phone, write to and answer, and thank someone for something.",
  "can": [
   "Say who you call or write to with the allative: helistan sulle, kirjutan Tomile",
   "Use vastama with the allative: vastasin telefonile, ta vastas küsimusele",
   "Thank someone with tänu or aitäh and … eest: suur tänu kirja eest"
  ],
  "words": [
   [
    "helistama",
    "to phone, call",
    "v"
   ],
   [
    "kiri",
    "letter",
    "n"
   ],
   [
    "kirjutama",
    "to write",
    "v"
   ],
   [
    "vastama",
    "to answer, reply",
    "v"
   ],
   [
    "sõnum",
    "message",
    "n"
   ],
   [
    "telefon",
    "telephone",
    "n"
   ],
   [
    "küsimus",
    "question",
    "n"
   ],
   [
    "tänu",
    "thanks",
    "n"
   ],
   [
    "kirja eest",
    "for the letter (in thanks)",
    "phrase"
   ],
   [
    "peale lõunat",
    "after lunch",
    "phrase"
   ],
   [
    "kohe",
    "right now, straight away",
    "adv"
   ],
   [
    "uuesti",
    "again",
    "adv"
   ],
   [
    "abi",
    "help",
    "n"
   ],
   [
    "tähtis",
    "important",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Calling, answering and thanking: the allative",
   "summary": "The person you call takes the -le ending: Helista mulle (Call me).",
   "body": [
    "When you phone someone, that person goes into the allative case, the **-le** ending (to, onto). Pronouns have short forms: **mulle** (to me), **sulle** (to you), **talle** (to him or her). So **Helista mulle** means 'Call me', and **Ma helistan sulle peale lõunat** means 'I'll call you after lunch'. Names add -le too: **Ma helistan Tomile kohe** ('I'm calling Tom right now').",
    "**Kirjutama** (to write) works the same way for the person who receives the letter: **Ma tahan Tomile kirjutada** ('I want to write to Tom'), **Ta kirjutab mulle kord nädalas** ('He writes me once a week'). The letter itself is the object: **Kirjutasin Tomile pika kirja** ('I wrote Tom a long letter').",
    "**Vastama** (to answer) also puts the thing you answer in the allative: **Ta vastas küsimusele** ('He answered the question'), **Vastasin telefonile** ('I answered the phone'). In the plural the ending is **-tele**: **mu sõnumitele** ('my messages'), as in **Ma ei meeldi sulle vist väga, kui sa isegi ei vasta mu sõnumitele**.",
    "To thank someone for something, put the thing in the genitive and add **eest**: **Tänan väga teie kirja eest** ('Thank you very much for your letter'), **Suur tänu söögi eest!** ('Many thanks for the meal!'), **Aitäh eilse eest** ('Thank you for yesterday')."
   ],
   "ex": [
    [
     "Helista mulle.",
     "Call me."
    ],
    [
     "Ma helistan sulle peale lõunat.",
     "I'll call you after lunch."
    ],
    [
     "Kirjutasin Tomile pika kirja.",
     "I wrote Tom a long letter."
    ],
    [
     "Vastasin telefonile.",
     "I answered the phone."
    ],
    [
     "Tänan väga teie kirja eest.",
     "Thank you very much for your letter."
    ],
    [
     "Helistan homme Tomile ja palun talt abi.",
     "I'll call Tom tomorrow and ask him for help."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: Call me.",
     [
      "Helista mulle."
     ]
    ],
    [
     "Say in Estonian: I'm calling Tom right now.",
     [
      "Ma helistan Tomile kohe."
     ]
    ],
    [
     "Say in Estonian: I answered the phone.",
     [
      "Vastasin telefonile."
     ]
    ],
    [
     "Say in Estonian: He answered the question.",
     [
      "Ta vastas küsimusele."
     ]
    ],
    [
     "Say in Estonian: Many thanks for the meal!",
     [
      "Suur tänu söögi eest!"
     ]
    ],
    [
     "Say in Estonian: I want to write to Tom.",
     [
      "Ma tahan Tomile kirjutada."
     ]
    ]
   ],
   "mistake": [
    "Helista mind.",
    "Helista mulle.",
    "helistama puts the person you call in the allative (-le), not in the partitive."
   ]
  },
  "dialogue": {
   "title": "Telefonis",
   "lines": [
    [
     "A",
     "Hallo? Kellega ma räägin?",
     "Hello? Who am I talking with?"
    ],
    [
     "B",
     "Tere, siin on Tom. Kas Mari on kodus?",
     "Hello, this is Tom. Is Mari at home?"
    ],
    [
     "A",
     "Ei, ta pole sees. Ta tuleb tagasi peale lõunat.",
     "No, she is not in. She'll be back after lunch."
    ],
    [
     "B",
     "Ma kirjutasin talle eile kirja, aga ta ei vastanud.",
     "I wrote her a letter yesterday, but she didn't answer."
    ],
    [
     "A",
     "Kas see on tähtis?",
     "Is it important?"
    ],
    [
     "B",
     "Jah, see on väga tähtis sõnum.",
     "Yes, it's a very important message."
    ],
    [
     "A",
     "Hea küll. Ta helistab sulle kohe, kui tagasi tuleb.",
     "All right. She'll call you as soon as she gets back."
    ],
    [
     "B",
     "Suur tänu! Head päeva.",
     "Many thanks! Have a nice day."
    ]
   ],
   "qs": [
    {
     "q": "Why can't Tom talk to Mari?",
     "a": [
      "She is not in",
      "She isn't at home",
      "She is out"
     ]
    },
    {
     "q": "When will Mari be back?",
     "a": [
      "After lunch"
     ]
    }
   ]
  },
  "text": {
   "title": "Kiri Marile",
   "kind": "Letter",
   "paras": [
    [
     "Tere, Mari! Suur tänu kirja eest. Ma ei saanud kohe vastata, sest mul ei olnud aega.",
     "Hello, Mari! Many thanks for the letter. I couldn't answer straight away because I didn't have time."
    ],
    [
     "Ken helistab mulle iga päev. Ta tahab teada, millal sa tagasi tuled. Ma ütlesin talle, et ma ei tea.",
     "Ken calls me every day. He wants to know when you're coming back. I told him that I don't know."
    ],
    [
     "Helista mulle homme peale lõunat. Kui sa ei saa, siis kirjuta mulle sõnum. Head aega! Sinu Tom",
     "Call me tomorrow after lunch. If you can't, then write me a message. Goodbye! Your Tom"
    ]
   ],
   "qs": [
    {
     "q": "Why didn't Tom answer straight away?",
     "a": [
      "He didn't have time",
      "Because he had no time"
     ]
    },
    {
     "q": "Who calls Tom every day?",
     "a": [
      "Ken"
     ]
    },
    {
     "q": "When should Mari call?",
     "a": [
      "Tomorrow after lunch",
      "After lunch tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter or message to a friend. Thank them for something, say when you will call them, and ask them to answer you.",
   "sub": "A greeting, a thank-you with … eest, helistama or kirjutama with the allative (sulle, mulle), a time phrase such as peale lõunat, and a closing.",
   "use": [
    "helistama",
    "sõnum",
    "peale lõunat"
   ],
   "model": [
    "Tere, Ken! Suur tänu kirja eest. Ma ei saanud kohe vastata, sest mul ei olnud aega. Ma helistan sulle homme peale lõunat. Kui sa ei saa rääkida, siis kirjuta mulle sõnum. Head aega!",
    "The model thanks with … eest, explains a delay with sest, and uses the allative sulle and mulle with helistama and kirjutama."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Pärast tööd: telling events in order",
  "goal": "You can tell a short story in the right order with pärast, enne, hiljem, siis and lõpuks.",
  "can": [
   "Order events with pärast and enne plus the partitive: pärast tööd, enne filmi lõppu",
   "Say how much later something happened: kolm aastat hiljem",
   "Move a story on with siis and close it with lõpuks"
  ],
  "words": [
   [
    "pärast",
    "after (before a noun, with the partitive)",
    "prep"
   ],
   [
    "enne",
    "before (with the partitive)",
    "prep"
   ],
   [
    "hiljem",
    "later",
    "adv"
   ],
   [
    "lõpuks",
    "finally, in the end",
    "adv"
   ],
   [
    "alguses",
    "at first",
    "adv"
   ],
   [
    "koosolek",
    "meeting",
    "n"
   ],
   [
    "lõpp",
    "end",
    "n"
   ],
   [
    "jalutama",
    "to go for a walk",
    "v"
   ],
   [
    "lahkuma",
    "to leave",
    "v"
   ],
   [
    "kino",
    "cinema",
    "n"
   ],
   [
    "algama",
    "to begin",
    "v"
   ],
   [
    "lõpetama",
    "to finish",
    "v"
   ],
   [
    "sõda",
    "war",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events: pärast, enne, hiljem",
   "summary": "Pärast with the partitive puts one event after another: Pärast tööd läksime jalutama (After work we went for a walk).",
   "body": [
    "To say what happened after something, put **pärast** in front of the noun and use the partitive: **Pärast tööd läksime jalutama** ('After work we went for a walk'). **Pärast koosolekut** ('after the meeting') works the same way: **Vabanda, et mul ei olnud võimalust sinuga pärast koosolekut rääkida**. In everyday speech **peale** is used like this too: **Ma helistan sulle peale lõunat**.",
    "**Enne** ('before') also takes the partitive: **Tom pidi enne filmi lõppu kinost lahkuma** ('Tom had to leave the movie theater before the movie was over'). A noun made from a verb behaves the same way: **Enne abiellumist oli ta Bennett** ('She was a Bennett before she married').",
    "To say how much later something happened, put the amount of time before **hiljem**: **Sõda algas kolm aastat hiljem** ('The war began three years later'), **Kaheksateist minutit hiljem oli lahing läbi** ('Eighteen minutes later, the battle was over'). In these examples, as in **Pärast tööd läksime**, the verb comes straight after the opening time phrase.",
    "**Siis** ('then') moves the story on, and **lõpuks** ('finally, in the end') closes it: **Ja siis?** ('And then?'), **Lõpuks lõpetasin töö** ('Finally, I finished work'), **Mis sa siis lõpuks tegid?** ('What did you end up doing?'). **Alguses** means 'at first': **See ajas mind alguses segadusse**."
   ],
   "ex": [
    [
     "Pärast tööd läksime jalutama.",
     "After work we went for a walk."
    ],
    [
     "Tom pidi enne filmi lõppu kinost lahkuma.",
     "Tom had to leave the movie theater before the movie was over."
    ],
    [
     "Sõda algas kolm aastat hiljem.",
     "The war began three years later."
    ],
    [
     "Kaheksateist minutit hiljem oli lahing läbi.",
     "Eighteen minutes later, the battle was over."
    ],
    [
     "Lõpuks lõpetasin töö.",
     "Finally, I finished work."
    ],
    [
     "See ajas mind alguses segadusse.",
     "I was confused about that at first."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: After work we went for a walk.",
     [
      "Pärast tööd läksime jalutama.",
      "Peale tööd läksime jalutama."
     ]
    ],
    [
     "Say in Estonian: The war began three years later.",
     [
      "Sõda algas kolm aastat hiljem."
     ]
    ],
    [
     "Say in Estonian: Finally, I finished work.",
     [
      "Lõpuks lõpetasin töö."
     ]
    ],
    [
     "Say in Estonian: And then?",
     [
      "Ja siis?"
     ]
    ],
    [
     "Say in Estonian: What did you end up doing?",
     [
      "Mis sa siis lõpuks tegid?"
     ]
    ],
    [
     "Say in Estonian: Eighteen minutes later, the battle was over.",
     [
      "Kaheksateist minutit hiljem oli lahing läbi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mis eile juhtus?",
   "lines": [
    [
     "A",
     "Kus sa eile olid?",
     "Where were you yesterday?"
    ],
    [
     "B",
     "Pärast tööd läksime Tomiga jalutama.",
     "After work Tom and I went for a walk."
    ],
    [
     "A",
     "Ja siis?",
     "And then?"
    ],
    [
     "B",
     "Siis läksime kinno. Aga Tom pidi enne filmi lõppu lahkuma.",
     "Then we went to the cinema. But Tom had to leave before the end of the film."
    ],
    [
     "A",
     "Miks?",
     "Why?"
    ],
    [
     "B",
     "Ta ütles mulle, et läheb koju. Ta oli väga väsinud.",
     "He told me that he was going home. He was very tired."
    ],
    [
     "A",
     "Mis sa siis lõpuks tegid?",
     "What did you end up doing?"
    ],
    [
     "B",
     "Vaatasin filmi lõpuni ja läksin siis koju.",
     "I watched the film to the end and then went home."
    ]
   ],
   "qs": [
    {
     "q": "What did they do after work?",
     "a": [
      "They went for a walk",
      "Went for a walk"
     ]
    },
    {
     "q": "Why did Tom leave before the end of the film?",
     "a": [
      "He was very tired",
      "He was going home",
      "He was tired"
     ]
    }
   ]
  },
  "text": {
   "title": "Pikk päev",
   "kind": "Story",
   "paras": [
    [
     "Pärast tööd läksime Tomiga jalutama. Sellel päeval sadas vihma. Siis läksime kinno.",
     "After work Tom and I went for a walk. It was raining that day. Then we went to the cinema."
    ],
    [
     "Alguses oli film hea. Tom pidi aga enne filmi lõppu kinost lahkuma. Ta ütles mulle, et läheb koju.",
     "At first the film was good. But Tom had to leave the cinema before the end of the film. He told me that he was going home."
    ],
    [
     "Kaks tundi hiljem helistasin talle, aga ta ei vastanud. Ta oli juba magama läinud. Lõpuks läksin ka mina koju.",
     "Two hours later I called him, but he didn't answer. He had already gone to bed. In the end I went home too."
    ]
   ],
   "qs": [
    {
     "q": "What was the weather like that day?",
     "a": [
      "It was raining",
      "Rainy"
     ]
    },
    {
     "q": "Why didn't Tom answer the phone?",
     "a": [
      "He had already gone to bed",
      "He was asleep"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Olen juba kuulnud: the perfect",
  "goal": "You can talk about experiences and results with the perfect, juba, veel and kunagi.",
  "can": [
   "Form the perfect with olema and the -nud form: olen kuulnud, on otsustanud",
   "Say not yet and never: pole veel tulnud, pole kunagi näinud",
   "Ask about experiences with Kas oled kunagi …?"
  ],
  "words": [
   [
    "kunagi",
    "ever; never (with a negative)",
    "adv"
   ],
   [
    "varem",
    "before, earlier",
    "adv"
   ],
   [
    "piisavalt",
    "enough",
    "adv"
   ],
   [
    "otsustama",
    "to decide",
    "v"
   ],
   [
    "juhtuma",
    "to happen",
    "v"
   ],
   [
    "kuulma",
    "to hear",
    "v"
   ],
   [
    "maraton",
    "marathon",
    "n"
   ],
   [
    "luuletus",
    "poem",
    "n"
   ],
   [
    "võimalus",
    "chance, opportunity",
    "n"
   ],
   [
    "tõusma",
    "to rise",
    "v"
   ],
   [
    "püüdma",
    "to try",
    "v"
   ],
   [
    "alustama",
    "to start",
    "v"
   ]
  ],
  "grammar": {
   "title": "The perfect: olen teinud, pole veel tulnud",
   "summary": "The perfect is olema plus the -nud form: Olen juba piisavalt kuulnud (I've already heard enough).",
   "body": [
    "The perfect links a past action to now. It is built from the present of **olema** plus the **-nud** form of the verb: **olen kuulnud** ('I have heard'), **on otsustanud** ('has decided'). Example: **Tom on otsustanud minna** ('Tom has decided to go'). The pronoun can be left out because **olen** shows the person: **Olen juba piisavalt kuulnud** ('I've already heard enough').",
    "The -nud form is the one you already know from the negative past (**Tom ei tulnud koju**). In the negative perfect, **pole** (or **ei ole**) stands before it and stays the same for every person: **Tom pole veel tulnud** ('Tom hasn't arrived yet'), **Kuu pole veel tõusnud** ('The moon hasn't risen yet').",
    "**Juba** ('already') and **veel** ('yet', with a negative) are typical partners of the perfect: **Kas Tom on juba tulnud?** ('Has Tom arrived yet?'). **Varem** means 'before': **Seda on varem juhtunud** ('This has happened before').",
    "To ask about experiences, use **kunagi** ('ever') in a question: **Kas olete kunagi maratonil jooksnud?** ('Have you ever run in a marathon?'). With a negative the same word means 'never': **Tom pole seda kohta kunagi näinud** ('Tom has never seen this place').",
    "Put olema in the past and you get 'had done': **Kui sa tagasi tulid, olin ma juba lahkunud** ('When you returned, I had already left')."
   ],
   "ex": [
    [
     "Olen juba piisavalt kuulnud.",
     "I've already heard enough."
    ],
    [
     "Tom on otsustanud minna.",
     "Tom has decided to go."
    ],
    [
     "Kuu pole veel tõusnud.",
     "The moon hasn't risen yet."
    ],
    [
     "Seda on varem juhtunud.",
     "This has happened before."
    ],
    [
     "Kas oled kunagi mõnda prantsusekeelset luuletust lugenud?",
     "Have you ever read any French poems?"
    ],
    [
     "Kui sa tagasi tulid, olin ma juba lahkunud.",
     "When you returned, I had already left."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: Tom hasn't arrived yet.",
     [
      "Tom pole veel tulnud.",
      "Tom ei ole veel tulnud."
     ]
    ],
    [
     "Say in Estonian: Has Tom arrived yet?",
     [
      "Kas Tom on juba tulnud?"
     ]
    ],
    [
     "Say in Estonian: This has happened before.",
     [
      "Seda on varem juhtunud."
     ]
    ],
    [
     "Say in Estonian: Tom has decided to go.",
     [
      "Tom on otsustanud minna."
     ]
    ],
    [
     "Say in Estonian, using the polite 'you': Have you ever run in a marathon?",
     [
      "Kas olete kunagi maratonil jooksnud?"
     ]
    ],
    [
     "Say in Estonian: Tom has never seen this place.",
     [
      "Tom pole seda kohta kunagi näinud."
     ]
    ]
   ],
   "mistake": [
    "Tom pole veel tuli.",
    "Tom pole veel tulnud.",
    "After pole the verb takes the -nud form, never a simple past form."
   ]
  },
  "dialogue": {
   "title": "Kas oled kunagi …?",
   "lines": [
    [
     "A",
     "Kas oled kunagi maratonil jooksnud?",
     "Have you ever run in a marathon?"
    ],
    [
     "B",
     "Ei, mitte kunagi. Aga Tom on otsustanud joosta.",
     "No, never. But Tom has decided to run."
    ],
    [
     "A",
     "Tõesti? Kas ta on juba alustanud?",
     "Really? Has he already started?"
    ],
    [
     "B",
     "Ei, ta pole veel alustanud.",
     "No, he hasn't started yet."
    ],
    [
     "A",
     "Olen püüdnud temaga ühendust saada, aga ta ei vasta.",
     "I've tried to contact him, but he doesn't answer."
    ],
    [
     "B",
     "Seda on varem juhtunud. Ma helistan talle homme.",
     "This has happened before. I'll call him tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Who has decided to run a marathon?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Has Tom started yet?",
     "a": [
      "No",
      "Not yet",
      "No, he hasn't"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your experiences: something you have already done, something you have never done, and something you have not had the chance to do yet.",
   "sub": "Perfect forms with olen and pole plus -nud, the adverbs juba, kunagi and veel, and one question with Kas oled kunagi …?",
   "use": [
    "otsustama",
    "võimalus"
   ],
   "model": [
    "Olen juba piisavalt kuulnud, et maraton on raske. Ma pole kunagi maratonil jooksnud, aga olen otsustanud proovida. Mul pole veel olnud võimalust seda teha. Kas sina oled kunagi maratonil jooksnud?",
    "The model mixes positive and negative perfect forms with juba, kunagi and veel and ends with a question about the reader's experience."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kui homme sajab: real conditions",
  "goal": "You can state real conditions with kui and the present tense and order the two clauses correctly.",
  "can": [
   "Make real conditions with kui and the present: Kui homme sajab, siis ma ei lähe",
   "Start the main clause with siis or with the verb: Kui me selle ostame, ei jää meil …",
   "Put the kui clause second: Maga natuke, kui sa suudad"
  ],
  "words": [
   [
    "piknik",
    "picnic",
    "n"
   ],
   [
    "suutma",
    "to be able to, manage",
    "v"
   ],
   [
    "alles",
    "left, remaining",
    "adv"
   ],
   [
    "üldse",
    "at all",
    "adv"
   ],
   [
    "veetma",
    "to spend (time)",
    "v"
   ],
   [
    "öö",
    "night",
    "n"
   ],
   [
    "laenama",
    "to lend",
    "v"
   ],
   [
    "karjuma",
    "to shout",
    "v"
   ],
   [
    "hakkama",
    "to begin (to)",
    "v"
   ],
   [
    "halb",
    "bad",
    "adj"
   ],
   [
    "okei",
    "okay",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Real conditions with kui … siis",
   "summary": "Kui with the present tense states a real condition: Kui homme sajab, siis ma ei lähe (If it rains tomorrow, I will not be going).",
   "body": [
    "For a condition that can really come true, Estonian uses **kui** with the ordinary present tense in both halves: **Kui homme sajab, siis ma ei lähe** ('If it rains tomorrow, I will not be going'). The -ks- conditional you already know is for unreal situations instead: **Kui oleksin rikas, siis ostaksin selle** ('If I were rich, I'd buy it').",
    "The main clause often starts with **siis** ('then'): **Kui vihma sajab, siis me piknikku ei pea** ('If it rains, we won't have a picnic'); **Kui keegi helistab, siis mind pole** ('If anyone calls, I'm not here').",
    "Without siis, the verb of the main clause comes right after the kui clause: **Kui ma ei saa enam kirjutada, ei taha ma enam elada** ('If I can't write anymore, I don't want to live anymore'); **Kui me selle ostame, ei jää meil üldse raha alles** ('If we buy this, we won't have any money left').",
    "The kui clause can also come second, after a comma: **Maga natuke, kui sa suudad** ('Get some sleep if you can'); **Kas on okei, kui veedan öö sõbra juures?** ('Is it okay if I spend the night over at a friend's house?'). Because **kui** also means 'when', context decides: **Nad karjuvad alati, kui on vihased** ('They always shout when they're angry')."
   ],
   "ex": [
    [
     "Kui homme sajab, siis ma ei lähe.",
     "If it rains tomorrow, I will not be going."
    ],
    [
     "Kui vihma sajab, siis me piknikku ei pea.",
     "If it rains, we won't have a picnic."
    ],
    [
     "Kui keegi helistab, siis mind pole.",
     "If anyone calls, I'm not here."
    ],
    [
     "Kui me selle ostame, ei jää meil üldse raha alles.",
     "If we buy this, we won't have any money left."
    ],
    [
     "Maga natuke, kui sa suudad.",
     "Get some sleep if you can."
    ],
    [
     "Kas on okei, kui veedan öö sõbra juures?",
     "Is it okay if I spend the night over at a friend's house?"
    ]
   ],
   "drills": [
    [
     "Say in Estonian: If it rains tomorrow, I will not be going.",
     [
      "Kui homme sajab, siis ma ei lähe."
     ]
    ],
    [
     "Say in Estonian: If anyone calls, I'm not here.",
     [
      "Kui keegi helistab, siis mind pole."
     ]
    ],
    [
     "Say in Estonian: Get some sleep if you can.",
     [
      "Maga natuke, kui sa suudad."
     ]
    ],
    [
     "Say in Estonian: If you don't tell her, I will.",
     [
      "Kui sina talle ei ütle, siis teen seda mina."
     ]
    ],
    [
     "Say in Estonian: If we buy this, we won't have any money left.",
     [
      "Kui me selle ostame, ei jää meil üldse raha alles."
     ]
    ],
    [
     "Say in Estonian: They always shout when they're angry.",
     [
      "Nad karjuvad alati, kui on vihased."
     ]
    ]
   ],
   "mistake": [
    "Kui homme sajaks, siis ma ei lähe.",
    "Kui homme sajab, siis ma ei lähe.",
    "A real condition uses the plain present after kui; the -ks- form is for unreal situations."
   ]
  },
  "dialogue": {
   "title": "Piknik",
   "lines": [
    [
     "A",
     "Kas homme on piknik?",
     "Is the picnic tomorrow?"
    ],
    [
     "B",
     "Jah. Aga kui vihma sajab, siis me piknikku ei pea.",
     "Yes. But if it rains, we won't have a picnic."
    ],
    [
     "A",
     "Ja kui on ilus ilm?",
     "And if the weather is nice?"
    ],
    [
     "B",
     "Siis lähme kõik välja. Tule ka!",
     "Then we all go out. Come too!"
    ],
    [
     "A",
     "Kas on okei, kui veedan öö sõbra juures ja tulen hiljem?",
     "Is it okay if I spend the night at a friend's house and come later?"
    ],
    [
     "B",
     "Muidugi. Helista mulle, kui sa tuled.",
     "Of course. Call me when you come."
    ],
    [
     "A",
     "Hea küll. Kui ma ei saa tulla, siis kirjutan sulle sõnumi.",
     "All right. If I can't come, I'll write you a message."
    ]
   ],
   "qs": [
    {
     "q": "What happens if it rains?",
     "a": [
      "There is no picnic",
      "They won't have a picnic",
      "No picnic"
     ]
    },
    {
     "q": "What will A do if they can't come?",
     "a": [
      "Write a message",
      "Send a message"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ta ütles, et …; ta küsis, kas …: reporting",
  "goal": "You can report what someone said, asked or requested with et, kas, a question word or paluma.",
  "can": [
   "Report statements with ütlema, et: Tom ütles, et Mary pole valmis",
   "Report yes / no questions with küsima, kas: Ta küsis minult, kas ta saab telefoni kasutada",
   "Report requests with paluma: Mary palus Tomil sibulaid tükeldada"
  ],
  "words": [
   [
    "ütlema",
    "to say, tell",
    "v"
   ],
   [
    "küsima",
    "to ask",
    "v"
   ],
   [
    "paluma",
    "to ask (someone to do something)",
    "v"
   ],
   [
    "valmis",
    "ready",
    "adj"
   ],
   [
    "nõustuma",
    "to agree",
    "v"
   ],
   [
    "usaldama",
    "to trust",
    "v"
   ],
   [
    "tõlk",
    "translator, interpreter",
    "n"
   ],
   [
    "tõlge",
    "translation",
    "n"
   ],
   [
    "valmib",
    "will be ready, gets finished",
    "v"
   ],
   [
    "sibul",
    "onion",
    "n"
   ],
   [
    "tükeldada",
    "to chop (da-infinitive)",
    "v"
   ],
   [
    "nõu",
    "advice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting statements, questions and requests",
   "summary": "A reported statement follows ütlema, et: Tom ütles, et Mary pole valmis (Tom said that Mary isn't ready).",
   "body": [
    "To report what someone said, use **ütlema** with **et** ('that') after a comma: **Tom ütles, et Mary pole valmis** ('Tom said that Mary isn't ready'). The person told goes in the allative: **Ta ütles mulle, et läheb koju** ('She told me that she was going home'). In that example the subject is not repeated after et, because it is the same person.",
    "Estonian often keeps the present tense where English shifts to the past or to 'would': **Tõlk ütles, et tõlge valmib esmaspäevaks** ('The translator said the translation would be ready by Monday'), **Tom ütles, et ta võtab mu peale kell 6.00** ('Tom said that he would pick me up at 6:00').",
    "A reported yes / no question uses **kas** ('whether, if'). The person asked is in the ablative (-lt): **Ta küsis minult, kas ta saab telefoni kasutada** ('She asked me whether she could use the telephone'), **Tom küsis Marylt, kas ta oskab lugeda** ('Tom asked Mary if she knew how to read').",
    "A reported question with a question word simply keeps that word: **Kas Mary ütles, miks ta nõustus seda tegema?** ('Did Mary say why she agreed to do that?'). A reported request uses **paluma** with the person in the adessive (-l) and the -da infinitive: **Mary palus Tomil sibulaid tükeldada** ('Mary asked Tom to chop the onions')."
   ],
   "ex": [
    [
     "Tom ütles, et Mary pole valmis.",
     "Tom said that Mary isn't ready."
    ],
    [
     "Ta ütles mulle, et läheb koju.",
     "She told me that she was going home."
    ],
    [
     "Tõlk ütles, et tõlge valmib esmaspäevaks.",
     "The translator said the translation would be ready by Monday."
    ],
    [
     "Ta küsis minult, kas ta saab telefoni kasutada.",
     "She asked me whether she could use the telephone."
    ],
    [
     "Kas Mary ütles, miks ta nõustus seda tegema?",
     "Did Mary say why she agreed to do that?"
    ],
    [
     "Mary palus Tomil sibulaid tükeldada.",
     "Mary asked Tom to chop the onions."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: Tom said that Mary isn't ready.",
     [
      "Tom ütles, et Mary pole valmis.",
      "Tom ütles, et Mary ei ole valmis."
     ]
    ],
    [
     "Say in Estonian: She told me that she was going home.",
     [
      "Ta ütles mulle, et läheb koju.",
      "Ta ütles mulle, et ta läheb koju."
     ]
    ],
    [
     "Say in Estonian: Tom asked Mary if she knew how to read.",
     [
      "Tom küsis Marylt, kas ta oskab lugeda."
     ]
    ],
    [
     "Say in Estonian: Mary asked Tom to chop the onions.",
     [
      "Mary palus Tomil sibulaid tükeldada."
     ]
    ],
    [
     "Say in Estonian: Somebody told me that I shouldn't trust you.",
     [
      "Keegi ütles mulle, et ma ei peaks sind usaldama."
     ]
    ],
    [
     "Say in Estonian: Tom turned to Mary for advice.",
     [
      "Tom küsis Marylt nõu."
     ]
    ]
   ],
   "mistake": [
    "Ta küsis minult, et ta saab telefoni kasutada.",
    "Ta küsis minult, kas ta saab telefoni kasutada.",
    "A reported yes / no question is introduced by kas, not by et."
   ]
  },
  "dialogue": {
   "title": "Mida Tom ütles?",
   "lines": [
    [
     "A",
     "Kas sa rääkisid Tomiga?",
     "Did you talk to Tom?"
    ],
    [
     "B",
     "Jah. Ta ütles, et Mary pole veel valmis.",
     "Yes. He said that Mary isn't ready yet."
    ],
    [
     "A",
     "Kas ta ütles, miks?",
     "Did he say why?"
    ],
    [
     "B",
     "Ei. Ta küsis minult ainult, kas ta saab mu telefoni kasutada.",
     "No. He only asked me whether he could use my phone."
    ],
    [
     "A",
     "Ja tõlge? Millal see valmis on?",
     "And the translation? When will it be ready?"
    ],
    [
     "B",
     "Tõlk ütles, et tõlge valmib esmaspäevaks.",
     "The translator said the translation would be ready by Monday."
    ],
    [
     "A",
     "Hea. Palu Tomil mulle homme helistada.",
     "Good. Ask Tom to call me tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say about Mary?",
     "a": [
      "She isn't ready yet",
      "That she isn't ready"
     ]
    },
    {
     "q": "When will the translation be ready?",
     "a": [
      "By Monday",
      "Monday"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tõttu, tänu, mistõttu: cause and effect",
  "goal": "You can link causes and results with tõttu, tänu, mistõttu, sellepärast, sest and kuna.",
  "can": [
   "Give a cause with a genitive noun and tõttu: õnnetuse tõttu",
   "Credit a good cause with tänu sellele",
   "Link a result to a whole clause with mistõttu and point back with sellepärast"
  ],
  "words": [
   [
    "tõttu",
    "because of, due to (after the genitive)",
    "prep"
   ],
   [
    "tänu sellele",
    "thanks to this",
    "phrase"
   ],
   [
    "mistõttu",
    "which is why, so",
    "conj"
   ],
   [
    "sellepärast",
    "that's why",
    "adv"
   ],
   [
    "õnnetus",
    "accident",
    "n"
   ],
   [
    "blokeeritud",
    "blocked",
    "adj"
   ],
   [
    "riigipüha",
    "public holiday",
    "n"
   ],
   [
    "suletud",
    "closed",
    "adj"
   ],
   [
    "lisatasu",
    "surcharge",
    "n"
   ],
   [
    "asjaolu",
    "circumstance",
    "n"
   ],
   [
    "vallandasime",
    "we fired, we dismissed",
    "v"
   ],
   [
    "soovitav",
    "advisable",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: tõttu, tänu, mistõttu",
   "summary": "A genitive noun with tõttu gives the cause: Tee on õnnetuse tõttu blokeeritud (The road is blocked because of an accident).",
   "body": [
    "To name a cause with a noun, put the noun in the genitive and add the postposition **tõttu**: **Tee on õnnetuse tõttu blokeeritud** ('The road is blocked because of an accident'), **Nikkei Tokyos oli riigipüha tõttu suletud** ('The Nikkei in Tokyo was closed for a public holiday'). Longer genitive phrases work the same way: **suure lume tõttu** ('because of the heavy snow'), **ettenägematute asjaolude tõttu** ('due to unforeseen circumstances').",
    "When the cause brings something good, **tänu** with the allative is used: **Tänu sellele on meil olemas rong, auto ja palju muid transpordiseadmeid** ('It has brought us the train, the car, and many other transportation devices', literally 'thanks to this we have …').",
    "**Mistõttu** ('which is why') joins a result to the whole previous clause after a comma: **Rohkem kui 2 reisija korral tuleb maksta lisatasu, mistõttu võib see valik olla vajalikust kallim** ('There is a surcharge for more than 2 passengers, so this option might be more expensive than necessary'). Notice that the verb **võib** comes straight after mistõttu.",
    "**Sellepärast** ('that's why') points back to a cause already mentioned and can open a new sentence: **Sellepärast me Tomi vallandasime** ('That's why we fired Tom'). When the cause is a full clause, use **sest** ('because') after the result or **kuna** ('since') before it: **Ma kukkusin eksamil läbi, sest ma ei õppinud**; **Kuna mind ei kutsutud, siis jään koju**."
   ],
   "ex": [
    [
     "Tee on õnnetuse tõttu blokeeritud.",
     "The road is blocked because of an accident."
    ],
    [
     "Nikkei Tokyos oli riigipüha tõttu suletud.",
     "The Nikkei in Tokyo was closed for a public holiday."
    ],
    [
     "Tõenäoliselt jätavad nad homme suure lume tõttu kooli ära.",
     "They're likely to cancel school tomorrow because of the heavy snow."
    ],
    [
     "Rohkem kui 2 reisija korral tuleb maksta lisatasu, mistõttu võib see valik olla vajalikust kallim.",
     "There is a surcharge for having more than 2 passengers, so this option might be more expensive than necessary."
    ],
    [
     "Sellepärast me Tomi vallandasime.",
     "That's why we fired Tom."
    ],
    [
     "Kuna mind ei kutsutud, siis jään koju.",
     "Since I wasn't invited, I'll stay home."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: The road is blocked because of an accident.",
     [
      "Tee on õnnetuse tõttu blokeeritud."
     ]
    ],
    [
     "Say in Estonian: That's why we fired Tom.",
     [
      "Sellepärast me Tomi vallandasime."
     ]
    ],
    [
     "Say in Estonian: I failed the exam because I didn't study.",
     [
      "Ma kukkusin eksamil läbi, sest ma ei õppinud."
     ]
    ],
    [
     "Say in Estonian: Since I wasn't invited, I'll stay home.",
     [
      "Kuna mind ei kutsutud, siis jään koju."
     ]
    ],
    [
     "Say in Estonian: The Nikkei in Tokyo was closed for a public holiday.",
     [
      "Nikkei Tokyos oli riigipüha tõttu suletud."
     ]
    ]
   ],
   "mistake": [
    "Tee on õnnetusest tõttu blokeeritud.",
    "Tee on õnnetuse tõttu blokeeritud.",
    "tõttu follows the genitive (õnnetuse), not the elative."
   ]
  },
  "dialogue": {
   "title": "Miks sa nii hilja tulid?",
   "lines": [
    [
     "A",
     "Miks sa nii hilja tulid?",
     "Why did you come so late?"
    ],
    [
     "B",
     "Tee oli õnnetuse tõttu blokeeritud.",
     "The road was blocked because of an accident."
    ],
    [
     "A",
     "Ja buss?",
     "And the bus?"
    ],
    [
     "B",
     "Bussid on tihti täis, mistõttu läksin jala.",
     "The buses are often full, which is why I walked."
    ],
    [
     "A",
     "Homme on kool suure lume tõttu suletud.",
     "Tomorrow the school is closed because of the heavy snow."
    ],
    [
     "B",
     "Tänu sellele saan kodus olla.",
     "Thanks to that I can stay at home."
    ],
    [
     "A",
     "Sellepärast sa nii õnnelik oled!",
     "That's why you're so happy!"
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "The road was blocked because of an accident",
      "Because of an accident",
      "An accident blocked the road"
     ]
    },
    {
     "q": "Why is the school closed tomorrow?",
     "a": [
      "Because of the heavy snow",
      "Heavy snow",
      "Snow"
     ]
    }
   ]
  },
  "text": {
   "title": "Bussiga reisimine",
   "kind": "Article",
   "paras": [
    [
     "Kuna linnaosadevahelised bussid on tihti täis, on soovitav osta pilet paar päeva varem valmis. Rohkem kui 2 reisija korral tuleb maksta lisatasu, mistõttu võib see valik olla vajalikust kallim.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance. There is a surcharge for having more than 2 passengers, so this option might be more expensive than necessary."
    ],
    [
     "Talvel võib tee suure lume tõttu olla suletud, mistõttu võivad bussid hiljaks jääda. Õnnetuse tõttu võib tee olla blokeeritud ka suvel.",
     "In winter the road may be closed because of heavy snow, which is why the buses may be late. The road can also be blocked by an accident in summer."
    ],
    [
     "Rongid sõidavad ka talvel õigel ajal. Tänu sellele on rong talvel sageli parem valik.",
     "Trains run on time in winter too. Thanks to this, the train is often the better choice in winter."
    ]
   ],
   "qs": [
    {
     "q": "Why is it advisable to buy a bus ticket a few days in advance?",
     "a": [
      "The buses are often full",
      "Because buses are often full"
     ]
    },
    {
     "q": "What can happen to the road in winter?",
     "a": [
      "It can be closed because of heavy snow",
      "It can be closed",
      "Snow can close it"
     ]
    },
    {
     "q": "Why is the train often the better choice in winter?",
     "a": [
      "Trains run on time in winter too",
      "Because trains run on time"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Oleksin pidanud: regrets and the unreal past",
  "goal": "You can express regret, unreal past conditions and wishes with the past conditional.",
  "can": [
   "Express regret with oleksin pidanud and poleks pidanud plus the -ma infinitive",
   "Make unreal past conditions: Kui Tom poleks sind päästnud, oleksid sa surnud",
   "Wish for something with soovin, et … oleks"
  ],
  "words": [
   [
    "päästma",
    "to save, rescue",
    "v"
   ],
   [
    "hukkuma",
    "to be killed, perish",
    "v"
   ],
   [
    "ebaviisakas",
    "rude",
    "adj"
   ],
   [
    "tohtima",
    "to be allowed",
    "v"
   ],
   [
    "planeerida",
    "to plan (da-infinitive)",
    "v"
   ],
   [
    "tänulik",
    "grateful",
    "adj"
   ],
   [
    "kiirustada",
    "to hurry (da-infinitive)",
    "v"
   ],
   [
    "tarvis",
    "needed, necessary",
    "adv"
   ],
   [
    "praegu",
    "now, at the moment",
    "adv"
   ],
   [
    "kõrval",
    "beside, by (after the genitive)",
    "prep"
   ],
   [
    "pidu",
    "party",
    "n"
   ],
   [
    "arvama",
    "to think, guess",
    "v"
   ]
  ],
  "grammar": {
   "title": "The past conditional: oleksin pidanud, kui … poleks",
   "summary": "oleks with the -nud form talks about an unreal past: Ma oleksin pidanud sulle varem rääkima (I should have told you before).",
   "body": [
    "The past conditional is the -ks- form of **olema** plus the **-nud** form of the verb: **oleksin pidanud** ('I should have'), **oleks meeldinud** ('would have liked'). It describes things that did not happen: **Sulle oleks Boston meeldinud** ('You would've loved Boston').",
    "Regret is expressed with **pidama** in this form plus the -ma infinitive: **Ma oleksin pidanud sulle varem rääkima** ('I should have told you before'), **Ma oleksin pidanud Tomiga koos olema** ('I should've been with Tom'). The negative uses **poleks**: **Sa poleks pidanud Tomi kirja lugema** ('You shouldn't have read Tom's letter'), **Ma poleks pidanud nii ebaviisakas olema** ('I shouldn't have been so rude').",
    "An unreal past condition uses the past conditional in both halves: **Kui Tom poleks sind päästnud, oleksid sa surnud** ('You'd be dead if Tom hadn't saved you'). The result can also be about the present: **Kui mu isa poleks sõjas hukkunud, oleks ta praegu üle kuuekümne aasta vana** ('If my father had not been killed in the war, he would be over sixty years old now').",
    "Wishes about things that are not so use **soovin, et** with the conditional: **Soovin, et täna oleks ilus ilm** ('I wish it were fine today'), **Ma soovin, et sa oleksid minuga** ('I wish you were with me'). Polite requests use the same mood: **Oleksin tänulik, kui aitaksite mul seda teha** ('I'd appreciate it if you'd help me do this')."
   ],
   "ex": [
    [
     "Ma oleksin pidanud sulle varem rääkima.",
     "I should have told you before."
    ],
    [
     "Sa poleks pidanud Tomi kirja lugema.",
     "You shouldn't have read Tom's letter."
    ],
    [
     "Kui Tom poleks sind päästnud, oleksid sa surnud.",
     "You'd be dead if Tom hadn't saved you."
    ],
    [
     "Sulle oleks Boston meeldinud.",
     "You would've loved Boston."
    ],
    [
     "Ma soovin, et sa oleksid minuga.",
     "I wish you were with me."
    ],
    [
     "Oleksin tänulik, kui aitaksite mul seda teha.",
     "I'd appreciate it if you'd help me do this."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: I should've been with Tom.",
     [
      "Ma oleksin pidanud Tomiga koos olema."
     ]
    ],
    [
     "Say in Estonian: I shouldn't have been so rude.",
     [
      "Ma poleks pidanud nii ebaviisakas olema."
     ]
    ],
    [
     "Say in Estonian: I would never have guessed that.",
     [
      "Ma poleks seda kunagi arvanud."
     ]
    ],
    [
     "Say in Estonian: Tom shouldn't have been here today.",
     [
      "Tom poleks tohtinud täna siin olla."
     ]
    ],
    [
     "Say in Estonian: You didn't need to hurry.",
     [
      "Sul poleks olnud tarvis kiirustada."
     ]
    ],
    [
     "Say in Estonian: I couldn't have planned this.",
     [
      "Ma poleks osanud seda ette planeerida."
     ]
    ]
   ],
   "mistake": [
    "Ma oleksin pidanud sulle varem rääkida.",
    "Ma oleksin pidanud sulle varem rääkima.",
    "pidama takes the -ma infinitive, so the verb after oleksin pidanud ends in -ma."
   ]
  },
  "dialogue": {
   "title": "Oleksin pidanud tulema",
   "lines": [
    [
     "A",
     "Kus sa eile olid? Sulle oleks pidu meeldinud.",
     "Where were you yesterday? You would have liked the party."
    ],
    [
     "B",
     "Ma tean. Ma oleksin pidanud tulema.",
     "I know. I should have come."
    ],
    [
     "A",
     "Miks sa ei tulnud?",
     "Why didn't you come?"
    ],
    [
     "B",
     "Mul oli palju tööd. Kui mul oleks rohkem aega olnud, oleksin tulnud.",
     "I had a lot of work. If I'd had more time, I would have come."
    ],
    [
     "A",
     "Tom küsis sinu kohta.",
     "Tom asked about you."
    ],
    [
     "B",
     "Ma oleksin pidanud talle varem helistama. Ma helistan talle kohe.",
     "I should have called him earlier. I'll call him right now."
    ],
    [
     "A",
     "Hea mõte. Ma soovin, et sa oleksid seal olnud.",
     "Good idea. I wish you had been there."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B go to the party?",
     "a": [
      "B had a lot of work",
      "Too much work",
      "Work"
     ]
    },
    {
     "q": "What will B do now?",
     "a": [
      "Call Tom",
      "Phone Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short reflection on a decision you regret: say what you should or shouldn't have done, what would have happened otherwise, and what you wish now.",
   "sub": "oleksin pidanud or poleks pidanud with the -ma infinitive, one kui … poleks condition, and a wish with soovin, et … oleks.",
   "use": [
    "ebaviisakas"
   ],
   "model": [
    "Eile olin oma sõbra vastu ebaviisakas. Ma poleks pidanud nii ebaviisakas olema. Ma oleksin pidanud talle varem helistama. Kui ma poleks nii palju kiirustanud, oleksin ma teda kuulanud. Ma soovin, et ma oleksin rohkem aega võtnud.",
    "The model moves from what happened to regret (poleks pidanud, oleksin pidanud), an unreal past condition with kui … poleks, and a closing wish."
   ]
  }
 }
]);
