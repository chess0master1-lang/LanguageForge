import { advBlock } from './_adv.js';

// Mandarin Chinese B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ZH_2 = advBlock('zh', 41, [
 {
  "level": "A1",
  "title": "Me and you: 我 and 你 around the verb",
  "goal": "Say what you feel or want for another person with 我 and 你.",
  "can": [
   "Say I like you or I will not abandon you with 我 … 你",
   "Use 你 after a verb as the object",
   "Say it is up to you with 由你决定"
  ],
  "words": [
   [
    "喜欢",
    "to like",
    "v",
    "xǐhuan"
   ],
   [
    "也",
    "also",
    "adv",
    "yě"
   ],
   [
    "丢下",
    "to abandon",
    "v",
    "diūxià"
   ],
   [
    "知道",
    "to know",
    "v",
    "zhīdào"
   ],
   [
    "决定",
    "to decide",
    "v",
    "juédìng"
   ],
   [
    "让",
    "to let, to make",
    "v",
    "ràng"
   ],
   [
    "跟",
    "with, to follow",
    "prep",
    "gēn"
   ],
   [
    "这个",
    "this",
    "pron",
    "zhège, zhèige"
   ],
   [
    "没人",
    "nobody",
    "pron",
    "méi rén"
   ]
  ],
  "grammar": {
   "title": "你 as subject and object",
   "summary": "我也喜欢你。 means I also like you.",
   "body": [
    "The word **你** stays the same whether it is the doer or the receiver. In **我也喜欢你。** (I also like you) it comes after the verb. In **由你决定。** (How ever you like) it stands before the verb.",
    "To say you will not leave someone, put 你 after the verb: **我不会丢下你。** means I will not abandon you.",
    "A short clause can follow 你: **我知道你难过。** means I know you're upset. The same pattern works with a thing: **没人问你这个。** means Nobody asked you.",
    "To say you want someone to do something, use 让 before 你: **我想让你穿这件。** means I want you to wear this. For an invitation, **请跟我来。** means Come along with me."
   ],
   "ex": [
    [
     "我也喜欢你。",
     "wǒ yě xǐhuan nǐ — I also like you."
    ],
    [
     "我不会丢下你。",
     "wǒ bú huì diūxià nǐ — I will not abandon you."
    ],
    [
     "没人问你这个。",
     "méi rén wèn nǐ zhège — Nobody asked you."
    ],
    [
     "我知道你难过。",
     "wǒ zhīdào nǐ nánguò — I know you're upset."
    ],
    [
     "我想让你穿这件。",
     "wǒ xiǎng ràng nǐ chuān zhè jiàn — I want you to wear this."
    ],
    [
     "由你决定。",
     "yóu nǐ juédìng — How ever you like."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: I also like you.",
     [
      "我也喜欢你。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I will not abandon you.",
     [
      "我不会丢下你。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I know you're upset.",
     [
      "我知道你难过。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I want you to wear this.",
     [
      "我想让你穿这件。"
     ]
    ],
    [
     "Say in Mandarin Chinese: How ever you like.",
     [
      "由你决定。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Between friends",
   "lines": [
    [
     "A",
     "我也喜欢你。",
     "wǒ yě xǐhuan nǐ — I also like you."
    ],
    [
     "B",
     "我知道你难过。",
     "wǒ zhīdào nǐ nánguò — I know you're upset."
    ],
    [
     "A",
     "没人问你这个。",
     "méi rén wèn nǐ zhège — Nobody asked you."
    ],
    [
     "B",
     "由你决定。",
     "yóu nǐ juédìng — How ever you like."
    ],
    [
     "A",
     "我想让你穿这件。",
     "wǒ xiǎng ràng nǐ chuān zhè jiàn — I want you to wear this."
    ],
    [
     "B",
     "我不会丢下你。",
     "wǒ bú huì diūxià nǐ — I will not abandon you."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about A's feelings?",
     "a": [
      "That A is upset",
      "You're upset"
     ]
    },
    {
     "q": "What does A want B to wear?",
     "a": [
      "This",
      "This one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 to 6 short sentences to a friend about how you feel and what you will do. Use 你 as the object at least twice.",
   "sub": "A good answer uses 我 … 你 with a verb and no invented words.",
   "use": [
    "喜欢",
    "知道",
    "决定"
   ],
   "model": [
    "我很喜欢你这个朋友。我知道你今天很难过，我也有点儿难过。我不会丢下你，明天下午我去看你。我想请你吃晚饭，吃什么由你决定。我还想让你看看我的小猫。我今天晚上在家，你可以打电话给我。",
    "The model puts 你 after the verb (喜欢你, 丢下你, 看你) and uses 请, 让 and 由 correctly."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Asking about someone's life: 你 questions",
  "goal": "Ask a friend about lunch, language, likes and home with 你 and 吗.",
  "can": [
   "Ask a friend whether they like something with 你喜欢…吗",
   "Ask whether they ate with 你吃饱了吗",
   "Ask where they live with 你住在什么地方"
  ],
  "words": [
   [
    "多久",
    "how long",
    "adv",
    "duōjiǔ"
   ],
   [
    "国外",
    "abroad",
    "n",
    "guówài"
   ],
   [
    "会",
    "can, know how to",
    "v",
    "huì"
   ],
   [
    "流利",
    "fluent",
    "adj",
    "liúlì"
   ],
   [
    "中文",
    "Chinese (language)",
    "n",
    "zhōngwén"
   ],
   [
    "中午",
    "noon",
    "n",
    "zhōngwǔ"
   ],
   [
    "午饭",
    "lunch",
    "n",
    "wǔfàn"
   ],
   [
    "黑色",
    "black",
    "n",
    "hēisè"
   ],
   [
    "猫",
    "cat",
    "n",
    "māo"
   ],
   [
    "住",
    "to live, to stay",
    "v",
    "zhù"
   ],
   [
    "地方",
    "place",
    "n",
    "dìfang"
   ]
  ],
  "grammar": {
   "title": "Asking a friend with 你 and 吗",
   "summary": "你喜欢黑色的猫吗？ means Do you like black cats?",
   "body": [
    "To ask a friend about habits and likes, start with **你** and finish with **吗**: **你喜欢黑色的猫吗？** (Do you like black cats?) and **你吃饱了吗？** (Are you full?).",
    "Time words stand before the verb: **你中午十二点吃午饭吗？** means Do you have lunch at 12 p.m.?",
    "For ability, put 会 before the verb: **你会说流利的中文吗?** means Do you speak Chinese well?",
    "For a question word, drop 吗: **行。你住在什么地方？** and **你在国外多久了？** (How long have you been abroad?)"
   ],
   "ex": [
    [
     "你喜欢黑色的猫吗？",
     "nǐ xǐhuan hēisè de māo ma — Do you like black cats?"
    ],
    [
     "你吃饱了吗？",
     "nǐ chī bǎo le ma — Are you full?"
    ],
    [
     "你中午十二点吃午饭吗？",
     "nǐ zhōngwǔ shí'èr diǎn chī wǔfàn ma — Do you have lunch at 12 p.m.?"
    ],
    [
     "你会说流利的中文吗?",
     "nǐ huì shuō liúlì de zhōngwén ma — Do you speak Chinese well?"
    ],
    [
     "你在国外多久了？",
     "nǐ zài guówài duōjiǔ le — How long have you been abroad?"
    ],
    [
     "行。你住在什么地方？",
     "xíng. nǐ zhù zài shénme dìfang — OK, what kind of place do you live at?"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Mandarin Chinese: Do you like black cats?",
     [
      "你喜欢黑色的猫吗？"
     ]
    ],
    [
     "Ask a friend in Mandarin Chinese: Are you full?",
     [
      "你吃饱了吗？"
     ]
    ],
    [
     "Ask a friend in Mandarin Chinese: Do you have lunch at 12 p.m.?",
     [
      "你中午十二点吃午饭吗？"
     ]
    ],
    [
     "Ask a friend in Mandarin Chinese: Do you speak Chinese well?",
     [
      "你会说流利的中文吗?"
     ]
    ],
    [
     "Ask a friend in Mandarin Chinese: How long have you been abroad?",
     [
      "你在国外多久了？"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting an old friend",
   "lines": [
    [
     "A",
     "你在国外多久了？",
     "nǐ zài guówài duōjiǔ le — How long have you been abroad?"
    ],
    [
     "B",
     "你会说流利的中文吗?",
     "nǐ huì shuō liúlì de zhōngwén ma — Do you speak Chinese well?"
    ],
    [
     "A",
     "你中午十二点吃午饭吗？",
     "nǐ zhōngwǔ shí'èr diǎn chī wǔfàn ma — Do you have lunch at 12 p.m.?"
    ],
    [
     "B",
     "你吃饱了吗？",
     "nǐ chī bǎo le ma — Are you full?"
    ],
    [
     "A",
     "你喜欢黑色的猫吗？",
     "nǐ xǐhuan hēisè de māo ma — Do you like black cats?"
    ],
    [
     "B",
     "行。你住在什么地方？",
     "xíng. nǐ zhù zài shénme dìfang — OK, what kind of place do you live at?"
    ]
   ],
   "qs": [
    {
     "q": "What does A first ask?",
     "a": [
      "How long B has been abroad"
     ]
    },
    {
     "q": "What does B ask at the end?",
     "a": [
      "Where A lives",
      "What kind of place A lives in"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6 to 8 short questions to a friend you have not seen for a long time. Ask about their life with 你.",
   "sub": "A good answer uses 你 at the start and 吗 or a question word, with time words before the verb.",
   "use": [
    "午饭",
    "地方"
   ],
   "model": [
    "你最近过得好吗？你现在住在什么地方？你的新房子大不大？你还在以前那家公司工作吗？你中午在哪儿吃午饭？你有空的时候喜欢做什么？你会说流利的中文吗？你什么时候可以来我家玩？",
    "Each question starts with 你 and has 吗, a question word or the 大不大 pattern."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and informal you: 您 and 你 in questions",
  "goal": "Choose 您 for a stranger and 你 for a friend in a simple question.",
  "can": [
   "Ask a stranger with 您 + verb: 您有圆珠笔吗？",
   "Ask a friend with 你 + verb: 你吃饱了吗？",
   "Keep the rest of the sentence unchanged"
  ],
  "words": [
   [
    "您",
    "you (polite)",
    "pron",
    "nín"
   ],
   [
    "圆珠笔",
    "ballpoint pen",
    "n",
    "yuánzhūbǐ"
   ],
   [
    "成家",
    "to marry, to settle down",
    "v",
    "chéngjiā"
   ],
   [
    "吃",
    "to eat",
    "v",
    "chī"
   ],
   [
    "肉",
    "meat",
    "n",
    "ròu"
   ],
   [
    "有",
    "to have",
    "v",
    "yǒu"
   ],
   [
    "孩子",
    "child",
    "n",
    "háizi"
   ],
   [
    "不好意思",
    "sorry, excuse me",
    "phrase",
    "bùhǎoyìsi"
   ],
   [
    "零钱",
    "small change",
    "n",
    "língqián"
   ],
   [
    "讲完",
    "to finish speaking",
    "v",
    "jiǎng wán"
   ]
  ],
  "grammar": {
   "title": "您 and 你",
   "summary": "您有圆珠笔吗？ is polite; 你吃饱了吗？ is informal.",
   "body": [
    "Mandarin has a polite **您** and a plain **你**. The rest of the sentence stays the same. Compare **您有圆珠笔吗？** (Do you have a ballpoint pen?) with **你喜欢黑色的猫吗？**",
    "The verb does not change with the pronoun: **您成家了吗？** (Are you married?) and **你吃饱了吗？** (Are you full?) both use the same structure.",
    "A choice question uses the verb twice: **您吃不吃肉？** means Do you eat meat?",
    "**但是您有孩子。** shows 您 in a statement: But you have kids. Use 您 for a stranger and 你 for a friend."
   ],
   "ex": [
    [
     "您有圆珠笔吗？",
     "nín yǒu yuánzhūbǐ ma — Do you have a ballpoint pen?"
    ],
    [
     "您成家了吗？",
     "nín chéngjiā le ma — Are you married?"
    ],
    [
     "您吃不吃肉？",
     "nín chī bu chī ròu — Do you eat meat?"
    ],
    [
     "你喜欢黑色的猫吗？",
     "nǐ xǐhuan hēisè de māo ma — Do you like black cats?"
    ],
    [
     "你吃饱了吗？",
     "nǐ chī bǎo le ma — Are you full?"
    ],
    [
     "你会说流利的中文吗?",
     "nǐ huì shuō liúlì de zhōngwén ma — Do you speak Chinese well?"
    ]
   ],
   "drills": [
    [
     "To a stranger (polite), say in Mandarin Chinese: Do you have a ballpoint pen?",
     [
      "您有圆珠笔吗？"
     ]
    ],
    [
     "To a stranger (polite), say in Mandarin Chinese: Are you married?",
     [
      "您成家了吗？"
     ]
    ],
    [
     "To a stranger (polite), say in Mandarin Chinese: Do you eat meat?",
     [
      "您吃不吃肉？"
     ]
    ],
    [
     "To a friend (informal), say in Mandarin Chinese: Do you like black cats?",
     [
      "你喜欢黑色的猫吗？"
     ]
    ],
    [
     "To a friend (informal), say in Mandarin Chinese: Are you full?",
     [
      "你吃饱了吗？"
     ]
    ],
    [
     "To a friend (informal), say in Mandarin Chinese: Do you speak Chinese well?",
     [
      "你会说流利的中文吗?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking a stranger",
   "lines": [
    [
     "A",
     "您有圆珠笔吗？",
     "nín yǒu yuánzhūbǐ ma — Do you have a ballpoint pen?"
    ],
    [
     "B",
     "不好意思，我没零钱。",
     "bù hǎoyìsi, wǒ méi língqián — Sorry, I don't have any change."
    ],
    [
     "A",
     "您成家了吗？",
     "nín chéngjiā le ma — Are you married?"
    ],
    [
     "B",
     "谢谢，我讲完了。",
     "xièxie, wǒ jiǎng wán le — Thank you, I've finished speaking."
    ],
    [
     "A",
     "您吃不吃肉？",
     "nín chī bu chī ròu — Do you eat meat?"
    ],
    [
     "B",
     "请跟我来。",
     "qǐng gēn wǒ lái — Come along with me."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for first?",
     "a": [
      "A ballpoint pen",
      "A pen"
     ]
    },
    {
     "q": "Which pronoun does A use throughout?",
     "a": [
      "您",
      "Nín"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You meet someone you do not know. Introduce yourself and ask this person 4 short questions, saying why you ask. Use 您 each time (80 to 150 words).",
   "sub": "A good answer uses 您 at the start of each question and no 你.",
   "use": [
    "您",
    "成家",
    "吃"
   ],
   "model": [
    "您好！很高兴认识您。我叫李明，是您的新邻居。我有几个问题想问您。您在这里住了多久了？我是昨天才来的，所以我不知道附近有没有好的饭店。您星期六晚上有时间吗？我想请您和您的家人来我家吃晚饭。您吃不吃肉？我会做很多中国菜，但是我不知道您喜欢吃什么。如果您不介意的话，我还想知道一件事：您成家了吗？我有两个孩子。如果您也有孩子，他们可以一起玩。谢谢您！",
    "Every question starts with 您 and never with 你. 您成家了吗 is a personal question, so 如果您不介意的话 softens it."
   ]
  },
  "situations": [
   {
    "prompt": "You need a pen and ask a stranger at a counter whether they have one. Use the polite pronoun.",
    "criteria": [
     "Uses the polite pronoun 您",
     "Does not use 你"
    ],
    "model": [
     "您有圆珠笔吗？",
     "nín yǒu yuánzhūbǐ ma — Do you have a ballpoint pen?"
    ],
    "evidence": [
     "您有圆珠笔吗？",
     "nín yǒu yuánzhūbǐ ma — Do you have a ballpoint pen?"
    ]
   },
   {
    "prompt": "Your friend is at the table. Ask whether he is full. Use the plain pronoun.",
    "criteria": [
     "Uses the plain pronoun 你",
     "Does not use 您"
    ],
    "model": [
     "你吃饱了吗？",
     "nǐ chī bǎo le ma — Are you full?"
    ],
    "evidence": [
     "你吃饱了吗？",
     "nǐ chī bǎo le ma — Are you full?"
    ]
   },
   {
    "prompt": "A new guest is at dinner. Ask politely whether they eat meat.",
    "criteria": [
     "Uses the polite pronoun 您",
     "Uses the choice form 吃不吃"
    ],
    "model": [
     "您吃不吃肉？",
     "nín chī bu chī ròu — Do you eat meat?"
    ],
    "evidence": [
     "您吃不吃肉？",
     "nín chī bu chī ròu — Do you eat meat?"
    ]
   },
   {
    "prompt": "Ask your friend whether he likes black cats.",
    "criteria": [
     "Uses the plain pronoun 你",
     "Ends with 吗"
    ],
    "model": [
     "你喜欢黑色的猫吗？",
     "nǐ xǐhuan hēisè de māo ma — Do you like black cats?"
    ],
    "evidence": [
     "你喜欢黑色的猫吗？",
     "nǐ xǐhuan hēisè de māo ma — Do you like black cats?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite requests and possession: 请您, 为您, 您的 and 你的",
  "goal": "Ask a stranger politely with 请您 and 您的, and speak to a friend with 你 and 你的.",
  "can": [
   "Ask a stranger with 能否请您…",
   "Offer help with 为您",
   "Use 您的 for a stranger's thing and 你的 for a friend's"
  ],
  "words": [
   [
    "您的",
    "your (polite)",
    "phrase",
    "nín de"
   ],
   [
    "你的",
    "your (informal)",
    "phrase",
    "nǐ de"
   ],
   [
    "请您",
    "please (to a stranger)",
    "phrase",
    "qǐng nín"
   ],
   [
    "为您",
    "for you (polite)",
    "phrase",
    "wèi nín"
   ],
   [
    "能否",
    "is it possible to",
    "adv",
    "néngfǒu"
   ],
   [
    "护照",
    "passport",
    "n",
    "hùzhào"
   ],
   [
    "原谅",
    "to forgive",
    "v",
    "yuánliàng"
   ],
   [
    "受罚",
    "to be punished",
    "v",
    "shòu fá"
   ],
   [
    "做",
    "to do",
    "v",
    "zuò"
   ],
   [
    "房子",
    "house",
    "n",
    "fángzi"
   ],
   [
    "绑",
    "to tie",
    "v",
    "bǎng"
   ],
   [
    "厕所",
    "toilet",
    "n",
    "cèsuǒ"
   ]
  ],
  "grammar": {
   "title": "请您 and 您的 versus 你 and 你的",
   "summary": "能否请您给我看一下您的护照？ is a polite request to a stranger.",
   "body": [
    "For a polite request, put **请您** before the verb: **请您原谅。** means Please forgive me. The longer **能否请您给我看一下您的护照？** asks Will you show me your passport, please?",
    "To offer help, use **为您**: **让我为您做这件事！** means Let me do that for you. Here 您 follows 为.",
    "The possessive with 您 is **您的** (your passport) in the passport sentence. With a friend it is **你的**: **你的房子有几个厕所？** means How many toilets does your building have?",
    "A friend hears plain requests with 你: **你能把我绑起来吗？** (Can you tie me up?). A stranger hears **您不会受罚。** (You won't be punished)."
   ],
   "ex": [
    [
     "能否请您给我看一下您的护照？",
     "néngfǒu qǐng nín gěi wǒ kàn yíxià nín de hùzhào — Will you show me your passport, please?"
    ],
    [
     "请您原谅。",
     "qǐng nín yuánliàng — Please forgive me."
    ],
    [
     "让我为您做这件事！",
     "ràng wǒ wèi nín zuò zhè jiàn shì — Let me do that for you."
    ],
    [
     "您不会受罚。",
     "nín bú huì shòu fá — You won't be punished."
    ],
    [
     "你的房子有几个厕所？",
     "nǐ de fángzi yǒu jǐ ge cèsuǒ — How many toilets does your building have?"
    ],
    [
     "你能把我绑起来吗？",
     "nǐ néng bǎ wǒ bǎng qǐlái ma — Can you tie me up?"
    ]
   ],
   "drills": [
    [
     "To a stranger (polite), say in Mandarin Chinese: Please forgive me.",
     [
      "请您原谅。"
     ]
    ],
    [
     "To a stranger (polite), say in Mandarin Chinese: Will you show me your passport, please?",
     [
      "能否请您给我看一下您的护照？"
     ]
    ],
    [
     "To a stranger (polite), say in Mandarin Chinese: Let me do that for you.",
     [
      "让我为您做这件事！"
     ]
    ],
    [
     "To a stranger (polite), say in Mandarin Chinese: You won't be punished.",
     [
      "您不会受罚。"
     ]
    ],
    [
     "To a friend (informal), say in Mandarin Chinese: How many toilets does your building have?",
     [
      "你的房子有几个厕所？"
     ]
    ],
    [
     "To a friend (informal), say in Mandarin Chinese: Can you tie me up?",
     [
      "你能把我绑起来吗？"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the border desk",
   "lines": [
    [
     "A",
     "能否请您给我看一下您的护照？",
     "néngfǒu qǐng nín gěi wǒ kàn yíxià nín de hùzhào — Will you show me your passport, please?"
    ],
    [
     "B",
     "请您原谅。",
     "qǐng nín yuánliàng — Please forgive me."
    ],
    [
     "A",
     "您不会受罚。",
     "nín bú huì shòu fá — You won't be punished."
    ],
    [
     "B",
     "让我为您做这件事！",
     "ràng wǒ wèi nín zuò zhè jiàn shì — Let me do that for you."
    ],
    [
     "A",
     "你的房子有几个厕所？",
     "nǐ de fángzi yǒu jǐ ge cèsuǒ — How many toilets does your building have?"
    ],
    [
     "B",
     "你能把我绑起来吗？",
     "nǐ néng bǎ wǒ bǎng qǐlái ma — Can you tie me up?"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to see?",
     "a": [
      "The passport",
      "B's passport"
     ]
    },
    {
     "q": "What does A tell B about punishment?",
     "a": [
      "B will not be punished",
      "You won't be punished"
     ]
    }
   ]
  },
  "text": {
   "title": "Two kinds of request",
   "kind": "Article",
   "paras": [
    [
     "能否请您给我看一下您的护照？请您原谅。",
     "néngfǒu qǐng nín gěi wǒ kàn yíxià nín de hùzhào? qǐng nín yuánliàng. — Will you show me your passport, please? Please forgive me."
    ],
    [
     "让我为您做这件事！您不会受罚。",
     "ràng wǒ wèi nín zuò zhè jiàn shì! nín bú huì shòu fá. — Let me do that for you. You won't be punished."
    ],
    [
     "你的房子有几个厕所？你能把我绑起来吗？",
     "nǐ de fángzi yǒu jǐ ge cèsuǒ? nǐ néng bǎ wǒ bǎng qǐlái ma? — How many toilets does your building have? Can you tie me up?"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun do the first two paragraphs use?",
     "a": [
      "您",
      "Nín"
     ]
    },
    {
     "q": "Which pronoun does the last paragraph use?",
     "a": [
      "你",
      "Nǐ"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at an airport desk. A stranger arrives; ask politely to see their passport.",
    "criteria": [
     "Uses 请您 in the answer",
     "Uses 您的 for the stranger's passport"
    ],
    "model": [
     "能否请您给我看一下您的护照？",
     "néngfǒu qǐng nín gěi wǒ kàn yíxià nín de hùzhào — Will you show me your passport, please?"
    ],
    "evidence": [
     "能否请您给我看一下您的护照？",
     "néngfǒu qǐng nín gěi wǒ kàn yíxià nín de hùzhào — Will you show me your passport, please?"
    ]
   },
   {
    "prompt": "You made a mistake with a stranger. Ask them to forgive you politely.",
    "criteria": [
     "Uses 请您 in the answer",
     "Does not use 你"
    ],
    "model": [
     "请您原谅。",
     "qǐng nín yuánliàng — Please forgive me."
    ],
    "evidence": [
     "请您原谅。",
     "qǐng nín yuánliàng — Please forgive me."
    ]
   },
   {
    "prompt": "You offer to do a task for an older stranger. Use the polite pronoun after 为.",
    "criteria": [
     "Uses 为您 in the answer",
     "Uses 让我 in the answer"
    ],
    "model": [
     "让我为您做这件事！",
     "ràng wǒ wèi nín zuò zhè jiàn shì — Let me do that for you."
    ],
    "evidence": [
     "让我为您做这件事！",
     "ràng wǒ wèi nín zuò zhè jiàn shì — Let me do that for you."
    ]
   },
   {
    "prompt": "You ask a friend how many toilets his house has. Use the plain possessive.",
    "criteria": [
     "Uses 你的 in the answer",
     "Does not use 您的"
    ],
    "model": [
     "你的房子有几个厕所？",
     "nǐ de fángzi yǒu jǐ ge cèsuǒ — How many toilets does your building have?"
    ],
    "evidence": [
     "你的房子有几个厕所？",
     "nǐ de fángzi yǒu jǐ ge cèsuǒ — How many toilets does your building have?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Polite 您 for a teacher and a reader, plain 你 for a friend",
  "goal": "Recognise 您 in a question to a teacher and in a message to a reader, and 你 in advice and affection.",
  "can": [
   "Address a teacher with 您的…",
   "Read 您 in a message to a user",
   "Tell 你 in advice and affection from 您"
  ],
  "words": [
   [
    "照片",
    "photo",
    "n",
    "zhàopiàn"
   ],
   [
    "图书馆",
    "library",
    "n",
    "túshūguǎn"
   ],
   [
    "透过",
    "through, via",
    "prep",
    "tòuguò"
   ],
   [
    "手机",
    "mobile phone",
    "n",
    "shǒujī"
   ],
   [
    "电脑",
    "computer",
    "n",
    "diànnǎo"
   ],
   [
    "传输",
    "to transfer",
    "v",
    "chuánshū"
   ],
   [
    "用户",
    "user",
    "n",
    "yònghù"
   ],
   [
    "体验",
    "experience",
    "n",
    "tǐyàn"
   ]
  ],
  "grammar": {
   "title": "您 to a teacher and a reader; 你 to a friend",
   "summary": "您的这张照片是在北大图书馆照的吗？ asks a teacher a question with 您.",
   "body": [
    "In the passage with **林老师**, the student asks with 您: **您的这张照片是在北大图书馆照的吗？** (Is this picture of you taken in the Beijing University Library?).",
    "A message to a user uses 您 too: **您如果透过 USB 将手机连接到电脑，则甚至可以传输档案和照片。** Here 您 is followed by 如果.",
    "The same sentence can hold both pronouns: **因为我们爱你，我们正在更新Tatoeba以便为您带来更好的用户体验。** The affectionate clause uses 你, the update announcement uses 您.",
    "In advice to a friend, 你 repeats: **如果你把你抱怨的时间用在练习篮球上，你或许早已不必抱怨。** and **打喷嚏是因为有人在想你。**"
   ],
   "ex": [
    [
     "小丁拿着一张照片问林老师：“您的这张照片是在北大图书馆照的吗？”",
     "xiǎo dīng názhe yì zhāng zhàopiàn wèn lín lǎoshī: “nín de zhè zhāng zhàopiàn shì zài běidà túshūguǎn zhào de ma?” — Xiaoding asked Teacher Lin while holding a picture: \"Is this picture of you taken in the Beijing University Library?\""
    ],
    [
     "您如果透过 USB 将手机连接到电脑，则甚至可以传输档案和照片。",
     "nín rúguǒ tòuguò USB jiāng shǒujī liánjiē dào diànnǎo, zé shènzhì kěyǐ chuánshū dàng'àn hé zhàopiàn — If you connect your phone to your PC via USB, you can even transfer files and photos."
    ],
    [
     "因为我们爱你，我们正在更新Tatoeba以便为您带来更好的用户体验。看吧？我们爱你吧？",
     "yīnwèi wǒmen ài nǐ, wǒmen zhèngzài gēngxīn Tatoeba yǐbiàn wèi nín dàilái gèng hǎo de yònghù tǐyàn. kàn ba? wǒmen ài nǐ ba? — Because we love you, we are updating Tatoeba to bring you a better user experience. See? We love you huh?"
    ],
    [
     "如果你把你抱怨的时间用在练习篮球上，你或许早已不必抱怨。",
     "rúguǒ nǐ bǎ nǐ bàoyuàn de shíjiān yòng zài liànxí lánqiú shàng, nǐ huòxǔ zǎo yǐ bú bì bàoyuàn — If you used the time you spent complaining practicing your basketball, then maybe you would have stopped complaining a long time ago."
    ],
    [
     "打喷嚏是因为有人在想你。",
     "dǎ pēntì shì yīnwèi yǒu rén zài xiǎng nǐ — When you sneeze, it means someone is thinking of you."
    ]
   ],
   "drills": [
    [
     "To a teacher (polite), say in Mandarin Chinese: Is this picture of you taken in the Beijing University Library?",
     [
      "您的这张照片是在北大图书馆照的吗？"
     ]
    ],
    [
     "To a user of your service (polite), say in Mandarin Chinese: If you connect your phone to your PC via USB, you can even transfer files and photos.",
     [
      "您如果透过 USB 将手机连接到电脑，则甚至可以传输档案和照片。"
     ]
    ],
    [
     "To a friend (informal), say in Mandarin Chinese: When you sneeze, it means someone is thinking of you.",
     [
      "打喷嚏是因为有人在想你。"
     ]
    ],
    [
     "To a friend (informal), say in Mandarin Chinese: If you used the time you spent complaining practicing your basketball, then maybe you would have stopped complaining a long time ago.",
     [
      "如果你把你抱怨的时间用在练习篮球上，你或许早已不必抱怨。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A student and a teacher",
   "lines": [
    [
     "A",
     "您的这张照片是在北大图书馆照的吗？",
     "nín de zhè zhāng zhàopiàn shì zài běidà túshūguǎn zhào de ma — Is this picture of you taken in the Beijing University Library?"
    ],
    [
     "B",
     "您不会受罚。",
     "nín bú huì shòu fá — You won't be punished."
    ],
    [
     "A",
     "请您原谅。",
     "qǐng nín yuánliàng — Please forgive me."
    ],
    [
     "B",
     "让我为您做这件事！",
     "ràng wǒ wèi nín zuò zhè jiàn shì — Let me do that for you."
    ],
    [
     "A",
     "您有圆珠笔吗？",
     "nín yǒu yuánzhūbǐ ma — Do you have a ballpoint pen?"
    ],
    [
     "B",
     "不好意思，我没零钱。",
     "bù hǎoyìsi, wǒ méi língqián — Sorry, I don't have any change."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask about first?",
     "a": [
      "A photo",
      "The picture",
      "The teacher's picture"
     ]
    },
    {
     "q": "Which pronoun do both speakers use for each other?",
     "a": [
      "您",
      "Nín"
     ]
    }
   ]
  },
  "text": {
   "title": "Two kinds of you",
   "kind": "Article",
   "paras": [
    [
     "小丁拿着一张照片问林老师：“您的这张照片是在北大图书馆照的吗？”",
     "xiǎo dīng názhe yì zhāng zhàopiàn wèn lín lǎoshī: “nín de zhè zhāng zhàopiàn shì zài běidà túshūguǎn zhào de ma?” — Xiaoding asked Teacher Lin while holding a picture: \"Is this picture of you taken in the Beijing University Library?\""
    ],
    [
     "您如果透过 USB 将手机连接到电脑，则甚至可以传输档案和照片。",
     "nín rúguǒ tòuguò USB jiāng shǒujī liánjiē dào diànnǎo, zé shènzhì kěyǐ chuánshū dàng'àn hé zhàopiàn — If you connect your phone to your PC via USB, you can even transfer files and photos."
    ],
    [
     "打喷嚏是因为有人在想你。",
     "dǎ pēntì shì yīnwèi yǒu rén zài xiǎng nǐ — When you sneeze, it means someone is thinking of you."
    ]
   ],
   "qs": [
    {
     "q": "Whom does Xiaoding ask?",
     "a": [
      "Teacher Lin",
      "Lin, the teacher"
     ]
    },
    {
     "q": "Which pronoun does the last paragraph use?",
     "a": [
      "你",
      "Nǐ"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a student holding a photo. Ask your teacher whether the photo was taken in the Beijing University Library.",
    "criteria": [
     "Uses 您的 for the teacher",
     "Does not use 你的"
    ],
    "model": [
     "您的这张照片是在北大图书馆照的吗？",
     "nín de zhè zhāng zhàopiàn shì zài běidà túshūguǎn zhào de ma — Is this picture of you taken in the Beijing University Library?"
    ],
    "evidence": [
     "您的这张照片是在北大图书馆照的吗？",
     "nín de zhè zhāng zhàopiàn shì zài běidà túshūguǎn zhào de ma — Is this picture of you taken in the Beijing University Library?"
    ]
   },
   {
    "prompt": "You write a note to a user of your service about phone and computer files. Use the polite pronoun.",
    "criteria": [
     "Uses 您 at the start",
     "Mentions USB, phone and computer"
    ],
    "model": [
     "您如果透过 USB 将手机连接到电脑，则甚至可以传输档案和照片。",
     "nín rúguǒ tòuguò USB jiāng shǒujī liánjiē dào diànnǎo, zé shènzhì kěyǐ chuánshū dàng'àn hé zhàopiàn — If you connect your phone to your PC via USB, you can even transfer files and photos."
    ],
    "evidence": [
     "您如果透过 USB 将手机连接到电脑，则甚至可以传输档案和照片。",
     "nín rúguǒ tòuguò USB jiāng shǒujī liánjiē dào diànnǎo, zé shènzhì kěyǐ chuánshū dàng'àn hé zhàopiàn — If you connect your phone to your PC via USB, you can even transfer files and photos."
    ]
   },
   {
    "prompt": "A close friend sneezes. Tell them that it means someone is thinking of them.",
    "criteria": [
     "Uses 你 at the end",
     "Does not use 您"
    ],
    "model": [
     "打喷嚏是因为有人在想你。",
     "dǎ pēntì shì yīnwèi yǒu rén zài xiǎng nǐ — When you sneeze, it means someone is thinking of you."
    ],
    "evidence": [
     "打喷嚏是因为有人在想你。",
     "dǎ pēntì shì yīnwèi yǒu rén zài xiǎng nǐ — When you sneeze, it means someone is thinking of you."
    ]
   }
  ]
 }
]);
