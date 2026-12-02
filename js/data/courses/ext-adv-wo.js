import { advBlock } from './_adv.js';

// Wolof B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_WO = advBlock('wo', 30, [
 {
  "level": "A2",
  "title": "Mën nga ko naan: what travellers can do",
  "goal": "Say what you and others can and cannot do when travelling, and ask whether something is allowed.",
  "can": [
   "I can say what someone can do with mën na, mën nga and mën nañu.",
   "I can state a general possibility with mënees na and say someone cannot with mënul.",
   "I can ask permission with Ndax mën naa …?"
  ],
  "words": [
   [
    "tukkikat",
    "traveller",
    "n"
   ],
   [
    "mënees na",
    "one can, it can be done",
    "phrase"
   ],
   [
    "mënul",
    "cannot",
    "v"
   ],
   [
    "kaaraange",
    "safety",
    "n"
   ],
   [
    "xaalis",
    "money",
    "n"
   ],
   [
    "buteel",
    "bottle",
    "n"
   ],
   [
    "robinet",
    "tap",
    "n"
   ],
   [
    "barab",
    "place",
    "n"
   ],
   [
    "kayit",
    "paper, form",
    "n"
   ],
   [
    "otel",
    "hotel",
    "n"
   ],
   [
    "gaal",
    "boat",
    "n"
   ],
   [
    "jënd",
    "to buy",
    "v"
   ]
  ],
  "grammar": {
   "title": "Mën: can, may and one can",
   "summary": "Put **mën** before a verb to say what someone can do: Mën nga ko naan means \"You can drink it.\"",
   "body": [
    "To say that someone **can** do something, put **mën** before the main verb and give mën the usual perfective ending: **mën na** (he or she can), **mën nga** (you can), **mën nañu** (they can). Travel advice about tap water says \"Ndoxo robinet amul benn sikk **mën nga ko naan**\", meaning the tap water is safe and **you can drink it**. The object pronoun **ko** (it) comes between mën nga and the verb.",
    "With a plural subject use **mën nañu**: \"Tukkikat yi **mën nañu** taseek ay ràb …\" (travellers may come across animal pests). Written Wolof often joins mën to the next verb with **a**, spelt **mën a** or **mëna**: \"kenn du **mëna** jënd fafalnaaw bu bées\" (no one can buy new aircraft).",
    "For a general rule about what anyone may do, use **mënees na** (one can, it can be done). The **-ees** ending leaves out the doer: \"Xaalis **mënees na** ko weccee ci benn bànk bi …\" (money can be exchanged at the one bank), and \"Ab wër ci bërëb ba, **mënees na** ko booleek ab tukki ci gaal\" (a visit to the site can be combined with a boat trip).",
    "To say someone or something **cannot**, add the negative **-ul**: **mënul**. A weather report says \"Jerry **mënul** indi jenn loraange ci kaw suuf\" (the storm Jerry cannot bring any danger to land). To ask for permission, start with the question word **ndax**: **Ndax mën naa** naan ndox mi? (Can I drink the water?)"
   ],
   "ex": [
    [
     "Ndoxo robinet amul benn sikk mën nga ko naan, waaye su dalul sa xel ndoxu buteel yi jafe wuñu fi.",
     "The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful."
    ],
    [
     "Tukkikat yi mën nañu taseek ay ràb yoo xamne miinu ñuleen ci seeni dëkk.",
     "Travellers may encounter animal pests that they are not familiar with in their home regions."
    ],
    [
     "Xaalis mënees na ko weccee ci benn bànk bi amm ci dun yeup, bànk bangi fetée ci biir Stanley ca butiku FIC WEST.",
     "Money can be exchanged at the only bank in the islands, which is located in Stanley across from the FIC West store."
    ],
    [
     "Ab wër ci bërëb ba, mënees na ko booleek ab tukki ci gaal ci dex ga.",
     "A visit to the site can be combined with a boat trip to the lake."
    ],
    [
     "Singapour xam nañu ko muy barab bu am kaaraange gu mat te neexa joowu, so xasee bay egg fa mën nga fa jënd lu nekk.",
     "Singapore is generally an extremely safe place to be and very easy to navigate, and you can buy almost anything after arriving."
    ],
    [
     "Barab bi saytu Cyclone ci Réew mi (NHC) neena fiñu tollu nii, Jerry mënul indi jenn loraange ci kaw suuf.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: This might require filling out a form or a visit to the immigration offices.",
     [
      "Lii mën na laaj bind ci ab kayit wala dem ci buro imigrasion yi."
     ]
    ],
    [
     "Say in Wolof: You can drink it.",
     [
      "Mën nga ko naan."
     ]
    ],
    [
     "Say in Wolof: The travellers can buy water.",
     [
      "Tukkikat yi mën nañu jënd ndox."
     ]
    ],
    [
     "Say in Wolof, using mënees na: Money can be exchanged at the bank.",
     [
      "Xaalis mënees na ko weccee ci bànk bi."
     ]
    ],
    [
     "Ask in Wolof: Can I drink the water?",
     [
      "Ndax mën naa naan ndox mi?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ci otel bi",
   "lines": [
    [
     "A",
     "Salaam aleekum! Ndax mën naa naan ndox mi?",
     "Hello! Can I drink the water?"
    ],
    [
     "B",
     "Waaw, mën nga ko naan.",
     "Yes, you can drink it."
    ],
    [
     "A",
     "Fan laa mën a jënd ndoxu buteel?",
     "Where can I buy bottled water?"
    ],
    [
     "B",
     "Ci butik bi. Mën nga fa jënd lu nekk.",
     "At the shop. You can buy anything there."
    ],
    [
     "A",
     "Ndax mënees na weccee xaalis fii?",
     "Can money be exchanged here?"
    ],
    [
     "B",
     "Déedéet. Mënees na ko weccee ci bànk bi rekk.",
     "No. It can only be exchanged at the bank."
    ],
    [
     "A",
     "Ndax mën naa dem ci dex gi ak gaal?",
     "Can I go on the lake by boat?"
    ],
    [
     "B",
     "Waaw, mën nga def ab tukki ci gaal ci dex ga. Jërëjëf!",
     "Yes, you can take a boat trip on the lake. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Can the guest drink the water?",
     "a": [
      "Yes",
      "Yes, he can drink it"
     ]
    },
    {
     "q": "Where can money be exchanged?",
     "a": [
      "Only at the bank",
      "At the bank"
     ]
    }
   ]
  },
  "text": {
   "title": "Tukki ak sa oto",
   "kind": "Article",
   "paras": [
    [
     "Dugg ci sa oto bopp, def tukki bu sori nuru na mbir mbu yomb waaye noonu la neexee. Dawal sa auto bopp wuute na ak dawal auto bu mag. Miin nga ko dawal te xamna lumu àttan.",
     "Getting into your own car and heading off on a long road trip has an intrinsic appeal in its simplicity. Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Samp xayma ci moomelu jaamur wala ci gox bumu mëna don mën na yombal artu buñu sopul. Ci gattal, dieul sa auto mo geun ci touki wanté jaféna ngir demal sa boop “camp”.",
     "Setting up a tent on private property or in a town of any size can easily attract unwanted attention. In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "Daamaru kër mën na nékk bo amé minivan bu makk, SUV, Sedan wala Station Wagon ak ay toogu yuy tëdd.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ]
   ],
   "qs": [
    {
     "q": "What can easily attract unwanted attention?",
     "a": [
      "Setting up a tent on private property or in a town",
      "Putting up a tent in a town"
     ]
    },
    {
     "q": "When is car camping possible?",
     "a": [
      "If you have a large vehicle with seats that lay down",
      "With a minivan, SUV, sedan or station wagon whose seats lay down"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is coming to visit your town. Write a short message telling them what they can do there, where they can buy things and where money can be exchanged.",
   "sub": "A good answer uses mën nga for what your friend can do, mënees na for general rules and mën nañu for other people, in four to six short sentences.",
   "use": [
    "mënees na",
    "tukkikat",
    "xaalis"
   ],
   "model": [
    "Sama xarit, ci sama dëkk mën nga def lu bari. Mën nga dem ci tefes gi. Xaalis mënees na ko weccee ci bànk bi. Ci marse bi, mën nga jënd lu nekk. Tukkikat yi mën nañu def ab tukki ci gaal. Ba beneen yoon!",
    "The model moves between mën nga, mënees na and mën nañu, so each sentence shows who can do what."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wax na ni: reporting what someone said",
  "goal": "Report what a person, an official or a group said, either in your own words or as a direct quotation.",
  "can": [
   "I can report a statement with wax na ni and wax nañu ni.",
   "I can recognise nee na (neena) as another verb of saying.",
   "I can quote someone's exact words after wax na ni:."
  ],
  "words": [
   [
    "wax na ni",
    "he or she said that",
    "phrase"
   ],
   [
    "wax nañu ni",
    "they said that, it is said that",
    "phrase"
   ],
   [
    "nee na",
    "he or she said",
    "phrase"
   ],
   [
    "kilifa",
    "authority, official",
    "n"
   ],
   [
    "poliis",
    "police",
    "n"
   ],
   [
    "xibaar",
    "news, information",
    "n"
   ],
   [
    "taskati xibaar",
    "journalists",
    "n"
   ],
   [
    "yëgle",
    "announcement",
    "n"
   ],
   [
    "tontu",
    "to answer",
    "v"
   ],
   [
    "dëggal",
    "to confirm",
    "v"
   ],
   [
    "tuumal",
    "to accuse",
    "v"
   ],
   [
    "njiit",
    "leader, head",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech: wax na ni and nee na",
   "summary": "Put **ni** after the verb of saying to report a statement: Navy bu Amerik wax na ni dañoo nekkoon di amal lanket ci mbir mi means \"The US Navy said they were investigating the incident.\"",
   "body": [
    "To report what someone said, use **wax na ni** (he or she said that) and then the reported sentence. **Ni** works like English \"that\": \"Njiitu Poliis bi … **wax na ni** kiñu tuumal dafa ñëw ci tirbinaal bi ak kanam guñu nëbb\" (the police chief said that the accused came to court with covered faces).",
    "With a plural speaker the ending changes to **wax nañu ni** (they said that): \"Scientifique yi **wax nañu ni** explosion yi mbëkkante waral dañu rëy.\" With no speaker named, wax nañu ni means \"it is said that\": \"**Wax nañu ni** ci atum 1649, ci la Zhabdrung Ngawang Namgyel sos barab bi …\".",
    "The shorter verb **nee** also means \"say\". In the corpus it is often written together with its ending as **neena**: \"Waa poliis **neena** ñu néew bi warna fa am lu xawa tollu ci benn bis\" (police said the body appeared to have been there for about a day), and \"Biro gornoor bi **neena** …\" (the governor's office said …).",
    "To give the speaker's exact words, put a colon after **wax na ni** and keep the speaker's own \"I\": \"Aria waxna ni: **yaakaar naa** dèlo ci sama liggéey yi yépp altiné\" (Arias said: \"I expect to return to all my duties on Monday\"). In reported words, change the pronoun instead: Wax na ni dafa feebar (He said that he is ill)."
   ],
   "ex": [
    [
     "Navy bu Amerik wax na ni dañoo nekkoon di amal lanket ci mbir mi.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Njiitu Poliis bi Chandra Shekhar Solanki wax na ni kiñu tuumal dafa ñëw ci tirbinaal bi ak kanam guñu nëbb.",
     "Police superintendent Chandra Shekhar Solanki said the accused appeared in court with covered faces."
    ],
    [
     "Biro saytu gu jàmp bu Northern Marianas wax na ni amul woon lenn yaqute buñu xamle ci réew mi.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Biro gornoor bi neena fukk ak juróom ñent ci ñi amee ay gaañu-gaañu ay pëlisé lañuwoon.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Aria waxna ni: yaakaar naa dèlo ci sama liggéey yi yépp altiné.",
     "Arias said in a statement: \"I expect to return to all my duties on Monday.\""
    ]
   ],
   "drills": [
    [
     "Say in Wolof: Police said that the body appeared to have been there for about a day.",
     [
      "Waa poliis neena ñu néew bi warna fa am lu xawa tollu ci benn bis."
     ]
    ],
    [
     "Say in Wolof: Scientists say the explosion caused by the collision was massive.",
     [
      "Scientifique yi wax nañu ni explosion yi mbëkkante waral dañu rëy."
     ]
    ],
    [
     "Report in Wolof: He said that he is ill.",
     [
      "Wax na ni dafa feebar."
     ]
    ],
    [
     "Report in Wolof: They said that they will come tomorrow.",
     [
      "Wax nañu ni dinañu ñëw ëllëg."
     ]
    ],
    [
     "Say in Wolof, quoting her exact words: Awa said: \"I live in Dakar.\"",
     [
      "Awa wax na ni: Dakar laa dëkk."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Xibaar yi",
   "lines": [
    [
     "A",
     "Dégg nga xibaar yi tey?",
     "Did you hear the news today?"
    ],
    [
     "B",
     "Waaw. Poliis bi wax na ni aksidaa am na ci yoon bi.",
     "Yes. The police said there was an accident on the road."
    ],
    [
     "A",
     "Ndax am na ñu gaañu?",
     "Was anyone hurt?"
    ],
    [
     "B",
     "Déedéet. Njiit bi nee na kenn gaañuwul.",
     "No. The chief said nobody was hurt."
    ],
    [
     "A",
     "Lan la taskati xibaar yi wax?",
     "What did the journalists say?"
    ],
    [
     "B",
     "Wax nañu ni dinañu ubbi yoon bi ëllëg.",
     "They said they will open the road tomorrow."
    ],
    [
     "A",
     "Baax na. Sama yaay wax na ma ni: Bul dem ci yoon boobu!",
     "Good. My mother told me: Don't go on that road!"
    ],
    [
     "B",
     "Dëgg la.",
     "That's right."
    ]
   ],
   "qs": [
    {
     "q": "Who said there was an accident?",
     "a": [
      "The police",
      "the police"
     ]
    },
    {
     "q": "What did the journalists say?",
     "a": [
      "That the road will open tomorrow",
      "They will open the road tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Faral di: habits, frequency and change",
  "goal": "Describe what usually happens, what happens sometimes, what used to happen and what has changed.",
  "can": [
   "I can say what usually happens with dañuy faral di and damay faral di.",
   "I can say what used to happen with dafa daan and dañu daan.",
   "I can talk about frequency with yenn saay, bés bu nekk, at mu nekk and ba tey."
  ],
  "words": [
   [
    "faral di",
    "usually, often (before a verb)",
    "phrase"
   ],
   [
    "yenn saay",
    "sometimes",
    "phrase"
   ],
   [
    "ba tey",
    "still, up to now",
    "phrase"
   ],
   [
    "bés bu nekk",
    "every day",
    "phrase"
   ],
   [
    "at mu nekk",
    "every year",
    "phrase"
   ],
   [
    "tàmm",
    "to be used to, to get into the habit",
    "v"
   ],
   [
    "miin",
    "to be familiar with",
    "v"
   ],
   [
    "soppiku",
    "to change",
    "v"
   ],
   [
    "léegi",
    "now",
    "adv"
   ],
   [
    "jëfandikoo",
    "to use",
    "v"
   ],
   [
    "woowe",
    "to call (by a name)",
    "v"
   ],
   [
    "nangu",
    "to accept",
    "v"
   ]
  ],
  "grammar": {
   "title": "Habits: faral di, daan and yenn saay",
   "summary": "**Faral di** before a verb means \"usually\": Damay faral di dem marse means \"I usually go to the market.\"",
   "body": [
    "**Faral di** + verb means \"usually, often\". It follows a marker of ongoing or habitual action such as **dañuy** or **lañuy**: \"Hangi **lañuy faral di** jëfandikoo ngir togg reer …\" (the hangi is often used to cook a traditional dinner), and \"bato yi **dañuy faral di** fees ci sezon bu mag bi\" (the boats are usually full in the high season).",
    "In the negative the habitual marker becomes **duñuy**: \"baar yu nekk ci gox yu ndàw yi **duñuy faral di** baax ngir ñiy wisit …\" (small-town bars are not always good places for visitors).",
    "**Daan** before a verb describes what regularly happened in the past, \"used to\": \"Telescope yi **dañu daan** jëfandikoo ñaari lentille …\" (these telescopes used two lenses). Do not confuse it with **daan** \"to win\" in Sunu ekib daan na!",
    "For frequency, **yenn saay** means \"sometimes\": \"**yenn saay** ñu leen di woowe “Hawaii bi ci suuf”\" (they are sometimes called \"Hawaii down under\"). **Bés bu nekk** means \"every day\" and **at mu nekk** \"every year\". **Ba tey** means \"still\": \"te **ba tey** am na mbir yu bari yuñu mëna def\" (and there are still many things to do)."
   ],
   "ex": [
    [
     "Hangi lañuy faral di jëfandikoo ngir togg reer bu am istili saaf bu yàgg.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Bayyil xel: baar yu nekk ci gox yu ndàw yi duñuy faral di baax ngir ñiy wisit ci bitim réew ngir dem fa.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "Telescope yi dañu daan jëfandikoo ñaari lentille su ko defee muy jegeel mbir yu sori ba noppi gën leen rëyal.",
     "These telescopes used a combination of two lenses to make distant objects appear both nearer and larger."
    ],
    [
     "Moom ak Hawaï ñoo bokk fuseau horaire, yenn saay ñu leen di woowe “Hawaii bi ci suuf”.",
     "With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "Léegi dafay dox niki santaral plaza, te ba tey am na mbir yu bari yuñu mëna def, guddi ak bëcëk.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: Most people book their place well in advance (as the boats are usually full during the high season).",
     [
      "Nit yu bari dañuy jàpp seen palaas bu yagg (ndax bato yi dañuy faral di fees ci sezon bu mag bi)."
     ]
    ],
    [
     "Say in Wolof: I usually go to the market.",
     [
      "Damay faral di dem marse."
     ]
    ],
    [
     "Say in Wolof: Sometimes it rains at night.",
     [
      "Yenn saay dafay taw guddi."
     ]
    ],
    [
     "Say in Wolof: They usually eat rice every day.",
     [
      "Dañuy faral di lekk ceeb bés bu nekk."
     ]
    ],
    [
     "Say in Wolof: My father used to work in an office.",
     [
      "Sama baay dafa daan liggéey ci benn biro."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sa bés",
   "lines": [
    [
     "A",
     "Lan ngay faral di def bés bu nekk?",
     "What do you usually do every day?"
    ],
    [
     "B",
     "Damay faral di liggéey ci suba, te guddi damay jàng wolof.",
     "I usually work in the morning, and at night I study Wolof."
    ],
    [
     "A",
     "Ndax dangay dem marse bés bu nekk?",
     "Do you go to the market every day?"
    ],
    [
     "B",
     "Déedéet, yenn saay rekk.",
     "No, only sometimes."
    ],
    [
     "A",
     "Ndax ba tey dangay liggéey ci biro bi?",
     "Do you still work in the office?"
    ],
    [
     "B",
     "Waaw. Léegi tàmm naa liggéey bi.",
     "Yes. Now I'm used to the work."
    ],
    [
     "A",
     "Sama doom dafa daan jàng ci lekkool bi, waaye léegi dafay liggéey.",
     "My child used to study at the school, but now he works."
    ],
    [
     "B",
     "Lépp dafay soppiku!",
     "Everything changes!"
    ]
   ],
   "qs": [
    {
     "q": "What does B usually do at night?",
     "a": [
      "Study Wolof",
      "studies Wolof"
     ]
    },
    {
     "q": "How often does B go to the market?",
     "a": [
      "Only sometimes",
      "sometimes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your weekly routine: what you do every day, what you do only sometimes, and one thing you used to do that has changed.",
   "sub": "A good answer uses bés bu nekk and damay faral di for routines, yenn saay for occasional things, and dama daan with waaye léegi for a change.",
   "use": [
    "faral di",
    "yenn saay",
    "bés bu nekk"
   ],
   "model": [
    "Bés bu nekk damay yeewu teel. Damay faral di liggéey ci suba. Yenn saay damay dem marse ak sama yaay. Bu njëkk dama daan jàng ci lekkool bi, waaye léegi damay liggéey. Tàmm naa dund bii.",
    "The model contrasts routine (faral di), occasional events (yenn saay) and a past habit (daan) with the present (léegi)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Mësul and ba léegi: experiences and results",
  "goal": "Talk about what someone has never done, what had happened before, and what is still true up to now.",
  "can": [
   "I can say someone has never done something with mësul.",
   "I can say where someone had been with -oon (nekkoon na).",
   "I can link a past event to the present with ba léegi."
  ],
  "words": [
   [
    "mësul",
    "has never",
    "v"
   ],
   [
    "ba léegi",
    "until now, still",
    "phrase"
   ],
   [
    "jongante",
    "to compete, to play a match",
    "v"
   ],
   [
    "jongantekat",
    "player, competitor",
    "n"
   ],
   [
    "duggal",
    "to score, to put in",
    "v"
   ],
   [
    "siiw",
    "to be famous",
    "v"
   ],
   [
    "fekki",
    "to join",
    "v"
   ],
   [
    "des",
    "to stay, to remain",
    "v"
   ],
   [
    "jaar-jaar",
    "history, record",
    "n"
   ],
   [
    "club",
    "club",
    "n"
   ],
   [
    "xarañ",
    "skilful",
    "adj"
   ],
   [
    "malaat",
    "patient",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: mësul, -oon and ba léegi",
   "summary": "**Mësul** + verb means \"has never\": Kenn mësul ñëw fii means \"No one has ever come here.\"",
   "body": [
    "**Mësul** after the subject means \"has never\", and the main verb follows directly: \"Kenn **mësul** jongante wala duggal lu ëpp Bobek ngir club bi\" (no one has ever played more matches or scored more goals for the club than Bobek). It is the verb mës (to have ever done) with the negative ending **-ul**.",
    "**Ba léegi** (until now, still) links an earlier event to the present: \"Ba loolu amee **ba léegi**, tolluwaayu komu Siin yokku na juróom ñenti fukki yoon\" (since then, China's economy has grown ninety times). With a negative verb it means \"still not\": \"Turam **ba léegi** kilifa yi xamu nu ko\" (the authorities still do not know his name).",
    "The ending **-oon** places a state further back in the past, like English \"had\": \"Malaat yi **nekoon na** Niseriya …\" (the patient had been to Nigeria). Use it to say where someone had been before the moment you are talking about.",
    "The perfective **na** or **nañu** states a result that holds now: \"Amna otage yu bari yuñ jota wallu …\" (several hostages have been rescued so far). Combine it with ba léegi when a result is still true: \"… lu aju ci picc yuy niroog dinosoor **ba léegi**\" (things about birds that still look like a dinosaur)."
   ],
   "ex": [
    [
     "Kenn mësul jongante wala duggal lu ëpp Bobek ngir club bi.",
     "No one else has ever made more appearances or scored more goals for the club than Bobek."
    ],
    [
     "Ba loolu amee ba léegi, tolluwaayu komu Siin yokku na juróom ñenti fukki yoon.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Turam ba léegi kilifa yi xamu nu ko, donte xam nanu bu baax ne ci xeeti Uighur yi lanu bokk.",
     "His name is still unknown to authorities, although they do know he is a member of the Uighur ethnic group."
    ],
    [
     "Malaat yi nekoon na Niseriya, fi nga xamantane yenn kaawu wirisu Ebola amoon nañ fa.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ],
    [
     "Amna otage yu bari yuñ jota wallu waaye amna juróom benn yu ci ñàkk seen bakkan.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: My older sibling has never travelled.",
     [
      "Sama mag mësul tukki."
     ]
    ],
    [
     "Say in Wolof: No one has ever come here.",
     [
      "Kenn mësul ñëw fii."
     ]
    ],
    [
     "Say in Wolof: He joined them in 1945 and stayed until 1958.",
     [
      "Fekki na leen ci atum 1945 te desna ci ba atum 1958."
     ]
    ],
    [
     "Say in Wolof: The patient had been to Nigeria.",
     [
      "Malaat yi nekoon na Niseriya."
     ]
    ],
    [
     "Say in Wolof: But there are a lot of things about birds that still look like a dinosaur.",
     [
      "Wante am na lu bare lu aju ci picc yuy niroog dinosoor ba léegi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bobek",
   "lines": [
    [
     "A",
     "Ndax xam nga Bobek?",
     "Do you know Bobek?"
    ],
    [
     "B",
     "Waaw, jongantekat bu siiw la woon.",
     "Yes, he was a famous player."
    ],
    [
     "A",
     "Fekki na Partizan ci atum 1945.",
     "He joined Partizan in 1945."
    ],
    [
     "B",
     "Kenn mësul duggal lu ëpp Bobek ngir club bi.",
     "No one has ever scored more than Bobek for the club."
    ],
    [
     "A",
     "Yow, ndax nekkoon nga Belgrade?",
     "And you, had you been to Belgrade?"
    ],
    [
     "B",
     "Waaw. Man nekkoon naa fa ci atum 2009.",
     "Yes. I had been there in 2009."
    ],
    [
     "A",
     "Sama baay mësul tukki!",
     "My father has never travelled!"
    ]
   ],
   "qs": [
    {
     "q": "Which club did Bobek join in 1945?",
     "a": [
      "Partizan",
      "Partizan Belgrade"
     ]
    },
    {
     "q": "Who has never travelled?",
     "a": [
      "A's father",
      "the father"
     ]
    }
   ]
  },
  "text": {
   "title": "Stjepan Bobek",
   "kind": "Article",
   "paras": [
    [
     "Juddo ci kaptalu Kroasi, Zagreb, Bobek siiw na ba muy football ngir Partizan Belgrade. Fekki na leen ci atum 1945 te desna ci ba atum 1958.",
     "Born in the Croatian capital, Zagreb, Bobek gained fame while playing for Partizan Belgrade. He joined them in 1945 and stayed until 1958."
    ],
    [
     "Bimu nekké ak ekip bi, dugalonna nienti temer ak niet ci ay bii té nienti temer ak jirom ben fuk ak jirom niet fegn. Kenn mësul jongante wala duggal lu ëpp Bobek ngir club bi.",
     "During his time with the team, he scored 403 goals in 468 appearances. No one else has ever made more appearances or scored more goals for the club than Bobek."
    ],
    [
     "Ci atum 1995 faloon nañu ko jonŋatekat bi gëna xarañ ci jaar-jaaru Partizan.",
     "In 1995 he was voted the best player in Partizan's history."
    ]
   ],
   "qs": [
    {
     "q": "Where was Bobek born?",
     "a": [
      "In Zagreb",
      "Zagreb"
     ]
    },
    {
     "q": "How long did he stay with Partizan?",
     "a": [
      "From 1945 until 1958",
      "until 1958"
     ]
    },
    {
     "q": "What happened in 1995?",
     "a": [
      "He was voted the best player in Partizan's history",
      "he was voted best player"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ba noppi, laata, ginaaw: telling events in order",
  "goal": "Tell a short story in order, saying what happened first, what happened before and after, and how it ended.",
  "can": [
   "I can move a story forward with ba noppi and ginaaw ba.",
   "I can say before with laata and balaa, and after with ginaaw.",
   "I can give the final outcome with mujj."
  ],
  "words": [
   [
    "ba noppi",
    "then, after that",
    "phrase"
   ],
   [
    "laata",
    "before",
    "conj"
   ],
   [
    "balaa",
    "before",
    "conj"
   ],
   [
    "ginaaw",
    "after",
    "prep"
   ],
   [
    "ginaaw ba",
    "after that, later",
    "phrase"
   ],
   [
    "mujj",
    "to end up, finally",
    "v"
   ],
   [
    "saasi",
    "immediately",
    "adv"
   ],
   [
    "toxal",
    "to move, to transfer",
    "v"
   ],
   [
    "lopitaal",
    "hospital",
    "n"
   ],
   [
    "jàppale",
    "to help, to support",
    "v"
   ],
   [
    "bu njëkk",
    "first",
    "adj"
   ],
   [
    "match",
    "match",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: ba noppi, laata and ginaaw",
   "summary": "**Ba noppi** moves a story to the next step: Lekk naa, ba noppi dem naa marse means \"I ate, then I went to the market.\"",
   "body": [
    "**Ba noppi** (then, after that) moves a story to the next step: \"Doktoor yi jàppale woon nañ ko ci saasi **ba noppi** ñu toxal ko ci beneen lopitaal …\" (the doctors attended to him immediately, then moved him to another hospital). It can also open a sentence: \"**Ba noppi** Devish yu Turné yeek ci scène bi\" (then the Whirling Dervishes took to the stage).",
    "**Laata** and **balaa** mean \"before\". Before a noun phrase: \"Mu dëkkoon ci otelu ekip bi **laata** ab match …\" (he was staying in the team hotel ahead of a match). Before a clause, use the subject with the marker **-y** or **di**: \"**Balaa muy** liggéey ci Les Simpsons …\" (before he worked on The Simpsons), and the familiar Raxasal say loxo **balaa ngay** lekk.",
    "**Ginaaw** means \"after\" before a noun: \"Dàq nañu Piquet Jr. **Ginaaw** joŋante …\" (Piquet Jr. was sacked after the race). **Ginaaw ba** stands on its own as \"after that, later\": \"**Ginaaw ba**, ci atum 1639, …\".",
    "**Mujj** gives the final outcome, \"in the end\": \"… beneen lopitaal bimu **mujj** fatoo\" (another hospital, where he later died). A clear story goes: first event, **ba noppi** the next one, and **mujj** for how it ended."
   ],
   "ex": [
    [
     "Doktoor yi jàppale woon nañ ko ci saasi ba noppi ñu toxal ko ci beneen lopitaal bimu mujj fatoo.",
     "He was immediately attended to by the on-track medical staff and transported to a local hospital where he later died."
    ],
    [
     "Ba noppi Devish yu Turné yeek ci scène bi.",
     "Then Whirling Dervishes took to the stage."
    ],
    [
     "Mu dëkkoon ci otelu ekip bi laata ab match buñu wara amal bisu Dibeer seen digante ak Boloña.",
     "He was staying in the team hotel ahead of a match planned for Sunday against Bolonia."
    ],
    [
     "Balaa muy liggéey ci Les Simpsons, Simon liggéeyoon na ci yeneen spectacle am ci ay ndomba.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Dàq nañu Piquet Jr. Ginaaw joŋante biñ tuddee Grand Prix bu Hongrie 2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Ginaaw ba, ci atum 1639, benn astronome anglais bu toddu Jeremiah Horrocks seetlu yoon wu jëm ci Vénus.",
     "Then, a few years later in 1639, an English astronomer named Jeremiah Horrocks observed a transit of Venus."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: He was subsequently relocated to Addenbrooke's Hospital in Cambridge.",
     [
      "Ginnaaw gi toxal nañuko ca barap fajukaay bu Addenbrooke ci Cambridge."
     ]
    ],
    [
     "Say in Wolof: The Brazilian suffered a serious injury after the accident he had in the 2009 Hungarian Grand Prix.",
     [
      "Nitu Bresil gi amna gaañ- gaañ gu metti Ginaaw aksidaa bi mu def ci Grand Prix bu Hongrie bu 2009."
     ]
    ],
    [
     "Say in Wolof: Wash your hands before you eat.",
     [
      "Raxasal say loxo balaa ngay lekk."
     ]
    ],
    [
     "Say in Wolof: I ate, then I went to the market.",
     [
      "Lekk naa, ba noppi dem naa marse."
     ]
    ],
    [
     "Say in Wolof: After the match, we went home.",
     [
      "Ginaaw match bi, dem nanu kër."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lan moo xew?",
   "lines": [
    [
     "A",
     "Lan moo xew démb?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Sama xarit dafa am aksidaa ci yoon bi.",
     "My friend had an accident on the road."
    ],
    [
     "A",
     "Ndax gaañu na?",
     "Was he hurt?"
    ],
    [
     "B",
     "Waaw. Doktoor yi jàppale nañu ko ci saasi, ba noppi ñu toxal ko ci lopitaal bi.",
     "Yes. The doctors helped him immediately, then they moved him to the hospital."
    ],
    [
     "A",
     "Laata aksidaa bi, fan la doon dem?",
     "Before the accident, where was he going?"
    ],
    [
     "B",
     "Dafa doon dem liggéey. Ginaaw ba, sama yaay dem na lopitaal bi.",
     "He was going to work. After that, my mother went to the hospital."
    ],
    [
     "A",
     "Léegi naka la def?",
     "How is he now?"
    ],
    [
     "B",
     "Léegi dafa baax. Dina génn lopitaal bi ëllëg.",
     "He is well now. He will leave the hospital tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctors do after helping him?",
     "a": [
      "They moved him to the hospital",
      "moved him to hospital"
     ]
    },
    {
     "q": "Where was the friend going before the accident?",
     "a": [
      "To work",
      "work"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Moo, ñoo and la: putting the focus",
  "goal": "Stress who did something, or when and where it happened, using Wolof focus forms.",
  "can": [
   "I can focus a subject with moo (singular) and ñoo (plural).",
   "I can identify or define with mooy and ñooy.",
   "I can focus a time, place or object with la and lañu."
  ],
  "words": [
   [
    "moo",
    "it is he, she or it who (subject focus)",
    "particle"
   ],
   [
    "ñoo",
    "it is they who (subject focus)",
    "particle"
   ],
   [
    "mooy",
    "it is he, she or it who (ongoing); is",
    "particle"
   ],
   [
    "ñooy",
    "it is they who (ongoing); are",
    "particle"
   ],
   [
    "lañu",
    "it is … that they (complement focus)",
    "particle"
   ],
   [
    "yaa",
    "it is you who (subject focus)",
    "particle"
   ],
   [
    "lijaasa",
    "diploma, degree",
    "n"
   ],
   [
    "njëkka",
    "to be the first to",
    "v"
   ],
   [
    "dimbali",
    "to help",
    "v"
   ],
   [
    "yàq",
    "to destroy, to spoil",
    "v"
   ],
   [
    "gaynde",
    "lion",
    "n"
   ],
   [
    "yóbbu",
    "to take (someone somewhere)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: moo, ñoo and la",
   "summary": "Put **moo** after a subject to stress who did something: Sama yaay moo ma jàngal wolof means \"It was my mother who taught me Wolof.\"",
   "body": [
    "Wolof marks which part of a sentence carries the new or contrastive information. To focus the **subject**, put **moo** after it and then the verb, with no other subject pronoun: \"John Smith **moo** ko defar ci jamonoy 1970 …\" (it was John Smith who developed it in the 1970s); \"Charles **moo** nekkoon ki njëkka bokk ci Njabootu British Royal kuñu jox lijaasa\" (Charles was the first royal to be awarded a degree).",
    "For a plural subject use **ñoo**: \"Askanu Thaïs … ci atum 1772, **ñoo** yàq Phnom Phen\" (in 1772 it was they who destroyed Phnom Penh). For \"you\" the focus form is **yaa**: Ndax **yaa** ko jënd? (Was it you who bought it?)",
    "With the ongoing marker the forms are **mooy** and **ñooy**, often used to identify or define something: \"Gaynde yi **ñooy** xeeti muus yi gëna bëgg booloo\" (lions are the most social cats).",
    "To focus something other than the subject, such as a time, a place or an object, put it first and follow it with **la** (or **lañu** when the subject is \"they\" or people in general): \"Talaata **la** faatu ci Osaka\" (it was on Tuesday that he died in Osaka); \"Ci bërëbu fajukaay bu James Paget ci Great Yarmouth **lanu** ko teyewoon\" (it was at the James Paget Hospital that he was first treated). You already know this pattern from Dakar laa dëkk."
   ],
   "ex": [
    [
     "John Smith moo ko defar ci jamonoy 1970 ngir dimbali dosiyee yi aayul noonu wala ñi xawa ame laago.",
     "It was developed by John Smith in the 1970s to help inexperienced folders or those with limited motor skills."
    ],
    [
     "Charles moo nekkoon ki njëkka bokk ci Njabootu British Royal kuñu jox lijaasa.",
     "Charles was the first member of the British Royal Family to be awarded a degree."
    ],
    [
     "Askanu Thaïs dugg nañu Cambodge yoon yu bari ci 18eelu xarnu ba ak ci atum 1772, ñoo yàq Phnom Phen.",
     "The Thais invaded Cambodia several times in the 18th century and in 1772 they destroyed Phnom Phen."
    ],
    [
     "Gaynde yi ñooy xeeti muus yi gëna bëgg booloo, seeni mbootaay a ngi tuddi gëm sa bopp.",
     "Lions are the most social cats, living in large groups called prides."
    ],
    [
     "Talaata la faatu ci Osaka.",
     "He died in Osaka on Tuesday."
    ],
    [
     "Ci bërëbu fajukaay bu James Paget ci Great Yarmouth lanu ko teyewoon.",
     "He was initially hospitalised in the James Paget Hospital in Great Yarmouth."
    ]
   ],
   "drills": [
    [
     "Say in Wolof, stressing who came second: Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent.",
     [
      "Njiitu Amerique ba woon ci House Newt Gingrich moo jël ñaareelu palaas bi ak 32%."
     ]
    ],
    [
     "Say in Wolof, stressing who: It was my mother who taught me Wolof.",
     [
      "Sama yaay moo ma jàngal wolof."
     ]
    ],
    [
     "Say in Wolof, stressing who: It was the students who wrote it.",
     [
      "Ndongo yi ñoo ko bind."
     ]
    ],
    [
     "Say in Wolof, stressing the place: It is in Dakar that they live.",
     [
      "Dakar lañu dëkk."
     ]
    ],
    [
     "Say in Wolof, stressing the time: It was yesterday that I came.",
     [
      "Démb laa ñëw."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kan moo ko defar?",
   "lines": [
    [
     "A",
     "Kan moo defar ceeb bii? Neex na lool!",
     "Who made this rice? It's delicious!"
    ],
    [
     "B",
     "Sama yaay moo ko defar.",
     "It was my mother who made it."
    ],
    [
     "A",
     "Ndax yaa ko jënd ci marse bi?",
     "Was it you who bought it at the market?"
    ],
    [
     "B",
     "Déedéet, sama baay moo ko jënd. Démb la dem marse.",
     "No, it was my father who bought it. It was yesterday that he went to the market."
    ],
    [
     "A",
     "Sama doom yi ñoo bëgg ceebu jën.",
     "It's my children who love ceebu jën."
    ],
    [
     "B",
     "Ceebu jën mooy ñam bi gëna neex!",
     "Ceebu jën is the tastiest dish!"
    ],
    [
     "A",
     "Dëgg la!",
     "That's true!"
    ]
   ],
   "qs": [
    {
     "q": "Who made the rice?",
     "a": [
      "B's mother",
      "the mother"
     ]
    },
    {
     "q": "Who bought it, and when?",
     "a": [
      "B's father, yesterday",
      "the father bought it yesterday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a person who shaped your life: who taught you something important, where they lived and who brought you to them. Use focus forms to stress the key facts.",
   "sub": "A good answer focuses the person with moo, a place or time with la, a plural subject with ñoo, and ends with a definition using mooy.",
   "use": [
    "moo",
    "ñoo",
    "mooy"
   ],
   "model": [
    "Sama maam moo ma jàngal wolof. Tiis la dëkkoon. Bés bu nekk dafa daan wax ak man ci wolof. Sama baay ak sama yaay ñoo ma yóbbu ca moom. Mooy nit ki gëna am solo ci sama dund.",
    "The model stresses the teacher with moo, the place with la, the parents with ñoo, and closes with a definition using mooy."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Jàpp ni, yaakaar ni: reporting beliefs and expectations",
  "goal": "Report what people think, expect or suspect, and state your own belief.",
  "can": [
   "I can report beliefs with jàpp ni and dañu jàpp ni.",
   "I can report expectations and denials with yaakaar ni and yaakaaruñu ni.",
   "I can report speculation with njort nañu ni and state my belief with gëm naa ne."
  ],
  "words": [
   [
    "jàpp ni",
    "to think, to consider that",
    "phrase"
   ],
   [
    "yaakaar ni",
    "to expect, to believe that",
    "phrase"
   ],
   [
    "njort",
    "to suspect, to speculate",
    "v"
   ],
   [
    "gëm",
    "to believe",
    "v"
   ],
   [
    "aada",
    "custom, culture",
    "n"
   ],
   [
    "cosaan",
    "tradition, origin",
    "n"
   ],
   [
    "soxla",
    "to need",
    "v"
   ],
   [
    "ñibbi",
    "to return home",
    "v"
   ],
   [
    "fàtte",
    "to forget",
    "v"
   ],
   [
    "bitim réew",
    "abroad",
    "phrase"
   ],
   [
    "wuute",
    "to be different",
    "v"
   ],
   [
    "jafe",
    "to be difficult",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported thoughts: jàpp ni, yaakaar ni and njort",
   "summary": "Put **ni** after a verb of thinking to report a belief: Dañu jàpp ni dina taw means \"They think it will rain.\"",
   "body": [
    "To report what someone thinks, use **jàpp** (to hold, consider) followed by **ni** and the thought: \"Yenn scientifique dañu **jàpp ni** Triceratops ay cycadale lañu daan lekk\" (some scientists think Triceratops ate cycads). With **mën nañu** it means \"can be considered\": \"Mën nañu **jàpp ni** atom mooy benn ci tabax yi gëna am solo …\" (the atom can be considered one of the fundamental building blocks).",
    "**Yaakaar** means \"to expect, believe\". Its negative, **yaakaaruñu** (they do not think or expect), carries the denial: \"Nit ñu bare **yaakaaru ñu ne** dinosoor lañu …\" (many people don't think of them as dinosaurs); \"Moonte, **yaakaaruñu ni** defna benn yakku yakku ci navette bi\" (they are not thought to have caused any damage). Both **ni** and **ne** introduce the thought.",
    "**Njort** means \"to suspect, speculate\". With **nañu** and no named subject it reports a rumour or suspicion: \"**Njort nañu ni** bëgg na bokk ci jongante njiitu rééw mi ci atum 2016\" (he is speculated to make a run for president in 2016).",
    "To state your own belief, use **gëm naa ne** (I believe that): Amir Khan said \"**Gëm naa ne** jigéen ñi waru ñu xeex. Mooy sama xalaat\" (I think women shouldn't fight. That's my opinion). **Xalaat na ni** reports what someone thought or implied: \"Hsied **xalaatna ni** …\"."
   ],
   "ex": [
    [
     "Yenn scientifique dañu jàpp ni Triceratops ay cycadale lañu daan lekk, muy ay xeeti xarab yu bokk ak Crétacé.",
     "Some scientists think Triceratops ate cycads, which are a type of plant that was common in the Cretaceous."
    ],
    [
     "Mën nañu jàpp ni atom mooy benn ci tabax yi gëna am solo ci mbir yépp.",
     "The atom can be considered to be one of the fundamental building blocks of all matter."
    ],
    [
     "Nit ñu bare yaakaaru ñu ne dinosoor lañu ndaxte dañoo am ay laaf te mën nañu naaw.",
     "Many people don't think about them as dinosaurs because they have feathers and can fly."
    ],
    [
     "Njort nañu ni bëgg na bokk ci jongante njiitu rééw mi ci atum 2016.",
     "He is speculated to make a run for president in 2016."
    ],
    [
     "Hsied xalaatna ni ci tannééf gi Ma waronna daw génn réew mi ci waxtu xeex.",
     "Hsieh implied during the election that Ma might flee the country during a time of crisis."
    ]
   ],
   "drills": [
    [
     "Say in Wolof: The typhoon is estimated to be moving toward China at eleven kph.",
     [
      "Jàpp nañu ni typhon baa ngi jëm Chine ci gaawaayu 11km/h."
     ]
    ],
    [
     "Say in Wolof: However, they are not thought to have caused any damage to the shuttle.",
     [
      "Moonte, yaakaaruñu ni defna benn yakku yakku ci navette bi."
     ]
    ],
    [
     "Say in Wolof: They think that it will rain.",
     [
      "Dañu jàpp ni dina taw."
     ]
    ],
    [
     "Say in Wolof: I hope that he will come tomorrow.",
     [
      "Yaakaar naa ni dina ñëw ëllëg."
     ]
    ],
    [
     "Say in Wolof, reporting a rumour: People suspect that he wants to travel.",
     [
      "Njort nañu ni bëgg na tukki."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ñibbi",
   "lines": [
    [
     "A",
     "Awa, jàpp naa ni yaa ngi Farans!",
     "Awa, I thought you were in France!"
    ],
    [
     "B",
     "Déedéet, ñibbi naa démb.",
     "No, I came home yesterday."
    ],
    [
     "A",
     "Ndax tukki bi neex na?",
     "Was the trip nice?"
    ],
    [
     "B",
     "Waaw, waaye jàpp naa ni sunu aada dafa wuute lool ak seen aada.",
     "Yes, but I think our culture is very different from theirs."
    ],
    [
     "A",
     "Ñu bari dañu yaakaar ni ñibbi dafa yomb.",
     "Many people think that coming home is easy."
    ],
    [
     "B",
     "Déedéet, dafa jafe! Fàtte naa lu bari ci sunu cosaan.",
     "No, it's hard! I've forgotten a lot of our traditions."
    ],
    [
     "A",
     "Gëm naa ne dinga ko tàmm ci lu gaaw.",
     "I believe you'll get used to it quickly."
    ],
    [
     "B",
     "Yaakaar naa ko.",
     "I hope so."
    ]
   ],
   "qs": [
    {
     "q": "Where did A think Awa was?",
     "a": [
      "In France",
      "France"
     ]
    },
    {
     "q": "Does Awa find coming home easy?",
     "a": [
      "No, she finds it hard",
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Sogu cosaan",
   "kind": "Article",
   "paras": [
    [
     "Sogu duggaat mooy gëna teela ñëw sogu cosaan (tuuti lañ ci am ci lune de miel bi), mu yagg lool, te mën naa gëna metti. Tukkikat yi am waxtu wu yomb di tollok aada bu bées bi yenn say amna waxtu bu méti di jéma tollook aadam.",
     "Re-entry shock comes on sooner than culture shock (there's less of a honeymoon phase), lasts longer, and can be more severe. Travellers who had an easy time adjusting to the new culture sometimes have a particularly hard time readjusting to their native culture."
    ],
    [
     "Soo ñibbee ginaaw boo tukkee bitiw réew lu yàgg, dangay tàmm yeneen aada te dangay fàtte lu bari ci sa cosaan ak mbir yoo baaxoo woon di def. Bi nga demee biti réewmi bu njëkk, nigni munion dé xamna té xamon nagnu né toukikat yii ci réew bu bess soxla nañu miin.",
     "When returning home after living abroad, you've adapted to the new culture and lost some of your habits from your home culture. When you went abroad at first, people were probably patient and understanding, knowing that travellers in a new country need to adapt."
    ],
    [
     "Nit yi mën naño baña xaar waaji té diko xam amna solo ci tukkikat yiy ñibbisi.",
     "People may not anticipate that patience and understanding are also necessary for travellers returning home."
    ]
   ],
   "qs": [
    {
     "q": "What comes on sooner than culture shock?",
     "a": [
      "Re-entry shock",
      "the shock of returning home"
     ]
    },
    {
     "q": "What do people not expect returning travellers to need?",
     "a": [
      "Patience and understanding",
      "patience"
     ]
    }
   ]
  }
 }
]);
