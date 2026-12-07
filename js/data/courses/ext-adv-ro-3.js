import { advBlock } from './_adv.js';

// Romanian B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RO_3 = advBlock('ro', 39, [
 {
  "level": "A1",
  "title": "Familia mea: family and people",
  "goal": "Introduce your family, say how many brothers, sisters or children you have and give people’s ages.",
  "can": [
   "I can say who is in my family: Am trei surori și un frate.",
   "I can give an age with a avea: Bunica mea are optzeci de ani.",
   "I can say where my relatives live: Unchiul meu locuiește în centrul Londrei."
  ],
  "words": [
   [
    "familie",
    "family",
    "n"
   ],
   [
    "frate",
    "brother",
    "n"
   ],
   [
    "soră",
    "sister",
    "n"
   ],
   [
    "părinți",
    "parents",
    "n"
   ],
   [
    "bunică",
    "grandmother",
    "n"
   ],
   [
    "unchi",
    "uncle",
    "n"
   ],
   [
    "copii",
    "children",
    "n"
   ],
   [
    "soție",
    "wife",
    "n"
   ],
   [
    "câine",
    "dog",
    "n"
   ],
   [
    "pisică",
    "cat",
    "n"
   ],
   [
    "ani",
    "years",
    "n"
   ],
   [
    "căsătorit",
    "married (of a man)",
    "adj"
   ],
   [
    "a locui",
    "to live (in a place)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Family and age with a avea",
   "summary": "Romanian “has” an age: Bunica mea are optzeci de ani means My grandma is eighty years old.",
   "body": [
    "Use the verb **a avea** (to have) for your relatives: **am** (I have), **ai** (you have), **are** (he or she has), **avem** (we have). **Am trei surori și un frate.** means I have three sisters and a brother.",
    "Ages also use **a avea**, not **a fi**. **Prietena mea are șaptesprezece ani.** is literally “My friend has seventeen years”. To ask, say **Câți ani ai?** (How old are you?) or **Câți ani are?** (How old is he or she?).",
    "From twenty up, put **de** between the number and the noun: **optzeci de ani**, but **șaptesprezece ani** without **de**. Compare **Bunica mea are optzeci de ani.** and **Prietena mea are șaptesprezece ani.**",
    "“Two” and “one” agree with the noun: **doi băieți** (two boys) but **două surori** (two sisters), **un frate** but **o fată**. See **Avem trei copii: doi băieți și o fată.**"
   ],
   "ex": [
    [
     "Am trei surori și un frate.",
     "I have three sisters and a brother."
    ],
    [
     "Avem trei copii: doi băieți și o fată.",
     "We have three children: two boys and one girl."
    ],
    [
     "Bunica mea are optzeci de ani.",
     "My grandma is eighty years old."
    ],
    [
     "Prietena mea are șaptesprezece ani.",
     "My friend is seventeen."
    ],
    [
     "El este căsătorit și are doi copii.",
     "He is married with two children."
    ],
    [
     "Unchiul meu locuiește în centrul Londrei.",
     "My uncle lives in central London."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: I have three sisters and a brother.",
     [
      "Am trei surori și un frate.",
      "Eu am trei surori și un frate."
     ]
    ],
    [
     "Say in Romanian: My grandma is eighty years old.",
     [
      "Bunica mea are optzeci de ani."
     ]
    ],
    [
     "Say in Romanian: I am eighteen years old.",
     [
      "Am optsprezece ani.",
      "Eu am optsprezece ani."
     ]
    ],
    [
     "Say in Romanian: There are three children in my family.",
     [
      "Sunt trei copii în familia mea.",
      "În familia mea sunt trei copii."
     ]
    ],
    [
     "Complete with a form of a avea: El este căsătorit și … doi copii. (He is married and has two children.)",
     [
      "are"
     ]
    ],
    [
     "Say in Romanian: My father is fifty years old.",
     [
      "Tatăl meu are cincizeci de ani."
     ]
    ]
   ],
   "mistake": [
    "Bunica mea este optzeci ani.",
    "Bunica mea are optzeci de ani.",
    "Age takes a avea (to have), and numbers from twenty up need de before the noun."
   ]
  },
  "dialogue": {
   "title": "O poză cu familia",
   "lines": [
    [
     "A",
     "Cine este ea?",
     "Who is she?"
    ],
    [
     "B",
     "Este sora mea. Sora mea este ingineră.",
     "She is my sister. My sister is an engineer."
    ],
    [
     "A",
     "Câți ani are?",
     "How old is she?"
    ],
    [
     "B",
     "Are treizeci de ani. Este căsătorită și are doi copii.",
     "She is thirty. She is married and has two children."
    ],
    [
     "A",
     "Care dintre ei e fratele tău?",
     "Which of them is your brother?"
    ],
    [
     "B",
     "Acesta este fratele meu. El are șaptesprezece ani.",
     "This is my brother. He is seventeen."
    ],
    [
     "A",
     "Unde locuiește familia ta?",
     "Where does your family live?"
    ],
    [
     "B",
     "Familia mea locuiește în oraș.",
     "My family lives in the city."
    ]
   ],
   "qs": [
    {
     "q": "What is the sister’s job?",
     "a": [
      "engineer",
      "she is an engineer"
     ]
    },
    {
     "q": "How old is the brother?",
     "a": [
      "seventeen",
      "17"
     ]
    }
   ]
  },
  "text": {
   "title": "Familia Anei",
   "kind": "Story",
   "paras": [
    [
     "Numele meu este Ana. Am optsprezece ani și locuiesc în București. Familia mea este mare: mama, tata, două surori și un frate.",
     "My name is Ana. I am eighteen and I live in Bucharest. My family is big: Mum, Dad, two sisters and a brother."
    ],
    [
     "Tata are cincizeci de ani și lucrează pentru o bancă. Mama este profesoară. Fratele meu are doar treisprezece ani, dar joacă șah foarte bine.",
     "Dad is fifty and works for a bank. Mum is a teacher. My brother is only thirteen, but he plays chess very well."
    ],
    [
     "Bunica mea are optzeci de ani. Ea locuiește aproape de noi și luăm cina împreună în fiecare duminică. Avem și o pisică mare: pisica doarme mereu pe patul meu.",
     "My grandma is eighty. She lives near us and we have dinner together every Sunday. We also have a big cat: the cat always sleeps on my bed."
    ]
   ],
   "qs": [
    {
     "q": "How many brothers and sisters does Ana have?",
     "a": [
      "three",
      "two sisters and a brother",
      "3"
     ]
    },
    {
     "q": "When does the family have dinner with the grandmother?",
     "a": [
      "every Sunday",
      "on Sundays",
      "Sunday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your family: who is in it, how old people are, where they live and what one of them does.",
   "sub": "A good answer uses a avea for relatives and for ages, and says where people live.",
   "use": [
    "copii",
    "părinți",
    "câine"
   ],
   "model": [
    "Numele meu este Mihai și am treizeci și cinci de ani. Sunt căsătorit și am doi copii, un băiat și o fată. Locuim într-un apartament mic, în centrul orașului. Soția mea este profesoară, iar eu lucrez pentru o bancă. Părinții mei locuiesc în alt oraș, dar vin la noi în fiecare duminică și luăm cina împreună. Avem și un câine: copiii îl iubesc foarte mult!",
    "Six linked sentences: age with am … de ani, relatives with am, and dar and iar to join ideas."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Vrei să mergi cu mine? Invitations",
  "goal": "Invite someone, accept or refuse an invitation, and agree on a time and place.",
  "can": [
   "I can invite: Vrei să mergi cu mine? and Pot să te invit la cină?",
   "I can accept with Mi-ar plăcea să … and refuse with din păcate.",
   "I can arrange to meet: Unde să ne întâlnim? Ne întâlnim în fața magazinului."
  ],
  "words": [
   [
    "petrecere",
    "party",
    "n"
   ],
   [
    "a invita",
    "to invite",
    "v"
   ],
   [
    "invitație",
    "invitation",
    "n"
   ],
   [
    "liber",
    "free, not busy",
    "adj"
   ],
   [
    "cină",
    "dinner",
    "n"
   ],
   [
    "prânz",
    "lunch, noon",
    "n"
   ],
   [
    "cadou",
    "present, gift",
    "n"
   ],
   [
    "tort",
    "cake",
    "n"
   ],
   [
    "seara",
    "in the evening",
    "adv"
   ],
   [
    "împreună",
    "together",
    "adv"
   ],
   [
    "hai să",
    "let’s",
    "phrase"
   ],
   [
    "din păcate",
    "unfortunately",
    "phrase"
   ],
   [
    "cu plăcere",
    "gladly, with pleasure",
    "phrase"
   ],
   [
    "ne întâlnim",
    "we meet, we are meeting",
    "v"
   ]
  ],
  "grammar": {
   "title": "Inviting, suggesting and arranging",
   "summary": "After an invitation the second verb follows să and agrees with its own person: Vrei să mergi cu mine? means Do you want to go with me?",
   "body": [
    "An invitation is **vrei** + **să** + verb: **Vrei să mergi cu mine?** In the answer the person after **să** changes: **Mi-ar plăcea să merg cu tine.** (I’d love to go with you). **Să mergi** is “you”, **să merg** is “I”.",
    "**Hai să** + the “we” form makes a suggestion: **Hai să ieșim și să ne distrăm cu prietenii noștri.** To several people, say **haideți să**: **Haideți să începem!**",
    "A question word + **să** asks what to do: **Unde să ne întâlnim?** (Where should we meet?). The plan itself can stay in the present: **Ne întâlnim în fața magazinului.**",
    "To refuse, start with **din păcate** and give a reason: “Din păcate, …” and then **Voi fi ocupat mâine.** (I will be busy tomorrow). A woman says **ocupată** and **liberă**: **Ești liberă mâine?**"
   ],
   "ex": [
    [
     "Vrei să mergi cu mine?",
     "Do you want to go with me?"
    ],
    [
     "Mi-ar plăcea să merg cu tine.",
     "I’d love to go with you."
    ],
    [
     "Pot să te invit la cină?",
     "Can I take you to dinner?"
    ],
    [
     "Hai să ieșim și să ne distrăm cu prietenii noștri.",
     "Let’s go out and have a good time with our friends."
    ],
    [
     "Unde să ne întâlnim?",
     "Where should we meet?"
    ],
    [
     "Ne întâlnim în fața magazinului.",
     "We’ll meet in front of the shop."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: Do you want to go with me? (to a friend)",
     [
      "Vrei să mergi cu mine?"
     ]
    ],
    [
     "Say in Romanian: I’d love to go with you. (to a friend)",
     [
      "Mi-ar plăcea să merg cu tine."
     ]
    ],
    [
     "Say in Romanian: Where should we meet?",
     [
      "Unde să ne întâlnim?"
     ]
    ],
    [
     "Say in Romanian: Are you free tomorrow? (to a man you know)",
     [
      "Ești liber mâine?"
     ]
    ],
    [
     "Say in Romanian: Can I take you to dinner? (to a friend, with a invita)",
     [
      "Pot să te invit la cină?"
     ]
    ],
    [
     "Say in Romanian: I will be busy tomorrow. (a man speaking)",
     [
      "Voi fi ocupat mâine.",
      "O să fiu ocupat mâine."
     ]
    ]
   ],
   "mistake": [
    "Mi-ar plăcea merg cu tine.",
    "Mi-ar plăcea să merg cu tine.",
    "The second verb needs să: să merg, să mergi, să mergem."
   ]
  },
  "dialogue": {
   "title": "Petrecerea Elenei",
   "lines": [
    [
     "A",
     "Ești liberă mâine?",
     "Are you free tomorrow?"
    ],
    [
     "B",
     "Ziua voi fi ocupată, dar seara sunt liberă. De ce întrebi?",
     "During the day I’ll be busy, but in the evening I’m free. Why do you ask?"
    ],
    [
     "A",
     "Elena face o petrecere. Vrei să mergi cu mine?",
     "Elena is having a party. Do you want to go with me?"
    ],
    [
     "B",
     "Mi-ar plăcea să merg cu tine. La ce oră începe?",
     "I’d love to go with you. What time does it start?"
    ],
    [
     "A",
     "La ora șapte seara. Hai să cumpărăm un cadou împreună!",
     "At seven in the evening. Let’s buy a present together!"
    ],
    [
     "B",
     "Ce idee bună! Unde să ne întâlnim?",
     "What a good idea! Where should we meet?"
    ],
    [
     "A",
     "Ne întâlnim în fața magazinului.",
     "We’ll meet in front of the shop."
    ],
    [
     "B",
     "De acord. Pe curând!",
     "Agreed. See you soon!"
    ]
   ],
   "qs": [
    {
     "q": "When is the second speaker busy?",
     "a": [
      "during the day",
      "in the daytime",
      "during the day tomorrow"
     ]
    },
    {
     "q": "What will they buy together?",
     "a": [
      "a present",
      "a gift",
      "a present for Elena"
     ]
    }
   ]
  },
  "text": {
   "title": "O invitație",
   "kind": "Letter",
   "paras": [
    [
     "Draga mea Ana, sâmbătă este ziua mea de naștere și fac o petrecere acasă. Vreau să te invit și pe tine.",
     "My dear Ana, Saturday is my birthday and I’m having a party at home. I want to invite you too."
    ],
    [
     "Începem la ora șapte seara. Mama mea pregătește un tort, iar prietenii mei aduc muzică bună. Nu trebuie să cumperi un cadou: vreau doar să fim împreună.",
     "We start at seven in the evening. My mum is making a cake, and my friends are bringing good music. You don’t have to buy a present: I just want us to be together."
    ],
    [
     "Poți să vii cu fratele tău, dacă este liber. Sună-mă până vineri și spune-mi dacă vii. Te aștept cu drag! Elena",
     "You can come with your brother if he is free. Call me by Friday and tell me if you’re coming. Looking forward to seeing you! Elena"
    ]
   ],
   "qs": [
    {
     "q": "What does Elena say about presents?",
     "a": [
      "Ana doesn’t have to buy one",
      "no present is needed",
      "you don’t have to buy one"
     ]
    },
    {
     "q": "By what day should Ana call?",
     "a": [
      "Friday",
      "by Friday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Answer Elena’s invitation in 6–8 sentences: thank her, accept, explain that you will be late and why, offer to bring something and suggest another meeting.",
   "sub": "A good answer greets her, uses vin cu plăcere or mi-ar plăcea să, gives a reason and ends with a suggestion using hai să.",
   "use": [
    "invitație",
    "din păcate",
    "împreună"
   ],
   "model": [
    "Draga mea Elena, îți mulțumesc mult pentru invitație! Vin cu plăcere la petrecerea ta, dar nu pot ajunge la ora șapte. Sâmbătă lucrez până la șapte și jumătate, așa că voi fi la tine pe la opt. Din păcate, fratele meu nu poate veni, pentru că pleacă vineri la bunica noastră. Știu că nu vrei un cadou, dar mi-ar plăcea să aduc ceva de băut și niște fructe. Duminică suntem amândouă libere, așa că hai să luăm prânzul împreună, doar noi două. Abia aștept să te văd! Ana",
    "A connected reply: thanks, acceptance, two reasons (așa că, pentru că), an offer with mi-ar plăcea să and a suggestion with hai să."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal or informal? Te rog and vă rog",
  "goal": "Choose the informal or the formal form when you greet, ask and thank in everyday situations.",
  "can": [
   "I can greet a friend with Salut, ce faci? and an older neighbour with Bună seara, ce mai faceți?",
   "I can ask a friend with te rog and a stranger with vă rog.",
   "I can switch register when I turn from a stranger to a friend."
  ],
  "words": [
   [
    "scuză-mă",
    "excuse me (to a friend)",
    "phrase"
   ],
   [
    "scuzați-mă",
    "excuse me (formal)",
    "phrase"
   ],
   [
    "ce faci",
    "how are you, what are you doing (to a friend)",
    "phrase"
   ],
   [
    "ce mai faceți",
    "how are you (formal or to several people)",
    "phrase"
   ],
   [
    "te cheamă",
    "you are called (to a friend)",
    "phrase"
   ],
   [
    "doamnă",
    "madam, lady",
    "n"
   ],
   [
    "formular",
    "form to fill in",
    "n"
   ],
   [
    "a completa",
    "to fill in",
    "v"
   ],
   [
    "așteptați",
    "wait (formal or to several people)",
    "v"
   ],
   [
    "hol",
    "hallway",
    "n"
   ],
   [
    "pix",
    "pen",
    "n"
   ],
   [
    "a însoți",
    "to accompany",
    "v"
   ],
   [
    "notițe",
    "notes",
    "n"
   ],
   [
    "curs",
    "class, course",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register in everyday requests: te and vă",
   "summary": "One person can be “you” in two ways: Te rog să mă însoțești (to a friend) and Vă rog să mă însoțiți (to a stranger) both mean Please accompany me.",
   "body": [
    "With friends, family and children use the **tu** forms: **Salut, ce faci?**, **Spune-mi cum te cheamă, te rog.** The little word is **te** and the verb has the singular ending.",
    "With strangers, officials and older people use the polite forms, even to one person: **Bună seara, ce mai faceți?**, **Scuzați-mă, care este numele dumneavoastră?** The little word is **vă** and the verb ends in **-ți**. To get a friend’s attention say **scuză-mă**, not **scuzați-mă**.",
    "Everything in the sentence must match. **Te rog să mă însoțești.** has **te** and **însoțești**; **Vă rog să mă însoțiți.** has **vă** and **însoțiți**. Do not mix the two sets.",
    "Commands follow the same choice: **Vino, te rog, și ajută-mă.** to a friend, but **Așteptați cinci minute, vă rog.** to a customer."
   ],
   "ex": [
    [
     "Salut, ce faci?",
     "Hi, how are you? (to a friend)"
    ],
    [
     "Bună seara, ce mai faceți?",
     "Good evening, how are you? (formal)"
    ],
    [
     "Te rog să mă însoțești.",
     "Please accompany me. (to a friend)"
    ],
    [
     "Vă rog să mă însoțiți.",
     "Please accompany me. (formal)"
    ],
    [
     "Poți să-mi dai sarea, te rog?",
     "Could you pass me the salt, please? (to a friend)"
    ],
    [
     "Scuzați-mă, care este numele dumneavoastră?",
     "Excuse me, what is your name? (formal)"
    ]
   ],
   "drills": [
    [
     "Say to a friend: Please accompany me.",
     [
      "Te rog să mă însoțești."
     ]
    ],
    [
     "Say to a visitor you do not know: Please accompany me.",
     [
      "Vă rog să mă însoțiți."
     ]
    ],
    [
     "Greet an older neighbour and ask how she is: Good evening, how are you?",
     [
      "Bună seara, ce mai faceți?"
     ]
    ],
    [
     "Ask a stranger in an office: Excuse me, what is your name?",
     [
      "Scuzați-mă, care este numele dumneavoastră?",
      "Scuzați-mă, care e numele dumneavoastră?"
     ]
    ],
    [
     "Tell a customer politely: Wait five minutes, please.",
     [
      "Așteptați cinci minute, vă rog."
     ]
    ],
    [
     "Say to a friend: Please come and help me. (start with the verb come)",
     [
      "Vino, te rog, și ajută-mă."
     ]
    ]
   ],
   "mistake": [
    "Vă rog să mă însoțești.",
    "Vă rog să mă însoțiți.",
    "Vă is formal, so the verb must be formal too: însoțiți, not însoțești."
   ]
  },
  "dialogue": {
   "title": "La birou",
   "lines": [
    [
     "A",
     "Bună ziua! Vă pot ajuta?",
     "Hello! Can I help you?"
    ],
    [
     "B",
     "Aș dori să vorbesc cu doamna Müller.",
     "I would like to speak with Mrs Müller."
    ],
    [
     "A",
     "Scuzați-mă, care este numele dumneavoastră?",
     "Excuse me, what is your name?"
    ],
    [
     "B",
     "Numele meu este Andrei Popescu.",
     "My name is Andrei Popescu."
    ],
    [
     "A",
     "Vă rog să completați acest formular și să așteptați pe hol.",
     "Please fill in this form and wait in the hallway."
    ],
    [
     "C",
     "Salut, Andrei! Ce faci aici?",
     "Hi, Andrei! What are you doing here?"
    ],
    [
     "B",
     "Salut, Maria! O aștept pe doamna Müller. Ai un pix, te rog?",
     "Hi, Maria! I’m waiting for Mrs Müller. Do you have a pen, please?"
    ],
    [
     "C",
     "Sigur, ia pixul meu. Ne vedem la prânz?",
     "Sure, take my pen. See you at lunch?"
    ]
   ],
   "qs": [
    {
     "q": "Who does Andrei speak to informally?",
     "a": [
      "Maria",
      "his friend Maria"
     ]
    },
    {
     "q": "What must Andrei fill in?",
     "a": [
      "a form",
      "the form"
     ]
    }
   ]
  },
  "text": {
   "title": "Două mesaje",
   "kind": "Letter",
   "paras": [
    [
     "Elena este bolnavă și nu poate veni mâine la curs. Scrie două mesaje: unul pentru colega ei și unul pentru profesor.",
     "Elena is ill and cannot come to class tomorrow. She writes two messages: one for her classmate and one for the teacher."
    ],
    [
     "„Salut, Ana! Sunt bolnavă și nu pot veni mâine. Poți să-mi trimiți notițele tale, te rog? Mulțumesc mult, pa!”",
     "“Hi, Ana! I’m ill and can’t come tomorrow. Can you send me your notes, please? Thanks a lot, bye!”"
    ],
    [
     "„Bună ziua, domnule profesor! Sunt bolnavă și nu pot veni mâine la curs. Puteți să-mi spuneți ce trebuie să citesc, vă rog? Vă mulțumesc și vă doresc o zi bună.”",
     "“Good day, sir! I am ill and cannot come to class tomorrow. Could you tell me what I have to read, please? Thank you, and I wish you a good day.”"
    ]
   ],
   "qs": [
    {
     "q": "What does Elena ask her classmate for?",
     "a": [
      "her notes",
      "notes",
      "the notes"
     ]
    },
    {
     "q": "Name one word or phrase that shows the second message is formal.",
     "a": [
      "puteți",
      "vă rog",
      "domnule profesor",
      "vă mulțumesc",
      "vă doresc",
      "să-mi spuneți"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are cooking at home with a close friend and cannot lift a heavy pot. Ask your friend to come and help you.",
    "criteria": [
     "Uses te rog, not vă rog",
     "Uses the singular commands vino and ajută-mă"
    ],
    "model": [
     "Vino, te rog, și ajută-mă.",
     "Please come and help me."
    ],
    "evidence": [
     "Poți să-mi dai sarea, te rog?",
     "Could you pass me the salt, please?"
    ]
   },
   {
    "prompt": "You work at a reception desk. A man of about seventy whom you have never met arrives too early. Ask him to wait in the hallway.",
    "criteria": [
     "Uses vă rog să",
     "Uses the formal verb așteptați",
     "Does not use te or tu"
    ],
    "model": [
     "Vă rog să așteptați pe hol.",
     "Please wait in the hallway."
    ],
    "evidence": [
     "Vă rog să mă însoțiți.",
     "Please accompany me."
    ]
   },
   {
    "prompt": "In the evening you meet your elderly neighbour and her ten-year-old grandson on the stairs. Greet her first and ask how she is, then greet the boy and ask how he is.",
    "criteria": [
     "Greets the neighbour with Bună seara and ce mai faceți",
     "Greets the boy with Salut and ce faci",
     "Changes the verb ending between the two people"
    ],
    "model": [
     "Bună seara, ce mai faceți? Salut, ce faci?",
     "Good evening, how are you? Hi, how are you?"
    ],
    "evidence": [
     "Bună seara, ce mai faceți?",
     "Good evening, how are you?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Mai întâi, apoi, în cele din urmă: telling a story",
  "goal": "Tell what happened in a clear order, linking events with time words and clauses.",
  "can": [
   "I can order events with mai întâi, apoi, după aceea and în cele din urmă.",
   "I can use după ce + verb and înainte de a + infinitive or înainte să + subjunctive.",
   "I can interrupt a scene with dintr-odată: Dintr-odată s-a sculat și a părăsit sala."
  ],
  "words": [
   [
    "mai întâi",
    "first, first of all",
    "phrase"
   ],
   [
    "apoi",
    "then",
    "adv"
   ],
   [
    "după aceea",
    "after that",
    "phrase"
   ],
   [
    "după ce",
    "after (+ verb)",
    "conj"
   ],
   [
    "înainte de",
    "before",
    "prep"
   ],
   [
    "la început",
    "at first",
    "phrase"
   ],
   [
    "dintr-odată",
    "suddenly",
    "adv"
   ],
   [
    "brusc",
    "suddenly, abruptly",
    "adv"
   ],
   [
    "în cele din urmă",
    "in the end, finally",
    "phrase"
   ],
   [
    "imediat ce",
    "as soon as",
    "conj"
   ],
   [
    "a se trezi",
    "to wake up",
    "v"
   ],
   [
    "a întârzia",
    "to be late",
    "v"
   ],
   [
    "a uita",
    "to forget",
    "v"
   ],
   [
    "rucsac",
    "backpack",
    "n"
   ],
   [
    "a părăsi",
    "to leave (a place)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ordering past events",
   "summary": "După ce joins two finished events: Maimuța a băut apă după ce a mâncat o banană means The monkey drank water after eating a banana.",
   "body": [
    "Put the events in order with **mai întâi** (first), **apoi** (then), **după aceea** (after that) and **în cele din urmă** (in the end). **Sâmbătă am fost la film, apoi la restaurant.** needs only one verb for both steps.",
    "**După** stands before a noun, but before a verb you need **după ce**: **Maimuța a băut apă după ce a mâncat o banană.** For “as soon as” use **imediat ce**: **Imediat ce mă scol, pregătesc cafeaua.**",
    "“Before doing” has two patterns. **Înainte de a** takes the infinitive: **Am fost contabil înainte de a deveni profesor.** **Înainte să** takes the subjunctive: **Eu am făcut duș înainte să iau micul dejun.**",
    "Use the imperfect for the background and the perfect compus for the event that breaks in, often with **dintr-odată** or **brusc**: **Dintr-odată s-a sculat și a părăsit sala.**"
   ],
   "ex": [
    [
     "Sâmbătă am fost la film, apoi la restaurant.",
     "On Saturday we went to the movies, then to the restaurant."
    ],
    [
     "Maimuța a băut apă după ce a mâncat o banană.",
     "The monkey drank water after eating a banana."
    ],
    [
     "Eu am făcut duș înainte să iau micul dejun.",
     "I showered before breakfast."
    ],
    [
     "Am fost contabil înainte de a deveni profesor.",
     "I was an accountant before I became a teacher."
    ],
    [
     "Dintr-odată s-a sculat și a părăsit sala.",
     "Suddenly he stood up and left the hall."
    ],
    [
     "După aceea, am plecat, dar apoi mi-am dat seama că mi-am uitat rucsacul la ei acasă.",
     "After that, I left, but then I realized that I forgot my backpack at their house."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: On Saturday we went to the movies, then to the restaurant.",
     [
      "Sâmbătă am fost la film, apoi la restaurant."
     ]
    ],
    [
     "Say in Romanian: I was an accountant before I became a teacher. (use the infinitive)",
     [
      "Am fost contabil înainte de a deveni profesor.",
      "Eu am fost contabil înainte de a deveni profesor."
     ]
    ],
    [
     "Say in Romanian: Suddenly he stood up and left the hall. (use dintr-odată and a se scula)",
     [
      "Dintr-odată s-a sculat și a părăsit sala."
     ]
    ],
    [
     "Complete: Maimuța a băut apă … a mâncat o banană. (after eating)",
     [
      "după ce"
     ]
    ],
    [
     "Say in Romanian: Knock before coming in. (to a friend, with the infinitive)",
     [
      "Bate înainte de a intra."
     ]
    ],
    [
     "Say in Romanian: I got up too late and was late for school.",
     [
      "M-am trezit prea târziu și am întârziat la școală."
     ]
    ]
   ],
   "mistake": [
    "După am mâncat, am plecat.",
    "După ce am mâncat, am plecat.",
    "Before a verb “after” is după ce; după alone goes before a noun."
   ]
  },
  "dialogue": {
   "title": "De ce ai întârziat?",
   "lines": [
    [
     "A",
     "De ce ai întârziat? Te așteptăm de o oră!",
     "Why are you late? We’ve been waiting for you for an hour!"
    ],
    [
     "B",
     "Îmi pare rău! M-am trezit prea târziu.",
     "I’m sorry! I got up too late."
    ],
    [
     "A",
     "Doar atât?",
     "Is that all?"
    ],
    [
     "B",
     "Nu. Mai întâi am pierdut trenul, apoi am luat autobuzul, dar autobuzul s-a oprit brusc în mijlocul străzii.",
     "No. First I missed the train, then I took the bus, but the bus stopped suddenly in the middle of the street."
    ],
    [
     "A",
     "Și ce ai făcut după aceea?",
     "And what did you do after that?"
    ],
    [
     "B",
     "Am mers pe jos, dar dintr-odată a început să plouă.",
     "I walked, but suddenly it started to rain."
    ],
    [
     "A",
     "Și cum ai ajuns aici?",
     "And how did you get here?"
    ],
    [
     "B",
     "În cele din urmă, m-a adus un prieten cu mașina.",
     "In the end, a friend brought me by car."
    ]
   ],
   "qs": [
    {
     "q": "Where did the bus stop?",
     "a": [
      "in the middle of the street",
      "in the middle of the road"
     ]
    },
    {
     "q": "How did the late person finally arrive?",
     "a": [
      "by car",
      "a friend drove him",
      "a friend brought him by car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about a trip or a day on which something went wrong. Tell the events in order and say how it ended.",
   "sub": "A good answer orders the events with at least four time words, uses după ce or înainte să, and keeps the imperfect for the background.",
   "use": [
    "mai întâi",
    "dintr-odată",
    "în cele din urmă"
   ],
   "model": [
    "Sâmbăta trecută am plecat la munte cu doi prieteni. La început totul a fost bine: era cald, iar trenul era aproape gol. După ce am ajuns, am băut mai întâi o cafea, apoi am pornit spre pădure. Dintr-odată, vremea s-a schimbat și a început să plouă. Am vrut să-mi pun geaca, dar mi-am dat seama că mi-am uitat rucsacul în tren! Ne-am întors imediat la gară și am vorbit cu un angajat. Am așteptat aproape două ore înainte să vină un răspuns. În cele din urmă, cineva mi-a adus rucsacul. Eram obosit, dar foarte fericit.",
    "A full short story: background in the imperfect, events in the perfect compus, and a time word at each turning point."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dacă aș fi știut: regrets and missed chances",
  "goal": "Say what you would have done, should have done or could have done, and express regret.",
  "can": [
   "I can talk about an unreal past: Aș fi mers la film dacă aș fi avut timp.",
   "I can say what was the right thing to do: Ar fi trebuit să citesc instrucțiunile.",
   "I can reproach someone gently: Ai fi putut să mă avertizezi."
  ],
  "words": [
   [
    "ar fi trebuit",
    "should have (impersonal)",
    "phrase"
   ],
   [
    "ai fi putut",
    "you could have",
    "phrase"
   ],
   [
    "a regreta",
    "to regret",
    "v"
   ],
   [
    "a avertiza",
    "to warn",
    "v"
   ],
   [
    "instrucțiuni",
    "instructions",
    "n"
   ],
   [
    "a ghici",
    "to guess",
    "v"
   ],
   [
    "criză",
    "crisis",
    "n"
   ],
   [
    "rezultat",
    "result",
    "n"
   ],
   [
    "diferit",
    "different",
    "adj"
   ],
   [
    "a renunța",
    "to give up",
    "v"
   ],
   [
    "încurajarea",
    "the encouragement",
    "n"
   ],
   [
    "în locul tău",
    "in your place, if I were you",
    "phrase"
   ],
   [
    "mai devreme",
    "earlier, sooner",
    "phrase"
   ],
   [
    "data viitoare",
    "next time",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The past conditional: aș fi făcut",
   "summary": "The past conditional is aș, ai, ar, am, ați, ar + fi + participle: Aș fi plecat means I would have left.",
   "body": [
    "Take the conditional auxiliary, add the unchanging **fi** and the participle: **aș fi plecat** (I would have left), **ai fi putut** (you could have), **ar fi întârziat** (he would have been late). The participle does not agree with the subject here.",
    "For an unreal past condition Romanian uses the same form in both halves: **Aș fi mers la film dacă aș fi avut timp.** Unlike English, the **dacă** half also has the conditional.",
    "“Should have” is the impersonal **ar fi trebuit să** for every person; the person shows only in the verb after **să**: **Ar fi trebuit să citesc instrucțiunile.** (I should have read), **Ar fi trebuit să o faci.** (You should have done so).",
    "“Could have” does change for person: **Ai fi putut să mă avertizezi.** (You could have warned me). With **fără** + noun you can leave out the condition: **Fără ajutorul tău, nu aș fi putut ieși din această criză.**"
   ],
   "ex": [
    [
     "Aș fi mers la film dacă aș fi avut timp.",
     "I would have gone to the movies if I had had the time."
    ],
    [
     "Tom ar fi întârziat dacă Mary nu l-ar fi condus.",
     "Tom would have been late if Mary hadn’t given him a ride."
    ],
    [
     "Ar fi trebuit să citesc instrucțiunile.",
     "I should’ve read the instructions."
    ],
    [
     "Ai fi putut să mă avertizezi.",
     "You could have warned me."
    ],
    [
     "Fără ajutorul tău, nu aș fi putut ieși din această criză.",
     "Without your help, I couldn’t have got out of this crisis."
    ],
    [
     "N-aș fi ghicit asta niciodată.",
     "I would never have guessed that."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: I would have left.",
     [
      "Aș fi plecat.",
      "Eu aș fi plecat."
     ]
    ],
    [
     "Say in Romanian: I should have read the instructions.",
     [
      "Ar fi trebuit să citesc instrucțiunile."
     ]
    ],
    [
     "Say in Romanian: You could have warned me. (to a friend)",
     [
      "Ai fi putut să mă avertizezi."
     ]
    ],
    [
     "Say in Romanian: I would have gone to the movies if I had had the time.",
     [
      "Aș fi mers la film dacă aș fi avut timp.",
      "Dacă aș fi avut timp, aș fi mers la film."
     ]
    ],
    [
     "Say in Romanian: I would never have guessed that.",
     [
      "N-aș fi ghicit asta niciodată.",
      "Nu aș fi ghicit asta niciodată."
     ]
    ],
    [
     "Say in Romanian: I regret what I said.",
     [
      "Regret ce am spus.",
      "Regret ceea ce am spus."
     ]
    ]
   ],
   "mistake": [
    "Aș fi trebuit să citesc instrucțiunile.",
    "Ar fi trebuit să citesc instrucțiunile.",
    "In this meaning ar fi trebuit is impersonal and stays the same for every person; only the verb after să changes."
   ]
  },
  "dialogue": {
   "title": "După examen",
   "lines": [
    [
     "A",
     "Cum a fost examenul?",
     "How was the exam?"
    ],
    [
     "B",
     "Foarte greu. Ar fi trebuit să studiez mai mult.",
     "Very hard. I should have studied more."
    ],
    [
     "A",
     "În locul tău, aș fi cerut ajutor. Ai fi putut să mă suni!",
     "In your place, I would have asked for help. You could have called me!"
    ],
    [
     "B",
     "Știu. Dacă aș fi vorbit cu tine mai devreme, rezultatul ar fi fost diferit.",
     "I know. If I had spoken to you earlier, the result would have been different."
    ],
    [
     "A",
     "Și acum? Vei renunța?",
     "And now? Will you give up?"
    ],
    [
     "B",
     "Nu. Fără încurajarea ta, aș fi renunțat deja.",
     "No. Without your encouragement, I would already have given up."
    ],
    [
     "A",
     "Atunci nu regreta nimic. Data viitoare începem mai devreme.",
     "Then don’t regret anything. Next time we’ll start earlier."
    ],
    [
     "B",
     "Mulțumesc. Un alt prieten s-ar fi supărat pe mine.",
     "Thank you. Another friend would have got angry with me."
    ]
   ],
   "qs": [
    {
     "q": "What does the student say he or she should have done?",
     "a": [
      "studied more",
      "study more"
     ]
    },
    {
     "q": "What stopped the student from giving up?",
     "a": [
      "the friend’s encouragement",
      "encouragement"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Din cauza furtunii: cause and effect",
  "goal": "Explain why something happened and what it led to, choosing between din cauza, datorită, deoarece and de aceea.",
  "can": [
   "I can name a cause with the right case: din cauza ninsorii, din cauza vremii rele.",
   "I can link a cause and a result with deoarece, din moment ce and de aceea.",
   "I can say what something causes: a provoca, a duce la."
  ],
  "words": [
   [
    "din cauza",
    "because of (+ genitive)",
    "prep"
   ],
   [
    "datorită",
    "thanks to (+ dative)",
    "prep"
   ],
   [
    "ca urmare",
    "as a result",
    "phrase"
   ],
   [
    "de aceea",
    "that is why",
    "phrase"
   ],
   [
    "deoarece",
    "because, since",
    "conj"
   ],
   [
    "din moment ce",
    "since, seeing that",
    "conj"
   ],
   [
    "a provoca",
    "to cause, to provoke",
    "v"
   ],
   [
    "a duce la",
    "to lead to",
    "v"
   ],
   [
    "furtună",
    "storm",
    "n"
   ],
   [
    "inundație",
    "flood",
    "n"
   ],
   [
    "ninsorii",
    "of the snowfall (genitive of ninsoare)",
    "n"
   ],
   [
    "poluare",
    "pollution",
    "n"
   ],
   [
    "neglijență",
    "carelessness, negligence",
    "n"
   ],
   [
    "a anula",
    "to cancel",
    "v"
   ],
   [
    "protest",
    "protest",
    "n"
   ],
   [
    "energie",
    "energy",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause with din cauza and datorită",
   "summary": "Din cauza is followed by the genitive: din cauza furtunii means because of the storm.",
   "body": [
    "**Din cauza** takes a noun in the genitive: feminine **furtuna** becomes **furtunii**, plural **protestele** becomes **protestelor**. An adjective takes the case too: **Nu am putut să ies din cauza vremii rele.**",
    "**Datorită** takes the dative, which looks the same for nouns: **datorită succesului**. Careful speakers keep **datorită** for welcome causes (thanks to) and **din cauza** for unwelcome ones, as in **Trenul a ajuns târziu din cauza ninsorii.**",
    "Before a whole clause use **deoarece** or **din moment ce**: **deoarece produc miere** (because they produce honey). To go from cause to result, start the second half with **de aceea**: **E pierdută, de aceea plânge.** (She’s lost, that’s why she’s crying).",
    "Verbs can carry the idea too. **A provoca** takes a direct object: **Poluarea mediului provoacă condiții meteorologice anormale.** **A duce** takes **la**: **ploaia a dus la inundații** (the rain led to floods)."
   ],
   "ex": [
    [
     "Trenul a ajuns târziu din cauza ninsorii.",
     "The train arrived late because of the snow."
    ],
    [
     "Nu am putut să ies din cauza vremii rele.",
     "I couldn’t go out on account of the bad weather."
    ],
    [
     "Mai multe gări sunt închise din cauza protestelor.",
     "Multiple train stations are closed because of the protests."
    ],
    [
     "Albinele sunt animale foarte utile deoarece produc miere, ceară și polenizează florile.",
     "Bees are very useful animals because they produce honey, wax, and pollinate flowers."
    ],
    [
     "Poluarea mediului provoacă condiții meteorologice anormale.",
     "Environmental pollution is causing abnormal weather conditions."
    ],
    [
     "E pierdută, de aceea plânge.",
     "She’s lost, that’s why she’s crying."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: The train arrived late because of the snow. (use a ajunge and ninsoare)",
     [
      "Trenul a ajuns târziu din cauza ninsorii."
     ]
    ],
    [
     "Say in Romanian: I couldn’t go out because of the bad weather.",
     [
      "Nu am putut să ies din cauza vremii rele.",
      "N-am putut să ies din cauza vremii rele."
     ]
    ],
    [
     "Put furtuna in the right form: Din cauza … trenurile au fost oprite.",
     [
      "furtunii"
     ]
    ],
    [
     "Say in Romanian: Accidents arise from carelessness. (use a apărea and neglijență)",
     [
      "Accidentele apar din cauza neglijenței."
     ]
    ],
    [
     "Say in Romanian: She’s lost, that’s why she’s crying.",
     [
      "E pierdută, de aceea plânge.",
      "Este pierdută, de aceea plânge."
     ]
    ],
    [
     "Put protestele in the right form: Mai multe gări sunt închise din cauza …",
     [
      "protestelor"
     ]
    ]
   ],
   "mistake": [
    "Trenurile au fost oprite din cauza furtuna.",
    "Trenurile au fost oprite din cauza furtunii.",
    "Din cauza needs the genitive: furtunii, not furtuna."
   ]
  },
  "dialogue": {
   "title": "Excursia anulată",
   "lines": [
    [
     "A",
     "De ce nu vine trenul?",
     "Why isn’t the train coming?"
    ],
    [
     "B",
     "Din cauza furtunii trenurile au fost oprite.",
     "It was because of the storm that the trains were halted."
    ],
    [
     "A",
     "Deci excursia noastră la munte va fi anulată?",
     "So our trip to the mountains will be cancelled?"
    ],
    [
     "B",
     "Probabil că da, din moment ce nu putem ajunge acolo.",
     "Probably yes, seeing that we can’t get there."
    ],
    [
     "A",
     "Nu putem merge cu mașina?",
     "Can’t we go by car?"
    ],
    [
     "B",
     "Nu. Ploaia a dus la inundații, de aceea drumul este închis.",
     "No. The rain led to floods, that’s why the road is closed."
    ],
    [
     "A",
     "Ce păcat! Am așteptat această zi toată luna.",
     "What a pity! I waited for this day all month."
    ],
    [
     "B",
     "Mergem săptămâna viitoare. Datorită ție, avem deja o hartă bună.",
     "We’ll go next week. Thanks to you, we already have a good map."
    ]
   ],
   "qs": [
    {
     "q": "Why were the trains stopped?",
     "a": [
      "because of the storm",
      "the storm"
     ]
    },
    {
     "q": "Why is the road closed?",
     "a": [
      "because of floods",
      "floods",
      "flooding"
     ]
    }
   ]
  },
  "text": {
   "title": "De ce se schimbă vremea",
   "kind": "Article",
   "paras": [
    [
     "Din cauza schimbării climei, plouă mai rar vara. Când plouă, însă, ploaia este adesea foarte puternică și provoacă inundații.",
     "Because of climate change, it rains less often in summer. When it does rain, however, the rain is often very heavy and causes floods."
    ],
    [
     "Poluarea mediului este o altă problemă. Ca urmare a poluării, peștii din unele râuri mor, iar oamenii nu mai pot bea apa.",
     "Environmental pollution is another problem. As a result of pollution, the fish in some rivers die, and people can no longer drink the water."
    ],
    [
     "Există însă și vești bune. Energia solară devine din ce în ce mai ieftină, de aceea tot mai mulți oameni o folosesc. Datorită lor, aerul din orașe ar putea deveni mai curat.",
     "There is good news too, however. Solar power is becoming cheaper and cheaper, which is why more and more people use it. Thanks to them, the air in cities could become cleaner."
    ]
   ],
   "qs": [
    {
     "q": "What does the heavy rain cause?",
     "a": [
      "floods",
      "flooding"
     ]
    },
    {
     "q": "Why do more and more people use solar power?",
     "a": [
      "it is getting cheaper",
      "because it is becoming cheaper",
      "it is cheaper"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tu ești cel care …: emphasis",
  "goal": "Put the spotlight on one person, thing or fact with cel care, ceea ce, nici măcar and abia.",
  "can": [
   "I can single out a person: Tom a fost cel care m-a ajutat cel mai mult.",
   "I can single out an idea: Ceea ce schimbă lumea e comunicarea, nu informația.",
   "I can strengthen a statement with nici măcar nu and nu doar … ci și."
  ],
  "words": [
   [
    "cel care",
    "the one who (masculine)",
    "phrase"
   ],
   [
    "cea care",
    "the one who, the one that (feminine)",
    "phrase"
   ],
   [
    "cei care",
    "those who",
    "phrase"
   ],
   [
    "ceea ce",
    "what, that which",
    "phrase"
   ],
   [
    "nici măcar",
    "not even",
    "phrase"
   ],
   [
    "nu numai",
    "not only",
    "phrase"
   ],
   [
    "abia",
    "hardly, only just",
    "adv"
   ],
   [
    "singura",
    "the only one (feminine)",
    "adj"
   ],
   [
    "a conta",
    "to matter",
    "v"
   ],
   [
    "a remarcat",
    "he or she noticed, has noticed",
    "v"
   ],
   [
    "a salva",
    "to save",
    "v"
   ],
   [
    "a antrena",
    "to train",
    "v"
   ],
   [
    "comunicare",
    "communication",
    "n"
   ],
   [
    "informație",
    "information",
    "n"
   ],
   [
    "necesar",
    "necessary",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Emphasis: cel care, ceea ce, nici măcar",
   "summary": "Cel care picks out one person: Tom a fost cel care m-a ajutat cel mai mult means It was Tom who helped me the most.",
   "body": [
    "English says “It was Tom who …”. Romanian names the person first and adds **cel care** (masculine), **cea care** (feminine) or **cei care** (masculine or mixed plural): **Tom a fost cel care m-a ajutat cel mai mult.** Because **dragostea** is feminine, we say **Dragostea e cea care conduce lumea.**",
    "The verb after **cel care** stays in the third person even when the subject is I or you: **Tu ești cel care m-a antrenat.** (You’re the one who trained me), **Sunt cel care l-a salvat pe Tom.** (I’m the one who saved Tom).",
    "For a thing or an idea use **ceea ce**: **Ceea ce schimbă lumea e comunicarea, nu informația.** It also means “what” in the middle of a sentence: **Am făcut ceea ce era necesar.**",
    "**Nici măcar** (not even) still needs **nu** before the verb: **Ea nici măcar nu l-a remarcat.** To add a stronger second point use **nu doar … ci și** or **nu numai … ci și**: **Nu este doar frumoasă, ci și inteligentă.**"
   ],
   "ex": [
    [
     "Tom a fost cel care m-a ajutat cel mai mult.",
     "It was Tom who helped me the most."
    ],
    [
     "Dragostea e cea care conduce lumea.",
     "It is love that rules the world."
    ],
    [
     "Tu ești cel care m-a antrenat.",
     "You’re the one who trained me."
    ],
    [
     "Ceea ce schimbă lumea e comunicarea, nu informația.",
     "What changes the world is communication, not information."
    ],
    [
     "Nu este doar frumoasă, ci și inteligentă.",
     "She is not only beautiful but also intelligent."
    ],
    [
     "Ea nici măcar nu l-a remarcat.",
     "She never even noticed him."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: It was Tom who helped me the most.",
     [
      "Tom a fost cel care m-a ajutat cel mai mult."
     ]
    ],
    [
     "Say in Romanian: It is love that rules the world.",
     [
      "Dragostea e cea care conduce lumea.",
      "Dragostea este cea care conduce lumea.",
      "Iubirea este cea care conduce lumea.",
      "Iubirea e cea care conduce lumea."
     ]
    ],
    [
     "Say in Romanian: You’re the one who trained me. (to a man you know)",
     [
      "Tu ești cel care m-a antrenat.",
      "Ești cel care m-a antrenat."
     ]
    ],
    [
     "Say in Romanian: I did what was necessary.",
     [
      "Am făcut ceea ce era necesar."
     ]
    ],
    [
     "Say in Romanian: She didn’t even notice him. (use a remarca)",
     [
      "Ea nici măcar nu l-a remarcat.",
      "Nici măcar nu l-a remarcat."
     ]
    ],
    [
     "Say in Romanian: She is not only beautiful but also intelligent. (use doar)",
     [
      "Nu este doar frumoasă, ci și inteligentă.",
      "Nu e doar frumoasă, ci și inteligentă."
     ]
    ]
   ],
   "mistake": [
    "Ea nici măcar l-a remarcat.",
    "Ea nici măcar nu l-a remarcat.",
    "Nici măcar does not replace nu: the verb keeps its own nu."
   ]
  },
  "dialogue": {
   "title": "Cine a găsit câinele?",
   "lines": [
    [
     "A",
     "Câinele este acasă! Tu ai fost cel care l-a găsit?",
     "The dog is home! Were you the one who found it?"
    ],
    [
     "B",
     "Nu, nu eu. Maria a fost cea care l-a găsit.",
     "No, not me. Maria was the one who found it."
    ],
    [
     "A",
     "Unde era?",
     "Where was it?"
    ],
    [
     "B",
     "Chiar în fața casei. Nici măcar nu era speriat.",
     "Right in front of the house. It wasn’t even scared."
    ],
    [
     "A",
     "Și noi l-am căutat nu numai în parc, ci și la gară!",
     "And we looked for it not only in the park but also at the station!"
    ],
    [
     "B",
     "Ceea ce contează este că e bine.",
     "What matters is that it’s well."
    ],
    [
     "A",
     "Ai dreptate. Abia aștept să-i mulțumesc Mariei.",
     "You’re right. I can’t wait to thank Maria."
    ],
    [
     "B",
     "A fost singura care s-a gândit să caute aici.",
     "She was the only one who thought of looking here."
    ]
   ],
   "qs": [
    {
     "q": "Who found the dog?",
     "a": [
      "Maria"
     ]
    },
    {
     "q": "Where was the dog?",
     "a": [
      "in front of the house",
      "right in front of the house"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Cum se face? Describing a process",
  "goal": "Explain how something is done, step by step, with impersonal se and trebuie.",
  "can": [
   "I can describe steps with se: se amestecă, se adaugă, se pune.",
   "I can say what has to be done: Plantele trebuie să fie udate.",
   "I can write a recipe as connected text."
  ],
  "words": [
   [
    "rețetă",
    "recipe",
    "n"
   ],
   [
    "ingrediente",
    "ingredients",
    "n"
   ],
   [
    "a adăuga",
    "to add",
    "v"
   ],
   [
    "a amesteca",
    "to mix, to stir",
    "v"
   ],
   [
    "a fierbe",
    "to boil",
    "v"
   ],
   [
    "a tăia",
    "to cut",
    "v"
   ],
   [
    "a uda",
    "to water, to wet",
    "v"
   ],
   [
    "castron",
    "bowl",
    "n"
   ],
   [
    "lingură",
    "spoon, tablespoon",
    "n"
   ],
   [
    "linguriță",
    "teaspoon",
    "n"
   ],
   [
    "tigaie",
    "frying pan",
    "n"
   ],
   [
    "făină",
    "flour",
    "n"
   ],
   [
    "ulei",
    "oil",
    "n"
   ],
   [
    "zahăr",
    "sugar",
    "n"
   ],
   [
    "legume",
    "vegetables",
    "n"
   ],
   [
    "supă",
    "soup",
    "n"
   ]
  ],
  "grammar": {
   "title": "Procedures with se and trebuie",
   "summary": "Impersonal se says what people do without naming them: Ce limbi se vorbesc în Belgia? means What languages are spoken in Belgium?",
   "body": [
    "In instructions and descriptions nobody is named, so Romanian uses **se** + a third-person verb. The verb agrees with the thing: singular in **Cum se numește această stație?**, plural in **Ce limbi se vorbesc în Belgia?** In a recipe: **se pune sarea** (the salt is put in), **se pun legumele** (the vegetables are put in).",
    "For a necessary step use **trebuie să fie** + participle, which agrees like an adjective: **Plantele trebuie să fie udate.** (feminine plural). In shorter style **să fie** drops out: **Plantele trebuie udate.**",
    "Speaking directly to people, use the polite or plural command: **După aceea, adăugați o linguriță de zahăr.** On labels you will meet the infinitive: **A se spăla înainte de prima purtare.** (Wash before first wearing).",
    "Order the steps with **mai întâi**, **apoi**, **după aceea** and **la sfârșit**, and state facts in the present: **Apa fierbe la o sută de grade.**"
   ],
   "ex": [
    [
     "Ce limbi se vorbesc în Belgia?",
     "What languages do they speak in Belgium?"
    ],
    [
     "Cum se numește această stație?",
     "What’s the name of this station?"
    ],
    [
     "Plantele trebuie să fie udate.",
     "The plants need to be watered."
    ],
    [
     "După aceea, adăugați o linguriță de zahăr.",
     "Afterwards, add a teaspoon of sugar."
    ],
    [
     "A se spăla înainte de prima purtare.",
     "Wash before first wearing."
    ],
    [
     "Apa fierbe la o sută de grade.",
     "Water boils at one hundred degrees."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: What languages are spoken in Belgium?",
     [
      "Ce limbi se vorbesc în Belgia?"
     ]
    ],
    [
     "Say in Romanian: The plants need to be watered.",
     [
      "Plantele trebuie să fie udate.",
      "Plantele trebuie udate."
     ]
    ],
    [
     "Say in Romanian: Afterwards, add a teaspoon of sugar. (polite or plural)",
     [
      "După aceea, adăugați o linguriță de zahăr."
     ]
    ],
    [
     "Say in Romanian: What is this station called?",
     [
      "Cum se numește această stație?",
      "Cum se numește stația aceasta?"
     ]
    ],
    [
     "Say in Romanian: Water boils at one hundred degrees.",
     [
      "Apa fierbe la o sută de grade."
     ]
    ],
    [
     "Complete with a vorbi: Ce limbi se … în Belgia?",
     [
      "vorbesc"
     ]
    ]
   ],
   "mistake": [
    "Ce limbi se vorbește în Belgia?",
    "Ce limbi se vorbesc în Belgia?",
    "The verb after se agrees with the thing: limbi is plural, so vorbesc."
   ]
  },
  "dialogue": {
   "title": "Supa bunicii",
   "lines": [
    [
     "A",
     "Supa ta este delicioasă! Cum se face?",
     "Your soup is delicious! How is it made?"
    ],
    [
     "B",
     "Este simplu. Mai întâi se taie legumele și se pun în apă.",
     "It’s simple. First the vegetables are cut and put in water."
    ],
    [
     "A",
     "Cât timp trebuie să fiarbă?",
     "How long do they have to boil?"
    ],
    [
     "B",
     "Cam treizeci de minute, la foc mic.",
     "About thirty minutes, on a low heat."
    ],
    [
     "A",
     "Și când se pune sarea?",
     "And when does the salt go in?"
    ],
    [
     "B",
     "La sfârșit. După aceea se adaugă o lingură de ulei.",
     "At the end. After that a tablespoon of oil is added."
    ],
    [
     "A",
     "Pot să scriu rețeta?",
     "Can I write down the recipe?"
    ],
    [
     "B",
     "Sigur. Este rețeta bunicii mele.",
     "Of course. It’s my grandmother’s recipe."
    ]
   ],
   "qs": [
    {
     "q": "How long do the vegetables boil?",
     "a": [
      "about thirty minutes",
      "thirty minutes",
      "30 minutes"
     ]
    },
    {
     "q": "Whose recipe is it?",
     "a": [
      "the grandmother’s",
      "her grandmother’s",
      "my grandmother’s"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words explaining how to make a simple dish from home. Give the ingredients, the steps in order and one piece of advice.",
   "sub": "A good answer uses se + verb for the steps, orders them clearly and explains the reason for one step.",
   "use": [
    "rețetă",
    "castron",
    "făină"
   ],
   "model": [
    "Supa de legume este ușor de făcut, iar în familia mea folosim o rețetă veche, cu puține ingrediente: doi cartofi, o ceapă, câteva legume verzi, o lingură de făină, puțin ulei și sare. Mai întâi se spală și se taie legumele, apoi se pun toate în apă rece. Supa trebuie să fiarbă la foc mic aproximativ patruzeci de minute și se amestecă din când în când. După o jumătate de oră se adaugă făina, care se amestecă mai întâi într-un castron cu puțină apă. Uleiul și sarea se pun la sfârșit. Acest lucru nu trebuie uitat, deoarece, dacă se pune prea devreme multă sare, supa nu mai are un gust bun. Supa se servește caldă, cu pâine. Dacă rămâne ceva, se poate păstra în frigider până a doua zi.",
    "A connected recipe: impersonal se throughout, a clear order of steps, and a reason given with deoarece."
   ]
  }
 },
 {
  "level": "C1",
  "title": "A scăzut cu 15 la sută: data and trends",
  "goal": "Describe figures, proportions and trends precisely in speech and writing.",
  "can": [
   "I can distinguish by and to: s-a devalorizat cu 15%, a scăzut la zece grade sub zero.",
   "I can express proportions: majoritatea oamenilor, o treime dintre tineri.",
   "I can describe a trend: este în scădere, devine din ce în ce mai ieftină."
  ],
  "words": [
   [
    "a crește",
    "to grow, to increase",
    "v"
   ],
   [
    "a scădea",
    "to fall, to decrease",
    "v"
   ],
   [
    "creștere",
    "increase, growth",
    "n"
   ],
   [
    "scădere",
    "decrease, fall",
    "n"
   ],
   [
    "la sută",
    "per cent",
    "phrase"
   ],
   [
    "cel puțin",
    "at least",
    "phrase"
   ],
   [
    "aproximativ",
    "approximately",
    "adv"
   ],
   [
    "majoritatea",
    "most of, the majority (+ genitive)",
    "n"
   ],
   [
    "treime",
    "a third",
    "n"
   ],
   [
    "în medie",
    "on average",
    "phrase"
   ],
   [
    "rată",
    "rate",
    "n"
   ],
   [
    "sondaje",
    "surveys, polls",
    "n"
   ],
   [
    "a se dubla",
    "to double",
    "v"
   ],
   [
    "din ce în ce mai",
    "more and more",
    "phrase"
   ],
   [
    "cifră",
    "figure, digit",
    "n"
   ],
   [
    "locuitor",
    "inhabitant",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: cu, la, dintre",
   "summary": "Cu gives the size of a change and la its end point: Lira sterlină s-a devalorizat cu 15% means The pound is down by 15%.",
   "body": [
    "Two prepositions must not be confused. **Cu** measures the change: **Lira sterlină s-a devalorizat cu 15%.** (by 15%). **La** gives the point reached: **Noaptea trecută, temperatura a scăzut la zece grade sub zero.** (to ten below). For both ends use **de la … la …**.",
    "A share of a group takes **din** or **dintre**: **30% din angajați** (30% of its employees), **75% dintre ferme** (75% of farms). **Majoritatea** (most) is a noun, so what follows is in the genitive: **Majoritatea oamenilor sunt dreptaci.**",
    "A trend can be a noun phrase, **este în creștere** or **este în scădere**, as in **Rata criminalității este în scădere în Canada.** A gradual change uses **din ce în ce mai**: **Energia solară devine din ce în ce mai ieftină.**",
    "Place the period with **în ultimii** + number + **ani**: **Prețurile caselor au explodat în ultimii zece ani.** Soften or limit a figure with **aproximativ**, **aproape** and **cel puțin**."
   ],
   "ex": [
    [
     "Lira sterlină s-a devalorizat cu 15%.",
     "The pound is down by 15%."
    ],
    [
     "Noaptea trecută, temperatura a scăzut la zece grade sub zero.",
     "Last night, the temperature went down to ten degrees below zero."
    ],
    [
     "Majoritatea oamenilor sunt dreptaci.",
     "Most people are right-handed."
    ],
    [
     "Rata criminalității este în scădere în Canada.",
     "The crime rate is decreasing in Canada."
    ],
    [
     "Energia solară devine din ce în ce mai ieftină.",
     "Solar power is becoming increasingly cheaper."
    ],
    [
     "Prețurile caselor au explodat în ultimii zece ani.",
     "Home prices have skyrocketed in the last ten years."
    ]
   ],
   "drills": [
    [
     "Complete with cu or la: Lira sterlină s-a devalorizat … 15%. (The pound is down by 15%.)",
     [
      "cu"
     ]
    ],
    [
     "Complete with cu or la: Temperatura a scăzut … zece grade sub zero. (went down to ten below)",
     [
      "la"
     ]
    ],
    [
     "Say in Romanian: Most people are right-handed.",
     [
      "Majoritatea oamenilor sunt dreptaci."
     ]
    ],
    [
     "Say in Romanian: Solar power is becoming cheaper and cheaper.",
     [
      "Energia solară devine din ce în ce mai ieftină."
     ]
    ],
    [
     "Say in Romanian: A rise in temperatures is expected. (start with Se așteaptă)",
     [
      "Se așteaptă o creștere a temperaturilor."
     ]
    ],
    [
     "Say in Romanian: It will cost at least a hundred pesos.",
     [
      "Va costa cel puțin o sută de pesos."
     ]
    ]
   ],
   "mistake": [
    "Majoritatea oamenii sunt dreptaci.",
    "Majoritatea oamenilor sunt dreptaci.",
    "Majoritatea is a noun, so the group after it stands in the genitive: oamenilor."
   ]
  },
  "dialogue": {
   "title": "Rezultatele sondajului",
   "lines": [
    [
     "A",
     "Ai văzut rezultatele sondajului?",
     "Have you seen the results of the survey?"
    ],
    [
     "B",
     "Da. Majoritatea oamenilor din firmă sunt mulțumiți, dar cifra este în scădere.",
     "Yes. Most people in the company are satisfied, but the figure is falling."
    ],
    [
     "A",
     "De la cât la cât?",
     "From what to what?"
    ],
    [
     "B",
     "Într-un an a scăzut de la optzeci la sută la șaptezeci la sută.",
     "In one year it fell from eighty per cent to seventy per cent."
    ],
    [
     "A",
     "Și ce spun ceilalți?",
     "And what do the others say?"
    ],
    [
     "B",
     "Aproximativ o treime dintre ei vor un salariu mai bun.",
     "Approximately a third of them want a better salary."
    ],
    [
     "A",
     "Era de așteptat. Prețurile au crescut cu cel puțin zece la sută.",
     "That was to be expected. Prices have gone up by at least ten per cent."
    ],
    [
     "B",
     "Da, iar oamenii devin din ce în ce mai îngrijorați.",
     "Yes, and people are becoming more and more worried."
    ]
   ],
   "qs": [
    {
     "q": "What share of the people is satisfied now?",
     "a": [
      "seventy per cent",
      "70%",
      "seventy percent"
     ]
    },
    {
     "q": "What do about a third of the others want?",
     "a": [
      "a better salary",
      "better pay",
      "higher salary"
     ]
    }
   ]
  },
  "text": {
   "title": "Un oraș în cifre",
   "kind": "Article",
   "paras": [
    [
     "Orașul din acest articol nu există, dar povestea lui este cunoscută. Populația lui a crescut constant în ultimii zece ani: de la patruzeci de mii la aproape șaizeci de mii de locuitori. Cu alte cuvinte, a crescut cu aproximativ cincizeci la sută.",
     "The town in this article does not exist, but its story is a familiar one. Its population has grown steadily over the last ten years: from forty thousand to almost sixty thousand inhabitants. In other words, it has grown by approximately fifty per cent."
    ],
    [
     "În aceeași perioadă, prețurile caselor s-au dublat, în timp ce salariile au crescut doar cu un sfert. Ca urmare, cel puțin o treime dintre tineri locuiesc încă împreună cu părinții.",
     "In the same period, house prices doubled, while salaries grew by only a quarter. As a result, at least a third of young people still live with their parents."
    ],
    [
     "Există însă și cifre mai bune. Rata șomajului este în scădere, iar numărul de accidente a scăzut la jumătate. În medie, un locuitor merge pe jos treizeci de minute pe zi, cu zece minute mai mult decât înainte.",
     "There are better figures too, however. The unemployment rate is falling, and the number of accidents has dropped to half. On average, an inhabitant walks for thirty minutes a day, ten minutes more than before."
    ]
   ],
   "qs": [
    {
     "q": "By how much did salaries grow?",
     "a": [
      "by a quarter",
      "a quarter",
      "25%"
     ]
    },
    {
     "q": "What happened to the number of accidents?",
     "a": [
      "it halved",
      "it dropped to half",
      "it fell by half"
     ]
    },
    {
     "q": "How long did an inhabitant walk each day before?",
     "a": [
      "twenty minutes",
      "20 minutes"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "A trage cu urechea: idioms and fixed expressions",
  "goal": "Use common fixed expressions naturally and change only the part that can change.",
  "can": [
   "I can use a face față with the dative: Pot face față veștilor proaste.",
   "I can use expressions with a changing pronoun: mi-am dat seama, și-a dat seama.",
   "I can understand images such as în al nouălea cer and a trage cu urechea."
  ],
  "words": [
   [
    "a face față",
    "to cope with, to face up to (+ dative)",
    "phrase"
   ],
   [
    "a-și da seama",
    "to realise",
    "phrase"
   ],
   [
    "a trage cu urechea",
    "to eavesdrop",
    "phrase"
   ],
   [
    "în al nouălea cer",
    "in seventh heaven, overjoyed",
    "phrase"
   ],
   [
    "o mână de",
    "a handful of",
    "phrase"
   ],
   [
    "din când în când",
    "from time to time",
    "phrase"
   ],
   [
    "chef",
    "mood, inclination",
    "n"
   ],
   [
    "a lua în serios",
    "to take seriously",
    "phrase"
   ],
   [
    "prin surprindere",
    "by surprise",
    "phrase"
   ],
   [
    "fără tragere de inimă",
    "reluctantly",
    "phrase"
   ],
   [
    "pierdut în gânduri",
    "lost in thought",
    "phrase"
   ],
   [
    "a-și schimba părerea",
    "to change one’s mind",
    "phrase"
   ],
   [
    "responsabilitate",
    "responsibility",
    "n"
   ],
   [
    "sincer",
    "honest, honestly",
    "adj"
   ],
   [
    "director",
    "director, manager",
    "n"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions: what changes and what stays",
   "summary": "In a trage cu urechea only the verb changes: Nu am vrut să trag cu urechea means I didn’t mean to eavesdrop.",
   "body": [
    "In a fixed expression the noun and preposition are frozen and only the verb moves. **A trage cu urechea** is literally “to pull with the ear”: **Nu am vrut să trag cu urechea, dar am auzit fără să vreau.** Keep **cu urechea** exactly as it is.",
    "Some expressions demand a case. **A face față** takes the dative: **Pot face față veștilor proaste.** (**veștile** becomes **veștilor**).",
    "Some carry a dative pronoun that must match the subject: **îmi dau seama**, **mi-am dat seama** (I), **și-a dat seama** (he or she). **Tom și-a dat seama cum să rezolve problema.** The same pronoun appears in **îmi schimb părerea**.",
    "**A avea chef** is everyday speech for being in the mood: **N-am chef să ies. Este atât de cald!** Images do not always match English: **în al nouălea cer** is literally “in the ninth heaven”, where English has the seventh: **După ce a auzit știrea, Tom era în al nouălea cer.**"
   ],
   "ex": [
    [
     "Pot face față veștilor proaste.",
     "I can cope with bad news."
    ],
    [
     "Nu am vrut să trag cu urechea, dar am auzit fără să vreau.",
     "I didn’t mean to eavesdrop, but I did overhear you."
    ],
    [
     "Tom și-a dat seama cum să rezolve problema.",
     "Tom figured out how to solve the problem."
    ],
    [
     "După ce a auzit știrea, Tom era în al nouălea cer.",
     "After he heard the news, Tom was in seventh heaven."
    ],
    [
     "N-am chef să ies. Este atât de cald!",
     "I don’t feel like going out. It’s so hot!"
    ],
    [
     "Ea a mers să-l vadă fără tragere de inimă.",
     "She went to see him reluctantly."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: I can cope with bad news.",
     [
      "Pot face față veștilor proaste.",
      "Pot să fac față veștilor proaste."
     ]
    ],
    [
     "Say in Romanian: I didn’t realize that.",
     [
      "Nu mi-am dat seama de asta."
     ]
    ],
    [
     "Say in Romanian: After he heard the news, Tom was in seventh heaven.",
     [
      "După ce a auzit știrea, Tom era în al nouălea cer."
     ]
    ],
    [
     "Say in Romanian: Only a handful of people came to the meeting. (use numai and întâlnire)",
     [
      "Numai o mână de oameni au venit la întâlnire."
     ]
    ],
    [
     "Say in Romanian: Yes, it happens from time to time.",
     [
      "Da, se întâmplă din când în când."
     ]
    ],
    [
     "Say in Romanian: I don’t feel like studying. (use chef)",
     [
      "Nu am chef să studiez.",
      "N-am chef să studiez."
     ]
    ]
   ],
   "mistake": [
    "Pot face față veștile proaste.",
    "Pot face față veștilor proaste.",
    "A face față takes the dative: veștilor, not veștile."
   ]
  },
  "dialogue": {
   "title": "O veste bună",
   "lines": [
    [
     "A",
     "Ce s-a întâmplat cu Tom? Pare în al nouălea cer.",
     "What has happened to Tom? He seems to be in seventh heaven."
    ],
    [
     "B",
     "Nu am vrut să trag cu urechea, dar am auzit fără să vreau: va fi noul director!",
     "I didn’t mean to eavesdrop, but I did overhear: he’s going to be the new director!"
    ],
    [
     "A",
     "M-ai luat prin surprindere. Crezi că poate face față responsabilității?",
     "You’ve taken me by surprise. Do you think he can handle the responsibility?"
    ],
    [
     "B",
     "Sigur că da. Din când în când e pierdut în gânduri, dar își ia serviciul în serios.",
     "Of course. From time to time he’s lost in thought, but he takes his job seriously."
    ],
    [
     "A",
     "Atunci hai să ieșim cu el diseară! Ai chef?",
     "Then let’s go out with him tonight! Do you feel like it?"
    ],
    [
     "B",
     "Sincer, nu prea am chef. Va fi acolo toată lumea.",
     "Honestly, not really. Everybody will be there."
    ],
    [
     "A",
     "Nu, doar o mână de prieteni.",
     "No, just a handful of friends."
    ],
    [
     "B",
     "Atunci îmi schimb părerea. La ce oră?",
     "Then I’m changing my mind. What time?"
    ]
   ],
   "qs": [
    {
     "q": "Why is Tom so happy?",
     "a": [
      "he will be the new director",
      "he is going to be the new director",
      "he is the new director"
     ]
    },
    {
     "q": "What makes the second speaker change their mind?",
     "a": [
      "only a handful of friends will be there",
      "only a few friends are coming",
      "few people are coming"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Professional register: formal letters and switching tone",
  "goal": "Write and speak in a consistent professional register, and switch to informal Romanian with colleagues you know well.",
  "can": [
   "I can thank formally: Vă mulțumesc pentru răspunsul prompt.",
   "I can apologise in two registers: Îmi pare foarte rău, dar v-am uitat numele and Scuze, deja ți-am uitat numele.",
   "I can write a formal complaint that states the facts, the request and a deadline."
  ],
  "words": [
   [
    "reclamație",
    "complaint (about goods or a service)",
    "n"
   ],
   [
    "a rambursa",
    "to refund, to pay back",
    "v"
   ],
   [
    "a profita de",
    "to take advantage of",
    "v"
   ],
   [
    "încredere",
    "trust, confidence",
    "n"
   ],
   [
    "a acorda",
    "to grant, to give (formal)",
    "v"
   ],
   [
    "prompt",
    "prompt, quick",
    "adj"
   ],
   [
    "cooperare",
    "cooperation",
    "n"
   ],
   [
    "apreciat",
    "appreciated",
    "adj"
   ],
   [
    "recunoscător",
    "grateful",
    "adj"
   ],
   [
    "a informa",
    "to inform",
    "v"
   ],
   [
    "produs",
    "product",
    "n"
   ],
   [
    "calitate",
    "quality",
    "n"
   ],
   [
    "inacceptabil",
    "unacceptable",
    "adj"
   ],
   [
    "soluție",
    "solution",
    "n"
   ],
   [
    "rezonabil",
    "reasonable",
    "adj"
   ],
   [
    "în termen de",
    "within (a period)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Professional register: vă, noi and noun phrases",
   "summary": "Formal Romanian keeps vă throughout: Vă mulțumesc pentru răspunsul prompt means Thank you for your quick reply.",
   "body": [
    "In a formal message every form of address must agree: **vă**, **v-am**, **dumneavoastră** and verbs in **-ți**. **Îmi pare foarte rău, dar v-am uitat numele.** is formal; to a friend the same apology is **Scuze, deja ți-am uitat numele.**",
    "Institutions speak as “we”: **Vă rugăm să citiți instrucțiunile înainte de a folosi aparatul.** has **rugăm**, not **rog**.",
    "Formal style likes nouns and the passive where conversation has a personal verb: **Cooperarea dumneavoastră este apreciată.** (Your cooperation is appreciated).",
    "For purpose, formal style often has **pentru a** + infinitive: **Aș dori să profit de această ocazie pentru a vă mulțumi pentru încrederea pe care ne-ați acordat-o.** Note that **încrederea**, the object of the clause with **pe care**, is repeated by **-o** after the participle."
   ],
   "ex": [
    [
     "Vă mulțumesc pentru răspunsul prompt.",
     "Thanks for your quick reply."
    ],
    [
     "Aș dori să profit de această ocazie pentru a vă mulțumi pentru încrederea pe care ne-ați acordat-o.",
     "I’d like to take this opportunity to thank you for all the trust you’ve placed in us."
    ],
    [
     "Cooperarea dumneavoastră este apreciată.",
     "Your cooperation is appreciated."
    ],
    [
     "Vă rugăm să citiți instrucțiunile înainte de a folosi aparatul.",
     "Please read the instructions before using the device."
    ],
    [
     "Îmi pare foarte rău, dar v-am uitat numele.",
     "I’m so sorry, but I forgot your name. (formal)"
    ],
    [
     "Scuze, deja ți-am uitat numele.",
     "Sorry, I’ve already forgotten your name. (informal)"
    ]
   ],
   "drills": [
    [
     "Write in a formal e-mail: Thank you for the prompt reply.",
     [
      "Vă mulțumesc pentru răspunsul prompt.",
      "Vă mulțumim pentru răspunsul prompt."
     ]
    ],
    [
     "Write on a company notice: Your cooperation is appreciated.",
     [
      "Cooperarea dumneavoastră este apreciată."
     ]
    ],
    [
     "Say formally to a customer: I informed you about it.",
     [
      "V-am informat despre asta."
     ]
    ],
    [
     "Ask a friend: Why don’t you email me? (use a trimite)",
     [
      "De ce nu îmi trimiți un e-mail?",
      "De ce nu-mi trimiți un e-mail?"
     ]
    ],
    [
     "Say to your business partners, as a company: We are grateful to you.",
     [
      "Vă suntem recunoscători."
     ]
    ],
    [
     "Say to an important client: I’m very sorry, but I forgot your name.",
     [
      "Îmi pare foarte rău, dar v-am uitat numele."
     ]
    ]
   ],
   "mistake": [
    "Vă mulțumesc pentru răspunsul tău prompt.",
    "Vă mulțumesc pentru răspunsul dumneavoastră prompt.",
    "Vă and tău belong to different registers; with vă the possessive is dumneavoastră."
   ]
  },
  "dialogue": {
   "title": "O reclamație",
   "lines": [
    [
     "A",
     "Bună ziua! Cu ce vă pot ajuta?",
     "Good afternoon! How can I help you?"
    ],
    [
     "B",
     "Bună ziua! Am o reclamație de făcut. Produsul pe care l-am comandat nu funcționează.",
     "Good afternoon! I have a complaint to make. The product I ordered doesn’t work."
    ],
    [
     "A",
     "Îmi pare foarte rău, doamnă. Când ne-ați informat?",
     "I’m very sorry, madam. When did you inform us?"
    ],
    [
     "B",
     "V-am trimis un e-mail săptămâna trecută, dar nu am primit niciun răspuns.",
     "I sent you an e-mail last week, but I received no answer."
    ],
    [
     "A",
     "Așteptați un minut, vă rog. Maria, ai văzut un e-mail despre un produs stricat?",
     "Wait a minute, please. Maria, have you seen an e-mail about a broken product?"
    ],
    [
     "C",
     "Da, scuze! Am uitat să-i răspund doamnei. Spune-i că îi dăm banii înapoi.",
     "Yes, sorry! I forgot to answer the lady. Tell her we’ll give her the money back."
    ],
    [
     "A",
     "Vă mulțumesc că ați așteptat. Vă vom rambursa banii în termen de trei zile.",
     "Thank you for waiting. We will refund your money within three days."
    ],
    [
     "B",
     "Aceasta este o soluție rezonabilă. Mulțumesc!",
     "That’s a sensible solution. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Why was the customer’s e-mail not answered?",
     "a": [
      "Maria forgot",
      "Maria forgot to answer",
      "the colleague forgot"
     ]
    },
    {
     "q": "When will the money be refunded?",
     "a": [
      "within three days",
      "in three days"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal letter of complaint (120–150 words) to the director of a shop: a product you bought online arrived late and does not work. State the facts, what you expect and by when.",
   "sub": "A good answer keeps the formal register from greeting to close, gives facts in order, makes a clear request with a deadline and stays polite.",
   "use": [
    "inacceptabil",
    "soluție",
    "în termen de"
   ],
   "model": [
    "Stimate domnule director,\nVă scriu în legătură cu o mașină de cafea pe care am cumpărat-o de la magazinul dumneavoastră pe 3 octombrie. Produsul a ajuns cu două săptămâni mai târziu decât era prevăzut și, din păcate, nu funcționează: apa rămâne rece, iar un buton lipsește. Am sunat de trei ori și, de fiecare dată, colegii dumneavoastră mi-au promis că vor rezolva problema, însă până astăzi nu am primit niciun răspuns. Cumpăr de la dumneavoastră de mulți ani și am avut întotdeauna încredere în calitatea produselor. Tocmai de aceea cred că este inacceptabil să fiu tratată astfel. Prin urmare, vă rog fie să îmi dați un produs nou, fie să îmi dați banii înapoi în termen de zece zile. Dacă nu se va găsi o soluție până atunci, voi face o reclamație oficială. Vă mulțumesc și aștept răspunsul dumneavoastră.\nCu respect,\nAna Popescu",
    "Formal from start to finish: facts first, then the judgement (cred că), a choice of two solutions with fie … fie and a deadline with în termen de."
   ]
  },
  "situations": [
   {
    "prompt": "A business partner you have never met answered your e-mail within an hour. Write the first line of your reply and thank them for it.",
    "criteria": [
     "Uses vă mulțumesc or vă mulțumim",
     "Names the prompt reply",
     "Uses no tu, te or ți"
    ],
    "model": [
     "Vă mulțumesc pentru răspunsul prompt.",
     "Thank you for your quick reply."
    ],
    "evidence": [
     "Aș dori să profit de această ocazie pentru a vă mulțumi pentru încrederea pe care ne-ați acordat-o.",
     "I’d like to take this opportunity to thank you for all the trust you’ve placed in us."
    ]
   },
   {
    "prompt": "Yesterday you wrote some harsh words to a colleague of your own age who is also a close friend. Send a short chat message to apologise.",
    "criteria": [
     "Apologises with the informal scuze",
     "Mentions the harsh words",
     "Does not use vă or dumneavoastră"
    ],
    "model": [
     "Scuze pentru cuvintele dure.",
     "Sorry for the harsh words."
    ],
    "evidence": [
     "Scuze, deja ți-am uitat numele.",
     "Sorry, I’ve already forgotten your name."
    ]
   },
   {
    "prompt": "You are opening a company event for a hall full of clients. Thank them for coming; then turn to the friend standing next to you and quietly ask her to close the door.",
    "criteria": [
     "Thanks the clients with vă mulțumesc că ați venit",
     "Asks the friend with a singular command and te rog",
     "Switches register cleanly between the two sentences"
    ],
    "model": [
     "Vă mulțumesc că ați venit! Închide ușa, te rog.",
     "Thank you for coming! Close the door, please."
    ],
    "evidence": [
     "Vă mulțumesc pentru răspunsul prompt.",
     "Thank you for your quick reply."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ar fi primit mită: reporting without vouching",
  "goal": "Pass on news and claims while making clear that you do not guarantee them.",
  "can": [
   "I can mark a claim as unconfirmed with the conditional: ar fi spus el.",
   "I can name the source: potrivit surselor, conform unei transcrieri, din câte știu.",
   "I can report a denial: Primarul a negat să fi primit vreo mită."
  ],
  "words": [
   [
    "potrivit",
    "according to (+ dative)",
    "prep"
   ],
   [
    "conform",
    "according to, in line with (+ dative)",
    "prep"
   ],
   [
    "sursă",
    "source",
    "n"
   ],
   [
    "martor",
    "witness",
    "n"
   ],
   [
    "victimă",
    "victim, casualty",
    "n"
   ],
   [
    "a declarat",
    "he or she stated",
    "v"
   ],
   [
    "a susține",
    "to claim, to maintain",
    "v"
   ],
   [
    "a nega",
    "to deny",
    "v"
   ],
   [
    "a contrazice",
    "to contradict",
    "v"
   ],
   [
    "afirmație",
    "claim, statement",
    "n"
   ],
   [
    "presupus",
    "alleged, supposed",
    "adj"
   ],
   [
    "zvon",
    "rumour",
    "n"
   ],
   [
    "dovadă",
    "proof, piece of evidence",
    "n"
   ],
   [
    "mită",
    "bribe",
    "n"
   ],
   [
    "vinovat",
    "guilty",
    "adj"
   ],
   [
    "din câte știu",
    "as far as I know",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The conditional for unconfirmed reports",
   "summary": "In the news ar fi + participle can mean “reportedly”: ar fi spus el means he reportedly said.",
   "body": [
    "The past conditional has a second use in reporting. There it does not mean “would have” but “is said to have”: the writer passes on a claim without confirming it. **„E foarte drăguță și cântă destul de bine”, ar fi spus el, conform unei transcrieri a conferinței de presă.**",
    "The present conditional works the same way for a claim about a state: **Această teorie contrazice afirmația că Luna ar fi complet lipsită de activitate geologică.** The claim is quoted, not accepted.",
    "**Potrivit** and **conform** name the source and take the dative: **Potrivit surselor, nu au existat victime.**, **conform unei transcrieri**. For your own limited knowledge use **din câte știu**: **Din câte știu, s-a născut în Italia.**",
    "The reporting verb also shows your distance. **A susține** presents a claim: **Compania susține că întârzierea a fost neintenționată.** **A nega** can take **să fi** + participle: **Primarul a negat să fi primit vreo mită.** (denied having taken a bribe)."
   ],
   "ex": [
    [
     "„E foarte drăguță și cântă destul de bine”, ar fi spus el, conform unei transcrieri a conferinței de presă.",
     "“She’s very cute and sings quite well, too,” he said according to a transcript of the news conference."
    ],
    [
     "Această teorie contrazice afirmația că Luna ar fi complet lipsită de activitate geologică.",
     "This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ],
    [
     "Potrivit surselor, nu au existat victime.",
     "Reportedly, there were no casualties."
    ],
    [
     "Din câte știu, s-a născut în Italia.",
     "As far as I know, he was born in Italy."
    ],
    [
     "Compania susține că întârzierea a fost neintenționată.",
     "The company claims that the delay was unintentional."
    ],
    [
     "Primarul a negat să fi primit vreo mită.",
     "The mayor denied having taken a bribe."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: According to the sources, there were no casualties.",
     [
      "Potrivit surselor, nu au existat victime.",
      "Conform surselor, nu au existat victime."
     ]
    ],
    [
     "Say in Romanian: As far as I know, he was born in Italy.",
     [
      "Din câte știu, s-a născut în Italia.",
      "Din câte știu eu, s-a născut în Italia."
     ]
    ],
    [
     "Mark the claim as unconfirmed: Primarul a primit bani. → Primarul … bani.",
     [
      "ar fi primit"
     ]
    ],
    [
     "Say in Romanian: The company claims that the delay was unintentional.",
     [
      "Compania susține că întârzierea a fost neintenționată."
     ]
    ],
    [
     "Say in Romanian: The mayor denied having taken a bribe. (use vreo)",
     [
      "Primarul a negat să fi primit vreo mită."
     ]
    ],
    [
     "Say in Romanian: It is said that time changes everything.",
     [
      "Se spune că timpul schimbă totul."
     ]
    ]
   ],
   "mistake": [
    "Potrivit sursele, nu au existat victime.",
    "Potrivit surselor, nu au existat victime.",
    "Potrivit and conform take the dative: surselor, not sursele."
   ]
  },
  "dialogue": {
   "title": "La ziar",
   "lines": [
    [
     "A",
     "Avem o știre: primarul ar fi primit mită.",
     "We have a story: the mayor has allegedly taken a bribe."
    ],
    [
     "B",
     "Cine spune asta?",
     "Who says so?"
    ],
    [
     "A",
     "Potrivit unei surse din primărie, cineva i-ar fi dat bani în decembrie.",
     "According to a source in the town hall, someone reportedly gave him money in December."
    ],
    [
     "B",
     "O singură sursă? Există și martori?",
     "A single source? Are there witnesses too?"
    ],
    [
     "A",
     "Din câte știu, nu. Iar primarul neagă totul.",
     "As far as I know, no. And the mayor denies everything."
    ],
    [
     "B",
     "Atunci nu scrie că este vinovat. Scrie „ar fi primit” și adaugă ce a declarat el.",
     "Then don’t write that he is guilty. Write “allegedly took” and add what he stated."
    ],
    [
     "A",
     "Un presupus martor mă sună diseară.",
     "An alleged witness is calling me tonight."
    ],
    [
     "B",
     "Ai grijă. Un zvon nu este o dovadă.",
     "Be careful. A rumour is not proof."
    ]
   ],
   "qs": [
    {
     "q": "How many sources does the journalist have?",
     "a": [
      "one",
      "only one",
      "a single source"
     ]
    },
    {
     "q": "What does the editor say a rumour is not?",
     "a": [
      "proof",
      "evidence"
     ]
    }
   ]
  },
  "text": {
   "title": "Tabloul dispărut",
   "kind": "Story",
   "paras": [
    [
     "Un tablou celebru ar fi dispărut aseară din muzeul orașului. Potrivit unui martor, un bărbat cu un rucsac mare ar fi ieșit pe ușa din spate în jurul orei zece.",
     "A famous painting reportedly disappeared from the town museum last night. According to a witness, a man with a big backpack is said to have left by the back door at around ten o’clock."
    ],
    [
     "Directorul muzeului susține că alarma nu a funcționat. Poliția contrazice însă această afirmație: conform unei alte surse, cineva ar fi oprit alarma cu o cheie.",
     "The museum’s director claims that the alarm did not work. The police, however, contradict this statement: according to another source, someone allegedly switched the alarm off with a key."
    ],
    [
     "Un fost angajat, pe care poliția l-a întrebat unde era la acea oră, neagă totul. Din câte se știe, era acasă cu familia. Până acum nu există nicio dovadă, ci doar zvonuri.",
     "A former employee, whom the police asked where he was at that time, denies everything. As far as is known, he was at home with his family. So far there is no proof, only rumours."
    ]
   ],
   "qs": [
    {
     "q": "What does the director claim?",
     "a": [
      "the alarm did not work",
      "that the alarm didn’t work"
     ]
    },
    {
     "q": "What allegedly happened to the alarm, according to another source?",
     "a": [
      "someone switched it off with a key",
      "it was switched off with a key",
      "someone turned it off"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Schimbarea, întârzierea: turning verbs into nouns",
  "goal": "Build the noun-based sentences of academic and official Romanian from verbs and whole clauses.",
  "can": [
   "I can form a noun in -re from a verb: a schimba, schimbare, schimbarea.",
   "I can put its object in the genitive: dezvoltarea drumurilor.",
   "I can turn a clause into a noun phrase with faptul că."
  ],
  "words": [
   [
    "schimbare",
    "change",
    "n"
   ],
   [
    "întârziere",
    "delay",
    "n"
   ],
   [
    "învățare",
    "learning",
    "n"
   ],
   [
    "arestare",
    "arrest",
    "n"
   ],
   [
    "vedere",
    "view, sight",
    "n"
   ],
   [
    "surpriză",
    "surprise",
    "n"
   ],
   [
    "faptul că",
    "the fact that",
    "phrase"
   ],
   [
    "a contribui",
    "to contribute",
    "v"
   ],
   [
    "semnificativ",
    "significant, significantly",
    "adj"
   ],
   [
    "în mod necesar",
    "necessarily",
    "phrase"
   ],
   [
    "a suporta",
    "to bear, to stand",
    "v"
   ],
   [
    "instantaneu",
    "immediate, instantaneous",
    "adj"
   ],
   [
    "vizibil",
    "visible",
    "adj"
   ],
   [
    "temă",
    "topic, theme",
    "n"
   ],
   [
    "lectură",
    "reading",
    "n"
   ],
   [
    "suficient",
    "sufficient, enough",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Nouns in -re and faptul că",
   "summary": "Adding -re to the infinitive makes a noun: a aresta gives arestare, as in Arestarea lui Tom a fost o surpriză (Tom’s arrest came as a surprise).",
   "body": [
    "Drop the particle **a** of the infinitive and add **-re**: **a schimba** gives **schimbare**, **a învăța** gives **învățare**, **a vedea** gives **vedere**. In **a întârzia**, **întârziere** the vowel also changes. These nouns are feminine; with the article they end in **-rea**: **Schimbarea a fost instantanee.**",
    "What was the object of the verb becomes a genitive: “to develop the roads” turns into **dezvoltarea drumurilor**, as in **De exemplu, s-ar putea spune că mașina duce în mod necesar la dezvoltarea drumurilor.** With a man’s name use **lui**: **Arestarea lui Tom a fost o surpriză.**",
    "These nouns let one sentence carry a whole argument, because they can follow **duce la** and **contribuie la**: **Băuturile pe bază de zahăr nu au valoare nutritivă și contribuie semnificativ la creșterea în greutate.**",
    "To turn a complete clause into a noun phrase, put **faptul că** in front of it: **Tom nu putea să suporte faptul că Maria nu știa ce se întâmplase.**"
   ],
   "ex": [
    [
     "Arestarea lui Tom a fost o surpriză.",
     "Tom’s arrest came as a surprise."
    ],
    [
     "Schimbarea a fost instantanee.",
     "The change was immediate."
    ],
    [
     "Vederea de la fereastră este magnifică!",
     "The view from the window is magnificent!"
    ],
    [
     "De exemplu, s-ar putea spune că mașina duce în mod necesar la dezvoltarea drumurilor.",
     "For example, one might say that the motor car necessarily leads to the development of roads."
    ],
    [
     "Băuturile pe bază de zahăr nu au valoare nutritivă și contribuie semnificativ la creșterea în greutate.",
     "Sugary drinks have no nutritional value and contribute significantly to weight gain."
    ],
    [
     "Tom nu putea să suporte faptul că Maria nu știa ce se întâmplase.",
     "Tom couldn’t stand Mary not knowing what had happened."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: Tom’s arrest was a surprise.",
     [
      "Arestarea lui Tom a fost o surpriză."
     ]
    ],
    [
     "Say in Romanian: The change was immediate. (use instantaneu)",
     [
      "Schimbarea a fost instantanee."
     ]
    ],
    [
     "Say in Romanian: No one will notice the change. (use a observa)",
     [
      "Nimeni nu va observa schimbarea."
     ]
    ],
    [
     "Make the noun, without the article: a învăța → …",
     [
      "învățare"
     ]
    ],
    [
     "Put drumurile in the right form: dezvoltarea … (the development of the roads)",
     [
      "drumurilor"
     ]
    ],
    [
     "Say in Romanian: The view from the window is magnificent! (use a vedea → noun)",
     [
      "Vederea de la fereastră este magnifică!"
     ]
    ]
   ],
   "mistake": [
    "Mașina duce la dezvoltarea drumurile.",
    "Mașina duce la dezvoltarea drumurilor.",
    "The object of the verb becomes a genitive after the noun in -re: drumurilor."
   ]
  },
  "dialogue": {
   "title": "Tema lucrării",
   "lines": [
    [
     "A",
     "Am ales tema: „Învățarea limbilor în familie”.",
     "I’ve chosen the topic: “Learning languages in the family”."
    ],
    [
     "B",
     "De ce ai ales tocmai această temă?",
     "Why did you choose this topic in particular?"
    ],
    [
     "A",
     "Faptul că fiul meu vorbește două limbi m-a ajutat să aleg.",
     "The fact that my son speaks two languages helped me choose."
    ],
    [
     "B",
     "Și care este ideea principală?",
     "And what is the main idea?"
    ],
    [
     "A",
     "Lectura în familie contribuie semnificativ la învățarea unei limbi.",
     "Reading in the family contributes significantly to learning a language."
    ],
    [
     "B",
     "Este posibil, dar nu în mod necesar adevărat. Ai exemple?",
     "That’s possible, but not necessarily true. Do you have examples?"
    ],
    [
     "A",
     "Da. La fiul meu, schimbarea a fost vizibilă după numai un an.",
     "Yes. With my son, the change was visible after only a year."
    ],
    [
     "B",
     "Un singur copil nu este suficient. Vorbește și cu alte familii!",
     "A single child is not enough. Talk to other families too!"
    ]
   ],
   "qs": [
    {
     "q": "What helped the student choose the topic?",
     "a": [
      "the student’s son speaks two languages",
      "the son speaks two languages",
      "her son speaks two languages",
      "his son speaks two languages"
     ]
    },
    {
     "q": "What does the teacher say is not enough?",
     "a": [
      "a single child",
      "one child",
      "the example of one child"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Când am sunat, el deja plecase: stepping back in time",
  "goal": "Tell a story that moves back to earlier events, using the pluperfect.",
  "can": [
   "I can say what had already happened: Când am sunat, el deja plecase.",
   "I can use de-abia … când: De-abia plecasem de acasă când a început ploaia.",
   "I can shift between the main story, its background and earlier events."
  ],
  "words": [
   [
    "plecase",
    "he or she had left",
    "v"
   ],
   [
    "plecasem",
    "I had left",
    "v"
   ],
   [
    "fusese",
    "he, she or it had been",
    "v"
   ],
   [
    "văzuse",
    "he or she had seen",
    "v"
   ],
   [
    "auzisem",
    "I had heard",
    "v"
   ],
   [
    "se întâmplase",
    "it had happened",
    "v"
   ],
   [
    "de-abia",
    "hardly, scarcely, only just",
    "adv"
   ],
   [
    "până atunci",
    "until then",
    "phrase"
   ],
   [
    "înainte",
    "before, earlier",
    "adv"
   ],
   [
    "în străinătate",
    "abroad",
    "phrase"
   ],
   [
    "celebru",
    "famous",
    "adj"
   ],
   [
    "leșinase",
    "he or she had fainted",
    "v"
   ],
   [
    "copilărie",
    "childhood",
    "n"
   ],
   [
    "a se gândi",
    "to think",
    "v"
   ],
   [
    "scrisoare",
    "letter",
    "n"
   ]
  ],
  "grammar": {
   "title": "The pluperfect: plecasem, plecase, fusese",
   "summary": "One word says “had done”: El deja plecase means He had already gone.",
   "body": [
    "English needs two words, **had left**; Romanian has a single verb form with **-se-**: **plecasem** (I had left), **plecase** (he or she had left), **fusese** (he or she had been). No auxiliary is used: **Când am sunat, el deja plecase.**",
    "In stories you will often meet **-sem** for I, **-se** for he or she and **-seră** for they: **auzisem**, **văzuse**, **fuseseră**. **Auzisem de povestea asta când am locuit în străinătate.**",
    "**De-abia** + pluperfect + **când** + perfect compus means “hardly … when”: **De-abia plecasem de acasă când a început ploaia.**",
    "A good story uses three layers: the perfect compus for the main line, the imperfect for the scene, and the pluperfect for anything earlier. **Se tot gândea la bărbatul pe care îl văzuse la fereastră.** joins the last two. With a participle **fusese** gives the passive: **Această carte fusese scrisă de cineva celebru.**"
   ],
   "ex": [
    [
     "Când am sunat, el deja plecase.",
     "When I called, he had already set off."
    ],
    [
     "De-abia plecasem de acasă când a început ploaia.",
     "I had scarcely left home when it began to rain."
    ],
    [
     "Se tot gândea la bărbatul pe care îl văzuse la fereastră.",
     "He kept thinking about the man he had seen in the window."
    ],
    [
     "Auzisem de povestea asta când am locuit în străinătate.",
     "I had heard of this story when I lived abroad."
    ],
    [
     "Această carte fusese scrisă de cineva celebru.",
     "This book had been written by someone famous."
    ],
    [
     "Tom și-a dat seama că Mary leșinase.",
     "Tom realized Mary had fainted."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: When I called, he had already left.",
     [
      "Când am sunat, el deja plecase.",
      "Când am sunat, el plecase deja.",
      "Când am sunat, plecase deja."
     ]
    ],
    [
     "Say in Romanian: I had scarcely left home when it began to rain. (use ploaia)",
     [
      "De-abia plecasem de acasă când a început ploaia.",
      "Abia plecasem de acasă când a început ploaia."
     ]
    ],
    [
     "Say in Romanian: This book had been written by someone famous.",
     [
      "Această carte fusese scrisă de cineva celebru."
     ]
    ],
    [
     "Say in Romanian: Tom realized that Mary had fainted.",
     [
      "Tom și-a dat seama că Mary leșinase."
     ]
    ],
    [
     "Say in Romanian: He had already gone.",
     [
      "El deja plecase.",
      "El plecase deja.",
      "Plecase deja."
     ]
    ],
    [
     "Complete with a vedea: Se tot gândea la bărbatul pe care îl … la fereastră. (the man he had seen)",
     [
      "văzuse"
     ]
    ]
   ],
   "mistake": [
    "Când am sunat, el avea plecat.",
    "Când am sunat, el deja plecase.",
    "“Had left” is one word in Romanian; do not build it with avea."
   ]
  },
  "dialogue": {
   "title": "Aseară",
   "lines": [
    [
     "A",
     "De ce nu ai venit aseară?",
     "Why didn’t you come last night?"
    ],
    [
     "B",
     "Am venit, dar toată lumea plecase deja.",
     "I did come, but everyone had already left."
    ],
    [
     "A",
     "Cum așa? La ora zece eram încă acolo.",
     "How come? At ten o’clock we were still there."
    ],
    [
     "B",
     "Am ajuns la unsprezece. De-abia plecasem de acasă când a început ploaia.",
     "I got there at eleven. I had scarcely left home when it began to rain."
    ],
    [
     "A",
     "Și mașina?",
     "And the car?"
    ],
    [
     "B",
     "Fusese reparată cu o zi înainte, dar nu a pornit. Am venit pe jos.",
     "It had been repaired the day before, but it didn’t start. I came on foot."
    ],
    [
     "A",
     "Maria se tot gândea la tine. Credea că se întâmplase ceva rău.",
     "Maria kept thinking about you. She thought something bad had happened."
    ],
    [
     "B",
     "O sun imediat. Fusese doar o zi foarte lungă.",
     "I’ll call her right away. It had just been a very long day."
    ]
   ],
   "qs": [
    {
     "q": "When had the car been repaired?",
     "a": [
      "the day before",
      "a day earlier"
     ]
    },
    {
     "q": "What did Maria think?",
     "a": [
      "something bad had happened",
      "that something bad had happened"
     ]
    }
   ]
  },
  "text": {
   "title": "Scrisoarea",
   "kind": "Story",
   "paras": [
    [
     "Când am deschis ușa, am înțeles că cineva fusese în casă. Fereastra era deschisă, iar pe masă era o scrisoare. Plecasem de acasă doar cu o oră înainte.",
     "When I opened the door, I understood that someone had been in the house. The window was open, and on the table there was a letter. I had left home only an hour before."
    ],
    [
     "Scrisoarea era de la bunicul meu. Fusese scrisă cu mulți ani în urmă, când el locuia în străinătate. Auzisem de ea în copilărie, dar nimeni din familie nu o văzuse până atunci.",
     "The letter was from my grandfather. It had been written many years earlier, when he was living abroad. I had heard of it in my childhood, but no one in the family had seen it until then."
    ],
    [
     "În seara aceea am vorbit la telefon cu sora mea. „Eu am pus scrisoarea pe masă”, mi-a spus ea. Ani de zile, scrisoarea fusese într-o carte veche. Sora mea fusese la mine doar cinci minute și plecase fără să se uite la fereastră. Am citit scrisoarea împreună, iar la sfârșit am plâns amândoi.",
     "That evening I spoke to my sister on the phone. “I put the letter on the table,” she told me. For years the letter had been in an old book. My sister had been at my place for only five minutes and had left without looking at the window. We read the letter together, and at the end we both cried."
    ]
   ],
   "qs": [
    {
     "q": "Who had written the letter?",
     "a": [
      "the grandfather",
      "his grandfather",
      "my grandfather"
     ]
    },
    {
     "q": "Where had the letter been for years?",
     "a": [
      "in an old book",
      "in a book"
     ]
    }
   ]
  }
 }
]);
