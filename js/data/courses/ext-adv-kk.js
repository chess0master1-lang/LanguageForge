import { advBlock } from './_adv.js';

// Kazakh B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KK = advBlock('kk', 26, [
 {
  "level": "A2",
  "title": "Аламын ба? Saying what you can and may do",
  "goal": "Say what you can and cannot do, and ask politely whether you may do something.",
  "can": [
   "Say what you can and cannot do with -а / -е / -й ал-: төлей аламын, ұйықтай алмаймын",
   "Ask Can I…? with аламын ба?: Несие картасымен төлей аламын ба?",
   "Offer help or ask permission with -уға бола ма?: Сізге жәрдем беруге бола ма?"
  ],
  "words": [
   [
    "ұйықтау",
    "to sleep",
    "v",
    "ūiyqtau"
   ],
   [
    "төлеу",
    "to pay",
    "v",
    "töleu"
   ],
   [
    "несие",
    "credit",
    "n",
    "nesie"
   ],
   [
    "түсіндіру",
    "to explain",
    "v",
    "tüsındıru"
   ],
   [
    "ереже",
    "rule",
    "n",
    "ereje"
   ],
   [
    "жәрдем",
    "help",
    "n",
    "järdem"
   ],
   [
    "жету",
    "to reach",
    "v",
    "jetu"
   ],
   [
    "теледидар",
    "television",
    "n",
    "teledidar"
   ],
   [
    "дыбыс",
    "sound",
    "n",
    "dybys"
   ],
   [
    "азайту",
    "to reduce, to turn down",
    "v",
    "azaitu"
   ],
   [
    "тоңазытқыш",
    "refrigerator",
    "n",
    "toñazytqyş"
   ],
   [
    "сатып алу",
    "to buy",
    "v",
    "satyp alu"
   ]
  ],
  "grammar": {
   "title": "Can, cannot and may I: -а ал- and -уға бола ма",
   "summary": "Put ал- after a verb ending in -а / -е / -й to say “can”: **Несие картасымен төлей аламын ба?** (Can I pay by credit card?).",
   "body": [
    "To say that you **can** do something, put the main verb in its -а / -е / -й form and add the verb **ал-** with the personal ending: **төле-** (pay) → **төлей аламын** (I can pay); **сатып ал-** (buy) → **сатып ала аламыз** (we can buy), as in **Біз тоңазытқыш сатып ала аламыз** (We can buy a refrigerator). After a vowel the link is **-й** (**төлей**, **ұйықтай**, **сөйлей**); after a consonant it is **-а** or **-е** by vowel harmony (**азайта**, **түсіндіре**, **жете**).",
    "To say you **cannot**, make **ал-** negative and leave the main verb as it is: **Ұйықтай алмаймын** (I cannot sleep); **Ақша жей алмайсың** (You can’t eat money); **Сізге ережені түсіндіре алмаймын** (I can’t explain the rule to you). In the past, **алмады**: **Том тыныштала алмады** (Tom couldn’t calm down).",
    "To ask *can I / can you?*, add the question particle you learned at A1 after the ending: **Несие картасымен төлей аламын ба?** (Can I pay by credit card?); **Оған жете аласың ба?** (Can you reach it?). The same question asks permission: **Мен теледидардың дыбысын азайта аламын ба?** (May I turn down the TV?).",
    "To offer help or ask permission politely, Kazakh also uses the verbal noun in **-у** with the dative **-ға / -ге** and **бола ма?** (is it possible?): **Сізге жәрдем беруге бола ма?** (Can I help you? — literally, is it possible to give you help?). **беру** (giving) + **-ге** = **беруге**."
   ],
   "ex": [
    [
     "Несие картасымен төлей аламын ба?",
     "Nesie kartasymen tölei alamyn ba? — Can I pay by credit card?"
    ],
    [
     "Ұйықтай алмаймын.",
     "Ūiyqtai almaimyn. — I cannot sleep."
    ],
    [
     "Біз тоңазытқыш сатып ала аламыз.",
     "Bız toñazytqyş satyp ala alamyz. — We can buy a refrigerator."
    ],
    [
     "Сізге ережені түсіндіре алмаймын.",
     "Sızge erejenı tüsındıre almaimyn. — I can’t explain the rule to you."
    ],
    [
     "Мен теледидардың дыбысын азайта аламын ба?",
     "Men teledidardyñ dybysyn azaita alamyn ba? — May I turn down the TV?"
    ],
    [
     "Сізге жәрдем беруге бола ма?",
     "Sızge järdem beruge bola ma? — Can I help you?"
    ]
   ],
   "drills": [
    [
     "Say in Kazakh: I cannot sleep.",
     [
      "Ұйықтай алмаймын.",
      "Мен ұйықтай алмаймын."
     ]
    ],
    [
     "Ask in Kazakh: Can I pay by credit card?",
     [
      "Несие картасымен төлей аламын ба?"
     ]
    ],
    [
     "Say to someone you call сіз: I can’t explain the rule to you.",
     [
      "Сізге ережені түсіндіре алмаймын."
     ]
    ],
    [
     "Say in Kazakh: We can buy a refrigerator.",
     [
      "Біз тоңазытқыш сатып ала аламыз."
     ]
    ],
    [
     "Ask a friend (сен) in Kazakh: Can you reach it?",
     [
      "Оған жете аласың ба?"
     ]
    ],
    [
     "Offer politely, using бола ма: Can I help you?",
     [
      "Сізге жәрдем беруге бола ма?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Дүкенде (In the shop)",
   "lines": [
    [
     "A",
     "Сәлеметсіз бе! Сізге жәрдем беруге бола ма?",
     "Sälemetsız be! Sızge järdem beruge bola ma? — Hello! Can I help you?"
    ],
    [
     "B",
     "Иә, өтінемін. Маған тоңазытқыш керек.",
     "Iä, ötınemın. Mağan toñazytqyş kerek. — Yes, please. I need a refrigerator."
    ],
    [
     "A",
     "Мынау жақсы тоңазытқыш.",
     "Mynau jaqsy toñazytqyş. — This is a good refrigerator."
    ],
    [
     "B",
     "Несие картасымен төлей аламын ба?",
     "Nesie kartasymen tölei alamyn ba? — Can I pay by credit card?"
    ],
    [
     "A",
     "Иә, әрине. Несие картасымен төлей аласыз.",
     "Iä, ärine. Nesie kartasymen tölei alasyz. — Yes, of course. You can pay by credit card."
    ],
    [
     "B",
     "Рақмет! Кешіріңіз, мен қазақша жақсы сөйлей алмаймын.",
     "Raqmet! Keşırıñız, men qazaqşa jaqsy söilei almaimyn. — Thank you! Sorry, I can’t speak Kazakh well."
    ],
    [
     "A",
     "Жоқ, сіз жақсы сөйлейсіз!",
     "Joq, sız jaqsy söileisız! — No, you speak well!"
    ]
   ],
   "qs": [
    {
     "q": "What does the customer need?",
     "a": [
      "A refrigerator",
      "a fridge"
     ]
    },
    {
     "q": "How does the customer want to pay?",
     "a": [
      "By credit card",
      "with a credit card"
     ]
    }
   ]
  },
  "text": {
   "title": "Томға хат (A letter to Tom)",
   "kind": "Letter",
   "paras": [
    [
     "Сәлем, Том! Мен Қазақстанда тұрамын. Мен қазақша жақсы сөйлей алмаймын, бірақ күнде оқимын.",
     "Sälem, Tom! Men Qazaqstanda tūramyn. Men qazaqşa jaqsy söilei almaimyn, bıraq künde oqimyn. — Hello, Tom! I live in Kazakhstan. I can’t speak Kazakh well, but I study every day."
    ],
    [
     "Біздің үйде тоңазытқыш жоқ, бірақ біз тоңазытқыш сатып ала аламыз. Дүкенде несие картасымен төлей аламын.",
     "Bızdıñ üide toñazytqyş joq, bıraq bız toñazytqyş satyp ala alamyz. Dükende nesie kartasymen tölei alamyn. — There is no refrigerator in our house, but we can buy one. In the shop I can pay by credit card."
    ],
    [
     "Сен маған хат жаза аласың ба? Мен сені сағындым. Сау бол!",
     "Sen mağan hat jaza alasyñ ba? Men senı sağyndym. Sau bol! — Can you write me a letter? I miss you. Bye!"
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer live?",
     "a": [
      "In Kazakhstan",
      "Kazakhstan"
     ]
    },
    {
     "q": "What can the writer not do well?",
     "a": [
      "Speak Kazakh",
      "speak Kazakh well"
     ]
    },
    {
     "q": "What is missing in their house?",
     "a": [
      "A refrigerator",
      "a fridge"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (80–150 words) to a new Kazakh-speaking neighbour. Say what you can and cannot do, and ask politely whether you may do something.",
   "sub": "Uses -а / -е / -й ал- for can, алмаймын for cannot, and at least one question with аламын ба? or -уға бола ма?.",
   "use": [
    "ұйықтау",
    "теледидар",
    "тоңазытқыш"
   ],
   "model": [
    "Сәлеметсіз бе! Мен қазақша жақсы сөйлей алмаймын. Түнде ұйықтай алмаймын. Мен теледидардың дыбысын азайта аламын ба? Біз тоңазытқыш сатып ала аламыз. Рақмет!",
    "The model pairs a positive and a negative ал- form and asks permission with аламын ба?."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Деп ойлаймын: reporting what people say and think",
  "goal": "Report what someone said or thought, and say what you yourself think.",
  "can": [
   "Say what you think with … деп ойлаймын: Мен бұл адамды танимын деп ойлаймын",
   "Report a statement with -ғанын / -генін айтты: Олар маған бірдеңе тапқандарын айтты",
   "Quote words directly with «…», - деді"
  ],
  "words": [
   [
    "айту",
    "to say, to tell",
    "v",
    "aitu"
   ],
   [
    "ойлау",
    "to think",
    "v",
    "oilau"
   ],
   [
    "тану",
    "to know (a person), to recognise",
    "v",
    "tanu"
   ],
   [
    "бірдеңе",
    "something",
    "n",
    "bırdeñe"
   ],
   [
    "табу",
    "to find",
    "v",
    "tabu"
   ],
   [
    "хабарлама",
    "message",
    "n",
    "habarlama"
   ],
   [
    "жіберу",
    "to send",
    "v",
    "jıberu"
   ],
   [
    "шарап",
    "wine",
    "n",
    "şarap"
   ],
   [
    "полиция",
    "police",
    "n",
    "politsiia"
   ],
   [
    "дене",
    "body",
    "n",
    "dene"
   ],
   [
    "шамамен",
    "approximately, about",
    "adv",
    "şamamen"
   ],
   [
    "осында",
    "here",
    "adv",
    "osynda"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought with деп and -ғанын",
   "summary": "Put **деп** after the words you report: **Мен бұл адамды танимын деп ойлаймын** (I think I know this man).",
   "body": [
    "Kazakh reports a thought by giving the thought first, in its ordinary form, and then **деп** + the verb of thinking or saying: **Томға осы шарап ұнайды деп ойлаймын** (I think that Tom will like this wine). The reported part keeps its own verb ending (**ұнайды**, **танимын**); **деп** does the job of English *that*, but it comes after the clause.",
    "To say *I don’t think …*, make the verb of thinking negative and keep the reported clause positive: **Ертең осында боламын деп ойламаймын** (I don’t think I’ll be here tomorrow) — **ойла-ма-ймын**.",
    "In reports, the reported clause is often turned into a noun with **-ған / -ген / -қан / -кен** + possessive + accusative, followed by **айтты** (said): **Полиция дене онда шамамен бір күн болғанын айтты** (Police said that the body had been there for about a day) — **бол-ған-ы-н**. When the subject is plural, **-дар** comes in before the ending: **Олар маған бірдеңе тапқандарын айтты** (They told me that they had found something) — **тап-қан-дар-ы-н**.",
    "The same noun takes *my*, *your* and so on: **Ешкімге менің мұнда болғанымды айтпа** (Don’t let anybody know I’m here) — **бол-ған-ым-ды**, *my being*. For a direct quotation, put the words in «…» and add **деді** (said) with the speaker: **«Бұл барлығымызды есеңгіретті», - деді анасы** (“We were all simply in shock,” the mother said)."
   ],
   "ex": [
    [
     "Мен бұл адамды танимын деп ойлаймын.",
     "Men būl adamdy tanimyn dep oilaimyn. — I think I know that man."
    ],
    [
     "Томға осы шарап ұнайды деп ойлаймын.",
     "Tomğa osy şarap ūnaidy dep oilaimyn. — I think that Tom will like this wine."
    ],
    [
     "Ертең осында боламын деп ойламаймын.",
     "Erteñ osynda bolamyn dep oilamaimyn. — I don’t think I’ll be here tomorrow."
    ],
    [
     "Олар маған бірдеңе тапқандарын айтты.",
     "Olar mağan bırdeñe tapqandaryn aitty. — They told me that they had found something."
    ],
    [
     "Полиция дене онда шамамен бір күн болғанын айтты.",
     "Politsiia dene onda şamamen bır kün bolğanyn aitty. — Police said that the body had been there for about a day."
    ],
    [
     "«Бұл барлығымызды есеңгіретті», - деді анасы.",
     "«Būl barlyğymyzdy eseñgırettı», - dedı anasy. — “We were all simply in shock,” the mother said."
    ]
   ],
   "drills": [
    [
     "Say in Kazakh with деп ойлаймын: I think I know that man.",
     [
      "Мен бұл адамды танимын деп ойлаймын."
     ]
    ],
    [
     "Say in Kazakh with деп ойлаймын: I think that Tom will like this wine.",
     [
      "Томға осы шарап ұнайды деп ойлаймын."
     ]
    ],
    [
     "Say in Kazakh: I don’t think I’ll be here tomorrow.",
     [
      "Ертең осында боламын деп ойламаймын."
     ]
    ],
    [
     "Report with -ғанын айтты: They told me that they had found something.",
     [
      "Олар маған бірдеңе тапқандарын айтты."
     ]
    ],
    [
     "Tell a friend (сен) in Kazakh: Don’t let anybody know I’m here.",
     [
      "Ешкімге менің мұнда болғанымды айтпа."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Хабарлама (A message)",
   "lines": [
    [
     "A",
     "Жаңалық бар ма?",
     "Jañalyq bar ma? — What’s new?"
    ],
    [
     "B",
     "Иә. Том маған хабарлама жіберді.",
     "Iä. Tom mağan habarlama jıberdı. — Yes. Tom sent me a message."
    ],
    [
     "A",
     "Не деді?",
     "Ne dedı? — What did he say?"
    ],
    [
     "B",
     "Ол бірдеңе тапқанын айтты.",
     "Ol bırdeñe tapqanyn aitty. — He said that he had found something."
    ],
    [
     "A",
     "Не тапты?",
     "Ne tapty? — What did he find?"
    ],
    [
     "B",
     "Білмеймін. Ол ертең мұнда болады деп ойлаймын.",
     "Bılmeimın. Ol erteñ mūnda bolady dep oilaimyn. — I don’t know. I think he will be here tomorrow."
    ],
    [
     "A",
     "Жақсы. Ертеңге дейін!",
     "Jaqsy. Erteñge deiın! — Good. See you tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "Who sent B a message?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What did Tom say?",
     "a": [
      "That he had found something",
      "he found something"
     ]
    },
    {
     "q": "When does B think Tom will come?",
     "a": [
      "Tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Алдымен, содан кейін: telling events in order",
  "goal": "Tell a series of past events in order, saying what happened first, next and after something else.",
  "can": [
   "Order events with алдымен, содан кейін and кейіннен",
   "Say “after doing” with -ғаннан / -геннен кейін: жұмысты аяқтағаннан кейін",
   "Join two past actions with -ып / -іп: Ол оларға 1945 жылы қосылып, 1958 жылға дейін қалды"
  ],
  "words": [
   [
    "алдымен",
    "first, at first",
    "adv",
    "aldymen"
   ],
   [
    "содан кейін",
    "then, after that",
    "phrase",
    "sodan keiın"
   ],
   [
    "кейіннен",
    "later, subsequently",
    "adv",
    "keiınnen"
   ],
   [
    "аяқтау",
    "to finish",
    "v",
    "aiaqtau"
   ],
   [
    "қосылу",
    "to join",
    "v",
    "qosylu"
   ],
   [
    "қалу",
    "to stay, to remain",
    "v",
    "qalu"
   ],
   [
    "апат",
    "accident, crash",
    "n",
    "apat"
   ],
   [
    "жүргізуші",
    "driver",
    "n",
    "jürgızuşı"
   ],
   [
    "жарақат",
    "injury",
    "n",
    "jaraqat"
   ],
   [
    "уақытша",
    "temporarily",
    "adv",
    "uaqytşa"
   ],
   [
    "сахна",
    "stage",
    "n",
    "sahna"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "Use -ғаннан кейін for “after doing”: **Осы жұмысты аяқтағаннан кейін үйге қайта аласың** (You can go home after you have finished this work).",
   "body": [
    "**Алдымен** (first) opens a sequence, **содан кейін** (then, after that) moves it on, and **кейіннен** (later, subsequently) adds a later step. The news report in this unit does exactly this: **Алдымен ол … ауруханасына түсті** (He was first admitted to … hospital) and **Кейіннен ол … ауруханасына жатқызылды** (He was later moved to … hospital). **Содан кейін** works the same way: **Содан кейін құйындатқан дәруіштер сахнаға шықты** (Then the whirling dervishes came on stage).",
    "To say *after doing X*, add **-ған / -ген / -қан / -кен** to the verb, then the ablative **-нан / -нен**, then **кейін**: **аяқта-ған-нан кейін** (after finishing), **көш-кен-нен кейін** (after moving): **Каталонияның астанасына көшкеннен кейін Видал осы клубтың 49 ойынында ойнады** (After moving to the Catalan capital, Vidal played in 49 of the club’s games).",
    "After a noun, use the ablative **-дан / -ден / -тан / -тен** + **кейін**: **Пике кіші 2009 жылғы венгриялық гран приден кейін жұмыстан шығарылды** (Piquet Jr. was sacked after the 2009 Hungarian Grand Prix). With a length of time it means *later*: **Төрт жылдан кейін патент берілді** (Four years later a patent was granted).",
    "Two actions in a row can be chained with **-ып / -іп / -п** on the first verb; only the last verb carries the tense and person: **Ол оларға 1945 жылы қосылып, 1958 жылға дейін қалды** (He joined them in 1945 and stayed until 1958) — **қосыл-ып** (joined, and …), **қал-ды** (stayed)."
   ],
   "ex": [
    [
     "Осы жұмысты аяқтағаннан кейін үйге қайта аласың.",
     "Osy jūmysty aiaqtağannan keiın üige qaita alasyñ. — You can go home after you have finished this work."
    ],
    [
     "Каталонияның астанасына көшкеннен кейін Видал осы клубтың 49 ойынында ойнады.",
     "Kataloniianyñ astanasyna köşkennen keiın Vidal osy klubtyñ 49 oiynynda oinady. — After moving to the Catalan capital, Vidal played in 49 of the club’s games."
    ],
    [
     "Содан кейін құйындатқан дәруіштер сахнаға шықты.",
     "Sodan keiın qūiyndatqan däruışter sahnağa şyqty. — Then the whirling dervishes came on stage."
    ],
    [
     "Ол оларға 1945 жылы қосылып, 1958 жылға дейін қалды.",
     "Ol olarğa 1945 jyly qosylyp, 1958 jylğa deiın qaldy. — He joined them in 1945 and stayed until 1958."
    ],
    [
     "Пике кіші 2009 жылғы венгриялық гран приден кейін жұмыстан шығарылды.",
     "Pike kışı 2009 jylğy vengriialyq gran priden keiın jūmystan şyğaryldy. — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ]
   ],
   "drills": [
    [
     "Say in Kazakh with -ғаннан кейін: You can go home after you have finished this work.",
     [
      "Осы жұмысты аяқтағаннан кейін үйге қайта аласың."
     ]
    ],
    [
     "Say in Kazakh with -ып: He joined them in 1945 and stayed until 1958.",
     [
      "Ол оларға 1945 жылы қосылып, 1958 жылға дейін қалды."
     ]
    ],
    [
     "Translate with содан кейін: Then the whirling dervishes came on stage.",
     [
      "Содан кейін құйындатқан дәруіштер сахнаға шықты."
     ]
    ],
    [
     "Translate with алдымен: At first he was admitted to the James Paget Hospital in Great Yarmouth.",
     [
      "Алдымен ол Грейт-Ярмуттегі Джеймс Пейджет ауруханасына түсті."
     ]
    ],
    [
     "Translate with -дан кейін: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "Пике кіші 2009 жылғы венгриялық гран приден кейін жұмыстан шығарылды."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Жолда апат (An accident on the road)",
   "lines": [
    [
     "A",
     "Не болды?",
     "Ne boldy? — What happened?"
    ],
    [
     "B",
     "Жолда апат болды.",
     "Jolda apat boldy. — There was an accident on the road."
    ],
    [
     "A",
     "Жүргізуші қалай?",
     "Jürgızuşı qalai? — How is the driver?"
    ],
    [
     "B",
     "Алдымен ол ауруханаға түсті.",
     "Aldymen ol auruhanağa tüstı. — First he was admitted to hospital."
    ],
    [
     "A",
     "Содан кейін не болды?",
     "Sodan keiın ne boldy? — What happened after that?"
    ],
    [
     "B",
     "Кейіннен ол басқа ауруханаға жатқызылды.",
     "Keiınnen ol basqa auruhanağa jatqyzyldy. — Later he was moved to another hospital."
    ],
    [
     "A",
     "Жол жабылды ма?",
     "Jol jabyldy ma? — Was the road closed?"
    ],
    [
     "B",
     "Иә, жол уақытша жабылды.",
     "Iä, jol uaqytşa jabyldy. — Yes, the road was temporarily closed."
    ]
   ],
   "qs": [
    {
     "q": "Where was the driver taken first?",
     "a": [
      "To hospital",
      "to a hospital"
     ]
    },
    {
     "q": "Was the road closed?",
     "a": [
      "Yes, temporarily",
      "yes"
     ]
    }
   ]
  },
  "text": {
   "title": "Көлік үйге соғылды (A car hits a house)",
   "kind": "Article",
   "paras": [
    [
     "Үй ішінде үш адам болғанымен, көлік үйге соғылғанда ешкім жарақат алмады. Дегенмен жүргізуші басына ауыр жарақаттарды алды.",
     "Üi ışınde üş adam bolğanymen, kölık üige soğylğanda eşkım jaraqat almady. Degenmen jürgızuşı basyna auyr jaraqattardy aldy. — Although three people were inside the house when the car hit it, none of them was hurt. However, the driver suffered serious head injuries."
    ],
    [
     "Апат болған жол уақытша жабылды, ал төтенше жағдайлар қызметі жүргізушіні қызыл Audi TT көлігінен босатты.",
     "Apat bolğan jol uaqytşa jabyldy, al tötenşe jağdailar qyzmetı jürgızuşını qyzyl Audi TT kölıgınen bosatty. — The road where the crash happened was temporarily closed while the emergency services freed the driver from the red Audi TT."
    ],
    [
     "Алдымен ол Грейт-Ярмуттегі Джеймс Пейджет ауруханасына түсті. Кейіннен ол жатқан ауруханадан Кэмбридждегі Адденбрук ауруханасына жатқызылды.",
     "Aldymen ol Greit-Iarmuttegı Djeims Peidjet auruhanasyna tüstı. Keiınnen ol jatqan auruhanadan Kembridjdegı Addenbruk auruhanasyna jatqyzyldy. — He was first admitted to the James Paget Hospital in Great Yarmouth. He was later moved from that hospital to Addenbrooke’s Hospital in Cambridge."
    ]
   ],
   "qs": [
    {
     "q": "Was anyone inside the house hurt?",
     "a": [
      "No",
      "no one was hurt"
     ]
    },
    {
     "q": "Which hospital was the driver taken to first?",
     "a": [
      "The James Paget Hospital",
      "James Paget Hospital in Great Yarmouth"
     ]
    },
    {
     "q": "Where was he moved later?",
     "a": [
      "To Addenbrooke’s Hospital in Cambridge",
      "Addenbrooke’s Hospital"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-ғандықтан, өйткені: giving reasons",
  "goal": "Explain why something happens or happened, with a reason clause, a reason sentence or a cause noun.",
  "can": [
   "Give the reason first with -ғандықтан / -гендіктен: климаты жылы болғандықтан",
   "Add the reason after the main statement with өйткені",
   "Name a cause with … себебінен and refer back with осы себепті"
  ],
  "words": [
   [
    "климат",
    "climate",
    "n",
    "klimat"
   ],
   [
    "өйткені",
    "because",
    "conj",
    "öitkenı"
   ],
   [
    "себеп",
    "reason, cause",
    "n",
    "sebep"
   ],
   [
    "үйкеліс",
    "friction",
    "n",
    "üikelıs"
   ],
   [
    "мұзды",
    "icy",
    "adj",
    "mūzdy"
   ],
   [
    "қарлы",
    "snowy",
    "adj",
    "qarly"
   ],
   [
    "автобус",
    "bus",
    "n",
    "avtobus"
   ],
   [
    "билет",
    "ticket",
    "n",
    "bilet"
   ],
   [
    "толы",
    "full",
    "adj",
    "toly"
   ],
   [
    "қауырсын",
    "feather",
    "n",
    "qauyrsyn"
   ],
   [
    "ұшу",
    "to fly",
    "v",
    "ūşu"
   ],
   [
    "ине",
    "needle",
    "n",
    "ine"
   ],
   [
    "жөн",
    "right, advisable",
    "adj",
    "jön"
   ]
  ],
  "grammar": {
   "title": "Giving reasons: -ғандықтан, өйткені, себебінен",
   "summary": "Add -ғандықтан to a verb to put the reason first: **Таяу Шығыстың климаты жылы болғандықтан, үй аса маңызды болмаған** (Because the climate of the Middle East was warm, the house was not very important).",
   "body": [
    "**-ғандықтан / -гендіктен** turns a clause into a reason that comes before the main statement: **бол-ған-дық-тан** (because it was / is). **Таяу Шығыстың климаты жылы болғандықтан, үй аса маңызды болмаған**. A comma separates the reason from the result: **Мұзды және қарлы жолдарда үйкеліс аз болғандықтан, жалаң асфальтта жүргендей жүре алмайсыз** (On icy and snowy roads friction is low, so you cannot drive as you would on bare asphalt).",
    "The same ending can sit on the **-атын** form for something that usually happens: **Ауданаралық автобустар көбінесе толы болатындықтан, билетті бірнеше күн бұрын сатып алған жөн** (As the inter-district buses are often full, it is advisable to buy a ticket a few days in advance) — **бол-атын-дық-тан**.",
    "**өйткені** (because) puts the reason after the main statement, as a full clause with its own verb: **Көп адам оларды динозаврлар деп ойламайды, өйткені олардың қауырсындары бар және ұша алады** (Many people don’t think of them as dinosaurs, because they have feathers and can fly).",
    "When the cause is a noun, use **себебінен** (because of) after it: **Болат ине беттік керіліс себебінен судың үстінде қалқып тұрады** (The steel needle floats on the water because of surface tension). **Осы себепті** (for this reason) points back to a cause already given in the previous sentence."
   ],
   "ex": [
    [
     "Таяу Шығыстың климаты жылы болғандықтан, үй аса маңызды болмаған.",
     "Taiau Şyğystyñ klimaty jyly bolğandyqtan, üi asa mañyzdy bolmağan. — Because the climate of the Middle East was warm, the house was not very important."
    ],
    [
     "Мұзды және қарлы жолдарда үйкеліс аз болғандықтан, жалаң асфальтта жүргендей жүре алмайсыз.",
     "Mūzdy jäne qarly joldarda üikelıs az bolğandyqtan, jalañ asfaltta jürgendei jüre almaisyz. — On icy and snowy roads friction is low, so you cannot drive as you would on bare asphalt."
    ],
    [
     "Ауданаралық автобустар көбінесе толы болатындықтан, билетті бірнеше күн бұрын сатып алған жөн.",
     "Audanaralyq avtobustar köbınese toly bolatyndyqtan, bilettı bırneşe kün būryn satyp alğan jön. — As the inter-district buses are often full, it is advisable to buy a ticket a few days in advance."
    ],
    [
     "Көп адам оларды динозаврлар деп ойламайды, өйткені олардың қауырсындары бар және ұша алады.",
     "Köp adam olardy dinozavrlar dep oilamaidy, öitkenı olardyñ qauyrsyndary bar jäne ūşa alady. — Many people don’t think of them as dinosaurs, because they have feathers and can fly."
    ],
    [
     "Болат ине беттік керіліс себебінен судың үстінде қалқып тұрады.",
     "Bolat ine bettık kerılıs sebebınen sudyñ üstınde qalqyp tūrady. — The steel needle floats on the water because of surface tension."
    ]
   ],
   "drills": [
    [
     "Translate with -ғандықтан: Because the climate of the Middle East was warm, the house was not very important.",
     [
      "Таяу Шығыстың климаты жылы болғандықтан, үй аса маңызды болмаған."
     ]
    ],
    [
     "Translate with өйткені: Many people don’t think of them as dinosaurs, because they have feathers and can fly.",
     [
      "Көп адам оларды динозаврлар деп ойламайды, өйткені олардың қауырсындары бар және ұша алады."
     ]
    ],
    [
     "Translate with себебінен: The steel needle floats on the water because of surface tension.",
     [
      "Болат ине беттік керіліс себебінен судың үстінде қалқып тұрады."
     ]
    ],
    [
     "Translate with -атындықтан: As the inter-district buses are often full, it is advisable to buy a ticket a few days in advance.",
     [
      "Ауданаралық автобустар көбінесе толы болатындықтан, билетті бірнеше күн бұрын сатып алған жөн."
     ]
    ],
    [
     "Translate with -ғандықтан: On icy and snowy roads friction is low, so you cannot drive as you would on bare asphalt.",
     [
      "Мұзды және қарлы жолдарда үйкеліс аз болғандықтан, жалаң асфальтта жүргендей жүре алмайсыз."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Неге автобуспен? (Why by bus?)",
   "lines": [
    [
     "A",
     "Неге билетті бүгін сатып аласың?",
     "Nege bilettı bügın satyp alasyñ? — Why are you buying the ticket today?"
    ],
    [
     "B",
     "Автобустар көбінесе толы болатындықтан, билетті бірнеше күн бұрын сатып алған жөн.",
     "Avtobustar köbınese toly bolatyndyqtan, bilettı bırneşe kün būryn satyp alğan jön. — As the buses are often full, it is advisable to buy the ticket a few days in advance."
    ],
    [
     "A",
     "Көлікпен бару қиын ба?",
     "Kölıkpen baru qiyn ba? — Is it hard to go by car?"
    ],
    [
     "B",
     "Иә, жолдар мұзды, өйткені күн суық.",
     "Iä, joldar mūzdy, öitkenı kün suyq. — Yes, the roads are icy, because it is cold."
    ],
    [
     "A",
     "Иә, мұзды жолдарда үйкеліс аз.",
     "Iä, mūzdy joldarda üikelıs az. — Yes, on icy roads friction is low."
    ],
    [
     "B",
     "Сондықтан мен автобуспен барамын.",
     "Sondyqtan men avtobuspen baramyn. — That is why I am going by bus."
    ]
   ],
   "qs": [
    {
     "q": "Why does B buy the ticket early?",
     "a": [
      "Because the buses are often full",
      "the buses are often full"
     ]
    },
    {
     "q": "Why is it hard to go by car?",
     "a": [
      "The roads are icy",
      "because the roads are icy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend (80–150 words) explaining a travel decision you have made, for example why you are going by bus, and give at least three reasons.",
   "sub": "Uses one -ғандықтан / -атындықтан clause, one sentence with өйткені, and refers back to a reason with осы себепті.",
   "use": [
    "өйткені",
    "үйкеліс",
    "билет"
   ],
   "model": [
    "Жолдар мұзды, өйткені күн суық. Мұзды жолдарда үйкеліс аз болғандықтан, көлікпен бару қиын. Осы себепті мен автобуспен барамын. Автобустар көбінесе толы болатындықтан, билетті бірнеше күн бұрын сатып алдым.",
    "The model links four sentences with three different reason devices and keeps the result after each reason."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ешқашан, әлі: experiences and results so far",
  "goal": "Say what you have and have never done, what has not happened yet, and how long ago something happened.",
  "can": [
   "Say never with ешқашан + a negative verb: Алжир ешқашан өз туын өзгертпеген",
   "Say not yet with әлі + a negative past: Мен әлі жұмыс таппадым",
   "Deny a past event with -ған жоқ and say how long ago with бұрын: Пәтердің ішінде ешкім болған жоқ"
  ],
  "words": [
   [
    "ешқашан",
    "never",
    "adv",
    "eşqaşan"
   ],
   [
    "әлі",
    "still, yet",
    "adv",
    "älı"
   ],
   [
    "бұрын",
    "ago, before",
    "adv",
    "būryn"
   ],
   [
    "ғана",
    "only, just",
    "particle",
    "ğana"
   ],
   [
    "ешкім",
    "nobody",
    "n",
    "eşkım"
   ],
   [
    "үйлену",
    "to get married",
    "v",
    "üilenu"
   ],
   [
    "ұмыту",
    "to forget",
    "v",
    "ūmytu"
   ],
   [
    "ту",
    "flag",
    "n",
    "tu"
   ],
   [
    "өзгерту",
    "to change",
    "v",
    "özgertu"
   ],
   [
    "көру",
    "to see",
    "v",
    "köru"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: ешқашан, әлі, -ған жоқ",
   "summary": "**ешқашан** (never) needs a negative verb: **Мен бұл күнді ешқашан ұмытпаймын** (I will never forget this day).",
   "body": [
    "**ешқашан** (never) always goes with a negative verb. With the present-future it means *never do / will never*: **Мен бұл күнді ешқашан ұмытпаймын** (I will never forget this day). With the **-ған / -ген** perfect it covers the whole time up to now: **Алжир ешқашан өз туын өзгертпеген** (Algeria has never changed its flag) — **өзгерт-пе-ген**, change + not + perfect.",
    "**әлі** (still, yet) with a negative past means *not yet*: **Мен әлі жұмыс таппадым** (I still haven’t found work). With a positive verb it means *still*: **Ай әлі жарқырап тұр** (The moon is still shining).",
    "**-ған / -ген жоқ** is a common way to say *did not / has not*: **Пәтердің ішінде ешкім болған жоқ** (No one was inside the apartment). With a person, the ending goes on **жоқ**: **Жоқ, үйленген жоқпын** (No, I am not married — literally, I have not married).",
    "**бұрын** (ago) follows the amount of time: **Сегіз жыл бұрын үйлендім** (I got married eight years ago). Add **ғана** (only, just) for something very recent: **Мен оны үш сағат бұрын ғана көрдім** (I saw her only three hours ago)."
   ],
   "ex": [
    [
     "Мен бұл күнді ешқашан ұмытпаймын.",
     "Men būl kündı eşqaşan ūmytpaimyn. — I will never forget this day."
    ],
    [
     "Алжир ешқашан өз туын өзгертпеген.",
     "Aljir eşqaşan öz tuyn özgertpegen. — Algeria has never changed its flag."
    ],
    [
     "Мен әлі жұмыс таппадым.",
     "Men älı jūmys tappadym. — I still haven’t found work."
    ],
    [
     "Пәтердің ішінде ешкім болған жоқ.",
     "Päterdıñ ışınde eşkım bolğan joq. — No one was inside the apartment."
    ],
    [
     "Жоқ, үйленген жоқпын.",
     "Joq, üilengen joqpyn. — No, I am not married."
    ],
    [
     "Мен оны үш сағат бұрын ғана көрдім.",
     "Men ony üş sağat būryn ğana kördım. — I saw her only three hours ago."
    ]
   ],
   "drills": [
    [
     "Say in Kazakh: I will never forget this day.",
     [
      "Мен бұл күнді ешқашан ұмытпаймын."
     ]
    ],
    [
     "Say in Kazakh with әлі: I still haven’t found work.",
     [
      "Мен әлі жұмыс таппадым."
     ]
    ],
    [
     "Say in Kazakh with the -ген perfect: Algeria has never changed its flag.",
     [
      "Алжир ешқашан өз туын өзгертпеген."
     ]
    ],
    [
     "Say in Kazakh with -ған жоқ: No one was inside the apartment.",
     [
      "Пәтердің ішінде ешкім болған жоқ."
     ]
    ],
    [
     "Say in Kazakh with ғана: I saw her only three hours ago.",
     [
      "Мен оны үш сағат бұрын ғана көрдім."
     ]
    ],
    [
     "Answer with -ген жоқпын: No, I am not married.",
     [
      "Жоқ, үйленген жоқпын."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Жаңалық бар ма? (Any news?)",
   "lines": [
    [
     "A",
     "Жаңалық бар ма?",
     "Jañalyq bar ma? — Any news?"
    ],
    [
     "B",
     "Жоқ. Мен әлі жұмыс таппадым.",
     "Joq. Men älı jūmys tappadym. — No. I still haven’t found work."
    ],
    [
     "A",
     "Томды көрдің бе?",
     "Tomdy kördıñ be? — Have you seen Tom?"
    ],
    [
     "B",
     "Иә, мен оны үш сағат бұрын ғана көрдім.",
     "Iä, men ony üş sağat būryn ğana kördım. — Yes, I saw him only three hours ago."
    ],
    [
     "A",
     "Ол үйленді ме?",
     "Ol üilendı me? — Did he get married?"
    ],
    [
     "B",
     "Жоқ, ол үйленген жоқ.",
     "Joq, ol üilengen joq. — No, he hasn’t got married."
    ],
    [
     "A",
     "Ал сен үйленгенсің бе?",
     "Al sen üilengensıñ be? — And are you married?"
    ],
    [
     "B",
     "Жоқ, үйленген жоқпын.",
     "Joq, üilengen joqpyn. — No, I am not married."
    ]
   ],
   "qs": [
    {
     "q": "Has B found work?",
     "a": [
      "No",
      "not yet"
     ]
    },
    {
     "q": "When did B see Tom?",
     "a": [
      "Three hours ago",
      "only three hours ago"
     ]
    },
    {
     "q": "Is Tom married?",
     "a": [
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-у, -лық: verbs and qualities as nouns",
  "goal": "Use verbal nouns in -у and abstract nouns in -лық / -лік as subjects and objects in general statements.",
  "can": [
   "Use an -у verbal noun as a subject: Бұл мәселені шешу оңай емес",
   "Give the -у noun cases and possessives: шындықты айтудан қорқады, жауап беруі тиіс",
   "Use abstract nouns in -лық / -лік / -дық: бейбітшілік, шындық, амандық"
  ],
  "words": [
   [
    "шешу",
    "to solve; solving",
    "v",
    "şeşu"
   ],
   [
    "жүзу",
    "to swim; swimming",
    "v",
    "jüzu"
   ],
   [
    "қауіпті",
    "dangerous",
    "adj",
    "qauıptı"
   ],
   [
    "сау",
    "healthy",
    "adj",
    "sau"
   ],
   [
    "шындық",
    "truth",
    "n",
    "şyndyq"
   ],
   [
    "бейбітшілік",
    "peace",
    "n",
    "beibıtşılık"
   ],
   [
    "амандық",
    "well-being, safety",
    "n",
    "amandyq"
   ],
   [
    "білім",
    "education, knowledge",
    "n",
    "bılım"
   ],
   [
    "сапа",
    "quality",
    "n",
    "sapa"
   ],
   [
    "талап",
    "requirement, standard",
    "n",
    "talap"
   ],
   [
    "тиіс",
    "must, obliged",
    "adj",
    "tiıs"
   ],
   [
    "қалау",
    "to want",
    "v",
    "qalau"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: -у verbal nouns and -лық abstract nouns",
   "summary": "A verb stem + -у works as a noun: **Бұл мәселені шешу оңай емес** (This problem isn’t easy to solve).",
   "body": [
    "Any verb stem + **-у** gives a verbal noun that can be the subject of a sentence, like English *-ing* or *to …*: **шеш-у** (solving), **жүз-у** (swimming). **Бұл мәселені шешу оңай емес** (This problem isn’t easy to solve) — the object **мәселені** keeps its accusative, so inside its own phrase the -у noun still acts like a verb. Likewise **Қыста жүзу сау адамдар үшін қауіпті емес** (Winter swimming isn’t dangerous for healthy people).",
    "The -у noun takes case endings like any noun. The verb **қорқу** (to fear) wants the ablative: **Том шындықты айтудан қорқады** (Tom is afraid to tell the truth) — **айт-у-дан**. Comparisons use the ablative too: **Сіз ағыннан шыққанда артқа қарай жүзу қалыпты жүзуден қиынырақ болмайды** (Once you are out of the current, swimming back is no harder than normal swimming).",
    "With a possessive ending (**-уы / -уі**) the -у noun has its own subject, which is how formal Kazakh states requirements: **Жоғары білім сапасы ең жоғары халықаралық талаптарға жауап беруі тиіс** (The quality of higher education must meet the highest international standards) — **бер-у-і тиіс**, literally *its answering is due*.",
    "**-лық / -лік / -дық / -дік / -тық / -тік** make abstract nouns: **шын** (true, as in **Шын ба?**) → **шындық** (truth). Abstract nouns behave like ordinary nouns, with the accusative when they are objects: **Барлығы бейбітшілікті қалайды, иә?** (Everyone wants peace, right?); **Тек шындықты ғана айт** (Tell just the truth). **Амандық** (well-being) appears in a fixed wish: **Амандық болса тағы кездесерміз** (If all goes well, we will meet again)."
   ],
   "ex": [
    [
     "Бұл мәселені шешу оңай емес.",
     "Būl mäselenı şeşu oñai emes. — This problem isn’t easy to solve."
    ],
    [
     "Қыста жүзу сау адамдар үшін қауіпті емес.",
     "Qysta jüzu sau adamdar üşın qauıptı emes. — Winter swimming isn’t dangerous for healthy people."
    ],
    [
     "Том шындықты айтудан қорқады.",
     "Tom şyndyqty aitudan qorqady. — Tom is afraid to tell the truth."
    ],
    [
     "Жоғары білім сапасы ең жоғары халықаралық талаптарға жауап беруі тиіс.",
     "Joğary bılım sapasy eñ joğary halyqaralyq talaptarğa jauap beruı tiıs. — The quality of higher education must meet the highest international standards."
    ],
    [
     "Барлығы бейбітшілікті қалайды, иә?",
     "Barlyğy beibıtşılıktı qalaidy, iä? — Everyone wants peace, right?"
    ],
    [
     "Амандық болса тағы кездесерміз.",
     "Amandyq bolsa tağy kezdesermız. — If all goes well, we will meet again."
    ]
   ],
   "drills": [
    [
     "Say in Kazakh with an -у noun: This problem isn’t easy to solve.",
     [
      "Бұл мәселені шешу оңай емес."
     ]
    ],
    [
     "Say in Kazakh: Winter swimming isn’t dangerous for healthy people.",
     [
      "Қыста жүзу сау адамдар үшін қауіпті емес."
     ]
    ],
    [
     "Say in Kazakh with -удан: Tom is afraid to tell the truth.",
     [
      "Том шындықты айтудан қорқады."
     ]
    ],
    [
     "Say in Kazakh: Everyone wants peace, right?",
     [
      "Барлығы бейбітшілікті қалайды, иә?"
     ]
    ],
    [
     "Say in Kazakh with шындық: Tell just the truth.",
     [
      "Тек шындықты ғана айт."
     ]
    ],
    [
     "Say in Kazakh with амандық: If all goes well, we will meet again.",
     [
      "Амандық болса тағы кездесерміз."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Қыста жүзу (Winter swimming)",
   "lines": [
    [
     "A",
     "Қыста жүзу қауіпті ме?",
     "Qysta jüzu qauıptı me? — Is winter swimming dangerous?"
    ],
    [
     "B",
     "Жоқ, қыста жүзу сау адамдар үшін қауіпті емес.",
     "Joq, qysta jüzu sau adamdar üşın qauıptı emes. — No, winter swimming isn’t dangerous for healthy people."
    ],
    [
     "A",
     "Мен жүзуден қорқамын.",
     "Men jüzuden qorqamyn. — I am afraid of swimming."
    ],
    [
     "B",
     "Жүзу қиын емес.",
     "Jüzu qiyn emes. — Swimming isn’t difficult."
    ],
    [
     "A",
     "Рас па? Бұл мәселені шешу оңай емес.",
     "Ras pa? Būl mäselenı şeşu oñai emes. — Really? This problem isn’t easy to solve."
    ],
    [
     "B",
     "Тек шындықты ғана айт: суық судан қорқасың ба?",
     "Tek şyndyqty ğana ait: suyq sudan qorqasyñ ba? — Tell just the truth: are you afraid of cold water?"
    ],
    [
     "A",
     "Иә. Амандық болса тағы кездесерміз!",
     "Iä. Amandyq bolsa tağy kezdesermız! — Yes. If all goes well, we will meet again!"
    ]
   ],
   "qs": [
    {
     "q": "Is winter swimming dangerous for healthy people, according to B?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What is A afraid of?",
     "a": [
      "Swimming",
      "cold water"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion paragraph (80–150 words) on whether swimming in winter is a good idea. Use -у verbal nouns as subjects and at least one abstract noun in -лық / -лік / -дық.",
   "sub": "Uses at least two -у nouns as subjects (жүзу, шешу), one -у noun with a case ending, and one abstract noun such as шындық or амандық.",
   "use": [
    "жүзу",
    "қауіпті",
    "сау"
   ],
   "model": [
    "Менің ойымша, жүзу өте маңызды. Қыста жүзу сау адамдар үшін қауіпті емес. Кейбір адамдар жүзуден қорқады, бірақ жүзу қиын емес. Шындықты айту оңай емес: бұл мәселені шешу оңай емес, бірақ мүмкін.",
    "The model uses -у nouns as subjects and with the ablative, and the abstract noun шындық as an object."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Байланысты, әкелді: cause and effect",
  "goal": "Link causes and effects in factual texts and reports.",
  "can": [
   "Give a cause with the dative + байланысты: газдың жылыстауына байланысты жарылды",
   "Say what something led to with -ға әкелген and себеп болды",
   "Report results with нәтижесінде, әсерінен and тудырады"
  ],
  "words": [
   [
    "байланысты",
    "because of; depending on",
    "postp",
    "bailanysty"
   ],
   [
    "әкелу",
    "to lead to, to bring",
    "v",
    "äkelu"
   ],
   [
    "әсер",
    "effect, influence",
    "n",
    "äser"
   ],
   [
    "балық",
    "fish",
    "n",
    "balyq"
   ],
   [
    "тудыру",
    "to cause, to give rise to",
    "v",
    "tudyru"
   ],
   [
    "ластанған",
    "polluted",
    "adj",
    "lastanğan"
   ],
   [
    "тыныс алу",
    "to breathe",
    "v",
    "tynys alu"
   ],
   [
    "зарар",
    "harm",
    "n",
    "zarar"
   ],
   [
    "нашар",
    "bad",
    "adj",
    "naşar"
   ],
   [
    "кедергі",
    "obstacle, hindrance",
    "n",
    "kedergı"
   ],
   [
    "мөлшер",
    "amount",
    "n",
    "mölşer"
   ],
   [
    "теңіз",
    "sea",
    "n",
    "teñız"
   ],
   [
    "газ",
    "gas",
    "n",
    "gaz"
   ]
  ],
  "grammar": {
   "title": "Cause and effect in factual Kazakh",
   "summary": "The dative + байланысты names a cause: **Балық көбінесе сулардағы токсиндердің жоғары концентрацияларына байланысты өледі** (Fish often die because of the high concentrations of the toxin in the waters).",
   "body": [
    "The dative + **байланысты** names the cause of an event: **Хабарларға сай Макбет көшесіндегі пәтер газдың жылыстауына байланысты жарылды** (According to reports, the apartment on Macbeth Street exploded because of a gas leak) — **жылыстау-ы-на байланысты**. The same phrase can mean *depending on*: **Карри сұйықтықтың мөлшеріне байланысты «құрғақ» немесе «дымқыл» болуы мүмкін** (A curry can be “dry” or “wet” depending on the amount of liquid).",
    "**себеп болды** (was the cause) takes the effect in the dative and the cause as its subject: **Кейде күш қолданылған наразылықтарға сайлаудың 2011 жылдан бері өткізілмеуі себеп болды** (The sometimes violent protests were caused by the failure to hold elections since 2011) — here the cause is itself an -у noun, **өткізіл-ме-у-і**.",
    "**әкел-** (to lead to) also takes the result in the dative; its participle **әкелген** describes a cause before its noun: **Қонуды доғаруға әкелген нашар ауа райы іздеуге де кедергі жасады** (The same bad weather that had caused the aborted landing also hampered the search).",
    "Reports often put the cause in a noun phrase and close it with **нәтижесінде** (as a result of) or **әсерінен** (under the effect of): **Желдер мен толқындар әсерінен ауаға тараған ластанған сумен тыныс алу нәтижесінде адамдарға зарар келуі мүмкін** (People can be harmed as a result of breathing polluted water carried into the air by wind and waves). With **тудырады** (causes) the cause is the subject: the reading text says the red tide **is caused** by an unusual concentration of a sea organism — **… концентрациясы тудырады**."
   ],
   "ex": [
    [
     "Балық көбінесе сулардағы токсиндердің жоғары концентрацияларына байланысты өледі.",
     "Balyq köbınese sulardağy toksinderdıñ joğary kontsentratsiialaryna bailanysty öledı. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Хабарларға сай Макбет көшесіндегі пәтер газдың жылыстауына байланысты жарылды.",
     "Habarlarğa sai Makbet köşesındegı päter gazdyñ jylystauyna bailanysty jaryldy. — According to reports, the apartment on Macbeth Street exploded because of a gas leak."
    ],
    [
     "Карри сұйықтықтың мөлшеріне байланысты «құрғақ» немесе «дымқыл» болуы мүмкін.",
     "Karri sūiyqtyqtyñ mölşerıne bailanysty «qūrğaq» nemese «dymqyl» boluy mümkın. — A curry can be “dry” or “wet” depending on the amount of liquid."
    ],
    [
     "Кейде күш қолданылған наразылықтарға сайлаудың 2011 жылдан бері өткізілмеуі себеп болды.",
     "Keide küş qoldanylğan narazylyqtarğa sailaudyñ 2011 jyldan berı ötkızılmeuı sebep boldy. — The sometimes violent protests were caused by the failure to hold elections since 2011."
    ],
    [
     "Қонуды доғаруға әкелген нашар ауа райы іздеуге де кедергі жасады.",
     "Qonudy doğaruğa äkelgen naşar aua raiy ızdeuge de kedergı jasady. — The same bad weather that had caused the aborted landing also hampered the search."
    ]
   ],
   "drills": [
    [
     "Translate with байланысты: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Балық көбінесе сулардағы токсиндердің жоғары концентрацияларына байланысты өледі."
     ]
    ],
    [
     "Translate with байланысты: According to reports, the apartment on Macbeth Street exploded because of a gas leak.",
     [
      "Хабарларға сай Макбет көшесіндегі пәтер газдың жылыстауына байланысты жарылды."
     ]
    ],
    [
     "Translate with байланысты (depending on): A curry can be “dry” or “wet” depending on the amount of liquid.",
     [
      "Карри сұйықтықтың мөлшеріне байланысты «құрғақ» немесе «дымқыл» болуы мүмкін."
     ]
    ],
    [
     "Translate with әкелген: The bad weather that had caused the aborted landing also hampered the search.",
     [
      "Қонуды доғаруға әкелген нашар ауа райы іздеуге де кедергі жасады."
     ]
    ],
    [
     "Translate with себеп болды: The sometimes violent protests were caused by the failure to hold elections since 2011.",
     [
      "Кейде күш қолданылған наразылықтарға сайлаудың 2011 жылдан бері өткізілмеуі себеп болды."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Бүгінгі жаңалықтар (Today’s news)",
   "lines": [
    [
     "A",
     "Бүгін жаңалық бар ма?",
     "Bügın jañalyq bar ma? — Is there any news today?"
    ],
    [
     "B",
     "Иә. Пәтер газдың жылыстауына байланысты жарылды.",
     "Iä. Päter gazdyñ jylystauyna bailanysty jaryldy. — Yes. An apartment exploded because of a gas leak."
    ],
    [
     "A",
     "Адамдарға зарар келді ме?",
     "Adamdarğa zarar keldı me? — Were people harmed?"
    ],
    [
     "B",
     "Жоқ, пәтердің ішінде ешкім болған жоқ.",
     "Joq, päterdıñ ışınde eşkım bolğan joq. — No, no one was inside the apartment."
    ],
    [
     "A",
     "Ал теңізде не болды?",
     "Al teñızde ne boldy? — And what happened at sea?"
    ],
    [
     "B",
     "Балық көбінесе сулардағы токсиндердің жоғары концентрацияларына байланысты өледі.",
     "Balyq köbınese sulardağy toksinderdıñ joğary kontsentratsiialaryna bailanysty öledı. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "A",
     "Бұл адамдарға да әсер ете ме?",
     "Būl adamdarğa da äser ete me? — Does this affect people too?"
    ],
    [
     "B",
     "Иә, ластанған сумен тыныс алу нәтижесінде адамдарға зарар келуі мүмкін.",
     "Iä, lastanğan sumen tynys alu nätijesınde adamdarğa zarar keluı mümkın. — Yes, people can be harmed as a result of breathing polluted water."
    ]
   ],
   "qs": [
    {
     "q": "Why did the apartment explode?",
     "a": [
      "Because of a gas leak",
      "a gas leak"
     ]
    },
    {
     "q": "Was anyone inside the apartment?",
     "a": [
      "No",
      "no one"
     ]
    }
   ]
  },
  "text": {
   "title": "Қызыл су (Red tide)",
   "kind": "Article",
   "paras": [
    [
     "Қызыл судың көтерілуін Karenia brevis деп аталатын табиғи жалғыз жасушалы теңіз ағзасының қалыптыдан тыс концентрациясы тудырады. Табиғи факторлар өзара қақтығысып, балдырлардың қарқынды көбеюіне тамаша жағдай жасауы мүмкін.",
     "Qyzyl sudyñ köterıluın Karenia brevis dep atalatyn tabiği jalğyz jasuşaly teñız ağzasynyñ qalyptydan tys kontsentratsiiasy tudyrady. Tabiği faktorlar özara qaqtyğysyp, baldyrlardyñ qarqyndy köbeiuıne tamaşa jağdai jasauy mümkın. — Red tide is caused by a higher than normal concentration of Karenia brevis, a naturally occurring single-celled sea organism. Natural factors can come together to create ideal conditions for these algae to multiply rapidly."
    ],
    [
     "Балдырлар адамдарда да, балықта да нервтерді бұзуы мүмкін нейротоксин шығарады. Балық көбінесе сулардағы токсиндердің жоғары концентрацияларына байланысты өледі.",
     "Baldyrlar adamdarda da, balyqta da nervterdı būzuy mümkın neirotoksin şyğarady. Balyq köbınese sulardağy toksinderdıñ joğary kontsentratsiialaryna bailanysty öledı. — The algae produce a neurotoxin that can damage nerves in both humans and fish. Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Желдер мен толқындар әсерінен ауаға тараған ластанған сумен тыныс алу нәтижесінде адамдарға зарар келуі мүмкін.",
     "Jelder men tolqyndar äserınen auağa tarağan lastanğan sumen tynys alu nätijesınde adamdarğa zarar keluı mümkın. — People can be harmed as a result of breathing polluted water carried into the air by wind and waves."
    ]
   ],
   "qs": [
    {
     "q": "What causes red tide?",
     "a": [
      "A high concentration of Karenia brevis",
      "Karenia brevis"
     ]
    },
    {
     "q": "Why do fish die?",
     "a": [
      "Because of high concentrations of the toxin",
      "the toxin"
     ]
    },
    {
     "q": "How can people be harmed?",
     "a": [
      "By breathing polluted water carried into the air",
      "breathing polluted water"
     ]
    }
   ]
  }
 }
]);
