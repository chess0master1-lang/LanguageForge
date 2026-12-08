import { advBlock } from './_adv.js';

// Georgian B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KA_4 = advBlock('ka', 37, [
 {
  "level": "A1",
  "title": "პურს ვჭამ: food and drink",
  "goal": "You can say what you and other people eat and drink.",
  "can": [
   "I can say what I eat and drink: პურს ვჭამ, რძეს ვსვამ.",
   "I can say what someone else eats and drinks: ძაღლი ვაშლს ჭამს, გოგო ჩაის სვამს."
  ],
  "words": [
   [
    "ვჭამ",
    "I eat",
    "v",
    "vch'am"
   ],
   [
    "ვსვამ",
    "I drink",
    "v",
    "vsvam"
   ],
   [
    "ხორცი",
    "meat",
    "n",
    "xorci"
   ],
   [
    "რძე",
    "milk",
    "n",
    "rʒe"
   ],
   [
    "ყველი",
    "cheese",
    "n",
    "q̇veli"
   ],
   [
    "ვაშლი",
    "apple",
    "n",
    "vašli"
   ],
   [
    "ბრინჯი",
    "rice",
    "n",
    "brinǯi"
   ],
   [
    "ხილი",
    "fruit",
    "n",
    "xili"
   ],
   [
    "დესერტი",
    "dessert",
    "n",
    "deserṭi"
   ],
   [
    "საუზმე",
    "breakfast",
    "n",
    "sauzme"
   ],
   [
    "ოჯახი",
    "family",
    "n",
    "oǯaxi"
   ],
   [
    "გოგო",
    "girl",
    "n",
    "gogo"
   ]
  ],
  "grammar": {
   "title": "Eating and drinking: the object in -ს",
   "summary": "What you eat or drink takes -ს: პურს ვჭამ, “I eat bread”.",
   "body": [
    "In the present tense, the thing you eat or drink takes the ending **-ს**. A word that ends in -ი in the dictionary usually drops that -ი first: პური becomes **პურს**, ხორცი becomes **ხორცს**. So “I eat bread” is **პურს ვჭამ**.",
    "A word that ends in another vowel keeps it and just adds -ს: რძე becomes **რძეს** (**რძეს ვსვამ**, “I drink milk”), ყავა becomes **ყავას**. In ჩაი the -ი belongs to the word itself, so it stays: **გოგო ჩაის სვამს**, “the girl is drinking tea”.",
    "The verb shows who is eating or drinking. **ვ-** at the front means “I”: **ვჭამ**, **ვსვამ**. “You” (one friend) has nothing in front: **წყალს სვამ?** “He” or “she” has **-ს** at the end: **ძაღლი ვაშლს ჭამს**, “the dog is eating an apple”.",
    "To say “not”, put **არ** right before the verb: **თომი დესერტს არ ჭამს**, “Tom doesn’t eat dessert”. The food can also come after the verb, as in **მე ვჭამ ბრინჯს**, “I eat rice”; the -ს stays."
   ],
   "ex": [
    [
     "პურს ვჭამ.",
     "P'urs vch'am. — I eat bread."
    ],
    [
     "რძეს ვსვამ.",
     "Rdzes vsvam. — I am drinking milk."
    ],
    [
     "გოგო ჩაის სვამს.",
     "Gogo chais svams. — The girl is drinking tea."
    ],
    [
     "ძაღლი ვაშლს ჭამს.",
     "Dzaghli vashls ch'ams. — The dog is eating an apple."
    ],
    [
     "მე ვჭამ ბრინჯს.",
     "Me vch'am brinjs. — I eat rice."
    ],
    [
     "თომი დესერტს არ ჭამს.",
     "Tomi desert's ar ch'ams. — Tom doesn't eat dessert."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: I eat bread.",
     [
      "პურს ვჭამ.",
      "მე პურს ვჭამ.",
      "ვჭამ პურს.",
      "მე ვჭამ პურს."
     ]
    ],
    [
     "Say in Georgian: I drink milk.",
     [
      "რძეს ვსვამ.",
      "მე რძეს ვსვამ.",
      "ვსვამ რძეს.",
      "მე ვსვამ რძეს."
     ]
    ],
    [
     "Ask a friend: Do you drink water?",
     [
      "წყალს სვამ?",
      "შენ წყალს სვამ?",
      "სვამ წყალს?"
     ]
    ],
    [
     "Say in Georgian: The dog is eating an apple.",
     [
      "ძაღლი ვაშლს ჭამს.",
      "ძაღლი ჭამს ვაშლს."
     ]
    ],
    [
     "Say in Georgian: The girl is drinking tea.",
     [
      "გოგო ჩაის სვამს.",
      "გოგო სვამს ჩაის."
     ]
    ],
    [
     "Say in Georgian: I eat cheese.",
     [
      "ყველს ვჭამ.",
      "მე ყველს ვჭამ.",
      "ვჭამ ყველს.",
      "მე ვჭამ ყველს."
     ]
    ]
   ],
   "mistake": [
    "პური ვჭამ.",
    "პურს ვჭამ.",
    "In the present tense the thing you eat takes -ს."
   ]
  },
  "dialogue": {
   "title": "საუზმე",
   "lines": [
    [
     "A",
     "დილა მშვიდობისა! საუზმე გინდა?",
     "Dila mshvidobisa! Sauzme ginda? — Good morning! Do you want breakfast?"
    ],
    [
     "B",
     "არა, მადლობა. პურს ვჭამ.",
     "Ara, madloba. P'urs vch'am. — No, thank you. I am eating bread."
    ],
    [
     "A",
     "ყველი გინდა?",
     "Q'veli ginda? — Do you want cheese?"
    ],
    [
     "B",
     "კი! ყველი მიყვარს.",
     "K'i! Q'veli miq'vars. — Yes! I love cheese."
    ],
    [
     "A",
     "წყალს სვამ?",
     "Ts'q'als svam? — Are you drinking water?"
    ],
    [
     "B",
     "არა, რძეს ვსვამ.",
     "Ara, rdzes vsvam. — No, I am drinking milk."
    ],
    [
     "A",
     "ჩაი გინდა?",
     "Chai ginda? — Do you want tea?"
    ],
    [
     "B",
     "არა, მადლობა.",
     "Ara, madloba. — No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is B eating?",
     "a": [
      "bread",
      "B is eating bread"
     ]
    },
    {
     "q": "What is B drinking?",
     "a": [
      "milk",
      "B is drinking milk"
     ]
    }
   ]
  },
  "text": {
   "title": "ჩემი ოჯახი ჭამს",
   "kind": "Story",
   "paras": [
    [
     "ძალიან პატარა ოჯახი მყავს. ჩემი სახლი აქ არის.",
     "Dzalian p'at'ara ojakhi mq'avs. Chemi sakhli ak aris. — I have a very small family. My house is here."
    ],
    [
     "დილით მე პურს ვჭამ და რძეს ვსვამ. დედაჩემი ჩაის სვამს. მამაჩემი ყავას სვამს.",
     "Dilit me p'urs vch'am da rdzes vsvam. Dedachemi chais svams. Mamachemi q'avas svams. — In the morning I eat bread and drink milk. My mother drinks tea. My father drinks coffee."
    ],
    [
     "ჩემი ძმა ხილს ჭამს. ის ბრინჯს არ ჭამს. ჩემი ძაღლი ვაშლს ჭამს!",
     "Chemi dzma khils ch'ams. Is brinjs ar ch'ams. Chemi dzaghli vashls ch'ams! — My brother eats fruit. He does not eat rice. My dog eats an apple!"
    ]
   ],
   "qs": [
    {
     "q": "What does the mother drink?",
     "a": [
      "tea"
     ]
    },
    {
     "q": "What does the brother not eat?",
     "a": [
      "rice"
     ]
    },
    {
     "q": "Who eats an apple?",
     "a": [
      "the dog",
      "my dog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you eat and drink in the morning, what you do not eat, and what one person in your family drinks.",
   "sub": "The food or drink takes -ს; “I” verbs begin with ვ-; one sentence has არ.",
   "use": [
    "ვჭამ",
    "ვსვამ"
   ],
   "model": [
    "დილით პურს ვჭამ. ყველს ვჭამ. რძეს ვსვამ. ხორცს არ ვჭამ. დედაჩემი ჩაის სვამს. ჩემი ძმა ყავას სვამს.",
    "Six short sentences: every food and drink has -ს, and the verb changes from ვსვამ (I) to სვამს (he or she)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "დაგიწერე, მომეცი: phone, messages and presents",
  "goal": "You can say who gives, tells, sends or brings something to “me” or “you”.",
  "can": [
   "I can say what someone did for me: ყავა მომიტანა, მამამ მიყიდა მე წიგნი.",
   "I can say what I did or will do for you: წერილი დაგიწერე, სიმართლეს გეტყვი."
  ],
  "words": [
   [
    "ტელეფონი",
    "telephone",
    "n",
    "ṭeleponi"
   ],
   [
    "შეტყობინება",
    "message",
    "n",
    "šeṭq̇obineba"
   ],
   [
    "გამოგიგზავნე",
    "I sent (it) to you",
    "v",
    "gamogigzavne"
   ],
   [
    "საჩუქარი",
    "present, gift",
    "n",
    "sačukari"
   ],
   [
    "მომეცი",
    "give me (to a friend)",
    "v",
    "mometsi"
   ],
   [
    "მოგცემ",
    "I will give you",
    "v",
    "mogtsem"
   ],
   [
    "მითხარი",
    "tell me (to a friend)",
    "v",
    "mitkhari"
   ],
   [
    "სიმართლე",
    "truth",
    "n",
    "simartle"
   ],
   [
    "გეტყვი",
    "I will tell you",
    "v",
    "get'q'vi"
   ],
   [
    "მომიტანა",
    "brought me",
    "v",
    "momit'ana"
   ],
   [
    "დაგიწერე",
    "I wrote to you",
    "v",
    "dagits'ere"
   ],
   [
    "მიყიდა",
    "bought (for) me",
    "v",
    "miq'ida"
   ],
   [
    "დამეხმარე",
    "help me (to a friend)",
    "v",
    "damekhmare"
   ]
  ],
  "grammar": {
   "title": "“Me” and “you” inside the verb: მ- and გ-",
   "summary": "A Georgian verb can say “to me” with მ- and “to you” with გ-: ყავა მომიტანა, “he brought me coffee”.",
   "body": [
    "The letter **მ** in the verb means “me” or “to me”. If the verb has a preverb such as მო- or და-, the letter comes after it: მო-**მ**-იტანა. So **ყავა მომიტანა** is “he brought me coffee”, and **დამეხმარე!** is “help me!”.",
    "The letter **გ** in the same place means “you” or “to you”: და-**გ**-იწერე. **წერილი დაგიწერე** is “I wrote you a letter”. The გ- takes the place of the ვ- of “I”: დავწერე is “I wrote”, but დაგიწერე is “I wrote to you”.",
    "A verb without a preverb starts with the letter: **მ**-იყიდა, **გ**-ეტყვი. Compare **მამამ მიყიდა მე წიგნი**, “my father bought me a book”, and **სიმართლეს გეტყვი**, “I will tell you the truth”. Because the verb already says “me”, the word მე can be left out.",
    "Learn these verbs in pairs. **მომეცი** is “give me” and **მოგცემ** is “I will give you”: **მე მოგცემ საჩუქარს**. **მითხარი!** is “tell me!” and **გეტყვი** is “I will tell you”."
   ],
   "ex": [
    [
     "ყავა მომიტანა.",
     "Q'ava momit'ana. — He brought me coffee."
    ],
    [
     "წერილი დაგიწერე.",
     "Ts'erili dagits'ere. — I wrote you a letter."
    ],
    [
     "შეტყობინება გამოგიგზავნე.",
     "Shet'q'obineba gamogigzavne. — I sent you a message."
    ],
    [
     "სიმართლეს გეტყვი.",
     "Simartles get'q'vi. — I will tell you the truth."
    ],
    [
     "მე მოგცემ საჩუქარს.",
     "Me mogtsem sachukars. — I will give you a present."
    ],
    [
     "მამამ მიყიდა მე წიგნი.",
     "Mamam miq'ida me ts'igni. — My father bought me a book."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: He brought me coffee.",
     [
      "ყავა მომიტანა.",
      "მან ყავა მომიტანა."
     ]
    ],
    [
     "Say in Georgian: I wrote you a letter.",
     [
      "წერილი დაგიწერე.",
      "მე წერილი დაგიწერე."
     ]
    ],
    [
     "Say in Georgian: I will tell you the truth.",
     [
      "სიმართლეს გეტყვი.",
      "მე სიმართლეს გეტყვი."
     ]
    ],
    [
     "Say in Georgian: I will give you a present.",
     [
      "მე მოგცემ საჩუქარს.",
      "მოგცემ საჩუქარს.",
      "საჩუქარს მოგცემ.",
      "მე საჩუქარს მოგცემ."
     ]
    ],
    [
     "Say to a friend: Help me!",
     [
      "დამეხმარე!"
     ]
    ],
    [
     "Say to a friend: Tell me!",
     [
      "მითხარი!"
     ]
    ]
   ],
   "mistake": [
    "წერილი დავგიწერე.",
    "წერილი დაგიწერე.",
    "When the verb has გ- for “you”, the ვ- of “I” disappears."
   ]
  },
  "dialogue": {
   "title": "შეტყობინება",
   "lines": [
    [
     "A",
     "გამარჯობა, ნინო! შეტყობინება გამოგიგზავნე.",
     "Gamarjoba, nino! Shet'q'obineba gamogigzavne. — Hello, Nino! I sent you a message."
    ],
    [
     "B",
     "ბოდიში, არ მინახავს. მითხარი!",
     "Bodishi, ar minakhavs. Mitkhari! — Sorry, I haven't seen it. Tell me!"
    ],
    [
     "A",
     "ხვალ წვეულება მაქვს. შეგიძლია მოხვიდე?",
     "Khval ts'veuleba makvs. Shegidzlia mokhvide? — I have a party tomorrow. Can you come?"
    ],
    [
     "B",
     "კი! მე მოგცემ საჩუქარს.",
     "K'i! Me mogtsem sachukars. — Yes! I will give you a present."
    ],
    [
     "A",
     "რა არის? მითხარი!",
     "Ra aris? Mitkhari! — What is it? Tell me!"
    ],
    [
     "B",
     "არა, ხვალ გეტყვი.",
     "Ara, khval get'q'vi. — No, I will tell you tomorrow."
    ],
    [
     "A",
     "კარგი. დამირეკე ექვს საათზე.",
     "K'argi. Damirek'e ekvs saatze. — All right. Call me at six o'clock."
    ],
    [
     "B",
     "კარგი. ხვალამდე!",
     "K'argi. Khvalamde! — All right. See you tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "What is happening tomorrow?",
     "a": [
      "a party",
      "there is a party"
     ]
    },
    {
     "q": "What will Nino give A?",
     "a": [
      "a present",
      "a gift"
     ]
    },
    {
     "q": "When should Nino call?",
     "a": [
      "at six",
      "at six o'clock"
     ]
    }
   ]
  },
  "text": {
   "title": "წერილი მეგობარს",
   "kind": "Letter",
   "paras": [
    [
     "გამარჯობა, ნინო! წერილი დაგიწერე, რადგან არ მინდა ამაზე ტელეფონით საუბარი.",
     "Gamarjoba, nino! Ts'erili dagits'ere, radgan ar minda amaze t'eleponit saubari. — Hello, Nino! I have written you a letter because I don't want to talk about this over the phone."
    ],
    [
     "გუშინ მამამ საჩუქარი მომცა. მან ახალი ტელეფონი მიყიდა! ძალიან მომწონს.",
     "Gushin mamam sachukari momtsa. Man akhali t'eleponi miq'ida! Dzalian momts'ons. — Yesterday my father gave me a present. He bought me a new phone! I really like it."
    ],
    [
     "ხვალ თავისუფალი ვარ. დამირეკე და ყველაფერს გეტყვი.",
     "Khval tavisupali var. Damirek'e da q'velapers get'q'vi. — I am free tomorrow. Call me and I will tell you everything."
    ]
   ],
   "qs": [
    {
     "q": "What did the father buy?",
     "a": [
      "a new phone",
      "a phone"
     ]
    },
    {
     "q": "When is the writer free?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 6–8 sentences to a friend: say that you sent a message, tell them about a present someone gave you, invite them, and ask them to call you.",
   "sub": "Uses მ- for “me” and გ- for “you” in at least four verbs, and an invitation with შეგიძლია მოხვიდე?",
   "use": [
    "გამოგიგზავნე",
    "მიყიდა",
    "მოგცემ"
   ],
   "model": [
    "გამარჯობა, ნინო! გუშინ შეტყობინება გამოგიგზავნე. მამამ ახალი ტელეფონი მიყიდა. ძალიან მომწონს! ხვალ წვეულება მაქვს. შეგიძლია მოხვიდე? პატარა საჩუქარს მოგცემ. დამირეკე დღეს!",
    "Short clear sentences in which the verb itself says who receives: გამოგიგზავნე and მოგცემ (to you), მიყიდა and დამირეკე (me)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "სასტუმროში: informal and polite requests",
  "goal": "You can ask a friend or a hotel receptionist for the same thing in the right register.",
  "can": [
   "I can ask a friend informally and a stranger politely: ცოტა ნელა ილაპარაკე and ცოტა ნელა ილაპარაკეთ.",
   "I can match “please” to the request: გთხოვ მომეცი, გთხოვთ მომეცით.",
   "I can ask for the bill or a receipt: ანგარიში, თუ შეიძლება. ქვითარს მომცემთ?"
  ],
  "words": [
   [
    "სასტუმრო",
    "hotel",
    "n",
    "sasṭumro"
   ],
   [
    "ანგარიში",
    "bill",
    "n",
    "angariši"
   ],
   [
    "ქვითარი",
    "receipt",
    "n",
    "kvitari"
   ],
   [
    "პასპორტი",
    "passport",
    "n",
    "ṗasṗorṭi"
   ],
   [
    "მომცემთ",
    "you will give me; will you give me? (polite)",
    "v",
    "momtsemt"
   ],
   [
    "ნამცხვარი",
    "cake, cookie",
    "n",
    "namcxvari"
   ],
   [
    "მომეცით",
    "give me (polite or plural)",
    "v",
    "mometsit"
   ],
   [
    "მაჩვენეთ",
    "show me (polite or plural)",
    "v",
    "machvenet"
   ],
   [
    "ილაპარაკე",
    "speak (to a friend)",
    "v",
    "ilap'arak'e"
   ],
   [
    "ილაპარაკეთ",
    "speak (polite or plural)",
    "v",
    "ilap'arak'et"
   ],
   [
    "გმადლობთ",
    "thank you (polite)",
    "phrase",
    "gmadlobt"
   ],
   [
    "ბოდიში",
    "sorry, excuse me",
    "phrase",
    "bodiši"
   ],
   [
    "ნელა",
    "slowly",
    "adv",
    "nela"
   ]
  ],
  "grammar": {
   "title": "Polite requests with -თ: მომეცი and მომეცით",
   "summary": "Add -თ to a request to make it polite: ცოტა ნელა ილაპარაკეთ, “please speak a little more slowly”.",
   "body": [
    "To a friend you use the short command: **ცოტა ნელა ილაპარაკე**. To a stranger, a receptionist or several people you add **-თ**: **ცოტა ნელა ილაპარაკეთ**. Nothing else changes.",
    "The word for “please” changes in the same way, and the two must match. To a friend: **გთხოვ მომეცი ნამცხვარი**. To a stranger: **გთხოვთ მომეცით ნამცხვარი**. The phrase თუ შეიძლება never changes, so it fits both: **მაჩვენეთ, თუ შეიძლება**.",
    "“Don’t” works the same way with ნუ: **ლიფტს ნუ გამოიყენებ** to a friend, **ლიფტს ნუ გამოიყენებთ** on a polite notice or from hotel staff.",
    "A question is softer than a command. **ქვითარს მომცემთ?** means “will you give me a receipt?”. Before you stop a stranger with a question, say **ბოდიში, შეიძლება შეგეკითხოთ?**, “excuse me, may I ask you something?”. Here too the -თ shows that “you” is polite. Finish with **გმადლობთ**."
   ],
   "ex": [
    [
     "ცოტა ნელა ილაპარაკე.",
     "Tsot'a nela ilap'arak'e. — Speak a little more slowly. (to a friend)"
    ],
    [
     "ცოტა ნელა ილაპარაკეთ.",
     "Tsot'a nela ilap'arak'et. — Please speak a little more slowly. (polite)"
    ],
    [
     "გთხოვ მომეცი ნამცხვარი.",
     "Gtkhov mometsi namtskhvari. — Please give me a cookie. (to a friend)"
    ],
    [
     "გთხოვთ მომეცით ნამცხვარი.",
     "Gtkhovt mometsit namtskhvari. — Please give me a cookie. (polite)"
    ],
    [
     "ლიფტს ნუ გამოიყენებთ.",
     "Lipt's nu gamoiq'enebt. — Don't use the lift. (polite)"
    ],
    [
     "ბოდიში, შეიძლება შეგეკითხოთ?",
     "Bodishi, sheidzleba shegek'itkhot? — Excuse me, may I ask you something? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend to speak a little more slowly.",
     [
      "ცოტა ნელა ილაპარაკე.",
      "ცოტა ნელა ილაპარაკე, თუ შეიძლება."
     ]
    ],
    [
     "Ask a receptionist to speak a little more slowly.",
     [
      "ცოტა ნელა ილაპარაკეთ.",
      "ცოტა ნელა ილაპარაკეთ, თუ შეიძლება."
     ]
    ],
    [
     "Ask a stranger politely, with გთხოვთ: Please give me a cookie.",
     [
      "გთხოვთ მომეცით ნამცხვარი."
     ]
    ],
    [
     "Ask a friend, with გთხოვ: Please give me a cookie.",
     [
      "გთხოვ მომეცი ნამცხვარი."
     ]
    ],
    [
     "Say to a waiter: The bill, please.",
     [
      "ანგარიში, თუ შეიძლება."
     ]
    ],
    [
     "Tell hotel guests: Don't use the lift.",
     [
      "ლიფტს ნუ გამოიყენებთ.",
      "ნუ გამოიყენებთ ლიფტს."
     ]
    ]
   ],
   "mistake": [
    "გთხოვთ მომეცი ნამცხვარი.",
    "გთხოვთ მომეცით ნამცხვარი.",
    "Polite გთხოვთ needs a polite verb: both words end in -თ."
   ]
  },
  "dialogue": {
   "title": "სასტუმროში",
   "lines": [
    [
     "A",
     "გამარჯობათ! რით შეგვიძლია დაგეხმაროთ?",
     "Gamarjobat! Rit shegvidzlia dagekhmarot? — Hello! How may we help you?"
    ],
    [
     "B",
     "გამარჯობათ! ოთახი მინდა, თუ შეიძლება.",
     "Gamarjobat! Otakhi minda, tu sheidzleba. — Hello! I would like a room, please."
    ],
    [
     "A",
     "პასპორტი მაჩვენეთ, თუ შეიძლება.",
     "P'asp'ort'i machvenet, tu sheidzleba. — Show me your passport, please."
    ],
    [
     "B",
     "ბოდიში, ცოტა ნელა ილაპარაკეთ.",
     "Bodishi, tsot'a nela ilap'arak'et. — Sorry, please speak a little more slowly."
    ],
    [
     "A",
     "თქვენი პასპორტი, თუ შეიძლება.",
     "Tkveni p'asp'ort'i, tu sheidzleba. — Your passport, please."
    ],
    [
     "B",
     "აი, ჩემი პასპორტი.",
     "Ai, chemi p'asp'ort'i. — Here is my passport."
    ],
    [
     "A",
     "გმადლობთ. აი, თქვენი გასაღები. ლიფტს ნუ გამოიყენებთ.",
     "Gmadlobt. Ai, tkveni gasaghebi. Lipt's nu gamoiq'enebt. — Thank you. Here is your key. Don't use the lift."
    ],
    [
     "B",
     "კარგი, გმადლობთ!",
     "K'argi, gmadlobt! — All right, thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does the guest want?",
     "a": [
      "a room"
     ]
    },
    {
     "q": "What must the guest show?",
     "a": [
      "a passport",
      "the passport"
     ]
    },
    {
     "q": "What should the guest not use?",
     "a": [
      "the lift",
      "the elevator"
     ]
    }
   ]
  },
  "text": {
   "title": "სამი წერილი",
   "kind": "Letter",
   "paras": [
    [
     "გამარჯობა, გიორგი! მე სასტუმროში ვარ. მითხარი, სად ხარ, და დამირეკე.",
     "Gamarjoba, giorgi! Me sast'umroshi var. Mitkhari, sad khar, da damirek'e. — Hi, Giorgi! I am at the hotel. Tell me where you are and call me."
    ],
    [
     "გამარჯობათ! მე ხვალ მივდივარ. ანგარიში და ქვითარი მომეცით, თუ შეიძლება. გმადლობთ!",
     "Gamarjobat! Me khval mivdivar. Angarishi da kvitari mometsit, tu sheidzleba. Gmadlobt! — Hello! I am leaving tomorrow. Please give me the bill and a receipt. Thank you!"
    ],
    [
     "გამარჯობათ! აი, თქვენი ანგარიში. იმედი გვაქვს, რომ თქვენი დარჩენა სასიამოვნო იყო. ნუ დაგვივიწყებთ!",
     "Gamarjobat! Ai, tkveni angarishi. Imedi gvakvs, rom tkveni darchena sasiamovno iq'o. Nu dagvivits'q'ebt! — Hello! Here is your bill. We hope your stay was enjoyable. Don't forget about us!"
    ]
   ],
   "qs": [
    {
     "q": "Which note is to a friend: the first, second or third?",
     "a": [
      "the first",
      "first"
     ]
    },
    {
     "q": "What does the guest ask the hotel for?",
     "a": [
      "the bill and a receipt",
      "a bill and a receipt"
     ]
    },
    {
     "q": "Who wrote the third note?",
     "a": [
      "the hotel",
      "hotel staff"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your friend Giorgi is talking very fast on the phone. Ask him to speak a little more slowly.",
    "criteria": [
     "Uses the informal form ილაპარაკე without -თ",
     "Says ცოტა ნელა"
    ],
    "model": [
     "ცოტა ნელა ილაპარაკე.",
     "Tsot'a nela ilap'arak'e. — Speak a little more slowly."
    ],
    "evidence": [
     "ცოტა ნელა ილაპარაკე.",
     "Tsot'a nela ilap'arak'e. — Speak a little more slowly. (to a friend)"
    ]
   },
   {
    "prompt": "The hotel receptionist, whom you have never met, speaks too fast. Ask her to speak a little more slowly.",
    "criteria": [
     "Uses the polite form ილაპარაკეთ with -თ",
     "Says ცოტა ნელა"
    ],
    "model": [
     "ცოტა ნელა ილაპარაკეთ.",
     "Tsot'a nela ilap'arak'et. — Please speak a little more slowly."
    ],
    "evidence": [
     "ცოტა ნელა ილაპარაკეთ.",
     "Tsot'a nela ilap'arak'et. — Please speak a little more slowly. (polite)"
    ]
   },
   {
    "prompt": "You are in a café and you want a cookie. Ask the waiter, an older man you do not know, to give you one, and say please.",
    "criteria": [
     "Uses polite მომეცით, not მომეცი",
     "“Please” is გთხოვთ or თუ შეიძლება, not გთხოვ"
    ],
    "model": [
     "გთხოვთ მომეცით ნამცხვარი.",
     "Gtkhovt mometsit namtskhvari. — Please give me a cookie."
    ],
    "evidence": [
     "გთხოვთ მომეცით ნამცხვარი.",
     "Gtkhovt mometsit namtskhvari. — Please give me a cookie. (polite)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "ბავშვობაში ვცხოვრობდი: how things used to be",
  "goal": "You can describe your childhood, past habits and what was going on at a past time.",
  "can": [
   "I can say where I used to live and work: ამ ქარხანაში ვმუშაობდი.",
   "I can say what I had and wanted: მყავდა, მქონდა, მინდოდა.",
   "I can set a background action against a finished one: დაწერა and მუშაობდა."
  ],
  "words": [
   [
    "ვცხოვრობდი",
    "I lived, I used to live",
    "v",
    "vtskhovrobdi"
   ],
   [
    "ვმუშაობდი",
    "I worked, I used to work",
    "v",
    "vmushaobdi"
   ],
   [
    "მინდოდა",
    "I wanted",
    "v",
    "mindoda"
   ],
   [
    "მქონდა",
    "I had (a thing)",
    "v",
    "mkonda"
   ],
   [
    "მყავდა",
    "I had (a person, animal or car)",
    "v",
    "mq'avda"
   ],
   [
    "უყვარდა",
    "he or she loved",
    "v",
    "uq'varda"
   ],
   [
    "აგვიანებდა",
    "was late, used to be late",
    "v",
    "agvianebda"
   ],
   [
    "ქარხანა",
    "factory",
    "n",
    "karxana"
   ],
   [
    "ფოსტა",
    "post office",
    "n",
    "posṭa"
   ],
   [
    "მოსწავლე",
    "pupil",
    "n",
    "mosc̣avle"
   ],
   [
    "სკოლა",
    "school",
    "n",
    "sḳola"
   ],
   [
    "სოფელი",
    "village",
    "n",
    "sopeli"
   ],
   [
    "ყოველთვის",
    "always",
    "adv",
    "q̇oveltvis"
   ],
   [
    "ხშირად",
    "often",
    "adv",
    "xširad"
   ],
   [
    "ეზო",
    "yard",
    "n",
    "ezo"
   ]
  ],
  "grammar": {
   "title": "The imperfect: ongoing and repeated past",
   "summary": "The imperfect describes what was going on or used to happen: ამ ქარხანაში ვმუშაობდი, “I worked in this factory”.",
   "body": [
    "Many verbs whose present stem ends in -ობ, -ავ or -ებ form the imperfect by adding **-დი** for “I” and “you” and **-და** for “he” or “she”: ვმუშაობ → **ვმუშაობდი**, მუშაობ → **მუშაობდი**, მუშაობს → **მუშაობდა**. “We” and polite or plural “you” end in **-დით**: **ჩვენ ერთმანეთთან ახლოს ვცხოვრობდით**, and to a stranger **სად მუშაობდით?**",
    "Use it for something that lasted or was repeated, when its end is not the point: **ის გუშინ მთელი დღე მუშაობდა**, “he worked all day yesterday”; **ზოგიერთი მოსწავლე სკოლაში აგვიანებდა**, “some of the pupils were late for school”. With these verbs the doer does not take the -მა of the aorist: it is **ტომი თევზაობდა**, “Tom was fishing”, not ტომმა.",
    "The verbs of wanting, loving and having keep the pattern they have in the present, with the person in the dative: მინდა → **მინდოდა**, მაქვს → **მქონდა**, მყავს → **მყავდა**, უყვარს → **უყვარდა**. So: **პარიზში წასვლა მინდოდა**, and **ტომს ჰქონდა რთული ცხოვრება**.",
    "One sentence can hold both tenses. In **მან ეს წიგნი ძალიან მოკლე დროში დაწერა, მხოლოდ ორი კვირა მუშაობდა მასზე** the aorist დაწერა gives the finished result, and the imperfect მუშაობდა tells how the time was spent."
   ],
   "ex": [
    [
     "ამ ქარხანაში ვმუშაობდი.",
     "Am karkhanashi vmushaobdi. — I worked in this factory."
    ],
    [
     "ჩვენ ერთმანეთთან ახლოს ვცხოვრობდით.",
     "Chven ertmanettan akhlos vtskhovrobdit. — We lived next to each other."
    ],
    [
     "ის გუშინ მთელი დღე მუშაობდა.",
     "Is gushin mteli dghe mushaobda. — He worked all day yesterday."
    ],
    [
     "ზაფხულის არდადეგებზე ფოსტაში ვმუშაობდი.",
     "Zapkhulis ardadegebze post'ashi vmushaobdi. — I worked in a post office during the summer holidays."
    ],
    [
     "ეს ის სახლია, სადაც ბავშვობაში ვცხოვრობდი.",
     "Es is sakhlia, sadats bavshvobashi vtskhovrobdi. — This is the house where I lived when I was a child."
    ],
    [
     "პარიზში წასვლა მინდოდა.",
     "P'arizshi ts'asvla mindoda. — I wanted to go to Paris."
    ]
   ],
   "drills": [
    [
     "Ask a friend: Where did you work? (use the imperfect)",
     [
      "სად მუშაობდი?",
      "შენ სად მუშაობდი?"
     ]
    ],
    [
     "Ask a stranger politely: Where did you work? (use the imperfect)",
     [
      "სად მუშაობდით?",
      "თქვენ სად მუშაობდით?"
     ]
    ],
    [
     "Say in Georgian: I worked in this factory. (use the imperfect)",
     [
      "ამ ქარხანაში ვმუშაობდი.",
      "მე ამ ქარხანაში ვმუშაობდი."
     ]
    ],
    [
     "Say in Georgian: I wanted to go to Paris. (use წასვლა)",
     [
      "პარიზში წასვლა მინდოდა.",
      "მე პარიზში წასვლა მინდოდა.",
      "მინდოდა პარიზში წასვლა."
     ]
    ],
    [
     "Say in Georgian: Tom was fishing.",
     [
      "ტომი თევზაობდა."
     ]
    ],
    [
     "Say in Georgian: He worked all day yesterday.",
     [
      "ის გუშინ მთელი დღე მუშაობდა.",
      "გუშინ ის მთელი დღე მუშაობდა.",
      "გუშინ მთელი დღე მუშაობდა."
     ]
    ]
   ],
   "mistake": [
    "ტომმა თევზაობდა.",
    "ტომი თევზაობდა.",
    "The -მა ending belongs with the aorist, not with the imperfect."
   ]
  },
  "dialogue": {
   "title": "ბავშვობაში",
   "lines": [
    [
     "A",
     "ბავშვობაში სად ცხოვრობდი?",
     "Bavshvobashi sad tskhovrobdi? — Where did you live as a child?"
    ],
    [
     "B",
     "სოფელში ვცხოვრობდი. ძაღლი და კატა მყავდა.",
     "Sopelshi vtskhovrobdi. Dzaghli da k'at'a mq'avda. — I lived in a village. I had a dog and a cat."
    ],
    [
     "A",
     "სკოლა შორს იყო?",
     "Sk'ola shors iq'o? — Was the school far away?"
    ],
    [
     "B",
     "კი, ძალიან შორს. ზოგიერთი მოსწავლე სკოლაში აგვიანებდა.",
     "K'i, dzalian shors. Zogierti mosts'avle sk'olashi agvianebda. — Yes, very far. Some of the pupils used to be late for school."
    ],
    [
     "A",
     "ზაფხულში რას აკეთებდი?",
     "Zapkhulshi ras ak'etebdi? — What did you do in the summer?"
    ],
    [
     "B",
     "ზაფხულის არდადეგებზე ფოსტაში ვმუშაობდი. შენ სად მუშაობდი?",
     "Zapkhulis ardadegebze post'ashi vmushaobdi. Shen sad mushaobdi? — I worked in a post office during the summer holidays. Where did you work?"
    ],
    [
     "A",
     "მე ქარხანაში ვმუშაობდი, მაგრამ პარიზში წასვლა მინდოდა.",
     "Me karkhanashi vmushaobdi, magram p'arizshi ts'asvla mindoda. — I worked in a factory, but I wanted to go to Paris."
    ],
    [
     "B",
     "მეც! მე ყოველთვის მინდოდა მოგზაურობა.",
     "Mets! Me q'oveltvis mindoda mogzauroba. — Me too! I always wanted to travel."
    ]
   ],
   "qs": [
    {
     "q": "What animals did B have?",
     "a": [
      "a dog and a cat",
      "dog and cat"
     ]
    },
    {
     "q": "Where did B work in the summer holidays?",
     "a": [
      "in a post office",
      "a post office"
     ]
    },
    {
     "q": "Where did A want to go?",
     "a": [
      "to Paris",
      "Paris"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about your childhood: where you lived, who and what you had, what you and others used to do, and one thing that happened and changed your life.",
   "sub": "Imperfect verbs for the background (ვცხოვრობდი, მყავდა, მინდოდა) and one or two aorist verbs for the event.",
   "use": [
    "ვცხოვრობდი",
    "მყავდა",
    "ვმუშაობდი"
   ],
   "model": [
    "ბავშვობაში მე პატარა სოფელში ვცხოვრობდი. ჩვენი სახლი ძველი იყო, მაგრამ ძალიან მიყვარდა. ძაღლი და კატა მყავდა. სკოლა სახლიდან შორს იყო და ზოგიერთი მოსწავლე ხშირად აგვიანებდა. სკოლის შემდეგ მე და ჩემი მეგობარი ეზოში ვთამაშობდით. ჩვენ ერთმანეთთან ახლოს ვცხოვრობდით. საღამოს მამაჩემი წიგნს კითხულობდა, დედაჩემი კი წერილს წერდა. ზაფხულის არდადეგებზე ფოსტაში ვმუშაობდი, რადგან ფული არ მქონდა. მე ყოველთვის მინდოდა ქალაქში ცხოვრება. ერთ დღეს მამამ ქალაქში ახალი სამსახური იპოვა. ჩვენ იქ ბინა ვიყიდეთ და სოფელში აღარ ვცხოვრობდით. ახლა მე დიდ ქალაქში ვცხოვრობ, მაგრამ ჩემი სოფელი კარგად მახსოვს. ყოველ წელს იქ მივდივარ.",
    "The imperfect paints the background, and the aorist forms იპოვა and ვიყიდეთ mark the moment when life changed."
   ]
  }
 },
 {
  "level": "B2",
  "title": "მინდოდა დავბრუნებულიყავი: what I wanted or should have done",
  "goal": "You can say what someone wanted, tried or was supposed to do in the past, and what would have been better.",
  "can": [
   "I can use the pluperfect after a past verb of wanting or trying: მინდოდა დავბრუნებულიყავი, ვცდილობდი ეს არ გამეკეთებინა.",
   "I can say what someone could have done: შეგეძლო დაგერეკა.",
   "I can comment on an unreal past: უკეთესი იქნებოდა, რომ არ წასულიყავი."
  ],
  "words": [
   [
    "დავბრუნებულიყავი",
    "(that) I should return, (wanted) to return",
    "v",
    "davbrunebuliq'avi"
   ],
   [
    "წასულიყო",
    "(that) he or she should go, (wanted) to go",
    "v",
    "ts'asuliq'o"
   ],
   [
    "წასულიყავი",
    "(that) you should go; (if) you had gone",
    "v",
    "ts'asuliq'avi"
   ],
   [
    "გამეკეთებინა",
    "(that) I should do; (if) I had done",
    "v",
    "gamek'etebina"
   ],
   [
    "დახმარებოდა",
    "(that) he or she should help",
    "v",
    "dakhmareboda"
   ],
   [
    "მქონოდა",
    "(if) I had, (if) I had had",
    "v",
    "mkonoda"
   ],
   [
    "დაგერეკა",
    "(that) you should call; (if) you had called",
    "v",
    "dagerek'a"
   ],
   [
    "შეგეძლო",
    "you could, you were able",
    "v",
    "shegedzlo"
   ],
   [
    "უნდოდა",
    "he or she wanted",
    "v",
    "undoda"
   ],
   [
    "ცდილობდა",
    "he or she was trying",
    "v",
    "tsdilobda"
   ],
   [
    "ვცდილობდი",
    "I was trying",
    "v",
    "vtsdilobdi"
   ],
   [
    "ვისურვებდი",
    "I would wish",
    "v",
    "visurvebdi"
   ],
   [
    "იქნებოდა",
    "it would be",
    "v",
    "ikneboda"
   ],
   [
    "უკეთესი",
    "better",
    "adj",
    "uḳetesi"
   ],
   [
    "ხალხი",
    "people",
    "n",
    "xalxi"
   ],
   [
    "დაბნელებამდე",
    "before dark",
    "adv",
    "dabnelebamde"
   ]
  ],
  "grammar": {
   "title": "The pluperfect after wanted, tried, could and would be better",
   "summary": "After a past verb of wanting, the second verb goes into the pluperfect: მე მინდოდა დავბრუნებულიყავი აქ, “I wanted to return here”.",
   "body": [
    "You know მინდა and უნდა with the optative: უნდა წავიდე, “I must go”. When the main verb moves into the past, the second verb moves too, into the pluperfect. “Tom wants to go” needs წავიდეს, but “Tom wanted to go” is **ტომს უნდოდა წასულიყო სახლში დაბნელებამდე**.",
    "Many verbs of going, coming and staying build this form from a participle plus “was”: წასულ- + იყო = **წასულიყო** (he, she), **წასულიყავი** (you). With ვ- at the front or after the preverb it means “I”: და-**ვ**-ბრუნებულიყავი, as in **მე მინდოდა დავბრუნებულიყავი აქ**.",
    "Verbs with a direct object turn the doer into a marker inside the verb: მ- is “I” and გ- is “you”. In **მე ვცდილობდი ეს არ გამეკეთებინა**, “I was careful not to do that”, the მ of გა-**მ**-ეკეთებინა is the person who acts. In the same way **შეგეძლო დაგერეკა** is “you could have called”.",
    "After რომ the same form describes something unreal. **უკეთესი იქნებოდა, რომ არ წასულიყავი** is literally “it would be better if you had not gone”, and **ახლა ვისურვებდი, რომ ყურები არ მქონოდა** is “now I wish I didn’t have ears”: the ears are there, so the form is unreal."
   ],
   "ex": [
    [
     "მე მინდოდა დავბრუნებულიყავი აქ.",
     "Me mindoda davbrunebuliq'avi ak. — I wanted to return here."
    ],
    [
     "ტომს უნდოდა წასულიყო სახლში დაბნელებამდე.",
     "T'oms undoda ts'asuliq'o sakhlshi dabnelebamde. — Tom wanted to get home before dark."
    ],
    [
     "მე ვცდილობდი ეს არ გამეკეთებინა.",
     "Me vtsdilobdi es ar gamek'etebina. — I was careful not to do that."
    ],
    [
     "სამი ცდილობდა დახმარებოდა ხალხს.",
     "Sami tsdilobda dakhmareboda khalkhs. — Sami was trying to help people."
    ],
    [
     "შეგეძლო დაგერეკა.",
     "Shegedzlo dagerek'a. — You could have called."
    ],
    [
     "უკეთესი იქნებოდა, რომ არ წასულიყავი.",
     "Uk'etesi ikneboda, rom ar ts'asuliq'avi. — It would be better if you had not gone. / You'd better not go."
    ]
   ],
   "drills": [
    [
     "Say to a friend: You could have called.",
     [
      "შეგეძლო დაგერეკა.",
      "შენ შეგეძლო დაგერეკა."
     ]
    ],
    [
     "Say in Georgian: I wanted to return here.",
     [
      "მე მინდოდა დავბრუნებულიყავი აქ.",
      "მინდოდა დავბრუნებულიყავი აქ.",
      "მინდოდა აქ დავბრუნებულიყავი.",
      "მე მინდოდა აქ დავბრუნებულიყავი."
     ]
    ],
    [
     "Say to a friend: It would be better if you had not gone.",
     [
      "უკეთესი იქნებოდა, რომ არ წასულიყავი."
     ]
    ],
    [
     "Complete with “to go”: ტომს უნდოდა … სახლში დაბნელებამდე.",
     [
      "წასულიყო",
      "ტომს უნდოდა წასულიყო სახლში დაბნელებამდე."
     ]
    ],
    [
     "Complete with “to help”: სამი ცდილობდა … ხალხს.",
     [
      "დახმარებოდა",
      "სამი ცდილობდა დახმარებოდა ხალხს."
     ]
    ],
    [
     "Complete with “to do”: მე ვცდილობდი ეს არ …",
     [
      "გამეკეთებინა",
      "მე ვცდილობდი ეს არ გამეკეთებინა."
     ]
    ]
   ],
   "mistake": [
    "ტომს უნდოდა წავიდეს სახლში.",
    "ტომს უნდოდა წასულიყო სახლში.",
    "After the past უნდოდა use the pluperfect წასულიყო, not the optative წავიდეს."
   ]
  },
  "dialogue": {
   "title": "შეგეძლო დაგერეკა",
   "lines": [
    [
     "A",
     "სად იყავი გუშინ? შეგეძლო დაგერეკა.",
     "Sad iq'avi gushin? Shegedzlo dagerek'a. — Where were you yesterday? You could have called."
    ],
    [
     "B",
     "ბოდიში. ტელეფონი დავკარგე.",
     "Bodishi. T'eleponi davk'arge. — Sorry. I lost my phone."
    ],
    [
     "A",
     "და რატომ არ მოხვედი?",
     "Da rat'om ar mokhvedi? — And why didn't you come?"
    ],
    [
     "B",
     "მინდოდა დავბრუნებულიყავი დაბნელებამდე, მაგრამ ავტობუსი არ მოვიდა.",
     "Mindoda davbrunebuliq'avi dabnelebamde, magram avt'obusi ar movida. — I wanted to get back before dark, but the bus did not come."
    ],
    [
     "A",
     "უკეთესი იქნებოდა, რომ არ წასულიყავი.",
     "Uk'etesi ikneboda, rom ar ts'asuliq'avi. — It would have been better if you had not gone."
    ],
    [
     "B",
     "მართალი ხარ. მაგრამ ნინოს უნდოდა წასულიყო, და მე ის მარტო ვერ დავტოვე.",
     "Martali khar. Magram ninos undoda ts'asuliq'o, da me is mart'o ver davt'ove. — You are right. But Nino wanted to go, and I could not leave her on her own."
    ],
    [
     "A",
     "კარგი. შენ ყოველთვის ცდილობდი დახმარებას.",
     "K'argi. Shen q'oveltvis tsdilobdi dakhmarebas. — All right. You were always trying to help."
    ],
    [
     "B",
     "მადლობა. ხვალ დაგირეკავ.",
     "Madloba. Khval dagirek'av. — Thank you. I will call you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Why did B not call?",
     "a": [
      "B lost the phone",
      "lost phone",
      "the phone was lost"
     ]
    },
    {
     "q": "Why was B late?",
     "a": [
      "the bus did not come",
      "the bus didn't come"
     ]
    },
    {
     "q": "Who wanted to go?",
     "a": [
      "Nino"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "როგორ მზადდება? describing a process",
  "goal": "You can explain how something is made, used and named without saying who does it.",
  "can": [
   "I can say what something is made from: კარაქი რძისგან მზადდება.",
   "I can say what is used and what something is called: გამოიყენება, ეწოდება.",
   "I can give the first step of a procedure: თავდაპირველად, საჭიროა …"
  ],
  "words": [
   [
    "მზადდება",
    "is made, is prepared",
    "v",
    "mzaddeba"
   ],
   [
    "გამოიყენება",
    "is used",
    "v",
    "gamoiq'eneba"
   ],
   [
    "ეწოდება",
    "is called",
    "v",
    "ets'odeba"
   ],
   [
    "გაიხსნება",
    "will open, will be opened",
    "v",
    "gaikhsneba"
   ],
   [
    "კარაქი",
    "butter",
    "n",
    "ḳaraki"
   ],
   [
    "მაწონი",
    "matsoni, Georgian yogurt",
    "n",
    "mac̣oni"
   ],
   [
    "კერძი",
    "dish",
    "n",
    "ḳerʒi"
   ],
   [
    "ბოსტნეული",
    "vegetables",
    "n",
    "bosṭneuli"
   ],
   [
    "სანელებლები",
    "spices",
    "n",
    "saneleblebi"
   ],
   [
    "მწვანილი",
    "fresh herbs",
    "n",
    "mts'vanili"
   ],
   [
    "თავდაპირველად",
    "first of all, originally",
    "adv",
    "tavdap'irvelad"
   ],
   [
    "საჭიროა",
    "is needed, is necessary",
    "v",
    "sach'iroa"
   ],
   [
    "დღესდღეობით",
    "nowadays",
    "adv",
    "dɣesdɣeobit"
   ],
   [
    "კომპიუტერი",
    "computer",
    "n",
    "ḳomṗiuṭeri"
   ],
   [
    "სურათი",
    "picture",
    "n",
    "surati"
   ],
   [
    "გემრიელი",
    "tasty, delicious",
    "adj",
    "gemrieli"
   ]
  ],
  "grammar": {
   "title": "The passive of processes: მზადდება, გამოიყენება, ეწოდება",
   "summary": "A passive verb in -ება lets the product be the subject: კარაქი რძისგან მზადდება, “butter is made from milk”.",
   "body": [
    "Active verbs say who acts: ვამზადებ, “I cook”. To describe a process, Georgian uses a passive verb, and the product becomes the subject: **კარაქი რძისგან მზადდება**. The material takes **-ისგან**, “from”: რძე → რძ**ისგან**.",
    "Another large group has **ი-** before the root and **-ება** at the end: **გამოიყენება**, “is used”; **გაიხსნება**, “will open”: **ახალი მაღაზია მომავალ კვირას გაიხსნება**. When the subject is a group of things, the verb normally stays singular, as in **სურათების და ვიდეოების დასამუშავებლად კომპიუტერები გამოიყენება**.",
    "**ეწოდება**, “is called”, works differently: the thing that has the name takes -ს and the name stays in its basic form. Look at **იმ გარე ნაწილს … ფოტოსფერო ეწოდება**: ნაწილ**ს** is the thing, ფოტოსფერო is the name.",
    "Instructions often begin with **თავდაპირველად**, “first”, and then **საჭიროა**, “is needed”, with a verbal noun: **თავდაპირველად, საჭიროა სანათის მოშვება ან კაბელის გათიშვა**. Nobody is named as the doer, which is exactly the tone of a manual."
   ],
   "ex": [
    [
     "კარაქი რძისგან მზადდება.",
     "K'araki rdzisgan mzaddeba. — Butter is made from milk."
    ],
    [
     "კერძი ჰანგი მზადდება მიწაში, გახურებულ ორმოში.",
     "K'erdzi hangi mzaddeba mits'ashi, gakhurebul ormoshi. — A hangi meal is cooked in the ground, in a heated pit."
    ],
    [
     "ახალი მაღაზია მომავალ კვირას გაიხსნება.",
     "Akhali maghazia momaval k'viras gaikhsneba. — The new store is going to open next week."
    ],
    [
     "დღესდღეობით, სურათების და ვიდეოების დასამუშავებლად კომპიუტერები გამოიყენება.",
     "Dghesdgheobit, suratebis da videoebis dasamushaveblad k'omp'iut'erebi gamoiq'eneba. — Nowadays computers are used to process pictures and videos."
    ],
    [
     "იმ გარე ნაწილს, რომელსაც მზეზე ყურებისას ვხედავთ, ფოტოსფერო ეწოდება, რაც „სინათლის ბურთს“ ნიშნავს.",
     "Im gare nats'ils, romelsats mzeze q'urebisas vkhedavt, pot'ospero ets'odeba, rats \"sinatlis burts\" nishnavs. — The outer part we see when we look at the Sun is called the photosphere, which means \"ball of light\"."
    ],
    [
     "თავდაპირველად, საჭიროა სანათის მოშვება ან კაბელის გათიშვა.",
     "Tavdap'irvelad, sach'iroa sanatis moshveba an k'abelis gatishva. — First, the light fixture needs to be loosened or the cable disconnected."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: Butter is made from milk.",
     [
      "კარაქი რძისგან მზადდება.",
      "კარაქი მზადდება რძისგან."
     ]
    ],
    [
     "Say in Georgian: The new store will open next week.",
     [
      "ახალი მაღაზია მომავალ კვირას გაიხსნება.",
      "მომავალ კვირას ახალი მაღაზია გაიხსნება.",
      "ახალი მაღაზია გაიხსნება მომავალ კვირას."
     ]
    ],
    [
     "Complete with “is called”: იმ გარე ნაწილს ფოტოსფერო …",
     [
      "ეწოდება",
      "იმ გარე ნაწილს ფოტოსფერო ეწოდება."
     ]
    ],
    [
     "Complete with “are used”: სურათების და ვიდეოების დასამუშავებლად კომპიუტერები …",
     [
      "გამოიყენება",
      "სურათების და ვიდეოების დასამუშავებლად კომპიუტერები გამოიყენება."
     ]
    ],
    [
     "Give the one-word opening of an instruction: “First of all, …” (the formal adverb from this unit)",
     [
      "თავდაპირველად"
     ]
    ]
   ],
   "mistake": [
    "კარაქი რძე მზადდება.",
    "კარაქი რძისგან მზადდება.",
    "The material something is made from takes -ისგან."
   ]
  },
  "dialogue": {
   "title": "გემრიელი კერძი",
   "lines": [
    [
     "A",
     "ეს კერძი ძალიან გემრიელია! რა ეწოდება?",
     "Es k'erdzi dzalian gemrielia! Ra ets'odeba? — This dish is delicious! What is it called?"
    ],
    [
     "B",
     "ამ კერძს კარი ეწოდება.",
     "Am k'erdzs k'ari ets'odeba. — This dish is called curry."
    ],
    [
     "A",
     "როგორ მზადდება?",
     "Rogor mzaddeba? — How is it made?"
    ],
    [
     "B",
     "კარი მზადდება ხორცთან ან ბოსტნეულთან ერთად.",
     "K'ari mzaddeba khortstan an bost'neultan ertad. — Curry is made with meat or vegetables."
    ],
    [
     "A",
     "სანელებლები გამოიყენება?",
     "Saneleblebi gamoiq'eneba? — Are spices used?"
    ],
    [
     "B",
     "რა თქმა უნდა! სანელებლები და მწვანილი.",
     "Ra tkma unda! Saneleblebi da mts'vanili. — Of course! Spices and fresh herbs."
    ],
    [
     "A",
     "და მაწონი?",
     "Da mats'oni? — And yogurt?"
    ],
    [
     "B",
     "მაწონს ხშირად იყენებენ ჩრდილოეთ ინდოეთში.",
     "Mats'ons khshirad iq'eneben chrdiloet indoetshi. — Yogurt is often used in northern India."
    ]
   ],
   "qs": [
    {
     "q": "What is the dish called?",
     "a": [
      "curry"
     ]
    },
    {
     "q": "Where is yogurt often used?",
     "a": [
      "in northern India",
      "northern India",
      "north India"
     ]
    }
   ]
  },
  "text": {
   "title": "კარი და მაწონი",
   "kind": "Article",
   "paras": [
    [
     "კარი არის მწვანილებით და სანელებლებით შეზავებული კერძი, რომელიც მზადდება ხორცთან ან ბოსტნეულთან ერთად. დღესდღეობით ეს კერძი მთელ მსოფლიოში ცნობილია.",
     "K'ari aris mts'vanilebit da saneleblebit shezavebuli k'erdzi, romelits mzaddeba khortstan an bost'neultan ertad. Dghesdgheobit es k'erdzi mtel msoplioshi tsnobilia. — Curry is a dish seasoned with herbs and spices which is made with meat or vegetables. Nowadays this dish is known all over the world."
    ],
    [
     "მაწონს ხშირად იყენებენ კარის კერძში ჩრდილოეთ ინდოეთისა და პაკისტანის შიდა რეგიონებში, ხოლო ქოქოსის რძე ხშირად გამოიყენება სამხრეთ ინდოეთსა და სუბკონტინენტის ზოგიერთ სხვა ზღვისპირა რეგიონში.",
     "Mats'ons khshirad iq'eneben k'aris k'erdzshi chrdiloet indoetisa da p'ak'ist'anis shida regionebshi, kholo kokosis rdze khshirad gamoiq'eneba samkhret indoetsa da subk'ont'inent'is zogiert skhva zghvisp'ira regionshi. — Yogurt is often used in curry in the inland regions of northern India and Pakistan, whereas coconut milk is often used in southern India and some other coastal regions of the subcontinent."
    ],
    [
     "კარაქი რძისგან მზადდება და მაწონიც რძისგან მზადდება. ქოქოსის რძე კი ძროხის რძე არ არის.",
     "K'araki rdzisgan mzaddeba da mats'onits rdzisgan mzaddeba. Kokosis rdze k'i dzrokhis rdze ar aris. — Butter is made from milk, and yogurt is made from milk too. Coconut milk, however, is not cow's milk."
    ]
   ],
   "qs": [
    {
     "q": "What can curry be made with?",
     "a": [
      "meat or vegetables",
      "meat and vegetables"
     ]
    },
    {
     "q": "Where is coconut milk often used?",
     "a": [
      "southern India",
      "in southern India",
      "coastal regions"
     ]
    },
    {
     "q": "What two foods are made from milk?",
     "a": [
      "butter and yogurt",
      "yogurt and butter",
      "butter and matsoni"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "შეგიძლიათ ფული ასესხოთ? Informal and formal favours",
  "goal": "You can ask a friend, a stranger and an office for a favour, and switch register inside one task.",
  "can": [
   "I can ask the same favour in both registers: შეგიძლია … ასესხო? and შეგიძლიათ … ასესხოთ?",
   "I can soften a question with ხომ არ: შეხვედრა სად იქნება ხომ არ იცით?",
   "I can write a formal request with გთხოვთ and -ოთ: გთხოვთ გააგრძელოთ ეს ვიზა."
  ],
  "words": [
   [
    "შეგიძლია",
    "you can (to a friend)",
    "v",
    "shegidzlia"
   ],
   [
    "შეგიძლიათ",
    "you can (polite or plural)",
    "v",
    "shegidzliat"
   ],
   [
    "ასესხო",
    "(that) you lend (to a friend)",
    "v",
    "aseskho"
   ],
   [
    "ასესხოთ",
    "(that) you lend (polite or plural)",
    "v",
    "aseskhot"
   ],
   [
    "დამითმო",
    "(that) you spare me, give up to me (to a friend)",
    "v",
    "damitmo"
   ],
   [
    "დაგეხმაროთ",
    "(that) I or we help you (polite)",
    "v",
    "dagekhmarot"
   ],
   [
    "შეგეკითხოთ",
    "(that) I ask you (polite)",
    "v",
    "shegek'itkhot"
   ],
   [
    "ინებებთ",
    "you would like (courteous)",
    "v",
    "inebebt"
   ],
   [
    "თავად",
    "yourself, oneself",
    "pron",
    "tavad"
   ],
   [
    "ვიზა",
    "visa",
    "n",
    "viza"
   ],
   [
    "დოკუმენტი",
    "document",
    "n",
    "doḳumenṭi"
   ],
   [
    "ქალბატონი",
    "lady, madam",
    "n",
    "kalbaṭoni"
   ],
   [
    "სტუდენტი",
    "student",
    "n",
    "sṭudenṭi"
   ],
   [
    "დახმარება",
    "help",
    "n",
    "daxmareba"
   ],
   [
    "რჩევა",
    "advice",
    "n",
    "rčeva"
   ],
   [
    "მადლიერი",
    "grateful",
    "adj",
    "madlieri"
   ]
  ],
  "grammar": {
   "title": "Asking a favour in two registers",
   "summary": "In a polite request both verbs take -თ: შეგიძლიათ ჩემს ძმას ფული ასესხოთ?, “Could you lend my brother some money?”",
   "body": [
    "A favour has two verbs, and the register must run through both. To a friend: **შეგიძლია ჩემს ძმას ფული ასესხო?** To a stranger or a superior: **შეგიძლიათ ჩემს ძმას ფული ასესხოთ?** Polite შეგიძლიათ with informal ასესხო would be a slip.",
    "**ხომ არ** makes a question tactful, because it leaves the listener free to say no: **შეხვედრა სად იქნება ხომ არ იცით?**, “you wouldn’t happen to know where the meeting will be?”. With a friend the same frame takes the short verb: **სხვა ნათელი იდეა ხომ არ გაქვს?**",
    "In very polite speech some everyday verbs are replaced: გინდათ becomes **ინებებთ** (**ყავას ხომ არ ინებებთ?**) and ხართ becomes **ბრძანდებით**. These verbs raise the listener, so you never use them about yourself. Asked how you are, answer plainly and return the courtesy: **გმადლობთ, ძალიან კარგად. თავად როგორ ბრძანდებით?**",
    "In an office or in a letter, use **გთხოვთ** with a verb in -ოთ: **გთხოვთ გააგრძელოთ ეს ვიზა**. To a friend the same need becomes a light question: **შეგიძლია ერთი წუთი დამითმო?**"
   ],
   "ex": [
    [
     "შეგიძლია ჩემს ძმას ფული ასესხო?",
     "Shegidzlia chems dzmas puli aseskho? — Could you lend my brother some money? (to a friend)"
    ],
    [
     "შეგიძლიათ ჩემს ძმას ფული ასესხოთ?",
     "Shegidzliat chems dzmas puli aseskhot? — Could you lend my brother some money? (polite)"
    ],
    [
     "შეგიძლია ერთი წუთი დამითმო?",
     "Shegidzlia erti ts'uti damitmo? — Can you give me a minute? (to a friend)"
    ],
    [
     "შეხვედრა სად იქნება ხომ არ იცით?",
     "Shekhvedra sad ikneba khom ar itsit? — Do you happen to know where the meeting will be? (polite)"
    ],
    [
     "გმადლობთ, ძალიან კარგად. თავად როგორ ბრძანდებით?",
     "Gmadlobt, dzalian k'argad. Tavad rogor brdzandebit? — Thank you, very well. How are you yourself? (very polite)"
    ],
    [
     "გთხოვთ გააგრძელოთ ეს ვიზა.",
     "Gtkhovt gaagrdzelot es viza. — Please extend this visa. (formal)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Could you lend my brother some money?",
     [
      "შეგიძლია ჩემს ძმას ფული ასესხო?"
     ]
    ],
    [
     "Ask your employer: Could you lend my brother some money?",
     [
      "შეგიძლიათ ჩემს ძმას ფული ასესხოთ?"
     ]
    ],
    [
     "Ask a friend: Can you give me a minute?",
     [
      "შეგიძლია ერთი წუთი დამითმო?"
     ]
    ],
    [
     "Ask a stranger at a conference, with ხომ არ: Do you happen to know where the meeting will be?",
     [
      "შეხვედრა სად იქნება ხომ არ იცით?",
      "ხომ არ იცით, სად იქნება შეხვედრა?",
      "შეხვედრა სად იქნება, ხომ არ იცით?"
     ]
    ],
    [
     "Write to an office: Please extend this visa.",
     [
      "გთხოვთ გააგრძელოთ ეს ვიზა.",
      "გთხოვთ, გააგრძელოთ ეს ვიზა."
     ]
    ],
    [
     "Offer a guest coffee very politely, with ხომ არ.",
     [
      "ყავას ხომ არ ინებებთ?"
     ]
    ]
   ],
   "mistake": [
    "შეგიძლიათ ჩემს ძმას ფული ასესხო?",
    "შეგიძლიათ ჩემს ძმას ფული ასესხოთ?",
    "Both verbs of a polite request carry -თ."
   ]
  },
  "dialogue": {
   "title": "ოფისში",
   "lines": [
    [
     "A",
     "გამარჯობათ, მობრძანდით! როგორ ბრძანდებით?",
     "Gamarjobat, mobrdzandit! Rogor brdzandebit? — Hello, please come in! How are you?"
    ],
    [
     "B",
     "გმადლობთ, ძალიან კარგად. თავად როგორ ბრძანდებით?",
     "Gmadlobt, dzalian k'argad. Tavad rogor brdzandebit? — Thank you, very well. How are you yourself?"
    ],
    [
     "A",
     "მეც კარგად ვარ. ყავას ხომ არ ინებებთ?",
     "Mets k'argad var. Q'avas khom ar inebebt? — I am well too. Would you care for some coffee?"
    ],
    [
     "B",
     "არ მინდა, გმადლობთ. შეიძლება შეგეკითხოთ?",
     "Ar minda, gmadlobt. Sheidzleba shegek'itkhot? — No, thank you. May I ask you something?"
    ],
    [
     "A",
     "რა თქმა უნდა! რით შეგვიძლია დაგეხმაროთ?",
     "Ra tkma unda! Rit shegvidzlia dagekhmarot? — Of course! How may we help you?"
    ],
    [
     "B",
     "გთხოვთ გააგრძელოთ ეს ვიზა. აი, ჩემი დოკუმენტები.",
     "Gtkhovt gaagrdzelot es viza. Ai, chemi dok'ument'ebi. — Please extend this visa. Here are my documents."
    ],
    [
     "A",
     "კარგი. გიორგი, შეგიძლია ერთი წუთი დამითმო?",
     "K'argi. Giorgi, shegidzlia erti ts'uti damitmo? — All right. Giorgi, can you give me a minute?"
    ],
    [
     "B",
     "გმადლობთ. ძალიან მადლიერი ვარ.",
     "Gmadlobt. Dzalian madlieri var. — Thank you. I am very grateful."
    ]
   ],
   "qs": [
    {
     "q": "What does the visitor want?",
     "a": [
      "a visa extension",
      "to extend a visa",
      "to extend the visa"
     ]
    },
    {
     "q": "What drink is offered?",
     "a": [
      "coffee"
     ]
    },
    {
     "q": "To whom does A speak informally?",
     "a": [
      "Giorgi",
      "to Giorgi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are a student in Tbilisi and your visa is running out. Write 100–130 words in two parts: a formal letter to an office, asking for an extension, and an informal message to your friend Giorgi, asking him to come with you.",
   "sub": "Part one uses გთხოვთ and -თ forms throughout; part two uses შეგიძლია and short forms throughout.",
   "use": [
    "ვიზა",
    "დახმარება",
    "მადლიერი"
   ],
   "model": [
    "გამარჯობათ, ქალბატონო ნინო! როგორ ბრძანდებით? მე ამერიკელი სტუდენტი ვარ და თბილისში ვცხოვრობ. სამწუხაროდ, პრობლემა მაქვს: ჩემი ვიზა მომავალ კვირას მთავრდება, მე კი აქ კიდევ სამი თვე უნდა დავრჩე. გთხოვთ გააგრძელოთ ეს ვიზა. ყველა დოკუმენტი მაქვს. ხომ არ იცით, რომელ საათზე შემიძლია მოსვლა? ძალიან მადლიერი ვარ თქვენი რჩევის გამო. დიდი მადლობა! — გამარჯობა, გიორგი! როგორ ხარ? დახმარება მჭირდება. ხვალ ოფისში უნდა წავიდე, რადგან ახალი ვიზა მჭირდება. მე ქართულად კარგად ვერ ვლაპარაკობ და ცოტა მეშინია. შეგიძლია ხვალ ერთი საათი დამითმო? თუ გინდა, ჩემთან ერთად წამოდი. სხვა იდეა ხომ არ გაქვს? შემდეგ ერთად ყავა დავლიოთ! მე ათ საათზე სახლში ვიქნები და შენ დაგელოდები. თუ დრო არ გაქვს, დამირეკე დღეს. ხვალამდე!",
    "The same problem in two registers: ბრძანდებით, გთხოვთ and იცით to the office; ხარ, შეგიძლია and გაქვს to the friend."
   ]
  },
  "situations": [
   {
    "prompt": "Your close friend is busy at her desk. You need to talk to her for a moment: ask whether she can give you a minute.",
    "criteria": [
     "Uses informal შეგიძლია, not შეგიძლიათ",
     "The second verb is informal დამითმო, without -თ"
    ],
    "model": [
     "შეგიძლია ერთი წუთი დამითმო?",
     "Shegidzlia erti ts'uti damitmo? — Can you give me a minute?"
    ],
    "evidence": [
     "შეგიძლია ერთი წუთი დამითმო?",
     "Shegidzlia erti ts'uti damitmo? — Can you give me a minute? (to a friend)"
    ]
   },
   {
    "prompt": "Your brother has lost his wallet on a work trip. Ask his manager, whom you hardly know, whether he could lend your brother some money.",
    "criteria": [
     "Uses polite შეგიძლიათ",
     "The second verb is polite ასესხოთ, with -თ"
    ],
    "model": [
     "შეგიძლიათ ჩემს ძმას ფული ასესხოთ?",
     "Shegidzliat chems dzmas puli aseskhot? — Could you lend my brother some money?"
    ],
    "evidence": [
     "შეგიძლიათ ჩემს ძმას ფული ასესხოთ?",
     "Shegidzliat chems dzmas puli aseskhot? — Could you lend my brother some money? (polite)"
    ]
   },
   {
    "prompt": "You arrive at a conference and see an older professor you do not know. Find out tactfully from her where the meeting will be.",
    "criteria": [
     "Softens the question with ხომ არ",
     "Uses polite იცით, not იცი"
    ],
    "model": [
     "შეხვედრა სად იქნება ხომ არ იცით?",
     "Shekhvedra sad ikneba khom ar itsit? — Do you happen to know where the meeting will be?"
    ],
    "evidence": [
     "შეხვედრა სად იქნება ხომ არ იცით?",
     "Shekhvedra sad ikneba khom ar itsit? — Do you happen to know where the meeting will be? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "რამ გამოიწვია? cause and effect",
  "goal": "You can explain why something happened and what it led to, inside one sentence and across sentences.",
  "can": [
   "I can give a cause with the genitive and გამო or შედეგად.",
   "I can use “cause” as a verb: იწვევს in the present, გამოიწვია in the past.",
   "I can link a result to a whole sentence with რამაც."
  ],
  "words": [
   [
    "შედეგად",
    "as a result, as a result of",
    "adv",
    "shedegad"
   ],
   [
    "გამოიწვია",
    "caused",
    "v",
    "gamoits'via"
   ],
   [
    "იწვევს",
    "causes",
    "v",
    "ic̣vevs"
   ],
   [
    "რამაც",
    "which, and this (did something)",
    "conj",
    "ramats"
   ],
   [
    "რადგან",
    "because",
    "conj",
    "radgan"
   ],
   [
    "მიზეზი",
    "cause, reason",
    "n",
    "mizezi"
   ],
   [
    "ავარია",
    "crash, accident",
    "n",
    "avaria"
   ],
   [
    "აფეთქება",
    "explosion",
    "n",
    "apetkeba"
   ],
   [
    "უბედური შემთხვევა",
    "accident",
    "phrase",
    "ubeduri šemtxveva"
   ],
   [
    "მძღოლი",
    "driver",
    "n",
    "mʒɣoli"
   ],
   [
    "დაიღუპა",
    "died, was killed",
    "v",
    "daighup'a"
   ],
   [
    "დაზიანება",
    "injury, damage",
    "n",
    "dazianeba"
   ],
   [
    "ქმედება",
    "action, behaviour",
    "n",
    "kmedeba"
   ],
   [
    "ძებნა",
    "search",
    "n",
    "ʒebna"
   ],
   [
    "ტყე",
    "forest",
    "n",
    "ṭq̇e"
   ],
   [
    "ამიტომაც",
    "that is exactly why",
    "conj",
    "amiṭomac"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: გამო, შედეგად, იწვევს, რამაც",
   "summary": "Put the cause in the genitive before გამო: ტოქსინის მაღალი კონცენტრაციის გამო, “because of the high concentration of the toxin”.",
   "body": [
    "**გამო**, “because of”, follows a noun in the genitive: **წყალში თევზები ტოქსინის მაღალი კონცენტრაციის გამო ხშირად იღუპებიან**. If the cause is a whole clause, start with **იმის გამო, რომ**: **იმის გამო, რომ ცოლიანი კაცია, მან მომავალზე უნდა იფიქროს**.",
    "**შედეგად** also follows a genitive and means “as a result of”: უბედური შემთხვევ**ის შედეგად**. Alone at the start of a sentence it looks back and means “as a result”: **შედეგად დაიღუპა ჩვიდმეტი ადამიანი**, “as a result seventeen people died”.",
    "The verb “cause” changes its cases with the tense. In the present the result takes -ს: **ასეთი ქმედება განხეთქილებას იწვევს**, “such behaviour causes a rift”. In the past the cause takes the ergative (-მ or -მა) and the result is in its basic form: **აფეთქება გაზის გაჟონვამ გამოიწვია**, “a gas leak caused the explosion”.",
    "**რამაც** lets a whole sentence be the cause: **ძებნა იმავე ცუდმა ამინდმა შეაფერხა, რამაც მიწაზე დაშვების შეწყვეტა გამოიწვია**. It is the ergative of რაც, which is why it goes with the past გამოიწვია. For a simple “because” use **რადგან**: **ხე ძალიან ძვირი ღირდა, რადგან დიდი ტყეები არ არსებობდა**."
   ],
   "ex": [
    [
     "წყალში თევზები ტოქსინის მაღალი კონცენტრაციის გამო ხშირად იღუპებიან.",
     "Ts'q'alshi tevzebi t'oksinis maghali k'ontsent'ratsiis gamo khshirad ighup'ebian. — Fish in the water often die because of the high concentration of the toxin."
    ],
    [
     "იმის გამო, რომ ცოლიანი კაცია, მან მომავალზე უნდა იფიქროს.",
     "Imis gamo, rom tsoliani k'atsia, man momavalze unda ipikros. — As he is a married man, he has to think of the future."
    ],
    [
     "უმეტესად ლიდერებსა და დანარჩენ გუნდს შორის ასეთი ქმედება განხეთქილებას იწვევს.",
     "Umet'esad liderebsa da danarchen gunds shoris aseti kmedeba gankhetkilebas its'vevs. — Such behaviour mostly causes a rift between the leaders and the rest of the team."
    ],
    [
     "ძებნა იმავე ცუდმა ამინდმა შეაფერხა, რამაც მიწაზე დაშვების შეწყვეტა გამოიწვია.",
     "Dzebna imave tsudma amindma sheaperkha, ramats mits'aze dashvebis shets'q'vet'a gamoits'via. — The search was hampered by the same bad weather that had caused the landing to be aborted."
    ],
    [
     "მეცნიერების მოსაზრებით, აფეთქება, რომელიც დაჯახებამ გამოიწვია, ძალიან ძლიერი იყო.",
     "Metsnierebis mosazrebit, apetkeba, romelits dajakhebam gamoits'via, dzalian dzlieri iq'o. — In the scientists' view, the explosion that the collision caused was very powerful."
    ],
    [
     "ქანაანის მიწაზე ხე ძალიან ძვირი ღირდა, რადგან დიდი ტყეები არ არსებობდა.",
     "Kanaanis mits'aze khe dzalian dzviri ghirda, radgan didi t'q'eebi ar arsebobda. — In the land of Canaan wood was very expensive because there were no large forests."
    ]
   ],
   "drills": [
    [
     "Complete with “because of”: თევზები ტოქსინის … ხშირად იღუპებიან.",
     [
      "გამო",
      "თევზები ტოქსინის გამო ხშირად იღუპებიან."
     ]
    ],
    [
     "Complete with “causes” (present): ასეთი ქმედება განხეთქილებას …",
     [
      "იწვევს",
      "ასეთი ქმედება განხეთქილებას იწვევს."
     ]
    ],
    [
     "Complete with “caused” (past): აფეთქება გაზის გაჟონვამ …",
     [
      "გამოიწვია",
      "აფეთქება გაზის გაჟონვამ გამოიწვია."
     ]
    ],
    [
     "Complete with “because” (one word): ხე ძალიან ძვირი ღირდა, … დიდი ტყეები არ არსებობდა.",
     [
      "რადგან",
      "ვინაიდან",
      "ხე ძალიან ძვირი ღირდა, რადგან დიდი ტყეები არ არსებობდა."
     ]
    ],
    [
     "Say in Georgian, starting with “as a result”: As a result seventeen people died.",
     [
      "შედეგად დაიღუპა ჩვიდმეტი ადამიანი.",
      "შედეგად ჩვიდმეტი ადამიანი დაიღუპა."
     ]
    ]
   ],
   "mistake": [
    "აფეთქება გაზის გაჟონვა გამოიწვია.",
    "აფეთქება გაზის გაჟონვამ გამოიწვია.",
    "With the past გამოიწვია the cause needs the ergative ending -მ."
   ]
  },
  "dialogue": {
   "title": "ავარია გზაზე",
   "lines": [
    [
     "A",
     "რატომ დაიგვიანე? რა მოხდა?",
     "Rat'om daigviane? Ra mokhda? — Why were you late? What happened?"
    ],
    [
     "B",
     "გზაზე ავარია მოხდა.",
     "Gzaze avaria mokhda. — There was a crash on the road."
    ],
    [
     "A",
     "რა იყო მიზეზი?",
     "Ra iq'o mizezi? — What was the cause?"
    ],
    [
     "B",
     "ცუდი ამინდი. თოვლის გამო მძღოლმა გზა ვერ დაინახა.",
     "Tsudi amindi. Tovlis gamo mdzgholma gza ver dainakha. — Bad weather. Because of the snow the driver could not see the road."
    ],
    [
     "A",
     "ვინმე დაიღუპა?",
     "Vinme daighup'a? — Did anyone die?"
    ],
    [
     "B",
     "არა, არავინ დაშავებულა. მძღოლს დაზიანებები არ მიუღია.",
     "Ara, aravin dashavebula. Mdzghols dazianebebi ar miughia. — No, nobody was hurt. The driver was not injured."
    ],
    [
     "A",
     "და გზა?",
     "Da gza? — And the road?"
    ],
    [
     "B",
     "გზა დროებით გადაკეტილი იყო. ამიტომაც დავიგვიანე.",
     "Gza droebit gadak'et'ili iq'o. Amit'omats davigviane. — The road was temporarily closed. That is exactly why I was late."
    ]
   ],
   "qs": [
    {
     "q": "What was the cause of the crash?",
     "a": [
      "bad weather",
      "the weather",
      "snow"
     ]
    },
    {
     "q": "Was the driver injured?",
     "a": [
      "no",
      "no, the driver was not injured"
     ]
    },
    {
     "q": "Why was B late?",
     "a": [
      "the road was closed",
      "the road was temporarily closed",
      "because of the crash"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "საგრძნობლად გაიზარდა: data and trends",
  "goal": "You can present figures, shares and changes over time precisely.",
  "can": [
   "I can give limits and ranges: ოთხ მილიონზე მეტი, 150-დან 200-მდე.",
   "I can express shares: ქვეყნის ოცი პროცენტი, ერთი მესამედი, უმეტესი ნაწილი.",
   "I can describe a trend: უკანასკნელი 20 წლის განმავლობაში საგრძნობლად გაიზარდა."
  ],
  "words": [
   [
    "პროცენტი",
    "per cent",
    "n",
    "ṗrocenṭi"
   ],
   [
    "მესამედი",
    "a third",
    "n",
    "mesamedi"
   ],
   [
    "უმეტესი ნაწილი",
    "the greater part, most",
    "phrase",
    "umet'esi nats'ili"
   ],
   [
    "საშუალოდ",
    "on average",
    "adv",
    "sashualod"
   ],
   [
    "შეადგენს",
    "amounts to, makes up",
    "v",
    "sheadgens"
   ],
   [
    "გაიზარდა",
    "grew, increased",
    "v",
    "gaizarda"
   ],
   [
    "საგრძნობლად",
    "considerably, noticeably",
    "adv",
    "sagrdznoblad"
   ],
   [
    "რაოდენობა",
    "quantity, number",
    "n",
    "raodenoba"
   ],
   [
    "მოსახლეობა",
    "population",
    "n",
    "mosaxleoba"
   ],
   [
    "უმუშევარი",
    "unemployed",
    "adj",
    "umuševari"
   ],
   [
    "დასაქმებული",
    "employed",
    "adj",
    "dasakmebuli"
   ],
   [
    "უკანასკნელი",
    "last, most recent",
    "adj",
    "uḳanasḳneli"
   ],
   [
    "ფართობი",
    "area",
    "n",
    "partobi"
   ],
   [
    "სიჩქარე",
    "speed",
    "n",
    "sičkare"
   ],
   [
    "გაყიდვები",
    "sales",
    "n",
    "gaq'idvebi"
   ],
   [
    "მონაცემები",
    "data, figures",
    "n",
    "monacemebi"
   ]
  ],
  "grammar": {
   "title": "Reporting figures: -ზე მეტი, -მდე, შეადგენს, გაიზარდა",
   "summary": "Add -ზე მეტი to a number for “more than”: ოთხ მილიონზე მეტი ადამიანი, “more than four million people”.",
   "body": [
    "For “more than”, add **-ზე** to the number and follow it with **მეტი**: **რომში დაკრძალვას ოთხ მილიონზე მეტი ადამიანი ესწრებოდა**. The noun stays singular after a number, and so does the verb: ადამიანი ესწრებოდა.",
    "**-მდე** sets an upper limit, “up to” or “close to”: **200-მდე ადამიანმა**. With **-დან** it gives a range: **150-დან 200-მდე ასლი გაკეთდა**, “between 150 and 200 copies were made”. **დაახლოებით** before the figure means “about”: **დაახლოებით ერთი მესამედი**.",
    "The whole goes in the genitive and the share follows it: **ვენესუელელების 18%**, **უმუშევართა უმეტესი ნაწილი**, “most of the unemployed”. The verb agrees with the share, so it is singular: **18% უმუშევარია**. The ending -თა in უმუშევართა is an old genitive plural that written Georgian keeps in set expressions about groups of people.",
    "**შეადგენს**, “amounts to”, takes its figure in the dative: **ქარის სიჩქარე ამ ეტაპზე შეადგენს 105 მილს საათში**. For a trend, name the period, then the degree, then the verb: **უკანასკნელი 20 წლის განმავლობაში … საგრძნობლად გაიზარდა …**. For an average, use **საშუალოდ**: **ძაღლი ცოცხლობს საშუალოდ ათ წელს**."
   ],
   "ex": [
    [
     "რომში დაკრძალვას ოთხ მილიონზე მეტი ადამიანი ესწრებოდა.",
     "Romshi dak'rdzalvas otkh milionze met'i adamiani ests'reboda. — More than four million people attended the funeral in Rome."
    ],
    [
     "ღამის განმავლობაში 150-დან 200-მდე ასლი გაკეთდა, დღეს ისინი ცნობილია როგორც „დუნლაპის პლაკატები“.",
     "Ghamis ganmavlobashi 150-dan 200-mde asli gak'etda, dghes isini tsnobilia rogorts \"dunlap'is p'lak'at'ebi\". — Through the night between 150 and 200 copies were made; today they are known as the \"Dunlap broadsides\"."
    ],
    [
     "ვენესუელელების 18% უმუშევარია და უმუშევართა უმეტესი ნაწილი ჩრდილოვან ეკონომიკაშია დასაქმებული.",
     "Venesuelelebis 18% umushevaria da umushevarta umet'esi nats'ili chrdilovan ek'onomik'ashia dasakmebuli. — 18% of Venezuelans are unemployed, and most of the unemployed work in the informal economy."
    ],
    [
     "სუნდარბანი 3,850 კმ² ფართობია, რომლის დაახლოებით ერთი მესამედი წყლით/ჭაობით არის დაფარული.",
     "Sundarbani 3,850 k'm² partobia, romlis daakhloebit erti mesamedi ts'q'lit/ch'aobit aris daparuli. — The Sundarbans are an area of 3,850 km², about one third of which is covered by water or marsh."
    ],
    [
     "უკანასკნელი 20 წლის განმავლობაში შარლოტის ზემო ნაწილში საგრძნობლად გაიზარდა ბავშვებისთვის შესაფერისი პირობების რაოდენობა.",
     "Uk'anask'neli 20 ts'lis ganmavlobashi sharlot'is zemo nats'ilshi sagrdznoblad gaizarda bavshvebistvis shesaperisi p'irobebis raodenoba. — Over the last 20 years the number of child-friendly facilities in Uptown Charlotte has grown considerably."
    ],
    [
     "ძაღლი ცოცხლობს საშუალოდ ათ წელს.",
     "Dzaghli tsotskhlobs sashualod at ts'els. — A dog lives ten years on average."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: A dog lives ten years on average.",
     [
      "ძაღლი ცოცხლობს საშუალოდ ათ წელს.",
      "ძაღლი საშუალოდ ათ წელს ცოცხლობს."
     ]
    ],
    [
     "Say in Georgian: more than four million people",
     [
      "ოთხ მილიონზე მეტი ადამიანი"
     ]
    ],
    [
     "Complete with “amounts to”: ქარის სიჩქარე … 105 მილს საათში.",
     [
      "შეადგენს",
      "ქარის სიჩქარე შეადგენს 105 მილს საათში."
     ]
    ],
    [
     "Say in Georgian: twenty per cent of my country",
     [
      "ჩემი ქვეყნის ოცი პროცენტი"
     ]
    ],
    [
     "Complete with “grew considerably” (two words): უკანასკნელი 20 წლის განმავლობაში გაყიდვები …",
     [
      "საგრძნობლად გაიზარდა",
      "უკანასკნელი 20 წლის განმავლობაში გაყიდვები საგრძნობლად გაიზარდა."
     ]
    ]
   ],
   "mistake": [
    "ოთხ მილიონზე მეტი ადამიანები",
    "ოთხ მილიონზე მეტი ადამიანი",
    "After a number the noun stays singular."
   ]
  },
  "dialogue": {
   "title": "რას აჩვენებს მონაცემები?",
   "lines": [
    [
     "A",
     "რას აჩვენებს ახალი მონაცემები?",
     "Ras achvenebs akhali monatsemebi? — What do the new data show?"
    ],
    [
     "B",
     "უკანასკნელი ათი წლის განმავლობაში გაყიდვები საგრძნობლად გაიზარდა.",
     "Uk'anask'neli ati ts'lis ganmavlobashi gaq'idvebi sagrdznoblad gaizarda. — Over the last ten years sales have grown considerably."
    ],
    [
     "A",
     "რამდენი პროცენტით?",
     "Ramdeni p'rotsent'it? — By how many per cent?"
    ],
    [
     "B",
     "დაახლოებით ოცი პროცენტით.",
     "Daakhloebit otsi p'rotsent'it. — By about twenty per cent."
    ],
    [
     "A",
     "და რამდენი ადამიანია უმუშევარი?",
     "Da ramdeni adamiania umushevari? — And how many people are unemployed?"
    ],
    [
     "B",
     "მოსახლეობის ათი პროცენტი. უმეტესი ნაწილი ახალგაზრდაა.",
     "Mosakhleobis ati p'rotsent'i. Umet'esi nats'ili akhalgazrdaa. — Ten per cent of the population. Most of them are young."
    ],
    [
     "A",
     "ეს ძალიან ბევრია.",
     "Es dzalian bevria. — That is a great many."
    ],
    [
     "B",
     "კი, მაგრამ მონაცემები ჯერ საბოლოო არ არის.",
     "K'i, magram monatsemebi jer saboloo ar aris. — Yes, but the data are not final yet."
    ]
   ],
   "qs": [
    {
     "q": "By how much did sales grow?",
     "a": [
      "about twenty per cent",
      "about 20%",
      "20 per cent"
     ]
    },
    {
     "q": "What share of the population is unemployed?",
     "a": [
      "ten per cent",
      "10%"
     ]
    },
    {
     "q": "Are the data final?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a report of 120–150 words on a town or a company, using invented figures that you present as an example: population, work, sales, one trend over several years, and how certain the data are.",
   "sub": "Limits with -ზე მეტი or -მდე, at least two shares, a trend with საგრძნობლად, and one sentence about the limits of the data.",
   "use": [
    "მოსახლეობა",
    "გაიზარდა",
    "მონაცემები"
   ],
   "model": [
    "ეს მაგალითი პატარა ქალაქის შესახებ არის. ქალაქის მოსახლეობა დაახლოებით ოცი ათასი ადამიანია. უკანასკნელი ათი წლის განმავლობაში მოსახლეობა საგრძნობლად გაიზარდა, რადგან ქალაქში ახალი ქარხანა გაიხსნა. დღეს ქარხანაში ათასზე მეტი ადამიანი მუშაობს. მოსახლეობის დაახლოებით ერთი მესამედი პატარა მაღაზიებში და სასტუმროებში არის დასაქმებული. უმუშევარი ადამიანების რაოდენობა კი ათ პროცენტს შეადგენს. მათი უმეტესი ნაწილი ახალგაზრდაა. რაც შეეხება ბიზნესს, გაყიდვები ყოველ წელს საშუალოდ ხუთი პროცენტით იზრდება. ერთი მხრივ, ეს კარგი შედეგია: ხალხს მეტი ფული აქვს და ქალაქში მეტი ტურისტი ჩამოდის. მეორე მხრივ, ბინის ფასი ძალიან მაღალია და ბევრი ოჯახი ქალაქის ცენტრში ვეღარ ცხოვრობს. გარდა ამისა, გზებზე უფრო მეტი მანქანაა, ვიდრე ათი წლის წინ. ეს მონაცემები საბოლოო არ არის, რადგან ზოგიერთი ინფორმაცია ძველია. მიუხედავად ამისა, ცხადია, რომ ქალაქი სწრაფად იზრდება. ამრიგად, მთავრობამ ახალი სახლების და ახალი გზების შესახებ უნდა იფიქროს.",
    "Each figure has its whole in the genitive, the trend has a period and a degree, and the writer says how far the data can be trusted."
   ]
  }
 },
 {
  "level": "C1",
  "title": "მოწმეების თქმით: reporting your sources",
  "goal": "You can report information from people, agencies and studies and show that the claim is theirs, not yours.",
  "can": [
   "I can name a source with the genitive: მოწმეების თქმით, პოლიციის განცხადებით.",
   "I can refer to documents and studies: კვლევის თანახმად, მონაცემის მიხედვით.",
   "I can report without a named source: როგორც ამბობენ, ვრცელდება ინფორმაცია, რომ …"
  ],
  "words": [
   [
    "თქმით",
    "according to (what someone says)",
    "postp",
    "tkmit"
   ],
   [
    "განცხადებით",
    "according to the statement of",
    "postp",
    "gantskhadebit"
   ],
   [
    "ცნობით",
    "according to the report of",
    "postp",
    "tsnobit"
   ],
   [
    "ინფორმაციით",
    "according to the information of",
    "postp",
    "inpormatsiit"
   ],
   [
    "თანახმად",
    "in accordance with, according to",
    "postp",
    "tanaxmad"
   ],
   [
    "მიხედვით",
    "according to, on the basis of",
    "postp",
    "mixedvit"
   ],
   [
    "ვრცელდება",
    "is spreading, is being circulated",
    "v",
    "vrtseldeba"
   ],
   [
    "მოწმე",
    "witness",
    "n",
    "moc̣me"
   ],
   [
    "წარმომადგენელი",
    "representative",
    "n",
    "c̣armomadgeneli"
   ],
   [
    "კვლევა",
    "study, research",
    "n",
    "ḳvleva"
   ],
   [
    "პოლიცია",
    "police",
    "n",
    "ṗolicia"
   ],
   [
    "ოფიციალური",
    "official",
    "adj",
    "opicialuri"
   ],
   [
    "დადასტურებული",
    "confirmed",
    "adj",
    "dadast'urebuli"
   ],
   [
    "საბოლოო",
    "final",
    "adj",
    "saboloo"
   ],
   [
    "უცნობია",
    "is unknown",
    "v",
    "utsnobia"
   ],
   [
    "სავარაუდოდ",
    "presumably",
    "adv",
    "savaraudod"
   ]
  ],
  "grammar": {
   "title": "Attributing information: თქმით, განცხადებით, თანახმად",
   "summary": "Put the source in the genitive and add a word such as თქმით: მოწმეების თქმით, “according to witnesses”.",
   "body": [
    "For what people say, use the genitive plus **თქმით** (literally “by the saying of”): **ოფიციალური წარმომადგენლების თქმით, საიუბილეო ღონისძიება უფრო მოგვიანებით იყო დაგეგმილი**. With a pronoun it is **მისი თქმით**, “according to him or her”.",
    "For institutions, choose the noun that fits the kind of message: **განცხადებით** for a statement (**პოლიციის განცხადებით**), **ცნობით** for a report or notice (**ცენტრის ცნობით**), **ინფორმაციით** for information received (**არსებული ინფორმაციით**, “according to the information available”). All of them are instrumentals in -ით, and the source stands before them.",
    "For documents, figures and studies use **მიხედვით** or **თანახმად**: **ზოგიერთი მონაცემის მიხედვით**, **ზოგიერთი კვლევის თანახმად**. They point to a text or a set of data rather than to a speaker.",
    "If the source is not named, Georgian uses a “they” verb with no subject: **როგორც ამბობენ**, “as they say”, or the passive **ვრცელდება ინფორმაცია, რომ …**, “it is reported that …”. Add **სავარაუდოდ**, “presumably”, when even the source is not sure, as in **როგორც პოლიციაში განაცხადეს, … სავარაუდოდ … ბრალდებას არ წაუყენებენ**."
   ],
   "ex": [
    [
     "ოფიციალური წარმომადგენლების თქმით, საიუბილეო ღონისძიება უფრო მოგვიანებით იყო დაგეგმილი.",
     "Opitsialuri ts'armomadgenlebis tkmit, saiubileo ghonisdzieba upro mogvianebit iq'o dagegmili. — According to official representatives, the anniversary event had been planned for a later date."
    ],
    [
     "აშშ-ის ქარიშხლების ეროვნული ცენტრის (NHC) განცხადებით, ამ დროისთვის ქარიშხალი ჯერი ხმელეთისთვის საფრთხეს არ წარმოადგენს.",
     "Ashsh-is karishkhlebis erovnuli tsent'ris (NHC) gantskhadebit, am droistvis karishkhali jeri khmeletistvis saprtkhes ar ts'armoadgens. — According to the US National Hurricane Center (NHC), at this point Hurricane Jerry poses no threat to land."
    ],
    [
     "გარდა ამისა, წყნარი ოკეანის ცუნამის გამაფრთხილებელი ცენტრის ცნობით, ცუნამის არანაირი ნიშნები არ დაფიქსირებულა.",
     "Garda amisa, ts'q'nari ok'eanis tsunamis gamaprtkhilebeli tsent'ris tsnobit, tsunamis aranairi nishnebi ar dapiksirebula. — In addition, according to the Pacific Tsunami Warning Center, no signs of a tsunami were recorded."
    ],
    [
     "არსებული ინფორმაციით, მაკბეტის ქუჩაზე მდებარე საცხოვრებელი სახლის ბინის აფეთქება გაზის გაჟონვამ გამოიწვია.",
     "Arsebuli inpormatsiit, mak'bet'is kuchaze mdebare satskhovrebeli sakhlis binis apetkeba gazis gazhonvam gamoits'via. — According to the available information, a gas leak caused the explosion in a flat on Macbeth Street."
    ],
    [
     "მისი თქმით, ზოგიერთი კვლევის თანახმად, სანამ დაავადება გლობალურ ეპიდემიას გამოიწვევს ის ნაკლებად ლეტალური უნდა გახდეს.",
     "Misi tkmit, zogierti k'vlevis tanakhmad, sanam daavadeba globalur ep'idemias gamoits'vevs is nak'lebad let'aluri unda gakhdes. — According to him, some studies suggest that a disease must become less lethal before it causes a global epidemic."
    ],
    [
     "ვრცელდება ინფორმაცია, რომ დაახლოებით 9400 სახლს რეგიონში არ მიეწოდება წყალი, ხოლო დაახლოებით 100 სახლს კი არ მიეწოდება ელექტროენერგია.",
     "Vrtseldeba inpormatsia, rom daakhloebit 9400 sakhls regionshi ar miets'odeba ts'q'ali, kholo daakhloebit 100 sakhls k'i ar miets'odeba elekt'roenergia. — It is reported that some 9,400 homes in the region have no water supply and about 100 have no electricity."
    ]
   ],
   "drills": [
    [
     "Say in Georgian, with თქმით: according to witnesses",
     [
      "მოწმეების თქმით"
     ]
    ],
    [
     "Say in Georgian, with თქმით: according to him",
     [
      "მისი თქმით"
     ]
    ],
    [
     "Say in Georgian, with განცხადებით: according to the police statement",
     [
      "პოლიციის განცხადებით"
     ]
    ],
    [
     "Say in Georgian, with არსებული: according to the available information",
     [
      "არსებული ინფორმაციით"
     ]
    ],
    [
     "Complete with “according to” (for studies): ზოგიერთი კვლევის …",
     [
      "თანახმად",
      "მიხედვით",
      "ზოგიერთი კვლევის თანახმად"
     ]
    ],
    [
     "Say in Georgian, with ამბობენ: as they say, reportedly",
     [
      "როგორც ამბობენ"
     ]
    ]
   ],
   "mistake": [
    "მოწმეები თქმით",
    "მოწმეების თქმით",
    "The source stands in the genitive before თქმით."
   ]
  },
  "dialogue": {
   "title": "რა არის დადასტურებული?",
   "lines": [
    [
     "A",
     "რა მოხდა ქალაქის ცენტრში?",
     "Ra mokhda kalakis tsent'rshi? — What happened in the city centre?"
    ],
    [
     "B",
     "არსებული ინფორმაციით, აფეთქება იყო.",
     "Arsebuli inpormatsiit, apetkeba iq'o. — According to the available information, there was an explosion."
    ],
    [
     "A",
     "ვინ თქვა ეს?",
     "Vin tkva es? — Who said that?"
    ],
    [
     "B",
     "მოწმეების თქმით, აფეთქება ძალიან ძლიერი იყო.",
     "Mots'meebis tkmit, apetkeba dzalian dzlieri iq'o. — According to witnesses, the explosion was very powerful."
    ],
    [
     "A",
     "და პოლიცია რას ამბობს?",
     "Da p'olitsia ras ambobs? — And what do the police say?"
    ],
    [
     "B",
     "პოლიციის განცხადებით, არავინ დაშავებულა.",
     "P'olitsiis gantskhadebit, aravin dashavebula. — According to the police statement, nobody was hurt."
    ],
    [
     "A",
     "რა იყო მიზეზი?",
     "Ra iq'o mizezi? — What was the cause?"
    ],
    [
     "B",
     "სავარაუდოდ, გაზი. მაგრამ ეს ჯერ არ არის დადასტურებული.",
     "Savaraudod, gazi. Magram es jer ar aris dadast'urebuli. — Presumably gas. But that has not been confirmed yet."
    ]
   ],
   "qs": [
    {
     "q": "Who said the explosion was very powerful?",
     "a": [
      "witnesses",
      "the witnesses"
     ]
    },
    {
     "q": "Who said that nobody was hurt?",
     "a": [
      "the police",
      "police"
     ]
    },
    {
     "q": "What is not confirmed yet?",
     "a": [
      "the cause",
      "that it was gas",
      "gas"
     ]
    }
   ]
  },
  "text": {
   "title": "აფეთქება ქალაქის ცენტრში",
   "kind": "Article",
   "paras": [
    [
     "არსებული ინფორმაციით, დღეს დილით ქალაქის ცენტრში აფეთქება მოხდა. მოწმეების თქმით, ქუჩაზე ამ დროს ბევრი ადამიანი იყო.",
     "Arsebuli inpormatsiit, dghes dilit kalakis tsent'rshi apetkeba mokhda. Mots'meebis tkmit, kuchaze am dros bevri adamiani iq'o. — According to the available information, an explosion occurred in the city centre this morning. According to witnesses, there were many people in the street at the time."
    ],
    [
     "პოლიციის განცხადებით, სამი ადამიანი დაშავდა. ოფიციალური წარმომადგენლების თქმით, აფეთქება სავარაუდოდ გაზის გაჟონვამ გამოიწვია.",
     "P'olitsiis gantskhadebit, sami adamiani dashavda. Opitsialuri ts'armomadgenlebis tkmit, apetkeba savaraudod gazis gazhonvam gamoits'via. — According to the police statement, three people were injured. According to official representatives, the explosion was presumably caused by a gas leak."
    ],
    [
     "ვრცელდება ინფორმაცია, რომ დაახლოებით 100 სახლს არ მიეწოდება ელექტროენერგია. ზოგიერთი მონაცემის მიხედვით, რიცხვი უფრო დიდია, მაგრამ საბოლოო რაოდენობა ჯერ უცნობია.",
     "Vrtseldeba inpormatsia, rom daakhloebit 100 sakhls ar miets'odeba elekt'roenergia. Zogierti monatsemis mikhedvit, ritskhvi upro didia, magram saboloo raodenoba jer utsnobia. — It is reported that about 100 homes have no electricity. According to some figures the number is higher, but the final count is still unknown."
    ]
   ],
   "qs": [
    {
     "q": "Who gave the number of injured people?",
     "a": [
      "the police",
      "police"
     ]
    },
    {
     "q": "What presumably caused the explosion?",
     "a": [
      "a gas leak",
      "gas leak",
      "gas"
     ]
    },
    {
     "q": "Is the final number of homes known?",
     "a": [
      "no",
      "not yet",
      "it is unknown"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ხელი, თავი, ყურადღება: fixed expressions",
  "goal": "You can use common noun-and-verb expressions of educated Georgian with the right cases.",
  "can": [
   "I can say that something hinders or helps: ხელს უშლის, ხელი შეუწყო.",
   "I can use expressions with თავი and ყურადღება: თავი გაართვა, ყურადღება მიიპყრო.",
   "I can talk about influence and decisions: გავლენა მოახდინა, გადაწყვეტილებას მივიღებთ."
  ],
  "words": [
   [
    "ხელს უშლის",
    "hinders, prevents",
    "phrase",
    "khels ushlis"
   ],
   [
    "ხელი შეუწყო",
    "helped, promoted",
    "phrase",
    "kheli sheuts'q'o"
   ],
   [
    "ხელი მოაწერა",
    "signed",
    "phrase",
    "kheli moats'era"
   ],
   [
    "გაართვი თავი",
    "you coped, you handled it",
    "phrase",
    "gaartvi tavi"
   ],
   [
    "თავს იკავებს",
    "holds back, refrains",
    "phrase",
    "tavs ik'avebs"
   ],
   [
    "ყურადღება მიიპყრო",
    "attracted attention",
    "phrase",
    "q'uradgheba miip'q'ro"
   ],
   [
    "ყურადღება მიაქციეთ",
    "pay attention (polite or plural)",
    "phrase",
    "q'uradgheba miaktsiet"
   ],
   [
    "გავლენა მოახდინა",
    "had an influence",
    "phrase",
    "gavlena moakhdina"
   ],
   [
    "გადაწყვეტილება",
    "decision",
    "n",
    "gadac̣q̇veṭileba"
   ],
   [
    "მცდელობა",
    "attempt",
    "n",
    "mcdeloba"
   ],
   [
    "კანონპროექტი",
    "bill, draft law",
    "n",
    "ḳanonṗroekṭi"
   ],
   [
    "განათლება",
    "education",
    "n",
    "ganatleba"
   ],
   [
    "კულტურა",
    "culture",
    "n",
    "ḳulṭura"
   ],
   [
    "ვებგვერდი",
    "website",
    "n",
    "vebgverdi"
   ],
   [
    "რთული",
    "difficult, complex",
    "adj",
    "rtuli"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions with ხელი, თავი, ყურადღება and გავლენა",
   "summary": "Some nouns and verbs form one meaning together: ძალიან გამოცდილად გაართვი თავი, “you handled that very skilfully”.",
   "body": [
    "With **ხელი**, “hand”: **ხელს უშლის** is “hinders”, **ხელს უწყობს** is “helps, promotes”, and **ხელი მოაწერა** is “signed”. What is hindered, promoted or signed takes the dative: **ხელს უშლიდა … მცდელობას**, “hampered the attempt”; **ხელი მოაწერა კანონპროექტს**, “signed the bill”.",
    "The noun inside the expression behaves like an ordinary object. In the present and imperfect it is in the dative, **ხელს** უშლის; in the aorist it is in its basic form, **ხელი** შეუწყო, **ხელი** მოაწერა. So the same expression has two looks.",
    "With **თავი**, “head, self”: **გაართვი თავი** means “you coped with it”, and **თავს იკავებს** means “he or she holds back”: **ტომი თავს იკავებს რომ მერის ესტუმროს საავადმყოფოში**.",
    "With **ყურადღება**, “attention”, the verb decides the direction. **ყურადღება მიიპყრო** is “attracted attention”: **დიდი ყურადღება მიიპყრეს ამ ვებგვერდებმა**. **ყურადღება მიაქციეთ** is “pay attention”. **გავლენა მოახდინა**, “had an influence”, takes **-ზე**: **სამოსზე დიდი გავლენა მოახდინა**, “had a great influence on dress”. And a decision is “received”: **გადაწყვეტილებას მივიღებთ**."
   ],
   "ex": [
    [
     "ცუდი ამინდი და რთული რელიეფი ხელს უშლიდა ავარიის ადგილის აღმოჩენის მცდელობას.",
     "Tsudi amindi da rtuli reliepi khels ushlida avariis adgilis aghmochenis mtsdelobas. — Bad weather and difficult terrain hampered the attempt to find the crash site."
    ],
    [
     "ძალიან გამოცდილად გაართვი თავი.",
     "Dzalian gamotsdilad gaartvi tavi. — You handled that very skilfully."
    ],
    [
     "ტომი თავს იკავებს რომ მერის ესტუმროს საავადმყოფოში.",
     "T'omi tavs ik'avebs rom meris est'umros saavadmq'oposhi. — Tom is hesitant to visit Mary in the hospital."
    ],
    [
     "დიდი ყურადღება მიიპყრეს ამ ვებგვერდებმა, განსაკუთრებით კი განათლების სფეროში.",
     "Didi q'uradgheba miip'q'res am vebgverdebma, gansak'utrebit k'i ganatlebis speroshi. — These websites attracted a lot of attention, especially in the field of education."
    ],
    [
     "პირველად ბიზანტიურმა კულტურამ აღმოსავლეთში სამოსზე დიდი გავლენა მოახდინა.",
     "P'irvelad bizant'iurma k'ult'uram aghmosavletshi samosze didi gavlena moakhdina. — At first Byzantine culture had a great influence on dress in the east."
    ],
    [
     "ჩვენ დაველაპარაკებით ტომს და გადაწყვეტილებას მივიღებთ.",
     "Chven davelap'arak'ebit t'oms da gadats'q'vet'ilebas mivighebt. — We will talk to Tom and make a decision."
    ]
   ],
   "drills": [
    [
     "Tell a friend: You handled that very skilfully.",
     [
      "ძალიან გამოცდილად გაართვი თავი.",
      "შენ ძალიან გამოცდილად გაართვი თავი."
     ]
    ],
    [
     "Complete with “hampered”, two words: ცუდი ამინდი … მცდელობას.",
     [
      "ხელს უშლიდა",
      "ცუდი ამინდი ხელს უშლიდა მცდელობას."
     ]
    ],
    [
     "Complete with “signed”, two words: გუბერნატორმა … კანონპროექტს.",
     [
      "ხელი მოაწერა",
      "გუბერნატორმა ხელი მოაწერა კანონპროექტს."
     ]
    ],
    [
     "Complete with “had a great influence”, three words: ბიზანტიურმა კულტურამ სამოსზე …",
     [
      "დიდი გავლენა მოახდინა",
      "ბიზანტიურმა კულტურამ სამოსზე დიდი გავლენა მოახდინა."
     ]
    ],
    [
     "Say in Georgian: We will talk to Tom and make a decision.",
     [
      "ჩვენ დაველაპარაკებით ტომს და გადაწყვეტილებას მივიღებთ.",
      "დაველაპარაკებით ტომს და გადაწყვეტილებას მივიღებთ.",
      "ტომს დაველაპარაკებით და გადაწყვეტილებას მივიღებთ."
     ]
    ]
   ],
   "mistake": [
    "გუბერნატორმა ხელს მოაწერა კანონპროექტს.",
    "გუბერნატორმა ხელი მოაწერა კანონპროექტს.",
    "In the aorist the noun of the expression is in its basic form: ხელი, not ხელს."
   ]
  },
  "dialogue": {
   "title": "ახალი ვებგვერდი",
   "lines": [
    [
     "A",
     "შენმა ვებგვერდმა დიდი ყურადღება მიიპყრო!",
     "Shenma vebgverdma didi q'uradgheba miip'q'ro! — Your website has attracted a lot of attention!"
    ],
    [
     "B",
     "მადლობა. ეს ძალიან რთული სამუშაო იყო.",
     "Madloba. Es dzalian rtuli samushao iq'o. — Thank you. It was a very difficult job."
    ],
    [
     "A",
     "შენ ძალიან გამოცდილად გაართვი თავი. რა გინდა ახლა?",
     "Shen dzalian gamotsdilad gaartvi tavi. Ra ginda akhla? — You handled it very skilfully. What do you want now?"
    ],
    [
     "B",
     "მინდა, რომ ვებგვერდმა განათლებას ხელი შეუწყოს.",
     "Minda, rom vebgverdma ganatlebas kheli sheuts'q'os. — I want the website to promote education."
    ],
    [
     "A",
     "და რა გიშლის ხელს?",
     "Da ra gishlis khels? — And what is hindering you?"
    ],
    [
     "B",
     "ფული არ მაქვს. ბანკი ჯერ თავს იკავებს.",
     "Puli ar makvs. Bank'i jer tavs ik'avebs. — I have no money. The bank is holding back for now."
    ],
    [
     "A",
     "როდის მიიღებს ბანკი გადაწყვეტილებას?",
     "Rodis miighebs bank'i gadats'q'vet'ilebas? — When will the bank make a decision?"
    ],
    [
     "B",
     "ხვალ. მათ დირექტორს უნდა დაველაპარაკო.",
     "Khval. Mat direkt'ors unda davelap'arak'o. — Tomorrow. I have to talk to their director."
    ]
   ],
   "qs": [
    {
     "q": "What does B want the website to promote?",
     "a": [
      "education"
     ]
    },
    {
     "q": "Who is holding back?",
     "a": [
      "the bank",
      "a bank"
     ]
    },
    {
     "q": "When will the decision be made?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ბევრი ფულის მქონე მოგზაური: compact written style",
  "goal": "You can read and build the long noun phrases of formal Georgian, where a participle replaces a relative clause.",
  "can": [
   "I can replace “who has” with მქონე: ბევრი ფულის მქონე მოგზაური.",
   "I can place something with მდებარე and link it with დაკავშირებული.",
   "I can name the doer before a participle with მიერ."
  ],
  "words": [
   [
    "მქონე",
    "having, who or which has",
    "adj",
    "mkone"
   ],
   [
    "მდებარე",
    "located, lying",
    "adj",
    "mdebare"
   ],
   [
    "მომუშავე",
    "working, who works",
    "adj",
    "momushave"
   ],
   [
    "დაკავშირებული",
    "connected, related",
    "adj",
    "daḳavširebuli"
   ],
   [
    "შეთავაზებული",
    "offered, proposed",
    "adj",
    "shetavazebuli"
   ],
   [
    "არსებული",
    "existing, available",
    "adj",
    "arsebuli"
   ],
   [
    "მოგზაური",
    "traveller",
    "n",
    "mogzauri"
   ],
   [
    "შემოსავალი",
    "income",
    "n",
    "šemosavali"
   ],
   [
    "ტერიტორია",
    "territory, area",
    "n",
    "t'erit'oria"
   ],
   [
    "საზღვარი",
    "border",
    "n",
    "sazɣvari"
   ],
   [
    "ფასი",
    "price",
    "n",
    "pasi"
   ],
   [
    "წესები",
    "rules",
    "n",
    "ts'esebi"
   ],
   [
    "კუნძული",
    "island",
    "n",
    "ḳunʒuli"
   ],
   [
    "აღმოსავლეთი",
    "east",
    "n",
    "aɣmosavleti"
   ]
  ],
  "grammar": {
   "title": "Participles in place of relative clauses: მქონე, მდებარე, დაკავშირებული",
   "summary": "A participle before the noun can replace a რომელიც clause: ბევრი ფულის მქონე მოგზაური, “a traveller who has a lot of money”.",
   "body": [
    "In speech you say “a traveller who has a lot of money” with რომელსაც … აქვს after the noun. Formal writing puts everything before the noun: the thing possessed in the genitive, then **მქონე**, then the noun: **ბევრი ფულის მქონე მოგზაურმა**, **დაბალი შემოსავლების მქონე ქვეყნებში**, “in low-income countries”.",
    "**მდებარე**, “located”, follows the place: **ნახევარკუნძულის სამხრეთით მდებარე ტერიტორიაა**, “it is the area lying south of the peninsula”. Because მქონე and მდებარე end in a vowel, they do not change for case: only the noun after them takes the ending.",
    "**დაკავშირებული**, “connected”, needs **-თან** on the word before it: **ფოტოგრაფიასთან დაკავშირებული წესები**, “the rules connected with photography”. **მომუშავე**, “working”, takes the place of work: **ავტოფარეხში მომუშავე პირმა**, “a person working in a garage”.",
    "With a past participle the doer stands in the genitive with **მიერ**: **სერ რიჩარდ ბრენსონის მიერ შეთავაზებული ფასი** is “the price offered by Sir Richard Branson”. To read such a phrase, find the last noun first (ფასი), then work backwards."
   ],
   "ex": [
    [
     "ბევრი ფულის მქონე მოგზაურმა შეიძლება მსოფლიოს გარშემო ფრენა მოინდომოს ბევრ ასეთ სასტუმროში ხანმოკლე დარჩენებით.",
     "Bevri pulis mkone mogzaurma sheidzleba msoplios garshemo prena moindomos bevr aset sast'umroshi khanmok'le darchenebit. — A traveller with a lot of money may want to fly round the world with short stays in many such hotels."
    ],
    [
     "უცხო ქვეყანაში, განსაკუთრებით კი დაბალი შემოსავლების მქონე ქვეყნებში, სადაც შრომითი ხარჯები დაბალია, სათვალის ღირებულება შესაძლოა უფრო იაფი იყოს.",
     "Utskho kveq'anashi, gansak'utrebit k'i dabali shemosavlebis mkone kveq'nebshi, sadats shromiti kharjebi dabalia, satvalis ghirebuleba shesadzloa upro iapi iq'os. — In a foreign country, especially in low-income countries where labour costs are low, glasses may be cheaper."
    ],
    [
     "გომა არის კონგოს დემოკრატიული რესპუბლიკის უკიდურეს აღმოსავლეთით მდებარე ქალაქი რუანდის საზღვართან.",
     "Goma aris k'ongos demok'rat'iuli resp'ublik'is uk'idures aghmosavletit mdebare kalaki ruandis sazghvartan. — Goma is a city lying in the far east of the Democratic Republic of the Congo, near the border with Rwanda."
    ],
    [
     "ჩვეულებრივ ფოტოგრაფიასთან დაკავშირებული წესები ასევე ვიდეოს გადაღებასაც ეხება, შესაძლოა უფრო მეტადაც კი.",
     "Chveulebriv pot'ograpiastan dak'avshirebuli ts'esebi aseve videos gadaghebasats ekheba, shesadzloa upro met'adats k'i. — The rules connected with ordinary photography also apply to video recording, perhaps even more so."
    ],
    [
     "ბანკის სახელმწიფოსთვის გადაცემამდე, უარყოფილი იყო სერ რიჩარდ ბრენსონის მიერ შეთავაზებული ფასი.",
     "Bank'is sakhelmts'ipostvis gadatsemamde, uarq'opili iq'o ser richard brensonis mier shetavazebuli pasi. — Before the bank was handed over to the state, the price offered by Sir Richard Branson had been rejected."
    ]
   ],
   "drills": [
    [
     "Say in Georgian, with მქონე: a traveller who has a lot of money",
     [
      "ბევრი ფულის მქონე მოგზაური"
     ]
    ],
    [
     "Say in Georgian, with მქონე: in low-income countries (countries having low incomes)",
     [
      "დაბალი შემოსავლების მქონე ქვეყნებში"
     ]
    ],
    [
     "Say in Georgian, with დაკავშირებული: the rules connected with photography",
     [
      "ფოტოგრაფიასთან დაკავშირებული წესები"
     ]
    ],
    [
     "Complete with “located”: რუანდის საზღვართან … ქალაქი",
     [
      "მდებარე",
      "რუანდის საზღვართან მდებარე ქალაქი"
     ]
    ],
    [
     "Complete with “by”: სერ რიჩარდ ბრენსონის … შეთავაზებული ფასი",
     [
      "მიერ",
      "სერ რიჩარდ ბრენსონის მიერ შეთავაზებული ფასი"
     ]
    ]
   ],
   "mistake": [
    "ბევრი ფული მქონე მოგზაური",
    "ბევრი ფულის მქონე მოგზაური",
    "The thing possessed stands in the genitive before მქონე."
   ]
  },
  "dialogue": {
   "title": "სტატია მოგზაურებისთვის",
   "lines": [
    [
     "A",
     "მე ახალ სტატიას ვწერ.",
     "Me akhal st'at'ias vts'er. — I am writing a new article."
    ],
    [
     "B",
     "ბევრი ფულის მქონე მოგზაურებისთვის?",
     "Bevri pulis mkone mogzaurebistvis? — For travellers who have a lot of money?"
    ],
    [
     "A",
     "არა, პატარა ბავშვების მქონე ოჯახებისთვის.",
     "Ara, p'at'ara bavshvebis mkone ojakhebistvis. — No, for families with small children."
    ],
    [
     "B",
     "და რომელ ქალაქზე წერ?",
     "Da romel kalakze ts'er? — And which city are you writing about?"
    ],
    [
     "A",
     "ზღვასთან მდებარე პატარა ქალაქზე.",
     "Zghvastan mdebare p'at'ara kalakze. — About a small town lying by the sea."
    ],
    [
     "B",
     "იქ სასტუმროში მომუშავე ხალხი ინგლისურად ლაპარაკობს?",
     "Ik sast'umroshi momushave khalkhi inglisurad lap'arak'obs? — Do the people working in the hotel there speak English?"
    ],
    [
     "A",
     "კი. ფოტოგრაფიასთან დაკავშირებული წესებიც უნდა აღვნიშნო.",
     "K'i. Pot'ograpiastan dak'avshirebuli ts'esebits unda aghvnishno. — Yes. I should also mention the rules connected with photography."
    ],
    [
     "B",
     "კარგი იდეაა. არსებული ფასებიც დაწერე!",
     "K'argi ideaa. Arsebuli pasebits dats'ere! — Good idea. Write down the current prices too!"
    ]
   ],
   "qs": [
    {
     "q": "Who is the article for?",
     "a": [
      "families with small children",
      "families with children"
     ]
    },
    {
     "q": "Where is the town?",
     "a": [
      "by the sea",
      "at the sea",
      "near the sea"
     ]
    },
    {
     "q": "What should A also write down?",
     "a": [
      "the prices",
      "the current prices",
      "prices"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "აღნიშნული, რაც, ხოლო: holding a text together",
  "goal": "You can link sentences and paragraphs by pointing back, contrasting and building parallel statements.",
  "can": [
   "I can refer to a whole statement with რაც and აღნიშნული.",
   "I can balance two facts with ხოლო and კი.",
   "I can build parallels: რაც უფრო … მით უფრო, არა მხოლოდ … არამედ."
  ],
  "words": [
   [
    "აღნიშნული",
    "the above-mentioned, this",
    "adj",
    "aghnishnuli"
   ],
   [
    "აღნიშნულის მიუხედავად",
    "despite this",
    "phrase",
    "aghnishnulis miukhedavad"
   ],
   [
    "ხოლო",
    "while, whereas",
    "conj",
    "xolo"
   ],
   [
    "რაც უფრო",
    "the more … (first half)",
    "phrase",
    "rats upro"
   ],
   [
    "მით უფრო",
    "… the more (second half)",
    "phrase",
    "mit upro"
   ],
   [
    "არა მხოლოდ",
    "not only",
    "phrase",
    "ara mkholod"
   ],
   [
    "არამედ",
    "but (after a negative)",
    "conj",
    "aramed"
   ],
   [
    "გულისხმობს",
    "means, implies",
    "v",
    "guliskhmobs"
   ],
   [
    "გაგრძელდა",
    "lasted, continued",
    "v",
    "gagrdzelda"
   ],
   [
    "საუკუნე",
    "century",
    "n",
    "sauḳune"
   ],
   [
    "ოთახები",
    "rooms",
    "n",
    "otakhebi"
   ],
   [
    "სიტყვა",
    "word",
    "n",
    "siṭq̇va"
   ],
   [
    "ჩრდილოეთი",
    "north",
    "n",
    "črdiloeti"
   ],
   [
    "სამხრეთი",
    "south",
    "n",
    "samxreti"
   ],
   [
    "სამართლიანი",
    "fair, just",
    "adj",
    "samartliani"
   ]
  ],
  "grammar": {
   "title": "Cohesion: რაც, აღნიშნული, ხოლო, რაც … მით, არა მხოლოდ … არამედ",
   "summary": "რაც can pick up a whole statement: ესპანელებმა კოლონიზაცია დაიწყეს, რაც გაგრძელდა სამი საუკუნე, “the Spaniards began colonization, which lasted three centuries”.",
   "body": [
    "**რომელიც** refers to a noun; **რაც** can refer to a whole statement: **ესპანელებმა კოლონიზაცია დაიწყეს, რაც გაგრძელდა სამი საუკუნე**. It is also the usual link before a verb of meaning, when a word has just been quoted: რაც … **გულისხმობს** or რაც … **ნიშნავს**, “which means …”.",
    "**აღნიშნული** points back across a full stop in formal writing. Before a noun it means “the said, this”: **აღნიშნული ტელესკოპები**. Alone it sums up what came before: **აღნიშნული სამართლიანი ნამდვილად არ იყო**, “this was certainly not fair”. In **აღნიშნულის მიუხედავად**, “despite this”, it opens a new paragraph with a contrast. In conversation it sounds stiff; say ეს instead.",
    "**ხოლო** stands between two balanced facts, at the start of the second: **უფრო სამხრეთით ნიაგარას ჩანჩქერია, ხოლო ჩრდილოეთით …**, “farther south is Niagara Falls, while to the north …”. **კი** does similar work but stands after the contrasted word: **კიდევ ორი კი**, “and two more”, or “while two more”.",
    "Two frames keep long sentences in order. **რაც …, მით …** is “the …, the …”: **რაც მეტი, მით უკეთესი**. And **არა მხოლოდ …, არამედ …** is “not only …, but also …”, as in **ტრიცერატოპებს არა მხოლოდ ფოთლების ჭამა შეეძლოთ, არამედ …**. After a plain negative, არამედ alone means “but rather”: **წვენი არ არის საჭმელი, არამედ სასმელი**."
   ],
   "ex": [
    [
     "ესპანელებმა კოლონიზაცია დაიწყეს, რაც გაგრძელდა სამი საუკუნე.",
     "Esp'anelebma k'olonizatsia daits'q'es, rats gagrdzelda sami sauk'une. — The Spaniards began colonization, which lasted three centuries."
    ],
    [
     "მე ამის აზრს ვერ ვხვდებოდი; აღნიშნული სამართლიანი ნამდვილად არ იყო.",
     "Me amis azrs ver vkhvdebodi; aghnishnuli samartliani namdvilad ar iq'o. — I could not see the sense of it; this was certainly not fair."
    ],
    [
     "აღნიშნულის მიუხედავად, უამრავი გამორჩეული ყავის დალევის გზა არსებობს მთელს მსოფლიოში, რომელთა დაგემოვნებაც ღირს.",
     "Aghnishnulis miukhedavad, uamravi gamorcheuli q'avis dalevis gza arsebobs mtels msoplioshi, romelta dagemovnebats ghirs. — Despite this, there are many distinctive ways of drinking coffee around the world that are worth trying."
    ],
    [
     "უფრო სამხრეთით ნიაგარას ჩანჩქერია, ხოლო ჩრდილოეთით არის მუსკოკას და მის მიღმა არსებული ხელუხლებელი ბუნების სილამაზე.",
     "Upro samkhretit niagaras chanchkeria, kholo chrdiloetit aris musk'ok'as da mis mighma arsebuli khelukhlebeli bunebis silamaze. — Farther south is Niagara Falls, while to the north lies the beauty of the untouched nature of Muskoka and beyond."
    ],
    [
     "რაც მეტი, მით უკეთესი.",
     "Rats met'i, mit uk'etesi. — The more, the better."
    ],
    [
     "წვენი არ არის საჭმელი, არამედ სასმელი.",
     "Ts'veni ar aris sach'meli, aramed sasmeli. — Juice is not food but a drink."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: The more, the better.",
     [
      "რაც მეტი, მით უკეთესი."
     ]
    ],
    [
     "Say in Georgian: Juice is not food but a drink.",
     [
      "წვენი არ არის საჭმელი, არამედ სასმელი.",
      "წვენი საჭმელი არ არის, არამედ სასმელი."
     ]
    ],
    [
     "Open a formal paragraph with two words: “Despite this, …” (use აღნიშნული)",
     [
      "აღნიშნულის მიუხედავად"
     ]
    ],
    [
     "Complete with “whereas” (one word): უფრო სამხრეთით ნიაგარას ჩანჩქერია, … ჩრდილოეთით არის ხელუხლებელი ბუნება.",
     [
      "ხოლო",
      "უფრო სამხრეთით ნიაგარას ჩანჩქერია, ხოლო ჩრდილოეთით არის ხელუხლებელი ბუნება."
     ]
    ],
    [
     "Say in Georgian, with რაც: The Spaniards began colonization, which lasted three centuries.",
     [
      "ესპანელებმა კოლონიზაცია დაიწყეს, რაც გაგრძელდა სამი საუკუნე.",
      "ესპანელებმა დაიწყეს კოლონიზაცია, რაც გაგრძელდა სამი საუკუნე.",
      "ესპანელებმა კოლონიზაცია დაიწყეს, რაც სამი საუკუნე გაგრძელდა."
     ]
    ]
   ],
   "mistake": [
    "წვენი არ არის საჭმელი, ხოლო სასმელი.",
    "წვენი არ არის საჭმელი, არამედ სასმელი.",
    "To correct a negative statement use არამედ; ხოლო only sets two facts side by side."
   ]
  },
  "dialogue": {
   "title": "სტატია ყავის შესახებ",
   "lines": [
    [
     "A",
     "წავიკითხე შენი სტატია ყავის შესახებ.",
     "Ts'avik'itkhe sheni st'at'ia q'avis shesakheb. — I have read your article about coffee."
    ],
    [
     "B",
     "და რას ფიქრობ? რაც მეტი კრიტიკა, მით უკეთესი.",
     "Da ras pikrob? Rats met'i k'rit'ik'a, mit uk'etesi. — And what do you think? The more criticism, the better."
    ],
    [
     "A",
     "კარგია. მაგრამ ყავა არა მხოლოდ სასმელია, არამედ კულტურა.",
     "K'argia. Magram q'ava ara mkholod sasmelia, aramed k'ult'ura. — It is good. But coffee is not only a drink but a culture."
    ],
    [
     "B",
     "მართალი ხარ. ჩრდილოეთში ბევრ ყავას სვამენ, ხოლო სამხრეთში ჩაი უყვართ.",
     "Martali khar. Chrdiloetshi bevr q'avas svamen, kholo samkhretshi chai uq'vart. — You are right. In the north they drink a lot of coffee, whereas in the south they love tea."
    ],
    [
     "A",
     "დაწერე ეს! შემდეგ დაიწყე ახალი ნაწილი: „აღნიშნულის მიუხედავად“.",
     "Dats'ere es! Shemdeg daits'q'e akhali nats'ili: \"aghnishnulis miukhedavad\". — Write that! Then start a new part: \"Despite this\"."
    ],
    [
     "B",
     "ეს სიტყვა ძალიან ოფიციალური არ არის?",
     "Es sit'q'va dzalian opitsialuri ar aris? — Isn't that word very formal?"
    ],
    [
     "A",
     "სტატიაში კარგია, საუბარში კი არა.",
     "St'at'iashi k'argia, saubarshi k'i ara. — In an article it is fine, but in conversation it is not."
    ],
    [
     "B",
     "კარგი, ასე დავწერ.",
     "K'argi, ase davts'er. — All right, I will write it that way."
    ]
   ],
   "qs": [
    {
     "q": "What does A say coffee is, besides a drink?",
     "a": [
      "a culture",
      "culture"
     ]
    },
    {
     "q": "What do people in the south love?",
     "a": [
      "tea"
     ]
    },
    {
     "q": "Where does the formal phrase fit?",
     "a": [
      "in an article",
      "an article"
     ]
    }
   ]
  },
  "text": {
   "title": "სიტყვები და მათი ისტორია",
   "kind": "Article",
   "paras": [
    [
     "ინგლისელმა ბიოლოგმა რობერტ ჰუკმა, მიკროსკოპით დათვალიერების დროს კორკში მცირე ზომის ოთხკუთხედები შენიშნა. ისინი ჰგავდნენ ოთახებს. ინგლისური სიტყვა cell მოდის ლათინური სიტყვიდან Cella, რაც გულისხმობს პატარა ოთახს.",
     "Ingliselma biologma robert' huk'ma, mik'rosk'op'it datvalierebis dros k'ork'shi mtsire zomis otkhk'utkhedebi shenishna. Isini hgavdnen otakhebs. Inglisuri sit'q'va cell modis latinuri sit'q'vidan Cella, rats guliskhmobs p'at'ara otakhs. — While looking through a microscope, the English biologist Robert Hooke noticed small squares in cork. They looked like rooms. The English word cell comes from the Latin word cella, which means small room."
    ],
    [
     "იმ გარე ნაწილს, რომელსაც მზეზე ყურებისას ვხედავთ, ფოტოსფერო ეწოდება, რაც „სინათლის ბურთს“ ნიშნავს. აღნიშნული სიტყვა ბერძნული ენიდან მოდის, ხოლო Cella ლათინური სიტყვაა.",
     "Im gare nats'ils, romelsats mzeze q'urebisas vkhedavt, pot'ospero ets'odeba, rats \"sinatlis burts\" nishnavs. Aghnishnuli sit'q'va berdznuli enidan modis, kholo Cella latinuri sit'q'vaa. — The outer part that we see when we look at the Sun is called the photosphere, which means \"ball of light\". This word comes from Greek, whereas cella is a Latin word."
    ],
    [
     "აღნიშნულის მიუხედავად, ორივე სიტყვა ერთ რამეს გვეუბნება: სიტყვა არა მხოლოდ სახელია, არამედ ისტორიაც. რაც უფრო მეტი სიტყვა ვიცით, მით უფრო მეტი ვიცით სამყაროს შესახებ.",
     "Aghnishnulis miukhedavad, orive sit'q'va ert rames gveubneba: sit'q'va ara mkholod sakhelia, aramed ist'oriats. Rats upro met'i sit'q'va vitsit, mit upro met'i vitsit samq'aros shesakheb. — Despite this, both words tell us one thing: a word is not only a name but also a history. The more words we know, the more we know about the world."
    ]
   ],
   "qs": [
    {
     "q": "What did the Latin word cella mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "What does \"photosphere\" mean?",
     "a": [
      "ball of light",
      "a ball of light"
     ]
    },
    {
     "q": "According to the text, what do we gain by knowing more words?",
     "a": [
      "we know more about the world",
      "more knowledge of the world",
      "knowledge about the world"
     ]
    }
   ]
  }
 }
]);
