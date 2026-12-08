import { advBlock } from './_adv.js';

// Georgian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KA = advBlock('ka', 26, [
 {
  "level": "A2",
  "title": "ზღვა მწვანეა: describing people and places",
  "goal": "Describe people, places and things in the present with the short form of “is” (-ა / -აა), and switch to არიან and იყო for “they are” and “was”.",
  "can": [
   "I can describe something with the short “is”: ყავა ცხელია, ზღვა მწვანეა, ჭიშკარი ღიაა.",
   "I can ask a yes/no question about someone with intonation only: ის ახალგაზრდაა?",
   "I can use არიან for “they are” and იყო for “was”: ძალიან მხიარული არიან; ის იყო ძალიან კეთილი."
  ],
  "words": [
   [
    "ლამაზი",
    "beautiful, pretty",
    "adj",
    "lamazi"
   ],
   [
    "ცხელი",
    "hot",
    "adj",
    "tskheli"
   ],
   [
    "მშიერი",
    "hungry",
    "adj",
    "mshieri"
   ],
   [
    "კეთილი",
    "kind",
    "adj",
    "k'etili"
   ],
   [
    "მხიარული",
    "cheerful",
    "adj",
    "mkhiaruli"
   ],
   [
    "მწვანე",
    "green",
    "adj",
    "mts'vane"
   ],
   [
    "ლურჯი",
    "blue",
    "adj",
    "lurji"
   ],
   [
    "სუფთა",
    "clean",
    "adj",
    "supta"
   ],
   [
    "ღია",
    "open",
    "adj",
    "ghia"
   ],
   [
    "ახალგაზრდა",
    "young",
    "adj",
    "akhalgazrda"
   ],
   [
    "დაკავებული",
    "busy",
    "adj",
    "dak'avebuli"
   ],
   [
    "ზღვა",
    "sea",
    "n",
    "zghva"
   ],
   [
    "ბიძაშვილი",
    "cousin",
    "n",
    "bidzashvili"
   ],
   [
    "ჭიშკარი",
    "gate",
    "n",
    "ch'ishk'ari"
   ]
  ],
  "grammar": {
   "title": "Describing with -ა: the short form of “is”",
   "summary": "Attach -ა to a describing word to say “is”: ზღვა მწვანეა (zghva mts'vanea) — the sea is green.",
   "body": [
    "When you describe someone or something in the present, Georgian usually does not say the full **არის** (is). It attaches a short **-ა** to the describing word instead: **ლამაზი** (pretty) becomes **ლამაზია** in ჩემი აზრით ის ლამაზია (I think she's pretty), and **ცხელი** (hot) becomes **ცხელია** in ყავა ცხელია (the coffee is hot).",
    "After a word ending in a vowel you simply add **-ა**, even when the word already ends in -ა: **მწვანე** → **მწვანეა** (ზღვა მწვანეა, the sea is green), **სუფთა** → **სუფთაა** (სუფთაა? is it clean?), **ღია** → **ღიაა** (ჭიშკარი ახლა ღიაა, the gate is open now), **ახალგაზრდა** → **ახალგაზრდაა** (ის ჯერ კიდევ ახალგაზრდაა, he is still young). After a consonant the ending is **-აა**: **შორს** → **შორსაა** in ის პლაჟები აქედან შორსაა (those beaches are far from here), **სად** → **სადაა** in სადაა ის? (where is he?).",
    "The short form works with nouns too: ჩემი ბიძაშვილი **ჟურნალისტია** (my cousin is a journalist). The full **არის** is also correct, as in წყალი არის ძალიან ცხელი (the water's very hot). To turn a description into a yes/no question, keep the same words and let your voice rise: **ეს ლურჯია?** (is this blue?).",
    "The short -ა stands only for **არის** (he, she, it is). For “they are” use **არიან**: ძალიან მხიარული **არიან** (they are very cheerful). For the past use **იყო**: ის **იყო** ძალიან კეთილი (he was very kind). Georgian has no grammatical gender, so **ის** covers he, she and it."
   ],
   "ex": [
    [
     "ჩემი აზრით ის ლამაზია.",
     "chemi azrit is lamazia. — I think she's pretty."
    ],
    [
     "მშვენიერია! ყავა ცხელია.",
     "mshvenieria! q'ava tskhelia. — Great! The coffee is hot."
    ],
    [
     "ზღვა მწვანეა.",
     "zghva mts'vanea. — The sea is green."
    ],
    [
     "ჭიშკარი ახლა ღიაა.",
     "ch'ishk'ari akhla ghiaa. — The gate is open now."
    ],
    [
     "ის ძალიან მშიერია, არა?",
     "is dzalian mshieria, ara? — She's very hungry, isn't she?"
    ],
    [
     "ძალიან მხიარული არიან.",
     "dzalian mkhiaruli arian. — They are very cheerful."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: The sea is green.",
     [
      "ზღვა მწვანეა."
     ]
    ],
    [
     "Ask in Georgian, in one word: Is it clean?",
     [
      "სუფთაა?"
     ]
    ],
    [
     "Say in Georgian: The gate is open now.",
     [
      "ჭიშკარი ახლა ღიაა."
     ]
    ],
    [
     "Say in Georgian: He is still young.",
     [
      "ის ჯერ კიდევ ახალგაზრდაა."
     ]
    ],
    [
     "Say in Georgian: She is always busy.",
     [
      "ის ყოველთვის დაკავებულია."
     ]
    ],
    [
     "Say in Georgian: My cousin is a journalist.",
     [
      "ჩემი ბიძაშვილი ჟურნალისტია."
     ]
    ]
   ],
   "mistake": [
    "ძალიან მხიარულია.",
    "ძალიან მხიარული არიან.",
    "To say “they are very cheerful”, use the plural verb არიან: the short -ა only means “he, she, it is”."
   ]
  },
  "dialogue": {
   "title": "At the seaside",
   "lines": [
    [
     "A",
     "მშვენიერია! ზღვა მწვანეა.",
     "mshvenieria! zghva mts'vanea. — Great! The sea is green."
    ],
    [
     "B",
     "ის პლაჟები აქედან შორსაა.",
     "is p'lazhebi akedan shorsaa. — Those beaches are far from here."
    ],
    [
     "A",
     "შენი ბიძაშვილი სადაა?",
     "sheni bidzashvili sadaa? — Where is your cousin?"
    ],
    [
     "B",
     "ის ყოველთვის დაკავებულია. ჩემი ბიძაშვილი ჟურნალისტია.",
     "is q'oveltvis dak'avebulia. chemi bidzashvili zhurnalist'ia. — She is always busy. My cousin is a journalist."
    ],
    [
     "A",
     "ის ახალგაზრდაა?",
     "is akhalgazrdaa? — Is she young?"
    ],
    [
     "B",
     "დიახ! ის ჯერ კიდევ ახალგაზრდაა.",
     "diakh! is jer k'idev akhalgazrdaa. — Yes! She is still young."
    ],
    [
     "A",
     "ის ლამაზია?",
     "is lamazia? — Is she pretty?"
    ],
    [
     "B",
     "ჩემი აზრით ის ლამაზია.",
     "chemi azrit is lamazia. — I think she's pretty."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the sea?",
     "a": [
      "green",
      "it is green"
     ]
    },
    {
     "q": "What is B's cousin's job?",
     "a": [
      "journalist",
      "a journalist",
      "he is a journalist"
     ]
    },
    {
     "q": "Is the cousin young?",
     "a": [
      "yes",
      "yes, still young",
      "she is still young"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter from the village",
   "kind": "Letter",
   "paras": [
    [
     "ჩემი სახლი აქ არის. სოფელში ხუთი ძროხაა. ზღვა მწვანეა.",
     "chemi sakhli ak aris. sopelshi khuti dzrokhaa. zghva mts'vanea. — My house is here. There are five cows in the village. The sea is green."
    ],
    [
     "ჩემი ბიძაშვილი ჟურნალისტია. ის ჯერ კიდევ ახალგაზრდაა. ის ყოველთვის დაკავებულია.",
     "chemi bidzashvili zhurnalist'ia. is jer k'idev akhalgazrdaa. is q'oveltvis dak'avebulia. — My cousin is a journalist. He is still young. He is always busy."
    ],
    [
     "ცხოველები ჩვენი მეგობრები არიან. ისინი ძალიან მხიარული არიან. ღამე მშვიდობის, დედა.",
     "tskhovelebi chveni megobrebi arian. isini dzalian mkhiaruli arian. ghame mshvidobis, deda. — Animals are our friends. They are very cheerful. Goodnight, Mother."
    ]
   ],
   "qs": [
    {
     "q": "How many cows are there in the village?",
     "a": [
      "five",
      "5"
     ]
    },
    {
     "q": "What is the cousin like?",
     "a": [
      "young and always busy",
      "young",
      "busy",
      "still young"
     ]
    },
    {
     "q": "Who is the letter written to?",
     "a": [
      "mother",
      "the writer's mother",
      "his mother"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter (6–8 sentences) describing a place you know and one person who lives there. Say what the place and the person are like.",
   "sub": "A good answer names the place and the person, describes them with at least three short -ა forms (მწვანეა, ცხელია, ახალგაზრდაა), and uses არიან once for “they are”.",
   "use": [
    "ზღვა",
    "ბიძაშვილი",
    "ახალგაზრდა"
   ],
   "model": [
    "გამარჯობა, ტომ! მე ახლა ბათუმში ვარ. ბათუმი ლამაზი ქალაქია. ზღვა დღეს მწვანეა და წყალი თბილია. ჩემი ბიძაშვილი ნინო აქ ცხოვრობს. ის ჟურნალისტია. ნინო ჯერ კიდევ ახალგაზრდაა, მაგრამ ყოველთვის დაკავებულია. მისი მეგობრები ძალიან კეთილები არიან.",
    "Every description of one person or thing uses the short -ა form (მწვანეა, თბილია, ახალგაზრდაა); არიან appears once, for the friends."
   ]
  }
 },
 {
  "level": "B1",
  "title": "თუ იჩქარებ: real conditions",
  "goal": "Talk about real conditions with თუ, using a future verb in the if-clause for future events and a present verb for what is true now.",
  "can": [
   "I can make a future condition with თუ + future: თუ იჩქარებ, დაეწევი.",
   "I can put the if-clause first or second: შეგიძლია წახვიდე თუ გინდა.",
   "I can make a present condition: თუ ჩუმად ვარ, ეს არ ნიშნავს რომ გეთანხმები."
  ],
  "words": [
   [
    "თუკი",
    "if (variant of თუ)",
    "conj",
    "tuk'i"
   ],
   [
    "იჩქარებ",
    "you will hurry",
    "v",
    "ichkareb"
   ],
   [
    "დაეწევი",
    "you will catch up with (him)",
    "v",
    "daets'evi"
   ],
   [
    "ნიშნავს",
    "means",
    "v",
    "nishnavs"
   ],
   [
    "გეთანხმები",
    "I agree with you",
    "v",
    "getankhmebi"
   ],
   [
    "ჩუმად",
    "silently, quietly",
    "adv",
    "chumad"
   ],
   [
    "ადვილი",
    "easy",
    "adj",
    "advili"
   ],
   [
    "გამოიყენებ",
    "you will use",
    "v",
    "gamoiq'eneb"
   ],
   [
    "შეძლებ",
    "you will be able",
    "v",
    "shedzleb"
   ],
   [
    "ინფორმაცია",
    "information",
    "n",
    "inpormatsia"
   ],
   [
    "ვეტყვი",
    "I will tell (him, her)",
    "v",
    "vet'q'vi"
   ],
   [
    "იწვიმებს",
    "it will rain",
    "v",
    "its'vimebs"
   ]
  ],
  "grammar": {
   "title": "Real conditions with თუ",
   "summary": "Use თუ with a future verb for a real condition: თუ იჩქარებ, დაეწევი (tu ichkareb, daets'evi) — if you hurry, you will catch up with him.",
   "body": [
    "A real condition is one that may well happen. Georgian introduces it with **თუ** (if). The if-clause often comes first and is followed by a comma, as in **თუ იჩქარებ, დაეწევი** (if you hurry, you will catch up with him), but it can also follow the main clause: შეგიძლია წახვიდე **თუ გინდა** (you can go if you want to).",
    "Watch the tense. Where English says “if you hurry” with a present verb, Georgian puts a **future** verb inside the if-clause when the condition is about the future: **იჩქარებ** (you will hurry), **გამოიყენებ** (you will use), **ვეტყვი** (I will tell). Both halves are future in მერი მომკლავს მე თუ **ვეტყვი** მას (Mary will kill me if I tell her) and in ეს იქნება ადვილი თუ მე **გავაკეთებ** ჩემით (it will be easy if I do it myself).",
    "When the condition is about what is true now, the if-clause has a present verb: თუ ჩუმად **ვარ**, ეს არ ნიშნავს რომ გეთანხმები (if I stay silent, it doesn't mean that I agree with you).",
    "**თუ** does not have to open the sentence. In კომპიუტერს თუ გამოიყენებ ინფორმაციის შენახვას შეძლებ (if you use a computer, you will be able to store information) the object **კომპიუტერს** comes first and თუ follows it. The variant **თუკი** is used in the same way: **თუკი** არაფერს ვამბობ, ეს იმას არ ნიშნავს, რომ გეთანხმები (if I don't say anything, it doesn't mean I'm agreeing with you)."
   ],
   "ex": [
    [
     "თუ იჩქარებ, დაეწევი.",
     "tu ichkareb, daets'evi. — If you hurry, you will catch up with him."
    ],
    [
     "შეგიძლია წახვიდე თუ გინდა.",
     "shegidzlia ts'akhvide tu ginda. — You can go if you want to."
    ],
    [
     "ეს იქნება ადვილი თუ მე გავაკეთებ ჩემით.",
     "es ikneba advili tu me gavak'eteb chemit. — It will be easy if I do it myself."
    ],
    [
     "თუ ჩუმად ვარ, ეს არ ნიშნავს რომ გეთანხმები.",
     "tu chumad var, es ar nishnavs rom getankhmebi. — If I stay silent, it doesn't mean that I agree with you."
    ],
    [
     "კომპიუტერს თუ გამოიყენებ ინფორმაციის შენახვას შეძლებ.",
     "k'omp'iut'ers tu gamoiq'eneb inpormatsiis shenakhvas shedzleb. — If you use a computer, you will be able to store information."
    ],
    [
     "თუკი არაფერს ვამბობ, ეს იმას არ ნიშნავს, რომ გეთანხმები.",
     "tuk'i arapers vambob, es imas ar nishnavs, rom getankhmebi. — If I don't say anything, it doesn't mean I'm agreeing with you."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: If you hurry, you will catch up with him.",
     [
      "თუ იჩქარებ, დაეწევი."
     ]
    ],
    [
     "Say in Georgian: You can go if you want to.",
     [
      "შეგიძლია წახვიდე თუ გინდა."
     ]
    ],
    [
     "Say in Georgian: Mary will kill me if I tell her.",
     [
      "მერი მომკლავს მე თუ ვეტყვი მას."
     ]
    ],
    [
     "Say in Georgian: It will be easy if I do it myself.",
     [
      "ეს იქნება ადვილი თუ მე გავაკეთებ ჩემით."
     ]
    ],
    [
     "Say in Georgian, starting with თუ: If I stay silent, it doesn't mean that I agree with you.",
     [
      "თუ ჩუმად ვარ, ეს არ ნიშნავს რომ გეთანხმები."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Going into town",
   "lines": [
    [
     "A",
     "ხვალ ქალაქში ვინ მიდის?",
     "khval kalakshi vin midis? — Who is going into the city tomorrow?"
    ],
    [
     "B",
     "ტომი ახლა მიდის.",
     "t'omi akhla midis. — Tom is leaving now."
    ],
    [
     "A",
     "ქალაქში წასვლა მინდა.",
     "kalakshi ts'asvla minda. — I want to go into the city."
    ],
    [
     "B",
     "თუ იჩქარებ, დაეწევი.",
     "tu ichkareb, daets'evi. — If you hurry, you will catch up with him."
    ],
    [
     "A",
     "იწვიმებს?",
     "its'vimebs? — Will it rain?"
    ],
    [
     "B",
     "არ ვიცი. შეგიძლია წახვიდე თუ გინდა.",
     "ar vitsi. shegidzlia ts'akhvide tu ginda. — I don't know. You can go if you want to."
    ],
    [
     "A",
     "წასვლა არ გინდა?",
     "ts'asvla ar ginda? — Don't you want to go?"
    ],
    [
     "B",
     "არა, მადლობა. მე არ მაქვს დრო.",
     "ara, madloba. me ar makvs dro. — No, thanks. I have no time."
    ]
   ],
   "qs": [
    {
     "q": "Who is leaving now?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does A have to do to catch up with Tom?",
     "a": [
      "hurry",
      "to hurry"
     ]
    },
    {
     "q": "Why does B not go?",
     "a": [
      "B has no time",
      "no time",
      "because B has no time"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ტომმა თქვა, რომ…: reporting what someone said",
  "goal": "Report what someone said, told or asked with a verb of saying and რომ, keeping the original tense.",
  "can": [
   "I can report a statement with თქვა, რომ …: ტომმა თქვა, რომ ის მოიცდის.",
   "I can choose ტომმა with the aorist თქვა and ტომი with the imperfect ამბობდა.",
   "I can say who was told or asked: მე თვითონ ვუთხარი მას; მან მკითხა."
  ],
  "words": [
   [
    "თქვა",
    "said (he, she)",
    "v",
    "tkva"
   ],
   [
    "ამბობდა",
    "used to say, was saying",
    "v",
    "ambobda"
   ],
   [
    "მოიცდის",
    "will wait",
    "v",
    "moitsdis"
   ],
   [
    "იღბლიანი",
    "lucky",
    "adj",
    "ighbliani"
   ],
   [
    "გაუმართლა",
    "(he, she) was lucky",
    "v",
    "gaumartla"
   ],
   [
    "ვუთხარი",
    "I told (him, her)",
    "v",
    "vutkhari"
   ],
   [
    "გითხრა",
    "told you; (that I) tell you",
    "v",
    "gitkhra"
   ],
   [
    "მკითხა",
    "asked me",
    "v",
    "mk'itkha"
   ],
   [
    "თვითონ",
    "myself, himself (in person)",
    "adv",
    "tviton"
   ],
   [
    "რამე",
    "anything, something",
    "pron",
    "rame"
   ],
   [
    "მგონი",
    "I think, it seems to me",
    "particle",
    "mgoni"
   ],
   [
    "სიმართლეს ვამბობ",
    "I'm telling the truth",
    "phrase",
    "simartles vambob"
   ]
  ],
  "grammar": {
   "title": "Reported speech with რომ",
   "summary": "Report a statement with a verb of saying plus რომ: ტომმა თქვა, რომ ის მოიცდის (t'omma tkva, rom is moitsdis) — Tom said that he would wait.",
   "body": [
    "To report what someone said, put a verb of saying first and introduce the reported words with **რომ** (that): **ტომმა თქვა, რომ** ის მოიცდის (Tom said that he would wait). The same pattern follows verbs of knowing: **ვიცი რომ** ტომს ძალიან გაუმართლა (I know that Tom has been very lucky). In everyday speech რომ is sometimes left out: მე ვფიქრობ ამ გოგოს სახელია მერი (I think that girl's name is Mary).",
    "Georgian keeps the tense the speaker actually used. Tom's words were “I will wait”, so the reported clause keeps the future **მოიცდის** (will wait), where English shifts to “would wait”.",
    "The speaker's ending depends on the tense of the saying verb, as you learned for the aorist. With the aorist **თქვა** (said) the speaker takes **-მა**: **ტომმა** თქვა. With the imperfect **ამბობდა** (used to say) the speaker keeps the plain form: **ტომი** ყოველთვის ამბობდა, რომ ის იყო იღბლიანი (Tom always said he was lucky).",
    "Georgian uses different verbs for say, tell and ask. **თქვა** (said) names no listener. The verb for “tell” marks the listener inside the verb: მე თვითონ **ვუთხარი** მას (I told him myself), ტომმა რამე **გითხრა** სანამ წავიდა? (did Tom say anything to you before he left?). **მკითხა** means “asked me”: მან მკითხა (he asked me)."
   ],
   "ex": [
    [
     "ტომმა თქვა, რომ ის მოიცდის.",
     "t'omma tkva, rom is moitsdis. — Tom said that he would wait."
    ],
    [
     "ტომი ყოველთვის ამბობდა, რომ ის იყო იღბლიანი.",
     "t'omi q'oveltvis ambobda, rom is iq'o ighbliani. — Tom always said he was lucky."
    ],
    [
     "ვიცი რომ ტომს ძალიან გაუმართლა.",
     "vitsi rom t'oms dzalian gaumartla. — I know that Tom has been very lucky."
    ],
    [
     "მე თვითონ ვუთხარი მას.",
     "me tviton vutkhari mas. — I told him myself."
    ],
    [
     "ტომმა რამე გითხრა სანამ წავიდა?",
     "t'omma rame gitkhra sanam ts'avida? — Did Tom say anything to you before he left?"
    ],
    [
     "მე ვფიქრობ ამ გოგოს სახელია მერი.",
     "me vpikrob am gogos sakhelia meri. — I think that girl's name is Mary."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: Tom said that he would wait.",
     [
      "ტომმა თქვა, რომ ის მოიცდის."
     ]
    ],
    [
     "Say in Georgian: Tom always said he was lucky.",
     [
      "ტომი ყოველთვის ამბობდა, რომ ის იყო იღბლიანი."
     ]
    ],
    [
     "Say in Georgian: I told him myself.",
     [
      "მე თვითონ ვუთხარი მას."
     ]
    ],
    [
     "Say in Georgian: He asked me.",
     [
      "მან მკითხა."
     ]
    ],
    [
     "Ask in Georgian: Did Tom say anything to you before he left?",
     [
      "ტომმა რამე გითხრა სანამ წავიდა?"
     ]
    ],
    [
     "Say in Georgian: I'm telling the truth.",
     [
      "სიმართლეს ვამბობ."
     ]
    ]
   ],
   "mistake": [
    "ტომი თქვა, რომ ის მოიცდის.",
    "ტომმა თქვა, რომ ის მოიცდის.",
    "The aorist თქვა (said) takes its speaker in the -მა form; the plain form ტომი goes with the imperfect ამბობდა."
   ]
  },
  "dialogue": {
   "title": "What did Tom say?",
   "lines": [
    [
     "A",
     "ტომმა რამე გითხრა სანამ წავიდა?",
     "t'omma rame gitkhra sanam ts'avida? — Did Tom say anything to you before he left?"
    ],
    [
     "B",
     "დიახ. ტომმა თქვა, რომ ის მოიცდის.",
     "diakh. t'omma tkva, rom is moitsdis. — Yes. Tom said that he would wait."
    ],
    [
     "A",
     "მერიმ იცის?",
     "merim itsis? — Does Mary know?"
    ],
    [
     "B",
     "დიახ. მე თვითონ ვუთხარი მას.",
     "diakh. me tviton vutkhari mas. — Yes. I told her myself."
    ],
    [
     "A",
     "მან რა თქვა?",
     "man ra tkva? — What did she say?"
    ],
    [
     "B",
     "არ ვიცი რა გითხრა.",
     "ar vitsi ra gitkhra. — I don't know what to tell you."
    ],
    [
     "A",
     "ტომი ყოველთვის ამბობდა, რომ ის იყო იღბლიანი.",
     "t'omi q'oveltvis ambobda, rom is iq'o ighbliani. — Tom always said he was lucky."
    ],
    [
     "B",
     "ვიცი რომ ტომს ძალიან გაუმართლა.",
     "vitsi rom t'oms dzalian gaumartla. — I know that Tom has been very lucky."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say before he left?",
     "a": [
      "that he would wait",
      "he would wait"
     ]
    },
    {
     "q": "Does Mary know?",
     "a": [
      "yes",
      "yes, B told her"
     ]
    },
    {
     "q": "What did Tom always say about himself?",
     "a": [
      "that he was lucky",
      "he was lucky"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "უკვე, ჯერ არ, აღარ: already, not yet, no longer",
  "goal": "Talk about results and experiences with უკვე, ჯერ არ, ჯერ კიდევ, აღარ and ოდესმე.",
  "can": [
   "I can say what has already happened or not yet happened: მაღაზია უკვე დაკეტილია; დეტალები ჯერ არ ვიცი.",
   "I can say that something has stopped with აღარ: მე აქ აღარ ვცხოვრობ.",
   "I can ask about experience with ოდესმე: ოდესმე გიჭამია უმი თევზი?"
  ],
  "words": [
   [
    "აღარ",
    "no longer, not anymore",
    "adv",
    "aghar"
   ],
   [
    "ჯერ არ",
    "not yet",
    "phrase",
    "jer ar"
   ],
   [
    "ჯერ კიდევ",
    "still",
    "phrase",
    "jer k'idev"
   ],
   [
    "ოდესმე",
    "ever",
    "adv",
    "odesme"
   ],
   [
    "მაღაზია",
    "shop, store",
    "n",
    "maghazia"
   ],
   [
    "დაკეტილია",
    "is closed",
    "v",
    "dak'et'ilia"
   ],
   [
    "დაქორწინებული",
    "married",
    "adj",
    "dakorts'inebuli"
   ],
   [
    "გიჭამია",
    "you have eaten",
    "v",
    "gich'amia"
   ],
   [
    "მინახავს",
    "I have seen",
    "v",
    "minakhavs"
   ],
   [
    "უმი",
    "raw",
    "adj",
    "umi"
   ],
   [
    "შეჭამა",
    "ate (up)",
    "v",
    "shech'ama"
   ],
   [
    "დაურეკე",
    "you called (him, her)",
    "v",
    "daurek'e"
   ],
   [
    "დეტალები",
    "details",
    "n",
    "det'alebi"
   ]
  ],
  "grammar": {
   "title": "Already, still, not yet, no longer, ever",
   "summary": "Say “no longer” with აღარ in place of არ: მე აქ აღარ ვცხოვრობ (me ak aghar vtskhovrob) — I don't live here anymore.",
   "body": [
    "**უკვე** (already) comes before the verb or the describing word: მერიმ **უკვე** დაიწყო (Mary has already started), მაღაზია **უკვე** დაკეტილია (the store is already closed), ეიმიმ **უკვე** შეჭამა თავისი კექსი (Aimee has already eaten her cake). In a question it asks whether something has happened: შენ **უკვე** დაურეკე შეფს? (have you called the boss already?).",
    "**ჯერ** with a negative means “not yet”: დეტალები **ჯერ არ** ვიცი (I don't yet know the details). **ჯერ კიდევ** means “still”: მე **ჯერ კიდევ** შოკში ვარ (I am still in shock), ჩვენ ჯერ კიდევ ვმუშაობთ სახლში (we still work at home).",
    "To say that something has stopped, replace **არ** with **აღარ** (no longer): მე აქ **აღარ** ვცხოვრობ (I don't live here anymore), ტომი **აღარ** არის დემოკრატი (Tom isn't a Democrat anymore). **უკვე აღარ** stresses the change: ჩვენ **უკვე აღარ** ვართ თინეიჯერები (we're not teenagers anymore).",
    "To ask about experience (“have you ever…?”), use **ოდესმე** (ever) with a perfect form: ოდესმე **გიჭამია** უმი თევზი? (have you ever eaten raw fish?). In these perfect forms the person who did the action is marked the way the person is marked in **მიყვარს**: **მ-** for “I” in ტეგუსიგალპაში ჯერ არაფერი **მინახავს** (I haven't seen anything yet in Tegucigalpa), **გ-** for “you” in **გიჭამია**."
   ],
   "ex": [
    [
     "მაღაზია უკვე დაკეტილია.",
     "maghazia uk've dak'et'ilia. — The store is already closed."
    ],
    [
     "დეტალები ჯერ არ ვიცი.",
     "det'alebi jer ar vitsi. — I don't yet know the details."
    ],
    [
     "მე აქ აღარ ვცხოვრობ.",
     "me ak aghar vtskhovrob. — I don't live here anymore."
    ],
    [
     "ჩვენ უკვე აღარ ვართ თინეიჯერები.",
     "chven uk've aghar vart tineijerebi. — We're not teenagers anymore."
    ],
    [
     "ოდესმე გიჭამია უმი თევზი?",
     "odesme gich'amia umi tevzi? — Have you ever eaten raw fish?"
    ],
    [
     "ტეგუსიგალპაში ჯერ არაფერი მინახავს.",
     "t'egusigalp'ashi jer araperi minakhavs. — I haven't seen anything yet in Tegucigalpa."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: The store is already closed.",
     [
      "მაღაზია უკვე დაკეტილია."
     ]
    ],
    [
     "Say in Georgian: I don't live here anymore.",
     [
      "მე აქ აღარ ვცხოვრობ."
     ]
    ],
    [
     "Say in Georgian: I don't yet know the details.",
     [
      "დეტალები ჯერ არ ვიცი."
     ]
    ],
    [
     "Ask in Georgian: Have you ever eaten raw fish?",
     [
      "ოდესმე გიჭამია უმი თევზი?"
     ]
    ],
    [
     "Say in Georgian: I'm already married.",
     [
      "მე ვარ უკვე დაქორწინებული."
     ]
    ],
    [
     "Say in Georgian: Aimee has already eaten her cake.",
     [
      "ეიმიმ უკვე შეჭამა თავისი კექსი."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A phone call from abroad",
   "lines": [
    [
     "A",
     "სად ხარ?",
     "sad khar? — Where are you?"
    ],
    [
     "B",
     "ტეგუსიგალპაში ჯერ არაფერი მინახავს.",
     "t'egusigalp'ashi jer araperi minakhavs. — I haven't seen anything yet in Tegucigalpa."
    ],
    [
     "A",
     "ოდესმე გიჭამია უმი თევზი?",
     "odesme gich'amia umi tevzi? — Have you ever eaten raw fish?"
    ],
    [
     "B",
     "არა. მე მშიერი ვარ, მაგრამ მაღაზია უკვე დაკეტილია.",
     "ara. me mshieri var, magram maghazia uk've dak'et'ilia. — No. I'm hungry, but the store is already closed."
    ],
    [
     "A",
     "შენ უკვე დაურეკე შეფს?",
     "shen uk've daurek'e sheps? — Have you called the boss already?"
    ],
    [
     "B",
     "არა. დეტალები ჯერ არ ვიცი.",
     "ara. det'alebi jer ar vitsi. — No. I don't yet know the details."
    ],
    [
     "A",
     "ტომი აქ აღარ მუშაობს.",
     "t'omi ak aghar mushaobs. — Tom doesn't work here anymore."
    ],
    [
     "B",
     "მე ჯერ კიდევ შოკში ვარ.",
     "me jer k'idev shok'shi var. — I am still in shock."
    ]
   ],
   "qs": [
    {
     "q": "Has B seen anything in Tegucigalpa yet?",
     "a": [
      "no",
      "not yet",
      "nothing yet"
     ]
    },
    {
     "q": "Why can't B buy food?",
     "a": [
      "the store is already closed",
      "the shop is closed"
     ]
    },
    {
     "q": "What has changed for Tom?",
     "a": [
      "he doesn't work here anymore",
      "he no longer works there"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "მერე, შემდეგ, სანამ: telling a story in order",
  "goal": "Tell a short story in order with a chain of aorist verbs, მერე, a genitive + შემდეგ and სანამ.",
  "can": [
   "I can chain past actions with და and მერე: ადგა, ჭიქა გამოცალა და მერე ისევ დაჯდა.",
   "I can say “after something” with a genitive + შემდეგ: შეხვედრის შემდეგ, რამდენიმე დღის შემდეგ.",
   "I can say “before” and “until” with სანამ."
  ],
  "words": [
   [
    "მერე",
    "then, afterwards",
    "adv",
    "mere"
   ],
   [
    "ისევ",
    "again",
    "adv",
    "isev"
   ],
   [
    "სანამ",
    "before; until",
    "conj",
    "sanam"
   ],
   [
    "შეხვედრა",
    "meeting",
    "n",
    "shekhvedra"
   ],
   [
    "ადგა",
    "got up",
    "v",
    "adga"
   ],
   [
    "დაჯდა",
    "sat down",
    "v",
    "dajda"
   ],
   [
    "ჭიქა",
    "glass",
    "n",
    "ch'ika"
   ],
   [
    "გამოცალა",
    "emptied (a glass)",
    "v",
    "gamotsala"
   ],
   [
    "უსიტყვოდ",
    "without a word, silently",
    "adv",
    "usit'q'vod"
   ],
   [
    "სამწუხაროდ",
    "unfortunately",
    "adv",
    "samts'ukharod"
   ],
   [
    "დავკარგე",
    "I lost",
    "v",
    "davk'arge"
   ],
   [
    "დავიჭირეთ",
    "we caught",
    "v",
    "davich'iret"
   ],
   [
    "დამირეკე",
    "call me",
    "v",
    "damirek'e"
   ],
   [
    "წვეულება",
    "party",
    "n",
    "ts'veuleba"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: მერე, შემდეგ, სანამ",
   "summary": "Put events in order with a genitive + შემდეგ: შეხვედრის შემდეგ (shekhvedris shemdeg) — after the meeting.",
   "body": [
    "To tell a story, Georgian strings aorist verbs together with **და** (and) and **მერე** (then): პეტრე მაგიდიდან **ადგა**, უსიტყვოდ ჭიქა **გამოცალა** და **მერე** ისევ **დაჯდა** (Peter got up from the table, silently emptied his glass, then sat down again). **ისევ** adds “again”. Because Georgian is verb-final, each step usually ends with its own verb, which keeps the order clear.",
    "“After something” is the noun in the genitive (**-ის**) followed by **შემდეგ**: **შეხვედრის შემდეგ** ის პირდაპირ მის მაგიდისკენ წავიდა (after the meeting she headed straight to her desk); ის მოვიდა **რამდენიმე დღის შემდეგ** (he came a few days later). A verbal noun works the same way: დამირეკე მე, **მშობლებთან საუბრის შემდეგ** (call me after you talk to your parents).",
    "**სანამ** introduces “before”: ტომმა რამე გითხრა **სანამ წავიდა**? (did Tom say anything to you before he left?). With a negative verb it means “until”: წვეულება არ დაიწყება **სანამ** ტომი და მარი **არ მოვლენ** (the party won't start until Tom and Mary get here).",
    "In advice and instructions **მერე** orders two steps: მეტი იფიქრე და **მერე** გადაწყვიტე (think more, then decide)."
   ],
   "ex": [
    [
     "პეტრე მაგიდიდან ადგა, უსიტყვოდ ჭიქა გამოცალა და მერე ისევ დაჯდა.",
     "p'et're magididan adga, usit'q'vod ch'ika gamotsala da mere isev dajda. — Peter got up from the table, silently emptied his glass, then sat down again."
    ],
    [
     "შეხვედრის შემდეგ ის პირდაპირ მის მაგიდისკენ წავიდა.",
     "shekhvedris shemdeg is p'irdap'ir mis magidisk'en ts'avida. — After the meeting she headed straight to her desk."
    ],
    [
     "ის მოვიდა რამდენიმე დღის შემდეგ.",
     "is movida ramdenime dghis shemdeg. — He came a few days later."
    ],
    [
     "დამირეკე მე, მშობლებთან საუბრის შემდეგ.",
     "damirek'e me, mshoblebtan saubris shemdeg. — Call me after you talk to your parents."
    ],
    [
     "წვეულება არ დაიწყება სანამ ტომი და მარი არ მოვლენ.",
     "ts'veuleba ar daits'q'eba sanam t'omi da mari ar movlen. — The party won't start until Tom and Mary get here."
    ],
    [
     "მეტი იფიქრე და მერე გადაწყვიტე.",
     "met'i ipikre da mere gadats'q'vit'e. — Think more, then decide."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: He came a few days later.",
     [
      "ის მოვიდა რამდენიმე დღის შემდეგ.",
      "ის რამდენიმე დღის შემდეგ მოვიდა."
     ]
    ],
    [
     "Say in Georgian: Think more, then decide.",
     [
      "მეტი იფიქრე და მერე გადაწყვიტე."
     ]
    ],
    [
     "Say in Georgian: Call me after you talk to your parents.",
     [
      "დამირეკე მე, მშობლებთან საუბრის შემდეგ."
     ]
    ],
    [
     "Say in Georgian: The party won't start until Tom and Mary get here.",
     [
      "წვეულება არ დაიწყება სანამ ტომი და მარი არ მოვლენ."
     ]
    ],
    [
     "Say in Georgian: Unfortunately, I lost my passport.",
     [
      "სამწუხაროდ პასპორტი დავკარგე."
     ]
    ],
    [
     "Say in Georgian: After the meeting she headed straight to her desk.",
     [
      "შეხვედრის შემდეგ ის პირდაპირ მის მაგიდისკენ წავიდა."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How was your day?",
   "lines": [
    [
     "A",
     "დღეს რა გააკეთე?",
     "dghes ra gaak'ete? — What did you do today?"
    ],
    [
     "B",
     "დღეს მე რძე ვიყიდე. მერე ქალაქში წავედი.",
     "dghes me rdze viq'ide. mere kalakshi ts'avedi. — Today I bought milk. Then I went into town."
    ],
    [
     "A",
     "და მერე?",
     "da mere? — And then?"
    ],
    [
     "B",
     "სამწუხაროდ პასპორტი დავკარგე.",
     "samts'ukharod p'asp'ort'i davk'arge. — Unfortunately, I lost my passport."
    ],
    [
     "A",
     "ტომი სადაა?",
     "t'omi sadaa? — Where is Tom?"
    ],
    [
     "B",
     "შეხვედრის შემდეგ ის პირდაპირ სახლში წავიდა.",
     "shekhvedris shemdeg is p'irdap'ir sakhlshi ts'avida. — After the meeting he went straight home."
    ],
    [
     "A",
     "დამირეკე მე, ტომთან საუბრის შემდეგ.",
     "damirek'e me, t'omtan saubris shemdeg. — Call me after you talk to Tom."
    ],
    [
     "B",
     "რა თქმა უნდა!",
     "ra tkma unda! — Of course!"
    ]
   ],
   "qs": [
    {
     "q": "What did B buy today?",
     "a": [
      "milk"
     ]
    },
    {
     "q": "What did B lose?",
     "a": [
      "the passport",
      "a passport",
      "passport",
      "her passport",
      "his passport"
     ]
    },
    {
     "q": "Where did Tom go after the meeting?",
     "a": [
      "home",
      "straight home"
     ]
    }
   ]
  },
  "text": {
   "title": "An afternoon by the water",
   "kind": "Story",
   "paras": [
    [
     "ამ შუადღეს ბევრი თევზი დავიჭირეთ. მერე სახლში წავედით.",
     "am shuadghes bevri tevzi davich'iret. mere sakhlshi ts'avedit. — This afternoon we caught a lot of fish. Then we went home."
    ],
    [
     "პეტრე მაგიდიდან ადგა, უსიტყვოდ ჭიქა გამოცალა და მერე ისევ დაჯდა. ძალიან გავერთე ტომთან საუბრით.",
     "p'et're magididan adga, usit'q'vod ch'ika gamotsala da mere isev dajda. dzalian gaverte t'omtan saubrit. — Peter got up from the table, silently emptied his glass, then sat down again. I had a lot of fun talking with Tom."
    ],
    [
     "მერე ტომი წავიდა დასაძინებლად. მეც ადრე დავწვები დასაძინებლად.",
     "mere t'omi ts'avida dasadzineblad. mets adre davts'vebi dasadzineblad. — Then Tom went to bed. I'll go to bed early too."
    ]
   ],
   "qs": [
    {
     "q": "What did they catch in the afternoon?",
     "a": [
      "a lot of fish",
      "fish",
      "lots of fish"
     ]
    },
    {
     "q": "What did Peter do after he got up from the table?",
     "a": [
      "emptied his glass",
      "he emptied his glass",
      "drank his glass"
     ]
    },
    {
     "q": "What did Tom do at the end?",
     "a": [
      "went to bed",
      "he went to bed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–120 words about a day when several things happened to you. Tell the events in the order they happened.",
   "sub": "A good answer uses aorist verbs in order, links steps with მერე, uses at least one noun + -ის შემდეგ, and may add a სანამ clause.",
   "use": [
    "მერე",
    "სამწუხაროდ",
    "დავკარგე"
   ],
   "model": [
    "გუშინ გრძელი დღე მქონდა. დილით ადრე ავდექი და საუზმის შემდეგ ავტობუსით ქალაქში წავედი. ჯერ მაღაზიაში რძე, პური და ყველი ვიყიდე. მერე პარკში ჩემი მეგობარი ანა ვნახე. ჩვენ ერთი საათი ვისაუბრეთ. სანამ ანა სახლში წავიდოდა, რესტორანში ჩაი დავლიეთ. სამწუხაროდ, იქ პასპორტი დავკარგე. შეხვედრის შემდეგ სასტუმროში დავბრუნდი და პასპორტი ვერ ვიპოვე. მაშინვე ანას დავურეკე. მან მითხრა, რომ ჩემი პასპორტი მას ჰქონდა. ძალიან ბედნიერი ვიყავი! მერე ანა სასტუმროში მოვიდა და პასპორტი მომცა. მე მას მადლობა ვუთხარი და ყვავილები ვაჩუქე. ბოლოს დედას დავურეკე და ყველაფერი ვუამბე. იმ ღამით კარგად მეძინა.",
    "The model tells the main events in the aorist and marks the order with ჯერ, მერე and შეხვედრის შემდეგ; სანამ + წავიდოდა means “before she left”."
   ]
  }
 },
 {
  "level": "B2",
  "title": "როგორ ბრძანდებით? formal and informal address",
  "goal": "Choose between შენ and თქვენ, use -თ verb forms and courtesy verbs such as ბრძანდებით, and keep one register through a conversation.",
  "can": [
   "I can address a stranger politely with თქვენ and -თ forms: გინდათ სასმელი?",
   "I can use courtesy verbs: როგორ ბრძანდებით?, მობრძანდით, გნებავთ რომ შეუკვეთოთ?",
   "I can make a formal request: გთხოვთ მაჩვენოთ ის დოკუმენტები."
  ],
  "words": [
   [
    "ბრძანდებით",
    "you are (courteous)",
    "v",
    "brdzandebit"
   ],
   [
    "მობრძანდით",
    "come in, welcome (courteous)",
    "phrase",
    "mobrdzandit"
   ],
   [
    "მოგესალმებით",
    "welcome; I greet you (formal)",
    "phrase",
    "mogesalmebit"
   ],
   [
    "გამარჯობათ",
    "hello (polite or to several people)",
    "phrase",
    "gamarjobat"
   ],
   [
    "გნებავთ",
    "would you like (courteous)",
    "v",
    "gnebavt"
   ],
   [
    "გეთაყვა",
    "please (courteous)",
    "particle",
    "getaq'va"
   ],
   [
    "გინდათ",
    "do you want (polite or plural)",
    "v",
    "gindat"
   ],
   [
    "ბავშვებო",
    "children! (calling out)",
    "n",
    "bavshvebo"
   ],
   [
    "მისმინეთ",
    "listen (polite or plural)",
    "v",
    "misminet"
   ],
   [
    "ნიღაბი",
    "mask",
    "n",
    "nighabi"
   ],
   [
    "ამერიკელი",
    "American",
    "n",
    "amerik'eli"
   ],
   [
    "გააგრძელოთ",
    "(that) you extend (polite)",
    "v",
    "gaagrdzelot"
   ],
   [
    "მაჩვენოთ",
    "(that) you show me (polite)",
    "v",
    "machvenot"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address: შენ and თქვენ",
   "summary": "Address a stranger with თქვენ, -თ verbs and courtesy verbs: როგორ ბრძანდებით? (rogor brdzandebit?) — How are you? (polite)",
   "body": [
    "Georgian has two words for “you”: **შენ** for one person you know well, and **თქვენ** for several people or, politely, for one stranger, an older person or an official. Verbs that agree with **თქვენ** add **-თ**: როგორ **ხარ**? → როგორ **ხართ**? (how are you?), დრო არასდროს **გაქვს** → დრო არასდროს **გაქვთ** (you never have time), **გინდა** სასმელი? → **გინდათ** სასმელი? (want a drink?).",
    "The same **-თ** appears in requests and commands: გეთაყვა ნიღაბი **ატარო** → გეთაყვა ნიღაბი **ატაროთ** (please wear a mask); **აღნიშნე** სიტყვები, რომლებიც ვერ **გაიგე** → **აღნიშნეთ** სიტყვები, რომლებიც ვერ **გაიგეთ** (mark the words that you cannot understand). When you call out to a group, the noun takes **-ო**: **ბავშვებო**, მისმინეთ! (children, listen!).",
    "Courteous Georgian also has special verbs. **ბრძანდებით** is a respectful “you are”: **როგორ ბრძანდებით?** (how are you?), თქვენ ამერიკელი **ბრძანდებით**? (are you American?). **მობრძანდით** welcomes a guest (come in), **მოგესალმებით** is a formal greeting (welcome), and a waiter asks **გნებავთ** რომ შეუკვეთოთ? (would you like to order?).",
    "Formal requests usually begin with **გთხოვთ** (please, said to თქვენ) or **გეთაყვა** and continue with a -თ form: გთხოვთ **მაჩვენოთ** ის დოკუმენტები (please show me those documents), გთხოვთ **გააგრძელოთ** ეს ვიზა (please extend this visa). Once you have chosen თქვენ, keep the -თ forms for the rest of the conversation."
   ],
   "ex": [
    [
     "როგორ ბრძანდებით?",
     "rogor brdzandebit? — How are you? (polite)"
    ],
    [
     "თქვენ ამერიკელი ბრძანდებით?",
     "tkven amerik'eli brdzandebit? — Are you American?"
    ],
    [
     "გეთაყვა ნიღაბი ატაროთ.",
     "getaq'va nighabi at'arot. — Please wear a mask."
    ],
    [
     "აღნიშნეთ სიტყვები, რომლებიც ვერ გაიგეთ.",
     "aghnishnet sit'q'vebi, romlebits ver gaiget. — Mark the words that you cannot understand."
    ],
    [
     "გნებავთ რომ შეუკვეთოთ?",
     "gnebavt rom sheuk'vetot? — Would you like to order?"
    ],
    [
     "ბავშვებო, მისმინეთ!",
     "bavshvebo, misminet! — Children, listen!"
    ]
   ],
   "drills": [
    [
     "Ask a stranger politely, with the courtesy verb: How are you?",
     [
      "როგორ ბრძანდებით?"
     ]
    ],
    [
     "Ask a close friend, informally: Want a drink?",
     [
      "გინდა სასმელი?"
     ]
    ],
    [
     "Ask a guest politely, with the -თ form: Want a drink?",
     [
      "გინდათ სასმელი?"
     ]
    ],
    [
     "Say politely to a stranger, starting with გეთაყვა: Please wear a mask.",
     [
      "გეთაყვა ნიღაბი ატაროთ."
     ]
    ],
    [
     "Call out to a group of children: Children, listen!",
     [
      "ბავშვებო, მისმინეთ!"
     ]
    ],
    [
     "Ask a customer, as a waiter: Would you like to order?",
     [
      "გნებავთ რომ შეუკვეთოთ?"
     ]
    ]
   ],
   "mistake": [
    "თქვენ ამერიკელი ხარ?",
    "თქვენ ამერიკელი ბრძანდებით?",
    "Once you address someone with თქვენ the verb must agree with it: ხარ is the შენ form, so use ხართ or the courtesy verb ბრძანდებით."
   ]
  },
  "dialogue": {
   "title": "At the reception desk",
   "lines": [
    [
     "A",
     "მობრძანდით.",
     "mobrdzandit. — Welcome, come in."
    ],
    [
     "B",
     "გამარჯობათ. როგორ ბრძანდებით?",
     "gamarjobat. rogor brdzandebit? — Hello. How are you?"
    ],
    [
     "A",
     "კარგად, მადლობა. რა გქვიათ?",
     "k'argad, madloba. ra gkviat? — Fine, thank you. What is your name?"
    ],
    [
     "B",
     "ჩემი სახელია ჯეიმსი.",
     "chemi sakhelia jeimsi. — My name is James."
    ],
    [
     "A",
     "თქვენ ამერიკელი ბრძანდებით?",
     "tkven amerik'eli brdzandebit? — Are you American?"
    ],
    [
     "B",
     "დიახ. ინგლისურად ლაპარაკობთ?",
     "diakh. inglisurad lap'arak'obt? — Yes. Do you speak English?"
    ],
    [
     "A",
     "რა თქმა უნდა. მოდით, ინგლისურად ვისაუბროთ.",
     "ra tkma unda. modit, inglisurad visaubrot. — Of course. Let's speak English."
    ]
   ],
   "qs": [
    {
     "q": "What is the guest's name?",
     "a": [
      "James"
     ]
    },
    {
     "q": "Where is the guest from?",
     "a": [
      "America",
      "he is American",
      "the USA"
     ]
    },
    {
     "q": "Which language do they switch to?",
     "a": [
      "English"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a polite message of 80–120 words to an official you have never met, for example at a visa office. Greet them, introduce yourself and make two requests.",
   "sub": "A good answer keeps the თქვენ register throughout: a polite greeting, a courtesy verb such as ბრძანდებით, and requests with გთხოვთ + a -თ form.",
   "use": [
    "გამარჯობათ",
    "ბრძანდებით",
    "გააგრძელოთ"
   ],
   "model": [
    "გამარჯობათ! როგორ ბრძანდებით? ჩემი სახელია ჯეიმსი. მე ამერიკელი ვარ და თბილისში ვცხოვრობ. აქ ერთ სკოლაში ვმუშაობ და ქართულ ენას ვსწავლობ. გწერთ, რადგან ჩემს ვიზას მალე ვადა გაუვა. საქართველოში კიდევ სამი თვე მინდა დარჩენა, რადგან ჩემი სამუშაო სკოლაში მხოლოდ ივნისში მთავრდება. თქვენთან ორი თხოვნა მაქვს. პირველი: გთხოვთ, გააგრძელოთ ეს ვიზა სამი თვით. მეორე: გთხოვთ, მითხრათ, რომელი დოკუმენტები არის საჭირო. პასპორტი და სკოლის წერილი უკვე მაქვს. თუ საჭიროა, ხვალ დილით თქვენთან მოსვლა შემიძლია. მაპატიეთ შეცდომები, რადგან ქართულად ჯერ კარგად ვერ ვწერ. დიდი მადლობა დახმარებისთვის. პატივისცემით, ჯეიმსი",
    "The model never slips into შენ forms: the greeting, the question and both requests (გააგრძელოთ, მითხრათ) all use the polite -თ forms."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger at a gathering and ask how they are.",
    "criteria": [
     "Uses the respectful verb ბრძანდებით",
     "Does not use the informal ხარ"
    ],
    "model": [
     "როგორ ბრძანდებით?",
     "How are you? (polite)"
    ],
    "evidence": [
     "როგორ ბრძანდებით?",
     "How are you? (polite)"
    ]
   },
   {
    "prompt": "You are a waiter asking a guest whom you do not know whether they want to place an order.",
    "criteria": [
     "Uses the courtesy verb გნებავთ",
     "Uses the -თ plural/polite ending"
    ],
    "model": [
     "გნებავთ რომ შეუკვეთოთ?",
     "Would you like to order?"
    ],
    "evidence": [
     "გნებავთ რომ შეუკვეთოთ?",
     "Would you like to order?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "შუქის გამორთვა: verbal nouns",
  "goal": "Use verbal nouns where English uses “to …” or “-ing”, with their objects in the genitive, and read formal sentences that use verbal nouns as subjects.",
  "can": [
   "I can say what someone decided, knew how or forgot to do: მან გადაწყვიტა ბელგიაში გადასვლა; მას დაავიწყდა შუქის გამორთვა.",
   "I can put the object of a verbal noun in the genitive: კომპიუტერების შეკეთება.",
   "I can recognise verbal nouns with case endings: საუბრით, შენახვას, წასვლას."
  ],
  "words": [
   [
    "გადაწყვიტა",
    "decided",
    "v",
    "gadats'q'vit'a"
   ],
   [
    "გადასვლა",
    "moving (to another place)",
    "n",
    "gadasvla"
   ],
   [
    "შეკეთება",
    "repairing, repair",
    "n",
    "shek'eteba"
   ],
   [
    "გამორთვა",
    "switching off",
    "n",
    "gamortva"
   ],
   [
    "დაავიწყდა",
    "(he, she) forgot",
    "v",
    "daavits'q'da"
   ],
   [
    "შუქი",
    "light",
    "n",
    "shuki"
   ],
   [
    "იცოდა",
    "knew; knew how to",
    "v",
    "itsoda"
   ],
   [
    "სწავლა",
    "studying, learning",
    "n",
    "sts'avla"
   ],
   [
    "საუბრით",
    "by talking (from საუბარი, talk)",
    "n",
    "saubrit"
   ],
   [
    "ძილი",
    "sleep",
    "n",
    "dzili"
   ],
   [
    "დაწოლა",
    "lying down, going to bed",
    "n",
    "dats'ola"
   ],
   [
    "მოგზაურობა",
    "travelling, travel",
    "n",
    "mogzauroba"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns as objects and subjects",
   "summary": "Use a verbal noun where English uses “to …”: მან გადაწყვიტა ბელგიაში გადასვლა (man gadats'q'vit'a belgiashi gadasvla) — she decided to move to Belgium.",
   "body": [
    "Where English uses “to …” or “-ing” after verbs such as decide, know how, forget, love or want, Georgian often uses a **verbal noun**, a noun made from the verb: მან გადაწყვიტა ბელგიაში **გადასვლა** (she decided to move to Belgium), მე მიყვარს ისტორიის **სწავლა** (I like studying history), მარიას **ძილი** უნდა (Mary wants to sleep).",
    "Because the verbal noun is a noun, its own object stands before it in the **genitive** (**-ის**), like English “the switching-off of the light”: მას დაავიწყდა **შუქის გამორთვა** (he forgot to turn off the light), მარიამ იცოდა **კომპიუტერების შეკეთება** (Mary knew how to fix the computers). A place keeps its own ending: **ბელგიაში** გადასვლა (moving to Belgium).",
    "A verbal noun takes case endings like any other noun. With **-ით** (by, with) it means “by doing”: ძალიან გავერთე ტომთან **საუბრით** (I had a lot of fun talking with Tom). As the object of a future verb it takes the dative **-ს**: ინფორმაციის **შენახვას** შეძლებ (you will be able to store information), and after **აპირებთ** (you intend): თუ სალაშქროდ **წასვლას** აპირებთ (if you are going to camp out).",
    "In formal and written Georgian a verbal noun is often the subject of the sentence: თხების **მოშინაურება**, როგორც ჩანს, პირველად დაახლოებით 10 000 წლის წინ, ირანში, ზაგროსის მთებში მოხდა (goats seem to have been first domesticated about 10,000 years ago in Iran), and მრავალრიცხოვან ქვეყნებში **მოგზაურობა** … გულისხმობს ვიზის **მოპოვებასა** და საპასპორტო კონტროლის მრავალჯერ **გავლას** (travelling through many countries means getting visas and going through passport control many times)."
   ],
   "ex": [
    [
     "მან გადაწყვიტა ბელგიაში გადასვლა.",
     "man gadats'q'vit'a belgiashi gadasvla. — She decided to move to Belgium."
    ],
    [
     "მას დაავიწყდა შუქის გამორთვა.",
     "mas daavits'q'da shukis gamortva. — He forgot to turn off the light."
    ],
    [
     "მარიამ იცოდა კომპიუტერების შეკეთება.",
     "mariam itsoda k'omp'iut'erebis shek'eteba. — Mary knew how to fix the computers."
    ],
    [
     "მე მიყვარს ისტორიის სწავლა.",
     "me miq'vars ist'oriis sts'avla. — I like studying history."
    ],
    [
     "ძალიან გავერთე ტომთან საუბრით.",
     "dzalian gaverte t'omtan saubrit. — I had a lot of fun talking with Tom."
    ],
    [
     "მარიას ძილი უნდა.",
     "marias dzili unda. — Mary wants to sleep."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: She decided to move to Belgium.",
     [
      "მან გადაწყვიტა ბელგიაში გადასვლა."
     ]
    ],
    [
     "Say in Georgian: He forgot to turn off the light.",
     [
      "მას დაავიწყდა შუქის გამორთვა."
     ]
    ],
    [
     "Say in Georgian: Mary knew how to fix the computers.",
     [
      "მარიამ იცოდა კომპიუტერების შეკეთება."
     ]
    ],
    [
     "Say in Georgian: I like studying history.",
     [
      "მე მიყვარს ისტორიის სწავლა."
     ]
    ],
    [
     "Say in Georgian, with the name მარია: Mary wants to sleep.",
     [
      "მარიას ძილი უნდა."
     ]
    ],
    [
     "Say in Georgian: I had a lot of fun talking with Tom.",
     [
      "ძალიან გავერთე ტომთან საუბრით."
     ]
    ]
   ],
   "mistake": [
    "მას დაავიწყდა შუქი გამორთვა.",
    "მას დაავიწყდა შუქის გამორთვა.",
    "The object of a verbal noun goes in the genitive -ის: შუქის გამორთვა, literally “the switching-off of the light”."
   ]
  },
  "dialogue": {
   "title": "Mary's news",
   "lines": [
    [
     "A",
     "მერიმ რამე გითხრა?",
     "merim rame gitkhra? — Did Mary tell you anything?"
    ],
    [
     "B",
     "დიახ. მან გადაწყვიტა ბელგიაში გადასვლა.",
     "diakh. man gadats'q'vit'a belgiashi gadasvla. — Yes. She has decided to move to Belgium."
    ],
    [
     "A",
     "რატომ?",
     "rat'om? — Why?"
    ],
    [
     "B",
     "მერის ფრანგულის სწავლა უნდა.",
     "meris prangulis sts'avla unda. — Mary wants to study French."
    ],
    [
     "A",
     "შენ? ბელგიაში წასვლა არ გინდა?",
     "shen? belgiashi ts'asvla ar ginda? — And you? Don't you want to go to Belgium?"
    ],
    [
     "B",
     "არა. დაწოლა მინდა!",
     "ara. dats'ola minda! — No. I want to go to bed!"
    ],
    [
     "A",
     "კარგი. ღამე მშვიდობის!",
     "k'argi. ghame mshvidobis! — All right. Goodnight!"
    ]
   ],
   "qs": [
    {
     "q": "What has Mary decided?",
     "a": [
      "to move to Belgium",
      "move to Belgium",
      "she decided to move to Belgium"
     ]
    },
    {
     "q": "What does Mary want to study?",
     "a": [
      "French"
     ]
    },
    {
     "q": "What does B want to do?",
     "a": [
      "go to bed",
      "to go to bed",
      "sleep"
     ]
    }
   ]
  },
  "text": {
   "title": "Before you travel",
   "kind": "Article",
   "paras": [
    [
     "ევროპა არის შედარებით პატარა კონტინენტი, თუმცა მრავალ დამოუკიდებელ ქვეყანას მოიცავს. მრავალრიცხოვან ქვეყნებში მოგზაურობა, ჩვეულებრივ პირობებში, გულისხმობს ვიზის მოპოვებასა და საპასპორტო კონტროლის მრავალჯერ გავლას.",
     "evrop'a aris shedarebit p'at'ara k'ont'inent'i, tumtsa mraval damouk'idebel kveq'anas moitsavs. mravalritskhovan kveq'nebshi mogzauroba, chveulebriv pirobebshi, guliskhmobs vizis mop'ovebasa da sap'asp'ort'o k'ont'rolis mravaljer gavlas. — Europe is a relatively small continent but with many independent countries. Under normal circumstances, travelling through many countries means getting visas and going through passport control many times."
    ],
    [
     "თუ სალაშქროდ წასვლას აპირებთ, წაიღეთ გასაშლელი ლოგინი ან ჰამაკი, რათა თავი დაიცვათ გველებისგან, მორიელებისგან და სხვა მსგავსი არსებებისგან. ადგილზე ვიზიტი შეიძლება მარტივად დაკომპლექტდეს ტბაზე ნავით გასეირნებასთან ერთად.",
     "tu salashkrod ts'asvlas ap'irebt, ts'aighet gasashleli logini an hamak'i, rata tavi daitsvat gvelebisgan, morielebisgan da skhva msgavsi arsebebisgan. adgilze vizit'i sheidzleba mart'ivad dak'omp'lekt'des t'baze navit gaseirnebastan ertad. — If you are going to camp out, bring a camp cot or hammock to keep you away from snakes, scorpions and such. A visit to the site can be conveniently combined with a boat trip on the lake."
    ],
    [
     "თუ დრონს იყენებთ, კარგად შეამოწმეთ თუ რისი გადაღების უფლება გაქვთ და რისთვის დაგჭირდებათ დამატებით თანხმობის ან ლიცენზიის მიღება. Wild Card-ის შეძენა, რითაც მოგენიჭებათ სამხრეთ აფრიკის პარკის ნაწილის ან სრულად სამხრეთ აფრიკის ეროვნული პარკის საშვი, შესაძლოა ასევე მომგებიანი იყოს.",
     "tu drons iq'enebt, k'argad sheamots'met tu risi gadaghebis upleba gakvt da ristvis dagch'irdebat damat'ebit tankhmobis an litsenziis migheba. Wild Card-is shedzena, ritats mogenich'ebat samkhret aprik'is p'ark'is nats'ilis an srulad samkhret aprik'is erovnuli p'ark'is sashvi, shesadzloa asve momgebiani iq'os. — If you use a drone, check well in advance what you are allowed to film and what permits or additional licences you will need. It may also be worth buying a Wild Card, which gives entry to some or all of South Africa's national parks."
    ]
   ],
   "qs": [
    {
     "q": "What does travelling through many European countries usually involve?",
     "a": [
      "getting visas and going through passport control",
      "visas and passport control"
     ]
    },
    {
     "q": "What should you take if you are going to camp out?",
     "a": [
      "a camp cot or a hammock",
      "a hammock",
      "a camp cot"
     ]
    },
    {
     "q": "What should drone users check?",
     "a": [
      "what they are allowed to film",
      "what they may film and what permits they need"
     ]
    }
   ]
  }
 }
]);
