import { advBlock } from './_adv.js';

// Bhojpuri B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BHO_3 = advBlock('bho', 35, [
 {
  "level": "A2",
  "title": "Informal तोहार and respectful राउर: register when asking about people",
  "goal": "Use तोहार with a friend or child and राउर with an elder when you ask whose someone is.",
  "can": [
   "I can ask a friend तोहार नाव का ह?",
   "I can ask an elder मैरी राउर धिया हइ का ?",
   "I can say तोहार इयार कहवां बाड़े? to a friend."
  ],
  "words": [
   [
    "बेटी",
    "daughter, dear girl (address)",
    "n",
    "beṭī"
   ],
   [
    "हवन",
    "are (he, they)",
    "v",
    "havan"
   ],
   [
    "हइ",
    "is",
    "v",
    "hai"
   ],
   [
    "हिअ",
    "is (she)",
    "v",
    "hia"
   ],
   [
    "हमार",
    "my",
    "phrase",
    "hamār"
   ],
   [
    "लिखेला",
    "writes",
    "v",
    "likhelā"
   ],
   [
    "बाड़े",
    "is, are (he, they)",
    "v",
    "bāṛe"
   ],
   [
    "बिया",
    "is (she has)",
    "v",
    "biyā"
   ],
   [
    "लगे",
    "near, with",
    "prep",
    "lage"
   ],
   [
    "गाइ",
    "cow",
    "n",
    "gāi"
   ]
  ],
  "grammar": {
   "title": "तोहार for a friend, राउर for an elder",
   "summary": "तोहार नाव का ह? (What is your name?) is informal; मैरी राउर धिया हइ का ? (Is Mary your daughter?) uses the respectful राउर.",
   "body": [
    "Bhojpuri has two words for your. With a friend, a child or a younger person you use **तोहार**: **तोहार नाव का ह?** (What is your name?), **तोहार मुदई के ह ?** (Who is your enemy?) and **तोहार इयार कहवां बाड़े?** (Where is your friend?). WALS records a binary politeness distinction for Bhojpuri pronouns.",
    "With an elder or someone you respect you use **राउर**: **मैरी राउर धिया हइ का ?** (Is Mary your daughter?). The rest of the sentence is built in the same way, so you only change the word for your.",
    "An elder can still speak down to a child with तोहार, as in **बेटी, इ तोहार लइका ह?** (Is this your son, Betty?), where the speaker calls the girl बेटी and uses तोहार.",
    "Rule of thumb: ask who you are speaking to. A friend or child: तोहार. An elder or a stranger you respect: राउर. The existing course also teaches the respectful रउआ for you."
   ],
   "ex": [
    [
     "तोहार नाव का ह?",
     "tohār nāv kā ha? — What is your name?"
    ],
    [
     "मैरी राउर धिया हइ का ?",
     "mairī rāur dhiyā hai kā ? — Is Mary your daughter?"
    ],
    [
     "तोहार इयार कहवां बाड़े?",
     "tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ],
    [
     "तोहार मुदई के ह ?",
     "tohār mudaī ke ha ? — Who is your enemy?"
    ],
    [
     "बेटी, इ तोहार लइका ह?",
     "beṭī, i tohār laikā ha? — Is this your son, Betty?"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Bhojpuri: What is your name?",
     [
      "तोहार नाव का ह?"
     ]
    ],
    [
     "Ask an elder in Bhojpuri: Is Mary your daughter?",
     [
      "मैरी राउर धिया हइ का ?"
     ]
    ],
    [
     "Ask a friend in Bhojpuri: Where is your friend?",
     [
      "तोहार इयार कहवां बाड़े?"
     ]
    ],
    [
     "Ask a friend in Bhojpuri: Who is your enemy?",
     [
      "तोहार मुदई के ह ?"
     ]
    ],
    [
     "As an elder speaking to a girl, ask in Bhojpuri: Is this your son, Betty?",
     [
      "बेटी, इ तोहार लइका ह?"
     ]
    ]
   ],
   "mistake": [
    "मैरी तोहार धिया हइ का ?",
    "मैरी राउर धिया हइ का ?",
    "Asking an elder, use the respectful राउर, not the informal तोहार."
   ]
  },
  "dialogue": {
   "title": "A child asks an elder",
   "lines": [
    [
     "A",
     "मैरी राउर धिया हइ का ?",
     "mairī rāur dhiyā hai kā ? — Is Mary your daughter?"
    ],
    [
     "B",
     "मैरी एगो निमन लइकी हिअ।",
     "mairī egō niman laikī hia. — Mary is a good girl."
    ],
    [
     "A",
     "टॉम हमार हित हवन।",
     "ṭām hamār hit havan. — Tom is my relative."
    ],
    [
     "B",
     "बेटी, इ तोहार लइका ह?",
     "beṭī, i tohār laikā ha? — Is this your son, Betty?"
    ],
    [
     "A",
     "उ सुन्नर लिखेला।",
     "u sunnar likhelā. — He writes beautifully."
    ],
    [
     "B",
     "तोहार इयार कहवां बाड़े?",
     "tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ]
   ],
   "qs": [
    {
     "q": "Which word for your does A use to the elder?",
     "a": [
      "राउर"
     ]
    },
    {
     "q": "Which word for your does B use to the child?",
     "a": [
      "तोहार"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short Bhojpuri questions. Ask a friend his name and where his friend is. Then ask an elder whether a girl is her daughter. Use तोहार with the friend and राउर with the elder. About 80 words of planning are expected.",
   "sub": "Uses तोहार with the friend and राउर with the elder.",
   "use": [
    "बेटी",
    "बाड़े",
    "हइ"
   ],
   "model": [
    "बेटी, इ तोहार लइका ह? तोहार इयार कहवां बाड़े? मैरी राउर धिया हइ का ? मैरी एगो निमन लइकी हिअ।",
    "beṭī, i tohār laikā ha? tohār iyār kahvāṃ bāṛe? mairī rāur dhiyā hai kā ? mairī egō niman laikī hia. — Is this your son, Betty? Where is your friend? Is Mary your daughter? Mary is a good girl."
   ]
  },
  "situations": [
   {
    "prompt": "You ask a close friend of your own age what his name is.",
    "criteria": [
     "Uses तोहार",
     "Does not use राउर"
    ],
    "model": [
     "तोहार नाव का ह?",
     "tohār nāv kā ha? — What is your name?"
    ],
    "evidence": [
     "तोहार नाव का ह?",
     "tohār nāv kā ha? — What is your name?"
    ]
   },
   {
    "prompt": "You ask an elderly woman whether Mary is her daughter.",
    "criteria": [
     "Uses the respectful राउर",
     "Does not use तोहार"
    ],
    "model": [
     "मैरी राउर धिया हइ का ?",
     "mairī rāur dhiyā hai kā ? — Is Mary your daughter?"
    ],
    "evidence": [
     "मैरी राउर धिया हइ का ?",
     "mairī rāur dhiyā hai kā ? — Is Mary your daughter?"
    ]
   },
   {
    "prompt": "You ask a friend where his friend is.",
    "criteria": [
     "Uses तोहार",
     "Keeps कहवां"
    ],
    "model": [
     "तोहार इयार कहवां बाड़े?",
     "tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ],
    "evidence": [
     "तोहार इयार कहवां बाड़े?",
     "tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Respectful रउआ in advice and instructions: formal address to a reader",
  "goal": "Address a customer or reader with रउआ when you advise or instruct, and keep तोहार for friends.",
  "can": [
   "I can offer help with अगर रउआ के कुछ चाहीं.",
   "I can advise a reader with रउआ … चाही.",
   "I can instruct with रउआ … करे के होइ."
  ],
  "words": [
   [
    "रउआ",
    "you (respectful)",
    "phrase",
    "rauā"
   ],
   [
    "सीटी",
    "whistle",
    "n",
    "sīṭī"
   ],
   [
    "बजा दिहीं",
    "please sound (respectful)",
    "phrase",
    "bajā dihīṃ"
   ],
   [
    "घाव",
    "wound",
    "n",
    "ghāv"
   ],
   [
    "बिगाड़",
    "spoil, worsen",
    "v",
    "bigāṛ"
   ],
   [
    "मामला",
    "matter",
    "n",
    "māmlā"
   ],
   [
    "कोसिस",
    "effort",
    "n",
    "kosis"
   ],
   [
    "कुछ",
    "anything, something",
    "phrase",
    "kuch"
   ],
   [
    "बस",
    "just",
    "adv",
    "bas"
   ],
   [
    "मदद",
    "help",
    "n",
    "madad"
   ],
   [
    "अपने",
    "your own, one's own",
    "phrase",
    "apne"
   ],
   [
    "आपन",
    "your own",
    "phrase",
    "āpan"
   ],
   [
    "ध्यान",
    "attention",
    "n",
    "dhyān"
   ],
   [
    "देब",
    "you will give",
    "v",
    "deb"
   ]
  ],
  "grammar": {
   "title": "रउआ for readers and customers",
   "summary": "अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं (If you want anything, just blow the whistle) addresses a customer with the respectful रउआ.",
   "body": [
    "Advice, notices and instructions to customers or readers use the respectful रउआ rather than the friendly तोहार: **अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.** (If you want anything, just blow the whistle.) The verb ending **-हीं** matches the respectful form.",
    "The same रउआ appears when advice is given: **रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।** (You should choose your Frequent Flyer airline carefully.) and with the stronger **होइ** for instructions: **कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।** (In all cases, you must book by phone directly with the airline.).",
    "It also marks a polite warning: **अगर मदद कइले के कोसिस में रउआ के अपने घाव लाग जाए त रउआ मामला के अउरी बिगाड़ देब.** (If you get hurt trying to help, you may make matters worse.).",
    "Contrast the friendly तोहार नाव का ह? and तोहार इयार कहवां बाड़े? from the A2 unit: with friends you say तोहार; with a customer or reader you say रउआ."
   ],
   "ex": [
    [
     "ओकरा पर लिखल रहे, \"अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.\"",
     "okarā par likhal rahe, \"agar rauā ke kuch cāhīṃ ta bas sīṭī bajā dihīṃ.\" — On it was inscribed, \"If you want anything, just whistle.\""
    ],
    [
     "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।",
     "rauā āpan frīkvenṭ flāyar eyarlāin dhyān se cune ke cāhī. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।",
     "kaunoṃ bhī māmlan meṃ, rauā eyarlāin meṃ sīdhe phon karke buk kare ke hoi. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "अगर मदद कइले के कोसिस में रउआ के अपने घाव लाग जाए त रउआ मामला के अउरी बिगाड़ देब.",
     "agar madad kaile ke kosis meṃ rauā ke apne ghāv lāg jāe ta rauā māmlā ke aurī bigāṛ deb. — If you get hurt trying to help, you may only serve to make matters worse."
    ]
   ],
   "drills": [
    [
     "Offer help to a customer in Bhojpuri: If you want anything, just blow the whistle.",
     [
      "ओकरा पर लिखल रहे, \"अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.\""
     ]
    ],
    [
     "Advise a reader in Bhojpuri: You should choose your Frequent Flyer airline carefully.",
     [
      "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।"
     ]
    ],
    [
     "Instruct a reader in Bhojpuri: In all cases, you must book by phone directly with the airline.",
     [
      "कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।"
     ]
    ],
    [
     "Warn a reader in Bhojpuri: If you get hurt trying to help, you may make matters worse.",
     [
      "अगर मदद कइले के कोसिस में रउआ के अपने घाव लाग जाए त रउआ मामला के अउरी बिगाड़ देब."
     ]
    ],
    [
     "Ask a close friend in Bhojpuri: Where is your friend?",
     [
      "तोहार इयार कहवां बाड़े?"
     ]
    ]
   ],
   "mistake": [
    "अगर तोहार कुछ चाहीं त बस सीटी बजा दिहीं.",
    "ओकरा पर लिखल रहे, \"अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.\"",
    "Speaking to a customer, use रउआ, not the informal तोहार."
   ]
  },
  "dialogue": {
   "title": "At a service desk",
   "lines": [
    [
     "A",
     "ओकरा पर लिखल रहे, \"अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.\"",
     "okarā par likhal rahe, \"agar rauā ke kuch cāhīṃ ta bas sīṭī bajā dihīṃ.\" — On it was inscribed, \"If you want anything, just whistle.\""
    ],
    [
     "B",
     "उ सुन्नर लिखेला।",
     "u sunnar likhelā. — He writes beautifully."
    ],
    [
     "A",
     "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।",
     "rauā āpan frīkvenṭ flāyar eyarlāin dhyān se cune ke cāhī. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "B",
     "टॉम हमार हित हवन।",
     "ṭām hamār hit havan. — Tom is my relative."
    ],
    [
     "A",
     "कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।",
     "kaunoṃ bhī māmlan meṃ, rauā eyarlāin meṃ sīdhe phon karke buk kare ke hoi. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "मैरी एगो निमन लइकी हिअ।",
     "mairī egō niman laikī hia. — Mary is a good girl."
    ]
   ],
   "qs": [
    {
     "q": "Which word for you does A use to the customer?",
     "a": [
      "रउआ"
     ]
    },
    {
     "q": "What should the customer book directly?",
     "a": [
      "with the airline",
      "by phone with the airline"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five Bhojpuri sentences as a short notice to customers. Offer help, give advice and give an instruction, all with the respectful रउआ. Then add one line in which you ask a close friend where his friend is, with तोहार. About 80 words of planning are expected.",
   "sub": "Uses रउआ for the customer notice and तोहार for the friend.",
   "use": [
    "रउआ",
    "सीटी",
    "आपन"
   ],
   "model": [
    "ओकरा पर लिखल रहे, \"अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.\" रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही। कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ। तोहार इयार कहवां बाड़े?",
    "okarā par likhal rahe, \"agar rauā ke kuch cāhīṃ ta bas sīṭī bajā dihīṃ.\" rauā āpan frīkvenṭ flāyar eyarlāin dhyān se cune ke cāhī. kaunoṃ bhī māmlan meṃ, rauā eyarlāin meṃ sīdhe phon karke buk kare ke hoi. tohār iyār kahvāṃ bāṛe? — On it was inscribed, \"If you want anything, just whistle.\" You should choose your Frequent Flyer airline in an alliance carefully. In all cases, you must book by phone directly with the airline. Where is your friend?"
   ]
  },
  "situations": [
   {
    "prompt": "You are a clerk telling a customer you do not know that they can whistle if they want anything.",
    "criteria": [
     "Uses रउआ",
     "Keeps बजा दिहीं"
    ],
    "model": [
     "ओकरा पर लिखल रहे, \"अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.\"",
     "okarā par likhal rahe, \"agar rauā ke kuch cāhīṃ ta bas sīṭī bajā dihīṃ.\" — On it was inscribed, \"If you want anything, just whistle.\""
    ],
    "evidence": [
     "ओकरा पर लिखल रहे, \"अगर रउआ के कुछ चाहीं त बस सीटी बजा दिहीं.\"",
     "okarā par likhal rahe, \"agar rauā ke kuch cāhīṃ ta bas sīṭī bajā dihīṃ.\" — On it was inscribed, \"If you want anything, just whistle.\""
    ]
   },
   {
    "prompt": "You write advice to readers of a travel guide on choosing their airline.",
    "criteria": [
     "Uses रउआ",
     "Uses चुने के चाही"
    ],
    "model": [
     "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।",
     "rauā āpan frīkvenṭ flāyar eyarlāin dhyān se cune ke cāhī. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।",
     "rauā āpan frīkvenṭ flāyar eyarlāin dhyān se cune ke cāhī. — You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   },
   {
    "prompt": "You tell a close friend of your own age, informally, where his friend is.",
    "criteria": [
     "Uses तोहार",
     "Does not use रउआ"
    ],
    "model": [
     "तोहार इयार कहवां बाड़े?",
     "tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ],
    "evidence": [
     "तोहार इयार कहवां बाड़े?",
     "tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ]
   }
  ]
 }
]);
