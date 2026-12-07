import { advBlock } from './_adv.js';

// Marathi B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MR = advBlock('mr', 27, [
 {
  "level": "B1",
  "title": "तू कधी … बघितला आहेस का? Experiences",
  "goal": "Ask and answer about life experiences and results: ever, never, already, just, once and twice.",
  "can": [
   "Ask about experiences with कधी … आहेस का? (Have you ever …?)",
   "Say what has already or just happened with आधीच and आत्ताच",
   "Count experiences with एकदा, दोनदा and खूप वेळा, and deny them with कधीच … नाहीये"
  ],
  "words": [
   [
    "आधीच",
    "already",
    "adv",
    "ādhīch"
   ],
   [
    "आत्ताच",
    "just now, right now",
    "adv",
    "āttāch"
   ],
   [
    "एकदा",
    "once",
    "adv",
    "ekdā"
   ],
   [
    "दोनदा",
    "twice",
    "adv",
    "dondā"
   ],
   [
    "खूप वेळा",
    "many times",
    "phrase",
    "khūp veḷā"
   ],
   [
    "कधीच",
    "never (with a negative verb)",
    "adv",
    "kadhīch"
   ],
   [
    "याआधी",
    "before this, before now",
    "adv",
    "yāādhī"
   ],
   [
    "बघितला",
    "seen (masculine object)",
    "v",
    "baghitlā"
   ],
   [
    "पाहिलं",
    "seen (neuter object)",
    "v",
    "pāhilaṃ"
   ],
   [
    "सुरुवात",
    "beginning, start",
    "n",
    "suruvāt"
   ],
   [
    "जेवलो",
    "ate a meal (man speaking)",
    "v",
    "jevlo"
   ],
   [
    "भेटलो",
    "met (man speaking; we)",
    "v",
    "bheṭlo"
   ]
  ],
  "grammar": {
   "title": "Experiences: ever, never, already, just",
   "summary": "The perfect (past participle + आहे) reports experiences and results: तू कधी कांगारू बघितला आहेस का? (Have you ever seen a kangaroo?).",
   "body": [
    "To talk about an experience that still counts now, Marathi uses the past participle followed by the present of 'to be': **बघितला आहेस**, **गेलो आहे**, **केलं आहे**. Add **कधी** and the question particle **का** to ask 'have you ever …?': **तू कधी कांगारू बघितला आहेस का?** (Have you ever seen a kangaroo?). The verb comes last, as in all Marathi clauses.",
    "With a transitive verb the participle agrees with the thing seen or done, not with the speaker: **कांगारू बघितला** (masculine object), **सुरुवात केली** (feminine सुरुवात) in **मी तर आत्ताच सुरुवात केली आहे** (I have only just begun), and **तसं केलं** (neuter) in **मी तसं खूप वेळा केलं आहे** (I've done that many times). With a verb of motion it agrees with the subject: a man says **मी युरोपला दोनदा गेलो आहे** (I have been to Europe twice).",
    "**आधीच** means 'already' and **आत्ताच** means 'just now': **मी आधीच जेवलो आहे** (I have already eaten lunch), **आधीच सुरू झालं आहे** (It's already started), **मी आत्ताच घरी पोहोचले** (I just got home, a woman speaking).",
    "For 'never' use **कधीच** with a negative verb at the end, often with **याआधी** (before now): **मी याआधी कधीच आंबा खाल्ला नाहीये** (I've never eaten a mango before). The negative **नाहीये** follows the participle, matching the Marathi pattern of negation after the verb.",
    "Count how often with **एकदा** (once), **दोनदा** (twice) and **खूप वेळा** (many times), placed before the verb: **आपण आधी एकदा भेटलो आहोत** (We've met once before)."
   ],
   "ex": [
    [
     "तू कधी कांगारू बघितला आहेस का?",
     "tū kadhī kāngārū baghitlā āhes kā? — Have you ever seen a kangaroo?"
    ],
    [
     "मी युरोपला दोनदा गेलो आहे.",
     "mī yuroplā dondā gelo āhe. — I have been to Europe twice."
    ],
    [
     "मी आधीच जेवलो आहे.",
     "mī ādhīch jevlo āhe. — I have already eaten lunch."
    ],
    [
     "मी तर आत्ताच सुरुवात केली आहे.",
     "mī tar āttāch suruvāt kelī āhe. — I have only just begun."
    ],
    [
     "मी याआधी कधीच आंबा खाल्ला नाहीये.",
     "mī yāādhī kadhīch āmbā khāllā nāhīye. — I've never eaten a mango before."
    ],
    [
     "मी तसं खूप वेळा केलं आहे.",
     "mī tasaṃ khūp veḷā kelaṃ āhe. — I've done that many times."
    ]
   ],
   "drills": [
    [
     "Say in Marathi, to a friend: Have you ever seen a kangaroo?",
     [
      "तू कधी कांगारू बघितला आहेस का?"
     ]
    ],
    [
     "Say in Marathi (a man speaking): I have been to Europe twice.",
     [
      "मी युरोपला दोनदा गेलो आहे."
     ]
    ],
    [
     "Say in Marathi (a man speaking): I have already eaten lunch.",
     [
      "मी आधीच जेवलो आहे."
     ]
    ],
    [
     "Say in Marathi: I have only just begun.",
     [
      "मी तर आत्ताच सुरुवात केली आहे."
     ]
    ],
    [
     "Say in Marathi: I've never eaten a mango before.",
     [
      "मी याआधी कधीच आंबा खाल्ला नाहीये."
     ]
    ],
    [
     "Say in Marathi: It's already started.",
     [
      "आधीच सुरू झालं आहे."
     ]
    ]
   ],
   "mistake": [
    "मी तर आत्ताच सुरुवात केला आहे.",
    "मी तर आत्ताच सुरुवात केली आहे.",
    "With a transitive verb the participle agrees with the object; सुरुवात is feminine, so the form is केली."
   ]
  },
  "dialogue": {
   "title": "Have you ever …?",
   "lines": [
    [
     "A",
     "तू कधी इराणला गेला आहेस का?",
     "tū kadhī irāṇlā gelā āhes kā? — Have you ever been to Iran?"
    ],
    [
     "B",
     "नाही, पण मी युरोपला दोनदा गेलो आहे.",
     "nāhī, paṇ mī yuroplā dondā gelo āhe. — No, but I have been to Europe twice."
    ],
    [
     "A",
     "माझे वडील ऑस्ट्रेलियाला दोनदा गेले आहेत.",
     "mājhe vaḍīl ŏsṭreliyālā dondā gele āhet. — My father has been to Australia twice."
    ],
    [
     "B",
     "तू कधी कांगारू बघितला आहेस का?",
     "tū kadhī kāngārū baghitlā āhes kā? — Have you ever seen a kangaroo?"
    ],
    [
     "A",
     "नाही, मी याआधी कधीच कांगारू बघितला नाहीये.",
     "nāhī, mī yāādhī kadhīch kāngārū baghitlā nāhīye. — No, I've never seen a kangaroo before."
    ],
    [
     "B",
     "मला असं वाटतं की मी तुला आधी भेटलो आहे.",
     "malā asaṃ vāṭtaṃ kī mī tulā ādhī bheṭlo āhe. — I think that I've met you before."
    ],
    [
     "A",
     "हो, आपण आधी एकदा भेटलो आहोत.",
     "ho, āpaṇ ādhī ekdā bheṭlo āhot. — Yes, we've met once before."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Europe?",
     "a": [
      "Twice",
      "two times"
     ]
    },
    {
     "q": "Who has been to Australia?",
     "a": [
      "A's father",
      "his father",
      "the father"
     ]
    },
    {
     "q": "Has A ever seen a kangaroo?",
     "a": [
      "No",
      "never"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "पोहोचल्यावर, जेवल्यानंतर: telling events in order",
  "goal": "Narrate a sequence of past events with when/after, before, after that and finally.",
  "can": [
   "Link events with -ल्यावर (when, once) and -ल्यानंतर (after)",
   "Say 'before' with -ायच्या आधी and 'first' with आधी",
   "Move a story on with त्यानंतर (after that) and शेवटी (finally)"
  ],
  "words": [
   [
    "पोहोचल्यावर",
    "on arriving, when (you) get there",
    "adv",
    "pohochalyāvar"
   ],
   [
    "परतल्यावर",
    "when (she) comes back",
    "adv",
    "paratalyāvar"
   ],
   [
    "जेवल्यानंतर",
    "after eating",
    "adv",
    "jevalyānantar"
   ],
   [
    "निघाल्यानंतर",
    "after leaving",
    "adv",
    "nighālyānantar"
   ],
   [
    "वाचल्यानंतर",
    "after reading",
    "adv",
    "vāchalyānantar"
   ],
   [
    "झाल्यानंतर",
    "after (it) is over / has happened",
    "adv",
    "jhālyānantar"
   ],
   [
    "त्यानंतर",
    "after that",
    "adv",
    "tyānantar"
   ],
   [
    "व्हायच्या आधी",
    "before (it) becomes",
    "phrase",
    "vhāyachyā ādhī"
   ],
   [
    "आधी",
    "first; before",
    "adv",
    "ādhī"
   ],
   [
    "सगळ्यात आधी",
    "first of all",
    "phrase",
    "sagḷyāt ādhī"
   ],
   [
    "शेवटी",
    "finally, in the end",
    "adv",
    "śevṭī"
   ],
   [
    "अंधार",
    "darkness",
    "n",
    "andhār"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: after, before, then, finally",
   "summary": "Add -ल्यावर or -ल्यानंतर to a verb to say 'when/after': तिथे पोहोचल्यावर मला बोलवा (Call me when you get there).",
   "body": [
    "Marathi links events with suffixes on the verb, not with separate words, matching its strongly suffixing character. **-ल्यावर** means 'when, once (this has happened)': **तिथे पोहोचल्यावर मला बोलवा** (Call me when you get there), **ती परतल्यावर मी निघेन** (I'll leave when she comes back).",
    "**-ल्यानंतर** means 'after': **टॉम जेवल्यानंतर अभ्यास करतो** (Tom studies after dinner), **वाचल्यानंतर तिने ते पत्र फाडून टाकलं** (She tore the letter up after reading it). With a finished action you often add **झाल्यानंतर**: **जेवून झाल्यानंतर आम्ही खरेदी करायला गेलो** (After lunch, we went shopping).",
    "For 'before', use the form in **-ायच्या** followed by **आधी**: **कॉफी थंड व्हायच्या आधी पिऊन टाका** (Drink your coffee before it gets cold). On its own **आधी** means 'first': **आधी टेबल साफ कर** (Clear the table first); **सगळ्यात आधी** means 'first of all'.",
    "To move a story forward, start the next sentence with **त्यानंतर** (after that): **त्यानंतर मी त्याला परत पाहिलं नाही** (After that, I didn't see him again). Close with **शेवटी** (finally): **शेवटी मी ह्या उन्हाळ्यात इंग्लंडला गेलो** (I finally went to England this summer)."
   ],
   "ex": [
    [
     "तिथे पोहोचल्यावर मला बोलवा.",
     "tithe pohochalyāvar malā bolvā. — Call me when you get there."
    ],
    [
     "टॉम जेवल्यानंतर अभ्यास करतो.",
     "ṭŏm jevalyānantar abhyās karto. — Tom studies after dinner."
    ],
    [
     "वाचल्यानंतर तिने ते पत्र फाडून टाकलं.",
     "vāchalyānantar tine te patra phāḍūn ṭākalaṃ. — She tore the letter up after reading it."
    ],
    [
     "कॉफी थंड व्हायच्या आधी पिऊन टाका.",
     "kŏphī thanḍ vhāyachyā ādhī piūn ṭākā. — Drink your coffee before it gets cold."
    ],
    [
     "त्यानंतर मी त्याला परत पाहिलं नाही.",
     "tyānantar mī tyālā parat pāhilaṃ nāhī. — After that, I didn't see him again."
    ],
    [
     "शेवटी मी ह्या उन्हाळ्यात इंग्लंडला गेलो.",
     "śevṭī mī hyā unhāḷyāt inglanḍlā gelo. — I finally went to England this summer."
    ]
   ],
   "drills": [
    [
     "Say in Marathi, using बोलवा: Call me when you get there.",
     [
      "तिथे पोहोचल्यावर मला बोलवा."
     ]
    ],
    [
     "Say in Marathi: Tom studies after dinner.",
     [
      "टॉम जेवल्यानंतर अभ्यास करतो."
     ]
    ],
    [
     "Say in Marathi (polite): Drink your coffee before it gets cold.",
     [
      "कॉफी थंड व्हायच्या आधी पिऊन टाका."
     ]
    ],
    [
     "Say in Marathi: After that, I didn't see him again.",
     [
      "त्यानंतर मी त्याला परत पाहिलं नाही."
     ]
    ],
    [
     "Say in Marathi: I don't know what happened after we left.",
     [
      "आपण निघाल्यानंतर काय झालं हे मला माहीत नाही."
     ]
    ],
    [
     "Say in Marathi: I'll leave when she comes back.",
     [
      "ती परतल्यावर मी निघेन."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did you do today?",
   "lines": [
    [
     "A",
     "तू कधी घरी पोहोचलीस?",
     "tū kadhī gharī pohochlīs? — When did you get home?"
    ],
    [
     "B",
     "मी आत्ताच घरी पोहोचले.",
     "mī āttāch gharī pohochle. — I just got home."
    ],
    [
     "A",
     "काय झालं?",
     "kāy jhālaṃ? — What happened?"
    ],
    [
     "B",
     "जेवून झाल्यानंतर आम्ही खरेदी करायला गेलो.",
     "jevūn jhālyānantar āmhī kharedī karāylā gelo. — After lunch, we went shopping."
    ],
    [
     "A",
     "आणि त्यानंतर?",
     "āṇi tyānantar? — And after that?"
    ],
    [
     "B",
     "वाईन प्यायल्यानंतर त्या उठून निघाल्या.",
     "vāīn pyāyalyānantar tyā uṭhūn nighālyā. — After they drank the wine they got up and left."
    ],
    [
     "A",
     "खाऊन झाल्यानंतर जराशी झोप काढून घे.",
     "khāūn jhālyānantar jarāśī jhop kāḍhūn ghe. — After you've eaten, get some sleep."
    ]
   ],
   "qs": [
    {
     "q": "What did they do after lunch?",
     "a": [
      "They went shopping",
      "went shopping",
      "shopping"
     ]
    },
    {
     "q": "What did B's friends do after drinking the wine?",
     "a": [
      "They got up and left",
      "left"
     ]
    }
   ]
  },
  "text": {
   "title": "A summer trip",
   "kind": "Story",
   "paras": [
    [
     "शेवटी मी ह्या उन्हाळ्यात इंग्लंडला गेलो. तिथे पोहोचल्यावर मी आईला फोन केला.",
     "śevṭī mī hyā unhāḷyāt inglanḍlā gelo. tithe pohochalyāvar mī āīlā phon kelā. — I finally went to England this summer. When I got there, I phoned my mother."
    ],
    [
     "सगळ्यात आधी मी हॉटेलमध्ये गेलो. जेवून झाल्यानंतर आम्ही खरेदी करायला गेलो.",
     "sagḷyāt ādhī mī hŏṭelmadhye gelo. jevūn jhālyānantar āmhī kharedī karāylā gelo. — First of all I went to the hotel. After lunch, we went shopping."
    ],
    [
     "अंधार झाल्यानंतर आम्ही हॉटेलमध्ये परतलो. त्यानंतर मी झोपून गेलो.",
     "andhār jhālyānantar āmhī hŏṭelmadhye paratlo. tyānantar mī jhopūn gelo. — After dark we went back to the hotel. After that I fell asleep."
    ]
   ],
   "qs": [
    {
     "q": "Whom did the narrator phone on arriving?",
     "a": [
      "His mother",
      "mother",
      "his mum"
     ]
    },
    {
     "q": "Where did he go first of all?",
     "a": [
      "To the hotel",
      "the hotel",
      "hotel"
     ]
    },
    {
     "q": "When did they go back to the hotel?",
     "a": [
      "After dark",
      "when it got dark"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "पेक्षा, सर्वात, सारखा: comparing",
  "goal": "Compare and describe people, places and things: taller than, the tallest, looks like.",
  "can": [
   "Compare with X-पेक्षा (than), जास्त (more) and कमी (less)",
   "Pick out the extreme with सर्वात (most)",
   "Say what something is like with -सारखा / -सारखी / -सारखं"
  ],
  "words": [
   [
    "पेक्षा",
    "than",
    "prep",
    "pekṣhā"
   ],
   [
    "सर्वात",
    "most (superlative)",
    "adv",
    "sarvāt"
   ],
   [
    "जास्त",
    "more",
    "adv",
    "jāst"
   ],
   [
    "कमी",
    "less",
    "adv",
    "kamī"
   ],
   [
    "उंच",
    "tall, high",
    "adj",
    "unch"
   ],
   [
    "बुटका",
    "short (of a man)",
    "adj",
    "buṭkā"
   ],
   [
    "चारपट",
    "four times (as much)",
    "adv",
    "chārpaṭ"
   ],
   [
    "सारखी",
    "like, similar (feminine)",
    "adj",
    "sārkhī"
   ],
   [
    "एकसारखेच",
    "all the same",
    "adj",
    "eksārkhech"
   ],
   [
    "दिसते",
    "looks, appears (she)",
    "v",
    "diste"
   ],
   [
    "आवडता",
    "favourite (masculine)",
    "adj",
    "āvaḍtā"
   ],
   [
    "कठीण",
    "difficult",
    "adj",
    "kaṭhīṇ"
   ],
   [
    "गर्दी",
    "crowd, crowding",
    "n",
    "gardī"
   ]
  ],
  "grammar": {
   "title": "Comparison: पेक्षा, सर्वात and सारखा",
   "summary": "Attach पेक्षा to the thing you compare with: ती मेरीपेक्षा उंच आहे (She is taller than Mary).",
   "body": [
    "Marathi has no special comparative form of the adjective. Instead the standard of comparison takes the postposition **पेक्षा** (than), written joined to it: **ती मेरीपेक्षा उंच आहे** (She is taller than Mary). Pronouns take their oblique form first: **तुझ्यापेक्षा**, **त्याच्यापेक्षा**, as in **मी त्याच्यापेक्षा बुटका आहे** (I am shorter than he).",
    "To say how much more, put a measure before the adjective: **आशिया युरोपपेक्षा चारपट मोठा आहे** (Asia is four times larger than Europe), **तुम्ही टॉमपेक्षा जरा उंच आहात** (You're a bit taller than Tom). With nouns, use **जास्त** (more) or **कमी** (less): **लंडनमध्ये दिल्लीपेक्षा कमी गर्दी असते** (London's less crowded than Delhi).",
    "For the superlative, put **सर्वात** before the adjective, and name the group with -त (in): **मी आमच्या वर्गात सर्वात उंच आहे** (I am the tallest in our class), **गणित माझा सर्वात आवडता विषय आहे** (Mathematics is my favourite subject).",
    "Adjectives ending in -आ agree in gender: **मी तुझ्यापेक्षा मोठा आहे** (a man) but **मी तुझ्यापेक्षा मोठी आहे** (a woman), and **ही गाडी त्या गाडीपेक्षा मोठी आहे** (गाडी is feminine). Adjectives like **उंच** do not change.",
    "**-सारखा** (like) also agrees with the person or thing described: **तो घोड्यासारखा दिसतो** (He looks like a horse), **ती अगदी तिच्या आईसारखी दिसते** (She looks exactly like her mother), **घरासारखं वाटतं** (It feels like home). **एकसारखेच** means 'all the same': **पुरुष सगळे एकसारखेच असतात** (Men are all the same)."
   ],
   "ex": [
    [
     "आशिया युरोपपेक्षा चारपट मोठा आहे.",
     "āśiyā yuroppekṣhā chārpaṭ moṭhā āhe. — Asia is four times larger than Europe."
    ],
    [
     "ती मेरीपेक्षा उंच आहे.",
     "tī merīpekṣhā unch āhe. — She is taller than Mary."
    ],
    [
     "मी आमच्या वर्गात सर्वात उंच आहे.",
     "mī āmchyā vargāt sarvāt unch āhe. — I am the tallest in our class."
    ],
    [
     "ती अगदी तिच्या आईसारखी दिसते.",
     "tī agdī tichyā āīsārkhī diste. — She looks exactly like her mother."
    ],
    [
     "लंडनमध्ये दिल्लीपेक्षा कमी गर्दी असते.",
     "lanḍanmadhye dillīpekṣhā kamī gardī aste. — London's less crowded than Delhi."
    ],
    [
     "गणित माझा सर्वात आवडता विषय आहे.",
     "gaṇit mājhā sarvāt āvaḍtā viṣhay āhe. — Mathematics is my favourite subject."
    ]
   ],
   "drills": [
    [
     "Say in Marathi: She is taller than Mary.",
     [
      "ती मेरीपेक्षा उंच आहे."
     ]
    ],
    [
     "Say in Marathi: I am the tallest in our class.",
     [
      "मी आमच्या वर्गात सर्वात उंच आहे."
     ]
    ],
    [
     "Say in Marathi: She looks exactly like her mother.",
     [
      "ती अगदी तिच्या आईसारखी दिसते."
     ]
    ],
    [
     "Say in Marathi: Asia is four times larger than Europe.",
     [
      "आशिया युरोपपेक्षा चारपट मोठा आहे."
     ]
    ],
    [
     "Say in Marathi: Beef is more expensive than chicken.",
     [
      "गोमांस कोंबडीपेक्षा महाग असतं."
     ]
    ],
    [
     "Say in Marathi: This car is bigger than that one.",
     [
      "ही गाडी त्या गाडीपेक्षा मोठी आहे."
     ]
    ]
   ],
   "mistake": [
    "ती अगदी तिच्या आईसारखा दिसते.",
    "ती अगदी तिच्या आईसारखी दिसते.",
    "-सारखा agrees with the person described; ती is feminine, so it must be -सारखी."
   ]
  },
  "dialogue": {
   "title": "Who is taller?",
   "lines": [
    [
     "A",
     "तू टॉमपेक्षा जरा उंच आहेस.",
     "tū ṭŏmpekṣhā jarā unch āhes. — You're a bit taller than Tom."
    ],
    [
     "B",
     "हो, मी आमच्या वर्गात सर्वात उंच आहे.",
     "ho, mī āmchyā vargāt sarvāt unch āhe. — Yes, I am the tallest in our class."
    ],
    [
     "B",
     "माझी बहीण अगदी आईसारखी दिसते.",
     "mājhī bahīṇ agdī āīsārkhī diste. — My sister looks exactly like Mum."
    ],
    [
     "A",
     "तुला कोणता विषय सर्वात जास्त आवडतो?",
     "tulā koṇtā viṣhay sarvāt jāst āvaḍto? — What subject do you like best?"
    ],
    [
     "B",
     "गणित माझा सर्वात आवडता विषय आहे.",
     "gaṇit mājhā sarvāt āvaḍtā viṣhay āhe. — Mathematics is my favourite subject."
    ],
    [
     "A",
     "त्यापेक्षा मला इंग्रजी आवडते.",
     "tyāpekṣhā malā ingrajī āvaḍte. — I like English better."
    ],
    [
     "B",
     "इंग्रजी जपानीपेक्षा कठीण आहे का?",
     "ingrajī japānīpekṣhā kaṭhīṇ āhe kā? — Is English more difficult than Japanese?"
    ]
   ],
   "qs": [
    {
     "q": "Who is the tallest in B's class?",
     "a": [
      "B",
      "B is"
     ]
    },
    {
     "q": "What is B's favourite subject?",
     "a": [
      "Mathematics",
      "maths",
      "math"
     ]
    },
    {
     "q": "Which subject does A prefer?",
     "a": [
      "English"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "राहायचो, आजकाल: how life has changed",
  "goal": "Describe past habits, present habits and how things have changed.",
  "can": [
   "Say what you used to do with -ायचो / -ायचे",
   "Talk about frequency with दर, कधीकधी and खूपदा",
   "Contrast then and now with आजकाल, अजूनही and आता … नाहीये"
  ],
  "words": [
   [
    "लहानपणी",
    "in childhood",
    "adv",
    "lahānpaṇī"
   ],
   [
    "असताना",
    "while being, when (I) was",
    "adv",
    "astānā"
   ],
   [
    "एकेकाळी",
    "once, at one time",
    "adv",
    "ekekāḷī"
   ],
   [
    "आजकाल",
    "nowadays, these days",
    "adv",
    "ājkāl"
   ],
   [
    "अजूनही",
    "still",
    "adv",
    "ajūnhī"
   ],
   [
    "कधीकधी",
    "sometimes",
    "adv",
    "kadhīkadhī"
   ],
   [
    "खूपदा",
    "often",
    "adv",
    "khūpdā"
   ],
   [
    "दर",
    "every",
    "adj",
    "dar"
   ],
   [
    "राहायचो",
    "used to live (man speaking; we)",
    "v",
    "rāhāyacho"
   ],
   [
    "खेळायचो",
    "used to play (man speaking; we)",
    "v",
    "kheḷāyacho"
   ],
   [
    "पोहायचो",
    "used to swim, bathe (man speaking; we)",
    "v",
    "pohāyacho"
   ],
   [
    "गावात",
    "in a village",
    "n",
    "gāvāt"
   ]
  ],
  "grammar": {
   "title": "Used to and nowadays: -ायचो and आजकाल",
   "summary": "Add -ायचो (a man, or we) or -ायचे (a woman) to a verb stem for 'used to': मी बॉस्टनमध्ये राहायचो (I used to live in Boston).",
   "body": [
    "Marathi has a past habitual made with a tense-aspect suffix on the verb stem. A man says **मी बॉस्टनमध्ये राहायचो** (I used to live in Boston); a woman says **मी एका गावात राहायचे** (I used to live in a village). With आम्ही or आपण (we) the form is also **-ायचो**: **लहानपणी आम्ही या नदीत पोहायचो** (We used to bathe in this river in our childhood).",
    "For a third person the ending changes again: **टॉम कसं कधीकधी करायचा** (Tom used to do that sometimes) and, for a plural or respectful subject, **ते फुटबॉल खेळायचे** (He used to play soccer). With the 'liking' construction the verb agrees with the thing liked: **लोकांना जिमी कार्टर आवडायचे** (People liked Jimmy Carter).",
    "Frame the old days with **लहानपणी** (in childhood), **लहान असताना** (when I was little) or **एकेकाळी** (once): **मी लहान असताना समुद्रात पोहायला जायचो** (I used to go swimming in the sea when I was a child). Say how often with **दर** (every), **खूपदा** (often) or **कधीकधी** (sometimes): **आम्ही दर शनिवारी शाळेनंतर टेनिस खेळायचो** (We played tennis after school every Saturday).",
    "For the present, use **आजकाल** (nowadays) with the ordinary present: **आपण आजकाल बॉस्टनमध्ये राहतो** (We live in Boston nowadays), and a negative for what has stopped: **लोकं आजकाल पुस्तकं विकत घेत नाहीत** (People don't buy books anymore). **अजूनही** means 'still': **मी अजूनही बॉस्टनमध्ये राहतो** (I still live in Boston). 'Not any more' can also be **आता … नाहीये**: **मी आता त्या बँडचा फॅन नाहीये** (I'm not a fan of that band anymore)."
   ],
   "ex": [
    [
     "मी बॉस्टनमध्ये राहायचो.",
     "mī bŏsṭanmadhye rāhāyacho. — I used to live in Boston."
    ],
    [
     "मी एका गावात राहायचे.",
     "mī ekā gāvāt rāhāyache. — I used to live in a village."
    ],
    [
     "लहानपणी आम्ही या नदीत पोहायचो.",
     "lahānpaṇī āmhī yā nadīt pohāyacho. — We used to bathe in this river in our childhood."
    ],
    [
     "आम्ही दर शनिवारी शाळेनंतर टेनिस खेळायचो.",
     "āmhī dar śanivārī śāḷenantar ṭenis kheḷāyacho. — We played tennis after school every Saturday."
    ],
    [
     "लोकं आजकाल पुस्तकं विकत घेत नाहीत.",
     "lokaṃ ājkāl pustakaṃ vikat ghet nāhīt. — People don't buy books anymore."
    ],
    [
     "मी अजूनही बॉस्टनमध्ये राहतो.",
     "mī ajūnhī bŏsṭanmadhye rāhto. — I still live in Boston."
    ]
   ],
   "drills": [
    [
     "Say in Marathi (a man speaking): I used to live in Boston.",
     [
      "मी बॉस्टनमध्ये राहायचो."
     ]
    ],
    [
     "Say in Marathi (a woman speaking): I used to live in a village.",
     [
      "मी एका गावात राहायचे."
     ]
    ],
    [
     "Say in Marathi: We played tennis after school every Saturday.",
     [
      "आम्ही दर शनिवारी शाळेनंतर टेनिस खेळायचो."
     ]
    ],
    [
     "Say in Marathi: People don't buy books anymore.",
     [
      "लोकं आजकाल पुस्तकं विकत घेत नाहीत."
     ]
    ],
    [
     "Say in Marathi: I'm not a fan of that band anymore.",
     [
      "मी आता त्या बँडचा फॅन नाहीये."
     ]
    ],
    [
     "Say in Marathi (a man speaking): I still live in Boston.",
     [
      "मी अजूनही बॉस्टनमध्ये राहतो."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Then and now",
   "lines": [
    [
     "A",
     "तू अजूनही बॉस्टनमध्ये राहतोस का?",
     "tū ajūnhī bŏsṭanmadhye rāhtos kā? — Do you still live in Boston?"
    ],
    [
     "B",
     "नाही, आजकाल मी एका गावात राहतो.",
     "nāhī, ājkāl mī ekā gāvāt rāhto. — No, nowadays I live in a village."
    ],
    [
     "A",
     "मी लहान असताना समुद्रात पोहायला जायचो.",
     "mī lahān astānā samudrāt pohāylā jāyacho. — I used to go swimming in the sea when I was a child."
    ],
    [
     "B",
     "लहानपणी आम्ही या नदीत पोहायचो.",
     "lahānpaṇī āmhī yā nadīt pohāyacho. — We used to bathe in this river in our childhood."
    ],
    [
     "B",
     "आम्ही दर शनिवारी शाळेनंतर टेनिस खेळायचो.",
     "āmhī dar śanivārī śāḷenantar ṭenis kheḷāyacho. — We played tennis after school every Saturday."
    ],
    [
     "A",
     "तू अजूनही टेनिस खेळतोस का?",
     "tū ajūnhī ṭenis kheḷtos kā? — Do you still play tennis?"
    ],
    [
     "B",
     "नाही, आजकाल मी टेनिस खेळत नाही.",
     "nāhī, ājkāl mī ṭenis kheḷat nāhī. — No, nowadays I don't play tennis."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live nowadays?",
     "a": [
      "In a village",
      "a village",
      "village"
     ]
    },
    {
     "q": "When did B play tennis as a child?",
     "a": [
      "Every Saturday after school",
      "every Saturday",
      "after school"
     ]
    },
    {
     "q": "Does B still play tennis?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph (80–100 words) about how your life has changed: where you used to live, what you used to do as a child and how often, and what is different nowadays.",
   "sub": "A good answer uses -ायचो or -ायचे for past habits, a frequency word such as दर or खूपदा, and आजकाल or अजूनही for the present.",
   "use": [
    "लहानपणी",
    "आजकाल",
    "राहायचो"
   ],
   "model": [
    "लहानपणी मी एका छोट्या गावात राहायचो. आमचं घर नदीजवळ होतं. मी रोज सकाळी चालत शाळेत जायचो. आम्ही दर शनिवारी शाळेनंतर टेनिस खेळायचो, आणि उन्हाळ्यात खूपदा नदीत पोहायचो. संध्याकाळी आजी आम्हाला गोष्टी सांगायची. तेव्हा आमच्या घरी टीव्ही नव्हता, पण मला कधीच कंटाळा यायचा नाही. आजकाल मी बॉस्टनमध्ये राहतो आणि बसने कामाला जातो. मी अजूनही टेनिस खेळतो, पण महिन्यातून फक्त एकदा, कारण मला वेळ मिळत नाही. आता मी नदीत पोहत नाही. संध्याकाळी मी पुस्तक वाचतो किंवा मित्रांना फोन करतो. मला शहर आवडतं, पण कधीकधी मला गावाची खूप आठवण येते.",
    "The model contrasts past habits (-ायचो, सांगायची, दर शनिवारी, खूपदा) with the present (आजकाल, अजूनही) and ends with a feeling about both."
   ]
  }
 },
 {
  "level": "B2",
  "title": "असावा, लागली असेल: deduction",
  "goal": "Draw conclusions and speculate: he must be, you must be hungry, it can't be.",
  "can": [
   "Make a confident guess with असावा / असावी / असाव्यात (must be)",
   "Guess about a present state with a participle + असेल (तुला भूक लागली असेल)",
   "Rule something out with असू शकत नाही (can't be)"
  ],
  "words": [
   [
    "असावा",
    "must be (masculine)",
    "v",
    "asāvā"
   ],
   [
    "असावी",
    "must be (feminine)",
    "v",
    "asāvī"
   ],
   [
    "असाव्यात",
    "must be (feminine plural, respectful)",
    "v",
    "asāvyāt"
   ],
   [
    "असेल",
    "will be, must be",
    "v",
    "asel"
   ],
   [
    "असशील",
    "you must be (तू)",
    "v",
    "asaśīl"
   ],
   [
    "नक्कीच",
    "certainly",
    "adv",
    "nakkīch"
   ],
   [
    "व्यक्ती",
    "person",
    "n",
    "vyaktī"
   ],
   [
    "तहान",
    "thirst",
    "n",
    "tahān"
   ],
   [
    "उत्सुक",
    "excited, eager",
    "adj",
    "utsuk"
   ],
   [
    "बावळट",
    "fool, silly",
    "adj",
    "bāvaḷaṭ"
   ],
   [
    "झोप",
    "sleep, sleepiness",
    "n",
    "jhop"
   ]
  ],
  "grammar": {
   "title": "Deduction: असावा and -ले असेल (must be)",
   "summary": "Use असावा for a confident guess: तो तिचा भाऊ असावा (He must be her brother).",
   "body": [
    "To draw a conclusion about who or what someone is, Marathi uses **असावा** after the noun or adjective: **तो तिचा भाऊ असावा** (He must be her brother), **टॉम श्रीमंत असावा** (Tom must be rich). It agrees with the subject: **ती व्यक्ती कम्प्यूटर प्रोग्रामर असावी** (That person must be a computer programmer; व्यक्ती is feminine) and **त्या अमेरिकन असाव्यात** (They must be Americans).",
    "For a guess about a state someone is probably in, use the past participle with **असेल**: **तुला भूक लागली असेल** (You must be hungry), **तुम्हाला तहान लागली असेल** (You must be thirsty), **टॉम उत्सुक झाला असेल** (Tom must've been excited). The participle agrees as usual: भूक and तहान are feminine, so **लागली**.",
    "The future of 'to be' also expresses a guess about the present: **तू मूर्ख असशील** (You must be a fool), **लवकरच असेल** (It must be soon). Soften a guess with **कदाचित** before it: **टॉमला कदाचित झोप आली असेल** (Maybe Tom is sleepy). Make it firm with **नक्कीच**: **हे मी नक्कीच करेन** (I'll certainly do this).",
    "To rule a possibility out, use **असू शकत नाही** (can't be): **टॉम मेरीपेक्षा मोठा असू शकत नाही** (Tom can't be older than Mary)."
   ],
   "ex": [
    [
     "टॉम श्रीमंत असावा.",
     "ṭŏm śrīmant asāvā. — Tom must be rich."
    ],
    [
     "ती व्यक्ती कम्प्यूटर प्रोग्रामर असावी.",
     "tī vyaktī kampyūṭar progrāmar asāvī. — That person must be a computer programmer."
    ],
    [
     "त्या अमेरिकन असाव्यात.",
     "tyā amerikan asāvyāt. — They must be Americans."
    ],
    [
     "तुम्हाला तहान लागली असेल.",
     "tumhālā tahān lāglī asel. — You must be thirsty."
    ],
    [
     "टॉम उत्सुक झाला असेल.",
     "ṭŏm utsuk jhālā asel. — Tom must've been excited."
    ],
    [
     "टॉम मेरीपेक्षा मोठा असू शकत नाही.",
     "ṭŏm merīpekṣhā moṭhā asū śakat nāhī. — Tom can't be older than Mary."
    ]
   ],
   "drills": [
    [
     "Say in Marathi, using असावा: He must be her brother.",
     [
      "तो तिचा भाऊ असावा."
     ]
    ],
    [
     "Say in Marathi: That person must be a computer programmer.",
     [
      "ती व्यक्ती कम्प्यूटर प्रोग्रामर असावी."
     ]
    ],
    [
     "Say in Marathi (polite you): You must be thirsty.",
     [
      "तुम्हाला तहान लागली असेल."
     ]
    ],
    [
     "Say in Marathi (to a friend): You must be hungry.",
     [
      "तुला भूक लागली असेल."
     ]
    ],
    [
     "Say in Marathi: Maybe Tom is sleepy.",
     [
      "टॉमला कदाचित झोप आली असेल."
     ]
    ],
    [
     "Say in Marathi: Tom can't be older than Mary.",
     [
      "टॉम मेरीपेक्षा मोठा असू शकत नाही."
     ]
    ]
   ],
   "mistake": [
    "ती व्यक्ती कम्प्यूटर प्रोग्रामर असावा.",
    "ती व्यक्ती कम्प्यूटर प्रोग्रामर असावी.",
    "असावा agrees with its subject; व्यक्ती is feminine (ती व्यक्ती), so the form is असावी."
   ]
  },
  "dialogue": {
   "title": "Who are those people?",
   "lines": [
    [
     "A",
     "ती व्यक्ती कोण आहे?",
     "tī vyaktī koṇ āhe? — Who is that person?"
    ],
    [
     "B",
     "ती व्यक्ती कम्प्यूटर प्रोग्रामर असावी.",
     "tī vyaktī kampyūṭar progrāmar asāvī. — That person must be a computer programmer."
    ],
    [
     "A",
     "आणि तो?",
     "āṇi to? — And him?"
    ],
    [
     "B",
     "तो तिचा भाऊ असावा.",
     "to tichā bhāū asāvā. — He must be her brother."
    ],
    [
     "A",
     "टॉम कुठे आहे?",
     "ṭŏm kuṭhe āhe? — Where is Tom?"
    ],
    [
     "B",
     "टॉमला कदाचित झोप आली असेल.",
     "ṭŏmlā kadāchit jhop ālī asel. — Maybe Tom is sleepy."
    ],
    [
     "A",
     "तुम्हाला तहान लागली असेल.",
     "tumhālā tahān lāglī asel. — You must be thirsty."
    ],
    [
     "B",
     "हो, खूप.",
     "ho, khūp. — Yes, very."
    ]
   ],
   "qs": [
    {
     "q": "What does B think the person's job is?",
     "a": [
      "Computer programmer",
      "a computer programmer",
      "programmer"
     ]
    },
    {
     "q": "Who does B think the man is?",
     "a": [
      "Her brother",
      "the woman's brother",
      "brother"
     ]
    },
    {
     "q": "Why does B think Tom is missing?",
     "a": [
      "He may be sleepy",
      "Tom is probably sleepy",
      "sleepy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has not answered your calls all day. Write a note (100–130 words) guessing where he is and what state he is in, using असावा and a participle with असेल.",
   "sub": "A good answer makes at least one guess with असावा, one with -ली/-ला असेल, softens one guess with कदाचित and ends with how you feel.",
   "use": [
    "असावा",
    "असेल"
   ],
   "model": [
    "प्रिय मेरी, टॉम आज सकाळपासून माझा फोन उचलत नाहीये. मी त्याला पाच वेळा फोन केला आणि एक मेसेजही पाठवला, पण अजून काहीच उत्तर नाही. माझ्या मते तो घरी असावा, कारण त्याची गाडी घरासमोरच उभी आहे. काल रात्री तो उशिरापर्यंत काम करत होता, त्यामुळे तो खूप थकला असेल. कदाचित त्याला झोप लागली असेल आणि फोनचा आवाज ऐकू आला नसेल. किंवा तो फोन ऑफिसमध्येच विसरला असेल; असं खूपदा होतं. आता दुपारचे तीन वाजले आहेत, म्हणजे त्याला भूक तरी लागली असेल! तो आजारी नसावा, कारण काल तो अगदी ठीक होता. तरीही मला थोडी काळजी वाटते. उद्यापर्यंत मी थांबू शकत नाही. संध्याकाळी सहापर्यंत त्याचा फोन आला नाही, तर मी त्याच्या घरी जाईन. तुला काही कळलं तर मला लगेच सांग.",
    "The model gives a reason for each confident guess (असावा, नसावा), keeps the others softer (कदाचित … असेल) and closes with the writer's worry and a plan."
   ]
  }
 },
 {
  "level": "B2",
  "title": "असतो तर … केला असता: unreal conditions",
  "goal": "Talk about unreal and hypothetical situations: if I were you, if I had known, I would have.",
  "can": [
   "Set up an unreal condition with असतो / असते / असतं … तर",
   "Give the imagined result with a participle + असता (would have)",
   "Say what would not have happened with नसता / नसते, and state a wish with इच्छा"
  ],
  "words": [
   [
    "असतो",
    "were (if I were; man speaking)",
    "v",
    "asto"
   ],
   [
    "असते",
    "were (if I were; woman speaking)",
    "v",
    "aste"
   ],
   [
    "असता",
    "would (have)",
    "v",
    "astā"
   ],
   [
    "नसता",
    "would not (have)",
    "v",
    "nastā"
   ],
   [
    "जागी",
    "in (someone's) place",
    "n",
    "jāgī"
   ],
   [
    "इच्छा",
    "wish, desire",
    "n",
    "ichchhā"
   ],
   [
    "श्रीमंत",
    "rich",
    "adj",
    "śrīmant"
   ],
   [
    "प्रवास",
    "travel, journey",
    "n",
    "pravās"
   ],
   [
    "फरक",
    "difference",
    "n",
    "pharak"
   ],
   [
    "उपयोग",
    "use",
    "n",
    "upayog"
   ],
   [
    "वेगळा",
    "different",
    "adj",
    "vegḷā"
   ],
   [
    "स्वप्न",
    "dream",
    "n",
    "svapna"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions: असतो तर … असता",
   "summary": "An unreal 'if' uses असतो/असते … तर and the result uses a participle + असता: मी तुझ्या जागी असतो तर मी निळा रंग मारला असता (If I were you, I'd paint it blue).",
   "body": [
    "A real condition uses ordinary tenses (**पाऊस पडला तर मी जाणार नाही**, I won't go if it rains). An unreal one, about something that is not or was not the case, puts 'to be' in the **-तो / -ते** form before **तर**: a man says **मी तुझ्या जागी असतो तर …** (If I were you …), a woman says **मी श्रीमंत असते तर …** (If I were rich …). With a neuter subject the form is **असतं**: **तसं मला माहीत असतं तर …** (If I had known that …).",
    "The result clause uses the past participle followed by **असता**: **मी निळा रंग मारला असता** (I'd paint it blue), **मी प्रवास केला असता** (I'd travel), **टॉमला हा पिक्चर आवडला असता** (Tom would have liked this movie). As in the ordinary past, a transitive participle agrees with its object: **रंग** and **प्रवास** are masculine, so **मारला**, **केला**.",
    "For a negative result use **नसता** (or **नसते**, **नसतं** for other genders): **तसं केलं असतं तरी काहीही फरक पडला नसता** (Doing that wouldn't have changed a thing), and a woman says **मी आलेच नसते** (I wouldn't have come) in **तसं मला माहीत असतं तर मी आलेच नसते**.",
    "The same machinery gives 'could have': **त्याचा मला उपयोग करता आला असता** (I could have used that). Note that **असता** is also the ordinary 'you are (as a rule)' form with तुम्ही: **तुम्ही नेहमीच चांगले असता** (You're always good); the subject and the participle before it tell you which is meant.",
    "To state a wish directly, use **इच्छा** with a possessive: **माझी हवाईला जाण्याची इच्छा आहे** (I wish to go to Hawaii), **तुझी काय इच्छा आहे?** (What do you wish?)."
   ],
   "ex": [
    [
     "मी तुझ्या जागी असतो तर मी निळा रंग मारला असता.",
     "mī tujhyā jāgī asto tar mī niḷā rang mārlā astā. — If I were you, I'd paint it blue."
    ],
    [
     "मी श्रीमंत असते तर मी प्रवास केला असता.",
     "mī śrīmant aste tar mī pravās kelā astā. — If I were rich, I'd travel."
    ],
    [
     "तसं मला माहीत असतं तर मी आलेच नसते.",
     "tasaṃ malā māhīt astaṃ tar mī ālech naste. — If I had known that, I wouldn't have come."
    ],
    [
     "टॉमला हा पिक्चर आवडला असता.",
     "ṭŏmlā hā pikchar āvaḍlā astā. — Tom would have liked this movie."
    ],
    [
     "तसं केलं असतं तरी काहीही फरक पडला नसता.",
     "tasaṃ kelaṃ astaṃ tarī kāhīhī pharak paḍlā nastā. — Doing that wouldn't have changed a thing."
    ],
    [
     "माझी हवाईला जाण्याची इच्छा आहे.",
     "mājhī havāīlā jāṇyāchī ichchhā āhe. — I wish to go to Hawaii."
    ]
   ],
   "drills": [
    [
     "Say in Marathi (a man speaking): If I were you, I'd paint it blue.",
     [
      "मी तुझ्या जागी असतो तर मी निळा रंग मारला असता."
     ]
    ],
    [
     "Say in Marathi (a woman speaking): If I were rich, I'd travel.",
     [
      "मी श्रीमंत असते तर मी प्रवास केला असता."
     ]
    ],
    [
     "Say in Marathi: Tom would have liked this movie.",
     [
      "टॉमला हा पिक्चर आवडला असता."
     ]
    ],
    [
     "Say in Marathi: Doing that wouldn't have changed a thing.",
     [
      "तसं केलं असतं तरी काहीही फरक पडला नसता."
     ]
    ],
    [
     "Say in Marathi: I could have used that.",
     [
      "त्याचा मला उपयोग करता आला असता."
     ]
    ],
    [
     "Say in Marathi: I wish to go to Hawaii.",
     [
      "माझी हवाईला जाण्याची इच्छा आहे."
     ]
    ]
   ],
   "mistake": [
    "मी श्रीमंत असतो तर मी प्रवास करेन.",
    "मी श्रीमंत असतो तर मी प्रवास केला असता.",
    "An unreal condition needs the participle + असता in the result; the plain future belongs to real conditions."
   ]
  },
  "dialogue": {
   "title": "If only",
   "lines": [
    [
     "A",
     "तुझी काय इच्छा आहे?",
     "tujhī kāy ichchhā āhe? — What do you wish?"
    ],
    [
     "B",
     "माझी हवाईला जाण्याची इच्छा आहे.",
     "mājhī havāīlā jāṇyāchī ichchhā āhe. — I wish to go to Hawaii."
    ],
    [
     "A",
     "मी श्रीमंत असतो तर मी प्रवास केला असता.",
     "mī śrīmant asto tar mī pravās kelā astā. — If I were rich, I'd travel."
    ],
    [
     "B",
     "माझ्याकडे पैसा असता तर मी सारखाच प्रवास केला असता.",
     "mājhyākaḍe paisā astā tar mī sārkhāch pravās kelā astā. — If I had money, I'd travel all the time."
    ],
    [
     "A",
     "काल रात्री मी त्या रेस्टॉरंटमध्ये गेलो असतो तर मी स्टेक खाल्ला असता.",
     "kāl rātrī mī tyā resṭŏranṭmadhye gelo asto tar mī sṭek khāllā astā. — If I had gone to that restaurant last night, I would have eaten a steak."
    ],
    [
     "B",
     "तसं केलं असतं तरी काहीही फरक पडला नसता.",
     "tasaṃ kelaṃ astaṃ tarī kāhīhī pharak paḍlā nastā. — Doing that wouldn't have changed a thing."
    ]
   ],
   "qs": [
    {
     "q": "Where does B wish to go?",
     "a": [
      "Hawaii",
      "to Hawaii"
     ]
    },
    {
     "q": "What would A have eaten at the restaurant?",
     "a": [
      "A steak",
      "steak"
     ]
    }
   ]
  },
  "text": {
   "title": "What if?",
   "kind": "Opinion",
   "paras": [
    [
     "जर क्लिओपात्राचं नाक थोडं छोटं असतं तर जगाचा इतिहास वेगळा झाला असता. मला असं वाटतं की हे खरं आहे.",
     "jar kliopātrāchaṃ nāk thoḍaṃ chhoṭaṃ astaṃ tar jagāchā itihās vegḷā jhālā astā. malā asaṃ vāṭtaṃ kī he kharaṃ āhe. — If Cleopatra's nose had been shorter, the history of the world would be different. I think that this is true."
    ],
    [
     "जर धर्म व नीतिमत्ता समानार्थी शब्द असते, तर ब्राजील जगातला सर्वात अभ्रष्ट देश असता. पण ते समानार्थी शब्द नाहीत.",
     "jar dharma va nītimattā samānārthī śabda aste, tar brājīl jagātlā sarvāt abhraṣhṭa deś astā. paṇ te samānārthī śabda nāhīt. — If religion were synonymous with morality, Brazil would be the most uncorrupted country in the world. But they are not synonyms."
    ],
    [
     "माझ्याकडे पैसा असता तर मी सारखाच प्रवास केला असता. माझी हवाईला जाण्याची इच्छा आहे.",
     "mājhyākaḍe paisā astā tar mī sārkhāch pravās kelā astā. mājhī havāīlā jāṇyāchī ichchhā āhe. — If I had money, I'd travel all the time. I wish to go to Hawaii."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, what would have been different if Cleopatra's nose had been shorter?",
     "a": [
      "The history of the world",
      "world history",
      "history"
     ]
    },
    {
     "q": "Which country is mentioned in the second paragraph?",
     "a": [
      "Brazil"
     ]
    },
    {
     "q": "Where does the writer wish to go?",
     "a": [
      "Hawaii",
      "to Hawaii"
     ]
    }
   ]
  }
 }
]);
