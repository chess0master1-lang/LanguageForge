import { advBlock } from './_adv.js';

// Zulu B1–C2 depth block: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ZU_4 = advBlock('zu', 56, [
 {
  "level": "A1",
  "title": "Lona uPendo, nali ibhola lami: showing and finding",
  "goal": "Introduce someone, hand over a thing with “here it is”, and ask where your things are.",
  "can": [
   "Introduce a person with Lo … or Lona …",
   "Say Nali ibhola lami (Here is my ball) and ask Liphi …? or Likuphi …?",
   "Describe a ball with elibomvu and elikhulu"
  ],
  "words": [
   [
    "lona",
    "this one; this is (a person)",
    "pron"
   ],
   [
    "nali",
    "here it is (ibhola, ikepisi, igumbi)",
    "phrase"
   ],
   [
    "likuphi",
    "where is it? (ikepisi, isonto)",
    "phrase"
   ],
   [
    "lami",
    "my (with ibhola, ikepisi, ikhayithi)",
    "pron"
   ],
   [
    "ikepisi",
    "cap",
    "n"
   ],
   [
    "ikhayithi",
    "kite",
    "n"
   ],
   [
    "elibomvu",
    "red (with ibhola)",
    "adj"
   ],
   [
    "elikhulu",
    "big (with ibhola)",
    "adj"
   ],
   [
    "ngikhahlela",
    "I kick",
    "v"
   ],
   [
    "manje",
    "now",
    "adv"
   ],
   [
    "amasokisi",
    "socks",
    "n"
   ],
   [
    "awakho",
    "they are yours (amasokisi)",
    "phrase"
   ],
   [
    "izingane",
    "children",
    "n"
   ],
   [
    "lezi",
    "these (izingane)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "This is, here is, where is",
   "summary": "Nouns such as ibhola take li- words: Nali ibhola (Here is the ball), Liphi ibhola lami? (Where is my ball?).",
   "body": [
    "To introduce one person, use **lo** or **lona** with the name: **Lo uNdalo** (This is Ndalo), **Lona uPendo** (This is Pendo). The name can also come first: **UKhalai lona** (This is Khalai).",
    "The nouns **ibhola** (ball), **ikepisi** (cap) and **ikhayithi** (kite) belong to the same class. Its sign is **li** or **l-**: **ibhola lami** (my ball), **Likuphi ikepisi lami?** (Where is my cap?), **Liphi ibhola lami?** (Where is my ball?). To point at such a thing, say **Nali**: **Nali igumbi lokuphekela** (Here is the kitchen).",
    "A describing word comes after the noun and after “my”: **Ibhola lami elibomvu** (My red ball). You can add a second one: **Ibhola lami elikhulu, elibomvu** (My big red ball). With these nouns the describing word begins with **eli-**.",
    "Plural nouns have their own words. Compare **La masokisi awakho** (These socks are yours) with **Ngabe izingane zakho lezi?** (Are these your children?). Learn each noun together with its partner words."
   ],
   "ex": [
    [
     "Lona uPendo.",
     "This is Pendo."
    ],
    [
     "Nali igumbi lokuphekela.",
     "Here's the kitchen."
    ],
    [
     "Likuphi ikepisi lami?",
     "Where's my cap?"
    ],
    [
     "Ibhola lami elikhulu, elibomvu.",
     "My big red ball."
    ],
    [
     "La masokisi awakho.",
     "These socks are yours."
    ],
    [
     "Ngabe izingane zakho lezi?",
     "Are these your children?"
    ]
   ],
   "drills": [
    [
     "Say in Zulu: This is Pendo. (start with “this”)",
     [
      "Lona uPendo.",
      "Lo uPendo."
     ]
    ],
    [
     "Say in Zulu: Where is my cap?",
     [
      "Likuphi ikepisi lami?",
      "Liphi ikepisi lami?"
     ]
    ],
    [
     "Say in Zulu: my red ball",
     [
      "Ibhola lami elibomvu."
     ]
    ],
    [
     "Say in Zulu: Where is my ball now?",
     [
      "Liphi ibhola lami manje?",
      "Likuphi ibhola lami manje?"
     ]
    ],
    [
     "Say in Zulu: These socks are yours.",
     [
      "La masokisi awakho."
     ]
    ],
    [
     "Say in Zulu: I kick my ball.",
     [
      "Ngikhahlela ibhola lami."
     ]
    ]
   ],
   "mistake": [
    "Uphi ibhola lami?",
    "Liphi ibhola lami?",
    "Ibhola is not a person: its question word begins with li-, not u-."
   ]
  },
  "dialogue": {
   "title": "Likuphi ikepisi lami?",
   "lines": [
    [
     "A",
     "Likuphi ikepisi lami?",
     "Where is my cap?"
    ],
    [
     "B",
     "Nali ikepisi lakho.",
     "Here is your cap."
    ],
    [
     "A",
     "Ngiyabonga! Liphi ibhola lami elibomvu?",
     "Thank you! Where is my red ball?"
    ],
    [
     "B",
     "Nali ibhola lakho.",
     "Here is your ball."
    ],
    [
     "A",
     "Liphi ikhayithi lami manje?",
     "Where is my kite now?"
    ],
    [
     "B",
     "Angazi. Ngingadlala nawe?",
     "I don’t know. Can I play with you?"
    ],
    [
     "A",
     "Yebo!",
     "Yes!"
    ]
   ],
   "qs": [
    {
     "q": "What does A look for first?",
     "a": [
      "a cap",
      "the cap",
      "cap"
     ]
    },
    {
     "q": "What colour is the ball?",
     "a": [
      "red"
     ]
    },
    {
     "q": "Does B know where the kite is?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Ibhola lami",
   "kind": "Story",
   "paras": [
    [
     "Ibhola lami. Ibhola lami elibomvu. Ibhola lami elikhulu, elibomvu.",
     "My ball. My red ball. My big red ball."
    ],
    [
     "Ngikhahlela ibhola lami. Ngikhahlela ibhola lami elibomvu.",
     "I kick my ball. I kick my red ball."
    ],
    [
     "Liphi ibhola lami? Liphi ibhola lami elibomvu manje?",
     "Where is my ball? Where is my red ball now?"
    ]
   ],
   "qs": [
    {
     "q": "What is the story about?",
     "a": [
      "a ball",
      "a red ball",
      "a big red ball"
     ]
    },
    {
     "q": "What does the child do with it?",
     "a": [
      "kicks it",
      "kick it",
      "kick"
     ]
    },
    {
     "q": "What is the question at the end?",
     "a": [
      "where the ball is",
      "where is the ball",
      "where is my red ball now"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce yourself and a friend, then write about a ball or another thing of yours. Write 5–6 short sentences.",
   "sub": "A greeting, your name, Lona … for your friend, one thing described with its colour or size, and one question with Likuphi or Liphi.",
   "use": [
    "lona",
    "nali",
    "ngikhahlela"
   ],
   "model": [
    "Sawubona. Igama lami nguThandi. Lona uPendo. Nali ibhola lami elikhulu, elibomvu. Ngikhahlela ibhola lami. Likuphi ikepisi lami manje?",
    "Short, correct sentences; ibhola and ikepisi both keep their li-/l- partner words."
   ]
  }
 },
 {
  "level": "A2",
  "title": "U-Ebei nebhasi: telling a story long ago",
  "goal": "Follow and retell a simple story with the far-past forms wa-, ba- and ya-.",
  "can": [
   "Tell what happened long ago: wabona, bafika, yahamba",
   "Say what did not happen: ayizange ifike, abazange bagibele"
  ],
  "words": [
   [
    "ibhasi",
    "bus",
    "n"
   ],
   [
    "esitobhini",
    "at the bus stop, to the bus stop",
    "n"
   ],
   [
    "umshayeli",
    "driver",
    "n"
   ],
   [
    "ngelinye ilanga",
    "one day",
    "phrase"
   ],
   [
    "ngokushesha",
    "quickly, soon",
    "adv"
   ],
   [
    "ekugcineni",
    "at last, in the end",
    "adv"
   ],
   [
    "wabona",
    "he or she saw (long ago)",
    "v"
   ],
   [
    "bafika",
    "they arrived (long ago)",
    "v"
   ],
   [
    "baya",
    "they went (long ago)",
    "v"
   ],
   [
    "wakhathazeka",
    "he or she was worried",
    "v"
   ],
   [
    "wajabula",
    "he or she was happy",
    "v"
   ],
   [
    "ayizange",
    "it did not (with ibhasi)",
    "v"
   ],
   [
    "abazange",
    "they did not (people)",
    "v"
   ],
   [
    "igcwele",
    "it is full (the bus)",
    "v"
   ]
  ],
  "grammar": {
   "title": "The story past: wa-, ba-, ya-",
   "summary": "Stories use a far past with -a- after the subject: U-Ebei wajabula kakhulu (Ebei was very happy).",
   "body": [
    "You already know the recent past with -ile or -e. Stories and things that happened long ago use another past. One person: **wa-**, as in **Wabona abanye abantu abaningi esitobhini** (He saw many other people at the bus stop). Several people: **ba-**, as in **Abanye abantu bafika esitobhini** (Other people arrived at the bus stop).",
    "The beginning still agrees with the noun. **Ibhasi** takes **ya-**: **Ibhasi ebomvu yahamba yaya edolobheni** (The red bus left and went to town). **Ikati** takes **la-**: **Ikati elincane laqala ukukhala** (The little cat began to cry).",
    "For “did not”, use **-zange** and then a second verb ending in **-e**: **Kodwa ibhasi ayizange ifike** (But the bus did not come), **Abazange bagibele** (They did not get in).",
    "Descriptions in the background have a longer beginning, **yayi-** for the bus and **waye-** for a person: **Yayinomsindo omkhulu** (It was very noisy), **Umshayeli wayecasuke kakhulu** (The driver was very annoyed)."
   ],
   "ex": [
    [
     "U-Ebei wajabula kakhulu.",
     "Ebei was very excited."
    ],
    [
     "Abanye abantu bafika esitobhini.",
     "Other people arrived at the bus stop."
    ],
    [
     "Ibhasi ebomvu yahamba yaya edolobheni.",
     "The red bus left for town."
    ],
    [
     "Kodwa ibhasi ayizange ifike.",
     "But the bus did not come."
    ],
    [
     "Abazange bagibele.",
     "They did not get in."
    ],
    [
     "Umshayeli wayecasuke kakhulu.",
     "The driver was very annoyed."
    ]
   ],
   "drills": [
    [
     "Say in Zulu (story past): Ebei was worried.",
     [
      "U-Ebei wakhathazeka."
     ]
    ],
    [
     "Say in Zulu: But the bus did not come.",
     [
      "Kodwa ibhasi ayizange ifike."
     ]
    ],
    [
     "Say in Zulu (story past): Other people arrived at the bus stop.",
     [
      "Abanye abantu bafika esitobhini."
     ]
    ],
    [
     "Say in Zulu: They did not get in.",
     [
      "Abazange bagibele."
     ]
    ],
    [
     "Say in Zulu (story past): At last they reached the river.",
     [
      "Ekugcineni bafika emfuleni."
     ]
    ]
   ],
   "mistake": [
    "Ibhasi wahamba.",
    "Ibhasi yahamba.",
    "Wa- is for one person; ibhasi in this story takes ya-."
   ]
  },
  "dialogue": {
   "title": "A bedtime story",
   "lines": [
    [
     "A",
     "U-Ebei nomama wakhe baya kuphi?",
     "Where did Ebei and his mother go?"
    ],
    [
     "B",
     "Baya esitobhini.",
     "They went to the bus stop."
    ],
    [
     "A",
     "Ibhasi yafika?",
     "Did the bus come?"
    ],
    [
     "B",
     "Cha, ibhasi ayizange ifike. U-Ebei wakhathazeka.",
     "No, the bus did not come. Ebei was worried."
    ],
    [
     "A",
     "Babona izintuli emoyeni?",
     "Did they see dust in the air?"
    ],
    [
     "B",
     "Yebo. Yayiza ibhasi!",
     "Yes. The bus was coming!"
    ],
    [
     "A",
     "Le bhasi yayinkulu?",
     "Was this bus big?"
    ],
    [
     "B",
     "Cha, yayibomvu futhi incane. Kodwa u-Ebei wajabula kakhulu.",
     "No, it was red and small. But Ebei was very happy."
    ]
   ],
   "qs": [
    {
     "q": "Where did Ebei and his mother go?",
     "a": [
      "to the bus stop",
      "the bus stop",
      "bus stop"
     ]
    },
    {
     "q": "What did they see in the air?",
     "a": [
      "dust"
     ]
    },
    {
     "q": "What was the bus like?",
     "a": [
      "red and small",
      "small and red"
     ]
    }
   ]
  },
  "text": {
   "title": "U-Ebei nebhasi",
   "kind": "Story",
   "paras": [
    [
     "U-Ebei nomama wakhe baya esitobhini. Balindela ibhasi enkulu eluhlaza okwesibhakabhaka. Kodwa ibhasi ayizange ifike.",
     "Ebei and his mother walked to the bus stop. They waited for the big blue bus. But the bus did not come."
    ],
    [
     "Abanye abantu bafika esitobhini. Babekhononda ngoba ibhasi yayingasigcinanga isikhathi. U-Ebei wakhathazeka.",
     "Other people arrived at the bus stop. They complained because the bus was late. Ebei was worried."
    ],
    [
     "Babona izintuli emoyeni. Yayiza ibhasi! Le bhasi yayibomvu futhi incane. U-Ebei nomama wakhe bangena kuqala.",
     "They saw dust in the air. The bus was coming! This bus was red and small. Ebei and his mother got in first."
    ]
   ],
   "qs": [
    {
     "q": "What colour was the bus they waited for?",
     "a": [
      "blue"
     ]
    },
    {
     "q": "Why did people complain?",
     "a": [
      "the bus was late",
      "because the bus was late",
      "it was late"
     ]
    },
    {
     "q": "Who got in first?",
     "a": [
      "Ebei and his mother",
      "Ebei and his mum"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell a very simple story about two friends and something they lose and find again. Write 6–8 sentences in the story past.",
   "sub": "Start with Ngelinye ilanga, use wa-, ba-, ya- or la- verbs that match the noun, and say how the story ends.",
   "use": [
    "ngelinye ilanga",
    "ngokushesha"
   ],
   "model": [
    "Ngelinye ilanga inja encane yabona ikati. Abangani ababili baqala badlala ibhola. Ibhola elikhulu elibomvu laphonseka ngale kodonga. Ikati elincane laqala ukukhala. Inja encane yeqela ngale kodonga. Ngokushesha yabe isibuye nalo ibhola. Ikati elincane lajabulela ukuthi ibhola selibuyile. Abangani ababili badlala, badlala.",
    "Each verb agrees with its noun: inja ya-, abangani ba-, ibhola and ikati la-."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ngicela ungiphe …: polite and informal requests",
  "goal": "Ask politely for something, ask permission, and tell a polite request from a blunt order.",
  "can": [
   "Make a polite request with Ngicela u-…-e, as in ngicela ungiphe imilenze",
   "Ask permission with Ngingadlala nawe?",
   "Recognise informal and blunt commands such as Lalela-ke, goba"
  ],
  "words": [
   [
    "ungiphe",
    "(that) you give me",
    "v"
   ],
   [
    "ungibuyisele",
    "(that) you give back to me",
    "v"
   ],
   [
    "ngivumele",
    "let me, allow me",
    "v"
   ],
   [
    "ngingadlala",
    "may I play?",
    "v"
   ],
   [
    "nawe",
    "with you",
    "pron"
   ],
   [
    "ngiyakucela",
    "I beg you",
    "v"
   ],
   [
    "babekazi",
    "aunt (speaking to her)",
    "n"
   ],
   [
    "lalela",
    "listen! (to one person)",
    "v"
   ],
   [
    "goba",
    "bend down! (to one person)",
    "v"
   ],
   [
    "ngizokutshela",
    "I will tell you",
    "v"
   ],
   [
    "nobuhlalu",
    "and the beads",
    "n"
   ],
   [
    "umsindo",
    "noise",
    "n"
   ],
   [
    "imilenze",
    "legs",
    "n"
   ],
   [
    "kuncenga",
    "(he) begged (after a quotation)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite requests and blunt commands",
   "summary": "Put Ngicela before the request and end the verb in -e: Ngicela ungiphe imilenze (Please give me legs).",
   "body": [
    "IsiZulu has no special polite word for “you” to one person, so politeness is in the way you build the sentence. The normal polite request is **Ngicela** + **u-** (you) + verb ending in **-e**: **Maguru, ngicela ungiphe imilenze** (Maguru, please give me some legs). The **ngi** inside **u-ngi-phe** means “me”.",
    "The same pattern asks for your own things back: **Ngicela ungibuyisele isiketi sami kanye nobuhlalu** (Please give me back my skirt and the beads). To ask permission, use **Ngivumele** (let me) or **Nginga-**: **Ngingadlala nawe?** (Can I play with you?).",
    "Naming the person helps too. The child in the story calls her mother **Mama** (an aunt is **Babekazi**) and then asks: **Mama, nami ngicela ungeluke ngifane nothisha** (Mum, please braid my hair too, so that I look like the teacher).",
    "A bare verb is an order. It is informal between equals, and blunt to a stranger: **Lalela-ke, goba ngizokutshela** (Listen then, bend down and I will tell you). An adult can be blunt with a group of children: **Nina zingane ningabangi umsindo ongaka!** (You children mustn’t make so much noise!)."
   ],
   "ex": [
    [
     "\"Maguru, ngicela ungiphe imilenze,\" kuncenga uNyoka.",
     "\"Maguru, please give me some legs,\" Snake begged."
    ],
    [
     "“Ngicela ungibuyisele isiketi sami kanye nobuhlalu ,” kusho uNonkungu.",
     "\"Please give me back my skirt and my beads,\" asked Nonkungu."
    ],
    [
     "Mama, nami ngicela ungeluke ngifane nothisha.",
     "Mom, please would you braid my hair like my teacher's?"
    ],
    [
     "Ngingadlala nawe?",
     "Can I play with you?"
    ],
    [
     "\"Lalela-ke, goba ngizokutshela,\" kuphendula itshe.",
     "\"Bend down and I will tell you,\" said the stone."
    ],
    [
     "Nina zingane ningabangi umsindo ongaka!",
     "You children mustn’t make so much noise!"
    ]
   ],
   "drills": [
    [
     "Say politely in Zulu: Please give me legs. (one person)",
     [
      "Ngicela ungiphe imilenze."
     ]
    ],
    [
     "Say politely in Zulu: Please give me back my skirt. (one person)",
     [
      "Ngicela ungibuyisele isiketi sami."
     ]
    ],
    [
     "Ask in Zulu: Can I play with you?",
     [
      "Ngingadlala nawe?"
     ]
    ],
    [
     "Say in Zulu, scolding several children: You children mustn’t make so much noise!",
     [
      "Nina zingane ningabangi umsindo ongaka!"
     ]
    ],
    [
     "Say politely in Zulu: Please give me water. (one person)",
     [
      "Ngicela ungiphe amanzi."
     ]
    ]
   ],
   "mistake": [
    "Ngicela ungipha amanzi.",
    "Ngicela ungiphe amanzi.",
    "After Ngicela the verb ends in -e."
   ]
  },
  "dialogue": {
   "title": "At my aunt’s house",
   "lines": [
    [
     "A",
     "Babekazi, ngicela ungiphe amanzi.",
     "Aunt, please give me some water."
    ],
    [
     "B",
     "Yebo. Ufuna isinkwa futhi?",
     "Yes. Do you want bread too?"
    ],
    [
     "A",
     "Yebo, babekazi. Ngiyabonga.",
     "Yes, aunt. Thank you."
    ],
    [
     "C",
     "Woza! Masihambe!",
     "Come on! Let’s go!"
    ],
    [
     "A",
     "Babekazi, ngicela ukuhamba.",
     "Aunt, may I go, please?"
    ],
    [
     "B",
     "Yebo, hamba kahle.",
     "Yes, go well."
    ],
    [
     "C",
     "Likuphi ibhola?",
     "Where is the ball?"
    ],
    [
     "A",
     "Nali! Woza!",
     "Here it is! Come on!"
    ]
   ],
   "qs": [
    {
     "q": "What does the child ask the aunt for first?",
     "a": [
      "water"
     ]
    },
    {
     "q": "How does the friend talk: politely or informally?",
     "a": [
      "informally",
      "informal"
     ]
    },
    {
     "q": "Which word does the child use to ask permission to go?",
     "a": [
      "ngicela"
     ]
    }
   ]
  },
  "text": {
   "title": "UNyoka nemilenze",
   "kind": "Story",
   "paras": [
    [
     "Abantu kuphela ababenemilenze ngoba uMaguru wayebaphile yona. Ngelinye ilanga uMaguru wanquma ukupha zonke izilwane imilenze.",
     "Only human beings had legs because Maguru had given legs to humans. One day, Maguru decided to give legs to every animal."
    ],
    [
     "UMaguru wanika uShongololo yonke imilenze esele. Maduze nje emva kokuhamba kukaShongololo, kwafika uNyoka emzini kaMaguru. \"Maguru, ngicela ungiphe imilenze,\" kuncenga uNyoka.",
     "Maguru gave all the remaining legs to Millipede. As soon as Millipede had left, the snake came to Maguru's house. \"Maguru, please give me some legs,\" Snake begged."
    ],
    [
     "UMaguru wacinga endlini yakhe ukubona ukuthi ayikho yini imilenze esele. UNyoka wahuquzela wabuyela ekhaya engenayo imilenze.",
     "Maguru checked in his house to see whether there were any legs remaining. Snake had to crawl back home without legs."
    ]
   ],
   "qs": [
    {
     "q": "Who had legs at the beginning?",
     "a": [
      "people",
      "human beings",
      "humans",
      "only people"
     ]
    },
    {
     "q": "Is Snake’s request polite or blunt?",
     "a": [
      "polite"
     ]
    },
    {
     "q": "How did Snake go home?",
     "a": [
      "crawling",
      "without legs",
      "he crawled",
      "he crawled home without legs"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are eating at your aunt’s house. Address her and ask her for some water.",
    "criteria": [
     "Addresses her as Babekazi, not with a bare “you”",
     "Uses Ngicela with the verb ending in -e"
    ],
    "model": [
     "Babekazi, ngicela ungiphe amanzi.",
     "Aunt, please give me some water."
    ],
    "evidence": [
     "\"Maguru, ngicela ungiphe imilenze,\" kuncenga uNyoka.",
     "\"Maguru, please give me some legs,\" Snake begged."
    ]
   },
   {
    "prompt": "You are looking after a group of young children at home and they are far too loud. Tell them firmly to stop.",
    "criteria": [
     "Speaks to several children with Nina zingane",
     "Gives a direct negative command, without Ngicela"
    ],
    "model": [
     "Nina zingane ningabangi umsindo ongaka!",
     "You children mustn’t make so much noise!"
    ],
    "evidence": [
     "Nina zingane ningabangi umsindo ongaka!",
     "You children mustn’t make so much noise!"
    ]
   },
   {
    "prompt": "A woman you do not know well borrowed your skirt and still has it. Ask her politely to give it back to you.",
    "criteria": [
     "Opens with Ngicela, not a bare command",
     "Uses ungibuyisele with the ending -e",
     "Names the thing: isiketi sami"
    ],
    "model": [
     "Ngicela ungibuyisele isiketi sami.",
     "Please give me back my skirt."
    ],
    "evidence": [
     "“Ngicela ungibuyisele isiketi sami kanye nobuhlalu ,” kusho uNonkungu.",
     "\"Please give me back my skirt and my beads,\" asked Nonkungu."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Ukuze, ukuyo-, -zo-: saying what something is for",
  "goal": "Explain the purpose of an action: so that, in order to, go to do, come to do.",
  "can": [
   "Give a purpose with ukuze + a verb in -e: ukuze sizipholise",
   "Say go to do something with -yo-: behlela emfuleni ukuyobhukuda",
   "Say come to do something with -zo-: ayeza ukuzokweba izinkomo"
  ],
  "words": [
   [
    "ukuze",
    "so that, in order that",
    "conj"
   ],
   [
    "sizipholise",
    "(so that) we cool ourselves",
    "v"
   ],
   [
    "sikwazi",
    "(so that) it can; (so that) we can",
    "v"
   ],
   [
    "ukuyobhukuda",
    "to go and swim",
    "v"
   ],
   [
    "ayotheza",
    "(they) to go and gather firewood",
    "v"
   ],
   [
    "bayocasha",
    "and (they) went to hide",
    "v"
   ],
   [
    "ukuzokweba",
    "to come and steal",
    "v"
   ],
   [
    "emfuleni",
    "to the river, in the river",
    "n"
   ],
   [
    "emakethe",
    "to the market, at the market",
    "n"
   ],
   [
    "athengise",
    "(that) he sell",
    "v"
   ],
   [
    "izithelo",
    "fruit",
    "n"
   ],
   [
    "ngamanzi",
    "with water",
    "n"
   ],
   [
    "waduka",
    "she got lost",
    "v"
   ],
   [
    "ebumnyameni",
    "in the dark",
    "n"
   ],
   [
    "umgexo",
    "necklace",
    "n"
   ],
   [
    "baphuthuma",
    "they hurried",
    "v"
   ]
  ],
  "grammar": {
   "title": "Purpose: ukuze, -yo- and -zo-",
   "summary": "Ukuze is followed by a subject and a verb in -e: safaka izinyawo zethu emfuleni ukuze sizipholise (we put our feet in the river to cool off).",
   "body": [
    "**Ukuze** means “so that”. The verb after it has its own subject and normally ends in **-e**: **Ngokushesha safaka izinyawo zethu emfuleni ukuze sizipholise**. In **si-zi-pholis-e**, **si-** is “we” and **-zi-** is “ourselves”.",
    "A few verbs, such as **-kwazi** (be able), keep their final vowel after ukuze: **Isilwane ngasinye sasifuna imilenze ukuze sikwazi ukuhamba nokugijima** (Each animal wanted legs so that it could walk and run). Here **si-** agrees with **isilwane**, not with “we”.",
    "If you go somewhere else to do something, put **-yo-** before the verb: **base behlela emfuleni ukuyobhukuda** (and they went down to the river to swim), **babaleka bayocasha** (they ran away and hid).",
    "If someone comes here to do it, use **-zo-**: **Amadoda ayeza ukuzokweba izinkomo** (Men are coming to steal the cattle). This is the same -zo- that you know from the future.",
    "**Ukuba** + a verb in **-e** also gives a purpose: **waya emakethe ukuba athengise izithelo zakhe** (he went to the market to sell his fruit)."
   ],
   "ex": [
    [
     "Ngokushesha safaka izinyawo zethu emfuleni ukuze sizipholise.",
     "We put our feet in the river to cool off."
    ],
    [
     "Isilwane ngasinye sasifuna imilenze ukuze sikwazi ukuhamba nokugijima.",
     "Each animal wanted to have legs so that it could walk and run."
    ],
    [
     "Ilanga lalishisa kakhulu base behlela emfuleni ukuyobhukuda.",
     "It was a hot day so they went down to the river to swim."
    ],
    [
     "UTingi nogogo wakhe babaleka bayocasha.",
     "Tingi and his grandmother ran away and hid."
    ],
    [
     "uAnansi waya emakethe ukuba athengise izithelo zakhe nemifino .",
     "Anansi went to the market to sell his fruit and vegetables."
    ],
    [
     "Amadoda ayeza ukuzokweba izinkomo ashise nendawo yethu!",
     "Men are coming to steal our cattle and burn our village!"
    ]
   ],
   "drills": [
    [
     "Say in Zulu (story past, start with “we put”): We put our feet in the river to cool off.",
     [
      "Safaka izinyawo zethu emfuleni ukuze sizipholise."
     ]
    ],
    [
     "Complete with “so that it can walk”: Isilwane sasifuna imilenze ukuze …",
     [
      "sikwazi ukuhamba",
      "Isilwane sasifuna imilenze ukuze sikwazi ukuhamba."
     ]
    ],
    [
     "Say in Zulu (story past): Tingi and his grandmother ran away and hid.",
     [
      "UTingi nogogo wakhe babaleka bayocasha."
     ]
    ],
    [
     "Say in one word: to go and swim",
     [
      "ukuyobhukuda"
     ]
    ],
    [
     "Say in Zulu: Let’s go and look for something to eat.",
     [
      "Masihambe siyofuna into esizoyidla."
     ]
    ]
   ],
   "mistake": [
    "ukuze sizipholisa",
    "ukuze sizipholise",
    "After ukuze the verb takes the ending -e."
   ]
  },
  "dialogue": {
   "title": "Masihambe!",
   "lines": [
    [
     "A",
     "Masihambe siyofuna into esizoyidla.",
     "Let’s go and look for something to eat."
    ],
    [
     "B",
     "Kuphi?",
     "Where?"
    ],
    [
     "A",
     "Emakethe. Ngifuna ukuthenga izithelo.",
     "To the market. I want to buy fruit."
    ],
    [
     "B",
     "Mina ngifuna ukuya emfuleni ukuyobhukuda.",
     "Me, I want to go to the river to swim."
    ],
    [
     "A",
     "Kungani?",
     "Why?"
    ],
    [
     "B",
     "Ngoba namuhla kuyashisa.",
     "Because it’s hot today."
    ],
    [
     "A",
     "Masihambe emakethe kuqala, ukuze sikwazi ukudla emfuleni.",
     "Let’s go to the market first, so that we can eat at the river."
    ],
    [
     "B",
     "Yebo, masihambe!",
     "Yes, let’s go!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want to buy?",
     "a": [
      "fruit"
     ]
    },
    {
     "q": "Why does B want to go to the river?",
     "a": [
      "to swim",
      "to swim because it is hot",
      "it is hot"
     ]
    },
    {
     "q": "Where do they go first?",
     "a": [
      "to the market",
      "the market",
      "market"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell a story in which people go somewhere for a purpose and something goes wrong on the way home. Write 80–100 words.",
   "sub": "Say why they went (ukuze, ukuyo- or -yo-), what they did there, what went wrong and how it ended, in the story past.",
   "use": [
    "ukuyobhukuda",
    "waduka",
    "baphuthuma"
   ],
   "model": [
    "Emandulo amantombazane amathathu ahamba ayotheza. Ilanga lalishisa kakhulu base behlela emfuleni ukuyobhukuda. Badlala, bethelana ngamanzi ngesikhathi bebhukuda. Kusenjalo babona ukuthi isikhathi sase sihambile. Baphuthuma bephindela emakhaya. Endleleni uNozibele wabona ukuthi umgexo wakhe awukho. Ngakho uNozibele waphindela yedwa emfuleni ukuze athole umgexo wakhe. Wawuthola umgexo wakhe waphuthuma ephindela ekhaya. Kodwa endleleni waduka ebumnyameni. UNozibele waqala ukwesaba. Buqamama wabona ukukhanya okwakuqhamuka endlini. Waya kuleyo ndawo ukuze athole usizo. Abantu bendawo bamnika amanzi nokudla. Ekugcineni uNozibele wabuyela ekhaya. Abazali bakhe babemthanda kakhulu. Kusukela ngalelo langa uNozibele akaphindanga wahamba yedwa ebusuku.",
    "Gives a purpose at each turning point (ayotheza, ukuyobhukuda, ukuze athole) and keeps the story past throughout."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kuyatuseka ukuthi … or angithi?: formal and informal register",
  "goal": "Choose between the impersonal language of an office or notice and the direct language of friends, and switch within one scene.",
  "can": [
   "Give formal advice with Kuyatuseka ukuthi + a verb in -e",
   "Reassure the public with Qinisekani ukuthi …",
   "Use and recognise informal angithi?, kanti and anginandaba"
  ],
  "words": [
   [
    "kuyatuseka",
    "it is advisable (formal)",
    "v"
   ],
   [
    "ithikithi",
    "ticket",
    "n"
   ],
   [
    "ezinsukwini ezimbalwa",
    "within a few days",
    "phrase"
   ],
   [
    "qinisekani",
    "be assured! (to several people)",
    "v"
   ],
   [
    "udaba",
    "matter, case",
    "n"
   ],
   [
    "lubucayi",
    "it is serious, delicate (udaba)",
    "adj"
   ],
   [
    "ngiyaxolisa",
    "I am sorry, I apologise",
    "phrase"
   ],
   [
    "abazimisele",
    "who are willing",
    "v"
   ],
   [
    "ukungisekela",
    "to support me",
    "v"
   ],
   [
    "angithi",
    "isn’t it? right? (informal)",
    "particle"
   ],
   [
    "lokhuya",
    "that thing over there, that",
    "pron"
   ],
   [
    "kanti",
    "so after all! (informal surprise); whereas",
    "conj"
   ],
   [
    "ubusiqola",
    "you were cheating us",
    "v"
   ],
   [
    "anginandaba",
    "I don’t care (informal)",
    "phrase"
   ],
   [
    "engikushoyo",
    "what I am saying",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: advice, reassurance and tags",
   "summary": "An office writes Kuyatuseka ukuthi uthenge ithikithi (It is advisable to buy a ticket); a friend checks with angithi? (right?).",
   "body": [
    "Formal language hides the speaker. Nobody says “I advise”; the verb starts with the impersonal **ku-**: **kuyatuseka ukuthi uthenge ithikithi ezinsukwini ezimbalwa ngaphambili** (it is advisable to buy a ticket a few days in advance). After **ukuthi** the advised action ends in **-e**: **uthenge**.",
    "An official speaking to the public uses complete sentences and a plural command in **-ni**: **Lolu daba lubucayi. Qinisekani ukuthi uhlelo lwethu lusebenza kahle …** (This case is serious. Rest assured that our system is working well …). Public thanks are equally complete: **Ngiyajabula ukuthi kunabantu abazimisele ukungisekela** (I am happy that there are people willing to support me).",
    "Friends speak directly to **you** and ask for agreement with the tag **angithi?**: **Ubufuna ngenze lokhuya, angithi?** (You wanted me to do that, didn’t you?). The word **lokhuya** points to something both people already know about, so it needs a shared situation.",
    "**Kanti** at the end of an exclamation shows that you have just found something out: **Ubusiqola kanti!** (So you’ve been cheating us!). It accuses the person openly, as **anginandaba** (I don’t care) openly refuses to be impressed. Keep both out of an office or a letter.",
    "**Nje** (just) makes a statement sound plain and personal: **Engikushoyo nje kubantu ngukuthi siphathe ngendlela esikuphatha ngayo** (All I say to people is, treat us the way we treat you)."
   ],
   "ex": [
    [
     "Njengoba amabhasi esifunda ngokuvamile egcwala, kuyatuseka ukuthi uthenge ithikithi ezinsukwini ezimbalwa ngaphambili.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ],
    [
     "Waqhubeka ngokuthi, “Lolu daba lubucayi. Qinisekani ukuthi uhlelo lwethu lusebenza kahle ngendlela okumelwe lusebenze ngayo.”",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ],
    [
     "Ngiyajabula ukuthi kunabantu abazimisele ukungisekela.",
     "I am happy that there are people willing to support me."
    ],
    [
     "Ubufuna ngenze lokhuya, angithi?",
     "You wanted me to do that, didn't you?"
    ],
    [
     "Ubusiqola kanti!",
     "You've been cheating us!"
    ],
    [
     "Engikushoyo nje kubantu ngukuthi siphathe ngendlela esikuphatha ngayo.",
     "All I say to people is you treat us the way we treat you."
    ]
   ],
   "drills": [
    [
     "Write for a formal notice: It is advisable to buy a ticket a few days in advance. (start with Kuyatuseka)",
     [
      "Kuyatuseka ukuthi uthenge ithikithi ezinsukwini ezimbalwa ngaphambili."
     ]
    ],
    [
     "Say informally to a friend: You wanted me to do that, didn’t you?",
     [
      "Ubufuna ngenze lokhuya, angithi?"
     ]
    ],
    [
     "Say as an official to the public: Be assured that our system is working well.",
     [
      "Qinisekani ukuthi uhlelo lwethu lusebenza kahle."
     ]
    ],
    [
     "Say as an accusation to someone you know: So you’ve been cheating us!",
     [
      "Ubusiqola kanti!"
     ]
    ],
    [
     "Say in a public statement: I am happy that there are people willing to support me.",
     [
      "Ngiyajabula ukuthi kunabantu abazimisele ukungisekela."
     ]
    ]
   ],
   "mistake": [
    "Kuyatuseka ukuthi uthenga ithikithi.",
    "Kuyatuseka ukuthi uthenge ithikithi.",
    "Advice after Kuyatuseka ukuthi needs the ending -e."
   ]
  },
  "dialogue": {
   "title": "At the ticket office, then outside",
   "lines": [
    [
     "Clerk",
     "Sawubona. Ngingakusiza ngani?",
     "Good day. How can I help you?"
    ],
    [
     "Thandi",
     "Sawubona. Ngicela ithikithi lokuya eGoli.",
     "Good day. I would like a ticket to Johannesburg, please."
    ],
    [
     "Clerk",
     "Ngiyaxolisa, ibhasi igcwele. Kuyatuseka ukuthi uthenge ithikithi ezinsukwini ezimbalwa ngaphambili.",
     "I am sorry, the bus is full. It is advisable to buy a ticket a few days in advance."
    ],
    [
     "Thandi",
     "Ngiyabonga.",
     "Thank you."
    ],
    [
     "Jabu",
     "Wena ubukuphi? Uthole ithikithi, angithi?",
     "Where were you? You got a ticket, right?"
    ],
    [
     "Thandi",
     "Cha. Ibhasi igcwele.",
     "No. The bus is full."
    ],
    [
     "Jabu",
     "Anginandaba! Masihambe ngetekisi!",
     "I don’t care! Let’s go by taxi!"
    ]
   ],
   "qs": [
    {
     "q": "Why is there no ticket?",
     "a": [
      "the bus is full",
      "because the bus is full",
      "bus is full"
     ]
    },
    {
     "q": "What does the clerk advise?",
     "a": [
      "to buy a ticket a few days in advance",
      "buy a ticket a few days in advance",
      "buy in advance"
     ]
    },
    {
     "q": "Which word shows that Jabu expects the answer yes?",
     "a": [
      "angithi"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work for a bus company and are writing the notice that will hang at the station. Advise passengers to buy a ticket a few days ahead.",
    "criteria": [
     "Uses impersonal Kuyatuseka ukuthi, not a personal order",
     "Verb after ukuthi ends in -e",
     "No angithi, kanti or nje"
    ],
    "model": [
     "Kuyatuseka ukuthi uthenge ithikithi ezinsukwini ezimbalwa ngaphambili.",
     "It is advisable to buy a ticket a few days in advance."
    ],
    "evidence": [
     "Njengoba amabhasi esifunda ngokuvamile egcwala, kuyatuseka ukuthi uthenge ithikithi ezinsukwini ezimbalwa ngaphambili.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ]
   },
   {
    "prompt": "A close friend looks surprised at what you have done for him. Remind him casually that he wanted you to do it.",
    "criteria": [
     "Speaks directly to the friend with ubu- (you were)",
     "Ends with the informal tag angithi?"
    ],
    "model": [
     "Ubufuna ngenze lokhuya, angithi?",
     "You wanted me to do that, didn’t you?"
    ],
    "evidence": [
     "Ubufuna ngenze lokhuya, angithi?",
     "You wanted me to do that, didn't you?"
    ]
   },
   {
    "prompt": "You are the spokesperson of a hospital at a press conference. Say that the matter is serious and assure the public that your system is working well.",
    "criteria": [
     "Uses complete, neutral sentences",
     "Addresses the public with the plural Qinisekani",
     "Avoids informal tags such as angithi"
    ],
    "model": [
     "Lolu daba lubucayi. Qinisekani ukuthi uhlelo lwethu lusebenza kahle.",
     "This matter is serious. Be assured that our system is working well."
    ],
    "evidence": [
     "Waqhubeka ngokuthi, “Lolu daba lubucayi. Qinisekani ukuthi uhlelo lwethu lusebenza kahle ngendlela okumelwe lusebenze ngayo.”",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Yize, naphezu kwe-, ngisho noma: although and despite",
  "goal": "Set one fact against another in a story, a news report and a product review.",
  "can": [
   "Join a fact and an unexpected result with yize or nakuba",
   "Use naphezu kwa- before a noun: naphezu kwezinsolo",
   "Say even if or even when with ngisho noma"
  ],
  "words": [
   [
    "yize",
    "although, even though",
    "conj"
   ],
   [
    "naphezu",
    "in spite (of), with kwa-",
    "prep"
   ],
   [
    "kwezinsolo",
    "of the accusations (after naphezu)",
    "n"
   ],
   [
    "ngisho noma",
    "even if, even when",
    "conj"
   ],
   [
    "isikebhe",
    "boat",
    "n"
   ],
   [
    "wagwedla",
    "he rowed",
    "v"
   ],
   [
    "wabaweza",
    "he took them across",
    "v"
   ],
   [
    "sasisibi",
    "it was bad (isimo sezulu)",
    "v"
   ],
   [
    "abasubathi",
    "athletes",
    "n"
   ],
   [
    "umkhiqizo",
    "product",
    "n"
   ],
   [
    "izinzuzo",
    "benefits, gains",
    "n"
   ],
   [
    "zangempela",
    "real (izinzuzo)",
    "adj"
   ],
   [
    "ngenkathi",
    "while, when",
    "conj"
   ],
   [
    "akekho",
    "there is nobody; he or she is not there",
    "phrase"
   ],
   [
    "okwesikhashana",
    "temporarily",
    "adv"
   ],
   [
    "asiguquki",
    "it does not change (isimo)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Concession with yize, nakuba, naphezu and ngisho noma",
   "summary": "Yize introduces the fact that should have stopped something: wabaweza, yize isimo sezulu sasisibi (he took them across although the weather was bad).",
   "body": [
    "**Yize** and **nakuba** both mean “although” and are followed by a whole clause. The clause can come second: **Wavuma wagwedla isikebhe wabaweza, yize isimo sezulu sasisibi** (He agreed to row them across although the weather was bad).",
    "The clause can also come first, with a comma after it: **Nakuba bekunabantu abathathu phakathi kwendlu ngenkathi imoto iyishayisa, akekho kubo olimele** (Although there were three people in the house when the car hit it, none of them was hurt).",
    "Before a noun, not a clause, use **naphezu** with **kwa-**. Kwa- joins the noun that follows: kwa- + izinsolo gives **kwezinsolo**. **Naphezu kwezinsolo, uMa waphumelela …** (Despite these accusations, Ma won …).",
    "**Ngisho noma** means “even if” or “even when”: **Abasubathi bangazizwa sengathi bathanda umkhiqizo ngisho noma ungenazo izinzuzo zangempela** (Athletes may feel that they prefer a product even when it has no real benefits). The negative after it is **-nge-**: **u-nge-nazo**, not “awunazo”."
   ],
   "ex": [
    [
     "Wavuma wagwedla isikebhe wabaweza, yize isimo sezulu sasisibi.",
     "He agreed to row them across the river in spite of the weather."
    ],
    [
     "Nakuba bekunabantu abathathu phakathi kwendlu ngenkathi imoto iyishayisa, akekho kubo olimele.",
     "Although three people were inside the house when the car impacted it, none of them were hurt."
    ],
    [
     "Naphezu kwezinsolo, uMa waphumelela enkundleni yokukhankasela ubudlelwane obuseduze nezwekazi laseShayina.",
     "Despite these accusations, Ma won handily on a platform advocating closer ties with the Chinese mainland."
    ],
    [
     "Abasubathi bangazizwa sengathi bathanda umkhiqizo ngisho noma ungenazo izinzuzo zangempela.",
     "Athletes may feel that they prefer a product even when it provides no real benefits."
    ],
    [
     "Nakuba isimo sawo esingokoqobo singashintsha, isimo sawo samakhemikhali asiguquki.",
     "Although its physical state may change, its chemical state remains the same."
    ]
   ],
   "drills": [
    [
     "Say in Zulu, ending the sentence “Wabaweza, …”: He took them across, although the weather was bad. (use yize)",
     [
      "Wabaweza, yize isimo sezulu sasisibi."
     ]
    ],
    [
     "Write in two words: despite the accusations",
     [
      "naphezu kwezinsolo"
     ]
    ],
    [
     "Complete with “none of them was hurt”: Nakuba bekunabantu abathathu phakathi kwendlu, …",
     [
      "akekho kubo olimele",
      "Nakuba bekunabantu abathathu phakathi kwendlu, akekho kubo olimele."
     ]
    ],
    [
     "Write in two words: even if, even when",
     [
      "ngisho noma"
     ]
    ],
    [
     "Say about a product (umkhiqizo), with “even if”: even if it has no real benefits",
     [
      "ngisho noma ungenazo izinzuzo zangempela"
     ]
    ]
   ],
   "mistake": [
    "naphezu izinsolo",
    "naphezu kwezinsolo",
    "Naphezu needs kwa-, which joins the noun: kwa- + izinsolo = kwezinsolo."
   ]
  },
  "dialogue": {
   "title": "News of an accident",
   "lines": [
    [
     "A",
     "Uzifundile izindaba namuhla? Kukhona ingozi eyenzeke endlini.",
     "Have you read the news today? There is an accident that happened at a house."
    ],
    [
     "B",
     "Ulimele umuntu?",
     "Was anybody hurt?"
    ],
    [
     "A",
     "Nakuba bekunabantu abathathu phakathi kwendlu, akekho kubo olimele.",
     "Although there were three people inside the house, none of them was hurt."
    ],
    [
     "B",
     "Kanti umshayeli?",
     "And the driver?"
    ],
    [
     "A",
     "Umshayeli uthole izingozi ezimbi ekhanda.",
     "The driver got serious injuries to the head."
    ],
    [
     "B",
     "Kanti umgwaqo?",
     "And the road?"
    ],
    [
     "A",
     "Umgwaqo wavalwa okwesikhashana.",
     "The road was closed temporarily."
    ]
   ],
   "qs": [
    {
     "q": "How many people were in the house?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "Who was hurt?",
     "a": [
      "the driver",
      "driver"
     ]
    },
    {
     "q": "Was the road closed for good?",
     "a": [
      "no",
      "no, temporarily",
      "temporarily"
     ]
    }
   ]
  },
  "text": {
   "title": "Imoto ishayisa indlu",
   "kind": "Article",
   "paras": [
    [
     "Nakuba bekunabantu abathathu phakathi kwendlu ngenkathi imoto iyishayisa, akekho kubo olimele.",
     "Although three people were inside the house when the car impacted it, none of them were hurt."
    ],
    [
     "Noma kunjalo, umshayeli uthole izingozi ezimbi ekhanda.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Umgwaqo lapho inhlekelele yenzeka khona wavalwa okwesikhashana ngesikhathi izisebenzi zezimo eziphuthumayo zikhulula umshayeli kuyi-Audi TT ebomvu.",
     "The road where the crash happened was temporarily closed while emergency services freed the driver from the red Audi TT."
    ]
   ],
   "qs": [
    {
     "q": "Was anyone in the house hurt?",
     "a": [
      "no",
      "nobody",
      "none of them"
     ]
    },
    {
     "q": "Where was the driver injured?",
     "a": [
      "the head",
      "head",
      "in the head"
     ]
    },
    {
     "q": "What colour was the car?",
     "a": [
      "red"
     ]
    },
    {
     "q": "Why was the road closed?",
     "a": [
      "to free the driver",
      "while emergency services freed the driver",
      "emergency workers freed the driver"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Yingakho, kangangokuba, ngenxa yokuthi: cause and effect",
  "goal": "Link causes and results across several sentences and explain why something is the way it is.",
  "can": [
   "Give a result with ngakho and yingakho",
   "Say so … that with kangangokuba",
   "Give a cause with ngenxa ya- + noun or ngenxa yokuthi + clause"
  ],
  "words": [
   [
    "yingakho",
    "that is why",
    "conj"
   ],
   [
    "kangangokuba",
    "so much that, to the point that",
    "conj"
   ],
   [
    "ngenxa yokuthi",
    "because, owing to the fact that",
    "conj"
   ],
   [
    "amahlathi",
    "forests",
    "n"
   ],
   [
    "izingodo",
    "timber, logs",
    "n"
   ],
   [
    "zazibiza",
    "they were expensive (izingodo)",
    "v"
   ],
   [
    "baphoqeleka",
    "they are forced",
    "v"
   ],
   [
    "ukuvuza",
    "leaking, a leak",
    "n"
   ],
   [
    "kwegesi",
    "of gas",
    "n"
   ],
   [
    "liqhumile",
    "it exploded (ifulethi)",
    "v"
   ],
   [
    "babekhononda",
    "they were complaining",
    "v"
   ],
   [
    "imindeni",
    "families",
    "n"
   ],
   [
    "umgede",
    "cave",
    "n"
   ],
   [
    "izimfene",
    "baboons",
    "n"
   ],
   [
    "izitha",
    "enemies",
    "n"
   ],
   [
    "iphunga",
    "smell",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and result: ngakho, yingakho, kangangokuba, ngenxa",
   "summary": "Yingakho points back to a cause: Le nkomo iyakwazi ukulwa, yingakho ezinye izinkomo ziyiyeke iyodwa (This cow can fight; that is why the others leave it alone).",
   "body": [
    "**Ngakho** (so) moves forward from a cause to its result: **Ayengekho amahlathi amakhulu ezweni laseKhanani, ngakho izingodo zazibiza kakhulu** (There were no large forests in Canaan, so wood was very expensive).",
    "**Yingakho** (that is why) is stronger: it presents the first statement as the explanation. **Le nkomo iyakwazi ukulwa, yingakho ezinye izinkomo ziyiyeke iyodwa**. It can also open the last sentence of a story: **Yingakho nje nanamuhla izimfene zingaphili njengesizwe sezimfene …** (That is why even today baboons do not live as a baboon nation …). The verb after it here is the dependent form: the negative is **zingaphili**, not “aziphili”.",
    "**Kangangokuba** gives the result of a high degree: **Wenza imali kangangokuba waze wagcwalisa ubhasikidi omkhulu ngayo!** (He made so much money that he filled a big basket with it!).",
    "**Ngenxa** needs a link. Before a noun the link agrees like a possessive: **ngenxa yokuvuza kwegesi** (because of a gas leak). Before a whole clause it is **ngenxa yokuthi**: **Ngenxa yokuthi abantu abadala abaningi sebedlule emhlabeni, abantu abasebasha … baphoqeleka ukuthi baphathe imizi** (Because many adults have passed away, young people are forced to run households)."
   ],
   "ex": [
    [
     "Ayengekho amahlathi amakhulu ezweni laseKhanani, ngakho izingodo zazibiza kakhulu.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Le nkomo iyakwazi ukulwa, yingakho ezinye izinkomo ziyiyeke iyodwa.",
     "This cow is a great fighter, so the other cows leave it alone."
    ],
    [
     "Wenza imali kangangokuba waze wagcwalisa ubhasikidi omkhulu ngayo!",
     "He made so much money that he filled a big basket with it!"
    ],
    [
     "Ngenxa yokuthi abantu abadala abaningi sebedlule emhlabeni, abantu abasebasha ngisho nezingane imbala baphoqeleka ukuthi baphathe imizi.",
     "Because so many adults have passed away, young people and even children are forced to head up households."
    ],
    [
     "Ngokwemibiko, ifulethi eMacbeth Street liqhumile ngenxa yokuvuza kwegesi.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Babekhononda ngoba ibhasi yayingasigcinanga isikhathi.",
     "They complained because the bus was late."
    ]
   ],
   "drills": [
    [
     "Say in Zulu (story past): There were no big forests, so timber was very expensive.",
     [
      "Ayengekho amahlathi amakhulu, ngakho izingodo zazibiza kakhulu."
     ]
    ],
    [
     "Write in three words: because of a gas leak",
     [
      "ngenxa yokuvuza kwegesi"
     ]
    ],
    [
     "Join with “that is why”: Le nkomo iyakwazi ukulwa, … ezinye izinkomo ziyiyeke iyodwa.",
     [
      "yingakho",
      "Le nkomo iyakwazi ukulwa, yingakho ezinye izinkomo ziyiyeke iyodwa."
     ]
    ],
    [
     "Fill in “so much that”: Wenza imali … waze wagcwalisa ubhasikidi omkhulu ngayo!",
     [
      "kangangokuba",
      "Wenza imali kangangokuba waze wagcwalisa ubhasikidi omkhulu ngayo!"
     ]
    ],
    [
     "Say in Zulu (story past): They were complaining because the bus was late.",
     [
      "Babekhononda ngoba ibhasi yayingasigcinanga isikhathi."
     ]
    ]
   ],
   "mistake": [
    "ngenxa ukuvuza kwegesi",
    "ngenxa yokuvuza kwegesi",
    "Ngenxa is linked to the next noun with ya-: ya- + ukuvuza = yokuvuza."
   ]
  },
  "dialogue": {
   "title": "Why are they enemies?",
   "lines": [
    [
     "A",
     "Kungani le nkomo idla yodwa?",
     "Why does this cow eat alone?"
    ],
    [
     "B",
     "Iyakwazi ukulwa, yingakho ezinye izinkomo ziyiyeke iyodwa.",
     "It can fight; that is why the other cows leave it alone."
    ],
    [
     "A",
     "Kanti uNkukhu noShongololo? Babengabangani, angithi?",
     "And Chicken and Millipede? They were friends, weren’t they?"
    ],
    [
     "B",
     "Yebo, kodwa babehlala bencintisana.",
     "Yes, but they were always competing."
    ],
    [
     "A",
     "Kwenzekani?",
     "What happened?"
    ],
    [
     "B",
     "UNkukhu kwamthukuthelisa ukuthi uhluliwe. Kusukela ngalelo langa baba yizitha.",
     "Chicken was furious that she had lost. From that day they became enemies."
    ],
    [
     "A",
     "Ngenxa yomdlalo?",
     "Because of a game?"
    ],
    [
     "B",
     "Yebo, ngenxa yomdlalo!",
     "Yes, because of a game!"
    ]
   ],
   "qs": [
    {
     "q": "Why does the cow eat alone?",
     "a": [
      "it can fight",
      "the other cows leave it alone",
      "because it can fight",
      "it is a fighter"
     ]
    },
    {
     "q": "What made Chicken angry?",
     "a": [
      "losing",
      "she lost",
      "that she lost"
     ]
    },
    {
     "q": "What caused the quarrel?",
     "a": [
      "a game",
      "game",
      "a football game",
      "football"
     ]
    }
   ]
  },
  "text": {
   "title": "Yingakho izimfene …",
   "kind": "Story",
   "paras": [
    [
     "Kwakungasesiyo indawo ephephile neze; kodwa ke babengayaphi? Eminye imindeni yabona ukuthi bahlezi kahle laba abahlala entabeni. Umndeni ngamunye wathola umgede, abafika bahlala kuwo bathokomala futhi baphepha.",
     "It was not a good place to live any longer, but where could the people go? Other families noticed how well the hill family lived. Each family found a cave to live in, and felt warm and secure."
    ],
    [
     "Ngokushesha izingane zabe sezikwazi ukugibela amatshe, nokukha izithelo ezihlahleni. Kodwa babesakhumbula ukuthi babengabantu.",
     "Soon the children became very quick at climbing rocks, and finding fruit in the trees. They still remembered that they had been people."
    ],
    [
     "Yingakho nje nanamuhla izimfene zingaphili njengesizwe sezimfene kodwa ngamaqoqana amancane.",
     "That is why baboons live in small groups today and do not live as a baboon nation."
    ]
   ],
   "qs": [
    {
     "q": "Why did the families leave?",
     "a": [
      "it was not a good place to live",
      "the place was not safe",
      "it was no longer safe",
      "not safe"
     ]
    },
    {
     "q": "Where did each family live?",
     "a": [
      "in a cave",
      "a cave",
      "cave"
     ]
    },
    {
     "q": "What did the children learn to do?",
     "a": [
      "climb rocks and find fruit",
      "climb rocks",
      "climb rocks and pick fruit"
     ]
    },
    {
     "q": "What does the story explain?",
     "a": [
      "why baboons live in small groups",
      "why baboons live in small groups today"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a story that explains why two animals are enemies today. Write 100–130 words and make the chain of causes clear.",
   "sub": "Begin with how things were, give at least three causes or results (ngoba, ngakho, yingakho, kangangokuba, ngenxa) and end with today.",
   "use": [
    "yingakho",
    "izitha",
    "iphunga"
   ],
   "model": [
    "UNkukhu noShongololo babengabangani. Kodwa babehlala bencintisana. Ngelinye ilanga banquma ukudlala ibhola lezinyawo befuna ukubona ukuthi ubani owayengumpetha. Banquma ukuba bakhahlele amaphenathi. Kwaqala uShongololo ukuba avimbe emagoli. UNkukhu wafaka igoli elilodwa kuphela. Emva kwalokho kwasekuba ithuba likaNkukhu ukuvika ukungena kwegoli. Kodwa uShongololo washaya amagoli amahlanu. UNkukhu kwamthukuthelisa ukuthi uhluliwe, ngoba wayengakubekezeleli ukuhlulwa. Wayecasuke kangangokuba wadla uShongololo omncane! UMama Shongololo wakhathazeka. Amashongololo akwazi ukukhipha iphunga elibi azenze anambitheke kabi, ngakho uNkukhu wazizwa efikelwa ukucanuzela kwenhliziyo. UNkukhu wakhwehlela laze laphuma laqhasha ishongololo elalisesiswini sakhe. UMama Shongololo nengane yakhe banwabuzela bakhuphuka ngesihlahla bayocasha. Kusukela ngalelo langa, izinkukhu namashongololo baba yizitha. Yingakho nanamuhla amashongololo esaba izinkukhu.",
    "Every step causes the next (ngoba, kangangokuba, ngakho), and Yingakho turns the story into an explanation of today."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Uyena ongimemile: emphasis and focus",
  "goal": "Put the important person or thing in focus: he is the one who …, it was … who …, not all …",
  "can": [
   "Identify with a pronoun and a relative: Uyena ongimemile",
   "Put the doer after the verb with kwa-: Kwaqala uShongololo",
   "Correct a generalisation with akusizona zonke …"
  ],
  "words": [
   [
    "uyena",
    "he or she is the one",
    "pron"
   ],
   [
    "ongimemile",
    "who invited me",
    "v"
   ],
   [
    "uwena",
    "it is you",
    "pron"
   ],
   [
    "yiyo",
    "it is the one (class of iMadagascar, inkomo)",
    "pron"
   ],
   [
    "ngokwayo",
    "by itself, in itself",
    "adv"
   ],
   [
    "izilwane zasendle",
    "wild animals",
    "phrase"
   ],
   [
    "emgqeni",
    "in the queue, in the line",
    "n"
   ],
   [
    "isilwane sokugcina",
    "the last animal",
    "phrase"
   ],
   [
    "kwaqala",
    "first came …, … began",
    "v"
   ],
   [
    "avimbe emagoli",
    "(that) he keep goal",
    "phrase"
   ],
   [
    "owayengumpetha",
    "who was the champion",
    "v"
   ],
   [
    "akusizona",
    "it is not (they), not all (with zonke)",
    "phrase"
   ],
   [
    "izambulela",
    "umbrellas",
    "n"
   ],
   [
    "ukunakekela",
    "to take care of",
    "v"
   ],
   [
    "kungumsebenzi",
    "it being the job, the duty",
    "v"
   ]
  ],
  "grammar": {
   "title": "Focus: uyena, yiyo, kwakungu- and kwaqala",
   "summary": "To single somebody out, name the person first and describe with a relative verb: Uyena ongimemile (He is the one who invited me).",
   "body": [
    "“He invited me” is neutral. **Uyena ongimemile** answers “Who was it?”: **uyena** (he is the one) + **o-ngi-memile** (who invited me). With “you”, the pronoun is **uwena**: **Sikubonile, uwena inkawu** (We saw you, you are the monkey).",
    "Things have their own pronouns. For iMadagascar it is **yiyo**: **IMadagascar yiyo enkulu kakhulu** (Madagascar is the biggest one by far).",
    "In the past, use **kwaku-** and the noun you want to stress: **Isilwane sokugcina emgqeni kwakunguShongololo** (The last animal in the queue was Millipede). The wider pattern stresses a whole activity: **Kwabe kungumsebenzi wakhe ukunakekela ubaba wakhe** (It was her duty to take care of her father).",
    "New or contrasted subjects can also go after the verb. The verb then starts with neutral **kwa-**, whatever the noun: **Kwaqala uShongololo ukuba avimbe emagoli** (First it was Millipede who kept goal). Compare the neutral order **UShongololo washaya amagoli amahlanu**.",
    "To correct an idea that is too general, deny “all”: **Akusizona zonke izambulela ezimnyama** (Not all umbrellas are black)."
   ],
   "ex": [
    [
     "Uyena ongimemile.",
     "He is the one who invited me."
    ],
    [
     "Sikubonile, uwena inkawu.",
     "We saw you, you are the monkey."
    ],
    [
     "IMadagascar yiyo enkulu kakhulu, futhi iyizwekazi ngokwayo uma kuziwa ezilwaneni zasendle.",
     "Madagascar is by far the biggest, and a continent on its own when it comes to wildlife."
    ],
    [
     "Isilwane sokugcina emgqeni kwakunguShongololo.",
     "The last animal in the queue was the millipede."
    ],
    [
     "Kwaqala uShongololo ukuba avimbe emagoli.",
     "First Millipede was goal keeper."
    ],
    [
     "Akusizona zonke izambulela ezimnyama.",
     "Not all umbrellas are black."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: He is the one who invited me.",
     [
      "Uyena ongimemile."
     ]
    ],
    [
     "Say in Zulu: The last animal in the queue was Millipede. (stress Millipede)",
     [
      "Isilwane sokugcina emgqeni kwakunguShongololo."
     ]
    ],
    [
     "Say in Zulu: Not all umbrellas are black.",
     [
      "Akusizona zonke izambulela ezimnyama."
     ]
    ],
    [
     "Say in Zulu: Madagascar is the biggest one by far. (use yiyo)",
     [
      "IMadagascar yiyo enkulu kakhulu."
     ]
    ],
    [
     "Say in Zulu: We saw you, you are the monkey.",
     [
      "Sikubonile, uwena inkawu."
     ]
    ]
   ],
   "mistake": [
    "Waqala uShongololo ukuba avimbe emagoli.",
    "Kwaqala uShongololo ukuba avimbe emagoli.",
    "When the stressed subject follows the verb, the verb takes the neutral kwa-."
   ]
  },
  "dialogue": {
   "title": "Who was the champion?",
   "lines": [
    [
     "A",
     "Ubani owayengumpetha?",
     "Who was the champion?"
    ],
    [
     "B",
     "KwakunguShongololo.",
     "It was Millipede."
    ],
    [
     "A",
     "Kwaqala ubani ukuba avimbe emagoli?",
     "Who kept goal first?"
    ],
    [
     "B",
     "Kwaqala uShongololo.",
     "Millipede did."
    ],
    [
     "A",
     "Kanti uNkukhu washaya amagoli amahlanu?",
     "And did Chicken score five goals?"
    ],
    [
     "B",
     "Cha, uNkukhu wafaka igoli elilodwa kuphela. UShongololo washaya amagoli amahlanu.",
     "No, Chicken scored only one goal. Millipede scored five goals."
    ],
    [
     "A",
     "Ngakho uyena owayengumpetha!",
     "So he is the one who was the champion!"
    ]
   ],
   "qs": [
    {
     "q": "Who kept goal first?",
     "a": [
      "Millipede",
      "Shongololo",
      "uShongololo"
     ]
    },
    {
     "q": "How many goals did Chicken score?",
     "a": [
      "one",
      "1",
      "only one"
     ]
    },
    {
     "q": "Who was the champion?",
     "a": [
      "Millipede",
      "Shongololo",
      "uShongololo"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Wayesevele esegqokile: shifting time in a story",
  "goal": "Move inside a past story: what had already happened, what was still or not yet true, and what was going to happen.",
  "can": [
   "Mark “already” with -se-: esegqokile, selibuyile",
   "Mark “still” with -sa- and “not yet” with -ngaka-: babesakhumbula, wayengakakwazi",
   "Look forward from the past with -zo-: babezohamba"
  ],
  "words": [
   [
    "wayesevele",
    "he or she already (was)",
    "v"
   ],
   [
    "esegqokile",
    "already dressed",
    "v"
   ],
   [
    "ezomvusa",
    "coming to wake him",
    "v"
   ],
   [
    "babesakhumbula",
    "they still remembered",
    "v"
   ],
   [
    "wayengakakwazi",
    "he was not yet able to",
    "v"
   ],
   [
    "babezohamba",
    "they were going to travel",
    "v"
   ],
   [
    "sebebona",
    "once they saw, now seeing",
    "v"
   ],
   [
    "umqhubi wezindiza",
    "pilot",
    "phrase"
   ],
   [
    "ephupha",
    "dreaming",
    "v"
   ],
   [
    "ezitaladini",
    "on the streets",
    "n"
   ],
   [
    "nesizathu",
    "and the reason",
    "n"
   ],
   [
    "ukuxoxela",
    "to tell (a story) to",
    "v"
   ],
   [
    "owakhula",
    "who grew up",
    "v"
   ],
   [
    "wayezibona",
    "he saw himself",
    "v"
   ]
  ],
  "grammar": {
   "title": "Already, still, not yet and was going to",
   "summary": "Small markers inside the verb place an event before, during or after the story moment: U-Ebei wayesevele esegqokile (Ebei was already dressed).",
   "body": [
    "**-se-** says that a change has already happened by the story moment: **U-Ebei wayesevele esegqokile lapho umama wakhe engena ezomvusa** (Ebei was already dressed when his mother came in to wake him). The marker agrees in shape with its subject: people **sebe-** in **sebebona ukuthi kuphephile**, the ball **seli-** in **ibhola selibuyile**.",
    "**-sa-** says that an earlier state continues: **Kodwa babesakhumbula ukuthi babengabantu** (But they still remembered that they had been people).",
    "**-ngaka-** says that something had not happened yet: **Wayengakakwazi ukufunda amagama** (He could not yet read the words). The reader is invited to expect that he will learn.",
    "**-zo-** after a past beginning looks forward from the past: **Babezohamba ngebhasi enkulu eluhlaza okwesibhakabhaka** (They were going to travel in the big blue bus). In the story the big blue bus never comes, so the form can also prepare a disappointment."
   ],
   "ex": [
    [
     "U-Ebei wayesevele esegqokile lapho umama wakhe engena ezomvusa.",
     "Ebei was already dressed when his mother came to wake him."
    ],
    [
     "UTingi nogogo baphuma sebebona ukuthi kuphephile.",
     "When it was safe, Tingi and his grandmother came out."
    ],
    [
     "Ikati elincane lajabulela ukuthi ibhola selibuyile.",
     "Little Cat was happy that it was back."
    ],
    [
     "Kodwa babesakhumbula ukuthi babengabantu.",
     "They still remembered that they had been people."
    ],
    [
     "Wayengakakwazi ukufunda amagama.",
     "He did not know how to read the words."
    ],
    [
     "Babezohamba ngebhasi enkulu eluhlaza okwesibhakabhaka.",
     "They would travel in the big blue bus."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: He could not yet read the words.",
     [
      "Wayengakakwazi ukufunda amagama."
     ]
    ],
    [
     "Say in Zulu: They still remembered that they had been people.",
     [
      "Babesakhumbula ukuthi babengabantu.",
      "Kodwa babesakhumbula ukuthi babengabantu."
     ]
    ],
    [
     "Say in Zulu: They were going to travel in the big blue bus.",
     [
      "Babezohamba ngebhasi enkulu eluhlaza okwesibhakabhaka."
     ]
    ],
    [
     "Say in Zulu, in four words with “already”: Ebei was already dressed. (U-Ebei …)",
     [
      "U-Ebei wayesevele esegqokile."
     ]
    ],
    [
     "Complete with “(that) the ball had come back”: Ikati elincane lajabulela ukuthi …",
     [
      "ibhola selibuyile",
      "Ikati elincane lajabulela ukuthi ibhola selibuyile."
     ]
    ]
   ],
   "mistake": [
    "Wayengakwazi ukufunda amagama",
    "Wayengakakwazi ukufunda amagama",
    "To say “not yet” you need -ngaka-: wayengakwazi means only “he could not”."
   ]
  },
  "dialogue": {
   "title": "Talking about a book",
   "lines": [
    [
     "A",
     "Umfana wayehlala kuphi?",
     "Where did the boy live?"
    ],
    [
     "B",
     "Wayehlala ezitaladini.",
     "He lived on the streets."
    ],
    [
     "A",
     "Wayekwazi ukufunda?",
     "Could he read?"
    ],
    [
     "B",
     "Cha, wayengakakwazi ukufunda amagama.",
     "No, he could not yet read the words."
    ],
    [
     "A",
     "Kanti izithombe?",
     "And the pictures?"
    ],
    [
     "B",
     "Izithombe zazixoxa indaba yomfana owakhula waba umqhubi wezindiza.",
     "The pictures told the story of a boy who grew up to be a pilot."
    ],
    [
     "A",
     "Ngakho uMagozwe wayehlala ephupha ngokuba umqhubi wezindiza?",
     "So Magozwe used to daydream of being a pilot?"
    ],
    [
     "B",
     "Yebo, wayezibona eyilo mfana.",
     "Yes, he saw himself as that boy."
    ]
   ],
   "qs": [
    {
     "q": "Could the boy read the words?",
     "a": [
      "no",
      "not yet",
      "no, not yet"
     ]
    },
    {
     "q": "What told him the story?",
     "a": [
      "the pictures",
      "pictures"
     ]
    },
    {
     "q": "What did he dream of being?",
     "a": [
      "a pilot",
      "pilot"
     ]
    }
   ]
  },
  "text": {
   "title": "UMagozwe",
   "kind": "Story",
   "paras": [
    [
     "Emva kweminyaka emithathu yokuphatheka kabi, uMagozwe wabaleka kwamalume wakhe. Waqala ukuhlala ezitaladini. Ezinyangeni eziningi ezilandelayo, abafana abangenamakhaya baze bajwayela ukubona uThomas endaweni.",
     "After three years of this treatment Magozwe ran away from his uncle. He started living on the streets. Over the months that followed, the homeless boys got used to seeing Thomas around."
    ],
    [
     "Wayengakakwazi ukufunda amagama. Izithombe zazixoxa indaba yomfana owakhula waba umqhubi wezindiza. UMagozwe wayehlala ephupha ngokuba umqhubi wezindiza. Kokunye, wayezibona eyilo mfana okuxoxwa ngaye endabeni.",
     "He did not know how to read the words. The pictures told the story of a boy who grew up to be a pilot. Magozwe would daydream of being a pilot. Sometimes, he imagined that he was the boy in the story."
    ],
    [
     "Kwathi lapho behlangana futhi uMagozwe waqala ukuxoxela uThomas indaba yakhe. Kwakuyindaba kamalume wakhe nesizathu sokubaleka kwakhe. UMagozwe wacabanga ngale ndawo entsha, nangokuya esikoleni. “Mhlawumbe kungcono ngiqhubeke nokuhlala esitaladini,” ecabanga.",
     "When they met, Magozwe began to tell his own story to Thomas. It was the story of his uncle and why he ran away. Magozwe thought about this new place, and about going to school. \"Maybe it is better to stay living on the street,\" he thought."
    ]
   ],
   "qs": [
    {
     "q": "Who did Magozwe run away from?",
     "a": [
      "his uncle",
      "uncle"
     ]
    },
    {
     "q": "How long had he stayed there?",
     "a": [
      "three years",
      "3 years"
     ]
    },
    {
     "q": "What was the book about?",
     "a": [
      "a boy who grew up to be a pilot",
      "a boy who became a pilot",
      "a pilot"
     ]
    },
    {
     "q": "What does he think at the end?",
     "a": [
      "maybe it is better to stay on the street",
      "it is better to stay living on the street",
      "maybe it is better to keep living on the street"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Cwaka, manzi te, uhele: idioms and fixed expressions",
  "goal": "Understand and use fixed expressions, sound-words and a proverb in stories and conversation.",
  "can": [
   "Open a tale with Kwasuka sukela",
   "Strengthen a description with cwaka or te",
   "Use expressions such as ngakho konke okusemandleni and basebeshiywe isikhathi"
  ],
  "words": [
   [
    "kwasuka sukela",
    "once upon a time",
    "phrase"
   ],
   [
    "cwaka",
    "(sound-word) completely silent",
    "adv"
   ],
   [
    "kwakuthule",
    "it was quiet",
    "v"
   ],
   [
    "manzi te",
    "soaking wet",
    "phrase"
   ],
   [
    "basebeshiywe",
    "they had already been left behind",
    "v"
   ],
   [
    "okusemandleni",
    "what is in one’s power",
    "phrase"
   ],
   [
    "zashaya uhele",
    "they formed a queue (animals)",
    "phrase"
   ],
   [
    "baveza isu",
    "they came up with a plan",
    "phrase"
   ],
   [
    "ezihlaba umxhwele",
    "impressive, stunning (animals)",
    "phrase"
   ],
   [
    "edonsa umoya",
    "sighing; drawing a breath",
    "phrase"
   ],
   [
    "wafikelwa ubuthongo",
    "he was overcome by sleep",
    "phrase"
   ],
   [
    "ukucanuzela kwenhliziyo",
    "nausea",
    "phrase"
   ],
   [
    "ungunaphakade",
    "for ever",
    "adv"
   ],
   [
    "umboko",
    "elephant’s trunk",
    "n"
   ],
   [
    "esindwa",
    "that is weighed down by",
    "v"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions and sound-words",
   "summary": "Some meanings belong to the whole expression, not to its words: Kodwa basebeshiywe isikhathi (But they were too late).",
   "body": [
    "Traditional tales open with a formula that you should not translate word for word: **Kwasuka sukela, kwakunendoda eyayihlupheka nomfazi wayo** (Once upon a time there was a poor man and his wife).",
    "Sound-words strengthen one particular description. **Cwaka** goes with silence: **kwakuthule cwaka endlini** (the house was completely quiet). **Te** goes with wetness: **Kwagcina ngokuthi sibe manzi te!** (In the end we were soaked). They do not change for noun class or tense.",
    "Time can be the one that acts. **Kodwa basebeshiywe isikhathi** is literally “but they had been left behind by time”, that is, they were too late. Sleep can arrive too: **uSikhova wafikelwa ubuthongo walala** (sleep came over Owl and he slept).",
    "For effort, learn **ngakho konke okusemandleni** (with everything that is in one’s power): **Waxhugeza ngakho konke okusemandleni** (He hobbled off as fast as he could). For a queue, animals or people “hit a line”: **zashaya uhele**. For a solution, they “bring out a plan”: **Kodwa baveza isu**.",
    "Proverbs are introduced with their owners: **njengoba kusho amaZulu, akukho ndlovu esindwa umboko wayo** (as the Zulus say, no elephant is weighed down by its own trunk). It can be said to somebody who carries their own responsibilities."
   ],
   "ex": [
    [
     "Kwasuka sukela, kwakunendoda eyayihlupheka nomfazi wayo.",
     "Once upon a time there was a poor man and his wife."
    ],
    [
     "Ngesikhathi uKalabushe efika kwakuthule cwaka endlini.",
     "When Kalabushe arrived, the house was very quiet."
    ],
    [
     "Kwagcina ngokuthi sibe manzi te!",
     "Soon we were soaked with water."
    ],
    [
     "Kodwa basebeshiywe isikhathi.",
     "But they were too late."
    ],
    [
     "Waxhugeza ngakho konke okusemandleni.",
     "He hobbled off as fast as he could."
    ],
    [
     "Kodwa baveza isu.",
     "But they made a plan."
    ]
   ],
   "drills": [
    [
     "Write the formula that opens a tale: Once upon a time",
     [
      "Kwasuka sukela"
     ]
    ],
    [
     "Say in Zulu: But they were too late. (use the expression with “time”)",
     [
      "Kodwa basebeshiywe isikhathi."
     ]
    ],
    [
     "Say in Zulu: But they made a plan. (use the fixed expression)",
     [
      "Kodwa baveza isu."
     ]
    ],
    [
     "Add the sound-word for silence: Kwakuthule … endlini.",
     [
      "cwaka",
      "Kwakuthule cwaka endlini."
     ]
    ],
    [
     "Say in Zulu: He hobbled off as fast as he could.",
     [
      "Waxhugeza ngakho konke okusemandleni."
     ]
    ],
    [
     "Complete the proverb: Akukho ndlovu esindwa …",
     [
      "umboko wayo",
      "Akukho ndlovu esindwa umboko wayo."
     ]
    ]
   ],
   "mistake": [
    "Kwakuthule te endlini.",
    "Kwakuthule cwaka endlini.",
    "Each sound-word has its own partner: cwaka for silence, te for wetness."
   ]
  },
  "dialogue": {
   "title": "A tired mother",
   "lines": [
    [
     "A",
     "Kwenzenjani?",
     "What is the matter?"
    ],
    [
     "B",
     "Ngikhathele. Nginezingane ezintathu, futhi ngisebenza nsuku zonke.",
     "I am tired. I have three children, and I work every day."
    ],
    [
     "A",
     "Njengoba kusho amaZulu, akukho ndlovu esindwa umboko wayo.",
     "As the Zulus say, no elephant is weighed down by its own trunk."
    ],
    [
     "B",
     "Kuyiqiniso! Ngisebenza ngakho konke okusemandleni ami.",
     "That is true! I work as hard as I can."
    ],
    [
     "A",
     "Zikuphi izingane manje?",
     "Where are the children now?"
    ],
    [
     "B",
     "Zikhona kwagogo.",
     "They are at their grandmother’s."
    ],
    [
     "A",
     "Ngakho hlala phansi, ungakhathazeki.",
     "So sit down, don’t worry."
    ]
   ],
   "qs": [
    {
     "q": "How many children does B have?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "Which animal is in the proverb?",
     "a": [
      "an elephant",
      "elephant",
      "the elephant"
     ]
    },
    {
     "q": "Where are the children?",
     "a": [
      "at their grandmother’s",
      "with their grandmother",
      "grandmother’s",
      "at grandma’s"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Eyasemaphandleni ingcono: cohesion without repetition",
  "goal": "Refer back across sentences by dropping a noun and keeping its agreement: the one from …, some … others …, mine, its own.",
  "can": [
   "Replace a noun with a possessive: eyasemaphandleni, eyayo, ungowami",
   "Contrast groups with ezinye … ezinye and kwezinye … kwezinye",
   "Replace a noun with a relative: ongakavuthwa"
  ],
  "words": [
   [
    "yasedolobheni",
    "of the town (impilo)",
    "adj"
   ],
   [
    "eyasemaphandleni",
    "the one of the countryside (impilo)",
    "pron"
   ],
   [
    "zazicabanga",
    "they thought (izingane)",
    "v"
   ],
   [
    "eyayo",
    "its own (fare; of the cow)",
    "pron"
   ],
   [
    "ungowami",
    "it is mine (ubhasikidi)",
    "phrase"
   ],
   [
    "ovuthiwe",
    "ripe (ubhanana)",
    "adj"
   ],
   [
    "ongakavuthwa",
    "the one that is not yet ripe",
    "pron"
   ],
   [
    "ukubilisa",
    "boiling, to boil",
    "v"
   ],
   [
    "kwanele",
    "it is enough",
    "v"
   ],
   [
    "kudingeka",
    "is needed, are needed",
    "v"
   ],
   [
    "eminingana",
    "several (imizuzu)",
    "adj"
   ],
   [
    "oluya kwagogo",
    "which goes to Grandmother’s (uhambo)",
    "phrase"
   ],
   [
    "abazukulu",
    "grandchildren",
    "n"
   ],
   [
    "babengasafuni",
    "they no longer wanted to",
    "v"
   ],
   [
    "ukugoduka",
    "to go home",
    "v"
   ]
  ],
  "grammar": {
   "title": "Dropping the noun, keeping the agreement",
   "summary": "Agreement lets you leave out a noun you have just used: impilo yasedolobheni … eyasemaphandleni (town life … that of the country).",
   "body": [
    "English says “the one” or “that of”. IsiZulu drops the noun and lets the agreement carry it. After **impilo yasedolobheni** (town life), the second sentence needs only **eyasemaphandleni**: **Ezinye kodwa zazicabanga ukuthi eyasemaphandleni ingcono** (But others thought that the country one was better). The **e-ya-** still belongs to impilo.",
    "Possessives work in the same way: **Inkomo yakhokha eyayo** (Cow paid hers, that is, her fare), **Lo bhasikidi ungowami!** (This basket is mine!). If the owner or the thing owned changes class, the form changes too.",
    "A relative verb can stand alone for its noun. First **Ubhanana ovuthiwe uphuzi** (A ripe banana is yellow), then only **Ongakavuthwa uluhlaza satshani** (One that is not yet ripe is green).",
    "To divide a group, repeat the word for “some”: **ezinye … ezinye** for things and children, **kwezinye … kwezinye** for places. **Kwezinye izindawo ukubilisa amanzi umzuzu kwanele, kwezinye kudingeka imizuzu eminingana** (In some places boiling water for a minute is enough, in others several minutes are needed). The noun izindawo is said only once."
   ],
   "ex": [
    [
     "Ezinye izingane zazithi impilo yasedolobheni yinhle.",
     "Some children felt that life in the city was good."
    ],
    [
     "Ezinye kodwa zazicabanga ukuthi eyasemaphandleni ingcono.",
     "Others felt that the village was better."
    ],
    [
     "Inkomo yakhokha eyayo.",
     "Cow paid her fare."
    ],
    [
     "Lo bhasikidi ungowami!",
     "This basket is mine!"
    ],
    [
     "Ongakavuthwa uluhlaza satshani.",
     "One that is not yet ripe is green. (said of bananas)"
    ],
    [
     "Kwezinye izindawo ukubilisa amanzi umzuzu kwanele, kwezinye kudingeka imizuzu eminingana.",
     "In some areas boiling water for a minute is enough, in others several minutes are needed."
    ]
   ],
   "drills": [
    [
     "Say in Zulu: This basket is mine!",
     [
      "Lo bhasikidi ungowami!"
     ]
    ],
    [
     "Continue without repeating impilo: Ezinye izingane zazithi impilo yasedolobheni yinhle. But others thought that the country one was better. (Ezinye kodwa …)",
     [
      "Ezinye kodwa zazicabanga ukuthi eyasemaphandleni ingcono."
     ]
    ],
    [
     "Continue without repeating ubhanana: Ubhanana ovuthiwe uphuzi. One that is not yet ripe is green.",
     [
      "Ongakavuthwa uluhlaza satshani."
     ]
    ],
    [
     "Say in Zulu: Cow paid hers (her fare).",
     [
      "Inkomo yakhokha eyayo."
     ]
    ],
    [
     "Continue with “in others several minutes are needed”: Kwezinye izindawo ukubilisa amanzi umzuzu kwanele, …",
     [
      "kwezinye kudingeka imizuzu eminingana",
      "Kwezinye izindawo ukubilisa amanzi umzuzu kwanele, kwezinye kudingeka imizuzu eminingana."
     ]
    ]
   ],
   "mistake": [
    "Lo bhasikidi eyami.",
    "Lo bhasikidi ungowami.",
    "“It is mine” agrees with ubhasikidi (u- … -ngowa-), not with the class that takes eya-."
   ]
  },
  "dialogue": {
   "title": "Town or country?",
   "lines": [
    [
     "A",
     "Mina ngithanda impilo yasedolobheni.",
     "I like town life."
    ],
    [
     "B",
     "Mina ngithanda eyasemaphandleni.",
     "I like that of the countryside."
    ],
    [
     "A",
     "Kungani?",
     "Why?"
    ],
    [
     "B",
     "Ngoba ugogo uhlala khona, futhi izintaba zinhle.",
     "Because Grandmother lives there, and the mountains are beautiful."
    ],
    [
     "A",
     "Kodwa edolobheni kukhona izitolo eziningi.",
     "But in town there are many shops."
    ],
    [
     "B",
     "Yebo, kodwa emaphandleni ungathola izithelo ezihlahleni.",
     "Yes, but in the country you can find fruit on the trees."
    ],
    [
     "A",
     "Ubhanana?",
     "Bananas?"
    ],
    [
     "B",
     "Yebo. Ovuthiwe uphuzi, ongakavuthwa uluhlaza!",
     "Yes. The ripe one is yellow, the one that is not yet ripe is green!"
    ]
   ],
   "qs": [
    {
     "q": "Which life does B prefer?",
     "a": [
      "country life",
      "the countryside",
      "the country",
      "that of the countryside"
     ]
    },
    {
     "q": "Who lives there?",
     "a": [
      "Grandmother",
      "B’s grandmother",
      "grandma",
      "her grandmother"
     ]
    },
    {
     "q": "What colour is a banana that is not ripe yet?",
     "a": [
      "green"
     ]
    }
   ]
  },
  "text": {
   "title": "Uhambo oluya kwagogo",
   "kind": "Story",
   "paras": [
    [
     "Ngobusuku okwakuzosa bahambe ngabo, bapakisha izikhwama balungiselela uhambo olude oluya kwagogo. Babekha amanzi batheze izinkuni.",
     "The night before, they packed their bags and got ready for the long journey to her village. They fetched water and firewood."
    ],
    [
     "Babeqoqa namaqanda ezidlekeni zezinkukhu babuye bakhe imifino engadini. Abazukulu bebemsiza ugogo ukubala imali ayenzile ngalolo suku. Babengasafuni ukugoduka, lapho ubaba wabo efika esezobalanda.",
     "They collected eggs from the chickens and picked greens from the garden. They helped grandmother to count the money she earned. When their father came to fetch them, they did not want to leave."
    ],
    [
     "Ezinye izingane zazithi impilo yasedolobheni yinhle. Ezinye kodwa zazicabanga ukuthi eyasemaphandleni ingcono.",
     "Some children felt that life in the city was good. Others felt that the village was better."
    ]
   ],
   "qs": [
    {
     "q": "Where were the children travelling to?",
     "a": [
      "their grandmother’s",
      "to their grandmother’s village",
      "grandmother’s village",
      "their grandmother"
     ]
    },
    {
     "q": "What did they help Grandmother count?",
     "a": [
      "money",
      "the money",
      "her money"
     ]
    },
    {
     "q": "What did they feel when their father came?",
     "a": [
      "they did not want to leave",
      "they did not want to go home",
      "they wanted to stay"
     ]
    },
    {
     "q": "What does eyasemaphandleni refer to?",
     "a": [
      "country life",
      "life in the village",
      "life in the countryside",
      "village life"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ukubhukha kusenesikhathi: academic and professional register",
  "goal": "Build the abstract subjects of reports and essays from verbs, and link them precisely.",
  "can": [
   "Use an uku- noun as subject with ku- agreement: ukubhukha … kunikeza",
   "Join its doer or object with kwa-: ukuhamba kwezimoto, ukuvuza kwegesi",
   "Write in or for doing with eku-…-eni: ekuhleleni"
  ],
  "words": [
   [
    "kusenesikhathi",
    "in good time, early",
    "adv"
   ],
   [
    "isihambi",
    "traveller",
    "n"
   ],
   [
    "kwengqondo",
    "of mind",
    "n"
   ],
   [
    "kwezimoto",
    "of cars, of vehicles",
    "n"
   ],
   [
    "ngeshwa",
    "unfortunately",
    "adv"
   ],
   [
    "imikhuba",
    "habits",
    "n"
   ],
   [
    "abashayeli",
    "drivers",
    "n"
   ],
   [
    "ibikezelwe",
    "(that) it be predicted",
    "v"
   ],
   [
    "ngokuqiniseka",
    "with certainty",
    "adv"
   ],
   [
    "ubudlelwane",
    "relationship",
    "n"
   ],
   [
    "ekuhleleni",
    "in planning",
    "n"
   ],
   [
    "ekuklameni",
    "in designing",
    "n"
   ],
   [
    "ekwakhiweni",
    "to or in the building (of)",
    "n"
   ],
   [
    "iholela",
    "it leads (to)",
    "v"
   ],
   [
    "ukuminyana",
    "density, crowding",
    "n"
   ],
   [
    "uyakhalaza",
    "he or she complains",
    "v"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns in academic isiZulu",
   "summary": "An infinitive can be the subject of a sentence and takes ku-: Ukubhukha kusenesikhathi kunikeza isihambi ukuthula kwengqondo (Booking early gives the traveller peace of mind).",
   "body": [
    "Reports talk about actions as things. Any verb with **uku-** can be the subject, and the main verb then begins with **ku-**: **Ukubhukha kusenesikhathi kunikeza isihambi ukuthula kwengqondo …** (Booking early gives the traveller peace of mind …).",
    "The doer or the thing affected follows with **kwa-**, which joins the noun’s first vowel: **ukuhamba kwezimoto** (the movement of vehicles, traffic flow), **ukuvuza kwegesi** (a gas leak), **Ukufika kwamabutho** (the arrival of the troops). One such noun replaces a whole clause.",
    "Two can be packed into each other: **Ngeshwa, ukucwaninga ukuhamba kwezimoto kunzima …** (Unfortunately, studying traffic flow is difficult …). The agreement **ku-** of **kunzima** goes with the first one, **ukucwaninga**.",
    "For “in planning, in designing”, the noun changes to **eku-…-eni**: **Lobu budlelwane buyasiza ekuhleleni, ekuklameni, kanye nasekusebenziseni izakhiwo zasemgwaqweni** (These relationships help in the planning, design and operation of road facilities). The verb **iholela** (leads to) takes the same form: **imoto iholela ekwakhiweni kwemigwaqo** (the car leads to the building of roads)."
   ],
   "ex": [
    [
     "Ukubhukha kusenesikhathi kunikeza isihambi ukuthula kwengqondo kokuthi sizoba nendawo yokulala kuyo lapho sifika endaweni esiya kuyo.",
     "Booking in advance gives the traveller peace of mind that they will have somewhere to sleep once they arrive at their destination."
    ],
    [
     "Ngeshwa, ukucwaninga ukuhamba kwezimoto kunzima ngoba imikhuba yabashayeli angeke ibikezelwe ngokuqiniseka okuphelele.",
     "Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "Lobu budlelwane buyasiza ekuhleleni, ekuklameni, kanye nasekusebenziseni izakhiwo zasemgwaqweni.",
     "These relationships help in planning, design, and operations of roadway facilities."
    ],
    [
     "Ngokwesibonelo, othile angathi imoto iholela ekwakhiweni kwemigwaqo.",
     "For example, one might say that the motor car necessarily leads to the development of roads."
    ],
    [
     "Ukufika kwamabutho Ahlangene kanye nezimpi ezalandela zakhulula inyakatho yeFulansi, kodwa iningizimu yayingakakhululeki.",
     "The D-Day landings and the following battles had freed the north of France, but the south still wasn't free."
    ]
   ],
   "drills": [
    [
     "Write in two words: traffic flow (the movement of vehicles)",
     [
      "ukuhamba kwezimoto"
     ]
    ],
    [
     "Say in Zulu: Booking early gives the traveller peace of mind.",
     [
      "Ukubhukha kusenesikhathi kunikeza isihambi ukuthula kwengqondo."
     ]
    ],
    [
     "Say in Zulu: Unfortunately, studying traffic flow is difficult.",
     [
      "Ngeshwa, ukucwaninga ukuhamba kwezimoto kunzima."
     ]
    ],
    [
     "Say in Zulu: The car leads to the building of roads.",
     [
      "Imoto iholela ekwakhiweni kwemigwaqo."
     ]
    ],
    [
     "Write in one word: in planning",
     [
      "ekuhleleni"
     ]
    ]
   ],
   "mistake": [
    "Ukubhukha kusenesikhathi inikeza isihambi ukuthula kwengqondo.",
    "Ukubhukha kusenesikhathi kunikeza isihambi ukuthula kwengqondo.",
    "The subject is the uku- noun ukubhukha, so the verb begins with ku-."
   ]
  },
  "dialogue": {
   "title": "Presenting research",
   "lines": [
    [
     "A",
     "Ucwaningo lwakho lukhombisa ukuthini?",
     "What does your research show?"
    ],
    [
     "B",
     "Lukhombisa ukuthi cishe wonke umuntu uyakhalaza ngohlelo lokuthutha.",
     "It shows that almost everyone complains about the transport system."
    ],
    [
     "A",
     "Ingabe ukucwaninga ukuhamba kwezimoto kunzima?",
     "Is studying traffic flow difficult?"
    ],
    [
     "B",
     "Yebo, ngoba imikhuba yabashayeli angeke ibikezelwe ngokuqiniseka okuphelele.",
     "Yes, because drivers’ habits cannot be predicted with complete certainty."
    ],
    [
     "A",
     "Kanti ubudlelwane phakathi kwezici ezintathu?",
     "And the relationship between the three characteristics?"
    ],
    [
     "B",
     "Lobu budlelwane buyasiza ekuhleleni nasekusebenziseni izakhiwo zasemgwaqweni.",
     "This relationship helps in the planning and operation of road facilities."
    ],
    [
     "A",
     "Ngiyabonga. Lokho kubalulekile.",
     "Thank you. That is important."
    ]
   ],
   "qs": [
    {
     "q": "What does almost everyone complain about?",
     "a": [
      "the transport system",
      "transport",
      "transportation systems"
     ]
    },
    {
     "q": "Why is the research difficult?",
     "a": [
      "drivers’ habits cannot be predicted",
      "driver behaviour cannot be predicted with certainty",
      "drivers are unpredictable"
     ]
    },
    {
     "q": "How many characteristics does A mention?",
     "a": [
      "three",
      "3"
     ]
    }
   ]
  },
  "text": {
   "title": "Ukuhamba kwezimoto",
   "kind": "Article",
   "paras": [
    [
     "Wonke umuntu uyahlanganyela emphakathini futhi usebenzisa uhlelo lokuthutha. Cishe wonke umuntu uyakhalaza ngohlelo lokuthutha. Emazweni athuthukile uyethukela uzwa amazinga afanayo okukhalaza ngekhwalithi yamanzi noma amabhuloho awayo.",
     "Everyone participates in society and uses transportation systems. Almost everyone complains about transportation systems. In developed countries you seldom hear similar levels of complaints about water quality or bridges falling down."
    ],
    [
     "Kungani izinhlelo zokuthutha zibanga ukukhalaza okunjalo, kungani zihluleka zinsuku zonke? Ingabe onjiniyela bezinto zokuthutha abafaneleki? Noma kunokuthile okubaluleke kakhudlwana okwenzekayo yini? Ngeshwa, ukucwaninga ukuhamba kwezimoto kunzima ngoba imikhuba yabashayeli angeke ibikezelwe ngokuqiniseka okuphelele.",
     "Why do transportation systems engender such complaints, why do they fail on a daily basis? Are transportation engineers just incompetent? Or is something more fundamental going on? Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "Ukufanisa kangcono ukuhamba kwezimoto, ubudlelwane bumisiwe phakathi kwezici ezintathu eziyinhloko: (1) ukuhamba, (2) ukuminyana, kanye (3) nesivinini. Lobu budlelwane buyasiza ekuhleleni, ekuklameni, kanye nasekusebenziseni izakhiwo zasemgwaqweni.",
     "To better represent traffic flow, relationships have been established between the three main characteristics: (1) flow, (2) density, and (3) velocity. These relationships help in planning, design, and operations of roadway facilities."
    ]
   ],
   "qs": [
    {
     "q": "What do people in developed countries seldom complain about?",
     "a": [
      "water quality",
      "water quality or bridges falling down",
      "bridges falling down"
     ]
    },
    {
     "q": "Why is traffic flow hard to study?",
     "a": [
      "driver behaviour cannot be predicted with certainty",
      "drivers’ habits cannot be predicted",
      "driver behaviour cannot be predicted"
     ]
    },
    {
     "q": "Name the three characteristics.",
     "a": [
      "flow, density and velocity",
      "flow, density, velocity",
      "flow, density and speed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short advisory essay, 120–150 words, in formal isiZulu: why should travellers plan and book in good time?",
   "sub": "Order at least three arguments, use uku- nouns as subjects with ku-, keep an impersonal tone and end with a one-sentence conclusion.",
   "use": [
    "kusenesikhathi",
    "isihambi",
    "ngeshwa"
   ],
   "model": [
    "Kunezinto eziningi okumelwe uzicabangele ngaphambi nalapho uthatha uhambo oluya kwenye indawo. Okokuqala, ukubhukha kusenesikhathi kunikeza isihambi ukuthula kwengqondo kokuthi sizoba nendawo yokulala kuyo lapho sifika endaweni esiya kuyo. Abantu abaningi babhukha indawo yabo kusenesikhathi, njengoba izikebhe ziyaye zisheshe ukugcwala ngezikhathi ezimatasa zonyaka. Okwesibili, njengoba amabhasi esifunda ngokuvamile egcwala, kuyatuseka ukuthi uthenge ithikithi ezinsukwini ezimbalwa ngaphambili. Okwesithathu, ukuhlala kwelinye izwe isikhathi eside kuzodinga ukuthi uthole ivisa kusengaphambili. Kuyatuseka futhi ukuthi uphathe amakhophi epholisi yakho kanye neminingwane yenkampani yakho yomshwalensi. Ukuhamba emini emzileni olula kudinga ukuzilungiselela okuncane, kodwa ukuhlala kwelinye izwe kudinga okwengeziwe. Ngeshwa, abantu abaningi bacabanga ngalokhu lapho ibhasi igcwele. Abanye bathi ukuhlela kunzima. Noma kunjalo, kungcono ukuhlela ekhaya kusenesikhathi. Kafuphi, ukuhlela uhambo kusengaphambili kubalulekile, ngoba kusiza umuntu ukugwema ukudumazeka nezindleko.",
    "Three numbered arguments, uku- subjects with ku- verbs (ukubhukha … kunikeza), a concession with Noma kunjalo, and a conclusion opened by Kafuphi."
   ]
  }
 }
]);
