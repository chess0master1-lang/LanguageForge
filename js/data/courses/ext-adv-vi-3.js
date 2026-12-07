import { advBlock } from './_adv.js';

// Vietnamese B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_VI_3 = advBlock('vi', 42, [
 {
  "level": "A1",
  "title": "Ở đâu? Saying where things are",
  "goal": "Ask where something is and answer with ở and a place word.",
  "can": [
   "I can ask where something is with ở đâu.",
   "I can say ở trong, ở trên and ở dưới.",
   "I can say what is in a place with place + có + thing."
  ],
  "words": [
   [
    "ở",
    "to be (somewhere); in, at",
    "v"
   ],
   [
    "ở đâu",
    "where",
    "phrase"
   ],
   [
    "trong",
    "in, inside",
    "prep"
   ],
   [
    "trên",
    "on, above",
    "prep"
   ],
   [
    "dưới",
    "under, below",
    "prep"
   ],
   [
    "ở đây",
    "here",
    "adv"
   ],
   [
    "ở đó",
    "there",
    "adv"
   ],
   [
    "thư viện",
    "library",
    "n"
   ],
   [
    "bản đồ",
    "map",
    "n"
   ],
   [
    "tường",
    "wall",
    "n"
   ],
   [
    "bàn",
    "table, desk",
    "n"
   ],
   [
    "tủ lạnh",
    "refrigerator",
    "n"
   ],
   [
    "mèo",
    "cat",
    "n"
   ],
   [
    "sữa",
    "milk",
    "n"
   ]
  ],
  "grammar": {
   "title": "Location with ở",
   "summary": "Use ở to say where something is: Bản đồ ở trên tường. (The map is on the wall.)",
   "body": [
    "**ở** already means “be at”, so a sentence about a place does not use **là**: **Tom ở nhà.** (Tom is home.)",
    "Put a place word between **ở** and the noun: **ở trong** (in), **ở trên** (on), **ở dưới** (under), **ở gần** (near). Example: **Bản đồ ở trên tường.** (The map is on the wall.)",
    "To ask, leave the word order as it is and put **ở đâu** at the end: **Máy tính của bạn ở đâu?** (Where is your computer?)",
    "To say that something exists in a place, start with the place and use **có**: **Trong tủ lạnh có sữa.** (There is milk in the refrigerator.)"
   ],
   "ex": [
    [
     "Bản đồ ở trên tường.",
     "The map is on the wall."
    ],
    [
     "Tôi đang ở trong thư viện.",
     "I'm in the library."
    ],
    [
     "Nhà tôi ở gần trường.",
     "My house is close to the school."
    ],
    [
     "Trong tủ lạnh có sữa.",
     "There is milk in the refrigerator."
    ],
    [
     "Có con mèo nào ở dưới bàn không?",
     "Is there a cat under the table?"
    ],
    [
     "Máy tính của bạn ở đâu?",
     "Where's your computer?"
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: The map is on the wall. (use ở trên)",
     [
      "Bản đồ ở trên tường."
     ]
    ],
    [
     "Say in Vietnamese: I am in the library. (use trong)",
     [
      "Tôi đang ở trong thư viện.",
      "Tôi ở trong thư viện."
     ]
    ],
    [
     "Ask in Vietnamese: Where is your computer? (use bạn)",
     [
      "Máy tính của bạn ở đâu?"
     ]
    ],
    [
     "Say in Vietnamese: There is milk in the refrigerator. (start with the place)",
     [
      "Trong tủ lạnh có sữa."
     ]
    ],
    [
     "Say in Vietnamese: My house is near the school. (use ở gần)",
     [
      "Nhà tôi ở gần trường.",
      "Nhà của tôi ở gần trường."
     ]
    ],
    [
     "Say in Vietnamese: Tom is home.",
     [
      "Tom ở nhà."
     ]
    ]
   ],
   "mistake": [
    "Tom là ở nhà.",
    "Tom ở nhà.",
    "ở already means “be at”; do not add là before a place."
   ]
  },
  "dialogue": {
   "title": "Con mèo của tôi đâu rồi?",
   "lines": [
    [
     "A",
     "Con mèo của tôi đâu rồi?",
     "Where's my cat?"
    ],
    [
     "B",
     "Nó có ở dưới bàn không?",
     "Is it under the table?"
    ],
    [
     "A",
     "Không, nó không ở đó.",
     "No, it is not there."
    ],
    [
     "B",
     "Lại đây mà xem này! Trong nhà bếp có một con mèo.",
     "Come here and look! There is a cat in the kitchen."
    ],
    [
     "A",
     "Nó đang làm gì?",
     "What is it doing?"
    ],
    [
     "B",
     "Nó đang uống sữa.",
     "It is drinking milk."
    ]
   ],
   "qs": [
    {
     "q": "Where is the cat?",
     "a": [
      "in the kitchen",
      "the kitchen"
     ]
    },
    {
     "q": "What is the cat doing?",
     "a": [
      "drinking milk",
      "it is drinking milk"
     ]
    }
   ]
  },
  "text": {
   "title": "Nhà tôi",
   "kind": "Article",
   "paras": [
    [
     "Nhà tôi ở gần trường. Nhà có hai phòng ngủ và một phòng khách.",
     "My house is near the school. It has two bedrooms and a living room."
    ],
    [
     "Mẹ tôi đang nấu ăn trong bếp. Trong tủ lạnh có sữa. Con mèo ở dưới bàn.",
     "My mom is cooking in the kitchen. There is milk in the refrigerator. The cat is under the table."
    ],
    [
     "Gần nhà tôi có một thư viện. Tôi thích đọc sách ở thư viện.",
     "There is a library near my house. I like to read books at the library."
    ]
   ],
   "qs": [
    {
     "q": "What is the house near?",
     "a": [
      "the school",
      "a school",
      "school"
     ]
    },
    {
     "q": "Where is the mother?",
     "a": [
      "in the kitchen",
      "the kitchen"
     ]
    },
    {
     "q": "Where does the writer like to read?",
     "a": [
      "at the library",
      "the library",
      "in the library"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe where you live: what your home is near, what is in one room and where two things are. Write 5 or 6 short sentences.",
   "sub": "ở with a place word, one sentence with place + có + thing, short complete sentences",
   "use": [
    "trong",
    "trên",
    "dưới"
   ],
   "model": [
    "Nhà tôi ở gần thư viện. Trong phòng khách có một cái bàn và hai cái ghế. Bản đồ ở trên tường. Con mèo của tôi ở dưới bàn. Quyển sách ở trên ghế. Tôi thích ở nhà.",
    "Uses ở + place word for position and place + có for what is there."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Tối nay bạn có rảnh không? Invitations",
  "goal": "Invite someone, accept or turn down an invitation, and fix a time.",
  "can": [
   "I can ask Tối nay bạn có rảnh không?",
   "I can suggest with hãy … nào and hay là … đi.",
   "I can invite with mời … đến and thank someone for an invitation."
  ],
  "words": [
   [
    "rảnh",
    "free, not busy",
    "adj"
   ],
   [
    "bận",
    "busy",
    "adj"
   ],
   [
    "mời",
    "to invite",
    "v"
   ],
   [
    "bữa tiệc",
    "party",
    "n"
   ],
   [
    "buổi tiệc",
    "party (a planned event)",
    "n"
   ],
   [
    "sinh nhật",
    "birthday",
    "n"
   ],
   [
    "tổ chức",
    "to organise, to hold (an event)",
    "v"
   ],
   [
    "dự",
    "to attend",
    "v"
   ],
   [
    "tối nay",
    "tonight, this evening",
    "adv"
   ],
   [
    "cùng",
    "together, along with",
    "adv"
   ],
   [
    "xem phim",
    "to watch a film",
    "v"
   ],
   [
    "rạp chiếu phim",
    "cinema",
    "n"
   ],
   [
    "đi dạo",
    "to go for a walk",
    "v"
   ],
   [
    "hay là",
    "or else; how about",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Inviting, suggesting and replying",
   "summary": "Check first, then suggest: Tối nay bạn có rảnh không? (Are you free tonight?)",
   "body": [
    "Start by asking whether the person is free: **Tối nay bạn có rảnh không?** (Are you free tonight?) The answer is **rảnh** or **bận**: **Hôm nay tôi rảnh.** (I’m free today.)",
    "For “let’s”, wrap the verb in **hãy … nào**: **Hãy đi xem phim nào!** (Let’s go to the movies!)",
    "To add someone to your plan, ask **có muốn đi cùng không?**: **Bọn tôi định đi mua sắm; cậu có muốn đi cùng không?** (We’re going shopping; do you want to come?)",
    "To offer a different idea, use **hay là chúng ta … đi**: **hay là chúng ta đi dạo đi** (let’s take a walk instead).",
    "**mời** takes the person, then **đến** or **tới** and the event: **Cảm ơn bạn vì đã mời tôi đến dự bữa tiệc này.** (Thank you for inviting me to the party.)"
   ],
   "ex": [
    [
     "Tối nay bạn có rảnh không?",
     "Are you free tonight?"
    ],
    [
     "Hãy đi xem phim nào!",
     "Let’s go to the movies!"
    ],
    [
     "Bọn tôi định đi mua sắm; cậu có muốn đi cùng không?",
     "We're going shopping; do you want to come?"
    ],
    [
     "Tôi không có hứng đi xem phim, hay là chúng ta đi dạo đi.",
     "I don't feel like going to the movies. Let's take a walk instead."
    ],
    [
     "Cảm ơn bạn vì đã mời tôi đến dự bữa tiệc này.",
     "Thank you for inviting me to the party."
    ],
    [
     "Bạn có định mời cô ấy tới dự bữa tiệc không?",
     "Are you going to invite her to the party?"
    ]
   ],
   "drills": [
    [
     "Ask in Vietnamese: Are you free tonight? (use bạn)",
     [
      "Tối nay bạn có rảnh không?",
      "Bạn có rảnh tối nay không?"
     ]
    ],
    [
     "Say in Vietnamese: I’m free today. (start with the time)",
     [
      "Hôm nay tôi rảnh."
     ]
    ],
    [
     "Say in Vietnamese: Let’s go to the movies! (use hãy … nào)",
     [
      "Hãy đi xem phim nào!"
     ]
    ],
    [
     "Say in Vietnamese: I will invite you. (use bạn)",
     [
      "Tôi sẽ mời bạn."
     ]
    ],
    [
     "Ask in Vietnamese: Are you coming to the party tonight? (use bạn and end with tối nay chứ)",
     [
      "Bạn sẽ đến bữa tiệc tối nay chứ?"
     ]
    ],
    [
     "Ask in Vietnamese: Is Monday OK? (end with được không)",
     [
      "Thứ Hai được không?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Đi xem phim nhé?",
   "lines": [
    [
     "A",
     "Tối nay bạn có rảnh không?",
     "Are you free tonight?"
    ],
    [
     "B",
     "Tối nay tôi bận. Có chuyện gì vậy?",
     "I’m busy tonight. What’s up?"
    ],
    [
     "A",
     "Tôi muốn đi xem phim cùng bạn.",
     "I want to go and see a film with you."
    ],
    [
     "B",
     "Thứ Bảy được không?",
     "Is Saturday OK?"
    ],
    [
     "A",
     "Thứ Bảy tôi rảnh. Gặp bạn ở rạp chiếu phim nhé.",
     "I’m free on Saturday. See you at the cinema."
    ],
    [
     "B",
     "Cảm ơn bạn vì đã mời tôi!",
     "Thank you for inviting me!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want to do?",
     "a": [
      "see a film",
      "go to the movies",
      "watch a film"
     ]
    },
    {
     "q": "Which day do they choose?",
     "a": [
      "Saturday",
      "on Saturday"
     ]
    }
   ]
  },
  "text": {
   "title": "Thư mời sinh nhật",
   "kind": "Letter",
   "paras": [
    [
     "Chào bạn! Thứ ba tới là sinh nhật của tôi và tôi sẽ tổ chức một buổi tiệc sinh nhật. Tôi muốn mời bạn đến dự.",
     "Hello! Next Tuesday is my birthday, and I’m having a birthday party. I would like to invite you to come."
    ],
    [
     "Bữa tiệc bắt đầu lúc bảy giờ tối ở nhà tôi. Mẹ tôi sẽ nấu ăn, và chúng ta sẽ hát cùng nhau.",
     "The party starts at seven in the evening at my house. My mother will cook, and we will sing together."
    ],
    [
     "Nếu hôm đó bạn bận, hãy gọi cho tôi nhé. Tôi rất mong được gặp bạn!",
     "If you are busy that day, please call me. I really hope to see you!"
    ]
   ],
   "qs": [
    {
     "q": "When is the birthday?",
     "a": [
      "next Tuesday",
      "Tuesday"
     ]
    },
    {
     "q": "What time does the party start?",
     "a": [
      "seven in the evening",
      "7 pm",
      "at seven"
     ]
    },
    {
     "q": "What should the reader do if busy?",
     "a": [
      "call",
      "call the writer",
      "phone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message inviting a friend to a party or to the cinema. Say what, when and where, and ask for an answer. Write 6 to 8 sentences.",
   "sub": "a question with rảnh, the verb mời, a time, a place and a friendly ending with nhé",
   "use": [
    "rảnh",
    "mời",
    "bữa tiệc"
   ],
   "model": [
    "Chào Lan! Thứ Bảy này bạn có rảnh không? Tôi muốn mời bạn đến dự bữa tiệc sinh nhật của tôi. Bữa tiệc bắt đầu lúc bảy giờ tối ở nhà tôi. Chúng ta sẽ ăn tối và nghe nhạc. Nếu bạn bận, hãy gọi cho tôi. Trả lời tôi trước thứ Sáu nhé!",
    "Checks that the friend is free, then gives the event, time and place, asks for an answer and closes softly with nhé."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Cô ấy trông rất trẻ: describing people",
  "goal": "Describe what someone looks like and what kind of person they are.",
  "can": [
   "I can describe looks with có đôi mắt đẹp and có mái tóc đen.",
   "I can give an impression with trông.",
   "I can say who someone looks like with giống."
  ],
  "words": [
   [
    "trông",
    "to look, to seem",
    "v"
   ],
   [
    "giống",
    "to resemble, to be like",
    "v"
   ],
   [
    "cao",
    "tall, high",
    "adj"
   ],
   [
    "trẻ",
    "young",
    "adj"
   ],
   [
    "già",
    "old (of people)",
    "adj"
   ],
   [
    "gầy",
    "thin",
    "adj"
   ],
   [
    "béo",
    "fat",
    "adj"
   ],
   [
    "xinh đẹp",
    "pretty, beautiful",
    "adj"
   ],
   [
    "mái tóc",
    "head of hair",
    "n"
   ],
   [
    "đôi mắt",
    "(pair of) eyes",
    "n"
   ],
   [
    "tốt bụng",
    "kind-hearted",
    "adj"
   ],
   [
    "thân thiện",
    "friendly",
    "adj"
   ],
   [
    "hiền",
    "gentle, kind",
    "adj"
   ],
   [
    "chăm chỉ",
    "hard-working",
    "adj"
   ],
   [
    "khỏe mạnh",
    "healthy, strong",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Describing people: có, trông, giống",
   "summary": "Give an impression with trông: Cô ấy trông rất trẻ. (She looks very young.)",
   "body": [
    "An adjective follows the person directly, with no word for “is”: **Chú tôi gầy nhưng dì tôi lại béo.** (My uncle is thin, but my aunt is fat.) Here **lại** marks the contrast.",
    "For hair and eyes, use **có** + noun + adjective: **Mary có đôi mắt đẹp.** (Mary has beautiful eyes.) The adjective comes after the noun.",
    "**trông** gives your impression and stands before the adjective: **Cô ấy trông rất trẻ.** (She looks very young.) With **giống** it means “look like”: **Đứa bé trông giống mẹ mình.** (The baby looks like his mother.)",
    "Join two qualities with **vừa …, vừa …**: **Giáo viên tiếng Anh của chúng tôi vừa nghiêm khắc, vừa tốt bụng.** (Our English teacher is both strict and kind.)"
   ],
   "ex": [
    [
     "Cô ấy trông rất trẻ.",
     "She looks very young."
    ],
    [
     "Mary có đôi mắt đẹp.",
     "Mary has beautiful eyes."
    ],
    [
     "Mary có mái tóc đen tuyệt đẹp.",
     "Mary has beautiful dark hair."
    ],
    [
     "Chú tôi gầy nhưng dì tôi lại béo.",
     "My uncle is thin, but my aunt is fat."
    ],
    [
     "Đứa bé trông giống mẹ mình.",
     "The baby looks like his mother."
    ],
    [
     "Giáo viên tiếng Anh của chúng tôi vừa nghiêm khắc, vừa tốt bụng.",
     "Our English teacher is both strict and kind."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Mary has beautiful eyes. (use đôi mắt)",
     [
      "Mary có đôi mắt đẹp."
     ]
    ],
    [
     "Say in Vietnamese: She looks very young. (use cô ấy)",
     [
      "Cô ấy trông rất trẻ."
     ]
    ],
    [
     "Say in Vietnamese: The baby looks like his mother. (use đứa bé, end with mình)",
     [
      "Đứa bé trông giống mẹ mình.",
      "Đứa bé giống mẹ mình."
     ]
    ],
    [
     "Say in Vietnamese: My uncle is thin, but my aunt is fat. (use chú, dì and lại)",
     [
      "Chú tôi gầy nhưng dì tôi lại béo."
     ]
    ],
    [
     "Ask in Vietnamese: Is Tom tall?",
     [
      "Tom có cao không?"
     ]
    ],
    [
     "Say in Vietnamese: My grandmother is old but healthy.",
     [
      "Bà tôi già nhưng khỏe mạnh.",
      "Bà của tôi già nhưng khỏe mạnh."
     ]
    ]
   ],
   "mistake": [
    "Cô ấy là rất trẻ.",
    "Cô ấy rất trẻ.",
    "là links nouns; an adjective follows the person directly."
   ]
  },
  "dialogue": {
   "title": "Cô gái đó là ai?",
   "lines": [
    [
     "A",
     "Cô gái xinh đẹp ngồi cạnh Jack là ai?",
     "Who is the pretty girl sitting beside Jack?"
    ],
    [
     "B",
     "Cô ấy là Mary, em gái của Jack.",
     "She is Mary, Jack’s younger sister."
    ],
    [
     "A",
     "Cô ấy trông rất trẻ.",
     "She looks very young."
    ],
    [
     "B",
     "Cô ấy hai mươi tuổi.",
     "She is twenty."
    ],
    [
     "A",
     "Cô ấy có giống Jack không?",
     "Is she like Jack?"
    ],
    [
     "B",
     "Không. Jack cao và gầy. Nhưng cả hai đều rất thân thiện.",
     "No. Jack is tall and thin. But both are very friendly."
    ]
   ],
   "qs": [
    {
     "q": "Who is Mary?",
     "a": [
      "Jack’s younger sister",
      "Jack's sister",
      "his sister"
     ]
    },
    {
     "q": "How old is she?",
     "a": [
      "twenty",
      "20"
     ]
    },
    {
     "q": "What do Mary and Jack have in common?",
     "a": [
      "they are friendly",
      "both are friendly",
      "friendly"
     ]
    }
   ]
  },
  "text": {
   "title": "Những người trong gia đình tôi",
   "kind": "Article",
   "paras": [
    [
     "Bà tôi già nhưng khỏe mạnh. Bà có mái tóc trắng và đôi mắt đẹp.",
     "My grandmother is old but healthy. She has white hair and beautiful eyes."
    ],
    [
     "Chú tôi gầy nhưng dì tôi lại béo. Chú tôi làm việc chăm chỉ, còn dì tôi nấu ăn rất ngon.",
     "My uncle is thin, but my aunt is fat. My uncle works hard, and my aunt cooks very well."
    ],
    [
     "Anh trai tôi cao và hiền. Mọi người thường nói rằng anh ấy giống mẹ, còn tôi giống bố.",
     "My older brother is tall and gentle. People often say that he is like our mother, while I am like our father."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the grandmother’s hair?",
     "a": [
      "white"
     ]
    },
    {
     "q": "Who cooks very well?",
     "a": [
      "the aunt",
      "aunt",
      "my aunt"
     ]
    },
    {
     "q": "Who does the brother take after?",
     "a": [
      "the mother",
      "mother",
      "his mother"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ngày càng, không còn … nữa: how things change",
  "goal": "Describe habits and say how people and places have changed.",
  "can": [
   "I can describe a steady change with ngày càng and dần dần.",
   "I can say something has stopped with không còn … nữa.",
   "I can contrast trước đây with bây giờ and say I am used to something with quen."
  ],
  "words": [
   [
    "ngày càng",
    "more and more, increasingly",
    "adv"
   ],
   [
    "dần dần",
    "gradually",
    "adv"
   ],
   [
    "trở nên",
    "to become (+ adjective)",
    "v"
   ],
   [
    "không còn",
    "no longer",
    "phrase"
   ],
   [
    "trước đây",
    "before, formerly",
    "adv"
   ],
   [
    "trước kia",
    "in the past, formerly",
    "adv"
   ],
   [
    "gần đây",
    "recently",
    "adv"
   ],
   [
    "dạo này",
    "these days, lately",
    "adv"
   ],
   [
    "kể từ khi",
    "since (the time when)",
    "conj"
   ],
   [
    "hiếm khi",
    "rarely",
    "adv"
   ],
   [
    "thường xuyên",
    "regularly, often",
    "adv"
   ],
   [
    "quen",
    "to be used to, to be familiar with",
    "v"
   ],
   [
    "giàu có",
    "rich, wealthy",
    "adj"
   ],
   [
    "tăng cân",
    "to gain weight",
    "v"
   ],
   [
    "bỏ thuốc",
    "to quit smoking",
    "v"
   ],
   [
    "đông đúc",
    "crowded",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Change: ngày càng, trở nên, không còn … nữa",
   "summary": "Put ngày càng before the quality that grows: Thành phố của chúng tôi đang ngày càng lớn hơn. (Our city is getting bigger and bigger.)",
   "body": [
    "**ngày càng** stands before the adjective or verb and means “more and more”: **Thành phố của chúng tôi đang ngày càng lớn hơn.** (Our city is getting bigger and bigger.)",
    "**trở nên** is followed by an adjective: **Cô ấy đã trở nên giàu có.** (She became rich.) With a noun you already know **trở thành**. Add **dần dần** for a slow change: **Bà tôi dần dần trở nên hay quên và yếu hơn.** (My grandmother was gradually becoming forgetful and frail.)",
    "**không còn … nữa** wraps around what has stopped: **Tom không còn đến đây nữa.** (Tom never comes here anymore.)",
    "For a habit that is now easy, use **đã quen rồi**, as in **ban đầu thì rất khó, nhưng bây giờ thì tôi đã quen rồi** (it was hard at first, but now I’m used to it)."
   ],
   "ex": [
    [
     "Thành phố của chúng tôi đang ngày càng lớn hơn.",
     "Our city is getting bigger and bigger."
    ],
    [
     "Bà tôi dần dần trở nên hay quên và yếu hơn.",
     "My grandmother was gradually becoming forgetful and frail."
    ],
    [
     "Cô ấy đã trở nên giàu có.",
     "She became rich."
    ],
    [
     "Tom không còn đến đây nữa.",
     "Tom never comes here anymore."
    ],
    [
     "Lúc tôi mới bắt đầu tập thức dậy lúc 6 giờ sáng, ban đầu thì rất khó, nhưng bây giờ thì tôi đã quen rồi.",
     "When I first started getting up at 6 a.m. it was very hard, but now I’m used to it."
    ],
    [
     "Cuộc sống của tôi đã không còn như trước kể từ khi tôi gặp Tom.",
     "My life hasn't been the same since I met Tom."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Our city is getting bigger and bigger. (use chúng tôi đang ngày càng)",
     [
      "Thành phố của chúng tôi đang ngày càng lớn hơn."
     ]
    ],
    [
     "Say in Vietnamese: Tom doesn’t come here anymore. (use không còn … nữa)",
     [
      "Tom không còn đến đây nữa."
     ]
    ],
    [
     "Say in Vietnamese: She became rich. (use cô ấy, trở nên and giàu có)",
     [
      "Cô ấy đã trở nên giàu có.",
      "Cô ấy trở nên giàu có."
     ]
    ],
    [
     "Say in Vietnamese: I gained weight recently. (start with the time, end with rồi)",
     [
      "Gần đây tôi tăng cân rồi."
     ]
    ],
    [
     "Say in Vietnamese: Tom rarely complains.",
     [
      "Tom hiếm khi phàn nàn."
     ]
    ],
    [
     "Say in Vietnamese: He decided to quit smoking.",
     [
      "Anh ta quyết định bỏ thuốc.",
      "Anh ấy quyết định bỏ thuốc.",
      "Anh ấy đã quyết định bỏ thuốc."
     ]
    ]
   ],
   "mistake": [
    "Cô ấy đã trở thành giàu có.",
    "Cô ấy đã trở nên giàu có.",
    "trở nên goes with an adjective, trở thành with a noun."
   ]
  },
  "dialogue": {
   "title": "Dạo này thế nào?",
   "lines": [
    [
     "A",
     "Chào Meg, dạo này cô thế nào?",
     "Hello, Meg, how have you been?"
    ],
    [
     "B",
     "Tôi khỏe, nhưng gần đây tôi tăng cân rồi.",
     "I’m well, but I’ve gained weight recently."
    ],
    [
     "A",
     "Cô không còn chạy bộ nữa à?",
     "Don’t you go running any more?"
    ],
    [
     "B",
     "Hiếm khi. Công việc của tôi ngày càng nhiều.",
     "Rarely. I have more and more work."
    ],
    [
     "A",
     "Tôi chạy bộ lúc sáu giờ sáng. Ban đầu thì rất khó, nhưng bây giờ thì tôi đã quen rồi.",
     "I go running at six in the morning. It was very hard at first, but now I’m used to it."
    ],
    [
     "B",
     "Vậy thì ngày mai tôi sẽ chạy cùng anh!",
     "Then tomorrow I’ll run with you!"
    ]
   ],
   "qs": [
    {
     "q": "Why does Meg rarely run now?",
     "a": [
      "she has more and more work",
      "too much work",
      "work"
     ]
    },
    {
     "q": "When does A go running?",
     "a": [
      "at six in the morning",
      "6 am",
      "six"
     ]
    },
    {
     "q": "What will Meg do tomorrow?",
     "a": [
      "run with him",
      "go running",
      "run with A"
     ]
    }
   ]
  },
  "text": {
   "title": "Thành phố của chúng tôi",
   "kind": "Opinion",
   "paras": [
    [
     "Thành phố của chúng tôi đang ngày càng lớn hơn. Trước đây ở đây có nhiều cây, nhưng bây giờ chỉ có nhà cao và xe máy.",
     "Our city is getting bigger and bigger. There used to be many trees here, but now there are only tall buildings and motorbikes."
    ],
    [
     "Đường phố trở nên đông đúc. Bà tôi không còn đi chợ một mình nữa, và bà hiếm khi ra ngoài vào buổi tối.",
     "The streets have become crowded. My grandmother no longer goes to the market alone, and she rarely goes out in the evening."
    ],
    [
     "Nhưng cuộc sống cũng tốt hơn trước kia. Trường học và bệnh viện ở gần nhà, và gia đình tôi dần dần quen với cuộc sống mới.",
     "But life is also better than before. The school and the hospital are near home, and my family is gradually getting used to the new life."
    ]
   ],
   "qs": [
    {
     "q": "What was there in the past?",
     "a": [
      "many trees",
      "trees"
     ]
    },
    {
     "q": "What does the grandmother no longer do?",
     "a": [
      "go to the market alone",
      "go alone to the market"
     ]
    },
    {
     "q": "Name one thing that is better now.",
     "a": [
      "the school is near",
      "the hospital is near",
      "the school and hospital are near"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 100 words about how your life or your town has changed. Compare the past with now, name one thing that has stopped and one habit you have got used to.",
   "sub": "trước đây against bây giờ, ngày càng, không còn … nữa, and an opinion at the end",
   "use": [
    "trước đây",
    "ngày càng",
    "không còn"
   ],
   "model": [
    "Trước đây tôi sống ở một ngôi làng nhỏ. Bây giờ tôi sống ở thành phố, và công việc của tôi ngày càng nhiều. Tôi không còn đi bộ đến văn phòng nữa, tôi đi xe buýt. Xe đến rất sớm, nên tôi phải dậy lúc năm giờ rưỡi. Ban đầu thì rất khó, nhưng bây giờ thì tôi đã quen rồi. Tôi hiếm khi gặp bạn bè cũ, nhưng chúng tôi thường xuyên gọi điện cho nhau. Tôi nghĩ cuộc sống mới của tôi bận hơn nhưng cũng thú vị hơn.",
    "Contrasts past and present, marks what stopped with không còn … nữa and ends with an opinion."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Đáng lẽ ra … mới phải: regrets and missed chances",
  "goal": "Say what should have, could have or would have happened, and express regret.",
  "can": [
   "I can criticise a past choice with đáng lẽ ra … nên … mới phải.",
   "I can say what would or could have happened with lẽ ra … đã (có thể).",
   "I can say something is overdue with lẽ ra giờ này … đã … rồi."
  ],
  "words": [
   [
    "đáng lẽ ra",
    "should have (by rights)",
    "phrase"
   ],
   [
    "lẽ ra",
    "should have, would have",
    "phrase"
   ],
   [
    "mới phải",
    "would have been right (closes a regret)",
    "phrase"
   ],
   [
    "giờ này",
    "by now, at this hour",
    "adv"
   ],
   [
    "hối hận",
    "to regret, to feel remorse",
    "v"
   ],
   [
    "hối tiếc",
    "to regret",
    "v"
   ],
   [
    "đáng tiếc",
    "regrettable, a pity",
    "adj"
   ],
   [
    "bỏ lỡ",
    "to miss (a chance)",
    "v"
   ],
   [
    "thức khuya",
    "to stay up late",
    "v"
   ],
   [
    "chuẩn bị",
    "to prepare",
    "v"
   ],
   [
    "quyết định",
    "to decide; decision",
    "v"
   ],
   [
    "mượn",
    "to borrow",
    "v"
   ],
   [
    "thay vì vậy",
    "instead of that",
    "phrase"
   ],
   [
    "kẹt xe",
    "stuck in traffic",
    "adj"
   ],
   [
    "nửa tiếng",
    "half an hour",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Unfulfilled past: lẽ ra and đáng lẽ ra",
   "summary": "Open with đáng lẽ ra and close with mới phải: Đáng lẽ ra tôi nên đến sớm hơn mới phải. (I should have come earlier.)",
   "body": [
    "**Đáng lẽ ra** or **lẽ ra** tells the listener that things did not go as they should have. With **nên** it is criticism or regret, and **mới phải** can close the sentence: **Đáng lẽ ra bạn nên gọi cho tôi mới phải.** (You should’ve phoned me.)",
    "With **đã** it means “would have”, usually followed by **nhưng** and the real reason: **Lẽ ra tôi đã đi dự tiệc, nhưng tôi bận quá.** (I would have gone to the party, but I was really busy.)",
    "With **đã có thể** it means “could have”: **Lẽ ra tôi đã có thể thức khuya, nhưng tôi quyết định đi ngủ sớm.** (I could have stayed up late, but I decided to go to bed early.)",
    "With **phải** it is a duty that was missed: **Tôi đáng lẽ ra phải gọi anh ấy hôm nay** (I was supposed to phone him today).",
    "**Lẽ ra giờ này … đã … rồi** says something is overdue: **Lẽ ra giờ này anh ấy đã hoàn tất công việc của mình rồi.** (He should have finished his work by now.)"
   ],
   "ex": [
    [
     "Đáng lẽ ra tôi nên đến sớm hơn mới phải.",
     "I should have come earlier."
    ],
    [
     "Lẽ ra tôi đã đi dự tiệc, nhưng tôi bận quá.",
     "I would have gone to the party, but I was really busy."
    ],
    [
     "Lẽ ra tôi đã có thể thức khuya, nhưng tôi quyết định đi ngủ sớm.",
     "I could have stayed up late, but I decided to go to bed early."
    ],
    [
     "Tôi đáng lẽ ra phải gọi anh ấy hôm nay, nhưng tôi đã quên hết thì giờ.",
     "I was supposed to phone him today, but I lost track of time."
    ],
    [
     "Lẽ ra giờ này anh ấy đã hoàn tất công việc của mình rồi.",
     "He should have finished his work by now."
    ],
    [
     "Lẽ ra cô ấy đã mua quyển sách, nhưng thay vì vậy cô ấy đã mượn nó ở thư viện.",
     "She could have bought the book, but she borrowed it from the library instead."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: I should have come earlier. (use đáng lẽ ra … đến … mới phải)",
     [
      "Đáng lẽ ra tôi nên đến sớm hơn mới phải."
     ]
    ],
    [
     "Say in Vietnamese: You should’ve phoned me. (use đáng lẽ ra, bạn, gọi cho and mới phải)",
     [
      "Đáng lẽ ra bạn nên gọi cho tôi mới phải."
     ]
    ],
    [
     "Say in Vietnamese: I should have studied harder. (start with lẽ ra, use nên and chăm chỉ)",
     [
      "Lẽ ra tôi nên học chăm chỉ hơn."
     ]
    ],
    [
     "Say in Vietnamese: He should have finished his work by now. (start with Lẽ ra giờ này, use hoàn tất and của mình)",
     [
      "Lẽ ra giờ này anh ấy đã hoàn tất công việc của mình rồi."
     ]
    ],
    [
     "Say in Vietnamese: You missed your chance. (use bạn đã)",
     [
      "Bạn đã bỏ lỡ cơ hội."
     ]
    ],
    [
     "Say in Vietnamese: I would have gone to the party, but I was too busy. (start with lẽ ra, use đi dự tiệc, end with quá)",
     [
      "Lẽ ra tôi đã đi dự tiệc, nhưng tôi bận quá."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cô ấy chưa đến",
   "lines": [
    [
     "A",
     "Lẽ ra giờ này cô ấy đã đến rồi, nhưng cô ấy chưa đến.",
     "She should have arrived by now, but she hasn't."
    ],
    [
     "B",
     "Có lẽ cô ấy đã bị kẹt xe.",
     "She may have got stuck in traffic."
    ],
    [
     "A",
     "Đáng lẽ ra bạn nên gọi cho cô ấy mới phải.",
     "You should have phoned her."
    ],
    [
     "B",
     "Lẽ ra tôi đã gọi rồi, nhưng tôi không biết số của cô ấy.",
     "I would have called, but I don’t know her number."
    ],
    [
     "A",
     "Bộ phim đã bắt đầu rồi. Thật đáng tiếc!",
     "The film has started. What a pity!"
    ],
    [
     "B",
     "Đáng lẽ ra chúng ta nên tới sớm hơn mới phải.",
     "We should've come earlier."
    ]
   ],
   "qs": [
    {
     "q": "Why might she be late?",
     "a": [
      "traffic",
      "she is stuck in traffic"
     ]
    },
    {
     "q": "Why didn’t B phone her?",
     "a": [
      "no number",
      "B doesn't know her number"
     ]
    },
    {
     "q": "What has already started?",
     "a": [
      "the film",
      "the movie"
     ]
    }
   ]
  },
  "text": {
   "title": "Một buổi tối bị bỏ lỡ",
   "kind": "Story",
   "paras": [
    [
     "Lẽ ra tôi đã đi dự tiệc, nhưng tôi bận quá. Hôm sau tôi có một bài kiểm tra, và tôi chưa chuẩn bị gì cả.",
     "I would have gone to the party, but I was really busy. I had a test the next day, and I hadn’t prepared anything."
    ],
    [
     "Lẽ ra tôi đã có thể thức khuya, nhưng tôi quyết định đi ngủ sớm. Sáng hôm sau, tôi dậy muộn và đến lớp trễ nửa tiếng.",
     "I could have stayed up late, but I decided to go to bed early. The next morning I got up late and reached class half an hour late."
    ],
    [
     "Lẽ ra tôi nên học chăm chỉ hơn. Tôi đã bỏ lỡ cả bữa tiệc và một điểm tốt. Nhưng tôi không muốn cả đời hối tiếc vì chuyện này: lần sau tôi sẽ chuẩn bị sớm hơn.",
     "I should have studied harder. I missed both the party and a good mark. But I don’t want to spend my whole life regretting it: next time I will prepare earlier."
    ]
   ],
   "qs": [
    {
     "q": "Why didn’t the writer go to the party?",
     "a": [
      "too busy",
      "busy",
      "a test the next day"
     ]
    },
    {
     "q": "What did the writer decide that night?",
     "a": [
      "to go to bed early",
      "go to bed early"
     ]
    },
    {
     "q": "What will change next time?",
     "a": [
      "prepare earlier",
      "the writer will prepare earlier"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Cho dù … đi nữa, trừ khi, miễn là: no matter what, unless, as long as",
  "goal": "Hold a position whatever happens, and set the conditions under which you would change it.",
  "can": [
   "I can say “no matter what” with cho dù … cũng and bất kể.",
   "I can set limits with trừ khi and miễn là.",
   "I can describe something that happens every time with hễ … thì … lại."
  ],
  "words": [
   [
    "cho dù",
    "even if, no matter",
    "conj"
   ],
   [
    "đi nữa",
    "however much (closes a concession)",
    "phrase"
   ],
   [
    "đi chăng nữa",
    "even if it were so (closes a concession)",
    "phrase"
   ],
   [
    "bất kể",
    "regardless of",
    "prep"
   ],
   [
    "trừ khi",
    "unless",
    "conj"
   ],
   [
    "miễn là",
    "as long as, provided that",
    "conj"
   ],
   [
    "hễ",
    "whenever, every time",
    "conj"
   ],
   [
    "ngay cả khi",
    "even when, even if",
    "conj"
   ],
   [
    "từ bỏ",
    "to give up, to abandon",
    "v"
   ],
   [
    "tha thứ",
    "to forgive",
    "v"
   ],
   [
    "thành thật",
    "sincere, honest",
    "adj"
   ],
   [
    "suy nghĩ",
    "thought; to think",
    "n"
   ],
   [
    "xảy ra",
    "to happen",
    "v"
   ],
   [
    "sai lầm",
    "mistake",
    "n"
   ],
   [
    "kiếm",
    "to look for, to earn",
    "v"
   ]
  ],
  "grammar": {
   "title": "Absolute concession and limits",
   "summary": "Pair cho dù with cũng: Cho dù bạn nói điều gì, tôi cũng sẽ không từ bỏ. (No matter what you say, I won’t give up.)",
   "body": [
    "**Cho dù** + a question word makes “no matter what”; the main clause often answers with **cũng** or **vẫn**: **Cho dù bạn nói điều gì, tôi cũng sẽ không từ bỏ.** (No matter what you say, I won’t give up.)",
    "**đi nữa** or the stronger **đi chăng nữa** closes the first clause: **Cho dù chuyện gì có xảy ra đi chăng nữa thì tôi cũng sẽ không thay đổi suy nghĩ của mình.** (Come what may, I shall never change my mind.)",
    "**bất kể** means “regardless of” and can follow the main clause: **Tôi sẽ giúp anh ta bất kể bạn nói gì.** (I will help him no matter what you say.)",
    "**trừ khi** names the only exception: **Tôi sẽ không tha thứ cho bạn trừ khi bạn thành thật xin lỗi.** (I won’t forgive you unless you apologise sincerely.) **miễn là** names the condition: **Bạn có thể mang cuốn sách về nhà miễn là bạn đừng làm dơ nó.** (You may take the book home so long as you don’t get it dirty.)",
    "**Hễ … thì … lại** reports what happens every single time: **Hễ tôi kiếm được cái gì tôi thích thì nó lại đắt quá.** (Whenever I find something I like, it’s too expensive.)"
   ],
   "ex": [
    [
     "Cho dù bạn nói điều gì, tôi cũng sẽ không từ bỏ.",
     "No matter what you say, I won't give up."
    ],
    [
     "Cho dù chuyện gì có xảy ra đi chăng nữa thì tôi cũng sẽ không thay đổi suy nghĩ của mình.",
     "Come what may, I shall never change my mind."
    ],
    [
     "Tôi sẽ giúp anh ta bất kể bạn nói gì.",
     "I will help him no matter what you say."
    ],
    [
     "Tôi sẽ không tha thứ cho bạn trừ khi bạn thành thật xin lỗi.",
     "I won’t forgive you unless you apologise sincerely."
    ],
    [
     "Bạn có thể mang cuốn sách về nhà miễn là bạn đừng làm dơ nó.",
     "You may take the book home so long as you don't get it dirty."
    ],
    [
     "Hễ tôi kiếm được cái gì tôi thích thì nó lại đắt quá.",
     "Whenever I find something I like, it's too expensive."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: No matter what you say, I won’t give up. (use cho dù, điều gì, cũng and từ bỏ)",
     [
      "Cho dù bạn nói điều gì, tôi cũng sẽ không từ bỏ."
     ]
    ],
    [
     "Say in Vietnamese: I will help him no matter what you say. (use anh ta and bất kể)",
     [
      "Tôi sẽ giúp anh ta bất kể bạn nói gì."
     ]
    ],
    [
     "Say in Vietnamese: I won’t forgive you unless you apologise sincerely. (use trừ khi)",
     [
      "Tôi sẽ không tha thứ cho bạn trừ khi bạn thành thật xin lỗi."
     ]
    ],
    [
     "Say in Vietnamese: You may take the book home as long as you don’t get it dirty. (use mang cuốn sách and miễn là bạn đừng làm dơ)",
     [
      "Bạn có thể mang cuốn sách về nhà miễn là bạn đừng làm dơ nó."
     ]
    ],
    [
     "Say in Vietnamese: We still go to school even if it rains. (use chúng tôi vẫn đến and ngay cả khi)",
     [
      "Chúng tôi vẫn đến trường ngay cả khi trời mưa."
     ]
    ],
    [
     "Complete with one word meaning “whenever”: … tôi kiếm được cái gì tôi thích thì nó lại đắt quá.",
     [
      "Hễ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tha thứ hay không?",
   "lines": [
    [
     "A",
     "Cho dù Tom nói gì đi nữa, tôi cũng sẽ không tha thứ cho anh ấy.",
     "No matter what Tom says, I won’t forgive him."
    ],
    [
     "B",
     "Chuyện gì đã xảy ra vậy?",
     "What happened?"
    ],
    [
     "A",
     "Hễ tôi cần giúp đỡ thì anh ấy lại bận.",
     "Whenever I need help, he is busy."
    ],
    [
     "B",
     "Ai cũng có sai lầm. Nếu anh ấy xin lỗi thì sao?",
     "Everyone makes mistakes. What if he apologises?"
    ],
    [
     "A",
     "Tôi sẽ không thay đổi suy nghĩ, trừ khi anh ấy thành thật xin lỗi.",
     "I won’t change my mind unless he apologises sincerely."
    ],
    [
     "B",
     "Anh ấy sẽ làm vậy, miễn là bạn cho anh ấy một cơ hội.",
     "He will, as long as you give him a chance."
    ]
   ],
   "qs": [
    {
     "q": "What is A’s complaint about Tom?",
     "a": [
      "he is always busy when A needs help",
      "he is busy whenever A needs help",
      "he never helps"
     ]
    },
    {
     "q": "What would change A’s mind?",
     "a": [
      "a sincere apology",
      "if Tom apologises sincerely",
      "an apology"
     ]
    },
    {
     "q": "What does B say Tom needs?",
     "a": [
      "a chance"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "In 100 to 130 words, defend a decision that other people doubt (a job, a course of study, a move). Say what will not change your mind, and name the one condition under which you would think again.",
   "sub": "cho dù … cũng, a reason, trừ khi or miễn là, and a closing sentence",
   "use": [
    "cho dù",
    "từ bỏ",
    "trừ khi"
   ],
   "model": [
    "Tôi đã quyết định học tiếng Việt. Nhiều người nói rằng nó quá khó, nhưng cho dù họ nói gì đi nữa, tôi cũng sẽ không từ bỏ. Lý do rất đơn giản: tôi muốn nói chuyện với ông bà của vợ tôi bằng tiếng mẹ đẻ của họ. Tôi học mỗi ngày, ngay cả khi tôi rất mệt. Hễ gặp một từ mới thì tôi lại viết nó ra. Tôi sẽ không thay đổi suy nghĩ của mình, trừ khi tôi không còn thời gian để học nữa. Miễn là tôi tiếp tục cố gắng, tôi tin rằng một ngày nào đó tôi sẽ nói tiếng Việt thật tốt.",
    "States the decision and the reason for it, concedes the doubts with cho dù … cũng and limits the promise with trừ khi."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal register: switching within one task",
  "goal": "Say the same thing to a friend, a stranger and an elder, and move between them without slipping.",
  "can": [
   "I can recast one sentence from tớ to cháu or from mày and tao to bạn and tôi.",
   "I can address an older stranger with ông … thưa ông and close politely with ạ.",
   "I can recognise the informal, neutral and formal register of requests, warnings and notices."
  ],
  "words": [
   [
    "thưa",
    "respectful word before an address (thưa ông: sir)",
    "particle"
   ],
   [
    "cháu",
    "I, you (between a younger person and someone of a grandparent’s or uncle’s age); grandchild",
    "n"
   ],
   [
    "danh thiếp",
    "business card",
    "n"
   ],
   [
    "liên lạc",
    "to contact, to get in touch",
    "v"
   ],
   [
    "liên hệ",
    "to contact, to get in touch (common in notices)",
    "v"
   ],
   [
    "thông báo",
    "notice; to announce",
    "n"
   ],
   [
    "hội nghị",
    "conference",
    "n"
   ],
   [
    "tình huống",
    "situation, circumstance",
    "n"
   ],
   [
    "đột ngột",
    "sudden, abrupt",
    "adj"
   ],
   [
    "hủy bỏ",
    "to cancel",
    "v"
   ],
   [
    "thử thách",
    "to test; challenge",
    "v"
   ],
   [
    "lòng kiên nhẫn",
    "patience",
    "n"
   ],
   [
    "cư xử",
    "to behave",
    "v"
   ],
   [
    "thô lỗ",
    "rude",
    "adj"
   ],
   [
    "lịch sự",
    "polite",
    "adj"
   ]
  ],
  "grammar": {
   "title": "One message, several registers",
   "summary": "The pronoun carries the register: Răng tớ yếu to a friend, Răng cháu yếu to an elder (my teeth are weak).",
   "body": [
    "Two attested versions of one sentence differ in a single word. A boy says **Răng tớ yếu** to another child, but **Răng cháu yếu** to someone much older. **tớ** claims equality; **cháu** places the speaker a generation or more below.",
    "The same happens on the rough side. **Bạn đang thực sự thử thách lòng kiên nhẫn của tôi đấy.** is an irritated but neutral warning; **Mày đang thực sự thử thách lòng kiên nhẫn của tao đấy.** is blunt and confrontational. Change both pronouns together.",
    "Politeness also sits at the edges of the sentence. **Ai xây cái kia vậy?** is casual; **Ai là người đã xây cái kia vậy ạ?** asks the same thing politely. To an older man, repeat the title: **Ông có thể vui lòng nhanh lên được không, thưa ông?** (Could you please hurry up, sir?)",
    "With a stranger you need something from, use **xin hãy** and neutral verbs: **Đây là danh thiếp của tôi. Bất cứ khi nào bạn có thông tin gì mới, xin hãy liên lạc với tôi** (Here is my business card. Please contact me whenever you have new information).",
    "A public notice can avoid pronouns altogether and use the passive: **buổi hội nghị tối nay sẽ bị hủy bỏ cho đến khi có thông báo tiếp theo** (tonight’s meeting has been cancelled until further notice)."
   ],
   "ex": [
    [
     "Cậu bé nói: \"Răng tớ yếu đến mức còn không thể cắn nổi một quả táo.\"",
     "The boy said: “My teeth are so weak I can’t even bite an apple.” (to a friend)"
    ],
    [
     "Cậu bé nói: \"Răng cháu yếu đến mức còn không thể cắn nổi một quả táo.\"",
     "The boy said: “My teeth are so weak I can’t even bite an apple.” (to an elder)"
    ],
    [
     "Bạn đang thực sự thử thách lòng kiên nhẫn của tôi đấy.",
     "You’re really testing my patience. (neutral)"
    ],
    [
     "Mày đang thực sự thử thách lòng kiên nhẫn của tao đấy.",
     "You’re really testing my patience. (rough)"
    ],
    [
     "Ông có thể vui lòng nhanh lên được không, thưa ông?",
     "Could you please hurry up, sir?"
    ],
    [
     "Vì những tình huống đột ngột, buổi hội nghị tối nay sẽ bị hủy bỏ cho đến khi có thông báo tiếp theo.",
     "Due to unforeseen circumstances, tonight's meeting has been cancelled until further notice."
    ]
   ],
   "drills": [
    [
     "Recast with bạn and tôi: Mày đang thực sự thử thách lòng kiên nhẫn của tao đấy.",
     [
      "Bạn đang thực sự thử thách lòng kiên nhẫn của tôi đấy."
     ]
    ],
    [
     "Recast with mày and tao: Cho dù bạn nói điều gì, tôi cũng sẽ không từ bỏ.",
     [
      "Cho dù mày nói điều gì, tao cũng sẽ không từ bỏ."
     ]
    ],
    [
     "Make this polite with Ai là người đã … ạ: Ai xây cái kia vậy?",
     [
      "Ai là người đã xây cái kia vậy ạ?"
     ]
    ],
    [
     "Ask an older man politely to hurry up. (Ông có thể vui lòng …, thưa ông?)",
     [
      "Ông có thể vui lòng nhanh lên được không, thưa ông?"
     ]
    ],
    [
     "You are the younger person. Say politely: I only have one question. (use em … thôi ạ)",
     [
      "Em chỉ có một câu hỏi thôi ạ."
     ]
    ],
    [
     "Recast for speaking to an elderly person: Răng tớ yếu.",
     [
      "Răng cháu yếu.",
      "Răng cháu yếu ạ."
     ]
    ]
   ],
   "mistake": [
    "Mày đang thực sự thử thách lòng kiên nhẫn của tôi đấy.",
    "Mày đang thực sự thử thách lòng kiên nhẫn của tao đấy.",
    "Keep the pair together: mày goes with tao, bạn with tôi."
   ]
  },
  "dialogue": {
   "title": "Ở văn phòng",
   "lines": [
    [
     "A",
     "Thưa ông, ông cần gì ạ?",
     "Good day, sir, what can I do for you?"
    ],
    [
     "B",
     "Tôi muốn gặp giám đốc.",
     "I would like to see the director."
    ],
    [
     "A",
     "Xin ông vui lòng đợi ở đây một chút ạ.",
     "Please wait here for a moment, sir."
    ],
    [
     "A",
     "Tom này, cậu có biết giám đốc đang ở đâu không?",
     "Hey Tom, do you know where the director is?"
    ],
    [
     "C",
     "Tớ không biết. Cậu gọi điện đi.",
     "No idea. Give him a call."
    ],
    [
     "A",
     "Thưa ông, hôm nay giám đốc không có ở đây ạ.",
     "Sir, the director is not here today."
    ],
    [
     "B",
     "Vậy thì đây là danh thiếp của tôi. Xin hãy liên lạc với tôi.",
     "Then here is my business card. Please get in touch with me."
    ]
   ],
   "qs": [
    {
     "q": "Which words does A use for “you” to the visitor and to Tom?",
     "a": [
      "ông and cậu",
      "ông to the visitor, cậu to Tom"
     ]
    },
    {
     "q": "What does the visitor leave?",
     "a": [
      "a business card",
      "his business card"
     ]
    },
    {
     "q": "Is the director there?",
     "a": [
      "no",
      "not today"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a new junior employee. You meet a senior secretary you do not know in the corridor and need to find the director. Ask where the director is.",
    "criteria": [
     "Ends the question with ạ",
     "Refers to the director by title, not by a pronoun",
     "Uses no cậu, mày or tao"
    ],
    "model": [
     "Giám đốc đang ở đâu thế ạ?",
     "Where is the director, please?"
    ],
    "evidence": [
     "Ai là người đã xây cái kia vậy ạ?",
     "Who built that, please?"
    ]
   },
   {
    "prompt": "You are showing two people around. Your close friend, who is your age, and an elderly man you have just met both have to wait here. Tell your friend first, then ask the man, in one turn.",
    "criteria": [
     "Uses cậu and nhé to the friend",
     "Switches to ông with vui lòng for the elderly man",
     "Closes the second request with thưa ông or ạ"
    ],
    "model": [
     "Cậu chờ ở đây nhé. Ông có thể vui lòng chờ ở đây một chút được không, thưa ông?",
     "Wait here, OK? Could you please wait here for a moment, sir?"
    ],
    "evidence": [
     "Ông có thể vui lòng nhanh lên được không, thưa ông?",
     "Could you please hurry up, sir?"
    ]
   },
   {
    "prompt": "You are a reporter. An elderly man you have never met saw an accident. Give him your card and ask him to contact you whenever he has new information.",
    "criteria": [
     "Addresses him as ông, not bạn or anh",
     "Makes the request with xin hãy",
     "Uses the neutral verb liên lạc"
    ],
    "model": [
     "Đây là danh thiếp của tôi. Bất cứ khi nào ông có thông tin gì mới, xin hãy liên lạc với tôi.",
     "Here is my business card. Please contact me whenever you have any new information, sir."
    ],
    "evidence": [
     "Người phóng viên nói: \"Đây là danh thiếp của tôi. Bất cứ khi nào bạn có thông tin gì mới, xin hãy liên lạc với tôi\".",
     "\"Here is my business card. Please call me anytime with more information,\" said the reporter."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Không chỉ … mà còn, thậm chí, nói gì đến: arguing by degrees",
  "goal": "Build a persuasive case step by step, from the ordinary to the extreme.",
  "can": [
   "I can add a stronger point with không chỉ … mà còn and không những … mà còn.",
   "I can push a claim to its limit with thậm chí, ngay cả and kể cả.",
   "I can dismiss a bigger claim with còn chẳng …, nói gì đến."
  ],
  "words": [
   [
    "không chỉ",
    "not only",
    "conj"
   ],
   [
    "không những",
    "not only (often in complaints)",
    "conj"
   ],
   [
    "mà còn",
    "but also",
    "conj"
   ],
   [
    "thậm chí",
    "even",
    "adv"
   ],
   [
    "ngay cả",
    "even (a person or thing)",
    "adv"
   ],
   [
    "kể cả",
    "even, including",
    "prep"
   ],
   [
    "nói gì đến",
    "let alone",
    "phrase"
   ],
   [
    "còn hơn",
    "rather than, better than",
    "phrase"
   ],
   [
    "bỏ cuộc",
    "to give up, to quit",
    "v"
   ],
   [
    "đến mức",
    "to the point that",
    "conj"
   ],
   [
    "nhỏ nhặt",
    "small, trivial",
    "adj"
   ],
   [
    "xuất sắc",
    "excellent, outstanding",
    "adj"
   ],
   [
    "kĩ năng",
    "skill",
    "n"
   ],
   [
    "lãnh đạo",
    "to lead; leadership",
    "v"
   ],
   [
    "sự khác biệt",
    "difference",
    "n"
   ]
  ],
  "grammar": {
   "title": "Scales: from “not only” to “let alone”",
   "summary": "Put the weaker point first: Cô ấy không chỉ chơi piano mà còn hát nữa. (She not only plays the piano but also sings.)",
   "body": [
    "**không chỉ … mà còn …** places the stronger or newer point second: **Cô ấy không chỉ chơi piano mà còn hát nữa.** **không những** works the same way: **Anh ấy không những không gọi mà còn đến trễ nửa tiếng.** (Not only did he not call, he also came half an hour late.)",
    "When the **không chỉ** part comes first without its own subject, the main clause needs only **còn**: **Không chỉ xuất sắc trong học tập, cô ấy còn cho thấy kĩ năng lãnh đạo hiếm thấy** (Not only did she excel academically, she also showed exceptional leadership skills).",
    "**ngay cả** and **kể cả** stand before the extreme case, with **cũng** before the verb: **Kể cả những thứ nhỏ nhặt cũng có thể tạo ra sự khác biệt.** (Even the little things can make a difference.) **thậm chí** colours the whole clause, often with **còn**: **Tom thậm chí còn không biết mình đang ở đâu.** (Tom didn’t even know where he was.)",
    "To go down the scale, deny the small thing with **còn chẳng** and drop the big one after **nói gì đến**: **Anh ấy còn chẳng uống bia, nói gì đến whiskey.** (He doesn’t even drink beer, let alone whiskey.)",
    "**thà … còn hơn là …** chooses the lesser evil: **Tôi thà chết còn hơn là bỏ cuộc.** (I’d rather die than give up.)"
   ],
   "ex": [
    [
     "Cô ấy không chỉ chơi piano mà còn hát nữa.",
     "She not only plays the piano but also sings."
    ],
    [
     "Anh ấy không những không gọi mà còn đến trễ nửa tiếng.",
     "Not only did he not call, he also came half an hour late."
    ],
    [
     "Không chỉ xuất sắc trong học tập, cô ấy còn cho thấy kĩ năng lãnh đạo hiếm thấy trong suốt năm học.",
     "Not only did she excel academically, but she also demonstrated exceptional leadership skills throughout her school years."
    ],
    [
     "Kể cả những thứ nhỏ nhặt cũng có thể tạo ra sự khác biệt.",
     "Even the little things can make a difference."
    ],
    [
     "Anh ấy còn chẳng uống bia, nói gì đến whiskey.",
     "He doesn't even drink beer, let alone whiskey."
    ],
    [
     "Tôi thà chết còn hơn là bỏ cuộc.",
     "I'd rather die than give up."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: She not only plays the piano but also sings. (use không chỉ, end with nữa)",
     [
      "Cô ấy không chỉ chơi piano mà còn hát nữa."
     ]
    ],
    [
     "Say in Vietnamese: Not only did he not call, he also came half an hour late. (use không những and đến trễ nửa tiếng)",
     [
      "Anh ấy không những không gọi mà còn đến trễ nửa tiếng."
     ]
    ],
    [
     "Say in Vietnamese: Even Tom didn’t know what to do. (start with ngay cả, use là nên làm gì)",
     [
      "Ngay cả Tom cũng không biết là nên làm gì.",
      "Ngay cả Tom cũng không biết nên làm gì."
     ]
    ],
    [
     "Say in Vietnamese: He doesn’t even drink beer, let alone whiskey. (use còn chẳng)",
     [
      "Anh ấy còn chẳng uống bia, nói gì đến whiskey."
     ]
    ],
    [
     "Say in Vietnamese: I’d rather die than give up. (use thà and bỏ cuộc)",
     [
      "Tôi thà chết còn hơn là bỏ cuộc."
     ]
    ],
    [
     "Say in Vietnamese: Even the little things can make a difference. (start with kể cả những thứ)",
     [
      "Kể cả những thứ nhỏ nhặt cũng có thể tạo ra sự khác biệt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Chọn ai?",
   "lines": [
    [
     "A",
     "Tại sao chúng ta nên chọn Mary?",
     "Why should we choose Mary?"
    ],
    [
     "B",
     "Cô ấy không chỉ xuất sắc trong công việc mà còn có kĩ năng lãnh đạo.",
     "She is not only excellent at her job but also has leadership skills."
    ],
    [
     "A",
     "Cô ấy còn chưa từng làm việc ở nước ngoài, nói gì đến lãnh đạo một công ty lớn.",
     "She has never even worked abroad, let alone led a big company."
    ],
    [
     "B",
     "Ngay cả những người giỏi nhất cũng phải bắt đầu từ đâu đó.",
     "Even the best people have to start somewhere."
    ],
    [
     "A",
     "Công việc này khó đến mức ba người đã bỏ cuộc.",
     "This job is so hard that three people have given up."
    ],
    [
     "B",
     "Mary thà làm việc cả đêm còn hơn là bỏ cuộc.",
     "Mary would rather work all night than give up."
    ]
   ],
   "qs": [
    {
     "q": "What two strengths does B name?",
     "a": [
      "excellent at her job and leadership skills",
      "her work and her leadership"
     ]
    },
    {
     "q": "What has Mary never done?",
     "a": [
      "worked abroad",
      "led a big company"
     ]
    },
    {
     "q": "How many people have given up?",
     "a": [
      "three",
      "3"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Tăng, giảm, chiếm: describing data and trends",
  "goal": "Report figures, proportions and trends precisely.",
  "can": [
   "I can give the size of a change with tăng and giảm and no preposition.",
   "I can compare with so với and gấp đôi.",
   "I can express shares with chiếm, phần trăm and một phần ba."
  ],
  "words": [
   [
    "tỷ lệ",
    "rate, proportion",
    "n"
   ],
   [
    "phần trăm",
    "per cent",
    "n"
   ],
   [
    "tăng",
    "to increase",
    "v"
   ],
   [
    "giảm",
    "to decrease",
    "v"
   ],
   [
    "gấp đôi",
    "double, twice as much",
    "adj"
   ],
   [
    "so với",
    "compared with",
    "prep"
   ],
   [
    "chiếm",
    "to account for; to occupy",
    "v"
   ],
   [
    "một phần ba",
    "one third",
    "phrase"
   ],
   [
    "đáng kể",
    "considerable, considerably",
    "adj"
   ],
   [
    "liên tục",
    "continuously",
    "adv"
   ],
   [
    "số lượng",
    "number, quantity",
    "n"
   ],
   [
    "thu nhập",
    "income",
    "n"
   ],
   [
    "thất nghiệp",
    "unemployed; unemployment",
    "adj"
   ],
   [
    "doanh số",
    "sales figures",
    "n"
   ],
   [
    "chi phí",
    "cost, expense",
    "n"
   ],
   [
    "kinh phí",
    "budget, funding",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures, shares and trends",
   "summary": "The amount follows the verb directly: Cổ phần Volkswagen giảm hơn 20%. (Volkswagen shares fell by more than 20%.)",
   "body": [
    "The amount of change follows **tăng** or **giảm** with no word for “by”: **Cổ phần Volkswagen giảm hơn 20%.** (Volkswagen shares fell by more than 20%.)",
    "Multiples use **gấp**, and the point of comparison follows **so với**: **Thu nhập của anh ấy đã tăng gấp đôi so với 10 năm trước.** (His income is now double what it was ten years ago.)",
    "**chiếm** gives a share of a whole: **Tôi ước tính chi phí sản xuất sẽ chiếm 36 phần trăm kinh phí.** (I estimate the production costs to be 36 percent of the budget.) A rate is simply stated with **là**: **Tỷ lệ thất nghiệp ở Canada là 7 phần trăm vào tháng 10 năm 2015.** (The Canadian unemployment rate was 7 percent in October of 2015.)",
    "Fractions read top, **phần**, bottom: **một phần ba** (one third), **hai phần ba** (two thirds), **một phần tư** (a quarter). Example: **Một phần ba rừng mưa trên thế giới nằm ở Brazil.** (A third of the world’s rainforests are found in Brazil.)",
    "Show the course of a trend with **liên tục**: **Số lượng câu trong cơ sở dữ liệu này đang liên tục tăng.** (The number of sentences in this database is constantly increasing.)"
   ],
   "ex": [
    [
     "Cổ phần Volkswagen giảm hơn 20%.",
     "Volkswagen shares fell by more than 20%."
    ],
    [
     "Thu nhập của anh ấy đã tăng gấp đôi so với 10 năm trước.",
     "His income is now double what it was ten years ago."
    ],
    [
     "Tỷ lệ thất nghiệp ở Canada là 7 phần trăm vào tháng 10 năm 2015.",
     "The Canadian unemployment rate was 7 percent in October of 2015."
    ],
    [
     "Tôi ước tính chi phí sản xuất sẽ chiếm 36 phần trăm kinh phí.",
     "I estimate the production costs to be 36 percent of the budget."
    ],
    [
     "Một phần ba rừng mưa trên thế giới nằm ở Brazil.",
     "A third of the world's rainforests are found in Brazil."
    ],
    [
     "Số lượng câu trong cơ sở dữ liệu này đang liên tục tăng.",
     "The number of sentences in this database is constantly increasing."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Volkswagen shares fell by more than 20%. (use cổ phần)",
     [
      "Cổ phần Volkswagen giảm hơn 20%."
     ]
    ],
    [
     "Say in Vietnamese: His income has doubled compared with 10 years ago. (use thu nhập của anh ấy đã tăng)",
     [
      "Thu nhập của anh ấy đã tăng gấp đôi so với 10 năm trước."
     ]
    ],
    [
     "Say in Vietnamese: A third of the world’s rainforests are in Brazil. (use rừng mưa trên thế giới and nằm ở)",
     [
      "Một phần ba rừng mưa trên thế giới nằm ở Brazil."
     ]
    ],
    [
     "Say in Vietnamese: Prices will continue to rise. (use giá cả)",
     [
      "Giá cả sẽ tiếp tục tăng."
     ]
    ],
    [
     "Say in Vietnamese: The temperature has suddenly dropped. (use nhiệt độ and đột nhiên)",
     [
      "Nhiệt độ đột nhiên giảm.",
      "Nhiệt độ đã đột nhiên giảm."
     ]
    ],
    [
     "Say in Vietnamese: More than 40 percent of the students go on to university. (use phần trăm and học sinh học lên)",
     [
      "Hơn 40 phần trăm học sinh học lên đại học."
     ]
    ]
   ],
   "mistake": [
    "Cổ phần Volkswagen giảm bởi hơn 20%.",
    "Cổ phần Volkswagen giảm hơn 20%.",
    "No preposition stands between giảm or tăng and the amount."
   ]
  },
  "dialogue": {
   "title": "Báo cáo doanh số",
   "lines": [
    [
     "A",
     "Doanh số năm nay thế nào?",
     "How are this year’s sales?"
    ],
    [
     "B",
     "Doanh số đã tăng 10% so với năm ngoái.",
     "Sales have risen 10% compared with last year."
    ],
    [
     "A",
     "Còn chi phí sản xuất thì sao?",
     "And what about production costs?"
    ],
    [
     "B",
     "Chi phí sản xuất chiếm một phần ba kinh phí.",
     "Production costs account for a third of the budget."
    ],
    [
     "A",
     "Chúng ta có thể giảm các chi phí đó không?",
     "Can we reduce those costs?"
    ],
    [
     "B",
     "Rất khó. Số lượng khách hàng đang liên tục tăng.",
     "It’s very hard. The number of customers is constantly increasing."
    ]
   ],
   "qs": [
    {
     "q": "How much have sales grown?",
     "a": [
      "10%",
      "ten per cent",
      "10 percent"
     ]
    },
    {
     "q": "What share of the budget goes on production?",
     "a": [
      "a third",
      "one third"
     ]
    },
    {
     "q": "Why is cutting costs hard?",
     "a": [
      "the number of customers keeps increasing",
      "more and more customers"
     ]
    }
   ]
  },
  "text": {
   "title": "Người Venezuela làm nghề gì? (older figures)",
   "kind": "Article",
   "paras": [
    [
     "Mười tám phần trăm người dân Venezuela hiện bị thất nghiệp, và hầu hết những người còn đi làm đều làm việc trong nền kinh tế không chính thức.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "Hai phần ba số người Venezuela đi làm làm việc trong ngành dịch vụ, gần một phần tư làm việc trong ngành công nghiệp và một phần năm trong ngành nông nghiệp.",
     "Two thirds of Venezuelans who work do so in the service sector, nearly a quarter work in industry and a fifth work in agriculture."
    ],
    [
     "Dầu mỏ là một ngành công nghiệp quan trọng của Venezuela. Đây là đất nước xuất khẩu ròng dầu mỏ dù chỉ có 1% người dân làm việc trong ngành này.",
     "An important industry for Venezuelans is oil, where the country is a net exporter, even though only one percent work in the oil industry."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, what percentage of Venezuelans are unemployed?",
     "a": [
      "18",
      "eighteen percent",
      "18%"
     ]
    },
    {
     "q": "Which sector employs two thirds of workers?",
     "a": [
      "services",
      "the service sector",
      "service"
     ]
    },
    {
     "q": "What percentage work in the oil industry?",
     "a": [
      "one percent",
      "1%"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "In 120 to 150 words, report the development of something you can measure (sales, population, prices, your own study hours). Give two changes, one share of a whole and one comparison, then interpret them.",
   "sub": "tăng or giảm with an exact amount, so với, chiếm with a fraction or percentage, one sentence of interpretation; invented figures must be called an example",
   "use": [
    "so với",
    "chiếm",
    "liên tục"
   ],
   "model": [
    "Đây là một ví dụ về doanh số của một công ty nhỏ; các con số không có thật. Trong ba năm qua, doanh số đã liên tục tăng. Năm nay, doanh số tăng 10% so với năm ngoái, còn số lượng khách hàng đã tăng gấp đôi. Điều đó có nghĩa là mỗi khách hàng mua ít hơn trước. Tuy nhiên, chi phí cũng tăng đáng kể, nhất là chi phí quảng cáo, hiện chiếm một phần ba tổng chi phí. Do đó, lợi nhuận của công ty chỉ tăng 2%, thấp hơn nhiều so với doanh số. Theo tôi, quảng cáo đã giúp công ty tìm được khách hàng mới, nhưng chưa làm cho họ mua nhiều hơn. Nếu công ty không giảm chi phí, tình hình sẽ trở nên khó khăn hơn.",
    "The figures are invented for the exercise and the text says so; it states each change with an exact amount, gives one share with chiếm and ends with an interpretation."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Sự, nỗi, niềm, việc: turning actions and feelings into nouns",
  "goal": "Write in an abstract, academic style by making nouns out of verbs, adjectives and whole clauses.",
  "can": [
   "I can form nouns with sự, such as sự lựa chọn.",
   "I can choose nỗi for painful feelings and niềm for happy ones.",
   "I can make a whole clause the subject with việc."
  ],
  "words": [
   [
    "sự lựa chọn",
    "choice, option",
    "n"
   ],
   [
    "sự giúp đỡ",
    "help, assistance",
    "n"
   ],
   [
    "sự tôn trọng",
    "respect",
    "n"
   ],
   [
    "sự tức giận",
    "anger",
    "n"
   ],
   [
    "sự kiên nhẫn",
    "patience",
    "n"
   ],
   [
    "nỗi sợ",
    "fear",
    "n"
   ],
   [
    "niềm vui",
    "joy",
    "n"
   ],
   [
    "niềm tin",
    "belief, trust",
    "n"
   ],
   [
    "việc",
    "work, matter; the act of (makes a clause a noun)",
    "n"
   ],
   [
    "cuộc trò chuyện",
    "conversation",
    "n"
   ],
   [
    "tranh chấp",
    "dispute",
    "n"
   ],
   [
    "giải quyết",
    "to resolve, to solve",
    "v"
   ],
   [
    "bất khả thi",
    "impossible, unfeasible",
    "adj"
   ],
   [
    "trôi chảy",
    "fluent, fluently",
    "adj"
   ],
   [
    "đầu tư",
    "to invest; investment",
    "v"
   ],
   [
    "lợi nhuận",
    "profit",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisers: sự, nỗi, niềm, việc, cuộc",
   "summary": "việc turns a whole clause into a subject: Việc nói tiếng Anh trôi chảy rất khó. (Speaking English fluently is very difficult.)",
   "body": [
    "**sự** goes before a verb or adjective and makes an abstract noun: **lựa chọn** (to choose) gives **sự lựa chọn** (choice), **tức giận** (angry) gives **sự tức giận** (anger). Example: **Sự tức giận của cô ấy hoàn toàn có lý.** (Her anger is completely justified.)",
    "Feelings take their own words: in these sentences **nỗi** introduces painful ones and **niềm** positive ones. Compare **nỗi sợ** and **nỗi buồn** with **niềm vui** and **niềm tin**. One sentence shows all three nominalisers: **Nỗi sợ là sự thiếu đi niềm tin.** (Fear is the absence of trust.)",
    "**việc** + a verb phrase makes the whole action the subject: **Việc giải quyết tranh chấp đó là bất khả thi.** (It is impossible to resolve the conflict.) The clause may have its own subject: **Việc mẹ họ ra đi đã khiến cho họ vô cùng đau buồn.** (The loss of their mother grieved them very much.)",
    "**cuộc** names events in which people take part, such as **cuộc trò chuyện** (conversation) and **cuộc họp** (meeting). Example: **Tom đã lắng nghe cuộc trò chuyện của John và Mary.** (Tom listened to John and Mary’s conversation.)"
   ],
   "ex": [
    [
     "Sự tức giận của cô ấy hoàn toàn có lý.",
     "Her anger is completely justified."
    ],
    [
     "Nỗi sợ là sự thiếu đi niềm tin.",
     "Fear is the absence of trust."
    ],
    [
     "Âm nhạc này mang đến cho tôi niềm vui thuần tuý.",
     "This music brings me pure joy."
    ],
    [
     "Việc giải quyết tranh chấp đó là bất khả thi.",
     "It is impossible to resolve the conflict."
    ],
    [
     "Việc mẹ họ ra đi đã khiến cho họ vô cùng đau buồn.",
     "The loss of their mother grieved them very much."
    ],
    [
     "Việc đầu tư chứng khoán không phải lúc nào cũng đem lại lợi nhuận.",
     "Stock investments do not always yield profit."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Speaking English fluently is very difficult. (start with việc)",
     [
      "Việc nói tiếng Anh trôi chảy rất khó."
     ]
    ],
    [
     "Say in Vietnamese: Her anger is completely justified. (use cô ấy and hoàn toàn có lý)",
     [
      "Sự tức giận của cô ấy hoàn toàn có lý."
     ]
    ],
    [
     "Say in Vietnamese: I want your respect. (use bạn)",
     [
      "Tôi muốn sự tôn trọng của bạn."
     ]
    ],
    [
     "Say in Vietnamese: We only have two choices. (use chúng ta chỉ có)",
     [
      "Chúng ta chỉ có hai sự lựa chọn."
     ]
    ],
    [
     "Say in Vietnamese: She conquered her fear of flying. (use cô ấy đã chế ngự được)",
     [
      "Cô ấy đã chế ngự được nỗi sợ bay."
     ]
    ],
    [
     "Say in Vietnamese: It is impossible to resolve that dispute. (start with việc giải quyết, use là)",
     [
      "Việc giải quyết tranh chấp đó là bất khả thi."
     ]
    ]
   ],
   "mistake": [
    "Âm nhạc mang đến cho tôi nỗi vui.",
    "Âm nhạc mang đến cho tôi niềm vui.",
    "Joy takes niềm; nỗi introduces painful feelings such as nỗi sợ and nỗi buồn."
   ]
  },
  "dialogue": {
   "title": "Học một ngôn ngữ mới",
   "lines": [
    [
     "A",
     "Việc học tiếng Việt có khó không?",
     "Is learning Vietnamese difficult?"
    ],
    [
     "B",
     "Việc nói trôi chảy rất khó, nhưng nó mang đến cho tôi nhiều niềm vui.",
     "Speaking fluently is very hard, but it brings me a lot of joy."
    ],
    [
     "A",
     "Nỗi sợ lớn nhất của bạn là gì?",
     "What is your biggest fear?"
    ],
    [
     "B",
     "Là nói sai trước nhiều người.",
     "Making mistakes in front of many people."
    ],
    [
     "A",
     "Bạn đã chế ngự được nỗi sợ đó chưa?",
     "Have you conquered that fear yet?"
    ],
    [
     "B",
     "Rồi, nhờ sự giúp đỡ và sự kiên nhẫn của bạn bè tôi.",
     "Yes, thanks to the help and patience of my friends."
    ]
   ],
   "qs": [
    {
     "q": "What does B find very hard?",
     "a": [
      "speaking fluently",
      "to speak fluently"
     ]
    },
    {
     "q": "What was B’s biggest fear?",
     "a": [
      "making mistakes in front of people",
      "speaking wrongly in front of many people"
     ]
    },
    {
     "q": "What helped B?",
     "a": [
      "help and patience of friends",
      "friends",
      "the friends' help and patience"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Điều này, ngược lại, cái trước: cohesion across sentences",
  "goal": "Link sentences and paragraphs so that a reader always knows what each one refers to.",
  "can": [
   "I can sum up a whole sentence with điều này and như vậy.",
   "I can refer back to two things with cái trước, cái sau and cả hai.",
   "I can signal result, addition and contrast with vì thế, ngoài ra and ngược lại."
  ],
  "words": [
   [
    "điều này",
    "this (a whole fact or idea)",
    "phrase"
   ],
   [
    "như vậy",
    "so, like that, such",
    "phrase"
   ],
   [
    "vì thế",
    "therefore, for that reason",
    "conj"
   ],
   [
    "thế nên",
    "so, that is why",
    "conj"
   ],
   [
    "ngoài ra",
    "besides, in addition",
    "adv"
   ],
   [
    "ngược lại",
    "on the contrary; conversely",
    "adv"
   ],
   [
    "cái trước",
    "the former",
    "phrase"
   ],
   [
    "cái sau",
    "the latter",
    "phrase"
   ],
   [
    "cả hai",
    "both",
    "phrase"
   ],
   [
    "thay vì",
    "instead of",
    "prep"
   ],
   [
    "thiết kế",
    "design; to design",
    "n"
   ],
   [
    "phương pháp",
    "method",
    "n"
   ],
   [
    "tiếp cận",
    "to access, to approach",
    "v"
   ],
   [
    "thắc mắc",
    "query; to wonder",
    "n"
   ],
   [
    "linh hoạt",
    "flexible",
    "adj"
   ],
   [
    "bối cảnh",
    "context",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reference and linking between sentences",
   "summary": "Point back to a whole idea: Những trải nghiệm như vậy là rất hiếm. (Such experiences are very rare.)",
   "body": [
    "**điều này** picks up a fact, not an object: **Điều này thường xuyên xảy ra trong những năm gần đây.** (In the last few years it happened frequently.) For a thing already named, repeat the noun with **này**, as the text does with **Phương pháp này**.",
    "**như vậy** points back to a kind or a manner: **Những trải nghiệm như vậy là rất hiếm.** (Such experiences are very rare.) After a verb of saying it replaces the whole statement: **Cha tôi đã nói như vậy.** (My father said so.)",
    "When two things have been named, **cái trước** is the former and **cái sau** the latter: **Trong hai thiết kế, tôi thích cái trước hơn cái sau.** (Out of the two designs, I prefer the former to the latter.) **cả hai** covers them together.",
    "Link words open the second sentence or clause: **thế nên** and **vì thế** for result, **ngoài ra** for addition, **ngược lại** for correction. Example: **Tôi không thấy bức tranh xấu; ngược lại, tôi còn thấy nó đẹp đấy chứ.** (That picture doesn’t seem ugly to me; on the contrary, I think it’s rather beautiful.)"
   ],
   "ex": [
    [
     "Điều này thường xuyên xảy ra trong những năm gần đây.",
     "In the last few years it happened frequently."
    ],
    [
     "Những trải nghiệm như vậy là rất hiếm.",
     "Such experiences are very rare."
    ],
    [
     "Trong hai thiết kế, tôi thích cái trước hơn cái sau.",
     "Out of the two designs, I prefer the former to the latter."
    ],
    [
     "Cái áo khoác mà Tom muốn quá đắt. Thế nên anh ấy đã không mua nó.",
     "The coat Tom wanted was too expensive. That's why he didn't buy it."
    ],
    [
     "Tôi không có thời gian làm việc đó, và ngoài ra, tôi không có tiền.",
     "I have no time for that, and besides, I don't have any money."
    ],
    [
     "Tôi không thấy bức tranh xấu; ngược lại, tôi còn thấy nó đẹp đấy chứ.",
     "That picture doesn't seem ugly to me; on the contrary, I think it's rather beautiful."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Such experiences are very rare. (use những trải nghiệm and là)",
     [
      "Những trải nghiệm như vậy là rất hiếm."
     ]
    ],
    [
     "Say in Vietnamese: Out of the two designs, I prefer the former to the latter. (start with trong hai thiết kế)",
     [
      "Trong hai thiết kế, tôi thích cái trước hơn cái sau."
     ]
    ],
    [
     "Say in Vietnamese: Depending on the context, both are possible. (use tùy vào and đều có thể)",
     [
      "Tùy vào bối cảnh, cả hai đều có thể.",
      "Tuỳ vào bối cảnh, cả hai đều có thể."
     ]
    ],
    [
     "Say in Vietnamese: I think so too. (use như vậy)",
     [
      "Tôi cũng nghĩ như vậy."
     ]
    ],
    [
     "Say in Vietnamese: This is morally wrong. (start with về mặt đạo đức)",
     [
      "Về mặt đạo đức điều này là sai."
     ]
    ],
    [
     "Say in Vietnamese: I have no time to do that, and besides, I have no money. (use làm việc đó, và ngoài ra)",
     [
      "Tôi không có thời gian làm việc đó, và ngoài ra, tôi không có tiền."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hai thiết kế",
   "lines": [
    [
     "A",
     "Trong hai thiết kế, bạn thích cái nào hơn?",
     "Of the two designs, which do you prefer?"
    ],
    [
     "B",
     "Tôi thích cái trước hơn cái sau. Cái sau quá phức tạp.",
     "I prefer the former to the latter. The latter is too complicated."
    ],
    [
     "A",
     "Tôi không nghĩ như vậy. Ngược lại, tôi thấy nó rất linh hoạt.",
     "I don’t think so. On the contrary, I find it very flexible."
    ],
    [
     "B",
     "Nhưng nó đắt hơn. Ngoài ra, chúng ta không có nhiều thời gian.",
     "But it’s more expensive. Besides, we don’t have much time."
    ],
    [
     "A",
     "Đúng vậy. Vì thế, chúng ta nên hỏi ý kiến của giám đốc.",
     "That’s right. So we should ask the director’s opinion."
    ],
    [
     "B",
     "Tôi đồng ý. Cả hai đều có thể.",
     "I agree. Both are possible."
    ]
   ],
   "qs": [
    {
     "q": "Why does B reject the second design?",
     "a": [
      "too complicated",
      "it is too complicated",
      "it is more expensive"
     ]
    },
    {
     "q": "What does A like about it?",
     "a": [
      "it is flexible",
      "flexible",
      "flexibility"
     ]
    },
    {
     "q": "Who will they ask?",
     "a": [
      "the director",
      "director"
     ]
    }
   ]
  },
  "text": {
   "title": "Học qua mạng",
   "kind": "Article",
   "paras": [
    [
     "Phương pháp giao tiếp bất đồng bộ khuyến khích dành thời gian để suy nghĩ và phản ứng lại người khác. Phương pháp này giúp học sinh học tập ở nhịp độ phù hợp theo khả năng của bản thân và kiểm soát nhịp độ lãnh hội thông tin được truyền đạt.",
     "Asynchronous communication encourages time for reflection and reaction to others. It allows students the ability to work at their own pace and control the pace of instructional information."
    ],
    [
     "Ngoài ra, giới hạn thời gian cũng giảm đi vì có thể sắp xếp linh hoạt giờ làm việc.",
     "In addition, there are fewer time restrictions with the possibility of flexible working hours."
    ],
    [
     "Việc sử dụng mạng Internet và hệ thống Web giúp người học tiếp cận thông tin mọi lúc. Học sinh cũng có thể gửi những thắc mắc đến giáo viên vào bất cứ lúc nào trong ngày và sẽ được trả lời khá nhanh chóng, thay vì phải chờ đến lần gặp mặt kế tiếp.",
     "The use of the Internet and the World Wide Web allows learners to have access to information at all times. Students can also submit questions to instructors at any time of day and expect reasonably quick responses, rather than waiting until the next face-to-face meeting."
    ]
   ],
   "qs": [
    {
     "q": "What does this method encourage time for?",
     "a": [
      "reflection and reaction",
      "thinking and reacting to others",
      "to think"
     ]
    },
    {
     "q": "What can students control?",
     "a": [
      "the pace",
      "the pace of information",
      "their own pace"
     ]
    },
    {
     "q": "What do students no longer have to wait for?",
     "a": [
      "the next meeting",
      "the next face-to-face meeting"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Có công mài sắt có ngày nên kim: proverbs and fixed comparisons",
  "goal": "Understand and place common proverbs and intensify a description with fixed comparisons.",
  "can": [
   "I can use fixed comparisons such as ngủ say như chết.",
   "I can read the balanced halves of a proverb.",
   "I can use a proverb to encourage, advise or comment."
  ],
  "words": [
   [
    "có công mài sắt có ngày nên kim",
    "practice makes perfect (grind iron and one day it becomes a needle)",
    "phrase"
   ],
   [
    "một giọt máu đào hơn ao nước lã",
    "blood is thicker than water (a drop of red blood beats a pond of plain water)",
    "phrase"
   ],
   [
    "nhập gia tùy tục",
    "when in Rome, do as the Romans do (entering a house, follow its customs)",
    "phrase"
   ],
   [
    "thật thà là thượng sách",
    "honesty is the best policy",
    "phrase"
   ],
   [
    "bĩ cực thái lai",
    "every cloud has a silver lining (after the worst comes the good)",
    "phrase"
   ],
   [
    "đàn gảy tai trâu",
    "to cast pearls before swine (playing a lute to a buffalo’s ear)",
    "phrase"
   ],
   [
    "thả con săn sắt, bắt con cá rô",
    "to give a little to gain a lot (release a small fish to catch a perch)",
    "phrase"
   ],
   [
    "ngủ say như chết",
    "to sleep like a log (like the dead)",
    "phrase"
   ],
   [
    "mưa như trút nước",
    "to pour with rain",
    "phrase"
   ],
   [
    "ăn như mỏ khoét",
    "to eat like a horse",
    "phrase"
   ],
   [
    "lạnh như băng",
    "as cold as ice",
    "phrase"
   ],
   [
    "vòng vo",
    "to beat around the bush",
    "v"
   ],
   [
    "khởi đầu",
    "beginning; to begin",
    "n"
   ],
   [
    "coi như",
    "to regard as, as good as",
    "v"
   ]
  ],
  "grammar": {
   "title": "How proverbs and fixed comparisons are built",
   "summary": "Fixed comparisons use như: Trời đang mưa như trút nước vậy. (It’s raining cats and dogs.)",
   "body": [
    "A fixed comparison is a verb or adjective + **như** + an image, and **vậy** may close it: **Trời đang mưa như trút nước vậy.** (It’s raining cats and dogs.) **Lạnh như băng vậy.** (It’s as cold as ice.) Learn the image as one piece.",
    "Many proverbs balance two halves. In **Có công mài sắt có ngày nên kim** the word **có** opens both: have the dedication to grind iron, have a day when it becomes a needle. The second half is the reward, with no “if” or “then”.",
    "Others rank two things with **hơn**: **Một giọt máu đào hơn ao nước lã.** One drop of red blood is worth more than a pond of plain water, so family comes first.",
    "Some are Sino-Vietnamese and very compressed, such as **Bĩ cực thái lai** (after the worst comes the good). In a sentence they may be loosened with everyday words: **nhập gia tùy tục** becomes **Nhập gia thì phải tùy tục.** (When in Rome, do as the Romans.)"
   ],
   "ex": [
    [
     "Trời đang mưa như trút nước vậy.",
     "It's raining cats and dogs."
    ],
    [
     "Tom ngủ say như chết. Cho dù trời có sập, anh ta sẽ không để tâm.",
     "Tom sleeps like a log. The world could end, and he wouldn't notice."
    ],
    [
     "Lạnh như băng vậy.",
     "It's as cold as ice."
    ],
    [
     "Một giọt máu đào hơn ao nước lã.",
     "Blood is thicker than water."
    ],
    [
     "Có công mài sắt có ngày nên kim.",
     "Practice makes perfect."
    ],
    [
     "Nhập gia thì phải tùy tục.",
     "When in Rome, do as the Romans."
    ]
   ],
   "drills": [
    [
     "Give the proverb with iron and a needle: Practice makes perfect.",
     [
      "Có công mài sắt có ngày nên kim."
     ]
    ],
    [
     "Give the proverb with a drop of blood and a pond: Blood is thicker than water.",
     [
      "Một giọt máu đào hơn ao nước lã."
     ]
    ],
    [
     "Say in Vietnamese: It’s raining cats and dogs. (use trời đang … như … vậy)",
     [
      "Trời đang mưa như trút nước vậy.",
      "Trời đang mưa như trút nước."
     ]
    ],
    [
     "Say in Vietnamese: It’s as cold as ice. (end with vậy)",
     [
      "Lạnh như băng vậy.",
      "Lạnh như băng."
     ]
    ],
    [
     "Give the saying with thượng sách: Honesty is the best policy.",
     [
      "Thật thà là thượng sách."
     ]
    ],
    [
     "Give the saying about a lute and a buffalo: to cast pearls before swine.",
     [
      "Đàn gảy tai trâu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Đừng bỏ cuộc",
   "lines": [
    [
     "A",
     "Tối qua trời mưa như trút nước. Bạn có nghe thấy không?",
     "It poured with rain last night. Did you hear it?"
    ],
    [
     "B",
     "Không. Tôi ngủ say như chết.",
     "No. I slept like a log."
    ],
    [
     "A",
     "Bạn lại học đến nửa đêm à?",
     "Did you study until midnight again?"
    ],
    [
     "B",
     "Ừ. Tiếng Việt khó quá. Có lẽ tôi nên bỏ cuộc.",
     "Yeah. Vietnamese is so hard. Maybe I should give up."
    ],
    [
     "A",
     "Có công mài sắt có ngày nên kim.",
     "Practice makes perfect."
    ],
    [
     "B",
     "Đừng vòng vo nữa. Bạn nghĩ tôi làm được không?",
     "Stop beating around the bush. Do you think I can do it?"
    ],
    [
     "A",
     "Được chứ! Khởi đầu tốt là coi như xong một nửa.",
     "Of course! Well begun is half done."
    ]
   ],
   "qs": [
    {
     "q": "Why didn’t B hear the rain?",
     "a": [
      "B slept like a log",
      "B was fast asleep",
      "asleep"
     ]
    },
    {
     "q": "What does A’s proverb encourage B to do?",
     "a": [
      "keep practising",
      "not give up",
      "persevere"
     ]
    },
    {
     "q": "Does A think B can succeed?",
     "a": [
      "yes"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Vừa … thì, mãi cho đến khi … mới: stories that shift in time",
  "goal": "Tell a story with interruptions, near misses, discoveries and steps back in time.",
  "can": [
   "I can make one event break into another with đang … thì đột nhiên.",
   "I can link two quick events with vừa … thì and vừa mới … liền.",
   "I can delay a discovery with mãi cho đến khi … mới and mark a near miss with suýt nữa."
  ],
  "words": [
   [
    "đột nhiên",
    "suddenly",
    "adv"
   ],
   [
    "bỗng nhiên",
    "all of a sudden",
    "adv"
   ],
   [
    "trong lúc",
    "while",
    "conj"
   ],
   [
    "cho đến khi",
    "until",
    "conj"
   ],
   [
    "mãi cho đến khi",
    "not until",
    "conj"
   ],
   [
    "liền",
    "immediately, at once",
    "adv"
   ],
   [
    "suýt nữa",
    "almost, nearly",
    "adv"
   ],
   [
    "phát hiện",
    "to discover, to find out",
    "v"
   ],
   [
    "khởi hành",
    "to depart",
    "v"
   ],
   [
    "chuyến tàu",
    "train (a particular journey)",
    "n"
   ],
   [
    "nhà ga",
    "railway station",
    "n"
   ],
   [
    "tiếng gõ cửa",
    "a knock at the door",
    "n"
   ],
   [
    "giọng nói",
    "voice",
    "n"
   ],
   [
    "đèn pin",
    "flashlight, torch",
    "n"
   ],
   [
    "la lên",
    "to scream, to shout out",
    "v"
   ],
   [
    "vậy mà",
    "and yet",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Interruption, delay and near miss in narrative",
   "summary": "vừa … thì links two events that almost touch: Tôi vừa về đến nhà thì trời đổ mưa. (As soon as I got home, it began to rain.)",
   "body": [
    "**vừa … thì** joins two events with no gap: **Tôi vừa về đến nhà thì trời đổ mưa.** (As soon as I got home, it began to rain.) When one person does both, **liền** can stand before the second verb: **Vừa mới đặt chân tới ngôi làng, anh ta liền đi gặp cô ấy.** (As soon as he stepped into the village, he went to see her.)",
    "**đang … thì đột nhiên** lets one event break into another: **Tôi đang xem TV thì đột nhiên nó tự tắt đi.** (I was watching TV when it suddenly turned off by itself.)",
    "**mới** marks the late moment of a discovery, and **đã … rồi** steps back to what happened earlier: **Đến nhà ga thì tôi mới phát hiện chuyến tàu đã khởi hành rồi.** (Arriving at the station, I found my train gone.)",
    "**Mãi cho đến khi … mới** stretches the wait: **Mãi cho đến khi Kay nhận được con búp bê thì cô ấy mới ngừng khóc.** (It was not until Kay received the doll that she stopped crying.)",
    "**suýt nữa** before the verb says it nearly happened but did not: **Tom suýt nữa quên nói cho Mary phải làm gì.** (Tom almost forgot to tell Mary what she had to do.)"
   ],
   "ex": [
    [
     "Tôi vừa về đến nhà thì trời đổ mưa.",
     "As soon as I got home, it began to rain."
    ],
    [
     "Vừa mới đặt chân tới ngôi làng, anh ta liền đi gặp cô ấy.",
     "As soon as he stepped into the village, he went to see her."
    ],
    [
     "Tôi đang xem TV thì đột nhiên nó tự tắt đi.",
     "I was watching TV when it suddenly turned off by itself."
    ],
    [
     "Đến nhà ga thì tôi mới phát hiện chuyến tàu đã khởi hành rồi.",
     "Arriving at the station, I found my train gone."
    ],
    [
     "Mãi cho đến khi Kay nhận được con búp bê thì cô ấy mới ngừng khóc.",
     "It was not until Kay received the doll that she stopped crying."
    ],
    [
     "Tom suýt nữa quên nói cho Mary phải làm gì.",
     "Tom almost forgot to tell Mary what she had to do."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: As soon as I got home, it began to rain. (use vừa về đến … thì trời đổ mưa)",
     [
      "Tôi vừa về đến nhà thì trời đổ mưa."
     ]
    ],
    [
     "Say in Vietnamese: I was watching TV when it suddenly turned off by itself. (use đang … thì đột nhiên … tự tắt đi)",
     [
      "Tôi đang xem TV thì đột nhiên nó tự tắt đi."
     ]
    ],
    [
     "Say in Vietnamese: Arriving at the station, I found the train had already left. (start with Đến nhà ga thì, use mới phát hiện and khởi hành)",
     [
      "Đến nhà ga thì tôi mới phát hiện chuyến tàu đã khởi hành rồi."
     ]
    ],
    [
     "Say in Vietnamese: Tom almost forgot to tell Mary what to do. (use suýt nữa, nói cho and phải làm gì)",
     [
      "Tom suýt nữa quên nói cho Mary phải làm gì."
     ]
    ],
    [
     "Say in Vietnamese: I didn’t know about it until I read the paper. (use đã không biết về chuyện đó)",
     [
      "Tôi đã không biết về chuyện đó cho đến khi tôi đọc báo.",
      "Tôi đã không biết về chuyện đó cho tới khi tôi đọc báo."
     ]
    ],
    [
     "Say in Vietnamese: We won’t stop until we arrive. (use chúng ta, dừng lại and đến nơi)",
     [
      "Chúng ta sẽ không dừng lại cho đến khi đến nơi."
     ]
    ]
   ],
   "mistake": [
    "Mãi cho đến khi đọc báo, tôi biết về chuyện đó.",
    "Mãi cho đến khi đọc báo, tôi mới biết về chuyện đó.",
    "The main verb after mãi cho đến khi needs mới (only then)."
   ]
  },
  "dialogue": {
   "title": "Sao bạn đến trễ?",
   "lines": [
    [
     "A",
     "Sao bạn đến trễ vậy?",
     "Why are you so late?"
    ],
    [
     "B",
     "Đến nhà ga thì tôi mới phát hiện chuyến tàu đã khởi hành rồi.",
     "Arriving at the station, I found my train gone."
    ],
    [
     "A",
     "Vậy bạn đã làm gì?",
     "So what did you do?"
    ],
    [
     "B",
     "Tôi đi xe buýt. Xe vừa chạy được mười phút thì đột nhiên dừng lại.",
     "I took the bus. It had only been going for ten minutes when it suddenly stopped."
    ],
    [
     "A",
     "Có chuyện gì vậy?",
     "What happened?"
    ],
    [
     "B",
     "Một con chó chạy ra đường, và xe suýt nữa cán phải nó.",
     "A dog ran out into the road, and the bus nearly ran over it."
    ]
   ],
   "qs": [
    {
     "q": "What did B discover at the station?",
     "a": [
      "the train had left",
      "the train had already left"
     ]
    },
    {
     "q": "How long had the bus been going when it stopped?",
     "a": [
      "ten minutes",
      "10 minutes"
     ]
    },
    {
     "q": "Was the dog run over?",
     "a": [
      "no",
      "nearly",
      "almost"
     ]
    }
   ]
  },
  "text": {
   "title": "Tiếng gõ cửa",
   "kind": "Story",
   "paras": [
    [
     "Tôi vừa về đến nhà thì trời đổ mưa. Tôi đang xem TV thì đột nhiên nó tự tắt đi.",
     "As soon as I got home, it began to rain. I was watching TV when it suddenly turned off by itself."
    ],
    [
     "Trong lúc tôi đang tìm cái đèn pin, bỗng nhiên có một tiếng gõ cửa. Tôi sợ đến mức suýt nữa la lên.",
     "While I was looking for the flashlight, there was suddenly a knock at the door. I was so scared that I nearly screamed."
    ],
    [
     "Mãi cho đến khi nghe thấy giọng nói của anh trai, tôi mới mở cửa. Anh ấy đã gọi cho tôi từ hôm trước để nói rằng anh ấy sẽ đến, vậy mà tôi lại quên mất.",
     "It was not until I heard my brother’s voice that I opened the door. He had called me the day before to say that he would come, and yet I had forgotten."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the TV?",
     "a": [
      "it turned off by itself",
      "it turned off"
     ]
    },
    {
     "q": "What was the writer looking for?",
     "a": [
      "a flashlight",
      "a torch",
      "the flashlight"
     ]
    },
    {
     "q": "Why should the visit not have been a surprise?",
     "a": [
      "the brother had called the day before",
      "he had called to say he would come",
      "the brother had called"
     ]
    }
   ]
  }
 }
]);
