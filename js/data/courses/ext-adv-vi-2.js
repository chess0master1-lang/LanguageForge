import { advBlock } from './_adv.js';

// Vietnamese B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_VI_2 = advBlock('vi', 37, [
 {
  "level": "A1",
  "title": "Wants and needs: muốn, cần, thích, ghét",
  "goal": "Say what you want, need, like and hate with a verb or a noun.",
  "can": [
   "I can say Tôi cần một công việc and Tôi muốn gặp bạn.",
   "I can say what I like or hate: Tôi thích nấu ăn, Tôi ghét hành tây.",
   "I can ask Bạn cần ô không? and Bạn muốn uống gì?"
  ],
  "words": [
   [
    "cần",
    "to need",
    "v"
   ],
   [
    "ghét",
    "to hate",
    "v"
   ],
   [
    "hành tây",
    "onion",
    "n"
   ],
   [
    "ô",
    "umbrella",
    "n"
   ],
   [
    "hát",
    "to sing",
    "v"
   ],
   [
    "nấu ăn",
    "to cook",
    "v"
   ],
   [
    "đi bộ",
    "to walk",
    "v"
   ],
   [
    "một mình",
    "alone",
    "adv"
   ],
   [
    "quay về",
    "to go back",
    "v"
   ],
   [
    "gặp",
    "to meet",
    "v"
   ]
  ],
  "grammar": {
   "title": "Verbs of wanting, needing and liking",
   "summary": "Put the want verb after the subject: Tôi cần một công việc means “I need a job”.",
   "body": [
    "Vietnamese puts the subject first and the verb straight after it, with no ending to change. **Tôi muốn gặp bạn** (“I want to meet you”) is simply subject + **muốn** + verb + object, and **Tôi muốn gặp anh ấy** (“I would like to meet him”) changes only the object.",
    "The verb **cần** (“to need”) takes a noun phrase or another verb: **Tôi cần một công việc** (“I need a job”) and **Tôi cần phải quay về nhà** (“I need to get back home”). Ask about a need by adding **không** at the end: **Bạn cần ô không?** (“Do you need an umbrella?”).",
    "**Thích** (“to like”) and **ghét** (“to hate”) work the same way: **Tôi thích nấu ăn** (“I like cooking”), **Tôi thích đi bộ** (“I like walking”), **Tôi ghét hành tây** (“I hate onions”) and **Tôi ghét ăn tối một mình** (“I hate dining alone”).",
    "To ask what someone wants, replace the object with a question word: **Bạn muốn uống gì?** (“What would you like to drink?”). A yes/no question about liking ends in **không**: **Bạn thích hát không?** (“Do you like singing?”)."
   ],
   "ex": [
    [
     "Tôi muốn gặp bạn.",
     "I want to meet you."
    ],
    [
     "Tôi cần một công việc.",
     "I need a job."
    ],
    [
     "Bạn cần ô không?",
     "Do you need an umbrella?"
    ],
    [
     "Tôi thích nấu ăn.",
     "I like cooking."
    ],
    [
     "Tôi ghét ăn tối một mình.",
     "I hate dining alone."
    ],
    [
     "Bạn muốn uống gì?",
     "What would you like to drink?"
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: I want to meet you.",
     [
      "Tôi muốn gặp bạn."
     ]
    ],
    [
     "Say in Vietnamese: I need a job.",
     [
      "Tôi cần một công việc."
     ]
    ],
    [
     "Say in Vietnamese: Do you need an umbrella.",
     [
      "Bạn cần ô không?"
     ]
    ],
    [
     "Say in Vietnamese: I hate onions.",
     [
      "Tôi ghét hành tây."
     ]
    ],
    [
     "Say in Vietnamese: Do you like singing.",
     [
      "Bạn thích hát không?"
     ]
    ],
    [
     "Say in Vietnamese: I like walking.",
     [
      "Tôi thích đi bộ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Muốn gì, cần gì?",
   "lines": [
    [
     "A",
     "Bạn muốn uống gì?",
     "What would you like to drink?"
    ],
    [
     "B",
     "Tôi muốn gặp bạn.",
     "I want to meet you."
    ],
    [
     "A",
     "Bạn cần ô không?",
     "Do you need an umbrella?"
    ],
    [
     "B",
     "Tôi cần một công việc.",
     "I need a job."
    ],
    [
     "A",
     "Bạn thích hát không?",
     "Do you like singing?"
    ],
    [
     "B",
     "Tôi thích nấu ăn.",
     "I like cooking."
    ],
    [
     "A",
     "Tôi ghét hành tây.",
     "I hate onions."
    ],
    [
     "B",
     "Tôi thích đi bộ.",
     "I like walking."
    ]
   ],
   "qs": [
    {
     "q": "What does B need?",
     "a": [
      "a job",
      "an umbrella"
     ]
    },
    {
     "q": "What does B hate?",
     "a": [
      "onions"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Vietnamese about what you want, need, like and hate.",
   "sub": "Uses muốn, cần, thích and ghét each at least once.",
   "use": [
    "cần",
    "ghét"
   ],
   "model": [
    "Tôi cần một công việc. Tôi thích nấu ăn. Tôi thích đi bộ. Tôi ghét hành tây. Tôi ghét ăn tối một mình.",
    "The model uses cần, thích and ghét, each with a noun or a verb."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: ạ, vui lòng and ngài",
  "goal": "Make requests and questions polite with ạ and vui lòng, and recognise ngài.",
  "can": [
   "I can end a polite question with ạ: Chị cho em xem cái khác được không ạ?",
   "I can ask politely with vui lòng.",
   "I can address a respected person as ngài."
  ],
  "words": [
   [
    "ạ",
    "polite sentence-final particle",
    "particle"
   ],
   [
    "vui lòng",
    "please (formal)",
    "phrase"
   ],
   [
    "ngài",
    "sir (respectful you)",
    "pron"
   ],
   [
    "giám đốc",
    "director",
    "n"
   ],
   [
    "ngồi xuống",
    "to sit down",
    "v"
   ],
   [
    "câu hỏi",
    "question",
    "n"
   ],
   [
    "khác",
    "other",
    "adj"
   ],
   [
    "ly",
    "glass",
    "n"
   ],
   [
    "bia",
    "beer",
    "n"
   ],
   [
    "nói to",
    "to speak loudly",
    "v"
   ],
   [
    "cho xem",
    "to show",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite register with ạ and vui lòng",
   "summary": "Adding ạ at the end makes a sentence polite: Nói tiếng Pháp đi ạ means “Please speak French”.",
   "body": [
    "The particle **ạ** is added at the end of a sentence to make it respectful. Compare the plain request **Dùng cái này đi** (“Use this”) with **Nói tiếng Pháp đi ạ** (“Please speak French”) and **Bạn hãy nói to lên ạ** (“Please speak more loudly”): the second kind ends in **ạ**.",
    "Questions take **ạ** too, after the question word or particle: **Giám đốc đang ở đâu thế ạ?** (“Where is the president?”) addresses a person of rank, and **Chị cho em xem cái khác được không ạ?** (“Could you show me another one?”) is a customer asking a shop assistant, using **chị** and **em**.",
    "A statement can end in **ạ** as well: **Em chỉ có một câu hỏi thôi ạ** (“I only have one question”). A very respectful “you” is **ngài**: **Ngài đang nói gì vậy ạ?** (“What are you saying, sir?”).",
    "**Vui lòng** is a polite “please” put at the start: **Vui lòng cho tôi một ly bia** (“Give me a beer, please”) and **Bạn vui lòng ngồi xuống được không?** (“Would you please have a seat?”)."
   ],
   "ex": [
    [
     "Nói tiếng Pháp đi ạ.",
     "Please speak French."
    ],
    [
     "Bạn hãy nói to lên ạ.",
     "Please speak more loudly."
    ],
    [
     "Giám đốc đang ở đâu thế ạ?",
     "Where's the president?"
    ],
    [
     "Chị cho em xem cái khác được không ạ?",
     "Could you show me another one?"
    ],
    [
     "Ngài đang nói gì vậy ạ?",
     "What are you saying, sir?"
    ],
    [
     "Vui lòng cho tôi một ly bia.",
     "Give me a beer, please."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Please speak French.",
     [
      "Nói tiếng Pháp đi ạ."
     ]
    ],
    [
     "Say in Vietnamese: Please speak more loudly.",
     [
      "Bạn hãy nói to lên ạ."
     ]
    ],
    [
     "Say in Vietnamese: I only have one question.",
     [
      "Em chỉ có một câu hỏi thôi ạ."
     ]
    ],
    [
     "Say in Vietnamese: Where's the president.",
     [
      "Giám đốc đang ở đâu thế ạ?"
     ]
    ],
    [
     "Say in Vietnamese: Give me a beer, please.",
     [
      "Vui lòng cho tôi một ly bia."
     ]
    ],
    [
     "Say in Vietnamese: Would you please have a seat.",
     [
      "Bạn vui lòng ngồi xuống được không?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Với giám đốc",
   "lines": [
    [
     "A",
     "Giám đốc đang ở đâu thế ạ?",
     "Where's the president?"
    ],
    [
     "B",
     "Em chỉ có một câu hỏi thôi ạ.",
     "I only have one question."
    ],
    [
     "A",
     "Ngài đang nói gì vậy ạ?",
     "What are you saying, sir?"
    ],
    [
     "B",
     "Bạn hãy nói to lên ạ.",
     "Please speak more loudly."
    ],
    [
     "A",
     "Bạn vui lòng ngồi xuống được không?",
     "Would you please have a seat?"
    ],
    [
     "B",
     "Vui lòng cho tôi một ly bia.",
     "Give me a beer, please."
    ]
   ],
   "qs": [
    {
     "q": "Who is the first speaker looking for?",
     "a": [
      "the director",
      "the president"
     ]
    },
    {
     "q": "What does the last speaker ask for?",
     "a": [
      "a beer"
     ]
    }
   ]
  },
  "text": {
   "title": "Lời nói lịch sự",
   "kind": "Story",
   "paras": [
    [
     "Em chỉ có một câu hỏi thôi ạ. Giám đốc đang ở đâu thế ạ?",
     "I only have one question. Where's the president?"
    ],
    [
     "Nói tiếng Pháp đi ạ. Bạn hãy nói to lên ạ.",
     "Please speak French. Please speak more loudly."
    ],
    [
     "Bạn vui lòng ngồi xuống được không? Vui lòng cho tôi một ly bia.",
     "Would you please have a seat? Give me a beer, please."
    ]
   ],
   "qs": [
    {
     "q": "Which particle ends the polite sentences?",
     "a": [
      "ạ"
     ]
    },
    {
     "q": "What is asked for in the last paragraph?",
     "a": [
      "a beer",
      "to sit down"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five polite sentences in Vietnamese: ask where the director is, say you have one question, ask someone to speak louder and ask for a beer.",
   "sub": "Uses ạ at the end of polite sentences and vui lòng for a request.",
   "use": [
    "ạ",
    "vui lòng",
    "giám đốc"
   ],
   "model": [
    "Giám đốc đang ở đâu thế ạ? Em chỉ có một câu hỏi thôi ạ. Bạn hãy nói to lên ạ. Vui lòng cho tôi một ly bia.",
    "The model ends its sentences with ạ and opens the request with vui lòng."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a shop and ask the shop assistant, politely, to show you another one.",
    "criteria": [
     "Ends the question with ạ",
     "Addresses the assistant as chị"
    ],
    "model": [
     "Chị cho em xem cái khác được không ạ?",
     "Could you show me another one?"
    ],
    "evidence": [
     "Chị cho em xem cái khác được không ạ?",
     "Could you show me another one?"
    ]
   },
   {
    "prompt": "You ask a stranger politely whether they would sit down.",
    "criteria": [
     "Uses vui lòng",
     "Ends with được không"
    ],
    "model": [
     "Bạn vui lòng ngồi xuống được không?",
     "Would you please have a seat?"
    ],
    "evidence": [
     "Bạn vui lòng ngồi xuống được không?",
     "Would you please have a seat?"
    ]
   },
   {
    "prompt": "You ask where the director is, showing respect.",
    "criteria": [
     "Ends the question with ạ",
     "Uses the word giám đốc"
    ],
    "model": [
     "Giám đốc đang ở đâu thế ạ?",
     "Where's the president?"
    ],
    "evidence": [
     "Giám đốc đang ở đâu thế ạ?",
     "Where's the president?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: cậu and tớ, mày and tao, bạn and tôi",
  "goal": "Tell apart the pronoun pairs cậu/tớ, mày/tao and bạn/tôi by the tone of the sentences they appear in.",
  "can": [
   "I can use the matching pair cậu and tớ with a close friend: Tớ cần cậu.",
   "I can recognise mày and tao in blunt, confrontational sentences.",
   "I can pick bạn and tôi for neutral speech."
  ],
  "words": [
   [
    "cậu",
    "you (friend)",
    "pron"
   ],
   [
    "tớ",
    "I (friend)",
    "pron"
   ],
   [
    "mày",
    "you (blunt)",
    "pron"
   ],
   [
    "tao",
    "I (blunt)",
    "pron"
   ],
   [
    "bọn",
    "group of",
    "n"
   ],
   [
    "thông minh",
    "clever",
    "adj"
   ],
   [
    "cứu",
    "to save",
    "v"
   ],
   [
    "xấu",
    "ugly",
    "adj"
   ],
   [
    "báo",
    "to inform",
    "v"
   ],
   [
    "sau",
    "later",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register: three pairs of pronouns",
   "summary": "Vietnamese has matching pronoun pairs: Tớ cần cậu with a friend, Tao sẽ báo cho mày sau in a blunt sentence.",
   "body": [
    "Pronouns come in matching pairs, and the pair tells you the tone. The pair **tớ** and **cậu** appears in friendly sentences: **Tớ cần cậu** (“I need you”) and **Tớ muốn cảm ơn cậu, Tom** (“I want to thank you, Tom”).",
    "The pair **tao** and **mày** appears in blunt sentences: **Tao sẽ báo cho mày sau** (“I’ll let you know later”), **Mày là của tao** (“You’re mine”) and **Không ai cứu mày đâu** (“No one is coming to save you”). In this corpus these sentences are confrontational, so learners should recognise **mày** and **tao** rather than use them with someone they do not know.",
    "Compare the same meaning in two registers: **Bọn tao thông minh hơn mày** and **Bọn tớ thông minh hơn cậu** both mean “We’re smarter than you”. The same holds for **Sao mày xấu thế?** and **Sao bạn xấu quá?** (“Why are you so ugly?”), where the second uses the neutral **bạn**.",
    "**Tôi** and **bạn** are the neutral pair for strangers and ordinary speech: **Tôi muốn bạn gặp Tom** (“I want you to meet Tom”). The pairs can mix: **Chúng tôi không cần cậu nữa** (“We don’t need you anymore”) uses **tôi** with **cậu**."
   ],
   "ex": [
    [
     "Tớ cần cậu.",
     "I need you."
    ],
    [
     "Tớ muốn cảm ơn cậu, Tom.",
     "I want to thank you, Tom."
    ],
    [
     "Tao sẽ báo cho mày sau.",
     "I'll let you know later."
    ],
    [
     "Bọn tao thông minh hơn mày.",
     "We're smarter than you."
    ],
    [
     "Bọn tớ thông minh hơn cậu.",
     "We're smarter than you."
    ],
    [
     "Chúng tôi không cần cậu nữa.",
     "We don't need you anymore."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: I need you.",
     [
      "Tớ cần cậu."
     ]
    ],
    [
     "Say in Vietnamese: I want to thank you, Tom.",
     [
      "Tớ muốn cảm ơn cậu, Tom."
     ]
    ],
    [
     "Say in Vietnamese: I'll let you know later.",
     [
      "Tao sẽ báo cho mày sau."
     ]
    ],
    [
     "Say in Vietnamese: We're smarter than you.",
     [
      "Bọn tớ thông minh hơn cậu."
     ]
    ],
    [
     "Say in Vietnamese: No one is coming to save you.",
     [
      "Không ai cứu mày đâu."
     ]
    ],
    [
     "Say in Vietnamese: I want you to meet Tom.",
     [
      "Tôi muốn bạn gặp Tom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bạn bè",
   "lines": [
    [
     "A",
     "Tớ muốn cảm ơn cậu, Tom.",
     "I want to thank you, Tom."
    ],
    [
     "B",
     "Tớ cần cậu.",
     "I need you."
    ],
    [
     "A",
     "Bọn tớ thông minh hơn cậu.",
     "We're smarter than you."
    ],
    [
     "B",
     "Chúng tôi không cần cậu nữa.",
     "We don't need you anymore."
    ],
    [
     "A",
     "Tao sẽ báo cho mày sau.",
     "I'll let you know later."
    ],
    [
     "B",
     "Không ai cứu mày đâu.",
     "No one is coming to save you."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun pair does the first speaker use?",
     "a": [
      "tớ and cậu"
     ]
    },
    {
     "q": "Which pair do the last two lines use?",
     "a": [
      "tao and mày"
     ]
    }
   ]
  },
  "text": {
   "title": "Ba cặp đại từ",
   "kind": "Story",
   "paras": [
    [
     "Tớ cần cậu. Tớ muốn cảm ơn cậu, Tom.",
     "I need you. I want to thank you, Tom."
    ],
    [
     "Tao sẽ báo cho mày sau. Mày là của tao.",
     "I'll let you know later. You're mine."
    ],
    [
     "Tôi muốn bạn gặp Tom. Chúng tôi không cần cậu nữa.",
     "I want you to meet Tom. We don't need you anymore."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is blunt?",
     "a": [
      "the second one"
     ]
    },
    {
     "q": "Which pronoun is used with Tom in the first paragraph?",
     "a": [
      "cậu"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You thank your friend Tom warmly and speak as a close friend of your own age.",
    "criteria": [
     "Uses tớ for I",
     "Uses cậu for you"
    ],
    "model": [
     "Tớ muốn cảm ơn cậu, Tom.",
     "I want to thank you, Tom."
    ],
    "evidence": [
     "Tớ muốn cảm ơn cậu, Tom.",
     "I want to thank you, Tom."
    ]
   },
   {
    "prompt": "You tell a close friend that you need them.",
    "criteria": [
     "Uses tớ for I",
     "Uses cậu for you"
    ],
    "model": [
     "Tớ cần cậu.",
     "I need you."
    ],
    "evidence": [
     "Tớ cần cậu.",
     "I need you."
    ]
   },
   {
    "prompt": "You are talking neutrally and ask a person you do not know well to meet Tom.",
    "criteria": [
     "Uses tôi",
     "Uses bạn, not mày"
    ],
    "model": [
     "Tôi muốn bạn gặp Tom.",
     "I want you to meet Tom."
    ],
    "evidence": [
     "Tôi muốn bạn gặp Tom.",
     "I want you to meet Tom."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: ông, ngài and xin vui lòng",
  "goal": "Address a respected person with ông or ngài and make formal requests with xin and vui lòng.",
  "can": [
   "I can ask an official politely: Xin ông vui lòng cho tôi xem hộ chiếu của ông.",
   "I can apologise formally: Xin lỗi ngài, nhưng … ạ?",
   "I can give notices with Xin hãy and Vui lòng."
  ],
  "words": [
   [
    "hộ chiếu",
    "passport",
    "n"
   ],
   [
    "xin hãy",
    "please (formal)",
    "phrase"
   ],
   [
    "địa chỉ",
    "address",
    "n"
   ],
   [
    "đăng nhập",
    "to log in",
    "v"
   ],
   [
    "hành lý",
    "luggage",
    "n"
   ],
   [
    "nhãn",
    "label",
    "n"
   ],
   [
    "xác minh",
    "to verify",
    "v"
   ],
   [
    "bảo tàng",
    "museum",
    "n"
   ],
   [
    "thông thạo",
    "fluent",
    "adj"
   ],
   [
    "phi thuyền",
    "spaceship",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal register: addressing and requesting",
   "summary": "Formal requests open with Xin or Vui lòng and use ông or ngài: Xin ông vui lòng cho tôi xem hộ chiếu của ông.",
   "body": [
    "In formal situations the speaker avoids bare pronouns and uses a title. **Xin ông vui lòng cho tôi xem hộ chiếu của ông** (“Will you show me your passport, please?”) stacks **xin**, **ông** and **vui lòng**, and repeats **ông** instead of using a short “you”.",
    "For a very respectful “you”, **ngài** appears with **xin lỗi** and the final **ạ**: **Xin lỗi ngài, nhưng khi nào thì phi thuyền sẽ đến cảng không gian ạ?** (“Excuse me, sir, but what time will the spaceship be arriving at the spaceport?”). Compare the plain **Xin lỗi bạn** (“Sorry”).",
    "Written notices use **Xin hãy** and **Vui lòng** with no pronoun for the reader: **Xin hãy viết tên và địa chỉ của bạn** (“Write your name and address, please”), **Đăng nhập không thành công. Xin hãy đăng nhập lại** (“Your login attempt was not successful. Please try again”) and **Vui lòng dán nhãn vào hành lý của bạn** (“Please stick this label to your baggage”).",
    "Titles also name a person: **Ngoài tiếng Anh, ông Nakajima có thể nói thông thạo tiếng Đức** (“In addition to English, Mr. Nakajima can speak German fluently”). The same **ông** can instruct: **Ông hãy lên xe buýt số 5** (“You should take the number 5 bus”)."
   ],
   "ex": [
    [
     "Xin ông vui lòng cho tôi xem hộ chiếu của ông.",
     "Will you show me your passport, please?"
    ],
    [
     "Xin lỗi ngài, nhưng khi nào thì phi thuyền sẽ đến cảng không gian ạ?",
     "Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ],
    [
     "Xin hãy viết tên và địa chỉ của bạn.",
     "Write your name and address, please."
    ],
    [
     "Vui lòng dán nhãn vào hành lý của bạn.",
     "Please stick this label to your baggage."
    ],
    [
     "Ông hãy lên xe buýt số 5.",
     "You should take the number 5 bus."
    ],
    [
     "Ngoài tiếng Anh, ông Nakajima có thể nói thông thạo tiếng Đức.",
     "In addition to English, Mr. Nakajima can speak German fluently."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Will you show me your passport, please.",
     [
      "Xin ông vui lòng cho tôi xem hộ chiếu của ông."
     ]
    ],
    [
     "Say in Vietnamese: Write your name and address, please.",
     [
      "Xin hãy viết tên và địa chỉ của bạn."
     ]
    ],
    [
     "Say in Vietnamese: Please stick this label to your baggage.",
     [
      "Vui lòng dán nhãn vào hành lý của bạn."
     ]
    ],
    [
     "Say in Vietnamese: You should take the number 5 bus.",
     [
      "Ông hãy lên xe buýt số 5."
     ]
    ],
    [
     "Say in Vietnamese: Your login attempt was not successful. Please try again.",
     [
      "Đăng nhập không thành công. Xin hãy đăng nhập lại."
     ]
    ],
    [
     "Say in Vietnamese: Sorry.",
     [
      "Xin lỗi bạn."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ở sân bay",
   "lines": [
    [
     "A",
     "Xin ông vui lòng cho tôi xem hộ chiếu của ông.",
     "Will you show me your passport, please?"
    ],
    [
     "B",
     "Xin hãy viết tên và địa chỉ của bạn.",
     "Write your name and address, please."
    ],
    [
     "A",
     "Vui lòng dán nhãn vào hành lý của bạn.",
     "Please stick this label to your baggage."
    ],
    [
     "B",
     "Ông hãy lên xe buýt số 5.",
     "You should take the number 5 bus."
    ],
    [
     "A",
     "Xin lỗi ngài, nhưng khi nào thì phi thuyền sẽ đến cảng không gian ạ?",
     "Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ]
   ],
   "qs": [
    {
     "q": "What does the first speaker want to see?",
     "a": [
      "a passport",
      "the passport"
     ]
    },
    {
     "q": "Which bus is the man told to take?",
     "a": [
      "number 5",
      "the number 5 bus"
     ]
    }
   ]
  },
  "text": {
   "title": "Thông báo và lời xin lỗi",
   "kind": "Article",
   "paras": [
    [
     "Xin hãy viết tên và địa chỉ của bạn. Vui lòng dán nhãn vào hành lý của bạn.",
     "Write your name and address, please. Please stick this label to your baggage."
    ],
    [
     "Đăng nhập không thành công. Xin hãy đăng nhập lại. Ông hãy lên xe buýt số 5.",
     "Your login attempt was not successful. Please try again. You should take the number 5 bus."
    ],
    [
     "Xin lỗi ngài, nhưng khi nào thì phi thuyền sẽ đến cảng không gian ạ?",
     "Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ]
   ],
   "qs": [
    {
     "q": "What must be stuck to the baggage?",
     "a": [
      "a label"
     ]
    },
    {
     "q": "Who is addressed as ngài in the last paragraph?",
     "a": [
      "a respected man",
      "a sir"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At the border you ask an official politely to show you the passport, using a title for the person.",
    "criteria": [
     "Uses xin and vui lòng",
     "Uses ông, not bạn"
    ],
    "model": [
     "Xin ông vui lòng cho tôi xem hộ chiếu của ông.",
     "Will you show me your passport, please?"
    ],
    "evidence": [
     "Xin ông vui lòng cho tôi xem hộ chiếu của ông.",
     "Will you show me your passport, please?"
    ]
   },
   {
    "prompt": "You write a notice that asks visitors to give their name and address.",
    "criteria": [
     "Opens with Xin hãy",
     "Uses no short pronoun for the reader"
    ],
    "model": [
     "Xin hãy viết tên và địa chỉ của bạn.",
     "Write your name and address, please."
    ],
    "evidence": [
     "Xin hãy viết tên và địa chỉ của bạn.",
     "Write your name and address, please."
    ]
   },
   {
    "prompt": "You respectfully ask a senior man when the spaceship will arrive.",
    "criteria": [
     "Uses xin lỗi and ngài",
     "Ends with ạ"
    ],
    "model": [
     "Xin lỗi ngài, nhưng khi nào thì phi thuyền sẽ đến cảng không gian ạ?",
     "Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ],
    "evidence": [
     "Xin lỗi ngài, nhưng khi nào thì phi thuyền sẽ đến cảng không gian ạ?",
     "Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Focus and emphasis: là, chính là, rõ ràng là",
  "goal": "Put the focus on a person or reason with là, chính là, rõ ràng là and do … mà.",
  "can": [
   "I can focus a subject: Là Tom làm đấy.",
   "I can identify with chính là: Đấy chính là bộ phim mà tôi muốn xem.",
   "I can give a cause with Do lỗi của Tom mà …"
  ],
  "words": [
   [
    "chính là",
    "precisely is",
    "phrase"
   ],
   [
    "rõ ràng",
    "obviously",
    "adv"
   ],
   [
    "lỗi",
    "fault",
    "n"
   ],
   [
    "quan trọng nhất",
    "most important",
    "phrase"
   ],
   [
    "nghi ngờ",
    "to suspect",
    "v"
   ],
   [
    "hầu như",
    "almost",
    "adv"
   ],
   [
    "tối",
    "dark",
    "adj"
   ],
   [
    "trễ",
    "late",
    "adj"
   ],
   [
    "tiếp tục",
    "to continue",
    "v"
   ],
   [
    "đam mê",
    "passion",
    "n"
   ]
  ],
  "grammar": {
   "title": "Focus with là and chính là",
   "summary": "Là at the start singles out the doer: Là Tom làm đấy means “It was Tom who did that”.",
   "body": [
    "To stress who did something, open with **là**: **Là Tom làm đấy** (“It was Tom who did that”). To say that something is exactly the thing meant, use **chính là**: **Đấy chính là bộ phim mà tôi muốn xem** (“That is exactly the movie I wanted to watch”) and **Tôi nghi ngờ Tom và Mary chính là những người đã làm điều đó** (“I suspect Tom and Mary are the ones who did that”).",
    "**Rõ ràng là** introduces something obvious: **Rõ ràng là anh ta muốn hôn cô ấy** (“It was obvious that he wanted to kiss her”) and **Rõ ràng là nó không thể tiếp tục như vậy** (“It’s obvious that it can’t continue like this”).",
    "A cause can be put in front with **do … mà**: **Do lỗi của Tom mà bọn này bị trễ đó** (“It was Tom’s fault that we were late”). Another pattern is **Vì quá …  nên …**: **Vì quá tối nên hầu như họ đã không nhìn thấy được gì** (“It was so dark that they could hardly see”).",
    "To put the most important point first, use **Quan trọng nhất là**: **Quan trọng nhất là, hãy giữ bình tĩnh!** (“Above all, stay calm!”). The pattern with **chính là** can also define: **Chia sẻ đam mê của ai đó chính là sống thật trọn vẹn với nó** (“To share one’s passion is to live it fully”)."
   ],
   "ex": [
    [
     "Là Tom làm đấy.",
     "It was Tom who did that."
    ],
    [
     "Đấy chính là bộ phim mà tôi muốn xem.",
     "That is exactly the movie I wanted to watch."
    ],
    [
     "Rõ ràng là anh ta muốn hôn cô ấy.",
     "It was obvious that he wanted to kiss her."
    ],
    [
     "Do lỗi của Tom mà bọn này bị trễ đó.",
     "It was Tom's fault that we were late."
    ],
    [
     "Vì quá tối nên hầu như họ đã không nhìn thấy được gì.",
     "It was so dark that they could hardly see."
    ],
    [
     "Quan trọng nhất là, hãy giữ bình tĩnh!",
     "Above all, stay calm!"
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: It was Tom who did that.",
     [
      "Là Tom làm đấy."
     ]
    ],
    [
     "Say in Vietnamese: That is exactly the movie I wanted to watch.",
     [
      "Đấy chính là bộ phim mà tôi muốn xem."
     ]
    ],
    [
     "Say in Vietnamese: It was obvious that he wanted to kiss her.",
     [
      "Rõ ràng là anh ta muốn hôn cô ấy."
     ]
    ],
    [
     "Say in Vietnamese: It was Tom's fault that we were late.",
     [
      "Do lỗi của Tom mà bọn này bị trễ đó."
     ]
    ],
    [
     "Say in Vietnamese: It was so dark that they could hardly see.",
     [
      "Vì quá tối nên hầu như họ đã không nhìn thấy được gì."
     ]
    ],
    [
     "Say in Vietnamese: Above all, stay calm.",
     [
      "Quan trọng nhất là, hãy giữ bình tĩnh!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ai làm?",
   "lines": [
    [
     "A",
     "Là Tom làm đấy.",
     "It was Tom who did that."
    ],
    [
     "B",
     "Rõ ràng là anh ta muốn hôn cô ấy.",
     "It was obvious that he wanted to kiss her."
    ],
    [
     "A",
     "Do lỗi của Tom mà bọn này bị trễ đó.",
     "It was Tom's fault that we were late."
    ],
    [
     "B",
     "Rõ ràng là nó không thể tiếp tục như vậy.",
     "It's obvious that it can't continue like this."
    ],
    [
     "A",
     "Quan trọng nhất là, hãy giữ bình tĩnh!",
     "Above all, stay calm!"
    ],
    [
     "B",
     "Đấy chính là bộ phim mà tôi muốn xem.",
     "That is exactly the movie I wanted to watch."
    ]
   ],
   "qs": [
    {
     "q": "Who was at fault for the delay?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What advice does speaker B give?",
     "a": [
      "stay calm"
     ]
    }
   ]
  },
  "text": {
   "title": "Vì sao chúng tôi trễ",
   "kind": "Opinion",
   "paras": [
    [
     "Do lỗi của Tom mà bọn này bị trễ đó. Vì quá tối nên hầu như họ đã không nhìn thấy được gì.",
     "It was Tom's fault that we were late. It was so dark that they could hardly see."
    ],
    [
     "Rõ ràng là nó không thể tiếp tục như vậy. Tôi nghi ngờ Tom và Mary chính là những người đã làm điều đó.",
     "It's obvious that it can't continue like this. I suspect Tom and Mary are the ones who did that."
    ],
    [
     "Quan trọng nhất là, hãy giữ bình tĩnh! Chia sẻ đam mê của ai đó chính là sống thật trọn vẹn với nó.",
     "Above all, stay calm! To share one's passion is to live it fully."
    ]
   ],
   "qs": [
    {
     "q": "Why could they hardly see?",
     "a": [
      "it was dark",
      "it was so dark"
     ]
    },
    {
     "q": "What is the most important thing according to the last paragraph?",
     "a": [
      "staying calm",
      "stay calm"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100 to 130 words in Vietnamese that use focus: say who did something, what the thing exactly is, why you were late and what matters most.",
   "sub": "Uses là or chính là for focus, do … mà for a cause and quan trọng nhất là for the main point.",
   "use": [
    "chính là",
    "rõ ràng",
    "lỗi"
   ],
   "model": [
    "Bạn hỏi ai đã đổi vé xem phim tối qua. Là Tom làm đấy, không phải tôi. Rõ ràng là anh ấy muốn giúp, vì vé buổi chiều rẻ hơn. Nhưng anh ấy lại quên báo cho chúng tôi. Do lỗi của Tom mà chúng tôi bị trễ một tiếng và không được vào rạp. Đáng tiếc là đấy chính là bộ phim mà tôi muốn xem từ lâu. Tuy vậy, tôi không giận anh ấy. Chính tôi cũng có lỗi, bởi vì tôi đã không xem lại vé trước khi đi. Điều chúng tôi cần bây giờ không phải là tìm người để trách, mà là chọn một ngày khác. Quan trọng nhất là hãy giữ bình tĩnh: ngày mai rạp vẫn còn chiếu phim đó!",
    "The model focuses the doer with là and chính, identifies the film with chính là, gives the cause of the delay with do … mà and saves the main point for quan trọng nhất là."
   ]
  }
 }
]);
