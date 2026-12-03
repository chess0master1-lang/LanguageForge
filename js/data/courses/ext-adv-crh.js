import { advBlock } from './_adv.js';

// Crimean Tatar B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CRH = advBlock('crh', 18, [
 {
  "level": "A1",
  "title": "Qayda caşaysız? Asking questions",
  "goal": "Ask simple questions with qayda, kim and saat qaçta, and turn a statement into a yes/no question with -mı / -mi.",
  "can": [
   "Ask where someone lives: Qayda caşaysız?",
   "Ask yes/no questions with -mı / -mi: Qızımnı kördiñmi?",
   "Ask about opening hours: Tükân saat qaçta qapala?"
  ],
  "words": [
   [
    "qayda",
    "where",
    "adv"
   ],
   [
    "kim",
    "who",
    "pron"
   ],
   [
    "qaçta",
    "at what time",
    "adv"
   ],
   [
    "saat",
    "hour, o'clock",
    "n"
   ],
   [
    "tükân",
    "shop, store",
    "n"
   ],
   [
    "qapala",
    "closes",
    "v"
   ],
   [
    "caşaysız",
    "you live (polite)",
    "v"
   ],
   [
    "kördiñmi",
    "did you see? (informal)",
    "v"
   ],
   [
    "qızım",
    "my daughter",
    "n"
   ],
   [
    "bizim",
    "our",
    "pron"
   ],
   [
    "evimiz",
    "our home",
    "n"
   ],
   [
    "körmedim",
    "I did not see",
    "v"
   ],
   [
    "bilmeyim",
    "I don't know",
    "v"
   ]
  ],
  "grammar": {
   "title": "Question words and the question particle -mı / -mi",
   "summary": "Add -mı / -mi to the verb to ask a yes/no question: Qızımnı kördiñmi? means 'Did you see my daughter?'",
   "body": [
    "A question word stands where the answer would stand, usually just before the verb. **Qayda caşaysız?** means 'Where do you live?'; the answer puts a place in the same slot: Men Aqmescitte yaşayım. You will meet both **caşa-** and **yaşa-** 'to live' in Crimean Tatar sentences.",
    "To ask about time, use **saat qaçta** 'at what time': **qaç** is 'how many' and **-ta** is the 'at / in' ending you already know from Aqmescitte. **Tükân saat qaçta qapala?** means 'What time does the store close?'",
    "For a yes/no question, attach **-mı** or **-mi** to the end of the verb. It follows vowel harmony: front vowels take **-mi** (**Qızımnı kördiñmi?** 'Did you see my daughter?'), back vowels take **-mı** (**Qarnıñ aşıqtımı?** 'Are you hungry?').",
    "Politeness is shown on the verb: **kördiñmi?** speaks to a friend, **kördiñizmi?** to an older person or a stranger. The one-word question **Kim?** means 'Who?', as in **Kim? Men?** 'Who? Me?'"
   ],
   "ex": [
    [
     "Qayda caşaysız?",
     "Where do you live?"
    ],
    [
     "Tükân saat qaçta qapala?",
     "What time does the store close?"
    ],
    [
     "Qızımnı kördiñmi?",
     "Did you see my daughter?"
    ],
    [
     "Qızımnı kördiñizmi?",
     "Did you see my daughter? (polite)"
    ],
    [
     "Qarnıñ aşıqtımı?",
     "Are you hungry?"
    ],
    [
     "Kim? Men?",
     "Who? Me?"
    ]
   ],
   "drills": [
    [
     "Ask a stranger politely in Crimean Tatar: Where do you live?",
     [
      "Qayda caşaysız?"
     ]
    ],
    [
     "Ask in Crimean Tatar: What time does the store close?",
     [
      "Tükân saat qaçta qapala?"
     ]
    ],
    [
     "Ask a friend (informal you): Did you see my daughter?",
     [
      "Qızımnı kördiñmi?"
     ]
    ],
    [
     "Ask an older stranger (polite you): Did you see my daughter?",
     [
      "Qızımnı kördiñizmi?"
     ]
    ],
    [
     "Ask a friend in Crimean Tatar: Are you hungry?",
     [
      "Qarnıñ aşıqtımı?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A lost daughter",
   "lines": [
    [
     "A",
     "Selâm! Qayda caşaysız?",
     "Hello! Where do you live?"
    ],
    [
     "B",
     "Men Aqmescitte yaşayım. Bu bizim evimiz.",
     "I live in Aqmescit. This is our home."
    ],
    [
     "A",
     "Qızımnı kördiñizmi?",
     "Did you see my daughter?"
    ],
    [
     "B",
     "Eş birevini körmedim.",
     "I haven't seen anybody."
    ],
    [
     "A",
     "Tükân saat qaçta qapala?",
     "What time does the store close?"
    ],
    [
     "B",
     "Bilmeyim.",
     "I don't know."
    ],
    [
     "A",
     "Sağ oluñız!",
     "Thank you!"
    ],
    [
     "B",
     "Sağlıqnen qalıñız!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Where does B live?",
     "a": [
      "In Aqmescit",
      "Aqmescit"
     ]
    },
    {
     "q": "Has B seen A's daughter?",
     "a": [
      "No",
      "No, B has not seen anybody"
     ]
    },
    {
     "q": "Does B know when the store closes?",
     "a": [
      "No",
      "B does not know"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Ötmek taze degil: describing things",
  "goal": "Describe things with adjectives and çoq, and deny a description with degil.",
  "can": [
   "Describe with an adjective: Bu bayraq çoq güzel.",
   "Deny a description with degil / degilim: Ötmek taze degil.",
   "Put a description in the past with edi: Keçken yaz çoq sıcaq edi."
  ],
  "words": [
   [
    "taze",
    "fresh",
    "adj"
   ],
   [
    "bayraq",
    "flag",
    "n"
   ],
   [
    "balaban",
    "big, large",
    "adj"
   ],
   [
    "maşina",
    "car",
    "n"
   ],
   [
    "keçken",
    "last, past",
    "adj"
   ],
   [
    "yaz",
    "summer",
    "n"
   ],
   [
    "sıcaq",
    "hot",
    "adj"
   ],
   [
    "çoq",
    "very; much",
    "adv"
   ],
   [
    "degil",
    "not (with nouns and adjectives)",
    "particle"
   ],
   [
    "degilim",
    "I am not",
    "particle"
   ],
   [
    "yazı",
    "handwriting, writing",
    "n"
   ],
   [
    "aqlısıñız",
    "you are right",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Adjectives, çoq and degil",
   "summary": "Deny a description by putting degil after it: Ötmek taze degil means 'The bread is not fresh.'",
   "body": [
    "An adjective stands before its noun: **balaban maşinam** 'my big car', as in **Menim balaban maşinam bar.** 'I have a big car.'",
    "To say what something is like, put the adjective at the end; no word for 'is' is needed. **çoq** before the adjective means 'very': **Bu bayraq çoq güzel.** 'This flag is very beautiful.'",
    "To deny a description, add **degil** after it: **Ötmek taze degil.** 'The bread is not fresh.' It also denies nouns: **Bu onıñ yazısı degil.** 'This is not his handwriting.' With 'I', it takes a person ending: **Men ekiyüzlü degilim.** 'I'm not a hypocrite.'",
    "To put a description in the past, add **edi** 'was' at the end: **Keçken yaz çoq sıcaq edi.** 'Last summer was very hot.'"
   ],
   "ex": [
    [
     "Bu bayraq çoq güzel.",
     "This flag is very beautiful."
    ],
    [
     "Ötmek taze degil.",
     "The bread is not fresh."
    ],
    [
     "Menim balaban maşinam bar.",
     "I have a big car."
    ],
    [
     "Keçken yaz çoq sıcaq edi.",
     "Last summer was very hot."
    ],
    [
     "Bu onıñ yazısı degil.",
     "This is not his handwriting."
    ],
    [
     "Men ekiyüzlü degilim.",
     "I'm not a hypocrite."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: The bread is not fresh.",
     [
      "Ötmek taze degil."
     ]
    ],
    [
     "Say in Crimean Tatar: This flag is very beautiful.",
     [
      "Bu bayraq çoq güzel."
     ]
    ],
    [
     "Say in Crimean Tatar: I have a big car.",
     [
      "Menim balaban maşinam bar."
     ]
    ],
    [
     "Say in Crimean Tatar: Last summer was very hot.",
     [
      "Keçken yaz çoq sıcaq edi."
     ]
    ],
    [
     "Say in Crimean Tatar: This is not his handwriting.",
     [
      "Bu onıñ yazısı degil."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the bakery",
   "lines": [
    [
     "A",
     "Selâm! Bir ötmek beriñiz.",
     "Hello! A loaf of bread, please."
    ],
    [
     "B",
     "Bu ötmek çoq taze.",
     "This bread is very fresh."
    ],
    [
     "A",
     "Ötmek taze degil!",
     "The bread is not fresh!"
    ],
    [
     "B",
     "Siz aqlısıñız. Başqa ne kerek?",
     "You're right. What else do you need?"
    ],
    [
     "A",
     "Başqa bir şey kerek degil. Sağ oluñız!",
     "Nothing else. Thank you!"
    ],
    [
     "B",
     "Sağlıqnen qalıñız!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for?",
     "a": [
      "Bread",
      "A loaf of bread"
     ]
    },
    {
     "q": "What is wrong with the bread?",
     "a": [
      "It is not fresh",
      "Not fresh"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a few sentences about things you own and about last summer: describe them with adjectives and çoq, and say one thing that is not true with degil.",
   "sub": "A good answer uses at least one adjective before a noun, one sentence with çoq, one with degil and one with edi.",
   "use": [
    "balaban",
    "taze"
   ],
   "model": [
    "Bu bizim evimiz. Menim balaban maşinam bar. Bu bayraq çoq güzel. Keçken yaz çoq sıcaq edi. Ötmek taze degil.",
    "The model mixes an adjective before a noun, çoq, degil and a past description with edi."
   ]
  }
 },
 {
  "level": "A2",
  "title": "O yigirmi yaşında: age, birth and work",
  "goal": "Say how old someone is, where they were born and what they work as.",
  "can": [
   "Give someone's age with yaşında: O yigirmi yaşında.",
   "Say where you were born: Men Qazahstanda doğdım.",
   "Say what you work as: Men aşçı olıp çalışam."
  ],
  "words": [
   [
    "yaşında",
    "aged, years old",
    "phrase"
   ],
   [
    "yigirmi",
    "twenty",
    "num"
   ],
   [
    "qırq",
    "forty",
    "num"
   ],
   [
    "doğdım",
    "I was born",
    "v"
   ],
   [
    "doğğan",
    "born",
    "adj"
   ],
   [
    "aşçı",
    "cook",
    "n"
   ],
   [
    "arqadaş",
    "friend",
    "n"
   ],
   [
    "qart",
    "old person",
    "n"
   ],
   [
    "öldi",
    "died",
    "v"
   ],
   [
    "taqım",
    "team",
    "n"
   ],
   [
    "gol",
    "goal",
    "n"
   ],
   [
    "matç",
    "match, game",
    "n"
   ]
  ],
  "grammar": {
   "title": "Age, birthplace and occupation",
   "summary": "Give age with a number and yaşında: O yigirmi yaşında means 'She is twenty years old.'",
   "body": [
    "To give someone's age, put the number before **yaşında**: **O yigirmi yaşında.** 'She is twenty years old.', **O qırq yaşında.** 'She's forty.' No word for 'is' is needed.",
    "To say how old someone was when something happened, add **olğanda** 'when (he/she) was': **Nilsen on dört yaşında olğanda, onıñ babası öldi.** 'Nielsen's father died when she was fourteen years old.'",
    "For your birthplace, put the place with the 'in' ending and the past verb: **Men Qazahstanda doğdım.** 'I was born in Kazakhstan.' The form **doğğan** describes a person: in the reading, **Zagreb şeerinde doğğan Bobek** means 'Bobek, born in Zagreb'.",
    "To say what you work as, use the job word with **olıp çalışam**, literally 'being a ..., I work': **Men aşçı olıp çalışam.** 'I work as a cook.' The pronoun can be left out: **Aşçı olıp çalışam.**"
   ],
   "ex": [
    [
     "O yigirmi yaşında.",
     "She is twenty years old."
    ],
    [
     "O qırq yaşında.",
     "She's forty."
    ],
    [
     "Men Qazahstanda doğdım.",
     "I was born in Kazakhstan."
    ],
    [
     "Men aşçı olıp çalışam.",
     "I work as a cook."
    ],
    [
     "Nilsen on dört yaşında olğanda, onıñ babası öldi.",
     "Nielsen's father died when she was fourteen years old."
    ],
    [
     "Qart öz odasında öldi.",
     "The old person died in their room."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: She is twenty years old.",
     [
      "O yigirmi yaşında."
     ]
    ],
    [
     "Say in Crimean Tatar: She's forty.",
     [
      "O qırq yaşında."
     ]
    ],
    [
     "Say in Crimean Tatar: I was born in Kazakhstan.",
     [
      "Men Qazahstanda doğdım."
     ]
    ],
    [
     "Say in Crimean Tatar: I work as a cook.",
     [
      "Men aşçı olıp çalışam.",
      "Aşçı olıp çalışam."
     ]
    ],
    [
     "Say in Crimean Tatar: I have five friends.",
     [
      "Menim beş arqadaşım bar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A new colleague",
   "lines": [
    [
     "A",
     "Selâm! Adıñız ne?",
     "Hello! What's your name?"
    ],
    [
     "B",
     "Adım Ayşe. Men aşçı olıp çalışam.",
     "My name is Ayşe. I work as a cook."
    ],
    [
     "A",
     "Qayda caşaysız?",
     "Where do you live?"
    ],
    [
     "B",
     "Men Qazahstanda doğdım, amma Aqmescitte yaşayım.",
     "I was born in Kazakhstan, but I live in Aqmescit."
    ],
    [
     "A",
     "Menim eki balam bar. Siz?",
     "I have two children. And you?"
    ],
    [
     "B",
     "Menim bir qızım bar. O yigirmi yaşında.",
     "I have a daughter. She is twenty years old."
    ]
   ],
   "qs": [
    {
     "q": "What does Ayşe work as?",
     "a": [
      "A cook",
      "She is a cook"
     ]
    },
    {
     "q": "Where was Ayşe born?",
     "a": [
      "In Kazakhstan",
      "Kazakhstan"
     ]
    },
    {
     "q": "How old is Ayşe's daughter?",
     "a": [
      "Twenty",
      "20"
     ]
    }
   ]
  },
  "text": {
   "title": "Stjepan Bobek, footballer",
   "kind": "Article",
   "paras": [
    [
     "Hırvatistan paytahtı Zagreb şeerinde doğğan Bobek, \"Partizan\" adlı Belgrad futbol taqımında oynağanda nam qazana. O, bu taqımğa 1945 senesi qoşulıp, 1958 senesine qadar olarnen oynay.",
     "Born in the Croatian capital, Zagreb, Bobek gained fame while playing for Partizan Belgrade. He joined them in 1945 and stayed until 1958."
    ],
    [
     "Bu taqımda oynağan müddeti devamında, o 468 matçta 403 gol ura. Bobekten ğayrı iç kimse klub içün bu qadar matçqa çıqamay ve o qadar gol urıp olamay.",
     "During his time with the team, he scored 403 goals in 468 appearances. No one else has ever made more appearances or scored more goals for the club than Bobek."
    ],
    [
     "1995 senesi o, \"Partizan\" tarihınıñ eñ yahşı oyuncısı olaraq saylâna.",
     "In 1995 he was voted the best player in Partizan's history."
    ]
   ],
   "qs": [
    {
     "q": "Where was Bobek born?",
     "a": [
      "In Zagreb",
      "Zagreb"
     ]
    },
    {
     "q": "When did he join Partizan?",
     "a": [
      "In 1945",
      "1945"
     ]
    },
    {
     "q": "How many goals did he score for the team?",
     "a": [
      "403",
      "403 goals"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short profile of yourself or of someone you know: name, where they were born, where they live, what they work as and how old a family member is.",
   "sub": "A good answer uses doğdım or doğğan, olıp çalışam, and a number with yaşında.",
   "use": [
    "yaşında",
    "aşçı",
    "doğdım"
   ],
   "model": [
    "Adım Ayşe. Men Qazahstanda doğdım, amma Aqmescitte yaşayım. Men aşçı olıp çalışam. Menim beş arqadaşım bar. Menim bir qızım bar. O yigirmi yaşında.",
    "The model covers birthplace, home, job, friends and a family member's age with yaşında."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kelgende, bundan soñ: telling events in order",
  "goal": "Narrate past events in sequence with -ğanda / -gende, -dan soñ, bundan soñ, soñra and -mezden evel.",
  "can": [
   "Say 'when' with -ğanda / -gende: Memur kelgende, kvartirada patlav oldı.",
   "Say 'after' and 'after that' with -dan soñ and bundan soñ",
   "Say 'before doing' with -mezden evel"
  ],
  "words": [
   [
    "kelgende",
    "when (he/she) came",
    "v"
   ],
   [
    "soñra",
    "then, later",
    "adv"
   ],
   [
    "soñradan",
    "later, subsequently",
    "adv"
   ],
   [
    "evel",
    "before",
    "adv"
   ],
   [
    "memur",
    "official",
    "n"
   ],
   [
    "patlav",
    "explosion",
    "n"
   ],
   [
    "aydavcı",
    "driver",
    "n"
   ],
   [
    "zarar",
    "harm, damage",
    "n"
   ],
   [
    "yaralanğan",
    "injured",
    "adj"
   ],
   [
    "kimse",
    "nobody, anybody",
    "pron"
   ],
   [
    "seyaat",
    "travel",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: -ğanda, -dan soñ, -mezden evel",
   "summary": "Add -ğanda / -gende to a verb for 'when': Memur kelgende, kvartirada patlav oldı means 'When the official arrived, the apartment exploded.'",
   "body": [
    "The ending **-ğanda / -gende** on a verb makes a 'when' clause that comes first: **Memur kelgende, kvartirada patlav oldı.** 'When the official arrived, the apartment exploded.' After a back-vowel stem it is **-ğanda**: **Arhey başlağanda Dünya bayağı suvuğan edi.** 'By the beginning of the Archean, the Earth had cooled significantly.'",
    "For 'after', put **soñ** after a noun with the 'from' ending: **Ay mesafeleri 1790 yılından soñ umumiy qullanuvğa berildi.** 'Lunar distances came into general use after 1790.' **Bundan soñ** 'after this' opens the next step: **Bundan soñ Nilsen tek sanada çıqışlarnı yaptı.**",
    "For 'before doing', use **-mezden evel**: **Yer kürresini icat etmezden evel Behaym çoq seyaat etti.** 'Before constructing the globe, Behaim had traveled extensively.'",
    "Short adverbs move the story on: **Soñra** 'then' (**Soñra sanağa Mevleviler çıqtı.**), and in the reading **İlk-başta** 'at first' and **Soñradan** 'later'."
   ],
   "ex": [
    [
     "Memur kelgende, kvartirada patlav oldı.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Arhey başlağanda Dünya bayağı suvuğan edi.",
     "By the beginning of the Archean, the Earth had cooled significantly."
    ],
    [
     "Ay mesafeleri 1790 yılından soñ umumiy qullanuvğa berildi.",
     "Lunar distances came into general use after 1790."
    ],
    [
     "Bundan soñ Nilsen tek sanada çıqışlarnı yaptı.",
     "Thereafter, Nielsen acted only on stage."
    ],
    [
     "Yer kürresini icat etmezden evel Behaym çoq seyaat etti.",
     "Before constructing the globe, Behaim had traveled extensively."
    ],
    [
     "Soñra sanağa Mevleviler çıqtı.",
     "Then Whirling Dervishes took to the stage."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: When the official arrived, the apartment exploded.",
     [
      "Memur kelgende, kvartirada patlav oldı."
     ]
    ],
    [
     "Say in Crimean Tatar: Thereafter, Nielsen acted only on stage.",
     [
      "Bundan soñ Nilsen tek sanada çıqışlarnı yaptı."
     ]
    ],
    [
     "Say in Crimean Tatar: Then Whirling Dervishes took to the stage.",
     [
      "Soñra sanağa Mevleviler çıqtı."
     ]
    ],
    [
     "Say in Crimean Tatar: Before constructing the globe, Behaim had traveled extensively.",
     [
      "Yer kürresini icat etmezden evel Behaym çoq seyaat etti."
     ]
    ],
    [
     "Say in Crimean Tatar: Lunar distances came into general use after 1790.",
     [
      "Ay mesafeleri 1790 yılından soñ umumiy qullanuvğa berildi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did you do yesterday?",
   "lines": [
    [
     "A",
     "Dün ne yaptıñız?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "İlk-başta bazarğa bardım.",
     "At first I went to the market."
    ],
    [
     "A",
     "Bundan soñ?",
     "After that?"
    ],
    [
     "B",
     "Soñra evge bardım.",
     "Then I went home."
    ],
    [
     "A",
     "Evge kelgende ne oldı?",
     "What happened when you got home?"
    ],
    [
     "B",
     "Evge kelgende, evde kimse yoq edi. Soñradan qızım keldi.",
     "When I got home, nobody was there. Later my daughter came."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "To the market",
      "The market"
     ]
    },
    {
     "q": "Who was at home when B arrived?",
     "a": [
      "Nobody",
      "No one"
     ]
    },
    {
     "q": "Who came later?",
     "a": [
      "B's daughter",
      "The daughter"
     ]
    }
   ]
  },
  "text": {
   "title": "Car crashes into a house",
   "kind": "Article",
   "paras": [
    [
     "Araba çarpışqan maalde evde 3 kişi olğanına baqmadan, iç birisi zarar körmegen. Ancaq aydavcı başından ağır yaralanğan.",
     "Although three people were inside the house when the car impacted it, none of them were hurt. However, the driver sustained serious injuries to the head."
    ],
    [
     "İlk-başta o, Great Yarmouth'taki James Paget hastahanesine yatqızıla.",
     "He was initially hospitalised in the James Paget Hospital in Great Yarmouth."
    ],
    [
     "Soñradan o, Cambridgeteki Addenbrooke hastahanesine avuştırıla.",
     "He was subsequently relocated to Addenbrooke's Hospital in Cambridge."
    ]
   ],
   "qs": [
    {
     "q": "How many people were in the house?",
     "a": [
      "Three",
      "3"
     ]
    },
    {
     "q": "Who was injured?",
     "a": [
      "The driver",
      "Only the driver"
     ]
    },
    {
     "q": "Which hospital was he taken to first?",
     "a": [
      "James Paget Hospital",
      "The James Paget Hospital in Great Yarmouth"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "… dep ayttı: reporting what people said",
  "goal": "Report what someone said with dedi, dep ayttı / dep bildirdi, -ğanını ayttı and aytqanına köre.",
  "can": [
   "Quote someone with dedi: WiFi qapı zili yaptı, dedi.",
   "Report a statement with dep bildirdi or -ğanını ayta edi",
   "Give a source with aytqanına köre"
  ],
  "words": [
   [
    "dedi",
    "said",
    "v"
   ],
   [
    "dep",
    "saying (introduces reported words)",
    "particle"
   ],
   [
    "ayttı",
    "said, told",
    "v"
   ],
   [
    "bildirdi",
    "announced, reported",
    "v"
   ],
   [
    "aytqanına köre",
    "according to what (someone) said",
    "phrase"
   ],
   [
    "eken",
    "apparently, it is said",
    "particle"
   ],
   [
    "anası",
    "his/her mother",
    "n"
   ],
   [
    "şok",
    "shock",
    "n"
   ],
   [
    "adise",
    "incident, event",
    "n"
   ],
   [
    "telüke",
    "danger, threat",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech: dedi, dep, -ğanını",
   "summary": "Put dedi after a quotation: WiFi qapı zili yaptı, dedi means 'He built a WiFi door bell, he said.'",
   "body": [
    "The simplest report quotes the words and adds **dedi** 'said' at the end: **WiFi qapı zili yaptı, dedi.** 'He built a WiFi door bell, he said.' The speaker can come first: **Anası: \"Epimiz şokta edik\", – dedi.** '\"We were all simply in shock,\" the mother stated.'",
    "The word **dep** 'saying' closes the reported words and is followed by a verb of saying such as **bildirdi** 'announced' or **ayttı** 'said': **Tınç okean Tsunami İhtar Merkezi, tsunami alâmetleri yoq, dep bildirdi.**",
    "Instead of quoting, you can turn the statement into a noun with **-ğanını / -kenini** and make it the object of the verb: **Rassel bile bu aksiomanıñ kerçekten mantıqqa ait olmağanını ayta edi.** 'Even Russell said that this axiom did not really belong to logic.' Compare **taqiq etkenlerini bildirdiler** 'said they were investigating'.",
    "To name your source, use **aytqanına köre** 'according to what ... said'. In the attested example the reported fact also ends in **eken**, which these sentences use for second-hand information: **Qasırğalar milliy merkezi (NHC) aytqanına köre, al-azırda \"Jerry\" qara içün er angi bir telüke teşkil etmemekte eken.**"
   ],
   "ex": [
    [
     "WiFi qapı zili yaptı, dedi.",
     "He built a WiFi door bell, he said."
    ],
    [
     "Anası: \"Epimiz şokta edik\", – dedi.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "Tınç okean Tsunami İhtar Merkezi, tsunami alâmetleri yoq, dep bildirdi.",
     "Also the Pacific Tsunami Warning Center said that there was no Tsunami indication."
    ],
    [
     "Rassel bile bu aksiomanıñ kerçekten mantıqqa ait olmağanını ayta edi.",
     "Even Russell said that this axiom did not really belong to logic."
    ],
    [
     "ABD Arbiy-deñiz quvetleri de bu adiseni taqiq etkenlerini bildirdiler.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Qasırğalar milliy merkezi (NHC) aytqanına köre, al-azırda \"Jerry\" qara içün er angi bir telüke teşkil etmemekte eken.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: He built a WiFi door bell, he said.",
     [
      "WiFi qapı zili yaptı, dedi."
     ]
    ],
    [
     "Say in Crimean Tatar: \"We were all simply in shock,\" the mother stated.",
     [
      "Anası: \"Epimiz şokta edik\", – dedi."
     ]
    ],
    [
     "Say in Crimean Tatar: The US Navy also said they were investigating the incident.",
     [
      "ABD Arbiy-deñiz quvetleri de bu adiseni taqiq etkenlerini bildirdiler."
     ]
    ],
    [
     "Say in Crimean Tatar: Even Russell said that this axiom did not really belong to logic.",
     [
      "Rassel bile bu aksiomanıñ kerçekten mantıqqa ait olmağanını ayta edi."
     ]
    ],
    [
     "Say in Crimean Tatar: The Pacific Tsunami Warning Center said that there was no tsunami indication.",
     [
      "Tınç okean Tsunami İhtar Merkezi, tsunami alâmetleri yoq, dep bildirdi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did they say?",
   "lines": [
    [
     "A",
     "Selâm! Ayşe ne dedi?",
     "Hello! What did Ayşe say?"
    ],
    [
     "B",
     "\"Menim vaqtım yoq\", dedi.",
     "She said, \"I don't have time.\""
    ],
    [
     "A",
     "Ne içün?",
     "Why?"
    ],
    [
     "B",
     "Yarın Bağçasarayğa baracaq eken.",
     "Apparently she is going to Bağçasaray tomorrow."
    ],
    [
     "A",
     "Memet ne dedi?",
     "What did Memet say?"
    ],
    [
     "B",
     "Memet, \"Men hastam, başım ağrıy\", dep ayttı.",
     "Memet said, \"I'm ill, my head hurts.\""
    ],
    [
     "A",
     "O zaman ekimge barmaq kerek.",
     "Then he has to go to the doctor."
    ],
    [
     "B",
     "Siz aqlısıñız.",
     "You're right."
    ]
   ],
   "qs": [
    {
     "q": "Why doesn't Ayşe have time?",
     "a": [
      "She is going to Bağçasaray tomorrow",
      "She is going to Bağçasaray"
     ]
    },
    {
     "q": "What is wrong with Memet?",
     "a": [
      "He is ill and has a headache",
      "His head hurts"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Saylamalısıñız: must and should",
  "goal": "Express obligation and give advice with -malı / -meli, kerek and polite imperatives.",
  "can": [
   "Say what must be done with -malı / -meli: Coğrafiy enlik muqaytlıqnen qullanılmalıdır.",
   "Advise someone with -malısıñız: … diqqatnen saylamalısıñız.",
   "Give polite instructions with -ñız / -iñiz and warn with -mañız"
  ],
  "words": [
   [
    "uçaq",
    "aircraft, plane",
    "n"
   ],
   [
    "şirket",
    "company",
    "n"
   ],
   [
    "yolcu",
    "passenger, traveller",
    "n"
   ],
   [
    "diqqatnen",
    "carefully",
    "adv"
   ],
   [
    "muqaytlıqnen",
    "with care",
    "adv"
   ],
   [
    "ayırtmaq",
    "to book, to reserve",
    "v"
   ],
   [
    "telefon",
    "telephone",
    "n"
   ],
   [
    "tevsiye",
    "advice, recommendation",
    "n"
   ],
   [
    "telükesizlik",
    "safety",
    "n"
   ],
   [
    "işaret",
    "sign",
    "n"
   ],
   [
    "çanta",
    "bag",
    "n"
   ],
   [
    "seçim",
    "choice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation and advice with -malı / -meli",
   "summary": "Add -malı / -meli to a verb for 'must, should': Coğrafiy enlik muqaytlıqnen qullanılmalıdır means 'Geographic latitude must be used with care.'",
   "body": [
    "The ending **-malı / -meli** on a verb stem means 'must' or 'should'. In written statements it often adds **-dır**: **Coğrafiy enlik muqaytlıqnen qullanılmalıdır.** 'Geographic latitude must be used with care.' It also states a logical necessity: **b2 çift olğanından, b çift olmalıdır.** 'Since b2 is even, b must be even.'",
    "With a person ending it gives advice to someone: **saylamalısıñız** 'you should choose', as in **Bir ittifaqta sıq-sıq uçqan yolcular içün uçaq şirketiñizni diqqatnen saylamalısıñız.**",
    "On a passive verb it says what must be done without naming who does it: **Seçimler, istenilgen lâkin bir birini tışlağan areketler arasında yapılmalı.** 'Choices must be made between desirable yet mutually exclusive actions.' Compare the **kerek** form you know: **... vaqia yerini baqıp çıqmaq kereksiñiz.** 'you must survey the scene'.",
    "For direct advice, use the polite imperative **-ñız / -iñiz**: **diñleñiz** 'listen', **riayet etiñiz** 'obey', **diqqatli oluñız** 'be careful'. The negative is **-mañız**: **İç bir vaqıt közden qaçırmañız** 'never let out of your sight'."
   ],
   "ex": [
    [
     "Coğrafiy enlik muqaytlıqnen qullanılmalıdır.",
     "Geographic latitude must be used with care."
    ],
    [
     "Bir ittifaqta sıq-sıq uçqan yolcular içün uçaq şirketiñizni diqqatnen saylamalısıñız.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "Seçimler, istenilgen lâkin bir birini tışlağan areketler arasında yapılmalı.",
     "Choices must be made between desirable yet mutually exclusive actions."
    ],
    [
     "Böyle bir ameliyatnı köstermek içün sızıq uzatılmalı.",
     "To represent such an operation, the line must be extended."
    ],
    [
     "Qurbannı teşkermek içün, telükesizlikni temin etmek içün başta vaqia yerini baqıp çıqmaq kereksiñiz.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: Geographic latitude must be used with care.",
     [
      "Coğrafiy enlik muqaytlıqnen qullanılmalıdır."
     ]
    ],
    [
     "Say in Crimean Tatar: To represent such an operation, the line must be extended.",
     [
      "Böyle bir ameliyatnı köstermek içün sızıq uzatılmalı."
     ]
    ],
    [
     "Say in Crimean Tatar: Since b2 is even, b must be even.",
     [
      "b2 çift olğanından, b çift olmalıdır."
     ]
    ],
    [
     "Say in Crimean Tatar: Choices must be made between desirable yet mutually exclusive actions.",
     [
      "Seçimler, istenilgen lâkin bir birini tışlağan areketler arasında yapılmalı."
     ]
    ],
    [
     "Say in Crimean Tatar: In all cases, you must book by phone directly with the airline.",
     [
      "Ne de olsa, doğrudan uçaq şirketinde telefon vastasınen ayırtmaq kerek."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice before a flight",
   "lines": [
    [
     "A",
     "Maña ne yapmaq kerek?",
     "What do I need to do?"
    ],
    [
     "B",
     "Ne de olsa, doğrudan uçaq şirketinde telefon vastasınen ayırtmaq kerek.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "A",
     "Uçaq şirketini nasıl saylamaq kerek?",
     "How should I choose the airline?"
    ],
    [
     "B",
     "Uçaq şirketiñizni diqqatnen saylamalısıñız.",
     "You should choose your airline carefully."
    ],
    [
     "A",
     "Başqa ne kerek?",
     "What else is needed?"
    ],
    [
     "B",
     "Çantalarıñıznı iç bir vaqıt közden qaçırmañız.",
     "Never let your bags out of your sight."
    ],
    [
     "A",
     "Siz aqlısıñız. Sağ oluñız!",
     "You're right. Thank you!"
    ],
    [
     "B",
     "Sağlıqnen qalıñız!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "How should A book?",
     "a": [
      "By phone directly with the airline",
      "By phone"
     ]
    },
    {
     "q": "What should A never do with the bags?",
     "a": [
      "Let them out of sight",
      "Never let them out of sight"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is flying for the first time. Write advice: how to book, how to choose an airline, what to do with bags and how to behave at the airport.",
   "sub": "A good answer uses at least one -malı / -meli form, one kerek sentence and one polite imperative with -ñız or -mañız.",
   "use": [
    "uçaq",
    "diqqatnen",
    "ayırtmaq"
   ],
   "model": [
    "Ne de olsa, doğrudan uçaq şirketinde telefon vastasınen ayırtmaq kerek. Uçaq şirketiñizni diqqatnen saylamalısıñız. Çantalarıñıznı iç bir vaqıt közden qaçırmañız. Amma er alda, reberlerniñ tevsiyelerini diñleñiz, bütün işaretlerge riayet etiñiz ve telükesizlik tenbilerine diqqatli oluñız.",
    "The model moves from obligation (kerek) to advice (-malısıñız) to direct instructions (-ñız, -mañız)."
   ]
  },
  "situations": [
   {
    "prompt": "You are advising a traveller you address politely on how to choose an airline carefully if they fly often.",
    "criteria": [
     "Uses the -malı form with a person ending (saylamalısıñız)",
     "Uses the polite possessive uçaq şirketiñizni"
    ],
    "model": [
     "Bir ittifaqta sıq-sıq uçqan yolcular içün uçaq şirketiñizni diqqatnen saylamalısıñız.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "Bir ittifaqta sıq-sıq uçqan yolcular içün uçaq şirketiñizni diqqatnen saylamalısıñız.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   },
   {
    "prompt": "In a technical text, state what must be done to represent an operation (the line must be extended) without naming anyone who does it.",
    "criteria": [
     "Uses a passive verb with -malı and no person ending",
     "Addresses nobody"
    ],
    "model": [
     "Böyle bir ameliyatnı köstermek içün sızıq uzatılmalı.",
     "To represent such an operation, the line must be extended."
    ],
    "evidence": [
     "Böyle bir ameliyatnı köstermek içün sızıq uzatılmalı.",
     "To represent such an operation, the line must be extended."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Çünki: giving reasons",
  "goal": "Give reasons with çünki, -ğanından and -keni içün, and ask why with ne içün.",
  "can": [
   "Add a reason after the main clause with çünki",
   "Put a reason first with -ğanından / -ğanlarından",
   "Explain why with -keni içün and ne içün"
  ],
  "words": [
   [
    "çünki",
    "because",
    "conj"
   ],
   [
    "siyaset",
    "politics",
    "n"
   ],
   [
    "muntazam",
    "systematic, regular",
    "adj"
   ],
   [
    "çift",
    "even (number); pair",
    "adj"
   ],
   [
    "mantıqlı",
    "sensible, logical",
    "adj"
   ],
   [
    "bahtlı",
    "lucky, happy",
    "adj"
   ],
   [
    "sağlıq",
    "health",
    "n"
   ],
   [
    "müim",
    "important",
    "adj"
   ],
   [
    "qalırım",
    "I will stay",
    "v"
   ],
   [
    "añlata",
    "explains",
    "v"
   ]
  ],
  "grammar": {
   "title": "Giving reasons: çünki, -ğanından, -keni içün",
   "summary": "Add a reason after çünki: Qanunlar - bu siyaset, çünki siyasetçiler onı yaratalar means 'Laws are politics, because politicians create them.'",
   "body": [
    "**çünki** 'because' introduces a reason after the main statement: **Qanunlar - bu siyaset, çünki siyasetçiler onı yaratalar.** 'Laws are politics, because politicians create them.' The main statement can be very short: **Muntazam, çünki hulâsalarını universal şekilde yapmağa tırışqan ediler.** 'Systematic because they tried to universalize their findings.'",
    "To put the reason first, use the participle **-ğan** with the ending **-ından** 'from': **C çift olğanlarından, c-ni 2-ge bölmek bir tam sayı berir.** 'Since c is even, dividing c by 2 yields an integer.'",
    "The participle with **içün** also gives a reason: **Başta o abstsediruv idare etkeni içün böyle ad berildi.** 'It was so named because it was originally thought to control abscission.'",
    "**ne içün** 'why' asks for a reason, also inside a longer sentence: **Bu, alimlerniñ ne içün sıq-sıq bahtlı olğanını añlata bile.** 'This may explain why scientists so often express that they were lucky.'"
   ],
   "ex": [
    [
     "Qanunlar - bu siyaset, çünki siyasetçiler onı yaratalar.",
     "Laws are politics, because politicians create them."
    ],
    [
     "Muntazam, çünki hulâsalarını universal şekilde yapmağa tırışqan ediler.",
     "Systematic because they tried to universalize their findings."
    ],
    [
     "C çift olğanlarından, c-ni 2-ge bölmek bir tam sayı berir.",
     "Since c is even, dividing c by 2 yields an integer."
    ],
    [
     "Başta o abstsediruv idare etkeni içün böyle ad berildi.",
     "It was so named because it was originally thought to control abscission."
    ],
    [
     "Bu, alimlerniñ ne içün sıq-sıq bahtlı olğanını añlata bile.",
     "This may explain why scientists so often express that they were lucky."
    ],
    [
     "Bu mantıqlı olıp körüne, çünki Dünya areket etkenini is etmey, doğrumı?",
     "This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: Laws are politics, because politicians create them.",
     [
      "Qanunlar - bu siyaset, çünki siyasetçiler onı yaratalar."
     ]
    ],
    [
     "Say in Crimean Tatar: Since c is even, dividing c by 2 yields an integer.",
     [
      "C çift olğanlarından, c-ni 2-ge bölmek bir tam sayı berir."
     ]
    ],
    [
     "Say in Crimean Tatar: This may explain why scientists so often express that they were lucky.",
     [
      "Bu, alimlerniñ ne içün sıq-sıq bahtlı olğanını añlata bile."
     ]
    ],
    [
     "Say in Crimean Tatar: Systematic because they tried to universalize their findings.",
     [
      "Muntazam, çünki hulâsalarını universal şekilde yapmağa tırışqan ediler."
     ]
    ],
    [
     "Say in Crimean Tatar: This seems sensible, because the Earth doesn't feel as if it's moving, does it?",
     [
      "Bu mantıqlı olıp körüne, çünki Dünya areket etkenini is etmey, doğrumı?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Staying at home",
   "lines": [
    [
     "A",
     "Selâm! Nasılsıñız?",
     "Hello! How are you?"
    ],
    [
     "B",
     "Men hastam, başım ağrıy. Bugün evde qalırım.",
     "I'm ill, my head hurts. I'll stay at home today."
    ],
    [
     "A",
     "Ekimge barmaq kerek, çünki sağlıq müim.",
     "You need to go to the doctor, because health is important."
    ],
    [
     "B",
     "Menim vaqtım yoq, çünki çoq çalışam.",
     "I don't have time, because I work a lot."
    ],
    [
     "A",
     "Sağlıq çoq müim. Yarın ekimge barıñız!",
     "Health is very important. Go to the doctor tomorrow!"
    ],
    [
     "B",
     "Siz aqlısıñız. Yarın ekimge baracaqım.",
     "You're right. I'll go to the doctor tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Why is B staying at home?",
     "a": [
      "B is ill",
      "B has a headache"
     ]
    },
    {
     "q": "Why does B say there is no time for the doctor?",
     "a": [
      "B works a lot",
      "Because B works a lot"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dep adlandırıla: passive and impersonal statements",
  "goal": "Describe processes and name things with the passive (-ıl- / -il- / -n-), dep adlandırıla, derler / denir and tarafından.",
  "can": [
   "Report events without the doer: O, 2003 seneside AQŞ bazarğa çıqarıldı.",
   "Name things with dep adlandırıla, derler and denir",
   "Name the doer of a passive with tarafından"
  ],
  "words": [
   [
    "adlandırıla",
    "is called, is named",
    "v"
   ],
   [
    "denir",
    "is called",
    "v"
   ],
   [
    "derler",
    "they call, people say",
    "v"
   ],
   [
    "pişirile",
    "is cooked",
    "v"
   ],
   [
    "sepile",
    "is scattered, is sprinkled",
    "v"
   ],
   [
    "qumtaşı",
    "sandstone",
    "n"
   ],
   [
    "ayaqqap",
    "footwear, shoes",
    "n"
   ],
   [
    "ökçe",
    "heel",
    "n"
   ],
   [
    "tuz",
    "salt",
    "n"
   ],
   [
    "qum",
    "sand",
    "n"
   ],
   [
    "tahqiqat",
    "inquiry, investigation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal statements",
   "summary": "Use dep adlandırıla for 'is called': Uzun müddetli munasebetler simbioz dep adlandırıla means 'A long-term interaction is called a symbiosis.'",
   "body": [
    "The passive adds **-ıl- / -il-** to the verb stem: **çıqar-** 'release' becomes **çıqarıldı** 'was released' in **O, 2003 seneside AQŞ bazarğa çıqarıldı.** With **etmek** the passive is **etil-**: **Teşkerüv keçirmek içün tahqiqat teşkil etildi.** 'An inquiry was established to investigate.'",
    "Crimean Tatar has a present passive (WALS). It describes how things are usually done: **Hangi yemegi topraqtaki sıcaq çuqur içinde pişirile.** 'A Hangi Meal is cooked in a hot pit in the ground.' In the reading, **qum, çaqıl ya da tuz sepile** 'sand, gravel or salt is scattered'.",
    "To say what something is called, use **dep adlandırıla** (plural **adlandırılalar**): **Uzun müddetli munasebetler simbioz dep adlandırıla.** A dative noun with **denir** does the same: **Bu qumtaşına Nubian qumtaşı denir.** Impersonal 'they' also works: **Aqılda qaldıruv içün böyle vastalarğa mnemonika derler.**",
    "To name the doer of a passive action, use **tarafından** 'by': **Bu Yakob L. Moreno tarafından araştırıldı.** 'This was studied by Jacob L. Moreno.'"
   ],
   "ex": [
    [
     "O, 2003 seneside AQŞ bazarğa çıqarıldı.",
     "It was released to the US market in 2003."
    ],
    [
     "Teşkerüv keçirmek içün tahqiqat teşkil etildi.",
     "An inquiry was established to investigate."
    ],
    [
     "Hangi yemegi topraqtaki sıcaq çuqur içinde pişirile.",
     "A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "Uzun müddetli munasebetler simbioz dep adlandırıla.",
     "A long-term interaction is called a symbiosis."
    ],
    [
     "Aqılda qaldıruv içün böyle vastalarğa mnemonika derler.",
     "Such memorization aids are called mnemonics."
    ],
    [
     "Bu Yakob L. Moreno tarafından araştırıldı.",
     "This was studied by Jacob L. Moreno."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: It was released to the US market in 2003.",
     [
      "O, 2003 seneside AQŞ bazarğa çıqarıldı."
     ]
    ],
    [
     "Say in Crimean Tatar: An inquiry was established to investigate.",
     [
      "Teşkerüv keçirmek içün tahqiqat teşkil etildi."
     ]
    ],
    [
     "Say in Crimean Tatar: A long-term interaction is called a symbiosis.",
     [
      "Uzun müddetli munasebetler simbioz dep adlandırıla."
     ]
    ],
    [
     "Say in Crimean Tatar: This sandstone is referred to as Nubian sandstone.",
     [
      "Bu qumtaşına Nubian qumtaşı denir."
     ]
    ],
    [
     "Say in Crimean Tatar: This was studied by Jacob L. Moreno.",
     [
      "Bu Yakob L. Moreno tarafından araştırıldı."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Revising for a test",
   "lines": [
    [
     "A",
     "Uzun müddetli munasebetler ne dep adlandırıla?",
     "What are long-term interactions called?"
    ],
    [
     "B",
     "Uzun müddetli munasebetler simbioz dep adlandırıla.",
     "A long-term interaction is called a symbiosis."
    ],
    [
     "A",
     "Aqılda qaldıruv içün böyle vastalarğa ne derler?",
     "What are such memorization aids called?"
    ],
    [
     "B",
     "Aqılda qaldıruv içün böyle vastalarğa mnemonika derler.",
     "Such memorization aids are called mnemonics."
    ],
    [
     "A",
     "Hangi yemegi nasıl pişirile?",
     "How is a Hangi Meal cooked?"
    ],
    [
     "B",
     "Hangi yemegi topraqtaki sıcaq çuqur içinde pişirile.",
     "A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "A",
     "Siz aqlısıñız!",
     "You're right!"
    ]
   ],
   "qs": [
    {
     "q": "What is a long-term interaction called?",
     "a": [
      "Symbiosis",
      "A symbiosis"
     ]
    },
    {
     "q": "Where is a Hangi Meal cooked?",
     "a": [
      "In a hot pit in the ground",
      "In a hot pit"
     ]
    }
   ]
  },
  "text": {
   "title": "Cold weather",
   "kind": "Article",
   "paras": [
    [
     "Sizge eñ azından uyğun tabanlı ayaqqap kerek. Yazlıq ayaqqap, adet üzre buz ve qar üstünde ziyade tayıp kete, atta bazı bir qışlıq çızmalarnıñ bile eksiklikleri ola.",
     "At a minimum, you need footwear with suitable soles. Summer shoes are usually very slippery on ice and snow, even some winter boots are deficient."
    ],
    [
     "İzi keregi qadar teren, 5 mm (1/5 düym) ya da daa ziyade, malzemesi suvuq avalarda yetecek derecede yımşaq olmalı.",
     "The pattern should be deep enough, 5 mm (1/5 inch) or more, and the material soft enough in cold temperatures."
    ],
    [
     "Ökçeler alçaq ve keniş olmalı. Yüzeynen daa da yahşı ilişmesi içün yollar ile qaldırımlarğa qum, çaqıl ya da tuz (kalsiy hlorid) sepile.",
     "Heels should be low and wide. Sand, gravel or salt (calcium chloride) is often scattered on roads or paths to improve traction."
    ]
   ],
   "qs": [
    {
     "q": "What do you need at a minimum?",
     "a": [
      "Footwear with suitable soles",
      "Suitable shoes"
     ]
    },
    {
     "q": "What should heels be like?",
     "a": [
      "Low and wide"
     ]
    },
    {
     "q": "What is scattered on roads and paths?",
     "a": [
      "Sand, gravel or salt",
      "Sand, gravel or salt (calcium chloride)"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Neticede: cause and effect",
  "goal": "Link causes and results across sentences with neticede, netice olaraq, neticesinde, böylece and sebebidir.",
  "can": [
   "Introduce a result with neticede, netice olaraq and böylece",
   "Name a cause with … sebebidir and … neticesinde",
   "Explain the causes of a problem in a short notice"
  ],
  "words": [
   [
    "neticede",
    "as a result",
    "adv"
   ],
   [
    "netice",
    "result",
    "n"
   ],
   [
    "neticesinde",
    "as a result of",
    "prep"
   ],
   [
    "böylece",
    "thus, in this way",
    "adv"
   ],
   [
    "sebep",
    "cause, reason",
    "n"
   ],
   [
    "imkân",
    "possibility, opportunity",
    "n"
   ],
   [
    "parlaq",
    "bright",
    "adj"
   ],
   [
    "seviye",
    "level",
    "n"
   ],
   [
    "qaza",
    "accident",
    "n"
   ],
   [
    "tayğalaq",
    "slippery",
    "adj"
   ],
   [
    "qış",
    "winter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Open a result sentence with Neticede: Neticede, dımlı müit ösümliklerniñ gür ösmesine imkân bere means 'As a result, wet environments allow for lush vegetation to grow.'",
   "body": [
    "**Neticede** and **Netice olaraq** 'as a result' open a sentence that follows from the one before: **Neticede, dımlı müit ösümliklerniñ gür ösmesine imkân bere.**; **Netice olaraq, Zemin Protoerozoyda Küneşten daa çoq sıcaqlıqnı almağa başladı.**",
    "**Böylece** 'thus, in this way' sums up the outcome of what was just said: **Böylece, soñki 4,5 milliard yılda Küneş 30% daa parlaq oldı.** 'Thus, the Sun has become 30% brighter in the last 4.5 billion years.'",
    "To name a cause, make the result a genitive noun and add **sebebidir** 'is the cause of': **Bu, deñiz seviyesiniñ köterilmesiniñ sebebidir.** 'This causes the sea level to rise.'",
    "**neticesinde** 'as a result of' follows the cause inside the sentence: **Ay, protoplanetniñ Dünya ile çarpışuvı neticesinde tahminen bu vaqıt peyda olsa kerek.** On its own at the start it means 'as a result': **Neticesinde büyük mesken inkişafı oldı.**"
   ],
   "ex": [
    [
     "Neticede, dımlı müit ösümliklerniñ gür ösmesine imkân bere.",
     "As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "Netice olaraq, Zemin Protoerozoyda Küneşten daa çoq sıcaqlıqnı almağa başladı.",
     "As a result, the Earth began to receive more heat from the Sun in the Proterozoic eon."
    ],
    [
     "Böylece, soñki 4,5 milliard yılda Küneş 30% daa parlaq oldı.",
     "Thus, the Sun has become 30% brighter in the last 4.5 billion years."
    ],
    [
     "Bu, deñiz seviyesiniñ köterilmesiniñ sebebidir.",
     "This causes the sea level to rise."
    ],
    [
     "Neticesinde büyük mesken inkişafı oldı.",
     "The product was a great housing boom."
    ],
    [
     "Ay, protoplanetniñ Dünya ile çarpışuvı neticesinde tahminen bu vaqıt peyda olsa kerek.",
     "The Moon is formed around this time probably due to a protoplanet's collision into Earth."
    ]
   ],
   "drills": [
    [
     "Say in Crimean Tatar: As a result, wet environments allow for lush vegetation to grow.",
     [
      "Neticede, dımlı müit ösümliklerniñ gür ösmesine imkân bere."
     ]
    ],
    [
     "Say in Crimean Tatar: Thus, the Sun has become 30% brighter in the last 4.5 billion years.",
     [
      "Böylece, soñki 4,5 milliard yılda Küneş 30% daa parlaq oldı."
     ]
    ],
    [
     "Say in Crimean Tatar: This causes the sea level to rise.",
     [
      "Bu, deñiz seviyesiniñ köterilmesiniñ sebebidir."
     ]
    ],
    [
     "Say in Crimean Tatar (start with Neticesinde): The product was a great housing boom.",
     [
      "Neticesinde büyük mesken inkişafı oldı."
     ]
    ],
    [
     "Say in Crimean Tatar (start with Netice olaraq): As a result, the Earth began to receive more heat from the Sun in the Proterozoic eon.",
     [
      "Netice olaraq, Zemin Protoerozoyda Küneşten daa çoq sıcaqlıqnı almağa başladı."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Winter accidents",
   "lines": [
    [
     "A",
     "Qışta ne içün qaza çoq ola?",
     "Why are there so many accidents in winter?"
    ],
    [
     "B",
     "Qazalarnıñ ekseriy sebebi tayğalaq yollar.",
     "The most common cause of accidents is slippery roads."
    ],
    [
     "A",
     "Bunıñ içün ne yapmaq kerek?",
     "So what should be done?"
    ],
    [
     "B",
     "Sizge eñ azından uyğun tabanlı ayaqqap kerek.",
     "At a minimum, you need footwear with suitable soles."
    ],
    [
     "A",
     "Yollar ile qaldırımlarğa ne sepile?",
     "What is scattered on roads and pavements?"
    ],
    [
     "B",
     "Yollar ile qaldırımlarğa qum, çaqıl ya da tuz sepile. Böylece qaza az ola.",
     "Sand, gravel or salt is scattered on roads and pavements. In this way there are fewer accidents."
    ]
   ],
   "qs": [
    {
     "q": "What is the most common cause of winter accidents?",
     "a": [
      "Slippery roads"
     ]
    },
    {
     "q": "What is scattered on roads?",
     "a": [
      "Sand, gravel or salt"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short winter safety notice for your neighbourhood: name the main cause of accidents, say what follows from it, and explain what is done and what people need.",
   "sub": "A good answer names a cause with sebebi or sebebidir, links a result with neticesinde, neticede or böylece, and uses one present passive.",
   "use": [
    "neticesinde",
    "böylece",
    "tayğalaq"
   ],
   "model": [
    "Qışta qazalarnıñ ekseriy sebebi tayğalaq yollar. Bunıñ neticesinde insanlar zarar köre. Sizge eñ azından uyğun tabanlı ayaqqap kerek. Yollar ile qaldırımlarğa qum, çaqıl ya da tuz sepile. Böylece qaza az ola.",
    "The model names a cause, states its result with neticesinde, gives advice and closes the chain with böylece."
   ]
  }
 }
]);
