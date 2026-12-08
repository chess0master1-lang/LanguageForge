import { advBlock } from './_adv.js';

// Azerbaijani B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AZ_4 = advBlock('az', 40, [
 {
  "level": "A1",
  "title": "Colours and sizes: qırmızı ev, mavi maşın",
  "goal": "You can describe things around you by colour and size.",
  "can": [
   "Say qırmızı ev and Ev böyükdür",
   "Choose -dır, -dir, -dur or -dür after an adjective",
   "Say what colour something is not with deyil"
  ],
  "words": [
   [
    "qırmızı",
    "red",
    "adj"
   ],
   [
    "mavi",
    "blue",
    "adj"
   ],
   [
    "yaşıl",
    "green",
    "adj"
   ],
   [
    "sarı",
    "yellow",
    "adj"
   ],
   [
    "ağ",
    "white",
    "adj"
   ],
   [
    "qara",
    "black",
    "adj"
   ],
   [
    "böyük",
    "big",
    "adj"
   ],
   [
    "kiçik",
    "small",
    "adj"
   ],
   [
    "təzə",
    "fresh, new",
    "adj"
   ],
   [
    "maşın",
    "car",
    "n"
   ],
   [
    "alma",
    "apple",
    "n"
   ],
   [
    "gül",
    "flower",
    "n"
   ],
   [
    "it",
    "dog",
    "n"
   ],
   [
    "səma",
    "sky",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjectives: before the noun and with -dır",
   "summary": "An adjective stands before its noun and never changes: Qara it qaçdı (The black dog ran).",
   "body": [
    "Put the adjective before the noun: **qara it** (black dog), **yaşıl çay** (green tea). It does not change when the noun is plural or has an ending: **Onun qırmızı gülləri var** (She has red flowers).",
    "To say that something is red or big, put the noun first and add “is” to the adjective: **Səma mavidir** (The sky is blue), **İt qaradır** (The dog is black).",
    "The ending follows the last vowel of the adjective. After a, ı it is **-dır**: **qaradır**, **yaşıldır**. After e, ə, i it is **-dir**: **mavidir**, **təzədir**. After o, u it is **-dur**: **uzundur** (is long). After ö, ü it is **-dür**: **Ev böyükdür** (The house is big).",
    "For “is not”, use the separate word **deyil** and no ending on the adjective: **Bu şam ağ deyil** (This candle is not white)."
   ],
   "ex": [
    [
     "Qara it qaçdı.",
     "The black dog ran."
    ],
    [
     "Səma mavidir.",
     "The sky is blue."
    ],
    [
     "Mənim maşınım qırmızıdır.",
     "My car is red."
    ],
    [
     "Ev böyükdür.",
     "The house is big."
    ],
    [
     "Onun qırmızı gülləri var.",
     "She has red flowers."
    ],
    [
     "Bu şam ağ deyil.",
     "This candle is not white."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: The sky is blue.",
     [
      "Səma mavidir."
     ]
    ],
    [
     "Say in Azerbaijani: The house is big.",
     [
      "Ev böyükdür."
     ]
    ],
    [
     "Say in Azerbaijani: The dog is black.",
     [
      "İt qaradır."
     ]
    ],
    [
     "Say in Azerbaijani: This dog is white.",
     [
      "Bu it ağdır."
     ]
    ],
    [
     "Say in Azerbaijani: The bread is not fresh. (bread = çörək)",
     [
      "Çörək təzə deyil."
     ]
    ],
    [
     "Say in Azerbaijani: My car is red.",
     [
      "Mənim maşınım qırmızıdır.",
      "Maşınım qırmızıdır."
     ]
    ]
   ],
   "mistake": [
    "Səma mavidır.",
    "Səma mavidir.",
    "The last vowel of mavi is i, so the ending is -dir."
   ]
  },
  "dialogue": {
   "title": "A red car",
   "lines": [
    [
     "A",
     "Bu maşın qaradır.",
     "This car is black."
    ],
    [
     "B",
     "Mənim maşınım qırmızıdır.",
     "My car is red."
    ],
    [
     "A",
     "Maşının böyükdür?",
     "Is your car big?"
    ],
    [
     "B",
     "Xeyr, kiçikdir.",
     "No, it is small."
    ],
    [
     "A",
     "Bu it ağdır.",
     "This dog is white."
    ],
    [
     "B",
     "Bəli. Mənim itim qaradır.",
     "Yes. My dog is black."
    ]
   ],
   "qs": [
    {
     "q": "What colour is B’s car?",
     "a": [
      "Red",
      "It is red"
     ]
    },
    {
     "q": "Is B’s car big?",
     "a": [
      "No",
      "No, it is small"
     ]
    }
   ]
  },
  "text": {
   "title": "Qırmızı ev",
   "kind": "Story",
   "paras": [
    [
     "Qırmızı evim var. Ev böyükdür. Otaq kiçikdir.",
     "I have a red house. The house is big. The room is small."
    ],
    [
     "Səma mavidir. Ağac yaşıldır. Gül sarıdır.",
     "The sky is blue. The tree is green. The flower is yellow."
    ],
    [
     "Mənim bir itim var. İt qaradır. İtim çox təmizdir.",
     "I have a dog. The dog is black. My dog is very clean."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the house?",
     "a": [
      "Red"
     ]
    },
    {
     "q": "Is the room big or small?",
     "a": [
      "Small"
     ]
    },
    {
     "q": "What colour is the flower?",
     "a": [
      "Yellow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and the things around it. Write 5–6 short sentences with colours and sizes.",
   "sub": "Two colours, one size, one sentence with var and one with deyil.",
   "use": [
    "böyük",
    "qara",
    "gül"
   ],
   "model": [
    "Mənim evim böyük deyil. Otaq kiçikdir. Mənim qara itim var. İtim çox təmizdir. Mənim maşınım mavidir. Ağac yaşıldır və gül sarıdır.",
    "Short sentences, the right -dır ending each time, and deyil used once without an ending on the adjective."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Stolun üstündə: where things are",
  "goal": "You can say exactly where something is: on, under, next to, in front of, inside, between.",
  "can": [
   "Say stolun üstündə and ağacın altında",
   "Add -dır to say where something is: ağacın altındadır",
   "Add -kı / -ki to say which one: ağacın altındakı velosiped"
  ],
  "words": [
   [
    "üstündə",
    "on, on top of",
    "postp"
   ],
   [
    "altında",
    "under",
    "postp"
   ],
   [
    "yanında",
    "next to, beside",
    "postp"
   ],
   [
    "qabağında",
    "in front of",
    "postp"
   ],
   [
    "içində",
    "inside",
    "postp"
   ],
   [
    "arasında",
    "between, among",
    "postp"
   ],
   [
    "stol",
    "table",
    "n"
   ],
   [
    "divan",
    "sofa",
    "n"
   ],
   [
    "ağac",
    "tree",
    "n"
   ],
   [
    "pişik",
    "cat",
    "n"
   ],
   [
    "portağal",
    "orange (fruit)",
    "n"
   ],
   [
    "kitabxana",
    "library",
    "n"
   ],
   [
    "şəkil",
    "picture",
    "n"
   ],
   [
    "süd",
    "milk",
    "n"
   ]
  ],
  "grammar": {
   "title": "Place words: stolun üstündə, ağacın altında",
   "summary": "The thing takes the “of” ending and the place word follows it: Stulun üstündə pişik var (There is a cat on the chair).",
   "body": [
    "Azerbaijani says “at the table’s top” for “on the table”. The thing takes the genitive ending **-ın / -in / -un / -ün**, and the place word comes after it: **stolun üstündə** (on the table), **divanın altında** (under the sofa).",
    "After a vowel the genitive has an extra n: kitabxana becomes **kitabxananın**. **Gəl kitabxananın qabağında görüşək** (Let’s meet in front of the library).",
    "It works the same way with people: **Mən onun yanında oturdum** (I sat down next to him).",
    "When two things are joined by və before **arasında**, they need no genitive: **İraq və İran arasındakı fərq** (the difference between Iraq and Iran).",
    "Add **-kı / -ki** to the place word to say which one you mean: **Ağacın altındakı velosiped mənimdir** (The bicycle under the tree is mine). Add **-dır / -dir** to say simply where something is: **Kreslolar ağacın altındadır** (The armchairs are under the tree)."
   ],
   "ex": [
    [
     "Stulun üstündə pişik var.",
     "There is a cat on the chair."
    ],
    [
     "Kreslolar ağacın altındadır.",
     "The armchairs are under the tree."
    ],
    [
     "Mən onun yanında oturdum.",
     "I sat down next to him."
    ],
    [
     "Gəl kitabxananın qabağında görüşək.",
     "Let’s meet in front of the library."
    ],
    [
     "Şəkil bu kitabın içindədir.",
     "The picture is in this book."
    ],
    [
     "Ağacın altındakı velosiped mənimdir.",
     "The bicycle under the tree is mine."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: The cat sat on the table. (table = stol)",
     [
      "Pişik stolun üstündə oturdu."
     ]
    ],
    [
     "Say in Azerbaijani: The picture is inside this book.",
     [
      "Şəkil bu kitabın içindədir."
     ]
    ],
    [
     "Say in Azerbaijani: There is a cat on the chair.",
     [
      "Stulun üstündə pişik var."
     ]
    ],
    [
     "Say in Azerbaijani: I sat down next to him.",
     [
      "Mən onun yanında oturdum.",
      "Onun yanında oturdum."
     ]
    ],
    [
     "Say in Azerbaijani to a friend: Let’s meet in front of the library. (begin with Gəl)",
     [
      "Gəl kitabxananın qabağında görüşək."
     ]
    ]
   ],
   "mistake": [
    "Şəkil bu kitab içindədir.",
    "Şəkil bu kitabın içindədir.",
    "One particular book takes the genitive before the place word: kitabın."
   ]
  },
  "dialogue": {
   "title": "Where is the cat?",
   "lines": [
    [
     "A",
     "Pişik hardadır?",
     "Where is the cat?"
    ],
    [
     "B",
     "Pişik divanın altındadır.",
     "The cat is under the sofa."
    ],
    [
     "A",
     "Divanın altında nə var?",
     "What is there under the sofa?"
    ],
    [
     "B",
     "Divanın altında portağal var.",
     "There is an orange under the sofa."
    ],
    [
     "A",
     "Mənim kitabım hardadır?",
     "Where is my book?"
    ],
    [
     "B",
     "Kitabın stolun üstündədir.",
     "Your book is on the table."
    ],
    [
     "A",
     "Şəkil bu kitabın içindədir.",
     "The picture is in this book."
    ]
   ],
   "qs": [
    {
     "q": "Where is the cat?",
     "a": [
      "Under the sofa"
     ]
    },
    {
     "q": "Where is the book?",
     "a": [
      "On the table"
     ]
    }
   ]
  },
  "text": {
   "title": "Evimiz",
   "kind": "Story",
   "paras": [
    [
     "Bizim evin qabağında böyük bir ağac var. Kreslolar ağacın altındadır. Ağacın altındakı velosiped mənimdir.",
     "In front of our house there is a big tree. The armchairs are under the tree. The bicycle under the tree is mine."
    ],
    [
     "Pişik balası masanın altında süd içirdi. Sonra o, stulun üstündə oturdu.",
     "The kitten was drinking milk under the table. Then it sat on the chair."
    ],
    [
     "Anam divanda oturub kitab oxuyurdu. Mən onun yanında oturdum. Kitabın içində köhnə bir şəkil var idi.",
     "My mother was sitting on the sofa and reading a book. I sat down next to her. Inside the book there was an old picture."
    ]
   ],
   "qs": [
    {
     "q": "Whose bicycle is under the tree?",
     "a": [
      "The writer’s",
      "Mine",
      "It is the writer’s"
     ]
    },
    {
     "q": "What was the kitten drinking?",
     "a": [
      "Milk"
     ]
    },
    {
     "q": "What was inside the book?",
     "a": [
      "An old picture",
      "A picture"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Bizimlə gəl: arranging to meet",
  "goal": "You can invite someone, say who you are going with and how you will get there.",
  "can": [
   "Say mənimlə, səninlə, onunla, bizimlə",
   "Use -la / -lə and ilə for “with” and “by”",
   "Write a short message that arranges a meeting"
  ],
  "words": [
   [
    "bizimlə",
    "with us",
    "pron"
   ],
   [
    "mənimlə",
    "with me",
    "pron"
   ],
   [
    "səninlə",
    "with you (to a friend)",
    "pron"
   ],
   [
    "onunla",
    "with him, with her",
    "pron"
   ],
   [
    "görüşmək",
    "to meet",
    "v"
   ],
   [
    "zəng vurmaq",
    "to phone",
    "v"
   ],
   [
    "məşğul",
    "busy",
    "adj"
   ],
   [
    "dəvət",
    "invitation",
    "n"
   ],
   [
    "axşam",
    "evening, in the evening",
    "n"
   ],
   [
    "nahar",
    "lunch",
    "n"
   ],
   [
    "çimərlik",
    "beach",
    "n"
   ],
   [
    "bazar günü",
    "Sunday, on Sunday",
    "n"
   ],
   [
    "birlikdə",
    "together",
    "adv"
   ],
   [
    "kredit kartı",
    "credit card",
    "n"
   ]
  ],
  "grammar": {
   "title": "With and by: -la / -lə and ilə",
   "summary": "-la / -lə or the word ilə means “with” or “by”: Məktəbə onunla gedirəm (I go to school with him).",
   "body": [
    "After a consonant, “with” is an ending: **-la** after a, ı, o, u and **-lə** after e, ə, i, ö, ü. **Tomla eyni küçədə yaşayıram** (I live on the same street as Tom).",
    "After a vowel, use the separate word **ilə**: **Tom hələ də anası ilə yaşayır** (Tom still lives with his mother).",
    "Pronouns have their own forms: **mənimlə, səninlə, onunla, bizimlə, sizinlə, onlarla**. **Mənimlə nahar et** (Have lunch with me). In speech you also hear short forms such as **sizlə**: **Sizlə indi danışmaq istəyirəm** (I want to talk to you now).",
    "The same form says how you travel or what you use: **avtobusla** (by bus), **maşınla** (by car). **Kredit kartı ilə ödəmək istəyirəm** (I want to pay with a credit card)."
   ],
   "ex": [
    [
     "Bizimlə gəl.",
     "Come with us."
    ],
    [
     "Mənimlə nahar et.",
     "Have lunch with me."
    ],
    [
     "Məktəbə onunla gedirəm.",
     "I go to school with him."
    ],
    [
     "Tom hələ də anası ilə yaşayır.",
     "Tom still lives with his mother."
    ],
    [
     "Kredit kartı ilə ödəmək istəyirəm.",
     "I want to pay with a credit card."
    ],
    [
     "Onunla həftədə bir dəfə görüşürəm.",
     "I meet her once a week."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani to a friend: Come with us.",
     [
      "Bizimlə gəl.",
      "Gəl bizimlə."
     ]
    ],
    [
     "Say in Azerbaijani to a friend: Have lunch with me.",
     [
      "Mənimlə nahar et."
     ]
    ],
    [
     "Say in Azerbaijani: I want to pay with a credit card.",
     [
      "Kredit kartı ilə ödəmək istəyirəm.",
      "Mən kredit kartı ilə ödəmək istəyirəm."
     ]
    ],
    [
     "Say in Azerbaijani: I go to school with him.",
     [
      "Məktəbə onunla gedirəm.",
      "Mən məktəbə onunla gedirəm.",
      "Onunla məktəbə gedirəm."
     ]
    ],
    [
     "Say in Azerbaijani: Are you busy? (polite siz)",
     [
      "Məşğulsunuz?",
      "Siz məşğulsunuz?"
     ]
    ]
   ],
   "mistake": [
    "Kredit kartıla ödəmək istəyirəm.",
    "Kredit kartı ilə ödəmək istəyirəm.",
    "kartı ends in a vowel, so “with” is the separate word ilə."
   ]
  },
  "dialogue": {
   "title": "Sunday plans",
   "lines": [
    [
     "A",
     "Salam! Bazar günü məşğulsan?",
     "Hi! Are you busy on Sunday?"
    ],
    [
     "B",
     "Xeyr, məşğul deyiləm.",
     "No, I’m not busy."
    ],
    [
     "A",
     "Gəl çimərliyə gedək.",
     "Let’s go to the beach."
    ],
    [
     "B",
     "Yaxşı. Tom bizimlə gələ bilər?",
     "OK. Can Tom come with us?"
    ],
    [
     "A",
     "Bəli, Tomu da dəvət et.",
     "Yes, invite Tom too."
    ],
    [
     "B",
     "Mən bu axşam ona zəng vuracam.",
     "I’ll phone him tonight."
    ],
    [
     "A",
     "Gəl kitabxananın qabağında görüşək.",
     "Let’s meet in front of the library."
    ]
   ],
   "qs": [
    {
     "q": "Where are they going on Sunday?",
     "a": [
      "To the beach",
      "The beach"
     ]
    },
    {
     "q": "What will B do this evening?",
     "a": [
      "Phone Tom",
      "Call Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Tomun məktubu",
   "kind": "Letter",
   "paras": [
    [
     "Salam! Bazar günü mənim ad günümdür. Səni evimizə dəvət edirəm.",
     "Hi! Sunday is my birthday. I invite you to our house."
    ],
    [
     "Qardaşım və bacım da gələcək. Biz birlikdə nahar edəcəyik. Sonra çimərliyə gedəcəyik.",
     "My brother and sister will come too. We will have lunch together. Then we will go to the beach."
    ],
    [
     "Avtobusla gəl. Avtobus bizim evin qabağında dayanır. Bu axşam mənə zəng vur. Tom",
     "Come by bus. The bus stops in front of our house. Phone me this evening. Tom"
    ]
   ],
   "qs": [
    {
     "q": "Why is Tom inviting his friend?",
     "a": [
      "It is his birthday",
      "His birthday"
     ]
    },
    {
     "q": "What will they do after lunch?",
     "a": [
      "Go to the beach"
     ]
    },
    {
     "q": "How should the friend travel?",
     "a": [
      "By bus"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message inviting a friend to spend Sunday with you. Write 6–8 sentences: what you will do, who is coming, how you will travel and where you will meet.",
   "sub": "A greeting, a question about the day, one form with -la / -lə, a place and a time.",
   "use": [
    "çimərlik",
    "bizimlə",
    "birlikdə"
   ],
   "model": [
    "Salam, Tom! Bazar günü məşğulsan? Mən dostumla dənizə gedirəm. Çimərlik uzaq deyil. Bizimlə gəl! Saat onda kitabxananın qabağında görüşək. Ora avtobusla gedəcəyik və orada birlikdə nahar edəcəyik. Bu axşam mənə zəng vur.",
    "It asks first, then gives the plan in order, with dostumla, bizimlə and avtobusla."
   ]
  }
 },
 {
  "level": "B1",
  "title": "30 ildir ki …: how long and since when",
  "goal": "You can say how long something has been going on and since when.",
  "can": [
   "Say how long with -dır ki: iki saatdır ki buradayam",
   "Say since with -dan / -dən bəri: keçən həftədən bəri",
   "Choose the present or the negative perfect after these forms"
  ],
  "words": [
   [
    "bəri",
    "since (after -dan / -dən)",
    "postp"
   ],
   [
    "o vaxtdan bəri",
    "since then",
    "phrase"
   ],
   [
    "keçən həftə",
    "last week",
    "phrase"
   ],
   [
    "keçən il",
    "last year",
    "phrase"
   ],
   [
    "həftə",
    "week",
    "n"
   ],
   [
    "ay",
    "month",
    "n"
   ],
   [
    "hələ də",
    "still",
    "adv"
   ],
   [
    "yaşamaq",
    "to live",
    "v"
   ],
   [
    "görmək",
    "to see",
    "v"
   ],
   [
    "xəbər",
    "news",
    "n"
   ],
   [
    "dil",
    "language",
    "n"
   ],
   [
    "ana dili",
    "mother tongue",
    "n"
   ],
   [
    "xarici",
    "foreign",
    "adj"
   ],
   [
    "çətin",
    "difficult",
    "adj"
   ],
   [
    "hər gün",
    "every day",
    "phrase"
   ],
   [
    "zarafat",
    "joke",
    "n"
   ]
  ],
  "grammar": {
   "title": "Duration: -dır ki and -dan bəri",
   "summary": "A length of time takes -dır and the verb stays in the present: Mən onu 30 ildir ki, tanıyıram (I’ve known him for 30 years).",
   "body": [
    "For something that is still going on, add **-dır / -dir / -dur / -dür** to the length of time, then usually **ki**. The verb is present, not past: **Mən artıq iki saatdır ki buradayam** (I’ve already been here two hours).",
    "For the starting point, use the ablative **-dan / -dən** and **bəri**: **Mən bu kitabı keçən həftədən bəri oxuyuram** (I’ve been reading this book since last week). Again the verb is present.",
    "If something has not happened in all that time, use the negative perfect: **Martdan bəri onu görməmişəm** (I haven’t seen her since March). **Neçə illərdir bu zarafatı eşitməmişəm** (I haven’t heard that joke in ages).",
    "A planned stay or other complete stretch of time has no ending: **Bakıda üç həftə qalacam** (I will stay in Baku for three weeks). Qalacam is the spoken short form of qalacağam."
   ],
   "ex": [
    [
     "Mən onu 30 ildir ki, tanıyıram.",
     "I’ve known him for 30 years."
    ],
    [
     "Tom üç gündür ki xəstəxanadadır.",
     "Tom has been in the hospital for three days."
    ],
    [
     "Mən bu kitabı keçən həftədən bəri oxuyuram.",
     "I’ve been reading this book since last week."
    ],
    [
     "Martdan bəri onu görməmişəm.",
     "I haven’t seen her since March."
    ],
    [
     "Neçə illərdir bu zarafatı eşitməmişəm.",
     "I haven’t heard that joke in ages."
    ],
    [
     "Bakıda üç həftə qalacam.",
     "I will stay in Baku for three weeks."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: Tom has been in the hospital for three days.",
     [
      "Tom üç gündür ki xəstəxanadadır.",
      "Tom üç gündür xəstəxanadadır."
     ]
    ],
    [
     "Say in Azerbaijani: I haven’t seen her since March.",
     [
      "Martdan bəri onu görməmişəm.",
      "Mən martdan bəri onu görməmişəm.",
      "Onu martdan bəri görməmişəm.",
      "Mən onu martdan bəri görməmişəm."
     ]
    ],
    [
     "Say in Azerbaijani: I’ve been reading this book since last week.",
     [
      "Mən bu kitabı keçən həftədən bəri oxuyuram.",
      "Keçən həftədən bəri bu kitabı oxuyuram.",
      "Bu kitabı keçən həftədən bəri oxuyuram."
     ]
    ],
    [
     "Say in Azerbaijani: I’ve already been here two hours. (begin with Mən artıq)",
     [
      "Mən artıq iki saatdır ki buradayam.",
      "Mən artıq iki saatdır buradayam."
     ]
    ],
    [
     "Say in Azerbaijani: I will stay in Baku for three weeks.",
     [
      "Bakıda üç həftə qalacam.",
      "Bakıda üç həftə qalacağam.",
      "Mən Bakıda üç həftə qalacağam.",
      "Mən Bakıda üç həftə qalacam."
     ]
    ]
   ],
   "mistake": [
    "Mən onu 30 il tanıyıram.",
    "Mən onu 30 ildir ki, tanıyıram.",
    "You still know him, so the length of time needs -dir."
   ]
  },
  "dialogue": {
   "title": "How long have you been here?",
   "lines": [
    [
     "A",
     "Neçə ildir burada yaşayırsan?",
     "How many years have you been living here?"
    ],
    [
     "B",
     "Üç ildir ki, burada yaşayıram.",
     "I’ve been living here for three years."
    ],
    [
     "A",
     "Tomu tanıyırsan?",
     "Do you know Tom?"
    ],
    [
     "B",
     "Bəli, mən onu on ildir ki, tanıyıram.",
     "Yes, I’ve known him for ten years."
    ],
    [
     "A",
     "O indi hardadır?",
     "Where is he now?"
    ],
    [
     "B",
     "Tom üç gündür ki xəstəxanadadır.",
     "Tom has been in the hospital for three days."
    ],
    [
     "A",
     "Bilmirdim. Martdan bəri onu görməmişəm.",
     "I didn’t know. I haven’t seen him since March."
    ]
   ],
   "qs": [
    {
     "q": "How long has B lived here?",
     "a": [
      "Three years",
      "For three years"
     ]
    },
    {
     "q": "Where is Tom?",
     "a": [
      "In the hospital",
      "In hospital"
     ]
    },
    {
     "q": "Since when has A not seen Tom?",
     "a": [
      "March",
      "Since March"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about yourself: where you live and work, which languages you are learning, and a friend, always saying how long or since when.",
   "sub": "At least two sentences with -dır ki, two with bəri, and one negative perfect.",
   "use": [
    "bəri",
    "xarici",
    "hər gün"
   ],
   "model": [
    "Mən üç ildir ki, bu şəhərdə yaşayıram. Keçən ildən bəri böyük bir ofisdə işləyirəm. İki xarici dil öyrənirəm: ingilis dili və Azərbaycan dili. İngilis dilini beş ildir ki, öyrənirəm, amma hələ də yaxşı danışa bilmirəm. Azərbaycan dilini bu ilin əvvəlindən bəri öyrənirəm. Bu dil gözəldir, amma bir az çətindir. Hər gün yarım saat kitab oxuyuram və dostumla danışıram. Dostumu on ildir ki, tanıyıram. O, Bakıda yaşayır. Martdan bəri onu görməmişəm, amma biz tez-tez telefonla danışırıq. Gələn il Bakıya getmək istəyirəm. Orada üç həftə qalacağam və Azərbaycan dilində danışacağam.",
    "It keeps the present for what is still going on, the negative perfect after Martdan bəri, and the bare üç həftə for a planned stay."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Öyrədərək öyrənirik: how things are done",
  "goal": "You can join actions into one sentence and say how, or without doing what, something is done.",
  "can": [
   "Join steps with -ıb: zərfi açıb məktubu çıxartdı",
   "Say by doing with -araq / -ərək: öyrədərək",
   "Say without doing with -madan / -mədən: düşünmədən"
  ],
  "words": [
   [
    "öyrətmək",
    "to teach",
    "v"
   ],
   [
    "açmaq",
    "to open",
    "v"
   ],
   [
    "zərf",
    "envelope",
    "n"
   ],
   [
    "məktub",
    "letter",
    "n"
   ],
   [
    "söhbət etmək",
    "to chat",
    "v"
   ],
   [
    "hərəkət etmək",
    "to act, to move",
    "v"
   ],
   [
    "istifadə etmək",
    "to use (with -dan / -dən)",
    "v"
   ],
   [
    "bişirmək",
    "to cook",
    "v"
   ],
   [
    "qaynatmaq",
    "to boil (something)",
    "v"
   ],
   [
    "yumurta",
    "egg",
    "n"
   ],
   [
    "qab",
    "dish, container",
    "n"
   ],
   [
    "bitirmək",
    "to finish",
    "v"
   ],
   [
    "yumaq",
    "to wash",
    "v"
   ],
   [
    "divar",
    "wall",
    "n"
   ],
   [
    "zərər vermək",
    "to damage, to harm (with -a / -ə)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Joining actions: -ıb, -araq / -ərək and -madan / -mədən",
   "summary": "Verb forms without tense join one action to the next: Tom zərfi açıb məktubu çıxartdı (Tom opened the envelope and pulled out the letter).",
   "body": [
    "**-ıb / -ib / -ub / -üb** joins one step to the next. Only the last verb shows tense and person: **Tom zərfi açıb məktubu çıxartdı**. The first action can also be the state in which the second goes on: **O oturub kitab oxuyurdu** (He was sitting and reading a book).",
    "**-araq / -ərək** says how or by what means: **Öyrədərək öyrənirik** (By teaching, we learn). In öyrətmək and etmək the t becomes d: **öyrədərək, edərək**. **istifadə edərək** (using) takes **-dan / -dən** on the thing used: **kompüterlərdən istifadə edərək** (using computers).",
    "**-madan / -mədən** means “without doing”: **O düşünmədən hərəkət etdi** (He acted without thinking), **Söhbət etmədən ye** (Eat without chatting).",
    "Do not confuse this with **-madan əvvəl**, which means “before doing”: **Yatmadan əvvəl pivə içmə!** (Don’t drink beer before going to bed!). And **-ıb** at the very end of a sentence is the perfect, not a link: **O gedib** (He has gone out).",
    "For “as soon as”, use **-an / -ən kimi**: **Tom yeməyini bitirən kimi qabları yuyur** (Tom does the dishes as soon as he finishes eating)."
   ],
   "ex": [
    [
     "Tom zərfi açıb məktubu çıxartdı.",
     "Tom opened the envelope and pulled out the letter."
    ],
    [
     "O oturub kitab oxuyurdu.",
     "He was sitting and reading a book."
    ],
    [
     "Öyrədərək öyrənirik.",
     "By teaching, we learn."
    ],
    [
     "O düşünmədən hərəkət etdi.",
     "He acted without thinking."
    ],
    [
     "Binaya qrafiti çəkərək və ya divarları cızaraq əraziyə zərər verməyin.",
     "Do not damage the site by drawing graffiti on the building or scratching the walls."
    ],
    [
     "Tom yeməyini bitirən kimi qabları yuyur.",
     "Tom does the dishes as soon as he finishes eating."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: By teaching, we learn.",
     [
      "Öyrədərək öyrənirik.",
      "Biz öyrədərək öyrənirik."
     ]
    ],
    [
     "Say in Azerbaijani: He acted without thinking.",
     [
      "O düşünmədən hərəkət etdi."
     ]
    ],
    [
     "Say in Azerbaijani: He was sitting and reading a book. (join with -ub)",
     [
      "O oturub kitab oxuyurdu."
     ]
    ],
    [
     "Say in Azerbaijani to a friend: Eat without chatting.",
     [
      "Söhbət etmədən ye."
     ]
    ],
    [
     "Say in Azerbaijani: Tom opened the envelope and pulled out the letter. (join with -ıb, use çıxartdı)",
     [
      "Tom zərfi açıb məktubu çıxartdı."
     ]
    ]
   ],
   "mistake": [
    "Tom zərfi açdıb məktubu çıxartdı.",
    "Tom zərfi açıb məktubu çıxartdı.",
    "-ıb goes straight on the verb stem; the past ending comes only on the last verb."
   ]
  },
  "dialogue": {
   "title": "In the kitchen",
   "lines": [
    [
     "A",
     "Nə bişirirsən?",
     "What are you cooking?"
    ],
    [
     "B",
     "Suyu qaynadıb yumurta bişirirəm.",
     "I’m boiling the water and cooking eggs."
    ],
    [
     "A",
     "Bunu harada öyrəndin?",
     "Where did you learn that?"
    ],
    [
     "B",
     "Anama kömək edərək öyrəndim.",
     "I learned by helping my mother."
    ],
    [
     "A",
     "Mən yeməyimi bitirən kimi qabları yuyacağam.",
     "I’ll wash the dishes as soon as I finish my food."
    ],
    [
     "B",
     "Yaxşı. İndi söhbət etmədən ye!",
     "Good. Now eat without chatting!"
    ]
   ],
   "qs": [
    {
     "q": "How did B learn this?",
     "a": [
      "By helping their mother",
      "Helping their mother",
      "By helping mother"
     ]
    },
    {
     "q": "What will A do after eating?",
     "a": [
      "Wash the dishes",
      "Do the dishes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Xoşbəxtlik nədir? Abstract nouns",
  "goal": "You can discuss ideas such as happiness, poverty and honesty, and make whole actions the subject of a sentence.",
  "can": [
   "Form abstract nouns with -lıq / -lik / -luq / -lük: kasıblıq, xoşbəxtlik",
   "Use -maq / -mək as a subject: Çempion olmaq asan deyil",
   "Use -ması / -məsi when the action has its own doer: Tomun bunu etməsi"
  ],
  "words": [
   [
    "xoşbəxtlik",
    "happiness",
    "n"
   ],
   [
    "kasıblıq",
    "poverty",
    "n"
   ],
   [
    "dürüstlük",
    "honesty",
    "n"
   ],
   [
    "şəffaflıq",
    "transparency",
    "n"
   ],
   [
    "işsizlik",
    "unemployment",
    "n"
   ],
   [
    "müstəqillik",
    "independence, freedom",
    "n"
   ],
   [
    "müdriklik",
    "wisdom",
    "n"
   ],
   [
    "məxfilik",
    "privacy",
    "n"
   ],
   [
    "sağlamlıq",
    "health",
    "n"
   ],
   [
    "bilik",
    "knowledge",
    "n"
   ],
   [
    "təcrübə",
    "experience",
    "n"
   ],
   [
    "dəyər vermək",
    "to value (with -a / -ə)",
    "v"
   ],
   [
    "arzu",
    "wish, dream",
    "n"
   ],
   [
    "qazanmaq",
    "to win, to earn",
    "v"
   ],
   [
    "idarə etmək",
    "to govern, to manage",
    "v"
   ],
   [
    "mümkün",
    "possible",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: -lıq, -maq and -ması",
   "summary": "-lıq makes a noun from a quality, and -maq makes a subject from an action: Kasıblıq bütün pisliklərin köküdür (Poverty is the root of all evil).",
   "body": [
    "**-lıq / -lik / -luq / -lük** turns an adjective or noun into the name of a quality or state: kasıb (poor) → **kasıblıq**, xoşbəxt → **xoşbəxtlik**, dürüst (honest) → **dürüstlük**. **İşsizlik artır** (Unemployment is rising).",
    "Before an ending that begins with a vowel, q becomes **ğ** and k becomes **y**: sağlamlıq → **insan sağlamlığı** (human health), təhlükəsizlik → **təhlükəsizliyinizi artırın** (improve your security).",
    "An action in general is the plain **-maq / -mək** form: **Çempion olmaq asan deyil** (It’s not easy to be a champion). English needs an empty “it” here; Azerbaijani simply starts with the action.",
    "If the action has its own doer, the doer takes the genitive and the verb takes **-ması / -məsi**: **Tomun bunu bir də etməsi inandırıcı deyil** (Tom isn’t very likely to do that again)."
   ],
   "ex": [
    [
     "Kasıblıq bütün pisliklərin köküdür.",
     "Poverty is the root of all evil."
    ],
    [
     "Dürüstlük və şəffaflığa dəyər verirəm.",
     "I value honesty and transparency."
    ],
    [
     "Yeganə bilik mənbəyi təcrübədir.",
     "The only source of knowledge is experience."
    ],
    [
     "Çempion olmaq asan deyil.",
     "It’s not easy to be a champion."
    ],
    [
     "Bəzi minerallar insan sağlamlığı üçün vacibdirlər.",
     "Some minerals are important for human health."
    ],
    [
     "Tomun bunu bir də etməsi inandırıcı deyil.",
     "Tom isn’t very likely to do that again."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: Unemployment is rising.",
     [
      "İşsizlik artır."
     ]
    ],
    [
     "Say in Azerbaijani: What is happiness?",
     [
      "Xoşbəxtlik nədir?"
     ]
    ],
    [
     "Say in Azerbaijani: It’s not easy to be a champion.",
     [
      "Çempion olmaq asan deyil."
     ]
    ],
    [
     "Say in Azerbaijani: Privacy is important to us. (use bizim üçün)",
     [
      "Məxfilik bizim üçün vacibdir.",
      "Bizim üçün məxfilik vacibdir."
     ]
    ],
    [
     "Say in Azerbaijani: To govern a country is no easy job. (use asan iş deyil)",
     [
      "Ölkəni idarə etmək asan iş deyil.",
      "Ölkə idarə etmək asan iş deyil."
     ]
    ]
   ],
   "mistake": [
    "Məxfiliq bizim üçün vacibdir.",
    "Məxfilik bizim üçün vacibdir.",
    "After i the ending is -lik, with k; only -lıq and -luq end in q."
   ]
  },
  "dialogue": {
   "title": "What matters?",
   "lines": [
    [
     "A",
     "Xoşbəxtlik nədir?",
     "What is happiness?"
    ],
    [
     "B",
     "Bilmirəm. Sən nə düşünürsən?",
     "I don’t know. What do you think?"
    ],
    [
     "A",
     "Məncə, xoşbəxt olmaq üçün yaxşı iş lazımdır.",
     "I think you need a good job to be happy."
    ],
    [
     "B",
     "Amma işsizlik artır. İş tapmaq asan deyil.",
     "But unemployment is rising. Finding a job isn’t easy."
    ],
    [
     "A",
     "Düzdür, amma mümkündür.",
     "True, but it’s possible."
    ],
    [
     "B",
     "Mən dürüstlük və şəffaflığa dəyər verirəm.",
     "I value honesty and transparency."
    ],
    [
     "A",
     "Mən də. Yalan danışan adama inanmaq çətindir.",
     "Me too. It’s hard to believe a person who lies."
    ]
   ],
   "qs": [
    {
     "q": "What do you need to be happy, according to A?",
     "a": [
      "A good job",
      "Good work"
     ]
    },
    {
     "q": "What does B say is rising?",
     "a": [
      "Unemployment"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "What makes people happy: money or other things? Write an opinion text of 100–130 words.",
   "sub": "Your opinion, one concession, at least three nouns with -lıq / -lik / -luq / -lük and two sentences with -maq as the subject.",
   "use": [
    "xoşbəxtlik",
    "sağlamlıq",
    "bilik"
   ],
   "model": [
    "Xoşbəxtlik nədir? Bəzi insanlar düşünür ki, xoşbəxtlik puldur. Mən bu fikirlə tam razı deyiləm. Düzdür, kasıblıq böyük problemdir və pul qazanmaq vacibdir. İşsizlik artanda bir çox ailə çətin vəziyyətdə qalır. Amma varlı olmaq da insanı həmişə xoşbəxt etmir. Mənim üçün ən vacib şey sağlamlıqdır. Sağlamlıq olmasa, pulun dəyəri azdır. Bundan əlavə, mən dürüstlüyə dəyər verirəm. Dostların bir-birinə həqiqəti deməsi çox vacibdir. Yalan danışmaq asandır, amma yalan danışan adama inanmaq çətindir. Bilik də vacibdir, çünki yeni şeylər öyrənmək həyatı daha maraqlı edir. Qısası, məncə, xoşbəxtlik təkcə puldan ibarət deyil. Xoşbəxt olmaq üçün sağlamlıq, yaxşı dostlar və sevdiyimiz bir iş lazımdır. Bunları qazanmaq asan deyil, amma mümkündür.",
    "It concedes with düzdür, answers with amma, and uses dostların … deməsi where the action has its own doer."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Duman ucbatından: causes and results",
  "goal": "You can explain what caused something and what it led to.",
  "can": [
   "Give a cause with -a görə, ucbatından and nəticəsində",
   "Give a whole clause as the cause: yağış yağdığına görə, iş tapdığı üçün",
   "Say what something leads to with -a səbəb olmaq"
  ],
  "words": [
   [
    "duman",
    "fog",
    "n"
   ],
   [
    "ucbatından",
    "because of, through the fault of",
    "postp"
   ],
   [
    "nəticəsində",
    "as a result of",
    "postp"
   ],
   [
    "səbəb",
    "cause, reason",
    "n"
   ],
   [
    "səbəb olmaq",
    "to cause (with -a / -ə)",
    "v"
   ],
   [
    "nəqliyyat",
    "traffic, transport",
    "n"
   ],
   [
    "dəmiryolu",
    "railway",
    "n"
   ],
   [
    "xidmət",
    "service",
    "n"
   ],
   [
    "dayandırmaq",
    "to stop, to suspend",
    "v"
   ],
   [
    "müvəqqəti",
    "temporary, temporarily",
    "adj"
   ],
   [
    "qəza",
    "accident",
    "n"
   ],
   [
    "axın",
    "flow",
    "n"
   ],
   [
    "cavabdeh",
    "responsible",
    "adj"
   ],
   [
    "günah",
    "fault, blame, sin",
    "n"
   ],
   [
    "şanslı",
    "lucky",
    "adj"
   ],
   [
    "yuxusuzluq",
    "sleeplessness",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: görə, ucbatından, nəticəsində, səbəb olmaq",
   "summary": "A cause can be a noun or a whole clause: Mən yağış yağdığına görə gələ bilmədim (I couldn’t come because it rained).",
   "body": [
    "**Dative + görə** is the neutral “because of”: **İstiyə görə yata bilmədim** (I couldn’t sleep because of the heat). **ucbatından** follows the plain noun and introduces something unwelcome: **Dəmiryolu xidməti duman ucbatından dayandırılıb** (Railroad service was suspended because of the fog).",
    "**nəticəsində** (as a result of) also follows a plain noun and suits news and reports: **qaz sızması nəticəsində** (as a result of a gas leak).",
    "A whole clause can be the cause. Put the verb in the **-dığı / -diyi** form and add **-na / -nə görə** or **üçün**: **yağış yağdığına görə** (because it rained), **Tom iş tapdığı üçün şanslı idi** (Tom was lucky because he had found a job).",
    "To name the effect, put it in the dative before **səbəb olmaq**: **sağlamlıq problemlərinə səbəb ola bilər** (it can cause health problems).",
    "Take care: with a source of information, **-a / -ə görə** means “according to”: **Xəbərlərə görə** (according to the news reports)."
   ],
   "ex": [
    [
     "İstiyə görə yata bilmədim.",
     "I couldn’t sleep because of the heat."
    ],
    [
     "Dəmiryolu xidməti duman ucbatından dayandırılıb.",
     "Railroad service was suspended because of the fog."
    ],
    [
     "Mən yağış yağdığına görə gələ bilmədim.",
     "I couldn’t come because it rained."
    ],
    [
     "Tom iş tapdığı üçün şanslı idi.",
     "Tom was lucky to find a job."
    ],
    [
     "Yaxşı yata bilməməyinizə nə səbəb oldu?",
     "What caused you to sleep poorly?"
    ],
    [
     "Xəbərlərə görə, Makbet-Stritdə olan mənzil qaz sızması nəticəsində partlayıb.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: I couldn’t sleep because of the heat. (use görə)",
     [
      "İstiyə görə yata bilmədim.",
      "Mən istiyə görə yata bilmədim."
     ]
    ],
    [
     "Say in Azerbaijani: I couldn’t come because it rained. (use yağdığına)",
     [
      "Mən yağış yağdığına görə gələ bilmədim.",
      "Yağış yağdığına görə gələ bilmədim."
     ]
    ],
    [
     "Say in Azerbaijani: Tom was lucky to find a job. (use üçün)",
     [
      "Tom iş tapdığı üçün şanslı idi."
     ]
    ],
    [
     "Say in Azerbaijani: Railroad service was suspended because of the fog. (use ucbatından)",
     [
      "Dəmiryolu xidməti duman ucbatından dayandırılıb.",
      "Duman ucbatından dəmiryolu xidməti dayandırılıb."
     ]
    ],
    [
     "Say in Azerbaijani: I am responsible for the mistake. (mistake = səhv)",
     [
      "Səhvə görə mən cavabdehəm.",
      "Mən səhvə görə cavabdehəm."
     ]
    ]
   ],
   "mistake": [
    "İsti görə yata bilmədim.",
    "İstiyə görə yata bilmədim.",
    "görə needs the dative: istiyə."
   ]
  },
  "dialogue": {
   "title": "Late again",
   "lines": [
    [
     "A",
     "Bu səhər niyə gecikmişdin?",
     "Why were you late this morning?"
    ],
    [
     "B",
     "Duman ucbatından avtobus gəlmədi.",
     "The bus didn’t come because of the fog."
    ],
    [
     "A",
     "Niyə qatarla gəlmədin?",
     "Why didn’t you come by train?"
    ],
    [
     "B",
     "Dəmiryolu xidməti duman ucbatından dayandırılıb.",
     "Railroad service was suspended because of the fog."
    ],
    [
     "A",
     "Mən də yorğunam. İstiyə görə yata bilmədim.",
     "I’m tired too. I couldn’t sleep because of the heat."
    ],
    [
     "B",
     "Çox isti günlər yuxusuzluğa səbəb ola bilər.",
     "Very hot days can cause sleeplessness."
    ]
   ],
   "qs": [
    {
     "q": "Why didn’t the bus come?",
     "a": [
      "Because of the fog",
      "The fog"
     ]
    },
    {
     "q": "Why is A tired?",
     "a": [
      "They couldn’t sleep because of the heat",
      "The heat",
      "Because of the heat"
     ]
    }
   ]
  },
  "text": {
   "title": "Duman",
   "kind": "Article",
   "paras": [
    [
     "Dumana görə nəqliyyat axını müvəqqəti dayandırılıb. Duman təyyarələrə qalxmağa imkan vermədi. Dəmiryolu xidməti də dayandırılıb.",
     "Due to the fog, traffic is temporarily suspended. The fog prevented the planes from taking off. Railroad service has been suspended too."
    ],
    [
     "Duman bir qəzaya da səbəb oldu. Bir avtobus yük maşını ilə toqquşdu. Qəza nəticəsində heç kim ölməyib.",
     "The fog also caused an accident. A bus collided with a truck. No one died as a result of the accident."
    ],
    [
     "Sürücü dedi ki, duman ucbatından heç nə görmürdü. Bu, onun günahı deyildi. Duman təxminən saat 10-da dağılmağa başladı.",
     "The driver said that he could see nothing because of the fog. It was not his fault. The fog started to dissipate at about ten o’clock."
    ]
   ],
   "qs": [
    {
     "q": "What could the planes not do?",
     "a": [
      "Take off"
     ]
    },
    {
     "q": "What collided with the truck?",
     "a": [
      "A bus"
     ]
    },
    {
     "q": "When did the fog start to clear?",
     "a": [
      "At about ten o’clock",
      "About ten",
      "10"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Faiz, əksəriyyət, artıb: describing data",
  "goal": "You can report figures, shares and changes accurately.",
  "can": [
   "Give a share: əhalinin on səkkiz faizi",
   "Say what something makes up with -nı / -ni təşkil edir",
   "Report change with artıb, azaldı and artacaq"
  ],
  "words": [
   [
    "faiz",
    "percent",
    "n"
   ],
   [
    "əhali",
    "population",
    "n"
   ],
   [
    "say",
    "number, count",
    "n"
   ],
   [
    "artmaq",
    "to increase, to rise",
    "v"
   ],
   [
    "azalmaq",
    "to decrease, to fall",
    "v"
   ],
   [
    "təşkil etmək",
    "to make up; to organise",
    "v"
   ],
   [
    "əksəriyyət",
    "majority",
    "n"
   ],
   [
    "orta hesabla",
    "on average",
    "phrase"
   ],
   [
    "təxminən",
    "approximately",
    "adv"
   ],
   [
    "rəqəm",
    "figure, digit",
    "n"
   ],
   [
    "səviyyə",
    "level",
    "n"
   ],
   [
    "qiymət",
    "price",
    "n"
   ],
   [
    "ixrac",
    "export",
    "n"
   ],
   [
    "bank",
    "bank",
    "n"
   ],
   [
    "hissə",
    "part",
    "n"
   ],
   [
    "əhəmiyyətli dərəcədə",
    "significantly",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Figures, shares and trends",
   "summary": "The size of a change stands right before the verb: Naxçıvanda bank əmanətləri 10 % artıb (Bank deposits in Nakhchivan increased by 10%).",
   "body": [
    "A share is a possessive phrase. The whole has the genitive and the share has the possessive ending: **Venesuela əhalisinin on səkkiz faizi** (eighteen percent of Venezuela’s population), **sözlərin əksəriyyəti** (most of the words). The verb can stay singular: **Heyvanların əksəriyyəti hərəkət edir** (Most animals move).",
    "“Makes up” is **təşkil etmək**, and the share goes in the accusative: **ölkənin 3%-ni təşkil edir** (it makes up 3% of the country).",
    "The size of a change needs no word for “by”: **10 % artıb**. Use the perfect **-ıb** for a result that holds now, the past for a finished change, **azaldı** (it fell), and **bu rəqəm artacaq** (this figure will rise) for a forecast.",
    "“More than” with a number is the ablative + **çox**: **1000-dən çox** (over 1,000). “Times as much” is **dəfə**: **Mənim səndən üç dəfə çox pulum var** (I have three times as much money as you).",
    "For an average, say **orta hesabla**: **Gündə orta hesabla altı saat yatıram** (I sleep six hours a day on average)."
   ],
   "ex": [
    [
     "Naxçıvanda bank əmanətləri 10 % artıb.",
     "Bank deposits in Nakhchivan increased by 10%."
    ],
    [
     "Rusiyanın Avropaya qaz ixracının təxminən səksən faizi Ukraynadan keçir.",
     "About eighty percent of Russian gas exports to Europe pass through Ukraine."
    ],
    [
     "Naxçıvanda əhalinin sayı artıb.",
     "The population of Nakhchivan has increased."
    ],
    [
     "Gündə orta hesabla altı saat yatıram.",
     "I sleep six hours a day on average."
    ],
    [
     "Mənim səndən üç dəfə çox pulum var.",
     "I have three times as much money as you."
    ],
    [
     "Planetimizin çaylarından okeanlara qarışan suyun 20 faizi Amazona aiddir.",
     "20 percent of the water that flows from our planet’s rivers into the oceans belongs to the Amazon."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: The population of Nakhchivan has increased. (begin with Naxçıvanda, use sayı)",
     [
      "Naxçıvanda əhalinin sayı artıb."
     ]
    ],
    [
     "Say in Azerbaijani: I sleep six hours a day on average.",
     [
      "Gündə orta hesabla altı saat yatıram.",
      "Mən gündə orta hesabla altı saat yatıram."
     ]
    ],
    [
     "Say in Azerbaijani to a friend: I have three times as much money as you.",
     [
      "Mənim səndən üç dəfə çox pulum var.",
      "Səndən üç dəfə çox pulum var."
     ]
    ],
    [
     "Say in Azerbaijani: Prices are high in Brazil.",
     [
      "Braziliyada qiymətlər yüksəkdir."
     ]
    ],
    [
     "Say in Azerbaijani: The river level is high.",
     [
      "Çayın səviyyəsi yüksəkdir."
     ]
    ]
   ],
   "mistake": [
    "Əhali on səkkiz faizi işsizdir.",
    "Əhalinin on səkkiz faizi işsizdir.",
    "The whole that the share is taken from needs the genitive: əhalinin."
   ]
  },
  "dialogue": {
   "title": "Checking the report",
   "lines": [
    [
     "A",
     "Naxçıvanda əhalinin sayı artıb?",
     "Has the population of Nakhchivan increased?"
    ],
    [
     "B",
     "Bəli, əhalinin sayı artıb.",
     "Yes, the population has increased."
    ],
    [
     "A",
     "Bəs bank əmanətləri?",
     "And bank deposits?"
    ],
    [
     "B",
     "Naxçıvanda bank əmanətləri 10 % artıb.",
     "Bank deposits in Nakhchivan increased by 10%."
    ],
    [
     "A",
     "Bu rəqəm düzdür?",
     "Is this figure correct?"
    ],
    [
     "B",
     "Düzdür. Qiymətlər də əhəmiyyətli dərəcədə artıb.",
     "It is. Prices have also risen significantly."
    ]
   ],
   "qs": [
    {
     "q": "By how much did deposits grow?",
     "a": [
      "10%",
      "Ten percent",
      "By 10%"
     ]
    },
    {
     "q": "What else has risen significantly?",
     "a": [
      "Prices"
     ]
    }
   ]
  },
  "text": {
   "title": "Rəqəmlər",
   "kind": "Article",
   "paras": [
    [
     "Planetimizin çaylarından okeanlara qarışan suyun 20 faizi Amazona aiddir. Bu rəqəm çox böyükdür.",
     "20 percent of the water that flows from our planet’s rivers into the oceans belongs to the Amazon. This figure is very large."
    ],
    [
     "Venesuela əhalisinin on səkkiz faizi işsizdir və onlardan bir çoxu qeyri-rəsmi işlərdə fəaliyyət göstərir.",
     "Eighteen percent of Venezuela’s population is unemployed, and many of them are active in informal jobs."
    ],
    [
     "Türkiyənin Avropaya düşən hissəsi (Balkan yarımadasındakı şərqi Frakiya və ya Rumeliya əyaləti) ölkənin 3%-ni təşkil edir. Türkiyənin Asiya hissəsi Anadolu adlanır.",
     "The part of Turkey that falls in Europe (eastern Thrace, or the Rumelia province, on the Balkan peninsula) makes up 3% of the country. The Asian part of Turkey is called Anatolia."
    ]
   ],
   "qs": [
    {
     "q": "What share of river water comes from the Amazon?",
     "a": [
      "20 percent",
      "20%",
      "Twenty percent"
     ]
    },
    {
     "q": "What percentage of Venezuelans are unemployed, according to the text?",
     "a": [
      "Eighteen",
      "18%",
      "Eighteen percent"
     ]
    },
    {
     "q": "What is the Asian part of Turkey called?",
     "a": [
      "Anatolia",
      "Anadolu"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Əvvəlcədən planlaşdırılmış əməliyyat: long noun phrases",
  "goal": "You can read and build long descriptions that stand before the noun.",
  "can": [
   "Choose between -an, -dığı and -acaq before a noun",
   "Use the passive participle in -mış: planlaşdırılmış",
   "Unpack a long phrase by finding its final noun"
  ],
  "words": [
   [
    "müasir",
    "modern",
    "adj"
   ],
   [
    "memarlıq",
    "architecture",
    "n"
   ],
   [
    "xilas etmək",
    "to save, to rescue",
    "v"
   ],
   [
    "yeganə",
    "only, sole",
    "adj"
   ],
   [
    "şəxs",
    "person",
    "n"
   ],
   [
    "bitki",
    "plant",
    "n"
   ],
   [
    "bitmək",
    "to grow (of plants); to end",
    "v"
   ],
   [
    "quru",
    "dry",
    "adj"
   ],
   [
    "borc almaq",
    "to borrow",
    "v"
   ],
   [
    "qaytarmaq",
    "to give back, to return",
    "v"
   ],
   [
    "əvvəlcədən",
    "in advance",
    "adv"
   ],
   [
    "planlaşdırmaq",
    "to plan",
    "v"
   ],
   [
    "əməliyyat",
    "operation",
    "n"
   ],
   [
    "axtarmaq",
    "to look for",
    "v"
   ],
   [
    "həbs olunmaq",
    "to be arrested",
    "v"
   ],
   [
    "iclas",
    "meeting, session",
    "n"
   ]
  ],
  "grammar": {
   "title": "Participles before the noun: -an, -dığı, -mış, -acaq",
   "summary": "Everything that describes a noun comes before it: Bu, əvvəlcədən planlaşdırılmış əməliyyatdır (This is a pre-planned operation).",
   "body": [
    "If the noun itself does the action, use **-an / -ən**: **Tom mənə yardım edən ilk insan idi** (Tom was the first person to ever help me). Read such a phrase from the end: insan (person), then yardım edən (who helped), then mənə (me).",
    "If someone else does the action, use **-dığı / -diyi** with the ending of the doer: **borc aldığım bıçaq** (the knife I borrowed), **axtardığınız adam** (the man you are looking for).",
    "The passive stem + **-mış / -miş / -muş / -müş** describes a finished result: **əvvəlcədən planlaşdırılmış əməliyyat** (an operation planned in advance). This is common in formal writing.",
    "**-acaq / -əcək** looks forward, to something still to be done or able to do something: **deyəcək bir şey** (anything to say), **ağrısını azaldacaq dərman** (medicine that would reduce his pain).",
    "For “having”, use **olan**: **müasir memarlığı olan gözəl bir şəhər** (a beautiful city with modern architecture)."
   ],
   "ex": [
    [
     "Bakı müasir memarlığı olan gözəl bir şəhərdir.",
     "Baku is a beautiful city with modern architecture."
    ],
    [
     "Tom mənə yardım edən ilk insan idi.",
     "Tom was the first person to ever help me."
    ],
    [
     "Borc aldığım bıçağı qaytardım.",
     "I returned the knife which I had borrowed."
    ],
    [
     "Bu, əvvəlcədən planlaşdırılmış əməliyyatdır.",
     "This is a pre-planned operation."
    ],
    [
     "Heç kimin daha deyəcək bir şey qalmadığı üçün, iclas bağlandı.",
     "Nobody having any more to say, the meeting was closed."
    ],
    [
     "Kaktuslar quru yerlərdə bitən bitkilərdir.",
     "Cacti are plants that live in dry places."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: This is a pre-planned operation.",
     [
      "Bu, əvvəlcədən planlaşdırılmış əməliyyatdır."
     ]
    ],
    [
     "Say in Azerbaijani: I returned the knife which I had borrowed.",
     [
      "Borc aldığım bıçağı qaytardım.",
      "Mən borc aldığım bıçağı qaytardım."
     ]
    ],
    [
     "Say in Azerbaijani: Cacti are plants that live in dry places. (use bitən)",
     [
      "Kaktuslar quru yerlərdə bitən bitkilərdir."
     ]
    ],
    [
     "Say in Azerbaijani: Tom was the only person who was arrested. (use şəxs)",
     [
      "Tom həbs olunan yeganə şəxs idi."
     ]
    ],
    [
     "Say in Azerbaijani: Baku is a beautiful city with modern architecture. (use olan)",
     [
      "Bakı müasir memarlığı olan gözəl bir şəhərdir.",
      "Bakı müasir memarlığı olan gözəl şəhərdir."
     ]
    ]
   ],
   "mistake": [
    "Mən borc aldığı bıçağı qaytardım.",
    "Borc aldığım bıçağı qaytardım.",
    "I did the borrowing, so the form needs the “my” ending: aldığım. Aldığı would mean that he or she borrowed it."
   ]
  },
  "dialogue": {
   "title": "The man you are looking for",
   "lines": [
    [
     "A",
     "Axtardığınız adam bizə sarı gəlir.",
     "The man you’re looking for is coming towards us."
    ],
    [
     "B",
     "Həbs olunan şəxs budur?",
     "Is this the person who was arrested?"
    ],
    [
     "A",
     "Xeyr, bu, Merinin həyatını xilas edən adamdır.",
     "No, this is the man who saved Mary’s life."
    ],
    [
     "B",
     "Onu mən də tanıyıram. O, mənə yardım edən ilk insan idi.",
     "I know him too. He was the first person to help me."
    ],
    [
     "A",
     "O burada nə edir?",
     "What is he doing here?"
    ],
    [
     "B",
     "Yəqin ki, borc aldığı kitabı qaytarır.",
     "He is probably returning the book he borrowed."
    ]
   ],
   "qs": [
    {
     "q": "Whose life did the man save?",
     "a": [
      "Mary’s",
      "Mary",
      "Meri’s"
     ]
    },
    {
     "q": "What is he probably doing?",
     "a": [
      "Returning a book he borrowed",
      "Returning a book"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Həm … həm də, nə … nə də: paired connectors",
  "goal": "You can balance two ideas in one sentence.",
  "can": [
   "Say both … and with həm … həm də",
   "Say neither … nor with nə … nə də and either … or with ya … ya da",
   "Say not only … but also with təkcə … yox and nəinki … həm də"
  ],
  "words": [
   [
    "həm də",
    "and also (second half of həm … həm də)",
    "conj"
   ],
   [
    "nə də",
    "nor (second half of nə … nə də)",
    "conj"
   ],
   [
    "ya da",
    "or (second half of ya … ya da)",
    "conj"
   ],
   [
    "təkcə",
    "only, merely",
    "adv"
   ],
   [
    "nəinki",
    "not only",
    "conj"
   ],
   [
    "savayı",
    "apart from, besides (with -dan / -dən)",
    "postp"
   ],
   [
    "məşhur",
    "famous",
    "adj"
   ],
   [
    "cəsarətli",
    "brave",
    "adj"
   ],
   [
    "axmaq",
    "stupid",
    "adj"
   ],
   [
    "soba",
    "stove",
    "n"
   ],
   [
    "odun",
    "firewood",
    "n"
   ],
   [
    "kömür",
    "coal",
    "n"
   ],
   [
    "yandırmaq",
    "to burn, to light",
    "v"
   ],
   [
    "çaşmaq",
    "to be confused",
    "v"
   ],
   [
    "kütləvi",
    "mass, large-scale",
    "adj"
   ],
   [
    "birləşdirmək",
    "to combine, to unite",
    "v"
   ]
  ],
  "grammar": {
   "title": "Paired connectors: həm, nə, ya, təkcə, nəinki",
   "summary": "Put one half of the pair before each idea: Sobamda həm odun, həm də kömür yandırıram (I burn both wood and coal in my stove).",
   "body": [
    "**həm …, həm də …** means “both … and …”. Each half stands right before the thing it joins: **Həm Tom, həm də mən bir az çaşmışdıq** (Both Tom and I were a little confused). With “and I” the verb is in the “we” form.",
    "**nə … nə də …** means “neither … nor …”. With descriptions the “is” stays positive: **Tom nə varlıdır nə də məşhur** (Tom is neither rich nor famous). When two people open the sentence, the verb can be negative: **Nə Tom, nə də Meri bunu bu gün etmək istəmir** (Neither Tom nor Mary wants to do that today).",
    "**ya …, ya da …** offers two choices: **Ya çox cəsarətlisən, ya da çox axmaqsan** (You’re either very brave or very stupid).",
    "“Not only … but also” has two patterns. **təkcə … yox, … da / də**: **O, təkcə ispanca yox, fransızca da danışır** (He speaks not only Spanish, but also French). **nəinki …, həm də …**: **O, nəinki ingiliscə, həm də almanca danışa bilir** (He can speak not only English but also German).",
    "**-dan / -dən savayı** (apart from) can also open the sentence: **Zəng etməməkdən savayı, o, həm də yarım saatdan çox gecikmişdi** (Not only did he not call, but he was also more than a half hour late)."
   ],
   "ex": [
    [
     "Sobamda həm odun, həm də kömür yandırıram.",
     "I burn both wood and coal in my stove."
    ],
    [
     "Tom nə varlıdır nə də məşhur.",
     "Tom is neither rich nor famous."
    ],
    [
     "Nə Tom, nə də Meri bunu bu gün etmək istəmir.",
     "Neither Tom nor Mary wants to do that today."
    ],
    [
     "Ya çox cəsarətlisən, ya da çox axmaqsan.",
     "You’re either very brave or very stupid."
    ],
    [
     "O, təkcə ispanca yox, fransızca da danışır.",
     "He speaks not only Spanish, but also French."
    ],
    [
     "İnternet həm kütləvi, həm də fərdlərarası kommunikasiya elementlərini özündə birləşdirir.",
     "The Internet combines elements of both mass and interpersonal communication."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: Tom is neither rich nor famous.",
     [
      "Tom nə varlıdır nə də məşhur.",
      "Tom nə varlıdır, nə də məşhurdur."
     ]
    ],
    [
     "Say in Azerbaijani: He speaks not only Spanish, but also French. (use təkcə)",
     [
      "O, təkcə ispanca yox, fransızca da danışır."
     ]
    ],
    [
     "Say in Azerbaijani to a friend: You’re either very brave or very stupid.",
     [
      "Ya çox cəsarətlisən, ya da çox axmaqsan.",
      "Sən ya çox cəsarətlisən, ya da çox axmaqsan."
     ]
    ],
    [
     "Say in Azerbaijani: I burn both wood and coal in my stove.",
     [
      "Sobamda həm odun, həm də kömür yandırıram.",
      "Mən sobamda həm odun, həm də kömür yandırıram."
     ]
    ],
    [
     "Say in Azerbaijani: He can speak not only English but also German. (use nəinki)",
     [
      "O, nəinki ingiliscə, həm də almanca danışa bilir."
     ]
    ]
   ],
   "mistake": [
    "Tom nə varlı deyil nə də məşhur deyil.",
    "Tom nə varlıdır nə də məşhur.",
    "nə … nə də already makes the description negative, so do not add deyil."
   ]
  },
  "dialogue": {
   "title": "Who can help us?",
   "lines": [
    [
     "A",
     "Tom bizə kömək edə bilər?",
     "Can Tom help us?"
    ],
    [
     "B",
     "Nə Tom, nə də Meri bunu bu gün etmək istəmir.",
     "Neither Tom nor Mary wants to do that today."
    ],
    [
     "A",
     "Bəs qardaşın? O, almanca danışır?",
     "What about your brother? Does he speak German?"
    ],
    [
     "B",
     "O, nəinki ingiliscə, həm də almanca danışa bilir.",
     "He can speak not only English but also German."
    ],
    [
     "A",
     "Onda ya ona zəng vur, ya da onunla görüş.",
     "Then either phone him or meet him."
    ],
    [
     "B",
     "Həm zəng vuracağam, həm də onunla görüşəcəyəm.",
     "I’ll both phone and meet him."
    ]
   ],
   "qs": [
    {
     "q": "Who does not want to do it today?",
     "a": [
      "Tom and Mary",
      "Neither Tom nor Mary"
     ]
    },
    {
     "q": "Which languages can the brother speak?",
     "a": [
      "English and German"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Sözünün üstündə durmaq: set phrases",
  "goal": "You can use common fixed expressions with the right endings.",
  "can": [
   "Use söz vermək, qərara gəlmək and fikrini dəyişmək",
   "Put the right case before zövq almaq and zəhləsi getmək",
   "Change the possessive inside the phrase: sözümün, sözünün"
  ],
  "words": [
   [
    "söz vermək",
    "to promise",
    "v"
   ],
   [
    "sözünün üstündə durmaq",
    "to keep one’s word",
    "phrase"
   ],
   [
    "qərara gəlmək",
    "to come to a decision",
    "v"
   ],
   [
    "fikrini dəyişmək",
    "to change one’s mind",
    "phrase"
   ],
   [
    "zövq almaq",
    "to enjoy (with -dan / -dən)",
    "v"
   ],
   [
    "zəhləsi getmək",
    "to hate, not to be able to stand (with -dan / -dən)",
    "phrase"
   ],
   [
    "yola düşmək",
    "to set off",
    "v"
   ],
   [
    "yola salmaq",
    "to see off",
    "v"
   ],
   [
    "gözdən itmək",
    "to disappear from view",
    "phrase"
   ],
   [
    "kefini pozmaq",
    "to spoil one’s mood",
    "phrase"
   ],
   [
    "başını işlətmək",
    "to use one’s head",
    "phrase"
   ],
   [
    "özünü ələ almaq",
    "to control oneself",
    "phrase"
   ],
   [
    "nəzərdən keçirmək",
    "to look over, to inspect",
    "v"
   ],
   [
    "ürək",
    "heart",
    "n"
   ],
   [
    "ortaya çıxmaq",
    "to turn out, to emerge",
    "v"
   ],
   [
    "son anda",
    "at the last moment",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Set phrases and the endings they need",
   "summary": "In many set phrases the possessive ending changes with the person: Mən həmişə sözümün üstündə dururam (I always keep my promises).",
   "body": [
    "The noun inside the phrase often belongs to someone, and its ending shows who. I keep my word: **sözümün üstündə dururam**. He keeps his word: **O həmişə sözünün üstündə durur**. In the same way: **Tom son anda fikrini dəyişdi** (Tom changed his mind at the last minute).",
    "In **zəhləsi getmək** the person who hates is the owner of the noun, and the verb stays in the third person: **Vikipediyadan zəhləm gedir** (I hate Wikipedia), **Laurinin məktəbdən zəhləsi gedir** (Laurie hates school). The hated thing takes **-dan / -dən**.",
    "**zövq almaq** also takes **-dan / -dən**, on a noun or on the **-maq** form: **Sizlə danışmaqdan zövq aldım** (I’ve enjoyed talking to you).",
    "What you promise goes in the dative of the future form: **O, mahnı oxuyacağına söz verdi** (He promised he’d sing).",
    "“Decide” has two patterns: **qərara gəldim ki** with a wish form, **Qərara gəldim ki, bu filmə baxmayım** (I’ve decided not to watch this movie), or **-maq qərarına gəldim**, **Bunu etməyə cəhd etmək qərarına gəldim** (I decided to try doing that)."
   ],
   "ex": [
    [
     "O həmişə sözünün üstündə durur.",
     "He always keeps his promises."
    ],
    [
     "Tom son anda fikrini dəyişdi.",
     "Tom changed his mind at the last minute."
    ],
    [
     "O, mahnı oxuyacağına söz verdi.",
     "He promised he’d sing."
    ],
    [
     "Sizlə danışmaqdan zövq aldım.",
     "I’ve enjoyed talking to you."
    ],
    [
     "Laurinin məktəbdən zəhləsi gedir.",
     "Laurie hates school."
    ],
    [
     "Qərara gəldim ki, bu filmə baxmayım.",
     "I’ve decided not to watch this movie."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: I always keep my promises. (use sözümün)",
     [
      "Mən həmişə sözümün üstündə dururam.",
      "Həmişə sözümün üstündə dururam."
     ]
    ],
    [
     "Say in Azerbaijani: Tom changed his mind at the last minute.",
     [
      "Tom son anda fikrini dəyişdi."
     ]
    ],
    [
     "Say in Azerbaijani: The train disappeared from view.",
     [
      "Qatar gözdən itdi."
     ]
    ],
    [
     "Say in Azerbaijani: I hate Wikipedia. (use zəhləm)",
     [
      "Vikipediyadan zəhləm gedir.",
      "Mənim Vikipediyadan zəhləm gedir."
     ]
    ],
    [
     "Say in Azerbaijani: Tom can’t control himself. (use ələ)",
     [
      "Tom özünü ələ ala bilmir."
     ]
    ],
    [
     "Say in Azerbaijani: He broke my heart. (begin with O)",
     [
      "O mənim ürəyimi qırdı.",
      "O, ürəyimi qırdı."
     ]
    ]
   ],
   "mistake": [
    "Mən məktəbdən zəhləm gedirəm.",
    "Mənim məktəbdən zəhləm gedir.",
    "The verb agrees with zəhləm, not with “I”, so it stays gedir."
   ]
  },
  "dialogue": {
   "title": "A broken promise",
   "lines": [
    [
     "A",
     "Tom gəlmədi? O, mahnı oxuyacağına söz verdi.",
     "Didn’t Tom come? He promised he’d sing."
    ],
    [
     "B",
     "Tom son anda fikrini dəyişdi.",
     "Tom changed his mind at the last minute."
    ],
    [
     "A",
     "Mən həmişə sözümün üstündə dururam.",
     "I always keep my promises."
    ],
    [
     "B",
     "Kefini pozma. Gəl filmə baxaq.",
     "Don’t be sad. Let’s watch a film."
    ],
    [
     "A",
     "Qərara gəldim ki, bu filmə baxmayım.",
     "I’ve decided not to watch this film."
    ],
    [
     "B",
     "Yaxşı. Sənlə danışmaqdan zövq aldım.",
     "OK. I’ve enjoyed talking to you."
    ]
   ],
   "qs": [
    {
     "q": "What had Tom promised?",
     "a": [
      "To sing",
      "That he would sing"
     ]
    },
    {
     "q": "What did Tom do at the last minute?",
     "a": [
      "Changed his mind",
      "He changed his mind"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Olsa da, olsa belə, bununla belə: although and even if",
  "goal": "You can admit a point and still hold your own line, within one sentence or across two.",
  "can": [
   "Say although with -sa da / -sə də: vəziyyəti stabil olsa da",
   "Say even if with -sa belə / -sə belə",
   "Open the next sentence with bununla belə"
  ],
  "words": [
   [
    "bununla belə",
    "nevertheless, however",
    "conj"
   ],
   [
    "vəziyyət",
    "situation, condition",
    "n"
   ],
   [
    "stabil",
    "stable",
    "adj"
   ],
   [
    "bölgə",
    "region",
    "n"
   ],
   [
    "yetərli",
    "sufficient",
    "adj"
   ],
   [
    "qonşu",
    "neighbour, neighbouring",
    "n"
   ],
   [
    "unutmaq",
    "to forget",
    "v"
   ],
   [
    "fırtına",
    "storm",
    "n"
   ],
   [
    "təhlükə",
    "danger, threat",
    "n"
   ],
   [
    "tərk etmək",
    "to leave, to abandon",
    "v"
   ],
   [
    "tələm-tələsik",
    "hurriedly",
    "adv"
   ],
   [
    "sürücü",
    "driver",
    "n"
   ],
   [
    "ciddi",
    "serious",
    "adj"
   ],
   [
    "yara",
    "wound, injury",
    "n"
   ],
   [
    "kənd",
    "village",
    "n"
   ],
   [
    "seçim",
    "choice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Concession: -sa da, -sa belə, bununla belə",
   "summary": "-sa da admits a fact: Prezidentin vəziyyəti stabil olsa da, bir neçə gün evdə istirahət etməlidir (Although the president’s condition is stable, he must rest at home for several days).",
   "body": [
    "The conditional **-sa / -sə** plus the separate word **da / də** means “although”. It admits something that is true: **Prezidentin vəziyyəti stabil olsa da** (his condition really is stable). With a noun or adjective use **olsa da**; “although there is no” is **olmasa da**.",
    "**-sa belə / -sə belə** means “even if”. The main point holds in spite of everything: **Səsin batsa belə oxumağa davam et** (Don’t stop singing even if you get hoarse). It can be negative too: **faydası olmasa belə** (even if it has no benefit).",
    "**Bununla belə** stands at the head of a new sentence, with a comma, and answers the sentence before it: **Bununla belə, sürücü başından ciddi yara aldı** (However, the driver sustained serious injuries to the head).",
    "You already know **baxmayaraq**, which needs a dative before it. **-sa da** needs no case ending: it goes straight on the verb, as in **olsa da**."
   ],
   "ex": [
    [
     "Prezidentin vəziyyəti stabil olsa da, bir neçə gün evdə istirahət etməlidir.",
     "Although the president’s condition is stable, he must rest at home for several days."
    ],
    [
     "Səsin batsa belə oxumağa davam et.",
     "Don’t stop singing even if you get hoarse."
    ],
    [
     "Bölgələrin bəzilərində suyu 1 dəqiqə qaynatmaq yetərli olsa da, digərlərində bu bir neçə dəqiqə çəkə bilər.",
     "Although in some regions boiling water for 1 minute is enough, in others it can take several minutes."
    ],
    [
     "Bununla belə, sürücü başından ciddi yara aldı.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Cənubi Afrika səyahət etmək üçün stabil ölkə olsa da, unutmayın ki, ona qonşu ölkələr belə deyil.",
     "Although South Africa is a stable country to travel in, remember that its neighbouring countries are not."
    ],
    [
     "Fırtına təhlükəsi olmasa da, bölgə əhalisi iş yerlərini və evlərini tələm-tələsik tərk edirdi.",
     "Although there was no storm threat, the people of the region were hurriedly leaving their workplaces and homes."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani to a friend: Don’t stop singing even if you get hoarse. (begin with Səsin, use davam et)",
     [
      "Səsin batsa belə oxumağa davam et."
     ]
    ],
    [
     "Say in Azerbaijani: However, the driver sustained serious injuries to the head. (use başından ciddi yara aldı)",
     [
      "Bununla belə, sürücü başından ciddi yara aldı."
     ]
    ],
    [
     "Complete with “although it is stable”: Prezidentin vəziyyəti …, bir neçə gün evdə istirahət etməlidir.",
     [
      "stabil olsa da"
     ]
    ],
    [
     "Complete with “although there was no”: Fırtına təhlükəsi …, bölgə əhalisi evlərini tərk edirdi.",
     [
      "olmasa da"
     ]
    ],
    [
     "Say in Azerbaijani: Although my flat is small, I like it. (begin with Mənzilim, end with ondan xoşum gəlir)",
     [
      "Mənzilim kiçik olsa da, ondan xoşum gəlir."
     ]
    ]
   ],
   "mistake": [
    "Mənzilim kiçik olsada, ondan xoşum gəlir.",
    "Mənzilim kiçik olsa da, ondan xoşum gəlir.",
    "This da / də is written as a separate word."
   ]
  },
  "dialogue": {
   "title": "City or village?",
   "lines": [
    [
     "A",
     "Kənddə yaşamaq istəyirsən?",
     "Do you want to live in a village?"
    ],
    [
     "B",
     "Bəli. Maaşım az olsa belə, kənddə yaşamaq istəyirəm.",
     "Yes. Even if my salary is low, I want to live in a village."
    ],
    [
     "A",
     "Kənd sakit olsa da, orada iş tapmaq çətindir.",
     "Although a village is quiet, it’s hard to find work there."
    ],
    [
     "B",
     "Düzdür. Bununla belə, şəhərdə qiymətlər yüksəkdir.",
     "True. Nevertheless, prices are high in the city."
    ],
    [
     "A",
     "Mənzilim kiçik olsa da, ondan xoşum gəlir.",
     "Although my flat is small, I like it."
    ],
    [
     "B",
     "Yaxşı, bu sənin seçimindir.",
     "Well, that’s your choice."
    ]
   ],
   "qs": [
    {
     "q": "What does A say is hard in a village?",
     "a": [
      "Finding work",
      "To find work"
     ]
    },
    {
     "q": "What does B say about the city?",
     "a": [
      "Prices are high",
      "It is expensive"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Is it better to live in a big city or in a small place? Write 120–150 words, admitting the other side’s good points before you give your own view.",
   "sub": "At least two sentences with olsa da or olmasa da, one with olsa belə, one with bununla belə, and a clear conclusion.",
   "use": [
    "bununla belə",
    "kənd",
    "seçim"
   ],
   "model": [
    "Böyük şəhərdə yaşamaq çox maraqlı olsa da, bu həyat hamı üçün yaxşı deyil. Bir tərəfdən, şəhərdə iş tapmaq daha asandır. Burada xəstəxanalar, kitabxanalar və böyük mağazalar var. Digər tərəfdən, şəhərdə qiymətlər yüksəkdir və küçələrdə həmişə çoxlu maşın olur. Mən on ildir ki, böyük şəhərdə yaşayıram. Mənzilim kiçik olsa da, ondan xoşum gəlir. Bununla belə, bəzən sakit bir yerdə yaşamaq istəyirəm. Valideynlərim kiçik bir yerdə yaşayırlar. Bu kənd şəhərdən uzaq deyil. Onların çox pulu olmasa da, həyatları sakitdir. Orada hava təmizdir və insanlar bir-birini yaxşı tanıyır. Lakin orada iş tapmaq çətindir, buna görə də bir çox insan şəhərə gedir. Mənim fikrimcə, ən yaxşı seçim şəhərə yaxın, kiçik bir yerdə yaşamaqdır. Maaşım az olsa belə, mən belə bir həyata üstünlük verərdim. Qısası, hər yerin yaxşı və pis tərəfləri var, buna görə də hər kəs öz seçimini etməlidir.",
    "It admits real facts with olsa da and olmasa da, keeps olsa belə for a price the writer would accept, and turns the argument with bununla belə and lakin."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Müharibə sona çatmışdı: moving around in the past",
  "goal": "You can tell a story that looks back to earlier events and forward to what was about to happen.",
  "can": [
   "Step back in time with -mışdı: artıq yorulmuşdum",
   "Say what nearly happened with az qala … -acaqdı",
   "Describe what someone was wearing with geyinmişdi"
  ],
  "words": [
   [
    "az qala",
    "almost, nearly",
    "adv"
   ],
   [
    "yorulmaq",
    "to get tired",
    "v"
   ],
   [
    "gecikmək",
    "to be late",
    "v"
   ],
   [
    "qayıtmaq",
    "to return, to come back",
    "v"
   ],
   [
    "sona çatmaq",
    "to come to an end",
    "v"
   ],
   [
    "çəkmək",
    "to last; to pull; to draw",
    "v"
   ],
   [
    "başlamaq",
    "to begin",
    "v"
   ],
   [
    "sındırmaq",
    "to break (something)",
    "v"
   ],
   [
    "yük maşını",
    "truck, lorry",
    "n"
   ],
   [
    "geyinmək",
    "to put on, to wear",
    "v"
   ],
   [
    "tünd",
    "dark (of colours)",
    "adj"
   ],
   [
    "müttəfiq",
    "ally",
    "n"
   ],
   [
    "düşmən",
    "enemy",
    "n"
   ],
   [
    "əvvəlki",
    "previous, former",
    "adj"
   ],
   [
    "daş",
    "stone",
    "n"
   ],
   [
    "dərə",
    "valley",
    "n"
   ]
  ],
  "grammar": {
   "title": "Shifting time in a story: -mışdı and -acaqdı",
   "summary": "-mışdı goes one step further back than the story: Müharibə sona çatmışdı (The war had ended).",
   "body": [
    "The main events of a story are in **-dı**. For what had already happened before them, use **-mış / -miş / -muş / -müş** and then **-dı / -di / -du / -dü**: **Müharibə dörd il çəkmişdi** (The war had lasted four years). The person ending comes last: **Mən artıq yorulmuşdum** (I was already tired).",
    "The passive works the same way: **Mağazanın pəncərəsi daşla sındırılmışdı** (The shop window was broken by a stone).",
    "With geyinmək, this form gives the state at that moment, where English has “was wearing”: **O, tünd qəhvəyi ayaqqabı geyinmişdi** (She was wearing dark brown shoes).",
    "**-acaqdı / -əcəkdi** looks forward from a past moment to something that was going to happen. With **az qala** it nearly happened: **Məni az qala yük maşını vuracaqdı** (I was nearly run over by a truck). The past continuous also works: **Tom az qala ölürdü** (Tom almost died)."
   ],
   "ex": [
    [
     "Müharibə sona çatmışdı.",
     "The war had ended."
    ],
    [
     "Mən artıq yorulmuşdum.",
     "I was already tired."
    ],
    [
     "O, tünd qəhvəyi ayaqqabı geyinmişdi.",
     "She was wearing dark brown shoes."
    ],
    [
     "Mağazanın pəncərəsi daşla sındırılmışdı.",
     "The shop window was broken by a stone."
    ],
    [
     "Məni az qala yük maşını vuracaqdı.",
     "I was nearly run over by a truck."
    ],
    [
     "Müharibə bitdikdən 2 il sonra əvvəlki müttəfiqlər artıq düşmən idi və Soyuq Müharibə başlamışdı.",
     "Two years after the war ended, the former allies were already enemies and the Cold War had begun."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: The war had ended. (use sona)",
     [
      "Müharibə sona çatmışdı."
     ]
    ],
    [
     "Say in Azerbaijani: The war had lasted four years.",
     [
      "Müharibə dörd il çəkmişdi."
     ]
    ],
    [
     "Say in Azerbaijani: I was already tired. (use yorulmaq)",
     [
      "Mən artıq yorulmuşdum.",
      "Artıq yorulmuşdum."
     ]
    ],
    [
     "Say in Azerbaijani to a friend: Why were you late this morning? (use gecikmək)",
     [
      "Bu səhər niyə gecikmişdin?",
      "Niyə bu səhər gecikmişdin?"
     ]
    ],
    [
     "Say in Azerbaijani: I was nearly run over by a truck. (begin with Məni)",
     [
      "Məni az qala yük maşını vuracaqdı."
     ]
    ]
   ],
   "mistake": [
    "Mən artıq yorulmuşamdı.",
    "Mən artıq yorulmuşdum.",
    "The order is -muş, then -du, then the person ending -m."
   ]
  },
  "dialogue": {
   "title": "A bad morning",
   "lines": [
    [
     "A",
     "Bu səhər niyə gecikmişdin?",
     "Why were you late this morning?"
    ],
    [
     "B",
     "Məni az qala yük maşını vuracaqdı.",
     "I was nearly run over by a truck."
    ],
    [
     "A",
     "Nə oldu? Sürücü dayandı?",
     "What happened? Did the driver stop?"
    ],
    [
     "B",
     "Bəli, amma mən çox qorxmuşdum.",
     "Yes, but I was very frightened."
    ],
    [
     "A",
     "Sürücünü tanıyırsan?",
     "Do you know the driver?"
    ],
    [
     "B",
     "Xeyr. O, tünd qəhvəyi palto geyinmişdi.",
     "No. He was wearing a dark brown coat."
    ]
   ],
   "qs": [
    {
     "q": "What nearly happened to B?",
     "a": [
      "A truck nearly hit them",
      "Nearly run over by a truck"
     ]
    },
    {
     "q": "What was the driver wearing?",
     "a": [
      "A dark brown coat",
      "A coat"
     ]
    }
   ]
  },
  "text": {
   "title": "Müharibədən sonra",
   "kind": "Story",
   "paras": [
    [
     "Müharibə sona çatmışdı. Müharibə dörd il çəkmişdi. Tom evə qayıtdı, amma şəhər artıq dəyişmişdi.",
     "The war had ended. The war had lasted four years. Tom returned home, but the city had already changed."
    ],
    [
     "Dərə duman içində görünməz olmuşdu. Mağazanın pəncərəsi daşla sındırılmışdı. Tom artıq yorulmuşdu, amma dayanmadı.",
     "The valley was hidden from view in the mist. The shop window had been broken by a stone. Tom was already tired, but he did not stop."
    ],
    [
     "Yolda onu az qala yük maşını vuracaqdı. Nəhayət, o, evə çatdı. Anası dörd il onu gözləmişdi.",
     "On the road a truck nearly hit him. Finally he reached home. His mother had waited for him for four years."
    ]
   ],
   "qs": [
    {
     "q": "How long had the war lasted?",
     "a": [
      "Four years"
     ]
    },
    {
     "q": "What had happened to the shop window?",
     "a": [
      "It had been broken by a stone",
      "It was broken",
      "Broken by a stone"
     ]
    },
    {
     "q": "Who had waited for Tom?",
     "a": [
      "His mother"
     ]
    }
   ]
  }
 }
]);
