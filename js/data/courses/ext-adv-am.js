import { advBlock } from './_adv.js';

// Amharic B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AM = advBlock('am', 25, [
 {
  "level": "A2",
  "title": "ቆንጆ ናት: describing people and places",
  "goal": "Describe a person, a country or a hotel with an adjective and the right form of “is”, and say where a place is.",
  "can": [
   "Put the adjective before the noun: ትልቅ አገር",
   "Choose ነው, ናት / ነች or ናቸው and the negatives አይደለም / አይደለችም",
   "Say ቅርብ ነው, በስተቀኝዎ ነው, በስተግራዎ ነው"
  ],
  "words": [
   [
    "ቆንጆ",
    "beautiful, pretty",
    "adj",
    "konjo"
   ],
   [
    "ረጅም",
    "tall, long",
    "adj",
    "rejim"
   ],
   [
    "ወጣት",
    "young; a young person",
    "adj",
    "wetat"
   ],
   [
    "ቅርብ",
    "near, nearby",
    "adj",
    "qirb"
   ],
   [
    "ሩቅ",
    "far",
    "adj",
    "ruq"
   ],
   [
    "ሆቴል",
    "hotel",
    "n",
    "hotel"
   ],
   [
    "አገር",
    "country",
    "n",
    "ager"
   ],
   [
    "ናት",
    "she / it is (feminine)",
    "v",
    "nat"
   ],
   [
    "ነች",
    "she is",
    "v",
    "nech"
   ],
   [
    "ናቸው",
    "they are",
    "v",
    "nachew"
   ],
   [
    "አይደለችም",
    "she is not",
    "v",
    "aydelechim"
   ],
   [
    "በስተቀኝዎ",
    "on your right (polite)",
    "phrase",
    "besteqenyiwo"
   ],
   [
    "በስተግራዎ",
    "on your left (polite)",
    "phrase",
    "bestegrawo"
   ],
   [
    "ደህና",
    "fine, good, safe",
    "adj",
    "dehna"
   ]
  ],
  "grammar": {
   "title": "Describing people and places",
   "summary": "Put the adjective before the noun and “is” at the end: ኢትዮጵያ ትልቅ አገር ናት (Ethiopia is a big country).",
   "body": [
    "In Amharic the describing word comes before the noun it describes (WALS: Adjective-Noun). So “a big country” is **ትልቅ አገር** and “a good woman” is **ጥሩ ሴት**, as in ጥሩ ሴት ነች (She's a good woman) and ኢትዮጵያ ትልቅ አገር ናት (Ethiopia is a big country).",
    "The verb “to be” comes last, because Amharic is verb-final (SOV). For a man or a masculine thing use **ነው**: አባትሽ ረጅም ነው (Your father is tall). For a woman use **ነች** or **ናት**; both are attested: ሴቷ ወጣት ነች (The woman is young), ሴቷ ቆንጆ ናት (The woman is beautiful). A country also takes ናት in ኢትዮጵያ ትልቅ አገር ናት.",
    "For several people or things use **ናቸው**: መጽሐፎቼ አዲስ ናቸው (My books are new). To say “is not”, use **አይደለም** for a man or thing and **አይደለችም** for a woman: መኪናቸው ጥሩ አይደለም (Their car is not good), ሴቷ ወጣት አይደለችም (The woman is not young).",
    "Places are described the same way: **ቅርብ ነው** (It's nearby), ሆቴሉ እዚያ ነው (The hotel is over there). For directions, the polite forms **በስተቀኝዎ ነው** (on your right) and **በስተግራዎ ነው** (on your left) are attested: ያሜሪካን ኤምባሲ በስተቀኝዎ ነው. Add **በጣም** (very) before the adjective: እሱ በጣም ጥሩ ሐኪም ነው (He is a very good doctor)."
   ],
   "ex": [
    [
     "ኢትዮጵያ ትልቅ አገር ናት።",
     "ityop'iya tilliq ager nat — Ethiopia is a big country."
    ],
    [
     "ሴቷ ቆንጆ ናት።",
     "setwa konjo nat — The woman is beautiful."
    ],
    [
     "አባትሽ ረጅም ነው።",
     "abatish rejim new — Your father is tall. (said to a woman)"
    ],
    [
     "መጽሐፎቼ አዲስ ናቸው።",
     "mets'hafoche addis nachew — My books are new."
    ],
    [
     "ሴቷ ወጣት አይደለችም።",
     "setwa wetat aydelechim — The woman is not young."
    ],
    [
     "ያሜሪካን ኤምባሲ በስተቀኝዎ ነው።",
     "yamerikan embasi besteqenyiwo new — The American Embassy is on your right."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: Ethiopia is a big country.",
     [
      "ኢትዮጵያ ትልቅ አገር ናት።"
     ]
    ],
    [
     "Say in Amharic, using ናት: The woman is beautiful.",
     [
      "ሴቷ ቆንጆ ናት።"
     ]
    ],
    [
     "Say in Amharic, using ነች: The woman is young.",
     [
      "ሴቷ ወጣት ነች።"
     ]
    ],
    [
     "Say in Amharic: He is not young.",
     [
      "ወጣት አይደለም።"
     ]
    ],
    [
     "Say in Amharic: My books are new.",
     [
      "መጽሐፎቼ አዲስ ናቸው።"
     ]
    ],
    [
     "Say in Amharic: It's nearby.",
     [
      "ቅርብ ነው።"
     ]
    ]
   ],
   "mistake": [
    "ሴቷ ቆንጆ ነው።",
    "ሴቷ ቆንጆ ናት።",
    "When the subject is a woman, “is” takes the feminine form ናት or ነች, not ነው."
   ]
  },
  "dialogue": {
   "title": "ደህና ሆቴል የት አለ? Finding a hotel",
   "lines": [
    [
     "A",
     "እባክዎ፣ ደህና ሆቴል የት አለ?",
     "ebakwo, dehna hotel yet ale? — Excuse me, where is a good hotel?"
    ],
    [
     "B",
     "ሆቴሉ እዚያ ነው።",
     "hotelu iziya new — The hotel is over there."
    ],
    [
     "A",
     "ሩቅ ነው?",
     "ruq new? — Is it far?"
    ],
    [
     "B",
     "አይ፣ ቅርብ ነው። በስተግራዎ ነው።",
     "ay, qirb new. bestegrawo new — No, it's nearby. It's on your left."
    ],
    [
     "A",
     "ሆቴሉ ጥሩ ነው?",
     "hotelu t'iru new? — Is the hotel good?"
    ],
    [
     "B",
     "በጣም ጥሩ ነው።",
     "betam t'iru new — It's very good."
    ],
    [
     "A",
     "አመሰግናለሁ።",
     "amesegnalehu — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Is the hotel far?",
     "a": [
      "No",
      "No, it's nearby"
     ]
    },
    {
     "q": "On which side is the hotel?",
     "a": [
      "On the left",
      "Left"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter from Ethiopia",
   "kind": "Letter",
   "paras": [
    [
     "ጤና ይስጥልኝ! ስሜ ጆን ነው። እኔ ከአውስትራልያ ነኝ።",
     "t'ena yist'illign! sime jon new. ine ke'awstralya negn — Hello! My name is John. I'm from Australia."
    ],
    [
     "ኢትዮጵያ ትልቅ አገር ናት። ሆቴሉ ቅርብ ነው። ሆቴሉ በጣም ጥሩ ነው።",
     "ityop'iya tilliq ager nat. hotelu qirb new. hotelu betam t'iru new — Ethiopia is a big country. The hotel is nearby. The hotel is very good."
    ],
    [
     "ቶም ሐኪም ነው። እሱ በጣም ጥሩ ሐኪም ነው። መኪናቸው ግን ጥሩ አይደለም።",
     "tom hakim new. issu betam t'iru hakim new. mekinachew gin t'iru aydelem — Tom is a doctor. He is a very good doctor. Their car, though, is not good."
    ]
   ],
   "qs": [
    {
     "q": "Where is John from?",
     "a": [
      "Australia",
      "From Australia"
     ]
    },
    {
     "q": "What is Tom's job?",
     "a": [
      "He is a doctor",
      "Doctor"
     ]
    },
    {
     "q": "What is not good?",
     "a": [
      "Their car",
      "The car"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short postcard home from a trip. Say who you are and where you are from, describe the country and your hotel, say where the hotel is, and describe one person and one thing that is not good.",
   "sub": "A good answer uses adjective + noun order, ነው for a man or thing, ናት / ነች for a woman or a country, ቅርብ ነው for place, and one negative with አይደለም.",
   "use": [
    "ቆንጆ",
    "ቅርብ",
    "ናት"
   ],
   "model": [
    "ጤና ይስጥልኝ! ስሜ ጆን ነው። እኔ ከአውስትራልያ ነኝ። ኢትዮጵያ ትልቅ አገር ናት። ሆቴሉ ቅርብ ነው። ሴቷ ቆንጆ ናት። መኪናቸው ጥሩ አይደለም።",
    "The model keeps the adjective before the noun, switches between ነው and ናት by gender, and ends with a negative."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ብሏል, ተናግሯል: reporting what someone said",
  "goal": "Report what an organisation or a person said, using ብሏል, ተናግሯል and an እንደ- clause.",
  "can": [
   "Report a statement and close it with ብሏል or ተናግሯል / ተናግረዋል",
   "Use እንደሆነ and እንደሌለ for “that it is” and “that there is not”",
   "Name a source first with … እንደገለጸው"
  ],
  "words": [
   [
    "ብሏል",
    "(he / it) said",
    "v",
    "bilwal"
   ],
   [
    "ተናግሯል",
    "(he / it) said, stated",
    "v",
    "tenagrwal"
   ],
   [
    "ተናግረዋል",
    "(they / he, polite) said",
    "v",
    "tenagrewal"
   ],
   [
    "እንደሆነ",
    "that (it) is",
    "conj",
    "indehone"
   ],
   [
    "እንደሌለ",
    "that there is not",
    "conj",
    "indelele"
   ],
   [
    "እንደገለጸው",
    "as (he / it) stated, according to",
    "phrase",
    "indegelets'ew"
   ],
   [
    "ማስጠንቀቂያ",
    "warning",
    "n",
    "mast'enqeqiya"
   ],
   [
    "ማዕከል",
    "centre",
    "n",
    "ma'ikel"
   ],
   [
    "ምልክት",
    "sign, indication",
    "n",
    "milkit"
   ],
   [
    "ጉዳቶች",
    "damages, injuries",
    "n",
    "gudatoch"
   ],
   [
    "ሥጋት",
    "threat, worry",
    "n",
    "sigat"
   ],
   [
    "ጠቅሳለች",
    "she mentioned, she stated",
    "v",
    "t'eqsalech"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said",
   "summary": "End the reported words with ብሏል “said”: ፖሊስ አስከሬኑ ለአንድ ቀን ያህል የቆየ ይመስላል ብሏል (Police said that the body appeared to have been there for about a day).",
   "body": [
    "Amharic is verb-final (SOV), so in reported speech the statement comes first and the verb of saying comes last. The commonest closing verb is **ብሏል** “(he / it) said”: ፖሊስ አስከሬኑ ለአንድ ቀን ያህል የቆየ ይመስላል **ብሏል** (Police said that the body appeared to have been there for about a day). The reported verb keeps its own tense: … የሶላር ሲስተሙ በፀሐይ ዙሪያ ይዘዋወራል ብሏል (… said that the Solar System moved around the Sun).",
    "With **ተናገረ** “speak, say”, the reported clause is usually marked with **እንደ-** “that”: የዩኤስ የባህር ኃይልም ክስተቱን እየመረመሩ **እንደሆነ ተናግረዋል** (The US Navy also said they were investigating the incident). For “that there is no …” the attested form is **እንደሌለ**: … የሱናሚ ምልክት እንደሌለ ተናግሯል (… said that there was no tsunami indication).",
    "The ending of the saying verb shows who spoke: **ተናግሯል** for he or an organisation, **ተናግረዋል** for “they” (here the Navy, treated as plural), and **ጠቅሳለች** “she mentioned” for a woman: ዳንዬል ላንታኝ … ስርጭቱ በሰላም ጠባቂዎች የተከሰተ ሊሆን እንደሚችል ጠቅሳለች.",
    "To name the source at the start instead, use **… እንደገለጸው** “as … stated”: የብሔራዊ አውሎ ነፋሳት ማዕከል (NHC) **እንደገለጸው** በዚህ ጊዜ ጄሪ ለመሬት ሥጋት የለውም (The National Hurricane Center says that at this point Jerry poses no threat to land)."
   ],
   "ex": [
    [
     "የዩኤስ የባህር ኃይልም ክስተቱን እየመረመሩ እንደሆነ ተናግረዋል።",
     "yeyu'es yebahir haylim kistetun iyemeremeru indehone tenagrewal — The US Navy also said they were investigating the incident."
    ],
    [
     "እንዲሁም የፓስፊክ ሱናሚ ማስጠንቀቂያ ማዕከል የሱናሚ ምልክት እንደሌለ ተናግሯል።",
     "indihum yepasifik sunami mast'enqeqiya ma'ikel yesunami milkit indelele tenagrwal — Also the Pacific Tsunami Warning Center said that there was no tsunami indication."
    ],
    [
     "ፖሊስ አስከሬኑ ለአንድ ቀን ያህል የቆየ ይመስላል ብሏል።",
     "polis askerenu le'and qen yahil yeqoye yimeslal bilwal — Police said that the body appeared to have been there for about a day."
    ],
    [
     "ከሺዎች ዓመታት በፊት አርስጥሮኮስ የተባለ አንድ ሰው የሶላር ሲስተሙ በፀሐይ ዙሪያ ይዘዋወራል ብሏል።",
     "keshiwoch ametat befit arist'irokos yetebale and sew yesolar sistemu bets'ehay zuriya yizewawral bilwal — Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "የብሔራዊ አውሎ ነፋሳት ማዕከል (NHC) እንደገለጸው በዚህ ጊዜ ጄሪ ለመሬት ሥጋት የለውም።",
     "yebiherawi awlo nefasat ma'ikel (NHC) indegelets'ew bezih gize jeri lemeret sigat yelewim — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: The US Navy also said they were investigating the incident.",
     [
      "የዩኤስ የባህር ኃይልም ክስተቱን እየመረመሩ እንደሆነ ተናግረዋል።"
     ]
    ],
    [
     "Say in Amharic: Police said that the body appeared to have been there for about a day.",
     [
      "ፖሊስ አስከሬኑ ለአንድ ቀን ያህል የቆየ ይመስላል ብሏል።"
     ]
    ],
    [
     "Say in Amharic: Also the Pacific Tsunami Warning Center said that there was no tsunami indication.",
     [
      "እንዲሁም የፓስፊክ ሱናሚ ማስጠንቀቂያ ማዕከል የሱናሚ ምልክት እንደሌለ ተናግሯል።"
     ]
    ],
    [
     "Say in Amharic: The Northern Marianas emergency management office said that there were no damages reported in the nation.",
     [
      "የሰሜን ማሪያናስ ድንገተኛ አደጋዎች ማኔጅመንት ጽሕፈት ቤት፣ በሃገሪቱ ውስጥ ሪፖርት የተደረጉ ጉዳቶች የሉም ብሏል።"
     ]
    ],
    [
     "Say in Amharic: Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun.",
     [
      "ከሺዎች ዓመታት በፊት አርስጥሮኮስ የተባለ አንድ ሰው የሶላር ሲስተሙ በፀሐይ ዙሪያ ይዘዋወራል ብሏል።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The day's news",
   "lines": [
    [
     "A",
     "ዛሬ ምን ሆነ?",
     "zare min hone? — What happened today?"
    ],
    [
     "B",
     "የብሔራዊ አውሎ ነፋሳት ማዕከል (NHC) እንደገለጸው በዚህ ጊዜ ጄሪ ለመሬት ሥጋት የለውም።",
     "yebiherawi awlo nefasat ma'ikel (NHC) indegelets'ew bezih gize jeri lemeret sigat yelewim — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "A",
     "ልክ ነው?",
     "lik new? — Is that right?"
    ],
    [
     "B",
     "እንዲሁም የፓስፊክ ሱናሚ ማስጠንቀቂያ ማዕከል የሱናሚ ምልክት እንደሌለ ተናግሯል።",
     "indihum yepasifik sunami mast'enqeqiya ma'ikel yesunami milkit indelele tenagrwal — Also the Pacific Tsunami Warning Center said that there was no tsunami indication."
    ],
    [
     "A",
     "ጉዳት አለ?",
     "gudat ale? — Is there any damage?"
    ],
    [
     "B",
     "የሰሜን ማሪያናስ ድንገተኛ አደጋዎች ማኔጅመንት ጽሕፈት ቤት፣ በሃገሪቱ ውስጥ ሪፖርት የተደረጉ ጉዳቶች የሉም ብሏል።",
     "yesemen mariyanas dingetegna adegawoch manejment ts'ihfet bet, behageritu wist' riport yetederegu gudatoch yelum bilwal — The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "A",
     "በጣም ጥሩ ነው።",
     "betam t'iru new — That's very good."
    ]
   ],
   "qs": [
    {
     "q": "What did the Pacific Tsunami Warning Center say?",
     "a": [
      "There was no tsunami indication",
      "No sign of a tsunami"
     ]
    },
    {
     "q": "Were any damages reported in the Northern Marianas?",
     "a": [
      "No",
      "No damages were reported"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news summary (80–100 words) for a friend about a storm. Report what at least three different organisations or people said, naming each source, and finish with your own one-line reaction.",
   "sub": "A good answer names each source, uses እንደገለጸው once, closes other reports with ተናግሯል or ብሏል, and uses እንደሌለ or እንደሆነ for “that …”.",
   "use": [
    "እንደገለጸው",
    "ተናግሯል",
    "ብሏል"
   ],
   "model": [
    "ሰላም! ትናንት ማታ በከተማው ውስጥ ትልቅ አውሎ ነፋስ ነበር። የአየር ትንበያ ማዕከሉ እንደገለጸው፣ ከባድ ዝናብ እና ኃይለኛ ነፋስ የጀመረው ከምሽቱ ሁለት ሰዓት ላይ ነው። ማዕከሉ ዛሬ ነፋሱ እየተዳከመ እንደሆነ አስታውቋል። ፖሊስ በሰው ላይ የደረሰ ጉዳት እንደሌለ ተናግሯል። ነገር ግን ሁለት ትላልቅ ዛፎች ስለወደቁ ዋናው መንገድ እስከ ነገ ድረስ ዝግ ነው ብሏል። የከተማው አስተዳደር ደግሞ ጎርፍ ሊኖር ስለሚችል ሰዎች ወደ ወንዙ እንዳይሄዱ ጠይቋል። ትምህርት ቤቱ ዛሬ ትምህርት የለም፣ ነገ ግን እንደገና ይጀምራል ብሏል። አንድ ጎረቤቴም «እንደዚህ ያለ ነፋስ አይቼ አላውቅም» ብሏል። እኔ ግን ማንም ሰው ስላልተጎዳ በጣም ደስ ብሎኛል።",
    "The model varies the reporting frame: source first with እንደገለጸው, then እንደሌለ … ተናግሯል, then a statement closed by ብሏል."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ካወቁ, ከፈሩ: real conditions",
  "goal": "Give advice and predictions with a real “if” clause formed with ከ- and the past verb.",
  "can": [
   "Form “if” with ከ- + past verb: ከፈሩ, ከጎበኙ, ካዩት",
   "Recognise the merged form ካ- in ካወቁ",
   "Use ከሆነ “if it is” and a one-word condition such as ከተረጋገጠ"
  ],
  "words": [
   [
    "ከፈሩ",
    "if you (polite) are afraid",
    "v",
    "keferu"
   ],
   [
    "ካወቁ",
    "if you (polite) know",
    "v",
    "kawequ"
   ],
   [
    "ከጎበኙ",
    "if you (polite) visit",
    "v",
    "kegobenyu"
   ],
   [
    "ካዩት",
    "if you (polite) have seen it",
    "v",
    "kayut"
   ],
   [
    "ከሆነ",
    "if it is",
    "v",
    "kehone"
   ],
   [
    "ከተረጋገጠ",
    "if (it is) confirmed",
    "v",
    "keteregaget'e"
   ],
   [
    "የቧንቧ ውሃ",
    "tap water",
    "phrase",
    "yebwanbwa wiha"
   ],
   [
    "የታሸገ ውሃ",
    "bottled water",
    "phrase",
    "yetashege wiha"
   ],
   [
    "ፍጹም",
    "perfectly, completely",
    "adv",
    "fits'um"
   ],
   [
    "ቀላል",
    "easy",
    "adj",
    "qelal"
   ],
   [
    "ፖርቹጋልኛ",
    "Portuguese (language)",
    "n",
    "porchugalgna"
   ],
   [
    "ይቀልዎታል",
    "it will be easier for you (polite)",
    "v",
    "yiqelwotal"
   ],
   [
    "ያገኛሉ",
    "you (polite) will find, experience",
    "v",
    "yagenyalu"
   ]
  ],
  "grammar": {
   "title": "Real conditions with ከ-",
   "summary": "Put ከ- in front of the past verb for “if”: የሮማንስ ቋንቋን ካወቁ ፖርቹጋልኛ ለመማር ይቀልዎታል (if you know a Romance language, it will be easier for you to learn Portuguese).",
   "body": [
    "For an “if” that can really happen, Amharic attaches **ከ-** to the front of the past form of the verb, and the “if” clause comes first. **ከፈሩ** is ከ- + ፈሩ “you (polite) feared”: … ነገር ግን **ከፈሩ** የታሸገ ውሃ ለማግኘት ቀላል ነው (… but bottled water is easy to find if you are fearful).",
    "When the verb begins with አ-, ከ- and አ- merge into **ካ-**: **ካወቁ** “if you know” in መናገር ባያስፈልግም የሮማንስ ቋንቋን **ካወቁ** ፖርቹጋልኛ ለመማር ይቀልዎታል, and **ካዩት** “if you have seen it” in ናሽናል ትሬዠር የሚለውን ፊልም **ካዩት**፣ …",
    "The main clause follows, usually in the present-future: የአርክቲክ ወይም አንታርቲካ አካባቢዎችን በክረምት **ከጎበኙ** ዋልታዊ ምሽቶችን **ያገኛሉ** (If you visit the Arctic or Antarctic areas in the winter you will experience the polar night). For “you may …”, the attested pattern is ሊ- … ይችላሉ: ካዩት፣ … ሊያስቡ ይችላሉ.",
    "These examples address the reader politely: the -u ending on ፈሩ, ጎበኙ and the -wo- in **ይቀልዎታል** belong to the polite እርስዎ “you”. With a noun or adjective, use **ከሆነ** “if it is”: የበለጠ ጀብዱ የሚሰማዎት ከሆነ … (If you're feeling more adventurous …). A condition can also be a single word, as in **ከተረጋገጠ**፣ … (If confirmed, …)."
   ],
   "ex": [
    [
     "የአካባቢው የቧንቧ ውሃ ለመጠጣት ፍጹም ደህና ነው፣ ነገር ግን ከፈሩ የታሸገ ውሃ ለማግኘት ቀላል ነው።",
     "ye'akababiw yebwanbwa wiha lemet'et'at fits'um dehna new, neger gin keferu yetashege wiha lemagignet qelal new — The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful."
    ],
    [
     "መናገር ባያስፈልግም የሮማንስ ቋንቋን ካወቁ ፖርቹጋልኛ ለመማር ይቀልዎታል።",
     "menager bayasfeligim yeromans qwanqwan kawequ porchugalgna lemamar yiqelwotal — Needless to say, if you know a Romance language, it will be easier for you to learn Portuguese."
    ],
    [
     "የአርክቲክ ወይም አንታርቲካ አካባቢዎችን በክረምት ከጎበኙ ዋልታዊ ምሽቶችን ያገኛሉ፣ ይህ ፀሃይ ከአድማሱ በላይ አትወጣም ማለት ነው።",
     "ye'arktik weyim antartika akababiwochin bekiremt kegobenyu waltawi mishitochin yagenyalu, yih ts'ehay ke'admasu belay atwet'am malet new — If you visit the Arctic or Antarctic areas in the winter you will experience the polar night, which means that the sun doesn't rise above the horizon."
    ],
    [
     "ናሽናል ትሬዠር የሚለውን ፊልም ካዩት፣ በነፃነት አዋጁ ጀርባ የሀብት ካርታ እንደተፃፈ ሊያስቡ ይችላሉ።",
     "nashinal trezher yemilewin film kayut, bents'anet awaju jerba yehabt karta indets'afe liyasbu yichilalu — If you have watched the movie National Treasure, you may think a treasure map was written on the back of the Declaration of Independence."
    ],
    [
     "ከተረጋገጠ፣ ግኝቱ ለአሌን ለስምንት ዓመት የሙሳ ፍለጋን ያጠናቅቃል።",
     "keteregaget'e, ginyitu le'alen lesimint amet yemusa filegan yat'enaqiqal — If confirmed, the find completes Allen's eight-year search for the Musashi."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: Needless to say, if you know a Romance language, it will be easier for you to learn Portuguese.",
     [
      "መናገር ባያስፈልግም የሮማንስ ቋንቋን ካወቁ ፖርቹጋልኛ ለመማር ይቀልዎታል።"
     ]
    ],
    [
     "Say in Amharic: The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful.",
     [
      "የአካባቢው የቧንቧ ውሃ ለመጠጣት ፍጹም ደህና ነው፣ ነገር ግን ከፈሩ የታሸገ ውሃ ለማግኘት ቀላል ነው።"
     ]
    ],
    [
     "Say in Amharic: If you visit the Arctic or Antarctic areas in the winter you will experience the polar night, which means that the sun doesn't rise above the horizon.",
     [
      "የአርክቲክ ወይም አንታርቲካ አካባቢዎችን በክረምት ከጎበኙ ዋልታዊ ምሽቶችን ያገኛሉ፣ ይህ ፀሃይ ከአድማሱ በላይ አትወጣም ማለት ነው።"
     ]
    ],
    [
     "Say in Amharic: If confirmed, the find completes Allen's eight-year search for the Musashi.",
     [
      "ከተረጋገጠ፣ ግኝቱ ለአሌን ለስምንት ዓመት የሙሳ ፍለጋን ያጠናቅቃል።"
     ]
    ],
    [
     "Give the one Amharic word for “if you (polite) know”.",
     [
      "ካወቁ"
     ]
    ],
    [
     "Give the one Amharic word for “if you (polite) are afraid”.",
     [
      "ከፈሩ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice before a trip",
   "lines": [
    [
     "A",
     "ጤና ይስጥልኝ! የአካባቢው የቧንቧ ውሃ ለመጠጣት ፍጹም ደህና ነው?",
     "t'ena yist'illign! ye'akababiw yebwanbwa wiha lemet'et'at fits'um dehna new? — Hello! Is the local tap water perfectly safe to drink?"
    ],
    [
     "B",
     "የአካባቢው የቧንቧ ውሃ ለመጠጣት ፍጹም ደህና ነው፣ ነገር ግን ከፈሩ የታሸገ ውሃ ለማግኘት ቀላል ነው።",
     "ye'akababiw yebwanbwa wiha lemet'et'at fits'um dehna new, neger gin keferu yetashege wiha lemagignet qelal new — The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful."
    ],
    [
     "A",
     "በጣም ጥሩ ነው። ፖርቹጋልኛ መማር እፈልጋለሁ።",
     "betam t'iru new. porchugalgna memar ifelligalehu — Very good. I want to learn Portuguese."
    ],
    [
     "B",
     "መናገር ባያስፈልግም የሮማንስ ቋንቋን ካወቁ ፖርቹጋልኛ ለመማር ይቀልዎታል።",
     "menager bayasfeligim yeromans qwanqwan kawequ porchugalgna lemamar yiqelwotal — Needless to say, if you know a Romance language, it will be easier for you to learn Portuguese."
    ],
    [
     "A",
     "እሞክራለሁ። አመሰግናለሁ።",
     "imokralehu. amesegnalehu — I will try. Thank you."
    ],
    [
     "B",
     "እኔም እማራለሁ።",
     "inem imaralehu — I will learn too."
    ]
   ],
   "qs": [
    {
     "q": "Is the local tap water safe to drink?",
     "a": [
      "Yes",
      "Yes, perfectly safe"
     ]
    },
    {
     "q": "What makes learning Portuguese easier?",
     "a": [
      "Knowing a Romance language",
      "If you know a Romance language"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ለማግኘት, እንዲ-: purpose",
  "goal": "Say why something is done with ለ- + infinitive, and what you want someone else to do with እንድ- / እንዲ-.",
  "can": [
   "Form purpose phrases with ለ- + infinitive: ለመሄድ, ለማግኘት",
   "Say what something is used for: … ለመለዋወጥ ጥቅም ላይ ይውላሉ",
   "Use እንድትረዳህ, እንዲለብሱ for “(so) that someone does”"
  ],
  "words": [
   [
    "ለመሄድ",
    "(in order) to go",
    "v",
    "lemehed"
   ],
   [
    "ለማግኘት",
    "(in order) to get, to find",
    "v",
    "lemagignet"
   ],
   [
    "ለማካሄድ",
    "(in order) to carry out",
    "v",
    "lemakahed"
   ],
   [
    "ለመለዋወጥ",
    "(in order) to change, to exchange",
    "v",
    "lemelewawet'"
   ],
   [
    "ወሰነች",
    "she decided",
    "v",
    "wesenech"
   ],
   [
    "እንድትረዳህ",
    "that she help you (man)",
    "v",
    "indittredah"
   ],
   [
    "እንዲለብሱ",
    "that they wear",
    "v",
    "indilebsu"
   ],
   [
    "ይጠበቅባቸዋል",
    "they are required, it is expected of them",
    "v",
    "yit'ebeqbachewal"
   ],
   [
    "ምርጥ",
    "best",
    "adj",
    "mirt'"
   ],
   [
    "ዕይታዎች",
    "views",
    "n",
    "iyitawoch"
   ],
   [
    "ምርመራ",
    "investigation, inquiry",
    "n",
    "mirmera"
   ],
   [
    "ጥቅም ላይ ይውላሉ",
    "they are used",
    "phrase",
    "t'iqim lay yiwlalu"
   ]
  ],
  "grammar": {
   "title": "Purpose: in order to and so that",
   "summary": "Put ለ- before the infinitive for “in order to”: ምርመራ ለማካሄድ የምርመራ ቡድን ተቋቁሟል (An inquiry was established to investigate).",
   "body": [
    "The infinitive is the መ- form of the verb (መሄድ “to go”, መማር “to learn”). Put **ለ-** “for” in front of it and it means “in order to”: ለ- + መሄድ → **ለመሄድ**, as in ወደ ቤልጂየም **ለመሄድ** ወሰነች (She decided to move to Belgium).",
    "Because Amharic is verb-final, the purpose phrase comes before the main verb, and it can open the sentence, followed by a comma: የሆንግ ኮንግን ምርጥ ዕይታዎች **ለማግኘት**፣ ደሴቱን ትተው … ይሂዱ (To get the best views of Hong Kong, leave the island and head …). Another attested example: ምርመራ **ለማካሄድ** የምርመራ ቡድን ተቋቁሟል.",
    "ለ- + infinitive also says what a thing is used for, with **ጥቅም ላይ ይውላሉ** “they are used”: በአሁኑ ጊዜ ኮምፒተሮች ምስሎችን እና ቪዲዎችን **ለመለዋወጥ** ጥቅም ላይ ይውላሉ (Computers today are used to manipulate pictures and videos).",
    "When someone else is to do the action, use a verb with **እንድ- / እንዲ-** “that (someone) does”: እሷ **እንድትረዳህ** ትፈልጋለህ? (Do you want her to help you?). It also follows verbs of requiring: … ወንዶችም ጉልበቶቻቸውን የሚሸፍኑ ሱሪዎችን **እንዲለብሱ** ይጠበቅባቸዋል (… men are required to wear trousers covering the knees)."
   ],
   "ex": [
    [
     "ምርመራ ለማካሄድ የምርመራ ቡድን ተቋቁሟል፡፡",
     "mirmera lemakahed yemirmera budin teqwaqwimwal — An inquiry was established to investigate."
    ],
    [
     "ወደ ቤልጂየም ለመሄድ ወሰነች።",
     "wede beljiyem lemehed wesenech — She decided to move to Belgium."
    ],
    [
     "የሆንግ ኮንግን ምርጥ ዕይታዎች ለማግኘት፣ ደሴቱን ትተው ወደ ኮውሉን የውሃ ግንባር ተቃራኒ ይሂዱ።",
     "yehong kongin mirt' iyitawoch lemagignet, desetun tetew wede kowlun yewiha ginbar teqarani yihidu — To get the best views of Hong Kong, leave the island and head for the Kowloon waterfront opposite."
    ],
    [
     "በአሁኑ ጊዜ ኮምፒተሮች ምስሎችን እና ቪዲዎችን ለመለዋወጥ ጥቅም ላይ ይውላሉ።",
     "be'ahunu gize kompiteroch misilochin ina vidiwochin lemelewawet' t'iqim lay yiwlalu — Computers today are used to manipulate pictures and videos."
    ],
    [
     "እሷ እንድትረዳህ ትፈልጋለህ?",
     "isswa indittredah tifeligaleh? — Do you want her to help you?"
    ],
    [
     "በተመሳሳይ መንገድ ወንዶችም ጉልበቶቻቸውን የሚሸፍኑ ሱሪዎችን እንዲለብሱ ይጠበቅባቸዋል።",
     "betemesasay menged wendochim gulbetochachewin yemishefinu surriwochin indilebsu yit'ebeqbachewal — Along the same line, men are required to wear trousers covering the knees."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: She decided to move to Belgium.",
     [
      "ወደ ቤልጂየም ለመሄድ ወሰነች።"
     ]
    ],
    [
     "Say in Amharic: An inquiry was established to investigate.",
     [
      "ምርመራ ለማካሄድ የምርመራ ቡድን ተቋቁሟል፡፡",
      "ምርመራ ለማካሄድ የምርመራ ቡድን ተቋቁሟል።"
     ]
    ],
    [
     "Ask a man in Amharic: Do you want her to help you?",
     [
      "እሷ እንድትረዳህ ትፈልጋለህ?"
     ]
    ],
    [
     "Say in Amharic: Computers today are used to manipulate pictures and videos.",
     [
      "በአሁኑ ጊዜ ኮምፒተሮች ምስሎችን እና ቪዲዎችን ለመለዋወጥ ጥቅም ላይ ይውላሉ።"
     ]
    ],
    [
     "Say in Amharic: To get the best views of Hong Kong, leave the island and head for the Kowloon waterfront opposite.",
     [
      "የሆንግ ኮንግን ምርጥ ዕይታዎች ለማግኘት፣ ደሴቱን ትተው ወደ ኮውሉን የውሃ ግንባር ተቃራኒ ይሂዱ።"
     ]
    ],
    [
     "Give the one Amharic word for “in order to get”.",
     [
      "ለማግኘት"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why Belgium?",
   "lines": [
    [
     "A",
     "እሷ የት ናት?",
     "isswa yet nat? — Where is she?"
    ],
    [
     "B",
     "ወደ ቤልጂየም ለመሄድ ወሰነች።",
     "wede beljiyem lemehed wesenech — She decided to move to Belgium."
    ],
    [
     "A",
     "ለምን?",
     "lemin? — Why?"
    ],
    [
     "B",
     "ስራ ለማግኘት።",
     "sira lemagignet — To find work."
    ],
    [
     "A",
     "አንተስ? መሄድ ትፈልጋለህ?",
     "antes? mehed tifeligaleh? — And you? Do you want to go?"
    ],
    [
     "B",
     "እኔም መሄድ እፈልጋለሁ። ፈረንሳይኛን እየተማርኩ ነው።",
     "inem mehed ifelligalehu. feransayignan iyetemarku new — I want to go too. I'm learning French."
    ],
    [
     "A",
     "እሷ እንድትረዳህ ትፈልጋለህ?",
     "isswa indittredah tifeligaleh? — Do you want her to help you?"
    ],
    [
     "B",
     "ልክ ነው።",
     "lik new — That's right."
    ]
   ],
   "qs": [
    {
     "q": "Why did she go to Belgium?",
     "a": [
      "To find work",
      "For work"
     ]
    },
    {
     "q": "Which language is B learning?",
     "a": [
      "French"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ሲመጣ, ከዚያ በኋላ: telling events in order",
  "goal": "Narrate past events in order with ሲ- “when”, ከ… በፊት / በኋላ “before / after” and linkers such as ከዚያ በኋላ and በመጨረሻም.",
  "can": [
   "Use ሲ- for “when”: ሲመጣ, ሲወጣ",
   "Use ከ … በኋላ and ከ … በፊት with nouns and verbs",
   "Link steps with ከዚያ በኋላ, ቀስ በቀስ, በመጨረሻም"
  ],
  "words": [
   [
    "ሲመጣ",
    "when he came / comes",
    "v",
    "simet'a"
   ],
   [
    "ሲወጣ",
    "when it came out",
    "v",
    "siwet'a"
   ],
   [
    "ከዚያ በኋላ",
    "after that, then",
    "phrase",
    "keziya behwala"
   ],
   [
    "በመጨረሻም",
    "finally, in the end",
    "adv",
    "bemecheresham"
   ],
   [
    "ቀስ በቀስ",
    "gradually, little by little",
    "adv",
    "qes beqes"
   ],
   [
    "ከጨረሰ በኋላ",
    "after he finishes / finished",
    "phrase",
    "kecherese behwala"
   ],
   [
    "ወደቀ",
    "he fell",
    "v",
    "wedeqe"
   ],
   [
    "ተገንብቷል",
    "it was built",
    "v",
    "tegenbitwal"
   ],
   [
    "ተተኩ",
    "they were replaced",
    "v",
    "teteku"
   ],
   [
    "ተዋወቁ",
    "they were introduced",
    "v",
    "tewawequ"
   ],
   [
    "ጎማዎች",
    "wheels",
    "n",
    "gomawoch"
   ],
   [
    "ብረት",
    "iron, metal",
    "n",
    "biret"
   ],
   [
    "የእንጨት",
    "wooden, of wood",
    "adj",
    "ye'inchet"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "Use ሲ- for “when”: ባለሥልጣኑ ሲመጣ አፓርታማው ፈንድቷል (When the official arrived, the apartment exploded).",
   "body": [
    "**ሲ-** in front of the verb means “when, as”: **ሲመጣ** “when he came” in ባለሥልጣኑ ሲመጣ አፓርታማው ፈንድቷል, and **ሲወጣ** “when it came out” in ስለሆነም እርሳሱ ሲወጣ ለብዙ ሰዎች ጥሩ ጓደኛ ነበር (Thus, the pencil was a good friend to many people when it came out). The ሲ- clause comes first and the main event follows.",
    "For “after”, wrap the event in **ከ- … በኋላ**. With a noun: ፒኬ ጁንየር ከ2009ኙ ግራንድ ፕሪክስ **በኋላ** ተባሯል. With a verb, ከ- goes on the past verb: እንግሊዝ ዳኔላውን በድጋሚ **ከተቆጣጠረች በኋላ** የረጅም ጊዜ ሰላም አግኝታ ነበር; ትምህርቱን **ከጨረሰ በኋላ** … ይገባል.",
    "For “before”, use **ከ- … በፊት**: **ከ** ዘ ሲምፕሰንስ **በፊት** ሳይመን … ሠርቶ ነበር (Before The Simpsons Simon had worked …). With a verb the attested form is ከ- + verbal noun + በፊት: … ወደ መሬት **ከማረፉ** ከአስር ደቂቃዎች **በፊት** ተሰወረ (About ten minutes before it was due to land … it disappeared).",
    "To chain several events, use linkers: **ከዚያ በኋላ** “after that, then” in … ከብስክሌቱ ላይ ወደቀ **ከዚያ በኋላ** በአቻው ዣቪየር ዛያት ተመታ; **ቀስ በቀስ** “gradually” and **በመጨረሻም** “finally” in the reading text: **በመጨረሻም** የእንጨት ጎማዎች በብረት ተተኩ (Eventually, wooden wheels were replaced by iron wheels)."
   ],
   "ex": [
    [
     "ባለሥልጣኑ ሲመጣ አፓርታማው ፈንድቷል።",
     "baleslit'anu simet'a apartamaw fenditwal — When the official arrived, the apartment exploded."
    ],
    [
     "እንግሊዝ ዳኔላውን በድጋሚ ከተቆጣጠረች በኋላ የረጅም ጊዜ ሰላም አግኝታ ነበር።",
     "ingliz danelawin bedigami ketequat'at'erech behwala yerejim gize selam agnita neber — England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "ከ ዘ ሲምፕሰንስ በፊት ሳይመን በተለያዩ ቦታዎች በበርካታ ትርኢቶች ላይ ሠርቶ ነበር።",
     "ke ze simpsens befit saymen beteleyayu botawoch beberkata tir'itoch lay serto neber — Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "ሌንዝ በማማሟቂያ ዙሩ ላይ በነበረበት ጊዜ ከብስክሌቱ ላይ ወደቀ ከዚያ በኋላ በአቻው ዣቪየር ዛያት ተመታ።",
     "lenz bemamamwaqiya zuru lay beneberebet gize kebiskiletu lay wedeqe keziya behwala be'achaw zhaviyer zayat temeta — While on his warm-up lap, Lenz fell off his bike, and was then struck by fellow racer Xavier Zayat."
    ],
    [
     "በተለምዶ የዙፋኑ ወራሽ ትምህርቱን ከጨረሰ በኋላ በቀጥታ ወደ ጦር ኃይሉ ይገባል።",
     "betelemdo yezufanu werash timhirtun kecherese behwala beqet'ita wede t'or hayilu yigebal — Traditionally, the heir to the throne would go straight into the military after finishing school."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: When the official arrived, the apartment exploded.",
     [
      "ባለሥልጣኑ ሲመጣ አፓርታማው ፈንድቷል።"
     ]
    ],
    [
     "Say in Amharic: England had experienced a long period of peace after the reconquest of the Danelaw.",
     [
      "እንግሊዝ ዳኔላውን በድጋሚ ከተቆጣጠረች በኋላ የረጅም ጊዜ ሰላም አግኝታ ነበር።"
     ]
    ],
    [
     "Say in Amharic: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "ከ ዘ ሲምፕሰንስ በፊት ሳይመን በተለያዩ ቦታዎች በበርካታ ትርኢቶች ላይ ሠርቶ ነበር።"
     ]
    ],
    [
     "Say in Amharic: Eventually, wooden wheels were replaced by iron wheels.",
     [
      "በመጨረሻም የእንጨት ጎማዎች በብረት ተተኩ።"
     ]
    ],
    [
     "Say in Amharic: Thus, the pencil was a good friend to many people when it came out.",
     [
      "ስለሆነም እርሳሱ ሲወጣ ለብዙ ሰዎች ጥሩ ጓደኛ ነበር።"
     ]
    ],
    [
     "Give the Amharic phrase for “after that, then”.",
     [
      "ከዚያ በኋላ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An accident at the race",
   "lines": [
    [
     "A",
     "ትናንት ምን ሆነ?",
     "tinant min hone? — What happened yesterday?"
    ],
    [
     "B",
     "ሌንዝ በማማሟቂያ ዙሩ ላይ በነበረበት ጊዜ ከብስክሌቱ ላይ ወደቀ ከዚያ በኋላ በአቻው ዣቪየር ዛያት ተመታ።",
     "lenz bemamamwaqiya zuru lay beneberebet gize kebiskiletu lay wedeqe keziya behwala be'achaw zhaviyer zayat temeta — While on his warm-up lap, Lenz fell off his bike, and was then struck by fellow racer Xavier Zayat."
    ],
    [
     "A",
     "ከዚያ በኋላ ምን ሆነ?",
     "keziya behwala min hone? — What happened after that?"
    ],
    [
     "B",
     "ወዲያውኑ በሕክምናው የሕክምና ባልደረቦች ተገኝቶ ወደ አንድ የአከባቢ ሆስፒታል ተወስዶ በኋላ ሞተ።",
     "wediyawnu behikminaw yehikmina baldereboch tegenyito wede and ye'akebabi hospital tewesdo behwala mote — He was immediately attended to by the medical staff and taken to a local hospital, where he later died."
    ],
    [
     "A",
     "ዛያት ደህና ነው?",
     "zayat dehna new? — Is Zayat all right?"
    ],
    [
     "B",
     "በአደጋው ውስጥ ዛያት አልተጎዳም።",
     "be'adegaw wist' zayat altegodam — Zayat was unhurt in the accident."
    ],
    [
     "A",
     "በውነት ያስፈራል።",
     "bewnet yasferal — It's truly frightening."
    ]
   ],
   "qs": [
    {
     "q": "What happened to Lenz first?",
     "a": [
      "He fell off his bike",
      "He fell"
     ]
    },
    {
     "q": "Was Zayat hurt?",
     "a": [
      "No",
      "No, he was unhurt"
     ]
    }
   ]
  },
  "text": {
   "title": "From wagonways to iron rails",
   "kind": "Article",
   "paras": [
    [
     "በ 16 ኛው ክፍለዘመን መጀመሪያ ዋገንዌይስ በእንግሊዝ ተገንብቷል። ትራኮቹን በቦታው ለማቆየት መስቀለኞቹ ገና ቀደም ብለው አስተዋውቀዋል።",
     "be 16 gnaw kiflezemen mejemerya wagenweys be'ingliz tegenbitwal. trakochun bebotaw lemaqoyet mesqelegnochu gena qedem bilew astewawqewal — Wagonways were built in England as early as the 16th century. Crossties were introduced fairly early to hold the tracks in place."
    ],
    [
     "ቀስ በቀስ ግን ትራኮች ከላይ የብረት ማዕድን ቢኖራቸው የበለጠ ውጤታማ እንደሚሆኑ መገንዘብ ተቻለ። ይህ የተለመደ ተግባር ሆነ ፣ ግን ብረት በሠረገላዎቹ የእንጨት ጎማዎች ላይ የበለጠ የጉዳት ምክንያት ሆኗል።",
     "qes beqes gin trakoch kelay yebiret ma'idin binorachew yebelet'e wit'etama indemihonu megenzeb techale. yih yeteleme'de tegbar hone, gin biret besereglawochu ye'inchet gomawoch lay yebelet'e yegudat miknyat hogwal — Gradually, however, it was realised that tracks would be more efficient with iron on top. This became common practice, but the iron caused more wear on the wooden wheels of the wagons."
    ],
    [
     "በመጨረሻም የእንጨት ጎማዎች በብረት ተተኩ። በ1767፣ የመጀመሪያዎቹ ሙሉ በሙሉ ብረት የሆኑ ሃዲዶች ተዋወቁ።",
     "bemecheresham ye'inchet gomawoch bebiret teteku. be1767, yemejemeriyawochu mulu bemulu biret yehonu hadidoch tewawequ — Eventually, wooden wheels were replaced by iron wheels. In 1767, the first full-iron rails were introduced."
    ]
   ],
   "qs": [
    {
     "q": "Where were the first wagonways built?",
     "a": [
      "In England",
      "England"
     ]
    },
    {
     "q": "What replaced the wooden wheels?",
     "a": [
      "Iron wheels",
      "Iron"
     ]
    },
    {
     "q": "When were the first full-iron rails introduced?",
     "a": [
      "In 1767",
      "1767"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "በመጠቀም, ከዚያም: describing processes",
  "goal": "Describe a process or procedure step by step with the present-future, በመ- “by doing”, ከዚያም “and then” and -ና linking.",
  "can": [
   "Use በመ- + verb for means and earlier steps: በመጠቀም, በመፈተግ",
   "Order steps with በመጀመሪያ, ከዚያም, ከ … በኋላ",
   "Join two steps with -ና: ይጥልና … ይፈርማል"
  ],
  "words": [
   [
    "በመጠቀም",
    "by using, using",
    "v",
    "bemet'eqem"
   ],
   [
    "በመፈተግ",
    "by swirling / rubbing together",
    "v",
    "bemefeteg"
   ],
   [
    "ከዚያም",
    "and then",
    "adv",
    "keziyam"
   ],
   [
    "በመጀመሪያ",
    "first, firstly",
    "adv",
    "bemejemerya"
   ],
   [
    "ካረጋገጡ በኋላ",
    "after they verify",
    "phrase",
    "karegaget'u behwala"
   ],
   [
    "ይጥልና",
    "he drops … and",
    "v",
    "yit'ilina"
   ],
   [
    "ይፈርማል",
    "he signs",
    "v",
    "yiferimal"
   ],
   [
    "ይቆጠራሉ",
    "they are counted",
    "v",
    "yiqot'eralu"
   ],
   [
    "ይባላሉ",
    "they are called",
    "v",
    "yibalalu"
   ],
   [
    "ይወጣል",
    "it goes out, it leaves",
    "v",
    "yiwet'al"
   ],
   [
    "ይመለሳል",
    "it comes back, it returns",
    "v",
    "yimelesal"
   ],
   [
    "ደም",
    "blood",
    "n",
    "dem"
   ],
   [
    "ልብ",
    "heart",
    "n",
    "lib"
   ],
   [
    "ሂደቱን",
    "the process (object)",
    "n",
    "hidetun"
   ]
  ],
  "grammar": {
   "title": "Describing processes and procedures",
   "summary": "Link steps with በመ- “by doing” and ከዚያም “then”: ሁለቱን ደረቅ ዱቄቶች አንድ ላይ በመፈተግ፣ ከዚያም በንጹህ እርጥብ እጆች ወደ ኳስ ይጫኗቸው (Swirl the two dry powders together and then, with clean wet hands, squeeze them into a ball).",
   "body": [
    "A process that always happens the same way is told in the present-future: ደም አርተሪ በሚባሉ ትቦዎች ከልብ **ይወጣል** እና ቬን በሚባሉ ትቦዎች ወደ ልብ **ይመለሳል** (Blood goes away from the heart in tubes called arteries and comes back to the heart in tubes called veins). Naming parts uses **ይባላሉ** “they are called”: ትንንሾቹ ትቦዎች ካፒላሪ ይባላሉ.",
    "**በ-** in front of the infinitive (**በመ-**) means “by / while doing” and gives the means or an earlier step: ሙዚቃ ብዙ ጊዜ የተራቀቁ ኮምፒውተሮችን **በመጠቀም** ይቀዳል (Music is often recorded using sophisticated computers); ሁለቱን ደረቅ ዱቄቶች አንድ ላይ **በመፈተግ**፣ ከዚያም … ይጫኗቸው.",
    "Order the steps with **በመጀመሪያ** “first”, **ከዚያም** “and then” and **ከ- … በኋላ** “after”: ባለሥልጣናት የመራጩን ማንነት **ካረጋገጡ በኋላ** መራጩ ፖስታውን … ይጥልና … ይፈርማል. Inside one sentence, **-ና** on the first verb joins two steps in order: **ይጥልና** “drops … and” then **ይፈርማል** “signs”.",
    "A required step uses the infinitive + **አለበት** “must”: **በመጀመሪያ**፣ ለአምፖሉ ማጥፊያ እና ማብሪያው መጥፋት አለበት ወይም ገመዱ መቋረጥ አለበት (First, the switch for the light fixture needs to be turned off or the cable disconnected). Steps done to things often take the passive, as in the reading: … በበጎ ፈቃደኞች **ይቆጠራሉ** (… are counted by volunteers)."
   ],
   "ex": [
    [
     "ደም አርተሪ በሚባሉ ትቦዎች ከልብ ይወጣል እና ቬን በሚባሉ ትቦዎች ወደ ልብ ይመለሳል።",
     "dem arteri bemibalu tibowoch kelib yiwet'al ina ven bemibalu tibowoch wede lib yimelesal — Blood goes away from the heart in tubes called arteries and comes back to the heart in tubes called veins."
    ],
    [
     "ሁለቱን ደረቅ ዱቄቶች አንድ ላይ በመፈተግ፣ ከዚያም በንጹህ እርጥብ እጆች ወደ ኳስ ይጫኗቸው።",
     "huletun dereq duqetoch and lay bemefeteg, keziyam bents'uh irt'ib ijoch wede kwas yich'anwachew — Swirl the two dry powders together and then, with clean wet hands, squeeze them into a ball."
    ],
    [
     "ባለሥልጣናት የመራጩን ማንነት ካረጋገጡ በኋላ መራጩ ፖስታውን ወደ መስጫ ሳጥኑ ውስጥ ይጥልና የምርጫውን ዝርዝር ይፈርማል።",
     "baleslit'anat yemerach'un manenet karegaget'u behwala merach'u postawin wede mesich'a sat'inu wist' yit'ilina yemirch'awin zirzir yiferimal — After officials verify the voter's identity, the voter drops the envelope into the ballot box and signs the voting roll."
    ],
    [
     "በመጀመሪያ፣ ለአምፖሉ ማጥፊያ እና ማብሪያው መጥፋት አለበት ወይም ገመዱ መቋረጥ አለበት።",
     "bemejemerya, le'ampolu mat'fiya ina mabriyaw met'fat allebet weyim gemedu meqwaret' allebet — First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "ድምፆችን ለማስኬድ እና አንድ ላይ ለማቀላቀል ሙዚቃ ብዙ ጊዜ የተራቀቁ ኮምፒውተሮችን በመጠቀም ይቀዳል።",
     "dimts'ochin lemasked ina and lay lemaqelaqel muzika bizu gize yeteraqequ kompyuterochin bemet'eqem yiqedal — Music is often recorded using sophisticated computers to process and mix sounds together."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: Blood goes away from the heart in tubes called arteries and comes back to the heart in tubes called veins.",
     [
      "ደም አርተሪ በሚባሉ ትቦዎች ከልብ ይወጣል እና ቬን በሚባሉ ትቦዎች ወደ ልብ ይመለሳል።"
     ]
    ],
    [
     "Say in Amharic: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "በመጀመሪያ፣ ለአምፖሉ ማጥፊያ እና ማብሪያው መጥፋት አለበት ወይም ገመዱ መቋረጥ አለበት።"
     ]
    ],
    [
     "Say in Amharic: Music is often recorded using sophisticated computers to process and mix sounds together.",
     [
      "ድምፆችን ለማስኬድ እና አንድ ላይ ለማቀላቀል ሙዚቃ ብዙ ጊዜ የተራቀቁ ኮምፒውተሮችን በመጠቀም ይቀዳል።"
     ]
    ],
    [
     "Say in Amharic: The smallest tubes are called capillaries.",
     [
      "ትንንሾቹ ትቦዎች ካፒላሪ ይባላሉ።"
     ]
    ],
    [
     "Give the one Amharic word for “by using”.",
     [
      "በመጠቀም"
     ]
    ],
    [
     "Give the one Amharic word for “and then” that introduces a later step.",
     [
      "ከዚያም"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the science class",
   "lines": [
    [
     "A",
     "ደም የት ይሄዳል?",
     "dem yet yihedal? — Where does blood go?"
    ],
    [
     "B",
     "ደም አርተሪ በሚባሉ ትቦዎች ከልብ ይወጣል እና ቬን በሚባሉ ትቦዎች ወደ ልብ ይመለሳል።",
     "dem arteri bemibalu tibowoch kelib yiwet'al ina ven bemibalu tibowoch wede lib yimelesal — Blood goes away from the heart in tubes called arteries and comes back to the heart in tubes called veins."
    ],
    [
     "A",
     "ትንንሾቹ ትቦዎች ምን ይባላሉ?",
     "tinnishochu tibowoch min yibalalu? — What are the smallest tubes called?"
    ],
    [
     "B",
     "ትንንሾቹ ትቦዎች ካፒላሪ ይባላሉ።",
     "tinnishochu tibowoch kapilari yibalalu — The smallest tubes are called capillaries."
    ],
    [
     "A",
     "ሙዚቃ እንዴት ይቀዳል?",
     "muzika indet yiqedal? — How is music recorded?"
    ],
    [
     "B",
     "ድምፆችን ለማስኬድ እና አንድ ላይ ለማቀላቀል ሙዚቃ ብዙ ጊዜ የተራቀቁ ኮምፒውተሮችን በመጠቀም ይቀዳል።",
     "dimts'ochin lemasked ina and lay lemaqelaqel muzika bizu gize yeteraqequ kompyuterochin bemet'eqem yiqedal — Music is often recorded using sophisticated computers to process and mix sounds together."
    ],
    [
     "A",
     "አመሰግናለሁ።",
     "amesegnalehu — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What are the tubes that carry blood away from the heart called?",
     "a": [
      "Arteries"
     ]
    },
    {
     "q": "What is used to record music?",
     "a": [
      "Sophisticated computers",
      "Computers"
     ]
    }
   ]
  },
  "text": {
   "title": "How France votes",
   "kind": "Article",
   "paras": [
    [
     "በፈረንሳይ ድምጽ መስጠት በተለምዶ ዝቅተኛ የቴክኖሎጂ ተሞክሮ ነበረው፥ መራጮች እራሳቸውን በዳስ ውስጥ ያገለሉ ፣ የመረጡትን እጩ የሚያመለክት ቀድሞ-የታተመ ወረቀት ወደ ፖስታ ውስጥ ያስገባሉ።",
     "beferensay dimts' mest'et betelemdo ziqitegna yeteknoloji temokro neberew: merach'och irasachewin bedas wist' yagelilu, yemeret'utin ich'u yemiyamelekit qedmo-yetatem werqet wede posta wist' yasgebalu — In France, voting has traditionally been a low-tech experience: voters isolate themselves in a booth and put a pre-printed sheet showing their chosen candidate into an envelope."
    ],
    [
     "ባለሥልጣናት የመራጩን ማንነት ካረጋገጡ በኋላ መራጩ ፖስታውን ወደ መስጫ ሳጥኑ ውስጥ ይጥልና የምርጫውን ዝርዝር ይፈርማል።",
     "baleslit'anat yemerach'un manenet karegaget'u behwala merach'u postawin wede mesich'a sat'inu wist' yit'ilina yemirch'awin zirzir yiferimal — After officials verify the voter's identity, the voter drops the envelope into the ballot box and signs the voting roll."
    ],
    [
     "እጩዎች እያንዳንዱን የሂደቱን ክፍል እንዲታዘቡ ተወካዮችን መላክ ይችላሉ። ምሽት ላይ ድምፆች የተወሰኑ አሰራሮችን በመከተል በከባድ ቁጥጥር በበጎ ፈቃደኞች ይቆጠራሉ።",
     "ich'uwoch iyandandun yehidetun kifil inditazebu tewekayochin melak yichilalu. mishit lay dimts'och yetewesenu aserarochin bemeketel bekebad qut't'ir bebego feqadegnoch yiqot'eralu — Candidates can send representatives to witness every part of the process. In the evening, votes are counted by volunteers under heavy supervision, following specific procedures."
    ]
   ],
   "qs": [
    {
     "q": "What do voters put into the envelope?",
     "a": [
      "A pre-printed sheet showing their candidate",
      "A pre-printed paper"
     ]
    },
    {
     "q": "What does the voter do after officials verify their identity?",
     "a": [
      "Drops the envelope in the ballot box and signs the roll",
      "Puts the envelope in the box and signs"
     ]
    },
    {
     "q": "Who counts the votes?",
     "a": [
      "Volunteers"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ያስከትላል, ስለ-: cause and effect",
  "goal": "Explain causes and results within and across sentences with ስለ- clauses, በ- … ምክንያት, ያስከትላል / ያመራል and ስለሆነም.",
  "can": [
   "Give a reason with a ስለ- verb: ስለማይቻል, ስለደረሰበት",
   "Use በ- … ምክንያት “because of” with a noun",
   "State results with ያስከትላል, ያመራል / ይመራል and ስለሆነም"
  ],
  "words": [
   [
    "ያስከትላል",
    "it causes, brings about",
    "v",
    "yaskeltilal"
   ],
   [
    "ያመራል",
    "it leads (to)",
    "v",
    "yamerral"
   ],
   [
    "ይመራል",
    "it leads (to)",
    "v",
    "yimerral"
   ],
   [
    "ስለማይቻል",
    "because it is not possible",
    "v",
    "silemayichal"
   ],
   [
    "ስለደረሰበት",
    "because it happened to him",
    "v",
    "silederesebet"
   ],
   [
    "ስለሆነም",
    "therefore, so",
    "conj",
    "silehonem"
   ],
   [
    "ሰርዘዋል",
    "they have cancelled",
    "v",
    "serzewal"
   ],
   [
    "ይሞታሉ",
    "they die",
    "v",
    "yimotalu"
   ],
   [
    "የትራፊክ ፍሰት",
    "traffic flow",
    "phrase",
    "yetrafik fiset"
   ],
   [
    "ለምሳሌ",
    "for example",
    "adv",
    "lemisale"
   ],
   [
    "ውጤት",
    "result, effect",
    "n",
    "wit'et"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Use a ስለ- verb for “because”: … መተንበይ ስለማይቻል የትራፊክ ፍሰትን ማጥናት ከባድ ነው (… studying traffic flow is difficult because driver behaviour cannot be predicted).",
   "body": [
    "A reason clause can be made with **ስለ-** joined to the verb; it comes before the result because Amharic is verb-final: … መቶ በመቶ በእርግጠኝነት መተንበይ **ስለማይቻል** የትራፊክ ፍሰትን ማጥናት ከባድ ነው. Another attested example: … ከመድረክ ከወደቀ በኋላ ጉዳት **ስለደረሰበት** ጉብኝቱን ሰርዘዋል (They have cancelled the tour after the lead singer was injured …).",
    "With a noun as the cause, use **በ- … ምክንያት** “because of”: በውኃ ውስጥ ባለው ከፍተኛ የመርዛማ ንጥረ ነገር **ምክንያት** ዓሦች ብዙውን ጊዜ ይሞታሉ (Fish often die because of the high concentrations of the toxin in the waters).",
    "To present the result as the verb, use **ያስከትላል** “causes” or **ያመራል / ይመራል** “leads”, with **ወደ** marking where it leads: የብዙ መኪና ባለቤት መሆን … ከፍተኛ የአደጋ አጋጣሚዎችን **ያስከትላል**፤ ይህም … ወደ መፍጠር **ያመራል**; ለምሳሌ፣ የሞተር መኪና በግድ **ወደ** መንገድ ልማት **ይመራል** ሊባል ይችላል.",
    "Across two clauses, open the result with **ስለሆነም** “therefore, so”: ሞዛሳሩስ የዘመኑ የአዳኞች ቁንጮ ነበር፣ **ስለሆነም** ከሌሎቹ ሞዛሳሩስ በስተቀር ምንም አይፈራም ነበር. **ይህም** “and this” picks up a whole previous clause as the cause of the next, as in the car example above."
   ],
   "ex": [
    [
     "እንደ አለመታደል ሆኖ የሹፌርን ባህሪ መቶ በመቶ በእርግጠኝነት መተንበይ ስለማይቻል የትራፊክ ፍሰትን ማጥናት ከባድ ነው።",
     "inde alemetadel hono yeshuferin bahri meto bemeto be'irgit'egninet metenbey silemayichal yetrafik fisetin mat'nat kebad new — Unfortunately, studying traffic flow is difficult because driver behaviour cannot be predicted with one-hundred percent certainty."
    ],
    [
     "በውኃ ውስጥ ባለው ከፍተኛ የመርዛማ ንጥረ ነገር ምክንያት ዓሦች ብዙውን ጊዜ ይሞታሉ።",
     "bewiha wist' balew kefitegna yemerzama nit'ire neger miknyat asoch bizuwin gize yimotalu — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "የብዙ መኪና ባለቤት መሆን እንዲሁ በመንገድ ላይ ከፍተኛ የአደጋ አጋጣሚዎችን ያስከትላል፤ ይህም ጉዳት የደረሰባቸውን አካላት ለመጠገን አዳዲስ ቴክኒኮችን ወደ መፍጠር ያመራል።",
     "yebizu mekina balebet mehon indihum bemenged lay kefitegna ye'adega agat'amiwochin yaskeltilal; yihim gudat yederesebachewin akalat lemet'egen adadis teknikochin wede meft'er yamerral — Mass car ownership also leads to a higher incidence of accidents on the roads, which leads to the invention of new techniques in healthcare for repairing damaged bodies."
    ],
    [
     "ሞዛሳሩስ የዘመኑ የአዳኞች ቁንጮ ነበር፣ ስለሆነም ከሌሎቹ ሞዛሳሩስ በስተቀር ምንም አይፈራም ነበር።",
     "mozasarus yezemenu ye'adagnoch qunch'o neber, silehonem keleloch mozasarus besteqer minim ayferam neber — Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs."
    ],
    [
     "መሪ ዘፋኙ ስቲቨን ታይለር ኦገስት 5 ላይ እየዘፈነ ከመድረክ ከወደቀ በኋላ ጉዳት ስለደረሰበት ጉብኝቱን ሰርዘዋል።",
     "meri zefagnu stiven tayler ogest 5 lay iyezefene kemedrek kewedeqe behwala gudat silederesebet gubignetun serzewal — They have cancelled the tour after lead singer Steven Tyler was injured after he fell off stage while performing on August 5."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "በውኃ ውስጥ ባለው ከፍተኛ የመርዛማ ንጥረ ነገር ምክንያት ዓሦች ብዙውን ጊዜ ይሞታሉ።"
     ]
    ],
    [
     "Say in Amharic: Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs.",
     [
      "ሞዛሳሩስ የዘመኑ የአዳኞች ቁንጮ ነበር፣ ስለሆነም ከሌሎቹ ሞዛሳሩስ በስተቀር ምንም አይፈራም ነበር።"
     ]
    ],
    [
     "Say in Amharic: Unfortunately, studying traffic flow is difficult because driver behaviour cannot be predicted with one-hundred percent certainty.",
     [
      "እንደ አለመታደል ሆኖ የሹፌርን ባህሪ መቶ በመቶ በእርግጠኝነት መተንበይ ስለማይቻል የትራፊክ ፍሰትን ማጥናት ከባድ ነው።"
     ]
    ],
    [
     "Say in Amharic: For example, one might say that the motor car necessarily leads to the development of roads.",
     [
      "ለምሳሌ፣ የሞተር መኪና በግድ ወደ መንገድ ልማት ይመራል ሊባል ይችላል፡፡",
      "ለምሳሌ፣ የሞተር መኪና በግድ ወደ መንገድ ልማት ይመራል ሊባል ይችላል።"
     ]
    ],
    [
     "Give the one Amharic word for “it causes, brings about”.",
     [
      "ያስከትላል"
     ]
    ],
    [
     "Give the one Amharic word for “therefore, so” that opens a result clause.",
     [
      "ስለሆነም"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cars and the city",
   "lines": [
    [
     "A",
     "የትራፊክ ፍሰትን ማጥናት ለምን ከባድ ነው?",
     "yetrafik fisetin mat'nat lemin kebad new? — Why is studying traffic flow difficult?"
    ],
    [
     "B",
     "እንደ አለመታደል ሆኖ የሹፌርን ባህሪ መቶ በመቶ በእርግጠኝነት መተንበይ ስለማይቻል የትራፊክ ፍሰትን ማጥናት ከባድ ነው።",
     "inde alemetadel hono yeshuferin bahri meto bemeto be'irgit'egninet metenbey silemayichal yetrafik fisetin mat'nat kebad new — Unfortunately, studying traffic flow is difficult because driver behaviour cannot be predicted with one-hundred percent certainty."
    ],
    [
     "A",
     "የሞተር መኪና ጥሩ ነው?",
     "yemoter mekina t'iru new? — Is the motor car a good thing?"
    ],
    [
     "B",
     "ለምሳሌ፣ የሞተር መኪና በግድ ወደ መንገድ ልማት ይመራል ሊባል ይችላል፡፡",
     "lemisale, yemoter mekina begid wede menged limat yimerral libal yichilal — For example, one might say that the motor car necessarily leads to the development of roads."
    ],
    [
     "A",
     "ግን ጉዳት አለ?",
     "gin gudat ale? — But is there harm?"
    ],
    [
     "B",
     "የብዙ መኪና ባለቤት መሆን እንዲሁ በመንገድ ላይ ከፍተኛ የአደጋ አጋጣሚዎችን ያስከትላል፤ ይህም ጉዳት የደረሰባቸውን አካላት ለመጠገን አዳዲስ ቴክኒኮችን ወደ መፍጠር ያመራል።",
     "yebizu mekina balebet mehon indihum bemenged lay kefitegna ye'adega agat'amiwochin yaskeltilal; yihim gudat yederesebachewin akalat lemet'egen adadis teknikochin wede meft'er yamerral — Mass car ownership also leads to a higher incidence of accidents on the roads, which leads to the invention of new techniques in healthcare for repairing damaged bodies."
    ],
    [
     "A",
     "ልክ ነው።",
     "lik new — That's right."
    ]
   ],
   "qs": [
    {
     "q": "Why is traffic flow hard to study?",
     "a": [
      "Driver behaviour cannot be predicted with certainty",
      "Because drivers are unpredictable"
     ]
    },
    {
     "q": "What does mass car ownership cause?",
     "a": [
      "More accidents",
      "A higher incidence of accidents"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (100–130 words) for a local newsletter on the effects of cars on a city. Give at least one good effect and one harmful effect, show how one effect leads to another, and explain why traffic is hard to plan for.",
   "sub": "A good answer uses ያስከትላል or ያመራል / ይመራል for results, a ስለ- clause for a reason, and ይህም or ስለሆነም to carry a cause across clauses.",
   "use": [
    "ያስከትላል",
    "ያመራል",
    "ስለማይቻል"
   ],
   "model": [
    "መኪኖች ለአንድ ከተማ ጥቅምም ጉዳትም አላቸው። የመኪኖች ቁጥር መጨመር ብዙውን ጊዜ ወደ መንገድ ልማት ይመራል፤ ጥሩ መንገዶች ሲኖሩ ደግሞ ሰዎች ወደ ሥራ፣ ወደ ገበያ እና ወደ ሆስፒታል በፍጥነት መድረስ ይችላሉ። በሌላ በኩል፣ የመኪኖች መብዛት ከፍተኛ የትራፊክ መጨናነቅ ያስከትላል፤ ይህም ወደ አየር ብክለት ያመራል። የተበከለ አየር መተንፈስ ጎጂ ስለሆነ ብዙ ሰዎች፣ በተለይ ሕፃናት፣ ሊታመሙ ይችላሉ። ከዚህ በተጨማሪ የመኪኖች መብዛት በመንገድ ላይ ብዙ አደጋዎችን ያስከትላል። ስለሆነም ብዙ ሰዎች አዳዲስ መንገዶች ያስፈልጋሉ ይላሉ። ሆኖም አዲስ መንገድ ተጨማሪ መኪኖችን ሊስብ ስለሚችል ችግሩ ተመልሶ ሊመጣ ይችላል። እንደ አለመታደል ሆኖ፣ የሹፌርን ባህሪ መቶ በመቶ በእርግጠኝነት መተንበይ ስለማይቻል የትራፊክ ፍሰትን አስቀድሞ ማቀድ ከባድ ነው። ስለዚህ ወደ ቅርብ ቦታ በእግር ወይም በብስክሌት መሄድ ለሁሉም ሰው ጥሩ ነው።",
    "The model moves from a good effect (ይመራል) to a harmful chain (ያስከትላል … ይህም … ያመራል), draws a conclusion with ስለሆነም, explains the planning problem with ስለማይቻል and closes with advice."
   ]
  }
 }
]);
