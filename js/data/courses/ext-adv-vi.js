import { advBlock } from './_adv.js';

// Vietnamese B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_VI = advBlock('vi', 28, [
 {
  "level": "B1",
  "title": "Đầu tiên, sau đó, cuối cùng: telling a story in order",
  "goal": "Tell a short story about past events in the right order, from the first step to the result.",
  "can": [
   "Open a story with đầu tiên or ban đầu and continue it with sau đó",
   "Close a story with cuối cùng and link to a lasting result with kể từ đó",
   "Mark finished events with đã and rồi instead of a past tense"
  ],
  "words": [
   [
    "đầu tiên",
    "first, first of all",
    "adv"
   ],
   [
    "ban đầu",
    "at first, initially",
    "adv"
   ],
   [
    "sau đó",
    "after that, then",
    "adv"
   ],
   [
    "cuối cùng",
    "finally, in the end",
    "adv"
   ],
   [
    "kể từ đó",
    "since then",
    "phrase"
   ],
   [
    "hôm qua",
    "yesterday",
    "n"
   ],
   [
    "vẫy tay",
    "to wave",
    "v"
   ],
   [
    "bắt gặp",
    "to come across, to catch (someone doing something)",
    "v"
   ],
   [
    "nghỉ ăn trưa",
    "lunch break",
    "phrase"
   ],
   [
    "trở thành",
    "to become",
    "v"
   ],
   [
    "bạn thân",
    "close friend, best friend",
    "n"
   ],
   [
    "bài tập về nhà",
    "homework",
    "n"
   ],
   [
    "nhút nhát",
    "shy",
    "adj"
   ],
   [
    "sự thật",
    "the truth",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events: đầu tiên, sau đó, cuối cùng",
   "summary": "Vietnamese orders a story with time words such as cuối cùng: Cuối cùng, trời đã tạnh. (Finally, the rain stopped.)",
   "body": [
    "Vietnamese verbs never change for the past: the language has no past tense and no tense endings. A finished event is shown by time words and by **đã** before the verb, often with **rồi** at the end: **Tôi đã làm bài tập về nhà hôm qua rồi.** (I did my homework yesterday.) The verb **làm** is the same form you would use for today or tomorrow.",
    "To start a sequence, use **đầu tiên** (first) for the first step in a list, or **ban đầu** (at first) for a first impression or first state that later changes. Compare **Đầu tiên, hầu hết người cưỡi ngựa mang ủng có gót cao…** (First, most riders wear boots with a heel…) with **Ban đầu, Tom trông có vẻ giận dữ, nhưng sau đó tôi nhận ra rằng anh ấy chỉ đang lo lắng mà thôi.** (At first, Tom seemed angry, but then I realized he was just worried.)",
    "**sau đó** (after that, then) moves the story on. It can open the clause, as in **nhưng sau đó tôi nhận ra…**, or come straight after the subject, as in the news sentence **Nhiếp ảnh gia này sau đó được chuyển đến Trung tâm y tế Ronald Reagan UCLA và qua đời tại đây.** (The photographer was then transported to the medical center, where he died.)",
    "**cuối cùng** (finally) closes the story, usually with a comma and **đã**: **Cuối cùng, cô ấy đã tìm ra sự thật.** (Finally, she found out the truth.) Add **cũng** when the result came after a long wait: **Cuối cùng tôi cũng tìm được một ý tưởng tuyệt vời.** (I finally came up with a great idea.)",
    "**kể từ đó** (since then) links the story to a result that still holds: **Kể từ đó, Tom và tôi đã trở thành bạn thân.** (Since then, Tom and I have been best friends.) Here **trở thành** (to become) with **đã** shows a change whose result is still true."
   ],
   "ex": [
    [
     "Ban đầu, Tom trông có vẻ giận dữ, nhưng sau đó tôi nhận ra rằng anh ấy chỉ đang lo lắng mà thôi.",
     "At first, Tom seemed angry, but then I realized he was just worried."
    ],
    [
     "Cuối cùng, cô ấy đã tìm ra sự thật.",
     "Finally, she found out the truth."
    ],
    [
     "Kể từ đó, Tom và tôi đã trở thành bạn thân.",
     "Since then, Tom and I have been best friends."
    ],
    [
     "Tôi đã làm bài tập về nhà hôm qua rồi.",
     "I did my homework yesterday."
    ],
    [
     "Tôi đã bắt gặp cô ấy đang nghỉ ăn trưa.",
     "I caught her on her lunch break."
    ],
    [
     "Cuối cùng, trời đã tạnh.",
     "Finally, the rain stopped."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Finally, the rain stopped.",
     [
      "Cuối cùng, trời đã tạnh.",
      "Cuối cùng trời đã tạnh."
     ]
    ],
    [
     "Say in Vietnamese: Since then, Tom and I have been best friends.",
     [
      "Kể từ đó, Tom và tôi đã trở thành bạn thân."
     ]
    ],
    [
     "Say in Vietnamese: I did my homework yesterday.",
     [
      "Tôi đã làm bài tập về nhà hôm qua rồi.",
      "Tôi đã làm bài tập về nhà hôm qua."
     ]
    ],
    [
     "Say in Vietnamese: Finally, she found out the truth.",
     [
      "Cuối cùng, cô ấy đã tìm ra sự thật."
     ]
    ],
    [
     "Say in Vietnamese: I waved.",
     [
      "Tôi đã vẫy tay."
     ]
    ],
    [
     "Say in Vietnamese: I caught her on her lunch break.",
     [
      "Tôi đã bắt gặp cô ấy đang nghỉ ăn trưa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hôm qua bạn đã làm gì?",
   "lines": [
    [
     "A",
     "Hôm qua bạn đã làm gì?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Đầu tiên, tôi đã làm bài tập về nhà.",
     "First, I did my homework."
    ],
    [
     "A",
     "Sau đó thì sao?",
     "And after that?"
    ],
    [
     "B",
     "Sau đó, tôi đã bắt gặp Mary đang nghỉ ăn trưa.",
     "After that, I came across Mary on her lunch break."
    ],
    [
     "A",
     "Bạn đã làm gì?",
     "What did you do?"
    ],
    [
     "B",
     "Tôi đã vẫy tay, rồi chúng tôi đi uống cà phê.",
     "I waved, and then we went for a coffee."
    ],
    [
     "A",
     "Cuối cùng bạn về nhà lúc nào?",
     "When did you finally get home?"
    ],
    [
     "B",
     "Cuối cùng, tôi về nhà lúc mười giờ.",
     "In the end, I got home at ten o'clock."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first?",
     "a": [
      "Homework",
      "B did homework",
      "B did the homework"
     ]
    },
    {
     "q": "Who did B come across?",
     "a": [
      "Mary"
     ]
    }
   ]
  },
  "text": {
   "title": "Người bạn thân của tôi",
   "kind": "Story",
   "paras": [
    [
     "Ban đầu, Tom là một người nhút nhát. Tom không nói chuyện với ai trong lớp.",
     "At first, Tom was a shy person. Tom did not talk to anyone in class."
    ],
    [
     "Một hôm, tôi đã bắt gặp Tom đang nghỉ ăn trưa một mình. Tôi đã vẫy tay, và sau đó chúng tôi nói chuyện rất lâu.",
     "One day, I came across Tom on his lunch break alone. I waved, and after that we talked for a long time."
    ],
    [
     "Kể từ đó, Tom và tôi đã trở thành bạn thân. Bây giờ Tom không còn nhút nhát nữa.",
     "Since then, Tom and I have been best friends. Now Tom is no longer shy."
    ]
   ],
   "qs": [
    {
     "q": "What was Tom like at first?",
     "a": [
      "Shy",
      "He was shy",
      "Tom was shy"
     ]
    },
    {
     "q": "What did the narrator do when they saw Tom alone?",
     "a": [
      "Waved",
      "The narrator waved",
      "They waved"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a day when something changed for you or for a friend. Tell the events in order: what happened first, what happened after that, and how it ended.",
   "sub": "A good answer opens with đầu tiên or ban đầu, moves on with sau đó, closes with cuối cùng, and marks finished events with đã.",
   "use": [
    "đầu tiên",
    "sau đó",
    "cuối cùng"
   ],
   "model": [
    "Hôm qua là một ngày rất dài, nhưng cũng là một ngày vui. Đầu tiên, tôi đã làm bài tập về nhà ở thư viện. Sau đó, tôi đã bắt gặp Mary đang nghỉ ăn trưa. Tôi đã vẫy tay, và chúng tôi đã đi uống cà phê. Mary nói rằng công ty của cô ấy đang cần người. Buổi chiều, tôi đã đến đó và nói chuyện với giám đốc. Cuối cùng, tôi đã có một công việc mới!",
    "Đầu tiên, sau đó and cuối cùng order the story, buổi chiều marks one more step, and đã marks the finished events."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Bạn định …? Plans and arrangements",
  "goal": "Ask about and describe plans, intentions and fixed arrangements.",
  "can": [
   "Ask what someone intends with định and answer with sẽ",
   "Say you will try to do something with sẽ cố gắng",
   "Place time phrases with vào at the start or end of the sentence"
  ],
  "words": [
   [
    "định",
    "to intend, to plan to",
    "v"
   ],
   [
    "trong bao lâu",
    "for how long",
    "phrase"
   ],
   [
    "trả phòng",
    "to check out (of a hotel)",
    "v"
   ],
   [
    "sáng ngày mai",
    "tomorrow morning",
    "phrase"
   ],
   [
    "cố gắng",
    "to try, to make an effort",
    "v"
   ],
   [
    "tham dự",
    "to attend",
    "v"
   ],
   [
    "buổi họp",
    "meeting",
    "n"
   ],
   [
    "chiều nay",
    "this afternoon",
    "n"
   ],
   [
    "bể bơi",
    "swimming pool",
    "n"
   ],
   [
    "thứ Năm",
    "Thursday",
    "n"
   ],
   [
    "đảm bảo",
    "to make sure, to guarantee",
    "v"
   ],
   [
    "lần nữa",
    "again, one more time",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Plans and intentions: định, sẽ, cố gắng",
   "summary": "Use định before a verb for what someone intends to do: Bạn định ở Oxford trong bao lâu? (How long are you going to stay in Oxford?)",
   "body": [
    "Vietnamese has no future ending on the verb. Put **sẽ** before the verb for a future event or decision, and add a time phrase if needed: **Tôi sẽ trả phòng vào 6 giờ sáng ngày mai.** (I will check out at 6 tomorrow morning.)",
    "**định** + verb means \"intend to, plan to\". It asks or tells about a plan that is not yet fixed: **Bạn định ở Oxford trong bao lâu?** (How long are you going to stay in Oxford?) Notice that the question phrase **trong bao lâu** (for how long) stays at the end, where the answer would go: Vietnamese does not move question words to the front.",
    "**cố gắng** + verb means \"try to\". With **sẽ** it gives a polite, not quite certain promise: **Tom sẽ cố gắng tham dự buổi họp chiều nay.** (Tom will try to attend this afternoon's meeting.)",
    "A time phrase with **vào** can open the sentence, followed by a comma, or close it: **Vào thứ Năm, chúng tôi sẽ đi đến một bể bơi.** (Thursday, we will go to a swimming pool.) compared with **…vào 6 giờ sáng ngày mai.** To make a firm promise, use **sẽ đảm bảo**: **Tôi sẽ đảm bảo chuyện này không xảy ra lần nữa.** (I'll make sure it doesn't happen again.)"
   ],
   "ex": [
    [
     "Bạn định ở Oxford trong bao lâu?",
     "How long are you going to stay in Oxford?"
    ],
    [
     "Tôi sẽ trả phòng vào 6 giờ sáng ngày mai.",
     "I will check out at 6 tomorrow morning."
    ],
    [
     "Tom sẽ cố gắng tham dự buổi họp chiều nay.",
     "Tom will try to attend this afternoon's meeting."
    ],
    [
     "Vào thứ Năm, chúng tôi sẽ đi đến một bể bơi.",
     "Thursday, we will go to a swimming pool."
    ],
    [
     "Tôi sẽ đảm bảo chuyện này không xảy ra lần nữa.",
     "I'll make sure it doesn't happen again."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: How long are you going to stay in Oxford?",
     [
      "Bạn định ở Oxford trong bao lâu?"
     ]
    ],
    [
     "Say in Vietnamese: Thursday, we will go to a swimming pool.",
     [
      "Vào thứ Năm, chúng tôi sẽ đi đến một bể bơi.",
      "Vào thứ Năm chúng tôi sẽ đi đến một bể bơi."
     ]
    ],
    [
     "Say in Vietnamese: Tom will try to attend this afternoon's meeting.",
     [
      "Tom sẽ cố gắng tham dự buổi họp chiều nay."
     ]
    ],
    [
     "Say in Vietnamese: I'll make sure it doesn't happen again.",
     [
      "Tôi sẽ đảm bảo chuyện này không xảy ra lần nữa."
     ]
    ],
    [
     "Say in Vietnamese: I will check out at 6 tomorrow morning.",
     [
      "Tôi sẽ trả phòng vào 6 giờ sáng ngày mai."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ở khách sạn",
   "lines": [
    [
     "A",
     "Chào anh, anh định ở đây trong bao lâu ạ?",
     "Hello, how long are you planning to stay here?"
    ],
    [
     "B",
     "Tôi định ở một đêm thôi.",
     "I plan to stay just one night."
    ],
    [
     "A",
     "Vâng. Anh sẽ trả phòng lúc mấy giờ ạ?",
     "Certainly. What time will you check out?"
    ],
    [
     "B",
     "Tôi sẽ trả phòng vào 6 giờ sáng ngày mai.",
     "I will check out at 6 tomorrow morning."
    ],
    [
     "A",
     "Chiều nay anh định làm gì ạ?",
     "What are you planning to do this afternoon?"
    ],
    [
     "B",
     "Tôi sẽ cố gắng tham dự một buổi họp.",
     "I'll try to attend a meeting."
    ],
    [
     "A",
     "Vâng, tôi sẽ đảm bảo phòng của anh sẵn sàng.",
     "Certainly, I'll make sure your room is ready."
    ]
   ],
   "qs": [
    {
     "q": "When will the guest check out?",
     "a": [
      "At 6 tomorrow morning",
      "6 a.m. tomorrow",
      "Tomorrow at 6"
     ]
    },
    {
     "q": "What will the guest try to do this afternoon?",
     "a": [
      "Attend a meeting",
      "Go to a meeting"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Bạn đã bao giờ … chưa? Experiences and results",
  "goal": "Ask and answer about life experiences and describe changes whose results are still felt.",
  "can": [
   "Ask about experience with đã bao giờ … chưa?",
   "Talk about past experience with đã từng",
   "State a result that holds now with đã + verb of change"
  ],
  "words": [
   [
    "bao giờ",
    "ever (in questions)",
    "adv"
   ],
   [
    "từng",
    "to have once (done), ever",
    "adv"
   ],
   [
    "tham gia",
    "to take part in",
    "v"
   ],
   [
    "lễ hội",
    "festival",
    "n"
   ],
   [
    "nhìn thấy",
    "to see",
    "v"
   ],
   [
    "ti vi",
    "television, TV",
    "n"
   ],
   [
    "thay đổi",
    "to change",
    "v"
   ],
   [
    "kết thúc",
    "to end",
    "v"
   ],
   [
    "bắt đầu",
    "to begin, to start",
    "v"
   ],
   [
    "bộ phim",
    "film",
    "n"
   ],
   [
    "chiến tranh",
    "war",
    "n"
   ],
   [
    "tai nạn giao thông",
    "traffic accident",
    "n"
   ],
   [
    "trải qua",
    "to go through, to experience",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: đã bao giờ … chưa, từng",
   "summary": "Ask about experience with đã bao giờ … chưa?: Bạn đã bao giờ liên quan đến một vụ tai nạn giao thông chưa? (Have you ever been involved in a traffic accident?)",
   "body": [
    "To ask \"have you ever…?\", put **đã bao giờ** before the verb and **chưa** at the end: **Bạn đã bao giờ liên quan đến một vụ tai nạn giao thông chưa?** (Have you ever been involved in a traffic accident?) Like other yes/no questions in Vietnamese, the question is marked by a particle at the end, here **chưa** (or not yet).",
    "**từng**, usually after **đã**, marks something you have experienced at some time: **Lễ hội này là một trong những lễ hội tốt nhất mà tôi đã từng tham gia.** (This festival is one of the best festivals I've ever been to.) It can also stand alone after the subject: **Trước đây, chúng tôi từng trải qua những khoảng thời gian khó khăn hơn thế này.** (We've been through tougher times than this before.)",
    "With verbs of change, **đã** presents the result as true now: **Thế giới đã thay đổi.** (The world has changed.) **Chiến tranh đã kết thúc.** (The war has ended.) **Bộ phim đã bắt đầu.** (The film's started.) English needs a perfect tense here; Vietnamese only needs **đã**.",
    "For something that has not happened for a long time, combine **đã rất lâu rồi** with **chưa**: **Tom nói rằng đã rất lâu rồi anh ấy chưa nhìn thấy Mary.** (Tom said he hasn't seen Mary in a long time.)"
   ],
   "ex": [
    [
     "Bạn đã bao giờ liên quan đến một vụ tai nạn giao thông chưa?",
     "Have you ever been involved in a traffic accident?"
    ],
    [
     "Lễ hội này là một trong những lễ hội tốt nhất mà tôi đã từng tham gia.",
     "This festival is one of the best festivals I've ever been to."
    ],
    [
     "Tôi đã nhìn thấy bạn trên ti vi.",
     "I've seen you on TV."
    ],
    [
     "Thế giới đã thay đổi.",
     "The world has changed."
    ],
    [
     "Tom nói rằng đã rất lâu rồi anh ấy chưa nhìn thấy Mary.",
     "Tom said he hasn't seen Mary in a long time."
    ],
    [
     "Trước đây, chúng tôi từng trải qua những khoảng thời gian khó khăn hơn thế này.",
     "We've been through tougher times than this before."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Have you ever been involved in a traffic accident?",
     [
      "Bạn đã bao giờ liên quan đến một vụ tai nạn giao thông chưa?"
     ]
    ],
    [
     "Say in Vietnamese: I've seen you on TV.",
     [
      "Tôi đã nhìn thấy bạn trên ti vi."
     ]
    ],
    [
     "Say in Vietnamese: The war has ended.",
     [
      "Chiến tranh đã kết thúc."
     ]
    ],
    [
     "Say in Vietnamese: The film's started.",
     [
      "Bộ phim đã bắt đầu."
     ]
    ],
    [
     "Say in Vietnamese: The world has changed.",
     [
      "Thế giới đã thay đổi."
     ]
    ],
    [
     "Say in Vietnamese: We've been through tougher times than this before.",
     [
      "Trước đây, chúng tôi từng trải qua những khoảng thời gian khó khăn hơn thế này."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bạn đã bao giờ tham gia lễ hội này chưa?",
   "lines": [
    [
     "A",
     "Bạn đã bao giờ tham gia lễ hội này chưa?",
     "Have you ever taken part in this festival?"
    ],
    [
     "B",
     "Rồi. Tôi đã từng tham gia hai lần.",
     "Yes. I've taken part twice."
    ],
    [
     "A",
     "Bạn thấy thế nào?",
     "What did you think of it?"
    ],
    [
     "B",
     "Đây là một trong những lễ hội tốt nhất mà tôi đã từng tham gia.",
     "It's one of the best festivals I've ever been to."
    ],
    [
     "A",
     "Tôi thì chưa bao giờ tham gia.",
     "I've never taken part."
    ],
    [
     "B",
     "Vậy năm nay bạn nên đi với tôi!",
     "Then you should come with me this year!"
    ],
    [
     "A",
     "Tôi đã nhìn thấy nó trên ti vi rồi, nhưng tôi muốn đi.",
     "I've already seen it on TV, but I want to go."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B taken part in the festival?",
     "a": [
      "Twice",
      "Two times"
     ]
    },
    {
     "q": "Where has A seen the festival?",
     "a": [
      "On TV",
      "On television"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Để …: purpose and cause",
  "goal": "Say what something is for with để and what caused something with do.",
  "can": [
   "Express purpose with để + verb, before or after the main clause",
   "Use dùng … để … for what you use something for",
   "Give a cause with do + noun phrase or clause"
  ],
  "words": [
   [
    "để",
    "in order to, so that",
    "conj"
   ],
   [
    "đăng ký",
    "to register",
    "v"
   ],
   [
    "nháy",
    "to click",
    "v"
   ],
   [
    "dùng",
    "to use",
    "v"
   ],
   [
    "chiếc cốc",
    "cup",
    "n"
   ],
   [
    "tiền thừa kế",
    "inheritance (money)",
    "n"
   ],
   [
    "tận dụng",
    "to make use of",
    "v"
   ],
   [
    "cải thiện",
    "to improve",
    "v"
   ],
   [
    "cơ hội",
    "opportunity, chance",
    "n"
   ],
   [
    "do",
    "because of, due to",
    "conj"
   ],
   [
    "nắng nóng",
    "heat (hot sunny weather)",
    "n"
   ],
   [
    "gay gắt",
    "intense, harsh",
    "adj"
   ],
   [
    "lao lực",
    "overwork",
    "n"
   ]
  ],
  "grammar": {
   "title": "Purpose with để and cause with do",
   "summary": "Put để before a verb to say what something is for: Để đăng ký, nháy vào đây. (To register, click here.)",
   "body": [
    "**để** + verb phrase means \"in order to\". It normally follows the main action: **Tôi luôn dùng cùng một chiếc cốc để uống cà phê.** (I always drink my coffee from the same cup, literally: I always use the same cup to drink coffee.) The frame **dùng X để Y** (use X to do Y) is very common: **Tôi đã dùng tiền thừa kế của ông tôi để mua một ngôi nhà.** (I bought a house with the money I inherited from my grandfather.)",
    "In instructions the purpose often comes first, followed by a comma: **Để đăng ký, nháy vào đây.** (To register, click here.)",
    "**để** can also introduce a purpose with its own subject, often with **có thể**: **Jimmy cố thuyết phục bố mẹ để anh có thể đi vòng quanh đất nước với bạn.** (Jimmy tried to persuade his parents so that he could travel around the country with his friends.) And after **tận dụng** (make use of): **Anh ấy đã tận dụng cơ hội này để cải thiện tiếng Anh của mình.**",
    "A cause looks backwards, not forwards. **do** + noun phrase gives the reason after the main clause: **Chúng tôi không thể chơi ở bên ngoài do nắng nóng gay gắt.** (We couldn't play outdoors because of the intense heat.) **do** can also open the sentence with a whole clause: **Do tôi bị bệnh trong một tuần…** (Since I was sick for a week…). With a noun, **vì** works the same way: **Bố Tom mất vì lao lực 5 năm về trước.** (Tom's father died from overwork five years ago.)"
   ],
   "ex": [
    [
     "Để đăng ký, nháy vào đây.",
     "To register, click here."
    ],
    [
     "Tôi luôn dùng cùng một chiếc cốc để uống cà phê.",
     "I always drink my coffee from the same cup."
    ],
    [
     "Tôi đã dùng tiền thừa kế của ông tôi để mua một ngôi nhà.",
     "I bought a house with the money that I inherited from my grandfather."
    ],
    [
     "Anh ấy đã tận dụng cơ hội này để cải thiện tiếng Anh của mình.",
     "He made use of the opportunity to improve his English."
    ],
    [
     "Chúng tôi không thể chơi ở bên ngoài do nắng nóng gay gắt.",
     "We couldn't play outdoors because of the intense heat."
    ],
    [
     "Bố Tom mất vì lao lực 5 năm về trước.",
     "Tom's father died from overwork five years ago."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: To register, click here.",
     [
      "Để đăng ký, nháy vào đây."
     ]
    ],
    [
     "Say in Vietnamese: I always drink my coffee from the same cup.",
     [
      "Tôi luôn dùng cùng một chiếc cốc để uống cà phê."
     ]
    ],
    [
     "Say in Vietnamese: We couldn't play outdoors because of the intense heat.",
     [
      "Chúng tôi không thể chơi ở bên ngoài do nắng nóng gay gắt."
     ]
    ],
    [
     "Say in Vietnamese: He made use of the opportunity to improve his English.",
     [
      "Anh ấy đã tận dụng cơ hội này để cải thiện tiếng Anh của mình."
     ]
    ],
    [
     "Say in Vietnamese: I bought a house with the money that I inherited from my grandfather.",
     [
      "Tôi đã dùng tiền thừa kế của ông tôi để mua một ngôi nhà."
     ]
    ]
   ],
   "mistake": [
    "Do đăng ký, nháy vào đây.",
    "Để đăng ký, nháy vào đây.",
    "A goal (in order to) takes để; do gives a cause that already exists, not an aim."
   ]
  },
  "dialogue": {
   "title": "Lớp tiếng Anh",
   "lines": [
    [
     "A",
     "Sao bạn học tiếng Anh nhiều thế?",
     "Why do you study English so much?"
    ],
    [
     "B",
     "Tôi học để có thể làm việc ở nước ngoài.",
     "I study so that I can work abroad."
    ],
    [
     "A",
     "Hôm qua sao bạn không đến lớp?",
     "Why didn't you come to class yesterday?"
    ],
    [
     "B",
     "Tôi không đến lớp do bị bệnh.",
     "I didn't come to class because I was ill."
    ],
    [
     "A",
     "Để đăng ký lớp mới, bạn nháy vào đây nhé.",
     "To register for the new class, click here."
    ],
    [
     "B",
     "Cảm ơn! Tôi sẽ tận dụng cơ hội này để cải thiện tiếng Anh của mình.",
     "Thanks! I'll make use of this opportunity to improve my English."
    ]
   ],
   "qs": [
    {
     "q": "Why does B study English?",
     "a": [
      "To work abroad",
      "So B can work abroad"
     ]
    },
    {
     "q": "Why did B miss class?",
     "a": [
      "B was ill",
      "Illness",
      "Because B was sick"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Nếu … thì đã không …: unreal conditions and wishes",
  "goal": "Talk about things that did not happen, imagine different outcomes and express wishes.",
  "can": [
   "Describe an unreal past with nếu … thì … đã không …",
   "Give advice with nếu tôi là bạn",
   "Express wishes with ước gì and hopes with mong"
  ],
  "words": [
   [
    "ước gì",
    "if only, I wish",
    "phrase"
   ],
   [
    "trẻ lại",
    "to be young again",
    "v"
   ],
   [
    "ăn sáng",
    "to eat breakfast",
    "v"
   ],
   [
    "đói",
    "hungry",
    "adj"
   ],
   [
    "tai họa",
    "disaster",
    "n"
   ],
   [
    "ở nhà",
    "to stay at home, at home",
    "phrase"
   ],
   [
    "hồi sáng này",
    "this morning (already past)",
    "phrase"
   ],
   [
    "trả lời",
    "to answer",
    "v"
   ],
   [
    "chấp nhận",
    "to accept",
    "v"
   ],
   [
    "lời đề nghị",
    "offer, proposal",
    "n"
   ],
   [
    "hiểu ý",
    "to see what someone means",
    "v"
   ],
   [
    "mong",
    "to hope",
    "v"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes: nếu … thì đã không …, ước gì",
   "summary": "An unreal past condition puts đã in the result: Nếu ngày hôm đó anh ta ở nhà, thì anh ta đã không phải gặp tai họa. (If he had stayed at home that day, he would not have met with disaster.)",
   "body": [
    "At B1 you used **nếu … thì** for real possibilities. Vietnamese verbs do not change to show that a condition is unreal, so the meaning comes from a past time phrase in the condition and **đã** (often **đã không**) in the result: **Nếu ngày hôm đó anh ta ở nhà, thì anh ta đã không phải gặp tai họa.** (If he had stayed at home that day, he would not have met with disaster.) Everyone knows he did not stay at home, so the sentence is about what did not happen.",
    "For a past condition with a present result, add a time word for now: **Nếu tôi có ăn sáng hồi sáng này, giờ thì tôi đã không đói.** (If I had eaten breakfast this morning, I would not be hungry now.) **hồi sáng này** points to a past moment and **giờ thì** to the present result. The **có** before **ăn** stresses whether the action really took place.",
    "Advice is often framed as an unreal condition with **nếu tôi là bạn** and **sẽ**: **Tôi sẽ hỏi anh ấy nếu tôi là bạn.** (If I were you, I'd ask him.) The condition may follow the main clause.",
    "For a wish that is unlikely or impossible, use **ước gì** + clause: **Tôi ước gì mình trẻ lại.** (I wish I was young again.) **Ước gì tôi biết Tom đang nghĩ gì.** (I wish I knew what Tom was thinking.) For a hope that may come true, use **mong**: **Tôi mong trời sẽ mưa.** (I wish it would rain.)"
   ],
   "ex": [
    [
     "Nếu ngày hôm đó anh ta ở nhà, thì anh ta đã không phải gặp tai họa.",
     "If he had stayed at home that day, he would not have met with disaster."
    ],
    [
     "Nếu tôi có ăn sáng hồi sáng này, giờ thì tôi đã không đói.",
     "If I had eaten breakfast this morning, I would not be hungry now."
    ],
    [
     "Tôi sẽ hỏi anh ấy nếu tôi là bạn.",
     "If I were you, I'd ask him."
    ],
    [
     "Tôi ước gì mình trẻ lại.",
     "I wish I was young again."
    ],
    [
     "Tôi ước gì tôi có thể trả lời được điều đó.",
     "I wish I could answer that."
    ],
    [
     "Tôi mong trời sẽ mưa.",
     "I wish it would rain."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: If I were you, I'd ask him.",
     [
      "Tôi sẽ hỏi anh ấy nếu tôi là bạn."
     ]
    ],
    [
     "Say in Vietnamese: I wish I was young again.",
     [
      "Tôi ước gì mình trẻ lại."
     ]
    ],
    [
     "Say in Vietnamese: I wish I could answer that.",
     [
      "Tôi ước gì tôi có thể trả lời được điều đó."
     ]
    ],
    [
     "Say in Vietnamese: If I had eaten breakfast this morning, I would not be hungry now.",
     [
      "Nếu tôi có ăn sáng hồi sáng này, giờ thì tôi đã không đói."
     ]
    ],
    [
     "Say in Vietnamese: If he had stayed at home that day, he would not have met with disaster.",
     [
      "Nếu ngày hôm đó anh ta ở nhà, thì anh ta đã không phải gặp tai họa."
     ]
    ],
    [
     "Say in Vietnamese: If only it would stop raining!",
     [
      "Ước gì trời tạnh mưa!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lời đề nghị",
   "lines": [
    [
     "A",
     "Bạn đã trả lời lời đề nghị của công ty chưa?",
     "Have you answered the company's offer yet?"
    ],
    [
     "B",
     "Rồi. Tôi đã không chấp nhận.",
     "Yes. I didn't accept it."
    ],
    [
     "A",
     "Tại sao? Tôi sẽ chấp nhận nếu tôi là bạn.",
     "Why? I'd accept if I were you."
    ],
    [
     "B",
     "Tôi hiểu ý bạn, nhưng tôi không thể chấp nhận lời đề nghị đó.",
     "I see what you mean, but I can't accept that offer."
    ],
    [
     "A",
     "Nếu bạn chấp nhận, giờ thì bạn đã có một công việc mới.",
     "If you had accepted, you would have a new job now."
    ],
    [
     "B",
     "Ước gì tôi biết điều gì là đúng.",
     "If only I knew what was right."
    ],
    [
     "A",
     "Có lẽ nó không tệ đến thế đâu.",
     "Maybe it's not that bad."
    ]
   ],
   "qs": [
    {
     "q": "Did B accept the offer?",
     "a": [
      "No",
      "B did not accept it"
     ]
    },
    {
     "q": "What would A do in B's place?",
     "a": [
      "Accept the offer",
      "Accept it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a decision you regret or a wish you have. Say what would be different now if things had gone another way, and what you wish for.",
   "sub": "A good answer uses nếu … thì … đã (không) … for an unreal past, giờ thì for the present result, and ước gì for a wish.",
   "use": [
    "ước gì",
    "chấp nhận",
    "lời đề nghị"
   ],
   "model": [
    "Năm ngoái, một công ty ở thành phố khác đã gửi cho tôi một lời đề nghị. Lương rất tốt, nhưng tôi không quen ai ở đó, nên tôi đã không chấp nhận. Nếu tôi chấp nhận, giờ thì tôi đã có một công việc mới và đã không phải làm việc đến khuya mỗi ngày. Bố mẹ khuyên tôi nên đi. Tôi hiểu ý của bố mẹ tôi, nhưng lúc đó tôi đã sợ. Ước gì tôi đã trả lời khác. Ước gì họ gọi cho tôi một lần nữa!",
    "It contrasts what happened with an unreal alternative and ends with two wishes, one about the past and one about now."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Khiến, bắt, để: causing, making and letting",
  "goal": "Say what causes something, who makes someone do something and who lets it happen.",
  "can": [
   "Express cause and effect with khiến and làm",
   "Force or allow with bắt … phải and để / cho phép",
   "Forbid letting with đừng để"
  ],
  "words": [
   [
    "khiến",
    "to cause, to make (happen)",
    "v"
   ],
   [
    "bắt",
    "to force, to make (someone do)",
    "v"
   ],
   [
    "cho phép",
    "to allow, to permit",
    "v"
   ],
   [
    "sương mù",
    "fog",
    "n"
   ],
   [
    "phía trước",
    "ahead, in front",
    "n"
   ],
   [
    "hoàn tất",
    "to finish, to complete",
    "v"
   ],
   [
    "thuyết phục",
    "to persuade",
    "v"
   ],
   [
    "góp phần",
    "to contribute",
    "v"
   ],
   [
    "thúc đẩy",
    "to promote, to drive forward",
    "v"
   ],
   [
    "xói mòn",
    "to erode",
    "v"
   ],
   [
    "vai trò",
    "role",
    "n"
   ],
   [
    "phát triển",
    "development; to develop",
    "n"
   ],
   [
    "khí hậu",
    "climate",
    "n"
   ]
  ],
  "grammar": {
   "title": "Causatives: khiến, làm, bắt, để, cho phép",
   "summary": "khiến links a cause to its effect: Thời tiết sương mù khiến khó mà nhìn thấy phía trước. (Foggy weather makes it hard to see ahead.)",
   "body": [
    "**khiến** means \"to cause, to make (happen)\". The cause is the subject and the effect follows: **Thời tiết sương mù khiến khó mà nhìn thấy phía trước.** (Foggy weather makes it hard to see ahead.) It can take a person before the effect: **Một so sánh về dân số có thể khiến nhiều người ngạc nhiên.** (A comparison of population may surprise many people.)",
    "**bắt** + person + (**phải**) + verb means to force someone: **Tôi đã bắt anh ấy phải mở cửa.** (I made him open the door.) **phải** underlines the obligation.",
    "**để** + person + verb means to let: **Để anh ấy làm đi.** (Let him do it.) **Để tôi hoàn tất.** (Let me finish.) Negative: **Đừng để anh ta đánh cô ấy.** (Don't let him hit her.) In formal writing, permission by an authority is **cho phép**: **Đức cho phép mang hai quốc tịch kể từ năm 2024.** (Germany allows double citizenship since 2024.)",
    "In formal and news writing, **làm** + verb and **góp phần** carry the effect of one thing on another: **Những tranh cãi ngoại giao trong khu vực tiếp tục làm xói mòn quan hệ giữa Armenia và Azerbaijan.** (Diplomatic arguments continue to mar relations between Armenia and Azerbaijan.) **Bản chất quân sự của đế chế La Mã góp phần thúc đẩy thêm sự phát triển của những tiến bộ về y khoa.** (The militaristic nature of the Roman empire aided the development of medical advances.)"
   ],
   "ex": [
    [
     "Thời tiết sương mù khiến khó mà nhìn thấy phía trước.",
     "Foggy weather makes it hard to see ahead."
    ],
    [
     "Tôi đã bắt anh ấy phải mở cửa.",
     "I made him open the door."
    ],
    [
     "Để tôi hoàn tất.",
     "Let me finish."
    ],
    [
     "Đừng để anh ta đánh cô ấy.",
     "Don't let him hit her."
    ],
    [
     "Đức cho phép mang hai quốc tịch kể từ năm 2024.",
     "Germany allows double citizenship since 2024."
    ],
    [
     "Những tranh cãi ngoại giao trong khu vực tiếp tục làm xói mòn quan hệ giữa Armenia và Azerbaijan.",
     "Diplomatic arguments over the region continue to mar relations between Armenia and Azerbaijan."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: Let me finish.",
     [
      "Để tôi hoàn tất."
     ]
    ],
    [
     "Say in Vietnamese: I made him open the door.",
     [
      "Tôi đã bắt anh ấy phải mở cửa."
     ]
    ],
    [
     "Say in Vietnamese: Foggy weather makes it hard to see ahead.",
     [
      "Thời tiết sương mù khiến khó mà nhìn thấy phía trước."
     ]
    ],
    [
     "Say in Vietnamese: Let him do it.",
     [
      "Để anh ấy làm đi."
     ]
    ],
    [
     "Say in Vietnamese: Germany allows double citizenship since 2024.",
     [
      "Đức cho phép mang hai quốc tịch kể từ năm 2024."
     ]
    ],
    [
     "Say in Vietnamese: Don't let him hit her.",
     [
      "Đừng để anh ta đánh cô ấy."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Đi làm trong sương mù",
   "lines": [
    [
     "A",
     "Sao hôm nay anh đến muộn?",
     "Why did you arrive late today?"
    ],
    [
     "B",
     "Thời tiết sương mù khiến khó mà nhìn thấy phía trước.",
     "The foggy weather made it hard to see ahead."
    ],
    [
     "A",
     "Sếp có bắt anh phải làm thêm không?",
     "Is the boss making you work extra?"
    ],
    [
     "B",
     "Không, sếp cho phép tôi về lúc năm giờ.",
     "No, the boss is allowing me to leave at five."
    ],
    [
     "A",
     "Để tôi giúp anh nhé.",
     "Let me help you."
    ],
    [
     "B",
     "Cảm ơn, nhưng để tôi hoàn tất một mình.",
     "Thanks, but let me finish on my own."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "Fog",
      "Because of the fog",
      "The foggy weather"
     ]
    },
    {
     "q": "When may B leave?",
     "a": [
      "At five",
      "Five o'clock"
     ]
    }
   ]
  },
  "text": {
   "title": "Dầu mỏ và khí hậu",
   "kind": "Opinion",
   "paras": [
    [
     "Dầu mỏ đã đóng một vai trò quan trọng trong sự phát triển của nền văn minh. Nhưng dầu mỏ cũng góp phần làm biến đổi khí hậu.",
     "Oil has played an important part in the progress of civilization. But oil has also contributed to changing the climate."
    ],
    [
     "Biến đổi khí hậu khiến thời tiết khắc nghiệt hơn. Nắng nóng gay gắt khiến trẻ em không thể chơi ở bên ngoài.",
     "Climate change makes the weather more extreme. Intense heat means children cannot play outdoors."
    ],
    [
     "Thế giới cần phải đoàn kết đối phó với vấn đề biến đổi khí hậu. Chúng ta không nên để vấn đề này cho con cháu.",
     "The whole world needs to tackle the problem of climate change together. We should not leave this problem to our children and grandchildren."
    ]
   ],
   "qs": [
    {
     "q": "What role has oil played, according to the text?",
     "a": [
      "An important part in the progress of civilization",
      "An important role in civilization"
     ]
    },
    {
     "q": "What does the writer say the world must do?",
     "a": [
      "Unite to tackle climate change",
      "Tackle climate change together"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Theo ghi nhận: the language of news reports",
  "goal": "Read and write news Vietnamese: sourced statements, hedged figures, end-placed attribution and agentless được.",
  "can": [
   "Open a report with theo + source and hedge figures with ước tính and khoảng",
   "Attribute a quotation with a full title and cho biết at the end",
   "Report official findings with được xác nhận and được xác định"
  ],
  "words": [
   [
    "theo ghi nhận",
    "according to reports",
    "phrase"
   ],
   [
    "ước tính",
    "to estimate",
    "v"
   ],
   [
    "biểu tình",
    "to demonstrate, to protest",
    "v"
   ],
   [
    "xác nhận",
    "to confirm",
    "v"
   ],
   [
    "xác định",
    "to locate, to determine",
    "v"
   ],
   [
    "hiện trường",
    "the scene (of an incident)",
    "n"
   ],
   [
    "cho biết",
    "to state, to say (in reports)",
    "v"
   ],
   [
    "đồng tác giả",
    "co-author",
    "n"
   ],
   [
    "trường hợp",
    "case, instance",
    "n"
   ],
   [
    "tổng cộng",
    "in total",
    "adv"
   ],
   [
    "nhà nghiên cứu",
    "researcher",
    "n"
   ],
   [
    "cảnh sát",
    "police",
    "n"
   ]
  ],
  "grammar": {
   "title": "News style: attribution, estimates and agentless được",
   "summary": "News Vietnamese names its source and hedges its figures: Ở Berlin, cảnh sát ước tính có khoảng 6.500 người biểu tình. (In Berlin, police estimated 6,500 protestors.)",
   "body": [
    "A report signals that the journalist is passing on information, not vouching for it, by opening with **theo** + source: **Theo ghi nhận, đã có khoảng 60 trường hợp thiết bị nghe nhạc cầm tay iPod gặp phải hiện tượng quá nóng, gây ra tổng cộng sáu vụ cháy và làm bốn người bị bỏng nhẹ.** (Around 60 cases of iPods overheating have been reported, causing a total of six fires and leaving four people with minor burns.) Note the chain of results with **gây ra** and **làm**, and the totalling **tổng cộng**.",
    "Figures from authorities are hedged twice, with the verb **ước tính** and with **khoảng**, and the place usually comes first: **Ở Berlin, cảnh sát ước tính có khoảng 6.500 người biểu tình.**",
    "A direct quotation comes first; the speaker follows with a full title, and **cho biết** closes the sentence: **\"Điều này có nghĩa là mọi thứ phải được đưa trở lại,\" nhà nghiên cứu thuộc Rift Valley Research Service tại Ethiopia và một đồng tác giả của nghiên cứu Berhane Asfaw cho biết.** In conversation you would say **nói**; **cho biết** is the neutral reporting verb of the press. Formal **tại** replaces **ở** for places.",
    "Official findings are reported with **được** + verb and no agent: **Chủng cúm gia cầm gây tử vong cho người, H5N1, được xác nhận đã nhiễm vào một con vịt hoang đã chết…** and **Địa điểm vụ rơi được xác định hôm nay…** Unlike the everyday **được** for good news (B2), this **được** is neutral: it simply hides who confirmed or located something.",
    "Later developments are chained with **sau đó** after the subject and closed with formal **tại đây** (there): **Nhiếp ảnh gia này sau đó được chuyển đến Trung tâm y tế Ronald Reagan UCLA và qua đời tại đây.**"
   ],
   "ex": [
    [
     "Ở Berlin, cảnh sát ước tính có khoảng 6.500 người biểu tình.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "Theo ghi nhận, đã có khoảng 60 trường hợp thiết bị nghe nhạc cầm tay iPod gặp phải hiện tượng quá nóng, gây ra tổng cộng sáu vụ cháy và làm bốn người bị bỏng nhẹ.",
     "Around 60 cases of malfunctioning iPods overheating have been reported, causing a total of six fires and leaving four people with minor burns."
    ],
    [
     "Địa điểm vụ rơi được xác định hôm nay và khó tiếp cận đến mức hai cảnh sát viên được thả xuống rừng để đi bộ tới hiện trường để tìm người còn sống.",
     "The crash site was located today and is so inaccessible that two policemen were dropped into the jungle in order to hike to the scene and seek survivors."
    ],
    [
     "Nhiếp ảnh gia này sau đó được chuyển đến Trung tâm y tế Ronald Reagan UCLA và qua đời tại đây.",
     "The photographer was transported to Ronald Reagan UCLA Medical Center, where he subsequently died."
    ],
    [
     "\"Điều này có nghĩa là mọi thứ phải được đưa trở lại,\" nhà nghiên cứu thuộc Rift Valley Research Service tại Ethiopia và một đồng tác giả của nghiên cứu Berhane Asfaw cho biết.",
     "\"That means everything has to be put back,\" said researcher at the Rift Valley Research Service in Ethiopia and a co-author of the study, Berhane Asfaw."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese, in news style: In Berlin, police estimated 6,500 protestors.",
     [
      "Ở Berlin, cảnh sát ước tính có khoảng 6.500 người biểu tình."
     ]
    ],
    [
     "Say in Vietnamese: The photographer was transported to Ronald Reagan UCLA Medical Center, where he subsequently died.",
     [
      "Nhiếp ảnh gia này sau đó được chuyển đến Trung tâm y tế Ronald Reagan UCLA và qua đời tại đây."
     ]
    ],
    [
     "Say in Vietnamese: The crash site was located today and is so inaccessible that two policemen were dropped into the jungle in order to hike to the scene and seek survivors.",
     [
      "Địa điểm vụ rơi được xác định hôm nay và khó tiếp cận đến mức hai cảnh sát viên được thả xuống rừng để đi bộ tới hiện trường để tìm người còn sống."
     ]
    ],
    [
     "Say in Vietnamese: Around 60 cases of malfunctioning iPods overheating have been reported, causing a total of six fires and leaving four people with minor burns.",
     [
      "Theo ghi nhận, đã có khoảng 60 trường hợp thiết bị nghe nhạc cầm tay iPod gặp phải hiện tượng quá nóng, gây ra tổng cộng sáu vụ cháy và làm bốn người bị bỏng nhẹ."
     ]
    ],
    [
     "Say in Vietnamese: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "Ông Costello nói rằng khi việc phát điện bằng năng lượng nguyên tử trở nên khả thi về mặt kinh tế, Australia nên theo đuổi việc sử dụng năng lượng này."
     ]
    ]
   ],
   "mistake": [
    "Cảnh sát nghĩ là có 6.500 người biểu tình ở Berlin.",
    "Ở Berlin, cảnh sát ước tính có khoảng 6.500 người biểu tình.",
    "A report gives an official figure as an estimate with ước tính and khoảng and opens with the place; nghĩ là is conversational and makes the figure sound like a private guess."
   ]
  },
  "dialogue": {
   "title": "Ở phòng tin tức",
   "lines": [
    [
     "A",
     "Chúng ta có tin gì từ Berlin?",
     "What news do we have from Berlin?"
    ],
    [
     "B",
     "Cảnh sát ước tính có khoảng 6.500 người biểu tình.",
     "The police estimate there are about 6,500 protestors."
    ],
    [
     "A",
     "Tin này đã được xác nhận chưa?",
     "Has this been confirmed?"
    ],
    [
     "B",
     "Rồi, cảnh sát đã xác nhận hôm nay.",
     "Yes, the police confirmed it today."
    ],
    [
     "A",
     "Vậy hãy viết: Ở Berlin, cảnh sát ước tính có khoảng 6.500 người biểu tình.",
     "Then write: In Berlin, police estimated 6,500 protestors."
    ],
    [
     "B",
     "Còn câu nói của nhà nghiên cứu thì sao?",
     "And what about the researcher's quotation?"
    ],
    [
     "A",
     "Đặt câu nói trước, sau đó là tên của ông ấy và cho biết ở cuối.",
     "Put the quotation first, then his name, and cho biết at the end."
    ]
   ],
   "qs": [
    {
     "q": "How many protestors did the police estimate?",
     "a": [
      "About 6,500",
      "6,500"
     ]
    },
    {
     "q": "Where should the quotation go?",
     "a": [
      "First",
      "At the start",
      "Before the name"
     ]
    }
   ]
  },
  "text": {
   "title": "Tin vắn",
   "kind": "Article",
   "paras": [
    [
     "Theo ghi nhận, đã có khoảng 60 trường hợp thiết bị nghe nhạc cầm tay iPod gặp phải hiện tượng quá nóng, gây ra tổng cộng sáu vụ cháy và làm bốn người bị bỏng nhẹ.",
     "Around 60 cases of malfunctioning iPods overheating have been reported, causing a total of six fires and leaving four people with minor burns."
    ],
    [
     "Chủng cúm gia cầm gây tử vong cho người, H5N1, được xác nhận đã nhiễm vào một con vịt hoang đã chết, được phát hiện vào thứ Hai ở vùng đầm lầy gần Lyon, miền đông nước Pháp.",
     "The strain of bird flu lethal to humans, H5N1, has been confirmed to have infected a dead wild duck, found on Monday, in marshland near Lyon in the east of France."
    ],
    [
     "Địa điểm vụ rơi được xác định hôm nay và khó tiếp cận đến mức hai cảnh sát viên được thả xuống rừng để đi bộ tới hiện trường để tìm người còn sống.",
     "The crash site was located today and is so inaccessible that two policemen were dropped into the jungle in order to hike to the scene and seek survivors."
    ]
   ],
   "qs": [
    {
     "q": "How many fires did the overheating iPods cause?",
     "a": [
      "Six",
      "Six fires"
     ]
    },
    {
     "q": "Where was the dead wild duck found?",
     "a": [
      "In marshland near Lyon",
      "Near Lyon, in eastern France"
     ]
    },
    {
     "q": "Why were two policemen dropped into the jungle?",
     "a": [
      "To hike to the scene and look for survivors",
      "To find survivors"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Văn phong khoa học: defining and classifying",
  "goal": "Read and produce scientific Vietnamese that defines, classifies, models and explains.",
  "can": [
   "Define with là + noun + stacked post-modifiers",
   "Classify with là các ví dụ về and được xem là",
   "Draw consequences with đồng nghĩa với việc and frame by a model with chiếu theo"
  ],
  "words": [
   [
    "hợp chất",
    "compound, substance",
    "n"
   ],
   [
    "nguyên tử",
    "atom",
    "n"
   ],
   [
    "hạt nhân",
    "nucleus",
    "n"
   ],
   [
    "khuynh hướng",
    "tendency",
    "n"
   ],
   [
    "áp suất",
    "pressure",
    "n"
   ],
   [
    "không khí",
    "air",
    "n"
   ],
   [
    "thực thể",
    "entity",
    "n"
   ],
   [
    "quỹ đạo",
    "orbit",
    "n"
   ],
   [
    "hành tinh",
    "planet",
    "n"
   ],
   [
    "bầu khí quyển",
    "atmosphere",
    "n"
   ],
   [
    "kính thiên văn",
    "telescope",
    "n"
   ],
   [
    "vệ tinh",
    "satellite",
    "n"
   ],
   [
    "tên lửa",
    "rocket",
    "n"
   ]
  ],
  "grammar": {
   "title": "Scientific register: definition, classification and consequence",
   "summary": "Science writing defines with là and a long noun phrase: Lốc xoáy là cột không khí có áp suất thấp xoay tròn hút không khí xung quanh vào trong và hướng lên trên. (A tornado is a spinning column of very low-pressure air, which sucks the surrounding air inward and upward.)",
   "body": [
    "A definition is **X là** + noun, and because Vietnamese places modifiers and relative clauses after the noun, the description stacks up to the right: **Lốc xoáy là cột không khí có áp suất thấp xoay tròn hút không khí xung quanh vào trong và hướng lên trên.** Read it as: column, of air, having low pressure, spinning, sucking in the surrounding air. English needs \"which\"; Vietnamese simply continues.",
    "Classification uses **là các ví dụ về** (are examples of) after a list, or **được xem là** (are considered) when the category is a convention: **Protein, chất béo, cacbohidrat, vitamin và nucleic acid là các ví dụ về hợp chất tự nhiên.** and **Củ cải vàng, bí, cà rốt, đậu và khoai lang được xem là các loại rau củ chứa nhiều tinh bột.**",
    "Consequences are stated by turning a clause into a noun with **việc**: **đồng nghĩa với việc** means \"which means that\": **Một số nguyên tử có hạt nhân không ổn định, đồng nghĩa với việc chúng có khuynh hướng vỡ ra với ít hoặc không ảnh hưởng.** (Some atoms have unstable nuclei, which means that they tend to break apart with little or no nudging.)",
    "A model or framework is introduced with **chiếu theo** (according to), parts with **bao gồm** (consisting of), and analogies with **gần giống như** (somewhat like): **Chiếu theo mô hình Bohr giản hóa, đây là một thực thể vô cùng phức tạp bao gồm một hạt nhân có các electron xoay quanh theo quỹ đạo, gần giống như các hành tinh xoay quanh mặt trời.**",
    "Explanations give the cause with **vì** and the means with **bằng**: **Vệ tinh được đưa vào vũ trụ bằng tên lửa. Các nhà khoa học sử dụng kính thiên văn trong không gian vì bầu khí quyển của Trái đất làm biến dạng một số ánh sáng và hình ảnh quan sát của chúng ta.**"
   ],
   "ex": [
    [
     "Lốc xoáy là cột không khí có áp suất thấp xoay tròn hút không khí xung quanh vào trong và hướng lên trên.",
     "A tornado is a spinning column of very low-pressure air, which sucks the surrounding air inward and upward."
    ],
    [
     "Protein, chất béo, cacbohidrat, vitamin và nucleic acid là các ví dụ về hợp chất tự nhiên.",
     "Proteins, fats, carbohydrates, vitamins, and nucleic acids are examples of organic substances."
    ],
    [
     "Một số nguyên tử có hạt nhân không ổn định, đồng nghĩa với việc chúng có khuynh hướng vỡ ra với ít hoặc không ảnh hưởng.",
     "Some atoms have unstable nuclei which means that they tend to break apart with little or no nudging."
    ],
    [
     "Chiếu theo mô hình Bohr giản hóa, đây là một thực thể vô cùng phức tạp bao gồm một hạt nhân có các electron xoay quanh theo quỹ đạo, gần giống như các hành tinh xoay quanh mặt trời - xem Hình 1.1.",
     "It is a very complex entity which consists, according to a simplified Bohr model, of a central nucleus orbited by electrons, somewhat similar to planets orbiting the sun (see Figure 1.1)."
    ],
    [
     "Vệ tinh được đưa vào vũ trụ bằng tên lửa. Các nhà khoa học sử dụng kính thiên văn trong không gian vì bầu khí quyển của Trái đất làm biến dạng một số ánh sáng và hình ảnh quan sát của chúng ta.",
     "The satellite was sent into space by a rocket. Scientists use telescopes in space because the Earth's atmosphere distorts some of our light and view."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: A tornado is a spinning column of very low-pressure air, which sucks the surrounding air inward and upward.",
     [
      "Lốc xoáy là cột không khí có áp suất thấp xoay tròn hút không khí xung quanh vào trong và hướng lên trên."
     ]
    ],
    [
     "Say in Vietnamese: Proteins, fats, carbohydrates, vitamins, and nucleic acids are examples of organic substances.",
     [
      "Protein, chất béo, cacbohidrat, vitamin và nucleic acid là các ví dụ về hợp chất tự nhiên."
     ]
    ],
    [
     "Say in Vietnamese: The satellite was sent into space by a rocket.",
     [
      "Vệ tinh được đưa vào vũ trụ bằng tên lửa."
     ]
    ],
    [
     "Say in Vietnamese: Parsnips, squash, carrots, peas and sweet potatoes are considered starchy vegetables.",
     [
      "Củ cải vàng, bí, cà rốt, đậu và khoai lang được xem là các loại rau củ chứa nhiều tinh bột."
     ]
    ],
    [
     "Say in Vietnamese: Insects were the first animals to take to the air.",
     [
      "Côn trùng là những động vật đầu tiên bay vào không trung."
     ]
    ]
   ],
   "mistake": [
    "Vệ tinh được đưa vào vũ trụ với tên lửa.",
    "Vệ tinh được đưa vào vũ trụ bằng tên lửa.",
    "The means or instrument is introduced with bằng; với means 'with' in the sense of together with, so it does not name the means of launch."
   ]
  },
  "dialogue": {
   "title": "Trong giờ học vật lý",
   "lines": [
    [
     "A",
     "Tại sao các nhà khoa học sử dụng kính thiên văn trong không gian?",
     "Why do scientists use telescopes in space?"
    ],
    [
     "B",
     "Vì bầu khí quyển của Trái đất làm biến dạng một số ánh sáng và hình ảnh quan sát của chúng ta.",
     "Because the Earth's atmosphere distorts some of our light and view."
    ],
    [
     "A",
     "Vệ tinh được đưa vào vũ trụ như thế nào?",
     "How was the satellite sent into space?"
    ],
    [
     "B",
     "Vệ tinh được đưa vào vũ trụ bằng tên lửa.",
     "The satellite was sent into space by a rocket."
    ],
    [
     "A",
     "Còn nguyên tử thì sao? Nguyên tử có ổn định không?",
     "And atoms? Are atoms stable?"
    ],
    [
     "B",
     "Một số nguyên tử có hạt nhân không ổn định, đồng nghĩa với việc chúng có khuynh hướng vỡ ra.",
     "Some atoms have unstable nuclei, which means that they tend to break apart."
    ]
   ],
   "qs": [
    {
     "q": "Why are telescopes put in space?",
     "a": [
      "The atmosphere distorts the light",
      "Because Earth's atmosphere distorts the view"
     ]
    },
    {
     "q": "How was the satellite sent into space?",
     "a": [
      "By a rocket",
      "With a rocket"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Không … mà …: rhetoric, aphorism and reversal",
  "goal": "Recognise and use the rhetorical patterns of Vietnamese aphorisms and speeches: reversal, contrast, restriction and simile.",
  "can": [
   "Build a reversal with không … mà …",
   "Restrict with chỉ … mới … and contrast with lại",
   "Make a simile with tựa như and structure a speech with hơn nữa and đó là lí do tại sao"
  ],
  "words": [
   [
    "bất tử",
    "immortal",
    "adj"
   ],
   [
    "yêu thương",
    "to love, to cherish",
    "v"
   ],
   [
    "im miệng",
    "to keep quiet, to shut up",
    "v"
   ],
   [
    "tựa như",
    "like, resembling",
    "phrase"
   ],
   [
    "tinh hoa",
    "essence, the best part (here: pollen)",
    "n"
   ],
   [
    "trí tuệ",
    "mind, intellect",
    "n"
   ],
   [
    "văn hóa",
    "culture",
    "n"
   ],
   [
    "kéo theo",
    "to bring with it, to raise",
    "v"
   ],
   [
    "già đi",
    "to grow old",
    "v"
   ],
   [
    "dừng",
    "to stop",
    "v"
   ],
   [
    "ngừng",
    "to stop, to cease",
    "v"
   ],
   [
    "tự do",
    "freedom",
    "n"
   ],
   [
    "tách rời",
    "to separate",
    "v"
   ],
   [
    "tôn giáo",
    "religion",
    "n"
   ]
  ],
  "grammar": {
   "title": "Rhetorical patterns: reversal, contrast, chỉ … mới and simile",
   "summary": "A Vietnamese aphorism often turns a phrase around: Chúng ta không dừng chơi vì già đi; mà già đi vì ngừng chơi. (We don't stop playing because we grow old; we grow old because we stop playing.)",
   "body": [
    "Reversal (chiasmus) uses **không … mà …**: the first half denies a cause, and **mà** introduces the correction with the same words in reverse order: **Chúng ta không dừng chơi vì già đi; mà già đi vì ngừng chơi.** Note the stylistic variation **dừng** / **ngừng** (both \"stop\"), which avoids repeating the same word while keeping the mirror image.",
    "Two short sentences can be set against each other, with **lại** marking the unexpected turn in the second: **Con người không bất tử. Những người được yêu thương, lại là bất tử.** (People are mortal. Loved ones, though, are immortal.) The comma after the subject gives the pause a speaker would make.",
    "**chỉ … mới …** restricts a claim to one case only; **mới** stands before the predicate and completes the frame: **Chỉ những câu trả lời kéo theo nhiều câu hỏi khác mới là câu trả lời hay.** (The only useful answers are those that raise new questions.) Numbers can carry the contrast too: **Bạn cần hai năm học cách nói chuyện và bảy mươi năm học cách im miệng.**",
    "A simile uses **tựa như** (literary) or **giống như** (everyday): **Sách vở tựa như bầy ong, đem tinh hoa từ trí tuệ này sang trí tuệ khác.** (Books are the bees that carry pollen from one mind to another.) A definition can also be paradoxical: **Văn hóa là điều gì còn lại sau khi người ta đã quên tất cả những điều người ta đã học.**",
    "In a speech, **Hơn nữa** adds a stronger point and **Đó là lí do tại sao** draws the conclusion for the audience: **Hơn nữa, nền tự do ở Mỹ không tách rời tự do tôn giáo. Đó là lí do tại sao mỗi bang của đất nước chúng tôi đều có một đền thờ Hồi giáo…**"
   ],
   "ex": [
    [
     "Chúng ta không dừng chơi vì già đi; mà già đi vì ngừng chơi.",
     "We don't stop playing because we grow old; we grow old because we stop playing."
    ],
    [
     "Con người không bất tử. Những người được yêu thương, lại là bất tử.",
     "People are mortal. Loved ones, though, are immortal."
    ],
    [
     "Chỉ những câu trả lời kéo theo nhiều câu hỏi khác mới là câu trả lời hay.",
     "The only useful answers are those that raise new questions."
    ],
    [
     "Sách vở tựa như bầy ong, đem tinh hoa từ trí tuệ này sang trí tuệ khác.",
     "Books are the bees that carry pollen from one mind to another."
    ],
    [
     "Bạn cần hai năm học cách nói chuyện và bảy mươi năm học cách im miệng.",
     "You need two years to learn to talk and seventy to learn to shut up."
    ],
    [
     "Văn hóa là điều gì còn lại sau khi người ta đã quên tất cả những điều người ta đã học.",
     "Culture is what remains after one has forgotten all the things one has learned."
    ]
   ],
   "drills": [
    [
     "Say in Vietnamese: We don't stop playing because we grow old; we grow old because we stop playing.",
     [
      "Chúng ta không dừng chơi vì già đi; mà già đi vì ngừng chơi."
     ]
    ],
    [
     "Say in Vietnamese: People are mortal. Loved ones, though, are immortal.",
     [
      "Con người không bất tử. Những người được yêu thương, lại là bất tử."
     ]
    ],
    [
     "Say in Vietnamese: The only useful answers are those that raise new questions.",
     [
      "Chỉ những câu trả lời kéo theo nhiều câu hỏi khác mới là câu trả lời hay."
     ]
    ],
    [
     "Say in Vietnamese: Books are the bees that carry pollen from one mind to another.",
     [
      "Sách vở tựa như bầy ong, đem tinh hoa từ trí tuệ này sang trí tuệ khác."
     ]
    ],
    [
     "Say in Vietnamese: You need two years to learn to talk and seventy to learn to shut up.",
     [
      "Bạn cần hai năm học cách nói chuyện và bảy mươi năm học cách im miệng."
     ]
    ],
    [
     "Say in Vietnamese: Culture is what remains after one has forgotten all the things one has learned.",
     [
      "Văn hóa là điều gì còn lại sau khi người ta đã quên tất cả những điều người ta đã học."
     ]
    ]
   ],
   "mistake": [
    "Chỉ những câu trả lời kéo theo nhiều câu hỏi khác là câu trả lời hay.",
    "Chỉ những câu trả lời kéo theo nhiều câu hỏi khác mới là câu trả lời hay.",
    "chỉ … mới … is a paired frame: mới before the predicate completes the restriction (only these, and no others), and without it the aphorism sounds unfinished."
   ]
  },
  "dialogue": {
   "title": "Câu nói hay",
   "lines": [
    [
     "A",
     "Tôi rất thích câu: Sách vở tựa như bầy ong.",
     "I really like the line: Books are like bees."
    ],
    [
     "B",
     "Vì sao vậy?",
     "Why is that?"
    ],
    [
     "A",
     "Vì sách đem tinh hoa từ trí tuệ này sang trí tuệ khác.",
     "Because books carry pollen from one mind to another."
    ],
    [
     "B",
     "Tôi thì thích câu: Chúng ta không dừng chơi vì già đi; mà già đi vì ngừng chơi.",
     "I prefer the line: We don't stop playing because we grow old; we grow old because we stop playing."
    ],
    [
     "A",
     "Câu đó hay vì nửa sau lặp lại các từ theo thứ tự ngược.",
     "That line works because the second half repeats the words in reverse order."
    ],
    [
     "B",
     "Đúng vậy. Chỉ những câu nói ngắn mới dễ nhớ như thế.",
     "Right. Only short sayings are that easy to remember."
    ]
   ],
   "qs": [
    {
     "q": "What does A compare books to?",
     "a": [
      "Bees",
      "A swarm of bees"
     ]
    },
    {
     "q": "Why does A say B's favourite line works?",
     "a": [
      "The second half repeats the words in reverse order",
      "It reverses the words"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short speech for a school prize-giving on why learning never stops. Use at least one reversal with không … mà …, one chỉ … mới … sentence and one simile with tựa như.",
   "sub": "A strong answer addresses the audience, builds from a paradoxical definition to a reversal, uses chỉ … mới … and tựa như, and ends with a call to the listeners.",
   "use": [
    "tựa như",
    "trí tuệ",
    "văn hóa"
   ],
   "model": [
    "Thưa thầy cô, thưa các bạn, trước hết, tôi xin chúc mừng những bạn được nhận giải thưởng hôm nay. Nhưng giải thưởng không phải là điểm kết thúc mà là một lời nhắc rằng con đường vẫn còn dài. Có người nói văn hóa là điều gì còn lại sau khi người ta đã quên tất cả những điều người ta đã học. Sách vở tựa như bầy ong, đem tinh hoa từ trí tuệ này sang trí tuệ khác. Chỉ những câu trả lời kéo theo nhiều câu hỏi khác mới là câu trả lời hay. Chúng ta không ngừng học vì già đi, mà già đi vì ngừng học. Vì vậy, tối nay, khi về đến nhà, các bạn hãy mở một cuốn sách mới. Đừng bao giờ ngừng học!",
    "It congratulates the audience, moves from a paradox to a simile, a restriction and a reversal, then closes with a direct appeal."
   ]
  }
 }
]);
