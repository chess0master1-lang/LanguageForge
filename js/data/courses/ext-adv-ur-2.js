import { advBlock } from './_adv.js';

// Urdu B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UR_2 = advBlock('ur', 34, [
 {
  "level": "A1",
  "title": "نہیں: saying no",
  "goal": "Say that something is not so, with ہے, with a verb and with possession, using نہیں.",
  "can": [
   "I can say وہ ڈاکٹر نہیں ہے and یہ صحیح جواب نہیں ہے.",
   "I can say میرے پاس زیادہ وقت نہیں ہے.",
   "I can say میں اسکول جانا نہیں چاہتا ہوں and مجھے نہیں معلوم."
  ],
  "words": [
   [
    "نہیں",
    "no, not",
    "adv",
    "nahī̃"
   ],
   [
    "صحیح",
    "right, correct",
    "adj",
    "sahīh"
   ],
   [
    "جواب",
    "answer",
    "n",
    "javāb"
   ],
   [
    "وقت",
    "time",
    "n",
    "vaqt"
   ],
   [
    "اسکول",
    "school",
    "n",
    "iskūl"
   ],
   [
    "مادری زبان",
    "mother tongue",
    "n",
    "mādrī zubān"
   ],
   [
    "دیر",
    "delay, lateness",
    "n",
    "der"
   ],
   [
    "انگریزی",
    "English",
    "n",
    "aṅgrezī"
   ]
  ],
  "grammar": {
   "title": "Negation with نہیں",
   "summary": "نہیں comes before ہے to deny: وہ ڈاکٹر نہیں ہے means “He is not a doctor”.",
   "body": [
    "To say that something is not so, put **نہیں** before the form of **ہونا**: **وہ ڈاکٹر نہیں ہے** (“He is not a doctor”), **یہ صحیح جواب نہیں ہے** (“That’s not the right answer”) and **انگریزی میری مادری زبان نہیں ہے** (“English is not my mother tongue”).",
    "The same word denies having something: **میرے پاس زیادہ وقت نہیں ہے** (“I do not have much time”) and **میرے دوست نہیں ہیں** (“I don’t have friends”). Only the form of ہونا changes (**ہے**, **ہیں**), not نہیں.",
    "With a verb, **نہیں** comes just before the helping verb: **میں اسکول جانا نہیں چاہتا ہوں** (“I don’t want to go to school”) and **ٹام خوش نہیں لگ رہا** (“Tom looks unhappy”).",
    "“I don’t know” can be built two ways: **مجھے معلوم نہیں ہے** and the shorter **مجھے نہیں معلوم**. **ابھی بھی دیر نہیں ہوئی** (“It’s never too late”) shows نہیں with a past form."
   ],
   "ex": [
    [
     "وہ ڈاکٹر نہیں ہے۔",
     "vo ḍākṭar nahī̃ hai. — He is not a doctor."
    ],
    [
     "یہ صحیح جواب نہیں ہے۔",
     "yah saḥīḥ javāb nahī̃ hai. — That's not the right answer."
    ],
    [
     "میرے پاس زیادہ وقت نہیں ہے۔",
     "mere pās zyādah vaqt nahī̃ hai. — I do not have much time."
    ],
    [
     "میں اسکول جانا نہیں چاہتا ہوں۔",
     "maĩ iskūl jānā nahī̃ chāhtā hū̃. — I don't want to go to school."
    ],
    [
     "مجھے معلوم نہیں ہے۔",
     "mujhe ma'lūm nahī̃ hai. — I don't know."
    ],
    [
     "انگریزی میری مادری زبان نہیں ہے۔",
     "angrezī merī mādrī zabān nahī̃ hai. — English is not my mother tongue."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: He is not a doctor.",
     [
      "وہ ڈاکٹر نہیں ہے۔"
     ]
    ],
    [
     "Say in Urdu: That's not the right answer.",
     [
      "یہ صحیح جواب نہیں ہے۔"
     ]
    ],
    [
     "Say in Urdu: I do not have much time.",
     [
      "میرے پاس زیادہ وقت نہیں ہے۔"
     ]
    ],
    [
     "Say in Urdu: I don't want to go to school.",
     [
      "میں اسکول جانا نہیں چاہتا ہوں۔"
     ]
    ],
    [
     "Say in Urdu: I don't have friends.",
     [
      "میرے دوست نہیں ہیں۔"
     ]
    ],
    [
     "Say in Urdu: Tom looks unhappy.",
     [
      "ٹام خوش نہیں لگ رہا۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "نہیں!",
   "lines": [
    [
     "A",
     "میں اسکول جانا نہیں چاہتا ہوں۔",
     "maĩ iskūl jānā nahī̃ chāhtā hū̃. — I don't want to go to school."
    ],
    [
     "B",
     "مجھے نہیں معلوم۔",
     "mujhe nahī̃ ma'lūm. — I don't know."
    ],
    [
     "A",
     "میرے پاس زیادہ وقت نہیں ہے۔",
     "mere pās zyādah vaqt nahī̃ hai. — I do not have much time."
    ],
    [
     "B",
     "یہ صحیح جواب نہیں ہے۔",
     "yah saḥīḥ javāb nahī̃ hai. — That's not the right answer."
    ],
    [
     "A",
     "ابھی بھی دیر نہیں ہوئی۔",
     "abhī bhī der nahī̃ huī. — It's never too late."
    ],
    [
     "B",
     "ٹام خوش نہیں لگ رہا۔",
     "ṭām khush nahī̃ lag rahā. — Tom looks unhappy."
    ]
   ],
   "qs": [
    {
     "q": "What does the first speaker not want to do?",
     "a": [
      "go to school"
     ]
    },
    {
     "q": "What is said not to be too late?",
     "a": [
      "it is not too late",
      "now"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Urdu using نہیں: say what you do not know, what you do not have and what you do not want.",
   "sub": "Uses نہیں before ہے or before the verb in every sentence.",
   "use": [
    "نہیں",
    "وقت"
   ],
   "model": [
    "مجھے معلوم نہیں ہے۔ میرے پاس زیادہ وقت نہیں ہے۔ میرے دوست نہیں ہیں۔ میں اسکول جانا نہیں چاہتا ہوں۔",
    "Each sentence puts نہیں before the verb or before ہے / ہیں."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: آپ, تم and تو",
  "goal": "Choose between آپ, تم and تو and make the verb agree with the one you choose.",
  "can": [
   "I can ask a respected person آپ کیسی ہیں؟ and a friend تم کیسی ہو؟",
   "I can ask politely آپ کیا کھانا پسند کریں گے؟",
   "I can recognise the closest form تو نے … and تجھے."
  ],
  "words": [
   [
    "آپ",
    "you (polite)",
    "pron",
    "āp"
   ],
   [
    "تم",
    "you (familiar)",
    "pron",
    "tum"
   ],
   [
    "تو",
    "you (closest)",
    "pron",
    "to"
   ],
   [
    "تجھے",
    "to you (closest)",
    "pron",
    "tujhe"
   ],
   [
    "تمہیں",
    "to you (familiar)",
    "pron",
    "tumhẽ"
   ],
   [
    "کیسی",
    "how (feminine)",
    "adv",
    "kaisī"
   ],
   [
    "پیسے",
    "money",
    "n",
    "paise"
   ],
   [
    "تیرنا",
    "to swim",
    "v",
    "tairnā"
   ]
  ],
  "grammar": {
   "title": "Register: three words for “you”",
   "summary": "آپ takes plural verb forms and تم takes familiar ones: آپ کیسی ہیں؟ against تم کیسی ہو؟.",
   "body": [
    "Urdu has three words for “you”. The respectful **آپ** takes the plural verb: **آپ کیسی ہیں؟** (“How are you?”). The familiar **تم** takes **ہو**: **تم کیسی ہو؟** (“How are you?”). The English is the same, but the verb form shows which register the speaker chose.",
    "The object forms differ too. With آپ: **آپ کو پیسے چاہیئے؟** (“Do you want money?”); with تم: **تمہیں پیسے چاہیئے؟** (“Do you want money?”). The future shows the same split: **آپ کیا کھانا پسند کریں گے؟** against **تم کیا کھانا پسند کرو گے؟** (both “What would you like to eat?”).",
    "The past tense with **نے** keeps the same pairing: **آپ نے کیا کہا؟** and **تم نے کیا کہا؟** (“What did you say?”). A third form, **تو**, with **تجھے**, appears in sentences like **تو نے جواب کیوں نہیں دیا؟** (“Why didn’t you answer?”) and **میں تجھے اپنے پاس چاہتا ہوں** (“I want you near me”); the sentence **آپ نے جواب کیوں نہیں دیا؟** says the same thing in the respectful form.",
    "For a new acquaintance, an older person or a stranger, choose **آپ**. Use **تم** with friends and people of your own age, and recognise **تو** when you meet it, but do not use it until you know the speaker well."
   ],
   "ex": [
    [
     "آپ کیسی ہیں؟",
     "āp kaisī ha͠i? — How are you?"
    ],
    [
     "تم کیسی ہو؟",
     "tum kaisī ho? — How are you?"
    ],
    [
     "آپ کو پیسے چاہیئے؟",
     "āp ko paise chāhiye? — Do you want money?"
    ],
    [
     "تمہیں پیسے چاہیئے؟",
     "tumhẽ paise chāhiye? — Do you want money?"
    ],
    [
     "آپ کیا کھانا پسند کریں گے؟",
     "āp kyā khānā pasand karẽge? — What would you like to eat?"
    ],
    [
     "تم کیا کھانا پسند کرو گے؟",
     "tum kyā khānā pasand karoge? — What would you like to eat?"
    ]
   ],
   "drills": [
    [
     "Ask a respected woman in Urdu: How are you?",
     [
      "آپ کیسی ہیں؟"
     ]
    ],
    [
     "Ask a young friend (a girl) in Urdu: How are you?",
     [
      "تم کیسی ہو؟"
     ]
    ],
    [
     "Ask a guest politely in Urdu: What would you like to eat?",
     [
      "آپ کیا کھانا پسند کریں گے؟"
     ]
    ],
    [
     "Ask a close friend in Urdu: What would you like to eat?",
     [
      "تم کیا کھانا پسند کرو گے؟"
     ]
    ],
    [
     "Ask a stranger in Urdu: Do you want money?",
     [
      "آپ کو پیسے چاہیئے؟"
     ]
    ],
    [
     "Ask your friend in Urdu: Do you want money?",
     [
      "تمہیں پیسے چاہیئے؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "آپ اور تم",
   "lines": [
    [
     "A",
     "آپ کیسی ہیں؟",
     "āp kaisī ha͠i? — How are you?"
    ],
    [
     "B",
     "تم کیسی ہو؟",
     "tum kaisī ho? — How are you?"
    ],
    [
     "A",
     "آپ کیا کھانا پسند کریں گے؟",
     "āp kyā khānā pasand karẽge? — What would you like to eat?"
    ],
    [
     "B",
     "تم کیا کھانا پسند کرو گے؟",
     "tum kyā khānā pasand karoge? — What would you like to eat?"
    ],
    [
     "A",
     "آپ کا نام کیا ہے؟",
     "āp kā nām kyā hai? — What is your name?"
    ],
    [
     "B",
     "آپ نے کیا کہا؟",
     "āp ne kyā kahā? — What did you say?"
    ]
   ],
   "qs": [
    {
     "q": "Which line is addressed to a friend?",
     "a": [
      "the second one",
      "the line with تم"
     ]
    },
    {
     "q": "What does the last speaker ask about?",
     "a": [
      "what was said",
      "what you said"
     ]
    }
   ]
  },
  "text": {
   "title": "تین طرح کے سوال",
   "kind": "Story",
   "paras": [
    [
     "آپ کیسی ہیں؟ آپ کیا کھانا پسند کریں گے؟",
     "āp kaisī ha͠i? āp kyā khānā pasand karẽge? — How are you? What would you like to eat?"
    ],
    [
     "تم کیسی ہو؟ تم کیا کھانا پسند کرو گے؟",
     "tum kaisī ho? tum kyā khānā pasand karoge? — How are you? What would you like to eat?"
    ],
    [
     "آپ کو پیسے چاہیئے؟ تمہیں پیسے چاہیئے؟",
     "āp ko paise chāhiye? tumhẽ paise chāhiye? — Do you want money? Do you want money?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses the respectful آپ with a verb in ہیں?",
     "a": [
      "the first one"
     ]
    },
    {
     "q": "What is asked in the last paragraph?",
     "a": [
      "whether you want money",
      "do you want money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five questions in Urdu: ask a respected woman how she is and what she would like to eat, then ask a friend the same.",
   "sub": "Uses آپ with ہیں and کریں گے, and تم with ہو and کرو گے.",
   "use": [
    "آپ",
    "تم"
   ],
   "model": [
    "آپ کیسی ہیں؟ آپ کیا کھانا پسند کریں گے؟ آپ کا نام کیا ہے؟ تم کیسی ہو؟ تم کیا کھانا پسند کرو گے؟",
    "The model uses the respectful آپ with the elder and تم with the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older woman for the first time and ask how she is.",
    "criteria": [
     "Uses the pronoun آپ",
     "Uses the verb ہیں"
    ],
    "model": [
     "آپ کیسی ہیں؟",
     "āp kaisī ha͠i? — How are you?"
    ],
    "evidence": [
     "آپ کیسی ہیں؟",
     "āp kaisī ha͠i? — How are you?"
    ]
   },
   {
    "prompt": "You ask a girl of your own age whom you know well how she is.",
    "criteria": [
     "Uses the pronoun تم",
     "Uses the verb ہو"
    ],
    "model": [
     "تم کیسی ہو؟",
     "tum kaisī ho? — How are you?"
    ],
    "evidence": [
     "تم کیسی ہو؟",
     "tum kaisī ho? — How are you?"
    ]
   },
   {
    "prompt": "You are a host and ask a guest what he would like to eat.",
    "criteria": [
     "Uses the pronoun آپ",
     "Uses کریں گے"
    ],
    "model": [
     "آپ کیا کھانا پسند کریں گے؟",
     "āp kyā khānā pasand karẽge? — What would you like to eat?"
    ],
    "evidence": [
     "آپ کیا کھانا پسند کریں گے؟",
     "āp kyā khānā pasand karẽge? — What would you like to eat?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: صاحب, صاحبہ, محترمہ and جناب",
  "goal": "Address and refer to people with titles: صاحب, صاحبہ, محترمہ and جناب.",
  "can": [
   "I can address a man as جناب: آپ کیا پینے چاہتے ہیں، جناب؟",
   "I can address a woman as صاحبہ.",
   "I can refer to Mr. X as X صاحب and to Mrs. X as محترمہ X."
  ],
  "words": [
   [
    "صاحب",
    "Mr, sir",
    "n",
    "sāhib"
   ],
   [
    "صاحبہ",
    "Miss, madam",
    "n",
    "sāhiba"
   ],
   [
    "محترمہ",
    "Mrs, Miss (respectful)",
    "n",
    "muhtarma"
   ],
   [
    "جناب",
    "sir",
    "n",
    "janāb"
   ],
   [
    "خیال",
    "opinion, thought",
    "n",
    "xayāl"
   ],
   [
    "والدہ",
    "mother",
    "n",
    "vālida"
   ],
   [
    "تیراکی",
    "swimming",
    "n",
    "tairākī"
   ],
   [
    "سٹیشن",
    "station",
    "n",
    "sṭeshan"
   ],
   [
    "ای میل",
    "email",
    "n",
    "ī mel"
   ],
   [
    "اڈریس",
    "address",
    "n",
    "aḍres"
   ],
   [
    "گیٹ",
    "gate",
    "n",
    "geṭ"
   ]
  ],
  "grammar": {
   "title": "Register: titles and forms of address",
   "summary": "A title follows a man’s name in یاماڈا صاحب and goes before a woman’s in محترمہ کینڈا.",
   "body": [
    "In polite speech people are named with a title. For a man, **صاحب** follows the name: **میں نے یاماڈا صاحب کو آج صبح شکنجو سٹیشن پہ دیکھا** (“I saw Mr. Yamada at Shinjuku Station this morning”), **ہیرایامہ صاحب بہت اچھے استاد ہے** (“Mr. Hirayama is a very good teacher”) and **ولڈر صاحب نے مجھے تمھارا ای میل اڈریس دیا تھا** (“Mr. Wilder gave me your email address”).",
    "For a woman, **محترمہ** comes before the name: **محترمہ کینڈا اچھی تیراکی کر لیتی ہے** (“Miss Kanda can swim well”) and **یہ محترمہ لی ہے، سوزن کی والدہ، لندن میں** (“It is Mrs. Lee, Susan’s mother, in London”). **صاحبہ** follows the name, as **صاحب** does: **آپ کا کیا خیال ہے، ویسٹ صاحبہ؟** (“What do you think, Miss West?”).",
    "To address a man directly use **جناب** with the respectful **آپ**: **آپ کیا پینے چاہتے ہیں، جناب؟** (“What would you like to drink, sir?”). The formal register pairs a title with آپ and the plural verb (**چاہتے ہیں**).",
    "A title can also name a person you are talking about while speaking familiarly to the listener: **کیا تم بینگلی صاحب کو جانتے ہو؟** (“Do you know Mr. Bingley?”) uses **تم** for the listener but still gives Mr. Bingley his title. When addressing someone directly, the title closes the sentence, as with **جناب** and **ویسٹ صاحبہ** above."
   ],
   "ex": [
    [
     "آپ کیا پینے چاہتے ہیں، جناب؟",
     "āp kyā pīne chāhte ha͠i, janāb? — What would you like to drink, sir?"
    ],
    [
     "آپ کا کیا خیال ہے، ویسٹ صاحبہ؟",
     "āp kā kyā khayāl hai, vesṭ ṣāḥiba? — What do you think, Miss West?"
    ],
    [
     "محترمہ کینڈا اچھی تیراکی کر لیتی ہے۔",
     "muḥtarama kenḍā achhī tairākī kar letī hai. — Miss Kanda can swim well."
    ],
    [
     "میں نے یاماڈا صاحب کو آج صبح شکنجو سٹیشن پہ دیکھا۔",
     "maĩ ne yāmāḍā ṣāḥib ko āj subah shaknjū sṭeshan pe dekhā. — I saw Mr. Yamada at Shinjuku Station this morning."
    ],
    [
     "کیا تم بینگلی صاحب کو جانتے ہو؟",
     "kyā tum bengalī ṣāḥib ko jānte ho? — Do you know Mr. Bingley?"
    ],
    [
     "ہیرایامہ صاحب بہت اچھے استاد ہے۔",
     "hirāyāmah ṣāḥib bahut achhe ustād hai. — Mr. Hirayama is a very good teacher."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: What would you like to drink, sir.",
     [
      "آپ کیا پینے چاہتے ہیں، جناب؟"
     ]
    ],
    [
     "Say in Urdu: What do you think, Miss West.",
     [
      "آپ کا کیا خیال ہے، ویسٹ صاحبہ؟"
     ]
    ],
    [
     "Say in Urdu: Miss Kanda can swim well.",
     [
      "محترمہ کینڈا اچھی تیراکی کر لیتی ہے۔"
     ]
    ],
    [
     "Say in Urdu: I saw Mr. Yamada at Shinjuku Station this morning.",
     [
      "میں نے یاماڈا صاحب کو آج صبح شکنجو سٹیشن پہ دیکھا۔"
     ]
    ],
    [
     "Say in Urdu: Do you know Mr. Bingley.",
     [
      "کیا تم بینگلی صاحب کو جانتے ہو؟"
     ]
    ],
    [
     "Say in Urdu: Mr. Hirayama is a very good teacher.",
     [
      "ہیرایامہ صاحب بہت اچھے استاد ہے۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "جناب اور صاحبہ",
   "lines": [
    [
     "A",
     "آپ کیا پینے چاہتے ہیں، جناب؟",
     "āp kyā pīne chāhte ha͠i, janāb? — What would you like to drink, sir?"
    ],
    [
     "B",
     "ولڈر صاحب نے مجھے تمھارا ای میل اڈریس دیا تھا۔",
     "valḍar ṣāḥib ne mujhe tumhārā ī-mel aḍres diyā thā. — Mr. Wilder gave me your email address."
    ],
    [
     "A",
     "آپ کا کیا خیال ہے، ویسٹ صاحبہ؟",
     "āp kā kyā khayāl hai, vesṭ ṣāḥiba? — What do you think, Miss West?"
    ],
    [
     "B",
     "ہیرایامہ صاحب بہت اچھے استاد ہے۔",
     "hirāyāmah ṣāḥib bahut achhe ustād hai. — Mr. Hirayama is a very good teacher."
    ],
    [
     "A",
     "میں نے یاماڈا صاحب کو آج صبح شکنجو سٹیشن پہ دیکھا۔",
     "maĩ ne yāmāḍā ṣāḥib ko āj subah shaknjū sṭeshan pe dekhā. — I saw Mr. Yamada at Shinjuku Station this morning."
    ],
    [
     "B",
     "محترمہ کینڈا اچھی تیراکی کر لیتی ہے۔",
     "muḥtarama kenḍā achhī tairākī kar letī hai. — Miss Kanda can swim well."
    ]
   ],
   "qs": [
    {
     "q": "Who gave the email address?",
     "a": [
      "Mr. Wilder"
     ]
    },
    {
     "q": "Where was Mr. Yamada seen?",
     "a": [
      "at Shinjuku Station",
      "at the station"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You serve a drink to a gentleman at a formal dinner and ask what he would like to drink.",
    "criteria": [
     "Uses the pronoun آپ",
     "Addresses him as جناب"
    ],
    "model": [
     "آپ کیا پینے چاہتے ہیں، جناب؟",
     "āp kyā pīne chāhte ha͠i, janāb? — What would you like to drink, sir?"
    ],
    "evidence": [
     "آپ کیا پینے چاہتے ہیں، جناب؟",
     "āp kyā pīne chāhte ha͠i, janāb? — What would you like to drink, sir?"
    ]
   },
   {
    "prompt": "You ask the opinion of Miss West in a meeting.",
    "criteria": [
     "Uses the pronoun آپ",
     "Ends with the title صاحبہ"
    ],
    "model": [
     "آپ کا کیا خیال ہے، ویسٹ صاحبہ؟",
     "āp kā kyā khayāl hai, vesṭ ṣāḥiba? — What do you think, Miss West?"
    ],
    "evidence": [
     "آپ کا کیا خیال ہے، ویسٹ صاحبہ؟",
     "āp kā kyā khayāl hai, vesṭ ṣāḥiba? — What do you think, Miss West?"
    ]
   },
   {
    "prompt": "You tell a colleague that you saw Mr. Yamada at the station this morning.",
    "criteria": [
     "Names him with صاحب",
     "Uses میں نے"
    ],
    "model": [
     "میں نے یاماڈا صاحب کو آج صبح شکنجو سٹیشن پہ دیکھا۔",
     "maĩ ne yāmāḍā ṣāḥib ko āj subah shaknjū sṭeshan pe dekhā. — I saw Mr. Yamada at Shinjuku Station this morning."
    ],
    "evidence": [
     "میں نے یاماڈا صاحب کو آج صبح شکنجو سٹیشن پہ دیکھا۔",
     "maĩ ne yāmāḍā ṣāḥib ko āj subah shaknjū sṭeshan pe dekhā. — I saw Mr. Yamada at Shinjuku Station this morning."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: برائے مہربانی, کیجیے and فرمائیے",
  "goal": "Make courteous requests with برائے مہربانی and the کیجیے forms, and tell them from the familiar imperative.",
  "can": [
   "I can ask politely: برائے مہربانی ایک منٹ انتظار کیجئیے!",
   "I can apologise with معاف کیجیے.",
   "I can tell the polite کیجیے forms from the familiar command بتادو."
  ],
  "words": [
   [
    "برائے مہربانی",
    "please",
    "phrase",
    "barā'e mehrbānī"
   ],
   [
    "براہ کرم",
    "kindly",
    "phrase",
    "barāh karam"
   ],
   [
    "معاف کیجیے",
    "excuse me",
    "phrase",
    "māf kījiye"
   ],
   [
    "انتظار",
    "wait",
    "n",
    "intizār"
   ],
   [
    "منٹ",
    "minute",
    "n",
    "minaṭ"
   ],
   [
    "واپسی",
    "return",
    "n",
    "vāpsī"
   ],
   [
    "فیصلہ",
    "decision",
    "n",
    "faisla"
   ],
   [
    "پھولوں",
    "flowers (oblique)",
    "n",
    "phūlõ"
   ],
   [
    "شرمندہ",
    "ashamed",
    "adj",
    "sharmindah"
   ],
   [
    "مذاق",
    "joke",
    "n",
    "mazāq"
   ]
  ],
  "grammar": {
   "title": "Register: courteous requests",
   "summary": "Formal requests open with برائے مہربانی and end in کیجیے or دیجیے: برائے مہربانی ایک منٹ انتظار کیجئیے!",
   "body": [
    "A formal request opens with **برائے مہربانی** or **براہ کرم** (“please”) and uses the courteous imperative, which ends in **-یے**: **برائے مہربانی ایک منٹ انتظار کیجئیے!** (“Wait a minute, please!”), **برائے مہربانی پھولوں کو پانی دیجیئے** (“Please water the flowers”).",
    "A softer, more formal form ends in **-گا**: **براہ کرم مجھے آٹھ بجے فون کر کے اٹھا دیجیے گا** (“Please give me a wake-up call at eight o’clock”) and **برائے مہربانی، دھیان سے فیصلہ کی جیئے گا** (“Please choose wisely”). The honorific verb **فرمائیے** appears in **برائے مہربانی ان کی واپسی تک انتظار فرمائیے** (“Please wait till he comes back”).",
    "To excuse yourself, use **معاف کیجیے**: **معاف کیجیے، میرا ارادہ نہیں تھا کہ میں آپ کا مذاق اڑاؤں** (“I’m sorry. I didn’t mean to make fun of you”) and **معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا** (“I’m sorry, but I can’t answer right away”).",
    "The familiar imperative ends in **-و**: **برائے مہربانی سب کو بتادو کہ میں شرمندہ ہوں** (“Please tell everyone I’m sorry”) keeps the polite opener but uses **بتادو**; likewise **اسے دیکھو اور اس کی نقل کرو** (“Watch him and do likewise”) is the familiar command. Use the -یے forms with strangers and elders."
   ],
   "ex": [
    [
     "برائے مہربانی ایک منٹ انتظار کیجئیے!",
     "barā'e mehrbānī ek minaṭ intizār kījiye! — Wait a minute, please!"
    ],
    [
     "برائے مہربانی پھولوں کو پانی دیجیئے۔",
     "barā'e mehrbānī phūlõ ko pānī dījiye. — Please water the flowers."
    ],
    [
     "براہ کرم مجھے آٹھ بجے فون کر کے اٹھا دیجیے گا۔",
     "barāh karam mujhe āṭh baje fon kar ke uṭhā dījiyegā. — Please give me a wake-up call at eight o'clock."
    ],
    [
     "معاف کیجیے، میرا ارادہ نہیں تھا کہ میں آپ کا مذاق اڑاؤں۔",
     "māf kījiye, merā irādah nahī̃ thā ki maĩ āp kā mazāq uṛāū̃. — I'm sorry. I didn't mean to make fun of you."
    ],
    [
     "برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔",
     "barā'e mehrbānī un kī vāpsī tak intizār farmāiye. — Please wait till he comes back."
    ],
    [
     "اسے دیکھو اور اس کی نقل کرو۔",
     "use dekho aur us kī naqal karo. — Watch him and do likewise."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: Wait a minute, please.",
     [
      "برائے مہربانی ایک منٹ انتظار کیجئیے!"
     ]
    ],
    [
     "Say in Urdu: Please water the flowers.",
     [
      "برائے مہربانی پھولوں کو پانی دیجیئے۔"
     ]
    ],
    [
     "Say in Urdu: Please give me a wake-up call at eight o'clock.",
     [
      "براہ کرم مجھے آٹھ بجے فون کر کے اٹھا دیجیے گا۔"
     ]
    ],
    [
     "Say in Urdu: Please wait till he comes back.",
     [
      "برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔"
     ]
    ],
    [
     "Say in Urdu: I'm sorry, but I can't answer right away.",
     [
      "معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا۔"
     ]
    ],
    [
     "Say in Urdu: Please tell everyone I'm sorry.",
     [
      "برائے مہربانی سب کو بتادو کہ میں شرمندہ ہوں۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "دفتر میں",
   "lines": [
    [
     "A",
     "برائے مہربانی ایک منٹ انتظار کیجئیے!",
     "barā'e mehrbānī ek minaṭ intizār kījiye! — Wait a minute, please!"
    ],
    [
     "B",
     "معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا۔",
     "māf kījiyegā magar maĩ abhī javāb nahī̃ de saktā. — I'm sorry, but I can't answer right away."
    ],
    [
     "A",
     "براہ کرم مجھے آٹھ بجے فون کر کے اٹھا دیجیے گا۔",
     "barāh karam mujhe āṭh baje fon kar ke uṭhā dījiyegā. — Please give me a wake-up call at eight o'clock."
    ],
    [
     "B",
     "برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔",
     "barā'e mehrbānī un kī vāpsī tak intizār farmāiye. — Please wait till he comes back."
    ],
    [
     "A",
     "برائے مہربانی پھولوں کو پانی دیجیئے۔",
     "barā'e mehrbānī phūlõ ko pānī dījiye. — Please water the flowers."
    ],
    [
     "B",
     "بڑی مہربانی۔",
     "baṛī mehrbānī. — Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What is the first speaker asked to do?",
     "a": [
      "wait a minute",
      "wait"
     ]
    },
    {
     "q": "What does the last line say?",
     "a": [
      "thank you very much"
     ]
    }
   ]
  },
  "text": {
   "title": "شائستہ درخواستیں",
   "kind": "Article",
   "paras": [
    [
     "برائے مہربانی ایک منٹ انتظار کیجئیے! برائے مہربانی ان کی واپسی تک انتظار فرمائیے۔",
     "barā'e mehrbānī ek minaṭ intizār kījiye! barā'e mehrbānī un kī vāpsī tak intizār farmāiye. — Wait a minute, please! Please wait till he comes back."
    ],
    [
     "براہ کرم مجھے آٹھ بجے فون کر کے اٹھا دیجیے گا۔ برائے مہربانی، دھیان سے فیصلہ کی جیئے گا۔",
     "barāh karam mujhe āṭh baje fon kar ke uṭhā dījiyegā. barā'e mehrbānī, dhyān se faislah kījiyegā. — Please give me a wake-up call at eight o'clock. Please choose wisely."
    ],
    [
     "معاف کیجیے، میرا ارادہ نہیں تھا کہ میں آپ کا مذاق اڑاؤں۔ برائے مہربانی سب کو بتادو کہ میں شرمندہ ہوں۔",
     "māf kījiye, merā irādah nahī̃ thā ki maĩ āp kā mazāq uṛāū̃. barā'e mehrbānī sab ko batā do ki maĩ sharmindah hū̃. — I'm sorry. I didn't mean to make fun of you. Please tell everyone I'm sorry."
    ]
   ],
   "qs": [
    {
     "q": "What does the second paragraph ask for at eight o’clock?",
     "a": [
      "a wake-up call"
     ]
    },
    {
     "q": "What does the speaker apologise for in the last paragraph?",
     "a": [
      "making fun of someone",
      "a joke"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask a visitor in your office to wait a minute.",
    "criteria": [
     "Opens with برائے مہربانی",
     "Uses the courteous verb کیجئیے"
    ],
    "model": [
     "برائے مہربانی ایک منٹ انتظار کیجئیے!",
     "barā'e mehrbānī ek minaṭ intizār kījiye! — Wait a minute, please!"
    ],
    "evidence": [
     "برائے مہربانی ایک منٹ انتظار کیجئیے!",
     "barā'e mehrbānī ek minaṭ intizār kījiye! — Wait a minute, please!"
    ]
   },
   {
    "prompt": "You write to a hotel clerk and ask for a wake-up call at eight o’clock.",
    "criteria": [
     "Uses براہ کرم",
     "Ends the verb with دیجیے گا"
    ],
    "model": [
     "براہ کرم مجھے آٹھ بجے فون کر کے اٹھا دیجیے گا۔",
     "barāh karam mujhe āṭh baje fon kar ke uṭhā dījiyegā. — Please give me a wake-up call at eight o'clock."
    ],
    "evidence": [
     "براہ کرم مجھے آٹھ بجے فون کر کے اٹھا دیجیے گا۔",
     "barāh karam mujhe āṭh baje fon kar ke uṭhā dījiyegā. — Please give me a wake-up call at eight o'clock."
    ]
   },
   {
    "prompt": "You politely decline to answer right away.",
    "criteria": [
     "Uses معاف کیجیئے گا",
     "Says جواب نہیں دے سکتا"
    ],
    "model": [
     "معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا۔",
     "māf kījiyegā magar maĩ abhī javāb nahī̃ de saktā. — I'm sorry, but I can't answer right away."
    ],
    "evidence": [
     "معاف کیجیئے گا مگر میں ابھی جواب نہیں دے سکتا۔",
     "māf kījiyegā magar maĩ abhī javāb nahī̃ de saktā. — I'm sorry, but I can't answer right away."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "کے علاوہ, اس طرح, کے نتیجے میں: adding, concluding and result",
  "goal": "Add a point with کے علاوہ, state a result with کے نتیجے میں and conclude with اس طرح.",
  "can": [
   "I can add a point with کے علاوہ.",
   "I can name a result with کے نتیجے میں.",
   "I can conclude with اس طرح and add with مزید برآں."
  ],
  "words": [
   [
    "کے علاوہ",
    "in addition to",
    "prep",
    "ke alāvah"
   ],
   [
    "کے نتیجے میں",
    "as a result of",
    "prep",
    "ke natīje mẽ"
   ],
   [
    "اس طرح",
    "thus",
    "adv",
    "is taraf"
   ],
   [
    "مزید برآں",
    "moreover",
    "adv",
    "mazīd barāñ"
   ],
   [
    "طوفان",
    "storm",
    "n",
    "tūfān"
   ],
   [
    "ہلاک",
    "killed",
    "adj",
    "halāk"
   ],
   [
    "مصنف",
    "author",
    "n",
    "musannif"
   ],
   [
    "مشہور",
    "famous",
    "adj",
    "maśhūr"
   ],
   [
    "رکاوٹیں",
    "obstacles",
    "n",
    "rukāvaṭẽ"
   ],
   [
    "کوششوں",
    "efforts (oblique)",
    "n",
    "koshishõ"
   ],
   [
    "افسوس",
    "sorrow, regret",
    "n",
    "afsos"
   ],
   [
    "عرصے",
    "period (oblique)",
    "n",
    "arse"
   ]
  ],
  "grammar": {
   "title": "Adding, resulting and concluding",
   "summary": "کے علاوہ adds a fact: ڈاکٹر ہونے کے علاوہ وہ ایک مشہور مصنف بھی تھا means “In addition to being a doctor, he was a famous novelist”.",
   "body": [
    "**کے علاوہ** (“in addition to”) follows what is added and opens the sentence: **ڈاکٹر ہونے کے علاوہ وہ ایک مشہور مصنف بھی تھا** (“In addition to being a doctor, he was a very famous novelist”). Note the oblique infinitive **ہونے** before it, and **بھی** in the main clause.",
    "It also adds a second cause or fact in formal prose: **برف کے ٹوٹے ہوئے تودوں کے علاوہ انتہائی ناموافق موسمی حالات نے بچانے کی کوششوں میں رکاوٹیں پیدا کی ہیں** (“In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts”).",
    "**کے نتیجے میں** (“as a result of”) names the cause of an event: **طوفان کے نتیجے میں افریقہ کے بہت سے لوگ ہلاک ہو گئے تھے** (“Many people in Africa were killed as a result of the storm”).",
    "**اس طرح** (“thus”) draws a conclusion from what came before, and **مزید برآں** (“moreover”) adds a further point: **افسوس ہے کہ وہ اتنے لمبے عرصے سے بیمار ہے** (“It is sad that he has been sick for such a long time”) shows the stance phrase **افسوس ہے کہ**."
   ],
   "ex": [
    [
     "ڈاکٹر ہونے کے علاوہ وہ ایک مشہور مصنف بھی تھا۔",
     "ḍākṭar hone ke alāvah vo ek mashhūr muṣannif bhī thā. — In addition to being a doctor, he was a very famous novelist."
    ],
    [
     "برف کے ٹوٹے ہوئے تودوں کے علاوہ انتہائی ناموافق موسمی حالات نے بچانے کی کوششوں میں رکاوٹیں پیدا کی ہیں۔",
     "baraf ke ṭūṭe hue todõ ke alāvah intahāī nāmuvāfiq mausamī ḥālāt ne bachāne kī koshishõ mẽ rukāvaṭẽ paidā kī ha͠i. — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "طوفان کے نتیجے میں افریقہ کے بہت سے لوگ ہلاک ہو گئے تھے۔",
     "ṭūfān ke natīje mẽ afrīqā ke bahut se log halāk ho gae the. — Many people in Africa were killed as a result of the storm."
    ],
    [
     "افسوس ہے کہ وہ اتنے لمبے عرصے سے بیمار ہے۔",
     "afsos hai ki vo itne lambe arse se bīmār hai. — It is sad that he has been sick for such a long time."
    ]
   ],
   "drills": [
    [
     "Say in Urdu: In addition to being a doctor, he was a very famous novelist.",
     [
      "ڈاکٹر ہونے کے علاوہ وہ ایک مشہور مصنف بھی تھا۔"
     ]
    ],
    [
     "Say in Urdu: Many people in Africa were killed as a result of the storm.",
     [
      "طوفان کے نتیجے میں افریقہ کے بہت سے لوگ ہلاک ہو گئے تھے۔"
     ]
    ],
    [
     "Say in Urdu: It is sad that he has been sick for such a long time.",
     [
      "افسوس ہے کہ وہ اتنے لمبے عرصے سے بیمار ہے۔"
     ]
    ],
    [
     "Say in Urdu: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "برف کے ٹوٹے ہوئے تودوں کے علاوہ انتہائی ناموافق موسمی حالات نے بچانے کی کوششوں میں رکاوٹیں پیدا کی ہیں۔"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "خبر",
   "lines": [
    [
     "A",
     "طوفان کے نتیجے میں افریقہ کے بہت سے لوگ ہلاک ہو گئے تھے۔",
     "ṭūfān ke natīje mẽ afrīqā ke bahut se log halāk ho gae the. — Many people in Africa were killed as a result of the storm."
    ],
    [
     "B",
     "افسوس ہے کہ وہ اتنے لمبے عرصے سے بیمار ہے۔",
     "afsos hai ki vo itne lambe arse se bīmār hai. — It is sad that he has been sick for such a long time."
    ],
    [
     "A",
     "ڈاکٹر ہونے کے علاوہ وہ ایک مشہور مصنف بھی تھا۔",
     "ḍākṭar hone ke alāvah vo ek mashhūr muṣannif bhī thā. — In addition to being a doctor, he was a very famous novelist."
    ],
    [
     "B",
     "برف کے ٹوٹے ہوئے تودوں کے علاوہ انتہائی ناموافق موسمی حالات نے بچانے کی کوششوں میں رکاوٹیں پیدا کی ہیں۔",
     "baraf ke ṭūṭe hue todõ ke alāvah intahāī nāmuvāfiq mausamī ḥālāt ne bachāne kī koshishõ mẽ rukāvaṭẽ paidā kī ha͠i. — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "A",
     "کہا جاتا ہے کہ غریب ہمیشہ اداس نہیں ہوتے ہیں۔",
     "kahā jātā hai ki ġharīb hamesha udās nahī̃ hote ha͠i. — It is said that the poor are not always unhappy."
    ]
   ],
   "qs": [
    {
     "q": "What caused the deaths in Africa?",
     "a": [
      "the storm"
     ]
    },
    {
     "q": "What was the man besides a doctor?",
     "a": [
      "a famous novelist",
      "an author"
     ]
    }
   ]
  },
  "text": {
   "title": "اضافہ اور نتیجہ",
   "kind": "Article",
   "paras": [
    [
     "طوفان کے نتیجے میں افریقہ کے بہت سے لوگ ہلاک ہو گئے تھے۔ افسوس ہے کہ وہ اتنے لمبے عرصے سے بیمار ہے۔",
     "ṭūfān ke natīje mẽ afrīqā ke bahut se log halāk ho gae the. afsos hai ki vo itne lambe arse se bīmār hai. — Many people in Africa were killed as a result of the storm. It is sad that he has been sick for such a long time."
    ],
    [
     "برف کے ٹوٹے ہوئے تودوں کے علاوہ انتہائی ناموافق موسمی حالات نے بچانے کی کوششوں میں رکاوٹیں پیدا کی ہیں۔",
     "baraf ke ṭūṭe hue todõ ke alāvah intahāī nāmuvāfiq mausamī ḥālāt ne bachāne kī koshishõ mẽ rukāvaṭẽ paidā kī ha͠i. — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "ڈاکٹر ہونے کے علاوہ وہ ایک مشہور مصنف بھی تھا۔",
     "ḍākṭar hone ke alāvah vo ek mashhūr muṣannif bhī thā. — In addition to being a doctor, he was a very famous novelist."
    ]
   ],
   "qs": [
    {
     "q": "What is hampering the rescue efforts?",
     "a": [
      "crushing ice and extreme weather",
      "extreme weather"
     ]
    },
    {
     "q": "How long has he been sick?",
     "a": [
      "a long time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text in Urdu (120–150 words) about a person you invent: add a fact about the person with کے علاوہ, give a cause with کے نتیجے میں and state a feeling with افسوس ہے کہ.",
   "sub": "Uses کے علاوہ to add and کے نتیجے میں to name a result.",
   "use": [
    "کے علاوہ",
    "کے نتیجے میں",
    "افسوس"
   ],
   "model": [
    "ڈاکٹر سلیم ہمارے شہر کے ایک چھوٹے ہسپتال میں کام کرتے تھے۔ ڈاکٹر ہونے کے علاوہ وہ ایک مشہور مصنف بھی تھے۔ وہ دن میں مریضوں کا علاج کرتے تھے اور رات کو بچوں کے لیے کہانیاں لکھتے تھے۔ دس سال پہلے ہمارے علاقے میں ایک خطرناک طوفان آیا۔ طوفان کے نتیجے میں بہت سے لوگ بے گھر ہو گئے اور کئی سڑکیں بند ہو گئیں۔ ڈاکٹر صاحب نے تین دن تک آرام نہیں کیا۔ علاج کے علاوہ انہوں نے اپنا گھر بھی ان لوگوں کے لیے کھول دیا جن کے پاس رہنے کی جگہ نہیں تھی۔ اس طرح انہوں نے کئی لوگوں کی جان بچائی۔ لیکن اتنی محنت کے نتیجے میں ان کی اپنی صحت خراب ہو گئی۔ افسوس ہے کہ وہ اتنے لمبے عرصے سے بیمار ہیں۔ اب وہ لکھ نہیں سکتے، مگر بچے آج بھی ان کی کہانیاں پڑھتے ہیں۔",
    "The model adds facts with کے علاوہ, names causes with کے نتیجے میں, draws a conclusion with اس طرح and states regret with افسوس ہے کہ. The doctor and the storm are invented."
   ]
  }
 }
]);
