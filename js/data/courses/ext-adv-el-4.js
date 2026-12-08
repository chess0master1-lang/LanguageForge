import { advBlock } from './_adv.js';

// Greek (Modern) B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EL_4 = advBlock('el', 43, [
 {
  "level": "A1",
  "title": "Δεν τρώω κρέας: food, drink and saying no",
  "goal": "Say what you eat and drink, and say no with δεν.",
  "can": [
   "I can say Τρώω … and Πίνω ….",
   "I can say Δεν τρώω πρωινό and Δεν πεινάω.",
   "I can say Δεν έφαγα τίποτα."
  ],
  "words": [
   [
    "δεν",
    "not (before a verb)",
    "particle",
    "den"
   ],
   [
    "τρώω",
    "I eat",
    "v",
    "tróo"
   ],
   [
    "πίνω",
    "I drink",
    "v",
    "píno"
   ],
   [
    "πεινάω",
    "I am hungry",
    "v",
    "peináo"
   ],
   [
    "διψάω",
    "I am thirsty",
    "v",
    "dipsáo"
   ],
   [
    "κρέας",
    "meat",
    "n",
    "kréas"
   ],
   [
    "ψωμί",
    "bread",
    "n",
    "psomí"
   ],
   [
    "τυρί",
    "cheese",
    "n",
    "tyrí"
   ],
   [
    "ψάρι",
    "fish",
    "n",
    "psári"
   ],
   [
    "μήλα",
    "apples",
    "n",
    "míla"
   ],
   [
    "πρωινό",
    "breakfast",
    "n",
    "proïnó"
   ],
   [
    "κρασί",
    "wine",
    "n",
    "krasí"
   ],
   [
    "λεμόνι",
    "lemon",
    "n",
    "lemóni"
   ],
   [
    "ποτέ",
    "never, ever",
    "adv",
    "poté"
   ]
  ],
  "grammar": {
   "title": "Negation: δεν before the verb",
   "summary": "Δεν τρώω πρωινό. means “I don’t eat breakfast”: δεν stands before the verb.",
   "body": [
    "To make a sentence negative, put **δεν** before the verb. **Τρώω** is “I eat”; **Δεν τρώω πρωινό.** is “I don’t eat breakfast.” Greek has no extra word like English “do”.",
    "You will also see the short spelling **δε**, as in **Δε διψάς;** “Aren’t you thirsty?” It means the same. The full form **δεν** is always safe: **Δεν πεινάω καθόλου.** “I’m not hungry at all.”",
    "With **τίποτα** (nothing, anything) and **ποτέ** (never, ever) after the verb, keep **δεν**: **Αυτοί δεν τρώνε τίποτα.** “They don’t eat anything.” **Ο Τομ δεν πίνει ποτέ κρασί.** “Tom never drinks wine.” Two negative words together are correct in Greek.",
    "**Όχι** is the answer “no” on its own: **Όχι, ευχαριστώ.** “No, thank you.” Use **όχι** to answer and **δεν** with the verb."
   ],
   "ex": [
    [
     "Δεν τρώω πρωινό.",
     "Den tróo proinó. — I don't eat breakfast."
    ],
    [
     "Δεν πεινάω καθόλου.",
     "Den pináo kathólou. — I'm not hungry at all."
    ],
    [
     "Δε διψάς;",
     "De dipsás? — Aren't you thirsty?"
    ],
    [
     "Αυτοί δεν τρώνε τίποτα.",
     "Aftí den tróne típota. — They don't eat anything."
    ],
    [
     "Ο Τομ δεν πίνει ποτέ κρασί.",
     "O Tom den píni poté krasí. — Tom never drinks wine."
    ],
    [
     "Όχι, ευχαριστώ.",
     "Óchi, efcharistó. — No, thank you."
    ]
   ],
   "drills": [
    [
     "Say in Greek: I don't eat breakfast.",
     [
      "Δεν τρώω πρωινό."
     ]
    ],
    [
     "Say in Greek: I'm not hungry at all.",
     [
      "Δεν πεινάω καθόλου."
     ]
    ],
    [
     "Say in Greek: I drink tea with lemon.",
     [
      "Πίνω τσάι με λεμόνι."
     ]
    ],
    [
     "Ask a friend in Greek: Do you eat meat?",
     [
      "Τρως κρέας;"
     ]
    ],
    [
     "Say in Greek: I didn't eat anything.",
     [
      "Δεν έφαγα τίποτα."
     ]
    ],
    [
     "Say in Greek: No, thank you.",
     [
      "Όχι, ευχαριστώ."
     ]
    ]
   ],
   "mistake": [
    "Όχι τρώω πρωινό.",
    "Δεν τρώω πρωινό.",
    "Όχι is the answer “no”. Before a verb, “not” is δεν."
   ]
  },
  "dialogue": {
   "title": "What can I cook for you?",
   "lines": [
    [
     "A",
     "Τρως κρέας;",
     "Tros kréas? — Do you eat meat?"
    ],
    [
     "B",
     "Όχι, δεν τρώω κρέας.",
     "Óchi, den tróo kréas. — No, I don't eat meat."
    ],
    [
     "A",
     "Σ' αρέσει το τυρί;",
     "S' arési to tirí? — Do you like cheese?"
    ],
    [
     "B",
     "Ναι, πολύ. Μου αρέσει και το ψάρι.",
     "Ne, polí. Mou arési ke to psári. — Yes, a lot. I like fish too."
    ],
    [
     "A",
     "Τι πίνεις; Κρασί;",
     "Ti pínis? Krasí? — What do you drink? Wine?"
    ],
    [
     "B",
     "Δεν πίνω ποτέ κρασί. Πίνω τσάι με λεμόνι.",
     "Den píno poté krasí. Píno tsái me lemóni. — I never drink wine. I drink tea with lemon."
    ],
    [
     "A",
     "Εντάξει. Δε διψάς τώρα;",
     "Endáxi. De dipsás tóra? — All right. Aren't you thirsty now?"
    ],
    [
     "B",
     "Ναι, διψάω, και πεινάω πολύ!",
     "Ne, dipsáo, ke pináo polí! — Yes, I'm thirsty, and I'm very hungry!"
    ]
   ],
   "qs": [
    {
     "q": "What does B not eat?",
     "a": [
      "meat"
     ]
    },
    {
     "q": "What does B drink?",
     "a": [
      "tea with lemon",
      "tea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you eat and drink, and what you don’t.",
   "sub": "Two things you eat, one thing you drink, one thing you like, and two sentences with δεν.",
   "use": [
    "κρέας",
    "ψάρι",
    "πίνω"
   ],
   "model": [
    "Το πρωί τρώω ψωμί και τυρί. Συχνά τρώω μήλα. Μου αρέσει το ψάρι. Δεν τρώω κρέας. Πίνω τσάι με λεμόνι. Δεν πίνω ποτέ κρασί.",
    "Six short sentences: the positive verb first, then the same verb with δεν."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ψηλός, ψηλή, ψηλό: describing people and places",
  "goal": "Describe people, houses and places with adjectives that match the noun.",
  "can": [
   "I can say Ο Τομ είναι ψηλός and Είμαι ψηλή.",
   "I can say Έχει ένα μικρό σπίτι and Έχει γαλάζια μάτια.",
   "I can use plural adjectives: έξυπνοι, έξυπνες."
  ],
  "words": [
   [
    "ψηλός",
    "tall",
    "adj",
    "psilós"
   ],
   [
    "κοντός",
    "short (of a person)",
    "adj",
    "kontós"
   ],
   [
    "έξυπνος",
    "clever",
    "adj",
    "éxypnos"
   ],
   [
    "ήσυχος",
    "quiet",
    "adj",
    "ísychos"
   ],
   [
    "μικρός",
    "small, little",
    "adj",
    "mikrós"
   ],
   [
    "όμορφος",
    "beautiful, handsome",
    "adj",
    "ómorfos"
   ],
   [
    "ξανθός",
    "blond",
    "adj",
    "xanthós"
   ],
   [
    "γαλάζια",
    "light blue (neuter plural)",
    "adj",
    "galázia"
   ],
   [
    "μάτια",
    "eyes",
    "n",
    "mátia"
   ],
   [
    "μαλλιά",
    "hair",
    "n",
    "malliá"
   ],
   [
    "γείτονας",
    "neighbour",
    "n",
    "geítonas"
   ],
   [
    "κήπος",
    "garden",
    "n",
    "kípos"
   ],
   [
    "θάλασσα",
    "sea",
    "n",
    "thálassa"
   ],
   [
    "λίμνη",
    "lake",
    "n",
    "límni"
   ]
  ],
  "grammar": {
   "title": "Adjectives that match the noun: -ος, -η, -ο",
   "summary": "Έχει ένα μικρό σπίτι. means “She has a small house”: μικρό is neuter because σπίτι is neuter.",
   "body": [
    "Most common adjectives have three forms in the singular: masculine **-ος**, feminine **-η**, neuter **-ο**. **Ο Τομ είναι πολύ ψηλός.** “Tom is very tall.” A woman says **Είμαι ψηλή.** “I am tall.” **Το ψάρι είναι μικρό.** “The fish is small.”",
    "In the plural the endings are **-οι**, **-ες**, **-α**. Compare **Οι σκύλοι είναι έξυπνοι.** “Dogs are smart.” with **Οι γάτες είναι έξυπνες.** “Cats are smart.” Neuter plural: **Ο Τομ έχει γαλάζια μάτια.** “Tom has blue eyes.”",
    "The adjective normally comes before its noun, as in English: **Έχει ένα μικρό σπίτι.** “She has a small house.”",
    "When there is a vowel before the ending, the feminine is usually **-α**, not **-η**: **ωραίος**, but **Η ζωή είναι ωραία.** “Life is beautiful.”"
   ],
   "ex": [
    [
     "Ο Τομ είναι πολύ ψηλός.",
     "O Tom íne polí psilós. — Tom is very tall."
    ],
    [
     "Είμαι ψηλή.",
     "Íme psilí. — I am tall. (a woman speaking)"
    ],
    [
     "Έχει ένα μικρό σπίτι.",
     "Échi éna mikró spíti. — She has a small house."
    ],
    [
     "Οι σκύλοι είναι έξυπνοι.",
     "I skíli íne éxipni. — Dogs are smart."
    ],
    [
     "Οι γάτες είναι έξυπνες.",
     "I gátes íne éxipnes. — Cats are smart."
    ],
    [
     "Ο Τομ έχει γαλάζια μάτια.",
     "O Tom échi galázia mátia. — Tom has blue eyes."
    ]
   ],
   "drills": [
    [
     "Say in Greek: Tom is very tall.",
     [
      "Ο Τομ είναι πολύ ψηλός."
     ]
    ],
    [
     "Say in Greek: She has a small house.",
     [
      "Έχει ένα μικρό σπίτι.",
      "Αυτή έχει ένα μικρό σπίτι."
     ]
    ],
    [
     "Say in Greek: Cats are smart.",
     [
      "Οι γάτες είναι έξυπνες."
     ]
    ],
    [
     "Say in Greek: The neighbors are quiet.",
     [
      "Οι γείτονες είναι ήσυχοι."
     ]
    ],
    [
     "Say in Greek: Tom has blue eyes.",
     [
      "Ο Τομ έχει γαλάζια μάτια."
     ]
    ],
    [
     "Say in Greek: Life is beautiful.",
     [
      "Η ζωή είναι ωραία.",
      "Η ζωή είναι όμορφη."
     ]
    ]
   ],
   "mistake": [
    "Οι γάτες είναι έξυπνοι.",
    "Οι γάτες είναι έξυπνες.",
    "η γάτα is feminine, so the plural adjective ends in -ες."
   ]
  },
  "dialogue": {
   "title": "The new neighbour",
   "lines": [
    [
     "A",
     "Ποιος είναι αυτός;",
     "Pios íne aftós? — Who is he?"
    ],
    [
     "B",
     "Είναι ο καινούργιος μας γείτονας.",
     "Íne o kenoúryos mas yítonas. — He's our new neighbour."
    ],
    [
     "A",
     "Είναι πολύ ψηλός!",
     "Íne polí psilós! — He's very tall!"
    ],
    [
     "B",
     "Ναι, και έχει γκρίζα μαλλιά.",
     "Ne, ke échi gríza malliá. — Yes, and he has grey hair."
    ],
    [
     "A",
     "Έχει ένα μεγάλο σπίτι;",
     "Échi éna megálo spíti? — Does he have a big house?"
    ],
    [
     "B",
     "Όχι, το σπίτι είναι μικρό, αλλά ο κήπος είναι όμορφος.",
     "Óchi, to spíti íne mikró, allá o kípos íne ómorfos. — No, the house is small, but the garden is beautiful."
    ],
    [
     "A",
     "Και η γυναίκα του;",
     "Ke i yinéka tou? — And his wife?"
    ],
    [
     "B",
     "Είναι κοντή και έχει ξανθά μαλλιά. Και οι δύο είναι πολύ ήσυχοι.",
     "Íne kondí ke échi xanthá malliá. Ke i dío íne polí ísichi. — She's short and has blond hair. They are both very quiet."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the neighbour's hair?",
     "a": [
      "grey",
      "gray"
     ]
    },
    {
     "q": "What is small: the house or the garden?",
     "a": [
      "the house",
      "house"
     ]
    }
   ]
  },
  "text": {
   "title": "Ένα σπίτι δίπλα στη θάλασσα",
   "kind": "Article",
   "paras": [
    [
     "Υπάρχει ένα σπίτι δίπλα στη θάλασσα. Το σπίτι είναι μικρό, αλλά είναι πολύ όμορφο.",
     "Ipárchi éna spíti dípla sti thálassa. To spíti íne mikró, allá íne polí ómorfo. — There is a house next to the sea. The house is small, but it is very beautiful."
    ],
    [
     "Στο σπίτι μένει ο Νίκος. Είναι ψηλός και ήσυχος και έχει γκρίζα μαλλιά. Έχει έναν άσπρο σκύλο.",
     "Sto spíti méni o Níkos. Íne psilós ke ísichos ke échi gríza malliá. Échi énan áspro skílo. — Nikos lives in the house. He is tall and quiet and has grey hair. He has a white dog."
    ],
    [
     "Στον κήπο μεγαλώνουν μηλιές. Ο δρόμος είναι άδειος και η θάλασσα είναι ήρεμη.",
     "Ston kípo megalónoun miliés. O drómos íne ádios ke i thálassa íne íremi. — Apple trees grow in the garden. The road is empty and the sea is calm."
    ]
   ],
   "qs": [
    {
     "q": "Where is the house?",
     "a": [
      "next to the sea",
      "by the sea"
     ]
    },
    {
     "q": "What animal does Nikos have?",
     "a": [
      "a white dog",
      "a dog"
     ]
    },
    {
     "q": "What grows in the garden?",
     "a": [
      "apple trees"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 sentences describing a friend and the place where he or she lives.",
   "sub": "Say what your friend looks like, what he or she is like, and describe the house and the area. Check every adjective ending.",
   "use": [
    "ψηλός",
    "μάτια",
    "ήσυχος"
   ],
   "model": [
    "Ο φίλος μου ο Νίκος είναι ψηλός και ξανθός. Έχει γαλάζια μάτια. Είναι έξυπνος και πολύ ήσυχος. Η αδερφή του είναι κοντή και έχει μακριά μαλλιά. Το σπίτι τους είναι μικρό, αλλά έχει έναν όμορφο κήπο. Κοντά στο σπίτι υπάρχει μια λίμνη. Οι γείτονες είναι ήσυχοι. Μου αρέσει πολύ εκεί.",
    "Adjectives match every noun: ψηλός (he), κοντή (she), μικρό (house), ήσυχοι (neighbours)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal questions about the past: ρωτήσατε, ρώτησες",
  "goal": "Ask about the past politely with -ατε and informally with -ες, and switch between them.",
  "can": [
   "I can ask a guest Κοιμηθήκατε καλά; and a friend Κοιμήθηκες καλά;",
   "I can ask politely Ποιο βιβλίο διαβάσατε;",
   "I can change from polite σας to informal σου in the same conversation."
  ],
  "words": [
   [
    "ρώτησες",
    "you asked (informal)",
    "v",
    "rótises"
   ],
   [
    "ρωτήσατε",
    "you asked (polite or plural)",
    "v",
    "rotísate"
   ],
   [
    "κοιμήθηκες",
    "you slept (informal)",
    "v",
    "kimíthikes"
   ],
   [
    "κοιμηθήκατε",
    "you slept (polite or plural)",
    "v",
    "kimithíkate"
   ],
   [
    "έκανες",
    "you did (informal)",
    "v",
    "ékanes"
   ],
   [
    "κάνατε",
    "you did (polite or plural)",
    "v",
    "kánate"
   ],
   [
    "έδωσες",
    "you gave (informal)",
    "v",
    "édoses"
   ],
   [
    "δώσατε",
    "you gave (polite or plural)",
    "v",
    "dósate"
   ],
   [
    "διαβάσατε",
    "you read (past, polite or plural)",
    "v",
    "diavásate"
   ],
   [
    "βρήκατε",
    "you found (polite or plural)",
    "v",
    "vríkate"
   ],
   [
    "ψάχνατε",
    "you were looking for (polite or plural)",
    "v",
    "psáchnate"
   ],
   [
    "ταξίδι",
    "trip, journey",
    "n",
    "taxídi"
   ],
   [
    "παραλία",
    "beach",
    "n",
    "paralía"
   ]
  ],
  "grammar": {
   "title": "Polite and informal past: -ες or -ατε",
   "summary": "Κοιμήθηκες εδώ; asks a friend “Did you sleep here?”; Κοιμηθήκατε εδώ; asks a stranger, or several people.",
   "body": [
    "To one friend, the past ends in **-ες**: **Κοιμήθηκες εδώ;** To a stranger, an older person you do not know well, a customer, or several people, it ends in **-ατε**: **Κοιμηθήκατε εδώ;** Both mean “Did you sleep here?”",
    "In these forms the stress is on the third syllable from the end. The polite form has one syllable more, so the stress moves: **Τι τον ρώτησες;** but **Τι τον ρωτήσατε;** “What did you ask him?”",
    "The extra **έ-** at the beginning of short verbs is there to carry the stress. In the polite form it is not needed: **Τι της έδωσες;** “What did you give to her?” but **Τι μας δώσατε;** “What did you give us?” In the same way, **έκανες** becomes **κάνατε**.",
    "Change the small words too: **σου** for a friend, **σας** for polite address. **Πότε τελείωσες τις σπουδές σου;** “When did you finish your studies?” is informal because of both **-ες** and **σου**."
   ],
   "ex": [
    [
     "Κοιμήθηκες εδώ;",
     "Kimíthikes edó? — Did you sleep here? (to a friend)"
    ],
    [
     "Κοιμηθήκατε εδώ;",
     "Kimithíkate edó? — Did you sleep here? (polite or plural)"
    ],
    [
     "Τι τον ρώτησες;",
     "Ti ton rótises? — What did you ask him? (to a friend)"
    ],
    [
     "Τι τον ρωτήσατε;",
     "Ti ton rotísate? — What did you ask him? (polite or plural)"
    ],
    [
     "Ποιο βιβλίο διαβάσατε;",
     "Pio vivlío diavásate? — Which book did you read? (polite or plural)"
    ],
    [
     "Βρήκατε αυτό που ψάχνατε;",
     "Vríkate aftó pou psáchnate? — Did you find what you were looking for? (polite or plural)"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Greek: Did you sleep here?",
     [
      "Κοιμήθηκες εδώ;"
     ]
    ],
    [
     "Ask a stranger politely in Greek: Did you sleep here?",
     [
      "Κοιμηθήκατε εδώ;"
     ]
    ],
    [
     "Ask a friend in Greek: What did you ask him?",
     [
      "Τι τον ρώτησες;"
     ]
    ],
    [
     "Ask your teacher politely in Greek: What did you ask him?",
     [
      "Τι τον ρωτήσατε;"
     ]
    ],
    [
     "Ask an older stranger politely in Greek: Which book did you read?",
     [
      "Ποιο βιβλίο διαβάσατε;"
     ]
    ],
    [
     "Ask a friend in Greek: What did you do?",
     [
      "Τι έκανες;"
     ]
    ]
   ],
   "mistake": [
    "Τι τον ρώτησατε;",
    "Τι τον ρωτήσατε;",
    "The polite form has one more syllable, so the stress moves: it is never more than three syllables from the end."
   ]
  },
  "dialogue": {
   "title": "At the hotel: the receptionist (A) recognises an old friend (B)",
   "lines": [
    [
     "A",
     "Καλημέρα σας. Κοιμηθήκατε καλά;",
     "Kaliméra sas. Kimithíkate kalá? — Good morning. Did you sleep well? (polite)"
    ],
    [
     "B",
     "Ναι, πολύ καλά, ευχαριστώ.",
     "Ne, polí kalá, efcharistó. — Yes, very well, thank you."
    ],
    [
     "A",
     "Και τι κάνατε χθες;",
     "Ke ti kánate chthes? — And what did you do yesterday? (polite)"
    ],
    [
     "B",
     "Πήγα στην παραλία. Μαρία! Εσύ είσαι;",
     "Píga stin paralía. María! Esí íse? — I went to the beach. Maria! Is that you?"
    ],
    [
     "A",
     "Ναι, εγώ είμαι! Πώς ήταν το ταξίδι σου;",
     "Ne, egó íme! Pós ítan to taxídi sou? — Yes, it's me! How was your trip? (informal)"
    ],
    [
     "B",
     "Τέλειο. Εσύ τι έκανες χθες;",
     "Télio. Esí ti ékanes chthes? — Perfect. What did you do yesterday? (informal)"
    ],
    [
     "A",
     "Διάβασα ένα βιβλίο.",
     "Diávasa éna vivlío. — I read a book."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go yesterday?",
     "a": [
      "to the beach",
      "the beach"
     ]
    },
    {
     "q": "Why does A change to the informal form?",
     "a": [
      "They are friends.",
      "they know each other",
      "B is a friend"
     ]
    }
   ]
  },
  "text": {
   "title": "Two messages and one answer",
   "kind": "Letter",
   "paras": [
    [
     "Γεια σου, Μαρία! Πώς ήταν το ταξίδι σου στην Αυστραλία; Πού πήγες και τι έκανες;",
     "Ya sou, María! Pós ítan to taxídi sou stin Afstralía? Poú píyes ke ti ékanes? — Hi, Maria! How was your trip to Australia? Where did you go and what did you do? (to a friend)"
    ],
    [
     "Καλημέρα σας, κύριε. Πώς ήταν το ταξίδι σας; Πού πήγατε και τι κάνατε;",
     "Kaliméra sas, kírie. Pós ítan to taxídi sas? Poú pígate ke ti kánate? — Good morning, sir. How was your trip? Where did you go and what did you do? (to a teacher)"
    ],
    [
     "Γεια σου! Το ταξίδι μου ήταν τέλειο. Πήγα στην παραλία και κολύμπησα στη θάλασσα. Εσύ διάβασες το βιβλίο μου;",
     "Ya sou! To taxídi mou ítan télio. Píga stin paralía ke kolímbisa sti thálassa. Esí diávases to vivlío mou? — Hi! My trip was perfect. I went to the beach and swam in the sea. Did you read my book? (Maria’s answer)"
    ]
   ],
   "qs": [
    {
     "q": "Which message is formal, the first or the second?",
     "a": [
      "the second",
      "second"
     ]
    },
    {
     "q": "What did Maria do in the sea?",
     "a": [
      "She swam.",
      "swam",
      "she swam in the sea"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel reception. An older guest you do not know comes down in the morning. Ask whether the guest slept well.",
    "criteria": [
     "Uses the polite past form in -ατε (κοιμηθήκατε)",
     "Asks a complete question about how the guest slept"
    ],
    "model": [
     "Κοιμηθήκατε καλά;",
     "Kimithíkate kalá? — Did you sleep well?"
    ],
    "evidence": [
     "Κοιμηθήκατε εδώ;",
     "Kimithíkate edó? — Did you sleep here?"
    ]
   },
   {
    "prompt": "At a book club, ask your close friend which book he read; then turn to the visiting professor, whom you have never met, and ask her the same thing.",
    "criteria": [
     "Uses διάβασες with the friend",
     "Uses διαβάσατε with the professor",
     "Asks both people the same question"
    ],
    "model": [
     "Ποιο βιβλίο διάβασες; Ποιο βιβλίο διαβάσατε;",
     "Pio vivlío diávases? Pio vivlío diavásate? — Which book did you read? (friend) Which book did you read? (professor)"
    ],
    "evidence": [
     "Ποιο βιβλίο διαβάσατε;",
     "Pio vivlío diavásate? — Which book did you read?"
    ]
   },
   {
    "prompt": "You work in a shop. A customer you do not know is walking towards the exit. Ask whether she found what she was looking for.",
    "criteria": [
     "Uses the polite form βρήκατε",
     "Keeps the second verb polite too (ψάχνατε)"
    ],
    "model": [
     "Βρήκατε αυτό που ψάχνατε;",
     "Vríkate aftó pou psáchnate? — Did you find what you were looking for?"
    ],
    "evidence": [
     "Βρήκατε αυτό που ψάχνατε;",
     "Vríkate aftó pou psáchnate? — Did you find what you were looking for?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Πριν, όταν, αφού: telling a story in order",
  "goal": "Tell a story in sequence with before, when, after, while and as soon as.",
  "can": [
   "I can say Ήταν σκοτεινά όταν γύρισα σπίτι.",
   "I can use πριν with the form that follows να: πριν νυχτώσει.",
   "I can set the scene with καθώς or ενώ and the imperfect."
  ],
  "words": [
   [
    "όταν",
    "when",
    "conj",
    "ótan"
   ],
   [
    "πριν",
    "before; ago",
    "conj",
    "prin"
   ],
   [
    "προτού",
    "before",
    "conj",
    "protoú"
   ],
   [
    "αφού",
    "after; since",
    "conj",
    "afoú"
   ],
   [
    "καθώς",
    "as, while",
    "conj",
    "kathós"
   ],
   [
    "ενώ",
    "while; whereas",
    "conj",
    "enó"
   ],
   [
    "έπειτα",
    "then, afterwards",
    "adv",
    "épeita"
   ],
   [
    "τελικά",
    "in the end, finally",
    "adv",
    "teliká"
   ],
   [
    "νυχτώσει",
    "get dark (after πριν, να, θα)",
    "v",
    "nichtósi"
   ],
   [
    "σκοτεινά",
    "dark (it is dark)",
    "adv",
    "skotiná"
   ],
   [
    "γύρισα",
    "I came back",
    "v",
    "yírisa"
   ],
   [
    "χτύπησε",
    "rang; hit",
    "v",
    "chtípise"
   ],
   [
    "φοβήθηκα",
    "I got scared",
    "v",
    "fovíthika"
   ],
   [
    "βιαζόμουν",
    "I was in a hurry",
    "v",
    "viazómoun"
   ],
   [
    "ξενοδοχείο",
    "hotel",
    "n",
    "xenodocheío"
   ],
   [
    "ταξί",
    "taxi",
    "n",
    "taxí"
   ]
  ],
  "grammar": {
   "title": "Time clauses: before, when, after, while",
   "summary": "Καθώς έκανα μπάνιο, χτύπησε το τηλέφωνο. means “As I was taking a bath, the telephone rang.”",
   "body": [
    "**Όταν** means “when”. For a past event use the past: **Ήταν σκοτεινά όταν γύρισα σπίτι.** “It was dark when I got back home.” For one event in the future, use the form you know from **θα** and **να**, but without **θα**: **Θα χαρώ όταν τελειώσει.** “I’ll be glad when it’s over.”",
    "**Πριν** and **προτού** mean “before”. They take the same form as after **να**, even when the story is in the past. You do not need **να**: **Θέλω να φτάσω στο ξενοδοχείο πριν νυχτώσει.** “I want to reach the hotel before it gets dark.” **Ο Τομ με φίλησε, προτού φύγει.** “Tom kissed me before he left.”",
    "**Αφού** with the past can mean “after”: **Η μαϊμού ήπιε νερό αφού έφαγε μια μπανάνα.** “The monkey drank water after eating a banana.” **Μόλις** can mean “as soon as”: **Ο Θωμάς φοβήθηκε μόλις είδε το μαχαίρι του ληστή.** “Tom became scared as soon as he saw the robber’s knife.”",
    "For the background of a story, use **καθώς** or **ενώ** with the imperfect; the event that happens is in the aorist: **Καθώς έκανα μπάνιο, χτύπησε το τηλέφωνο.** Here **έκανα μπάνιο** was going on, and **χτύπησε** happened once.",
    "**Πριν από** with a length of time means “ago”: **Ο Τομ έφυγε πριν από τρεις ώρες.** “Tom left three hours ago.” With a clock time it means “before”: **Πρέπει να είμαι εκεί πριν από τις επτά.** “I have to be there before seven.”"
   ],
   "ex": [
    [
     "Ήταν σκοτεινά όταν γύρισα σπίτι.",
     "Ítan skotiná ótan yírisa spíti. — It was dark when I got back home."
    ],
    [
     "Θέλω να φτάσω στο ξενοδοχείο πριν νυχτώσει.",
     "Thélo na ftáso sto xenodochío prin nichtósi. — I want to reach the hotel before it gets dark."
    ],
    [
     "Ο Τομ με φίλησε, προτού φύγει.",
     "O Tom me fílise, protoú fíyi. — Tom kissed me before he left."
    ],
    [
     "Η μαϊμού ήπιε νερό αφού έφαγε μια μπανάνα.",
     "I maimoú ípie neró afoú éfaye mia banána. — The monkey drank water after eating a banana."
    ],
    [
     "Καθώς έκανα μπάνιο, χτύπησε το τηλέφωνο.",
     "Kathós ékana bánio, chtípise to tiléfono. — As I was taking a bath, the telephone rang."
    ],
    [
     "Ο Τομ έφυγε πριν από τρεις ώρες.",
     "O Tom éfiye prin apó tris óres. — Tom left three hours ago."
    ]
   ],
   "drills": [
    [
     "Say in Greek: It was dark when I got back home.",
     [
      "Ήταν σκοτεινά όταν γύρισα σπίτι.",
      "Ήταν σκοτεινά όταν γύρισα στο σπίτι."
     ]
    ],
    [
     "Say in Greek: I want to reach the hotel before it gets dark.",
     [
      "Θέλω να φτάσω στο ξενοδοχείο πριν νυχτώσει.",
      "Θέλω να φτάσω στο ξενοδοχείο προτού νυχτώσει."
     ]
    ],
    [
     "Say in Greek: Tom left three hours ago.",
     [
      "Ο Τομ έφυγε πριν από τρεις ώρες.",
      "Ο Τομ έφυγε πριν τρεις ώρες."
     ]
    ],
    [
     "Say in Greek, starting with Καθώς: As I was taking a bath, the telephone rang.",
     [
      "Καθώς έκανα μπάνιο, χτύπησε το τηλέφωνο."
     ]
    ],
    [
     "Say in Greek, using φοβήθηκα: I was frightened when I saw it.",
     [
      "Φοβήθηκα όταν το είδα."
     ]
    ],
    [
     "Say in Greek: I have to be there before seven.",
     [
      "Πρέπει να είμαι εκεί πριν από τις επτά.",
      "Πρέπει να είμαι εκεί πριν από τις εφτά."
     ]
    ]
   ],
   "mistake": [
    "Ο Τομ με φίλησε, προτού έφυγε.",
    "Ο Τομ με φίλησε, προτού φύγει.",
    "After πριν and προτού use the form φύγει, as after να, even for the past."
   ]
  },
  "dialogue": {
   "title": "Why were you so late?",
   "lines": [
    [
     "A",
     "Γιατί άργησες χθες;",
     "Yatí áryises chthes? — Why were you late yesterday?"
    ],
    [
     "B",
     "Έφυγα νωρίς από το γραφείο, αλλά έχασα το τρένο.",
     "Éfiga norís apó to grafío, allá échasa to tréno. — I left the office early, but I missed the train."
    ],
    [
     "A",
     "Και τι έκανες έπειτα;",
     "Ke ti ékanes épita? — And what did you do then?"
    ],
    [
     "B",
     "Καθώς βιαζόμουν, έπρεπε να πάρω ένα ταξί.",
     "Kathós viazómoun, éprepe na páro éna taxí. — As I was in a hurry, I had to take a taxi."
    ],
    [
     "A",
     "Έφτασες στο ξενοδοχείο πριν νυχτώσει;",
     "Éftases sto xenodochío prin nichtósi? — Did you get to the hotel before it got dark?"
    ],
    [
     "B",
     "Όχι, ήταν σκοτεινά όταν έφτασα.",
     "Óchi, ítan skotiná ótan éftasa. — No, it was dark when I arrived."
    ],
    [
     "A",
     "Και γιατί δεν με πήρες τηλέφωνο;",
     "Ke yatí den me píres tiléfono? — And why didn't you call?"
    ],
    [
     "B",
     "Ήμουν πολύ κουρασμένος. Κοιμήθηκα μόλις έφτασα!",
     "Ímoun polí kourasménos. Kimíthika mólis éftasa! — I was very tired. I fell asleep as soon as I arrived!"
    ]
   ],
   "qs": [
    {
     "q": "What did B have to take because of the hurry?",
     "a": [
      "a taxi",
      "taxi"
     ]
    },
    {
     "q": "Was it dark when B arrived?",
     "a": [
      "yes",
      "Yes, it was dark."
     ]
    }
   ]
  },
  "text": {
   "title": "Ένα μικρό λάθος",
   "kind": "Story",
   "paras": [
    [
     "Νόμιζα πως ήταν Δευτέρα. Ενώ έκανα μπάνιο, χτύπησε το τηλέφωνο. Όταν βγήκα από το μπάνιο, είχε σταματήσει.",
     "Nómiza pos ítan Deftéra. Enó ékana bánio, chtípise to tiléfono. Ótan vyíka apó to bánio, íche stamatísi. — I thought it was Monday. While I was taking a bath, the telephone rang. When I got out of the bath, it had stopped."
    ],
    [
     "Αφού ήπια τον καφέ μου, έφυγα για τη δουλειά. Καθώς περίμενα το λεωφορείο, άρχισε να βρέχει.",
     "Afoú ípia ton kafé mou, éfiga ya ti douliá. Kathós perímena to leoforío, árchise na vréchi. — After I drank my coffee, I left for work. As I was waiting for the bus, it started to rain."
    ],
    [
     "Τελικά έφτασα στο γραφείο, αλλά η πόρτα ήταν κλειδωμένη. Μόλις είδα την ημερομηνία, κατάλαβα το λάθος μου. Ήταν Κυριακή!",
     "Teliká éftasa sto grafío, allá i pórta ítan klidoméni. Mólis ída tin imerominía, katálava to láthos mou. Ítan Kiriakí! — In the end I got to the office, but the door was locked. As soon as I saw the date, I understood my mistake. It was Sunday!"
    ]
   ],
   "qs": [
    {
     "q": "What happened while the narrator was taking a bath?",
     "a": [
      "The telephone rang.",
      "the phone rang"
     ]
    },
    {
     "q": "What day was it really?",
     "a": [
      "Sunday",
      "it was Sunday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about a journey that did not go as planned. Tell the events in order.",
   "sub": "Use πριν, όταν, καθώς or ενώ, μόλις or αφού; background in the imperfect, events in the aorist.",
   "use": [
    "όταν",
    "πριν",
    "τελικά"
   ],
   "model": [
    "Χθες έφυγα από το σπίτι νωρίς, γιατί ήθελα να φτάσω στο ξενοδοχείο πριν νυχτώσει. Όταν έφτασα στον σταθμό, το τρένο είχε ήδη φύγει. Καθώς περίμενα, διάβαζα το βιβλίο μου. Έπειτα πήρα το λεωφορείο. Ενώ ήμουν στο λεωφορείο, άρχισε να βρέχει πολύ. Όταν έφτασα στην πόλη, ήταν σκοτεινά και ο δρόμος ήταν άδειος. Φοβήθηκα λίγο, γιατί δεν ήξερα κανέναν σε αυτή την πόλη. Τελικά βρήκα ένα ταξί. Μόλις έφτασα στο ξενοδοχείο, τηλεφώνησα στη μητέρα μου. Αφού έφαγα κάτι, πήγα να κοιμηθώ. Κοιμήθηκα σαν πέτρα.",
    "Each step has its own time word; the imperfect (περίμενα, διάβαζα) sets the scene and the aorist moves the story on."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Αν και, μολονότι, παρά: although and in spite of",
  "goal": "Concede a point and contrast it with another, using clauses and nouns.",
  "can": [
   "I can use αν και and μολονότι with a fact.",
   "I can use ακόμα κι αν for a possibility that changes nothing.",
   "I can use παρά with a noun: παρά τη βροχή."
  ],
  "words": [
   [
    "αν και",
    "although",
    "conj",
    "an ke"
   ],
   [
    "μολονότι",
    "although (formal)",
    "conj",
    "molonóti"
   ],
   [
    "ακόμα κι αν",
    "even if",
    "conj",
    "akóma ki an"
   ],
   [
    "όμως",
    "however, but",
    "conj",
    "ómos"
   ],
   [
    "παχαίνω",
    "I put on weight",
    "v",
    "pachéno"
   ],
   [
    "γλυκά",
    "sweets",
    "n",
    "glyká"
   ],
   [
    "συνέχεια",
    "all the time, continuously",
    "adv",
    "sinéchia"
   ],
   [
    "πραγματικά",
    "really",
    "adv",
    "pragmatiká"
   ],
   [
    "ζήτησε συγγνώμη",
    "he or she apologised",
    "v",
    "zítise signómi"
   ],
   [
    "έξαλλος",
    "furious",
    "adj",
    "éxallos"
   ],
   [
    "κάπνιζα",
    "I used to smoke",
    "v",
    "kápniza"
   ],
   [
    "κόψει",
    "given up, cut (perfect form)",
    "v",
    "kópsi"
   ],
   [
    "επώνυμο",
    "branded",
    "adj",
    "epónymo"
   ],
   [
    "χύμα",
    "loose, in bulk",
    "adv",
    "chýma"
   ],
   [
    "φτωχός",
    "poor",
    "adj",
    "ftochós"
   ],
   [
    "δουλευταράς",
    "hard worker",
    "n",
    "douleftarás"
   ]
  ],
  "grammar": {
   "title": "Concession: αν και, ακόμα κι αν, παρά",
   "summary": "Βγήκαμε έξω παρά τη βροχή. means “We went out in spite of the rain.”",
   "body": [
    "**Αν και** introduces a fact that does not lead to the expected result: **Δεν παχαίνω αν και τρώω πολλά γλυκά.** “I don’t gain weight although I eat many sweets.” The clause can also come first: **Αν και έζησε στη Γαλλία για πολλά χρόνια, δεν έμαθε ποτέ πραγματικά να μιλάει γαλλικά.**",
    "**Μολονότι** has the same meaning and is more formal: **Την βλέπω συνέχεια, μολονότι ποτέ δεν της μιλάω.** **Παρόλο που** means the same too: **Παρόλο που ζήτησε συγγνώμη, είμαι ακόμα έξαλλος.** “Even though he apologized, I’m still furious.”",
    "**Ακόμα κι αν** is different: it presents something that may or may not happen. **Ακόμα κι αν τρέξεις, δεν θα με πιάσεις.** “Even if you run, you won’t catch me.” Nobody has run yet.",
    "Before a noun, use **παρά** with the accusative: **Βγήκαμε έξω παρά τη βροχή.** When two choices are compared, the same word means “than”: **Περισσότερο μου αρέσει το κόκκινο παρά το λευκό κρασί.** “I like red wine more than white.”",
    "**Όμως** often stands after the word it contrasts: **Παλιά, κάπνιζα πολύ, τώρα όμως το έχω κόψει.** “I used to smoke a lot, but now I have given it up.” **Ενώ** sets two facts side by side: **Το επώνυμο κρασί είναι ακριβό, ενώ το χύμα φθηνό.**"
   ],
   "ex": [
    [
     "Δεν παχαίνω αν και τρώω πολλά γλυκά.",
     "Den pachéno an ke tróo pollá gliká. — I don't gain weight although I eat many sweets."
    ],
    [
     "Την βλέπω συνέχεια, μολονότι ποτέ δεν της μιλάω.",
     "Tin vlépo sinéchia, molonóti poté den tis miláo. — I see her all the time, although I never talk to her."
    ],
    [
     "Παρόλο που ζήτησε συγγνώμη, είμαι ακόμα έξαλλος.",
     "Parólo pou zítise signómi, íme akóma éxallos. — Even though he apologized, I'm still furious."
    ],
    [
     "Ακόμα κι αν τρέξεις, δεν θα με πιάσεις.",
     "Akóma ki an tréxis, den tha me piásis. — Even if you run, you won't catch me."
    ],
    [
     "Βγήκαμε έξω παρά τη βροχή.",
     "Vyíkame éxo pará ti vrochí. — We went out in spite of the rain."
    ],
    [
     "Παλιά, κάπνιζα πολύ, τώρα όμως το έχω κόψει.",
     "Paliá, kápniza polí, tóra ómos to écho kópsi. — I used to smoke a lot, but I have given up smoking now."
    ]
   ],
   "drills": [
    [
     "Say in Greek, using παρά: We went out in spite of the rain.",
     [
      "Βγήκαμε έξω παρά τη βροχή.",
      "Βγήκαμε παρά τη βροχή."
     ]
    ],
    [
     "Say in Greek, using αν και: I don't gain weight although I eat many sweets.",
     [
      "Δεν παχαίνω αν και τρώω πολλά γλυκά.",
      "Αν και τρώω πολλά γλυκά, δεν παχαίνω."
     ]
    ],
    [
     "Say in Greek, to a friend: Even if you run, you won't catch me.",
     [
      "Ακόμα κι αν τρέξεις, δεν θα με πιάσεις.",
      "Ακόμη κι αν τρέξεις, δεν θα με πιάσεις."
     ]
    ],
    [
     "Say in Greek, with παρόλο που (a man speaking): Even though he apologized, I'm still furious.",
     [
      "Παρόλο που ζήτησε συγγνώμη, είμαι ακόμα έξαλλος."
     ]
    ],
    [
     "Say in Greek, using ενώ: Branded wine is expensive, while wine in bulk is cheap.",
     [
      "Το επώνυμο κρασί είναι ακριβό, ενώ το χύμα φθηνό.",
      "Το επώνυμο κρασί είναι ακριβό, ενώ το χύμα είναι φθηνό."
     ]
    ]
   ],
   "mistake": [
    "Βγήκαμε έξω αν και τη βροχή.",
    "Βγήκαμε έξω παρά τη βροχή.",
    "Αν και introduces a clause; before a noun use παρά with the accusative."
   ]
  },
  "dialogue": {
   "title": "Still angry",
   "lines": [
    [
     "A",
     "Γιατί είσαι τόσο έξαλλος;",
     "Yatí íse tóso éxallos? — Why are you so furious?"
    ],
    [
     "B",
     "Ο Τομ ξέχασε το ραντεβού μας.",
     "O Tom xéchase to randevoú mas. — Tom forgot our appointment."
    ],
    [
     "A",
     "Δεν ζήτησε συγγνώμη;",
     "Den zítise signómi? — Didn't he apologise?"
    ],
    [
     "B",
     "Παρόλο που ζήτησε συγγνώμη, είμαι ακόμα έξαλλος.",
     "Parólo pou zítise signómi, íme akóma éxallos. — Even though he apologised, I'm still furious."
    ],
    [
     "A",
     "Ακόμα κι αν έχεις δίκιο, πρέπει να του μιλήσεις.",
     "Akóma ki an échis díkio, prépi na tou milísis. — Even if you're right, you must talk to him."
    ],
    [
     "B",
     "Θα του μιλήσω, αν και δεν θέλω.",
     "Tha tou milíso, an ke den thélo. — I'll talk to him, although I don't want to."
    ],
    [
     "A",
     "Ωραία. Πάμε έξω τώρα;",
     "Oréa. Páme éxo tóra? — Good. Shall we go out now?"
    ],
    [
     "B",
     "Ναι, ας πάμε έξω παρά τη βροχή.",
     "Ne, as páme éxo pará ti vrochí. — Yes, let's go out in spite of the rain."
    ]
   ],
   "qs": [
    {
     "q": "Did Tom apologise?",
     "a": [
      "yes",
      "Yes, he did."
     ]
    },
    {
     "q": "What will B do although he does not want to?",
     "a": [
      "talk to Tom",
      "He will talk to Tom."
     ]
    }
   ]
  },
  "text": {
   "title": "Ο γείτονάς μου",
   "kind": "Story",
   "paras": [
    [
     "Ο γείτονάς μου είναι φτωχός, όμως είναι δουλευταράς. Αν και δουλεύει κάθε μέρα, δεν έχει πολλά χρήματα.",
     "O yítonás mou íne ftochós, ómos íne douleftarás. An ke doulévi káthe méra, den échi pollá chrímata. — My neighbour is poor, but he is a hard worker. Although he works every day, he does not have much money."
    ],
    [
     "Παλιά κάπνιζε πολύ, τώρα όμως το έχει κόψει. Ακόμα κι αν του δώσεις ένα τσιγάρο, δεν θα το πάρει.",
     "Paliá kápnize polí, tóra ómos to échi kópsi. Akóma ki an tou dósis éna tsigáro, den tha to pári. — He used to smoke a lot, but now he has given it up. Even if you give him a cigarette, he will not take it."
    ],
    [
     "Του αρέσει το κρασί. Το επώνυμο κρασί είναι ακριβό, ενώ το χύμα φθηνό. Παρά τα προβλήματά του, είναι ευτυχισμένος.",
     "Tou arési to krasí. To epónimo krasí íne akrivó, enó to chíma fthinó. Pará ta provlímatá tou, íne eftichisménos. — He likes wine. Branded wine is expensive, while wine in bulk is cheap. In spite of his problems, he is happy."
    ]
   ],
   "qs": [
    {
     "q": "What has the neighbour given up?",
     "a": [
      "smoking",
      "cigarettes"
     ]
    },
    {
     "q": "Is he unhappy because of his problems?",
     "a": [
      "no",
      "No, he is happy."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Εξαιτίας, γι’ αυτό, τόσο … που: cause and effect",
  "goal": "Link causes and results across sentences, with nouns, clauses and verbs of causing.",
  "can": [
   "I can use εξαιτίας and λόγω with the genitive.",
   "I can introduce a result with γι’ αυτό or τόσο … που.",
   "I can say what caused something with προκαλώ."
  ],
  "words": [
   [
    "εξαιτίας",
    "because of",
    "prep",
    "exaitías"
   ],
   [
    "γι' αυτό",
    "that's why, so",
    "phrase",
    "y' aftó"
   ],
   [
    "τόσο … που",
    "so … that",
    "phrase",
    "tóso … pou"
   ],
   [
    "ως αποτέλεσμα",
    "as a result",
    "phrase",
    "os apotélesma"
   ],
   [
    "θόρυβος",
    "noise",
    "n",
    "thóryvos"
   ],
   [
    "αρρώστησα",
    "I fell ill",
    "v",
    "arróstisa"
   ],
   [
    "επικίνδυνοι",
    "dangerous (masculine plural)",
    "adj",
    "epikíndini"
   ],
   [
    "παγετού",
    "of the frost",
    "n",
    "payetoú"
   ],
   [
    "προκαλεί",
    "causes",
    "v",
    "prokalí"
   ],
   [
    "προκάλεσε",
    "caused",
    "v",
    "prokálese"
   ],
   [
    "ζημιά",
    "damage",
    "n",
    "zimiá"
   ],
   [
    "τυφώνας",
    "typhoon, hurricane",
    "n",
    "tyfónas"
   ],
   [
    "κεραυνού",
    "of the lightning bolt",
    "n",
    "keravnoú"
   ],
   [
    "φωτιά",
    "fire",
    "n",
    "fotiá"
   ],
   [
    "σεισμούς",
    "earthquakes (accusative)",
    "n",
    "sismoús"
   ],
   [
    "χαμηλή",
    "low (feminine)",
    "adj",
    "chamilí"
   ]
  ],
  "grammar": {
   "title": "Cause and result: εξαιτίας, γι’ αυτό, τόσο … που",
   "summary": "Δεν μπορώ να κοιμηθώ εξαιτίας του θορύβου. means “I cannot sleep because of the noise.”",
   "body": [
    "**Εξαιτίας** comes before a noun in the genitive: **Δεν μπορώ να κοιμηθώ εξαιτίας του θορύβου.** With a person, use **μου, σου, του …**: **Εξαιτίας σου αρρώστησα.** “Because of you I got ill.” **Λόγω** also takes the genitive: **Οι δρόμοι είναι επικίνδυνοι λόγω του παγετού.** “The streets are dangerous due to the frost.”",
    "**Γι’ αυτό** introduces the result, so the cause comes first: **Χάθηκε, γι’ αυτό κλαίει.** “She’s lost, that’s why she’s crying.” Before a noun the same words mean “about this”: **γι’ αυτό το θέμα**, “about this matter”.",
    "**Τόσο** + adjective + **που** gives a degree and its result. **Τόσο** does not change here, but the adjective does: **Ο καιρός είναι τόσο κρύος που δεν νιώθω τα χέρια μου.** but **Η πόρτα στο κελάρι ήταν τόσο χαμηλή που έπρεπε να σκύψω για να μπω.** “The door to the cellar was so low that I had to bend over to enter.”",
    "With the verb **προκαλώ** the cause is the subject: **Τι προκαλεί τους σεισμούς;** “What causes earthquakes?” **Ο τυφώνας δεν προκάλεσε καμία ζημιά.** “The typhoon did not cause any damage.”",
    "In reports, use **ως αποτέλεσμα** with the genitive: **Ως αποτέλεσμα της ρύπανσης, η λίμνη είναι χωρίς καμία μορφή ζωής.** “As a result of pollution, the lake is without any form of life.”"
   ],
   "ex": [
    [
     "Δεν μπορώ να κοιμηθώ εξαιτίας του θορύβου.",
     "Den boró na kimithó exetías tou thorívou. — I cannot sleep because of the noise."
    ],
    [
     "Οι δρόμοι είναι επικίνδυνοι λόγω του παγετού.",
     "I drómi íne epikíndini lógo tou payetoú. — The streets are dangerous due to the frost."
    ],
    [
     "Χάθηκε, γι' αυτό κλαίει.",
     "Cháthike, y' aftó kléi. — She's lost, that's why she's crying."
    ],
    [
     "Ο καιρός είναι τόσο κρύος που δεν νιώθω τα χέρια μου.",
     "O kerós íne tóso kríos pou den niótho ta chéria mou. — The weather is so cold that I can't feel my hands."
    ],
    [
     "Ο τυφώνας δεν προκάλεσε καμία ζημιά.",
     "O tifónas den prokálese kamía zimiá. — The typhoon did not cause any damage."
    ],
    [
     "Ως αποτέλεσμα της ρύπανσης, η λίμνη είναι χωρίς καμία μορφή ζωής.",
     "Os apotélesma tis rípansis, i límni íne chorís kamía morfí zoís. — As a result of pollution, the lake is without any form of life."
    ]
   ],
   "drills": [
    [
     "Say in Greek, using εξαιτίας: I cannot sleep because of the noise.",
     [
      "Δεν μπορώ να κοιμηθώ εξαιτίας του θορύβου."
     ]
    ],
    [
     "Say in Greek, using λόγω: The streets are dangerous due to the frost.",
     [
      "Οι δρόμοι είναι επικίνδυνοι λόγω του παγετού."
     ]
    ],
    [
     "Say in Greek, using χάθηκε: She's lost, that's why she's crying.",
     [
      "Χάθηκε, γι' αυτό κλαίει."
     ]
    ],
    [
     "Say in Greek: What causes earthquakes?",
     [
      "Τι προκαλεί τους σεισμούς;"
     ]
    ],
    [
     "Say in Greek: The typhoon did not cause any damage.",
     [
      "Ο τυφώνας δεν προκάλεσε καμία ζημιά."
     ]
    ],
    [
     "Say in Greek, starting with Ο καιρός: The weather is so cold that I can't feel my hands.",
     [
      "Ο καιρός είναι τόσο κρύος που δεν νιώθω τα χέρια μου."
     ]
    ]
   ],
   "mistake": [
    "Δεν μπορώ να κοιμηθώ εξαιτίας τον θόρυβο.",
    "Δεν μπορώ να κοιμηθώ εξαιτίας του θορύβου.",
    "Εξαιτίας takes the genitive (του θορύβου), not the accusative."
   ]
  },
  "dialogue": {
   "title": "After a bad night",
   "lines": [
    [
     "A",
     "Είσαι κουρασμένη. Τι συνέβη;",
     "Íse kourasméni. Ti sinévi? — You're tired. What happened?"
    ],
    [
     "B",
     "Δεν κοιμήθηκα καθόλου εξαιτίας του θορύβου.",
     "Den kimíthika kathólou exetías tou thorívou. — I didn't sleep at all because of the noise."
    ],
    [
     "A",
     "Τι προκάλεσε τον θόρυβο;",
     "Ti prokálese ton thórivo? — What caused the noise?"
    ],
    [
     "B",
     "Ο αέρας. Ήταν τόσο δυνατός που έσπασε ένα παράθυρο.",
     "O aéras. Ítan tóso dinatós pou éspase éna paráthiro. — The wind. It was so strong that a window broke."
    ],
    [
     "A",
     "Υπάρχει άλλη ζημιά;",
     "Ipárchi álli zimiá? — Is there any other damage?"
    ],
    [
     "B",
     "Ένα δέντρο πήρε φωτιά εξαιτίας του κεραυνού, γι' αυτό κάλεσα την πυροσβεστική.",
     "Éna déndro píre fotiá exetías tou keravnoú, y' aftó kálesa tin pirosvestikí. — A tree caught fire because of the lightning, so I called the fire department."
    ],
    [
     "A",
     "Θα πας στη δουλειά σήμερα;",
     "Tha pas sti douliá símera? — Will you go to work today?"
    ],
    [
     "B",
     "Όχι. Οι δρόμοι είναι επικίνδυνοι λόγω του παγετού.",
     "Óchi. I drómi íne epikíndini lógo tou payetoú. — No. The streets are dangerous due to the frost."
    ]
   ],
   "qs": [
    {
     "q": "What caused the noise?",
     "a": [
      "the wind",
      "wind"
     ]
    },
    {
     "q": "Why are the streets dangerous?",
     "a": [
      "because of the frost",
      "frost",
      "the frost"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 100–130 words to a friend abroad about a night of bad weather in your town: what happened, why, and what the results are today.",
   "sub": "Use εξαιτίας or λόγω with the genitive, γι’ αυτό, and τόσο … που; give at least three results.",
   "use": [
    "εξαιτίας",
    "ζημιά",
    "φωτιά"
   ],
   "model": [
    "Χθες το βράδυ είχαμε πολύ κακό καιρό στην πόλη μας. Ο αέρας ήταν τόσο δυνατός που κανείς δεν βγήκε έξω. Εγώ δεν κοιμήθηκα καθόλου εξαιτίας του θορύβου. Ένα δέντρο πήρε φωτιά εξαιτίας του κεραυνού, γι' αυτό κάλεσα την πυροσβεστική. Ευτυχώς ο αέρας δεν προκάλεσε μεγάλη ζημιά στα σπίτια. Σήμερα όμως οι δρόμοι είναι επικίνδυνοι λόγω του παγετού. Δεν υπάρχουν λεωφορεία, γι' αυτό πήγα στη δουλειά με τα πόδια. Το γραφείο ήταν άδειο, γιατί όλοι οι άλλοι έμειναν σπίτι. Ο καιρός είναι τόσο κρύος που δεν νιώθω τα χέρια μου. Πολλά παιδιά είναι άρρωστα και το σχολείο είναι κλειστό. Νομίζω ότι αύριο θα μείνω κι εγώ στο σπίτι, γιατί ίσως χιονίσει. Εσύ τι κάνεις; Τι καιρό κάνει εκεί;",
    "Causes come as nouns (του θορύβου, του κεραυνού, του παγετού) and results with γι’ αυτό and τόσο … που."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Μου ζήτησε να: reporting requests, advice and promises",
  "goal": "Report what people told, asked, advised or promised someone to do.",
  "can": [
   "I can report an order or request: Ο Τομ μου ζήτησε να ….",
   "I can report a negative request with να μη(ν).",
   "I can keep είπε να and είπε ότι apart."
  ],
  "words": [
   [
    "ζήτησα",
    "I asked for, requested",
    "v",
    "zítisa"
   ],
   [
    "ζήτησε",
    "he or she asked for, requested",
    "v",
    "zítise"
   ],
   [
    "συμβουλεύεις",
    "you advise",
    "v",
    "simvoulévis"
   ],
   [
    "συμβούλευσε",
    "he or she advised",
    "v",
    "simvoúlefse"
   ],
   [
    "συμβουλή",
    "piece of advice",
    "n",
    "symvoulí"
   ],
   [
    "υπόσχομαι",
    "I promise",
    "v",
    "ypóschomai"
   ],
   [
    "υποσχέθηκε",
    "he or she promised",
    "v",
    "iposchéthike"
   ],
   [
    "παρακάλεσε",
    "he or she begged, asked",
    "v",
    "parakálese"
   ],
   [
    "υπερασπιστώ",
    "defend (after να, θα)",
    "v",
    "iperaspistó"
   ],
   [
    "σηκωθεί",
    "get up (after να, θα)",
    "v",
    "sikothí"
   ],
   [
    "ελέγξει",
    "check (after να, θα)",
    "v",
    "elénxi"
   ],
   [
    "σχεδιάσω",
    "draw (after να, θα)",
    "v",
    "schediáso"
   ],
   [
    "χάρτη",
    "map (accusative)",
    "n",
    "chárti"
   ],
   [
    "μαθητές",
    "pupils",
    "n",
    "mathités"
   ],
   [
    "ησυχία",
    "quiet, silence",
    "n",
    "isychía"
   ],
   [
    "ακολούθησε",
    "he or she followed",
    "v",
    "akoloúthise"
   ]
  ],
  "grammar": {
   "title": "Reported requests, advice and promises with να",
   "summary": "Ο Τομ μου ζήτησε να σχεδιάσω έναν χάρτη. means “Tom asked me to draw a map.”",
   "body": [
    "After **είπε**, the next word decides the meaning. **Να** reports an order: **Ο Τομ είπε στη Μαίρη να σηκωθεί.** “Tom told Mary to stand up.” **Ότι** or **πως** reports a statement: **Η Μαίρη είπε ότι μπορεί να το πάρει.** “Mary said she could take it.”",
    "Greek has no infinitive here, so the verb after **να** shows who is to act. In **Ο Τομ μου ζήτησε να σχεδιάσω έναν χάρτη.** Tom asked, but **σχεδιάσω** is “I”. In **Υποσχέθηκε να το ελέγξει.** “She promised she’ll check on it” the same person promises and checks.",
    "The negative is **να μη(ν)**, never **να δεν**: **Σου ζήτησα να μην πας εκεί.** “I asked you not to go there.” **Ο Τομ μας είπε να μη φοβόμαστε.** “Tom told us not to be afraid.”",
    "Learn how each verb marks the person. You ask something **από** somebody: **Ζήτησα από τον Τομ να κλείσει την πόρτα.** You say something **σε** somebody: **Είπε στους μαθητές να κάνουν ησυχία.** **Συμβουλεύω** takes a direct object: **Τον συμβούλευσε να πάρει το φάρμακο.** “She advised him to take the medicine.”"
   ],
   "ex": [
    [
     "Ο Τομ είπε στη Μαίρη να σηκωθεί.",
     "O Tom ípe sti Méri na sikothí. — Tom told Mary to stand up."
    ],
    [
     "Σου ζήτησα να μην πας εκεί.",
     "Sou zítisa na min pas ekí. — I asked you not to go there."
    ],
    [
     "Ζήτησα από τον Τομ να κλείσει την πόρτα.",
     "Zítisa apó ton Tom na klísi tin pórta. — I asked Tom to close the door."
    ],
    [
     "Τον συμβούλευσε να πάρει το φάρμακο.",
     "Ton simvoúlefse na pári to fármako. — She advised him to take the medicine."
    ],
    [
     "Υποσχέθηκε να το ελέγξει.",
     "Iposchéthike na to elénxi. — She promised she'll check on it."
    ],
    [
     "Με παρακάλεσε να τον υπερασπιστώ.",
     "Me parakálese na ton iperaspistó. — He begged me to defend him."
    ]
   ],
   "drills": [
    [
     "Say in Greek, with σηκωθεί: Tom told Mary to stand up.",
     [
      "Ο Τομ είπε στη Μαίρη να σηκωθεί."
     ]
    ],
    [
     "Say in Greek, to a friend: I asked you not to go there.",
     [
      "Σου ζήτησα να μην πας εκεί."
     ]
    ],
    [
     "Say in Greek, with ζήτησα από: I asked Tom to close the door.",
     [
      "Ζήτησα από τον Τομ να κλείσει την πόρτα."
     ]
    ],
    [
     "Say in Greek, with συμβούλευσε: She advised him to take the medicine.",
     [
      "Τον συμβούλευσε να πάρει το φάρμακο.",
      "Αυτή τον συμβούλευσε να πάρει το φάρμακο."
     ]
    ],
    [
     "Say in Greek, with ησυχία: He told the students to be quiet.",
     [
      "Είπε στους μαθητές να κάνουν ησυχία."
     ]
    ],
    [
     "Say in Greek: Tom told us not to be afraid.",
     [
      "Ο Τομ μας είπε να μη φοβόμαστε.",
      "Ο Τομ μας είπε να μην φοβόμαστε."
     ]
    ]
   ],
   "mistake": [
    "Σου ζήτησα να δεν πας εκεί.",
    "Σου ζήτησα να μην πας εκεί.",
    "After να, “not” is μη(ν), not δεν."
   ]
  },
  "dialogue": {
   "title": "Doctor’s orders",
   "lines": [
    [
     "A",
     "Τι σου είπε ο γιατρός;",
     "Ti sou ípe o yatrós? — What did the doctor tell you?"
    ],
    [
     "B",
     "Μου είπε να πάρω το φάρμακο και να μείνω σπίτι.",
     "Mou ípe na páro to fármako ke na míno spíti. — He told me to take the medicine and stay home."
    ],
    [
     "A",
     "Είπε ότι είναι κάτι σοβαρό;",
     "Ípe óti íne káti sovaró? — Did he say it's something serious?"
    ],
    [
     "B",
     "Όχι. Μου ζήτησε να μην ανησυχώ.",
     "Óchi. Mou zítise na min anisichó. — No. He asked me not to worry."
    ],
    [
     "A",
     "Και η δουλειά; Έχεις συνάντηση αύριο.",
     "Ke i douliá? Échis sinándisi ávrio. — And work? You have a meeting tomorrow."
    ],
    [
     "B",
     "Ζήτησα από τον Τομ να πάει στη συνάντηση. Υποσχέθηκε να είναι εκεί.",
     "Zítisa apó ton Tom na pái sti sinándisi. Iposchéthike na íne ekí. — I asked Tom to go to the meeting. He promised to be there."
    ],
    [
     "A",
     "Ωραία. Τι άλλο σε συμβούλευσε ο γιατρός;",
     "Oréa. Ti állo se simvoúlefse o yatrós? — Good. What else did the doctor advise you?"
    ],
    [
     "B",
     "Με συμβούλευσε να κοιμηθώ. Καληνύχτα!",
     "Me simvoúlefse na kimithó. Kaliníchta! — He advised me to sleep. Good night!"
    ]
   ],
   "qs": [
    {
     "q": "Who will go to the meeting?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What did the doctor ask B not to do?",
     "a": [
      "worry",
      "not to worry"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Τοις εκατό, αυξάνεται, μειώνεται: figures and trends",
  "goal": "Describe shares, averages, dimensions and change over time precisely.",
  "can": [
   "I can report a rise with έχουν ανέβει … τοις εκατό.",
   "I can give a share: το ένα τρίτο των, η πλειοψηφία των.",
   "I can keep αυξάνει and αυξάνεται apart."
  ],
  "words": [
   [
    "τοις εκατό",
    "per cent",
    "phrase",
    "tois ekató"
   ],
   [
    "κατά μέσο όρο",
    "on average",
    "phrase",
    "katá méso óro"
   ],
   [
    "το ένα τρίτο",
    "one third",
    "phrase",
    "to éna tríto"
   ],
   [
    "αυξάνει",
    "increases (something)",
    "v",
    "afxáni"
   ],
   [
    "αυξάνεται",
    "increases, grows",
    "v",
    "afxánete"
   ],
   [
    "μειώνει",
    "reduces (something)",
    "v",
    "mióni"
   ],
   [
    "μειωθούν",
    "go down, be reduced (after να, θα)",
    "v",
    "miothoún"
   ],
   [
    "έχουν ανέβει",
    "have risen",
    "phrase",
    "échoun anévi"
   ],
   [
    "τιμές",
    "prices",
    "n",
    "timés"
   ],
   [
    "ανεργία",
    "unemployment",
    "n",
    "aneryía"
   ],
   [
    "πληθυσμός",
    "population",
    "n",
    "plithysmós"
   ],
   [
    "πλειοψηφία",
    "majority",
    "n",
    "pleiopsifía"
   ],
   [
    "κατοίκων",
    "of the inhabitants",
    "n",
    "katíkon"
   ],
   [
    "σύγχρονη",
    "modern, contemporary",
    "adj",
    "sínchroni"
   ],
   [
    "τεχνολογία",
    "technology",
    "n",
    "technología"
   ],
   [
    "μήκος",
    "length",
    "n",
    "míkos"
   ]
  ],
  "grammar": {
   "title": "Reporting shares, averages and change",
   "summary": "Οι τιμές έχουν ανέβει 50 τοις εκατό τα τελευταία δέκα χρόνια. means “Prices have risen by 50 percent during the past ten years.”",
   "body": [
    "Use **αυξάνω** and **μειώνω** with an object: something makes something else rise or fall. **Δεν ξέρω αν η σύγχρονη τεχνολογία αυξάνει την ανεργία ή αν τη μειώνει.** “I don’t know if modern technology increases unemployment, or rather decreases it.”",
    "When the figure itself rises or falls, use the passive forms of the same verbs: **Συνεχίζουν ν’ αυξάνονται οι τιμές.** “Prices keep going up.” **Όλοι μας θέλουμε να μειωθούν οι τιμές.** “We all want prices to decline.”",
    "Put the percentage straight after the verb, and use the perfect for a change up to now: **Οι τιμές έχουν ανέβει 50 τοις εκατό τα τελευταία δέκα χρόνια.** For a completed change, use the aorist: **Η θερμοκρασία έπεσε μερικούς βαθμούς.** “The temperature fell several degrees.”",
    "A share is followed by the genitive: **Το ένα τρίτο των κατοίκων αυτής της χώρας είναι αναλφάβητοι.** “One third of this country’s inhabitants are illiterate.” **Η πλειοψηφία των αστυνομικών είναι άνδρες.** With **οι περισσότεροι** you can use **από**: **Οι περισσότεροι από τους επιβάτες ήταν Καναδοί.**",
    "For dimensions there are two patterns: **Το μήκος του καραβιού είναι 30 μέτρα.** and **Αυτό το ποτάμι έχει μήκος διακόσια χιλιόμετρα.** “This river is two hundred kilometers in length.”"
   ],
   "ex": [
    [
     "Οι τιμές έχουν ανέβει 50 τοις εκατό τα τελευταία δέκα χρόνια.",
     "I timés échoun anévi 50 tis ekató ta teleftéa déka chrónia. — Prices have risen by 50 percent during the past ten years."
    ],
    [
     "Συνεχίζουν ν' αυξάνονται οι τιμές.",
     "Sinechízoun n' afxánonde i timés. — Prices keep going up."
    ],
    [
     "Δεν ξέρω αν η σύγχρονη τεχνολογία αυξάνει την ανεργία ή αν τη μειώνει.",
     "Den xéro an i sínchroni technoloyía afxáni tin aneryía í an ti mióni. — I don't know if modern technology increases unemployment, or rather decreases it."
    ],
    [
     "Το ένα τρίτο των κατοίκων αυτής της χώρας είναι αναλφάβητοι.",
     "To éna tríto ton katíkon aftís tis chóras íne analfáviti. — One third of this country's inhabitants are illiterate."
    ],
    [
     "Η πλειοψηφία των αστυνομικών είναι άνδρες.",
     "I pliopsifía ton astinomikón íne ándres. — The majority of police officers are men."
    ],
    [
     "Αυτό το ποτάμι έχει μήκος διακόσια χιλιόμετρα.",
     "Aftó to potámi échi míkos diakósia chiliómetra. — This river is two hundred kilometers in length."
    ]
   ],
   "drills": [
    [
     "Say in Greek, with έχουν ανέβει: Prices have risen by 50 percent during the past ten years.",
     [
      "Οι τιμές έχουν ανέβει 50 τοις εκατό τα τελευταία δέκα χρόνια.",
      "Οι τιμές έχουν ανέβει πενήντα τοις εκατό τα τελευταία δέκα χρόνια."
     ]
    ],
    [
     "Say in Greek, with μειωθούν: We all want prices to decline.",
     [
      "Όλοι μας θέλουμε να μειωθούν οι τιμές.",
      "Όλοι θέλουμε να μειωθούν οι τιμές."
     ]
    ],
    [
     "Say in Greek: The majority of police officers are men.",
     [
      "Η πλειοψηφία των αστυνομικών είναι άνδρες.",
      "Η πλειοψηφία των αστυνομικών είναι άντρες."
     ]
    ],
    [
     "Say in Greek: The temperature fell several degrees.",
     [
      "Η θερμοκρασία έπεσε μερικούς βαθμούς."
     ]
    ],
    [
     "Say in Greek, with έχει μήκος: This river is two hundred kilometers in length.",
     [
      "Αυτό το ποτάμι έχει μήκος διακόσια χιλιόμετρα."
     ]
    ]
   ],
   "mistake": [
    "Το ένα τρίτο οι κάτοικοι είναι αναλφάβητοι.",
    "Το ένα τρίτο των κατοίκων είναι αναλφάβητοι.",
    "The whole from which a share is taken stands in the genitive: των κατοίκων."
   ]
  },
  "dialogue": {
   "title": "Prices and wages",
   "lines": [
    [
     "A",
     "Οι τιμές έχουν ανέβει 50 τοις εκατό τα τελευταία δέκα χρόνια.",
     "I timés échoun anévi 50 tis ekató ta teleftéa déka chrónia. — Prices have risen by 50 percent during the past ten years."
    ],
    [
     "B",
     "Και συνεχίζουν ν' αυξάνονται. Ο μισθός σου όμως;",
     "Ke sinechízoun n' afxánonde. O misthós sou ómos? — And they keep going up. But what about your salary?"
    ],
    [
     "A",
     "Ο μισθός μου έχει ανέβει μόνο δέκα τοις εκατό.",
     "O misthós mou échi anévi móno déka tis ekató. — My salary has risen by only ten percent."
    ],
    [
     "B",
     "Η σύγχρονη τεχνολογία αυξάνει την ανεργία, νομίζεις;",
     "I sínchroni technoloyía afxáni tin aneryía, nomízis? — Does modern technology increase unemployment, do you think?"
    ],
    [
     "A",
     "Δεν ξέρω αν την αυξάνει ή αν τη μειώνει.",
     "Den xéro an tin afxáni í an ti mióni. — I don't know if it increases it or reduces it."
    ],
    [
     "B",
     "Ένα είναι σίγουρο. Όλοι μας θέλουμε να μειωθούν οι τιμές.",
     "Éna íne sígouro. Óli mas théloume na miothoún i timés. — One thing is certain. We all want prices to decline."
    ]
   ],
   "qs": [
    {
     "q": "How much has A's salary risen?",
     "a": [
      "ten percent",
      "10 percent",
      "10%",
      "by ten percent"
     ]
    },
    {
     "q": "Is A sure that technology increases unemployment?",
     "a": [
      "no",
      "No, A does not know."
     ]
    }
   ]
  },
  "text": {
   "title": "An imaginary country in figures",
   "kind": "Article",
   "paras": [
    [
     "Η χώρα έχει μεγάλο πληθυσμό. Κάθε χρόνο ο πληθυσμός αυξάνεται δύο τοις εκατό κατά μέσο όρο.",
     "I chóra échi megálo plithismó. Káthe chróno o plithismós afxánete dío tis ekató katá méso óro. — The country has a large population. Each year the population grows by two percent on average."
    ],
    [
     "Οι τιμές έχουν ανέβει 50 τοις εκατό τα τελευταία δέκα χρόνια, ενώ ο μέσος μισθός έχει ανέβει μόνο δέκα τοις εκατό. Η ανεργία, όμως, έχει μειωθεί.",
     "I timés échoun anévi 50 tis ekató ta teleftéa déka chrónia, enó o mésos misthós échi anévi móno déka tis ekató. I aneryía, ómos, échi miothí. — Prices have risen by 50 percent in the last ten years, while the average salary has risen by only ten percent. Unemployment, however, has fallen."
    ],
    [
     "Η πλειοψηφία των κατοίκων ζει στις πόλεις. Το ένα τρίτο των κατοίκων ζει κοντά στο μεγάλο ποτάμι, το οποίο έχει μήκος διακόσια χιλιόμετρα.",
     "I pliopsifía ton katíkon zi stis pólis. To éna tríto ton katíkon zi kondá sto megálo potámi, to opío échi míkos diakósia chiliómetra. — The majority of the inhabitants live in the cities. One third of the inhabitants live near the big river, which is two hundred kilometres long."
    ]
   ],
   "qs": [
    {
     "q": "How fast does the population grow?",
     "a": [
      "two percent a year on average",
      "two percent a year",
      "2% a year",
      "two percent"
     ]
    },
    {
     "q": "Which figure has fallen?",
     "a": [
      "unemployment"
     ]
    },
    {
     "q": "What share of the inhabitants lives near the river?",
     "a": [
      "one third",
      "a third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report of 120–150 words on how a town has changed over ten years. Invent the figures and describe population, prices, wages and work.",
   "sub": "Give at least one percentage, one share with the genitive and one average; contrast two trends and end with a cautious conclusion.",
   "use": [
    "τοις εκατό",
    "πλειοψηφία",
    "ανεργία"
   ],
   "model": [
    "Τα τελευταία δέκα χρόνια η πόλη μας έχει αλλάξει πολύ. Κάθε χρόνο ο πληθυσμός αυξάνεται δύο τοις εκατό κατά μέσο όρο. Το ένα τρίτο των κατοίκων είναι νέοι άνθρωποι που ήρθαν εδώ για το πανεπιστήμιο ή για να βρουν δουλειά. Η πλειοψηφία των κατοίκων μένει σε μικρά σπίτια, και γι' αυτό οι τιμές συνεχίζουν να αυξάνονται. Συγκεκριμένα, οι τιμές των σπιτιών έχουν ανέβει πενήντα τοις εκατό, ενώ ο μέσος μισθός έχει ανέβει μόνο δέκα τοις εκατό. Αυτό σημαίνει ότι πολλές οικογένειες δεν μπορούν πια να ζήσουν στο κέντρο της πόλης. Η ανεργία, όμως, έχει μειωθεί. Δεν ξέρουμε ακόμα αν η σύγχρονη τεχνολογία θα αυξήσει την ανεργία ή αν θα τη μειώσει. Όλοι μας θέλουμε να μειωθούν οι τιμές. Ωστόσο, αυτό δεν είναι τόσο απλό όσο φαίνεται, γιατί η πόλη χρειάζεται πρώτα περισσότερα σπίτια.",
    "Each trend has a figure and a time frame; contrasts use ενώ and όμως, and the conclusion is cautious."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Λάδι στη φωτιά: idioms and proverbs",
  "goal": "Understand and use common Greek idioms, comparisons with σαν and proverbs.",
  "can": [
   "I can change the verb in an idiom: βάζουν λάδι στη φωτιά.",
   "I can compare with σαν: Κοιμήθηκα σαν πέτρα.",
   "I can recognise a proverb that never changes."
  ],
  "words": [
   [
    "λάδι",
    "oil",
    "n",
    "ládi"
   ],
   [
    "τρίχα",
    "hair (a single one)",
    "n",
    "trícha"
   ],
   [
    "τριχιά",
    "rope",
    "n",
    "trichiá"
   ],
   [
    "μύγα",
    "fly (insect)",
    "n",
    "mýga"
   ],
   [
    "βόδι",
    "ox",
    "n",
    "vódi"
   ],
   [
    "σαν",
    "like, as",
    "prep",
    "san"
   ],
   [
    "πέτρα",
    "stone",
    "n",
    "pétra"
   ],
   [
    "χελώνα",
    "tortoise, turtle",
    "n",
    "chelóna"
   ],
   [
    "σφουγγάρι",
    "sponge",
    "n",
    "sfoungári"
   ],
   [
    "όλος αυτιά",
    "all ears (a man)",
    "phrase",
    "ólos aftiá"
   ],
   [
    "τοίχοι",
    "walls",
    "n",
    "tíchi"
   ],
   [
    "κοκόρια",
    "roosters",
    "n",
    "kokória"
   ],
   [
    "ξημερώσει",
    "dawn (after να, θα)",
    "v",
    "ximerósi"
   ],
   [
    "καρεκλοπόδαρα",
    "chair legs (in: it’s raining cats and dogs)",
    "n",
    "kareklopódara"
   ],
   [
    "με το τουλούμι",
    "in torrents (of rain)",
    "phrase",
    "me to touloúmi"
   ],
   [
    "σπεύδε βραδέως",
    "make haste slowly",
    "phrase",
    "spévde vradéos"
   ]
  ],
  "grammar": {
   "title": "Idioms: what changes and what stays fixed",
   "summary": "Βάζουν λάδι στη φωτιά. means “They’re adding fuel to the fire”, literally “they put oil on the fire”.",
   "body": [
    "In many idioms the verb changes and the rest stays fixed. **Βάζουν λάδι στη φωτιά.** has the verb for “they”; about one person you would say **βάζει**. In **Μην κάνετε την τρίχα τριχιά.** “Don’t make a mountain out of a molehill” (literally “don’t make the hair a rope”) the verb is a polite or plural command.",
    "Two idioms can share one meaning. **Κάνει τη μύγα βόδι.** “He makes a mountain out of a molehill” says literally “he makes the fly an ox”. For heavy rain there are **Βρέχει καρεκλοπόδαρα.** (“chair legs”) and **Βρέχει με το τουλούμι.** English says “cats and dogs”; do not translate it word for word.",
    "Fixed comparisons like these use **σαν** and a noun without an article: **Κοιμήθηκα σαν πέτρα.** “I slept like a log”, **Είναι αργή σαν χελώνα.** “She is as slow as a turtle”, **Ο Θωμάς πίνει σαν σφουγγάρι.** “Tom drinks like a fish”. The Greek images are a stone, a tortoise and a sponge.",
    "Some idioms agree with the speaker: a man says **Ήμουν όλος αυτιά.**, a woman **Ήμουν όλη αυτιά.** “I was all ears.”",
    "Proverbs are quoted whole: **Και οι τοίχοι έχουν αυτιά.** “Walls have ears.” **Όπου λαλούν πολλά κοκόρια αργεί να ξημερώσει.** (“where many roosters crow, dawn comes late”) is the Greek “Too many cooks spoil the broth.” **Σπεύδε βραδέως.** “Make haste slowly” is ancient Greek and never changes."
   ],
   "ex": [
    [
     "Βάζουν λάδι στη φωτιά.",
     "Vázoun ládi sti fotiá. — They're adding fuel to the fire."
    ],
    [
     "Μην κάνετε την τρίχα τριχιά.",
     "Min kánete tin trícha trichiá. — Don't make a mountain out of a molehill."
    ],
    [
     "Κοιμήθηκα σαν πέτρα.",
     "Kimíthika san pétra. — I slept like a log."
    ],
    [
     "Ήμουν όλη αυτιά.",
     "Ímoun óli aftiá. — I was all ears. (a woman speaking)"
    ],
    [
     "Και οι τοίχοι έχουν αυτιά.",
     "Ke i tíchi échoun aftiá. — Walls have ears."
    ],
    [
     "Όπου λαλούν πολλά κοκόρια αργεί να ξημερώσει.",
     "Ópou laloún pollá kokória aryí na ximerósi. — Too many cooks spoil the broth."
    ]
   ],
   "drills": [
    [
     "Say with a Greek idiom: They're adding fuel to the fire.",
     [
      "Βάζουν λάδι στη φωτιά."
     ]
    ],
    [
     "Say with a Greek idiom (the stone): I slept like a log.",
     [
      "Κοιμήθηκα σαν πέτρα."
     ]
    ],
    [
     "Say with a Greek idiom: Walls have ears.",
     [
      "Και οι τοίχοι έχουν αυτιά.",
      "Οι τοίχοι έχουν αυτιά."
     ]
    ],
    [
     "Say with a Greek idiom, as a man: I was all ears.",
     [
      "Ήμουν όλος αυτιά."
     ]
    ],
    [
     "Say with a Greek idiom: It's raining cats and dogs.",
     [
      "Βρέχει καρεκλοπόδαρα.",
      "Βρέχει με το τουλούμι."
     ]
    ],
    [
     "Say politely with the Greek idiom about a hair and a rope: Don't make a mountain out of a molehill.",
     [
      "Μην κάνετε την τρίχα τριχιά."
     ]
    ]
   ],
   "mistake": [
    "Βρέχει γάτες και σκύλους.",
    "Βρέχει καρεκλοπόδαρα.",
    "The English image does not exist in Greek; the rain comes down as “chair legs”."
   ]
  },
  "dialogue": {
   "title": "A secret on a rainy day",
   "lines": [
    [
     "A",
     "Θέλω να σου πω κάτι.",
     "Thélo na sou po káti. — I want to tell you something."
    ],
    [
     "B",
     "Είμαι όλος αυτιά.",
     "Íme ólos aftiá. — I'm all ears."
    ],
    [
     "A",
     "Όχι εδώ. Και οι τοίχοι έχουν αυτιά.",
     "Óchi edó. Ke i tíchi échoun aftiá. — Not here. Walls have ears."
    ],
    [
     "B",
     "Έξω όμως βρέχει καρεκλοπόδαρα!",
     "Éxo ómos vréchi kareklopódara! — But it's raining cats and dogs outside!"
    ],
    [
     "A",
     "Καλά. Ο Τομ και η Μαίρη δεν μιλάνε, και οι φίλοι τους βάζουν λάδι στη φωτιά.",
     "Kalá. O Tom ke i Méri den miláne, ke i fíli tous vázoun ládi sti fotiá. — All right. Tom and Mary aren't speaking, and their friends are adding fuel to the fire."
    ],
    [
     "B",
     "Αυτό είναι όλο; Μην κάνεις την τρίχα τριχιά.",
     "Aftó íne ólo? Min kánis tin trícha trichiá. — Is that all? Don't make a mountain out of a molehill."
    ],
    [
     "A",
     "Να τους μιλήσουμε όλοι μαζί;",
     "Na tous milísoume óli mazí? — Should we all talk to them together?"
    ],
    [
     "B",
     "Όχι. Όπου λαλούν πολλά κοκόρια αργεί να ξημερώσει.",
     "Óchi. Ópou laloún pollá kokória aryí na ximerósi. — No. Too many cooks spoil the broth."
    ]
   ],
   "qs": [
    {
     "q": "What are the friends doing?",
     "a": [
      "making the quarrel worse",
      "adding fuel to the fire"
     ]
    },
    {
     "q": "Does B want everyone to talk to Tom and Mary?",
     "a": [
      "no",
      "No, too many cooks spoil the broth."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Όποιος, ό,τι, όσοι: whoever, whatever, all those who",
  "goal": "Build general statements and open choices with όποιος, ό,τι, όσοι, όπου and κι αν.",
  "can": [
   "I can write ό,τι (whatever) and ότι (that) correctly.",
   "I can use όποιος and όσοι in the right gender and number.",
   "I can say “no matter what” with ό,τι κι αν."
  ],
  "words": [
   [
    "ό,τι",
    "whatever, what",
    "pron",
    "ó,ti"
   ],
   [
    "όποιος",
    "whoever, anyone who",
    "pron",
    "ópoios"
   ],
   [
    "όσοι",
    "all those who",
    "pron",
    "ósi"
   ],
   [
    "όσα",
    "all that, as many as",
    "pron",
    "ósa"
   ],
   [
    "όπου",
    "where, wherever",
    "adv",
    "ópou"
   ],
   [
    "όποτε",
    "whenever",
    "adv",
    "ópote"
   ],
   [
    "ό,τι κι αν",
    "whatever, no matter what",
    "phrase",
    "óti ki an"
   ],
   [
    "απ' ό,τι",
    "than (before a clause)",
    "phrase",
    "ap' óti"
   ],
   [
    "διάλεξε",
    "choose (to a friend)",
    "v",
    "diálexe"
   ],
   [
    "πλούτη",
    "riches",
    "n",
    "ploúti"
   ],
   [
    "υγιής",
    "healthy",
    "adj",
    "ygiís"
   ],
   [
    "συμβεί",
    "happen (after να, θα, κι αν)",
    "v",
    "simví"
   ],
   [
    "δυνατότερο",
    "stronger",
    "adj",
    "dinatótero"
   ],
   [
    "ζαλίζομαι",
    "I get dizzy",
    "v",
    "zalízomai"
   ],
   [
    "διαβάζονται",
    "are read",
    "v",
    "diavázonde"
   ]
  ],
  "grammar": {
   "title": "Free relatives: όποιος, ό,τι, όσοι and κι αν",
   "summary": "Ό,τι κι αν κάνεις, το αποτέλεσμα θα είναι το ίδιο. means “Whatever you do, the result will be the same.”",
   "body": [
    "**Ό,τι**, written with a comma, means “what, whatever”: **Κάνε ό,τι θέλεις.** “Do whatever you want.” **Ότι** without a comma means “that” after verbs such as **νομίζω**. They sound the same, so the comma matters in writing.",
    "**Όποιος** means “anyone who” and changes for gender, number and case. As subject: **Όποιος έχει φίλους δε χρειάζεται τα πλούτη.** “He who has friends does not need riches.” As object: **Διάλεξε όποιον θες.** (masculine) and **Διάλεξε όποια θες.** (feminine), “Choose whichever you like.” **Όποτε** is “whenever”: **Είναι τόσο όμορφη που όποτε τη βλέπω ζαλίζομαι.** “She is so pretty that whenever I see her I get dizzy.”",
    "**Όσοι, όσες, όσα** speak of everyone or everything in a group: **Όσοι ζουν καλά ζουν πολλά χρόνια.** “Those who live well live long.” It is often strengthened by **όλα**: **Πήρα πίσω όλα όσα είπα.** “I took back everything I said.”",
    "Add **κι αν** for “no matter”: **Ό,τι κι αν συμβεί, εγώ θα είμαι εδώ.** “Whatever happens, I’ll be here.” **Όπου κι αν πάω, σε έχω πάντα στην καρδιά μου.** “Wherever I go, I always have you in my heart.”",
    "The same words follow comparisons: **Ξύπνησα νωρίτερα απ’ ό,τι συνήθως.** “I got up earlier than usual.” **Γράφονται περισσότερα βιβλία από όσα διαβάζονται.** “More books are written than are read.”"
   ],
   "ex": [
    [
     "Κάνε ό,τι θέλεις.",
     "Káne óti thélis. — Do whatever you want."
    ],
    [
     "Όποιος έχει φίλους δε χρειάζεται τα πλούτη.",
     "Ópios échi fílous de chriázete ta ploúti. — He who has friends does not need riches."
    ],
    [
     "Όσοι ζουν καλά ζουν πολλά χρόνια.",
     "Ósi zoun kalá zoun pollá chrónia. — Those who live well live long."
    ],
    [
     "Ό,τι δε με σκοτώνει, με κάνει δυνατότερο.",
     "Óti de me skotóni, me káni dinatótero. — What does not kill me, makes me stronger."
    ],
    [
     "Ό,τι κι αν κάνεις, το αποτέλεσμα θα είναι το ίδιο.",
     "Óti ki an kánis, to apotélesma tha íne to ídio. — Whatever you do, the result will be the same."
    ],
    [
     "Γράφονται περισσότερα βιβλία από όσα διαβάζονται.",
     "Gráfonde perissótera vivlía apó ósa diavázonde. — More books are written than are read."
    ]
   ],
   "drills": [
    [
     "Tell a friend in Greek: Do whatever you want.",
     [
      "Κάνε ό,τι θέλεις.",
      "Κάνε ό,τι θες."
     ]
    ],
    [
     "Say in Greek, with όποιος: He who eats many apples stays healthy.",
     [
      "Όποιος τρώει πολλά μήλα, μένει υγιής."
     ]
    ],
    [
     "Say in Greek, with κι αν: Whatever happens, I'll be here.",
     [
      "Ό,τι κι αν συμβεί, εγώ θα είμαι εδώ.",
      "Ό,τι κι αν συμβεί, θα είμαι εδώ."
     ]
    ],
    [
     "Say in Greek, with όλα όσα: I took back everything I said.",
     [
      "Πήρα πίσω όλα όσα είπα."
     ]
    ],
    [
     "Say in Greek, with νωρίτερα: I got up earlier than usual.",
     [
      "Ξύπνησα νωρίτερα απ' ό,τι συνήθως."
     ]
    ],
    [
     "Say in Greek, with όσα: More books are written than are read.",
     [
      "Γράφονται περισσότερα βιβλία από όσα διαβάζονται."
     ]
    ]
   ],
   "mistake": [
    "Κάνε ότι θέλεις.",
    "Κάνε ό,τι θέλεις.",
    "Ό,τι with a comma is “whatever”; ότι without it is “that”."
   ]
  },
  "dialogue": {
   "title": "An easy friend",
   "lines": [
    [
     "A",
     "Τι θέλεις να κάνουμε αύριο;",
     "Ti thélis na kánoume ávrio? — What do you want us to do tomorrow?"
    ],
    [
     "B",
     "Ό,τι θέλεις.",
     "Óti thélis. — Whatever you want."
    ],
    [
     "A",
     "Και πού θα πάμε;",
     "Ke poú tha páme? — And where shall we go?"
    ],
    [
     "B",
     "Όπου θέλεις, και όποτε μπορείς.",
     "Ópou thélis, ke ópote borís. — Wherever you want, and whenever you can."
    ],
    [
     "A",
     "Μπορεί να έρθει και ο Τομ;",
     "Borí na érthi ke o Tom? — Can Tom come too?"
    ],
    [
     "B",
     "Όποιος θέλει μπορεί να έρθει.",
     "Ópios théli borí na érthi. — Anyone who wants to can come."
    ],
    [
     "A",
     "Κι αν βρέχει;",
     "Ki an vréchi? — And if it rains?"
    ],
    [
     "B",
     "Ό,τι κι αν συμβεί, εγώ θα είμαι εδώ.",
     "Óti ki an simví, egó tha íme edó. — Whatever happens, I'll be here."
    ]
   ],
   "qs": [
    {
     "q": "Who can come?",
     "a": [
      "anyone who wants to",
      "whoever wants",
      "everyone who wants to",
      "anyone"
     ]
    },
    {
     "q": "Will B stay away if it rains?",
     "a": [
      "no",
      "No, B will be there."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Το να ταξιδεύεις: turning actions into nouns",
  "goal": "Use clauses and verbs as nouns in formal and abstract statements.",
  "can": [
   "I can start a statement with Το να ….",
   "I can use από το να, στο να and υπέρ του να.",
   "I can use nouns in -ση with the genitive: η εγκατάσταση της εφαρμογής."
  ],
  "words": [
   [
    "το να",
    "(the act of) …ing",
    "phrase",
    "to na"
   ],
   [
    "σαφώς",
    "clearly",
    "adv",
    "safós"
   ],
   [
    "επιλογή",
    "choice, option",
    "n",
    "epilogí"
   ],
   [
    "προτιμότερο",
    "preferable",
    "adj",
    "protimótero"
   ],
   [
    "περπάτημα",
    "walking",
    "n",
    "perpátima"
   ],
   [
    "υπέρ",
    "in favour of",
    "prep",
    "ypér"
   ],
   [
    "κυβέρνηση",
    "government",
    "n",
    "kyvérnisi"
   ],
   [
    "κατασκευάσει",
    "build (after να, θα)",
    "v",
    "kataskevási"
   ],
   [
    "σιδηροδρόμους",
    "railways (accusative)",
    "n",
    "sidirodrómous"
   ],
   [
    "εγκατάσταση",
    "installation",
    "n",
    "engatástasi"
   ],
   [
    "εφαρμογής",
    "of the application",
    "n",
    "efarmoyís"
   ],
   [
    "σύλληψη",
    "arrest",
    "n",
    "sýllipsi"
   ],
   [
    "απροσδόκητη",
    "unexpected",
    "adj",
    "aprosdókiti"
   ],
   [
    "ουσία",
    "essence, substance",
    "n",
    "ousía"
   ],
   [
    "διαρκέσει",
    "last, take (after να, θα)",
    "v",
    "diarkési"
   ],
   [
    "χρωστάω",
    "I owe",
    "v",
    "chrostáo"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: το να, το ότι and nouns in -ση",
   "summary": "Το να ταξιδεύεις με τρένο είναι σαφώς η καλύτερη επιλογή. means “Travelling by train is clearly the best option.”",
   "body": [
    "The neuter article **το** turns a **να**-clause into a noun, where English uses “-ing” or “to”: **Το να ταξιδεύεις με τρένο είναι σαφώς η καλύτερη επιλογή.** The “you” form (**ταξιδεύεις**) can speak about people in general: **Το να αγαπάς είναι η ουσία της ζωής.** “Loving is the essence of life.”",
    "The article takes the case the word before it needs. After **από**: **Δεν έχουμε άλλη επιλογή από το να πολεμήσουμε.** “We have no choice but to fight.” After **σε**: **Είμαι καλή στο να δίνω συμβουλές.** “I’m good at giving advice.” **Υπέρ** takes the genitive: **Είμαστε υπέρ του να κατασκευάσει η κυβέρνηση περισσότερους σιδηροδρόμους.**",
    "For a fact rather than an action, use **το ότι**: **Το χρωστάω στους γονείς μου το ότι μπόρεσα να τελειώσω το πανεπιστήμιο.** “I owe it to my parents that I was able to finish college.”",
    "Formal Greek often uses a noun in **-ση** (**-ξη**, **-ψη**) with the genitive: **Η εγκατάσταση της εφαρμογής μπορεί να διαρκέσει μερικά λεπτά.** “The installation of the application can take some minutes.” In **Η σύλληψη του Θωμά ήταν απροσδόκητη.** “Tom’s arrest was unexpected” Tom is the person arrested. These nouns are feminine."
   ],
   "ex": [
    [
     "Το να ταξιδεύεις με τρένο είναι σαφώς η καλύτερη επιλογή.",
     "To na taxidévis me tréno íne safós i kalíteri epiloyí. — Travelling by train is clearly the best option."
    ],
    [
     "Το περπάτημα είναι προτιμότερο από το να κάθεστε.",
     "To perpátima íne protimótero apó to na kátheste. — Walking is preferable to sitting."
    ],
    [
     "Είμαι καλή στο να δίνω συμβουλές.",
     "Íme kalí sto na díno simvoulés. — I'm good at giving advice. (a woman speaking)"
    ],
    [
     "Είμαστε υπέρ του να κατασκευάσει η κυβέρνηση περισσότερους σιδηροδρόμους.",
     "Ímaste ipér tou na kataskevási i kivérnisi perissóterous sidirodrómous. — We are in favor of the government building more railways."
    ],
    [
     "Το χρωστάω στους γονείς μου το ότι μπόρεσα να τελειώσω το πανεπιστήμιο.",
     "To chrostáo stous gonís mou to óti bóresa na telióso to panepistímio. — I owe it to my parents that I was able to finish college."
    ],
    [
     "Η σύλληψη του Θωμά ήταν απροσδόκητη.",
     "I síllipsi tou Thomá ítan aprosdókiti. — Tom's arrest was unexpected."
    ]
   ],
   "drills": [
    [
     "Say in Greek, starting with Το να: Travelling by train is clearly the best option.",
     [
      "Το να ταξιδεύεις με τρένο είναι σαφώς η καλύτερη επιλογή."
     ]
    ],
    [
     "Say in Greek, starting with Το να: Loving is the essence of life.",
     [
      "Το να αγαπάς είναι η ουσία της ζωής."
     ]
    ],
    [
     "Say in Greek, as a woman, with στο να: I'm good at giving advice.",
     [
      "Είμαι καλή στο να δίνω συμβουλές."
     ]
    ],
    [
     "Say in Greek, with πολεμήσουμε: We have no choice but to fight.",
     [
      "Δεν έχουμε άλλη επιλογή από το να πολεμήσουμε."
     ]
    ],
    [
     "Say in Greek, using the name Θωμάς: Tom's arrest was unexpected.",
     [
      "Η σύλληψη του Θωμά ήταν απροσδόκητη."
     ]
    ]
   ],
   "mistake": [
    "Είμαι υπέρ το να πάμε με το τρένο.",
    "Είμαι υπέρ του να πάμε με το τρένο.",
    "Υπέρ in the sense “in favour of” takes the genitive, so the article is του."
   ]
  },
  "dialogue": {
   "title": "Train or plane?",
   "lines": [
    [
     "A",
     "Πώς θα πάμε στη Θεσσαλονίκη;",
     "Pós tha páme sti Thessaloníki? — How shall we go to Thessaloniki?"
    ],
    [
     "B",
     "Το να ταξιδεύεις με τρένο είναι σαφώς η καλύτερη επιλογή.",
     "To na taxidévis me tréno íne safós i kalíteri epiloyí. — Travelling by train is clearly the best option."
    ],
    [
     "A",
     "Το αεροπλάνο είναι πιο γρήγορο.",
     "To aeropláno íne pio grígoro. — The plane is faster."
    ],
    [
     "B",
     "Ναι, αλλά το να περιμένεις στο αεροδρόμιο είναι δύσκολο με τα παιδιά.",
     "Ne, allá to na periménis sto aerodrómio íne dískolo me ta pediá. — Yes, but waiting at the airport is difficult with the children."
    ],
    [
     "A",
     "Και τι με συμβουλεύεις;",
     "Ke ti me simvoulévis? — And what do you advise me?"
    ],
    [
     "B",
     "Είμαι υπέρ του να πάμε με το τρένο.",
     "Íme ipér tou na páme me to tréno. — I'm in favour of going by train."
    ],
    [
     "A",
     "Εντάξει. Ευχαριστώ για τη συμβουλή σου!",
     "Endáxi. Efcharistó ya ti simvoulí sou! — All right. Thanks for your advice!"
    ]
   ],
   "qs": [
    {
     "q": "What is B in favour of?",
     "a": [
      "going by train",
      "the train"
     ]
    },
    {
     "q": "What is difficult with children, according to B?",
     "a": [
      "waiting at the airport"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Διαβάζοντας, έχοντας δουλέψει: the form in -οντας",
  "goal": "Compress two actions into one sentence with the participle in -οντας / -ώντας.",
  "can": [
   "I can say how something is done: Τα παιδιά μαθαίνουν παίζοντας.",
   "I can spell -οντας and -ώντας correctly.",
   "I can use έχοντας for an earlier action."
  ],
  "words": [
   [
    "παίζοντας",
    "(while, by) playing",
    "v",
    "pézondas"
   ],
   [
    "ακούγοντας",
    "(while, by) listening to",
    "v",
    "akoúgondas"
   ],
   [
    "διαβάζοντας",
    "(while, by) reading",
    "v",
    "diavázondas"
   ],
   [
    "περιμένοντας",
    "(while) waiting",
    "v",
    "periménondas"
   ],
   [
    "πουλώντας",
    "(while, by) selling",
    "v",
    "poulóndas"
   ],
   [
    "ζητώντας",
    "(while, by) asking",
    "v",
    "zitóndas"
   ],
   [
    "μιλώντας",
    "(while, by) speaking",
    "v",
    "milóndas"
   ],
   [
    "έχοντας",
    "having",
    "v",
    "échontas"
   ],
   [
    "χαλαρώνω",
    "I relax",
    "v",
    "chalaróno"
   ],
   [
    "ηρεμώ",
    "I calm down",
    "v",
    "iremó"
   ],
   [
    "κλασική",
    "classical",
    "adj",
    "klasikí"
   ],
   [
    "ζωγραφιές",
    "drawings, paintings",
    "n",
    "zografiés"
   ],
   [
    "φάρμα",
    "farm",
    "n",
    "fárma"
   ],
   [
    "εξαντλημένοι",
    "exhausted (masculine plural)",
    "adj",
    "exandliméni"
   ],
   [
    "απόγευμα",
    "afternoon",
    "n",
    "apógevma"
   ]
  ],
  "grammar": {
   "title": "The active participle in -οντας / -ώντας",
   "summary": "Τα παιδιά μαθαίνουν παίζοντας. means “Children learn while playing.”",
   "body": [
    "The form in **-οντας** tells how, or during what, the main action happens: **Τα παιδιά μαθαίνουν παίζοντας.** **Χαλαρώνω ακούγοντας κλασική μουσική.** “I relax while listening to classical music.” It never changes for gender or number.",
    "It is built on the present. Verbs stressed before the ending, like **παίζω**, have **-οντας** with omicron: **παίζοντας, διαβάζοντας, περιμένοντας**. Verbs like **ζητάω, μιλάω, πουλάω** have a stressed **-ώντας** with omega: **Ζητώντας, φτάνετε στην πόλη.** “By asking, you get to the city.” **Βγάζει το ψωμί της πουλώντας τις ζωγραφιές της.** “She earns a living by selling her paintings.”",
    "The person is normally the subject of the main verb: in **Ανοίγοντας την πόρτα, τον βρήκα να κοιμάται.** “Opening the door, I found him sleeping”, I opened the door. For what the other person was doing, this sentence uses **να** (**να κοιμάται**).",
    "For an earlier action, use **έχοντας** with the form you know from the perfect: **Έχοντας δουλέψει στη φάρμα όλη μέρα ήμασταν εξαντλημένοι.** “Having worked on the farm all day, we were completely tired out.”",
    "An object pronoun comes after this form, and a second accent is added: **Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους.** “They saved trouble and expense by doing it themselves.”"
   ],
   "ex": [
    [
     "Τα παιδιά μαθαίνουν παίζοντας.",
     "Ta pediá mathénoun pézondas. — Children learn while playing."
    ],
    [
     "Χαλαρώνω ακούγοντας κλασική μουσική.",
     "Chalaróno akoúgondas klasikí mousikí. — I relax while listening to classical music."
    ],
    [
     "Βγάζει το ψωμί της πουλώντας τις ζωγραφιές της.",
     "Vgázi to psomí tis poulóndas tis zografiés tis. — She earns a living by selling her paintings."
    ],
    [
     "Ανοίγοντας την πόρτα, τον βρήκα να κοιμάται.",
     "Anígondas tin pórta, ton vríka na kimáte. — Opening the door, I found him sleeping."
    ],
    [
     "Έχοντας δουλέψει στη φάρμα όλη μέρα ήμασταν εξαντλημένοι.",
     "Échondas doulépsi sti fárma óli méra ímastan exandliméni. — Having worked on the farm all day, we were completely tired out."
    ],
    [
     "Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους.",
     "Glítosan ke kópo ke éxoda kánondás to móni tous. — They saved trouble and expense by doing it themselves."
    ]
   ],
   "drills": [
    [
     "Say in Greek, with -οντας: Children learn while playing.",
     [
      "Τα παιδιά μαθαίνουν παίζοντας."
     ]
    ],
    [
     "Say in Greek, with -οντας: I relax while listening to classical music.",
     [
      "Χαλαρώνω ακούγοντας κλασική μουσική."
     ]
    ],
    [
     "Say in Greek, with Αυτός and -οντας: He spent the afternoon reading a book.",
     [
      "Αυτός πέρασε το απόγευμα διαβάζοντας ένα βιβλίο.",
      "Πέρασε το απόγευμα διαβάζοντας ένα βιβλίο."
     ]
    ],
    [
     "Say in Greek, starting with Ανοίγοντας: Opening the door, I found him sleeping.",
     [
      "Ανοίγοντας την πόρτα, τον βρήκα να κοιμάται."
     ]
    ],
    [
     "Say in Greek, with the idiom about bread and the form of πουλάω in -ώντας: She earns a living by selling her paintings.",
     [
      "Βγάζει το ψωμί της πουλώντας τις ζωγραφιές της."
     ]
    ]
   ],
   "mistake": [
    "Γλίτωσαν και κόπο και έξοδα το κάνοντας μόνοι τους.",
    "Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους.",
    "The pronoun stands after the form in -οντας, not before it."
   ]
  },
  "dialogue": {
   "title": "Work and music",
   "lines": [
    [
     "A",
     "Πώς κάνεις την εργασία ακούγοντας μουσική;",
     "Pós kánis tin ergasía akoúgondas mousikí? — How do you do the homework listening to music?"
    ],
    [
     "B",
     "Χαλαρώνω ακούγοντας κλασική μουσική. Εσύ;",
     "Chalaróno akoúgondas klasikí mousikí. Esí? — I relax listening to classical music. And you?"
    ],
    [
     "A",
     "Εγώ όχι. Κάνοντας ένα μπάνιο ηρεμώ.",
     "Egó óchi. Kánondas éna bánio iremó. — Not me. Taking a bath makes me calm."
    ],
    [
     "B",
     "Και πώς έμαθες αγγλικά τόσο γρήγορα;",
     "Ke pós émathes angliká tóso grígora? — And how did you learn English so quickly?"
    ],
    [
     "A",
     "Μιλώντας με φίλους και διαβάζοντας βιβλία.",
     "Milóndas me fílous ke diavázondas vivlía. — By talking with friends and reading books."
    ],
    [
     "B",
     "Έτσι είναι. Και τα παιδιά μαθαίνουν παίζοντας.",
     "Étsi íne. Ke ta pediá mathénoun pézondas. — That's how it is. Children learn by playing, too."
    ],
    [
     "A",
     "Πάμε τώρα. Έχοντας δουλέψει όλη μέρα, θέλω να φάω!",
     "Páme tóra. Échondas doulépsi óli méra, thélo na fáo! — Let's go now. Having worked all day, I want to eat!"
    ]
   ],
   "qs": [
    {
     "q": "How did A learn English?",
     "a": [
      "by talking with friends and reading books",
      "talking with friends and reading books"
     ]
    },
    {
     "q": "What calms A down?",
     "a": [
      "a bath",
      "taking a bath"
     ]
    }
   ]
  },
  "text": {
   "title": "Μια μέρα της Μαρίας",
   "kind": "Story",
   "paras": [
    [
     "Η Μαρία βγάζει το ψωμί της πουλώντας τις ζωγραφιές της. Ζει σε μια φάρμα με τα δύο παιδιά της.",
     "I María vgázi to psomí tis poulóndas tis zografiés tis. Zi se mia fárma me ta dío pediá tis. — Maria earns her living by selling her paintings. She lives on a farm with her two children."
    ],
    [
     "Χθες το πρωί δούλεψε στον κήπο. Πέρασε το απόγευμα διαβάζοντας ένα βιβλίο και ακούγοντας κλασική μουσική.",
     "Chthes to proí doúlepse ston kípo. Pérase to apóyevma diavázondas éna vivlío ke akoúgondas klasikí mousikí. — Yesterday morning she worked in the garden. She spent the afternoon reading a book and listening to classical music."
    ],
    [
     "Τα παιδιά της, έχοντας παίξει έξω όλη μέρα, ήταν πολύ κουρασμένα. Ανοίγοντας την πόρτα, η Μαρία τα βρήκε να κοιμούνται.",
     "Ta pediá tis, échondas péxi éxo óli méra, ítan polí kourasména. Anígondas tin pórta, i María ta vríke na kimoúnde. — Her children, having played outside all day, were very tired. Opening the door, Maria found them sleeping."
    ]
   ],
   "qs": [
    {
     "q": "How does Maria earn her living?",
     "a": [
      "by selling her paintings",
      "selling paintings",
      "she sells her paintings"
     ]
    },
    {
     "q": "Who opened the door?",
     "a": [
      "Maria"
     ]
    },
    {
     "q": "Why were the children tired?",
     "a": [
      "They had played outside all day.",
      "they played all day"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Τείνω να συμφωνήσω: conceding and disagreeing politely",
  "goal": "Grade your agreement, concede a point and disagree without offending.",
  "can": [
   "I can soften agreement: Τείνω να συμφωνήσω.",
   "I can concede with Μπορεί να έχεις δίκιο or Ας υποθέσουμε ότι ….",
   "I can express doubt with αμφιβάλλω αν."
  ],
  "words": [
   [
    "συμφωνώ",
    "I agree",
    "v",
    "symfonó"
   ],
   [
    "διαφωνώ",
    "I disagree",
    "v",
    "diafonó"
   ],
   [
    "τείνω",
    "I tend",
    "v",
    "teíno"
   ],
   [
    "υποθέσουμε",
    "suppose (after ας, να, θα)",
    "v",
    "ipothésoume"
   ],
   [
    "παραδέχομαι",
    "I admit",
    "v",
    "paradéchomai"
   ],
   [
    "αμφιβάλλω",
    "I doubt",
    "v",
    "amfivállo"
   ],
   [
    "αμφιβολίες",
    "doubts",
    "n",
    "amfivolíes"
   ],
   [
    "αποδείξουμε",
    "prove (after να, θα)",
    "v",
    "apodíxoume"
   ],
   [
    "εξαρτάται",
    "it depends",
    "v",
    "exartáte"
   ],
   [
    "επιτυχία",
    "success",
    "n",
    "epitychía"
   ],
   [
    "γνώμη",
    "opinion",
    "n",
    "gnómi"
   ],
   [
    "κατά τη γνώμη μου",
    "in my opinion",
    "phrase",
    "katá ti gnómi mou"
   ],
   [
    "άποψη",
    "view",
    "n",
    "ápopsi"
   ],
   [
    "μετράει",
    "counts, matters",
    "v",
    "metrái"
   ],
   [
    "εναλλακτική",
    "alternative",
    "adj",
    "enallaktikí"
   ],
   [
    "λύση",
    "solution",
    "n",
    "lýsi"
   ]
  ],
  "grammar": {
   "title": "From agreement to polite disagreement",
   "summary": "Ακόμα κι αν το παραδέχομαι, δεν μπορώ να συμφωνήσω μαζί σου. means “Even if I admit that, I cannot agree with you.”",
   "body": [
    "Agreement has degrees. Full: **Συμφωνώ μαζί σου 100 τοις εκατό.** Cautious: **Τείνω να συμφωνήσω.** “I tend to agree.” Limited to one point: **Δεν συμφωνώ μαζί σου σε αυτό.** “I do not agree with you on this.” Blunt: **Διαφωνώ.** “I disagree.” You agree **μαζί σου** or **με** somebody, and **σε** a point.",
    "Concede before you object. **Μπορεί να έχεις δίκιο.** “You might be right” admits a possibility. **Ας υποθέσουμε ότι έχεις δίκιο.** “Let’s presume you’re right” accepts the point only for the argument. In a formal discussion say **έχετε**.",
    "You can admit a fact and still refuse the conclusion: **Ακόμα κι αν το παραδέχομαι, δεν μπορώ να συμφωνήσω μαζί σου.** “I cannot agree” is softer than **Διαφωνώ**.",
    "**Αμφιβάλλω αν** raises a doubt: **Αμφιβάλλω αν θα μπορέσουμε να το αποδείξουμε.** “I doubt that we’ll be able to prove that.” **Εξαρτάται από** names a condition: **Η επιτυχία εξαρτάται από την προσπάθειά σου.** “Success depends on your efforts.”",
    "End with an offer, as a question: **Μπορώ να προτείνω μια εναλλακτική λύση;** “May I propose an alternative solution?”"
   ],
   "ex": [
    [
     "Τείνω να συμφωνήσω.",
     "Tíno na simfoníso. — I tend to agree."
    ],
    [
     "Δεν συμφωνώ μαζί σου σε αυτό.",
     "Den simfonó mazí sou se aftó. — I do not agree with you on this."
    ],
    [
     "Ας υποθέσουμε ότι έχεις δίκιο.",
     "As ipothésoume óti échis díkio. — Let's presume you're right."
    ],
    [
     "Ακόμα κι αν το παραδέχομαι, δεν μπορώ να συμφωνήσω μαζί σου.",
     "Akóma ki an to paradéchome, den boró na simfoníso mazí sou. — Even if I admit that, I cannot agree with you."
    ],
    [
     "Αμφιβάλλω αν θα μπορέσουμε να το αποδείξουμε.",
     "Amfivállo an tha borésoume na to apodíxoume. — I doubt that we'll be able to prove that."
    ],
    [
     "Μπορώ να προτείνω μια εναλλακτική λύση;",
     "Boró na protíno mia enallaktikí lísi? — May I propose an alternative solution?"
    ]
   ],
   "drills": [
    [
     "Say in Greek: I tend to agree.",
     [
      "Τείνω να συμφωνήσω."
     ]
    ],
    [
     "Tell a friend in Greek, with Μπορεί να: You might be right.",
     [
      "Μπορεί να έχεις δίκιο.",
      "Μπορεί να 'χεις δίκιο."
     ]
    ],
    [
     "Tell a friend in Greek, with Ας: Let's presume you're right.",
     [
      "Ας υποθέσουμε ότι έχεις δίκιο.",
      "Ας υποθέσουμε πως έχεις δίκιο."
     ]
    ],
    [
     "Say in Greek, with αμφιβάλλω αν: I doubt that we'll be able to prove that.",
     [
      "Αμφιβάλλω αν θα μπορέσουμε να το αποδείξουμε."
     ]
    ],
    [
     "Tell a friend in Greek: Success depends on your efforts.",
     [
      "Η επιτυχία εξαρτάται από την προσπάθειά σου."
     ]
    ],
    [
     "Say in Greek: May I propose an alternative solution?",
     [
      "Μπορώ να προτείνω μια εναλλακτική λύση;"
     ]
    ]
   ],
   "mistake": [
    "Είμαι συμφωνώ μαζί σου.",
    "Συμφωνώ μαζί σου.",
    "Συμφωνώ is already a verb, “I agree”; do not add είμαι."
   ]
  },
  "dialogue": {
   "title": "A difficult proposal",
   "lines": [
    [
     "A",
     "Συμφωνείτε με την πρόταση;",
     "Simfoníte me tin prótasi? — Do you agree with the proposal?"
    ],
    [
     "B",
     "Τείνω να συμφωνήσω, αλλά έχω αμφιβολίες.",
     "Tíno na simfoníso, allá écho amfivolíes. — I tend to agree, but I have doubts."
    ],
    [
     "A",
     "Γιατί αμφιβάλλετε;",
     "Yatí amfivállete? — Why do you doubt it?"
    ],
    [
     "B",
     "Η λύση είναι καλή, αλλά είναι πολύ ακριβή.",
     "I lísi íne kalí, allá íne polí akriví. — The solution is good, but it is very expensive."
    ],
    [
     "A",
     "Ας υποθέσουμε ότι έχετε δίκιο. Τι πρέπει να κάνουμε;",
     "As ipothésoume óti échete díkio. Ti prépi na kánoume? — Let's suppose you're right. What should we do?"
    ],
    [
     "B",
     "Μπορώ να προτείνω μια εναλλακτική λύση;",
     "Boró na protíno mia enallaktikí lísi? — May I propose an alternative solution?"
    ],
    [
     "A",
     "Φυσικά. Η άποψή σας μετράει.",
     "Fisiká. I ápopsí sas metrái. — Of course. Your view counts."
    ],
    [
     "B",
     "Κατά τη γνώμη μου, πρέπει να περιμένουμε έναν μήνα.",
     "Katá ti gnómi mou, prépi na periménoume énan mína. — In my opinion, we should wait a month."
    ]
   ],
   "qs": [
    {
     "q": "Why does B have doubts?",
     "a": [
      "The solution is expensive.",
      "it is too expensive",
      "it is very expensive"
     ]
    },
    {
     "q": "What does B propose?",
     "a": [
      "to wait a month",
      "waiting a month"
     ]
    }
   ]
  }
 }
]);
