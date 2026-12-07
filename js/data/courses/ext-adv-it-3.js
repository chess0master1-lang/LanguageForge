import { advBlock } from './_adv.js';

// Italian B1–C2 depth block: 11 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IT_3 = advBlock('it', 39, [
 {
  "level": "A1",
  "title": "La famiglia: family and people",
  "goal": "Name the people in your family, introduce them with Questa è mia sorella, and ask and give ages with Quanti anni ha…?",
  "can": [
   "Name family members: padre, madre, fratello, sorella, figlio, figlia, nonno, nonna, zio, zia",
   "Introduce someone with Questa è mia sorella or È mio fratello, Tom",
   "Ask and give ages with Quanti anni ha tuo zio? and Mia sorella ha tre anni"
  ],
  "words": [
   [
    "padre",
    "father",
    "n"
   ],
   [
    "madre",
    "mother",
    "n"
   ],
   [
    "fratello",
    "brother",
    "n"
   ],
   [
    "sorella",
    "sister",
    "n"
   ],
   [
    "figlio",
    "son",
    "n"
   ],
   [
    "figlia",
    "daughter",
    "n"
   ],
   [
    "nonno",
    "grandfather",
    "n"
   ],
   [
    "nonna",
    "grandmother",
    "n"
   ],
   [
    "zio",
    "uncle",
    "n"
   ],
   [
    "zia",
    "aunt",
    "n"
   ],
   [
    "cugina",
    "cousin (female)",
    "n"
   ],
   [
    "genitori",
    "parents",
    "n"
   ],
   [
    "famiglia",
    "family",
    "n"
   ],
   [
    "moglie",
    "wife",
    "n"
   ]
  ],
  "grammar": {
   "title": "Family nouns: -o / -a pairs and age with avere",
   "summary": "Family words come in pairs, fratello / sorella, and age uses avere: Mia sorella ha tre anni (My sister is three years old).",
   "body": [
    "Most family nouns come in a masculine / feminine pair, and the ending tells you which: **fratello** (brother) / **sorella** (sister), **figlio** (son) / **figlia** (daughter), **nonno** / **nonna**, **zio** / **zia**, **cugino** / **cugina**. Padre and madre are a pair in meaning only. The attested sentences show the pattern: Mio fratello ha una chiave (My brother has a key) and Questa è mia sorella (This is my sister).",
    "The article follows the gender of the noun, as everywhere in Italian: il figlio, la figlia, i genitori. With a possessive and a singular family member the article is dropped (mia sorella, mio fratello), as the course has shown; in the plural it comes back: Queste sono le mie figlie (These are my daughters), Chi sono i miei genitori? (Who are my parents?).",
    "To introduce a person, use **Questa è** / **Questo è** or **È** + the family word: Questa è mia sorella (This is my sister), È mio fratello, Tom (That's my brother, Tom), Questa è la mia famiglia (This is my family). The demonstrative stands before the noun, as WALS records for Italian (Demonstrative-Noun).",
    "Age is said with **avere**, not with essere: Mia sorella ha tre anni (My sister is three years old), Ha otto anni (He is eight). To ask, use **Quanti anni ha…?**: Quanti anni ha tuo zio? (How old is your uncle?), Quanti anni ha tuo nonno? (How old is your grandfather?).",
    "Where people live and what they do use the same simple patterns: Mia zia e mio zio vivono a Londra (My aunt and uncle live in London), La mia famiglia abita a Boston (My family lives in Boston), Mio padre è medico (My father is a doctor), Mia sorella è sposata (My sister is married)."
   ],
   "ex": [
    [
     "Questa è mia sorella.",
     "This is my sister."
    ],
    [
     "Mio fratello ha una chiave.",
     "My brother has a key."
    ],
    [
     "Mia sorella ha tre anni.",
     "My sister is three years old."
    ],
    [
     "Quanti anni ha tuo zio?",
     "How old is your uncle?"
    ],
    [
     "Mia zia e mio zio vivono a Londra.",
     "My aunt and uncle live in London."
    ],
    [
     "Queste sono le mie figlie.",
     "These are my daughters."
    ]
   ],
   "drills": [
    [
     "Say in Italian: This is my sister.",
     [
      "Questa è mia sorella."
     ]
    ],
    [
     "Ask a friend: How old is your grandfather?",
     [
      "Quanti anni ha tuo nonno?"
     ]
    ],
    [
     "Say in Italian: My sister is three years old.",
     [
      "Mia sorella ha tre anni."
     ]
    ],
    [
     "Say in Italian: My father is a doctor.",
     [
      "Mio padre è medico.",
      "Mio padre è un dottore."
     ]
    ],
    [
     "Say in Italian: My aunt and uncle live in London.",
     [
      "Mia zia e mio zio vivono a Londra."
     ]
    ],
    [
     "Say in Italian: That's my brother, Tom.",
     [
      "È mio fratello, Tom."
     ]
    ]
   ],
   "mistake": [
    "Mia sorella è tre anni.",
    "Mia sorella ha tre anni.",
    "Italian gives age with avere (to have), never with essere: Mia sorella ha tre anni."
   ]
  },
  "dialogue": {
   "title": "Una foto di famiglia",
   "lines": [
    [
     "A",
     "Questa è la mia famiglia.",
     "This is my family."
    ],
    [
     "B",
     "Chi è quello con i baffi?",
     "Who's that with the moustache?"
    ],
    [
     "A",
     "È mio fratello, Tom.",
     "That's my brother, Tom."
    ],
    [
     "B",
     "Quanti anni ha?",
     "How old is he?"
    ],
    [
     "A",
     "Ha diciassette anni.",
     "He's seventeen."
    ],
    [
     "B",
     "E lei chi è?",
     "And who is she?"
    ],
    [
     "A",
     "Questa è mia sorella.",
     "This is my sister."
    ],
    [
     "B",
     "Quante sorelle hai?",
     "How many sisters do you have?"
    ],
    [
     "A",
     "Ho un'altra sorella.",
     "I have another sister."
    ]
   ],
   "qs": [
    {
     "q": "Who is the man with the moustache?",
     "a": [
      "the speaker's brother",
      "her brother Tom",
      "his brother",
      "Tom, the brother"
     ]
    },
    {
     "q": "How old is the brother?",
     "a": [
      "seventeen",
      "17"
     ]
    },
    {
     "q": "How many sisters does the speaker have?",
     "a": [
      "two",
      "2"
     ]
    }
   ]
  },
  "text": {
   "title": "La mia famiglia",
   "kind": "Story",
   "paras": [
    [
     "Mi chiamo Emily. Questa è la mia famiglia. La mia famiglia abita a Boston.",
     "My name is Emily. This is my family. My family lives in Boston."
    ],
    [
     "Mio padre è medico. Mia madre cucina bene. Mio fratello è più vecchio di me.",
     "My father is a doctor. My mother cooks well. My brother is older than me."
    ],
    [
     "Mia sorella è sposata. Mia zia e mio zio vivono a Londra. Mi prendo cura di mio nonno.",
     "My sister is married. My aunt and uncle live in London. I look after my grandfather."
    ]
   ],
   "qs": [
    {
     "q": "Where does the family live?",
     "a": [
      "in Boston",
      "Boston"
     ]
    },
    {
     "q": "What is the father's job?",
     "a": [
      "doctor",
      "a doctor",
      "he is a doctor"
     ]
    },
    {
     "q": "Where do the aunt and uncle live?",
     "a": [
      "in London",
      "London"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of your family for a new classmate (5 or 6 short sentences): who is in it, how old two of them are, and where they live.",
   "sub": "Names at least four family members with the right -o / -a form, gives two ages with avere (ha … anni), and says where someone lives.",
   "use": [
    "sorella",
    "genitori",
    "nonna"
   ],
   "model": [
    "Questa è la mia famiglia. I miei genitori vivono a Boston. Mio padre è medico e mia madre è insegnante. Ho un fratello e una sorella. Mia sorella ha tredici anni. Mia nonna ha ottantaquattro anni e vive con i miei genitori.",
    "Introduces the family with Questa è, keeps mio / mia matched to each noun, and gives ages with avere, not essere."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Perché non andiamo insieme? Invitations and arrangements",
  "goal": "Invite a friend, accept or decline politely, and fix a time to meet.",
  "can": [
   "Suggest with Perché non … ? and Che ne dici di … ?",
   "Accept with D'accordo or Volentieri and decline with Mi dispiace, ma …",
   "Fix the time with Ci vediamo alle 7 and ask Sei libero domani?"
  ],
  "words": [
   [
    "stasera",
    "tonight, this evening",
    "adv"
   ],
   [
    "insieme",
    "together",
    "adv"
   ],
   [
    "festa",
    "party",
    "n"
   ],
   [
    "libero",
    "free, available",
    "adj"
   ],
   [
    "impegno",
    "engagement, prior commitment",
    "n"
   ],
   [
    "piani",
    "plans",
    "n"
   ],
   [
    "volentieri",
    "gladly, with pleasure",
    "adv"
   ],
   [
    "d'accordo",
    "all right, agreed",
    "phrase"
   ],
   [
    "mi dispiace",
    "I'm sorry",
    "phrase"
   ],
   [
    "che ne dici di",
    "how about",
    "phrase"
   ],
   [
    "ti va di",
    "do you feel like",
    "phrase"
   ],
   [
    "passeggiata",
    "walk, stroll",
    "n"
   ],
   [
    "invitare",
    "to invite",
    "v"
   ],
   [
    "verso le",
    "at around (a time)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Invitations: perché non…?, che ne dici di…?, ti va di…?",
   "summary": "Perché non ceniamo insieme? (Why don't we have dinner together?) turns a noi-form verb into an invitation.",
   "body": [
    "The simplest invitation is a question with **Perché non** + the noi form of the verb: Perché non andiamo insieme? (Why don't we go together?), Perché non ceniamo insieme? (Why don't we have dinner together?), Perché non ordiniamo la pizza? (Why don't we order the pizza?). Italian needs no special question order: only the intonation and the question mark make it a question, as WALS records.",
    "**Che ne dici di** + a noun or an infinitive asks \"how about…?\": Che ne dici di lunedì? (How about Monday?), Che ne dici di giocare a golf domani? (How about playing golf tomorrow?). **Ti va di** + infinitive asks whether someone feels like it: Ti va di mangiare? (Do you feel like eating?); the negative answer keeps the same verb: Non mi va di ridere (I don't feel like laughing).",
    "Before inviting, check whether the person is free: Sei libero domani? (Are you free tomorrow?), Cosa fai stasera? (What are you doing tonight?). To a person you address as Lei: Cosa farà stasera? (What are you going to do tonight?), È libero questa sera? (Is he free this evening?).",
    "Accept with **D'accordo**, **Volentieri** or È una buona idea!: D'accordo, ci incontreremo alle cinque (All right, we'll meet at five). Decline with **Mi dispiace, ma** + the reason: Mi dispiace, ma ho altri piani (I'm sorry, but I already have other plans), Mi dispiace, ma ho già un impegno (I'm sorry, but I have a prior engagement).",
    "To fix the time, use **Ci vediamo alle** + hour: Ci vediamo alle 7 (See you at 7); **verso le** + hour means \"at around\": Mi alzai verso le sei (I got up at about six). To keep in touch: Chiamami quando sei pronto (Call me when you're ready), Chiamami quando vuoi (Call me whenever you want)."
   ],
   "ex": [
    [
     "Perché non ceniamo insieme?",
     "Why don't we have dinner together?"
    ],
    [
     "Che ne dici di lunedì?",
     "How about Monday?"
    ],
    [
     "Ti va di mangiare?",
     "Do you feel like eating?"
    ],
    [
     "Sei libero domani?",
     "Are you free tomorrow?"
    ],
    [
     "Mi dispiace, ma ho altri piani.",
     "I'm sorry, but I already have other plans."
    ],
    [
     "D'accordo, ci incontreremo alle cinque.",
     "All right, we'll meet at five."
    ]
   ],
   "drills": [
    [
     "Suggest to a friend: Why don't we go together?",
     [
      "Perché non andiamo insieme?"
     ]
    ],
    [
     "Ask a friend: How about Monday?",
     [
      "Che ne dici di lunedì?"
     ]
    ],
    [
     "Ask a friend whether they feel like eating.",
     [
      "Ti va di mangiare?"
     ]
    ],
    [
     "Ask a friend: Are you free tomorrow?",
     [
      "Sei libero domani?"
     ]
    ],
    [
     "Decline politely: I'm sorry, but I have a prior engagement.",
     [
      "Mi dispiace, ma ho già un impegno."
     ]
    ],
    [
     "Say: See you at 7.",
     [
      "Ci vediamo alle 7."
     ]
    ]
   ],
   "mistake": [
    "Ti va mangiare?",
    "Ti va di mangiare?",
    "Ti va takes di before the infinitive: Ti va di mangiare?"
   ]
  },
  "dialogue": {
   "title": "Un invito per stasera",
   "lines": [
    [
     "A",
     "Cosa fai stasera?",
     "What are you doing tonight?"
    ],
    [
     "B",
     "Non lo so. Perché?",
     "I don't know. Why?"
    ],
    [
     "A",
     "Perché non ceniamo insieme?",
     "Why don't we have dinner together?"
    ],
    [
     "B",
     "È una buona idea!",
     "That's a good idea!"
    ],
    [
     "A",
     "Perché non ordiniamo la pizza?",
     "Why don't we order the pizza?"
    ],
    [
     "B",
     "D'accordo. A che ora?",
     "All right. At what time?"
    ],
    [
     "A",
     "Ci vediamo alle 7.",
     "See you at 7."
    ],
    [
     "B",
     "Perfetto!",
     "Perfect!"
    ]
   ],
   "qs": [
    {
     "q": "What does A suggest?",
     "a": [
      "having dinner together",
      "dinner together",
      "to have dinner together and order pizza"
     ]
    },
    {
     "q": "At what time do they meet?",
     "a": [
      "at 7",
      "seven",
      "7"
     ]
    }
   ]
  },
  "text": {
   "title": "Due messaggi",
   "kind": "Letter",
   "paras": [
    [
     "Ciao Tom! Sei libero domani? Vorresti andare a fare una passeggiata con me?",
     "Hi Tom! Are you free tomorrow? Would you like to go for a walk with me?"
    ],
    [
     "Dopo possiamo mangiare qualcosa insieme. Che ne dici di una pizza? Chiamami quando vuoi.",
     "Afterwards we can eat something together. How about a pizza? Call me whenever you want."
    ],
    [
     "Mi dispiace, ma domani ho già un impegno. Che ne dici di domenica? Ci vediamo alle 7.",
     "I'm sorry, but tomorrow I already have an engagement. How about Sunday? See you at 7."
    ]
   ],
   "qs": [
    {
     "q": "What does the first message propose?",
     "a": [
      "a walk",
      "going for a walk",
      "to go for a walk and eat something"
     ]
    },
    {
     "q": "Why does Tom say no to tomorrow?",
     "a": [
      "he already has an engagement",
      "he has a prior engagement",
      "he is busy"
     ]
    },
    {
     "q": "When do they finally meet?",
     "a": [
      "Sunday at 7",
      "on Sunday at seven"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message (6 to 8 sentences) inviting a friend to do something this weekend: suggest the activity, propose a day and a time, and ask whether they are free.",
   "sub": "Uses Perché non … ? or Che ne dici di … ? for the suggestion, asks Sei libero … ?, and fixes a time with Ci vediamo alle … or verso le …",
   "use": [
    "insieme",
    "libero",
    "che ne dici di"
   ],
   "model": [
    "Ciao Tom, sei libero sabato? Perché non andiamo insieme al mare? Possiamo prendere il treno delle nove. Che ne dici di una pizza dopo? Conosco un buon ristorante vicino alla spiaggia. Ci vediamo alle otto e mezza alla stazione. Se sabato non puoi, possiamo andare domenica. Chiamami quando vuoi!",
    "Checks availability first, suggests with perché non and che ne dici di, fixes a time and place with ci vediamo alle, and offers another day."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Prima, poi, alla fine: telling what happened",
  "goal": "Tell a past event step by step with prima di tutto, poi, dopo, più tardi, all'improvviso and alla fine, keeping the passato prossimo for events and the imperfetto for background.",
  "can": [
   "Order events with prima di tutto, poi, dopo, più tardi and alla fine",
   "Mark a sudden turn with all'improvviso and a background with mentre + imperfetto",
   "Answer Poi cosa è successo? with a chain of passato prossimo verbs"
  ],
  "words": [
   [
    "poi",
    "then, next",
    "adv"
   ],
   [
    "prima di tutto",
    "first of all",
    "phrase"
   ],
   [
    "dopo",
    "after, afterwards",
    "adv"
   ],
   [
    "alla fine",
    "in the end, finally",
    "phrase"
   ],
   [
    "all'improvviso",
    "suddenly",
    "phrase"
   ],
   [
    "più tardi",
    "later",
    "phrase"
   ],
   [
    "mentre",
    "while",
    "conj"
   ],
   [
    "all'inizio",
    "at first, at the beginning",
    "phrase"
   ],
   [
    "infine",
    "at last, lastly",
    "adv"
   ],
   [
    "la settimana scorsa",
    "last week",
    "phrase"
   ],
   [
    "l'anno scorso",
    "last year",
    "phrase"
   ],
   [
    "tutto il giorno",
    "all day",
    "phrase"
   ],
   [
    "finalmente",
    "finally, at last",
    "adv"
   ],
   [
    "appena",
    "just, as soon as",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Sequencing a narrative: prima, poi, dopo, alla fine",
   "summary": "Io sono tornato da scuola, poi sono uscito con i miei amici (I came back from school, then I went out with my friends) chains two events with poi.",
   "body": [
    "A story in Italian moves forward with a few small words at the start of each clause. **Prima di tutto** opens: Prima di tutto mi lavo la faccia e le mani (First I wash my face and my hands). **Poi** links the next event: Io sono tornato da scuola, poi sono uscito con i miei amici; and the listener asks for the next step with Poi cosa è successo? (Then what happened?).",
    "**Dopo** places an event after another: Me ne sono andata dopo pranzo (I left after lunch), Sono andata a vedere un film con Tom dopo il lavoro (I went to see a movie with Tom after work). On its own, dopo means \"afterwards, next\": Mary dice che non sa che cosa fare dopo (Mary says she doesn't know what to do next). **Più tardi** means \"later\": La guerra iniziò tre anni più tardi (The war began three years later).",
    "**Alla fine** and **infine** close the chain: Alla fine ha perso la pazienza (Finally, he lost his temper), Infine arrivammo al villaggio (At last, we arrived at the village). **All'inizio** looks back to the start: Tom non ci credeva all'inizio (Tom didn't believe it at first).",
    "A sudden turn is marked with **all'improvviso**: Tom ha smesso di ridere all'improvviso (Tom suddenly stopped laughing), La temperatura è calata all'improvviso (The temperature has suddenly dropped). The events stay in the passato prossimo (or the passato remoto in written narrative), as the course has taught, while the background stays in the imperfetto.",
    "**Mentre** + imperfetto gives the background during which an event happened: Vidi Tom al supermercato, mentre comprava del pane (I saw Tom at the supermarket, buying some bread); in the present it is simply \"while\": Io ascolto la musica mentre lavoro (I listen to music while I work). Time anchors such as **la settimana scorsa** and **l'anno scorso** set the scene: Ero in Cina l'anno scorso (I was in China last year), Tom era a Boston la settimana scorsa."
   ],
   "ex": [
    [
     "Io sono tornato da scuola, poi sono uscito con i miei amici.",
     "I came back from the school, then I went out with my friends."
    ],
    [
     "Poi cosa è successo?",
     "Then what happened?"
    ],
    [
     "Me ne sono andata dopo pranzo.",
     "I left after lunch."
    ],
    [
     "Alla fine ha perso la pazienza.",
     "Finally, he lost his temper."
    ],
    [
     "Tom ha smesso di ridere all'improvviso.",
     "Tom suddenly stopped laughing."
    ],
    [
     "Vidi Tom al supermercato, mentre comprava del pane.",
     "I saw Tom at the supermarket, buying some bread."
    ]
   ],
   "drills": [
    [
     "Ask: Then what happened?",
     [
      "Poi cosa è successo?"
     ]
    ],
    [
     "Say (female speaker): I left after lunch.",
     [
      "Me ne sono andata dopo pranzo."
     ]
    ],
    [
     "Say: Finally, he lost his temper.",
     [
      "Alla fine ha perso la pazienza."
     ]
    ],
    [
     "Say: Tom suddenly stopped laughing.",
     [
      "Tom ha smesso di ridere all'improvviso."
     ]
    ],
    [
     "Say: Tom didn't believe it at first.",
     [
      "Tom non ci credeva all'inizio."
     ]
    ],
    [
     "Say: I was in China last year.",
     [
      "Ero in Cina l'anno scorso.",
      "Io ero in Cina l'anno scorso."
     ]
    ]
   ],
   "mistake": [
    "Ho visto Tom al supermercato mentre ha comprato del pane.",
    "Vidi Tom al supermercato, mentre comprava del pane.",
    "After mentre the background action is in the imperfetto (comprava), not in the passato prossimo."
   ]
  },
  "dialogue": {
   "title": "Che cos'è successo?",
   "lines": [
    [
     "A",
     "Che cos'è successo?",
     "What happened?"
    ],
    [
     "B",
     "Io sono tornata da scuola, poi sono uscita con i miei amici.",
     "I came back from school, then I went out with my friends."
    ],
    [
     "A",
     "Poi cosa è successo?",
     "Then what happened?"
    ],
    [
     "B",
     "Abbiamo mangiato della pizza.",
     "We ate pizza."
    ],
    [
     "A",
     "E dopo?",
     "And then?"
    ],
    [
     "B",
     "Era tardi, quindi sono andata a casa.",
     "It was late, so I went home."
    ],
    [
     "A",
     "Hai visto Tom?",
     "Did you see Tom?"
    ],
    [
     "B",
     "Sì, l'ho visto al supermercato mentre comprava del pane.",
     "Yes, I saw him at the supermarket while he was buying bread."
    ]
   ],
   "qs": [
    {
     "q": "What did B do after school?",
     "a": [
      "she went out with her friends",
      "went out with friends"
     ]
    },
    {
     "q": "Why did she go home?",
     "a": [
      "it was late",
      "because it was late"
     ]
    },
    {
     "q": "What was Tom doing when she saw him?",
     "a": [
      "buying bread",
      "he was buying bread at the supermarket"
     ]
    }
   ]
  },
  "text": {
   "title": "Una giornata strana",
   "kind": "Story",
   "paras": [
    [
     "Ieri era domenica. Prima di tutto mi sono alzato presto. Poi sono andato a camminare al parco.",
     "Yesterday was Sunday. First of all I got up early. Then I went for a walk in the park."
    ],
    [
     "Più tardi ho visto Tom al supermercato, mentre comprava del pane. Abbiamo parlato per un po'. All'improvviso è cominciato a piovere.",
     "Later I saw Tom at the supermarket while he was buying bread. We talked for a while. Suddenly it started to rain."
    ],
    [
     "Siamo andati a casa di Tom e abbiamo mangiato della pizza. Alla fine ho perso il mio treno. Era tardi, quindi sono andato a casa a piedi.",
     "We went to Tom's house and ate pizza. In the end I missed my train. It was late, so I walked home."
    ]
   ],
   "qs": [
    {
     "q": "What did the narrator do first?",
     "a": [
      "got up early",
      "he got up early"
     ]
    },
    {
     "q": "Where did he meet Tom?",
     "a": [
      "at the supermarket",
      "supermarket"
     ]
    },
    {
     "q": "How did he get home in the end?",
     "a": [
      "on foot",
      "he walked",
      "walking"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell a friend in writing (80–150 words) what happened on a memorable day last year: at least four events in order, one sudden turn, and how the day ended.",
   "sub": "Uses prima di tutto, poi, dopo or più tardi and alla fine in order, all'improvviso for the surprise, the passato prossimo for events and the imperfetto for background.",
   "use": [
    "poi",
    "all'improvviso",
    "alla fine"
   ],
   "model": [
    "L'anno scorso ero in Australia con Tom. Ricordo bene una domenica: era una bella giornata e faceva caldo. Prima di tutto siamo andati a vedere un film. Poi abbiamo mangiato una pizza vicino al mare. Più tardi siamo andati a camminare al parco. All'improvviso è cominciato a piovere, e non avevamo l'ombrello. Abbiamo corso fino alla macchina, ma eravamo già tutti bagnati. Tom, però, rideva come un bambino. Alla fine siamo tornati a casa e abbiamo bevuto un tè caldo.",
    "Anchors the story with l'anno scorso, sets the background in the imperfetto (era, faceva, non avevamo), chains the events with poi and più tardi, marks the turn with all'improvviso and closes with alla fine."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Quindi, dato che, a causa di: cause and effect",
  "goal": "Link a cause and its effect across a sentence or two with quindi, dunque, di conseguenza, dato che, a causa di, grazie a and è per questo che.",
  "can": [
   "State a result with quindi, dunque and di conseguenza",
   "Give the cause first with dato che + clause or a causa di / grazie a + noun",
   "Point to a reason with è per questo che and la ragione per cui"
  ],
  "words": [
   [
    "quindi",
    "so, therefore",
    "conj"
   ],
   [
    "dunque",
    "therefore, so",
    "conj"
   ],
   [
    "di conseguenza",
    "consequently, as a result",
    "phrase"
   ],
   [
    "dato che",
    "since, given that",
    "conj"
   ],
   [
    "a causa di",
    "because of",
    "prep"
   ],
   [
    "grazie a",
    "thanks to",
    "prep"
   ],
   [
    "è per questo che",
    "that is why",
    "phrase"
   ],
   [
    "la ragione per cui",
    "the reason why",
    "phrase"
   ],
   [
    "causa",
    "cause",
    "n"
   ],
   [
    "motivo",
    "reason, motive",
    "n"
   ],
   [
    "risultato",
    "result",
    "n"
   ],
   [
    "effetto",
    "effect",
    "n"
   ],
   [
    "traffico",
    "traffic",
    "n"
   ],
   [
    "incidente",
    "accident",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: quindi, dato che, a causa di",
   "summary": "Era tardi, quindi sono andata a casa (It was late, so I went home): the cause comes first and quindi opens the effect.",
   "body": [
    "The most common link from cause to effect is **quindi** (so, therefore) after a comma: Era tardi, quindi sono andata a casa (It was late, so I went home), Tom non aveva niente da fare, quindi è andato a casa (Tom had nothing to do, so he went home). The cause comes first, the effect second, and quindi opens the effect clause.",
    "More formal results use **dunque** or **di conseguenza**: Penso, dunque sono (I think, therefore I am); Tom ha aiutato il suo amico che era caduto e, di conseguenza, ha rotto il ghiaccio (Tom helped his friend who had fallen, and consequently, he broke the ice). Set off by commas, such a connector can also open a new sentence: Come risultato, è stato sfrattato dal suo appartamento (As a result, he was evicted from his apartment).",
    "To state the cause first as a clause, use **dato che** + indicative: Dato che pioveva, siamo rimaste a casa (Since it was raining, we stayed at home). With a noun, **a causa di** introduces the cause of something unwelcome and **grazie a** a cause that is a favour: Sono arrivata tardi a causa del traffico (I arrived late because of the traffic jams), A causa dell'incidente, ho dovuto fare una trasfusione di sangue; Grazie a te ho imparato molto (Thanks to you I've learnt a lot). Di contracts with the article: a causa del traffico, a causa dell'incidente.",
    "To point back at a reason, use **È per questo che** or **la ragione per cui** / **il motivo per cui**: Io non ne ho idea. È per questo che sto chiedendo (I have no idea. That's why I'm asking); È la ragione per cui non sono deluso (That's why I'm not disappointed); Il motivo per cui ho avuto un brutto voto è che non ho studiato (The reason why I got a bad grade is that I did not study).",
    "Nouns name the two sides: la causa and il motivo on one side, il risultato and l'effetto on the other: Scoprii la causa della mia morte (I found out the cause of my death), Sono molto contento del risultato (I'm very pleased with the result), Che effetto fa la musica? (What effect does music have?)."
   ],
   "ex": [
    [
     "Era tardi, quindi sono andata a casa.",
     "It was late, so I went home."
    ],
    [
     "Dato che pioveva, siamo rimaste a casa.",
     "Since it was raining, we stayed at home."
    ],
    [
     "Sono arrivata tardi a causa del traffico.",
     "I arrived late because of the traffic jams."
    ],
    [
     "Grazie a te ho imparato molto.",
     "Thanks to you I've learnt a lot."
    ],
    [
     "È la ragione per cui non sono deluso.",
     "That's why I'm not disappointed."
    ],
    [
     "Tom ha aiutato il suo amico che era caduto e, di conseguenza, ha rotto il ghiaccio.",
     "Tom helped his friend who had fallen, and consequently, he broke the ice."
    ]
   ],
   "drills": [
    [
     "Say (female speaker): It was late, so I went home.",
     [
      "Era tardi, quindi sono andata a casa."
     ]
    ],
    [
     "Say (female speakers): Since it was raining, we stayed at home.",
     [
      "Dato che pioveva, siamo rimaste a casa."
     ]
    ],
    [
     "Say (female speaker): I arrived late because of the traffic.",
     [
      "Sono arrivata tardi a causa del traffico."
     ]
    ],
    [
     "Tell a friend: Thanks to you I've learnt a lot.",
     [
      "Grazie a te ho imparato molto."
     ]
    ],
    [
     "Say: That's why I'm asking.",
     [
      "È per questo che sto chiedendo."
     ]
    ],
    [
     "Say: I think, therefore I am.",
     [
      "Penso, dunque sono."
     ]
    ]
   ],
   "mistake": [
    "Sono arrivata tardi grazie al traffico.",
    "Sono arrivata tardi a causa del traffico.",
    "In the attested sentences grazie a introduces a welcome cause (Grazie a te ho imparato molto); an unwelcome one such as traffic takes a causa di."
   ]
  },
  "dialogue": {
   "title": "In ritardo",
   "lines": [
    [
     "A",
     "Mi dispiace per il ritardo.",
     "I'm sorry I'm late."
    ],
    [
     "B",
     "Che cos'è successo?",
     "What happened?"
    ],
    [
     "A",
     "Sono arrivata tardi a causa del traffico.",
     "I arrived late because of the traffic."
    ],
    [
     "B",
     "Perché non hai preso il treno?",
     "Why didn't you take the train?"
    ],
    [
     "A",
     "Ho perso il mio treno.",
     "I missed my train."
    ],
    [
     "B",
     "Quindi hai preso la macchina?",
     "So you took the car?"
    ],
    [
     "A",
     "Sì. È per questo che sono in ritardo.",
     "Yes. That's why I'm late."
    ],
    [
     "B",
     "Va bene. Non ti preoccupare.",
     "All right. Don't worry."
    ]
   ],
   "qs": [
    {
     "q": "Why was A late?",
     "a": [
      "because of the traffic",
      "traffic"
     ]
    },
    {
     "q": "What happened with the train?",
     "a": [
      "she missed it",
      "she missed her train"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Sono d'accordo, fino a un certo punto: degrees of agreement",
  "goal": "Agree fully, partly or not at all, and say what it depends on.",
  "can": [
   "Agree with sono d'accordo con te and hai ragione, and disagree with non sono d'accordo and ha torto",
   "Qualify agreement with in parte, fino a un certo punto and dipende",
   "Strengthen a view with assolutamente and per niente"
  ],
  "words": [
   [
    "essere d'accordo con",
    "to agree with",
    "phrase"
   ],
   [
    "avere ragione",
    "to be right",
    "phrase"
   ],
   [
    "avere torto",
    "to be wrong",
    "phrase"
   ],
   [
    "in parte",
    "partly",
    "phrase"
   ],
   [
    "fino a un certo punto",
    "up to a point, to a certain extent",
    "phrase"
   ],
   [
    "dipende",
    "it depends",
    "v"
   ],
   [
    "assolutamente",
    "absolutely",
    "adv"
   ],
   [
    "per niente",
    "not at all",
    "phrase"
   ],
   [
    "opinione",
    "opinion",
    "n"
   ],
   [
    "sbagliarsi",
    "to be mistaken",
    "v"
   ],
   [
    "giusto",
    "right, correct",
    "adj"
   ],
   [
    "sciocchezza",
    "nonsense, silly thing",
    "n"
   ],
   [
    "argomento",
    "argument, topic",
    "n"
   ],
   [
    "dopo tutto",
    "after all",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Agreeing and disagreeing by degrees",
   "summary": "Sono d'accordo con te (I agree with you) is full agreement; Trovai che la voce fosse vera fino a un certo punto (I found the rumor to be true to a certain extent) grants only part of it.",
   "body": [
    "Full agreement is **sono d'accordo con** + person: Sono d'accordo con te (I agree with you), Siamo tutti d'accordo con te (We all agree with you). The negative is simply non: Non sono d'accordo con voi (I don't agree with you). D'accordo on its own, as an earlier unit showed, accepts a proposal: D'accordo, avete ragione (OK, you're right).",
    "**Avere ragione** and **avere torto** judge the other person's claim: Voi avete ragione (You're right), Hai ragione, dopo tutto (You are right, after all), Secondo me ha torto (In my opinion, he is wrong). Secondo me frames the judgment as an opinion rather than a fact, and **sbagliarsi** says the same with a verb: Mary si sbagliava, vero? (Mary was mistaken, wasn't she?).",
    "Partial agreement is marked with **in parte** or **fino a un certo punto**: Mary incolpa in parte se stessa (Mary partially blames herself), Trovai che la voce fosse vera fino a un certo punto (I found the rumor to be true to a certain extent). **Dipende** says the answer varies: Dipende tutto da questo (Everything depends on this), \"Dipende tutto dal tempo atmosferico.\" (It all depends on the weather.)",
    "Total agreement or rejection is strengthened with **assolutamente** and **per niente**: Penso che sia assolutamente ridicolo (I think it's absolutely ridiculous), Io non ero per niente convinta (I wasn't confident at all). Per niente goes with non: Non fa per niente male (It doesn't hurt at all). A dismissive judgment on an argument: Questo argomento è una sciocchezza assoluta (This argument is utter nonsense).",
    "The tags **giusto?** and **vero?** invite agreement: È d'accordo con Tom, giusto? (You agree with Tom, right?), Tom è molto testardo, vero? (Tom is very stubborn, isn't he?). To ask for the other view: Voglio la tua opinione (I want your opinion), Cosa ne pensate di questo piano? (What do you say to this plan?)."
   ],
   "ex": [
    [
     "Sono d'accordo con te.",
     "I agree with you."
    ],
    [
     "Non sono d'accordo con voi.",
     "I don't agree with you."
    ],
    [
     "Hai ragione, dopo tutto.",
     "You are right, after all."
    ],
    [
     "Secondo me ha torto.",
     "In my opinion, he is wrong."
    ],
    [
     "Trovai che la voce fosse vera fino a un certo punto.",
     "I found the rumor to be true to a certain extent."
    ],
    [
     "Penso che sia assolutamente ridicolo.",
     "I think it's absolutely ridiculous."
    ]
   ],
   "drills": [
    [
     "Agree with a friend: I agree with you.",
     [
      "Sono d'accordo con te."
     ]
    ],
    [
     "Disagree with several people: I don't agree with you.",
     [
      "Non sono d'accordo con voi."
     ]
    ],
    [
     "Concede to a friend: You are right, after all.",
     [
      "Hai ragione, dopo tutto."
     ]
    ],
    [
     "Give your opinion: In my opinion, he is wrong.",
     [
      "Secondo me ha torto."
     ]
    ],
    [
     "Say: Everything depends on this.",
     [
      "Dipende tutto da questo."
     ]
    ],
    [
     "Say: I think it's absolutely ridiculous.",
     [
      "Penso che sia assolutamente ridicolo."
     ]
    ]
   ],
   "mistake": [
    "Sono d'accordo te.",
    "Sono d'accordo con te.",
    "Essere d'accordo takes con before the person: d'accordo con te, con voi, con Tom."
   ]
  },
  "dialogue": {
   "title": "Il piano di Tom",
   "lines": [
    [
     "A",
     "Cosa ne pensi di questo piano?",
     "What do you think of this plan?"
    ],
    [
     "B",
     "Penso che sia assolutamente ridicolo.",
     "I think it's absolutely ridiculous."
    ],
    [
     "A",
     "Non sono d'accordo con te.",
     "I don't agree with you."
    ],
    [
     "B",
     "Secondo me Tom ha torto.",
     "In my opinion Tom is wrong."
    ],
    [
     "A",
     "In parte hai ragione, ma dipende tutto da questo.",
     "You're partly right, but everything depends on this."
    ],
    [
     "B",
     "Forse hai ragione, dopo tutto.",
     "Maybe you're right, after all."
    ],
    [
     "A",
     "Allora siamo d'accordo, giusto?",
     "So we agree, right?"
    ],
    [
     "B",
     "Fino a un certo punto.",
     "Up to a point."
    ]
   ],
   "qs": [
    {
     "q": "What does B think of the plan at first?",
     "a": [
      "that it is absolutely ridiculous",
      "ridiculous"
     ]
    },
    {
     "q": "How far does B agree in the end?",
     "a": [
      "up to a point",
      "to a certain extent",
      "partly"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Prima di tutto, inoltre, invece: building an argument",
  "goal": "Organise a spoken or written argument with per prima cosa, inoltre, per esempio, soprattutto, invece, infatti and in ogni caso.",
  "can": [
   "Open and add points with prima di tutto / per prima cosa and inoltre",
   "Illustrate and focus with per esempio, soprattutto and in particolare",
   "Contrast and close with invece, infatti and in ogni caso"
  ],
  "words": [
   [
    "per prima cosa",
    "first of all",
    "phrase"
   ],
   [
    "inoltre",
    "moreover, also",
    "adv"
   ],
   [
    "per esempio",
    "for example",
    "phrase"
   ],
   [
    "soprattutto",
    "above all, especially",
    "adv"
   ],
   [
    "in particolare",
    "in particular",
    "phrase"
   ],
   [
    "invece",
    "instead, on the other hand",
    "adv"
   ],
   [
    "invece di",
    "instead of",
    "prep"
   ],
   [
    "infatti",
    "indeed, in fact",
    "adv"
   ],
   [
    "in ogni caso",
    "in any case, anyway",
    "phrase"
   ],
   [
    "comunque",
    "anyway, however",
    "adv"
   ],
   [
    "allora",
    "so, then",
    "adv"
   ],
   [
    "esempio",
    "example",
    "n"
   ],
   [
    "posizione",
    "position, stance",
    "n"
   ],
   [
    "chiarire",
    "to clarify, make clear",
    "v"
   ]
  ],
  "grammar": {
   "title": "Discourse markers: ordering, illustrating, contrasting",
   "summary": "Prima di tutto voglio chiarire la mia posizione (First of all I'd like to make my position clear) opens an argument that inoltre, per esempio and in ogni caso then carry forward.",
   "body": [
    "Open with **prima di tutto** or **per prima cosa**: Prima di tutto voglio chiarire la mia posizione (First of all I'd like to make my position clear), Per prima cosa, voi vi dovete scusare con me (First, you need to apologize to me). Both stand at the front of the sentence, usually followed by a comma.",
    "Add a further point with **inoltre** (moreover, also), which can open the sentence or follow the subject: Inoltre, le colonie di formiche legionarie marciano e nidificano in fasi diverse (Army ant colonies march and nest in different phases as well); Il tempo è inoltre l'unità di misura con cui confrontiamo la durata (lunghezza) degli eventi (Time is also how we compare the duration of events).",
    "Illustrate with **per esempio** and focus with **soprattutto** or **in particolare**: Ci sono molte città antiche in Italia. Roma e Venezia, per esempio (There are a lot of old cities in Italy. Rome and Venice, for example); Amo la musica, in particolare quella classica (I love music, particularly classical); Questi siti web hanno ottenuto grande attenzione, soprattutto nel campo dell'educazione (These websites have gotten a lot of attention, especially in the education setting).",
    "Contrast with **invece**: at the end of a sentence it means \"instead\" (Tom decise di andare in Australia, invece), and **invece di** + infinitive or noun names what was not done: Io sono rimasta a casa invece di uscire (I stayed at home instead of going out). **Infatti** confirms what was just said: Ha detto che sarebbe venuto e infatti è venuto (He said he would come and he did come).",
    "Close, or set an objection aside, with **in ogni caso** and **comunque**: In ogni caso, è troppo costoso (However, it is too expensive), In ogni caso, non dovete preoccuparvi (Anyway, you don't have to worry), Non voleva comunque la pizza (He didn't want the pizza anyways). **Allora** opens a conclusion or a new turn in speech: Allora, che altro c'è di nuovo? (So, what else is new?)."
   ],
   "ex": [
    [
     "Prima di tutto voglio chiarire la mia posizione.",
     "First of all I'd like to make my position clear."
    ],
    [
     "Per prima cosa, voi vi dovete scusare con me.",
     "First, you need to apologize to me."
    ],
    [
     "Amo la musica, in particolare quella classica.",
     "I love music, particularly classical."
    ],
    [
     "Io sono rimasta a casa invece di uscire.",
     "I stayed at home instead of going out."
    ],
    [
     "Ha detto che sarebbe venuto e infatti è venuto.",
     "He said he would come and he did come."
    ],
    [
     "In ogni caso, è troppo costoso.",
     "However, it is too expensive."
    ]
   ],
   "drills": [
    [
     "Open your argument: First of all I'd like to make my position clear.",
     [
      "Prima di tutto voglio chiarire la mia posizione."
     ]
    ],
    [
     "Say: I love music, particularly classical.",
     [
      "Amo la musica, in particolare quella classica."
     ]
    ],
    [
     "Say (female speaker): I stayed at home instead of going out.",
     [
      "Io sono rimasta a casa invece di uscire."
     ]
    ],
    [
     "Confirm: He said he would come and he did come.",
     [
      "Ha detto che sarebbe venuto e infatti è venuto."
     ]
    ],
    [
     "Close the discussion: In any case, it is too expensive.",
     [
      "In ogni caso, è troppo costoso."
     ]
    ],
    [
     "Give two examples: Rome and Venice, for example.",
     [
      "Roma e Venezia, per esempio."
     ]
    ]
   ],
   "mistake": [
    "Invece uscire, sono rimasta a casa.",
    "Io sono rimasta a casa invece di uscire.",
    "Before an infinitive invece needs di: invece di uscire."
   ]
  },
  "dialogue": {
   "title": "Una macchina nuova",
   "lines": [
    [
     "A",
     "Allora, che ne pensi della macchina nuova di Tom?",
     "So, what do you think of Tom's new car?"
    ],
    [
     "B",
     "Prima di tutto voglio chiarire la mia posizione.",
     "First of all I'd like to make my position clear."
    ],
    [
     "A",
     "Va bene.",
     "All right."
    ],
    [
     "B",
     "In ogni caso, è troppo costoso.",
     "In any case, it is too expensive."
    ],
    [
     "A",
     "Infatti. Inoltre, Tom non ha soldi.",
     "Indeed. Moreover, Tom has no money."
    ],
    [
     "B",
     "Perché non prende il treno, invece?",
     "Why doesn't he take the train instead?"
    ],
    [
     "A",
     "Hai ragione. In particolare, il treno è più economico.",
     "You're right. In particular, the train is cheaper."
    ],
    [
     "B",
     "Comunque, è la sua decisione.",
     "Anyway, it's his decision."
    ]
   ],
   "qs": [
    {
     "q": "What is B's main objection?",
     "a": [
      "it is too expensive",
      "too expensive"
     ]
    },
    {
     "q": "What does B suggest instead?",
     "a": [
      "taking the train",
      "the train"
     ]
    }
   ]
  },
  "text": {
   "title": "Perché il treno",
   "kind": "Opinion",
   "paras": [
    [
     "Prima di tutto voglio chiarire la mia posizione. Secondo me, in città non abbiamo bisogno di una macchina.",
     "First of all I'd like to make my position clear. In my opinion, in the city we don't need a car."
    ],
    [
     "Per prima cosa, il treno è più economico. Inoltre, non devi cercare un posto per la macchina. Per esempio, a Boston la maggior parte delle persone prende il treno.",
     "First, the train is cheaper. Moreover, you don't have to look for a place for the car. For example, in Boston most people take the train."
    ],
    [
     "Alcune persone preferiscono la macchina, soprattutto in inverno. In ogni caso, è troppo costoso. Io, invece, prendo il treno ogni giorno.",
     "Some people prefer the car, especially in winter. In any case, it is too expensive. I, on the other hand, take the train every day."
    ]
   ],
   "qs": [
    {
     "q": "What is the writer's position?",
     "a": [
      "a car is not needed in the city",
      "we don't need a car in the city",
      "the train is better"
     ]
    },
    {
     "q": "Why is the train better, according to the writer?",
     "a": [
      "it is cheaper and you don't need a place for the car",
      "cheaper",
      "no parking needed"
     ]
    },
    {
     "q": "When do some people prefer the car?",
     "a": [
      "in winter",
      "especially in winter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion piece (80–150 words) for a class forum: should students have a part-time job? State your position first, give two reasons with an example, acknowledge the other view and close.",
   "sub": "Opens with prima di tutto or per prima cosa, adds a point with inoltre, gives an example with per esempio, contrasts with invece, and closes with in ogni caso or comunque.",
   "use": [
    "per prima cosa",
    "inoltre",
    "in ogni caso"
   ],
   "model": [
    "Prima di tutto voglio chiarire la mia posizione: secondo me, per uno studente un lavoro part-time è una buona idea. Per prima cosa, si impara molto: a essere puntuali e a parlare con persone diverse. Inoltre, si guadagna un po' di denaro. Per esempio, mia sorella lavora in un ristorante il sabato e paga i suoi libri da sola. Alcuni genitori, invece, pensano che sia un errore, perché resta meno tempo per studiare. Hanno ragione, se le ore di lavoro sono troppe. In ogni caso, dipende dalla persona.",
    "Announces the position, numbers the reasons with per prima cosa and inoltre, illustrates with per esempio, concedes with invece and closes with in ogni caso."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Bisogna, basta, prima di: describing a procedure",
  "goal": "Explain how something is done step by step with bisogna, basta and è sufficiente, prima di + infinitive and dopo aver + participle.",
  "can": [
   "State what is necessary with bisogna + infinitive and what is enough with basta or è sufficiente",
   "Order the steps with prima di + infinitive, poi and dopo aver + participle",
   "Give the steps as commands: Aggiungi un po' di sale, Fai bollire un po' d'acqua"
  ],
  "words": [
   [
    "bisogna",
    "one must, it is necessary to",
    "v"
   ],
   [
    "basta",
    "that's enough; it is enough to",
    "v"
   ],
   [
    "è sufficiente",
    "it is enough, it suffices",
    "phrase"
   ],
   [
    "prima di",
    "before (doing)",
    "prep"
   ],
   [
    "dopo aver",
    "after having (done)",
    "phrase"
   ],
   [
    "aggiungere",
    "to add",
    "v"
   ],
   [
    "bollire",
    "to boil",
    "v"
   ],
   [
    "sale",
    "salt",
    "n"
   ],
   [
    "zucchero",
    "sugar",
    "n"
   ],
   [
    "acqua",
    "water",
    "n"
   ],
   [
    "modulo",
    "form (to fill in)",
    "n"
   ],
   [
    "compilare",
    "to fill in",
    "v"
   ],
   [
    "procedura",
    "procedure",
    "n"
   ],
   [
    "ci vuole",
    "it takes (time, effort)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Procedures: bisogna, basta, prima di, dopo aver",
   "summary": "Tutto quello che dovete fare è compilare questo modulo (All you have to do is fill in this form) reduces a procedure to its one necessary step.",
   "body": [
    "**Bisogna** + infinitive says what has to be done, with no subject: Per essere un insegnante, bisogna avere molta pazienza e amore per il lavoro (To be a teacher, one needs to have a lot of patience and love for the work), In Cina bisogna andare alla stazione di partenza e comprare lì i biglietti del treno (In China, you have to go to the departure station and buy train tickets there). It is impersonal and has no io or noi form.",
    "**Basta** and **è sufficiente** say that one step is enough: Tutto quello che dovete fare è compilare questo modulo (All you have to do is fill in this form); Di solito per entrare in una rete di questo tipo è sufficiente compilare un modulo online (Joining such a network usually just requires filling out an online form). Spoken Italian closes a step with **e basta** (\"and that's it\"): Chiami Tom e basta (Just call Tom), Facciamo questo e basta (Let's just do this).",
    "Steps are ordered with **prima di** + infinitive and **dopo aver** + past participle, with no change of subject: Mi lavo le mani prima di pranzare (I wash my hands before lunch), Guardo la TV dopo aver finito i miei compiti (I watch TV after I finish my homework), Dopo aver visitato il castello, andammo a mangiare (After visiting the castle, we went to eat). With verbs that take essere the form is dopo essere + participle: Dopo essere sceso dal treno, cercò una cabina telefonica (After getting off the train, he looked for a telephone box).",
    "Inside the steps, **poi** continues: Poi lo pulisca molto bene (Then clean it really well). The steps themselves are often tu or Lei imperatives, which the course has taught: Aggiungi un po' di sale (Add some salt), Fai bollire un po' d'acqua (Boil some water), Non metta troppo sale (Don't put too much salt).",
    "**Ci vuole** / **ci vogliono** + time or quantity says what the procedure takes, and the verb agrees with what is needed: Quanto tempo ci vuole a consegnare una pizza? (How long does it take to deliver a pizza?), Ci vuole molto tempo per convertire (It takes a long time to convert), Quante mele ci vogliono per preparare tre torte di mele? (How many apples does it take to make three apple pies?), Ci sono voluti tre giorni per pitturare tutta la casa (It took three days to paint the whole house)."
   ],
   "ex": [
    [
     "Per essere un insegnante, bisogna avere molta pazienza e amore per il lavoro.",
     "To be a teacher, one needs to have a lot of patience and love for the work."
    ],
    [
     "Tutto quello che dovete fare è compilare questo modulo.",
     "All you have to do is fill in this form."
    ],
    [
     "Mi lavo le mani prima di pranzare.",
     "I wash my hands before lunch."
    ],
    [
     "Guardo la TV dopo aver finito i miei compiti.",
     "I watch TV after I finish my homework."
    ],
    [
     "Fai bollire un po' d'acqua.",
     "Boil some water."
    ],
    [
     "Quanto tempo ci vuole a consegnare una pizza?",
     "How long does it take to deliver a pizza?"
    ]
   ],
   "drills": [
    [
     "Tell several people: All you have to do is fill in this form.",
     [
      "Tutto quello che dovete fare è compilare questo modulo."
     ]
    ],
    [
     "Say: I wash my hands before lunch.",
     [
      "Mi lavo le mani prima di pranzare."
     ]
    ],
    [
     "Say: I watch TV after I finish my homework.",
     [
      "Guardo la TV dopo aver finito i miei compiti."
     ]
    ],
    [
     "Tell a friend: Boil some water.",
     [
      "Fai bollire un po' d'acqua."
     ]
    ],
    [
     "Tell a friend: Add some salt.",
     [
      "Aggiungi un po' di sale."
     ]
    ],
    [
     "Ask: How long does it take to deliver a pizza?",
     [
      "Quanto tempo ci vuole a consegnare una pizza?"
     ]
    ]
   ],
   "mistake": [
    "Dopo finire i compiti guardo la TV.",
    "Guardo la TV dopo aver finito i miei compiti.",
    "After dopo the verb is the compound infinitive aver + participle (dopo aver finito); only prima di takes the plain infinitive."
   ]
  },
  "dialogue": {
   "title": "Come si fa la pasta",
   "lines": [
    [
     "A",
     "Cucinare la pasta è facile.",
     "Cooking pasta is easy."
    ],
    [
     "B",
     "Davvero? Come si fa?",
     "Really? How is it done?"
    ],
    [
     "A",
     "Prima di tutto, fai bollire un po' d'acqua.",
     "First of all, boil some water."
    ],
    [
     "B",
     "E poi?",
     "And then?"
    ],
    [
     "A",
     "Poi aggiungi un po' di sale.",
     "Then add some salt."
    ],
    [
     "B",
     "Quanto tempo ci vuole?",
     "How long does it take?"
    ],
    [
     "A",
     "Ci vogliono dieci minuti e basta.",
     "It takes ten minutes, and that's it."
    ],
    [
     "B",
     "Perfetto! Stasera cucino io.",
     "Perfect! Tonight I'm cooking."
    ]
   ],
   "qs": [
    {
     "q": "What is the first step?",
     "a": [
      "boil some water",
      "boiling water"
     ]
    },
    {
     "q": "How long does it take?",
     "a": [
      "ten minutes",
      "10 minutes"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Prima che faccia buio: conjunctions that take the subjunctive",
  "goal": "Build complex sentences with prima che, senza che, a meno che non, nel caso and qualunque cosa, each followed by the congiuntivo.",
  "can": [
   "Use prima che + congiuntivo for 'before something happens' and senza che for 'without someone noticing'",
   "State a condition with a meno che non and a precaution with nel caso (che)",
   "Generalise with qualunque cosa + congiuntivo"
  ],
  "words": [
   [
    "prima che",
    "before (something happens)",
    "conj"
   ],
   [
    "senza che",
    "without (someone doing)",
    "conj"
   ],
   [
    "nel caso",
    "in case",
    "conj"
   ],
   [
    "qualunque cosa",
    "whatever, anything",
    "pron"
   ],
   [
    "chiunque",
    "whoever, anybody",
    "pron"
   ],
   [
    "ovunque",
    "anywhere, wherever",
    "adv"
   ],
   [
    "buio",
    "dark, darkness",
    "n"
   ],
   [
    "accorgersi",
    "to notice, to realise",
    "v"
   ],
   [
    "sveglia",
    "alarm clock",
    "n"
   ],
   [
    "fermarsi",
    "to stop, to come to a halt",
    "v"
   ],
   [
    "intervenire",
    "to intervene",
    "v"
   ],
   [
    "incendio",
    "fire (blaze)",
    "n"
   ],
   [
    "troppo tardi",
    "too late",
    "phrase"
   ],
   [
    "polizia",
    "police",
    "n"
   ],
   [
    "iniziare",
    "to begin, to start",
    "v"
   ]
  ],
  "grammar": {
   "title": "Subjunctive after prima che, senza che, a meno che non, nel caso",
   "summary": "Torna a casa prima che faccia buio (Come home before dark): after prima che the verb is in the congiuntivo because the event has not yet happened.",
   "body": [
    "Some conjunctions always take the **congiuntivo**, because the clause they introduce is not (yet) a fact. **Prima che** (before) is the most frequent: Torna a casa prima che faccia buio (Come home before dark), Dovresti intervenire prima che sia troppo tardi (You should intervene before it's too late), Non aprite la porta prima che il treno si fermi (Do not open the door before the train comes to a halt). Compare prima di + infinitive, used when the subject does not change.",
    "In a past narrative the subjunctive moves to the imperfect or the pluperfect, following the concordanza dei tempi the course has taught: Tom ha preso la pistola da Mary prima che potesse suicidarsi (Tom took the gun from Mary before she could kill herself), Sami era già morto prima che l'incendio fosse iniziato (Sami was already dead before the fire had started).",
    "**Senza che** (without … -ing) also takes the subjunctive and has its own subject: Tom ha lasciato la camera senza che Mary se ne accorgesse (Tom left the room without Mary noticing). **A meno che non** (unless) adds a non that does not negate: Non dire niente a meno che non sia importante (Don't say anything unless it's important).",
    "**Nel caso (che)** (in case) states a precaution: Nel caso che piova, non andrò (In case it rains, I won't go), Nel caso tu dorma, imposta la sveglia (In case you sleep, set the alarm). The subject pronoun tu is kept there to show who the clause is about, since dorma is the same for io, tu and lui.",
    "Indefinites such as **qualunque cosa** and **chiunque** take the subjunctive when they mean \"whatever / whoever … may\": Tom fa qualunque cosa Mary gli dica di fare (Tom does whatever Mary tells him to do), Leggi qualunque cosa ti piaccia (Read whatever you like). With an ordinary indicative they are plain pronouns or adverbs: Chiunque lo può usare (Anybody can use it), Posso dormire ovunque (I can sleep anywhere)."
   ],
   "ex": [
    [
     "Torna a casa prima che faccia buio.",
     "Come home before dark."
    ],
    [
     "Dovresti intervenire prima che sia troppo tardi.",
     "You should intervene before it's too late."
    ],
    [
     "Tom ha lasciato la camera senza che Mary se ne accorgesse.",
     "Tom left the room without Mary noticing."
    ],
    [
     "Non dire niente a meno che non sia importante.",
     "Don't say anything unless it's important."
    ],
    [
     "Nel caso tu dorma, imposta la sveglia.",
     "In case you sleep, set the alarm."
    ],
    [
     "Leggi qualunque cosa ti piaccia.",
     "Read whatever you like."
    ]
   ],
   "drills": [
    [
     "Tell a friend: Come home before dark.",
     [
      "Torna a casa prima che faccia buio."
     ]
    ],
    [
     "Advise a friend: You should intervene before it's too late.",
     [
      "Dovresti intervenire prima che sia troppo tardi."
     ]
    ],
    [
     "Say: Tom left the room without Mary noticing.",
     [
      "Tom ha lasciato la camera senza che Mary se ne accorgesse."
     ]
    ],
    [
     "Tell a friend: Don't say anything unless it's important.",
     [
      "Non dire niente a meno che non sia importante."
     ]
    ],
    [
     "Tell a friend: In case you sleep, set the alarm.",
     [
      "Nel caso tu dorma, imposta la sveglia."
     ]
    ],
    [
     "Tell a friend: Read whatever you like.",
     [
      "Leggi qualunque cosa ti piaccia."
     ]
    ]
   ],
   "mistake": [
    "Torna a casa prima che fa buio.",
    "Torna a casa prima che faccia buio.",
    "Prima che requires the congiuntivo (faccia), not the indicative (fa): the event has not happened yet."
   ]
  },
  "dialogue": {
   "title": "Prima che sia troppo tardi",
   "lines": [
    [
     "A",
     "Tom ha lasciato la camera senza che Mary se ne accorgesse.",
     "Tom left the room without Mary noticing."
    ],
    [
     "B",
     "Dove è andato?",
     "Where did he go?"
    ],
    [
     "A",
     "Non lo so. Non risponde ai miei messaggi.",
     "I don't know. He doesn't answer my messages."
    ],
    [
     "B",
     "Dovresti intervenire prima che sia troppo tardi.",
     "You should intervene before it's too late."
    ],
    [
     "A",
     "Chiamo la polizia?",
     "Shall I call the police?"
    ],
    [
     "B",
     "No, non dire niente a meno che non sia importante.",
     "No, don't say anything unless it's important."
    ],
    [
     "A",
     "Allora aspetto. Nel caso torni, chiamami.",
     "Then I'll wait. In case he comes back, call me."
    ],
    [
     "B",
     "D'accordo. Torna a casa prima che faccia buio.",
     "All right. Come home before dark."
    ]
   ],
   "qs": [
    {
     "q": "How did Tom leave?",
     "a": [
      "without Mary noticing",
      "Mary didn't notice"
     ]
    },
    {
     "q": "When should A be called?",
     "a": [
      "in case Tom comes back",
      "if Tom returns"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Prendere una decisione, rendersi conto: everyday collocations",
  "goal": "Use the fixed verb-noun combinations Italian prefers: prendere una decisione, fare attenzione, dare un'occhiata, rendersi conto, avere a che fare con, tenere conto di, farcela, andare d'accordo.",
  "can": [
   "Choose the right light verb: prendere una decisione, fare attenzione, dare un'occhiata",
   "Use the pronominal collocations rendersi conto and farcela",
   "Use avere a che fare con, tenere conto di, andare d'accordo con and essere in grado di"
  ],
  "words": [
   [
    "prendere una decisione",
    "to make a decision",
    "phrase"
   ],
   [
    "fare attenzione",
    "to pay attention, to be careful",
    "phrase"
   ],
   [
    "dare un'occhiata",
    "to take a look",
    "phrase"
   ],
   [
    "rendersi conto",
    "to realise",
    "phrase"
   ],
   [
    "avere a che fare con",
    "to have to do with, to deal with",
    "phrase"
   ],
   [
    "tenere conto di",
    "to take into account",
    "phrase"
   ],
   [
    "farcela",
    "to manage, to make it",
    "v"
   ],
   [
    "andare d'accordo con",
    "to get along with",
    "phrase"
   ],
   [
    "essere in grado di",
    "to be able to",
    "phrase"
   ],
   [
    "fare finta di",
    "to pretend to",
    "phrase"
   ],
   [
    "fare in tempo",
    "to make it in time",
    "phrase"
   ],
   [
    "avere voglia di",
    "to feel like",
    "phrase"
   ],
   [
    "decisione",
    "decision",
    "n"
   ],
   [
    "occhiata",
    "look, glance",
    "n"
   ]
  ],
  "grammar": {
   "title": "Light-verb collocations: prendere, fare, dare, avere + noun",
   "summary": "Alain prese una decisione (Alain made a decision): a decision is 'taken' in Italian, and the verb in each collocation is fixed.",
   "body": [
    "Italian often expresses an action with a general verb plus a noun, and the verb is fixed. A decision is taken, **prendere una decisione**: Alain prese una decisione (Alain made a decision), Il Presidente Truman ha dovuto prendere una decisione difficile (President Truman had to make a difficult decision). Attention is made, **fare attenzione**: Fai attenzione! (Be careful!), Tom deve fare attenzione a ciò che mangia (Tom has to be careful about what he eats).",
    "A look is given, **dare un'occhiata**: Posso dare un'occhiata in giro? (Can I look around?), Potrebbe dare un'occhiata? (Could you take a look?), Dai un'occhiata a questa foto, per favore (Please take a look at that picture). Changing the verb produces a combination no attested sentence uses, even though every word exists.",
    "Two pronominal collocations: **rendersi conto** (to realise) and **farcela** (to manage, to make it). Mi rendo conto che l'indipendenza è essenziale per la crescita personale (I realize that independence is essential for personal growth). Farcela keeps ce and la whatever the subject: Tom ce l'ha fatta (Tom has done it), Noi ce la faremo (We will make it), Non sono riuscito a farcela (I couldn't make it).",
    "**Avere a che fare con** means to have to do with, or to deal with: Non ha niente a che fare con me (It has nothing to do with me), Sono stufo di avere a che fare con questi problemi (I'm sick of dealing with these problems). **Tenere conto di** means to take into account: Spesso non tieni conto di ciò che ti dico (You often disregard what I tell you).",
    "People get along with **andare d'accordo con**: Non vado d'accordo con lui (I don't get along with him), Tom non va d'accordo con i suoi vicini (Tom doesn't get along with his neighbors). Ability is also **essere in grado di**: Tom non è ancora in grado di nuotare (Tom is not yet able to swim). Pretending is **fare finta di**: Io ho fatto finta di non averla vista (I pretended that I didn't see it); being on time is **fare in tempo**: Tom potrebbe non fare in tempo (Tom may not make it on time); and wanting to do something is **avere voglia di**: Ho voglia di uscire oggi (I feel like going out today)."
   ],
   "ex": [
    [
     "Alain prese una decisione.",
     "Alain made a decision."
    ],
    [
     "Tom deve fare attenzione a ciò che mangia.",
     "Tom has to be careful about what he eats."
    ],
    [
     "Potrebbe dare un'occhiata?",
     "Could you take a look?"
    ],
    [
     "Non ha niente a che fare con me.",
     "It has nothing to do with me."
    ],
    [
     "Tom ce l'ha fatta.",
     "Tom has done it."
    ],
    [
     "Non vado d'accordo con lui.",
     "I don't get along with him."
    ]
   ],
   "drills": [
    [
     "Say: Alain made a decision.",
     [
      "Alain prese una decisione."
     ]
    ],
    [
     "Ask someone you address as Lei: Could you take a look?",
     [
      "Potrebbe dare un'occhiata?"
     ]
    ],
    [
     "Say: It has nothing to do with me.",
     [
      "Non ha niente a che fare con me."
     ]
    ],
    [
     "Say: Tom has done it (he made it).",
     [
      "Tom ce l'ha fatta."
     ]
    ],
    [
     "Say: I don't get along with him.",
     [
      "Non vado d'accordo con lui."
     ]
    ],
    [
     "Say: Tom is not yet able to swim.",
     [
      "Tom non è ancora in grado di nuotare."
     ]
    ]
   ],
   "mistake": [
    "Tom ha fatto una decisione.",
    "Tom ha preso una decisione.",
    "Decisions are taken in Italian: prendere una decisione, never fare una decisione."
   ]
  },
  "dialogue": {
   "title": "Una decisione difficile",
   "lines": [
    [
     "A",
     "Che cosa ti sta preoccupando?",
     "What's worrying you?"
    ],
    [
     "B",
     "Devo prendere una decisione difficile.",
     "I have to make a difficult decision."
    ],
    [
     "A",
     "Ha a che fare con il lavoro?",
     "Does it have to do with work?"
    ],
    [
     "B",
     "Sì. Non vado d'accordo con il mio capo.",
     "Yes. I don't get along with my boss."
    ],
    [
     "A",
     "Mi rendo conto che non è facile.",
     "I realise it isn't easy."
    ],
    [
     "B",
     "Spesso non tiene conto di ciò che dico.",
     "He often disregards what I say."
    ],
    [
     "A",
     "Fai attenzione. Ma sono sicura che ce la farai.",
     "Be careful. But I'm sure you'll make it."
    ],
    [
     "B",
     "Grazie. Spero di farcela.",
     "Thanks. I hope I manage."
    ]
   ],
   "qs": [
    {
     "q": "What is worrying B?",
     "a": [
      "a difficult decision",
      "he has to make a difficult decision"
     ]
    },
    {
     "q": "Who does B not get along with?",
     "a": [
      "his boss",
      "the boss"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "In aumento, in calo: describing data and trends",
  "goal": "Describe figures and their movement precisely: aumentare, diminuire, crescere, salire, essere in aumento, per cento, il doppio, la maggior parte, rispetto a.",
  "can": [
   "Report a rise or fall with aumentare, diminuire, crescere and salire, and with essere in aumento",
   "Quantify with per cento, il doppio, la maggior parte and il numero di",
   "Compare periods with rispetto a and negli ultimi anni"
  ],
  "words": [
   [
    "aumentare",
    "to increase, to rise",
    "v"
   ],
   [
    "aumento",
    "increase, rise",
    "n"
   ],
   [
    "in aumento",
    "rising, on the increase",
    "phrase"
   ],
   [
    "diminuire",
    "to decrease, to fall",
    "v"
   ],
   [
    "crescere",
    "to grow",
    "v"
   ],
   [
    "per cento",
    "per cent",
    "phrase"
   ],
   [
    "il doppio",
    "double, twice as much",
    "phrase"
   ],
   [
    "la maggior parte",
    "most, the majority",
    "phrase"
   ],
   [
    "il numero di",
    "the number of",
    "phrase"
   ],
   [
    "rispetto a",
    "compared with, in relation to",
    "phrase"
   ],
   [
    "negli ultimi anni",
    "in recent years",
    "phrase"
   ],
   [
    "dati",
    "data",
    "n"
   ],
   [
    "prezzi",
    "prices",
    "n"
   ],
   [
    "popolazione",
    "population",
    "n"
   ],
   [
    "produzione",
    "production, output",
    "n"
   ],
   [
    "emissioni",
    "emissions",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing data: rise, fall, share and comparison",
   "summary": "Dal 1990, le emissioni di metano sono diminuite dell'11% (Since 1990, methane emissions have decreased by 11%): the verb of change takes essere and the size of the change follows di + article.",
   "body": [
    "A rise is **aumentare** or **crescere**, a fall **diminuire** or **calare**: L'influenza dei computer sugli scacchi è aumentata enormemente (The influence of computers on chess has increased enormously), La produzione di riso è diminuita (Production of rice has decreased), La popolazione della Svezia sta crescendo (Sweden's population is growing), La sua salute generale è calata (His overall health has declined). In the passato prossimo these verbs take essere and the participle agrees with the subject: la produzione è diminuita, i prezzi sono saliti (Tutti i prezzi sono saliti).",
    "The size of a change is given with **di** + figure, and di contracts with the article before a percentage: Dal 1990, le emissioni di metano sono diminuite dell'11% (Since 1990, methane emissions have decreased by 11%). A current trend is **essere in aumento**: I tassi di criminalità sono in aumento (Crime rates are rising). The noun **aumento** is also a pay rise: Tom disse che voleva un aumento (Tom said that he wanted a raise).",
    "Shares are expressed with **per cento** (or %) and with fractions and multiples: Entro il 2030 il 21 per cento della popolazione sarà costituito da persone over 65 (By 2030, twenty-one percent of its population will be over sixty-five); Due terzi dei lavoratori venezuelani sono impiegati nel settore dei servizi, circa un quarto nell'industria e un quinto nell'agricoltura; Tom guadagna il doppio del mio salario (Tom earns double my salary). Note the article before the percentage: il 21 per cento, dell'11%.",
    "**La maggior parte di** and **il numero di** name a share or a count: La maggior parte dei politici parla molto e fa poco (Most politicians talk a lot and do little), Il numero di studenti che erano in ritardo per la scuola era molto più piccolo di quanto mi aspettassi (The number of students who were late for school was much smaller than I had expected). In these sentences the verb agrees with parte and numero, in the singular.",
    "Comparisons between periods use **rispetto a** and frames such as **negli ultimi anni**: Ci sono molti più studenti nell'aula oggi rispetto a ieri (There are many more students in the classroom today than yesterday), Negli ultimi anni, la scienza ha fatto dei progressi notevoli (In recent years, science has made remarkable progress). Approximations keep their hedges: Roosevelt ha parlato per quasi un'ora, Circa 200 persone hanno manifestato a Londra."
   ],
   "ex": [
    [
     "La produzione di riso è diminuita.",
     "Production of rice has decreased."
    ],
    [
     "Tutti i prezzi sono saliti.",
     "All prices have risen."
    ],
    [
     "La popolazione della Svezia sta crescendo.",
     "Sweden's population is growing."
    ],
    [
     "Dal 1990, le emissioni di metano sono diminuite dell'11%.",
     "Since 1990, methane emissions have decreased by 11%."
    ],
    [
     "I tassi di criminalità sono in aumento.",
     "Crime rates are rising."
    ],
    [
     "Ci sono molti più studenti nell'aula oggi rispetto a ieri.",
     "There are many more students in the classroom today than yesterday."
    ]
   ],
   "drills": [
    [
     "Say: Production of rice has decreased.",
     [
      "La produzione di riso è diminuita."
     ]
    ],
    [
     "Say: All prices have risen.",
     [
      "Tutti i prezzi sono saliti."
     ]
    ],
    [
     "Say: Sweden's population is growing.",
     [
      "La popolazione della Svezia sta crescendo."
     ]
    ],
    [
     "Say: Crime rates are rising.",
     [
      "I tassi di criminalità sono in aumento."
     ]
    ],
    [
     "Say: Tom earns double my salary.",
     [
      "Tom guadagna il doppio del mio salario."
     ]
    ],
    [
     "Say: Most politicians talk a lot and do little.",
     [
      "La maggior parte dei politici parla molto e fa poco."
     ]
    ]
   ],
   "mistake": [
    "Le emissioni sono diminuite 11%.",
    "Dal 1990, le emissioni di metano sono diminuite dell'11%.",
    "The size of a change is introduced by di + article: diminuite dell'11%, not a bare figure."
   ]
  },
  "dialogue": {
   "title": "I prezzi",
   "lines": [
    [
     "A",
     "Guarda questi prezzi.",
     "Look at these prices."
    ],
    [
     "B",
     "Tutti i prezzi sono saliti.",
     "All prices have risen."
    ],
    [
     "A",
     "Rispetto all'anno scorso?",
     "Compared with last year?"
    ],
    [
     "B",
     "Sì, di circa il 10 per cento.",
     "Yes, by about 10 per cent."
    ],
    [
     "A",
     "E il salario?",
     "And wages?"
    ],
    [
     "B",
     "Non è aumentato.",
     "They haven't gone up."
    ],
    [
     "A",
     "Quindi la maggior parte delle persone paga di più e guadagna lo stesso.",
     "So most people pay more and earn the same."
    ],
    [
     "B",
     "Andiamo in un negozio con prezzi più bassi.",
     "Let's go to a store with lower prices."
    ]
   ],
   "qs": [
    {
     "q": "By how much have prices risen?",
     "a": [
      "about 10 per cent",
      "around 10%"
     ]
    },
    {
     "q": "What does B suggest?",
     "a": [
      "going to a shop with lower prices",
      "a cheaper shop"
     ]
    }
   ]
  },
  "text": {
   "title": "La città cresce",
   "kind": "Article",
   "paras": [
    [
     "Negli ultimi anni la popolazione della città è aumentata del 10 per cento. Il numero di studenti è raddoppiato rispetto al 2010. La maggior parte delle persone vive in centro.",
     "In recent years the population of the city has increased by 10 per cent. The number of students has doubled compared with 2010. Most people live in the centre."
    ],
    [
     "I prezzi delle case sono saliti. Gli affitti sono in aumento, soprattutto per i giovani. Secondo i dati, un terzo dei lavoratori spende la metà del salario per la casa.",
     "House prices have risen. Rents are rising, especially for young people. According to the data, a third of workers spend half their salary on housing."
    ],
    [
     "La produzione industriale, invece, è diminuita. Il numero di fabbriche è calato del 20 per cento. Alcuni economisti dicono che la città dipende ormai dal turismo.",
     "Industrial production, on the other hand, has decreased. The number of factories has fallen by 20 per cent. Some economists say the city now depends on tourism."
    ]
   ],
   "qs": [
    {
     "q": "By how much has the population grown?",
     "a": [
      "10 per cent",
      "by 10%"
     ]
    },
    {
     "q": "What has happened to rents?",
     "a": [
      "they are rising",
      "rising",
      "increasing"
     ]
    },
    {
     "q": "What has happened to industrial production?",
     "a": [
      "it has decreased",
      "it fell",
      "declined"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe in 100–130 words a chart showing how your town or country has changed over the last ten years (population, prices, jobs): report at least three figures and compare two periods.",
   "sub": "Uses aumentare / diminuire / crescere with essere and participle agreement, gives sizes with di + per cento, uses la maggior parte or il numero di, and compares with rispetto a.",
   "use": [
    "aumentare",
    "per cento",
    "rispetto a"
   ],
   "model": [
    "Il grafico mostra com'è cambiata la mia città negli ultimi dieci anni. La popolazione è aumentata del 5 per cento: oggi gli abitanti sono 84.000, rispetto agli 80.000 di dieci anni fa. È cresciuto anche il numero di studenti, soprattutto dopo l'apertura di una nuova scuola. I prezzi continuano ad aumentare, in particolare gli affitti: nei primi cinque anni sono cresciuti del 10 per cento, negli ultimi cinque del 25 per cento. I posti di lavoro nell'industria, invece, sono diminuiti del 12 per cento. Secondo i dati, la maggior parte dei giovani lavora ormai nel settore dei servizi. In breve, rispetto al passato la città è più grande, ma anche molto più cara. Se gli affitti continuano a crescere, molte famiglie dovranno trasferirsi.",
    "Frames the period with negli ultimi dieci anni, gives each change with essere + agreeing participle and di + per cento, compares two five-year periods and sets today against the past with rispetto a. The figures are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Temo che lei abbia ragione: conceding and disagreeing politely",
  "goal": "Soften a disagreement or admit a point without losing face: Temo che + congiuntivo, Ammetto che, È vero che… ma, Sono convinto che, Le assicuro che, Mi permetta di.",
  "can": [
   "Soften bad news or disagreement with Temo che + congiuntivo and Temo di + infinitive",
   "Concede a point with Ammetto che / Ammetto di and È vero che, then counter",
   "Hold your ground politely with Sono convinto che, Le assicuro che and Mi permetta di"
  ],
  "words": [
   [
    "temere",
    "to fear, to be afraid",
    "v"
   ],
   [
    "temo che",
    "I'm afraid that",
    "phrase"
   ],
   [
    "ammettere",
    "to admit",
    "v"
   ],
   [
    "è vero che",
    "it is true that",
    "phrase"
   ],
   [
    "convinto",
    "convinced",
    "adj"
   ],
   [
    "assicurare",
    "to assure",
    "v"
   ],
   [
    "le assicuro che",
    "I assure you that (formal)",
    "phrase"
   ],
   [
    "mi permetta di",
    "allow me to (formal)",
    "phrase"
   ],
   [
    "senza dubbio",
    "without doubt, undoubtedly",
    "phrase"
   ],
   [
    "dubbio",
    "doubt",
    "n"
   ],
   [
    "con rispetto",
    "with respect",
    "phrase"
   ],
   [
    "errore",
    "mistake, error",
    "n"
   ],
   [
    "accettabile",
    "acceptable",
    "adj"
   ],
   [
    "innocente",
    "innocent",
    "adj"
   ],
   [
    "è chiaro che",
    "it is clear that",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Softening disagreement: temo che, ammetto che, le assicuro che",
   "summary": "Temo che voi abbiate ragione (I'm afraid you're right) presents agreement with bad news, or disagreement, as a regret rather than a verdict.",
   "body": [
    "**Temo che** + congiuntivo presents a disagreement or bad news as a regret rather than a verdict: Temo che voi abbiate ragione (I'm afraid you're right), Temo che non sia accettabile (I'm afraid that's not acceptable), Temo che non funzioni così (I'm afraid it doesn't work that way). When the subject is the speaker, **temo di** + infinitive is used instead: Temo di aver mangiato troppo (I'm afraid I ate too much).",
    "A concession is made with **ammettere**: Ammetto il mio errore (I admit my mistake), Ammetto di averlo fatto (I admit that I've done that), Non è stato facile per me ammettere che avevo torto (It wasn't easy for me to admit I was wrong). **È vero che** + indicative grants or checks a fact; the attested sentences use it as a question: È vero che Tom andrà in Australia l'anno prossimo? (Is it true that Tom will go to Australia next year?).",
    "Holding a position politely: **sono convinto / convinta che** + congiuntivo: Sono convinta che lei abbia ragione (I'm convinced that you're right), Sono convinta che sia innocente (I am convinced that he is innocent); and the hedge **non … al cento percento**: Io non ne sono convinto al cento percento (I'm not one hundred percent convinced of that). Full certainty is **senza dubbio**: Il denaro è senza dubbio la mia priorità assoluta (Money is without a doubt my top priority).",
    "To a person addressed as Lei, **Le assicuro che** and **Mi permetta di** keep the formal register: Le assicuro che non l'ho fatto apposta (I assure you I did not do it purposely), Mi permetta di presentarla al signor White (Allow me to introduce you to Mr White). With tu the pronoun changes: Ti assicuro che non volevo spaventarti (I assure you I didn't mean to scare you).",
    "A frank disagreement can still be framed: È chiaro che vi state sbagliando (It's clear that you're wrong) is direct; Secondo me ha torto softens with secondo me; Correggimi se sbaglio (Correct me if I am wrong) invites the other person to disagree first. Tutti meritano di essere trattati con rispetto (Everyone deserves to be treated with respect) names the principle behind these forms."
   ],
   "ex": [
    [
     "Temo che voi abbiate ragione.",
     "I'm afraid you're right."
    ],
    [
     "Temo che non sia accettabile.",
     "I'm afraid that's not acceptable."
    ],
    [
     "Ammetto di averlo fatto.",
     "I admit that I've done that."
    ],
    [
     "Sono convinta che lei abbia ragione.",
     "I'm convinced that you're right."
    ],
    [
     "Le assicuro che non l'ho fatto apposta.",
     "I assure you I did not do it purposely."
    ],
    [
     "Mi permetta di presentarla al signor White.",
     "Allow me to introduce you to Mr White."
    ]
   ],
   "drills": [
    [
     "Say softly to several people: I'm afraid you're right.",
     [
      "Temo che voi abbiate ragione."
     ]
    ],
    [
     "Say: I'm afraid that's not acceptable.",
     [
      "Temo che non sia accettabile."
     ]
    ],
    [
     "Say: I admit my mistake.",
     [
      "Ammetto il mio errore."
     ]
    ],
    [
     "Say (female speaker, to someone addressed as Lei): I'm convinced that you're right.",
     [
      "Sono convinta che lei abbia ragione."
     ]
    ],
    [
     "Say to someone addressed as Lei: I assure you I did not do it on purpose.",
     [
      "Le assicuro che non l'ho fatto apposta."
     ]
    ],
    [
     "Say: I'm not one hundred percent convinced of that.",
     [
      "Io non ne sono convinto al cento percento.",
      "Non ne sono convinto al cento percento."
     ]
    ]
   ],
   "mistake": [
    "Temo che voi avete ragione.",
    "Temo che voi abbiate ragione.",
    "Temo che takes the congiuntivo (abbiate), like penso che and the other verbs of attitude the course has taught."
   ]
  },
  "dialogue": {
   "title": "Una riunione",
   "lines": [
    [
     "A",
     "Secondo me il piano non funziona.",
     "In my opinion the plan doesn't work."
    ],
    [
     "B",
     "Temo che lei si sbagli.",
     "I'm afraid you are mistaken."
    ],
    [
     "A",
     "È vero che costa troppo, ma è l'unico modo.",
     "It's true that it costs too much, but it's the only way."
    ],
    [
     "B",
     "Ammetto che costa troppo.",
     "I admit that it costs too much."
    ],
    [
     "A",
     "Le assicuro che non è un errore.",
     "I assure you it is not a mistake."
    ],
    [
     "B",
     "Io non ne sono convinto al cento percento.",
     "I'm not one hundred percent convinced of that."
    ],
    [
     "A",
     "Mi permetta di spiegare.",
     "Allow me to explain."
    ],
    [
     "B",
     "Temo che non abbiamo più tempo.",
     "I'm afraid we're out of time."
    ]
   ],
   "qs": [
    {
     "q": "What does A think of the plan?",
     "a": [
      "it doesn't work",
      "that it does not work"
     ]
    },
    {
     "q": "Why can't A explain?",
     "a": [
      "they are out of time",
      "there is no more time"
     ]
    }
   ]
  }
 }
]);
