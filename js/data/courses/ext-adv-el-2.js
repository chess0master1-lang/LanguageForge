import { advBlock } from './_adv.js';

// Greek (Modern) B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EL_2 = advBlock('el', 37, [
 {
  "level": "A1",
  "title": "Η οικογένεια: ο πατέρας μου, η μητέρα μου",
  "goal": "Name the members of your family and say where they are and what they do.",
  "can": [
   "I can say Η μητέρα μου ήρθε and Ο πατέρας μου ήταν Έλληνας.",
   "I can ask Πού είναι ο πατέρας σου;",
   "I can say where a relative lives: Ο αδερφός μου μένει στην Ισπανία."
  ],
  "words": [
   [
    "πατέρας",
    "father",
    "n",
    "patéras"
   ],
   [
    "μητέρα",
    "mother",
    "n",
    "mitéra"
   ],
   [
    "αδερφός",
    "brother",
    "n",
    "aderfós"
   ],
   [
    "αδερφή",
    "sister",
    "n",
    "aderfí"
   ],
   [
    "κόρη",
    "daughter",
    "n",
    "kóri"
   ],
   [
    "γονείς",
    "parents",
    "n",
    "ghonís"
   ],
   [
    "μπαμπάς",
    "dad",
    "n",
    "bampás"
   ],
   [
    "Έλληνας",
    "Greek (man)",
    "n",
    "Éllinas"
   ],
   [
    "Ισπανία",
    "Spain",
    "n",
    "Ispanía"
   ],
   [
    "εξωτερικό",
    "abroad",
    "n",
    "exoterikó"
   ],
   [
    "σπουδάζει",
    "studies",
    "v",
    "spoudházi"
   ],
   [
    "μένει",
    "lives",
    "v",
    "méni"
   ]
  ],
  "grammar": {
   "title": "Family words with the article and μου / σου",
   "summary": "Greek names a relative with the article and the possessive after the noun: Η μητέρα μου ήρθε (“My mother came”).",
   "body": [
    "A family word takes the article, and the possessive comes after the noun: **Η μητέρα μου ήρθε** (“My mother came”), **Ο πατέρας μου ήταν Έλληνας** (“My father was Greek”), **Ο αδερφός μου μένει στην Ισπανία** (“My brother lives in Spain”). The article is ο for the masculine words and η for the feminine words.",
    "To ask about someone's family, use **σου** after the noun: **Πού είναι ο πατέρας σου;** (“Where is your father?”), **Πού είναι η μητέρα σου, αγόρι;** (“Where is your mother, boy?”). The plural **οι γονείς** (“the parents”) works the same way: **Πού είναι οι γονείς σου;** (“Where are your parents?”).",
    "You can say what a relative does: **Η κόρη μου σπουδάζει στο εξωτερικό** (“My daughter is studying abroad”), **Μιλάω στην αδερφή μου** (“I am talking to my sister”). Names also work: **Ο Τομ έχει μια κόρη** (“Tom has a daughter”).",
    "Use **μπαμπάς** for “dad” in everyday talk: **Είναι ο μπαμπάς στην κουζίνα;** (“Is Dad in the kitchen?”)."
   ],
   "ex": [
    [
     "Η μητέρα μου ήρθε.",
     "I mitéra mou írthe. — My mother came."
    ],
    [
     "Ο πατέρας μου ήταν Έλληνας.",
     "O patéras mou ítan Éllinas. — My father was Greek."
    ],
    [
     "Πού είναι ο πατέρας σου;",
     "Poú íne o patéras sou? — Where is your father?"
    ],
    [
     "Πού είναι οι γονείς σου;",
     "Poú íne i ghonís sou? — Where are your parents?"
    ],
    [
     "Ο αδερφός μου μένει στην Ισπανία.",
     "O adherfós mou méni stin Ispanía. — My brother lives in Spain."
    ],
    [
     "Ο Τομ έχει μια κόρη.",
     "O Tom échi mia kóri. — Tom has a daughter."
    ]
   ],
   "drills": [
    [
     "Say in Greek: My mother came.",
     [
      "Η μητέρα μου ήρθε."
     ]
    ],
    [
     "Say in Greek: My father was Greek.",
     [
      "Ο πατέρας μου ήταν Έλληνας."
     ]
    ],
    [
     "Say in Greek: Where is your father?",
     [
      "Πού είναι ο πατέρας σου;"
     ]
    ],
    [
     "Say in Greek: Where are your parents?",
     [
      "Πού είναι οι γονείς σου;"
     ]
    ],
    [
     "Say in Greek: My brother lives in Spain.",
     [
      "Ο αδερφός μου μένει στην Ισπανία."
     ]
    ],
    [
     "Say in Greek: Tom has a daughter.",
     [
      "Ο Τομ έχει μια κόρη."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Η οικογένειά μου",
   "lines": [
    [
     "A",
     "Πού είναι ο πατέρας σου;",
     "Poú íne o patéras sou? — Where is your father?"
    ],
    [
     "B",
     "Ο πατέρας μου ήταν Έλληνας.",
     "O patéras mou ítan Éllinas. — My father was Greek."
    ],
    [
     "A",
     "Πού είναι οι γονείς σου;",
     "Poú íne i ghonís sou? — Where are your parents?"
    ],
    [
     "B",
     "Η μητέρα μου ήρθε.",
     "I mitéra mou írthe. — My mother came."
    ],
    [
     "A",
     "Πού μένει ο αδερφός σου;",
     "Poú méni o adherfós sou? — Where does your brother live?"
    ],
    [
     "B",
     "Ο αδερφός μου μένει στην Ισπανία.",
     "O adherfós mou méni stin Ispanía. — My brother lives in Spain."
    ],
    [
     "A",
     "Ο Τομ έχει μια κόρη;",
     "O Tom échi mia kóri? — Does Tom have a daughter?"
    ],
    [
     "B",
     "Η κόρη μου σπουδάζει στο εξωτερικό.",
     "I kóri mou spoudházi sto exoterikó. — My daughter is studying abroad."
    ]
   ],
   "qs": [
    {
     "q": "Where does B's brother live?",
     "a": [
      "Spain",
      "in Spain"
     ]
    },
    {
     "q": "Who came?",
     "a": [
      "his mother",
      "her mother",
      "the mother"
     ]
    }
   ]
  },
  "text": {
   "title": "Μια οικογένεια",
   "kind": "Story",
   "paras": [
    [
     "Ο πατέρας μου ήταν Έλληνας. Η μητέρα μου ήρθε.",
     "O patéras mou ítan Éllinas. I mitéra mou írthe. — My father was Greek. My mother came."
    ],
    [
     "Ο αδερφός μου μένει στην Ισπανία. Η κόρη μου σπουδάζει στο εξωτερικό.",
     "O adherfós mou méni stin Ispanía. I kóri mou spoudházi sto exoterikó. — My brother lives in Spain. My daughter is studying abroad."
    ]
   ],
   "qs": [
    {
     "q": "Who was Greek?",
     "a": [
      "the father",
      "his father",
      "her father"
     ]
    },
    {
     "q": "Who studies abroad?",
     "a": [
      "the daughter",
      "her daughter",
      "his daughter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Greek about your family: your father, your mother, a brother or a sister, and where one of them lives or studies.",
   "sub": "Uses the article with a family word and μου, and one sentence with a place.",
   "use": [
    "πατέρας",
    "μητέρα",
    "αδερφός"
   ],
   "model": [
    "Ο πατέρας μου ήταν Έλληνας. Η μητέρα μου ήρθε. Ο αδερφός μου μένει στην Ισπανία. Η κόρη μου σπουδάζει στο εξωτερικό. Πού είναι οι γονείς σου;",
    "The model names father, mother, brother and daughter with the article and μου, and ends with a question using σου."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Το πάρτι: inviting and arranging",
  "goal": "Invite someone to a party, send an invitation and arrange where to meet.",
  "can": [
   "I can say Σας κάλεσα στο πάρτι and Σε προσκαλώ.",
   "I can ask Τον κάλεσες στο πάρτι;",
   "I can say Θα συναντηθούμε στο θέατρο."
  ],
  "words": [
   [
    "πάρτι",
    "party",
    "n",
    "párti"
   ],
   [
    "προσκαλώ",
    "I invite",
    "v",
    "proskaló"
   ],
   [
    "κάλεσα",
    "I invited",
    "v",
    "kálesa"
   ],
   [
    "πρόσκληση",
    "invitation",
    "n",
    "prósklisi"
   ],
   [
    "γενεθλίων",
    "birthday (genitive)",
    "n",
    "yenethlíon"
   ],
   [
    "θέατρο",
    "theatre",
    "n",
    "théatro"
   ],
   [
    "συναντηθούμε",
    "we meet",
    "v",
    "sinandithoúme"
   ],
   [
    "έστειλε",
    "sent",
    "v",
    "éstile"
   ],
   [
    "ραντεβού",
    "appointment",
    "n",
    "rantevoú"
   ],
   [
    "ξεχάσεις",
    "you forget",
    "v",
    "xechásis"
   ],
   [
    "απόλαυσε",
    "enjoyed",
    "v",
    "apólafse"
   ]
  ],
  "grammar": {
   "title": "Inviting: καλώ and προσκαλώ with a pronoun",
   "summary": "Greek invites with καλώ or προσκαλώ, a pronoun before the verb, and σε / στο for the occasion: Σας κάλεσα στο πάρτι.",
   "body": [
    "To say you invited someone, put the object pronoun before the past verb and add **στο πάρτι**: **Σας κάλεσα στο πάρτι** (“I invited you to the party”), **Τον κάλεσες στο πάρτι;** (“Did you invite him to the party?”), **Μας προσκάλεσε στο πάρτι γενεθλίων της** (“She invited us to her birthday party”).",
    "In the present, **Σε προσκαλώ** means “I invite you”. After an if-word the verb can be a subjunctive: **Άμα με καλέσει, θα πάω στο πάρτι** (“If she invites me, I'll go to the party”).",
    "An invitation is a **πρόσκληση**: **Ο Τομ έστειλε μια πρόσκληση στη Μαίρη** (“Tom sent Mary an invitation”). To thank for coming: **Σε ευχαριστώ που ήρθες στο πάρτι μου** (“Thanks for coming to my party”).",
    "To arrange when and where: **Το πάρτι είναι τη Δευτέρα** (“The party's on Monday”), **Θα συναντηθούμε στο θέατρο** (“We'll meet in the theater”), **Που θα συναντηθούμε;** (“Where will we meet?”)."
   ],
   "ex": [
    [
     "Σας κάλεσα στο πάρτι.",
     "Sas kálesa sto párti. — I invited you to the party."
    ],
    [
     "Τον κάλεσες στο πάρτι;",
     "Ton káleses sto párti? — Did you invite him to the party?"
    ],
    [
     "Μας προσκάλεσε στο πάρτι γενεθλίων της.",
     "Mas proskálese sto párti yenethlíon tis. — She invited us to her birthday party."
    ],
    [
     "Σε προσκαλώ.",
     "Se proskaló. — I invite you."
    ],
    [
     "Ο Τομ έστειλε μια πρόσκληση στη Μαίρη.",
     "O Tom éstile mia prósklisi sti Méri. — Tom sent Mary an invitation."
    ],
    [
     "Θα συναντηθούμε στο θέατρο.",
     "Tha sinandithoúme sto théatro. — We'll meet in the theater."
    ]
   ],
   "drills": [
    [
     "Say in Greek: I invited you to the party.",
     [
      "Σας κάλεσα στο πάρτι."
     ]
    ],
    [
     "Say in Greek: Did you invite him to the party?",
     [
      "Τον κάλεσες στο πάρτι;"
     ]
    ],
    [
     "Say in Greek: She invited us to her birthday party.",
     [
      "Μας προσκάλεσε στο πάρτι γενεθλίων της."
     ]
    ],
    [
     "Say in Greek: I invite you.",
     [
      "Σε προσκαλώ."
     ]
    ],
    [
     "Say in Greek: Tom sent Mary an invitation.",
     [
      "Ο Τομ έστειλε μια πρόσκληση στη Μαίρη."
     ]
    ],
    [
     "Say in Greek: Where will we meet?",
     [
      "Που θα συναντηθούμε;"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Στο πάρτι",
   "lines": [
    [
     "A",
     "Το πάρτι είναι τη Δευτέρα.",
     "To párti íne ti Dheftéra. — The party's on Monday."
    ],
    [
     "B",
     "Τον κάλεσες στο πάρτι;",
     "Ton káleses sto párti? — Did you invite him to the party?"
    ],
    [
     "A",
     "Σας κάλεσα στο πάρτι.",
     "Sas kálesa sto párti. — I invited you to the party."
    ],
    [
     "B",
     "Που θα συναντηθούμε;",
     "Pou tha sinandithoúme? — Where will we meet?"
    ],
    [
     "A",
     "Θα συναντηθούμε στο θέατρο.",
     "Tha sinandithoúme sto théatro. — We'll meet in the theater."
    ],
    [
     "B",
     "Ο Τομ έστειλε μια πρόσκληση στη Μαίρη.",
     "O Tom éstile mia prósklisi sti Méri. — Tom sent Mary an invitation."
    ],
    [
     "A",
     "Σε ευχαριστώ που ήρθες στο πάρτι μου.",
     "Se efcharistó pou írthes sto párti mou. — Thanks for coming to my party."
    ],
    [
     "B",
     "Σε προσκαλώ.",
     "Se proskaló. — I invite you."
    ]
   ],
   "qs": [
    {
     "q": "When is the party?",
     "a": [
      "Monday",
      "on Monday"
     ]
    },
    {
     "q": "Where will they meet?",
     "a": [
      "in the theater",
      "at the theater"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Greek about a party: when it is, whom you invited, who sent an invitation and where you will meet.",
   "sub": "Uses κάλεσα or προσκαλώ with a pronoun, πρόσκληση and a meeting place.",
   "use": [
    "κάλεσα",
    "πρόσκληση",
    "θέατρο"
   ],
   "model": [
    "Το πάρτι είναι τη Δευτέρα. Σας κάλεσα στο πάρτι. Ο Τομ έστειλε μια πρόσκληση στη Μαίρη. Θα συναντηθούμε στο θέατρο. Σε προσκαλώ.",
    "The model gives the day, the invitation, the sent invitation, the meeting place and a direct invitation."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Register: informal εσύ and polite εσείς",
  "goal": "Choose the singular informal forms or the polite -ετε forms and σας for the person you address.",
  "can": [
   "I can ask a friend Είσαι έτοιμη; and a stranger Είστε Καναδέζα;",
   "I can ask Σου αρέσει η μουσική; and Σας αρέσει η μουσική;",
   "I can use σου and σας after a noun."
  ],
  "words": [
   [
    "έτοιμη",
    "ready (feminine)",
    "adj",
    "étimi"
   ],
   [
    "κουρασμένος",
    "tired (masculine)",
    "adj",
    "kourasménos"
   ],
   [
    "Καναδέζα",
    "Canadian (woman)",
    "n",
    "Kanadhéza"
   ],
   [
    "απασχολημένη",
    "busy (feminine)",
    "adj",
    "apascholiméni"
   ],
   [
    "δίκιο",
    "right (being right)",
    "n",
    "díkio"
   ],
   [
    "μουσική",
    "music",
    "n",
    "mousikí"
   ],
   [
    "σχολείο",
    "school",
    "n",
    "scholeío"
   ],
   [
    "γάλα",
    "milk",
    "n",
    "gála"
   ],
   [
    "καφέ",
    "coffee (genitive)",
    "n",
    "kafé"
   ],
   [
    "περισσότερο",
    "more",
    "adv",
    "perissótero"
   ],
   [
    "τίποτα",
    "anything",
    "pron",
    "típota"
   ]
  ],
  "grammar": {
   "title": "Choosing εσύ or εσείς: -εις against -ετε, σου against σας",
   "summary": "Greek addresses a friend with the singular and a stranger with the plural forms: Είσαι έτοιμη; against Είστε Καναδέζα;",
   "body": [
    "To a friend you use the singular forms: **Είσαι έτοιμη;** (“Are you ready?”), **Έχεις δίκιο** (“You're right”), **Σου αρέσει η μουσική;** (“Do you like music?”), **Θέλεις να πας στο σπίτι τώρα;** (“Do you want to go home now?”).",
    "To a person you treat politely, the plural forms are used even for one person: **Είστε Καναδέζα;** (“Are you Canadian?”), **Ναι, έχετε δίκιο** (“Yes, you're right”), **Σας αρέσει η μουσική;** (“Do you like music?”), **Θέλετε να πάτε ή όχι;** (“Do you want to go or not?”). The adjective stays singular, which shows that one person is meant: **Είστε κουρασμένος;** (“Are you tired?”), **Αν είστε απασχολημένη, θα σας βοηθήσω** (“If you're busy, I'll help you”).",
    "The same plural also addresses several people, so context decides: **Εσείς οι δύο μιλάτε γαλλικά;** (“Do you two speak French?”). Use the plural for one person when you are polite to a stranger; use the singular with a friend.",
    "After a noun, **σου** is informal and **σας** polite: **Πού είναι ο πατέρας σου;** against **Κάντε ό,τι σας λέει ο πατέρας σας** (“Do what your father tells you to do”), and **Μου αρέσει το σκυλί σας** (“I like your dog”)."
   ],
   "ex": [
    [
     "Είσαι έτοιμη;",
     "Íse étimi? — Are you ready?"
    ],
    [
     "Είστε Καναδέζα;",
     "Íste Kanadhéza? — Are you Canadian?"
    ],
    [
     "Είστε κουρασμένος;",
     "Íste kourasménos? — Are you tired?"
    ],
    [
     "Σου αρέσει η μουσική;",
     "Sou arési i mousikí? — Do you like music?"
    ],
    [
     "Σας αρέσει η μουσική;",
     "Sas arési i mousikí? — Do you like music?"
    ],
    [
     "Θέλεις να πας στο σπίτι τώρα;",
     "Thélis na pas sto spíti tóra? — Do you want to go home now?"
    ],
    [
     "Μου αρέσει το σκυλί σας.",
     "Mou arési to skilí sas. — I like your dog."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Greek (a woman): Are you ready?",
     [
      "Είσαι έτοιμη;"
     ]
    ],
    [
     "Ask a woman you do not know politely in Greek: Are you Canadian?",
     [
      "Είστε Καναδέζα;"
     ]
    ],
    [
     "Ask a man you do not know politely in Greek: Are you tired?",
     [
      "Είστε κουρασμένος;"
     ]
    ],
    [
     "Ask a friend in Greek: Do you like music?",
     [
      "Σου αρέσει η μουσική;"
     ]
    ],
    [
     "Ask a person you treat politely in Greek: Do you like music?",
     [
      "Σας αρέσει η μουσική;"
     ]
    ],
    [
     "Tell a person you treat politely in Greek: I like your dog.",
     [
      "Μου αρέσει το σκυλί σας."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Με σένα και με σας",
   "lines": [
    [
     "A",
     "Είστε κουρασμένος;",
     "Íste kourasménos? — Are you tired?"
    ],
    [
     "B",
     "Ναι, έχετε δίκιο.",
     "Ne, échete dhíkio. — Yes, you're right."
    ],
    [
     "A",
     "Θέλετε περισσότερο γάλα στον καφέ σας;",
     "Thélete perissótero ghála ston kafé sas? — Do you want more milk in your coffee?"
    ],
    [
     "B",
     "Σας αρέσει η μουσική;",
     "Sas arési i mousikí? — Do you like music?"
    ],
    [
     "A",
     "Είσαι έτοιμη;",
     "Íse étimi? — Are you ready?"
    ],
    [
     "B",
     "Έχεις δίκιο.",
     "Échis dhíkio. — You're right."
    ],
    [
     "A",
     "Σου αρέσει η μουσική;",
     "Sou arési i mousikí? — Do you like music?"
    ],
    [
     "B",
     "Σου αρέσει το σχολείο;",
     "Sou arési to scholío? — Do you like school?"
    ]
   ],
   "qs": [
    {
     "q": "Which two lines are polite?",
     "a": [
      "the first four",
      "lines one to four"
     ]
    },
    {
     "q": "What does A ask the friend about?",
     "a": [
      "music",
      "whether she likes music"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At a conference you meet a woman you have never met before. Ask her politely whether she is Canadian.",
    "criteria": [
     "Uses the plural form Είστε",
     "Does not use the friend form Είσαι"
    ],
    "model": [
     "Είστε Καναδέζα;",
     "Íste Kanadhéza? — Are you Canadian?"
    ],
    "evidence": [
     "Είστε κουρασμένος;",
     "Íste kourasménos? — Are you tired?"
    ]
   },
   {
    "prompt": "You are talking with a close friend. Ask whether he likes music.",
    "criteria": [
     "Uses σου",
     "Does not use σας"
    ],
    "model": [
     "Σου αρέσει η μουσική;",
     "Sou arési i mousikí? — Do you like music?"
    ],
    "evidence": [
     "Σου αρέσει το σχολείο;",
     "Sou arési to scholío? — Do you like school?"
    ]
   },
   {
    "prompt": "You serve coffee to an older man you do not know. Ask politely whether he wants anything else.",
    "criteria": [
     "Uses the plural form Θέλετε",
     "Asks about anything else"
    ],
    "model": [
     "Θέλετε τίποτα άλλο;",
     "Thélete típota állo? — Do you want anything else?"
    ],
    "evidence": [
     "Θέλετε περισσότερο γάλα στον καφέ σας;",
     "Thélete perissótero ghála ston kafé sas? — Do you want more milk in your coffee?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: polite requests with σας παρακαλώ",
  "goal": "Make a request to a friend with σε παρακαλώ and the singular imperative, or politely with σας παρακαλώ and the plural imperative.",
  "can": [
   "I can say Σε παρακαλώ, πες μου and Σας παρακαλώ, πείτε μου.",
   "I can ask Μπορείς να μου δώσεις το αλάτι, σε παρακαλώ; and Μπορείτε να μου πείτε το όνομά σας παρακαλώ;",
   "I can say Με συγχωρείτε, τι ώρα είναι; to a stranger."
  ],
  "words": [
   [
    "συγχωρείτε",
    "excuse (polite)",
    "v",
    "sinchoríte"
   ],
   [
    "πείτε",
    "tell (polite)",
    "v",
    "píte"
   ],
   [
    "πες",
    "tell (informal)",
    "v",
    "pes"
   ],
   [
    "βοηθήστε",
    "help (polite)",
    "v",
    "voithíste"
   ],
   [
    "βοήθησέ",
    "help (informal)",
    "v",
    "voíthisé"
   ],
   [
    "κάντε",
    "do, make (polite)",
    "v",
    "kánde"
   ],
   [
    "γρήγορα",
    "quickly",
    "adv",
    "grígora"
   ],
   [
    "αλάτι",
    "salt",
    "n",
    "aláti"
   ],
   [
    "προσοχή",
    "attention",
    "n",
    "prosochí"
   ],
   [
    "ελάτε",
    "come (polite)",
    "v",
    "eláte"
   ],
   [
    "όνομά",
    "name",
    "n",
    "ónomá"
   ]
  ],
  "grammar": {
   "title": "Polite requests: σε παρακαλώ or σας παρακαλώ with the imperative",
   "summary": "Greek asks a friend with σε παρακαλώ and the singular imperative, and a stranger with σας παρακαλώ and the plural: Σας παρακαλώ, πείτε μου.",
   "body": [
    "A request to a friend uses **σε παρακαλώ** and the singular imperative: **Σε παρακαλώ, πες μου** (“Please, tell me”), **Σε παρακαλώ, κάνε γρήγορα** (“Please hurry”), **Βοήθησέ με, σε παρακαλώ** (“Help me, please”).",
    "The polite request uses **σας παρακαλώ** and the plural imperative: **Σας παρακαλώ, πείτε μου** (“Please, tell me”), **Σας παρακαλώ, κάντε γρήγορα** (“Please hurry”), **Βοηθήστε με, σας παρακαλώ** (“Help me, please”), **Σας παρακαλώ, ελάτε στις 2:30** (“Please come at 2:30”).",
    "Questions follow the same split: **Μπορείς να μου δώσεις το αλάτι, σε παρακαλώ;** (“Could you pass me the salt, please?”) to a friend, **Μπορείτε να μου πείτε το όνομά σας παρακαλώ;** (“May I have your name, please?”) to a stranger. In the polite form the possessive is **σας**.",
    "To get a stranger's attention, use **Με συγχωρείτε**: **Με συγχωρείτε, τι ώρα είναι;** (“Excuse me, what time is it?”), **Με συγχωρείτε, είστε καλά;** (“Excuse me, are you well?”). A short **παρακαλώ** after a noun is also a request: **Κρέας, παρακαλώ** (“Meat, please”). A polite wish uses θα θέλατε: **Θα θέλατε καφέ ή τσάι;** (“Would you like coffee or tea?”), against **Θα ήθελες λίγο τσάι, Τομ;**"
   ],
   "ex": [
    [
     "Σε παρακαλώ, πες μου.",
     "Se parakaló, pes mou. — Please, tell me."
    ],
    [
     "Σας παρακαλώ, πείτε μου.",
     "Sas parakaló, píte mou. — Please, tell me."
    ],
    [
     "Βοήθησέ με, σε παρακαλώ.",
     "Voíthisé me, se parakaló. — Help me, please."
    ],
    [
     "Βοηθήστε με, σας παρακαλώ.",
     "Voithíste me, sas parakaló. — Help me, please."
    ],
    [
     "Μπορείς να μου δώσεις το αλάτι, σε παρακαλώ;",
     "Borís na mou dhósis to aláti, se parakaló? — Could you pass me the salt, please?"
    ],
    [
     "Μπορείτε να μου πείτε το όνομά σας παρακαλώ;",
     "Boríte na mou píte to ónomá sas parakaló? — May I have your name, please?"
    ],
    [
     "Με συγχωρείτε, τι ώρα είναι;",
     "Me sinchoríte, ti óra íne? — Excuse me, what time is it?"
    ],
    [
     "Θα θέλατε καφέ ή τσάι;",
     "Tha thélate kafé í tsái? — Would you like coffee or tea?"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Greek: Please, tell me.",
     [
      "Σε παρακαλώ, πες μου."
     ]
    ],
    [
     "Ask a stranger politely in Greek: Please, tell me.",
     [
      "Σας παρακαλώ, πείτε μου."
     ]
    ],
    [
     "Ask a friend in Greek: Help me, please.",
     [
      "Βοήθησέ με, σε παρακαλώ."
     ]
    ],
    [
     "Ask a stranger politely in Greek: Help me, please.",
     [
      "Βοηθήστε με, σας παρακαλώ."
     ]
    ],
    [
     "Ask a stranger politely in Greek: Excuse me, what time is it?",
     [
      "Με συγχωρείτε, τι ώρα είναι;"
     ]
    ],
    [
     "Offer a stranger politely in Greek: Would you like coffee or tea?",
     [
      "Θα θέλατε καφέ ή τσάι;"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Σας παρακαλώ",
   "lines": [
    [
     "A",
     "Με συγχωρείτε, τι ώρα είναι;",
     "Me sinchoríte, ti óra íne? — Excuse me, what time is it?"
    ],
    [
     "B",
     "Σας παρακαλώ, ελάτε στις 2:30.",
     "Sas parakaló, eláte stis 2:30. — Please come at 2:30."
    ],
    [
     "A",
     "Μπορείτε να μου πείτε το όνομά σας παρακαλώ;",
     "Boríte na mou píte to ónomá sas parakaló? — May I have your name, please?"
    ],
    [
     "B",
     "Θα θέλατε καφέ ή τσάι;",
     "Tha thélate kafé í tsái? — Would you like coffee or tea?"
    ],
    [
     "A",
     "Μπορείς να μου δώσεις το αλάτι, σε παρακαλώ;",
     "Borís na mou dhósis to aláti, se parakaló? — Could you pass me the salt, please?"
    ],
    [
     "B",
     "Σε παρακαλώ, πες μου.",
     "Se parakaló, pes mou. — Please, tell me."
    ],
    [
     "A",
     "Σε παρακαλώ, κάνε γρήγορα.",
     "Se parakaló, káne ghríghora. — Please hurry."
    ],
    [
     "B",
     "Σας παρακαλώ, κάντε γρήγορα.",
     "Sas parakaló, kánde ghríghora. — Please hurry."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the stranger for?",
     "a": [
      "the name",
      "their name",
      "his name"
     ]
    },
    {
     "q": "What does A ask the friend to pass?",
     "a": [
      "the salt",
      "salt"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You stop a stranger in the street and want to know the time. Begin with the polite attention phrase.",
    "criteria": [
     "Uses Με συγχωρείτε",
     "Asks about the time"
    ],
    "model": [
     "Με συγχωρείτε, τι ώρα είναι;",
     "Me sinchoríte, ti óra íne? — Excuse me, what time is it?"
    ],
    "evidence": [
     "Με συγχωρείτε, είστε καλά;",
     "Me sinchoríte, íste kalá? — Excuse me, are you well?"
    ]
   },
   {
    "prompt": "At the dinner table a friend sits next to the salt. Ask him to pass it, using the informal please.",
    "criteria": [
     "Uses σε παρακαλώ",
     "Uses the singular Μπορείς"
    ],
    "model": [
     "Μπορείς να μου δώσεις το αλάτι, σε παρακαλώ;",
     "Borís na mou dhósis to aláti, se parakaló? — Could you pass me the salt, please?"
    ],
    "evidence": [
     "Σε παρακαλώ, δώσε μου μια απόδειξη.",
     "Se parakaló, dhóse mou mia apódhixi. — Please give me a receipt."
    ]
   },
   {
    "prompt": "At a reception desk you want a visitor you do not know to give you his name. Ask politely, with the polite please.",
    "criteria": [
     "Uses Μπορείτε",
     "Uses σας for your / his name"
    ],
    "model": [
     "Μπορείτε να μου πείτε το όνομά σας παρακαλώ;",
     "Boríte na mou píte to ónomá sas parakaló? — May I have your name, please?"
    ],
    "evidence": [
     "Μπορώ να έχω την προσοχή σας, παρακαλώ;",
     "Boró na écho tin prosochí sas, parakaló? — May I have your attention, please?"
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Register: formal wishes and titles: Θα ήθελα να, κύριε",
  "goal": "Phrase a formal wish or request with Θα ήθελα να and the polite form, and use titles such as κύριε and κυρίες και κύριοι.",
  "can": [
   "I can say Θα ήθελα να μείνετε to a stranger and Θα ήθελα να μείνεις to a friend.",
   "I can say Θα ήθελα να σας ζητήσω μια χάρη.",
   "I can address a customer with κύριε and an audience with Κυρίες και κύριοι."
  ],
  "words": [
   [
    "μείνετε",
    "you stay (polite)",
    "v",
    "mínete"
   ],
   [
    "μείνεις",
    "you stay (informal)",
    "v",
    "mínis"
   ],
   [
    "παραβρεθείτε",
    "you attend",
    "v",
    "paravrethíte"
   ],
   [
    "συνάντηση",
    "meeting",
    "n",
    "synántisi"
   ],
   [
    "χάρη",
    "favour",
    "n",
    "chári"
   ],
   [
    "ζητήσω",
    "I ask for",
    "v",
    "zitíso"
   ],
   [
    "κύριε",
    "sir",
    "n",
    "kýrie"
   ],
   [
    "κυρίες",
    "ladies",
    "n",
    "kiríes"
   ],
   [
    "κύριοι",
    "gentlemen",
    "n",
    "kýrioi"
   ],
   [
    "ευγενικό",
    "kind, polite",
    "adj",
    "evyenikó"
   ],
   [
    "εμπιστοσύνη",
    "trust",
    "n",
    "embistosíni"
   ],
   [
    "απαντήσετε",
    "you answer (polite)",
    "v",
    "apandísete"
   ],
   [
    "δυνατότητα",
    "possibility",
    "n",
    "dynatótita"
   ]
  ],
  "grammar": {
   "title": "Formal address: Θα ήθελα να, σας and titles",
   "summary": "Greek phrases a formal wish with Θα ήθελα να and the polite form, and adds a title: Θα ήθελα να μείνετε.",
   "body": [
    "A wish addressed to a friend has the singular verb: **Θα ήθελα να μείνεις** (“I'd like you to stay”), **Θα ήθελα να απαντήσεις στις ερωτήσεις μου** (“I would like you to answer my questions”). The polite version has the plural verb: **Θα ήθελα να μείνετε**, **Θα ήθελα να απαντήσετε στις ερωτήσεις μου**.",
    "In formal business the same pattern invites someone to an event or asks a favour: **Θα ήθελα να παραβρεθείτε αύριο στη συνάντηση** (“I'd like you to attend the meeting tomorrow”), **Θα ήθελα να σας ζητήσω μια χάρη** (“I would like to ask you a favor”), **Θα ήθελα να σας βοηθήσω** (“I'd like to help you”). The object **σας** is the polite “you”.",
    "Titles mark respect: **Τίποτε άλλο, κύριε;** (“Anything else, sir?”), **Θα χρειαστείτε τη χάρτινη τσάντα, κύριε;** (“Are you going to need the paper bag, sir?”), **Κυρίες και κύριοι...** (“Ladies and gentlemen...”). A person can also be addressed in the third person: **Είναι γιατρός ο κύριος;** (“Are you a doctor, sir?”).",
    "Thanks are formal with **σας**: **Σας ευχαριστώ που με προσκαλέσατε στο πάρτι** (“Thank you for inviting me to the party”) and **Είναι πολύ ευγενικό εκ μέρους σας** (“It is very kind of you”), against **Σε ευχαριστώ που ήρθες στο πάρτι μου** to a friend."
   ],
   "ex": [
    [
     "Θα ήθελα να μείνεις.",
     "Tha íthela na mínis. — I'd like you to stay."
    ],
    [
     "Θα ήθελα να μείνετε.",
     "Tha íthela na mínete. — I'd like you to stay."
    ],
    [
     "Θα ήθελα να παραβρεθείτε αύριο στη συνάντηση.",
     "Tha íthela na paravrethíte ávrio sti sinándisi. — I'd like you to attend the meeting tomorrow."
    ],
    [
     "Θα ήθελα να σας ζητήσω μια χάρη.",
     "Tha íthela na sas zitíso mia chári. — I would like to ask you a favor."
    ],
    [
     "Τίποτε άλλο, κύριε;",
     "Típote állo, kírie? — Anything else, sir?"
    ],
    [
     "Είναι γιατρός ο κύριος;",
     "Íne yatrós o kírios? — Are you a doctor, sir?"
    ],
    [
     "Σας ευχαριστώ που με προσκαλέσατε στο πάρτι.",
     "Sas efcharistó pou me proskalésate sto párti. — Thank you for inviting me to the party."
    ]
   ],
   "drills": [
    [
     "Tell a friend in Greek: I'd like you to stay.",
     [
      "Θα ήθελα να μείνεις."
     ]
    ],
    [
     "Tell a stranger politely in Greek: I'd like you to stay.",
     [
      "Θα ήθελα να μείνετε."
     ]
    ],
    [
     "Tell a business contact politely in Greek: I'd like you to attend the meeting tomorrow.",
     [
      "Θα ήθελα να παραβρεθείτε αύριο στη συνάντηση."
     ]
    ],
    [
     "Say politely in Greek: I would like to ask you a favor.",
     [
      "Θα ήθελα να σας ζητήσω μια χάρη."
     ]
    ],
    [
     "Ask a customer in Greek: Anything else, sir?",
     [
      "Τίποτε άλλο, κύριε;"
     ]
    ],
    [
     "Thank a host politely in Greek: Thank you for inviting me to the party.",
     [
      "Σας ευχαριστώ που με προσκαλέσατε στο πάρτι."
     ]
    ]
   ],
   "mistake": [
    "Θα ήθελα να μείνεις, κύριε.",
    "Θα ήθελα να μείνετε.",
    "With a stranger or a title such as κύριε, use the polite plural verb μείνετε; the singular μείνεις is for a friend."
   ]
  },
  "dialogue": {
   "title": "Με σεβασμό",
   "lines": [
    [
     "A",
     "Τίποτε άλλο, κύριε;",
     "Típote állo, kírie? — Anything else, sir?"
    ],
    [
     "B",
     "Θα ήθελα να σας ζητήσω μια χάρη.",
     "Tha íthela na sas zitíso mia chári. — I would like to ask you a favor."
    ],
    [
     "A",
     "Θα ήθελα να σας βοηθήσω, αν θα έχω αυτή τη δυνατότητα.",
     "Tha íthela na sas voithíso, an tha écho aftí ti dhinatótita. — I'd like to help you if I can."
    ],
    [
     "B",
     "Θα ήθελα να παραβρεθείτε αύριο στη συνάντηση.",
     "Tha íthela na paravrethíte ávrio sti sinándisi. — I'd like you to attend the meeting tomorrow."
    ],
    [
     "A",
     "Είναι πολύ ευγενικό εκ μέρους σας.",
     "Íne polí evyenikó ek mérous sas. — It is very kind of you."
    ],
    [
     "B",
     "Θα ήθελα να μείνετε.",
     "Tha íthela na mínete. — I'd like you to stay."
    ],
    [
     "A",
     "Σας ευχαριστώ που με προσκαλέσατε στο πάρτι.",
     "Sas efcharistó pou me proskalésate sto párti. — Thank you for inviting me to the party."
    ],
    [
     "B",
     "Κυρίες και κύριοι...",
     "Kiríes ke kírii... — Ladies and gentlemen..."
    ]
   ],
   "qs": [
    {
     "q": "What favour does B ask?",
     "a": [
      "to attend the meeting",
      "attend the meeting tomorrow"
     ]
    },
    {
     "q": "How does A thank B?",
     "a": [
      "thank you for inviting me to the party",
      "for inviting me to the party"
     ]
    }
   ]
  },
  "text": {
   "title": "Μια πρόσκληση",
   "kind": "Letter",
   "paras": [
    [
     "Κυρίες και κύριοι... Θα ήθελα να σας ζητήσω μια χάρη.",
     "Kiríes ke kírii... Tha íthela na sas zitíso mia chári. — Ladies and gentlemen... I would like to ask you a favor."
    ],
    [
     "Θα ήθελα να παραβρεθείτε αύριο στη συνάντηση. Θα ήθελα να μείνετε.",
     "Tha íthela na paravrethíte ávrio sti sinándisi. Tha íthela na mínete. — I'd like you to attend the meeting tomorrow. I'd like you to stay."
    ],
    [
     "Είναι πολύ ευγενικό εκ μέρους σας. Σας ευχαριστώ που με προσκαλέσατε στο πάρτι.",
     "Íne polí evyenikó ek mérous sas. Sas efcharistó pou me proskalésate sto párti. — It is very kind of you. Thank you for inviting me to the party."
    ]
   ],
   "qs": [
    {
     "q": "Whom does the writer address?",
     "a": [
      "ladies and gentlemen"
     ]
    },
    {
     "q": "What does the writer want them to attend?",
     "a": [
      "the meeting",
      "the meeting tomorrow"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a manager and want to invite a client you do not know to attend tomorrow's meeting. Phrase your wish politely.",
    "criteria": [
     "Uses Θα ήθελα να",
     "Uses the polite plural verb παραβρεθείτε"
    ],
    "model": [
     "Θα ήθελα να παραβρεθείτε αύριο στη συνάντηση.",
     "Tha íthela na paravrethíte ávrio sti sinándisi. — I'd like you to attend the meeting tomorrow."
    ],
    "evidence": [
     "Θα ήθελα να μείνετε.",
     "Tha íthela na mínete. — I'd like you to stay."
    ]
   },
   {
    "prompt": "You ask a friend to stay a little longer. Say it with the informal verb.",
    "criteria": [
     "Uses Θα ήθελα να",
     "Uses the singular verb μείνεις"
    ],
    "model": [
     "Θα ήθελα να μείνεις.",
     "Tha íthela na mínis. — I'd like you to stay."
    ],
    "evidence": [
     "Θα ήθελα να απαντήσεις στις ερωτήσεις μου.",
     "Tha íthela na apandísis stis erotísis mou. — I would like you to answer my questions."
    ]
   },
   {
    "prompt": "You work in a shop and a male customer you do not know is paying. Ask if he needs anything else, with a title.",
    "criteria": [
     "Uses the title κύριε",
     "Asks about anything else"
    ],
    "model": [
     "Τίποτε άλλο, κύριε;",
     "Típote állo, kírie? — Anything else, sir?"
    ],
    "evidence": [
     "Θα χρειαστείτε τη χάρτινη τσάντα, κύριε;",
     "Tha chriastíte ti chártini tsánda, kírie? — Are you going to need the paper bag, sir?"
    ]
   },
   {
    "prompt": "You are a guest and thank your host, whom you address politely, for inviting you to the party.",
    "criteria": [
     "Uses Σας ευχαριστώ",
     "Mentions the invitation to the party"
    ],
    "model": [
     "Σας ευχαριστώ που με προσκαλέσατε στο πάρτι.",
     "Sas efcharistó pou me proskalésate sto párti. — Thank you for inviting me to the party."
    ],
    "evidence": [
     "Σας ευχαριστούμε για την εμπιστοσύνη σας και σας το ανταποδίδουμε.",
     "Sas efcharistoúme ya tin embistosíni sas ke sas to andapodhídhoume. — We thank you for your trust and repay it to you."
    ]
   }
  ]
 }
]);
