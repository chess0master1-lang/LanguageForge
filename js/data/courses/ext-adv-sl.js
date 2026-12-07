import { advBlock } from './_adv.js';

// Slovenian B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SL = advBlock('sl', 28, [
 {
  "level": "A2",
  "title": "Povabil me je na zabavo: invitations",
  "goal": "Invite someone to an event, accept an invitation and arrange a time and place.",
  "can": [
   "Say Povabil me je na zabavo with povabiti + na + accusative",
   "Say whether you are free with prost / prosta sem",
   "Accept with z veseljem and close with se vidimo or lep pozdrav"
  ],
  "words": [
   [
    "povabiti",
    "to invite",
    "v"
   ],
   [
    "zabava",
    "party",
    "n"
   ],
   [
    "zabavno",
    "fun",
    "adv"
   ],
   [
    "rojstni dan",
    "birthday",
    "phrase"
   ],
   [
    "zmenek",
    "date (romantic)",
    "n"
   ],
   [
    "prost",
    "free, not busy",
    "adj"
   ],
   [
    "skupaj",
    "together",
    "adv"
   ],
   [
    "z veseljem",
    "with pleasure, gladly",
    "phrase"
   ],
   [
    "žal",
    "unfortunately",
    "adv"
   ],
   [
    "darilo",
    "gift, present",
    "n"
   ],
   [
    "se vidimo",
    "see you",
    "phrase"
   ],
   [
    "lep pozdrav",
    "kind regards",
    "phrase"
   ],
   [
    "zvečer",
    "in the evening",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Inviting: povabiti + na + accusative",
   "summary": "Invite someone with povabiti + person + na + accusative: Povabil me je na zabavo means \"He invited me to a party.\"",
   "body": [
    "To invite someone, Slovenian uses the verb **povabiti**. The person invited is the direct object and the event follows **na** + accusative, because the invitation points towards a destination: **Povabil me je na zabavo** (He invited me to a party), **Povabil sem jo na zmenek** (I asked her out on a date).",
    "The person invited is usually a short pronoun: **me** (me), **te** (you), **jo** (her). Watch its place next to the auxiliary: **sem** comes before the pronoun (**Povabil sem jo**), but **je** comes after it (**Tom me je povabil na svojo zabavo**, Tom invited me to his party). **Svojo** is used because the party belongs to the subject, Tom.",
    "To say you are free, use **prost** (a man) or **prosta** (a woman) with **sem**: **Danes sem prosta** (I'm free today). To name the occasion: **Danes je moj rojstni dan** (Today is my birthday).",
    "Afterwards, say how it was with **bilo** and an adverb: **Danes je bilo zabavno** (Today was fun)."
   ],
   "ex": [
    [
     "Povabil me je na zabavo.",
     "He invited me to a party."
    ],
    [
     "Tom me je povabil na svojo zabavo.",
     "Tom invited me to his party."
    ],
    [
     "Povabil sem jo na zmenek.",
     "I asked her out on a date."
    ],
    [
     "Danes je moj rojstni dan.",
     "Today is my birthday."
    ],
    [
     "Danes sem prosta.",
     "I'm free today. (a woman speaking)"
    ],
    [
     "Danes je bilo zabavno.",
     "Today was fun."
    ]
   ],
   "drills": [
    [
     "Say in Slovenian: He invited me to a party.",
     [
      "Povabil me je na zabavo."
     ]
    ],
    [
     "Say in Slovenian: Tom invited me to his party.",
     [
      "Tom me je povabil na svojo zabavo."
     ]
    ],
    [
     "Say in Slovenian: I asked her out on a date. (a man speaking)",
     [
      "Povabil sem jo na zmenek."
     ]
    ],
    [
     "Say in Slovenian: I'm free today. (a woman speaking)",
     [
      "Danes sem prosta.",
      "Prosta sem danes."
     ]
    ],
    [
     "Say in Slovenian: Today is my birthday.",
     [
      "Danes je moj rojstni dan."
     ]
    ],
    [
     "Say in Slovenian: Today was fun.",
     [
      "Danes je bilo zabavno."
     ]
    ]
   ],
   "mistake": [
    "Povabil me je na zabavi.",
    "Povabil me je na zabavo.",
    "Na zabavi (locative) means at the party; to invite someone to it, use the accusative na zabavo."
   ]
  },
  "dialogue": {
   "title": "Rojstni dan v soboto",
   "lines": [
    [
     "A",
     "Živijo, Ana! V soboto je moj rojstni dan.",
     "Hi, Ana! My birthday is on Saturday."
    ],
    [
     "B",
     "Res? Vse najboljše!",
     "Really? All the best!"
    ],
    [
     "A",
     "Hvala! Rad bi te povabil na zabavo. Si v soboto prosta?",
     "Thanks! I'd like to invite you to a party. Are you free on Saturday?"
    ],
    [
     "B",
     "Ja, v soboto sem prosta. Kdaj?",
     "Yes, I'm free on Saturday. When?"
    ],
    [
     "A",
     "Ob sedmih zvečer, pri meni doma.",
     "At seven in the evening, at my place."
    ],
    [
     "B",
     "Z veseljem pridem! Kaj bi rad za darilo?",
     "I'll gladly come! What would you like as a present?"
    ],
    [
     "A",
     "Nič, samo pridi! Se vidimo v soboto.",
     "Nothing, just come! See you on Saturday."
    ]
   ],
   "qs": [
    {
     "q": "When is the party?",
     "a": [
      "On Saturday at seven in the evening",
      "Saturday at seven"
     ]
    },
    {
     "q": "Where is the party?",
     "a": [
      "At A's home",
      "At his place"
     ]
    },
    {
     "q": "What does A want as a present?",
     "a": [
      "Nothing",
      "Nothing, just for Ana to come"
     ]
    }
   ]
  },
  "text": {
   "title": "Vabilo na zabavo",
   "kind": "Letter",
   "paras": [
    [
     "Živijo, Ana! V soboto je moj rojstni dan. Rad bi te povabil na zabavo.",
     "Hi, Ana! My birthday is on Saturday. I'd like to invite you to a party."
    ],
    [
     "Zabava bo pri meni doma, ob sedmih zvečer. Prišli bodo tudi moja sestra in njeni prijatelji.",
     "The party will be at my place, at seven in the evening. My sister and her friends will come too."
    ],
    [
     "Če ne moreš priti, me pokliči. Upam, da se vidimo v soboto! Lep pozdrav, Tom",
     "If you can't come, call me. I hope we see each other on Saturday! Kind regards, Tom"
    ]
   ],
   "qs": [
    {
     "q": "Who else is coming to the party?",
     "a": [
      "Tom's sister and her friends",
      "His sister and her friends"
     ]
    },
    {
     "q": "What should Ana do if she can't come?",
     "a": [
      "Call Tom",
      "Phone him"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tom has invited you to his birthday party on Saturday at seven in the evening. Write a short reply: thank him, say whether you are free, ask what he would like as a present and say goodbye.",
   "sub": "A greeting, thanks, an answer with prost / prosta sem, a question about the present, and a closing formula such as se vidimo or lep pozdrav.",
   "use": [
    "z veseljem",
    "rojstni dan",
    "lep pozdrav"
   ],
   "model": [
    "Živijo, Tom! Hvala za vabilo na zabavo. V soboto sem prosta in z veseljem pridem. Kaj bi rad za rojstni dan? Se vidimo v soboto ob sedmih zvečer. Lep pozdrav, Ana",
    "The model thanks, accepts with z veseljem, uses prosta for a woman writer, asks a question and closes politely."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Najprej, potem, nato: telling a story in order",
  "goal": "Tell a short story about past events in the right order using sequence words and ko / preden clauses.",
  "can": [
   "Order events with najprej, potem, nato and na koncu",
   "Open a sentence with a ko or preden clause and place je correctly after it",
   "Narrate a day in the past tense"
  ],
  "words": [
   [
    "najprej",
    "first, first of all",
    "adv"
   ],
   [
    "potem",
    "then, afterwards",
    "adv"
   ],
   [
    "nato",
    "then, after that",
    "adv"
   ],
   [
    "na koncu",
    "in the end, finally",
    "phrase"
   ],
   [
    "preden",
    "before (introducing a clause)",
    "conj"
   ],
   [
    "kasneje",
    "later",
    "adv"
   ],
   [
    "zjutraj",
    "in the morning",
    "adv"
   ],
   [
    "prispel",
    "arrived (masculine past form)",
    "v"
   ],
   [
    "končno",
    "finally, at last",
    "adv"
   ],
   [
    "sprehod",
    "walk, stroll",
    "n"
   ],
   [
    "domov",
    "home (direction)",
    "adv"
   ],
   [
    "nikogar",
    "nobody, no one (genitive)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: najprej, potem, nato, ko, preden",
   "summary": "Put events in order with najprej … potem: Najprej delo, potem zabava means \"Business before pleasure\" (literally: first work, then fun).",
   "body": [
    "**Najprej** (first) and **potem** (then) put events in order, as in the proverb **Najprej delo, potem zabava** (literally: first work, then fun). In a story each step is a past-tense clause: **Najprej sem pil kavo, potem sem šel na sprehod** (First I drank coffee, then I went for a walk).",
    "**Nato** also means then or after that; it is common in written narration and often comes with **pa**: **Lenz je med ogrevalnim krogom padel z motorja, nato pa ga je zadel njegov dirkaški kolega Xavier Zayat** (During the warm-up lap Lenz fell off his bike, and then he was hit by fellow racer Xavier Zayat).",
    "A clause with **ko** (when) or **preden** (before) can open the sentence. In the examples the main clause then starts with its auxiliary **je**, straight after the comma: **Ko je uslužbenec prispel, je stanovanje eksplodiralo** (When the official arrived, the apartment exploded); **Preden je začel jesti deblo, je triceratops verjetno odstranil listje** (Before it started eating the trunk, the triceratops probably stripped off the leaves).",
    "Close the story with **na koncu** (in the end) or **končno** (at last): **Na koncu sem šel domov** (In the end I went home)."
   ],
   "ex": [
    [
     "Najprej delo, potem zabava.",
     "Business before pleasure."
    ],
    [
     "Najprej sem pil kavo, potem sem šel na sprehod.",
     "First I drank coffee, then I went for a walk."
    ],
    [
     "Ko je uslužbenec prispel, je stanovanje eksplodiralo.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Lenz je med ogrevalnim krogom padel z motorja, nato pa ga je zadel njegov dirkaški kolega Xavier Zayat.",
     "During the warm-up lap Lenz fell off his bike, and then he was hit by fellow racer Xavier Zayat."
    ],
    [
     "Preden je začel jesti deblo, je triceratops verjetno odstranil listje s svojim močnim kljunom.",
     "Before it started eating the trunk, the triceratops probably stripped off the leaves with its strong beak."
    ],
    [
     "Na koncu sem šel domov.",
     "In the end I went home."
    ]
   ],
   "drills": [
    [
     "Say the Slovenian proverb (literally: first work, then fun).",
     [
      "Najprej delo, potem zabava."
     ]
    ],
    [
     "Say in Slovenian: First I drank coffee, then I went for a walk. (a man speaking)",
     [
      "Najprej sem pil kavo, potem sem šel na sprehod."
     ]
    ],
    [
     "Say in Slovenian: When the official arrived, the apartment exploded.",
     [
      "Ko je uslužbenec prispel, je stanovanje eksplodiralo."
     ]
    ],
    [
     "Say in Slovenian: In the end I went home. (a man speaking)",
     [
      "Na koncu sem šel domov."
     ]
    ],
    [
     "Say in Slovenian: When I arrived, there was nobody there. (a man speaking)",
     [
      "Ko sem prišel, ni bilo nikogar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kaj si delal v soboto?",
   "lines": [
    [
     "A",
     "Kaj si delal v soboto?",
     "What did you do on Saturday?"
    ],
    [
     "B",
     "Najprej sem zjutraj pil kavo, potem sem šel na sprehod.",
     "First I drank coffee in the morning, then I went for a walk."
    ],
    [
     "A",
     "In nato?",
     "And after that?"
    ],
    [
     "B",
     "Nato sem šel v službo. Ko sem prišel, ni bilo nikogar.",
     "Then I went to work. When I arrived, there was nobody there."
    ],
    [
     "A",
     "Zakaj?",
     "Why?"
    ],
    [
     "B",
     "Bila je sobota! Na koncu sem šel domov.",
     "It was Saturday! In the end I went home."
    ],
    [
     "A",
     "Preden greš v službo, poglej, kateri dan je!",
     "Before you go to work, look what day it is!"
    ]
   ],
   "qs": [
    {
     "q": "What did B do first?",
     "a": [
      "He drank coffee",
      "Drank coffee in the morning"
     ]
    },
    {
     "q": "Why was nobody at work?",
     "a": [
      "It was Saturday",
      "Because it was Saturday"
     ]
    }
   ]
  },
  "text": {
   "title": "Dolg dan",
   "kind": "Story",
   "paras": [
    [
     "Včeraj je bil dolg dan. Najprej sem pil kavo, potem sem šel na sprehod.",
     "Yesterday was a long day. First I drank coffee, then I went for a walk."
    ],
    [
     "Ko sem prišel domov, se je večerja že ohladila. Nato sem poklical brata.",
     "When I came home, the dinner had already gone cold. After that I called my brother."
    ],
    [
     "Preden sem šel spat, sem bral knjigo. Na koncu sem bil zelo utrujen.",
     "Before I went to bed, I read a book. In the end I was very tired."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer do after drinking coffee?",
     "a": [
      "He went for a walk",
      "Went for a walk"
     ]
    },
    {
     "q": "Whom did he call?",
     "a": [
      "His brother",
      "Brother"
     ]
    },
    {
     "q": "What did he do before going to bed?",
     "a": [
      "He read a book",
      "Read a book"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Moram, smem, moral bi: obligation and advice",
  "goal": "Say what you must, may and should do, ask for advice and say that something is not necessary.",
  "can": [
   "Express obligation with moram and treba je, and no need with ni treba",
   "Give advice with moral bi and ask for it with Kaj naj storim?",
   "Give and refuse permission with lahko and ne smeš"
  ],
  "words": [
   [
    "morati",
    "must, to have to",
    "v"
   ],
   [
    "moral bi",
    "should (to or about a man)",
    "phrase"
   ],
   [
    "smeti",
    "to be allowed to, may",
    "v"
   ],
   [
    "ne smeš",
    "you must not",
    "phrase"
   ],
   [
    "treba",
    "necessary (je treba: one must)",
    "adv"
   ],
   [
    "naj",
    "should, let (particle of advice)",
    "particle"
   ],
   [
    "storiti",
    "to do",
    "v"
   ],
   [
    "spočiti se",
    "to rest",
    "v"
   ],
   [
    "dogovor",
    "agreement",
    "n"
   ],
   [
    "držati",
    "to keep, to hold",
    "v"
   ],
   [
    "odgovoriti",
    "to answer",
    "v"
   ],
   [
    "nasvet",
    "advice",
    "n"
   ],
   [
    "zdravnika",
    "doctor (accusative)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Must, may and should: morati, smeti, naj, treba",
   "summary": "Use moram for \"I have to\" and moral bi for \"should\": Moral bi se spočiti means \"You should rest.\"",
   "body": [
    "**Morati** expresses obligation and is followed by an infinitive: **Moram iti v šolo** (I have to go to school), **Kdor reče A, mora reči tudi B** (He who says A must say B). The same verb can express a confident guess: **To mora biti težko** (That must be hard).",
    "Advice uses **bi** with the past form **moral**: **Moral bi se spočiti** (You should rest), **Spati bi moral** (You should sleep). The form agrees with the person who should act, so these examples speak to or about a man.",
    "**Naj** asks for advice: **Kaj naj storim?** (What should I do?). Impersonal **je treba** + infinitive states a general necessity: **Dogovorov se je treba držati** (Agreements must be kept). **Ni treba** says there is no need: **Če nočeš odgovoriti, ti ni treba** (If you don't want to answer, you don't have to).",
    "Permission uses **lahko** (can, may): **Lahko nosiš mojo majico za v fitnes** (You can wear my shirt to the gym). Prohibition uses **ne smeš** (you must not, you are not allowed to) + infinitive: **Danes ne smeš delati** (You mustn't work today)."
   ],
   "ex": [
    [
     "Moral bi se spočiti.",
     "You should rest."
    ],
    [
     "Spati bi moral.",
     "You should sleep."
    ],
    [
     "Kaj naj storim?",
     "What should I do?"
    ],
    [
     "Dogovorov se je treba držati.",
     "Agreements must be kept."
    ],
    [
     "Če nočeš odgovoriti, ti ni treba.",
     "If you don't want to answer, you don't have to."
    ],
    [
     "Lahko nosiš mojo majico za v fitnes.",
     "You can wear my shirt to the gym."
    ]
   ],
   "drills": [
    [
     "Advise a man in Slovenian: You should rest.",
     [
      "Moral bi se spočiti."
     ]
    ],
    [
     "Ask in Slovenian: What should I do?",
     [
      "Kaj naj storim?"
     ]
    ],
    [
     "Say in Slovenian: Agreements must be kept.",
     [
      "Dogovorov se je treba držati."
     ]
    ],
    [
     "Say in Slovenian: If you don't want to answer, you don't have to.",
     [
      "Če nočeš odgovoriti, ti ni treba."
     ]
    ],
    [
     "Say in Slovenian: That must be hard.",
     [
      "To mora biti težko."
     ]
    ],
    [
     "Tell a friend in Slovenian: You can wear my shirt to the gym.",
     [
      "Lahko nosiš mojo majico za v fitnes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kaj naj storim?",
   "lines": [
    [
     "A",
     "Zelo sem utrujen. Kaj naj storim?",
     "I'm very tired. What should I do?"
    ],
    [
     "B",
     "Moral bi se spočiti. Danes ne smeš delati.",
     "You should rest. You mustn't work today."
    ],
    [
     "A",
     "Ampak jutri moram iti v službo.",
     "But tomorrow I have to go to work."
    ],
    [
     "B",
     "Če si bolan, ti ni treba iti v službo.",
     "If you're ill, you don't have to go to work."
    ],
    [
     "A",
     "Ne vem, ali sem bolan.",
     "I don't know whether I'm ill."
    ],
    [
     "B",
     "Potem pokliči zdravnika. In nocoj ne smeš dolgo delati!",
     "Then call a doctor. And tonight you mustn't work late!"
    ],
    [
     "A",
     "Prav, spati bom šel zgodaj.",
     "Fine, I'll go to bed early."
    ]
   ],
   "qs": [
    {
     "q": "What is B's first piece of advice?",
     "a": [
      "To rest",
      "He should rest"
     ]
    },
    {
     "q": "Whom should A call?",
     "a": [
      "A doctor",
      "The doctor"
     ]
    },
    {
     "q": "What must A not do tonight?",
     "a": [
      "Work late",
      "Work for a long time"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Si že kdaj …? Experiences and results",
  "goal": "Ask and talk about experiences and fresh results with že kdaj, še nikoli, pravkar and še ne.",
  "can": [
   "Ask Si že kdaj bil / bila …? and answer with še nikoli + a negated verb",
   "Report a fresh result with pravkar and something done with že",
   "Say not yet with še + negative and still with še vedno"
  ],
  "words": [
   [
    "že kdaj",
    "ever (in questions)",
    "phrase"
   ],
   [
    "še nikoli",
    "never (yet), never before",
    "phrase"
   ],
   [
    "pravkar",
    "just (a moment ago)",
    "adv"
   ],
   [
    "še vedno",
    "still",
    "phrase"
   ],
   [
    "večkrat",
    "several times, repeatedly",
    "adv"
   ],
   [
    "končati",
    "to finish",
    "v"
   ],
   [
    "domača naloga",
    "homework",
    "phrase"
   ],
   [
    "slišal",
    "heard (masculine past form)",
    "v"
   ],
   [
    "povedal",
    "told (masculine past form)",
    "v"
   ],
   [
    "poznati",
    "to know (be acquainted with)",
    "v"
   ],
   [
    "izkušnja",
    "experience",
    "n"
   ],
   [
    "spet",
    "again",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: že kdaj, še nikoli, pravkar, še ne",
   "summary": "Ask about experiences with že kdaj and the past tense: Si že kdaj bil v Teheranu? means \"Have you ever been to Tehran?\"",
   "body": [
    "Slovenian uses its ordinary past tense where English has \"have done\"; small adverbs add the perfect meaning. **Že kdaj** (ever) asks about experience: **Si že kdaj bil v Teheranu?** (Have you ever been to Tehran?). A woman is asked **Si že kdaj bila v Teheranu?**",
    "**Še nikoli** (never yet) needs a negated verb, so Slovenian uses a double negative: **Še nikoli nisem bil tukaj** (I've never been here before). The same holds for plain **nikoli**: **Nikoli ni poznal ljubezni** (He has never known love).",
    "**Pravkar** (just now) marks a fresh result: **Pravkar sem končal domačo nalogo!** (I've just finished my homework!); a woman says **Pravkar sem končala domačo nalogo!** **Že** (already) stresses that something is done: **To sem ti že povedal** (I already told you that).",
    "**Še** with a negated verb means not yet: **Z njo še ni govoril** (He hasn't talked to her yet). **Še vedno** means still: **Je vaša žena še vedno v Ameriki?** (Is your wife still in America?). **Že večkrat** means several times already: **To se je že večkrat zgodilo** (This has happened several times already)."
   ],
   "ex": [
    [
     "Si že kdaj bil v Teheranu?",
     "Have you ever been to Tehran? (to a man)"
    ],
    [
     "Še nikoli nisem bil tukaj.",
     "I've never been here before."
    ],
    [
     "Pravkar sem končal domačo nalogo!",
     "I've just finished my homework!"
    ],
    [
     "To sem ti že povedal.",
     "I already told you that."
    ],
    [
     "Z njo še ni govoril.",
     "He hasn't talked to her yet."
    ],
    [
     "To se je že večkrat zgodilo.",
     "This has happened several times already."
    ]
   ],
   "drills": [
    [
     "Ask a man in Slovenian: Have you ever been to Tehran?",
     [
      "Si že kdaj bil v Teheranu?",
      "Ali si že kdaj bil v Teheranu?"
     ]
    ],
    [
     "Ask a woman in Slovenian: Have you ever been to Tehran?",
     [
      "Si že kdaj bila v Teheranu?",
      "Ali si že kdaj bila v Teheranu?"
     ]
    ],
    [
     "Say in Slovenian: I've never been here before. (a man speaking)",
     [
      "Še nikoli nisem bil tukaj."
     ]
    ],
    [
     "Say in Slovenian: I've just finished my homework! (a woman speaking)",
     [
      "Pravkar sem končala domačo nalogo!"
     ]
    ],
    [
     "Say in Slovenian: I already told you that. (a man speaking)",
     [
      "To sem ti že povedal."
     ]
    ],
    [
     "Say in Slovenian: He hasn't talked to her yet.",
     [
      "Z njo še ni govoril."
     ]
    ]
   ],
   "mistake": [
    "Še nikoli sem bil tukaj.",
    "Še nikoli nisem bil tukaj.",
    "Nikoli needs a negated verb: Slovenian uses a double negative, nisem instead of sem."
   ]
  },
  "dialogue": {
   "title": "Si že kdaj bila v Ljubljani?",
   "lines": [
    [
     "A",
     "Si že kdaj bila v Ljubljani?",
     "Have you ever been to Ljubljana?"
    ],
    [
     "B",
     "Ne, še nikoli nisem bila tam. Ti?",
     "No, I've never been there. You?"
    ],
    [
     "A",
     "Ja, že večkrat. Pravkar sem prišel nazaj.",
     "Yes, several times. I've just come back."
    ],
    [
     "B",
     "Kako je bilo?",
     "How was it?"
    ],
    [
     "A",
     "Bilo je lepo. Ljubljana je lepo mesto.",
     "It was nice. Ljubljana is a beautiful city."
    ],
    [
     "B",
     "Potem moram iti tja!",
     "Then I have to go there!"
    ],
    [
     "A",
     "Seveda! Pojdimo skupaj.",
     "Of course! Let's go together."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been to Ljubljana?",
     "a": [
      "No, never",
      "No"
     ]
    },
    {
     "q": "How often has A been there?",
     "a": [
      "Several times",
      "Many times"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80–100 words) about places you have and have not visited. Say where you have never been, where you have been several times and what you have just done.",
   "sub": "At least one še nikoli sentence with a negated verb, one že večkrat sentence, one pravkar sentence and a short comment on how it was.",
   "use": [
    "še nikoli",
    "večkrat",
    "pravkar"
   ],
   "model": [
    "Rad potujem, ampak veliko krajev še ne poznam. Še nikoli nisem bil v Teheranu in še nikoli nisem videl oceana. V Ljubljani pa sem bil že večkrat, saj tam živi moja sestra. Ljubljana je lepo mesto in zvečer je ob reki zelo prijetno. Enkrat sva s sestro šla tudi na Bled. Tam sva jedla kremne rezine in se sprehajala ob jezeru. Pravkar sem prišel nazaj iz Ljubljane in sem še malo utrujen. Bilo je zelo lepo, čeprav je ves čas deževalo. Še nisem videl vsega, zato moram iti spet. Naslednjič bi rad obiskal grad.",
    "The model contrasts še nikoli with že večkrat, uses pravkar for a fresh result and še + negative for not yet."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Če bo lepo vreme …: real conditions",
  "goal": "Talk about real possibilities and their results with če and ko and the future tense.",
  "can": [
   "Make real conditions with če + present or future and a future result",
   "Use ko + future for when in the future: Ko boš prišel nazaj …",
   "Tell real conditions apart from unreal če bi"
  ],
  "words": [
   [
    "ostati",
    "to stay",
    "v"
   ],
   [
    "izlet",
    "trip, outing",
    "n"
   ],
   [
    "upati",
    "to hope",
    "v"
   ],
   [
    "poslušati",
    "to listen",
    "v"
   ],
   [
    "deževati",
    "to rain",
    "v"
   ],
   [
    "poklicati",
    "to call, to phone",
    "v"
   ],
   [
    "prišel",
    "came (masculine past form)",
    "v"
   ],
   [
    "nazaj",
    "back",
    "adv"
   ],
   [
    "doma",
    "at home",
    "adv"
   ],
   [
    "umreti",
    "to die",
    "v"
   ],
   [
    "lepo vreme",
    "nice weather",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Real conditions: če and ko with the future",
   "summary": "For a real condition use če with the present or future and a future result: Če ostanemo tukaj, bomo umrli means \"If we stay here, we'll die.\"",
   "body": [
    "A real condition is about something that can actually happen. The **če** clause can use the present and the result is in the future: **Če ostanemo tukaj, bomo umrli** (If we stay here, we'll die). Unlike unreal conditions with **če bi**, there is no **bi** here.",
    "With **biti** the condition itself is often put in the future: **Če bo jutri lepo vreme, bomo šli na izlet** (If the weather is nice tomorrow, we'll go on a trip). English uses the present after if; Slovenian says **če bo** (literally: if it will be).",
    "The same holds for **ko** (when) about the future: **Ko boš prišel nazaj, me ne bo več** (When you come back, I'll be gone). English says \"when you come\", Slovenian **ko boš prišel**.",
    "Hopes about the future use **upam, da** + future: **Upam, da bo jutri lepo vreme** (I hope the weather will be fine tomorrow). Proverbs express a condition with **kdor** (whoever): **Kdor ne posluša, naj izkuša** (If you don't listen, you'll have to feel)."
   ],
   "ex": [
    [
     "Če ostanemo tukaj, bomo umrli.",
     "If we stay here, we'll die."
    ],
    [
     "Če bo jutri lepo vreme, bomo šli na izlet.",
     "If the weather is nice tomorrow, we'll go on a trip."
    ],
    [
     "Ko boš prišel nazaj, me ne bo več.",
     "When you come back, I'll be gone."
    ],
    [
     "Upam, da bo jutri lepo vreme.",
     "I hope the weather will be fine tomorrow."
    ],
    [
     "Kdor ne posluša, naj izkuša.",
     "If you don't listen, you'll have to feel."
    ]
   ],
   "drills": [
    [
     "Say in Slovenian: If we stay here, we'll die.",
     [
      "Če ostanemo tukaj, bomo umrli."
     ]
    ],
    [
     "Say in Slovenian: If the weather is nice tomorrow, we'll go on a trip.",
     [
      "Če bo jutri lepo vreme, bomo šli na izlet."
     ]
    ],
    [
     "Say to a man in Slovenian: When you come back, I'll be gone.",
     [
      "Ko boš prišel nazaj, me ne bo več."
     ]
    ],
    [
     "Say in Slovenian: I hope the weather will be fine tomorrow.",
     [
      "Upam, da bo jutri lepo vreme."
     ]
    ],
    [
     "Say the Slovenian proverb: If you don't listen, you'll have to feel.",
     [
      "Kdor ne posluša, naj izkuša."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kaj bomo delali v soboto?",
   "lines": [
    [
     "A",
     "Kaj bomo delali v soboto?",
     "What will we do on Saturday?"
    ],
    [
     "B",
     "Če bo lepo vreme, bomo šli na izlet.",
     "If the weather is nice, we'll go on a trip."
    ],
    [
     "A",
     "In če bo deževalo?",
     "And if it rains?"
    ],
    [
     "B",
     "Če bo deževalo, bomo ostali doma.",
     "If it rains, we'll stay at home."
    ],
    [
     "A",
     "Upam, da bo lepo vreme.",
     "I hope the weather will be nice."
    ],
    [
     "B",
     "Jaz tudi. Ko boš prišel domov, me pokliči.",
     "Me too. When you get home, call me."
    ],
    [
     "A",
     "Prav. Se vidimo!",
     "Fine. See you!"
    ]
   ],
   "qs": [
    {
     "q": "What will they do if the weather is nice?",
     "a": [
      "Go on a trip",
      "They will go on a trip"
     ]
    },
    {
     "q": "What will they do if it rains?",
     "a": [
      "Stay at home",
      "They will stay at home"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Zaradi, saj, posledično: cause and effect",
  "goal": "Explain causes and effects across sentences with zaradi + genitive, zaradi tega, saj and posledično.",
  "can": [
   "Name a cause with zaradi + genitive: zaradi snega",
   "Link a result to the previous sentence with zaradi tega or posledično",
   "Add an evident reason after the main clause with saj"
  ],
  "words": [
   [
    "zaradi",
    "because of (+ genitive)",
    "prep"
   ],
   [
    "zaradi tega",
    "for that reason, because of this",
    "phrase"
   ],
   [
    "posledično",
    "as a result, consequently",
    "adv"
   ],
   [
    "vzrok",
    "cause",
    "n"
   ],
   [
    "posledica",
    "consequence",
    "n"
   ],
   [
    "privedlo do",
    "led to (neuter past form)",
    "phrase"
   ],
   [
    "nesreča",
    "accident; misfortune",
    "n"
   ],
   [
    "nevarnost",
    "danger",
    "n"
   ],
   [
    "promet",
    "traffic",
    "n"
   ],
   [
    "obnašanje",
    "behaviour",
    "n"
   ],
   [
    "napovedati",
    "to predict",
    "v"
   ],
   [
    "predvsem",
    "above all, especially",
    "adv"
   ],
   [
    "ceste",
    "roads",
    "n"
   ],
   [
    "počasi",
    "slowly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: zaradi, zaradi tega, saj, posledično",
   "summary": "Name a cause with zaradi + genitive: Zaradi snega so ceste spolzke means \"Because of the snow, the roads are slippery.\"",
   "body": [
    "**Zaradi** is a preposition that takes the genitive and names a cause: **Zaradi snega in ledu so ceste spolzke** (Because of the snow and ice, the roads are slippery). With a pronoun: **saj so zaradi njega v Iowi predvajali negativne oglase** (since negative adverts were aired in Iowa because of him).",
    "**Zaradi tega** (literally: because of this) links a result to the previous sentence, like **zato** but naming the cause explicitly: **Zaradi tega je vse na televizijskem ekranu prikazano z obrezanimi robovi zgoraj, spodaj in ob straneh** (For that reason, everything on the TV screen is shown with the edges cut at the top, bottom and sides).",
    "**Posledično** (as a result) opens a sentence that reports an effect: **Posledično sta izumrli dve vrsti rib, še dve pa postali ogroženi** (As a result, two fish species have become extinct and two others endangered). Note the dual verb **sta izumrli** with **dve vrsti**.",
    "**Saj** gives a reason after the main clause, often one the listener can accept as evident: **Žal je proučevanje pretoka prometa težko, saj se voznikovega obnašanja ne da napovedati s 100-odstotno gotovostjo** (Unfortunately, studying traffic flow is difficult, since driver behaviour cannot be predicted with 100 per cent certainty). **Ker** can also open the sentence: **Ker je dnevno na voljo le osemnajst medalj, se več državam ni uspelo uvrstiti na stopničke**.",
    "To say that one thing leads to another, use **privesti do** + genitive: **Nezadovoljstvo skupnosti je privedlo do aktualnih prizadevanj** (The community's dissatisfaction led to the current efforts)."
   ],
   "ex": [
    [
     "Zaradi snega in ledu so ceste spolzke.",
     "Because of the snow and ice, the roads are slippery."
    ],
    [
     "Zaradi tega je vse na televizijskem ekranu prikazano z obrezanimi robovi zgoraj, spodaj in ob straneh.",
     "For that reason, everything on the TV screen is shown with the edges cut at the top, bottom and sides."
    ],
    [
     "Posledično sta izumrli dve vrsti rib, še dve pa postali ogroženi, vključno z grbavim klenom.",
     "As a result, two fish species have become extinct and two others endangered, including the humpback chub."
    ],
    [
     "Žal je proučevanje pretoka prometa težko, saj se voznikovega obnašanja ne da napovedati s 100-odstotno gotovostjo.",
     "Unfortunately, studying traffic flow is difficult, since driver behaviour cannot be predicted with 100 per cent certainty."
    ],
    [
     "Ker je dnevno na voljo le osemnajst medalj, se več državam ni uspelo uvrstiti na stopničke.",
     "With only eighteen medals available a day, a number of countries failed to reach the podium."
    ],
    [
     "Toplota sonca strdi glino.",
     "The heat of the sun hardens clay."
    ]
   ],
   "drills": [
    [
     "Say in Slovenian: Because of the snow and ice, the roads are slippery.",
     [
      "Zaradi snega in ledu so ceste spolzke."
     ]
    ],
    [
     "Say in Slovenian: As a result, two fish species became extinct.",
     [
      "Posledično sta izumrli dve vrsti rib."
     ]
    ],
    [
     "Say in Slovenian: The heat of the sun hardens clay.",
     [
      "Toplota sonca strdi glino."
     ]
    ],
    [
     "Say in Slovenian, starting with ker: Since Chiro is a cat, he doesn't like lychee.",
     [
      "Ker je Chiro maček, ne mara ličijev."
     ]
    ],
    [
     "Say in Slovenian, starting with zaradi tega: For that reason we must drive slowly in winter.",
     [
      "Zaradi tega moramo pozimi voziti počasi."
     ]
    ]
   ],
   "mistake": [
    "Zaradi sneg so ceste spolzke.",
    "Zaradi snega so ceste spolzke.",
    "Zaradi takes the genitive: sneg becomes snega."
   ]
  },
  "dialogue": {
   "title": "Kaj je bil vzrok?",
   "lines": [
    [
     "A",
     "Si slišal za nesrečo na avtocesti?",
     "Did you hear about the accident on the motorway?"
    ],
    [
     "B",
     "Ja. Kaj je bil vzrok?",
     "Yes. What was the cause?"
    ],
    [
     "A",
     "Ceste so bile spolzke zaradi snega in ledu.",
     "The roads were slippery because of the snow and ice."
    ],
    [
     "B",
     "Pozimi je to najpogostejši vzrok nesreč.",
     "In winter that is the most common cause of accidents."
    ],
    [
     "A",
     "Voznik pa je utrpel resne poškodbe glave.",
     "The driver, however, sustained serious head injuries."
    ],
    [
     "B",
     "Zaradi tega moramo pozimi voziti počasi.",
     "For that reason we must drive slowly in winter."
    ],
    [
     "A",
     "Res je, saj se obnašanja drugih voznikov ne da napovedati.",
     "That's true, since you can't predict the behaviour of other drivers."
    ]
   ],
   "qs": [
    {
     "q": "What caused the accident?",
     "a": [
      "Slippery roads because of snow and ice",
      "Snow and ice on the roads"
     ]
    },
    {
     "q": "What happened to the driver?",
     "a": [
      "He sustained serious head injuries",
      "Serious head injuries"
     ]
    }
   ]
  },
  "text": {
   "title": "Zima in promet",
   "kind": "Article",
   "paras": [
    [
     "Pozimi so najpogostejši vzrok nesreč spolzke ceste, površine za pešce (pločniki), predvsem pa stopnice. Mrzlo vreme je bržkone edina resna nevarnost, ki preti nepripravljenim.",
     "In winter the most common cause of accidents is slippery roads, pavements and above all steps. Cold weather is perhaps the only real danger facing the unprepared."
    ],
    [
     "Žal je proučevanje pretoka prometa težko, saj se voznikovega obnašanja ne da napovedati s 100-odstotno gotovostjo. Za razliko od večjih vozil verjetno že veste, kako voziti svoj avto, in poznate njegove omejitve.",
     "Unfortunately, studying traffic flow is difficult, since driver behaviour cannot be predicted with 100 per cent certainty. Unlike larger vehicles, you probably already know how to drive your own car and know its limits."
    ],
    [
     "Po drugi strani pa so ledene in snežne razmere v številnih državah nekaj običajnega in promet večinoma nemoteno poteka skozi vse leto. Zaradi tega so vozniki tam na zimo pripravljeni.",
     "On the other hand, icy and snowy conditions are normal in many countries, and traffic runs mostly without interruption all year round. For that reason drivers there are prepared for winter."
    ]
   ],
   "qs": [
    {
     "q": "What is the most common cause of accidents in winter?",
     "a": [
      "Slippery roads, pavements and above all steps",
      "Slippery roads and steps"
     ]
    },
    {
     "q": "Why is studying traffic flow difficult?",
     "a": [
      "Driver behaviour cannot be predicted with certainty",
      "Because drivers' behaviour can't be predicted"
     ]
    },
    {
     "q": "Why are drivers in some countries prepared for winter?",
     "a": [
      "Icy and snowy conditions are normal there",
      "Because snow and ice are normal there"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (100–130 words) about a problem in your town, such as traffic in winter. Name the main cause, explain its effects and add a reason with saj.",
   "sub": "A cause with vzrok or zaradi + genitive, a result linked with zaradi tega or posledično, a reason with saj and a closing opinion.",
   "use": [
    "vzrok",
    "zaradi tega",
    "posledično"
   ],
   "model": [
    "Pozimi so ceste v mojem mestu pogosto spolzke. Glavni vzrok je sneg, ki zjutraj še leži na cestah. Zaradi tega je veliko nesreč, posebno ob sedmih, ko gredo ljudje v službo. Posledično mnogi raje ostanejo doma ali se vozijo z avtobusom. Toda tudi avtobusi imajo zamudo, ker je na cesti preveč avtomobilov. Promet je zelo počasen, saj vsi vozijo previdno. Zelo težko je tudi za starejše ljudi, ki si zaradi ledu na pločnikih ne upajo iz hiše. Po mojem mnenju bi moralo mesto najprej očistiti pločnike in ceste pred šolo in pred bolnišnico. To bi stalo nekaj denarja, vendar je varnost pomembnejša. Snega ne moremo ustaviti, lahko pa se nanj bolje pripravimo.",
    "The model names a cause with vzrok, links two effects across sentences with zaradi tega and posledično, gives a reason with saj and closes with an opinion."
   ]
  }
 }
]);
