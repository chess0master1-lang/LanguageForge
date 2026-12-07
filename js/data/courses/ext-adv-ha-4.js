import { advBlock } from './_adv.js';

// Hausa B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HA_4 = advBlock('ha', 38, [
 {
  "level": "A1",
  "title": "Ina da, ba ni da: family and what you have",
  "goal": "Say who is in your family and what you and other people have or do not have.",
  "can": [
   "Say what people have with ina da, yana da, tana da, muna da",
   "Say what people do not have with ba ni da, ba shi da, ba mu da",
   "Name members of the family: mahaifi, mahaifiya, mata, miji"
  ],
  "words": [
   [
    "mahaifi",
    "father",
    "n"
   ],
   [
    "mahaifiya",
    "mother",
    "n"
   ],
   [
    "mata",
    "wife; woman",
    "n"
   ],
   [
    "miji",
    "husband",
    "n"
   ],
   [
    "ɗa",
    "son",
    "n"
   ],
   [
    "iyali",
    "family",
    "n"
   ],
   [
    "ƙane",
    "younger brother",
    "n"
   ],
   [
    "ƙanwa",
    "younger sister",
    "n"
   ],
   [
    "keke",
    "bicycle",
    "n"
   ],
   [
    "shago",
    "shop",
    "n"
   ],
   [
    "basira",
    "cleverness, insight",
    "n"
   ],
   [
    "hankali",
    "good sense",
    "n"
   ]
  ],
  "grammar": {
   "title": "Having and not having: ina da, ba ni da",
   "summary": "Hausa says “I am with” for “I have”: Aminu yana da mota. (Aminu has a car.)",
   "body": [
    "There is no separate verb for “have”. Put **da** (with) after the continuous pronoun: **ina da** (I have), **kana da** (you have, to a man), **kina da** (you have, to a woman), **yana da** (he has), **tana da** (she has), **muna da** (we have), **kuna da** (you all have), **suna da** (they have). Example: **Muna da yara mata biyu.**",
    "For “not have”, use **ba** and a short pronoun before **da**: **ba ni da, ba ka da, ba ki da, ba shi da, ba ta da, ba mu da, ba ku da, ba su da**. Example: **Ba ni da komai ko kaɗan.** There is no second **ba** at the end of this sentence.",
    "Hausa also “has” many qualities that English puts in an adjective. **Giwa tana da girma sosai.** means word for word “The elephant has much size”. In the same way **yana da kyau** means “it is good” or “it is beautiful”."
   ],
   "ex": [
    [
     "Aminu yana da mota.",
     "Aminu has a car."
    ],
    [
     "Muna da yara mata biyu.",
     "We have two daughters."
    ],
    [
     "Malam yana da kuɗi sosai.",
     "The teacher has a lot of money."
    ],
    [
     "Giwa tana da girma sosai.",
     "The elephant is very big."
    ],
    [
     "Ba ni da komai ko kaɗan.",
     "I don't have anything at all."
    ],
    [
     "Sun ce ba su da kuɗi.",
     "They said they didn't have any money."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Aminu has a car.",
     [
      "Aminu yana da mota."
     ]
    ],
    [
     "Say in Hausa: We have two daughters.",
     [
      "Muna da yara mata biyu."
     ]
    ],
    [
     "Say in Hausa: I don't have anything at all. (use komai, ko kaɗan)",
     [
      "Ba ni da komai ko kaɗan."
     ]
    ],
    [
     "Say in Hausa: They said they didn't have any money.",
     [
      "Sun ce ba su da kuɗi."
     ]
    ],
    [
     "Say in Hausa: The elephant is very big. (say: has much size)",
     [
      "Giwa tana da girma sosai."
     ]
    ]
   ],
   "mistake": [
    "Ba ni da mota ba.",
    "Ba ni da mota.",
    "“Not have” takes only one ba, at the front: ba ni da. There is no second ba at the end."
   ]
  },
  "dialogue": {
   "title": "Kina da yara?",
   "lines": [
    [
     "A",
     "Sannu! Kina da yara?",
     "Hello! Do you have children?"
    ],
    [
     "B",
     "Eh, muna da yara mata biyu.",
     "Yes, we have two daughters."
    ],
    [
     "A",
     "Yaya sunansu?",
     "What are their names?"
    ],
    [
     "B",
     "Sunansu Hawwa da Jamila.",
     "Their names are Hawwa and Jamila."
    ],
    [
     "A",
     "Kina da mota?",
     "Do you have a car?"
    ],
    [
     "B",
     "A'a, ba ni da mota, amma mijina yana da keke.",
     "No, I don't have a car, but my husband has a bicycle."
    ],
    [
     "A",
     "Yaranki suna da hankali!",
     "Your children are sensible!"
    ],
    [
     "B",
     "Na gode.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "How many daughters does she have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "Who has a bicycle?",
     "a": [
      "her husband",
      "the husband"
     ]
    }
   ]
  },
  "text": {
   "title": "Iyalin Binta",
   "kind": "Story",
   "paras": [
    [
     "Sunana Binta. Ina zaune a Kano. Ahalinmu ba mu wuce mutum biyar ba.",
     "My name is Binta. I live in Kano. There are no more than five of us in our family."
    ],
    [
     "Mahaifina malami ne. Yana da littattafai da yawa. Mahaifiyata tana da shago a kasuwa.",
     "My father is a teacher. He has many books. My mother has a shop in the market."
    ],
    [
     "Ƙanina Aminu yana da keke, amma ba shi da mota. Ƙanwata Jamila tana da basira sosai.",
     "My younger brother Aminu has a bicycle, but he does not have a car. My younger sister Jamila is very clever."
    ]
   ],
   "qs": [
    {
     "q": "Where is her mother's shop?",
     "a": [
      "in the market",
      "at the market",
      "the market"
     ]
    },
    {
     "q": "What does Aminu not have?",
     "a": [
      "a car",
      "car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce your family in 5–6 short sentences: who they are, what one of them has and what you do not have.",
   "sub": "Your name, two or more family members, one sentence with yana da / tana da / muna da and one with ba … da.",
   "use": [
    "mata",
    "keke"
   ],
   "model": [
    "Sunana Musa. Ina da mata da yara uku. Matata malama ce. Muna da gida a Kaduna. Ɗana yana da keke. Ba mu da mota.",
    "Uses ina da, muna da and yana da for having, and ba mu da with a single ba for not having."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ina ne tasha? Asking the way",
  "goal": "Ask where a place is, follow simple directions and say how you will get there.",
  "can": [
   "Ask where a place is with Ina ne …?",
   "Follow ka juya hagu, ka wuce, ka tsallaka",
   "Say whether a place is far with nisa and kusa da"
  ],
  "words": [
   [
    "tasha",
    "station, bus or lorry park",
    "n"
   ],
   [
    "hagu",
    "left",
    "n"
   ],
   [
    "nisa",
    "distance, being far",
    "n"
   ],
   [
    "titi",
    "street, main road",
    "n"
   ],
   [
    "gada",
    "bridge",
    "n"
   ],
   [
    "bas",
    "bus",
    "n"
   ],
   [
    "jirgin ƙasa",
    "train",
    "n"
   ],
   [
    "juya",
    "turn",
    "v"
   ],
   [
    "tsallaka",
    "cross",
    "v"
   ],
   [
    "wuce",
    "pass, go past",
    "v"
   ],
   [
    "iso",
    "arrive here",
    "v"
   ],
   [
    "laburare",
    "library",
    "n"
   ],
   [
    "masallaci",
    "mosque",
    "n"
   ],
   [
    "banki",
    "bank",
    "n"
   ]
  ],
  "grammar": {
   "title": "Asking the way: ina ne, juya, wuce and nisa",
   "summary": "Ask for a place with ina ne: Ina ne laburaren? (Where is the library?)",
   "body": [
    "**Ina ne …?** asks where a place is: **Ina ne laburaren?** To ask where you can find something, use **A ina zan iya samun …?**, as in **A ina zan iya samun bas masu yawon gari?**",
    "Directions to one man use **ka** before each verb: **ka juya hagu** (turn left), **ka wuce** (go past), **ka tsallaka** (cross). To a woman say **ki juya**, **ki wuce**. A direction often starts with what you will see first: **Idan ka ga shagon mahauta a gabanka, ka juya hagu.**",
    "For distance use **nisa** with the “not have” pattern: **Bai da nisa daga hotel ɗin.** (It isn't far from the hotel.) **Bai da** is another way to say **ba shi da**. **Kusa da** means near: **Debbie, makarantarku tana kusa da nan?**",
    "Say how you travel with **a** and the vehicle: **Ina zuwa makaranta a motar bas.** On foot is **da ƙafa**."
   ],
   "ex": [
    [
     "Ina ne laburaren?",
     "Where is the library?"
    ],
    [
     "Idan ka ga shagon mahauta a gabanka, ka juya hagu.",
     "When you see a butcher shop ahead of you, turn left."
    ],
    [
     "Bai da nisa daga hotel ɗin.",
     "It isn't far from the hotel."
    ],
    [
     "Debbie, makarantarku tana kusa da nan?",
     "Debbie, is your school near here?"
    ],
    [
     "Ina zuwa makaranta a motar bas.",
     "I go to school by bus."
    ],
    [
     "Zan kira ka in na iso tashar.",
     "I'll call you when I get to the station."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Where is the library?",
     [
      "Ina ne laburaren?"
     ]
    ],
    [
     "Say in Hausa: It isn't far from the hotel. (start with bai da)",
     [
      "Bai da nisa daga hotel ɗin."
     ]
    ],
    [
     "Say in Hausa: I go to school by bus.",
     [
      "Ina zuwa makaranta a motar bas.",
      "Ina zuwa makaranta a bas."
     ]
    ],
    [
     "Say in Hausa to a man: I'll call you when I get to the station.",
     [
      "Zan kira ka in na iso tashar.",
      "Zan kira ka idan na iso tashar."
     ]
    ],
    [
     "Say in Hausa to a man: turn left",
     [
      "ka juya hagu",
      "juya hagu"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zuwa tashar jirgin ƙasa",
   "lines": [
    [
     "A",
     "Sannu, malam. Ina ne tashar jirgin ƙasa?",
     "Hello, sir. Where is the train station?"
    ],
    [
     "B",
     "Ka bi wannan titin, ka wuce masallaci, sannan ka juya hagu.",
     "Follow this street, go past the mosque, then turn left."
    ],
    [
     "A",
     "Akwai nisa?",
     "Is it far?"
    ],
    [
     "B",
     "A'a, babu nisa. Minti goma ne kawai.",
     "No, it's not far. Only ten minutes."
    ],
    [
     "A",
     "Akwai bas zuwa can?",
     "Is there a bus going there?"
    ],
    [
     "B",
     "Eh, amma gara ka tafi da ƙafa.",
     "Yes, but you had better go on foot."
    ],
    [
     "A",
     "To, na gode.",
     "OK, thank you."
    ],
    [
     "B",
     "Sauka lafiya!",
     "Have a safe journey!"
    ]
   ],
   "qs": [
    {
     "q": "What should he go past before turning left?",
     "a": [
      "the mosque",
      "a mosque",
      "mosque"
     ]
    },
    {
     "q": "How long does it take?",
     "a": [
      "ten minutes",
      "10 minutes"
     ]
    }
   ]
  },
  "text": {
   "title": "Zuwa gidan Hadi",
   "kind": "Letter",
   "paras": [
    [
     "Barka, Musa! Gidana ba shi da nisa daga tashar bas. Za ka iya zuwa da ƙafa.",
     "Hello, Musa! My house is not far from the bus station. You can come on foot."
    ],
    [
     "Ka fita daga tashar, ka juya hagu, ka bi babban titi. Za ka ga wani babban masallaci a gabanka.",
     "Leave the station, turn left and follow the main street. You will see a big mosque in front of you."
    ],
    [
     "Ka wuce masallacin, ka tsallaka gada, sannan ka juya dama. Gidana yana kusa da banki. Ka kira ni in ka iso!",
     "Go past the mosque, cross a bridge, then turn right. My house is near a bank. Call me when you arrive!"
    ]
   ],
   "qs": [
    {
     "q": "Which way does Musa turn when he leaves the station?",
     "a": [
      "left"
     ]
    },
    {
     "q": "What is Hadi's house near?",
     "a": [
      "a bank",
      "the bank",
      "bank"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Za ka zo? Invitations and arrangements",
  "goal": "Invite someone, accept or refuse an invitation and agree on a day and time.",
  "can": [
   "Invite with Za ka zo? or Me ya sa ba za ku zo … ba?",
   "Thank someone with Na gode da gayyata",
   "Agree on a day: ranar Asabar, ranar Alhamis"
  ],
  "words": [
   [
    "gayyata",
    "invitation",
    "n"
   ],
   [
    "gayyace",
    "invite (with a pronoun after it)",
    "v"
   ],
   [
    "biki",
    "celebration, ceremony",
    "n"
   ],
   [
    "haɗu",
    "meet",
    "v"
   ],
   [
    "tare",
    "together",
    "adv"
   ],
   [
    "abincin dare",
    "dinner",
    "n"
   ],
   [
    "Alhamis",
    "Thursday",
    "n"
   ],
   [
    "Asabar",
    "Saturday",
    "n"
   ],
   [
    "Lahadi",
    "Sunday",
    "n"
   ],
   [
    "aure",
    "marriage",
    "n"
   ],
   [
    "mai zuwa",
    "next, coming",
    "phrase"
   ],
   [
    "baƙi",
    "guests",
    "n"
   ],
   [
    "murna",
    "joy, gladness",
    "n"
   ],
   [
    "hawan daushe",
    "horse parade held at Sallah in Kano",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Inviting and arranging: za ka zo, na gode da gayyata, mu haɗu",
   "summary": "Suggest going together with me ya sa ba … ba: Me ya sa ba za ku zo mu tafi tare ba? (Why not come with us?)",
   "body": [
    "The simplest invitation is a future question: **Za ka zo?** to a man, **Za ki zo?** to a woman, **Za ku zo?** to several people. A warmer one asks why not, with **ba … ba** around the verb: **Me ya sa ba za ku zo mu tafi tare ba?**",
    "Thank the person first: **Na gode da gayyata.** Then say yes with **zan zo** or no with **ba zan iya ba**. “I wasn't invited” uses the impersonal **a**: **Ba a gayyace ni ba.**",
    "Fix the day with **ranar** and the name of the day: **ranar Alhamis**, as in **Ki gaya wa Habiba zan zo ranar Alhamis.** Add **mai zuwa** for “next”: **Zan yi aure ranar Asabar mai zuwa.**",
    "To arrange a meeting use **haɗu da** (meet with): **Zan haɗu da ita wani lokaci.** “Let's meet” is **mu haɗu**."
   ],
   "ex": [
    [
     "Na gode da gayyata.",
     "Thank you for the invitation."
    ],
    [
     "Me ya sa ba za ku zo mu tafi tare ba?",
     "Why not come with us?"
    ],
    [
     "Zan yi aure ranar Asabar mai zuwa.",
     "I'm getting married next Saturday."
    ],
    [
     "Ki gaya wa Habiba zan zo ranar Alhamis.",
     "Tell Habiba I will come on Thursday. (to a woman)"
    ],
    [
     "Zan haɗu da ita wani lokaci.",
     "I'll meet her some other time."
    ],
    [
     "Ba a gayyace ni ba.",
     "I wasn't invited."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Thank you for the invitation.",
     [
      "Na gode da gayyata."
     ]
    ],
    [
     "Say in Hausa: I'm getting married next Saturday.",
     [
      "Zan yi aure ranar Asabar mai zuwa."
     ]
    ],
    [
     "Say in Hausa to several people: Why not come with us? (literally: why will you not come so that we go together?)",
     [
      "Me ya sa ba za ku zo mu tafi tare ba?"
     ]
    ],
    [
     "Say in Hausa: I'll meet her some other time.",
     [
      "Zan haɗu da ita wani lokaci."
     ]
    ],
    [
     "Say in Hausa: I wasn't invited.",
     [
      "Ba a gayyace ni ba."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Biki ranar Asabar",
   "lines": [
    [
     "A",
     "Sannu, Habiba! Ranar Asabar za mu yi biki a gida. Za ki zo?",
     "Hello, Habiba! On Saturday we're having a celebration at home. Will you come?"
    ],
    [
     "B",
     "Na gode da gayyata! Da ƙarfe nawa?",
     "Thank you for the invitation! At what time?"
    ],
    [
     "A",
     "Da ƙarfe bakwai. Za mu ci abincin dare tare.",
     "At seven. We'll have dinner together."
    ],
    [
     "B",
     "Yi haƙuri, ranar Asabar ba zan iya ba. Zan tafi Kaduna.",
     "Sorry, I can't on Saturday. I'm going to Kaduna."
    ],
    [
     "A",
     "To, me ya sa ba za ki zo ranar Lahadi ba?",
     "Well, why don't you come on Sunday?"
    ],
    [
     "B",
     "To, zan zo ranar Lahadi da yamma.",
     "OK, I'll come on Sunday afternoon."
    ],
    [
     "A",
     "Mu haɗu a gidana da ƙarfe biyar.",
     "Let's meet at my house at five."
    ],
    [
     "B",
     "To, sai ranar Lahadi!",
     "OK, see you on Sunday!"
    ]
   ],
   "qs": [
    {
     "q": "Why can't Habiba come on Saturday?",
     "a": [
      "she is going to Kaduna",
      "going to Kaduna",
      "Kaduna"
     ]
    },
    {
     "q": "When will they meet?",
     "a": [
      "Sunday at five",
      "on Sunday at five",
      "Sunday at 5"
     ]
    }
   ]
  },
  "text": {
   "title": "Zan yi aure!",
   "kind": "Letter",
   "paras": [
    [
     "Zuwa ga Musa. Zan yi aure ranar Asabar mai zuwa. Ina so ka zo bikin tare da iyalinka.",
     "To Musa. I'm getting married next Saturday. I want you to come to the wedding with your family."
    ],
    [
     "Bikin zai fara da ƙarfe goma na safe a gidanmu a Kano. Bayan haka za mu ci abinci tare da baƙi.",
     "The celebration will start at ten in the morning at our house in Kano. After that we will eat with the guests."
    ],
    [
     "Ranar Lahadi za mu je kallon hawan daushe. Don Allah ka gaya mini ko za ka zo. Abokinka, Hadi.",
     "On Sunday we will go to watch the horse parade. Please tell me whether you will come. Your friend, Hadi."
    ]
   ],
   "qs": [
    {
     "q": "What time does the celebration start?",
     "a": [
      "ten in the morning",
      "10 in the morning",
      "at ten",
      "10 am"
     ]
    },
    {
     "q": "What will they watch on Sunday?",
     "a": [
      "the horse parade",
      "a horse parade",
      "the Durbar",
      "hawan daushe"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Answer Hadi's invitation in 6–8 sentences: thank him, say who will come and who cannot, give a reason and ask one question.",
   "sub": "A greeting, na gode da gayyata, a yes or no for each day with a reason (saboda), and a question about the arrangements.",
   "use": [
    "gayyata",
    "murna",
    "haɗu"
   ],
   "model": [
    "Zuwa ga Hadi. Na gode da gayyata. Na yi murna sosai da na ji za ka yi aure. Zan zo ranar Asabar da safe tare da matata. Yaranmu ba za su zo ba, saboda ba su da lafiya. Ranar Lahadi ba zan iya zuwa kallon hawan daushe ba, saboda zan koma gida. Da ƙarfe nawa za mu haɗu? Sai ranar Asabar! Abokinka, Musa.",
    "Thanks first, then answers for each day with saboda reasons, and closes with a question about the meeting time."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal requests: Ka kira ni mana or Da fatan za a …",
  "goal": "Choose between the friendly request with mana and the formal, impersonal request with da fatan za a, and switch between them in one task.",
  "can": [
   "Coax a friend informally with ka / ki + verb + mana",
   "Make a formal request to the public or to a company with Da fatan za a …",
   "Switch register when you turn from a friend to a manager"
  ],
  "words": [
   [
    "mana",
    "do, please (friendly, coaxing)",
    "particle"
   ],
   [
    "da fatan",
    "please (formal); hopefully",
    "phrase"
   ],
   [
    "koma",
    "go back, return",
    "v"
   ],
   [
    "bayani",
    "explanation",
    "n"
   ],
   [
    "safa",
    "sock",
    "n"
   ],
   [
    "kwanuka",
    "bowls, dishes",
    "n"
   ],
   [
    "durowa",
    "drawer",
    "n"
   ],
   [
    "rasit",
    "receipt",
    "n"
   ],
   [
    "manajan",
    "the manager",
    "n"
   ],
   [
    "ƙorafi",
    "complaint",
    "n"
   ],
   [
    "mayar",
    "return, give back",
    "v"
   ],
   [
    "gaggawa",
    "haste, urgency",
    "n"
   ],
   [
    "agogo",
    "watch, clock",
    "n"
   ],
   [
    "jira",
    "wait for",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal mana and formal da fatan za a",
   "summary": "To a friend: Ka kira ni mana. (Please call me.) On a notice or in a letter: Da fatan za a koma baya. (Please step back.)",
   "body": [
    "With people you know well, speak to the person directly with **ka** (a man) or **ki** (a woman) and put **mana** at the end: **Ka kira ni mana.** The word **mana** coaxes; it sounds friendly and a little insistent: **Ka cire safarka mana.**",
    "Official and written requests do not say “you” at all. They use **Da fatan za a** (literally “with the hope that one will”) and a verb: **Da fatan za a koma baya.** The impersonal **a** means nobody is ordered personally: **Da fatan za a yi bayanin a taƙaice.**",
    "Keep the two apart. In a letter to a company, choose **da fatan za a**; with a close friend, choose **mana**. With people you do not know well you can put a considerate condition first: **Idan ba ku da aiki, da fatan za a taimake ni?**",
    "In one errand you may need both: **mana** to the friend who came with you, then **da fatan za a** or **don Allah za a iya** to the manager."
   ],
   "ex": [
    [
     "Ka kira ni mana.",
     "Please call me. (to a male friend)"
    ],
    [
     "Ka cire safarka mana.",
     "Take off your socks, please. (to a male friend)"
    ],
    [
     "Ka sanya waɗannan kwanukan cikin durowa, mana.",
     "Put these dishes inside the drawer, please."
    ],
    [
     "Da fatan za a koma baya.",
     "Please step back. (formal)"
    ],
    [
     "Da fatan za a yi bayanin a taƙaice.",
     "Please be as brief as possible. (formal)"
    ],
    [
     "Idan ba ku da aiki, da fatan za a taimake ni?",
     "If you're not busy, could you please help me?"
    ]
   ],
   "drills": [
    [
     "To a male friend, coaxing: Please call me.",
     [
      "Ka kira ni mana."
     ]
    ],
    [
     "On a formal notice: Please step back.",
     [
      "Da fatan za a koma baya."
     ]
    ],
    [
     "In a formal letter: Please be as brief as possible. (literally: let the explanation be done in brief)",
     [
      "Da fatan za a yi bayanin a taƙaice.",
      "Da fatan za a yi bayani a taƙaice."
     ]
    ],
    [
     "To a male friend, coaxing: Take off your socks, please.",
     [
      "Ka cire safarka mana."
     ]
    ],
    [
     "To people you do not know well: If you're not busy, could you please help me? (use da fatan)",
     [
      "Idan ba ku da aiki, da fatan za a taimake ni?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Agogo ya lalace",
   "lines": [
    [
     "A",
     "Bala, ka duba agogona mana. Ya lalace!",
     "Bala, do look at my watch. It's broken!"
    ],
    [
     "B",
     "Ka kai ƙorafi mana! Kana da rasit?",
     "Go and complain, then! Do you have a receipt?"
    ],
    [
     "A",
     "Eh. Barka da yamma, yallaɓai. Zan iya magana da manajan?",
     "Yes. Good evening, sir. May I speak to the manager?"
    ],
    [
     "C",
     "Ni ne manajan, yallaɓai. Da fatan za a nuna mini rasit ɗin.",
     "I am the manager, sir. Please show me the receipt."
    ],
    [
     "A",
     "Ga shi. Don Allah za a iya mayar mini da kuɗina?",
     "Here it is. Could you please give me my money back?"
    ],
    [
     "C",
     "Ku yi haƙuri, yallaɓai. Za mu gyara agogon cikin gaggawa.",
     "I'm sorry, sir. We will repair the watch urgently."
    ],
    [
     "A",
     "To, na gode. Bala, ka jira ni mana!",
     "All right, thank you. Bala, wait for me, will you!"
    ]
   ],
   "qs": [
    {
     "q": "What does the manager ask to see?",
     "a": [
      "the receipt",
      "a receipt",
      "receipt"
     ]
    },
    {
     "q": "What will the shop do?",
     "a": [
      "repair the watch",
      "fix the watch",
      "repair it"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A close male friend is leaving your house. You want him to phone you. Coax him the way friends talk.",
    "criteria": [
     "Speaks to him directly with ka",
     "Ends with the friendly particle mana",
     "Does not use da fatan za a"
    ],
    "model": [
     "Ka kira ni mana.",
     "Please call me."
    ],
    "evidence": [
     "Ka cire safarka mana.",
     "Take off your socks, please."
    ]
   },
   {
    "prompt": "You are in charge of a public event and must write a sign that asks the crowd to step back.",
    "criteria": [
     "Opens with Da fatan za a",
     "Uses no ka, ki or ku",
     "Leaves out mana"
    ],
    "model": [
     "Da fatan za a koma baya.",
     "Please step back."
    ],
    "evidence": [
     "Da fatan za a yi bayanin a taƙaice.",
     "Please be as brief as possible."
    ]
   },
   {
    "prompt": "You are preparing the written agenda of a meeting with officials you have never met. Ask that explanations be kept brief.",
    "criteria": [
     "Uses the formal Da fatan za a",
     "Keeps the request impersonal, with a and not ku",
     "Leaves out mana"
    ],
    "model": [
     "Da fatan za a yi bayanin a taƙaice.",
     "Please be as brief as possible."
    ],
    "evidence": [
     "Da fatan za a koma baya.",
     "Please step back."
    ]
   }
  ],
  "writing": {
   "prompt": "Something you bought has broken. Write a formal message of 50–80 words to the shop manager: say what happened, quote what a friend told you, and make two formal requests.",
   "sub": "A formal opening, the facts in order, one quoted informal sentence with mana, and two requests with da fatan za a.",
   "use": [
    "rasit",
    "gaggawa",
    "manajan"
   ],
   "model": [
    "Zuwa ga manajan shagon. Barka da aiki. Ranar Litinin na sayi agogo a shagonku, amma ya lalace bayan kwana biyu. Ina da rasit ɗin. Abokina ya ce mini: “Ka kai ƙorafi mana!” Saboda haka nake rubuta wannan wasiƙar. Da fatan za a gyara agogon cikin gaggawa ko a mayar mini da kuɗina. Da fatan za a kira ni ta waya bayan ƙarfe biyar na yamma. Na gode. Musa Bello.",
    "Keeps mana inside the friend's quoted words and uses the impersonal da fatan za a for both requests to the manager."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dole ne ya gaji: deduction and speculation",
  "goal": "Say how sure you are about something you did not see, from a strong deduction to a mere possibility.",
  "can": [
   "Draw a strong conclusion with dole ne and babu shakka",
   "Speculate with mai yiwuwa, akwai yiwuwar and ba mamaki",
   "Say something could be the case with zai iya zama"
  ],
  "words": [
   [
    "yiwuwa",
    "possibility",
    "n"
   ],
   [
    "mai yiwuwa",
    "possibly, probably",
    "phrase"
   ],
   [
    "babu shakka",
    "no doubt, undoubtedly",
    "phrase"
   ],
   [
    "tabbas",
    "certainly",
    "adv"
   ],
   [
    "ba mamaki",
    "maybe (literally: no surprise)",
    "phrase"
   ],
   [
    "jarabawa",
    "examination",
    "n"
   ],
   [
    "lashe",
    "win; pass (an exam)",
    "v"
   ],
   [
    "zato",
    "supposition, thinking",
    "n"
   ],
   [
    "yunwa",
    "hunger",
    "n"
   ],
   [
    "dare da rana",
    "day and night",
    "phrase"
   ],
   [
    "makara",
    "be late",
    "v"
   ],
   [
    "cunkoso",
    "congestion, crowding",
    "n"
   ],
   [
    "amsa",
    "answer",
    "v"
   ],
   [
    "barci",
    "sleep",
    "n"
   ],
   [
    "kuskure",
    "mistake",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction: dole ne, babu shakka, mai yiwuwa, zai iya zama",
   "summary": "Give the evidence, then the conclusion: Yana ta aiki dare da rana, dole ne ya gaji sosai. (He's been working day and night; he must be very tired.)",
   "body": [
    "**Dole ne** is not only obligation. After a piece of evidence it draws a conclusion: **Yana ta aiki dare da rana, dole ne ya gaji sosai.** For full certainty, use **tabbas** (certainly) or **babu shakka** (there is no doubt): **Babu shakka game da hakan.**",
    "**Mai yiwuwa** opens a whole sentence and marks it as probable: **Mai yiwuwa John zai lashe jarabawarsa.** **Akwai yiwuwar** is followed by a noun or a verbal noun: **Da alama akwai yiwuwar ruwan sama gobe.** This sentence has two hedges, **da alama** and **akwai yiwuwar**.",
    "**Zai iya zama** (it could be) puts forward one explanation among others: **Zai iya zama kuskure ne.** With **yana iya** you can also look back at the past when a time word shows it: **Yana iya yin rashin lafiya a lokacin.** (He might have been ill then.)",
    "To present a guess as your own, start with **na yi zaton** (I supposed): **Na yi zaton wataƙila kana jin yunwa.** **Ba mamaki** literally means “no surprise” and is used like “maybe”: **Ba mamaki za mu iya taimaka mata.**"
   ],
   "ex": [
    [
     "Yana ta aiki dare da rana, dole ne ya gaji sosai.",
     "He's been working all day and night; he must be dog tired."
    ],
    [
     "Babu shakka game da hakan.",
     "There's no doubt about that."
    ],
    [
     "Da alama akwai yiwuwar ruwan sama gobe.",
     "It's very likely to rain tomorrow."
    ],
    [
     "Zai iya zama kuskure ne.",
     "It could be a mistake."
    ],
    [
     "Na yi zaton wataƙila kana jin yunwa.",
     "I thought you might be hungry."
    ],
    [
     "Ba mamaki za mu iya taimaka mata.",
     "Maybe we can help her."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: There's no doubt about that.",
     [
      "Babu shakka game da hakan."
     ]
    ],
    [
     "Say in Hausa: It could be a mistake.",
     [
      "Zai iya zama kuskure ne.",
      "Zai iya zama kuskure."
     ]
    ],
    [
     "Say in Hausa: Maybe we can help her. (start with ba mamaki)",
     [
      "Ba mamaki za mu iya taimaka mata."
     ]
    ],
    [
     "Say in Hausa to a man: I thought you might be hungry. (na yi zaton wataƙila …)",
     [
      "Na yi zaton wataƙila kana jin yunwa."
     ]
    ],
    [
     "Complete the deduction: Yana ta aiki dare da rana, … (he must be very tired)",
     [
      "dole ne ya gaji sosai",
      "Yana ta aiki dare da rana, dole ne ya gaji sosai."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ina Binta?",
   "lines": [
    [
     "A",
     "Ina Binta? Taron ya fara, amma ba ta zo ba.",
     "Where is Binta? The meeting has started, but she hasn't come."
    ],
    [
     "B",
     "Mai yiwuwa ta makara. Akwai cunkoso a kan titi yau.",
     "She is probably late. There is heavy traffic on the road today."
    ],
    [
     "A",
     "Na kira ta, amma ba ta amsa ba. Babu shakka wani abu ya faru.",
     "I called her, but she didn't answer. No doubt something has happened."
    ],
    [
     "B",
     "Ba mamaki ba ta san da taron ba.",
     "Maybe she doesn't know about the meeting."
    ],
    [
     "A",
     "A'a, jiya ta gaya mini za ta zo.",
     "No, yesterday she told me she would come."
    ],
    [
     "B",
     "Jiya ta yi ta aiki dare da rana, dole ne ta gaji sosai.",
     "Yesterday she kept working day and night; she must be very tired."
    ],
    [
     "A",
     "To, tabbas tana barci a gida!",
     "Well then, she is certainly asleep at home!"
    ]
   ],
   "qs": [
    {
     "q": "What is B's first guess?",
     "a": [
      "she is late",
      "she is probably late",
      "she is late because of traffic"
     ]
    },
    {
     "q": "What do they conclude at the end?",
     "a": [
      "she is asleep at home",
      "she is sleeping at home",
      "she is sleeping"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Rashin …: naming what is missing",
  "goal": "Turn “there is no …” into an abstract noun phrase with rashin and use it as the subject or the cause in a sentence.",
  "can": [
   "Build phrases such as rashin bacci, rashin lafiya, rashin adalci",
   "Use a rashin phrase as a subject: Rashin wutar lantarki ya lalata kwamfutar",
   "Give a cause with sakamakon rashin …"
  ],
  "words": [
   [
    "rashin",
    "lack of, absence of",
    "n"
   ],
   [
    "rashin lafiya",
    "illness",
    "n"
   ],
   [
    "rashin kunya",
    "shamelessness, disgrace",
    "n"
   ],
   [
    "rashin adalci",
    "injustice",
    "n"
   ],
   [
    "rashin aikin yi",
    "unemployment",
    "n"
   ],
   [
    "wutar lantarki",
    "electricity",
    "n"
   ],
   [
    "kwanciyar hankali",
    "peace of mind, stability",
    "phrase"
   ],
   [
    "talauci",
    "poverty",
    "n"
   ],
   [
    "kunya",
    "shyness, shame",
    "n"
   ],
   [
    "adalci",
    "justice",
    "n"
   ],
   [
    "kwamfuta",
    "computer",
    "n"
   ],
   [
    "lalata",
    "spoil, damage",
    "v"
   ],
   [
    "bacci",
    "sleep (variant of barci)",
    "n"
   ],
   [
    "haɗin kai",
    "unity, cooperation",
    "n"
   ],
   [
    "haɗari",
    "danger; accident",
    "n"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns with rashin",
   "summary": "Rashin + noun names a lack: Rashin wutar lantarki ya lalata kwamfutar. (The power cuts damaged the computer.)",
   "body": [
    "**Rashin** goes directly before a noun and means “lack of”: **rashin bacci** (lack of sleep), **rashin adalci** (injustice), **rashin kunya** (shamelessness). Many such pairs are everyday words: **rashin lafiya**, literally “lack of health”, is simply “illness”: **Yana ta rashin lafiya tun kwanakin baya.**",
    "The whole phrase is a noun, so it can be a subject with its own verb: **Rashin wutar lantarki ya lalata kwamfutar.** A clause with **babu** or **ba … da** cannot do this.",
    "It is very common after words for cause: **A mafi yawan lokuta, haɗarin mota yana faruwa ne sakamakon rashin bacci.** It can also follow **jin** (feeling): **Tana da kunya sosai kuma tana jin rashin kwanciyar hankali a wuraren biki.**",
    "Deny a link between two nouns with **ba … ba**: **Talauci abu ne mai zafi, amma ba rashin kunya ba.**"
   ],
   "ex": [
    [
     "Rashin wutar lantarki ya lalata kwamfutar.",
     "The power cuts damaged the computer."
    ],
    [
     "A mafi yawan lokuta, haɗarin mota yana faruwa ne sakamakon rashin bacci.",
     "In most cases, car accidents result from lack of sleep."
    ],
    [
     "Yana ta rashin lafiya tun kwanakin baya.",
     "He has been ill for the past few days."
    ],
    [
     "Tana da kunya sosai kuma tana jin rashin kwanciyar hankali a wuraren biki.",
     "She is very shy and feels ill at ease at parties."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: The power cuts damaged the computer. (lack of electricity …)",
     [
      "Rashin wutar lantarki ya lalata kwamfutar."
     ]
    ],
    [
     "Say in Hausa: He has been ill for the past few days. (yana ta …)",
     [
      "Yana ta rashin lafiya tun kwanakin baya."
     ]
    ],
    [
     "Give the Hausa noun phrase: injustice",
     [
      "rashin adalci"
     ]
    ],
    [
     "Give the Hausa noun phrase: lack of sleep",
     [
      "rashin bacci",
      "rashin barci"
     ]
    ],
    [
     "Give the Hausa noun phrase: lack of food",
     [
      "rashin abinci"
     ]
    ]
   ],
   "mistake": [
    "Babu wutar lantarki ya lalata kwamfutar.",
    "Rashin wutar lantarki ya lalata kwamfutar.",
    "Babu makes a whole sentence (there is no …); only rashin makes a noun that can be the subject of another verb."
   ]
  },
  "dialogue": {
   "title": "Matsalar garinmu",
   "lines": [
    [
     "A",
     "Mece ce babbar matsalar garinku?",
     "What is the biggest problem in your town?"
    ],
    [
     "B",
     "Rashin wutar lantarki. Ya lalata kwamfutar ofis.",
     "The lack of electricity. It damaged the office computer."
    ],
    [
     "A",
     "A garinmu kuma, matsalar matasa ita ce rashin aikin yi.",
     "And in our town, young people's problem is unemployment."
    ],
    [
     "B",
     "Haka ne. Rashin aikin yi yana kawo talauci.",
     "That's right. Unemployment brings poverty."
    ],
    [
     "A",
     "Kuma talauci yana kawo rashin kwanciyar hankali.",
     "And poverty brings instability."
    ],
    [
     "B",
     "Amma talauci ba rashin kunya ba ne.",
     "But poverty is no disgrace."
    ],
    [
     "A",
     "Gaskiya ne. Abin da muke buƙata shi ne haɗin kai.",
     "True. What we need is cooperation."
    ]
   ],
   "qs": [
    {
     "q": "What damaged the office computer?",
     "a": [
      "lack of electricity",
      "power cuts",
      "the lack of electricity"
     ]
    },
    {
     "q": "What do they need, in A's opinion?",
     "a": [
      "cooperation",
      "unity"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ya haifar da …: cause and effect",
  "goal": "Explain causes and consequences across sentences with haifar da, sakamakon, dalili and shi ya sa.",
  "can": [
   "Name an effect with haifar da",
   "Name a cause with sakamakon and dalili",
   "Link two sentences with shi ya sa (that is why)"
  ],
  "words": [
   [
    "haifar",
    "cause, give rise (to)",
    "v"
   ],
   [
    "sakamako",
    "result",
    "n"
   ],
   [
    "sakamakon",
    "as a result of",
    "prep"
   ],
   [
    "dalili",
    "reason, cause",
    "n"
   ],
   [
    "shi ya sa",
    "that is why",
    "phrase"
   ],
   [
    "ambaliya",
    "flood",
    "n"
   ],
   [
    "toshe",
    "be blocked; block",
    "v"
   ],
   [
    "duwatsu",
    "stones, rocks",
    "n"
   ],
   [
    "cuta",
    "disease",
    "n"
   ],
   [
    "sharhi",
    "comment, commentary",
    "n"
   ],
   [
    "zanga-zanga",
    "protest, demonstration",
    "n"
   ],
   [
    "jarida",
    "newspaper",
    "n"
   ],
   [
    "daban-daban",
    "various, different",
    "adj"
   ],
   [
    "gona",
    "farm, field",
    "n"
   ],
   [
    "datti",
    "dirt",
    "n"
   ],
   [
    "itatuwa",
    "trees",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: haifar da, sakamakon and shi ya sa",
   "summary": "Effect after haifar da, cause after sakamakon: Dalili ɗaya kan iya haifar da abubuwa daban-daban. (The same cause often gives rise to different effects.)",
   "body": [
    "**Haifar da** points forward, from the cause to its effect: **Sharhin ya haifar da zanga-zanga ga gidan jaridar.** The subject is the cause and the noun after **da** is the effect. To speak of a possible effect, use **iya**: **Kuna ganin zai iya haifar da cuta?**",
    "**Sakamakon** points backward, from the effect to its cause: **Hanyar ta toshe daga can gaba sakamakon duwatsun da suka faɗo.** It is followed here by a noun with a relative clause (**duwatsun da suka faɗo**, the rocks that fell).",
    "**Dalili** is “reason”. Ask for it with **Menene dalilin hakan?** In the general statement **Dalili ɗaya kan iya haifar da abubuwa daban-daban.** the word **kan** shows that this usually happens.",
    "To start a new sentence with the consequence, use **shi ya sa** (that is why). In the reading text below it joins the damage to the farms with the price of food."
   ],
   "ex": [
    [
     "Dalili ɗaya kan iya haifar da abubuwa daban-daban.",
     "The same cause often gives rise to different effects."
    ],
    [
     "Hanyar ta toshe daga can gaba sakamakon duwatsun da suka faɗo.",
     "The road up ahead is blocked by fallen rocks."
    ],
    [
     "Sharhin ya haifar da zanga-zanga ga gidan jaridar.",
     "The article led to a protest against the newspaper."
    ],
    [
     "Kuna ganin zai iya haifar da cuta?",
     "Do you think it might cause sickness?"
    ],
    [
     "Menene dalilin hakan?",
     "What was the reason for that?"
    ]
   ],
   "drills": [
    [
     "Say in Hausa: What was the reason for that?",
     [
      "Menene dalilin hakan?",
      "Mene ne dalilin hakan?"
     ]
    ],
    [
     "Say in Hausa to several people: Do you think it might cause sickness?",
     [
      "Kuna ganin zai iya haifar da cuta?"
     ]
    ],
    [
     "Say in Hausa: The same cause often gives rise to different effects.",
     [
      "Dalili ɗaya kan iya haifar da abubuwa daban-daban."
     ]
    ],
    [
     "Complete: Hanyar ta toshe daga can gaba … (as a result of the rocks that fell)",
     [
      "sakamakon duwatsun da suka faɗo",
      "Hanyar ta toshe daga can gaba sakamakon duwatsun da suka faɗo."
     ]
    ],
    [
     "Give the Hausa connector that starts a sentence: that is why …",
     [
      "shi ya sa"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hanyar ta toshe",
   "lines": [
    [
     "A",
     "Me ya sa motoci suka tsaya?",
     "Why have the cars stopped?"
    ],
    [
     "B",
     "Hanyar ta toshe sakamakon duwatsun da suka faɗo.",
     "The road is blocked by rocks that fell."
    ],
    [
     "A",
     "Mene ne dalilin hakan?",
     "What was the reason for that?"
    ],
    [
     "B",
     "Ruwan sama na jiya. Ya haifar da ambaliya a can gaba.",
     "Yesterday's rain. It caused a flood up ahead."
    ],
    [
     "A",
     "Kana ganin zai iya haifar da cuta?",
     "Do you think it might cause disease?"
    ],
    [
     "B",
     "Eh, ruwan yana da datti. Shi ya sa aka ce kada a sha shi.",
     "Yes, the water is dirty. That is why people were told not to drink it."
    ],
    [
     "A",
     "To, bari mu koma gida.",
     "Well, let's go back home."
    ]
   ],
   "qs": [
    {
     "q": "What blocked the road?",
     "a": [
      "rocks",
      "fallen rocks",
      "rocks that fell",
      "stones"
     ]
    },
    {
     "q": "Why were people told not to drink the water?",
     "a": [
      "it is dirty",
      "the water is dirty",
      "it could cause disease"
     ]
    }
   ]
  },
  "text": {
   "title": "Ambaliya da sakamakonta",
   "kind": "Article",
   "paras": [
    [
     "A bara an yi ruwan sama mai ƙarfi a yankinmu. Ruwan ya haifar da ambaliya, kuma hanyoyi da yawa sun toshe sakamakon duwatsun da suka faɗo.",
     "Last year there was heavy rain in our area. The rain caused a flood, and many roads were blocked by fallen rocks."
    ],
    [
     "Ambaliyar ta lalata gonakin manoma da yawa. Shi ya sa abinci ya yi tsada a kasuwa, kuma mutane da yawa suka sha wahala.",
     "The flood damaged the farms of many farmers. That is why food became expensive in the market, and many people suffered."
    ],
    [
     "Bayan ambaliyar, ruwa mai datti ya haifar da cuta a wasu garuruwa. Manoma sun ce sare itatuwa yana daga cikin dalilan ambaliyar. Saboda haka sun yanke shawarar shuka sababbin itatuwa.",
     "After the flood, dirty water caused disease in some towns. Farmers say that cutting down trees is among the causes of the flood. So they decided to plant new trees."
    ]
   ],
   "qs": [
    {
     "q": "Why did food become expensive?",
     "a": [
      "the flood damaged many farms",
      "the flood damaged the farms",
      "farms were damaged"
     ]
    },
    {
     "q": "What did the farmers decide to do?",
     "a": [
      "plant new trees",
      "plant trees"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ya umarce mu da mu …: reporting questions, orders and advice",
  "goal": "Report what someone asked, requested, ordered or advised without quoting the exact words.",
  "can": [
   "Report questions with ya tambaya ko and ya tambaye ni inda / dalilin da ya sa",
   "Report orders with umarci … da + subjunctive",
   "Report a ban with ya ce kada and ta gaya mana kar"
  ],
  "words": [
   [
    "tambaya",
    "ask; question",
    "v"
   ],
   [
    "tambayi",
    "ask (someone)",
    "v"
   ],
   [
    "umarci",
    "order, instruct",
    "v"
   ],
   [
    "umarce",
    "order (with a pronoun after it)",
    "v"
   ],
   [
    "nemi",
    "seek, ask for",
    "v"
   ],
   [
    "gargaɗi",
    "warning",
    "n"
   ],
   [
    "surutu",
    "noise, chatter",
    "n"
   ],
   [
    "kaftin",
    "captain",
    "n"
   ],
   [
    "inda",
    "where, the place where",
    "conj"
   ],
   [
    "dalilin da ya sa",
    "the reason why",
    "phrase"
   ],
   [
    "waje guda",
    "one place, together",
    "phrase"
   ],
   [
    "taimako",
    "help",
    "n"
   ],
   [
    "Juma'a",
    "Friday",
    "n"
   ],
   [
    "karanta",
    "read",
    "v"
   ],
   [
    "tuƙuru",
    "hard, with great effort",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reported questions, requests and orders",
   "summary": "Order + da + subjunctive: Kaftin ɗin ya umarci mutanensa da su haɗu waje guda. (The captain ordered his men to gather.)",
   "body": [
    "A yes/no question is reported with **ko** (whether): **ya tambaya ko …**. Other questions keep their content as a relative phrase: **inda** for “where” (**Na tambaye shi inda zan iya sa motata.**) and **dalilin da ya sa** for “why” (**Clara ta tambaye ni dalilin da ya sa na yi aiki tuƙuru.**).",
    "Orders use **umarci** (before a noun) or **umarce** (before a pronoun), then **da** and a subjunctive whose pronoun matches the people ordered: **Kaftin ɗin ya umarci mutanensa da su haɗu waje guda.** In the impersonal form: **Sun ce an umarce su da su yi hakan.**",
    "A request with **nemi** takes the subjunctive directly: **Na nemi ta taimaka yau.**",
    "For a negative order, report **kada** or its short form **kar** after **ce** or **gaya**: **Mahaifina ya ce kada na karanta littattafai a gado.** and **Ta gaya mana kar mu yi surutu.** The pronoun changes to fit the reporter: “don't make a noise” becomes **kar mu yi**."
   ],
   "ex": [
    [
     "Clara ta tambaye ni dalilin da ya sa na yi aiki tuƙuru.",
     "Clara asked me why I worked so hard."
    ],
    [
     "Kaftin ɗin ya umarci mutanensa da su haɗu waje guda.",
     "The captain ordered his men to gather at once."
    ],
    [
     "Sun ce an umarce su da su yi hakan.",
     "They said they've been asked to do that."
    ],
    [
     "Na nemi ta taimaka yau.",
     "I asked her to help out today."
    ],
    [
     "Ta gaya mana kar mu yi surutu.",
     "She told us not to make a noise."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: She told us not to make a noise.",
     [
      "Ta gaya mana kar mu yi surutu.",
      "Ta gaya mana kada mu yi surutu."
     ]
    ],
    [
     "Say in Hausa: I asked her to help out today. (use nemi)",
     [
      "Na nemi ta taimaka yau."
     ]
    ],
    [
     "Say in Hausa: They said they've been ordered to do that.",
     [
      "Sun ce an umarce su da su yi hakan."
     ]
    ],
    [
     "Say in Hausa: My father told me not to read books in bed.",
     [
      "Mahaifina ya ce kada na karanta littattafai a gado.",
      "Mahaifina ya ce kada in karanta littattafai a gado."
     ]
    ],
    [
     "Say in Hausa: Clara asked me why I worked so hard.",
     [
      "Clara ta tambaye ni dalilin da ya sa na yi aiki tuƙuru."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Me manajan ya ce?",
   "lines": [
    [
     "A",
     "Me manajan ya ce a taron?",
     "What did the manager say at the meeting?"
    ],
    [
     "B",
     "Ya tambaya ko mun gama aikin.",
     "He asked whether we had finished the work."
    ],
    [
     "A",
     "Me kuka ce masa?",
     "What did you tell him?"
    ],
    [
     "B",
     "Mun nemi ya ƙara mana lokaci.",
     "We asked him to give us more time."
    ],
    [
     "A",
     "Ya yarda?",
     "Did he agree?"
    ],
    [
     "B",
     "Eh, amma ya umarce mu da mu gama kafin ranar Juma'a.",
     "Yes, but he ordered us to finish before Friday."
    ],
    [
     "A",
     "Ya yi muku gargaɗi?",
     "Did he give you a warning?"
    ],
    [
     "B",
     "Eh, ya ce kada mu makara. Ya kuma ce mu nemi taimako.",
     "Yes, he said we must not be late. He also told us to look for help."
    ]
   ],
   "qs": [
    {
     "q": "What did the team ask for?",
     "a": [
      "more time",
      "time"
     ]
    },
    {
     "q": "By when must they finish?",
     "a": [
      "before Friday",
      "Friday"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Yadda ake yin ƙosai: describing a process",
  "goal": "Explain step by step how something is made, using the impersonal a and time links.",
  "can": [
   "Give impersonal steps with a + verb: a jiƙa, a niƙa, a soya",
   "Link steps with da zarar … sai a …",
   "Set an end point with har sai"
  ],
  "words": [
   [
    "ƙosai",
    "fried bean cakes",
    "n"
   ],
   [
    "wake",
    "beans",
    "n"
   ],
   [
    "gishiri",
    "salt",
    "n"
   ],
   [
    "yaji",
    "ground hot pepper, spice",
    "n"
   ],
   [
    "jiƙa",
    "soak",
    "v"
   ],
   [
    "niƙa",
    "grind",
    "v"
   ],
   [
    "kaɗa",
    "beat, stir; drum",
    "v"
   ],
   [
    "soya",
    "fry",
    "v"
   ],
   [
    "soyu",
    "be well fried",
    "v"
   ],
   [
    "zuba",
    "pour, put in",
    "v"
   ],
   [
    "wuta",
    "fire, heat",
    "n"
   ],
   [
    "har sai",
    "until",
    "conj"
   ],
   [
    "da zarar",
    "as soon as",
    "conj"
   ],
   [
    "kwashe",
    "take out, clear away",
    "v"
   ],
   [
    "wanke",
    "wash",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing a process: a + verb, da zarar and har sai",
   "summary": "Processes use the impersonal a: Da me ake yin ƙosai ne a garinku? Da wake ake yi. (What is ƙosai made with in your town? It's made with beans.)",
   "body": [
    "To ask how something is made, use the impersonal **ake**: **Da me ake yin ƙosai ne a garinku? Da wake ake yi.** The steps then use **a** and the plain verb, which is neither an order to one person nor a past event: **a jiƙa** (it is to be soaked), **a soya** (it is to be fried).",
    "**Da zarar** marks the moment one step is finished, and **sai a** gives the next: **Da zarar sun gama, sai a kwashe kayayyaki daga masana'antar zuwa ɗakin ajiyar kaya don adana su.**",
    "**Har sai** gives the end point, with a finished action after it: **A ci gaba da zama har sai motar ta tsaya cak.** The same public instruction also shows **a ci gaba da** (carry on) with a verbal noun.",
    "A recipe may also speak directly to the cook: **Bayan haka, dafa shi a kan ƙarancin wuta na minti 30 kuma kun gama.** Choose one style and keep it through the text."
   ],
   "ex": [
    [
     "Da me ake yin ƙosai ne a garinku? Da wake ake yi.",
     "What is ƙosai made with in your town? It is made with beans."
    ],
    [
     "A ci gaba da zama har sai motar ta tsaya cak.",
     "Please remain seated until the bus stops completely."
    ],
    [
     "Bayan haka, dafa shi a kan ƙarancin wuta na minti 30 kuma kun gama.",
     "After that, cook it on a low flame for 30 minutes and you're done."
    ],
    [
     "Hadi ya fi son ƙosai ya soyu kafin ya ci.",
     "Hadi prefers ƙosai to be well fried before he eats it."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Please remain seated until the bus stops completely. (a ci gaba da zama …)",
     [
      "A ci gaba da zama har sai motar ta tsaya cak."
     ]
    ],
    [
     "Ask in Hausa: What is ƙosai made with in your town?",
     [
      "Da me ake yin ƙosai ne a garinku?",
      "Da me ake yin ƙosai a garinku?"
     ]
    ],
    [
     "Answer in Hausa: It is made with beans.",
     [
      "Da wake ake yi."
     ]
    ],
    [
     "Say in Hausa: Hadi prefers ƙosai to be well fried before he eats it.",
     [
      "Hadi ya fi son ƙosai ya soyu kafin ya ci."
     ]
    ],
    [
     "Give the impersonal step in Hausa: it is to be fried",
     [
      "a soya",
      "a soya shi"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A kicin",
   "lines": [
    [
     "A",
     "Da me ake yin ƙosai ne a garinku?",
     "What is ƙosai made with in your town?"
    ],
    [
     "B",
     "Da wake ake yi. Da farko a wanke waken, sannan a jiƙa shi.",
     "It's made with beans. First the beans are washed, then soaked."
    ],
    [
     "A",
     "Bayan haka fa?",
     "And after that?"
    ],
    [
     "B",
     "A niƙa shi tare da yaji.",
     "They are ground with hot pepper."
    ],
    [
     "A",
     "Yaushe ake zuba gishiri?",
     "When is the salt put in?"
    ],
    [
     "B",
     "Da zarar an niƙa, sai a zuba gishiri a kaɗa sosai.",
     "As soon as it has been ground, salt is added and it is beaten well."
    ],
    [
     "A",
     "Sannan sai a soya?",
     "Then it is fried?"
    ],
    [
     "B",
     "Eh, a soya a cikin mai har sai ya yi ja.",
     "Yes, it is fried in oil until it turns reddish brown."
    ]
   ],
   "qs": [
    {
     "q": "What is ground together with the beans?",
     "a": [
      "hot pepper",
      "pepper"
     ]
    },
    {
     "q": "How long is it fried?",
     "a": [
      "until it turns red",
      "until it is reddish brown",
      "until it turns reddish brown"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain in 70–100 words how to prepare a dish you know, for a reader who has never made it.",
   "sub": "Impersonal steps with a + verb, in order (da farko, sannan, bayan haka, a ƙarshe), with da zarar and har sai at least once each.",
   "use": [
    "yaji",
    "gishiri",
    "wake"
   ],
   "model": [
    "Yau zan bayyana yadda ake yin ƙosai. Da farko, a wanke wake, a jiƙa shi a cikin ruwa, sannan a cire ɓawon. Bayan haka, a niƙa waken tare da yaji har sai ya yi laushi. Da zarar an gama niƙa, sai a zuba gishiri kaɗan a kaɗa sosai. Sannan a ɗora mai a kan wuta. Idan man ya yi zafi, sai a fara soya shi da kaɗan da kaɗan. A soya shi har sai ya yi ja. A ƙarshe, a kwashe shi a ci da koko. Ƙosai ya fi daɗi da zafi.",
    "Keeps the impersonal a from start to finish and marks each step with a time link."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ƙaruwa da raguwa: data and trends",
  "goal": "Describe figures and trends precisely: what is rising or falling, how fast and by how much.",
  "can": [
   "Describe an ongoing trend with na ƙaruwa and na ci gaba da",
   "Give proportions with kashi … cikin ɗari",
   "Limit a figure with aƙalla and kimanin"
  ],
  "words": [
   [
    "ƙaruwa",
    "increase, growing",
    "n"
   ],
   [
    "ƙaru",
    "increase, go up",
    "v"
   ],
   [
    "raguwa",
    "decrease",
    "n"
   ],
   [
    "ragu",
    "decrease, go down",
    "v"
   ],
   [
    "kashi",
    "part, portion; per cent",
    "n"
   ],
   [
    "ɗari",
    "hundred",
    "n"
   ],
   [
    "adadi",
    "number, quantity",
    "n"
   ],
   [
    "kimanin",
    "approximately",
    "adv"
   ],
   [
    "aƙalla",
    "at least",
    "adv"
   ],
   [
    "ninka",
    "double, multiply",
    "v"
   ],
   [
    "tafki",
    "lake",
    "n"
   ],
   [
    "ƙafewa",
    "drying up",
    "n"
   ],
   [
    "tsadar rayuwa",
    "cost of living",
    "phrase"
   ],
   [
    "cikin sauri",
    "quickly",
    "phrase"
   ],
   [
    "yawan jama'a",
    "population",
    "phrase"
   ],
   [
    "ƙididdiga",
    "statistics, count",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends: ƙaruwa, kashi, aƙalla",
   "summary": "Tsadar rayuwa na ƙaruwa cikin sauri. (The cost of living is rising fast.)",
   "body": [
    "An ongoing trend takes a noun of quantity as subject, then **na** and a verbal noun. **Na** is the short continuous marker after a noun subject: **Yawan mutane a Sweden na ƙaruwa.** Add the speed at the end: **Tsadar rayuwa na ƙaruwa cikin sauri.** For a trend that has not stopped, use **na ci gaba da**: **Tafkin Chadi na ci gaba da ƙafewa.**",
    "Proportions are built with **kashi** and a number, and **cikin ɗari** (in a hundred) makes the percentage explicit. The group is joined with **na**: **Kashi goma sha takwas na ƴan Venezuela ba su da aiki, …** In reports you will also see the spelling **cikin dari** without the hooked letter.",
    "Give the size of a change with **da**: **ya ragu da kashi goma cikin ɗari** (it fell by ten per cent). A multiple uses **ninka sau**: **ya ninka sau biyu** (it doubled).",
    "Use a limit when a figure is not exact: **aƙalla** (at least) or **kimanin** (approximately). **Zai ɗauki aƙalla ƙarin sa'a ɗaya don gama rubuta wannan rahoton.**"
   ],
   "ex": [
    [
     "Yawan mutane a Sweden na ƙaruwa.",
     "Sweden's population is growing."
    ],
    [
     "Tsadar rayuwa na ƙaruwa cikin sauri.",
     "Living costs are rising rapidly."
    ],
    [
     "Tafkin Chadi na ci gaba da ƙafewa.",
     "Lake Chad continues to shrink."
    ],
    [
     "Zai ɗauki aƙalla ƙarin sa'a ɗaya don gama rubuta wannan rahoton.",
     "It'll take at least one more hour to finish writing this report."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Sweden's population is growing. (yawan mutane …)",
     [
      "Yawan mutane a Sweden na ƙaruwa."
     ]
    ],
    [
     "Say in Hausa: The cost of living is rising rapidly.",
     [
      "Tsadar rayuwa na ƙaruwa cikin sauri."
     ]
    ],
    [
     "Say in Hausa: Lake Chad continues to dry up.",
     [
      "Tafkin Chadi na ci gaba da ƙafewa."
     ]
    ],
    [
     "Give the Hausa phrase: ten per cent",
     [
      "kashi goma cikin ɗari",
      "kashi goma cikin ɗari"
     ]
    ],
    [
     "Say in Hausa: It'll take at least one more hour to finish writing this report.",
     [
      "Zai ɗauki aƙalla ƙarin sa'a ɗaya don gama rubuta wannan rahoton."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ƙididdigar bana",
   "lines": [
    [
     "A",
     "Me ƙididdigar bana ta nuna game da garinmu?",
     "What do this year's statistics show about our town?"
    ],
    [
     "B",
     "Yawan jama'a na ƙaruwa, da kimanin kashi uku cikin ɗari a shekara.",
     "The population is growing, by about three per cent a year."
    ],
    [
     "A",
     "Farashin shinkafa fa?",
     "And the price of rice?"
    ],
    [
     "B",
     "Ya ninka sau biyu cikin shekaru uku.",
     "It has doubled in three years."
    ],
    [
     "A",
     "Akwai abin da ya ragu?",
     "Is there anything that has gone down?"
    ],
    [
     "B",
     "Eh, adadin matasa marasa aiki ya ragu da aƙalla kashi goma cikin ɗari.",
     "Yes, the number of young people without work has fallen by at least ten per cent."
    ],
    [
     "A",
     "Duk da haka, tsadar rayuwa na ƙaruwa cikin sauri.",
     "Even so, the cost of living is rising fast."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the price of rice?",
     "a": [
      "it doubled",
      "it doubled in three years",
      "doubled"
     ]
    },
    {
     "q": "Which figure fell?",
     "a": [
      "the number of young people without work",
      "youth unemployment",
      "unemployed young people"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "A cewar rahotanni: attributing information",
  "goal": "Report facts the way news and academic writing does, always saying where the information comes from and how firm it is.",
  "can": [
   "Name a source with a cewar and in ji",
   "Report findings with bincike ya nuna cewa",
   "Separate what is confirmed from what is only claimed"
  ],
  "words": [
   [
    "a cewar",
    "according to",
    "prep"
   ],
   [
    "in ji",
    "said (after a statement)",
    "phrase"
   ],
   [
    "rahotanni",
    "reports",
    "n"
   ],
   [
    "rahoto",
    "report",
    "n"
   ],
   [
    "bincike",
    "research, investigation",
    "n"
   ],
   [
    "masana",
    "experts, scholars",
    "n"
   ],
   [
    "kimiyya",
    "science",
    "n"
   ],
   [
    "hasashe",
    "forecast, prediction",
    "n"
   ],
   [
    "cibiya",
    "centre, institute",
    "n"
   ],
   [
    "guguwa",
    "storm, hurricane",
    "n"
   ],
   [
    "annoba",
    "epidemic",
    "n"
   ],
   [
    "tasiri",
    "effect, influence",
    "n"
   ],
   [
    "alaƙa",
    "connection, relation",
    "n"
   ],
   [
    "fashe",
    "burst, explode",
    "v"
   ],
   [
    "kakaki",
    "spokesperson",
    "n"
   ],
   [
    "gobara",
    "destructive fire",
    "n"
   ]
  ],
  "grammar": {
   "title": "Attribution in reports: a cewar, in ji, bincike ya nuna",
   "summary": "A cewar rahotanni, wani gida a kan titin Macbeth ya fashe. (According to reports, a house on Macbeth Street exploded.)",
   "body": [
    "**A cewar** opens the sentence and is followed by the source: **A cewar rahotanni, wani gida a kan titin Macbeth ya fashe sakamakon fitar iskar gas.** The source can be a person too: **A cewar akawuna, wannan ba lokaci ba ne mai kyau …** (According to my accountant, this isn't a good time …)",
    "**In ji** closes a statement and names the speaker after it: **… kafin ta iya haifar da annoba a duniya, in ji shi.**",
    "Findings take a neutral verb and **cewa** (or **cewar**): **Bincike ya nuna cewar farin ciki na gaskiya yana zuwa ne ta hanyar bayarwa, ba daga abin duniya ba.** The verb shows how firm the claim is: **sun koya cewa** (they have learned), **ya nuna** (it showed), **sun yi hasashen cewa** (they forecast).",
    "To say that two things go together without claiming that one causes the other, use **suna da alaƙa**: **… yanayin zafi da matakan CO2 a cikin iska suna da alaƙa.** Keep **haifar da** for a cause that has been shown."
   ],
   "ex": [
    [
     "A cewar rahotanni, wani gida a kan titin Macbeth ya fashe sakamakon fitar iskar gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Bincike ya nuna cewar farin ciki na gaskiya yana zuwa ne ta hanyar bayarwa, ba daga abin duniya ba.",
     "Studies say that true happiness comes from giving back, not from material things."
    ],
    [
     "Sakamakon wasu bincike sun nuna cewa dole tasirin cutar ya ragu kafin ta iya haifar da annoba a duniya, in ji shi.",
     "Some studies suggest that the disease must become less lethal before it can cause a global epidemic, he noted."
    ],
    [
     "Masana kimiyya sun koya cewa, a duk tarihin duniya, yanayin zafi da matakan CO2 a cikin iska suna da alaƙa.",
     "Scientists have learned that, throughout Earth's history, temperature and CO2 levels in the air are closely tied."
    ]
   ],
   "drills": [
    [
     "Give the Hausa opening: According to reports, …",
     [
      "A cewar rahotanni"
     ]
    ],
    [
     "Give the Hausa closing phrase: …, he said (report style)",
     [
      "in ji shi"
     ]
    ],
    [
     "Complete in Hausa: Masana kimiyya … (have forecast that)",
     [
      "sun yi hasashen cewa"
     ]
    ],
    [
     "Say in Hausa: Studies say that true happiness comes from giving, not from material things.",
     [
      "Bincike ya nuna cewar farin ciki na gaskiya yana zuwa ne ta hanyar bayarwa, ba daga abin duniya ba.",
      "Bincike ya nuna cewa farin ciki na gaskiya yana zuwa ne ta hanyar bayarwa, ba daga abin duniya ba."
     ]
    ],
    [
     "Say in Hausa: they are connected (they have a relation)",
     [
      "suna da alaƙa"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gobara a kasuwa",
   "lines": [
    [
     "A",
     "Ka ji labarin gobarar kasuwa?",
     "Have you heard the news about the market fire?"
    ],
    [
     "B",
     "Eh. A cewar rahotanni, wani abu ya fashe a wani shago.",
     "Yes. According to reports, something exploded in a shop."
    ],
    [
     "A",
     "An tabbatar da hakan?",
     "Has that been confirmed?"
    ],
    [
     "B",
     "A'a, ba tukuna ba. Bincike na ci gaba, in ji kakakin 'yan sanda.",
     "No, not yet. The investigation is continuing, the police spokesman said."
    ],
    [
     "A",
     "Me masana suka ce?",
     "What did the experts say?"
    ],
    [
     "B",
     "Sun ce tsofaffin wayoyin lantarki suna da alaƙa da irin wannan gobara.",
     "They said that old electric wires are connected with this kind of fire."
    ],
    [
     "A",
     "To, mu jira sakamakon binciken.",
     "Well, let's wait for the result of the investigation."
    ]
   ],
   "qs": [
    {
     "q": "Has the explosion been confirmed?",
     "a": [
      "no",
      "not yet",
      "no, not yet"
     ]
    },
    {
     "q": "What do the experts connect with such fires?",
     "a": [
      "old electric wires",
      "old wires",
      "old electrical wiring"
     ]
    }
   ]
  },
  "text": {
   "title": "Gobara ta tashi a kasuwar gari",
   "kind": "Article",
   "paras": [
    [
     "A cewar rahotanni, gobara ta tashi a kasuwar garin jiya da dare. Babu wanda ya ji rauni, amma shaguna da yawa sun lalace.",
     "According to reports, a fire broke out in the town market last night. Nobody was injured, but many shops were destroyed."
    ],
    [
     "Wasu 'yan kasuwa sun ce wani abu ne ya fashe a wani shago. Amma, in ji kakakin 'yan sanda, sai an gama bincike kafin a tabbatar da hakan.",
     "Some traders say that something exploded in a shop. But, said the police spokesman, the investigation must be finished before that can be confirmed."
    ],
    [
     "Masana sun ce irin wannan gobara tana da alaƙa da tsofaffin wayoyin lantarki. A cewarsu, ya kamata a duba wayoyin kowane shago aƙalla sau ɗaya a shekara.",
     "Experts say that this kind of fire is connected with old electric wires. According to them, the wires of every shop should be checked at least once a year."
    ]
   ],
   "qs": [
    {
     "q": "Who says that something exploded?",
     "a": [
      "some traders",
      "traders",
      "the traders"
     ]
    },
    {
     "q": "How often should the wires be checked, according to the experts?",
     "a": [
      "at least once a year",
      "once a year"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Muddin, sai dai idan, ba tare da: limits and conditions",
  "goal": "State exact conditions and exceptions in long sentences, as in agreements and rules.",
  "can": [
   "Make a promise depend on a condition with muddin and matuƙar",
   "State an exception with sai dai idan",
   "Exclude something with ba tare da … ba"
  ],
  "words": [
   [
    "muddin",
    "as long as, provided that",
    "conj"
   ],
   [
    "sai dai",
    "except; however",
    "conj"
   ],
   [
    "sai dai idan",
    "unless",
    "conj"
   ],
   [
    "ba tare da",
    "without",
    "prep"
   ],
   [
    "ƙetare",
    "cross over",
    "v"
   ],
   [
    "iyakoki",
    "borders, limits",
    "n"
   ],
   [
    "yanki",
    "area, region",
    "n"
   ],
   [
    "gabaɗaya",
    "in general, entirely",
    "adv"
   ],
   [
    "fasfo",
    "passport",
    "n"
   ],
   [
    "gilashi",
    "glass; spectacles",
    "n"
   ],
   [
    "inji",
    "engine, machine",
    "n"
   ],
   [
    "ɓangare",
    "side, part, party",
    "n"
   ],
   [
    "kwangila",
    "contract",
    "n"
   ],
   [
    "sharaɗin",
    "the condition (from sharaɗi)",
    "n"
   ],
   [
    "yarjejeniya",
    "agreement",
    "n"
   ],
   [
    "izini",
    "permission",
    "n"
   ]
  ],
  "grammar": {
   "title": "Complex conditions: muddin, sai dai idan, ba tare da … ba",
   "summary": "Mamata ba ta iya karatu ba tare da gilashin karatu ba. (My mother can't read without glasses.)",
   "body": [
    "**Muddin** (as long as) sets a condition that must stay true the whole time: **Muddin ka tsaya a wannan yankin, gabaɗaya za ka iya ƙetare iyakoki …** **Matuƙar** can do the same job: **Yana da kyau matuƙar babu wanda ya sami labarin hakan.**",
    "**Sai dai idan** (unless) gives the one case that changes the plan. The plan comes first, the exception second: **Za mu je da bas sai dai idan Elena tana son zuwa da taxi.**",
    "**Ba tare da** is “without”, and a closing **ba** ends the phrase. After it you can put a noun (**gilashin karatu**) or a verbal noun (**kallon**): **Haɗari ne tsallaka titi ba tare da kallon dukkanin ɓangarori ba.**",
    "Very often the main verb is negative too: **Injin ba zai aiki ba tare da mai ba.** In this sentence and in **Mamata ba ta iya karatu ba tare da gilashin karatu ba.** the last **ba** comes only at the very end, after everything that is excluded."
   ],
   "ex": [
    [
     "Yana da kyau matuƙar babu wanda ya sami labarin hakan.",
     "It's okay as long as no one finds out about it."
    ],
    [
     "Mamata ba ta iya karatu ba tare da gilashin karatu ba.",
     "My mother can't read without glasses."
    ],
    [
     "Injin ba zai aiki ba tare da mai ba.",
     "The engine will not work without fuel."
    ],
    [
     "Haɗari ne tsallaka titi ba tare da kallon dukkanin ɓangarori ba.",
     "It's dangerous to cross roads without looking both ways."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: My mother can't read without glasses.",
     [
      "Mamata ba ta iya karatu ba tare da gilashin karatu ba."
     ]
    ],
    [
     "Say in Hausa: The engine will not work without fuel.",
     [
      "Injin ba zai aiki ba tare da mai ba.",
      "Injin ba zai yi aiki ba tare da mai ba."
     ]
    ],
    [
     "Say in Hausa: We'll go by bus unless Elena wants to take a taxi.",
     [
      "Za mu je da bas sai dai idan Elena tana son zuwa da taxi."
     ]
    ],
    [
     "Say in Hausa: It's okay as long as no one finds out about it. (use matuƙar)",
     [
      "Yana da kyau matuƙar babu wanda ya sami labarin hakan."
     ]
    ],
    [
     "Give the Hausa phrase: without permission (izini)",
     [
      "ba tare da izini ba"
     ]
    ]
   ],
   "mistake": [
    "ba tare da izini",
    "ba tare da izini ba",
    "The phrase ba tare da … is closed by a second ba after the noun."
   ]
  },
  "dialogue": {
   "title": "Sharaɗi ɗaya",
   "lines": [
    [
     "A",
     "Zan sa hannu a kwangilar, amma ina da sharaɗi ɗaya.",
     "I will sign the contract, but I have one condition."
    ],
    [
     "B",
     "Wane sharaɗi ke nan?",
     "What condition is that?"
    ],
    [
     "A",
     "Ba za a canza farashin ba, sai dai idan mun yarda a rubuce.",
     "The price will not be changed unless we agree in writing."
    ],
    [
     "B",
     "To. Muddin kun biya kan lokaci, farashin ba zai canza ba.",
     "All right. As long as you pay on time, the price will not change."
    ],
    [
     "A",
     "Kuma kada a fara aikin ba tare da izinina ba.",
     "And the work must not be started without my permission."
    ],
    [
     "B",
     "Na yarda. Idan ɗaya ɓangaren ya karya yarjejeniyar fa?",
     "I agree. And if the other party breaks the agreement?"
    ],
    [
     "A",
     "To, kwangilar ta ƙare.",
     "Then the contract is over."
    ]
   ],
   "qs": [
    {
     "q": "When may the price be changed?",
     "a": [
      "if they agree in writing",
      "only if they agree in writing",
      "when both agree in writing"
     ]
    },
    {
     "q": "What must not happen without A's permission?",
     "a": [
      "starting the work",
      "the work must not start",
      "the start of the work"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ci zaɓe, sha kaye, ji rauni: verbs that change meaning",
  "goal": "Use the fixed expressions built on ci (eat), sha (drink), ji (feel, hear) and ɗauka (take).",
  "can": [
   "Use ci for winning and sha for undergoing: ta ci zaɓen, ya sha kaye",
   "Express feelings and injuries with ji: ji rauni, ji tausayi",
   "Use ɗauki mataki and ɗauki alhaki in formal talk"
  ],
  "words": [
   [
    "zaɓe",
    "election, choice",
    "n"
   ],
   [
    "ci zaɓe",
    "win an election",
    "phrase"
   ],
   [
    "ci amana",
    "betray a trust",
    "phrase"
   ],
   [
    "amana",
    "trust",
    "n"
   ],
   [
    "sha wahala",
    "suffer, have difficulty",
    "phrase"
   ],
   [
    "sha kaye",
    "be defeated",
    "phrase"
   ],
   [
    "sha bamban",
    "be very different",
    "phrase"
   ],
   [
    "ƙudan zuma",
    "bee",
    "n"
   ],
   [
    "zuma",
    "honey",
    "n"
   ],
   [
    "ji rauni",
    "be injured",
    "phrase"
   ],
   [
    "rauni",
    "wound, injury",
    "n"
   ],
   [
    "ji tausayi",
    "feel pity",
    "phrase"
   ],
   [
    "ji kunya",
    "be ashamed",
    "phrase"
   ],
   [
    "ɗauki mataki",
    "take action",
    "phrase"
   ],
   [
    "alhaki",
    "responsibility",
    "n"
   ]
  ],
  "grammar": {
   "title": "Idioms with ci, sha, ji and ɗauka",
   "summary": "Sha means more than drink: Na sha wahala wajen neman gidanki. (It was very hard for me to find your place.)",
   "body": [
    "**Ci** is “eat”, but it is also used for winning: **Shugaba Roosevelt ya ci zaɓen 1940.** A market “eats” on the day it is held: **Kasuwar garinmu na ci ranar Laraba.** **Ci amana** (eat a trust) is to betray.",
    "**Sha** is “drink”, and by extension “undergo”, usually something unpleasant: **Na sha wahala wajen neman gidanki.** Defeat is also “drunk”; the example spells it **kayi**, and **kaye** is another common spelling: **Kwanan nan ya sha kayi a hannun Raonic a Brisbane Open.** **Sha bamban** means to be quite different: **Mafarkin zuma ya sha bamban da mafarkin ƙudan zuma.**",
    "**Ji** covers hearing, feeling and sensing, so many states are “felt”: **Kakata ta ji rauni a ƙafa da ta faɗu.** Feelings towards a person add a linker and the person: **na ji tausayinsa** (I felt pity for him).",
    "**Ɗauka** (take; **ɗauki** before a noun) gives formal expressions of action and responsibility, such as **ɗauki mataki** (take action) and **ɗauki alhaki**: **Ba zan ɗauki alhakin matakin da na ɗauka ba.** (I won't be responsible for my actions.) These pairs are fixed: learn the verb and the noun together."
   ],
   "ex": [
    [
     "Kasuwar garinmu na ci ranar Laraba.",
     "Our town's market is held on Wednesdays."
    ],
    [
     "Mafarkin zuma ya sha bamban da mafarkin ƙudan zuma.",
     "Dreaming of honey is a lot different than dreaming of bees."
    ],
    [
     "Kwanan nan ya sha kayi a hannun Raonic a Brisbane Open.",
     "He recently lost against Raonic in the Brisbane Open."
    ],
    [
     "Kakata ta ji rauni a ƙafa da ta faɗu.",
     "My grandma injured her leg in a fall."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: Our town's market is held on Wednesdays.",
     [
      "Kasuwar garinmu na ci ranar Laraba."
     ]
    ],
    [
     "Say in Hausa to a woman: It was very hard for me to find your place. (use sha wahala)",
     [
      "Na sha wahala wajen neman gidanki."
     ]
    ],
    [
     "Say in Hausa: My grandma injured her leg when she fell.",
     [
      "Kakata ta ji rauni a ƙafa da ta faɗu."
     ]
    ],
    [
     "Say in Hausa: she won the election",
     [
      "ta ci zaɓen",
      "ta ci zaɓe"
     ]
    ],
    [
     "Say in Hausa: Dreaming of honey is very different from dreaming of bees.",
     [
      "Mafarkin zuma ya sha bamban da mafarkin ƙudan zuma."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bayan zaɓen",
   "lines": [
    [
     "A",
     "Ka ji labarin zaɓen? Binta ta ci!",
     "Have you heard about the election? Binta won!"
    ],
    [
     "B",
     "Na ji daɗi ƙwarai. Ta sha wahala sosai a bana.",
     "I'm very pleased. She has had a very hard time this year."
    ],
    [
     "A",
     "Musa kuwa ya sha kaye a karo na biyu.",
     "Musa, though, was defeated for the second time."
    ],
    [
     "B",
     "Na ji tausayinsa, amma bai ji kunya ba. Ya taya ta murna.",
     "I felt sorry for him, but he wasn't ashamed. He congratulated her."
    ],
    [
     "A",
     "Wannan zaɓen ya sha bamban da na baya.",
     "This election was very different from the last one."
    ],
    [
     "B",
     "Haka ne. A baya wasu sun ci amanar jama'a.",
     "That's right. Before, some people betrayed the public's trust."
    ],
    [
     "A",
     "Yanzu dole ne ta ɗauki mataki kan rashin aikin yi.",
     "Now she must take action on unemployment."
    ]
   ],
   "qs": [
    {
     "q": "How did Musa react to losing?",
     "a": [
      "he congratulated her",
      "he congratulated Binta",
      "he was not ashamed and congratulated her"
     ]
    },
    {
     "q": "What must Binta act on?",
     "a": [
      "unemployment"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "A da, lokacin da, yayin da: stories that move in time",
  "goal": "Tell a story that moves between now, long ago and the middle of an event without losing the listener.",
  "can": [
   "Set a past world against the present with a da",
   "Open a scene with lokacin da and yayin da",
   "Look back from a past point with tun kafin"
  ],
  "words": [
   [
    "a da",
    "formerly, in the old days",
    "adv"
   ],
   [
    "yayin da",
    "while",
    "conj"
   ],
   [
    "lokacin da",
    "when, at the time that",
    "conj"
   ],
   [
    "tun kafin",
    "even before",
    "conj"
   ],
   [
    "koyaushe",
    "always",
    "adv"
   ],
   [
    "kakanni",
    "ancestors, grandparents",
    "n"
   ],
   [
    "kaka",
    "grandparent",
    "n"
   ],
   [
    "ƙauye",
    "village",
    "n"
   ],
   [
    "rafi",
    "stream",
    "n"
   ],
   [
    "fitila",
    "lamp",
    "n"
   ],
   [
    "haske",
    "light",
    "n"
   ],
   [
    "tuna",
    "remember",
    "v"
   ],
   [
    "sama da",
    "more than, over",
    "prep"
   ],
   [
    "abin tsoro",
    "something frightening",
    "phrase"
   ],
   [
    "motsa jiki",
    "physical exercise",
    "phrase"
   ],
   [
    "ƙafa",
    "foot, leg",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrative time: a da, lokacin da, yayin da, da suka wuce",
   "summary": "Akwai gada a can a da. (There used to be a bridge there.)",
   "body": [
    "**A da** (formerly) moves a statement into the old days, even when the verb form itself does not change: **Akwai gada a can a da.** The same **akwai** without **a da** would mean that the bridge is there now.",
    "**Lokacin da** (when) and **yayin da** (while) open a scene. They are relative phrases, so the continuous takes its relative form **nake, kake, muke** and not **ina, kana, muna**: **Lokacin da muke kan hanya don ɗaukar Monica, mun ga wani abin tsoro.** The main event can also come first: **Na ji rauni yayin da muke darasin motsa jiki.**",
    "To count back from today, put the period before **da suka wuce**: **Kakanninmu sun zo nan sama da shekaru ɗari da suka wuce.** For an event earlier than another past event, use **tun kafin** (even before) with a subjunctive, as the grandfather does in the dialogue.",
    "A memory can be framed from now with the future: **A koyaushe zan tuna farkon lokacin da na gan shi.** The frame is in the future, the event in the completed past."
   ],
   "ex": [
    [
     "Akwai gada a can a da.",
     "There used to be a bridge there."
    ],
    [
     "Lokacin da muke kan hanya don ɗaukar Monica, mun ga wani abin tsoro.",
     "When we were on the way to pick up Monica, we saw something frightening."
    ],
    [
     "Na ji rauni yayin da muke darasin motsa jiki.",
     "I injured myself during the physical education lesson."
    ],
    [
     "Kakanninmu sun zo nan sama da shekaru ɗari da suka wuce.",
     "Our ancestors came here over a hundred years ago."
    ],
    [
     "A koyaushe zan tuna farkon lokacin da na gan shi.",
     "I'll always remember the first time I saw him."
    ]
   ],
   "drills": [
    [
     "Say in Hausa: There used to be a bridge there.",
     [
      "Akwai gada a can a da."
     ]
    ],
    [
     "Say in Hausa: Our ancestors came here over a hundred years ago.",
     [
      "Kakanninmu sun zo nan sama da shekaru ɗari da suka wuce."
     ]
    ],
    [
     "Say in Hausa: I'll always remember the first time I saw him.",
     [
      "A koyaushe zan tuna farkon lokacin da na gan shi.",
      "Koyaushe zan tuna farkon lokacin da na gan shi."
     ]
    ],
    [
     "Say in Hausa: I was injured while we were in the physical education lesson.",
     [
      "Na ji rauni yayin da muke darasin motsa jiki."
     ]
    ],
    [
     "Complete in Hausa: … mun ga wani abin tsoro. (When we were on the way)",
     [
      "Lokacin da muke kan hanya"
     ]
    ]
   ],
   "mistake": [
    "Lokacin da muna kan hanya, mun ga wani abin tsoro.",
    "Lokacin da muke kan hanya, mun ga wani abin tsoro.",
    "After lokacin da the continuous takes its relative form: muke, not muna."
   ]
  },
  "dialogue": {
   "title": "Ƙauyenmu a da",
   "lines": [
    [
     "A",
     "Kaka, yaya ƙauyenmu yake a da?",
     "Grandpa, what was our village like in the old days?"
    ],
    [
     "B",
     "A da babu lantarki. Muna karatu da hasken fitila.",
     "In the old days there was no electricity. We studied by lamplight."
    ],
    [
     "A",
     "Akwai makaranta lokacin da kake yaro?",
     "Was there a school when you were a boy?"
    ],
    [
     "B",
     "Babu. Kullum mukan tsallaka rafi mu je wani ƙauye.",
     "No. Every day we used to cross the stream and go to another village."
    ],
    [
     "A",
     "Babu gada a wurin?",
     "Was there no bridge there?"
    ],
    [
     "B",
     "Akwai gada a can a da, amma ambaliya ta lalata ta tun kafin a haife ka.",
     "There used to be a bridge there, but a flood destroyed it before you were even born."
    ],
    [
     "A",
     "Yaushe kakanninmu suka zo nan?",
     "When did our ancestors come here?"
    ],
    [
     "B",
     "Sun zo nan sama da shekaru ɗari da suka wuce.",
     "They came here over a hundred years ago."
    ]
   ],
   "qs": [
    {
     "q": "How did they study?",
     "a": [
      "by lamplight",
      "with a lamp",
      "by the light of a lamp"
     ]
    },
    {
     "q": "What destroyed the bridge?",
     "a": [
      "a flood",
      "flood"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ba … kawai ba, har ma: persuading an audience",
  "goal": "Build a persuasive speech with balanced contrasts, rhetorical questions and a clear call to action.",
  "can": [
   "Extend a point with ba … kawai ba, har ma",
   "Correct the audience's view with ba wai … ba, amma",
   "Use a rhetorical question with ta yaya … ba tare da … ba?"
  ],
  "words": [
   [
    "har ma",
    "and even",
    "phrase"
   ],
   [
    "ba wai",
    "it is not that",
    "phrase"
   ],
   [
    "buri",
    "aim, ambition",
    "n"
   ],
   [
    "muhimmanci",
    "importance",
    "n"
   ],
   [
    "zaman lafiya",
    "peace",
    "phrase"
   ],
   [
    "ingantaccen",
    "sound, good-quality",
    "adj"
   ],
   [
    "inganci",
    "quality",
    "n"
   ],
   [
    "ilimi",
    "knowledge, education",
    "n"
   ],
   [
    "al'umma",
    "community, society",
    "n"
   ],
   [
    "makomar",
    "the future of",
    "n"
   ],
   [
    "amfana",
    "benefit",
    "v"
   ],
   [
    "bayanai",
    "information, data",
    "n"
   ],
   [
    "tattara",
    "gather, collect",
    "v"
   ],
   [
    "zuba jari",
    "invest; investment",
    "phrase"
   ],
   [
    "rassa",
    "branches",
    "n"
   ]
  ],
  "grammar": {
   "title": "Persuasive contrasts: ba … kawai ba, har ma; ba wai … ba",
   "summary": "Ba wai yawan littafan da mutum ya karanta ba, amma waɗanne. (It matters not how many books one reads, but which books.)",
   "body": [
    "**Ba kawai … ba, har ma da …** is “not only … but even …”. The stronger point comes second: **Haƙoran triceratops za su iya taune ba kawai ganye ba har ma da tsauraran rassa da saiwoyi.** In the dialogue **kawai** stands after its noun instead: **ba na yara kawai ba ne**.",
    "**Ba wai … ba, amma …** rejects one view and puts another in its place: **Ba wai yawan littafan da mutum ya karanta ba, amma waɗanne.** A plain **ba … ba, amma …** does the same work: **Abu mai muhimmanci ba shi ne burin ba, amma tafiyar.**",
    "A rhetorical question lets the audience reach the answer itself. **Ta yaya za ku sami nasara ba tare da ingantaccen ilimi ba?** expects “you cannot”.",
    "Finish with what should be done: **Ya kamata mu ƙara tattara bayanai.** With **mu** the speaker stands among the people who must act; **ku** would leave the work to the audience."
   ],
   "ex": [
    [
     "Ba wai yawan littafan da mutum ya karanta ba, amma waɗanne.",
     "It matters not how many books one reads, but which books."
    ],
    [
     "Abu mai muhimmanci ba shi ne burin ba, amma tafiyar.",
     "What's important is not the goal, but the journey."
    ],
    [
     "Ta yaya za ku sami nasara ba tare da ingantaccen ilimi ba?",
     "Without a good education, how can you succeed?"
    ],
    [
     "Ya kamata mu ƙara tattara bayanai.",
     "We need to collect more data."
    ]
   ],
   "drills": [
    [
     "Say in Hausa to several people: Without a good education, how can you succeed? (start with ta yaya)",
     [
      "Ta yaya za ku sami nasara ba tare da ingantaccen ilimi ba?"
     ]
    ],
    [
     "Say in Hausa: What's important is not the goal, but the journey. (abu mai … burin …)",
     [
      "Abu mai muhimmanci ba shi ne burin ba, amma tafiyar."
     ]
    ],
    [
     "Say in Hausa: We need to collect more data.",
     [
      "Ya kamata mu ƙara tattara bayanai."
     ]
    ],
    [
     "Say in Hausa: It matters not how many books one reads, but which.",
     [
      "Ba wai yawan littafan da mutum ya karanta ba, amma waɗanne."
     ]
    ],
    [
     "Complete in Hausa: ba kawai ganye ba … (but even branches: rassa)",
     [
      "har ma da rassa"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Laburare ko hanya?",
   "lines": [
    [
     "A",
     "Me ya sa za mu kashe kuɗi a kan laburare? Muna buƙatar hanya.",
     "Why should we spend money on a library? We need a road."
    ],
    [
     "B",
     "Laburare ba na yara kawai ba ne, har ma da manya za su amfana.",
     "A library is not only for children; adults will benefit too."
    ],
    [
     "A",
     "Amma kowa yana da waya yanzu.",
     "But everyone has a phone now."
    ],
    [
     "B",
     "Ba wai yawan bayanai ba ne matsalar, amma ingancinsu.",
     "The problem is not the amount of information but its quality."
    ],
    [
     "A",
     "Kana ganin littattafai za su kawo mana ci gaba?",
     "Do you think books will bring us progress?"
    ],
    [
     "B",
     "Ta yaya za mu sami ci gaba ba tare da ingantaccen ilimi ba?",
     "How can we make progress without a good education?"
    ],
    [
     "A",
     "To, na yarda da kai.",
     "All right, I agree with you."
    ],
    [
     "B",
     "Na gode. Ilimi ba kashe kuɗi ba ne, zuba jari ne.",
     "Thank you. Education is not spending; it is investment."
    ]
   ],
   "qs": [
    {
     "q": "Who else will benefit besides children?",
     "a": [
      "adults",
      "grown-ups"
     ]
    },
    {
     "q": "What does B say education is?",
     "a": [
      "investment",
      "an investment"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a speech of 100–130 words that persuades the people of your town to support a project such as a library, a clinic or a road.",
   "sub": "An address to the audience, one point of the other side conceded, ba … kawai ba, har ma, a rhetorical question, and a call to action with mu.",
   "use": [
    "bayanai",
    "al'umma",
    "zaman lafiya"
   ],
   "model": [
    "Mutanen garinmu, barka da yamma. Yau ina so in yi magana a kan makomar yaranmu. Garinmu yana buƙatar laburare. Wasu za su ce hanya ta fi muhimmanci. Gaskiya ne hanya tana da amfani, amma ta yaya za mu sami ci gaba ba tare da ingantaccen ilimi ba? Laburare ba na ɗalibai kawai ba ne, har ma da manoma da 'yan kasuwa za su amfana da bayanai. Ba wai yawan littattafai ba ne abin da muke nema, amma wurin da kowa zai iya koyo. Ilimi ba kashe kuɗi ba ne, zuba jari ne ga al'umma. Bugu da ƙari, idan matasa suna da wurin karatu, za a sami zaman lafiya. Saboda haka, mu haɗa kai mu gina laburaren tun yanzu. Na gode.",
    "Concedes the case for the road, answers it with a rhetorical question, builds with har ma and ends with mu haɗa kai."
   ]
  }
 }
]);
