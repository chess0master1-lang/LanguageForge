import { advBlock } from './_adv.js';

// Urdu B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UR_3 = advBlock('ur', 39, [
 {
  "level": "C1",
  "title": "Polite register: آپ with polite verbs and تم with familiar verbs in longer sentences",
  "goal": "Keep آپ with ہیں and کیجیے forms, or تم with ہو and the familiar command, consistent in longer questions and requests.",
  "can": [
   "Ask کیا تم ٹھیک ہو؟ to a friend and کیا آپ معمار ہیں؟ to a respected person",
   "Choose برائے مہربانی … فرمائیے / دیجیئے for آپ and … بتادو for تم",
   "Switch register inside one task"
  ],
  "words": [
   [
    "ڈرتے",
    "fear, are afraid",
    "v",
    "ḍarte"
   ],
   [
    "تفصیل",
    "detail",
    "n",
    "tafsīl"
   ],
   [
    "اختلاف",
    "disagreement",
    "n",
    "ixtilāf"
   ],
   [
    "معمار",
    "architect",
    "n",
    "mimār"
   ],
   [
    "گاڑی",
    "car",
    "n",
    "gāṛī"
   ],
   [
    "دیجیئے",
    "please give, please do (polite)",
    "v",
    "dījiye"
   ],
   [
    "سن",
    "hear, listen",
    "v",
    "sin"
   ],
   [
    "کمرے",
    "room (oblique)",
    "n",
    "kamre"
   ],
   [
    "کوشش",
    "effort, attempt",
    "n",
    "kośiś"
   ]
  ],
  "grammar": {
   "title": "آپ and تم through the verb, the question and the command",
   "summary": "A friend hears کیا تم ٹھیک ہو؟; a respected person hears کیا آپ معمار ہیں؟ (Are you all right? / Are you an architect?).",
   "body": [
    "The course already teaches آپ (respectful) and تم (familiar), the polite commands کیجیے and فرمائیے, and the familiar command بتادو. Here the register runs through longer sentences. With تم the verb ends in ہو: **کیا تم ٹھیک ہو؟** and **تم ہمیشہ دیر سے کیوں آتے ہو؟**. With آپ it ends in ہیں: **کیا آپ معمار ہیں؟** and **آپ ہمیشہ مجھ سے اختلاف کرتے ہیں۔**.",
    "The possessive follows the pronoun: **تمہاری کونسی گاڑی ہے؟** to a friend, **وہ آپ کے کمرے میں کیا کر رہا تھا؟** to someone you respect. Questions such as **آپ کس سے ڈرتے ہیں؟** and **تم کس کے ساتھ جا رہے ہو؟** show the verb split.",
    "A respectful request uses برائے مہربانی with a polite command: **برائے مہربانی ان کی واپسی تک انتظار فرمائیے** and **برائے مہربانی پھولوں کو پانی دیجیئے**. To a familiar person the command is bare: **تم مجھے بتائو** and **برائے مہربانی سب کو بتادو کہ میں شرمندہ ہوں**.",
    "An apology to a stranger uses the polite form: **معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا**. In a task with two people, keep each person's forms apart."
   ],
   "ex": [
    [
     "کیا تم ٹھیک ہو؟",
     "kyā tum ṭhīk ho? — Are you all right?"
    ],
    [
     "تم ہمیشہ دیر سے کیوں آتے ہو؟",
     "tum hamesha der se kyõ ātē ho? — Why is it that you're always late?"
    ],
    [
     "کیا آپ معمار ہیں؟",
     "kyā āp mimār haĩ? — Are you an architect?"
    ],
    [
     "آپ ہمیشہ مجھ سے اختلاف کرتے ہیں۔",
     "āp hamesha mujh se ikhtilāf karte haĩ. — You always disagree with me."
    ],
    [
     "برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔",
     "barāe mehrbānī un kī vāpsī tak intizār farmāiye. — Please wait till he comes back."
    ],
    [
     "تم مجھے بتائو۔",
     "tum mujhe batāo. — You must tell me."
    ]
   ],
   "drills": [
    [
     "Say in Urdu (to a friend): Are you all right?",
     [
      "کیا تم ٹھیک ہو؟"
     ]
    ],
    [
     "Say in Urdu (to a respected person): Are you an architect?",
     [
      "کیا آپ معمار ہیں؟"
     ]
    ],
    [
     "Say in Urdu (to a friend): Who are you going with?",
     [
      "تم کس کے ساتھ جا رہے ہو؟"
     ]
    ],
    [
     "Say in Urdu (to a respected person): Who do you fear?",
     [
      "آپ کس سے ڈرتے ہیں؟"
     ]
    ],
    [
     "Say in Urdu (to a friend): You must tell me.",
     [
      "تم مجھے بتائو۔"
     ]
    ],
    [
     "Say in Urdu (politely): Please wait till he comes back.",
     [
      "برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and an elder",
   "lines": [
    [
     "A",
     "کیا تم ٹھیک ہو؟",
     "kyā tum ṭhīk ho? — Are you all right?"
    ],
    [
     "B",
     "تم کس کے ساتھ جا رہے ہو؟",
     "tum kis ke sāth jā rahe ho? — Who are you going with?"
    ],
    [
     "A",
     "آپ ذرا تفصیل میں جا سکتی ہیں؟",
     "āp zarā tafṣīl mẽ jā saktī haĩ? — Could you please elaborate?"
    ],
    [
     "B",
     "معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا۔",
     "māf kījiyegā magar maĩ abhī javāb nahī̃ de saktā. — I'm sorry, but I can't answer right away."
    ],
    [
     "A",
     "برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔",
     "barāe mehrbānī un kī vāpsī tak intizār farmāiye. — Please wait till he comes back."
    ],
    [
     "B",
     "برائے مہربانی سب کو بتادو کہ میں شرمندہ ہوں۔",
     "barāe mehrbānī sab ko batā do ke maĩ sharminda hū̃. — Please tell everyone I'm sorry."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use in the first line?",
     "a": [
      "تم (familiar)",
      "tum"
     ]
    },
    {
     "q": "What does A ask politely in the third line?",
     "a": [
      "To elaborate",
      "tafṣīl"
     ]
    }
   ]
  },
  "text": {
   "title": "تم and آپ",
   "kind": "Letter",
   "paras": [
    [
     "کیا تم ٹھیک ہو؟ تم ہمیشہ دیر سے کیوں آتے ہو؟",
     "kyā tum ṭhīk ho? tum hamesha der se kyõ ātē ho? — Are you all right? Why is it that you're always late?"
    ],
    [
     "کیا آپ معمار ہیں؟ آپ ہمیشہ مجھ سے اختلاف کرتے ہیں۔",
     "kyā āp mimār haĩ? āp hamesha mujh se ikhtilāf karte haĩ. — Are you an architect? You always disagree with me."
    ],
    [
     "برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔ برائے مہربانی پھولوں کو پانی دیجیئے۔",
     "barāe mehrbānī un kī vāpsī tak intizār farmāiye. barāe mehrbānī phūlõ ko pānī dījiye. — Please wait till he comes back. Please water the flowers."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses آپ?",
     "a": [
      "The second",
      "g and h"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short parts (120–150 words in all): ask a friend whether they are all right and who they are going with (تم), then ask a respected person whether they could elaborate and ask them politely to wait (آپ).",
   "sub": "Friend part uses تم and ہو; respected-person part uses آپ, ہیں and a polite command; no mixing.",
   "use": [
    "تفصیل"
   ],
   "model": [
    "1) سارہ، کیا تم ٹھیک ہو؟ کل تم کلاس میں نہیں آئیں اور تمہارا فون بھی بند تھا، اس لیے میں پریشان ہو گئی۔ میں نے سنا ہے کہ تم جمعہ کو لاہور جا رہی ہو۔ تم کس کے ساتھ جا رہی ہو؟ اگر تم اکیلی ہو تو مجھے بتاؤ، میں بھی تمہارے ساتھ چلوں گی۔ اپنا خیال رکھو اور مجھے فون کرو۔\n2) السلام علیکم، پروفیسر صاحبہ۔ آپ نے کل نئے منصوبے کے بارے میں بتایا تھا، لیکن ایک بات میری سمجھ میں نہیں آئی۔ کیا آپ ذرا تفصیل میں جا سکتی ہیں؟ میں جاننا چاہتی ہوں کہ ہمیں کام کب شروع کرنا ہے۔ ڈائریکٹر صاحب بھی آپ سے ملنا چاہتے ہیں، مگر وہ ابھی باہر گئے ہیں۔ برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔ آپ یہاں بیٹھیے، میں آپ کے لیے چائے لاتی ہوں۔",
    "1) Sara, are you all right? You did not come to class yesterday and your phone was off too, so I got worried. I have heard that you are going to Lahore on Friday. Who are you going with? If you are alone, tell me and I will go with you. Take care of yourself and call me. 2) Assalamu alaikum, Professor. Yesterday you told us about the new project, but there is one thing I did not understand. Could you elaborate a little? I would like to know when we have to start the work. The director also wants to meet you, but he has just gone out. Please wait till he comes back. Please sit here; I will bring you some tea. (The friend gets تم with ہو, بتاؤ, رکھو; the professor gets آپ with ہیں, فرمائیے, بیٹھیے.)"
   ]
  },
  "situations": [
   {
    "prompt": "You ask a respected person whether they are an architect.",
    "criteria": [
     "Uses آپ, not تم",
     "Uses ہیں, not ہو"
    ],
    "model": [
     "کیا آپ معمار ہیں؟",
     "kyā āp mimār haĩ? — Are you an architect?"
    ],
    "evidence": [
     "کیا آپ معمار ہیں؟",
     "kyā āp mimār haĩ? — Are you an architect?"
    ]
   },
   {
    "prompt": "You ask your close friend whether they are all right.",
    "criteria": [
     "Uses تم, not آپ",
     "Uses ہو, not ہیں"
    ],
    "model": [
     "کیا تم ٹھیک ہو؟",
     "kyā tum ṭhīk ho? — Are you all right?"
    ],
    "evidence": [
     "کیا تم ٹھیک ہو؟",
     "kyā tum ṭhīk ho? — Are you all right?"
    ]
   },
   {
    "prompt": "You politely ask an elder to elaborate.",
    "criteria": [
     "Uses آپ and سکتی ہیں",
     "Does not use تم"
    ],
    "model": [
     "آپ ذرا تفصیل میں جا سکتی ہیں؟",
     "āp zarā tafṣīl mẽ jā saktī haĩ? — Could you please elaborate?"
    ],
    "evidence": [
     "آپ ذرا تفصیل میں جا سکتی ہیں؟",
     "āp zarā tafṣīl mẽ jā saktī haĩ? — Could you please elaborate?"
    ]
   },
   {
    "prompt": "A stranger asks you a question you cannot answer yet. Apologise to them politely.",
    "criteria": [
     "Uses معاف کیجیئے گا",
     "Does not use a familiar command"
    ],
    "model": [
     "معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا۔",
     "māf kījiyegā magar maĩ abhī javāb nahī̃ de saktā. — I'm sorry, but I can't answer right away."
    ],
    "evidence": [
     "معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا۔",
     "māf kījiyegā magar maĩ abhī javāb nahī̃ de saktā. — I'm sorry, but I can't answer right away."
    ]
   },
   {
    "prompt": "In one task: ask your friend whether they are all right, then ask a respected person whether they are an architect.",
    "criteria": [
     "Friend part uses تم … ہو",
     "Other part uses آپ … ہیں",
     "Does not mix the two registers"
    ],
    "model": [
     "کیا تم ٹھیک ہو؟ کیا آپ معمار ہیں؟",
     "kyā tum ṭhīk ho? kyā āp mimār haĩ? — Are you all right? Are you an architect?"
    ],
    "evidence": [
     "کیا آپ معمار ہیں؟",
     "kyā āp mimār haĩ? — Are you an architect?"
    ]
   }
  ]
 }
]);
