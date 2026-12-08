import { advBlock } from './_adv.js';

// Greek (Modern) B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EL_3 = advBlock('el', 42, [
 {
  "level": "C1",
  "title": "Register: polite εσείς to one person, informal εσύ to a friend",
  "goal": "Address one stranger, client or official politely with -ετε / -ατε and σας, address a friend with -εις / -ες and σου, and switch between the two within one task.",
  "can": [
   "I can say Θα θέλατε καφέ ή τσάι; and Τίποτε άλλο, κύριε; to one customer.",
   "I can ask one stranger Με συγχωρείτε, τι ώρα είναι; and Θα μπορούσατε να μου μάθετε Γαλλικά;",
   "I can ask a friend Θα μπορούσες να κουβαλήσεις τις τσάντες μου για εμένα; and Μπορώ να σε συνοδεύσω ως την εξώπορτα;"
  ],
  "words": [
   [
    "είστε",
    "you are (polite, one person)",
    "v",
    "eíste"
   ],
   [
    "θα θέλατε",
    "would you like (polite)",
    "phrase",
    "tha thélate"
   ],
   [
    "θα μπορούσατε",
    "could you (polite)",
    "phrase",
    "tha boroúsate"
   ],
   [
    "μπορείτε",
    "you can (polite)",
    "v",
    "boreíte"
   ],
   [
    "με συγχωρείτε",
    "excuse me",
    "phrase",
    "me synchoreíte"
   ],
   [
    "σας παρακαλώ",
    "please (polite)",
    "phrase",
    "sas parakaló"
   ],
   [
    "τσάι",
    "tea",
    "n",
    "tsái"
   ],
   [
    "διεύθυνση",
    "address",
    "n",
    "diéfthynsi"
   ],
   [
    "θα μπορούσες",
    "could you (to a friend)",
    "phrase",
    "tha boroúses"
   ],
   [
    "συνοδεύσω",
    "I accompany",
    "v",
    "synodéfso"
   ]
  ],
  "grammar": {
   "title": "Politeness to one person: -ετε / -ατε and σας against -εις / -ες and σου",
   "summary": "Θα θέλατε καφέ ή τσάι; (Would you like coffee or tea?) is what you say to one customer; to a friend the verb ends in -ες or -εις and the pronoun is σου or σε.",
   "body": [
    "The course already teaches the choice at A1 (Greetings and είμαι: εσύ or εσείς) and at B1 (Είστε Καναδέζα; to a stranger against Είσαι έτοιμη; to a friend; σας against σου), and at B2 the polite request with σας παρακαλώ. At C1 you use the same choice in longer, more demanding exchanges with one adult you do not know: a customer, a passer-by, an official.",
    "That the polite form addresses one person is shown by the sentences themselves. In Είστε κουρασμένος; the adjective κουρασμένος is masculine singular, and in Είστε σίγουρη ότι δε θυμάστε; σίγουρη is feminine singular, so each asks one person. Τίποτε άλλο, κύριε; adds the title κύριε for one man, a customer. The verbs end in **-ετε** (μπορείτε, με συγχωρείτε, θυμάστε) or **-ατε** (θα θέλατε, θα μπορούσατε).",
    "The polite request keeps the same wording with these endings: **Θα μπορούσατε να μου μάθετε Γαλλικά;** and **Βοηθήστε με, σας παρακαλώ.** To a friend the same kind of request takes the singular forms: **Θα μπορούσες να κουβαλήσεις τις τσάντες μου για εμένα;** and **Μπορώ να σε συνοδεύσω ως την εξώπορτα;** (σε, not σας).",
    "A friend also gets -εις and σου in advice and opinions: **Μου φαίνεται ότι μπορείς να το κάνεις αυτό μόνος σου.** and **Ποτέ μην ξεχνάς να σβήνεις τη φωτιά.** Keep one register within each exchange and change it only when you turn to a different person."
   ],
   "ex": [
    [
     "Είστε κουρασμένος;",
     "Eíste kourasménos? — Are you tired?"
    ],
    [
     "Θα θέλατε καφέ ή τσάι;",
     "Tha thélate kafé í tsái? — Would you like coffee or tea?"
    ],
    [
     "Τίποτε άλλο, κύριε;",
     "Típote állo, kýrie? — Anything else, sir?"
    ],
    [
     "Θα μπορούσατε να μου μάθετε Γαλλικά;",
     "Tha boroúsate na mou máthete Galliká? — Could you teach me French?"
    ],
    [
     "Θα μπορούσες να κουβαλήσεις τις τσάντες μου για εμένα;",
     "Tha boroúses na kouvalísis tis tsántes mou ya eména? — Could you carry my bags for me?"
    ],
    [
     "Μπορώ να σε συνοδεύσω ως την εξώπορτα;",
     "Boró na se synodéfso os tin exóporta? — Can I go with you till the door?"
    ]
   ],
   "drills": [
    [
     "Say in Greek (Modern) to one customer, a man you do not know: Anything else, sir?",
     [
      "Τίποτε άλλο, κύριε;"
     ]
    ],
    [
     "Say in Greek (Modern) politely to one stranger: Excuse me, what time is it?",
     [
      "Με συγχωρείτε, τι ώρα είναι;"
     ]
    ],
    [
     "Say in Greek (Modern) politely to one stranger: Can you take me to this address?",
     [
      "Μπορείτε να με πάτε σ' αυτήν την διεύθυνση;"
     ]
    ],
    [
     "Say in Greek (Modern) politely to one older neighbour: Could you teach me French?",
     [
      "Θα μπορούσατε να μου μάθετε Γαλλικά;"
     ]
    ],
    [
     "Say in Greek (Modern) to a friend: Could you carry my bags for me?",
     [
      "Θα μπορούσες να κουβαλήσεις τις τσάντες μου για εμένα;"
     ]
    ],
    [
     "Say in Greek (Modern) to a friend: Can I go with you till the door?",
     [
      "Μπορώ να σε συνοδεύσω ως την εξώπορτα;"
     ]
    ]
   ],
   "mistake": [
    "Θα μπορούσες να μου μάθετε Γαλλικά;",
    "Θα μπορούσατε να μου μάθετε Γαλλικά;",
    "Addressed politely to one person, both verbs take the polite endings (θα μπορούσατε, μάθετε). Mixing -ες with -ετε inside one request changes register halfway."
   ]
  },
  "dialogue": {
   "title": "Asking a stranger, then a friend",
   "lines": [
    [
     "A",
     "Με συγχωρείτε, τι ώρα είναι;",
     "Me synchoreíte, ti óra eínai? — Excuse me, what time is it?"
    ],
    [
     "B",
     "Είστε κουρασμένος;",
     "Eíste kourasménos? — Are you tired?"
    ],
    [
     "A",
     "Μπορείτε να με πάτε σ' αυτήν την διεύθυνση;",
     "Boreíte na me páte s' aftín tin diéfthynsi? — Can you take me to this address?"
    ],
    [
     "B",
     "Τίποτε άλλο, κύριε;",
     "Típote állo, kýrie? — Anything else, sir?"
    ],
    [
     "A",
     "Θα μπορούσες να κουβαλήσεις τις τσάντες μου για εμένα;",
     "Tha boroúses na kouvalísis tis tsántes mou ya eména? — Could you carry my bags for me?"
    ],
    [
     "B",
     "Μπορώ να σε συνοδεύσω ως την εξώπορτα;",
     "Boró na se synodéfso os tin exóporta? — Can I go with you till the door?"
    ]
   ],
   "qs": [
    {
     "q": "Which forms in the first four lines are polite to one person?",
     "a": [
      "-είτε endings and the title κύριε",
      "με συγχωρείτε, μπορείτε, είστε, κύριε"
     ]
    },
    {
     "q": "Which forms in the last two lines show that a friend is addressed?",
     "a": [
      "θα μπορούσες, σε, μου",
      "the singular -ες ending and σε"
     ]
    }
   ]
  },
  "text": {
   "title": "Polite to a stranger, informal to a friend",
   "kind": "Article",
   "paras": [
    [
     "Με συγχωρείτε, τι ώρα είναι; Θα θέλατε καφέ ή τσάι;",
     "Me synchoreíte, ti óra eínai? Tha thélate kafé í tsái? — Excuse me, what time is it? Would you like coffee or tea?"
    ],
    [
     "Θα μπορούσατε να μου μάθετε Γαλλικά; Βοηθήστε με, σας παρακαλώ.",
     "Tha boroúsate na mou máthete Galliká? Voithíste me, sas parakaló. — Could you teach me French? Help me, please."
    ],
    [
     "Ποτέ μην ξεχνάς να σβήνεις τη φωτιά. Μου φαίνεται ότι μπορείς να το κάνεις αυτό μόνος σου.",
     "Poté min xechnás na svínis ti fotiá. Mou fénete óti boreís na to kánis aftó mónos sou. — Never forget to put out the fire. It seems to me that you should be able to do that by yourself."
    ]
   ],
   "qs": [
    {
     "q": "Which two paragraphs use the polite forms?",
     "a": [
      "the first two",
      "paragraphs one and two, with -ετε / -ατε"
     ]
    },
    {
     "q": "Which forms in the last paragraph show a friend is addressed?",
     "a": [
      "μην ξεχνάς, σβήνεις, μπορείς, σου",
      "the singular endings and σου"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 120–150 words in two parts. First ask one stranger (an older neighbour or a customer) two polite questions or requests, using the polite forms (-ετε / -ατε, σας). Then ask a friend for one favour and give one piece of advice, using the singular forms (-ες / -εις, σε, σου). Keep each part in one register. Use at least two words from the unit.",
   "sub": "A good answer uses polite forms with the stranger (με συγχωρείτε, θα μπορούσατε, σας παρακαλώ) and singular forms with the friend (θα μπορούσες, μπορείς, σου), without mixing them inside one part.",
   "use": [
    "με συγχωρείτε",
    "θα μπορούσατε"
   ],
   "model": [
    "Καλημέρα σας, κυρία Ελένη. Είμαι ο καινούργιος γείτονας από τον δεύτερο όροφο. Με συγχωρείτε που σας ενοχλώ. Την Παρασκευή φεύγω για λίγες μέρες και περιμένω ένα πακέτο. Θα μπορούσατε, σας παρακαλώ, να το κρατήσετε μέχρι να γυρίσω; Τι ώρα θα θέλατε να περάσω για να σας δώσω το τηλέφωνό μου; Αν δεν μπορείτε, μην ανησυχείτε. Σας ευχαριστώ πολύ για τη βοήθειά σας.\n\nΓεια σου, Νίκο! Τι κάνεις; Θέλω να σου ζητήσω μια χάρη. Θα μπορούσες να κουβαλήσεις τις τσάντες μου ως το αυτοκίνητο την Παρασκευή το πρωί; Πονάει η πλάτη μου και δεν μπορώ να το κάνω μόνος μου. Και άκου μια συμβουλή από έναν φίλο: μη δουλεύεις κάθε βράδυ μέχρι τα μεσάνυχτα. Πρέπει να ξεκουραστείς λίγο, γιατί μου φαίνεσαι πολύ κουρασμένος. Πες μου αν μπορείς να έρθεις. Όταν γυρίσω, θα σε κεράσω καφέ. Τα λέμε!",
    "The first part stays polite for one older neighbour (θα μπορούσατε, σας); the second stays informal for a friend (θα μπορούσες, σου)."
   ]
  },
  "situations": [
   {
    "prompt": "You work in a café. A man you do not know has finished his order. Ask him politely whether he wants anything else, addressing him as sir.",
    "criteria": [
     "Uses the title κύριε",
     "Uses no singular informal ending"
    ],
    "model": [
     "Τίποτε άλλο, κύριε;",
     "Típote állo, kýrie? — Anything else, sir?"
    ],
    "evidence": [
     "Τίποτε άλλο, κύριε;",
     "Típote állo, kýrie? — Anything else, sir?"
    ]
   },
   {
    "prompt": "You stop one stranger in the street and want to know the time. Get his or her attention politely and ask.",
    "criteria": [
     "Opens with the polite με συγχωρείτε",
     "Does not use the friend form συγχώρεσέ με"
    ],
    "model": [
     "Με συγχωρείτε, τι ώρα είναι;",
     "Me synchoreíte, ti óra eínai? — Excuse me, what time is it?"
    ],
    "evidence": [
     "Με συγχωρείτε, τι ώρα είναι;",
     "Me synchoreíte, ti óra eínai? — Excuse me, what time is it?"
    ]
   },
   {
    "prompt": "In one task: first ask your older neighbour, politely, whether he or she could teach you French; then turn to your friend and ask, informally, whether your friend could carry your bags for you.",
    "criteria": [
     "Uses θα μπορούσατε and μάθετε for the neighbour",
     "Switches to θα μπορούσες and κουβαλήσεις for the friend"
    ],
    "model": [
     "Θα μπορούσατε να μου μάθετε Γαλλικά; Θα μπορούσες να κουβαλήσεις τις τσάντες μου για εμένα;",
     "Tha boroúsate na mou máthete Galliká? Tha boroúses na kouvalísis tis tsántes mou ya eména? — Could you teach me French? Could you carry my bags for me?"
    ],
    "evidence": [
     "Θα μπορούσες να κουβαλήσεις τις τσάντες μου για εμένα;",
     "Tha boroúses na kouvalísis tis tsántes mou ya eména? — Could you carry my bags for me?"
    ]
   }
  ]
 }
]);
