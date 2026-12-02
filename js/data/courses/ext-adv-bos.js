import { advBlock } from './_adv.js';

// Bosnian B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BOS = advBlock('bos', 19, [
 {
  "level": "A1",
  "title": "Ko? Gdje? Je li? Asking simple questions",
  "goal": "Ask who someone is, where something is, and simple yes/no questions in Bosnian.",
  "can": [
   "I can ask Ko je taj čovjek? and Gdje je pas?",
   "I can ask yes/no questions with je li, da li and jesi li",
   "I can check something with zar ne"
  ],
  "words": [
   [
    "gdje",
    "where",
    "adv"
   ],
   [
    "ko",
    "who",
    "phrase"
   ],
   [
    "je li",
    "is it? (yes/no question)",
    "phrase"
   ],
   [
    "da li",
    "whether, is it? (yes/no question)",
    "phrase"
   ],
   [
    "jesi li",
    "are you? (informal)",
    "phrase"
   ],
   [
    "zar ne",
    "isn't it?, right?",
    "phrase"
   ],
   [
    "čovjek",
    "man, person",
    "n"
   ],
   [
    "muškarac",
    "man",
    "n"
   ],
   [
    "pas",
    "dog",
    "n"
   ],
   [
    "doktor",
    "doctor",
    "n"
   ],
   [
    "student",
    "student",
    "n"
   ],
   [
    "ovdje",
    "here",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Question words and yes/no questions",
   "summary": "Question words come first in the sentence: Gdje je pas? (Where is the dog?)",
   "body": [
    "Questions that ask for information start with a question word. **Ko** means who and **gdje** means where: **Ko je taj čovjek?** (Who is that man?) and **Gdje je pas?** (Where is the dog?). The verb **je** (is) follows straight after the question word.",
    "To ask who someone is, use the form of biti that matches the person: **Ko si ti?** to one friend and **Ko ste vi?** to a group or politely. Both mean Who are you?",
    "A yes/no question can begin with **je li** followed by the rest of the statement: **Je li on nastavnik?** (Is he a teacher?). With other persons the verb itself comes first, followed by the particle **li**: **Jesi li ti student?** (Are you a student?).",
    "A second way to ask a yes/no question is **da li**: **Da li je ono ljubav?** (Is it love?). It means the same as the je li question.",
    "To check that something is true, add **zar ne** at the end, like English isn't it: **Njegova je, zar ne?** (It's his, isn't it?)."
   ],
   "ex": [
    [
     "Ko je taj čovjek?",
     "Who is that man?"
    ],
    [
     "Gdje je muškarac?",
     "Where is the man?"
    ],
    [
     "Je li on nastavnik?",
     "Is he a teacher?"
    ],
    [
     "Jesi li ti student?",
     "Are you a student?"
    ],
    [
     "Da li je ono ljubav?",
     "Is it love?"
    ],
    [
     "Njegova je, zar ne?",
     "It's his, isn't it?"
    ]
   ],
   "drills": [
    [
     "Say in Bosnian: Where is the dog?",
     [
      "Gdje je pas?"
     ]
    ],
    [
     "Ask one friend in Bosnian: Who are you?",
     [
      "Ko si ti?"
     ]
    ],
    [
     "Ask a group in Bosnian: Who are you?",
     [
      "Ko ste vi?"
     ]
    ],
    [
     "Ask in Bosnian, starting with je li: Is he a doctor?",
     [
      "Je li on doktor?"
     ]
    ],
    [
     "Ask a friend in Bosnian, putting the verb first: Are you a student?",
     [
      "Jesi li ti student?"
     ]
    ],
    [
     "Say in Bosnian: Who is that man?",
     [
      "Ko je taj čovjek?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ko je ovaj čovjek?",
   "lines": [
    [
     "A",
     "Zdravo, Tom.",
     "Hello, Tom."
    ],
    [
     "B",
     "Zdravo! Ko je ovaj čovjek?",
     "Hello! Who is this man?"
    ],
    [
     "A",
     "On je moj prijatelj.",
     "He is my friend."
    ],
    [
     "B",
     "Je li on nastavnik?",
     "Is he a teacher?"
    ],
    [
     "A",
     "Ne, on je doktor.",
     "No, he is a doctor."
    ],
    [
     "B",
     "Je li ovo tvoj pas?",
     "Is this your dog?"
    ],
    [
     "A",
     "Moj je, nije njegov.",
     "It's mine, not his."
    ]
   ],
   "qs": [
    {
     "q": "Who is the man?",
     "a": [
      "A's friend",
      "a friend",
      "the friend of A"
     ]
    },
    {
     "q": "What is the man's job?",
     "a": [
      "doctor",
      "he is a doctor",
      "a doctor"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Želim, volim, trebam: wants and needs",
  "goal": "Say what you want, love and need in Bosnian, and make a polite offer.",
  "can": [
   "I can say Želim ići and Želim tu torbu",
   "I can say Volim ovu pjesmu and Trebam pomoć",
   "I can offer politely with Želio bih"
  ],
  "words": [
   [
    "želim",
    "I want",
    "v"
   ],
   [
    "volim",
    "I love, I like",
    "v"
   ],
   [
    "trebam",
    "I need",
    "v"
   ],
   [
    "pomoć",
    "help",
    "n"
   ],
   [
    "pomoći",
    "to help",
    "v"
   ],
   [
    "želio bih",
    "I would like (man speaking)",
    "phrase"
   ],
   [
    "torbu",
    "bag (as object)",
    "n"
   ],
   [
    "pjesmu",
    "song (as object)",
    "n"
   ],
   [
    "ići",
    "to go",
    "v"
   ],
   [
    "pijem",
    "I drink",
    "v"
   ],
   [
    "mlijeko",
    "milk",
    "n"
   ],
   [
    "plažu",
    "beach (as goal)",
    "n"
   ],
   [
    "dobrodošli",
    "welcome",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Wanting, liking and needing",
   "summary": "Želim with a verb or a thing says what you want: Želim ići. (I want to go.)",
   "body": [
    "**Želim** means I want. It can take a verb in the infinitive, the form ending in -i: **Želim ići.** (I want to go.) It can also take a thing: **Želim tu torbu.** (I want that bag.)",
    "When a feminine noun is the thing you want, love or have, its ending -a changes to -u. Compare **Ovo je knjiga.** (It is a book.) with **Ja imam knjigu.** (I have a book.), and see **Volim ovu pjesmu.** (I love this song.), where ova pjesma becomes **ovu pjesmu**.",
    "**Volim** means I love or I like: **Volim Francusku.** (I love France.) **Trebam** means I need: **Trebam pomoć!** (I need help!)",
    "To offer or ask politely, a man says **Želio bih** (I would like): **Želio bih pomoći.** (I'd like to help.)"
   ],
   "ex": [
    [
     "Želim ići.",
     "I want to go."
    ],
    [
     "Želim tu torbu.",
     "I want that bag."
    ],
    [
     "Volim ovu pjesmu.",
     "I love this song."
    ],
    [
     "Trebam pomoć!",
     "I need help!"
    ],
    [
     "Želio bih pomoći.",
     "I'd like to help."
    ],
    [
     "Ja imam knjigu.",
     "I have a book."
    ]
   ],
   "drills": [
    [
     "Say in Bosnian: I want to go.",
     [
      "Želim ići."
     ]
    ],
    [
     "Say in Bosnian: I want that bag.",
     [
      "Želim tu torbu."
     ]
    ],
    [
     "Say in Bosnian: I need help!",
     [
      "Trebam pomoć!"
     ]
    ],
    [
     "Say in Bosnian: I love this song.",
     [
      "Volim ovu pjesmu."
     ]
    ],
    [
     "A man says politely in Bosnian: I'd like to help.",
     [
      "Želio bih pomoći."
     ]
    ],
    [
     "Say in Bosnian: I'm drinking milk.",
     [
      "Pijem mlijeko."
     ]
    ]
   ],
   "mistake": [
    "Želim tu torba.",
    "Želim tu torbu.",
    "The bag is the thing you want, so the feminine ending -a becomes -u, as in Volim ovu pjesmu."
   ]
  },
  "dialogue": {
   "title": "U prodavnici",
   "lines": [
    [
     "A",
     "Dobrodošli.",
     "Welcome."
    ],
    [
     "B",
     "Hvala! Trebam pomoć.",
     "Thanks! I need help."
    ],
    [
     "A",
     "Želio bih pomoći. Šta želite?",
     "I'd like to help. What do you want?"
    ],
    [
     "B",
     "Želim tu torbu.",
     "I want that bag."
    ],
    [
     "A",
     "Izvolite.",
     "Here you are."
    ],
    [
     "B",
     "Hvala! Volim ovu torbu.",
     "Thanks! I love this bag."
    ]
   ],
   "qs": [
    {
     "q": "What does the customer want?",
     "a": [
      "that bag",
      "the bag",
      "a bag"
     ]
    },
    {
     "q": "What does the customer say first?",
     "a": [
      "thanks, I need help",
      "I need help"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note introducing yourself and saying what you love, what you want and what you need.",
   "sub": "A good answer gives your name, one thing you love, one thing you want to do and one thing you need, using želim, volim and trebam.",
   "use": [
    "želim",
    "volim",
    "trebam"
   ],
   "model": [
    "Zdravo! Zovem se Laurie. Volim ovu pjesmu i volim Francusku. Pijem mlijeko. Želim ići na plažu. Trebam pomoć!",
    "The model uses volim, želim with an infinitive and trebam, each in a short clear sentence."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Beč je lijep grad: describing people and places",
  "goal": "Describe people, things and places with adjectives that agree with the noun.",
  "can": [
   "I can say Beč je lijep grad and Knjiga je mala",
   "I can choose srećan or srećna to match the speaker",
   "I can describe the sea, a city and a friend"
  ],
  "words": [
   [
    "velika",
    "big (feminine)",
    "adj"
   ],
   [
    "mala",
    "small (feminine)",
    "adj"
   ],
   [
    "zeleno",
    "green (neuter)",
    "adj"
   ],
   [
    "oštar",
    "sharp",
    "adj"
   ],
   [
    "srećan",
    "happy (man)",
    "adj"
   ],
   [
    "srećna",
    "happy (woman)",
    "adj"
   ],
   [
    "tužan",
    "sad (man)",
    "adj"
   ],
   [
    "divni",
    "wonderful (plural)",
    "adj"
   ],
   [
    "prepuna",
    "crowded, full (feminine)",
    "adj"
   ],
   [
    "more",
    "sea",
    "n"
   ],
   [
    "otoci",
    "islands",
    "n"
   ],
   [
    "Amerikanac",
    "American (man)",
    "n"
   ],
   [
    "fudbal",
    "football",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjectives agree with the noun",
   "summary": "The adjective takes the gender of its noun: Ova riba je velika. (This fish is big.)",
   "body": [
    "With a masculine noun the adjective usually ends in a consonant: **Beč je lijep grad.** (Vienna is a beautiful city.) and **Moj nož je oštar.** (My knife is sharp.)",
    "With a feminine noun the adjective ends in **-a**: **Knjiga je mala.** (The book is small.) and **Ova riba je velika.** (This fish is big.)",
    "With a neuter noun the adjective ends in **-o**: **More je zeleno.** (The sea is green.)",
    "When you describe yourself, the adjective matches you. A man says **Srećan sam.** and a woman says **Srećna sam.** Both mean I'm happy. In the same way a man says **Nisam tužan.** (I'm not sad.)",
    "For a group of people the masculine plural ends in **-i**: **Oni su divni.** (They're wonderful.)"
   ],
   "ex": [
    [
     "Beč je lijep grad.",
     "Vienna is a beautiful city."
    ],
    [
     "Ova riba je velika.",
     "This fish is big."
    ],
    [
     "More je zeleno.",
     "The sea is green."
    ],
    [
     "Srećna sam.",
     "I'm happy. (woman speaking)"
    ],
    [
     "Srećan sam.",
     "I'm happy. (man speaking)"
    ],
    [
     "Oni su divni.",
     "They're wonderful."
    ]
   ],
   "drills": [
    [
     "Say in Bosnian: The book is small.",
     [
      "Knjiga je mala."
     ]
    ],
    [
     "Say in Bosnian: The sea is green.",
     [
      "More je zeleno."
     ]
    ],
    [
     "A man says in Bosnian: I'm not sad.",
     [
      "Nisam tužan."
     ]
    ],
    [
     "Say in Bosnian: Vienna is a beautiful city.",
     [
      "Beč je lijep grad."
     ]
    ],
    [
     "Say in Bosnian: My knife is sharp.",
     [
      "Moj nož je oštar."
     ]
    ],
    [
     "Say in Bosnian: The hospital is crowded.",
     [
      "Bolnica je prepuna."
     ]
    ]
   ],
   "mistake": [
    "Knjiga je mali.",
    "Knjiga je mala.",
    "knjiga is feminine, so the adjective ends in -a."
   ]
  },
  "dialogue": {
   "title": "Moj prijatelj",
   "lines": [
    [
     "A",
     "Ko je ovaj čovjek?",
     "Who is this person?"
    ],
    [
     "B",
     "On je moj prijatelj. On je Amerikanac.",
     "He is my friend. He is an American."
    ],
    [
     "A",
     "Gdje živi?",
     "Where does he live?"
    ],
    [
     "B",
     "On živi u Engleskoj, ali voli Beč.",
     "He lives in England, but he loves Vienna."
    ],
    [
     "A",
     "Beč je lijep grad.",
     "Vienna is a beautiful city."
    ],
    [
     "B",
     "Da, i on je srećan tamo.",
     "Yes, and he is happy there."
    ]
   ],
   "qs": [
    {
     "q": "Where does the friend live?",
     "a": [
      "in England",
      "England"
     ]
    },
    {
     "q": "What nationality is the friend?",
     "a": [
      "American",
      "he is American"
     ]
    }
   ]
  },
  "text": {
   "title": "Pismo s mora",
   "kind": "Letter",
   "paras": [
    [
     "Zdravo, Tom. Ja sam iz Turske, ali živim u Mađarskoj. Ja imam trideset godina.",
     "Hello, Tom. I'm from Turkey, but I live in Hungary. I am thirty years old."
    ],
    [
     "Sada sam na moru. Na moru su otoci. More je zeleno i ja sam srećna.",
     "Now I'm at the sea. There are islands in the sea. The sea is green and I'm happy."
    ],
    [
     "Moj prijatelj je ovdje. On je Amerikanac i on mnogo voli fudbal. On nije tužan, on je srećan!",
     "My friend is here. He is an American and he likes football a lot. He isn't sad, he is happy!"
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer live?",
     "a": [
      "in Hungary",
      "Hungary"
     ]
    },
    {
     "q": "What colour is the sea?",
     "a": [
      "green",
      "it is green"
     ]
    },
    {
     "q": "What does the friend like?",
     "a": [
      "football",
      "he likes football"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short postcard describing a place you are visiting and a person who is with you.",
   "sub": "A good answer says where you are from, describes a city or the sea with adjectives that agree, and says how you and a friend feel.",
   "use": [
    "otoci",
    "zeleno",
    "srećna"
   ],
   "model": [
    "Ja sam iz Turske, ali živim u Mađarskoj. Beč je lijep grad. More je zeleno i na moru su otoci. Moj prijatelj je Amerikanac. On je srećan i ja sam srećna.",
    "The model makes every adjective agree: lijep grad, more je zeleno, srećan for a man and srećna for a woman."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kad, dok, nakon: telling events in order",
  "goal": "Link events in time with kad, dok, nakon (što) and prije nego što.",
  "can": [
   "I can say when something happens with kad or kada",
   "I can say what happens at the same time with dok",
   "I can order events with nakon and prije nego što"
  ],
  "words": [
   [
    "kad",
    "when",
    "conj"
   ],
   [
    "kada",
    "when",
    "conj"
   ],
   [
    "dok",
    "while",
    "conj"
   ],
   [
    "nakon",
    "after",
    "prep"
   ],
   [
    "nakon što",
    "after (with a clause)",
    "phrase"
   ],
   [
    "prije nego što",
    "before (with a clause)",
    "phrase"
   ],
   [
    "žedan",
    "thirsty",
    "adj"
   ],
   [
    "iznenađen",
    "surprised",
    "adj"
   ],
   [
    "stigao",
    "arrived",
    "v"
   ],
   [
    "pojavio",
    "appeared, showed up",
    "v"
   ],
   [
    "vozi",
    "drives, is driving",
    "v"
   ],
   [
    "na vrijeme",
    "on time",
    "phrase"
   ],
   [
    "ostao",
    "stayed",
    "v"
   ]
  ],
  "grammar": {
   "title": "Time clauses: kad, dok, nakon, prije nego što",
   "summary": "Kad joins two events in time: Pijem vodu kad sam žedan. (I drink water when I'm thirsty.)",
   "body": [
    "**Kad** or **kada** (when) introduces the moment something happens. It works for habits, as in **Pijem vodu kad sam žedan.** (I drink water when I'm thirsty.), and for single past events, as in **Bio sam iznenađen kada se Tom pojavio na vrijeme.** (I was surprised when Tom showed up on time.)",
    "The kada clause can also come first, followed by a comma: **Kada je zvaničnik stigao, apartman je eksplodirao.** (When the official arrived, the apartment exploded.)",
    "**Dok** (while) says that two things happen at the same time: **Ne razgovaraj sa njim dok vozi.** (Don't speak to him while he is driving.)",
    "**Nakon** (after) is followed by a noun: **Nakon Velike nagrade Mađarske 2009. godine, Piquet mlađi je otpušten.** Before a whole clause use **nakon što**: **Stoga, olovka je bila dobar prijatelj mnogima nakon što je izumljena.** (Thus, the pencil was a good friend to many people when it came out.)",
    "**Prije nego što** (before) introduces the earlier boundary of an event: **Desetak minuta prije nego što je trebao sletjeti iz drugog pokušaja, nestao je.** (About ten minutes before it was due to land from its second approach, it disappeared.)"
   ],
   "ex": [
    [
     "Pijem vodu kad sam žedan.",
     "I drink water when I'm thirsty."
    ],
    [
     "Ne razgovaraj sa njim dok vozi.",
     "Don't speak to him while he is driving."
    ],
    [
     "Bio sam iznenađen kada se Tom pojavio na vrijeme.",
     "I was surprised when Tom showed up on time."
    ],
    [
     "Kada je zvaničnik stigao, apartman je eksplodirao.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Pridružio im se 1945. godine i ostao sve do 1958. godine.",
     "He joined them in 1945 and stayed until 1958."
    ]
   ],
   "drills": [
    [
     "A man says in Bosnian: I drink water when I'm thirsty.",
     [
      "Pijem vodu kad sam žedan.",
      "Pijem vodu kada sam žedan."
     ]
    ],
    [
     "Say in Bosnian: Don't speak to him while he is driving.",
     [
      "Ne razgovaraj sa njim dok vozi."
     ]
    ],
    [
     "A man says in Bosnian: I was surprised when Tom showed up on time.",
     [
      "Bio sam iznenađen kada se Tom pojavio na vrijeme."
     ]
    ],
    [
     "Translate into Bosnian: When the official arrived, the apartment exploded.",
     [
      "Kada je zvaničnik stigao, apartman je eksplodirao."
     ]
    ],
    [
     "Translate into Bosnian: He joined them in 1945 and stayed until 1958.",
     [
      "Pridružio im se 1945. godine i ostao sve do 1958. godine."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Šta si radio jučer?",
   "lines": [
    [
     "A",
     "Gdje si bio jučer?",
     "Where were you yesterday?"
    ],
    [
     "B",
     "Bio sam u školi. Nakon toga sam išao u kino.",
     "I was at school. After that I went to the cinema."
    ],
    [
     "A",
     "Je li Tom bio tamo?",
     "Was Tom there?"
    ],
    [
     "B",
     "Da. Bio sam iznenađen kada se Tom pojavio na vrijeme.",
     "Yes. I was surprised when Tom showed up on time."
    ],
    [
     "A",
     "A Marija?",
     "And Mary?"
    ],
    [
     "B",
     "Marija nije bila tamo.",
     "Mary wasn't there."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go after school?",
     "a": [
      "to the cinema",
      "the cinema",
      "to the movies"
     ]
    },
    {
     "q": "Why was B surprised?",
     "a": [
      "Tom showed up on time",
      "Tom came on time"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ako želiš ići: real conditions",
  "goal": "Talk about real conditions and their results with ako and ukoliko.",
  "can": [
   "I can say Ostat ću sa bebom ako želiš ići",
   "I can put the ako clause first or second",
   "I can recognise formal ukoliko in advice"
  ],
  "words": [
   [
    "ukoliko",
    "if (formal)",
    "conj"
   ],
   [
    "želiš",
    "you want",
    "v"
   ],
   [
    "bebom",
    "with the baby",
    "n"
   ],
   [
    "ostat ću",
    "I will stay",
    "phrase"
   ],
   [
    "nazvati",
    "to call",
    "v"
   ],
   [
    "zaboravi",
    "forget (command)",
    "v"
   ],
   [
    "brzo",
    "quickly",
    "adv"
   ],
   [
    "nestati",
    "to disappear",
    "v"
   ],
   [
    "pokažete",
    "you show (plural, polite)",
    "v"
   ],
   [
    "ljubaznost",
    "courtesy, kindness",
    "n"
   ]
  ],
  "grammar": {
   "title": "Real conditions with ako",
   "summary": "Ako introduces a real condition: Ostat ću sa bebom ako želiš ići. (I'll stay with the baby if you want to go.)",
   "body": [
    "**Ako** (if) introduces a condition that can really happen. The ako clause uses the present tense and the result can use the future with **ću**: **Ostat ću sa bebom ako želiš ići.** (I'll stay with the baby if you want to go.)",
    "The result can come first and the ako clause second, with no comma: **Nagla vanjština Parižana će brzo nestati ako pokažete osnovnu ljubaznost.** (Parisians' abrupt exteriors will rapidly evaporate if you display some basic courtesies.)",
    "When the ako clause comes first, a comma separates it from the result, and the result can be a question: **Ako nas ubodete, zar ne krvarimo?** (If you prick us, do we not bleed?)",
    "In written advice you also meet **ukoliko**, a more formal if, followed by a command: **Ukoliko živite u gradu s raznolikom kulturom pijenja, idite u barove i pabove u naseljima koja inače ne posjećujete.**"
   ],
   "ex": [
    [
     "Ostat ću sa bebom ako želiš ići.",
     "I'll stay with the baby if you want to go."
    ],
    [
     "Nagla vanjština Parižana će brzo nestati ako pokažete osnovnu ljubaznost.",
     "Parisians' abrupt exteriors will rapidly evaporate if you display some basic courtesies."
    ],
    [
     "Ako nas ubodete, zar ne krvarimo?",
     "If you prick us, do we not bleed?"
    ],
    [
     "Ukoliko živite u gradu s raznolikom kulturom pijenja, idite u barove i pabove u naseljima koja inače ne posjećujete.",
     "If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent."
    ]
   ],
   "drills": [
    [
     "Say in Bosnian, putting the ako clause last: I'll stay with the baby if you want to go.",
     [
      "Ostat ću sa bebom ako želiš ići."
     ]
    ],
    [
     "Say in Bosnian, putting the ako clause first: If you want to go, I'll stay with the baby.",
     [
      "Ako želiš ići, ostat ću sa bebom."
     ]
    ],
    [
     "Translate into Bosnian: If you prick us, do we not bleed?",
     [
      "Ako nas ubodete, zar ne krvarimo?"
     ]
    ],
    [
     "Translate into Bosnian: Parisians' abrupt exteriors will rapidly evaporate if you display some basic courtesies.",
     [
      "Nagla vanjština Parižana će brzo nestati ako pokažete osnovnu ljubaznost."
     ]
    ],
    [
     "Give the everyday Bosnian word for if.",
     [
      "ako"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ako pada kiša",
   "lines": [
    [
     "A",
     "Želim ići na plažu.",
     "I want to go to the beach."
    ],
    [
     "B",
     "Ako želiš ići, ostat ću sa bebom.",
     "If you want to go, I'll stay with the baby."
    ],
    [
     "A",
     "Hvala! Ali ako pada kiša, ne idem.",
     "Thanks! But if it rains, I'm not going."
    ],
    [
     "B",
     "Ako pada kiša, možemo ići u kino.",
     "If it rains, we can go to the cinema."
    ],
    [
     "A",
     "Može! Ne zaboravi me nazvati.",
     "OK! Don't forget to call me."
    ],
    [
     "B",
     "Dobro, hvala.",
     "Fine, thanks."
    ]
   ],
   "qs": [
    {
     "q": "What can they do if it rains?",
     "a": [
      "go to the cinema",
      "go to the movies"
     ]
    },
    {
     "q": "What does A ask B not to forget?",
     "a": [
      "to call",
      "to call A",
      "to phone"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Trebao bi: advice and what should happen",
  "goal": "Give advice and say what should or must happen with trebao bi, treba da and moramo.",
  "can": [
   "I can give advice with trebao bi and trebala bi",
   "I can say what should not happen with ne bi trebala",
   "I can state firm rules with moramo and morate"
  ],
  "words": [
   [
    "trebao",
    "should (masculine form)",
    "v"
   ],
   [
    "trebala",
    "should (feminine form)",
    "v"
   ],
   [
    "stidjeti",
    "to be ashamed",
    "v"
   ],
   [
    "oluja",
    "storm",
    "n"
   ],
   [
    "planove",
    "plans",
    "n"
   ],
   [
    "utiče",
    "affects",
    "v"
   ],
   [
    "moramo",
    "we must",
    "v"
   ],
   [
    "morate",
    "you must (plural, polite)",
    "v"
   ],
   [
    "poštovati",
    "to respect, to obey",
    "v"
   ],
   [
    "pravila",
    "rules",
    "n"
   ],
   [
    "telefon",
    "telephone",
    "n"
   ],
   [
    "rezervaciju",
    "booking, reservation",
    "n"
   ],
   [
    "direktno",
    "directly",
    "adv"
   ],
   [
    "koristiti",
    "to use",
    "v"
   ]
  ],
  "grammar": {
   "title": "Advice with trebao bi",
   "summary": "Trebao bi gives advice: Trebao bi se stidjeti. (You should be ashamed of yourself.)",
   "body": [
    "To say what someone should do, Bosnian uses **trebao** with **bi**, followed by an infinitive: **Trebao bi se stidjeti.** (You should be ashamed of yourself.)",
    "**Trebao** changes with the gender of the subject. With the feminine noun oluja (storm) it is **trebala**, and **ne** goes before bi: **Oluja ne bi trebala da utiče na naše planove.** (The storm shouldn't affect our plans.) Here **da** with a present-tense verb (da utiče) is used instead of an infinitive.",
    "**Kako bi trebao** means as it should: **Ovaj telefon ne radi kako bi trebao.** (This phone isn't working as it should.)",
    "**Treba da** without bi gives a general need: **Mislim da ne treba da govoriš Tomu šta da radi.** (I don't think you need to tell Tom what to do.)",
    "For a firm rule rather than advice, use the present of morati: **Moramo poštovati saobraćajna pravila.** (We must obey the traffic regulations.) and **U svakom slučaju, rezervaciju morate izvršiti putem telefona direktno kod aviokompanije.** (In all cases, you must book by phone directly with the airline.)"
   ],
   "ex": [
    [
     "Trebao bi se stidjeti.",
     "You should be ashamed of yourself."
    ],
    [
     "Oluja ne bi trebala da utiče na naše planove.",
     "The storm shouldn't affect our plans."
    ],
    [
     "Ovaj telefon ne radi kako bi trebao.",
     "This phone isn't working as it should."
    ],
    [
     "Mislim da ne treba da govoriš Tomu šta da radi.",
     "I don't think you need to tell Tom what to do."
    ],
    [
     "Moramo poštovati saobraćajna pravila.",
     "We must obey the traffic regulations."
    ]
   ],
   "drills": [
    [
     "Say in Bosnian to a man: You should be ashamed of yourself.",
     [
      "Trebao bi se stidjeti."
     ]
    ],
    [
     "Say in Bosnian: The storm shouldn't affect our plans.",
     [
      "Oluja ne bi trebala da utiče na naše planove."
     ]
    ],
    [
     "Say in Bosnian: This phone isn't working as it should.",
     [
      "Ovaj telefon ne radi kako bi trebao.",
      "Ovaj telefon ne radi na način kako bi trebao."
     ]
    ],
    [
     "Say in Bosnian: We must obey the traffic regulations.",
     [
      "Moramo poštovati saobraćajna pravila.",
      "Moramo poštovati pravila saobraćaja."
     ]
    ],
    [
     "Say in Bosnian: I don't think you need to tell Tom what to do.",
     [
      "Mislim da ne treba da govoriš Tomu šta da radi."
     ]
    ]
   ],
   "mistake": [
    "Oluja ne bi trebao da utiče na naše planove.",
    "Oluja ne bi trebala da utiče na naše planove.",
    "oluja (storm) is feminine, so the form is trebala, not trebao."
   ]
  },
  "dialogue": {
   "title": "Telefon ne radi",
   "lines": [
    [
     "A",
     "Ovaj telefon ne radi kako bi trebao.",
     "This phone isn't working as it should."
    ],
    [
     "B",
     "Možete koristiti ovaj telefon.",
     "You can use this phone."
    ],
    [
     "A",
     "Hvala. Moram rezervirati putovanje.",
     "Thanks. I have to book a trip."
    ],
    [
     "B",
     "Rezervaciju morate izvršiti putem telefona direktno kod aviokompanije.",
     "You must make the booking by phone directly with the airline."
    ],
    [
     "A",
     "Da li bih trebao nazvati sada?",
     "Should I call now?"
    ],
    [
     "B",
     "Da, morate nazvati danas.",
     "Yes, you must call today."
    ]
   ],
   "qs": [
    {
     "q": "Why does A need another phone?",
     "a": [
      "A's phone isn't working",
      "the phone doesn't work"
     ]
    },
    {
     "q": "How must the booking be made?",
     "a": [
      "by phone",
      "by phone directly with the airline"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message giving a friend advice before a trip: what they should do, what should not worry them and what rules everyone must follow.",
   "sub": "A good answer gives at least one piece of advice with trebao bi, one with ne bi trebala and one firm rule with moramo.",
   "use": [
    "trebao",
    "trebala",
    "moramo"
   ],
   "model": [
    "Trebao bi rezervirati putovanje sada. Oluja ne bi trebala da utiče na naše planove, ali moramo poštovati saobraćajna pravila. Ovaj telefon ne radi kako bi trebao, pa možeš koristiti moj telefon.",
    "The model separates advice (trebao bi), a negative expectation (ne bi trebala) and a firm rule (moramo)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Obično, često, rijetko: habits and frequency",
  "goal": "Say how often things happen with obično, često, rijetko, ponekad, uvijek and nikada.",
  "can": [
   "I can describe habits with obično and često",
   "I can say Tom rijetko jede sa svojom porodicom",
   "I can use nikada with ne: Nikada ne spavam"
  ],
  "words": [
   [
    "obično",
    "usually",
    "adv"
   ],
   [
    "često",
    "often",
    "adv"
   ],
   [
    "rijetko",
    "rarely",
    "adv"
   ],
   [
    "ponekad",
    "sometimes",
    "adv"
   ],
   [
    "nikada",
    "never",
    "adv"
   ],
   [
    "uvijek",
    "always",
    "adv"
   ],
   [
    "jede",
    "eats",
    "v"
   ],
   [
    "porodicom",
    "with (the) family",
    "n"
   ],
   [
    "spavam",
    "I sleep",
    "v"
   ],
   [
    "noću",
    "at night",
    "adv"
   ],
   [
    "danju",
    "in the daytime",
    "adv"
   ],
   [
    "poruke",
    "messages",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits and how often",
   "summary": "Frequency words go before the verb: Tom rijetko jede sa svojom porodicom. (Tom rarely eats with his family.)",
   "body": [
    "**Rijetko** (rarely), **često** (often) and **obično** (usually) normally stand just before the verb or the part they describe: **Tom rijetko jede sa svojom porodicom.** (Tom rarely eats with his family.)",
    "**Obično** can also follow the verb su: **Duže lozinke su obično jače nego kratke.** (Longer passwords are usually stronger than shorter ones.)",
    "**Često** appears in general statements about how things are done: **Muzika se često snima korištenjem posebnih kompjutera za obradu i miješanje zvukova.** (Music is often recorded using sophisticated computers.)",
    "**Nikada** (never) keeps the verb's own **ne**, so Bosnian says never not: **Nikada ne spavam.** (I never sleep.) The same pattern is in **Ljudi sada pišu poruke na kompjuterima i nikada ne moraju nabaviti šiljalo za olovke.**",
    "**Uvijek** (always) can stand alone as an answer: **Uvijek.** (Always.)"
   ],
   "ex": [
    [
     "Tom rijetko jede sa svojom porodicom.",
     "Tom rarely eats with his family."
    ],
    [
     "Nikada ne spavam.",
     "I never sleep."
    ],
    [
     "Duže lozinke su obično jače nego kratke.",
     "Longer passwords are usually stronger than shorter ones."
    ],
    [
     "Muzika se često snima korištenjem posebnih kompjutera za obradu i miješanje zvukova.",
     "Music is often recorded using sophisticated computers to process and mix sounds together."
    ],
    [
     "Ljudi sada pišu poruke na kompjuterima i nikada ne moraju nabaviti šiljalo za olovke.",
     "People now write messages on computer screens, never having to come close to a sharpener."
    ]
   ],
   "drills": [
    [
     "Say in Bosnian: Tom rarely eats with his family.",
     [
      "Tom rijetko jede sa svojom porodicom."
     ]
    ],
    [
     "Say in Bosnian: I never sleep.",
     [
      "Nikada ne spavam."
     ]
    ],
    [
     "Say in Bosnian: Longer passwords are usually stronger than shorter ones.",
     [
      "Duže lozinke su obično jače nego kratke."
     ]
    ],
    [
     "Answer in one Bosnian word: Always.",
     [
      "Uvijek."
     ]
    ],
    [
     "Translate into Bosnian: The hangi is often used to cook a traditional roast style dinner.",
     [
      "Hangi se često koristi za pripremu tradicionalne večere koja uključuje pečenje."
     ]
    ]
   ],
   "mistake": [
    "Nikada spavam.",
    "Nikada ne spavam.",
    "With nikada (never) the verb keeps its own ne."
   ]
  },
  "dialogue": {
   "title": "Noću i danju",
   "lines": [
    [
     "A",
     "Ja nikada ne spavam!",
     "I never sleep!"
    ],
    [
     "B",
     "Stvarno? Ja uvijek spavam dobro.",
     "Really? I always sleep well."
    ],
    [
     "A",
     "Tom rijetko jede sa svojom porodicom.",
     "Tom rarely eats with his family."
    ],
    [
     "B",
     "On često radi u bolnici.",
     "He often works in the hospital."
    ],
    [
     "A",
     "Da, on obično radi noću.",
     "Yes, he usually works at night."
    ],
    [
     "B",
     "Ja ponekad radim noću.",
     "I sometimes work at night."
    ]
   ],
   "qs": [
    {
     "q": "How often does Tom eat with his family?",
     "a": [
      "rarely",
      "not often"
     ]
    },
    {
     "q": "When does Tom usually work?",
     "a": [
      "at night",
      "nights"
     ]
    }
   ]
  },
  "text": {
   "title": "Tomov dan",
   "kind": "Story",
   "paras": [
    [
     "Tom radi u bolnici. On obično radi noću, pa rijetko jede sa svojom porodicom.",
     "Tom works in a hospital. He usually works at night, so he rarely eats with his family."
    ],
    [
     "Ljudi sada pišu poruke na kompjuterima. Tom često zove svoju porodicu.",
     "People now write messages on computers. Tom often calls his family."
    ],
    [
     "Danju Tom spava. On nikada ne spava dugo, ali uvijek je srećan.",
     "In the daytime Tom sleeps. He never sleeps long, but he is always happy."
    ]
   ],
   "qs": [
    {
     "q": "Where does Tom work?",
     "a": [
      "in a hospital",
      "a hospital"
     ]
    },
    {
     "q": "Why does Tom rarely eat with his family?",
     "a": [
      "he usually works at night",
      "because he works at night"
     ]
    },
    {
     "q": "When does Tom sleep?",
     "a": [
      "in the daytime",
      "during the day"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Prvo je potrebno: describing procedures",
  "goal": "Describe the steps of a procedure with potrebno je, se moraju and instruction verbs.",
  "can": [
   "I can say what must be done first with Prvo je potrebno",
   "I can describe rules impersonally with se moraju",
   "I can follow and give written instructions for travel documents"
  ],
  "words": [
   [
    "potrebno",
    "necessary",
    "adj"
   ],
   [
    "potrebna",
    "necessary (feminine)",
    "adj"
   ],
   [
    "prvo",
    "first",
    "adv"
   ],
   [
    "isključiti",
    "to switch off",
    "v"
   ],
   [
    "prekidač",
    "switch",
    "n"
   ],
   [
    "ispuniti",
    "to fill out",
    "v"
   ],
   [
    "formular",
    "form",
    "n"
   ],
   [
    "unaprijed",
    "in advance",
    "adv"
   ],
   [
    "dozvolu",
    "permit (as object)",
    "n"
   ],
   [
    "pasoš",
    "passport",
    "n"
   ],
   [
    "važeći",
    "valid",
    "adj"
   ],
   [
    "primjerak",
    "copy",
    "n"
   ],
   [
    "prtljagu",
    "luggage",
    "n"
   ],
   [
    "vizu",
    "visa (as object)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing processes and procedures",
   "summary": "Prvo je potrebno with an infinitive names the first step: Prvo je potrebno isključiti prekidač. (First, the switch needs to be turned off.)",
   "body": [
    "The first step of a procedure is often given with **prvo** (first) and **potrebno je** (it is necessary) plus an infinitive: **Prvo je potrebno isključiti prekidač za rasvjetno tijelo ili iskopčati kabl.**",
    "**Potrebno** with an infinitive stays neuter: **Za to može biti potrebno ispuniti formular u lokalnoj policiji ili posjetiti ured za imigraciju.** When the thing needed is a noun, the adjective agrees with it: **potrebna vam je povratna ili jednosmjerna karta**, where potrebna matches karta.",
    "Rules that apply to everyone are often impersonal, with **se** and a modal: **Dozvole se moraju unaprijed rezervirati.** (Permits must be reserved in advance.) The same se pattern describes how something is done: **Hangi obrok se kuha u vrućoj jami u zemlji.** (A Hangi Meal is cooked in a hot pit in the ground.)",
    "Written instructions also address the reader directly with **morate**, **mora** or a command such as **Držite** (keep): **Vaš pasoš mora biti važeći najmanje šest mjeseci od datuma putovanja.** and **Držite još jedan primjerak u svom prtljagu i na mreži.**"
   ],
   "ex": [
    [
     "Prvo je potrebno isključiti prekidač za rasvjetno tijelo ili iskopčati kabl.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Dozvole se moraju unaprijed rezervirati. Za noćenje u Sireni morate imati dozvolu.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Hangi obrok se kuha u vrućoj jami u zemlji.",
     "A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "Za to može biti potrebno ispuniti formular u lokalnoj policiji ili posjetiti ured za imigraciju.",
     "This might require filling out a form with the local police or a visit to the immigration offices."
    ],
    [
     "Vaš pasoš mora biti važeći najmanje šest mjeseci od datuma putovanja. Za potvrdu dužine boravka potrebna vam je povratna ili jednosmjerna karta.",
     "Your passport must be valid for at least 6 months beyond your travel dates. A round or onward trip ticket is needed to prove the length of your stay."
    ]
   ],
   "drills": [
    [
     "Translate into Bosnian: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "Prvo je potrebno isključiti prekidač za rasvjetno tijelo ili iskopčati kabl."
     ]
    ],
    [
     "Translate into Bosnian: Permits must be reserved in advance. You must have a permit to stay overnight at Sirena.",
     [
      "Dozvole se moraju unaprijed rezervirati. Za noćenje u Sireni morate imati dozvolu."
     ]
    ],
    [
     "Translate into Bosnian: A Hangi Meal is cooked in a hot pit in the ground.",
     [
      "Hangi obrok se kuha u vrućoj jami u zemlji."
     ]
    ],
    [
     "Translate into Bosnian: This might require filling out a form with the local police or a visit to the immigration offices.",
     [
      "Za to može biti potrebno ispuniti formular u lokalnoj policiji ili posjetiti ured za imigraciju."
     ]
    ],
    [
     "Translate into Bosnian: Your passport must be valid for at least 6 months beyond your travel dates. A round or onward trip ticket is needed to prove the length of your stay.",
     [
      "Vaš pasoš mora biti važeći najmanje šest mjeseci od datuma putovanja. Za potvrdu dužine boravka potrebna vam je povratna ili jednosmjerna karta."
     ]
    ]
   ],
   "mistake": [
    "Za potvrdu dužine boravka potrebno vam je povratna ili jednosmjerna karta.",
    "Za potvrdu dužine boravka potrebna vam je povratna ili jednosmjerna karta.",
    "When the thing needed is a noun, potreban agrees with it: karta is feminine, so potrebna."
   ]
  },
  "dialogue": {
   "title": "U uredu za imigraciju",
   "lines": [
    [
     "A",
     "Dobar dan. Trebam vizu.",
     "Good day. I need a visa."
    ],
    [
     "B",
     "Za to može biti potrebno ispuniti formular u lokalnoj policiji ili posjetiti ured za imigraciju.",
     "This might require filling out a form with the local police or a visit to the immigration offices."
    ],
    [
     "A",
     "Šta je potrebno prvo?",
     "What is needed first?"
    ],
    [
     "B",
     "Prvo je potrebno ispuniti formular.",
     "First it is necessary to fill out the form."
    ],
    [
     "A",
     "A pasoš?",
     "And the passport?"
    ],
    [
     "B",
     "Vaš pasoš mora biti važeći najmanje šest mjeseci od datuma putovanja.",
     "Your passport must be valid for at least six months beyond your travel dates."
    ],
    [
     "A",
     "Je li potrebna karta?",
     "Is a ticket needed?"
    ],
    [
     "B",
     "Da. Za potvrdu dužine boravka potrebna vam je povratna ili jednosmjerna karta.",
     "Yes. A round or onward trip ticket is needed to prove the length of your stay."
    ]
   ],
   "qs": [
    {
     "q": "What must A do first?",
     "a": [
      "fill out the form",
      "fill out a form"
     ]
    },
    {
     "q": "How long must the passport be valid?",
     "a": [
      "at least six months",
      "six months"
     ]
    }
   ]
  },
  "text": {
   "title": "Dokumenti za putovanje",
   "kind": "Article",
   "paras": [
    [
     "Studentske vize obično imaju drugačije zahtjeve i postupke prijave u odnosu na uobičajene turističke ili poslovne vize. Za to može biti potrebno ispuniti formular u lokalnoj policiji ili posjetiti ured za imigraciju.",
     "Student visas generally have different requirements and application procedures from normal tourist or business visas. This might require filling out a form with the local police or a visit to the immigration offices."
    ],
    [
     "Vaš pasoš mora biti važeći najmanje šest mjeseci od datuma putovanja. Za potvrdu dužine boravka potrebna vam je povratna ili jednosmjerna karta. Držite još jedan primjerak u svom prtljagu i na mreži (prilog sebi pošaljite e-poštom ili ga spremite u „oblak“).",
     "Your passport must be valid for at least 6 months beyond your travel dates. A round or onward trip ticket is needed to prove the length of your stay. Have another copy in your luggage and online (e-mail it to yourself as an attachment, or store it in the cloud)."
    ],
    [
     "U mnogim zemljama u kojima je takav zakon na snazi, lokalni hoteli će se baviti registracijom (postarajte se da pitate u hotelu). Pod uvjetom da niste diplomata, rad u inostranstvu obično podrazumijeva da morate prijaviti porez na prihod u zemlji u kojoj se nalazite.",
     "In many countries with such a law, local hotels will handle the registration (make sure to ask). Unless you are a diplomat, working overseas generally means that you will have to file income tax in the country you are based in."
    ]
   ],
   "qs": [
    {
     "q": "How long must a passport be valid?",
     "a": [
      "at least six months",
      "six months"
     ]
    },
    {
     "q": "Where should you keep another copy?",
     "a": [
      "in your luggage and online",
      "in the luggage and online"
     ]
    },
    {
     "q": "Who handles registration in many countries?",
     "a": [
      "local hotels",
      "the hotels"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write instructions for a friend who is preparing the documents for a trip abroad: what must be done first, what must be arranged in advance and what to keep.",
   "sub": "A good answer orders the steps with prvo, uses potrebno je or se moraju for requirements, and ends with a practical tip.",
   "use": [
    "prvo",
    "potrebno",
    "unaprijed"
   ],
   "model": [
    "Prvo je potrebno ispuniti formular u lokalnoj policiji ili posjetiti ured za imigraciju. Vaš pasoš mora biti važeći najmanje šest mjeseci od datuma putovanja. Dozvole se moraju unaprijed rezervirati. Držite još jedan primjerak u svom prtljagu i na mreži.",
    "The model orders the steps with prvo, states requirements with potrebno and se moraju, and ends with a practical tip."
   ]
  }
 }
]);
