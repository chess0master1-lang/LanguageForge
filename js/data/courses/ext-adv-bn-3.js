import { advBlock } from './_adv.js';

// Bengali B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BN_3 = advBlock('bn', 39, [
 {
  "level": "A1",
  "title": "আমার পরিবার: family and counting people",
  "goal": "Introduce your family, say how old people are and count people with -জন.",
  "can": [
   "I can say who is in my family: স্ত্রী, স্বামী, ছেলে, মেয়ে.",
   "I can count people with একজন, দুজন, কতজন.",
   "I can ask and say someone’s age with বয়স."
  ],
  "words": [
   [
    "পরিবার",
    "family",
    "n",
    "poribar"
   ],
   [
    "স্ত্রী",
    "wife",
    "n",
    "stri"
   ],
   [
    "স্বামী",
    "husband",
    "n",
    "śami"
   ],
   [
    "ছেলে",
    "boy; son",
    "n",
    "chele"
   ],
   [
    "মেয়ে",
    "girl; daughter",
    "n",
    "meẏe"
   ],
   [
    "বাচ্চা",
    "child",
    "n",
    "bacca"
   ],
   [
    "চাচা",
    "uncle (father’s brother)",
    "n",
    "caca"
   ],
   [
    "বয়স",
    "age",
    "n",
    "boẏoś"
   ],
   [
    "বছর",
    "year",
    "n",
    "bochor"
   ],
   [
    "একজন",
    "one (person); a, an (for people)",
    "adj",
    "ekjon"
   ],
   [
    "কতজন",
    "how many (people)",
    "adj",
    "kôtojon"
   ],
   [
    "লম্বা",
    "tall; long",
    "adj",
    "lomba"
   ],
   [
    "ছোট",
    "small; younger",
    "adj",
    "chōṭ"
   ],
   [
    "ধনী",
    "rich",
    "adj",
    "dhoni"
   ]
  ],
  "grammar": {
   "title": "Counting people: -জন and বয়স",
   "summary": "People are counted with -জন: আমার একজন বন্ধু আছে। (I have a friend.)",
   "body": [
    "You already know -টা and -টি for things. For people Bengali has its own counting ending, **-জন**: **আমার একজন বন্ধু আছে।** (I have a friend.) The number and -জন are written together: **একজন**, **দুজন**, **তিনজন**.",
    "To ask “how many people?”, put -জন on কত: **এই অফিসে কতজন আছে?** (How many people are there in this office?)",
    "After a number the noun itself stays singular. You will also hear **দুটো** with one’s own children: **আমার দুটো মেয়ে আছে।** (I have two daughters.) The noun is মেয়ে, with no plural ending.",
    "Age is something a person has: **তার বয়স আট বছর।** (He is eight. Literally: his age, eight years.) There is no verb. Ask with **কত**: **আপনার বাচ্চাদের বয়স কত?** (How old are your children?)"
   ],
   "ex": [
    [
     "আমার একজন বন্ধু আছে।",
     "amar ækjon bondhu achhe. — I have a friend."
    ],
    [
     "এই অফিসে কতজন আছে?",
     "ei ophise kôtojon achhe? — How many people are there in this office?"
    ],
    [
     "আমার দুটো মেয়ে আছে।",
     "amar duṭo meye achhe. — I have two daughters."
    ],
    [
     "তার বয়স আট বছর।",
     "tar bôyos aṭ bôchhor. — He is eight."
    ],
    [
     "আপনার বাচ্চাদের বয়স কত?",
     "apnar bachchader bôyos kôto? — How old are your children?"
    ],
    [
     "টম খুব লম্বা ছেলে।",
     "ṭôm khub lômba chhele. — Tom is a very tall boy."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: I have a friend. (Use the ending for people.)",
     [
      "আমার একজন বন্ধু আছে।"
     ]
    ],
    [
     "Say in Bengali: How many people are there in this office?",
     [
      "এই অফিসে কতজন আছে?"
     ]
    ],
    [
     "Say in Bengali: He is eight. (Use তার.)",
     [
      "তার বয়স আট বছর।"
     ]
    ],
    [
     "Ask politely: How old are your children?",
     [
      "আপনার বাচ্চাদের বয়স কত?"
     ]
    ],
    [
     "Say in Bengali: I have two daughters. (Use দুটো.)",
     [
      "আমার দুটো মেয়ে আছে।"
     ]
    ],
    [
     "Say in Bengali: My uncle is rich.",
     [
      "আমার চাচা ধনী।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "আপনার কি বাচ্চা আছে?",
   "lines": [
    [
     "A",
     "আপনার কি বাচ্চা আছে?",
     "apnar ki bachcha achhe? — Do you have children?"
    ],
    [
     "B",
     "হ্যাঁ, আমার একটা ছেলে আর একটা মেয়ে আছে।",
     "hæ̃, amar ækṭa chhele ar ækṭa meye achhe. — Yes, I have a son and a daughter."
    ],
    [
     "A",
     "আপনার বাচ্চাদের বয়স কত?",
     "apnar bachchader bôyos kôto? — How old are your children?"
    ],
    [
     "B",
     "ছেলের বয়স আট বছর, মেয়ের বয়স তিন বছর।",
     "chheler bôyos aṭ bôchhor, meyer bôyos tin bôchhor. — My son is eight, my daughter is three."
    ],
    [
     "A",
     "আপনার স্ত্রী কোথায় কাজ করেন?",
     "apnar stri kothay kaj kôren? — Where does your wife work?"
    ],
    [
     "B",
     "তিনি হাসপাতালে কাজ করেন। তিনি ডাক্তার।",
     "tini haspatale kaj kôren. tini ḍaktar. — She works at a hospital. She is a doctor."
    ],
    [
     "A",
     "আপনার পরিবারে কতজন মানুষ?",
     "apnar poribare kôtojon manush? — How many people are in your family?"
    ],
    [
     "B",
     "পাঁচজন। আমার মা আমাদের সাথে থাকেন।",
     "pãchjon. amar ma amader sathe thaken. — Five. My mother lives with us."
    ]
   ],
   "qs": [
    {
     "q": "How old is the daughter?",
     "a": [
      "three",
      "3",
      "three years old"
     ]
    },
    {
     "q": "What is B’s wife’s job?",
     "a": [
      "doctor",
      "a doctor",
      "she is a doctor"
     ]
    }
   ]
  },
  "text": {
   "title": "মিনার পরিবার",
   "kind": "Story",
   "paras": [
    [
     "আমার নাম মিনা। আমার বয়স ষোলো বছর। আমাদের পরিবারে পাঁচজন মানুষ: বাবা, মা, আমি, আমার ভাই আর আমার ছোট বোন।",
     "amar nam mina. amar bôyos sholo bôchhor. amader poribare pãchjon manush: baba, ma, ami, amar bhai ar amar chhoṭo bon. — My name is Mina. I am sixteen. There are five people in our family: Father, Mother, me, my brother and my little sister."
    ],
    [
     "আমার বাবা শিক্ষক। মা হাসপাতালে কাজ করেন। আমার ভাইয়ের বয়স কুড়ি বছর। সে খুব লম্বা। আমার চাচা ধনী, তাঁর বাড়িটা খুব বড়।",
     "amar baba shikkhok. ma haspatale kaj kôren. amar bhaiyer bôyos kuṛi bôchhor. se khub lômba. amar chacha dhoni, tãr baṛiṭa khub bôṛo. — My father is a teacher. Mother works at a hospital. My brother is twenty. He is very tall. My uncle is rich; his house is very big."
    ],
    [
     "আমার ছোট বোনের বয়স আট বছর। সে আপেল খুব পছন্দ করে। আমাদের একটা বিড়ালও আছে!",
     "amar chhoṭo boner bôyos aṭ bôchhor. se apel khub pôchhondo kôre. amader ækṭa biṛalo achhe! — My little sister is eight. She likes apples very much. We have a cat too!"
    ]
   ],
   "qs": [
    {
     "q": "How many people are in Mina’s family?",
     "a": [
      "five",
      "5"
     ]
    },
    {
     "q": "Who is very tall?",
     "a": [
      "her brother",
      "Mina’s brother",
      "brother",
      "the brother"
     ]
    },
    {
     "q": "What pet do they have?",
     "a": [
      "a cat",
      "cat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences introducing your family: your name and age, how many people there are, and two of them (age, job or what they are like).",
   "sub": "Counts people with -জন, gives two ages with বয়স … বছর and uses no verb for “is”.",
   "use": [
    "পরিবার",
    "বয়স",
    "স্বামী"
   ],
   "model": [
    "আমার নাম রিমা। আমার বয়স ত্রিশ বছর। আমার পরিবারে চারজন মানুষ আছে। আমার স্বামী শিক্ষক। আমাদের একটা ছেলে আছে, তার বয়স তিন বছর। আমার মা আমাদের সাথে থাকেন।",
    "Counts people with -জন, states ages without a verb and uses the polite থাকেন for the mother."
   ]
  }
 },
 {
  "level": "A2",
  "title": "হোটেলে: wanting to do something",
  "goal": "Say what you want to do on a trip and take a hotel room.",
  "can": [
   "I can say what I want to do: যেতে চাই, থাকতে চাই.",
   "I can ask what others want: আপনি কোথায় যেতে চান?",
   "I can say why I came: ছুটি কাটাতে এসেছি."
  ],
  "words": [
   [
    "হোটেল",
    "hotel",
    "n",
    "hōṭel"
   ],
   [
    "ছুটি",
    "holiday; leave",
    "n",
    "chuṭi"
   ],
   [
    "ছুটি কাটানো",
    "to spend a holiday",
    "v",
    "chhuṭi kaṭano"
   ],
   [
    "পাসপোর্ট",
    "passport",
    "n",
    "paśpōrṭo"
   ],
   [
    "চাবি",
    "key",
    "n",
    "cabi"
   ],
   [
    "সমুদ্র",
    "sea",
    "n",
    "śomudro"
   ],
   [
    "সৈকত",
    "beach",
    "n",
    "soikôt"
   ],
   [
    "বিদেশে",
    "abroad",
    "adv",
    "bideshe"
   ],
   [
    "চাওয়া",
    "to want",
    "v",
    "caōẇa"
   ],
   [
    "রাত",
    "night",
    "n",
    "rat"
   ],
   [
    "সাঁতার কাটা",
    "to swim",
    "v",
    "sãtar kaṭa"
   ],
   [
    "শেখা",
    "to learn",
    "v",
    "śekha"
   ],
   [
    "ছেড়ে দেওয়া",
    "to give up; to leave (a room)",
    "v",
    "cheṛe deōẇa"
   ]
  ],
  "grammar": {
   "title": "Wanting to do something: -তে চাওয়া",
   "summary": "Put the verb in its -তে form and add চাই: আমি বিদেশে যেতে চাই। (I want to go abroad.)",
   "body": [
    "“Want to” is the **-তে** form of a verb followed by **চাওয়া**: **আমি বিদেশে যেতে চাই।** (I want to go abroad.) Only চাওয়া changes for the person: আমি **চাই**, তুমি **চাও**, সে **চায়**, আপনি / তিনি **চান**.",
    "Questions keep the same order: **আপনি কোথায় যেতে চান?** (Where do you want to go?) **কে আমার সাথে আসতে চায়?** (Who wants to come with me?)",
    "For “don’t want to”, add **না** at the end: **আমি এখন কিছুই খেতে চাই না।** (I don’t want to eat anything right now.)",
    "When you want a thing and not an action, use the owner form (আমার) with **চাই**: **আমার গীটার চাই।** (I want a guitar.)",
    "The same -তে form after a verb of coming or going gives the purpose: **আমি এখানে ছুটি কাটাতে এসেছি।** (I am here on holiday. Literally: I have come here to spend a holiday.)"
   ],
   "ex": [
    [
     "আমি বিদেশে যেতে চাই।",
     "ami bideshe jete chai. — I want to go abroad."
    ],
    [
     "আপনি কোথায় যেতে চান?",
     "apni kothay jete chan? — Where do you want to go?"
    ],
    [
     "কে আমার সাথে আসতে চায়?",
     "ke amar sathe aste chay? — Who wants to come with me?"
    ],
    [
     "তুমি কি ফরাসি শিখতে চাও?",
     "tumi ki phôrasi shikhte chao? — Do you want to learn French?"
    ],
    [
     "আমি এখন কিছুই খেতে চাই না।",
     "ami ækhon kichhui khete chai na. — I don’t want to eat anything right now."
    ],
    [
     "আমি এখানে ছুটি কাটাতে এসেছি।",
     "ami ekhane chhuṭi kaṭate esechhi. — I am here on holiday."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: I want to go abroad.",
     [
      "আমি বিদেশে যেতে চাই।"
     ]
    ],
    [
     "Ask politely: Where do you want to go?",
     [
      "আপনি কোথায় যেতে চান?"
     ]
    ],
    [
     "Ask a friend (তুমি): Do you want to learn French?",
     [
      "তুমি কি ফরাসি শিখতে চাও?"
     ]
    ],
    [
     "Say in Bengali: Who wants to come with me?",
     [
      "কে আমার সাথে আসতে চায়?"
     ]
    ],
    [
     "Say in Bengali: I am here on holiday. (I have come here to spend a holiday.)",
     [
      "আমি এখানে ছুটি কাটাতে এসেছি।"
     ]
    ],
    [
     "Say in Bengali: I want a guitar.",
     [
      "আমার গীটার চাই।",
      "আমার গিটার চাই।"
     ]
    ]
   ],
   "mistake": [
    "আমি যাওয়া চাই।",
    "আমি যেতে চাই।",
    "Before চাই a verb takes its -তে form, not the dictionary form in -আ / -ওয়া."
   ]
  },
  "dialogue": {
   "title": "একটা ঘর চাই",
   "lines": [
    [
     "A",
     "নমস্কার। আমার একটা ঘর চাই।",
     "nômoshkar. amar ækṭa ghôr chai. — Hello. I’d like a room."
    ],
    [
     "B",
     "আপনি কত রাত থাকতে চান?",
     "apni kôto rat thakte chan? — How many nights do you want to stay?"
    ],
    [
     "A",
     "তিন রাত। আমি এখানে ছুটি কাটাতে এসেছি।",
     "tin rat. ami ekhane chhuṭi kaṭate esechhi. — Three nights. I am here on holiday."
    ],
    [
     "B",
     "আপনার কাছে কি আপনার পাসপোর্টটা আছে?",
     "apnar kachhe ki apnar pasporṭṭa achhe? — Do you have your passport?"
    ],
    [
     "A",
     "হ্যাঁ, এই নিন। ঘর থেকে কি সমুদ্র দেখা যায়?",
     "hæ̃, ei nin. ghôr theke ki somudro dækha jay? — Yes, here you are. Can you see the sea from the room?"
    ],
    [
     "B",
     "হ্যাঁ, সমুদ্র আর সৈকত দুটোই দেখা যায়। এই নিন আপনার চাবি।",
     "hæ̃, somudro ar soikôt duṭoi dækha jay. ei nin apnar chabi. — Yes, you can see both the sea and the beach. Here is your key."
    ],
    [
     "A",
     "ধন্যবাদ। আমি সোমবার সকালে ঘরটা ছেড়ে দিতে চাই।",
     "dhonnobad. ami sombar sôkale ghôrṭa chheṛe dite chai. — Thank you. I’d like to check out on Monday morning."
    ],
    [
     "B",
     "ঠিক আছে।",
     "ṭhik achhe. — All right."
    ]
   ],
   "qs": [
    {
     "q": "How many nights does the guest want to stay?",
     "a": [
      "three",
      "3",
      "three nights"
     ]
    },
    {
     "q": "When does the guest want to check out?",
     "a": [
      "Monday morning",
      "on Monday morning",
      "Monday"
     ]
    }
   ]
  },
  "text": {
   "title": "সমুদ্রের কাছে",
   "kind": "Letter",
   "paras": [
    [
     "প্রিয় রিমা, আমি এখন সমুদ্রের কাছে একটা হোটেলে আছি। আমি এখানে ছুটি কাটাতে এসেছি।",
     "priyo rima, ami ækhon somudrer kachhe ækṭa hoṭele achhi. ami ekhane chhuṭi kaṭate esechhi. — Dear Rima, I am in a hotel by the sea now. I have come here for a holiday."
    ],
    [
     "আমার ঘর থেকে সমুদ্র দেখা যায়। প্রতিদিন সকালে আমি সৈকতে হাঁটতে যাই। আজ আমি সাঁতার কাটতে চাই, কিন্তু আবহাওয়া ভালো নয়।",
     "amar ghôr theke somudro dækha jay. protidin sôkale ami soikôte hãṭte jai. aj ami sãtar kaṭte chai, kintu abhaoa bhalo nôy. — You can see the sea from my room. Every morning I go for a walk on the beach. Today I want to swim, but the weather is not good."
    ],
    [
     "আমি আরও তিন দিন থাকতে চাই। তুমিও কি এখানে আসতে চাও? কাল আমাকে ফোন কোরো।",
     "ami aro tin din thakte chai. tumio ki ekhane aste chao? kal amake phon koro. — I want to stay three more days. Do you want to come here too? Call me tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer do every morning?",
     "a": [
      "walks on the beach",
      "goes for a walk on the beach",
      "walk on the beach"
     ]
    },
    {
     "q": "Why can’t the writer swim today?",
     "a": [
      "the weather is not good",
      "bad weather",
      "the weather is bad"
     ]
    },
    {
     "q": "How much longer does the writer want to stay?",
     "a": [
      "three more days",
      "three days",
      "3 days"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "ফোন করে বলব: calls and messages",
  "goal": "Handle simple phone calls and messages, and say one action after another with a single finite verb.",
  "can": [
   "I can link actions: গিয়ে দেখুন, এসে ফোন করব.",
   "I can say what made me feel something: তোমাকে আবার দেখে ভালো লাগলো.",
   "I can ask for and give a phone number."
  ],
  "words": [
   [
    "ফোন করা",
    "to phone, to call",
    "v",
    "phōn kora"
   ],
   [
    "ফোন নাম্বার",
    "phone number",
    "n",
    "phon nambar"
   ],
   [
    "নম্বর",
    "number",
    "n",
    "nombor"
   ],
   [
    "বার্তা",
    "message",
    "n",
    "barta"
   ],
   [
    "চিঠি",
    "letter",
    "n",
    "ciṭhi"
   ],
   [
    "পাঠানো",
    "to send",
    "v",
    "paṭhanō"
   ],
   [
    "ভুলে যাওয়া",
    "to forget",
    "v",
    "bhule jaoa"
   ],
   [
    "ভুল",
    "wrong; mistake",
    "adj",
    "bhul"
   ],
   [
    "জিজ্ঞাসা করা",
    "to ask",
    "v",
    "jiggæsa kôra"
   ],
   [
    "শোনা",
    "to hear; to listen",
    "v",
    "śōna"
   ],
   [
    "আবার",
    "again",
    "adv",
    "abar"
   ],
   [
    "মোড়",
    "corner, junction",
    "n",
    "mōṛ"
   ],
   [
    "জন্মদিন",
    "birthday",
    "n",
    "jonmodin"
   ]
  ],
  "grammar": {
   "title": "Do this, then that: গিয়ে, এসে, দেখে, শুনে",
   "summary": "The -এ / -য়ে form means “having done”: গিয়ে দেখুন। (Go and have a look.)",
   "body": [
    "English joins actions with “and”: go **and** look. Bengali puts the first verb in its **-এ / -য়ে** form and conjugates only the last one: **গিয়ে দেখুন।** (Go and have a look.) Some common forms: যাওয়া → **গিয়ে**, আসা → **এসে**, করা → **করে**, দেখা → **দেখে**, শোনা → **শুনে**, বসা → **বসে**.",
    "The form never changes for person or tense; the last verb shows both: **মোড়ে গিয়ে ডানদিকে বেঁকে যাবেন।** (Turn right at the crossroad. Literally: having gone to the corner, you will turn right.)",
    "The first action can be the reason for a feeling: **তোমাকে আবার দেখে ভালো লাগলো।** (Nice to see you again.) **কথাটা শুনে সে খুব উত্তেজিত হয়ে গেল।** (When she heard it, she got very excited.)",
    "It can also show how or in what position something is done: **সে প্রায়ই সেখানে বসে বই পড়ে।** (She often sits there reading a book.)"
   ],
   "ex": [
    [
     "গিয়ে দেখুন।",
     "giye dekhun. — Go and have a look."
    ],
    [
     "মোড়ে গিয়ে ডানদিকে বেঁকে যাবেন।",
     "moṛe giye ḍandike bẽke jaben. — Turn right at the crossroad."
    ],
    [
     "তোমাকে আবার দেখে ভালো লাগলো।",
     "tomake abar dekhe bhalo laglo. — Nice to see you again."
    ],
    [
     "কথাটা শুনে সে খুব উত্তেজিত হয়ে গেল।",
     "kôthaṭa shune se khub uttejito hoye gælo. — When she heard it, she got very excited."
    ],
    [
     "সে প্রায়ই সেখানে বসে বই পড়ে।",
     "se prayi sekhane bose boi pôṛe. — She often sits there reading a book."
    ],
    [
     "আমি তার ফোন নাম্বারটা ভুলে গেছি।",
     "ami tar phon nambarṭa bhule gechhi. — I forgot his phone number."
    ]
   ],
   "drills": [
    [
     "Say politely: Go and have a look.",
     [
      "গিয়ে দেখুন।"
     ]
    ],
    [
     "Say to a friend (তোমাকে): Nice to see you again.",
     [
      "তোমাকে আবার দেখে ভালো লাগলো।",
      "তোমাকে আবার দেখে ভালো লাগল।"
     ]
    ],
    [
     "Give directions politely: Turn right at the crossroad. (Having gone to the corner …)",
     [
      "মোড়ে গিয়ে ডানদিকে বেঁকে যাবেন।"
     ]
    ],
    [
     "Say in Bengali: She often sits there reading a book.",
     [
      "সে প্রায়ই সেখানে বসে বই পড়ে।"
     ]
    ],
    [
     "Say in Bengali: I forgot his phone number. (Use তার.)",
     [
      "আমি তার ফোন নাম্বারটা ভুলে গেছি।"
     ]
    ],
    [
     "Say to a friend: Call me tomorrow. (Use আগামীকাল.)",
     [
      "আমাকে আগামীকাল ফোন কোরো।"
     ]
    ]
   ],
   "mistake": [
    "যান দেখুন।",
    "গিয়ে দেখুন।",
    "Only the last verb is conjugated; the one before it takes the -এ / -য়ে form."
   ]
  },
  "dialogue": {
   "title": "জন্মদিনের ফোন",
   "lines": [
    [
     "A",
     "রিমা? আমি টম। তুমি কি আমার বার্তাটা পেয়েছো?",
     "rima? ami ṭôm. tumi ki amar bartaṭa peyechho? — Rima? It’s Tom. Did you get my message?"
    ],
    [
     "B",
     "না। আমি অফিস থেকে এসে ঘুমিয়ে গিয়েছিলাম। কী হয়েছে?",
     "na. ami ophis theke ese ghumiye giyechhilam. ki hoyechhe? — No. I came home from the office and fell asleep. What’s up?"
    ],
    [
     "A",
     "শনিবার আমার জন্মদিন। তুমি কি আসবে?",
     "shonibar amar jônmodin. tumi ki asbe? — Saturday is my birthday. Will you come?"
    ],
    [
     "B",
     "হ্যাঁ, আসবো! কিন্তু আমি তোমার ঠিকানা ভুলে গেছি।",
     "hæ̃, asbo! kintu ami tomar ṭhikana bhule gechhi. — Yes, I’ll come! But I have forgotten your address."
    ],
    [
     "A",
     "স্টেশন থেকে সোজা গিয়ে মোড়ে ডানদিকে যাবে, তারপর কাউকে জিজ্ঞাসা কোরো।",
     "sṭeshon theke soja giye moṛe ḍandike jabe, tarpor kauke jiggæsa koro. — From the station go straight on, turn right at the corner, then ask someone."
    ],
    [
     "B",
     "ঠিক আছে। স্টেশনে এসে তোমাকে ফোন করব। তোমার ফোন নাম্বারটা কী?",
     "ṭhik achhe. sṭeshone ese tomake phon korbo. tomar phon nambarṭa ki? — OK. When I get to the station I’ll call you. What’s your phone number?"
    ],
    [
     "A",
     "আমি নম্বরটা লিখে পাঠাচ্ছি।",
     "ami nômborṭa likhe paṭhachchhi. — I’m writing the number down and sending it."
    ],
    [
     "B",
     "তোমার কথা শুনে খুব ভালো লাগলো, টম!",
     "tomar kôtha shune khub bhalo laglo, ṭôm! — It was lovely to hear from you, Tom!"
    ]
   ],
   "qs": [
    {
     "q": "What is happening on Saturday?",
     "a": [
      "Tom’s birthday",
      "his birthday",
      "a birthday",
      "birthday"
     ]
    },
    {
     "q": "What will Rima do when she gets to the station?",
     "a": [
      "call Tom",
      "phone Tom",
      "she will call him"
     ]
    }
   ]
  },
  "text": {
   "title": "ভুল নম্বর",
   "kind": "Story",
   "paras": [
    [
     "গতকাল সন্ধ্যায় আমি বাসায় এসে মাকে ফোন করলাম। কিন্তু অন্য একজন উত্তর দিলেন।",
     "gôtokal shondhay ami basay ese make phon korlam. kintu onno ækjon uttor dilen. — Yesterday evening I came home and phoned my mother. But someone else answered."
    ],
    [
     "তিনি বললেন, \"আপনি ভুল নম্বর ডায়াল করেছেন।\" আমি ক্ষমা চেয়ে ফোনটা রেখে দিলাম।",
     "tini bollen, \"apni bhul nômbor ḍayal korechhen.\" ami khôma cheye phonṭa rekhe dilam. — He said, “You’ve dialled the wrong number.” I apologised and put the phone down."
    ],
    [
     "তারপর আমি নম্বরটা ভালো করে দেখে আবার ফোন করলাম। এবার মা উত্তর দিলেন। আমার কথা শুনে মা খুব হাসলেন।",
     "tarpor ami nômborṭa bhalo kore dekhe abar phon korlam. ebar ma uttor dilen. amar kôtha shune ma khub haslen. — Then I looked at the number carefully and called again. This time Mother answered. When she heard my story she laughed a lot."
    ]
   ],
   "qs": [
    {
     "q": "Who did the writer want to call?",
     "a": [
      "mother",
      "his mother",
      "her mother",
      "their mother",
      "mum"
     ]
    },
    {
     "q": "What did the stranger say?",
     "a": [
      "wrong number",
      "you’ve dialled the wrong number",
      "that it was the wrong number"
     ]
    },
    {
     "q": "What did Mother do when she heard the story?",
     "a": [
      "she laughed",
      "laughed",
      "laughed a lot"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message (6–8 sentences) to a friend: thank them for their letter, invite them to your place on Saturday, and say what to do when they get to the station.",
   "sub": "Uses তুমি forms throughout and links at least two pairs of actions with -এ / -য়ে forms.",
   "use": [
    "চিঠি",
    "ফোন নাম্বার",
    "আবার"
   ],
   "model": [
    "প্রিয় সামি, তোমার চিঠির জন্য অনেক ধন্যবাদ, চিঠি পেয়ে খুব ভালো লাগলো। শনিবার আমার জন্মদিন। তুমি কি আমার বাসায় আসতে চাও? বিকাল পাঁচটার ট্রেনে চলে এসো। স্টেশনে এসে আমাকে ফোন কোরো। আমি গিয়ে তোমাকে নিয়ে আসবো। তারপর আমরা সবাই একসাথে বসে রাতের খাবার খাবো। আমার ফোন নাম্বার আবার লিখে দিলাম।",
    "Stays in the তুমি register and links each pair of actions with one -এ / -য়ে form."
   ]
  }
 },
 {
  "level": "B1",
  "title": "আগে … এখন: habits then and now",
  "goal": "Say how often you do things, what you used to do and what has changed.",
  "can": [
   "I can grade frequency: সবসময়, সাধারণত, প্রায়ই, মাঝে মাঝে, কখনো … না.",
   "I can say what used to happen with -তাম, -তো and -তেন.",
   "I can contrast past and present habits with আগে and এখন."
  ],
  "words": [
   [
    "সবসময়",
    "always",
    "adv",
    "śobśomoẏ"
   ],
   [
    "সাধারণত",
    "usually",
    "adv",
    "sadharonoto"
   ],
   [
    "প্রায়ই",
    "often",
    "adv",
    "praẏoi"
   ],
   [
    "মাঝে মাঝে",
    "sometimes",
    "adv",
    "majhe majhe"
   ],
   [
    "মাঝেমধ্যে",
    "occasionally",
    "adv",
    "majhemoddhe"
   ],
   [
    "কখনো",
    "ever; (with না) never",
    "adv",
    "kôkhono"
   ],
   [
    "প্রতিদিন",
    "every day",
    "adv",
    "protidin"
   ],
   [
    "একসময়",
    "once, at one time",
    "adv",
    "æksomoy"
   ],
   [
    "ঘুম থেকে ওঠা",
    "to get up",
    "v",
    "ghum theke oṭha"
   ],
   [
    "হাঁটা",
    "to walk",
    "v",
    "hãṭa"
   ],
   [
    "খবরের কাগজ",
    "newspaper",
    "n",
    "khôborer kagoj"
   ],
   [
    "হাসপাতাল",
    "hospital",
    "n",
    "haśpatal"
   ],
   [
    "সিগারেট",
    "cigarette",
    "n",
    "śigareṭ"
   ],
   [
    "জীবন",
    "life",
    "n",
    "jibon"
   ]
  ],
  "grammar": {
   "title": "Habits: present, past (-তাম, -তো, -তেন) and how often",
   "summary": "The -ত- past is for what used to happen: সে হাসপাতালে কাজ করতো। (She worked at the hospital.)",
   "body": [
    "For habits now, use the simple present with a frequency word near the front: **সাধারণত আমি সকাল আটটায় ঘুম থেকে উঠি।** (I usually get up at eight.)",
    "For habits in the past, Bengali has a special tense with **-ত-**: আমি **করতাম**, সে **করতো** (also spelt করত), আপনি / তিনি **করতেন**. **সে হাসপাতালে কাজ করতো।** (She worked at the hospital.) **টম ওখানে থাকতো।** (Tom lived there.)",
    "Use the polite **-তেন** for respected people: **ওনারা আমাকে মাঝেমধ্যে দেখতে আসতেন।** (They visited me occasionally.)",
    "**কখনো** means “ever” in a question, but with **না** it means “never”: **টম কখনো এখানে আসে না।** (Tom never comes here.)",
    "One sentence can hold both times: **আমি যে ক্লিনিকটিতে কাজ করতাম তার থেকে এই ক্লিনিকটি অনেক বড়।** (This clinic is much bigger than the one I used to work at.)"
   ],
   "ex": [
    [
     "সাধারণত আমি সকাল আটটায় ঘুম থেকে উঠি।",
     "sadharonoto ami sôkal aṭṭay ghum theke uṭhi. — I usually get up at eight."
    ],
    [
     "সে হাসপাতালে কাজ করতো।",
     "se haspatale kaj korto. — She worked at the hospital."
    ],
    [
     "ওনারা আমাকে মাঝেমধ্যে দেখতে আসতেন।",
     "onara amake majhemoddhe dekhte asten. — They visited me occasionally."
    ],
    [
     "টম কখনো এখানে আসে না।",
     "ṭôm kôkhono ekhane ase na. — Tom never comes here."
    ],
    [
     "টম প্রতিদিন সকালে খবরের কাগজ পড়ে।",
     "ṭôm protidin sôkale khôborer kagoj pôṛe. — Tom reads the newspaper every morning."
    ],
    [
     "আমি যে ক্লিনিকটিতে কাজ করতাম তার থেকে এই ক্লিনিকটি অনেক বড়।",
     "ami je klinikṭite kaj kortam tar theke ei klinikṭi ônek bôṛo. — This clinic is much bigger than the one I used to work at."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: I usually get up at eight. (in the morning)",
     [
      "সাধারণত আমি সকাল আটটায় ঘুম থেকে উঠি।",
      "আমি সাধারণত সকাল আটটায় ঘুম থেকে উঠি।"
     ]
    ],
    [
     "Say in Bengali: She used to work at the hospital. (Use সে.)",
     [
      "সে হাসপাতালে কাজ করতো।",
      "সে হাসপাতালে কাজ করত।"
     ]
    ],
    [
     "Say in Bengali: Tom never comes here.",
     [
      "টম কখনো এখানে আসে না।",
      "টম এখানে কখনো আসে না।"
     ]
    ],
    [
     "Say in Bengali: Tom used to live there. (Use ওখানে.)",
     [
      "টম ওখানে থাকতো।",
      "টম ওখানে থাকত।"
     ]
    ],
    [
     "Say in Bengali: They visited me occasionally. (respectful, ওনারা)",
     [
      "ওনারা আমাকে মাঝেমধ্যে দেখতে আসতেন।"
     ]
    ],
    [
     "Say in Bengali: Tom reads the newspaper every morning.",
     [
      "টম প্রতিদিন সকালে খবরের কাগজ পড়ে।"
     ]
    ]
   ],
   "mistake": [
    "টম কখনো এখানে আসে।",
    "টম কখনো এখানে আসে না।",
    "To mean “never”, কখনো needs না after the verb."
   ]
  },
  "dialogue": {
   "title": "অনেক বছর পরে",
   "lines": [
    [
     "A",
     "আপনি কি এখনো সেই হাসপাতালে কাজ করেন?",
     "apni ki ækhono sei haspatale kaj kôren? — Do you still work at that hospital?"
    ],
    [
     "B",
     "না, একসময় ওখানে কাজ করতাম। এখন একটা ছোট ক্লিনিকে কাজ করি।",
     "na, æksomoy okhane kaj kortam. ækhon ækṭa chhoṭo klinike kaj kori. — No, I used to work there once. Now I work at a small clinic."
    ],
    [
     "A",
     "আপনি কি এখনো সকাল ছটায় ঘুম থেকে ওঠেন?",
     "apni ki ækhono sôkal chhôṭay ghum theke oṭhen? — Do you still get up at six in the morning?"
    ],
    [
     "B",
     "না, সাধারণত আটটায় উঠি। হাসপাতালটা অনেক দূরে ছিল, ক্লিনিকটি কাছে।",
     "na, sadharonoto aṭṭay uṭhi. haspatalṭa ônek dure chhilo, klinikṭi kachhe. — No, I usually get up at eight. The hospital was a long way off; the clinic is close by."
    ],
    [
     "A",
     "আপনার বাবা তো প্রায়ই আপনাকে দেখতে আসতেন।",
     "apnar baba to prayi apnake dekhte asten. — Your father often used to come and see you, didn’t he?"
    ],
    [
     "B",
     "হ্যাঁ, এখন তিনি আমাদের সাথেই থাকেন। আমরা প্রতিদিন একসাথে হাঁটতে যাই।",
     "hæ̃, ækhon tini amader sathei thaken. amra protidin æksathe hãṭte jai. — Yes, now he lives with us. We go for a walk together every day."
    ],
    [
     "A",
     "আর সিগারেট? আপনি তো সবসময় সিগারেট খেতেন!",
     "ar sigareṭ? apni to sôbsomoy sigareṭ kheten! — And cigarettes? You were always smoking!"
    ],
    [
     "B",
     "এখন আর কখনো খাই না!",
     "ækhon ar kôkhono khai na! — I never smoke any more!"
    ]
   ],
   "qs": [
    {
     "q": "Where does B work now?",
     "a": [
      "at a small clinic",
      "a small clinic",
      "a clinic",
      "clinic"
     ]
    },
    {
     "q": "Why can B get up later now?",
     "a": [
      "the clinic is close",
      "the clinic is near",
      "the clinic is close by"
     ]
    },
    {
     "q": "Who does B walk with every day?",
     "a": [
      "his father",
      "her father",
      "B’s father",
      "father"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words comparing your life as a child with your life now: where you lived, what you and someone in your family used to do, and what you do these days.",
   "sub": "Uses -তাম and -তেন for past habits, the simple present for today, and at least three frequency words.",
   "use": [
    "একসময়",
    "সবসময়",
    "সাধারণত",
    "মাঝে মাঝে"
   ],
   "model": [
    "একসময় আমি একটা ছোট গ্রামে থাকতাম। আমার দাদা প্রতিদিন সকালে আমাদের বাড়িতে আসতেন। তিনি সবসময় গল্প বলতেন, আর আমি তাঁর পাশে বসে ছবি দেখতাম। বিকালে আমি বন্ধুদের সাথে ফুটবল খেলতাম, আর গরমের দিনে আমরা নদীতে সাঁতার কাটতাম। রাতে মা রান্না করতেন, আর আমরা সবাই একসাথে খেতাম। এখন আমি শহরে থাকি এবং বাসে অফিসে যাই। সাধারণত সকাল সাতটায় ঘুম থেকে উঠি আর নিজেই নাস্তা বানাই। সন্ধ্যায় প্রায়ই বই পড়ি অথবা মাকে ফোন করি। মাঝে মাঝে গ্রামের কথা মনে পড়ে, কিন্তু শহরের জীবনও আমার ভালো লাগে।",
    "Keeps past habits in the -ত- tense (polite -তেন for the grandfather) and switches to the simple present after এখন."
   ]
  }
 },
 {
  "level": "B2",
  "title": "নিশ্চয়ই … বলে মনে হচ্ছে: working out what happened",
  "goal": "Draw conclusions from evidence and show how strong the evidence is.",
  "can": [
   "I can conclude with নিশ্চয়ই + perfect: নিশ্চয়ই হারিয়ে ফেলেছি.",
   "I can judge from appearance with দেখে … বলে মনে হচ্ছে.",
   "I can weigh a theory with সন্দেহ, সম্ভাবনা and প্রমাণ."
  ],
  "words": [
   [
    "নিশ্চয়ই",
    "surely; must (have)",
    "adv",
    "nishchôyi"
   ],
   [
    "নিশ্চিত",
    "certain, sure",
    "adj",
    "niścito"
   ],
   [
    "মোটামুটি",
    "more or less, fairly",
    "adv",
    "moṭamuṭi"
   ],
   [
    "সন্দেহ",
    "doubt; suspicion",
    "n",
    "śondeho"
   ],
   [
    "সম্ভাবনা",
    "possibility, likelihood",
    "n",
    "sômbhabôna"
   ],
   [
    "প্রমাণ",
    "proof, evidence",
    "n",
    "proman"
   ],
   [
    "প্রমাণিত",
    "proved",
    "adj",
    "promanito"
   ],
   [
    "হারিয়ে ফেলা",
    "to lose (a thing)",
    "v",
    "hariye phæla"
   ],
   [
    "চুরি করা",
    "to steal",
    "v",
    "curi kora"
   ],
   [
    "মানিব্যাগ",
    "wallet",
    "n",
    "manibbag"
   ],
   [
    "ফেলে আসা",
    "to leave behind (by mistake)",
    "v",
    "phele asa"
   ],
   [
    "অসুস্থ",
    "ill",
    "adj",
    "ośustho"
   ],
   [
    "সম্বন্ধে",
    "about, concerning",
    "prep",
    "śombondhe"
   ],
   [
    "দরজা",
    "door",
    "n",
    "dorja"
   ]
  ],
  "grammar": {
   "title": "Deduction: নিশ্চয়ই, বলে মনে হচ্ছে, সন্দেহ হচ্ছে",
   "summary": "নিশ্চয়ই with the perfect means “must have”: আমি নিশ্চই আমার চাবিটা রাস্তায় হারিয়ে ফেলেছি। (I must have lost my key along the way.)",
   "body": [
    "For a strong conclusion about the past, Bengali needs no special verb for “must”. Use **নিশ্চয়ই** with the ordinary perfect: **আমি নিশ্চই আমার চাবিটা রাস্তায় হারিয়ে ফেলেছি।** (I must have lost my key along the way.) The writer of this sentence spells the word নিশ্চই; the usual spelling is **নিশ্চয়ই**.",
    "When you judge from what you see, put **বলে** after the impression and add **মনে হচ্ছে**: **তোমাকে অসুস্থ বলে মনে হচ্ছে।** (You look sick.) The person you are looking at takes **-কে**. A whole clause can stand before বলে: **টম বেসবল সম্বন্ধে অনেক কিছু জানে বলে মনে হচ্ছে।** (Tom seems to know quite a lot about baseball.)",
    "**আমার সন্দেহ হচ্ছে যে …** introduces something you suspect is true: **আমার সন্দেহ হচ্ছে যে টম অস্ট্রেলিয়ায় নেই।** (I suspect that Tom isn’t in Australia.)",
    "To reject a theory, say **এটা হতে পারে না!** (It can’t be!) or attack the evidence: **এতে কিছুই প্রমাণিত হয় না।** (That proves nothing.)"
   ],
   "ex": [
    [
     "আমি নিশ্চই আমার চাবিটা রাস্তায় হারিয়ে ফেলেছি।",
     "ami nishchoi amar chabiṭa rastay hariye phelechhi. — I must have lost my key along the way."
    ],
    [
     "তোমাকে অসুস্থ বলে মনে হচ্ছে।",
     "tomake ôsustho bole mone hochchhe. — You look sick."
    ],
    [
     "টম বেসবল সম্বন্ধে অনেক কিছু জানে বলে মনে হচ্ছে।",
     "ṭôm besbôl sômbondhe ônek kichhu jane bole mone hochchhe. — Tom seems to know quite a lot about baseball."
    ],
    [
     "আমার সন্দেহ হচ্ছে যে টম অস্ট্রেলিয়ায় নেই।",
     "amar sôndeho hochchhe je ṭôm ôsṭreliyay nei. — I suspect that Tom isn’t in Australia."
    ],
    [
     "এতে কিছুই প্রমাণিত হয় না।",
     "ete kichhui promanit hôy na. — That proves nothing."
    ],
    [
     "আমি মোটামুটি নিশ্চিত।",
     "ami moṭamuṭi nishchito. — I’m pretty sure."
    ]
   ],
   "drills": [
    [
     "Say to a friend: You look sick. (Use তোমাকে … বলে.)",
     [
      "তোমাকে অসুস্থ বলে মনে হচ্ছে।",
      "তোমাকে দেখে অসুস্থ বলে মনে হচ্ছে।"
     ]
    ],
    [
     "Say in Bengali: That proves nothing.",
     [
      "এতে কিছুই প্রমাণিত হয় না।"
     ]
    ],
    [
     "Say in Bengali: I suspect that Tom isn’t in Australia. (Use সন্দেহ হচ্ছে.)",
     [
      "আমার সন্দেহ হচ্ছে যে টম অস্ট্রেলিয়ায় নেই।"
     ]
    ],
    [
     "Say to a friend: You don’t have any proof.",
     [
      "তোমার কাছে কোনো প্রমাণ নেই।"
     ]
    ],
    [
     "Say in Bengali: I must have lost my key along the way.",
     [
      "আমি নিশ্চয়ই আমার চাবিটা রাস্তায় হারিয়ে ফেলেছি।",
      "আমি নিশ্চই আমার চাবিটা রাস্তায় হারিয়ে ফেলেছি।"
     ]
    ],
    [
     "Say in Bengali: I’m pretty sure.",
     [
      "আমি মোটামুটি নিশ্চিত।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "মানিব্যাগ কোথায়?",
   "lines": [
    [
     "A",
     "আমার মানিব্যাগ কোথায়? কেউ নিশ্চয়ই ওটা চুরি করেছে!",
     "amar manibæg kothay? keu nishchôyi oṭa churi korechhe! — Where is my wallet? Someone must have stolen it!"
    ],
    [
     "B",
     "তুমি কি নিশ্চিত? তোমার কাছে কোনো প্রমাণ নেই।",
     "tumi ki nishchito? tomar kachhe kono proman nei. — Are you sure? You don’t have any proof."
    ],
    [
     "A",
     "সকালে দরজা খোলা ছিল। আমার সন্দেহ হচ্ছে যে কেউ ঘরে এসেছিল।",
     "sôkale dôrja khola chhilo. amar sôndeho hochchhe je keu ghôre esechhilo. — The door was open this morning. I suspect someone came into the room."
    ],
    [
     "B",
     "দরজাটা আমিই খোলা রেখেছিলাম। এতে কিছুই প্রমাণিত হয় না।",
     "dôrjaṭa amii khola rekhechhilam. ete kichhui promanit hôy na. — I was the one who left the door open. That proves nothing."
    ],
    [
     "A",
     "তাহলে আমি নিশ্চয়ই ওটা রাস্তায় হারিয়ে ফেলেছি।",
     "tahole ami nishchôyi oṭa rastay hariye phelechhi. — Then I must have lost it in the street."
    ],
    [
     "B",
     "সেই সম্ভাবনা কম। আজ সকালে তুমি কোথায় কোথায় গিয়েছিলে?",
     "sei sômbhabona kôm. aj sôkale tumi kothay kothay giyechhile? — That’s not very likely. Where did you go this morning?"
    ],
    [
     "A",
     "শুধু চায়ের দোকানে। হ্যাঁ! ওখানেই ফেলে এসেছি বলে মনে হচ্ছে।",
     "shudhu chayer dokane. hæ̃! okhanei phele esechhi bole mone hochchhe. — Only to the tea shop. Yes! It seems I left it there."
    ],
    [
     "B",
     "আমি মোটামুটি নিশ্চিত। চলো, গিয়ে দেখি।",
     "ami moṭamuṭi nishchito. chôlo, giye dekhi. — I’m pretty sure. Come on, let’s go and look."
    ]
   ],
   "qs": [
    {
     "q": "Why was the door open?",
     "a": [
      "B left it open",
      "B had left it open",
      "the friend left it open"
     ]
    },
    {
     "q": "Where do they finally think the wallet is?",
     "a": [
      "at the tea shop",
      "in the tea shop",
      "the tea shop",
      "tea shop"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ছেড়ে দেওয়ার সাহস: actions and qualities as nouns",
  "goal": "Talk about actions and abstract qualities as ideas: deciding, failing, freedom, courage.",
  "can": [
   "I can use a verbal noun as the subject: ভুলে যাওয়া কঠিন.",
   "I can attach an action to a noun with -র: ছেড়ে দেওয়ার সিদ্ধান্ত.",
   "I can use abstract nouns in -তা: স্বাধীনতা, ব্যর্থতা."
  ],
  "words": [
   [
    "স্বাধীনতা",
    "freedom, independence",
    "n",
    "śadhinota"
   ],
   [
    "সফলতা",
    "success",
    "n",
    "śôphôlôta"
   ],
   [
    "ব্যর্থতা",
    "failure",
    "n",
    "bærthota"
   ],
   [
    "ব্যর্থ",
    "unsuccessful",
    "adj",
    "bærtho"
   ],
   [
    "সিদ্ধান্ত",
    "decision",
    "n",
    "śiddhanto"
   ],
   [
    "সিদ্ধান্ত নেওয়া",
    "to decide",
    "v",
    "siddhanto neoa"
   ],
   [
    "সাহস",
    "courage",
    "n",
    "śahoś"
   ],
   [
    "ধৈর্য",
    "patience",
    "n",
    "dhōirjo"
   ],
   [
    "ধূমপান",
    "smoking",
    "n",
    "dhumpan"
   ],
   [
    "স্বাস্থ্য",
    "health",
    "n",
    "śasttho"
   ],
   [
    "ক্ষতিকর",
    "harmful",
    "adj",
    "khotikor"
   ],
   [
    "দায়িত্বশীল",
    "responsible",
    "adj",
    "daẏittośil"
   ],
   [
    "অভিজ্ঞতা",
    "experience",
    "n",
    "ōbhiggôta"
   ],
   [
    "অর্জিত হওয়া",
    "to be achieved",
    "v",
    "ôrjito hôoa"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns and abstract nouns in -তা",
   "summary": "A verb in its dictionary form can be the subject: যা ঘটেছে তা ভুলে যাওয়া কঠিন। (It’s hard to forget what happened.)",
   "body": [
    "English says “it is hard **to forget**”. Bengali makes the action itself the subject, in the **-আ / -ওয়া** form, and puts the judgement after it: **যা ঘটেছে তা ভুলে যাওয়া কঠিন।** (It’s hard to forget what happened.) **নিজে নিজে এটা করা কঠিন।** (It would be difficult to do that by yourself.) There is no word for “it is”.",
    "The same form can be defined like a noun with **মানে**: **মানুষ হওয়া মানে দায়িত্বশীল হওয়া।** (Being human means being responsible.)",
    "To link an action to a noun such as সিদ্ধান্ত, সাহস or সুযোগ, give it the genitive **-র**: **তিনি ধূমপান ছেড়ে দেওয়ার সিদ্ধান্ত নিলেন।** (He decided to quit smoking.) To decide not to, place **না** before the verbal noun: **আমি তোমার বিরুদ্ধে মামলা না করার সিদ্ধান্ত নিয়েছি।** (I’ve decided not to sue you.)",
    "Many abstract nouns end in **-তা**, built on an adjective: ব্যর্থ → **ব্যর্থতা**, সফল → **সফলতা**. **সর্বোপরি, দলের সফলতা এবং ব্যর্থতার জন্য দলনেতাই দায়ী।** (After all, the leader is ultimately responsible for the success and failure of the team.)"
   ],
   "ex": [
    [
     "যা ঘটেছে তা ভুলে যাওয়া কঠিন।",
     "ja ghoṭechhe ta bhule jaoa koṭhin. — It’s hard to forget what happened."
    ],
    [
     "মানুষ হওয়া মানে দায়িত্বশীল হওয়া।",
     "manush hôoa mane dayittoshil hôoa. — Being human means being responsible."
    ],
    [
     "তিনি ধূমপান ছেড়ে দেওয়ার সিদ্ধান্ত নিলেন।",
     "tini dhumpan chheṛe deoar siddhanto nilen. — He decided to quit smoking."
    ],
    [
     "ধূমপান স্বাস্থ্যের জন্য ক্ষতিকর।",
     "dhumpan sasther jonno khotikor. — Smoking is injurious to health."
    ],
    [
     "চেষ্টা ছাড়া কিছুই অর্জিত হয় না।",
     "cheshṭa chhaṛa kichhui ôrjito hôy na. — Nothing is achieved without effort."
    ],
    [
     "সর্বোপরি, দলের সফলতা এবং ব্যর্থতার জন্য দলনেতাই দায়ী।",
     "sôrbopori, dôler sôpholota ebong bærthotar jonno dôlnetai dayi. — After all, the leader is ultimately responsible for the success and failure of the team."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: It’s hard to forget what happened.",
     [
      "যা ঘটেছে তা ভুলে যাওয়া কঠিন।"
     ]
    ],
    [
     "Say in Bengali: He decided to quit smoking. (respectful, simple past)",
     [
      "তিনি ধূমপান ছেড়ে দেওয়ার সিদ্ধান্ত নিলেন।"
     ]
    ],
    [
     "Say in Bengali: Nothing is achieved without effort.",
     [
      "চেষ্টা ছাড়া কিছুই অর্জিত হয় না।"
     ]
    ],
    [
     "Say in Bengali: Being human means being responsible.",
     [
      "মানুষ হওয়া মানে দায়িত্বশীল হওয়া।"
     ]
    ],
    [
     "Say in Bengali: Smoking is harmful to health.",
     [
      "ধূমপান স্বাস্থ্যের জন্য ক্ষতিকর।"
     ]
    ],
    [
     "Say in Bengali: It would be difficult to do that by yourself.",
     [
      "নিজে নিজে এটা করা কঠিন।"
     ]
    ]
   ],
   "mistake": [
    "তিনি ধূমপান ছেড়ে দেওয়া সিদ্ধান্ত নিলেন।",
    "তিনি ধূমপান ছেড়ে দেওয়ার সিদ্ধান্ত নিলেন।",
    "The verbal noun needs -র before সিদ্ধান্ত: a decision of quitting."
   ]
  },
  "dialogue": {
   "title": "চাকরি ছেড়ে দেওয়ার পর",
   "lines": [
    [
     "A",
     "শুনলাম আপনি চাকরি ছেড়ে দেওয়ার সিদ্ধান্ত নিয়েছেন।",
     "shunlam apni chakri chheṛe deoar siddhanto niyechhen. — I hear you’ve decided to leave your job."
    ],
    [
     "B",
     "হ্যাঁ। সিদ্ধান্ত নেওয়া সহজ ছিল না।",
     "hæ̃. siddhanto neoa sôhoj chhilo na. — Yes. Making the decision wasn’t easy."
    ],
    [
     "A",
     "নতুন কিছু শুরু করার সাহস সবার থাকে না।",
     "notun kichhu shuru kôrar sahos sôbar thake na. — Not everyone has the courage to start something new."
    ],
    [
     "B",
     "সাহসের চেয়ে ধৈর্য বেশি দরকার।",
     "sahoser cheye dhoirjo beshi dôrkar. — You need patience more than courage."
    ],
    [
     "A",
     "আপনার এত বছরের অভিজ্ঞতা নিশ্চয়ই কাজে লাগবে।",
     "apnar æto bôchhorer obhiggota nishchôyi kaje lagbe. — Your many years of experience will surely come in useful."
    ],
    [
     "B",
     "আশা করি। আমার কাছে স্বাধীনতা খুব গুরুত্বপূর্ণ।",
     "asha kori. amar kachhe sadhinota khub guruttopurno. — I hope so. Freedom is very important to me."
    ],
    [
     "A",
     "আর যদি ব্যর্থ হন?",
     "ar jodi bærtho hôn? — And if you fail?"
    ],
    [
     "B",
     "ব্যর্থ হওয়া খারাপ, কিন্তু চেষ্টা না করা আরও খারাপ।",
     "bærtho hôoa kharap, kintu cheshṭa na kôra aro kharap. — Failing is bad, but not trying is even worse."
    ]
   ],
   "qs": [
    {
     "q": "What does B think is needed more than courage?",
     "a": [
      "patience"
     ]
    },
    {
     "q": "What does B say is worse than failing?",
     "a": [
      "not trying",
      "to not try",
      "not to try"
     ]
    }
   ]
  },
  "text": {
   "title": "আবার চেষ্টা করার সাহস",
   "kind": "Opinion",
   "paras": [
    [
     "ধূমপান স্বাস্থ্যের জন্য ক্ষতিকর, এটা সবাই জানে। কিন্তু জানা এক কথা, ছেড়ে দেওয়া আরেক কথা। চল্লিশ বছর বয়সে আমার বাবা ধূমপান ছেড়ে দেওয়ার সিদ্ধান্ত নিলেন।",
     "dhumpan sasther jonno khotikor, eṭa sôbai jane. kintu jana æk kôtha, chheṛe deoa arek kôtha. chollish bôchhor bôyose amar baba dhumpan chheṛe deoar siddhanto nilen. — Smoking is harmful to health; everyone knows that. But knowing is one thing and giving up is another. At the age of forty my father decided to quit smoking."
    ],
    [
     "প্রথম কয়েক সপ্তাহ খুব কঠিন ছিল, এবং তিনি দুইবার ব্যর্থ হলেন। আমরা রাগ করিনি। আমরা জানতাম, একা একা এটা করা সহজ নয়।",
     "prothom kôyek sôptaho khub koṭhin chhilo, ebong tini duibar bærtho holen. amra rag korini. amra jantam, æka æka eṭa kôra sôhoj nôy. — The first few weeks were very hard, and he failed twice. We did not get angry. We knew it is not easy to do this alone."
    ],
    [
     "তৃতীয়বার তিনি সফল হলেন। এখন তিনি বলেন, \"ব্যর্থতা মানে শেষ নয়।\" আমার মতে সবচেয়ে বড় সাহস হলো ব্যর্থ হওয়ার পরে আবার চেষ্টা করা।",
     "tritiyobar tini sôphol holen. ækhon tini bôlen, \"bærthota mane shesh nôy.\" amar môte sôbcheye bôṛo sahos holo bærtho hôoar pôre abar cheshṭa kôra. — The third time he succeeded. Now he says, “Failure does not mean the end.” In my view the greatest courage is to try again after failing."
    ]
   ],
   "qs": [
    {
     "q": "How many times did the father fail?",
     "a": [
      "twice",
      "two times",
      "two",
      "2"
     ]
    },
    {
     "q": "Why were the family not angry?",
     "a": [
      "they knew it is not easy to do alone",
      "they knew it was hard",
      "it is not easy alone"
     ]
    },
    {
     "q": "What is the greatest courage, in the writer’s view?",
     "a": [
      "trying again after failing",
      "to try again after failing",
      "to try again"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "আলু কেটে নিন: describing a process",
  "goal": "Explain how something is done, step by step, so that another person could follow.",
  "can": [
   "I can order steps with প্রথমে, -র পর, এরপর, সবশেষে.",
   "I can give a preparatory step with -এ নেওয়া: কেটে নিন.",
   "I can say that something is kept in a state with -এ রাখা."
  ],
  "words": [
   [
    "উপকরণ",
    "ingredient; material",
    "n",
    "upokoron"
   ],
   [
    "আলু",
    "potato",
    "n",
    "alu"
   ],
   [
    "পেঁয়াজ",
    "onion",
    "n",
    "pẽaj"
   ],
   [
    "মরিচ",
    "chilli; pepper",
    "n",
    "moric"
   ],
   [
    "তেল",
    "oil",
    "n",
    "tel"
   ],
   [
    "নুন",
    "salt",
    "n",
    "nun"
   ],
   [
    "কড়াই",
    "deep frying pan",
    "n",
    "kôṛai"
   ],
   [
    "কাটা",
    "to cut",
    "v",
    "kaṭa"
   ],
   [
    "ধোয়া",
    "to wash",
    "v",
    "dhōẇa"
   ],
   [
    "গরম করা",
    "to heat",
    "v",
    "gôrom kôra"
   ],
   [
    "অল্প",
    "a little",
    "adj",
    "olpo"
   ],
   [
    "এরপর",
    "after this, next",
    "adv",
    "erpor"
   ],
   [
    "সবশেষে",
    "last of all, finally",
    "adv",
    "sôbsheshe"
   ],
   [
    "পরিবেশন করা",
    "to serve",
    "v",
    "poribeshon kôra"
   ]
  ],
  "grammar": {
   "title": "Steps in a process: -র পর, -এ নেওয়া, -এ রাখা",
   "summary": "-এ + নেওয়া marks a step you get done: আলু কেটে নিন। (Cut the potatoes.)",
   "body": [
    "In instructions, the **-এ / -য়ে** form plus **নিন** (from নেওয়া, to take) presents a step as something to get done, for your own use or before going on: **আলু কেটে নিন।** (Cut the potatoes.) **কিছু খেয়ে নিন।** (Eat something.) The same pair works in the perfect: **আপনি ইতিমধ্যে কি রাতের খাবার খেয়ে নিয়েছেন?** (Have you already eaten supper?)",
    "With **রাখা** (to keep, put), the result is left in place or kept up: **কফি আমাকে জাগিয়ে রাখে।** (Coffee keeps me awake.) **তিনি তার চিন্তাভাবনাগুলি তার নোটবুকে লিখে রেখেছিলেন।** (He put down his thoughts in his notebook.)",
    "“After doing” is the verbal noun with -র plus **পর** (or পরে): **কয়েক মিনিট হাঁটার পর জাদুঘরে পৌঁছলাম।** (I reached the museum after a few minutes’ walk.) A noun works the same way: **ব্যবহারের পরে**, after use.",
    "When nobody in particular does the action, use the passive করা হয় that you know: **প্রতিবার ব্যবহারের পরে হাসপাতালের বিছানাগুলো জীবাণুমুক্ত করা হয়।** (Hospital beds are sanitized after every use.) Choose নিন to instruct a person, করা হয় to describe a procedure."
   ],
   "ex": [
    [
     "আলু কেটে নিন।",
     "alu keṭe nin. — Cut the potatoes."
    ],
    [
     "দয়া করে জল গরম করুন।",
     "dôya kore jôl gôrom korun. — Please heat the water."
    ],
    [
     "কফি আমাকে জাগিয়ে রাখে।",
     "kofi amake jagiye rakhe. — Coffee keeps me awake."
    ],
    [
     "তিনি তার চিন্তাভাবনাগুলি তার নোটবুকে লিখে রেখেছিলেন।",
     "tini tar chintabhabonaguli tar noṭbuke likhe rekhechhilen. — He put down his thoughts in his notebook."
    ],
    [
     "কয়েক মিনিট হাঁটার পর জাদুঘরে পৌঁছলাম।",
     "kôyek miniṭ hãṭar pôr jadughôre poũchhlam. — I reached the museum after a few minutes’ walk."
    ],
    [
     "প্রতিবার ব্যবহারের পরে হাসপাতালের বিছানাগুলো জীবাণুমুক্ত করা হয়।",
     "protibar bæboharer pôre haspataler bichhanagulo jibanumukto kôra hôy. — Hospital beds are sanitized after every use."
    ]
   ],
   "drills": [
    [
     "Instruct politely, as a step to get done: Cut the potatoes. (Use নিন.)",
     [
      "আলু কেটে নিন।"
     ]
    ],
    [
     "Say in Bengali: Coffee keeps me awake.",
     [
      "কফি আমাকে জাগিয়ে রাখে।"
     ]
    ],
    [
     "Say in Bengali: I reached the museum after a few minutes’ walk.",
     [
      "কয়েক মিনিট হাঁটার পর জাদুঘরে পৌঁছলাম।",
      "কয়েক মিনিট হাঁটার পরে জাদুঘরে পৌঁছলাম।"
     ]
    ],
    [
     "Say politely: Please heat the water. (Use দয়া করে and জল.)",
     [
      "দয়া করে জল গরম করুন।"
     ]
    ],
    [
     "Describe the procedure: Hospital beds are sanitized after every use.",
     [
      "প্রতিবার ব্যবহারের পরে হাসপাতালের বিছানাগুলো জীবাণুমুক্ত করা হয়।"
     ]
    ],
    [
     "Tell a guest politely: Eat something. (Use নিন.)",
     [
      "কিছু খেয়ে নিন।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "আলু ভাজা",
   "lines": [
    [
     "A",
     "আপনার আলু ভাজা খুব ভালো হয়েছে! এটা কীভাবে রান্না করেন?",
     "apnar alu bhaja khub bhalo hoyechhe! eṭa kibhabe ranna kôren? — Your fried potatoes are very good! How do you cook them?"
    ],
    [
     "B",
     "খুব সহজ। উপকরণ মাত্র পাঁচটা: আলু, পেঁয়াজ, মরিচ, তেল আর নুন।",
     "khub sôhoj. upokôron matro pãchṭa: alu, pẽaj, morich, tel ar nun. — Very easy. Only five ingredients: potatoes, onion, chilli, oil and salt."
    ],
    [
     "A",
     "প্রথমে কী করতে হবে?",
     "prothome ki korte hobe? — What do you have to do first?"
    ],
    [
     "B",
     "প্রথমে আলু ধুয়ে ছোট ছোট করে কেটে নিন। পেঁয়াজও কেটে রাখুন।",
     "prothome alu dhuye chhoṭo chhoṭo kore keṭe nin. pẽajo keṭe rakhun. — First wash the potatoes and cut them up small. Cut the onion too and keep it ready."
    ],
    [
     "A",
     "এরপর কি আলুতে নুন দেব?",
     "erpor ki alute nun debo? — Do I put salt on the potatoes next?"
    ],
    [
     "B",
     "না, এখনই নয়। কড়াইতে অল্প তেল গরম করুন। তেল গরম হওয়ার পর পেঁয়াজ আর মরিচ দিন।",
     "na, ækhoni nôy. kôṛaite ôlpo tel gôrom korun. tel gôrom hôoar pôr pẽaj ar morich din. — No, not yet. Heat a little oil in the pan. Once the oil is hot, put in the onion and chilli."
    ],
    [
     "A",
     "আর আলু?",
     "ar alu? — And the potatoes?"
    ],
    [
     "B",
     "দুই মিনিট পরে আলু দিন। সবশেষে নুন দিয়ে গরম গরম পরিবেশন করুন।",
     "dui miniṭ pôre alu din. sôbsheshe nun diye gôrom gôrom poribeshon korun. — Put the potatoes in after two minutes. Last of all add salt and serve piping hot."
    ]
   ],
   "qs": [
    {
     "q": "How many ingredients are there?",
     "a": [
      "five",
      "5"
     ]
    },
    {
     "q": "What goes into the hot oil first?",
     "a": [
      "onion and chilli",
      "the onion and chilli",
      "onions and chilli",
      "onion and chillies"
     ]
    },
    {
     "q": "When is the salt added?",
     "a": [
      "last",
      "at the end",
      "last of all"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–120 words explaining to a guest how to cook a simple dish or make a drink: the ingredients, the order of the steps and how to serve it.",
   "sub": "Addresses the reader with polite imperatives, orders at least five steps and uses -এ নিন and -র পর.",
   "use": [
    "উপকরণ",
    "এরপর",
    "সবশেষে",
    "অল্প"
   ],
   "model": [
    "আজ আপনাকে একটা সহজ আলু ভাজি শেখাব। এই রান্নার উপকরণ হলো চারটা আলু, একটা পেঁয়াজ, দুটো মরিচ, অল্প তেল আর নুন। প্রথমে আলু ভালো করে ধুয়ে ছোট ছোট করে কেটে নিন। পেঁয়াজ আর মরিচও কেটে রাখুন। এরপর কড়াইতে তেল গরম করুন। তেল গরম হওয়ার পর পেঁয়াজ আর মরিচ দিন, আর দুই মিনিট পরে আলু দিন। নুন দিয়ে ভালো করে মিশিয়ে নিন, তারপর কড়াই ঢেকে অল্প আঁচে দশ মিনিট রান্না করুন। মাঝে মাঝে নেড়ে দিন, না হলে আলু পুড়ে যাবে। আলু নরম হলে চুলা বন্ধ করুন। সবশেষে ভাতের সাথে গরম গরম পরিবেশন করুন।",
    "Names the dish and lists the ingredients first, then gives each step as a polite imperative in strict time order."
   ]
  }
 },
 {
  "level": "B2",
  "title": "যেতে নিষেধ করেছিলাম: reporting requests and advice",
  "goal": "Report what people asked, told, advised, allowed or forbade someone to do.",
  "can": [
   "I can report an order with -তে বলা and a ban with -তে নিষেধ করা.",
   "I can report advice and permission with -র উপদেশ / অনুমতি দেওয়া.",
   "I can report a yes / no question with কি না."
  ],
  "words": [
   [
    "পরামর্শ",
    "advice, consultation",
    "n",
    "poramorśo"
   ],
   [
    "উপদেশ",
    "(piece of) advice",
    "n",
    "upodeś"
   ],
   [
    "উপদেশ দেওয়া",
    "to advise",
    "v",
    "upodesh deoa"
   ],
   [
    "অনুমতি",
    "permission",
    "n",
    "onumoti"
   ],
   [
    "অনুমতি দেওয়া",
    "to give permission",
    "v",
    "onumoti deoa"
   ],
   [
    "নিষেধ করা",
    "to forbid, to tell not to",
    "v",
    "niśedh kora"
   ],
   [
    "চুপ করা",
    "to be quiet",
    "v",
    "chup kôra"
   ],
   [
    "একা একা",
    "all alone, by oneself",
    "adv",
    "æka æka"
   ],
   [
    "তাড়াতাড়ি",
    "early; quickly",
    "adv",
    "taṛataṛi"
   ],
   [
    "কি না",
    "whether, if … or not",
    "conj",
    "ki na"
   ],
   [
    "ভাবা",
    "to think; to wonder",
    "v",
    "bhābā"
   ],
   [
    "বিশ্রাম",
    "rest",
    "n",
    "bishram"
   ],
   [
    "প্রশ্ন",
    "question",
    "n",
    "prôśnô"
   ],
   [
    "চিকিৎসক",
    "doctor, physician",
    "n",
    "cikitśok"
   ]
  ],
  "grammar": {
   "title": "Reported orders, advice, permission and কি না",
   "summary": "An order is reported with -তে + বলা: টম আমাকে চুপ করতে বলল। (Tom told me to keep quiet.)",
   "body": [
    "You can already report a statement with যে. An order or request is shorter: the person told takes **-কে**, the action takes **-তে**, and **বলা** follows: **টম আমাকে চুপ করতে বলল।** (Tom told me to keep quiet.)",
    "For a ban, change বলা to **নিষেধ করা**; no না is needed, because নিষেধ is already negative: **সেই কারণেই আমি তোমাকে একা একা যেতে নিষেধ করেছিলাম।** (That’s why I told you not to go by yourself.)",
    "Advice and permission are nouns, so the action joins them with **-র**: **আমি টমকে হাসপাতালে যাওয়ার উপদেশ দিয়েছি।** (I advised Tom to go to the hospital.) **টম বলল যে মেরি তাকে তাড়াতাড়ি চলে যাওয়ার অনুমতি দিয়েছিল।** (Tom said Mary had given him permission to leave early.)",
    "A reported yes / no question ends in **কি না**: **আমি ভাবছি টম সেটা চায় কি না।** (I wonder whether Tom wants that or not.) A question with a question word keeps that word and may take যে: **আমি টমকে জিজ্ঞাসা করলাম যে সে কোথায় ছিলো।** (I asked Tom where he’d been.)"
   ],
   "ex": [
    [
     "টম আমাকে চুপ করতে বলল।",
     "ṭôm amake chup korte bollo. — Tom told me to keep quiet."
    ],
    [
     "সেই কারণেই আমি তোমাকে একা একা যেতে নিষেধ করেছিলাম।",
     "sei karonei ami tomake æka æka jete nishedh korechhilam. — That’s why I told you not to go by yourself."
    ],
    [
     "আমি টমকে হাসপাতালে যাওয়ার উপদেশ দিয়েছি।",
     "ami ṭômke haspatale jaoar upodesh diyechhi. — I advised Tom to go to the hospital."
    ],
    [
     "টম বলল যে মেরি তাকে তাড়াতাড়ি চলে যাওয়ার অনুমতি দিয়েছিল।",
     "ṭôm bollo je meri take taṛataṛi chole jaoar onumoti diyechhilo. — Tom said Mary had given him permission to leave early."
    ],
    [
     "আমি টমকে জিজ্ঞাসা করলাম যে সে কোথায় ছিলো।",
     "ami ṭômke jiggæsa korlam je se kothay chhilo. — I asked Tom where he’d been."
    ],
    [
     "আমি ভাবছি টম সেটা চায় কি না।",
     "ami bhabchhi ṭôm seṭa chay ki na. — I wonder whether Tom wants that or not."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: Tom told me to keep quiet.",
     [
      "টম আমাকে চুপ করতে বলল।",
      "টম আমাকে চুপ করতে বললো।"
     ]
    ],
    [
     "Say in Bengali: I advised Tom to go to the hospital. (Use উপদেশ, perfect.)",
     [
      "আমি টমকে হাসপাতালে যাওয়ার উপদেশ দিয়েছি।"
     ]
    ],
    [
     "Say in Bengali: I wonder whether Tom wants that or not.",
     [
      "আমি ভাবছি টম সেটা চায় কি না।"
     ]
    ],
    [
     "Say to a friend: That’s why I told you not to go by yourself. (Use নিষেধ করেছিলাম.)",
     [
      "সেই কারণেই আমি তোমাকে একা একা যেতে নিষেধ করেছিলাম।"
     ]
    ],
    [
     "Say in Bengali: I asked Tom where he’d been. (Use জিজ্ঞাসা করলাম যে.)",
     [
      "আমি টমকে জিজ্ঞাসা করলাম যে সে কোথায় ছিলো।",
      "আমি টমকে জিজ্ঞাসা করলাম যে সে কোথায় ছিল।"
     ]
    ],
    [
     "Say in Bengali: I don’t know if I have the time. (Use আমি জানিনা … কি না.)",
     [
      "আমি জানিনা আমার সময় হবে কি না।",
      "আমি জানি না আমার সময় হবে কি না।"
     ]
    ]
   ],
   "mistake": [
    "আমি তোমাকে না যেতে নিষেধ করেছিলাম।",
    "আমি তোমাকে যেতে নিষেধ করেছিলাম।",
    "নিষেধ করা already means “tell not to”; adding না says the opposite."
   ]
  },
  "dialogue": {
   "title": "চিকিৎসক কী বললেন?",
   "lines": [
    [
     "A",
     "চিকিৎসক কী বললেন?",
     "chikitsok ki bollen? — What did the doctor say?"
    ],
    [
     "B",
     "তিনি আমাকে এক সপ্তাহ বিশ্রাম নিতে বললেন।",
     "tini amake æk sôptaho bishram nite bollen. — She told me to rest for a week."
    ],
    [
     "A",
     "তুমি কি অফিসে যেতে পারবে?",
     "tumi ki ophise jete parbe? — Can you go to the office?"
    ],
    [
     "B",
     "না, তিনি আমাকে কাজ করতে নিষেধ করেছেন। তবে একটু হাঁটার অনুমতি দিয়েছেন।",
     "na, tini amake kaj korte nishedh korechhen. tôbe ekṭu hãṭar onumoti diyechhen. — No, she has told me not to work. But she has given me permission to walk a little."
    ],
    [
     "A",
     "তুমি কি তাঁকে ওষুধের কথা জিজ্ঞাসা করেছো?",
     "tumi ki tãke oshudher kôtha jiggæsa korechho? — Did you ask her about medicine?"
    ],
    [
     "B",
     "হ্যাঁ, আমি তাঁকে প্রশ্ন করলাম আমাকে ওষুধ খেতে হবে কি না। তিনি বললেন, দরকার নেই।",
     "hæ̃, ami tãke proshno korlam amake oshudh khete hobe ki na. tini bollen, dôrkar nei. — Yes, I asked whether I have to take medicine. She said there’s no need."
    ],
    [
     "A",
     "আমিও তো তোমাকে তাড়াতাড়ি ঘুমাতে যাওয়ার উপদেশ দিয়েছিলাম!",
     "amio to tomake taṛataṛi ghumate jaoar upodesh diyechhilam! — I advised you to go to bed early too, you know!"
    ],
    [
     "B",
     "জানি। এবার আমি সবার পরামর্শ মেনে চলব।",
     "jani. ebar ami sôbar pôramôrsho mene cholbo. — I know. This time I’ll follow everyone’s advice."
    ]
   ],
   "qs": [
    {
     "q": "How long must B rest?",
     "a": [
      "a week",
      "one week",
      "for a week"
     ]
    },
    {
     "q": "What is B allowed to do?",
     "a": [
      "walk a little",
      "walk",
      "a little walking"
     ]
    },
    {
     "q": "Does B need medicine?",
     "a": [
      "no",
      "no, there is no need"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "প্রথমটি, উভয়, এমনটি: holding a text together",
  "goal": "Refer back, substitute and leave words out so that a comparison reads as one text and not as a list of sentences.",
  "can": [
   "I can refer back with প্রথমটি, দ্বিতীয়টি, উভয় and এসব.",
   "I can replace a whole action with এমনটি.",
   "I can leave out a repeated verb or object where Bengali allows it."
  ],
  "words": [
   [
    "উভয়",
    "both (formal)",
    "adj",
    "ubhôẏ"
   ],
   [
    "প্রথমটি",
    "the first one, the former",
    "n",
    "prothomṭi"
   ],
   [
    "দ্বিতীয়টি",
    "the second one, the latter",
    "n",
    "ditiyoṭi"
   ],
   [
    "এমনটি",
    "such a thing, so",
    "n",
    "æmonṭi"
   ],
   [
    "যথাক্রমে",
    "respectively",
    "adv",
    "jôthakrome"
   ],
   [
    "দাবি করা",
    "to claim",
    "v",
    "dabi kôra"
   ],
   [
    "পদ্ধতি",
    "method",
    "n",
    "poddhoti"
   ],
   [
    "তথ্য",
    "information, data",
    "n",
    "tottho"
   ],
   [
    "পরিসংখ্যান",
    "statistics",
    "n",
    "poriśoṅkhan"
   ],
   [
    "শিক্ষার্থী",
    "student, learner",
    "n",
    "shikkharthi"
   ],
   [
    "লাভজনক",
    "profitable, beneficial",
    "adj",
    "labhjonok"
   ],
   [
    "মুখস্থ করা",
    "to learn by heart",
    "v",
    "mukhostho kora"
   ],
   [
    "উপযুক্ত",
    "suitable",
    "adj",
    "upojukto"
   ],
   [
    "পক্ষ",
    "side, party",
    "n",
    "pokkho"
   ]
  ],
  "grammar": {
   "title": "Reference, substitution and ellipsis",
   "summary": "এমনটি stands for a whole action: তারা এমনটি করেছে বলে দাবি করেছে। (They claimed that they did that.)",
   "body": [
    "**Reference.** After two things have been named, **প্রথমটি** and **দ্বিতীয়টি** pick out the former and the latter, and formal **উভয়** takes both together: **যুক্তরাষ্ট্র ও সৌদি আরবের সম্পর্ক উভয় পক্ষের জন্যই লাভজনক হয়েছে।** (The relationship between the US and Saudi Arabia has been beneficial for both sides.) The noun after উভয় stays singular.",
    "**Summing up.** **এসব** plus a general noun gathers up everything said so far: **বাংলাদেশ ব্যাংকের পরিসংখ্যান থেকে এসব তথ্য পাওয়া গেছে।** (These data were obtained from the statistics of Bangladesh Bank.) The general noun (তথ্য, সমস্যা, কারণ) also tells the reader how to take what came before.",
    "**Substitution.** **এমনটি করা** replaces a whole verb phrase, as “do so” does in English: **তারা এমনটি করেছে বলে দাবি করেছে।** (They claimed that they did that.)",
    "**Ellipsis.** In a parallel second clause the shared verb drops out: **কিছু শিক্ষার্থী ইংরেজি পছন্দ করে আর অন্যরা পদার্থবিজ্ঞান।** (Some students like English, and others like physics.) After পারা the main verb can go too: **টম এমন জিনিস দেখতে পারে যা মেরি পারে না।** (Tom can see things that Mary can’t.)",
    "**Pairing lists.** **যথাক্রমে** matches two lists in order: **গোসলিং এবং স্টোন যথাক্রমে সেরা অভিনেতা ও অভিনেত্রীর জন্য মনোনয়ন পেয়েছিলেন।** (Gosling and Stone received nominations for Best Actor and Actress respectively.)"
   ],
   "ex": [
    [
     "তারা এমনটি করেছে বলে দাবি করেছে।",
     "tara æmonṭi korechhe bole dabi korechhe. — They claimed that they did that."
    ],
    [
     "যুক্তরাষ্ট্র ও সৌদি আরবের সম্পর্ক উভয় পক্ষের জন্যই লাভজনক হয়েছে।",
     "juktorashṭro o soudi arôber sômpôrko ubhôy pokkher jonnoi labhjonok hoyechhe. — The relationship between the US and Saudi Arabia has been beneficial for both sides."
    ],
    [
     "কিছু শিক্ষার্থী ইংরেজি পছন্দ করে আর অন্যরা পদার্থবিজ্ঞান।",
     "kichhu shikkharthi ingreji pôchhondo kôre ar onnora pôdarthobiggan. — Some students like English, and others like physics."
    ],
    [
     "টম এমন জিনিস দেখতে পারে যা মেরি পারে না।",
     "ṭôm æmon jinis dekhte pare ja meri pare na. — Tom can see things that Mary can’t."
    ],
    [
     "বাংলাদেশ ব্যাংকের পরিসংখ্যান থেকে এসব তথ্য পাওয়া গেছে।",
     "bangladesh bængker porisôngkhæn theke esôb tottho paoa gechhe. — These data were obtained from the statistics of Bangladesh Bank."
    ],
    [
     "গোসলিং এবং স্টোন যথাক্রমে সেরা অভিনেতা ও অভিনেত্রীর জন্য মনোনয়ন পেয়েছিলেন।",
     "gosling ebong sṭon jôthakrome sera obhineta o obhinetrir jonno monônoyon peyechhilen. — Gosling and Stone received nominations for Best Actor and Actress respectively."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: They claimed that they did that. (Use এমনটি … বলে.)",
     [
      "তারা এমনটি করেছে বলে দাবি করেছে।"
     ]
    ],
    [
     "Say in Bengali without repeating the verb: Some students like English, and others like physics.",
     [
      "কিছু শিক্ষার্থী ইংরেজি পছন্দ করে আর অন্যরা পদার্থবিজ্ঞান।"
     ]
    ],
    [
     "Say in Bengali: Tom can see things that Mary can’t. (Use এমন জিনিস … যা.)",
     [
      "টম এমন জিনিস দেখতে পারে যা মেরি পারে না।"
     ]
    ],
    [
     "Say in Bengali: These data were obtained from the statistics of Bangladesh Bank.",
     [
      "বাংলাদেশ ব্যাংকের পরিসংখ্যান থেকে এসব তথ্য পাওয়া গেছে।"
     ]
    ],
    [
     "Say in Bengali: The relationship between the US and Saudi Arabia has been beneficial for both sides. (যুক্তরাষ্ট্র ও সৌদি আরবের সম্পর্ক …)",
     [
      "যুক্তরাষ্ট্র ও সৌদি আরবের সম্পর্ক উভয় পক্ষের জন্যই লাভজনক হয়েছে।"
     ]
    ]
   ],
   "mistake": [
    "উভয় পক্ষগুলোর জন্য",
    "উভয় পক্ষের জন্য",
    "উভয় already means two; the noun after it takes no plural ending."
   ]
  },
  "dialogue": {
   "title": "কোন পদ্ধতি ভালো?",
   "lines": [
    [
     "A",
     "আপনার প্রবন্ধটিতে দুটি পদ্ধতির কথা আছে। আপনি কোনটি বেছে নেবেন?",
     "apnar probondhoṭite duṭi poddhotir kôtha achhe. apni konṭi bechhe neben? — Your essay mentions two methods. Which one would you choose?"
    ],
    [
     "B",
     "প্রথমটি দ্রুত, দ্বিতীয়টি স্থায়ী। উভয় পদ্ধতিরই সুবিধা আছে।",
     "prothomṭi druto, ditiyoṭi sthayi. ubhôy poddhotiri subidha achhe. — The former is fast, the latter lasting. Both methods have advantages."
    ],
    [
     "A",
     "এটা তো উত্তর হলো না! অনেক শিক্ষক তালিকা মুখস্থ করতে নিষেধ করেন।",
     "eṭa to uttor holo na! ônek shikkhok talika mukhostho korte nishedh kôren. — That’s not an answer! Many teachers tell students not to learn lists by heart."
    ],
    [
     "B",
     "তাঁরা তা বলেন ঠিকই, তবে পরীক্ষার আগে নিজেরা এমনটি করতেন।",
     "tãra ta bôlen ṭhiki, tôbe porikkhar age nijera æmonṭi korten. — They do say that, but before exams they used to do so themselves."
    ],
    [
     "A",
     "আপনার কাছে কি এর কোনো পরিসংখ্যান আছে?",
     "apnar kachhe ki er kono porisôngkhæn achhe? — Do you have any statistics on that?"
    ],
    [
     "B",
     "না, কেবল অভিজ্ঞতা আছে। এসব তথ্য কেউ লিখে রাখে না।",
     "na, kebol obhiggota achhe. esôb tottho keu likhe rakhe na. — No, only experience. Nobody writes this sort of information down."
    ],
    [
     "A",
     "তাহলে আপনার দাবি প্রমাণ করা কঠিন হবে।",
     "tahole apnar dabi proman kôra koṭhin hobe. — Then your claim will be hard to prove."
    ],
    [
     "B",
     "কঠিন, কিন্তু অসম্ভব নয়।",
     "koṭhin, kintu ôsômbhob nôy. — Hard, but not impossible."
    ]
   ],
   "qs": [
    {
     "q": "What does B say many teachers used to do before exams?",
     "a": [
      "learn lists by heart",
      "memorise lists",
      "learn lists",
      "they learned lists by heart"
     ]
    },
    {
     "q": "What is B’s claim based on?",
     "a": [
      "experience",
      "only experience",
      "experience, not statistics"
     ]
    }
   ]
  },
  "text": {
   "title": "শব্দ শেখার দুটি পদ্ধতি",
   "kind": "Article",
   "paras": [
    [
     "আমাদের ক্লাবের শিক্ষার্থীরা নতুন শব্দ শেখার দুটি পদ্ধতি ব্যবহার করে। প্রথমটি হলো তালিকা মুখস্থ করা; দ্বিতীয়টি হলো শব্দগুলো গল্পে ব্যবহার করা। উভয় পদ্ধতিরই সুবিধা আছে, অসুবিধাও আছে।",
     "amader klaber shikkharthira notun shôbdo shekhar duṭi poddhoti bæbohar kôre. prothomṭi holo talika mukhostho kôra; ditiyoṭi holo shôbdogulo gôlpe bæbohar kôra. ubhôy poddhotiri subidha achhe, ôsubidhao achhe. — The learners in our club use two methods for learning new words. The first is learning lists by heart; the second is using the words in stories. Both methods have advantages, and drawbacks too."
    ],
    [
     "প্রথমটি দ্রুত: এক ঘণ্টায় অনেক শব্দ শেখা যায়। তবে অনেকেই বলে যে এক সপ্তাহ পরে সেগুলোর অর্ধেকও মনে থাকে না। দ্বিতীয়টিতে সময় বেশি লাগে, কিন্তু এভাবে শেখা শব্দ সহজে ভুলে যাওয়া যায় না।",
     "prothomṭi druto: æk ghônṭay ônek shôbdo shekha jay. tôbe ônekei bôle je æk sôptaho pôre segulor ôrdheko mone thake na. ditiyoṭite sômoy beshi lage, kintu ebhabe shekha shôbdo sôhoje bhule jaoa jay na. — The former is fast: you can learn many words in an hour. But many say that after a week they do not remember even half of them. The latter takes more time, but words learned in this way are not easily forgotten."
    ],
    [
     "এর অর্থ এই নয় যে তালিকার কোনো মূল্য নেই; পরীক্ষার আগে আমি নিজেও এমনটি করি। তবে যাঁরা ভাষাটি সত্যিই ব্যবহার করতে চান, তাঁদের জন্য দ্বিতীয়টিই বেশি উপযুক্ত।",
     "er ôrtho ei nôy je talikar kono mullo nei; porikkhar age ami nijeo æmonṭi kori. tôbe jãra bhashaṭi sottii bæbohar korte chan, tãder jonno ditiyoṭii beshi upojukto. — This does not mean that lists have no value; before an exam I do so myself. But for those who really want to use the language, the latter is more suitable."
    ]
   ],
   "qs": [
    {
     "q": "What is the second method?",
     "a": [
      "using the words in stories",
      "using words in stories",
      "stories"
     ]
    },
    {
     "q": "In the last paragraph, what does এমনটি করি refer to?",
     "a": [
      "learning lists by heart",
      "memorising lists",
      "learning lists"
     ]
    },
    {
     "q": "For whom is the second method more suitable?",
     "a": [
      "those who really want to use the language",
      "people who want to use the language"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "হার, গড়, তুলনা: describing data and trends",
  "goal": "Describe figures precisely: rises, falls, averages and comparisons, with the right degree of caution.",
  "can": [
   "I can state a change and its size: দ্বিগুণ হয়েছে, কমে অর্ধেক হয়েছে.",
   "I can compare with a base date using -র তুলনায়.",
   "I can link two trends with -র সাথে সাথে."
  ],
  "words": [
   [
    "শতাংশ",
    "per cent",
    "n",
    "śotaṅśo"
   ],
   [
    "হার",
    "rate",
    "n",
    "har"
   ],
   [
    "গড়ে",
    "on average",
    "adv",
    "gôṛe"
   ],
   [
    "তুলনায়",
    "compared with",
    "prep",
    "tulonay"
   ],
   [
    "দ্বিগুণ",
    "double",
    "adj",
    "digun"
   ],
   [
    "অর্ধেক",
    "half",
    "n",
    "ôrdhek"
   ],
   [
    "বৃদ্ধি",
    "increase, growth",
    "n",
    "briddhi"
   ],
   [
    "বৃদ্ধি পাওয়া",
    "to increase (formal)",
    "v",
    "briddhi paoa"
   ],
   [
    "কমে যাওয়া",
    "to decrease, to decline",
    "v",
    "kome jaoa"
   ],
   [
    "মূল্যস্ফীতি",
    "inflation",
    "n",
    "mullosphiti"
   ],
   [
    "সামগ্রিক",
    "overall",
    "adj",
    "samogrik"
   ],
   [
    "গ্রন্থাগার",
    "library",
    "n",
    "gronthagar"
   ],
   [
    "কোটি",
    "ten million, crore",
    "n",
    "kōṭi"
   ],
   [
    "দশক",
    "decade",
    "n",
    "dośok"
   ],
   [
    "সংখ্যা",
    "number",
    "n",
    "śoṅkha"
   ]
  ],
  "grammar": {
   "title": "Change, size of change and comparison",
   "summary": "বাংলাদেশে মোবাইল ফোন ব্যবহারের হারও বাড়ছে। (The rate of mobile phone usage is increasing in Bangladesh.)",
   "body": [
    "**Period and size.** The time taken stands in the locative, and the size of the change comes directly before the verb: **এক দশকে বাংলাদেশের অর্থনৈতিক কর্মকাণ্ডের ক্ষেত্র দ্বিগুণ হয়েছে।** (The area of economic activity in Bangladesh has doubled in a decade.)",
    "**Base of comparison.** A date or group in the genitive plus **তুলনায়** gives the base, and **প্রায়** keeps the claim honest: **বর্তমানে মূল্যস্ফীতি কমতে পারে তবে সামগ্রিক মূল্যস্তর এখনও ২০২১ সালের জানুয়ারির তুলনায় প্রায় ২০ শতাংশ বেশি।** (Inflation may be easing down at present but the overall price level is still around 20 percent higher than in January 2021.) Note the argument: a slower rise is not a fall.",
    "**Verb or noun.** Plain বাড়া and কমা work everywhere: **বাংলাদেশে মোবাইল ফোন ব্যবহারের হারও বাড়ছে।** (The rate of mobile phone usage is increasing in Bangladesh.) Reports often use the noun with a light verb, **বৃদ্ধি পাওয়া**, as in **এই সংখ্যা বৃদ্ধি পাবে বলে মনে করা হচ্ছে**, “a figure which is expected to rise”.",
    "**Linked trends.** Genitive plus **সাথে সাথে** says that one change goes along with another: **বয়স বৃদ্ধির সাথে সাথে মানুষের শারীরিক শক্তি কমে যায়।** (As humans age, their physical strength declines.)",
    "**Large numbers.** Bengali counts in লক্ষ / লাখ (100,000) and **কোটি** (10 million): **চল্লিশ কোটি মানুষ তাদের প্রথম ভাষা হিসাবে ইংরেজী বলে।** (Four hundred million people speak English as their first language.)"
   ],
   "ex": [
    [
     "এক দশকে বাংলাদেশের অর্থনৈতিক কর্মকাণ্ডের ক্ষেত্র দ্বিগুণ হয়েছে।",
     "æk dôshoke bangladesher ôrthonoitik kôrmokanḍer khetro digun hoyechhe. — The area of economic activity in Bangladesh has doubled in a decade."
    ],
    [
     "বাংলাদেশে মোবাইল ফোন ব্যবহারের হারও বাড়ছে।",
     "bangladeshe mobail phon bæboharer haro baṛchhe. — The rate of mobile phone usage is increasing in Bangladesh."
    ],
    [
     "বয়স বৃদ্ধির সাথে সাথে মানুষের শারীরিক শক্তি কমে যায়।",
     "bôyos briddhir sathe sathe manusher sharirik shokti kome jay. — As humans age, their physical strength declines."
    ],
    [
     "বর্তমানে মূল্যস্ফীতি কমতে পারে তবে সামগ্রিক মূল্যস্তর এখনও ২০২১ সালের জানুয়ারির তুলনায় প্রায় ২০ শতাংশ বেশি।",
     "bôrtomane mullosphiti komte pare tôbe samogrik mullostôr ækhono 2021 saler januyarir tulonay pray 20 shôtangsho beshi. — Inflation may be easing down at present but the overall price level is still around 20 percent higher than in January 2021."
    ],
    [
     "চল্লিশ কোটি মানুষ তাদের প্রথম ভাষা হিসাবে ইংরেজী বলে।",
     "chollish koṭi manush tader prothom bhasha hisabe ingreji bôle. — Four hundred million people speak English as their first language."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: As humans age, their physical strength declines. (Use বয়স বৃদ্ধির …)",
     [
      "বয়স বৃদ্ধির সাথে সাথে মানুষের শারীরিক শক্তি কমে যায়।"
     ]
    ],
    [
     "Say in Bengali: The rate of mobile phone usage is increasing in Bangladesh too. (Use হারও.)",
     [
      "বাংলাদেশে মোবাইল ফোন ব্যবহারের হারও বাড়ছে।"
     ]
    ],
    [
     "Say in Bengali: Thirty crore people of this earth speak the Bengali language. (respectful verb)",
     [
      "এই পৃথিবীতে ত্রিশ কোটি মানুষ বাংলা ভাষায় কথা বলেন।"
     ]
    ],
    [
     "Say in Bengali: Half of my money is gone.",
     [
      "আমার অর্ধেক টাকা শেষ।"
     ]
    ],
    [
     "Say in Bengali: Four hundred million people speak English as their first language.",
     [
      "চল্লিশ কোটি মানুষ তাদের প্রথম ভাষা হিসাবে ইংরেজী বলে।",
      "চল্লিশ কোটি মানুষ তাদের প্রথম ভাষা হিসাবে ইংরেজি বলে।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "সংখ্যাগুলো কী বলছে?",
   "lines": [
    [
     "A",
     "আপনার প্রতিবেদনে লেখা আছে, গ্রন্থাগারে সদস্যের সংখ্যা দ্বিগুণ হয়েছে। এটা কি ঠিক?",
     "apnar protibedone lekha achhe, gronthagare sôdosser songkha digun hoyechhe. eṭa ki ṭhik? — Your report says that the number of members at the library has doubled. Is that right?"
    ],
    [
     "B",
     "হ্যাঁ, পাঁচ বছরে দুই হাজার থেকে চার হাজার হয়েছে।",
     "hæ̃, pãch bôchhore dui hajar theke char hajar hoyechhe. — Yes, in five years it has gone from two thousand to four thousand."
    ],
    [
     "A",
     "কিন্তু বই পড়ার হার কি বেড়েছে?",
     "kintu boi pôṛar har ki beṛechhe? — But has the rate of reading gone up?"
    ],
    [
     "B",
     "আগে একজন সদস্য বছরে গড়ে দশটি বই নিতেন, এখন ছয়টি নেন।",
     "age ækjon sôdosso bôchhore gôṛe dôshṭi boi niten, ækhon chhôyṭi nen. — A member used to borrow ten books a year on average; now it’s six."
    ],
    [
     "A",
     "অর্থাৎ সদস্যের সংখ্যা বৃদ্ধির সাথে সাথে গড় কমে গেছে।",
     "ôrthat sôdosser songkha briddhir sathe sathe gôṛ kome gechhe. — In other words, as the number of members grew, the average fell."
    ],
    [
     "B",
     "ঠিক। তবে মোট বইয়ের সংখ্যা বেড়েছে: বিশ হাজার থেকে চব্বিশ হাজার।",
     "ṭhik. tôbe moṭ boiyer songkha beṛechhe: bish hajar theke chobbish hajar. — Right. But the total number of books borrowed has gone up: from twenty thousand to twenty-four thousand."
    ],
    [
     "A",
     "তাহলে \"দ্বিগুণ\" শব্দটা একা ব্যবহার করা ঠিক হবে না।",
     "tahole \"digun\" shôbdoṭa æka bæbohar kôra ṭhik hobe na. — Then it wouldn’t be right to use the word “doubled” on its own."
    ],
    [
     "B",
     "আমি একমত। তিনটি সংখ্যাই পাশাপাশি দেওয়া উচিত।",
     "ami ækmot. tinṭi songkhai pashapashi deoa uchit. — I agree. All three figures should be given side by side."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the average number of books per member?",
     "a": [
      "it fell from ten to six",
      "it fell",
      "fell from 10 to 6",
      "it went down"
     ]
    },
    {
     "q": "What happened to total borrowing?",
     "a": [
      "it went up from 20,000 to 24,000",
      "it increased",
      "it rose",
      "it went up"
     ]
    },
    {
     "q": "Why should “doubled” not stand alone?",
     "a": [
      "because only membership doubled",
      "only the number of members doubled",
      "the average fell",
      "it would be misleading"
     ]
    }
   ]
  },
  "text": {
   "title": "একটি গ্রন্থাগারের গল্প (an imaginary town)",
   "kind": "Article",
   "paras": [
    [
     "২০১৫ সালে আমাদের গ্রন্থাগারে গড়ে প্রতিদিন দুইশ জন পাঠক আসতেন। পাঁচ বছরে সেই সংখ্যা কমে একশ হয়, অর্থাৎ অর্ধেক হয়ে যায়। তখন অনেকেই মনে করেছিলেন, মানুষ আর বই পড়তে চায় না।",
     "2015 sale amader gronthagare gôṛe protidin duisho jon paṭhok asten. pãch bôchhore sei songkha kome æksho hôy, ôrthat ôrdhek hoye jay. tôkhon ônekei mone korechhilen, manush ar boi poṛte chay na. — In 2015 an average of two hundred readers a day came to our library. Over five years that number fell to one hundred, that is, it was halved. At the time many thought that people no longer wanted to read books."
    ],
    [
     "কিন্তু ২০২৫ সালের পরিসংখ্যান অন্য কথা বলে। এখন প্রতিদিন গড়ে তিনশ জন পাঠক আসেন। ২০২০ সালের তুলনায় এটি তিন গুণ, আর ২০১৫ সালের তুলনায় পঞ্চাশ শতাংশ বেশি।",
     "kintu 2025 saler porisôngkhæn onno kôtha bôle. ækhon protidin gôṛe tinsho jon paṭhok asen. 2020 saler tulonay eṭi tin gun, ar 2015 saler tulonay pônchash shôtangsho beshi. — But the statistics for 2025 tell a different story. Now an average of three hundred readers come each day. Compared with 2020 this is three times as many, and compared with 2015 it is fifty per cent more."
    ],
    [
     "এই বৃদ্ধির কারণ কী, তা সংখ্যা থেকে বোঝা যায় না। হতে পারে নতুন পড়ার ঘরটি মানুষের পছন্দ হয়েছে; হতে পারে বইয়ের দাম বেড়েছে। কেবল একটি কথা নিশ্চিত: দুই বছরের সংখ্যা দেখে পুরো দশকের কথা বলা যায় না।",
     "ei briddhir karon ki, ta songkha theke bojha jay na. hote pare notun pôṛar ghôrṭi manusher pôchhondo hoyechhe; hote pare boiyer dam beṛechhe. kebol ekṭi kôtha nishchito: dui bôchhorer songkha dekhe puro dôshoker kôtha bôla jay na. — What caused this increase cannot be seen from the numbers. It may be that people like the new reading room; it may be that the price of books has gone up. Only one thing is certain: you cannot speak about a whole decade by looking at the figures for two years."
    ]
   ],
   "qs": [
    {
     "q": "By how much did daily readers rise between 2015 and 2025?",
     "a": [
      "fifty per cent",
      "50 per cent",
      "50%",
      "by half",
      "fifty percent"
     ]
    },
    {
     "q": "Do the figures show the cause of the increase?",
     "a": [
      "no",
      "no, they do not"
     ]
    },
    {
     "q": "What is the one certain conclusion?",
     "a": [
      "two years’ figures cannot describe a whole decade",
      "you cannot judge a decade from two years",
      "two years are not enough to describe a decade"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "যতক্ষণ না … ততক্ষণ: building long sentences",
  "goal": "Control long sentences with several clauses inside them, and take them apart when reading.",
  "can": [
   "I can set a limit with যতক্ষণ না … ততক্ষণ.",
   "I can make a whole clause the topic with যে … তা / সেটা / তার.",
   "I can describe a noun with এমন … যা or with a verbal adjective before it."
  ],
  "words": [
   [
    "যতক্ষণ",
    "as long as; (with না) until",
    "conj",
    "jôtokkhon"
   ],
   [
    "ততক্ষণ",
    "for that long, until then",
    "adv",
    "tôtokkhon"
   ],
   [
    "উপাদান",
    "element, constituent",
    "n",
    "upadan"
   ],
   [
    "বুদ্ধিমত্তা",
    "intelligence",
    "n",
    "buddhimotta"
   ],
   [
    "কৃত্রিম",
    "artificial",
    "adj",
    "kritrim"
   ],
   [
    "স্বীকার করা",
    "to admit, to acknowledge",
    "v",
    "sikar kôra"
   ],
   [
    "শত্রু",
    "enemy",
    "n",
    "śotru"
   ],
   [
    "মিত্র",
    "ally, friend",
    "n",
    "mitro"
   ],
   [
    "তালিকা",
    "list",
    "n",
    "talika"
   ],
   [
    "অনুবাদ",
    "translation",
    "n",
    "onubad"
   ],
   [
    "অনুবাদক",
    "translator",
    "n",
    "onubadok"
   ],
   [
    "যন্ত্র",
    "machine, device",
    "n",
    "jontro"
   ],
   [
    "অর্থ",
    "meaning; money",
    "n",
    "ortho"
   ],
   [
    "ক্ষতি",
    "harm, loss",
    "n",
    "khoti"
   ]
  ],
  "grammar": {
   "title": "Embedding clauses: যতক্ষণ না, যে … তা, এমন … যা",
   "summary": "উনি যে ভুল করেছিলেন সেটা স্বীকার করলেন। (She acknowledged having made a mistake.)",
   "body": [
    "**Limits.** **যতক্ষণ না … ততক্ষণ** means “until”; the না belongs to the pattern: **যতক্ষণ না আমরা মানুষের বুদ্ধিমত্তার উপাদানগুলি জানি, ততক্ষণ আমরা কৃত্রিম বুদ্ধিমত্তা তৈরি করতে পারব না।** (Until we know the constituent elements of human intelligence, we cannot create artificial intelligence.) Without না, যতক্ষণ is “as long as”: **তুমি যতক্ষণ চাও আমি তোমার সাথে থাকতে পারি।** (I can stay with you for as long as you want me to.)",
    "**A clause as topic.** Put **যে** inside the clause, after its subject, and pick the clause up again with সেটা, তা or তার: **উনি যে ভুল করেছিলেন সেটা স্বীকার করলেন।** (She acknowledged having made a mistake.) This lets the known idea come first and the comment last: **শত্রুর শত্রু যে মিত্রই হবে তার কোনো মানে নেই।** (An enemy of an enemy is not necessarily an ally.)",
    "**Describing a noun from the left.** **এমন** can close a describing clause just before its noun: **টম ভ্রমণ করতে চায় এমন স্থানগুলোর একটি তালিকা বানিয়েছে।** (Tom made a list of places he wants to visit.) The **-আ** form of a verb does the same in less space: **জনের সাথে কথা বলা মেয়েটির নাম সুসান।** (The girl talking to John is Susan.)",
    "**Describing a noun from the right.** **এমন … যা** announces the noun first and describes it after: **এমন অনেক কিছু আছে যা টম এবং মেরি পছন্দ করে না।** (There are many things Tom and Mary don’t like.) When you read a long sentence, find the pairs first (যতক্ষণ … ততক্ষণ, যে … তা, এমন … যা), then the last verb."
   ],
   "ex": [
    [
     "যতক্ষণ না আমরা মানুষের বুদ্ধিমত্তার উপাদানগুলি জানি, ততক্ষণ আমরা কৃত্রিম বুদ্ধিমত্তা তৈরি করতে পারব না।",
     "jôtokkhon na amra manusher buddhimottar upadanguli jani, tôtokkhon amra kritrim buddhimotta toiri korte parbo na. — Until we know the constituent elements of human intelligence, we cannot create artificial intelligence."
    ],
    [
     "উনি যে ভুল করেছিলেন সেটা স্বীকার করলেন।",
     "uni je bhul korechhilen seṭa sikar korlen. — She acknowledged having made a mistake."
    ],
    [
     "শত্রুর শত্রু যে মিত্রই হবে তার কোনো মানে নেই।",
     "shotrur shotru je mitroi hobe tar kono mane nei. — An enemy of an enemy is not necessarily an ally."
    ],
    [
     "টম ভ্রমণ করতে চায় এমন স্থানগুলোর একটি তালিকা বানিয়েছে।",
     "ṭôm bhromon korte chay æmon sthangulor ekṭi talika baniyechhe. — Tom made a list of places he wants to visit."
    ],
    [
     "জনের সাথে কথা বলা মেয়েটির নাম সুসান।",
     "jôner sathe kôtha bôla meyeṭir nam susan. — The girl talking to John is Susan."
    ],
    [
     "এমন অনেক কিছু আছে যা টম এবং মেরি পছন্দ করে না।",
     "æmon ônek kichhu achhe ja ṭôm ebong meri pôchhondo kôre na. — There are many things Tom and Mary don’t like."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: She acknowledged having made a mistake. (Use উনি যে … সেটা.)",
     [
      "উনি যে ভুল করেছিলেন সেটা স্বীকার করলেন।"
     ]
    ],
    [
     "Say in Bengali: An enemy of an enemy is not necessarily an ally. (Use যে … তার কোনো মানে নেই.)",
     [
      "শত্রুর শত্রু যে মিত্রই হবে তার কোনো মানে নেই।",
      "শত্রুর শত্রু যে মিত্র হবে তার কোনো মানে নেই।"
     ]
    ],
    [
     "Say in Bengali with a verbal adjective, not যে: The girl talking to John is Susan. (… নাম সুসান)",
     [
      "জনের সাথে কথা বলা মেয়েটির নাম সুসান।"
     ]
    ],
    [
     "Say in Bengali: Tom made a list of places he wants to visit. (Use এমন স্থানগুলোর.)",
     [
      "টম ভ্রমণ করতে চায় এমন স্থানগুলোর একটি তালিকা বানিয়েছে।"
     ]
    ],
    [
     "Say to a friend: I can stay with you for as long as you want me to.",
     [
      "তুমি যতক্ষণ চাও আমি তোমার সাথে থাকতে পারি।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "অনুবাদ কে করবে?",
   "lines": [
    [
     "A",
     "যন্ত্র যে এখন ভালো অনুবাদ করে, সেটা তো আপনি স্বীকার করেন?",
     "jôntro je ækhon bhalo onubad kôre, seṭa to apni sikar kôren? — You do admit that machines translate well now?"
    ],
    [
     "B",
     "করি। তবে দ্রুত অনুবাদ যে ভালো অনুবাদ হবে, তার কোনো মানে নেই।",
     "kori. tôbe druto onubad je bhalo onubad hobe, tar kono mane nei. — I do. But a fast translation is not necessarily a good one."
    ],
    [
     "A",
     "আপনি কি এমন কোনো ভুল দেখেছেন যা সত্যিই ক্ষতি করেছে?",
     "apni ki æmon kono bhul dekhechhen ja sottii khoti korechhe? — Have you seen any mistake that really did harm?"
    ],
    [
     "B",
     "হ্যাঁ। একটি চিঠিতে এমন একটি শব্দ ছিল যার দুটি অর্থ হতে পারে। যন্ত্র ভুল অর্থটি বেছে নিয়েছিল।",
     "hæ̃. ekṭi chiṭhite æmon ekṭi shôbdo chhilo jar duṭi ôrtho hote pare. jôntro bhul ôrthoṭi bechhe niyechhilo. — Yes. A letter contained a word that could have two meanings. The machine chose the wrong one."
    ],
    [
     "A",
     "একজন অনুবাদকও তো সেই ভুল করতে পারতেন।",
     "ækjon onubadoko to sei bhul korte parten. — A translator could have made that mistake too."
    ],
    [
     "B",
     "পারতেন। কিন্তু যতক্ষণ না তিনি নিশ্চিত হতেন, ততক্ষণ তিনি প্রশ্ন করতেন।",
     "parten. kintu jôtokkhon na tini nishchito hoten, tôtokkhon tini proshno korten. — He could have. But until he was sure, he would have kept asking."
    ],
    [
     "A",
     "অর্থাৎ আসল পার্থক্য হলো প্রশ্ন করার অভ্যাস?",
     "ôrthat asol parthokko holo proshno kôrar obbhæs? — So the real difference is the habit of asking?"
    ],
    [
     "B",
     "ঠিক তাই।",
     "ṭhik tai. — Exactly."
    ]
   ],
   "qs": [
    {
     "q": "What went wrong in the letter?",
     "a": [
      "the machine chose the wrong meaning of a word",
      "a word had two meanings and the machine chose the wrong one",
      "the machine chose the wrong meaning"
     ]
    },
    {
     "q": "What would a human translator have done?",
     "a": [
      "asked questions until sure",
      "kept asking until he was sure",
      "asked questions",
      "asked"
     ]
    }
   ]
  },
  "text": {
   "title": "যন্ত্রের অনুবাদ, মানুষের দায়িত্ব",
   "kind": "Opinion",
   "paras": [
    [
     "যতক্ষণ না আমরা জানি একটি কথা কে, কাকে এবং কেন বলছেন, ততক্ষণ তার সঠিক অনুবাদ করা কঠিন। যন্ত্র যে এই কাজটি দ্রুত করতে পারে, তা নিয়ে কোনো সন্দেহ নেই; কিন্তু দ্রুত অনুবাদ যে সবসময় ভালো অনুবাদ হবে, তার কোনো মানে নেই।",
     "jôtokkhon na amra jani ekṭi kôtha ke, kake ebong kæno bolchhen, tôtokkhon tar sôṭhik onubad kôra koṭhin. jôntro je ei kajṭi druto korte pare, ta niye kono sôndeho nei; kintu druto onubad je sôbsomoy bhalo onubad hobe, tar kono mane nei. — Until we know who is saying something, to whom and why, it is hard to translate it correctly. There is no doubt that a machine can do this job quickly; but a fast translation will not necessarily always be a good one."
    ],
    [
     "ধরা যাক, একজন চিকিৎসক একজন রোগীকে এমন একটি কথা বললেন যার দুটি অর্থ হতে পারে। যে অনুবাদক রোগীকে চেনেন, তিনি জিজ্ঞাসা করবেন চিকিৎসক আসলে কী বলতে চাইছেন। যন্ত্র হয়তো প্রশ্ন না করেই এমন একটি অর্থ বেছে নেবে যা শুনে রোগী ভয় পাবেন।",
     "dhôra jak, ækjon chikitsok ækjon rogike æmon ekṭi kôtha bollen jar duṭi ôrtho hote pare. je onubadok rogike chenen, tini jiggæsa korben chikitsok asle ki bolte chaichhen. jôntro hôyto proshno na korei æmon ekṭi ôrtho bechhe nebe ja shune rogi bhôy paben. — Suppose a doctor says something to a patient that could have two meanings. A translator who knows the patient will ask what the doctor actually means. A machine may, without asking, choose a meaning that will frighten the patient."
    ],
    [
     "আমি যন্ত্র ব্যবহার না করার পরামর্শ দিচ্ছি না। আমি যা বলতে চাই তা হলো, যে কাজে মানুষের ক্ষতি হতে পারে, সেই কাজের দায়িত্ব শেষ পর্যন্ত মানুষকেই নিতে হবে।",
     "ami jôntro bæbohar na kôrar pôramôrsho dichchhi na. ami ja bolte chai ta holo, je kaje manusher khoti hote pare, sei kajer dayitto shesh porronto manushkei nite hobe. — I am not advising against using machines. What I want to say is that where a task can harm people, it is people who must in the end take responsibility for it."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer not doubt?",
     "a": [
      "that machines can translate quickly",
      "that a machine can do the job quickly",
      "machines are fast"
     ]
    },
    {
     "q": "In the doctor example, what does the human translator do that the machine may not?",
     "a": [
      "asks what the doctor means",
      "asks a question",
      "asks"
     ]
    },
    {
     "q": "Who must take responsibility where people can be harmed?",
     "a": [
      "people",
      "humans",
      "human beings"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "নয়, বরং: persuading an audience",
  "goal": "Build a persuasive case: correct a false picture, answer an objection and end with an appeal.",
  "can": [
   "I can correct and replace an idea with … নয়, বরং ….",
   "I can widen a claim with কেবল … মধ্যেই সীমাবদ্ধ নয়.",
   "I can grant an objection and turn it round."
  ],
  "words": [
   [
    "বরং",
    "rather, on the contrary",
    "conj",
    "boroṅ"
   ],
   [
    "সীমাবদ্ধ",
    "limited, restricted",
    "adj",
    "simaboddho"
   ],
   [
    "স্বেচ্ছাসেবক",
    "volunteer",
    "n",
    "sechchhasebok"
   ],
   [
    "উপায়",
    "way, means",
    "n",
    "upaẏ"
   ],
   [
    "দুর্দান্ত",
    "great, superb",
    "adj",
    "durdanto"
   ],
   [
    "পার্থক্য",
    "difference",
    "n",
    "parthokko"
   ],
   [
    "যৌক্তিক",
    "logical, reasonable",
    "adj",
    "jouktik"
   ],
   [
    "ভিত্তি",
    "basis, ground",
    "n",
    "bhitti"
   ],
   [
    "গ্রহণ করা",
    "to accept",
    "v",
    "grohon kôra"
   ],
   [
    "প্রাচীনতম",
    "oldest",
    "adj",
    "prachinotômo"
   ],
   [
    "প্রতিবেশী",
    "neighbour",
    "n",
    "protibeśi"
   ],
   [
    "আবর্জনা",
    "rubbish",
    "n",
    "aborjona"
   ],
   [
    "নদী",
    "river",
    "n",
    "nodi"
   ],
   [
    "প্রস্তাব",
    "proposal",
    "n",
    "prostab"
   ]
  ],
  "grammar": {
   "title": "Persuasion: নয় … বরং, সীমাবদ্ধ নয়, যত … তত",
   "summary": "আমি বরং তোমার সাথে এখানে থাকবো। (I’d rather stay here with you.)",
   "body": [
    "**Correct, then replace.** **নয়, বরং** throws out one description and puts another in its place: **এটি কোনো শেখার অক্ষমতা নয়, বরং শেখার ব্যাধি**, “it is not a learning disability, it is a learning disorder”. With শুধুমাত্র in front, the first idea is kept and the second added: **পদ্মা অয়েল কোম্পানি শুধুমাত্র সবচেয়ে বড় নয় বরং প্রাচীনতম তেল সংশ্লিষ্ট প্রতিষ্ঠান।** (Padma Oil Company is not only the largest but the oldest oil-related organisation.)",
    "**Widen the claim.** **কেবল … মধ্যেই সীমাবদ্ধ নয়** tells the audience there is more in it than they think: **স্বেচ্ছাসেবক হয়ে ভ্রমণ পার্থক্য গড়ার দুর্দান্ত উপায় তবে এটি কেবল দেওয়ার মধ্যেই সীমাবদ্ধ নয়।** (Volunteering while travelling is a great way to make a difference but it’s not just about giving.)",
    "**Show that you are fair.** Say what you are not asking for: **যৌক্তিক ভিত্তি ছাড়া কোনো কিছু গ্রহণ করার কথা আমি তোমাকে বলছি না।** (I do not mean to ask you to accept anything without reasonable ground for it.)",
    "**Use balance.** Parallel halves are easy to remember: **জিজ্ঞাসা কোরো না তারা কী ভাবে, জিজ্ঞাসা করো তারা কী করে।** (Don’t ask what they think. Ask what they do.) The proverb **যত গর্জে তত বর্ষে না।** (Barking dogs seldom bite. Literally: it does not rain as much as it thunders.) is balanced in the same way, with যত … তত."
   ],
   "ex": [
    [
     "আমি বরং তোমার সাথে এখানে থাকবো।",
     "ami bôrong tomar sathe ekhane thakbo. — I’d rather stay here with you."
    ],
    [
     "স্বেচ্ছাসেবক হয়ে ভ্রমণ পার্থক্য গড়ার দুর্দান্ত উপায় তবে এটি কেবল দেওয়ার মধ্যেই সীমাবদ্ধ নয়।",
     "sechchhasebok hoye bhromon parthokko gôṛar durdanto upay tôbe eṭi kebol deoar moddhei simaboddho nôy. — Volunteering while travelling is a great way to make a difference but it’s not just about giving."
    ],
    [
     "পদ্মা অয়েল কোম্পানি শুধুমাত্র সবচেয়ে বড় নয় বরং প্রাচীনতম তেল সংশ্লিষ্ট প্রতিষ্ঠান।",
     "pôdda ôyel kompani shudhumatro sôbcheye bôṛo nôy bôrong prachinotômo tel sôngshlishṭo protishṭhan. — Padma Oil Company is not only the largest but the oldest oil-related organisation."
    ],
    [
     "যৌক্তিক ভিত্তি ছাড়া কোনো কিছু গ্রহণ করার কথা আমি তোমাকে বলছি না।",
     "jouktik bhitti chhaṛa kono kichhu grohon kôrar kôtha ami tomake bolchhi na. — I do not mean to ask you to accept anything without reasonable ground for it."
    ],
    [
     "যত গর্জে তত বর্ষে না।",
     "jôto gôrje tôto bôrshe na. — Barking dogs seldom bite."
    ]
   ],
   "drills": [
    [
     "Say to a friend: I’d rather stay here with you.",
     [
      "আমি বরং তোমার সাথে এখানে থাকবো।",
      "আমি বরং তোমার সাথে এখানে থাকব।"
     ]
    ],
    [
     "Give the Bengali proverb for “Barking dogs seldom bite”.",
     [
      "যত গর্জে তত বর্ষে না।"
     ]
    ],
    [
     "Say to a friend: I do not mean to ask you to accept anything without reasonable ground for it. (… কথা আমি তোমাকে বলছি না)",
     [
      "যৌক্তিক ভিত্তি ছাড়া কোনো কিছু গ্রহণ করার কথা আমি তোমাকে বলছি না।"
     ]
    ],
    [
     "Say in Bengali: Padma Oil Company is not only the largest but the oldest oil-related organisation. (শুধুমাত্র … নয় বরং; end: তেল সংশ্লিষ্ট প্রতিষ্ঠান)",
     [
      "পদ্মা অয়েল কোম্পানি শুধুমাত্র সবচেয়ে বড় নয় বরং প্রাচীনতম তেল সংশ্লিষ্ট প্রতিষ্ঠান।"
     ]
    ],
    [
     "Say in Bengali: There is nothing wrong with having big dreams. (বড় স্বপ্ন দেখার মাঝে …)",
     [
      "বড় স্বপ্ন দেখার মাঝে ভুলের কিছু নেই।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "কে আসবে?",
   "lines": [
    [
     "A",
     "রবিবার আমরা নদীর পাশের আবর্জনা পরিষ্কার করব। আপনি আসবেন?",
     "robibar amra nodir pasher aborjona porishkar korbo. apni asben? — On Sunday we’re going to clear the rubbish by the river. Will you come?"
    ],
    [
     "B",
     "দুই ঘণ্টায় কি একটা নদী বদলায়?",
     "dui ghônṭay ki ækṭa nodi bôdlay? — Does a river change in two hours?"
    ],
    [
     "A",
     "না, বদলায় না। কিন্তু একশ জন মানুষ এলে দুইশ ঘণ্টার কাজ হয়।",
     "na, bôdlay na. kintu æksho jon manush ele duisho ghônṭar kaj hôy. — No, it doesn’t. But if a hundred people come, that is two hundred hours of work."
    ],
    [
     "B",
     "এটা তো সরকারের কাজ।",
     "eṭa to sôrkarer kaj. — But that’s the government’s job."
    ],
    [
     "A",
     "ঠিক। আমরা সরকারের কাজ করছি না, বরং সরকারকে দেখাতে চাই যে মানুষ পরিবর্তন চায়।",
     "ṭhik. amra sôrkarer kaj korchhi na, bôrong sôrkarke dekhate chai je manush poriborton chay. — True. We are not doing the government’s job; rather, we want to show the government that people want change."
    ],
    [
     "B",
     "আপনি কি সত্যিই মনে করেন, সবাই আসবে? যত গর্জে তত বর্ষে না।",
     "apni ki sottii mone kôren, sôbai asbe? jôto gôrje tôto bôrshe na. — Do you really think everyone will come? There’s always more thunder than rain."
    ],
    [
     "A",
     "সেজন্যই আমি প্রথমে আপনার কাছে এসেছি। সবাই জানে, আপনি কথা রাখেন।",
     "sejonnoi ami prothome apnar kachhe esechhi. sôbai jane, apni kôtha rakhen. — That’s exactly why I came to you first. Everyone knows you keep your word."
    ],
    [
     "B",
     "আচ্ছা, আচ্ছা! কটার সময়?",
     "achchha, achchha! kôṭar sômoy? — All right, all right! What time?"
    ]
   ],
   "qs": [
    {
     "q": "How does A answer “That’s the government’s job”?",
     "a": [
      "they want to show the government that people want change",
      "to show the government that people want change",
      "they are showing the government people want change"
     ]
    },
    {
     "q": "What does B’s proverb suggest about people?",
     "a": [
      "they talk but do not act",
      "people talk more than they do",
      "all talk and no action"
     ]
    },
    {
     "q": "What finally persuades B?",
     "a": [
      "being told that he keeps his word",
      "praise",
      "flattery",
      "A says B keeps his word"
     ]
    }
   ]
  },
  "text": {
   "title": "সেই \"কেউ\" কে?",
   "kind": "Opinion",
   "paras": [
    [
     "প্রতি বছর আমরা বলি, নদীটা আর আগের মতো নেই। প্রতি বছর আমরা বলি, কেউ কিছু করে না। কিন্তু সেই \"কেউ\" কে? আমরাই কি সেই \"কেউ\" নই?",
     "proti bôchhor amra boli, nodiṭa ar ager moto nei. proti bôchhor amra boli, keu kichhu kôre na. kintu sei \"keu\" ke? amrai ki sei \"keu\" noi? — Every year we say that the river is not what it was. Every year we say that nobody does anything. But who is that “nobody”? Are we not that “nobody” ourselves?"
    ],
    [
     "আমি আজ অভিযোগ করতে আসিনি, বরং একটি প্রস্তাব নিয়ে এসেছি: মাসে একদিন, মাত্র দুই ঘণ্টা। কাজটি কেবল আবর্জনা পরিষ্কার করার মধ্যেই সীমাবদ্ধ নয়; প্রতিবেশীদের চেনারও এটি একটি দুর্দান্ত উপায়।",
     "ami aj obhijog korte asini, bôrong ekṭi prostab niye esechhi: mase ækdin, matro dui ghônṭa. kajṭi kebol aborjona porishkar kôrar moddhei simaboddho nôy; protibeshider chenaro eṭi ekṭi durdanto upay. — I have not come today to complain; rather, I have brought a proposal: one day a month, only two hours. The work is not limited to clearing rubbish; it is also a great way to get to know one’s neighbours."
    ],
    [
     "অনেকে বলবেন, দুই ঘণ্টায় একটি নদী বদলায় না। ঠিক কথা। কিন্তু একশ জন স্বেচ্ছাসেবকের দুই ঘণ্টা মানে দুইশ ঘণ্টা, আর দুইশ ঘণ্টায় অনেক কিছুই বদলায়। তাই জিজ্ঞাসা করবেন না কে আসবে; জিজ্ঞাসা করুন, আমি কখন আসব।",
     "ôneke bolben, dui ghônṭay ekṭi nodi bôdlay na. ṭhik kôtha. kintu æksho jon sechchhaseboker dui ghônṭa mane duisho ghônṭa, ar duisho ghônṭay ônek kichhui bôdlay. tai jiggæsa korben na ke asbe; jiggæsa korun, ami kôkhon asbo. — Many will say that a river does not change in two hours. True enough. But two hours from a hundred volunteers means two hundred hours, and in two hundred hours a great deal changes. So do not ask who will come; ask, when shall I come?"
    ]
   ],
   "qs": [
    {
     "q": "What exactly is the proposal?",
     "a": [
      "two hours of clearing rubbish one day a month",
      "one day a month, two hours",
      "two hours a month"
     ]
    },
    {
     "q": "What second benefit does the speaker offer?",
     "a": [
      "getting to know one’s neighbours",
      "getting to know your neighbours",
      "meeting neighbours"
     ]
    },
    {
     "q": "How does the speaker answer the objection about two hours?",
     "a": [
      "a hundred volunteers make two hundred hours",
      "100 volunteers means 200 hours",
      "two hundred hours can change a lot"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short speech (120–150 words) persuading people in your building or street to give two hours a month to something useful. Correct one false idea, grant one objection and answer it, and end with an appeal.",
   "sub": "Uses বরং and সীমাবদ্ধ নয়, answers a real objection and closes with a balanced pair of imperatives, in the আপনি register throughout.",
   "use": [
    "বরং",
    "সীমাবদ্ধ",
    "প্রস্তাব",
    "প্রতিবেশী"
   ],
   "model": [
    "আমরা অনেক বছর ধরে পাশাপাশি থাকি, কিন্তু আমরা কি সত্যিই ভালো প্রতিবেশী? আমি আজ অভিযোগ করতে আসিনি, বরং একটি প্রস্তাব নিয়ে এসেছি। আমাদের বাড়ির নিচে একটি ঘর অনেক দিন ধরে বন্ধ। মাসে দুই ঘণ্টা সময় দিলে আমরা সেখানে বাচ্চাদের জন্য একটি ছোট গ্রন্থাগার তৈরি করতে পারি। কাজটি কেবল বই রাখার মধ্যেই সীমাবদ্ধ নয়; সেখানে বাচ্চারা একসাথে পড়বে, আর আমরাও একে অপরকে চিনব। এর জন্য অনেক টাকাও লাগবে না: আপনাদের ঘরে যে বইগুলো কেউ আর পড়ে না, সেগুলো দিয়েই শুরু করা যায়। অনেকে বলবেন, সময় নেই। আমরা সবাই যে ব্যস্ত, তা আমি স্বীকার করি। তবে প্রতি মাসে আমরা তার চেয়ে অনেক বেশি সময় ফোনে কাটাই। আগামী শুক্রবার বিকালে আমি নিচের ঘরটি খুলে রাখব। তাই জিজ্ঞাসা করবেন না কে শুরু করবে; আসুন, আমরাই শুরু করি।",
    "Corrects an expectation with বরং, widens the claim with সীমাবদ্ধ নয়, grants the objection before answering it and ends on a balanced appeal."
   ]
  }
 },
 {
  "level": "C1",
  "title": "শেষ ট্রেন: telling a story across times",
  "goal": "Tell a story that moves between background, main events, earlier events and other people’s words.",
  "can": [
   "I can keep reported thoughts in their own tense: সে বলেছিল … পারছে না.",
   "I can step back to an earlier event with -এছিল.",
   "I can use the present to bring a past event close."
  ],
  "words": [
   [
    "হঠাৎ",
    "suddenly",
    "adv",
    "hoṭhat"
   ],
   [
    "অবশেষে",
    "at last",
    "adv",
    "ôbosheshe"
   ],
   [
    "সঙ্গে সঙ্গে",
    "at once, immediately",
    "adv",
    "sôngge sôngge"
   ],
   [
    "কেঁপে ওঠা",
    "to shiver, to start trembling",
    "v",
    "kẽpe oṭha"
   ],
   [
    "উঠে দাঁড়ানো",
    "to stand up",
    "v",
    "uṭhe dãṛano"
   ],
   [
    "থামা",
    "to stop",
    "v",
    "thama"
   ],
   [
    "অন্ধকার",
    "dark; darkness",
    "n",
    "ondhokar"
   ],
   [
    "কথা দেওয়া",
    "to promise, to give one’s word",
    "v",
    "kôtha deoa"
   ],
   [
    "বারবার",
    "again and again",
    "adv",
    "barbar"
   ],
   [
    "বৃদ্ধ",
    "old (of a person)",
    "adj",
    "briddho"
   ],
   [
    "মধ্যরাত",
    "midnight",
    "n",
    "moddhorat"
   ],
   [
    "পদত্যাগ করা",
    "to resign",
    "v",
    "pôdotæg kôra"
   ],
   [
    "সংবিধান",
    "constitution",
    "n",
    "śoṅbidhan"
   ],
   [
    "চিৎকার",
    "shout, scream",
    "n",
    "citkar"
   ]
  ],
  "grammar": {
   "title": "Narrative tenses and whose “now” it is",
   "summary": "সে বলেছিল সে এটা বিশ্বাস করতে পারছে না। (He said he couldn’t believe it.)",
   "body": [
    "**Reported words keep their own time.** English shifts the tense back after “said”; Bengali leaves the thought as the person had it: **সে বলেছিল সে এটা বিশ্বাস করতে পারছে না।** (He said he couldn’t believe it.) Literally: he had said he cannot believe it. A plan stays in the future: **তিনি আমাকে বলেছিলেন যে তিনি ভেনিস যাবেন।** (He told me he would go to Venice.)",
    "**Watching through someone’s eyes.** The same thing happens after seeing and noticing: **টম যখন দেখলো যে মেরি আর কথা শুনছে না তখন সে সঙ্গে সঙ্গে কথা বন্ধ করে দিলো।** (Tom stopped talking as soon as he noticed Mary wasn’t listening anymore.) The main events are in the simple past (দেখলো, দিলো); what Tom sees is in the present (শুনছে না).",
    "**Stepping back.** The **-এছিল** past takes the reader to a point that is finished and at some distance: **বাইরে গিয়ে ঠাণ্ডায় কেঁপে উঠেছিলাম।** (I shivered with cold when I went outside.) In a story told in the simple past, it marks what happened before the scene. Bengali also uses it where English has a plain past, so do not translate it as “had” every time.",
    "**The present for past events.** History and news can be told in the present: **১৯৭২ সালে বাংলাদেশের সংবিধান লেখা হয়।** (The Constitution of Bangladesh was written in 1972.) In a story the same present brings a scene close, or runs quickly through many years."
   ],
   "ex": [
    [
     "সে বলেছিল সে এটা বিশ্বাস করতে পারছে না।",
     "se bolechhilo se eṭa bishshas korte parchhe na. — He said he couldn’t believe it."
    ],
    [
     "তিনি আমাকে বলেছিলেন যে তিনি ভেনিস যাবেন।",
     "tini amake bolechhilen je tini bhenis jaben. — He told me he would go to Venice."
    ],
    [
     "টম যখন দেখলো যে মেরি আর কথা শুনছে না তখন সে সঙ্গে সঙ্গে কথা বন্ধ করে দিলো।",
     "ṭôm jôkhon dekhlo je meri ar kôtha shunchhe na tôkhon se sôngge sôngge kôtha bôndho kore dilo. — Tom stopped talking as soon as he noticed Mary wasn’t listening anymore."
    ],
    [
     "বাইরে গিয়ে ঠাণ্ডায় কেঁপে উঠেছিলাম।",
     "baire giye ṭhanḍay kẽpe uṭhechhilam. — I shivered with cold when I went outside."
    ],
    [
     "১৯৭২ সালে বাংলাদেশের সংবিধান লেখা হয়।",
     "1972 sale bangladesher sôngbidhan lekha hôy. — The Constitution of Bangladesh was written in 1972."
    ],
    [
     "হঠাৎ পদত্যাগ করলেন রাষ্ট্রপতি।",
     "hôṭhat pôdotæg korlen rashṭropoti. — The president suddenly resigned."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: He said he couldn’t believe it. (সে বলেছিল …; keep his own tense)",
     [
      "সে বলেছিল সে এটা বিশ্বাস করতে পারছে না।",
      "সে বলেছিল যে সে এটা বিশ্বাস করতে পারছে না।"
     ]
    ],
    [
     "Say in Bengali: He told me he would go to Venice. (respectful, with যে)",
     [
      "তিনি আমাকে বলেছিলেন যে তিনি ভেনিস যাবেন।"
     ]
    ],
    [
     "Say in Bengali, using the historical present: The Constitution of Bangladesh was written in 1972.",
     [
      "১৯৭২ সালে বাংলাদেশের সংবিধান লেখা হয়।"
     ]
    ],
    [
     "Say in Bengali: The rain stopped at last. (perfect)",
     [
      "অবশেষে বৃষ্টি থেমেছে।"
     ]
    ],
    [
     "Say in Bengali: He heard a shout. (respectful, -এছিলেন)",
     [
      "তিনি একটি চিৎকার শুনেছিলেন।"
     ]
    ]
   ],
   "mistake": [
    "তিনি আমাকে বলেছিলেন যে তিনি ভেনিস গিয়েছিলেন।",
    "তিনি আমাকে বলেছিলেন যে তিনি ভেনিস যাবেন।",
    "For “he would go”, keep the future he used himself. গিয়েছিলেন means that he had already gone."
   ]
  },
  "dialogue": {
   "title": "তারপর কী হলো?",
   "lines": [
    [
     "A",
     "কাল রাতে হঠাৎ ট্রেন থেমে গেল। মধ্যরাত, চারদিকে অন্ধকার।",
     "kal rate hôṭhat ṭren theme gælo. moddhorat, chardike ôndhokar. — Last night the train suddenly stopped. Midnight, darkness all round."
    ],
    [
     "B",
     "তুমি ভয় পাওনি?",
     "tumi bhôy paoni? — Weren’t you scared?"
    ],
    [
     "A",
     "প্রথমে না। তারপর একটা চিৎকার শুনলাম। আমি সঙ্গে সঙ্গে উঠে দাঁড়ালাম।",
     "prothome na. tarpor ækṭa chitkar shunlam. ami sôngge sôngge uṭhe dãṛalam. — Not at first. Then I heard a scream. I stood up at once."
    ],
    [
     "B",
     "কে চিৎকার করেছিল?",
     "ke chitkar korechhilo? — Who had screamed?"
    ],
    [
     "A",
     "একটা ছোট ছেলে। সে বলল, জানালার বাইরে একজন মানুষ দাঁড়িয়ে আছে।",
     "ækṭa chhoṭo chhele. se bollo, janalar baire ækjon manush dãṛiye achhe. — A little boy. He said there was a man standing outside the window."
    ],
    [
     "B",
     "সত্যিই কেউ ছিল?",
     "sottii keu chhilo? — Was there really someone?"
    ],
    [
     "A",
     "ছিল তো! ট্রেনের চালক। তিনি আলো হাতে চাবি খুঁজছিলেন। অবশেষে পেয়েছেন।",
     "chhilo to! ṭrener chalok. tini alo hate chabi khũjchhilen. ôbosheshe peyechhen. — There was! The train driver. He was looking for his keys with a light in his hand. He found them at last."
    ],
    [
     "B",
     "আর আমি ভাবছিলাম তুমি একটা ভূতের গল্প বলছ!",
     "ar ami bhabchhilam tumi ækṭa bhuter gôlpo bolchho! — And there I was thinking you were telling a ghost story!"
    ]
   ],
   "qs": [
    {
     "q": "Who screamed?",
     "a": [
      "a little boy",
      "a small boy",
      "a boy",
      "the boy"
     ]
    },
    {
     "q": "Who was outside the window, and why?",
     "a": [
      "the train driver, looking for his keys",
      "the driver was looking for his keys",
      "the driver",
      "the train driver"
     ]
    },
    {
     "q": "What kind of story did B expect?",
     "a": [
      "a ghost story",
      "ghost story"
     ]
    }
   ]
  },
  "text": {
   "title": "শেষ ট্রেন",
   "kind": "Story",
   "paras": [
    [
     "ট্রেনটা যখন ছাড়ল, তখন প্রায় মধ্যরাত। আমার সামনে একজন বৃদ্ধা মহিলা বসে ছিলেন। তাঁর হাতে একটা চিঠি। তিনি চিঠিটা বারবার খুলছিলেন, আবার বন্ধ করছিলেন।",
     "ṭrenṭa jôkhon chhaṛlo, tôkhon pray moddhorat. amar samne ækjon briddha mohila bose chhilen. tãr hate ækṭa chiṭhi. tini chiṭhiṭa barbar khulchhilen, abar bôndho korchhilen. — It was almost midnight when the train left. An old woman was sitting opposite me. In her hand was a letter. She kept opening the letter and closing it again."
    ],
    [
     "তিনি বললেন, চল্লিশ বছর আগে এই স্টেশন থেকেই তাঁর ভাই বিদেশে চলে গিয়েছিলেন। ভাই কথা দিয়েছিলেন যে তিনি এক বছরের মধ্যে ফিরে আসবেন। এক বছর যায়, দশ বছর যায়। চিঠি আসে, ভাই আসেন না।",
     "tini bollen, chollish bôchhor age ei sṭeshon thekei tãr bhai bideshe chole giyechhilen. bhai kôtha diyechhilen je tini æk bôchhorer moddhe phire asben. æk bôchhor jay, dôsh bôchhor jay. chiṭhi ase, bhai asen na. — She said that forty years ago her brother had left for abroad from this very station. Her brother had promised that he would come back within a year. One year goes by, ten years go by. Letters come; her brother does not."
    ],
    [
     "হঠাৎ ট্রেনটা থামল। মহিলা সঙ্গে সঙ্গে উঠে দাঁড়ালেন। জানালার বাইরে, অন্ধকার স্টেশনে, একজন বৃদ্ধ মানুষ একা দাঁড়িয়ে আছেন। তখন আমি বুঝলাম কেন তিনি চিঠিটা বারবার খুলছিলেন: ওটা গত সপ্তাহে এসেছিল।",
     "hôṭhat ṭrenṭa thamlo. mohila sôngge sôngge uṭhe dãṛalen. janalar baire, ôndhokar sṭeshone, ækjon briddho manush æka dãṛiye achhen. tôkhon ami bujhlam kæno tini chiṭhiṭa barbar khulchhilen: oṭa gôto sôptahe esechhilo. — Suddenly the train stopped. The woman stood up at once. Outside the window, in the dark station, an old man is standing alone. Then I understood why she had kept opening the letter: it had come last week."
    ]
   ],
   "qs": [
    {
     "q": "What had the brother promised?",
     "a": [
      "to come back within a year",
      "that he would come back within a year",
      "to return within a year"
     ]
    },
    {
     "q": "Why does the second paragraph switch to the present (যায়, আসে)?",
     "a": [
      "to run quickly through many years",
      "to pass quickly over the years",
      "to show the years passing",
      "to make the years vivid"
     ]
    },
    {
     "q": "What does the last line let us understand?",
     "a": [
      "the letter said her brother was coming back",
      "her brother had written that he was coming",
      "the man is her brother",
      "the brother has come back"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal at work: সভা or মিটিং?",
  "goal": "Switch register within one task: the same message to a client, a colleague and the public.",
  "can": [
   "I can apologise at three levels, from ক্ষমা চাচ্ছি to আন্তরিক ক্ষমাপ্রার্থনা.",
   "I can turn a personal request into an impersonal notice with -র পরামর্শ দেওয়া হচ্ছে.",
   "I can keep polite verb forms for an absent client while using তুমি with a colleague."
  ],
  "words": [
   [
    "সভা",
    "meeting (formal)",
    "n",
    "śobha"
   ],
   [
    "মিটিং",
    "meeting (everyday)",
    "n",
    "miṭing"
   ],
   [
    "উপস্থিত",
    "present, in attendance",
    "adj",
    "uposthito"
   ],
   [
    "উপস্থিতি",
    "attendance, presence",
    "n",
    "uposthiti"
   ],
   [
    "নিশ্চিত করা",
    "to confirm; to make sure",
    "v",
    "nishchito kôra"
   ],
   [
    "আসন",
    "seat, place",
    "n",
    "aśon"
   ],
   [
    "সীমিত",
    "limited (in number)",
    "adj",
    "simitô"
   ],
   [
    "আন্তরিক",
    "sincere",
    "adj",
    "antorik"
   ],
   [
    "ক্ষমাপ্রার্থনা",
    "apology (formal)",
    "n",
    "khômaprarthona"
   ],
   [
    "ক্ষমা চাওয়া",
    "to apologise",
    "v",
    "khoma caōẇa"
   ],
   [
    "অসুবিধা",
    "inconvenience, difficulty",
    "n",
    "ośubidha"
   ],
   [
    "জানানো",
    "to inform, to let know",
    "v",
    "jananō"
   ],
   [
    "চালক",
    "driver",
    "n",
    "calok"
   ],
   [
    "সাবধানে",
    "carefully",
    "adv",
    "sabdhane"
   ]
  ],
  "grammar": {
   "title": "Switching register: person, vocabulary and the impersonal notice",
   "summary": "অনুগ্রহ করে আমার আন্তরিক ক্ষমাপ্রার্থনা স্বীকার করবেন। (Please accept my sincere apologies.)",
   "body": [
    "You already choose between আপনি and তুমি. At work the choice of **words** has to match. To a friend: **আমি তোমার কাছে ক্ষমা চাচ্ছি।** (I owe you an apology.) From a company to its customers: **অসুবিধার জন্য আমাদের ক্ষমা করবেন।** (Excuse us for the inconvenience.) In a formal letter: **অনুগ্রহ করে আমার আন্তরিক ক্ষমাপ্রার্থনা স্বীকার করবেন।** (Please accept my sincere apologies.) The last two use the future form **করবেন** as a polite request.",
    "Some things have two names. Among colleagues you will hear the English loan: **মিটিং আজ না কাল?** (Is the meeting today or tomorrow?) In a formal message use **সভা**, with a formal verb phrase: **আমি সভাতে উপস্থিত থাকতে পারব না।** (I can’t attend the meeting.)",
    "Formal messages turn actions into nouns and give a reason: **আমাদের আপনার উপস্থিতি নিশ্চিত করতে হবে কারণ আসন সীমিত।** (We need you to confirm your attendance because places are limited.) Compare উপস্থিত (present) with **উপস্থিতি** (attendance).",
    "A public notice addresses nobody directly. The advice is “given” in the passive, and the people concerned take -দের: **গাড়ি চালকদের সাবধানে গাড়ি চালানোর পরামর্শ দেওয়া হচ্ছে।** (Motorists are advised to drive with caution.)",
    "Respect follows the person spoken **about** as well. You may say তুমি to a colleague and still use উনি with **আসবেন** for the client you are both discussing."
   ],
   "ex": [
    [
     "আমি তোমার কাছে ক্ষমা চাচ্ছি।",
     "ami tomar kachhe khôma chachchhi. — I owe you an apology."
    ],
    [
     "অসুবিধার জন্য আমাদের ক্ষমা করবেন।",
     "ôsubidhar jonno amader khôma korben. — Excuse us for the inconvenience."
    ],
    [
     "অনুগ্রহ করে আমার আন্তরিক ক্ষমাপ্রার্থনা স্বীকার করবেন।",
     "onugroho kore amar antorik khômaprarthona sikar korben. — Please accept my sincere apologies."
    ],
    [
     "মিটিং আজ না কাল?",
     "miṭing aj na kal? — Is the meeting today or tomorrow?"
    ],
    [
     "আমাদের আপনার উপস্থিতি নিশ্চিত করতে হবে কারণ আসন সীমিত।",
     "amader apnar uposthiti nishchito korte hobe karon ason simito. — We need you to confirm your attendance because places are limited."
    ],
    [
     "গাড়ি চালকদের সাবধানে গাড়ি চালানোর পরামর্শ দেওয়া হচ্ছে।",
     "gaṛi chalokder sabdhane gaṛi chalanor pôramôrsho deoa hochchhe. — Motorists are advised to drive with caution."
    ]
   ],
   "drills": [
    [
     "Formal letter: Please accept my sincere apologies.",
     [
      "অনুগ্রহ করে আমার আন্তরিক ক্ষমাপ্রার্থনা স্বীকার করবেন।"
     ]
    ],
    [
     "To a colleague, informally: Is the meeting today or tomorrow?",
     [
      "মিটিং আজ না কাল?"
     ]
    ],
    [
     "Formally, without the English loan: I can’t attend the meeting. (সভাতে)",
     [
      "আমি সভাতে উপস্থিত থাকতে পারব না।",
      "আমি সভায় উপস্থিত থাকতে পারব না।"
     ]
    ],
    [
     "From a company to its customers: Excuse us for the inconvenience.",
     [
      "অসুবিধার জন্য আমাদের ক্ষমা করবেন।"
     ]
    ],
    [
     "Public notice: Motorists are advised to drive with caution.",
     [
      "গাড়ি চালকদের সাবধানে গাড়ি চালানোর পরামর্শ দেওয়া হচ্ছে।"
     ]
    ],
    [
     "To a friend: I owe you an apology. (ক্ষমা চাচ্ছি)",
     [
      "আমি তোমার কাছে ক্ষমা চাচ্ছি।"
     ]
    ]
   ],
   "mistake": [
    "উনি আজ আসবে না, কাল আসবে।",
    "উনি আজ আসবেন না, কাল আসবেন।",
    "উনি needs the polite ending -বেন even when the person you are talking to is তুমি."
   ]
  },
  "dialogue": {
   "title": "এক মিনিটে দুই রকম কথা",
   "lines": [
    [
     "A",
     "টম, মিটিং আজ না কাল?",
     "ṭôm, miṭing aj na kal? — Tom, is the meeting today or tomorrow?"
    ],
    [
     "B",
     "আজ! তোমাকে কেউ বলেনি? আমারই ভুল, আমি তোমার কাছে ক্ষমা চাচ্ছি।",
     "aj! tomake keu boleni? amari bhul, ami tomar kachhe khôma chachchhi. — Today! Didn’t anyone tell you? It’s my fault, I apologise."
    ],
    [
     "A",
     "ব্যাপার না। একটু চুপ করো, একটা ফোন এসেছে। … নমস্কার। আপনাকে অপেক্ষা করিয়ে রেখেছিলাম, আমাকে ক্ষমা করবেন।",
     "bæpar na. ekṭu chup kôro, ækṭa phon esechhe. … nômoshkar. apnake opekkha koriye rekhechhilam, amake khôma korben. — Never mind. Be quiet a second, there’s a call. … Hello. I kept you waiting; please forgive me."
    ],
    [
     "C",
     "নমস্কার। আমি আজকের সভাতে উপস্থিত থাকতে পারব না। অনুগ্রহ করে সবাইকে জানাবেন।",
     "nômoshkar. ami ajker sôbhate uposthito thakte parbo na. onugroho kore sôbaike janaben. — Hello. I cannot attend today’s meeting. Kindly let everyone know."
    ],
    [
     "A",
     "অবশ্যই। আগামীকাল আরেকটি সভা আছে। আসন সীমিত, তাই আমাদের আপনার উপস্থিতি নিশ্চিত করতে হবে।",
     "oboshshoi. agamikal arekṭi sôbha achhe. ason simito, tai amader apnar uposthiti nishchito korte hobe. — Certainly. There is another meeting tomorrow. Places are limited, so we need to confirm your attendance."
    ],
    [
     "C",
     "আগামীকাল আমি উপস্থিত থাকব। অসুবিধার জন্য ক্ষমা করবেন।",
     "agamikal ami uposthito thakbo. ôsubidhar jonno khôma korben. — I shall be present tomorrow. Please excuse the inconvenience."
    ],
    [
     "A",
     "ধন্যবাদ। … টম, উনি আজ আসবেন না, কাল আসবেন। তুমি সবাইকে বলে দাও।",
     "dhonnobad. … ṭôm, uni aj asben na, kal asben. tumi sôbaike bole dao. — Thank you. … Tom, he’s not coming today, he’s coming tomorrow. Tell everyone, will you?"
    ],
    [
     "B",
     "ঠিক আছে। ফোনে তুমি একদম অন্য মানুষ!",
     "ṭhik achhe. phone tumi ækdom onno manush! — OK. You’re a completely different person on the phone!"
    ]
   ],
   "qs": [
    {
     "q": "Which word does the client (C) use for “meeting”, and which do A and Tom use?",
     "a": [
      "সভা and মিটিং",
      "সভা, মিটিং",
      "client সভা, colleagues মিটিং",
      "sôbha and miṭing",
      "sobha and miting"
     ]
    },
    {
     "q": "Why does A say আসবেন to Tom, although A calls him তুমি?",
     "a": [
      "because A is talking about the client",
      "the client is respected",
      "out of respect for the client",
      "the verb is about the client"
     ]
    },
    {
     "q": "Why must the client confirm?",
     "a": [
      "places are limited",
      "seats are limited",
      "limited places"
     ]
    }
   ]
  },
  "text": {
   "title": "একই খবর, তিনটি বার্তা",
   "kind": "Letter",
   "paras": [
    [
     "ক্রেতাদের কাছে চিঠি: আগামীকাল সকাল দশটায় আমাদের অফিসে একটি সভা অনুষ্ঠিত হবে। আসন সীমিত; অনুগ্রহ করে আপনার উপস্থিতি নিশ্চিত করবেন। অসুবিধার জন্য আমাদের ক্ষমা করবেন।",
     "kretader kachhe chiṭhi: agamikal sôkal dôshṭay amader ophise ekṭi sôbha onushṭhito hobe. ason simito; onugroho kore apnar uposthiti nishchito korben. ôsubidhar jonno amader khôma korben. — Letter to customers: A meeting will be held at our office at ten o’clock tomorrow morning. Places are limited; kindly confirm your attendance. Please excuse us for the inconvenience."
    ],
    [
     "দরজায় বিজ্ঞপ্তি: সভার কারণে আগামীকাল সকালে প্রধান দরজা বন্ধ থাকবে। সবাইকে পাশের দরজা ব্যবহার করার অনুরোধ করা হচ্ছে।",
     "dôrjay biggopti: sôbhar karone agamikal sôkale prodhan dôrja bôndho thakbe. sôbaike pasher dôrja bæbohar kôrar onurodh kôra hochchhe. — Notice on the door: Because of the meeting the main door will be closed tomorrow morning. Everyone is requested to use the side door."
    ],
    [
     "টমের কাছে বার্তা: টম, কাল দশটায় মিটিং, ভুলে যেও না! সামনের দরজা বন্ধ, পাশেরটা দিয়ে এসো। আর চা তোমার দায়িত্ব।",
     "ṭômer kachhe barta: ṭôm, kal dôshṭay miṭing, bhule jeo na! samner dôrja bôndho, pasherṭa diye eso. ar cha tomar dayitto. — Message to Tom: Tom, meeting at ten tomorrow, don’t forget! The front door’s closed, come in by the side one. And tea is your job."
    ]
   ],
   "qs": [
    {
     "q": "Which of the three texts addresses nobody directly?",
     "a": [
      "the notice",
      "the notice on the door",
      "the second",
      "the door notice"
     ]
    },
    {
     "q": "What corresponds in Tom’s message to প্রধান দরজা in the notice?",
     "a": [
      "সামনের দরজা",
      "the front door",
      "samner dôrja"
     ]
    },
    {
     "q": "What is Tom responsible for?",
     "a": [
      "the tea",
      "tea"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You run a small company. A delivery arrived a week late and an important customer whom you have never met has complained in writing. Write the one-sentence apology that closes your formal letter.",
    "criteria": [
     "Opens the request with অনুগ্রহ করে",
     "Uses the formal noun ক্ষমাপ্রার্থনা, not the everyday ক্ষমা চাচ্ছি",
     "Uses the polite future request in -বেন"
    ],
    "model": [
     "অনুগ্রহ করে আমার আন্তরিক ক্ষমাপ্রার্থনা স্বীকার করবেন।",
     "onugroho kore amar antorik khômaprarthona sikar korben. — Please accept my sincere apologies."
    ],
    "evidence": [
     "অসুবিধার জন্য আমাদের ক্ষমা করবেন।",
     "ôsubidhar jonno amader khôma korben. — Excuse us for the inconvenience."
    ]
   },
   {
    "prompt": "An hour later you reach a café where your close friend has been waiting for you. You use তুমি with each other. Apologise for keeping your friend waiting.",
    "criteria": [
     "Uses তোমাকে and not আপনাকে",
     "Uses করবে or করো, not করবেন",
     "Avoids written formulas such as আন্তরিক ক্ষমাপ্রার্থনা"
    ],
    "model": [
     "আমাকে ক্ষমা করবে আমি তোমাকে অপেক্ষা করিয়ে রেখেছিলাম।",
     "amake khôma korbe ami tomake opekkha koriye rekhechhilam. — I’m sorry I kept you waiting."
    ],
    "evidence": [
     "আমি তোমার কাছে ক্ষমা চাচ্ছি।",
     "ami tomar kachhe khôma chachchhi. — I owe you an apology."
    ]
   },
   {
    "prompt": "You are ill and will miss today’s meeting. In one task, leave a formal voice message for the director, whom you address as আপনি, and then tell your colleague Tom, whom you address as তুমি.",
    "criteria": [
     "Says সভা and উপস্থিত থাকতে পারব না to the director",
     "Closes to the director with ক্ষমা করবেন",
     "Switches to মিটিং or a plain verb and তুমি forms with Tom"
    ],
    "model": [
     "আমি সভাতে উপস্থিত থাকতে পারব না। অসুবিধার জন্য আমাকে ক্ষমা করবেন। … টম, আমি আজ মিটিংয়ে আসবো না। তুমি সবাইকে বলে দাও।",
     "ami sôbhate uposthito thakte parbo na. ôsubidhar jonno amake khôma korben. … ṭôm, ami aj miṭinge asbo na. tumi sôbaike bole dao. — I cannot attend the meeting. Please excuse me for the inconvenience. … Tom, I’m not coming to the meeting today. Tell everyone, will you?"
    ],
    "evidence": [
     "আমি সভাতে উপস্থিত থাকতে পারব না।",
     "ami sôbhate uposthito thakte parbo na. — I can’t attend the meeting."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "অর্থাৎ, মূলত: summarising and paraphrasing",
  "goal": "Summarise a longer text fairly: restate, select, attribute and compress in formal style.",
  "can": [
   "I can restate a point more clearly with অর্থাৎ.",
   "I can pick out the core with মূলত and মূল বক্তব্য.",
   "I can report a source without judging it, and compress a clause into a noun phrase."
  ],
  "words": [
   [
    "অর্থাৎ",
    "that is, in other words",
    "conj",
    "orthat"
   ],
   [
    "মূলত",
    "mainly, basically",
    "adv",
    "muloto"
   ],
   [
    "উদাহরণস্বরূপ",
    "for example",
    "adv",
    "udahorônsorup"
   ],
   [
    "বক্তব্য",
    "statement, argument; speech",
    "n",
    "bôktobbo"
   ],
   [
    "উল্লেখ করা",
    "to mention",
    "v",
    "ullekh kôra"
   ],
   [
    "ভূমিকা",
    "role",
    "n",
    "bhumika"
   ],
   [
    "ভূমিকা পালন করা",
    "to play a role",
    "v",
    "bhumika palon kôra"
   ],
   [
    "অভিযোগ",
    "complaint; accusation",
    "n",
    "obhijōg"
   ],
   [
    "সাড়া",
    "response",
    "n",
    "saṛa"
   ],
   [
    "সম্মুখীন হওয়া",
    "to face, to encounter (a difficulty)",
    "v",
    "sommukhin hôoa"
   ],
   [
    "কর্তৃপক্ষ",
    "the authorities",
    "n",
    "kortripokkho"
   ],
   [
    "বাসিন্দা",
    "resident",
    "n",
    "basinda"
   ],
   [
    "বাণিজ্য",
    "trade, commerce",
    "n",
    "banijjo"
   ],
   [
    "অনুকূলে",
    "in favour of",
    "adv",
    "onukule"
   ],
   [
    "দুর্ঘটনা",
    "accident",
    "n",
    "durghoṭona"
   ]
  ],
  "grammar": {
   "title": "Restating, selecting and compressing",
   "summary": "অর্থাৎ দ্বিপক্ষীয় বাণিজ্য এখন বাংলাদেশের অনুকূলে। (That is, bilateral trade is now in favor of Bangladesh.)",
   "body": [
    "**Restate.** **অর্থাৎ** gives the same content again in a form the reader can use. It can open a sentence that interprets what came before: **অর্থাৎ দ্বিপক্ষীয় বাণিজ্য এখন বাংলাদেশের অনুকূলে।** (That is, bilateral trade is now in favor of Bangladesh.) Or it can stand inside one: **তামোরি ১৯৪৫ সালে জন্মগ্রহণ করেছিলেন, অর্থাৎ যখন দ্বিতীয় বিশ্বযুদ্ধ শেষ হয়েছিল।** (Tamori was born in 1945, that is, when World War II ended.)",
    "**Select.** **মূলত** says that you are leaving the details out: **খেলাটি মূলত দুজনে খেলা হয়, একজন ফেন্সার অন্যজনের প্রতিদ্বন্দ্বী।** (The sport is primarily played in a duel format, one fencer dueling another.) **উদাহরণস্বরূপ** does the opposite and lets one detail back in.",
    "**Attribute.** Name the source, then give the claim in the present: **শওকত হোসেন তাঁর বক্তব্যে বলেন, বাংলাদেশ একটি বাণিজ্যনির্ভর দেশ।** (Shaukat Hossain said in his speech, Bangladesh is a trade-dependent country.) The claim stays his and does not become yours.",
    "**Compress.** **-এ** plus **ও** packs a whole “although they did” clause into one word: **বারবার অভিযোগ করেও কোনো সাড়া মেলেনি।** (There was no reply, even after several complaints.) Fixed pairs such as **ভূমিকা পালন করা** and **সম্মুখীন হওয়া** replace longer explanations: **তিনি গুরুত্বপূর্ণ একটি ভূমিকা পালন করেছেন।** (He played an important part.)"
   ],
   "ex": [
    [
     "তামোরি ১৯৪৫ সালে জন্মগ্রহণ করেছিলেন, অর্থাৎ যখন দ্বিতীয় বিশ্বযুদ্ধ শেষ হয়েছিল।",
     "tamori 1945 sale jônmogrohon korechhilen, ôrthat jôkhon ditiyo bishshojuddho shesh hoyechhilo. — Tamori was born in 1945, that is, when World War II ended."
    ],
    [
     "অর্থাৎ দ্বিপক্ষীয় বাণিজ্য এখন বাংলাদেশের অনুকূলে।",
     "ôrthat dipokkhiyo banijjo ækhon bangladesher onukule. — That is, bilateral trade is now in favor of Bangladesh."
    ],
    [
     "শওকত হোসেন তাঁর বক্তব্যে বলেন, বাংলাদেশ একটি বাণিজ্যনির্ভর দেশ।",
     "shôukot hosen tãr bôktobbe bôlen, bangladesh ekṭi banijjonirbhor desh. — Shaukat Hossain said in his speech, Bangladesh is a trade-dependent country."
    ],
    [
     "বারবার অভিযোগ করেও কোনো সাড়া মেলেনি।",
     "barbar obhijog koreo kono saṛa meleni. — There was no reply, even after several complaints."
    ],
    [
     "তিনি গুরুত্বপূর্ণ একটি ভূমিকা পালন করেছেন।",
     "tini guruttopurno ekṭi bhumika palon korechhen. — He played an important part."
    ],
    [
     "খেলাটি মূলত দুজনে খেলা হয়, একজন ফেন্সার অন্যজনের প্রতিদ্বন্দ্বী।",
     "khælaṭi muloto dujône khæla hôy, ækjon phensar onnojôner protidôndi. — The sport is primarily played in a duel format, one fencer dueling another."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: There was no reply, even after several complaints.",
     [
      "বারবার অভিযোগ করেও কোনো সাড়া মেলেনি।"
     ]
    ],
    [
     "Say in Bengali: He played an important part. (respectful, perfect)",
     [
      "তিনি গুরুত্বপূর্ণ একটি ভূমিকা পালন করেছেন।",
      "তিনি একটি গুরুত্বপূর্ণ ভূমিকা পালন করেছেন।"
     ]
    ],
    [
     "Interpret the figures: That is, bilateral trade is now in favour of Bangladesh.",
     [
      "অর্থাৎ দ্বিপক্ষীয় বাণিজ্য এখন বাংলাদেশের অনুকূলে।"
     ]
    ],
    [
     "Say in Bengali: He didn’t complain about anything. (respectful; কোনো বিষয়ে)",
     [
      "তিনি কোনো বিষয়ে অভিযোগ করেননি।"
     ]
    ],
    [
     "Attribute in the present: Shaukat Hossain said in his speech, Bangladesh is a trade-dependent country.",
     [
      "শওকত হোসেন তাঁর বক্তব্যে বলেন, বাংলাদেশ একটি বাণিজ্যনির্ভর দেশ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "এক কথায় বলুন",
   "lines": [
    [
     "A",
     "বাসিন্দাদের চিঠিটা দশ পাতার! আপনি কি এক কথায় বলতে পারবেন?",
     "basindader chiṭhiṭa dôsh patar! apni ki æk kôthay bolte parben? — The residents’ letter is ten pages long! Can you put it in a word?"
    ],
    [
     "B",
     "তাঁরা মূলত রাস্তার আলো ফেরত চান।",
     "tãra muloto rastar alo pherot chan. — Basically, they want the street lights back."
    ],
    [
     "A",
     "বাকি নয় পাতায় কী আছে?",
     "baki nôy patay ki achhe? — And what’s in the other nine pages?"
    ],
    [
     "B",
     "অভিযোগ। বারবার অভিযোগ করেও কোনো সাড়া মেলেনি, অর্থাৎ আমরা উত্তর দিইনি।",
     "obhijog. barbar obhijog koreo kono saṛa meleni, ôrthat amra uttor diini. — Complaints. There was no reply even after several complaints; in other words, we did not answer."
    ],
    [
     "A",
     "চিঠিতে কি কোনো দুর্ঘটনার কথা উল্লেখ করা হয়েছে?",
     "chiṭhite ki kono durghoṭnar kôtha ullekh kôra hoyechhe? — Does the letter mention any accident?"
    ],
    [
     "B",
     "হ্যাঁ, দুটি দুর্ঘটনার কথা। তবে কারণ যে অন্ধকার, সেটা তাঁদের দাবি।",
     "hæ̃, duṭi durghoṭnar kôtha. tôbe karon je ôndhokar, seṭa tãder dabi. — Yes, two accidents. But that darkness was the cause is their claim."
    ],
    [
     "A",
     "ভালো করেছেন, দাবি আর প্রমাণ আলাদা রেখেছেন। সারাংশে সেটাও লিখুন।",
     "bhalo korechhen, dabi ar proman alada rekhechhen. sarangshe seṭao likhun. — Good, you have kept claim and proof apart. Put that in the summary too."
    ],
    [
     "B",
     "লিখব। আর প্রথম কথা হবে: এবার উত্তর দিন।",
     "likhbo. ar prothom kôtha hobe: ebar uttor din. — I will. And the first line will be: this time, answer."
    ]
   ],
   "qs": [
    {
     "q": "What do the residents basically want?",
     "a": [
      "the street lights back",
      "street lights",
      "the lights back"
     ]
    },
    {
     "q": "What does B treat as a claim, not a fact?",
     "a": [
      "that darkness caused the accidents",
      "darkness was the cause",
      "the cause of the accidents"
     ]
    }
   ]
  },
  "text": {
   "title": "দশ পাতার চিঠি, তিনটি কথা",
   "kind": "Article",
   "paras": [
    [
     "গত মাসে আমাদের এলাকার বাসিন্দারা কর্তৃপক্ষকে দশ পাতার একটি চিঠি পাঠান। চিঠিতে তাঁরা উল্লেখ করেন যে তিন মাস ধরে রাস্তায় আলো নেই, এবং বারবার অভিযোগ করেও কোনো সাড়া মেলেনি।",
     "gôto mase amader elakar basindara kortripokkhoke dôsh patar ekṭi chiṭhi paṭhan. chiṭhite tãra ullekh kôren je tin mas dhore rastay alo nei, ebong barbar obhijog koreo kono saṛa meleni. — Last month the residents of our area sent the authorities a ten-page letter. In the letter they mention that there have been no lights in the street for three months, and that even after repeated complaints there was no response."
    ],
    [
     "চিঠিটির মূল বক্তব্য তিনটি। প্রথমত, রাতে মানুষ, বিশেষ করে বয়স্ক মানুষ, দুর্ঘটনার সম্মুখীন হচ্ছেন। দ্বিতীয়ত, দোকানগুলো তাড়াতাড়ি বন্ধ হয়ে যাচ্ছে, অর্থাৎ ব্যবসারও ক্ষতি হচ্ছে। তৃতীয়ত, বাসিন্দারা নিজেরাও ভূমিকা পালন করতে চান; উদাহরণস্বরূপ, একজন ইঞ্জিনিয়ার টাকা ছাড়াই কাজ করতে রাজি।",
     "chiṭhiṭir mul bôktobbo tinṭi. prothomoto, rate manush, bishesh kore bôyosko manush, durghoṭnar sommukhin hochchhen. ditiyoto, dokangulo taṛataṛi bôndho hoye jachchhe, ôrthat bæbsaro khoti hochchhe. tritiyoto, basindara nijerao bhumika palon korte chan; udahorônsorup, ækjon injiniyar ṭaka chhaṛai kaj korte raji. — The letter makes three main points. First, at night people, especially elderly people, are meeting with accidents. Second, the shops are closing early, which means business is suffering too. Third, the residents want to play a part themselves; for example, an engineer is willing to work without pay."
    ],
    [
     "এক কথায়, তাঁরা নতুন কিছু চাইছেন না; যে আলো আগে ছিল, মূলত তা-ই ফেরত চাইছেন। কর্তৃপক্ষ বিষয়টিকে গুরুত্ব দেবে কি না, সেটাই এখন প্রশ্ন।",
     "æk kôthay, tãra notun kichhu chaichhen na; je alo age chhilo, muloto ta-i pherot chaichhen. kortripokkho bishôyṭike gurutto debe ki na, seṭai ækhon proshno. — In a word, they are not asking for anything new; basically they want back the very lights that were there before. Whether the authorities will take the matter seriously is now the question."
    ]
   ],
   "qs": [
    {
     "q": "What is the second main point of the letter?",
     "a": [
      "shops close early and business suffers",
      "business is suffering",
      "the shops are closing early"
     ]
    },
    {
     "q": "What example shows that the residents want to help?",
     "a": [
      "an engineer will work without pay",
      "an engineer is willing to work for free",
      "an engineer will work for free"
     ]
    },
    {
     "q": "What remains open at the end?",
     "a": [
      "whether the authorities will take it seriously",
      "whether the authorities will take the matter seriously",
      "if the authorities will act"
     ]
    }
   ]
  }
 }
]);
