import { advBlock } from './_adv.js';

// Venetian B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_VEC = advBlock('vec', 18, [
 {
  "level": "A1",
  "title": "Quanti ani gheto? Age and numbers",
  "goal": "Ask and say how old someone is and count from one to ten.",
  "can": [
   "I can ask someone's age with Quanti ani gheto? or Quanti ani ti gà?",
   "I can say my age with Mi go … ani.",
   "I can count from un to diéxe."
  ],
  "words": [
   [
    "quanti",
    "how many",
    "adj"
   ],
   [
    "ani",
    "years",
    "n"
   ],
   [
    "gheto",
    "do you have (informal question form)",
    "v"
   ],
   [
    "ti gà",
    "you have",
    "v"
   ],
   [
    "vintitrì",
    "twenty-three",
    "num"
   ],
   [
    "dó",
    "two",
    "num"
   ],
   [
    "tre",
    "three",
    "num"
   ],
   [
    "quatro",
    "four",
    "num"
   ],
   [
    "sie",
    "six",
    "num"
   ],
   [
    "sete",
    "seven",
    "num"
   ],
   [
    "oto",
    "eight",
    "num"
   ],
   [
    "nóve",
    "nine",
    "num"
   ],
   [
    "diéxe",
    "ten",
    "num"
   ]
  ],
  "grammar": {
   "title": "Age with gaver and numbers one to ten",
   "summary": "Venetian gives age with the verb have: Mi go vintitrì ani means I'm twenty-three years old.",
   "body": [
    "Venetian does not say *I am* twenty-three; it says *I have* twenty-three years. The verb is **gaver** (to have) with **ani** (years): **Mi go vintitrì ani** (I'm twenty-three years old).",
    "To ask someone's age, use **quanti** (how many) + **ani** + the *you have* form. The corpus shows two equivalent questions: the fused form **Quanti ani gheto?** and **Quanti ani ti gà?**, with the pronoun **ti** and the verb **gà** written separately. Both mean How old are you?",
    "The same verb gives age in the past: **So pàre de Nielsen xe mort co ea gavèa quatordese anni** (Nielsen's father died when she was fourteen years old), where **gavèa** is the past of *have*.",
    "Numbers one to ten: **Un, dó, tre, quatro, zsinque, sie, sete, oto, nóve, diéxe.** Spelling varies between writers and towns; the corpus also records **On, do, tri, cuatro, sinque, sié, sete, oto, nóve, diéxe**. Learn one set and recognise the other."
   ],
   "ex": [
    [
     "Mi go vintitrì ani.",
     "I'm twenty-three years old."
    ],
    [
     "Quanti ani gheto?",
     "How old are you?"
    ],
    [
     "Quanti ani ti gà?",
     "How old are you?"
    ],
    [
     "Un, dó, tre, quatro, zsinque, sie, sete, oto, nóve, diéxe.",
     "One, two, three, four, five, six, seven, eight, nine, ten."
    ],
    [
     "So pàre de Nielsen xe mort co ea gavèa quatordese anni.",
     "Nielsen's father died when she was fourteen years old."
    ]
   ],
   "drills": [
    [
     "Ask a friend how old they are, using the fused form gheto.",
     [
      "Quanti ani gheto?"
     ]
    ],
    [
     "Ask a friend how old they are, using ti and gà as separate words.",
     [
      "Quanti ani ti gà?"
     ]
    ],
    [
     "Say in Venetian: I'm twenty-three years old.",
     [
      "Mi go vintitrì ani."
     ]
    ],
    [
     "Say the Venetian number for eight.",
     [
      "oto"
     ]
    ],
    [
     "Say the Venetian number for ten.",
     [
      "diéxe"
     ]
    ],
    [
     "Say the Venetian number for seven.",
     [
      "sete"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Quanti ani gheto?",
   "lines": [
    [
     "A",
     "Bondì! Ti come te ciamito?",
     "Good morning! What's your name?"
    ],
    [
     "B",
     "Mi me ciamo Piero. E ti?",
     "My name is Piero. And you?"
    ],
    [
     "A",
     "Me ciamo Toni. Quanti ani gheto, Piero?",
     "My name is Toni. How old are you, Piero?"
    ],
    [
     "B",
     "Mi go vintitrì ani. E ti, quanti ani ti gà?",
     "I'm twenty-three. And you, how old are you?"
    ],
    [
     "A",
     "Mi go oto ani. Me piàse zogar al balon.",
     "I'm eight. I like to play soccer."
    ],
    [
     "B",
     "Vołito zogar al balon insieme?",
     "Do you want to play soccer together?"
    ],
    [
     "A",
     "Si. Graçie.",
     "Yes. Thanks."
    ]
   ],
   "qs": [
    {
     "q": "How old is Piero?",
     "a": [
      "Twenty-three",
      "23"
     ]
    },
    {
     "q": "How old is Toni?",
     "a": [
      "Eight",
      "8"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Da 'ndo vegnito? Where you come from",
  "goal": "Ask where someone comes from and say which languages you know.",
  "can": [
   "I can ask Da 'ndo vegnito? and Da 'ndo ti vien?",
   "I can say which languages I know with Conoso el …",
   "I can say where I live and welcome a visitor."
  ],
  "words": [
   [
    "da 'ndo",
    "where from",
    "phrase"
   ],
   [
    "vegnito",
    "do you come (informal question form)",
    "v"
   ],
   [
    "vien",
    "comes; you come",
    "v"
   ],
   [
    "conoso",
    "I know",
    "v"
   ],
   [
    "portoghexe",
    "Portuguese",
    "n"
   ],
   [
    "inglexe",
    "English",
    "n"
   ],
   [
    "ruso",
    "Russian",
    "n"
   ],
   [
    "łengoa",
    "language",
    "n"
   ],
   [
    "foresta",
    "foreign",
    "adj"
   ],
   [
    "inportante",
    "important",
    "adj"
   ],
   [
    "inpari",
    "you learn",
    "v"
   ],
   [
    "Venèçia",
    "Venice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Asking where from and naming languages",
   "summary": "Ask someone's origin with Da 'ndo vegnito? meaning Where do you come from?",
   "body": [
    "**Da 'ndo** means *from where*. Put it before the verb *come*: **Da 'ndo vegnito?** (Where do you come from?). As in **gheto**, the informal *you* is fused onto the end of the verb in this question.",
    "The same question is also attested with a separate pronoun: **Da 'ndo ti vien?** Both have the same meaning; the second keeps **ti** (you) before the verb **vien**.",
    "To say which languages you know, use **conoso** (I know) and give each language the article **el**: **Conoso el portoghexe, el inglexe e el ruso** (I know Portuguese, English, and Russian).",
    "A useful sentence for any learner: **El xe inportante che te inpari na łengoa foresta** (It is important that you learn a foreign language). **Łengoa** takes the feminine article **na** and the feminine adjective **foresta**.",
    "Places work like names: **El Tom el se gà inamorà de Venèçia** (Tom fell in love with Venice)."
   ],
   "ex": [
    [
     "Da 'ndo vegnito?",
     "Where do you come from?"
    ],
    [
     "Da 'ndo ti vien?",
     "Where do you come from?"
    ],
    [
     "Conoso el portoghexe, el inglexe e el ruso.",
     "I know Portuguese, English, and Russian."
    ],
    [
     "El xe inportante che te inpari na łengoa foresta.",
     "It is important that you learn a foreign language."
    ],
    [
     "El Tom el se gà inamorà de Venèçia.",
     "Tom fell in love with Venice."
    ]
   ],
   "drills": [
    [
     "Ask where someone comes from, using the fused form vegnito.",
     [
      "Da 'ndo vegnito?"
     ]
    ],
    [
     "Ask where someone comes from, using ti and vien.",
     [
      "Da 'ndo ti vien?"
     ]
    ],
    [
     "Say in Venetian: I know Portuguese, English, and Russian.",
     [
      "Conoso el portoghexe, el inglexe e el ruso."
     ]
    ],
    [
     "Say in Venetian: It is important that you learn a foreign language.",
     [
      "El xe inportante che te inpari na łengoa foresta."
     ]
    ],
    [
     "Say in Venetian: Tom fell in love with Venice.",
     [
      "El Tom el se gà inamorà de Venèçia."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A visitor in Venice",
   "lines": [
    [
     "A",
     "Bondì! Da 'ndo ti vien?",
     "Good morning! Where do you come from?"
    ],
    [
     "B",
     "Da Boston. Son vegnesta co Tom.",
     "From Boston. I came with Tom."
    ],
    [
     "A",
     "Ben rivà! Mi stago a Venèçia.",
     "Welcome! I live in Venice."
    ],
    [
     "B",
     "El Tom el se gà inamorà de Venèçia.",
     "Tom has fallen in love with Venice."
    ],
    [
     "A",
     "Conoso el inglexe. E ti?",
     "I know English. And you?"
    ],
    [
     "B",
     "Conoso el portoghexe, el inglexe e el ruso.",
     "I know Portuguese, English, and Russian."
    ],
    [
     "A",
     "Benvegnù a Venèçia!",
     "Welcome to Venice!"
    ]
   ],
   "qs": [
    {
     "q": "Where does B come from?",
     "a": [
      "Boston",
      "From Boston"
     ]
    },
    {
     "q": "Which languages does B know?",
     "a": [
      "Portuguese, English and Russian",
      "Portuguese, English, Russian"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce yourself to a new classmate in Venetian: give your name, your age, where you live and which languages you know, and add why learning languages matters.",
   "sub": "A greeting, your name with Mi me ciamo, your age with Mi go … ani, where you live, the languages you know with Conoso el …, and one sentence about learning a foreign language.",
   "use": [
    "conoso",
    "łengoa",
    "Venèçia"
   ],
   "model": [
    "Bondì! Mi me ciamo Piero. Mi go vintitrì ani. Mi stago a Venèçia. Conoso el portoghexe, el inglexe e el ruso. El xe inportante che te inpari na łengoa foresta.",
    "The model links greeting, age with gaver, place and languages, each in a short attested pattern."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Cusì beła: describing people and places",
  "goal": "Describe people, things and places with adjectives that agree, cusì and el pì.",
  "can": [
   "I can describe things with xe + adjective: El mé xardìn el xe ceo.",
   "I can intensify with cusì: cusì beła.",
   "I can say the most … with el pì: el pì alto gratasielo del mondo."
  ],
  "words": [
   [
    "xardìn",
    "garden",
    "n"
   ],
   [
    "ceo",
    "small",
    "adj"
   ],
   [
    "cusì",
    "so (very)",
    "adv"
   ],
   [
    "rénto",
    "inside",
    "adv"
   ],
   [
    "fora",
    "outside",
    "adv"
   ],
   [
    "vérdo",
    "green",
    "adj"
   ],
   [
    "pése",
    "fish",
    "n"
   ],
   [
    "alto",
    "tall, high",
    "adj"
   ],
   [
    "gratasielo",
    "skyscraper",
    "n"
   ],
   [
    "mondo",
    "world",
    "n"
   ],
   [
    "spiàje",
    "beaches",
    "n"
   ],
   [
    "sabia",
    "sand",
    "n"
   ],
   [
    "famose",
    "famous (feminine plural)",
    "adj"
   ],
   [
    "porto",
    "harbour",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjective agreement, cusì and el pì",
   "summary": "Adjectives follow the noun and agree with it: Cuesto el xe un pése vérdo means This is a green fish.",
   "body": [
    "Descriptive adjectives usually come after the noun: **un pése vérdo** (a green fish). With **xe** the adjective describes the subject, and the subject clitic **el** repeats it: **El mé xardìn el xe ceo** (My garden is small).",
    "Adjectives agree with the noun. Masculine **xardìn** takes **pìcoło** (**El mé xardìn el xe pìcoło**), while feminine **Layla** takes **beła**. Masculine singular adjectives here end in **-o** (pìcoło, vérdo), feminine singular in **-a** (beła), and the feminine plural in **-e**, as in **Quee pì famose** (the most famous ones), said of beaches.",
    "**Cusì** before an adjective means *so*: **Ła Layla ła jera cusì beła rénto e fora** (Layla was so beautiful inside and out). **Rénto** and **fora** mean inside and outside.",
    "To say *the most …*, put **el pì** before the adjective: **El Burj Khalifa desso xe el pì alto gratasielo del mondo** (Burj Khalifa is currently the tallest skyscraper in the world). Note **del mondo**, *in the world*."
   ],
   "ex": [
    [
     "Cuesto el xe un pése vérdo.",
     "This is a green fish."
    ],
    [
     "El mé xardìn el xe pìcoło.",
     "My garden is small."
    ],
    [
     "El mé xardìn el xe ceo.",
     "My garden is small."
    ],
    [
     "Ła Layla ła jera cusì beła rénto e fora.",
     "Layla was so beautiful inside and out."
    ],
    [
     "El Burj Khalifa desso xe el pì alto gratasielo del mondo.",
     "Burj Khalifa is currently the tallest skyscraper in the world."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: This is a green fish.",
     [
      "Cuesto el xe un pése vérdo."
     ]
    ],
    [
     "Say in Venetian that your garden is small, using the word ceo.",
     [
      "El mé xardìn el xe ceo."
     ]
    ],
    [
     "Say in Venetian that your garden is small, using the word pìcoło.",
     [
      "El mé xardìn el xe pìcoło."
     ]
    ],
    [
     "Say in Venetian: Layla was so beautiful inside and out.",
     [
      "Ła Layla ła jera cusì beła rénto e fora."
     ]
    ],
    [
     "Say in Venetian: Burj Khalifa is currently the tallest skyscraper in the world.",
     [
      "El Burj Khalifa desso xe el pì alto gratasielo del mondo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom's house",
   "lines": [
    [
     "A",
     "Ła caxa de'l Tom ła xe granda?",
     "Is Tom's house big?"
    ],
    [
     "B",
     "No, ła xe pìcoła, ma ła xe cusì beła rénto e fora.",
     "No, it's small, but it is so beautiful inside and out."
    ],
    [
     "A",
     "E el xardìn?",
     "And the garden?"
    ],
    [
     "B",
     "El mé xardìn el xe ceo, ma el xardìn de'l Tom el xe grando.",
     "My garden is small, but Tom's garden is big."
    ],
    [
     "A",
     "Ndóe xeło el xardìn?",
     "Where is the garden?"
    ],
    [
     "B",
     "El xe drìo ła caxa.",
     "It's behind the house."
    ]
   ],
   "qs": [
    {
     "q": "Is Tom's house big?",
     "a": [
      "No, it is small",
      "No"
     ]
    },
    {
     "q": "Where is Tom's garden?",
     "a": [
      "Behind the house"
     ]
    }
   ]
  },
  "text": {
   "title": "The beaches of Auckland",
   "kind": "Article",
   "paras": [
    [
     "Ghe xé tante spiàje par via che Auckland xé in mèso a do porti. Quee pì famose xé in tre aree.",
     "There are many beaches, because Auckland lies between two harbours. The most popular ones are in three areas."
    ],
    [
     "E spiàje de North Shore (distreto de North Harbour) xé su l’oceano Pacifico e va da Long Bay a nord fin a Devonport a sud. Xé cuasi tute spiàje de sabia, co un fià de onbra grassie ai alberi pohutukawa.",
     "The North Shore beaches (North Harbour district) are on the Pacific Ocean and stretch from Long Bay in the north to Devonport in the south. They are almost all sandy beaches, with a little shade thanks to the pohutukawa trees."
    ],
    [
     "E spiàje de Tamaki Drive xé sul porto de Waitemata, nei quartieri da schèi de Mission Bay e St Heliers in centro a Auckland. Ghe xé spiàje par famèje a volte co massa zènte, co tante botéghe. Noàre xé sicuro.",
     "The Tamaki Drive beaches are on Waitemata Harbour, in the wealthy suburbs of Mission Bay and St Heliers in central Auckland. They are family beaches, sometimes too crowded, with many shops. Swimming is safe."
    ]
   ],
   "qs": [
    {
     "q": "Why does Auckland have so many beaches?",
     "a": [
      "Because it lies between two harbours",
      "It is between two harbours"
     ]
    },
    {
     "q": "What gives shade on the North Shore beaches?",
     "a": [
      "Pohutukawa trees",
      "The pohutukawa trees"
     ]
    },
    {
     "q": "Is swimming safe at the Tamaki Drive beaches?",
     "a": [
      "Yes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and your town for a pen friend in Venetian: say what your house and garden are like, use cusì at least once, and say what is the most beautiful thing in your town.",
   "sub": "Adjectives that agree with their nouns (pìcoła caxa, xardìn ceo), one cusì + adjective, one el pì / ła pì + adjective, and a sentence with ghe xe.",
   "use": [
    "xardìn",
    "cusì",
    "rénto"
   ],
   "model": [
    "Mi stago a Venèçia. Ła mé caxa ła xe pìcoła, ma ła xe cusì beła rénto e fora. El mé xardìn el xe ceo. Ghe xe un pése vérdo. Venèçia ła xe ła pì beła çità del mondo.",
    "The model makes every adjective agree (pìcoła, beła with caxa; ceo with xardìn) and uses cusì and ła pì."
   ]
  }
 },
 {
  "level": "B1",
  "title": "El ga dito che: reporting what people said",
  "goal": "Report what someone said, knew or thought, with the right tense after ga dito che and dise che.",
  "can": [
   "I can report speech with ga dito che + imperfect: el vołéa, no gera.",
   "I can report a present statement with dise che + present.",
   "I can report knowledge and thoughts with savéa che and penséa che."
  ],
  "words": [
   [
    "ga dito",
    "said, has said",
    "phrase"
   ],
   [
    "savéa",
    "knew",
    "v"
   ],
   [
    "penséa",
    "thought",
    "v"
   ],
   [
    "dise",
    "says",
    "v"
   ],
   [
    "afermà",
    "stated",
    "v"
   ],
   [
    "połisia",
    "police",
    "n"
   ],
   [
    "indagini",
    "investigations",
    "n"
   ],
   [
    "segni",
    "signs",
    "n"
   ],
   [
    "sbàjo",
    "mistake",
    "n"
   ],
   [
    "amighi",
    "friends",
    "n"
   ],
   [
    "straco",
    "tired",
    "adj"
   ],
   [
    "jorno",
    "day",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said",
   "summary": "Report speech with ga dito che: El Tom el ga dito che łu el vołéa védar ła Marìa vinçer means Tom said that he wanted to see Mary win.",
   "body": [
    "To report what someone said, use the past **ga dito** (said) followed by **che** (that) and the reported clause: **El Tom el ga dito che łu el vołéa védar ła Marìa vinçer** (Tom said that he wanted to see Mary win).",
    "After a past reporting verb, the reported verb goes into the imperfect past: **vołéa** (wanted), **gera** (was). Compare **Anca el centro allarmi tsunami del Pacifico gà dito che no gera segni de tsunami** (Also the Pacific Tsunami Warning Center said that there was no tsunami indication).",
    "With a present reporting verb such as **dise** (says), the reported verb stays in the present: **El Centro Nassionae Uragani (NHC) dise che a ‘sto punto Jerry no xe ‘na minacia par a tèra ferma** (… says that at this point Jerry poses no threat to land).",
    "The same structure reports knowledge and thoughts: **El Tom savéa che mi jero straco** (Tom knew that I was tired), and **penséa che ea a gera drìo far un sbàjo** (thought she was making a mistake). Note **jero** (I was) and **gera** (she was) after the past verb."
   ],
   "ex": [
    [
     "El Tom el ga dito che łu el vołéa védar ła Marìa vinçer.",
     "Tom said that he wanted to see Mary win."
    ],
    [
     "Anca el centro allarmi tsunami del Pacifico gà dito che no gera segni de tsunami.",
     "Also the Pacific Tsunami Warning Center said that there was no tsunami indication."
    ],
    [
     "El Centro Nassionae Uragani (NHC) dise che a ‘sto punto Jerry no xe ‘na minacia par a tèra ferma.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "El Tom savéa che mi jero straco.",
     "Tom knew that I was tired."
    ],
    [
     "La połisia ga dito che el corpo paréa essar stà là dentro la un jorno.",
     "Police said that the body appeared to have been there for about a day."
    ]
   ],
   "drills": [
    [
     "Report in Venetian: Tom said that he wanted to see Mary win.",
     [
      "El Tom el ga dito che łu el vołéa védar ła Marìa vinçer.",
      "El Tom el ga dito che eło el vołéa védar ła Marìa vinçer."
     ]
    ],
    [
     "Say in Venetian, as a man: Tom knew that I was tired.",
     [
      "El Tom savéa che mi jero straco."
     ]
    ],
    [
     "Say in Venetian, as a woman: Tom knew that I was tired.",
     [
      "El Tom savéa che mi jero straca."
     ]
    ],
    [
     "Report in Venetian: Also the Pacific Tsunami Warning Center said that there was no tsunami indication.",
     [
      "Anca el centro allarmi tsunami del Pacifico gà dito che no gera segni de tsunami."
     ]
    ],
    [
     "Say in Venetian: Tom said that he'd like to know why Mary needed to do that.",
     [
      "El Tom el gà dito che'l vurìa saver parche ła Mary ła gavea bixonjo de far cuesto."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Tom say?",
   "lines": [
    [
     "A",
     "Cossa ga dito el Tom?",
     "What did Tom say?"
    ],
    [
     "B",
     "El ga dito che el gera straco.",
     "He said that he was tired."
    ],
    [
     "A",
     "E ła Marìa?",
     "And Maria?"
    ],
    [
     "B",
     "Ła Marìa ła ga dito che ła vołéa ndar caxa.",
     "Maria said that she wanted to go home."
    ],
    [
     "A",
     "El Tom savéa che mi jero straca?",
     "Did Tom know that I was tired?"
    ],
    [
     "B",
     "Si, el savéa. El ga dito che no ghe gera problemi.",
     "Yes, he knew. He said that there were no problems."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say?",
     "a": [
      "That he was tired",
      "He was tired"
     ]
    },
    {
     "q": "What did Maria want?",
     "a": [
      "To go home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Prima, dopo, ała fine: events in sequence",
  "goal": "Tell a series of past events in order with prima, dopo, co, mentre, fin quando and ała fine.",
  "can": [
   "I can order events with prima and dopo.",
   "I can link events in time with co (when), mentre (while) and fin quando (until).",
   "I can follow a short news report told in sequence."
  ],
  "words": [
   [
    "prima",
    "first; before",
    "adv"
   ],
   [
    "dopo",
    "afterwards, then; after",
    "adv"
   ],
   [
    "ała fine",
    "finally, in the end",
    "phrase"
   ],
   [
    "mentre",
    "while",
    "conj"
   ],
   [
    "fin quando",
    "until",
    "conj"
   ],
   [
    "incidente",
    "accident",
    "n"
   ],
   [
    "ferite",
    "injuries",
    "n"
   ],
   [
    "ospedałe",
    "hospital",
    "n"
   ],
   [
    "strada",
    "road, street",
    "n"
   ],
   [
    "portà",
    "taken, brought",
    "v"
   ],
   [
    "socorsi",
    "emergency services",
    "n"
   ],
   [
    "marcà",
    "market",
    "n"
   ]
  ],
  "grammar": {
   "title": "Telling events in sequence",
   "summary": "Order events with prima and dopo: Xe stà prima portà a l’Ospedałe James Paget a Great Yarmouth means He was first taken to the James Paget Hospital in Great Yarmouth.",
   "body": [
    "**Prima** (first) and **dopo** (afterwards) put events in order. In the news report of this unit the injured driver **Xe stà prima portà a l’Ospedałe James Paget a Great Yarmouth**, and then **Dopo xe stà portà a l’Ospedałe de Addenbrooke a Cambridge**. **Dopo** opens the sentence; **prima** sits right after **xe stà**.",
    "**Prima de** + infinitive means *before doing*: **Behaim ga viagià tant prima de costruìr el mapamondo** (Before constructing the globe, Behaim had travelled extensively).",
    "**Co** + a past verb means *when*: **L’apartamento xe s-ciopà co xe rivà el funsionario** (When the official arrived, the apartment exploded). **Mentre** means *while*: in the report the road was closed **mentre i socorsi ga tirà fòra l’autista** (while the emergency services pulled the driver out).",
    "**Fin quando** means *until*. The corpus sentence adds a **no** that does not make the clause negative: **Ga laorà nei film tedeschi fin quando no xe tacà i film col sonoro** (She worked in German films until the start of sound movies). **Ała fine** (finally) closes a sequence: **Ała fine, xe sta scoverti certi protisti che i xe sensa mitocondri**."
   ],
   "ex": [
    [
     "Xe stà prima portà a l’Ospedałe James Paget a Great Yarmouth.",
     "He was initially hospitalised in the James Paget Hospital in Great Yarmouth."
    ],
    [
     "Dopo xe stà portà a l’Ospedałe de Addenbrooke a Cambridge.",
     "He was subsequently relocated to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "Behaim ga viagià tant prima de costruìr el mapamondo.",
     "Before constructing the globe, Behaim had traveled extensively."
    ],
    [
     "L’apartamento xe s-ciopà co xe rivà el funsionario.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Ga laorà nei film tedeschi fin quando no xe tacà i film col sonoro.",
     "She worked in German films until the start of sound movies."
    ],
    [
     "Ała fine, xe sta scoverti certi protisti che i xe sensa mitocondri.",
     "Finally, some protists lacking mitochondria were discovered."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: He was subsequently relocated to Addenbrooke's Hospital in Cambridge.",
     [
      "Dopo xe stà portà a l’Ospedałe de Addenbrooke a Cambridge."
     ]
    ],
    [
     "Say in Venetian: Before constructing the globe, Behaim had traveled extensively.",
     [
      "Behaim ga viagià tant prima de costruìr el mapamondo."
     ]
    ],
    [
     "Say in Venetian: When the official arrived, the apartment exploded.",
     [
      "L’apartamento xe s-ciopà co xe rivà el funsionario."
     ]
    ],
    [
     "Say in Venetian: She worked in German films until the start of sound movies.",
     [
      "Ga laorà nei film tedeschi fin quando no xe tacà i film col sonoro."
     ]
    ],
    [
     "Say in Venetian: He joined them in 1945 and stayed until 1958.",
     [
      "Xe rivà da łori nel 1945 e xe restà fin al 1958."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did you do yesterday?",
   "lines": [
    [
     "A",
     "Cossa gheto fato gieri?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Prima so ’ndà al marcà.",
     "First I went to the market."
    ],
    [
     "A",
     "E dopo?",
     "And then?"
    ],
    [
     "B",
     "Dopo so ’ndà a caxa co Tom.",
     "Afterwards I went home with Tom."
    ],
    [
     "A",
     "E ła piova?",
     "And the rain?"
    ],
    [
     "B",
     "Ghemo caminà a caxa insieme soto ła piova.",
     "We walked home together in the rain."
    ],
    [
     "A",
     "E ała fine?",
     "And in the end?"
    ],
    [
     "B",
     "Ała fine ghemo magnà insieme.",
     "In the end we ate together."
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
     "q": "How did B and Tom get home?",
     "a": [
      "They walked home in the rain",
      "On foot in the rain"
     ]
    }
   ]
  },
  "text": {
   "title": "A car crashes into a house",
   "kind": "Article",
   "paras": [
    [
     "Anca se dentro ła casa ghe gera tre persone quando ła machina xe ndà sbatar, nisun se ga fatto małe. Tutavia l’autista ga subìo ferite serie ała testa.",
     "Although three people were inside the house when the car hit it, none of them were hurt. However, the driver sustained serious injuries to the head."
    ],
    [
     "Ła strada dove xe capità l’incidente xe stà serà pa un fià de tenpo mentre i socorsi ga tirà fòra l’autista da l’Audi TT rossa.",
     "The road where the crash happened was closed for a while as the emergency services pulled the driver out of the red Audi TT."
    ],
    [
     "Xe stà prima portà a l’Ospedałe James Paget a Great Yarmouth. Dopo xe stà portà a l’Ospedałe de Addenbrooke a Cambridge.",
     "He was first taken to the James Paget Hospital in Great Yarmouth. Afterwards he was taken to Addenbrooke's Hospital in Cambridge."
    ]
   ],
   "qs": [
    {
     "q": "Was anyone inside the house hurt?",
     "a": [
      "No",
      "No, nobody was hurt"
     ]
    },
    {
     "q": "Where was the driver taken first?",
     "a": [
      "To the James Paget Hospital in Great Yarmouth",
      "James Paget Hospital"
     ]
    },
    {
     "q": "Where was he taken afterwards?",
     "a": [
      "To Addenbrooke's Hospital in Cambridge",
      "Addenbrooke's Hospital"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Senpre, speso, mai: habits and frequency",
  "goal": "Say how often things happen with senpre, speso, serte volte, raramente, tante volte and mai.",
  "can": [
   "I can say always and never with senpre and no … mai.",
   "I can say often, sometimes and rarely with speso, serte volte and raramente.",
   "I can describe my weekly routine with de sołito and ogni setimana."
  ],
  "words": [
   [
    "senpre",
    "always",
    "adv"
   ],
   [
    "speso",
    "often",
    "adv"
   ],
   [
    "serte volte",
    "sometimes",
    "phrase"
   ],
   [
    "raramente",
    "rarely",
    "adv"
   ],
   [
    "mai",
    "never",
    "adv"
   ],
   [
    "tante volte",
    "many times, a lot",
    "phrase"
   ],
   [
    "de sołito",
    "usually",
    "phrase"
   ],
   [
    "pérgo",
    "lazy",
    "adj"
   ],
   [
    "sentimenti",
    "feelings",
    "n"
   ],
   [
    "got",
    "glass",
    "n"
   ],
   [
    "ogni",
    "every",
    "det"
   ],
   [
    "setimana",
    "week",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency adverbs",
   "summary": "Frequency words say how often: El Tom el xe pérgo e ło xe senpre stà means Tom is lazy and always has been.",
   "body": [
    "**Senpre** (always) and **mai** (never) describe how often something happens. **Mai** works together with **no** before the verb: **El Tom no'l parla mai sóra i só sentimenti** (Tom never talks about his feelings). Here **no'l** is **no** + the clitic **el**.",
    "**Senpre** goes before the participle in a compound tense: **El Tom el xe pérgo e ło xe senpre stà** (Tom is lazy and always has been). **Speso** (often) can sit between the subject and its clitic: **A sto proposito i storici speso i se rivolge ała geografia** (To do this, historians often turn to geography).",
    "**Serte volte** (sometimes) usually opens the sentence: **Serte volte se dopara de i triàngołi sferici** (Sometimes spherical triangles are used). **Tante volte** means *many times, a lot*: **Ła ga fato finta tante volte** (She faked it an awful lot).",
    "**Raramente** (rarely) can follow the verb: **In botanica, łe classi łe xe discusse raramente** (In botany, classes are now rarely discussed)."
   ],
   "ex": [
    [
     "El Tom el xe pérgo e ło xe senpre stà.",
     "Tom is lazy and always has been."
    ],
    [
     "El Tom no'l parla mai sóra i só sentimenti.",
     "Tom never talks about his feelings."
    ],
    [
     "A sto proposito i storici speso i se rivolge ała geografia.",
     "To do this, historians often turn to geography."
    ],
    [
     "Serte volte se dopara de i triàngołi sferici.",
     "Sometimes spherical triangles are used."
    ],
    [
     "In botanica, łe classi łe xe discusse raramente.",
     "In botany, classes are now rarely discussed."
    ],
    [
     "Ła ga fato finta tante volte.",
     "She faked it an awful lot."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: Tom never talks about his feelings.",
     [
      "El Tom no'l parla mai sóra i só sentimenti."
     ]
    ],
    [
     "Say in Venetian: Tom is lazy and always has been.",
     [
      "El Tom el xe pérgo e ło xe senpre stà."
     ]
    ],
    [
     "Say in Venetian: Sometimes spherical triangles are used.",
     [
      "Serte volte se dopara de i triàngołi sferici."
     ]
    ],
    [
     "Say in Venetian: She faked it an awful lot.",
     [
      "Ła ga fato finta tante volte."
     ]
    ],
    [
     "Say in Venetian: In botany, classes are now rarely discussed.",
     [
      "In botanica, łe classi łe xe discusse raramente."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A glass of wine?",
   "lines": [
    [
     "A",
     "Vołito bévar un got de vin?",
     "Do you want to drink a glass of wine?"
    ],
    [
     "B",
     "No, grassie. Bevo raramente vin.",
     "No, thanks. I rarely drink wine."
    ],
    [
     "A",
     "E el Tom?",
     "And Tom?"
    ],
    [
     "B",
     "El Tom el manja tanto, ma raramente el vołe vin.",
     "Tom eats a lot, but he rarely wants wine."
    ],
    [
     "A",
     "De sołito manjo a caxa, ma serte volte vago al marcà.",
     "I usually eat at home, but sometimes I go to the market."
    ],
    [
     "B",
     "Mi vago al marcà ogni setimana.",
     "I go to the market every week."
    ]
   ],
   "qs": [
    {
     "q": "How often does B drink wine?",
     "a": [
      "Rarely"
     ]
    },
    {
     "q": "How often does B go to the market?",
     "a": [
      "Every week",
      "Once a week"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph in Venetian about your weekly habits: what you usually do, what you do sometimes, what you rarely do and what you never do.",
   "sub": "At least four frequency words (de sołito, serte volte, raramente, speso, ogni setimana, no … mai or no … mìa) placed as in the examples.",
   "use": [
    "de sołito",
    "serte volte",
    "raramente"
   ],
   "model": [
    "De sołito manjo a caxa. Serte volte vago al marcà co un amigo. Bevo raramente vin, ma speso bevo un cafè. Vago al marcà ogni setimana. No manjo mìa pése.",
    "The model covers a range of frequencies, from usually to never, each in a simple attested pattern."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Se te vardi …: real conditions",
  "goal": "Say what happens or will happen if a real condition is met, using se with the present.",
  "can": [
   "I can state a real condition with se + present: Se ‘l fato xe véro …",
   "I can give the result with łora and the alternative with altrimenti.",
   "I can use a future or an instruction in the main clause: te vedarà, tratea."
  ],
  "words": [
   [
    "łora",
    "then",
    "adv"
   ],
   [
    "altrimenti",
    "otherwise",
    "adv"
   ],
   [
    "véro",
    "true",
    "adj"
   ],
   [
    "falsa",
    "false (feminine)",
    "adj"
   ],
   [
    "idéa",
    "idea",
    "n"
   ],
   [
    "vardi",
    "you look (at)",
    "v"
   ],
   [
    "vedarà",
    "will see",
    "v"
   ],
   [
    "microscopio",
    "microscope",
    "n"
   ],
   [
    "xero",
    "zero",
    "n"
   ],
   [
    "grado",
    "degree",
    "n"
   ],
   [
    "confermà",
    "confirmed",
    "adj"
   ],
   [
    "piove",
    "it rains",
    "v"
   ],
   [
    "treno",
    "train",
    "n"
   ]
  ],
  "grammar": {
   "title": "Real conditions with se",
   "summary": "Se + present describes a real condition: Se ‘l fato xe véro, łora l’idéa xe véra means If the fact is true, then the idea is true.",
   "body": [
    "A real condition states what happens whenever the condition holds. **Se** (if) introduces it, and both clauses use ordinary present forms: **Se ‘l fato xe véro, łora l’idéa xe véra; altrimenti xe falsa** (If the fact is true, then the idea is true; otherwise, it is false). This differs from the unreal **se … -ìa** pattern taught earlier. **Se ‘l** is **se** + **el**.",
    "**Łora** (then) can open the main clause, and **altrimenti** (otherwise) gives the other case, as in the sentence above. A negative main clause works the same way: **Se el grado l’è pí alto de uno, el grafico no ga nisun asintoto** (If the degree is higher than one, the graph does not have any asymptote).",
    "When the result lies in the future, the main clause takes the future while the *if* clause stays in the present: **Se te vardi i esseri viventi col microscopio te vedarà che i xe fatti de picołe bałete o quadrati** (If you look at living things under a microscope, you will see…).",
    "The main clause can also give an instruction: **Se a o b i xe xero, tratea come na identità** (If either a or b is zero, treat it as an identity). In compact written style **se** can even take a bare participle: **Se confermà, el ritrovamento conpleta ła ricerca de oto anni del Musashi fata da Allen** (If confirmed, …)."
   ],
   "ex": [
    [
     "Se ‘l fato xe véro, łora l’idéa xe véra; altrimenti xe falsa.",
     "If the fact is true, then the idea is true; otherwise, it is false."
    ],
    [
     "Se el grado l’è pí alto de uno, el grafico no ga nisun asintoto.",
     "If the degree is higher than one, the graph does not have any asymptote."
    ],
    [
     "Se te vardi i esseri viventi col microscopio te vedarà che i xe fatti de picołe bałete o quadrati.",
     "If you look at living things under a microscope, you will see that they are made of small squares or balls."
    ],
    [
     "Se a o b i xe xero, tratea come na identità.",
     "If either a or b is zero, treat it as an identity."
    ],
    [
     "Se confermà, el ritrovamento conpleta ła ricerca de oto anni del Musashi fata da Allen.",
     "If confirmed, the find completes Allen's eight-year search for the Musashi."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: If the fact is true, then the idea is true; otherwise, it is false.",
     [
      "Se ‘l fato xe véro, łora l’idéa xe véra; altrimenti xe falsa."
     ]
    ],
    [
     "Say in Venetian: If either a or b is zero, treat it as an identity.",
     [
      "Se a o b i xe xero, tratea come na identità."
     ]
    ],
    [
     "Say in Venetian: If the degree is higher than one, the graph does not have any asymptote.",
     [
      "Se el grado l’è pí alto de uno, el grafico no ga nisun asintoto."
     ]
    ],
    [
     "Say in Venetian: If so, what is the explanation for the Fermi paradox?",
     [
      "Se xe cussì, quae xe a spiegasion del paradoso de Fermi?"
     ]
    ],
    [
     "Say in Venetian: If you look at living things under a microscope, you will see that they are made of small squares or balls.",
     [
      "Se te vardi i esseri viventi col microscopio te vedarà che i xe fatti de picołe bałete o quadrati."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "If it rains",
   "lines": [
    [
     "A",
     "Doman ndemo a Padova?",
     "Shall we go to Padua tomorrow?"
    ],
    [
     "B",
     "Se piove, no ndemo a Padova.",
     "If it rains, we won't go to Padua."
    ],
    [
     "A",
     "E se no piove?",
     "And if it doesn't rain?"
    ],
    [
     "B",
     "Se no piove, ndemo a Padova in treno.",
     "If it doesn't rain, we'll go to Padua by train."
    ],
    [
     "A",
     "Se te vien co mi, te vedarà el marcà.",
     "If you come with me, you'll see the market."
    ],
    [
     "B",
     "Va ben.",
     "All right."
    ]
   ],
   "qs": [
    {
     "q": "What happens if it rains?",
     "a": [
      "They won't go to Padua",
      "They do not go"
     ]
    },
    {
     "q": "How will they travel to Padua?",
     "a": [
      "By train"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ła bełezza e ła popołasion: abstract nouns",
  "goal": "Recognise and use abstract nouns in -sion, -ensa, -ità and -esa/-ezza to write in a compact, formal style.",
  "can": [
   "I can recognise action nouns in -sion such as costrusión and popołasion.",
   "I can use quality and state nouns in -ensa, -ità and -ezza such as indipendensa and bełezza.",
   "I can follow and write a short formal description of a country."
  ],
  "words": [
   [
    "bełezza",
    "beauty",
    "n"
   ],
   [
    "popołasion",
    "population",
    "n"
   ],
   [
    "confronto",
    "comparison",
    "n"
   ],
   [
    "indipendensa",
    "independence",
    "n"
   ],
   [
    "trasmisión",
    "transmission",
    "n"
   ],
   [
    "consapevołesa",
    "awareness, understanding",
    "n"
   ],
   [
    "luminosità",
    "luminosity, brightness",
    "n"
   ],
   [
    "sapiensa",
    "learning, scholarship",
    "n"
   ],
   [
    "sviłupo",
    "development",
    "n"
   ],
   [
    "capitałe",
    "capital (city)",
    "n"
   ],
   [
    "pasà",
    "past",
    "n"
   ],
   [
    "presente",
    "present",
    "n"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns and nominalisation",
   "summary": "Abstract nouns pack an idea into a noun: El Lussemburgo ga ‘na storia łonga ma ła so indipendensa risałe al 1839 means Luxembourg has a long history but its independence dates from 1839.",
   "body": [
    "Formal Venetian often turns a verb or adjective into a noun so that a whole idea can be the subject or object of a sentence. **Sviłupo** (development) is the noun of *develop*: **Questo ‘l jera reso posibiłe dal sviłupo de l’arco rampante** (This was made possible by the development of the flying buttress).",
    "Nouns in **-sion / -sión** name an action or its result and take the feminine article: **ła trasmisión** (transmission), **ła popołasion** (the population). Example: **Un canałe al quałe i segnałi xe adatai pa ła trasmisión** (A channel, to which signals are adapted for transmission).",
    "Nouns in **-ensa** and **-ità** name a state or quality: **indipendensa** (independence), **sapiensa** (learning), **luminosità** (luminosity). **El Lussemburgo ga ‘na storia łonga ma ła so indipendensa risałe al 1839.** Likewise **‘sto periodo ga visto anca ‘na rinassita dea sapiensa** (This period also witnessed a revival of scholarship).",
    "Nouns in **-esa / -ezza** name a quality: **bełezza** (beauty, related to **beło**) and **consapevołesa** (awareness). They take **ła** and can be modified like any noun: **ghe xe ła bełezza naturałe incontaminà de Muskoka** (there is the untapped natural beauty of the Muskoka)."
   ],
   "ex": [
    [
     "El Lussemburgo ga ‘na storia łonga ma ła so indipendensa risałe al 1839.",
     "Luxembourg has a long history but its independence dates from 1839."
    ],
    [
     "Un canałe al quałe i segnałi xe adatai pa ła trasmisión.",
     "A channel, to which signals are adapted for transmission."
    ],
    [
     "Pì a sud ghe xe Niagara Falls e a nord ghe xe ła bełezza naturałe incontaminà de Muskoka e oltre.",
     "Farther south is Niagara Falls and the north is home to the untapped natural beauty of the Muskoka and beyond."
    ],
    [
     "‘sto periodo ga visto anca ‘na rinassita dea sapiensa.",
     "This period also witnessed a revival of scholarship."
    ],
    [
     "El Sol ga anca vùo canbi periodici de luminosità che pol aver un inpatto forte sua Tèra.",
     "The Sun has also undergone periodic changes in luminosity that can have a significant impact on the Earth."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: Luxembourg has a long history but its independence dates from 1839.",
     [
      "El Lussemburgo ga ‘na storia łonga ma ła so indipendensa risałe al 1839."
     ]
    ],
    [
     "Say in Venetian: This period also witnessed a revival of scholarship.",
     [
      "‘sto periodo ga visto anca ‘na rinassita dea sapiensa."
     ]
    ],
    [
     "Say in Venetian: Typical rural areas have a low population density and small settlements.",
     [
      "Aree rurałi tipiche łe ga na densità basa de popołasión e insediamenti cei."
     ]
    ],
    [
     "Say in Venetian: The Sun has also undergone periodic changes in luminosity that can have a significant impact on the Earth.",
     [
      "El Sol ga anca vùo canbi periodici de luminosità che pol aver un inpatto forte sua Tèra."
     ]
    ],
    [
     "Say in Venetian: Farther south is Niagara Falls and the north is home to the untapped natural beauty of the Muskoka and beyond.",
     [
      "Pì a sud ghe xe Niagara Falls e a nord ghe xe ła bełezza naturałe incontaminà de Muskoka e oltre."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Back from Canada",
   "lines": [
    [
     "A",
     "Gheto visto Ottawa?",
     "Did you see Ottawa?"
    ],
    [
     "B",
     "Si. Xe ła capitałe del Canada, e ga tante gałerie d’arte e musei.",
     "Yes. It's the capital of Canada, and it has many art galleries and museums."
    ],
    [
     "A",
     "E ła bełezza naturałe del nord?",
     "And the natural beauty of the north?"
    ],
    [
     "B",
     "Tante aree pì a nord xe quasi del tuto disabitae.",
     "Many areas further north are almost completely uninhabited."
    ],
    [
     "A",
     "Ła popołasion del Canada xe granda?",
     "Is Canada's population large?"
    ],
    [
     "B",
     "No tanto. Ghe xe pì afroamericani che vive nei Stati Uniti de citadini canadesi.",
     "Not very. There are more African Americans living in the US than Canadian citizens."
    ],
    [
     "A",
     "Un confronto che sorprende!",
     "A surprising comparison!"
    ]
   ],
   "qs": [
    {
     "q": "What does Ottawa have, according to B?",
     "a": [
      "Many art galleries and museums",
      "Art galleries and museums"
     ]
    },
    {
     "q": "What are many areas further north like?",
     "a": [
      "Almost completely uninhabited",
      "Nearly uninhabited"
     ]
    }
   ]
  },
  "text": {
   "title": "Ontario and Canada",
   "kind": "Article",
   "paras": [
    [
     "Ottawa xe a bea e biłingue capitałe del Canada e ga tante gałerie d’arte e musei che mostra el pasà e el presente del Canada. Pì a sud ghe xe Niagara Falls e a nord ghe xe ła bełezza naturałe incontaminà de Muskoka e oltre.",
     "Ottawa is Canada's charming, bilingual capital and has many art galleries and museums that show Canada's past and present. Farther south is Niagara Falls, and to the north is the untapped natural beauty of the Muskoka and beyond."
    ],
    [
     "Tute ‘ste robe e anca de pì fa vedar l’Ontario come a quintesensa del Canada secondo quei che vien da fòra. Tante aree ancora pì a nord xe po popołate e certe xe quasi del tuto aree naturałi disabitae.",
     "All these things and more present Ontario as the essence of Canada in the eyes of outsiders. Many areas still further north are sparsely populated, and some are almost entirely uninhabited wilderness."
    ],
    [
     "Un confronto de popołasioni che sorprende tanti: ghe xe pì afroamericani che vive nei Stati Uniti de citadini canadesi.",
     "A comparison of populations that surprises many: there are more African Americans living in the US than there are Canadian citizens."
    ]
   ],
   "qs": [
    {
     "q": "What do Ottawa's galleries and museums show?",
     "a": [
      "Canada's past and present",
      "The past and present of Canada"
     ]
    },
    {
     "q": "How are the areas further north described?",
     "a": [
      "Sparsely populated, some almost uninhabited",
      "Sparsely populated"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal paragraph in Venetian for a travel guide about a country or region you know, using at least three abstract nouns (for example bełezza, popołasion, confronto, pasà, presente).",
   "sub": "A compact, formal description in which abstract nouns carry the main ideas: the region's beauty, its past and present, its population, and one comparison.",
   "use": [
    "bełezza",
    "pasà",
    "confronto"
   ],
   "model": [
    "Ła bełezza naturałe del Canada sorprende tanti. Ottawa xe ła capitałe del Canada e ga tante gałerie d’arte e musei che mostra el pasà e el presente. Pì a nord ghe xe tante aree naturałi quasi disabitae. Un confronto de popołasioni sorprende tanti visitatori.",
    "The model lets abstract nouns (bełezza, pasà, presente, confronto) carry the content, as formal guides do."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Xe stà … a: emphasis and clefts",
  "goal": "Put one element of a sentence in focus with xe stà … a, el primo a, xe + adjective + che and parfìn.",
  "can": [
   "I can build a cleft with xe stà + focus + a + infinitive.",
   "I can say who was the first to do something with el primo a.",
   "I can stress a surprising participant with parfìn."
  ],
  "words": [
   [
    "parfìn",
    "even",
    "adv"
   ],
   [
    "essensiałe",
    "essential",
    "adj"
   ],
   [
    "vendite",
    "sales",
    "n"
   ],
   [
    "partìa",
    "match, game",
    "n"
   ],
   [
    "trofeo",
    "trophy",
    "n"
   ],
   [
    "zà",
    "already",
    "adv"
   ],
   [
    "vinto",
    "won",
    "v"
   ],
   [
    "termine",
    "term",
    "n"
   ],
   [
    "conclusion",
    "conclusion",
    "n"
   ],
   [
    "risultato",
    "result, outcome",
    "n"
   ],
   [
    "par davèro",
    "really, truly",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Emphasis and cleft sentences",
   "summary": "A cleft with xe stà … a puts one element in focus: Xe stà e vendite de film internasionai a darghe ała Union òto film de Nielsen a l’anno means It was international film sales that provided Union with eight Nielsen films per year.",
   "body": [
    "To put one element in the spotlight, Venetian can use a cleft: **Xe stà** (it was) + the focused phrase + **a** + infinitive. **Xe stà e vendite de film internasionai a darghe ała Union òto film de Nielsen a l’anno** stresses that it was the international sales, and not something else, that provided the films.",
    "**El primo a** + infinitive focuses on who did something first: **Alexis de Tocqueville xe stà forse el primo a usàr el termine “strutùra sociae”** (Alexis de Tocqueville was supposedly the first to use the term social structure).",
    "**Xe** + adjective + **che** puts the speaker's evaluation first: **Xe essensiałe che el risultato dea sperimentasion de ‘na tałe prevision sie atualmente sconossùo** (It is essential that the outcome of testing such a prediction be currently unknown). A noun can also be placed first and the content given after **che**: **La conclusion xe stà che darghe un nome ae robe ne iuta a categorisarle e a ricordarle** (It was concluded that naming objects helps us categorise and memorise them).",
    "**Parfìn** (even) focuses a surprising participant, and **par davèro** (really) stresses the verb: **Parfìn Russell ga afermà che sto asioma nó aparteneva par davèro a ła logica** (Even Russell said that this axiom did not really belong to logic)."
   ],
   "ex": [
    [
     "Xe stà e vendite de film internasionai a darghe ała Union òto film de Nielsen a l’anno.",
     "It was international film sales that provided Union with eight Nielsen films per year."
    ],
    [
     "Alexis de Tocqueville xe stà forse el primo a usàr el termine “strutùra sociae”.",
     "Alexis de Tocqueville was supposedly the first to use the term social structure."
    ],
    [
     "Xe essensiałe che el risultato dea sperimentasion de ‘na tałe prevision sie atualmente sconossùo.",
     "It is essential that the outcome of testing such a prediction be currently unknown."
    ],
    [
     "La conclusion xe stà che darghe un nome ae robe ne iuta a categorisarle e a ricordarle.",
     "It was concluded that naming objects helps us categorize and memorize them."
    ],
    [
     "Parfìn Russell ga afermà che sto asioma nó aparteneva par davèro a ła logica.",
     "Even Russell said that this axiom did not really belong to logic."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: It was international film sales that provided Union with eight Nielsen films per year.",
     [
      "Xe stà e vendite de film internasionai a darghe ała Union òto film de Nielsen a l’anno."
     ]
    ],
    [
     "Say in Venetian: Alexis de Tocqueville was supposedly the first to use the term social structure.",
     [
      "Alexis de Tocqueville xe stà forse el primo a usàr el termine “strutùra sociae”."
     ]
    ],
    [
     "Say in Venetian: Even Russell said that this axiom did not really belong to logic.",
     [
      "Parfìn Russell ga afermà che sto asioma nó aparteneva par davèro a ła logica."
     ]
    ],
    [
     "Say in Venetian: It was concluded that naming objects helps us categorize and memorize them.",
     [
      "La conclusion xe stà che darghe un nome ae robe ne iuta a categorisarle e a ricordarle."
     ]
    ],
    [
     "Say in Venetian: It was the final match for the All Blacks, who had already won the trophy two weeks ago.",
     [
      "Xe stà l’ultma partìa pai All Blacks che gaveva zà vinto el trofeo do setimane fa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who won?",
   "lines": [
    [
     "A",
     "Xe stà el Tom a vinçer?",
     "Was it Tom who won?"
    ],
    [
     "B",
     "No, xe stà ła Marìa a vinçer.",
     "No, it was Maria who won."
    ],
    [
     "A",
     "Ła Marìa? Xe stà ła prima volta?",
     "Maria? Was it the first time?"
    ],
    [
     "B",
     "No, ła gaveva zà vinto el trofeo.",
     "No, she had already won the trophy."
    ],
    [
     "A",
     "Łora xe stà el Tom a perdar.",
     "So it was Tom who lost."
    ],
    [
     "B",
     "Si, ma parfìn łu el xe contento.",
     "Yes, but even he is happy."
    ]
   ],
   "qs": [
    {
     "q": "Who won?",
     "a": [
      "Maria"
     ]
    },
    {
     "q": "Was it Maria's first win?",
     "a": [
      "No, she had already won the trophy",
      "No"
     ]
    }
   ]
  }
 }
]);
