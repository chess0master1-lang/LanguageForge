import { advBlock } from './_adv.js';

// Tatar B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TT = advBlock('tt', 25, [
 {
  "level": "A2",
  "title": "Озын буйлы, яшь: describing people and places",
  "goal": "Describe a person's age, height and strength and say where they live.",
  "can": [
   "Say someone's age with the dative and яшь: Миңа утыз яшь",
   "Describe people with озын буйлы, кыска буйлы and … кебек көчле",
   "Describe a home and a village: Кечкенә йорт бик матур"
  ],
  "words": [
   [
    "озын буйлы",
    "tall",
    "adj",
    "ozın buylı"
   ],
   [
    "кыска буйлы",
    "short (of a person)",
    "adj",
    "qısqa buylı"
   ],
   [
    "яшь",
    "years (of age); young",
    "n",
    "yäş"
   ],
   [
    "карт",
    "old (of a person)",
    "adj",
    "qart"
   ],
   [
    "көчле",
    "strong",
    "adj",
    "köçle"
   ],
   [
    "акыллы",
    "smart, clever",
    "adj",
    "aqıllı"
   ],
   [
    "авыл",
    "village, the country",
    "n",
    "awıl"
   ],
   [
    "үстем",
    "I grew up",
    "v",
    "üstem"
   ],
   [
    "үгез",
    "ox",
    "n",
    "ügez"
   ],
   [
    "утыз",
    "thirty",
    "n",
    "utız"
   ],
   [
    "кырык",
    "forty",
    "n",
    "qırıq"
   ],
   [
    "ничә",
    "how many",
    "adv",
    "niçä"
   ],
   [
    "абыем",
    "my older brother",
    "n",
    "abıyem"
   ]
  ],
  "grammar": {
   "title": "Describing people: age, height and likeness",
   "summary": "Age is said with the dative of the person and яшь: Миңа утыз яшь (I am thirty years old).",
   "body": [
    "Tatar does not say \"I am thirty\" with a verb. The person goes into the dative case (**миңа** to me, **аңа** to him/her, **Томга** to Tom) and the number is followed by **яшь** (years): **Миңа утыз яшь.** (I am thirty years old.) and **Томга утыз яшь.** (Tom is thirty years old.). To ask, use **ничә** (how many): **Аңа ничә яшь?** (How old is he?).",
    "Height is described with **буйлы** (\"having a stature\") after **озын** (long) or **кыска** (short): **Ул озын буйлы.** (He's tall.) and **Ул кыска буйлы, шулай бит?** (She's short, isn't she?). Negate the description with **түгел** at the end, as in **Ул озын буйлы түгел.** (She is not tall.). Adjectives come before the noun they describe (WALS: Adjective-Noun), so an old man is **карт кеше**: **Том карт кеше түгел.** (Tom isn't an old man.).",
    "To compare someone with something, put **кебек** (like) after the noun: **Том үгез кебек көчле.** (Tom is as strong as an ox.) and **Том минем өчен абыем кебек.** (Tom is like a brother to me.). Tatar uses postpositions, not prepositions, so **кебек** always follows the word it governs.",
    "Places are described the same way: adjective first, then the noun, and no verb \"to be\": **Кечкенә йорт бик матур.** (The small house is beautiful.). When the predicate is a noun phrase a dash often stands for \"is\": **Токио — бик зур шәһәр.** (Tokyo is a very big city.)."
   ],
   "ex": [
    [
     "Миңа утыз яшь.",
     "Miña utız yäş. — I am thirty years old."
    ],
    [
     "Ул озын буйлы.",
     "Ul ozın buylı. — He's tall."
    ],
    [
     "Ул кыска буйлы, шулай бит?",
     "Ul qısqa buylı, şulay bit? — She's short, isn't she?"
    ],
    [
     "Том үгез кебек көчле.",
     "Tom ügez kebek köçle. — Tom is as strong as an ox."
    ],
    [
     "Том карт кеше түгел.",
     "Tom qart keşe tügel. — Tom isn't an old man."
    ],
    [
     "Кечкенә йорт бик матур.",
     "Keçkenä yort bik matur. — The small house is beautiful."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: I am thirty years old.",
     [
      "Миңа утыз яшь."
     ]
    ],
    [
     "Say in Tatar: He's tall.",
     [
      "Ул озын буйлы."
     ]
    ],
    [
     "Say in Tatar: She is not tall.",
     [
      "Ул озын буйлы түгел."
     ]
    ],
    [
     "Say in Tatar: Tom is as strong as an ox.",
     [
      "Том үгез кебек көчле."
     ]
    ],
    [
     "Say in Tatar: The small house is beautiful.",
     [
      "Кечкенә йорт бик матур."
     ]
    ],
    [
     "Say in Tatar: I grew up in the country.",
     [
      "Мин авылда үстем."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Бу кеше кем?",
   "lines": [
    [
     "A",
     "Бу кеше кем?",
     "Bu keşe kem? — Who is that person?"
    ],
    [
     "B",
     "Бу Том. Том минем өчен абыем кебек.",
     "Bu Tom. Tom minem öçen abıyem kebek. — This is Tom. Tom is like a brother to me."
    ],
    [
     "A",
     "Ул озын буйлы, шулай бит?",
     "Ul ozın buylı, şulay bit? — He's tall, isn't he?"
    ],
    [
     "B",
     "Юк, ул озын буйлы түгел. Ләкин ул үгез кебек көчле.",
     "Yuq, ul ozın buylı tügel. Läkin ul ügez kebek köçle. — No, he isn't tall. But he is as strong as an ox."
    ],
    [
     "A",
     "Аңа ничә яшь?",
     "Aña niçä yäş? — How old is he?"
    ],
    [
     "B",
     "Аңа кырык яшь дип уйлыйм.",
     "Aña qırıq yäş dip uylıym. — I think he is forty years old."
    ],
    [
     "A",
     "Ул шәһәрдә яшиме?",
     "Ul şähärdä yäşime? — Does he live in the city?"
    ],
    [
     "B",
     "Юк, Том шәһәрдә яшәми. Мин дә авылда яшим.",
     "Yuq, Tom şähärdä yäşämi. Min dä awılda yäşim. — No, Tom doesn't live in the city. I live in the village, too."
    ]
   ],
   "qs": [
    {
     "q": "How old does B think Tom is?",
     "a": [
      "Forty",
      "forty years old",
      "40"
     ]
    },
    {
     "q": "Is Tom tall?",
     "a": [
      "No",
      "No, he isn't tall"
     ]
    },
    {
     "q": "Does Tom live in the city?",
     "a": [
      "No",
      "No, in the village"
     ]
    }
   ]
  },
  "text": {
   "title": "My village",
   "kind": "Story",
   "paras": [
    [
     "Мин авылда үстем. Минем өем бу авылда. Кечкенә йорт бик матур.",
     "Min awılda üstem. Minem öyem bu awılda. Keçkenä yort bik matur. — I grew up in the country. My house is in this village. The small house is beautiful."
    ],
    [
     "Безнең йорт зур түгел. Минем бүлмәдә телевизор юк. Мин өйдә сирәк музыка тыңлыйм.",
     "Bezneñ yort zur tügel. Minem bülmädä televizor yuq. Min öydä siräk muzıka tıñlıym. — Our house isn't big. There is no TV in my room. I seldom listen to music at home."
    ],
    [
     "Минем абыем шәһәрдә яши. Ул озын буйлы. Аңа утыз яшь.",
     "Minem abıyem şähärdä yäşi. Ul ozın buylı. Aña utız yäş. — My older brother lives in the city. He is tall. He is thirty years old."
    ]
   ],
   "qs": [
    {
     "q": "Where did the writer grow up?",
     "a": [
      "In the country",
      "In a village",
      "in the village"
     ]
    },
    {
     "q": "Is the writer's house big?",
     "a": [
      "No",
      "No, it is small"
     ]
    },
    {
     "q": "How old is the writer's brother?",
     "a": [
      "Thirty",
      "30",
      "thirty years old"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe someone in your family or a friend: how old they are, whether they are tall or short, what they are like and where they live.",
   "sub": "Age with the dative and яшь, озын буйлы or кыска буйлы, a comparison with кебек, and where the person lives.",
   "use": [
    "озын буйлы",
    "акыллы",
    "көчле"
   ],
   "model": [
    "Минем абыем шәһәрдә яши. Аңа утыз яшь. Ул озын буйлы. Ул үгез кебек көчле. Ул бик акыллы. Мин аны яратам.",
    "The model gives age with the dative, height with буйлы, and a comparison with кебек in short, clear sentences."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Дип әйтте: reporting what people said and asked",
  "goal": "Report what someone said or asked, using дип and verbal nouns with -ын.",
  "can": [
   "Report a statement with … дип әйтте: Табиб миңа бу яхшы дип әйтте",
   "Report a statement with a verbal noun: бик ач булуын әйтте, бай булмавын әйтте",
   "Report a question with … дип сорады and the ablative: Ул миннән кая барырга дип сорады"
  ],
  "words": [
   [
    "дип",
    "saying (closes a quoted or reported clause)",
    "particle",
    "dip"
   ],
   [
    "әйтте",
    "said, told",
    "v",
    "äytte"
   ],
   [
    "сорады",
    "asked",
    "v",
    "soradı"
   ],
   [
    "мәшгуль",
    "busy",
    "adj",
    "mäşğul"
   ],
   [
    "хаклы",
    "right (correct)",
    "adj",
    "xaqlı"
   ],
   [
    "ач",
    "hungry",
    "adj",
    "aç"
   ],
   [
    "булуын",
    "that (he/she) is or was",
    "n",
    "buluın"
   ],
   [
    "булмавын",
    "that (he/she) is not or was not",
    "n",
    "bulmawın"
   ],
   [
    "икәнен",
    "that (it) is",
    "particle",
    "ikänen"
   ],
   [
    "кирәклеген",
    "that it is necessary",
    "n",
    "kiräklegen"
   ],
   [
    "теләвен",
    "that (he/she) wants",
    "n",
    "teläwen"
   ],
   [
    "миннән",
    "from me",
    "pron",
    "minnän"
   ],
   [
    "план",
    "plan",
    "n",
    "plan"
   ]
  ],
  "grammar": {
   "title": "Reporting statements and questions",
   "summary": "Put the reported words before дип and the verb of saying: Табиб миңа бу яхшы дип әйтте (The doctor told me that it was good).",
   "body": [
    "The simplest way to report speech is to keep the reported clause as it is and close it with **дип** before the verb of saying. Because Tatar is verb-final (WALS: SOV), the whole reported clause sits before **дип әйтте**: **Табиб миңа бу яхшы дип әйтте.** (The doctor told me that it was good.). The person told is in the dative: **миңа** (to me).",
    "A second, very common pattern turns the reported verb into a verbal noun with a possessive and accusative ending, **-уын / -үен** (written **-вын / -вен** after a vowel): **Ул бик ач булуын әйтте.** (She said she was very hungry.), **Ул миңа китәргә теләвен әйтте.** (He told me he wanted to quit.). The negative uses **-мавын / -мәвен**: **Том үзенең бай булмавын әйтте.** (Tom said he wasn't rich.).",
    "With a noun or adjective you can also use **икәнен** (that it is): **Том миңа үзенең эше авыр икәнен әйтте.** (Tom told me his job was tough.). Necessity becomes **кирәклеген**: **Ул иртәрәк китәргә кирәклеген әйтте.** (She said that she had to leave early.).",
    "Reported questions keep their question word and end in **дип сорады**: **Ул аннан нинди планы бар дип сорады.** (She asked him what his plan was.) and **Ул миннән кая барырга дип сорады.** (He asked me where to go.). Note that the person who is asked goes into the ablative **-нан / -нән**: **миннән** (from me), **аннан** (from him), as in **Ул миннән бу турыда сорады.** (He asked me about it.)."
   ],
   "ex": [
    [
     "Табиб миңа бу яхшы дип әйтте.",
     "Tabib miña bu yaxşı dip äytte. — The doctor told me that it was good."
    ],
    [
     "Ул бик ач булуын әйтте.",
     "Ul bik aç buluın äytte. — She said she was very hungry."
    ],
    [
     "Том үзенең бай булмавын әйтте.",
     "Tom üzeneñ bay bulmawın äytte. — Tom said he wasn't rich."
    ],
    [
     "Том миңа үзенең эше авыр икәнен әйтте.",
     "Tom miña üzeneñ eşe awır ikänen äytte. — Tom told me his job was tough."
    ],
    [
     "Ул иртәрәк китәргә кирәклеген әйтте.",
     "Ul irtäräk kitärgä kiräklegen äytte. — She said that she had to leave early."
    ],
    [
     "Ул аннан нинди планы бар дип сорады.",
     "Ul annan nindi planı bar dip soradı. — She asked him what his plan was."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: The doctor told me that it was good.",
     [
      "Табиб миңа бу яхшы дип әйтте."
     ]
    ],
    [
     "Say in Tatar: She said she was very hungry.",
     [
      "Ул бик ач булуын әйтте."
     ]
    ],
    [
     "Say in Tatar: Tom said he wasn't rich.",
     [
      "Том үзенең бай булмавын әйтте."
     ]
    ],
    [
     "Say in Tatar: She said that she had to leave early.",
     [
      "Ул иртәрәк китәргә кирәклеген әйтте."
     ]
    ],
    [
     "Say in Tatar: He asked me where to go.",
     [
      "Ул миннән кая барырга дип сорады."
     ]
    ],
    [
     "Say in Tatar: She said that she was wrong (use хаклы).",
     [
      "Ул үзенең хаклы булмавын әйтте."
     ]
    ]
   ],
   "mistake": [
    "Ул миңа кая барырга дип сорады.",
    "Ул миннән кая барырга дип сорады.",
    "With сорау (to ask) the person asked takes the ablative (миннән, from me), not the dative used with әйтү (to tell)."
   ]
  },
  "dialogue": {
   "title": "Табиб нәрсә әйтте?",
   "lines": [
    [
     "A",
     "Табиб нәрсә әйтте?",
     "Tabib närsä äytte? — What did the doctor say?"
    ],
    [
     "B",
     "Табиб миңа бу яхшы дип әйтте.",
     "Tabib miña bu yaxşı dip äytte. — The doctor told me that it was good."
    ],
    [
     "A",
     "Том нәрсә әйтте?",
     "Tom närsä äytte? — What did Tom say?"
    ],
    [
     "B",
     "Ул үзенең бик мәшгуль булуын әйтте.",
     "Ul üzeneñ bik mäşğul buluın äytte. — He said that he's been very busy."
    ],
    [
     "A",
     "Ә Мэри?",
     "Ä Meri? — And Mary?"
    ],
    [
     "B",
     "Мэри миңа бу эштә ярдәм итәчәген әйтте.",
     "Meri miña bu eştä yärdäm itäçägen äytte. — Mary said she'd help me do that."
    ],
    [
     "A",
     "Бик яхшы. Рәхмәт.",
     "Bik yaxşı. Räxmät. — Very good. Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor say?",
     "a": [
      "That it was good",
      "it was good"
     ]
    },
    {
     "q": "What did Tom say?",
     "a": [
      "That he was very busy",
      "he was busy"
     ]
    },
    {
     "q": "Who said she would help?",
     "a": [
      "Mary"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend missed a meeting. Write a short message telling them what three or four people said or asked there.",
   "sub": "At least one … дип әйтте, one verbal noun with -уын / -вын + әйтте, and one reported question with … дип сорады or … сорады.",
   "use": [
    "мәшгуль",
    "дип",
    "сорады"
   ],
   "model": [
    "Табиб миңа бу яхшы дип әйтте. Том үзенең бик мәшгуль булуын әйтте. Мэри миңа бу эштә ярдәм итәчәген әйтте. Ул иртәрәк китәргә кирәклеген әйтте. Том миннән бу турыда сорады.",
    "The model mixes the дип pattern, the verbal-noun pattern and a reported question with the ablative миннән."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Кайткач, аннары: telling events in sequence",
  "goal": "Tell a short story in order, using -гач, -ганнан соң, башта and аннары.",
  "can": [
   "Link two events with -гач / -гәч: Өйгә кайткач, …",
   "Say \"after doing\" with -ганнан соң: Бу эшне тәмамлаганнан соң …",
   "Order a story with башта and аннары"
  ],
  "words": [
   [
    "кайткач",
    "when (he) got home / back",
    "v",
    "qaytqaç"
   ],
   [
    "күргәч",
    "when (he) saw",
    "v",
    "kürgäç"
   ],
   [
    "киткәч",
    "as / after (it) left",
    "v",
    "kitkäç"
   ],
   [
    "килгәч",
    "when (you) come",
    "v",
    "kilgäç"
   ],
   [
    "тәмамлаганнан соң",
    "after finishing",
    "phrase",
    "tämamlağannan soñ"
   ],
   [
    "уйлаганнан соң",
    "after thinking",
    "phrase",
    "uylağannan soñ"
   ],
   [
    "аннары",
    "then, later",
    "adv",
    "annarı"
   ],
   [
    "башта",
    "at first",
    "adv",
    "başta"
   ],
   [
    "очрашу",
    "meeting",
    "n",
    "oçraşu"
   ],
   [
    "кочаклап алды",
    "hugged",
    "v",
    "qoçaqlap aldı"
   ],
   [
    "кул болгады",
    "waved",
    "v",
    "qul bolğadı"
   ],
   [
    "карар кылдым",
    "I decided",
    "v",
    "qarar qıldım"
   ],
   [
    "җентекләп",
    "carefully",
    "adv",
    "centekläp"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: when, after, at first, then",
   "summary": "Add -гач to a verb stem for \"when / after\": Өйгә кайткач, Томның әнисе аны кочаклап алды (Tom's mother hugged him when he got home).",
   "body": [
    "The suffix **-гач / -гәч** (after voiceless sounds **-кач / -кәч**) on a verb stem makes a clause meaning \"when / once (this happened)\". It comes at the end of its clause, before the main clause: **Өйгә кайткач, Томның әнисе аны кочаклап алды.** (Tom's mother hugged him when he got home.) and **Әтисен күргәч, ул бер сүз дә әйтмәде.** (When he saw his father, he didn't even say a word.).",
    "The -гач clause can have its own subject, different from the main clause: **Машина киткәч, Том кул болгады.** (Tom waved as the car pulled away.). It is not tied to the past: **Син монда килгәч, мин сиңа ул акчаны бирермен.** (I'll give you that money when you get here.) and **Сез бу төймәгә баскач, ишек ачыла.** (When you press this button, the door opens.).",
    "To stress \"after\", use the past participle in the ablative with **соң**: **-ганнан соң**. **Бу эшне тәмамлаганнан соң өйгә кайта аласың.** (You can go home after you have finished this work.) and **Җентекләп уйлаганнан соң, мин бу тәкъдимне кабул итмәскә карар кылдым.** (After careful consideration, I have decided not to accept this offer.).",
    "For the order of a story, open with **башта** (at first) and continue with **аннары** (then, later): **Башта Том белән барысы да тәртиптә кебек иде.** (At first, Tom seemed OK.) and **Бездә очрашу булачак, ә аннары без йөреп кайта алачакбыз.** (We'll have a meeting and later we can take a walk.)."
   ],
   "ex": [
    [
     "Өйгә кайткач, Томның әнисе аны кочаклап алды.",
     "Öygä qaytqaç, Tomnıñ änise anı qoçaqlap aldı. — Tom's mother hugged him when he got home."
    ],
    [
     "Әтисен күргәч, ул бер сүз дә әйтмәде.",
     "Ätisen kürgäç, ul ber süz dä äytmäde. — When he saw his father, he didn't even say a word."
    ],
    [
     "Машина киткәч, Том кул болгады.",
     "Maşina kitkäç, Tom qul bolğadı. — Tom waved as the car pulled away."
    ],
    [
     "Син монда килгәч, мин сиңа ул акчаны бирермен.",
     "Sin monda kilgäç, min siña ul aqçanı birermen. — I'll give you that money when you get here."
    ],
    [
     "Бу эшне тәмамлаганнан соң өйгә кайта аласың.",
     "Bu eşne tämamlağannan soñ öygä qayta alasıñ. — You can go home after you have finished this work."
    ],
    [
     "Бездә очрашу булачак, ә аннары без йөреп кайта алачакбыз.",
     "Bezdä oçraşu bulaçaq, ä annarı bez yörep qayta alaçaqbız. — We'll have a meeting and later we can take a walk."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: Tom's mother hugged him when he got home.",
     [
      "Өйгә кайткач, Томның әнисе аны кочаклап алды."
     ]
    ],
    [
     "Say in Tatar: Tom waved as the car pulled away.",
     [
      "Машина киткәч, Том кул болгады."
     ]
    ],
    [
     "Say in Tatar: I'll give you that money when you get here.",
     [
      "Син монда килгәч, мин сиңа ул акчаны бирермен."
     ]
    ],
    [
     "Say in Tatar: You can go home after you have finished this work.",
     [
      "Бу эшне тәмамлаганнан соң өйгә кайта аласың."
     ]
    ],
    [
     "Say in Tatar: When he saw his father, he didn't even say a word.",
     [
      "Әтисен күргәч, ул бер сүз дә әйтмәде."
     ]
    ],
    [
     "Say in Tatar: We'll have a meeting and later we can take a walk.",
     [
      "Бездә очрашу булачак, ә аннары без йөреп кайта алачакбыз."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Беренче көн",
   "lines": [
    [
     "A",
     "Эшкә кире кайткач беренче көнең ничек үтте?",
     "Eşkä kire qaytqaç berençe köneñ niçek ütte? — How was your first day back on the job?"
    ],
    [
     "B",
     "Башта барысы да тәртиптә кебек иде.",
     "Başta barısı da tärtiptä kebek ide. — At first, everything seemed OK."
    ],
    [
     "A",
     "Ә аннары?",
     "Ä annarı? — And then?"
    ],
    [
     "B",
     "Аннары Том килде. Мине күргәч, ул бер сүз дә әйтмәде.",
     "Annarı Tom kilde. Mine kürgäç, ul ber süz dä äytmäde. — Then Tom came. When he saw me, he didn't say a word."
    ],
    [
     "A",
     "Нәрсә булды?",
     "Närsä buldı? — What happened?"
    ],
    [
     "B",
     "Белмим. Бу эшне тәмамлаганнан соң өйгә кайттым.",
     "Belmim. Bu eşne tämamlağannan soñ öygä qayttım. — I don't know. After finishing this work, I went home."
    ],
    [
     "A",
     "Иртәгә бездә очрашу булачак, ә аннары без йөреп кайта алачакбыз.",
     "Irtägä bezdä oçraşu bulaçaq, ä annarı bez yörep qayta alaçaqbız. — Tomorrow we'll have a meeting, and later we can take a walk."
    ]
   ],
   "qs": [
    {
     "q": "How did things seem at first?",
     "a": [
      "OK",
      "Everything seemed OK",
      "fine"
     ]
    },
    {
     "q": "What did Tom do when he saw B?",
     "a": [
      "He didn't say a word",
      "Nothing",
      "He said nothing"
     ]
    },
    {
     "q": "What will happen after tomorrow's meeting?",
     "a": [
      "They can take a walk",
      "a walk"
     ]
    }
   ]
  },
  "text": {
   "title": "Coming home",
   "kind": "Story",
   "paras": [
    [
     "Башта Том белән барысы да тәртиптә кебек иде. Аннары Том авылга кайтты.",
     "Başta Tom belän barısı da tärtiptä kebek ide. Annarı Tom awılğa qayttı. — At first, Tom seemed OK. Then Tom went back to the village."
    ],
    [
     "Өйгә кайткач, Томның әнисе аны кочаклап алды. Әтисен күргәч, ул бер сүз дә әйтмәде.",
     "Öygä qaytqaç, Tomnıñ änise anı qoçaqlap aldı. Ätisen kürgäç, ul ber süz dä äytmäde. — Tom's mother hugged him when he got home. When he saw his father, he didn't even say a word."
    ],
    [
     "Җентекләп уйлаганнан соң, Том авылда калырга карар кылды. Машина киткәч, ул кул болгады.",
     "Centekläp uylağannan soñ, Tom awılda qalırğa qarar qıldı. Maşina kitkäç, ul qul bolğadı. — After careful thought, Tom decided to stay in the village. As the car pulled away, he waved."
    ]
   ],
   "qs": [
    {
     "q": "Who hugged Tom when he got home?",
     "a": [
      "His mother",
      "Tom's mother"
     ]
    },
    {
     "q": "What did Tom do when he saw his father?",
     "a": [
      "He didn't say a word",
      "Nothing",
      "He said nothing"
     ]
    },
    {
     "q": "What did Tom decide?",
     "a": [
      "To stay in the village",
      "to stay"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Күргәнем юк: experiences, already and never",
  "goal": "Talk about experiences and results with -ганым юк, тапкыр, инде and беркайчан да.",
  "can": [
   "Say what you haven't done with -ганым юк: Мин аны күптән күргәнем юк инде",
   "Count experiences with тапкыр: Мин ике тапкыр Америкада булдым",
   "Use инде (already, no longer) and беркайчан да (never)"
  ],
  "words": [
   [
    "күптән",
    "for a long time",
    "adv",
    "küptän"
   ],
   [
    "тапкыр",
    "time(s), occasion",
    "n",
    "tapqır"
   ],
   [
    "моңарчы",
    "before now, until now",
    "adv",
    "moñarçı"
   ],
   [
    "беркайчан да",
    "never (with a negative verb)",
    "adv",
    "berqayçan da"
   ],
   [
    "бетердем",
    "I finished",
    "v",
    "beterdem"
   ],
   [
    "элегрәк",
    "before, earlier",
    "adv",
    "elegräk"
   ],
   [
    "күргәнем юк",
    "I haven't seen",
    "phrase",
    "kürgänem yuq"
   ],
   [
    "сөйләшкәнем юк",
    "I haven't talked",
    "phrase",
    "söyläşkänem yuq"
   ],
   [
    "булдым",
    "I have been",
    "v",
    "buldım"
   ],
   [
    "ашадыңмы",
    "have you eaten?",
    "v",
    "aşadıñmı"
   ],
   [
    "яшәми",
    "doesn't live",
    "v",
    "yäşämi"
   ],
   [
    "инде",
    "already; (with a negative) no longer",
    "adv",
    "inde"
   ],
   [
    "сөйкемле",
    "lovely",
    "adj",
    "söykemle"
   ]
  ],
  "grammar": {
   "title": "Experiences, already and never",
   "summary": "A past participle with a possessive ending and юк says what you have not done: Мин аны күптән күргәнем юк инде (I haven't seen him in a long time).",
   "body": [
    "To say you have not done something (for a while, or ever), Tatar takes the past participle **-ган / -гән**, adds a possessive ending (**-ем / -ым** for \"my\") and puts **юк** after it: **Мин аны күптән күргәнем юк инде.** (I haven't seen him in a long time.) and **Мин аның белән озак вакыт сөйләшкәнем юк инде.** (I haven't talked to him for quite some time.). With **иде** it moves into the past: **Моңарчы беркайчан да мондый көч күргәнем юк иде.** (Never before have I seen such strength.).",
    "Experiences are counted with **тапкыр** (time, occasion) and the plain past: **Мин ике тапкыр Америкада булдым.** (I have been to America twice.) and **Том моны бары тик ике тапкыр гына эшләде.** (Tom has done that only twice.). The ordinary past tense covers English \"have been / have done\".",
    "**Инде** marks a result already reached: **Мин бу китапны укып бетердем инде.** (I have already finished reading this book.); here **укып бетер-** means \"read to the end\". In a question it means \"yet\": **Төшке ашны ашадыңмы инде?** (Have you had lunch yet?). With a negative verb it means \"no longer\": **Ул инде монда яшәми.** (He doesn't live around here anymore.).",
    "**Беркайчан да** (never) always goes with a negative verb: **Мин беркайчан да мондый сөйкемле кыз күрмәдем.** (I've never seen such a lovely girl.) and **Мин бу класста беркайчан да булмадым.** (I have never been inside this classroom.). An earlier experience can also be told with **-ган идем** and **элегрәк**: **Мин бу фотографияне элегрәк күргән идем инде.** (I've seen the picture before.)."
   ],
   "ex": [
    [
     "Мин аны күптән күргәнем юк инде.",
     "Min anı küptän kürgänem yuq inde. — I haven't seen him in a long time."
    ],
    [
     "Моңарчы беркайчан да мондый көч күргәнем юк иде.",
     "Moñarçı berqayçan da mondıy köç kürgänem yuq ide. — Never before have I seen such strength."
    ],
    [
     "Мин ике тапкыр Америкада булдым.",
     "Min ike tapqır Amerikada buldım. — I have been to America twice."
    ],
    [
     "Мин бу китапны укып бетердем инде.",
     "Min bu kitapnı uqıp beterdem inde. — I have already finished reading this book."
    ],
    [
     "Мин беркайчан да мондый сөйкемле кыз күрмәдем.",
     "Min berqayçan da mondıy söykemle qız kürmädem. — I've never seen such a lovely girl."
    ],
    [
     "Мин бу фотографияне элегрәк күргән идем инде.",
     "Min bu fotografiäne elegräk kürgän idem inde. — I've seen the picture before."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: I haven't seen him in a long time.",
     [
      "Мин аны күптән күргәнем юк инде."
     ]
    ],
    [
     "Say in Tatar: I have been to America twice.",
     [
      "Мин ике тапкыр Америкада булдым."
     ]
    ],
    [
     "Say in Tatar: I have already finished reading this book.",
     [
      "Мин бу китапны укып бетердем инде."
     ]
    ],
    [
     "Say in Tatar: Have you had lunch yet?",
     [
      "Төшке ашны ашадыңмы инде?"
     ]
    ],
    [
     "Say in Tatar: He doesn't live around here anymore.",
     [
      "Ул инде монда яшәми."
     ]
    ],
    [
     "Say in Tatar: I have never been inside this classroom.",
     [
      "Мин бу класста беркайчан да булмадым."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Томны күрдеңме?",
   "lines": [
    [
     "A",
     "Төшке ашны ашадыңмы инде?",
     "Töşke aşnı aşadıñmı inde? — Have you had lunch yet?"
    ],
    [
     "B",
     "Юк, мин ач түгел. Сез монда еш киләсезме?",
     "Yuq, min aç tügel. Sez monda yış kiläsezme? — No, I'm not hungry. Do you come here often?"
    ],
    [
     "A",
     "Юк, мин монда ике тапкыр гына булдым. Томны күрдеңме?",
     "Yuq, min monda ike tapqır ğına buldım. Tomnı kürdeñme? — No, I have been here only twice. Have you seen Tom?"
    ],
    [
     "B",
     "Мин аны күптән күргәнем юк инде.",
     "Min anı küptän kürgänem yuq inde. — I haven't seen him in a long time."
    ],
    [
     "A",
     "Ул инде монда яшәми.",
     "Ul inde monda yäşämi. — He doesn't live around here anymore."
    ],
    [
     "B",
     "Мин моны белми идем.",
     "Min monı belmi idem. — I didn't know that."
    ]
   ],
   "qs": [
    {
     "q": "How many times has A been here?",
     "a": [
      "Twice",
      "two times",
      "only twice"
     ]
    },
    {
     "q": "When did B last see Tom?",
     "a": [
      "A long time ago",
      "not for a long time"
     ]
    },
    {
     "q": "Does Tom still live here?",
     "a": [
      "No",
      "No, not anymore"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ярыймы? Рөхсәт итегез: permission and ability",
  "goal": "Ask for, give and refuse permission, and say what you can and cannot do.",
  "can": [
   "Ask \"may I\" with the infinitive + ярыймы: Миңа ашарга ярыймы?",
   "Give or refuse permission with рөхсәт итте / рөхсәт ителми and ask with рөхсәт сорыйм",
   "Say what you can or can't do with -а ала / -а алмый"
  ],
  "words": [
   [
    "ярыймы",
    "may I? is it all right?",
    "particle",
    "yarıymı"
   ],
   [
    "ярый",
    "all right, OK",
    "adv",
    "yarıy"
   ],
   [
    "рөхсәт итте",
    "allowed",
    "v",
    "röxsät itte"
   ],
   [
    "рөхсәт ителми",
    "is not permitted",
    "v",
    "röxsät itelmi"
   ],
   [
    "рөхсәт ителә",
    "is allowed",
    "v",
    "röxsät itelä"
   ],
   [
    "рөхсәт сорыйм",
    "I ask for permission",
    "v",
    "röxsät sorıym"
   ],
   [
    "файдаланырга",
    "to use",
    "v",
    "faydalanırğa"
   ],
   [
    "телефоннан",
    "(from) the telephone",
    "n",
    "telefonnan"
   ],
   [
    "аңлата алам",
    "I can explain",
    "v",
    "añlata alam"
   ],
   [
    "кала алмыйбыз",
    "we can't stay",
    "v",
    "qala almıybız"
   ],
   [
    "иртәрәк",
    "earlier, early",
    "adv",
    "irtäräk"
   ],
   [
    "хата",
    "mistake",
    "n",
    "xata"
   ]
  ],
  "grammar": {
   "title": "Asking and giving permission",
   "summary": "Ask \"may I\" with the dative, an infinitive and ярыймы: Миңа ашарга ярыймы? (May I eat?).",
   "body": [
    "To ask whether something is allowed, put the person in the dative, the action in the infinitive (**-рга / -ргә**) and end with **ярыймы** (is it all right?), which carries the question particle **-мы**: **Миңа ашарга ярыймы?** (May I eat?) and **Миңа берәр нәрсә эчәргә ярыймы?** (Can I get a drink?). The short answer **Ярый.** means \"All right.\"",
    "Permission is given with the infinitive + **рөхсәт итү** (to allow), the person allowed in the dative: **Укытучы аңа өенә кайтырга рөхсәт итте.** (The teacher allowed him to go home.). The passive forms state a rule: **Сезгә бер хата ясарга рөхсәт ителә.** (You are allowed one mistake.) and **Сезгә моны эшләргә рөхсәт ителми.** (You aren't permitted to do that.).",
    "To ask for permission politely, use **рөхсәт сорау**: **Өйгә иртәрәк кайтырга рөхсәт сорыйм.** (I want permission to go home early.) and, in reported form, **Ул телефоннан файдаланырга рөхсәт сорады.** (He asked for permission to use the telephone.).",
    "Ability is different from permission. \"Can\" is the verb with **-а / -ә / -ый** followed by **ала** (positive) or **алмый** (negative), with personal endings on **ал-**: **Мин моны аңлата алам.** (I can explain it.), **Без кичке ашка кала алмыйбыз.** (We can't stay for dinner.). So **ярыймы** asks \"is it allowed?\", while **-а аламмы** asks \"am I able?\"."
   ],
   "ex": [
    [
     "Миңа ашарга ярыймы?",
     "Miña aşarğa yarıymı? — May I eat?"
    ],
    [
     "Укытучы аңа өенә кайтырга рөхсәт итте.",
     "Uqıtuçı aña öyenä qaytırğa röxsät itte. — The teacher allowed him to go home."
    ],
    [
     "Сезгә бер хата ясарга рөхсәт ителә.",
     "Sezgä ber xata yasarğa röxsät itelä. — You are allowed one mistake."
    ],
    [
     "Ул телефоннан файдаланырга рөхсәт сорады.",
     "Ul telefonnan faydalanırğa röxsät soradı. — He asked for permission to use the telephone."
    ],
    [
     "Мин моны аңлата алам.",
     "Min monı añlata alam. — I can explain it."
    ],
    [
     "Без кичке ашка кала алмыйбыз.",
     "Bez kiçke aşqa qala almıybız. — We can't stay for dinner."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: May I eat?",
     [
      "Миңа ашарга ярыймы?"
     ]
    ],
    [
     "Say in Tatar: The teacher allowed him to go home.",
     [
      "Укытучы аңа өенә кайтырга рөхсәт итте."
     ]
    ],
    [
     "Say in Tatar (to several people): You aren't permitted to do that.",
     [
      "Сезгә моны эшләргә рөхсәт ителми."
     ]
    ],
    [
     "Say in Tatar: I want permission to go home early.",
     [
      "Өйгә иртәрәк кайтырга рөхсәт сорыйм."
     ]
    ],
    [
     "Say in Tatar: I can explain it.",
     [
      "Мин моны аңлата алам."
     ]
    ],
    [
     "Say in Tatar: We can't stay for dinner.",
     [
      "Без кичке ашка кала алмыйбыз."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Өйгә иртәрәк",
   "lines": [
    [
     "A",
     "Өйгә иртәрәк кайтырга рөхсәт сорыйм.",
     "Öygä irtäräk qaytırğa röxsät sorıym. — I'd like permission to go home early."
    ],
    [
     "B",
     "Нигә?",
     "Nigä? — Why?"
    ],
    [
     "A",
     "Башым авырта.",
     "Başım awırta. — I have a headache."
    ],
    [
     "B",
     "Бу эшне тәмамлаганнан соң өйгә кайта аласың.",
     "Bu eşne tämamlağannan soñ öygä qayta alasıñ. — You can go home after you have finished this work."
    ],
    [
     "A",
     "Телефоннан файдаланырга ярыймы?",
     "Telefonnan faydalanırğa yarıymı? — May I use the telephone?"
    ],
    [
     "B",
     "Ярый.",
     "Yarıy. — All right."
    ],
    [
     "A",
     "Рәхмәт. Мин моны тиз эшли алам.",
     "Räxmät. Min monı tiz eşli alam. — Thank you. I can do this quickly."
    ]
   ],
   "qs": [
    {
     "q": "Why does A want to go home early?",
     "a": [
      "A headache",
      "He has a headache",
      "headache"
     ]
    },
    {
     "q": "When can A go home?",
     "a": [
      "After finishing the work",
      "after the work is finished"
     ]
    },
    {
     "q": "May A use the telephone?",
     "a": [
      "Yes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Беләсездер, булырга тиеш: deduction and speculation",
  "goal": "Make guesses and deductions with -дыр, булырга тиеш and мөгаен.",
  "can": [
   "Make a guess with -дыр / -дер: Сез аны бик яхшы беләсездер",
   "Deduce with булырга тиеш: Ул Томның сөйгән кызы булырга тиеш",
   "Predict with мөгаен: Том, мөгаен, кызыл машинаны сатып алачак"
  ],
  "words": [
   [
    "мөгаен",
    "probably, most likely",
    "adv",
    "möğayen"
   ],
   [
    "беләсездер",
    "you must know",
    "v",
    "beläsezder"
   ],
   [
    "булырга тиеш",
    "must be",
    "phrase",
    "bulırğa tieş"
   ],
   [
    "шаяру",
    "joke",
    "n",
    "şayaru"
   ],
   [
    "сөйгән кызы",
    "his girlfriend",
    "n",
    "söygän qızı"
   ],
   [
    "кемдер",
    "someone",
    "pron",
    "kemder"
   ],
   [
    "нәрсәдер",
    "something",
    "pron",
    "närsäder"
   ],
   [
    "ниндидер",
    "some kind of",
    "adj",
    "nindider"
   ],
   [
    "ошамас",
    "will not please (them)",
    "v",
    "oşamas"
   ],
   [
    "тиздән",
    "soon, shortly",
    "adv",
    "tizdän"
   ],
   [
    "булмагандыр",
    "probably wasn't / didn't have",
    "v",
    "bulmağandır"
   ],
   [
    "ысулын",
    "a way (to do it)",
    "n",
    "ısulın"
   ],
   [
    "табар",
    "will (probably) find",
    "v",
    "tabar"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation",
   "summary": "The ending -дыр / -дер turns a statement into a guess: Сез аны бик яхшы беләсездер (You must know her pretty well).",
   "body": [
    "Adding **-дыр / -дер** (after voiceless sounds **-тыр / -тер**) to a finite verb turns a statement into a confident guess: **Сез аны бик яхшы беләсездер.** (You must know her pretty well.) and **Сез бу тема турында күп беләсездер.** (You seem to know a lot about that topic.). On the past participle it guesses about the past: **Бәлки, Томның вакыты булмагандыр.** (Maybe Tom didn't have time.).",
    "**Булырга тиеш** is the obligation pattern you know (**барырга тиеш**), but with **бул-** (be) it very often means a deduction, \"must be\": **Ул Томның сөйгән кызы булырга тиеш.** (She must be Tom's girlfriend.) and **Бу ниндидер начар шаяру булырга тиеш.** (It must be some sort of a bad joke.). It also states an expectation: **Том тиздән монда булырга тиеш.** (Tom should be here shortly.).",
    "**Мөгаен** (probably, most likely) is set off in the sentence and goes with a future form: **Том, мөгаен, кызыл машинаны сатып алачак.** (Tom will most likely buy the red car.). With the indefinite future **-ар / -мас** the prediction is softer: **Том, мөгаен, моны эшләүнең берәр ысулын табар.** (Tom is probably going to find some way to do that.) and **Аларга бу мөгаен ошамас.** (They probably won't like it.).",
    "The same **-дер** makes indefinite words from question words: **кем** → **кемдер** (someone), **нәрсә** → **нәрсәдер** (something), **нинди** → **ниндидер** (some kind of): **Монда кемдер булган.** (Somebody's been here.) and **Кемдер сиңа нәрсәдер бирде.** (Somebody gave you something.)."
   ],
   "ex": [
    [
     "Сез аны бик яхшы беләсездер.",
     "Sez anı bik yaxşı beläsezder. — You must know her pretty well."
    ],
    [
     "Бәлки, Томның вакыты булмагандыр.",
     "Bälki, Tomnıñ waqıtı bulmağandır. — Maybe Tom didn't have time."
    ],
    [
     "Ул Томның сөйгән кызы булырга тиеш.",
     "Ul Tomnıñ söygän qızı bulırğa tieş. — She must be Tom's girlfriend."
    ],
    [
     "Бу ниндидер начар шаяру булырга тиеш.",
     "Bu nindider naçar şayaru bulırğa tieş. — It must be some sort of a bad joke."
    ],
    [
     "Том, мөгаен, кызыл машинаны сатып алачак.",
     "Tom, möğayen, qızıl maşinanı satıp alaçaq. — Tom will most likely buy the red car."
    ],
    [
     "Кемдер сиңа нәрсәдер бирде.",
     "Kemder siña närsäder birde. — Somebody gave you something."
    ]
   ],
   "drills": [
    [
     "Say in Tatar (formal you): You must know her pretty well.",
     [
      "Сез аны бик яхшы беләсездер."
     ]
    ],
    [
     "Say in Tatar: She must be Tom's girlfriend.",
     [
      "Ул Томның сөйгән кызы булырга тиеш."
     ]
    ],
    [
     "Say in Tatar: It must be some sort of a bad joke.",
     [
      "Бу ниндидер начар шаяру булырга тиеш."
     ]
    ],
    [
     "Say in Tatar: Tom will most likely buy the red car.",
     [
      "Том, мөгаен, кызыл машинаны сатып алачак."
     ]
    ],
    [
     "Say in Tatar: They probably won't like it.",
     [
      "Аларга бу мөгаен ошамас."
     ]
    ],
    [
     "Say in Tatar: Somebody's been here.",
     [
      "Монда кемдер булган."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ишек янында кемдер бар",
   "lines": [
    [
     "A",
     "Керү ишеге янында кемдер бар. Бар, кара әле, кем икән.",
     "Kerü işege yanında kemder bar. Bar, qara äle, kem ikän. — There's somebody at the front door. Go see who it is."
    ],
    [
     "B",
     "Ул Томның сөйгән кызы булырга тиеш.",
     "Ul Tomnıñ söygän qızı bulırğa tieş. — She must be Tom's girlfriend."
    ],
    [
     "A",
     "Ә Том кайда?",
     "Ä Tom qayda? — And where is Tom?"
    ],
    [
     "B",
     "Том тиздән монда булырга тиеш.",
     "Tom tizdän monda bulırğa tieş. — Tom should be here shortly."
    ],
    [
     "A",
     "Бәлки, Томның вакыты булмагандыр.",
     "Bälki, Tomnıñ waqıtı bulmağandır. — Maybe Tom didn't have time."
    ],
    [
     "B",
     "Том, мөгаен, моны эшләүнең берәр ысулын табар.",
     "Tom, möğayen, monı eşläwneñ berär ısulın tabar. — Tom is probably going to find some way to do that."
    ],
    [
     "A",
     "Сез аны бик яхшы беләсездер.",
     "Sez anı bik yaxşı beläsezder. — You must know him pretty well."
    ],
    [
     "B",
     "Минемчә, шулай.",
     "Minemçä, şulay. — I think so."
    ]
   ],
   "qs": [
    {
     "q": "Who does B think is at the door?",
     "a": [
      "Tom's girlfriend",
      "his girlfriend"
     ]
    },
    {
     "q": "When should Tom be here?",
     "a": [
      "Shortly",
      "soon"
     ]
    },
    {
     "q": "What does A guess about B and Tom?",
     "a": [
      "That B knows Tom well",
      "B knows him well"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Дип уйлыйм, киңәш итте: reported thoughts, hopes and advice",
  "goal": "Report thoughts, beliefs, hopes, requests and advice.",
  "can": [
   "Report thoughts with дип уйлыйм / дип саный / дип уйлаган идем",
   "Express hope and confidence with дип өметләнәм / дип ышанам",
   "Report requests and advice with an infinitive + кушты / киңәш итте"
  ],
  "words": [
   [
    "саный",
    "considers, thinks",
    "v",
    "sanıy"
   ],
   [
    "өметләнәм",
    "I hope",
    "v",
    "ömetlänäm"
   ],
   [
    "ышанам",
    "I'm sure, I believe",
    "v",
    "ışanam"
   ],
   [
    "уйлаган идем",
    "I had thought",
    "v",
    "uylağan idem"
   ],
   [
    "кушты",
    "told (to do), instructed",
    "v",
    "quştı"
   ],
   [
    "киңәш итте",
    "advised",
    "v",
    "kiñäş itte"
   ],
   [
    "киңәш",
    "advice",
    "n",
    "kiñäş"
   ],
   [
    "ташларга",
    "to quit, to give up",
    "v",
    "taşlarğa"
   ],
   [
    "ахмак",
    "stupid",
    "adj",
    "axmaq"
   ],
   [
    "рәхмәтле",
    "grateful",
    "adj",
    "räxmätle"
   ],
   [
    "бабам",
    "my grandfather",
    "n",
    "babam"
   ],
   [
    "авырый",
    "is ill",
    "v",
    "awırıy"
   ]
  ],
  "grammar": {
   "title": "Reporting thoughts, hopes and advice",
   "summary": "A thought is closed with дип before the verb of thinking: Барысы да яхшы барыр дип өметләнәм (I hope that everything goes well).",
   "body": [
    "Thoughts are reported just like speech: the clause, then **дип**, then the verb of thinking. **Безгә аңа әйтергә кирәк дип уйлыйм.** (I think we have to tell him.). For someone else's considered opinion Tatar often uses **дип саный** (considers): **Том Мэри моны эшләргә тиеш дип саный.** (Tom thinks that Mary should do that.). An object and an adjective or noun can stand before **дип**: **Том моны ахмак план дип саный иде.** (Tom thought it was a stupid plan.).",
    "A belief that turned out to be wrong is put in the past perfect **-ган идем**: **Мин сине мәшгуль дип уйлаган идем.** (I thought you were busy.) and **Мин ул килә дип уйлаган идем.** (I thought he was coming.). The reported clause keeps the tense it had in the speaker's mind (**килә**, present).",
    "Hopes and certainty use the same frame with **өметләнәм** (I hope) and **ышанам** (I am sure, I believe); the indefinite future **-ыр / -ар** is common inside: **Барысы да яхшы барыр дип өметләнәм.** (I hope that everything goes well.) and **Том сезнең ярдәмегез өчен рәхмәтле булыр дип ышанам.** (I'm sure Tom is grateful for your help.).",
    "Requests and advice are not quoted with **дип**: the requested action goes into the infinitive **-рга / -ргә** and the person into the dative, followed by **кушты** (told to), **киңәш итте** (advised) or **әйтте**: **Табиб миңа тәмәке тартуны ташларга киңәш итте.** (The doctor advised me to quit smoking.), **Мин балаларга үзләрен тыныч тотарга куштым.** (I told the children to be quiet.), **Мин бит сезгә машинада көтәргә әйттем!** (I told you to wait in the car!)."
   ],
   "ex": [
    [
     "Том Мэри моны эшләргә тиеш дип саный.",
     "Tom Meri monı eşlärgä tieş dip sanıy. — Tom thinks that Mary should do that."
    ],
    [
     "Мин сине мәшгуль дип уйлаган идем.",
     "Min sine mäşğul dip uylağan idem. — I thought you were busy."
    ],
    [
     "Барысы да яхшы барыр дип өметләнәм.",
     "Barısı da yaxşı barır dip ömetlänäm. — I hope that everything goes well."
    ],
    [
     "Том сезнең ярдәмегез өчен рәхмәтле булыр дип ышанам.",
     "Tom sezneñ yärdämegez öçen räxmätle bulır dip ışanam. — I'm sure Tom is grateful for your help."
    ],
    [
     "Табиб миңа тәмәке тартуны ташларга киңәш итте.",
     "Tabib miña tämäke tartunı taşlarğa kiñäş itte. — The doctor advised me to quit smoking."
    ],
    [
     "Мин балаларга үзләрен тыныч тотарга куштым.",
     "Min balalarğa üzlären tınıç totarğa quştım. — I told the children to be quiet."
    ]
   ],
   "drills": [
    [
     "Say in Tatar: Tom thinks that Mary should do that (use саный).",
     [
      "Том Мэри моны эшләргә тиеш дип саный."
     ]
    ],
    [
     "Say in Tatar (to one friend): I thought you were busy.",
     [
      "Мин сине мәшгуль дип уйлаган идем."
     ]
    ],
    [
     "Say in Tatar: I hope that everything goes well.",
     [
      "Барысы да яхшы барыр дип өметләнәм."
     ]
    ],
    [
     "Say in Tatar: The doctor advised me to quit smoking.",
     [
      "Табиб миңа тәмәке тартуны ташларга киңәш итте."
     ]
    ],
    [
     "Say in Tatar: I told the children to be quiet.",
     [
      "Мин балаларга үзләрен тыныч тотарга куштым."
     ]
    ],
    [
     "Say in Tatar: He instructed me to go to bed early.",
     [
      "Ул миңа иртәрәк йокларга ятарга кушты."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Сез ничек уйлыйсыз?",
   "lines": [
    [
     "A",
     "Том Мэри моны эшләргә тиеш дип саный.",
     "Tom Meri monı eşlärgä tieş dip sanıy. — Tom thinks that Mary should do that."
    ],
    [
     "B",
     "Сез ничек уйлыйсыз?",
     "Sez niçek uylıysız? — What do you think?"
    ],
    [
     "A",
     "Безгә аңа әйтергә кирәк дип уйлыйм.",
     "Bezgä aña äytergä kiräk dip uylıym. — I think we have to tell him."
    ],
    [
     "B",
     "Том моны ахмак план дип саный иде.",
     "Tom monı axmaq plan dip sanıy ide. — Tom thought it was a stupid plan."
    ],
    [
     "A",
     "Барысы да яхшы барыр дип өметләнәм.",
     "Barısı da yaxşı barır dip ömetlänäm. — I hope that everything goes well."
    ],
    [
     "B",
     "Ярый алайса, мин син хаклы дип өметләнәм.",
     "Yarıy alaysa, min sin xaqlı dip ömetlänäm. — Well, I just hope you're right."
    ]
   ],
   "qs": [
    {
     "q": "What does A think they have to do?",
     "a": [
      "Tell him",
      "tell Tom"
     ]
    },
    {
     "q": "What did Tom think of the plan?",
     "a": [
      "That it was stupid",
      "a stupid plan",
      "stupid"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter about my grandfather",
   "kind": "Letter",
   "paras": [
    [
     "Минем бабам авырый. Аңа күп ял итәргә кирәк. Табиб аңа тәмәке тартуны ташларга киңәш итте.",
     "Minem babam awırıy. Aña küp yal itärgä kiräk. Tabib aña tämäke tartunı taşlarğa kiñäş itte. — My grandfather is sick. He needs a lot of rest. The doctor advised him to quit smoking."
    ],
    [
     "Бабам моны ахмак киңәш дип саный. Ул миңа ялгыз калачагын әйтте.",
     "Babam monı axmaq kiñäş dip sanıy. Ul miña yalğız qalaçağın äytte. — My grandfather thinks it is stupid advice. He told me that he would be alone."
    ],
    [
     "Безгә аңа ярдәм итәргә кирәк дип уйлыйм. Барысы да яхшы барыр дип өметләнәм.",
     "Bezgä aña yärdäm itärgä kiräk dip uylıym. Barısı da yaxşı barır dip ömetlänäm. — I think we have to help him. I hope that everything goes well."
    ]
   ],
   "qs": [
    {
     "q": "Who is ill?",
     "a": [
      "The grandfather",
      "my grandfather",
      "grandfather"
     ]
    },
    {
     "q": "What did the doctor advise?",
     "a": [
      "To quit smoking",
      "quit smoking"
     ]
    },
    {
     "q": "What does the grandfather think of the advice?",
     "a": [
      "That it is stupid",
      "stupid advice",
      "stupid"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a relative about someone's health: what the doctor advised, what the patient thinks about it, and what you think and hope.",
   "sub": "An infinitive + киңәш итте or кушты, one opinion with дип саный or дип уйлыйм, and a hope with дип өметләнәм.",
   "use": [
    "киңәш итте",
    "саный",
    "өметләнәм"
   ],
   "model": [
    "Минем бабам авырый. Табиб аңа тәмәке тартуны ташларга киңәш итте. Бабам моны ахмак киңәш дип саный. Безгә аңа ярдәм итәргә кирәк дип уйлыйм. Барысы да яхшы барыр дип өметләнәм.",
    "The model reports advice with an infinitive, someone else's opinion with дип саный, and the writer's own view and hope with дип."
   ]
  }
 }
]);
