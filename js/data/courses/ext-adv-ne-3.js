import { advBlock } from './_adv.js';

// Nepali B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NE_3 = advBlock('ne', 39, [
 {
  "level": "C1",
  "title": "Register at C1: तपाईं with -नुहुन्छ and -नुहोस् against तिमी with -छौ",
  "goal": "Keep one level of address through a whole exchange, asking and requesting politely with तपाईं and कृपया and plainly with तिमी.",
  "can": [
   "I can ask a stranger तपाईं यहाँ बस्नुहुन्छ? and a friend के तिमी यहाँ काम गर्छौ?",
   "I can ask politely तपाईं मूल्य कम गर्न सक्नुहुन्छ? and request with कृपया यसलाई दोहोर्याउनुहोस्।",
   "I can switch from तपाईं ... -नुहुन्छ to तिमी ... -छौ when the listener changes."
  ],
  "words": [
   [
    "कृपया",
    "please",
    "particle",
    "kr̥payā"
   ],
   [
    "खोल्नुहोस्",
    "please open, turn on",
    "v",
    "kholnuhos"
   ],
   [
    "कम",
    "less, low",
    "adj",
    "kam"
   ],
   [
    "सक्नुहुन्छ",
    "can (polite)",
    "v",
    "saknuhuncha"
   ],
   [
    "निराश",
    "disappointed",
    "adj",
    "nirāś"
   ],
   [
    "तयार",
    "ready",
    "adj",
    "tayār"
   ],
   [
    "उदास",
    "sad",
    "adj",
    "udās"
   ],
   [
    "स्वागत",
    "welcome",
    "n",
    "svāgat"
   ],
   [
    "रेडियो",
    "radio",
    "n",
    "reḍiyo"
   ],
   [
    "सोध्नुहुन्छ",
    "you ask (polite)",
    "v",
    "sodhnuhuncha"
   ],
   [
    "चिन्ता",
    "worry",
    "n",
    "chintā"
   ]
  ],
  "grammar": {
   "title": "Register at C1: matching तपाईं and तिमी all the way through",
   "summary": "तपाईं goes with a verb in -नुहुन्छ and तिमी with -छौ: तपाईं यहाँ बस्नुहुन्छ? against के तिमी यहाँ काम गर्छौ?",
   "body": [
    "The A2 and B1 units taught तपाईं with -नुहुन्छ and तिमी with -छौ. At C1 the demand is to keep the match in longer questions and requests and to choose it from the situation. Compare **तपाईं यहाँ बस्नुहुन्छ?** (Do you live here?, polite) with **के तिमी यहाँ काम गर्छौ?** (Are you employed here?, plain), and **तपाईं तयार हुनुहुन्छ?** (Are you ready?) with **तिमी कति बजे आउने छौ?** (What time will you come?).",
    "A request to a person you do not know takes the polite frame in full: the pronoun तपाईं, the ending -नुहुन्छ in **तपाईं मूल्य कम गर्न सक्नुहुन्छ?** (Can you lower the price?), and for a command the ending -नुहोस् with कृपया: **कृपया यसलाई दोहोर्याउनुहोस्।** (Please repeat that.) and **कृपया रेडियो खोल्नुहोस्।** (Please turn on the radio.). A bare stem such as **तिमी मलाई भन।** (You tell me.) is the plain command for someone you address as तिमी.",
    "The polite level can also soften worry or comfort: **कृपया चिन्ता नगर्नुहोस्।** (Please don't worry.) and **तपाईलाई स्वागत छ!** (You are welcome!). The same speaker who says तपाई to a stranger says तिमी to a friend, as in **तिमी धेरै उदास देखिन्छौ।** (You look very sad.), so the choice depends on the listener.",
    "Do not mix levels inside one question. तपाईं is paired with -नुहुन्छ (**के तपाई निराश हुनुहुन्छ?**, Are you disappointed?) and तिमी with -छौ or -यौ endings (**तिमी कति बजे आउने छौ?**). Switching listener inside a task means switching both pronoun and verb ending together."
   ],
   "ex": [
    [
     "तपाईं यहाँ बस्नुहुन्छ?",
     "tapāĩ yahā̃ basnuhuncha? — Do you live here?"
    ],
    [
     "के तिमी यहाँ काम गर्छौ?",
     "ke timī yahā̃ kām garchau? — Are you employed here?"
    ],
    [
     "तपाईं मूल्य कम गर्न सक्नुहुन्छ?",
     "tapāĩ mūlya kam garna saknuhuncha? — Can you lower the price?"
    ],
    [
     "कृपया यसलाई दोहोर्याउनुहोस्।",
     "kṛpayā yasalāī dohoryāunuhos. — Please repeat that."
    ],
    [
     "कृपया रेडियो खोल्नुहोस्।",
     "kṛpayā reḍiyo kholnuhos. — Please turn on the radio."
    ],
    [
     "तिमी मलाई भन।",
     "timī malāī bhana. — You tell me."
    ]
   ],
   "drills": [
    [
     "Ask a stranger politely whether she lives here.",
     [
      "तपाईं यहाँ बस्नुहुन्छ?"
     ]
    ],
    [
     "Ask a friend whether he is employed here.",
     [
      "के तिमी यहाँ काम गर्छौ?"
     ]
    ],
    [
     "Ask a shopkeeper politely whether she can lower the price.",
     [
      "तपाईं मूल्य कम गर्न सक्नुहुन्छ?"
     ]
    ],
    [
     "Politely ask a stranger to repeat that.",
     [
      "कृपया यसलाई दोहोर्याउनुहोस्।"
     ]
    ],
    [
     "Politely ask someone to turn on the radio.",
     [
      "कृपया रेडियो खोल्नुहोस्।"
     ]
    ],
    [
     "Tell a friend plainly: You tell me.",
     [
      "तिमी मलाई भन।"
     ]
    ]
   ],
   "mistake": [
    "तिमी मूल्य कम गर्न सक्नुहुन्छ? (to a shopkeeper)",
    "तपाईं मूल्य कम गर्न सक्नुहुन्छ?",
    "तिमी is the plain pronoun; with a stranger, use तपाईं and keep the -नुहुन्छ ending."
   ]
  },
  "dialogue": {
   "title": "पसलमा: in a shop, polite throughout",
   "lines": [
    [
     "A",
     "तपाईं तयार हुनुहुन्छ ?",
     "tapāĩ tayār hunuhuncha? — Are you ready?"
    ],
    [
     "B",
     "तपाईं मूल्य कम गर्न सक्नुहुन्छ?",
     "tapāĩ mūlya kam garna saknuhuncha? — Can you lower the price?"
    ],
    [
     "A",
     "कृपया यसलाई दोहोर्याउनुहोस्।",
     "kṛpayā yasalāī dohoryāunuhos. — Please repeat that."
    ],
    [
     "B",
     "तपाईं मूल्य कम गर्न सक्नुहुन्छ?",
     "tapāĩ mūlya kam garna saknuhuncha? — Can you lower the price?"
    ],
    [
     "A",
     "कृपया चिन्ता नगर्नुहोस्।",
     "kṛpayā chintā nagarnuhos. — Please don't worry."
    ],
    [
     "B",
     "तपाईलाई स्वागत छ!",
     "tapāīlāī svāgat cha! — You are welcome!"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask the shopkeeper for?",
     "a": [
      "to lower the price",
      "a lower price"
     ]
    },
    {
     "q": "Which pronoun do both speakers use?",
     "a": [
      "तपाईं",
      "tapāĩ",
      "the polite one"
     ]
    }
   ]
  },
  "text": {
   "title": "A polite note and a note to a friend",
   "kind": "Letter",
   "paras": [
    [
     "तपाई आजकल के गर्दै हुनुहुन्छ? के तपाई निराश हुनुहुन्छ?",
     "tapāī ājakal ke gardai hunuhuncha? ke tapāī nirāsh hunuhuncha? — What are you doing these days? Are you disappointed?"
    ],
    [
     "कृपया यसलाई दोहोर्याउनुहोस्। कृपया चिन्ता नगर्नुहोस्।",
     "kṛpayā yasalāī dohoryāunuhos. kṛpayā chintā nagarnuhos. — Please repeat that. Please don't worry."
    ],
    [
     "तिमी कति बजे आउने छौ? तिमी धेरै उदास देखिन्छौ।",
     "timī kati baje āune chau? timī dherai udās dekhinchau. — What time will you come? You look very sad."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the third paragraph use for the reader?",
     "a": [
      "तिमी",
      "timī"
     ]
    },
    {
     "q": "Which paragraph is about asking someone to repeat something?",
     "a": [
      "the second",
      "second"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a note in two parts (120–150 words in all). First address a shopkeeper you do not know: ask whether she is ready, whether she can lower the price, and politely ask her to repeat something. Use तपाईं with -नुहुन्छ and कृपया with -नुहोस्. Then write to a friend with तिमी, asking whether he is employed here and giving him at least one plain command. Keep each level of address in its own part and do not mix pronouns or endings between the two parts. Use frames from this unit and the examples. A good answer keeps one level of address for each person.",
   "sub": "Uses तपाईं with -नुहुन्छ and कृपया for the shopkeeper and तिमी with -छौ for the friend.",
   "use": [],
   "model": [
    "1) नमस्ते, दिदी। तपाईं तयार हुनुहुन्छ? म हिजोको रातो टोपी किन्न आएको हुँ। टोपी मलाई धेरै मन पर्‍यो, तर अलि महँगो छ। तपाईं मूल्य कम गर्न सक्नुहुन्छ? म दुईवटा टोपी किन्छु, एउटा मेरी आमाको लागि र एउटा मेरो लागि। माफ गर्नुहोस्, मैले राम्रोसँग सुनिनँ। कृपया मूल्य फेरि एक पटक दोहोर्‍याउनुहोस्। ठीक छ, यो पैसा लिनुहोस्। तपाईंले धेरै मद्दत गर्नुभयो, धन्यवाद। 2) ए विकास! के तिमी यहाँ काम गर्छौ? मलाई त थाहा नै थिएन! तिमीले यो काम कहिले सुरु गर्‍यौ? पहिले त तिमी बैंकमा थियौ, होइन? काम कस्तो छ, मलाई सबै कुरा भन। तर अहिले तिमी व्यस्त छौ, त्यसैले पछि कुरा गरौं। तिमी कति बजे घर जान्छौ? पाँच बजे यो पसलको अगाडि आऊ, अनि हामी सँगै चिया खान जान्छौं। टमलाई पनि फोन गर। अनि हेर, मैले आमाको लागि यो टोपी किनेको छु। उहाँलाई मन पर्छ कि पर्दैन, तिमीलाई के लाग्छ? साँझ भेटौं, नबिर्स है!",
    "The model uses तपाईं with -नुहुन्छ and -नुहोस् for the shopkeeper (दिदी is a polite way to address her), then तिमी with -छौ and plain commands (भन, आऊ, फोन गर, हेर) for the friend. The writer's mother is still उहाँ."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a market stall and the seller is a stranger. Ask her politely whether she can lower the price.",
    "criteria": [
     "Uses तपाईं, not तिमी",
     "Ends the verb with -नुहुन्छ",
     "Asks about the price (मूल्य)"
    ],
    "model": [
     "तपाईं मूल्य कम गर्न सक्नुहुन्छ?",
     "tapāĩ mūlya kam garna saknuhuncha? — Can you lower the price?"
    ],
    "evidence": [
     "तपाईं मूल्य कम गर्न सक्नुहुन्छ?",
     "tapāĩ mūlya kam garna saknuhuncha? — Can you lower the price?"
    ]
   },
   {
    "prompt": "An official you do not know spoke too fast at the counter. Politely ask him to repeat what he said.",
    "criteria": [
     "Uses कृपया",
     "Uses the polite command ending -नुहोस्"
    ],
    "model": [
     "कृपया यसलाई दोहोर्याउनुहोस्।",
     "kṛpayā yasalāī dohoryāunuhos. — Please repeat that."
    ],
    "evidence": [
     "कृपया यसलाई दोहोर्याउनुहोस्।",
     "kṛpayā yasalāī dohoryāunuhos. — Please repeat that."
    ]
   },
   {
    "prompt": "You meet a new neighbour you do not know and then a friend. Ask the neighbour politely whether she lives here, then ask your friend whether he is employed here.",
    "criteria": [
     "Uses तपाईं with -नुहुन्छ for the neighbour",
     "Uses तिमी with -छौ for the friend",
     "Switches pronoun and ending between the two questions"
    ],
    "model": [
     "तपाईं यहाँ बस्नुहुन्छ? के तिमी यहाँ काम गर्छौ?",
     "tapāĩ yahā̃ basnuhuncha? ke timī yahā̃ kām garchau? — Do you live here? Are you employed here?"
    ],
    "evidence": [
     "तपाईं यहाँ बस्नुहुन्छ?",
     "tapāĩ yahā̃ basnuhuncha? — Do you live here?"
    ]
   }
  ]
 }
]);
