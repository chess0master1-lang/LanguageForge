import { advBlock } from './_adv.js';

// Tok Pisin B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TPI = advBlock('tpi', 25, [
 {
  "level": "A1",
  "title": "I stap long: where people and things are",
  "goal": "Say where you are and where things are with stap long, and ask where something is.",
  "can": [
   "Say where you are: Mi stap long pos opis",
   "Say where a thing is: Pusi i stap long rum kuk",
   "Ask where something is: Smolhaus i stap we?"
  ],
  "words": [
   [
    "pos opis",
    "post office",
    "n"
   ],
   [
    "rum kuk",
    "kitchen",
    "n"
   ],
   [
    "smolhaus",
    "toilet",
    "n"
   ],
   [
    "tebol",
    "table",
    "n"
   ],
   [
    "pusi",
    "cat",
    "n"
   ],
   [
    "sios",
    "church",
    "n"
   ],
   [
    "Saina",
    "China",
    "n"
   ],
   [
    "insait",
    "inside",
    "adv"
   ],
   [
    "autsait",
    "outside",
    "adv"
   ],
   [
    "klostu",
    "near, close by",
    "adv"
   ],
   [
    "longwe",
    "far, far away",
    "adv"
   ],
   [
    "aninit",
    "under",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Saying where: stap long",
   "summary": "Location is said with stap long: Pusi i stap long rum kuk means the cat is in the kitchen.",
   "body": [
    "To say **where** someone or something is, Tok Pisin uses the verb **stap** (be, stay) followed by **long** and the place: **Mi stap long pos opis.** means I'm in the post office. **Yu stap long Saina.** means you're in China.",
    "Saying where a thing is works differently from saying what a thing is. You already know **Em i gutpela** (it is good), where no verb is needed. For a place, **stap** is needed: **Pusi i stap long rum kuk.** (the cat is in the kitchen). Linguists note that Tok Pisin uses a different construction for location than for describing things.",
    "With **mi** and **yu** there is no **i** before **stap**: **Mi stap long pos opis.** With a noun or **em**, the marker **i** comes before **stap**: **Pusi i stap long rum kuk.**",
    "**stap** can also follow another verb to show that the action goes on in a place: **Pusi slip i stap long tebol.** means the cat is sleeping on the table.",
    "To ask where something is, put **we** at the end: **Smolhaus i stap we?** (where is the toilet?). Useful place words are **klostu** (near), **longwe** (far), **insait** (inside), **autsait** (outside) and **aninit long** (under)."
   ],
   "ex": [
    [
     "Mi stap long pos opis.",
     "I'm in the post office."
    ],
    [
     "Pusi i stap long rum kuk.",
     "The cat is in the kitchen."
    ],
    [
     "Pusi slip i stap long tebol.",
     "The cat is sleeping on the table."
    ],
    [
     "Yu stap long Saina.",
     "You're in China."
    ],
    [
     "Smolhaus i stap we?",
     "Where is the toilet?"
    ]
   ],
   "drills": [
    [
     "Say in Tok Pisin: I'm in the post office.",
     [
      "Mi stap long pos opis."
     ]
    ],
    [
     "Say in Tok Pisin: The cat is in the kitchen.",
     [
      "Pusi i stap long rum kuk."
     ]
    ],
    [
     "Ask in Tok Pisin: Where is the toilet?",
     [
      "Smolhaus i stap we?"
     ]
    ],
    [
     "Say in Tok Pisin: You're in China.",
     [
      "Yu stap long Saina."
     ]
    ],
    [
     "Say in Tok Pisin: The cat is sleeping on the table.",
     [
      "Pusi slip i stap long tebol."
     ]
    ]
   ],
   "mistake": [
    "Pusi em rum kuk.",
    "Pusi i stap long rum kuk.",
    "To say where something is you need stap long; without stap the sentence says what something is, not where it is."
   ]
  },
  "dialogue": {
   "title": "Smolhaus i stap we?",
   "lines": [
    [
     "A",
     "Skius.",
     "Excuse me."
    ],
    [
     "B",
     "Yu olsem wanem?",
     "What's up with you?"
    ],
    [
     "A",
     "Smolhaus i stap we?",
     "Where is the toilet?"
    ],
    [
     "B",
     "Em i stap insait, klostu long rum kuk.",
     "It is inside, near the kitchen."
    ],
    [
     "A",
     "Na pos opis i stap we?",
     "And where is the post office?"
    ],
    [
     "B",
     "Pos opis i stap longwe liklik.",
     "The post office is a little far away."
    ],
    [
     "A",
     "Tenkyu.",
     "Thank you!"
    ],
    [
     "B",
     "Nogat samting.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "Where is the toilet?",
     "a": [
      "Inside, near the kitchen",
      "near the kitchen"
     ]
    },
    {
     "q": "Is the post office near?",
     "a": [
      "No, it is a little far",
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe where people, animals and things are in your home and your neighbourhood: where you are, where a pet is, and which places are near or far.",
   "sub": "A good answer uses stap long for each place, i before stap after a noun, and klostu or longwe at least once.",
   "use": [
    "rum kuk",
    "aninit",
    "klostu"
   ],
   "model": [
    "Mi stap long haus. Pusi i stap long rum kuk. Dok i stap aninit long tebol. Smolhaus i stap autsait. Sios i stap klostu, tasol pos opis i stap longwe.",
    "Each sentence names a place with stap long, and the last one contrasts klostu and longwe."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Mi save long tok Inglis: knowing languages",
  "goal": "Say which languages you know and how well, ask others, and say when you do not understand.",
  "can": [
   "Say Mi no save gut long Tok Pisin",
   "Ask Yu save long tok Inglis, a? and Husat i save long tok Inglis?",
   "Say Mi no harim tok bilong yu when you do not understand"
  ],
  "words": [
   [
    "save long",
    "know, be able to speak",
    "phrase"
   ],
   [
    "save gut",
    "know well",
    "phrase"
   ],
   [
    "tok ples",
    "language",
    "n"
   ],
   [
    "tok Inglis",
    "English",
    "n"
   ],
   [
    "Tok Pisin",
    "Tok Pisin",
    "n"
   ],
   [
    "harim",
    "hear, understand",
    "v"
   ],
   [
    "lainim",
    "learn",
    "v"
   ],
   [
    "isi",
    "easy; slowly",
    "adj"
   ],
   [
    "grama",
    "grammar",
    "n"
   ],
   [
    "Yurop",
    "Europe",
    "n"
   ],
   [
    "nupela",
    "new",
    "adj"
   ],
   [
    "traim",
    "try",
    "v"
   ]
  ],
  "grammar": {
   "title": "Knowing and speaking languages: save long",
   "summary": "save long plus a language means know or speak it: Mi no save gut long Tok Pisin means I can't speak Tok Pisin well.",
   "body": [
    "To say that someone knows a language, use **save long** and the language: **Yu save long tok Inglis, a?** asks whether you speak English. The language follows **long**.",
    "Add **gut** after **save** to say how well: **Mi no save gut long Tok Pisin.** means I can't speak Tok Pisin well. The negative **no** comes before **save**, as with other verbs.",
    "**Mi no save.** on its own means I don't know. Do not confuse this **save** (know) with the habitual **save** you met before a verb, as in **Tom i save go long haus blong mama na papa bilong em long olgeta wiken.** (Tom goes to his parents' house every weekend): there **save** means usually.",
    "A question can end in **a?** when you expect agreement: **Yu save long tok Inglis, a?** To ask whether anyone present speaks a language, use **husat**: **Husat i save long tok Inglis?**",
    "When you do not understand, say **Mi no harim tok bilong yu.** Literally it is I don't hear your talk; it is the usual way to say I don't understand. The word **tok** also means language: **Hamas tok i stap long Yurop?** (how many languages are there in Europe?)."
   ],
   "ex": [
    [
     "Mi no save gut long Tok Pisin.",
     "I can't speak Tok Pisin well."
    ],
    [
     "Yu save long tok Inglis, a?",
     "Do you speak English?"
    ],
    [
     "Husat i save long tok Inglis?",
     "Is there someone here who speaks English?"
    ],
    [
     "Mi no save.",
     "I don't know."
    ],
    [
     "Mi no harim tok bilong yu.",
     "I don't understand."
    ],
    [
     "Hamas tok i stap long Yurop?",
     "How many languages are there in Europe?"
    ]
   ],
   "drills": [
    [
     "Say in Tok Pisin: I can't speak Tok Pisin well.",
     [
      "Mi no save gut long Tok Pisin."
     ]
    ],
    [
     "Ask in Tok Pisin, expecting a yes: Do you speak English?",
     [
      "Yu save long tok Inglis, a?"
     ]
    ],
    [
     "Ask in Tok Pisin, with husat: Is there someone here who speaks English?",
     [
      "Husat i save long tok Inglis?"
     ]
    ],
    [
     "Say in Tok Pisin: I don't know.",
     [
      "Mi no save."
     ]
    ],
    [
     "Say in Tok Pisin, with harim: I don't understand.",
     [
      "Mi no harim tok bilong yu."
     ]
    ],
    [
     "Ask in Tok Pisin: How many languages are there in Europe?",
     [
      "Hamas tok i stap long Yurop?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yu save long tok Inglis?",
   "lines": [
    [
     "A",
     "Gutpela long bungim yu.",
     "Nice to meet you."
    ],
    [
     "B",
     "Yu save long tok Inglis, a?",
     "Do you speak English?"
    ],
    [
     "A",
     "Yes, mi save long tok Inglis. Yu save long Tok Pisin?",
     "Yes, I speak English. Do you speak Tok Pisin?"
    ],
    [
     "B",
     "Mi no save gut long Tok Pisin.",
     "I can't speak Tok Pisin well."
    ],
    [
     "A",
     "Tok Pisin em i isi long lainim.",
     "Tok Pisin is easy to learn."
    ],
    [
     "B",
     "Mi no harim tok bilong yu. Plis, tok isi isi.",
     "I don't understand. Please speak slowly."
    ],
    [
     "A",
     "Tok Pisin em i isi.",
     "Tok Pisin is easy."
    ],
    [
     "B",
     "Tenkyu. Mi bai traim gen.",
     "Thank you. I will try again."
    ]
   ],
   "qs": [
    {
     "q": "Which language does A speak?",
     "a": [
      "English",
      "English and Tok Pisin"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "Speak slowly",
      "to speak slowly"
     ]
    }
   ]
  },
  "text": {
   "title": "Mi lainim Tok Pisin",
   "kind": "Story",
   "paras": [
    [
     "Nem bilong mi Jack. Mi stap long Saina. Mi save long tok Inglis, tasol mi no save gut long Tok Pisin.",
     "My name is Jack. I live in China. I know English, but I can't speak Tok Pisin well."
    ],
    [
     "Nau mi lainim Tok Pisin. Grama bilong em i isi, tasol mi mas lainim planti nupela samting.",
     "Now I am learning Tok Pisin. Its grammar is easy, but I must learn many new things."
    ],
    [
     "Sampela taim mi no harim tok bilong ol manmeri. Mi tok, plis, tok isi isi. Mi bai traim gen.",
     "Sometimes I don't understand people. I say, please speak slowly. I will try again."
    ]
   ],
   "qs": [
    {
     "q": "Where does Jack live?",
     "a": [
      "In China",
      "China"
     ]
    },
    {
     "q": "Which language does Jack know well?",
     "a": [
      "English"
     ]
    },
    {
     "q": "What does Jack say when he does not understand?",
     "a": [
      "Please speak slowly",
      "plis, tok isi isi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about the languages you know: which ones you speak, how well, what you are learning now, and what you do when you do not understand someone.",
   "sub": "A good answer uses save long and save gut, says what you are learning with lainim, and includes Mi no harim tok bilong yu or a request to speak slowly.",
   "use": [
    "save long",
    "lainim",
    "isi"
   ],
   "model": [
    "Mi save long tok Inglis. Mi no save gut long Tok Pisin, tasol mi lainim em nau. Grama bilong Tok Pisin i isi. Sampela taim mi no harim tok bilong ol manmeri, olsem na mi tok, plis, tok isi isi.",
    "It moves from what the writer knows to what they are learning and how they cope when they do not understand."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Pastaim, bihain, long pinis: telling events in order",
  "goal": "Tell a sequence of events in order with pastaim, bihain and long pinis.",
  "can": [
   "Mark the first step with pastaim",
   "Move the story on with bihain and close it with long pinis",
   "Chain actions with na i"
  ],
  "words": [
   [
    "pastaim",
    "first, beforehand",
    "adv"
   ],
   [
    "bihain",
    "then, afterwards",
    "adv"
   ],
   [
    "long pinis",
    "finally, in the end",
    "phrase"
   ],
   [
    "go antap",
    "go up",
    "v"
   ],
   [
    "steij",
    "stage",
    "n"
   ],
   [
    "bihainim",
    "follow",
    "v"
   ],
   [
    "kisim wok",
    "take up a job",
    "phrase"
   ],
   [
    "sekim",
    "check",
    "v"
   ],
   [
    "stoa",
    "shop, store",
    "n"
   ],
   [
    "wokabaut",
    "walk",
    "v"
   ],
   [
    "go bek",
    "go back",
    "v"
   ],
   [
    "Sande",
    "Sunday",
    "n"
   ]
  ],
  "grammar": {
   "title": "Putting events in sequence",
   "summary": "bihain at the start of a sentence moves a story on: Bihain Whirling Dervishes i go antap long steij means then the Whirling Dervishes took to the stage.",
   "body": [
    "**pastaim** marks what happens first. It can stand before the verb, as in **Long sekim dispela man o meri i stap long hevi, pastaim yu mas mekim sevei long ples we hevi i kamap long lukim olsem yu i stap seif.** (to check the victim, you must first survey the scene), or after the person, as in **yu mas tokim 'travel agent' pastaim** (you must tell the travel agent first).",
    "**bihain** at the start of a sentence means then or afterwards: **Bihain Whirling Dervishes i go antap long steij (stage).** At the end of a phrase it means later: **Lukim yu bihain.** (see you later).",
    "**long pinis** opens the last event: **Long pinis, 'dance group' bilong Turkey Fire of Anatolia i mekim wanpela 'show' ol i kolim \"Troy\".** (to finish, the Turkish dance group performed the show Troy).",
    "Inside one sentence, actions by the same person follow each other with **na i**: **Liggins i bihainim papa bilong em na i kisim wok long sait bilong marasin.** (Liggins followed his father and took up a career in medicine). The order of the clauses is the order of the events."
   ],
   "ex": [
    [
     "Bihain Whirling Dervishes i go antap long steij (stage).",
     "Then Whirling Dervishes took to the stage."
    ],
    [
     "Long pinis, 'dance group' bilong Turkey Fire of Anatolia i mekim wanpela 'show' ol i kolim \"Troy\".",
     "To finish, Turkish dance group Fire of Anatolia performed the show Troy."
    ],
    [
     "Liggins i bihainim papa bilong em na i kisim wok long sait bilong marasin.",
     "Liggins followed in his father's footsteps and entered a career in medicine."
    ],
    [
     "Long sekim dispela man o meri i stap long hevi, pastaim yu mas mekim sevei long ples we hevi i kamap long lukim olsem yu i stap seif.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Sampela senis o rikwes em yu mas tokim 'travel agent' pastaim na i no go stret long hotel.",
     "Any amendments or requests should go through the travel agent first and not directly to the hotel."
    ],
    [
     "Lukim yu bihain.",
     "See you later."
    ]
   ],
   "drills": [
    [
     "Say in Tok Pisin: See you later.",
     [
      "Lukim yu bihain."
     ]
    ],
    [
     "Translate into Tok Pisin: Then Whirling Dervishes took to the stage.",
     [
      "Bihain Whirling Dervishes i go antap long steij (stage)."
     ]
    ],
    [
     "Translate into Tok Pisin: Liggins followed his father and took up a career in medicine.",
     [
      "Liggins i bihainim papa bilong em na i kisim wok long sait bilong marasin."
     ]
    ],
    [
     "Say in Tok Pisin, with pastaim: First I went to church.",
     [
      "Pastaim mi go long sios."
     ]
    ],
    [
     "Say in Tok Pisin, with long pinis: Finally we went back home.",
     [
      "Long pinis, mipela i go bek long haus."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yu mekim wanem long Sande?",
   "lines": [
    [
     "A",
     "Yu mekim wanem long Sande?",
     "What did you do on Sunday?"
    ],
    [
     "B",
     "Pastaim mi go long sios.",
     "First I went to church."
    ],
    [
     "A",
     "Na bihain?",
     "And then?"
    ],
    [
     "B",
     "Bihain mi wokabaut i go long haus bilong brata bilong mi.",
     "Then I walked to my brother's house."
    ],
    [
     "A",
     "Yupela i mekim wanem long haus bilong em?",
     "What did you do at his house?"
    ],
    [
     "B",
     "Mipela i kaikai na mipela i stori. Long pinis, mi go bek long haus na mi slip.",
     "We ate and we talked. Finally I went back home and slept."
    ],
    [
     "A",
     "Gutpela Tru!",
     "Well done!"
    ],
    [
     "B",
     "Lukim yu bihain.",
     "See you later."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first on Sunday?",
     "a": [
      "Went to church",
      "went to church"
     ]
    },
    {
     "q": "Where did B walk to after that?",
     "a": [
      "To his brother's house",
      "brother's house"
     ]
    }
   ]
  },
  "text": {
   "title": "Sande bilong mi",
   "kind": "Story",
   "paras": [
    [
     "Long Sande mi kirap long moning. Pastaim mi dringim wara na mi kaikai. Bihain mi go long sios wantaim mama bilong mi.",
     "On Sunday I got up in the morning. First I drank water and ate. Then I went to church with my mother."
    ],
    [
     "Bihain long sios, mipela i wokabaut i go long stoa. Mama i baim kaikai na mi karim.",
     "After church we walked to the shop. Mother bought food and I carried it."
    ],
    [
     "Long pinis, mipela i go bek long haus. Mi ritim wanpela buk na mi slip.",
     "Finally we went back home. I read a book and I slept."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer do first on Sunday morning?",
     "a": [
      "Drank water and ate",
      "drank water and ate food"
     ]
    },
    {
     "q": "Where did they go after church?",
     "a": [
      "To the shop",
      "the shop"
     ]
    },
    {
     "q": "What did the writer do at the end of the day?",
     "a": [
      "Read a book and slept",
      "read a book and went to sleep"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Taim, bipo long, bihain long: when, before, after",
  "goal": "Link two events in time with taim (when), bipo long (before), bihain long (after) and i go inap long (until).",
  "can": [
   "Say when something happens with taim …",
   "Place events with bipo long and bihain long",
   "Say until with i go inap long"
  ],
  "words": [
   [
    "bipo long",
    "before",
    "prep"
   ],
   [
    "bihain long",
    "after",
    "prep"
   ],
   [
    "i go inap long",
    "until",
    "phrase"
   ],
   [
    "ringim",
    "call on the phone",
    "v"
   ],
   [
    "tausen",
    "thousand",
    "num"
   ],
   [
    "stat",
    "start, begin",
    "v"
   ],
   [
    "tudak",
    "darkness",
    "n"
   ],
   [
    "raun",
    "tour, travel around",
    "v"
   ],
   [
    "aua",
    "hour",
    "n"
   ],
   [
    "wet",
    "wait",
    "v"
   ],
   [
    "Septemba",
    "September",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses: taim, bipo long, bihain long",
   "summary": "taim introduces a when clause: Taim yu ringim sampela lain we i stap tausen 'mile' longwe, yu wok long yusim wanpela 'satellite' means when you call someone far away, you are using a satellite.",
   "body": [
    "**taim** at the start of a clause means when: **Taim yu ringim sampela lain we i stap tausen 'mile' longwe, yu wok long yusim wanpela 'satellite'.** The **taim** clause can also come last: **pensil (pencil) em i bin wanpela gutpela pren bilong planti manmeri taim em i bin kamap** (the pencil was a good friend to many people when it came out).",
    "**bipo long** means before. It can be followed by a noun, as in **Bipo long The Simpsons Simon i bin wok long kainkain posisen bilong ol sampela 'show'.**, or by a whole clause, as in **yu ken lukim ol tu bipo long 'show' i stat** (before the show begins).",
    "**bihain long** means after, and **tasol** right after it narrows the time: **Bihain tasol long 11:00, ol lain bilong protes i pasim rot bilong kar long 'northbound carriage' long Whitehall.** (just after 11:00, protesters blocked traffic).",
    "**i go inap long** means until: **Dispela 'rock band' i sapos long raun long United States na Canada i go inap long Septemba 16.** (the band was due to tour until September 16)."
   ],
   "ex": [
    [
     "Taim yu ringim sampela lain we i stap tausen 'mile' longwe, yu wok long yusim wanpela 'satellite'.",
     "When you call someone who is thousands of miles away, you are using a satellite."
    ],
    [
     "Olsem na, pensil (pencil) em i bin wanpela gutpela pren bilong planti manmeri taim em i bin kamap.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Bipo long The Simpsons Simon i bin wok long kainkain posisen bilong ol sampela 'show'.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Yu ken lukim ol 'pyramid' long tudak na yu ken lukim ol tu bipo long 'show' i stat.",
     "You can see the pyramids in the dark and you can see them in silence before the show begins."
    ],
    [
     "Bihain tasol long 11:00, ol lain bilong protes i pasim rot bilong kar long 'northbound carriage' long Whitehall.",
     "Just after 11:00, protesters blocked traffic on the northbound carriage in Whitehall."
    ],
    [
     "Dispela 'rock band' i sapos long raun long United States na Canada i go inap long Septemba 16.",
     "The rock band was due to tour the United States and Canada until September 16."
    ]
   ],
   "drills": [
    [
     "Translate into Tok Pisin: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "Bipo long The Simpsons Simon i bin wok long kainkain posisen bilong ol sampela 'show'."
     ]
    ],
    [
     "Translate into Tok Pisin: The rock band was due to tour the United States and Canada until September 16.",
     [
      "Dispela 'rock band' i sapos long raun long United States na Canada i go inap long Septemba 16."
     ]
    ],
    [
     "Translate into Tok Pisin: When you call someone who is thousands of miles away, you are using a satellite.",
     [
      "Taim yu ringim sampela lain we i stap tausen 'mile' longwe, yu wok long yusim wanpela 'satellite'."
     ]
    ],
    [
     "Ask in Tok Pisin: When do you get off work?",
     [
      "Wanem taim bai yu pinis long wok?"
     ]
    ],
    [
     "Say in Tok Pisin, starting with taim: When I finish, I will call my mother.",
     [
      "Taim mi pinis, bai mi ringim mama bilong mi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wanem taim bai yu pinis?",
   "lines": [
    [
     "A",
     "Wanem taim bai yu pinis long wok?",
     "When do you get off work?"
    ],
    [
     "B",
     "Bai mi pinis bihain long tupela aua.",
     "I will finish in two hours."
    ],
    [
     "A",
     "Taim yu pinis, yu laik go kaikai wantaim mi?",
     "When you finish, do you want to go and eat with me?"
    ],
    [
     "B",
     "Orait. Tasol bipo long mi kam, mi mas ringim mama bilong mi.",
     "All right. But before I come, I must call my mother."
    ],
    [
     "A",
     "Orait. Mi bai wet i go inap long yu kam.",
     "All right. I will wait until you come."
    ],
    [
     "B",
     "Tenkyu. Lukim yu bihain.",
     "Thank you. See you later."
    ]
   ],
   "qs": [
    {
     "q": "When will B finish work?",
     "a": [
      "In two hours",
      "after two hours"
     ]
    },
    {
     "q": "What must B do before coming?",
     "a": [
      "Call his mother",
      "call her mother"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wankain olsem, narakain: same and different",
  "goal": "Say that things are the same, alike or different with wankain, wankain olsem, luk olsem and narakain.",
  "can": [
   "Say just like with wankain olsem and the same with wankain",
   "Say look like with luk olsem",
   "Say different with narakain"
  ],
  "words": [
   [
    "wankain",
    "the same",
    "adj"
   ],
   [
    "wankain olsem",
    "just like",
    "phrase"
   ],
   [
    "narakain",
    "different",
    "adj"
   ],
   [
    "luk olsem",
    "look like",
    "phrase"
   ],
   [
    "min olsem",
    "mean",
    "phrase"
   ],
   [
    "kain",
    "kind, sort",
    "n"
   ],
   [
    "skai",
    "sky",
    "n"
   ],
   [
    "ailan",
    "island",
    "n"
   ],
   [
    "siti",
    "city",
    "n"
   ],
   [
    "kar",
    "car",
    "n"
   ],
   [
    "kalsa",
    "culture",
    "n"
   ],
   [
    "solwara",
    "sea",
    "n"
   ]
  ],
  "grammar": {
   "title": "Similarity and difference",
   "summary": "luk olsem means look like: Dispela 'capsule' bai luk olsem wanpela 'shooting star' i muv antap long skai means the capsule will look like a shooting star crossing the sky.",
   "body": [
    "**luk olsem** plus a noun means look like: **Dispela 'capsule' bai luk olsem wanpela 'shooting star' i muv antap long skai.** It also works in the past: **Ol i luk olsem ol rum.** (they looked like rooms).",
    "**wankain olsem** means just like, in the same way as: **Em i luk 'transparent' wankain olsem wara i 'transparent'.** (it's transparent just the way water is). Before a noun, **wankain** alone means the same: **Em i gat wankain 'molecular structure' maski em i wanpela win, wara, o stronpela samting.**",
    "**narakain** means different, and after a verb it means differently: **yu mas sekim olsem yu kolim 'r' na 'rr' narakain** (make sure to pronounce r and rr differently). To say different from, use **narakain long**: **'Mysticism' em i narakain long ol narapela kain bilip** (mysticism differs from other forms of belief).",
    "**min olsem** explains what a word means: **'caro' em i min olsem dia** (caro means dear)."
   ],
   "ex": [
    [
     "Dispela 'capsule' bai luk olsem wanpela 'shooting star' i muv antap long skai.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "Ol i luk olsem ol rum. Em i namba wan man long lukim ol 'cell' we i dai pinis.",
     "They looked like rooms. He was the first person to observe dead cells."
    ],
    [
     "Em bai mekim ol pasin we wara i save mekim. Em i luk 'transparent' wankain olsem wara i 'transparent'.",
     "It's going to behave like water. It's transparent just the way water is."
    ],
    [
     "Em i gat wankain 'molecular structure' maski em i wanpela win, wara, o stronpela samting.",
     "It has the same molecular structure whether it is a gas, liquid, or solid."
    ],
    [
     "Na tu, yu mas sekim olsem yu kolim 'r' na 'rr' narakain: 'caro' em i min olsem dia, na 'carro' em i min olsem 'chariot'.",
     "Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ]
   ],
   "drills": [
    [
     "Translate into Tok Pisin: The capsule will look much like a shooting star going across the sky.",
     [
      "Dispela 'capsule' bai luk olsem wanpela 'shooting star' i muv antap long skai."
     ]
    ],
    [
     "Translate into Tok Pisin: They looked like rooms. He was the first person to observe dead cells.",
     [
      "Ol i luk olsem ol rum. Em i namba wan man long lukim ol 'cell' we i dai pinis."
     ]
    ],
    [
     "Translate into Tok Pisin: It has the same molecular structure whether it is a gas, liquid, or solid.",
     [
      "Em i gat wankain 'molecular structure' maski em i wanpela win, wara, o stronpela samting."
     ]
    ],
    [
     "Translate into Tok Pisin: Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot.",
     [
      "Na tu, yu mas sekim olsem yu kolim 'r' na 'rr' narakain: 'caro' em i min olsem dia, na 'carro' em i min olsem 'chariot'."
     ]
    ],
    [
     "Say in Tok Pisin, with narakain: My village is different.",
     [
      "Ples bilong mi i narakain.",
      "Ples bilong mi em i narakain."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ples bilong yu i wankain?",
   "lines": [
    [
     "A",
     "Ples bilong yu we?",
     "Where are you from?"
    ],
    [
     "B",
     "Ples bilong mi em wanpela ailan.",
     "My home is an island."
    ],
    [
     "A",
     "Em i wankain olsem ples bilong mi? Ples bilong mi i stap klostu long solwara.",
     "Is it like my home? My home is near the sea."
    ],
    [
     "B",
     "Nogat, em i narakain. Ples bilong mi i liklik na i no gat kar.",
     "No, it's different. My home is small and has no cars."
    ],
    [
     "A",
     "Ples bilong mi i bikpela na i gat planti kar.",
     "My home is big and has many cars."
    ],
    [
     "B",
     "Tasol yumi tupela i save long wankain tok ples.",
     "But the two of us know the same language."
    ],
    [
     "A",
     "Tru. Tok ples bilong yu i luk olsem tok ples bilong mi.",
     "True. Your language looks like mine."
    ]
   ],
   "qs": [
    {
     "q": "What kind of place is B's home?",
     "a": [
      "An island",
      "a small island"
     ]
    },
    {
     "q": "What do A and B have that is the same?",
     "a": [
      "The same language",
      "a language"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Compare two places you know, such as your village and a city: say what is different about them, what is the same, and what one of them looks like.",
   "sub": "A good answer uses narakain (or narakain long), wankain for something shared, and luk olsem for a comparison.",
   "use": [
    "wankain",
    "narakain",
    "luk olsem"
   ],
   "model": [
    "Ples bilong mi em wanpela ailan. Em i narakain long siti. Long siti i gat planti kar, tasol long ples bilong mi i no gat kar. Tasol ol manmeri long tupela ples i gat wankain pasin: ol i laikim famili. Long nait, skai long ples bilong mi i luk olsem wanpela bikpela lait.",
    "It contrasts with narakain long and tasol, then names a shared trait with wankain and closes with a luk olsem image."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Long kisim …, bikos …: purpose and reason",
  "goal": "Give the purpose of an action with long plus a verb, and the reason with bikos and bikos long.",
  "can": [
   "Open a sentence with a purpose: Long kisim …, …",
   "Give a reason with bikos plus a clause",
   "Give a cause with bikos long plus a noun"
  ],
  "words": [
   [
    "bikos",
    "because",
    "conj"
   ],
   [
    "bikos long",
    "because of",
    "phrase"
   ],
   [
    "lusim",
    "leave",
    "v"
   ],
   [
    "pulapim",
    "fill in, fill up",
    "v"
   ],
   [
    "pepa",
    "paper, form",
    "n"
   ],
   [
    "polis",
    "police",
    "n"
   ],
   [
    "rausim",
    "get rid of, remove",
    "v"
   ],
   [
    "sapot",
    "support",
    "n"
   ],
   [
    "klia gut",
    "understand well",
    "phrase"
   ],
   [
    "lokel",
    "local",
    "adj"
   ],
   [
    "visa",
    "visa",
    "n"
   ],
   [
    "tok orait",
    "permission, permit",
    "n"
   ]
  ],
  "grammar": {
   "title": "Purpose with long, reason with bikos",
   "summary": "long plus a verb gives a purpose: Long kisim ol gutpela hap bilong lukim Hong Kong, lusim ailan means to get the best views of Hong Kong, leave the island.",
   "body": [
    "A sentence can open with **long** plus a verb to state the purpose, followed by what you must do: **Long kisim ol gutpela hap bilong lukim Hong Kong, lusim ailan na go long fran bilong wara long Kowloon long hapsait.** (to get the best views of Hong Kong, leave the island).",
    "The main clause after a purpose often contains **mas** or **bai**: **Long go bek long level bilong eneji (energy) we ol i bin stap long en, ol i mas rausim ol narapela eneji we ol i kisim long lait.** and **Long mekim dispela yu bai pulapim wanpela pepa wantaim ol lokel polis o go lukim ol ofis bilong 'immigration'.**",
    "**bikos** plus a clause gives the reason: **Northern Rock i bin nidim sapot bikos em i bin stap insait long 'subprime mortage crisis' long 2007.** The **bikos** clause may also come first: **Bikos ol i wok gut wantaim ol 'submarine', bihain long woa ol i no trastim ol German long i gat ol 'submarine'.**",
    "Before a noun, use **bikos long** (because of): **wanpela 'apartment' long Macbeth Street i paia bikos long ges (gas) i lik (leak)** (an apartment exploded due to a gas leak)."
   ],
   "ex": [
    [
     "Long kisim ol gutpela hap bilong lukim Hong Kong, lusim ailan na go long fran bilong wara long Kowloon long hapsait.",
     "To get the best views of Hong Kong, leave the island and head for the Kowloon waterfront opposite."
    ],
    [
     "Long go bek long level bilong eneji (energy) we ol i bin stap long en, ol i mas rausim ol narapela eneji we ol i kisim long lait.",
     "To return to their previous energy level, they must get rid of the extra energy they got from the light."
    ],
    [
     "Long mekim dispela yu bai pulapim wanpela pepa wantaim ol lokel polis o go lukim ol ofis bilong 'immigration'.",
     "This might require filling out a form with the local police or a visit to the immigration offices."
    ],
    [
     "Northern Rock i bin nidim sapot bikos em i bin stap insait long 'subprime mortage crisis' long 2007.",
     "Northern Rock had required support due to its exposure during the subprime mortgage crisis in 2007."
    ],
    [
     "Bikos ol i wok gut wantaim ol 'submarine', bihain long woa ol i no trastim ol German long i gat ol 'submarine'.",
     "Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ],
    [
     "Ol ripot i tok olsem, wanpela 'apartment' long Macbeth Street i paia bikos long ges (gas) i lik (leak).",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ]
   ],
   "drills": [
    [
     "Translate into Tok Pisin: To get the best views of Hong Kong, leave the island and head for the Kowloon waterfront opposite.",
     [
      "Long kisim ol gutpela hap bilong lukim Hong Kong, lusim ailan na go long fran bilong wara long Kowloon long hapsait."
     ]
    ],
    [
     "Translate into Tok Pisin: This might require filling out a form with the local police or a visit to the immigration offices.",
     [
      "Long mekim dispela yu bai pulapim wanpela pepa wantaim ol lokel polis o go lukim ol ofis bilong 'immigration'."
     ]
    ],
    [
     "Translate into Tok Pisin: Because of their success with submarines, after the war Germans aren't trusted to have many of them.",
     [
      "Bikos ol i wok gut wantaim ol 'submarine', bihain long woa ol i no trastim ol German long i gat ol 'submarine'."
     ]
    ],
    [
     "Translate into Tok Pisin: Northern Rock had required support due to its exposure during the subprime mortgage crisis in 2007.",
     [
      "Northern Rock i bin nidim sapot bikos em i bin stap insait long 'subprime mortage crisis' long 2007."
     ]
    ],
    [
     "Say in Tok Pisin, opening with the purpose: To get a visa, you must fill in this form.",
     [
      "Long kisim visa, yu mas pulapim dispela pepa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Long kisim visa",
   "lines": [
    [
     "A",
     "Gude. Mi laik kisim visa.",
     "Hello. I want to get a visa."
    ],
    [
     "B",
     "Long kisim visa, yu mas pulapim dispela pepa.",
     "To get a visa, you must fill in this form."
    ],
    [
     "A",
     "Bilong wanem mi mas pulapim pepa?",
     "Why must I fill in a form?"
    ],
    [
     "B",
     "Bikos mipela i mas save long nem bilong yu na ples bilong yu.",
     "Because we must know your name and where you are from."
    ],
    [
     "A",
     "Orait. Na bihain mi mas mekim wanem?",
     "All right. And afterwards what must I do?"
    ],
    [
     "B",
     "Bihain, go lukim ol lokel polis long kisim tok orait.",
     "Afterwards, go and see the local police to get permission."
    ],
    [
     "A",
     "Tenkyu.",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What must A do to get a visa?",
     "a": [
      "Fill in a form",
      "fill in the form"
     ]
    },
    {
     "q": "Why must A fill in the form?",
     "a": [
      "Because they must know A's name and home",
      "so they know his name and where he is from"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ol i bin bildim: impersonal and passive statements",
  "goal": "Report what is done without naming who does it, using impersonal ol i and a fronted topic with em.",
  "can": [
   "Use impersonal ol i for a passive meaning: Tude ol i save yusim ol komputa",
   "Front the thing affected and resume it with em … ol i …",
   "Keep bin, bai and save inside the impersonal clause"
  ],
  "words": [
   [
    "bildim",
    "build",
    "v"
   ],
   [
    "postim",
    "post, publish",
    "v"
   ],
   [
    "ripotim",
    "report",
    "v"
   ],
   [
    "pasindia",
    "passenger",
    "n"
   ],
   [
    "komputa",
    "computer",
    "n"
   ],
   [
    "piksa",
    "picture",
    "n"
   ],
   [
    "vidio",
    "video",
    "n"
   ],
   [
    "senisim",
    "change, alter",
    "v"
   ],
   [
    "visita",
    "visitor",
    "n"
   ],
   [
    "atoriti",
    "authorities",
    "n"
   ],
   [
    "adres",
    "address",
    "n"
   ],
   [
    "sut marasin",
    "injection, vaccination",
    "n"
   ]
  ],
  "grammar": {
   "title": "Impersonal ol i and fronted topics",
   "summary": "Impersonal ol i gives a passive meaning: Tude ol i save yusim ol komputa long senisim ol piksa na vidio means computers today are used to change pictures and videos.",
   "body": [
    "Tok Pisin has no passive verb form. Where English says something is done, Tok Pisin says they do it, with **ol i** and no named doer: **Tude ol i save yusim ol komputa long senisim ol piksa na vidio.** (computers today are used to manipulate pictures and videos).",
    "To put the thing affected first, name it at the start, then continue with **em ol i** and the verb: **Ol Wagonways em ol i bin bildim long England taim bipo long '16th Century'.** (wagonways were built in England as early as the 16th century).",
    "Tense words stay in their usual place after **ol i**: **bin** for the past, as in **Ol namba wan 'case' bilong dispela sik long dispela sisen (season) em ol i bin ripotim long arere bilong Julai.**, and **bai** for the future, as in **Risalt bilong 'plotting analysis' em ol bai i postim long wanpela pablik websait.**",
    "The fronted thing can be picked up again by **ol** after the verb: **Golf wantaim ragbi (rugby) em ol i makim ol long go bek insait long Olympic Games.** (golf and rugby are set to return to the Olympic Games)."
   ],
   "ex": [
    [
     "Tude ol i save yusim ol komputa long senisim ol piksa na vidio.",
     "Computers today are used to manipulate pictures and videos."
    ],
    [
     "Ol Wagonways em ol i bin bildim long England taim bipo long '16th Century'.",
     "Wagonways were built in England as early as the 16th Century."
    ],
    [
     "Ol namba wan 'case' bilong dispela sik long dispela sisen (season) em ol i bin ripotim long arere bilong Julai.",
     "The first cases of the disease this season were reported in late July."
    ],
    [
     "Risalt bilong 'plotting analysis' em ol bai i postim long wanpela pablik websait.",
     "The result of plotting analysis will be posted to a public website."
    ],
    [
     "Golf wantaim ragbi (rugby) em ol i makim ol long go bek insait long Olympic Games.",
     "Both golf and rugby are set to return to the Olympic Games."
    ],
    [
     "Ol i givim wara long ol pasindia taim ol i wet i stap long ples we i hot. Mak bilong dispela hot em 90(F)-'degree'.",
     "Passengers were given water as they waited in 90(F)-degree heat."
    ]
   ],
   "drills": [
    [
     "Translate into Tok Pisin: Computers today are used to manipulate pictures and videos.",
     [
      "Tude ol i save yusim ol komputa long senisim ol piksa na vidio."
     ]
    ],
    [
     "Translate into Tok Pisin: Wagonways were built in England as early as the 16th Century.",
     [
      "Ol Wagonways em ol i bin bildim long England taim bipo long '16th Century'."
     ]
    ],
    [
     "Translate into Tok Pisin: The result of plotting analysis will be posted to a public website.",
     [
      "Risalt bilong 'plotting analysis' em ol bai i postim long wanpela pablik websait."
     ]
    ],
    [
     "Translate into Tok Pisin: The first cases of the disease this season were reported in late July.",
     [
      "Ol namba wan 'case' bilong dispela sik long dispela sisen (season) em ol i bin ripotim long arere bilong Julai."
     ]
    ],
    [
     "Translate into Tok Pisin: Both golf and rugby are set to return to the Olympic Games.",
     [
      "Golf wantaim ragbi (rugby) em ol i makim ol long go bek insait long Olympic Games."
     ]
    ]
   ],
   "mistake": [
    "Ol Wagonways i bin bildim long England.",
    "Ol Wagonways em ol i bin bildim long England taim bipo long '16th Century'.",
    "Without ol i the wagonways would be the builders; the impersonal ol i shows that someone else built them."
   ]
  },
  "dialogue": {
   "title": "Nupela haus sik",
   "lines": [
    [
     "A",
     "Dispela nupela haus sik, wanem taim ol i bin bildim?",
     "This new hospital, when was it built?"
    ],
    [
     "B",
     "Ol i bin bildim long yia i go pinis.",
     "It was built last year."
    ],
    [
     "A",
     "Na wanem taim bai em i op?",
     "And when will it open?"
    ],
    [
     "B",
     "Ol i tok olsem em bai i op long wik i kam.",
     "They say it will open next week."
    ],
    [
     "A",
     "Ol i bin ripotim dispela long nius?",
     "Was this reported in the news?"
    ],
    [
     "B",
     "Yes. Ol i bin postim wanpela ripot long wanpela pablik websait.",
     "Yes. A report was posted on a public website."
    ],
    [
     "A",
     "Gutpela. Bai mi ritim.",
     "Good. I'll read it."
    ]
   ],
   "qs": [
    {
     "q": "When was the hospital built?",
     "a": [
      "Last year",
      "last year"
     ]
    },
    {
     "q": "Where was the report posted?",
     "a": [
      "On a public website",
      "a public website"
     ]
    }
   ]
  },
  "text": {
   "title": "Bipo long yu go long narapela kantri",
   "kind": "Article",
   "paras": [
    [
     "Planti gavman i tok olsem olgeta visita em kam long kantri bilong ol, ol i lusim wanpela kantri i mas kisim sut marasin bilong banisim ol long ol kainkain sik.",
     "Many governments require visitors entering, or residents leaving, their countries to be vaccinated for a range of diseases."
    ],
    [
     "'Registration' wanpela samting yu mas mekim insait long wok bilong 'visa'. Insait long sampela kantri, yu mas 'register' olsem yu i stap na adres we yu bai stap long en wantaim ol lokel atoriti.",
     "Registration is an additional requirement for the visa process. In some countries, you must register your presence and address where you are staying with the local authorities."
    ],
    [
     "Yu mas lukim olsem yu save long wanem samting yu ken o i no inap long bringim i go insait long kantri na tokaut sapos mak bilong samting yu bringim em i go antap moa long wanem lo i tok orait long en.",
     "Make sure you know what you can and cannot bring in and declare anything over the legal limits."
    ]
   ],
   "qs": [
    {
     "q": "What do many governments require of visitors?",
     "a": [
      "Vaccination against a range of diseases",
      "to be vaccinated"
     ]
    },
    {
     "q": "In some countries, what must you register with the local authorities?",
     "a": [
      "Your presence and the address where you stay",
      "your address"
     ]
    },
    {
     "q": "What must you declare at the border?",
     "a": [
      "Anything over the legal limits",
      "goods over the legal limit"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "I mekim na: cause and effect",
  "goal": "Link causes to their effects across clauses and sentences with i mekim na, mekim … i kamap and kamapim.",
  "can": [
   "Say that one thing causes another with … i mekim na …",
   "Say make something happen with mekim … i kamap",
   "Link back to a previous sentence with Dispela i mekim na …"
  ],
  "words": [
   [
    "i mekim na",
    "causes, brings it about that",
    "phrase"
   ],
   [
    "kamapim",
    "bring about, cause",
    "v"
   ],
   [
    "pawa",
    "power",
    "n"
   ],
   [
    "senis",
    "change",
    "n"
   ],
   [
    "daunim",
    "reduce, lessen",
    "v"
   ],
   [
    "lida",
    "leader",
    "n"
   ],
   [
    "bagarap",
    "damage",
    "n"
   ],
   [
    "tok tambu",
    "ban, prohibition",
    "n"
   ],
   [
    "bihaintaim",
    "the future",
    "n"
   ],
   [
    "stretim",
    "fix, put right",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: i mekim na and kamapim",
   "summary": "X i mekim na Y means X causes Y: Ol intanesinol lo we i tok tambu long ol long baim samting i mekim na ol i no inap long baim nupela balus means international sanctions have meant that new aircraft cannot be bought.",
   "body": [
    "**i mekim na** joins a cause to its result: the cause is the subject, the result follows **na**. **Ol intanesinol lo we i tok tambu long ol long baim samting i mekim na ol i no inap long baim nupela balus.** (international sanctions have meant that new aircraft cannot be purchased). The same frame appears in the negative: **ol i no ting olsem dispela samting i mekim na bagarap i kamap long dispela 'shuttle'.**",
    "To link back to a whole previous sentence, start the next one with **Dispela i mekim na**: **Rom i bin go pas long lukautim wok bilong sios long tausen yia na planti pawa na moni i stap long Rom. Dispela i mekim na planti manmeri i wok long i gat tupela tingting sapos em i inapim dispela bilip, o nogat.**",
    "**mekim** plus a noun plus **i kamap** means make something happen: **Dispela pasin i save mekim hevi i kamap namel long ol lida na ol tim.** (this behaviour often causes rifts between the leaders and the team).",
    "**kamapim** (bring about) takes the effect directly as its object: **Dispela bikpela pawa bilong em i kamapim senis long olgeta manmeri.** Its counterpart **daunim** means lessen: **Ol dispela kain 'success story' i daunim ol pret we ol lain i gat long mekim senis, na i kamapim ol gutpela tingting long senis long kamap long bihaintaim.**"
   ],
   "ex": [
    [
     "Ol intanesinol lo we i tok tambu long ol long baim samting i mekim na ol i no inap long baim nupela balus.",
     "International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "Tasol, ol i no ting olsem dispela samting i mekim na bagarap i kamap long dispela 'shuttle'.",
     "However, they are not thought to have caused any damage to the shuttle."
    ],
    [
     "Rom i bin go pas long lukautim wok bilong sios long tausen yia na planti pawa na moni i stap long Rom. Dispela i mekim na planti manmeri i wok long i gat tupela tingting sapos em i inapim dispela bilip, o nogat.",
     "The central authority of the church had been in Rome for over a thousand years and this concentration of power and money led many to question whether this tenet was being met."
    ],
    [
     "Dispela pasin i save mekim hevi i kamap namel long ol lida na ol tim.",
     "This behavior oftentimes results in rifts between the leaders and the rest of the team."
    ],
    [
     "Dispela bikpela pawa bilong em i kamapim senis long olgeta manmeri. Stat long king na i go daun long ol manmeri nating we i no gat nem na namba.",
     "Its all-pervading power affected everyone from king to commoner."
    ],
    [
     "Ol dispela kain 'success story' i daunim ol pret we ol lain i gat long mekim senis, na i kamapim ol gutpela tingting long senis long kamap long bihaintaim.",
     "Such success stories lessened the fears of change, while creating positive inclinations toward change in the future."
    ]
   ],
   "drills": [
    [
     "Translate into Tok Pisin: International sanctions have meant that new aircraft cannot be purchased.",
     [
      "Ol intanesinol lo we i tok tambu long ol long baim samting i mekim na ol i no inap long baim nupela balus."
     ]
    ],
    [
     "Translate into Tok Pisin: However, they are not thought to have caused any damage to the shuttle.",
     [
      "Tasol, ol i no ting olsem dispela samting i mekim na bagarap i kamap long dispela 'shuttle'."
     ]
    ],
    [
     "Translate into Tok Pisin: This behavior oftentimes results in rifts between the leaders and the rest of the team.",
     [
      "Dispela pasin i save mekim hevi i kamap namel long ol lida na ol tim."
     ]
    ],
    [
     "Translate into Tok Pisin: Such success stories lessened the fears of change, while creating positive inclinations toward change in the future.",
     [
      "Ol dispela kain 'success story' i daunim ol pret we ol lain i gat long mekim senis, na i kamapim ol gutpela tingting long senis long kamap long bihaintaim."
     ]
    ],
    [
     "Translate into Tok Pisin, two sentences: Its all-pervading power affected everyone from king to commoner.",
     [
      "Dispela bikpela pawa bilong em i kamapim senis long olgeta manmeri. Stat long king na i go daun long ol manmeri nating we i no gat nem na namba."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bilong wanem rot i pas?",
   "lines": [
    [
     "A",
     "Bilong wanem rot i pas?",
     "Why is the road closed?"
    ],
    [
     "B",
     "Bikpela ren i kamap long nait, na dispela i mekim na wara i kapsait antap long rot.",
     "Heavy rain came in the night, and that caused water to spill over the road."
    ],
    [
     "A",
     "Ol kar i no inap long go?",
     "Can't the cars go?"
    ],
    [
     "B",
     "Nogat. Bagarap i kamap long rot na ol i mas stretim.",
     "No. The road was damaged and they must fix it."
    ],
    [
     "A",
     "Dispela hevi i save kamapim kros long ol manmeri.",
     "This trouble usually makes people angry."
    ],
    [
     "B",
     "Tru. Gavman i mas stretim rot hariap.",
     "True. The government must fix the road quickly."
    ]
   ],
   "qs": [
    {
     "q": "What caused the water to spill over the road?",
     "a": [
      "Heavy rain in the night",
      "rain"
     ]
    },
    {
     "q": "What does B say the government must do?",
     "a": [
      "Fix the road quickly",
      "fix the road"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about one change in your town or village (a new road, a new school, a new phone network) and explain its effects, good and bad, linking each cause to its result.",
   "sub": "A good answer names the change, uses kamapim or i mekim na for at least two effects, and starts one sentence with Dispela i mekim na to link back.",
   "use": [
    "kamapim",
    "i mekim na"
   ],
   "model": [
    "Nupela rot i kamapim bikpela senis long ples bilong mi. Bipo, ol manmeri i wokabaut longpela taim i go long haus sik. Nau ol kar i ken go hariap. Dispela i mekim na ol sikman i ken go long haus sik hariap. Tasol rot i mekim hevi i kamap tu, bikos sampela kar i ron spit nogut.",
    "It names the change with kamapim, links back with Dispela i mekim na, and balances the good effect with a hevi introduced by tasol and explained with bikos."
   ]
  }
 }
]);
