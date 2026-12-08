import { advBlock } from './_adv.js';

// Greek (Modern) B1–C2 depth block: 11 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EL = advBlock('el', 26, [
 {
  "level": "B1",
  "title": "Experience and present results",
  "goal": "Describe experience and results up to the present, distinguishing already, just and never.",
  "can": [
   "Use έχω δει and έχουμε αποτύχει to report experience and results.",
   "Place ήδη, μόλις and ποτέ in the attested perfect constructions."
  ],
  "words": [
   [
    "έχω δει",
    "have seen",
    "phrase",
    "écho di"
   ],
   [
    "έχουμε αποτύχει",
    "we have failed",
    "phrase",
    "échoume apotíchi"
   ],
   [
    "μόλις",
    "just",
    "adv",
    "mólis"
   ],
   [
    "έχω φάει",
    "have eaten",
    "phrase",
    "écho fái"
   ],
   [
    "έχεις λείψει",
    "you have been missed",
    "phrase",
    "échis lípsi"
   ],
   [
    "ήδη",
    "already",
    "adv",
    "ídi"
   ],
   [
    "έχω ζητήσει",
    "have asked",
    "phrase",
    "écho zitísi"
   ],
   [
    "δουλέψει",
    "work (dependent form)",
    "v",
    "doulépsi"
   ],
   [
    "απίστευτα",
    "incredible",
    "adj",
    "apístefta"
   ],
   [
    "έχουμε κάνει",
    "we have done",
    "phrase",
    "échoume káni"
   ]
  ],
  "grammar": {
   "title": "Experience up to now",
   "summary": "Έχω ήδη πάει εκεί. means “I have already been there,” presenting an experience as relevant now.",
   "body": [
    "In **Το έχω δει.**, the speaker reports an experience without giving its date. Compare the result in **Έχουμε αποτύχει.**: the attempt has failed. These examples combine a present form of have with a following verb form; learn the combinations as given.",
    "**Έχω ήδη πάει εκεί.** places **ήδη** between the two verb forms to mark an experience as already completed. **Μόλις έχω φάει.** puts **μόλις** first to emphasize that eating happened very recently.",
    "For an experience that has never occurred, the evidence gives **Ποτέ δεν έχω ζητήσει από τον Τομ να δουλέψει την Κυριακή.** Notice both **ποτέ** and **δεν**. In contrast, **Αυτό είναι ένα από τα πιο απίστευτα πράγματα που έχουμε κάνει ποτέ.** uses **ποτέ** in the sense “ever”; the whole sentence determines the reading.",
    "**Μας έχεις λείψει.** means “We have missed you,” although the verb addresses “you.” Learn this as a complete expression of absence felt up to now; do not translate the English subject mechanically."
   ],
   "ex": [
    [
     "Το έχω δει.",
     "To écho di. — I've seen it."
    ],
    [
     "Έχουμε αποτύχει.",
     "Échoume apotíchi. — We have failed."
    ],
    [
     "Μόλις έχω φάει.",
     "Mólis écho fái. — I've just eaten."
    ],
    [
     "Μας έχεις λείψει.",
     "Mas échis lípsi. — We've missed you."
    ],
    [
     "Έχω ήδη πάει εκεί.",
     "Écho ídi pái ekí. — I've already been there."
    ],
    [
     "Ποτέ δεν έχω ζητήσει από τον Τομ να δουλέψει την Κυριακή.",
     "Poté den écho zitísi apó ton Tom na doulépsi tin Kiriakí. — I've never asked Tom to work on a Sunday."
    ]
   ],
   "drills": [
    [
     "Say in Greek: I've seen it.",
     [
      "Το έχω δει."
     ]
    ],
    [
     "Say in Greek: We have failed.",
     [
      "Έχουμε αποτύχει."
     ]
    ],
    [
     "Say in Greek: I've just eaten.",
     [
      "Μόλις έχω φάει."
     ]
    ],
    [
     "Say in Greek: We've missed you.",
     [
      "Μας έχεις λείψει."
     ]
    ],
    [
     "Say in Greek: I've already been there.",
     [
      "Έχω ήδη πάει εκεί."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Back from a difficult trip",
   "lines": [
    [
     "A",
     "Μόλις επέστρεψα από την Αυστραλία.",
     "Mólis epéstrepsa apó tin Afstralía. — I just got back from Australia."
    ],
    [
     "B",
     "Μας έχεις λείψει.",
     "Mas échis lípsi. — We've missed you."
    ],
    [
     "A",
     "Αυτό είναι ένα από τα πιο απίστευτα πράγματα που έχουμε κάνει ποτέ.",
     "Aftó íne éna apó ta pio apístefta prágmata pou échoume káni poté. — This is one of the most incredible things we've ever done."
    ],
    [
     "B",
     "Έχουμε αποτύχει.",
     "Échoume apotíchi. — We have failed."
    ],
    [
     "A",
     "Θα συνεχίσουμε.",
     "Tha sinechísoume. — We'll continue."
    ],
    [
     "B",
     "Μόλις έχω φάει.",
     "Mólis écho fái. — I've just eaten."
    ]
   ],
   "qs": [
    {
     "q": "Where has A just returned from?",
     "a": [
      "Australia."
     ]
    },
    {
     "q": "What outcome does B report?",
     "a": [
      "They have failed."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words to a friend after returning from a trip: describe previous experience, one recent action, a disappointing result and your decision to continue. Expand beyond the short model using only the supplied language.",
   "sub": "Include an already statement, a just statement and a result relevant now; keep the chronology clear.",
   "use": [
    "ήδη",
    "μόλις",
    "έχουμε αποτύχει"
   ],
   "model": [
    "Γεια σου, Μαρία! Μόλις επέστρεψα από την Αυστραλία. Όπως ξέρεις, έχω ήδη πάει εκεί δύο φορές, αλλά αυτό το ταξίδι ήταν διαφορετικό. Ο Τομ κι εγώ θέλαμε να περάσουμε την έρημο με τα ποδήλατα. Είναι ένα από τα πιο απίστευτα πράγματα που έχουμε κάνει ποτέ. Τις πρώτες μέρες όλα πήγαν καλά. Μετά χάλασε το ποδήλατό μου και γυρίσαμε πίσω. Έτσι, μέχρι τώρα έχουμε αποτύχει. Είμαι λίγο λυπημένος, αλλά θα συνεχίσουμε. Έχουμε ήδη αρχίσει να μαζεύουμε λεφτά και θέλουμε να πάμε ξανά του χρόνου. Εσύ έχεις πάει ποτέ στην Αυστραλία; Γράψε μου σύντομα! Νίκος",
    "The model links a return (μόλις), previous experience (έχω ήδη πάει) and a present result (έχουμε αποτύχει) before looking ahead."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Advice and commitments",
  "goal": "Ask what to do and distinguish personal necessity, advice and shared commitments.",
  "can": [
   "Use πρέπει να for personal necessity and advice.",
   "Use Να αρνηθούμε; and Τι θα 'πρεπε να κάνω; to seek a decision."
  ],
  "words": [
   [
    "πρέπει να",
    "must; should",
    "phrase",
    "prépi na"
   ],
   [
    "πηγαίνω",
    "be going",
    "v",
    "pigéno"
   ],
   [
    "τραγουδήσεις",
    "sing (dependent form)",
    "v",
    "tragoudísis"
   ],
   [
    "συνεχίσω",
    "continue (dependent form)",
    "v",
    "sinechíso"
   ],
   [
    "κοιμηθείς",
    "sleep (dependent form)",
    "v",
    "kimithís"
   ],
   [
    "αρνηθούμε",
    "refuse (dependent form)",
    "v",
    "arnithoúme"
   ],
   [
    "σεβαστούμε",
    "respect (dependent form)",
    "v",
    "sevastoúme"
   ],
   [
    "τηρήσουμε",
    "abide by (dependent form)",
    "v",
    "tirísoume"
   ],
   [
    "συμφωνίες",
    "agreements",
    "n",
    "simfoníes"
   ],
   [
    "πρόθυμοι",
    "willing",
    "adj",
    "próthimi"
   ],
   [
    "διαπραγματεύσουμε",
    "negotiate (dependent form)",
    "v",
    "diapragmatéfsoume"
   ]
  ],
  "grammar": {
   "title": "Necessity, advice and deliberation",
   "summary": "Πρέπει να κοιμηθείς. means “You should sleep,” using πρέπει να for advice.",
   "body": [
    "In **Ο Τομ πρέπει να μείνει.**, **πρέπει να** presents staying as necessary for Tom. **Πρέπει να πηγαίνω.** presents the speaker’s own need to leave. The examples keep **πρέπει** unchanged while the following verb identifies the person.",
    "The same frame can offer advice: **Πρέπει να κοιμηθείς.** and **Πρέπει να τραγουδήσεις.** address the listener. Whether the English rendering is “must” or “should” depends on how strong the requirement is in context; the frame alone does not settle that.",
    "**Να αρνηθούμε;** asks the other person to consider a shared decision: “Should we refuse?” **Τι θα 'πρεπε να κάνω;** asks for advice about the speaker’s next action. Practise these as deliberative questions, not statements of an established duty.",
    "A shared commitment can contain two actions: **Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν.** repeats **να** before the second action. **Είμαστε πρόθυμοι να διαπραγματεύσουμε.** instead expresses willingness; it does not by itself assert a duty."
   ],
   "ex": [
    [
     "Ο Τομ πρέπει να μείνει.",
     "O Tom prépi na míni. — Tom must stay."
    ],
    [
     "Πρέπει να πηγαίνω.",
     "Prépi na pigéno. — I must be going."
    ],
    [
     "Πρέπει να τραγουδήσεις.",
     "Prépi na tragoudísis. — You should sing."
    ],
    [
     "Πρέπει να συνεχίσω.",
     "Prépi na sinechíso. — I must continue."
    ],
    [
     "Πρέπει να κοιμηθείς.",
     "Prépi na kimithís. — You should sleep."
    ],
    [
     "Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν.",
     "Prépi na sevastoúme ke na tirísoume tis simfoníes pou éginan. — We have to respect and abide by the agreements that were made."
    ]
   ],
   "drills": [
    [
     "Ask whether we should refuse.",
     [
      "Να αρνηθούμε;"
     ]
    ],
    [
     "Ask what you should do, using the contracted form in the example.",
     [
      "Τι θα 'πρεπε να κάνω;"
     ]
    ],
    [
     "Advise one person to sleep.",
     [
      "Πρέπει να κοιμηθείς."
     ]
    ],
    [
     "State that Tom must stay.",
     [
      "Ο Τομ πρέπει να μείνει."
     ]
    ],
    [
     "State that you must continue.",
     [
      "Πρέπει να συνεχίσω."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Deciding whether to refuse",
   "lines": [
    [
     "A",
     "Να αρνηθούμε;",
     "Na arnithoúme? — Should we refuse?"
    ],
    [
     "B",
     "Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν.",
     "Prépi na sevastoúme ke na tirísoume tis simfoníes pou éginan. — We have to respect and abide by the agreements that were made."
    ],
    [
     "A",
     "Τι θα 'πρεπε να κάνω;",
     "Ti tha 'prepe na káno? — What should I do?"
    ],
    [
     "B",
     "Είμαστε πρόθυμοι να διαπραγματεύσουμε.",
     "Ímaste próthimi na diapragmatéfsoume. — We're willing to negotiate."
    ],
    [
     "A",
     "Πρέπει να συνεχίσω.",
     "Prépi na sinechíso. — I must continue."
    ],
    [
     "B",
     "Πρέπει να πηγαίνω.",
     "Prépi na pigéno. — I must be going."
    ]
   ],
   "qs": [
    {
     "q": "What possible decision does A raise?",
     "a": [
      "Refusing."
     ]
    },
    {
     "q": "What commitment does B invoke?",
     "a": [
      "Respecting and abiding by the agreements."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Reporting speech and uncertainty",
  "goal": "Report a question, a belief and an unresolved question about cost.",
  "can": [
   "Use ρώτησε αν to report a yes/no question.",
   "Use νομίζω πως and νομίζω ότι to introduce a belief.",
   "Recognise πόσο θα κόστιζε inside a report of uncertainty."
  ],
  "words": [
   [
    "ρώτησε",
    "asked",
    "v",
    "rótise"
   ],
   [
    "ήμουν",
    "I was",
    "v",
    "ímoun"
   ],
   [
    "ευτυχισμένος",
    "happy",
    "adj",
    "eftichisménos"
   ],
   [
    "νόημα",
    "sense; meaning",
    "n",
    "nóima"
   ],
   [
    "ήξερε",
    "knew",
    "v",
    "íxere"
   ],
   [
    "στα σίγουρα",
    "for certain",
    "phrase",
    "sta sígoura"
   ],
   [
    "κόστιζε",
    "would cost (in this report)",
    "v",
    "kóstize"
   ],
   [
    "καινούριος",
    "new",
    "adj",
    "kenoúrios"
   ],
   [
    "υπολογιστής",
    "computer",
    "n",
    "ipologistís"
   ],
   [
    "νομίζω",
    "I think",
    "v",
    "nomízo"
   ],
   [
    "υδρόγειος",
    "globe",
    "n",
    "idrógios"
   ],
   [
    "ανάποδα",
    "upside down",
    "adv",
    "anápoda"
   ]
  ],
  "grammar": {
   "title": "Reporting questions and beliefs",
   "summary": "Ο Τομ με ρώτησε αν ήμουν ευτυχισμένος. means “Tom asked me if I was happy.”",
   "body": [
    "In **Ο Τομ με ρώτησε αν ήμουν ευτυχισμένος.**, **αν** introduces what Tom asked: whether the speaker was happy. Here it reports a yes/no question; it does not introduce a condition for a future action.",
    "**Ο Τομ δεν ήξερε στα σίγουρα πόσο θα κόστιζε ένας καινούριος υπολογιστής.** embeds the unresolved question after a statement of not knowing. **πόσο** preserves the question about amount, while **στα σίγουρα** specifies certainty. Learn this attested report without assuming a universal tense-changing rule.",
    "**Νομίζω πως η υδρόγειος είναι ανάποδα.** introduces the speaker’s belief with **πως**. **Νομίζω ότι το νομοσχέδιό μας είναι ρεαλιστικό.** demonstrates **ότι** in the same belief-introducing role.",
    "Reporting and evaluating are separate acts. **Αυτό που είπε χθες ο Τομ δεν έχει πολύ νόημα.** evaluates the sense of Tom’s words without reproducing them. Use it when the issue is the content’s coherence rather than whether Tom spoke."
   ],
   "ex": [
    [
     "Ο Τομ με ρώτησε αν ήμουν ευτυχισμένος.",
     "O Tom me rótise an ímoun eftichisménos. — Tom asked me if I was happy."
    ],
    [
     "Αυτό που είπε χθες ο Τομ δεν έχει πολύ νόημα.",
     "Aftó pou ípe chthes o Tom den échi polí nóima. — What Tom said yesterday doesn't make much sense."
    ],
    [
     "Ο Τομ δεν ήξερε στα σίγουρα πόσο θα κόστιζε ένας καινούριος υπολογιστής.",
     "O Tom den íxere sta sígoura póso tha kóstize énas kenoúrios ipologistís. — Tom didn't know for certain how much a new computer would cost."
    ],
    [
     "Νομίζω πως η υδρόγειος είναι ανάποδα.",
     "Nomízo pos i idrógios íne anápoda. — I think the globe is upside down."
    ],
    [
     "Νομίζω ότι το νομοσχέδιό μας είναι ρεαλιστικό.",
     "Nomízo óti to nomoschédió mas íne realistikó. — I think that our bill is realistic."
    ]
   ],
   "drills": [
    [
     "Say in Greek: Tom asked me if I was happy.",
     [
      "Ο Τομ με ρώτησε αν ήμουν ευτυχισμένος."
     ]
    ],
    [
     "Say in Greek: What Tom said yesterday doesn't make much sense.",
     [
      "Αυτό που είπε χθες ο Τομ δεν έχει πολύ νόημα."
     ]
    ],
    [
     "Say in Greek: Tom didn't know for certain how much a new computer would cost.",
     [
      "Ο Τομ δεν ήξερε στα σίγουρα πόσο θα κόστιζε ένας καινούριος υπολογιστής."
     ]
    ],
    [
     "Say in Greek: I think the globe is upside down.",
     [
      "Νομίζω πως η υδρόγειος είναι ανάποδα."
     ]
    ],
    [
     "Say in Greek: I think that our bill is realistic.",
     [
      "Νομίζω ότι το νομοσχέδιό μας είναι ρεαλιστικό."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two colleagues reviewing a conversation",
   "lines": [
    [
     "A",
     "Αυτό που είπε χθες ο Τομ δεν έχει πολύ νόημα.",
     "Aftó pou ípe chthes o Tom den échi polí nóima. — What Tom said yesterday doesn't make much sense."
    ],
    [
     "B",
     "Δεν ξέρω ακόμη.",
     "Den xéro akómi. — I don't know yet."
    ],
    [
     "A",
     "Ο Τομ δεν ήξερε στα σίγουρα πόσο θα κόστιζε ένας καινούριος υπολογιστής.",
     "O Tom den íxere sta sígoura póso tha kóstize énas kenoúrios ipologistís. — Tom didn't know for certain how much a new computer would cost."
    ],
    [
     "B",
     "Συγγνώμη που διακόπτω.",
     "Singnómi pou diakópto. — Sorry to interrupt."
    ],
    [
     "A",
     "Ο Τομ με ρώτησε αν ήμουν ευτυχισμένος.",
     "O Tom me rótise an ímoun eftichisménos. — Tom asked me if I was happy."
    ],
    [
     "B",
     "Μας έχεις λείψει.",
     "Mas échis lípsi. — We've missed you."
    ]
   ],
   "qs": [
    {
     "q": "What was Tom unsure about?",
     "a": [
      "The cost of a new computer."
     ]
    },
    {
     "q": "What did Tom ask the speaker?",
     "a": [
      "Whether the speaker was happy."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Complaints and repair",
  "goal": "Explain a service problem, acknowledge responsibility and reassure the other person.",
  "can": [
   "Use Συγγνώμη που διακόπτω to open an interruption.",
   "Use Αναγνώρισα το λάθος μου and Δε θα ξανασυμβεί to acknowledge and repair a problem."
  ],
  "words": [
   [
    "συγγνώμη",
    "sorry; apology",
    "n",
    "singnómi"
   ],
   [
    "διακόπτω",
    "interrupt",
    "v",
    "diakópto"
   ],
   [
    "λάθος",
    "mistake; wrong",
    "n",
    "láthos"
   ],
   [
    "κλειδί",
    "key",
    "n",
    "klidí"
   ],
   [
    "κλειδωμένη",
    "locked",
    "adj",
    "klidoméni"
   ],
   [
    "αναγνώρισα",
    "acknowledged",
    "v",
    "anagnórisa"
   ],
   [
    "ξανασυμβεί",
    "happen again (dependent form)",
    "v",
    "xanasimví"
   ],
   [
    "ατύχημα",
    "accident",
    "n",
    "atíchima"
   ],
   [
    "εύκολο",
    "easy",
    "adj",
    "éfkolo"
   ],
   [
    "λύσω",
    "solve (dependent form)",
    "v",
    "líso"
   ],
   [
    "πρόβλημα",
    "problem",
    "n",
    "próvlima"
   ],
   [
    "τηλεφώνημα",
    "phone call",
    "n",
    "tilefónima"
   ]
  ],
  "grammar": {
   "title": "From the problem to a resolution",
   "summary": "Αναγνώρισα το λάθος μου. means “I acknowledged my mistake,” making responsibility explicit.",
   "body": [
    "**Συγγνώμη που διακόπτω.** gives an apology and immediately identifies the interruption. In a service exchange, this lets the speaker introduce a problem without beginning with an accusation.",
    "**Αυτή η πόρτα είναι κλειδωμένη.** describes an observable obstacle. **Πήρατε το λάθος κλειδί.** identifies a specific action behind a problem. Keep the description distinct from the attribution of responsibility: a locked door alone does not prove who took the key.",
    "**Αναγνώρισα το λάθος μου.** accepts responsibility. **Δε θα ξανασυμβεί. Ήταν ένα ατύχημα.** combines a promise about recurrence with an explanation of the earlier event; calling it an accident does not itself describe a repair.",
    "**Ήταν εύκολο για μένα να λύσω το πρόβλημα.** reports successful problem-solving from the speaker’s perspective. **Ευχαριστώ για το τηλεφώνημα.** then acknowledges the contact and can close the exchange."
   ],
   "ex": [
    [
     "Συγγνώμη που διακόπτω.",
     "Singnómi pou diakópto. — Sorry to interrupt."
    ],
    [
     "Πήρατε το λάθος κλειδί.",
     "Pírate to láthos klidí. — You took the wrong key."
    ],
    [
     "Αυτή η πόρτα είναι κλειδωμένη.",
     "Aftí i pórta íne klidoméni. — This door is locked."
    ],
    [
     "Αναγνώρισα το λάθος μου.",
     "Anagnórisa to láthos mou. — I acknowledged my mistake."
    ],
    [
     "Δε θα ξανασυμβεί. Ήταν ένα ατύχημα.",
     "De tha xanasimví. Ítan éna atíchima. — It won't happen again. It was an accident."
    ],
    [
     "Ήταν εύκολο για μένα να λύσω το πρόβλημα.",
     "Ítan éfkolo gia ména na líso to próvlima. — It was easy for me to solve the problem."
    ]
   ],
   "drills": [
    [
     "Say in Greek: Sorry to interrupt.",
     [
      "Συγγνώμη που διακόπτω."
     ]
    ],
    [
     "Say in Greek: You took the wrong key.",
     [
      "Πήρατε το λάθος κλειδί."
     ]
    ],
    [
     "Say in Greek: This door is locked.",
     [
      "Αυτή η πόρτα είναι κλειδωμένη."
     ]
    ],
    [
     "Say in Greek: I acknowledged my mistake.",
     [
      "Αναγνώρισα το λάθος μου."
     ]
    ],
    [
     "Say in Greek: It won't happen again. It was an accident.",
     [
      "Δε θα ξανασυμβεί. Ήταν ένα ατύχημα."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The wrong key",
   "lines": [
    [
     "A",
     "Συγγνώμη που διακόπτω.",
     "Singnómi pou diakópto. — Sorry to interrupt."
    ],
    [
     "B",
     "Αυτή η πόρτα είναι κλειδωμένη.",
     "Aftí i pórta íne klidoméni. — This door is locked."
    ],
    [
     "A",
     "Πήρατε το λάθος κλειδί.",
     "Pírate to láthos klidí. — You took the wrong key."
    ],
    [
     "B",
     "Αναγνώρισα το λάθος μου.",
     "Anagnórisa to láthos mou. — I acknowledged my mistake."
    ],
    [
     "A",
     "Ήταν εύκολο για μένα να λύσω το πρόβλημα.",
     "Ítan éfkolo gia ména na líso to próvlima. — It was easy for me to solve the problem."
    ],
    [
     "B",
     "Ευχαριστώ για το τηλεφώνημα.",
     "Efcharistó gia to tilefónima. — Thanks for calling."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the door?",
     "a": [
      "It is locked."
     ]
    },
    {
     "q": "Does B acknowledge a mistake?",
     "a": [
      "Yes."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Deduction and degrees of confidence",
  "goal": "Distinguish a tentative possibility, an inference and an emphatic assertion.",
  "can": [
   "Read πρέπει να as an inference in the attested identity statements.",
   "Distinguish ίσως, σίγουρα and αναμφίβολα as signals of different confidence."
  ],
  "words": [
   [
    "αδέρφια",
    "brothers; siblings",
    "n",
    "adérfia"
   ],
   [
    "σίγουρα",
    "surely",
    "adv",
    "sígoura"
   ],
   [
    "κάποιος",
    "somebody",
    "phrase",
    "kápios"
   ],
   [
    "αγαπάει",
    "loves",
    "v",
    "agapái"
   ],
   [
    "αναμφίβολα",
    "undoubtedly",
    "adv",
    "anamfívola"
   ],
   [
    "εύγλωττος",
    "eloquent",
    "adj",
    "évglottos"
   ],
   [
    "καταφέρετε",
    "manage; succeed (dependent form)",
    "v",
    "kataférete"
   ],
   [
    "σώματός",
    "of (his) body",
    "n",
    "sómatós"
   ],
   [
    "πρόδωσε",
    "gave away; betrayed",
    "v",
    "pródose"
   ],
   [
    "πείσει",
    "convince (dependent form)",
    "v",
    "písi"
   ],
   [
    "έπεισες",
    "you convinced",
    "v",
    "épises"
   ]
  ],
  "grammar": {
   "title": "Inference is different from obligation",
   "summary": "Πρέπει να είναι αδέρφια. means “They must be brothers,” expressing an inference about identity.",
   "body": [
    "**Πρέπει να είναι αδέρφια.** is an inference about who people are, not an instruction to become brothers. **Ο Τομ πρέπει να 'ναι από Βοστώνη.** similarly infers origin. Interpret **πρέπει να** in relation to the proposition that follows it.",
    "**Ίσως το καταφέρετε.** leaves success open as a possibility. **Σίγουρα κάποιος την αγαπάει.** presents the claim with much greater confidence. These are choices about the speaker’s commitment, not independent proof that a claim is true.",
    "**Ο Τομ αναμφίβολα είναι εύγλωττος.** explicitly removes doubt from the speaker’s presentation. An emphatic assessment can still require evidence; **Η γλώσσα του σώματός του τον πρόδωσε.** illustrates a different sentence that actually identifies a revealing cue.",
    "Separate persuasion from certainty. **Μ' έπεισες.** reports a change in the listener’s position, whereas **Κανένας λόγος δεν μπόρεσε να τον πείσει.** reports failure to persuade. Neither sentence measures the objective truth of the disputed claim."
   ],
   "ex": [
    [
     "Πρέπει να είναι αδέρφια.",
     "Prépi na íne adérfia. — They must be brothers."
    ],
    [
     "Ο Τομ πρέπει να 'ναι από Βοστώνη.",
     "O Tom prépi na 'ne apó Vostóni. — Tom must be from Boston."
    ],
    [
     "Σίγουρα κάποιος την αγαπάει.",
     "Sígoura kápios tin agapái. — Surely somebody loves her."
    ],
    [
     "Ο Τομ αναμφίβολα είναι εύγλωττος.",
     "O Tom anamfívola íne évglottos. — Tom certainly is eloquent."
    ],
    [
     "Ίσως το καταφέρετε.",
     "Ísos to kataférete. — Maybe you will manage it."
    ],
    [
     "Η γλώσσα του σώματός του τον πρόδωσε.",
     "I glóssa tou sómatós tou ton pródose. — His body language gave him away."
    ]
   ],
   "drills": [
    [
     "Say in Greek: They must be brothers.",
     [
      "Πρέπει να είναι αδέρφια."
     ]
    ],
    [
     "Say in Greek: Tom must be from Boston.",
     [
      "Ο Τομ πρέπει να 'ναι από Βοστώνη."
     ]
    ],
    [
     "Say in Greek: Surely somebody loves her.",
     [
      "Σίγουρα κάποιος την αγαπάει."
     ]
    ],
    [
     "Say in Greek: Tom certainly is eloquent.",
     [
      "Ο Τομ αναμφίβολα είναι εύγλωττος."
     ]
    ],
    [
     "Say in Greek: Maybe you will manage it.",
     [
      "Ίσως το καταφέρετε."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An assessment of Tom",
   "lines": [
    [
     "A",
     "Ο Τομ αναμφίβολα είναι εύγλωττος.",
     "O Tom anamfívola íne évglottos. — Tom certainly is eloquent."
    ],
    [
     "B",
     "Κανένας λόγος δεν μπόρεσε να τον πείσει.",
     "Kanénas lógos den bórese na ton písi. — No reason could convince him."
    ],
    [
     "A",
     "Η γλώσσα του σώματός του τον πρόδωσε.",
     "I glóssa tou sómatós tou ton pródose. — His body language gave him away."
    ],
    [
     "B",
     "Μ' έπεισες.",
     "M' épises. — You convinced me."
    ],
    [
     "A",
     "Είμαστε πρόθυμοι να διαπραγματεύσουμε.",
     "Ímaste próthimi na diapragmatéfsoume. — We're willing to negotiate."
    ],
    [
     "B",
     "Ίσως το καταφέρετε.",
     "Ísos to kataférete. — Maybe you will manage it."
    ]
   ],
   "qs": [
    {
     "q": "How does A assess Tom’s speaking ability?",
     "a": [
      "As certainly eloquent."
     ]
    },
    {
     "q": "Is the final prediction guaranteed?",
     "a": [
      "No, it is only a possibility."
     ]
    }
   ]
  },
  "text": {
   "title": "Confidence at a negotiation",
   "kind": "Opinion",
   "paras": [
    [
     "Ο Τομ αναμφίβολα είναι εύγλωττος. Κανένας λόγος δεν μπόρεσε να τον πείσει.",
     "O Tom anamfívola íne évglottos. Kanénas lógos den bórese na ton písi. — Tom certainly is eloquent. No reason could convince him."
    ],
    [
     "Η γλώσσα του σώματός του τον πρόδωσε. Μ' έπεισες.",
     "I glóssa tou sómatós tou ton pródose. M' épises. — His body language gave him away. You convinced me."
    ],
    [
     "Είμαστε πρόθυμοι να διαπραγματεύσουμε. Ίσως το καταφέρετε.",
     "Ímaste próthimi na diapragmatéfsoume. Ísos to kataférete. — We're willing to negotiate. Maybe you will manage it."
    ]
   ],
   "qs": [
    {
     "q": "Which sentence reports a change of mind?",
     "a": [
      "You convinced me."
     ]
    },
    {
     "q": "Does eloquence guarantee success in this passage?",
     "a": [
      "No. The final statement remains tentative."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Putting information in focus",
  "goal": "Highlight an agent, correct an identification and emphasize a surprising detail.",
  "can": [
   "Use είναι αυτός που to identify the person responsible.",
   "Use τότε ήταν που to focus a time.",
   "Interpret ακόμα και and paired και as emphasis."
  ],
  "words": [
   [
    "οργάνωσε",
    "organised; set up",
    "v",
    "orgánose"
   ],
   [
    "ροχάλιζε",
    "was snoring",
    "v",
    "rochálize"
   ],
   [
    "ακόμα και",
    "even",
    "phrase",
    "akóma ke"
   ],
   [
    "θήκες",
    "trays; cases",
    "n",
    "thíkes"
   ],
   [
    "παγάκια",
    "ice cubes",
    "n",
    "pagákia"
   ],
   [
    "κατάψυξη",
    "freezer",
    "n",
    "katápsixi"
   ],
   [
    "γλίτωσαν",
    "saved; avoided",
    "v",
    "glítosan"
   ],
   [
    "κόπο",
    "trouble; effort",
    "n",
    "kópo"
   ],
   [
    "έξοδα",
    "expense",
    "n",
    "éxoda"
   ],
   [
    "μόνοι τους",
    "by themselves",
    "phrase",
    "móni tous"
   ],
   [
    "τίτλος",
    "title",
    "n",
    "títlos"
   ],
   [
    "μεταφέρθηκε",
    "was transferred",
    "v",
    "metaférthike"
   ]
  ],
  "grammar": {
   "title": "Agent, time and additive focus",
   "summary": "Ο Τομ είναι αυτός που το οργάνωσε όλο αυτό. means “Tom is the one who set this all up,” singling out the agent.",
   "body": [
    "**Ο Τομ είναι αυτός που το οργάνωσε όλο αυτό.** singles out Tom as the responsible person. The learning target is the identification frame **είναι αυτός που**, rather than the formation of a relative clause already studied.",
    "**Δεν ήταν ο Θωμάς που ροχάλιζε.** rejects an identification: Tom was not the snorer. It does not assert that nobody was snoring. Likewise, **Ο Τομ δεν ήταν εκείνος που σκότωσε τη Μαίρη.** denies Tom’s responsibility for the specified action.",
    "**Τότε ήταν που ο τίτλος της Πρωτεύουσας της Μόδας μεταφέρθηκε από την Κωνσταντινούπολη στο Παρίσι.** places the time in focus through **Τότε ήταν που**. The reader is directed to when the transfer occurred, not just to the fact of transfer.",
    "**Πήρε ακόμα και τις θήκες για τα παγάκια απ' την κατάψυξη.** makes the trays a surprising inclusion through **ακόμα και**. **Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους.** instead balances two benefits with paired **και**: both effort and expense."
   ],
   "ex": [
    [
     "Ο Τομ είναι αυτός που το οργάνωσε όλο αυτό.",
     "O Tom íne aftós pou to orgánose ólo aftó. — Tom is the one who set this all up."
    ],
    [
     "Δεν ήταν ο Θωμάς που ροχάλιζε.",
     "Den ítan o Thomás pou rochálize. — Tom wasn't the one who was snoring."
    ],
    [
     "Πήρε ακόμα και τις θήκες για τα παγάκια απ' την κατάψυξη.",
     "Píre akóma ke tis thíkes gia ta pagákia ap' tin katápsixi. — She even took the ice-cube trays from the freezer."
    ],
    [
     "Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους.",
     "Glítosan ke kópo ke éxoda kánondás to móni tous. — They saved both trouble and expense by doing it themselves."
    ],
    [
     "Τότε ήταν που ο τίτλος της Πρωτεύουσας της Μόδας μεταφέρθηκε από την Κωνσταντινούπολη στο Παρίσι.",
     "Tóte ítan pou o títlos tis Protévousas tis Módas metaférthike apó tin Konstandinoúpoli sto Parísi. — It was then that the title of Fashion Capital was transferred from Constantinople to Paris."
    ],
    [
     "Ο Τομ δεν ήταν εκείνος που σκότωσε τη Μαίρη.",
     "O Tom den ítan ekínos pou skótose ti Méri. — Tom wasn't the one who killed Mary."
    ]
   ],
   "drills": [
    [
     "Say in Greek: Tom is the one who set this all up.",
     [
      "Ο Τομ είναι αυτός που το οργάνωσε όλο αυτό."
     ]
    ],
    [
     "Say in Greek: Tom wasn't the one who was snoring.",
     [
      "Δεν ήταν ο Θωμάς που ροχάλιζε."
     ]
    ],
    [
     "Say in Greek: She even took the ice-cube trays from the freezer.",
     [
      "Πήρε ακόμα και τις θήκες για τα παγάκια απ' την κατάψυξη."
     ]
    ],
    [
     "Say in Greek: They saved both trouble and expense by doing it themselves.",
     [
      "Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους."
     ]
    ],
    [
     "Say in Greek: It was then that the title of Fashion Capital was transferred from Constantinople to Paris.",
     [
      "Τότε ήταν που ο τίτλος της Πρωτεύουσας της Μόδας μεταφέρθηκε από την Κωνσταντινούπολη στο Παρίσι."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sorting out who did what",
   "lines": [
    [
     "A",
     "Ο Τομ είναι αυτός που το οργάνωσε όλο αυτό.",
     "O Tom íne aftós pou to orgánose ólo aftó. — Tom is the one who set this all up."
    ],
    [
     "B",
     "Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους.",
     "Glítosan ke kópo ke éxoda kánondás to móni tous. — They saved both trouble and expense by doing it themselves."
    ],
    [
     "A",
     "Πήρε ακόμα και τις θήκες για τα παγάκια απ' την κατάψυξη.",
     "Píre akóma ke tis thíkes gia ta pagákia ap' tin katápsixi. — She even took the ice-cube trays from the freezer."
    ],
    [
     "B",
     "Αυτό είναι απίθανο αποτέλεσμα.",
     "Aftó íne apíthano apotélesma. — This is an amazing result."
    ],
    [
     "A",
     "Δεν ήταν ο Θωμάς που ροχάλιζε.",
     "Den ítan o Thomás pou rochálize. — Tom wasn't the one who was snoring."
    ],
    [
     "B",
     "Συγγνώμη που διακόπτω.",
     "Singnómi pou diakópto. — Sorry to interrupt."
    ]
   ],
   "qs": [
    {
     "q": "Who organised everything?",
     "a": [
      "Tom."
     ]
    },
    {
     "q": "What two things were saved?",
     "a": [
      "Effort and expense.",
      "Trouble and expense."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words for colleagues reviewing an event. Identify the organiser, highlight both benefits of doing the work yourselves, and mention a surprising detail. Use the short model as a starting point and expand with supplied sentences.",
   "sub": "Use an identification frame, paired και, and ακόμα και with a detail that deserves emphasis.",
   "use": [
    "οργάνωσε",
    "ακόμα και",
    "έξοδα"
   ],
   "model": [
    "Αγαπητοί συνάδελφοι, η γιορτή του γραφείου πήγε πολύ καλά και θέλω να πω δυο λόγια γι' αυτήν. Ο Τομ είναι αυτός που το οργάνωσε όλο αυτό. Δεν ήταν ο διευθυντής που είχε την ιδέα, όπως νόμιζαν πολλοί. Ο Τομ και οι φίλοι του δεν ζήτησαν βοήθεια από καμία εταιρεία. Γλίτωσαν και κόπο και έξοδα κάνοντάς το μόνοι τους. Και κάτι που δεν περίμενε κανείς: για να έχουμε κρύα ποτά, ο Τομ πήρε ακόμα και τις θήκες για τα παγάκια απ' την κατάψυξη του σπιτιού του. Τότε ήταν που κατάλαβα πόσο σοβαρά το είχε πάρει. Το αποτέλεσμα ήταν απίθανο. Προτείνω να οργανώσουμε και την επόμενη γιορτή με τον ίδιο τρόπο.",
    "The model focuses the organiser (είναι αυτός που), balances two savings (και κόπο και έξοδα) and highlights an unexpected detail (ακόμα και)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Evidence and cautious stance",
  "goal": "Qualify claims by separating appearance, personal assessment and possible consequences.",
  "can": [
   "Use φαίνεται ότι and μου φαίνεται ότι to qualify a proposition.",
   "Interpret φαινομενικά and μπορεί να without turning an appearance or possibility into a fact."
  ],
  "words": [
   [
    "προφανώς",
    "apparently; evidently",
    "adv",
    "profanós"
   ],
   [
    "φαίνεται",
    "seems; appears",
    "v",
    "fénete"
   ],
   [
    "απλό",
    "simple",
    "adj",
    "apló"
   ],
   [
    "έχασα",
    "I lost",
    "v",
    "échasa"
   ],
   [
    "πορτοφόλι",
    "wallet",
    "n",
    "portofóli"
   ],
   [
    "σούπερμαρκετ",
    "supermarket",
    "n",
    "soúpermarket"
   ],
   [
    "φαινομενικά",
    "apparently; seemingly",
    "adv",
    "fenomeniká"
   ],
   [
    "γεγονός",
    "event; fact",
    "n",
    "gegonós"
   ],
   [
    "οδηγήσει",
    "lead (dependent form)",
    "v",
    "odigísi"
   ],
   [
    "εξαιρετικό",
    "extraordinary",
    "adj",
    "exeretikó"
   ],
   [
    "παραπλανούν",
    "deceive; mislead",
    "v",
    "paraplanoún"
   ]
  ],
  "grammar": {
   "title": "Qualifying the basis of a claim",
   "summary": "Φαίνεται ότι όλοι είστε λάθος. means “It appears that you are all mistaken,” presenting a conclusion as an appearance.",
   "body": [
    "**Φαίνεται ότι όλοι είστε λάθος.** marks the proposition as something that appears to be the case. In **Μου φαίνεται ότι μπορείς να το κάνεις αυτό μόνος σου.**, **μου** explicitly locates that assessment with the speaker. Neither wording supplies the underlying evidence.",
    "**Φαίνεται ότι έχασα το πορτοφόλι μου στο σούπερμαρκετ.** qualifies an account of a past event; the speaker is reconstructing what happened. **Φαίνεται ότι ο Τομ δεν ξέρει τίποτα γι' αυτό το θέμα.** instead qualifies an assessment of another person’s knowledge.",
    "**Ένα φαινομενικά μικρό γεγονός μπορεί να οδηγήσει σε ένα εξαιρετικό αποτέλεσμα.** contains two distinct qualifications. **φαινομενικά** concerns how small the event appears; **μπορεί να** makes the consequence possible rather than inevitable. Preserve both when explaining the claim.",
    "**Προφανώς, ο Τομ είναι άρρωστος.** offers an apparent conclusion, while **Δεν είναι τόσο απλό όσο φαίνεται.** explicitly warns that appearance may be misleading. Compare **Τα μάτια μας μας παραπλανούν.**; confident perception and reliable evidence are not the same thing."
   ],
   "ex": [
    [
     "Προφανώς, ο Τομ είναι άρρωστος.",
     "Profanós, o Tom íne árrostos. — Apparently, Tom is sick."
    ],
    [
     "Φαίνεται ότι όλοι είστε λάθος.",
     "Fénete óti óli íste láthos. — It appears that you are all mistaken."
    ],
    [
     "Φαίνεται ότι έχασα το πορτοφόλι μου στο σούπερμαρκετ.",
     "Fénete óti échasa to portofóli mou sto soúpermarket. — It seems that I lost my wallet at the supermarket."
    ],
    [
     "Φαίνεται ότι ο Τομ δεν ξέρει τίποτα γι' αυτό το θέμα.",
     "Fénete óti o Tom den xéri típota gi' aftó to théma. — It seems that Tom knows nothing about this matter."
    ],
    [
     "Ένα φαινομενικά μικρό γεγονός μπορεί να οδηγήσει σε ένα εξαιρετικό αποτέλεσμα.",
     "Éna fenomeniká mikró gegonós borí na odigísi se éna exeretikó apotélesma. — An apparently small event may lead to an extraordinary result."
    ],
    [
     "Μου φαίνεται ότι μπορείς να το κάνεις αυτό μόνος σου.",
     "Mou fénete óti borís na to kánis aftó mónos sou. — It seems to me that you can do this by yourself."
    ]
   ],
   "drills": [
    [
     "Say in Greek: Apparently, Tom is sick.",
     [
      "Προφανώς, ο Τομ είναι άρρωστος."
     ]
    ],
    [
     "Say in Greek: It appears that you are all mistaken.",
     [
      "Φαίνεται ότι όλοι είστε λάθος."
     ]
    ],
    [
     "Say in Greek: It seems that I lost my wallet at the supermarket.",
     [
      "Φαίνεται ότι έχασα το πορτοφόλι μου στο σούπερμαρκετ."
     ]
    ],
    [
     "Say in Greek: It seems that Tom knows nothing about this matter.",
     [
      "Φαίνεται ότι ο Τομ δεν ξέρει τίποτα γι' αυτό το θέμα."
     ]
    ],
    [
     "Say in Greek: An apparently small event may lead to an extraordinary result.",
     [
      "Ένα φαινομενικά μικρό γεγονός μπορεί να οδηγήσει σε ένα εξαιρετικό αποτέλεσμα."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reconstructing a lost wallet",
   "lines": [
    [
     "A",
     "Φαίνεται ότι έχασα το πορτοφόλι μου στο σούπερμαρκετ.",
     "Fénete óti échasa to portofóli mou sto soúpermarket. — It seems that I lost my wallet at the supermarket."
    ],
    [
     "B",
     "Μου φαίνεται ότι μπορείς να το κάνεις αυτό μόνος σου.",
     "Mou fénete óti borís na to kánis aftó mónos sou. — It seems to me that you can do this by yourself."
    ],
    [
     "A",
     "Δεν είναι τόσο απλό όσο φαίνεται.",
     "Den íne tóso apló óso fénete. — It's not as simple as it seems."
    ],
    [
     "B",
     "Τα μάτια μας μας παραπλανούν.",
     "Ta mátia mas mas paraplanoún. — Our eyes deceive us."
    ],
    [
     "A",
     "Φαίνεται ότι όλοι είστε λάθος.",
     "Fénete óti óli íste láthos. — It appears that you are all mistaken."
    ],
    [
     "B",
     "Αναγνώρισα το λάθος μου.",
     "Anagnórisa to láthos mou. — I acknowledged my mistake."
    ]
   ],
   "qs": [
    {
     "q": "Where does A think the wallet was lost?",
     "a": [
      "At the supermarket."
     ]
    },
    {
     "q": "Is the location stated as certain?",
     "a": [
      "No, it is presented as an impression."
     ]
    }
   ]
  },
  "text": {
   "title": "Do appearances settle the matter?",
   "kind": "Opinion",
   "paras": [
    [
     "Τα μάτια μας μας παραπλανούν. Δεν είναι τόσο απλό όσο φαίνεται.",
     "Ta mátia mas mas paraplanoún. Den íne tóso apló óso fénete. — Our eyes deceive us. It's not as simple as it seems."
    ],
    [
     "Φαίνεται ότι ο Τομ δεν ξέρει τίποτα γι' αυτό το θέμα. Φαίνεται ότι όλοι είστε λάθος.",
     "Fénete óti o Tom den xéri típota gi' aftó to théma. Fénete óti óli íste láthos. — It seems that Tom knows nothing about this matter. It appears that you are all mistaken."
    ],
    [
     "Ένα φαινομενικά μικρό γεγονός μπορεί να οδηγήσει σε ένα εξαιρετικό αποτέλεσμα. Μου φαίνεται ότι μπορείς να το κάνεις αυτό μόνος σου.",
     "Éna fenomeniká mikró gegonós borí na odigísi se éna exeretikó apotélesma. Mou fénete óti borís na to kánis aftó mónos sou. — An apparently small event may lead to an extraordinary result. It seems to me that you can do this by yourself."
    ]
   ],
   "qs": [
    {
     "q": "What can an apparently small event produce?",
     "a": [
      "An extraordinary result."
     ]
    },
    {
     "q": "Which wording makes the final assessment personal?",
     "a": [
      "It seems to me."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Shifting the narrative time frame",
  "goal": "Distinguish a prior completed event, a background activity and a duration extending to the present.",
  "can": [
   "Read είχαν ήδη κερδίσει with νωρίτερα as anterior to a past event.",
   "Distinguish καθώς ταξίδευε from the main narrative events.",
   "Contrast από … ως … with the present tense + από for something still going on."
  ],
  "words": [
   [
    "τελικός",
    "final",
    "adj",
    "telikós"
   ],
   [
    "τρόπαιο",
    "trophy",
    "n",
    "trópeo"
   ],
   [
    "νωρίτερα",
    "earlier",
    "adv",
    "norítera"
   ],
   [
    "είχαν ήδη κερδίσει",
    "had already won",
    "phrase",
    "íchan ídi kerdísi"
   ],
   [
    "εννέα",
    "nine",
    "adj",
    "ennéa"
   ],
   [
    "δεκαετίες",
    "decades",
    "n",
    "dekaetíes"
   ],
   [
    "έχω ζήσει",
    "I have lived",
    "phrase",
    "écho zísi"
   ],
   [
    "αραιοκατοικημένη",
    "sparsely populated",
    "adj",
    "areokatikiméni"
   ],
   [
    "σάγκα",
    "saga",
    "n",
    "sánga"
   ],
   [
    "εξορίστηκε",
    "was exiled",
    "v",
    "exorístike"
   ],
   [
    "ταξίδευε",
    "was travelling",
    "v",
    "taxídeve"
   ],
   [
    "ονομασία",
    "name; designation",
    "n",
    "onomasía"
   ]
  ],
  "grammar": {
   "title": "Before the story, during it and up to now",
   "summary": "Έχει ζήσει για εννέα δεκαετίες. means “He has lived for nine decades,” linking duration to the present.",
   "body": [
    "The match report **Ήταν ο τελικός αγώνας για τους Ολ Μπλακς, οι οποίοι είχαν ήδη κερδίσει το τρόπαιο δύο εβδομάδες νωρίτερα.** establishes a past match and then moves further back. **είχαν ήδη κερδίσει** marks the prior win; **δύο εβδομάδες νωρίτερα** measures its distance from that match, not from today.",
    "**Ο Νταν και η Λίντα ήταν παντρεμένοι από το 1994 ως το 2002.** gives both endpoints of a past interval. In contrast, **Ζω στο Realengo από το 1993.** uses the **present tense** with a starting point, because the residence still goes on. English says “I have lived”; Greek says “I live … since”.",
    "**Έχει ζήσει για εννέα δεκαετίες.** measures a duration, whereas **Ζω στο Realengo από το 1993.** identifies its starting point. The perfect έχει ζήσει sums up a life so far; the present ζω … από says what is still true.",
    "In the Greenland account, **Η Γροιλανδία ήταν αραιοκατοικημένη.** sets the scene. The same example uses **καθώς ταξίδευε προς τα δυτικά** as background to **βρήκε τη Γροιλανδία** and **της έδωσε αυτή την ονομασία**. Track the travel as the ongoing frame and the finding and naming as the advancing events."
   ],
   "ex": [
    [
     "Ήταν ο τελικός αγώνας για τους Ολ Μπλακς, οι οποίοι είχαν ήδη κερδίσει το τρόπαιο δύο εβδομάδες νωρίτερα.",
     "Ítan o telikós agónas gia tous Ol Blaks, i opíi íchan ídi kerdísi to trópeo dío evdomádes norítera. — It was the final match for the All Blacks, who had already won the trophy two weeks earlier."
    ],
    [
     "Ο Νταν και η Λίντα ήταν παντρεμένοι από το 1994 ως το 2002.",
     "O Dan ke i Línda ítan pandreméni apó to 1994 os to 2002. — Dan and Linda were married from 1994 to 2002."
    ],
    [
     "Έχει ζήσει για εννέα δεκαετίες.",
     "Échi zísi gia ennéa dekaetíes. — He has lived for nine decades."
    ],
    [
     "Ζω στο Realengo από το 1993.",
     "Zo sto Realengo apó to 1993. — I've lived in Realengo since 1993."
    ],
    [
     "Η Γροιλανδία ήταν αραιοκατοικημένη. Στη σκανδιναβική σάγκα αναφέρεται ότι ο Έρικ ο Ερυθρός εξορίστηκε από την Ισλανδία για φόνο και, καθώς ταξίδευε προς τα δυτικά, βρήκε τη Γροιλανδία και της έδωσε αυτή την ονομασία.",
     "I Grilandía ítan areokatikiméni. Sti skandinavikí sánga anaférete óti o Érik o Erithrós exorístike apó tin Islandía gia fóno ke, kathós taxídeve pros ta ditiká, vríke ti Grilandía ke tis édose aftí tin onomasía. — Greenland was sparsely populated. The Norse saga relates that Erik the Red was exiled from Iceland for murder and, while travelling west, found Greenland and gave it this name."
    ]
   ],
   "drills": [
    [
     "Say in Greek: It was the final match for the All Blacks, who had already won the trophy two weeks earlier.",
     [
      "Ήταν ο τελικός αγώνας για τους Ολ Μπλακς, οι οποίοι είχαν ήδη κερδίσει το τρόπαιο δύο εβδομάδες νωρίτερα."
     ]
    ],
    [
     "Say in Greek: Dan and Linda were married from 1994 to 2002.",
     [
      "Ο Νταν και η Λίντα ήταν παντρεμένοι από το 1994 ως το 2002."
     ]
    ],
    [
     "Say in Greek: He has lived for nine decades.",
     [
      "Έχει ζήσει για εννέα δεκαετίες."
     ]
    ],
    [
     "Say in Greek: I've lived in Realengo since 1993.",
     [
      "Ζω στο Realengo από το 1993."
     ]
    ],
    [
     "Say in Greek: Greenland was sparsely populated. The Norse saga relates that Erik the Red was exiled from Iceland for murder and, while travelling west, found Greenland and gave it this name.",
     [
      "Η Γροιλανδία ήταν αραιοκατοικημένη. Στη σκανδιναβική σάγκα αναφέρεται ότι ο Έρικ ο Ερυθρός εξορίστηκε από την Ισλανδία για φόνο και, καθώς ταξίδευε προς τα δυτικά, βρήκε τη Γροιλανδία και της έδωσε αυτή την ονομασία."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Comparing life histories",
   "lines": [
    [
     "A",
     "Ο Νταν και η Λίντα ήταν παντρεμένοι από το 1994 ως το 2002.",
     "O Dan ke i Línda ítan pandreméni apó to 1994 os to 2002. — Dan and Linda were married from 1994 to 2002."
    ],
    [
     "B",
     "Έχει ζήσει για εννέα δεκαετίες.",
     "Échi zísi gia ennéa dekaetíes. — He has lived for nine decades."
    ],
    [
     "A",
     "Ζω στο Realengo από το 1993.",
     "Zo sto Realengo apó to 1993. — I've lived in Realengo since 1993."
    ],
    [
     "B",
     "Πέρασα πολύ δύσκολα, αλλά δεν τα παράτησα.",
     "Pérasa polí dískola, allá den ta parátisa. — I went through a very difficult time, but I didn't give up."
    ],
    [
     "A",
     "Μου φαίνεται ότι μπορείς να το κάνεις αυτό μόνος σου.",
     "Mou fénete óti borís na to kánis aftó mónos sou. — It seems to me that you can do this by yourself."
    ],
    [
     "B",
     "Θα συνεχίσουμε.",
     "Tha sinechísoume. — We'll continue."
    ]
   ],
   "qs": [
    {
     "q": "What interval is given for the marriage?",
     "a": [
      "1994 to 2002."
     ]
    },
    {
     "q": "Since when has A lived in Realengo?",
     "a": [
      "Since 1993."
     ]
    }
   ]
  },
  "text": {
   "title": "Three time frames in a life-history discussion",
   "kind": "Article",
   "paras": [
    [
     "Ο Νταν και η Λίντα ήταν παντρεμένοι από το 1994 ως το 2002. Έχει ζήσει για εννέα δεκαετίες.",
     "O Dan ke i Línda ítan pandreméni apó to 1994 os to 2002. Échi zísi gia ennéa dekaetíes. — Dan and Linda were married from 1994 to 2002. He has lived for nine decades."
    ],
    [
     "Ζω στο Realengo από το 1993. Πέρασα πολύ δύσκολα, αλλά δεν τα παράτησα.",
     "Zo sto Realengo apó to 1993. Pérasa polí dískola, allá den ta parátisa. — I've lived in Realengo since 1993. I went through a very difficult time, but I didn't give up."
    ],
    [
     "Ήταν ο τελικός αγώνας για τους Ολ Μπλακς, οι οποίοι είχαν ήδη κερδίσει το τρόπαιο δύο εβδομάδες νωρίτερα. Κατέφτασε τελικά!",
     "Ítan o telikós agónas gia tous Ol Blaks, i opíi íchan ídi kerdísi to trópeo dío evdomádes norítera. Katéftase teliká! — It was the final match for the All Blacks, who had already won the trophy two weeks earlier. He finally arrived!"
    ]
   ],
   "qs": [
    {
     "q": "How long before the final had the team won the trophy?",
     "a": [
      "Two weeks."
     ]
    },
    {
     "q": "Which residence statement gives a starting date but no end date?",
     "a": [
      "The statement about Realengo."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words as a narrator comparing a completed period with experience extending to the present. Include a retrospective sports example that locates one event before another. Expand the compact model with relevant supplied material.",
   "sub": "Keep the marriage interval, the residence starting point and the earlier trophy win attached to their own subjects and time frames.",
   "use": [
    "νωρίτερα",
    "είχαν ήδη κερδίσει",
    "έχω ζήσει"
   ],
   "model": [
    "Κάποιες ιστορίες έχουν τελειώσει και κάποιες συνεχίζονται. Ο Νταν και η Λίντα ήταν παντρεμένοι από το 1994 ως το 2002. Εκείνα τα χρόνια ανήκουν πια στο παρελθόν. Η δική μου ιστορία, αντίθετα, δεν έχει κλείσει ακόμα. Μένω στο Realengo από το 1993 και έχω ζήσει εδώ και χαρές και λύπες. Πέρασα πολύ δύσκολα, αλλά δεν τα παράτησα. Όταν παντρεύτηκαν ο Νταν και η Λίντα, εγώ είχα ήδη έρθει εδώ· όταν τελείωσε ο γάμος τους, ήμουν ακόμα στο ίδιο σπίτι. Στον αθλητισμό, πάλι, το τέλος δεν έρχεται πάντα τελευταίο. Θυμάμαι ένα παιχνίδι που είδα κάποτε στην τηλεόραση. Ήταν ο τελικός αγώνας για τους Ολ Μπλακς, οι οποίοι είχαν ήδη κερδίσει το τρόπαιο δύο εβδομάδες νωρίτερα. Ήξερα, λοιπόν, ποιος είχε το τρόπαιο πριν αρχίσει ο αγώνας, κι όμως τον είδα μέχρι το τέλος.",
    "The model keeps a closed interval (ήταν παντρεμένοι από … ως …), present-linked experience (μένω … από το 1993, έχω ζήσει) and a past-before-past event (είχαν ήδη κερδίσει) distinct."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Editing a sourced news report",
  "goal": "Preserve source, time window and allegation status when editing a news briefing.",
  "can": [
   "Preserve the scope of είπε ότι and δήλωσε πως in attributed news.",
   "Keep φέρεται να as an allegation and retain περίπου and σχεδόν in numerical reports."
  ],
  "words": [
   [
    "σημειώθηκε",
    "was recorded",
    "v",
    "simióthike"
   ],
   [
    "σεισμική",
    "seismic",
    "adj",
    "sismikí"
   ],
   [
    "δραστηριότητα",
    "activity",
    "n",
    "drastiriótita"
   ],
   [
    "τελευταίες",
    "last; most recent",
    "adj",
    "teleftées"
   ],
   [
    "φέρεται",
    "is alleged; is reported",
    "v",
    "férete"
   ],
   [
    "τρίκυκλο",
    "three-wheeled",
    "adj",
    "tríkiklo"
   ],
   [
    "εκρηκτικά",
    "explosives",
    "n",
    "ekriktiká"
   ],
   [
    "δήλωσε",
    "stated",
    "v",
    "dílose"
   ],
   [
    "επίγνωση",
    "awareness",
    "n",
    "epígnosi"
   ],
   [
    "προειδοποιήσεις",
    "warnings",
    "n",
    "proidopiísis"
   ],
   [
    "καύσωνας",
    "heatwave",
    "n",
    "káfsonas"
   ],
   [
    "περίπου",
    "approximately",
    "adv",
    "perípou"
   ],
   [
    "σχεδόν",
    "almost",
    "adv",
    "schedón"
   ],
   [
    "παροχή",
    "supply; provision",
    "n",
    "parochí"
   ]
  ],
  "grammar": {
   "title": "Attribution, boundaries and editorial accuracy",
   "summary": "Ο άντρας φέρεται να οδηγούσε ένα τρίκυκλο όχημα οπλισμένο με εκρηκτικά το οποίο κατηύθυνε στο πλήθος. presents the driving as an allegation rather than an established fact.",
   "body": [
    "The meteorological report begins **Το Ισλανδικό Μετεωρολογικό Γραφείο είπε ακόμα ότι** and limits the observation to **τις τελευταίες 48 ώρες**. A faithful news summary must retain both who supplied the information and the observation window: no activity in that window is not a claim about all time.",
    "In **Ο άντρας φέρεται να οδηγούσε ένα τρίκυκλο όχημα οπλισμένο με εκρηκτικά το οποίο κατηύθυνε στο πλήθος.**, **φέρεται να** distances the report from an unqualified factual assertion. Editing out this phrase changes the status of the central claim, even if the remaining description is unchanged.",
    "The ministry report uses **δήλωσε πως είχε επίγνωση**: awareness is something the ministry stated, not something the narrator independently verified. In the spokesperson example, **δήλωσε πως «η Ανγκόλα οδεύει** begins a quoted assessment. Preserve whose assessment it is when shortening the report.",
    "The utilities report uses **περίπου 9400 οικίες** and **σχεδόν 100**. The first count is approximate; the second is presented as just below its stated number. The heatwave sentence, **Οι προειδοποιήσεις για την υγεία παραμένουν στη Νότια Ευρώπη, καθώς ο καύσωνας έχει ξεκινήσει.**, also retains an explicit geographical scope. These boundaries are part of the news, not expendable decoration."
   ],
   "ex": [
    [
     "Το Ισλανδικό Μετεωρολογικό Γραφείο είπε ακόμα ότι δεν σημειώθηκε σεισμική δραστηριότητα στο μέρος Χέκλα τις τελευταίες 48 ώρες.",
     "To Islandikó Meteorologikó Grafío ípe akóma óti den simióthike sismikí drastiriótita sto méros Chékla tis teleftées 48 óres. — The Icelandic Meteorological Office also said that no seismic activity was recorded in the Hekla area in the last 48 hours."
    ],
    [
     "Ο άντρας φέρεται να οδηγούσε ένα τρίκυκλο όχημα οπλισμένο με εκρηκτικά το οποίο κατηύθυνε στο πλήθος.",
     "O ándras férete na odigoúse éna tríkiklo óchima oplisméno me ekriktiká to opío katiíthine sto plíthos. — The man allegedly drove a three-wheeled vehicle armed with explosives into the crowd."
    ],
    [
     "Το Υπουργείο Οικονομίας, Εμπορίου και Βιομηχανίας της Ιαπωνίας (METI) δήλωσε πως είχε επίγνωση των 27 ατυχημάτων που σχετίζονταν με τις συσκευές.",
     "To Ipourgío Ikonomías, Emboríou ke Viomichanías tis Iaponías (METI) dílose pos íche epígnosi ton 27 atichimáton pou schetízondan me tis siskevés. — Japan's Ministry of Economy, Trade and Industry (METI) stated that it had been aware of the 27 accidents involving the devices."
    ],
    [
     "Οι προειδοποιήσεις για την υγεία παραμένουν στη Νότια Ευρώπη, καθώς ο καύσωνας έχει ξεκινήσει.",
     "I proidopiísis gia tin igía paraménoun sti Nótia Evrópi, kathós o káfsonas échi xekinísi. — Health warnings remain in Southern Europe as the heatwave has begun."
    ],
    [
     "Από Αναφορές γίνεται φανερό ότι περίπου 9400 οικίες στο συγκεκριμένο μέρος βρίσκονται χωρίς παροχή νερού και σχεδόν 100 χωρίς πρόσβαση σε ηλεκτρικό ρεύμα.",
     "Apó Anaforés gínete faneró óti perípou 9400 ikíes sto singekriméno méros vrískonde chorís parochí neroú ke schedón 100 chorís prósvasi se ilektrikó révma. — Reports indicate that about 9400 homes in the area are without water supply and almost 100 without access to electricity."
    ],
    [
     "Ο εκπρόσωπος των Γιατρών Χωρίς Σύνορα, Richard Veerman, δήλωσε πως «η Ανγκόλα οδεύει προς τη χειρότερη επιδημία όλων των εποχών και η κατάσταση παραμένει πολύ άσχημη στην Ανγκόλα».",
     "O ekprósopos ton Giatrón Chorís Sínora, Richard Veerman, dílose pos «i Anngóla odévi pros ti chiróteri epidimía ólon ton epochón ke i katástasi paraméni polí áschimi stin Anngóla». — The spokesperson for Doctors Without Borders, Richard Veerman, stated that Angola was heading towards its worst epidemic ever and that the situation remained very bad in Angola."
    ]
   ],
   "drills": [
    [
     "Reproduce the supplied seismic report, including institution, place and 48-hour window.",
     [
      "Το Ισλανδικό Μετεωρολογικό Γραφείο είπε ακόμα ότι δεν σημειώθηκε σεισμική δραστηριότητα στο μέρος Χέκλα τις τελευταίες 48 ώρες."
     ]
    ],
    [
     "Reproduce the supplied vehicle allegation without upgrading it to a fact.",
     [
      "Ο άντρας φέρεται να οδηγούσε ένα τρίκυκλο όχημα οπλισμένο με εκρηκτικά το οποίο κατηύθυνε στο πλήθος."
     ]
    ],
    [
     "Reproduce the ministry statement, retaining its claimed awareness of 27 accidents.",
     [
      "Το Υπουργείο Οικονομίας, Εμπορίου και Βιομηχανίας της Ιαπωνίας (METI) δήλωσε πως είχε επίγνωση των 27 ατυχημάτων που σχετίζονταν με τις συσκευές."
     ]
    ],
    [
     "State the supplied health-warning report, retaining Southern Europe and the heatwave.",
     [
      "Οι προειδοποιήσεις για την υγεία παραμένουν στη Νότια Ευρώπη, καθώς ο καύσωνας έχει ξεκινήσει."
     ]
    ],
    [
     "Reproduce the utilities report with both numerical qualifications and both services.",
     [
      "Από Αναφορές γίνεται φανερό ότι περίπου 9400 οικίες στο συγκεκριμένο μέρος βρίσκονται χωρίς παροχή νερού και σχεδόν 100 χωρίς πρόσβαση σε ηλεκτρικό ρεύμα."
     ]
    ]
   ],
   "mistake": [
    "Ο άντρας οδηγούσε ένα τρίκυκλο όχημα οπλισμένο με εκρηκτικά το οποίο κατηύθυνε στο πλήθος.",
    "Ο άντρας φέρεται να οδηγούσε ένα τρίκυκλο όχημα οπλισμένο με εκρηκτικά το οποίο κατηύθυνε στο πλήθος.",
    "In a brief based only on the supplied allegation, the first version wrongly presents the driving as fact. Restore φέρεται να to preserve the source’s evidential limit; the first sentence is grammatical but editorially inappropriate here."
   ]
  },
  "dialogue": {
   "title": "Editor and reporter: checking two briefs",
   "lines": [
    [
     "A",
     "Το Ισλανδικό Μετεωρολογικό Γραφείο είπε ακόμα ότι δεν σημειώθηκε σεισμική δραστηριότητα στο μέρος Χέκλα τις τελευταίες 48 ώρες.",
     "To Islandikó Meteorologikó Grafío ípe akóma óti den simióthike sismikí drastiriótita sto méros Chékla tis teleftées 48 óres. — The Icelandic Meteorological Office also said that no seismic activity was recorded in the Hekla area in the last 48 hours."
    ],
    [
     "B",
     "Δεν είναι τόσο απλό όσο φαίνεται.",
     "Den íne tóso apló óso fénete. — It's not as simple as it seems."
    ],
    [
     "A",
     "Το Υπουργείο Οικονομίας, Εμπορίου και Βιομηχανίας της Ιαπωνίας (METI) δήλωσε πως είχε επίγνωση των 27 ατυχημάτων που σχετίζονταν με τις συσκευές.",
     "To Ipourgío Ikonomías, Emboríou ke Viomichanías tis Iaponías (METI) dílose pos íche epígnosi ton 27 atichimáton pou schetízondan me tis siskevés. — Japan's Ministry of Economy, Trade and Industry (METI) stated that it had been aware of the 27 accidents involving the devices."
    ],
    [
     "B",
     "Τα μάτια μας μας παραπλανούν.",
     "Ta mátia mas mas paraplanoún. — Our eyes deceive us."
    ],
    [
     "A",
     "Από Αναφορές γίνεται φανερό ότι περίπου 9400 οικίες στο συγκεκριμένο μέρος βρίσκονται χωρίς παροχή νερού και σχεδόν 100 χωρίς πρόσβαση σε ηλεκτρικό ρεύμα.",
     "Apó Anaforés gínete faneró óti perípou 9400 ikíes sto singekriméno méros vrískonde chorís parochí neroú ke schedón 100 chorís prósvasi se ilektrikó révma. — Reports indicate that about 9400 homes in the area are without water supply and almost 100 without access to electricity."
    ],
    [
     "B",
     "Αυτό είναι απίθανο αποτέλεσμα.",
     "Aftó íne apíthano apotélesma. — This is an amazing result."
    ]
   ],
   "qs": [
    {
     "q": "Which institution supplied the seismic report?",
     "a": [
      "The Icelandic Meteorological Office."
     ]
    },
    {
     "q": "Are the utility counts exact?",
     "a": [
      "No: one is approximate and the other is almost a stated number."
     ]
    }
   ]
  },
  "text": {
   "title": "A desk briefing: three separate reports",
   "kind": "Article",
   "paras": [
    [
     "Το Ισλανδικό Μετεωρολογικό Γραφείο είπε ακόμα ότι δεν σημειώθηκε σεισμική δραστηριότητα στο μέρος Χέκλα τις τελευταίες 48 ώρες. Δεν είναι τόσο απλό όσο φαίνεται.",
     "To Islandikó Meteorologikó Grafío ípe akóma óti den simióthike sismikí drastiriótita sto méros Chékla tis teleftées 48 óres. Den íne tóso apló óso fénete. — The Icelandic Meteorological Office also said that no seismic activity was recorded in the Hekla area in the last 48 hours. It's not as simple as it seems."
    ],
    [
     "Το Υπουργείο Οικονομίας, Εμπορίου και Βιομηχανίας της Ιαπωνίας (METI) δήλωσε πως είχε επίγνωση των 27 ατυχημάτων που σχετίζονταν με τις συσκευές. Ο άντρας φέρεται να οδηγούσε ένα τρίκυκλο όχημα οπλισμένο με εκρηκτικά το οποίο κατηύθυνε στο πλήθος.",
     "To Ipourgío Ikonomías, Emboríou ke Viomichanías tis Iaponías (METI) dílose pos íche epígnosi ton 27 atichimáton pou schetízondan me tis siskevés. O ándras férete na odigoúse éna tríkiklo óchima oplisméno me ekriktiká to opío katiíthine sto plíthos. — Japan's Ministry of Economy, Trade and Industry (METI) stated that it had been aware of the 27 accidents involving the devices. The man allegedly drove a three-wheeled vehicle armed with explosives into the crowd."
    ],
    [
     "Οι προειδοποιήσεις για την υγεία παραμένουν στη Νότια Ευρώπη, καθώς ο καύσωνας έχει ξεκινήσει. Από Αναφορές γίνεται φανερό ότι περίπου 9400 οικίες στο συγκεκριμένο μέρος βρίσκονται χωρίς παροχή νερού και σχεδόν 100 χωρίς πρόσβαση σε ηλεκτρικό ρεύμα.",
     "I proidopiísis gia tin igía paraménoun sti Nótia Evrópi, kathós o káfsonas échi xekinísi. Apó Anaforés gínete faneró óti perípou 9400 ikíes sto singekriméno méros vrískonde chorís parochí neroú ke schedón 100 chorís prósvasi se ilektrikó révma. — Health warnings remain in Southern Europe as the heatwave has begun. Reports indicate that about 9400 homes in the area are without water supply and almost 100 without access to electricity."
    ]
   ],
   "qs": [
    {
     "q": "What does the ministry claim to have known about?",
     "a": [
      "27 accidents involving the devices."
     ]
    },
    {
     "q": "Does the vehicle report establish guilt?",
     "a": [
      "No. It retains allegation wording."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Administrative precision and accountability",
  "goal": "Distinguish administrative actions, unresolved status, willingness and binding commitments.",
  "can": [
   "Interpret the action series λάβει, εκτελέσει, αναθέσει and θέσει without conflating their objects.",
   "Distinguish μη επιλυμένα προβλήματα from a claim that no problems exist.",
   "Separate πρόθυμοι from πρέπει in an administrative exchange."
  ],
  "words": [
   [
    "διευθυντή",
    "manager (oblique form)",
    "n",
    "diefthindí"
   ],
   [
    "δυσκολεύεται",
    "has difficulty",
    "v",
    "diskolévete"
   ],
   [
    "δημοφιλείς",
    "popular",
    "adj",
    "dimofilís"
   ],
   [
    "αποφάσεις",
    "decisions",
    "n",
    "apofásis"
   ],
   [
    "πειθαρχικά",
    "disciplinary",
    "adj",
    "pitharchiká"
   ],
   [
    "μέτρα",
    "measures",
    "n",
    "métra"
   ],
   [
    "αξιολογήσεις",
    "evaluations",
    "n",
    "axiologísis"
   ],
   [
    "αναθέσει",
    "assign (dependent form)",
    "v",
    "anathési"
   ],
   [
    "ευθύνες",
    "responsibilities",
    "n",
    "efthínes"
   ],
   [
    "θέσει",
    "place; put (dependent form)",
    "v",
    "thési"
   ],
   [
    "μη επιλυμένα",
    "unresolved",
    "phrase",
    "mi epiliména"
   ],
   [
    "συζητείται",
    "is being discussed",
    "v",
    "sizitíte"
   ]
  ],
  "grammar": {
   "title": "Administrative actions have different objects",
   "summary": "Υπάρχουν πολλά μη επιλυμένα προβλήματα. means “There are many unresolved problems,” describing their unresolved status.",
   "body": [
    "The manager example distinguishes **να λάβει μη δημοφιλείς αποφάσεις** from **να λάβει πειθαρχικά μέτρα**. The repeated verb does not make the objects interchangeable: the first concerns decisions, the second disciplinary measures. Preserve that distinction in a personnel or governance summary.",
    "The same example continues **να εκτελέσει αξιολογήσεις, να αναθέσει ευθύνες και να θέσει άτομα προ των ευθυνών τους**. Evaluating, allocating responsibility and holding people accountable are separate actions. Repetition of **να** makes each action visible within the series governed by **δυσκολεύεται**.",
    "**Υπάρχουν πολλά μη επιλυμένα προβλήματα.** affirms the existence of problems and marks them as unresolved with **μη επιλυμένα**. **Η ερώτησή σας δεν ανήκει στο θέμα το οποίο συζητείται.** instead excludes a question from the current topic. Neither statement claims that a resolution has been achieved.",
    "**Είμαστε πρόθυμοι να διαπραγματεύσουμε.** records willingness to negotiate. **Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν.** states an obligation about agreements already made. In a minute or briefing, do not report willingness as if it were acceptance of a particular agreement."
   ],
   "ex": [
    [
     "Αυτό το είδος διευθυντή δυσκολεύεται να λάβει μη δημοφιλείς αποφάσεις, να λάβει πειθαρχικά μέτρα, να εκτελέσει αξιολογήσεις, να αναθέσει ευθύνες και να θέσει άτομα προ των ευθυνών τους.",
     "Aftó to ídos diefthindí diskolévete na lávi mi dimofilís apofásis, na lávi pitharchiká métra, na ektelési axiologísis, na anathési efthínes ke na thési átoma pro ton efthinón tous. — This type of manager has difficulty making unpopular decisions, taking disciplinary measures, carrying out evaluations, assigning responsibilities and holding people accountable."
    ],
    [
     "Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν.",
     "Prépi na sevastoúme ke na tirísoume tis simfoníes pou éginan. — We have to respect and abide by the agreements that were made."
    ],
    [
     "Η ερώτησή σας δεν ανήκει στο θέμα το οποίο συζητείται.",
     "I erótisí sas den aníki sto théma to opío sizitíte. — Your question does not belong to the topic under discussion."
    ],
    [
     "Υπάρχουν πολλά μη επιλυμένα προβλήματα.",
     "Ipárchoun pollá mi epiliména provlímata. — There are many unresolved problems."
    ],
    [
     "Είμαστε πρόθυμοι να διαπραγματεύσουμε.",
     "Ímaste próthimi na diapragmatéfsoume. — We're willing to negotiate."
    ],
    [
     "Ποια είναι η συμφωνία;",
     "Pia íne i simfonía? — What is the agreement?"
    ]
   ],
   "drills": [
    [
     "Reproduce the complete supplied description of the manager’s five difficulties.",
     [
      "Αυτό το είδος διευθυντή δυσκολεύεται να λάβει μη δημοφιλείς αποφάσεις, να λάβει πειθαρχικά μέτρα, να εκτελέσει αξιολογήσεις, να αναθέσει ευθύνες και να θέσει άτομα προ των ευθυνών τους."
     ]
    ],
    [
     "State the obligation to respect and abide by agreements already made.",
     [
      "Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν."
     ]
    ],
    [
     "Formally state that the question is outside the topic under discussion.",
     [
      "Η ερώτησή σας δεν ανήκει στο θέμα το οποίο συζητείται."
     ]
    ],
    [
     "State that many problems remain unresolved, using the supplied existence statement.",
     [
      "Υπάρχουν πολλά μη επιλυμένα προβλήματα."
     ]
    ],
    [
     "State willingness to negotiate without asserting an agreement.",
     [
      "Είμαστε πρόθυμοι να διαπραγματεύσουμε."
     ]
    ]
   ],
   "mistake": [
    "Δεν υπάρχουν πολλά μη επιλυμένα προβλήματα.",
    "Υπάρχουν πολλά μη επιλυμένα προβλήματα.",
    "For a record intended to say that many unresolved problems exist, adding Δεν reverses the main claim. Keep the negation inside μη επιλυμένα, where it describes resolution status; the first sentence is grammatical but conveys the wrong record."
   ]
  },
  "dialogue": {
   "title": "A meeting on managerial responsibilities",
   "lines": [
    [
     "A",
     "Αυτό το είδος διευθυντή δυσκολεύεται να λάβει μη δημοφιλείς αποφάσεις, να λάβει πειθαρχικά μέτρα, να εκτελέσει αξιολογήσεις, να αναθέσει ευθύνες και να θέσει άτομα προ των ευθυνών τους.",
     "Aftó to ídos diefthindí diskolévete na lávi mi dimofilís apofásis, na lávi pitharchiká métra, na ektelési axiologísis, na anathési efthínes ke na thési átoma pro ton efthinón tous. — This type of manager has difficulty making unpopular decisions, taking disciplinary measures, carrying out evaluations, assigning responsibilities and holding people accountable."
    ],
    [
     "B",
     "Υπάρχουν πολλά μη επιλυμένα προβλήματα.",
     "Ipárchoun pollá mi epiliména provlímata. — There are many unresolved problems."
    ],
    [
     "A",
     "Είμαστε πρόθυμοι να διαπραγματεύσουμε.",
     "Ímaste próthimi na diapragmatéfsoume. — We're willing to negotiate."
    ],
    [
     "B",
     "Ποια είναι η συμφωνία;",
     "Pia íne i simfonía? — What is the agreement?"
    ],
    [
     "A",
     "Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν.",
     "Prépi na sevastoúme ke na tirísoume tis simfoníes pou éginan. — We have to respect and abide by the agreements that were made."
    ],
    [
     "B",
     "Έχουμε αντίθετες γνώμες.",
     "Échoume andíthetes gnómes. — We have opposite opinions."
    ]
   ],
   "qs": [
    {
     "q": "Which management tasks are mentioned?",
     "a": [
      "Decisions, disciplinary measures, evaluations, assigning responsibilities and accountability."
     ]
    },
    {
     "q": "Does willingness to negotiate establish agreement?",
     "a": [
      "No."
     ]
    }
   ]
  },
  "text": {
   "title": "Notes on an unresolved negotiation",
   "kind": "Article",
   "paras": [
    [
     "Αυτό το είδος διευθυντή δυσκολεύεται να λάβει μη δημοφιλείς αποφάσεις, να λάβει πειθαρχικά μέτρα, να εκτελέσει αξιολογήσεις, να αναθέσει ευθύνες και να θέσει άτομα προ των ευθυνών τους. Υπάρχουν πολλά μη επιλυμένα προβλήματα.",
     "Aftó to ídos diefthindí diskolévete na lávi mi dimofilís apofásis, na lávi pitharchiká métra, na ektelési axiologísis, na anathési efthínes ke na thési átoma pro ton efthinón tous. Ipárchoun pollá mi epiliména provlímata. — This type of manager has difficulty making unpopular decisions, taking disciplinary measures, carrying out evaluations, assigning responsibilities and holding people accountable. There are many unresolved problems."
    ],
    [
     "Είμαστε πρόθυμοι να διαπραγματεύσουμε. Ποια είναι η συμφωνία;",
     "Ímaste próthimi na diapragmatéfsoume. Pia íne i simfonía? — We're willing to negotiate. What is the agreement?"
    ],
    [
     "Πρέπει να σεβαστούμε και να τηρήσουμε τις συμφωνίες που έγιναν. Έχουμε αντίθετες γνώμες.",
     "Prépi na sevastoúme ke na tirísoume tis simfoníes pou éginan. Échoume andíthetes gnómes. — We have to respect and abide by the agreements that were made. We have opposite opinions."
    ]
   ],
   "qs": [
    {
     "q": "What status do the problems have?",
     "a": [
      "They are unresolved."
     ]
    },
    {
     "q": "What disagreement remains at the end?",
     "a": [
      "The participants hold opposite opinions."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Explaining science to another audience",
  "goal": "Make a scientific explanation accessible while retaining its causal and evidential limits.",
  "can": [
   "Use the parenthetical equivalence βασική (αλκαλική) to clarify terminology.",
   "Preserve ανάλογα με το πόσο and υψηλών συγκεντρώσεων when explaining variable effects.",
   "Retain οι επιστήμονες πιστεύουν when mediating a scientific interpretation."
  ],
  "words": [
   [
    "χυμός",
    "juice",
    "n",
    "chimós"
   ],
   [
    "λάχανου",
    "of cabbage",
    "n",
    "láchanou"
   ],
   [
    "όξινη",
    "acidic",
    "adj",
    "óxini"
   ],
   [
    "βασική",
    "basic",
    "adj",
    "vasikí"
   ],
   [
    "αλκαλική",
    "alkaline",
    "adj",
    "alkalikí"
   ],
   [
    "χημική ουσία",
    "chemical substance",
    "phrase",
    "chimikí ousía"
   ],
   [
    "ζωντανοί οργανισμοί",
    "living organisms",
    "phrase",
    "zondaní organismí"
   ],
   [
    "συγκεντρώσεων",
    "of concentrations",
    "n",
    "singendróseon"
   ],
   [
    "τοξίνης",
    "of the toxin",
    "n",
    "toxínis"
   ],
   [
    "ρύπανσης",
    "of pollution",
    "n",
    "rípansis"
   ],
   [
    "επιστήμονες",
    "scientists",
    "n",
    "epistímones"
   ],
   [
    "όσφρησης",
    "of smell",
    "n",
    "ósfrisis"
   ],
   [
    "κυνηγήσουν",
    "hunt (dependent form)",
    "v",
    "kinigísoun"
   ],
   [
    "μυρίζοντας",
    "sniffing; smelling",
    "v",
    "mirízondas"
   ]
  ],
  "grammar": {
   "title": "Clarify terminology without changing the claim",
   "summary": "Ο χυμός του λάχανου αλλάζει χρώμα ανάλογα με το πόσο όξινη ή βασική (αλκαλική) είναι η χημική ουσία. links the colour change to the substance’s degree of acidity or alkalinity.",
   "body": [
    "The cabbage-juice example clarifies **βασική** with **(αλκαλική)**. This parenthesis supplies another term for the same chemical property in this sentence. An accessible explanation can unpack that equivalence without treating the two labels as separate causes.",
    "In the same sentence, **ανάλογα με το πόσο όξινη ή βασική (αλκαλική)** makes the response depend on degree. A summary that merely says colour changes would lose the relationship being taught. Preserve the dependency even when simplifying the surrounding wording.",
    "**Τα ψάρια συχνά πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό.** limits the claim through **συχνά** and identifies high concentrations. **Ως αποτέλεσμα της ρύπανσης, η λίμνη είναι χωρίς καμία μορφή ζωής.** describes a particular consequence in a lake. Do not broaden either example into a universal claim about every body of water.",
    "The ocelot example begins **Οι επιστήμονες πιστεύουν ότι**, so a public explanation must retain the attribution to scientific belief. Its **για να τραφούν (να κυνηγήσουν)** offers a contextual gloss, while **μέσω της όσφρησης, μυρίζοντας το έδαφος** moves from a sensory mechanism to an observable action. Feeding and hunting are connected here, not interchangeable in every context."
   ],
   "ex": [
    [
     "Ο χυμός του λάχανου αλλάζει χρώμα ανάλογα με το πόσο όξινη ή βασική (αλκαλική) είναι η χημική ουσία.",
     "O chimós tou láchanou allázi chróma análoga me to póso óxini í vasikí (alkalikí) íne i chimikí ousía. — Cabbage juice changes colour depending on how acidic or basic (alkaline) the chemical substance is."
    ],
    [
     "Τα δέντρα είναι ζωντανοί οργανισμοί.",
     "Ta déndra íne zondaní organismí. — Trees are living organisms."
    ],
    [
     "Τα ψάρια συχνά πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό.",
     "Ta psária sichná pethénoun lógo ipsilón singendróseon tis toxínis sto neró. — Fish often die because of high concentrations of the toxin in the water."
    ],
    [
     "Ως αποτέλεσμα της ρύπανσης, η λίμνη είναι χωρίς καμία μορφή ζωής.",
     "Os apotélesma tis rípansis, i límni íne chorís kamía morfí zoís. — As a result of pollution, the lake is without any form of life."
    ],
    [
     "Οι επιστήμονες πιστεύουν ότι οι οσελότοι ακολουθούν και βρίσκουν ζώα για να τραφούν (να κυνηγήσουν) μέσω της όσφρησης, μυρίζοντας το έδαφος για να δουν που βρίσκονται.",
     "I epistímones pistévoun óti i oselóti akolouthoún ke vrískoun zóa gia na trafoún (na kinigísoun) méso tis ósfrisis, mirízondas to édafos gia na doun pou vrískonde. — Scientists believe that ocelots track and find animals to feed on (to hunt) through smell, sniffing the ground to see where they are."
    ]
   ],
   "drills": [
    [
     "Reproduce the cabbage-juice explanation, retaining the degree relationship and parenthetical synonym.",
     [
      "Ο χυμός του λάχανου αλλάζει χρώμα ανάλογα με το πόσο όξινη ή βασική (αλκαλική) είναι η χημική ουσία."
     ]
    ],
    [
     "State that trees are living organisms.",
     [
      "Τα δέντρα είναι ζωντανοί οργανισμοί."
     ]
    ],
    [
     "Reproduce the fish explanation, retaining frequency and high toxin concentrations.",
     [
      "Τα ψάρια συχνά πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό."
     ]
    ],
    [
     "State the supplied consequence of pollution for the lake.",
     [
      "Ως αποτέλεσμα της ρύπανσης, η λίμνη είναι χωρίς καμία μορφή ζωής."
     ]
    ],
    [
     "Reproduce the ocelot explanation, retaining scientific attribution and the parenthetical clarification.",
     [
      "Οι επιστήμονες πιστεύουν ότι οι οσελότοι ακολουθούν και βρίσκουν ζώα για να τραφούν (να κυνηγήσουν) μέσω της όσφρησης, μυρίζοντας το έδαφος για να δουν που βρίσκονται."
     ]
    ]
   ],
   "mistake": [
    "Τα ψάρια πάντα πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό.",
    "Τα ψάρια συχνά πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό.",
    "When mediating this source, πάντα (“always”) overstates the claim. The source says συχνά (“often”). This is a fidelity error, not a grammatical error: preserve the frequency qualification."
   ]
  },
  "dialogue": {
   "title": "A science editor checks the explanation",
   "lines": [
    [
     "A",
     "Ο χυμός του λάχανου αλλάζει χρώμα ανάλογα με το πόσο όξινη ή βασική (αλκαλική) είναι η χημική ουσία.",
     "O chimós tou láchanou allázi chróma análoga me to póso óxini í vasikí (alkalikí) íne i chimikí ousía. — Cabbage juice changes colour depending on how acidic or basic (alkaline) the chemical substance is."
    ],
    [
     "B",
     "Δεν είναι τόσο απλό όσο φαίνεται.",
     "Den íne tóso apló óso fénete. — It's not as simple as it seems."
    ],
    [
     "A",
     "Τα ψάρια συχνά πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό.",
     "Ta psária sichná pethénoun lógo ipsilón singendróseon tis toxínis sto neró. — Fish often die because of high concentrations of the toxin in the water."
    ],
    [
     "B",
     "Ως αποτέλεσμα της ρύπανσης, η λίμνη είναι χωρίς καμία μορφή ζωής.",
     "Os apotélesma tis rípansis, i límni íne chorís kamía morfí zoís. — As a result of pollution, the lake is without any form of life."
    ],
    [
     "A",
     "Οι επιστήμονες πιστεύουν ότι οι οσελότοι ακολουθούν και βρίσκουν ζώα για να τραφούν (να κυνηγήσουν) μέσω της όσφρησης, μυρίζοντας το έδαφος για να δουν που βρίσκονται.",
     "I epistímones pistévoun óti i oselóti akolouthoún ke vrískoun zóa gia na trafoún (na kinigísoun) méso tis ósfrisis, mirízondas to édafos gia na doun pou vrískonde. — Scientists believe that ocelots track and find animals to feed on (to hunt) through smell, sniffing the ground to see where they are."
    ],
    [
     "B",
     "Τα μάτια μας μας παραπλανούν.",
     "Ta mátia mas mas paraplanoún. — Our eyes deceive us."
    ]
   ],
   "qs": [
    {
     "q": "What determines the colour response?",
     "a": [
      "How acidic or alkaline the substance is."
     ]
    },
    {
     "q": "What mechanism do scientists propose for the ocelots?",
     "a": [
      "Smell; sniffing the ground."
     ]
    }
   ]
  },
  "text": {
   "title": "Three science notes for a public audience",
   "kind": "Article",
   "paras": [
    [
     "Τα δέντρα είναι ζωντανοί οργανισμοί. Ο χυμός του λάχανου αλλάζει χρώμα ανάλογα με το πόσο όξινη ή βασική (αλκαλική) είναι η χημική ουσία.",
     "Ta déndra íne zondaní organismí. O chimós tou láchanou allázi chróma análoga me to póso óxini í vasikí (alkalikí) íne i chimikí ousía. — Trees are living organisms. Cabbage juice changes colour depending on how acidic or basic (alkaline) the chemical substance is."
    ],
    [
     "Τα ψάρια συχνά πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό. Ως αποτέλεσμα της ρύπανσης, η λίμνη είναι χωρίς καμία μορφή ζωής.",
     "Ta psária sichná pethénoun lógo ipsilón singendróseon tis toxínis sto neró. Os apotélesma tis rípansis, i límni íne chorís kamía morfí zoís. — Fish often die because of high concentrations of the toxin in the water. As a result of pollution, the lake is without any form of life."
    ],
    [
     "Οι επιστήμονες πιστεύουν ότι οι οσελότοι ακολουθούν και βρίσκουν ζώα για να τραφούν (να κυνηγήσουν) μέσω της όσφρησης, μυρίζοντας το έδαφος για να δουν που βρίσκονται. Δεν είναι τόσο απλό όσο φαίνεται.",
     "I epistímones pistévoun óti i oselóti akolouthoún ke vrískoun zóa gia na trafoún (na kinigísoun) méso tis ósfrisis, mirízondas to édafos gia na doun pou vrískonde. Den íne tóso apló óso fénete. — Scientists believe that ocelots track and find animals to feed on (to hunt) through smell, sniffing the ground to see where they are. It's not as simple as it seems."
    ]
   ],
   "qs": [
    {
     "q": "Which parenthesis offers a chemical synonym?",
     "a": [
      "Basic (alkaline)."
     ]
    },
    {
     "q": "Why should a summary keep “scientists believe”?",
     "a": [
      "It preserves the attribution and certainty level of the interpretation."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words for a general-audience science page using two or three of the supplied science notes. Clarify a technical expression, retain one causal qualification and keep the source of an interpretation visible. Expand the short model without inventing scientific facts.",
   "sub": "Preserve the distinction between high toxin concentrations and pollution in general; keep frequency and scientific attribution. Use parentheses only for a genuine clarification supplied by the evidence.",
   "use": [
    "τοξίνης",
    "επιστήμονες",
    "κυνηγήσουν"
   ],
   "model": [
    "Τι μας λέει η επιστήμη για τον κόσμο γύρω μας; Ας δούμε τρία παραδείγματα. Πρώτον, τα ψάρια συχνά πεθαίνουν λόγω υψηλών συγκεντρώσεων της τοξίνης στο νερό. Προσέξτε δύο σημεία: αυτό συμβαίνει συχνά, όχι πάντα, και η αιτία εδώ δεν είναι η ρύπανση γενικά, αλλά οι υψηλές συγκεντρώσεις μιας τοξίνης. Δεύτερον, ο χυμός του λάχανου αλλάζει χρώμα ανάλογα με το πόσο όξινη ή βασική (αλκαλική) είναι η χημική ουσία. Η λέξη «βασική» δεν σημαίνει εδώ «σημαντική»· σημαίνει το ίδιο με τη λέξη «αλκαλική». Τρίτον, οι επιστήμονες πιστεύουν ότι οι οσελότοι βρίσκουν τα ζώα που θα κυνηγήσουν μέσω της όσφρησης, μυρίζοντας το έδαφος για να δουν πού βρίσκονται. Το ρήμα «πιστεύουν» έχει σημασία: πρόκειται για την ερμηνεία των επιστημόνων, και έτσι πρέπει να τη διαβάσουμε.",
    "The model retains frequency (συχνά), causal detail (υψηλών συγκεντρώσεων) and attribution (οι επιστήμονες πιστεύουν) while using the supplied parenthetical clarification βασική (αλκαλική)."
   ]
  }
 }
]);
