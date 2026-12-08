import { advBlock } from './_adv.js';

// Belarusian B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BE_4 = advBlock('be', 41, [
 {
  "level": "A1",
  "title": "Мая сям'я: my family",
  "goal": "Introduce your family and say whose relative someone is.",
  "can": [
   "Say Гэта мая жонка / Ён мой муж",
   "Choose мой, мая, маё or мае to fit the noun",
   "Ask Дзе твае дзеці?"
  ],
  "words": [
   [
    "сям'я",
    "family",
    "n",
    "sjamʺjá"
   ],
   [
    "сын",
    "son",
    "n",
    "syn"
   ],
   [
    "дачка",
    "daughter",
    "n",
    "dačká"
   ],
   [
    "муж",
    "husband",
    "n",
    "muž"
   ],
   [
    "жонка",
    "wife",
    "n",
    "žónka"
   ],
   [
    "бацькі",
    "parents",
    "n",
    "baćki"
   ],
   [
    "дзеці",
    "children",
    "n",
    "dzieci"
   ],
   [
    "бабуля",
    "grandmother",
    "n",
    "babúlja"
   ],
   [
    "вёска",
    "village",
    "n",
    "vjóska"
   ],
   [
    "кот",
    "cat",
    "n",
    "kot"
   ],
   [
    "сабака",
    "dog",
    "n",
    "sabaka"
   ],
   [
    "твой",
    "your (one friend)",
    "adj",
    "tvoj"
   ],
   [
    "наш",
    "our",
    "adj",
    "naš"
   ],
   [
    "хворы",
    "ill, sick",
    "adj",
    "xvóry"
   ],
   [
    "жыццё",
    "life",
    "n",
    "žyccjó"
   ]
  ],
  "grammar": {
   "title": "Possessives: мой, мая, маё, мае",
   "summary": "“My” changes with the noun it belongs to: Гэта мая жонка. means “That’s my wife.”",
   "body": [
    "Belarusian has four forms of “my”. Use **мой** with a masculine noun: **Ён мой муж.** (He is my husband.) Бацька and дзядуля (grandfather) end in a vowel but mean men, so they also take мой: **мой бацька**.",
    "Use **мая** with a feminine noun: **Гэта мая дачка.** (This is my daughter.) Use **маё** with a neuter noun: **Гэта маё жыццё.** (It’s my life.)",
    "Use **мае** with any plural noun: мае дзеці, мае бацькі. “Your” (to one friend) works in the same way: **твой бацька**, **твая жонка**, **твае дзеці**, as in **Дзе зараз твае дзеці?** (Where are your children now?)",
    "The form follows the relative, not the speaker: a man and a woman both say **мая сястра** and **мой брат**. **Яго** (his) never changes, as in **Румі — яго першая дачка.** (Rumi is his first daughter.)"
   ],
   "ex": [
    [
     "Гэта мая жонка.",
     "Heta maja žonka. — That's my wife."
    ],
    [
     "Ён мой муж.",
     "Jon moj muž. — He is my husband."
    ],
    [
     "Гэта маё жыццё.",
     "Heta majo žyccio. — It's my life."
    ],
    [
     "Дзе зараз твае дзеці?",
     "Dzie zaraz tvaje dzieci? — Where are your children now?"
    ],
    [
     "Мая дачка хворая.",
     "Maja dačka chvoraja. — My daughter is sick."
    ],
    [
     "Дзе твой бацька?",
     "Dzie tvoj baćka? — Where is your father?"
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: This is my daughter.",
     [
      "Гэта мая дачка."
     ]
    ],
    [
     "Say in Belarusian: He is my husband.",
     [
      "Ён мой муж."
     ]
    ],
    [
     "Ask a friend: Where is your wife?",
     [
      "Дзе твая жонка?"
     ]
    ],
    [
     "Ask a friend: Where are your children now? (use зараз)",
     [
      "Дзе зараз твае дзеці?",
      "Дзе твае дзеці зараз?"
     ]
    ],
    [
     "Fill in “my”: Гэта … жыццё.",
     [
      "маё",
      "Гэта маё жыццё."
     ]
    ],
    [
     "Say in Belarusian: My brother lives in Tokyo.",
     [
      "Мой брат жыве ў Токіа."
     ]
    ]
   ],
   "mistake": [
    "Гэта мая бацька.",
    "Гэта мой бацька.",
    "Бацька ends in -а but means a man, so it takes the masculine мой."
   ]
  },
  "dialogue": {
   "title": "Хто гэта?",
   "lines": [
    [
     "A",
     "Хто гэта?",
     "Chto heta? — Who's this?"
    ],
    [
     "B",
     "Гэта мая сястра.",
     "Heta maja siastra. — This is my sister."
    ],
    [
     "A",
     "Якая прыгожая ў цябе сястра!",
     "Jakaja pryhožaja ŭ ciabie siastra! — How pretty your sister is!"
    ],
    [
     "B",
     "Дзякуй. А гэта мой брат.",
     "Dziakuj. A heta moj brat. — Thank you. And this is my brother."
    ],
    [
     "A",
     "Дзе жыве твой брат?",
     "Dzie žyvie tvoj brat? — Where does your brother live?"
    ],
    [
     "B",
     "Мой брат жыве ў Токіа.",
     "Moj brat žyvie ŭ Tokia. — My brother lives in Tokyo."
    ],
    [
     "A",
     "А дзе твае бацькі?",
     "A dzie tvaje baćki? — And where are your parents?"
    ],
    [
     "B",
     "Мае бацькі жывуць у Мінску.",
     "Maje baćki žyvuć u Minsku. — My parents live in Minsk."
    ]
   ],
   "qs": [
    {
     "q": "Where does B’s brother live?",
     "a": [
      "in Tokyo",
      "Tokyo"
     ]
    },
    {
     "q": "Who lives in Minsk?",
     "a": [
      "B’s parents",
      "his parents",
      "her parents",
      "the parents"
     ]
    }
   ]
  },
  "text": {
   "title": "Гэта мая сям'я",
   "kind": "Story",
   "paras": [
    [
     "Гэта мая сям'я. Мой муж — настаўнік. Ён працуе ў школе.",
     "Heta maja siamja. Moj muž – nastaŭnik. Jon pracuje ŭ školie. — This is my family. My husband is a teacher. He works at a school."
    ],
    [
     "У нас ёсць дзеці: сын і дачка. Наш сын любіць футбол. Наша дачка любіць кнігі.",
     "U nas josć dzieci: syn i dačka. Naš syn liubić futbol. Naša dačka liubić knihi. — We have children: a son and a daughter. Our son likes football. Our daughter likes books."
    ],
    [
     "Мая бабуля жыве ў вёсцы. У яе ёсць кот і сабака. Наш дом у Мінску.",
     "Maja babulia žyvie ŭ vioscy. U jaje josć kot i sabaka. Naš dom u Minsku. — My grandmother lives in a village. She has a cat and a dog. Our house is in Minsk."
    ]
   ],
   "qs": [
    {
     "q": "What is the husband’s job?",
     "a": [
      "teacher",
      "he is a teacher",
      "a teacher"
     ]
    },
    {
     "q": "What does the daughter like?",
     "a": [
      "books",
      "she likes books"
     ]
    },
    {
     "q": "Where does the grandmother live?",
     "a": [
      "in a village",
      "in the village",
      "village"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your family: who is in it, where they live and one thing someone likes.",
   "sub": "Uses мой, мая and наш / нашы correctly; says where someone lives; says what someone likes.",
   "use": [
    "сям'я",
    "бабуля",
    "дзеці"
   ],
   "model": [
    "Гэта мая сям'я. Мая жонка працуе ў школе. Нашы дзеці любяць кнігі. Мой брат жыве ў Токіа. Мая бабуля жыве ў вёсцы. У яе ёсць кот і сабака.",
    "Six short, clear sentences; each possessive agrees with its noun (мая жонка, нашы дзеці, мой брат)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Колькі табе гадоў? Age and counting",
  "goal": "Say how old people are and count years, brothers, sisters and things.",
  "can": [
   "Ask Колькі табе гадоў? and answer Мне васямнаццаць гадоў",
   "Use тры гады and дзве сястры after two, three and four",
   "Use пяць and above with the genitive plural: пяць братоў"
  ],
  "words": [
   [
    "год",
    "year",
    "n",
    "hod"
   ],
   [
    "два",
    "two (with masculine and neuter nouns)",
    "adj",
    "dva"
   ],
   [
    "дзве",
    "two (with feminine nouns)",
    "adj",
    "dzvie"
   ],
   [
    "тры",
    "three",
    "adj",
    "try"
   ],
   [
    "чатыры",
    "four",
    "adj",
    "čatýry"
   ],
   [
    "пяць",
    "five",
    "adj",
    "pjacʹ"
   ],
   [
    "дзесяць",
    "ten",
    "adj",
    "dzjésjacʹ"
   ],
   [
    "васямнаццаць",
    "eighteen",
    "adj",
    "vasjamnáccacʹ"
   ],
   [
    "дваццаць",
    "twenty",
    "adj",
    "dváccacʹ"
   ],
   [
    "восемдзесят",
    "eighty",
    "adj",
    "vósjemdzjesjat"
   ],
   [
    "старэйшы",
    "older, elder",
    "adj",
    "starejšy"
   ],
   [
    "дзень нараджэння",
    "birthday",
    "phrase",
    "dzień naradžennia"
   ],
   [
    "аловак",
    "pencil",
    "n",
    "alóvak"
   ],
   [
    "доўгі",
    "long",
    "adj",
    "dówhi"
   ],
   [
    "кароткі",
    "short",
    "adj",
    "karótki"
   ]
  ],
  "grammar": {
   "title": "Counting: тры гады but дзесяць гадоў",
   "summary": "The noun changes after a number: Мне васямнаццаць гадоў. means “I am eighteen years old.”",
   "body": [
    "To give an age, put the person in the dative: **мне, табе, яму, ёй, вам**. Ask a friend **Колькі табе гадоў?** (How old are you?) and answer **Мне васямнаццаць гадоў.** (I am eighteen years old.)",
    "After **два / дзве, тры, чатыры** say **гады**, **алоўкі**, **сястры**: **Я не бачыў Тома тры гады.** (I haven’t seen Tom in three years.) “Two” is **два** with a masculine noun (**два алоўкі**) and **дзве** with a feminine noun (**дзве сястры**).",
    "After **пяць**, **дзесяць**, **васямнаццаць** or **восемдзесят** use the genitive plural: **Яна мае пяць братоў.** (She has five brothers.) **Табе дзесяць гадоў?** (Are you ten years old?) **Колькі** and **шмат** work in the same way: колькі гадоў, **шмат гадоў**. You will also meet год for гадоў: **Ёй пяць год.**",
    "To say how much older, use **на** + the number and **за** + the other person: **Ён на два гады старэйшы за Огаву.** (He is two years older than Ogawa.)"
   ],
   "ex": [
    [
     "Колькі табе гадоў?",
     "Koĺki tabie hadoŭ? — How old are you?"
    ],
    [
     "Мне васямнаццаць гадоў.",
     "Mnie vasiamnaccać hadoŭ. — I am eighteen years old."
    ],
    [
     "Я не бачыў Тома тры гады.",
     "Ja nie bačyŭ Toma try hady. — I haven't seen Tom in three years."
    ],
    [
     "Яна мае пяць братоў.",
     "Jana maje piać bratoŭ. — She has five brothers."
    ],
    [
     "У вас дзве сястры, калі я не памыляюся.",
     "U vas dzvie siastry, kali ja nie pamyliajusia. — You have two sisters, I believe."
    ],
    [
     "У яго два алоўкі: адзін доўгі і адзін кароткі.",
     "U jaho dva aloŭki: adzin doŭhi i adzin karotki. — He has two pencils; one is long and the other short."
    ]
   ],
   "drills": [
    [
     "Ask a friend how old he or she is.",
     [
      "Колькі табе гадоў?",
      "Колькі табе год?"
     ]
    ],
    [
     "Say in Belarusian: I am eighteen years old. (write the number as a word)",
     [
      "Мне васямнаццаць гадоў.",
      "Мне васямнаццаць год."
     ]
    ],
    [
     "Say in Belarusian: She has five brothers. (use мае)",
     [
      "Яна мае пяць братоў."
     ]
    ],
    [
     "Fill in “years”: Вайна працягвалася два … . (The war lasted two years.)",
     [
      "гады",
      "Вайна працягвалася два гады."
     ]
    ],
    [
     "Fill in “years”: Яму восемдзесят … . (He is eighty years old.)",
     [
      "гадоў",
      "год",
      "Яму восемдзесят гадоў."
     ]
    ],
    [
     "Write in words: two sisters",
     [
      "дзве сястры"
     ]
    ]
   ],
   "mistake": [
    "Я не бачыў Тома тры гадоў.",
    "Я не бачыў Тома тры гады.",
    "After two, three and four say гады; гадоў comes after five and above."
   ]
  },
  "dialogue": {
   "title": "Дзень нараджэння",
   "lines": [
    [
     "A",
     "Калі ў цябе дзень нараджэння?",
     "Kali ŭ ciabie dzień naradžennia? — When is your birthday?"
    ],
    [
     "B",
     "Так атрымалася, што сёння мой дзень нараджэння.",
     "Tak atrymalasia, što sionnia moj dzień naradžennia. — It so happens that today is my birthday."
    ],
    [
     "A",
     "Сёння? Колькі табе гадоў?",
     "Sionnia? Koĺki tabie hadoŭ? — Today? How old are you?"
    ],
    [
     "B",
     "Мне дваццаць гадоў. А табе?",
     "Mnie dvaccać hadoŭ. A tabie? — I’m twenty. And you?"
    ],
    [
     "A",
     "Мне васямнаццаць гадоў.",
     "Mnie vasiamnaccać hadoŭ. — I am eighteen years old."
    ],
    [
     "B",
     "Я на два гады старэйшы за цябе.",
     "Ja na dva hady starejšy za ciabie. — I’m two years older than you."
    ],
    [
     "A",
     "А колькі гадоў тваёй сястры?",
     "A koĺki hadoŭ tvajoj siastry? — And how old is your sister?"
    ],
    [
     "B",
     "Маёй сястры дзесяць гадоў.",
     "Majoj siastry dziesiać hadoŭ. — My sister is ten."
    ]
   ],
   "qs": [
    {
     "q": "How old is B?",
     "a": [
      "twenty",
      "20"
     ]
    },
    {
     "q": "How much older is B than A?",
     "a": [
      "two years",
      "2 years"
     ]
    }
   ]
  },
  "text": {
   "title": "Том і яго сям'я",
   "kind": "Story",
   "paras": [
    [
     "Гэта Том. Яму васямнаццаць гадоў. Ён студэнт і жыве ў Бостане.",
     "Heta Tom. Jamu vasiamnaccać hadoŭ. Jon student i žyvie ŭ Bostanie. — This is Tom. He is eighteen. He is a student and lives in Boston."
    ],
    [
     "У Тома два браты і дзве сястры. Яго старэйшая сястра працуе ў бальніцы. Ёй дваццаць гадоў.",
     "U Toma dva braty i dzvie siastry. Jaho starejšaja siastra pracuje ŭ baĺnicy. Joj dvaccać hadoŭ. — Tom has two brothers and two sisters. His elder sister works at a hospital. She is twenty."
    ],
    [
     "Яго бабулі восемдзесят гадоў, але яна часта гуляе ў шахматы. Том не бачыў яе ўжо тры гады.",
     "Jaho babuli vosiemdziesiat hadoŭ, alie jana časta huliaje ŭ šachmaty. Tom nie bačyŭ jaje ŭžo try hady. — His grandmother is eighty, but she often plays chess. Tom hasn’t seen her for three years now."
    ]
   ],
   "qs": [
    {
     "q": "How many sisters does Tom have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "How old is the grandmother?",
     "a": [
      "eighty",
      "80"
     ]
    },
    {
     "q": "How long is it since Tom saw his grandmother?",
     "a": [
      "three years",
      "3 years"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Куды ты едзеш? Travel: where to and where",
  "goal": "Talk about a trip: where you are going, how you travel and where you stay.",
  "can": [
   "Say where to with у + accusative: Яна паехала ў Парыж",
   "Say where with у + locative: Сям'я Тома ў Аўстраліі",
   "Name the transport: цягніком, на таксі"
  ],
  "words": [
   [
    "ехаць",
    "to go (by transport)",
    "v",
    "jechać"
   ],
   [
    "паехаць",
    "to leave, to go (by transport; completed)",
    "v",
    "pajéxacʹ"
   ],
   [
    "прыехаў",
    "arrived, came (by transport; a man)",
    "v",
    "pryjechaŭ"
   ],
   [
    "гасцініца",
    "hotel",
    "n",
    "hascinica"
   ],
   [
    "пашпарт",
    "passport",
    "n",
    "pášpart"
   ],
   [
    "кашалёк",
    "purse, wallet",
    "n",
    "kašaljók"
   ],
   [
    "таксі",
    "taxi",
    "n",
    "taksí"
   ],
   [
    "бальніца",
    "hospital",
    "n",
    "baĺnica"
   ],
   [
    "мора",
    "sea",
    "n",
    "móra"
   ],
   [
    "востраў",
    "island",
    "n",
    "vóstraw"
   ],
   [
    "мара",
    "dream, wish",
    "n",
    "mára"
   ],
   [
    "нядзеля",
    "Sunday",
    "n",
    "niadzielia"
   ],
   [
    "туды",
    "there (to that place)",
    "adv",
    "tudý"
   ],
   [
    "гэтым летам",
    "this summer",
    "phrase",
    "hetym lietam"
   ]
  ],
  "grammar": {
   "title": "Where to and where: у Мінск, у Мінску",
   "summary": "Motion takes the accusative and position takes the locative: Яна паехала ў Парыж. means “She left for Paris.”",
   "body": [
    "Ask **Куды?** (where to?) about movement and answer with у / ў + accusative: **Куды ты хочаш паехаць гэтым летам?** (Where do you want to go this summer?) **Гэтым летам я паеду ў Амерыку.** (I’m going to America this summer.)",
    "Ask **Дзе?** (where?) about position and answer with the locative. Compare Аўстралія, “Australia”, with **Сям'я Тома ў Аўстраліі.** (Tom’s family is in Australia.) So you go **у Мінск**, but you live **у Мінску**. Write **ў** after a vowel and **у** after a consonant: **ехаць у Мінск**, **паехала ў Парыж**.",
    "For the starting point use **з** + genitive: **Заўтра я еду з Осакі ў Токіа.** (I’ll leave Osaka for Tokyo tomorrow.) Some foreign names, such as Токіа, never change.",
    "Say how you travel with the instrumental, **Я прыехаў цягніком.** (I came by train), or with на + locative, **Яна паехала ў бальніцу на таксі.** (She went to the hospital by taxi.)"
   ],
   "ex": [
    [
     "Куды ты хочаш паехаць гэтым летам?",
     "Kudy ty chočaš pajechać hetym lietam? — Where do you want to go this summer?"
    ],
    [
     "Гэтым летам я паеду ў Амерыку.",
     "Hetym lietam ja pajedu ŭ Amieryku. — I'm going to America this summer."
    ],
    [
     "Сям'я Тома ў Аўстраліі.",
     "Siamja Toma ŭ Aŭstralii. — Tom's family is in Australia."
    ],
    [
     "Заўтра я еду з Осакі ў Токіа.",
     "Zaŭtra ja jedu z Osaki ŭ Tokia. — I'll leave Osaka for Tokyo tomorrow."
    ],
    [
     "Я прыехаў цягніком.",
     "Ja pryjechaŭ ciahnikom. — I came by train."
    ],
    [
     "Яна паехала ў бальніцу на таксі.",
     "Jana pajechala ŭ baĺnicu na taksi. — She went to the hospital by taxi."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: She left for Paris.",
     [
      "Яна паехала ў Парыж."
     ]
    ],
    [
     "Ask a friend: Where do you want to go this summer?",
     [
      "Куды ты хочаш паехаць гэтым летам?"
     ]
    ],
    [
     "Choose: Я жыву ў … (Мінск / Мінску).",
     [
      "Мінску",
      "Я жыву ў Мінску."
     ]
    ],
    [
     "Say in Belarusian: My dream is to go to Japan. (use паехаць)",
     [
      "Мая мара – паехаць у Японію."
     ]
    ],
    [
     "Ask politely: Where’s your passport?",
     [
      "Дзе ваш пашпарт?"
     ]
    ],
    [
     "A man says: I came by train.",
     [
      "Я прыехаў цягніком.",
      "Я прыехаў на цягніку."
     ]
    ]
   ],
   "mistake": [
    "Заўтра я еду ў Мінску.",
    "Заўтра я еду ў Мінск.",
    "Going to a place needs the accusative (Мінск); Мінску means being in the place."
   ]
  },
  "dialogue": {
   "title": "Куды ты хочаш паехаць?",
   "lines": [
    [
     "A",
     "Куды ты хочаш паехаць гэтым летам?",
     "Kudy ty chočaš pajechać hetym lietam? — Where do you want to go this summer?"
    ],
    [
     "B",
     "Мая мара – паехаць у Японію.",
     "Maja mara – pajechać u Japoniju. — My dream is to go to Japan."
    ],
    [
     "A",
     "Ты ўжо купіў білет?",
     "Ty ŭžo kupiŭ biliet? — Have you already bought a ticket?"
    ],
    [
     "B",
     "Так. Заўтра я еду ў аэрапорт.",
     "Tak. Zaŭtra ja jedu ŭ aeraport. — Yes. Tomorrow I’m going to the airport."
    ],
    [
     "A",
     "Ты паедзеш цягніком?",
     "Ty pajedzieš ciahnikom? — Will you go by train?"
    ],
    [
     "B",
     "Не, я паеду туды на таксі.",
     "Nie, ja pajedu tudy na taksi. — No, I’ll go there by taxi."
    ],
    [
     "A",
     "А дзе твой пашпарт?",
     "A dzie tvoj pašpart? — And where is your passport?"
    ],
    [
     "B",
     "Вось ён. Але я не магу знайсці свой кашалёк!",
     "Voś jon. Alie ja nie mahu znajsci svoj kašaliok! — Here it is. But I can’t find my wallet!"
    ]
   ],
   "qs": [
    {
     "q": "Where does B dream of going?",
     "a": [
      "Japan",
      "to Japan"
     ]
    },
    {
     "q": "How will B get to the airport?",
     "a": [
      "by taxi",
      "taxi"
     ]
    },
    {
     "q": "What can’t B find?",
     "a": [
      "wallet",
      "his wallet",
      "the wallet",
      "purse"
     ]
    }
   ]
  },
  "text": {
   "title": "На моры",
   "kind": "Letter",
   "paras": [
    [
     "Прывітанне, Том! Мы ўжо на моры. Мы прыехалі сюды цягніком у нядзелю.",
     "Pryvitannie, Tom! My ŭžo na mory. My pryjechali siudy ciahnikom u niadzieliu. — Hi, Tom! We are already at the seaside. We came here by train on Sunday."
    ],
    [
     "Наша гасцініца знаходзіцца каля мора. Сёння цёпла і сонца свеціць. На моры ёсць астравы.",
     "Naša hascinica znachodzicca kalia mora. Sionnia ciopla i sonca sviecić. Na mory josć astravy. — Our hotel is near the sea. Today it is warm and the sun is shining. There are islands in the sea."
    ],
    [
     "Заўтра мы хочам паехаць на востраў. У пятніцу мы будзем у Мінску. Да сустрэчы!",
     "Zaŭtra my chočam pajechać na vostraŭ. U piatnicu my budziem u Minsku. Da sustrečy! — Tomorrow we want to go to an island. On Friday we’ll be in Minsk. See you!"
    ]
   ],
   "qs": [
    {
     "q": "How did they travel?",
     "a": [
      "by train",
      "train"
     ]
    },
    {
     "q": "Where is their hotel?",
     "a": [
      "near the sea",
      "by the sea",
      "at the seaside"
     ]
    },
    {
     "q": "Where do they want to go tomorrow?",
     "a": [
      "to an island",
      "an island",
      "the island"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 sentences to a friend about a trip you are planning: where you are going, how you will travel, where you will stay and when you will be home.",
   "sub": "Uses у + accusative for the destination, у + locative for the place you stay, and one means of transport.",
   "use": [
    "гасцініца",
    "пашпарт",
    "гэтым летам"
   ],
   "model": [
    "Прывітанне, Том! Гэтым летам я паеду ў Брэст. Я паеду туды цягніком. Мая гасцініца знаходзіцца ў цэнтры горада. Я буду жыць там тры дні. У мяне ўжо ёсць білет і пашпарт. У нядзелю я буду ў Мінску. Да сустрэчы!",
    "Contrasts destination and place (паеду ў Брэст, буду ў Мінску) and names the transport in the instrumental (цягніком)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Спачатку, потым, раптам: telling a story",
  "goal": "Tell a past event in order, with a background and a surprise.",
  "can": [
   "Order events with спачатку, потым, пасля гэтага",
   "Link actions with перад тым як and пакуль",
   "Choose perfective verbs for events and imperfective verbs for background"
  ],
  "words": [
   [
    "спачатку",
    "at first, first",
    "adv",
    "spačátku"
   ],
   [
    "потым",
    "then, later",
    "adv",
    "pótym"
   ],
   [
    "пасля гэтага",
    "after that",
    "phrase",
    "paslia hetaha"
   ],
   [
    "раптам",
    "suddenly",
    "adv",
    "ráptam"
   ],
   [
    "аднойчы",
    "one day, once",
    "adv",
    "adnójčy"
   ],
   [
    "пакуль",
    "while; until",
    "conj",
    "pakúlʹ"
   ],
   [
    "перад тым як",
    "before (doing)",
    "conj",
    "pierad tym jak"
   ],
   [
    "двойчы",
    "twice",
    "adv",
    "dvojčy"
   ],
   [
    "адразу",
    "immediately, at once",
    "adv",
    "adrázu"
   ],
   [
    "на пероне",
    "on the platform",
    "phrase",
    "na pieronie"
   ],
   [
    "сумка",
    "bag",
    "n",
    "sumka"
   ],
   [
    "неба",
    "sky",
    "n",
    "njéba"
   ],
   [
    "праверыць",
    "to check",
    "v",
    "pravjérycʹ"
   ],
   [
    "заўважаць",
    "to notice",
    "v",
    "zaŭvažać"
   ],
   [
    "вярнуцца",
    "to return, to come back",
    "v",
    "vjarnúcca"
   ],
   [
    "позна",
    "late",
    "adv",
    "pózna"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: спачатку, потым, пакуль",
   "summary": "Sequence words put events in order: Раптам неба пацямнела. means “All of a sudden the sky became dark.”",
   "body": [
    "Start with **аднойчы** (one day) or **спачатку** (at first) and continue with **потым** or **пасля гэтага**: **Пасля гэтага я пайшоў, але потым зразумеў, што пакінуў сваю сумку ў іх доме.** (After that, I left, but then I realized that I left my bag at their house.)",
    "Events that move the story on are perfective: пайшоў, зразумеў, **пацямнела**. **Раптам** marks the turning point: **Раптам неба пацямнела.** (All of a sudden the sky became dark.)",
    "A state or an action in the background is imperfective. **Пакуль** means “while”: **Дэвід заставаўся на пероне, пакуль цягнік быў бачны.** (David remained on the platform while the train was in sight.)",
    "**Пакуль не** means “until”; the **не** is part of the pattern: **Ніхто не заўважаў, пакуль не стала ўжо позна.** (Nobody noticed until it was too late.) “Before doing” is **перад тым як** + infinitive when the subject is the same: **Том двойчы праверыў свой баланс у банку перад тым як выпісваць чэк.** (Tom double-checked his bank balance before writing the check.)"
   ],
   "ex": [
    [
     "Аднойчы я сустрэў яго.",
     "Adnojčy ja sustreŭ jaho. — One day I met him."
    ],
    [
     "Спачатку мне ён не спадабаўся.",
     "Spačatku mnie jon nie spadabaŭsia. — At first, I didn't like him."
    ],
    [
     "Раптам неба пацямнела.",
     "Raptam nieba paciamniela. — All of a sudden the sky became dark."
    ],
    [
     "Дэвід заставаўся на пероне, пакуль цягнік быў бачны.",
     "Devid zastavaŭsia na pieronie, pakuĺ ciahnik byŭ bačny. — David remained on the platform while the train was in sight."
    ],
    [
     "Ніхто не заўважаў, пакуль не стала ўжо позна.",
     "Nichto nie zaŭvažaŭ, pakuĺ nie stala ŭžo pozna. — Nobody noticed until it was too late."
    ],
    [
     "Том двойчы праверыў свой баланс у банку перад тым як выпісваць чэк.",
     "Tom dvojčy pravieryŭ svoj balans u banku pierad tym jak vypisvać ček. — Tom double-checked his bank balance before writing the check."
    ]
   ],
   "drills": [
    [
     "A man says: One day I met him. (use аднойчы)",
     [
      "Аднойчы я сустрэў яго.",
      "Аднойчы я яго сустрэў."
     ]
    ],
    [
     "Say in Belarusian: At first, I didn’t like him. (use спадабацца)",
     [
      "Спачатку мне ён не спадабаўся.",
      "Спачатку ён мне не спадабаўся."
     ]
    ],
    [
     "Say in Belarusian: He suddenly stood up.",
     [
      "Ён раптам устаў.",
      "Раптам ён устаў."
     ]
    ],
    [
     "Say in Belarusian: All of a sudden the sky became dark.",
     [
      "Раптам неба пацямнела.",
      "Неба раптам пацямнела."
     ]
    ],
    [
     "Fill in two words, “until”: Ніхто не заўважаў, … стала ўжо позна.",
     [
      "пакуль не",
      "Ніхто не заўважаў, пакуль не стала ўжо позна."
     ]
    ],
    [
     "Ask: Can I do this later? (start with Можна я)",
     [
      "Можна я гэта зраблю потым?",
      "Можна я зраблю гэта потым?"
     ]
    ]
   ],
   "mistake": [
    "Ніхто не заўважаў, пакуль стала ўжо позна.",
    "Ніхто не заўважаў, пакуль не стала ўжо позна.",
    "“Until” something happens is пакуль не; without не, пакуль means “while”."
   ]
  },
  "dialogue": {
   "title": "Што было потым?",
   "lines": [
    [
     "A",
     "Чаму ты ўчора так позна вярнуўся?",
     "Čamu ty ŭčora tak pozna viarnuŭsia? — Why did you come back so late yesterday?"
    ],
    [
     "B",
     "Спачатку я спазніўся на цягнік.",
     "Spačatku ja spazniŭsia na ciahnik. — First I missed the train."
    ],
    [
     "A",
     "А што было потым?",
     "A što bylo potym? — And what happened then?"
    ],
    [
     "B",
     "Я стаяў на пероне і чакаў. Раптам неба пацямнела.",
     "Ja stajaŭ na pieronie i čakaŭ. Raptam nieba paciamniela. — I was standing on the platform and waiting. Suddenly the sky became dark."
    ],
    [
     "A",
     "Пайшоў дождж?",
     "Pajšoŭ doždž? — Did it start raining?"
    ],
    [
     "B",
     "Так. А пакуль я шукаў парасон, другі цягнік паехаў!",
     "Tak. A pakuĺ ja šukaŭ parason, druhi ciahnik pajechaŭ! — Yes. And while I was looking for my umbrella, the second train left!"
    ],
    [
     "A",
     "І што ты зрабіў пасля гэтага?",
     "I što ty zrabiŭ paslia hetaha? — And what did you do after that?"
    ],
    [
     "B",
     "Пасля гэтага я паехаў дадому на таксі.",
     "Paslia hetaha ja pajechaŭ dadomu na taksi. — After that I went home by taxi."
    ]
   ],
   "qs": [
    {
     "q": "What did B miss first?",
     "a": [
      "the train",
      "a train"
     ]
    },
    {
     "q": "What was B doing when the second train left?",
     "a": [
      "looking for his umbrella",
      "looking for an umbrella"
     ]
    },
    {
     "q": "How did B get home?",
     "a": [
      "by taxi",
      "taxi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about a journey that went wrong. Put the events in order, describe the background and include one surprise.",
   "sub": "Uses спачатку, потым, раптам and пакуль; perfective verbs for events and imperfective verbs for background.",
   "use": [
    "спачатку",
    "раптам",
    "пакуль"
   ],
   "model": [
    "Аднойчы раніцай я спазніўся на цягнік. Спачатку я спакойна паснедаў, потым праверыў сумку і пайшоў на вакзал. Раптам неба пацямнела і пайшоў дождж. Я зайшоў у краму, каб купіць парасон. Пакуль я быў у краме, мой цягнік паехаў. Я стаяў на пероне адзін і не ведаў, што рабіць. Пасля гэтага я патэлефанаваў сяброўцы і сказаў, што прыйду пазней. Потым я зразумеў, што пакінуў сумку ў краме. Я адразу вярнуўся. Мая сумка яшчэ была там! Наступны цягнік прыехаў праз дзве гадзіны. Увечары мы разам доўга смяяліся.",
    "Keeps a clear order (спачатку, потым, пасля гэтага), puts the background in the imperfective (быў, стаяў) and the events in the perfective (паехаў, вярнуўся)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Праз, з-за, дзякуючы: cause and effect",
  "goal": "Explain why something happened and what it led to, across several sentences.",
  "can": [
   "Name a cause with праз + accusative and з-за + genitive",
   "Credit a helpful cause with дзякуючы + dative",
   "Name a result with прывесці да, выклікаць, у выніку"
  ],
  "words": [
   [
    "праз",
    "because of; through; in (time)",
    "prep",
    "praz"
   ],
   [
    "з-за",
    "because of; from behind",
    "prep",
    "z-za"
   ],
   [
    "дзякуючы",
    "thanks to",
    "prep",
    "dziakujučy"
   ],
   [
    "у выніку",
    "as a result",
    "phrase",
    "u vyniku"
   ],
   [
    "прычына",
    "cause, reason",
    "n",
    "pryčýna"
   ],
   [
    "прывесці",
    "to lead, to bring",
    "v",
    "pryvjésci"
   ],
   [
    "выклікаць",
    "to cause; to call (a taxi)",
    "v",
    "výklikacʹ"
   ],
   [
    "узнікнуць",
    "to arise",
    "v",
    "uzníknucʹ"
   ],
   [
    "перамены",
    "changes",
    "n",
    "pieramieny"
   ],
   [
    "прамова",
    "speech",
    "n",
    "pramóva"
   ],
   [
    "на выбарах",
    "in the elections",
    "phrase",
    "na vybarach"
   ],
   [
    "вынаходніцтва",
    "invention",
    "n",
    "vynaxódnictva"
   ],
   [
    "разуменне",
    "understanding",
    "n",
    "razumjénnje"
   ],
   [
    "учасна",
    "on time",
    "adv",
    "učasna"
   ],
   [
    "кепска",
    "badly; it is bad",
    "adv",
    "kiepska"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: праз, з-за, дзякуючы, прывесці да",
   "summary": "Праз + accusative names the cause: Праз кепскае надвор'е самалёт спазніўся. means “Due to bad weather, the plane was late.”",
   "body": [
    "**Праз** + accusative names the cause of something unwelcome: **Праз кепскае надвор'е самалёт спазніўся.** (Due to bad weather, the plane was late.) Before a clause it becomes **праз тое, што**: **Тома пабілі праз тое, што ён размаўляў у школе па-валійску.** (Tom was beaten up for speaking Welsh in school.)",
    "**З-за** does the same job but takes the genitive: снег becomes **з-за снегу** in **Нам сказалі, што з-за снегу мы можам ісці дадому.** (We were told that, due to the snow, we may go home.)",
    "**Дзякуючы** + dative credits a helpful cause, as in **дзякуючы вынаходніцтву колаў** (thanks to the invention of wheels). Do not use it for bad weather or an illness.",
    "Verbs turn the sentence round and start from the cause. **Прывесці да** takes the genitive: **Гэтая прамова прывяла да паразы Тома на выбарах.** (That speech lost Tom the election.) **Выклікаць** takes a direct object: **выклікала рашучыя перамены** (caused drastic changes).",
    "To begin a new sentence with the effect, use **у выніку** (as a result), or continue with **таму**: **Цягнік прыехаў учасна, таму нам зусім не давялося чакаць.** (The train arrived on time, so we didn’t have to wait at all.)"
   ],
   "ex": [
    [
     "Праз кепскае надвор'е самалёт спазніўся.",
     "Praz kiepskaje nadvorje samaliot spazniŭsia. — Due to bad weather, the plane was late."
    ],
    [
     "Нам сказалі, што з-за снегу мы можам ісці дадому.",
     "Nam skazali, što z-za sniehu my možam isci dadomu. — We were told that, due to the snow, we may go home."
    ],
    [
     "Гэтая праблема ўзнікла з-за няправільнага разумення адзін аднаго.",
     "Hetaja prabliema ŭznikla z-za niapraviĺnaha razumiennia adzin adnaho. — This problem arose from a mutual misunderstanding."
    ],
    [
     "Гэтая прамова прывяла да паразы Тома на выбарах.",
     "Hetaja pramova pryviala da parazy Toma na vybarach. — That speech lost Tom the election."
    ],
    [
     "Вынаходніцтва тэлебачання выклікала рашучыя перамены нашага штодзённага жыцця.",
     "Vynachodnictva teliebačannia vyklikala rašučyja pieramieny našaha štodzionnaha žyccia. — The invention of TV caused a drastic change in our daily life."
    ],
    [
     "Цягнік прыехаў учасна, таму нам зусім не давялося чакаць.",
     "Ciahnik pryjechaŭ učasna, tamu nam zusim nie davialosia čakać. — The train arrived on time, so we didn't have to wait at all."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: Due to bad weather, the plane was late. (use праз and кепскае)",
     [
      "Праз кепскае надвор'е самалёт спазніўся.",
      "Самалёт спазніўся праз кепскае надвор'е."
     ]
    ],
    [
     "Put снег in the right form: Нам сказалі, што з-за … мы можам ісці дадому.",
     [
      "снегу",
      "Нам сказалі, што з-за снегу мы можам ісці дадому."
     ]
    ],
    [
     "Put параза in the right form: Гэтая прамова прывяла да … Тома на выбарах.",
     [
      "паразы",
      "Гэтая прамова прывяла да паразы Тома на выбарах."
     ]
    ],
    [
     "Fill in three words, starting with праз: Тома пабілі … ён размаўляў у школе па-валійску.",
     [
      "праз тое, што",
      "Тома пабілі праз тое, што ён размаўляў у школе па-валійску."
     ]
    ],
    [
     "Put вынаходніцтва in the right form: дзякуючы … колаў (thanks to the invention of wheels)",
     [
      "вынаходніцтву",
      "дзякуючы вынаходніцтву колаў"
     ]
    ]
   ],
   "mistake": [
    "Дзякуючы кепскаму надвор'ю самалёт спазніўся.",
    "Праз кепскае надвор'е самалёт спазніўся.",
    "Дзякуючы keeps the idea of thanks; an unwelcome cause needs праз + accusative."
   ]
  },
  "dialogue": {
   "title": "Чаму вы спазніліся?",
   "lines": [
    [
     "A",
     "Чаму вы спазніліся на сустрэчу?",
     "Čamu vy spaznilisia na sustreču? — Why were you late for the meeting?"
    ],
    [
     "B",
     "Самалёт спазніўся праз дрэннае надвор'е.",
     "Samaliot spazniŭsia praz drennaje nadvorje. — The plane was late because of bad weather."
    ],
    [
     "A",
     "А чаму вы нам не сказалі?",
     "A čamu vy nam nie skazali? — And why didn’t you tell us?"
    ],
    [
     "B",
     "Я пакінуў вам паведамленне.",
     "Ja pakinuŭ vam paviedamliennie. — I left you a message."
    ],
    [
     "A",
     "Я нічога не атрымала. У выніку мы чакалі вас дзве гадзіны.",
     "Ja ničoha nie atrymala. U vyniku my čakali vas dzvie hadziny. — I received nothing. As a result, we waited two hours for you."
    ],
    [
     "B",
     "Мне шкада. Гэтая праблема ўзнікла з-за няправільнага разумення адзін аднаго.",
     "Mnie škada. Hetaja prabliema ŭznikla z-za niapraviĺnaha razumiennia adzin adnaho. — I’m sorry. This problem arose from a mutual misunderstanding."
    ],
    [
     "A",
     "Добра. Дзякуючы Тому мы ўжо знайшлі рашэнне.",
     "Dobra. Dziakujučy Tomu my ŭžo znajšli rašennie. — All right. Thanks to Tom we have already found a solution."
    ],
    [
     "B",
     "Тады няма прычыны хвалявацца.",
     "Tady niama pryčyny chvaliavacca. — Then there is no reason to worry."
    ]
   ],
   "qs": [
    {
     "q": "Why was the plane late?",
     "a": [
      "bad weather",
      "because of bad weather"
     ]
    },
    {
     "q": "How long did A wait?",
     "a": [
      "two hours",
      "2 hours"
     ]
    },
    {
     "q": "Who helped to find a solution?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words explaining a day when several things went wrong one after another. Make each cause and its effect clear.",
   "sub": "Uses праз + accusative, дзякуючы + dative and у выніку, and links the sentences into one chain.",
   "use": [
    "праз",
    "дзякуючы",
    "у выніку"
   ],
   "model": [
    "Учора ў мяне быў вельмі цяжкі дзень. Праз кепскае надвор'е самалёт спазніўся на тры гадзіны. У выніку я не прыехаў учасна на важную сустрэчу. Мой калега доўга чакаў мяне ў офісе, бо не атрымаў маё паведамленне. Гэтая праблема ўзнікла праз тое, што я згубіў яго новы нумар тэлефону. Калега быў вельмі злы, і размаўляць з ім было нялёгка. Я расказаў яму, што здарылася, і сказаў, што мне шкада. Дзякуючы гэтаму ён зразумеў, што я не хацеў спазніцца. Потым мы разам знайшлі добрае рашэнне. Мы вырашылі сустрэцца ў панядзелак, і я паеду туды цягніком. Цяпер я ведаю, што трэба тэлефанаваць загадзя і пытацца, ці атрымалі маё паведамленне. Калі людзі добра разумеюць адзін аднаго, у іх менш праблем.",
    "Every sentence grows out of the one before: праз and праз тое, што name the causes; у выніку and дзякуючы гэтаму name what followed."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Чытанне, разуменне, цярпенне: naming actions and qualities",
  "goal": "Turn verbs and adjectives into abstract nouns to speak in general terms.",
  "can": [
   "Use nouns in -нне: чытанне, жаданне",
   "Use nouns in -асць and -ства: верагоднасць, сяброўства",
   "Put the object of the noun in the genitive: чытанне кніг"
  ],
  "words": [
   [
    "чытанне",
    "reading",
    "n",
    "čytánnje"
   ],
   [
    "цярпенне",
    "patience",
    "n",
    "ciarpiennie"
   ],
   [
    "сумленне",
    "conscience",
    "n",
    "sumliennie"
   ],
   [
    "жаданне",
    "wish, desire",
    "n",
    "žadánnje"
   ],
   [
    "меркаванне",
    "opinion",
    "n",
    "mjerkavánnje"
   ],
   [
    "супадзенне",
    "coincidence",
    "n",
    "supadziennie"
   ],
   [
    "каханне",
    "love (romantic)",
    "n",
    "kaxánnje"
   ],
   [
    "сяброўства",
    "friendship",
    "n",
    "sjabrówstva"
   ],
   [
    "храбрасць",
    "courage",
    "n",
    "chrabrasć"
   ],
   [
    "сучаснасць",
    "the present, modern times",
    "n",
    "sučasnasć"
   ],
   [
    "мінуўшчына",
    "the past",
    "n",
    "minúwščyna"
   ],
   [
    "верагоднасць",
    "probability, chance",
    "n",
    "vierahodnasć"
   ],
   [
    "мяжа",
    "limit, border",
    "n",
    "miaža"
   ],
   [
    "шчасце",
    "happiness",
    "n",
    "ščascie"
   ],
   [
    "немагчыма",
    "impossible",
    "adv",
    "niemahčyma"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns in -нне, -асць and -ства",
   "summary": "A noun can name a whole activity: Чытанне робіць мяне шчаслівай. means “Reading makes me happy.”",
   "body": [
    "Many verbs give a neuter noun in **-нне**: чытаць, **чытанне**; жадаць, **жаданне**; разумець, **разуменне**. It can be the subject: **Чытанне робіць мяне шчаслівай.** (Reading makes me happy.) Write two letters н.",
    "What was the object of the verb goes into the genitive: чытаць кнігі becomes **чытанне кніг**, as in **Я не маю часу на чытанне кніг.** (I have no time to read books.)",
    "These nouns decline: nominative **разуменне**, genitive **разумення**. One sentence shows both: **Разуменне сучаснасці немагчыма без добрага разумення мінуўшчыны.** (The understanding of the present is impossible without a good understanding of the past.)",
    "Qualities often end in **-асць** and are feminine: **Ёсць вялікая верагоднасць, што ён пераможа.** (There is a good chance that he will win.) Relations may end in **-ства**, as in **Час, што змацняе сяброўства, аслабляе каханне.** (Time, which strengthens friendship, weakens love.)"
   ],
   "ex": [
    [
     "Чытанне робіць мяне шчаслівай.",
     "Čytannie robić mianie ščaslivaj. — Reading makes me happy."
    ],
    [
     "Я не маю часу на чытанне кніг.",
     "Ja nie maju času na čytannie knih. — I have no time to read books."
    ],
    [
     "Разуменне сучаснасці немагчыма без добрага разумення мінуўшчыны.",
     "Razumiennie sučasnasci niemahčyma biez dobraha razumiennia minuŭščyny. — The understanding of the present is impossible without a good understanding of the past."
    ],
    [
     "Чыстае сумленне — найлепшая падушка.",
     "Čystaje sumliennie – najliepšaja paduška. — A clear conscience is the best pillow."
    ],
    [
     "Ёсць вялікая верагоднасць, што ён пераможа.",
     "Josć vialikaja vierahodnasć, što jon pieramoža. — There is a good chance that he will win."
    ],
    [
     "Час, што змацняе сяброўства, аслабляе каханне.",
     "Čas, što zmacniaje siabroŭstva, aslabliaje kachannie. — Time, which strengthens friendship, weakens love."
    ]
   ],
   "drills": [
    [
     "A woman says: Reading makes me happy.",
     [
      "Чытанне робіць мяне шчаслівай."
     ]
    ],
    [
     "Say in Belarusian: Patience has its limits. (literally “has its limit”; use мае)",
     [
      "Цярпенне мае сваю мяжу."
     ]
    ],
    [
     "Say in Belarusian: I have no time to read books. (use маю and a noun in -нне)",
     [
      "Я не маю часу на чытанне кніг."
     ]
    ],
    [
     "Put разуменне in the right form: без добрага … мінуўшчыны",
     [
      "разумення",
      "без добрага разумення мінуўшчыны"
     ]
    ],
    [
     "Tell a friend: Don’t confuse desire with love. (start with Не блытай)",
     [
      "Не блытай жаданне з каханнем."
     ]
    ],
    [
     "Exclaim: What a strange coincidence!",
     [
      "Якое дзіўнае супадзенне!"
     ]
    ]
   ],
   "mistake": [
    "Чытане робіць мяне шчаслівай.",
    "Чытанне робіць мяне шчаслівай.",
    "These nouns are written with a double н between vowels: чытанне, жаданне, каханне."
   ]
  },
  "dialogue": {
   "title": "Ці маеш ты час на чытанне?",
   "lines": [
    [
     "A",
     "Ты зноў чытаеш?",
     "Ty znoŭ čytaješ? — Are you reading again?"
    ],
    [
     "B",
     "Так. Чытанне робіць мяне шчаслівай.",
     "Tak. Čytannie robić mianie ščaslivaj. — Yes. Reading makes me happy."
    ],
    [
     "A",
     "А я не маю часу на чытанне кніг.",
     "A ja nie maju času na čytannie knih. — But I have no time to read books."
    ],
    [
     "B",
     "Час ёсць заўсёды. Патрэбна толькі жаданне.",
     "Čas josć zaŭsiody. Patrebna toĺki žadannie. — There is always time. You only need the desire."
    ],
    [
     "A",
     "Магчыма. А пра што твая кніга?",
     "Mahčyma. A pra što tvaja kniha? — Perhaps. And what is your book about?"
    ],
    [
     "B",
     "Пра каханне і сяброўства.",
     "Pra kachannie i siabroŭstva. — About love and friendship."
    ],
    [
     "A",
     "Якое дзіўнае супадзенне! Учора я бачыў такі фільм.",
     "Jakoje dziŭnaje supadziennie! Učora ja bačyŭ taki fiĺm. — What a strange coincidence! Yesterday I saw a film like that."
    ],
    [
     "B",
     "Тады мне цікава пачуць тваё меркаванне.",
     "Tady mnie cikava pačuć tvajo mierkavannie. — Then I’d be interested to hear your opinion."
    ]
   ],
   "qs": [
    {
     "q": "What makes B happy?",
     "a": [
      "reading"
     ]
    },
    {
     "q": "What is B’s book about?",
     "a": [
      "love and friendship"
     ]
    }
   ]
  },
  "text": {
   "title": "Навошта чытаць пра мінулае?",
   "kind": "Opinion",
   "paras": [
    [
     "Многія людзі кажуць, што не маюць часу на чытанне кніг. На маю думку, гэта не зусім так. Калі ёсць жаданне, ёсць і час.",
     "Mnohija liudzi kažuć, što nie majuć času na čytannie knih. Na maju dumku, heta nie zusim tak. Kali josć žadannie, josć i čas. — Many people say that they have no time to read books. In my opinion, that is not quite so. Where there is a desire, there is time."
    ],
    [
     "Разуменне сучаснасці немагчыма без добрага разумення мінуўшчыны. Кнігі пра гісторыю дапамагаюць нам зразумець, чаму людзі робяць тыя ж самыя памылкі.",
     "Razumiennie sučasnasci niemahčyma biez dobraha razumiennia minuŭščyny. Knihi pra historyju dapamahajuć nam zrazumieć, čamu liudzi robiać tyja ž samyja pamylki. — The understanding of the present is impossible without a good understanding of the past. Books about history help us understand why people make the same mistakes."
    ],
    [
     "Вядома, такія кнігі не заўсёды простыя, а цярпенне мае сваю мяжу. Але добрая кніга і вольны вечар — гэта сапраўднае шчасце.",
     "Viadoma, takija knihi nie zaŭsiody prostyja, a ciarpiennie maje svaju miažu. Alie dobraja kniha i voĺny viečar – heta sapraŭdnaje ščascie. — Of course, such books are not always simple, and patience has its limits. But a good book and a free evening are real happiness."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer say you need in order to have time?",
     "a": [
      "desire",
      "the desire to read",
      "wanting to read",
      "a desire"
     ]
    },
    {
     "q": "What can’t we understand the present without?",
     "a": [
      "understanding the past",
      "the past",
      "a good understanding of the past"
     ]
    },
    {
     "q": "What do books about history help to explain?",
     "a": [
      "why people make the same mistakes",
      "why people repeat mistakes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Як гэта робіцца? Processes and procedures",
  "goal": "Describe how something is made or done without naming who does it.",
  "can": [
   "Describe a process with verbs in -цца: выкарыстоўваецца, праводзіцца",
   "Use a plural verb without a subject: Тома абшукалі",
   "Give a step with неабходна or патрэбна + infinitive"
  ],
  "words": [
   [
    "выкарыстоўвацца",
    "to be used",
    "v",
    "vykarystoŭvacca"
   ],
   [
    "праводзіцца",
    "to be carried out, to be held",
    "v",
    "pravodzicca"
   ],
   [
    "патрабуецца",
    "is required",
    "v",
    "patrabujecca"
   ],
   [
    "робіцца",
    "is done; becomes",
    "v",
    "robicca"
   ],
   [
    "у якасці",
    "as, in the capacity of",
    "phrase",
    "u jakasci"
   ],
   [
    "пры дапамозе",
    "with the help of, by means of",
    "phrase",
    "pry dapamozie"
   ],
   [
    "дазвол",
    "permit, permission",
    "n",
    "dazvól"
   ],
   [
    "працэдура",
    "procedure",
    "n",
    "pracedura"
   ],
   [
    "дакумент",
    "document",
    "n",
    "dakumient"
   ],
   [
    "запаўняць",
    "to fill in",
    "v",
    "zapawnjácʹ"
   ],
   [
    "заказваць",
    "to order, to book",
    "v",
    "zakazvać"
   ],
   [
    "перакласці",
    "to translate",
    "v",
    "pieraklasci"
   ],
   [
    "тэкст",
    "text",
    "n",
    "tekst"
   ],
   [
    "бензін",
    "petrol",
    "n",
    "bienzin"
   ],
   [
    "паліва",
    "fuel",
    "n",
    "páliva"
   ],
   [
    "неабходна",
    "it is necessary",
    "adv",
    "nieabchodna"
   ]
  ],
  "grammar": {
   "title": "Processes without an agent: -цца, абшукалі, неабходна",
   "summary": "A verb in -цца describes what is done: Бензін выкарыстоўваецца ў якасці паліва. means “Gasoline is used for fuel.”",
   "body": [
    "For a regular process, make the thing the subject and use an imperfective verb in **-цца**: **Бензін выкарыстоўваецца ў якасці паліва.** (Gasoline is used for fuel.) After **у якасці** the noun is in the genitive.",
    "The rules followed go after **у адпаведнасці з** + instrumental: **Уся гэтая працэдура праводзіцца ў строгай адпаведнасці з выбарчым правам Францыі.** (This whole procedure is carried out in strict accordance with French electoral law.) The means goes after **пры дапамозе** + genitive: **пры дапамозе камп'ютараў** (with the help of computers).",
    "For a single act by unnamed people, use a past plural verb with no subject: **Тома абшукалі.** (Tom was searched.) The person stays in the accusative. With a preposition nothing changes: **На пытанне адказалі.** (The question was answered.)",
    "Instructions use **неабходна** or **патрэбна** + infinitive, and the object stays in the accusative: **Патрэбна перакласці тэкст на беларускую мову.** (The text needs to be translated into Belarusian.)"
   ],
   "ex": [
    [
     "Бензін выкарыстоўваецца ў якасці паліва.",
     "Bienzin vykarystoŭvajecca ŭ jakasci paliva. — Gasoline is used for fuel."
    ],
    [
     "Уся гэтая працэдура праводзіцца ў строгай адпаведнасці з выбарчым правам Францыі.",
     "Usia hetaja pracedura pravodzicca ŭ strohaj adpaviednasci z vybarčym pravam Francyi. — This whole procedure is carried out in strict accordance with French electoral law."
    ],
    [
     "Тома абшукалі.",
     "Toma abšukali. — Tom was searched."
    ],
    [
     "На пытанне адказалі.",
     "Na pytannie adkazali. — The question was answered."
    ],
    [
     "Патрэбна перакласці тэкст на беларускую мову.",
     "Patrebna pieraklasci tekst na bielaruskuju movu. — The text needs to be translated into Belarusian."
    ],
    [
     "Дазволы неабходна заказваць загадзя. На тое, каб правесці ноч у Сірэне, патрабуецца адпаведны дазвол.",
     "Dazvoly nieabchodna zakazvać zahadzia. Na toje, kab praviesci noč u Sirenie, patrabujecca adpaviedny dazvol. — Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: Gasoline is used for fuel. (use у якасці)",
     [
      "Бензін выкарыстоўваецца ў якасці паліва."
     ]
    ],
    [
     "Say in Belarusian: Tom was searched. (one verb, no subject)",
     [
      "Тома абшукалі."
     ]
    ],
    [
     "Say in Belarusian: The question was answered. (no subject)",
     [
      "На пытанне адказалі."
     ]
    ],
    [
     "Say in Belarusian: The text needs to be translated into Belarusian. (start with Патрэбна)",
     [
      "Патрэбна перакласці тэкст на беларускую мову."
     ]
    ],
    [
     "Say in Belarusian: Permits must be reserved in advance. (use неабходна and заказваць)",
     [
      "Дазволы неабходна заказваць загадзя.",
      "Неабходна заказваць дазволы загадзя."
     ]
    ]
   ],
   "mistake": [
    "Том абшукалі.",
    "Тома абшукалі.",
    "The unnamed people are the subject, so Tom is the object and takes the accusative: Тома."
   ]
  },
  "dialogue": {
   "title": "Патрабуецца дазвол",
   "lines": [
    [
     "A",
     "Добры дзень! Ці можна правесці ноч у парку?",
     "Dobry dzień! Ci možna praviesci noč u parku? — Hello! Is it possible to spend the night in the park?"
    ],
    [
     "B",
     "Так, але на гэта патрабуецца дазвол.",
     "Tak, alie na heta patrabujecca dazvol. — Yes, but a permit is required for that."
    ],
    [
     "A",
     "А як гэта робіцца?",
     "A jak heta robicca? — And how is it done?"
    ],
    [
     "B",
     "Спачатку неабходна запоўніць дакументы.",
     "Spačatku nieabchodna zapoŭnić dakumienty. — First the documents have to be filled in."
    ],
    [
     "A",
     "Ці можна гэта зрабіць пры дапамозе тэлефона?",
     "Ci možna heta zrabić pry dapamozie teliefona? — Can that be done with a phone?"
    ],
    [
     "B",
     "Так, на нашым сайце. Дазволы неабходна заказваць загадзя.",
     "Tak, na našym sajcie. Dazvoly nieabchodna zakazvać zahadzia. — Yes, on our website. Permits must be reserved in advance."
    ],
    [
     "A",
     "Ці патрэбна перакласці дакументы на беларускую мову?",
     "Ci patrebna pieraklasci dakumienty na bielaruskuju movu? — Do the documents need to be translated into Belarusian?"
    ],
    [
     "B",
     "Не, гэта не патрабуецца.",
     "Nie, heta nie patrabujecca. — No, that is not required."
    ]
   ],
   "qs": [
    {
     "q": "What is required to spend the night in the park?",
     "a": [
      "a permit",
      "permit",
      "permission"
     ]
    },
    {
     "q": "When must permits be booked?",
     "a": [
      "in advance",
      "beforehand"
     ]
    },
    {
     "q": "Must the documents be translated?",
     "a": [
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Значна павялічылася колькасць: data and trends",
  "goal": "Describe figures, approximate amounts and changes precisely.",
  "can": [
   "Describe growth with вырасці на / у … разоў",
   "Give approximate figures with каля, прыблізна, больш за, звыш",
   "Compare with у параўнанні з + instrumental"
  ],
  "words": [
   [
    "колькасць",
    "quantity, number",
    "n",
    "koĺkasć"
   ],
   [
    "узровень",
    "level",
    "n",
    "uzróvjenʹ"
   ],
   [
    "аб'ём",
    "volume, size",
    "n",
    "abʺjóm"
   ],
   [
    "цана",
    "price",
    "n",
    "caná"
   ],
   [
    "насельніцтва",
    "population",
    "n",
    "nasjélʹnictva"
   ],
   [
    "вытворчасць",
    "production",
    "n",
    "vytvórčascʹ"
   ],
   [
    "лічба",
    "figure, number",
    "n",
    "ličba"
   ],
   [
    "працэнты",
    "per cent; interest",
    "n",
    "pracenty"
   ],
   [
    "складаць",
    "to amount to; to make up",
    "v",
    "skladácʹ"
   ],
   [
    "знізіць",
    "to lower, to reduce",
    "v",
    "znizić"
   ],
   [
    "прыблізна",
    "approximately",
    "adv",
    "pryblízna"
   ],
   [
    "звыш",
    "over, more than",
    "prep",
    "zvyš"
   ],
   [
    "значна",
    "considerably",
    "adv",
    "znáčna"
   ],
   [
    "цягам",
    "during, over (a period)",
    "prep",
    "ciaham"
   ],
   [
    "у параўнанні з",
    "in comparison with",
    "phrase",
    "u paraŭnanni z"
   ],
   [
    "тавары",
    "goods",
    "n",
    "tavary"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: вырас у 90 разоў, каля 17 дзён",
   "summary": "У + number + разоў says how many times something grew: У 90 разоў вырас з тых часоў аб'ём эканомікі Кітая. means “Since then, China’s economic size has grown by 90 times.”",
   "body": [
    "A multiple takes **у** + number + **разоў**: **У 90 разоў вырас з тых часоў аб'ём эканомікі Кітая.** (Since then, China’s economic size has grown by 90 times.) With two, say **у два разы**. A difference takes **на**: на пяць працэнтаў (by five per cent).",
    "The noun **колькасць** is feminine singular, so the verb is too, even when many things are meant: **значна павялічылася колькасць месцаў** (the number of places has grown considerably). What is counted stands in the genitive plural: месцаў.",
    "Approximate figures come in several ways. **Каля** and **звыш** take the genitive: **каля 17 дзён**. **Прыблізна** and **прыкладна** are adverbs and change nothing: **прыблізна ў 9400 дамах**. **Больш за** and **менш за** take the accusative: **крыху менш за 40 000 чалавек**.",
    "A cause can be the subject of **знізіць** (to lower): **Масавая вытворчасць знізіла цэны на мноства тавараў.** (Mass production reduced the price of many goods.) Note **цана на** + accusative for “the price of”."
   ],
   "ex": [
    [
     "У 90 разоў вырас з тых часоў аб'ём эканомікі Кітая.",
     "U 90 razoŭ vyras z tych časoŭ abjom ekanomiki Kitaja. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "Цягам апошніх 20 гадоў у Шарлаце значна павялічылася колькасць месцаў, дзе можна бавіць час разам з дзецьмі.",
     "Ciaham apošnich 20 hadoŭ u Šarlacie značna pavialičylasia koĺkasć miescaŭ, dzie možna bavić čas razam z dziećmi. — Over the past 20 years, the number of places in Charlotte where you can spend time with children has grown considerably."
    ],
    [
     "Масавая вытворчасць знізіла цэны на мноства тавараў.",
     "Masavaja vytvorčasć znizila ceny na mnostva tavaraŭ. — Mass production reduced the price of many goods."
    ],
    [
     "Кожнае з гэтых качаванняў ці маршаў працягваецца каля 17 дзён.",
     "Kožnaje z hetych kačavanniaŭ ci maršaŭ praciahvajecca kalia 17 dzion. — Each of these nomadic rampages or marches lasts for approximately 17 days."
    ],
    [
     "Апія — гэта сталіца Самоа. Горад, у якім пражывае крыху менш за 40 000 чалавек, размяшчаецца на востраве Уполу.",
     "Apija – heta stalica Samoa. Horad, u jakim pražyvaje krychu mienš za 40 000 čalaviek, razmiaščajecca na vostravie Upolu. — Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "Паведамляецца, што прыблізна ў 9400 дамах рэгіёна няма вады, а электрычнасць адсутнічае прыкладна ў 100 дамах.",
     "Paviedamliajecca, što pryblizna ŭ 9400 damach rehijona niama vady, a eliektryčnasć adsutničaje prykladna ŭ 100 damach. — It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: Mass production reduced the price of many goods. (use цэны на мноства)",
     [
      "Масавая вытворчасць знізіла цэны на мноства тавараў."
     ]
    ],
    [
     "Ask: What is the population of India? (start with Якая колькасць)",
     [
      "Якая колькасць насельніцтва Індыі?"
     ]
    ],
    [
     "Put дзень in the right form: каля 17 …",
     [
      "дзён",
      "каля 17 дзён"
     ]
    ],
    [
     "Put павялічыцца in the past: Значна … колькасць месцаў.",
     [
      "павялічылася",
      "Значна павялічылася колькасць месцаў."
     ]
    ],
    [
     "Say “twice” as a multiple (three words, starting with у)",
     [
      "у два разы"
     ]
    ]
   ],
   "mistake": [
    "Значна павялічыліся колькасць месцаў.",
    "Значна павялічылася колькасць месцаў.",
    "The verb agrees with колькасць (feminine singular), not with the places counted."
   ]
  },
  "dialogue": {
   "title": "Лічбы за год",
   "lines": [
    [
     "A",
     "Вы ўжо чыталі справаздачу?",
     "Vy ŭžo čytali spravazdaču? — Have you read the report yet?"
    ],
    [
     "B",
     "Так. Колькасць кліентаў значна павялічылася.",
     "Tak. Koĺkasć klijentaŭ značna pavialičylasia. — Yes. The number of clients has grown considerably."
    ],
    [
     "A",
     "А якія лічбы?",
     "A jakija ličby? — And what are the figures?"
    ],
    [
     "B",
     "Раней у нас было каля трох тысяч кліентаў, а цяпер — звыш пяці тысяч.",
     "Raniej u nas bylo kalia troch tysiač klijentaŭ, a ciapier – zvyš piaci tysiač. — We used to have about three thousand clients, and now we have over five thousand."
    ],
    [
     "A",
     "А цэны?",
     "A ceny? — And prices?"
    ],
    [
     "B",
     "Цэны нам давялося знізіць на пяць працэнтаў.",
     "Ceny nam davialosia znizić na piać pracentaŭ. — We had to lower prices by five per cent."
    ],
    [
     "A",
     "Ці не занадта гэта многа?",
     "Ci nie zanadta heta mnoha? — Isn’t that too much?"
    ],
    [
     "B",
     "Не. У параўнанні з мінулым годам мы прадалі значна больш.",
     "Nie. U paraŭnanni z minulym hodam my pradali značna boĺš. — No. Compared with last year we sold considerably more."
    ]
   ],
   "qs": [
    {
     "q": "How many clients are there now?",
     "a": [
      "over five thousand",
      "more than five thousand",
      "over 5000"
     ]
    },
    {
     "q": "By how much did they lower prices?",
     "a": [
      "five per cent",
      "5%",
      "by five percent",
      "5 percent"
     ]
    }
   ]
  },
  "text": {
   "title": "Наша бібліятэка ў лічбах",
   "kind": "Article",
   "paras": [
    [
     "Цягам апошніх дзесяці гадоў у нашай бібліятэцы значна павялічылася колькасць наведвальнікаў. Раней сюды прыходзілі прыблізна дзве тысячы чалавек у год, а цяпер іх звыш чатырох тысяч. Гэта значыць, што лічба вырасла ў два разы.",
     "Ciaham apošnich dziesiaci hadoŭ u našaj biblijatecy značna pavialičylasia koĺkasć naviedvaĺnikaŭ. Raniej siudy prychodzili pryblizna dzvie tysiačy čalaviek u hod, a ciapier ich zvyš čatyroch tysiač. Heta značyć, što ličba vyrasla ŭ dva razy. — Over the past ten years the number of visitors to our library has grown considerably. Approximately two thousand people a year used to come here, and now there are over four thousand. That means the figure has doubled."
    ],
    [
     "Кнігі на беларускай мове складаюць каля трыццаці працэнтаў ад агульнай колькасці. Гэта на пяць працэнтаў больш, чым было раней.",
     "Knihi na bielaruskaj movie skladajuć kalia tryccaci pracentaŭ ad ahuĺnaj koĺkasci. Heta na piać pracentaŭ boĺš, čym bylo raniej. — Books in Belarusian make up about thirty per cent of the total. That is five per cent more than before."
    ],
    [
     "Аднак не ўсе лічбы добрыя. Цягам таго ж часу выраслі цэны на кнігі, таму бібліятэка не можа купляць іх так шмат, як раней. У выніку колькасць новых кніг зменшылася амаль на дзесяць працэнтаў.",
     "Adnak nie ŭsie ličby dobryja. Ciaham taho ž času vyrasli ceny na knihi, tamu biblijateka nie moža kupliać ich tak šmat, jak raniej. U vyniku koĺkasć novych knih zmienšylasia amaĺ na dziesiać pracentaŭ. — However, not all the figures are good. Over the same time the price of books has risen, so the library cannot buy as many of them as before. As a result, the number of new books has fallen by almost ten per cent."
    ]
   ],
   "qs": [
    {
     "q": "How many visitors a year come now?",
     "a": [
      "over four thousand",
      "more than four thousand",
      "over 4000"
     ]
    },
    {
     "q": "What share of the books is in Belarusian?",
     "a": [
      "about thirty per cent",
      "about 30%",
      "30%",
      "thirty percent"
     ]
    },
    {
     "q": "Why does the library buy fewer books?",
     "a": [
      "prices have risen",
      "higher prices",
      "book prices rose",
      "because prices rose"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Згаданы, апошні, тое ж самае: cohesion",
  "goal": "Refer back to people, things and whole ideas without repeating them.",
  "can": [
   "Point back with згаданы, папярэдні and адпаведны",
   "Use апошні for “the latter”",
   "Leave out a repeated noun: Мы замовілі ружовы, а атрымалі сіні"
  ],
  "words": [
   [
    "згаданы",
    "mentioned, this (already named)",
    "adj",
    "zhadany"
   ],
   [
    "апошні",
    "last; the latter",
    "adj",
    "apóšni"
   ],
   [
    "папярэдні",
    "previous, preceding",
    "adj",
    "papjarédni"
   ],
   [
    "адпаведны",
    "corresponding, appropriate",
    "adj",
    "adpavjédny"
   ],
   [
    "тое ж самае",
    "the same thing",
    "phrase",
    "toje ž samaje"
   ],
   [
    "абодва",
    "both (masculine and neuter)",
    "adj",
    "abódva"
   ],
   [
    "абедзве",
    "both (feminine)",
    "adj",
    "abiedzvie"
   ],
   [
    "з гэтай прычыны",
    "for this reason",
    "phrase",
    "z hetaj pryčyny"
   ],
   [
    "абысціся",
    "to cost; to manage, to do without",
    "v",
    "abyscísja"
   ],
   [
    "плата",
    "charge, fee",
    "n",
    "plata"
   ],
   [
    "пасажыры",
    "passengers",
    "n",
    "pasažyry"
   ],
   [
    "дадатковы",
    "additional",
    "adj",
    "dadatkovy"
   ],
   [
    "ружовы",
    "pink",
    "adj",
    "ružóvy"
   ],
   [
    "сіні",
    "blue",
    "adj",
    "síni"
   ],
   [
    "частка",
    "part",
    "n",
    "částka"
   ],
   [
    "памылка",
    "mistake",
    "n",
    "pamylka"
   ]
  ],
  "grammar": {
   "title": "Referring back: згаданы, апошні, тое ж самае, ellipsis",
   "summary": "A repeated noun can simply be left out: Мы замовілі ружовы, а атрымалі сіні. means “We ordered pink, but we received blue.”",
   "body": [
    "When the noun is clear, leave it out and keep the adjective in the form the noun would need: **Мы замовілі ружовы, а атрымалі сіні.** (We ordered pink, but we received blue.) Both adjectives are masculine accusative because the missing noun is.",
    "**Абодва** (masculine, neuter) and **абедзве** (feminine) pick up two things already named: **Я прачытаў абедзве гэтыя кнігі.** (I’ve read both these books.) **Тое ж самае** replaces a whole action: **Вы павінны былі зрабіць тое ж самае.** (You should’ve done the same.)",
    "In formal writing **згаданы** means “the one just mentioned” and agrees with its noun: **Хоць згаданае слова і ўжываецца сярод карэннага насельніцтва Грэнландыі, з боку іншаземцаў гэта не вітаецца.** (While the word mentioned is used by Greenlandic Natives, its use by foreigners is not welcomed.) Here **гэта** then refers to the whole idea of using the word.",
    "**Апошні** can mean “the latter”, that is, the thing named last. In the sentence about the Dominican Republic, **займаючы ўсходнюю частку апошняга** means “occupying the eastern part of the latter”: the island. The ending of апошняга is masculine, like востраў.",
    "**З гэтай прычыны** (for this reason) picks up a whole sentence as a cause: **З гэтай прычыны згаданая опцыя можа абысціся вам даражэй, чым трэба.** (For this reason the option mentioned may cost you more than necessary.)"
   ],
   "ex": [
    [
     "Мы замовілі ружовы, а атрымалі сіні.",
     "My zamovili ružovy, a atrymali sini. — We ordered pink, but we received blue."
    ],
    [
     "Я прачытаў абедзве гэтыя кнігі.",
     "Ja pračytaŭ abiedzvie hetyja knihi. — I've read both these books."
    ],
    [
     "Вы павінны былі зрабіць тое ж самае.",
     "Vy pavinny byli zrabić toje ž samaje. — You should've done the same."
    ],
    [
     "Хоць згаданае слова і ўжываецца сярод карэннага насельніцтва Грэнландыі, з боку іншаземцаў гэта не вітаецца.",
     "Choć zhadanaje slova i ŭžyvajecca siarod karennaha nasieĺnictva Hrenlandyi, z boku inšaziemcaŭ heta nie vitajecca. — While the word mentioned is used by Greenlandic Natives, its use by foreigners is not welcomed."
    ],
    [
     "Калі пасажыраў больш за 2, спаганяецца дадатковая плата. З гэтай прычыны згаданая опцыя можа абысціся вам даражэй, чым трэба.",
     "Kali pasažyraŭ boĺš za 2, spahaniajecca dadatkovaja plata. Z hetaj pryčyny zhadanaja opcyja moža abyscisia vam daražej, čym treba. — There is a surcharge for having more than 2 passengers, so this option might be more expensive than necessary."
    ],
    [
     "Дамініканская Рэспубліка (якая па-іспанску завецца República Dominicana) належыць да краін Карыбскага рэгіёну. Разам з Гаіці яна знаходзіцца на востраве Эспаньёла, займаючы ўсходнюю частку апошняга.",
     "Daminikanskaja Respublika (jakaja pa-ispansku zaviecca República Dominicana) naliežyć da krain Karybskaha rehijonu. Razam z Haici jana znachodzicca na vostravie Espańjola, zajmajučy ŭschodniuju častku apošniaha. — The Dominican Republic (Spanish: República Dominicana) is a Caribbean country that occupies the eastern half of the island of Hispaniola, which it shares with Haiti."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: We ordered pink, but we received blue. (no noun)",
     [
      "Мы замовілі ружовы, а атрымалі сіні."
     ]
    ],
    [
     "A man says: I’ve read both these books. (both = абодва or абедзве?)",
     [
      "Я прачытаў абедзве гэтыя кнігі.",
      "Я прачытаў абедзве кнігі."
     ]
    ],
    [
     "Say politely: You should’ve done the same. (start with Вы павінны былі)",
     [
      "Вы павінны былі зрабіць тое ж самае."
     ]
    ],
    [
     "Put згаданы in the right form: Хоць … слова і ўжываецца, гэта не вітаецца.",
     [
      "згаданае",
      "Хоць згаданае слова і ўжываецца, гэта не вітаецца."
     ]
    ],
    [
     "Write “for this reason” (three words).",
     [
      "з гэтай прычыны"
     ]
    ]
   ],
   "mistake": [
    "Я прачытаў абодва гэтыя кнігі.",
    "Я прачытаў абедзве гэтыя кнігі.",
    "Кніга is feminine, so “both” is абедзве."
   ]
  },
  "dialogue": {
   "title": "Два тэксты",
   "lines": [
    [
     "A",
     "Вы чыталі абодва тэксты?",
     "Vy čytali abodva teksty? — Have you read both texts?"
    ],
    [
     "B",
     "Так. Першы добры, а ў другім ёсць памылкі.",
     "Tak. Pieršy dobry, a ŭ druhim josć pamylki. — Yes. The first is good, but there are mistakes in the second."
    ],
    [
     "A",
     "Якія памылкі?",
     "Jakija pamylki? — What mistakes?"
    ],
    [
     "B",
     "Тыя ж самыя, што і ў папярэднім перакладзе.",
     "Tyja ž samyja, što i ŭ papiarednim pierakladzie. — The same ones as in the previous translation."
    ],
    [
     "A",
     "Што Вы тады зрабілі?",
     "Što Vy tady zrabili? — What did you do then?"
    ],
    [
     "B",
     "Я пераклаў тэкст яшчэ раз.",
     "Ja pieraklaŭ tekst jašče raz. — I translated the text once more."
    ],
    [
     "A",
     "Зрабіце, калі ласка, тое ж самае.",
     "Zrabicie, kali laska, toje ž samaje. — Please do the same."
    ],
    [
     "B",
     "Добра, але з гэтай прычыны мне трэба больш часу.",
     "Dobra, alie z hetaj pryčyny mnie treba boĺš času. — All right, but for this reason I need more time."
    ]
   ],
   "qs": [
    {
     "q": "Which text has mistakes?",
     "a": [
      "the second",
      "the second one",
      "second"
     ]
    },
    {
     "q": "What will B do again?",
     "a": [
      "translate the text",
      "translate the text again",
      "translate it again"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Прашу вярнуць грошы: formal complaints",
  "goal": "Write and answer a formal complaint in a firm and polite register.",
  "can": [
   "Complain with скардзіцца на + accusative",
   "Make a formal demand with прашу + infinitive",
   "Soften a request with я б жадаў and close a letter with З павагай"
  ],
  "words": [
   [
    "скаргі",
    "complaints",
    "n",
    "skarhi"
   ],
   [
    "скардзіцца",
    "to complain",
    "v",
    "skardzicca"
   ],
   [
    "звярнуцца",
    "to turn to, to apply to",
    "v",
    "zvjarnúcca"
   ],
   [
    "звязацца",
    "to get in touch",
    "v",
    "zviazacca"
   ],
   [
    "рахунак",
    "account; bill",
    "n",
    "raxúnak"
   ],
   [
    "якасць",
    "quality",
    "n",
    "jákascʹ"
   ],
   [
    "паслуга",
    "service",
    "n",
    "paslúha"
   ],
   [
    "гарантыя",
    "guarantee",
    "n",
    "harantyja"
   ],
   [
    "гадзіннік",
    "clock, watch",
    "n",
    "hadzínnik"
   ],
   [
    "адрамантаваць",
    "to repair",
    "v",
    "adramantavać"
   ],
   [
    "абмяняць",
    "to exchange",
    "v",
    "abmianiać"
   ],
   [
    "вярнуць",
    "to return, to give back",
    "v",
    "vjarnúcʹ"
   ],
   [
    "тэрмін",
    "deadline, term",
    "n",
    "términ"
   ],
   [
    "копія",
    "copy",
    "n",
    "kópija"
   ],
   [
    "прашу",
    "I ask, I request",
    "v",
    "prašu"
   ],
   [
    "з павагай",
    "respectfully, yours sincerely",
    "phrase",
    "z pavahaj"
   ]
  ],
  "grammar": {
   "title": "Formal complaints: скардзіцца на, прашу, звяжуся з Вамі",
   "summary": "A formal reply promises contact with Вы: Я яшчэ звяжуся з Вамі па гэтым пытанні. means “I will get in touch with you again about this matter.”",
   "body": [
    "**Скардзіцца на** takes the accusative: **Том часта скардзіцца на сваіх суседзяў.** (Tom often complains about his neighbours.) A complaint comes **ад** + genitive: **Мы атрымалі скаргі ад аднаго з брусэльскіх удзельнікаў.** (We received complaints from one of the Brussels participants.)",
    "The register decides the verb. **Я хачу закрыць свой рахунак.** (I want to close my account.) states a plain wish. **Я б жадаў адкрыць рахунак.** (I’d like to open an account.) is polite; a woman says жадала.",
    "In a letter the direct formal request is **прашу** + perfective infinitive, with no “please”: прашу абмяняць (please exchange), **прашу Вас адказаць** (please reply). It is firm but correct.",
    "The answer keeps its distance too: **звязацца з** + instrumental, and **па гэтым пытанні** for “about this matter”: **Я яшчэ звяжуся з Вамі па гэтым пытанні.** (I will get in touch with you again about this matter.) Write Вы with a capital to one person, and close with **З павагай**."
   ],
   "ex": [
    [
     "Том часта скардзіцца на сваіх суседзяў.",
     "Tom časta skardzicca na svaich susiedziaŭ. — Tom often complains about his neighbors."
    ],
    [
     "Мы атрымалі скаргі ад аднаго з брусэльскіх удзельнікаў.",
     "My atrymali skarhi ad adnaho z bruseĺskich udzieĺnikaŭ. — We received complaints from one of the Brussels participants."
    ],
    [
     "Я хачу закрыць свой рахунак.",
     "Ja chaču zakryć svoj rachunak. — I want to close my account."
    ],
    [
     "Я б жадаў адкрыць рахунак.",
     "Ja b žadaŭ adkryć rachunak. — I'd like to open an account."
    ],
    [
     "Я яшчэ звяжуся з Вамі па гэтым пытанні.",
     "Ja jašče zviažusia z Vami pa hetym pytanni. — I will get in touch with you again about this matter."
    ],
    [
     "Дзе я магу адрамантаваць гадзіннік?",
     "Dzie ja mahu adramantavać hadzinnik? — Where can I have my watch repaired?"
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: Tom often complains about his neighbours.",
     [
      "Том часта скардзіцца на сваіх суседзяў."
     ]
    ],
    [
     "A man at a bank says politely: I’d like to open an account. (use жадаў)",
     [
      "Я б жадаў адкрыць рахунак.",
      "Я жадаў бы адкрыць рахунак."
     ]
    ],
    [
     "Write to a customer: I will get in touch with you again about this matter. (use яшчэ)",
     [
      "Я яшчэ звяжуся з Вамі па гэтым пытанні."
     ]
    ],
    [
     "Say plainly: I want to close my account.",
     [
      "Я хачу закрыць свой рахунак."
     ]
    ],
    [
     "Ask: Where can I have my watch repaired? (use я магу)",
     [
      "Дзе я магу адрамантаваць гадзіннік?"
     ]
    ]
   ],
   "mistake": [
    "Том часта скардзіцца пра сваіх суседзяў.",
    "Том часта скардзіцца на сваіх суседзяў.",
    "You complain “on” someone in Belarusian: скардзіцца на + accusative, not пра."
   ]
  },
  "dialogue": {
   "title": "У краме",
   "lines": [
    [
     "A",
     "Добры дзень! Я б жадаў вярнуць гэты гадзіннік.",
     "Dobry dzień! Ja b žadaŭ viarnuć hety hadzinnik. — Hello! I’d like to return this watch."
    ],
    [
     "B",
     "Добры дзень! А ў чым праблема?",
     "Dobry dzień! A ŭ čym prabliema? — Hello! And what is the problem?"
    ],
    [
     "A",
     "Ён не працуе, хоць я купіў яго два тыдні таму.",
     "Jon nie pracuje, choć ja kupiŭ jaho dva tydni tamu. — It doesn’t work, although I bought it two weeks ago."
    ],
    [
     "B",
     "Мы можам яго адрамантаваць. У Вас ёсць гарантыя.",
     "My možam jaho adramantavać. U Vas josć harantyja. — We can repair it. You have a guarantee."
    ],
    [
     "A",
     "Я не хачу больш чакаць. Прашу вярнуць мне грошы.",
     "Ja nie chaču boĺš čakać. Prašu viarnuć mnie hrošy. — I don’t want to wait any longer. Please return my money."
    ],
    [
     "B",
     "Я разумею. Вы не маглі б пакінуць свой нумар тэлефону?",
     "Ja razumieju. Vy nie mahli b pakinuć svoj numar teliefonu? — I understand. Could you leave your phone number?"
    ],
    [
     "A",
     "Вядома. Калі я магу атрымаць адказ?",
     "Viadoma. Kali ja mahu atrymać adkaz? — Of course. When can I get an answer?"
    ],
    [
     "B",
     "Я звяжуся з Вамі заўтра раніцай.",
     "Ja zviažusia z Vami zaŭtra ranicaj. — I’ll get in touch with you tomorrow morning."
    ]
   ],
   "qs": [
    {
     "q": "What does the customer finally ask for?",
     "a": [
      "his money back",
      "the money back",
      "a refund",
      "money"
     ]
    },
    {
     "q": "When will the shop get in touch?",
     "a": [
      "tomorrow morning",
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal complaint of 120–150 words to a shop about something that stopped working. Say what happened, what you want and by when.",
   "sub": "Opens and closes formally, gives the facts in order, uses прашу + infinitive and Вы, and sets a date.",
   "use": [
    "прашу",
    "гарантыя",
    "з павагай"
   ],
   "model": [
    "Шаноўны спадару! У мінулым месяцы я купіў у Вашай краме гадзіннік. Праз два тыдні ён ужо не працаваў, хоць гарантыя на яго — адзін год. Я адразу патэлефанаваў у краму. Мне сказалі, што гадзіннік можна адрамантаваць за адзін тыдзень. Аднак прайшоў ужо месяц, а гадзінніка ў мяне ўсё яшчэ няма. Учора я яшчэ раз патэлефанаваў, але ніхто не змог мне дапамагчы. Я разумею, што праблемы бываюць ва ўсіх, але такой якасці паслуг я не чакаў. Таму прашу абмяняць гадзіннік на новы або вярнуць мне грошы. Да ліста я дадаў копіі ўсіх дакументаў. Прашу Вас адказаць да пятніцы, 25 жніўня. Калі да гэтага дня праблема не знікне, мне давядзецца звярнуцца ў суд. Спадзяюся, што мы можам знайсці добрае рашэнне разам. З павагай, Том",
    "States the facts in order, makes two clear demands with прашу + perfective infinitive, sets a date and stays polite to the end."
   ]
  },
  "situations": [
   {
    "prompt": "You are a man in a shop you have never visited before. You want to hand back a watch that does not work. Speak politely to the shop assistant, whom you do not know.",
    "criteria": [
     "Uses я б жадаў, not a bare я хачу",
     "Names the thing: гэты гадзіннік",
     "Uses the infinitive вярнуць"
    ],
    "model": [
     "Я б жадаў вярнуць гэты гадзіннік.",
     "Ja b žadaŭ viarnuć hety hadzinnik. — I’d like to return this watch."
    ],
    "evidence": [
     "Я б жадаў адкрыць рахунак.",
     "Ja b žadaŭ adkryć rachunak. — I'd like to open an account."
    ]
   },
   {
    "prompt": "You work in customer service. Reply in writing to one customer who has complained: thank the customer for the letter and promise to get in touch on Friday.",
    "criteria": [
     "Writes Вы / Ваш with a capital letter",
     "Uses звяжуся з Вамі",
     "Thanks the customer before the promise"
    ],
    "model": [
     "Дзякуй за Ваш ліст. Я звяжуся з Вамі ў пятніцу.",
     "Dziakuj za Vaš list. Ja zviažusia z Vami ŭ piatnicu. — Thank you for your letter. I will get in touch with you on Friday."
    ],
    "evidence": [
     "Я яшчэ звяжуся з Вамі па гэтым пытанні.",
     "Ja jašče zviažusia z Vami pa hetym pytanni. — I will get in touch with you again about this matter."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "У тым, што… супраць таго, каб: complex subordination",
  "goal": "Fit a whole clause into a place that needs a case.",
  "can": [
   "Build у тым, што / пра тое, што / з таго, што",
   "Use супраць таго, каб + infinitive",
   "Say “those who” with тыя, хто in the right case"
  ],
  "words": [
   [
    "насамрэч",
    "actually, in fact",
    "adv",
    "nasamréč"
   ],
   [
    "розніцца",
    "to differ",
    "v",
    "roznicca"
   ],
   [
    "розніца",
    "difference",
    "n",
    "róznica"
   ],
   [
    "належаць",
    "to belong",
    "v",
    "naljéžacʹ"
   ],
   [
    "будучыня",
    "future",
    "n",
    "búdučynja"
   ],
   [
    "прыгажосць",
    "beauty",
    "n",
    "pryhažóscʹ"
   ],
   [
    "цалкам",
    "completely, entirely",
    "adv",
    "calkam"
   ],
   [
    "супраць",
    "against",
    "prep",
    "súpracʹ"
   ],
   [
    "сячы",
    "to chop, to cut down",
    "v",
    "siačy"
   ],
   [
    "дрэва",
    "tree",
    "n",
    "dréva"
   ],
   [
    "слушны",
    "sensible, right",
    "adj",
    "slúšny"
   ],
   [
    "трохі",
    "a little",
    "adv",
    "tróxi"
   ],
   [
    "адбыцца",
    "to happen, to take place",
    "v",
    "adbýcca"
   ],
   [
    "верыць",
    "to believe",
    "v",
    "vjérycʹ"
   ],
   [
    "глупства",
    "nonsense",
    "n",
    "hlúpstva"
   ],
   [
    "занадта",
    "too, excessively",
    "adv",
    "zanádta"
   ]
  ],
  "grammar": {
   "title": "Тое as a bridge: у тым, што; супраць таго, каб; тым, хто",
   "summary": "Тое carries the case and the clause follows: Праблема ў тым, што Вы занадта маладая. means “The trouble is that you are too young.”",
   "body": [
    "A preposition cannot govern a clause directly, so **тое** stands in and takes the case. Locative after у: **Праблема ў тым, што Вы занадта маладая.** (The trouble is that you are too young.) Accusative after пра: **не хвалявацца пра тое, што можа адбыцца ў панядзелак** (not to worry about what might happen on Monday).",
    "One sentence can need two cases: **Тое, што насамрэч адбылося, трохі розніцца ад таго, што ты сказаў.** (What actually happened is a bit different from what you said.) The first **тое** is the subject, so the verb is singular; the second follows **ад** and is genitive.",
    "Use **што** for a fact and **каб** for an action wanted or opposed: **Я цалкам супраць таго, каб сячы гэтае дрэва.** (I’m absolutely against the tree being chopped down.) **Супраць** takes the genitive.",
    "For people, the pair is **тыя, хто**. The first word takes the case and **хто** takes a singular verb: **Будучыня належыць тым, хто верыць у прыгажосць сваіх мар.** (The future belongs to those who believe in the beauty of their dreams.)",
    "There is always a comma before што, каб or хто in this pattern, as in **Тое, што ён кажа, здаецца мне вельмі слушным.** (What he says sounds very sensible to me.)"
   ],
   "ex": [
    [
     "Праблема ў тым, што Вы занадта маладая.",
     "Prabliema ŭ tym, što Vy zanadta maladaja. — The trouble is that you are too young."
    ],
    [
     "Том сказаў Мэры не хвалявацца пра тое, што можа адбыцца ў панядзелак.",
     "Tom skazaŭ Mery nie chvaliavacca pra toje, što moža adbycca ŭ paniadzielak. — Tom told Mary not to worry about what might happen on Monday."
    ],
    [
     "Тое, што насамрэч адбылося, трохі розніцца ад таго, што ты сказаў.",
     "Toje, što nasamreč adbylosia, trochi roznicca ad taho, što ty skazaŭ. — What actually happened is a bit different from what you said."
    ],
    [
     "Я цалкам супраць таго, каб сячы гэтае дрэва.",
     "Ja calkam suprać taho, kab siačy hetaje dreva. — I'm absolutely against the tree being chopped down."
    ],
    [
     "Будучыня належыць тым, хто верыць у прыгажосць сваіх мар.",
     "Budučynia naliežyć tym, chto vieryć u pryhažosć svaich mar. — The future belongs to those who believe in the beauty of their dreams."
    ],
    [
     "Тое, што ён кажа, здаецца мне вельмі слушным.",
     "Toje, što jon kaža, zdajecca mnie vieĺmi slušnym. — What he says sounds very sensible to me."
    ]
   ],
   "drills": [
    [
     "Say formally to a woman: The trouble is that you are too young. (start with Праблема)",
     [
      "Праблема ў тым, што Вы занадта маладая."
     ]
    ],
    [
     "Say in Belarusian: I’m absolutely against chopping down this tree. (use цалкам and сячы)",
     [
      "Я цалкам супраць таго, каб сячы гэтае дрэва."
     ]
    ],
    [
     "Fill in two words: Будучыня належыць … верыць у прыгажосць сваіх мар.",
     [
      "тым, хто",
      "Будучыня належыць тым, хто верыць у прыгажосць сваіх мар."
     ]
    ],
    [
     "Put тое in the right form: Частка …, што ты сказаў, гучыць як глупства.",
     [
      "таго",
      "Частка таго, што ты сказаў, гучыць як глупства."
     ]
    ],
    [
     "Say in Belarusian: What he says sounds very sensible to me. (use здаецца мне)",
     [
      "Тое, што ён кажа, здаецца мне вельмі слушным."
     ]
    ]
   ],
   "mistake": [
    "Я цалкам супраць, што сячы гэтае дрэва.",
    "Я цалкам супраць таго, каб сячы гэтае дрэва.",
    "Супраць needs the genitive таго, and an action you oppose is introduced by каб."
   ]
  },
  "dialogue": {
   "title": "Дрэва каля школы",
   "lines": [
    [
     "A",
     "Кажуць, што хочуць сячы дрэва каля школы.",
     "Kažuć, što chočuć siačy dreva kalia školy. — They say they want to cut down the tree by the school."
    ],
    [
     "B",
     "Я цалкам супраць таго, каб сячы гэтае дрэва.",
     "Ja calkam suprać taho, kab siačy hetaje dreva. — I'm absolutely against the tree being chopped down."
    ],
    [
     "A",
     "Праблема ў тым, што гуляць каля яго небяспечна.",
     "Prabliema ŭ tym, što huliać kalia jaho niebiaspiečna. — The trouble is that it is dangerous to play near it."
    ],
    [
     "B",
     "Тое, што кажуць людзі, не заўсёды праўда.",
     "Toje, što kažuć liudzi, nie zaŭsiody praŭda. — What people say is not always the truth."
    ],
    [
     "A",
     "Дык што трэба зрабіць?",
     "Dyk što treba zrabić? — So what should be done?"
    ],
    [
     "B",
     "Спытаць у тых, хто разумее дрэвы лепш за нас.",
     "Spytać u tych, chto razumieje drevy liepš za nas. — Ask those who understand trees better than we do."
    ],
    [
     "A",
     "Тое, што Вы кажаце, здаецца мне слушным.",
     "Toje, što Vy kažacie, zdajecca mnie slušnym. — What you say sounds sensible to me."
    ],
    [
     "B",
     "Дзякуй. Будучыня належыць не толькі нам, але і нашым дзецям.",
     "Dziakuj. Budučynia naliežyć nie toĺki nam, alie i našym dzieciam. — Thank you. The future belongs not only to us but also to our children."
    ]
   ],
   "qs": [
    {
     "q": "Where is the tree?",
     "a": [
      "by the school",
      "near the school"
     ]
    },
    {
     "q": "Why do some people want to cut it down?",
     "a": [
      "it is dangerous to play near it",
      "it is dangerous",
      "it’s dangerous"
     ]
    },
    {
     "q": "Who does B want to ask?",
     "a": [
      "people who understand trees",
      "those who understand trees better",
      "experts"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Мець рацыю, трымаць слова: fixed expressions",
  "goal": "Use verb and noun pairs that belong together in Belarusian.",
  "can": [
   "Say you are right with мець рацыю",
   "Use звярнуць увагу на, мець уплыў на, несці адказнасць за",
   "Use idioms: браць блізка да сэрца, стачыць канцы"
  ],
  "words": [
   [
    "мець рацыю",
    "to be right",
    "phrase",
    "mieć racyju"
   ],
   [
    "звярнуць увагу",
    "to pay attention",
    "phrase",
    "zviarnuć uvahu"
   ],
   [
    "несці адказнасць",
    "to bear responsibility",
    "phrase",
    "niesci adkaznasć"
   ],
   [
    "мець уплыў",
    "to have influence",
    "phrase",
    "mieć uplyŭ"
   ],
   [
    "трымаць слова",
    "to keep one’s word",
    "phrase",
    "trymać slova"
   ],
   [
    "браць блізка да сэрца",
    "to take to heart",
    "phrase",
    "brać blizka da serca"
   ],
   [
    "стачыць канцы",
    "to make ends meet",
    "phrase",
    "stačyć kancy"
   ],
   [
    "знікнуць з вачэй",
    "to disappear from view",
    "phrase",
    "zniknuć z vačej"
   ],
   [
    "зрабіць выключэнне",
    "to make an exception",
    "phrase",
    "zrabić vykliučennie"
   ],
   [
    "задаваць пытанні",
    "to ask questions",
    "phrase",
    "zadavać pytanni"
   ],
   [
    "прыняць запрашэнне",
    "to accept an invitation",
    "phrase",
    "pryniać zaprašennie"
   ],
   [
    "даць слова",
    "to give one’s word",
    "phrase",
    "dać slova"
   ],
   [
    "папярэджанне",
    "warning",
    "n",
    "papjarédžannje"
   ],
   [
    "навокал",
    "around",
    "adv",
    "navókal"
   ],
   [
    "вочы",
    "eyes",
    "n",
    "vočy"
   ]
  ],
  "grammar": {
   "title": "Verb and noun pairs: мець рацыю, звярнуць увагу на",
   "summary": "“To be right” is “to have rightness”: Ты цалкам маеш рацыю. means “You’re perfectly right.”",
   "body": [
    "“To be right” uses мець, not быць: **Ты цалкам маеш рацыю.** (You’re perfectly right.) In the past the verb changes, not the noun: **У канцы канцоў, ён меў рацыю.** (He was right after all.)",
    "Two pairs take **на** + accusative: **звярнуць увагу на** and **мець уплыў на**: **Добры праграміст будзе мець уплыў на ўсіх навокал.** (A good programmer will influence everyone around him.) After a negated verb увагу becomes the genitive **увагі**: **Ніхто не звярнуў увагі на яго папярэджанне.** (No attention was paid to his warning.)",
    "**Несці адказнасць** takes **за** + accusative: **Ты павінен несці адказнасць за свае ўчынкі.** (You should be responsible for your actions.)",
    "Words and promises: you give a word, **Даю слова.** (I give you my word), and then you hold it, **Нам заўсёды трэба трымаць сваё слова.** (We should always keep our promise.)",
    "Some pairs are pictures. **Не бяры гэта блізка да сэрца.** (Don’t take it to heart) is literally “close to the heart”, and **стачыць канцы** is “to join the ends”: **Спадзяюся, у мяне атрымаецца стачыць канцы.** (I hope I can manage to make both ends meet.)"
   ],
   "ex": [
    [
     "Ты цалкам маеш рацыю.",
     "Ty calkam maješ racyju. — You're perfectly right."
    ],
    [
     "Ніхто не звярнуў увагі на яго папярэджанне.",
     "Nichto nie zviarnuŭ uvahi na jaho papiaredžannie. — No attention was paid to his warning."
    ],
    [
     "Добры праграміст будзе мець уплыў на ўсіх навокал.",
     "Dobry prahramist budzie mieć uplyŭ na ŭsich navokal. — A good programmer will influence everyone around him."
    ],
    [
     "Ты павінен несці адказнасць за свае ўчынкі.",
     "Ty pavinien niesci adkaznasć za svaje ŭčynki. — You should be responsible for your actions."
    ],
    [
     "Не бяры гэта блізка да сэрца.",
     "Nie biary heta blizka da serca. — Don't take it to heart."
    ],
    [
     "Спадзяюся, у мяне атрымаецца стачыць канцы.",
     "Spadziajusia, u mianie atrymajecca stačyć kancy. — I hope I can manage to make both ends meet."
    ]
   ],
   "drills": [
    [
     "Tell a friend: You’re perfectly right. (use цалкам)",
     [
      "Ты цалкам маеш рацыю."
     ]
    ],
    [
     "Tell a friend: Don’t take it to heart.",
     [
      "Не бяры гэта блізка да сэрца."
     ]
    ],
    [
     "Put увага in the right form: Ніхто не звярнуў … на яго папярэджанне.",
     [
      "увагі",
      "Ніхто не звярнуў увагі на яго папярэджанне."
     ]
    ],
    [
     "Say in Belarusian: The train disappeared from view.",
     [
      "Цягнік знік з вачэй."
     ]
    ],
    [
     "A speaker says: I’ll make an exception this time. (start with На гэты раз)",
     [
      "На гэты раз я зраблю выключэнне."
     ]
    ],
    [
     "Say in Belarusian: We should always keep our promise. (use трэба and слова)",
     [
      "Нам заўсёды трэба трымаць сваё слова.",
      "Нам трэба заўсёды трымаць сваё слова."
     ]
    ]
   ],
   "mistake": [
    "Ты цалкам рацыю.",
    "Ты цалкам маеш рацыю.",
    "Рацыя is something you “have”: the verb мець cannot be left out."
   ]
  },
  "dialogue": {
   "title": "Не бяры гэта блізка да сэрца",
   "lines": [
    [
     "A",
     "Начальніца кажа, што я зноў памыліўся.",
     "Načaĺnica kaža, što ja znoŭ pamyliŭsia. — The boss says I’ve made a mistake again."
    ],
    [
     "B",
     "Не бяры гэта блізка да сэрца.",
     "Nie biary heta blizka da serca. — Don't take it to heart."
    ],
    [
     "A",
     "Але яна мае рацыю. Я не звярнуў увагі на яе папярэджанне.",
     "Alie jana maje racyju. Ja nie zviarnuŭ uvahi na jaje papiaredžannie. — But she is right. I paid no attention to her warning."
    ],
    [
     "B",
     "Мы ўсе робім памылкі, але людзі пра іх забываюць.",
     "My ŭsie robim pamylki, alie liudzi pra ich zabyvajuć. — We all make mistakes, but people forget them."
    ],
    [
     "A",
     "Я павінен несці адказнасць за свае ўчынкі.",
     "Ja pavinien niesci adkaznasć za svaje ŭčynki. — I must be responsible for my actions."
    ],
    [
     "B",
     "Ты цалкам маеш рацыю. Дык зрабі ўсё да пятніцы.",
     "Ty calkam maješ racyju. Dyk zrabi ŭsio da piatnicy. — You're perfectly right. So get everything done by Friday."
    ],
    [
     "A",
     "Даю слова.",
     "Daju slova. — I give you my word."
    ],
    [
     "B",
     "Добра. На гэты раз я зраблю выключэнне і дапамагу табе.",
     "Dobra. Na hety raz ja zrabliu vykliučennie i dapamahu tabie. — Good. This time I’ll make an exception and help you."
    ]
   ],
   "qs": [
    {
     "q": "What did A ignore?",
     "a": [
      "the boss’s warning",
      "her warning",
      "a warning",
      "the warning"
     ]
    },
    {
     "q": "When must everything be done?",
     "a": [
      "by Friday",
      "Friday"
     ]
    },
    {
     "q": "What exception does B make?",
     "a": [
      "B will help A",
      "he will help",
      "she will help",
      "to help"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Збіраўся, павінен быў, марыла: shifting time in a story",
  "goal": "Move between past, present and future inside one story.",
  "can": [
   "Tell a broken plan with збірацца and павінен быў",
   "Put a future verb after a past one: марыла, што прынц прыедзе",
   "Use the present tense for history: горад набывае вядомасць"
  ],
  "words": [
   [
    "збірацца",
    "to intend, to be going to; to gather",
    "v",
    "zbirácca"
   ],
   [
    "марыць",
    "to dream (of)",
    "v",
    "maryć"
   ],
   [
    "скончыць",
    "to finish",
    "v",
    "skónčycʹ"
   ],
   [
    "справа",
    "matter, business, task",
    "n",
    "správa"
   ],
   [
    "стол",
    "table",
    "n",
    "stol"
   ],
   [
    "зламаны",
    "broken",
    "adj",
    "zlamany"
   ],
   [
    "набываць",
    "to acquire, to gain",
    "v",
    "nabyvać"
   ],
   [
    "захоўваць",
    "to keep, to preserve",
    "v",
    "zaxówvacʹ"
   ],
   [
    "вядомасць",
    "fame",
    "n",
    "viadomasć"
   ],
   [
    "раскоша",
    "luxury",
    "n",
    "raskóša"
   ],
   [
    "тады",
    "then, at that time",
    "adv",
    "tadý"
   ],
   [
    "да ўчарашняга дня",
    "until yesterday",
    "phrase",
    "da ŭčarašniaha dnia"
   ],
   [
    "праз тыдзень",
    "a week later, in a week",
    "phrase",
    "praz tydzień"
   ],
   [
    "прынц",
    "prince",
    "n",
    "prync"
   ],
   [
    "конь",
    "horse",
    "n",
    "konʹ"
   ]
  ],
  "grammar": {
   "title": "Shifting time: broken plans, future in the past, historic present",
   "summary": "A future verb can follow a past one: Яна марыла, што прынц прыедзе на белым кані, каб увезці яе. means “She dreamed that a prince would come on a white horse to take her away.”",
   "body": [
    "After a past verb, Belarusian keeps the time the person had in mind. English says “would come”, but Belarusian uses the plain future **прыедзе**: **Яна марыла, што прынц прыедзе на белым кані, каб увезці яе.** (She dreamed that a prince would come on a white horse to take her away.)",
    "A plan that did not work out is **збіраўся / збіралася** + perfective infinitive, then **але**: **Я збіралася ўжо купіць новы стол, але мой муж адрамантаваў зламаную ножку.** (I was going to buy a new table, but my husband fixed the broken leg.)",
    "A duty that was not done is **павінен быў** + infinitive: **Ты павінен быў скончыць гэтую справу ўчора.** (You were supposed to have this finished by yesterday.) A woman is **павінна была**, several people are **павінны былі**.",
    "To jump forward or back, name the point in time. **Праз тыдзень** jumps forward: **Праз тыдзень ён ужо пашкадаваў аб гэтым рашэнні.** (He would regret the decision a week later.) **Тады … цяпер** contrasts two moments: **Тады я гэтага не ведаў, але ведаю цяпер.** (I didn’t know it back then, but I know it now.)",
    "History can be told in the present tense to bring it closer: in **Прыблізна ў 400 годзе н. э. горад набывае вядомасць** (in about 400 A.D. the city gains fame) the date shows the past and the verbs **набывае** and **захоўвае** are present."
   ],
   "ex": [
    [
     "Яна марыла, што прынц прыедзе на белым кані, каб увезці яе.",
     "Jana maryla, što prync pryjedzie na bielym kani, kab uviezci jaje. — She dreamed that a prince would come on a white horse to take her away."
    ],
    [
     "Я збіралася ўжо купіць новы стол, але мой муж адрамантаваў зламаную ножку.",
     "Ja zbiralasia ŭžo kupić novy stol, alie moj muž adramantavaŭ zlamanuju nožku. — I was going to buy a new table, but my husband fixed the broken leg."
    ],
    [
     "Ты павінен быў скончыць гэтую справу ўчора.",
     "Ty pavinien byŭ skončyć hetuju spravu ŭčora. — You were supposed to have this finished by yesterday."
    ],
    [
     "Праз тыдзень ён ужо пашкадаваў аб гэтым рашэнні.",
     "Praz tydzień jon užo paškadavaŭ ab hetym rašenni. — He would regret the decision a week later."
    ],
    [
     "Тады я гэтага не ведаў, але ведаю цяпер.",
     "Tady ja hetaha nie viedaŭ, alie viedaju ciapier. — I didn't know it back then, but I know it now."
    ],
    [
     "Прыблізна ў 400 годзе н. э. горад набывае вядомасць як эпіцэнтр раскошы і захоўвае гэты статус амаль што да 1100 года н.э.",
     "Pryblizna ŭ 400 hodzie n. e. horad nabyvaje viadomasć jak epicentr raskošy i zachoŭvaje hety status amaĺ što da 1100 hoda n.e. — Its renown for being an epicenter of luxury began in about 400 A.D. and lasted up until about 1100 A.D."
    ]
   ],
   "drills": [
    [
     "Tell a male friend: You were supposed to finish this task yesterday. (use справу)",
     [
      "Ты павінен быў скончыць гэтую справу ўчора."
     ]
    ],
    [
     "Ask: What were they going to do?",
     [
      "Што яны збіраліся зрабіць?"
     ]
    ],
    [
     "Put прыехаць in the right form: Яна марыла, што прынц … на белым кані.",
     [
      "прыедзе",
      "Яна марыла, што прынц прыедзе на белым кані."
     ]
    ],
    [
     "A man says: I didn’t know it back then, but I know it now. (start with Тады)",
     [
      "Тады я гэтага не ведаў, але ведаю цяпер."
     ]
    ],
    [
     "Say in Belarusian: He would regret the decision a week later. (start with Праз тыдзень)",
     [
      "Праз тыдзень ён ужо пашкадаваў аб гэтым рашэнні."
     ]
    ],
    [
     "A man says: Until yesterday, I had known nothing about it. (use пра яго)",
     [
      "Да ўчарашняга дня я нічога пра яго не ведаў."
     ]
    ]
   ],
   "mistake": [
    "Яна марыла, што прынц прыехаў бы на белым кані.",
    "Яна марыла, што прынц прыедзе на белым кані.",
    "English “would come” after a past verb is a plain future in Belarusian, not a conditional with бы."
   ]
  },
  "dialogue": {
   "title": "Новы стол",
   "lines": [
    [
     "A",
     "Ты ж марыла пра новы стол! Дзе ён?",
     "Ty ž maryla pra novy stol! Dzie jon? — But you were dreaming of a new table! Where is it?"
    ],
    [
     "B",
     "Я збіралася ўжо купіць новы стол, але мой муж адрамантаваў зламаную ножку.",
     "Ja zbiralasia ŭžo kupić novy stol, alie moj muž adramantavaŭ zlamanuju nožku. — I was going to buy a new table, but my husband fixed the broken leg."
    ],
    [
     "A",
     "А што ён казаў раней?",
     "A što jon kazaŭ raniej? — And what had he said before?"
    ],
    [
     "B",
     "Ён казаў, што ў суботу купіць мне новы стол.",
     "Jon kazaŭ, što ŭ subotu kupić mnie novy stol. — He said that he would buy me a new table on Saturday."
    ],
    [
     "A",
     "І ён не купіў?",
     "I jon nie kupiŭ? — And he didn’t buy it?"
    ],
    [
     "B",
     "Не. Тады мне было сумна, але цяпер я рада.",
     "Nie. Tady mnie bylo sumna, alie ciapier ja rada. — No. I was sad then, but now I’m glad."
    ],
    [
     "A",
     "Чаму?",
     "Čamu? — Why?"
    ],
    [
     "B",
     "За гэтыя грошы мы купілі білеты. Праз тыдзень мы будзем на моры!",
     "Za hetyja hrošy my kupili biliety. Praz tydzień my budziem na mory! — We bought tickets with that money. In a week we’ll be at the seaside!"
    ]
   ],
   "qs": [
    {
     "q": "Who repaired the table?",
     "a": [
      "B’s husband",
      "her husband",
      "the husband"
     ]
    },
    {
     "q": "When was the husband going to buy a new table?",
     "a": [
      "on Saturday",
      "Saturday"
     ]
    },
    {
     "q": "What did they spend the money on?",
     "a": [
      "tickets",
      "tickets to the seaside",
      "a trip to the seaside",
      "going to the seaside",
      "the seaside"
     ]
    }
   ]
  }
 }
]);
