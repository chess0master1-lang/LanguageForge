import { advBlock } from './_adv.js';

// Luganda B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LG_4 = advBlock('lg', 37, [
 {
  "level": "A1",
  "title": "Essaawa mmeka? The clock and my day",
  "goal": "Tell the time on the Luganda clock and describe an ordinary day in short sentences.",
  "can": [
   "I can ask Weebaka ssaawa mmeka? and Olya ssaawa mmeka?",
   "I can read essaawa mukaaga ez’emisana as noon and ez’ekiro as midnight",
   "I can write five short sentences about my day"
  ],
  "words": [
   [
    "ssaawa",
    "hour, o’clock",
    "n"
   ],
   [
    "essaawa",
    "the hour, the time",
    "n"
   ],
   [
    "mukaaga",
    "six",
    "n"
   ],
   [
    "emisana",
    "daytime, in the day",
    "n"
   ],
   [
    "ekiro",
    "night, at night",
    "n"
   ],
   [
    "ku makya",
    "in the morning",
    "phrase"
   ],
   [
    "akawungeezi",
    "evening",
    "n"
   ],
   [
    "bbalaza",
    "Monday",
    "n"
   ],
   [
    "Ssande",
    "Sunday",
    "n"
   ],
   [
    "weebaka",
    "you go to sleep",
    "v"
   ],
   [
    "nsoma",
    "I read, I study",
    "v"
   ],
   [
    "amawulire",
    "news, newspapers",
    "n"
   ],
   [
    "kaawa",
    "coffee",
    "n"
   ],
   [
    "sikola",
    "I do not work",
    "v"
   ]
  ],
  "grammar": {
   "title": "Telling the time and saying when",
   "summary": "Noon is six o’clock on the Luganda clock: Essaawa mukaaga ez’emisana (It’s noon).",
   "body": [
    "The Luganda clock starts six hours away from the English one. **Essaawa mukaaga ez’emisana** is literally “six hours of the daytime” and means noon. **Essaawa mukaaga ez’ekiro** is “six hours of the night” and means midnight.",
    "To turn a Luganda hour into an English one, add six, or take six away. Two, **ssaawa bbiri**, is eight o’clock; four, **ssaawa nnya**, is ten o’clock. The words **ez’emisana** (of the day) and **ez’ekiro** (of the night) say which half of the day you mean.",
    "To ask at what time someone does something, put **ssaawa mmeka** after the verb: **Olya ssaawa mmeka?** (What time do you eat?), **Weebaka ssaawa mmeka?** (What time do you sleep?). The question words come at the end.",
    "In the answer, **ku** means “at”: **ku ssaawa mukaaga** (at noon or midnight), as in the question **Ku ssaawa mmeka?** (At what time?)."
   ],
   "ex": [
    [
     "Essaawa mukaaga ez'emisana.",
     "It’s noon."
    ],
    [
     "Essaawa mukaaga ez'ekiro.",
     "It’s midnight."
    ],
    [
     "Olya ssaawa mmeka?",
     "What time do you eat?"
    ],
    [
     "Weebaka ssaawa mmeka?",
     "What time do you sleep?"
    ],
    [
     "Ku ssaawa mmeka?",
     "At what time?"
    ],
    [
     "Nsoma amawulire.",
     "I read newspapers."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: It’s noon.",
     [
      "Essaawa mukaaga ez'emisana."
     ]
    ],
    [
     "Say in Luganda: It’s midnight.",
     [
      "Essaawa mukaaga ez'ekiro."
     ]
    ],
    [
     "Ask one person in Luganda: What time do you eat?",
     [
      "Olya ssaawa mmeka?"
     ]
    ],
    [
     "Ask one person in Luganda: What time do you sleep?",
     [
      "Weebaka ssaawa mmeka?"
     ]
    ],
    [
     "Say in Luganda: I don’t work today.",
     [
      "Sikola leero.",
      "Leero sikola."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What time?",
   "lines": [
    [
     "A",
     "Okola buli lunaku?",
     "Do you work every day?"
    ],
    [
     "B",
     "Nedda. Ku Ssande sikola.",
     "No. On Sunday I don’t work."
    ],
    [
     "A",
     "Olya ssaawa mmeka?",
     "What time do you eat?"
    ],
    [
     "B",
     "Ku ssaawa mukaaga ez’emisana.",
     "At noon."
    ],
    [
     "A",
     "Weebaka ssaawa mmeka?",
     "What time do you sleep?"
    ],
    [
     "B",
     "Ku ssaawa nnya ez’ekiro.",
     "At ten at night."
    ],
    [
     "A",
     "Nange bwentyo.",
     "Me too."
    ]
   ],
   "qs": [
    {
     "q": "On which day does B not work?",
     "a": [
      "Sunday",
      "on Sunday"
     ]
    },
    {
     "q": "When does B eat?",
     "a": [
      "noon",
      "at noon",
      "12 o’clock"
     ]
    }
   ]
  },
  "text": {
   "title": "Olunaku lwange (My day)",
   "kind": "Story",
   "paras": [
    [
     "Nze Nakato. Ndi musomesa. Nkola buli lunaku, naye ku Ssande sikola.",
     "I’m Nakato. I am a teacher. I work every day, but on Sunday I don’t work."
    ],
    [
     "Ku makya nnywa caayi. Ŋŋenda ku ssomero ku ssaawa bbiri.",
     "In the morning I drink tea. I go to school at eight o’clock."
    ],
    [
     "Ndya ku ssaawa mukaaga ez’emisana. Akawungeezi nsoma amawulire. Neebaka ku ssaawa nnya ez’ekiro.",
     "I eat at noon. In the evening I read the newspaper. I go to sleep at ten at night."
    ]
   ],
   "qs": [
    {
     "q": "What is Nakato’s job?",
     "a": [
      "teacher",
      "she is a teacher"
     ]
    },
    {
     "q": "What time by the English clock does she go to school?",
     "a": [
      "eight",
      "8",
      "eight o’clock",
      "8 am"
     ]
    },
    {
     "q": "What does she do in the evening?",
     "a": [
      "reads the newspaper",
      "she reads the newspaper",
      "reads newspapers"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your ordinary day: 5–6 short sentences. Say what you do in the morning, when you eat and what you do in the evening.",
   "sub": "Says who you are, gives two times with ku ssaawa and one thing you do in the evening.",
   "use": [
    "ku makya",
    "nsoma",
    "kaawa"
   ],
   "model": [
    "Nze Mukasa. Ku makya nnywa kaawa. Ŋŋenda ku mulimu ku ssaawa bbiri. Ndya ku ssaawa mukaaga ez’emisana. Akawungeezi nsoma ekitabo. Ku Ssande sikola.",
    "Six short sentences in the present, each time placed with ku ssaawa and each part of the day named."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Tusisinkana ddi? Invitations and arrangements",
  "goal": "Invite someone, suggest a time and fix a meeting.",
  "can": [
   "I can suggest something with Tugende or Tulye",
   "I can ask Tusisinkana ddi? and Onaakomawo ddi?",
   "I can thank someone for an invitation with Weebale okumpita"
  ],
  "words": [
   [
    "ddi",
    "when?",
    "adv"
   ],
   [
    "okusisinkana",
    "to meet",
    "v"
   ],
   [
    "tusisinkana",
    "we meet, we are meeting",
    "v"
   ],
   [
    "tugende",
    "let’s go",
    "v"
   ],
   [
    "tulye",
    "let’s eat",
    "v"
   ],
   [
    "onaakomawo",
    "you will come back (soon)",
    "v"
   ],
   [
    "tunaalabagana",
    "we will see each other, see you later",
    "v"
   ],
   [
    "okumpita",
    "to invite me, to call me",
    "v"
   ],
   [
    "kabaga",
    "party (after ku: ku kabaga)",
    "n"
   ],
   [
    "sabiiti",
    "week",
    "n"
   ],
   [
    "ejja",
    "which is coming, next (class 9)",
    "v"
   ],
   [
    "enkya",
    "tomorrow",
    "adv"
   ],
   [
    "nga bukyali",
    "early, in good time",
    "phrase"
   ],
   [
    "kirowoozo",
    "idea, thought",
    "n"
   ]
  ],
  "grammar": {
   "title": "Let’s … and soon: tu-…-e and -naa-",
   "summary": "Change the last vowel to -e for “let’s”: Tugende kati (Let’s go now).",
   "body": [
    "To say “let’s”, put **tu-** (we) in front and end the verb in **-e**. From **-genda** (go) comes **Tugende kati.** (Let’s go now.); from **-lya** (eat) comes **tulye**; from **-saba** (pray) comes **Tusabe.** (Let’s pray.)",
    "For something that will happen soon, put **-naa-** after the person: **Onaakomawo ddi?** (When will you come back?) has **o-** (you) + **-naa-** + **-komawo** (come back). **Tunaalabagana!** (See you later!) has **tu-** + **-naa-** + **-labagana** (see each other).",
    "Before a double consonant you write only one **a**: **Tunaddamu ddi okusisinkana?** (When can we meet again?)",
    "The question word **ddi** (when) comes after the verb, not first: **Tusisinkana ddi?** (When are we meeting?) You can also use **nja ku-**, which you know, with a day: **Nja kujja ku Bbalaza.** (I’ll come on Monday.)"
   ],
   "ex": [
    [
     "Tugende kati.",
     "Let’s go now."
    ],
    [
     "Tusisinkana ddi?",
     "When are we meeting?"
    ],
    [
     "Onaakomawo ddi?",
     "When will you come back?"
    ],
    [
     "Tunaddamu ddi okusisinkana?",
     "When can we meet again?"
    ],
    [
     "Tom ajja kujja sabiiti ejja.",
     "Tom will come next week."
    ],
    [
     "Weebale okumpita.",
     "Thanks for inviting me."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: Let’s go now.",
     [
      "Tugende kati."
     ]
    ],
    [
     "Ask in Luganda: When are we meeting?",
     [
      "Tusisinkana ddi?"
     ]
    ],
    [
     "Ask one person in Luganda: When will you come back?",
     [
      "Onaakomawo ddi?"
     ]
    ],
    [
     "Say in Luganda: Thanks for inviting me.",
     [
      "Weebale okumpita."
     ]
    ],
    [
     "Say in Luganda: See you later!",
     [
      "Tunaalabagana!"
     ]
    ],
    [
     "Say in Luganda: Tom will come next week.",
     [
      "Tom ajja kujja sabiiti ejja."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Fixing a day",
   "lines": [
    [
     "A",
     "Enkya olina obudde?",
     "Are you free tomorrow?"
    ],
    [
     "B",
     "Bambi, sirina obudde enkya.",
     "Sorry, I don’t have time tomorrow."
    ],
    [
     "A",
     "Tusisinkana ddi?",
     "When are we meeting?"
    ],
    [
     "B",
     "Tusisinkane ku Bbalaza.",
     "Let’s meet on Monday."
    ],
    [
     "A",
     "Ku ssaawa mmeka?",
     "At what time?"
    ],
    [
     "B",
     "Ku ssaawa mukaaga ez’emisana. Tugende tulye!",
     "At noon. Let’s go and eat!"
    ],
    [
     "A",
     "Ekyo kirowoozo kirungi.",
     "That’s a good idea."
    ],
    [
     "B",
     "Tunaalabagana!",
     "See you later!"
    ]
   ],
   "qs": [
    {
     "q": "Which day do they choose?",
     "a": [
      "Monday",
      "on Monday"
     ]
    },
    {
     "q": "What will they do together?",
     "a": [
      "eat",
      "have lunch",
      "go and eat"
     ]
    }
   ]
  },
  "text": {
   "title": "Weebale okumpita (Thank you for inviting me)",
   "kind": "Letter",
   "paras": [
    [
     "Mukwano gwange Nakato, weebale okumpita ku kabaga. Ndi musanyufu nnyo!",
     "My friend Nakato, thank you for inviting me to the party. I am very happy!"
    ],
    [
     "Enkya sirina obudde kubanga nkola, naye ku Bbalaza nja kujja. Nja kutuuka ku ssaawa kkumi.",
     "Tomorrow I don’t have time because I am working, but on Monday I will come. I’ll arrive at four o’clock."
    ],
    [
     "Tom ajja kujja nga bukyali. Ayagala okukuyamba okufumba. Tunaalabagana!",
     "Tom will come early. He wants to help you cook. See you later!"
    ]
   ],
   "qs": [
    {
     "q": "Why can’t the writer come tomorrow?",
     "a": [
      "working",
      "he is working",
      "she is working",
      "because of work"
     ]
    },
    {
     "q": "What does Tom want to do?",
     "a": [
      "help cook",
      "help Nakato cook",
      "help her cook"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to a party. Write a reply of 6–8 sentences: thank your friend, say when you can come and suggest meeting again.",
   "sub": "Thanks with weebale okumpita, one nja ku- future with a day or time, one suggestion with tu-…-e.",
   "use": [
    "okumpita",
    "sabiiti",
    "tunaalabagana"
   ],
   "model": [
    "Mukwano gwange Tom, oli otya? Weebale okumpita ku kabaga. Nja kujja ku Ssande ku ssaawa kkumi. Njagala okuleeta ebibala. Sabiiti ejja sikola. Tusisinkane tulye wamu ekyemisana. Onaakomawo ddi mu kibuga? Tunaalabagana!",
    "Eight short sentences that thank, promise with nja ku- and suggest with tusisinkane tulye."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite offers, informal orders: Nkuyambe ntya? and Jangu wano",
  "goal": "Offer help and ask permission politely with a guest, and recognise the direct orders used with family.",
  "can": [
   "I can offer help politely with Nkuyambe ntya?",
   "I can ask permission with Nsobola oku- … ko?",
   "I can switch to informal orders such as Jangu wano with a child or close friend"
  ],
  "words": [
   [
    "nkuyambe",
    "let me help you, may I help you",
    "v"
   ],
   [
    "ntya",
    "how (with I)",
    "adv"
   ],
   [
    "nsobola",
    "I can, may I",
    "v"
   ],
   [
    "okukozesa",
    "to use",
    "v"
   ],
   [
    "ekisenge",
    "room",
    "n"
   ],
   [
    "olabe",
    "(so that) you see",
    "v"
   ],
   [
    "jangu",
    "come! (to one person)",
    "v"
   ],
   [
    "yanguwa",
    "hurry up! (to one person)",
    "v"
   ],
   [
    "tuula",
    "sit! (to one person)",
    "v"
   ],
   [
    "wansi",
    "down, below",
    "adv"
   ],
   [
    "nsiimye",
    "I am grateful, I appreciate",
    "v"
   ],
   [
    "obuyambi",
    "help",
    "n"
   ],
   [
    "eky'okunywa",
    "a drink",
    "n"
   ],
   [
    "mutabani",
    "son",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite offers with nku-…-e, informal orders without it",
   "summary": "A polite offer asks: Nkuyambe ntya? (How can I help you?)",
   "body": [
    "A polite offer is a question. Put **n-** (I) and **-ku-** (you) before the verb and end it in **-e**: **Nkuyambe ntya?** (How can I help you?) The same pattern is in **Nkugulireyo eky’okunywa?** (Can I buy you a drink?)",
    "To ask permission, use **nsobola oku-** (may I). A small **ko** (a little) makes the request softer: **Nsobola okukozesa ko essimu yo?** (May I use your phone?) Add **ssebo** (sir) when you speak to a man you do not know.",
    "An informal order is the bare verb, with no “I” and no question: **Jangu wano.** (Come here.), **Tuula wansi!** (Take a seat!), **Jangu mangu.** (Come quick.) Use these with children, family and close friends, or in an emergency.",
    "**Jangu olabe.** (Come and see.) adds a second verb ending in **-e**, so it can be an invitation to look at something."
   ],
   "ex": [
    [
     "Nkuyambe ntya?",
     "How can I help you?"
    ],
    [
     "Nsobola okukozesa ko essimu yo?",
     "May I use your phone?"
    ],
    [
     "Nkugulireyo eky'okunywa?",
     "Can I buy you a drink?"
    ],
    [
     "Jangu olabe.",
     "Come and see."
    ],
    [
     "Jangu wano.",
     "Come here."
    ],
    [
     "Tuula wansi!",
     "Take a seat!"
    ]
   ],
   "drills": [
    [
     "Politely offer help to a guest: How can I help you?",
     [
      "Nkuyambe ntya?"
     ]
    ],
    [
     "Politely ask a stranger: May I use your phone?",
     [
      "Nsobola okukozesa ko essimu yo?"
     ]
    ],
    [
     "Offer politely: Can I buy you a drink?",
     [
      "Nkugulireyo eky'okunywa?"
     ]
    ],
    [
     "Tell your child directly: Come here.",
     [
      "Jangu wano."
     ]
    ],
    [
     "Tell a close friend directly: Come quick.",
     [
      "Jangu mangu."
     ]
    ],
    [
     "Say in Luganda: I really appreciate your help.",
     [
      "Nsiimye nnyo obuyambi bwo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the guesthouse",
   "lines": [
    [
     "A",
     "Gyebale ko, ssebo. Nkuyambe ntya?",
     "Hello, sir. How can I help you?"
    ],
    [
     "B",
     "Njagala okulaba ekisenge.",
     "I would like to see the room."
    ],
    [
     "A",
     "Kale, ssebo. Jangu olabe.",
     "All right, sir. Come and see."
    ],
    [
     "B",
     "Nsobola okukozesa ko essimu yo?",
     "May I use your phone?"
    ],
    [
     "A",
     "Yee, ssebo. Tewali buzibu.",
     "Yes, sir. No problem."
    ],
    [
     "A",
     "Mukasa, jangu wano! Yanguwa ko!",
     "(to her son) Mukasa, come here! Hurry up!"
    ],
    [
     "B",
     "Nsiimye nnyo obuyambi bwo.",
     "I really appreciate your help."
    ]
   ],
   "qs": [
    {
     "q": "What does the guest want to see?",
     "a": [
      "the room",
      "a room",
      "room"
     ]
    },
    {
     "q": "Who is told “Jangu wano”?",
     "a": [
      "Mukasa",
      "her son",
      "the son"
     ]
    }
   ]
  },
  "text": {
   "title": "Omugenyi (The guest)",
   "kind": "Story",
   "paras": [
    [
     "Omugenyi atuuse ku wooteeri. Nakato amugamba nti, “Gyebale ko, ssebo. Nkuyambe ntya?”",
     "A guest has arrived at the hotel. Nakato says to him, “Hello, sir. How can I help you?”"
    ],
    [
     "Omugenyi agamba nti, “Nkooye. Njagala okulaba ekisenge. Nsobola okukozesa ko essimu yo?”",
     "The guest says, “I am tired. I would like to see the room. May I use your phone?”"
    ],
    [
     "Nakato ayita mutabani we nti, “Mukasa, jangu mangu!” Mukasa ajja, n’awa omugenyi amazzi. Omugenyi musanyufu.",
     "Nakato calls her son: “Mukasa, come quick!” Mukasa comes and gives the guest water. The guest is happy."
    ]
   ],
   "qs": [
    {
     "q": "How does the guest feel when he arrives?",
     "a": [
      "tired",
      "he is tired"
     ]
    },
    {
     "q": "Why does Nakato use a direct order with Mukasa?",
     "a": [
      "he is her son",
      "Mukasa is her son",
      "because he is her son"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel desk in Kampala. An older man you do not know walks in. Greet him and offer help.",
    "criteria": [
     "Greets with gyebale ko and ssebo",
     "Offers help as a question with nku-…-e",
     "Uses no bare order"
    ],
    "model": [
     "Gyebale ko, ssebo. Nkuyambe ntya?",
     "Hello, sir. How can I help you?"
    ],
    "evidence": [
     "Nkuyambe ntya?",
     "How can I help you?"
    ]
   },
   {
    "prompt": "You are at home and your little brother is in the next room. You need him beside you at once. Call him.",
    "criteria": [
     "Uses the bare order jangu",
     "Does not add ssebo or nsobola"
    ],
    "model": [
     "Jangu wano. Yanguwa ko.",
     "Come here. Hurry up."
    ],
    "evidence": [
     "Jangu wano.",
     "Come here."
    ]
   },
   {
    "prompt": "Your phone is dead. Ask a man you do not know at the taxi stop if you may use his phone, and thank him.",
    "criteria": [
     "Asks permission with nsobola oku-",
     "Softens the request with ko",
     "Thanks him for his help"
    ],
    "model": [
     "Ssebo, nsobola okukozesa ko essimu yo? Nsiimye nnyo obuyambi bwo.",
     "Sir, may I use your phone? I really appreciate your help."
    ],
    "evidence": [
     "Nsobola okukozesa ko essimu yo?",
     "May I use your phone?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and informal disagreement: Nnina ekirala kye ndaba",
  "goal": "Disagree politely with a colleague or elder, and recognise the blunt forms that only close friends can use.",
  "can": [
   "I can disagree politely with Sikkiriziganya naawe and Nnina ekirala kye ndaba",
   "I can show that I have listened with Ndaba ky’otegeeza",
   "I can recognise blunt informal verdicts such as Olimba and Ekyo kikyamu"
  ],
  "words": [
   [
    "sikkiriziganya",
    "I disagree",
    "v"
   ],
   [
    "nzikkiriziganya",
    "I agree (with someone)",
    "v"
   ],
   [
    "ekirala",
    "another thing, something else",
    "n"
   ],
   [
    "ndaba",
    "I see",
    "v"
   ],
   [
    "kikyamu",
    "it is wrong (class 7)",
    "adj"
   ],
   [
    "olimba",
    "you are lying",
    "v"
   ],
   [
    "sikikakasa",
    "I am not sure of it",
    "v"
   ],
   [
    "kirungi",
    "it is good (class 7)",
    "adj"
   ],
   [
    "kwogera",
    "to speak, to talk",
    "v"
   ],
   [
    "amazima",
    "truth",
    "n"
   ],
   [
    "ekibuuzo",
    "question",
    "n"
   ],
   [
    "si kigambo",
    "it doesn’t matter",
    "phrase"
   ],
   [
    "olukiiko",
    "meeting, council",
    "n"
   ],
   [
    "nsonga",
    "matter, issue, reason",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite disagreement about the idea, informal verdicts on the person",
   "summary": "Polite: Nnina ekirala kye ndaba (I have a different opinion). Blunt: Olimba (You are lying).",
   "body": [
    "Polite disagreement speaks about **me** and my view. The verb begins with **n-** or the negative **si-**: **Nnina ekirala kye ndaba.** (I have a different opinion; literally “I have another thing that I see”), **Sikikakasa kino.** (I’m not sure about that.)",
    "Show first that you have listened: **Ndaba ky’otegeeza** (I see your point), then **naye** (but). In **ky’otegeeza** the small word **kye** (that which) has lost its vowel before **o-** (you), and the apostrophe marks the place.",
    "**Sikkiriziganya naawe.** (I disagree with you.) is clearer and firmer, but it still says only that two people do not agree. Its opposite is **Nzikkiriziganya naawe.** (I agree with you.)",
    "Informal talk judges the thing or the person directly. **Ekyo kikyamu.** (That’s wrong.) judges the idea; **Olimba.** (You are lying.) begins with **o-** and judges the person. Keep it for joking with close friends. **Ndowooza nti oli mukyamu.** (I think you are wrong.) also judges the person, softened only by **ndowooza nti**."
   ],
   "ex": [
    [
     "Nnina ekirala kye ndaba.",
     "I have a different opinion."
    ],
    [
     "Sikikakasa kino.",
     "I’m not sure about that."
    ],
    [
     "Ndowooza nti oli mukyamu.",
     "I think you are wrong."
    ],
    [
     "Ekyo kikyamu.",
     "That’s wrong."
    ],
    [
     "Olimba.",
     "You are lying."
    ],
    [
     "Si kigambo.",
     "It doesn’t matter."
    ]
   ],
   "drills": [
    [
     "Tell your manager politely: I have a different opinion.",
     [
      "Nnina ekirala kye ndaba."
     ]
    ],
    [
     "Say carefully: I’m not sure about that.",
     [
      "Sikikakasa kino."
     ]
    ],
    [
     "Say in Luganda: I disagree with you.",
     [
      "Sikkiriziganya naawe.",
      "Sikkiriziganya nawe."
     ]
    ],
    [
     "Say in Luganda: I agree with you.",
     [
      "Nzikkiriziganya naawe.",
      "Nzikkiriziganya nawe."
     ]
    ],
    [
     "Joke bluntly with a close friend: You are lying.",
     [
      "Olimba."
     ]
    ],
    [
     "Judge an idea bluntly: That’s wrong.",
     [
      "Ekyo kikyamu."
     ]
    ]
   ],
   "mistake": [
    "Ssebo, olimba.",
    "Ssebo, sikikakasa kino.",
    "Olimba accuses the person of lying. With someone you call ssebo, speak about your own doubt instead."
   ]
  },
  "dialogue": {
   "title": "After the meeting",
   "lines": [
    [
     "A",
     "Ssebo, mbeeko kye nkubuuza?",
     "Sir, can I ask you something?"
    ],
    [
     "B",
     "Kale. Olina ekibuuzo?",
     "All right. Do you have a question?"
    ],
    [
     "A",
     "Ndaba ky’otegeeza, ssebo, naye nnina ekirala kye ndaba.",
     "I see your point, sir, but I have a different opinion."
    ],
    [
     "B",
     "Ki ky'olowooza?",
     "What do you think?"
    ],
    [
     "A",
     "Ndowooza nti kirungi okuwummula leero, ne tukola enkya.",
     "I think it is good to rest today and work tomorrow."
    ],
    [
     "B",
     "Ekyo kituufu. Nzikkiriziganya naawe.",
     "That’s right. I agree with you."
    ],
    [
     "C",
     "Olimba! Oli munafu!",
     "(a friend, laughing) You’re lying! You’re lazy!"
    ],
    [
     "A",
     "Si kigambo. Tugende tulye.",
     "It doesn’t matter. Let’s go and eat."
    ]
   ],
   "qs": [
    {
     "q": "What does A say before giving a different opinion?",
     "a": [
      "I see your point",
      "I see your point, sir",
      "that he sees the point"
     ]
    },
    {
     "q": "Who says “Olimba” here?",
     "a": [
      "a friend",
      "C",
      "the friend"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend wants to go to town with you on Sunday, but you think another day is better. Write a message of 80–100 words: show that you understand, disagree politely, give two reasons and make another suggestion.",
   "sub": "Ndaba ky’otegeeza before the disagreement, sikkiriziganya naawe or nnina ekirala kye ndaba, two reasons, and a question at the end.",
   "use": [
    "ekirala",
    "ndaba",
    "sikkiriziganya"
   ],
   "model": [
    "Mukwano gwange Tom, gyebale ko. Nsomye ebbaluwa yo era ndaba ky’otegeeza. Ogamba nti tugende mu kibuga ku Ssande kubanga ennaku endala okola. Naye bambi, sikkiriziganya naawe. Nnina ekirala kye ndaba. Ku Ssande abantu bangi bagenda mu kkanisa, era maama wange ayagala mbeere naye awaka. Ate era, ku Ssande amaduuka mangi tegakola. Ndowooza nti kirungi tugende ku Bbalaza akawungeezi, ng’omaze okukola. Tujja kuba n’obudde obumala okugula ebintu n’okulya. Ggwe olowooza ki? Bw’oba tosobola, mbuulira. Tusobola okusisinkana enkya ne twogera ku nsonga eno. Weebale nnyo. Nze mukwano gwo Nakato.",
    "It shows understanding first, disagrees in the first person, gives two reasons and ends with a question and a new proposal."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a work meeting in Kampala. The director, an older man, proposes a plan you do not agree with. Answer him.",
    "criteria": [
     "Addresses him as ssebo",
     "Shows understanding with ndaba ky’otegeeza",
     "Presents your own view instead of judging him"
    ],
    "model": [
     "Ndaba ky’otegeeza, ssebo, naye nnina ekirala kye ndaba.",
     "I see your point, sir, but I have a different opinion."
    ],
    "evidence": [
     "Nnina ekirala kye ndaba.",
     "I have a different opinion."
    ]
   },
   {
    "prompt": "Your best friend, laughing, tells you that he ate ten chickens yesterday. Answer him playfully.",
    "criteria": [
     "Uses the blunt informal olimba",
     "Does not use ssebo"
    ],
    "model": [
     "Olimba! Ekyo kikyamu!",
     "You’re lying! That’s wrong!"
    ],
    "evidence": [
     "Olimba.",
     "You are lying."
    ]
   },
   {
    "prompt": "An elderly man who lives near you says that the bus leaves at noon. You are not certain that he is right. Reply without embarrassing him.",
    "criteria": [
     "Addresses him as ssebo",
     "Expresses your own doubt with sikikakasa",
     "Avoids oli mukyamu and olimba"
    ],
    "model": [
     "Weebale, ssebo, naye sikikakasa kino.",
     "Thank you, sir, but I’m not sure about that."
    ],
    "evidence": [
     "Sikikakasa kino.",
     "I’m not sure about that."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Pronunciation: long and short sounds and joined words",
  "goal": "Hear and say long and short vowels, double consonants and the long vowel where two words meet.",
  "can": [
   "I can hold the double consonant in okutta, okujja and okuddamu",
   "I can lengthen a vowel written double and a vowel before a nasal and consonant",
   "I can join a final vowel to the first vowel of the next word, as in ŋŋenda okusoma"
  ],
  "words": [
   [
    "okutta",
    "to kill",
    "v"
   ],
   [
    "okulima",
    "to cultivate, to farm",
    "v"
   ],
   [
    "okujja",
    "to come",
    "v"
   ],
   [
    "okuddamu",
    "to answer, to repeat",
    "v"
   ],
   [
    "omuti",
    "tree",
    "n"
   ],
   [
    "eggwanga",
    "nation, tribe",
    "n"
   ],
   [
    "ekkubo",
    "road, way",
    "n"
   ],
   [
    "amaaso",
    "eyes, face",
    "n"
   ],
   [
    "okuwulira",
    "to hear, to feel",
    "v"
   ],
   [
    "ekigambo",
    "word",
    "n"
   ],
   [
    "amaloboozi",
    "voices, sounds",
    "n"
   ],
   [
    "ebibala",
    "fruits",
    "n"
   ],
   [
    "maddugavu",
    "black, dark (class 6)",
    "adj"
   ],
   [
    "omupya",
    "new (class 1 and 3)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Vowel length, double consonants and joined words",
   "summary": "A final vowel joins the next word’s first vowel: ŋŋenda okusoma (I am going to study) has one long o where the words meet.",
   "body": [
    "This description comes from the tone and length synopsis in the United States Foreign Service Institute’s public-domain Luganda Basic Course. It counts length in beats: a single vowel has one beat and a double vowel two. A single consonant has none, but a double consonant has one beat of its own.",
    "Length changes meaning. The course contrasts **okuta** (to let go) with **okutta** (to kill), and **okulima** (to cultivate) with **okuliima** (to spy). Hold the **tt**; hold the **ii**.",
    "Some length is heard but not written. Before a nasal and another consonant the vowel is long: **bafumba** (they cook) is pronounced “bafuumba”. A consonant followed by **w** or **y** usually adds a beat too, so the **a** of **eddwaliro** (hospital) is long. Two limits hold: no syllable has more than two beats, and a vowel before a double consonant is always short.",
    "Every word ends in a vowel. When the next word begins with a vowel, the two make one long vowel, and it has the sound of the **second**: **atema** (he cuts) + **omuti** (tree) is said “atemoomuti”. So **Tom ayagala ebibala.** (Tom likes fruit.) has a long e between the last two words, and **Njagala okukulaba enkya.** (I want to see you tomorrow.) has a long o after “njagal”.",
    "At the end of a phrase the last syllable has only one beat: **asomye** (he has read) ends short. With a small word attached, the length comes back: in **asomyeko** (he has read a little) the **e** is long."
   ],
   "ex": [
    [
     "Tom ayagala ebibala.",
     "Tom likes fruit. (long e: ayagal-ee-bibala)"
    ],
    [
     "Alina amaaso maddugavu.",
     "He has dark eyes. (long a: alin-aa-maaso; hold the dd)"
    ],
    [
     "Nkwagaliza ekisinga.",
     "I wish you the best! (long e: nkwagaliz-ee-kisinga)"
    ],
    [
     "Njagala okukulaba enkya.",
     "I want to see you tomorrow. (long o: njagal-oo-kukulaba)"
    ],
    [
     "Yafunye omulimu.",
     "She found a job. (long o: yafuny-oo-mulimu)"
    ],
    [
     "Tetusoma Olungereza.",
     "We don’t study English. (long o: tetusom-oo-lungereza)"
    ]
   ],
   "drills": [
    [
     "Write the verb that means “to kill”. Remember the held consonant.",
     [
      "okutta"
     ]
    ],
    [
     "Write the verb that means “to cultivate”. Its i is short.",
     [
      "okulima"
     ]
    ],
    [
     "After the name Tom you hear “ayagaleebibala”. Write the whole sentence as separate words.",
     [
      "Tom ayagala ebibala."
     ]
    ],
    [
     "You hear “yafunyoomulimu” (She found a job). Write it as separate words.",
     [
      "Yafunye omulimu."
     ]
    ],
    [
     "You hear “nkwagalizeekisinga” (I wish you the best). Write it as separate words.",
     [
      "Nkwagaliza ekisinga."
     ]
    ],
    [
     "You hear “tetusomoolungereza” (We don’t study English). Write it as separate words.",
     [
      "Tetusoma Olungereza."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Say it joined",
   "lines": [
    [
     "A",
     "Ogenda wa?",
     "Where are you going?"
    ],
    [
     "B",
     "Ŋŋenda okusoma.",
     "I am going to study. (ŋŋend-oo-kusoma)"
    ],
    [
     "A",
     "Oyagala okufuna ki?",
     "What do you want to get? (oyagal-oo-kufuna)"
    ],
    [
     "B",
     "Njagala okufuna omulimu omupya.",
     "I want to get a new job. (a long o at each join)"
    ],
    [
     "A",
     "Njagala okukulaba enkya.",
     "I want to see you tomorrow. (njagal-oo-kukulaba)"
    ],
    [
     "B",
     "Yogera amazima.",
     "Tell the truth. (yoger-aa-mazima)"
    ],
    [
     "A",
     "Nkwagaliza ekisinga.",
     "I wish you the best! (nkwagaliz-ee-kisinga)"
    ]
   ],
   "qs": [
    {
     "q": "Which long vowel do you hear between “ŋŋenda” and “okusoma”?",
     "a": [
      "o",
      "a long o",
      "oo",
      "long o"
     ]
    },
    {
     "q": "Which long vowel do you hear between “yogera” and “amazima”?",
     "a": [
      "a",
      "a long a",
      "aa",
      "long a"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Singa … yandibadde: unreal conditions",
  "goal": "Say what would happen, or would have happened, if things were different.",
  "can": [
   "I can build an unreal result with -andi-: yandibadde, tebyandisobodde",
   "I can open an unreal condition with singa",
   "I can give careful advice with kyandibadde kirungi oku-"
  ],
  "words": [
   [
    "singa",
    "if (unreal), if only",
    "conj"
   ],
   [
    "yandibadde",
    "he, she or it (class 9) would be, would have been",
    "v"
   ],
   [
    "kyandibadde",
    "it would be, it would have been (class 7)",
    "v"
   ],
   [
    "yandyagadde",
    "he or she would like",
    "v"
   ],
   [
    "amagye",
    "army, troops",
    "n"
   ],
   [
    "omukago",
    "alliance, pact",
    "n"
   ],
   [
    "okuwamba",
    "to capture, to seize",
    "v"
   ],
   [
    "amadirisa",
    "windows",
    "n"
   ],
   [
    "ebisenge",
    "walls, rooms",
    "n"
   ],
   [
    "okulwanyisa",
    "to fight against, to resist",
    "v"
   ],
   [
    "bulumbaganyi",
    "attack (obulumbaganyi without its first vowel)",
    "n"
   ],
   [
    "okutya",
    "fear, to fear",
    "n"
   ],
   [
    "abawerako",
    "several (people)",
    "adj"
   ],
   [
    "abayizi",
    "students",
    "n"
   ],
   [
    "bbaasi",
    "bus",
    "n"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions with singa and -andi-",
   "summary": "The result takes -andi-: Abagenyi abalina obudde obutono, kyandibadde kirungi … (For visitors with limited time, it would be best …).",
   "body": [
    "For something that did not happen, open with **singa** and put **-andi-** (would) after the person in the result: **Singa amagye g’omukago galemererwa, Bugirimaani yandibadde esobola okuwamba Bungereza** (Had the Allies failed, Germany would have been able to conquer Britain). Here **y-** (it) + **-andi-** + **-badde** (been) gives **yandibadde**.",
    "After **-andi-** the verb usually has the same ending as in the recent past: **-badde** from **-ba** (be), **-sobodde** from **-sobola** (be able), **-yagadde** from **-yagala** (like). So **tebyandisobodde kulwanyisa** means “they would not have been able to resist”: **te-** is “not” and **-by-** stands for the windows and walls.",
    "The same form makes wishes and advice gentler. **Omusomesa yandyagadde okutwala abayizi be …** is “a teacher would love to take her students …”, and **kyandibadde kirungi** is “it would be good”. No condition has to be said aloud.",
    "**-andi-** with the plain ending **-a** names a danger that is still open: **Waliwo okutya nti abalwadde bandirwaza abantu abawerako** (There is concern that patients may infect more people). Compare **bandirwaza** (they might infect) with the ending **-dde** of **yandibadde**."
   ],
   "ex": [
    [
     "Singa amagye g’omukago galemererwa, Bugirimaani yandibadde esobola okuwamba Bungereza nga bwe yakola ebitundu bya Bulaaya ebirala.",
     "Had the Allies failed, Germany would have been able to conquer Britain as it had the rest of Europe."
    ],
    [
     "Amadirisa gakyo amanene agatemagana n’ebisenge ebitono tebyandisobodde kulwanyisa bulumbaganyi bumaliridde okumala akabanga.",
     "Its large shining windows and thin walls would not have been able to resist a determined attack for long."
    ],
    [
     "Abagenyi abalina obudde obutono, kyandibadde kirungi okutwaliriza obudde bwabwe mu bifo ebirala.",
     "Visitors with limited time would do best to spend their time elsewhere."
    ],
    [
     "Waliwo okutya nti abalwadde bandirwaza abantu abawerako nga bakola emirimu gyabwe egya bulijjo obubonero bwa senyiga bwe busigala nga bukyali butono.",
     "There is concern that patients may infect more people while going through their daily routines if the flu symptoms remain mild."
    ]
   ],
   "drills": [
    [
     "Complete the result: Singa amagye galemererwa, Bugirimaani ___ esobola okuwamba Bungereza. (would have been)",
     [
      "yandibadde"
     ]
    ],
    [
     "Say in Luganda with class 7 “it”: It would be good.",
     [
      "Kyandibadde kirungi."
     ]
    ],
    [
     "Say in Luganda: The teacher would like to take the students. (omusomesa, okutwala abayizi)",
     [
      "Omusomesa yandyagadde okutwala abayizi."
     ]
    ],
    [
     "Which one word opens the unreal condition “Had the Allies failed …”?",
     [
      "singa"
     ]
    ],
    [
     "Say in Luganda: There is concern that the patients may infect several people.",
     [
      "Waliwo okutya nti abalwadde bandirwaza abantu abawerako."
     ]
    ]
   ],
   "mistake": [
    "Singa yali mugagga, ajja kugula ennyumba.",
    "Singa yali mugagga, yandiguze ennyumba.",
    "After an unreal singa clause the result takes -andi-, not the ordinary future ajja ku-."
   ]
  },
  "dialogue": {
   "title": "If I were rich",
   "lines": [
    [
     "A",
     "Singa wali mugagga, wandikoze ki?",
     "If you were rich, what would you do?"
    ],
    [
     "B",
     "Nandiguze ennyumba ennene kumpi n’essomero.",
     "I would buy a big house near the school."
    ],
    [
     "A",
     "Nze nandiguze bbaasi, ne ntwala abayizi mu bifo ebirala.",
     "I would buy a bus and take students to other places."
    ],
    [
     "B",
     "Ekyo kyandibadde kirungi nnyo.",
     "That would be very good."
    ],
    [
     "A",
     "Naye sirina ssente.",
     "But I don’t have money."
    ],
    [
     "B",
     "Si kigambo. Olina omulimu.",
     "It doesn’t matter. You have a job."
    ],
    [
     "A",
     "Ekyo kituufu. Tugende tukole!",
     "That’s right. Let’s go and work!"
    ]
   ],
   "qs": [
    {
     "q": "What would B buy?",
     "a": [
      "a big house",
      "a house",
      "a big house near the school"
     ]
    },
    {
     "q": "What would A do with a bus?",
     "a": [
      "take students to other places",
      "take students places",
      "take students on trips"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Be bazze, gwe gusinga: putting the focus on one thing",
  "goal": "Make one part of the sentence stand out with be, gwe, kye, bye, ze and lwe.",
  "can": [
   "I can focus a person or thing with be, gwe, ze, lwe or bye",
   "I can make the focus word agree with the noun class",
   "I can describe what is the most … with gwe gusinga and ze zisinga"
  ],
  "words": [
   [
    "omugga",
    "river",
    "n"
   ],
   [
    "obugazi",
    "width, breadth",
    "n"
   ],
   [
    "gusinga",
    "it surpasses, it is the most (class 3)",
    "v"
   ],
   [
    "empologoma",
    "lion, lions",
    "n"
   ],
   [
    "bibinja",
    "groups (ebibinja without its first vowel)",
    "n"
   ],
   [
    "ensonyi",
    "shyness, shame",
    "n"
   ],
   [
    "engo",
    "leopard",
    "n"
   ],
   [
    "okujaguza",
    "to celebrate",
    "v"
   ],
   [
    "bufumbo",
    "marriage (obufumbo without its first vowel)",
    "n"
   ],
   [
    "abatuuze",
    "residents",
    "n"
   ],
   [
    "nsi yonna",
    "the whole world",
    "phrase"
   ],
   [
    "ebiyitibwa",
    "which are called (class 8)",
    "v"
   ],
   [
    "oguwedde",
    "last, past (class 3)",
    "v"
   ],
   [
    "kikumi",
    "hundred",
    "n"
   ]
  ],
  "grammar": {
   "title": "Focus with be, gwe, kye, bye, ze and lwe",
   "summary": "Abantu nga kikumi be bazze ku kabaga: it was about a hundred people who came to the party.",
   "body": [
    "To put the focus on a noun, say it first and follow it with a short agreeing word that means “it is … that”. In **Abantu nga kikumi be bazze ku kabaga** (It was about a hundred people who came to the party), **be** agrees with **abantu**.",
    "The focus word changes with the noun class. **Omugga Amazon gwe gusinga obugazi** (The Amazon is the widest river) has **gwe** for **omugga**. **Empologoma ze …** has **ze** for lions in the plural, and **Oluganda lwe lulimi olusinga** (Luganda is the best language) has **lwe** for **olulimi**.",
    "A noun or a verb can follow. After **lwe** comes the noun **lulimi**; after **gwe** comes the verb **gusinga**, which repeats the class of the noun. Nouns lose their first vowel here: **lulimi**, not **olulimi**.",
    "The plain sentence only reports: **Abantu bazze ku kabaga** (People came to the party). Use the focus form when you pick one out of many or correct somebody: not those, **these**."
   ],
   "ex": [
    [
     "Abantu nga kikumi be bazze ku kabaga k’okujaguza okuweza omwaka mu bufumbo bw’abafumbo abaagattibwa omwaka oguwedde.",
     "About 100 people came to the party celebrating the first anniversary of a couple whose wedding was held last year."
    ],
    [
     "Omugga Amazon era gwe gusinga obugazi ku nsi yonna, awamu, obugazi buwera mailo mukaaga.",
     "The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "Empologoma ze kkapa ezikyasinze okubeera awamu nga zibeera mu bibinja ebinene ebiyitibwa pulayidi.",
     "Lions are the most social cats, living in large groups called prides."
    ],
    [
     "Ndowooza Oluganda lwe lulimi olusinga.",
     "I think that Luganda is the best language."
    ],
    [
     "Omuzannyo ogwa pyramid sound and light gwe gumu ku bintu ebisinga mu kitundu ku baana.",
     "The pyramid sound and light show is one of the most interesting things in the area for kids."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: I think that Luganda is the best language.",
     [
      "Ndowooza Oluganda lwe lulimi olusinga."
     ]
    ],
    [
     "Focus on the people: It was about a hundred people who came to the party.",
     [
      "Abantu nga kikumi be bazze ku kabaga."
     ]
    ],
    [
     "Complete with the focus word: Omugga Amazon ___ gusinga obugazi.",
     [
      "gwe"
     ]
    ],
    [
     "Complete with the focus word for several lions: Empologoma ___ zisinga amaanyi.",
     [
      "ze"
     ]
    ],
    [
     "Complete with the focus word: Abatuuze ___ bakuuma ebisolo. (It is the residents who protect the animals.)",
     [
      "be"
     ]
    ]
   ],
   "mistake": [
    "Oluganda be lulimi olusinga.",
    "Oluganda lwe lulimi olusinga.",
    "The focus word agrees with the noun: olulimi takes lwe; be is for people."
   ]
  },
  "dialogue": {
   "title": "Who came?",
   "lines": [
    [
     "A",
     "Abantu bameka be bazze ku kabaga?",
     "How many people came to the party?"
    ],
    [
     "B",
     "Abantu nga kikumi be bazze.",
     "It was about a hundred people who came."
    ],
    [
     "A",
     "Tom ye yafumbye emmere?",
     "Was it Tom who cooked the food?"
    ],
    [
     "B",
     "Nedda. Mukyala we ye yafumbye.",
     "No. It was his wife who cooked."
    ],
    [
     "A",
     "Emmere ebadde ewooma?",
     "Was the food delicious?"
    ],
    [
     "B",
     "Yee. Amatooke ge gasinze okuwooma.",
     "Yes. It was the matooke that tasted best."
    ],
    [
     "A",
     "Ndowooza nti Abaganda be basinga okufumba obulungi!",
     "I think it is the Baganda who cook best!"
    ]
   ],
   "qs": [
    {
     "q": "Who cooked the food?",
     "a": [
      "Tom’s wife",
      "his wife",
      "the wife of Tom"
     ]
    },
    {
     "q": "How many people came?",
     "a": [
      "about a hundred",
      "a hundred",
      "100"
     ]
    }
   ]
  },
  "text": {
   "title": "Ebisolo n’abantu (Animals and people)",
   "kind": "Article",
   "paras": [
    [
     "Omugga Amazon era gwe gusinga obugazi ku nsi yonna, awamu, obugazi buwera mailo mukaaga. Naye abalambuzi bangi bajja mu Afirika olw’ebisolo.",
     "The Amazon is also the widest river on Earth, at times six miles wide. But many tourists come to Africa because of the animals."
    ],
    [
     "Empologoma ze kkapa ezikyasinze okubeera awamu nga zibeera mu bibinja ebinene ebiyitibwa pulayidi. Empologoma, engabi n'engo ebiseera ebisinga zibeera n'ensonyi era kyetaagisa ebitangaaza okusobola okuzeetegereza obulungi.",
     "Lions are the most social cats, living in large groups called prides. Lions, antelopes and leopards are mostly shy, and binoculars are needed to see them well."
    ],
    [
     "Abatuuze be bakuuma ebisolo bino, ate abalambuzi be baleeta ssente. N’olwekyo, abatuuze n’abalambuzi bonna ba mugaso.",
     "It is the residents who protect these animals, and it is the tourists who bring money. Therefore residents and tourists are all important."
    ]
   ],
   "qs": [
    {
     "q": "What are groups of lions called?",
     "a": [
      "prides",
      "pulayidi",
      "pride"
     ]
    },
    {
     "q": "What do you need in order to see the animals well?",
     "a": [
      "binoculars",
      "you need binoculars"
     ]
    },
    {
     "q": "According to the text, who protects the animals?",
     "a": [
      "the residents",
      "residents",
      "local people"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ekisooka … olwo: explaining how something is done",
  "goal": "Explain a process step by step, from voting to cooking matooke.",
  "can": [
   "I can order steps with ekisooka, oluvannyuma and olwo",
   "I can finish one step before the next with nga + a finished verb",
   "I can link steps with n’a-, ne ba- and n’o-"
  ],
  "words": [
   [
    "ekisooka",
    "first, the first thing",
    "adv"
   ],
   [
    "olwo",
    "then, at that point",
    "adv"
   ],
   [
    "emitendera",
    "steps, stages",
    "n"
   ],
   [
    "endagamuntu",
    "identity card",
    "n"
   ],
   [
    "omulonzi",
    "voter",
    "n"
   ],
   [
    "ebbaluwa",
    "letter, envelope",
    "n"
   ],
   [
    "olukalala",
    "list",
    "n"
   ],
   [
    "asuula",
    "he or she drops, throws",
    "v"
   ],
   [
    "okwawula",
    "to separate",
    "v"
   ],
   [
    "akawuka",
    "virus, germ",
    "n"
   ],
   [
    "kikozesebwa",
    "it is used (class 7)",
    "v"
   ],
   [
    "kikolebwa",
    "it is made, it is done (class 7)",
    "v"
   ],
   [
    "eddakiika",
    "minute, minutes",
    "n"
   ],
   [
    "okumala",
    "for (a length of time), to finish",
    "v"
   ],
   [
    "ekinnya",
    "pit, hole",
    "n"
   ]
  ],
  "grammar": {
   "title": "Steps in a process: nga, awo and ne",
   "summary": "Omulonzi asuula ebbaluwa mu kabokisi awo n’assa omukono gwe ku lukalala (The voter drops the envelope into the box and then signs the list).",
   "body": [
    "Start with **ekisooka** (first). A step that must be finished before the next one takes **nga** and a finished verb: **Ng’ab’olukiiko bakakasizza endagamuntu y’omulonzi** (After officials have verified the voter’s identity).",
    "Link the next action with **ne** and the person: **n’a-** for he or she, **ne ba-** for they, **n’o-** for you. The sentence about voting ends **awo n’assa omukono gwe ku lukalala** (then he signs the list). The linked verb needs no new tense; it follows the first one.",
    "Process texts like the **-bwa** form, because the person is not important: **Ekinnya ky’amasiga kikozesebwa okufumba emmere** (The earth oven is used to cook food), **Buli kintu kikolebwa obuntu obutono** (Every thing is made of tiny particles). What does the making follows the verb directly, with no word for “by”.",
    "Say how long with **okumala**: **okufumba amazzi okumala eddakiika** (boiling water for a minute). Then **kimala** (it is enough) closes the step."
   ],
   "ex": [
    [
     "Ng’ab’olukiiko bakakasizza endagamuntu y’omulonzi, omulonzi asuula ebbaluwa mu kabokisi awo n’assa omukono gwe ku lukalala lw’abalonzi.",
     "After officials verify the voter’s identity, the voter drops the envelope into the ballot box and signs the voting roll."
    ],
    [
     "Ekinnya ky’amasiga kikozesebwa okufumba emmere mu nkola ey'ekinnansi.",
     "The earth oven is used to cook food in the traditional way."
    ],
    [
     "Buli kimu mu nsi kikolebwa obutundutundu obutono. Buli kintu kikolebwa obuntu obutono obuyitibwa atoms.",
     "Everything in the world is made of tiny pieces. Every thing is made of tiny particles called atoms."
    ],
    [
     "Eddwaliro ligoberedde emitendera gy'okukkakkanya ku ntambula y’obuwuka, nga mulimu okwawula abalwadde ku balala okwewala okusiiga abalala akawuka.",
     "The hospital has followed the steps for infection control, including separating patients from others to avoid infecting them."
    ],
    [
     "Mu bifo ebimu okufumba amazzi okumala eddakiika kimala, mu birala olina okugafumba eddakiika eziwerako.",
     "In some places boiling water for a minute is enough; in others you have to boil it for several minutes."
    ]
   ],
   "drills": [
    [
     "Which one word begins the first step (“First, …”)?",
     [
      "ekisooka"
     ]
    ],
    [
     "Say in Luganda: The voter drops the envelope into the box.",
     [
      "Omulonzi asuula ebbaluwa mu kabokisi."
     ]
    ],
    [
     "Complete: Ekinnya ky’amasiga ___ okufumba emmere. (is used)",
     [
      "kikozesebwa"
     ]
    ],
    [
     "Say in Luganda: Every thing is made of tiny particles.",
     [
      "Buli kintu kikolebwa obuntu obutono."
     ]
    ],
    [
     "Say in Luganda: The hospital has followed the steps.",
     [
      "Eddwaliro ligoberedde emitendera."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is the water safe?",
   "lines": [
    [
     "A",
     "Amazzi gano malungi okunywa?",
     "Is this water good to drink?"
    ],
    [
     "B",
     "Nedda. Ekisooka, gafumbe okumala eddakiika eziwerako.",
     "No. First, boil it for several minutes."
    ],
    [
     "A",
     "Ate oluvannyuma?",
     "And afterwards?"
    ],
    [
     "B",
     "Ng’omaze okugafumba, linda akatono.",
     "When you have finished boiling it, wait a little."
    ],
    [
     "A",
     "Olwo nsobola okuganywa?",
     "Then can I drink it?"
    ],
    [
     "B",
     "Yee. Olwo tewali buzibu.",
     "Yes. Then there is no problem."
    ],
    [
     "A",
     "Weebale nnyo okunnyonnyola.",
     "Thank you very much for explaining."
    ]
   ],
   "qs": [
    {
     "q": "What must A do first?",
     "a": [
      "boil the water",
      "boil it",
      "boil it for several minutes"
     ]
    },
    {
     "q": "What does A do before drinking the boiled water?",
     "a": [
      "wait",
      "wait a little",
      "waits a little"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain to a visitor how to prepare a dish from your home. Write 100–130 words. Give the steps in order and say how long each important step takes.",
   "sub": "Ekisooka, oluvannyuma and olwo in order; at least two steps linked with n’o-; one time with okumala; one -bwa verb.",
   "use": [
    "ekisooka",
    "olwo",
    "okumala"
   ],
   "model": [
    "Okufumba amatooke si kizibu, naye kyetaaga obudde. Ekisooka, gula amatooke amalungi mu katale. Oluvannyuma, gawaate n’akambe akatono, n’ogateeka mu mazzi amalungi. Bw’omala, gasibe mu ndagala, n’ogateeka mu ntamu ennene. Teekamu amazzi agamala, olwo oteeke entamu ku muliro. Amatooke gafumbibwa okumala essaawa nga bbiri. Nga gamaze okuggya, gaggye ku muliro, n’oganyiga n’engalo nga gakyali mu ndagala. Ddamu ogateeke ku muliro omutono okumala ekitundu ky’essaawa. Mu kiseera ekyo, osobola okufumba ennyama oba ebinyeebwa. Abagenyi bwe batuuka, basooka kunaaba ngalo, olwo ne batandika okulya. Kirungi okulya emmere eno ng’ekyayokya, kubanga bw’ewola tewooma nnyo. Mu maka mangi amatooke ge gasinga okwagalibwa, era abaana baagala nnyo okuyamba bannyaabwe okugafumba. Naawe gezaako!",
    "Clear order words, steps linked with n’o-, two lengths of time with okumala and a passive verb, gafumbibwa."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal reports and informal talk at work",
  "goal": "Report to a manager in formal Luganda and tell a friend the same thing informally.",
  "can": [
   "I can describe formal address at work with surnames and job titles",
   "I can report formally with ng’agamba nti and an organisation as subject",
   "I can switch to informal talk with a colleague: Emirimu ginkooya nnyo"
  ],
  "words": [
   [
    "masuuti",
    "suits",
    "n"
   ],
   [
    "byambalo",
    "clothes, dress (ebyambalo without its first vowel)",
    "n"
   ],
   [
    "abakozi",
    "workers, staff",
    "n"
   ],
   [
    "amannya",
    "names",
    "n"
   ],
   [
    "emirimu",
    "jobs, work",
    "n"
   ],
   [
    "gitambula",
    "they go, they run (class 4)",
    "v"
   ],
   [
    "ginkooya",
    "they tire me (class 4)",
    "v"
   ],
   [
    "obwangu",
    "speed, urgency",
    "n"
   ],
   [
    "okutereeza",
    "to put right, to correct",
    "v"
   ],
   [
    "muwendo",
    "number, amount",
    "n"
   ],
   [
    "ng’agamba",
    "saying (he or she)",
    "v"
   ],
   [
    "omwogezi",
    "spokesperson, speaker",
    "n"
   ],
   [
    "enteekateeka",
    "plan, arrangement",
    "n"
   ],
   [
    "nkukooye",
    "I am fed up with you",
    "v"
   ],
   [
    "mweraliikirivu",
    "worried",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Formal reporting against informal complaint",
   "summary": "Formal: Buli kimu kiri bulungi (Everything is OK). Informal: Emirimu ginkooya nnyo (Work makes me so tired).",
   "body": [
    "One text describes formal workplaces like this: **abakozi beeyita mannya gaabwe ag’ekika oba amannya g’emirimu gyabwe** (coworkers call each other by their family names or by job titles). With a manager, use the title or **ssebo**, not the first name.",
    "In a formal report the subject is often an organisation and its work, not “I”: **Gavumenti ya Ireland ekkaatiriza nga obwangu bwe bwetaagisa** (The Irish government is stressing the urgency). Feelings are left out.",
    "Formal reports also attach a source to each claim: **ng’agamba nti kijja kukolebwa** (saying that it will be done). **Kijja kukolebwa** is passive, so nobody is blamed or promised by name.",
    "Informal talk puts people and feelings back in. **Emirimu gikutwala gitya?** (How is work taking you?) is a friendly question, and the friend may answer **Emirimu ginkooya nnyo.** (Work makes me so tired.) The **-ku-** (you) and **-n-** (me) inside the verbs make it personal. **Nkukooye.** (I’m fed up with you.) is so direct that it is only for close friends or a quarrel."
   ],
   "ex": [
    [
     "Masuuti bye byambalo by’emirimu eby'omulembe, n’abakozi beeyita mannya gaabwe ag’ekika oba beeyita amannya g’emirimu gyabwe.",
     "Suits are standard business dress, and coworkers call each other by their family names or by job titles."
    ],
    [
     "Teyataddewo muwendo gw’ebintu, ng’agamba nti kijja kukolebwa okusinziira ku nfulumya y’ensimbi za China.",
     "He did not set a figure, saying it will be done according to China’s economic output."
    ],
    [
     "Buli kimu kiri bulungi.",
     "Everything is OK."
    ],
    [
     "Emirimu gikutwala gitya?",
     "How is work taking you?"
    ],
    [
     "Emirimu ginkooya nnyo.",
     "Jobs make me so exhausted."
    ],
    [
     "Nkukooye.",
     "I’m fed up of you."
    ]
   ],
   "drills": [
    [
     "Report to your manager in a neutral way: Everything is OK.",
     [
      "Buli kimu kiri bulungi."
     ]
    ],
    [
     "Ask a colleague you know well: How is work taking you?",
     [
      "Emirimu gikutwala gitya?"
     ]
    ],
    [
     "Complain to a friend: Jobs make me so exhausted.",
     [
      "Emirimu ginkooya nnyo."
     ]
    ],
    [
     "Say formally, with no person named: It will be done. (class 7)",
     [
      "Kijja kukolebwa."
     ]
    ],
    [
     "Say in Luganda: How is work? (How are the jobs going?)",
     [
      "Emirimu gitambula gitya?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "One question, two answers",
   "lines": [
    [
     "A",
     "Gyebale ko. Emirimu gitambula gitya?",
     "(the manager) Hello. How is work?"
    ],
    [
     "B",
     "Gitambula bulungi, ssebo. Buli kimu kiri bulungi.",
     "It is going well, sir. Everything is OK."
    ],
    [
     "A",
     "Enteekateeka empya eri wa?",
     "Where is the new plan?"
    ],
    [
     "B",
     "Ejja kukolebwa leero, ssebo.",
     "It will be done today, sir."
    ],
    [
     "C",
     "Emirimu gikutwala gitya?",
     "(a friend, later) How is work taking you?"
    ],
    [
     "B",
     "Mukwano, emirimu ginkooya nnyo! Enjala ennuma.",
     "My friend, work makes me so tired! I’m hungry."
    ],
    [
     "C",
     "Tugende tulye!",
     "Let’s go and eat!"
    ]
   ],
   "qs": [
    {
     "q": "What does B tell the manager?",
     "a": [
      "everything is OK",
      "work is going well",
      "that everything is OK"
     ]
    },
    {
     "q": "What does B tell the friend?",
     "a": [
      "work makes him tired",
      "that work is tiring",
      "he is tired and hungry"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your director, an older man, stops you in the office corridor in Kampala and asks how work is going. You are tired, but give a formal answer.",
    "criteria": [
     "Addresses him as ssebo",
     "Reports on the work, not on your feelings"
    ],
    "model": [
     "Buli kimu kiri bulungi, ssebo.",
     "Everything is OK, sir."
    ],
    "evidence": [
     "Buli kimu kiri bulungi.",
     "Everything is OK."
    ]
   },
   {
    "prompt": "After work your close friend asks you the same question over a meal. Answer honestly and informally.",
    "criteria": [
     "Says how the work makes you feel, with -n- (me) in the verb",
     "Does not use ssebo"
    ],
    "model": [
     "Mukwano, emirimu ginkooya nnyo!",
     "My friend, work makes me so tired!"
    ],
    "evidence": [
     "Emirimu ginkooya nnyo.",
     "Jobs make me so exhausted."
    ]
   },
   {
    "prompt": "You are with a visiting official, a man, when he asks when the list of names will be ready. Promise it formally for tomorrow, without naming who will do it. Then turn to a colleague who is your friend and ask how work is taking him.",
    "criteria": [
     "Uses the passive future with -kolebwa and ssebo to the official",
     "Switches to the personal gikutwala with the colleague"
    ],
    "model": [
     "Lujja kukolebwa enkya, ssebo. Ggwe, emirimu gikutwala gitya?",
     "It will be done tomorrow, sir. And you, how is work taking you?"
    ],
    "evidence": [
     "Emirimu gikutwala gitya?",
     "How is work taking you?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Pronunciation: tones in connected speech",
  "goal": "Understand how high, low and falling tones behave in phrases, and how statements and questions end.",
  "can": [
   "I can explain where a falling tone can occur",
   "I can keep the pitch level at the end of Okola ki? and let it fall at the end of a statement",
   "I can hear how one stretch of high pitch runs across several words"
  ],
  "words": [
   [
    "eddoboozi",
    "voice, sound",
    "n"
   ],
   [
    "sentensi",
    "sentence",
    "n"
   ],
   [
    "ebibuuzo",
    "questions; exam",
    "n"
   ],
   [
    "okubuuza",
    "to ask",
    "v"
   ],
   [
    "waggulu",
    "up, high",
    "adv"
   ],
   [
    "okukka",
    "to go down",
    "v"
   ],
   [
    "enjogera",
    "way of speaking",
    "n"
   ],
   [
    "enjawulo",
    "difference",
    "n"
   ],
   [
    "amakulu",
    "meaning",
    "n"
   ],
   [
    "omusirikale",
    "police officer, soldier",
    "n"
   ],
   [
    "nkomerero",
    "end",
    "n"
   ],
   [
    "obukakafu",
    "certainty, evidence",
    "n"
   ],
   [
    "okuwuliriza",
    "to listen",
    "v"
   ],
   [
    "ekigambo kino",
    "this word",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "High, low and falling tones in phrases and questions",
   "summary": "In Okola ki? (What are you doing?) the last syllable stays level and high instead of falling.",
   "body": [
    "This description follows the tone synopsis in the United States Foreign Service Institute’s public-domain Luganda Basic Course. Ordinary spelling does not show tone, so learn each new word by ear, from a speaker or a recording. The course finds two tones that can stand anywhere in a word, **high level** and **low level**. A third, the **drop**, occurs only at the end of a word. At the end of a statement it is heard as a fall. Luganda has no rising tone on a syllable.",
    "Underneath, some beats of a word are “marked” and others are not, and the pitch of a whole phrase follows from them. A word with no marked beat, such as **abantu** (people) or **ekitabo** (book), starts low at the end of a phrase or on its own, and all the rest is high. That high stretch can run on through the next words: the course’s example is **ayagala okulima amatooke** (he wants to cultivate matooke).",
    "When two marked beats have unmarked ones between them, everything from the first to the second is high; the course gives its words for “policeman” and “America”. When two marked beats meet across a word boundary, the second is clearly lower than the first, but it is still high, not low. So the voice steps down through a long sentence.",
    "The end of the phrase matters as much as the word. In a **statement** a marked last syllable that follows unmarked beats falls. At a **pause inside** a sentence the voice glides up on the last syllable or two.",
    "In a **yes/no question** such as **Olina obudde?** nothing in the word order changes, so pitch does the work. If the last word has a high tone, the voice rises and then falls, starting from its last marked syllable. If the last word has no marked beat, its final syllable is extremely low. In a question with a **question word**, such as **Okola ki?**, a marked last syllable that would fall in a statement stays level and high."
   ],
   "ex": [
    [
     "Ekyo kituufu.",
     "That’s right! (statement ending)"
    ],
    [
     "Kino kituufu?",
     "Is this correct? (yes/no question ending)"
    ],
    [
     "Okola buli lunaku?",
     "Do you work every day? (yes/no question ending)"
    ],
    [
     "Olina mmotoka.",
     "You have a car. (statement ending)"
    ],
    [
     "Okola mulimu ki?",
     "What’s your profession? (question-word ending)"
    ],
    [
     "Oyagala ki?",
     "What do you want? (question-word ending)"
    ]
   ],
   "drills": [
    [
     "Write the course’s example of a question whose last syllable stays level and high: What are you doing?",
     [
      "Okola ki?"
     ]
    ],
    [
     "Write the sentence that needs statement ending: You have a car.",
     [
      "Olina mmotoka."
     ]
    ],
    [
     "Write it as a yes/no question with the same words: Do you have a car?",
     [
      "Olina mmotoka?"
     ]
    ],
    [
     "Write the word for “people”: no marked beat, first beat low and the rest high.",
     [
      "abantu"
     ]
    ],
    [
     "Write the question with a question word: What do you want?",
     [
      "Oyagala ki?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Listen to the endings",
   "lines": [
    [
     "A",
     "Olina obudde?",
     "Are you free? (yes/no question)"
    ],
    [
     "B",
     "Nnina obudde. Oyagala ki?",
     "I am free. What do you want? (statement, then question word)"
    ],
    [
     "A",
     "Nnina ekibuuzo.",
     "I have a question. (statement)"
    ],
    [
     "B",
     "Kibuuze mpola mpola.",
     "Ask it slowly."
    ],
    [
     "A",
     "Kino kituufu?",
     "Is this correct? (yes/no question)"
    ],
    [
     "B",
     "Ekyo kituufu.",
     "That’s right! (statement)"
    ],
    [
     "A",
     "Kati okola ki?",
     "What are you doing now? (question word)"
    ],
    [
     "B",
     "Mpuliriza eddoboozi lyo.",
     "I am listening to your voice. (statement)"
    ]
   ],
   "qs": [
    {
     "q": "Which line has the statement ending: “Kino kituufu?” or “Ekyo kituufu.”?",
     "a": [
      "Ekyo kituufu",
      "Ekyo kituufu.",
      "the second"
     ]
    },
    {
     "q": "How does the last syllable of “okola ki?” sound, according to the course?",
     "a": [
      "level and high",
      "high and level",
      "high"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ebitundu bibiri ku bisatu: describing data and trends",
  "goal": "Describe shares, numbers and changes precisely in a report.",
  "can": [
   "I can give a fraction with ebitundu … ku …",
   "I can say how many times something has grown with emirundi",
   "I can link two changes with buli lwe"
  ],
  "words": [
   [
    "ebitundu",
    "parts, shares",
    "n"
   ],
   [
    "ekitundu kimu",
    "one part, one share",
    "phrase"
   ],
   [
    "makolero",
    "factories, industry (amakolero without its first vowel)",
    "n"
   ],
   [
    "bulimi",
    "farming (obulimi without its first vowel)",
    "n"
   ],
   [
    "ebyenfuna",
    "the economy",
    "n"
   ],
   [
    "bikuze",
    "they have grown (class 8)",
    "v"
   ],
   [
    "emirundi",
    "times",
    "n"
   ],
   [
    "abasukka",
    "who exceed, more than (people)",
    "v"
   ],
   [
    "bukadde",
    "millions (obukadde without its first vowel)",
    "n"
   ],
   [
    "omuwendo",
    "number, amount, price",
    "n"
   ],
   [
    "gukendeera",
    "it decreases (class 3)",
    "v"
   ],
   [
    "okulinnya",
    "to rise, to climb",
    "v"
   ],
   [
    "obutunzi",
    "trade",
    "n"
   ],
   [
    "kyenkana",
    "about, nearly",
    "adv"
   ],
   [
    "okweyongera",
    "to increase",
    "v"
   ]
  ],
  "grammar": {
   "title": "Fractions, growth and proportion",
   "summary": "Ebitundu bibiri ku bisatu eby’abantu (two thirds of the people) counts parts “on” parts.",
   "body": [
    "A fraction is “parts on parts”. **Ebitundu bibiri ku bisatu** is “two parts on three”, two thirds; **ekitundu kimu ku bina** is a quarter and **ekitundu kimu ku bitano** a fifth. All the numbers agree with **ebitundu** (class 8): **bibiri, bisatu, bina, bitano**.",
    "“More than” with a number uses **-sukka mu** (pass beyond): **Abantu abasukka mu bukadde obuna baagenda e Rooma** (Over four million people went to Rome). The relative **aba-** makes the number part of the subject.",
    "Growth is counted in **emirundi** (times): **ebyenfuna bya China bikuze emirundi 90** (China’s economy has grown by 90 times). **Okuva n’olwo** (since then) gives the starting point.",
    "To link two changes, use **buli lwe** (each time that, the more): **Omukka gukendeera buli lwe weeyongerayo** (The gas becomes thinner as you go farther).",
    "A figure that is still moving can be described with a relative verb: **omuwendo ogusuubirwa okulinnya** (a figure which is expected to rise). The passive **-suubirwa** (be expected) keeps the forecast careful."
   ],
   "ex": [
    [
     "Ebitundu bibiri ku bisatu eby’abantu e Venezuela bakola mu mirimu gy’obwanakyewa, ekitundu kimu ku bina bakola mu makolero, ate ekitundu kimu ku bitano bali mu bulimi.",
     "Two thirds of people in Venezuela work in services, a quarter work in industry and a fifth work in agriculture."
    ],
    [
     "Abantu abasukka mu bukadde obuna baagenda e Rooma okwetaba ku maziika.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Okuva n’olwo, ebyenfuna bya China bikuze emirundi 90.",
     "Since then, China’s economic size has grown by 90 times."
    ],
    [
     "Omukka gukendeera buli lwe weeyongerayo okuva mu masekati g’omusana.",
     "The gas becomes thinner as you go farther from the center of the Sun."
    ],
    [
     "Ebitundu ebisinga eby'emirimu bya mirimu egy'ekikugu, gavumenti, eby'ensimbi, obutunzi, n'obulambuzi.",
     "The largest employment sectors are professional services, government, finance, trade and tourism."
    ]
   ],
   "drills": [
    [
     "Write in Luganda: two thirds (two parts on three).",
     [
      "ebitundu bibiri ku bisatu"
     ]
    ],
    [
     "Write in Luganda: a quarter (one part on four).",
     [
      "ekitundu kimu ku bina"
     ]
    ],
    [
     "Say in Luganda: A fifth are in agriculture. (people; use bali)",
     [
      "Ekitundu kimu ku bitano bali mu bulimi."
     ]
    ],
    [
     "Say in Luganda: China’s economy has grown.",
     [
      "Ebyenfuna bya China bikuze."
     ]
    ],
    [
     "Complete: Abantu ___ mu bukadde obuna baagenda e Rooma. (more than)",
     [
      "abasukka"
     ]
    ]
   ],
   "mistake": [
    "Ebitundu babiri ku basatu",
    "Ebitundu bibiri ku bisatu",
    "The numbers count ebitundu (class 8), not people, so they take bi-."
   ]
  },
  "dialogue": {
   "title": "Checking the report",
   "lines": [
    [
     "A",
     "Alipoota eraga ki?",
     "What does the report show?"
    ],
    [
     "B",
     "Eraga nti ebitundu bibiri ku bisatu eby’abatuuze bakola mu bulimi.",
     "It shows that two thirds of the residents work in farming."
    ],
    [
     "A",
     "Ate abalala?",
     "And the others?"
    ],
    [
     "B",
     "Ekitundu kimu ku bisatu bakola mu butunzi.",
     "One third work in trade."
    ],
    [
     "A",
     "Omuwendo gw’abayizi omwaka guno guli gutya?",
     "How is the number of students this year?"
    ],
    [
     "B",
     "Gweyongedde emirundi ebiri okuva omwaka oguwedde.",
     "It has doubled since last year."
    ],
    [
     "A",
     "Ekyo kirungi nnyo.",
     "That is very good."
    ]
   ],
   "qs": [
    {
     "q": "What share of the residents work in farming?",
     "a": [
      "two thirds",
      "2/3"
     ]
    },
    {
     "q": "What has happened to the number of students?",
     "a": [
      "it has doubled",
      "it doubled",
      "increased two times"
     ]
    }
   ]
  },
  "text": {
   "title": "Alipoota y’ekyalo (A village report, invented figures)",
   "kind": "Article",
   "paras": [
    [
     "Alipoota eno ekwata ku kyalo ekirimu abantu lukumi. Ebitundu bibiri ku bisatu eby’abantu bakola mu bulimi, ate ekitundu kimu ku bisatu bakola mu butunzi.",
     "This report is about a village of a thousand people. Two thirds of the people work in farming, and one third work in trade."
    ],
    [
     "Okuva omwaka oguwedde, omuwendo gw’abayizi gweyongedde emirundi ebiri. Naye omuwendo gw’abasomesa tegukyuuse.",
     "Since last year the number of students has doubled. But the number of teachers has not changed."
    ],
    [
     "N’olwekyo, buli lwe gweyongera omuwendo gw’abayizi, obudde bw’omusomesa eri buli muyizi bukendeera. Omuwendo gw’abayizi gusuubirwa okulinnya n’omwaka ogujja.",
     "Therefore, the more the number of students increases, the less time a teacher has for each student. The number of students is expected to rise next year too."
    ]
   ],
   "qs": [
    {
     "q": "What has not changed since last year?",
     "a": [
      "the number of teachers",
      "number of teachers",
      "teachers"
     ]
    },
    {
     "q": "What happens to the teacher’s time for each student?",
     "a": [
      "it decreases",
      "it goes down",
      "less time"
     ]
    },
    {
     "q": "What is expected next year?",
     "a": [
      "more students",
      "the number of students will rise",
      "a rise in the number of students"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kasita, olwokuba nti, wadde nga: building long sentences",
  "goal": "Join condition, reason and concession in one clear long sentence.",
  "can": [
   "I can limit a statement with kasita (as long as)",
   "I can give a reason inside a long sentence with olwokuba nti",
   "I can place a relative clause with mwe, gye or bye"
  ],
  "words": [
   [
    "kasita",
    "as long as, provided that",
    "conj"
   ],
   [
    "osigala",
    "you stay",
    "v"
   ],
   [
    "ensalo",
    "border",
    "n"
   ],
   [
    "passipoota",
    "passport",
    "n"
   ],
   [
    "olwokuba nti",
    "because, since",
    "conj"
   ],
   [
    "amasiro",
    "royal tombs",
    "n"
   ],
   [
    "entaana",
    "tomb, grave",
    "n"
   ],
   [
    "tesikiriza",
    "it does not attract (class 9)",
    "v"
   ],
   [
    "endabika",
    "appearance",
    "n"
   ],
   [
    "kusigala",
    "to remain",
    "v"
   ],
   [
    "ebisulo",
    "hostels",
    "n"
   ],
   [
    "bokka",
    "alone, by themselves (people)",
    "adj"
   ],
   [
    "tusisinkana mu bulamu",
    "we meet in life",
    "phrase"
   ],
   [
    "bitongole",
    "organisations, departments",
    "n"
   ],
   [
    "osobolera ddala",
    "you can certainly",
    "v"
   ]
  ],
  "grammar": {
   "title": "Condition, reason and concession in one sentence",
   "summary": "Kasita osigala mu kitundu kino, osobolera ddala okusala ensalo (As long as you stay in this zone, you can cross borders).",
   "body": [
    "**Kasita** (as long as) opens a sentence and sets its limit. In **Kasita osigala mu kitundu kino, osobolera ddala okusala ensalo nga toyise nate mu bitongole ebikebera passipoota**, the main statement stands in the middle and **nga** + a negative verb adds “without passing”.",
    "**Olwokuba nti** (since, because) usually comes after the judgement it explains: **entaana ya Tutankhamun tesikiriza nnyo kulambula, olwokuba nti ntono ate teyatimbibwa nnyo** (the tomb is barely worth visiting, being small and with little decoration). Two reasons share one **olwokuba nti**, joined by **ate**.",
    "**Wadde nga** (although) puts the weaker point first, so that the sentence ends on the stronger one: **embeera yaakyo … ejja kusigala y’emu** (its state will remain the same).",
    "Place words make relative clauses short. **Mu bisenge mwe basula bokka** is “in rooms in which they sleep alone”: **mwe** stands for “in which”. **Ebizibu bye tusisinkana mu bulamu** (problems that we meet in life) has **bye** for a class 8 object."
   ],
   "ex": [
    [
     "Kasita osigala mu kitundu kino, osobolera ddala okusala ensalo nga toyise nate mu bitongole ebikebera passipoota z'abantu.",
     "As long as you stay in this zone, you can generally cross borders without going through passport control again."
    ],
    [
     "Okusinziira ku masiro g'obwakabaka amalala amangi, entaana ya Tutankhamun tesikiriza nnyo kulambula, olwokuba nti ntono ate teyatimbibwa nnyo.",
     "Compared to many other royal tombs, the tomb of Tutankhamun is barely worth visiting, being small and with little decoration."
    ],
    [
     "Wadde ng’endabika yaakyo eyinza okukyuka, embeera yaakyo eya ssaayansi ejja kusigala y’emu.",
     "Although its physical state may change, its chemical state remains the same."
    ],
    [
     "Famire ezirina abaana tezirabika, naye ebisulo ebimu bibakkiriza mu bisenge mwe basula bokka.",
     "Families with children are a rare sight, but some hostels do allow them in private rooms."
    ],
    [
     "Ebintu ebyo bifuuse bya mpisa za njawulo, ebitunulidde okufuna ebiyamba ku bizibu bye tusisinkana mu bulamu.",
     "Such things have become separate disciplines, which focus on providing solutions to real life problems."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: as long as you stay in this area. (a clause, with kitundu)",
     [
      "kasita osigala mu kitundu kino"
     ]
    ],
    [
     "Say in Luganda: problems that we meet in life. (ebizibu …)",
     [
      "ebizibu bye tusisinkana mu bulamu"
     ]
    ],
    [
     "Complete: ebisenge ___ basula bokka. (in which)",
     [
      "mwe"
     ]
    ],
    [
     "Say in Luganda about a tomb: because it is small. (two-word connector + one word)",
     [
      "olwokuba nti ntono"
     ]
    ],
    [
     "Say in Luganda: Some hostels allow them. (people)",
     [
      "Ebisulo ebimu bibakkiriza."
     ]
    ]
   ],
   "mistake": [
    "ebisenge bye basula bokka",
    "ebisenge mwe basula bokka",
    "People sleep in rooms, so the place word mwe (in which) is needed; bye would make the rooms a direct object."
   ]
  },
  "dialogue": {
   "title": "Planning the trip",
   "lines": [
    [
     "A",
     "Nsobola okusala ensalo nga sirina passipoota?",
     "Can I cross the border without a passport?"
    ],
    [
     "B",
     "Kasita osigala mu kitundu kino, tewali buzibu.",
     "As long as you stay in this zone, there is no problem."
    ],
    [
     "A",
     "Ate tunaasula wa?",
     "And where shall we sleep?"
    ],
    [
     "B",
     "Mu kisulo, olwokuba nti wooteeri za bbeeyi.",
     "In a hostel, since hotels are expensive."
    ],
    [
     "A",
     "Ebisulo bikkiriza abaana?",
     "Do hostels allow children?"
    ],
    [
     "B",
     "Ebimu bibakkiriza mu bisenge mwe basula bokka.",
     "Some allow them in private rooms."
    ],
    [
     "A",
     "Kale. Wadde nga luwanvu, olugendo luno lujja kuba lulungi.",
     "All right. Although it is long, this journey will be good."
    ]
   ],
   "qs": [
    {
     "q": "On what condition is there no problem at the border?",
     "a": [
      "they stay in this zone",
      "as long as you stay in the zone",
      "staying in the zone"
     ]
    },
    {
     "q": "Why will they sleep in a hostel?",
     "a": [
      "hotels are expensive",
      "because hotels are expensive"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ebbaluwa entongole: formal letters and complaints",
  "goal": "Write a formal complaint that states the facts, makes a request and thanks the reader.",
  "can": [
   "I can open and close a formal letter",
   "I can make a request with njagala okusaba or njagala okumanya",
   "I can state a complaint as facts, without blaming a person"
  ],
  "words": [
   [
    "okusaba",
    "to ask for, to request",
    "v"
   ],
   [
    "okutegeera",
    "to understand",
    "v"
   ],
   [
    "okwemulugunya",
    "to complain; complaint",
    "v"
   ],
   [
    "ekitongole",
    "organisation, department",
    "n"
   ],
   [
    "ebisale",
    "fees, fares",
    "n"
   ],
   [
    "okusasula",
    "to pay",
    "v"
   ],
   [
    "tikiti",
    "ticket",
    "n"
   ],
   [
    "okwebaza",
    "to thank",
    "v"
   ],
   [
    "empeereza",
    "service",
    "n"
   ],
   [
    "abeetegese",
    "who are ready, willing (people)",
    "v"
   ],
   [
    "okumpagira",
    "to support me",
    "v"
   ],
   [
    "emuwaana",
    "which praises him (class 9)",
    "v"
   ],
   [
    "ekiwandiiko",
    "document, statement",
    "n"
   ],
   [
    "tukkiriziganya",
    "we agree",
    "v"
   ],
   [
    "ensonga",
    "matter, issue, reason",
    "n"
   ]
  ],
  "grammar": {
   "title": "Requests and thanks in formal letters",
   "summary": "Nsiimye nnyo obuyambi bwo (I really appreciate your help) thanks one person; to an organisation write obuyambi bwammwe.",
   "body": [
    "A formal letter names its subject early with **ku nsonga ya** (on the matter of). It is written to **ssebo** or to an organisation, and an organisation is addressed in the plural: **bwammwe** (your, plural) in place of **bwo** (your, singular), as in **obuyambi bwammwe** (your help).",
    "Thanks are stated as your own feeling. **Nsiimye nnyo obuyambi bwo.** (I really appreciate your help.) and **Ndi musanyufu olw’okuba nti waliwo abantu abeetegese okumpagira.** (I am happy that there are people willing to support me.) are both complete closing sentences.",
    "For a request, **njagala oku-** can mean “I would like to”: **Njagala okulaba ekisenge.** (I would like to see the room.) In a letter use it with **okumanya** (to know) or **okusaba** (to request): **Njagala okumanya ensonga** (I would like to know the reason). This is more formal than the command **Mbuulira!** (Tell me!).",
    "Relative verbs pack information into one noun. **Ebbaluwa emuwaana** is “a letter that praises him”, a letter of recommendation. In the same way, **ebisale bye nasasula** is “the fare that I paid”."
   ],
   "ex": [
    [
     "Nsiimye nnyo obuyambi bwo.",
     "I really appreciate your help."
    ],
    [
     "Ndi musanyufu olw'okuba nti waliwo abantu abeetegese okumpagira.",
     "I am happy that there are people willing to support me."
    ],
    [
     "Yatuuka mu Amerika n'obunusu 4 ku linnya lye, akatabo k'ebitontome, n'ebbaluwa emuwaana okuva ewa Charles Batchelor (eyali amukulira mu mulimu gwe ogusembayo) eri Thomas Edison.",
     "He arrived in the US with 4 cents to his name, a book of poetry, and a letter of recommendation from Charles Batchelor (his manager in his previous job) to Thomas Edison."
    ],
    [
     "Nneetaaga kwogera naawe.",
     "I need to talk to you."
    ],
    [
     "Njagala okulaba ekisenge.",
     "I would like to see the room."
    ]
   ],
   "drills": [
    [
     "Close a letter to one person: I really appreciate your help.",
     [
      "Nsiimye nnyo obuyambi bwo."
     ]
    ],
    [
     "Say in Luganda: I am happy that there are people willing to support me.",
     [
      "Ndi musanyufu olw'okuba nti waliwo abantu abeetegese okumpagira."
     ]
    ],
    [
     "Request formally: I would like to know the reason.",
     [
      "Njagala okumanya ensonga."
     ]
    ],
    [
     "Write in two words: a letter of recommendation for him (a letter that praises him).",
     [
      "ebbaluwa emuwaana"
     ]
    ],
    [
     "Close a letter to an organisation: I really appreciate your help. (your, plural)",
     [
      "Nsiimye nnyo obuyambi bwammwe."
     ]
    ]
   ],
   "mistake": [
    "Mbuulira ensonga! (to an organisation)",
    "Njagala okumanya ensonga.",
    "A bare singular command is too direct in a formal letter; say what you would like with njagala oku-."
   ]
  },
  "dialogue": {
   "title": "At the bus office",
   "lines": [
    [
     "A",
     "Gyebale ko, ssebo. Nnina okwemulugunya ku lugendo lwange.",
     "Hello, sir. I have a complaint about my journey."
    ],
    [
     "B",
     "Kale, nnyabo. Buzibu ki?",
     "All right, madam. What is the problem?"
    ],
    [
     "A",
     "Bbaasi yatuuka kikeerezi, era tewali yatubuulira nsonga.",
     "The bus arrived late, and nobody told us the reason."
    ],
    [
     "B",
     "Olina tikiti?",
     "Do you have the ticket?"
    ],
    [
     "A",
     "Yee, nnina tikiti yange. Njagala okumanya ensonga.",
     "Yes, I have my ticket. I would like to know the reason."
    ],
    [
     "B",
     "Wandiika ebbaluwa eri ekitongole, nnyabo.",
     "Write a letter to the organisation, madam."
    ],
    [
     "A",
     "Nsiimye nnyo obuyambi bwo.",
     "I really appreciate your help."
    ]
   ],
   "qs": [
    {
     "q": "What is the complaint about?",
     "a": [
      "the bus was late",
      "a late bus",
      "the bus arrived late"
     ]
    },
    {
     "q": "What does B advise?",
     "a": [
      "write a letter",
      "write a letter to the organisation",
      "writing a letter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your bus left hours late and you lost a day’s pay. Write a formal letter of complaint to the bus company in 120–150 words: state the facts in order, make two requests and thank the staff.",
   "sub": "Subject named with ku nsonga ya, facts with times, two requests with njagala oku-, plural address (-mmwe) and a polite closing.",
   "use": [
    "okusaba",
    "ebisale",
    "tikiti"
   ],
   "model": [
    "Ssebo, nze Nakato, omutuuze w’e Jinja. Mpandiika ebbaluwa eno ku nsonga y’olugendo lwange olwa sabiiti ewedde. Ku Bbalaza nagula tikiti ya bbaasi okuva e Kampala okudda e Jinja, era nasasula ebisale byonna. Bbaasi yalina okugenda ku ssaawa bbiri ku makya, naye yagenda ku ssaawa mukaaga ez’emisana. Tewali muntu yenna yatubuulira nsonga. N’olwekyo natuuka kikeerezi ku mulimu, era ne nfiirwa ssente z’olunaku olwo. Ntegeera nti oluusi wabaawo obuzibu ku kkubo, naye ndowooza nti abantu balina okutegeezebwa mu budde. Njagala okusaba ekitongole kyammwe okunziriza ekitundu ku bisale bye nasasula. Era njagala okumanya enteekateeka gye mulina okutereeza empeereza. Ku bbaluwa eno ntaddeko tikiti yange. Nsuubira okufuna okuddamu kwammwe mu sabiiti bbiri. Njagala n’okwebaza abakozi bammwe abaatuwa amazzi nga tulinda bbaasi. Nsiimye nnyo obuyambi bwammwe. Nze Nakato.",
    "The facts come in time order with no insults, both requests use njagala oku-, and the company is addressed in the plural throughout."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kino kitegeeza nti: summarising and reporting research",
  "goal": "Summarise what research or history shows, and tie each sentence back to the one before.",
  "can": [
   "I can report findings with ebyafaayo biraga nti and engambo zigamba nti",
   "I can draw out a meaning with kino kitegeeza nti",
   "I can refer back with kino, ebyo and kye … clauses"
  ],
  "words": [
   [
    "kitegeeza",
    "it means (class 7)",
    "v"
   ],
   [
    "kye balowooza",
    "what they think",
    "phrase"
   ],
   [
    "okulagula",
    "to predict, to foretell",
    "v"
   ],
   [
    "engambo",
    "sayings, rumours; theories",
    "n"
   ],
   [
    "ebyetaago",
    "needs",
    "n"
   ],
   [
    "okufuuka",
    "to become",
    "v"
   ],
   [
    "obuwanguzi",
    "success, victory",
    "n"
   ],
   [
    "zikendeeza",
    "they reduce (class 10)",
    "v"
   ],
   [
    "enkyukakyuka",
    "change",
    "n"
   ],
   [
    "okukkiriza",
    "to accept, to believe",
    "v"
   ],
   [
    "ebyafaayo",
    "history",
    "n"
   ],
   [
    "abalimi",
    "farmers",
    "n"
   ],
   [
    "okwanguya",
    "to speed up, to make easy",
    "v"
   ],
   [
    "ebyuma",
    "machines, metals",
    "n"
   ],
   [
    "amagezi",
    "intelligence, wisdom, advice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting findings and referring back",
   "summary": "Kino kitegeeza nti tusobola okulagula abantu kye balowooza (That means we are able to predict what people think).",
   "body": [
    "Academic Luganda lets the source speak: **Ebyafaayo biraga nti …** (History shows that …), **Engambo zigamba nti …** (These theories say that …). The verb agrees with the source: **bi-** for **ebyafaayo**, **zi-** for **engambo**.",
    "**Kino kitegeeza nti** (This means that) gathers up everything in the sentence before and turns it into a conclusion. **Kino** is class 7, the class of **ekintu** (thing), so it can refer to a whole idea.",
    "“What they think” is a relative clause with no noun in front: **kye balowooza, kye bakkiririzamu, kye bamanyi oba kye baagala** (what they think, believe in, know or want). Four short clauses with the same **kye** give the sentence its rhythm.",
    "For a contrast in two effects, the corpus uses **ate nga** (while at the same time): **Engero ez’obuwanguzi zikendeeza okutya kw’enkyukakyuka, ate nga zikola obusobozi bw’okukkiriza enkyukakyuka** (Success stories lessen the fear of change while creating the ability to accept it)."
   ],
   "ex": [
    [
     "Kino kitegeeza nti tusobola okulagula abantu kye balowooza, kye bakkiririzamu, kye bamanyi oba kye baagala.",
     "That means we are able to predict what people think, believe, know or desire."
    ],
    [
     "Engambo zigamba nti abantu balina ebyetaago oba bye baagala ebibabeeramu nga bakula okufuuka abantu abakulu.",
     "These theories suggest that people have certain needs or desires which become part of them as they grow into adults."
    ],
    [
     "Engero ez’obuwanguzi zikendeeza okutya kw’enkyukakyuka, ate nga zikola obusobozi bw'okukkiriza enkyukakyuka mu biseera by'omu maaso.",
     "Success stories lessen the fear of change, while creating the ability to accept change in the future."
    ],
    [
     "Ebyafaayo biraga nti abalimi abasinga beetabanga mu kulima emmere y'awaka era bwe gukyali mu nsi ezikyakula.",
     "Historically most farmers grew food for their own homes, and this is still the case in many developing nations."
    ],
    [
     "Okunoonyereza mu AI mulimu okukola ebyuuma okwanguya emirimu egyetaaga eneeyisa ey'amagezi.",
     "Research in AI involves making machines to automate tasks that require intelligent behavior."
    ]
   ],
   "drills": [
    [
     "Begin a conclusion in Luganda: This means that … (three words)",
     [
      "Kino kitegeeza nti"
     ]
    ],
    [
     "Begin a report in Luganda: History shows that … (three words)",
     [
      "Ebyafaayo biraga nti"
     ]
    ],
    [
     "Say in Luganda: We are able to predict what people think.",
     [
      "Tusobola okulagula abantu kye balowooza."
     ]
    ],
    [
     "Say in Luganda: Success stories lessen the fear of change.",
     [
      "Engero ez'obuwanguzi zikendeeza okutya kw'enkyukakyuka."
     ]
    ],
    [
     "Write in Luganda: what they know or what they want. (people, with kye twice)",
     [
      "kye bamanyi oba kye baagala"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What does the study say?",
   "lines": [
    [
     "A",
     "Nsomye ekitabo ku bwongo.",
     "I have read a book about the brain."
    ],
    [
     "B",
     "Kigamba ki?",
     "What does it say?"
    ],
    [
     "A",
     "Kigamba nti tusobola okutegeera abantu kye balowooza.",
     "It says that we can understand what people think."
    ],
    [
     "B",
     "Kino kitegeeza nti omanyi kye ndowooza kati?",
     "Does that mean you know what I am thinking now?"
    ],
    [
     "A",
     "Yee. Olowooza ku mmere!",
     "Yes. You are thinking about food!"
    ],
    [
     "B",
     "Ekyo kituufu. Enjala ennuma.",
     "That’s right! I’m hungry."
    ],
    [
     "A",
     "Awo nno, okunoonyereza kutuufu!",
     "Well then, the research is right!"
    ]
   ],
   "qs": [
    {
     "q": "What is the book about?",
     "a": [
      "the brain",
      "brain"
     ]
    },
    {
     "q": "What is B thinking about?",
     "a": [
      "food"
     ]
    }
   ]
  },
  "text": {
   "title": "Okukkiriza enkyukakyuka (Accepting change)",
   "kind": "Article",
   "paras": [
    [
     "Ebyafaayo biraga nti abalimi abasinga beetabanga mu kulima emmere y'awaka era bwe gukyali mu nsi ezikyakula. Kino kitegeeza nti enkyukakyuka mu bulimi ekwata ku bantu bangi.",
     "History shows that most farmers grew food for their own homes, and this is still the case in developing nations. This means that a change in farming touches many people."
    ],
    [
     "Naye enkyukakyuka etiisa. Abalimi abamu balowooza nti ebyuma ebipya bya bbeeyi, ate abalala tebamanyi kubikozesa.",
     "But change is frightening. Some farmers think that new machines are expensive, and others do not know how to use them."
    ],
    [
     "Engero ez’obuwanguzi zikendeeza okutya kw’enkyukakyuka, ate nga zikola obusobozi bw'okukkiriza enkyukakyuka mu biseera by'omu maaso. N’olwekyo, omulimi alabye munne ng’awangudde ayinza okukkiriza okugezaako.",
     "Success stories lessen the fear of change, while creating the ability to accept change in the future. Therefore a farmer who has seen another farmer succeed may agree to try."
    ]
   ],
   "qs": [
    {
     "q": "Give one reason why some farmers fear change.",
     "a": [
      "machines are expensive",
      "new machines are expensive",
      "they do not know how to use them",
      "they don’t know how to use machines"
     ]
    },
    {
     "q": "What lessens the fear of change?",
     "a": [
      "success stories",
      "stories of success"
     ]
    },
    {
     "q": "Who may agree to try?",
     "a": [
      "a farmer who has seen another succeed",
      "a farmer who saw another farmer succeed"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Bwe yali akola …: a story that moves between times",
  "goal": "Tell a story that moves between what was going on, what happened and what had already happened.",
  "can": [
   "I can set the background with bwe yali / baali + verb",
   "I can move the story with n’a- and mangu ddala",
   "I can choose between the near past yagambye and the far past yagamba"
  ],
  "words": [
   [
    "yalemererwa",
    "he or she failed, lost control of (far past)",
    "v"
   ],
   [
    "mpaka",
    "competition, race (empaka without its first vowel)",
    "n"
   ],
   [
    "mangu ddala",
    "very soon, very quickly",
    "phrase"
   ],
   [
    "kyayitawo",
    "it passed (class 7, far past)",
    "v"
   ],
   [
    "nalinda",
    "I waited (far past)",
    "v"
   ],
   [
    "yavuga",
    "it rang, he or she drove",
    "v"
   ],
   [
    "okutulika",
    "to explode; explosion",
    "v"
   ],
   [
    "bataano",
    "five (people)",
    "n"
   ],
   [
    "waakiri",
    "at least",
    "adv"
   ],
   [
    "yatandika",
    "he or she began (far past)",
    "v"
   ],
   [
    "biseera bye",
    "his or her time",
    "phrase"
   ],
   [
    "eddembe",
    "freedom, peace",
    "n"
   ],
   [
    "olumu",
    "once, sometimes",
    "adv"
   ],
   [
    "akaseera",
    "moment",
    "n"
   ],
   [
    "okunoonya",
    "to look for",
    "v"
   ]
  ],
  "grammar": {
   "title": "Background, event and earlier event in a story",
   "summary": "Bwe yali akola ku ddwaliro … yatandika okunoonyereza (While he was working at the hospital he began to investigate).",
   "body": [
    "For the background, use **bwe yali** (when he or she was) and a present-tense verb: **Bwe yali akola ku ddwaliro** (While he was working at the hospital). The event then comes in the simple past: **yatandika** (he began).",
    "Luganda has more than one past. The far past ends in plain **-a**: **Nalinda ekitundu ky’essaawa.** (I waited half an hour.), **kyayitawo** (it passed). The near past changes the ending: **yalidde** (he ate), **yafunye** (she found). A news report of yesterday’s events uses the near past; a story of long ago uses the far past. Do not switch without a reason.",
    "An event that follows at once takes **n’a-**: **yalemererwa emmotoka n’ava mu mpaka** (he lost control of the car and left the race). **Mangu ddala nga zaakatandika** (very soon after it had started) looks back to a point just before, with **-aaka-** (just).",
    "Something not yet done before another event takes **nga** and **-nna-** (yet) with a negative: **ng’omukazi tannatuuka kuzaala** (before the woman has reached the time to give birth). To step out of the story into the present, change the time and the tense together: **kati** (now) + present."
   ],
   "ex": [
    [
     "Giancarlo Fisichella yalemererwa emmotoka n’ava mu mpaka mangu ddala nga zaakatandika.",
     "Giancarlo Fisichella lost control of his car and left the race very soon after the start."
    ],
    [
     "Nalinda ekitundu ky’essaawa.",
     "I waited half an hour."
    ],
    [
     "Ekitundu ky'essaawa kyayitawo.",
     "Half an hour passed."
    ],
    [
     "Essimu yavuga mu bibuuzo.",
     "The phone rang during the exam."
    ],
    [
     "Tewaali bisago by'amaanyi byayogeddwako, naye waakiri abantu bataano ababaddewo ng’okutulika kubaawo bakoleddwako ku byavudde mu kutya.",
     "No major injuries were reported, but at least five people on scene at the time of the explosion were treated for the effects of shock."
    ],
    [
     "Bwe yali akola ku ddwaliro, Liggins mu biseera bye eby’eddembe yatandika okunoonyereza.",
     "While he was working at the hospital, Liggins began to do research in his spare time."
    ]
   ],
   "drills": [
    [
     "Say in Luganda, far past: I waited half an hour.",
     [
      "Nalinda ekitundu ky'essaawa."
     ]
    ],
    [
     "Say in Luganda, far past: Half an hour passed.",
     [
      "Ekitundu ky'essaawa kyayitawo."
     ]
    ],
    [
     "Say in Luganda: The phone rang during the exam.",
     [
      "Essimu yavuga mu bibuuzo."
     ]
    ],
    [
     "Write the background clause: while he was working at the hospital.",
     [
      "bwe yali akola ku ddwaliro"
     ]
    ],
    [
     "Say in Luganda, near past: She found a job.",
     [
      "Yafunye omulimu."
     ]
    ]
   ],
   "mistake": [
    "Nalinda ekitundu ky’essaawa, olwo Tom ajja.",
    "Nalinda ekitundu ky’essaawa, olwo Tom n’ajja.",
    "After a past event, the next event in the story is linked with n’a-; a bare present ajja breaks the line of the story."
   ]
  },
  "dialogue": {
   "title": "The day of the exam",
   "lines": [
    [
     "A",
     "Olumu essimu yange yavuga mu bibuuzo.",
     "Once my phone rang during an exam."
    ],
    [
     "B",
     "Ki ekyabaawo?",
     "What happened?"
    ],
    [
     "A",
     "Omusomesa bwe yali atambula mu kibiina, n’agiwulira.",
     "While the teacher was walking in the classroom, he heard it."
    ],
    [
     "B",
     "Omusomesa yakola ki?",
     "What did the teacher do?"
    ],
    [
     "A",
     "Yagitwala, n’agamba nti, “Linda wabweru.” Nalinda ekitundu ky’essaawa.",
     "He took it and said, “Wait outside.” I waited half an hour."
    ],
    [
     "B",
     "Ate ebibuuzo?",
     "And the exam?"
    ],
    [
     "A",
     "Nayita! Ate kati nange ndi musomesa.",
     "I passed! And now I too am a teacher."
    ]
   ],
   "qs": [
    {
     "q": "When did the phone ring?",
     "a": [
      "during an exam",
      "in the exam",
      "during the exam"
     ]
    },
    {
     "q": "What is A’s job now?",
     "a": [
      "teacher",
      "a teacher"
     ]
    }
   ]
  }
 }
]);
