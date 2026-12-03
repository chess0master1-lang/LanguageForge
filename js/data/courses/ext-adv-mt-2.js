import { advBlock } from './_adv.js';

// Maltese B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MT_2 = advBlock('mt', 32, [
 {
  "level": "A1",
  "title": "Jiena miżżewweġa: people, age and marriage",
  "goal": "Say whether you are married, how old you are and whether you are a doctor, using the right masculine or feminine form.",
  "can": [
   "Say Jiena miżżewweġa or ask Int miżżewweġ? with the right gender form.",
   "Say M'iniex tabib or M'iniex tabiba.",
   "Say your age with Għandi dsatax-il sena."
  ],
  "words": [
   [
    "miżżewweġ",
    "married (man)",
    "adj"
   ],
   [
    "miżżewweġa",
    "married (woman)",
    "adj"
   ],
   [
    "tabiba",
    "doctor (woman)",
    "n"
   ],
   [
    "sena",
    "year",
    "n"
   ],
   [
    "dsatax-il",
    "nineteen",
    "num"
   ],
   [
    "żewġ",
    "two",
    "num"
   ],
   [
    "qtates",
    "cats",
    "n"
   ],
   [
    "int",
    "you (to a man)",
    "pron"
   ],
   [
    "inti",
    "you (to a woman)",
    "pron"
   ],
   [
    "jiena",
    "I",
    "pron"
   ],
   [
    "kuntenti",
    "happy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "People, age and marriage: masculine and feminine",
   "summary": "Jiena miżżewweġa means \"I'm married\" said by a woman.",
   "body": [
    "Maltese has two grammatical genders, and words that describe a person change with the sex of the person. A woman says **Jiena miżżewweġa.** (I'm married.) The question to a woman is **Inti miżżewweġa?** (Are you married?) and to a man **Int miżżewweġ?** (Are you married?).",
    "Jobs follow the same pattern: **M'iniex tabib.** (I'm not a doctor, said by a man) and **M'iniex tabiba.** (I'm not a doctor, said by a woman). The ending -a marks the feminine in both pairs.",
    "To say your age, use **għandi**, the word for \"I have\": **Għandi dsatax-il sena.** (I am nineteen years old.) The number comes before the word for year.",
    "The same għandi pattern gives possession: **Għandi żewġ qtates.** (I have two cats.) Here the number żewġ (two) is followed by the thing counted."
   ],
   "ex": [
    [
     "Jiena miżżewweġa.",
     "I'm married."
    ],
    [
     "Inti miżżewweġa?",
     "Are you married?"
    ],
    [
     "Int miżżewweġ?",
     "Are you married?"
    ],
    [
     "M'iniex tabiba.",
     "I'm not a doctor."
    ],
    [
     "M'iniex tabib.",
     "I'm not a doctor."
    ],
    [
     "Għandi dsatax-il sena.",
     "I am nineteen years old."
    ]
   ],
   "drills": [
    [
     "Say in Maltese, as a woman: I'm married.",
     [
      "Jiena miżżewweġa."
     ]
    ],
    [
     "Ask a woman in Maltese: Are you married?",
     [
      "Inti miżżewweġa?"
     ]
    ],
    [
     "Ask a man in Maltese: Are you married?",
     [
      "Int miżżewweġ?"
     ]
    ],
    [
     "Say in Maltese, as a woman: I'm not a doctor.",
     [
      "M'iniex tabiba."
     ]
    ],
    [
     "Say in Maltese, as a man: I'm not a doctor.",
     [
      "M'iniex tabib."
     ]
    ],
    [
     "Say in Maltese: I am nineteen years old.",
     [
      "Għandi dsatax-il sena."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Min int?",
   "lines": [
    [
     "A",
     "Inti miżżewweġa?",
     "Are you married?"
    ],
    [
     "B",
     "Jiena miżżewweġa.",
     "I'm married."
    ],
    [
     "A",
     "Int tabiba?",
     "Are you a doctor?"
    ],
    [
     "B",
     "M'iniex tabiba.",
     "I'm not a doctor."
    ],
    [
     "A",
     "Fejn toqgħod?",
     "Where do you live?"
    ],
    [
     "B",
     "M'iniex minn hawn.",
     "I'm not from here."
    ]
   ],
   "qs": [
    {
     "q": "Is B married?",
     "a": [
      "Yes",
      "She is married"
     ]
    },
    {
     "q": "Is B a doctor?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about yourself. Say whether you are married, how old you are, whether you are a doctor and whether you are happy. Use the masculine or feminine form that fits you. Aim for as much as you can say, up to 80 words.",
   "sub": "Marriage, age, job and mood, each with the right gender form.",
   "use": [
    "miżżewweġa",
    "tabiba"
   ],
   "model": [
    "Jiena miżżewweġa. Għandi dsatax-il sena. M'iniex tabiba. Għandi żewġ qtates. Jien kuntenti.",
    "Uses the feminine forms miżżewweġa and tabiba and gives age with għandi."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite phrases: aw and il-lejla t-tajba",
  "goal": "Choose between casual and polite phrases for greeting, thanking, refusing and saying goodbye.",
  "can": [
   "Say Aw for a casual hello and Il-lejla t-tajba for a polite greeting.",
   "Thank several people with Nirringrazzjawkom ħafna and answer Mhux problema.",
   "Refuse politely with Le, grazzi."
  ],
  "words": [
   [
    "aw",
    "hi (casual)",
    "phrase"
   ],
   [
    "lejla",
    "evening",
    "n"
   ],
   [
    "nirringrazzjawkom",
    "we thank you (several people)",
    "v"
   ],
   [
    "ħafna",
    "very much, a lot",
    "adv"
   ],
   [
    "mhux",
    "not",
    "particle"
   ],
   [
    "tard",
    "late",
    "adv"
   ],
   [
    "iktar",
    "more",
    "adv"
   ],
   [
    "narak",
    "I will see you",
    "v"
   ],
   [
    "ħallini",
    "leave me (alone)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal and polite register in everyday phrases",
   "summary": "Nirringrazzjawkom ħafna! is a polite way to thank people.",
   "body": [
    "Greeting shows register. **Aw.** (Hi.) is casual, for friends. **Il-lejla t-tajba.** (Good evening.) is the neutral, polite greeting for the evening.",
    "To thank people politely use **Nirringrazzjawkom ħafna!** (We thank you very much!) The ending -kom means \"you\" for several people. A friendly reply is **Mhux problema.** (No problem!)",
    "To refuse, **Le, grazzi.** (No, thank you.) is polite. Compare **Ħallini!** (Leave me alone!), which is blunt and for informal, heated moments only.",
    "For goodbye, **Narak iktar tard!** (See you later!) is warm and relaxed, and **Is-sena t-tajba!** (Happy New Year!) is a set greeting for the holiday."
   ],
   "ex": [
    [
     "Aw.",
     "Hi."
    ],
    [
     "Il-lejla t-tajba.",
     "Good evening."
    ],
    [
     "Nirringrazzjawkom ħafna!",
     "We thank you very much!"
    ],
    [
     "Mhux problema.",
     "No problem!"
    ],
    [
     "Le, grazzi.",
     "No, thank you."
    ],
    [
     "Narak iktar tard!",
     "See you later!"
    ]
   ],
   "drills": [
    [
     "Say in Maltese, casually: Hi.",
     [
      "Aw."
     ]
    ],
    [
     "Say in Maltese, politely, in the evening: Good evening.",
     [
      "Il-lejla t-tajba."
     ]
    ],
    [
     "Say in Maltese, to several people: We thank you very much!",
     [
      "Nirringrazzjawkom ħafna!"
     ]
    ],
    [
     "Say in Maltese: No problem!",
     [
      "Mhux problema."
     ]
    ],
    [
     "Say in Maltese, politely: No, thank you.",
     [
      "Le, grazzi."
     ]
    ],
    [
     "Say in Maltese: See you later!",
     [
      "Narak iktar tard!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Fil-belt",
   "lines": [
    [
     "A",
     "Aw.",
     "Hi."
    ],
    [
     "B",
     "Il-lejla t-tajba.",
     "Good evening."
    ],
    [
     "A",
     "Fejn hu l-bank?",
     "Where is the bank?"
    ],
    [
     "B",
     "Dur fuq il-lemin.",
     "Turn right."
    ],
    [
     "A",
     "Nirringrazzjawkom ħafna!",
     "We thank you very much!"
    ],
    [
     "B",
     "Mhux problema.",
     "No problem!"
    ],
    [
     "A",
     "Narak iktar tard!",
     "See you later!"
    ],
    [
     "B",
     "Il-lejla t-tajba.",
     "Good evening."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask about?",
     "a": [
      "The bank",
      "Where the bank is"
     ]
    },
    {
     "q": "Which direction does B give?",
     "a": [
      "Right",
      "Turn right"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet a close friend and greet them casually.",
    "criteria": [
     "Uses the casual greeting Aw",
     "Does not use the polite evening greeting"
    ],
    "model": [
     "Aw.",
     "Hi."
    ],
    "evidence": [
     "Aw.",
     "Hi."
    ]
   },
   {
    "prompt": "A stranger offers you a second helping of food and you do not want it. Decline politely.",
    "criteria": [
     "Uses the polite refusal Le, grazzi",
     "Does not use a blunt expression such as Ħallini"
    ],
    "model": [
     "Le, grazzi.",
     "No, thank you."
    ],
    "evidence": [
     "Le, grazzi.",
     "No, thank you."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Informal and plural you: int, intom, -ek and -kom",
  "goal": "Address one person or several people correctly with int and intom and the endings -ek and -kom.",
  "can": [
   "Say Kif int? to one person and use -ek in tiegħek and jridek.",
   "Use -kom and intom when speaking to several people."
  ],
  "words": [
   [
    "intom",
    "you (several people)",
    "pron"
   ],
   [
    "tiegħek",
    "your (one person)",
    "pron"
   ],
   [
    "jridek",
    "wants you",
    "v"
   ],
   [
    "lilkom",
    "to you (several people)",
    "pron"
   ],
   [
    "tittrattawna",
    "you (several) treat us",
    "v"
   ],
   [
    "ngħid",
    "I say",
    "v"
   ],
   [
    "biss",
    "only",
    "adv"
   ],
   [
    "nies",
    "people",
    "n"
   ],
   [
    "ara",
    "see",
    "v"
   ],
   [
    "għid",
    "tell",
    "v"
   ]
  ],
  "grammar": {
   "title": "You: one person and several people",
   "summary": "Ara lit-tabib tiegħek means \"See your doctor\", with -ek for one person.",
   "body": [
    "Maltese marks whether you means one person or several. For one person use **int**: **Kif int?** (How are you?) The ending **-ek** is also one person: **Ara lit-tabib tiegħek.** (See your doctor.) and **Ziri jridek.** (Ziri wants you.)",
    "For several people the ending is **-kom**: **Nirringrazzjawkom ħafna!** (We thank you very much!) The matching pronoun is **intom**.",
    "A full example with both: **Ngħid biss lin-nies li intom tittrattawna kif aħna nittrattaw lilkom.** (All I say to people is you treat us the way we treat you.) Intom introduces the several-people you, and lilkom ends the sentence.",
    "As a rule, speak with -ek forms to one friend and -kom forms to a group; the form follows the number of people you address."
   ],
   "ex": [
    [
     "Kif int?",
     "How are you?"
    ],
    [
     "Ara lit-tabib tiegħek.",
     "See your doctor."
    ],
    [
     "Għid lit-tabib tiegħek.",
     "Tell your doctor."
    ],
    [
     "Ziri jridek.",
     "Ziri wants you."
    ],
    [
     "Nirringrazzjawkom ħafna!",
     "We thank you very much!"
    ],
    [
     "Ngħid biss lin-nies li intom tittrattawna kif aħna nittrattaw lilkom.",
     "All I say to people is you treat us the way we treat you."
    ]
   ],
   "drills": [
    [
     "Say in Maltese, to one person: How are you?",
     [
      "Kif int?",
      "Kif inti?"
     ]
    ],
    [
     "Say in Maltese: See your doctor.",
     [
      "Ara lit-tabib tiegħek."
     ]
    ],
    [
     "Say in Maltese: Tell your doctor.",
     [
      "Għid lit-tabib tiegħek."
     ]
    ],
    [
     "Say in Maltese: Ziri wants you.",
     [
      "Ziri jridek."
     ]
    ],
    [
     "Say in Maltese, to a group: We thank you very much!",
     [
      "Nirringrazzjawkom ħafna!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Għand it-tabib",
   "lines": [
    [
     "A",
     "Kif int?",
     "How are you?"
    ],
    [
     "B",
     "Jien kuntenti.",
     "I am happy."
    ],
    [
     "A",
     "Ara lit-tabib tiegħek.",
     "See your doctor."
    ],
    [
     "B",
     "Nirringrazzjawkom ħafna!",
     "We thank you very much!"
    ],
    [
     "A",
     "Mhux problema.",
     "No problem!"
    ],
    [
     "B",
     "Narak iktar tard!",
     "See you later!"
    ]
   ],
   "qs": [
    {
     "q": "How does B feel?",
     "a": [
      "Happy"
     ]
    },
    {
     "q": "What does A tell B to do?",
     "a": [
      "See the doctor",
      "See your doctor"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register: hu, huwa, imma and madankollu",
  "goal": "Tell the everyday forms hu and imma from the more formal huwa and madankollu.",
  "can": [
   "Use hu in short everyday statements and huwa in assessments and reports.",
   "Use imma in speech and madankollu in reports."
  ],
  "words": [
   [
    "hu",
    "he, it (everyday)",
    "pron"
   ],
   [
    "huwa",
    "he, it (formal or written)",
    "pron"
   ],
   [
    "antikostituzzjonali",
    "unconstitutional",
    "adj"
   ],
   [
    "ġobon",
    "cheese",
    "n"
   ],
   [
    "jħobb",
    "he likes",
    "v"
   ],
   [
    "jaħdem",
    "he works",
    "v"
   ],
   [
    "kulħadd",
    "everyone",
    "pron"
   ],
   [
    "sewwieq",
    "driver",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: hu and huwa, imma and madankollu",
   "summary": "Hu jiekol il-ġobon is everyday speech, and Huwa antikostituzzjonali is a more formal assessment.",
   "body": [
    "Maltese has two forms for he or it. In the corpus **hu** appears in short everyday statements: **Hu jiekol il-ġobon.** (He eats cheese.) and **Hu jħobb jaħdem fix-xita.** (He likes to work in the rain.)",
    "**Huwa** appears in assessments and reports: **Huwa antikostituzzjonali.** (It is unconstitutional.) The meaning is the same, but the tone is more formal.",
    "The same split shows in the word for however. **Imma** is the short everyday form: **Imma, l-Ispanjol jintuża wkoll b'mod estensiv fit-trasport pubbliku u faċilitajiet oħra.** (Yet, Spanish is also widely used in public transport and other facilities.)",
    "**Madankollu** is the longer, formal form, suited to reports: **Madankollu, is-sewwieq ġarrab feriti serji f'rasu.** (However, the driver sustained serious injuries to the head.)"
   ],
   "ex": [
    [
     "Hu jiekol il-ġobon.",
     "He eats cheese."
    ],
    [
     "Hu jħobb jaħdem fix-xita.",
     "He likes to work in the rain."
    ],
    [
     "Huwa antikostituzzjonali.",
     "It is unconstitutional."
    ],
    [
     "Imma, l-Ispanjol jintuża wkoll b'mod estensiv fit-trasport pubbliku u faċilitajiet oħra.",
     "Yet, Spanish is also widely used in public transport and other facilities."
    ],
    [
     "Madankollu, is-sewwieq ġarrab feriti serji f'rasu.",
     "However, the driver sustained serious injuries to the head."
    ]
   ],
   "drills": [
    [
     "Say in Maltese, in everyday speech: He eats cheese.",
     [
      "Hu jiekol il-ġobon."
     ]
    ],
    [
     "Say in Maltese, in everyday speech: He likes to work in the rain.",
     [
      "Hu jħobb jaħdem fix-xita."
     ]
    ],
    [
     "Say in Maltese, formally: It is unconstitutional.",
     [
      "Huwa antikostituzzjonali."
     ]
    ],
    [
     "Say in Maltese, in a formal report: However, the driver sustained serious injuries to the head.",
     [
      "Madankollu, is-sewwieq ġarrab feriti serji f'rasu."
     ]
    ],
    [
     "Say in Maltese: Everyone uses the Internet.",
     [
      "Kulħadd juża l-Internet."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dwar l-Ispanjol",
   "lines": [
    [
     "A",
     "Kif int?",
     "How are you?"
    ],
    [
     "B",
     "Jien kuntenti.",
     "I am happy."
    ],
    [
     "A",
     "Hu jħobb jitkellem dwar l-Alġerija.",
     "He likes to talk about Algeria."
    ],
    [
     "B",
     "Titkellem bl-Ispanjol?",
     "Do you speak Spanish?"
    ],
    [
     "A",
     "Imma, l-Ispanjol jintuża wkoll b'mod estensiv fit-trasport pubbliku u faċilitajiet oħra.",
     "Yet, Spanish is also widely used in public transport and other facilities."
    ],
    [
     "B",
     "Kulħadd juża l-Internet.",
     "Everyone uses the Internet."
    ]
   ],
   "qs": [
    {
     "q": "What does he like to talk about?",
     "a": [
      "Algeria"
     ]
    },
    {
     "q": "Where is Spanish widely used?",
     "a": [
      "Public transport",
      "In public transport"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "In everyday talk you tell a friend that he eats cheese.",
    "criteria": [
     "Uses the short everyday pronoun hu",
     "States that he eats cheese"
    ],
    "model": [
     "Hu jiekol il-ġobon.",
     "He eats cheese."
    ],
    "evidence": [
     "Hu jiekol il-ġobon.",
     "He eats cheese."
    ]
   },
   {
    "prompt": "You are writing a formal report and must state, with a contrasting connective, that the driver sustained serious head injuries.",
    "criteria": [
     "Opens with the formal connective Madankollu, not imma",
     "States that the driver had serious injuries to the head"
    ],
    "model": [
     "Madankollu, is-sewwieq ġarrab feriti serji f'rasu.",
     "However, the driver sustained serious injuries to the head."
    ],
    "evidence": [
     "Madankollu, is-sewwieq ġarrab feriti serji f'rasu.",
     "However, the driver sustained serious injuries to the head."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing data: iktar minn, darbtejn and minn ... sa",
  "goal": "Describe numbers, ranges and comparisons with iktar minn, minn ... sa and darbtejn aktar.",
  "can": [
   "Give a range with minn ... sa.",
   "Say iktar minn for over and darbtejn aktar for twice as much."
  ],
  "words": [
   [
    "miljun",
    "million",
    "n"
   ],
   [
    "erba'",
    "four",
    "num"
   ],
   [
    "persuna",
    "person",
    "n"
   ],
   [
    "darbtejn",
    "twice",
    "adv"
   ],
   [
    "probabbli",
    "likely",
    "adj"
   ],
   [
    "kelliema",
    "speakers",
    "n"
   ],
   [
    "massimu",
    "maximum",
    "n"
   ],
   [
    "ġebel",
    "stones, rocks",
    "n"
   ],
   [
    "ħmistax",
    "fifteen",
    "num"
   ],
   [
    "wisa'",
    "width",
    "n"
   ],
   [
    "l-istimi",
    "the estimates",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise description of data and trends",
   "summary": "L-istimi jvarjaw minn 340 miljun sa 500 miljun kelliema gives a range.",
   "body": [
    "A range is built with **minn ... sa** (from ... to): **L-istimi jvarjaw minn 340 miljun sa 500 miljun kelliema, u massimu sa 800 miljun persuna jistgħu jifhmu l-lingwa.** (Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language.) Massimu sa gives an upper limit.",
    "To say over a number use **iktar minn**: **Iktar minn erba’ miljun persuna marru Ruma biex jattendu l-funeral.** (Over four million people went to Rome to attend the funeral.)",
    "To compare size use **darbtejn aktar** (twice as): **Ir-riċerka sabet li n-nisa huma darbtejn aktar probabbli li jkollhom MS milli l-irġiel.** (Research has found that females are two times more likely to have MS than males.) The thing compared follows milli.",
    "To pick out a part of a whole, name the amount first: **Ħmistax minn dawn il-ġebel huma attribwiti għax-xita ta’ meteoriti ta’ Lulju li għadda.** (Fifteen of these rocks are attributed to the meteorite shower last July.)"
   ],
   "ex": [
    [
     "L-istimi jvarjaw minn 340 miljun sa 500 miljun kelliema, u massimu sa 800 miljun persuna jistgħu jifhmu l-lingwa.",
     "Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language."
    ],
    [
     "Iktar minn erba’ miljun persuna marru Ruma biex jattendu l-funeral.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Ir-riċerka sabet li n-nisa huma darbtejn aktar probabbli li jkollhom MS milli l-irġiel.",
     "Research has found that females are two times more likely to have MS than males."
    ],
    [
     "Ħmistax minn dawn il-ġebel huma attribwiti għax-xita ta’ meteoriti ta’ Lulju li għadda.",
     "Fifteen of these rocks are attributed to the meteorite shower last July."
    ],
    [
     "L-Amażonja hija wkoll l-iktar xmara wiesgħa fid-Dinja, f’xi punti għandha wisa' ta' sitt mili.",
     "The Amazon is also the widest river on Earth, at times six miles wide."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: Over four million people went to Rome to attend the funeral.",
     [
      "Iktar minn erba’ miljun persuna marru Ruma biex jattendu l-funeral."
     ]
    ],
    [
     "Say in Maltese: Research has found that females are two times more likely to have MS than males.",
     [
      "Ir-riċerka sabet li n-nisa huma darbtejn aktar probabbli li jkollhom MS milli l-irġiel."
     ]
    ],
    [
     "Say in Maltese: Fifteen of these rocks are attributed to the meteorite shower last July.",
     [
      "Ħmistax minn dawn il-ġebel huma attribwiti għax-xita ta’ meteoriti ta’ Lulju li għadda."
     ]
    ],
    [
     "Say in Maltese: The Amazon is also the widest river on Earth, at times six miles wide.",
     [
      "L-Amażonja hija wkoll l-iktar xmara wiesgħa fid-Dinja, f’xi punti għandha wisa' ta' sitt mili."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In-numri",
   "lines": [
    [
     "A",
     "L-istimi jvarjaw minn 340 miljun sa 500 miljun kelliema, u massimu sa 800 miljun persuna jistgħu jifhmu l-lingwa.",
     "Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language."
    ],
    [
     "B",
     "Kemm hu?",
     "How much is it?"
    ],
    [
     "A",
     "Iktar minn erba’ miljun persuna marru Ruma biex jattendu l-funeral.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "B",
     "Ir-riċerka sabet li n-nisa huma darbtejn aktar probabbli li jkollhom MS milli l-irġiel.",
     "Research has found that females are two times more likely to have MS than males."
    ],
    [
     "A",
     "Man-nofs zokkor li jieħdu t-tfal ġej mix-xorb, il-ħelu, iċ-ċereali u l-yoghurts.",
     "Half of the children's sugar intake comes from drink, sweets, cereals and yoghurts."
    ],
    [
     "B",
     "Mhux problema.",
     "No problem!"
    ]
   ],
   "qs": [
    {
     "q": "How many people went to Rome?",
     "a": [
      "Over four million",
      "More than four million"
     ]
    },
    {
     "q": "Where does half the children's sugar come from?",
     "a": [
      "Drink, sweets, cereals and yoghurts"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short data paragraph of four or five sentences. Give a range with minn ... sa, say over a number with iktar minn, and make one comparison with darbtejn aktar. Use only numbers and facts from the sentences you have studied.",
   "sub": "A range, an over-a-number statement and a comparison, each with its signal words.",
   "use": [
    "probabbli"
   ],
   "model": [
    "Iktar minn erba’ miljun persuna marru Ruma biex jattendu l-funeral. Ir-riċerka sabet li n-nisa huma darbtejn aktar probabbli li jkollhom MS milli l-irġiel. L-istimi jvarjaw minn 340 miljun sa 500 miljun kelliema.",
    "Uses iktar minn, darbtejn aktar and minn ... sa with figures from the course."
   ]
  }
 }
]);
