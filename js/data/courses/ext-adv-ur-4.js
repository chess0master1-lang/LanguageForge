import { advBlock } from './_adv.js';

// Urdu B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UR_4 = advBlock('ur', 40, [
 {
  "level": "A1",
  "title": "میرا خاندان: family",
  "goal": "Say who is in your family, who has children, and what your relatives do.",
  "can": [
   "Say who you have with میری ایک بیٹی ہے and میرے دو بچے ہیں",
   "Speak of a parent or grandparent politely with the plural ہیں",
   "Ask آپ کے خاندان میں کتنے لوگ ہیں؟"
  ],
  "words": [
   [
    "خاندان",
    "family",
    "n",
    "xāndān"
   ],
   [
    "بیٹی",
    "daughter",
    "n",
    "beṭī"
   ],
   [
    "بیٹا",
    "son",
    "n",
    "beṭā"
   ],
   [
    "بیوی",
    "wife",
    "n",
    "bīvī"
   ],
   [
    "شوہر",
    "husband",
    "n",
    "śauhar"
   ],
   [
    "بچے",
    "children",
    "n",
    "bachche"
   ],
   [
    "والد",
    "father (polite)",
    "n",
    "vālid"
   ],
   [
    "والدین",
    "parents",
    "n",
    "vālidain"
   ],
   [
    "نانی",
    "grandmother (mother’s mother)",
    "n",
    "nānī"
   ],
   [
    "دادی",
    "grandmother (father’s mother)",
    "n",
    "dādī"
   ],
   [
    "چچا",
    "uncle (father’s brother)",
    "n",
    "chachā"
   ],
   [
    "عمر",
    "age",
    "n",
    "’umr"
   ],
   [
    "مصروف",
    "busy",
    "adj",
    "masrūf"
   ],
   [
    "اکلوتی",
    "only (daughter, child) – feminine",
    "adj",
    "iklautī"
   ]
  ],
  "grammar": {
   "title": "Having relatives: میری ایک بیٹی ہے",
   "summary": "Relatives “are yours” in Urdu: ٹام کی ایک بیٹی ہے means “Tom has a daughter”.",
   "body": [
    "Urdu has no verb “to have”. For people in the family, use **کا / کی / کے** or **میرا / میری / میرے** and then **ہے / ہیں**: “ٹام کی ایک بیٹی ہے مریم۔” is “Tom has a daughter, Mary.” The owner word agrees with the relative: **بیٹی** is feminine, so **کی**.",
    "For things you own, the pattern is different: **کے پاس**. “فرانکو کے پاس نیلی جینز ہے۔” means “Franco has blue jeans.” So: **میرے دو بچے ہیں** for children, but **میرے پاس کتاب ہے** for a book.",
    "Speak of older relatives in the plural to show respect, even when you mean one person. In “امی رحیم سے ناراض ہیں۔” there is only one mother, but the verb is **ہیں**.",
    "You can chain owners: “وہ میری بیوی کی دوست ہے۔” is “She is my wife’s friend”. The owner always comes first."
   ],
   "ex": [
    [
     "ٹام کی ایک بیٹی ہے مریم۔",
     "ṭām kī ek beṭī hai maryam. — Tom has a daughter, Mary."
    ],
    [
     "کیا وہ آپ کی اکلوتی بیٹی ہے؟",
     "kyā vo āp kī iklautī beṭī hai? — Is she your only daughter?"
    ],
    [
     "وہ میری بیوی کی دوست ہے۔",
     "vo merī bīvī kī dost hai. — She’s my wife’s friend."
    ],
    [
     "میرے والد اور دادا مصروف ہیں۔",
     "mere vālid aur dādā masrūf ha͠i. — My father and grandfather are busy."
    ],
    [
     "امی رحیم سے ناراض ہیں۔",
     "ammī rahīm se nārāz ha͠i. — Mother is angry with Rahim."
    ],
    [
     "فرانکو کے پاس نیلی جینز ہے۔",
     "frānko ke pās nīlī jīnz hai. — Franco has blue jeans."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: Is she your (polite) only daughter?",
     [
      "کیا وہ آپ کی اکلوتی بیٹی ہے؟"
     ]
    ],
    [
     "Say in Urdu: She is my wife’s friend.",
     [
      "وہ میری بیوی کی دوست ہے۔"
     ]
    ],
    [
     "Say in Urdu: My mother (والدہ) and grandmother (نانی) are busy.",
     [
      "میری والدہ اور نانی مصروف ہیں۔"
     ]
    ],
    [
     "Say in Urdu: We are family.",
     [
      "ہم خاندان ہیں۔"
     ]
    ],
    [
     "Say in Urdu: I have two children.",
     [
      "میرے دو بچے ہیں۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "آپ کے خاندان میں کتنے لوگ ہیں؟",
   "lines": [
    [
     "A",
     "آپ کے خاندان میں کتنے لوگ ہیں؟",
     "āp ke ḳhāndān mẽ kitne log ha͠i? — How many people are there in your family?"
    ],
    [
     "B",
     "ہم پانچ لوگ ہیں۔ میرے دو بچے ہیں۔",
     "ham pā̃ch log ha͠i. mere do bachche ha͠i. — There are five of us. I have two children."
    ],
    [
     "A",
     "کیا آپ کی بیٹی بڑی ہے؟",
     "kyā āp kī beṭī baṛī hai? — Is your daughter the older one?"
    ],
    [
     "B",
     "جی ہاں، وہ دس سال کی ہے۔ میرا بیٹا چھ سال کا ہے۔",
     "jī hā̃, vo das sāl kī hai. merā beṭā chhe sāl kā hai. — Yes, she is ten years old. My son is six."
    ],
    [
     "A",
     "آپ کے شوہر کیا کام کرتے ہیں؟",
     "āp ke shauhar kyā kām karte ha͠i? — What work does your husband do?"
    ],
    [
     "B",
     "وہ دفتر میں کام کرتے ہیں۔ میری والدہ بھی ہمارے ساتھ رہتی ہیں۔",
     "vo daftar mẽ kām karte ha͠i. merī vālida bhī hamāre sāth rahtī ha͠i. — He works in an office. My mother lives with us too."
    ],
    [
     "A",
     "اور آپ کے چچا کہاں رہتے ہیں؟",
     "aur āp ke chachā kahā̃ rahte ha͠i? — And where does your uncle live?"
    ],
    [
     "B",
     "وہ لاہور میں رہتے ہیں۔",
     "vo lāhaur mẽ rahte ha͠i. — He lives in Lahore."
    ]
   ],
   "qs": [
    {
     "q": "How many children does B have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "Who else lives with B’s family?",
     "a": [
      "her mother",
      "mother",
      "B’s mother"
     ]
    },
    {
     "q": "Where does the uncle live?",
     "a": [
      "in Lahore",
      "Lahore"
     ]
    }
   ]
  },
  "text": {
   "title": "مریم کا خاندان",
   "kind": "Letter",
   "paras": [
    [
     "میرا نام مریم ہے۔ میرے خاندان میں چھ لوگ ہیں: میرے والدین، میری دادی، میرے دو بھائی اور میں۔",
     "merā nām maryam hai. mere ḳhāndān mẽ chhe log ha͠i: mere vālidain, merī dādī, mere do bhāī aur ma͠i. — My name is Maryam. There are six people in my family: my parents, my grandmother, my two brothers and I."
    ],
    [
     "میرے والد استاد ہیں اور میری والدہ ڈاکٹر ہیں۔ میرے چھوٹے بھائی کی عمر سات سال ہے۔",
     "mere vālid ustād ha͠i aur merī vālida ḍākṭar ha͠i. mere chhoṭe bhāī kī umr sāt sāl hai. — My father is a teacher and my mother is a doctor. My little brother is seven years old."
    ],
    [
     "میری نانی اور میرے چچا لاہور میں رہتے ہیں۔ ہم ان سے بہت پیار کرتے ہیں۔",
     "merī nānī aur mere chachā lāhaur mẽ rahte ha͠i. ham un se bahut pyār karte ha͠i. — My other grandmother and my uncle live in Lahore. We love them very much."
    ]
   ],
   "qs": [
    {
     "q": "How many brothers does Maryam have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What is her mother’s job?",
     "a": [
      "doctor",
      "she is a doctor",
      "a doctor"
     ]
    },
    {
     "q": "How old is the little brother?",
     "a": [
      "seven",
      "7",
      "seven years old"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce your family in 30–50 words: how many people there are, who they are, and what one or two of them do.",
   "sub": "Say how many people are in the family, name at least three relatives with میرا / میری / میرے, and use ہیں for a parent.",
   "use": [
    "خاندان",
    "بچے",
    "والد"
   ],
   "model": [
    "میرا نام علی ہے۔ میرے خاندان میں چار لوگ ہیں۔ میری بیوی نرس ہے اور ہسپتال میں کام کرتی ہے۔ ہمارے دو بچے ہیں، ایک بیٹا اور ایک بیٹی۔ میرے والد لاہور میں رہتے ہیں۔",
    "Short clear sentences; کا / کی / کے forms match each relative, and the father takes the respectful plural رہتے ہیں."
   ]
  }
 },
 {
  "level": "A2",
  "title": "گھر میں: where things are at home",
  "goal": "Describe your home and say exactly where things are.",
  "can": [
   "Say where something is with کے اوپر، کے نیچے، کے سامنے and کے پیچھے",
   "Ask about a flat: کیا یہ دوسری منزل پر ہے؟"
  ],
  "words": [
   [
    "کھڑکی",
    "window",
    "n",
    "khiṛkī"
   ],
   [
    "دروازہ",
    "door",
    "n",
    "darvāza"
   ],
   [
    "میز",
    "table, desk",
    "n",
    "mez"
   ],
   [
    "کرسی",
    "chair",
    "n",
    "kursī"
   ],
   [
    "بستر",
    "bed",
    "n",
    "bistar"
   ],
   [
    "باورچی خانہ",
    "kitchen",
    "n",
    "bāvarchī ḳhāna"
   ],
   [
    "الماری",
    "cupboard, shelf",
    "n",
    "almārī"
   ],
   [
    "عمارت",
    "building",
    "n",
    "'imārat"
   ],
   [
    "فلیٹ",
    "flat, apartment",
    "n",
    "flaiṭ"
   ],
   [
    "منزل",
    "floor, storey",
    "n",
    "manzil"
   ],
   [
    "کے اوپر",
    "above, on top of",
    "prep",
    "ke ūpar"
   ],
   [
    "کے نیچے",
    "under",
    "prep",
    "ke nīche"
   ],
   [
    "کے سامنے",
    "in front of",
    "prep",
    "ke sāmne"
   ],
   [
    "کے پیچھے",
    "behind",
    "prep",
    "ke pīche"
   ]
  ],
  "grammar": {
   "title": "Place words with کے: کے اوپر، کے نیچے، کے سامنے",
   "summary": "A place word follows its noun and is joined to it by کے: عمارت کے سامنے means “in front of the building”.",
   "body": [
    "Short words such as **میں** and **پر** follow the noun directly: “وہ باورچی خانے میں ہے۔” (It is in the kitchen.) Longer place words need **کے** in between: “عمارت کے سامنے ایک گاڑی کھڑی ہے۔” (There is a car in front of the building.)",
    "The main ones are **کے اوپر** (above), **کے نیچے** (under), **کے سامنے** (in front of), **کے پیچھے** (behind) and **کے پاس / کے قریب** (near). “میں دکان کے اوپر فلیٹ میں رہتی ہوں۔” is a woman saying “I live in a flat above a shop.”",
    "The noun before کے is in the oblique: **دروازہ** becomes **دروازے**, as in **دروازے کے پیچھے** (behind the door) in the fifth example. Nouns like **کھڑکی** do not change: “کرسی کھڑکی کے پاس نہیں ہے۔”",
    "Remember that **کے پاس** has two jobs: with a place it is “near” (کھڑکی کے پاس), and with a person it can be “have” (فرانکو کے پاس نیلی جینز ہے۔)."
   ],
   "ex": [
    [
     "عمارت کے سامنے ایک گاڑی کھڑی ہے۔",
     "imārat ke sāmne ek gāṛī khaṛī hai. — There is a car in front of the building."
    ],
    [
     "میں دکان کے اوپر فلیٹ میں رہتی ہوں۔",
     "ma͠i dukān ke ūpar flaiṭ mẽ rahtī hū̃. — I live in a flat above a shop."
    ],
    [
     "کرسی کھڑکی کے پاس نہیں ہے۔",
     "kursī khiṛkī ke pās nahī̃ hai. — The chair is not near the window."
    ],
    [
     "انہوں نے کتاب کو الماری میں رکھ دیا۔",
     "unhõ ne kitāb ko almārī mẽ rakh diyā. — He put the book on the shelf."
    ],
    [
     "ایک بال اُس نے بستر کے نیچے رکھا، ایک بال دروازے کے پیچھے اور ایک بال باڑے میں رکھا۔",
     "ek bāl us ne bistar ke nīche rakhā, ek bāl darvāze ke pīchhe aur ek bāl bāṛe mẽ rakhā. — She put one hair under the bed, one behind the door, and one in the animal pen."
    ],
    [
     "میں آٹھویں منزل پر ہوں۔",
     "ma͠i āṭhvī̃ manzil par hū̃. — I’m on the eighth floor."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: There is a car standing in front of the building.",
     [
      "عمارت کے سامنے ایک گاڑی کھڑی ہے۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking): I live in a flat above a shop.",
     [
      "میں دکان کے اوپر فلیٹ میں رہتا ہوں۔"
     ]
    ],
    [
     "Say in Urdu: The chair is not near the window.",
     [
      "کرسی کھڑکی کے پاس نہیں ہے۔",
      "کرسی کھڑکی کے قریب نہیں ہے۔"
     ]
    ],
    [
     "Say in Urdu: I’m on the eighth floor.",
     [
      "میں آٹھویں منزل پر ہوں۔"
     ]
    ],
    [
     "Say in Urdu: We can open the window.",
     [
      "ہم کھڑکی کھول سکتے ہیں۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "نیا فلیٹ",
   "lines": [
    [
     "A",
     "السلام علیکم۔ کیا یہ فلیٹ دوسری منزل پر ہے؟",
     "assalām alaikum. kyā yah flaiṭ dūsrī manzil par hai? — Hello. Is this flat on the second floor?"
    ],
    [
     "B",
     "جی ہاں، یہ دکان کے اوپر ہے۔",
     "jī hā̃, yah dukān ke ūpar hai. — Yes, it is above the shop."
    ],
    [
     "A",
     "کیا باورچی خانہ بڑا ہے؟",
     "kyā bāvarchī ḳhāna baṛā hai? — Is the kitchen big?"
    ],
    [
     "B",
     "جی ہاں، اور کھڑکی کے سامنے ایک میز ہے۔",
     "jī hā̃, aur khiṛkī ke sāmne ek mez hai. — Yes, and there is a table in front of the window."
    ],
    [
     "A",
     "میں گاڑی کہاں کھڑی کر سکتا ہوں؟",
     "ma͠i gāṛī kahā̃ khaṛī kar saktā hū̃? — Where can I park the car?"
    ],
    [
     "B",
     "عمارت کے پیچھے بہت جگہ ہے۔",
     "imārat ke pīchhe bahut jagah hai. — There is a lot of space behind the building."
    ],
    [
     "A",
     "کیا اسٹیشن قریب ہے؟",
     "kyā isṭeshan qarīb hai? — Is the station near?"
    ],
    [
     "B",
     "جی ہاں، بالکل قریب ہے۔",
     "jī hā̃, bilkul qarīb hai. — Yes, it is very near."
    ]
   ],
   "qs": [
    {
     "q": "Where is the flat?",
     "a": [
      "above the shop",
      "above a shop",
      "on the second floor"
     ]
    },
    {
     "q": "What is in front of the window?",
     "a": [
      "a table",
      "table"
     ]
    },
    {
     "q": "Where can A park?",
     "a": [
      "behind the building"
     ]
    }
   ]
  },
  "text": {
   "title": "ہمارا گھر",
   "kind": "Article",
   "paras": [
    [
     "ہم ایک پرانے گھر میں رہتے ہیں۔ گھر کے سامنے ایک بڑا درخت ہے اور گھر کے پیچھے ایک چھوٹا دریا ہے۔",
     "ham ek purāne ghar mẽ rahte ha͠i. ghar ke sāmne ek baṛā daraḳht hai aur ghar ke pīchhe ek chhoṭā daryā hai. — We live in an old house. In front of the house there is a big tree and behind the house there is a small river."
    ],
    [
     "باورچی خانے میں ایک لمبی میز اور ایک پرانی کرسی ہے۔ میز کھڑکی کے پاس ہے، اس لیے صبح وہاں دھوپ آتی ہے۔",
     "bāvarchī ḳhāne mẽ ek lambī mez aur ek purānī kursī hai. mez khiṛkī ke pās hai, is liye subah vahā̃ dhūp ātī hai. — In the kitchen there are a long table and an old chair. The table is near the window, so there is sunshine there in the morning."
    ],
    [
     "ہماری بلی کو میرا کمرہ پسند ہے۔ رات کو وہ بستر کے نیچے سوتی ہے اور صبح الماری کے اوپر۔",
     "hamārī billī ko merā kamra pasand hai. rāt ko vo bistar ke nīche sotī hai aur subah almārī ke ūpar. — Our cat likes my room. At night she sleeps under the bed and in the morning on top of the cupboard."
    ]
   ],
   "qs": [
    {
     "q": "What is behind the house?",
     "a": [
      "a small river",
      "a river",
      "river"
     ]
    },
    {
     "q": "Where is the table?",
     "a": [
      "near the window",
      "by the window"
     ]
    },
    {
     "q": "Where does the cat sleep at night?",
     "a": [
      "under the bed"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "بارش ہونے لگی: starting to do something",
  "goal": "Tell a simple story about a day out and say when something began.",
  "can": [
   "Say that something began with ہونے لگی and رہنے لگا",
   "Say that someone started with شروع کیا"
  ],
  "words": [
   [
    "لگنا",
    "to start (after an infinitive)",
    "v",
    "lagnā"
   ],
   [
    "شروع کرنا",
    "to begin",
    "v",
    "shurū karnā"
   ],
   [
    "چھٹیاں",
    "holidays",
    "n",
    "chhuṭṭiyā̃"
   ],
   [
    "جنگل",
    "forest",
    "n",
    "jaṅgal"
   ],
   [
    "درخت",
    "tree",
    "n",
    "daraxt"
   ],
   [
    "پرندے",
    "birds",
    "n",
    "parinde"
   ],
   [
    "آسمان",
    "sky",
    "n",
    "āsmān"
   ],
   [
    "اڑنا",
    "to fly",
    "v",
    "uṛnā"
   ],
   [
    "بھاگنا",
    "to run, to run away",
    "v",
    "bhāgnā"
   ],
   [
    "رونا",
    "to cry",
    "v",
    "ronā"
   ],
   [
    "محسوس کرنا",
    "to feel",
    "v",
    "mahsūs karnā"
   ],
   [
    "جلد ہی",
    "soon",
    "adv",
    "jald hī"
   ],
   [
    "دھیرے دھیرے",
    "slowly, little by little",
    "adv",
    "dhīre dhīre"
   ],
   [
    "مل کر",
    "together",
    "adv",
    "mil kar"
   ]
  ],
  "grammar": {
   "title": "Beginning an action: ‑نے لگنا and شروع کرنا",
   "summary": "Infinitive in ‑نے + لگا / لگی / لگے means “began to”: جنگل میں رہنے لگا means “began to live in the forest”.",
   "body": [
    "Take the infinitive, change **‑نا** to **‑نے**, and add **لگنا**. “جلد ہی پرندے سارے آسمان پر اُڑنے لگے۔” means “Soon birds began to fly all over the sky.”",
    "**لگا / لگی / لگے** agrees with the subject: one man **رہنے لگا**, one woman **کرنے لگی**, several birds **اُڑنے لگے**. There is no **نے** after the subject, even with a verb like **کرنا**: “وہ اپنے پرندے دوستوں کے گِرے ہوئے پروں کو اکٹھا کرنے لگی۔”",
    "In the present, the pattern is **‑نے لگتا ہے**: “رحیم بیمار محسوس کرنے لگتا ہے۔” (Rahim starts to feel sick.)",
    "**شروع کرنا** also means “to begin”. Here the first verb keeps **‑نا**, and the past takes **نے** after the subject: **اُس نے بھاگنا شروع کیا** (he started to run) in the last example."
   ],
   "ex": [
    [
     "جلد ہی پرندے سارے آسمان پر اُڑنے لگے۔",
     "jald hī parinde sāre āsmān par uṛne lage. — Soon there were birds flying all over the sky."
    ],
    [
     "اُس نے اپنا گھر چھوڑ دیا اور جنگل میں رہنے لگا۔ وہ وہاں کئی سالوں تک رہا۔",
     "us ne apnā ghar chhoṛ diyā aur jangal mẽ rahne lagā. vo vahā̃ kaī sālõ tak rahā. — He left his house and began to live in the forest. He stayed there for many years."
    ],
    [
     "رحیم بیمار محسوس کرنے لگتا ہے۔",
     "rahīm bīmār mahsūs karne lagtā hai. — Rahim starts to feel sick."
    ],
    [
     "وہ اپنے پرندے دوستوں کے گِرے ہوئے پروں کو اکٹھا کرنے لگی۔",
     "vo apne parinde dostõ ke gire hue parõ ko ikaṭṭhā karne lagī. — She began collecting her bird friends’ fallen feathers."
    ],
    [
     "دھیرے دھیرے، اُس امیر آدمی کا سر کھڑکی سے نظر آنے لگا۔",
     "dhīre dhīre, us amīr ādmī kā sar khiṛkī se nazar āne lagā. — Slowly, the rich man’s head began to show through the window."
    ],
    [
     "گدھا بہت شرمندہ تھا۔ اُس نے بھاگنا شروع کیا، جتنا تیز اور جتنا دور وہ بھاگ سکتا تھا۔",
     "gadhā bahut sharminda thā. us ne bhāgnā shurū kiyā, jitnā tez aur jitnā dūr vo bhāg saktā thā. — Donkey was very ashamed. He started to run, as fast and as far as he could."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: Rahim starts to feel sick (بیمار).",
     [
      "رحیم بیمار محسوس کرنے لگتا ہے۔"
     ]
    ],
    [
     "Say in Urdu: Soon the birds began to fly all over (سارے … پر) the sky.",
     [
      "جلد ہی پرندے سارے آسمان پر اُڑنے لگے۔"
     ]
    ],
    [
     "Say in Urdu with لگی: It began to rain.",
     [
      "بارش ہونے لگی۔"
     ]
    ],
    [
     "Say in Urdu with شروع کیا: He started to run.",
     [
      "اُس نے بھاگنا شروع کیا۔",
      "اس نے بھاگنا شروع کیا۔"
     ]
    ],
    [
     "Say in Urdu with لگا: He began to live in the forest.",
     [
      "وہ جنگل میں رہنے لگا۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "آپ کی چھٹیاں کیسی تھیں؟",
   "lines": [
    [
     "A",
     "آپ کی چھٹیاں کیسی تھیں؟",
     "āp kī chhuṭṭiyā̃ kaisī thī̃? — How were your holidays?"
    ],
    [
     "B",
     "بہت اچھی تھیں۔ ہم جنگل میں گئے تھے۔",
     "bahut achchhī thī̃. ham jangal mẽ gae the. — They were very good. We went to the forest."
    ],
    [
     "A",
     "کیا موسم اچھا تھا؟",
     "kyā mausam achchhā thā? — Was the weather good?"
    ],
    [
     "B",
     "پہلے دھوپ تھی، پھر بارش ہونے لگی۔",
     "pahle dhūp thī, phir bārish hone lagī. — First it was sunny, then it began to rain."
    ],
    [
     "A",
     "پھر آپ نے کیا کیا؟",
     "phir āp ne kyā kiyā? — What did you do then?"
    ],
    [
     "B",
     "ہم ایک بڑے درخت کے نیچے بیٹھ گئے اور باتیں کرنے لگے۔",
     "ham ek baṛe daraḳht ke nīche baiṭh gae aur bātẽ karne lage. — We sat down under a big tree and started to talk."
    ],
    [
     "A",
     "کیا بچے خوش تھے؟",
     "kyā bachche ḳhush the? — Were the children happy?"
    ],
    [
     "B",
     "جی ہاں، وہ پرندے دیکھ کر بہت خوش تھے۔",
     "jī hā̃, vo parinde dekh kar bahut ḳhush the. — Yes, they were very happy to see the birds."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go?",
     "a": [
      "to the forest",
      "the forest",
      "forest"
     ]
    },
    {
     "q": "What happened after the sunshine?",
     "a": [
      "it began to rain",
      "it started to rain",
      "rain"
     ]
    },
    {
     "q": "Where did they sit?",
     "a": [
      "under a big tree",
      "under a tree"
     ]
    }
   ]
  },
  "text": {
   "title": "دادی کے ساتھ چھٹیاں",
   "kind": "Story",
   "paras": [
    [
     "اُوڈونگو اور ایپیو شہر میں اپنے والد کے ساتھ رہتے تھے۔ اُنہیں چھٹیوں کا انتظار تھا۔",
     "oḍongo aur epiyo shahr mẽ apne vālid ke sāth rahte the. unhẽ chhuṭṭiyõ kā intizār thā. — Odongo and Apiyo lived in the city with their father. They were looking forward to the holidays."
    ],
    [
     "راستے میں بچے گاڑیاں گننے لگے۔ تھوڑی دیر بعد بچے تھک گئے اور سو گئے۔",
     "rāste mẽ bachche gāṛiyā̃ ginne lage. thoṛī der bād bachche thak gae aur so gae. — On the way the children began to count cars. After a while the children got tired and fell asleep."
    ],
    [
     "دادی کے گھر اُنہوں نے پرندوں کا پیچھا کیا اور مل کر چائے پی۔ جب اُن کے ابو اُنہیں لینے آئے وہ جانا نہیں چاہتے تھے۔",
     "dādī ke ghar unhõ ne parindõ kā pīchhā kiyā aur mil kar chāe pī. jab un ke abbū unhẽ lene āe vo jānā nahī̃ chāhte the. — At Grandmother’s house they chased birds and drank tea together. When their father came to fetch them, they did not want to leave."
    ]
   ],
   "qs": [
    {
     "q": "Who did the children live with?",
     "a": [
      "their father",
      "father"
     ]
    },
    {
     "q": "What did they begin to do on the way?",
     "a": [
      "count cars",
      "to count cars",
      "counting cars"
     ]
    },
    {
     "q": "Did they want to leave?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a day out in 6–8 sentences: where you went, what the weather was like, and something that suddenly began.",
   "sub": "Put the events in order, use the past tense, and use ‑نے لگا / لگی / لگے at least twice.",
   "use": [
    "جنگل",
    "درخت",
    "جلد ہی"
   ],
   "model": [
    "چھٹیوں میں ہم جنگل میں گئے۔ صبح دھوپ تھی اور پرندے گا رہے تھے۔ ہم نے بہت سی تصویریں لیں اور پھل کھائے۔ دوپہر کو بارش ہونے لگی اور ہم ایک درخت کے نیچے بیٹھ گئے۔ میرا چھوٹا بھائی رونے لگا، لیکن جلد ہی بارش رک گئی۔ شام کو ہم نے مل کر چائے پی۔",
    "Events run from morning to evening; بارش ہونے لگی and رونے لگا mark the two turning points."
   ]
  }
 },
 {
  "level": "B1",
  "title": "جب … تو، جیسے ہی، جب تک: when, as soon as, until",
  "goal": "Tell what happened when, whenever, as soon as and until something else happened.",
  "can": [
   "Link two events with جب … تو and جیسے ہی",
   "Say “until” with تب تک … جب تک … نہیں",
   "Say “as soon as” with آتے ہی"
  ],
  "words": [
   [
    "جب بھی",
    "whenever",
    "conj",
    "jab bhī"
   ],
   [
    "جیسے ہی",
    "as soon as",
    "conj",
    "jaise hī"
   ],
   [
    "جب تک",
    "as long as; (with a negative) until",
    "conj",
    "jab tak"
   ],
   [
    "تب تک",
    "until then",
    "adv",
    "tab tak"
   ],
   [
    "بٹوہ",
    "wallet",
    "n",
    "baṭva"
   ],
   [
    "چابی",
    "key",
    "n",
    "cābī"
   ],
   [
    "گم",
    "lost, missing",
    "adj",
    "gum"
   ],
   [
    "پتہ لگنا",
    "to find out, to notice",
    "v",
    "patā lagnā"
   ],
   [
    "برف",
    "snow, ice",
    "n",
    "barf"
   ],
   [
    "پگھل جانا",
    "to melt (away)",
    "v",
    "pighal jānā"
   ],
   [
    "چہل قدمی",
    "walk, stroll",
    "n",
    "chahal qadmī"
   ],
   [
    "روشنی",
    "light",
    "n",
    "rauśnī"
   ],
   [
    "ٹرین",
    "train",
    "n",
    "ṭren"
   ],
   [
    "اکیلے",
    "alone",
    "adv",
    "akēlē"
   ]
  ],
  "grammar": {
   "title": "Time clauses: جب … تو، جب بھی، جیسے ہی، جب تک",
   "summary": "The “when” clause opens with جب and the main clause is often picked up by تو: جب میں گھر پہنچا تو … means “When I got home, …”.",
   "body": [
    "**جب** opens the “when” clause; **تو** may open the main clause, and is not translated: “جب میں گھر پہنچا تو مجھے پتہ لگا کہ میرا بٹوہ گم ہو گیا ہے۔” (When I got home I noticed that I had lost my wallet.) Add **بھی** for “whenever”: “جب بھی وہ ٹوکیو آتا ہے، وہ ہمارے ساتھ رہتا ہے۔”",
    "For “as soon as” there are two ways. **جیسے ہی** opens a full clause: **جیسے ہی سورج چڑھا** (as soon as the sun rose). Or put **ہی** after the participle in ‑تے: “بہار کا موسم آتے ہی برف پگھل گئی۔” (As soon as spring came, the snow melted.)",
    "“Until” is built differently from English. Urdu says “as long as the rain does **not** stop”: **جب تک بارش نہیں رک جاتی**. The main clause can carry **تب تک** (until then), as in the last example.",
    "**جب** does not ask a question. To ask “when?” use **کب**: “تم فارغ کب ہو گے؟” (When are you free?)"
   ],
   "ex": [
    [
     "جب میں گھر پہنچا تو مجھے پتہ لگا کہ میرا بٹوہ گم ہو گیا ہے۔",
     "jab ma͠i ghar pahũchā to mujhe patā lagā ke merā baṭva gum ho gayā hai. — When I got home, I noticed that I had lost my wallet."
    ],
    [
     "جب بھی وہ ٹوکیو آتا ہے، وہ ہمارے ساتھ رہتا ہے۔",
     "jab bhī vo ṭokiyo ātā hai, vo hamāre sāth rahtā hai. — Whenever he comes to Tokyo, he stays with us."
    ],
    [
     "بہار کا موسم آتے ہی برف پگھل گئی۔",
     "bahār kā mausam āte hī barf pighal gaī. — The snow melted as soon as spring came."
    ],
    [
     "جب بارش رکی تھی تو وہ چہل قدمی کے لیے باہر چلا گیا تھا۔",
     "jab bārish rukī thī to vo chahal qadmī ke liye bāhar chalā gayā thā. — When the rain stopped, he went out for a walk."
    ],
    [
     "اور جیسے ہی سورج چڑھا، وہ صبح کی روشنی میں گانا گاتے ہوئے اُڑ گیا۔",
     "aur jaise hī sūraj chaṛhā, vo subah kī raushnī mẽ gānā gāte hue uṛ gayā. — And as soon as the sun rose, he flew away singing in the morning light."
    ],
    [
     "میں تب تک باہر نہیں جاؤں گا جب تک بارش نہیں رک جاتی۔",
     "ma͠i tab tak bāhar nahī̃ jāū̃ gā jab tak bārish nahī̃ ruk jātī. — I won’t go out until it stops raining."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: Whenever he comes to Tokyo, he stays with us.",
     [
      "جب بھی وہ ٹوکیو آتا ہے، وہ ہمارے ساتھ رہتا ہے۔",
      "جب بھی وہ ٹوکیو آتا ہے تو وہ ہمارے ساتھ رہتا ہے۔"
     ]
    ],
    [
     "Say in Urdu with آتے ہی: The snow melted as soon as the spring season came.",
     [
      "بہار کا موسم آتے ہی برف پگھل گئی۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking), with تب تک … جب تک: I won’t go out until it stops raining.",
     [
      "میں تب تک باہر نہیں جاؤں گا جب تک بارش نہیں رک جاتی۔"
     ]
    ],
    [
     "Say in Urdu (a woman speaking): When I got home, I noticed (پتہ لگا) that my wallet had been lost.",
     [
      "جب میں گھر پہنچی تو مجھے پتہ لگا کہ میرا بٹوہ گم ہو گیا ہے۔"
     ]
    ],
    [
     "Say in Urdu: My key has been lost.",
     [
      "میری چابی گم ہو گئی ہے۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "چابی کہاں ہے؟",
   "lines": [
    [
     "A",
     "تم اتنی دیر سے کیوں آئے؟",
     "tum itnī der se kyõ āe? — Why did you come so late?"
    ],
    [
     "B",
     "جب میں دفتر سے نکلا تو بارش ہو رہی تھی۔",
     "jab ma͠i daftar se niklā to bārish ho rahī thī. — When I left the office, it was raining."
    ],
    [
     "A",
     "پھر کیا ہوا؟",
     "phir kyā huā? — Then what happened?"
    ],
    [
     "B",
     "جیسے ہی بارش رکی، میں گھر کی طرف چل پڑا۔",
     "jaise hī bārish rukī, ma͠i ghar kī taraf chal paṛā. — As soon as the rain stopped, I set off for home."
    ],
    [
     "A",
     "تو اتنی دیر کیوں ہوئی؟",
     "to itnī der kyõ huī? — So why did it take so long?"
    ],
    [
     "B",
     "جب میں ٹرین میں بیٹھا تو مجھے پتہ لگا کہ میری چابی گم ہو گئی ہے۔",
     "jab ma͠i ṭren mẽ baiṭhā to mujhe patā lagā ke merī chābī gum ho gaī hai. — When I sat down in the train, I noticed that my key was lost."
    ],
    [
     "A",
     "جب تک چابی نہ ملے، دفتر سے باہر مت جاؤ!",
     "jab tak chābī na mile, daftar se bāhar mat jāo! — Don’t leave the office until you find your key!"
    ],
    [
     "B",
     "ٹھیک ہے، اب جب بھی میں باہر جاؤں گا، چابی دیکھ کر جاؤں گا۔",
     "ṭhīk hai, ab jab bhī ma͠i bāhar jāū̃ gā, chābī dekh kar jāū̃ gā. — All right, from now on, whenever I go out, I’ll check for my key before I go."
    ]
   ],
   "qs": [
    {
     "q": "What was the weather like when B left the office?",
     "a": [
      "it was raining",
      "raining",
      "rain"
     ]
    },
    {
     "q": "Where did B notice that the key was lost?",
     "a": [
      "in the train",
      "on the train"
     ]
    },
    {
     "q": "What will B do from now on?",
     "a": [
      "check the key first",
      "check his key before leaving"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a journey that did not go as planned (80–120 words). Say what happened when you arrived, what you did until the problem was solved, and what you remember now.",
   "sub": "At least three time links (جب … تو، جیسے ہی، جب تک، جب بھی), events in a clear order, and a closing sentence about now.",
   "use": [
    "جیسے ہی",
    "جب تک",
    "جب بھی"
   ],
   "model": [
    "پچھلے ہفتے میں پہلی دفعہ اکیلے لاہور گیا۔ جب میں اسٹیشن پہنچا تو آخری ٹرین جا چکی تھی۔ میرا دوست شہر کے دوسرے حصے میں رہتا تھا اور باہر کوئی ٹیکسی نہیں تھی۔ میں نے اسے فون کیا اور اس کا انتظار کرنے لگا۔ جیسے ہی وہ آیا، بارش شروع ہو گئی۔ ہم تب تک اسٹیشن میں بیٹھے رہے جب تک بارش نہیں رکی۔ ہم نے گرم چائے پی اور اپنے اسکول کے دنوں کی باتیں کیں۔ رات کو دو بجے ہم اس کے گھر پہنچے۔ اب جب بھی ہم ملتے ہیں، اس رات کو یاد کرتے ہیں۔",
    "Each time link does a different job, and the last sentence moves from the past to a present habit with جب بھی."
   ]
  }
 },
 {
  "level": "B2",
  "title": "وہ راستے میں ہو گا: must be, must have",
  "goal": "Work out what is probably true now or what must have happened, and show how sure you are.",
  "can": [
   "Guess about now with ہو گا / ہو گی",
   "Guess about the past with کی ہو گی and گئی ہو گی",
   "Rank your certainty with غالباً، شاید and ممکن ہے کہ"
  ],
  "words": [
   [
    "ممکن",
    "possible",
    "adj",
    "mumkin"
   ],
   [
    "امکان",
    "likelihood, possibility",
    "n",
    "imkān"
   ],
   [
    "یقیناً",
    "certainly",
    "adv",
    "yaqīnan"
   ],
   [
    "تصور",
    "imagination, idea",
    "n",
    "tasavvur"
   ],
   [
    "محنت",
    "hard work",
    "n",
    "mihnat"
   ],
   [
    "غصہ",
    "anger",
    "n",
    "ġussā"
   ],
   [
    "اندازہ",
    "guess, estimate",
    "n",
    "andāza"
   ],
   [
    "حادثہ",
    "accident",
    "n",
    "hādisa"
   ],
   [
    "امتحان",
    "exam",
    "n",
    "imtihān"
   ],
   [
    "کامیابی",
    "success",
    "n",
    "kāmyābī"
   ],
   [
    "سوچنا",
    "to think",
    "v",
    "socnā"
   ],
   [
    "راستہ",
    "way, road (راستے میں: on the way)",
    "n",
    "rāsta"
   ],
   [
    "برفباری",
    "snowfall",
    "n",
    "barfbārī"
   ]
  ],
  "grammar": {
   "title": "Deduction with the future of ہونا",
   "summary": "ہو گا does not only mean “will be”: وہ اس کی بیوی ہو گی means “That must be his wife”.",
   "body": [
    "To guess about the present, use the future of **ہونا**: “وہ اس کی بیوی ہو گی۔” (That woman must be his wife.) Nothing in the sentence is about the future; the speaker is drawing a conclusion. It is written **ہو گا** or **ہوگا**.",
    "To guess about something in progress, use **رہا ہو گا**: “میں تصور ہی نہیں کر سکتا ہوں کہ وہ کیا سوچ رہا ہوگا۔” (I can’t imagine what he is thinking.)",
    "To guess about the past, use the perfective + **ہو گا**: “اینڈی نے کافی محنت کی ہوگی۔” (Andy must have practised very hard.) The rule with **نے** stays the same: the verb agrees with **محنت**, so **کی ہوگی**.",
    "Add an adverb to show how sure you are. **غالباً** is “probably”: “ٹام غالباً غصے میں ہوگا۔” **شاید** is “perhaps”, and often goes with the subjunctive: “شاید برفباری ہو جائے۔” (It may snow.)"
   ],
   "ex": [
    [
     "وہ اس کی بیوی ہو گی۔",
     "vo us kī bīvī ho gī. — That woman must be his wife."
    ],
    [
     "اینڈی نے کافی محنت کی ہوگی۔",
     "ainḍī ne kāfī mehnat kī hogī. — Andy must have practised very hard."
    ],
    [
     "ٹام غالباً غصے میں ہوگا۔",
     "ṭām ġhāliban ġhusse mẽ hogā. — Tom is likely to be upset."
    ],
    [
     "تمہاری ماں بس راستے میں ہو گی۔",
     "tumhārī mā̃ bas rāste mẽ ho gī. — Your mother must be on her way; she’ll be back before long."
    ],
    [
     "میں تصور ہی نہیں کر سکتا ہوں کہ وہ کیا سوچ رہا ہوگا۔",
     "ma͠i tasavvur hī nahī̃ kar saktā hū̃ ke vo kyā soch rahā hogā. — I can’t imagine what he is thinking."
    ],
    [
     "شاید برفباری ہو جائے۔",
     "shāyad barfbārī ho jāe. — It may snow."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: She (that woman) must be his wife.",
     [
      "وہ اس کی بیوی ہو گی۔",
      "وہ اس کی بیوی ہوگی۔"
     ]
    ],
    [
     "Say in Urdu: Andy must have worked hard (کافی محنت).",
     [
      "اینڈی نے کافی محنت کی ہوگی۔",
      "اینڈی نے کافی محنت کی ہو گی۔"
     ]
    ],
    [
     "Say in Urdu: Tom is probably (غالباً) angry.",
     [
      "ٹام غالباً غصے میں ہوگا۔",
      "ٹام غالباً غصے میں ہو گا۔"
     ]
    ],
    [
     "Say in Urdu: It may snow (برفباری).",
     [
      "شاید برفباری ہو جائے۔"
     ]
    ],
    [
     "Say in Urdu: Tom will perhaps (شاید) be busy on Monday.",
     [
      "ٹام پیر کو شاید مصروف ہو گا۔",
      "ٹام شاید پیر کو مصروف ہو گا۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "مریم کہاں ہے؟",
   "lines": [
    [
     "A",
     "مریم ابھی تک نہیں آئی۔ کیا ہوا ہو گا؟",
     "maryam abhī tak nahī̃ āī. kyā huā ho gā? — Maryam still hasn’t come. What can have happened?"
    ],
    [
     "B",
     "وہ راستے میں ہو گی۔",
     "vo rāste mẽ ho gī. — She must be on her way."
    ],
    [
     "A",
     "اس نے فون بھی نہیں کیا۔",
     "us ne fon bhī nahī̃ kiyā. — She hasn’t called either."
    ],
    [
     "B",
     "اس کا فون بند ہو گا۔",
     "us kā fon band ho gā. — Her phone must be off."
    ],
    [
     "A",
     "کیا ممکن ہے کہ کوئی حادثہ ہوا ہو؟",
     "kyā mumkin hai ke koī hādisa huā ho? — Is it possible that there has been an accident?"
    ],
    [
     "B",
     "اس کا امکان کم ہے۔ ٹریفک زیادہ ہو گی۔",
     "is kā imkān kam hai. ṭraifik zyāda ho gī. — That is unlikely. There must be a lot of traffic."
    ],
    [
     "A",
     "کل اس کا امتحان تھا۔ وہ تھک گئی ہو گی۔",
     "kal us kā imtihān thā. vo thak gaī ho gī. — She had her exam yesterday. She must be tired."
    ],
    [
     "B",
     "ہاں، اس نے بہت محنت کی ہو گی۔ دیکھو، وہ آ گئی!",
     "hā̃, us ne bahut mehnat kī ho gī. dekho, vo ā gaī! — Yes, she must have worked very hard. Look, here she is!"
    ]
   ],
   "qs": [
    {
     "q": "What does B think about Maryam’s phone?",
     "a": [
      "it must be off",
      "it is off",
      "switched off"
     ]
    },
    {
     "q": "What does B think is delaying her?",
     "a": [
      "traffic",
      "a lot of traffic",
      "heavy traffic"
     ]
    },
    {
     "q": "What did Maryam have yesterday?",
     "a": [
      "an exam",
      "exam"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "کاش: wishes and regrets",
  "goal": "Express wishes about the present and regrets about the past.",
  "can": [
   "Wish for a different present with کاش میں … ہوتا",
   "Regret the past with کاش … بتائی ہوتی",
   "Carry a wish into a result with اگر … ہوتا … خرید لیتا"
  ],
  "words": [
   [
    "کاش",
    "if only, I wish",
    "particle",
    "kāś"
   ],
   [
    "جوان",
    "young",
    "adj",
    "javān"
   ],
   [
    "خواہش",
    "wish, desire",
    "n",
    "xvāhiś"
   ],
   [
    "شادی",
    "marriage, wedding",
    "n",
    "śādī"
   ],
   [
    "کسی اور",
    "someone else, another",
    "phrase",
    "kisī aur"
   ],
   [
    "خرید لینا",
    "to buy (for oneself)",
    "v",
    "ḳharīd lenā"
   ],
   [
    "وعدہ",
    "promise",
    "n",
    "va'da"
   ],
   [
    "راز",
    "secret",
    "n",
    "rāz"
   ],
   [
    "موقع",
    "opportunity",
    "n",
    "mauqa'"
   ],
   [
    "غلطی",
    "mistake",
    "n",
    "ġalatī"
   ],
   [
    "ماضی",
    "the past",
    "n",
    "māzī"
   ],
   [
    "قرض",
    "loan, debt",
    "n",
    "qarz"
   ],
   [
    "گلوکار",
    "singer",
    "n",
    "gulūkār"
   ]
  ],
  "grammar": {
   "title": "Wishes with کاش",
   "summary": "کاش + an unreal verb form expresses a wish: کاش میں جوان ہوتا! means “I wish I were young!”",
   "body": [
    "**کاش** opens the sentence. For a wish that is not true now, use the plain participle **ہوتا / ہوتی / ہوتے**, with no **ہے** or **تھا** after it: “کاش میں جوان ہوتا!” and “کاش میں ابھی بوسٹن میں ہوتا۔” (I wish I could be in Boston now.)",
    "For a regret about something already done or not done, use the perfective + **ہوتا / ہوتی**: “کاش تم نے وہ کہانی میری والدہ کو نہ بتائی ہوتی۔” (I wish you hadn’t told that story to my mother.) **کہانی** is feminine, so **بتائی ہوتی**.",
    "The plain participle alone can also look back, when the context is past: “کاش میں اس سے شادی کر لیتا۔” (I wish I had married her.)",
    "In the wish above the negative is **نہ**: **نہ بتائی ہوتی**. The same unreal forms and the same **نہ** appear after **اگر**: “اگر وہ گیٹار اتنا مہنگا نہ ہوتا، میں اسے خرید لیتا۔” (If that guitar weren’t so expensive, I would buy it.)"
   ],
   "ex": [
    [
     "کاش میں جوان ہوتا!",
     "kāsh ma͠i javān hotā! — I wish I were young!"
    ],
    [
     "کاش میں ابھی بوسٹن میں ہوتا۔",
     "kāsh ma͠i abhī bosṭan mẽ hotā. — I wish I could be in Boston now."
    ],
    [
     "کاش میں اس سے شادی کر لیتا۔",
     "kāsh ma͠i us se shādī kar letā. — I wish I had married her."
    ],
    [
     "کاش میں نے کسی اور مرد سے شادی کرلی ہوتی۔",
     "kāsh ma͠i ne kisī aur mard se shādī kar lī hotī. — I wish I’d married another man."
    ],
    [
     "کاش تم نے وہ کہانی میری والدہ کو نہ بتائی ہوتی۔",
     "kāsh tum ne vo kahānī merī vālida ko na batāī hotī. — I wish you hadn’t told that story to my mother."
    ],
    [
     "اگر وہ گیٹار اتنا مہنگا نہ ہوتا، میں اسے خرید لیتا۔",
     "agar vo giṭār itnā mahangā na hotā, ma͠i use ḳharīd letā. — If that guitar weren’t so expensive, I would buy it."
    ]
   ],
   "drills": [
    [
     "Say in Urdu (a man speaking): I wish I were young!",
     [
      "کاش میں جوان ہوتا!"
     ]
    ],
    [
     "Say in Urdu (a man speaking): I wish I were in Boston right now (ابھی).",
     [
      "کاش میں ابھی بوسٹن میں ہوتا۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking), with کر لیتا: I wish I had married her.",
     [
      "کاش میں اس سے شادی کر لیتا۔"
     ]
    ],
    [
     "Say in Urdu (to a friend, تم): I wish you hadn’t told that story to my mother (والدہ).",
     [
      "کاش تم نے وہ کہانی میری والدہ کو نہ بتائی ہوتی۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking): If that guitar weren’t so expensive, I would buy it (خرید لیتا).",
     [
      "اگر وہ گیٹار اتنا مہنگا نہ ہوتا، میں اسے خرید لیتا۔",
      "اگر وہ گیٹار اتنا مہنگا نہ ہوتا تو میں اسے خرید لیتا۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "دو پرانے دوست",
   "lines": [
    [
     "A",
     "کاش میں جوان ہوتا!",
     "kāsh ma͠i javān hotā! — I wish I were young!"
    ],
    [
     "B",
     "کیوں؟ تم کیا کرتے؟",
     "kyõ? tum kyā karte? — Why? What would you do?"
    ],
    [
     "A",
     "میں پوری دنیا کا سفر کرتا۔",
     "ma͠i pūrī duniyā kā safar kartā. — I would travel all over the world."
    ],
    [
     "B",
     "میری بھی ایک خواہش ہے۔ کاش میں نے اپنا وعدہ پورا کیا ہوتا۔",
     "merī bhī ek ḳhvāhish hai. kāsh ma͠i ne apnā vāda pūrā kiyā hotā. — I have a wish too. I wish I had kept my promise."
    ],
    [
     "A",
     "کون سا وعدہ؟",
     "kaun sā vāda? — Which promise?"
    ],
    [
     "B",
     "یہ ایک راز ہے۔ کاش تم نے یہ نہ پوچھا ہوتا!",
     "yah ek rāz hai. kāsh tum ne yah na pūchhā hotā! — It’s a secret. I wish you hadn’t asked that!"
    ],
    [
     "A",
     "ہم ماضی کو نہیں بدل سکتے۔",
     "ham māzī ko nahī̃ badal sakte. — We can’t change the past."
    ],
    [
     "B",
     "ہاں، لیکن اگر مجھے ایک اور موقع ملتا تو میں وہ غلطی نہ کرتا۔",
     "hā̃, lekin agar mujhe ek aur mauqa miltā to ma͠i vo ġhalatī na kartā. — Yes, but if I got one more chance, I would not make that mistake."
    ]
   ],
   "qs": [
    {
     "q": "What would A do if he were young?",
     "a": [
      "travel all over the world",
      "travel the world",
      "travel"
     ]
    },
    {
     "q": "What does B regret?",
     "a": [
      "not keeping his promise",
      "he did not keep his promise"
     ]
    },
    {
     "q": "Will B say which promise it was?",
     "a": [
      "no",
      "no, it is a secret"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about something you did not do and still think about (100–150 words). Explain the situation, your regret, what would have been different, and your wish for the future.",
   "sub": "One wish with کاش, one unreal condition with اگر … ہوتا تو, and a real wish for the future with میری خواہش ہے کہ.",
   "use": [
    "کاش",
    "خواہش",
    "موقع"
   ],
   "model": [
    "مجھے ہمیشہ سے گیٹار بجانے کا بہت شوق تھا۔ ایک دن میں نے دکان میں ایک خوبصورت گیٹار دیکھا، لیکن میرے پاس کافی پیسے نہیں تھے۔ میں ہر روز اسکول کے بعد اس دکان کے سامنے رکتا تھا۔ ایک مہینے بعد کسی اور نے وہ گیٹار خرید لیا۔ کاش میں نے اپنے والد سے قرض لیا ہوتا! وہ شاید مان جاتے، لیکن میں نے ان سے کبھی پوچھا ہی نہیں۔ اگر وہ گیٹار اتنا مہنگا نہ ہوتا تو میں اسے خرید لیتا۔ شاید آج میں ایک مشہور گلوکار ہوتا۔ اس بات سے میں نے یہ سیکھا کہ مدد مانگنے میں کوئی شرم نہیں۔ اب میری خواہش ہے کہ میرے بچوں کو یہ موقع ملے اور وہ مجھ سے ہر بات کھل کر کہہ سکیں۔",
    "Facts in the simple past, the regret with کاش … لیا ہوتا, the unreal result with خرید لیتا, and a real wish with the subjunctive ملے."
   ]
  }
 },
 {
  "level": "B2",
  "title": "کے ذریعے: how it is done",
  "goal": "Explain by what means something is done and describe a simple scientific process.",
  "can": [
   "Name the means with راکٹ کے ذریعے and فون کے ذریعے",
   "Name the method with دوربین کا استعمال کرتے ہوئے"
  ],
  "words": [
   [
    "کے ذریعے",
    "by means of, through",
    "prep",
    "ke zarīe"
   ],
   [
    "کا استعمال کرنا",
    "to use, to make use of",
    "v",
    "kā istemāl karnā"
   ],
   [
    "دوربین",
    "telescope",
    "n",
    "dūrbīn"
   ],
   [
    "خوردبین",
    "microscope",
    "n",
    "ḳhurdbīn"
   ],
   [
    "خلا",
    "space",
    "n",
    "xalā"
   ],
   [
    "راکٹ",
    "rocket",
    "n",
    "rākiṭ"
   ],
   [
    "بھیجنا",
    "to send",
    "v",
    "bhejnā"
   ],
   [
    "سائنس دان",
    "scientist",
    "n",
    "sāins dān"
   ],
   [
    "مشاہدہ",
    "observation",
    "n",
    "muśāhida"
   ],
   [
    "ماہر",
    "expert",
    "n",
    "māhir"
   ],
   [
    "سطح",
    "surface",
    "n",
    "satah"
   ],
   [
    "براہ راست",
    "directly",
    "adv",
    "barāh-e rāst"
   ],
   [
    "طریقہ",
    "method, way",
    "n",
    "tarīqa"
   ],
   [
    "چاند",
    "moon",
    "n",
    "cā̃d"
   ]
  ],
  "grammar": {
   "title": "Means and method: کے ذریعے and کا استعمال کرتے ہوئے",
   "summary": "کے ذریعے names the means of an action: راکٹ کے ذریعے means “by rocket”.",
   "body": [
    "**کے ذریعے** (also written **کے ذریعہ**) follows the means: **راکٹ کے ذریعے خلا میں بھیجا گیا** (was sent into space by a rocket), **فون کے ذریعہ** (by phone). It sounds more formal than the everyday **سے**.",
    "For a tool in the hand, plain **سے** is enough. A story about a very tall man says **اُس نے بہت لمبے کانٹے سے کھانا کھایا** (he ate with a very long fork).",
    "To add the method to a main action, use **کا استعمال کرتے ہوئے** (“using”). Galileo made his observation **دوربین کا استعمال کرتے ہوئے** (using a telescope).",
    "In a process it often does not matter who does the work, so the main verb is passive: **بھیجا گیا** (was sent), **بنائی گئی** (was made), as in “تاہم یورپ میں پہلی اصلی ٹیلیسکوپ سولہویں صدی کے اواخر میں بنائی گئی۔” (However, the first true telescopes were made in Europe in the late 16th century.)"
   ],
   "ex": [
    [
     "سیٹلائٹ کو راکٹ کے ذریعے خلا میں بھیجا گیا۔ زمین کا فضائی ماحول ہماری آنکھوں کی روشنی اور بینائي کو بگاڑ دیتا ہے، اس لیے سائنس دان خلاء میں دوربین کا استعمال کرتے ہیں۔",
     "saiṭilāiṭ ko rākeṭ ke zarīe ḳhalā mẽ bhejā gayā. zamīn kā fazāī māhaul hamārī ā̃khõ kī raushnī aur bīnāī ko bigāṛ detā hai, is liye sāins dān ḳhalā mẽ dūrbīn kā istemāl karte ha͠i. — The satellite was sent into space by a rocket. The Earth’s atmosphere distorts our light and view, so scientists use telescopes in space."
    ],
    [
     "تمام معاملوں میں، آپ کو لازماً ایئر لائن سے فون کے ذریعہ براہ راست بُک کروانا چاہیئے۔",
     "tamām muāmlõ mẽ, āp ko lāziman eyar lāin se fon ke zarīe barāh-e rāst buk karvānā chāhiye. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "انگلینڈ کے ماہِر حَياتِيات رابرٹ ہوک نے ایک خوردبین کے ذریعہ کارک میں چھوٹے چھوٹے چوکور دیکھے-",
     "inglainḍ ke māhir-e hayātiyāt rābarṭ huk ne ek ḳhurdbīn ke zarīe kārk mẽ chhoṭe chhoṭe chaukor dekhe. — Robert Hooke, a biologist from England, saw small squares in cork with a microscope."
    ],
    [
     "تقریبا تین ہزار سال کے بعد، سن 1610 میں، اطالوی ماہر فلکیات گیلیلیو گیلیلی نے دوربین کا استعمال کرتے ہوئے مشاہدہ کیا کہ ٹھیک چاند کی طرح زہرہ کے بھی مراحل ہیں-",
     "taqrīban tīn hazār sāl ke bād, san 1610 mẽ, itālvī māhir-e falakiyāt gailīliyo gailīlī ne dūrbīn kā istemāl karte hue mushāhida kiyā ke ṭhīk chā̃d kī tarah zuhra ke bhī marāhil ha͠i. — About three thousand years later, in 1610, the Italian astronomer Galileo Galilei used a telescope to observe that Venus has phases, just as the moon does."
    ],
    [
     "جب آپ کسی ایسے آدمی کو کال کرتے ہیں جو ہزار میل دور ہے تو آپ سیٹلائٹ کا استعمال کرتے ہیں۔",
     "jab āp kisī aise ādmī ko kāl karte ha͠i jo hazār mīl dūr hai to āp saiṭilāiṭ kā istemāl karte ha͠i. — When you call someone who is a thousand miles away, you are using a satellite."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: The satellite was sent into space by rocket.",
     [
      "سیٹلائٹ کو راکٹ کے ذریعے خلا میں بھیجا گیا۔",
      "سیٹلائٹ کو راکٹ کے ذریعہ خلا میں بھیجا گیا۔"
     ]
    ],
    [
     "Say in Urdu: He ate food with a very long fork.",
     [
      "اُس نے بہت لمبے کانٹے سے کھانا کھایا۔",
      "اس نے بہت لمبے کانٹے سے کھانا کھایا۔"
     ]
    ],
    [
     "Say in Urdu: Scientists use (کا استعمال) a telescope in space.",
     [
      "سائنس دان خلا میں دوربین کا استعمال کرتے ہیں۔",
      "سائنس دان خلاء میں دوربین کا استعمال کرتے ہیں۔"
     ]
    ],
    [
     "Complete with “using a telescope”: گیلیلیو نے … مشاہدہ کیا۔ Write only the missing phrase.",
     [
      "دوربین کا استعمال کرتے ہوئے"
     ]
    ],
    [
     "Write in Urdu: by phone (formal)",
     [
      "فون کے ذریعے",
      "فون کے ذریعہ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "سائنس کی کلاس میں",
   "lines": [
    [
     "A",
     "آج ہم خوردبین کا استعمال کریں گے۔",
     "āj ham ḳhurdbīn kā istemāl karẽ ge. — Today we will use the microscope."
    ],
    [
     "B",
     "ہم اس کے ذریعے کیا دیکھ سکتے ہیں؟",
     "ham is ke zarīe kyā dekh sakte ha͠i? — What can we see through it?"
    ],
    [
     "A",
     "بہت چھوٹی چیزیں۔ رابرٹ ہوک نے خوردبین کے ذریعے کارک کو دیکھا تھا۔",
     "bahut chhoṭī chīzẽ. rābarṭ huk ne ḳhurdbīn ke zarīe kārk ko dekhā thā. — Very small things. Robert Hooke looked at cork through a microscope."
    ],
    [
     "B",
     "اور چاند کو؟",
     "aur chā̃d ko? — And the moon?"
    ],
    [
     "A",
     "چاند کے لیے دوربین کی ضرورت ہوتی ہے۔",
     "chā̃d ke liye dūrbīn kī zarūrat hotī hai. — For the moon you need a telescope."
    ],
    [
     "B",
     "دوربین کو خلا میں کیوں بھیجا جاتا ہے؟",
     "dūrbīn ko ḳhalā mẽ kyõ bhejā jātā hai? — Why is a telescope sent into space?"
    ],
    [
     "A",
     "کیونکہ وہاں سے سب کچھ صاف نظر آتا ہے۔",
     "kyõke vahā̃ se sab kuchh sāf nazar ātā hai. — Because from there everything can be seen clearly."
    ],
    [
     "B",
     "یہ بہت اچھا طریقہ ہے!",
     "yah bahut achchhā tarīqa hai! — That is a very good method!"
    ]
   ],
   "qs": [
    {
     "q": "What will the class use today?",
     "a": [
      "a microscope",
      "microscope",
      "the microscope"
     ]
    },
    {
     "q": "What do you need to look at the moon?",
     "a": [
      "a telescope",
      "telescope"
     ]
    },
    {
     "q": "Why are telescopes sent into space?",
     "a": [
      "everything can be seen clearly from there",
      "the view is clear"
     ]
    }
   ]
  },
  "text": {
   "title": "آسمان کو دیکھنے کا طریقہ",
   "kind": "Article",
   "paras": [
    [
     "پہلے لوگ صرف اپنی آنکھوں سے آسمان کو دیکھتے تھے۔ یورپ میں پہلی اصلی ٹیلیسکوپ سولہویں صدی کے اواخر میں بنائی گئی۔",
     "pahle log sirf apnī ā̃khõ se āsmān ko dekhte the. yūrap mẽ pahlī aslī ṭelīskop solhvī̃ sadī ke avāḳhir mẽ banāī gaī. — At first people looked at the sky only with their own eyes. In Europe the first true telescope was made in the late sixteenth century."
    ],
    [
     "سن 1610 میں گیلیلیو گیلیلی نے دوربین کا استعمال کرتے ہوئے زہرہ کو دیکھا۔ اس نے مشاہدہ کیا کہ چاند کی طرح زہرہ کے بھی مراحل ہیں۔",
     "san 1610 mẽ gailīliyo gailīlī ne dūrbīn kā istemāl karte hue zuhra ko dekhā. us ne mushāhida kiyā ke chā̃d kī tarah zuhra ke bhī marāhil ha͠i. — In 1610 Galileo Galilei looked at Venus using a telescope. He observed that Venus, like the moon, has phases."
    ],
    [
     "آج سائنس دان خلا میں بھی دوربین کا استعمال کرتے ہیں۔ یہ دوربین راکٹ کے ذریعے خلا میں بھیجی جاتی ہے۔",
     "āj sāins dān ḳhalā mẽ bhī dūrbīn kā istemāl karte ha͠i. yah dūrbīn rākeṭ ke zarīe ḳhalā mẽ bhejī jātī hai. — Today scientists use telescopes in space too. Such a telescope is sent into space by rocket."
    ]
   ],
   "qs": [
    {
     "q": "When was the first true telescope made in Europe?",
     "a": [
      "in the late sixteenth century",
      "late 16th century",
      "the 16th century"
     ]
    },
    {
     "q": "What did Galileo observe about Venus?",
     "a": [
      "it has phases",
      "it has phases like the moon"
     ]
    },
    {
     "q": "How does a telescope get into space?",
     "a": [
      "by rocket",
      "a rocket"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "چونکہ … اس لیے: causes and effects",
  "goal": "Explain in writing and in speech why something happened and what it led to.",
  "can": [
   "Put the cause first with چونکہ … اس لیے",
   "Name a cause with کے باعث and کی وجہ سے",
   "Say what something causes with کا سبب بننا"
  ],
  "words": [
   [
    "چونکہ",
    "since, as",
    "conj",
    "cūṅki"
   ],
   [
    "کے باعث",
    "owing to, because of (formal)",
    "prep",
    "ke bāis"
   ],
   [
    "سبب",
    "cause, reason",
    "n",
    "sabab"
   ],
   [
    "ملتوی",
    "postponed",
    "adj",
    "multavī"
   ],
   [
    "تصادم",
    "collision",
    "n",
    "tasādum"
   ],
   [
    "رویہ",
    "behaviour, attitude",
    "n",
    "ravaiya"
   ],
   [
    "سیلاب",
    "flood",
    "n",
    "sailāb"
   ],
   [
    "دریا",
    "river",
    "n",
    "daryā"
   ],
   [
    "ٹریفک",
    "traffic",
    "n",
    "ṭraifik"
   ],
   [
    "تاخیر",
    "delay",
    "n",
    "tāḳhīr"
   ],
   [
    "سڑک",
    "road",
    "n",
    "saṛak"
   ],
   [
    "اجلاس",
    "meeting",
    "n",
    "ijlās"
   ],
   [
    "بیماری",
    "illness",
    "n",
    "bīmārī"
   ],
   [
    "اندازہ لگانا",
    "to estimate, to assess",
    "v",
    "andāza lagānā"
   ]
  ],
  "grammar": {
   "title": "Cause first: چونکہ … اس لیے, کے باعث and کا سبب بننا",
   "summary": "چونکہ opens with the cause and اس لیے brings in the result: چونکہ طوفان دور ہے، اس لیے … means “As the storm is far away, …”.",
   "body": [
    "**کیونکہ** (because) normally follows the result. **چونکہ** (since) stands first, and **اس لیے** (therefore) opens the main clause, as in the first example: **چونکہ طوفان لینڈ فال سے بہت دور ہے، اس لئے …** (As the storm is far from landfall, …). English does not say “since … therefore”, but Urdu often does.",
    "Before a noun, use **کی وجہ سے** or the more formal **کے باعث**: “تیز بارشوں کی وجہ سے دریا سے پانی ابل کے باہر آ گیا۔” (The river overflowed because of the heavy rain.)",
    "**کے باعث** can also join a cause to a noun through **ہونے والا**: **تصادم کے باعث ہونے والا دھماکہ** is “the explosion caused by the collision”.",
    "To say that something leads to something else, use **… کا سبب بننا** (to become the cause of): the behaviour in the fifth example **دراڑوں کا سبب بنتا ہے** (causes rifts). The verb agrees with the thing that causes, here **رویّہ**, masculine."
   ],
   "ex": [
    [
     "چونکہ طوفان لینڈ فال سے بہت دور ہے، اس لئے ریاستہائے متحدہ یا کیریبین کے ممکنہ اثرات کا اندازہ لگانا مشکل لگ رہا ہے۔",
     "chū̃ke tūfān lainḍ fāl se bahut dūr hai, is liye riyāsat-hā-e muttahida yā kairībiyan ke mumkina asarāt kā andāza lagānā mushkil lag rahā hai. — As the storm is far from landfall, it seems difficult to assess the possible impact on the United States or the Caribbean."
    ],
    [
     "بیس بال کھیل بارش کی وجہ سے ملتوی کر دیا گیا۔",
     "bes bāl khel bārish kī vajah se multavī kar diyā gayā. — The baseball game was called off due to rain."
    ],
    [
     "تیز بارشوں کی وجہ سے دریا سے پانی ابل کے باہر آ گیا۔",
     "tez bārishõ kī vajah se daryā se pānī ubal ke bāhar ā gayā. — The river overflowed because of the heavy rain."
    ],
    [
     "سائنسدان کہتے ہیں کہ تصادم کے باعث ہونے والا دھماکہ بہت بڑا تھا۔",
     "sāinsdān kahte ha͠i ke tasādum ke bāis hone vālā dhamāka bahut baṛā thā. — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "اکثر اوقات یہ رویّہ رہنماؤں اور ٹیم کے باقی افراد کے درمیان دراڑوں کا سبب بنتا ہے۔",
     "aksar auqāt yah ravayya rahnumāõ aur ṭīm ke bāqī afrād ke darmiyān darāṛõ kā sabab bantā hai. — This behaviour often causes rifts between the leaders and the rest of the team."
    ],
    [
     "میں بیماری اور کام کی وجہ سے تھک چکا ہوں۔",
     "ma͠i bīmārī aur kām kī vajah se thak chukā hū̃. — I am tired because of illness and work."
    ]
   ],
   "drills": [
    [
     "Say in Urdu with کی وجہ سے (بیس بال کھیل): The baseball game was postponed because of rain.",
     [
      "بیس بال کھیل بارش کی وجہ سے ملتوی کر دیا گیا۔"
     ]
    ],
    [
     "Say in Urdu (a man speaking), with تھک چکا ہوں: I am tired because of illness and work.",
     [
      "میں بیماری اور کام کی وجہ سے تھک چکا ہوں۔"
     ]
    ],
    [
     "Say in Urdu with اسی لئے (a man speaking): I was tired, so I went to sleep (سونے چلا گیا).",
     [
      "میں تھکا ہوا تھا اسی لئے میں سونے چلا گیا۔",
      "میں تھکا ہوا تھا، اسی لیے میں سونے چلا گیا۔"
     ]
    ],
    [
     "Say in Urdu with تصادم کے باعث ہونے والا: The explosion caused by the collision was very big.",
     [
      "تصادم کے باعث ہونے والا دھماکہ بہت بڑا تھا۔"
     ]
    ],
    [
     "Write in Urdu with کے باعث: owing to the rain",
     [
      "بارش کے باعث"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "اجلاس کیوں ملتوی ہوا؟",
   "lines": [
    [
     "A",
     "آج کا اجلاس کیوں ملتوی ہوا؟",
     "āj kā ijlās kyõ multavī huā? — Why was today’s meeting postponed?"
    ],
    [
     "B",
     "چونکہ بہت سے لوگ نہیں آ سکے، اس لیے اجلاس ملتوی کر دیا گیا۔",
     "chū̃ke bahut se log nahī̃ ā sake, is liye ijlās multavī kar diyā gayā. — Since many people could not come, the meeting was postponed."
    ],
    [
     "A",
     "وہ کیوں نہیں آ سکے؟",
     "vo kyõ nahī̃ ā sake? — Why couldn’t they come?"
    ],
    [
     "B",
     "ایک حادثے کے باعث ٹریفک رک گئی تھی۔",
     "ek hādise ke bāis ṭraifik ruk gaī thī. — Traffic had stopped because of an accident."
    ],
    [
     "A",
     "حادثے کا سبب کیا تھا؟",
     "hādise kā sabab kyā thā? — What was the cause of the accident?"
    ],
    [
     "B",
     "تیز بارش۔ سڑک پر بہت پانی تھا۔",
     "tez bārish. saṛak par bahut pānī thā. — Heavy rain. There was a lot of water on the road."
    ],
    [
     "A",
     "تو اگلا اجلاس کب ہو گا؟",
     "to aglā ijlās kab ho gā? — So when will the next meeting be?"
    ],
    [
     "B",
     "پیر کو۔ اس تاخیر کی وجہ سے اب بہت کام ہے۔",
     "pīr ko. is tāḳhīr kī vajah se ab bahut kām hai. — On Monday. Because of this delay there is a lot of work now."
    ]
   ],
   "qs": [
    {
     "q": "Why was the meeting postponed?",
     "a": [
      "many people could not come",
      "people could not come"
     ]
    },
    {
     "q": "What caused the accident?",
     "a": [
      "heavy rain",
      "rain"
     ]
    },
    {
     "q": "When is the next meeting?",
     "a": [
      "on Monday",
      "Monday"
     ]
    }
   ]
  },
  "text": {
   "title": "بارش کا ہفتہ",
   "kind": "Article",
   "paras": [
    [
     "چونکہ پورا ہفتہ تیز بارش ہوتی رہی، اس لیے دریا کا پانی سڑک پر آ گیا۔ شہر کے کئی علاقوں میں ٹریفک رک گئی۔",
     "chū̃ke pūrā hafta tez bārish hotī rahī, is liye daryā kā pānī saṛak par ā gayā. shahr ke kaī ilāqõ mẽ ṭraifik ruk gaī. — Since it rained heavily all week, water from the river came onto the road. Traffic stopped in several parts of the city."
    ],
    [
     "سیلاب کے باعث اسکول بند رہے۔ بہت سے لوگ کام پر نہیں جا سکے اور کئی اجلاس ملتوی کر دیے گئے۔",
     "sailāb ke bāis iskūl band rahe. bahut se log kām par nahī̃ jā sake aur kaī ijlās multavī kar diye gae. — Schools stayed closed because of the flood. Many people could not go to work and several meetings were postponed."
    ],
    [
     "ایسی بارش ہر سال مشکلات کا سبب بنتی ہے۔ اب لوگ چاہتے ہیں کہ ایک نئی سڑک بنائی جائے۔",
     "aisī bārish har sāl mushkilāt kā sabab bantī hai. ab log chāhte ha͠i ke ek naī saṛak banāī jāe. — Rain like this causes difficulties every year. Now people want a new road to be built."
    ]
   ],
   "qs": [
    {
     "q": "Why did water come onto the road?",
     "a": [
      "it rained heavily all week",
      "heavy rain all week",
      "heavy rain"
     ]
    },
    {
     "q": "What was closed?",
     "a": [
      "schools",
      "the schools"
     ]
    },
    {
     "q": "What do people want now?",
     "a": [
      "a new road",
      "a new road to be built"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "اضافہ اور کمی: describing figures and trends",
  "goal": "Report figures precisely and describe how they rise and fall.",
  "can": [
   "Report a rise or fall with میں اضافہ ہونا and میں کمی آنا",
   "Give bounds with سے زائد، کم از کم and کے درمیان",
   "Mark an estimate with اندازہ ہے کہ and تخمینہ"
  ],
  "words": [
   [
    "فیصد",
    "per cent",
    "n",
    "fīsad"
   ],
   [
    "تعداد",
    "number, quantity",
    "n",
    "ta'dād"
   ],
   [
    "اضافہ",
    "increase",
    "n",
    "izāfa"
   ],
   [
    "کمی",
    "decrease, lack",
    "n",
    "kamī"
   ],
   [
    "سے زائد",
    "more than (formal)",
    "prep",
    "se zāid"
   ],
   [
    "تخمینہ",
    "estimate",
    "n",
    "taḳhmīna"
   ],
   [
    "شرح",
    "rate",
    "n",
    "sharah"
   ],
   [
    "کم از کم",
    "at least",
    "adv",
    "kam az kam"
   ],
   [
    "گزشتہ",
    "last, past",
    "adj",
    "guzaśta"
   ],
   [
    "دہائی",
    "decade",
    "n",
    "dahāī"
   ],
   [
    "آبادی",
    "population",
    "n",
    "ābādī"
   ],
   [
    "قیمتیں",
    "prices",
    "n",
    "qīmatẽ"
   ],
   [
    "بڑھنا",
    "to grow, to rise",
    "v",
    "baṛhnā"
   ],
   [
    "توقع",
    "expectation",
    "n",
    "tavaqqo'"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: میں اضافہ ہونا، میں کمی آنا، سے زائد",
   "summary": "What changes takes میں, and the change is a noun: استعمال میں اضافہ ہو رہا ہے means “use is increasing”.",
   "body": [
    "In conversation, prices simply go up or down with a verb: “قیمتیں بڑھ رہی ہیں۔” (Prices are rising) and “لگتا ہے کہ قیمتیں گر رہی ہیں۔” (Prices seem to be going down).",
    "Reports prefer a noun. Put **میں** after the thing that changes, then **اضافہ ہونا** (to increase) or **کمی آنا** (to decrease): **استعمال میں اضافہ ہو رہا ہے** (use is increasing), **استعمال میں کمی آئی ہے** (use has decreased). **اضافہ** is masculine, **کمی** is feminine.",
    "Bounds come straight after or before the number: **60 سے زائد** (over 60), **کم از کم 15** (at least 15), **340 ملین سے 500 ملین کے درمیان** (between 340 and 500 million).",
    "A careful writer shows that a figure is not exact: **اندازہ ہے کہ** (it is estimated that), **تقریباً** (approximately), or **تخمینہ لگانا** (to estimate)."
   ],
   "ex": [
    [
     "قیمتیں بڑھ رہی ہیں۔",
     "qīmatẽ baṛh rahī ha͠i. — Prices are rising."
    ],
    [
     "اندازہ ہے کہ بولنے والوں کی تعداد 340 ملین سے 500 ملین کے درمیان ہے،اور تقریبا 800 ملین لوگ اس زبان کو سمجھ سکتے ہیں-",
     "andāza hai ke bolne vālõ kī tādād 340 milyan se 500 milyan ke darmiyān hai, aur taqrīban 800 milyan log us zabān ko samajh sakte ha͠i. — It is estimated that there are between 340 and 500 million speakers, and about 800 million people can understand the language."
    ],
    [
     "1976 تک ماچو پیچو کا تیس فیصد حصہ بحال کر دیا گیا تھا اور آج کی تاریخ تک بحالی جاری تھی۔",
     "1976 tak māchū pīchū kā tīs fīsad hissa bahāl kar diyā gayā thā aur āj kī tārīḳh tak bahālī jārī thī. — By 1976, thirty per cent of Machu Picchu had been restored, and restoration has continued to this day."
    ],
    [
     "افسوس کی بات ہے کہ لکھنے کا نیا طریقہ ایجاد ہوا ہے، پینسل کی حیثیت اور استعمال میں کمی آئی ہے۔",
     "afsos kī bāt hai ke likhne kā nayā tarīqa ījād huā hai, painsil kī haisiyat aur istemāl mẽ kamī āī hai. — Sadly, a new way of writing has been invented, and the status and use of the pencil have declined."
    ],
    [
     "کمپیوٹرز پر نفاست سے اینیمیشنز بنائی جا سکتی ہیں، اور ٹیلی ویژن اور فلموں میں اس قسم کی اینیمیشنز کے استعمال میں اضافہ ہو رہا ہے۔",
     "kampyūṭarz par nafāsat se ainīmeshanz banāī jā saktī ha͠i, aur ṭelī vizhan aur filmõ mẽ is qism kī ainīmeshanz ke istemāl mẽ izāfa ho rahā hai. — Sophisticated animations can be made on computers, and the use of this kind of animation in television and films is increasing."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: Prices are rising.",
     [
      "قیمتیں بڑھ رہی ہیں۔"
     ]
    ],
    [
     "Say in Urdu: It seems that prices are falling.",
     [
      "لگتا ہے کہ قیمتیں گر رہی ہیں۔"
     ]
    ],
    [
     "Say in Urdu with a noun + ہو رہا ہے: The use (استعمال) is increasing.",
     [
      "استعمال میں اضافہ ہو رہا ہے۔"
     ]
    ],
    [
     "Say in Urdu with a noun + آئی ہے: The population has decreased.",
     [
      "آبادی میں کمی آئی ہے۔"
     ]
    ],
    [
     "Write in Urdu: thirty per cent",
     [
      "تیس فیصد"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "شہر بدل رہا ہے",
   "lines": [
    [
     "A",
     "کیا آپ کے شہر کی آبادی بڑھ رہی ہے؟",
     "kyā āp ke shahr kī ābādī baṛh rahī hai? — Is the population of your city growing?"
    ],
    [
     "B",
     "جی ہاں، گزشتہ دس سالوں میں بہت اضافہ ہوا ہے۔",
     "jī hā̃, guzishta das sālõ mẽ bahut izāfa huā hai. — Yes, there has been a big increase in the last ten years."
    ],
    [
     "A",
     "کتنے فیصد؟",
     "kitne fīsad? — By how many per cent?"
    ],
    [
     "B",
     "اندازہ ہے کہ کم از کم تیس فیصد۔",
     "andāza hai ke kam az kam tīs fīsad. — By an estimated thirty per cent at least."
    ],
    [
     "A",
     "اور قیمتیں؟",
     "aur qīmatẽ? — And prices?"
    ],
    [
     "B",
     "قیمتیں بھی بڑھ رہی ہیں، خاص طور پر گھروں کی۔",
     "qīmatẽ bhī baṛh rahī ha͠i, ḳhās taur par gharõ kī. — Prices are rising too, especially for houses."
    ],
    [
     "A",
     "کیا توقع ہے کہ اگلی دہائی میں ان میں کمی آئے گی؟",
     "kyā tavaqqo hai ke aglī dahāī mẽ in mẽ kamī āe gī? — Is it expected that they will fall in the next decade?"
    ],
    [
     "B",
     "شاید، لیکن اس کا امکان کم ہے۔",
     "shāyad, lekin is kā imkān kam hai. — Perhaps, but it is not very likely."
    ]
   ],
   "qs": [
    {
     "q": "By how much has the population grown, at an estimate?",
     "a": [
      "at least thirty per cent",
      "thirty per cent",
      "30%"
     ]
    },
    {
     "q": "What is rising especially?",
     "a": [
      "house prices",
      "the price of houses",
      "prices of houses"
     ]
    },
    {
     "q": "Does B think prices will probably fall?",
     "a": [
      "no",
      "probably not",
      "it is unlikely"
     ]
    }
   ]
  },
  "text": {
   "title": "ایک شہر، دس سال (an imagined town)",
   "kind": "Article",
   "paras": [
    [
     "گزشتہ دس سالوں میں ہمارے شہر کی آبادی میں بہت اضافہ ہوا ہے۔ پہلے یہاں ساٹھ ہزار لوگ رہتے تھے؛ آج یہ تعداد نوے ہزار سے زائد ہے۔",
     "guzishta das sālõ mẽ hamāre shahr kī ābādī mẽ bahut izāfa huā hai. pahle yahā̃ sāṭh hazār log rahte the; āj yah tādād navve hazār se zāid hai. — Over the last ten years the population of our city has grown a great deal. Sixty thousand people used to live here; today the number is over ninety thousand."
    ],
    [
     "آبادی کے ساتھ گاڑیوں کی تعداد میں بھی اضافہ ہوا ہے۔ تخمینہ ہے کہ کم از کم پچاس فیصد لوگ اپنی گاڑی سے کام پر جاتے ہیں۔",
     "ābādī ke sāth gāṛiyõ kī tādād mẽ bhī izāfa huā hai. taḳhmīna hai ke kam az kam pachās fīsad log apnī gāṛī se kām par jāte ha͠i. — Along with the population, the number of cars has also grown. The estimate is that at least fifty per cent of people go to work in their own car."
    ],
    [
     "دوسری طرف، بس سے سفر کرنے والوں کی تعداد میں کمی آئی ہے۔ توقع ہے کہ اگلی دہائی میں یہ شرح بدل جائے گی۔",
     "dūsrī taraf, bas se safar karne vālõ kī tādād mẽ kamī āī hai. tavaqqo hai ke aglī dahāī mẽ yah sharah badal jāe gī. — On the other hand, the number of people travelling by bus has fallen. It is expected that this rate will change in the next decade."
    ]
   ],
   "qs": [
    {
     "q": "How many people live in the city today?",
     "a": [
      "over ninety thousand",
      "more than 90,000",
      "over 90000"
     ]
    },
    {
     "q": "What share of people drive to work, at least?",
     "a": [
      "fifty per cent",
      "50%",
      "half"
     ]
    },
    {
     "q": "What has decreased?",
     "a": [
      "the number of people travelling by bus",
      "bus travel",
      "bus passengers"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "واپس جانے والی بس: participles before the noun",
  "goal": "Pack a whole clause in front of a noun, as news reports and encyclopaedias do.",
  "can": [
   "Describe with an active participle: واپس جانے والی بس",
   "Describe with a passive participle: بولی جانے والی زبان",
   "Say something is about to happen: ختم ہونے والی ہے"
  ],
  "words": [
   [
    "آنے والا",
    "coming, next",
    "adj",
    "āne vālā"
   ],
   [
    "مسافر",
    "traveller, passenger",
    "n",
    "musāfir"
   ],
   [
    "شہرت",
    "fame",
    "n",
    "śuhrat"
   ],
   [
    "دارالحکومت",
    "capital (city)",
    "n",
    "dār-ul-hukūmat"
   ],
   [
    "قدیم",
    "ancient",
    "adj",
    "qadīm"
   ],
   [
    "پیدا ہونا",
    "to be born, to arise",
    "v",
    "paidā honā"
   ],
   [
    "مقابلہ",
    "competition, comparison",
    "n",
    "muqābla"
   ],
   [
    "ہسپتال",
    "hospital",
    "n",
    "haspatāl"
   ],
   [
    "تعمیر",
    "construction",
    "n",
    "tāmīr"
   ],
   [
    "مسالہ",
    "spice",
    "n",
    "masāla"
   ],
   [
    "سبزی",
    "vegetable",
    "n",
    "sabzī"
   ],
   [
    "گوشت",
    "meat",
    "n",
    "gośt"
   ],
   [
    "دورہ",
    "tour, visit",
    "n",
    "daura"
   ],
   [
    "تیزی سے",
    "quickly",
    "adv",
    "tezī se"
   ]
  ],
  "grammar": {
   "title": "The participle in ‑نے والا before a noun",
   "summary": "Infinitive in ‑نے + والا / والی / والے works like an adjective: واپس جانے والی بس means “the bus going back”.",
   "body": [
    "English often puts the description after the noun (“the bus that was going back”). Formal Urdu puts it all in front: “واپس جانے والی بس تیزی سے بھر رہی تھی۔” (The return bus was filling up quickly.) **والی** agrees with **بس**.",
    "The description can be long. In the fourth example, **کروشیا کے دارالحکومت زغرب میں پیدا ہونے والے بوبیک** is “Bobek, who was born in Zagreb, the capital of Croatia”. Because **نے** follows بوبیک, the form is the oblique **والے**.",
    "For “which is made / spoken / played”, use the perfective + **جانے والا**: **یورپ میں بولی جانے والی لاطینی زبان** (the Latin language spoken in Europe), **گوشت یا سبزی سے بنائی جانے والی ایک ڈش** (a dish made from meat or vegetables).",
    "After the noun, with **ہے** or **تھا**, the same form means “about to” or “due to”: “ہسپتال کی تعمیر بس ختم ہونے والی ہے۔” (The construction of the hospital is about to end.)"
   ],
   "ex": [
    [
     "واپس جانے والی بس تیزی سے بھر رہی تھی۔",
     "vāpas jāne vālī bas tezī se bhar rahī thī. — The return bus was filling up quickly."
    ],
    [
     "سنسکرت ایک قدیم زبان ہے جس کا مقابلہ یورپ میں بولی جانے والی لاطینی زبان سے ہوتا ہے۔",
     "sanskrit ek qadīm zabān hai jis kā muqābla yūrap mẽ bolī jāne vālī lātīnī zabān se hotā hai. — Sanskrit is an ancient language and is comparable to the Latin language spoken in Europe."
    ],
    [
     "کری مسالہ اور نباتات کے ساتھ گوشت یا سبزی سے بنائی جانے والی ایک ڈش ہے۔",
     "karī masāla aur nabātāt ke sāth gosht yā sabzī se banāī jāne vālī ek ḍish hai. — A curry is a dish made from meat or vegetables with spices and herbs."
    ],
    [
     "کروشیا کے دارالحکومت زغرب میں پیدا ہونے والے بوبیک نے پارٹیزن بیلگریڈ کی طرف سے کھیلتے ہوئے شہرت حاصل کی تھی۔",
     "kroshiyā ke dārulhukūmat zaġhrab mẽ paidā hone vāle bobek ne pārṭīzan belgreḍ kī taraf se khelte hue shohrat hāsil kī thī. — Born in the Croatian capital, Zagreb, Bobek gained fame while playing for Partizan Belgrade."
    ],
    [
     "راک بینڈ ستمبر 16 تک امریکا اور کینیڈا کے دورے پر جانے والا تھا۔",
     "rāk bainḍ sitambar 16 tak amrīkā aur kaineḍā ke daure par jāne vālā thā. — The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "ہسپتال کی تعمیر بس ختم ہونے والی ہے۔",
     "haspatāl kī tāmīr bas ḳhatm hone vālī hai. — The construction of the hospital is about to end."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: The return bus was filling up quickly (بھر رہی تھی).",
     [
      "واپس جانے والی بس تیزی سے بھر رہی تھی۔"
     ]
    ],
    [
     "Say in Urdu with بس: The construction of the hospital is just about to end.",
     [
      "ہسپتال کی تعمیر بس ختم ہونے والی ہے۔"
     ]
    ],
    [
     "Write in Urdu as one phrase: the Latin language spoken in Europe",
     [
      "یورپ میں بولی جانے والی لاطینی زبان"
     ]
    ],
    [
     "Write in Urdu as one phrase: a dish made from meat or vegetable(s)",
     [
      "گوشت یا سبزی سے بنائی جانے والی ایک ڈش"
     ]
    ],
    [
     "Write in Urdu as one phrase: the bus going to Lahore",
     [
      "لاہور جانے والی بس"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "لاہور جانے والی بس",
   "lines": [
    [
     "A",
     "کیا لاہور جانے والی بس آ گئی ہے؟",
     "kyā lāhaur jāne vālī bas ā gaī hai? — Has the bus to Lahore arrived?"
    ],
    [
     "B",
     "جی نہیں، وہ آنے والی ہے۔",
     "jī nahī̃, vo āne vālī hai. — No, it is about to come."
    ],
    [
     "A",
     "اور یہ بس کہاں جاتی ہے؟",
     "aur yah bas kahā̃ jātī hai? — And where does this bus go?"
    ],
    [
     "B",
     "یہ ہوائی اڈے جانے والی بس ہے۔ یہ دس منٹ میں چلنے والی ہے۔",
     "yah havāī aḍḍe jāne vālī bas hai. yah das minaṭ mẽ chalne vālī hai. — This is the bus going to the airport. It is leaving in ten minutes."
    ],
    [
     "A",
     "کیا راستے میں کھانا ملے گا؟",
     "kyā rāste mẽ khānā mile gā? — Will there be food on the way?"
    ],
    [
     "B",
     "جی ہاں، وہاں گوشت اور سبزی سے بنائی جانے والی کری بہت مشہور ہے۔",
     "jī hā̃, vahā̃ gosht aur sabzī se banāī jāne vālī karī bahut mashhūr hai. — Yes, the curry they make there with meat and vegetables is very famous."
    ],
    [
     "A",
     "اور ٹکٹ بیچنے والا کہاں ہے؟",
     "aur ṭikaṭ bechne vālā kahā̃ hai? — And where is the ticket seller?"
    ],
    [
     "B",
     "وہ عمارت کے سامنے کھڑا ہے۔ باقی مسافر بھی وہاں ہیں۔",
     "vo imārat ke sāmne khaṛā hai. bāqī musāfir bhī vahā̃ ha͠i. — He is standing in front of the building. The other passengers are there too."
    ]
   ],
   "qs": [
    {
     "q": "Has the Lahore bus arrived?",
     "a": [
      "no",
      "not yet"
     ]
    },
    {
     "q": "When does the airport bus leave?",
     "a": [
      "in ten minutes",
      "ten minutes"
     ]
    },
    {
     "q": "What is famous on the way?",
     "a": [
      "the curry",
      "curry"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "کے مطابق، کا کہنا ہے کہ: attributing the news",
  "goal": "Report news while making clear who said what and how certain it is.",
  "can": [
   "Name a source with کے مطابق and کا کہنا ہے کہ",
   "Choose between بتانا، اعلان کرنا، تصدیق کرنا and دعویٰ کرنا",
   "Write a short sourced news report"
  ],
  "words": [
   [
    "کے مطابق",
    "according to",
    "prep",
    "ke mutābiq"
   ],
   [
    "کا کہنا ہے کہ",
    "says that (literally: X’s saying is that)",
    "phrase",
    "kā kahnā hai ke"
   ],
   [
    "حکام",
    "authorities",
    "n",
    "hukkām"
   ],
   [
    "اعلان",
    "announcement",
    "n",
    "elān"
   ],
   [
    "تصدیق",
    "confirmation",
    "n",
    "tasdīq"
   ],
   [
    "دعویٰ",
    "claim",
    "n",
    "dāvā"
   ],
   [
    "رپورٹ",
    "report",
    "n",
    "riporṭ"
   ],
   [
    "مقامی",
    "local",
    "adj",
    "maqāmī"
   ],
   [
    "میڈیا",
    "media",
    "n",
    "mīḍiyā"
   ],
   [
    "ترجمان",
    "spokesperson; interpreter",
    "n",
    "tarjumān"
   ],
   [
    "عینی شاہدین",
    "eyewitnesses",
    "n",
    "ainī shāhidīn"
   ],
   [
    "زلزلہ",
    "earthquake",
    "n",
    "zalzala"
   ],
   [
    "شدید",
    "severe, intense",
    "adj",
    "śadīd"
   ],
   [
    "نقصان",
    "damage, harm",
    "n",
    "nuqsān"
   ]
  ],
  "grammar": {
   "title": "Naming the source: کے مطابق، کا کہنا ہے کہ، نے تصدیق کی کہ",
   "summary": "کے مطابق follows the source: رپورٹس کے مطابق means “according to reports”.",
   "body": [
    "**کے مطابق** comes after the source and usually opens the sentence: “رپورٹس کے مطابق، گیس کے رساؤ کے باعث میک بیتھ اسٹریٹ پر ایک اپارٹمنٹ میں دھماکہ ہوا ہے۔” No **کہ** is needed.",
    "**کا کہنا ہے کہ** is the standard news phrase for “says”: the third example has **عالمی ادارہ صحت کا کہنا ہے کہ** (the World Health Organization says that). **کہنا** is a masculine noun here, so it is always **کا کہنا ہے**.",
    "The reporting verb shows the writer’s attitude. **نے بتایا کہ** (said, informed) is neutral; **نے تصدیق کر دی کہ** (confirmed) presents it as settled; **اعلان کرنا** (to announce) is for something made public; **دعویٰ کرنا** (to claim) leaves the truth open.",
    "**تصدیق** is feminine, so with **نے** the verb is **تصدیق کی**; **اعلان** and **دعویٰ** are masculine, so **اعلان کیا**, **دعویٰ کیا**. With **بتایا** the form does not change: “گورنر کے آفس نے بتایا کہ …”."
   ],
   "ex": [
    [
     "رپورٹس کے مطابق، گیس کے رساؤ کے باعث میک بیتھ اسٹریٹ پر ایک اپارٹمنٹ میں دھماکہ ہوا ہے۔",
     "riporṭs ke mutābiq, gais ke risāo ke bāis maik beth isṭrīṭ par ek apārṭmanṭ mẽ dhamāka huā hai. — According to reports, there has been an explosion in an apartment on Macbeth Street due to a gas leak."
    ],
    [
     "گورنر کے آفس نے بتایا کہ زخمی ہونے والوں میں سے اُنیس پولیس آفیسر تھے۔",
     "gavarnar ke āfis ne batāyā ke zaḳhmī hone vālõ mẽ se unnīs polīs āfīsar the. — The governor’s office said that nineteen of the injured were police officers."
    ],
    [
     "میڈیکل چیرٹی منگولا، میڈیسنس سینس فرنٹیئرز اور عالمی ادارہ صحت کا کہنا ہے کہ یہ ملک میں سب سے شدید پھیلاؤ ہے۔",
     "maiḍīkal chairiṭī mangolā, maiḍīsins sains fronṭiyarz aur ālamī idāra-e sehat kā kahnā hai ke yah mulk mẽ sab se shadīd phailāo hai. — The medical charity Mangola, Médecins Sans Frontières and the World Health Organization say that this is the most severe outbreak in the country."
    ],
    [
     "ہیملٹن نے تصدیق کر دی کہ ہوارڈ یونیورسٹی اسپتال نے مریض کو اچھی حالت میں داخل کیا۔",
     "haimilṭan ne tasdīq kar dī ke havārḍ yūnivarsiṭī aspatāl ne marīz ko achchhī hālat mẽ dāḳhil kiyā. — Hamilton confirmed that Howard University Hospital admitted the patient in good condition."
    ],
    [
     "پارک حکام کے مطابق، ریچھ اور بھیڑیوں سے کم از کم 100 گز/میٹر اور دوسرے جنگلی جانوروں سے 25 گز/میٹر دور رہیں!",
     "pārk hukkām ke mutābiq, rīchh aur bheṛiyõ se kam az kam 100 gaz/mīṭar aur dūsre janglī jānvarõ se 25 gaz/mīṭar dūr rahẽ! — According to park authorities, stay at least 100 yards/metres away from bears and wolves and 25 yards/metres from other wild animals!"
    ]
   ],
   "drills": [
    [
     "Write in Urdu: according to park authorities",
     [
      "پارک حکام کے مطابق"
     ]
    ],
    [
     "Write in Urdu: according to reports (رپورٹس)",
     [
      "رپورٹس کے مطابق"
     ]
    ],
    [
     "Say in Urdu with کا کہنا ہے کہ: The authorities say that this is true (درست ہے).",
     [
      "حکام کا کہنا ہے کہ یہ درست ہے۔"
     ]
    ],
    [
     "Say in Urdu with بتایا: The governor’s office said that nineteen of the injured (زخمی ہونے والوں میں سے) were police officers.",
     [
      "گورنر کے آفس نے بتایا کہ زخمی ہونے والوں میں سے اُنیس پولیس آفیسر تھے۔",
      "گورنر کے آفس نے بتایا کہ زخمی ہونے والوں میں سے انیس پولیس آفیسر تھے۔"
     ]
    ],
    [
     "Complete with “confirmed”: حکام نے حادثے کی … (two words)",
     [
      "تصدیق کی"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "آج کی خبر",
   "lines": [
    [
     "A",
     "کیا تم نے آج کی خبر دیکھی؟",
     "kyā tum ne āj kī ḳhabar dekhī? — Did you see today’s news?"
    ],
    [
     "B",
     "نہیں، کیا ہوا؟",
     "nahī̃, kyā huā? — No, what happened?"
    ],
    [
     "A",
     "رپورٹس کے مطابق رات کو زلزلہ آیا تھا۔",
     "riporṭs ke mutābiq rāt ko zalzala āyā thā. — According to reports, there was an earthquake in the night."
    ],
    [
     "B",
     "کیا حکام نے اس کی تصدیق کی ہے؟",
     "kyā hukkām ne is kī tasdīq kī hai? — Have the authorities confirmed it?"
    ],
    [
     "A",
     "ہاں، ایک ترجمان نے بتایا کہ زلزلہ زیادہ شدید نہیں تھا۔",
     "hā̃, ek tarjumān ne batāyā ke zalzala zyāda shadīd nahī̃ thā. — Yes, a spokesperson said that the earthquake was not very severe."
    ],
    [
     "B",
     "لیکن میرے بھائی کا دعویٰ ہے کہ اس کی میز ہل رہی تھی۔",
     "lekin mere bhāī kā dāvā hai ke us kī mez hil rahī thī. — But my brother claims that his table was shaking."
    ],
    [
     "A",
     "مقامی میڈیا کا کہنا ہے کہ کوئی نقصان نہیں ہوا۔",
     "maqāmī mīḍiyā kā kahnā hai ke koī nuqsān nahī̃ huā. — The local media say that there was no damage."
    ],
    [
     "B",
     "یہ اچھی خبر ہے۔",
     "yah achchhī ḳhabar hai. — That is good news."
    ]
   ],
   "qs": [
    {
     "q": "What happened in the night?",
     "a": [
      "an earthquake",
      "there was an earthquake"
     ]
    },
    {
     "q": "Who said it was not very severe?",
     "a": [
      "a spokesperson",
      "spokesperson"
     ]
    },
    {
     "q": "What does B’s brother claim?",
     "a": [
      "his table was shaking",
      "the table was shaking"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report (100–150 words) about a small local event you invent. Give at least three sources and separate what is confirmed from what is only said.",
   "sub": "Use کے مطابق, کا کہنا ہے کہ and one of تصدیق / اعلان, with correct نے agreement, and end with what will happen next.",
   "use": [
    "کے مطابق",
    "حکام",
    "ترجمان"
   ],
   "model": [
    "مقامی پولیس کے مطابق کل رات شہر کے وسط میں ایک پرانی عمارت میں آگ لگ گئی۔ عینی شاہدین کا کہنا ہے کہ آگ باورچی خانے سے شروع ہوئی اور چند منٹ میں پوری عمارت میں پھیل گئی۔ تاہم پولیس نے ابھی تک اس بات کی تصدیق نہیں کی۔ حکام نے تصدیق کی ہے کہ عمارت میں کوئی موجود نہیں تھا۔ ہسپتال کے ترجمان نے بتایا کہ کوئی شخص زخمی نہیں ہوا۔ ایک دکاندار کا کہنا ہے کہ یہ عمارت کئی سال سے خالی تھی اور وہاں بجلی کا نظام بہت پرانا تھا۔ حکام نے اعلان کیا ہے کہ آگ کے سبب کی تحقیق کی جائے گی اور اس کی رپورٹ اگلے ہفتے پیش کی جائے گی۔ تب تک یہ سڑک بند رہے گی۔",
    "Every statement has a source, and the verbs rank them: witnesses and a shopkeeper say, the hospital informs, the authorities confirm and announce. The cause stays unconfirmed. The event is invented."
   ]
  }
 },
 {
  "level": "C1",
  "title": "پر مشتمل، کہلاتا ہے، سے مراد: defining and classifying",
  "goal": "Define terms and describe what things are made of, as in a textbook.",
  "can": [
   "Say what something consists of with پر مشتمل",
   "Give a term with کہلاتا ہے and کے نام سے جانا جاتا ہے",
   "Open a definition with سے مراد"
  ],
  "words": [
   [
    "پر مشتمل",
    "consisting of",
    "adj",
    "par mushtamil"
   ],
   [
    "کہلاتا ہے",
    "is called",
    "v",
    "kahlātā hai"
   ],
   [
    "سے مراد",
    "what is meant by",
    "phrase",
    "se murād"
   ],
   [
    "کے نام سے",
    "by the name of",
    "phrase",
    "ke nām se"
   ],
   [
    "ذرات",
    "particles",
    "n",
    "zarrāt"
   ],
   [
    "مادے",
    "matter (oblique and plural of مادہ)",
    "n",
    "mādde"
   ],
   [
    "اصطلاح",
    "term",
    "n",
    "istilāh"
   ],
   [
    "بنیادی",
    "basic, fundamental",
    "adj",
    "buniyādī"
   ],
   [
    "مرکب",
    "compound",
    "n",
    "murakkab"
   ],
   [
    "پرت",
    "layer, crust",
    "n",
    "parat"
   ],
   [
    "کائنات",
    "universe",
    "n",
    "kāināt"
   ],
   [
    "تنظیم",
    "organization",
    "n",
    "tanzīm"
   ],
   [
    "رکن",
    "member",
    "n",
    "rukn"
   ],
   [
    "تہذیب",
    "culture, civilization",
    "n",
    "tahzīb"
   ]
  ],
  "grammar": {
   "title": "Definitions: پر مشتمل، کہلاتا ہے، سے مراد",
   "summary": "کہلاتا ہے / کہلاتی ہے gives the name of something: چاند کی بیرونی سطح پرت کہلاتی ہے means “The outer layer of the Moon is called the crust”.",
   "body": [
    "**پر مشتمل ہونا** names the parts of a whole: “نیوکلئس دو ذرات - نیوٹران اور پروٹون پر مشتمل ہوتا ہے۔” (The nucleus consists of two particles, neutrons and protons.) The parts stand before **پر**.",
    "**کہلاتا ہے** (is called) agrees with the thing named: **سطح … کہلاتی ہے** (feminine), **ذرات … کہلاتے ہیں** (masculine plural). **کہا جاتا ہے** can do the same work, but the thing named then takes **کو** or the form **جسے**: **جسے ہانامی کہا جاتا ہے** (which is called hanami).",
    "For a title or a well-known name, use **کے نام سے جانا جاتا ہے** (is known by the name of): the fourth example ends **جسے آج یورپی یونین کے نام سے جانا جاتا ہے**.",
    "A dictionary-style definition can open with the term + **سے مراد**: **سفاری سے مراد … سفر ہے** (safari means a journey …). These sentences use **ہوتا ہے** for what is generally true and **ہے** for a plain fact."
   ],
   "ex": [
    [
     "نیوکلئس دو ذرات - نیوٹران اور پروٹون پر مشتمل ہوتا ہے۔",
     "nyūkliyas do zarrāt - nyūṭrān aur proṭon par mushtamil hotā hai. — The nucleus consists of two particles, neutrons and protons."
    ],
    [
     "چاند کی سطح چٹانوں اور گرد سے بنی ہے۔ چاند کی بیرونی سطح پرت کہلاتی ہے۔",
     "chā̃d kī satah chaṭānõ aur gard se banī hai. chā̃d kī berūnī satah parat kahlātī hai. — The surface of the Moon is made of rocks and dust. The outer layer of the Moon is called the crust."
    ],
    [
     "چیری بلاسم کو دیکھنا، جسے ہانامی کہا جاتا ہے، وہ آٹھویں صدی سے جاپانی تہذیب کا ایک حِصّہ رہا ہے۔",
     "chairī blāsam ko dekhnā, jise hānāmī kahā jātā hai, vo āṭhvī̃ sadī se jāpānī tahzīb kā ek hissa rahā hai. — Cherry blossom viewing, known as hanami, has been a part of Japanese culture since the 8th century."
    ],
    [
     "1957 میں لگزمبرگ اس تنظیم کا بانی رکن بنا جسے آج یورپی یونین کے نام سے جانا جاتا ہے۔",
     "1957 mẽ lagzambarg us tanzīm kā bānī rukn banā jise āj yūrapī yūniyan ke nām se jānā jātā hai. — In 1957 Luxembourg became a founding member of the organization which is today known as the European Union."
    ],
    [
     "عام اصطلاح میں سفاری سے مراد افریقہ کے حیرت ناک وحوش بالخصوص سبز میدانوں کے وحوش کو دیکھنے کے لئے خشکی کا سفر ہے۔",
     "ām istilāh mẽ safārī se murād afrīqa ke hairat nāk vuhūsh bilḳhusūs sabz maidānõ ke vuhūsh ko dekhne ke liye ḳhushkī kā safar hai. — In popular use, safari means overland travel to see the stunning wildlife of Africa, particularly on the savanna."
    ]
   ],
   "drills": [
    [
     "Say in Urdu with کہلاتی ہے: The outer surface of the Moon is called the crust.",
     [
      "چاند کی بیرونی سطح پرت کہلاتی ہے۔"
     ]
    ],
    [
     "Say in Urdu: The nucleus consists (generally) of two particles.",
     [
      "نیوکلئس دو ذرات پر مشتمل ہوتا ہے۔"
     ]
    ],
    [
     "Write in Urdu: which is called hanami (ہانامی)",
     [
      "جسے ہانامی کہا جاتا ہے"
     ]
    ],
    [
     "Say in Urdu with بنی ہے: The surface of the Moon is made of rocks and dust.",
     [
      "چاند کی سطح چٹانوں اور گرد سے بنی ہے۔"
     ]
    ],
    [
     "Complete with “known by the name of”: جسے آج یورپی یونین … جانا جاتا ہے۔ Write only the missing words.",
     [
      "کے نام سے"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "امتحان سے پہلے",
   "lines": [
    [
     "A",
     "چلو، امتحان کی تیاری کرتے ہیں۔ نیوکلئس کیا ہوتا ہے؟",
     "chalo, imtihān kī taiyārī karte ha͠i. nyūkliyas kyā hotā hai? — Come on, let’s prepare for the exam. What is a nucleus?"
    ],
    [
     "B",
     "نیوکلئس دو ذرات پر مشتمل ہوتا ہے، یعنی نیوٹران اور پروٹون۔",
     "nyūkliyas do zarrāt par mushtamil hotā hai, yānī nyūṭrān aur proṭon. — The nucleus consists of two particles, namely neutrons and protons."
    ],
    [
     "A",
     "درست۔ چاند کی بیرونی سطح کیا کہلاتی ہے؟",
     "durust. chā̃d kī berūnī satah kyā kahlātī hai? — Correct. What is the outer surface of the Moon called?"
    ],
    [
     "B",
     "وہ پرت کہلاتی ہے۔",
     "vo parat kahlātī hai. — It is called the crust."
    ],
    [
     "A",
     "اور پانی؟ کیا وہ مرکب ہے؟",
     "aur pānī? kyā vo murakkab hai? — And water? Is it a compound?"
    ],
    [
     "B",
     "جی ہاں، پانی ایک مرکب ہے۔",
     "jī hā̃, pānī ek murakkab hai. — Yes, water is a compound."
    ],
    [
     "A",
     "بہت اچھا! اب آخری سوال: ہانامی سے کیا مراد ہے؟",
     "bahut achchhā! ab āḳhirī savāl: hānāmī se kyā murād hai? — Very good! Now the last question: what is meant by hanami?"
    ],
    [
     "B",
     "چیری بلاسم کو دیکھنا۔ یہ جاپانی تہذیب کا حصہ ہے۔",
     "chairī blāsam ko dekhnā. yah jāpānī tahzīb kā hissa hai. — Looking at the cherry blossom. It is a part of Japanese culture."
    ]
   ],
   "qs": [
    {
     "q": "What does the nucleus consist of?",
     "a": [
      "neutrons and protons",
      "two particles",
      "protons and neutrons"
     ]
    },
    {
     "q": "What is the outer surface of the Moon called?",
     "a": [
      "the crust",
      "crust"
     ]
    },
    {
     "q": "What does hanami mean?",
     "a": [
      "looking at the cherry blossom",
      "cherry blossom viewing",
      "viewing cherry blossom"
     ]
    }
   ]
  },
  "text": {
   "title": "ہر چیز کس سے بنی ہے؟",
   "kind": "Article",
   "paras": [
    [
     "کائنات میں موجود ہر چیز مادے سے بنی ہے۔ تمام مادے چھوٹے چھوٹے ذرات پر مشتمل ہیں جو ایٹمز کہلاتے ہیں۔",
     "kāināt mẽ maujūd har chīz mādde se banī hai. tamām mādde chhoṭe chhoṭe zarrāt par mushtamil ha͠i jo aiṭamz kahlāte ha͠i. — Everything in the universe is made of matter. All matter is made of tiny particles called atoms."
    ],
    [
     "پانی ایک اور مثال ہے۔ مرکب پانی ہائیڈروجن کے دو اور آکسیجن کے ایک ایٹم سے مل کر بنتا ہے۔",
     "pānī ek aur misāl hai. murakkab pānī hāiḍrojan ke do aur āksījan ke ek aiṭam se mil kar bantā hai. — Water is another example. The compound water is made up of two hydrogen atoms and one oxygen atom."
    ],
    [
     "خلیہ تمام زندہ اجسام کی بنیادی یونٹ ہوتی ہے، اور تمام زندہ وجود ایک یا ایک سے زیادہ خلیات سے مل کر بنے ہوتے ہیں-",
     "ḳhaliya tamām zinda ajsām kī bunyādī yūniṭ hotī hai, aur tamām zinda vujūd ek yā ek se zyāda ḳhaliyāt se mil kar bane hote ha͠i. — The cell is the basic unit of all living things, and all organisms are composed of one or more cells."
    ]
   ],
   "qs": [
    {
     "q": "What are the tiny particles of matter called?",
     "a": [
      "atoms"
     ]
    },
    {
     "q": "How many hydrogen atoms are there in the compound water?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What is the basic unit of living things?",
     "a": [
      "the cell",
      "cell",
      "a cell"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "جس کا مطلب، جس میں، جن پر: relative clauses with postpositions",
  "goal": "Build precise definitions and descriptions with relative clauses inside longer sentences.",
  "can": [
   "Add a meaning with جس کا مطلب … ہوتا ہے",
   "Describe a type of thing with ایسا … جس میں",
   "Choose جس or جن before میں، پر، سے and کا"
  ],
  "words": [
   [
    "لفظ",
    "word",
    "n",
    "lafz"
   ],
   [
    "مطلب",
    "meaning",
    "n",
    "matlab"
   ],
   [
    "کھیل",
    "game, sport",
    "n",
    "khel"
   ],
   [
    "کھلاڑی",
    "player",
    "n",
    "khilāṛī"
   ],
   [
    "گیند",
    "ball",
    "n",
    "gend"
   ],
   [
    "واحد",
    "only, sole",
    "adj",
    "vāhid"
   ],
   [
    "خطرہ",
    "danger",
    "n",
    "xatra"
   ],
   [
    "حقیقی",
    "real",
    "adj",
    "haqīqī"
   ],
   [
    "غور کرنا",
    "to consider (with پر)",
    "v",
    "ġhaur karnā"
   ],
   [
    "سرگرمی",
    "activity",
    "n",
    "sargarmī"
   ],
   [
    "قدرتی",
    "natural",
    "adj",
    "qudratī"
   ],
   [
    "ماحول",
    "environment",
    "n",
    "māhaul"
   ],
   [
    "بھروسہ",
    "trust",
    "n",
    "bharosa"
   ],
   [
    "پیدل",
    "on foot",
    "adv",
    "paidal"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with a postposition: جس میں، جس کا، جن پر",
   "summary": "جو becomes جس (singular) or جن (plural) before a postposition: ایسا کھیل جس میں … means “a game in which …”.",
   "body": [
    "You know **جو … وہ** and **جس نے**. Before any postposition **جو** becomes **جس**, or **جن** in the plural: “یہ وہ کیمرہ ہے جس سے ٹام نے تصویریں کھینچی ہیں۔” (This is the camera Tom took the pictures with.) English can leave the preposition to the end; Urdu keeps it right after **جس**.",
    "**ایسا … جس** describes a kind of thing, not one known thing: “گولف ایسا کھیل ہے جس میں …” (Golf is a game in which …). **وہ واحد … جس** points to the only one: **وہ واحد حقیقی خطرہ ہے جس کا سامنا** … (the only real danger which …).",
    "**جس کا** means “whose” or “of which”, and agrees with what follows it: **جس کا مطلب** (the meaning of which, masculine). In the first example it adds the meaning of a Latin word.",
    "In the plural use **جن**: **کئی چیزیں ہیں جن پر آپکو غور کرنا پڑتا ہے** (there are many things which you have to consider). The postposition is the one the verb needs: **غور کرنا** takes **پر**."
   ],
   "ex": [
    [
     "سیل کو لاطینی لفظ سیلیا سے لیا گیا ہے، جس کا مطلب چھوٹا کمرہ ہوتا ہے-",
     "sail ko lātīnī lafz seliyā se liyā gayā hai, jis kā matlab chhoṭā kamra hotā hai. — Cell comes from the Latin word cella, which means small room."
    ],
    [
     "گولف ایسا کھیل ہے جس میں کھلاڑی گیند کو سوراخوں کے اندر ڈالنے کیلئے ڈنڈوں کا استعمال کرتا ہے-",
     "golf aisā khel hai jis mẽ khilāṛī gẽd ko sūrāḳhõ ke andar ḍālne ke liye ḍanḍõ kā istemāl kartā hai. — Golf is a game in which a player uses clubs to put a ball into holes."
    ],
    [
     "ٹھنڈا موسم شاید وہ واحد حقیقی خطرہ ہے جس کا سامنا غیرتیّار فرد کو کرنا پڑے گا۔",
     "ṭhanḍā mausam shāyad vo vāhid haqīqī ḳhatra hai jis kā sāmnā ġhair-taiyār fard ko karnā paṛe gā. — Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "جب آپ کہیں سفر کرتے ہیں تو اس سے قبل اور بعد میں ایسی کئی چیزیں ہیں جن پر آپکو غور کرنا پڑتا ہے-",
     "jab āp kahī̃ safar karte ha͠i to us se qabl aur bād mẽ aisī kaī chīzẽ ha͠i jin par āp ko ġhaur karnā paṛtā hai. — When you travel somewhere, there are many things, before and after, which you have to take into consideration."
    ],
    [
     "یہ وہ کیمرہ ہے جس سے ٹام نے تصویریں کھینچی ہیں۔",
     "yah vo kaimra hai jis se ṭām ne tasvīrẽ khī̃chī ha͠i. — This is the camera that Tom took the pictures with."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: This is the camera that Tom took the pictures with (کھینچی ہیں).",
     [
      "یہ وہ کیمرہ ہے جس سے ٹام نے تصویریں کھینچی ہیں۔"
     ]
    ],
    [
     "Say in Urdu (بندہ, آپ … سکتے ہیں): This is the man you can trust.",
     [
      "یہ وہ بندہ ہے جس پر آپ بھروسہ کر سکتے ہیں۔",
      "یہ وہ بندہ ہے جس پہ آپ بھروسہ کر سکتے ہیں۔"
     ]
    ],
    [
     "Write in Urdu with ہوتا ہے: which means small room",
     [
      "جس کا مطلب چھوٹا کمرہ ہوتا ہے"
     ]
    ],
    [
     "Choose جس or جن: کئی چیزیں ہیں … پر غور کرنا پڑتا ہے۔",
     [
      "جن"
     ]
    ],
    [
     "Choose جس or جن: ایسا کھیل … میں گیند استعمال ہوتی ہے۔",
     [
      "جس"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "میں کیا سوچ رہی ہوں؟",
   "lines": [
    [
     "A",
     "میں ایک ایسے کھیل کا سوچ رہی ہوں جس میں گیند استعمال ہوتی ہے۔",
     "ma͠i ek aise khel kā soch rahī hū̃ jis mẽ gẽd istemāl hotī hai. — I’m thinking of a game in which a ball is used."
    ],
    [
     "B",
     "کیا یہ ایسا کھیل ہے جس میں گیارہ کھلاڑی ہوتے ہیں؟",
     "kyā yah aisā khel hai jis mẽ gyāra khilāṛī hote ha͠i? — Is it a game in which there are eleven players?"
    ],
    [
     "A",
     "نہیں، یہ ایسا کھیل ہے جس میں کھلاڑی گیند کو سوراخوں میں ڈالتے ہیں۔",
     "nahī̃, yah aisā khel hai jis mẽ khilāṛī gẽd ko sūrāḳhõ mẽ ḍālte ha͠i. — No, it is a game in which the players put the ball into holes."
    ],
    [
     "B",
     "گولف! اب میں ایک لاطینی لفظ کا سوچ رہا ہوں جس کا مطلب چھوٹا کمرہ ہوتا ہے۔",
     "golf! ab ma͠i ek lātīnī lafz kā soch rahā hū̃ jis kā matlab chhoṭā kamra hotā hai. — Golf! Now I’m thinking of a Latin word which means small room."
    ],
    [
     "A",
     "سیلیا! اس سے سیل کا لفظ لیا گیا ہے۔",
     "seliyā! is se sail kā lafz liyā gayā hai. — Cella! The word cell is taken from it."
    ],
    [
     "B",
     "بالکل! اور وہ کون سی سرگرمی ہے جس میں لوگ قدرتی ماحول میں پیدل چلتے ہیں؟",
     "bilkul! aur vo kaun sī sargarmī hai jis mẽ log qudratī māhaul mẽ paidal chalte ha͠i? — Exactly! And which activity is it in which people walk in a natural environment?"
    ],
    [
     "A",
     "ہائکنگ! یہ بہت آسان تھا۔",
     "hāiking! yah bahut āsān thā. — Hiking! That was very easy."
    ]
   ],
   "qs": [
    {
     "q": "Which game was A thinking of?",
     "a": [
      "golf"
     ]
    },
    {
     "q": "What does the Latin word mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "What is the last activity?",
     "a": [
      "hiking",
      "walking in nature"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "پر قابو پانا، کا سامنا کرنا: formal collocations",
  "goal": "Use the fixed noun + verb combinations of formal Urdu with the right postposition.",
  "can": [
   "Say you faced or overcame difficulties: کا سامنا کرنا پڑا، پر قابو پا لیا",
   "Agree and choose formally: سے اتفاق کرنا، کا انتخاب کرنا",
   "Pick the postposition each expression needs"
  ],
  "words": [
   [
    "کا سامنا کرنا",
    "to face, to encounter",
    "v",
    "kā sāmnā karnā"
   ],
   [
    "پر قابو پانا",
    "to overcome, to bring under control",
    "v",
    "par qābū pānā"
   ],
   [
    "سے اتفاق کرنا",
    "to agree with",
    "v",
    "se ittifāq karnā"
   ],
   [
    "کا آغاز کرنا",
    "to begin, to launch",
    "v",
    "kā āġhāz karnā"
   ],
   [
    "کا مظاہرہ کرنا",
    "to display, to demonstrate",
    "v",
    "kā muzāhira karnā"
   ],
   [
    "کا انتخاب کرنا",
    "to choose, to select",
    "v",
    "kā intiḳhāb karnā"
   ],
   [
    "حاصل کرنا",
    "to obtain, to gain",
    "v",
    "hāsil karnā"
   ],
   [
    "مشکلات",
    "difficulties",
    "n",
    "mushkilāt"
   ],
   [
    "عملے",
    "staff, crew (oblique of عملہ)",
    "n",
    "amle"
   ],
   [
    "کارکردگی",
    "performance",
    "n",
    "kārkardagi"
   ],
   [
    "شہریت",
    "citizenship",
    "n",
    "shahriyat"
   ],
   [
    "گفتگو",
    "conversation",
    "n",
    "guftugū"
   ],
   [
    "منصوبہ",
    "plan, project",
    "n",
    "mansūbah"
   ],
   [
    "آخرکار",
    "finally, in the end",
    "adv",
    "āḳhirkār"
   ]
  ],
  "grammar": {
   "title": "Noun + verb expressions and their postpositions",
   "summary": "Each expression fixes its postposition: آگ پر قابو پا لیا means “brought the fire under control”.",
   "body": [
    "Formal Urdu often prefers a noun with **کرنا** or another light verb to a simple verb. The noun decides the postposition, so learn the expression whole: **کا آغاز کرنا**, **سے اتفاق کرنا**, **پر قابو پانا**.",
    "With **کا / کی**, the thing affected belongs to the noun: “انہوں نے گفتگو کا آغاز کیا۔” is literally “they made a beginning of the conversation”. In the same way: **کارکردگی کا مظاہرہ کرتی ہوں** (I give a good performance).",
    "**کا سامنا کرنا** very often comes with **پڑنا**, because difficulties are not chosen. The person then takes **کو**, not **نے**: “اپنے دورے کے دوران ایواساکی کو کئی دفعہ مشکلات کا سامنا کرنا پڑا۔” (During his trip, Iwasaki ran into difficulties many times.)",
    "With **سے** and **پر** the noun stays apart: “میں اس کے خیال سے اتفاق کرتا ہوں۔” (I agree with his idea); **آگ پر قابو پا لیا**. A few take a direct object and no postposition: “انہوں نے جاپانی شہریت حاصل کرلی۔” (They became citizens of Japan.)"
   ],
   "ex": [
    [
     "اپنے دورے کے دوران ایواساکی کو کئی دفعہ مشکلات کا سامنا کرنا پڑا۔",
     "apne daure ke daurān ivāsākī ko kaī dafa mushkilāt kā sāmnā karnā paṛā. — During his trip, Iwasaki ran into difficulties on many occasions."
    ],
    [
     "آگ سے بچاؤ کے عملے نے آخرکار رات 11:35 پر آگ پر قابو پا لیا۔",
     "āg se bachāo ke amle ne āḳhirkār rāt 11:35 par āg par qābū pā liyā. — The fire crew finally brought the fire under control at 11:35 pm."
    ],
    [
     "میں اس کے خیال سے اتفاق کرتا ہوں۔",
     "ma͠i us ke ḳhayāl se ittifāq kartā hū̃. — I agree with his idea."
    ],
    [
     "انہوں نے گفتگو کا آغاز کیا۔",
     "unhõ ne guftagū kā āġhāz kiyā. — They entered into a discussion."
    ],
    [
     "انہوں نے جاپانی شہریت حاصل کرلی۔",
     "unhõ ne jāpānī shahriyat hāsil kar lī. — They became citizens of Japan."
    ],
    [
     "کلاس میں میں ہر طرح سے اچھی کارکردگی کا مظاہرہ کرتی ہوں۔",
     "klās mẽ ma͠i har tarah se achchhī kārkardagī kā muzāhira kartī hū̃. — In class I do my best in every way."
    ]
   ],
   "drills": [
    [
     "Say in Urdu (a man speaking): I agree with his idea (خیال).",
     [
      "میں اس کے خیال سے اتفاق کرتا ہوں۔"
     ]
    ],
    [
     "Say in Urdu with آغاز: They began the conversation (گفتگو).",
     [
      "انہوں نے گفتگو کا آغاز کیا۔"
     ]
    ],
    [
     "Say in Urdu with حاصل: They obtained Japanese citizenship.",
     [
      "انہوں نے جاپانی شہریت حاصل کرلی۔",
      "انہوں نے جاپانی شہریت حاصل کر لی۔"
     ]
    ],
    [
     "Say in Urdu with پڑا: We had to face difficulties.",
     [
      "ہمیں مشکلات کا سامنا کرنا پڑا۔",
      "ہم کو مشکلات کا سامنا کرنا پڑا۔"
     ]
    ],
    [
     "Fill in the postposition: عملے نے آگ … قابو پا لیا۔",
     [
      "پر"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "نیا منصوبہ",
   "lines": [
    [
     "A",
     "ہمیں اس سال کئی مشکلات کا سامنا کرنا پڑا۔",
     "hamẽ is sāl kaī mushkilāt kā sāmnā karnā paṛā. — We had to face many difficulties this year."
    ],
    [
     "B",
     "جی ہاں، لیکن آخرکار ہم نے ان پر قابو پا لیا۔",
     "jī hā̃, lekin āḳhirkār ham ne un par qābū pā liyā. — Yes, but in the end we overcame them."
    ],
    [
     "A",
     "اب ہمیں نئے منصوبے پر غور کرنا چاہیے۔",
     "ab hamẽ nae mansūbe par ġhaur karnā chāhiye. — Now we should consider the new project."
    ],
    [
     "B",
     "میں آپ کے خیال سے اتفاق کرتا ہوں۔ ہم کام کا آغاز کب کریں گے؟",
     "ma͠i āp ke ḳhayāl se ittifāq kartā hū̃. ham kām kā āġhāz kab karẽ ge? — I agree with your idea. When shall we start work?"
    ],
    [
     "A",
     "پہلے ہمیں ایک ماہر کا انتخاب کرنا ہو گا۔",
     "pahle hamẽ ek māhir kā intiḳhāb karnā ho gā. — First we will have to choose an expert."
    ],
    [
     "B",
     "مریم صاحبہ نے ہمیشہ اچھی کارکردگی کا مظاہرہ کیا ہے۔",
     "maryam sāhiba ne hamesha achchhī kārkardagī kā muzāhira kiyā hai. — Ms Maryam has always performed well."
    ],
    [
     "A",
     "یہ درست ہے۔ میں کل ان سے بات کروں گی۔",
     "yah durust hai. ma͠i kal un se bāt karū̃ gī. — That is right. I’ll talk to her tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did they face this year?",
     "a": [
      "many difficulties",
      "difficulties"
     ]
    },
    {
     "q": "What must they do before starting?",
     "a": [
      "choose an expert",
      "select an expert"
     ]
    },
    {
     "q": "Who will A talk to tomorrow?",
     "a": [
      "Maryam",
      "Ms Maryam"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "یعنی، مثال کے طور پر، جس طرح … اسی طرح: illustrating a point",
  "goal": "Make an explanation clear with examples, rephrasing and parallels.",
  "can": [
   "Give an example with مثال کے طور پر",
   "Rephrase or specify with یعنی",
   "Draw a parallel with جس طرح … اسی طرح and exclude with نہ … نہ ہی"
  ],
  "words": [
   [
    "مثال کے طور پر",
    "for example",
    "phrase",
    "misāl ke taur par"
   ],
   [
    "یعنی",
    "that is, namely",
    "conj",
    "yā'nī"
   ],
   [
    "جس طرح",
    "in the way that, just as",
    "conj",
    "jis tarah"
   ],
   [
    "اسی طرح",
    "in the same way",
    "adv",
    "isī tarah"
   ],
   [
    "نہ ہی",
    "nor",
    "conj",
    "na hī"
   ],
   [
    "شاذ و نادر ہی",
    "rarely",
    "adv",
    "shāz o nādir hī"
   ],
   [
    "تلفظ",
    "pronunciation",
    "n",
    "talaffuz"
   ],
   [
    "نسبتاً",
    "relatively",
    "adv",
    "nisbatan"
   ],
   [
    "الفاظ",
    "words",
    "n",
    "alfāz"
   ],
   [
    "دماغ",
    "brain",
    "n",
    "dimāġ"
   ],
   [
    "ذہنیت",
    "mindset",
    "n",
    "zehniyat"
   ],
   [
    "عنصر",
    "element, factor",
    "n",
    "'unsur"
   ],
   [
    "تحفہ",
    "gift",
    "n",
    "tuhfa"
   ],
   [
    "انڈہ",
    "egg",
    "n",
    "anḍa"
   ],
   [
    "سیکھنا",
    "to learn",
    "v",
    "sīkhnā"
   ]
  ],
  "grammar": {
   "title": "Examples and parallels: یعنی، مثال کے طور پر، جس طرح … اسی طرح",
   "summary": "جس طرح … اسی طرح sets two things side by side: اسی طرح بولے جاتے ہیں جس طرح لکھے جاتے ہیں means “are spoken just as they are written”.",
   "body": [
    "**مثال کے طور پر** introduces an example and can stand first or inside brackets: in the second example, jellyfish are named to prove that **تمام جانوروں** (all animals) do not have brains.",
    "**یعنی** restates or narrows what was just said. In the third example the “two answers” are spelled out: **یعنی صحیح یا غلط** (namely right or wrong). What follows **یعنی** has the same role in the sentence as what came before it.",
    "**جس طرح** and **اسی طرح** form a pair, in either order. The Italian example has **بالکل اسی طرح بولے جاتے ہیں جس طرح لکھے جاتے ہیں** (are pronounced exactly as they are written).",
    "To exclude several things, repeat **نہ** and close with **نہ ہی**: “اب میرے پاس نہ انڈہ ہے، نہ کیک اور نہ ہی کوئی تحفہ۔” (Now I have no egg, no cake, and no gift either.) There is no **نہیں** in such a list. **شاذ و نادر ہی** (rarely) also stands without **نہیں**."
   ],
   "ex": [
    [
     "اٹالین زبان کا تلفظ نسبتا آسان ہوتا ہے کیونکہ زیادہ تر الفاظ بالکل اسی طرح بولے جاتے ہیں جس طرح لکھے جاتے ہیں۔",
     "iṭāliyan zabān kā talaffuz nisbatan āsān hotā hai kyõke zyāda tar alfāz bilkul isī tarah bole jāte ha͠i jis tarah likhe jāte ha͠i. — Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written."
    ],
    [
     "صرف جانوروں کے پاس دماغ ہے (گرچہ تمام جانوروں کے پاس نہیں ہے؛ مثال کے طور پر جیلی مچھلی کے پاس دماغ نہیں ہے)۔",
     "sirf jānvarõ ke pās dimāġh hai (garche tamām jānvarõ ke pās nahī̃ hai; misāl ke taur par jailī machhlī ke pās dimāġh nahī̃ hai). — Only animals have brains (though not even all animals do; jellyfish, for example, do not have brains)."
    ],
    [
     "اس ذہنیت کا سب سے اہم عنصر یہ ہے کہ ان میں سے صرف ایک درست جواب ہے۔ تم صرف دو جوابات سوچتے ہو، یعنی صحیح یا غلط۔",
     "is zehniyat kā sab se aham unsur yah hai ke in mẽ se sirf ek durust javāb hai. tum sirf do javābāt sochte ho, yānī sahīh yā ġhalat. — The most important factor of this mindset is that there is only one correct answer. You only think of two answers, namely right or wrong."
    ],
    [
     "اب میرے پاس نہ انڈہ ہے، نہ کیک اور نہ ہی کوئی تحفہ۔",
     "ab mere pās na anḍa hai, na kek aur na hī koī tohfa. — Now I have no egg, no cake, and no gift either."
    ],
    [
     "شارک موجود ہیں، تاہم وہ شاذ و نادر ہی انسانوں پر حملہ کرتی ہیں۔ زیادہ تر شارک انسانوں سے خوفزدہ ہیں اور دور تیرتی ہیں۔",
     "shārk maujūd ha͠i, tāham vo shāz o nādir hī insānõ par hamla kartī ha͠i. zyāda tar shārk insānõ se ḳhaufzada ha͠i aur dūr tairtī ha͠i. — Sharks do exist; however, they rarely attack humans. Most sharks are scared of humans and swim away."
    ]
   ],
   "drills": [
    [
     "Say in Urdu with نہ … نہ … نہ ہی: Now I have no egg, no cake, nor any gift.",
     [
      "اب میرے پاس نہ انڈہ ہے، نہ کیک اور نہ ہی کوئی تحفہ۔"
     ]
    ],
    [
     "Write in Urdu: namely right or wrong",
     [
      "یعنی صحیح یا غلط"
     ]
    ],
    [
     "Say in Urdu: For example, jellyfish (جیلی مچھلی) does not have a brain.",
     [
      "مثال کے طور پر جیلی مچھلی کے پاس دماغ نہیں ہے۔"
     ]
    ],
    [
     "Say in Urdu with شاذ و نادر ہی: They (the sharks) rarely attack humans (انسانوں).",
     [
      "وہ شاذ و نادر ہی انسانوں پر حملہ کرتی ہیں۔"
     ]
    ],
    [
     "Complete the pair: الفاظ اسی طرح بولے جاتے ہیں … لکھے جاتے ہیں۔ Write only the two missing words.",
     [
      "جس طرح"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "کون سی زبان آسان ہے؟",
   "lines": [
    [
     "A",
     "کیا اٹالین زبان کا تلفظ مشکل ہے؟",
     "kyā iṭāliyan zabān kā talaffuz mushkil hai? — Is the pronunciation of Italian difficult?"
    ],
    [
     "B",
     "نہیں، نسبتاً آسان ہے۔ الفاظ اسی طرح بولے جاتے ہیں جس طرح لکھے جاتے ہیں۔",
     "nahī̃, nisbatan āsān hai. alfāz isī tarah bole jāte ha͠i jis tarah likhe jāte ha͠i. — No, it is relatively easy. Words are spoken the way they are written."
    ],
    [
     "A",
     "اور انگریزی میں؟",
     "aur angrezī mẽ? — And in English?"
    ],
    [
     "B",
     "انگریزی میں ایسا نہیں ہے، یعنی لکھنا اور بولنا مختلف ہے۔",
     "angrezī mẽ aisā nahī̃ hai, yānī likhnā aur bolnā muḳhtalif hai. — It is not like that in English; that is, writing and speaking are different."
    ],
    [
     "A",
     "تو نئے الفاظ سیکھنے کا اچھا طریقہ کیا ہے؟",
     "to nae alfāz sīkhne kā achchhā tarīqa kyā hai? — So what is a good way to learn new words?"
    ],
    [
     "B",
     "مثال کے طور پر، ہر روز ایک چھوٹی کہانی سنو۔",
     "misāl ke taur par, har roz ek chhoṭī kahānī suno. — For example, listen to a short story every day."
    ],
    [
     "A",
     "لیکن میرے پاس نہ وقت ہے اور نہ ہی کتابیں۔",
     "lekin mere pās na vaqt hai aur na hī kitābẽ. — But I have neither time nor books."
    ],
    [
     "B",
     "دس منٹ کافی ہیں!",
     "das minaṭ kāfī ha͠i! — Ten minutes are enough!"
    ]
   ],
   "qs": [
    {
     "q": "Why is Italian pronunciation relatively easy?",
     "a": [
      "words are spoken the way they are written",
      "it is pronounced as written"
     ]
    },
    {
     "q": "What does B suggest?",
     "a": [
      "listen to a short story every day",
      "listening to a short story every day"
     ]
    },
    {
     "q": "How much time is enough?",
     "a": [
      "ten minutes",
      "10 minutes"
     ]
    }
   ]
  },
  "text": {
   "title": "نئی زبان سیکھنا",
   "kind": "Opinion",
   "paras": [
    [
     "ہر زبان کا تلفظ ایک جیسا نہیں ہوتا۔ مثال کے طور پر، اٹالین زبان کا تلفظ نسبتاً آسان ہوتا ہے کیونکہ زیادہ تر الفاظ اسی طرح بولے جاتے ہیں جس طرح لکھے جاتے ہیں۔",
     "har zabān kā talaffuz ek jaisā nahī̃ hotā. misāl ke taur par, iṭāliyan zabān kā talaffuz nisbatan āsān hotā hai kyõke zyāda tar alfāz isī tarah bole jāte ha͠i jis tarah likhe jāte ha͠i. — The pronunciation of every language is not the same. For example, the pronunciation of Italian is relatively easy because most words are spoken the way they are written."
    ],
    [
     "میری رائے میں سننا سب سے اہم عنصر ہے، یعنی پہلے سنو اور پھر بولو۔ جو لوگ صرف کتاب پڑھتے ہیں وہ شاذ و نادر ہی اچھا بول سکتے ہیں۔",
     "merī rāe mẽ sunnā sab se aham unsur hai, yānī pahle suno aur phir bolo. jo log sirf kitāb paṛhte ha͠i vo shāz o nādir hī achchhā bol sakte ha͠i. — In my opinion, listening is the most important factor; that is, first listen and then speak. People who only read a book can rarely speak well."
    ],
    [
     "جس طرح بچے ہر روز کچھ نیا سیکھتے ہیں، اسی طرح ہم بھی نئی زبان سیکھ سکتے ہیں۔ اس کے لیے نہ جلدی کی ضرورت ہے اور نہ ہی ڈر کی۔",
     "jis tarah bachche har roz kuchh nayā sīkhte ha͠i, isī tarah ham bhī naī zabān sīkh sakte ha͠i. is ke liye na jaldī kī zarūrat hai aur na hī ḍar kī. — Just as children learn something new every day, we too can learn a new language. For this there is need neither of hurry nor of fear."
    ]
   ],
   "qs": [
    {
     "q": "What is the most important factor, in the writer’s opinion?",
     "a": [
      "listening"
     ]
    },
    {
     "q": "Who can rarely speak well, according to the writer?",
     "a": [
      "people who only read a book",
      "people who only read books",
      "people who only read"
     ]
    },
    {
     "q": "Who are language learners compared with?",
     "a": [
      "children"
     ]
    }
   ]
  }
 }
]);
