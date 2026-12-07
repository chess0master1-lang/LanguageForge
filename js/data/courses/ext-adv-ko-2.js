import { advBlock } from './_adv.js';

// Korean B1–C2 depth block: 16 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KO_2 = advBlock('ko', 37, [
 {
  "level": "A1",
  "title": "커피 주세요: ordering and prices",
  "goal": "Order food and drink, say how many you want, and ask what something costs.",
  "can": [
   "Order with thing + 주세요",
   "Ask the price with 얼마예요?",
   "Order glasses and bottles with 잔 and 병"
  ],
  "words": [
   [
    "주세요",
    "please give me",
    "phrase",
    "juseyo"
   ],
   [
    "얼마예요",
    "how much is it?",
    "phrase",
    "eolmayeyo"
   ],
   [
    "여기 있어요",
    "here you are",
    "phrase",
    "yeogi isseoyo"
   ],
   [
    "차",
    "tea; car",
    "n",
    "cha"
   ],
   [
    "맥주",
    "beer",
    "n",
    "maekju"
   ],
   [
    "주스",
    "juice",
    "n",
    "juseu"
   ],
   [
    "잔",
    "glass, cup (counter)",
    "n",
    "jan"
   ],
   [
    "병",
    "bottle (counter)",
    "n",
    "byeong"
   ],
   [
    "상자",
    "box",
    "n",
    "sangja"
   ],
   [
    "시장",
    "market",
    "n",
    "sijang"
   ],
   [
    "과일",
    "fruit",
    "n",
    "gwail"
   ],
   [
    "바나나",
    "banana",
    "n",
    "banana"
   ],
   [
    "돈",
    "money",
    "n",
    "don"
   ],
   [
    "설탕",
    "sugar",
    "n",
    "seoltang"
   ]
  ],
  "grammar": {
   "title": "Ordering: thing + 주세요",
   "summary": "Name the thing, then say 주세요: 커피 주세요. (Coffee, please.)",
   "body": [
    "Name what you want and finish with **주세요** “please give me”: **커피 주세요.** The thing comes first because the Korean verb goes last. In speech the object marker 을/를 is often left out, but you can keep it: **계산서를 주세요.** (Check, please.)",
    "Put the small word **좀** before 주세요 to sound softer: **물 좀 주세요.** (Please give me some water.)",
    "To say how many, use thing + number + counter: **맥주 두 잔 주세요.** (Two beers, please.) **잔** counts glasses and cups, **병** counts bottles. 하나 and 둘 become **한** and **두** before a counter. **더** means “more”: **와인 한 병 더 주세요.**",
    "Ask the price with **얼마예요?** Put the thing in front if you need to: **이게 얼마예요?** (How much is this?) To ask “per box”, add 에: **한 상자에 얼마예요?** When you hand something over, say **여기 있어요.**"
   ],
   "ex": [
    [
     "커피 주세요.",
     "keopi juseyo. — Coffee, please."
    ],
    [
     "물 좀 주세요.",
     "mul jom juseyo. — Please give me some water."
    ],
    [
     "맥주 두 잔 주세요.",
     "maekju du jan juseyo. — Two beers, please."
    ],
    [
     "와인 한 병 더 주세요.",
     "wain han byeong deo juseyo. — One more bottle of wine, please."
    ],
    [
     "이게 얼마예요?",
     "ige eolmayeyo? — How much is this?"
    ],
    [
     "한 상자에 얼마예요?",
     "han sangjae eolmayeyo? — How much is it per box?"
    ]
   ],
   "drills": [
    [
     "Say in Korean: Tea, please.",
     [
      "차 주세요.",
      "차 좀 주세요."
     ]
    ],
    [
     "Say in Korean: Two glasses of apple juice, please.",
     [
      "사과 주스 두 잔 주세요."
     ]
    ],
    [
     "Say in Korean: How much is this?",
     [
      "이게 얼마예요?",
      "이거 얼마예요?"
     ]
    ],
    [
     "Say in Korean: Check, please.",
     [
      "계산서를 주세요.",
      "계산서 주세요."
     ]
    ],
    [
     "Hand the customer the coffee and say: Here you are.",
     [
      "여기 있어요."
     ]
    ],
    [
     "Say in Korean: One more bottle of wine, please.",
     [
      "와인 한 병 더 주세요."
     ]
    ]
   ],
   "mistake": [
    "맥주 둘 잔 주세요.",
    "맥주 두 잔 주세요.",
    "둘 becomes 두 in front of a counter such as 잔."
   ]
  },
  "dialogue": {
   "title": "At the café counter",
   "lines": [
    [
     "A",
     "안녕하세요?",
     "annyeonghaseyo? — Hello!"
    ],
    [
     "B",
     "안녕하세요. 이게 얼마예요?",
     "annyeonghaseyo. ige eolmayeyo? — Hello. How much is this?"
    ],
    [
     "A",
     "오천 원이에요.",
     "ocheon wonieyo. — It is five thousand won."
    ],
    [
     "B",
     "사과 주스 두 잔 주세요.",
     "sagwa juseu du jan juseyo. — Two glasses of apple juice, please."
    ],
    [
     "A",
     "네, 여기 있어요.",
     "ne, yeogi isseoyo. — Yes, here you are."
    ],
    [
     "B",
     "물 좀 주세요.",
     "mul jom juseyo. — Please give me some water."
    ],
    [
     "A",
     "네, 물 여기 있어요.",
     "ne, mul yeogi isseoyo. — Yes, here is the water."
    ],
    [
     "B",
     "감사합니다!",
     "gamsahamnida! — Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "How much does the item cost?",
     "a": [
      "5,000 won",
      "five thousand won"
     ]
    },
    {
     "q": "How many glasses of juice does B order?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What else does B ask for?",
     "a": [
      "water",
      "some water"
     ]
    }
   ]
  },
  "text": {
   "title": "바나나 장수 톰",
   "kind": "Story",
   "paras": [
    [
     "톰은 시장에 바나나를 팔러 가요. 시장에 있는 사람들은 과일을 사고 있어요.",
     "tomeun sijange bananareul palleo gayo. sijange inneun saramdeureun gwaireul sago isseoyo. — Tom goes to the market to sell bananas. People at the market are buying fruit."
    ],
    [
     "여자는 바나나를 사요. 그들은 톰의 바나나를 사고 먹어요.",
     "yeojaneun bananareul sayo. geudeureun tomui bananareul sago meogeoyo. — The woman buys the bananas. They buy Tom’s bananas and eat them."
    ],
    [
     "톰은 번 돈을 세어요. 그리고 톰은 비누, 설탕과 빵을 사요.",
     "tomeun beon doneul seeoyo. geurigo tomeun binu, seoltanggwa ppangeul sayo. — Tom counts the money he earned. Then Tom buys soap, sugar and bread."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom sell?",
     "a": [
      "bananas"
     ]
    },
    {
     "q": "Where does he sell them?",
     "a": [
      "at the market",
      "the market"
     ]
    },
    {
     "q": "Name one thing Tom buys at the end.",
     "a": [
      "soap",
      "sugar",
      "bread"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "누구? 언제? 왜? Asking questions",
  "goal": "Ask who, when, where, why and how, and write a first message to a new friend.",
  "can": [
   "Ask with 누구, 언제, 왜 and 어떻게",
   "Put the question word where the answer will go",
   "Write a short message with questions"
  ],
  "words": [
   [
    "누구",
    "who",
    "n",
    "nugu"
   ],
   [
    "누가",
    "who (as the subject)",
    "n",
    "nuga"
   ],
   [
    "언제",
    "when",
    "adv",
    "eonje"
   ],
   [
    "왜",
    "why",
    "adv",
    "wae"
   ],
   [
    "어떻게",
    "how",
    "adv",
    "eotteoke"
   ],
   [
    "생일",
    "birthday",
    "n",
    "saeng'il"
   ],
   [
    "지금",
    "now",
    "adv",
    "jigeum"
   ],
   [
    "혼자",
    "alone",
    "adv",
    "honja"
   ],
   [
    "한국어",
    "Korean (language)",
    "n",
    "han'gugeo"
   ],
   [
    "공항",
    "airport",
    "n",
    "gonghang"
   ],
   [
    "배우다",
    "to learn",
    "v",
    "bae'uda"
   ],
   [
    "살다",
    "to live",
    "v",
    "salda"
   ]
  ],
  "grammar": {
   "title": "Question words stay in place",
   "summary": "The question word sits where the answer will sit: 생일은 언제예요? (When is your birthday?)",
   "body": [
    "Korean does not have to move the question word to the front of the sentence. It stands where the answer will stand. **생일은 언제예요?** is word for word “birthday when-is?”, and the answer replaces 언제.",
    "A statement and a question can have the same ending. **여기 있어요.** means “Here you are” or “It is here”. With a question word and a question mark it asks: **왜 여기 있어요?** (Why are you here?)",
    "**누구** is “who”, and **누구 거** is “whose”: **이건 누구 거예요?** (Whose is this?) When “who” is the subject, Korean uses **누가**: **누가 읽고 있습니까?** (Who is reading?)",
    "**어디** can take the place marker 에: **어디에 가요?** (Where are you going?) **언제** takes no 에: **언제 도착했어요?** (When did you arrive?) **어떻게** is “how”: **공항에 어떻게 가요?** (How do I get to the airport?)"
   ],
   "ex": [
    [
     "이건 누구 거예요?",
     "igeon nugu geoyeyo? — Whose is this?"
    ],
    [
     "생일은 언제예요?",
     "saengireun eonjeyeyo? — When is your birthday?"
    ],
    [
     "왜 혼자 여기 있어요?",
     "wae honja yeogi isseoyo? — Why are you here alone?"
    ],
    [
     "공항에 어떻게 가요?",
     "gonghange eotteoke gayo? — How do I get to the airport?"
    ],
    [
     "어디에 가요?",
     "eodie gayo? — Where are you going?"
    ],
    [
     "누가 읽고 있습니까?",
     "nuga ilgo itseumnikka? — Who is reading?"
    ]
   ],
   "drills": [
    [
     "Say in Korean: When did you arrive?",
     [
      "언제 도착했어요?"
     ]
    ],
    [
     "Say in Korean: Why are you here?",
     [
      "왜 여기 있어요?"
     ]
    ],
    [
     "Say in Korean: Whose is this?",
     [
      "이건 누구 거예요?",
      "이거 누구 거예요?"
     ]
    ],
    [
     "Say in Korean: Where are you going?",
     [
      "어디에 가요?",
      "어디 가요?"
     ]
    ],
    [
     "Say in Korean: How do I get to the airport?",
     [
      "공항에 어떻게 가요?"
     ]
    ],
    [
     "Say in Korean: When is your birthday?",
     [
      "생일은 언제예요?",
      "생일이 언제예요?"
     ]
    ]
   ],
   "mistake": [
    "언제에 도착했어요?",
    "언제 도착했어요?",
    "언제 is not followed by 에."
   ]
  },
  "dialogue": {
   "title": "A new classmate",
   "lines": [
    [
     "A",
     "안녕하세요? 이름이 뭐예요?",
     "annyeonghaseyo? ireumi mwoyeyo? — Hello! What is your name?"
    ],
    [
     "B",
     "메리예요. 저는 호주에서 왔어요.",
     "meriyeyo. jeoneun hojueseo wasseoyo. — I’m Mary. I came from Australia."
    ],
    [
     "A",
     "지금 어디에 살고 있어요?",
     "jigeum eodie salgo isseoyo? — Where are you living now?"
    ],
    [
     "B",
     "저는 한국에서 살고 있어요.",
     "jeoneun hangugeseo salgo isseoyo. — I live in Korea."
    ],
    [
     "A",
     "왜 한국어를 배우고 있어요?",
     "wae hangugeoreul baeugo isseoyo? — Why are you learning Korean?"
    ],
    [
     "B",
     "한국 영화를 좋아해요.",
     "hanguk yeonghwareul joahaeyo. — I like Korean films."
    ],
    [
     "A",
     "생일은 언제예요?",
     "saengireun eonjeyeyo? — When is your birthday?"
    ],
    [
     "B",
     "시월 십일이에요.",
     "siwol sibirieyo. — It is the tenth of October."
    ]
   ],
   "qs": [
    {
     "q": "Where does Mary come from?",
     "a": [
      "Australia"
     ]
    },
    {
     "q": "What does Mary like?",
     "a": [
      "Korean films",
      "Korean movies",
      "films"
     ]
    },
    {
     "q": "In which month is her birthday?",
     "a": [
      "October"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a first message to a new friend in Korean. Give your name, say where you live and what you like, and ask three questions. At A1 a message of 25–50 words is enough.",
   "sub": "A greeting, two or three facts about you, and three questions with different question words.",
   "use": [
    "언제",
    "왜",
    "지금"
   ],
   "model": [
    "안녕하세요? 제 이름은 메리예요. 저는 호주에서 왔어요. 지금 한국에서 살고 있어요. 저는 한국 음식을 좋아해요. 한국 영화를 좋아해요. 이름이 뭐예요? 생일은 언제예요? 왜 한국어를 배우고 있어요?",
    "Short polite sentences, with each question word placed where its answer will go."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal or polite? 해 and 해요",
  "goal": "Choose casual speech for close friends and polite speech for everyone else, and switch between them.",
  "can": [
   "Turn 해 into 해요 and 뭐야? into 뭐예요?",
   "Use 미안해 with a friend and 죄송해요 with a stranger",
   "Match 나 / 너 or 저 to the style"
  ],
  "words": [
   [
    "미안해",
    "sorry (casual)",
    "phrase",
    "mianhae"
   ],
   [
    "괜찮아요",
    "it’s OK; are you OK? (polite)",
    "phrase",
    "gwaenchanayo"
   ],
   [
    "괜찮아",
    "it’s OK (casual)",
    "phrase",
    "gwaenchana"
   ],
   [
    "고마워",
    "thanks (casual)",
    "phrase",
    "gomawo"
   ],
   [
    "나",
    "I (casual)",
    "n",
    "na"
   ],
   [
    "너",
    "you (casual)",
    "n",
    "neo"
   ],
   [
    "질문",
    "question",
    "n",
    "jilmun"
   ],
   [
    "이메일",
    "email",
    "n",
    "imeil"
   ],
   [
    "주소",
    "address",
    "n",
    "juso"
   ],
   [
    "기다리다",
    "to wait",
    "v",
    "gidarida"
   ],
   [
    "울다",
    "to cry",
    "v",
    "ulda"
   ],
   [
    "전화하다",
    "to phone",
    "v",
    "jeonhwahada"
   ],
   [
    "시간",
    "time",
    "n",
    "sigan"
   ]
  ],
  "grammar": {
   "title": "Informal 해 and polite 해요",
   "summary": "Adding 요 makes a casual sentence polite: 왜 울고 있어? / 왜 울고 있어요? (Why are you crying?)",
   "body": [
    "With a close friend, a child or a younger brother or sister you can use the casual style. With strangers, teachers and shop staff use the polite style. Often the only difference is **요** at the end: **왜 울고 있어?** and **왜 울고 있어요?** both mean “Why are you crying?”",
    "After a noun or question word, casual **야/이야** changes to polite **예요/이에요**: **이메일 주소가 뭐야?** becomes **이메일 주소가 뭐예요?** You cannot simply add 요 to 야.",
    "“Let’s” changes too. A friend hears **영화 보러 가자.** In the polite style the same invitation is **영화 보러 가요.**",
    "The words for “I” follow the style. Casual speech uses **나 / 내**, polite speech uses **저 / 제**. Casual speech has **너** for “you”. Polite speech usually leaves “you” out, as in **어디가 아파요?** (Where does it hurt?)",
    "Apologies differ as well: **늦어서 미안해.** is for a friend, and **죄송해요.** is for a stranger or an older person. If you are not sure, choose the polite style."
   ],
   "ex": [
    [
     "왜 울고 있어?",
     "wae ulgo isseo? — Why are you crying? (casual)"
    ],
    [
     "왜 울고 있어요?",
     "wae ulgo isseoyo? — Why are you crying? (polite)"
    ],
    [
     "이메일 주소가 뭐야?",
     "imeil jusoga mwoya? — What is your email address? (casual)"
    ],
    [
     "이메일 주소가 뭐예요?",
     "imeil jusoga mwoyeyo? — What is your email address? (polite)"
    ],
    [
     "영화 보러 가자.",
     "yeonghwa boreo gaja. — Let’s go to the cinema. (casual)"
    ],
    [
     "영화 보러 가요.",
     "yeonghwa boreo gayo. — Let’s go to the cinema. (polite)"
    ]
   ],
   "drills": [
    [
     "Make it polite: 어디가 아파?",
     [
      "어디가 아파요?"
     ]
    ],
    [
     "Make it polite: 이메일 주소가 뭐야?",
     [
      "이메일 주소가 뭐예요?"
     ]
    ],
    [
     "Make it casual: 왜 울고 있어요?",
     [
      "왜 울고 있어?"
     ]
    ],
    [
     "Say to a close friend: Let’s go to the cinema. (영화 보러 …)",
     [
      "영화 보러 가자."
     ]
    ],
    [
     "Say to a close friend: Sorry I’m late.",
     [
      "늦어서 미안해."
     ]
    ],
    [
     "Say to your teacher: Can I ask you a question? (질문 해도 …)",
     [
      "질문 해도 돼요?",
      "질문 해도 될까요?"
     ]
    ]
   ],
   "mistake": [
    "이메일 주소가 뭐야요?",
    "이메일 주소가 뭐예요?",
    "요 is not added to 야. The polite form after a vowel is 예요."
   ]
  },
  "dialogue": {
   "title": "Two friends meet (casual)",
   "lines": [
    [
     "A",
     "너무 오래 기다리게 해서 미안해.",
     "neomu orae gidarige haeseo mianhae. — I’m sorry I kept you waiting so long."
    ],
    [
     "B",
     "괜찮아. 나도 지금 왔어.",
     "gwaenchana. nado jigeum wasseo. — It’s OK. I came just now too."
    ],
    [
     "A",
     "너 오늘 시간 있어?",
     "neo oneul sigan isseo? — Do you have time today?"
    ],
    [
     "B",
     "응, 있어. 왜?",
     "eung, isseo. wae? — Yes, I do. Why?"
    ],
    [
     "A",
     "영화 보러 가자.",
     "yeonghwa boreo gaja. — Let’s go to the cinema."
    ],
    [
     "B",
     "너무 좋아!",
     "neomu joa! — How nice!"
    ],
    [
     "A",
     "고마워.",
     "gomawo. — Thanks."
    ]
   ],
   "qs": [
    {
     "q": "Why does A apologise?",
     "a": [
      "for keeping B waiting",
      "B had to wait",
      "A is late"
     ]
    },
    {
     "q": "What does A suggest?",
     "a": [
      "going to the cinema",
      "the cinema",
      "a film"
     ]
    },
    {
     "q": "Are A and B close friends or strangers? Judge by their endings.",
     "a": [
      "close friends",
      "friends"
     ]
    }
   ]
  },
  "text": {
   "title": "Two messages and an answer",
   "kind": "Letter",
   "paras": [
    [
     "톰, 나 오늘 학교에 안 가. 감기에 걸렸어. 미안해. 나중에 전화해 줘.",
     "tom, na oneul hakgyoe an ga. gamgie geollyeosseo. mianhae. najunge jeonhwahae jwo. — (to a friend) Tom, I’m not going to school today. I’ve caught a cold. Sorry. Call me later."
    ],
    [
     "선생님, 안녕하세요? 저는 오늘 학교에 갈 수 없어요. 감기에 걸렸어요. 죄송해요.",
     "seonsaengnim, annyeonghaseyo? jeoneun oneul hakgyoe gal su eopseoyo. gamgie geollyeosseoyo. joesonghaeyo. — (to the teacher) Hello, teacher. I cannot go to school today. I’ve caught a cold. I’m sorry."
    ],
    [
     "괜찮아요. 오늘은 집에 있으세요. 약을 먹으세요.",
     "gwaenchanayo. oneureun jibe isseuseyo. yageul meogeuseyo. — (the teacher answers) That’s all right. Stay at home today. Take your medicine."
    ]
   ],
   "qs": [
    {
     "q": "Why is the writer staying at home?",
     "a": [
      "a cold",
      "the writer has a cold",
      "caught a cold"
     ]
    },
    {
     "q": "Which word for “sorry” does the writer use to the teacher?",
     "a": [
      "죄송해요"
     ]
    },
    {
     "q": "What does the writer want Tom to do later?",
     "a": [
      "call",
      "phone",
      "call the writer"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet your best friend at a café and you are late. Apologise for being late.",
    "criteria": [
     "Uses casual 미안해, not 죄송해요",
     "Gives the reason with 늦어서"
    ],
    "model": [
     "늦어서 미안해.",
     "neujeoseo mianhae. — Sorry I’m late."
    ],
    "evidence": [
     "너무 오래 기다리게 해서 미안해.",
     "neomu orae gidarige haeseo mianhae. — I’m sorry I kept you waiting so long."
    ]
   },
   {
    "prompt": "You are in class and your teacher has just finished explaining. Ask permission to ask a question.",
    "criteria": [
     "Ends in the polite style with 요",
     "Asks permission with 해도"
    ],
    "model": [
     "질문 해도 될까요?",
     "jilmun haedo doelkkayo? — Can I ask you a question?"
    ],
    "evidence": [
     "질문 해도 돼요?",
     "jilmun haedo dwaeyo? — Can I ask you a question?"
    ]
   },
   {
    "prompt": "A woman you do not know has fallen in the street and is holding her arm. Ask her where it hurts.",
    "criteria": [
     "Uses the polite ending 아파요",
     "Leaves out 너 and any other word for “you”"
    ],
    "model": [
     "어디가 아파요?",
     "eodiga apayo? — Where does it hurt?"
    ],
    "evidence": [
     "머리가 아파요.",
     "meoriga apayo. — My head hurts."
    ]
   }
  ]
 },
 {
  "level": "A2",
  "title": "얼마나 걸려요? Getting there",
  "goal": "Ask and say how far it is, how long it takes and why you are going, and describe a short trip.",
  "can": [
   "Say from … to … with 에서 … 까지",
   "Ask 얼마나 걸려요? and say how long with 동안",
   "Say why you go somewhere with -(으)러"
  ],
  "words": [
   [
    "걸리다",
    "to take (time)",
    "v",
    "geollida"
   ],
   [
    "기차",
    "train",
    "n",
    "gicha"
   ],
   [
    "비행기",
    "aeroplane",
    "n",
    "bihaenggi"
   ],
   [
    "호텔",
    "hotel",
    "n",
    "hotel"
   ],
   [
    "시내",
    "city centre",
    "n",
    "sinae"
   ],
   [
    "택시",
    "taxi",
    "n",
    "taeksi"
   ],
   [
    "요금",
    "fare",
    "n",
    "yogeum"
   ],
   [
    "동안",
    "for, during",
    "n",
    "dong'an"
   ],
   [
    "까지",
    "to, until",
    "particle",
    "kkaji"
   ],
   [
    "만나다",
    "to meet",
    "v",
    "mannada"
   ],
   [
    "타다",
    "to ride, take (transport)",
    "v",
    "tada"
   ],
   [
    "얼마나",
    "how long, how much",
    "adv",
    "eolmana"
   ]
  ],
  "grammar": {
   "title": "From, to, how long and what for",
   "summary": "에서 … 까지 is “from … to …”: 여기에서 시내까지 어떻게 가요? (How do you get downtown from here?)",
   "body": [
    "Use **에서** for the starting place and **까지** for the end point: **여기에서 시내까지 어떻게 가요?** (How do you get downtown from here?)",
    "**걸리다** means “to take time”. Ask **얼마나 걸리나요?** (How long does it take?) Add the transport with (으)로: **차로 몇 시간이나 걸려요?** (About how many hours does it take by car?) **우리는 비행기로 한국에 갔다.** (We went to Korea by plane.)",
    "For the length of an activity, put **동안** after the time: **톰은 10년 동안 일본에서 살았다.** (Tom lived in Japan for ten years.)",
    "To say what you go or come for, add **-(으)러** to the verb and finish with a verb of movement such as 가다 or 오다: **영화 보러 가요.** (Let’s go to see a film.) **아버지를 만나러 왔습니다.** (I came to see my father.) Verb stems that end in a vowel take -러."
   ],
   "ex": [
    [
     "여기에서 시내까지 어떻게 가요?",
     "yeogieseo sinaekkaji eotteoke gayo? — How do you get downtown from here?"
    ],
    [
     "얼마나 걸리나요?",
     "eolmana geollinayo? — How long does it take?"
    ],
    [
     "차로 몇 시간이나 걸려요?",
     "charo myeot siganina geollyeoyo? — About how many hours does it take by car?"
    ],
    [
     "톰은 10년 동안 일본에서 살았다.",
     "tomeun 10nyeon dongan ilboneseo saratda. — Tom lived in Japan for ten years."
    ],
    [
     "아버지를 만나러 왔습니다.",
     "abeojireul mannareo watseumnida. — I came to see my father."
    ],
    [
     "기차를 타고 왔어요.",
     "gichareul tago wasseoyo. — I came by train."
    ]
   ],
   "drills": [
    [
     "Say in Korean: How long does it take?",
     [
      "얼마나 걸리나요?",
      "얼마나 걸려요?"
     ]
    ],
    [
     "Say in Korean: How do you get downtown from here?",
     [
      "여기에서 시내까지 어떻게 가요?",
      "여기에서 시내까지 어떻게 갑니까?"
     ]
    ],
    [
     "Say in Korean: I came by train.",
     [
      "기차를 타고 왔어요.",
      "기차를 타고 왔습니다."
     ]
    ],
    [
     "Say in Korean: How much is the fare?",
     [
      "요금이 얼마예요?",
      "요금이 얼마입니까?"
     ]
    ],
    [
     "Say in Korean: I came to see my father. (만나다)",
     [
      "아버지를 만나러 왔습니다.",
      "아버지를 만나러 왔어요."
     ]
    ],
    [
     "Say in Korean: How many days do you plan to stay? (… 있을 예정이에요?)",
     [
      "며칠 동안 있을 예정이에요?"
     ]
    ]
   ],
   "mistake": [
    "영화 보으러 가요.",
    "영화 보러 가요.",
    "A stem that ends in a vowel, like 보-, takes -러, not -으러."
   ]
  },
  "dialogue": {
   "title": "At the information desk",
   "lines": [
    [
     "A",
     "어떻게 오셨어요?",
     "eotteoke osyeosseoyo? — How can I help you?"
    ],
    [
     "B",
     "여기에서 시내까지 어떻게 가요?",
     "yeogieseo sinaekkaji eotteoke gayo? — How do you get downtown from here?"
    ],
    [
     "A",
     "버스를 타세요.",
     "beoseureul taseyo. — Take the bus."
    ],
    [
     "B",
     "얼마나 걸리나요?",
     "eolmana geollinayo? — How long does it take?"
    ],
    [
     "A",
     "한 시간 정도 걸려요.",
     "han sigan jeongdo geollyeoyo. — It takes about an hour."
    ],
    [
     "B",
     "버스 요금은 얼마입니까?",
     "beoseu yogeumeun eolmaimnikka? — How much is the bus fare?"
    ],
    [
     "A",
     "이천 원이에요. 며칠 동안 있을 예정이에요?",
     "icheon wonieyo. myeochil dongan isseul yejeongieyo? — It is two thousand won. How many days do you plan to stay?"
    ],
    [
     "B",
     "일주일 동안 있을 거예요. 친구를 만나러 왔어요.",
     "iljuil dongan isseul geoyeyo. chingureul mannareo wasseoyo. — I will be here for a week. I came to meet a friend."
    ]
   ],
   "qs": [
    {
     "q": "How long does the bus take?",
     "a": [
      "about an hour",
      "one hour",
      "an hour"
     ]
    },
    {
     "q": "How long will B stay?",
     "a": [
      "a week",
      "one week"
     ]
    },
    {
     "q": "Why did B come?",
     "a": [
      "to meet a friend",
      "to see a friend"
     ]
    }
   ]
  },
  "text": {
   "title": "기차 여행",
   "kind": "Story",
   "paras": [
    [
     "저는 지난 주말에 친구를 만나러 서울에 갔어요. 기차를 타고 갔어요.",
     "jeoneun jinan jumare chingureul mannareo seoure gasseoyo. gichareul tago gasseoyo. — Last weekend I went to Seoul to meet a friend. I went by train."
    ],
    [
     "서울은 멀어요. 두 시간 걸렸어요. 저는 두 시간 동안 영화를 봤어요.",
     "seoureun meoreoyo. du sigan geollyeosseoyo. jeoneun du sigan dongan yeonghwareul bwasseoyo. — Seoul is far away. It took two hours. I watched a film for two hours."
    ],
    [
     "우리는 시내에서 한국 음식을 먹었어요. 저녁에 택시를 타고 호텔로 갔어요.",
     "urineun sinaeeseo hanguk eumsigeul meogeosseoyo. jeonyeoge taeksireul tago hotello gasseoyo. — We ate Korean food in the city centre. In the evening we took a taxi to the hotel."
    ]
   ],
   "qs": [
    {
     "q": "How did the writer travel to Seoul?",
     "a": [
      "by train",
      "train"
     ]
    },
    {
     "q": "How long did the journey take?",
     "a": [
      "two hours",
      "2 hours"
     ]
    },
    {
     "q": "How did they get to the hotel?",
     "a": [
      "by taxi",
      "taxi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a short trip you took in 6 to 8 sentences. Say where you went and why, how you travelled, how long it took and how long you stayed.",
   "sub": "까지 and 걸리다 for the journey, 동안 for the stay and -(으)러 for the reason.",
   "use": [
    "기차",
    "동안",
    "호텔"
   ],
   "model": [
    "저는 지난 여름에 친구를 만나러 일본에 갔어요. 먼저 기차를 타고 공항까지 갔어요. 그리고 비행기를 탔어요. 공항에서 일본까지 두 시간 걸렸어요. 우리는 일주일 동안 호텔에 있었어요. 호텔이 아주 마음에 들었어요. 매일 시내에서 맛있는 음식을 먹었어요. 정말 재미있어서 다음에 또 가고 싶어요.",
    "The reason, the journey time and the length of the stay each get their own form."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal polite speech: -습니다, -습니까, -십시오",
  "goal": "Introduce yourself and speak to a group, a customer or an interviewer in the formal polite style.",
  "can": [
   "Turn 해요 forms into -습니다 / -ㅂ니다",
   "Ask formal questions with -습니까? and make requests with -십시오",
   "Announce what you are about to do with -겠습니다"
  ],
  "words": [
   [
    "자기소개",
    "self-introduction",
    "n",
    "jagisogae"
   ],
   [
    "처음 뵙겠습니다",
    "pleased to meet you (formal)",
    "phrase",
    "cheoeum boepgetseumnida"
   ],
   [
    "회사원",
    "office worker",
    "n",
    "hoesawon"
   ],
   [
    "대단히",
    "very, greatly (formal)",
    "adv",
    "daedanhi"
   ],
   [
    "말씀",
    "words, what someone says (honorific)",
    "n",
    "malsseum"
   ],
   [
    "문장",
    "sentence",
    "n",
    "munjang"
   ],
   [
    "설명하다",
    "to explain",
    "v",
    "seolmyeonghada"
   ],
   [
    "질문에 답해 주십시오",
    "please answer the question (formal)",
    "phrase",
    "jilmune dapae jusipsio"
   ],
   [
    "번역하다",
    "to translate",
    "v",
    "beonyeokhada"
   ],
   [
    "발음",
    "pronunciation",
    "n",
    "bareum"
   ],
   [
    "고치다",
    "to correct, fix",
    "v",
    "gochida"
   ],
   [
    "알겠습니다",
    "I understand; certainly (formal)",
    "phrase",
    "algetseumnida"
   ],
   [
    "최선을 다하다",
    "to do one’s best",
    "phrase",
    "choeseoneul dahada"
   ],
   [
    "언어",
    "language",
    "n",
    "eoneo"
   ]
  ],
  "grammar": {
   "title": "The formal polite style (합니다체)",
   "summary": "Formal situations use -습니다: 방 있어요? becomes 방 있습니까? (Do you have a room?)",
   "body": [
    "해요 is polite and friendly. For a speech, an interview, an announcement or formal service, Korean uses a second polite style. Compare **방 있어요?** and **방 있습니까?** Both mean “Do you have a room?”, but the second sounds formal.",
    "After a consonant add **-습니다**, and after a vowel add **-ㅂ니다**: 있다 gives 있습니다 and 가다 gives 갑니다. The noun ending is **입니다**: **회사원입니다.** (I am an office worker.) Questions change 다 to **까**: **어떤 언어를 배우고 있습니까?** (What languages are you learning?)",
    "Formal requests end in **-(으)십시오**. The friendly **이 문장을 설명해 주세요.** becomes **이 문장을 설명해 주십시오.** (Please explain this sentence to me.)",
    "**-겠습니다** announces what you are about to do or promises it: **자기소개를 하겠습니다.** (Let me introduce myself.) **최선을 다하겠습니다.** (I will do my best.) It also appears in fixed phrases such as **처음 뵙겠습니다** and **알겠습니다**."
   ],
   "ex": [
    [
     "방 있습니까?",
     "bang itseumnikka? — Do you have a room? (formal)"
    ],
    [
     "어떤 언어를 배우고 있습니까?",
     "eotteon eoneoreul baeugo itseumnikka? — What languages are you learning? (formal)"
    ],
    [
     "이 문장을 설명해 주십시오.",
     "i munjangeul seolmyeonghae jusipsio. — Please explain this sentence to me. (formal)"
    ],
    [
     "제 발음을 고쳐 주십시오.",
     "je bareumeul gochyeo jusipsio. — Please correct my pronunciation. (formal)"
    ],
    [
     "자기소개를 하겠습니다.",
     "jagisogaereul hagetseumnida. — Let me introduce myself. (formal)"
    ],
    [
     "최선을 다하겠습니다.",
     "choeseoneul dahagetseumnida. — I will do my best. (formal)"
    ]
   ],
   "drills": [
    [
     "Make it formal: 방 있어요?",
     [
      "방 있습니까?"
     ]
    ],
    [
     "Make it formal: 이것을 번역해 주세요.",
     [
      "이것을 번역해 주십시오."
     ]
    ],
    [
     "Make it formal: 모르겠어요.",
     [
      "모르겠습니다."
     ]
    ],
    [
     "Open a presentation: Let me introduce myself.",
     [
      "자기소개를 하겠습니다."
     ]
    ],
    [
     "Promise an interviewer: I will do my best.",
     [
      "최선을 다하겠습니다."
     ]
    ],
    [
     "Make it formal: 질문에 답해 주세요.",
     [
      "질문에 답해 주십시오."
     ]
    ]
   ],
   "mistake": [
    "질문에 답해 주십시요.",
    "질문에 답해 주십시오.",
    "The ending is spelled -십시오, with 오."
   ]
  },
  "dialogue": {
   "title": "A job interview",
   "lines": [
    [
     "A",
     "이리 오십시오. 이름이 무엇입니까?",
     "iri osipsio. ireumi mueosimnikka? — Please come this way. What is your name?"
    ],
    [
     "B",
     "처음 뵙겠습니다. 제 이름은 메리입니다.",
     "cheoeum boepgetseumnida. je ireumeun meriimnida. — Pleased to meet you. My name is Mary."
    ],
    [
     "A",
     "자기소개를 해 주십시오.",
     "jagisogaereul hae jusipsio. — Please introduce yourself."
    ],
    [
     "B",
     "네, 저는 회사원입니다. 호주에서 왔습니다.",
     "ne, jeoneun hoesawonimnida. hojueseo watseumnida. — Yes. I am an office worker. I came from Australia."
    ],
    [
     "A",
     "어떤 언어를 배우고 있습니까?",
     "eotteon eoneoreul baeugo itseumnikka? — What languages are you learning?"
    ],
    [
     "B",
     "한국어를 배우고 있습니다. 일본어를 할 수 있습니다.",
     "hangugeoreul baeugo itseumnida. ilboneoreul hal su itseumnida. — I am learning Korean. I can speak Japanese."
    ],
    [
     "A",
     "알겠습니다. 와주셔서 감사합니다.",
     "algetseumnida. wajusyeoseo gamsahamnida. — I see. Thank you for coming."
    ],
    [
     "B",
     "대단히 감사합니다. 최선을 다하겠습니다.",
     "daedanhi gamsahamnida. choeseoneul dahagetseumnida. — Thank you very much. I will do my best."
    ]
   ],
   "qs": [
    {
     "q": "What is Mary’s present job?",
     "a": [
      "office worker",
      "she is an office worker"
     ]
    },
    {
     "q": "Which language can she already speak besides the one she is learning?",
     "a": [
      "Japanese"
     ]
    },
    {
     "q": "What does she promise?",
     "a": [
      "to do her best",
      "she will do her best"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are joining a Korean company. Write the self-introduction you will read aloud to about thirty new colleagues (80–120 words). Use the formal polite style throughout.",
   "sub": "A formal greeting, your name, background and languages, one request, and a closing promise, all with -습니다, -십시오 or -겠습니다.",
   "use": [
    "회사원",
    "발음",
    "처음 뵙겠습니다"
   ],
   "model": [
    "여러분, 안녕하십니까? 처음 뵙겠습니다. 저는 오늘부터 여러분과 함께 일하게 된 메리입니다. 잠깐 자기소개를 하겠습니다. 저는 호주에서 왔습니다. 대학에서 경제를 공부했고, 졸업 후에는 호주에서 삼 년 동안 회사원으로 일했습니다. 저는 영어와 일본어를 할 수 있습니다. 한국어는 작년부터 배우고 있지만 아직 잘 못합니다. 그래서 부탁이 하나 있습니다. 저와 이야기할 때는 조금 천천히 말씀해 주십시오. 그리고 제 발음이 틀리면 고쳐 주십시오. 저는 한국 음식과 한국 영화를 아주 좋아합니다. 이 근처에 좋은 식당이 있으면 저에게 알려 주십시오. 아직 모르는 것이 많지만 열심히 배우겠습니다. 여러분께 도움이 되는 동료가 되도록 최선을 다하겠습니다. 앞으로 잘 부탁드립니다. 감사합니다.",
    "Every sentence keeps the formal ending, and -겠습니다 marks the opening and the promise."
   ]
  },
  "situations": [
   {
    "prompt": "You are about to give a talk to an audience of strangers at a company event. Announce that you will introduce yourself.",
    "criteria": [
     "Uses the formal ending -겠습니다",
     "Does not use 해 or 해요"
    ],
    "model": [
     "자기소개를 하겠습니다.",
     "jagisogaereul hagetseumnida. — Let me introduce myself."
    ],
    "evidence": [
     "자기소개를 해도 되겠습니까?",
     "jagisogaereul haedo doegetseumnikka? — May I introduce myself?"
    ]
   },
   {
    "prompt": "After class you chat with a Korean classmate whom you know a little. Ask politely, but not stiffly, for help with your pronunciation.",
    "criteria": [
     "Uses friendly polite -아/어 주세요",
     "Does not use the stiff -십시오",
     "Uses 제, not 내"
    ],
    "model": [
     "제 발음을 고쳐 주세요.",
     "je bareumeul gochyeo juseyo. — Please correct my pronunciation."
    ],
    "evidence": [
     "이 문장을 설명해 주세요.",
     "i munjangeul seolmyeonghae juseyo. — Please explain this sentence to me."
    ]
   },
   {
    "prompt": "You are interpreting at an official meeting. You did not catch what the director said. Ask the director to say it once more.",
    "criteria": [
     "Ends in formal -십시오",
     "Uses honorific 말씀하다, not 말하다"
    ],
    "model": [
     "다시 한 번 말씀해 주십시오.",
     "dasi han beon malsseumhae jusipsio. — Please say it again."
    ],
    "evidence": [
     "천천히 말씀해 주십시오.",
     "cheoncheonhi malsseumhae jusipsio. — Please speak slowly."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "아무리 말해도: conceding a point",
  "goal": "Grant a fact or a possibility and still hold to your main point.",
  "can": [
   "Say “no matter how” with 아무리 … -아/어도",
   "Say “even if” with -더라도",
   "Link sentences with 그럼에도 불구하고"
  ],
  "words": [
   [
    "비록",
    "although (signals a coming concession)",
    "adv",
    "birok"
   ],
   [
    "아무리",
    "no matter how",
    "adv",
    "amuri"
   ],
   [
    "소용없다",
    "to be no use",
    "adj",
    "soyongeopda"
   ],
   [
    "상태",
    "state, condition",
    "n",
    "sangtae"
   ],
   [
    "변하다",
    "to change",
    "v",
    "byeonhada"
   ],
   [
    "화학적",
    "chemical",
    "adj",
    "hwahakjeok"
   ],
   [
    "물리적",
    "physical",
    "adj",
    "mullijeok"
   ],
   [
    "무대",
    "stage",
    "n",
    "mudae"
   ],
   [
    "공연",
    "performance, show",
    "n",
    "gongyeon"
   ],
   [
    "취소하다",
    "to cancel",
    "v",
    "chwisohada"
   ],
   [
    "가치",
    "value, worth",
    "n",
    "gachi"
   ],
   [
    "독특한",
    "distinctive",
    "adj",
    "dokteukan"
   ],
   [
    "낫다",
    "to be better",
    "adj",
    "natda"
   ],
   [
    "그럼에도 불구하고",
    "nevertheless",
    "conj",
    "geureomedo bulguhago"
   ]
  ],
  "grammar": {
   "title": "Concession: -아/어도, -더라도 and 그럼에도 불구하고",
   "summary": "-아/어도 grants something without giving way: 아무리 말해도 소용없어. (No matter how many times I say it, it’s no use.)",
   "body": [
    "**-아/어도** means “even if” or “even though”. With **아무리** in front it means “no matter how much”: **아무리 말해도 소용없어.** (No matter how many times I say it, it’s no use.)",
    "**-더라도** also means “even if”. It often presents a supposed case, as here: **그것의 물리적 상태가 변하더라도, 화학적 상태에는 변함이 없다.** (Although its physical state may change, its chemical state remains the same.) After a noun it is 이더라도: **조금이더라도 없는 것보단 낫다.** (Even a little is better than nothing.)",
    "**-는 한이 있더라도** names an extreme price the speaker would accept: **무대에서 쓰러지는 한이 있더라도 공연을 취소할 수는 없습니다.** (Even if I collapse on stage, I cannot cancel the show.)",
    "**비록** at the start of a clause warns that a concession is coming, and the clause then ends in a form such as -지만 or -더라도. The reading text has **비록 작지만** (although it is small).",
    "Between sentences, formal Korean uses **그럼에도 불구하고** (nevertheless): **그럼에도 불구하고, 세계에는 경험할 가치가 있는 커피를 마시는 많은 독특한 방법들이 있습니다.**"
   ],
   "ex": [
    [
     "아무리 말해도 소용없어.",
     "amuri malhaedo soyongeopseo. — No matter how many times I say it, it’s no use."
    ],
    [
     "그것의 물리적 상태가 변하더라도, 화학적 상태에는 변함이 없다.",
     "geugeosui mullijeok sangtaega byeonhadeorado, hwahakjeok sangtaeeneun byeonhami eopda. — Although its physical state may change, its chemical state remains the same."
    ],
    [
     "조금이더라도 없는 것보단 낫다.",
     "jogeumideorado eomneun geotbodan natda. — Even a little is better than nothing."
    ],
    [
     "무대에서 쓰러지는 한이 있더라도 공연을 취소할 수는 없습니다.",
     "mudaeeseo sseureojineun hani itdeorado gongyeoneul chwisohal suneun eopseumnida. — Even if I collapse on stage, I cannot cancel the show."
    ],
    [
     "그럼에도 불구하고, 세계에는 경험할 가치가 있는 커피를 마시는 많은 독특한 방법들이 있습니다.",
     "geureomedo bulguhago, segyeeneun gyeongheomhal gachiga inneun keopireul masineun maneun dokteukan bangbeopdeuri itseumnida. — Nevertheless, there are many distinctive ways of drinking coffee around the world that are worth experiencing."
    ]
   ],
   "drills": [
    [
     "Say in casual Korean: No matter how many times I say it, it’s no use.",
     [
      "아무리 말해도 소용없어."
     ]
    ],
    [
     "Say in plain written style (-다): Even a little is better than nothing.",
     [
      "조금이더라도 없는 것보단 낫다."
     ]
    ],
    [
     "Give the two-word formal linker that means “nevertheless”.",
     [
      "그럼에도 불구하고"
     ]
    ],
    [
     "Complete with “even if it changes”: 그것의 물리적 상태가 ___, 화학적 상태에는 변함이 없다.",
     [
      "변하더라도"
     ]
    ],
    [
     "Complete with “no matter how”: ___ 말해도 소용없어.",
     [
      "아무리"
     ]
    ],
    [
     "Tell the audience formally: Even if I collapse on stage, I cannot cancel the show.",
     [
      "무대에서 쓰러지는 한이 있더라도 공연을 취소할 수는 없습니다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The singer has a fever",
   "lines": [
    [
     "A",
     "열이 나요? 오늘 공연을 취소하는 게 좋을 것 같아요.",
     "yeori nayo? oneul gongyeoneul chwisohaneun ge joeul geot gatayo. — Do you have a fever? I think it would be better to cancel today’s show."
    ],
    [
     "B",
     "무대에서 쓰러지는 한이 있더라도 공연을 취소할 수는 없습니다.",
     "mudaeeseo sseureojineun hani itdeorado gongyeoneul chwisohal suneun eopseumnida. — Even if I collapse on stage, I cannot cancel the show."
    ],
    [
     "A",
     "아무리 말해도 소용이 없어요. 그럼 병원에 가 보세요.",
     "amuri malhaedo soyongi eopseoyo. geureom byeongwone ga boseyo. — It’s no use however much I say. Then do go to the hospital."
    ],
    [
     "B",
     "시간이 별로 없어요.",
     "sigani byeollo eopseoyo. — I don’t have much time."
    ],
    [
     "A",
     "그럼 물 좀 드세요. 조금이더라도 없는 것보단 나아요.",
     "geureom mul jom deuseyo. jogeumideorado eomneun geotbodan naayo. — Then do drink some water. Even a little is better than nothing."
    ],
    [
     "B",
     "네, 고맙습니다. 최선을 다하겠습니다.",
     "ne, gomapseumnida. choeseoneul dahagetseumnida. — Yes, thank you. I will do my best."
    ]
   ],
   "qs": [
    {
     "q": "What does A suggest first?",
     "a": [
      "cancelling the show",
      "cancel the show"
     ]
    },
    {
     "q": "What would B rather risk than cancel?",
     "a": [
      "collapsing on stage",
      "collapse on stage"
     ]
    },
    {
     "q": "Why does B not go to the hospital?",
     "a": [
      "not much time",
      "no time",
      "there is not much time"
     ]
    }
   ]
  },
  "text": {
   "title": "쿡 제도 (The Cook Islands)",
   "kind": "Article",
   "paras": [
    [
     "쿡 제도는 남태평양 한가운데 폴리네시아에 위치하며, 뉴질랜드와 자유연합을 맺은 섬 국가입니다. 220만 제곱킬로미터의 바다 위에 15개의 섬이 흩어져 있는 군도이다.",
     "kuk jedoneun namtaepyeongyang hangaunde pollinesiae wichihamyeo, nyujillaendeuwa jayuyeonhabeul maejeun seom gukgaimnida. 220man jegopkillomiteoui bada wie 15gaeui seomi heuteojyeo inneun gundoida. — The Cook Islands are an island country in free association with New Zealand, located in Polynesia, in the middle of the South Pacific Ocean. It is an archipelago with 15 islands spread out over 2.2 million km² of ocean."
    ],
    [
     "비록 작지만, 그것은 몇몇 나이 드신 방문객들에게 대규모의 관광호텔과 다른 유관 시설들이 없는 상태의 옛 하와이의 모습을 떠올리게 합니다.",
     "birok jakjiman, geugeoseun myeonmyeot nai deusin bangmungaekdeurege daegyumoui gwangwanghotelgwa dareun yugwan siseoldeuri eomneun sangtaeui yet hawaiui moseubeul tteoollige hamnida. — Although small, it reminds some elderly visitors of the old Hawaii, without all the large tourist hotels and other facilities."
    ],
    [
     "쿡 아일랜드는 도시가 없지만 15개의 다양한 섬으로 구성되어 있다. 주요 섬으로는 라로통가(Rarotonga), 아이투타키(Aitutaki)가 있다.",
     "kuk aillaendeuneun dosiga eopjiman 15gaeui dayanghan seomeuro guseongdoeeo itda. juyo seomeuroneun rarotongga(Rarotonga), aitutaki(Aitutaki)ga itda. — The Cook Islands do not have any cities but are composed of 15 different islands. The main ones are Rarotonga and Aitutaki."
    ]
   ],
   "qs": [
    {
     "q": "How many islands are there?",
     "a": [
      "15",
      "fifteen"
     ]
    },
    {
     "q": "What do the islands remind some older visitors of?",
     "a": [
      "old Hawaii",
      "the old Hawaii",
      "Hawaii"
     ]
    },
    {
     "q": "What do the islands not have, according to the last paragraph?",
     "a": [
      "cities",
      "any cities"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal service and humble forms: 여쭤보다, 드리다, 말씀",
  "goal": "Handle calls, visitors and requests at work with honorific and humble verbs, and drop back to casual speech with a friend.",
  "can": [
   "Offer help with -아/어 드릴까요?",
   "Ask permission humbly with 여쭤봐도 되겠습니까?",
   "Switch between formal, polite and casual register in one task"
  ],
  "words": [
   [
    "여쭤봐도 되겠습니까",
    "may I ask? (humble, formal)",
    "phrase",
    "yeojjwobwado doegetseumnikka"
   ],
   [
    "드리다",
    "to give (humble)",
    "v",
    "deurida"
   ],
   [
    "말씀드리다",
    "to tell (humble)",
    "v",
    "malsseumdeurida"
   ],
   [
    "도와드릴까요",
    "shall I help you? (humble offer)",
    "phrase",
    "dowadeurilkkayo"
   ],
   [
    "남기다",
    "to leave (a message)",
    "v",
    "namgida"
   ],
   [
    "메모",
    "note, message",
    "n",
    "memo"
   ],
   [
    "손님",
    "guest, customer",
    "n",
    "sonnim"
   ],
   [
    "고객",
    "client, customer",
    "n",
    "gogaek"
   ],
   [
    "만족",
    "satisfaction",
    "n",
    "manjok"
   ],
   [
    "사무실",
    "office",
    "n",
    "samusil"
   ],
   [
    "상사",
    "superior, boss",
    "n",
    "sangsa"
   ],
   [
    "돌아오다",
    "to come back",
    "v",
    "doraoda"
   ],
   [
    "부탁",
    "request, favour",
    "n",
    "butak"
   ]
  ],
  "grammar": {
   "title": "Formal register at work: raising the other, lowering yourself",
   "summary": "Humble 드리다 replaces 주다 when you act for someone you respect: 어떻게 도와드릴까요? (How may I help you?)",
   "body": [
    "Formal service language works in two directions. **-(으)시-** raises the other person’s action, and **humble verbs** lower your own. In **전하실 말씀 있으시면 남겨주세요.** (If you have a message, please leave it) both 전하실 and 있으시면 contain 시, because the caller is the one with the message.",
    "When you do something for a respected person, 주다 becomes **드리다**: **어떻게 도와드릴까요?** (How may I help you?) **물 좀 가져다 드릴까요?** (Shall I get some water for you?) **도움을 드리기 위해서 최선을 다하겠습니다.** (We will do our best to help you.)",
    "When you ask a superior something, 물어보다 becomes **여쭤보다**. Compare the casual **이유를 물어봐도 돼?** (Can I ask why?) with **뭐 좀 여쭤봐도 되겠습니까?** (Can I ask you something?)",
    "**말씀** is a respectful word for what the other person says, and in **말씀드리다** it is a humble word for what you say: **저는 제가 아는 한에서만 말씀드릴 수 있습니다.** (I can only tell you what I know.)",
    "One sentence can mix registers, because the humble verb looks at the person it is done for and the ending looks at the listener. In **내가 도착했다고 아버지에게 말씀드려 줘.** (Tell my father that I’ve arrived) 말씀드리다 respects the father, while 줘, as in **전화해 줘.** (Call me), is casual because the listener is a friend or sibling."
   ],
   "ex": [
    [
     "어떻게 도와드릴까요?",
     "eotteoke dowadeurilkkayo? — How may I help you?"
    ],
    [
     "뭐 좀 여쭤봐도 되겠습니까?",
     "mwo jom yeojjwobwado doegetseumnikka? — Can I ask you something? (formal, humble)"
    ],
    [
     "부탁 하나 드려도 되겠습니까?",
     "butak hana deuryeodo doegetseumnikka? — Can I ask you a favour? (formal, humble)"
    ],
    [
     "전하실 말씀 있으시면 남겨주세요.",
     "jeonhasil malsseum isseusimyeon namgyeojuseyo. — If you have a message, please leave it."
    ],
    [
     "저는 제가 아는 한에서만 말씀드릴 수 있습니다.",
     "jeoneun jega aneun haneseoman malsseumdeuril su itseumnida. — I can only tell you what I know."
    ],
    [
     "내가 도착했다고 아버지에게 말씀드려 줘.",
     "naega dochakaetdago abeojiege malsseumdeuryeo jwo. — Tell my father that I’ve arrived. (to a friend or sibling)"
    ]
   ],
   "drills": [
    [
     "Greet a customer at the service desk: How may I help you?",
     [
      "어떻게 도와드릴까요?"
     ]
    ],
    [
     "Ask your director, very formally: Can I ask you a favour?",
     [
      "부탁 하나 드려도 되겠습니까?"
     ]
    ],
    [
     "Ask a senior colleague, very formally: Can I ask you something? (뭐 좀 …)",
     [
      "뭐 좀 여쭤봐도 되겠습니까?"
     ]
    ],
    [
     "Ask a close friend: Can I ask why? (이유를 …)",
     [
      "이유를 물어봐도 돼?"
     ]
    ],
    [
     "Tell a caller politely: If you have a message, please leave it.",
     [
      "전하실 말씀 있으시면 남겨주세요."
     ]
    ],
    [
     "Tell your younger brother: Tell Father that I’ve arrived.",
     [
      "내가 도착했다고 아버지에게 말씀드려 줘."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A call to the office",
   "lines": [
    [
     "A",
     "안녕하세요? 어떻게 도와드릴까요?",
     "annyeonghaseyo? eotteoke dowadeurilkkayo? — Hello. How may I help you?"
    ],
    [
     "B",
     "안녕하세요? 톰 씨 지금 사무실에 계세요?",
     "annyeonghaseyo? tom ssi jigeum samusire gyeseyo? — Hello. Is Tom in the office now?"
    ],
    [
     "A",
     "죄송합니다. 지금 사무실에 안 계세요. 전하실 말씀 있으시면 남겨주세요.",
     "joesonghamnida. jigeum samusire an gyeseyo. jeonhasil malsseum isseusimyeon namgyeojuseyo. — I’m sorry. He is not in the office now. If you have a message, please leave it."
    ],
    [
     "B",
     "뭐 좀 여쭤봐도 되겠습니까? 언제 돌아올 예정이에요?",
     "mwo jom yeojjwobwado doegetseumnikka? eonje doraol yejeongieyo? — May I ask you something? When does he plan to come back?"
    ],
    [
     "A",
     "저는 제가 아는 한에서만 말씀드릴 수 있습니다. 내일 돌아올 거예요.",
     "jeoneun jega aneun haneseoman malsseumdeuril su itseumnida. naeil doraol geoyeyo. — I can only tell you what I know. He will be back tomorrow."
    ],
    [
     "B",
     "그럼, 그가 돌아오면 메모를 전해주세요.",
     "geureom, geuga doraomyeon memoreul jeonhaejuseyo. — Then please give him the message when he comes back."
    ],
    [
     "A",
     "네, 알겠습니다.",
     "ne, algetseumnida. — Yes, certainly."
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom not at the moment?",
     "a": [
      "in the office",
      "the office",
      "at the office"
     ]
    },
    {
     "q": "When will he be back?",
     "a": [
      "tomorrow"
     ]
    },
    {
     "q": "What will A pass on to Tom?",
     "a": [
      "a message",
      "the message",
      "a note"
     ]
    }
   ]
  },
  "text": {
   "title": "손님과 고객 (Notes from a staff handbook)",
   "kind": "Article",
   "paras": [
    [
     "우리는 고객의 만족을 위해서 최선을 다한다. 손님이 오셨어요? 그럼 \"어떻게 도와드릴까요?\"라고 말하세요.",
     "urineun gogaegui manjogeul wihaeseo choeseoneul dahanda. sonnimi osyeosseoyo? geureom \"eotteoke dowadeurilkkayo?\"rago malhaseyo. — We do our best for the satisfaction of our customers. Has a customer arrived? Then say, “How may I help you?”"
    ],
    [
     "손님이 찾는 사람이 사무실에 없어요? 그럼 \"전하실 말씀 있으시면 남겨주세요.\"라고 말하세요.",
     "sonnimi channeun sarami samusire eopseoyo? geureom \"jeonhasil malsseum isseusimyeon namgyeojuseyo.\"rago malhaseyo. — Is the person the visitor is looking for not in the office? Then say, “If you have a message, please leave it.”"
    ],
    [
     "상사의 사무실로 들어가기 전에 먼저 \"뭐 좀 여쭤봐도 되겠습니까?\"라고 말하세요.",
     "sangsaui samusillo deureogagi jeone meonjeo \"mwo jom yeojjwobwado doegetseumnikka?\"rago malhaseyo. — Before you go into your boss’s office, first say, “May I ask you something?”"
    ]
   ],
   "qs": [
    {
     "q": "What should staff offer when the person is out?",
     "a": [
      "to take a message",
      "a message",
      "taking a message"
     ]
    },
    {
     "q": "Whose satisfaction matters most?",
     "a": [
      "the customer’s",
      "customers",
      "the customers’"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel reception. A guest whom you have never met walks up to the desk. Open the conversation by offering help.",
    "criteria": [
     "Uses humble 드리다, not 주다",
     "Uses a polite question ending"
    ],
    "model": [
     "제가 좀 도와 드릴까요?",
     "jega jom dowa deurilkkayo? — Can I help you?"
    ],
    "evidence": [
     "물 좀 가져다 드릴까요?",
     "mul jom gajyeoda deurilkkayo? — Shall I get some water for you?"
    ]
   },
   {
    "prompt": "You are at the station and your younger sister is going home ahead of you. Ask her to tell your father that you have arrived.",
    "criteria": [
     "Uses humble 말씀드리다 for speaking to the father",
     "Ends in casual 줘 because the listener is your younger sister"
    ],
    "model": [
     "내가 도착했다고 아버지에게 말씀드려 줘.",
     "naega dochakaetdago abeojiege malsseumdeuryeo jwo. — Tell my father that I’ve arrived."
    ],
    "evidence": [
     "전화해 줘.",
     "jeonhwahae jwo. — Call me. (casual 줘 to someone close)"
    ]
   },
   {
    "prompt": "You are a new employee. The company president passes you in the corridor and you need a favour. Ask whether you may make a request.",
    "criteria": [
     "Uses humble 드리다 with 부탁",
     "Asks permission with the formal ending -되겠습니까?"
    ],
    "model": [
     "부탁 하나 드려도 되겠습니까?",
     "butak hana deuryeodo doegetseumnikka? — Can I ask you a favour?"
    ],
    "evidence": [
     "뭐 좀 여쭤봐도 되겠습니까?",
     "mwo jom yeojjwobwado doegetseumnikka? — Can I ask you something?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "-게 하다, -도록: making, letting, preventing",
  "goal": "Say who makes, lets or stops someone doing something, and what effect a thing has on people.",
  "can": [
   "Say “make someone …” with -게 하다 / -게 만들다",
   "Say “let” and “prevent” with -도록",
   "Warn someone with -지 않도록"
  ],
  "words": [
   [
    "기분",
    "mood, feeling",
    "n",
    "gibun"
   ],
   [
    "설득하다",
    "to persuade",
    "v",
    "seoldeukhada"
   ],
   [
    "막다",
    "to block, prevent",
    "v",
    "makda"
   ],
   [
    "귀찮다",
    "to be a bother, annoying",
    "adj",
    "gwichanta"
   ],
   [
    "조심하다",
    "to be careful",
    "v",
    "josimhada"
   ],
   [
    "주의하다",
    "to pay attention, beware",
    "v",
    "juuihada"
   ],
   [
    "궁금하다",
    "to be curious, wonder",
    "adj",
    "gunggeumhada"
   ],
   [
    "연설",
    "speech",
    "n",
    "yeonseol"
   ],
   [
    "감동시켰다",
    "moved, impressed (someone)",
    "v",
    "gamdongsikyeotda"
   ],
   [
    "겉모습",
    "outward appearance",
    "n",
    "geonmoseup"
   ],
   [
    "행복하다",
    "to be happy",
    "adj",
    "haengbokhada"
   ],
   [
    "가끔",
    "sometimes",
    "adv",
    "gakkeum"
   ],
   [
    "상하다",
    "to be hurt, be spoiled",
    "v",
    "sanghada"
   ],
   [
    "화나다",
    "to get angry",
    "v",
    "hwanada"
   ]
  ],
  "grammar": {
   "title": "Causing, letting and preventing: -게 하다, -게 만들다, -도록",
   "summary": "-게 하다 makes someone do or feel something: 그는 나를 기다리게 했다. (He kept me waiting.)",
   "body": [
    "Add **-게 하다** to a verb or adjective stem to say that someone or something causes the action or the feeling: **그는 나를 기다리게 했다.** (He kept me waiting.) Depending on the context it can also mean “let”. The negative gives “not let”: **톰은 그들을 못 들어 가게 했다.** (Tom wouldn’t let them in.)",
    "**-게 만들다** also means “make”. In the attested sentences it presents the effect something has: **이것은 날 행복하게 만들지 못한다.** (This does not make me happy.) **날 너무 화나게 만들었어.** (It made me very angry.)",
    "**-도록 하다** can mean “let” or “arrange for”: **톰은 가끔 내가 톰의 차를 쓰도록 해줘.** (Tom sometimes lets me use his car.)",
    "**-도록** also goes with verbs of persuading and preventing: **톰은 메리가 그걸 못 하도록 막았어.** (Tom prevented Mary from doing that.) In warnings, **-지 않도록** means “so as not to”: **감기 걸리지 않도록 조심하세요.** (Be careful not to catch a cold.)",
    "Some 하다 verbs have a ready-made partner in **시키다**: **그의 연설은 우리를 매우 감동시켰다.** (His speech impressed us very much.)"
   ],
   "ex": [
    [
     "그는 나를 기다리게 했다.",
     "geuneun nareul gidarige haetda. — He kept me waiting."
    ],
    [
     "이것은 날 행복하게 만들지 못한다.",
     "igeoseun nal haengbokage mandeulji motanda. — This does not make me happy."
    ],
    [
     "톰은 가끔 내가 톰의 차를 쓰도록 해줘.",
     "tomeun gakkeum naega tomui chareul sseudorok haejwo. — Tom sometimes lets me use his car."
    ],
    [
     "톰은 메리가 그걸 못 하도록 막았어.",
     "tomeun meriga geugeol mot hadorok magasseo. — Tom prevented Mary from doing that."
    ],
    [
     "감기 걸리지 않도록 조심하세요.",
     "gamgi geolliji antorok josimhaseyo. — Be careful not to catch a cold."
    ],
    [
     "그의 연설은 우리를 매우 감동시켰다.",
     "geuui yeonseoreun urireul maeu gamdongsikyeotda. — His speech impressed us very much."
    ]
   ],
   "drills": [
    [
     "Say in plain style (-다): He kept me waiting.",
     [
      "그는 나를 기다리게 했다.",
      "그는 나를 기다리게 만들었다."
     ]
    ],
    [
     "Say politely: Be careful not to catch a cold.",
     [
      "감기 걸리지 않도록 조심하세요.",
      "감기에 걸리지 않도록 조심하세요."
     ]
    ],
    [
     "Say casually: It made me very angry. (날 너무 …)",
     [
      "날 너무 화나게 만들었어.",
      "날 너무 화나게 했어."
     ]
    ],
    [
     "Say casually: Sorry if I offended you. (기분 …)",
     [
      "기분 상하게 했다면 미안해."
     ]
    ],
    [
     "Complete with “so that she could not”: 톰은 메리가 그걸 ___ 막았어.",
     [
      "못 하도록",
      "못하도록"
     ]
    ],
    [
     "Say in plain style (-다): His speech impressed us very much.",
     [
      "그의 연설은 우리를 매우 감동시켰다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the meeting",
   "lines": [
    [
     "A",
     "너무 오래 기다리게 해서 미안해.",
     "neomu orae gidarige haeseo mianhae. — I’m sorry I kept you waiting so long."
    ],
    [
     "B",
     "괜찮아. 연설은 재미있었어?",
     "gwaenchana. yeonseoreun jaemiisseosseo? — It’s OK. Was the speech interesting?"
    ],
    [
     "A",
     "응, 정말 재미있었어! 우리를 행복하게 만들었어.",
     "eung, jeongmal jaemiisseosseo! urireul haengbokage mandeureosseo. — Yes, it was really fun! It made us happy."
    ],
    [
     "B",
     "저게 날 궁금하게 하네. 무슨 말을 했어?",
     "jeoge nal gunggeumhage hane. museun mareul haesseo? — That makes me curious. What did he say?"
    ],
    [
     "A",
     "겉모습에 속지 않도록 주의하라. 그렇게 말했어.",
     "geonmoseube sokji antorok juuihara. geureoke malhaesseo. — “Beware of being deceived by appearances.” That’s what he said."
    ],
    [
     "B",
     "그래. 톰도 거기 있었어?",
     "geurae. tomdo geogi isseosseo? — I see. Was Tom there too?"
    ],
    [
     "A",
     "아니. 톰을 설득할 수 없었어. 톰은 안 왔어.",
     "ani. tomeul seoldeukal su eopseosseo. tomeun an wasseo. — No. I couldn’t persuade him. Tom didn’t come."
    ],
    [
     "B",
     "자꾸 귀찮게 하지 마.",
     "jakku gwichanke haji ma. — Don’t keep bothering him."
    ]
   ],
   "qs": [
    {
     "q": "Why does A apologise?",
     "a": [
      "for keeping B waiting",
      "B had to wait"
     ]
    },
    {
     "q": "What did the speaker warn people about?",
     "a": [
      "appearances",
      "being deceived by appearances",
      "outward appearance"
     ]
    },
    {
     "q": "Did Tom come?",
     "a": [
      "no",
      "no, he did not come"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-기, -음, -다는 것: turning clauses into nouns",
  "goal": "Talk about actions, facts and problems as things you can judge, deny or remember.",
  "can": [
   "Judge an activity with -기 쉽다 / 어렵다",
   "Name a fact with -다는 사실 / -다는 것",
   "Open an argument with 문제는 … -다는 것이다"
  ],
  "words": [
   [
    "사실",
    "fact, truth",
    "n",
    "sasil"
   ],
   [
    "부인하다",
    "to deny",
    "v",
    "bu'inhada"
   ],
   [
    "훔치다",
    "to steal",
    "v",
    "humchida"
   ],
   [
    "충분하다",
    "to be enough",
    "adj",
    "chungbunhada"
   ],
   [
    "문법",
    "grammar",
    "n",
    "munbeop"
   ],
   [
    "한자",
    "Chinese characters",
    "n",
    "hanja"
   ],
   [
    "예외",
    "exception",
    "n",
    "ye'oe"
   ],
   [
    "잊다",
    "to forget",
    "v",
    "itda"
   ],
   [
    "깨닫다",
    "to realise",
    "v",
    "kkaedatda"
   ],
   [
    "세상",
    "the world",
    "n",
    "sesang"
   ],
   [
    "노래하다",
    "to sing",
    "v",
    "noraehada"
   ],
   [
    "협력",
    "cooperation",
    "n",
    "hyeomnyeok"
   ],
   [
    "선택",
    "choice",
    "n",
    "seontaek"
   ],
   [
    "최선",
    "the best (option, effort)",
    "n",
    "choeseon"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: -기, -(으)ㅁ, -는 것, -다는 것",
   "summary": "-기 turns a verb into a noun you can judge: 이 책은 읽기 쉽다. (This book is easy to read.)",
   "body": [
    "**-기** names an activity. It goes with words such as 쉽다, 어렵다, 싫다, 좋아하다 and 시작하다: **한자는 배우기 어렵습니다.** (Chinese characters are difficult to learn.) **그는 노래하기를 좋아한다.** (He loves singing.)",
    "**-(으)ㄴ/는 것** names an action or event and is the most general choice: **갑자기, 그들은 늦은 것을 깨달았어요.** (Suddenly, they realised that it was late.)",
    "To name the content of a statement, put it in the plain -다 form and add **-는 것** or **-는 사실**. So -다는 것 is “that …” and -다는 사실 is “the fact that …”: **그는 돈을 훔쳤다는 사실을 부인했다.** (He denied having stolen the money.) **예외가 있다는 것을 잊지 말아주세요.** (Don’t forget that there are exceptions.)",
    "A useful opening for an argument is **문제는 … -다는 것이다**: **문제는 우리는 시간이 충분하지 않다는 것이다.** (The problem is that we don’t have enough time.)",
    "**-(으)ㅁ** also makes a noun and is common in formal writing. After 이다 it gives 임: 바라건대, 대부분의 사람은 다른 사람들과 협력하는 것이 장기적으로 **최선의 선택임을** 깨달을 것입니다. (Hopefully, most people will realise that cooperating with others is the best choice in the long run.)"
   ],
   "ex": [
    [
     "이 책은 읽기 쉽다.",
     "i chaegeun ilgi swipda. — This book is easy to read."
    ],
    [
     "한자는 배우기 어렵습니다.",
     "hanjaneun baeugi eoryeopseumnida. — Chinese characters are difficult to learn."
    ],
    [
     "문제는 우리는 시간이 충분하지 않다는 것이다.",
     "munjeneun urineun sigani chungbunhaji antaneun geosida. — The problem is that we don’t have enough time."
    ],
    [
     "그는 돈을 훔쳤다는 사실을 부인했다.",
     "geuneun doneul humchyeotdaneun sasireul buinhaetda. — He denied having stolen the money."
    ],
    [
     "예외가 있다는 것을 잊지 말아주세요.",
     "yeoega itdaneun geoseul itji marajuseyo. — Don’t forget that there are exceptions."
    ],
    [
     "세상이 변하고 있다는 사실을 사람들은 알아야 한다.",
     "sesangi byeonhago itdaneun sasireul saramdeureun araya handa. — People should understand that the world is changing."
    ]
   ],
   "drills": [
    [
     "Say in plain style (-다): This book is easy to read.",
     [
      "이 책은 읽기 쉽다."
     ]
    ],
    [
     "Say formally (-습니다): Chinese characters are difficult to learn.",
     [
      "한자는 배우기 어렵습니다."
     ]
    ],
    [
     "Say politely: Don’t forget that there are exceptions.",
     [
      "예외가 있다는 것을 잊지 말아주세요.",
      "예외가 있다는 것을 잊지 마세요."
     ]
    ],
    [
     "Say in plain style (-다): He denied having stolen the money.",
     [
      "그는 돈을 훔쳤다는 사실을 부인했다.",
      "그는 돈을 훔쳤다는 것을 부인했다."
     ]
    ],
    [
     "Say in plain style (-다): He loves singing.",
     [
      "그는 노래하기를 좋아한다.",
      "그는 노래하는 것을 좋아한다."
     ]
    ],
    [
     "Complete with “that … is not enough”: 문제는 우리는 시간이 충분하지 ___ 것이다.",
     [
      "않다는"
     ]
    ]
   ],
   "mistake": [
    "한자는 배움 어렵습니다.",
    "한자는 배우기 어렵습니다.",
    "Before 쉽다 and 어렵다 the verb takes -기, not -(으)ㅁ."
   ]
  },
  "dialogue": {
   "title": "Is Korean hard?",
   "lines": [
    [
     "A",
     "한국어를 배우기 어려워요?",
     "hangugeoreul baeugi eoryeowoyo? — Is Korean hard to learn?"
    ],
    [
     "B",
     "문법은 이해하기 정말 어려워요. 그리고 문제는 시간이 충분하지 않다는 거예요.",
     "munbeobeun ihaehagi jeongmal eoryeowoyo. geurigo munjeneun sigani chungbunhaji antaneun geoyeyo. — The grammar is really hard to understand. And the problem is that there isn’t enough time."
    ],
    [
     "A",
     "한자를 배우고 있어요?",
     "hanjareul baeugo isseoyo? — Are you learning Chinese characters?"
    ],
    [
     "B",
     "아니요. 한자는 배우기 어렵습니다. 지금은 이 책을 읽고 있어요.",
     "aniyo. hanjaneun baeugi eoryeopseumnida. jigeumeun i chaegeul ilgo isseoyo. — No. Chinese characters are difficult to learn. At the moment I’m reading this book."
    ],
    [
     "A",
     "그 책은 어때요?",
     "geu chaegeun eottaeyo? — How is the book?"
    ],
    [
     "B",
     "이 책은 읽기 쉬워요. 하지만 예외가 많아요.",
     "i chaegeun ilgi swiwoyo. hajiman yeoega manayo. — This book is easy to read. But there are many exceptions."
    ],
    [
     "A",
     "예외가 있다는 것을 잊지 말아주세요!",
     "yeoega itdaneun geoseul itji marajuseyo! — Don’t forget that there are exceptions!"
    ]
   ],
   "qs": [
    {
     "q": "What does B find really hard to understand?",
     "a": [
      "grammar",
      "the grammar"
     ]
    },
    {
     "q": "What is B short of?",
     "a": [
      "time",
      "enough time"
     ]
    },
    {
     "q": "What does A remind B of?",
     "a": [
      "exceptions",
      "there are exceptions"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "때문에, (으)로 인해, 그 결과: cause and effect",
  "goal": "Explain what caused something and what followed, in conversation and in a written report.",
  "can": [
   "Give a cause with 때문에 and -기 때문에",
   "Use (으)로 인해 in announcements and reports",
   "Carry a cause into the next sentence with 그 결과 and 이러한 이유로"
  ],
  "words": [
   [
    "오해",
    "misunderstanding",
    "n",
    "ohae"
   ],
   [
    "소음",
    "noise",
    "n",
    "so'eum"
   ],
   [
    "수면",
    "sleep (formal)",
    "n",
    "sumyeon"
   ],
   [
    "부족",
    "lack, shortage",
    "n",
    "bujok"
   ],
   [
    "건강",
    "health",
    "n",
    "geon'gang"
   ],
   [
    "점차",
    "gradually",
    "adv",
    "jeomcha"
   ],
   [
    "결과",
    "result",
    "n",
    "gyeolgwa"
   ],
   [
    "덕분에",
    "thanks to",
    "phrase",
    "deokbune"
   ],
   [
    "이유",
    "reason",
    "n",
    "iyu"
   ],
   [
    "원인",
    "cause",
    "n",
    "wonin"
   ],
   [
    "화재",
    "fire (accident)",
    "n",
    "hwajae"
   ],
   [
    "용서",
    "forgiveness",
    "n",
    "yongseo"
   ],
   [
    "표면",
    "surface",
    "n",
    "pyomyeon"
   ],
   [
    "참을 수 없다",
    "cannot stand, cannot bear",
    "phrase",
    "chameul su eopda"
   ],
   [
    "사고",
    "accident",
    "n",
    "sago"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: 때문에, (으)로 인해, 그 결과",
   "summary": "Noun + 때문에 names the cause: 톰은 오해 때문에 너무 일찍 왔어. (Tom came too early because of a misunderstanding.)",
   "body": [
    "After a noun use **때문에**: **톰은 오해 때문에 너무 일찍 왔어.** (Tom came too early because of a misunderstanding.) After a verb or adjective you need **-기 때문에**, and the past goes before -기: **내 사촌은 아직 어렸기 때문에 용서 받았다.** (Since my cousin was still young, he was forgiven.)",
    "**(으)로 인해** and **(으)로 인하여** belong to announcements, news and science: **모래바람으로 인하여 비행편이 연기되겠습니다.** (The flight will be delayed because of a sandstorm.) **철바늘은 표면 장력으로 인해 물 위에 떠 있다.** (The steel needle floats on top of the water because of surface tension.)",
    "**덕분에** gives credit for a good result. In one attested sentence Greenland’s internet works well **해저 광케이블망 덕분에** (thanks to undersea fibre-optic cables).",
    "To continue from the sentence before, start with **그 결과** (as a result) or **이러한 이유로 인해** (for this reason), as in the reading text. The cause itself is **원인**: **사고의 원인은 알려지지 않았어.** (The cause of the accident is unknown.)",
    "To say that one thing affects another, use **영향을 미치다** with 에: **수면 부족이 점차 건강에 영향을 미친다.** (Lack of sleep can gradually affect health.)"
   ],
   "ex": [
    [
     "톰은 오해 때문에 너무 일찍 왔어.",
     "tomeun ohae ttaemune neomu iljjik wasseo. — Tom came too early because of a misunderstanding."
    ],
    [
     "내 사촌은 아직 어렸기 때문에 용서 받았다.",
     "nae sachoneun ajik eoryeotgi ttaemune yongseo badatda. — Since my cousin was still young, he was forgiven."
    ],
    [
     "모래바람으로 인하여 비행편이 연기되겠습니다.",
     "moraebarameuro inhayeo bihaengpyeoni yeongidoegetseumnida. — The flight will be delayed because of a sandstorm."
    ],
    [
     "철바늘은 표면 장력으로 인해 물 위에 떠 있다.",
     "cheolbaneureun pyomyeon jangnyeogeuro inhae mul wie tteo itda. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "수면 부족이 점차 건강에 영향을 미친다.",
     "sumyeon bujogi jeomcha geongange yeonghyangeul michinda. — Lack of sleep gradually affects health."
    ],
    [
     "화재의 원인은 아직 알려지지 않았어.",
     "hwajaeui wonineun ajik allyeojiji anasseo. — The cause of the fire is not yet known."
    ]
   ],
   "drills": [
    [
     "Say casually: Tom came too early because of a misunderstanding.",
     [
      "톰은 오해 때문에 너무 일찍 왔어."
     ]
    ],
    [
     "Announce at the airport: The flight will be delayed because of a sandstorm.",
     [
      "모래바람으로 인하여 비행편이 연기되겠습니다.",
      "모래바람으로 인해 비행편이 연기되겠습니다."
     ]
    ],
    [
     "Say in plain style (-다): Lack of sleep gradually affects health.",
     [
      "수면 부족이 점차 건강에 영향을 미친다."
     ]
    ],
    [
     "Say casually: The cause of the accident is unknown.",
     [
      "사고의 원인은 알려지지 않았어."
     ]
    ],
    [
     "Say politely: I’m here for work. (일 …)",
     [
      "일 때문에 왔어요."
     ]
    ],
    [
     "Complete with “because he was young”: 내 사촌은 아직 ___ 용서 받았다.",
     [
      "어렸기 때문에"
     ]
    ]
   ],
   "mistake": [
    "내 사촌은 아직 어렸 때문에 용서 받았다.",
    "내 사촌은 아직 어렸기 때문에 용서 받았다.",
    "때문에 needs a noun before it, so a verb or adjective takes -기 first."
   ]
  },
  "dialogue": {
   "title": "Tired at work",
   "lines": [
    [
     "A",
     "요즘 피곤해 보여요. 무슨 일이 있어요?",
     "yojeum pigonhae boyeoyo. museun iri isseoyo? — You look tired these days. Is something the matter?"
    ],
    [
     "B",
     "소음 때문에 잠을 잘 수가 없어요. 이 소음을 참을 수 없어요.",
     "soeum ttaemune jameul jal suga eopseoyo. i soeumeul chameul su eopseoyo. — I can’t sleep because of the noise. I cannot stand this noise!"
    ],
    [
     "A",
     "수면 부족은 건강에 영향을 미칩니다.",
     "sumyeon bujogeun geongange yeonghyangeul michimnida. — Lack of sleep affects your health."
    ],
    [
     "B",
     "알아요. 그 결과 어제는 회의에 늦었어요.",
     "arayo. geu gyeolgwa eojeneun hoeuie neujeosseoyo. — I know. As a result I was late for the meeting yesterday."
    ],
    [
     "A",
     "원인이 뭐예요?",
     "wonini mwoyeyo? — What is the cause?"
    ],
    [
     "B",
     "원인은 아직 모르겠어요.",
     "wonineun ajik moreugesseoyo. — I don’t know the cause yet."
    ],
    [
     "A",
     "제가 좀 도와 드릴까요?",
     "jega jom dowa deurilkkayo? — Can I help you?"
    ],
    [
     "B",
     "네, 고맙습니다.",
     "ne, gomapseumnida. — Yes, thank you."
    ]
   ],
   "qs": [
    {
     "q": "Why can’t B sleep?",
     "a": [
      "noise",
      "because of the noise"
     ]
    },
    {
     "q": "What happened yesterday as a result?",
     "a": [
      "B was late for the meeting",
      "late for the meeting"
     ]
    },
    {
     "q": "What does B not know yet?",
     "a": [
      "the cause of the noise",
      "the cause"
     ]
    }
   ]
  },
  "text": {
   "title": "오버스캔 (Why TV pictures lose their edges)",
   "kind": "Article",
   "paras": [
    [
     "오버스캔은 영화를 DVD 형태로 전환하려 할 때 가장 흔하게 발생하는 문제 중 하나입니다. 대부분의 TV는 일반 대중을 즐겁게 하기 위한 방식으로 만들어집니다.",
     "obeoseukaeneun yeonghwareul DVD hyeongtaero jeonhwanharyeo hal ttae gajang heunhage balsaenghaneun munje jung hanaimnida. daebubunui TVneun ilban daejungeul jeulgeopge hagi wihan bangsigeuro mandeureojimnida. — Overscan is one of the most common problems when trying to convert a movie to DVD format. Most televisions are made in a way to please the general public."
    ],
    [
     "이러한 이유로 인해 TV에서 보는 영상은 위, 아래, 측면의 테두리가 잘리게 됩니다. 이것은 영상이 화면 전체를 채우게 하기 위해 만들어졌다.",
     "ireohan iyuro inhae TVeseo boneun yeongsangeun wi, arae, cheungmyeonui teduriga jallige doemnida. igeoseun yeongsangi hwamyeon jeonchereul chaeuge hagi wihae mandeureojyeotda. — For this reason, the picture you see on the TV has its borders cut at the top, bottom and sides. This is done to make the image fill the whole screen."
    ],
    [
     "아쉽게도 DVD를 만들면 테두리까지 잘려서, 화면 아래에 가까이 붙어 있는 자막은 아마 잘려서 나올 것입니다.",
     "aswipgedo DVDreul mandeulmyeon tedurikkaji jallyeoseo, hwamyeon araee gakkai buteo inneun jamageun ama jallyeoseo naol geosimnida. — Unfortunately, when you make a DVD the borders are cut too, so subtitles close to the bottom of the screen will probably come out cut off."
    ]
   ],
   "qs": [
    {
     "q": "What happens to the edges of the picture on a TV?",
     "a": [
      "they are cut off",
      "they are cut",
      "cut off"
     ]
    },
    {
     "q": "What is the purpose of cutting them?",
     "a": [
      "to fill the whole screen",
      "to fill the screen"
     ]
    },
    {
     "q": "What may be lost when you make a DVD?",
     "a": [
      "subtitles",
      "the subtitles"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (100–150 words) to a building manager about noise at night that stops you sleeping. Say what happens, what you think the cause is, what the effects have been, and what you want done.",
   "sub": "A cause with 때문에 or (으)로 인해, a result opened with 그 결과, an effect with 영향을 미치다, and one clear request.",
   "use": [
    "소음",
    "결과",
    "건강"
   ],
   "model": [
    "안녕하세요? 저는 이 아파트 5층에 살고 있는 메리입니다. 밤에 들리는 소음 때문에 이 글을 씁니다. 소음은 지난 월요일 밤에 시작되었습니다. 그 후 매일 밤 새벽 두 시까지 큰 소리가 납니다. 소리는 위에서 들리는 것 같습니다. 그러나 6층에는 지금 아무도 살지 않습니다. 그래서 제 생각에는 지붕 위에 있는 오래된 기계가 원인일 것 같습니다. 이 소음으로 인해 저는 일주일 동안 잠을 제대로 잘 수가 없었습니다. 그 결과 어제는 늦게 일어나서 중요한 회의에 갈 수 없었습니다. 수면 부족은 건강에 나쁜 영향을 미칩니다. 저는 요즘 머리가 자주 아프고 일에 집중할 수가 없습니다. 옆집에 사는 사람도 같은 문제가 있다고 합니다. 이번 주 안에 소음의 원인을 찾아 주십시오. 저는 낮에 집에 없기 때문에 저녁 일곱 시 이후에 전화해 주시기 바랍니다. 감사합니다.",
    "The report moves from the facts (dates and times) to the likely cause with 인 것 같습니다, the results with 으로 인해 and 그 결과, and one clear request with a time limit."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal correspondence: -시기 바랍니다 and -(으)ㄹ 예정입니다",
  "goal": "Write and answer formal emails and complaints, and recast the same message for a colleague you know well.",
  "can": [
   "Request in writing with -아/어 주십시오 and -(으)시기 바랍니다",
   "State plans with -(으)ㄹ 예정입니다",
   "Soften a refusal with -(으)ㄹ 수 있을지 모르겠네요",
   "Recast a formal message in informal register"
  ],
  "words": [
   [
    "첨부파일을 확인해 주십시오",
    "please check the attached file",
    "phrase",
    "cheombupaireul hwaginhae jusipsio"
   ],
   [
    "연락",
    "contact, getting in touch",
    "n",
    "yeollak"
   ],
   [
    "답장",
    "reply",
    "n",
    "dapjang"
   ],
   [
    "요구",
    "demand, requirement",
    "n",
    "yogu"
   ],
   [
    "사항",
    "item, matter",
    "n",
    "sahang"
   ],
   [
    "자세한",
    "detailed",
    "adj",
    "jasehan"
   ],
   [
    "해당 기관",
    "the institution concerned",
    "phrase",
    "haedang gigwan"
   ],
   [
    "머무르다",
    "to stay",
    "v",
    "meomureuda"
   ],
   [
    "바랍니다",
    "I hope; please (formal, written)",
    "phrase",
    "baramnida"
   ],
   [
    "진심으로",
    "sincerely",
    "adv",
    "jinsimeuro"
   ],
   [
    "내내",
    "throughout, all through",
    "adv",
    "naenae"
   ],
   [
    "조치",
    "measure, action taken",
    "n",
    "jochi"
   ],
   [
    "보고서",
    "report",
    "n",
    "bogoseo"
   ],
   [
    "할인",
    "discount",
    "n",
    "harin"
   ]
  ],
  "grammar": {
   "title": "Formal letters: requests, plans and careful refusals",
   "summary": "-(으)시기 바랍니다 makes a wish or a written request: 보스턴에서 머무르시는 동안 즐거운 시간 보내시기 바랍니다. (I hope that you enjoy your stay in Boston.)",
   "body": [
    "In business writing, requests end in **-아/어 주십시오** or **바랍니다**. **첨부파일을 확인해 주십시오.** (Please check the attached file.) A short notice can use noun + 바랍니다: **나중에 호텔로 연락 바랍니다.** (Please call me at my hotel later.)",
    "**-(으)시기 바랍니다** contains the honorific 시 and the noun ending -기, literally “I hope for your doing”. It can be a wish, as in **즐거운 시간 보내시기 바랍니다** (I hope you have a good time), or an instruction, as in **꼭 물어보시기 바랍니다** (make sure to ask).",
    "**-(으)ㄹ 예정입니다** states a plan or schedule without sounding personal: **저는 일주일 내내 바쁠 예정입니다.** (I’ll be busy all week.)",
    "A direct “no” can sound abrupt in a letter. The writer of **우리가 당신의 요구를 충족시켜 드릴 수 있을지 모르겠네요.** (I am not quite sure if we can meet your requirements) lowers the company with 드리다 and leaves the refusal open with 모르겠네요. Real letters usually avoid 당신 for the reader and use a name and title instead.",
    "The same content changes with the reader. To a client you write **첨부파일을 확인해 주십시오.** To a close colleague **다시 확인해.** (Check again) is enough, in the same casual style as **다시 한번 해봐.** (Try it once more.)"
   ],
   "ex": [
    [
     "첨부파일을 확인해 주십시오.",
     "cheombupaireul hwaginhae jusipsio. — Please check the attached file."
    ],
    [
     "나중에 호텔로 연락 바랍니다.",
     "najunge hotello yeollak baramnida. — Please call me at my hotel later."
    ],
    [
     "보스턴에서 머무르시는 동안 즐거운 시간 보내시기 바랍니다.",
     "boseuteoneseo meomureusineun dongan jeulgeoun sigan bonaesigi baramnida. — I hope that you enjoy your stay in Boston."
    ],
    [
     "저는 일주일 내내 바쁠 예정입니다.",
     "jeoneun iljuil naenae bappeul yejeongimnida. — I’ll be busy all week."
    ],
    [
     "우리가 당신의 요구를 충족시켜 드릴 수 있을지 모르겠네요.",
     "uriga dangsinui yogureul chungjoksikyeo deuril su isseulji moreugenneyo. — I am not quite sure if we can meet your requirements."
    ],
    [
     "자세한 요구 사항은 공부하고자 하는 국가의 이민 부서와 해당 기관에 확인해 주십시오.",
     "jasehan yogu sahangeun gongbuhagoja haneun gukgaui imin buseowa haedang gigwane hwaginhae jusipsio. — For detailed requirements, please check with the immigration department of the country where you wish to study and with the institution concerned."
    ]
   ],
   "drills": [
    [
     "Email a client: Please check the attached file.",
     [
      "첨부파일을 확인해 주십시오."
     ]
    ],
    [
     "Leave a brief formal notice: Please call me at my hotel later.",
     [
      "나중에 호텔로 연락 바랍니다."
     ]
    ],
    [
     "Tell a client formally: I’ll be busy all week.",
     [
      "저는 일주일 내내 바쁠 예정입니다."
     ]
    ],
    [
     "Tell a close colleague: Check again.",
     [
      "다시 확인해.",
      "다시 확인해 봐."
     ]
    ],
    [
     "Complete the hotel’s wish: 보스턴에서 머무르시는 동안 즐거운 시간 ___ 바랍니다.",
     [
      "보내시기"
     ]
    ],
    [
     "Thank someone formally, “from the heart”: … 감사합니다.",
     [
      "진심으로 감사합니다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a reply to a customer",
   "lines": [
    [
     "A",
     "한 손님이 할인을 요청했습니다. 답장을 보내야 합니다.",
     "han sonnimi harineul yocheonghaetseumnida. dapjangeul bonaeya hamnida. — A customer has asked for a discount. We have to send a reply."
    ],
    [
     "B",
     "우리가 요구를 충족시켜 드릴 수 있을지 모르겠네요. 먼저 보고서를 보고 싶어요.",
     "uriga yogureul chungjoksikyeo deuril su isseulji moreugenneyo. meonjeo bogoseoreul bogo sipeoyo. — I’m not sure we can meet the request. I’d like to see the report first."
    ],
    [
     "A",
     "네, 첨부파일을 확인해 주십시오.",
     "ne, cheombupaireul hwaginhae jusipsio. — Yes, please check the attached file."
    ],
    [
     "B",
     "고맙습니다. 언제까지 답장을 보내야 해요?",
     "gomapseumnida. eonjekkaji dapjangeul bonaeya haeyo? — Thank you. By when do we have to send the reply?"
    ],
    [
     "A",
     "내일까지 해야 합니다. 저는 일주일 내내 바쁠 예정입니다.",
     "naeilkkaji haeya hamnida. jeoneun iljuil naenae bappeul yejeongimnida. — We have to do it by tomorrow. I’ll be busy all week."
    ],
    [
     "B",
     "그럼 제가 하겠습니다. 어떤 조치가 필요합니까?",
     "geureom jega hagetseumnida. eotteon jochiga piryohamnikka? — Then I will do it. What action is needed?"
    ],
    [
     "A",
     "자세한 사항은 보고서에 있습니다.",
     "jasehan sahangeun bogoseoe itseumnida. — The details are in the report."
    ]
   ],
   "qs": [
    {
     "q": "What does the customer want?",
     "a": [
      "a discount"
     ]
    },
    {
     "q": "By when must they reply?",
     "a": [
      "tomorrow",
      "by tomorrow"
     ]
    },
    {
     "q": "Who will write the reply?",
     "a": [
      "B"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You stayed at a hotel and could not sleep because of noise. Write a formal email of complaint to the hotel (120–150 words). Describe the problem, ask for action, say when you can be reached, and close politely.",
   "sub": "Formal endings throughout, one request with -아/어 주십시오, one with 바랍니다, a plan with -(으)ㄹ 예정입니다 and a polite closing.",
   "use": [
    "조치",
    "연락",
    "답장"
   ],
   "model": [
    "안녕하십니까? 저는 지난 주말에 이 호텔에 머물렀던 메리입니다. 호텔에서 생긴 문제에 대해 말씀드릴 것이 있어서 이메일을 보냅니다. 저는 금요일 오후에 도착하여 이틀 동안 302호에 머물렀습니다. 방은 마음에 들었고 직원들은 친절했습니다. 그러나 이틀 모두 소음 때문에 잠을 잘 수가 없었습니다. 제 방 바로 아래에 있는 식당에서 새벽 세 시까지 시끄러운 음악 소리가 났습니다. 저는 밤 열두 시에 전화를 해서 도움을 요청했습니다. 직원이 곧 오겠다고 했지만, 아무도 오지 않았습니다. 다음 날 아침에 다른 방을 부탁했지만, 빈 방이 없다고 했습니다. 그 결과 저는 그날 오후 중요한 회의에 집중할 수 없었습니다. 같은 문제가 다시 생기지 않도록 필요한 조치를 취해 주십시오. 또한 제가 낸 돈의 절반을 돌려주시기 바랍니다. 그날 밤의 소리를 이메일과 함께 보내 드리니 첨부파일을 확인해 주십시오. 저는 이번 주 내내 집에 있을 예정입니다. 오전 아홉 시 이후에 전화나 이메일로 연락 바랍니다. 수요일까지 답장을 주시면 감사하겠습니다. 안녕히 계십시오. 메리 드림",
    "The complaint keeps to facts with times and a room number, separates praise from criticism, and makes its requests with -아/어 주십시오 and -시기 바랍니다. The case is invented for the exercise."
   ]
  },
  "situations": [
   {
    "prompt": "You work for a travel company. Write the closing wish of a letter to a client who is about to stay in Boston.",
    "criteria": [
     "Uses -(으)시기 바랍니다",
     "Uses honorific 시 for the client’s actions"
    ],
    "model": [
     "보스턴에서 머무르시는 동안 즐거운 시간 보내시기 바랍니다.",
     "boseuteoneseo meomureusineun dongan jeulgeoun sigan bonaesigi baramnida. — I hope that you enjoy your stay in Boston."
    ],
    "evidence": [
     "나중에 호텔로 연락 바랍니다.",
     "najunge hotello yeollak baramnida. — Please call me at my hotel later. (written request with 바랍니다)"
    ]
   },
   {
    "prompt": "A close colleague of your own age has sent you a file with an error. Reply in a one-line chat message telling them to check again.",
    "criteria": [
     "Uses casual 확인해, not 확인해 주십시오",
     "Keeps the message short and informal"
    ],
    "model": [
     "다시 확인해.",
     "dasi hwaginhae. — Check again."
    ],
    "evidence": [
     "다시 한번 해봐.",
     "dasi hanbeon haebwa. — Try it once more. (casual)"
    ]
   },
   {
    "prompt": "You are sending a contract by email to a client whom you have never met. Ask them to look at the attached file.",
    "criteria": [
     "Uses the formal written request -아/어 주십시오",
     "Does not use 해 or 해요 endings"
    ],
    "model": [
     "첨부파일을 확인해 주십시오.",
     "cheombupaireul hwaginhae jusipsio. — Please check the attached file."
    ],
    "evidence": [
     "자세한 요구 사항은 공부하고자 하는 국가의 이민 부서와 해당 기관에 확인해 주십시오.",
     "jasehan yogu sahangeun gongbuhagoja haneun gukgaui imin buseowa haedang gigwane hwaginhae jusipsio. — Please check the detailed requirements with the immigration department and the institution concerned."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "-(으)로 보인다, -(으)ㄴ 듯하다, 가능성: measured claims",
  "goal": "Say how sure you are and where your information comes from.",
  "can": [
   "Report an inference with -(으)ㄴ/는 것으로 보인다",
   "Grade a chance with 가능성이 높다 / 낮다",
   "Attribute a claim with 에 따르면 … -다고 하다"
  ],
  "words": [
   [
    "흙",
    "soil, earth",
    "n",
    "heuk"
   ],
   [
    "자라다",
    "to grow",
    "v",
    "jarada"
   ],
   [
    "대략",
    "roughly, approximately",
    "adv",
    "daeryak"
   ],
   [
    "염소",
    "goat",
    "n",
    "yeomso"
   ],
   [
    "가능성",
    "possibility, likelihood",
    "n",
    "ganeungseong"
   ],
   [
    "낮다",
    "to be low",
    "adj",
    "natda"
   ],
   [
    "높다",
    "to be high",
    "adj",
    "nopda"
   ],
   [
    "관습",
    "custom",
    "n",
    "gwanseup"
   ],
   [
    "보도",
    "news report",
    "n",
    "bodo"
   ],
   [
    "단순히",
    "simply, merely",
    "adv",
    "dansunhi"
   ],
   [
    "문서",
    "document",
    "n",
    "munseo"
   ],
   [
    "보물",
    "treasure",
    "n",
    "bomul"
   ],
   [
    "뒷면",
    "back side",
    "n",
    "dwinmyeon"
   ],
   [
    "확신하다",
    "to be certain",
    "v",
    "hwaksinhada"
   ]
  ],
  "grammar": {
   "title": "Evidence and likelihood: 것으로 보인다, 듯하다, 가능성, 에 따르면",
   "summary": "-(으)ㄴ/는 것으로 보인다 presents a conclusion from evidence: 이 흙에서는 아무것도 자라지 않는 것으로 보인다. (Nothing seems to grow in this soil.)",
   "body": [
    "**-(으)ㄴ/는 것으로 보인다** is a common way to report an inference in science and news. The tense before 것 carries the time: 자라지 **않는** 것으로 보인다 is about now, while **시작한** 것으로 보입니다 looks back: **염소 사육은 대략 일만 년 전에 이란의 자그로스산맥에서 시작한 것으로 보입니다.**",
    "**-(으)ㄴ/는 듯하다** records an impression: **여긴 오늘이 꼭 여름의 끝인 듯하다.** (Here today really feels like the end of summer.) In conversation **-(으)ㄹ 것 같다** is the everyday choice: **그녀가 마음을 바꿀 것 같다.** (It appears that she might change her mind.)",
    "To grade a chance, use **-(으)ㄹ 가능성** with 높다, 낮다 or 있다: **우리 팀이 이길 가능성은 낮아.** (It’s unlikely our team will win.) The reading text has **표기했을 가능성이 높다** (it is likely that it was marked), with 했을 for a past event.",
    "**에 따르면** names the source, and the sentence often closes with **-다고 한다**, so the writer does not vouch for the claim: **보도에 따르면 맥베스 스트리트의 한 아파트가 가스 누출로 폭발했다고 합니다.** (According to reports, an apartment on Macbeth Street exploded due to a gas leak.)"
   ],
   "ex": [
    [
     "이 흙에서는 아무것도 자라지 않는 것으로 보인다.",
     "i heulgeseoneun amugeotdo jaraji anneun geoseuro boinda. — Nothing seems to grow in this soil."
    ],
    [
     "염소 사육은 대략 일만 년 전에 이란의 자그로스산맥에서 시작한 것으로 보입니다.",
     "yeomso sayugeun daeryak ilman nyeon jeone iranui jageuroseusanmaegeseo sijakan geoseuro boimnida. — Goat-keeping seems to have begun roughly 10,000 years ago in the Zagros Mountains of Iran."
    ],
    [
     "여긴 오늘이 꼭 여름의 끝인 듯하다.",
     "yeogin oneuri kkok yeoreumui kkeuchin deutada. — Here today really feels like the end of summer."
    ],
    [
     "우리 팀이 이길 가능성은 낮아.",
     "uri timi igil ganeungseongeun naja. — It’s unlikely our team will win."
    ],
    [
     "이 인류학자에 따르면 이 지역에서는 옛날 관습이 아직도 행해지고 있다.",
     "i illyuhakjae ttareumyeon i jiyeogeseoneun yennal gwanseubi ajikdo haenghaejigo itda. — According to this anthropologist, old customs are still practised in this region."
    ],
    [
     "보도에 따르면 맥베스 스트리트의 한 아파트가 가스 누출로 폭발했다고 합니다.",
     "bodoe ttareumyeon maekbeseu seuteuriteuui han apateuga gaseu nuchullo pokbalhaetdago hamnida. — According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ]
   ],
   "drills": [
    [
     "Report in plain style (-다), as an inference with 보인다: Nothing seems to grow in this soil.",
     [
      "이 흙에서는 아무것도 자라지 않는 것으로 보인다."
     ]
    ],
    [
     "Say casually: It’s unlikely our team will win. (가능성)",
     [
      "우리 팀이 이길 가능성은 낮아.",
      "우리 팀이 이길 가능성이 낮아."
     ]
    ],
    [
     "Say in plain style (-다): It appears that she might change her mind. (것 같다)",
     [
      "그녀가 마음을 바꿀 것 같다."
     ]
    ],
    [
     "Complete with “according to”: 이 인류학자에 ___ 이 지역에서는 옛날 관습이 아직도 행해지고 있다.",
     [
      "따르면"
     ]
    ],
    [
     "Complete with the past form of 시작하다: 염소 사육은 대략 일만 년 전에 ___ 것으로 보입니다.",
     [
      "시작한"
     ]
    ],
    [
     "Complete the impression: 여긴 오늘이 꼭 여름의 끝인 ___. (plain style)",
     [
      "듯하다"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An old document",
   "lines": [
    [
     "A",
     "이 문서를 봤어요? 뒷면에 보물지도가 있어요!",
     "i munseoreul bwasseoyo? dwinmyeone bomuljidoga isseoyo! — Did you see this document? There is a treasure map on the back!"
    ],
    [
     "B",
     "그럴 가능성은 거의 없어요. 단순히 이름을 쓴 것으로 보입니다.",
     "geureol ganeungseongeun geoui eopseoyo. dansunhi ireumeul sseun geoseuro boimnida. — There is hardly any chance of that. It looks as if someone simply wrote a name."
    ],
    [
     "A",
     "누가 썼어요?",
     "nuga sseosseoyo? — Who wrote it?"
    ],
    [
     "B",
     "확신할 수는 없지만, 아주 옛날에 쓴 것 같아요.",
     "hwaksinhal suneun eopjiman, aju yennare sseun geot gatayo. — I can’t be certain, but it seems to have been written very long ago."
    ],
    [
     "A",
     "보고서에 따르면 이 문서는 대략 이백 년 전에 만들어진 것으로 보입니다.",
     "bogoseoe ttareumyeon i munseoneun daeryak ibaek nyeon jeone mandeureojin geoseuro boimnida. — According to the report, this document seems to have been made roughly two hundred years ago."
    ],
    [
     "B",
     "그럴 가능성은 높아요. 하지만 증거를 더 찾아야 해요.",
     "geureol ganeungseongeun nopayo. hajiman jeunggeoreul deo chajaya haeyo. — That is quite likely. But we need to find more evidence."
    ]
   ],
   "qs": [
    {
     "q": "What does A believe is on the back?",
     "a": [
      "a treasure map"
     ]
    },
    {
     "q": "What does B think it probably is?",
     "a": [
      "a name",
      "someone’s name"
     ]
    },
    {
     "q": "How old is the document, according to the report?",
     "a": [
      "about 200 years",
      "roughly two hundred years",
      "200 years"
     ]
    }
   ]
  },
  "text": {
   "title": "독립선언서의 뒷면",
   "kind": "Article",
   "paras": [
    [
     "만약 내셔널 트레저라는 영화를 봤다면, 아마 독립선언서의 뒷면에 보물지도가 쓰여졌다고 생각할지도 모른다. 하지만, 그것은 사실이 아닙니다.",
     "manyak naesyeoneol teurejeoraneun yeonghwareul bwatdamyeon, ama dongnipseoneonseoui dwinmyeone bomuljidoga sseuyeojyeotdago saenggakaljido moreunda. hajiman, geugeoseun sasiri animnida. — If you have watched the movie National Treasure, you may think a treasure map was written on the back of the Declaration of Independence. However, that is not true."
    ],
    [
     "서류 뒷면에 뭔가 적힌 게 있더라도, 이건 보물지도가 아닙니다. 누가 기록한 것인지는 아무도 모르지만, 이 큰 양피지 문서(75.6 cm x 62.2 cm)는 초기에 말려 보관되었습니다.",
     "seoryu dwinmyeone mwonga jeokin ge itdeorado, igeon bomuljidoga animnida. nuga girokan geosinjineun amudo moreujiman, i keun yangpiji munseo(75.6 cm x 62.2 cm)neun chogie mallyeo bogwandoeeotseumnida. — Although there is something written on the back of the document, it is not a treasure map. No one knows who wrote it, but early in its life this large parchment document (75.6 cm x 62.2 cm) was stored rolled up."
    ],
    [
     "그래서 단순히 라벨로 표기했을 가능성이 높다.",
     "geuraeseo dansunhi rabello pyogihaesseul ganeungseongi nopda. — So it is likely that it was marked simply as a label."
    ]
   ],
   "qs": [
    {
     "q": "What do viewers of the film expect to find on the back?",
     "a": [
      "a treasure map"
     ]
    },
    {
     "q": "How was the document stored at first?",
     "a": [
      "rolled up",
      "rolled"
     ]
    },
    {
     "q": "What was the writing probably for?",
     "a": [
      "a label",
      "as a label",
      "to label it"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "마음을 먹다, 신경을 쓰다: idioms and set phrases",
  "goal": "Recognise and use fixed combinations with 마음, 신경 and 시간, and quote a proverb at the right moment.",
  "can": [
   "Choose the right verb after 마음, 신경 and 최선",
   "Comment on events with 어이가 없다",
   "Quote 천리길도 한 걸음부터 or 짚신도 짝이 있다"
  ],
  "words": [
   [
    "마음에 들다",
    "to be to one’s liking",
    "phrase",
    "maeume deulda"
   ],
   [
    "마음을 먹다",
    "to make up one’s mind",
    "phrase",
    "maeumeul meokda"
   ],
   [
    "마음을 바꿨다",
    "changed one’s mind",
    "phrase",
    "maeumeul bakkwotda"
   ],
   [
    "마음이 아파요",
    "my heart aches, I’m heartbroken",
    "phrase",
    "maeumi apayo"
   ],
   [
    "신경 쓰다",
    "to care, mind, worry about",
    "phrase",
    "singyeong sseuda"
   ],
   [
    "어이가 없네",
    "how absurd! (casual)",
    "phrase",
    "eoiga eomne"
   ],
   [
    "도움이 되다",
    "to be of help",
    "phrase",
    "doum-i doeda"
   ],
   [
    "시간을 보내다",
    "to spend time",
    "phrase",
    "sigan-eul bonaeda"
   ],
   [
    "소문",
    "rumour",
    "n",
    "somun"
   ],
   [
    "천리길도 한 걸음부터",
    "even a thousand-ri road starts with one step",
    "phrase",
    "cheolligildo han georeumbuteo"
   ],
   [
    "짚신도 짝이 있다",
    "there is someone for everyone (proverb)",
    "phrase",
    "jipsindo jjagi itda"
   ],
   [
    "순간",
    "moment",
    "n",
    "sun'gan"
   ],
   [
    "재빨리",
    "quickly",
    "adv",
    "jaeppalli"
   ],
   [
    "행동",
    "behaviour, action",
    "n",
    "haengdong"
   ]
  ],
  "grammar": {
   "title": "Fixed combinations: 마음, 신경, 도움, 시간",
   "summary": "In a set phrase the verb is fixed: 그는 재빨리 마음을 먹었다. (He made up his mind quickly.)",
   "body": [
    "**마음** (heart, mind) changes meaning with its particle and verb. **마음에 들다** is “to be to one’s liking”: **네 행동은 마음에 안 들어.** (Your behaviour isn’t to my liking.) **마음을 먹다**, literally “to eat one’s mind”, is “to decide”: **그는 재빨리 마음을 먹었다.** **마음을 바꾸다** is “to change one’s mind”, and **제 마음이 아파요.** means “I’m heartbroken.”",
    "With 마음에 들다 the thing you like is the subject and takes 이/가 or 은/는, not 을/를: **나는 네 이름이 마음에 들지 않는다.** (I don’t like your name.)",
    "**신경** is literally “nerve”. **신경 쓰다** is “to care, to mind”: **대부분의 사람들은 그런 일에 신경쓰지 않는다.** (Most people don’t care about things like that.) **도움이 되다** is “to be of help”: **이게 도움이 될 지도 몰라.** (This may help you.) **시간을 보내다** is “to spend time”: **톰은 힘든 시간을 보내고 있어.** (Tom is having a hard time.)",
    "**어이가 없네!** comments on something absurd. To steer the talk elsewhere, say **화제를 바꿔보자.** (Let’s change the subject.)",
    "Proverbs are quoted whole. **천리길도 한 걸음부터.** encourages someone who faces a long task. **짚신도 짝이 있다** (even a straw shoe has its pair) is said about finding a partner."
   ],
   "ex": [
    [
     "그는 재빨리 마음을 먹었다.",
     "geuneun jaeppalli maeumeul meogeotda. — He made up his mind quickly."
    ],
    [
     "톰은 마지막 순간에 마음을 바꿨다.",
     "tomeun majimak sungane maeumeul bakkwotda. — Tom changed his mind at the last minute."
    ],
    [
     "네 행동은 마음에 안 들어.",
     "ne haengdongeun maeume an deureo. — Your behaviour isn’t to my liking."
    ],
    [
     "대부분의 사람들은 그런 일에 신경쓰지 않는다.",
     "daebubunui saramdeureun geureon ire singyeongsseuji anneunda. — Most people don’t care about things like that."
    ],
    [
     "어이가 없네!",
     "eoiga eomne! — What nonsense!"
    ],
    [
     "천리길도 한 걸음부터.",
     "cheolligildo han georeumbuteo. — A journey of a thousand miles starts with a single step."
    ]
   ],
   "drills": [
    [
     "Say in plain style (-다): He made up his mind quickly.",
     [
      "그는 재빨리 마음을 먹었다."
     ]
    ],
    [
     "Say in plain style (-다): Tom changed his mind at the last minute.",
     [
      "톰은 마지막 순간에 마음을 바꿨다."
     ]
    ],
    [
     "Say casually: Let’s change the subject.",
     [
      "화제를 바꿔보자."
     ]
    ],
    [
     "React casually to something absurd: What nonsense! (어이 …)",
     [
      "어이가 없네!"
     ]
    ],
    [
     "Encourage a friend who is starting a long task with a proverb about a single step.",
     [
      "천리길도 한 걸음부터."
     ]
    ],
    [
     "Comfort a lonely friend with the proverb about the straw shoe.",
     [
      "짚신도 짝이 있다"
     ]
    ]
   ],
   "mistake": [
    "나는 네 이름을 마음에 들지 않는다.",
    "나는 네 이름이 마음에 들지 않는다.",
    "With 마음에 들다 the thing that pleases is the subject, so it takes 이/가, not 을/를."
   ]
  },
  "dialogue": {
   "title": "Rumours",
   "lines": [
    [
     "A",
     "누가 소문을 내기 시작했는지 난 몰라. 어이가 없네!",
     "nuga somuneul naegi sijakaenneunji nan molla. eoiga eomne! — I don’t know who started the rumour. What nonsense!"
    ],
    [
     "B",
     "신경 쓰지 마. 대부분의 사람들은 그런 일에 신경쓰지 않는다.",
     "singyeong sseuji ma. daebubunui saramdeureun geureon ire singyeongsseuji anneunda. — Don’t worry about it. Most people don’t care about things like that."
    ],
    [
     "A",
     "그래도 마음이 아파.",
     "geuraedo maeumi apa. — Even so, it hurts."
    ],
    [
     "B",
     "알아. 화제를 바꿔보자. 한국어 공부 시작했어?",
     "ara. hwajereul bakkwoboja. hangugeo gongbu sijakaesseo? — I know. Let’s change the subject. Have you started studying Korean?"
    ],
    [
     "A",
     "응, 마음을 먹었어. 하지만 너무 어려워.",
     "eung, maeumeul meogeosseo. hajiman neomu eoryeowo. — Yes, I made up my mind. But it’s so hard."
    ],
    [
     "B",
     "천리길도 한 걸음부터. 이 책이 도움이 될 거야.",
     "cheolligildo han georeumbuteo. i chaegi doumi doel geoya. — A journey of a thousand miles starts with a single step. This book will help."
    ],
    [
     "A",
     "고마워. 책이 마음에 들어.",
     "gomawo. chaegi maeume deureo. — Thanks. I like the book."
    ]
   ],
   "qs": [
    {
     "q": "What upset A?",
     "a": [
      "a rumour",
      "the rumour",
      "a rumor"
     ]
    },
    {
     "q": "What has A decided to do?",
     "a": [
      "study Korean",
      "learn Korean"
     ]
    },
    {
     "q": "What does B give A to help?",
     "a": [
      "a book",
      "the book"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "늘어나다, 줄어들다, 차지하다: trends and proportions",
  "goal": "Describe how quantities rise, fall and compare, with careful wording about time span and share.",
  "can": [
   "Report a trend with -고 있다 and 점점 더",
   "State a share with 차지하다",
   "Compare with 에 비해"
  ],
  "words": [
   [
    "해외여행",
    "travel abroad",
    "n",
    "haeoeyeohaeng"
   ],
   [
    "늘다",
    "to increase",
    "v",
    "neulda"
   ],
   [
    "늘어나고 있다",
    "is increasing, is growing",
    "phrase",
    "neureonago itda"
   ],
   [
    "줄어들면",
    "if/when it shrinks",
    "v",
    "jureodeulmyeon"
   ],
   [
    "점점 더",
    "more and more",
    "adv",
    "jeomjeom deo"
   ],
   [
    "식량",
    "food supply",
    "n",
    "singnyang"
   ],
   [
    "우기",
    "rainy season",
    "n",
    "ugi"
   ],
   [
    "수량",
    "volume of water; quantity",
    "n",
    "suryang"
   ],
   [
    "폭포",
    "waterfall",
    "n",
    "pokpo"
   ],
   [
    "극적으로",
    "dramatically",
    "adv",
    "geukjeogeuro"
   ],
   [
    "면적",
    "area (surface)",
    "n",
    "myeonjeok"
   ],
   [
    "차지하다",
    "to make up, occupy",
    "v",
    "chajihada"
   ],
   [
    "나이",
    "age",
    "n",
    "nai"
   ],
   [
    "상당히",
    "considerably",
    "adv",
    "sangdanghi"
   ],
   [
    "비율",
    "ratio, proportion",
    "n",
    "biyul"
   ]
  ],
  "grammar": {
   "title": "Describing trends: 늘다, 줄다, 증가, 차지, 에 비해",
   "summary": "-고 있다 turns a change into a trend: 요즘 해외여행 가는 학생들이 늘고 있다. (The number of students travelling abroad has been increasing recently.)",
   "body": [
    "**늘다** and **늘어나다** mean “to increase”, and **줄다** and **줄어들다** mean “to decrease”. With **-고 있다** they describe a trend that is still going on: **요즘 해외여행 가는 학생들이 늘고 있다.** Korean makes the people themselves the subject where English says “the number of students”.",
    "**점점 더** (more and more) marks a steady change: **갭이어를 여행과 공부에 사용하는 사람들이 점점 더 늘어나고 있다.** (More and more people are using a gap year for travel and study.)",
    "Formal reports prefer the Sino-Korean **증가** (increase) and **감소** (decrease): **우기(11월부터 3월까지)에는 수량이 증가하며, 폭포가 더 극적으로 변합니다.** The ending **-(으)며** links two facts in written style.",
    "For a share of a whole, use percentage + 를 **차지하다**. The share belongs to a stated whole, here 국토 면적 (the area of the country): **터키의 유럽 영토인 발칸반도의 동트라키아나 루멜리아는 국토 면적의 3%를 차지합니다.**",
    "**에 비해** sets the standard of comparison: **톰은 나이에 비해 키가 매우 커.** (Tom is very tall for his age.) The same form compares two things, as in **기존 표준에 비해 상당히 빠릅니다** (considerably faster than the previous standard)."
   ],
   "ex": [
    [
     "요즘 해외여행 가는 학생들이 늘고 있다.",
     "yojeum haeoeyeohaeng ganeun haksaengdeuri neulgo itda. — The number of students travelling abroad has been increasing recently."
    ],
    [
     "갭이어를 여행과 공부에 사용하는 사람들이 점점 더 늘어나고 있다.",
     "gaebieoreul yeohaenggwa gongbue sayonghaneun saramdeuri jeomjeom deo neureonago itda. — More and more people are using a gap year for travel and study."
    ],
    [
     "우기(11월부터 3월까지)에는 수량이 증가하며, 폭포가 더 극적으로 변합니다.",
     "ugi(11wolbuteo 3wolkkaji)eneun suryangi jeunggahamyeo, pokpoga deo geukjeogeuro byeonhamnida. — In the rainy season (November to March) the volume of water increases and the falls become more dramatic."
    ],
    [
     "그들은 식량이 줄어들면 유목생활을 시작합니다. 그들은 이 기간에 매일 다른 임시 둥지를 만듭니다.",
     "geudeureun singnyangi jureodeulmyeon yumoksaenghwareul sijakamnida. geudeureun i gigane maeil dareun imsi dungjireul mandeumnida. — When food runs low, they begin a nomadic life. During this period they make a different temporary nest every day. (about ants)"
    ],
    [
     "터키의 유럽 영토인 발칸반도의 동트라키아나 루멜리아는 국토 면적의 3%를 차지합니다.",
     "teokiui yureop yeongtoin balkanbandoui dongteurakiana rumellianeun gukto myeonjeogui 3%reul chajihamnida. — Eastern Thrace or Rumelia, the European part of Turkey on the Balkan peninsula, makes up 3% of the area of the country."
    ],
    [
     "톰은 나이에 비해 키가 매우 커.",
     "tomeun naie bihae kiga maeu keo. — Tom is very tall for his age."
    ]
   ],
   "drills": [
    [
     "Say in plain style (-다): The number of students travelling abroad has been increasing recently.",
     [
      "요즘 해외여행 가는 학생들이 늘고 있다.",
      "요즘 해외여행 가는 학생들이 늘어나고 있다."
     ]
    ],
    [
     "Say casually: Tom is very tall for his age.",
     [
      "톰은 나이에 비해 키가 매우 커."
     ]
    ],
    [
     "Say casually: Tom looks young for his age.",
     [
      "톰은 나이에 비해 어려 보여."
     ]
    ],
    [
     "Complete with “makes up” (formal, -ㅂ니다): 국토 면적의 3%를 ___.",
     [
      "차지합니다"
     ]
    ],
    [
     "Complete with “more and more”: 사람들이 ___ 늘어나고 있다.",
     [
      "점점 더",
      "점점"
     ]
    ],
    [
     "Complete with “increases, and” (formal written 증가하다 + -(으)며): 우기에는 수량이 ___, 폭포가 더 극적으로 변합니다.",
     [
      "증가하며"
     ]
    ]
   ],
   "mistake": [
    "톰은 나이를 비해 키가 매우 커.",
    "톰은 나이에 비해 키가 매우 커.",
    "비해 follows the particle 에, not 를."
   ]
  },
  "dialogue": {
   "title": "Reading the figures",
   "lines": [
    [
     "A",
     "요즘 해외여행 가는 학생들이 늘고 있다고 합니다.",
     "yojeum haeoeyeohaeng ganeun haksaengdeuri neulgo itdago hamnida. — They say the number of students travelling abroad is increasing these days."
    ],
    [
     "B",
     "많이 늘고 있어요?",
     "mani neulgo isseoyo? — Is it increasing a lot?"
    ],
    [
     "A",
     "지난 10년 동안 점점 더 늘고 있어요. 특히 여름에 많이 가요.",
     "jinan 10nyeon dongan jeomjeom deo neulgo isseoyo. teuki yeoreume mani gayo. — It has been rising steadily over the past ten years. They go in summer especially."
    ],
    [
     "B",
     "비율은 어때요?",
     "biyureun eottaeyo? — What about the proportion?"
    ],
    [
     "A",
     "전체 학생 중 약 10%를 차지합니다.",
     "jeonche haksaeng jung yak 10%reul chajihamnida. — They make up about 10% of all students."
    ],
    [
     "B",
     "생각했던 것보다 많아요.",
     "saenggakaetdeon geotboda manayo. — That’s more than I thought."
    ]
   ],
   "qs": [
    {
     "q": "Over what period has the number been rising?",
     "a": [
      "ten years",
      "the past ten years",
      "10 years"
     ]
    },
    {
     "q": "Roughly what share of students travel abroad in this dialogue?",
     "a": [
      "10 percent",
      "about 10%",
      "ten percent"
     ]
    },
    {
     "q": "In which season do they go most?",
     "a": [
      "summer"
     ]
    }
   ]
  },
  "text": {
   "title": "핀란드의 보트",
   "kind": "Article",
   "paras": [
    [
     "군도와 호수에서는 꼭 요트가 필요한 것은 아닙니다.",
     "gundowa hosueseoneun kkok yoteuga piryohan geoseun animnida. — In the archipelagos and lakes you do not necessarily need a yacht."
    ],
    [
     "비록 해안 군도와 큰 호수들은 어떤 요트에도 적합할 만큼 충분히 크긴 하지만, 조금 작은 보트나 심지어 카약을 타는 것도 색다른 경험이 된다.",
     "birok haean gundowa keun hosudeureun eotteon yoteuedo jeokapal mankeum chungbunhi keugin hajiman, jogeum jageun boteuna simjieo kayageul taneun geotdo saekdareun gyeongheomi doenda. — Although the coastal archipelagos and the big lakes are large enough for any yacht, a smaller boat or even a kayak is a different kind of experience."
    ],
    [
     "핀란드에서는 7~8사람당 보트 한 대는 보유하고 있을 정도로 보트 타기가 국민적 여가활동이다.",
     "pillandeueseoneun 7~8saramdang boteu han daeneun boyuhago isseul jeongdoro boteu tagiga gungminjeok yeogahwaldongida. — Boating is such a national pastime in Finland that there is a boat for every seven or eight people."
    ]
   ],
   "qs": [
    {
     "q": "How many people are there for each boat in Finland?",
     "a": [
      "seven or eight",
      "7 or 8",
      "7–8"
     ]
    },
    {
     "q": "Do you need a yacht there?",
     "a": [
      "no",
      "not necessarily"
     ]
    },
    {
     "q": "Which very small boat does the text mention?",
     "a": [
      "a kayak",
      "kayak"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "-던, -곤 했다, -자마자: moving through time in a story",
  "goal": "Tell a story that moves between habit, interrupted action, sudden event and later comment.",
  "can": [
   "Describe an unfinished past with -던",
   "Describe past habits with -곤 했다",
   "Mark quick sequence with -자마자 and a kept state with -(으)ㄴ 채로"
  ],
  "words": [
   [
    "한때",
    "once, at one time",
    "adv",
    "hanttae"
   ],
   [
    "일기",
    "diary",
    "n",
    "ilgi"
   ],
   [
    "들려주다",
    "to tell (a story), let someone hear",
    "v",
    "deullyeojuda"
   ],
   [
    "소식",
    "news (of someone)",
    "n",
    "sosik"
   ],
   [
    "울음을 터뜨렸다",
    "burst into tears",
    "phrase",
    "ureumeul teotteuryeotda"
   ],
   [
    "신발을 신은 채로",
    "with one’s shoes on",
    "phrase",
    "sinbareul sineun chaero"
   ],
   [
    "사전",
    "dictionary",
    "n",
    "sajeon"
   ],
   [
    "경험",
    "experience",
    "n",
    "gyeongheom"
   ],
   [
    "무서운",
    "frightening",
    "adj",
    "museoun"
   ],
   [
    "잠이 들었다",
    "fell asleep",
    "phrase",
    "jami deureotda"
   ],
   [
    "예전만큼",
    "as much as before",
    "phrase",
    "yejeonmankeum"
   ],
   [
    "자려고 하던 참에",
    "just as I was about to go to bed",
    "phrase",
    "jaryeogo hadeon chame"
   ],
   [
    "옛날",
    "the old days",
    "n",
    "yennal"
   ],
   [
    "상황",
    "situation",
    "n",
    "sanghwang"
   ]
  ],
  "grammar": {
   "title": "Time in narrative: -던, -았/었던, -곤 했다, -자마자, -(으)ㄴ 채로",
   "summary": "-던 looks back at something unfinished or ongoing: 이게 당신이 찾던 사전입니까? (Is this the dictionary you were looking for?)",
   "body": [
    "**-던** before a noun recalls an action that was going on or was not finished: **이게 당신이 찾던 사전입니까?** The search was still open. **-았/었던** looks back at something as past and over: **내가 경험했던 것 중에 가장 무서운 경험이었어.** (It was the most frightening experience I’ve ever had.) **상황은 우리가 생각했던 것보다 나쁘다.** (The situation is worse than we believed.)",
    "**-던 참에** means “just as I was about to”: **자려고 하던 참에 그로부터 전화가 왔다.** (He phoned just as I was about to go to bed.)",
    "**-곤 했다** describes a repeated past habit: **나는 학생일 때 영어로 일기를 쓰곤 했다.** (I used to keep a diary in English when I was a student.) When the person is respected, 시 goes in before it: **할머니는 구수한 옛날 얘기를 들려주시곤 했다.** **한때** (once) and **예전만큼** (as much as before) set past against present: **난 예전만큼 책을 많이 읽지 않아.** (I don’t read as many books as I used to.) **너 한때 여기서 일했었지?** (You used to work here, didn’t you?)",
    "**-자마자** puts two events back to back. It takes no tense marker, because the final verb gives the time: **앉자마자 잠이 들었다.** (As soon as I sat down, I fell asleep.)",
    "**-(으)ㄴ 채로** keeps a state in place while something else happens: **그는 신발을 신은 채로 잤어.** (He slept with his shoes on.)"
   ],
   "ex": [
    [
     "이게 당신이 찾던 사전입니까?",
     "ige dangsini chatdeon sajeonimnikka? — Is this the dictionary you were looking for?"
    ],
    [
     "내가 경험했던 것 중에 가장 무서운 경험이었어.",
     "naega gyeongheomhaetdeon geot junge gajang museoun gyeongheomieosseo. — It was the most frightening experience that I’ve ever had."
    ],
    [
     "자려고 하던 참에 그로부터 전화가 왔다.",
     "jaryeogo hadeon chame geurobuteo jeonhwaga watda. — He phoned just as I was about to go to bed."
    ],
    [
     "할머니는 구수한 옛날 얘기를 들려주시곤 했다.",
     "halmeonineun gusuhan yennal yaegireul deullyeojusigon haetda. — My grandmother used to tell me pleasant old tales."
    ],
    [
     "그녀는 그 소식을 듣자마자 울음을 터뜨렸다.",
     "geunyeoneun geu sosigeul deutjamaja ureumeul teotteuryeotda. — Upon hearing the news, she burst into tears."
    ],
    [
     "그는 신발을 신은 채로 잤어.",
     "geuneun sinbareul sineun chaero jasseo. — He slept with his shoes on."
    ]
   ],
   "drills": [
    [
     "Say in plain style (-다): As soon as I sat down, I fell asleep.",
     [
      "앉자마자 잠이 들었다.",
      "나는 앉자마자 잠이 들었다."
     ]
    ],
    [
     "Say casually: He slept with his shoes on.",
     [
      "그는 신발을 신은 채로 잤어."
     ]
    ],
    [
     "Say in plain style (-다): I used to keep a diary in English when I was a student.",
     [
      "나는 학생일 때 영어로 일기를 쓰곤 했다."
     ]
    ],
    [
     "Say in plain style (-다): I used to play tennis.",
     [
      "나는 테니스를 치곤 했다."
     ]
    ],
    [
     "Complete with 찾다 for an unfinished search: 이게 당신이 ___ 사전입니까?",
     [
      "찾던"
     ]
    ],
    [
     "Complete with “as soon as she heard”: 그녀는 그 소식을 ___ 울음을 터뜨렸다.",
     [
      "듣자마자"
     ]
    ]
   ],
   "mistake": [
    "앉았자마자 잠이 들었다.",
    "앉자마자 잠이 들었다.",
    "-자마자 attaches straight to the stem, without -았/었-."
   ]
  },
  "dialogue": {
   "title": "Remembering Grandmother",
   "lines": [
    [
     "A",
     "할머니를 기억해요?",
     "halmeonireul gieokaeyo? — Do you remember Grandmother?"
    ],
    [
     "B",
     "네. 할머니는 저녁에 옛날 얘기를 들려주시곤 했어요.",
     "ne. halmeonineun jeonyeoge yennal yaegireul deullyeojusigon haesseoyo. — Yes. Grandmother used to tell us old tales in the evening."
    ],
    [
     "A",
     "저는 그 얘기를 듣자마자 잠이 들었어요.",
     "jeoneun geu yaegireul deutjamaja jami deureosseoyo. — I fell asleep as soon as I heard them."
    ],
    [
     "B",
     "알아요. 신발을 신은 채로 잤어요!",
     "arayo. sinbareul sineun chaero jasseoyo! — I know. You slept with your shoes on!"
    ],
    [
     "A",
     "어렸을 때 가장 좋아했던 얘기 기억해요?",
     "eoryeosseul ttae gajang joahaetdeon yaegi gieokaeyo? — Do you remember the tale you liked best when you were little?"
    ],
    [
     "B",
     "네. 저는 배고픈 악어 이야기를 가장 좋아했어요.",
     "ne. jeoneun baegopeun ageo iyagireul gajang joahaesseoyo. — Yes. I liked the story of the hungry crocodile best."
    ],
    [
     "A",
     "그때 우리는 일기를 쓰곤 했어요.",
     "geuttae urineun ilgireul sseugon haesseoyo. — We used to keep a diary then."
    ],
    [
     "B",
     "여기 있어요! 이게 제가 찾던 거예요!",
     "yeogi isseoyo! ige jega chatdeon geoyeyo! — Here it is! This is what I was looking for!"
    ]
   ],
   "qs": [
    {
     "q": "What did Grandmother use to do in the evening?",
     "a": [
      "tell old tales",
      "tell stories",
      "told stories"
     ]
    },
    {
     "q": "How did A once sleep?",
     "a": [
      "with shoes on",
      "with their shoes on"
     ]
    },
    {
     "q": "What has B found?",
     "a": [
      "a diary",
      "the diary"
     ]
    }
   ]
  },
  "text": {
   "title": "심베그위레",
   "kind": "Story",
   "paras": [
    [
     "심베그위레의 어머니가 돌아가셨을때, 그녀는 정말 슬펐어요. 천천히, 그들은 어머니 없이 다시 행복해 지기 시작했어요. 매일 저녁 그들은 저녁도 함께 만들었어요.",
     "simbegeuwireui eomeoniga doragasyeosseulttae, geunyeoneun jeongmal seulpeosseoyo. cheoncheonhi, geudeureun eomeoni eopsi dasi haengbokae jigi sijakaesseoyo. maeil jeonyeok geudeureun jeonyeokdo hamkke mandeureosseoyo. — When Simbegwire’s mother died, she was very sad. Slowly, they began to feel happy again without her mother. Every evening they made dinner together."
    ],
    [
     "심베그위레의 삶은 바뀌었어요. 그녀는 더이상 아침에 아버지와 같이 앉아 있을 시간도 없었어요. 그녀는 저녁을 먹자마자 바로 자러갔어요.",
     "simbegeuwireui salmeun bakkwieosseoyo. geunyeoneun deoisang achime abeojiwa gachi anja isseul sigando eopseosseoyo. geunyeoneun jeonyeogeul meokjamaja baro jareogasseoyo. — Simbegwire’s life changed. She no longer had time to sit with her father in the mornings. She went straight to bed after dinner."
    ],
    [
     "그녀는 그녀의 아버지가 떠난 길을 따라 갔어요. 심베그위레의 이모가 자신의 집에 아이를 데려왔어요. 그러나 이번에는 안도의 눈물이었어요.",
     "geunyeoneun geunyeoui abeojiga tteonan gireul ttara gasseoyo. simbegeuwireui imoga jasinui jibe aireul deryeowasseoyo. geureona ibeoneneun andoui nunmurieosseoyo. — She followed the road her father had taken. Simbegwire’s aunt brought the child to her own house. But this time they were tears of relief."
    ]
   ],
   "qs": [
    {
     "q": "What did Simbegwire and her father do together every evening at first?",
     "a": [
      "made dinner",
      "cook dinner",
      "cooked"
     ]
    },
    {
     "q": "What did she no longer have time for?",
     "a": [
      "sitting with her father",
      "sitting with her father in the morning"
     ]
    },
    {
     "q": "Who took her in?",
     "a": [
      "her aunt",
      "an aunt"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "반면, 오히려, 간단히 말해: contrast, define, sum up",
  "goal": "Set two things side by side, define a term and sum up, as in a lecture or an essay.",
  "can": [
   "Contrast with -는 반면 and -는 한편",
   "Reverse an expectation with 오히려",
   "Define with -(이)란 and 을/를 뜻하는, and sum up with 간단히 말해"
  ],
  "words": [
   [
    "반면",
    "on the other hand, whereas",
    "n",
    "banmyeon"
   ],
   [
    "한편",
    "while; meanwhile",
    "n",
    "hanpyeon"
   ],
   [
    "오히려",
    "rather, on the contrary",
    "adv",
    "ohiryeo"
   ],
   [
    "간단히 말해",
    "in short",
    "phrase",
    "gandanhi malhae"
   ],
   [
    "세포",
    "cell",
    "n",
    "sepo"
   ],
   [
    "구조",
    "structure",
    "n",
    "gujo"
   ],
   [
    "기능",
    "function",
    "n",
    "gineung"
   ],
   [
    "단위",
    "unit",
    "n",
    "danwi"
   ],
   [
    "현미경",
    "microscope",
    "n",
    "hyeonmigyeong"
   ],
   [
    "관찰하다",
    "to observe",
    "v",
    "gwanchalhada"
   ],
   [
    "행복",
    "happiness",
    "n",
    "haengbok"
   ],
   [
    "부드러운",
    "soft, gentle",
    "adj",
    "budeureoun"
   ],
   [
    "자신감",
    "confidence",
    "n",
    "jasingam"
   ],
   [
    "전하",
    "electric charge",
    "n",
    "jeonha"
   ],
   [
    "문제를 악화시키다",
    "to make a problem worse",
    "phrase",
    "munjereul akwasikida"
   ]
  ],
  "grammar": {
   "title": "Academic contrast and definition: -는 반면, 오히려, -(이)란",
   "summary": "-는 반면 weighs two facts against each other: 올림활은 보통 더 부드러운 소리를 내는 반면, 내림활은 더 강하고 자신감 넘치는 소리를 냅니다.",
   "body": [
    "**-는 반면** joins two facts that point in opposite directions: **올림활은 보통 더 부드러운 소리를 내는 반면, 내림활은 더 강하고 자신감 넘치는 소리를 냅니다.** (An up-bow usually makes a softer sound, while a down-bow makes a stronger, more confident one.) The topic marker 은/는 on both subjects sharpens the contrast.",
    "**-는 한편** sets facts side by side. The contrast can be there, but it is not the main point: **양성자는 양전하를 지니는 한편, 중성자는 전하가 없습니다.** (Protons carry a positive charge, while neutrons have no charge.)",
    "**오히려** says that the result is the opposite of what one would expect: **도와주려다 다치면, 오히려 문제를 악화시키기만 할 수 있습니다.** (If you get hurt trying to help, you may only make matters worse.)",
    "To raise a term for definition, add **-(이)란**: **톰, 당신에게 행복이란 무엇입니까?** (What is happiness to you, Tom?) To explain a word, use **을/를 뜻하는** before a noun: **셀(cell)은 작은 방을 뜻하는 라틴어 셀라(cella)에서 유래했다.**",
    "**간단히 말해** (in short) opens a summary: **간단히 말해 자동차를 쓰는 것은 로드 트립을 가는 좋은 방법이지만 그것 자체가 야영지가 되는 법은 거의 없다.**"
   ],
   "ex": [
    [
     "올림활은 보통 더 부드러운 소리를 내는 반면, 내림활은 더 강하고 자신감 넘치는 소리를 냅니다.",
     "ollimhwareun botong deo budeureoun sorireul naeneun banmyeon, naerimhwareun deo ganghago jasingam neomchineun sorireul naemnida. — An up-bow usually makes a softer sound, while a down-bow makes a stronger, more confident one."
    ],
    [
     "양성자는 양전하를 지니는 한편, 중성자는 전하가 없습니다. 전자는 음전하를 지닙니다.",
     "yangseongjaneun yangjeonhareul jinineun hanpyeon, jungseongjaneun jeonhaga eopseumnida. jeonjaneun eumjeonhareul jinimnida. — Protons carry a positive charge, while neutrons have no charge. Electrons carry a negative charge."
    ],
    [
     "도와주려다 다치면, 오히려 문제를 악화시키기만 할 수 있습니다.",
     "dowajuryeoda dachimyeon, ohiryeo munjereul akwasikigiman hal su itseumnida. — If you get hurt trying to help, you may only make matters worse."
    ],
    [
     "톰, 당신에게 행복이란 무엇입니까?",
     "tom, dangsinege haengbogiran mueosimnikka? — What is happiness to you, Tom?"
    ],
    [
     "간단히 말해 자동차를 쓰는 것은 로드 트립을 가는 좋은 방법이지만 그것 자체가 야영지가 되는 법은 거의 없다.",
     "gandanhi malhae jadongchareul sseuneun geoseun rodeu teuribeul ganeun joeun bangbeobijiman geugeot jachega yayeongjiga doeneun beobeun geoui eopda. — In short, using your car is a good way to take a road trip, but the car itself seldom becomes a campsite."
    ]
   ],
   "drills": [
    [
     "Ask Tom formally: What is happiness to you? (톰, 당신에게 …)",
     [
      "톰, 당신에게 행복이란 무엇입니까?"
     ]
    ],
    [
     "Complete with “whereas”: 올림활은 보통 더 부드러운 소리를 내는 ___, 내림활은 더 강하고 자신감 넘치는 소리를 냅니다.",
     [
      "반면",
      "반면에"
     ]
    ],
    [
     "Complete with “on the contrary”: 도와주려다 다치면, ___ 문제를 악화시키기만 할 수 있습니다.",
     [
      "오히려"
     ]
    ],
    [
     "Give the two-word phrase that opens a summary: “in short”.",
     [
      "간단히 말해"
     ]
    ],
    [
     "Complete with “which means”: 셀(cell)은 작은 방을 ___ 라틴어 셀라(cella)에서 유래했다.",
     [
      "뜻하는"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A seminar on cells",
   "lines": [
    [
     "A",
     "세포는 무엇입니까?",
     "seponeun mueosimnikka? — What is a cell?"
    ],
    [
     "B",
     "세포는 생물체(생체)의 가장 작은 구조 및 기능 단위이다. 책에 그렇게 쓰여 있습니다.",
     "seponeun saengmulche(saengche)ui gajang jageun gujo mit gineung danwiida. chaege geureoke sseuyeo itseumnida. — “A cell is the smallest structural and functional unit of a living organism.” That is what the book says."
    ],
    [
     "A",
     "어려워요. 간단히 말해 주세요.",
     "eoryeowoyo. gandanhi malhae juseyo. — That’s difficult. Please put it simply."
    ],
    [
     "B",
     "간단히 말해 우리는 세포로 구성되어 있습니다. 세포는 아주 작아요.",
     "gandanhi malhae urineun seporo guseongdoeeo itseumnida. seponeun aju jagayo. — In short, we are made up of cells. Cells are very small."
    ],
    [
     "A",
     "누가 처음 세포를 보았어요?",
     "nuga cheoeum seporeul boasseoyo? — Who first saw cells?"
    ],
    [
     "B",
     "영국의 생물학자 로버트 후크(Robert Hooke)는 현미경으로 죽은 세포를 보았습니다.",
     "yeonggugui saengmulhakja robeoteu hukeu(Robert Hooke)neun hyeonmigyeongeuro jugeun seporeul boatseumnida. — The English biologist Robert Hooke saw dead cells with a microscope."
    ],
    [
     "A",
     "이제 어렵지 않아요. 오히려 재미있어요.",
     "ije eoryeopji anayo. ohiryeo jaemiisseoyo. — It isn’t difficult now. On the contrary, it’s interesting."
    ]
   ],
   "qs": [
    {
     "q": "What are we made up of, according to B?",
     "a": [
      "cells"
     ]
    },
    {
     "q": "Which instrument did Hooke use?",
     "a": [
      "a microscope",
      "microscope"
     ]
    },
    {
     "q": "Does A still find it difficult at the end?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "세포",
   "kind": "Article",
   "paras": [
    [
     "세포는 생물체(생체)의 가장 작은 구조 및 기능 단위이다. 셀(cell)은 작은 방을 뜻하는 라틴어 셀라(cella)에서 유래했다.",
     "seponeun saengmulche(saengche)ui gajang jageun gujo mit gineung danwiida. sel(cell)eun jageun bangeul tteutaneun ratineo sella(cella)eseo yuraehaetda. — A cell is the smallest structural and functional unit of a living organism. “Cell” comes from the Latin word cella, which means small room."
    ],
    [
     "생물을 현미경으로 관찰하면, 이들이 작은 사각형이나 구형으로 구성되어 있다는 것을 볼 수 있습니다.",
     "saengmureul hyeonmigyeongeuro gwanchalhamyeon, ideuri jageun sagakyeongina guhyeongeuro guseongdoeeo itdaneun geoseul bol su itseumnida. — If you observe living things under a microscope, you can see that they are made of small squares or balls."
    ],
    [
     "영국의 생물학자 로버트 후크(Robert Hooke)는 코르크의 작은 사각형을 현미경으로 보았다. 그것들은 방처럼 보였다. 그는 죽은 세포를 관찰한 첫 번째 사람이었다.",
     "yeonggugui saengmulhakja robeoteu hukeu(Robert Hooke)neun koreukeuui jageun sagakyeongeul hyeonmigyeongeuro boatda. geugeotdeureun bangcheoreom boyeotda. geuneun jugeun seporeul gwanchalhan cheot beonjjae saramieotda. — The English biologist Robert Hooke saw small squares in cork with a microscope. They looked like rooms. He was the first person to observe dead cells."
    ]
   ],
   "qs": [
    {
     "q": "What does the Latin word cella mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "In which material did Hooke see small squares?",
     "a": [
      "cork"
     ]
    },
    {
     "q": "Were the cells he saw alive or dead?",
     "a": [
      "dead"
     ]
    }
   ]
  }
 }
]);
