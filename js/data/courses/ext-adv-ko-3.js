import { advBlock } from './_adv.js';

// Korean B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KO_3 = advBlock('ko', 53, [
 {
  "level": "A1",
  "title": "형제가 있어요? Family and what you have",
  "goal": "Say which family members, pets and things you have or don’t have, and ask other people.",
  "can": [
   "I can say what I have with 있어요: 컴퓨터가 있어요.",
   "I can say what I don’t have with 없어요: 돈이 없어요.",
   "I can write a few sentences about my family."
  ],
  "words": [
   [
    "있어요",
    "there is; (I) have",
    "v",
    "isseoyo"
   ],
   [
    "없어요",
    "there isn’t; (I) don’t have",
    "v",
    "eopseoyo"
   ],
   [
    "가족",
    "family",
    "n",
    "gajok"
   ],
   [
    "형제",
    "brothers and sisters, siblings; brothers",
    "n",
    "hyeongje"
   ],
   [
    "아버지",
    "father",
    "n",
    "abeoji"
   ],
   [
    "어머니",
    "mother",
    "n",
    "eomeoni"
   ],
   [
    "언니",
    "older sister (said by a woman)",
    "n",
    "eonni"
   ],
   [
    "오빠",
    "older brother (said by a woman)",
    "n",
    "oppa"
   ],
   [
    "고양이",
    "cat",
    "n",
    "goyang'i"
   ],
   [
    "마리",
    "counter for animals",
    "n",
    "mari"
   ],
   [
    "컴퓨터",
    "computer",
    "n",
    "keompyuteo"
   ],
   [
    "핸드폰",
    "mobile phone",
    "n",
    "haendeupon"
   ]
  ],
  "grammar": {
   "title": "Having: 있어요 and 없어요",
   "summary": "Say what you have with thing + 이/가 있어요: 컴퓨터가 있어요. (I have a computer.)",
   "body": [
    "Korean says “a computer exists” where English says “I have a computer”: **컴퓨터가 있어요.** The thing you have is the subject, so it takes **이** after a consonant (돈**이**) or **가** after a vowel (컴퓨터**가**).",
    "The opposite is a separate word, **없어요**: **돈이 없어요.** (I have no money.)",
    "A question has the same words with a rising voice: **개가 있어요?** (Do you have a dog?) In short everyday questions the 이/가 is often left out: **핸드폰 있어요?** (Do you have a mobile phone?)",
    "To make the owner clear, put the owner first with 은/는, then say how many after the thing: **나는 사과가 몇 개 있어요.** (I have a few apples.) People are counted with 명 and animals with **마리**.",
    "The same verb says where someone is. The place takes 에: **우리 애들은 학교에 있어요.** (My children are in school.)"
   ],
   "ex": [
    [
     "컴퓨터가 있어요.",
     "keompyuteoga isseoyo. — I have a computer."
    ],
    [
     "돈이 없어요.",
     "doni eopseoyo. — I have no money."
    ],
    [
     "개가 있어요?",
     "gaega isseoyo? — Do you have a dog?"
    ],
    [
     "핸드폰 있어요?",
     "haendeupon isseoyo? — Do you have a mobile phone?"
    ],
    [
     "나는 사과가 몇 개 있어요.",
     "naneun sagwaga myeot gae isseoyo. — I have a few apples."
    ],
    [
     "우리 애들은 학교에 있어요.",
     "uri aedeureun hakgyoe isseoyo. — My children are in school."
    ]
   ],
   "drills": [
    [
     "Say in Korean with 있어요: I have a computer.",
     [
      "컴퓨터가 있어요.",
      "컴퓨터 있어요.",
      "저는 컴퓨터가 있어요."
     ]
    ],
    [
     "Say in Korean with 없어요: I have no money.",
     [
      "돈이 없어요.",
      "돈 없어요.",
      "저는 돈이 없어요."
     ]
    ],
    [
     "Ask in Korean with 있어요: Do you have a dog?",
     [
      "개가 있어요?",
      "개 있어요?"
     ]
    ],
    [
     "Ask in Korean with 있어요: Do you have a mobile phone?",
     [
      "핸드폰 있어요?",
      "핸드폰이 있어요?"
     ]
    ],
    [
     "Ask in Korean with 있어요: Do you have a room?",
     [
      "방 있어요?",
      "방이 있어요?"
     ]
    ],
    [
     "Say in Korean with 있어요: I have a question.",
     [
      "질문 있어요.",
      "질문이 있어요."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "형제가 있어요?",
   "lines": [
    [
     "A",
     "형제가 있어요?",
     "hyeongjega isseoyo? — Do you have any siblings?"
    ],
    [
     "B",
     "네, 언니가 한 명 있어요. 오빠는 없어요.",
     "ne, eonniga han myeong isseoyo. oppaneun eopseoyo. — Yes, I have one older sister. I don’t have an older brother."
    ],
    [
     "A",
     "언니는 학생이에요?",
     "eonnineun haksaengieyo? — Is your sister a student?"
    ],
    [
     "B",
     "아니요, 선생님이에요.",
     "aniyo, seonsaengnimieyo. — No, she is a teacher."
    ],
    [
     "A",
     "개가 있어요?",
     "gaega isseoyo? — Do you have a dog?"
    ],
    [
     "B",
     "아니요, 개는 없어요. 고양이가 두 마리 있어요.",
     "aniyo, gaeneun eopseoyo. goyangiga du mari isseoyo. — No, I don’t have a dog. I have two cats."
    ],
    [
     "A",
     "저도 고양이를 좋아해요!",
     "jeodo goyangireul joahaeyo! — I like cats too!"
    ]
   ],
   "qs": [
    {
     "q": "What is B’s sister’s job?",
     "a": [
      "teacher",
      "she is a teacher",
      "a teacher"
     ]
    },
    {
     "q": "Which pets does B have?",
     "a": [
      "two cats",
      "cats",
      "2 cats"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce your family to a new Korean friend in 6 to 8 short sentences: how many people there are, who they are, who you don’t have, one person’s job, and a pet.",
   "sub": "Use 있어요 and 없어요, 명 for people and 마리 for animals. Keep the polite -요 ending.",
   "use": [
    "가족",
    "없어요",
    "마리"
   ],
   "model": [
    "안녕하세요! 저는 학생이에요. 우리 가족은 네 명이에요. 아버지, 어머니, 언니가 있어요. 오빠는 없어요. 언니는 선생님이에요. 고양이가 한 마리 있어요. 저는 고양이를 정말 좋아해요.",
    "Short polite sentences, 있어요 and 없어요 side by side, and the right counters: 명 for people, 마리 for the cat."
   ]
  }
 },
 {
  "level": "A2",
  "title": "작은 마을, 좋은 사람: describing people and places",
  "goal": "Describe a person or a place by putting an adjective in front of the noun.",
  "can": [
   "I can put a description before a noun: 작은 아파트, 좋은 사람.",
   "I can use the special forms 긴, 아름다운 and 맛있는.",
   "I can write a short message describing where I live and someone I know."
  ],
  "words": [
   [
    "작은",
    "small (before a noun)",
    "adj",
    "jageun"
   ],
   [
    "좋은",
    "good (before a noun)",
    "adj",
    "jo'eun"
   ],
   [
    "긴",
    "long (before a noun)",
    "adj",
    "gin"
   ],
   [
    "조용한",
    "quiet (before a noun)",
    "adj",
    "joyonghan"
   ],
   [
    "유명한",
    "famous (before a noun)",
    "adj",
    "yumyeonghan"
   ],
   [
    "친절한",
    "kind (before a noun)",
    "adj",
    "chinjeolhan"
   ],
   [
    "오래된",
    "old (of things, before a noun)",
    "adj",
    "oraedoen"
   ],
   [
    "새로운",
    "new (before a noun)",
    "adj",
    "saeroun"
   ],
   [
    "아름다운",
    "beautiful (before a noun)",
    "adj",
    "areumdaun"
   ],
   [
    "맛있는",
    "delicious (before a noun)",
    "adj",
    "masinneun"
   ],
   [
    "마을",
    "village, small town",
    "n",
    "ma'eul"
   ],
   [
    "나라",
    "country",
    "n",
    "nara"
   ],
   [
    "도서관",
    "library",
    "n",
    "doseogwan"
   ],
   [
    "곳",
    "place",
    "n",
    "got"
   ]
  ],
  "grammar": {
   "title": "Adjectives before a noun: -(으)ㄴ",
   "summary": "Put the adjective before the noun with -(으)ㄴ: 그는 좋은 사람이에요. (He is a good person.)",
   "body": [
    "At the end of a sentence an adjective behaves like a verb: **그 사람은 키가 커.** (He is tall.) Before a noun it changes its ending: **톰은 키가 큰 사람이다.** (Tom is a tall man.)",
    "If the stem ends in a vowel, add **-ㄴ**: 크다 → **큰**, 유명하다 → **유명한**, 조용하다 → **조용한**. See **미국은 큰 나라입니다.** (The United States is a large country.) If it ends in a consonant, add **-은**: 작다 → **작은**, 좋다 → **좋은**, as in **나는 작은 아파트에 살아요.** (I live in a small apartment.)",
    "Two common groups change the stem. 길다 (to be long) loses its ㄹ: **긴** 편지 (a long letter). 아름답다 (to be beautiful) changes ㅂ to 우: **아름다운** 곳 (a beautiful place).",
    "Adjectives made with 있다 take **-는**: 맛있다 → **맛있는**, as in **맛있는 거 먹자.** (Let’s eat something delicious.) This one is casual; say it to a friend."
   ],
   "ex": [
    [
     "그는 좋은 사람이에요.",
     "geuneun joeun saramieyo. — He is a good person."
    ],
    [
     "나는 작은 아파트에 살아요.",
     "naneun jageun apateue sarayo. — I live in a small apartment."
    ],
    [
     "미국은 큰 나라입니다.",
     "migugeun keun naraimnida. — The United States is a large country."
    ],
    [
     "그녀의 삼촌은 유명한 의사입니다.",
     "geunyeoui samchoneun yumyeonghan uisaimnida. — Her uncle is a famous doctor."
    ],
    [
     "나는 그녀에게 긴 편지를 썼다.",
     "naneun geunyeoege gin pyeonjireul sseotda. — I wrote a long letter to her."
    ],
    [
     "맛있는 거 먹자.",
     "masinneun geo meokja. — Let’s eat something delicious."
    ]
   ],
   "drills": [
    [
     "Say in Korean with 그는 … 이에요: He is a good person.",
     [
      "그는 좋은 사람이에요."
     ]
    ],
    [
     "Say in Korean, starting with 나는 and ending with 살아요: I live in a small apartment.",
     [
      "나는 작은 아파트에 살아요.",
      "나는 작은 아파트에서 살아요."
     ]
    ],
    [
     "Say in Korean, formal style: The United States is a large country.",
     [
      "미국은 큰 나라입니다."
     ]
    ],
    [
     "Complete with “famous”: 그녀의 삼촌은 ___ 의사입니다.",
     [
      "유명한"
     ]
    ],
    [
     "Complete with “long”: 나는 그녀에게 ___ 편지를 썼다.",
     [
      "긴"
     ]
    ],
    [
     "Say to a friend in Korean, with 거: Let’s eat something delicious.",
     [
      "맛있는 거 먹자."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "어디에 살아요?",
   "lines": [
    [
     "A",
     "지금 어디에 살아요?",
     "jigeum eodie sarayo? — Where do you live now?"
    ],
    [
     "B",
     "작은 마을에 살아요. 아주 조용한 곳이에요.",
     "jageun maeure sarayo. aju joyonghan gosieyo. — I live in a small village. It’s a very quiet place."
    ],
    [
     "A",
     "마을에 뭐가 있어요?",
     "maeure mwoga isseoyo? — What is there in the village?"
    ],
    [
     "B",
     "오래된 도서관이 하나 있어요. 그리고 아름다운 공원이 있어요.",
     "oraedoen doseogwani hana isseoyo. geurigo areumdaun gongwoni isseoyo. — There is an old library. And there is a beautiful park."
    ],
    [
     "A",
     "사람들은 어때요?",
     "saramdeureun eottaeyo? — What are the people like?"
    ],
    [
     "B",
     "아주 친절한 사람들이에요. 저는 새로운 친구도 만났어요.",
     "aju chinjeolhan saramdeurieyo. jeoneun saeroun chingudo mannasseoyo. — They are very kind people. I’ve made a new friend too."
    ],
    [
     "A",
     "저도 가고 싶어요!",
     "jeodo gago sipeoyo! — I want to go too!"
    ],
    [
     "B",
     "그럼 주말에 오세요. 같이 맛있는 거 먹어요!",
     "geureom jumare oseyo. gachi masinneun geo meogeoyo! — Then come at the weekend. Let’s eat something delicious together!"
    ]
   ],
   "qs": [
    {
     "q": "What kind of place is the village?",
     "a": [
      "very quiet",
      "quiet",
      "small and quiet",
      "a quiet place"
     ]
    },
    {
     "q": "What is the library like?",
     "a": [
      "old",
      "it is old"
     ]
    },
    {
     "q": "When should A come?",
     "a": [
      "at the weekend",
      "the weekend",
      "weekend",
      "on the weekend"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 7 to 10 short sentences to a Korean friend. Describe the place where you live now, one building or park there, and one person you have met.",
   "sub": "Put at least four adjectives before nouns, and keep the polite -요 style all the way through.",
   "use": [
    "마을",
    "조용한",
    "친절한"
   ],
   "model": [
    "안녕하세요! 저는 지금 작은 마을에 살고 있어요. 아주 조용한 곳이에요. 마을에 오래된 도서관이 하나 있어요. 저는 거기에서 새로운 친구를 만났어요. 그 친구는 키가 커요. 그리고 아주 친절한 사람이에요. 주말에 우리는 같이 아름다운 공원에 가요. 좋은 하루 보내세요!",
    "Adjectives before nouns (작은 마을, 조용한 곳, 친절한 사람) are mixed with one at the end of a sentence (키가 커요)."
   ]
  }
 }
]);
