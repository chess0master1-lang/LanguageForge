import { advBlock } from './_adv.js';

// Tajik B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TG = advBlock('tg', 26, [
 {
  "level": "A2",
  "title": "Пойтахт ва куҳҳо: describing places",
  "goal": "Say what a city is the capital of, what there is in a place, and where things and people are from.",
  "can": [
   "Say Тошканд пойтахти Ӯзбекистон аст with the izofat -и",
   "Say what exists in a place with мавҷуд ҳастанд and вуҷуд дорад",
   "Ask Мактаб куҷост? and say Ман аз Амрико ҳастам"
  ],
  "words": [
   [
    "пойтахт",
    "capital (city)",
    "n",
    "poytaxt"
   ],
   [
    "куҳҳои баланд",
    "high mountains",
    "phrase",
    "kuhhoi baland"
   ],
   [
    "баланд",
    "high, tall",
    "adj",
    "baland"
   ],
   [
    "зебо",
    "beautiful",
    "adj",
    "zebo"
   ],
   [
    "мавҷуд",
    "present, existing",
    "adj",
    "mavjud"
   ],
   [
    "вуҷуд дорад",
    "there is, exists",
    "phrase",
    "vujud dorad"
   ],
   [
    "баҳр",
    "sea",
    "n",
    "bahr"
   ],
   [
    "ҷазираҳо",
    "islands",
    "n",
    "jaziraho"
   ],
   [
    "миз",
    "table",
    "n",
    "miz"
   ],
   [
    "мактаб",
    "school",
    "n",
    "maktab"
   ],
   [
    "куҷост",
    "where is (куҷо + аст)",
    "phrase",
    "kujost"
   ],
   [
    "Помир",
    "the Pamirs",
    "n",
    "Pomir"
   ],
   [
    "ҳамсоя",
    "neighbour",
    "n",
    "hamsoya"
   ]
  ],
  "grammar": {
   "title": "Describing places: пойтахти … аст, мавҷуд ҳастанд, вуҷуд дорад",
   "summary": "Name what a city is with the izofat: Тошканд пойтахти Ӯзбекистон аст (Tashkent is Uzbekistan's capital).",
   "body": [
    "To say what a city is, put the city first, then **пойтахти** + the country, then **аст** at the end: **Тошканд пойтахти Ӯзбекистон аст** (Tashkent is Uzbekistan's capital). The -и joins \"capital\" to its owner, as in **номи ман**; the verb comes last because Tajik is verb-final (SOV).",
    "To say what there is in a place, open with **дар** + the place and close with **мавҷуд ҳастанд** (plural things) or **вуҷуд дорад**: **Дар Помир куҳҳои баланд ва зебо мавҷуд ҳастанд** (The Pamir has high and beautiful mountains); **Дар баҳр ҷазираҳо вуҷуд дорад** (There are islands in the sea). Adjectives follow the noun and attach with -и: **куҳҳои баланд**.",
    "For where one thing is, use **дар** + place + **аст**: **Китоб дар миз аст** (The book is on the table). To ask, add **аст** to **куҷо**; it shortens to **куҷост**: **Мактаб куҷост?** (Where's the school?), and in the answer **ин ҷо** + **аст** shortens the same way: **Китобам ин ҷост** (My book is here).",
    "For where a person is from, use **аз** + place + the form of \"to be\": **Ман аз Амрико ҳастам** (I'm from America); the question is **Шумо аз куҷоед?** (Where are you from?), with -ед for шумо."
   ],
   "ex": [
    [
     "Тошканд пойтахти Ӯзбекистон аст.",
     "Toshkand poytaxti Ūzbekiston ast. — Tashkent is Uzbekistan's capital."
    ],
    [
     "Дар Помир куҳҳои баланд ва зебо мавҷуд ҳастанд.",
     "Dar Pomir kuhhoi baland va zebo mavjud hastand. — The Pamir has high and beautiful mountains."
    ],
    [
     "Дар баҳр ҷазираҳо вуҷуд дорад.",
     "Dar bahr jaziraho vujud dorad. — There are islands in the sea."
    ],
    [
     "Китоб дар миз аст.",
     "Kitob dar miz ast. — The book is on the table."
    ],
    [
     "Мактаб куҷост?",
     "Maktab kujost? — Where's the school?"
    ],
    [
     "Шумо аз куҷоед?",
     "Shumo az kujoed? — Where are you from?"
    ]
   ],
   "drills": [
    [
     "Say in Tajik: Tashkent is Uzbekistan's capital.",
     [
      "Тошканд пойтахти Ӯзбекистон аст."
     ]
    ],
    [
     "Say in Tajik: Sanaa is the capital of Yemen.",
     [
      "Санъо пойтахти Яман аст."
     ]
    ],
    [
     "Say in Tajik: There are islands in the sea.",
     [
      "Дар баҳр ҷазираҳо вуҷуд дорад."
     ]
    ],
    [
     "Say in Tajik: The book is on the table.",
     [
      "Китоб дар миз аст."
     ]
    ],
    [
     "Ask in Tajik: Where's the school?",
     [
      "Мактаб куҷост?"
     ]
    ],
    [
     "Say in Tajik: I'm from America.",
     [
      "Ман аз Амрико ҳастам."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Дар дарси ҷуғрофия",
   "lines": [
    [
     "A",
     "Тошканд дар куҷост?",
     "Toshkand dar kujost? — Where is Tashkent?"
    ],
    [
     "B",
     "Тошканд пойтахти Ӯзбекистон аст.",
     "Toshkand poytaxti Ūzbekiston ast. — Tashkent is Uzbekistan's capital."
    ],
    [
     "A",
     "Ин дуруст аст!",
     "In durust ast! — That's right!"
    ],
    [
     "B",
     "Санъо пойтахти Яман аст.",
     "San’o poytaxti Yaman ast. — Sanaa is the capital of Yemen."
    ],
    [
     "A",
     "Офарин! Дар Помир чӣ ҳаст?",
     "Ofarin! Dar Pomir chī hast? — Well done! What is there in the Pamir?"
    ],
    [
     "B",
     "Дар Помир куҳҳои баланд ва зебо мавҷуд ҳастанд.",
     "Dar Pomir kuhhoi baland va zebo mavjud hastand. — The Pamir has high and beautiful mountains."
    ],
    [
     "A",
     "Акнун навбати шумост.",
     "Aknun navbati shumost. — Now it's your turn."
    ]
   ],
   "qs": [
    {
     "q": "What is Tashkent?",
     "a": [
      "The capital of Uzbekistan",
      "Uzbekistan's capital"
     ]
    },
    {
     "q": "What is there in the Pamir?",
     "a": [
      "High and beautiful mountains",
      "Mountains"
     ]
    }
   ]
  },
  "text": {
   "title": "Пойтахтҳо, куҳҳо ва хонаи ман",
   "kind": "Story",
   "paras": [
    [
     "Тошканд пойтахти Ӯзбекистон аст. Ҳаной пойтахти Ветнам аст. Санъо пойтахти Яман аст.",
     "Toshkand poytaxti Ūzbekiston ast. Hanoy poytaxti Vetnam ast. San’o poytaxti Yaman ast. — Tashkent is Uzbekistan's capital. Hanoi is the capital of Vietnam. Sanaa is the capital of Yemen."
    ],
    [
     "Дар Помир куҳҳои баланд ва зебо мавҷуд ҳастанд. Дар баҳр ҷазираҳо вуҷуд дорад.",
     "Dar Pomir kuhhoi baland va zebo mavjud hastand. Dar bahr jaziraho vujud dorad. — The Pamir has high and beautiful mountains. There are islands in the sea."
    ],
    [
     "Ман аз Амрико ҳастам. Ин ҳамсояи ман аст. Ин хонаи калон аст.",
     "Man az Amriko hastam. In hamsoyai man ast. In xonai kalon ast. — I'm from America. This is my neighbor. This is a big house."
    ]
   ],
   "qs": [
    {
     "q": "What is the capital of Yemen?",
     "a": [
      "Sanaa"
     ]
    },
    {
     "q": "Where is the writer from?",
     "a": [
      "America",
      "From America"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a place you know for a new friend: what city it is or what it is the capital of, what there is there, and where you are from.",
   "sub": "A good answer names the place with пойтахти … аст, says what there is with мавҷуд ҳастанд or вуҷуд дорад, and says where you are from with аз … ҳастам.",
   "use": [
    "зебо",
    "баланд",
    "мавҷуд"
   ],
   "model": [
    "Ман аз Амрико ҳастам. Тошканд пойтахти Ӯзбекистон аст. Дар Помир куҳҳои баланд ва зебо мавҷуд ҳастанд. Дар баҳр ҷазираҳо вуҷуд дорад. Ин ҳамсояи ман аст.",
    "The model uses the izofat with пойтахти, puts аст and мавҷуд ҳастанд at the end, and adds the adjectives after the noun."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Гуфт, ки …: reporting what someone said",
  "goal": "Report what a person, a newspaper or an official said, using a verb of saying followed by ки.",
  "can": [
   "Report speech with гуфт, ки and афзуд, ки",
   "Recognise formal reporting verbs: изҳор намуд, ки; иброз дошт, ки; хабар медиҳад, ки",
   "Report a reply with посух доданд, ки"
  ],
  "words": [
   [
    "гуфт",
    "said",
    "v",
    "guft"
   ],
   [
    "афзуд",
    "added",
    "v",
    "afzud"
   ],
   [
    "изҳор намуд",
    "stated (formal)",
    "phrase",
    "izhor namud"
   ],
   [
    "иброз дошт",
    "declared, stated",
    "phrase",
    "ibroz dosht"
   ],
   [
    "изҳор дошт",
    "stated",
    "phrase",
    "izhor dosht"
   ],
   [
    "посух доданд",
    "they replied",
    "phrase",
    "posux dodand"
   ],
   [
    "хабар медиҳад",
    "reports",
    "phrase",
    "xabar medihad"
   ],
   [
    "полис",
    "police",
    "n",
    "polis"
   ],
   [
    "тафтишот",
    "investigation",
    "n",
    "taftishot"
   ],
   [
    "воқеа",
    "incident, event",
    "n",
    "voqea"
   ],
   [
    "таҳдид",
    "threat",
    "n",
    "tahdid"
   ],
   [
    "гумонбар",
    "suspecting",
    "adj",
    "gumonbar"
   ],
   [
    "осеббинӣ",
    "damage",
    "n",
    "osebbinī"
   ]
  ],
  "grammar": {
   "title": "Reported speech: гуфт, ки and other verbs of saying",
   "summary": "Report speech with a verb of saying + ки: Полис афзуд, ки ҷасад эҳтимолан тақрибан як рӯз дар он ҷо буд (Police said that the body appeared to have been there for about a day).",
   "body": [
    "Tajik reports what someone said with a verb of saying, a comma and **ки** (\"that\"), then the reported clause with its own word order: **Ӯ гуфт, ки ӯ занги даре сохт, ки WiFi дорад** (He built a WiFi door bell, he said). The reported clause still ends in its verb.",
    "News Tajik uses more formal verbs in the same frame: **афзуд, ки** (added), **изҳор намуд, ки** and **иброз дошт, ки** (stated): **Полис иброз дошт, ки онҳо … гумонбар ҳастанд** (Police said they suspect …). For an ongoing report, use the present: **Маркази миллии тӯфонҳо (NHC) хабар медиҳад, ки …** (The National Hurricane Center says that …).",
    "The reported clause keeps the tense of the original words. In **Қувваҳои обии ИМА посух доданд, ки онҳо оиди воқеа тафтишот бурда истодаанд** the reporting verb is past (**посух доданд**, replied) but the clause keeps the progressive **бурда истодаанд** (\"are carrying out\"), which English renders \"were investigating\".",
    "A plural reporter takes a plural verb (**посух доданд**), and a reporting verb can also follow the quoted words: **… гуфтааст президент Родриго Ариас** (\"…, Presidential Minister Rodrigo Arias said\")."
   ],
   "ex": [
    [
     "Ӯ гуфт, ки ӯ занги даре сохт, ки WiFi дорад.",
     "Ū guft, ki ū zangi dare soxt, ki WiFi dorad. — He built a WiFi door bell, he said."
    ],
    [
     "Полис афзуд, ки ҷасад эҳтимолан тақрибан як рӯз дар он ҷо буд.",
     "Polis afzud, ki jasad ehtimolan taqriban yak rūz dar on jo bud. — Police said that the body appeared to have been there for about a day."
    ],
    [
     "Маркази миллии тӯфонҳо (NHC) хабар медиҳад, ки дар айни замон Ҷерри барои замин таҳдид намекунад.",
     "Markazi millii tūfonho (NHC) xabar medihad, ki dar ayni zamon Jerri baroi zamin tahdid namekunad. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "Қувваҳои обии ИМА посух доданд, ки онҳо оиди воқеа тафтишот бурда истодаанд.",
     "Quvvahoi obii IMA posux dodand, ki onho oidi voqea taftishot burda istodaand. — The US Navy also said they were investigating the incident."
    ],
    [
     "Хадамоти ҳолатҳои фавқуллода дар Марианаҳои Шимолӣ изҳор намуд, ки дар кишвар оиди осеббинӣ хабар дода нашудааст.",
     "Xadamoti holathoi favqulloda dar Marianahoi Shimolī izhor namud, ki dar kishvar oidi osebbinī xabar doda nashudaast. — The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ]
   ],
   "drills": [
    [
     "Translate: He built a WiFi door bell, he said.",
     [
      "Ӯ гуфт, ки ӯ занги даре сохт, ки WiFi дорад."
     ]
    ],
    [
     "Translate: Police said that the body appeared to have been there for about a day.",
     [
      "Полис афзуд, ки ҷасад эҳтимолан тақрибан як рӯз дар он ҷо буд."
     ]
    ],
    [
     "Translate: The US Navy also said they were investigating the incident.",
     [
      "Қувваҳои обии ИМА посух доданд, ки онҳо оиди воқеа тафтишот бурда истодаанд."
     ]
    ],
    [
     "Translate: The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land.",
     [
      "Маркази миллии тӯфонҳо (NHC) хабар медиҳад, ки дар айни замон Ҷерри барои замин таҳдид намекунад."
     ]
    ],
    [
     "Translate: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Полис иброз дошт, ки онҳо дар ҳамлаи мазкур аз даст доштани ҷангҷӯи эҳтимолии Доиш (ДИИШ) гумонбар ҳастанд."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Хабарҳои рӯз",
   "lines": [
    [
     "A",
     "Чӣ хабар?",
     "Chī xabar? — What's new?"
    ],
    [
     "B",
     "Маркази миллии тӯфонҳо (NHC) хабар медиҳад, ки дар айни замон Ҷерри барои замин таҳдид намекунад.",
     "Markazi millii tūfonho (NHC) xabar medihad, ki dar ayni zamon Jerri baroi zamin tahdid namekunad. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "A",
     "Шукр ба Худо!",
     "Shukr ba Xudo! — Thank God!"
    ],
    [
     "B",
     "Қувваҳои обии ИМА посух доданд, ки онҳо оиди воқеа тафтишот бурда истодаанд.",
     "Quvvahoi obii IMA posux dodand, ki onho oidi voqea taftishot burda istodaand. — The US Navy also said they were investigating the incident."
    ],
    [
     "A",
     "Боз чизе?",
     "Boz chize? — Anything else?"
    ],
    [
     "B",
     "Хадамоти ҳолатҳои фавқуллода дар Марианаҳои Шимолӣ изҳор намуд, ки дар кишвар оиди осеббинӣ хабар дода нашудааст.",
     "Xadamoti holathoi favqulloda dar Marianahoi Shimolī izhor namud, ki dar kishvar oidi osebbinī xabar doda nashudaast. — The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "A",
     "Ташаккур.",
     "Tashakkur. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does the hurricane center say about Jerry?",
     "a": [
      "It poses no threat to land",
      "No threat to land"
     ]
    },
    {
     "q": "What is the US Navy doing?",
     "a": [
      "Investigating the incident",
      "Investigating"
     ]
    }
   ]
  },
  "text": {
   "title": "Ахбор",
   "kind": "Article",
   "paras": [
    [
     "Натиҷаи озмоиши Ариас ҳолати сабуки вирусро нишон дод, гуфтааст президент Родриго Ариас. Вазъи саломатии президент мӯътадил арзёбӣ мегардад, гарчанде ки вай дар хона ба муддати якчанд рӯз ҷудо нигоҳ дошта хоҳад шуд.",
     "Natijai ozmoishi Arias holati sabuki virusro nishon dod, guftaast prezident Rodrigo Arias. Vaz’i salomatii prezident mū’tadil arzyobī megardad, garchande ki vay dar xona ba muddati yakchand rūz judo nigoh doshta xohad shud. — Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said. The president's condition is stable, though he will be isolated at home for several days."
    ],
    [
     "Ҷаноби Костелло гуфт, ки вақте тавлиди нерӯи ҳастаӣ аз ҷиҳати иқтисодӣ фоидаовар мешавад, Австралия бояд истифодаи онро ба роҳ монад.",
     "Janobi Kostello guft, ki vaqte tavlidi nerūi hastaī az jihati iqtisodī foidaovar meshavad, Avstraliya boyad istifodai onro ba roh monad. — Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "Маркази миллии тӯфонҳо (NHC) хабар медиҳад, ки дар айни замон Ҷерри барои замин таҳдид намекунад. Хадамоти ҳолатҳои фавқуллода дар Марианаҳои Шимолӣ изҳор намуд, ки дар кишвар оиди осеббинӣ хабар дода нашудааст.",
     "Markazi millii tūfonho (NHC) xabar medihad, ki dar ayni zamon Jerri baroi zamin tahdid namekunad. Xadamoti holathoi favqulloda dar Marianahoi Shimolī izhor namud, ki dar kishvar oidi osebbinī xabar doda nashudaast. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land. The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ]
   ],
   "qs": [
    {
     "q": "How is the president's condition described?",
     "a": [
      "Stable",
      "It is stable"
     ]
    },
    {
     "q": "When should Australia pursue nuclear power, according to Mr Costello?",
     "a": [
      "When it becomes economically viable",
      "When it is economically viable"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news round-up for a class noticeboard: report what three or four different sources said, each with a different verb of saying.",
   "sub": "A good answer uses at least three different reporting verbs (гуфт, афзуд, посух доданд, хабар медиҳад, изҳор намуд), each followed by a comma and ки, and keeps each reported clause verb-final.",
   "use": [
    "афзуд",
    "посух доданд",
    "хабар медиҳад"
   ],
   "model": [
    "Полис афзуд, ки ҷасад эҳтимолан тақрибан як рӯз дар он ҷо буд. Қувваҳои обии ИМА посух доданд, ки онҳо оиди воқеа тафтишот бурда истодаанд. Маркази миллии тӯфонҳо (NHC) хабар медиҳад, ки дар айни замон Ҷерри барои замин таҳдид намекунад. Ҷаноби Костелло гуфт, ки вақте тавлиди нерӯи ҳастаӣ аз ҷиҳати иқтисодӣ фоидаовар мешавад, Австралия бояд истифодаи онро ба роҳ монад.",
    "The model varies the reporting verb in every sentence and keeps the tense of each original statement."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Пеш аз, пас аз, вақте ки: telling events in order",
  "goal": "Tell what happened before, after and when something else happened, and move a story on with баъд and сипас.",
  "can": [
   "Use пеш аз and қабл аз for \"before\"",
   "Use пас аз, баъд аз and баъди for \"after\", with a verbal noun in -и",
   "Link clauses with вақте ки and move on with сипас"
  ],
  "words": [
   [
    "пеш аз",
    "before",
    "prep",
    "pesh az"
   ],
   [
    "пас аз",
    "after",
    "prep",
    "pas az"
   ],
   [
    "баъд аз",
    "after",
    "prep",
    "ba’d az"
   ],
   [
    "баъди",
    "after",
    "prep",
    "ba’di"
   ],
   [
    "қабл аз",
    "before (formal)",
    "prep",
    "qabl az"
   ],
   [
    "вақте ки",
    "when",
    "conj",
    "vaqte ki"
   ],
   [
    "сипас",
    "then, later",
    "adv",
    "sipas"
   ],
   [
    "дарҳол",
    "immediately, just",
    "adv",
    "darhol"
   ],
   [
    "билохира",
    "finally",
    "adv",
    "biloxira"
   ],
   [
    "хушбахтона",
    "luckily",
    "adv",
    "xushbaxtona"
   ],
   [
    "воқеъ шуд",
    "happened",
    "phrase",
    "voqe’ shud"
   ],
   [
    "шикаст",
    "broke",
    "v",
    "shikast"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: пеш аз, пас аз, вақте ки, сипас",
   "summary": "Use пеш аз + noun for \"before\": Пеш аз Симпсонҳо, Саймон дар якчанд намоишҳо дар вазифаҳои ҳаргуна кор мекард (Before The Simpsons Simon had worked on several shows).",
   "body": [
    "**Пеш аз** + a noun means \"before\": **Пеш аз Симпсонҳо, Саймон … кор мекард** (Before The Simpsons Simon had worked …). The formal partner is **қабл аз**; before a whole clause it becomes **қабл аз оне, ки**: **Тақрибан даҳ дақиқа қабл аз оне, ки он бояд … фуруд меомад, нобуд гашт** (About ten minutes before it was due to land … it disappeared).",
    "**Пас аз**, **баъд аз** and short **баъди** mean \"after\". With a time or noun: **Дарҳол пас аз соати 11:00, тазоҳургарон … бастанд** (Just after 11:00, protesters blocked …); **баъди вафоти Искандар** (after Alexander died). With an event, the verb becomes a noun ending in -и: **Пас аз ба анҷом расидани пойгаи автомобилронӣ** (after the race finished).",
    "**Вақте ки** + a clause means \"when\": **Вақте ки шумо ба шахси дар масофаи ҳазорҳо километр дуртар қарор дошта занг мезанед, шумо аз моҳвора истифода мебаред** (When you call someone who is thousands of miles away, you are using a satellite). The when-clause comes first and ends in its verb.",
    "To move a story to its next step, start the sentence with **Баъд** (then) or **Сипас** (later): **Сипас, баъди вафоти Искандар, маъбад соли 323-и пеш аз милод дубора сохта шуда буд** (Later, after Alexander died, the temple was rebuilt in 323 BCE)."
   ],
   "ex": [
    [
     "Пеш аз Симпсонҳо, Саймон дар якчанд намоишҳо дар вазифаҳои ҳаргуна кор мекард.",
     "Pesh az Simpsonho, Saymon dar yakchand namoishho dar vazifahoi harguna kor mekard. — Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Дарҳол пас аз соати 11:00, тазоҳургарон пеши роҳи вагони шимолиро дар Уайтҳолл бастанд.",
     "Darhol pas az soati 11:00, tazohurgaron peshi rohi vagoni shimoliro dar Uaytholl bastand. — Just after 11:00, protesters blocked traffic on the northbound carriage in Whitehall."
    ],
    [
     "Вақте ки шумо ба шахси дар масофаи ҳазорҳо километр дуртар қарор дошта занг мезанед, шумо аз моҳвора истифода мебаред.",
     "Vaqte ki shumo ba shaxsi dar masofai hazorho kilometr durtar qaror doshta zang mezaned, shumo az mohvora istifoda mebared. — When you call someone who is thousands of miles away, you are using a satellite."
    ],
    [
     "Ҳамин тариқ, қалам баъд аз бароришаш барои бисёр одамон дӯсти хуб гашт.",
     "Hamin tariq, qalam ba’d az barorishash baroi bisyor odamon dūsti xub gasht. — Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Ҳамчун подшоҳ, Искандар пардохт кардани азнавсозии маъбадро пешниҳод намуд, аммо пешниҳоди ӯ рад карда шуд. Сипас, баъди вафоти Искандар, маъбад соли 323-и пеш аз милод дубора сохта шуда буд.",
     "Hamchun podshoh, Iskandar pardoxt kardani aznavsozii ma’badro peshnihod namud, ammo peshnihodi ū rad karda shud. Sipas, ba’di vafoti Iskandar, ma’bad soli 323-i pesh az milod dubora soxta shuda bud. — Alexander, as king, offered to pay to rebuild the temple, but his offer was denied. Later, after Alexander died, the temple was rebuilt in 323 BCE."
    ]
   ],
   "drills": [
    [
     "Translate: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "Пеш аз Симпсонҳо, Саймон дар якчанд намоишҳо дар вазифаҳои ҳаргуна кор мекард."
     ]
    ],
    [
     "Translate: Just after 11:00, protesters blocked traffic on the northbound carriage in Whitehall.",
     [
      "Дарҳол пас аз соати 11:00, тазоҳургарон пеши роҳи вагони шимолиро дар Уайтҳолл бастанд."
     ]
    ],
    [
     "Translate: When you call someone who is thousands of miles away, you are using a satellite.",
     [
      "Вақте ки шумо ба шахси дар масофаи ҳазорҳо километр дуртар қарор дошта занг мезанед, шумо аз моҳвора истифода мебаред."
     ]
    ],
    [
     "Translate: Thus, the pencil was a good friend to many people when it came out.",
     [
      "Ҳамин тариқ, қалам баъд аз бароришаш барои бисёр одамон дӯсти хуб гашт."
     ]
    ],
    [
     "Say in Tajik: It happened over a year ago.",
     [
      "Он беш аз як сол пеш воқеъ шуд."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Чӣ шуд?",
   "lines": [
    [
     "A",
     "Дар ёд дорӣ?",
     "Dar yod dorī? — Do you remember?"
    ],
    [
     "B",
     "Он беш аз як сол пеш воқеъ шуд.",
     "On besh az yak sol pesh voqe’ shud. — It happened over a year ago."
    ],
    [
     "A",
     "Чӣ шуд?",
     "Chī shud? — What happened?"
    ],
    [
     "B",
     "Хушбахтона бо ман ҳодисае рух надодааст, вале ман саҳнаи даҳшатовареро дидам, вақте ки одамон кӯшиши шикастани тирезаҳоро мекарданд, то ин ки аз он ҷо раҳоӣ ёбанд.",
     "Xushbaxtona bo man hodisae rux nadodaast, vale man sahnai dahshatovarero didam, vaqte ki odamon kūshishi shikastani tirezahoro mekardand, to in ki az on jo rahoī yoband. — Luckily nothing happened to me, but I saw a macabre scene, as people tried to break windows in order to get out."
    ],
    [
     "A",
     "Баъд чӣ шуд?",
     "Ba’d chī shud? — Then what happened?"
    ],
    [
     "B",
     "Яке аз шишаҳо билохира шикаст ва онҳо аз тиреза берун шудан гирифтанд.",
     "Yake az shishaho biloxira shikast va onho az tireza berun shudan giriftand. — One of the panes finally broke, and they started to get out by the window."
    ],
    [
     "A",
     "Шукр ба Худо!",
     "Shukr ba Xudo! — Thank God!"
    ]
   ],
   "qs": [
    {
     "q": "When did it happen?",
     "a": [
      "Over a year ago",
      "More than a year ago"
     ]
    },
    {
     "q": "What were the people trying to do?",
     "a": [
      "Break the windows to get out",
      "Break windows"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Агар …: real conditions",
  "goal": "Say what happens, or what to do, if something is the case, using агар with the subjunctive.",
  "can": [
   "Use агар + subjunctive (кунед, тарсед, гардад) for a real condition",
   "Put a command or бояд / метавонед in the result: Агар тавонед, авфаш кунед",
   "Recognise formal дар сурати + noun"
  ],
  "words": [
   [
    "убур кунед",
    "you cross",
    "v",
    "ubur kuned"
   ],
   [
    "кӯпрук",
    "bridge",
    "n",
    "kūpruk"
   ],
   [
    "тар мешавед",
    "you get wet",
    "phrase",
    "tar meshaved"
   ],
   [
    "бехатар",
    "safe",
    "adj",
    "bexatar"
   ],
   [
    "кафолат",
    "guarantee",
    "n",
    "kafolat"
   ],
   [
    "осеб",
    "harm, injury",
    "n",
    "oseb"
   ],
   [
    "тавонед",
    "you can (subjunctive)",
    "v",
    "tavoned"
   ],
   [
    "гуноҳ",
    "guilt, fault",
    "n",
    "gunoh"
   ],
   [
    "дар сурати",
    "in the event of",
    "phrase",
    "dar surati"
   ],
   [
    "тиҷоратӣ",
    "commercial",
    "adj",
    "tijoratī"
   ],
   [
    "ёфтан",
    "to find",
    "v",
    "yoftan"
   ],
   [
    "маслиҳат",
    "advice",
    "n",
    "maslihat"
   ]
  ],
  "grammar": {
   "title": "Real conditions with агар and the subjunctive",
   "summary": "Use агар + subjunctive for a real condition: Агар тавонед, авфаш кунед, ӯ гуноҳ надорад (Forgive him if you can. He is not guilty).",
   "body": [
    "A real condition (something that may well happen) opens with **агар** and puts its verb in the subjunctive, the form without **ме-**: **Агар шумо кӯпрукро убур кунед …, ба шумо кафолат дода мешавад, ки тар мешавед** (You are guaranteed to get wet if you cross the bridge …). Compare the present **мешавед** in the result. This is different from the unreal **агар … медоштам** taught at B2.",
    "The result can be a command or a modal verb: **Агар тавонед, авфаш кунед** (Forgive him if you can); **Агар он тиҷоратӣ гардад, мо бояд онро ба даст орем** (If it becomes commercial, we should have it); **Агар ҳангоми расонидани кӯмак ба шумо осеб расад, шумо метавонед вазъиятро танҳо бадтар кунед** (If you get hurt trying to help, you may only serve to make matters worse).",
    "The агар-clause can also come second, after a comma or **аммо**: **Оби ҷумаки маҳаллӣ барои нӯшидан комилан бехатар аст, аммо агар шумо тарсед, оби бастаро ёфтан осон аст** (The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful).",
    "For a general rule about what always happens, the attested texts also use a past verb after **агар**: **Агар шумо дар фасли зимистон ба Арктика ё Антарктида ташриф овардед, шумо шаби қутбиро мебинед …** (If you visit the Arctic or Antarctic areas in the winter you will experience the polar night). Formal Tajik can replace the whole clause with **дар сурати** + a noun: **Дар сурати тасдиқшавӣ, бозёфт …** (If confirmed, the find …)."
   ],
   "ex": [
    [
     "Агар хоҳӣ.",
     "Agar xohī. — If you want."
    ],
    [
     "Агар тавонед, авфаш кунед, ӯ гуноҳ надорад.",
     "Agar tavoned, avfash kuned, ū gunoh nadorad. — Forgive him if you can. He is not guilty."
    ],
    [
     "Агар ҳангоми расонидани кӯмак ба шумо осеб расад, шумо метавонед вазъиятро танҳо бадтар кунед.",
     "Agar hangomi rasonidani kūmak ba shumo oseb rasad, shumo metavoned vaz’iyatro tanho badtar kuned. — If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "Оби ҷумаки маҳаллӣ барои нӯшидан комилан бехатар аст, аммо агар шумо тарсед, оби бастаро ёфтан осон аст.",
     "Obi jumaki mahallī baroi nūshidan komilan bexatar ast, ammo agar shumo tarsed, obi bastaro yoftan oson ast. — The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful."
    ],
    [
     "Дар сурати тасдиқшавӣ, бозёфт ҷустуҷӯи ҳаштсолаи Мусаши Алленро ба анҷом мерасонад.",
     "Dar surati tasdiqshavī, bozyoft justujūi hashtsolai Musashi Allenro ba anjom merasonad. — If confirmed, the find completes Allen's eight-year search for the Musashi."
    ]
   ],
   "drills": [
    [
     "Say in Tajik (to a friend): If you want.",
     [
      "Агар хоҳӣ."
     ]
    ],
    [
     "Translate: Forgive him if you can. He is not guilty.",
     [
      "Агар тавонед, авфаш кунед, ӯ гуноҳ надорад."
     ]
    ],
    [
     "Translate: If it becomes commercial, we should have it.",
     [
      "Агар он тиҷоратӣ гардад, мо бояд онро ба даст орем."
     ]
    ],
    [
     "Translate: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Агар ҳангоми расонидани кӯмак ба шумо осеб расад, шумо метавонед вазъиятро танҳо бадтар кунед."
     ]
    ],
    [
     "Translate: The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful.",
     [
      "Оби ҷумаки маҳаллӣ барои нӯшидан комилан бехатар аст, аммо агар шумо тарсед, оби бастаро ёфтан осон аст."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Маслиҳат ба сайёҳ",
   "lines": [
    [
     "A",
     "Оби ҷумаки маҳаллӣ барои нӯшидан бехатар аст?",
     "Obi jumaki mahallī baroi nūshidan bexatar ast? — Is the local tap water safe to drink?"
    ],
    [
     "B",
     "Оби ҷумаки маҳаллӣ барои нӯшидан комилан бехатар аст, аммо агар шумо тарсед, оби бастаро ёфтан осон аст.",
     "Obi jumaki mahallī baroi nūshidan komilan bexatar ast, ammo agar shumo tarsed, obi bastaro yoftan oson ast. — The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful."
    ],
    [
     "A",
     "Мо кӯпрукро убур мекунем.",
     "Mo kūprukro ubur mekunem. — We are crossing the bridge."
    ],
    [
     "B",
     "Агар шумо кӯпрукро убур кунед ё бо пайроҳаҳое, ки дар наздикии Шаршара печида мегузаранд, ба шумо кафолат дода мешавад, ки тар мешавед.",
     "Agar shumo kūprukro ubur kuned yo bo payrohahoe, ki dar nazdikii Sharshara pechida meguzarand, ba shumo kafolat doda meshavad, ki tar meshaved. — You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "A",
     "Шӯхӣ мекунед!",
     "Shūxī mekuned! — You're kidding!"
    ],
    [
     "B",
     "Ба ҳар ҳол, ба маслиҳати мақомот гӯш кунед ва ба ҳама нишонаҳо итоат карда, ба огоҳиҳои бехатарӣ диққати ҷиддӣ диҳед.",
     "Ba har hol, ba maslihati maqomot gūsh kuned va ba hama nishonaho itoat karda, ba ogohihoi bexatarī diqqati jiddī dihed. — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "A",
     "Ташаккур.",
     "Tashakkur. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Is the tap water safe to drink?",
     "a": [
      "Yes, perfectly safe",
      "Yes"
     ]
    },
    {
     "q": "What happens if you cross the bridge?",
     "a": [
      "You get wet",
      "You will get wet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Аз сабаби, зеро ки, аз ин рӯ: giving reasons",
  "goal": "Explain why something happens with a reason phrase, a because-clause or a \"so\" link to the result.",
  "can": [
   "Give a reason before a noun with аз сабаби, ба туфайли, аз ҳисоби",
   "Give a reason clause with зеро ки",
   "Link a cause to its result with аз ин рӯ"
  ],
  "words": [
   [
    "аз сабаби",
    "because of",
    "prep",
    "az sababi"
   ],
   [
    "ба туфайли",
    "owing to, thanks to",
    "prep",
    "ba tufayli"
   ],
   [
    "аз ҳисоби",
    "because of, through",
    "prep",
    "az hisobi"
   ],
   [
    "зеро ки",
    "because",
    "conj",
    "zero ki"
   ],
   [
    "аз ин рӯ",
    "so, therefore",
    "phrase",
    "az in rū"
   ],
   [
    "чӯб",
    "wood",
    "n",
    "chūb"
   ],
   [
    "гарон",
    "expensive",
    "adj",
    "garon"
   ],
   [
    "моҳиҳо",
    "fish (plural)",
    "n",
    "mohiho"
   ],
   [
    "ба ҳалокат мерасанд",
    "die, perish",
    "phrase",
    "ba halokat merasand"
   ],
   [
    "оқилона",
    "sensible, reasonable",
    "adj",
    "oqilona"
   ],
   [
    "шино менамояд",
    "floats",
    "phrase",
    "shino menamoyad"
   ],
   [
    "сӯзани пӯлод",
    "steel needle",
    "phrase",
    "sūzani pūlod"
   ]
  ],
  "grammar": {
   "title": "Cause and reason: аз сабаби, ба туфайли, зеро ки, аз ин рӯ",
   "summary": "Give a reason with аз сабаби + noun: Сӯзани пӯлод аз сабаби кашиши сатҳӣ дар болои об шино менамояд (The steel needle floats on top of the water because of surface tension).",
   "body": [
    "Before a noun, \"because of\" is **аз сабаби** + the noun, joined by the izofat: **Сӯзани пӯлод аз сабаби кашиши сатҳӣ дар болои об шино менамояд** (The steel needle floats on top of the water because of surface tension). The reason phrase sits inside the sentence, before the verb.",
    "Two more reason phrases work the same way: **ба туфайли** (owing to) in **Дар бораи мавҷуд будани он танҳо ба туфайли таъсири он ба густариши Коинот маълум аст** (Its existence is known only because of its effects on the expansion of the universe), and **аз ҳисоби** in **Аксар вақт моҳиҳо аз ҳисоби консентратсияи зиёди токсин дар об ба ҳалокат мерасанд** (Fish often die because of the high concentrations of the toxin in the waters).",
    "Before a whole clause, use **зеро ки** (or **зеро**), the written partner of **чунки**: **Ин оқилона аст, зеро ки Замин ба ҷумбида истода монанд нест, ҳамин хел не?** (This seems sensible, because the Earth doesn't feel as if it's moving, does it?).",
    "To go from cause to result, put **аз ин рӯ** (so, therefore) at the start of the second clause: **Дар сарзамини Ханаан ягон ҷангали бузург вуҷуд надошт, аз ин рӯ чӯб хеле гарон буд** (There were no large forests in the land of Canaan, so wood was extremely expensive)."
   ],
   "ex": [
    [
     "Сӯзани пӯлод аз сабаби кашиши сатҳӣ дар болои об шино менамояд.",
     "Sūzani pūlod az sababi kashishi sathī dar boloi ob shino menamoyad. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Дар бораи мавҷуд будани он танҳо ба туфайли таъсири он ба густариши Коинот маълум аст.",
     "Dar borai mavjud budani on tanho ba tufayli ta’siri on ba gustarishi Koinot ma’lum ast. — Its existence is known only because of its effects on the expansion of the universe."
    ],
    [
     "Аксар вақт моҳиҳо аз ҳисоби консентратсияи зиёди токсин дар об ба ҳалокат мерасанд.",
     "Aksar vaqt mohiho az hisobi konsentratsiyai ziyodi toksin dar ob ba halokat merasand. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Ин оқилона аст, зеро ки Замин ба ҷумбида истода монанд нест, ҳамин хел не?",
     "In oqilona ast, zero ki Zamin ba jumbida istoda monand nest, hamin xel ne? — This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ],
    [
     "Дар сарзамини Ханаан ягон ҷангали бузург вуҷуд надошт, аз ин рӯ чӯб хеле гарон буд.",
     "Dar sarzamini Xanaan yagon jangali buzurg vujud nadosht, az in rū chūb xele garon bud. — There were no large forests in the land of Canaan, so wood was extremely expensive."
    ]
   ],
   "drills": [
    [
     "Translate: There were no large forests in the land of Canaan, so wood was extremely expensive.",
     [
      "Дар сарзамини Ханаан ягон ҷангали бузург вуҷуд надошт, аз ин рӯ чӯб хеле гарон буд."
     ]
    ],
    [
     "Translate: The steel needle floats on top of the water because of surface tension.",
     [
      "Сӯзани пӯлод аз сабаби кашиши сатҳӣ дар болои об шино менамояд."
     ]
    ],
    [
     "Translate: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Аксар вақт моҳиҳо аз ҳисоби консентратсияи зиёди токсин дар об ба ҳалокат мерасанд."
     ]
    ],
    [
     "Translate: Its existence is known only because of its effects on the expansion of the universe.",
     [
      "Дар бораи мавҷуд будани он танҳо ба туфайли таъсири он ба густариши Коинот маълум аст."
     ]
    ],
    [
     "Translate: This seems sensible, because the Earth doesn't feel as if it's moving, does it?",
     [
      "Ин оқилона аст, зеро ки Замин ба ҷумбида истода монанд нест, ҳамин хел не?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Чаро?",
   "lines": [
    [
     "A",
     "Чаро чӯб хеле гарон буд?",
     "Charo chūb xele garon bud? — Why was wood so expensive?"
    ],
    [
     "B",
     "Дар сарзамини Ханаан ягон ҷангали бузург вуҷуд надошт, аз ин рӯ чӯб хеле гарон буд.",
     "Dar sarzamini Xanaan yagon jangali buzurg vujud nadosht, az in rū chūb xele garon bud. — There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "A",
     "Офарин! Чаро сӯзани пӯлод дар болои об шино менамояд?",
     "Ofarin! Charo sūzani pūlod dar boloi ob shino menamoyad? — Well done! Why does a steel needle float on top of the water?"
    ],
    [
     "B",
     "Сӯзани пӯлод аз сабаби кашиши сатҳӣ дар болои об шино менамояд.",
     "Sūzani pūlod az sababi kashishi sathī dar boloi ob shino menamoyad. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "A",
     "Чаро моҳиҳо ба ҳалокат мерасанд?",
     "Charo mohiho ba halokat merasand? — Why do fish die?"
    ],
    [
     "B",
     "Аксар вақт моҳиҳо аз ҳисоби консентратсияи зиёди токсин дар об ба ҳалокат мерасанд.",
     "Aksar vaqt mohiho az hisobi konsentratsiyai ziyodi toksin dar ob ba halokat merasand. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "A",
     "Ташаккур. Акнун навбати ман аст.",
     "Tashakkur. Aknun navbati man ast. — Thank you. Now it's my turn."
    ]
   ],
   "qs": [
    {
     "q": "Why was wood expensive in Canaan?",
     "a": [
      "There were no large forests",
      "No large forests"
     ]
    },
    {
     "q": "Why do fish often die?",
     "a": [
      "Because of toxin in the water",
      "High concentrations of toxin"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "… карда мешавад: describing processes",
  "goal": "Describe how something is done, what can be done and what must be done, without naming who does it.",
  "can": [
   "Use the present passive: пазонида мешавад, истифода бурда мешаванд",
   "Say what can be done with infinitive + мумкин аст",
   "Say what must be done with бояд … карда шавад"
  ],
  "words": [
   [
    "пазонида мешавад",
    "is cooked",
    "phrase",
    "pazonida meshavad"
   ],
   [
    "истифода бурда мешаванд",
    "are used",
    "phrase",
    "istifoda burda meshavand"
   ],
   [
    "сабт карда мешавад",
    "is recorded",
    "phrase",
    "sabt karda meshavad"
   ],
   [
    "ёзондан",
    "to stretch, draw out",
    "v",
    "yozondan"
   ],
   [
    "лампа",
    "light bulb, lamp",
    "n",
    "lampa"
   ],
   [
    "фурӯзонак",
    "light bulb",
    "n",
    "furūzonak"
   ],
   [
    "эҳтиёткор",
    "careful",
    "adj",
    "ehtiyotkor"
   ],
   [
    "пешакӣ",
    "in advance",
    "adv",
    "peshakī"
   ],
   [
    "иҷозатномаҳо",
    "permits",
    "n",
    "ijozatnomaho"
   ],
   [
    "компютерҳо",
    "computers",
    "n",
    "kompyuterho"
   ],
   [
    "коркард",
    "processing",
    "n",
    "korkard"
   ],
   [
    "иваз",
    "replacement, exchange",
    "n",
    "ivaz"
   ],
   [
    "якҷоя",
    "together, combined",
    "adv",
    "yakjoya"
   ]
  ],
  "grammar": {
   "title": "Processes: present passive and кардан мумкин аст",
   "summary": "Describe a process with the present passive: Хӯроки Ҳангӣ дар чоҳи тафсони дар замин кофташуда пазонида мешавад (A Hangi Meal is cooked in a hot pit in the ground).",
   "body": [
    "To describe what is normally done, without saying who does it, use the participle in **-а** + **мешавад** (one thing) or **мешаванд** (several): **Хӯроки Ҳангӣ … пазонида мешавад** (A Hangi Meal is cooked …); **Дар вақти ҳозира компютерҳо барои коркарди расму видеоҳо истифода бурда мешаванд** (Computers today are used to manipulate pictures and videos). This is the present partner of the past **сохта шуд** you met at B2.",
    "Compound verbs built with **кардан** use the participle **карда**: **Аксар вақт мусиқӣ бо истифодаи компютерҳои мураккаб баҳри коркард ва омезиши садоҳо сабт карда мешавад** (Music is often recorded using sophisticated computers …).",
    "To say what can be done, use the infinitive + **мумкин аст**, with the object marked by **-ро**: **Онро ба сими тунуке ёзондан мумкин аст** (It can be pulled into thin wire); **Боздиди он маконро … бо сафар бо заврақ ба кӯл якҷоя кардан мумкин аст** (A visit to the site can be … combined with a boat trip to the lake).",
    "To say what must be done, use **бояд** + participle + the subjunctive **шавад** / **шаванд**: **Баъд лампа бояд иваз карда шавад** (The light bulb then needs replacing); **Иҷозатномаҳо бояд пешакӣ брон карда шаванд** (Permits must be reserved in advance)."
   ],
   "ex": [
    [
     "Хӯроки Ҳангӣ дар чоҳи тафсони дар замин кофташуда пазонида мешавад.",
     "Xūroki Hangī dar chohi tafsoni dar zamin koftashuda pazonida meshavad. — A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "Дар вақти ҳозира компютерҳо барои коркарди расму видеоҳо истифода бурда мешаванд.",
     "Dar vaqti hozira kompyuterho baroi korkardi rasmu videoho istifoda burda meshavand. — Computers today are used to manipulate pictures and videos."
    ],
    [
     "Боздиди он маконро ба таври қулай бо сафар бо заврақ ба кӯл якҷоя кардан мумкин аст.",
     "Bozdidi on makonro ba tavri qulay bo safar bo zavraq ba kūl yakjoya kardan mumkin ast. — A visit to the site can be conveniently combined with a boat trip to the lake."
    ],
    [
     "Баъд лампа бояд иваз карда шавад. Дар иваз кардани лампа эҳтиёткор будан лозим аст.",
     "Ba’d lampa boyad ivaz karda shavad. Dar ivaz kardani lampa ehtiyotkor budan lozim ast. — The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Иҷозатномаҳо бояд пешакӣ брон карда шаванд.",
     "Ijozatnomaho boyad peshakī bron karda shavand. — Permits must be reserved in advance."
    ]
   ],
   "drills": [
    [
     "Translate: A Hangi Meal is cooked in a hot pit in the ground.",
     [
      "Хӯроки Ҳангӣ дар чоҳи тафсони дар замин кофташуда пазонида мешавад."
     ]
    ],
    [
     "Translate: Computers today are used to manipulate pictures and videos.",
     [
      "Дар вақти ҳозира компютерҳо барои коркарди расму видеоҳо истифода бурда мешаванд."
     ]
    ],
    [
     "Translate: The light bulb then needs replacing.",
     [
      "Баъд лампа бояд иваз карда шавад."
     ]
    ],
    [
     "Translate: Permits must be reserved in advance.",
     [
      "Иҷозатномаҳо бояд пешакӣ брон карда шаванд."
     ]
    ],
    [
     "Translate: A visit to the site can be conveniently combined with a boat trip to the lake.",
     [
      "Боздиди он маконро ба таври қулай бо сафар бо заврақ ба кӯл якҷоя кардан мумкин аст."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Фурӯзонак сӯхт",
   "lines": [
    [
     "A",
     "Фурӯзонак дигар кор намекунад.",
     "Furūzonak digar kor namekunad. — The light bulb no longer works."
    ],
    [
     "B",
     "Пас аз садҳо соати корӣ, симчаи рӯшноӣ фурӯзонак месӯзад ва фурӯзонак дигар кор намекунад.",
     "Pas az sadho soati korī, simchai rūshnoī furūzonak mesūzad va furūzonak digar kor namekunad. — After hundreds of hours of operation the filament in the bulb eventually burns out and the light bulb no longer works."
    ],
    [
     "A",
     "Чӣ бояд кард?",
     "Chī boyad kard? — What should be done?"
    ],
    [
     "B",
     "Баъд лампа бояд иваз карда шавад.",
     "Ba’d lampa boyad ivaz karda shavad. — The light bulb then needs replacing."
    ],
    [
     "A",
     "Ин осон аст?",
     "In oson ast? — Is it easy?"
    ],
    [
     "B",
     "Дар иваз кардани лампа эҳтиёткор будан лозим аст.",
     "Dar ivaz kardani lampa ehtiyotkor budan lozim ast. — It is necessary to be careful in replacing the light bulb."
    ],
    [
     "A",
     "Ташаккур.",
     "Tashakkur. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Why does the bulb stop working?",
     "a": [
      "The filament burns out",
      "After hundreds of hours the filament burns out"
     ]
    },
    {
     "q": "What must you be when replacing the bulb?",
     "a": [
      "Careful"
     ]
    }
   ]
  },
  "text": {
   "title": "Чӣ тавр иҷро карда мешавад",
   "kind": "Article",
   "paras": [
    [
     "Хӯроки Ҳангӣ дар чоҳи тафсони дар замин кофташуда пазонида мешавад. Хангиро зиёдтар барои омода кардани хӯроки бирёни анъанавӣ истифода мекунанд.",
     "Xūroki Hangī dar chohi tafsoni dar zamin koftashuda pazonida meshavad. Xangiro ziyodtar baroi omoda kardani xūroki biryoni an’anavī istifoda mekunand. — A Hangi Meal is cooked in a hot pit in the ground. The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Онро ба сими тунуке ёзондан мумкин аст, ки онро печондан ва бофтан мумкин аст. Онро бо болға задан ё ба варақаҳо паҳн кардан мумкин аст.",
     "Onro ba simi tunuke yozondan mumkin ast, ki onro pechondan va boftan mumkin ast. Onro bo bolgha zadan yo ba varaqaho pahn kardan mumkin ast. — It can be pulled into thin wire, which can be twisted and plaited. It can be hammered or rolled into sheets."
    ],
    [
     "Аксар вақт мусиқӣ бо истифодаи компютерҳои мураккаб баҳри коркард ва омезиши садоҳо сабт карда мешавад. Дар вақти ҳозира компютерҳо барои коркарди расму видеоҳо истифода бурда мешаванд.",
     "Aksar vaqt musiqī bo istifodai kompyuterhoi murakkab bahri korkard va omezishi sadoho sabt karda meshavad. Dar vaqti hozira kompyuterho baroi korkardi rasmu videoho istifoda burda meshavand. — Music is often recorded using sophisticated computers to process and mix sounds together. Computers today are used to manipulate pictures and videos."
    ]
   ],
   "qs": [
    {
     "q": "Where is a hangi meal cooked?",
     "a": [
      "In a hot pit in the ground",
      "In a pit in the ground"
     ]
    },
    {
     "q": "What can the material in paragraph 2 be pulled into?",
     "a": [
      "Thin wire",
      "Wire"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Доштани хона: verbal nouns and abstract nouns",
  "goal": "Turn actions into nouns with the infinitive and the izofat, and name qualities with abstract nouns in -ӣ.",
  "can": [
   "Use an infinitive as a subject: дарёфт кардан душвор аст",
   "Build verbal-noun phrases with -и: доштани хона, барзиёд шудани аҳолӣ",
   "Recognise abstract nouns in -ӣ: озодӣ, худбинӣ, мағрурӣ"
  ],
  "words": [
   [
    "озодӣ",
    "freedom",
    "n",
    "ozodī"
   ],
   [
    "бебаҳост",
    "is priceless",
    "phrase",
    "bebahost"
   ],
   [
    "ҳақиқат",
    "truth",
    "n",
    "haqiqat"
   ],
   [
    "талх",
    "bitter",
    "adj",
    "talx"
   ],
   [
    "худбинӣ",
    "selfishness, egocentrism",
    "n",
    "xudbinī"
   ],
   [
    "дағалӣ",
    "rudeness",
    "n",
    "daghalī"
   ],
   [
    "мағрурӣ",
    "arrogance",
    "n",
    "maghrurī"
   ],
   [
    "инсоният",
    "humankind",
    "n",
    "insoniyat"
   ],
   [
    "пешрафти",
    "advancement of",
    "n",
    "peshrafti"
   ],
   [
    "доштани",
    "having (verbal noun)",
    "n",
    "doshtani"
   ],
   [
    "дарёфт кардан",
    "to find",
    "v",
    "daryoft kardan"
   ],
   [
    "коҳиш додани",
    "reducing (verbal noun)",
    "phrase",
    "kohish dodani"
   ],
   [
    "иқлим",
    "climate",
    "n",
    "iqlim"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: infinitive + -и and abstract nouns in -ӣ",
   "summary": "An infinitive with -и works as a noun: Дар иқлими гарми Ховари Наздик доштани хона наонқадар муҳим набуд (In the warm climate of the Middle East, having a house was not so important).",
   "body": [
    "The infinitive (ending in **-тан** / **-дан**) can be the subject of a sentence, with its object marked by **-ро** before it: **Бисёр ҳайвоноти экзотикиро дарёфт кардан душвор аст** (Many exotic animals are hard to find; literally \"finding many exotic animals is hard\").",
    "Add the izofat **-и** to the infinitive and the thing it acts on follows it, like any possessor: **доштани хона** (having a house) in **Дар иқлими гарми Ховари Наздик доштани хона наонқадар муҳим набуд**. The same pattern gives **барзиёд шудани аҳолӣ** (the population growing too large) and **коҳиш додани ранҷҳои оянда** (reducing future suffering).",
    "A preposition then governs the whole phrase, so a clause becomes compact: **Барои ба кайҳон баровардани моҳвора ё телескоп мушаки азими баландияш 100 фута лозим аст** (It takes a giant rocket over 100 feet high to put a satellite or telescope in space), where **барои** + **баровардани** = \"for putting\".",
    "Abstract nouns for qualities end in **-ӣ**: from **озод** (free) comes **озодӣ** (freedom) in **Озодӣ бебаҳост** (Freedom is priceless). The same ending appears in **Сокинони шаҳри Париж бо худбинӣ, дағалӣ ва мағрурӣ ном баровардаанд** (Parisians have a reputation for being egocentric, rude and arrogant). Some abstract nouns have no such ending: **Ҳақиқат талх аст** (Truth is bitter)."
   ],
   "ex": [
    [
     "Дар иқлими гарми Ховари Наздик доштани хона наонқадар муҳим набуд.",
     "Dar iqlimi garmi Xovari Nazdik doshtani xona naonqadar muhim nabud. — In the warm climate of the Middle East, the house was not so important."
    ],
    [
     "Барои ба кайҳон баровардани моҳвора ё телескоп мушаки азими баландияш 100 фута лозим аст.",
     "Baroi ba kayhon barovardani mohvora yo teleskop mushaki azimi balandiyash 100 futa lozim ast. — It takes a giant rocket over a 100 feet high to put a satellite or telescope in space."
    ],
    [
     "Озодӣ бебаҳост.",
     "Ozodī bebahost. — Freedom is priceless."
    ],
    [
     "Ҳақиқат талх аст.",
     "Haqiqat talx ast. — Truth is bitter."
    ],
    [
     "Сокинони шаҳри Париж бо худбинӣ, дағалӣ ва мағрурӣ ном баровардаанд.",
     "Sokinoni shahri Parizh bo xudbinī, daghalī va maghrurī nom barovardaand. — Parisians have a reputation for being egocentric, rude and arrogant."
    ]
   ],
   "drills": [
    [
     "Say in Tajik: Freedom is priceless.",
     [
      "Озодӣ бебаҳост."
     ]
    ],
    [
     "Say in Tajik: Truth is bitter.",
     [
      "Ҳақиқат талх аст."
     ]
    ],
    [
     "Translate: In the warm climate of the Middle East, the house was not so important.",
     [
      "Дар иқлими гарми Ховари Наздик доштани хона наонқадар муҳим набуд."
     ]
    ],
    [
     "Translate: Parisians have a reputation for being egocentric, rude and arrogant.",
     [
      "Сокинони шаҳри Париж бо худбинӣ, дағалӣ ва мағрурӣ ном баровардаанд."
     ]
    ],
    [
     "Translate: It takes a giant rocket over a 100 feet high to put a satellite or telescope in space.",
     [
      "Барои ба кайҳон баровардани моҳвора ё телескоп мушаки азими баландияш 100 фута лозим аст."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ҷаҳон тағир ёфтааст",
   "lines": [
    [
     "A",
     "Ҳақиқат талх аст.",
     "Haqiqat talx ast. — Truth is bitter."
    ],
    [
     "B",
     "Ин дуруст аст!",
     "In durust ast! — That's right!"
    ],
    [
     "A",
     "Комилан равшану возеҳ аст, ки ҷаҳон дар натиҷаи пешрафти илмӣ-техникии инсоният хеле тағир ёфтааст ва мушкилот аз ҳисоби барзиёд шудани аҳолӣ ва тарзи исрофкори ҳаёти башарият бузургтар шуда истодааст.",
     "Komilan ravshanu vozeh ast, ki jahon dar natijai peshrafti ilmī-texnikii insoniyat xele taghir yoftaast va mushkilot az hisobi barziyod shudani aholī va tarzi isrofkori hayoti bashariyat buzurgtar shuda istodaast. — It is obvious enough that the world has changed much because of humankind's scientific and technological advancements, and problems have become greater because of overpopulation and mankind's extravagant lifestyle."
    ],
    [
     "B",
     "Чӣ бояд кард?",
     "Chī boyad kard? — What should be done?"
    ],
    [
     "A",
     "Мо метавонем зиндагии аз ҷиҳати экологӣ тозаро оғоз намоем, метавонем ба ҳаракати экологӣ ҳамроҳ шавем ва ҳатто метавонем баҳри то андозае коҳиш додани ранҷҳои оянда аз ҷумлаи фаъолонона саъйю кӯшиш кунем.",
     "Mo metavonem zindagii az jihati ekologī tozaro oghoz namoem, metavonem ba harakati ekologī hamroh shavem va hatto metavonem bahri to andozae kohish dodani ranjhoi oyanda az jumlai fa’olonona sa’yyu kūshish kunem. — We can start living more friendly to the environment, we can join to the environmental movement, and we can even be activists in order to reduce the future suffering in some degree."
    ],
    [
     "B",
     "Офарин!",
     "Ofarin! — Well done!"
    ]
   ],
   "qs": [
    {
     "q": "What has changed the world, according to A?",
     "a": [
      "Scientific and technological advancements",
      "Science and technology"
     ]
    },
    {
     "q": "What can we join?",
     "a": [
      "The environmental movement"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion paragraph on how the world has changed and what people can do about it. Use at least two verbal nouns with -и and one abstract noun.",
   "sub": "A good answer states the change, gives its cause with a verbal-noun phrase (for example барзиёд шудани аҳолӣ), proposes action with метавонем, and closes with a short general statement using an abstract noun.",
   "use": [
    "инсоният",
    "ҳақиқат",
    "озодӣ"
   ],
   "model": [
    "Комилан равшану возеҳ аст, ки ҷаҳон дар натиҷаи пешрафти илмӣ-техникии инсоният хеле тағир ёфтааст ва мушкилот аз ҳисоби барзиёд шудани аҳолӣ ва тарзи исрофкори ҳаёти башарият бузургтар шуда истодааст. Ҳақиқат талх аст. Мо метавонем зиндагии аз ҷиҳати экологӣ тозаро оғоз намоем, метавонем ба ҳаракати экологӣ ҳамроҳ шавем ва ҳатто метавонем баҳри то андозае коҳиш додани ранҷҳои оянда аз ҷумлаи фаъолонона саъйю кӯшиш кунем. Озодӣ бебаҳост.",
    "The model packs causes into verbal-noun phrases (барзиёд шудани аҳолӣ, коҳиш додани ранҷҳо) and frames the argument with two short sentences built on abstract nouns."
   ]
  }
 }
]);
