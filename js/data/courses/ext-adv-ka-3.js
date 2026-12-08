import { advBlock } from './_adv.js';

// Georgian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KA_3 = advBlock('ka', 36, [
 {
  "level": "C1",
  "title": "Informal and polite register under pressure: friend, stranger and official",
  "goal": "Choose between the informal შენ / ხარ / შენი forms for a friend and the polite თქვენ / ხართ / თქვენი forms for strangers and officials, and switch between them within one task.",
  "can": [
   "Say აი, შენი გასაღები. to a friend and აი, თქვენი გასაღები. to a stranger",
   "Pair შენ გაქვს and თქვენ გაქვთ, არ გიყვარს and არ გიყვართ, ცხოვრობ and ცხოვრობთ",
   "Switch between friend and stranger inside one task, with თქვენ შემდეგ. or როგორ ბრძანდებით? for the polite listener"
  ],
  "words": [
   [
    "გასაღები",
    "key",
    "n"
   ],
   [
    "აზრით",
    "in the opinion of",
    "n"
   ],
   [
    "ხდება",
    "is happening",
    "v"
   ],
   [
    "დაბალი",
    "short; low",
    "adj"
   ],
   [
    "ხარ",
    "you are (informal)",
    "v"
   ],
   [
    "გაქვთ",
    "you have (polite)",
    "v"
   ],
   [
    "გაქვს",
    "you have (informal)",
    "v"
   ],
   [
    "ბევრი",
    "many",
    "adj"
   ],
   [
    "გიყვარს",
    "you love (informal)",
    "v"
   ],
   [
    "გიყვართ",
    "you love (polite)",
    "v"
   ],
   [
    "შემდეგ",
    "after",
    "adv"
   ],
   [
    "ცხოვრობთ",
    "you live (polite)",
    "v"
   ],
   [
    "ცხოვრობ",
    "you live (informal)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal შენ and polite თქვენ across whole sentences",
   "summary": "A friend gets აი, შენი გასაღები. and შენ გაქვს ბევრი წიგნი.; a stranger or official gets აი, თქვენი გასაღები. and თქვენ გაქვთ ბევრი წიგნი.",
   "body": [
    "The course teaches **შენ** for one person you know well and **თქვენ** for a stranger or polite address, with the verb ending **-თ**. The possessive follows: **აი, შენი გასაღები.** and **აი, თქვენი გასაღები.** both mean 'Here is your key', and **შენი აზრით, ახლა რა ხდება?** against **თქვენი აზრით, ახლა რა ხდება?** both mean 'What do you think is going on by now?'.",
    "The verb changes with the pronoun: **შენ ძალიან დაბალი ხარ.** against **თქვენ ძალიან დაბალი ხართ.** (You're very short), **შენ გაქვს ბევრი წიგნი.** against **თქვენ გაქვთ ბევრი წიგნი.** (You have many books), **არ გიყვარს შენი ძაღლი?** against **არ გიყვართ თქვენი ძაღლი?** (Don't you love your dog?), and **სად ცხოვრობ შენ?** against **თქვენ აქ ცხოვრობთ?** (Do you live here?). The English glosses are the same, so the difference is register.",
    "Courtesy fixed phrases belong to the polite side: **თქვენ შემდეგ.** (After you.), **გეთაყვა ნიღაბი ატაროთ.** (Please wear a mask.) and the most respectful **როგორ ბრძანდებით?** (How are you?).",
    "A harder task changes the listener inside one turn: hand your friend the key with **შენი**, then turn to an official and use **თქვენ ... -თ**. Do not mix: once you choose თქვენ, keep the -თ forms for the rest of the conversation."
   ],
   "ex": [
    [
     "აი, შენი გასაღები.",
     "Here is your key. (informal შენი)"
    ],
    [
     "აი, თქვენი გასაღები.",
     "Here is your key. (polite თქვენი)"
    ],
    [
     "შენ ძალიან დაბალი ხარ.",
     "You're very short. (informal ხარ)"
    ],
    [
     "თქვენ ძალიან დაბალი ხართ.",
     "You're very short. (polite ხართ)"
    ],
    [
     "შენ გაქვს ბევრი წიგნი.",
     "You have many books. (informal გაქვს)"
    ],
    [
     "თქვენ გაქვთ ბევრი წიგნი.",
     "You have many books. (polite გაქვთ)"
    ]
   ],
   "drills": [
    [
     "Say to a friend: Here is your key.",
     [
      "აი, შენი გასაღები."
     ]
    ],
    [
     "Say to a stranger: Here is your key.",
     [
      "აი, თქვენი გასაღები."
     ]
    ],
    [
     "Say to a friend: You're very short.",
     [
      "შენ ძალიან დაბალი ხარ."
     ]
    ],
    [
     "Say to a stranger: You have many books.",
     [
      "თქვენ გაქვთ ბევრი წიგნი."
     ]
    ],
    [
     "Say to a friend: Don't you love your dog?",
     [
      "არ გიყვარს შენი ძაღლი?"
     ]
    ],
    [
     "Say politely: After you.",
     [
      "თქვენ შემდეგ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and an official",
   "lines": [
    [
     "A",
     "კარგი. სად ცხოვრობ შენ?",
     "Ok. Where do you live? (informal ცხოვრობ)"
    ],
    [
     "B",
     "აი, შენი გასაღები.",
     "Here is your key. (informal შენი)"
    ],
    [
     "A",
     "თქვენ აქ ცხოვრობთ?",
     "Do you live here? (polite ცხოვრობთ)"
    ],
    [
     "B",
     "აი, თქვენი გასაღები.",
     "Here is your key. (polite თქვენი)"
    ],
    [
     "A",
     "არ გიყვართ თქვენი ძაღლი?",
     "Don't you love your dog? (polite გიყვართ)"
    ],
    [
     "B",
     "თქვენ შემდეგ.",
     "After you. (polite)"
    ]
   ],
   "qs": [
    {
     "q": "Which line is a polite question about living here?",
     "a": [
      "თქვენ აქ ცხოვრობთ",
      "Do you live here"
     ]
    },
    {
     "q": "Which line is the polite way of saying 'After you'?",
     "a": [
      "თქვენ შემდეგ",
      "After you"
     ]
    }
   ]
  },
  "text": {
   "title": "შენ and თქვენ",
   "kind": "Article",
   "paras": [
    [
     "აი, შენი გასაღები. აი, თქვენი გასაღები.",
     "Here is your key. (informal შენი) Here is your key. (polite თქვენი)"
    ],
    [
     "შენ გაქვს ბევრი წიგნი. თქვენ გაქვთ ბევრი წიგნი.",
     "You have many books. (informal გაქვს) You have many books. (polite გაქვთ)"
    ],
    [
     "არ გიყვარს შენი ძაღლი? არ გიყვართ თქვენი ძაღლი?",
     "Don't you love your dog? (informal გიყვარს) Don't you love your dog? (polite გიყვართ)"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph contrasts the informal and polite 'Here is your key'?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph contrasts informal and polite 'Don't you love your dog?'?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a scene of 120–150 words with two parts. First speak to a friend: hand him his key and say he has many books. Then speak to an official: hand him his key, say after you, and ask politely how he is. Keep informal and polite forms apart.",
   "sub": "A good answer uses შენი and გაქვს for the friend, and თქვენი, შემდეგ and ბრძანდებით for the official.",
   "use": [
    "გასაღები",
    "შემდეგ"
   ],
   "model": [
    "მეგობართან: გამარჯობა, ტომ! როგორ ხარ? აი, შენი გასაღები. გუშინ ჩემთან, მაგიდაზე დაგრჩა. რა ლამაზი ოთახი გაქვს! შენ ბევრი წიგნი გაქვს. ყველა წაკითხული გაქვს? ეს რომანი მეც ძალიან მიყვარს. თუ ახლა არ გჭირდება, მათხოვე ერთი კვირით, კარგი? შაბათს აუცილებლად დაგიბრუნებ. ახლა უნდა წავიდე, რადგან სამსახურში ვჩქარობ. საღამოს დამირეკე და ჩემთან მოდი, ყავა დავლიოთ. აბა, კარგად იყავი! მინისტრთან: გამარჯობათ, ბატონო გიორგი! როგორ ბრძანდებით? მაპატიეთ, რომ გაწუხებთ. აი, თქვენი გასაღები. გუშინ, შეხვედრის შემდეგ, დარბაზში დაგრჩათ. თქვენი ოთახი მეორე სართულზე არის, მარჯვნივ. კარი უკვე ღიაა. გთხოვთ, შებრძანდით, მე თქვენ შემდეგ. დოკუმენტები თქვენს მაგიდაზე დევს. როცა დრო გექნებათ, გთხოვთ, ნახოთ. დღეს შეხვედრა თორმეტ საათზე დაიწყება და ყველა სტუმარი უკვე ქალაქშია. მე მთელი დღე აქ, პირველ სართულზე ვიქნები. თუ რამე დაგჭირდებათ, დამირეკეთ. კარგ დღეს გისურვებთ! ნახვამდის!",
    "The model keeps შენ forms (შენი, გაქვს, დამირეკე) for the friend and თქვენ forms (თქვენი, ბრძანდებით, დამირეკეთ) for the official."
   ]
  },
  "situations": [
   {
    "prompt": "You hand a close friend his key.",
    "criteria": [
     "Uses შენი",
     "Does not use თქვენი"
    ],
    "model": [
     "აი, შენი გასაღები.",
     "Here is your key. (informal შენი)"
    ],
    "evidence": [
     "აი, შენი გასაღები.",
     "Here is your key. (informal შენი)"
    ]
   },
   {
    "prompt": "You hand an official her key.",
    "criteria": [
     "Uses თქვენი",
     "Does not use შენი"
    ],
    "model": [
     "აი, თქვენი გასაღები.",
     "Here is your key. (polite თქვენი)"
    ],
    "evidence": [
     "აი, თქვენი გასაღები.",
     "Here is your key. (polite თქვენი)"
    ]
   },
   {
    "prompt": "You tell a stranger politely that she has many books.",
    "criteria": [
     "Uses თქვენ",
     "Uses the polite verb გაქვთ"
    ],
    "model": [
     "თქვენ გაქვთ ბევრი წიგნი.",
     "You have many books. (polite გაქვთ)"
    ],
    "evidence": [
     "თქვენ გაქვთ ბევრი წიგნი.",
     "You have many books. (polite გაქვთ)"
    ]
   },
   {
    "prompt": "You ask a friend where he lives, then ask an official whether she lives here, within one scene.",
    "criteria": [
     "Uses ცხოვრობ for the friend",
     "Uses ცხოვრობთ for the official",
     "Switches register inside one task"
    ],
    "model": [
     "კარგი. სად ცხოვრობ შენ? თქვენ აქ ცხოვრობთ?",
     "Ok. Where do you live? (informal ცხოვრობ) Do you live here? (polite ცხოვრობთ)"
    ],
    "evidence": [
     "კარგი. სად ცხოვრობ შენ? თქვენ აქ ცხოვრობთ?",
     "Ok. Where do you live? (informal ცხოვრობ) Do you live here? (polite ცხოვრობთ)"
    ]
   }
  ]
 }
]);
